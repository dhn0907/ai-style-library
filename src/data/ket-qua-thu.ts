import type { KetQuaThu } from './styles.ts';

/**
 * Kết quả thử thật của từng mẫu, theo id trong styles.ts.
 * Mẫu không có ở đây sẽ hiện "Chưa thử". Chỉ điền khi đã thử thật.
 *
 * Ví dụ:
 *   'ev-vox-halftone': [{ congCu: 'Claude Code', ngay: '2026-12-30', diem: 8, ghiChu: 'Chữ hơi nhỏ' }],
 */
export const KET_QUA_THU: Record<string, KetQuaThu[]> = {
  'm3-candy-conveyor': [{ congCu: 'Claude Code', ngay: '2026-12-25', ghiChu: 'Clip dọc 10 giây về đường đi của một đơn hàng, giống mẫu' }],
  'm3-ball-tubes': [{ congCu: 'Claude Code', ngay: '2026-12-25', ghiChu: 'Clip dọc 10 giây so các khoản tiền của một đơn, giống mẫu' }],
  // Sáu mẫu bán hàng thử bằng prompt của thư viện, thay sản phẩm khác, mỗi mẫu 1 lượt, không làm lại
  'bh-selfie-khoe': [{ congCu: 'Veo 3.1 Fast', ngay: '2026-12-25', diem: 8, ghiChu: 'Quạt mini, nói tiếng Việt rõ, giống mẫu; AI tự thêm dây sạc vào quạt không dây' }],
  'bh-dung-thu-tay': [{ congCu: 'Veo 3.1 Fast', ngay: '2026-12-25', diem: 7, ghiChu: 'Kem dưỡng tay, nói tiếng Việt rõ, giống mẫu; lúc xoa kem có cục lạ trên tay khoảng 1 giây, nên cắt bỏ' }],
  'bh-mo-hop-tu-tren': [{ congCu: 'Veo 3.1 Fast', ngay: '2026-12-25', diem: 8, ghiChu: 'Ví da, bàn tay và hộp giống mẫu; thiếu cảnh cuối đặt sản phẩm cạnh hộp' }],
  'bh-xoay-doi-do': [{ congCu: 'Veo 3.1 Fast', ngay: '2026-12-25', diem: 9, ghiChu: 'Bốn bộ đồ, giữ đúng mặt, phòng và ánh sáng; một lần đổi đồ không có cú xoay' }],
  'bh-rot-boc-hoi': [{ congCu: 'Veo 3.1 Fast', ngay: '2026-12-25', diem: 9, ghiChu: 'Phở bò và gói mì, đủ hai cảnh, ánh sáng và hơi nước giống mẫu' }],
  'bh-truoc-sau-lau': [{ congCu: 'Veo 3.1 Fast', ngay: '2026-12-25', diem: 7, ghiChu: 'Lau bếp kính, vạch bẩn và sạch rõ; giây thứ 6 hiện thêm bàn tay mờ, đã cắt bỏ' }],
  'ks-exploded-lens': [{ congCu: 'Claude Code', ngay: '2026-12-25', ghiChu: 'Clip dọc 10 giây tách lớp máy in ảnh, giống mẫu' }],
};
