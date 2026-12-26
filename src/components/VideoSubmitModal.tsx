import { useMemo, useState } from 'react';
import { X, Upload, Link2, ShieldCheck, AlertTriangle, CheckCircle2, Film, ExternalLink, Eye, Loader2 } from 'lucide-react';
import type { StyleCategory, StyleItem } from '../data/styles';
import { extractFramesFromVideoFile, matchFramesVisually, type VisualMatchResult } from '../utils/visualMatch';

interface Props {
  open: boolean;
  onClose: () => void;
  allStyles: StyleItem[];
  onOpenExisting: (id: string) => void;
  onToast: (msg: string) => void;
}

const MAX_MB = 15;
const DUP_THRESHOLD = 78; // >= 78% CLIP visual similarity triggers duplicate confirmation

export function VideoSubmitModal({ open, onClose, allStyles, onOpenExisting, onToast }: Props) {
  const [mode, setMode] = useState<'link' | 'file'>('link');
  const [linkUrl, setLinkUrl] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<StyleCategory>('video');
  const [contributor, setContributor] = useState('');
  const [description, setDescription] = useState('');

  // Visual CLIP state (0 tokens — runs in browser!)
  const [scanning, setScanning] = useState(false);
  const [scanStatus, setScanStatus] = useState<string | null>(null);
  const [scanFrames, setScanFrames] = useState<string[]>([]);
  const [visualMatches, setVisualMatches] = useState<VisualMatchResult[]>([]);
  const [scanBlockedMsg, setScanBlockedMsg] = useState<string | null>(null);
  const [hasScanned, setHasScanned] = useState(false);
  const [checkedDup, setCheckedDup] = useState(false);

  const [uploading, setUploading] = useState(false);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const styleById = useMemo(() => new Map(allStyles.map((s) => [s.id, s])), [allStyles]);

  const matchedCards = useMemo(
    () =>
      visualMatches
        .map((m) => ({ match: m, style: styleById.get(m.id) }))
        .filter((x): x is { match: VisualMatchResult; style: StyleItem } => Boolean(x.style)),
    [visualMatches, styleById],
  );

  if (!open) return null;

  const isValidLink = /^https?:\/\/.+/i.test(linkUrl.trim());
  const hasHighDuplicate = matchedCards.length > 0 && matchedCards[0].match.scorePct >= DUP_THRESHOLD;
  const canSubmit =
    !uploading &&
    !scanning &&
    title.trim().length > 0 &&
    (mode === 'link' ? isValidLink : Boolean(file)) &&
    (!hasHighDuplicate || checkedDup);

  const resetScan = () => {
    setScanStatus(null);
    setScanFrames([]);
    setVisualMatches([]);
    setScanBlockedMsg(null);
    setHasScanned(false);
    setCheckedDup(false);
  };

  const runVisualScanFromFrames = async (frames: string[]) => {
    setScanFrames(frames);
    const results = await matchFramesVisually(frames, (msg) => setScanStatus(msg));
    setVisualMatches(results);
    setHasScanned(true);
    setScanStatus(null);
  };

  const handleScanLink = async () => {
    if (!isValidLink) return;
    resetScan();
    setScanning(true);
    setErrorMsg(null);
    setScanStatus('Đang lấy khung hình từ link video...');
    try {
      const res = await fetch('/api/fetch-link-preview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: linkUrl.trim() }),
      });
      const data = await res.json();
      if (!data?.ok || !Array.isArray(data.frames) || data.frames.length === 0) {
        setScanBlockedMsg(
          data?.error ||
            'Không lấy được ảnh xem trước từ link này (có thể bài viết bị khóa). Bạn vẫn có thể gửi link thẳng về kho duyệt!',
        );
        setHasScanned(true);
        setScanStatus(null);
        return;
      }
      await runVisualScanFromFrames(data.frames);
    } catch {
      setScanBlockedMsg('Không đọc được ảnh xem trước từ link này. Bạn vẫn có thể gửi link thẳng về kho duyệt!');
      setHasScanned(true);
      setScanStatus(null);
    } finally {
      setScanning(false);
    }
  };

  const handleFileChange = async (f: File | null) => {
    setErrorMsg(null);
    setResultUrl(null);
    resetScan();
    if (!f) {
      setFile(null);
      setPreviewUrl('');
      return;
    }
    if (!f.type.startsWith('video/')) {
      setErrorMsg('Chỉ hỗ trợ file video (MP4, WebM, MOV).');
      return;
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      setErrorMsg(`Video nặng hơn ${MAX_MB} MB. Hãy cắt ngắn 5–15 giây hoặc dùng tab "Dán link video".`);
      return;
    }
    setFile(f);
    setPreviewUrl(URL.createObjectURL(f));

    // Tự động cắt 3 khung hình thật và chạy CLIP Vision ngay lập tức!
    setScanning(true);
    setScanStatus('Đang cắt 3 khung hình thật từ video...');
    try {
      const frames = await extractFramesFromVideoFile(f);
      await runVisualScanFromFrames(frames);
    } catch (err) {
      setScanBlockedMsg(err instanceof Error ? err.message : 'Không cắt được khung hình, bạn vẫn có thể gửi file.');
      setHasScanned(true);
      setScanStatus(null);
    } finally {
      setScanning(false);
    }
  };

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setUploading(true);
    setErrorMsg(null);
    try {
      let finalVideoUrl = linkUrl.trim();
      let fileSizeKb = 0;

      if (mode === 'file' && file) {
        const prepRes = await fetch('/api/submit-video', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'prepare',
            fileName: file.name,
            contentType: file.type || 'video/mp4',
          }),
        });
        const prep = await prepRes.json();
        if (!prepRes.ok || !prep?.live) {
          throw new Error(prep?.error || 'Kho nhận video chưa kết nối Supabase.');
        }

        const putRes = await fetch(prep.uploadUrl, {
          method: 'POST',
          headers: {
            apikey: prep.anonKey,
            Authorization: `Bearer ${prep.anonKey}`,
            'Content-Type': file.type || 'video/mp4',
            'x-upsert': 'false',
          },
          body: file,
        });
        if (!putRes.ok) {
          const txt = await putRes.text();
          throw new Error(`Tải video lên kho thất bại (${putRes.status}): ${txt.slice(0, 120)}`);
        }
        finalVideoUrl = prep.publicUrl;
        fileSizeKb = Math.round(file.size / 1024);
      }

      const dupSummary =
        matchedCards.length > 0
          ? `CLIP Vision: ${matchedCards.map((c) => `${c.style.tag} (${c.match.scorePct}%)`).join(', ')}`
          : scanBlockedMsg
            ? 'Link bị khóa xem trước, chưa quét hình'
            : 'Chưa quét hình trước khi gửi';

      const saveRes = await fetch('/api/submit-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'save',
          title: title.trim(),
          category,
          contributor: contributor.trim() || 'Thành viên',
          description: description.trim(),
          videoUrl: finalVideoUrl,
          fileSizeKb,
          duplicateCheckNote: dupSummary,
        }),
      });
      const saved = await saveRes.json();
      if (!saveRes.ok || !saved?.ok) {
        throw new Error(saved?.error || 'Không lưu được phiếu vào kho duyệt.');
      }

      setResultUrl(finalVideoUrl);
      onToast(mode === 'link' ? 'Đã gửi link video về kho duyệt!' : 'Đã gửi file video về kho duyệt!');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Có lỗi khi gửi.');
    } finally {
      setUploading(false);
    }
  };

  const resetAll = () => {
    setLinkUrl('');
    setFile(null);
    setPreviewUrl('');
    setTitle('');
    setDescription('');
    resetScan();
    setResultUrl(null);
    setErrorMsg(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={resetAll}
    >
      <div
        className="w-full max-w-xl bg-[#12141A] text-white border border-white/10 rounded-2xl shadow-2xl p-6 space-y-4 my-auto max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E5A93C]/15 text-[#F5C563] border border-[#E5A93C]/30 flex items-center justify-center">
              <Eye className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold">Gửi Video · AI Nhìn Hình Soi Trùng (0đ)</h2>
              <p className="text-xs text-zinc-400">So bằng hình ảnh thật trong video (CLIP Vision), không quan tâm tên hay mô tả</p>
            </div>
          </div>
          <button
            onClick={resetAll}
            aria-label="Đóng"
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-zinc-300 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {resultUrl ? (
          <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-5 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
            <div className="text-base font-bold text-white">Đã nhận video thành công!</div>
            <p className="text-xs text-zinc-300">
              Video đã qua cổng soi hình CLIP và nằm gọn trong kho quản trị để duyệt đưa lên thư viện.
            </p>
            <div className="flex justify-center gap-2 pt-2">
              <a
                href={resultUrl}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-semibold inline-flex items-center gap-1.5"
              >
                Mở link video <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={resetAll}
                className="px-4 py-2 rounded-lg bg-[#E5A93C] text-black text-xs font-bold cursor-pointer"
              >
                Xong
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4 text-sm">
            {/* Tab chọn nguồn video */}
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#0B0C0F] border border-white/10">
              <button
                type="button"
                onClick={() => {
                  setMode('link');
                  setErrorMsg(null);
                  resetScan();
                }}
                className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                  mode === 'link' ? 'bg-[#E5A93C] text-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Link2 className="w-3.5 h-3.5" />
                <span>Dán link video</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('file');
                  setErrorMsg(null);
                  resetScan();
                }}
                className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                  mode === 'file' ? 'bg-[#E5A93C] text-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Tải file MP4 từ máy</span>
              </button>
            </div>

            {mode === 'link' ? (
              <div className="space-y-2">
                <label className="block text-xs text-zinc-400">
                  Link video (YouTube Shorts, TikTok, Facebook Reels, X, Instagram...) *
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={linkUrl}
                    onChange={(e) => {
                      setLinkUrl(e.target.value);
                      resetScan();
                    }}
                    placeholder="https://www.tiktok.com/... hoặc https://youtube.com/shorts/..."
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#0B0C0F] border border-white/15 text-white text-xs focus:outline-none focus:border-[#E5A93C]"
                  />
                  <button
                    type="button"
                    onClick={handleScanLink}
                    disabled={!isValidLink || scanning}
                    className="px-3.5 py-2 rounded-xl bg-white text-black hover:bg-zinc-200 disabled:opacity-40 text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    {scanning ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>Soi trùng</span>
                  </button>
                </div>
              </div>
            ) : (
              <label className="block rounded-xl border-2 border-dashed border-white/15 hover:border-[#E5A93C]/60 bg-[#0B0C0F] p-4 text-center cursor-pointer transition">
                <input
                  type="file"
                  accept="video/mp4,video/webm,video/quicktime"
                  className="hidden"
                  onChange={(e) => void handleFileChange(e.target.files?.[0] || null)}
                />
                {previewUrl ? (
                  <div className="space-y-2">
                    <video src={previewUrl} controls muted className="w-full max-h-40 rounded-lg bg-black mx-auto" />
                    <div className="text-xs text-zinc-400 font-mono">
                      {file?.name} · {file ? (file.size / 1024 / 1024).toFixed(2) : 0} MB (bấm để đổi file)
                    </div>
                  </div>
                ) : (
                  <div className="py-4 space-y-1.5">
                    <Film className="w-7 h-7 text-[#F5C563] mx-auto" />
                    <div className="text-xs font-bold text-white">Chọn video mẫu (MP4 / MOV / WebM) — tự cắt 3 khung hình soi ngay</div>
                    <div className="text-[11px] text-zinc-400">Nên cắt gọn 5–15 giây · tối đa {MAX_MB} MB</div>
                  </div>
                )}
              </label>
            )}

            {/* KẾT QUẢ AI THỊ GIÁC CLIP (NHÌN HÌNH THẬT, BỎ QUA CHỮ!) */}
            {scanning && (
              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 flex items-center gap-2.5 text-xs text-zinc-200">
                <Loader2 className="w-4 h-4 text-[#F5C563] animate-spin shrink-0" />
                <span>{scanStatus || 'Đang phân tích hình ảnh video...'}</span>
              </div>
            )}

            {!scanning && hasScanned && (
              <div
                className={`rounded-xl border p-3.5 space-y-3 ${
                  hasHighDuplicate
                    ? 'bg-amber-500/10 border-amber-500/30'
                    : scanBlockedMsg
                      ? 'bg-white/[0.04] border-white/15'
                      : 'bg-emerald-500/10 border-emerald-500/30'
                }`}
              >
                {scanFrames.length > 0 && (
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-zinc-400 shrink-0">Khung hình AI vừa nhìn:</span>
                    <div className="flex gap-1.5 overflow-x-auto">
                      {scanFrames.map((src, i) => (
                        <img
                          key={i}
                          src={src}
                          alt={`Frame ${i + 1}`}
                          className="h-10 w-16 object-cover rounded border border-white/15 shrink-0"
                        />
                      ))}
                    </div>
                  </div>
                )}

                {scanBlockedMsg ? (
                  <div className="text-xs text-zinc-300">{scanBlockedMsg}</div>
                ) : (
                  <>
                    <div className="flex items-center gap-2 text-xs font-bold">
                      {hasHighDuplicate ? (
                        <>
                          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                          <span className="text-amber-300">
                            AI thị giác phát hiện hình ảnh rất giống mẫu đã có ({matchedCards[0].match.scorePct}%):
                          </span>
                        </>
                      ) : (
                        <>
                          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span className="text-emerald-300">
                            Phong cách mới! Hình ảnh khác biệt rõ so với kho (mẫu gần nhất chỉ {matchedCards[0]?.match.scorePct ?? 0}%):
                          </span>
                        </>
                      )}
                    </div>

                    {matchedCards.length > 0 && (
                      <div className="grid sm:grid-cols-3 gap-2">
                        {matchedCards.map(({ style, match }) => (
                          <button
                            key={style.id}
                            type="button"
                            onClick={() => {
                              onClose();
                              onOpenExisting(style.id);
                            }}
                            className="text-left p-2.5 rounded-lg bg-black/45 hover:bg-black/75 border border-white/10 transition cursor-pointer flex flex-col gap-1"
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span
                                className={`text-[11px] font-mono font-bold px-1.5 py-0.5 rounded ${
                                  match.scorePct >= DUP_THRESHOLD
                                    ? 'bg-amber-500/20 text-amber-300'
                                    : 'bg-white/10 text-zinc-300'
                                }`}
                              >
                                {match.scorePct}% giống
                              </span>
                            </div>
                            <div className="text-xs font-bold text-white line-clamp-2">{style.nameVi}</div>
                            <div className="text-[10px] font-mono text-[#F5C563] truncate">{style.tag}</div>
                          </button>
                        ))}
                      </div>
                    )}

                    {hasHighDuplicate && (
                      <label className="flex items-center gap-2 text-xs text-zinc-200 cursor-pointer pt-1">
                        <input
                          type="checkbox"
                          checked={checkedDup}
                          onChange={(e) => setCheckedDup(e.target.checked)}
                          className="accent-[#E5A93C]"
                        />
                        <span>Tôi đã xem qua — video của tôi vẫn là phong cách khác, tiếp tục gửi về kho duyệt</span>
                      </label>
                    )}
                  </>
                )}
              </div>
            )}

            {/* Thông tin phiếu gửi (không ảnh hưởng đến kết quả soi hình CLIP!) */}
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Tên gọi bạn muốn đặt *</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="VD: Quay đời thường, ASMR..."
                  className="w-full px-3 py-2 rounded-xl bg-[#0B0C0F] border border-white/15 text-white text-xs focus:outline-none focus:border-[#E5A93C]"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Loại</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as StyleCategory)}
                  className="w-full px-3 py-2 rounded-xl bg-[#0B0C0F] border border-white/15 text-white text-xs focus:outline-none focus:border-[#E5A93C]"
                >
                  <option value="video">Video quay hoặc AI tạo</option>
                  <option value="explainer">Video đồ họa, 3D</option>
                  <option value="artmotion">Tranh vẽ chuyển động</option>
                  <option value="stickman">Người que</option>
                  <option value="image">Ảnh</option>
                  <option value="custom">Khác</option>
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Ghi chú thêm (tùy chọn)</label>
                <input
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Ghi chú nguồn hoặc công cụ tạo..."
                  className="w-full px-3 py-2 rounded-xl bg-[#0B0C0F] border border-white/15 text-white text-xs focus:outline-none focus:border-[#E5A93C]"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Tên người gửi (tùy chọn)</label>
                <input
                  value={contributor}
                  onChange={(e) => setContributor(e.target.value)}
                  placeholder="VD: Hoàng Nam"
                  className="w-full px-3 py-2 rounded-xl bg-[#0B0C0F] border border-white/15 text-white text-xs focus:outline-none focus:border-[#E5A93C]"
                />
              </div>
            </div>

            {errorMsg && (
              <div className="rounded-xl bg-rose-500/15 border border-rose-500/30 px-3.5 py-2.5 text-xs text-rose-300">
                {errorMsg}
              </div>
            )}

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={resetAll}
                className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 text-xs font-semibold cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!canSubmit}
                className="px-4 py-2 rounded-xl bg-[#E5A93C] hover:bg-[#F0B84B] disabled:opacity-40 text-black text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                {mode === 'link' ? <Link2 className="w-3.5 h-3.5" /> : <Upload className="w-3.5 h-3.5" />}
                {uploading
                  ? 'Đang gửi về kho...'
                  : mode === 'link'
                    ? 'Gửi link về kho duyệt'
                    : 'Gửi video về kho duyệt'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
