import type { StyleItem } from '../data/styles.ts';

const NGAY_MOI = 14;

/** Web không còn mục riêng cho mẫu mới; `check:data` dùng hàm này để soi ngày thêm và thứ tự thẻ.
 * Mẫu thêm trong 14 ngày tính ngược từ lần bổ sung gần nhất, để bộ lọc không bao giờ trống vì lâu chưa thêm mẫu. */
export function mauMoi(ds: StyleItem[]): Set<string> {
  const cuoi = ds.reduce((m, s) => ((s.ngayThem ?? '') > m ? s.ngayThem! : m), '');
  if (!cuoi) return new Set();
  const moc = new Date(Date.parse(cuoi) - NGAY_MOI * 864e5).toISOString().slice(0, 10);
  return new Set(ds.filter((s) => s.ngayThem && s.ngayThem >= moc).map((s) => s.id));
}
