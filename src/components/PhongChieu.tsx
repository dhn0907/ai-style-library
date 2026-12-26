import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react';
import { Bot, Check, ChevronDown, ChevronUp, Heart, Info, Pause, Play, RotateCcw, Volume2, VolumeX, X } from 'lucide-react';
import type { StyleItem } from '../data/styles';
import { TI_LE } from '../data/ti-le-hinh';
import { itChuyenDong, moPhong } from '../utils/chuyenDong';
import { mauNen } from '../utils/mauNen';
import { docMang, ghi } from '../utils/storage';
import { StylePreview } from './StylePreview';

export interface PhongChieuProps {
  /** Danh sách đang xem lúc mở, giữ nguyên trong suốt lượt xem. */
  ds: StyleItem[];
  /** id mẫu bắt đầu; trống thì từ mẫu đầu. */
  batDau: string;
  /** Mở từ link hoặc từ trang chi tiết: hiện luôn, không mờ dần từ lưới thẻ. */
  hienNgay: boolean;
  favs: ReadonlySet<string>;
  copiedId: string | null;
  onTim: (id: string) => void;
  onCopy: (e: MouseEvent, s: StyleItem) => void;
  onChiTiet: (id: string) => void;
  onDoi: (id: string) => void;
  onDong: () => void;
  onVeThuVien: () => void;
  onLoi: () => void;
}

const DA_LUOT = 'ai-style-library-phong-chieu-v1';
/** Bật tiếng một lần thì giữ cho các mẫu sau, kể cả khi ra chi tiết rồi quay lại. */
let nhoTieng = false;

const LOP_CHUYEN = 'transition-transform duration-[340ms] ease-[cubic-bezier(0.22,1,0.36,1)]';
const NUT_TRON = 'w-12 h-12 shrink-0 rounded-full bg-white/[0.14] hover:bg-white/25 text-white flex items-center justify-center transition cursor-pointer';
const coMan = () => ({ w: innerWidth, h: innerHeight });
const biaCua = (s?: StyleItem) => (s && (s.biaUrl || (s.customDemo ? '' : s.previewUrl))) || '';

/** Xem mẫu toàn màn hình, lướt dọc từng mẫu. Chỉ dựng mẫu đang xem và hai mẫu kề. */
export default function PhongChieu({ ds, batDau, hienNgay, favs, copiedId, onTim, onCopy, onChiTiet, onDoi, onDong, onVeThuVien }: PhongChieuProps) {
  const [viTri, setViTri] = useState(() => Math.max(0, ds.findIndex((s) => s.id === batDau)));
  const [tieng, setTieng] = useState(nhoTieng);
  const [giam] = useState(itChuyenDong);
  /** Mẫu người xem đã bấm dừng; khi máy đặt giảm chuyển động thì là mẫu đã bấm chạy. */
  const [daBam, setDaBam] = useState<number | null>(null);
  const [taiKe, setTaiKe] = useState(false);
  const [goiY, setGoiY] = useState(() => !docMang(DA_LUOT, (x): x is number => x === 1).length);
  const [man, setMan] = useState(coMan);
  const phongRef = useRef<HTMLDivElement | null>(null);
  const duongRef = useRef<HTMLDivElement | null>(null);

  const may = man.w >= 1024 || (man.w >= 640 && man.w > man.h);
  const mau: StyleItem | undefined = ds[viTri];
  const coClip = (s: StyleItem) => Boolean(s.demoVideoUrl || s.customDemo);
  const dangChay = giam ? daBam === viTri : daBam !== viTri;

  const toi = (i: number) => {
    const moi = Math.max(0, Math.min(ds.length, i));
    if (moi === viTri) return;
    setViTri(moi);
    setDaBam(null);
    if (goiY) {
      setGoiY(false);
      ghi(DA_LUOT, '[1]');
    }
  };
  const batTat = () => mau && coClip(mau) && setDaBam(daBam === viTri ? null : viTri);

  useLayoutEffect(() => {
    const truoc = document.activeElement;
    if (!hienNgay && phongRef.current) moPhong(phongRef.current);
    phongRef.current?.focus({ preventScroll: true });
    return () => {
      if (truoc instanceof HTMLElement && truoc.isConnected) truoc.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const doi = () => setMan(coMan());
    addEventListener('resize', doi);
    return () => removeEventListener('resize', doi);
  }, []);

  useEffect(() => {
    // Nút vừa bấm nằm ở mẫu đã lướt qua: đưa tiêu điểm về khung để phím vẫn chạy
    const o = document.activeElement;
    if (!phongRef.current?.contains(o) || o?.closest('[inert]')) phongRef.current?.focus({ preventScroll: true });
    // Bìa của hai mẫu xa hơn tải trước, lướt nhanh vẫn có hình ngay
    for (const s of [ds[viTri + 2], ds[viTri + 3]]) if (biaCua(s)) new Image().src = biaCua(s);
    setTaiKe(false);
    // Dừng lại một chút mới tải clip kế tiếp và ghi địa chỉ: lướt nhanh không kéo theo cả loạt clip
    const hen = [setTimeout(() => mau && onDoi(mau.id), 200), setTimeout(() => setTaiKe(true), 800)];
    return () => hen.forEach(clearTimeout);
  }, [viTri]);

  // Các bộ nghe gắn một lần, luôn gọi bản mới nhất của hai hàm này
  const moiNhat = useRef({ toi, batTat, viTri });
  moiNhat.current = { toi, batTat, viTri };

  useEffect(() => {
    let lucPhim = 0;
    const phim = (e: globalThis.KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const m = moiNhat.current;
      const buoc = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[e.key];
      if (buoc) {
        e.preventDefault();
        if (e.repeat && e.timeStamp - lucPhim < 220) return;
        lucPhim = e.timeStamp;
        m.toi(m.viTri + buoc);
      } else if (e.key === 'Home') {
        e.preventDefault();
        m.toi(0);
      } else if (e.key === ' ' && !document.activeElement?.closest('button,a')) {
        e.preventDefault();
        if (!e.repeat) m.batTat();
      }
    };

    // Một lần lăn hay một cái vuốt bàn di là một mẫu. Đuôi quán tính của bàn di nhỏ dần nên không tính là lần mới.
    let lucDoi = 0;
    let lucCuoi = 0;
    let truoc = 0;
    let don = 0;
    const lan = (e: WheelEvent) => {
      if (e.ctrlKey) return;
      e.preventDefault();
      const d = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
      const manh = Math.abs(d);
      const t = e.timeStamp;
      const nghiRoi = t - lucCuoi > 160;
      const manhLen = manh >= 30 && manh > truoc * 1.35;
      const lanNac = manh === truoc && manh >= 100 && manh % 20 === 0;
      lucCuoi = t;
      truoc = manh;
      if (nghiRoi) don = 0;
      if (lucDoi && !nghiRoi && (t - lucDoi < 450 || !(manhLen || lanNac))) return;
      if (lucDoi && nghiRoi) lucDoi = 0;
      don += d;
      if (Math.abs(don) < 24) return;
      const m = moiNhat.current;
      m.toi(m.viTri + Math.sign(don));
      don = 0;
      lucDoi = t;
    };

    addEventListener('keydown', phim);
    const el = phongRef.current;
    el?.addEventListener('wheel', lan, { passive: false });
    return () => {
      removeEventListener('keydown', phim);
      el?.removeEventListener('wheel', lan);
    };
  }, []);

  // Ngón tay kéo thì cả đường chiếu đi theo, thả ra thì dính vào mẫu gần nhất
  const keo = useRef<{ x: number; y: number; t: number; dang: boolean } | null>(null);
  const vuaKeo = useRef(false);
  const xuong = (e: PointerEvent) => {
    vuaKeo.current = false;
    if (e.pointerType !== 'mouse' && e.isPrimary) keo.current = { x: e.clientX, y: e.clientY, t: e.timeStamp, dang: false };
  };
  const di = (e: PointerEvent) => {
    const k = keo.current;
    const el = duongRef.current;
    if (!k || !el || !e.isPrimary) return;
    const dy = e.clientY - k.y;
    if (!k.dang) {
      if (Math.abs(dy) < 8 || Math.abs(dy) < Math.abs(e.clientX - k.x)) return;
      k.dang = true;
      phongRef.current?.setPointerCapture(e.pointerId);
      el.style.transition = 'none';
    }
    const hetDuong = (viTri === 0 && dy > 0) || (viTri === ds.length && dy < 0);
    el.style.transform = `translate3d(0,${hetDuong ? dy / 4 : dy}px,0)`;
  };
  const tha = (e: PointerEvent) => {
    const k = keo.current;
    if (!k || !e.isPrimary) return;
    keo.current = null;
    if (!k.dang) return;
    vuaKeo.current = true;
    if (duongRef.current) duongRef.current.style.transition = duongRef.current.style.transform = '';
    const dy = e.clientY - k.y;
    const nhanh = Math.abs(dy) / Math.max(1, e.timeStamp - k.t) > 0.35 && Math.abs(dy) > 24;
    if (e.type === 'pointerup' && (nhanh || Math.abs(dy) > man.h * 0.18)) toi(viTri - Math.sign(dy));
  };

  const giuTieuDiem = (e: KeyboardEvent) => {
    if (e.key !== 'Tab' || !phongRef.current) return;
    const nut = [...phongRef.current.querySelectorAll<HTMLElement>('button,a[href]')].filter((n) => !n.closest('[inert]') && n.offsetWidth);
    const o = nut.indexOf(document.activeElement as HTMLElement);
    if (e.shiftKey ? o > 0 : o >= 0 && o < nut.length - 1) return;
    e.preventDefault();
    nut[e.shiftKey ? nut.length - 1 : 0]?.focus();
  };

  const veMau = (s: StyleItem, i: number) => {
    const dang = i === viTri;
    const tiLe = TI_LE.get(s.id) ?? (s.customDemo ? 0.8 : s.aspectRatio.includes('16:9') ? 16 / 9 : 9 / 16);
    // Clip dọc phủ kín màn điện thoại khi chỉ mất một ít hai mép; máy tính bảng thì mất nhiều nên hiện trọn
    const lech = tiLe / (man.w / man.h);
    const phu = !may && Boolean(s.demoVideoUrl) && tiLe < 0.7 && Math.min(lech, 1 / lech) > 0.76;
    const thich = favs.has(s.id);
    const daCopy = copiedId === `prompt-${s.id}`;
    const chay = dang && dangChay;
    const coTieng = Boolean(s.demoVideoUrl) && !s.khongTieng;
    return (
      <section
        key={s.id}
        data-phong-mau={s.id}
        aria-hidden={!dang}
        aria-label={s.nameVi}
        {...(dang ? {} : ({ inert: '' } as object))}
        className={`absolute inset-0 overflow-hidden flex ${LOP_CHUYEN} ${may ? 'items-center px-6' : 'flex-col'}`}
        style={{
          transform: `translate3d(0,${(i - viTri) * 100}%,0)`,
          backgroundColor: mauNen(s.id, 0.36),
          // Hình nằm giữa màn; hình ngang rộng thì nhường chỗ cho cột chữ bên phải
          ...(may && { display: 'grid', gridTemplateColumns: 'minmax(0,1fr) auto minmax(292px,1fr)', columnGap: 40 }),
        }}
      >
        <div
          onClick={() => !vuaKeo.current && batTat()}
          className={
            may
              ? 'relative col-start-2 rounded-2xl overflow-hidden'
              : phu
                ? 'absolute inset-0'
                : 'relative flex-1 min-h-0 mt-[calc(env(safe-area-inset-top)+60px)]'
          }
          style={may ? { aspectRatio: tiLe, width: s.customDemo ? 400 : `min(calc((100dvh - 48px) * ${tiLe}), calc(100vw - 420px))` } : undefined}
        >
          <StylePreview style={s} khung="h-full" playing={chay} muted={!tieng} phong={{ phu, tai: dang || (taiKe && i === viTri + 1) }} />
          {dang && coClip(s) && !dangChay && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                batTat();
              }}
              aria-label="Chạy clip"
              className="absolute z-20 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-black/60 text-white flex items-center justify-center cursor-pointer"
            >
              <Play className="w-7 h-7 fill-current translate-x-0.5" />
            </button>
          )}
        </div>

        <div
          className={
            may
              ? 'relative col-start-3 max-w-[340px] text-white'
              : `relative z-10 mt-auto px-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-white pointer-events-none ${phu ? 'pt-20 bg-gradient-to-t from-black/85 via-black/60 to-transparent' : 'pt-4'}`
          }
        >
          <h2 className={`font-editorial tracking-[-0.02em] leading-[1.15] ${may ? 'text-[34px]' : 'text-[25px] line-clamp-2'}`}>{s.nameVi}</h2>
          <p className={`text-white/90 ${may ? 'mt-3 text-[15px] leading-relaxed' : 'mt-1.5 text-[13.5px] leading-snug line-clamp-3'}`}>{s.summaryVi}</p>
          <div className={`pointer-events-auto flex items-center gap-2 ${may ? 'mt-7 flex-wrap' : 'mt-3.5'}`}>
            <button
              onClick={(e) => onCopy(e, s)}
              className={`h-12 rounded-full text-[15px] font-bold flex items-center justify-center gap-2 transition cursor-pointer whitespace-nowrap ${may ? 'w-full mb-1' : 'flex-1 min-w-0'} ${
                daCopy ? 'nut-xong bg-emerald-700 text-white' : 'bg-[#E5A93C] hover:bg-[#F0B84B] text-black'
              }`}
            >
              {daCopy ? <Check className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              {daCopy ? 'Đã copy' : 'Copy cho AI'}
            </button>
            <button onClick={() => onTim(s.id)} aria-pressed={thich} aria-label={thich ? `Bỏ thích ${s.nameVi}` : `Yêu thích ${s.nameVi}`} title={thich ? 'Bỏ thích' : 'Yêu thích'} className={NUT_TRON}>
              <Heart className={`w-5 h-5 ${thich ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>
            {coTieng && (
              <button
                onClick={() => {
                  nhoTieng = !tieng;
                  setTieng(nhoTieng);
                }}
                aria-pressed={tieng}
                aria-label={tieng ? 'Tắt tiếng' : 'Bật tiếng'}
                title={tieng ? 'Tắt tiếng' : 'Bật tiếng'}
                className={NUT_TRON}
              >
                {tieng ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
              </button>
            )}
            {may && coClip(s) && (
              <button onClick={batTat} aria-label={chay ? 'Dừng clip' : 'Chạy tiếp clip'} title="Phím cách" className={NUT_TRON}>
                {chay ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </button>
            )}
            <button
              onClick={() => {
                onDoi(s.id);
                onChiTiet(s.id);
              }}
              aria-label={`Mở chi tiết ${s.nameVi}`}
              title="Mở chi tiết"
              className={NUT_TRON}
            >
              <Info className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    );
  };

  return (
    <div
      ref={phongRef}
      data-phong-chieu
      role="dialog"
      aria-modal="true"
      aria-label="Phòng chiếu"
      tabIndex={-1}
      onKeyDown={giuTieuDiem}
      onPointerDown={xuong}
      onPointerMove={di}
      onPointerUp={tha}
      onPointerCancel={tha}
      // Bấm bằng chuột hay ngón tay xong thì trả tiêu điểm về khung, để phím cách không bấm lại nút vừa bấm
      onClick={(e) => e.detail > 0 && phongRef.current?.focus({ preventScroll: true })}
      className="fixed inset-x-0 top-0 h-dvh z-50 bg-[#09090B] overflow-hidden outline-none select-none [touch-action:pinch-zoom] overscroll-none"
    >
      <div ref={duongRef} className={`absolute inset-0 ${LOP_CHUYEN}`}>
        {[viTri - 1, viTri, viTri + 1].map((i) => ds[i] && veMau(ds[i], i))}
        {viTri >= ds.length - 1 && (
          <section
            data-phong-het
            aria-hidden={viTri < ds.length}
            {...(viTri < ds.length ? ({ inert: '' } as object) : {})}
            className={`absolute inset-0 flex flex-col items-center justify-center gap-6 px-6 text-center text-white bg-[#121214] ${LOP_CHUYEN}`}
            style={{ transform: `translate3d(0,${(ds.length - viTri) * 100}%,0)` }}
          >
            <h2 className="font-editorial text-[30px] sm:text-[40px] tracking-[-0.02em] leading-tight">Bạn đã xem hết {ds.length} mẫu</h2>
            <div className="flex flex-wrap justify-center gap-2.5">
              <button onClick={() => toi(0)} className="h-12 px-6 rounded-full bg-white text-black text-sm font-bold flex items-center gap-2 cursor-pointer">
                <RotateCcw className="w-4 h-4" /> Xem lại từ đầu
              </button>
              <button onClick={onVeThuVien} className="h-12 px-6 rounded-full bg-white/[0.14] hover:bg-white/25 text-sm font-bold transition cursor-pointer">
                Về thư viện
              </button>
            </div>
          </section>
        )}
      </div>

      <div className="pointer-events-none absolute z-30 inset-x-0 top-0 px-4 pt-[calc(env(safe-area-inset-top)+0.75rem)] flex items-center justify-between text-white">
        <button onClick={onDong} aria-label="Đóng Phòng chiếu" title="Đóng (Esc)" className="pointer-events-auto w-11 h-11 rounded-full bg-black/45 hover:bg-black/70 flex items-center justify-center transition cursor-pointer">
          <X className="w-5 h-5" />
        </button>
        {mau && (
          <span data-phong-so className="px-3 py-1.5 rounded-full bg-black/45 text-xs font-medium tabular-nums">
            {viTri + 1} / {ds.length}
          </span>
        )}
      </div>

      {/* Máy tính có nút lên xuống; điện thoại thì ẩn nhưng trình đọc màn hình vẫn bấm được */}
      <div className={may ? 'absolute z-30 right-4 bottom-4 flex flex-col gap-2' : 'sr-only'}>
        <button onClick={() => toi(viTri - 1)} disabled={viTri === 0} aria-label="Mẫu trước" className={`${NUT_TRON} disabled:opacity-35 disabled:cursor-default`}>
          <ChevronUp className="w-5 h-5" />
        </button>
        <button onClick={() => toi(viTri + 1)} disabled={viTri === ds.length} aria-label="Mẫu kế tiếp" className={`${NUT_TRON} disabled:opacity-35 disabled:cursor-default`}>
          <ChevronDown className="w-5 h-5" />
        </button>
      </div>

      {goiY && mau && ds.length > 1 && (
        <p data-goi-y className={`pointer-events-none absolute z-30 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-black/75 text-white text-[13px] font-medium whitespace-nowrap ${may ? 'bottom-10' : 'top-[52%]'}`}>
          {may ? 'Lăn chuột hoặc bấm phím xuống' : 'Vuốt lên để xem mẫu kế tiếp'}
        </p>
      )}
      <p aria-live="polite" className="sr-only">
        {mau ? `Mẫu ${viTri + 1} trên ${ds.length}: ${mau.nameVi}` : `Đã xem hết ${ds.length} mẫu`}
      </p>
    </div>
  );
}
