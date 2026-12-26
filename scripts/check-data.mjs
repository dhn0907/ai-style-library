#!/usr/bin/env node
// Kiểm dữ liệu thư viện: npm run check:data (cần Node 22.18 trở lên để đọc thẳng file .ts)
import fs from 'node:fs';
import path from 'node:path';
import { STYLES as CHINH } from '../src/data/styles.ts';
import { GOC, STYLES, TAT_CA } from '../src/data/library.ts';
import { CLIP_NANG, DEMO_CU, GIONG, TAM_AN } from '../src/data/demo.ts';
import { copyChoAi } from '../src/utils/copyChoAi.ts';
import { fileCuaMau } from '../src/utils/taiMau.ts';
import { TIENG_VIET } from '../src/data/tieng-viet.ts';
import { KET_QUA_THU } from '../src/data/ket-qua-thu.ts';
import { timKiem } from '../src/utils/search.ts';
import { tinhGanGiong, kieuTheHien } from '../src/utils/ganGiong.ts';
import { KIEU } from '../src/data/kieu-the-hien.ts';
import { xepXen } from '../src/utils/xepXen.ts';
import { mauMoi } from '../src/utils/moiThem.ts';
import { ANH_ATLAS } from '../src/data/anh-atlas.ts';
import { NHOM_CON, NHOM_CUA_MAU } from '../src/data/nhom-con.ts';
import { CHON_NHOM, NHOM_NHU_CAU, nhomNhuCau } from '../src/data/nhom-nhu-cau.ts';
import { TI_LE } from '../src/data/ti-le-hinh.ts';
import { MAU_NOI_BAT, THE_DAU, biaNoiBat, xepTrangDau } from '../src/data/trang-dau.ts';
import { tiLeCuaFile } from './lib/kich-thuoc.mjs';
import { taoDanhMuc } from './lib/danh-muc.mjs';
import mcp from '../api/mcp.js';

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
  for (const u of [s.previewUrl, s.biaUrl, s.demoVideoUrl, s.clipDayDu, s.demoTrangUrl, s.demoMaUrl, s.fileTai?.clip, s.fileTai?.anh])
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
can(STYLES.length === GOC.length - Object.keys(TAM_AN).length - Object.keys(GIONG).length, 'số mẫu đang hiện không bằng tổng trừ số tạm ẩn và số cất vì trùng');
const dangHien = new Set(STYLES.map((s) => s.id));
for (const [cat, giu] of Object.entries(GIONG)) {
  can(ids.has(cat) && !(cat in TAM_AN), `GIONG: ${cat} không tồn tại hoặc đã nằm trong TAM_AN`);
  can(dangHien.has(giu), `GIONG: ${cat} trỏ tới ${giu} là mẫu không hiện`);
}
for (const s of STYLES) {
  can(s.previewUrl || s.demoVideoUrl || s.customDemo, `[${s.id}] đang hiện nhưng chưa có demo: thêm demo hoặc đưa vào TAM_AN`);
  can(fileCuaMau(s).length, `[${s.id}] không có file để tải`);
  const doan = copyChoAi(s, 'https://vi-du.vn', true);
  can(doan.includes('[CHỦ ĐỀ CỦA BẠN]') && doan.includes(s.nameVi) && doan.includes(`https://vi-du.vn/styles/${s.id}/STYLE.md`) && (doan.match(/: https:\/\//g) ?? []).length >= 2, `[${s.id}] đoạn "Copy cho AI" thiếu phần`);
}
// Thẻ hiện bìa nhẹ trước rồi mới tải clip: mẫu nào cũng phải có bìa tĩnh, file không được vượt cỡ
const co = (u) => (u?.startsWith('/') && fs.existsSync(path.join(root, 'public', u)) ? fs.statSync(path.join(root, 'public', u)).size : 0);
const webpDong = (u) => fs.readFileSync(path.join(root, 'public', u)).subarray(0, 40).includes('ANIM');
for (const s of STYLES) {
  const o = `[${s.id}]`;
  const bia = s.biaUrl || s.previewUrl;
  // 12 clip veo- ở GitHub không ghi giấy phép nên không trích bìa; mẫu customDemo vẽ bằng code
  if (!s.id.startsWith('veo-') && !s.customDemo) can(bia, `${o} thiếu ảnh bìa tĩnh (previewUrl hoặc biaUrl)`);
  can(!/\.gif(\?|$)/i.test(bia) && !(co(bia) && /\.webp$/.test(bia) && webpDong(bia)), `${o} ảnh bìa phải là ảnh tĩnh: ${bia}`);
  const tran = bia.startsWith('/demos/') && !DEMO_CU[s.id] ? 40_000 : 80_000;
  can(co(bia) <= tran, `${o} ảnh bìa ${co(bia)} byte, cần dưới ${tran}: ${bia}`);
  can(co(s.demoVideoUrl) < (CLIP_NANG.has(s.id) ? 900_000 : 500_000), `${o} clip trên thẻ quá cỡ: ${co(s.demoVideoUrl)} byte`);
  can(co(s.clipDayDu) <= 3_000_000, `${o} clip đủ dài quá 3 MB: ${co(s.clipDayDu)} byte`);
}
for (const id of CLIP_NANG) can(ids.has(id) && co(`/demos/${id}.mp4`) >= 500_000, `CLIP_NANG có id không còn cần: ${id}`);
const coTen = new Set([...TAT_CA.flatMap((s) => [s.demoVideoUrl, s.clipDayDu, s.fileTai?.clip])]);
for (const f of fs.readdirSync(path.join(root, 'public/demos')))
  if (f.endsWith('.mp4') && !coTen.has(`/demos/${f}`)) can(co(`/demos/${f}`) < 500_000, `clip quá 500 KB: ${f}`);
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
  ['so sanh', 'so sánh', 'ev-globaldata-3d-scale', []],
  ['ban hang', 'bán hàng', 'veo-koc-product-review', []],
  ['quang cao', 'quảng cáo', 'veo-apple-product-commercial', []],
  ['san pham', 'sản phẩm', 'cb-sunlit-coastal-product-blitz', []],
  ['phoi do', 'phối đồ', 'ai-vid-ugc-handheld-9x16', []],
  ['thu cung', 'thú cưng', 'ai-vid-crystal-emotion-35mm', []],
  ['qua tang', 'quà tặng', 'ai-vid-crystal-emotion-35mm', []],
  ['thoi trang', 'thời trang', 'cb-y2k-streetwear-sticker-collage-style', []],
  ['my pham', 'mỹ phẩm', 'cb-sunlit-coastal-product-blitz', []],
  ['do an', 'đồ ăn', 'es-dark-showroom-3d', []],
  ['tai chinh', 'tài chính', 'ev-wealth-compounding', []],
  ['suc khoe', 'sức khỏe', 'ev-pharma-moa-whiteboard', []],
  ['y te', 'y tế', 'ev-clinical-procedure-3d', []],
  ['giao duc', 'giáo dục', 'boss-mascot-owl-explainer', []],
  ['cong nghe', 'công nghệ', 'ev-coldfusion-empire', []],
  ['lich su', 'lịch sử', 'stickman-a5', []],
  ['ban do', 'bản đồ', 'as-paper-popup-map', []],
  ['so lieu', 'số liệu', 'ev-stat-chart-race', []],
  ['dong ho', 'Đồng hồ', 'art-23-dali', []],
  ['gap giay', 'gấp giấy', 'anh-gap-giay', []],
  ['mau nuoc', 'màu nước', 'anh-mau-nuoc-trong', []],
  ['bao bi', 'bao bì', 'anh-gom-men-lam', []],
  ['ban ve', 'bản vẽ', 'anh-ban-ve-ky-thuat', []],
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

// Gõ theo ý: khung dọc/ngang và từ cùng nghĩa (src/data/y-tim.js), có dấu hay không đều ra như nhau
for (const [a, b] of [['video doc', 'video dọc'], ['review san pham', 'review sản phẩm'], ['ban hang', 'bán hàng'], ['cam san pham noi', 'cầm sản phẩm nói'], ['mo hop', 'mở hộp']])
  can(ma(b).length && ma(b).every((id) => ma(a).includes(id)), `tìm "${a}" thiếu mẫu mà "${b}" có`);
const docNgang = (q, tyLe) => {
  const kq = timKiem(STYLES, q);
  can(kq.every((s) => s.aspectRatio.includes(tyLe) && s.category !== 'image'), `tìm "${q}" ra mẫu không đúng khung ${tyLe}`);
  const thieu = STYLES.filter((s) => s.category === 'video' && s.aspectRatio.includes(tyLe) && !kq.includes(s));
  can(!thieu.length, `tìm "${q}" thiếu ${thieu.map((s) => s.id)}`);
};
docNgang('video dọc', '9:16');
docNgang('video ngang', '16:9');
const nhomBan = STYLES.filter((s) => ['Bán hàng & người thật', 'Quảng cáo & mở hộp'].includes(s.subCategory)).map((s) => s.id);
for (const q of ['bán hàng', 'video bán hàng', 'affiliate']) can(nhomBan.every((id) => ma(q).includes(id)), `tìm "${q}" thiếu ${nhomBan.filter((id) => !ma(q).includes(id))}`);
const nguoiThat = STYLES.filter((s) => s.subCategory === 'Bán hàng & người thật').map((s) => s.id);
for (const q of ['review sản phẩm', 'review', 'koc']) can(nguoiThat.every((id) => ma(q).includes(id)), `tìm "${q}" thiếu ${nguoiThat.filter((id) => !ma(q).includes(id))}`);
for (const [q, id] of [['review sản phẩm', 'bh-selfie-khoe'], ['trước sau', 'bh-truoc-sau-lau'], ['trước/sau', 'bh-truoc-sau-lau'], ['mở hộp', 'bh-mo-hop-tu-tren'], ['thử đồ', 'bh-xoay-doi-do'], ['cận cảnh sản phẩm', 'bh-dung-hinh-giot-nuoc'], ['video dọc mỹ phẩm', 'bh-giot-serum'], ['đồ ăn', 'bh-rot-boc-hoi']])
  can(ma(q).slice(0, 12).includes(id), `tìm "${q}": ${id} không nằm trong 12 mẫu đầu`);
// Một chữ thì lấy trọn chữ: "son" là son môi, không ra mẫu chỉ có chữ "song"
can(ma('son')[0] === 'bh-quet-son' && ma('son').length < 80, `tìm "son" ra ${ma('son').length} mẫu, đầu tiên là ${ma('son')[0]}`);

// Nhóm con của Ảnh AI và Video AI: chỉ dùng các nhóm đã gom, nhóm nào cũng có mẫu
for (const [loai, nhom] of Object.entries(NHOM_CON)) {
  can(nhom.length >= 5 && nhom.length <= 7, `${loai}: ${nhom.length} nhóm con, cần 5-7`);
  for (const s of TAT_CA) if (s.category === loai) can(nhom.includes(s.subCategory), `[${s.id}] nhóm con lạ "${s.subCategory}": thêm mẫu vào nhom-con.ts`);
  for (const n of nhom) can(STYLES.some((s) => s.category === loai && s.subCategory === n), `${loai}: nhóm con "${n}" không có mẫu nào`);
}
for (const id of Object.keys(NHOM_CUA_MAU)) can(ids.has(id), `nhom-con.ts có id không tồn tại: ${id}`);

// Nhóm trên web: mẫu nào đang hiện cũng có đúng một nhóm, id ghi tay có thật và không ghi hai lần
const ghiTay = Object.values(CHON_NHOM).flatMap((x) => x.trim().split(/\s+/));
for (const id of ghiTay) can(ids.has(id), `nhom-nhu-cau.ts có id không tồn tại: ${id}`);
can(new Set(ghiTay).size === ghiTay.length, `nhom-nhu-cau.ts ghi hai lần: ${ghiTay.filter((x, i) => ghiTay.indexOf(x) !== i)}`);
for (const s of STYLES) can(nhomNhuCau(s), `[${s.id}] chưa có nhóm trên web: ghi vào CHON_NHOM trong nhom-nhu-cau.ts`);
for (const n of NHOM_NHU_CAU) can(STYLES.filter((s) => nhomNhuCau(s) === n.id).length >= 20, `nhóm "${n.ten}" có quá ít mẫu`);

// Mẫu ở file dữ liệu riêng phải ghi ngày thêm để bộ lọc "Mới thêm" thấy được
const chinh = new Set(CHINH.map((s) => s.id));
for (const s of GOC) {
  if (!chinh.has(s.id)) can(s.ngayThem, `[${s.id}] thiếu ngayThem (YYYY-MM-DD)`);
  if (s.ngayThem) can(/^\d{4}-\d{2}-\d{2}$/.test(s.ngayThem) && new Date(s.ngayThem).toISOString().startsWith(s.ngayThem), `[${s.id}] ngayThem sai: ${s.ngayThem}`);
}
const moi = mauMoi(STYLES);
const cuoi = STYLES.map((s) => s.ngayThem ?? '').sort().at(-1);
can(moi.size && moi.size < STYLES.length, `bộ lọc "Mới thêm" có ${moi.size} mẫu`);
can(STYLES.every((s) => s.ngayThem !== cuoi || moi.has(s.id)), 'bộ lọc "Mới thêm" thiếu mẫu của lần bổ sung gần nhất');

// Tên quen thuộc còn bản quyền chỉ được nằm trong từ khóa
const TEN_RIENG = /pixar|disney|ghibli|marvel|lego|pop mart|polaroid|kodak|wes anderson|kar-wai|tintin|herg|zikai|gatsby|hokusai|nintendo|\bnes\b/i;
for (const s of ANH_ATLAS) for (const f of ['nameVi', 'nameEn', 'summaryVi', 'stylePrompt', 'tag']) can(!TEN_RIENG.test(s[f]), `[${s.id}] ${f} có tên riêng: ${s[f].match(TEN_RIENG)?.[0]}`);

// Mẫu gần giống: đủ 4, không lặp, không trỏ về chính nó hay mẫu đang ẩn
const hien = new Set(STYLES.map((s) => s.id));
for (const [id, ds] of Object.entries(tinhGanGiong(STYLES))) can(ds.length === 4 && new Set(ds).size === 4 && !ds.includes(id) && ds.every((x) => hien.has(x)), `[${id}] mẫu gần giống sai: ${ds}`);

// Kiểu thể hiện: id có thật; mẫu Explainer đã ghi kiểu phải ra toàn mẫu cùng kiểu; giả như chưa ghi (mẫu mới) thì phần lớn vẫn đoán đúng
const exp = STYLES.filter((s) => s.category === 'explainer').map((s) => s.id);
const coKieu = new Set(Object.values(KIEU).flatMap((x) => x.split(' ')));
const idKieu = new Set(exp.map((id) => id.replace(/^ev-/, '')));
for (const id of coKieu) can(idKieu.has(id), `kieu-the-hien.ts: không có mẫu Explainer "${id}"`);
const kieu = new Map(kieuTheHien(STYLES).map((k, i) => [STYLES[i].id, k]));
const chung = (a, b) => [...(kieu.get(a) ?? [])].some((k) => kieu.get(b)?.has(k));
const gan = tinhGanGiong(STYLES);
const daGhi = exp.filter((id) => coKieu.has(id.replace(/^ev-/, '')));
for (const id of daGhi) can(gan[id].every((x) => chung(id, x)), `[${id}] gợi ý khác kiểu thể hiện: ${gan[id].filter((x) => !chung(id, x))}`);
for (const id of exp) can(coKieu.has(id.replace(/^ev-/, '')), `[${id}] chưa ghi kiểu thể hiện trong kieu-the-hien.ts`);
// Đoán kiểu bằng chữ chỉ là dự phòng cho mẫu quên ghi kiểu. Giấu lần lượt từng phần bảy số mẫu để đo trên mọi mẫu, không lệ thuộc 15 mẫu rơi trúng.
// Kho không còn mẫu sinh đôi nên đoán khó hơn trước (đo 25/12/2026: khoảng 6/10 gợi ý đúng kiểu).
let dungKieu = 0;
for (let r = 0; r < 7; r++) {
  const giau = new Set(daGhi.filter((_, i) => i % 7 === r));
  const nhuMoi = tinhGanGiong(STYLES, 4, giau);
  for (const id of giau) dungKieu += nhuMoi[id].filter((x) => chung(id, x)).length / (daGhi.length * 4);
}
can(dungKieu > 0.55, `mẫu Explainer chưa ghi kiểu: chỉ ${Math.round(dungKieu * 100)}% gợi ý đúng kiểu`);

// Thứ tự thẻ: không quá 2 thẻ liền nhau cùng cảnh; "Mới thêm" xen nhóm cả khi có thêm lô Explainer mới
const dai = (ds, khoa) => ds.reduce(([max, n, t], s) => { const k = khoa(s); const m = k && k === t ? n + 1 : k ? 1 : 0; return [Math.max(max, m), m, k]; }, [0, 0])[0];
const nhomThe = (s) => `${s.category}/${s.subCategory}`;
const cungBo = (a, b) => a.length === b.length && new Set(a).size === a.length && b.every((s) => a.includes(s));
for (const [ten, ds] of [['Tất cả', STYLES], ['Ảnh AI', STYLES.filter((s) => s.category === 'image')]]) {
  const x = xepXen(ds);
  can(cungBo(x, ds), `${ten}: xếp xen làm mất hoặc lặp thẻ`);
  can(dai(x, (s) => s.canh) <= 2, `${ten}: ${dai(x, (s) => s.canh)} thẻ liền nhau cùng cảnh`);
}
const dsMoi = STYLES.filter((s) => moi.has(s.id));
const loMoi = STYLES.filter((s) => s.category === 'explainer' && !moi.has(s.id)).slice(0, 20);
for (const ds of [dsMoi, [...dsMoi, ...loMoi]]) {
  const x = xepXen(ds, true);
  can(cungBo(x, ds), '"Mới thêm": xếp xen làm mất hoặc lặp thẻ');
  can(dai(x, nhomThe) === 1, `"Mới thêm": ${dai(x, nhomThe)} thẻ liền nhau cùng nhóm`);
}
// Đếm cả Explainer mới có thật lẫn lô ghép giả: trang đầu của "Mới thêm" phải thấy được nhóm trọng tâm này
for (const ds of [dsMoi, [...dsMoi, ...loMoi]])
  can(xepXen(ds, true).slice(0, 24).filter((s) => s.category === 'explainer').length >= 4, '"Mới thêm": lô Explainer mới bị đẩy khỏi trang đầu');

// Khung thẻ dựng theo tỉ lệ ghi sẵn: thiếu hoặc sai thì thẻ bị cắt hình hay nhảy trang
const lechTiLe = STYLES.filter((s) => {
  if (s.customDemo) return false;
  const u = s.demoVideoUrl || s.biaUrl || s.previewUrl;
  return !TI_LE.has(s.id) || (u.startsWith('/') && fs.existsSync(path.join(root, 'public', u)) && tiLeCuaFile(fs.readFileSync(path.join(root, 'public', u))) !== TI_LE.get(s.id));
}).map((s) => s.id);
can(!lechTiLe.length, `ti-le-hinh.ts thiếu hoặc sai tỉ lệ của ${lechTiLe.length} mẫu (${lechTiLe.slice(0, 3).join(', ')}): chạy node scripts/tao-ti-le.mjs`);

// Trang đầu: mẫu nổi bật và 12 thẻ đầu
const theoIdHien = new Map(STYLES.map((s) => [s.id, s]));
const trongKho = (s) => [s.biaUrl || s.previewUrl, s.demoVideoUrl].every((u) => !u || u.startsWith('/')) && Boolean(s.biaUrl || s.previewUrl);
for (const id of [...MAU_NOI_BAT, ...THE_DAU]) can(theoIdHien.has(id) && trongKho(theoIdHien.get(id)), `trang-dau.ts: ${id} không hiện trên web hoặc hình không nằm trong kho`);
can(MAU_NOI_BAT.length === 5 && new Set(MAU_NOI_BAT).size === 5, 'trang-dau.ts: cần đúng 5 mẫu nổi bật khác nhau');
for (const id of MAU_NOI_BAT) {
  const c = co(biaNoiBat(id));
  can(c > 0 && c <= 82_000, `mẫu nổi bật ${id}: thiếu ảnh bìa public${biaNoiBat(id)} hoặc quá 80 KB (${c} byte)`);
  can(theoIdHien.get(id)?.demoVideoUrl && TI_LE.get(id) > 1.5, `mẫu nổi bật ${id}: phải có clip khung ngang`);
}
const dauTrang = THE_DAU.map((id) => theoIdHien.get(id)).filter(Boolean);
can(dauTrang.length === 12 && new Set(THE_DAU).size === 12, 'trang-dau.ts: cần đúng 12 thẻ đầu khác nhau');
can(new Set(dauTrang.map(nhomNhuCau)).size >= 7, '12 thẻ đầu: cần ít nhất 7 nhóm khác nhau');
can(dauTrang.every((s, i) => !i || !s.demoVideoUrl !== !dauTrang[i - 1].demoVideoUrl), '12 thẻ đầu: phải xen clip với ảnh');
can([(t) => t < 1, (t) => t > 1].every((f) => dauTrang.filter((s) => f(TI_LE.get(s.id))).length >= 4), '12 thẻ đầu: cần ít nhất 4 khung dọc và 4 khung ngang');
{
  const x = xepTrangDau(xepXen(STYLES));
  can(cungBo(x, STYLES) && THE_DAU.every((id, i) => x[i].id === id), 'Tất cả: xếp trang đầu làm mất, lặp thẻ hoặc sai thứ tự');
  can(dai(x, (s) => s.canh) <= 2, `Tất cả sau khi xếp trang đầu: ${dai(x, (s) => s.canh)} thẻ liền nhau cùng cảnh`);
}

// Danh mục cho AI đọc phải khớp dữ liệu và có đủ tiếng Việt cho mọi mẫu đang hiện
const pub = (f) => (fs.existsSync(path.join(root, 'public', f)) ? fs.readFileSync(path.join(root, 'public', f), 'utf8') : '');
const danhMuc = taoDanhMuc();
const cu = [...danhMuc].filter(([f, nd]) => pub(f) !== nd).map(([f]) => f);
can(!cu.length, `${cu.length} file danh mục cho AI đã cũ (${cu.slice(0, 3).join(', ')}): chạy node scripts/generate-ai-native.mjs`);
// Mẫu cất vì trùng kiểu: giữ file cũ để link đã đưa cho AI trước đây không chết
for (const f of fs.readdirSync(path.join(root, 'public/s'))) can(danhMuc.has(`s/${f}`) || f.replace(/\.md$/, '') in GIONG, `public/s/${f} là của mẫu không còn hiện`);
const llms = pub('llms.txt');
const muc = new Map(JSON.parse(pub('styles-index.json') || '[]').map((s) => [s.id, s]));
can(muc.size === STYLES.length, `styles-index.json có ${muc.size} mẫu, web có ${STYLES.length}`);
for (const s of STYLES) {
  const md = pub(`s/${s.id}.md`);
  const m = muc.get(s.id);
  can(m?.nameVi === s.nameVi && m?.summaryVi === s.summaryVi && coDauViet(m?.summaryVi ?? '') && m?.keywordsVi?.length >= 2, `[${s.id}] styles-index.json thiếu tên, lời tả hoặc từ khóa tiếng Việt`);
  can(llms.includes(s.nameVi) && llms.includes(s.summaryVi), `[${s.id}] llms.txt thiếu tên hoặc lời tả tiếng Việt`);
  can(md.includes(s.nameVi) && md.includes(s.summaryVi), `[${s.id}] s/${s.id}.md thiếu tên hoặc lời tả tiếng Việt`);
}
const goiMcp = (name, args) => {
  let kq;
  const res = { setHeader() {}, status: () => ({ json: (j) => (kq = j), end() {} }) };
  mcp({ method: 'POST', body: { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } } }, res);
  return kq?.result?.content?.[0]?.text ?? '';
};
for (const [q, id] of [['người que', 'stickman-a1'], ['nguoi que', 'stickman-a1'], ['tiền sử', 'art-01-cave'], ['bản đồ báo chí', 'as-paper-popup-map'], ['gap giay', 'anh-gap-giay'], ['vox', 'as-paper-popup-map'], ['review sản phẩm', 'bh-selfie-khoe'], ['video doc ban hang', 'bh-selfie-khoe']])
  can(JSON.parse(goiMcp('search_styles', { query: q, limit: 20 }) || '[]').some((s) => s.id === id), `api/mcp.js tìm "${q}" không ra ${id}`);
can(goiMcp('get_style_spec', { id: 'art-01-cave' }).includes('Tranh hang động tiền sử'), 'api/mcp.js get_style_spec thiếu tên tiếng Việt');

if (loi.length) {
  console.error(`Dữ liệu có ${loi.length} lỗi:\n- ${loi.join('\n- ')}`);
  process.exit(1);
}
const dem = (c) => STYLES.filter((s) => s.category === c).length;
console.log(`Dữ liệu đạt: ${STYLES.length} mẫu đang hiện (${NHOM.map((c) => `${c} ${dem(c)}`).join(', ')}), ${Object.keys(TAM_AN).length} mẫu tạm ẩn, ${Object.keys(GIONG).length} mẫu cất vì trùng kiểu.`);
