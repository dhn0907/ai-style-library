import { Suspense, lazy, useDeferredValue, useEffect, useLayoutEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import {
  Search,
  Copy,
  Check,
  Film,
  Layers,
  Plus,
  Download,
  Sun,
  Moon,
  X,
  Heart,
  Cpu,
  Columns3,
  Upload,
  SlidersHorizontal,
  ChevronRight,
  ShoppingBag,
  Lightbulb,
  Clapperboard,
  Smile,
  Type,
  Palette,
  Scissors,
  Camera,
  Gamepad2,
  Ratio,
  Map as MapIcon,
  ArrowUp,
  ScanSearch,
  GalleryVertical,
} from 'lucide-react';
import type { StyleItem } from './data/styles';
import { STYLES } from './data/library';
import { GIONG, TAM_AN } from './data/demo';
import { TI_LE } from './data/ti-le-hinh';
import { xepTrangDau } from './data/trang-dau';
import { timKiem } from './utils/search';
import { xepMuc, xepXen } from './utils/xepXen';
import { docMang, ghi } from './utils/storage';
import { copyChoAi } from './utils/copyChoAi';
import { chuyenChiTiet, dongPhong, ghiNoiMo, hienLanLuot, kieuCuon } from './utils/chuyenDong';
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
import { VisualLensModal } from './components/VisualLensModal';
import { CinematicHero } from './components/CinematicHero';
import { DungLuoi } from './components/HinhMau';
import type { PhongChieuProps } from './components/PhongChieu';
import { KhungSoSanh, ThanhSoSanh, TOI_DA_SO } from './components/SoSanh';
import { NHOM_NHU_CAU, nhomNhuCau, tenNhomNhuCau, type NhomNhuCau } from './data/nhom-nhu-cau';
import GAN_GIONG from 'virtual:gan-giong';

/** Phòng chiếu tải riêng khi cần. Tải hỏng (mất mạng, web vừa cập nhật) thì báo rồi đóng, không làm sập trang. */
const taiPhong = () => import('./components/PhongChieu');
function PhongHong({ onLoi }: PhongChieuProps) {
  useEffect(onLoi, []);
  return null;
}
const PhongChieu = lazy<ComponentType<PhongChieuProps>>(() => taiPhong().catch(() => ({ default: PhongHong })));

type FilterTab = 'all' | 'fav' | NhomNhuCau;
type DangLoc = 'all' | 'video' | 'anh';
type KhungLoc = 'all' | 'doc' | 'ngang' | 'khac';
const DANG_LOC: { id: DangLoc; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'video', label: 'Video' },
  { id: 'anh', label: 'Ảnh' },
];
const KHUNG_LOC: { id: KhungLoc; label: string }[] = [
  { id: 'all', label: 'Mọi khung' },
  { id: 'doc', label: 'Dọc 9:16' },
  { id: 'ngang', label: 'Ngang 16:9' },
  { id: 'khac', label: 'Vuông và khung khác' },
];
const hopKhung = (s: StyleItem, k: KhungLoc) => {
  const [doc, ngang] = [s.aspectRatio.includes('9:16'), s.aspectRatio.includes('16:9')];
  return k === 'all' || (k === 'doc' ? doc : k === 'ngang' ? ngang : !doc && !ngang);
};
const ICON_NHOM: Record<NhomNhuCau, typeof Layers> = {
  'ban-hang': ShoppingBag,
  'kien-thuc': Lightbulb,
  'so-lieu': MapIcon,
  phim: Clapperboard,
  'nhan-vat': Smile,
  chu: Type,
  tranh: Palette,
  'chat-lieu': Scissors,
  'goc-may': Camera,
  game: Gamepad2,
};
const STORAGE_KEY = 'ai-style-library-custom-v1';
const THEME_KEY = 'ai-style-library-theme-v1';
const FAV_KEY = 'ai-style-library-favorites-v1';
const PAGE_SIZE = 30;
const LINK_PREFIX = '#/mau/';
/** Địa chỉ để gửi cho người khác: trang có sẵn ảnh và tên mẫu cho Zalo, Facebook (scripts/lib/the-chia-se.mjs). */
const DUONG_MAU = /^\/m\/([^/]+)\/?$/;
const linkGui = (id: string) => `${location.origin}/m/${encodeURIComponent(id)}`;
const SO_PREFIX = '#/so-sanh/';
const PHONG = '#/phong-chieu';

/** Mẫu đã cất vì trùng kiểu thì dùng mẫu giữ lại, để link và mục yêu thích cũ vẫn chạy. */
const mauGiu = (id: string) => GIONG[id] ?? id;

/** id của mẫu đang mở, đọc từ địa chỉ trang (vd /m/ev-bento-keynote, #/mau/ev-bento-keynote hoặc ?style=ev-bento-keynote). */
function idTuLink(): string | null {
  if (location.hash.startsWith(LINK_PREFIX)) {
    try {
      return mauGiu(decodeURIComponent(location.hash.slice(LINK_PREFIX.length))) || null;
    } catch {
      return null;
    }
  }
  if (location.hash.startsWith(SO_PREFIX) || location.hash.startsWith(PHONG)) return null;
  try {
    const id = DUONG_MAU.exec(location.pathname)?.[1];
    if (id) return mauGiu(decodeURIComponent(id));
  } catch {
    return null;
  }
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

/** Phòng chiếu đang mở ở mẫu nào (vd #/phong-chieu/id1). Chỉ #/phong-chieu thì trả về chuỗi trống: từ mẫu đầu. */
function phongTuLink(): string | null {
  const [, id] = new RegExp(`^${PHONG}(?:/(.*))?$`).exec(location.hash) ?? [null, null];
  if (id === null) return null;
  try {
    return mauGiu(decodeURIComponent(id ?? ''));
  } catch {
    return '';
  }
}
const coTrangMo = () => Boolean(idTuLink() || soTuLink()) || phongTuLink() !== null;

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
/** Địa chỉ của thư viện khi đã đóng chi tiết: bỏ /m/<id> và ?style= để không tự mở lại. */
const linkGoc = () => {
  const duong = location.pathname.startsWith('/m/') ? '/' : location.pathname;
  const sp = new URLSearchParams(location.search);
  if (!sp.has('style')) return duong + location.search;
  sp.delete('style');
  return duong + (sp.size ? `?${sp}` : '');
};

/**
 * Khung của thẻ theo đúng tỉ lệ hình thật (ti-le-hinh.ts), kẹp trong 9:16 đến 1,9:1; hình dài hơn thì cắt bớt mép.
 * Mẫu vẽ bằng code và mẫu người dùng tự thêm không có số đo: lấy theo khung ghi trong dữ liệu.
 */
function khungThe(s: StyleItem): { tiLe: number; vuaKhung: boolean } {
  const that = TI_LE.get(s.id);
  if (that) return { tiLe: Math.min(1.9, Math.max(0.5625, that)), vuaKhung: true };
  if (s.customDemo) return { tiLe: s.customDemo === 'code-noir' ? 1.6 : 0.8, vuaKhung: false };
  const ngang = s.aspectRatio.includes('16:9');
  return { tiLe: ngang ? 16 / 9 : s.aspectRatio.includes('9:16') ? 9 / 16 : 1, vuaKhung: false };
}

function getColumnCount(w: number): number {
  if (w >= 1536) return 5;
  if (w >= 1280) return 4;
  if (w >= 1024) return 3;
  if (w >= 480) return 2;
  return 1;
}

export default function App() {
  const [tab, setTab] = useState<FilterTab>('all');
  const [dangFilter, setDangFilter] = useState<DangLoc>('all');
  const [khungFilter, setKhungFilter] = useState<KhungLoc>('all');
  const [query, setQuery] = useState('');
  // Ô tìm nhận phím ngay, lưới thẻ tính lại sau một nhịp nên gõ nhanh không bị khựng
  const queryLuoi = useDeferredValue(query);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [openId, setOpenId] = useState<string | null>(idTuLink);
  const [soIds, setSoIds] = useState<string[] | null>(soTuLink);
  const [phong, setPhong] = useState<string | null>(phongTuLink);
  // Mở từ link hoặc từ chi tiết thì Phòng chiếu hiện luôn, không mờ dần từ lưới thẻ
  const phongNgay = useRef(phong !== null);
  const [dangChon, setDangChon] = useState(false);
  const [chon, setChon] = useState<string[]>([]);
  const dangDong = useRef(false);
  const dangMo = useRef<{ open: string | null; so: string[] | null; phong: string | null }>({ open: openId, so: soIds, phong });
  const [showAddModal, setShowAddModal] = useState(false);
  const [showVideoSubmit, setShowVideoSubmit] = useState(false);
  const [showVisualLens, setShowVisualLens] = useState(false);
  const [showConnectAi, setShowConnectAi] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [webMcpActive, setWebMcpActive] = useState(false);
  const [colCount, setColCount] = useState<number>(() =>
    typeof window !== 'undefined' ? getColumnCount(window.innerWidth) : 4,
  );

  useEffect(() => {
    const onResize = () => setColCount(getColumnCount(window.innerWidth));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  const [{ kitIds: sharedKitIds, initialMix }, setSharedKitState] = useState(docSharedKitTuUrl);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const tabsScrollRef = useRef<HTMLDivElement | null>(null);
  const [canScrollTabsRight, setCanScrollTabsRight] = useState(false);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 900);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const el = tabsScrollRef.current;
    if (!el) return;
    const check = () => {
      setCanScrollTabsRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
    };
    check();
    el.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      el.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, []);

  // Mục đang chọn luôn hiện trọn: cuộn thanh nhóm để nó nằm giữa phần không bị mép mờ che
  useEffect(() => {
    const el = tabsScrollRef.current;
    const nut = el?.querySelector<HTMLElement>(`[data-nhom="${tab}"]`);
    if (!el || !nut) return;
    const che = window.innerWidth < 640 ? 20 : 48;
    const [o, n] = [el.getBoundingClientRect(), nut.getBoundingClientRect()];
    el.scrollBy({ left: n.left - o.left - Math.max(0, (o.width - che - n.width) / 2), behavior: kieuCuon() });
  }, [tab]);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      return saved ? saved === 'dark' : true; // Default Velvety Obsidian Cinema Gallery (Midjourney / Apple Pro aesthetic)
    } catch {
      return true;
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
    if (coTrangMo() && !history.state?.moChiTiet) {
      const link = location.href;
      history.replaceState(null, '', linkGoc());
      themTrang(link);
    }
    const dongBo = () => {
      dangDong.current = false;
      const cu = dangMo.current;
      const moi = { open: idTuLink(), so: soTuLink(), phong: phongTuLink() };
      // Một lần Back phát cả popstate lẫn hashchange: chỉ chuyển cảnh cho lần đầu
      if (moi.open === cu.open && moi.so?.join() === cu.so?.join() && moi.phong === cu.phong) return;
      const dong = !moi.open && !moi.so && moi.phong === null;
      doiTrang(dong ? 'dong' : 'mo', dong ? cu.open : null, moi);
    };
    window.addEventListener('popstate', dongBo);
    window.addEventListener('hashchange', dongBo);
    return () => {
      window.removeEventListener('popstate', dongBo);
      window.removeEventListener('hashchange', dongBo);
    };
  }, []);

  /** Mở thêm một lớp. `sau` là số lần Back để về thư viện. */
  const themTrang = (link: string) => history.pushState({ moChiTiet: true, sau: (history.state?.sau ?? 0) + 1 }, '', link);

  /** Đổi giữa thư viện, chi tiết, so sánh và Phòng chiếu. Ghi ngay `dangMo` vì state chỉ đổi sau khi chuyển cảnh bắt đầu, trong lúc đó người dùng có thể đã bấm Esc. */
  const doiTrang = (kieu: 'mo' | 'dong', hinhCua: string | null, moi: { open?: string | null; so?: string[] | null; phong?: string | null }) => {
    const { open = null, so = null, phong = null } = moi;
    const cu = dangMo.current;
    dangMo.current = { open, so, phong };
    const doi = () => {
      setOpenId(open);
      setSoIds(so);
      setPhong(phong);
    };
    if (phong !== null) {
      phongNgay.current = cu.open !== null;
      doi();
    } else if (cu.phong !== null && kieu === 'dong') dongPhong(doi);
    else chuyenChiTiet(kieu, hinhCua, doi);
  };

  /** `tu`: hình vừa bấm, để nó phóng thành hình trong trang chi tiết. */
  const openDetail = (id: string, tu?: HTMLElement | null) => {
    themTrang(linkGoc() + LINK_PREFIX + encodeURIComponent(id));
    ghiNoiMo(id, tu ?? null);
    doiTrang('mo', tu ? id : null, { open: id });
  };

  // Từ chi tiết sang mẫu gần giống: thay địa chỉ chứ không chồng thêm, để một lần Back hoặc Đóng là về nơi đã mở
  const doiChiTiet = (id: string) => {
    history.replaceState(history.state, '', linkGoc() + LINK_PREFIX + encodeURIComponent(id));
    dangMo.current = { open: id, so: null, phong: null };
    setOpenId(id);
  };

  const moSoSanh = (ids: string[]) => {
    themTrang(linkGoc() + SO_PREFIX + ids.map(encodeURIComponent).join(','));
    doiTrang('mo', null, { so: ids });
    setToastMsg(null);
  };

  /** Mở Phòng chiếu ở mẫu `id`, không ghi thì từ mẫu đầu danh sách đang xem. */
  const moPhongChieu = (id = '') => {
    themTrang(linkGoc() + PHONG + (id && '/' + encodeURIComponent(id)));
    doiTrang('mo', null, { phong: id });
  };

  // Lướt sang mẫu khác chỉ thay địa chỉ, để một lần Back là ra khỏi Phòng chiếu
  const doiMauPhong = (id: string) => {
    if (dangMo.current.phong === null || dangDong.current) return;
    history.replaceState(history.state, '', `${linkGoc()}${PHONG}/${encodeURIComponent(id)}`);
    dangMo.current.phong = id;
  };

  const veThuVien = () => {
    const sau = history.state?.sau ?? 0;
    if (sau < 2 || dangDong.current) return closeDetail();
    dangDong.current = true;
    history.go(-sau);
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
    if (!coTrangMo() || dangDong.current) return;
    if (history.state?.moChiTiet) {
      dangDong.current = true; // back() chạy trễ, chặn bấm đóng hai lần
      history.back();
    } else {
      history.replaceState(null, '', linkGoc());
      doiTrang('dong', dangMo.current.open, {});
    }
  };

  // Keyboard shortcut: "/" or Cmd/Ctrl+K focuses search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Phòng chiếu che kín trang: không đưa tiêu điểm vào ô tìm phía sau
      if (dangMo.current.phong === null && ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA'))) {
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
    setWebMcpActive(registerWebMcpTools(allStyles, (id) => openDetail(id)));
  }, [allStyles]);

  const laTuThem = (id: string) => userStyles.some((s) => s.id === id);

  const selectedStyle = useMemo(() => allStyles.find((s) => s.id === openId) ?? null, [allStyles, openId]);

  useEffect(() => {
    if (openId && !selectedStyle) {
      showToast(openId in TAM_AN ? 'Mẫu này đang tạm ẩn, chờ có demo đúng' : 'Không tìm thấy mẫu trong link này');
      closeDetail();
    }
  }, [openId, selectedStyle]);

  useEffect(() => {
    if (phong && !allStyles.some((s) => s.id === phong)) {
      showToast(phong in TAM_AN ? 'Mẫu này đang tạm ẩn, chờ có demo đúng' : 'Không tìm thấy mẫu trong link này');
      closeDetail();
    }
  }, [phong]);

  // Trang rảnh thì tải sẵn mã Phòng chiếu, để bấm là mở ngay
  useEffect(() => {
    const hen = setTimeout(() => void taiPhong().catch(() => {}), 4000);
    return () => clearTimeout(hen);
  }, []);

  const theoId = useMemo(() => new Map(allStyles.map((s) => [s.id, s])), [allStyles]);
  const layMau = (ids: string[]) => ids.map((id) => theoId.get(id)).filter((s): s is StyleItem => Boolean(s));
  const mauSoSanh = soIds ? layMau(soIds) : [];

  useEffect(() => {
    if (soIds && mauSoSanh.length < 2) {
      showToast('Link so sánh không còn đủ 2 mẫu');
      closeDetail();
    }
  }, [soIds, mauSoSanh.length]);

  const counts = useMemo(() => {
    const dem: Partial<Record<FilterTab, number>> = { all: allStyles.length, fav: allStyles.filter((s) => favs.has(s.id)).length };
    for (const s of allStyles) {
      const nhom = nhomNhuCau(s);
      if (nhom) dem[nhom] = (dem[nhom] ?? 0) + 1;
    }
    return dem;
  }, [allStyles, favs]);

  const activeKitStyles = useMemo(() => {
    if (sharedKitIds) {
      const set = new Set(sharedKitIds);
      return allStyles.filter((s) => set.has(s.id));
    }
    return allStyles.filter((s) => favs.has(s.id));
  }, [allStyles, favs, sharedKitIds]);

  const filteredStyles = useMemo(() => {
    if (sharedKitIds) {
      return timKiem(activeKitStyles, queryLuoi);
    }
    const trongNhom = allStyles.filter((item) => {
      if (tab === 'fav') return favs.has(item.id);
      if (tab !== 'all' && nhomNhuCau(item) !== tab) return false;
      if (dangFilter !== 'all' && (item.category === 'image') !== (dangFilter === 'anh')) return false;
      return hopKhung(item, khungFilter);
    });
    if (tab === 'fav') return timKiem(trongNhom, queryLuoi);
    // Mẫu người dùng tự thêm luôn đứng đầu
    const tuThem = new Set(userStyles.map((s) => s.id));
    const xep = [...trongNhom.filter((s) => tuThem.has(s.id)), ...(tab === 'all' ? xepXen : xepMuc)(trongNhom.filter((s) => !tuThem.has(s.id)))];
    // Trang đầu khi chưa lọc, chưa tìm: mẫu mạnh lên trước. Đang tìm thì giữ nguyên thứ tự cũ để kết quả không đổi.
    if (tab === 'all' && dangFilter === 'all' && khungFilter === 'all' && !queryLuoi.trim()) {
      const dau = xep.filter((s) => tuThem.has(s.id));
      return [...dau, ...xepTrangDau(xep.slice(dau.length))];
    }
    return timKiem(xep, queryLuoi);
  }, [userStyles, allStyles, tab, dangFilter, khungFilter, queryLuoi, favs, sharedKitIds, activeKitStyles]);

  // Danh sách đang xem lúc mở một mẫu: giữ nguyên tới khi về thư viện, để bỏ tim hay đổi gì đó không làm nhảy thứ tự
  const dsXem = useRef(filteredStyles);
  if (!openId && !soIds && phong === null) dsXem.current = filteredStyles;
  const dsPhong = useMemo(() => {
    const mau = phong ? theoId.get(phong) : undefined;
    return mau && !dsXem.current.includes(mau) ? [mau, ...dsXem.current] : dsXem.current;
  }, [phong, theoId]);

  // Mẫu gần giống có thể nằm ngoài danh sách: khi đó trước/sau tính từ mẫu trong danh sách xem gần nhất
  const neo = useRef(-1);
  const oDay = openId ? dsXem.current.findIndex((s) => s.id === openId) : -1;
  if (!openId) neo.current = -1;
  else if (oDay >= 0) neo.current = oDay;
  const ke = (h: number) => (neo.current < 0 ? undefined : dsXem.current[oDay < 0 && h < 0 ? neo.current : neo.current + h]);

  const displayedStyles = useMemo(() => filteredStyles.slice(0, visibleCount), [filteredStyles, visibleCount]);
  const hasMoreStyles = filteredStyles.length > visibleCount;

  // Cuộn vô hạn kiểu Pinterest: tự nạp thêm 30 mẫu trước khi chạm đáy 900px (không cần bấm Xem thêm!)
  useEffect(() => {
    if (!hasMoreStyles) return;
    const el = loadMoreRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((c) => Math.min(c + PAGE_SIZE, filteredStyles.length));
        }
      },
      { rootMargin: '900px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMoreStyles, filteredStyles.length, visibleCount]);

  // Chia cột Masonry kiểu Pinterest (luôn bỏ vào cột ngắn nhất -> cân đều đáy, bấm Xem thêm không nhảy vị trí!)
  const masonryColumns = useMemo(() => {
    const cols: { item: StyleItem; tiLe: number; vuaKhung: boolean }[][] = Array.from({ length: colCount }, () => []);
    const heights = new Array<number>(colCount).fill(0);
    for (const item of displayedStyles) {
      let minIdx = 0;
      for (let i = 1; i < colCount; i++) {
        if (heights[i] < heights[minIdx]) minIdx = i;
      }
      const { tiLe, vuaKhung } = khungThe(item);
      cols[minIdx].push({ item, tiLe, vuaKhung });
      heights[minIdx] += 1 / tiLe + 0.18;
    }
    return cols;
  }, [displayedStyles, colCount]);

  // Rời "Tất cả" thì khung nổi bật biến mất: kéo trang theo để thanh nhóm đứng yên, không rơi vào giữa danh sách
  const thanhNhomO = useRef<number | null>(null);
  useLayoutEffect(() => {
    const lech = (tabsScrollRef.current?.getBoundingClientRect().top ?? 0) - (thanhNhomO.current ?? 0);
    if (thanhNhomO.current !== null && lech < 0) window.scrollBy(0, lech);
    thanhNhomO.current = null;
  }, [tab]);

  // Đổi nhóm, đổi lọc: thẻ trong màn hình hiện lần lượt. Đang tìm: chỉ thẻ vừa xuất hiện. Cuộn tải thêm: hiện cùng lúc.
  const luoiRef = useRef<HTMLDivElement | null>(null);
  const luotTruoc = useRef<{ khoa: string; ds: StyleItem[]; ids: Set<string> } | null>(null);
  useLayoutEffect(() => {
    const khoa = [tab, dangFilter, khungFilter, sharedKitIds].join('|');
    const truoc = luotTruoc.current;
    luotTruoc.current = { khoa, ds: filteredStyles, ids: new Set(displayedStyles.map((s) => s.id)) };
    if (!truoc || !luoiRef.current) return;
    const the = [...luoiRef.current.querySelectorAll<HTMLElement>('article')];
    if (truoc.khoa !== khoa) hienLanLuot(the);
    else hienLanLuot(the.filter((a) => !truoc.ids.has(a.dataset.id ?? '')), truoc.ds === filteredStyles);
  }, [displayedStyles]);

  const handleTabChange = (nextTab: FilterTab) => {
    thanhNhomO.current = tabsScrollRef.current?.getBoundingClientRect().top ?? null;
    setTab(nextTab);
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
    } catch {
      showToast('Trình duyệt chặn copy, hãy mở mẫu rồi chép tay');
    }
  };

  const copyMau = (e: React.MouseEvent, s: StyleItem) => {
    recordUse(s.id);
    quickCopy(e, copyChoAi(s, location.origin, !laTuThem(s.id)), `prompt-${s.id}`, `cho AI: ${s.nameVi}`);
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

  // Luxury Gallery Theme Tokens (Obsidian Cinema Dark / Museum Alabaster Light)
  const bgCanvas = isDark ? 'bg-[#070708] text-[#F5F5F7]' : 'bg-[#F7F5F0] text-[#141413]';
  const headerBg = isDark
    ? 'bg-[#070708]/75 border-white/[0.06]'
    : 'bg-[#F7F5F0]/80 border-black/[0.06]';
  const mutedText = isDark ? 'text-zinc-400' : 'text-stone-600';
  const subtleBg = isDark
    ? 'bg-white/[0.05] text-zinc-300 border-white/[0.08] hover:bg-white/[0.09]'
    : 'bg-black/[0.04] text-stone-700 border-black/[0.07] hover:bg-black/[0.07]';
  const inputBg = isDark
    ? 'bg-white/[0.05] border-white/[0.09] text-white placeholder:text-zinc-400 focus:bg-white/[0.08] focus:border-white/25'
    : 'bg-white/90 border-black/[0.09] text-[#141413] placeholder:text-stone-600 focus:bg-white focus:border-black/30';
  // Giữ nguyên lưới khi chỉ có ô tìm hay hộp thoại đổi, để gõ phím và mở chi tiết không vẽ lại cả trăm thẻ
  const luoi = useMemo(
    () => (
      <div ref={luoiRef} className="flex items-start gap-5 sm:gap-6">
        {masonryColumns.map((col, colIdx) => (
          <div key={colIdx} className="flex-1 min-w-0 flex flex-col gap-6 sm:gap-7">
            {col.map(({ item, tiLe, vuaKhung }) => (
              <article
                key={item.id}
                data-id={item.id}
                onClick={(e) => (dangChon ? doiChon(item.id) : openDetail(item.id, e.currentTarget.querySelector<HTMLElement>('[data-khung-the]')))}
                className="group gallery-card flex flex-col cursor-pointer"
              >
                {/* Frameless Artwork Tile with True Aspect Ratio */}
                <div
                  data-khung-the
                  className={`relative rounded-2xl overflow-hidden ring-1 ${
                    chon.includes(item.id)
                      ? 'ring-2 ring-[#E5A93C]'
                      : isDark
                        ? 'ring-white/[0.08]'
                        : 'ring-black/[0.08]'
                  }`}
                >
                  <div style={{ aspectRatio: tiLe }}>
                    <StylePreview style={item} khung="h-full" vuaKhung={vuaKhung} />
                  </div>

                  <span className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-inset ring-white/45 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

                  {/* Top-right Heart / Compare */}
                  {dangChon ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        doiChon(item.id);
                      }}
                      aria-pressed={chon.includes(item.id)}
                      aria-label={`${chon.includes(item.id) ? 'Bỏ chọn' : 'Chọn'} ${item.nameVi} để so sánh`}
                      className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full border-2 border-white flex items-center justify-center transition cursor-pointer ${
                        chon.includes(item.id) ? 'bg-[#E5A93C] text-black' : 'bg-black/45 text-transparent'
                      }`}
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
                      className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full backdrop-blur-md flex items-center justify-center transition-all cursor-pointer ${
                        favs.has(item.id)
                          ? 'bg-black/60 text-rose-500 opacity-100'
                          : 'bg-black/45 hover:bg-black/75 text-white opacity-0 group-hover:opacity-100 focus:opacity-100'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${favs.has(item.id) ? 'fill-rose-500 text-rose-500' : ''}`} />
                    </button>
                  )}

                  {/* Floating Frosted Glass Action Dock */}
                  <div className="pointer-events-auto sm:pointer-events-none sm:group-hover:pointer-events-auto absolute inset-x-0 bottom-0 p-3 pt-10 bg-gradient-to-t from-black/85 via-black/45 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-250 flex items-end justify-between gap-2">
                    <button
                      onClick={(e) => quickCopy(e, item.tag, `tag-${item.id}`, item.tag)}
                      className="font-mono text-[11px] text-[#F5C563] hover:text-white truncate transition cursor-pointer"
                      title="Copy từ khóa gọi nhanh"
                    >
                      {copiedId === `tag-${item.id}` ? '✓ Đã copy' : item.tag}
                    </button>
                    <button
                      onClick={(e) => copyMau(e, item)}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-bold flex items-center gap-1.5 shrink-0 backdrop-blur-md transition cursor-pointer ${
                        copiedId === `prompt-${item.id}`
                          ? 'nut-xong bg-emerald-700 text-white'
                          : 'bg-white/95 hover:bg-white text-black shadow-lg'
                      }`}
                    >
                      {copiedId === `prompt-${item.id}` ? (
                        <>
                          <Check className="w-3 h-3" /> Đã copy
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" /> Copy cho AI
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Clean 2-Line Editorial Caption Below Artwork */}
                <div className="pt-2.5 px-0.5 flex items-start justify-between gap-2.5">
                  <h3 className="text-[13px] font-medium tracking-[-0.01em] line-clamp-2 leading-[1.4]">
                    {item.nameVi}
                  </h3>
                  <span className={`text-[10.5px] tabular-nums shrink-0 pt-0.5 ${mutedText}`}>
                    {(communityStats[item.id]?.uses || communityStats[item.id]?.upvotes)
                      ? `🔥 ${(communityStats[item.id]?.uses || 0) + (communityStats[item.id]?.upvotes || 0)}`
                      : tenNhomNhuCau(item)}
                  </span>
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>
    ),
    [masonryColumns, isDark, dangChon, chon, favs, copiedId, communityStats, userStyles],
  );
  const activeFilterCount = (dangFilter !== 'all' ? 1 : 0) + (khungFilter !== 'all' ? 1 : 0);

  return (
    <div className={`min-h-screen transition-colors duration-300 relative ${bgCanvas}`}>
      {/* Subtle Museum Top Light (Restrained, zero neon AI glow) */}
      {isDark && (
        <div
          className="pointer-events-none fixed inset-x-0 top-0 h-[360px]"
          style={{
            background:
              'radial-gradient(ellipse 65% 45% at 50% -15%, rgba(255, 255, 255, 0.045), transparent 72%)',
          }}
        />
      )}

      {/* Floating Glass Header (Zero overflow on 390px mobile!) */}
      <header className={`sticky top-0 z-30 border-b backdrop-blur-2xl ${headerBg}`}>
        <div className="max-w-[1680px] mx-auto px-3 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-extrabold text-[11px] tracking-tight ${
                isDark ? 'bg-white text-black' : 'bg-[#141413] text-white'
              }`}
            >
              AS
            </div>
            <div className="hidden md:flex items-baseline gap-2.5">
              <span className="font-editorial text-[18px] font-normal tracking-[-0.015em]">AI Style Library</span>
              <span className={`text-[11px] tabular-nums ${mutedText}`}>{allStyles.length}</span>
            </div>
          </div>

          {/* Centered Spotlight Search + AI Visual Lens (Google Lens style) */}
          <div className="relative flex-1 min-w-0 max-w-md">
            <Search className={`w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 ${mutedText}`} />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => {
                const val = e.target.value;
                setQuery(val);
                setVisibleCount(PAGE_SIZE);
                if (val.trim() && window.scrollY > 120) {
                  window.scrollTo({ top: 0, behavior: kieuCuon() });
                }
              }}
              placeholder={`Tìm ${allStyles.length} mẫu...`}
              className={`w-full pl-8 sm:pl-9 pr-10 sm:pr-24 py-1.5 sm:py-2 rounded-full border text-xs sm:text-[13px] focus:outline-none transition ${inputBg}`}
            />
            <div className="absolute right-1.5 sm:right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
              {query ? (
                <button
                  onClick={() => setQuery('')}
                  aria-label="Xóa tìm kiếm"
                  className={`relative z-10 p-1 rounded-full hover:bg-white/10 cursor-pointer ${mutedText}`}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              ) : (
                <kbd className={`hidden sm:inline-block text-[10px] font-mono px-1.5 py-0.5 rounded-full border ${subtleBg}`}>
                  Ctrl K
                </kbd>
              )}
              <button
                type="button"
                onClick={() => setShowVisualLens(true)}
                aria-label="Tìm phong cách bằng ảnh hoặc clip"
                title="Tìm phong cách bằng ảnh / clip đối thủ (AI Lens · 0đ)"
                className={`vung-bam w-7 h-7 rounded-full flex items-center justify-center transition cursor-pointer ${
                  isDark
                    ? 'text-[#F5C563] hover:bg-[#E5A93C]/20'
                    : 'text-[#9A4225] hover:bg-[#CC6B49]/15'
                }`}
              >
                <ScanSearch className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Minimal Action Controls (Fits cleanly on 390px mobile without clipping!) */}
          <div className="flex items-center gap-2 sm:gap-1.5 shrink-0">
            {userStyles.length > 0 && (
              <button
                onClick={exportUserStyles}
                aria-label={`Xuất JSON (${userStyles.length})`}
                className={`hidden sm:flex w-9 h-9 rounded-full border items-center justify-center transition cursor-pointer ${subtleBg}`}
                title={`Xuất ${userStyles.length} mẫu tự thêm (JSON)`}
              >
                <Download className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              onClick={() => setShowConnectAi(true)}
              aria-label="Kết nối AI"
              className={`hidden sm:flex h-9 px-3 rounded-full border text-xs font-semibold items-center gap-1.5 transition cursor-pointer ${subtleBg}`}
              title="Kết nối AI tự động"
            >
              <Cpu className="w-3.5 h-3.5 text-[#E5A93C]" />
              <span className="hidden md:inline">Kết nối AI</span>
            </button>
            <button
              onClick={() => setIsDark((d) => !d)}
              aria-label="Đổi giao diện Sáng / Tối"
              className={`vung-bam w-8 h-8 sm:w-9 sm:h-9 rounded-full border flex items-center justify-center transition cursor-pointer ${subtleBg}`}
              title={isDark ? 'Chuyển sang nền Sáng' : 'Chuyển sang nền Tối'}
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              aria-label="Thêm phong cách bằng prompt"
              title="Thêm phong cách bằng prompt"
              className={`hidden sm:flex w-9 h-9 rounded-full border items-center justify-center transition cursor-pointer ${subtleBg}`}
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              onClick={() => setShowVideoSubmit(true)}
              aria-label="Gửi video phong cách mới"
              title="Dán link hoặc up video (tự kiểm trùng bằng hình)"
              className={`vung-bam h-8 sm:h-9 px-2.5 sm:px-3.5 rounded-full text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition cursor-pointer ${
                isDark ? 'bg-white text-black hover:bg-zinc-200' : 'bg-[#141413] text-white hover:bg-stone-800'
              }`}
            >
              <Upload className="w-3.5 h-3.5 text-[#CC6B49] shrink-0" />
              <span>Gửi video</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Bleed Cinematic Showreel Hero + Infinite Marquee (hidden while searching or viewing shared kit) */}
      {!queryLuoi.trim() && !sharedKitIds && tab === 'all' && activeFilterCount === 0 && (
        <CinematicHero
          allStyles={allStyles}
          isDark={isDark}
          tamDung={Boolean(openId || soIds || phong !== null || showAddModal || showVideoSubmit || showVisualLens || showConnectAi)}
          onOpenStyle={openDetail}
          onOpenVisualLens={() => setShowVisualLens(true)}
          onOpenVideoSubmit={() => setShowVideoSubmit(true)}
          onOpenConnectAi={() => setShowConnectAi(true)}
          onMoPhong={() => moPhongChieu()}
        />
      )}

      {/* Navigation & Filter Bar */}
      <section className="relative z-10 max-w-[1680px] mx-auto px-4 sm:px-8 pt-6 pb-5">
        {/* Single Whisper-Quiet Navigation Strip (Zero stacked dashboard clutter) */}
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          <div className="relative flex-1 min-w-0">
            <div ref={tabsScrollRef} className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 pr-6 sm:pr-8">
            {(
              [
                { id: 'all', label: 'Tất cả', count: counts.all, icon: Layers },
                ...NHOM_NHU_CAU.map((n) => ({ id: n.id, label: n.ten, count: counts[n.id] ?? 0, icon: ICON_NHOM[n.id] })),
                { id: 'fav', label: 'Yêu thích', count: counts.fav, icon: Heart },
              ] satisfies { id: FilterTab; label: string; count: number | undefined; icon: typeof Layers }[]
            ).map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  data-nhom={item.id}
                  aria-pressed={active}
                  onClick={() => handleTabChange(item.id)}
                  className={`px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition cursor-pointer ${
                    active
                      ? isDark
                        ? 'bg-white text-black'
                        : 'bg-[#141413] text-white'
                      : `${mutedText} ${isDark ? 'hover:text-white hover:bg-white/[0.06]' : 'hover:text-black hover:bg-black/[0.05]'}`
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                  <span className={`text-[10.5px] tabular-nums ${active ? 'opacity-75' : ''}`}>{item.count}</span>
                </button>
              );
            })}
            </div>
            {canScrollTabsRight && (
              <div
                className={`pointer-events-none absolute inset-y-0 right-0 w-5 sm:w-12 flex items-center justify-end ${
                  isDark
                    ? 'bg-gradient-to-l from-[#070708] via-[#070708]/85 to-transparent'
                    : 'bg-gradient-to-l from-[#F7F5F0] via-[#F7F5F0]/85 to-transparent'
                }`}
              >
                <button
                  type="button"
                  aria-label="Cuộn xem thêm danh mục"
                  onClick={() => tabsScrollRef.current?.scrollBy({ left: 220, behavior: kieuCuon() })}
                  className={`pointer-events-auto w-7 h-7 rounded-full border hidden sm:flex items-center justify-center transition cursor-pointer ${subtleBg}`}
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              data-mo-phong
              onClick={() => moPhongChieu()}
              onPointerEnter={() => void taiPhong().catch(() => {})}
              disabled={!filteredStyles.length}
              title="Xem toàn màn hình, lướt từng mẫu"
              className={`hidden sm:flex px-3.5 py-1.5 rounded-full text-xs font-semibold items-center gap-1.5 whitespace-nowrap transition cursor-pointer disabled:opacity-40 disabled:cursor-default ${
                isDark ? 'bg-white text-black hover:bg-zinc-200' : 'bg-[#141413] text-white hover:bg-stone-800'
              }`}
            >
              <GalleryVertical className="w-3.5 h-3.5" /> Phòng chiếu
            </button>
            <button
              onClick={() => setShowFilters((v) => !v)}
              aria-expanded={showFilters}
              className={`px-3 py-1.5 rounded-full border text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                showFilters || activeFilterCount > 0
                  ? isDark
                    ? 'bg-[#E5A93C]/20 border-[#E5A93C]/40 text-[#F5C563]'
                    : 'bg-[#CC6B49]/15 border-[#CC6B49]/30 text-[#9A4225]'
                  : subtleBg
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Bộ lọc</span>
              {activeFilterCount > 0 && <span className="font-mono text-[10px]">({activeFilterCount})</span>}
            </button>
            <button
              onClick={() => (dangChon ? thoatChon() : setDangChon(true))}
              aria-pressed={dangChon}
              className={`px-3 py-1.5 rounded-full border text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                dangChon
                  ? 'bg-[#E5A93C] text-black border-transparent'
                  : subtleBg
              }`}
            >
              <Columns3 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">So sánh</span>
            </button>
          </div>
        </div>

        {/* Collapsible Secondary Filters (Only shown when clicked or active!) */}
        {(showFilters || activeFilterCount > 0) && !sharedKitIds && tab !== 'fav' && (
          <div className={`mt-3 p-3.5 rounded-2xl border space-y-2.5 ${isDark ? 'bg-white/[0.03] border-white/[0.07]' : 'bg-white/80 border-black/[0.07]'}`}>
            {(
              [
                { ten: 'Dạng', dang: dangFilter, chon: (v: string) => setDangFilter(v as DangLoc), icon: Film, ds: DANG_LOC },
                { ten: 'Khung hình', dang: khungFilter, chon: (v: string) => setKhungFilter(v as KhungLoc), icon: Ratio, ds: KHUNG_LOC },
              ] as const
            ).map((hang) => {
              const Icon = hang.icon;
              return (
                <div key={hang.ten} className="flex flex-wrap items-center gap-1.5">
                  <span className={`text-[11px] font-semibold flex items-center gap-1 mr-1 ${mutedText}`}>
                    <Icon className="w-3 h-3" /> {hang.ten}:
                  </span>
                  {hang.ds.map((g) => (
                    <button
                      key={g.id}
                      onClick={() => {
                        hang.chon(g.id);
                        setVisibleCount(PAGE_SIZE);
                      }}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition cursor-pointer ${
                        hang.dang === g.id
                          ? isDark
                            ? 'bg-[#E5A93C]/25 text-[#F5C563] font-semibold'
                            : 'bg-[#CC6B49]/15 text-[#9A4225] font-semibold'
                          : mutedText
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Pure Visual Museum Gallery Grid (Cosmos.so / Midjourney Explore aesthetic — 4 columns edge-to-edge) */}
      <main data-tim={queryLuoi} className="relative z-10 max-w-[1680px] mx-auto px-4 sm:px-8 pb-24">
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
                : `Không tìm thấy phong cách nào khớp với "${queryLuoi}".`}
            </p>
            <button
              onClick={() => {
                setQuery('');
                setDangFilter('all');
                setKhungFilter('all');
                handleTabChange('all');
              }}
              className={`mt-4 px-4 py-2 rounded-full text-xs font-semibold cursor-pointer ${isDark ? 'bg-white text-black' : 'bg-[#141413] text-white'}`}
            >
              Xem lại tất cả {allStyles.length} phong cách
            </button>
          </div>
        ) : (
          <>
            {/* True-Ratio Pinterest / Cosmos.so Masonry Wall */}
            <DungLuoi.Provider value={phong !== null}>{luoi}</DungLuoi.Provider>

            {/* Pinterest-style Infinite Scroll Sentinel */}
            {hasMoreStyles ? (
              <div ref={loadMoreRef} className="mt-10 py-6 flex flex-col items-center justify-center gap-3">
                <div className={`inline-flex items-center gap-2 text-xs font-medium ${mutedText}`}>
                  <span className="w-2 h-2 rounded-full bg-[#E5A93C] animate-pulse" />
                  <span>Đang nạp thêm mẫu... ({displayedStyles.length} / {filteredStyles.length})</span>
                </div>
                <button
                  onClick={() => setVisibleCount((c) => Math.min(c + PAGE_SIZE, filteredStyles.length))}
                  className={`px-4 py-1.5 rounded-full border text-[11px] font-semibold transition cursor-pointer ${subtleBg}`}
                >
                  Tải thêm ngay
                </button>
              </div>
            ) : (
              filteredStyles.length > 12 && (
                <div className="mt-12 text-center">
                  <button
                    onClick={() => window.scrollTo({ top: 0, behavior: kieuCuon() })}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border text-xs font-semibold transition cursor-pointer ${subtleBg}`}
                  >
                    <span>Đã xem hết {filteredStyles.length} phong cách</span>
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                </div>
              )
            )}
          </>
        )}
      </main>

      {/* Floating Back-to-Top button while endless-scrolling */}
      {showBackToTop && !openId && !soIds && phong === null && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: kieuCuon() })}
          aria-label="Lên đầu trang"
          title="Lên đầu trang"
          className={`fixed ${dangChon ? 'bottom-24' : 'bottom-6'} right-5 sm:right-8 z-40 w-10 h-10 rounded-full border shadow-xl backdrop-blur-xl flex items-center justify-center transition cursor-pointer ${
            isDark
              ? 'bg-[#141416]/90 border-white/15 text-white hover:bg-white hover:text-black'
              : 'bg-white/95 border-black/15 text-black hover:bg-black hover:text-white'
          }`}
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Điện thoại: lối vào Phòng chiếu luôn trong tầm ngón cái */}
      {!dangChon && !openId && !soIds && phong === null && filteredStyles.length > 0 && (
        <button
          data-mo-phong
          onClick={() => moPhongChieu()}
          className={`sm:hidden fixed z-30 left-1/2 -translate-x-1/2 bottom-[max(1.25rem,env(safe-area-inset-bottom))] h-11 px-5 rounded-full text-[13px] font-semibold flex items-center gap-2 whitespace-nowrap shadow-xl cursor-pointer ${
            isDark ? 'bg-white text-black' : 'bg-[#141413] text-white'
          }`}
        >
          <GalleryVertical className="w-4 h-4" /> Phòng chiếu
        </button>
      )}

      {/* Subtle Floating Copy Toast */}
      {toastMsg && (
        <div className={`fixed ${phong !== null ? 'top-[calc(env(safe-area-inset-top)+4.25rem)]' : dangChon && !soIds ? 'bottom-24' : 'bottom-20 sm:bottom-6'} left-1/2 -translate-x-1/2 z-[60] px-4 py-2.5 rounded-full bg-[#141413] text-white text-xs font-semibold shadow-2xl border border-white/15 flex items-center gap-2`}>
          <Check className="w-3.5 h-3.5 text-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      <StyleModal
        style={selectedStyle}
        onClose={closeDetail}
        isFav={openId !== null && favs.has(openId)}
        onToggleFav={() => openId && toggleFav(openId)}
        link={linkGui(openId ?? '')}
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
        onPhongChieu={moPhongChieu}
        truoc={ke(-1)}
        sau={ke(1)}
      />
      {dangChon && !openId && mauSoSanh.length < 2 && (
        <ThanhSoSanh chon={layMau(chon)} isDark={isDark} onBo={doiChon} onXem={() => moSoSanh(chon)} onThoat={thoatChon} />
      )}
      {mauSoSanh.length >= 2 && (
        <KhungSoSanh
          mau={mauSoSanh}
          copiedId={copiedId}
          onCopy={copyMau}
          onChiTiet={openDetail}
          onClose={closeDetail}
        />
      )}
      {phong !== null && dsPhong.length > 0 && (
        <Suspense fallback={phongNgay.current ? <div className="fixed inset-0 z-50 bg-[#09090B]" /> : null}>
          <PhongChieu
            key={phong}
            ds={dsPhong}
            batDau={phong}
            hienNgay={phongNgay.current}
            favs={favs}
            copiedId={copiedId}
            onTim={toggleFav}
            onCopy={copyMau}
            onChiTiet={openDetail}
            onDoi={doiMauPhong}
            onDong={closeDetail}
            onVeThuVien={veThuVien}
            onLoi={() => {
              showToast('Chưa tải được Phòng chiếu, hãy tải lại trang');
              closeDetail();
            }}
          />
        </Suspense>
      )}
      <VisualLensModal
        open={showVisualLens}
        onClose={() => setShowVisualLens(false)}
        allStyles={allStyles}
        isUserStyle={laTuThem}
        onOpenStyle={openDetail}
        onOpenSubmit={() => setShowVideoSubmit(true)}
        onRecordUse={recordUse}
        onToast={showToast}
      />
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
