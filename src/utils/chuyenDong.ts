// Chuyển động của web: chỉ dùng transform và opacity, 180 đến 420 ms, tắt hết khi máy đặt "giảm chuyển động".
import { flushSync } from 'react-dom';

const EM = 'cubic-bezier(0.22, 1, 0.36, 1)';
const TEN = 'hinh-mau';

export const itChuyenDong = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const kieuCuon = (): ScrollBehavior => (itChuyenDong() ? 'auto' : 'smooth');

type TrangCoVT = Document & {
  startViewTransition?: (doi: () => void) => { ready: Promise<unknown>; finished: Promise<unknown> };
};

const thay = (el: Element | null | undefined): el is HTMLElement => {
  if (!(el instanceof HTMLElement)) return false;
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.bottom > 0 && r.top < innerHeight;
};
const hinhLon = () => document.querySelector<HTMLElement>('[data-san] [data-hinh]') ?? document.querySelector<HTMLElement>('[data-san]');

/** Hình nhỏ ứng với mẫu: đúng chỗ người xem đã bấm, không thì thẻ của mẫu đó nếu đang thấy trên màn hình. */
let noiMo: { id: string; el: HTMLElement } | null = null;
export const ghiNoiMo = (id: string, el: HTMLElement | null) => {
  noiMo = el && { id, el };
};
const hinhNho = (id: string) => {
  if (noiMo?.id === id && noiMo.el.isConnected && thay(noiMo.el)) return noiMo.el;
  const the = document.querySelector(`article[data-id="${CSS.escape(id)}"] [data-khung-the]`);
  return thay(the) ? the : null;
};

/**
 * Mở hoặc đóng trang chi tiết: hình trên thẻ phóng thành hình lớn và ngược lại (View Transitions).
 * Trình duyệt không có thì khung chi tiết mờ dần và nhích nhẹ. `doi` đổi state của React.
 */
export function chuyenChiTiet(kieu: 'mo' | 'dong', id: string | null, doi: () => void) {
  if (itChuyenDong() || document.hidden) return doi();
  const nho = id ? hinhNho(id) : null;
  const doc = document as TrangCoVT;

  if (!doc.startViewTransition) {
    const khung = () => document.querySelector<HTMLElement>('[data-chi-tiet]');
    const buoc = [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }];
    if (kieu === 'mo') {
      flushSync(doi);
      khung()?.animate(buoc, { duration: 240, easing: EM });
      return;
    }
    const k = khung();
    if (!k) return doi();
    k.animate(buoc.reverse(), { duration: 180, easing: 'ease-in', fill: 'forwards' }).finished.then(doi, doi);
    return;
  }

  const dat = (el: HTMLElement | null, ten: string) => el && (el.style.viewTransitionName = ten);
  const truoc = kieu === 'mo' ? nho : nho && hinhLon();
  dat(truoc, TEN);
  let sau: HTMLElement | null = null;
  const xong = () => {
    dat(truoc, '');
    dat(sau, '');
  };
  const vt = doc.startViewTransition(() => {
    dat(truoc, '');
    flushSync(doi);
    sau = kieu === 'mo' ? nho && hinhLon() : nho;
    dat(sau, TEN);
  });
  // Bị lượt sau chen ngang thì trình duyệt tự bỏ hiệu ứng, state vẫn đổi đủ
  vt.ready.catch(() => {});
  vt.finished.then(xong, xong);
}

/** Các thẻ đang trong màn hình hiện lần lượt từ trên xuống, trái sang phải; cả lượt xong dưới 0,5 giây. Thẻ tải thêm thì hiện cùng lúc. */
export function hienLanLuot(the: HTMLElement[], cungLuc = false) {
  if (itChuyenDong()) return;
  the
    .map((el) => ({ el, r: el.getBoundingClientRect() }))
    .filter(({ r }) => r.bottom > 0 && r.top < innerHeight)
    .sort((a, b) => a.r.top - b.r.top || a.r.left - b.r.left)
    .forEach(({ el }, i) =>
      el.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], {
        duration: 220,
        delay: cungLuc ? 0 : Math.min(i * 30, 240),
        easing: EM,
        fill: 'backwards',
      }),
    );
}

/** Phòng chiếu hiện dần khi mở, mờ đi khi đóng. */
const buocPhong = [{ opacity: 0 }, { opacity: 1 }];
export function moPhong(el: HTMLElement) {
  if (!itChuyenDong()) el.animate(buocPhong, { duration: 240, easing: 'ease-out' });
}
export function dongPhong(doi: () => void) {
  const el = document.querySelector<HTMLElement>('[data-phong-chieu]');
  if (!el || itChuyenDong()) return doi();
  el.animate([...buocPhong].reverse(), { duration: 180, easing: 'ease-in', fill: 'forwards' }).finished.then(doi, doi);
}

/** Trong chi tiết sang mẫu trước hoặc sau: hình mới trượt nhẹ vào từ phía đó. */
export function sangMau(el: HTMLElement, huong: number) {
  if (itChuyenDong()) return;
  el.animate([{ opacity: 0.35, transform: `translateX(${huong * 28}px)` }, { opacity: 1, transform: 'none' }], { duration: 240, easing: EM });
}
