import { useState } from 'react';
import { Sparkles, Loader2, Download, Wand2, AlertCircle } from 'lucide-react';
import type { StyleItem } from '../data/styles';

interface Props {
  style: StyleItem;
  initialSubject?: string;
  onRecordUse?: (id: string) => void;
}

interface PuterGlobal {
  ai?: {
    txt2img: (
      prompt: string,
      options?: { model?: string; aspect_ratio?: string },
    ) => Promise<HTMLImageElement | { src?: string } | string>;
  };
}

let puterLoadPromise: Promise<PuterGlobal> | null = null;

function loadPuterSdk(): Promise<PuterGlobal> {
  const w = window as unknown as { puter?: PuterGlobal };
  if (w.puter?.ai?.txt2img) return Promise.resolve(w.puter);
  if (puterLoadPromise) return puterLoadPromise;

  puterLoadPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://js.puter.com/v2/';
    script.async = true;
    script.onload = () => {
      const loaded = (window as unknown as { puter?: PuterGlobal }).puter;
      if (loaded?.ai?.txt2img) resolve(loaded);
      else reject(new Error('Không khởi tạo được Puter AI trên trình duyệt này.'));
    };
    script.onerror = () => {
      puterLoadPromise = null;
      reject(new Error('Không tải được thư viện Puter.js (kiểm tra mạng hoặc trình chặn quảng cáo).'));
    };
    document.head.appendChild(script);
  });
  return puterLoadPromise;
}

export function LiveStudioPanel({ style, initialSubject = '', onRecordUse }: Props) {
  const [subject, setSubject] = useState(initialSubject);
  const [ratio, setRatio] = useState<'9:16' | '16:9' | '1:1'>(
    style.aspectRatio.includes('16:9') && !style.aspectRatio.includes('9:16')
      ? '16:9'
      : style.aspectRatio.includes('1:1')
        ? '1:1'
        : '9:16',
  );
  const [modelMode, setModelMode] = useState<'default' | 'flux'>('flux');
  const [loading, setLoading] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleGenerate = async () => {
    const topic = subject.trim() || style.exampleSubject || 'a minimalist modern workspace';
    const fullPrompt = `${topic}. Strictly follow this exact visual style (${style.tenAnh || style.nameEn}): ${style.stylePrompt}`;

    setLoading(true);
    setErrorMsg(null);
    setStatusText('Đang kết nối Puter User-Pays (lần đầu sẽ hiện ô đăng nhập miễn phí 5 giây)...');

    try {
      const puter = await loadPuterSdk();
      setStatusText('AI đang vẽ ảnh thật theo đúng phong cách này (khoảng 5–12 giây)...');
      const opts: { model?: string; aspect_ratio?: string } = { aspect_ratio: ratio };
      if (modelMode === 'flux') opts.model = 'black-forest-labs/FLUX.1-schnell';

      const result = await puter.ai!.txt2img(fullPrompt, opts);
      let src = '';
      if (typeof result === 'string') {
        src = result;
      } else if (result && 'src' in result && typeof result.src === 'string') {
        src = result.src;
      }
      if (!src) throw new Error('AI không trả về dữ liệu ảnh.');

      setImageSrc(src);
      onRecordUse?.(style.id);
    } catch (err) {
      const raw = err instanceof Error ? err.message : String(err || '');
      if (raw.toLowerCase().includes('insufficient') || raw.includes('402')) {
        setErrorMsg('Tài khoản Puter của bạn đã hết hạn mức miễn phí — hãy thử lại sau hoặc chuyển sang nút "Mở thẳng ChatGPT / Claude".');
      } else if (raw.toLowerCase().includes('cancel') || raw.toLowerCase().includes('closed')) {
        setErrorMsg('Bạn đã đóng cửa sổ đăng nhập Puter. Bấm lại nút tạo ảnh để thử lại.');
      } else {
        setErrorMsg(raw || 'Không tạo được ảnh lúc này, bạn vui lòng thử lại sau vài giây.');
      }
    } finally {
      setLoading(false);
      setStatusText('');
    }
  };

  const handleDownload = () => {
    if (!imageSrc) return;
    const a = document.createElement('a');
    a.href = imageSrc;
    a.download = `${style.id}-generated.png`;
    a.click();
  };

  return (
    <div className="space-y-3.5">
      <div className="rounded-xl bg-[#E5A93C]/10 border border-[#E5A93C]/25 px-3.5 py-2.5 text-xs text-[#F5C563] leading-relaxed">
        <strong>Chế độ tạo thật tại chỗ (User-Pays):</strong> Chạy bằng hạn mức miễn phí trên tài khoản Puter của chính người xem (lần đầu bấm sẽ hiện ô đăng nhập nhanh 1 lần). Tạo xong tải thẳng ảnh PNG dùng luôn hoặc ném làm khung hình đầu cho <strong>Google Flow / Grok</strong>!
      </div>

      <div className="space-y-2.5">
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder={`Nhập chủ đề muốn tạo thật... (VD: ${style.exampleSubject})`}
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0C0F] border border-white/15 text-sm text-white placeholder:text-zinc-400 focus:outline-none focus:border-[#E5A93C]"
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {(['9:16', '16:9', '1:1'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRatio(r)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-semibold transition cursor-pointer ${
                  ratio === r ? 'bg-white text-black' : 'bg-white/[0.06] text-zinc-300 hover:bg-white/12'
                }`}
              >
                {r}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setModelMode((m) => (m === 'flux' ? 'default' : 'flux'))}
              className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white/[0.06] hover:bg-white/12 text-zinc-300 transition cursor-pointer"
              title="Đổi giữa FLUX nhanh và mô hình mặc định"
            >
              Mô hình: {modelMode === 'flux' ? 'FLUX Schnell (Nhanh)' : 'Mặc định (Cao cấp)'}
            </button>
          </div>

          <button
            type="button"
            onClick={handleGenerate}
            disabled={loading}
            className="px-4 py-2 rounded-xl bg-[#E5A93C] hover:bg-[#F0B84B] disabled:opacity-50 text-black text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            <span>{loading ? 'Đang vẽ ảnh...' : 'Tạo ảnh thật ngay'}</span>
          </button>
        </div>
      </div>

      {loading && statusText && (
        <div className="rounded-xl bg-[#0B0C0F] border border-white/10 p-4 flex items-center gap-2.5 text-xs text-zinc-300">
          <Loader2 className="w-4 h-4 text-[#F5C563] animate-spin shrink-0" />
          <span>{statusText}</span>
        </div>
      )}

      {errorMsg && (
        <div className="rounded-xl bg-rose-500/15 border border-rose-500/30 p-3.5 flex items-start gap-2 text-xs text-rose-300">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {imageSrc && !loading && (
        <div className="rounded-xl bg-[#0B0C0F] border border-white/15 p-3 space-y-3">
          <img
            src={imageSrc}
            alt={subject || style.nameVi}
            className="w-full max-h-[380px] object-contain rounded-lg bg-black mx-auto"
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5">
              <Wand2 className="w-3.5 h-3.5" /> Đã tạo xong theo phong cách {style.tag}
            </span>
            <button
              type="button"
              onClick={handleDownload}
              className="px-3.5 py-1.5 rounded-lg bg-white text-black hover:bg-zinc-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Tải ảnh PNG về máy
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
