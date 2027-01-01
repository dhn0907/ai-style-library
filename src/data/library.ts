import { STYLES as CHINH, type StyleItem } from './styles.ts';
import { ANH_ATLAS } from './anh-atlas.ts';
import { EXPLAINER_MOI } from './mau-explainer-moi.ts';
import { MAU_LEMO } from './mau-lemo.ts';
import { MAU_LUMREELS } from './mau-lumreels.ts';
import { MAU_QUAY_THAT } from './mau-quay-that.ts';
import { MAU_DO_HOA_NHO } from './mau-do-hoa-nho.ts';
import { MAU_ANH_GPT } from './mau-anh-gpt.ts';
import { MAU_DUNG_LAI } from './mau-dung-lai.ts';
import { MAU_BAN_HANG } from './mau-ban-hang.ts';
import { MAU_VIDEO_MO } from './mau-video-mo.ts';
import { MAU_ANH_MO } from './mau-anh-mo.ts';
import { MAU_PROMPTS_CHAT_ANH, MAU_PROMPTS_CHAT_VIDEO } from './mau-prompts-chat.ts';
import { MAU_TU_DUNG } from './mau-tu-dung.ts';
import { MAU_CPP_EXPLAINER, MAU_CPP_VIDEO } from './mau-cpp.ts';
import { MAU_PHIM_CO } from './mau-phim-co.ts';
import { MAU_3D } from './mau-3d.ts';
import { NHOM_CUA_MAU } from './nhom-con.ts';
import { TIENG_VIET } from './tieng-viet.ts';
import { KET_QUA_THU } from './ket-qua-thu.ts';
import { GIONG, TAM_AN, phuDemo } from './demo.ts';

const dauExplainer = CHINH.findIndex((s) => s.category === 'explainer');

/** Mọi mẫu gốc: styles.ts cộng các file dữ liệu riêng. Thêm file mới thì nối vào đây, mọi script kiểm đều đọc danh sách này. */
export const GOC: StyleItem[] = [
  ...CHINH.slice(0, dauExplainer),
  ...MAU_ANH_GPT,
  ...MAU_PROMPTS_CHAT_ANH,
  ...MAU_ANH_MO,
  ...MAU_TU_DUNG,
  ...MAU_BAN_HANG,
  ...MAU_PROMPTS_CHAT_VIDEO,
  ...MAU_VIDEO_MO,
  ...MAU_CPP_VIDEO,
  ...MAU_PHIM_CO,
  ...MAU_QUAY_THAT,
  // Explainer mới đứng đầu nhóm Explainer để không nằm khuất ở trang cuối
  ...MAU_CPP_EXPLAINER,
  ...MAU_3D,
  ...MAU_DUNG_LAI,
  ...MAU_LUMREELS,
  ...MAU_DO_HOA_NHO,
  ...EXPLAINER_MOI,
  ...MAU_LEMO,
  ...CHINH.slice(dauExplainer),
  ...ANH_ATLAS,
];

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
    subCategory: NHOM_CUA_MAU[s.id] ?? s.subCategory.replace(/\s*\(\d+ Styles\)$/, ''),
    previewUrl: vi?.bangMau ? '' : vi?.hinh || s.previewUrl,
    tenAnh: vi?.tenAnh || s.nameEn,
    tuKhoaVi: vi?.tuKhoa ?? s.tuKhoaVi,
    bangMau: vi?.bangMau,
    ketQuaThu: KET_QUA_THU[s.id],
    ...phuDemo(s),
  };
});

/** Mẫu đang hiện trên web: số đếm, tìm kiếm và bộ lọc đều tính từ đây. */
export const STYLES: StyleItem[] = TAT_CA.filter((s) => !(s.id in TAM_AN) && !(s.id in GIONG));
