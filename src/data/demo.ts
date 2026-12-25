// Demo của từng mẫu: mẫu nào tạm ẩn, demo cũ tự lưu, mã demo cho AI đọc, file cho nút "Tải mẫu".
import type { StyleItem } from './styles.ts';

/**
 * Mẫu tạm ẩn vì chưa có demo đúng. Dữ liệu vẫn nguyên trong styles.ts.
 * Muốn hiện lại: xóa dòng của mẫu đó ở đây.
 */
export const TAM_AN: Record<string, string> = {
  'ai-vid-luxury-macro-commercial': 'chưa có demo',
  'ai-vid-creative-doodle-ad': 'chưa có demo',
  'ai-vid-knitted-cozy-stopmotion': 'chưa có demo',
  'ai-vid-noir-frosted-mystery': 'chưa có demo',
  'ai-vid-3d-isometric-world': 'chưa có demo',
  'ai-vid-anime-desktop-figure': 'chưa có demo',
  'art-37-rick-morty': 'chưa có demo',
  'art-39-piero': 'chưa có demo',
  'art-49-chagall': 'chưa có demo',
  'art-53-pixar': 'chưa có demo',
  'art-55-dunhuang': 'chưa có demo',
  'iart-whiteboard-animation': 'chưa có demo',
  'iart-isometric-animation': 'chưa có demo',
  'iart-diagram-animation': 'chưa có demo',
  'iart-repo-launch-video': 'chưa có demo',
  'ai-vid-ugc-handheld-9x16': 'clip là đôi bạn trẻ trong siêu thị, không rõ sản phẩm; giấy phép clip không rõ và kho nguồn không có clip thay thế được phép dùng',
  'ai-vid-crystal-emotion-35mm': 'clip là cảnh siêu thị Giáng sinh, không khớp tên và lời tả; kho nguồn không có clip thay thế được phép dùng',
};

const KHO_EV = 'doorlessai/explainer-video';
/** Bản hiện tại của kho nguồn, khớp với ảnh xem trước đang dùng cho các mẫu ev- còn lại. */
const EV_HIEN_TAI = '2bb84a407dbe7786ad60a839d05f4fae7e08519c';
const EV_42EDC4A = '42edc4ad045927c9030781865b057f532beff629';
const EV_B7D78CE = 'b7d78cedf74c957a52d1a13996303660f0c2f929';

/** 21 mẫu dùng demo cũ tự lưu ở public/demos/explainer-video/<7 ký tự đầu của commit>/, vì kho nguồn đã đổi sang demo lệch tên. */
export const DEMO_CU: Record<string, string> = {
  'ev-cli-terminal-launch': EV_42EDC4A,
  'ev-product-hunt-teaser': EV_B7D78CE,
  'ev-spatial-command-k': EV_42EDC4A,
  'ev-bento-keynote': EV_B7D78CE,
  'ev-saas-spatial-tour': EV_42EDC4A,
  'ev-social-thread-viral': EV_B7D78CE,
  'ev-founder-mrr-milestone': EV_42EDC4A,
  'ev-cinema-code-diff': EV_B7D78CE,
  'ev-agent-swarm-orch': EV_42EDC4A,
  'ev-viral-retention-hook': EV_42EDC4A,
  'ev-api-cost-showdown': EV_42EDC4A,
  'ev-local-vs-cloud-stack': EV_42EDC4A,
  'ev-pricing-tier-magnet': EV_42EDC4A,
  'ev-quiz-countdown-hook': EV_42EDC4A,
  'ev-side-hustle-scoreboard': EV_42EDC4A,
  'ev-cyberpunk-glitch': EV_B7D78CE,
  'ev-old-vs-new-workflow': EV_42EDC4A,
  'ev-quantum-fluid-shader': EV_42EDC4A,
  'ev-prompt-to-profit-loop': EV_42EDC4A,
  'ev-day30-challenge-tracker': EV_42EDC4A,
  'ev-before-after-ux-slider': EV_42EDC4A,
};

/** Phần demo phủ lên một mẫu gốc. */
export function phuDemo(s: StyleItem): Partial<StyleItem> {
  if (s.customDemo) return { fileTai: { clip: `/demos/${s.id}.mp4`, anh: `/demos/${s.id}.jpg` } };
  if (s.sourceRepo !== KHO_EV) return {};
  const ma = s.id.replace(/^ev-/, '');
  const cu = DEMO_CU[s.id];
  // jsDelivr trả mã dạng chữ thuần nên AI đọc được cả phần script; raw.githubusercontent hay trả 503 khi gọi nhiều
  const demoMaUrl = `https://cdn.jsdelivr.net/gh/${KHO_EV}@${cu ?? EV_HIEN_TAI}/docs/demos/${ma}/index.html`;
  if (!cu) return { demoMaUrl };
  return {
    demoMaUrl,
    demoTrangUrl: `/demos/explainer-video/${cu.slice(0, 7)}/demos/${ma}/index.html`,
    demoVideoUrl: `/demos/${s.id}.mp4`,
    previewUrl: `/demos/${s.id}.webp`,
    sourceUrl: `https://github.com/${KHO_EV}/blob/${cu}/styles/${ma}/STYLE.md`,
  };
}
