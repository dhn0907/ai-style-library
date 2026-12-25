import { useEffect, useRef, useState } from 'react';
import { ExternalLink, LoaderCircle, Play } from 'lucide-react';
import type { StyleItem } from '../data/styles';

interface Props {
  style: StyleItem;
  tall?: boolean;
  playing?: boolean;
  muted?: boolean;
}

export function StylePreview({ style, tall = false, playing = true, muted = true }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  // Khung chi tiết co theo tỷ lệ thật của clip/ảnh để không cắt mất phần nào
  const [ratio, setRatio] = useState<number | null>(null);
  const [clip, setClip] = useState<'cho' | 'xong' | 'loi'>('cho');
  // Chỉ ghi "5s" khi clip thật sự ngắn (từ 6 giây trở xuống)
  const [ngan, setNgan] = useState(false);
  const ratioClass = tall ? (style.customDemo ? 'h-64 sm:h-80' : '') : 'aspect-[16/10]';
  const khung = !tall || style.customDemo ? undefined : ratio && ratio < 1 ? { height: '56vh' } : { aspectRatio: ratio ?? 16 / 9, maxHeight: '50vh' };
  const fitClass = tall ? 'object-contain' : 'object-cover';
  const badgePos = tall ? 'absolute top-3 right-3' : 'absolute top-3 left-3';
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
      <div className={`relative w-full ${ratioClass} overflow-hidden bg-neutral-950`} style={khung}>
        <video
          ref={videoRef}
          src={style.demoVideoUrl}
          poster={style.previewUrl || undefined}
          autoPlay
          loop
          muted={muted}
          playsInline
          onLoadedData={() => setClip('xong')}
          onError={() => setClip('loi')}
          onLoadedMetadata={(e) => {
            setRatio(e.currentTarget.videoWidth / e.currentTarget.videoHeight || null);
            setNgan(e.currentTarget.duration <= 6);
          }}
          className={`w-full h-full ${fitClass}`}
        />
        {/* Có ảnh bìa thì ảnh bìa đã lấp chỗ trống; không có mới cần dòng chờ */}
        {clip === 'cho' && !style.previewUrl && (
          <div role="status" className="absolute inset-0 flex items-center justify-center gap-2 bg-neutral-900 text-xs font-medium text-white/80 pointer-events-none">
            <LoaderCircle className="w-4 h-4 animate-spin" /> Đang tải clip
          </div>
        )}
        {clip === 'loi' && (
          <div role="status" className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-neutral-900 text-xs text-white/85">
            <span className="font-medium">Không tải được clip</span>
            <a
              href={style.sourceUrl || style.demoVideoUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 font-semibold text-white"
            >
              Xem ở nguồn gốc <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
        <div className={`${badgePos} ${clip === 'xong' || (clip === 'cho' && style.previewUrl) ? '' : 'hidden'}`}>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-black/65 text-white backdrop-blur-md">
            <span className={`w-1.5 h-1.5 rounded-full ${playing ? 'bg-red-500 animate-pulse' : 'bg-zinc-400'}`} />
            {ngan ? '5s Video' : 'Video'}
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
        <div className={badgePos}>
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-black/70 text-white backdrop-blur-md">
            <Play className="w-2.5 h-2.5 fill-current" /> Live Demo
          </span>
        </div>
      </div>
    );
  }

  if (style.customDemo === 'code-mascot') {
    return (
      <div className={`relative w-full ${ratioClass} overflow-hidden ${pauseClass}`}>
        <div
          className="w-full h-full flex flex-col justify-between p-4 relative overflow-hidden"
          style={{ backgroundColor: '#F2EDE3' }}
        >
          {/* Top semantic pills + real-data card */}
          <div className="w-full max-w-[240px] mx-auto bg-[#FFFDF9] border border-[#18181B]/12 rounded-xl p-2.5 shadow-sm">
            <div className="flex items-center justify-between gap-1.5 mb-1.5">
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#CC6B49]/15 text-[#CC6B49]">01 · MẤT TIỀN</span>
              <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-blue-600/10 text-blue-700">SỐ LIỆU THẬT</span>
              <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-emerald-600/10 text-emerald-700">ĐÃ KIỂM</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-[11px] font-extrabold text-[#18181B] leading-tight">Amazon $10,000</div>
                <div className="text-[9px] text-zinc-500">≥70% ảnh thật · 4 màu nhãn</div>
              </div>
              <div className="text-[13px] font-black font-mono text-[#CC6B49]">-28%</div>
            </div>
          </div>

          {/* Middle row: subtitle left + Owl Mascot interacting on right (above 18% bottom safe zone) */}
          <div className="w-full max-w-[240px] mx-auto flex items-end justify-between gap-2 pb-1">
            <div className="flex-1 bg-[#18181B] text-[#FAF9F6] rounded-lg px-2.5 py-1.5 text-[9.5px] font-semibold leading-snug shadow">
              Cú tương tác thẻ, không lấn vùng đáy Reels!
            </div>
            <div className="w-12 h-12 rounded-full bg-[#FFFDF9] border-2 border-[#CC6B49]/60 shadow-sm flex items-center justify-center shrink-0 anim-card-a" aria-label="Owl Mascot">
              <svg viewBox="0 0 64 64" className="w-9 h-9">
                <ellipse cx="32" cy="38" rx="18" ry="20" fill="#8B5E3C" />
                <ellipse cx="32" cy="43" rx="11" ry="12" fill="#F2EDE3" />
                <path d="M16 22 L24 14 L26 24 Z" fill="#6B4423" />
                <path d="M48 22 L40 14 L38 24 Z" fill="#6B4423" />
                <circle cx="24" cy="29" r="7.5" fill="#FFFDF9" stroke="#18181B" strokeWidth="1.8" />
                <circle cx="40" cy="29" r="7.5" fill="#FFFDF9" stroke="#18181B" strokeWidth="1.8" />
                <circle cx="25" cy="29" r="3" fill="#18181B" />
                <circle cx="39" cy="29" r="3" fill="#18181B" />
                <polygon points="32,33 28.5,38 35.5,38" fill="#CC6B49" />
              </svg>
            </div>
          </div>

          {/* Bottom 18% Reels safe zone indicator */}
          <div className="w-full border-t border-dashed border-[#CC6B49]/40 pt-1 flex items-center justify-between text-[8px] font-mono text-[#CC6B49]/80">
            <span>SAFE ZONE 18% ĐÁY</span>
            <span>SẠCH 100%</span>
          </div>
        </div>
        <div className={badgePos}>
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
        <div className={badgePos}>
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-black/70 text-white backdrop-blur-md">
            <Play className="w-2.5 h-2.5 fill-current" /> Live Demo
          </span>
        </div>
      </div>
    );
  }

  // 3. CHƯA CÓ HÌNH MẪU: thẻ chữ, kèm bảng màu nếu nguồn có
  if (!style.previewUrl) {
    return (
      <div className={`relative w-full ${ratioClass} overflow-hidden flex flex-col bg-neutral-800`} style={{ ...khung, backgroundColor: style.bangMau?.[0] }}>
        <div className="flex-1 flex flex-col justify-center px-6 sm:px-8 bg-black/45 text-white">
          <div className="text-xl sm:text-2xl font-extrabold leading-snug tracking-tight">{style.nameVi}</div>
          <div className="mt-2 text-xs font-medium text-white/85">Chưa có hình mẫu{style.bangMau && ' · bảng màu lấy từ nguồn'}</div>
        </div>
        {style.bangMau && (
          <div className="flex h-1/4 shrink-0">
            {style.bangMau.map((mau) => (
              <span key={mau} className="flex-1" style={{ backgroundColor: mau }} title={mau} />
            ))}
          </div>
        )}
      </div>
    );
  }

  // 4. REAL AI IMAGES / ANIMATED WEBP / ANIMATED GIF
  const motionClass = tall
    ? ''
    : style.category === 'video'
      ? style.motionType === 'handheld'
        ? 'anim-handheld'
        : style.motionType === 'stopmotion'
          ? 'anim-stopmotion'
          : 'anim-kenburns'
      : 'transition-transform duration-700 ease-out group-hover:scale-[1.03]';

  return (
    <div className={`relative w-full ${ratioClass} overflow-hidden bg-neutral-900 ${pauseClass}`} style={khung}>
      <img
        src={style.previewUrl}
        alt={style.nameVi}
        loading="lazy"
        onLoad={(e) => setRatio(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight || null)}
        className={`w-full h-full ${fitClass} ${motionClass}`}
      />

      {style.category === 'video' && style.motionType === 'lightsweep' && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="w-1/3 h-full bg-gradient-to-r from-transparent via-white/25 to-transparent anim-lightsweep" />
        </div>
      )}

      {style.isAnimatedDemo && (
        <div className={badgePos}>
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-black/65 text-white backdrop-blur-md">
            <Play className="w-2.5 h-2.5 fill-current" /> Demo
          </span>
        </div>
      )}
    </div>
  );
}
