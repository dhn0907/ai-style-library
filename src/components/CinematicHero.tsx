import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Play, Sparkles, Upload } from 'lucide-react';
import type { StyleItem } from '../data/styles';
import { StylePreview } from './StylePreview';

interface Props {
  allStyles: StyleItem[];
  isDark: boolean;
  onOpenStyle: (id: string) => void;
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
  onOpenVideoSubmit,
  onOpenConnectAi,
}: Props) {
  const featured = useMemo(() => {
    const map = new Map(allStyles.map((s) => [s.id, s]));
    const picks = FEATURED_IDS.map((id) => map.get(id)).filter((s): s is StyleItem => Boolean(s));
    if (picks.length >= 4) return picks;
    return allStyles.filter((s) => s.demoVideoUrl || s.previewUrl).slice(0, 5);
  }, [allStyles]);

  const marqueeItems = useMemo(() => {
    const withMedia = allStyles.filter((s) => (s.previewUrl || s.biaUrl) && !s.customDemo);
    return withMedia.slice(0, 18);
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
    <section className="relative overflow-hidden">
      {/* FULL-BLEED CINEMATIC SHOWREEL STAGE */}
      <div className="relative min-h-[540px] lg:min-h-[620px] flex flex-col justify-between bg-[#050507] text-white overflow-hidden">
        {/* Live Background Media Layer */}
        <div className="absolute inset-0">
          {current.demoVideoUrl ? (
            <video
              key={current.id}
              src={current.demoVideoUrl}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover scale-[1.03] opacity-60 transition-opacity duration-700"
            />
          ) : current.previewUrl ? (
            <img
              key={current.id}
              src={current.previewUrl}
              alt={current.nameVi}
              className="w-full h-full object-cover scale-[1.04] opacity-55 anim-kenburns"
            />
          ) : (
            <div className="w-full h-full opacity-55">
              <StylePreview style={current} tall />
            </div>
          )}

          {/* Cinematic Vignette + Subtle Film Grain */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(5,5,7,0.72) 0%, rgba(5,5,7,0.38) 42%, rgba(5,5,7,0.92) 92%, #050507 100%)',
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 70% 60% at 20% 50%, rgba(229,169,60,0.16), transparent 65%)',
            }}
          />
          <div className="film-grain absolute inset-0 pointer-events-none opacity-[0.06]" />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-[1680px] w-full mx-auto px-5 sm:px-10 pt-14 sm:pt-20 pb-8 flex-1 flex flex-col justify-between gap-10">
          <div className="max-w-4xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.08] border border-white/15 backdrop-blur-md text-[11px] font-mono uppercase tracking-[0.2em] text-[#F5C563]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E5A93C] animate-pulse" />
              <span>AI-Native Visual Archive · {allStyles.length} Styles</span>
            </div>

            <h1 className="text-[40px] sm:text-[64px] lg:text-[78px] font-bold tracking-[-0.035em] leading-[1.02] text-white">
              Chọn một{' '}
              <span className="font-editorial italic font-normal text-[#F5C563] tracking-normal">
                thế giới
              </span>
              ,<br />
              để AI dựng tác phẩm.
            </h1>

            <p className="text-sm sm:text-base text-zinc-300 max-w-xl leading-relaxed">
              Kho lưu trữ <strong>{allStyles.length} phong cách thị giác</strong> cho Ảnh AI, Video AI &amp; Motion 3D — xem demo sống, tạo ảnh thật ngay tại chỗ (0đ) hoặc cắm thẳng vào Claude, ChatGPT, Flow &amp; Grok.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => onOpenStyle(current.id)}
                className="px-5 py-3 rounded-full bg-white text-black hover:bg-zinc-200 text-xs sm:text-sm font-bold flex items-center gap-2 transition cursor-pointer shadow-[0_0_40px_rgba(255,255,255,0.22)]"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Khám phá mẫu đang chiếu</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                onClick={onOpenVideoSubmit}
                className="px-5 py-3 rounded-full bg-white/[0.1] hover:bg-white/[0.18] text-white border border-white/20 backdrop-blur-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-[#F5C563]" />
                <span>Gửi video · Soi trùng CLIP</span>
              </button>
              <button
                onClick={onOpenConnectAi}
                className="px-4 py-3 rounded-full bg-transparent hover:bg-white/[0.08] text-zinc-300 hover:text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#F5C563]" />
                <span>MCP · skills.sh · llms.txt</span>
              </button>
            </div>
          </div>

          {/* Interactive Showreel Switcher Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
              {featured.map((item, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveIdx(idx)}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold flex items-center gap-2 whitespace-nowrap transition-all cursor-pointer backdrop-blur-md ${
                      active
                        ? 'bg-white text-black shadow-lg'
                        : 'bg-white/[0.06] text-zinc-300 border border-white/10 hover:bg-white/[0.14] hover:text-white'
                    }`}
                  >
                    <span className={`font-mono text-[10px] ${active ? 'text-black/60' : 'text-[#F5C563]'}`}>
                      0{idx + 1}
                    </span>
                    <span className="max-w-[160px] truncate">{item.nameVi}</span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => onOpenStyle(current.id)}
              className="hidden sm:flex items-center gap-2 text-xs font-mono text-zinc-300 hover:text-[#F5C563] transition cursor-pointer"
            >
              <span>Đang chiếu: {current.tag}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* INFINITE COUNTER-SCROLLING VISUAL MARQUEE RIBBON */}
      {marqueeItems.length >= 6 && (
        <div
          className={`relative py-4 border-y overflow-hidden ${
            isDark
              ? 'bg-[#070708] border-white/[0.07]'
              : 'bg-[#F7F5F0] border-black/[0.07]'
          }`}
        >
          <div className="marquee-track flex items-center gap-3 w-max">
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <button
                key={`${item.id}-${idx}`}
                onClick={() => onOpenStyle(item.id)}
                className="group relative w-44 sm:w-52 aspect-[16/10] rounded-xl overflow-hidden shrink-0 ring-1 ring-white/10 hover:ring-[#E5A93C] transition-all cursor-pointer"
                title={item.nameVi}
              >
                <img
                  src={item.biaUrl || item.previewUrl}
                  alt={item.nameVi}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 px-2.5 py-1.5 bg-gradient-to-t from-black/85 to-transparent text-left">
                  <div className="text-[11px] font-semibold text-white truncate">{item.nameVi}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
