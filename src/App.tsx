import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Copy,
  Check,
  Image as ImageIcon,
  Film,
  Code2,
  Sparkles,
  Layers,
  Plus,
  Star,
  Download,
  Palette,
  Sun,
  Moon,
  X,
  Heart,
  Cpu,
  Target,
  Flame,
  Columns3,
  Clock,
  Upload,
} from 'lucide-react';
import type { StyleCategory, StyleItem } from './data/styles';
import { STYLES } from './data/library';
import { GIONG, TAM_AN } from './data/demo';
import { timKiem } from './utils/search';
import { xepXen } from './utils/xepXen';
import { docMang, ghi } from './utils/storage';
import { copyChoAi } from './utils/copyChoAi';
import { GOAL_FILTERS, matchesGoal, type GoalFilterId } from './utils/aiHandoff';
import { registerWebMcpTools } from './utils/webmcp';
import {
  fetchCommunityState,
  postCommunityAction,
  readLocalProofs,
  readLocalStats,
  readVotedIds,
  saveLocalProofs,
  saveLocalStats,
  saveVotedIds,
  type StyleProof,
  type StyleStat,
} from './utils/community';
import { StylePreview } from './components/StylePreview';
import { StyleModal } from './components/StyleModal';
import { AddStyleModal } from './components/AddStyleModal';
import { ConnectAiModal } from './components/ConnectAiModal';
import { BrandKitBar } from './components/BrandKitBar';
import { VideoSubmitModal } from './components/VideoSubmitModal';
import { KhungSoSanh, ThanhSoSanh, TOI_DA_SO } from './components/SoSanh';
import { NHOM_CON } from './data/nhom-con';
import { mauMoi } from './utils/moiThem';
import GAN_GIONG from 'virtual:gan-giong';

type FilterTab = 'all' | 'trending' | 'fav' | 'moi' | StyleCategory;
const STORAGE_KEY = 'ai-style-library-custom-v1';
const THEME_KEY = 'ai-style-library-theme-v1';
const FAV_KEY = 'ai-style-library-favorites-v1';
const PAGE_SIZE = 24;
const LINK_PREFIX = '#/mau/';
const SO_PREFIX = '#/so-sanh/';
const MOI = mauMoi(STYLES);

/** Mẫu đã cất vì trùng kiểu thì dùng mẫu giữ lại, để link và mục yêu thích cũ vẫn chạy. */
const mauGiu = (id: string) => GIONG[id] ?? id;

/** id của mẫu đang mở, đọc từ địa chỉ trang (vd #/mau/ev-bento-keynote hoặc ?style=ev-bento-keynote). */
function idTuLink(): string | null {
  if (location.hash.startsWith(LINK_PREFIX)) {
    try {
      return mauGiu(decodeURIComponent(location.hash.slice(LINK_PREFIX.length))) || null;
    } catch {
      return null;
    }
  }
  if (location.hash.startsWith(SO_PREFIX)) return null;
  const sp = new URLSearchParams(location.search);
  return mauGiu(sp.get('style') ?? '') || null;
}

/** Các mẫu đang so sánh, đọc từ địa chỉ trang (vd #/so-sanh/id1,id2). */
function soTuLink(): string[] | null {
  if (!location.hash.startsWith(SO_PREFIX)) return null;
  try {
    return [...new Set(decodeURIComponent(location.hash.slice(SO_PREFIX.length)).split(',').filter(Boolean).map(mauGiu))].slice(0, TOI_DA_SO);
  } catch {
    return [];
  }
}

function docSharedKitTuUrl(): { kitIds: string[] | null; initialMix: { primaryId: string; secondaryId: string; ratio: number } | null } {
  const sp = new URLSearchParams(location.search);
  const mixRaw = sp.get('mix');
  if (mixRaw) {
    const parts = mixRaw.split(',').map((x) => x.trim()).filter(Boolean);
    if (parts.length >= 2) {
      const ratio = Math.max(55, Math.min(85, Number(sp.get('ratio')) || 70));
      return { kitIds: parts, initialMix: { primaryId: parts[0], secondaryId: parts[1], ratio } };
    }
  }
  const kitRaw = sp.get('kit');
  if (kitRaw) {
    const parts = kitRaw.split(',').map((x) => x.trim()).filter(Boolean);
    if (parts.length > 0) return { kitIds: parts, initialMix: null };
  }
  return { kitIds: null, initialMix: null };
}
/** Địa chỉ của thư viện khi đã đóng chi tiết: bỏ ?style= để không tự mở lại. */
const linkGoc = () => {
  const sp = new URLSearchParams(location.search);
  if (!sp.has('style')) return location.pathname + location.search;
  sp.delete('style');
  return location.pathname + (sp.size ? `?${sp}` : '');
};

export default function App() {
  const [tab, setTab] = useState<FilterTab>('all');
  const [goalFilter, setGoalFilter] = useState<GoalFilterId>('all');
  const [subFilter, setSubFilter] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [openId, setOpenId] = useState<string | null>(idTuLink);
  const [soIds, setSoIds] = useState<string[] | null>(soTuLink);
  const [dangChon, setDangChon] = useState(false);
  const [chon, setChon] = useState<string[]>([]);
  const dangDong = useRef(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showVideoSubmit, setShowVideoSubmit] = useState(false);
  const [showContributeMenu, setShowContributeMenu] = useState(false);
  const [showConnectAi, setShowConnectAi] = useState(false);
  const [webMcpActive, setWebMcpActive] = useState(false);
  const [{ kitIds: sharedKitIds, initialMix }, setSharedKitState] = useState(docSharedKitTuUrl);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved ? saved === 'dark' : false; // Default calm editorial light gallery
    } catch {
      return false;
    }
  });

  const [userStyles, setUserStyles] = useState<StyleItem[]>(() =>
    docMang(STORAGE_KEY, (x): x is StyleItem => typeof (x as StyleItem | null)?.id === 'string'),
  );
  const [favs, setFavs] = useState<Set<string>>(() => new Set(docMang(FAV_KEY, (x): x is string => typeof x === 'string').map(mauGiu)));
  const [communityStats, setCommunityStats] = useState<Record<string, StyleStat>>(() => readLocalStats());
  const [communityProofs, setCommunityProofs] = useState<StyleProof[]>(() => readLocalProofs());
  const [votedIds, setVotedIds] = useState<Set<string>>(() => readVotedIds());
  const [isLiveDb, setIsLiveDb] = useState(false);

  useEffect(() => {
    fetchCommunityState().then(({ live, stats, proofs }) => {
      setIsLiveDb(live);
      if (Object.keys(stats).length > 0) setCommunityStats(stats);
      if (proofs.length > 0) setCommunityProofs(proofs);
    });
  }, []);

  const recordUse = (styleId: string) => {
    setCommunityStats((prev) => {
      const cur = prev[styleId] || { uses: 0, upvotes: 0 };
      const next = { ...prev, [styleId]: { ...cur, uses: cur.uses + 1 } };
      saveLocalStats(next);
      return next;
    });
    void postCommunityAction({ action: 'use', styleId });
  };

  const handleUpvote = (styleId: string) => {
    if (votedIds.has(styleId)) {
      showToast('Bạn đã vote mẫu này rồi!');
      return;
    }
    const nextVoted = new Set(votedIds);
    nextVoted.add(styleId);
    setVotedIds(nextVoted);
    saveVotedIds(nextVoted);
    setCommunityStats((prev) => {
      const cur = prev[styleId] || { uses: 0, upvotes: 0 };
      const next = { ...prev, [styleId]: { ...cur, upvotes: cur.upvotes + 1 } };
      saveLocalStats(next);
      return next;
    });
    showToast('Đã ghi nhận bình chọn!');
    void postCommunityAction({ action: 'upvote', styleId });
  };

  const handleAddProof = async (payload: { styleId: string; author: string; toolUsed: string; mediaUrl: string; note: string }) => {
    const res = await postCommunityAction({ action: 'add_proof', ...payload });
    const created: StyleProof =
      (res.data?.proof as StyleProof | undefined) || {
        id: `local-${Date.now()}`,
        style_id: payload.styleId,
        author: payload.author,
        tool_used: payload.toolUsed,
        media_url: payload.mediaUrl,
        note: payload.note,
        created_at: new Date().toISOString(),
      };
    setCommunityProofs((prev) => {
      const next = [created, ...prev];
      saveLocalProofs(next);
      return next;
    });
    showToast(res.live ? 'Đã đăng thành phẩm lên kho chung!' : 'Đã ghim thành phẩm (sẽ đồng bộ toàn cầu khi nối Supabase)');
  };

  useEffect(() => {
    ghi(THEME_KEY, isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    ghi(STORAGE_KEY, JSON.stringify(userStyles));
  }, [userStyles]);

  useEffect(() => {
    ghi(FAV_KEY, JSON.stringify([...favs]));
  }, [favs]);

  const toggleFav = (id: string) =>
    setFavs((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  // Mỗi mẫu có link riêng. Mở thẳng từ link thì chèn trang thư viện vào trước để nút Back đóng chi tiết.
  useEffect(() => {
    if ((idTuLink() || soTuLink()) && !history.state?.moChiTiet) {
      const link = location.href;
      history.replaceState(null, '', linkGoc());
      history.pushState({ moChiTiet: true }, '', link);
    }
    const dongBo = () => {
      dangDong.current = false;
      setOpenId(idTuLink());
      setSoIds(soTuLink());
    };
    window.addEventListener('popstate', dongBo);
    window.addEventListener('hashchange', dongBo);
    return () => {
      window.removeEventListener('popstate', dongBo);
      window.removeEventListener('hashchange', dongBo);
    };
  }, []);

  const openDetail = (id: string) => {
    history.pushState({ moChiTiet: true }, '', LINK_PREFIX + encodeURIComponent(id));
    setOpenId(id);
    setSoIds(null);
  };

  // Từ chi tiết sang mẫu gần giống: thay địa chỉ chứ không chồng thêm, để một lần Back hoặc Đóng là về nơi đã mở
  const doiChiTiet = (id: string) => {
    history.replaceState({ moChiTiet: true }, '', LINK_PREFIX + encodeURIComponent(id));
    setOpenId(id);
  };

  const moSoSanh = (ids: string[]) => {
    history.pushState({ moChiTiet: true }, '', SO_PREFIX + ids.map(encodeURIComponent).join(','));
    setSoIds(ids);
    setOpenId(null);
    setToastMsg(null);
  };

  const doiChon = (id: string) => {
    if (chon.includes(id)) setChon(chon.filter((x) => x !== id));
    else if (chon.length >= TOI_DA_SO) showToast(`So sánh tối đa ${TOI_DA_SO} mẫu`);
    else setChon([...chon, id]);
  };

  const thoatChon = () => {
    setDangChon(false);
    setChon([]);
  };

  const closeDetail = () => {
    if ((!idTuLink() && !soTuLink()) || dangDong.current) return;
    if (history.state?.moChiTiet) {
      dangDong.current = true; // back() chạy trễ, chặn bấm đóng hai lần
      history.back();
    } else {
      history.replaceState(null, '', linkGoc());
      setOpenId(null);
      setSoIds(null);
    }
  };

  // Keyboard shortcut: "/" or Cmd/Ctrl+K focuses search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA')) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if (e.key === 'Escape') {
        closeDetail();
        setShowAddModal(false);
        setShowConnectAi(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Mỗi id chỉ xuất hiện một lần: id trùng làm React giữ lại thẻ cũ khi đổi nhóm
  const allStyles = useMemo(() => {
    const seen = new Set<string>();
    return [...userStyles, ...STYLES].filter((s) => !seen.has(s.id) && seen.add(s.id));
  }, [userStyles]);

  // Register W3C WebMCP tools silently for AI-native browsers
  useEffect(() => {
    setWebMcpActive(registerWebMcpTools(allStyles, openDetail));
  }, [allStyles]);

  const laTuThem = (id: string) => userStyles.some((s) => s.id === id);

  const selectedStyle = useMemo(() => allStyles.find((s) => s.id === openId) ?? null, [allStyles, openId]);

  useEffect(() => {
    if (openId && !selectedStyle) {
      showToast(openId in TAM_AN ? 'Mẫu này đang tạm ẩn, chờ có demo đúng' : 'Không tìm thấy mẫu trong link này');
      closeDetail();
    }
  }, [openId, selectedStyle]);

  const theoId = useMemo(() => new Map(allStyles.map((s) => [s.id, s])), [allStyles]);
  const layMau = (ids: string[]) => ids.map((id) => theoId.get(id)).filter((s): s is StyleItem => Boolean(s));
  const mauSoSanh = soIds ? layMau(soIds) : [];

  useEffect(() => {
    if (soIds && mauSoSanh.length < 2) {
      showToast('Link so sánh không còn đủ 2 mẫu');
      closeDetail();
    }
  }, [soIds, mauSoSanh.length]);

  const counts = useMemo(
    () => ({
      all: allStyles.length,
      moi: allStyles.filter((s) => MOI.has(s.id)).length,
      fav: allStyles.filter((s) => favs.has(s.id)).length,
      custom: allStyles.filter((s) => s.category === 'custom').length,
      image: allStyles.filter((s) => s.category === 'image').length,
      video: allStyles.filter((s) => s.category === 'video').length,
      explainer: allStyles.filter((s) => s.category === 'explainer').length,
      artmotion: allStyles.filter((s) => s.category === 'artmotion').length,
      stickman: allStyles.filter((s) => s.category === 'stickman').length,
    }),
    [allStyles, favs],
  );

  // Dynamic sub-categories for the currently active tab
  const subCategories = useMemo(() => {
    if (tab === 'all' || tab === 'fav' || tab === 'moi' || tab === 'trending') return [];
    const set = new Set<string>();
    allStyles.forEach((s) => {
      if (s.category === tab) set.add(s.subCategory);
    });
    const thuTu = (NHOM_CON[tab] ?? []).filter((n) => set.has(n));
    return [...new Set([...thuTu, ...set])];
  }, [allStyles, tab]);

  const activeKitStyles = useMemo(() => {
    if (sharedKitIds) {
      const set = new Set(sharedKitIds);
      return allStyles.filter((s) => set.has(s.id));
    }
    return allStyles.filter((s) => favs.has(s.id));
  }, [allStyles, favs, sharedKitIds]);

  const filteredStyles = useMemo(() => {
    if (sharedKitIds) {
      return timKiem(activeKitStyles, query);
    }
    const trongNhom = allStyles.filter((item) => {
      if (tab === 'fav') return favs.has(item.id);
      if (tab === 'moi' ? !MOI.has(item.id) : tab !== 'all' && tab !== 'trending' && item.category !== tab) return false;
      if (!matchesGoal(item, goalFilter)) return false;
      return subFilter === 'all' || item.subCategory === subFilter;
    });
    if (tab === 'fav') return timKiem(trongNhom, query);
    if (tab === 'trending') {
      return timKiem(trongNhom, query).sort((a, b) => {
        const sa = communityStats[a.id] || { uses: 0, upvotes: 0 };
        const sb = communityStats[b.id] || { uses: 0, upvotes: 0 };
        const scoreA = sa.upvotes * 3 + sa.uses + (a.ketQuaThu?.length ? 2 : 0) + (a.category === 'custom' ? 1 : 0);
        const scoreB = sb.upvotes * 3 + sb.uses + (b.ketQuaThu?.length ? 2 : 0) + (b.category === 'custom' ? 1 : 0);
        return scoreB - scoreA;
      });
    }
    // Mẫu người dùng tự thêm luôn đứng đầu
    const tuThem = new Set(userStyles.map((s) => s.id));
    const xep = [...trongNhom.filter((s) => tuThem.has(s.id)), ...xepXen(trongNhom.filter((s) => !tuThem.has(s.id)), tab === 'moi')];
    return timKiem(xep, query);
  }, [userStyles, allStyles, tab, goalFilter, subFilter, query, favs, sharedKitIds, activeKitStyles, communityStats]);

  const displayedStyles = useMemo(() => filteredStyles.slice(0, visibleCount), [filteredStyles, visibleCount]);

  const handleTabChange = (nextTab: FilterTab) => {
    setTab(nextTab);
    setSubFilter('all');
    setVisibleCount(PAGE_SIZE);
  };

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2200);
  };

  const quickCopy = async (e: React.MouseEvent, text: string, key: string, label: string) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      showToast(`Đã copy ${label}`);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {}
  };

  const exportUserStyles = () => {
    const blob = new Blob([JSON.stringify(userStyles, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'custom-styles.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Theme tokens (Apple HIG >= 4.5:1 contrast in both Light Editorial Gallery & Dark Studio)
  const bgCanvas = isDark ? 'bg-[#0B0C0F] text-[#F4F4F5]' : 'bg-[#FAF9F6] text-[#141413]';
  const headerBg = isDark
    ? 'bg-[#0B0C0F]/85 border-white/[0.08]'
    : 'bg-[#FAF9F6]/85 border-black/[0.07]';
  const cardBg = isDark
    ? 'bg-[#12141A] border-white/[0.08] hover:border-white/25'
    : 'bg-white border-black/[0.08] hover:border-black/25 shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.07)]';
  const mutedText = isDark ? 'text-zinc-400' : 'text-stone-500';
  const subtleBg = isDark ? 'bg-white/[0.05] text-zinc-300 border-white/[0.08]' : 'bg-black/[0.04] text-stone-700 border-black/[0.07]';
  const inputBg = isDark
    ? 'bg-[#12141A] border-white/12 text-white placeholder:text-zinc-500 focus:border-white/40'
    : 'bg-white border-black/12 text-[#141413] placeholder:text-stone-400 focus:border-black/40';

  return (
    <div className={`min-h-screen transition-colors duration-200 ${bgCanvas}`}>
      {/* Minimal Sticky Navigation */}
      <header className={`sticky top-0 z-30 border-b backdrop-blur-xl ${headerBg}`}>
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center font-extrabold text-xs tracking-tight ${isDark ? 'bg-white text-black' : 'bg-[#141413] text-white'}`}>
              AS
            </div>
            <div className="flex items-baseline gap-2.5 min-w-0 whitespace-nowrap">
              <span className="text-sm font-bold tracking-tight truncate">AI Style Library</span>
              <span className={`text-xs font-mono hidden md:inline ${mutedText}`}>{allStyles.length} styles</span>
            </div>
          </div>

          {/* Điện thoại: chỉ còn biểu tượng, vùng bấm 44px; nhãn nằm ở aria-label */}
          <div className="flex items-center gap-2 shrink-0 whitespace-nowrap">
            {userStyles.length > 0 && (
              <button
                onClick={exportUserStyles}
                aria-label={`Xuất JSON (${userStyles.length})`}
                className={`h-11 min-w-11 sm:h-9 justify-center sm:px-3 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition cursor-pointer ${subtleBg}`}
              >
                <Download className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                <span className="hidden md:inline">Xuất JSON ({userStyles.length})</span>
              </button>
            )}
            <button
              onClick={() => setShowConnectAi(true)}
              aria-label="Kết nối AI"
              className={`h-11 min-w-11 sm:h-9 justify-center sm:px-3 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${subtleBg} hover:opacity-90`}
              title="Kết nối AI-Native: skills.sh, Remote MCP, WebMCP, /llms.txt"
            >
              <Cpu className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#CC6B49]" />
              <span className="hidden sm:inline">Kết nối AI</span>
            </button>
            <button
              onClick={() => setIsDark((d) => !d)}
              aria-label="Đổi giao diện Sáng / Tối"
              className={`w-11 h-11 sm:w-9 sm:h-9 rounded-lg border flex items-center justify-center transition cursor-pointer ${subtleBg}`}
              title={isDark ? 'Chuyển sang nền Sáng' : 'Chuyển sang nền Tối'}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <div className="relative">
              <button
                onClick={() => setShowContributeMenu((v) => !v)}
                aria-label="Đóng góp phong cách"
                aria-expanded={showContributeMenu}
                className={`h-11 min-w-11 sm:h-9 justify-center sm:px-3.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                  isDark ? 'bg-white text-black hover:bg-zinc-200' : 'bg-[#141413] text-white hover:bg-stone-800'
                }`}
              >
                <Plus className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                <span className="hidden sm:inline">Đóng góp</span>
              </button>
              {showContributeMenu && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowContributeMenu(false)} />
                  <div
                    className={`absolute right-0 mt-2 w-60 rounded-xl border p-1.5 shadow-xl z-50 ${
                      isDark ? 'bg-[#16181F] border-white/12 text-white' : 'bg-white border-black/10 text-[#141413]'
                    }`}
                  >
                    <button
                      onClick={() => {
                        setShowContributeMenu(false);
                        setShowVideoSubmit(true);
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-lg text-xs flex items-start gap-2.5 transition cursor-pointer ${
                        isDark ? 'hover:bg-white/[0.07]' : 'hover:bg-black/[0.04]'
                      }`}
                    >
                      <Upload className="w-4 h-4 text-[#CC6B49] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold">Gửi video phong cách mới</div>
                        <div className={`text-[11px] ${mutedText}`}>Qua cổng kiểm trùng → về kho duyệt</div>
                      </div>
                    </button>
                    <button
                      onClick={() => {
                        setShowContributeMenu(false);
                        setShowAddModal(true);
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-lg text-xs flex items-start gap-2.5 transition cursor-pointer ${
                        isDark ? 'hover:bg-white/[0.07]' : 'hover:bg-black/[0.04]'
                      }`}
                    >
                      <Plus className="w-4 h-4 text-[#CC6B49] shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold">Thêm phong cách bằng prompt</div>
                        <div className={`text-[11px] ${mutedText}`}>Nhập prompt hoặc gửi lên Kho Chung</div>
                      </div>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Focused Compact Editorial Hero */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-6 pb-4">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h1 className="text-2xl sm:text-[34px] font-extrabold tracking-[-0.03em] leading-[1.15]">
              Chọn đúng phong cách AI, đưa AI làm theo.
            </h1>
            <p className={`text-xs sm:text-sm mt-2 leading-relaxed ${mutedText}`}>
              Kho lưu trữ <strong>{allStyles.length} phong cách</strong> Ảnh AI, Video AI, Explainer 3D, Hội họa và Stickman — bấm Copy cho AI hoặc mở thẻ để tải mẫu và lấy file <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-400">STYLE.md</code>.
            </p>
          </div>

          {/* Search with Keyboard Hint */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${mutedText}`} />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Tìm bản đồ, số liệu, quảng cáo..."
              className={`w-full pl-10 pr-14 py-2.5 rounded-xl border text-sm focus:outline-none transition ${inputBg}`}
            />
            {query ? (
              <button
                onClick={() => setQuery('')}
                className={`absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded hover:bg-black/10 cursor-pointer ${mutedText}`}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <kbd className={`hidden sm:inline-block absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono px-1.5 py-0.5 rounded border ${subtleBg}`}>
                Ctrl K
              </kbd>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-5 flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'all', label: 'Tất cả', count: counts.all, icon: Layers },
              { id: 'moi', label: 'Mới thêm', count: counts.moi, icon: Clock },
              { id: 'trending', label: 'Thịnh hành', count: counts.all, icon: Flame },
              { id: 'custom', label: 'Tự sáng tạo', count: counts.custom, icon: Star },
              { id: 'image', label: 'Ảnh AI', count: counts.image, icon: ImageIcon },
              { id: 'video', label: 'Video AI', count: counts.video, icon: Film },
              { id: 'explainer', label: 'Explainer 3D', count: counts.explainer, icon: Code2 },
              { id: 'artmotion', label: 'Art Motion', count: counts.artmotion, icon: Palette },
              { id: 'stickman', label: 'Stickman', count: counts.stickman, icon: Sparkles },
              { id: 'fav', label: 'Yêu thích', count: counts.fav, icon: Heart },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabChange(item.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                  active
                    ? isDark
                      ? 'bg-white text-black'
                      : 'bg-[#141413] text-white'
                    : `border ${subtleBg} hover:opacity-90`
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
                <span className={`text-[11px] font-mono ${active ? 'opacity-70' : 'opacity-60'}`}>{item.count}</span>
              </button>
            );
          })}
          <button
            onClick={() => (dangChon ? thoatChon() : setDangChon(true))}
            aria-pressed={dangChon}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer border border-dashed ${
              dangChon ? 'bg-[#E5A93C] text-black border-transparent' : isDark ? 'border-white/30 text-zinc-300' : 'border-black/30 text-stone-700'
            }`}
          >
            <Columns3 className="w-3.5 h-3.5" /> So sánh
          </button>
        </div>

        {/* Goal Filter Pills (Thực chiến theo mục tiêu) */}
        {!sharedKitIds && tab !== 'fav' && (
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <span className={`text-[11px] font-semibold flex items-center gap-1 mr-1 ${mutedText}`}>
              <Target className="w-3 h-3" /> Mục tiêu:
            </span>
            {GOAL_FILTERS.map((g) => (
              <button
                key={g.id}
                onClick={() => {
                  setGoalFilter(g.id);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition cursor-pointer ${
                  goalFilter === g.id
                    ? isDark
                      ? 'bg-[#CC6B49]/25 text-[#F5C563] font-semibold'
                      : 'bg-[#CC6B49]/15 text-[#9A4225] font-semibold'
                    : mutedText
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        )}

        {/* Optional Sub-category Filter Pills */}
        {subCategories.length > 1 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setSubFilter('all')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition cursor-pointer ${
                subFilter === 'all'
                  ? isDark
                    ? 'bg-amber-400/20 text-amber-300'
                    : 'bg-amber-500/15 text-amber-900 font-semibold'
                  : mutedText
              }`}
            >
              Tất cả nhóm con
            </button>
            {subCategories.map((sub) => (
              <button
                key={sub}
                onClick={() => setSubFilter(sub)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition cursor-pointer ${
                  subFilter === sub
                    ? isDark
                      ? 'bg-amber-400/20 text-amber-300'
                      : 'bg-amber-500/15 text-amber-900 font-semibold'
                    : mutedText
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Clean Gallery Grid (Zero card-in-card clutter) */}
      <main className="max-w-[1360px] mx-auto px-5 sm:px-8 pb-20">
        {(tab === 'fav' || Boolean(sharedKitIds)) && activeKitStyles.length > 0 && (
          <BrandKitBar
            kitStyles={activeKitStyles}
            isDark={isDark}
            isSharedKitView={Boolean(sharedKitIds)}
            initialMix={initialMix}
            onExitSharedKit={() => {
              setSharedKitState({ kitIds: null, initialMix: null });
              history.replaceState(null, '', location.pathname);
            }}
            onToast={showToast}
          />
        )}
        {displayedStyles.length === 0 ? (
          <div className={`text-center py-24 rounded-2xl border border-dashed ${isDark ? 'border-white/15' : 'border-black/15'}`}>
            <p className={`text-sm ${mutedText}`}>
              {tab === 'fav' && !query.trim()
                ? 'Chưa có mẫu yêu thích. Bấm hình trái tim trên thẻ để lưu lại.'
                : `Không tìm thấy phong cách nào khớp với "${query}".`}
            </p>
            <button
              onClick={() => {
                setQuery('');
                handleTabChange('all');
              }}
              className={`mt-4 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${isDark ? 'bg-white text-black' : 'bg-[#141413] text-white'}`}
            >
              Xem lại tất cả {allStyles.length} phong cách
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedStyles.map((item) => (
                <article
                  key={item.id}
                  onClick={() => (dangChon ? doiChon(item.id) : openDetail(item.id))}
                  className={`group rounded-2xl border overflow-hidden flex flex-col transition-all duration-300 ease-out hover:-translate-y-1 cursor-pointer ${cardBg} ${chon.includes(item.id) ? 'ring-3 ring-[#E5A93C]' : ''}`}
                >
                  <div className="relative">
                    <StylePreview style={item} />
                    {dangChon ? (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          doiChon(item.id);
                        }}
                        aria-pressed={chon.includes(item.id)}
                        aria-label={`${chon.includes(item.id) ? 'Bỏ chọn' : 'Chọn'} ${item.nameVi} để so sánh`}
                        className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full border-2 border-white flex items-center justify-center transition cursor-pointer ${chon.includes(item.id) ? 'bg-[#E5A93C] text-black' : 'bg-black/40 text-transparent'}`}
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFav(item.id);
                      }}
                      aria-pressed={favs.has(item.id)}
                      aria-label={favs.has(item.id) ? `Bỏ thích ${item.nameVi}` : `Yêu thích ${item.nameVi}`}
                      className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/30 hover:bg-black/60 text-white flex items-center justify-center transition cursor-pointer"
                    >
                      <Heart className={`w-4 h-4 ${favs.has(item.id) ? 'fill-rose-500 text-rose-500' : ''}`} />
                    </button>
                    )}
                  </div>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className={`text-[11px] font-medium truncate ${mutedText}`}>{item.subCategory}</span>
                      <button
                        onClick={(e) => quickCopy(e, item.tag, `tag-${item.id}`, item.tag)}
                        className={`font-mono text-[11px] shrink-0 transition cursor-pointer ${
                          isDark ? 'text-amber-300 hover:text-white' : 'text-amber-700 hover:text-black'
                        }`}
                        title="Copy từ khóa gọi nhanh"
                      >
                        {copiedId === `tag-${item.id}` ? '✓ Đã copy' : item.tag}
                      </button>
                    </div>

                    <h3 className="text-[16px] font-bold tracking-tight leading-snug">
                      {item.nameVi}
                    </h3>
                    <p className={`text-[13px] mt-1.5 leading-relaxed line-clamp-2 flex-1 ${mutedText}`}>
                      {item.summaryVi}
                    </p>

                    <div className={`mt-4 pt-3.5 border-t flex items-center justify-between gap-2 ${isDark ? 'border-white/[0.07]' : 'border-black/[0.06]'}`}>
                      <span className={`text-[11px] font-mono truncate ${mutedText}`}>
                        {(communityStats[item.id]?.uses || communityStats[item.id]?.upvotes)
                          ? `🔥 ${(communityStats[item.id]?.uses || 0) + (communityStats[item.id]?.upvotes || 0)} · `
                          : ''}
                        {item.ketQuaThu?.length ? 'Đã thử · ' : ''}
                        {item.sourceRepo}
                      </span>
                      <button
                        onClick={(e) => {
                          recordUse(item.id);
                          quickCopy(e, copyChoAi(item, location.origin, !laTuThem(item.id)), `prompt-${item.id}`, `cho AI: ${item.nameVi}`);
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 shrink-0 transition cursor-pointer ${
                          copiedId === `prompt-${item.id}`
                            ? 'bg-emerald-600 text-white'
                            : isDark
                              ? 'bg-white/[0.08] hover:bg-white hover:text-black text-white'
                              : 'bg-black/[0.05] hover:bg-[#141413] hover:text-white text-[#141413]'
                        }`}
                      >
                        {copiedId === `prompt-${item.id}` ? (
                          <>
                            <Check className="w-3.5 h-3.5" /> Đã copy
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" /> Copy cho AI
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Clean Load More Pagination */}
            {filteredStyles.length > visibleCount && (
              <div className="mt-12 text-center">
                <button
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className={`px-6 py-3 rounded-full border text-sm font-semibold transition cursor-pointer ${subtleBg} hover:opacity-85`}
                >
                  Xem thêm ({displayedStyles.length} / {filteredStyles.length} phong cách)
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* Subtle Floating Copy Toast */}
      {toastMsg && (
        <div className={`fixed ${dangChon && !soIds ? 'bottom-24' : 'bottom-6'} left-1/2 -translate-x-1/2 z-[60] px-4 py-2.5 rounded-full bg-[#141413] text-white text-xs font-semibold shadow-2xl border border-white/15 flex items-center gap-2`}>
          <Check className="w-3.5 h-3.5 text-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      <StyleModal
        style={selectedStyle}
        onClose={closeDetail}
        isFav={openId !== null && favs.has(openId)}
        onToggleFav={() => openId && toggleFav(openId)}
        link={location.origin + linkGoc() + LINK_PREFIX + encodeURIComponent(openId ?? '')}
        isUserStyle={openId !== null && laTuThem(openId)}
        stat={openId ? communityStats[openId] : undefined}
        hasVoted={openId !== null && votedIds.has(openId)}
        onUpvote={handleUpvote}
        onRecordUse={recordUse}
        proofs={openId ? communityProofs.filter((p) => p.style_id === openId) : []}
        isLiveDb={isLiveDb}
        onAddProof={handleAddProof}
        ganGiong={openId ? layMau(GAN_GIONG[openId] ?? []) : []}
        onMoMau={doiChiTiet}
        onSoSanh={moSoSanh}
      />
      {dangChon && !openId && mauSoSanh.length < 2 && (
        <ThanhSoSanh chon={layMau(chon)} isDark={isDark} onBo={doiChon} onXem={() => moSoSanh(chon)} onThoat={thoatChon} />
      )}
      {mauSoSanh.length >= 2 && (
        <KhungSoSanh
          mau={mauSoSanh}
          copiedId={copiedId}
          onCopy={(e, s) => {
            recordUse(s.id);
            quickCopy(e, copyChoAi(s, location.origin, !laTuThem(s.id)), `prompt-${s.id}`, `cho AI: ${s.nameVi}`);
          }}
          onChiTiet={openDetail}
          onClose={closeDetail}
        />
      )}
      <VideoSubmitModal
        open={showVideoSubmit}
        onClose={() => setShowVideoSubmit(false)}
        allStyles={allStyles}
        onOpenExisting={openDetail}
        onToast={showToast}
      />
      <ConnectAiModal
        open={showConnectAi}
        onClose={() => setShowConnectAi(false)}
        totalStyles={allStyles.length}
        webMcpActive={webMcpActive}
      />
      <AddStyleModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={(item) => {
          setUserStyles((prev) => [item, ...prev]);
          showToast(`Đã lưu phong cách "${item.nameVi}"`);
        }}
      />
    </div>
  );
}
