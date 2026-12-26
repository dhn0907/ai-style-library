// Thẻ og và ảnh 1200x630 cho link gửi qua Zalo, Facebook. Chạy lúc build (vite.config.ts), ghi thẳng vào dist.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import { fileBia, lanLuot, mauChinh } from './hinh-bia.mjs';

// Bản xem trước của Vercel dùng địa chỉ của chính nó, để thử link được trước khi lên web thật
export const GOC_WEB = process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'https://ai-style-library.vercel.app';
export const ANH_CHUNG = '/og-chung.jpg';
const TRANG_CHU = {
  ten: 'AI Style Library: chọn đúng phong cách, để AI dựng tác phẩm',
  moTa: 'Xem mẫu hình và video thật, chọn kiểu mình thích rồi bấm Copy cho AI.',
  duong: '/',
  anh: ANH_CHUNG,
};

const an = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function the({ ten, moTa, duong, anh, taiTruoc }) {
  const meta = (k, v, loai = 'property') => `<meta ${loai}="${k}" content="${an(v)}" />`;
  return [
    `<title>${an(duong === '/' ? ten : `${ten} | AI Style Library`)}</title>`,
    meta('description', moTa, 'name'),
    meta('og:type', 'website'),
    meta('og:site_name', 'AI Style Library'),
    meta('og:locale', 'vi_VN'),
    meta('og:title', ten),
    meta('og:description', moTa),
    meta('og:url', GOC_WEB + duong),
    meta('og:image', GOC_WEB + anh),
    meta('og:image:type', 'image/jpeg'),
    meta('og:image:width', '1200'),
    meta('og:image:height', '630'),
    meta('og:image:alt', ten),
    meta('twitter:card', 'summary_large_image', 'name'),
    meta('twitter:title', ten, 'name'),
    meta('twitter:description', moTa, 'name'),
    meta('twitter:image', GOC_WEB + anh, 'name'),
    ...(taiTruoc ? [`<link rel="preload" as="image" href="${an(taiTruoc)}" />`] : []),
  ].join('\n    ');
}

const CHO = /<title>[\s\S]*?<\/title>/;
/** Thẻ của trang chủ, thay vào chỗ <title> trong index.html. */
export const theTrangChu = (html) => html.replace(CHO, () => `<!--the-->${the(TRANG_CHU)}<!--/the-->`);

/** Hình hiện trọn, không cắt, trên nền là màu chính của hình. Dưới 200 KB. */
async function veAnh(s, ra) {
  const [r, g, b] = await mauChinh(fileBia(s));
  const hinh = sharp(fileBia(s, true)).flatten({ background: '#fff' }).resize(1200, 630, { fit: 'contain', background: { r, g, b }, kernel: 'lanczos3' });
  let anh;
  for (const quality of [84, 72, 58, 44]) {
    anh = await hinh.clone().jpeg({ quality }).toBuffer();
    if (anh.length < 195_000) break;
  }
  fs.writeFileSync(ra, anh);
}

/** Ghi dist/m/<id>/index.html và dist/og/<id>.jpg. Mẫu đã cất (`giong`: id cất → id giữ) cũng có trang, trỏ tới mẫu giữ lại. */
export async function ghiTheChiaSe(dist, styles, giong) {
  const goc = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  if (!/<!--the-->[\s\S]*<!--\/the-->/.test(goc)) throw new Error('index.html thiếu chỗ đặt thẻ og');
  fs.mkdirSync(path.join(dist, 'og'), { recursive: true });
  const trang = new Map();
  await lanLuot(
    styles,
    async (s) => {
      const bia = fileBia(s);
      if (bia) await veAnh(s, path.join(dist, 'og', `${s.id}.jpg`));
      trang.set(s.id, { ten: s.nameVi, moTa: s.summaryVi, duong: `/m/${s.id}`, anh: bia ? `/og/${s.id}.jpg` : ANH_CHUNG, taiTruoc: bia && (s.biaUrl || s.previewUrl) });
    },
    os.availableParallelism(),
  );
  const ghi = (id, t) => {
    const thu = path.join(dist, 'm', id);
    fs.mkdirSync(thu, { recursive: true });
    fs.writeFileSync(path.join(thu, 'index.html'), goc.replace(/<!--the-->[\s\S]*<!--\/the-->/, () => the(t)));
  };
  for (const [id, t] of trang) ghi(id, t);
  for (const [cat, giu] of Object.entries(giong)) if (trang.has(giu) && !trang.has(cat)) ghi(cat, trang.get(giu));
}
