// Ảnh bìa của mẫu trong kho và màu chính của nó. Chỉ chạy lúc build (vite.config.ts), trình duyệt không tải sharp.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const PUBLIC = path.join(import.meta.dirname, '../../public');

/** Đường dẫn file bìa; hình nằm ngoài kho hoặc mẫu vẽ bằng code thì trả về undefined. `lon`: ưu tiên bản lớn của ảnh. */
export function fileBia(s, lon = false) {
  const u = lon && !s.demoVideoUrl ? s.previewUrl || s.biaUrl : s.biaUrl || s.previewUrl;
  if (!u?.startsWith('/') || s.customDemo) return;
  const f = path.join(PUBLIC, u);
  return fs.existsSync(f) ? f : undefined;
}

/** Màu chiếm nhiều nhất trong hình, có ưu tiên màu tươi hơn màu xám: [r, g, b]. */
export async function mauChinh(file) {
  const { data } = await sharp(file).resize(40, 40, { fit: 'fill' }).flatten({ background: '#fff' }).toColourspace('srgb').raw().toBuffer({ resolveWithObject: true });
  const o = new Map();
  for (let i = 0; i < data.length; i += 3) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    const nang = 1 + (2 * (Math.max(r, g, b) - Math.min(r, g, b))) / 255;
    const k = ((r >> 5) << 6) | ((g >> 5) << 3) | (b >> 5);
    const c = o.get(k) ?? [0, 0, 0, 0];
    o.set(k, [c[0] + r * nang, c[1] + g * nang, c[2] + b * nang, c[3] + nang]);
  }
  const [r, g, b, n] = [...o.values()].sort((x, y) => y[3] - x[3])[0];
  return [r / n, g / n, b / n].map(Math.round);
}

/** Làm việc cho cả danh sách, mỗi lúc vài việc, giữ đúng thứ tự. */
export async function lanLuot(ds, viec, cungLuc = 8) {
  const kq = new Array(ds.length);
  let i = 0;
  await Promise.all(Array.from({ length: cungLuc }, async () => { for (let n; (n = i++) < ds.length; ) kq[n] = await viec(ds[n], n); }));
  return kq;
}
