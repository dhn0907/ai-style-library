import { Bot, Check, Columns3, X } from 'lucide-react';
import type { StyleItem } from '../data/styles';
import { StylePreview } from './StylePreview';

export const TOI_DA_SO = 3;

interface ThanhProps {
  chon: StyleItem[];
  isDark: boolean;
  onBo: (id: string) => void;
  onXem: () => void;
  onThoat: () => void;
}

/** Thanh dưới màn hình khi đang chọn mẫu để so sánh. */
export function ThanhSoSanh({ chon, isDark, onBo, onXem, onThoat }: ThanhProps) {
  const du = chon.length >= 2;
  return (
    <div data-thanh-so className="fixed bottom-0 inset-x-0 z-40 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pointer-events-none">
      <div className={`pointer-events-auto mx-auto w-full max-w-xl rounded-2xl border shadow-2xl p-2.5 flex items-center gap-2 ${isDark ? 'bg-[#1A1D25] border-white/15 text-white' : 'bg-white border-black/15 text-[#141413]'}`}>
        <div className="flex gap-1.5 flex-1 min-w-0">
          {chon.length === 0 && <span className="text-xs sm:text-sm px-1.5 py-2.5">Bấm vào 2 hoặc 3 thẻ để so sánh</span>}
          {chon.map((s) => (
            <button
              key={s.id}
              onClick={() => onBo(s.id)}
              aria-label={`Bỏ ${s.nameVi} khỏi so sánh`}
              title={s.nameVi}
              className="relative w-12 sm:w-14 h-10 shrink-0 rounded-lg overflow-hidden bg-neutral-700 text-white text-[9px] leading-tight cursor-pointer"
            >
              {s.biaUrl || s.previewUrl ? <img src={s.biaUrl || s.previewUrl} alt="" className="w-full h-full object-cover" /> : <span className="block p-1 line-clamp-3">{s.nameVi}</span>}
              <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-black/70 flex items-center justify-center">
                <X className="w-3 h-3" />
              </span>
            </button>
          ))}
          {chon.length === 1 && <span className="text-xs self-center px-1">Chọn thêm 1 mẫu nữa</span>}
        </div>
        <button
          onClick={onXem}
          disabled={!du}
          className="px-3.5 py-2.5 rounded-xl bg-[#E5A93C] text-black text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Columns3 className="w-4 h-4" /> Xem<span className="hidden sm:inline -ml-0.5">cạnh nhau</span>
        </button>
        <button onClick={onThoat} aria-label="Thoát so sánh" className="w-9 h-9 shrink-0 rounded-xl flex items-center justify-center hover:bg-black/10 cursor-pointer">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

interface KhungProps {
  mau: StyleItem[];
  copiedId: string | null;
  onCopy: (e: React.MouseEvent, s: StyleItem) => void;
  onChiTiet: (id: string) => void;
  onClose: () => void;
}

/** 2-3 mẫu cạnh nhau: máy tính xếp cột, điện thoại xếp chồng để mỗi demo vẫn đủ lớn. */
export function KhungSoSanh({ mau, copiedId, onCopy, onChiTiet, onClose }: KhungProps) {
  const ba = mau.length === 3;
  const khung = ba ? 'h-[23dvh] sm:h-[50dvh]' : 'h-[33dvh] sm:h-[54dvh]';
  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm sm:p-4 flex items-center justify-center" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="So sánh mẫu"
        data-so-sanh
        className="w-full max-w-6xl h-full sm:h-auto sm:max-h-[94vh] bg-[#12141A] text-white sm:border border-white/10 sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="shrink-0 flex items-center justify-between gap-3 px-4 py-2.5 border-b border-white/10">
          <h2 className="text-sm sm:text-base font-bold">So sánh {mau.length} mẫu</h2>
          <button onClick={onClose} aria-label="Đóng so sánh" className="w-9 h-9 rounded-full bg-white/[0.08] hover:bg-white/15 flex items-center justify-center cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className={`flex-1 overflow-y-auto p-3 sm:p-4 grid gap-3 sm:gap-4 content-start grid-cols-1 ${ba ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
          {mau.map((s) => (
            <section key={s.id} className="min-w-0 rounded-xl overflow-hidden border border-white/10 bg-white/[0.03] flex flex-col">
              <StylePreview style={s} khung={khung} />
              <div className="p-2.5 sm:p-4 flex sm:flex-col items-center sm:items-stretch gap-2.5 flex-1">
                <button onClick={() => onChiTiet(s.id)} title="Xem chi tiết" className="flex-1 min-w-0 text-left cursor-pointer group">
                  <h3 className="text-[13px] sm:text-base font-bold leading-snug line-clamp-2 group-hover:underline">{s.nameVi}</h3>
                  <p className="hidden sm:block text-[13px] text-zinc-400 mt-1.5 leading-relaxed">{s.summaryVi}</p>
                </button>
                <button
                  onClick={(e) => onCopy(e, s)}
                  className={`shrink-0 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${copiedId === `prompt-${s.id}` ? 'nut-xong bg-emerald-700 text-white' : 'bg-[#E5A93C] hover:bg-[#F0B84B] text-black'}`}
                >
                  {copiedId === `prompt-${s.id}` ? <Check className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  {copiedId === `prompt-${s.id}` ? 'Đã copy' : 'Copy cho AI'}
                </button>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
