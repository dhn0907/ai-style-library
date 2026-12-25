import type { KetQuaThu, StyleItem } from '../data/styles.ts';

/** Câu chỉ chỗ dán prompt. Mẫu dựng bằng code thì không dùng được với công cụ tạo ảnh/video. */
export function noiDan(s: StyleItem): string {
  if (s.category === 'explainer' || s.category === 'artmotion' || s.category === 'stickman') {
    return 'Dán prompt vào Claude hoặc công cụ viết code, không dán vào Flow/Grok.';
  }
  return s.compatibleTools.length ? `Dán vào một trong các công cụ: ${s.compatibleTools.join(', ')}.` : 'Mẫu này chưa ghi công cụ.';
}

export function moTaKetQua(k: KetQuaThu): string {
  return [k.congCu, k.ngay, k.diem === undefined ? '' : `${k.diem}/10`, k.ghiChu].filter(Boolean).join(' · ');
}
