import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Play, ScanSearch, Sparkles, Upload } from 'lucide-react';
import type { StyleItem } from '../data/styles';
import { itChuyenDong } from '../utils/chuyenDong';
import { MAU_NOI_BAT, biaNoiBat } from '../data/trang-dau';

interface Props {
  allStyles: StyleItem[];
  isDark: boolean;
  /** Đang mở chi tiết hoặc hộp thoại khác: dừng clip và vạch tiến độ. */
  tamDung: boolean;
  onOpenStyle: (id: string, tu?: HTMLElement | null) => void;
  onOpenVisualLens: () => void;
  onOpenVideoSubmit: () => void;
  onOpenConnectAi: () => void;
}

/** Ảnh bìa hiện ngay, clip đè lên khi đã có khung hình đầu (bìa chính là khung hình đó nên không nháy). */
function LopNoiBat({ mau, dang, truoc, dauTien, chay, coClipMau, onBia }: { mau: StyleItem; dang: boolean; truoc: boolean; dauTien: boolean; chay: boolean; coClipMau: boolean; onBia: () => void }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [coBia, setCoBia] = useState(false);
  const [coClip, setCoClip] = useState(false);
  const giuClip = coClipMau && coBia && (dang || truoc);

  useEffect(() => {
    if (!giuClip) setCoClip(false);
  }, [giuClip]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (dang && chay) v.play().catch(() => {});
    else v.pause();
  }, [dang, chay, giuClip]);

  // Mẫu mới hiện dần đè lên mẫu vừa rời đi, nên khung không bao giờ trống. Hình đầu tiên của trang thì hiện ngay.
  const lop = dang ? `z-20 ${coBia || dauTien ? '' : 'opacity-0'} ${dauTien ? '' : 'transition-opacity duration-[420ms] ease-out'}` : truoc ? 'z-10' : 'z-0 opacity-0';
  return (
    <div data-lop={mau.id} aria-hidden={!dang} className={`absolute inset-0 ${lop}`}>
      <img
        src={biaNoiBat(mau.id)}
        alt={mau.nameVi}
        fetchPriority={dang ? 'high' : 'low'}
        onLoad={() => {
          setCoBia(true);
          onBia();
        }}
        className="absolute inset-0 w-full h-full object-cover"
      />
      {giuClip && (
        <video
          ref={videoRef}
          src={mau.demoVideoUrl}
          loop
          muted
          playsInline
          onLoadedData={() => setCoClip(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-200 ${coClip ? '' : 'opacity-0'}`}
        />
      )}
    </div>
  );
}

export function CinematicHero({ allStyles, isDark, tamDung, onOpenStyle, onOpenVisualLens, onOpenVideoSubmit, onOpenConnectAi }: Props) {
  const featured = useMemo(() => {
    const map = new Map(allStyles.map((s) => [s.id, s]));
    return MAU_NOI_BAT.map((id) => map.get(id)).filter((s): s is StyleItem => Boolean(s));
  }, [allStyles]);

  const [{ dang, truoc }, setViTri] = useState({ dang: 0, truoc: -1 });
  // Bìa của mẫu đang xem tải xong mới tải bìa kế tiếp, để không giành mạng với hình đầu tiên
  const [daXem, setDaXem] = useState<ReadonlySet<number>>(() => new Set([0]));
  const chuyen = (i: number) => {
    setViTri((v) => (v.dang === i ? v : { dang: i, truoc: v.dang }));
    setDaXem((ds) => new Set([...ds, i]));
  };

  const khungRef = useRef<HTMLDivElement | null>(null);
  const [giam] = useState(itChuyenDong);
  const [reChuot, setReChuot] = useState(false);
  const [thay, setThay] = useState(true);
  useEffect(() => {
    let trongMan = true;
    const tinh = () => setThay(trongMan && !document.hidden);
    const o = new IntersectionObserver(([e]) => {
      trongMan = e.isIntersecting;
      tinh();
    });
    if (khungRef.current) o.observe(khungRef.current);
    document.addEventListener('visibilitychange', tinh);
    return () => {
      o.disconnect();
      document.removeEventListener('visibilitychange', tinh);
    };
  }, []);
  const chay = thay && !tamDung;

  const current = featured[dang];
  if (!current) return null;

  const chuMo = isDark ? 'text-zinc-400' : 'text-stone-600';
  const nutPhu = `px-2.5 py-2 text-xs font-medium items-center gap-1.5 transition cursor-pointer ${chuMo} ${isDark ? 'hover:text-white' : 'hover:text-black'}`;

  return (
    <section
      data-noi-bat
      className={`relative border-b overflow-hidden ${isDark ? 'bg-[#08080A] border-white/[0.08]' : 'bg-[#F7F5F0] border-black/[0.08]'}`}
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-8 py-4 sm:py-9 lg:py-12">
        {/* Điện thoại: tiêu đề, hình, nút. Máy tính: chữ bên trái, hình bên phải cao suốt hai hàng. */}
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_auto] gap-y-3.5 sm:gap-y-5 lg:gap-x-12">
          <div className="lg:col-span-6 lg:self-end min-w-0 space-y-2 sm:space-y-5">
            <div className="hidden sm:flex items-center gap-3">
              <span className={`text-[11px] font-semibold uppercase tracking-[0.18em] tabular-nums ${chuMo}`}>
                Thư viện phong cách · {allStyles.length} mẫu
              </span>
              <span className={`h-px w-12 ${isDark ? 'bg-white/15' : 'bg-black/15'}`} />
            </div>

            <h1 className="font-editorial text-[27px] sm:text-[42px] xl:text-[50px] font-normal tracking-[-0.025em] leading-[1.08]">
              <span className="block">Chọn đúng phong cách.</span>
              <span className={`block ${chuMo}`}>Để AI dựng tác phẩm.</span>
            </h1>

            <p className={`hidden sm:block text-[14.5px] leading-[1.65] max-w-md ${chuMo}`}>
              Xem mẫu thật, bấm <strong className={isDark ? 'text-zinc-200 font-semibold' : 'text-stone-900 font-semibold'}>Copy cho AI</strong> hoặc thả ảnh, clip đối thủ để soi phong cách tương đồng ngay tại chỗ.
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2 lg:self-center min-w-0">
            <div
              ref={khungRef}
              data-khung-noi-bat
              onPointerEnter={(e) => e.pointerType === 'mouse' && setReChuot(true)}
              onPointerLeave={() => setReChuot(false)}
              onClick={() => onOpenStyle(current.id, khungRef.current)}
              className={`group relative isolate rounded-2xl overflow-hidden aspect-video cursor-pointer ring-1 ${
                isDark ? 'bg-[#0E0E11] ring-white/10 hover:ring-white/25' : 'bg-stone-300 ring-black/10 hover:ring-black/25'
              }`}
            >
              {featured.map(
                (mau, i) => daXem.has(i) && (
                  <LopNoiBat
                    key={mau.id}
                    mau={mau}
                    dang={i === dang}
                    truoc={i === truoc}
                    dauTien={truoc < 0}
                    chay={chay}
                    coClipMau={!giam}
                    onBia={() => i === dang && setDaXem((ds) => new Set([...ds, (i + 1) % featured.length]))}
                  />
                ),
              )}

              <div className="absolute z-30 inset-x-0 bottom-0 p-3.5 sm:p-5 pt-12 sm:pt-16 bg-gradient-to-t from-black/85 via-black/45 to-transparent flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <div className="hidden sm:block text-[11px] text-white/85 mb-0.5 tabular-nums">
                    Mẫu nổi bật {dang + 1}/{featured.length}
                  </div>
                  <div key={current.id} data-ten-noi-bat className="chu-vao font-editorial text-[17px] sm:text-xl font-normal text-white truncate tracking-[-0.01em]">
                    {current.nameVi}
                  </div>
                  {/* Hết vạch thì sang mẫu kế tiếp. Máy đặt giảm chuyển động thì không có vạch và không tự đổi. */}
                  {!giam && (
                    <div className="mt-2 h-[2px] w-32 sm:w-44 rounded-full bg-white/30 overflow-hidden">
                      <div
                        key={current.id}
                        data-vach
                        className="vach-tien-do h-full bg-white"
                        style={{ animationPlayState: chay && !reChuot ? 'running' : 'paused' }}
                        onAnimationEnd={() => chuyen((dang + 1) % featured.length)}
                      />
                    </div>
                  )}
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenStyle(current.id, khungRef.current);
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-white/95 hover:bg-white text-black text-[11px] font-semibold flex items-center gap-1 shrink-0 cursor-pointer transition"
                >
                  Mở mẫu <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:row-start-2 min-w-0 space-y-4 sm:space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={onOpenVisualLens}
                className={`px-4 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 transition cursor-pointer ${
                  isDark ? 'bg-[#F5F4F0] text-[#0B0B0C] hover:bg-white' : 'bg-[#141413] text-[#FAF9F6] hover:bg-stone-800'
                }`}
              >
                <ScanSearch className="w-3.5 h-3.5" />
                <span>Tìm bằng ảnh / clip</span>
              </button>
              <button
                onClick={() => onOpenStyle(current.id, khungRef.current)}
                className={`hidden sm:flex px-4 py-2.5 rounded-full border text-xs font-medium items-center gap-1.5 transition cursor-pointer ${
                  isDark ? 'hover:bg-white/[0.06] border-white/15 text-zinc-200' : 'hover:bg-black/[0.04] border-black/15 text-stone-800'
                }`}
              >
                <Play className="w-3 h-3 fill-current" />
                <span>Xem mẫu nổi bật</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </button>
              <button onClick={onOpenVideoSubmit} className={`hidden sm:flex ${nutPhu}`}>
                <Upload className="w-3.5 h-3.5" />
                <span>Gửi video</span>
              </button>
              <button onClick={onOpenConnectAi} className={`flex ${nutPhu}`}>
                <Sparkles className="w-3.5 h-3.5" />
                <span>Kết nối AI</span>
              </button>
            </div>

            <div className={`hidden lg:flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-3 border-t ${isDark ? 'border-white/[0.07]' : 'border-black/[0.07]'}`}>
              {featured.map((item, idx) => {
                const active = idx === dang;
                return (
                  <button
                    key={item.id}
                    data-chon-noi-bat
                    aria-pressed={active}
                    onClick={() => chuyen(idx)}
                    className={`pb-1 text-[11.5px] flex items-center gap-1.5 whitespace-nowrap border-b transition cursor-pointer ${
                      active
                        ? isDark
                          ? 'border-white text-white font-medium'
                          : 'border-black text-black font-medium'
                        : `border-transparent ${chuMo} ${isDark ? 'hover:text-white' : 'hover:text-black'}`
                    }`}
                  >
                    <span className="text-[11px] tabular-nums">0{idx + 1}</span>
                    <span className="max-w-[190px] truncate">{item.nameVi}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
