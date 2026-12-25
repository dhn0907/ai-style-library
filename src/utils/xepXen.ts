import type { StyleItem } from '../data/styles.ts';

/** Trải đều từng nhóm theo tỷ lệ; hai mẫu liền nhau khác nhóm chừng nào còn xếp được. */
export function xenNhom<T>(ds: T[], nhom: (x: T) => string): T[] {
  const cho = new Map<string, T[]>();
  for (const x of ds) cho.set(nhom(x), [...(cho.get(nhom(x)) ?? []), x]);
  const hang = [...cho].map(([ten, mau]) => ({ ten, mau, da: 0 }));
  const ra: T[] = [];
  let truoc = '';
  while (ra.length < ds.length) {
    const con = hang.filter((h) => h.da < h.mau.length);
    const khac = con.filter((h) => h.ten !== truoc);
    // Nhóm chiếm quá nửa phần còn lại phải ra trước, không thì cuối danh sách bị dồn cùng nhóm
    const gap = khac.find((h) => 2 * (h.mau.length - h.da) > ds.length - ra.length);
    const viTri = (h: (typeof hang)[number]) => (h.da + 0.5) / h.mau.length;
    const chon = gap ?? (khac.length ? khac : con).reduce((a, b) => (viTri(b) < viTri(a) ? b : a));
    ra.push(chon.mau[chon.da++]);
    truoc = chon.ten;
  }
  return ra;
}

const nhomCua = (s: StyleItem) => `${s.category}/${s.subCategory}`;

/**
 * Trải các mẫu có ảnh cùng một cảnh (`canh`) vào đều giữa các mẫu khác để không thành dãy ảnh giống nhau.
 * Mẫu khác giữ nguyên thứ tự; `xenHet` (bộ lọc "Mới thêm") thì xen nhóm cả chúng, mẫu nối vào sau không bị dồn xuống cuối.
 */
export function xepXen(ds: StyleItem[], xenHet = false): StyleItem[] {
  const khac = ds.filter((s) => !s.canh);
  const nen = xenHet ? xenNhom(khac, nhomCua) : khac;
  const cungCanh = xenNhom(ds.filter((s) => s.canh), (s) => `${s.canh}/${nhomCua(s)}`);
  const dem = cungCanh.length;
  // Chia đều vào khe sau mỗi mẫu khác; chỉ dùng thêm khe đầu danh sách khi không thì sẽ quá 2 thẻ liền nhau
  const dau = dem > 2 * nen.length ? 1 : 0;
  const den = (khe: number) => Math.round((khe * dem) / (nen.length + dau));
  const o = [...(dau ? [undefined] : []), ...nen];
  return o.flatMap((s, i) => [...(s ? [s] : []), ...cungCanh.slice(den(i), den(i + 1))]);
}
