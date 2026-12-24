import { useEffect, useRef } from 'react';
import { Play } from 'lucide-react';
import type { StyleItem } from '../data/styles';

interface Props {
  style: StyleItem;
  tall?: boolean;
  playing?: boolean;
  muted?: boolean;
}

const CATEGORY_LABEL: Record<StyleItem['category'], string> = {
  custom: 'Tự sáng tạo',
  image: 'Ảnh AI',
  video: 'Video AI',
  explainer: 'Explainer 3D',
  artmotion: 'Art Motion',
  stickman: 'Stickman',
};

export function StylePreview({ style, tall = false, playing = true, muted = true }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hClass = tall ? 'h-64 sm:h-80' : 'h-48';
  const pauseClass = playing ? '' : 'anim-paused';

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = muted;
    if (playing) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [playing, muted, style.demoVideoUrl]);

  // 1. REAL 5-SECOND VIDEO DEMO PLAYER (.mp4 / .webm)
  if (style.demoVideoUrl) {
    return (
      <div className={`relative w-full ${hClass} overflow-hidden rounded-t-xl border-b border-white/[0.06] bg-black`}>
        <video
          ref={videoRef}
          src={style.demoVideoUrl}
          poster={style.previewUrl || undefined}
          autoPlay
          loop
          muted={muted}
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/25 pointer-events-none" />
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
          <span className="text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-black/75 text-[#F5C563] backdrop-blur-md border border-[#E5A93C]/35 flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${playing ? 'bg-red-500 animate-pulse' : 'bg-zinc-400'}`} />
            5s Video Demo
          </span>
        </div>
        <div className="absolute bottom-2.5 left-2.5">
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-black/70 text-zinc-200 backdrop-blur-md border border-white/10">
            {style.sourceRepo}
          </span>
        </div>
      </div>
    );
  }

  // 2. CUSTOM LIVE MOTION DEMOS
  if (style.customDemo === 'code-notebook') {
    return (
      <div className={`relative w-full ${hClass} overflow-hidden rounded-t-xl border-b border-white/[0.06] ${pauseClass}`}>
        <div
          className="w-full h-full flex flex-col items-center justify-center gap-2.5 p-4"
          style={{
            backgroundColor: '#F2EDE3',
            backgroundImage:
              'linear-gradient(to right, rgba(24,24,27,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,24,27,0.06) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        >
          <div className="w-56 bg-[#FFFDF9] border-2 rounded-xl p-2.5 text-[#18181B] anim-card-a">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-[#EE4D2D] text-white text-[10px] font-bold flex items-center justify-center">S</div>
              <div>
                <div className="text-[11px] font-extrabold leading-tight">Shopee · Tìm mua</div>
                <div className="text-[9px] text-zinc-500">Gõ từ khóa → Đặt đơn</div>
              </div>
            </div>
          </div>
          <div className="w-56 bg-[#FFFDF9] border-2 rounded-xl p-2.5 text-[#18181B] anim-card-b">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-[#18181B] text-white text-[10px] font-bold flex items-center justify-center">♪</div>
              <div>
                <div className="text-[11px] font-extrabold leading-tight">TikTok Shop · Lướt xem</div>
                <div className="text-[9px] text-zinc-500">Thấy cuốn → Chốt nhanh</div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-2.5 right-2.5">
          <span className="text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-black/75 text-[#F5C563] border border-[#E5A93C]/30 flex items-center gap-1">
            <Play className="w-2.5 h-2.5 fill-current" /> Tự sáng tạo
          </span>
        </div>
      </div>
    );
  }

  if (style.customDemo === 'code-noir') {
    return (
      <div className={`relative w-full ${hClass} overflow-hidden rounded-t-xl border-b border-white/[0.06] ${pauseClass}`}>
        <div
          className="w-full h-full flex flex-col justify-between p-4 relative overflow-hidden"
          style={{ background: 'radial-gradient(circle at 75% 20%, rgba(229,169,60,0.22), transparent 55%), #110F0E' }}
        >
          <div className="flex gap-1.5">
            <span className="h-1 flex-1 rounded-full bg-[#E5A93C]" />
            <span className="h-1 flex-1 rounded-full bg-[#E5A93C]" />
            <span className="h-1 flex-1 rounded-full bg-white/15" />
            <span className="h-1 flex-1 rounded-full bg-white/15" />
          </div>
          <div className="mx-auto w-56 rounded-lg border border-[#E5A93C]/45 bg-black/70 p-3 shadow-2xl relative overflow-hidden">
            <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-[#E5A93C]/20 to-transparent absolute top-0 left-0 anim-lightsweep" />
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[9px] font-mono tracking-wider text-[#E5A93C]">100% REAL PROOF</span>
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#DC2626]/25 text-[#FCA5A5] line-through">404 FAKE</span>
            </div>
            <div className="text-[11px] font-bold text-[#F4EFE6]">Tối Ấm · 0% Hình Người</div>
            <div className="text-[9px] text-zinc-400 mt-0.5">Luật màu 80-15-5 · Sạch 25% đáy</div>
          </div>
          <div className="h-1" />
        </div>
        <div className="absolute top-2.5 right-2.5">
          <span className="text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-black/75 text-[#F5C563] border border-[#E5A93C]/30 flex items-center gap-1">
            <Play className="w-2.5 h-2.5 fill-current" /> Tự sáng tạo
          </span>
        </div>
      </div>
    );
  }

  // 3. REAL AI IMAGES / ANIMATED WEBP / ANIMATED GIF DEMOS
  const motionClass =
    style.category === 'video'
      ? style.motionType === 'handheld'
        ? 'anim-handheld'
        : style.motionType === 'stopmotion'
          ? 'anim-stopmotion'
          : 'anim-kenburns'
      : 'transition-transform duration-500 group-hover:scale-105';

  return (
    <div className={`relative w-full ${hClass} overflow-hidden rounded-t-xl border-b border-white/[0.06] bg-[#14161D] ${pauseClass}`}>
      {style.previewUrl ? (
        <img
          src={style.previewUrl}
          alt={style.nameVi}
          loading="lazy"
          className={`w-full h-full object-cover ${motionClass}`}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1C1F2B] to-[#0E1015] text-zinc-400 font-mono text-xs">
          {style.tag}
        </div>
      )}

      {style.category === 'video' && style.motionType === 'lightsweep' && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="w-1/3 h-full bg-gradient-to-r from-transparent via-white/25 to-transparent anim-lightsweep" />
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/25 pointer-events-none" />

      <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
        <span className="text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-black/75 text-white backdrop-blur-md border border-white/15 flex items-center gap-1">
          {style.isAnimatedDemo && <Play className="w-2.5 h-2.5 fill-current text-[#F5C563]" />}
          {CATEGORY_LABEL[style.category]}
        </span>
      </div>

      <div className="absolute bottom-2.5 left-2.5">
        <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-black/70 text-zinc-200 backdrop-blur-md border border-white/10">
          {style.sourceRepo}
        </span>
      </div>
    </div>
  );
}
