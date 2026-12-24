import { useEffect, useRef } from 'react';
import { Play } from 'lucide-react';
import type { StyleItem } from '../data/styles';

interface Props {
  style: StyleItem;
  tall?: boolean;
  playing?: boolean;
  muted?: boolean;
}

export function StylePreview({ style, tall = false, playing = true, muted = true }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const ratioClass = tall ? 'h-64 sm:h-80' : 'aspect-[16/10]';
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

  // 1. REAL 5-SECOND VIDEO DEMO (.mp4 / .webm)
  if (style.demoVideoUrl) {
    return (
      <div className={`relative w-full ${ratioClass} overflow-hidden bg-neutral-950`}>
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
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-black/65 text-white backdrop-blur-md">
            <span className={`w-1.5 h-1.5 rounded-full ${playing ? 'bg-red-500 animate-pulse' : 'bg-zinc-400'}`} />
            5s Video
          </span>
        </div>
      </div>
    );
  }

  // 2. CUSTOM LIVE MOTION DEMOS
  if (style.customDemo === 'code-notebook') {
    return (
      <div className={`relative w-full ${ratioClass} overflow-hidden ${pauseClass}`}>
        <div
          className="w-full h-full flex flex-col items-center justify-center gap-2.5 p-5"
          style={{
            backgroundColor: '#F2EDE3',
            backgroundImage:
              'linear-gradient(to right, rgba(24,24,27,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,24,27,0.055) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        >
          <div className="w-56 bg-[#FFFDF9] border-2 rounded-xl p-2.5 text-[#18181B] anim-card-a">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-md bg-[#EE4D2D] text-white text-[10px] font-bold flex items-center justify-center">S</div>
              <div>
                <div className="text-[11px] font-extrabold leading-tight">Shopee · Tìm mua</div>
                <div className="text-[9px] text-zinc-500">Gõ từ khóa → Đặt đơn</div>
              </div>
            </div>
          </div>
          <div className="w-56 bg-[#FFFDF9] border-2 rounded-xl p-2.5 text-[#18181B] anim-card-b">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-md bg-[#18181B] text-white text-[10px] font-bold flex items-center justify-center">♪</div>
              <div>
                <div className="text-[11px] font-extrabold leading-tight">TikTok Shop · Lướt xem</div>
                <div className="text-[9px] text-zinc-500">Thấy cuốn → Chốt nhanh</div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-black/70 text-white backdrop-blur-md">
            <Play className="w-2.5 h-2.5 fill-current" /> Live Demo
          </span>
        </div>
      </div>
    );
  }

  if (style.customDemo === 'code-noir') {
    return (
      <div className={`relative w-full ${ratioClass} overflow-hidden ${pauseClass}`}>
        <div
          className="w-full h-full flex flex-col justify-between p-5 relative overflow-hidden"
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
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#DC2626]/25 text-[#FCA5A5] line-through">404</span>
            </div>
            <div className="text-[11px] font-bold text-[#F4EFE6]">Tối Ấm · 0% Hình Người</div>
            <div className="text-[9px] text-zinc-400 mt-0.5">Luật màu 80-15-5 · Sạch 25% đáy</div>
          </div>
          <div className="h-1" />
        </div>
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-black/70 text-white backdrop-blur-md">
            <Play className="w-2.5 h-2.5 fill-current" /> Live Demo
          </span>
        </div>
      </div>
    );
  }

  // 3. REAL AI IMAGES / ANIMATED WEBP / ANIMATED GIF
  const motionClass =
    style.category === 'video'
      ? style.motionType === 'handheld'
        ? 'anim-handheld'
        : style.motionType === 'stopmotion'
          ? 'anim-stopmotion'
          : 'anim-kenburns'
      : 'transition-transform duration-700 ease-out group-hover:scale-[1.03]';

  return (
    <div className={`relative w-full ${ratioClass} overflow-hidden bg-neutral-900 ${pauseClass}`}>
      {style.previewUrl ? (
        <img
          src={style.previewUrl}
          alt={style.nameVi}
          loading="lazy"
          className={`w-full h-full object-cover ${motionClass}`}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-neutral-900 text-neutral-400 font-mono text-xs">
          {style.tag}
        </div>
      )}

      {style.category === 'video' && style.motionType === 'lightsweep' && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="w-1/3 h-full bg-gradient-to-r from-transparent via-white/25 to-transparent anim-lightsweep" />
        </div>
      )}

      {style.isAnimatedDemo && (
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-black/65 text-white backdrop-blur-md">
            <Play className="w-2.5 h-2.5 fill-current" /> Demo
          </span>
        </div>
      )}
    </div>
  );
}
