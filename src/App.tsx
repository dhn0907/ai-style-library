import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Copy,
  Check,
  Image as ImageIcon,
  Film,
  Code2,
  Sparkles,
  Layers,
  ArrowUpRight,
  Plus,
  Star,
  Download,
  Palette,
} from 'lucide-react';
import { STYLES, type StyleCategory, type StyleItem } from './data/styles';
import { StylePreview } from './components/StylePreview';
import { StyleModal } from './components/StyleModal';
import { AddStyleModal } from './components/AddStyleModal';

type FilterTab = 'all' | StyleCategory;
const STORAGE_KEY = 'ai-style-library-custom-v1';

export default function App() {
  const [tab, setTab] = useState<FilterTab>('all');
  const [query, setQuery] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<StyleItem | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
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
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userStyles));
    } catch {
      // Ignore storage quota errors
    }
  }, [userStyles]);

  const allStyles = useMemo(() => [...userStyles, ...STYLES], [userStyles]);

  const counts = useMemo(() => {
    return {
      all: allStyles.length,
      custom: allStyles.filter((s) => s.category === 'custom').length,
      image: allStyles.filter((s) => s.category === 'image').length,
      video: allStyles.filter((s) => s.category === 'video').length,
      explainer: allStyles.filter((s) => s.category === 'explainer').length,
      artmotion: allStyles.filter((s) => s.category === 'artmotion').length,
      stickman: allStyles.filter((s) => s.category === 'stickman').length,
    };
  }, [allStyles]);

  const filteredStyles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allStyles.filter((item) => {
      if (tab !== 'all' && item.category !== tab) return false;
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
  }, [allStyles, tab, query]);

  const quickCopy = async (e: React.MouseEvent, text: string, key: string) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Ignore clipboard errors
    }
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

  return (
    <div className="min-h-screen bg-[#0B0C0F] text-[#F4F4F5]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#0B0C0F]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#E5A93C] text-black flex items-center justify-center font-extrabold text-sm">
              AS
            </div>
            <div>
              <div className="text-sm font-bold tracking-tight text-white">AI Style Library</div>
              <div className="text-[11px] text-zinc-400 hidden sm:block">
                Kho lưu trữ {allStyles.length} phong cách sưu tầm & tự sáng tạo
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {userStyles.length > 0 && (
              <button
                onClick={exportUserStyles}
                className="px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/10 border border-white/10 text-xs text-zinc-200 flex items-center gap-1.5 transition cursor-pointer"
                title="Xuất các phong cách bạn tự thêm ra file JSON"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Xuất JSON ({userStyles.length})</span>
              </button>
            )}
            <button
              onClick={() => setShowAddModal(true)}
              className="px-3.5 py-1.5 rounded-lg bg-[#E5A93C] hover:bg-[#F0B84B] text-black text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Thêm phong cách</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-6">
        <div className="max-w-4xl">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Kho lưu trữ <span className="text-[#E5A93C]">{allStyles.length} phong cách</span> Ảnh AI, Video AI & Motion.
          </h1>
          <p className="text-sm sm:text-base text-zinc-400 mt-2.5 leading-relaxed">
            Gồm trọn bộ <strong className="text-zinc-200">132 phong cách Explainer 3D</strong> (kèm file <code className="text-[#F5C563]">STYLE.md</code> gốc),{' '}
            <strong className="text-zinc-200">20 phong cách Stickman Director</strong>,{' '}
            <strong className="text-zinc-200">20 Ảnh AI</strong>, <strong className="text-zinc-200">8 Video AI</strong> và các phong cách{' '}
            <strong className="text-zinc-200">Tự sáng tạo</strong> của đội nhóm.
          </p>
          <p className="text-xs text-zinc-500 mt-1.5">
            Mẹo dùng chuẩn: Với <strong>Ảnh AI / Video AI</strong> bấm Copy Prompt dán thẳng vào Nano Banana, Omni/Flow, Kling, Midjourney. Với <strong>Explainer 3D / Stickman</strong> bấm mở thẻ → copy ngăn <strong>STYLE.md</strong> dán cho Claude Code / Antigravity để dựng sát 100% demo.
          </p>
        </div>

        {/* Controls */}
        <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
          <div className="flex flex-wrap items-center gap-1.5">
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
                  onClick={() => setTab(item.id)}
                  className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                    active
                      ? 'bg-white text-black shadow-sm'
                      : 'bg-white/[0.04] text-zinc-300 hover:bg-white/[0.08] border border-white/[0.07]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                  <span
                    className={`text-[11px] font-mono px-1.5 py-0.5 rounded-md ${
                      active ? 'bg-black/10 text-black' : 'bg-white/[0.06] text-zinc-400'
                    }`}
                  >
                    {item.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm Vox, Ghibli, UGC, SaaS..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#12141A] border border-white/10 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E5A93C]"
            />
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        {filteredStyles.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-white/10 rounded-2xl">
            <p className="text-zinc-400 text-sm">Không tìm thấy phong cách nào khớp với "{query}".</p>
            <button
              onClick={() => {
                setQuery('');
                setTab('all');
              }}
              className="mt-3 px-4 py-2 rounded-lg bg-white text-black text-xs font-bold cursor-pointer"
            >
              Xem lại tất cả
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredStyles.map((item) => (
              <article
                key={item.id}
                onClick={() => setSelectedStyle(item)}
                className="group bg-[#12141A] border border-white/[0.08] hover:border-[#E5A93C]/50 rounded-xl overflow-hidden flex flex-col transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <StylePreview style={item} />

                <div className="p-4 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-medium text-zinc-400 truncate">{item.subCategory}</span>
                    <button
                      onClick={(e) => quickCopy(e, item.tag, `tag-${item.id}`)}
                      className="font-mono text-[11px] text-[#F5C563] hover:text-white transition flex items-center gap-1 shrink-0 cursor-pointer"
                      title="Copy từ khóa gọi nhanh"
                    >
                      {copiedId === `tag-${item.id}` ? (
                        <>
                          <Check className="w-3 h-3" /> Đã copy
                        </>
                      ) : (
                        item.tag
                      )}
                    </button>
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-[#F5C563] transition">
                    {item.nameVi}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed line-clamp-2 flex-1">
                    {item.summaryVi}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1">
                    {item.compatibleTools.slice(0, 3).map((tool) => (
                      <span
                        key={tool}
                        className="text-[10px] px-2 py-0.5 rounded bg-white/[0.04] text-zinc-300 border border-white/[0.06]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                    <button
                      onClick={(e) => quickCopy(e, item.stylePrompt, `prompt-${item.id}`)}
                      className="flex-1 py-1.5 px-3 rounded-lg bg-white/[0.06] hover:bg-[#E5A93C] hover:text-black text-xs font-semibold text-zinc-200 flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      {copiedId === `prompt-${item.id}` ? (
                        <>
                          <Check className="w-3.5 h-3.5" /> Đã copy Prompt!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Copy Prompt
                        </>
                      )}
                    </button>
                    <span className="p-1.5 rounded-lg bg-white/[0.03] text-zinc-400 group-hover:text-white transition">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <StyleModal style={selectedStyle} onClose={() => setSelectedStyle(null)} />
      <AddStyleModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={(item) => setUserStyles((prev) => [item, ...prev])}
      />
    </div>
  );
}
