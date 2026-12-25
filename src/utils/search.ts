import type { StyleItem } from '../data/styles.ts';

/** Bỏ dấu tiếng Việt, đ thành d, mọi ký tự khác chữ và số thành dấu cách. */
export function boDau(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

const THANH = /[\u0300\u0301\u0303\u0309\u0323]/g;

/** Giữ dấu nhưng dời dấu thanh ra cuối chữ, để "hóa" bằng "hoá" và "bán" không khớp đầu chữ "bánh". */
function giuDau(text: string): string {
  return text
    .normalize('NFD')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}]+/gu, ' ')
    .trim()
    .split(' ')
    .map((c) => c.replace(THANH, '') + (c.match(THANH) ?? []).join(''))
    .join(' ');
}

/** Từ ghép viết giống hệt nhưng khác nghĩa: gõ "tiền" không ra "tiền sử". */
const KHAC_NGHIA: Record<string, string[]> = { tiền: ['tiền sử', 'tiền đề', 'tiền cảnh', 'tiền tuyến', 'tiền nhân'] };

const TEN_NHOM: Record<StyleItem['category'], string> = {
  custom: 'Tự sáng tạo',
  image: 'Ảnh AI',
  video: 'Video AI',
  explainer: 'Explainer 3D giải thích',
  artmotion: 'Art Motion hội họa',
  stickman: 'Stickman người que',
};

/** Các trường xếp theo độ quan trọng: tên, từ khóa, lời tả, phần còn lại. */
const tangChu = (s: StyleItem): string[][] => [
  [s.nameVi, s.nameEn, s.tenAnh ?? '', s.tag],
  [...(s.tuKhoaVi ?? []), ...s.keywords],
  [s.summaryVi],
  [TEN_NHOM[s.category], s.subCategory, s.sourceRepo, ...s.bestFor, ...s.compatibleTools],
];

type Tang = string[];
const cache = new WeakMap<StyleItem, { coDau: Tang; khongDau: Tang }>();

function chuoiTim(s: StyleItem) {
  let v = cache.get(s);
  if (!v) {
    const gop = (f: (x: string) => string) => tangChu(s).map((t) => t.map((x) => ` ${f(x)} `).join('\n'));
    v = { coDau: gop(giuDau), khongDau: gop(boDau) };
    cache.set(s, v);
  }
  return v;
}

/** Điểm càng nhỏ càng khớp: trọn chữ trước đầu chữ, rồi theo thứ tự trường. Không khớp thì -1. */
function diem(tang: Tang, cum: string): number {
  const tron = tang.findIndex((t) => t.includes(` ${cum} `));
  if (tron >= 0) return tron;
  const dau = tang.findIndex((t) => t.includes(` ${cum}`));
  return dau >= 0 ? tang.length + dau : -1;
}

/** Lọc và xếp theo điểm; bằng điểm thì giữ thứ tự gốc. */
function xep(items: StyleItem[], tinh: (s: StyleItem) => number): StyleItem[] {
  return items
    .map((s) => [tinh(s), s] as const)
    .filter(([d]) => d >= 0)
    .sort(([a], [b]) => a - b)
    .map(([, s]) => s);
}

/** Khớp cả cụm; không có thì tìm mẫu chứa đủ các chữ, xếp theo tổng điểm. */
function timCum(items: StyleItem[], q: string, tangCua: (s: StyleItem) => Tang): StyleItem[] {
  const cum = xep(items, (s) => diem(tangCua(s), q));
  if (cum.length) return cum;
  return xep(items, (s) => {
    const ds = q.split(' ').map((c) => diem(tangCua(s), c));
    return ds.includes(-1) ? -1 : ds.reduce((a, b) => a + b, 0);
  });
}

/**
 * Gõ có dấu thì khớp đúng dấu trước, không có mới bỏ dấu. Gõ không dấu tìm được mọi cách viết có dấu.
 * Kết quả xếp theo nơi khớp: tên, từ khóa, lời tả, rồi phần còn lại.
 */
export function timKiem(items: StyleItem[], query: string): StyleItem[] {
  const q = boDau(query);
  // Chỉ gõ ký hiệu (vd "@@") thì không có gì để tìm
  if (!q) return query.trim() ? [] : items;
  const qDau = giuDau(query);
  if (qDau !== q) {
    const bo = (KHAC_NGHIA[query.trim().normalize('NFC').toLowerCase()] ?? []).map(giuDau);
    const kq = timCum(items, qDau, (s) => chuoiTim(s).coDau.map((t) => bo.reduce((a, b) => a.split(` ${b} `).join(' '), t)));
    if (kq.length) return kq;
  }
  const kq = timCum(items, q, (s) => chuoiTim(s).khongDau);
  return kq.length ? kq : xep(items, (s) => chuoiTim(s).khongDau.findIndex((t) => t.includes(q)));
}
