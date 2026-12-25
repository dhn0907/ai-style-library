import type { StyleItem } from '../data/styles.ts';
import { KIEU } from '../data/kieu-the-hien.ts';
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

/** Chọn tay cho mẫu mà chữ trong dữ liệu gợi ra hình không giống. Mẫu Video AI chọn tay hết vì ít mẫu và không có ảnh bìa để xếp kiểu. */
const CHON_TAY: Record<string, string[]> = {
  'anh-gom-men-lam': ['anh-in-xanh-pho', 'anh-theu-khung-tron', 'anh-cat-giay-do', 'anh-khac-go-nhat'],
  'anh-lua-co-ti-mi': ['art-51-persian-miniature', 'art-20-dunhuang', 'anh-khac-go-nhat', 'anh-lich-to-thap-nien-30'],
  'ai-vid-ugc-handheld-9x16': ['veo-koc-product-review', 'veo-yeti-selfie-vlog', 'anh-phim-35mm', 'veo-ikea-room-unboxing'],
  'veo-koc-product-review': ['ai-vid-ugc-handheld-9x16', 'veo-yeti-selfie-vlog', 'veo-ikea-room-unboxing', 'veo-amazon-room-unboxing'],
  'veo-yeti-selfie-vlog': ['ai-vid-ugc-handheld-9x16', 'veo-koc-product-review', 'anh-hoat-hinh-3d-mat-to', 'cb-giant-visitors'],
  'veo-asmr-glass-fruit': ['ai-img-case-93', 'ai-img-case-81', 'ai-img-case-77', 'veo-apple-product-commercial'],
  'veo-amazon-room-unboxing': ['veo-ikea-room-unboxing', 'veo-ps5-exploded-assembly', 'veo-nike-sport-commercial', 'veo-apple-product-commercial'],
  'veo-ikea-room-unboxing': ['veo-amazon-room-unboxing', 'veo-ps5-exploded-assembly', 'veo-nike-sport-commercial', 'veo-apple-product-commercial'],
  'veo-apple-product-commercial': ['veo-ps5-exploded-assembly', 'veo-nike-sport-commercial', 'ev-exploded-3d', 'ev-macbook-3d-showcase'],
  'veo-nike-sport-commercial': ['veo-apple-product-commercial', 'veo-ps5-exploded-assembly', 'cb-electric-blue-liquid-frame-product-poster-style', 'cb-multi-color-beverage-splash-ad-system-style'],
  'veo-ps5-exploded-assembly': ['veo-apple-product-commercial', 'ev-exploded-3d', 'veo-nike-sport-commercial', 'ev-machine-cutaway-3d'],
  'veo-claymation-stopmotion': ['anh-dat-nan', 'veo-lego-miniature-world', 'anh-vai-chap', 'ai-img-case-97'],
  'veo-lego-miniature-world': ['ai-img-case-79', 'veo-claymation-stopmotion', 'anh-do-choi-hop-bi-an', 'anh-thu-nho-nhu-mo-hinh'],
  'veo-fpv-highspeed-flythrough': ['cb-warm-fisheye-product-impact-ad-style', 'ev-motorsport-crash-replay', 'ev-crash-physics-3d', 'ai-vid-crystal-emotion-35mm'],
  'veo-scifi-hologram-ui': ['anh-thanh-pho-tuong-lai', 'ev-spatial-command-k', 'ev-quantum-fluid-shader', 'ev-cyberpunk-glitch'],
  'ai-vid-crystal-emotion-35mm': ['ai-img-case-77', 'anh-khung-hinh-dien-anh', 'anh-phim-35mm', 'anh-neon-pho-dem'],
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

type Vec = Map<string, number>;
const nhan = (a: Vec, b: Vec) => {
  let d = 0;
  for (const [t, x] of a) d += x * (b.get(t) ?? 0);
  return d;
};
const chuan = (v: Vec): Vec => {
  const dai = Math.hypot(...v.values()) || 1;
  return new Map([...v].map(([t, x]) => [t, x / dai]));
};

const KIEU_CUA_MAU = new Map<string, Set<string>>();
for (const [kieu, ids] of Object.entries(KIEU))
  for (const id of ids.split(' ')) KIEU_CUA_MAU.set(id, (KIEU_CUA_MAU.get(id) ?? new Set()).add(kieu));

/** Chữ của từng mẫu thành vector, từ càng hiếm càng nặng. */
function vector(ds: StyleItem[]): Vec[] {
  const tho = ds.map((s) => {
    const m: Vec = new Map();
    for (const [nang, tu] of phan(s)) for (const t of new Set(tu)) m.set(t, Math.max(m.get(t) ?? 0, nang));
    return m;
  });
  const dem: Vec = new Map();
  for (const m of tho) for (const t of m.keys()) dem.set(t, (dem.get(t) ?? 0) + 1);
  return tho.map((m) => chuan(new Map([...m].map(([t, n]) => [t, n * Math.log(ds.length / dem.get(t)!)]))));
}

/**
 * Kiểu thể hiện của từng mẫu Explainer: lấy ở KIEU; mẫu mới chưa ghi thì đoán theo nhóm mẫu có chữ gần nhất.
 * `giauKieu`: coi các mẫu này như chưa ghi kiểu, để bài kiểm thử cách đoán.
 */
export function kieuTheHien(ds: StyleItem[], vec = vector(ds), giauKieu = new Set<string>()): (Set<string> | undefined)[] {
  const biet = ds.map((s) => (giauKieu.has(s.id) ? undefined : KIEU_CUA_MAU.get(s.id.replace(/^ev-/, ''))));
  const tam = new Map<string, Vec>();
  biet.forEach((k, i) => {
    for (const ten of k ?? []) {
      const t = tam.get(ten) ?? new Map();
      for (const [tu, x] of vec[i]) t.set(tu, (t.get(tu) ?? 0) + x);
      tam.set(ten, t);
    }
  });
  const trongTam = [...tam].map(([ten, v]) => [ten, chuan(v)] as const);
  return ds.map((s, i) => {
    if (biet[i] || s.category !== 'explainer') return biet[i];
    const diem = trongTam.map(([ten, v]) => [nhan(vec[i], v), ten] as const).sort(([a], [b]) => b - a);
    return new Set(diem.filter(([d], j) => j < 2 && d > 0.05 && d > diem[0][0] * 0.8).map(([, ten]) => ten));
  });
}

/** Mẫu gần giống nhất của từng mẫu: cùng kiểu thể hiện trước, rồi tới chữ trong dữ liệu và cùng loại, cùng nhóm con. */
export function tinhGanGiong(ds: StyleItem[], so = 4, giauKieu?: Set<string>): Record<string, string[]> {
  const vec = vector(ds);
  const kieu = kieuTheHien(ds, vec, giauKieu);
  const co = new Set(ds.map((s) => s.id));
  return Object.fromEntries(
    ds.map((s, i) => {
      const tay = (CHON_TAY[s.id] ?? []).filter((id) => co.has(id));
      const diem = ds.map((k, j) => {
        if (i === j) return -1;
        const a = kieu[i];
        const b = kieu[j];
        const chung = a && b ? [...a].filter((x) => b.has(x)).length : 0;
        const giongKieu = chung ? chung / (a!.size + b!.size - chung) : 0;
        const cungLoai = s.category === k.category;
        return nhan(vec[i], vec[j]) + (chung ? 0.3 + 0.3 * giongKieu : 0) + (cungLoai ? 0.04 : 0) + (cungLoai && s.subCategory === k.subCategory ? 0.06 : 0);
      });
      const top = diem.map((d, j) => [d, j]).sort(([a], [b]) => b - a).slice(0, so);
      return [s.id, [...new Set([...tay, ...top.map(([, j]) => ds[j].id)])].slice(0, so)];
    }),
  );
}
