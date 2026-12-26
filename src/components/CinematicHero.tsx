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
        isDark ? 'bg-[#070708] border-white/[0.07]' : 'bg-[#F7F5F0] border-black/[0.07]'
      }`}
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-8 py-4 sm:py-6 lg:py-9">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* LEFT: 100% Clean Editorial Typography (Zero text-over-video clash!) */}
          <div className="lg:col-span-6 min-w-0 space-y-3 sm:space-y-4">
            <div
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[11px] font-semibold ${
                isDark
                  ? 'bg-white/[0.05] border-white/10 text-[#F5C563]'
                  : 'bg-black/[0.04] border-black/10 text-[#9A4225]'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#E5A93C] animate-pulse" />
              <span>Kho {allStyles.length} phong cách AI chuẩn mẫu</span>
            </div>

            <h1 className="text-2xl sm:text-[42px] xl:text-[52px] font-bold tracking-[-0.03em] leading-[1.1]">
              Chọn một{' '}
              <span
                className={`font-editorial italic font-normal text-[1.1em] tracking-normal ${
                  isDark ? 'text-[#F5C563]' : 'text-[#CC6B49]'
                }`}
              >
                thế giới
              </span>
              , để AI dựng tác phẩm.
            </h1>

            <p className={`text-xs sm:text-sm leading-relaxed max-w-lg ${isDark ? 'text-zinc-400' : 'text-stone-600'}`}>
              Xem demo của từng phong cách, bấm <strong>Copy cho AI</strong>, tạo ảnh thật ngay tại chỗ (0đ) hoặc gửi video mẫu để máy tự kiểm trùng bằng hình ảnh.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <button
                onClick={onOpenVisualLens}
                className="px-4 py-2 rounded-full bg-[#E5A93C] hover:bg-[#F0B84B] text-black text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-lg shadow-[#E5A93C]/20"
              >
                <ScanSearch className="w-3.5 h-3.5" />
                <span>Tìm bằng ảnh / clip</span>
              </button>
              <button
                onClick={() => onOpenStyle(current.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                  isDark
                    ? 'bg-white text-black hover:bg-zinc-200'
                    : 'bg-[#141413] text-white hover:bg-stone-800'
                }`}
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Xem mẫu nổi bật</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onOpenVideoSubmit}
                className={`px-3.5 py-2 rounded-full border text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                  isDark
                    ? 'bg-white/[0.05] hover:bg-white/[0.1] border-white/12 text-white'
                    : 'bg-white hover:bg-black/[0.03] border-black/12 text-[#141413]'
                }`}
              >
                <Upload className="w-3.5 h-3.5 text-[#CC6B49]" />
                <span>Gửi video mới</span>
              </button>
              <button
                onClick={onOpenConnectAi}
                className={`hidden sm:inline-flex px-3 py-2 rounded-full text-xs font-semibold items-center gap-1.5 transition cursor-pointer ${
                  isDark ? 'text-zinc-400 hover:text-white' : 'text-stone-600 hover:text-black'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#E5A93C]" />
                <span>Kết nối AI</span>
              </button>
            </div>

            {/* Clean 5-Pill Showreel Switcher (Desktop only, wraps cleanly so 04 & 05 are never clipped!) */}
            <div className="hidden lg:flex flex-wrap items-center gap-1.5 pt-2">
              {featured.map((item, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveIdx(idx)}
                    className={`px-2.5 py-1.5 rounded-full text-[11px] font-semibold flex items-center gap-1.5 whitespace-nowrap transition cursor-pointer ${
                      active
                        ? isDark
                          ? 'bg-white/15 text-white ring-1 ring-white/25'
                          : 'bg-black/10 text-black ring-1 ring-black/15'
                        : isDark
                          ? 'text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.05]'
                          : 'text-stone-500 hover:text-black hover:bg-black/[0.04]'
                    }`}
                  >
                    <span className="font-mono text-[10px] text-[#E5A93C]">0{idx + 1}</span>
                    <span className="max-w-[118px] truncate">{item.nameVi}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Crisp Framed Cinema Showreel Window (Desktop only -> mobile sees gallery immediately!) */}
          <div className="hidden lg:block lg:col-span-6 relative">
            {isDark && (
              <div
                className="pointer-events-none absolute -inset-4 rounded-3xl opacity-55 blur-2xl"
                style={{
                  background:
                    'radial-gradient(circle at 50% 50%, rgba(229,169,60,0.22), rgba(204,107,73,0.08) 55%, transparent 75%)',
                }}
              />
            )}
            <div
              onClick={() => onOpenStyle(current.id)}
              className={`group relative rounded-2xl overflow-hidden aspect-[16/10] cursor-pointer ring-1 transition-all duration-500 ${
                isDark
                  ? 'bg-[#0C0D10] ring-white/15 shadow-[0_24px_70px_rgba(0,0,0,0.75)] hover:ring-white/30'
                  : 'bg-black ring-black/10 shadow-[0_20px_50px_rgba(0,0,0,0.14)] hover:ring-black/25'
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

              {/* Subtle bottom label inside Showreel frame */}
              <div className="absolute inset-x-0 bottom-0 p-4 pt-12 bg-gradient-to-t from-black/85 via-black/35 to-transparent flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] font-mono text-[#F5C563]">{current.tag}</div>
                  <div className="text-sm sm:text-base font-bold text-white truncate">{current.nameVi}</div>
                </div>
                <span className="px-3 py-1.5 rounded-full bg-white/95 text-black text-[11px] font-bold flex items-center gap-1 shrink-0 shadow-lg">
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
