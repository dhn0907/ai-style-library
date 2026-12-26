import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Play, ScanSearch, Sparkles, Upload } from 'lucide-react';
import type { StyleItem } from '../data/styles';
import { StylePreview } from './StylePreview';

interface Props {
  allStyles: StyleItem[];
  isDark: boolean;
  onOpenStyle: (id: string) => void;
  onOpenVisualLens: () => void;
  onOpenVideoSubmit: () => void;
  onOpenConnectAi: () => void;
}

const FEATURED_IDS = [
  'veo-amazon-room-unboxing',
  'cb-giant-visitors',
  'veo-asmr-glass-fruit',
  'cb-quiet-luxury-furniture-nameplate-poster-style',
  'boss-mascot-owl-explainer',
];

export function CinematicHero({
  allStyles,
  isDark,
  onOpenStyle,
  onOpenVisualLens,
  onOpenVideoSubmit,
  onOpenConnectAi,
}: Props) {
  const featured = useMemo(() => {
    const map = new Map(allStyles.map((s) => [s.id, s]));
    const picks = FEATURED_IDS.map((id) => map.get(id)).filter((s): s is StyleItem => Boolean(s));
    if (picks.length >= 4) return picks;
    return allStyles.filter((s) => s.demoVideoUrl || s.previewUrl).slice(0, 5);
  }, [allStyles]);

  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (featured.length <= 1) return;
    const t = setInterval(() => {
      setActiveIdx((i) => (i + 1) % featured.length);
    }, 6500);
    return () => clearInterval(t);
  }, [featured.length]);

  const current = featured[activeIdx] || featured[0];
  if (!current) return null;

  return (
    <section
      className={`relative border-b overflow-hidden ${
        isDark ? 'bg-[#08080A] border-white/[0.08]' : 'bg-[#F7F5F0] border-black/[0.08]'
      }`}
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-8 py-6 sm:py-9 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT: Editorial Magazine Typography (Hierarchy, White Space, Restraint — 0% AI clichés) */}
          <div className="lg:col-span-6 min-w-0 space-y-4 sm:space-y-5">
            <div className="flex items-center gap-3">
              <span
                className={`text-[11px] font-semibold uppercase tracking-[0.18em] tabular-nums ${
                  isDark ? 'text-zinc-400' : 'text-stone-500'
                }`}
              >
                Thư viện phong cách · {allStyles.length} mẫu
              </span>
              <span className={`hidden sm:block h-px w-12 ${isDark ? 'bg-white/15' : 'bg-black/15'}`} />
            </div>

            <h1 className="font-editorial text-[34px] sm:text-[50px] xl:text-[60px] font-normal tracking-[-0.028em] leading-[1.06]">
              <span className="block">Chọn đúng phong cách.</span>
              <span className={`block ${isDark ? 'text-zinc-400' : 'text-stone-500'}`}>
                Để AI dựng tác phẩm.
              </span>
            </h1>

            <p className={`text-[13px] sm:text-[14.5px] leading-[1.65] max-w-md ${isDark ? 'text-zinc-400' : 'text-stone-600'}`}>
              Xem mẫu thật, bấm <strong className={isDark ? 'text-zinc-200 font-semibold' : 'text-stone-900 font-semibold'}>Copy cho AI</strong> hoặc thả ảnh, clip đối thủ để soi phong cách tương đồng ngay tại chỗ.
            </p>

            {/* Disciplined CTA Hierarchy: 1 Primary, 1 Secondary, 2 Quiet Editorial Links */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                onClick={onOpenVisualLens}
                className={`px-4 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 transition cursor-pointer ${
                  isDark
                    ? 'bg-[#F5F4F0] text-[#0B0B0C] hover:bg-white'
                    : 'bg-[#141413] text-[#FAF9F6] hover:bg-stone-800'
                }`}
              >
                <ScanSearch className="w-3.5 h-3.5" />
                <span>Tìm bằng ảnh / clip</span>
              </button>
              <button
                onClick={() => onOpenStyle(current.id)}
                className={`px-4 py-2.5 rounded-full border text-xs font-medium flex items-center gap-1.5 transition cursor-pointer ${
                  isDark
                    ? 'bg-transparent hover:bg-white/[0.06] border-white/15 text-zinc-200'
                    : 'bg-transparent hover:bg-black/[0.04] border-black/15 text-stone-800'
                }`}
              >
                <Play className="w-3 h-3 fill-current" />
                <span>Xem mẫu nổi bật</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </button>
              <button
                onClick={onOpenVideoSubmit}
                className={`px-2.5 py-2 text-xs font-medium flex items-center gap-1.5 transition cursor-pointer ${
                  isDark ? 'text-zinc-400 hover:text-white' : 'text-stone-500 hover:text-black'
                }`}
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Gửi video</span>
              </button>
              <button
                onClick={onOpenConnectAi}
                className={`hidden sm:inline-flex px-2.5 py-2 text-xs font-medium items-center gap-1.5 transition cursor-pointer ${
                  isDark ? 'text-zinc-400 hover:text-white' : 'text-stone-500 hover:text-black'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Kết nối AI</span>
              </button>
            </div>

            {/* Clean Editorial Index (Hairline indicator + tabular-nums, zero pill clutter) */}
            <div className={`hidden lg:flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-3 border-t ${isDark ? 'border-white/[0.07]' : 'border-black/[0.07]'}`}>
              {featured.map((item, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveIdx(idx)}
                    className={`pb-1 text-[11.5px] flex items-center gap-1.5 whitespace-nowrap border-b transition cursor-pointer ${
                      active
                        ? isDark
                          ? 'border-white text-white font-medium'
                          : 'border-black text-black font-medium'
                        : isDark
                          ? 'border-transparent text-zinc-500 hover:text-zinc-200'
                          : 'border-transparent text-stone-500 hover:text-black'
                    }`}
                  >
                    <span className={`text-[10px] tabular-nums ${active ? 'opacity-90' : 'opacity-45'}`}>0{idx + 1}</span>
                    <span className="max-w-[125px] truncate">{item.nameVi}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Clean Frameless Gallery Plate (Zero AI neon glow — pure photography/artwork focus) */}
          <div className="hidden lg:block lg:col-span-6 relative">
            <div
              onClick={() => onOpenStyle(current.id)}
              className={`group relative rounded-2xl overflow-hidden aspect-[16/10] cursor-pointer ring-1 transition-all duration-500 ${
                isDark
                  ? 'bg-[#0E0E11] ring-white/10 hover:ring-white/25'
                  : 'bg-stone-900 ring-black/10 hover:ring-black/25'
              }`}
            >
              {current.demoVideoUrl ? (
                <video
                  key={current.id}
                  src={current.demoVideoUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
                />
              ) : current.previewUrl ? (
                <img
                  key={current.id}
                  src={current.previewUrl}
                  alt={current.nameVi}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
              ) : (
                <StylePreview style={current} tall />
              )}

              {/* Understated Gallery Caption */}
              <div className="absolute inset-x-0 bottom-0 p-5 pt-14 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-[10.5px] uppercase tracking-[0.14em] text-white/65 mb-0.5 tabular-nums">
                    Mẫu nổi bật · 0{activeIdx + 1}
                  </div>
                  <div className="font-editorial text-xl font-normal text-white truncate tracking-[-0.01em]">
                    {current.nameVi}
                  </div>
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-white/95 text-black text-[11px] font-semibold flex items-center gap-1 shrink-0">
                  Mở mẫu <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
