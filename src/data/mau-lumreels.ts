import type { StyleItem } from './styles.ts';

/**
 * 61 mẫu dọc 9:16 lấy clip từ LumReels của Lumtek (kho lumtekvn/lumreels, giấy phép MIT; xem public/demos/lumreels/NGUON.md).
 * demoMaUrl trỏ tới bản hướng dẫn dựng tiếng Việt của kho gốc. Tên, mô tả, prompt ở đây tự viết.
 * Mẫu ở đây khai đủ tiếng Việt và từ khóa nên không cần thêm dòng trong tieng-viet.ts.
 */
export const MAU_LUMREELS: StyleItem[] = [
  {
    "id": "lr-deep-sea-rays",
    "ngayThem": "2026-12-25",
    "tag": "@deep-sea-rays",
    "nameVi": "Tia nắng xuyên đáy biển",
    "nameEn": "Deep-Sea Light Rays",
    "category": "explainer",
    "subCategory": "YouTube Editorial & Motion",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/002.md",
    "previewUrl": "/demos/lr-deep-sea-rays.webp",
    "demoVideoUrl": "/demos/lr-deep-sea-rays.mp4",
    "fileTai": {
      "anh": "/demos/lr-deep-sea-rays.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/002.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Nước xanh ngọc sâu thẳm, tia nắng rọi xuống, cá voi khổng lồ bơi chậm và phát ra những vòng sóng âm mảnh.",
    "tuKhoaVi": [
      "đại dương",
      "cá voi",
      "dưới nước",
      "tia nắng",
      "yên tĩnh",
      "thiên nhiên",
      "cô đơn",
      "kể chuyện"
    ],
    "bestFor": [
      "Kể chuyện thiên nhiên, đại dương",
      "Video cảm xúc chậm rãi",
      "Mở đầu về điều ít người biết"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "underwater",
      "god rays",
      "whale",
      "sonar rings",
      "calm"
    ],
    "stylePrompt": "Vertical underwater scene in deep turquoise water. Broad soft sunbeams slant down from the bright surface and fade into dark blue. One huge grey sea creature drifts slowly across the middle, small silhouettes far above it, thin pale sonar circles expanding from its head. Fine floating particles, no seabed. Short white italic serif lines low in the frame, a faint sound-wave line under them. Very slow drift, no cuts, quiet and lonely.",
    "exampleSubject": "Con cá voi hát mà không con nào nghe được"
  },
  {
    "id": "lr-text-message-story",
    "ngayThem": "2026-12-25",
    "tag": "@text-message-story",
    "nameVi": "Kể chuyện bằng tin nhắn",
    "nameEn": "Text Message Story",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/007.md",
    "previewUrl": "/demos/lr-text-message-story.webp",
    "demoVideoUrl": "/demos/lr-text-message-story.mp4",
    "fileTai": {
      "anh": "/demos/lr-text-message-story.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/007.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chiếc điện thoại nghiêng nhẹ trên nền tím ấm, từng tin nhắn hiện ra kể một câu chuyện, cuối cùng tim bay kín màn hình.",
    "tuKhoaVi": [
      "tin nhắn",
      "đoạn chat",
      "điện thoại",
      "gia đình",
      "cảm động",
      "hội thoại",
      "bong bóng chat",
      "tình cảm"
    ],
    "bestFor": [
      "Chuyện ngắn có hai người nhắn tin",
      "Tình huống khách hỏi, shop trả lời",
      "Video cảm xúc có cú xoay cuối"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "chat story",
      "text bubbles",
      "phone screen",
      "typing indicator"
    ],
    "stylePrompt": "A short story told only through a phone chat. One smartphone floats slightly tilted over a warm purple-brown blurred background. Cream chat wallpaper, purple bubbles for me, white bubbles for the other person, time stamps and ticks, a keyboard at the bottom. Messages pop up one by one with a typing indicator; one draft is typed, deleted and rewritten. The last message triggers a burst of small hearts. Bold rounded title above the phone with one phrase in yellow.",
    "exampleSubject": "Mẹ lần đầu biết nhắn tin cho con"
  },
  {
    "id": "lr-kawaii-pastel",
    "ngayThem": "2026-12-25",
    "tag": "@kawaii-pastel",
    "nameVi": "Hoạt hình kawaii màu kẹo",
    "nameEn": "Pastel Kawaii Cartoon",
    "category": "explainer",
    "subCategory": "YouTube Editorial & Motion",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/008.md",
    "previewUrl": "/demos/lr-kawaii-pastel.webp",
    "demoVideoUrl": "/demos/lr-kawaii-pastel.mp4",
    "fileTai": {
      "anh": "/demos/lr-kawaii-pastel.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/008.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chú mèo tròn má hồng ngồi giữa phòng màu kẹo, kính lúp tròn soi vào bụng cho thấy bên trong đang có gì.",
    "tuKhoaVi": [
      "kawaii",
      "dễ thương",
      "mèo",
      "màu kẹo",
      "pastel",
      "trẻ em",
      "kính lúp",
      "đáng yêu",
      "Nhật Bản"
    ],
    "bestFor": [
      "Giải thích cho trẻ em, mẹ và bé",
      "Sản phẩm dễ thương, thú cưng",
      "Kiến thức đời sống nhẹ nhàng"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "kawaii",
      "pastel",
      "thick brown outline",
      "cute mascot",
      "magnifier"
    ],
    "stylePrompt": "Pastel kawaii cartoon with thick soft brown outlines and flat fills in mint, pink, cream and lavender. A round big-eyed animal with blushing cheeks sits in the centre of a tidy little room with a few cute props. A round magnifier slides in and shows a simple cute picture of what is happening inside. Tiny hearts and sound words float around. Rounded chunky lettering at the top, one white pill caption at the bottom. Gentle bouncing and blinking.",
    "exampleSubject": "Vì sao mèo kêu rừ rừ khi được vuốt"
  },
  {
    "id": "lr-toy-podium-3d",
    "ngayThem": "2026-12-25",
    "tag": "@toy-podium-3d",
    "nameVi": "Món đồ 3D bóng đổi màu trên bục",
    "nameEn": "Glossy 3D Toy on a Podium",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/016.md",
    "previewUrl": "/demos/lr-toy-podium-3d.webp",
    "demoVideoUrl": "/demos/lr-toy-podium-3d.mp4",
    "fileTai": {
      "anh": "/demos/lr-toy-podium-3d.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/016.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Món đồ 3D bóng loáng như nhựa xoay trên bục tròn, đổi ba màu kéo theo cả nền, rồi giá và nút mua đập xuống.",
    "tuKhoaVi": [
      "sản phẩm 3D",
      "bục tròn",
      "đổi màu",
      "nhựa bóng",
      "bán hàng",
      "giảm giá",
      "quảng cáo",
      "thương mại điện tử"
    ],
    "bestFor": [
      "Giới thiệu sản phẩm nhiều màu",
      "Video chốt giá, khuyến mãi",
      "Ra mắt món mới"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "3d product",
      "podium",
      "glossy plastic",
      "color swap",
      "price tag"
    ],
    "stylePrompt": "Vertical product ad in clean soft 3D. One glossy, rounded, toy-like product drops with a squash onto a white round podium against a seamless single-colour backdrop. A small colour selector switches through three colours, and product, backdrop and light all change together. Soft studio reflections, soft contact shadow, drifting bokeh. Heavy condensed headline at the top; at the end the old name is struck out, a big offer word slams in with a round badge and a button. Snappy, bouncy timing.",
    "exampleSubject": "Bình giữ nhiệt có ba màu mới"
  },
  {
    "id": "lr-liquid-marble",
    "ngayThem": "2026-12-25",
    "tag": "@liquid-marble",
    "nameVi": "Cẩm thạch lỏng gân vàng",
    "nameEn": "Liquid Marble with Gold Veins",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/018.md",
    "previewUrl": "/demos/lr-liquid-marble.webp",
    "demoVideoUrl": "/demos/lr-liquid-marble.mp4",
    "fileTai": {
      "anh": "/demos/lr-liquid-marble.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/018.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Mặt cẩm thạch hồng ngà chảy cuộn chậm, gân vàng lấp lánh, vài chữ mảnh hiện lên như hơi thở.",
    "tuKhoaVi": [
      "cẩm thạch",
      "đá hoa",
      "gân vàng",
      "sang trọng",
      "spa",
      "mỹ phẩm",
      "nhẹ nhàng",
      "thư giãn",
      "hồng"
    ],
    "bestFor": [
      "Mỹ phẩm, spa, trang sức",
      "Lời nhắn ngắn, thư giãn",
      "Nền cho tên thương hiệu"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "liquid marble",
      "gold veins",
      "beauty",
      "elegant serif",
      "slow flow"
    ],
    "stylePrompt": "Full-frame liquid marble slowly flowing: ivory white and blush pink swirling together with thin shimmering gold veins. Soft diffused light, silky surface, an occasional droplet sends one ripple through it. Almost nothing else on screen: a thin elegant serif phrase fades in at the centre, holds, dissolves into the next one, with a tiny wide-spaced line under it. Breathing pace, long holds, no hard cuts.",
    "exampleSubject": "Serum dưỡng da ra mắt"
  },
  {
    "id": "lr-silent-horror",
    "ngayThem": "2026-12-25",
    "tag": "@silent-horror",
    "nameVi": "Phim câm kinh dị bóng đổ",
    "nameEn": "Expressionist Silent Horror",
    "category": "explainer",
    "subCategory": "YouTube Editorial & Motion",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/029.md",
    "previewUrl": "/demos/lr-silent-horror.webp",
    "demoVideoUrl": "/demos/lr-silent-horror.mp4",
    "fileTai": {
      "anh": "/demos/lr-silent-horror.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/029.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Cầu thang méo mó trắng đen, cửa sổ xiên, cái bóng đen cao lớn tách khỏi tường bám theo cô gái cầm đèn.",
    "tuKhoaVi": [
      "kinh dị",
      "phim câm",
      "bóng đen",
      "cầu thang",
      "trắng đen",
      "rùng rợn",
      "ma",
      "căng thẳng"
    ],
    "bestFor": [
      "Truyện ma, chuyện rùng rợn",
      "Mở đầu giữ người xem",
      "Cảnh báo chiêu lừa theo kiểu bí ẩn"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "silent film",
      "german expressionism",
      "shadow",
      "crooked staircase",
      "horror"
    ],
    "stylePrompt": "Silent horror film look inspired by 1920s expressionist stage sets, in cold black and grey. A crooked staircase with striped steps, leaning windows, painted hard shadows, no straight verticals. A small figure with a lantern climbs, and a tall hooded shadow slowly peels off the wall and follows. Film flicker, grain, vignette. Text appears only as short ornate intertitle cards. Slow creeping movement, then one sudden dark cut.",
    "exampleSubject": "Tiếng bước chân sau lưng lúc nửa đêm"
  },
  {
    "id": "lr-kinetic-sand",
    "ngayThem": "2026-12-25",
    "tag": "@kinetic-sand",
    "nameVi": "Cắt cát động nhiều lớp",
    "nameEn": "Kinetic Sand Slicing",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/030.md",
    "previewUrl": "/demos/lr-kinetic-sand.webp",
    "demoVideoUrl": "/demos/lr-kinetic-sand.mp4",
    "fileTai": {
      "anh": "/demos/lr-kinetic-sand.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/030.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Con dao cắt khối cát nhiều lớp màu thành từng lát đổ xuống, lát cuối lộ vòng tròn cầu vồng bên trong.",
    "tuKhoaVi": [
      "cắt cát",
      "thỏa mãn",
      "xả stress",
      "nhiều lớp màu",
      "dao cắt",
      "3D",
      "thư giãn",
      "gây nghiện"
    ],
    "bestFor": [
      "Video thỏa mãn giữ người xem",
      "Chia nhỏ một con số thành từng lát",
      "Lộ điều bất ngờ bên trong"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "kinetic sand",
      "oddly satisfying",
      "slicing",
      "layers",
      "3d"
    ],
    "stylePrompt": "Oddly satisfying 3D video. A solid block of kinetic sand with neat coloured layers (blue, orange, green, purple) sits on a cream table with candy sprinkles. A flat blade presses down and cuts clean slices that lean, fall and crumble softly at the edges; the final cut reveals a hidden rainbow ring pattern inside. Fine grainy matte texture, soft daylight, close three-quarter camera that barely moves. One rounded caption pill per slice.",
    "exampleSubject": "Lương tháng cắt thành từng khoản"
  },
  {
    "id": "lr-azulejo-tiles",
    "ngayThem": "2026-12-25",
    "tag": "@azulejo-tiles",
    "nameVi": "Tranh gạch men xanh Bồ Đào Nha",
    "nameEn": "Azulejo Blue Tiles",
    "category": "artmotion",
    "subCategory": "Hội họa chuyển động",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/031.md",
    "previewUrl": "/demos/lr-azulejo-tiles.webp",
    "demoVideoUrl": "/demos/lr-azulejo-tiles.mp4",
    "fileTai": {
      "anh": "/demos/lr-azulejo-tiles.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/031.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Bức tranh ghép từ gạch men trắng xanh, cô gái đứng bên cửa sổ nhìn ra biển, gạch lật từng cột để đổi cảnh.",
    "tuKhoaVi": [
      "gạch men",
      "xanh trắng",
      "Bồ Đào Nha",
      "hoa văn",
      "cổ điển",
      "lật ô",
      "biển",
      "du lịch"
    ],
    "bestFor": [
      "Du lịch, văn hóa, ẩm thực",
      "Kể một từ, một câu nói hay",
      "Bộ sưu tập gốm, nội thất"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "azulejo",
      "blue and white tiles",
      "portuguese",
      "tile flip"
    ],
    "stylePrompt": "A picture painted in cobalt blue on glazed white square ceramic tiles, like an old Portuguese azulejo wall. Visible tile grid, hand-painted brush shading in several blues only, ornate scroll border and corner rosettes, a cartouche with elegant lettering on top. Inside the frame a quiet scene: a figure at an arched window looking at the sea. To change scene, tiles flip column by column in a wave and show the next picture. Slight glaze shine, no other colours.",
    "exampleSubject": "Từ khó dịch nhất trong tiếng Bồ Đào Nha"
  },
  {
    "id": "lr-puppet-diner",
    "ngayThem": "2026-12-25",
    "tag": "@puppet-diner",
    "nameVi": "Rối gỗ 3D trong quán đêm",
    "nameEn": "Puppet Diner at Night",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/035.md",
    "previewUrl": "/demos/lr-puppet-diner.webp",
    "demoVideoUrl": "/demos/lr-puppet-diner.mp4",
    "fileTai": {
      "anh": "/demos/lr-puppet-diner.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/035.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Ông chủ quán là con rối gỗ có khớp tay, đứng sau quầy dưới ánh đèn vàng, ngoài kia phố mưa ướt soi bóng đèn.",
    "tuKhoaVi": [
      "rối gỗ",
      "quán ăn",
      "đêm mưa",
      "ấm áp",
      "3D",
      "kể chuyện",
      "hoài niệm",
      "điện ảnh"
    ],
    "bestFor": [
      "Kể chuyện quán nhỏ, nghề nghiệp",
      "Tâm sự cuối ngày",
      "Phim ngắn thương hiệu ẩm thực"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "wooden puppet",
      "stop motion look",
      "diner",
      "rainy night",
      "warm light"
    ],
    "stylePrompt": "Miniature stop-motion style 3D set. A tiny eatery glows amber on a rainy night street, wet asphalt mirroring its lights; then inside, an old shopkeeper made as a wooden puppet with visible ball joints and round glasses stands behind the counter. Warm tungsten lamp above, neon sign behind, calendar on the tiled wall, steam and dust in the light. Shallow depth of field, small stepped puppet movements, slow push-in. Small soft subtitle at the top.",
    "exampleSubject": "Bát phở cuối cùng trong đêm giao thừa"
  },
  {
    "id": "lr-material-switch",
    "ngayThem": "2026-12-25",
    "tag": "@material-switch",
    "nameVi": "Một cảnh biến qua mười chất liệu",
    "nameEn": "One Scene, Ten Materials",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/037.md",
    "previewUrl": "/demos/lr-material-switch.webp",
    "demoVideoUrl": "/demos/lr-material-switch.mp4",
    "fileTai": {
      "anh": "/demos/lr-material-switch.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/037.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Cùng một cảnh khinh khí cầu giữ nguyên bố cục, nhưng cứ mỗi giây lại thành đèn LED, nét laser, dập nổi vàng, hạt nhựa.",
    "tuKhoaVi": [
      "biến hóa",
      "chất liệu",
      "đổi phong cách",
      "khinh khí cầu",
      "chuyển cảnh",
      "LED",
      "laser",
      "dập nổi"
    ],
    "bestFor": [
      "Khoe nhiều phong cách trong một video",
      "Trước và sau, nhiều phiên bản",
      "Mở đầu bắt mắt"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "style switch",
      "material transition",
      "same composition",
      "wipe"
    ],
    "stylePrompt": "One simple composition stays locked in place while its material changes every second: LED dots, green oscilloscope lines, embossed gold foil, plastic beads, oil paint, graffiti on brick, neon line, pixel dither. Shapes and positions never move, so the eye compares materials only. Each change is a fast diagonal wipe on the beat. Small label at the top names and numbers the material; one caption bar at the bottom stays constant.",
    "exampleSubject": "Một chiếc áo qua mười phong cách"
  },
  {
    "id": "lr-action-trailer",
    "ngayThem": "2026-12-25",
    "tag": "@action-trailer",
    "nameVi": "Trailer phim hành động nhại",
    "nameEn": "Mock Action Movie Trailer",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/039.md",
    "previewUrl": "/demos/lr-action-trailer.webp",
    "demoVideoUrl": "/demos/lr-action-trailer.mp4",
    "fileTai": {
      "anh": "/demos/lr-action-trailer.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/039.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Món đồ bình thường được dựng như phim bom tấn: lửa nổ, khói, bay chậm, rồi tên hiện bằng chữ kim loại khổng lồ.",
    "tuKhoaVi": [
      "trailer",
      "phim hành động",
      "nổ",
      "lửa",
      "chậm",
      "chữ kim loại",
      "hài",
      "hoành tráng"
    ],
    "bestFor": [
      "Quảng cáo hài cho tiệm nhỏ",
      "Ra mắt, đếm ngược khuyến mãi",
      "Làm quá một chuyện nhỏ"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "movie trailer",
      "explosion",
      "slow motion",
      "metal title",
      "parody"
    ],
    "stylePrompt": "Parody blockbuster trailer for an ordinary product. Dark teal space, the object tumbles in slow motion through a fireball, sparks and drifting smoke, hit by hard rim light. Between shots, black cards with short tense lines in wide steel capitals. Finale: light rays burst from behind the object and a huge bevelled chrome-and-gold title slams in with a camera shake, small credit block and a red button below. Deadly serious tone, orange against teal.",
    "exampleSubject": "Tiệm giặt sấy mở cửa 24/7"
  },
  {
    "id": "lr-photocopy-zine",
    "ngayThem": "2026-12-25",
    "tag": "@photocopy-zine",
    "nameVi": "Báo tay photocopy cắt dán",
    "nameEn": "Photocopied Punk Zine",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/048.md",
    "previewUrl": "/demos/lr-photocopy-zine.webp",
    "demoVideoUrl": "/demos/lr-photocopy-zine.mp4",
    "fileTai": {
      "anh": "/demos/lr-photocopy-zine.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/048.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Trang báo tự làm trắng đen lem mực, chữ cắt từ báo, chấm tram, băng keo và một màu đỏ cam đập vào mắt.",
    "tuKhoaVi": [
      "zine",
      "photocopy",
      "cắt dán",
      "đường phố",
      "nổi loạn",
      "trắng đen đỏ",
      "băng keo",
      "streetwear"
    ],
    "bestFor": [
      "Thời trang đường phố, đợt hàng mới",
      "Tuyên bố, quan điểm mạnh",
      "Sự kiện âm nhạc"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "punk zine",
      "photocopy",
      "ransom note letters",
      "halftone",
      "tape"
    ],
    "stylePrompt": "Do-it-yourself punk zine page, photocopied in rough black and white with toner smudges, coarse halftone dots and torn edges, plus one single orange-red ink. Ransom-note headline made of mismatched cut-out letters. Scissors cut along dashed lines, stickers get slapped on, strips of tape hold small boxes with icons. Everything jitters at a low frame rate as if each frame were copied again. Barcode, tiny fake column text, round stamp badge.",
    "exampleSubject": "Đợt áo mới chỉ có 100 chiếc"
  },
  {
    "id": "lr-balloon-twist",
    "ngayThem": "2026-12-25",
    "tag": "@balloon-twist",
    "nameVi": "Bóng bay xoắn thành nhân vật",
    "nameEn": "Twisted Balloon Characters",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/050.md",
    "previewUrl": "/demos/lr-balloon-twist.webp",
    "demoVideoUrl": "/demos/lr-balloon-twist.mp4",
    "fileTai": {
      "anh": "/demos/lr-balloon-twist.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/050.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chú cá sấu ghép từ bóng bay xoắn đứng giữa phòng hồng, thân bóng căng phản sáng, bóng bay nhỏ bay lên.",
    "tuKhoaVi": [
      "bóng bay",
      "bóng xoắn",
      "dễ thương",
      "3D",
      "sinh nhật",
      "cá sấu",
      "vui nhộn",
      "trẻ em"
    ],
    "bestFor": [
      "Sản phẩm trẻ em, tiệc sinh nhật",
      "Quảng cáo vui, dễ nhớ",
      "Giải thích nhẹ nhàng"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "balloon animal",
      "3d",
      "pastel room",
      "glossy latex",
      "cute"
    ],
    "stylePrompt": "Cute 3D world where every character and prop is made of twisted modelling balloons: long latex segments with pinched joints, visible knots, tight glossy highlights and slightly see-through edges. A green balloon animal with googly eyes and a red bow stands in a soft pink studio room, a pump and spare balloons on a turquoise balloon table. Movements squeak, bounce and wobble; one balloon inflates and twists into a new object. Chunky yellow numbers and speech bubble.",
    "exampleSubject": "Tiệm bánh sinh nhật giao trong 2 giờ"
  },
  {
    "id": "lr-anime-food",
    "ngayThem": "2026-12-25",
    "tag": "@anime-food",
    "nameVi": "Món ăn anime lấp lánh",
    "nameEn": "Sparkling Anime Food",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/053.md",
    "previewUrl": "/demos/lr-anime-food.webp",
    "demoVideoUrl": "/demos/lr-anime-food.mp4",
    "fileTai": {
      "anh": "/demos/lr-anime-food.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/053.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Cận cảnh bát nước dùng vẽ kiểu anime vàng óng, mỡ hành lấp lánh, đũa gắp lên bốc hơi rồi lùi ra quán đêm.",
    "tuKhoaVi": [
      "món ăn",
      "anime",
      "bát mì",
      "lấp lánh",
      "nóng hổi",
      "đũa gắp",
      "quán ăn",
      "ẩm thực",
      "thèm ăn"
    ],
    "bestFor": [
      "Quán ăn, món mới",
      "Review đồ ăn không cần quay thật",
      "Mở đầu video ẩm thực"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "anime food",
      "glossy broth",
      "steam",
      "sparkles",
      "noodles"
    ],
    "stylePrompt": "Appetising food in high-detail anime background style. Extreme close-up of a blue-and-white bowl: golden glossy broth with round oil highlights, bright toppings, curling steam and small star sparkles. Chopsticks lift the noodles in slow motion and droplets shine. Then the camera pulls back to a cosy night eatery with red lanterns and a dark wooden table. Warm orange light, painted textures, rich saturated colours. A red ribbon with the dish name lands at the end.",
    "exampleSubject": "Bát bún bò đầu tiên của ngày mưa"
  },
  {
    "id": "lr-fluffy-candy",
    "ngayThem": "2026-12-25",
    "tag": "@fluffy-candy",
    "nameVi": "Thế giới kẹo 3D lông xù",
    "nameEn": "Fluffy Candy 3D World",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/055.md",
    "previewUrl": "/demos/lr-fluffy-candy.webp",
    "demoVideoUrl": "/demos/lr-fluffy-candy.mp4",
    "fileTai": {
      "anh": "/demos/lr-fluffy-candy.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/055.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Cục bông trắng xù đeo nơ hồng bước ra từ cỗ máy màu kẹo, bong bóng xà phòng bay khắp nơi.",
    "tuKhoaVi": [
      "lông xù",
      "bông",
      "màu kẹo",
      "thú cưng",
      "3D",
      "dễ thương",
      "bong bóng",
      "trước sau"
    ],
    "bestFor": [
      "Thú cưng, chăm sóc, giặt là",
      "Trước và sau khi dùng sản phẩm",
      "Đồ chơi, quà tặng"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "fluffy fur",
      "pastel 3d",
      "candy world",
      "before after",
      "cute"
    ],
    "stylePrompt": "Soft pastel 3D candy world in pink, lilac and mint. A small round character covered in long fluffy fur, tiny face, pink bow. It starts muddy and matted, rolls into a rounded toy-like machine with a big round door, bubbles fly, and it bounces out bright white and extra fluffy. Fur strands move and catch the light. Smooth plastic props, soap bubbles, creamy soft shadows. Small label pills say BEFORE and AFTER; a progress bar fills up.",
    "exampleSubject": "Chú cún lấm bùn đi tắm"
  },
  {
    "id": "lr-nineties-desktop",
    "ngayThem": "2026-12-25",
    "tag": "@nineties-desktop",
    "nameVi": "Màn hình máy tính thập niên 90",
    "nameEn": "1990s Pixel Desktop",
    "category": "explainer",
    "subCategory": "SaaS & Tech 3D",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/056.md",
    "previewUrl": "/demos/lr-nineties-desktop.webp",
    "demoVideoUrl": "/demos/lr-nineties-desktop.mp4",
    "fileTai": {
      "anh": "/demos/lr-nineties-desktop.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/056.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Màn hình máy tính cũ bằng pixel, con trỏ bấm mở từng cửa sổ, hộp cài đặt chạy phần trăm trên nền hoàng hôn tím.",
    "tuKhoaVi": [
      "máy tính cũ",
      "thập niên 90",
      "cửa sổ",
      "hộp thoại",
      "pixel",
      "hoài niệm",
      "cài đặt",
      "con trỏ"
    ],
    "bestFor": [
      "Giới thiệu tính năng theo kiểu hoài niệm",
      "Danh sách từng mục bật lên",
      "Shop online, đồ thủ công"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "90s desktop",
      "pixel art",
      "pop-up windows",
      "install dialog",
      "retro ui"
    ],
    "stylePrompt": "A 1990s home computer desktop drawn in pixel art. Dithered purple sunset wallpaper with a mountain silhouette, blocky icons on the left, a taskbar at the bottom, grey bevelled windows with a coloured title bar. An arrow cursor moves by itself, double-clicks, and windows pop open hard with no easing: an install dialog with a filling progress bar, stacked cards for each feature, a final window with one big button. Bitmap font, limited palette, tiny clicks.",
    "exampleSubject": "Cài đặt thói quen mới, phiên bản 1.0"
  },
  {
    "id": "lr-frutiger-aero",
    "ngayThem": "2026-12-25",
    "tag": "@frutiger-aero",
    "nameVi": "Trời xanh kính bóng đầu 2000",
    "nameEn": "Frutiger Aero Gloss",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/061.md",
    "previewUrl": "/demos/lr-frutiger-aero.webp",
    "demoVideoUrl": "/demos/lr-frutiger-aero.mp4",
    "fileTai": {
      "anh": "/demos/lr-frutiger-aero.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/061.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Trời xanh, đồi cỏ mướt, bong bóng kính bóng loáng và chai nước trong veo như giao diện máy tính năm 2007.",
    "tuKhoaVi": [
      "trời xanh",
      "bong bóng",
      "kính bóng",
      "năm 2000",
      "tươi mát",
      "cỏ xanh",
      "nước",
      "trong veo",
      "hoài niệm"
    ],
    "bestFor": [
      "Đồ uống, nước, sản phẩm sạch",
      "Ứng dụng muốn gợi hoài niệm",
      "Video mùa hè"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "frutiger aero",
      "glossy",
      "y2k",
      "bubbles",
      "green hills",
      "blue sky"
    ],
    "stylePrompt": "Mid-2000s glossy optimism, the Frutiger Aero look. Bright blue sky with sun flare and fluffy clouds, saturated rolling green grass, floating soap bubbles, water droplets and a few flying leaves. The product sits in crystal glass and shiny gel shapes with strong white highlights on the upper half. Buttons are aqua capsules with inner glow. Everything clean, wet, transparent and airy. Bubbles rise and pop, light sweeps over the glass, friendly rounded lettering.",
    "exampleSubject": "Nước khoáng vị chanh mới"
  },
  {
    "id": "lr-knit-world",
    "ngayThem": "2026-12-25",
    "tag": "@knit-world",
    "nameVi": "Thế giới đan len từng mũi",
    "nameEn": "Knitted Yarn World",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/065.md",
    "previewUrl": "/demos/lr-knit-world.webp",
    "demoVideoUrl": "/demos/lr-knit-world.mp4",
    "fileTai": {
      "anh": "/demos/lr-knit-world.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/065.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Cả khung hình là vải len đan: đồi len, mặt trời len, chú heo len rung nhẹ như quay từng khung.",
    "tuKhoaVi": [
      "len",
      "đan móc",
      "thủ công",
      "ấm áp",
      "dễ thương",
      "mùa đông",
      "từng mũi",
      "đồ handmade"
    ],
    "bestFor": [
      "Đồ thủ công, len, quà tặng",
      "Chuyện nhẹ nhàng cho bé",
      "Mùa đông, Giáng sinh"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "knitted",
      "yarn",
      "crochet",
      "stop motion",
      "cozy"
    ],
    "stylePrompt": "The entire frame is one piece of knitting. Sky, hills and ground are rows of V-shaped stitches in soft wool colours, the lower half a granny-square crochet blanket. Raised knitted pieces, a yellow sun with looped rays, puffy clouds, a pink piglet, are sewn on top with visible yarn thickness and tiny shadows. Movement is choppy like stop-motion at eight frames a second, and new shapes grow stitch by stitch. Text sits on a sewn cream label.",
    "exampleSubject": "Tiệm len nhỏ mở lớp cuối tuần"
  },
  {
    "id": "lr-frost-window",
    "ngayThem": "2026-12-25",
    "tag": "@frost-window",
    "nameVi": "Kính đóng băng tan lộ ánh đèn",
    "nameEn": "Frosted Window Melting",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/066.md",
    "previewUrl": "/demos/lr-frost-window.webp",
    "demoVideoUrl": "/demos/lr-frost-window.mp4",
    "fileTai": {
      "anh": "/demos/lr-frost-window.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/066.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Băng hoa phủ kín ô kính xanh lạnh, một lỗ tan dần mở ra, bên trong là tách cà phê và ánh đèn vàng nhòe.",
    "tuKhoaVi": [
      "băng",
      "kính",
      "mùa đông",
      "ấm lạnh",
      "cà phê",
      "lộ dần",
      "ánh đèn",
      "ấm cúng"
    ],
    "bestFor": [
      "Đồ uống nóng, quán cà phê",
      "Hé lộ sản phẩm mới",
      "Video mùa lạnh, Giáng sinh"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "frost",
      "ice crystals",
      "window",
      "reveal",
      "warm bokeh"
    ],
    "stylePrompt": "A cold night-blue window pane covered edge to edge with feathery fern-like ice crystals growing in fine detail. In the centre the frost melts from one warm spot, water beads run down, and the hole widens to reveal a softly blurred cosy interior: golden bokeh lights and one hot cup in focus. Strong contrast of icy blue outside and amber inside. Slow and quiet; a serif line fades in over the melted area at the end.",
    "exampleSubject": "Quán nhỏ mở cửa sáng mùa đông"
  },
  {
    "id": "lr-gummy-jelly",
    "ngayThem": "2026-12-25",
    "tag": "@gummy-jelly",
    "nameVi": "Thạch dẻo trong suốt nảy rung",
    "nameEn": "Bouncy Gummy Jelly 3D",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/067.md",
    "previewUrl": "/demos/lr-gummy-jelly.webp",
    "demoVideoUrl": "/demos/lr-gummy-jelly.mp4",
    "fileTai": {
      "anh": "/demos/lr-gummy-jelly.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/067.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Vòng kẹo phủ đường, khối thạch và gấu dẻo trong suốt rơi xuống sàn gương tím, nảy và rung bần bật.",
    "tuKhoaVi": [
      "kẹo dẻo",
      "thạch",
      "gấu dẻo",
      "trong suốt",
      "nảy",
      "rung",
      "đồ ăn vặt",
      "3D",
      "ngọt ngào"
    ],
    "bestFor": [
      "Kẹo, đồ ăn vặt, trà sữa",
      "Quảng cáo màu sắc cho giới trẻ",
      "Mở đầu vui mắt"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "gummy",
      "jelly",
      "translucent",
      "bouncy",
      "3d candy"
    ],
    "stylePrompt": "Playful 3D candy scene. Translucent jelly cubes, gummy bears and a big sugar-coated ring fall onto a purple-pink mirror floor, squash, bounce and wobble with believable jelly physics. Light passes through the candy and glows at the thin edges; tiny sugar crystals sparkle. Saturated red, lime, violet and blue. Seamless gradient background, clear reflections, low close camera. The brand name in glossy rounded letters wobbles in the same way.",
    "exampleSubject": "Hộp kẹo dẻo vị trái cây mới"
  },
  {
    "id": "lr-pearl-desert",
    "ngayThem": "2026-12-25",
    "tag": "@pearl-desert",
    "nameVi": "Sa mạc xà cừ siêu thực",
    "nameEn": "Pearl Desert Dreamscape",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/069.md",
    "previewUrl": "/demos/lr-pearl-desert.webp",
    "demoVideoUrl": "/demos/lr-pearl-desert.mp4",
    "fileTai": {
      "anh": "/demos/lr-pearl-desert.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/069.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Sa mạc tím ánh ngọc trai, vật thể sáng trắng treo trên trời, cây pha lê mọc lên, phụ đề hiện từng cụm như truyện ngắn.",
    "tuKhoaVi": [
      "sa mạc",
      "ngọc trai",
      "xà cừ",
      "siêu thực",
      "khoa học viễn tưởng",
      "mơ màng",
      "tím",
      "huyền ảo"
    ],
    "bestFor": [
      "Truyện ngắn viễn tưởng",
      "Nước hoa, mỹ phẩm cao cấp",
      "Video nhạc nhẹ"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "pearlescent",
      "surreal desert",
      "sci-fi",
      "dreamy",
      "iridescent"
    ],
    "stylePrompt": "Surreal 3D dreamscape in violet and lilac. An empty desert whose dunes and crystals have a mother-of-pearl sheen that shifts between pink, white and blue. Smooth pearl spheres hang in a hazy dusk sky; a glowing ringed object floats down and casts a soft column of light, and pale crystal plants grow where it touches. Slow gliding camera, floating dust, soft bloom. White serif subtitles appear phrase by phrase, like a tiny science-fiction story.",
    "exampleSubject": "Người ngoài hành tinh chỉ đến để trồng cây"
  },
  {
    "id": "lr-velvet-stage",
    "ngayThem": "2026-12-25",
    "tag": "@velvet-stage",
    "nameVi": "Sân khấu nhung đỏ đèn rọi",
    "nameEn": "Red Velvet Stage Reveal",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/071.md",
    "previewUrl": "/demos/lr-velvet-stage.webp",
    "demoVideoUrl": "/demos/lr-velvet-stage.mp4",
    "fileTai": {
      "anh": "/demos/lr-velvet-stage.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/071.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Rèm nhung đỏ viền vàng mở ra giữa hai giá nến, món đồ hiện lên trong vòng sáng tròn như nhân vật chính.",
    "tuKhoaVi": [
      "sân khấu",
      "rèm nhung",
      "đèn rọi",
      "sang trọng",
      "ra mắt",
      "đỏ vàng",
      "bất ngờ",
      "nhà hát"
    ],
    "bestFor": [
      "Hé lộ sản phẩm, giải thưởng",
      "Mời sự kiện, khai trương",
      "Mở đầu trang trọng"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "opera stage",
      "red velvet curtain",
      "spotlight",
      "gold frame",
      "reveal"
    ],
    "stylePrompt": "An opera-house stage seen straight on, perfectly symmetrical. Heavy crimson velvet curtains with gold fringe inside an ornate gilded frame, tall candelabras with real flames on both sides, dark polished floor. The curtains part, a round spotlight snaps on and one object rises into it, slowly turning, with floating golden dust and a hint of smoke. Deep red, gold and black only. Elegant serif title and date fade in on the stage floor.",
    "exampleSubject": "Món đặc biệt của tối thứ Bảy"
  },
  {
    "id": "lr-sequin-macro",
    "ngayThem": "2026-12-25",
    "tag": "@sequin-macro",
    "nameVi": "Siêu cận mặt vải hạt cườm",
    "nameEn": "Bead and Sequin Macro",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/073.md",
    "previewUrl": "/demos/lr-sequin-macro.webp",
    "demoVideoUrl": "/demos/lr-sequin-macro.mp4",
    "fileTai": {
      "anh": "/demos/lr-sequin-macro.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/073.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Ống kính siêu cận lướt trên bề mặt hạt cườm xanh tím li ti, chỉ một hoa văn tròn như con mắt được lấy nét.",
    "tuKhoaVi": [
      "siêu cận",
      "macro",
      "hạt cườm",
      "kim sa",
      "lấp lánh",
      "chi tiết",
      "xóa phông",
      "chất liệu"
    ],
    "bestFor": [
      "Khoe chất liệu vải, túi, trang sức",
      "Sự thật thú vị về thiên nhiên",
      "Mở đầu gây tò mò"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "macro",
      "beads",
      "sequins",
      "shallow depth of field",
      "bokeh"
    ],
    "stylePrompt": "Extreme macro shot gliding over a curved surface covered in thousands of tiny glass beads and scales in electric blue and violet, with two dark seams running through it. Razor-thin depth of field: only one round amber-and-teal eye pattern is sharp, everything else melts into sparkling bokeh. A few clear droplets sit on the beads. Tiny specular glints flicker as the light moves. Slow focus pull and side drift; a soft serif line at the bottom.",
    "exampleSubject": "Nhìn thật gần một chiếc váy đính cườm"
  },
  {
    "id": "lr-spirograph-70s",
    "ngayThem": "2026-12-25",
    "tag": "@spirograph-70s",
    "nameVi": "Thước vẽ hoa văn thập niên 70",
    "nameEn": "1970s Spirograph Drawing",
    "category": "artmotion",
    "subCategory": "Hội họa chuyển động",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/075.md",
    "previewUrl": "/demos/lr-spirograph-70s.webp",
    "demoVideoUrl": "/demos/lr-spirograph-70s.mp4",
    "fileTai": {
      "anh": "/demos/lr-spirograph-70s.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/075.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Bánh răng nhựa quay trên giấy trong nắng chiều, bút màu vẽ dần bông hoa nhiều cánh, hình ngả nâu như tivi cũ.",
    "tuKhoaVi": [
      "thước vẽ",
      "hoa văn",
      "thập niên 70",
      "hoài niệm",
      "nắng chiều",
      "bút màu",
      "đồ chơi",
      "vòng xoay"
    ],
    "bestFor": [
      "Đồ chơi, họa cụ, thủ công",
      "Video hoài niệm tuổi thơ",
      "Nền cho lời kể nhẹ"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "spirograph",
      "1970s tv ad",
      "geometric flower",
      "warm film",
      "nostalgia"
    ],
    "stylePrompt": "A warm 1970s television commercial look: rounded picture corners, faded brown-orange film colour, soft grain and gentle flicker. From above, late afternoon window light falls on a checkered tablecloth and a sheet of paper. A toothed plastic wheel rolls inside a ring and a coloured pen draws a looping geometric flower line by line, in pink, green, yellow and blue, until the pattern glows. Rounded bubbly 70s lettering at the end. Slow and hypnotic.",
    "exampleSubject": "Món đồ chơi của tuổi thơ bố mẹ"
  },
  {
    "id": "lr-sketch-to-dish",
    "ngayThem": "2026-12-25",
    "tag": "@sketch-to-dish",
    "nameVi": "Phác chì hóa món thật",
    "nameEn": "Pencil Sketch to Real Dish",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/076.md",
    "previewUrl": "/demos/lr-sketch-to-dish.webp",
    "demoVideoUrl": "/demos/lr-sketch-to-dish.mp4",
    "fileTai": {
      "anh": "/demos/lr-sketch-to-dish.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/076.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Món ăn được phác bằng chì trên giấy kẻ, tờ giấy trượt đi và tô mì đủ màu nằm đúng vị trí nét vẽ.",
    "tuKhoaVi": [
      "phác thảo",
      "bút chì",
      "món ăn",
      "nhìn từ trên",
      "bàn gỗ",
      "biến hóa",
      "trước sau",
      "ẩm thực"
    ],
    "bestFor": [
      "Quán ăn giới thiệu món",
      "Từ ý tưởng tới thành phẩm",
      "Trước và sau"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "pencil sketch",
      "top-down food",
      "match cut",
      "reveal",
      "ramen"
    ],
    "stylePrompt": "Top-down shot. On lined cream paper a pencil sketches a dish and its side plates as thin grey outlines. Then the paper slides away and the finished full-colour dish sits in exactly the same place on a dark wooden table: glossy toppings, curling steam, folded cloth, spoon and dipping bowls. Perfect match between drawn lines and real shapes is the whole trick. A tiny switch at the top flips from SKETCH to REAL. Calm rhythm, warm light, elegant serif line at the end.",
    "exampleSubject": "Từ bản vẽ đến chiếc bánh cưới"
  },
  {
    "id": "lr-indigo-batik",
    "ngayThem": "2026-12-25",
    "tag": "@indigo-batik",
    "nameVi": "Vải chàm vẽ sáp ong",
    "nameEn": "Indigo Wax-Resist Cloth",
    "category": "artmotion",
    "subCategory": "Hội họa chuyển động",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/078.md",
    "previewUrl": "/demos/lr-indigo-batik.webp",
    "demoVideoUrl": "/demos/lr-indigo-batik.mp4",
    "fileTai": {
      "anh": "/demos/lr-indigo-batik.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/078.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Tấm vải nhấc khỏi chum nhuộm, màu xanh lục loang dần thành chàm đậm, hoa văn trắng vẽ sáp hiện rõ từng vòng.",
    "tuKhoaVi": [
      "vải chàm",
      "nhuộm",
      "sáp ong",
      "thổ cẩm",
      "vùng cao",
      "hoa văn",
      "thủ công",
      "dân tộc",
      "xanh chàm"
    ],
    "bestFor": [
      "Đồ thủ công, vải, trang trí nhà",
      "Chuyện làng nghề, du lịch",
      "Quy trình làm ra sản phẩm"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "indigo batik",
      "wax resist",
      "dye",
      "textile",
      "handmade"
    ],
    "stylePrompt": "Handwoven cloth fills the frame, hanging and rippling slightly, with visible coarse threads. It has just come out of the dye vat: wet yellow-green slowly oxidises into deep indigo from the edges inward. White wax-resist lines stay clean and form concentric sun circles, spirals, dots and zigzag borders, slightly uneven like hand work. Only indigo, white and a fading green. The fabric drips, settles, and short white serif text appears in the lower band.",
    "exampleSubject": "Một tấm vải chàm mất bao nhiêu ngày"
  },
  {
    "id": "lr-water-puppet-night",
    "ngayThem": "2026-12-25",
    "tag": "@water-puppet-night",
    "nameVi": "Múa rối nước đêm hội",
    "nameEn": "Water Puppet Night Stage",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/079.md",
    "previewUrl": "/demos/lr-water-puppet-night.webp",
    "demoVideoUrl": "/demos/lr-water-puppet-night.mp4",
    "fileTai": {
      "anh": "/demos/lr-water-puppet-night.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/079.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Thủy đình mái đỏ thắp đèn lồng, con rối sơn bóng và rồng vàng phun nước diễn trên mặt hồ soi bóng.",
    "tuKhoaVi": [
      "rối nước",
      "thủy đình",
      "rồng",
      "đèn lồng",
      "lễ hội",
      "Việt Nam",
      "dân gian",
      "du lịch",
      "3D"
    ],
    "bestFor": [
      "Quảng bá du lịch, văn hóa Việt",
      "Kể tích xưa",
      "Tết, lễ hội"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "water puppet",
      "vietnamese",
      "lacquered 3d",
      "lanterns",
      "dragon",
      "reflection"
    ],
    "stylePrompt": "Vietnamese water puppet theatre at night, in rich 3D. A red-tiled pavilion with hanging lanterns and a woven bamboo screen stands in a dark pond; glossy lacquered wooden puppets, a farmer in a conical hat, ducks, a golden dragon, glide on the surface. The dragon spouts water, spray and small fireworks sparkle, and everything is mirrored in the rippling water. Deep blue night, vermilion, gold. Gentle swaying puppet motion, slow push toward the stage.",
    "exampleSubject": "Chú Tễu kể chuyện làng"
  },
  {
    "id": "lr-minhwa-tiger",
    "ngayThem": "2026-12-25",
    "tag": "@minhwa-tiger",
    "nameVi": "Tranh cuộn hổ dân gian Hàn Quốc",
    "nameEn": "Korean Minhwa Scroll",
    "category": "artmotion",
    "subCategory": "Hội họa chuyển động",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/080.md",
    "previewUrl": "/demos/lr-minhwa-tiger.webp",
    "demoVideoUrl": "/demos/lr-minhwa-tiger.mp4",
    "fileTai": {
      "anh": "/demos/lr-minhwa-tiger.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/080.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Tranh cuộn viền lụa xanh mở ra, chú hổ ngộ nghĩnh dưới gốc thông cử động như hình giấy cắt, chim khách đậu cành.",
    "tuKhoaVi": [
      "tranh dân gian",
      "hổ",
      "Hàn Quốc",
      "tranh cuộn",
      "cây thông",
      "giấy cũ",
      "ngộ nghĩnh",
      "truyền thống"
    ],
    "bestFor": [
      "Nhà hàng, sản phẩm Hàn Quốc",
      "Truyện cổ tích con vật",
      "Năm Dần, chúc mừng"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "minhwa",
      "korean folk painting",
      "tiger and magpie",
      "scroll",
      "paper cutout motion"
    ],
    "stylePrompt": "A Korean minhwa folk painting come alive. A hanging scroll with blue silk borders and wooden rollers opens on aged ivory paper. A goofy round-eyed tiger with dry-brush stripes sits under a red-barked pine, a magpie on the branch, curly cloud shapes and a flat red sun above, dotted grass below. Mineral pigments, naive proportions, no perspective. Parts move like jointed paper cut-outs: tail, head, wings. A red seal stamps the corner to finish.",
    "exampleSubject": "Con hổ sợ quả hồng khô"
  },
  {
    "id": "lr-kintsugi",
    "ngayThem": "2026-12-25",
    "tag": "@kintsugi",
    "nameVi": "Gốm vỡ hàn gắn bằng vàng",
    "nameEn": "Kintsugi Gold Repair",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/081.md",
    "previewUrl": "/demos/lr-kintsugi.webp",
    "demoVideoUrl": "/demos/lr-kintsugi.mp4",
    "fileTai": {
      "anh": "/demos/lr-kintsugi.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/081.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Mảnh bát vỡ bay lại ghép vào nhau trong nắng xiên, vàng lỏng chảy theo từng vết nứt, rồi trà xanh rót đầy.",
    "tuKhoaVi": [
      "gốm vỡ",
      "hàn gắn",
      "vàng",
      "Nhật Bản",
      "chữa lành",
      "bát trà",
      "sâu lắng",
      "3D"
    ],
    "bestFor": [
      "Bài học vượt qua đổ vỡ",
      "Đồ gốm, trà, thủ công",
      "Video chữa lành, truyền cảm hứng"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "kintsugi",
      "broken pottery",
      "liquid gold",
      "healing",
      "3d"
    ],
    "stylePrompt": "Quiet cinematic 3D on a dark brown background with one slanting beam of light. Shards of a dark ceramic bowl float in slow motion and fly back together, piece by piece. Molten gold runs along the cracks, glows, cools and stays as raised shining seams. The repaired bowl turns slowly and a thin stream of green tea fills it, light steam rising. Matte clay against bright gold, dust in the light, very little text, long pauses.",
    "exampleSubject": "Thất bại đầu tiên dạy tôi điều gì"
  },
  {
    "id": "lr-madhubani",
    "ngayThem": "2026-12-25",
    "tag": "@madhubani",
    "nameVi": "Tranh Madhubani Ấn Độ",
    "nameEn": "Madhubani Folk Painting",
    "category": "artmotion",
    "subCategory": "Hội họa chuyển động",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/082.md",
    "previewUrl": "/demos/lr-madhubani.webp",
    "demoVideoUrl": "/demos/lr-madhubani.mp4",
    "fileTai": {
      "anh": "/demos/lr-madhubani.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/082.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Đôi công xòe đuôi quanh cây đời, voi hồng bên hồ sen, mọi hình viền nét đôi và lấp kín hoa văn tự vẽ ra.",
    "tuKhoaVi": [
      "Ấn Độ",
      "chim công",
      "voi",
      "hoa văn",
      "dân gian",
      "rực rỡ",
      "đối xứng",
      "cưới hỏi"
    ],
    "bestFor": [
      "Tiệc cưới, bánh kẹo, quà tặng",
      "Giới thiệu văn hóa Ấn Độ",
      "Thiệp mời động"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "madhubani",
      "indian folk art",
      "peacock",
      "double outline",
      "symmetry"
    ],
    "stylePrompt": "Madhubani folk painting from India drawing itself on handmade paper with ragged edges. Flat bright magenta, blue, green and ochre inside double black outlines, every gap filled with fine hatching, dots and leaves. Two peacocks face each other around a tree of life, a sun with a face above, an elephant by a lotus pond below, all inside a patterned border. Strict left-right symmetry. Lines are drawn first, then colours fill in, then small parts sway.",
    "exampleSubject": "Lời mời đến đám cưới mùa xuân"
  },
  {
    "id": "lr-ebru-marbling",
    "ngayThem": "2026-12-25",
    "tag": "@ebru-marbling",
    "nameVi": "Vẽ màu trên mặt nước ebru",
    "nameEn": "Ebru Water Marbling",
    "category": "artmotion",
    "subCategory": "Hội họa chuyển động",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/083.md",
    "previewUrl": "/demos/lr-ebru-marbling.webp",
    "demoVideoUrl": "/demos/lr-ebru-marbling.mp4",
    "fileTai": {
      "anh": "/demos/lr-ebru-marbling.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/083.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Đốm màu nổi trên khay nước, cây kim kéo nhẹ biến chúng thành trái tim, tờ giấy úp xuống là in được cả bức tranh.",
    "tuKhoaVi": [
      "ebru",
      "vẽ trên nước",
      "loang màu",
      "Thổ Nhĩ Kỳ",
      "cây kim",
      "thư giãn",
      "nghệ thuật",
      "in giấy"
    ],
    "bestFor": [
      "Video thư giãn, mê mắt",
      "Họa cụ, giấy, thiệp",
      "Nền cho lời nhắn yêu thương"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "ebru",
      "water marbling",
      "top-down",
      "paint drops",
      "satisfying"
    ],
    "stylePrompt": "Turkish ebru marbling filmed from directly above. A shallow tray of thickened water; drops of red, green, blue, yellow and white paint fall and spread into floating rounded patches that never mix. A thin needle drags through them and pulls the colours into veins, then into a layered heart or flower. Finally a sheet of paper is laid on the surface and lifted with the finished print. Crisp colour edges, slight wet shine, slow hypnotic hand rhythm.",
    "exampleSubject": "Tấm thiệp làm từ nước và màu"
  },
  {
    "id": "lr-weaving-loom",
    "ngayThem": "2026-12-25",
    "tag": "@weaving-loom",
    "nameVi": "Khung cửi dệt từng hàng sợi",
    "nameEn": "Weaving Loom Pattern",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/085.md",
    "previewUrl": "/demos/lr-weaving-loom.webp",
    "demoVideoUrl": "/demos/lr-weaving-loom.mp4",
    "fileTai": {
      "anh": "/demos/lr-weaving-loom.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/085.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Khung cửi dệt từng hàng sợi xanh đỏ vàng, dải vải hoa văn dài dần rồi quấn thành chiếc khăn trên ma-nơ-canh.",
    "tuKhoaVi": [
      "dệt vải",
      "khung cửi",
      "thổ cẩm",
      "khăn",
      "hoa văn",
      "thủ công",
      "thời trang",
      "sợi"
    ],
    "bestFor": [
      "Thời trang, vải, làng nghề",
      "Kiên trì từng chút một",
      "Quy trình làm ra sản phẩm"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "weaving",
      "loom",
      "kente pattern",
      "textile",
      "scarf"
    ],
    "stylePrompt": "A wooden loom seen from the front. Rows of thread in green, gold, red and black lock into place one by one with a steady beat, building bold geometric blocks in the style of a woven festival cloth. Threads have thickness and tiny shadows. When the strip is long enough, strips join side by side into fabric, and the fabric wraps around a tailor’s mannequin as a finished scarf in a dim shop with shelves of folded cloth. Rhythmic, tactile, proud.",
    "exampleSubject": "Chiếc khăn dệt trong bảy ngày"
  },
  {
    "id": "lr-fileteado-sign",
    "ngayThem": "2026-12-25",
    "tag": "@fileteado-sign",
    "nameVi": "Biển hiệu hoa cuộn Fileteado",
    "nameEn": "Fileteado Sign Painting",
    "category": "artmotion",
    "subCategory": "Hội họa chuyển động",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/087.md",
    "previewUrl": "/demos/lr-fileteado-sign.webp",
    "demoVideoUrl": "/demos/lr-fileteado-sign.mp4",
    "fileTai": {
      "anh": "/demos/lr-fileteado-sign.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/087.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Biển hiệu sơn tay nền đen bóng, dây lá cuộn vàng xanh mọc ra, ruy băng chữ và viên bi 3D giả nổi bật.",
    "tuKhoaVi": [
      "biển hiệu",
      "sơn tay",
      "hoa cuộn",
      "Argentina",
      "ruy băng",
      "cổ điển",
      "bóng loáng",
      "trang trí"
    ],
    "bestFor": [
      "Tên quán, tiệm bánh, tiệm tóc",
      "Khung cho câu nói hay",
      "Nhãn sản phẩm cổ điển"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "fileteado porteño",
      "sign painting",
      "scrollwork",
      "ribbon lettering",
      "glossy"
    ],
    "stylePrompt": "Hand-painted fileteado porteño sign from Buenos Aires on glossy black enamel. Mirror-symmetrical acanthus scrolls in gold, sky blue and red, each with a bright highlight and dark shadow line that makes it look raised; flowers, small balls and a banner ribbon carrying bold shaded lettering. The ornaments grow outward from the centre as if painted stroke by stroke, then a round badge with the product appears below. Tiled shop wall behind.",
    "exampleSubject": "Tiệm bánh ba đời ở góc phố"
  },
  {
    "id": "lr-chicha-neon",
    "ngayThem": "2026-12-25",
    "tag": "@chicha-neon",
    "nameVi": "Áp phích dạ quang Chicha",
    "nameEn": "Chicha Neon Poster",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/090.md",
    "previewUrl": "/demos/lr-chicha-neon.webp",
    "demoVideoUrl": "/demos/lr-chicha-neon.mp4",
    "fileTai": {
      "anh": "/demos/lr-chicha-neon.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/090.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Áp phích nền đen dán trên tường gạch, chữ khối dạ quang hồng vàng xanh nảy theo nhịp trống, người nhảy in bóng.",
    "tuKhoaVi": [
      "dạ quang",
      "áp phích",
      "tiệc",
      "âm nhạc",
      "Peru",
      "chữ khối",
      "sôi động",
      "đêm",
      "sự kiện"
    ],
    "bestFor": [
      "Đêm nhạc, sự kiện, khai trương",
      "Sale chớp nhoáng",
      "Thông báo cần nổi bật"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "chicha poster",
      "fluorescent",
      "silkscreen",
      "dance",
      "bold letters"
    ],
    "stylePrompt": "Peruvian chicha street poster, silkscreened with fluorescent inks on black. Thick blocky hand-cut capitals fill the sheet in bands of hot pink, lemon, orange, lime and cyan that fade into each other, with thin outlines, small stars and two dancing silhouettes over a striped sunset. The posters slap onto a dark brick wall one after another and the letters jump on the drum beat, with quick ink misprint shifts. Loud, cheap and joyful.",
    "exampleSubject": "Tối nay giảm giá đến nửa đêm"
  },
  {
    "id": "lr-tattoo-flash",
    "ngayThem": "2026-12-25",
    "tag": "@tattoo-flash",
    "nameVi": "Tờ mẫu xăm cổ điển",
    "nameEn": "Vintage Tattoo Flash Sheet",
    "category": "explainer",
    "subCategory": "YouTube Editorial & Motion",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/091.md",
    "previewUrl": "/demos/lr-tattoo-flash.webp",
    "demoVideoUrl": "/demos/lr-tattoo-flash.mp4",
    "fileTai": {
      "anh": "/demos/lr-tattoo-flash.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/091.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Tờ giấy ngả màu dán băng keo đầy hình xăm cổ điển: tim, én, hoa hồng, mèo đen; từng hình bật lên thành nhãn dán.",
    "tuKhoaVi": [
      "hình xăm",
      "cổ điển",
      "nhãn dán",
      "hoa hồng",
      "trái tim",
      "chim én",
      "cá tính",
      "giấy cũ"
    ],
    "bestFor": [
      "Tiệm xăm, barber, thời trang",
      "Danh sách có hình minh họa",
      "Bộ nhãn dán thương hiệu"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "tattoo flash",
      "old school",
      "stickers",
      "bold outline",
      "vintage"
    ],
    "stylePrompt": "An old-school tattoo flash sheet taped to a dark wooden wall under a hanging lamp. Yellowed paper with small designs spread evenly: heart with banner, swallow, rose, key, black cat, winged animal. Heavy black outlines, whip-shaded black, only red, green and mustard colour. One at a time each drawing peels off as a white-edged sticker, grows, wiggles and lands back. Hand-lettered banner headline, tiny notes along the bottom.",
    "exampleSubject": "Năm hình xăm và ý nghĩa thật"
  },
  {
    "id": "lr-molten-metal",
    "ngayThem": "2026-12-25",
    "tag": "@molten-metal",
    "nameVi": "Rót kim loại nóng chảy",
    "nameEn": "Molten Metal Pour",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/096.md",
    "previewUrl": "/demos/lr-molten-metal.webp",
    "demoVideoUrl": "/demos/lr-molten-metal.mp4",
    "fileTai": {
      "anh": "/demos/lr-molten-metal.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/096.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Dòng kim loại sáng rực rót vào khuôn, tia lửa văng, chớp trắng rồi chiếc nhẫn bóng gương xoay trong bóng tối.",
    "tuKhoaVi": [
      "kim loại",
      "nóng chảy",
      "tia lửa",
      "nhẫn",
      "trang sức",
      "chế tác",
      "rực sáng",
      "3D",
      "sang trọng"
    ],
    "bestFor": [
      "Trang sức, đồ kim loại",
      "Quá trình tôi luyện, ra lò",
      "Hé lộ sản phẩm cao cấp"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "molten metal",
      "pouring",
      "sparks",
      "jewellery",
      "3d macro"
    ],
    "stylePrompt": "Cinematic 3D macro in darkness. A crucible tilts and white-hot liquid metal pours in a thick glowing stream into a small mould, throwing sparks and lighting the deep red workshop around it. The surface shimmers and cools from white to orange. A flash fills the frame, then the finished polished piece turns slowly above a black mirror floor with a thin rim of gold light. Heat haze, shallow focus, slow heavy motion, almost no text.",
    "exampleSubject": "Chiếc nhẫn cưới được đúc thế nào"
  },
  {
    "id": "lr-tarot-cards",
    "ngayThem": "2026-12-25",
    "tag": "@tarot-cards",
    "nameVi": "Rút bài tarot trên nhung đỏ",
    "nameEn": "Tarot Card Reading",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/098.md",
    "previewUrl": "/demos/lr-tarot-cards.webp",
    "demoVideoUrl": "/demos/lr-tarot-cards.mp4",
    "fileTai": {
      "anh": "/demos/lr-tarot-cards.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/098.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Ba lá bài in kiểu cổ nằm trên nhung đỏ cạnh ngọn nến, lá giữa lật lên phóng to lộ hình và tên.",
    "tuKhoaVi": [
      "tarot",
      "bói bài",
      "nhung đỏ",
      "nến",
      "huyền bí",
      "lật bài",
      "dự đoán",
      "chọn một"
    ],
    "bestFor": [
      "Chọn một lá, xem kết quả",
      "Dự báo tuần, cung hoàng đạo",
      "Ba lựa chọn sản phẩm"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "tarot",
      "card flip",
      "candle",
      "red velvet",
      "vintage lithograph"
    ],
    "stylePrompt": "A mystical card reading on dark red velvet lit by one flickering candle. Three face-down cards with a red lattice back slide into place. The middle one lifts, flips and grows to show an old lithograph picture: thick ink lines, misregistered flat colours, Roman numeral on top, title on a ribbon below. Then the others turn. Faint gold astrology circles on the cloth, soft vignette. A cream paper slip with the message closes the scene. Slow, suspenseful.",
    "exampleSubject": "Tuần này ví của bạn ra sao"
  },
  {
    "id": "lr-psychedelic-60s",
    "ngayThem": "2026-12-25",
    "tag": "@psychedelic-60s",
    "nameVi": "Áp phích ảo giác thập niên 60",
    "nameEn": "1960s Psychedelic Poster",
    "category": "artmotion",
    "subCategory": "Hội họa chuyển động",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/102.md",
    "previewUrl": "/demos/lr-psychedelic-60s.webp",
    "demoVideoUrl": "/demos/lr-psychedelic-60s.mp4",
    "fileTai": {
      "anh": "/demos/lr-psychedelic-60s.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/102.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Màu tím, xanh nõn chuối, hồng chói xoáy vào nhau, chữ uốn lượn như tan chảy quanh ly nước, nền đầy họa tiết giọt nước.",
    "tuKhoaVi": [
      "ảo giác",
      "thập niên 60",
      "hippie",
      "xoáy",
      "chữ uốn lượn",
      "màu chói",
      "âm nhạc",
      "áp phích"
    ],
    "bestFor": [
      "Đồ uống, quán sinh tố",
      "Sự kiện âm nhạc",
      "Mở đầu bắt mắt"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "psychedelic",
      "1960s poster",
      "paisley",
      "warped lettering",
      "swirl"
    ],
    "stylePrompt": "A 1960s psychedelic concert poster in motion. Clashing flat colours, violet, acid green, hot pink, orange, vibrate against each other with hard edges. The whole sheet melts and swirls into the centre like a whirlpool, then resolves into a drink or object inside a sunburst oval, surrounded by floating paisley drops. Hand-drawn lettering bends and swells to fill its frame. Constant slow wave distortion, rippled poster border, slightly rough ink edges.",
    "exampleSubject": "Ly nước ép làm cả phố tỉnh ngủ"
  },
  {
    "id": "lr-light-painting",
    "ngayThem": "2026-12-25",
    "tag": "@light-painting",
    "nameVi": "Vẽ chữ bằng vệt sáng đêm",
    "nameEn": "Long-Exposure Light Painting",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/103.md",
    "previewUrl": "/demos/lr-light-painting.webp",
    "demoVideoUrl": "/demos/lr-light-painting.mp4",
    "fileTai": {
      "anh": "/demos/lr-light-painting.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/103.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Bóng người mờ trong phòng tối, đèn LED ở tay để lại vệt sáng neon dài rồi viết thành tên giữa không trung.",
    "tuKhoaVi": [
      "vệt sáng",
      "phơi sáng",
      "neon",
      "nhảy múa",
      "đêm",
      "năng động",
      "vẽ bằng đèn",
      "thể thao"
    ],
    "bestFor": [
      "Lớp nhảy, phòng tập",
      "Hiện tên thương hiệu",
      "Mở đầu âm nhạc"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "light painting",
      "long exposure",
      "neon trails",
      "dance"
    ],
    "stylePrompt": "Long-exposure light painting filmed at night in a dark studio. A barely visible human figure moves with small LED lights on hands and shoes; every movement leaves a smooth glowing ribbon in cyan, pink and white that hangs in the air and slowly fades. The trails tighten and write a word in one continuous stroke. Black floor with faint reflections, soft coloured bokeh of a city behind. Flowing dance rhythm, camera almost still.",
    "exampleSubject": "Buổi tập cuối cùng trong ngày"
  },
  {
    "id": "lr-led-billboard-3d",
    "ngayThem": "2026-12-25",
    "tag": "@led-billboard-3d",
    "nameVi": "Biển LED 3D nhô khỏi tòa nhà",
    "nameEn": "Naked-Eye 3D Billboard",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/105.md",
    "previewUrl": "/demos/lr-led-billboard-3d.webp",
    "demoVideoUrl": "/demos/lr-led-billboard-3d.mp4",
    "fileTai": {
      "anh": "/demos/lr-led-billboard-3d.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/105.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Màn hình LED ôm góc tòa nhà trong đêm, cây kem và chú gấu tuyết như bước ra ngoài, người qua đường giơ máy quay.",
    "tuKhoaVi": [
      "biển quảng cáo",
      "LED",
      "3D",
      "tòa nhà",
      "ảo giác",
      "thành phố",
      "kem",
      "khổng lồ",
      "viral"
    ],
    "bestFor": [
      "Ra mắt sản phẩm cho hoành tráng",
      "Đồ ăn vặt, đồ uống",
      "Video dễ được chia sẻ"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "anamorphic billboard",
      "naked eye 3d",
      "led corner screen",
      "city night"
    ],
    "stylePrompt": "Night street view of a huge curved LED screen wrapped around the corner of a building. The content is an anamorphic illusion: inside a deep white room on the screen, a giant product and a small mascot lean out past the frame edge as if leaving the building. Crisp 3D shading and a cast shadow over the border sell the trick. Small dark silhouettes of people below hold up phones; wet road reflects the glow. Camera is fixed at street level.",
    "exampleSubject": "Ly trà sữa khổng lồ giữa ngã tư"
  },
  {
    "id": "lr-postage-stamp",
    "ngayThem": "2026-12-25",
    "tag": "@postage-stamp",
    "nameVi": "Tem thư xé đôi đóng dấu",
    "nameEn": "Postage Stamp Tear",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/108.md",
    "previewUrl": "/demos/lr-postage-stamp.webp",
    "demoVideoUrl": "/demos/lr-postage-stamp.mp4",
    "fileTai": {
      "anh": "/demos/lr-postage-stamp.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/108.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Con tem răng cưa trên giấy gói nâu bị xé làm đôi lộ hình bên trong, dấu bưu điện đỏ đóng cộp xuống.",
    "tuKhoaVi": [
      "tem thư",
      "bưu điện",
      "con dấu",
      "giấy nâu",
      "mở hộp",
      "đơn hàng",
      "cổ điển",
      "xé giấy"
    ],
    "bestFor": [
      "Mở hộp, giao hàng",
      "So sánh hai phần",
      "Ưu đãi có hạn"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "postage stamp",
      "perforated edge",
      "postmark",
      "kraft paper",
      "unboxing"
    ],
    "stylePrompt": "Everything happens on brown kraft paper like a parcel. A large postage stamp with perforated edges, printed in cream and deep teal with fine engraved lines, lies in the centre. It tears down the dotted middle, the two halves slide apart and tilt, and a red circular postmark slams across them with ink texture and a small shake. A barcode shipping label and wavy cancel lines below. Slab-serif headline in dark brown with one red phrase.",
    "exampleSubject": "Đơn hàng đi nửa vòng Trái Đất"
  },
  {
    "id": "lr-kaleidoscope",
    "ngayThem": "2026-12-25",
    "tag": "@kaleidoscope",
    "nameVi": "Kính vạn hoa xoay đối xứng",
    "nameEn": "Kaleidoscope Pattern",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/111.md",
    "previewUrl": "/demos/lr-kaleidoscope.webp",
    "demoVideoUrl": "/demos/lr-kaleidoscope.mp4",
    "fileTai": {
      "anh": "/demos/lr-kaleidoscope.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/111.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Vòng tròn tím hồng chia nhiều múi soi gương, tim và tam giác xoay lồng vào nhau thành hoa văn mới không ngừng.",
    "tuKhoaVi": [
      "kính vạn hoa",
      "đối xứng",
      "xoay",
      "hoa văn",
      "tím hồng",
      "thôi miên",
      "kỷ niệm",
      "trái tim"
    ],
    "bestFor": [
      "Ăn mừng cột mốc người theo dõi",
      "Nền cho con số lớn",
      "Đoạn nghỉ mê mắt"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "kaleidoscope",
      "radial symmetry",
      "mirror",
      "mandala",
      "loop"
    ],
    "stylePrompt": "A kaleidoscope seen from the front: one big circle divided into mirrored wedges, filled with small hearts, triangles, beads and gems in violet, magenta, cyan and gold. The pieces slide and rotate so the pattern keeps folding into a new star or flower, always perfectly symmetrical around the centre. Plain pale pink background so the circle stands out. A rounded pill with a counting number sits below, small tags pop around it. Loops seamlessly.",
    "exampleSubject": "Cảm ơn 100 nghìn người theo dõi"
  },
  {
    "id": "lr-lacquer-eggshell",
    "ngayThem": "2026-12-25",
    "tag": "@lacquer-eggshell",
    "nameVi": "Sơn mài khảm vỏ trứng",
    "nameEn": "Vietnamese Lacquer with Eggshell",
    "category": "artmotion",
    "subCategory": "Hội họa chuyển động",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/112.md",
    "previewUrl": "/demos/lr-lacquer-eggshell.webp",
    "demoVideoUrl": "/demos/lr-lacquer-eggshell.mp4",
    "fileTai": {
      "anh": "/demos/lr-lacquer-eggshell.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/112.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Mặt sơn mài đỏ đen bóng sâu, trăng khảm vỏ trứng rạn, bông sen dát vàng lá từng ô, viền chỉ vàng mảnh.",
    "tuKhoaVi": [
      "sơn mài",
      "vỏ trứng",
      "hoa sen",
      "vàng lá",
      "Việt Nam",
      "sang trọng",
      "mỹ nghệ",
      "truyền thống",
      "Tết"
    ],
    "bestFor": [
      "Quà tặng, mỹ nghệ, trà, rượu",
      "Câu chuyện làng nghề",
      "Lời chúc Tết trang trọng"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "vietnamese lacquer",
      "eggshell inlay",
      "gold leaf",
      "lotus"
    ],
    "stylePrompt": "Vietnamese lacquer painting: a deep polished surface that fades from cinnabar red to near black, with faint diagonal polishing marks and a sheen that slides across it. A full moon inlaid with cracked cream eggshell mosaic, below it a lotus built from small uneven squares of gold leaf with thin red veins, framed by two fine gold lines. Pieces are laid in one at a time. Now and then the gold layer splits into red, green and blue copies and snaps back. Gold serif lettering.",
    "exampleSubject": "Vì sao một bức sơn mài làm mất ba tháng"
  },
  {
    "id": "lr-zoetrope-bamboo",
    "ngayThem": "2026-12-25",
    "tag": "@zoetrope-bamboo",
    "nameVi": "Đèn quay hoạt hình bằng tre",
    "nameEn": "Bamboo Zoetrope",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/114.md",
    "previewUrl": "/demos/lr-zoetrope-bamboo.webp",
    "demoVideoUrl": "/demos/lr-zoetrope-bamboo.mp4",
    "fileTai": {
      "anh": "/demos/lr-zoetrope-bamboo.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/114.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chiếc trống tre có khe hở quay tròn, nhìn qua khe thấy hình bên trong chuyển động, dưới là dải phim chạy.",
    "tuKhoaVi": [
      "đồ chơi xưa",
      "tre",
      "quay tròn",
      "hoạt hình đầu tiên",
      "dải phim",
      "thủ công",
      "quy trình",
      "lịch sử"
    ],
    "bestFor": [
      "Giải thích quy trình lặp lại",
      "Lịch sử hình ảnh động",
      "Nghề thủ công"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "zoetrope",
      "bamboo",
      "early animation",
      "film strip",
      "spinning"
    ],
    "stylePrompt": "A hand-made bamboo zoetrope on a clean cream background: a round drum of thin bamboo slats with slots, wooden rims, turning at a steady speed. Through the slots a sequence of small dark figures appears to move. A thin scanning band of green light travels around the drum and marks one slot at a time; below, a matching strip of film frames advances and highlights the same frame. Soft studio shadow, warm wood texture, tidy educational layout.",
    "exampleSubject": "Hoạt hình ra đời thế nào"
  },
  {
    "id": "lr-fish-tank-data",
    "ngayThem": "2026-12-25",
    "tag": "@fish-tank-data",
    "nameVi": "Bể cá số liệu",
    "nameEn": "Fish Tank Data Table",
    "category": "explainer",
    "subCategory": "YouTube Editorial & Motion",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/118.md",
    "previewUrl": "/demos/lr-fish-tank-data.webp",
    "demoVideoUrl": "/demos/lr-fish-tank-data.mp4",
    "fileTai": {
      "anh": "/demos/lr-fish-tank-data.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/118.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Bảng số liệu nằm trong bể cá, mỗi dòng là một con cá to nhỏ theo con số, bơi ra khỏi ô khi được nhắc tới.",
    "tuKhoaVi": [
      "bể cá",
      "số liệu",
      "bảng tính",
      "so sánh",
      "chi tiêu",
      "cá",
      "dưới nước",
      "xếp hạng"
    ],
    "bestFor": [
      "So sánh khoản lớn khoản nhỏ",
      "Báo cáo chi tiêu, doanh số",
      "Biến bảng khô khan thành vui"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "data visualization",
      "aquarium",
      "fish",
      "spreadsheet",
      "ranking"
    ],
    "stylePrompt": "An aquarium that is also a spreadsheet. Clear turquoise water with light shafts, bubbles, weeds and pebbles at the bottom; over it a thin white table with a formula bar at the top. Every row has a fish whose size and colour match its number: a tiny grey one for small costs, a huge orange one for the biggest. The fish wriggle out of their cells, swim to rank themselves and the largest gets a small tag. Clean geometric sans-serif, easy to read.",
    "exampleSubject": "Tháng này tiền bơi đi đâu nhiều nhất"
  },
  {
    "id": "lr-clay-tablet",
    "ngayThem": "2026-12-25",
    "tag": "@clay-tablet",
    "nameVi": "Tin nhắn khắc trên đất sét",
    "nameEn": "Clay Tablet Messages",
    "category": "explainer",
    "subCategory": "YouTube Editorial & Motion",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/119.md",
    "previewUrl": "/demos/lr-clay-tablet.webp",
    "demoVideoUrl": "/demos/lr-clay-tablet.mp4",
    "fileTai": {
      "anh": "/demos/lr-clay-tablet.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/119.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Đoạn chat được khắc lên tấm đất nung như chữ cổ, cây que ấn từng dòng, bong bóng tin nhắn lõm xuống đất.",
    "tuKhoaVi": [
      "đất sét",
      "khắc chữ",
      "cổ đại",
      "tin nhắn",
      "đất nung",
      "hài hước",
      "lịch sử",
      "giao tiếp"
    ],
    "bestFor": [
      "Chuyện xưa kể kiểu nay",
      "Mẹo ứng xử, nhắn tin khéo",
      "Video lịch sử vui"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "clay tablet",
      "carved text",
      "terracotta",
      "ancient chat",
      "parody"
    ],
    "stylePrompt": "A modern chat screen carved into an ancient clay tablet. One slab of terracotta fills the frame, warm orange-brown, with chipped rounded edges and fine cracks, lit from the side so every groove has a shadow. Message bubbles are pressed-in rounded boxes, letters are engraved one by one by a wooden stylus that leaves small crumbs. The input bar and ruler marks are carved too. Single material, single colour; humour comes from the contrast.",
    "exampleSubject": "Nếu người xưa cũng nhắn tin đòi nợ"
  },
  {
    "id": "lr-denim-patch",
    "ngayThem": "2026-12-25",
    "tag": "@denim-patch",
    "nameVi": "Thêu miếng vá áo jean",
    "nameEn": "Denim Patch Embroidery",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/122.md",
    "previewUrl": "/demos/lr-denim-patch.webp",
    "demoVideoUrl": "/demos/lr-denim-patch.mp4",
    "fileTai": {
      "anh": "/demos/lr-denim-patch.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/122.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Cây kim kéo chỉ vàng trên vải jean xanh, chữ và miếng vá tròn hình núi mặt trời hiện dần từng mũi khâu.",
    "tuKhoaVi": [
      "vải jean",
      "thêu",
      "miếng vá",
      "chỉ vàng",
      "thời trang",
      "túi quần",
      "thủ công",
      "tái chế"
    ],
    "bestFor": [
      "Quần áo, túi, phụ kiện",
      "Sửa đồ cũ, tái chế",
      "Hiện tên thương hiệu"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "denim",
      "embroidered patch",
      "stitching",
      "needle",
      "fashion"
    ],
    "stylePrompt": "Close view of dark blue denim with visible twill weave, seams, orange double stitching and a back pocket with copper rivets. A real needle pulls golden thread and sews letters stitch by stitch in raised satin stitch; then a round patch appears, its border whipped in yellow thread, with a simple sun-and-mountain picture filled in by coloured threads. Threads have shine and thickness, the cloth puckers slightly. Something slides out of the pocket at the end.",
    "exampleSubject": "Biến chiếc áo cũ thành đồ mới"
  },
  {
    "id": "lr-mooncake-mold",
    "ngayThem": "2026-12-25",
    "tag": "@mooncake-mold",
    "nameVi": "Chữ in từ khuôn bánh gỗ",
    "nameEn": "Wooden Mold Pressed Letters",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/123.md",
    "previewUrl": "/demos/lr-mooncake-mold.webp",
    "demoVideoUrl": "/demos/lr-mooncake-mold.mp4",
    "fileTai": {
      "anh": "/demos/lr-mooncake-mold.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/123.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Khuôn gỗ úp xuống rồi nhấc lên, chiếc bánh vàng ruộm hiện ra với chữ và hoa văn nổi rõ từng nét.",
    "tuKhoaVi": [
      "khuôn bánh",
      "trung thu",
      "gỗ",
      "chữ nổi",
      "bánh nướng",
      "quà tặng",
      "mùa lễ",
      "truyền thống"
    ],
    "bestFor": [
      "Mùa Trung thu, Tết, quà biếu",
      "Lời chúc ngắn",
      "Đồ ăn truyền thống"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "wooden mold",
      "mooncake",
      "embossed letters",
      "warm light",
      "press"
    ],
    "stylePrompt": "Warm dark wooden table top in low golden light. A carved hardwood mould presses down on a ball of dough, taps, lifts, and leaves a round golden cake with scalloped edges. The message is the relief itself: bold raised letters and small patterns, with oven-browned high points and soft shadows in the grooves. Fine flour dust in the air. Each new word is another cake from the same mould. Elegant serif headline above in cream and amber.",
    "exampleSubject": "Lời chúc Trung thu nằm trên mặt bánh"
  },
  {
    "id": "lr-bronze-drum",
    "ngayThem": "2026-12-25",
    "tag": "@bronze-drum",
    "nameVi": "Hoa văn trống đồng tỏa sáng",
    "nameEn": "Bronze Drum Radiance",
    "category": "explainer",
    "subCategory": "YouTube Editorial & Motion",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/126.md",
    "previewUrl": "/demos/lr-bronze-drum.webp",
    "demoVideoUrl": "/demos/lr-bronze-drum.mp4",
    "fileTai": {
      "anh": "/demos/lr-bronze-drum.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/126.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Mặt trống đồng xanh rêu với ngôi sao giữa tâm, vòng chim lạc quay chậm, hàng trăm đốm vàng bắn ra thành hoa.",
    "tuKhoaVi": [
      "trống đồng",
      "Đông Sơn",
      "chim lạc",
      "Việt Nam",
      "hoa văn",
      "lịch sử",
      "đốm sáng",
      "hào hùng"
    ],
    "bestFor": [
      "Lịch sử, văn hóa Việt Nam",
      "Thử thách, đếm ngày",
      "Mở đầu trang nghiêm"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "dong son drum",
      "bronze",
      "concentric pattern",
      "vietnam",
      "particles"
    ],
    "stylePrompt": "The face of an ancient Dong Son bronze drum seen straight on: green patina, a many-pointed star in the centre, concentric rings of flying birds, dotted bands and geometric borders in fine engraved lines. The rings rotate slowly in opposite directions. On each beat, hundreds of golden sparks shoot out from the star in flower-like radial waves, like an arcade bullet pattern. Small score and progress bar around the edge, heavy slab headline in cream and orange.",
    "exampleSubject": "Hoa văn trên mặt trống đồng kể chuyện gì"
  },
  {
    "id": "lr-led-ticker",
    "ngayThem": "2026-12-25",
    "tag": "@led-ticker",
    "nameVi": "Bảng điện chữ chạy LED",
    "nameEn": "LED Ticker Board",
    "category": "explainer",
    "subCategory": "SaaS & Tech 3D",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/128.md",
    "previewUrl": "/demos/lr-led-ticker.webp",
    "demoVideoUrl": "/demos/lr-led-ticker.mp4",
    "fileTai": {
      "anh": "/demos/lr-led-ticker.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/128.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Bảng điện tử đen như sàn chứng khoán, chữ hổ phách ghép từ chấm đèn chạy ngang, ô nào khớp thì sáng xanh.",
    "tuKhoaVi": [
      "bảng điện",
      "LED",
      "chữ chạy",
      "chứng khoán",
      "chấm sáng",
      "tài chính",
      "sân bay",
      "số liệu"
    ],
    "bestFor": [
      "Tin tài chính, giá cả",
      "Câu nói hay hiện từng chữ",
      "Thông báo giờ, lịch"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "led dot matrix",
      "ticker",
      "stock board",
      "amber",
      "split-flap feel"
    ],
    "stylePrompt": "An electronic trading board filling the frame. Everything is drawn with small round LED dots on black panels with thin metal gaps: amber headline text, two rows of words scrolling in opposite directions, and a small price table in green, red and violet. When the two rows line up, a green frame lights up around the matching words. Slight glow around lit dots, unlit dots still faintly visible, real clock in the corner. Mechanical, steady, no curves.",
    "exampleSubject": "Giá vàng hôm nay nói gì"
  },
  {
    "id": "lr-sidewalk-chalk-3d",
    "ngayThem": "2026-12-25",
    "tag": "@sidewalk-chalk-3d",
    "nameVi": "Phấn vỉa hè 3D đánh lừa mắt",
    "nameEn": "3D Sidewalk Chalk Illusion",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/132.md",
    "previewUrl": "/demos/lr-sidewalk-chalk-3d.webp",
    "demoVideoUrl": "/demos/lr-sidewalk-chalk-3d.mp4",
    "fileTai": {
      "anh": "/demos/lr-sidewalk-chalk-3d.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/132.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Hình vẽ phấn trên vỉa hè xám, nhìn đúng góc thì cột biểu đồ như mọc lên khỏi mặt đất, cạnh đó là dấu chân đứng xem.",
    "tuKhoaVi": [
      "phấn màu",
      "vỉa hè",
      "3D",
      "ảo giác",
      "đường phố",
      "biểu đồ",
      "vẽ tay",
      "góc nhìn"
    ],
    "bestFor": [
      "Số liệu tăng trưởng",
      "Mẹo nhìn đúng góc",
      "Video đường phố, trẻ trung"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "sidewalk chalk",
      "anamorphic",
      "3d illusion",
      "street art"
    ],
    "stylePrompt": "Looking down at grey pavement slabs with a phone camera. Pastel chalk draws itself on the ground, dusty and slightly uneven, at first a stretched odd shape. The camera walks round to a marked spot with chalk footprints, and from that angle the drawing snaps into a perfect 3D illusion: a pit with coloured bars rising out of the ground and a white arrow. Real chalk sticks lie beside it. Hand-written chalk lettering, daylight, small camera overlay in the corner.",
    "exampleSubject": "Vẽ cái hố giữa vỉa hè cho người ta né"
  },
  {
    "id": "lr-ferrofluid-maze",
    "ngayThem": "2026-12-25",
    "tag": "@ferrofluid-maze",
    "nameVi": "Mực từ bò trong mê cung",
    "nameEn": "Ferrofluid Maze",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/135.md",
    "previewUrl": "/demos/lr-ferrofluid-maze.webp",
    "demoVideoUrl": "/demos/lr-ferrofluid-maze.mp4",
    "fileTai": {
      "anh": "/demos/lr-ferrofluid-maze.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/135.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chất lỏng đen dựng gai tua tủa tràn vào mê cung trắng, vạch sáng xanh dẫn đường từ đầu này sang đầu kia.",
    "tuKhoaVi": [
      "mực từ",
      "nam châm",
      "mê cung",
      "chất lỏng đen",
      "gai nhọn",
      "khoa học",
      "tìm đường",
      "bảo mật"
    ],
    "bestFor": [
      "Tìm lối ra cho một vấn đề",
      "Bảo mật, công nghệ",
      "Thí nghiệm khoa học lạ mắt"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "ferrofluid",
      "magnetic liquid",
      "maze",
      "spikes",
      "top-down"
    ],
    "stylePrompt": "Top view of a clean white maze box under bright neutral light. Glossy black ferrofluid creeps through the corridors, its surface bristling into sharp magnetic spikes that lean toward a hidden moving magnet. It fills dead ends and shrinks back, while a thin cyan line traces the correct route from a blue marker to a red one. Pure white, black and one glowing accent. Precise shadows, liquid highlights, heavy black sans-serif headline above.",
    "exampleSubject": "Đường ngắn nhất để ra khỏi nợ"
  },
  {
    "id": "lr-paper-doll",
    "ngayThem": "2026-12-25",
    "tag": "@paper-doll",
    "nameVi": "Búp bê giấy thay đồ",
    "nameEn": "Paper Doll Dress-Up",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/137.md",
    "previewUrl": "/demos/lr-paper-doll.webp",
    "demoVideoUrl": "/demos/lr-paper-doll.mp4",
    "fileTai": {
      "anh": "/demos/lr-paper-doll.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/137.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Cô búp bê giấy có viền trắng đứng giữa trang, váy áo cắt giấy có tai gập lần lượt úp lên người, thẻ số ghi từng bộ.",
    "tuKhoaVi": [
      "búp bê giấy",
      "thay đồ",
      "phối đồ",
      "thời trang",
      "cắt giấy",
      "tuổi thơ",
      "quần áo",
      "bộ sưu tập"
    ],
    "bestFor": [
      "Phối đồ, giới thiệu quần áo",
      "Ba lựa chọn trong một video",
      "Shop thời trang nữ, trẻ em"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "paper doll",
      "outfit change",
      "cut-out",
      "fashion catalogue",
      "tabs"
    ],
    "stylePrompt": "A vintage paper-doll catalogue page on warm cream paper. A simple flat girl figure with a white cut-out edge stands on a small round base. Paper clothes with folding tabs, a yellow blouse, a striped dress, a green shirt, lift off the page, flip over and press onto her with a soft snap; the unused ones stay scattered around as cut pieces. A red swing tag shows the outfit number, a round badge counts. Serif headline in dark and brick red.",
    "exampleSubject": "Ba bộ đi làm từ một chiếc áo sơ mi"
  },
  {
    "id": "lr-saigon-sign-paint",
    "ngayThem": "2026-12-25",
    "tag": "@saigon-sign-paint",
    "nameVi": "Biển hiệu kẻ tay Sài Gòn",
    "nameEn": "Saigon Hand-Painted Sign",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/140.md",
    "previewUrl": "/demos/lr-saigon-sign-paint.webp",
    "demoVideoUrl": "/demos/lr-saigon-sign-paint.mp4",
    "fileTai": {
      "anh": "/demos/lr-saigon-sign-paint.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/140.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Tấm biển gỗ sơn xanh, cọ kẻ từng chữ vàng đỏ đổ bóng dày, sơn còn chảy giọt, dưới là mái hiên sọc.",
    "tuKhoaVi": [
      "biển hiệu",
      "kẻ tay",
      "Sài Gòn",
      "hoài cổ",
      "chữ đổ bóng",
      "sơn",
      "quán xá",
      "vỉa hè"
    ],
    "bestFor": [
      "Quán ăn, tiệm nhỏ",
      "Hiện tên cửa hàng",
      "Chuyện phố cũ"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "hand-painted sign",
      "saigon",
      "brush lettering",
      "drop shadow",
      "retro shop"
    ],
    "stylePrompt": "An old Saigon shop sign being painted by hand. A blue wooden board with a thin yellow line border hangs above a green-and-white striped awning. A flat brush fills in thick capital letters stroke by stroke, yellow with an orange-red block shadow and a white highlight; the paint is wet, edges wobble slightly and a few drips run down. Small script line on top, small caps below. Warm street light, faded wood and dust, cheerful and local.",
    "exampleSubject": "Tên quán do chính tay ba kẻ"
  },
  {
    "id": "lr-ct-slices",
    "ngayThem": "2026-12-25",
    "tag": "@ct-slices",
    "nameVi": "Cắt lớp từng lát như máy CT",
    "nameEn": "CT Slice Breakdown",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/141.md",
    "previewUrl": "/demos/lr-ct-slices.webp",
    "demoVideoUrl": "/demos/lr-ct-slices.mp4",
    "fileTai": {
      "anh": "/demos/lr-ct-slices.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/141.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Tia sáng quét ngang, vật được tách thành nhiều lát mỏng phát màu bay tách nhau, thanh trượt cho biết đang ở lát thứ mấy.",
    "tuKhoaVi": [
      "cắt lớp",
      "CT",
      "từng lát",
      "bên trong",
      "quét",
      "cấu tạo",
      "phát sáng",
      "bóc tách"
    ],
    "bestFor": [
      "Cấu tạo bên trong sản phẩm",
      "Bóc tách chi phí",
      "Kiến thức y khoa, kỹ thuật"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "ct scan",
      "slices",
      "cross section",
      "scan line",
      "exploded layers"
    ],
    "stylePrompt": "Medical-scanner look on near-black burgundy. A bright white scan plane moves through an object and leaves behind a stack of thin luminous cross-sections, like glass slices in hot pink, lime and yellow. The slices spread apart, tilt so each pattern can be seen, then close back into the whole object. Thin leader lines name each layer; at the bottom a slider with a slice counter and millimetre readout moves in sync. Serif headline on top. Calm and precise.",
    "exampleSubject": "Bên trong một lon nước ngọt có gì"
  },
  {
    "id": "lr-crowd-run",
    "ngayThem": "2026-12-25",
    "tag": "@crowd-run",
    "nameVi": "Đám đông chạy qua cổng nhân",
    "nameEn": "Crowd Gate Runner Game",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/147.md",
    "previewUrl": "/demos/lr-crowd-run.webp",
    "demoVideoUrl": "/demos/lr-crowd-run.mp4",
    "fileTai": {
      "anh": "/demos/lr-crowd-run.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/147.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Đám người xanh tí hon chạy trên cầu, qua cổng cộng thì đông lên, qua cổng trừ thì vơi, số trên đầu nhảy liên tục.",
    "tuKhoaVi": [
      "game",
      "đám đông",
      "cổng nhân",
      "chạy",
      "quảng cáo game",
      "tăng trưởng",
      "lãi kép",
      "vui"
    ],
    "bestFor": [
      "Giải thích lãi kép, tích lũy",
      "Chọn đúng, chọn sai",
      "Mở đầu giữ người xem"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "hyper-casual game ad",
      "crowd runner",
      "multiplier gates",
      "3d"
    ],
    "stylePrompt": "Hyper-casual mobile game ad look. A bright 3D bridge with blue and white stripes runs toward the horizon over a turquoise sea. A crowd of tiny smooth blue figures runs away from the camera with a number bubble floating above. Translucent gates show +10, x2 or -5; passing through instantly grows or shrinks the crowd. The last gate multiplies everything and the mass fills the bridge. Bold white outlined headline on top. Fast, clean, readable at a glance.",
    "exampleSubject": "Tiết kiệm 20 nghìn mỗi ngày thì sao"
  },
  {
    "id": "lr-pull-pin",
    "ngayThem": "2026-12-25",
    "tag": "@pull-pin",
    "nameVi": "Rút chốt cứu kho vàng",
    "nameEn": "Pull-the-Pin Puzzle",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/148.md",
    "previewUrl": "/demos/lr-pull-pin.webp",
    "demoVideoUrl": "/demos/lr-pull-pin.mp4",
    "fileTai": {
      "anh": "/demos/lr-pull-pin.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/148.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Ống kính đứng chứa vàng và dung nham ngăn bởi các chốt, rút sai chốt là hỏng hết và tua lại, rút đúng thì vàng đổ đầy hũ.",
    "tuKhoaVi": [
      "rút chốt",
      "giải đố",
      "game",
      "vàng",
      "dung nham",
      "thứ tự",
      "quảng cáo game",
      "chọn đúng sai"
    ],
    "bestFor": [
      "Việc nào làm trước, việc nào sau",
      "Sai lầm thường gặp",
      "Câu đố giữ người xem"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "pull the pin",
      "puzzle game ad",
      "gold balls",
      "lava",
      "physics"
    ],
    "stylePrompt": "Mobile puzzle ad look on a dark navy background. A tall glass tube with thick pale walls is divided by sliding golden pins with round handles, each labelled. Hundreds of tiny glossy balls, gold on top, glowing red lava or blue water between, press against the pins. A wrong pin is pulled, everything spills and burns, the scene rewinds quickly; then the right order lets gold pour into the jar below, which fills up and shines. Real falling-ball physics, bold headline.",
    "exampleSubject": "Trả nợ trước hay để dành trước"
  },
  {
    "id": "lr-claw-machine",
    "ngayThem": "2026-12-25",
    "tag": "@claw-machine",
    "nameVi": "Máy gắp thú chọn phần thưởng",
    "nameEn": "Arcade Claw Machine",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/149.md",
    "previewUrl": "/demos/lr-claw-machine.webp",
    "demoVideoUrl": "/demos/lr-claw-machine.mp4",
    "fileTai": {
      "anh": "/demos/lr-claw-machine.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/149.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Tủ gắp thú đèn hồng tím đầy viên nang màu, càng gắp hụt lần đầu, lần sau trúng và viên nang bung ra kết quả.",
    "tuKhoaVi": [
      "máy gắp thú",
      "trò chơi",
      "may mắn",
      "phần thưởng",
      "hồi hộp",
      "đèn LED",
      "quà tặng",
      "khuyến mãi"
    ],
    "bestFor": [
      "Quay số, tặng quà",
      "Chọn một trong nhiều mẹo",
      "Bật mí ưu đãi"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "claw machine",
      "arcade",
      "capsules",
      "prize",
      "led lights"
    ],
    "stylePrompt": "Front view of an arcade claw machine in hot pink and purple, chasing LED bulbs around the frame, striped back wall, glass reflections. Inside, a heap of two-colour plastic capsules, each with a small label. A chrome claw lowers, grabs, slips, and the capsule falls: MISS sign flashes. Second try, it lifts one, swings, drops it in the chute; the capsule pops open and the result card fills the glass. Joystick and buttons at the bottom. Suspense first, then a burst.",
    "exampleSubject": "Hôm nay bạn gắp trúng ưu đãi nào"
  },
  {
    "id": "lr-holo-card",
    "ngayThem": "2026-12-25",
    "tag": "@holo-card",
    "nameVi": "Mở gói thẻ ánh kim cực hiếm",
    "nameEn": "Holographic Card Pack Opening",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/150.md",
    "previewUrl": "/demos/lr-holo-card.webp",
    "demoVideoUrl": "/demos/lr-holo-card.mp4",
    "fileTai": {
      "anh": "/demos/lr-holo-card.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/150.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Gói giấy bạc bị xé, thẻ trượt ra, lá cuối lóa cầu vồng xoay nghiêng khoe tên và chỉ số giữa tia sáng tỏa.",
    "tuKhoaVi": [
      "thẻ bài",
      "ánh kim",
      "mở gói",
      "cầu vồng",
      "cực hiếm",
      "sưu tầm",
      "chỉ số",
      "hồi hộp"
    ],
    "bestFor": [
      "Giới thiệu sản phẩm bằng chỉ số",
      "Hé lộ món hiếm, giới hạn",
      "Giới thiệu thành viên"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "trading card",
      "holographic foil",
      "pack opening",
      "rare",
      "3d tilt"
    ],
    "stylePrompt": "Trading-card pack opening on a dark violet background. A crinkled silver foil pack tears along the top, cards slide out one after another; the last one stays face down for a beat, then flips. Its holographic foil shifts through rainbow colours as the card tilts in 3D, with a gold frame, a centre illustration, three stat bars and a rarity ribbon on the corner. Light rays burst behind it. Tension, flash, then slow showing-off rotation. Bold white headline above.",
    "exampleSubject": "Lá thẻ hiếm nhất của tủ đồ bạn"
  },
  {
    "id": "lr-karaoke-vcd",
    "ngayThem": "2026-12-25",
    "tag": "@karaoke-vcd",
    "nameVi": "Karaoke đĩa VCD hoàng hôn",
    "nameEn": "VCD Karaoke Sunset",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/158.md",
    "previewUrl": "/demos/lr-karaoke-vcd.webp",
    "demoVideoUrl": "/demos/lr-karaoke-vcd.mp4",
    "fileTai": {
      "anh": "/demos/lr-karaoke-vcd.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/158.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Nền biển hoàng hôn mờ nhòe, hàng dừa đen, lời hát viền dày đổi màu theo nhịp, có nhãn NAM và NỮ như đĩa karaoke xưa.",
    "tuKhoaVi": [
      "karaoke",
      "đĩa VCD",
      "hoàng hôn",
      "biển",
      "lời bài hát",
      "hoài niệm",
      "song ca",
      "hài"
    ],
    "bestFor": [
      "Chế lời hài hước",
      "Hoài niệm thế hệ 8x 9x",
      "Lời nhắn theo nhịp nhạc"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "karaoke",
      "vcd",
      "sunset beach",
      "lyric fill",
      "nostalgia"
    ],
    "stylePrompt": "Early-2000s Vietnamese karaoke VCD look. A slightly blurry, over-saturated tropical sunset: magenta and orange sky, sun on the sea, black palm silhouettes, glitter on the waves, soft video noise. Two lines of thick outlined lyrics at the bottom fill with colour syllable by syllable in time with the song; blue tag for the male part, pink for the female part, four dots count in. Cheesy wipe transitions to a waterfall. Sincere and funny.",
    "exampleSubject": "Lương về tiêu như mưa"
  },
  {
    "id": "lr-diffraction-fabric",
    "ngayThem": "2026-12-25",
    "tag": "@diffraction-fabric",
    "nameVi": "Tà áo tím ánh cầu vồng",
    "nameEn": "Diffraction Áo Dài",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "lumtekvn/lumreels",
    "sourceUrl": "https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/164.md",
    "previewUrl": "/demos/lr-diffraction-fabric.webp",
    "demoVideoUrl": "/demos/lr-diffraction-fabric.mp4",
    "fileTai": {
      "anh": "/demos/lr-diffraction-fabric.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/164.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Hai tà áo dài tím uốn thành chữ S trên nền vàng chanh, mặt vải loang ánh cầu vồng như mặt đĩa, thẻ màu bay vào.",
    "tuKhoaVi": [
      "áo dài",
      "cầu vồng",
      "ánh kim",
      "thời trang",
      "tím Huế",
      "bảng màu",
      "vải lụa",
      "hiện đại"
    ],
    "bestFor": [
      "Bộ sưu tập thời trang",
      "Bảng màu mới",
      "Ra mắt vải, lụa"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "iridescent fabric",
      "ao dai",
      "diffraction",
      "fashion film",
      "swatches"
    ],
    "stylePrompt": "Bold fashion spot on a flat acid-lime background. A purple áo dài on an invisible mannequin; its two long panels float and curl into an S shape, and the silk shimmers with rainbow diffraction bands like the back of a compact disc, moving as it folds. Solid colour swatch cards with small labels fly in and line up. A sweep of the fabric splits a beam of white light into a spectrum that uncovers the headline. High contrast, crisp edges, elegant black serif.",
    "exampleSubject": "Bảng màu áo dài Tết năm nay"
  }
];
