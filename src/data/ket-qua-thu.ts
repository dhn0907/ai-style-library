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
  'ks-exploded-lens': [{ congCu: 'Claude Code', ngay: '2026-12-25', ghiChu: 'Clip dọc 10 giây tách lớp máy in ảnh, giống mẫu' }],
};
