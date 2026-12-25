import type { StyleItem } from '../data/styles.ts';
import { boDau, boNhoTang, timMau } from './tim-loi.js';

export { boDau };

const TEN_NHOM: Record<StyleItem['category'], string> = {
  custom: 'Tự sáng tạo',
  image: 'Ảnh AI',
  video: 'Video AI',
  explainer: 'Explainer 3D giải thích',
  artmotion: 'Art Motion hội họa',
  stickman: 'Stickman người que',
};

/** Các trường xếp theo độ quan trọng: tên, từ khóa, lời tả, hợp với việc gì, phần còn lại (luôn để cuối). */
const tangCua = boNhoTang<StyleItem>((s) => [
  [s.nameVi, s.nameEn, s.tenAnh ?? '', s.tag],
  [...(s.tuKhoaVi ?? []), ...s.keywords],
  [s.summaryVi],
  s.bestFor,
  [TEN_NHOM[s.category], s.subCategory, s.sourceRepo, ...s.compatibleTools],
]);

/**
 * Gõ có dấu thì khớp đúng dấu trước, không có mới bỏ dấu. Gõ không dấu tìm được mọi cách viết có dấu.
 * Kết quả xếp theo nơi khớp: tên, từ khóa, lời tả, phần còn lại; sau đó tới mẫu cùng ý.
 * Từ cùng nghĩa ("review" = "người dùng thật") và khung dọc/ngang khai ở src/data/y-tim.js.
 */
export const timKiem = (items: StyleItem[], query: string): StyleItem[] => timMau(items, query, tangCua);
