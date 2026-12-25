import { STYLES as STYLES_GOC, type StyleItem } from './styles.ts';
import { EXPLAINER_MOI } from './mau-explainer-moi.ts';
import { TIENG_VIET } from './tieng-viet.ts';
import { KET_QUA_THU } from './ket-qua-thu.ts';
import { TAM_AN, phuDemo } from './demo.ts';

/** Mọi file dữ liệu gộp lại. Thêm file mẫu mới thì nối vào đây. */
export const GOC: StyleItem[] = [...STYLES_GOC, ...EXPLAINER_MOI];

/** Bản gốc theo id: dùng khi xuất STYLE.md để nội dung không đổi theo bản dịch. */
export const GOC_THEO_ID = new Map(GOC.map((s) => [s.id, s]));

/** Mọi mẫu, kể cả mẫu tạm ẩn: bản gốc phủ thêm tiếng Việt, hình riêng, demo và kết quả thử. */
export const TAT_CA: StyleItem[] = GOC.map((s) => {
  const vi = TIENG_VIET[s.id];
  return {
    ...s,
    nameVi: vi?.ten || s.nameVi,
    summaryVi: vi?.moTa || s.summaryVi,
    // Bỏ số đếm viết cứng trong tên nhóm, vd "(36 Styles)"
    subCategory: s.subCategory.replace(/\s*\(\d+ Styles\)$/, ''),
    previewUrl: vi?.bangMau ? '' : vi?.hinh || s.previewUrl,
    tenAnh: vi?.tenAnh || s.nameEn,
    tuKhoaVi: vi?.tuKhoa ?? s.tuKhoaVi,
    bangMau: vi?.bangMau,
    ketQuaThu: KET_QUA_THU[s.id],
    ...phuDemo(s),
  };
});

/** Mẫu đang hiện trên web: số đếm, tìm kiếm và bộ lọc đều tính từ đây. */
export const STYLES: StyleItem[] = TAT_CA.filter((s) => !(s.id in TAM_AN));
