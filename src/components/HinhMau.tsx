import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { ExternalLink, LoaderCircle, Play, RotateCw } from 'lucide-react';
import type { StyleItem } from '../data/styles';
import { TI_LE } from '../data/ti-le-hinh';

interface Props {
  style: StyleItem;
  tall: boolean;
  playing: boolean;
  muted: boolean;
  /** Lớp chiều cao của khung khi so sánh: hiện trọn hình trong khung này thay cho 16:10. */
  khung?: string;
  /** Khung thẻ đã đúng tỉ lệ hình (xem ti-le-hinh.ts): hình lấp đầy khung, không cần nền mờ. */
  vuaKhung?: boolean;
  /** Trong Phòng chiếu: lấp đầy khung bao ngoài, không nền, không nhãn; `phu` là phủ kín, `tai` là được tải clip. */
  phong?: { phu: boolean; tai: boolean };
}

/** Phòng chiếu đang che kín trang: mọi clip trên lưới thẻ dừng lại. */
export const DungLuoi = createContext(false);

type TrangThai = 'cho' | 'xong' | 'loi';

/** Thẻ đang ở gần hoặc trong màn hình. Khung chi tiết luôn coi là đang xem. */
function useViTri(luonXem: boolean) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [gan, setGan] = useState(luonXem);
  const [trong, setTrong] = useState(luonXem);
  useEffect(() => {
    const el = ref.current;
    if (luonXem || !el) return;
    // Nán lại một chút mới tính là gần, để cuộn lướt qua không kéo theo cả loạt clip
    let hen = 0;
    const oGan = new IntersectionObserver(
      ([e]) => {
        clearTimeout(hen);
        if (e.isIntersecting) hen = window.setTimeout(() => setGan(true), 200);
        else setGan(false);
      },
      { rootMargin: '300px 0px' },
    );
    const oTrong = new IntersectionObserver(([e]) => setTrong(e.isIntersecting));
    oGan.observe(el);
    oTrong.observe(el);
    return () => {
      clearTimeout(hen);
      oGan.disconnect();
      oTrong.disconnect();
    };
  }, [luonXem]);
  return { ref, gan, trong };
}

/** Ảnh bìa nhẹ hiện trước, clip hoặc ảnh lớn chồng lên khi đã tải; luôn có dòng trạng thái khi chưa có hình. */
export function HinhMau({ style, tall, playing, muted, khung: khungSo, vuaKhung = false, phong }: Props) {
  const { ref, gan, trong } = useViTri(tall || Boolean(phong));
  const dungLuoi = useContext(DungLuoi);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const biaRef = useRef<HTMLImageElement | null>(null);
  const clipUrl = ((tall || phong) && style.clipDayDu) || style.demoVideoUrl || '';
  const biaUrl = style.biaUrl || style.previewUrl;
  const anhLon = (tall || phong) && !clipUrl && style.previewUrl !== biaUrl ? style.previewUrl : '';

  const [bia, setBia] = useState<TrangThai>('cho');
  const [chinh, setChinh] = useState<TrangThai>('cho');
  const [lan, setLan] = useState(0);
  const [ratio, setRatio] = useState<number | null>(TI_LE.get(style.id) ?? null);
  const [giay, setGiay] = useState(0);

  // Bìa đã có sẵn trong bộ nhớ (vừa xem trên thẻ): hiện ngay từ khung hình đầu, không nháy dòng chờ
  useLayoutEffect(() => {
    if (biaRef.current?.complete && biaRef.current.naturalWidth) setBia('xong');
  }, []);

  // Bìa xong (hoặc hỏng) mới tải clip, để mọi thẻ có hình trước. Rời xa thì gỡ clip cho nhẹ máy và mạng.
  const taiClip = Boolean(clipUrl) && gan && (!phong || phong.tai) && (!biaUrl || bia !== 'cho');
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !taiClip) return;
    v.src = clipUrl;
    return () => {
      v.removeAttribute('src');
      v.load();
      setChinh((c) => (c === 'xong' ? 'cho' : c));
    };
  }, [taiClip, clipUrl, lan]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v || !taiClip) return;
    v.muted = muted;
    if (playing && trong && !dungLuoi) {
      v.play().catch((e: DOMException) => {
        // Trình duyệt không cho tự phát có tiếng: phát không tiếng, còn hơn đứng hình
        if (e.name !== 'NotAllowedError' || v.muted) return;
        v.muted = true;
        v.play().catch(() => {});
      });
    } else v.pause();
  }, [taiClip, playing, muted, trong, lan, dungLuoi]);

  const thuLai = (e: MouseEvent) => {
    e.stopPropagation();
    if (bia === 'loi') setBia('cho');
    if (chinh === 'loi') setChinh('cho');
    setLan((n) => n + 1);
  };

  const coHinh = bia === 'xong' || chinh === 'xong';
  const coLoi = bia === 'loi' || chinh === 'loi';
  // Còn đang chờ một nguồn khác thì chưa báo lỗi cả khung
  const trangThai: TrangThai = coHinh ? 'xong' : coLoi && (chinh === 'loi' || !clipUrl) ? 'loi' : 'cho';
  const linkGoc = style.sourceUrl || clipUrl || style.previewUrl;

  // Chi tiết: khung ôm sát hình. Màn hẹp: dọc cao 56vh, ngang tối đa 50vh. Màn rộng: đầy cột (index.css)
  const tiLe = ratio ?? 16 / 9;
  const khung = tall ? ({ aspectRatio: tiLe, '--rong': `calc(${tiLe < 1 ? 56 : 50}vh * ${tiLe})` } as CSSProperties) : undefined;
  // Hình dọc trên thẻ ngang: hiện trọn khung trên nền bìa làm mờ để không cắt mất đầu người
  const docTrenThe = !tall && !phong && !vuaKhung && Boolean(biaUrl) && (Boolean(khungSo) || (ratio !== null && ratio < 0.8));
  const fit = phong ? (phong.phu ? 'object-cover' : 'object-contain') : !vuaKhung && (tall || khungSo || docTrenThe) ? 'object-contain' : 'object-cover';
  const lop = `hinh-vao absolute inset-0 w-full h-full ${fit}`;
  const motion =
    tall || phong || clipUrl
      ? ''
      : style.category === 'video'
        ? { handheld: 'anim-handheld', stopmotion: 'anim-stopmotion', kenburns: 'anim-kenburns', lightsweep: 'anim-kenburns' }[style.motionType ?? 'kenburns']
        : 'group-hover:scale-[1.03]';

  const nutNho = `inline-flex items-center gap-1.5 rounded-lg bg-white/15 hover:bg-white/25 font-semibold text-white whitespace-nowrap ${trangThai === 'loi' ? 'px-3 py-1.5' : 'px-2 py-1'}`;
  const hanhDong = (
    <>
      <button type="button" onClick={thuLai} className={`${nutNho} cursor-pointer`}>
        <RotateCw className="w-3.5 h-3.5" /> Thử lại
      </button>
      {linkGoc && (
        <a href={linkGoc} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className={nutNho}>
          Xem ở nguồn gốc <ExternalLink className="w-3.5 h-3.5" />
        </a>
      )}
    </>
  );

  return (
    <div ref={ref} data-hinh={trangThai} className={`relative w-full ${phong ? 'h-full' : `${khungSo ?? (tall ? 'hinh-lon' : 'aspect-[16/10]')} bg-neutral-900`} overflow-hidden ${playing ? '' : 'anim-paused'}`} style={khung}>
      {docTrenThe && bia === 'xong' && <img src={biaUrl} alt="" aria-hidden className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-60" />}
      {biaUrl && (
        <img
          key={`bia-${lan}`}
          data-bia
          ref={biaRef}
          src={biaUrl}
          alt={style.nameVi}
          loading={tall || phong ? 'eager' : 'lazy'}
          onLoad={(e) => {
            setBia('xong');
            const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
            setRatio((r) => r ?? (w / h || null));
          }}
          onError={() => setBia('loi')}
          // Trình duyệt tự vẽ biểu tượng ảnh vỡ và chữ alt: chỉ cho thấy khi ảnh đã tải xong
          className={`${lop} ${motion} ${bia === 'xong' ? '' : 'opacity-0'}`}
        />
      )}
      {anhLon && (
        <img key={`lon-${lan}`} data-chinh src={anhLon} alt={style.nameVi} onLoad={() => setChinh('xong')} onError={() => setChinh('loi')} className={`${lop} ${chinh === 'xong' ? '' : 'opacity-0'}`} />
      )}
      {clipUrl && (
        <video
          ref={videoRef}
          data-chinh
          loop
          muted={muted}
          playsInline
          preload="auto"
          onLoadedData={() => setChinh('xong')}
          onError={() => setChinh('loi')}
          onLoadedMetadata={(e) => {
            setRatio(e.currentTarget.videoWidth / e.currentTarget.videoHeight || null);
            setGiay(e.currentTarget.duration);
          }}
          className={`${lop} ${chinh === 'xong' ? '' : 'opacity-0'}`}
        />
      )}

      {style.category === 'video' && style.motionType === 'lightsweep' && !clipUrl && coHinh && !phong && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="w-1/3 h-full bg-gradient-to-r from-transparent via-white/25 to-transparent anim-lightsweep" />
        </div>
      )}

      {trangThai === 'cho' && (
        <div role="status" className={`absolute inset-0 flex items-center justify-center gap-2 ${phong ? '' : 'bg-neutral-900'} text-xs font-medium text-white/80 pointer-events-none`}>
          <LoaderCircle className="w-4 h-4 animate-spin" /> Đang tải demo
        </div>
      )}
      {trangThai === 'loi' && (
        <div role="status" className={`absolute inset-0 flex flex-col items-center justify-center gap-2.5 ${phong ? '' : 'bg-neutral-900'} text-xs text-white/85`}>
          <span className="font-medium">Không tải được demo</span>
          <span className="flex flex-wrap justify-center gap-2 px-3">{hanhDong}</span>
        </div>
      )}
      {/* Còn bìa mà clip hoặc ảnh lớn hỏng: báo gọn, không che hình */}
      {trangThai === 'xong' && chinh === 'loi' && (
        <div role="status" className={`absolute z-10 ${tall || phong ? 'top-14' : 'bottom-2'} inset-x-2 mx-auto w-fit max-w-[calc(100%-1rem)] flex flex-wrap items-center justify-center gap-1.5 p-1 pl-2.5 rounded-xl bg-black/80 text-[11px] text-white`}>
          Không tải được {clipUrl ? 'clip' : 'ảnh lớn'} {hanhDong}
        </div>
      )}

      {coHinh && !phong && (clipUrl || style.isAnimatedDemo) && (
        <div className={tall ? 'absolute top-3 right-3' : 'absolute top-3 left-3'}>
          <span data-nhan className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full bg-black/65 text-white backdrop-blur-md">
            {clipUrl && chinh === 'xong' ? (
              <>
                <span className={`w-1.5 h-1.5 rounded-full ${playing ? 'bg-red-500 animate-pulse' : 'bg-zinc-400'}`} />
                {/* Chỉ ghi số giây khi clip thật sự ngắn */}
                {giay <= 6 ? `Clip ${Math.round(giay)} giây` : 'Clip'}
              </>
            ) : (
              <>
                <Play className="w-2.5 h-2.5 fill-current" /> Clip
              </>
            )}
          </span>
        </div>
      )}
    </div>
  );
}
