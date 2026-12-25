#!/usr/bin/env node
// Kiểm dữ liệu thư viện: npm run check:data (cần Node 22.18 trở lên để đọc thẳng file .ts)
import fs from 'node:fs';
import path from 'node:path';
import { STYLES as GOC } from '../src/data/styles.ts';
import { STYLES, TAT_CA } from '../src/data/library.ts';
import { DEMO_CU, TAM_AN } from '../src/data/demo.ts';
import { copyChoAi } from '../src/utils/copyChoAi.ts';
import { fileCuaMau } from '../src/utils/taiMau.ts';
import { TIENG_VIET } from '../src/data/tieng-viet.ts';
import { KET_QUA_THU } from '../src/data/ket-qua-thu.ts';
import { timKiem } from '../src/utils/search.ts';

const root = path.join(import.meta.dirname, '..');
const loi = [];
const can = (dung, thongBao) => dung || loi.push(thongBao);
const NHOM = ['custom', 'image', 'video', 'explainer', 'artmotion', 'stickman'];
const CAN_DICH = ['explainer', 'artmotion', 'stickman'];
const coDauViet = (s) => /[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđ]/i.test(s);

for (const truong of ['id', 'tag', 'nameVi']) {
  const dem = new Map();
  for (const s of TAT_CA) dem.set(s[truong], (dem.get(s[truong]) ?? 0) + 1);
  for (const [v, n] of dem) can(n === 1, `${truong} trùng ${n} lần: "${v}"`);
}

for (const s of TAT_CA) {
  const o = `[${s.id || s.nameVi}]`;
  can(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s.id), `${o} id rỗng hoặc sai dạng`);
  can(/^@[a-z0-9]+(-[a-z0-9]+)*$/.test(s.tag), `${o} tag rỗng hoặc sai dạng: "${s.tag}"`);
  can(NHOM.includes(s.category), `${o} nhóm lạ: ${s.category}`);
  for (const f of ['nameVi', 'nameEn', 'subCategory', 'sourceRepo', 'summaryVi', 'aspectRatio', 'stylePrompt', 'exampleSubject'])
    can(typeof s[f] === 'string' && s[f].trim(), `${o} thiếu ${f}`);
  for (const f of ['bestFor', 'compatibleTools', 'keywords'])
    can(Array.isArray(s[f]) && s[f].length && s[f].every((x) => x.trim()), `${o} ${f} rỗng`);
  can(!/^_|^\d+_|^index$/i.test(s.nameVi), `${o} tên còn là mã thô: "${s.nameVi}"`);
  for (const u of [s.previewUrl, s.demoVideoUrl, s.demoTrangUrl, s.fileTai?.clip, s.fileTai?.anh])
    if (u?.startsWith('/')) can(fs.existsSync(path.join(root, 'public', u)), `${o} thiếu file public${u}`);
  can(fs.existsSync(path.join(root, 'styles', s.id, 'STYLE.md')), `${o} thiếu styles/${s.id}/STYLE.md`);
  if (CAN_DICH.includes(s.category)) {
    can(coDauViet(s.summaryVi), `${o} mô tả chưa có tiếng Việt`);
    can((s.tuKhoaVi?.length ?? 0) >= 2, `${o} thiếu từ khóa tiếng Việt trong tieng-viet.ts`);
    can(TIENG_VIET[s.id]?.ten || coDauViet(s.nameVi), `${o} thiếu tên tiếng Việt`);
  }
}

// Lời tả nói điều nhìn thấy trong demo: không dùng câu mẫu chung chung, không trùng nhau, đủ ngắn cho thẻ
const CAU_MAU = /tạo thật bằng AI|đa nền tảng|demo thật chạy|copy nguyên cấu trúc|thay chủ thể|style\.json|^Phong cách người que/i;
const theoTa = new Map();
for (const s of TAT_CA) {
  can(!CAU_MAU.test(s.summaryVi), `[${s.id}] lời tả là câu mẫu chung chung: hãy tả điều nhìn thấy trong demo`);
  theoTa.set(s.summaryVi, [...(theoTa.get(s.summaryVi) ?? []), s.id]);
}
for (const s of STYLES)
  if (['image', 'video', 'stickman'].includes(s.category)) can(s.summaryVi.length < 160, `[${s.id}] lời tả dài ${s.summaryVi.length} ký tự, cần dưới 160`);
for (const ds of theoTa.values()) can(ds.length === 1, `lời tả trùng nhau: ${ds.join(', ')}`);

// Mỗi hình/clip chỉ thuộc về một mẫu. Chưa có hình thật thì để trống, web tự hiện thẻ chữ.
const theoHinh = new Map();
for (const s of TAT_CA) for (const u of [s.previewUrl, s.demoVideoUrl]) if (u) theoHinh.set(u, [...(theoHinh.get(u) ?? []), s.id]);
for (const [u, ds] of theoHinh) can(ds.length === 1, `hình/clip dùng chung bởi ${ds.join(', ')}: ${u}`);

const ids = new Set(GOC.map((s) => s.id));

// Mẫu tạm ẩn vẫn còn dữ liệu; mẫu đang hiện phải có demo thật, có link cho AI và có file để tải
for (const id of [...Object.keys(TAM_AN), ...Object.keys(DEMO_CU)]) can(ids.has(id), `demo.ts có id không tồn tại: ${id}`);
can(STYLES.length === GOC.length - Object.keys(TAM_AN).length, 'số mẫu đang hiện không bằng tổng trừ số tạm ẩn');
for (const s of STYLES) {
  can(s.previewUrl || s.demoVideoUrl || s.customDemo, `[${s.id}] đang hiện nhưng chưa có demo: thêm demo hoặc đưa vào TAM_AN`);
  can(fileCuaMau(s).length, `[${s.id}] không có file để tải`);
  const doan = copyChoAi(s, 'https://vi-du.vn', true);
  can(doan.includes('[CHỦ ĐỀ CỦA BẠN]') && doan.includes(s.nameVi) && doan.includes(`https://vi-du.vn/styles/${s.id}/STYLE.md`) && (doan.match(/: https:\/\//g) ?? []).length >= 2, `[${s.id}] đoạn "Copy cho AI" thiếu phần`);
}
for (const f of fs.readdirSync(path.join(root, 'public/demos')))
  if (f.endsWith('.mp4')) can(fs.statSync(path.join(root, 'public/demos', f)).size < 500_000, `clip quá 500 KB: ${f}`);
for (const id of Object.keys(TIENG_VIET)) can(ids.has(id), `tieng-viet.ts có id không tồn tại: ${id}`);
for (const [id, ds] of Object.entries(KET_QUA_THU)) {
  can(ids.has(id), `ket-qua-thu.ts có id không tồn tại: ${id}`);
  for (const k of ds) {
    can(k.congCu?.trim() && /^\d{4}-\d{2}-\d{2}$/.test(k.ngay), `[${id}] kết quả thử thiếu công cụ hoặc ngày YYYY-MM-DD`);
    can(k.diem === undefined || (k.diem >= 0 && k.diem <= 10), `[${id}] điểm phải từ 0 đến 10`);
  }
}

// Tìm kiếm: [gõ không dấu, gõ có dấu, mẫu phải ra, mẫu không được ra khi gõ có dấu]
const TIM = [
  ['tien', 'tiền', 'ev-rich-vs-broke-cashflow', ['ev-evolution-agent-blobs', 'stickman-a3', 'art-01-cave']],
  ['tien su', 'tiền sử', 'art-01-cave', ['ev-rich-vs-broke-cashflow']],
  ['tien hoa', 'tiến hóa', 'ev-evolution-agent-blobs', ['ev-rich-vs-broke-cashflow']],
  ['so sanh', 'so sánh', 'ev-before-after-ux-slider', []],
  ['ban hang', 'bán hàng', 'veo-koc-product-review', []],
  ['quang cao', 'quảng cáo', 'veo-apple-product-commercial', []],
  ['san pham', 'sản phẩm', 'cb-sunlit-coastal-product-blitz', []],
  ['thoi trang', 'thời trang', 'cb-y2k-streetwear-sticker-collage-style', []],
  ['my pham', 'mỹ phẩm', 'cb-sunlit-coastal-product-blitz', []],
  ['do an', 'đồ ăn', 'cb-tokyo-kawaii-travel-collage-poster-style', []],
  ['tai chinh', 'tài chính', 'ev-wealth-compounding', []],
  ['suc khoe', 'sức khỏe', 'ev-pharma-moa-whiteboard', []],
  ['y te', 'y tế', 'ev-clinical-procedure-3d', []],
  ['giao duc', 'giáo dục', 'stickman-b9', []],
  ['cong nghe', 'công nghệ', 'ev-coldfusion-empire', []],
  ['lich su', 'lịch sử', 'stickman-a5', []],
  ['ban do', 'bản đồ', 'ev-vox-halftone', []],
  ['so lieu', 'số liệu', 'ev-stat-chart-race', []],
  ['dong ho', 'Đồng hồ', 'art-23-dali', []],
];
const ma = (q) => timKiem(STYLES, q).map((s) => s.id);
for (const [khongDau, coDau, phaiRa, khongRa] of TIM) {
  const [a, b] = [ma(khongDau), ma(coDau)];
  can(a.includes(phaiRa) && b.includes(phaiRa), `tìm "${khongDau}" hoặc "${coDau}" không ra ${phaiRa}`);
  can(b.every((id) => a.includes(id)), `tìm "${khongDau}" thiếu mẫu mà "${coDau}" có`);
  can(!khongRa.some((id) => b.includes(id)), `tìm "${coDau}" ra nhầm ${khongRa.filter((id) => b.includes(id))}`);
  // Tên trước, rồi từ khóa, rồi lời tả, rồi phần còn lại
  const thuong = (x) => ` ${x.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ')} `;
  const hang = timKiem(STYLES, coDau).map((s) => [[s.nameVi, s.tenAnh], s.tuKhoaVi ?? [], [s.summaryVi], ['']].findIndex((t, i) => i === 3 || t.some((x) => thuong(x ?? '').includes(thuong(coDau)))));
  can(hang.every((h, i) => !i || hang[i - 1] <= h), `tìm "${coDau}": thứ tự không theo tên, từ khóa, lời tả (${hang.join('')})`);
}
can(ma('sức khoẻ').join() === ma('sức khỏe').join(), 'hai cách bỏ dấu "khoẻ" và "khỏe" ra khác nhau');

if (loi.length) {
  console.error(`Dữ liệu có ${loi.length} lỗi:\n- ${loi.join('\n- ')}`);
  process.exit(1);
}
const dem = (c) => STYLES.filter((s) => s.category === c).length;
console.log(`Dữ liệu đạt: ${STYLES.length} mẫu đang hiện (${NHOM.map((c) => `${c} ${dem(c)}`).join(', ')}), ${Object.keys(TAM_AN).length} mẫu tạm ẩn.`);
