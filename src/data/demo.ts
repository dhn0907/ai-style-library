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
};

/**
 * Mẫu cất đi vì nhìn quá giống một mẫu khác (mẫu cất: mẫu giữ). Trên web mỗi phong cách phải khác hẳn nhau về
 * chất liệu, nét, ánh sáng hay bố cục; chỉ khác đề tài hoặc màu thì tính là trùng.
 * Dữ liệu vẫn nguyên, link cũ tự mở mẫu giữ. Muốn hiện lại: xóa dòng ở đây.
 */
export const GIONG: Record<string, string> = {
  'ev-agent-swarm-orch': 'ev-saas-spatial-tour',
  'ev-api-cost-showdown': 'ev-receipt-expose-scroll',
  'ev-before-after-ux-slider': 'ev-saas-spatial-tour',
  'ev-cinema-code-diff': 'ev-saas-spatial-tour',
  'ev-cli-terminal-launch': 'ev-saas-spatial-tour',
  'ev-day30-challenge-tracker': 'ev-saas-spatial-tour',
  'ev-founder-mrr-milestone': 'ev-saas-spatial-tour',
  'ev-local-vs-cloud-stack': 'ev-tool-stack-blueprint',
  'ev-old-vs-new-workflow': 'ev-saas-spatial-tour',
  'ev-pricing-tier-magnet': 'ev-saas-spatial-tour',
  'ev-prompt-to-profit-loop': 'ev-saas-spatial-tour',
  'ev-quiz-countdown-hook': 'ev-saas-spatial-tour',
  'ev-side-hustle-scoreboard': 'ev-saas-spatial-tour',
  'ev-social-thread-viral': 'ev-saas-spatial-tour',
  'ev-viral-retention-hook': 'ev-saas-spatial-tour',
  'ev-product-hunt-teaser': 'ev-saas-spatial-tour',
  'ev-border-microcartography': 'ev-geopolitics-chokepoint',
  'ev-geo-puzzle-diagram': 'ev-geopolitics-chokepoint',
  'ev-polymatter-vector-econ': 'ev-geopolitics-chokepoint',
  'ev-geohistory-map-chronicle': 'ev-empire-rank-timeline',
  'ev-3d-globe-network': 'ev-geopolitics-chokepoint',
  'ev-spotlight-map-flyover': 'ev-geopolitics-chokepoint',
  'ev-ops-room-track': 'ev-flotilla-track-diagram',
  'ev-vox-halftone': 'as-paper-popup-map',
  'ev-branch-hardware-3d': 'ev-exploded-3d',
  'ev-machine-cutaway-3d': 'ev-lesics-engineering-3d',
  'ev-structural-load-sketch': 'ev-engineering-force-diagram',
  'ev-amerra-medical-3d': 'ev-bio-cellular-micro',
  'ev-organ-physiology-anim': 'ev-anatomy-orbit-tutorial',
  'ev-nasa-cosmos-sim': 'ev-blackhole-glsl',
  'ev-nation-animated-chronicle': 'ev-oversimplified-history-stage',
  'ev-rise-fall-map-essay': 'ev-stick-qa-history',
  'cinematic-documentary-skia': 'ev-magnates-corkboard',
  'ev-dayone-docu-essay': 'stickman-b2',
  'ev-ancient-athens-3d': 'ev-heritage-architecture-walk',
  'ev-macbook-3d-showcase': 'ev-iphone-spatial-reel',
  'ev-crash-physics-3d': 'ev-motorsport-crash-replay',
  'ev-realdata-3d-columns': 'ev-globaldata-3d-scale',
  'ev-science-scale-journeys': 'ev-aviation-design-chronicle',
  'ev-cgpgrey-stick-logic': 'ev-casually-minimal-doodle',
  'art-28-monet': 'art-08-impressionism',
  'art-45-renoir': 'art-08-impressionism',
  'art-46-pissarro': 'art-08-impressionism',
  'art-47-sisley': 'art-08-impressionism',
  'art-40-raphael': 'art-38-giotto',
  'art-43-lorenzetti': 'art-38-giotto',
  'art-35-shinkai': 'anh-anime-to-mang',
  'art-27-kirby': 'art-13-pop',
  'art-50-ma-yuan': 'art-17-ink',
  'stickman-a7': 'art-33-rubberhose',
  'stickman-a8': 'art-25-ghibli',
  'stickman-a9': 'as-voxel-build',
  'stickman-b7': 'art-14-8bit',
  'stickman-b9': 'stickman-b1',
  'stickman-b5': 'stickman-b1',
  'ai-img-case-81': 'ai-img-case-93',
  'cb-tokyo-kawaii-travel-collage-poster-style': 'cb-y2k-streetwear-sticker-collage-style',
  'ai-img-case-92': 'ai-img-case-75',
  'veo-ikea-room-unboxing': 'veo-amazon-room-unboxing',
  'anh-phim-35mm': 'anh-khung-hinh-dien-anh',
  'anh-neon-pho-dem': 'anh-thanh-pho-tuong-lai',
  'anh-chi-mau': 'anh-sap-mau',
  'anh-cu-to-mau-tay': 'anh-lich-to-thap-nien-30',
  'anh-truyen-tranh-net-sach': 'anh-hoat-hinh-vien-day',
  'anh-phang-khong-vien': 'anh-sach-tranh-thieu-nhi',
  'anh-a-dong-do-ngoc': 'anh-tranh-tet-khac-go',
  'anh-ap-phich-do-den': 'art-22-constructivism',
  'anh-in-lua-bon-mau': 'anh-in-hat-hong-xanh',
  'anh-cham-in-phong-to': 'art-13-pop',
  'anh-sach-giao-khoa-cu': 'anh-ap-phich-du-lich-co',
  'anh-dat-nan': 'veo-claymation-stopmotion',
  'anh-giay-cat-nhieu-lop': 'anh-gap-giay',
  'anh-do-choi-hop-bi-an': 'anh-hoat-hinh-3d-mat-to',
  'anh-do-hoa-thong-tin': 'anh-vong-tron-soi-ben-trong',
  'ev-civic-infra-exploded': 'ev-exploded-3d',
  'ev-industrial-flow-cutaway': 'ev-exploded-3d',
  'ev-cosmos-ambient-odyssey': 'ev-astrum-space-odyssey',
  'ev-empire-territory-timelapse': 'ev-geopolitics-chokepoint',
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

/** 131 mẫu của hai kho MIT và mẫu cinematic-documentary-skia: clip MP4, bìa WebP và ảnh JPG đều tự lưu ở public/demos/<id>.*, kèm giấy phép. */
const KHO_TU_LUU = [KHO_EV, 'doorlessai/stickman-video-director', 'Moh4696/cinematic-skill'];

/** Clip nén dưới 500 KB thì vỡ hình nên được phép tới 900 KB. */
export const CLIP_NANG = new Set(['ev-battle-map-tactics', 'ev-blackhole-glsl', 'ev-domain-knowledge-poster', 'ev-empire-territory-timelapse', 'ev-industrial-flow-cutaway', 'ev-heritage-architecture-walk', 'ev-motorsport-crash-replay', 'ev-siege-fortress-diagram', 'stickman-a5', 'stickman-a8', 'stickman-b6', 'stickman-b8', 'cinematic-documentary-skia']);

/** Hai clip Viral Hub cung cấp: tên file chung trong public/demos. */
const CLIP_VIRAL_HUB: Record<string, string> = {
  'ai-vid-ugc-handheld-9x16': 'ugc-bung-tay-doi-do',
  'ai-vid-crystal-emotion-35mm': 'cho-pug-qua-cau',
};

/** Ảnh lớn đã có bản nhẹ cho thẻ ở public/anh-nho; bản lớn dùng cho chi tiết và nút tải. */
const ANH_NHO = new Set(['art-02-egypt', 'art-04-roman', 'art-05-gothic', 'art-08-impressionism', 'art-09-postimp', 'art-13-pop', 'art-18-klimt', 'art-21-kusama', 'art-27-kirby', 'art-28-monet', 'art-29-seurat']);

/** Ảnh trong AI-Visual-Prompt-Cookbook không được phép chép, nên bìa nhẹ cũng dẫn thẳng ảnh thu nhỏ của kho đó. */
const ANH_CB = /^(https:\/\/cdn\.jsdelivr\.net\/gh\/VigoZhao\/AI-Visual-Prompt-Cookbook@)[^/]+\/.*?([^/]+)\/[^/]+$/;
const BAN_THU_NHO_CB = 'e315c95df45d56ade321ee8723629a8fe387f60c';

/** Phần demo phủ lên một mẫu gốc. */
export function phuDemo(s: StyleItem): Partial<StyleItem> {
  if (s.customDemo) return { fileTai: { clip: `/demos/${s.id}.mp4`, anh: `/demos/${s.id}.jpg` } };
  const vh = CLIP_VIRAL_HUB[s.id];
  if (vh) return { clipDayDu: `/demos/${vh}-day-du.mp4`, fileTai: { anh: `/demos/${vh}.jpg` } };
  if (s.id.startsWith('ai-img-') || ANH_NHO.has(s.id)) return { biaUrl: `/anh-nho/${s.id}.webp` };
  const cb = ANH_CB.exec(s.previewUrl);
  if (cb) return { biaUrl: `${cb[1]}${BAN_THU_NHO_CB}/assets/thumbs/${cb[2]}-16x9.webp` };
  if (!KHO_TU_LUU.includes(s.sourceRepo) || !s.previewUrl) return {};

  const tuLuu: Partial<StyleItem> = { demoVideoUrl: `/demos/${s.id}.mp4`, previewUrl: `/demos/${s.id}.webp`, khongTieng: true };
  const cu = DEMO_CU[s.id];
  if (!cu) tuLuu.fileTai = { anh: `/demos/${s.id}.jpg` };
  if (s.sourceRepo !== KHO_EV) return tuLuu;
  const ma = s.id.replace(/^ev-/, '');
  // jsDelivr trả mã dạng chữ thuần nên AI đọc được cả phần script; raw.githubusercontent hay trả 503 khi gọi nhiều
  tuLuu.demoMaUrl = `https://cdn.jsdelivr.net/gh/${KHO_EV}@${cu ?? EV_HIEN_TAI}/docs/demos/${ma}/index.html`;
  if (!cu) return tuLuu;
  return {
    ...tuLuu,
    demoTrangUrl: `/demos/explainer-video/${cu.slice(0, 7)}/demos/${ma}/index.html`,
    sourceUrl: `https://github.com/${KHO_EV}/blob/${cu}/styles/${ma}/STYLE.md`,
  };
}
