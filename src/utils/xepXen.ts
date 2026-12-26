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
  const xong = o.flatMap((s, i) => [...(s ? [s] : []), ...cungCanh.slice(den(i), den(i + 1))]);
  return xenHet ? tachNhom(xong) : xong;
}

/**
 * Thứ tự thẻ trong một mục của web: xen ảnh với video. Mẫu không có bìa (clip nặng ở máy chủ ngoài) xuống cuối,
 * đứng đầu thì mạng chậm phải chờ chúng tải xong mới tới các thẻ khác.
 */
export const xepMuc = (ds: StyleItem[]): StyleItem[] => {
  const coBia = (s: StyleItem) => Boolean(s.biaUrl || s.previewUrl || s.customDemo);
  return [...xepXen(ds.filter(coBia), true), ...ds.filter((s) => !coBia(s))];
};

/** Hai thẻ liền nhau trùng nhóm (một thẻ cùng cảnh rơi cạnh mẫu khác cùng nhóm) thì đổi chỗ thẻ sau với thẻ gần nhất hợp cả hai chỗ. */
function tachNhom(ds: StyleItem[]): StyleItem[] {
  const o = [...ds];
  const hop = (i: number) => [i, i + 1].every((k) => k < 1 || k >= o.length || nhomCua(o[k]) !== nhomCua(o[k - 1]));
  const doi = (i: number, j: number) => ([o[i], o[j]] = [o[j], o[i]]);
  for (let i = 1; i < o.length; i++) {
    if (nhomCua(o[i]) !== nhomCua(o[i - 1])) continue;
    const gan = o.map((_, j) => j).filter((j) => j !== i).sort((a, b) => Math.abs(a - i) - Math.abs(b - i));
    for (const j of gan) {
      // Chỉ đổi thẻ cùng loại (cùng có hoặc cùng không có cảnh chung) để không tạo dãy ảnh cùng cảnh
      if (!o[i].canh !== !o[j].canh) continue;
      doi(i, j);
      if (hop(i) && hop(j)) break;
      doi(i, j);
    }
  }
  return o;
}
