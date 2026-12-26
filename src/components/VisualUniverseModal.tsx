import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  X,
  ZoomIn,
  ZoomOut,
  Compass,
  Search,
  Copy,
  Check,
  Maximize2,
  Sparkles,
  ArrowLeft,
} from 'lucide-react';
import type { StyleCategory, StyleItem } from '../data/styles';
import { copyChoAi } from '../utils/copyChoAi';
import { timKiem } from '../utils/search';

interface UniverseLayout {
  width: number;
  height: number;
  count: number;
  nodes: Record<string, [number, number]>;
}

interface Props {
  open: boolean;
  onClose: () => void;
  allStyles: StyleItem[];
  isUserStyle: (id: string) => boolean;
  onOpenStyle: (id: string) => void;
  onRecordUse: (id: string) => void;
  onToast: (msg: string) => void;
}

const CARD_W = 224;
const CARD_H = 166;

const CONTINENTS: { id: 'all' | StyleCategory; label: string; color: string; dot: string }[] = [
  { id: 'all', label: 'Toàn cảnh', color: '#F5C563', dot: '#F5C563' },
  { id: 'video', label: 'Video AI', color: '#FB7185', dot: '#FB7185' },
  { id: 'image', label: 'Ảnh AI', color: '#60A5FA', dot: '#60A5FA' },
  { id: 'explainer', label: 'Explainer 3D', color: '#34D399', dot: '#34D399' },
  { id: 'artmotion', label: 'Art Motion', color: '#C084FC', dot: '#C084FC' },
  { id: 'stickman', label: 'Stickman', color: '#FBBF24', dot: '#FBBF24' },
  { id: 'custom', label: 'Độc bản', color: '#F5C563', dot: '#F5C563' },
];

const CAT_COLOR: Record<string, string> = {
  video: '#FB7185',
  image: '#60A5FA',
  explainer: '#34D399',
  artmotion: '#C084FC',
  stickman: '#FBBF24',
  custom: '#F5C563',
};

function getThumbSrc(s: StyleItem): string | null {
  return s.biaUrl || s.previewUrl || null;
}

export function VisualUniverseModal({
  open,
  onClose,
  allStyles,
  isUserStyle,
  onOpenStyle,
  onRecordUse,
  onToast,
}: Props) {
  const [layout, setLayout] = useState<UniverseLayout | null>(null);
  const [query, setQuery] = useState('');
  const [activeRegion, setActiveRegion] = useState<'all' | StyleCategory>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Camera state: screen = world * scale + offset
  const [cam, setCam] = useState({ x: 0, y: 0, scale: 0.55 });
  const camRef = useRef(cam);
  camRef.current = cam;

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [vpSize, setVpSize] = useState({ w: 1280, h: 760 });
  const animRef = useRef<number | null>(null);

  // Drag & pinch tracking
  const dragRef = useRef<{
    active: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    origCamX: number;
    origCamY: number;
    pointerId: number;
  }>({ active: false, moved: false, startX: 0, startY: 0, origCamX: 0, origCamY: 0, pointerId: -1 });

  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchStartRef = useRef<{ dist: number; scale: number; midX: number; midY: number } | null>(null);

  // Load precomputed CLIP 2D galaxy layout
  useEffect(() => {
    if (!open || layout) return;
    fetch('/universe-layout.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: UniverseLayout | null) => {
        if (data && data.nodes) setLayout(data);
      })
      .catch(() => {});
  }, [open, layout]);

  // Track viewport size
  useEffect(() => {
    if (!open) return;
    const measure = () => {
      const el = viewportRef.current;
      if (el) setVpSize({ w: el.clientWidth, h: el.clientHeight });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [open]);

  // Build positioned items list (graceful fallback spiral for any brand-new style not yet in universe-layout.json)
  const positioned = useMemo(() => {
    const worldW = layout?.width ?? 9500;
    const worldH = layout?.height ?? 6458;
    let fallbackIdx = 0;
    return allStyles.map((style) => {
      const coord = layout?.nodes?.[style.id];
      if (coord) {
        return { style, x: coord[0], y: coord[1], thumb: getThumbSrc(style) };
      }
      // Place any brand-new style neatly along top-center orbit
      const col = fallbackIdx % 12;
      const row = Math.floor(fallbackIdx / 12);
      fallbackIdx++;
      return {
        style,
        x: Math.round(worldW * 0.35 + col * 260),
        y: Math.round(220 + row * 210),
        thumb: getThumbSrc(style),
      };
    });
  }, [allStyles, layout]);

  const worldW = layout?.width ?? 9500;
  const worldH = layout?.height ?? 6458;

  // Compute continent centroids dynamically from live positioned styles
  const regionStats = useMemo(() => {
    const sums: Record<string, { sx: number; sy: number; n: number }> = {};
    for (const p of positioned) {
      const c = p.style.category;
      if (!sums[c]) sums[c] = { sx: 0, sy: 0, n: 0 };
      sums[c].sx += p.x;
      sums[c].sy += p.y;
      sums[c].n += 1;
    }
    const out: Record<string, { cx: number; cy: number; count: number }> = {};
    for (const [c, v] of Object.entries(sums)) {
      out[c] = { cx: v.sx / v.n, cy: v.sy / v.n, count: v.n };
    }
    return out;
  }, [positioned]);

  // Search matching set
  const matchedIds = useMemo(() => {
    const q = query.trim();
    if (!q) return null;
    return new Set(timKiem(allStyles, q).map((s) => s.id));
  }, [allStyles, query]);

  // Smooth camera flight animation
  const flyTo = useCallback((worldX: number, worldY: number, targetScale: number) => {
    if (animRef.current) cancelAnimationFrame(animRef.current);
    const el = viewportRef.current;
    const vw = el?.clientWidth || window.innerWidth;
    const vh = el?.clientHeight || window.innerHeight;
    const clampedScale = Math.max(0.12, Math.min(1.85, targetScale));
    const endX = vw / 2 - worldX * clampedScale;
    const endY = vh / 2 - worldY * clampedScale;

    const start = { ...camRef.current };
    const t0 = performance.now();
    const dur = 420;

    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      const ease = 1 - Math.pow(1 - p, 3);
      setCam({
        x: start.x + (endX - start.x) * ease,
        y: start.y + (endY - start.y) * ease,
        scale: start.scale + (clampedScale - start.scale) * ease,
      });
      if (p < 1) {
        animRef.current = requestAnimationFrame(step);
      } else {
        animRef.current = null;
      }
    };
    animRef.current = requestAnimationFrame(step);
  }, []);

  // Initial camera framing when opened + layout loaded -> start at crisp readable neighborhood zoom in center!
  const didInitRef = useRef(false);
  useEffect(() => {
    if (!open) {
      didInitRef.current = false;
      return;
    }
    if (didInitRef.current || !layout) return;
    didInitRef.current = true;
    const el = viewportRef.current;
    const vw = el?.clientWidth || window.innerWidth;
    const vh = el?.clientHeight || window.innerHeight;
    // Start slightly zoomed into the vibrant heart of the galaxy (readable thumbnails immediately!)
    const startScale = vw < 640 ? 0.34 : 0.52;
    setCam({
      x: vw / 2 - (worldW * 0.5) * startScale,
      y: vh / 2 - (worldH * 0.48) * startScale,
      scale: startScale,
    });
  }, [open, layout, worldW, worldH]);

  // Fit entire 644-style galaxy into viewport
  const fitAll = useCallback(() => {
    const el = viewportRef.current;
    const vw = el?.clientWidth || window.innerWidth;
    const vh = el?.clientHeight || window.innerHeight;
    const s = Math.min((vw - 80) / worldW, (vh - 150) / worldH);
    setActiveRegion('all');
    flyTo(worldW / 2, worldH / 2, Math.max(0.12, Math.min(0.42, s)));
  }, [flyTo, worldW, worldH]);

  const jumpToRegion = (id: 'all' | StyleCategory) => {
    setActiveRegion(id);
    if (id === 'all') {
      fitAll();
      return;
    }
    const stat = regionStats[id];
    if (stat) {
      flyTo(stat.cx, stat.cy, vpSize.w < 640 ? 0.48 : 0.72);
    }
  };

  // Non-passive mouse-wheel zoom centered right on cursor (Figma / Google Maps feel!)
  useEffect(() => {
    if (!open) return;
    const el = viewportRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (animRef.current) {
        cancelAnimationFrame(animRef.current);
        animRef.current = null;
      }
      const rect = el.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      // Support smooth trackpad zoom & mouse wheel zoom
      const zoomFactor = Math.exp(-e.deltaY * 0.0014);
      setCam((prev) => {
        const nextScale = Math.max(0.12, Math.min(1.85, prev.scale * zoomFactor));
        const ratio = nextScale / prev.scale;
        return {
          scale: nextScale,
          x: mx - (mx - prev.x) * ratio,
          y: my - (my - prev.y) * ratio,
        };
      });
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [open]);

  // Close on Escape (only if user didn't focus input)
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  // Lock page background scroll while Universe is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Viewport culling -> only render items inside visible world bounds (+ buffer) for locked 60fps!
  const visibleItems = useMemo(() => {
    const pad = 280;
    const minWX = (-cam.x - pad) / cam.scale;
    const maxWX = (vpSize.w - cam.x + pad) / cam.scale;
    const minWY = (-cam.y - pad) / cam.scale;
    const maxWY = (vpSize.h - cam.y + pad) / cam.scale;

    const list = [];
    for (const item of positioned) {
      if (item.x >= minWX && item.x <= maxWX && item.y >= minWY && item.y <= maxWY) {
        list.push(item);
      }
    }
    return list;
  }, [positioned, cam.x, cam.y, cam.scale, vpSize.w, vpSize.h]);

  if (!open) return null;

  const isOverviewLod = cam.scale < 0.30;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, input, a')) return;
    if (animRef.current) {
      cancelAnimationFrame(animRef.current);
      animRef.current = null;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 2) {
      const pts = [...pointersRef.current.values()];
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
      pinchStartRef.current = {
        dist,
        scale: camRef.current.scale,
        midX: (pts[0].x + pts[1].x) / 2,
        midY: (pts[0].y + pts[1].y) / 2,
      };
      dragRef.current.active = false;
      return;
    }

    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      origCamX: camRef.current.x,
      origCamY: camRef.current.y,
      pointerId: e.pointerId,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointersRef.current.has(e.pointerId)) {
      pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    // Pinch-to-zoom on touch screens
    if (pointersRef.current.size === 2 && pinchStartRef.current) {
      const pts = [...pointersRef.current.values()];
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
      const ratio = dist / pinchStartRef.current.dist;
      const targetScale = Math.max(0.12, Math.min(1.85, pinchStartRef.current.scale * ratio));
      const rect = viewportRef.current?.getBoundingClientRect();
      const mx = pinchStartRef.current.midX - (rect?.left ?? 0);
      const my = pinchStartRef.current.midY - (rect?.top ?? 0);
      setCam((prev) => {
        const r = targetScale / prev.scale;
        return { scale: targetScale, x: mx - (mx - prev.x) * r, y: my - (my - prev.y) * r };
      });
      return;
    }

    if (!dragRef.current.active || dragRef.current.pointerId !== e.pointerId) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) dragRef.current.moved = true;
    setCam((prev) => ({
      ...prev,
      x: dragRef.current.origCamX + dx,
      y: dragRef.current.origCamY + dy,
    }));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size < 2) pinchStartRef.current = null;
    if (dragRef.current.pointerId === e.pointerId) {
      dragRef.current.active = false;
    }
  };

  const zoomStep = (factor: number) => {
    const cx = (vpSize.w / 2 - cam.x) / cam.scale;
    const cy = (vpSize.h / 2 - cam.y) / cam.scale;
    flyTo(cx, cy, cam.scale * factor);
  };

  const flyToFirstMatch = () => {
    if (!matchedIds || matchedIds.size === 0) return;
    const hit = positioned.find((p) => matchedIds.has(p.style.id));
    if (hit) flyTo(hit.x, hit.y, 0.92);
  };

  const handleQuickCopy = async (e: React.MouseEvent, style: StyleItem) => {
    e.stopPropagation();
    onRecordUse(style.id);
    try {
      await navigator.clipboard.writeText(copyChoAi(style, location.origin, !isUserStyle(style.id)));
      setCopiedId(style.id);
      onToast(`Đã copy cho AI: ${style.nameVi}`);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {}
  };

  // Mini-map math
  const MM_W = 168;
  const MM_H = 114;
  const mmRectX = Math.max(0, Math.min(MM_W, (-cam.x / cam.scale / worldW) * MM_W));
  const mmRectY = Math.max(0, Math.min(MM_H, (-cam.y / cam.scale / worldH) * MM_H));
  const mmRectW = Math.max(10, Math.min(MM_W, (vpSize.w / cam.scale / worldW) * MM_W));
  const mmRectH = Math.max(8, Math.min(MM_H, (vpSize.h / cam.scale / worldH) * MM_H));

  const handleMinimapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ry = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    flyTo(rx * worldW, ry * worldH, Math.max(cam.scale, 0.52));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Bản đồ Vũ Trụ Phong Cách"
      className="fixed inset-0 z-40 bg-[#050507] text-white select-none overflow-hidden"
    >
      {/* Interactive 60fps Infinite Canvas */}
      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="w-full h-full cursor-grab active:cursor-grabbing relative overflow-hidden touch-none"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: `${Math.max(18, Math.round(44 * cam.scale))}px ${Math.max(18, Math.round(44 * cam.scale))}px`,
          backgroundPosition: `${cam.x}px ${cam.y}px`,
        }}
      >
        {/* World Transform Layer (GPU accelerated!) */}
        <div
          className="absolute top-0 left-0 origin-top-left will-change-transform"
          style={{
            width: worldW,
            height: worldH,
            transform: `translate3d(${cam.x}px, ${cam.y}px, 0) scale(${cam.scale})`,
          }}
        >
          {/* Ambient Continent Watermark Labels */}
          {CONTINENTS.filter((c) => c.id !== 'all').map((c) => {
            const st = regionStats[c.id];
            if (!st) return null;
            return (
              <div
                key={c.id}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-center"
                style={{ left: st.cx, top: st.cy }}
              >
                <div
                  className="w-[900px] h-[650px] rounded-full blur-[160px] opacity-[0.09] mx-auto"
                  style={{ backgroundColor: c.color }}
                />
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center font-black uppercase tracking-[0.2em] opacity-[0.14]"
                  style={{ fontSize: 112, color: c.color }}
                >
                  <span>{c.label}</span>
                </div>
              </div>
            );
          })}

          {/* Culled Real Style Nodes */}
          {visibleItems.map(({ style, x, y, thumb }) => {
            const isHit = matchedIds ? matchedIds.has(style.id) : false;
            const isDimmed =
              (matchedIds !== null && !isHit) ||
              (activeRegion !== 'all' && style.category !== activeRegion);
            const isHovered = hoveredId === style.id;
            const accent = CAT_COLOR[style.category] || '#F5C563';

            return (
              <div
                key={style.id}
                onMouseEnter={() => setHoveredId(style.id)}
                onMouseLeave={() => setHoveredId((h) => (h === style.id ? null : h))}
                onClick={(e) => {
                  e.stopPropagation();
                  if (dragRef.current.moved) return;
                  onOpenStyle(style.id);
                }}
                className={`absolute rounded-2xl overflow-hidden cursor-pointer transition-opacity duration-200 ${
                  isHit
                    ? 'ring-[3px] ring-[#F5C563] shadow-[0_0_40px_rgba(245,197,99,0.55)] z-20'
                    : isHovered
                      ? 'ring-2 ring-white/80 shadow-[0_24px_60px_rgba(0,0,0,0.85)] z-10'
                      : 'ring-1 ring-white/12 bg-[#111216]'
                }`}
                style={{
                  left: x - CARD_W / 2,
                  top: y - CARD_H / 2,
                  width: CARD_W,
                  height: CARD_H,
                  opacity: isDimmed ? 0.14 : 1,
                }}
              >
                {thumb ? (
                  <img
                    src={thumb}
                    alt={style.nameVi}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="w-full h-full object-cover pointer-events-none"
                  />
                ) : (
                  <div
                    className="w-full h-full p-4 flex flex-col justify-between"
                    style={{
                      background: `linear-gradient(135deg, ${accent}33, #111216 70%)`,
                    }}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: accent }}
                    />
                    <div className="text-sm font-bold text-white/90 line-clamp-3 leading-snug">
                      {style.nameVi}
                    </div>
                  </div>
                )}

                {/* Caption & Quick Copy (hidden at far bird's-eye zoom for crisp clarity!) */}
                {!isOverviewLod && (
                  <div className="absolute inset-x-0 bottom-0 p-2.5 pt-8 bg-gradient-to-t from-black/90 via-black/55 to-transparent flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1 mb-0.5">
                        <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: accent }} />
                        <span className="text-[9px] font-mono uppercase tracking-wider text-zinc-300 truncate">
                          {style.category}
                        </span>
                      </div>
                      <div className="text-[11px] font-bold text-white line-clamp-1 leading-tight">
                        {style.nameVi}
                      </div>
                    </div>
                    {isHovered && (
                      <button
                        type="button"
                        onClick={(e) => void handleQuickCopy(e, style)}
                        className="px-2 py-1 rounded-full bg-[#F5C563] text-black text-[10px] font-bold flex items-center gap-1 shrink-0 hover:bg-white transition cursor-pointer"
                      >
                        {copiedId === style.id ? <Check className="w-2.5 h-2.5" /> : <Copy className="w-2.5 h-2.5" />}
                        <span>{copiedId === style.id ? 'Đã copy' : 'Copy'}</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* TOP HUD BAR */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 p-3 sm:p-4 flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          {/* Left: Exit + Title */}
          <div className="pointer-events-auto flex items-center gap-2 bg-[#0C0D10]/85 backdrop-blur-xl border border-white/12 rounded-full pl-1.5 pr-4 py-1.5 shadow-2xl">
            <button
              onClick={onClose}
              className="px-3 py-1 rounded-full bg-white text-black hover:bg-zinc-200 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Tường Pinterest</span>
            </button>
            <div className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-zinc-200">
              <Sparkles className="w-3.5 h-3.5 text-[#F5C563]" />
              <span>Vũ Trụ {allStyles.length} Phong Cách</span>
              <span className="text-[10px] font-mono text-zinc-400">· Kéo &amp; cuộn chuột</span>
            </div>
          </div>

          {/* Right: Search Inside Universe + Close */}
          <div className="pointer-events-auto flex items-center gap-2">
            <div className="relative w-44 sm:w-64">
              <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') flyToFirstMatch();
                }}
                placeholder="Tìm sao trong vũ trụ..."
                className="w-full pl-8 pr-8 py-2 rounded-full bg-[#0C0D10]/85 backdrop-blur-xl border border-white/15 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#F5C563]"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            {matchedIds && matchedIds.size > 0 && (
              <button
                onClick={flyToFirstMatch}
                className="px-3 py-2 rounded-full bg-[#F5C563] text-black text-xs font-bold whitespace-nowrap cursor-pointer shadow-lg"
              >
                Bay tới ({matchedIds.size})
              </button>
            )}
            <button
              onClick={onClose}
              aria-label="Đóng Vũ trụ"
              className="w-9 h-9 rounded-full bg-[#0C0D10]/85 backdrop-blur-xl border border-white/15 hover:bg-white/15 flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick-Jump Continent Pills */}
        <div className="pointer-events-auto flex items-center gap-1.5 overflow-x-auto no-scrollbar self-start sm:self-center max-w-full bg-[#0C0D10]/80 backdrop-blur-xl border border-white/10 rounded-full p-1 shadow-xl">
          {CONTINENTS.map((c) => {
            const active = activeRegion === c.id;
            const cnt = c.id === 'all' ? allStyles.length : regionStats[c.id]?.count ?? 0;
            if (c.id !== 'all' && cnt === 0) return null;
            return (
              <button
                key={c.id}
                onClick={() => jumpToRegion(c.id)}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1.5 whitespace-nowrap transition cursor-pointer ${
                  active ? 'bg-white text-black' : 'text-zinc-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: c.dot }} />
                <span>{c.label}</span>
                <span className={`text-[10px] font-mono ${active ? 'opacity-65' : 'opacity-50'}`}>{cnt}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* BOTTOM-LEFT: Interactive Mini-Map Radar */}
      <div className="hidden sm:block fixed bottom-5 left-5 z-50 bg-[#0C0D10]/88 backdrop-blur-xl border border-white/15 rounded-2xl p-2.5 shadow-2xl">
        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 mb-1.5 px-0.5">
          <span>RADAR VŨ TRỤ</span>
          <span>{Math.round(cam.scale * 100)}%</span>
        </div>
        <div
          onClick={handleMinimapClick}
          className="relative rounded-lg bg-[#050507] border border-white/10 overflow-hidden cursor-crosshair"
          style={{ width: MM_W, height: MM_H }}
          title="Bấm vào bất kỳ đâu để bay tới ngay"
        >
          {positioned.map(({ style, x, y }) => {
            const isHit = matchedIds?.has(style.id);
            return (
              <span
                key={style.id}
                className="absolute rounded-full pointer-events-none"
                style={{
                  left: (x / worldW) * MM_W,
                  top: (y / worldH) * MM_H,
                  width: isHit ? 4 : 2.5,
                  height: isHit ? 4 : 2.5,
                  backgroundColor: isHit ? '#FFFFFF' : CAT_COLOR[style.category] || '#F5C563',
                  opacity: matchedIds && !isHit ? 0.15 : 0.85,
                }}
              />
            );
          })}
          {/* Live Camera Viewport Box */}
          <div
            className="absolute border border-[#F5C563] bg-[#F5C563]/15 pointer-events-none rounded-[2px]"
            style={{
              left: mmRectX,
              top: mmRectY,
              width: mmRectW,
              height: mmRectH,
            }}
          />
        </div>
      </div>

      {/* BOTTOM-RIGHT: Crisp Zoom & Navigation Controls */}
      <div className="fixed bottom-5 right-5 z-50 flex items-center gap-1.5 bg-[#0C0D10]/88 backdrop-blur-xl border border-white/15 rounded-full p-1.5 shadow-2xl">
        <button
          onClick={() => zoomStep(0.75)}
          aria-label="Thu nhỏ"
          title="Thu nhỏ"
          className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition cursor-pointer"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <span className="text-[11px] font-mono text-zinc-300 w-10 text-center">
          {Math.round(cam.scale * 100)}%
        </span>
        <button
          onClick={() => zoomStep(1.35)}
          aria-label="Phóng to"
          title="Phóng to"
          className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition cursor-pointer"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <div className="w-px h-4 bg-white/15 mx-0.5" />
        <button
          onClick={fitAll}
          aria-label="Xem toàn bộ vũ trụ"
          title="Xem toàn bộ 644 phong cách"
          className="px-2.5 h-8 rounded-full hover:bg-white/15 text-[11px] font-semibold flex items-center gap-1 transition cursor-pointer"
        >
          <Maximize2 className="w-3.5 h-3.5 text-[#F5C563]" />
          <span className="hidden sm:inline">Toàn cảnh</span>
        </button>
        <button
          onClick={() => flyTo(worldW / 2, worldH / 2, 0.72)}
          aria-label="Về tâm vũ trụ"
          title="Về trung tâm"
          className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition cursor-pointer"
        >
          <Compass className="w-4 h-4 text-zinc-300" />
        </button>
      </div>
    </div>
  );
}
