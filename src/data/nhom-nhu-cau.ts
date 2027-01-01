// Các mục trên thanh nhóm của web: chia theo việc người xem đang cần, trộn ảnh lẫn video.
// `category` và `subCategory` chỉ dùng bên trong (file cho AI đọc, xếp thẻ, tìm kiếm), không hiện lên giao diện.
import type { StyleItem } from './styles.ts';

export const NHOM_NHU_CAU = [
  { id: 'ban-hang', ten: 'Bán hàng' },
  { id: 'kien-thuc', ten: 'Kiến thức' },
  { id: 'so-lieu', ten: 'Số liệu & bản đồ' },
  { id: 'phim', ten: 'Phim & kể chuyện' },
  { id: 'nhan-vat', ten: 'Hoạt hình & nhân vật' },
  { id: 'chu', ten: 'Chữ & áp phích' },
  { id: 'tranh', ten: 'Tranh vẽ' },
  { id: 'chat-lieu', ten: 'Thủ công & chất liệu' },
  { id: 'goc-may', ten: 'Góc máy & ánh sáng' },
  { id: 'game', ten: 'Game & màn hình' },
] as const;

export type NhomNhuCau = (typeof NHOM_NHU_CAU)[number]['id'];

/** Nhóm mặc định theo nhãn bên trong. Loại `explainer` và `custom` quá rộng nên mẫu nào cũng phải ghi tay ở dưới. */
const MAC_DINH: Record<string, NhomNhuCau> = {
  'image/Quảng cáo & sản phẩm': 'ban-hang',
  'image/Ảnh chụp & điện ảnh': 'goc-may',
  'image/Hoạt hình & truyện tranh': 'nhan-vat',
  'image/Vẽ tay & hội họa': 'tranh',
  'image/Áp phích & in ấn': 'chu',
  'image/3D & thủ công': 'chat-lieu',
  'image/Sơ đồ & đồ họa thông tin': 'so-lieu',
  'video/Bán hàng & người thật': 'ban-hang',
  'video/Quảng cáo & mở hộp': 'ban-hang',
  'video/Điện ảnh & kể chuyện': 'phim',
  'video/Hoạt hình & thủ công': 'chat-lieu',
  'video/Kỹ thuật quay đặc biệt': 'goc-may',
  'video/Phim cổ & kỹ xảo xưa': 'phim',
  'video/Thư giãn & giải trí': 'ban-hang',
  artmotion: 'tranh',
  stickman: 'nhan-vat',
};

/** Ghi tay từng mẫu, xem demo mà chọn: người cần loại nội dung nào thì sẽ tìm mẫu này. */
export const CHON_NHOM: Record<NhomNhuCau, string> = {
  'ban-hang': `
    ks-exploded-lens cv-chocolate-ribbon cv-softbox-studio cv-metal-camera cv-perfume-milk-splash cv-diamond-light cv-jelly-citrus cv-crt-candy-ad
    vt-price-drop-3d lr-toy-podium-3d lr-velvet-stage lr-sketch-to-dish lr-led-billboard-3d lr-diffraction-fabric es-dark-showroom-3d
    lo-fifties-ad lo-hologram-scan ev-iphone-spatial-reel ev-bento-keynote pt-tiem-nho-cat-mo`,
  'kien-thuc': `
    cp-sonar-ho-phach cp-radar-gio cp-canh-buom-hon-loan cp-nhua-phan-cuc
    boss-notebook-cream-grid boss-warm-noir-real-proof
    m3-earth-block m3-ocean-cube m3-planet-cutaway m3-dollhouse m3-ball-and-stick m3-plastic-gears cg-watermill-cutaway ks-sphere-diagram
    cv-xray-tooth cv-spacetime-grid cv-rocket-stages cv-mars-rover cv-temple-assembly cv-light-machine vs-pixel-cutaway na-airflow-colors na-aerosol-earth
    lr-ct-slices as-what-if-3d es-round-critters lo-lidar lo-microscope lo-color-mechanism lo-xray-scan lo-thermal lo-body-factory lo-circuit-board
    ev-anatomy-orbit-tutorial ev-astrum-space-odyssey ev-aviation-design-chronicle ev-blackhole-glsl ev-cellular-bio-3d ev-exploded-3d ev-hoog-3d-monolith
    ev-intuitive-3d-physics ev-kurzgesagt-cosmos ev-lesics-engineering-3d ev-llm-transformer-3d ev-dopamine-brain-spike ev-engineering-force-diagram
    ev-pharma-moa-whiteboard ev-canon-ship-turntable ev-speculative-ship-systems ev-nautical-diagram-cutaway ev-heritage-architecture-walk
    ev-bio-cellular-micro ev-clinical-procedure-3d ev-evolution-agent-blobs ev-algorithm-manim-canvas ev-clean-vector-explainer ev-domino-chain-3d
    gp-xe-trong-suot gp-trang-bach-khoa gp-mat-cat-dia-chat gp-ap-phich-giai-phau gp-hinh-bai-bao gp-bang-tuan-hoan gp-bo-nao-nha-may ai-img-case-83
    mo-may-cat-roi anh-so-tay-tu-nhien-hoc anh-vong-tron-soi-ben-trong
    vd-chat-long-gai vd-hoa-van-cat vd-ket-tinh vd-cat-ky-nuoc vd-bot-mau vd-vong-mau-no vd-moc-trong-coc vd-lo-lung
    na-round-flame na-schlieren-flow na-sun-closeup pt-cat-ngang-tram-phong`,
  'so-lieu': `
    cp-dem-bang-hinh cp-song-am-khoi
    m3-clay-chart m3-ball-tubes m3-coin-climbers m3-contour-hill es-profit-cards-3d as-paper-popup-map as-city-route-3d
    lo-pastel-town lo-data-stacks lo-pen-plotter lo-projection-city lo-launch-countdown lo-pencil-chart lo-iso-journey lo-pictogram lo-sketchnote
    lo-instruction-manual lo-spreadsheet lr-fish-tank-data
    ev-ancient-civ-mapboard ev-battle-map-tactics ev-bazbattles-war-parchment ev-domain-knowledge-poster ev-eastory-frontline-map ev-geopolitics-chokepoint
    ev-globaldata-3d-scale ev-realdata-3d-columns ev-sports-telestrator ev-wealth-scale-skyscraper ev-ai-automation-pipeline ev-aviation-blackbox-radar
    ev-empire-rank-timeline ev-flotilla-track-diagram ev-infographics-flat-motion ev-inflation-basket-shrink ev-macro-cycle-clock ev-metro-line-growth
    ev-military-toe-cards ev-naval-convoy-chart ev-polity-year-morph ev-siege-fortress-diagram ev-stat-chart-race ev-system-arch-iso ev-token-senate-diagram
    ev-pareto-80-20-lever ev-wealth-compounding ev-rich-vs-broke-cashflow ev-kinetic-data-poster ev-receipt-expose-scroll ev-year-wrapped-recap
    ev-tool-stack-blueprint ev-github-3d-skyline ai-img-case-82`,
  phim: `
    cp-ba-khung-noi cp-bong-phe-lieu
    cv-red-ghost-ship cv-golden-library cv-storm-lighthouse cv-sunset-organ cv-treasure-island cv-neon-alley cv-gold-haze-plane cv-light-city-laptop
    cv-midnight-radio lr-pearl-desert lr-deep-sea-rays lr-silent-horror lr-action-trailer lo-lost-tape lo-newsreel-1920s as-one-horizon
    ev-epichistory-3d-campaign ev-fern-3d-crime-room ev-finance-diorama-3d ev-macmave-3d-mystery ev-motorsport-crash-replay ev-billion-dark-cinema
    ev-coldfusion-empire ev-lemmino-noir-dossier ev-magnates-corkboard ev-split-timeline-heist ev-sunnyv2-rise-fall
    gp-suong-cam-tuong-lai gp-dong-que-quy-toc gp-bang-phan-canh mo-tien-canh anh-khung-hinh-dien-anh anh-thanh-pho-tuong-lai`,
  'nhan-vat': `
    cp-do-choi-go
    boss-mascot-owl-explainer cg-chibi-turntable ks-block-talk cv-painted-pots cv-anime-3d cv-kamishibai cv-side-scroll-coast cv-torn-paper-tale
    vt-toy-storybook-3d vs-3d-mascot-story lr-kawaii-pastel lr-puppet-diner lr-water-puppet-night lr-fluffy-candy lr-anime-food
    ev-ai-risk-creature-fable ev-casually-minimal-doodle ev-cgpgrey-stick-logic ev-desktop-stickman-studio ev-illustrated-civilization-story
    ev-mindset-minimal-ink ev-oversimplified-history-stage ev-ponzi-pyramid-collapse ev-schooloflife-vintage-collage ev-stick-qa-history
    ev-teded-editorial-cutout ev-kento-bento-blueprint ev-satire-punch-explainer
    ai-img-case-75 ai-img-case-96 veo-yeti-selfie-vlog wm-3d-slapstick wm-3d-real-fur pf-chalk-blackboard-1906 pf-ink-paper-1914 pf-fairytale-1937
    art-33-rubberhose art-52-south-park pt-nguoi-que-pho-3d`,
  chu: `
    cp-ap-phich-ba-lan cp-bong-dai
    mg-inflated-type mg-liquid-blobs mg-shape-morph mg-variety-captions bm-words-to-city vs-engraving-match-cut vs-particle-logo
    lr-led-ticker lr-photocopy-zine lr-chicha-neon lr-light-painting lr-postage-stamp lr-saigon-sign-paint lr-fileteado-sign
    lo-neon-signs lo-spy-titles lo-flash-cuts ev-kinetic-stomp-drums ev-quote-highlighter-reel ev-swiss-kinetic ev-liquid-glass-manifesto
    ai-img-case-80 anh-bo-bieu-tuong anh-lich-to-thap-nien-30`,
  tranh: `
    cp-day-thep cp-cham-vach cp-son-bong-chau-phi cp-nen-vang-thanh cp-in-ca cp-soc-den-trang cp-khoi-troi cp-mang-mau-ke-den cp-vi-lai cp-da-thu cp-vay-son
    cv-sketchbook-alive as-hairline-tree lr-tattoo-flash lr-sidewalk-chalk-3d wm-sand-art wm-speedpaint gp-phong-canh-tam-giac gp-anh-that-thanh-hinh-phang
    anh-trang-to-mau anh-khac-go-nhat anh-tranh-tet-khac-go anh-khac-go-den-trang anh-khac-dong-sach-co`,
  'chat-lieu': `
    m3-marble-run m3-candy-conveyor ks-wood-marquetry pc-jewel-papercraft lo-popup-story lo-torn-collage lo-dark-glass lo-paper-lightbox
    lr-balloon-twist lr-knit-world lr-gummy-jelly lr-sequin-macro lr-kintsugi lr-weaving-loom lr-molten-metal lr-zoetrope-bamboo lr-ferrofluid-maze
    lr-clay-tablet lr-bronze-drum lr-liquid-marble lr-kinetic-sand lr-material-switch lr-frost-window lr-denim-patch lr-mooncake-mold lr-paper-doll lr-tarot-cards
    veo-asmr-glass-fruit wm-food-stopmotion`,
  'goc-may': `
    cp-gan-xa-cung-net
    cv-bee-macro lo-tilt-shift-town ev-quantum-fluid-shader lr-kaleidoscope vt-neon-tunnel veo-fpv-highspeed-flythrough mo-ban-do-do-sau mo-ban-do-be-mat`,
  game: `
    cp-bang-lat-cham cp-huynh-quang-xe cp-ky-tu-mau cp-nut-noi
    as-open-world-2000 as-life-sim-2004 as-toy-blocks-world as-low-poly-1990s as-voxel-build lo-pixel-diorama lo-hex-island lo-one-bit lo-ascii-crt
    lo-tabletop-app lo-five-second-game lr-nineties-desktop lr-text-message-story lr-frutiger-aero lr-crowd-run lr-pull-pin lr-claw-machine lr-holo-card
    lr-karaoke-vcd ev-saas-spatial-tour ev-spatial-command-k ev-cyberpunk-glitch veo-scifi-hologram-ui
    vd-game-nhip vd-game-nhap-vai vd-game-trum-cuoi vd-game-dan-tran vd-game-the-bai
    mo-game-thung mo-bieu-tuong-app gp-man-hinh-game-nhap-vai gp-kho-do-nhan-vat gp-bo-thanh-phan-giao-dien gp-man-hinh-ung-dung
    anh-game-nhap-vai-pixel art-14-8bit`,
};

const GHI_TAY = new Map(
  (Object.entries(CHON_NHOM) as [NhomNhuCau, string][]).flatMap(([nhom, ids]) => ids.trim().split(/\s+/).map((id) => [id, nhom] as const)),
);

/** Nhóm của mẫu; mẫu người dùng tự thêm thì không có nhóm, chỉ nằm ở "Tất cả". */
export const nhomNhuCau = (s: Pick<StyleItem, 'id' | 'category' | 'subCategory'>): NhomNhuCau | undefined =>
  GHI_TAY.get(s.id) ?? MAC_DINH[`${s.category}/${s.subCategory}`] ?? MAC_DINH[s.category];

const TEN = new Map<string, string>(NHOM_NHU_CAU.map((n) => [n.id, n.ten]));

/** Chữ nhỏ dưới thẻ và ở đầu trang chi tiết. */
export const tenNhomNhuCau = (s: StyleItem) => TEN.get(nhomNhuCau(s) ?? '') ?? 'Mẫu tự thêm';
