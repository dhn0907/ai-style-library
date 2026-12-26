// Những gì người xem thấy đầu tiên ở "Tất cả". Muốn đổi thì sửa id ở đây; check:data kiểm lại các điều kiện bên dưới.
import type { StyleItem } from './styles.ts';

/**
 * Mẫu nổi bật ở đầu trang: khung ngang, có clip trong kho, không có logo hãng thật.
 * Mỗi mẫu có ảnh bìa lớn ở public/noi-bat/<id>.webp, là khung hình đầu của clip để clip đè lên không bị nháy:
 * ffmpeg -i public/demos/<id>.mp4 -frames:v 1 dau.png && cwebp -q 74 dau.png -o public/noi-bat/<id>.webp   (dưới 80 KB, nặng hơn thì hạ -q)
 */
export const MAU_NOI_BAT = ['cv-chocolate-ribbon', 'm3-earth-block', 'pt-luot-doc-hang-tuong', 'cv-painted-pots', 'ks-wood-marquetry'];
export const biaNoiBat = (id: string) => `/noi-bat/${id}.webp`;

/** 12 thẻ đầu của "Tất cả" khi chưa lọc: xen clip với ảnh, khung dọc với khung ngang, đủ các nhóm, hình trong kho, không logo hãng thật. */
export const THE_DAU = [
  'bh-nguyen-lieu-bung',
  'pt-giay-cuon',
  'as-paper-popup-map',
  'gp-ho-boi-nang-gat',
  'cv-treasure-island',
  'anh-hoat-hinh-3d-mat-to',
  'lo-tilt-shift-town',
  'gp-anh-trong-chu',
  'bh-song-day',
  'gp-can-phong-trong-mon-an',
  'm3-planet-cutaway',
  'mo-bieu-tuong-app',
];

/** Đưa các mẫu trong THE_DAU lên đầu, phần còn lại giữ nguyên thứ tự. Chỉ dùng khi chưa lọc, chưa tìm. */
export function xepTrangDau(ds: StyleItem[]): StyleItem[] {
  const theoId = new Map(ds.map((s) => [s.id, s]));
  const dau = THE_DAU.map((id) => theoId.get(id)).filter((s): s is StyleItem => Boolean(s));
  const daCo = new Set(dau);
  return [...dau, ...ds.filter((s) => !daCo.has(s))];
}
