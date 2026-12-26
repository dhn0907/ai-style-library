import { useEffect, useMemo, useRef, useState } from 'react';
import {
  X,
  ScanSearch,
  Upload,
  Link2,
  Sparkles,
  Copy,
  Check,
  ArrowUpRight,
  Loader2,
  Film,
  Image as ImageIcon,
  RotateCcw,
  Blend,
  AlertCircle,
} from 'lucide-react';
import type { StyleItem } from '../data/styles';
import {
  extractFramesFromVideoFile,
  imageFileToDataUrl,
  matchFramesVisually,
  type VisualMatchResult,
} from '../utils/visualMatch';
import { copyChoAi, linkChoAi } from '../utils/copyChoAi';
import { StylePreview } from './StylePreview';

interface Props {
  open: boolean;
  onClose: () => void;
  allStyles: StyleItem[];
  isUserStyle: (id: string) => boolean;
  onOpenStyle: (id: string) => void;
  onOpenSubmit: () => void;
  onRecordUse: (id: string) => void;
  onToast: (msg: string) => void;
}

function buildAutoMixPrompt(
  primary: StyleItem,
  secondary: StyleItem,
  primaryPct: number,
  subject: string,
  origin: string,
  primaryHasMd: boolean,
  secondaryHasMd: boolean,
): string {
  const secondaryPct = 100 - primaryPct;
  const topic = subject.trim() || '[CHỦ ĐỀ / SẢN PHẨM CỦA BẠN]';
  const links1 = linkChoAi(primary, origin, primaryHasMd);
  const links2 = linkChoAi(secondary, origin, secondaryHasMd);

  const lines = [
    `Hãy dựng nội dung về "${topic}" bằng cách KẾT HỢP 2 phong cách theo tỷ lệ ${primaryPct}% / ${secondaryPct}%:`,
    '',
    `1) NỀN CHÍNH (${primaryPct}% — giữ bố cục, chất hình & góc máy): "${primary.nameVi}" (${primary.tenAnh || primary.nameEn})`,
    ...(links1.length ? links1.map(([n, u]) => `   - ${n}: ${u}`) : [`   - Mô tả: ${primary.stylePrompt}`]),
    '',
    `2) PHA THÊM (${secondaryPct}% — mượn ánh sáng, nhịp cắt & điểm nhấn thị giác): "${secondary.nameVi}" (${secondary.tenAnh || secondary.nameEn})`,
    ...(links2.length ? links2.map(([n, u]) => `   - ${n}: ${u}`) : [`   - Mô tả: ${secondary.stylePrompt}`]),
    '',
    `Yêu cầu: Đọc kỹ các demo trên trước khi làm. Giữ đúng tỷ lệ pha ${primaryPct}/${secondaryPct} để tạo phiên bản mới cho "${topic}" mà không sao chép nguyên xi nội dung gốc.`,
  ];
  return lines.join('\n');
}

export function VisualLensModal({
  open,
  onClose,
  allStyles,
  isUserStyle,
  onOpenStyle,
  onOpenSubmit,
  onRecordUse,
  onToast,
}: Props) {
  const [linkUrl, setLinkUrl] = useState('');
  const [subject, setSubject] = useState('');
  const [dragging, setDragging] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scanStatus, setScanStatus] = useState<string | null>(null);
  const [frames, setFrames] = useState<string[]>([]);
  const [sourceLabel, setSourceLabel] = useState<string>('');
  const [results, setResults] = useState<VisualMatchResult[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const styleById = useMemo(() => new Map(allStyles.map((s) => [s.id, s])), [allStyles]);

  const matched = useMemo(
    () =>
      results
        .map((r) => ({ match: r, style: styleById.get(r.id) }))
        .filter((x): x is { match: VisualMatchResult; style: StyleItem } => Boolean(x.style)),
    [results, styleById],
  );

  // Tính tỷ lệ pha trộn thông minh từ Top 2 phong cách gần nhất
  const autoMix = useMemo(() => {
    if (matched.length < 2) return null;
    const first = matched[0];
    const second = matched[1];
    if (first.match.scorePct >= 93) return null; // Đã gần như trùng hệt mẫu #1
    const diff = Math.max(0, first.match.scorePct - second.match.scorePct);
    const primaryPct = diff <= 3 ? 60 : diff <= 8 ? 70 : 75;
    return { primary: first.style, secondary: second.style, primaryPct, secondaryPct: 100 - primaryPct };
  }, [matched]);

  const resetAll = () => {
    setFrames([]);
    setResults([]);
    setErrorMsg(null);
    setScanStatus(null);
    setSourceLabel('');
  };

  const runScan = async (frameUrls: string[], label: string) => {
    setErrorMsg(null);
    setResults([]);
    setFrames(frameUrls);
    setSourceLabel(label);
    setScanning(true);
    try {
      const found = await matchFramesVisually(frameUrls, (msg) => setScanStatus(msg), 6);
      setResults(found);
      if (found.length === 0) {
        setErrorMsg('Không đọc được đặc trưng hình ảnh từ file này. Hãy thử ảnh rõ nét hoặc clip khác.');
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Có lỗi khi phân tích hình ảnh.');
    } finally {
      setScanning(false);
      setScanStatus(null);
    }
  };

  const processFile = async (file: File) => {
    setErrorMsg(null);
    if (file.type.startsWith('image/')) {
      setScanning(true);
      setScanStatus('Đang chuẩn bị ảnh để soi phong cách...');
      try {
        const dataUrl = await imageFileToDataUrl(file);
        await runScan([dataUrl], file.name || 'Ảnh từ bộ nhớ tạm');
      } catch (err) {
        setScanning(false);
        setScanStatus(null);
        setErrorMsg(err instanceof Error ? err.message : 'Không đọc được ảnh này.');
      }
      return;
    }

    if (file.type.startsWith('video/')) {
      if (file.size > 40 * 1024 * 1024) {
        setErrorMsg('Video nặng hơn 40 MB. Hãy chọn đoạn ngắn dưới 30 giây hoặc chụp 1 ảnh màn hình rồi dán Ctrl+V.');
        return;
      }
      setScanning(true);
      setScanStatus('Đang cắt 3 khung hình đại diện từ clip (0đ token)...');
      try {
        const extracted = await extractFramesFromVideoFile(file);
        await runScan(extracted, file.name);
      } catch (err) {
        setScanning(false);
        setScanStatus(null);
        setErrorMsg(err instanceof Error ? err.message : 'Không cắt được khung hình từ video này.');
      }
      return;
    }

    setErrorMsg('Chỉ hỗ trợ ảnh (PNG, JPG, WebP) hoặc video (MP4, MOV, WebM).');
  };

  const handleScanLink = async () => {
    const clean = linkUrl.trim();
    if (!/^https?:\/\/.+/i.test(clean)) {
      setErrorMsg('Hãy dán đường link bắt đầu bằng https:// (TikTok, Facebook, YouTube, Instagram hoặc link ảnh).');
      return;
    }
    setErrorMsg(null);
    setResults([]);
    setScanning(true);
    setScanStatus('Đang lấy khung hình xem trước từ link...');
    try {
      const res = await fetch('/api/fetch-link-preview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: clean }),
      });
      const data = await res.json();
      if (!data?.ok || !Array.isArray(data.frames) || data.frames.length === 0) {
        setScanning(false);
        setScanStatus(null);
        setErrorMsg(
          data?.error ||
            'Link này đang bị nền tảng chặn lấy ảnh bìa. Mẹo cực nhanh: chụp ảnh màn hình clip rồi nhấn Ctrl+V thẳng vào đây!',
        );
        return;
      }
      await runScan(data.frames, data.title || clean);
    } catch {
      setScanning(false);
      setScanStatus(null);
      setErrorMsg('Không đọc được ảnh từ link này. Hãy chụp ảnh màn hình clip rồi nhấn Ctrl+V vào khung bên trên!');
    }
  };

  // Hỗ trợ Ctrl+V dán thẳng ảnh chụp màn hình khi cửa sổ đang mở + Esc để đóng
  useEffect(() => {
    if (!open) return;
    const onPaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) {
            e.preventDefault();
            void processFile(file);
            return;
          }
        }
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('paste', onPaste);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('paste', onPaste);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!open) return null;

  const copyText = async (text: string, key: string, toastLabel: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      onToast(toastLabel);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore clipboard error
    }
  };

  const buildSinglePrompt = (style: StyleItem) => {
    const raw = copyChoAi(style, location.origin, !isUserStyle(style.id));
    return subject.trim() ? raw.replace('[CHỦ ĐỀ CỦA BẠN]', subject.trim()) : raw;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 backdrop-blur-xl p-2 sm:p-5 overflow-y-auto"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Tìm phong cách bằng ảnh hoặc clip"
        className="w-full max-w-4xl bg-[#0C0D10] border border-white/12 rounded-2xl shadow-[0_32px_100px_rgba(0,0,0,0.85)] overflow-hidden my-auto max-h-[92vh] flex flex-col text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#E5A93C]/15 border border-[#E5A93C]/30 flex items-center justify-center text-[#F5C563] shrink-0">
              <ScanSearch className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-bold tracking-tight flex items-center gap-2">
                <span>Tìm phong cách bằng Ảnh / Clip</span>
                <span className="hidden sm:inline-block text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  AI Lens · 0đ
                </span>
              </h2>
              <p className="text-xs text-zinc-400 truncate">
                Thả clip đối thủ hoặc nhấn <kbd className="px-1 py-0.5 rounded bg-white/10 font-mono text-[10px] text-zinc-200">Ctrl+V</kbd> dán ảnh chụp màn hình → ra ngay phong cách giống nhất &amp; công thức lai.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Đóng"
            className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/15 flex items-center justify-center transition cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {/* Input Zone (Shown when no results yet, or compact when scanning) */}
          {matched.length === 0 && (
            <div className="space-y-4">
              {/* Dropzone */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragging(false);
                  const f = e.dataTransfer.files?.[0];
                  if (f) void processFile(f);
                }}
                onClick={() => !scanning && fileInputRef.current?.click()}
                className={`relative rounded-2xl border-2 border-dashed p-6 sm:p-8 text-center transition cursor-pointer ${
                  dragging
                    ? 'border-[#E5A93C] bg-[#E5A93C]/10'
                    : 'border-white/15 hover:border-[#E5A93C]/60 bg-white/[0.02] hover:bg-white/[0.04]'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,video/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) void processFile(f);
                    e.target.value = '';
                  }}
                />
                {scanning ? (
                  <div className="space-y-3 py-2">
                    {frames.length > 0 && (
                      <div className="flex items-center justify-center gap-2 mb-2">
                        {frames.map((src, i) => (
                          <div key={i} className="relative w-24 h-16 rounded-lg overflow-hidden ring-1 ring-[#E5A93C]/50">
                            <img src={src} alt={`Frame ${i + 1}`} className="w-full h-full object-cover opacity-80" />
                            <div className="absolute inset-0 bg-gradient-to-b from-[#E5A93C]/30 via-transparent to-transparent animate-pulse" />
                          </div>
                        ))}
                      </div>
                    )}
                    <Loader2 className="w-7 h-7 text-[#F5C563] animate-spin mx-auto" />
                    <p className="text-sm font-semibold text-[#F5C563]">{scanStatus || 'Đang soi đặc trưng hình ảnh...'}</p>
                    <p className="text-xs text-zinc-400">Chạy trực tiếp trên trình duyệt của bạn · Không tốn 1 đồng token nào.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center justify-center gap-2">
                      <span className="w-11 h-11 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-[#F5C563]">
                        <ImageIcon className="w-5 h-5" />
                      </span>
                      <span className="w-11 h-11 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-[#CC6B49]">
                        <Film className="w-5 h-5" />
                      </span>
                    </div>
                    <div>
                      <p className="text-sm sm:text-base font-bold text-white">
                        Kéo thả ảnh / clip đối thủ vào đây, hoặc bấm chọn file
                      </p>
                      <p className="text-xs text-zinc-400 mt-1">
                        Mẹo siêu nhanh: Chụp ảnh màn hình TikTok/Reels rồi nhấn{' '}
                        <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono text-[11px]">Ctrl + V</kbd> để soi ngay!
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-black text-xs font-bold">
                      <Upload className="w-3.5 h-3.5" />
                      Chọn ảnh hoặc video (MP4, JPG, PNG)
                    </span>
                  </div>
                )}
              </div>

              {/* Or paste link */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="relative flex-1">
                  <Link2 className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="url"
                    value={linkUrl}
                    onChange={(e) => setLinkUrl(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !scanning) void handleScanLink();
                    }}
                    placeholder="Hoặc dán link TikTok, YouTube, Facebook, Instagram, link ảnh..."
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/12 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E5A93C]"
                  />
                </div>
                <button
                  onClick={() => void handleScanLink()}
                  disabled={scanning || !linkUrl.trim()}
                  className="px-4 py-2.5 rounded-xl bg-[#E5A93C] hover:bg-[#F0B84B] disabled:opacity-45 text-black text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 whitespace-nowrap transition cursor-pointer"
                >
                  <ScanSearch className="w-4 h-4" />
                  Soi link này
                </button>
              </div>
            </div>
          )}

          {/* Error Banner */}
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-200 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <p>{errorMsg}</p>
            </div>
          )}

          {/* RESULTS VIEW */}
          {matched.length > 0 && (
            <div className="space-y-5">
              {/* Scanned Source Summary + Product Subject Input */}
              <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex items-center gap-1.5 shrink-0">
                    {frames.slice(0, 3).map((src, i) => (
                      <img
                        key={i}
                        src={src}
                        alt={`Khung ${i + 1}`}
                        className="w-14 h-11 rounded-lg object-cover ring-1 ring-white/15"
                      />
                    ))}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-emerald-400">
                      ✓ Đã soi {frames.length} khung hình · khớp {allStyles.length} mẫu
                    </div>
                    <div className="text-xs text-zinc-300 truncate max-w-[260px]">{sourceLabel}</div>
                  </div>
                </div>
                <button
                  onClick={resetAll}
                  className="px-3 py-1.5 rounded-full bg-white/[0.07] hover:bg-white/15 border border-white/12 text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Soi ảnh / clip khác
                </button>
              </div>

              {/* Optional Product Subject Field -> auto-fills all Copy buttons below! */}
              <div>
                <label className="block text-[11px] text-zinc-400 mb-1.5">
                  Nhập sản phẩm / chủ đề của bạn (không bắt buộc — tự lắp sẵn vào tất cả nút Copy bên dưới):
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Ví dụ: Máy hút bụi cầm tay không dây, Bình giữ nhiệt inox..."
                  className="w-full px-3.5 py-2 rounded-xl bg-white/[0.05] border border-white/12 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E5A93C]"
                />
              </div>

              {/* Auto-Recipe Hybrid Mix Card */}
              {autoMix && (
                <div className="p-4 rounded-2xl bg-gradient-to-r from-[#E5A93C]/15 via-[#CC6B49]/10 to-transparent border border-[#E5A93C]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#F5C563]">
                      <Blend className="w-3.5 h-3.5" />
                      <span>GỢI Ý CÔNG THỨC LAI TỰ ĐỘNG</span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-white">
                      {autoMix.primaryPct}% <span className="text-[#F5C563]">{autoMix.primary.nameVi}</span> +{' '}
                      {autoMix.secondaryPct}% <span className="text-zinc-200">{autoMix.secondary.nameVi}</span>
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      Clip mẫu của bạn mang nét pha giữa 2 phong cách này — bấm 1 nút để ghép cả 2 cho AI dựng lại bản mới.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      const prompt = buildAutoMixPrompt(
                        autoMix.primary,
                        autoMix.secondary,
                        autoMix.primaryPct,
                        subject,
                        location.origin,
                        !isUserStyle(autoMix.primary.id),
                        !isUserStyle(autoMix.secondary.id),
                      );
                      onRecordUse(autoMix.primary.id);
                      void copyText(prompt, 'automix', 'Đã copy công thức lai cho AI!');
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#E5A93C] hover:bg-[#F0B84B] text-black text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap transition cursor-pointer shrink-0"
                  >
                    {copiedKey === 'automix' ? <Check className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                    {copiedKey === 'automix' ? 'Đã copy công thức!' : 'Copy công thức lai cho AI'}
                  </button>
                </div>
              )}

              {/* Top 6 Matching Styles Grid */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Top {matched.length} phong cách gần nhất trong kho
                  </h3>
                  {matched[0].match.scorePct < 75 && (
                    <button
                      onClick={() => {
                        onClose();
                        onOpenSubmit();
                      }}
                      className="text-xs font-semibold text-[#F5C563] hover:underline cursor-pointer"
                    >
                      Chưa giống hẳn? Gửi clip này làm mẫu mới →
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {matched.map(({ match, style }, idx) => {
                    const badgeColor =
                      match.scorePct >= 80
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/35'
                        : match.scorePct >= 68
                          ? 'bg-[#E5A93C]/20 text-[#F5C563] border-[#E5A93C]/35'
                          : 'bg-white/10 text-zinc-300 border-white/15';
                    return (
                      <div
                        key={style.id}
                        className="rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/25 overflow-hidden flex flex-col transition"
                      >
                        <div
                          onClick={() => {
                            onClose();
                            onOpenStyle(style.id);
                          }}
                          className="relative cursor-pointer"
                        >
                          <StylePreview style={style} khung="aspect-[16/10]" />
                          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/75 backdrop-blur text-[10px] font-mono font-bold text-white">
                            #{idx + 1}
                          </span>
                          <span
                            className={`absolute top-2 right-2 px-2 py-0.5 rounded-full border backdrop-blur text-[10px] font-mono font-bold ${badgeColor}`}
                          >
                            Giống {match.scorePct}%
                          </span>
                        </div>
                        <div className="p-3 flex-1 flex flex-col justify-between gap-2.5">
                          <div>
                            <div className="text-xs font-bold text-white line-clamp-2 leading-snug">{style.nameVi}</div>
                            <div className="mt-1.5 h-1 rounded-full bg-white/10 overflow-hidden">
                              <div
                                className={`h-full rounded-full ${match.scorePct >= 80 ? 'bg-emerald-400' : 'bg-[#E5A93C]'}`}
                                style={{ width: `${match.scorePct}%` }}
                              />
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => {
                                onRecordUse(style.id);
                                void copyText(buildSinglePrompt(style), style.id, `Đã copy cho AI: ${style.nameVi}`);
                              }}
                              className="flex-1 px-2.5 py-1.5 rounded-lg bg-white text-black hover:bg-zinc-200 text-[11px] font-bold flex items-center justify-center gap-1 transition cursor-pointer"
                            >
                              {copiedKey === style.id ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                              <span>{copiedKey === style.id ? 'Đã copy' : 'Copy cho AI'}</span>
                            </button>
                            <button
                              onClick={() => {
                                onClose();
                                onOpenStyle(style.id);
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-white/[0.08] hover:bg-white/15 text-zinc-200 text-[11px] font-semibold flex items-center gap-1 transition cursor-pointer"
                            >
                              <span>Mở</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
