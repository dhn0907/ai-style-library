/**
 * Mẫu Explainer trông giống nhau về cách thể hiện (xếp bằng mắt theo ảnh bìa, không theo đề tài). Id bỏ tiền tố `ev-`.
 * Một mẫu có thể thuộc nhiều kiểu. "Mẫu gần giống" dựa vào đây.
 * Mẫu mới chưa ghi ở đây vẫn chạy: kiểu được đoán từ chữ của các mẫu cùng kiểu (xem utils/ganGiong.ts).
 */
export const KIEU: Record<string, string> = {
  'bảng giao diện nền tối':
    'agent-swarm-orch api-cost-showdown before-after-ux-slider cinema-code-diff cli-terminal-launch cyberpunk-glitch day30-challenge-tracker founder-mrr-milestone github-3d-skyline local-vs-cloud-stack old-vs-new-workflow pricing-tier-magnet prompt-to-profit-loop quantum-fluid-shader quiz-countdown-hook receipt-expose-scroll saas-spatial-tour side-hustle-scoreboard social-thread-viral spatial-command-k tool-stack-blueprint viral-retention-hook year-wrapped-recap',
  'so hai bên': 'api-cost-showdown before-after-ux-slider cinema-code-diff local-vs-cloud-stack old-vs-new-workflow',
  'số liệu chạy': 'founder-mrr-milestone day30-challenge-tracker side-hustle-scoreboard saas-spatial-tour year-wrapped-recap kinetic-data-poster stat-chart-race empire-rank-timeline',
  'khối nối dây': 'agent-swarm-orch prompt-to-profit-loop tool-stack-blueprint local-vs-cloud-stack system-arch-iso llm-transformer-3d algorithm-manim-canvas es-profit-cards-3d',
  'mở đầu giữ người xem': 'quiz-countdown-hook viral-retention-hook social-thread-viral quote-highlighter-reel receipt-expose-scroll satire-punch-explainer',
  'ánh sáng màu trừu tượng': 'quantum-fluid-shader cyberpunk-glitch spatial-command-k cli-terminal-launch',
  'ra mắt sản phẩm': 'bento-keynote iphone-spatial-reel macbook-3d-showcase product-hunt-teaser cli-terminal-launch saas-spatial-tour pricing-tier-magnet es-dark-showroom-3d',
  'studio trắng 3D': 'liquid-glass-manifesto ai-automation-pipeline macbook-3d-showcase iphone-spatial-reel bento-keynote',
  'chữ lớn kiểu áp phích': 'kinetic-stomp-drums swiss-kinetic kinetic-data-poster pareto-80-20-lever wealth-compounding sunnyv2-rise-fall inflation-basket-shrink',
  'bản đồ':
    'battle-map-tactics bazbattles-war-parchment border-microcartography eastory-frontline-map empire-rank-timeline empire-territory-timelapse geo-puzzle-diagram geohistory-map-chronicle geopolitics-chokepoint metro-line-growth ops-room-track polity-year-morph spotlight-map-flyover vox-halftone 3d-globe-network as-paper-popup-map as-city-route-3d',
  'bản đồ trận đánh': 'battle-map-tactics bazbattles-war-parchment eastory-frontline-map ops-room-track sports-telestrator siege-fortress-diagram',
  'bản đồ phẳng đổi màu': 'empire-rank-timeline geohistory-map-chronicle polity-year-morph eastory-frontline-map metro-line-growth border-microcartography',
  'bản đồ vệ tinh, địa cầu': 'border-microcartography empire-territory-timelapse geo-puzzle-diagram geopolitics-chokepoint spotlight-map-flyover vox-halftone 3d-globe-network civic-infra-exploded as-paper-popup-map',
  'sơ đồ hải quân': 'flotilla-track-diagram naval-convoy-chart nautical-diagram-cutaway ops-room-track siege-fortress-diagram military-toe-cards',
  'vật thể 3D bổ đôi':
    'aviation-design-chronicle branch-hardware-3d canon-ship-turntable civic-infra-exploded exploded-3d industrial-flow-cutaway intuitive-3d-physics lesics-engineering-3d machine-cutaway-3d speculative-ship-systems es-dark-showroom-3d',
  'phương tiện vẽ kỹ thuật': 'canon-ship-turntable speculative-ship-systems aviation-design-chronicle nautical-diagram-cutaway military-toe-cards science-scale-journeys',
  'sơ đồ kỹ thuật có mũi tên': 'structural-load-sketch engineering-force-diagram intuitive-3d-physics industrial-flow-cutaway lesics-engineering-3d machine-cutaway-3d nautical-diagram-cutaway',
  'vi mạch': 'branch-hardware-3d coldfusion-empire exploded-3d llm-transformer-3d',
  'cơ thể người': 'amerra-medical-3d anatomy-orbit-tutorial bio-cellular-micro cellular-bio-3d clinical-procedure-3d organ-physiology-anim pharma-moa-whiteboard dopamine-brain-spike',
  'tế bào phóng to': 'amerra-medical-3d bio-cellular-micro cellular-bio-3d dopamine-brain-spike',
  'giải phẫu có nhãn': 'anatomy-orbit-tutorial organ-physiology-anim clinical-procedure-3d pharma-moa-whiteboard',
  'vũ trụ': 'astrum-space-odyssey blackhole-glsl cosmos-ambient-odyssey nasa-cosmos-sim kurzgesagt-cosmos',
  'so kích thước 3D': 'globaldata-3d-scale realdata-3d-columns wealth-scale-skyscraper domino-chain-3d science-scale-journeys',
  'công trình 3D': 'ancient-athens-3d heritage-architecture-walk hoog-3d-monolith lemmino-noir-dossier realdata-3d-columns structural-load-sketch',
  'dựng lại cảnh 3D': 'crash-physics-3d motorsport-crash-replay fern-3d-crime-room macmave-3d-mystery split-timeline-heist aviation-blackbox-radar lemmino-noir-dossier as-what-if-3d',
  'va chạm, thể thao 3D': 'crash-physics-3d motorsport-crash-replay sports-telestrator domino-chain-3d as-what-if-3d',
  'phim tài liệu tông tối':
    'billion-dark-cinema magnates-corkboard cinematic-documentary-skia coldfusion-empire lemmino-noir-dossier fern-3d-crime-room macmave-3d-mystery dayone-docu-essay sunnyv2-rise-fall as-one-horizon',
  'người que, nét vẽ tay': 'casually-minimal-doodle cgpgrey-stick-logic desktop-stickman-studio mindset-minimal-ink clean-vector-explainer dayone-docu-essay satire-punch-explainer as-hairline-tree',
  'nhân vật hoạt hình':
    'ponzi-pyramid-collapse infographics-flat-motion oversimplified-history-stage nation-animated-chronicle stick-qa-history rise-fall-map-essay cgpgrey-stick-logic rich-vs-broke-cashflow es-round-critters',
  'lịch sử kể bằng nhân vật vẽ':
    'ancient-civ-mapboard illustrated-civilization-story nation-animated-chronicle oversimplified-history-stage stick-qa-history rise-fall-map-essay siege-fortress-diagram epichistory-3d-campaign',
  'tranh minh họa kể chuyện':
    'ai-risk-creature-fable epichistory-3d-campaign finance-diorama-3d illustrated-civilization-story kento-bento-blueprint schooloflife-vintage-collage teded-editorial-cutout rich-vs-broke-cashflow as-paper-popup-map as-one-horizon',
  'đồ họa kinh tế': 'polymatter-vector-econ inflation-basket-shrink macro-cycle-clock wealth-compounding rich-vs-broke-cashflow infographics-flat-motion pareto-80-20-lever es-profit-cards-3d',
  'mô phỏng, thuật toán': 'algorithm-manim-canvas llm-transformer-3d evolution-agent-blobs stat-chart-race intuitive-3d-physics token-senate-diagram',
  'áp phích minh họa nhiều ô': 'domain-knowledge-poster system-arch-iso token-senate-diagram pharma-moa-whiteboard',
  'nhiều hình phẳng nhỏ': 'domain-knowledge-poster infographics-flat-motion es-round-critters kurzgesagt-cosmos',
  'cảnh game 3D': 'as-open-world-2000 as-life-sim-2004 as-toy-blocks-world as-low-poly-1990s as-voxel-build',
};
