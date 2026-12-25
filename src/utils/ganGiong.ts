import type { StyleItem } from '../data/styles.ts';
import { boDau } from './search.ts';

// Chữ quá chung, hoặc tả cảnh trong ảnh mẫu chứ không tả phong cách
const BO = new Set(
  'va voi cho cua cac mot nhung tren duoi trong ngoai nhu la co khong duoc bang theo tu den ra vao len xuong qua lai nay khi moi rat hai ba bon nam nhieu hon chi con ca hay phia sau truoc giua quanh canh style the and with of in a an on for to from into no by only using use uses create make video image explainer illustration render whole faithfully this one so it is instantly recognizable watermark signature logo skill repo ai scene em be meo cua so sach nguoi phong nhan vat hinh anh mau nen net diorama'.split(' '),
);

/** Chữ và cặp chữ liền nhau; cặp chữ giữ được nghĩa từ ghép tiếng Việt ("đất nặn", "đen trắng"). */
function tach(cau: string[], capThoi: boolean): string[] {
  return cau.flatMap((c) => {
    const tu = boDau(c).split(' ').filter(Boolean);
    const cap = tu.slice(1).map((t, i) => `${tu[i]} ${t}`).filter((x) => !x.split(' ').every((t) => BO.has(t)));
    return capThoi && tu.length > 1 ? cap : [...tu.filter((t) => t.length > 1 && !BO.has(t)), ...cap];
  });
}

/** Chọn tay cho mẫu mà chữ trong dữ liệu gợi ra hình không giống. */
const CHON_TAY: Record<string, string[]> = {
  'anh-gom-men-lam': ['anh-in-xanh-pho', 'anh-theu-khung-tron', 'anh-cat-giay-do', 'anh-khac-go-nhat'],
  'anh-lua-co-ti-mi': ['art-51-persian-miniature', 'art-20-dunhuang', 'anh-khac-go-nhat', 'anh-lich-to-thap-nien-30'],
  'anh-dat-nan': ['veo-claymation-stopmotion', 'anh-vai-chap', 'anh-gap-giay', 'cb-plush-comic-toy-product-poster-style'],
};

/** Độ nặng từng phần: từ khóa nói đúng phong cách nhất, lời tả hay lẫn nội dung cảnh. */
const phan = (s: StyleItem): [number, string[]][] => [
  [3, tach(s.tuKhoaVi ?? [], true)],
  [2.5, tach([s.nameVi, s.tenAnh ?? s.nameEn], false)],
  [2, tach(s.keywords, false)],
  [1, tach([s.summaryVi], true)],
  [1, tach([s.stylePrompt.slice(0, 500)], false)],
  [1, tach(s.bestFor, true)],
];

/** Mẫu gần giống nhất của từng mẫu, tính từ chữ trong dữ liệu (độ hiếm của từ) và cùng loại, cùng nhóm con. */
export function tinhGanGiong(ds: StyleItem[], so = 4): Record<string, string[]> {
  const tho = ds.map((s) => {
    const m = new Map<string, number>();
    for (const [nang, tu] of phan(s)) for (const t of new Set(tu)) m.set(t, Math.max(m.get(t) ?? 0, nang));
    return m;
  });
  const dem = new Map<string, number>();
  for (const m of tho) for (const t of m.keys()) dem.set(t, (dem.get(t) ?? 0) + 1);
  const vec = tho.map((m) => {
    const v = new Map([...m].map(([t, n]) => [t, n * Math.log(ds.length / dem.get(t)!)]));
    const dai = Math.hypot(...v.values()) || 1;
    for (const [t, x] of v) v.set(t, x / dai);
    return v;
  });
  const co = new Set(ds.map((s) => s.id));
  return Object.fromEntries(
    ds.map((s, i) => {
      const tay = (CHON_TAY[s.id] ?? []).filter((id) => co.has(id));
      const diem = ds.map((k, j) => {
        if (i === j) return -1;
        let d = 0;
        for (const [t, x] of vec[i]) d += x * (vec[j].get(t) ?? 0);
        return d + (s.category === k.category ? 0.04 : 0) + (s.category === k.category && s.subCategory === k.subCategory ? 0.06 : 0);
      });
      const top = diem.map((d, j) => [d, j]).sort(([a], [b]) => b - a).slice(0, so);
      return [s.id, [...new Set([...tay, ...top.map(([, j]) => ds[j].id)])].slice(0, so)];
    }),
  );
}
