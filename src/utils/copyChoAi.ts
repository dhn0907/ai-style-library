import type { StyleItem } from '../data/styles.ts';

const laAnhTinh = (u: string) => !/\.(gif|webp)(\?|$)/i.test(u);

/** Các link để AI đọc, xếp theo thứ tự nên mở trước. Mẫu tự thêm có thể không có link nào. */
export function linkChoAi(s: StyleItem, goc: string, coStyleMd: boolean): [string, string][] {
  const day = (u: string) => new URL(u, goc).href;
  const ds: [string, string][] = [];
  if (s.demoMaUrl) ds.push([s.demoMaUrl.endsWith('.md') ? 'Hướng dẫn dựng gốc (đọc kỹ file này)' : 'Mã demo (đọc kỹ file này)', day(s.demoMaUrl)]);
  if (s.demoTrangUrl) ds.push(['Demo chạy trên trình duyệt', day(s.demoTrangUrl)]);
  const clip = s.clipDayDu || s.demoVideoUrl || s.fileTai?.clip;
  const anh = s.fileTai?.anh || s.previewUrl;
  if (clip) ds.push(['Clip mẫu', day(clip)]);
  if (anh) ds.push([clip || laAnhTinh(anh) || !s.isAnimatedDemo ? 'Ảnh mẫu' : 'Ảnh động mẫu', day(anh)]);
  if (coStyleMd) ds.push(['STYLE.md (đặc tả phong cách)', day(`/styles/${s.id}/STYLE.md`)]);
  return ds;
}

/** Đoạn để dán vào Claude: đọc demo trước rồi làm theo phong cách. */
export function copyChoAi(s: StyleItem, goc: string, coStyleMd: boolean): string {
  const ten = s.tenAnh || s.nameEn;
  const link = linkChoAi(s, goc, coStyleMd);
  const dau = `Claude, hãy làm nội dung về [CHỦ ĐỀ CỦA BẠN] theo phong cách "${s.nameVi}"${ten && ten !== s.nameVi ? ` (${ten})` : ''}.`;
  const doc = link.length
    ? `Trước khi làm, hãy mở và đọc demo:\n${link.map(([n, u]) => `- ${n}: ${u}`).join('\n')}`
    : '';
  // Mẫu tự thêm không có STYLE.md trên web nên kèm luôn prompt
  const prompt = coStyleMd ? '' : `Mô tả phong cách:\n${s.stylePrompt}`;
  // Demo thường là khổ ngang và không có chữ, nên dặn sẵn ba chỗ AI hay phải đoán
  const coNhip = Boolean(s.demoMaUrl || s.demoTrangUrl || s.clipDayDu || s.demoVideoUrl || s.fileTai?.clip || s.isAnimatedDemo);
  const dan = [
    'Chỗ demo không nói rõ thì làm thế này:',
    '- Nếu cần chữ trên hình mà demo không có chữ: dùng một phông không chân, nét đậm, đủ dấu tiếng Việt, đọc được trên điện thoại, không đè lên hình chính.',
    '- Nếu làm khổ dọc 9:16 mà demo khổ ngang: xếp lại cảnh theo chiều dọc và lùi góc nhìn để thấy đủ hình, đừng cắt hai bên. Chừa trống mép trên và mép dưới vì nút của ứng dụng sẽ che.',
    ...(coNhip ? [`- Nhịp: lấy số giây và độ nhanh chậm từ ${s.demoMaUrl && !s.demoMaUrl.endsWith('.md') ? 'mã demo' : 'demo'}. Giữ hình cuối đủ lâu để người xem kịp đọc.`] : []),
  ].join('\n');
  const cuoi = `${link.length ? 'Làm theo bố cục, nét hình, kiểu chữ và nhịp chuyển động của demo' : 'Làm theo đúng mô tả trên'}, chỉ thay nội dung bằng chủ đề của tôi.${link.length ? ' Link nào không mở được thì báo tôi, đừng đoán.' : ''}`;
  return [dau, doc, prompt, cuoi, dan].filter(Boolean).join('\n\n');
}
