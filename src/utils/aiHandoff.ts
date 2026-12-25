import type { StyleItem } from '../data/styles';

export type GoalFilterId = 'all' | 'affiliate' | 'knowledge' | 'product_ad' | 'viral_shorts';
export type AiPlatformId = 'claude' | 'flow' | 'grok' | 'midjourney';

export const GOAL_FILTERS: { id: GoalFilterId; label: string }[] = [
  { id: 'all', label: 'Mọi mục tiêu' },
  { id: 'affiliate', label: 'Bán hàng Affiliate' },
  { id: 'knowledge', label: 'Xây kênh Kiến thức' },
  { id: 'product_ad', label: 'Quảng cáo Sản phẩm' },
  { id: 'viral_shorts', label: 'Viral Shorts / TikTok' },
];

export const AI_PLATFORMS: { id: AiPlatformId; label: string }[] = [
  { id: 'claude', label: 'Claude / Antigravity' },
  { id: 'flow', label: 'Google Flow / Veo 3' },
  { id: 'grok', label: 'Grok / Kling Video' },
  { id: 'midjourney', label: 'Midjourney / Nano Banana' },
];

export function matchesGoal(item: StyleItem, goal: GoalFilterId): boolean {
  if (goal === 'all') return true;
  const hay = `${item.id} ${item.nameVi} ${item.nameEn} ${item.subCategory} ${item.summaryVi} ${item.bestFor.join(' ')} ${item.keywords.join(' ')}`.toLowerCase();
  if (goal === 'affiliate') {
    return item.category === 'video' || /affiliate|ugc|unboxing|review|ecommerce|shopee|amazon|koc|sản phẩm|bán hàng|mở hộp/.test(hay);
  }
  if (goal === 'knowledge') {
    return item.category === 'custom' || item.category === 'explainer' || item.category === 'stickman' || /kiến thức|giải thích|explainer|mascot|bản đồ|số liệu|tài chính|lịch sử|whiteboard|sơ đồ/.test(hay);
  }
  if (goal === 'product_ad') {
    return /quảng cáo|commercial|product|luxury|poster|packaging|apple|nike|ecommerce|bao bì|thương hiệu|sản phẩm/.test(hay);
  }
  // viral_shorts
  return item.category === 'video' || item.category === 'stickman' || /9:16|asmr|viral|tiktok|reels|shorts|claymation|fpv|vlog|hook|stickman|mascot/.test(hay);
}

export function buildPlatformPrompt(
  style: StyleItem,
  topicInput: string,
  platform: AiPlatformId,
  origin: string,
  isUserStyle: boolean,
): string {
  const topic = topicInput.trim() || style.exampleSubject || '[CHỦ ĐỀ CỦA BẠN]';
  const specUrl = `${origin}/s/${style.id}.md`;
  const ten = style.tenAnh || style.nameEn;

  if (platform === 'claude') {
    const refLine = isUserStyle
      ? `Mô tả phong cách:\n${style.stylePrompt}`
      : `Trước khi làm, hãy mở và đọc trọn bộ đặc tả phong cách tại:\n${specUrl}`;
    return `Hãy tạo nội dung về chủ đề: "${topic}" theo đúng phong cách "${style.nameVi}" (${ten}).\n\n${refLine}\n\nGiữ đúng bố cục, ánh sáng, nét hình, kiểu chữ và nhịp chuyển động của mẫu gốc (màu sắc có thể linh hoạt theo chủ đề); chỉ thay nội dung bằng chủ đề của tôi.`;
  }

  if (platform === 'flow') {
    return `[Google Flow / Veo 3.1 Prompt]\nSubject & Action: ${topic}, crafted in the exact aesthetic of ${ten} (${style.subCategory}).\nVisual Style Rules: ${style.stylePrompt}\nFormat: ${style.aspectRatio}, crisp focus, physically natural motion, keep bottom 18% Reels/TikTok safe zone clear.`;
  }

  if (platform === 'grok') {
    return `[Grok / Kling Video Prompt]\nCreate a 5-second ${style.aspectRatio} clip about: "${topic}".\nStyle Anchor: ${ten} — ${style.stylePrompt}\nNote: Attach the downloaded reference frame/clip from AI Style Library as visual anchor for maximum consistency.`;
  }

  // midjourney / nano banana
  return `${topic} — ${style.stylePrompt} --ar ${style.aspectRatio.split('/')[0].trim() || '9:16'} --style raw`;
}

export function buildBrandStyleBibleMd(styles: StyleItem[], origin: string, kitName = 'Bộ Phong Cách Kênh'): string {
  const lines = [
    `# ${kitName} — BRAND_STYLE_BIBLE.md`,
    '',
    `> Tổng hợp ${styles.length} phong cách chuẩn đồng bộ cho cả team & AI Agent (xuất từ AI Style Library: ${origin}).`,
    '',
    '## Quy tắc áp dụng cho AI',
    '- Khi làm nội dung cho kênh/dự án này, **chỉ sử dụng** các phong cách liệt kê bên dưới để giữ nhận diện nhất quán.',
    '- Đọc chi tiết từng đường dẫn `STYLE.md` trước khi dựng hình, tạo video hoặc viết code motion.',
    '',
    '## Danh sách phong cách chính thức',
    '',
  ];

  styles.forEach((s, i) => {
    lines.push(`### ${i + 1}. ${s.nameVi} (\`${s.tag}\`)`);
    lines.push(`- **Nhóm:** ${s.category} · ${s.subCategory} · Tỷ lệ \`${s.aspectRatio}\``);
    lines.push(`- **Link AI đọc trực tiếp:** ${origin}/s/${s.id}.md`);
    lines.push(`- **Công cụ tối ưu:** ${s.compatibleTools.join(', ')}`);
    lines.push(`- **Tóm tắt:** ${s.summaryVi}`);
    lines.push('');
    lines.push('```text');
    lines.push(s.stylePrompt);
    lines.push('```');
    lines.push('');
  });

  return lines.join('\n');
}

export function buildHybridStyleMd(
  primary: StyleItem,
  secondary: StyleItem,
  primaryRatio: number,
  origin: string,
): string {
  const ratioA = Math.max(50, Math.min(90, Math.round(primaryRatio)));
  const ratioB = 100 - ratioA;

  return [
    `# HYBRID-STYLE.md — ${ratioA}% ${primary.nameVi} + ${ratioB}% ${secondary.nameVi}`,
    '',
    `> Công thức pha trộn phong cách độc bản theo nguyên tắc **${ratioA}% Nền móng / ${ratioB}% Gia vị** (chống xung đột thẩm mỹ).`,
    '',
    `## 1. Nền móng cố định (${ratioA}% — Lấy từ ${primary.nameVi} / \`${primary.tag}\`)`,
    `- **Giữ chuẩn:** Bảng màu, chất liệu nền, ánh sáng chủ đạo, bố cục tổng thể và vùng an toàn khung hình.`,
    `- **Đặc tả gốc:** ${origin}/s/${primary.id}.md`,
    `- **Mô tả nền:** ${primary.summaryVi}`,
    '',
    `## 2. Gia vị tạo khác biệt (${ratioB}% — Mượn từ ${secondary.nameVi} / \`${secondary.tag}\`)`,
    `- **Chỉ mượn:** Nhịp chuyển động, góc máy, kiểu nhấn chữ hoặc năng lượng chi tiết điểm nhấn.`,
    `- **Đặc tả phụ:** ${origin}/s/${secondary.id}.md`,
    `- **Mô tả gia vị:** ${secondary.summaryVi}`,
    '',
    '## 3. Luật khóa chống xung đột (Bắt buộc cho AI)',
    `1. Bất cứ khi nào màu nền, tông sáng/tối hoặc bố cục giữa A và B trái ngược nhau → **luôn ưu tiên 100% theo Phong cách A (${primary.tag})**.`,
    `2. Chỉ lấy tối đa ${ratioB}% chất liệu/nhịp chuyển động của B để tạo điểm nhấn mới lạ, tránh đụng hàng.`,
    '',
    '## 4. Prompt tổng hợp sẵn dùng',
    '```text',
    `Primary visual foundation (${ratioA}%): ${primary.stylePrompt}`,
    '',
    `Secondary stylistic accent (${ratioB}% — borrow pacing, camera energy, or detail accents only): ${secondary.stylePrompt}`,
    '```',
  ].join('\n');
}

export const REVERSE_IMAGE_PROMPT = `Nhìn thật kỹ bức ảnh hoặc khung hình video tôi vừa gửi kèm (phân tích bảng màu, ánh sáng, góc quay, chất liệu hình ảnh và bố cục). Sau đó mở và đọc mục lục phong cách tại https://ai-style-library.vercel.app/llms.txt rồi chọn ra Top 3 phong cách khớp nhất, giải thích ngắn vì sao khớp kèm link STYLE.md tương ứng để tôi dùng ngay.`;
