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
} from 'lucide-react';
import { STYLES, type StyleCategory, type StyleItem } from './data/styles';
import { StylePreview } from './components/StylePreview';
import { StyleModal } from './components/StyleModal';
import { AddStyleModal } from './components/AddStyleModal';

type FilterTab = 'all' | StyleCategory;
const STORAGE_KEY = 'ai-style-library-custom-v1';
const THEME_KEY = 'ai-style-library-theme-v1';
const PAGE_SIZE = 24;

export default function App() {
  const [tab, setTab] = useState<FilterTab>('all');
  const [subFilter, setSubFilter] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedStyle, setSelectedStyle] = useState<StyleItem | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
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

  const [userStyles, setUserStyles] = useState<StyleItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as StyleItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } catch {}
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userStyles));
    } catch {}
  }, [userStyles]);

  // Keyboard shortcut: "/" or Cmd/Ctrl+K focuses search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA')) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if (e.key === 'Escape') {
        setSelectedStyle(null);
        setShowAddModal(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const allStyles = useMemo(() => [...userStyles, ...STYLES], [userStyles]);

  const counts = useMemo(
    () => ({
      all: allStyles.length,
      custom: allStyles.filter((s) => s.category === 'custom').length,
      image: allStyles.filter((s) => s.category === 'image').length,
      video: allStyles.filter((s) => s.category === 'video').length,
      explainer: allStyles.filter((s) => s.category === 'explainer').length,
      artmotion: allStyles.filter((s) => s.category === 'artmotion').length,
      stickman: allStyles.filter((s) => s.category === 'stickman').length,
    }),
    [allStyles],
  );

  // Dynamic sub-categories for the currently active tab
  const subCategories = useMemo(() => {
    if (tab === 'all') return [];
    const set = new Set<string>();
    allStyles.forEach((s) => {
      if (s.category === tab) set.add(s.subCategory);
    });
    return Array.from(set);
  }, [allStyles, tab]);

  const filteredStyles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allStyles.filter((item) => {
      if (tab !== 'all' && item.category !== tab) return false;
      if (subFilter !== 'all' && item.subCategory !== subFilter) return false;
      if (!q) return true;
      const haystack = [
        item.nameVi,
        item.nameEn,
        item.tag,
        item.subCategory,
        item.sourceRepo,
        item.summaryVi,
        ...item.keywords,
        ...item.bestFor,
        ...item.compatibleTools,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [allStyles, tab, subFilter, query]);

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
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-extrabold text-xs tracking-tight ${isDark ? 'bg-white text-black' : 'bg-[#141413] text-white'}`}>
              AS
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="text-sm font-bold tracking-tight">AI Style Library</span>
              <span className={`text-xs font-mono hidden sm:inline ${mutedText}`}>{allStyles.length} styles</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {userStyles.length > 0 && (
              <button
                onClick={exportUserStyles}
                className={`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition cursor-pointer ${subtleBg}`}
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Xuất JSON ({userStyles.length})</span>
              </button>
            )}
            <button
              onClick={() => setIsDark((d) => !d)}
              aria-label="Đổi giao diện Sáng / Tối"
              className={`w-9 h-9 rounded-lg border flex items-center justify-center transition cursor-pointer ${subtleBg}`}
              title={isDark ? 'Chuyển sang nền Sáng' : 'Chuyển sang nền Tối'}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                isDark ? 'bg-white text-black hover:bg-zinc-200' : 'bg-[#141413] text-white hover:bg-stone-800'
              }`}
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Thêm phong cách</span>
            </button>
          </div>
        </div>
      </header>

      {/* Focused Compact Editorial Hero */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-10 pb-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-[40px] font-extrabold tracking-[-0.03em] leading-[1.12]">
              Chọn đúng phong cách AI,<br className="hidden sm:inline" /> copy prompt dùng ngay.
            </h1>
            <p className={`text-sm sm:text-[15px] mt-3 leading-relaxed ${mutedText}`}>
              Kho lưu trữ <strong>{allStyles.length} phong cách</strong> Ảnh AI, Video AI (demo 5s), Explainer 3D, Hội họa chuyển động và Stickman — bấm vào bất kỳ thẻ nào để ghép chủ thể hoặc lấy file <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-400">STYLE.md</code>.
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
              placeholder="Tìm Vox, UGC, Ghibli, 3D..."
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
        <div className="mt-7 flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'all', label: 'Tất cả', count: counts.all, icon: Layers },
              { id: 'custom', label: 'Tự sáng tạo', count: counts.custom, icon: Star },
              { id: 'image', label: 'Ảnh AI', count: counts.image, icon: ImageIcon },
              { id: 'video', label: 'Video AI', count: counts.video, icon: Film },
              { id: 'explainer', label: 'Explainer 3D', count: counts.explainer, icon: Code2 },
              { id: 'artmotion', label: 'Art Motion', count: counts.artmotion, icon: Palette },
              { id: 'stickman', label: 'Stickman', count: counts.stickman, icon: Sparkles },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabChange(item.id)}
                className={`px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-semibold flex items-center gap-2 transition cursor-pointer ${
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
        </div>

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
        {displayedStyles.length === 0 ? (
          <div className={`text-center py-24 rounded-2xl border border-dashed ${isDark ? 'border-white/15' : 'border-black/15'}`}>
            <p className={`text-sm ${mutedText}`}>Không tìm thấy phong cách nào khớp với "{query}".</p>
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
                  onClick={() => setSelectedStyle(item)}
                  className={`group rounded-2xl border overflow-hidden flex flex-col transition-all duration-300 ease-out hover:-translate-y-1 cursor-pointer ${cardBg}`}
                >
                  <StylePreview style={item} />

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
                      <span className={`text-[11px] font-mono truncate ${mutedText}`}>{item.sourceRepo}</span>
                      <button
                        onClick={(e) => quickCopy(e, item.stylePrompt, `prompt-${item.id}`, `Prompt ${item.nameVi}`)}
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
                            <Copy className="w-3.5 h-3.5" /> Copy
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
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-[#141413] text-white text-xs font-semibold shadow-2xl border border-white/15 flex items-center gap-2">
          <Check className="w-3.5 h-3.5 text-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      <StyleModal style={selectedStyle} onClose={() => setSelectedStyle(null)} />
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
