import { useEffect, useState } from 'react';
import { Share2, Download, Sparkles, Copy, Check, ExternalLink, Layers } from 'lucide-react';
import type { StyleItem } from '../data/styles';
import { buildBrandStyleBibleMd, buildHybridStyleMd } from '../utils/aiHandoff';

interface Props {
  kitStyles: StyleItem[];
  isDark: boolean;
  isSharedKitView?: boolean;
  initialMix?: { primaryId: string; secondaryId: string; ratio: number } | null;
  onExitSharedKit?: () => void;
  onToast: (msg: string) => void;
}

export function BrandKitBar({
  kitStyles,
  isDark,
  isSharedKitView = false,
  initialMix = null,
  onExitSharedKit,
  onToast,
}: Props) {
  const [showMixer, setShowMixer] = useState(Boolean(initialMix));
  const [primaryId, setPrimaryId] = useState<string>(initialMix?.primaryId || kitStyles[0]?.id || '');
  const [secondaryId, setSecondaryId] = useState<string>(initialMix?.secondaryId || kitStyles[1]?.id || '');
  const [ratio, setRatio] = useState<number>(initialMix?.ratio || 70);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (kitStyles.length >= 1 && !kitStyles.some((s) => s.id === primaryId)) {
      setPrimaryId(kitStyles[0].id);
    }
    if (kitStyles.length >= 2 && (!kitStyles.some((s) => s.id === secondaryId) || secondaryId === primaryId)) {
      const other = kitStyles.find((s) => s.id !== primaryId) ?? kitStyles[1];
      setSecondaryId(other.id);
    }
  }, [kitStyles, primaryId, secondaryId]);

  if (kitStyles.length === 0) return null;

  const origin = window.location.origin;
  const kitShareUrl = `${origin}/?kit=${encodeURIComponent(kitStyles.map((s) => s.id).join(','))}`;

  const primary = kitStyles.find((s) => s.id === primaryId) ?? kitStyles[0];
  const secondary = kitStyles.find((s) => s.id === secondaryId && s.id !== primary?.id) ?? kitStyles[1];
  const canMix = Boolean(primary && secondary && primary.id !== secondary.id);
  const hybridMd = canMix ? buildHybridStyleMd(primary, secondary, ratio, origin) : '';
  const mixShareUrl = canMix
    ? `${origin}/?mix=${encodeURIComponent(`${primary.id},${secondary.id}`)}&ratio=${ratio}`
    : '';

  const copyText = async (text: string, key: string, toastText: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      onToast(toastText);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {}
  };

  const downloadMd = (filename: string, content: string, toastText: string) => {
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    onToast(toastText);
  };

  const boxClass = isDark
    ? 'bg-[#12141A] border-white/10 text-white'
    : 'bg-white border-black/10 text-[#141413] shadow-sm';
  const muted = isDark ? 'text-zinc-400' : 'text-stone-600';
  const btnSubtle = isDark
    ? 'bg-white/[0.06] hover:bg-white/12 border-white/10 text-zinc-200'
    : 'bg-black/[0.04] hover:bg-black/[0.08] border-black/10 text-[#141413]';

  return (
    <div className={`mb-6 rounded-2xl border p-4 sm:p-5 space-y-4 ${boxClass}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#CC6B49]" />
            <h2 className="text-sm sm:text-base font-bold">
              {isSharedKitView
                ? `Bộ Phong Cách Kênh được chia sẻ (${kitStyles.length} mẫu)`
                : `Bộ Phong Cách Kênh của bạn (${kitStyles.length} mẫu)`}
            </h2>
          </div>
          <p className={`text-xs mt-0.5 ${muted}`}>
            Gửi 1 link cho cả phòng/sếp dùng đồng bộ, xuất file BRAND_STYLE_BIBLE.md cho AI, hoặc pha trộn 2 phong cách theo tỷ lệ 70/30.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => copyText(kitShareUrl, 'kit-url', 'Đã copy link Bộ Phong Cách Kênh gửi cho team!')}
            className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${btnSubtle}`}
          >
            {copiedKey === 'kit-url' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copiedKey === 'kit-url' ? 'Đã copy link' : 'Chia sẻ cả bộ'}</span>
          </button>

          <button
            onClick={() =>
              downloadMd(
                'BRAND_STYLE_BIBLE.md',
                buildBrandStyleBibleMd(kitStyles, origin),
                'Đã tải BRAND_STYLE_BIBLE.md!',
              )
            }
            className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${btnSubtle}`}
          >
            <Download className="w-3.5 h-3.5" />
            <span>Tải BRAND_STYLE_BIBLE.md</span>
          </button>

          {canMix && (
            <button
              onClick={() => setShowMixer((v) => !v)}
              className="px-3.5 py-1.5 rounded-lg bg-[#CC6B49] hover:opacity-90 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{showMixer ? 'Ẩn phòng trộn' : 'Trộn 2 phong cách (70/30)'}</span>
            </button>
          )}

          {isSharedKitView && onExitSharedKit && (
            <button
              onClick={onExitSharedKit}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${btnSubtle}`}
            >
              Xem toàn bộ kho
            </button>
          )}
        </div>
      </div>

      {/* 70/30 Style Mixer Drawer */}
      {showMixer && canMix && (
        <div className={`pt-4 border-t space-y-4 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
            <div>
              <label className={`block text-[11px] font-bold mb-1 ${muted}`}>
                Phong cách A — Nền móng ({ratio}%)
              </label>
              <select
                value={primary.id}
                onChange={(e) => setPrimaryId(e.target.value)}
                className={`w-full px-3 py-2 rounded-lg border text-xs font-semibold ${
                  isDark ? 'bg-[#0B0C0F] border-white/15 text-white' : 'bg-[#FAF9F6] border-black/15 text-[#141413]'
                }`}
              >
                {kitStyles.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.nameVi} ({s.tag})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={`block text-[11px] font-bold mb-1 ${muted}`}>
                Phong cách B — Gia vị ({100 - ratio}%)
              </label>
              <select
                value={secondary.id}
                onChange={(e) => setSecondaryId(e.target.value)}
                className={`w-full px-3 py-2 rounded-lg border text-xs font-semibold ${
                  isDark ? 'bg-[#0B0C0F] border-white/15 text-white' : 'bg-[#FAF9F6] border-black/15 text-[#141413]'
                }`}
              >
                {kitStyles
                  .filter((s) => s.id !== primary.id)
                  .map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.nameVi} ({s.tag})
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-bold mb-1.5">
                <span className="text-[#CC6B49]">Nền móng {ratio}%</span>
                <span className={muted}>Gia vị {100 - ratio}%</span>
              </div>
              <input
                type="range"
                min={55}
                max={85}
                step={5}
                value={ratio}
                onChange={(e) => setRatio(Number(e.target.value))}
                className="w-full accent-[#CC6B49] cursor-pointer"
              />
            </div>
          </div>

          <div className={`rounded-xl border p-3.5 ${isDark ? 'bg-[#0B0C0F] border-white/10' : 'bg-[#FAF9F6] border-black/10'}`}>
            <pre className="text-xs font-mono whitespace-pre-wrap leading-relaxed max-h-44 overflow-y-auto">
              {hybridMd}
            </pre>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => copyText(hybridMd, 'hybrid', 'Đã copy công thức HYBRID-STYLE.md!')}
              className="px-3.5 py-2 rounded-lg bg-[#141413] text-white dark:bg-white dark:text-black text-xs font-bold flex items-center gap-1.5 cursor-pointer hover:opacity-90"
            >
              {copiedKey === 'hybrid' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'hybrid' ? 'Đã copy' : 'Copy HYBRID-STYLE.md'}</span>
            </button>

            <a
              href={`https://chatgpt.com/?q=${encodeURIComponent(hybridMd)}`}
              target="_blank"
              rel="noreferrer"
              className={`px-3 py-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 ${btnSubtle}`}
            >
              Mở thẳng ChatGPT <ExternalLink className="w-3 h-3" />
            </a>

            <a
              href={`https://claude.ai/new?q=${encodeURIComponent(hybridMd)}`}
              target="_blank"
              rel="noreferrer"
              className={`px-3 py-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 ${btnSubtle}`}
            >
              Mở thẳng Claude <ExternalLink className="w-3 h-3" />
            </a>

            <button
              onClick={() => downloadMd(`HYBRID-${primary.id}-x-${secondary.id}.md`, hybridMd, 'Đã tải HYBRID-STYLE.md!')}
              className={`px-3 py-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${btnSubtle}`}
            >
              <Download className="w-3.5 h-3.5" /> Tải file .md
            </button>

            <button
              onClick={() => copyText(mixShareUrl, 'mix-url', 'Đã copy link chia sẻ công thức trộn!')}
              className={`px-3 py-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${btnSubtle}`}
            >
              {copiedKey === 'mix-url' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'mix-url' ? 'Đã copy link trộn' : 'Chia sẻ công thức trộn'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
