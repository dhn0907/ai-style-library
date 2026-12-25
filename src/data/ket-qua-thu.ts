import type { KetQuaThu } from './styles.ts';

/**
 * Kết quả thử thật của từng mẫu, theo id trong styles.ts.
 * Mẫu không có ở đây sẽ hiện "Chưa thử". Chỉ điền khi đã thử thật.
 *
 * Ví dụ:
 *   'ev-vox-halftone': [{ congCu: 'Claude Code', ngay: '2026-12-30', diem: 8, ghiChu: 'Chữ hơi nhỏ' }],
 */
export const KET_QUA_THU: Record<string, KetQuaThu[]> = {};
