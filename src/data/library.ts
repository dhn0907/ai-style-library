import { STYLES as GOC, type StyleItem } from './styles.ts';
import { TIENG_VIET } from './tieng-viet.ts';
import { KET_QUA_THU } from './ket-qua-thu.ts';

/** Bản gốc theo id: dùng khi xuất STYLE.md để nội dung không đổi theo bản dịch. */
export const GOC_THEO_ID = new Map(GOC.map((s) => [s.id, s]));

/** Dữ liệu cho giao diện: bản gốc phủ thêm tiếng Việt, hình riêng và kết quả thử. */
export const STYLES: StyleItem[] = GOC.map((s) => {
  const vi = TIENG_VIET[s.id];
  return {
    ...s,
    nameVi: vi?.ten || s.nameVi,
    summaryVi: vi?.moTa || s.summaryVi,
    // Bỏ số đếm viết cứng trong tên nhóm, vd "(36 Styles)"
    subCategory: s.subCategory.replace(/\s*\(\d+ Styles\)$/, ''),
    previewUrl: vi?.bangMau ? '' : vi?.hinh || s.previewUrl,
    tenAnh: vi?.tenAnh || s.nameEn,
    tuKhoaVi: vi?.tuKhoa,
    bangMau: vi?.bangMau,
    ketQuaThu: KET_QUA_THU[s.id],
  };
});
