import MAU from 'virtual:mau-hinh';
import { STYLES } from '../data/library';

const VI_TRI = new Map(STYLES.map((s, i) => [s.id, i * 3]));

/**
 * Nền tối ánh theo màu chính của mẫu. `dam` từ 0 đến 1: phần màu của mẫu pha vào nền.
 * Hình ngoài kho và mẫu tự thêm không đọc được màu thì nền trung tính.
 */
export function mauNen(id: string, dam: number): string {
  const i = VI_TRI.get(id);
  const hex = i === undefined ? '' : MAU.slice(i, i + 3);
  const mau = /^[0-9a-f]{3}$/.test(hex) ? [...hex].map((c) => parseInt(c, 16) * 17) : [60, 60, 66];
  return `rgb(${mau.map((x, k) => Math.round(x * dam + [9, 9, 11][k] * (1 - dam))).join(' ')})`;
}
