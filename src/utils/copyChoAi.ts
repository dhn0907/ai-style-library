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
  const cuoi = `${link.length ? 'Làm theo bố cục, nét hình, kiểu chữ và nhịp chuyển động của demo' : 'Làm theo đúng mô tả trên'}, chỉ thay nội dung bằng chủ đề của tôi.${link.length ? ' Link nào không mở được thì báo tôi, đừng đoán.' : ''}`;
  return [dau, doc, prompt, cuoi].filter(Boolean).join('\n\n');
}
