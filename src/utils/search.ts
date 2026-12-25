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

const TEN_NHOM: Record<StyleItem['category'], string> = {
  custom: 'Tự sáng tạo',
  image: 'Ảnh AI',
  video: 'Video AI',
  explainer: 'Explainer 3D giải thích',
  artmotion: 'Art Motion hội họa',
  stickman: 'Stickman người que',
};

const cache = new WeakMap<StyleItem, string>();

function chuoiTim(s: StyleItem): string {
  let v = cache.get(s);
  if (v === undefined) {
    v = [
      s.nameVi,
      s.nameEn,
      s.tenAnh ?? '',
      s.tag,
      TEN_NHOM[s.category],
      s.subCategory,
      s.sourceRepo,
      s.summaryVi,
      ...s.keywords,
      ...(s.tuKhoaVi ?? []),
      ...s.bestFor,
      ...s.compatibleTools,
    ]
      .map((x) => ' ' + boDau(x))
      .join('\n');
    cache.set(s, v);
  }
  return v;
}

/**
 * Tìm có dấu hay không dấu đều như nhau. Ưu tiên cụm từ khớp từ đầu chữ;
 * không có thì tìm mẫu chứa đủ các chữ; cuối cùng mới tìm chuỗi con.
 */
export function timKiem(items: StyleItem[], query: string): StyleItem[] {
  const q = boDau(query);
  // Chỉ gõ ký hiệu (vd "@@") thì không có gì để tìm
  if (!q) return query.trim() ? [] : items;
  const cum = items.filter((s) => chuoiTim(s).includes(' ' + q));
  if (cum.length) return cum;
  const chu = q.split(' ');
  const du = items.filter((s) => chu.every((c) => chuoiTim(s).includes(' ' + c)));
  return du.length ? du : items.filter((s) => chuoiTim(s).includes(q));
}
