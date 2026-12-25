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

for (const [khongDau, coDau] of [['ban do', 'bản đồ'], ['so lieu', 'số liệu'], ['quang cao', 'quảng cáo'], ['dong ho', 'Đồng hồ']]) {
  const a = timKiem(STYLES, khongDau).map((s) => s.id);
  can(a.length && a.join() === timKiem(STYLES, coDau).map((s) => s.id).join(), `tìm "${khongDau}" khác "${coDau}"`);
}

if (loi.length) {
  console.error(`Dữ liệu có ${loi.length} lỗi:\n- ${loi.join('\n- ')}`);
  process.exit(1);
}
const dem = (c) => STYLES.filter((s) => s.category === c).length;
console.log(`Dữ liệu đạt: ${STYLES.length} mẫu đang hiện (${NHOM.map((c) => `${c} ${dem(c)}`).join(', ')}), ${Object.keys(TAM_AN).length} mẫu tạm ẩn.`);
