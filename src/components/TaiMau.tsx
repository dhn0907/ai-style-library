import { useState } from 'react';
import { Check, Download, LoaderCircle } from 'lucide-react';
import type { StyleItem } from '../data/styles';
import { chanTai, fileCuaMau, taiVe, type FileMau } from '../utils/taiMau';

const NHAN = { clip: 'Tải clip mẫu', anh: 'Tải ảnh mẫu' };

/** Nút tải clip và ảnh tĩnh để đưa vào Google Flow, Grok. Nguồn chặn tải thì nói rõ và đưa link gốc. */
export function TaiMau({ style }: { style: StyleItem }) {
  const [dang, setDang] = useState<FileMau['loai'] | null>(null);
  const [xong, setXong] = useState<string | null>(null);
  const [hong, setHong] = useState<string | null>(null);
  const ds = fileCuaMau(style);
  const chan = ds.find((f) => chanTai(f.url));

  if (!ds.length) return <p className="text-xs text-zinc-400 self-center">Mẫu này chưa có ảnh hoặc clip để tải.</p>;
  const linkGoc = (url: string) => (
    <a href={url} target="_blank" rel="noreferrer" className="text-[#F5C563] underline">
      Mở file gốc
    </a>
  );
  if (chan) {
    return (
      <p className="text-xs text-zinc-300 self-center" data-chan-tai>
        Không tải thẳng được: nguồn không cho và không ghi giấy phép. {linkGoc(chan.url)}, rồi bấm chuột phải (điện thoại: nhấn giữ) để lưu.
      </p>
    );
  }

  const bam = async (f: FileMau) => {
    setDang(f.loai);
    setHong(null);
    setXong(null);
    try {
      setXong(await taiVe(style, f));
    } catch {
      setHong(f.url);
    }
    setDang(null);
  };

  return (
    <div className="min-w-0">
      <div className="flex flex-wrap gap-2">
        {ds.map((f) => (
          <button
            key={f.loai}
            onClick={() => bam(f)}
            disabled={dang !== null}
            className="flex-1 min-w-[112px] px-2.5 py-2.5 rounded-xl bg-white/[0.07] hover:bg-white/15 border border-white/15 text-white text-xs sm:text-[13px] font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer disabled:opacity-60 whitespace-nowrap"
          >
            {dang === f.loai ? <LoaderCircle className="w-3.5 h-3.5 animate-spin shrink-0" /> : <Download className="w-3.5 h-3.5 shrink-0" />}
            <span>{NHAN[f.loai]}</span>
          </button>
        ))}
      </div>
      <p className="mt-1.5 text-xs text-zinc-400 break-words" role="status">
        {hong ? (
          <>Không tải được từ máy chủ nguồn. {linkGoc(hong)} để lưu tay.</>
        ) : xong ? (
          <>
            <Check className="inline w-3.5 h-3.5 text-emerald-400" /> Đã tải {xong}
          </>
        ) : (
          'Đưa ảnh, clip này vào Google Flow hoặc Grok làm mẫu.'
        )}
      </p>
    </div>
  );
}
