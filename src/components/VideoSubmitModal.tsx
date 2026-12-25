import { useMemo, useState } from 'react';
import { X, Upload, ShieldCheck, AlertTriangle, CheckCircle2, Film, ExternalLink } from 'lucide-react';
import type { StyleCategory, StyleItem } from '../data/styles';
import { timKiem } from '../utils/search';

interface Props {
  open: boolean;
  onClose: () => void;
  allStyles: StyleItem[];
  onOpenExisting: (id: string) => void;
  onToast: (msg: string) => void;
}

const MAX_MB = 15;

export function VideoSubmitModal({ open, onClose, allStyles, onOpenExisting, onToast }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<StyleCategory>('video');
  const [contributor, setContributor] = useState('');
  const [description, setDescription] = useState('');
  const [checkedDup, setCheckedDup] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Cổng kiểm tra trùng lặp 0 đồng: đối chiếu tên + mô tả với toàn bộ 248+ mẫu trong kho
  const similarStyles = useMemo(() => {
    const q = `${title} ${description}`.trim();
    if (q.length < 2) return [];
    const hits = timKiem(allStyles, q);
    return hits.slice(0, 4);
  }, [allStyles, title, description]);

  if (!open) return null;

  const handleFileChange = (f: File | null) => {
    setErrorMsg(null);
    setResultUrl(null);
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
      setErrorMsg(`Video nặng hơn ${MAX_MB} MB. Hãy cắt ngắn khoảng 5–15 giây trước khi gửi.`);
      return;
    }
    setFile(f);
    setPreviewUrl(URL.createObjectURL(f));
  };

  const handleUpload = async () => {
    if (!file || !title.trim()) return;
    setUploading(true);
    setErrorMsg(null);
    try {
      // 1. Xin địa chỉ tải trực tiếp lên Supabase Storage (không nghẽn Vercel 4.5MB body limit!)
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
        setErrorMsg(
          prep?.error ||
            'Kho nhận video chưa được kết nối Supabase trên Vercel. Hãy báo quản trị viên gắn SUPABASE_URL & SUPABASE_ANON_KEY.',
        );
        setUploading(false);
        return;
      }

      // 2. Đẩy file video thẳng lên Supabase Storage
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

      // 3. Lưu thông tin phiếu vào bảng style_submissions để Boss xem & tải về
      const saveRes = await fetch('/api/submit-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'save',
          title: title.trim(),
          category,
          contributor: contributor.trim() || 'Thành viên',
          description: description.trim(),
          videoUrl: prep.publicUrl,
          fileSizeKb: Math.round(file.size / 1024),
          duplicateCheckNote:
            similarStyles.length > 0
              ? `Có ${similarStyles.length} mẫu gần giống: ${similarStyles.map((s) => s.tag).join(', ')} (người gửi xác nhận khác)`
              : 'Không phát hiện trùng tên/mô tả trong kho',
        }),
      });
      const saved = await saveRes.json();
      if (!saveRes.ok || !saved?.ok) {
        throw new Error(saved?.error || 'Không lưu được thông tin video vào hàng chờ.');
      }

      setResultUrl(prep.publicUrl);
      onToast('Đã gửi video qua cổng trùng và chuyển thẳng về kho quản trị!');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Có lỗi khi gửi video.');
    } finally {
      setUploading(false);
    }
  };

  const resetAll = () => {
    setFile(null);
    setPreviewUrl('');
    setTitle('');
    setDescription('');
    setCheckedDup(false);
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
              <Upload className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold">Gửi Video Phong Cách Mới</h2>
              <p className="text-xs text-zinc-400">Tự kiểm tra trùng lặp → chuyển thẳng video về kho duyệt (tối đa {MAX_MB}MB)</p>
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
              Video của bạn đã qua cổng lọc trùng và được lưu thẳng vào kho quản trị để duyệt đưa lên thư viện.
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
            {/* 1. Chọn file video */}
            <label className="block rounded-xl border-2 border-dashed border-white/15 hover:border-[#E5A93C]/60 bg-[#0B0C0F] p-4 text-center cursor-pointer transition">
              <input
                type="file"
                accept="video/mp4,video/webm,video/quicktime"
                className="hidden"
                onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
              />
              {previewUrl ? (
                <div className="space-y-2">
                  <video src={previewUrl} controls muted className="w-full max-h-44 rounded-lg bg-black mx-auto" />
                  <div className="text-xs text-zinc-400 font-mono">
                    {file?.name} · {file ? (file.size / 1024 / 1024).toFixed(2) : 0} MB (bấm để đổi file)
                  </div>
                </div>
              ) : (
                <div className="py-4 space-y-1.5">
                  <Film className="w-7 h-7 text-[#F5C563] mx-auto" />
                  <div className="text-xs font-bold text-white">Bấm để chọn video mẫu (MP4 / MOV / WebM)</div>
                  <div className="text-[11px] text-zinc-400">Nên cắt gọn 5–15 giây · tối đa {MAX_MB} MB</div>
                </div>
              )}
            </label>

            {/* 2. Thông tin để Cổng Trùng đối chiếu */}
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Tên / kiểu phong cách *</label>
                <input
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    setCheckedDup(false);
                  }}
                  placeholder="VD: ASMR cắt xà phòng, Claymation..."
                  className="w-full px-3 py-2 rounded-xl bg-[#0B0C0F] border border-white/15 text-white text-xs focus:outline-none focus:border-[#E5A93C]"
                />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Nhóm</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as StyleCategory)}
                  className="w-full px-3 py-2 rounded-xl bg-[#0B0C0F] border border-white/15 text-white text-xs focus:outline-none focus:border-[#E5A93C]"
                >
                  <option value="video">Video AI</option>
                  <option value="explainer">Explainer 3D &amp; Motion</option>
                  <option value="artmotion">Art Motion</option>
                  <option value="stickman">Stickman</option>
                  <option value="custom">Tự sáng tạo</option>
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-zinc-400 mb-1">Mô tả ngắn / từ khóa đặc trưng</label>
                <input
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    setCheckedDup(false);
                  }}
                  placeholder="VD: quay cầm tay UGC, ánh sáng tự nhiên..."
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

            {/* 3. CỔNG KIỂM TRA TRÙNG LẶP (0 ĐỒNG TOKEN) */}
            {title.trim().length >= 2 && (
              <div
                className={`rounded-xl border p-3.5 space-y-2.5 ${
                  similarStyles.length > 0
                    ? 'bg-amber-500/10 border-amber-500/30'
                    : 'bg-emerald-500/10 border-emerald-500/30'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-bold">
                  {similarStyles.length > 0 ? (
                    <>
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                      <span className="text-amber-300">
                        Cổng kiểm trùng: Kho đã có {similarStyles.length} mẫu gần giống — xem thử có trùng không nhé:
                      </span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="text-emerald-300">
                        Cổng kiểm trùng: Chưa thấy mẫu nào trùng trong {allStyles.length} phong cách — sẵn sàng gửi!
                      </span>
                    </>
                  )}
                </div>

                {similarStyles.length > 0 && (
                  <>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {similarStyles.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => {
                            onClose();
                            onOpenExisting(s.id);
                          }}
                          className="text-left p-2.5 rounded-lg bg-black/40 hover:bg-black/70 border border-white/10 transition cursor-pointer"
                        >
                          <div className="text-xs font-bold text-white truncate">{s.nameVi}</div>
                          <div className="text-[11px] font-mono text-[#F5C563] truncate">{s.tag}</div>
                        </button>
                      ))}
                    </div>
                    <label className="flex items-center gap-2 text-xs text-zinc-200 cursor-pointer pt-1">
                      <input
                        type="checkbox"
                        checked={checkedDup}
                        onChange={(e) => setCheckedDup(e.target.checked)}
                        className="accent-[#E5A93C]"
                      />
                      <span>Tôi đã xem qua — video của tôi là phong cách KHÁC, không trùng các mẫu trên</span>
                    </label>
                  </>
                )}
              </div>
            )}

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
                onClick={handleUpload}
                disabled={uploading || !file || !title.trim() || (similarStyles.length > 0 && !checkedDup)}
                className="px-4 py-2 rounded-xl bg-[#E5A93C] hover:bg-[#F0B84B] disabled:opacity-40 text-black text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                {uploading ? 'Đang đẩy video về kho...' : 'Gửi video về kho duyệt'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
