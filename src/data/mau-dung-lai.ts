import type { StyleItem } from './styles.ts';

/**
 * 30 mẫu clip: `cv-*` (CC0), `vt-*`, `vs-*` (MIT) dựng bằng code; `na-*` là tư liệu NASA. Xem public/demos/dung-lai/NGUON.md.
 */
export const MAU_DUNG_LAI: StyleItem[] = [
  {
    "id": "cv-temple-assembly",
    "ngayThem": "2026-12-25",
    "tag": "@temple-assembly",
    "nameVi": "Ngôi đền trắng tự ráp từng khối",
    "nameEn": "Self-Assembling White Temple",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "imjszhang/awesome-code-video",
    "sourceUrl": "https://github.com/imjszhang/awesome-code-video/blob/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/0xgisu-2122328008010702876/output.mp4",
    "previewUrl": "/demos/cv-temple-assembly.webp",
    "demoVideoUrl": "/demos/cv-temple-assembly.mp4",
    "fileTai": {
      "anh": "/demos/cv-temple-assembly.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/imjszhang/awesome-code-video/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/0xgisu-2122328008010702876/scene.py",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Từng cột, bậc và mái đá trắng bay xuống khớp vào nhau thành ngôi đền mái vòm, máy quay lượn quanh dưới nắng dịu.",
    "tuKhoaVi": [
      "công trình",
      "lắp ráp",
      "đá trắng",
      "kiến trúc",
      "mô hình 3D"
    ],
    "bestFor": [
      "Giải thích từng bước xây dựng",
      "Mở đầu bài lịch sử",
      "Giới thiệu dự án nhà"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "architecture assembly",
      "3D render",
      "build-up"
    ],
    "stylePrompt": "White marble model of a building assembling itself piece by piece: columns, steps and roof parts drop and lock into place, slow orbiting camera, clean empty plaza, soft daylight, matte white 3D render.",
    "exampleSubject": "ngôi nhà ba gian tự dựng từ nền móng"
  },
  {
    "id": "cv-rocket-stages",
    "ngayThem": "2026-12-25",
    "tag": "@rocket-stages",
    "nameVi": "Phóng tên lửa 3D theo từng chặng",
    "nameEn": "3D Rocket Launch Sequence",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "imjszhang/awesome-code-video",
    "sourceUrl": "https://github.com/imjszhang/awesome-code-video/blob/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/openclipsai-2122982108381536445/output.mp4",
    "previewUrl": "/demos/cv-rocket-stages.webp",
    "demoVideoUrl": "/demos/cv-rocket-stages.mp4",
    "fileTai": {
      "anh": "/demos/cv-rocket-stages.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/imjszhang/awesome-code-video/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/openclipsai-2122982108381536445/render.py",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Tên lửa rời bệ trong khói lửa rực, máy quay kéo theo lên trời xanh sẫm; viền khung có dòng chữ thông số nhỏ.",
    "tuKhoaVi": [
      "tên lửa",
      "phóng",
      "không gian",
      "3D",
      "cất cánh"
    ],
    "bestFor": [
      "Ra mắt sản phẩm",
      "Kể chuyện khoa học",
      "Mở đầu sự kiện"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "rocket launch",
      "cinematic 3D",
      "telemetry overlay"
    ],
    "stylePrompt": "Cinematic 3D rocket launch: ignition with billowing glowing smoke, tower falling away, camera tracking up into a dark blue sky, anamorphic flare, thin telemetry text along the frame edges, stage names appear at each step.",
    "exampleSubject": "quả bóng bay chở lời chúc Tết vút lên trời"
  },
  {
    "id": "cv-kamishibai",
    "ngayThem": "2026-12-25",
    "tag": "@kamishibai",
    "nameVi": "Kịch tranh giấy trong khung gỗ",
    "nameEn": "Kamishibai Paper Theatre",
    "category": "explainer",
    "subCategory": "YouTube Editorial & Motion",
    "sourceRepo": "imjszhang/awesome-code-video",
    "sourceUrl": "https://github.com/imjszhang/awesome-code-video/blob/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/diora_play-2122657134634729474/output.mp4",
    "previewUrl": "/demos/cv-kamishibai.webp",
    "demoVideoUrl": "/demos/cv-kamishibai.mp4",
    "fileTai": {
      "anh": "/demos/cv-kamishibai.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/imjszhang/awesome-code-video/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/diora_play-2122657134634729474/render.py",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Tranh vẽ nét mực đặt trong khung sân khấu gỗ, từng tấm được thay như kịch tranh giấy Nhật, lời kể nằm ở dải giấy dưới.",
    "tuKhoaVi": [
      "kể chuyện",
      "tranh giấy",
      "khung gỗ",
      "Nhật",
      "ấm áp"
    ],
    "bestFor": [
      "Kể chuyện thương hiệu",
      "Truyện thiếu nhi",
      "Chuyện khách hàng"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "kamishibai",
      "picture-card theatre",
      "storytelling"
    ],
    "stylePrompt": "Kamishibai paper theatre: illustrated cards inside a carved wooden stage frame, soft ink outlines and muted watercolour fills, one card slides away to reveal the next, narration text on a paper strip below, tiny character movements.",
    "exampleSubject": "bà cụ bán chè và chú mèo hoang"
  },
  {
    "id": "cv-crt-candy-ad",
    "ngayThem": "2026-12-25",
    "tag": "@crt-candy-ad",
    "nameVi": "Quảng cáo kẹo trong tivi lồi",
    "nameEn": "Retro CRT Candy Commercial",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "imjszhang/awesome-code-video",
    "sourceUrl": "https://github.com/imjszhang/awesome-code-video/blob/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/dr1090a-2120451772766646720/output.mp4",
    "previewUrl": "/demos/cv-crt-candy-ad.webp",
    "demoVideoUrl": "/demos/cv-crt-candy-ad.mp4",
    "fileTai": {
      "anh": "/demos/cv-crt-candy-ad.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/imjszhang/awesome-code-video/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/dr1090a-2120451772766646720/build.py",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Thỏ bông nhảy tưng trước tia màu hồng, vàng, tím xoay tròn, chữ nổ to; tất cả nằm trong màn hình tivi lồi có sọc nhiễu.",
    "tuKhoaVi": [
      "tivi cũ",
      "quảng cáo",
      "bánh kẹo",
      "vui nhộn",
      "linh vật"
    ],
    "bestFor": [
      "Bánh kẹo, đồ ăn vặt",
      "Quảng cáo hài",
      "Sản phẩm trẻ em"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "4:3",
    "keywords": [
      "CRT TV",
      "retro commercial",
      "kawaii mascot"
    ],
    "stylePrompt": "Loud 1990s TV snack commercial inside a curved CRT screen: bouncing plush mascot, spinning sunburst in clashing colours, big outlined pop lettering, scanlines, colour bleed and brief glitch between shots, 4:3.",
    "exampleSubject": "linh vật hạt dừa quảng cáo kẹo dừa Bến Tre"
  },
  {
    "id": "cv-light-city-laptop",
    "ngayThem": "2026-12-25",
    "tag": "@light-city-laptop",
    "nameVi": "Thành phố ánh sáng mọc từ laptop",
    "nameEn": "City of Light from a Laptop",
    "category": "explainer",
    "subCategory": "SaaS & Tech 3D",
    "sourceRepo": "imjszhang/awesome-code-video",
    "sourceUrl": "https://github.com/imjszhang/awesome-code-video/blob/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/leohuanfang-2120298088485056597/output.mp4",
    "previewUrl": "/demos/cv-light-city-laptop.webp",
    "demoVideoUrl": "/demos/cv-light-city-laptop.mp4",
    "fileTai": {
      "anh": "/demos/cv-light-city-laptop.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/imjszhang/awesome-code-video/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/leohuanfang-2120298088485056597/scene.py",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Vệt sáng trắng ấm phun ra từ màn hình laptop, dựng thành nhà cao tầng và thẻ thông tin lơ lửng trong phòng sách.",
    "tuKhoaVi": [
      "laptop",
      "ánh sáng",
      "thành phố",
      "ý tưởng",
      "công nghệ"
    ],
    "bestFor": [
      "Giới thiệu phần mềm",
      "Quảng cáo khóa học",
      "Mở đầu bài về AI"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "light trails",
      "hologram city",
      "laptop"
    ],
    "stylePrompt": "Warm cinematic 3D: glowing white light trails burst out of a laptop screen and build a translucent city of light above the desk, floating info cards, cozy bookshelf room in soft focus, rising camera.",
    "exampleSubject": "cửa hàng ánh sáng mọc lên từ điện thoại"
  },
  {
    "id": "cv-sketchbook-alive",
    "ngayThem": "2026-12-25",
    "tag": "@sketchbook-alive",
    "nameVi": "Hình vẽ trong sổ sống dậy",
    "nameEn": "Sketchbook Comes Alive",
    "category": "explainer",
    "subCategory": "YouTube Editorial & Motion",
    "sourceRepo": "imjszhang/awesome-code-video",
    "sourceUrl": "https://github.com/imjszhang/awesome-code-video/blob/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/mayuu_france-2122871572956405878/output.mp4",
    "previewUrl": "/demos/cv-sketchbook-alive.webp",
    "demoVideoUrl": "/demos/cv-sketchbook-alive.mp4",
    "fileTai": {
      "anh": "/demos/cv-sketchbook-alive.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/imjszhang/awesome-code-video/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/mayuu_france-2122871572956405878/render.py",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Con mèo mực đen vẽ dở trong sổ lò xo bật dậy, nhảy qua gáy sổ và chạy khắp trang giấy như một thế giới.",
    "tuKhoaVi": [
      "sổ vẽ",
      "mực đen",
      "sống dậy",
      "mèo",
      "nét tay"
    ],
    "bestFor": [
      "Kể chuyện sáng tạo",
      "Giới thiệu dụng cụ vẽ",
      "Mở đầu video"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "sketchbook animation",
      "ink character",
      "come to life"
    ],
    "stylePrompt": "A pencil finishes an ink drawing in a spiral sketchbook, then the character leaps off the page and runs across the paper world, page edges and binding rings become scenery, brushy black ink with motion smear, warm paper texture.",
    "exampleSubject": "chú gà trống vẽ mực chạy khỏi trang vở"
  },
  {
    "id": "cv-side-scroll-coast",
    "ngayThem": "2026-12-25",
    "tag": "@side-scroll-coast",
    "nameVi": "Bờ biển cuộn ngang phẳng",
    "nameEn": "Flat Side-Scrolling Coast",
    "category": "explainer",
    "subCategory": "YouTube Editorial & Motion",
    "sourceRepo": "imjszhang/awesome-code-video",
    "sourceUrl": "https://github.com/imjszhang/awesome-code-video/blob/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/neuraticai-2120006406032269691/output.mp4",
    "previewUrl": "/demos/cv-side-scroll-coast.webp",
    "demoVideoUrl": "/demos/cv-side-scroll-coast.mp4",
    "fileTai": {
      "anh": "/demos/cv-side-scroll-coast.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/imjszhang/awesome-code-video/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/neuraticai-2120006406032269691/render.py",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Biển, cát, hàng dừa, xe cộ vẽ phẳng trôi ngang từng lớp, đi tới đâu hiện bảng tên địa điểm tới đó, dưới có vạch hành trình.",
    "tuKhoaVi": [
      "cuộn ngang",
      "bãi biển",
      "hành trình",
      "du lịch",
      "vẽ phẳng"
    ],
    "bestFor": [
      "Giới thiệu tuyến du lịch",
      "Kể hành trình",
      "Dòng thời gian"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "parallax side-scroll",
      "flat vector",
      "travel"
    ],
    "stylePrompt": "Flat vector side-scrolling journey: layered parallax of sky, sea, beach, palms and road moving sideways in one continuous shot, landmark name tags appear as each place passes, progress line with stops along the bottom, bright daylight colours.",
    "exampleSubject": "chuyến đi dọc bờ biển miền Trung"
  },
  {
    "id": "cv-torn-paper-tale",
    "ngayThem": "2026-12-25",
    "tag": "@torn-paper-tale",
    "nameVi": "Truyện đêm trong khung giấy xé",
    "nameEn": "Torn-Paper Bedtime Tale",
    "category": "explainer",
    "subCategory": "YouTube Editorial & Motion",
    "sourceRepo": "imjszhang/awesome-code-video",
    "sourceUrl": "https://github.com/imjszhang/awesome-code-video/blob/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/ponsuke_otowa-2122489900092260440/output.mp4",
    "previewUrl": "/demos/cv-torn-paper-tale.webp",
    "demoVideoUrl": "/demos/cv-torn-paper-tale.mp4",
    "fileTai": {
      "anh": "/demos/cv-torn-paper-tale.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/imjszhang/awesome-code-video/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/ponsuke_otowa-2122489900092260440/render.py",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Thuyền giấy phát sáng trôi giữa biển đêm soi bóng chòm sao, cả cảnh nằm trong khung giấy kem mép xé, lời kể chạy dưới.",
    "tuKhoaVi": [
      "truyện đêm",
      "thuyền giấy",
      "chòm sao",
      "giấy xé",
      "dịu dàng"
    ],
    "bestFor": [
      "Truyện ru ngủ",
      "Lời chúc",
      "Video nhạc nhẹ"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "torn paper frame",
      "storybook",
      "night sky"
    ],
    "stylePrompt": "Gentle storybook animation inside a torn cream-paper frame: small glowing paper boat drifting on a mirror-still night sea, thin-line constellations drawing themselves above and reflected below, grainy watercolour texture, slow movement.",
    "exampleSubject": "chiếc đèn trung thu trôi trên sông"
  },
  {
    "id": "cv-chocolate-ribbon",
    "ngayThem": "2026-12-25",
    "tag": "@chocolate-ribbon",
    "nameVi": "Sô-cô-la lỏng cuộn thành dải",
    "nameEn": "Swirling Liquid Chocolate",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "imjszhang/awesome-code-video",
    "sourceUrl": "https://github.com/imjszhang/awesome-code-video/blob/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/itssotsot-2123022594672599481/output.mp4",
    "previewUrl": "/demos/cv-chocolate-ribbon.webp",
    "demoVideoUrl": "/demos/cv-chocolate-ribbon.mp4",
    "fileTai": {
      "anh": "/demos/cv-chocolate-ribbon.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/imjszhang/awesome-code-video/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/itssotsot-2123022594672599481/scene.py",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Dải sô-cô-la và caramel lỏng uốn vòng trên đống viên kẹo, giọt bắn lơ lửng, nền tối ánh vàng cực thèm ăn.",
    "tuKhoaVi": [
      "sô-cô-la",
      "chất lỏng",
      "đồ ngọt",
      "3D",
      "thèm ăn"
    ],
    "bestFor": [
      "Bánh kẹo, cà phê",
      "Quảng cáo đồ ăn",
      "Mở đầu sản phẩm"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "liquid chocolate",
      "food commercial",
      "fluid ribbon"
    ],
    "stylePrompt": "Macro 3D food commercial: thick glossy ribbons of liquid chocolate and caramel swirl through the air above broken bars and truffles, suspended droplets, warm rim light, dark amber background, shallow focus, slow motion.",
    "exampleSubject": "dải mật ong cuộn quanh bánh trung thu"
  },
  {
    "id": "cv-perfume-milk-splash",
    "ngayThem": "2026-12-25",
    "tag": "@perfume-milk-splash",
    "nameVi": "Chai nước hoa trồi lên từ sữa",
    "nameEn": "Perfume Rising from Milk",
    "category": "explainer",
    "subCategory": "SaaS & Tech 3D",
    "sourceRepo": "imjszhang/awesome-code-video",
    "sourceUrl": "https://github.com/imjszhang/awesome-code-video/blob/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/mmmarcus_ai-2120441430510346709/output.mp4",
    "previewUrl": "/demos/cv-perfume-milk-splash.webp",
    "demoVideoUrl": "/demos/cv-perfume-milk-splash.mp4",
    "fileTai": {
      "anh": "/demos/cv-perfume-milk-splash.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/imjszhang/awesome-code-video/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/mmmarcus_ai-2120441430510346709/scene.py",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chất lỏng trắng như sữa bung thành vương miện, chai nước hoa trồi lên ở giữa, dải lụa trắng quấn quanh trên nền đen.",
    "tuKhoaVi": [
      "nước hoa",
      "sữa",
      "sang trọng",
      "mỹ phẩm",
      "bung nước"
    ],
    "bestFor": [
      "Nước hoa, mỹ phẩm",
      "Quảng cáo sang",
      "Mở đầu ra mắt"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "perfume commercial",
      "milk splash",
      "luxury 3D"
    ],
    "stylePrompt": "Luxury 3D perfume commercial: a crown of creamy milk splashes open and the glass bottle rises from its centre, satin-like liquid ribbon wraps around it, black background, warm golden key light, crisp glass refraction, slow motion.",
    "exampleSubject": "lọ serum trồi lên từ nước hoa hồng"
  },
  {
    "id": "cv-midnight-radio",
    "ngayThem": "2026-12-25",
    "tag": "@midnight-radio",
    "nameVi": "Đài đêm có vầng trăng đập theo nhạc",
    "nameEn": "Midnight Radio Visualizer",
    "category": "explainer",
    "subCategory": "YouTube Editorial & Motion",
    "sourceRepo": "imjszhang/awesome-code-video",
    "sourceUrl": "https://github.com/imjszhang/awesome-code-video/blob/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/bketck-2120305208563765408/output.mp4",
    "previewUrl": "/demos/cv-midnight-radio.webp",
    "demoVideoUrl": "/demos/cv-midnight-radio.mp4",
    "fileTai": {
      "anh": "/demos/cv-midnight-radio.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/imjszhang/awesome-code-video/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/bketck-2120305208563765408/render.py",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Thành phố đêm mưa bên sông, quanh mặt trăng là vòng sóng nhịp theo tiếng, thuyền sáng đèn trôi chậm, lời thoại chạy dưới.",
    "tuKhoaVi": [
      "đài đêm",
      "nhạc",
      "trăng",
      "thành phố",
      "sóng âm"
    ],
    "bestFor": [
      "Podcast, đọc truyện đêm",
      "Video nhạc",
      "Kể chuyện chỉ có tiếng"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "audio visualizer",
      "night city",
      "podcast video"
    ],
    "stylePrompt": "Night radio visualizer: rainy river city skyline with tiny lit windows, a full moon ringed by a circular waveform pulsing with the voice, slow lit ferry, reflections on water, karaoke-style caption line at the bottom, deep blue palette.",
    "exampleSubject": "chương trình tâm sự lúc nửa đêm bên cầu Long Biên"
  },
  {
    "id": "vs-engraving-match-cut",
    "ngayThem": "2026-12-25",
    "tag": "@engraving-match-cut",
    "nameVi": "Tranh khắc cổ biến hình theo chữ",
    "nameEn": "Engraving Match Cut",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "ch-yousufali/claude-video-editing-skills",
    "sourceUrl": "https://github.com/ch-yousufali/claude-video-editing-skills/blob/8941ea80b50fde6d5eadc9fd8762f6aa97cd0e6d/skills/engraved-match-cut/results/ear-film-17s.mp4",
    "previewUrl": "/demos/vs-engraving-match-cut.webp",
    "demoVideoUrl": "/demos/vs-engraving-match-cut.mp4",
    "fileTai": {
      "anh": "/demos/vs-engraving-match-cut.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/ch-yousufali/claude-video-editing-skills/8941ea80b50fde6d5eadc9fd8762f6aa97cd0e6d/skills/engraved-match-cut/SKILL.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chữ đen to trên nền trắng đổi một chữ cái đỏ là thành từ mới, hình khắc cổ bên cạnh biến theo: tim, cành cây, quả đất.",
    "tuKhoaVi": [
      "tranh khắc",
      "chữ",
      "biến hình",
      "đen trắng",
      "ý nghĩa"
    ],
    "bestFor": [
      "Câu nói hay",
      "Giải thích từ ngữ",
      "Mở đầu ngắn"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "match cut",
      "vintage engraving",
      "kinetic typography"
    ],
    "stylePrompt": "Minimal vertical film on pure white: bold serif word in the centre, one letter turns red and changes the word, each word paired with a black vintage engraving that match-cuts into the next shape, small red dot guiding the eye.",
    "exampleSubject": "từ \"làm\" thành \"lắm\" với hình khắc cổ"
  },
  {
    "id": "vs-3d-mascot-story",
    "ngayThem": "2026-12-25",
    "tag": "@3d-mascot-story",
    "nameVi": "Linh vật in 3D ra đời",
    "nameEn": "3D-Printed Mascot Story",
    "category": "explainer",
    "subCategory": "SaaS & Tech 3D",
    "sourceRepo": "ch-yousufali/claude-video-editing-skills",
    "sourceUrl": "https://github.com/ch-yousufali/claude-video-editing-skills/blob/8941ea80b50fde6d5eadc9fd8762f6aa97cd0e6d/skills/product-story-3d/results/pip-film-32s.mp4",
    "previewUrl": "/demos/vs-3d-mascot-story.webp",
    "demoVideoUrl": "/demos/vs-3d-mascot-story.mp4",
    "fileTai": {
      "anh": "/demos/vs-3d-mascot-story.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/ch-yousufali/claude-video-editing-skills/8941ea80b50fde6d5eadc9fd8762f6aa97cd0e6d/skills/product-story-3d/SKILL.md",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Đầu in nhả từng lớp nhựa cam, phần trăm chạy từ 1 tới 100, chậu cây có mặt cười hiện ra rồi thành ảnh sản phẩm.",
    "tuKhoaVi": [
      "in 3D",
      "linh vật",
      "sản phẩm",
      "quy trình",
      "dễ thương"
    ],
    "bestFor": [
      "Kể cách làm ra sản phẩm",
      "Đồ chơi, quà tặng",
      "Giới thiệu cửa hàng"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "3D printing",
      "product story",
      "mascot"
    ],
    "stylePrompt": "Product story in polished 3D: macro of a nozzle laying glossy filament layer by layer, progress counter from 1 to 100 percent, a cute rounded mascot planter revealed on a deep green set, quick cut to photo-print shots of the finished product.",
    "exampleSubject": "chiếc cốc gốm có mặt cười ra lò"
  },
  {
    "id": "vs-particle-logo",
    "ngayThem": "2026-12-25",
    "tag": "@particle-logo",
    "nameVi": "Hạt bụi tụ thành chữ rồi nổ tung",
    "nameEn": "Particle Logo Morph",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "Kimeur/motion-launch-videos",
    "sourceUrl": "https://github.com/Kimeur/motion-launch-videos/blob/f7ab47852ac6e8e4f7ef6b4145d7cdbab0bc6d28/examples/particles-acme-signal/particles-acme-signal.mp4",
    "previewUrl": "/demos/vs-particle-logo.webp",
    "demoVideoUrl": "/demos/vs-particle-logo.mp4",
    "fileTai": {
      "anh": "/demos/vs-particle-logo.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/Kimeur/motion-launch-videos/f7ab47852ac6e8e4f7ef6b4145d7cdbab0bc6d28/examples/particles-acme-signal/src/film.html",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Hàng nghìn hạt trắng xếp thành chữ trên nền đen, nổ tung quanh chấm cam rồi tụ lại thành biểu tượng sóng.",
    "tuKhoaVi": [
      "hạt",
      "logo",
      "biến hình",
      "nền đen",
      "mở đầu"
    ],
    "bestFor": [
      "Mở đầu logo",
      "Ra mắt thương hiệu",
      "Chuyển cảnh"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "1:1",
    "keywords": [
      "particle system",
      "logo reveal",
      "morph"
    ],
    "stylePrompt": "Thousands of tiny white particles on pure black assemble into a word, explode outward around one orange core, then regroup into a simple icon, crisp grain-like dots, minimal, square format, smooth easing.",
    "exampleSubject": "tên tiệm cà phê tan ra thành hình hạt cà phê"
  },
  {
    "id": "vs-pixel-cutaway",
    "ngayThem": "2026-12-25",
    "tag": "@pixel-cutaway",
    "nameVi": "Cơ cấu máy cắt lớp kiểu pixel",
    "nameEn": "Pixel-Art Mechanism Cutaway",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "Kimeur/motion-launch-videos",
    "sourceUrl": "https://github.com/Kimeur/motion-launch-videos/blob/f7ab47852ac6e8e4f7ef6b4145d7cdbab0bc6d28/experimental/pixel-explainer/examples/door_latch-preview.mp4",
    "previewUrl": "/demos/vs-pixel-cutaway.webp",
    "demoVideoUrl": "/demos/vs-pixel-cutaway.mp4",
    "fileTai": {
      "anh": "/demos/vs-pixel-cutaway.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/Kimeur/motion-launch-videos/f7ab47852ac6e8e4f7ef6b4145d7cdbab0bc6d28/experimental/pixel-explainer/examples/door_latch.py",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chốt cửa bổ đôi vẽ bằng khối pixel, lò xo xanh nén lại rồi chốt trượt vào ổ, có mũi tên và nhãn nhỏ.",
    "tuKhoaVi": [
      "pixel",
      "cơ cấu",
      "cắt lớp",
      "lò xo",
      "cách hoạt động"
    ],
    "bestFor": [
      "Giải thích đồ vật chạy thế nào",
      "Dạy kỹ thuật",
      "Video ngắn tò mò"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "pixel art",
      "cutaway",
      "how it works"
    ],
    "stylePrompt": "Pixel-art explainer: chunky cutaway of an everyday mechanism, spring compressing and bolt sliding step by step, limited palette of orange, cream and violet on dark background, small arrows and pixel labels, vertical, slow clear motion.",
    "exampleSubject": "bên trong cây bút bi bấm"
  },
  {
    "id": "vt-toy-storybook-3d",
    "ngayThem": "2026-12-25",
    "tag": "@toy-storybook-3d",
    "nameVi": "Đồ chơi 3D viền mực giữa đồng cỏ",
    "nameEn": "Inked 3D Toy Storybook",
    "category": "explainer",
    "subCategory": "YouTube Editorial & Motion",
    "sourceRepo": "dogukanerguner/vithree",
    "sourceUrl": "https://github.com/dogukanerguner/vithree/blob/222c6196ce57b919eebee8366e5e0aa4e0c597b0/films/storybook.json",
    "previewUrl": "/demos/vt-toy-storybook-3d.webp",
    "demoVideoUrl": "/demos/vt-toy-storybook-3d.mp4",
    "fileTai": {
      "anh": "/demos/vt-toy-storybook-3d.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/dogukanerguner/vithree/222c6196ce57b919eebee8366e5e0aa4e0c597b0/films/storybook.json",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chó mèo tròn xoe bằng khối 3D có viền mực và mảng màu góc cạnh, đứng giữa đồi cỏ và cây kẹo, thoại hiện trong bóng nhỏ.",
    "tuKhoaVi": [
      "đồ chơi",
      "chó mèo",
      "3D",
      "viền mực",
      "thiếu nhi"
    ],
    "bestFor": [
      "Truyện thiếu nhi",
      "Dạy bé",
      "Linh vật thương hiệu"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "toon outline",
      "3D toy",
      "kids story"
    ],
    "stylePrompt": "3D children's story with ink outlines: chunky rounded animal toys with flat faceted shading, pastel meadow with lollipop trees, bouncy simple movements, small rounded caption bubbles, cheerful daylight.",
    "exampleSubject": "chú nghé và chú vịt bên bờ ao"
  },
  {
    "id": "vt-price-drop-3d",
    "ngayThem": "2026-12-25",
    "tag": "@price-drop-3d",
    "nameVi": "Giá rơi, món hàng 3D lơ lửng",
    "nameEn": "Floating 3D Price Drop",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "dogukanerguner/vithree",
    "sourceUrl": "https://github.com/dogukanerguner/vithree/blob/222c6196ce57b919eebee8366e5e0aa4e0c597b0/templates/price-drop.json",
    "previewUrl": "/demos/vt-price-drop-3d.webp",
    "demoVideoUrl": "/demos/vt-price-drop-3d.mp4",
    "fileTai": {
      "anh": "/demos/vt-price-drop-3d.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/dogukanerguner/vithree/222c6196ce57b919eebee8366e5e0aa4e0c597b0/templates/price-drop.json",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Loa 3D xoay lơ lửng trên nền vàng, giá cũ bị gạch, số giá mới lăn xuống to đỏ, nhãn giảm phần trăm bật ra.",
    "tuKhoaVi": [
      "giảm giá",
      "khuyến mãi",
      "sản phẩm",
      "3D",
      "giá"
    ],
    "bestFor": [
      "Xả hàng, giờ vàng",
      "Quảng cáo dọc",
      "Sàn thương mại"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "price drop",
      "vertical ad",
      "floating product"
    ],
    "stylePrompt": "Vertical 3D sale ad: single product floating and slowly rotating on a flat saturated yellow background, old price struck through, new price rolling down in huge red digits, round discount sticker popping in, small spheres drifting, countdown pill.",
    "exampleSubject": "nồi chiên không dầu giảm giá trong hôm nay"
  },
  {
    "id": "vt-neon-tunnel",
    "ngayThem": "2026-12-25",
    "tag": "@neon-tunnel",
    "nameVi": "Lao qua đường hầm neon",
    "nameEn": "Neon Warp Tunnel",
    "category": "explainer",
    "subCategory": "Shorts & Viral Hook",
    "sourceRepo": "dogukanerguner/vithree",
    "sourceUrl": "https://github.com/dogukanerguner/vithree/blob/222c6196ce57b919eebee8366e5e0aa4e0c597b0/src/compositions/showreel/scenes/warp.js",
    "previewUrl": "/demos/vt-neon-tunnel.webp",
    "demoVideoUrl": "/demos/vt-neon-tunnel.mp4",
    "fileTai": {
      "anh": "/demos/vt-neon-tunnel.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/dogukanerguner/vithree/222c6196ce57b919eebee8366e5e0aa4e0c597b0/src/compositions/showreel/scenes/warp.js",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Máy quay lao vút qua đường hầm khung lục giác neon tím xanh về phía điểm sáng, tiêu đề trắng to nghiêng ở góc dưới.",
    "tuKhoaVi": [
      "đường hầm",
      "neon",
      "tốc độ",
      "tiêu đề",
      "công nghệ"
    ],
    "bestFor": [
      "Mở đầu video",
      "Sự kiện công nghệ",
      "Nhạc điện tử"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "warp tunnel",
      "neon",
      "title sequence"
    ],
    "stylePrompt": "High-speed flight through an endless tunnel of glowing hexagonal neon frames in violet and cyan, light streaks and flying shards, bright vanishing point, bold white title in the lower left, black space, 3.6-second loop.",
    "exampleSubject": "tên giải đấu game của trường"
  },
  {
    "id": "na-airflow-colors",
    "ngayThem": "2026-12-25",
    "tag": "@airflow-colors",
    "nameVi": "Mô phỏng luồng khí nhiều màu",
    "nameEn": "Colour-Mapped Airflow Simulation",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "NASA Image and Video Library",
    "sourceUrl": "https://images.nasa.gov/details/ARC-20211118-AAV3384-SC21-LaunchAbortVisualization-NASAWeb-1080p24",
    "previewUrl": "/demos/na-airflow-colors.webp",
    "demoVideoUrl": "/demos/na-airflow-colors.mp4",
    "fileTai": {
      "anh": "/demos/na-airflow-colors.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Luồng khí phụt sau tàu vũ trụ hiện thành khối cuộn dày đặc như san hô, đổi màu đỏ, xanh, trắng theo dòng chảy.",
    "tuKhoaVi": [
      "mô phỏng",
      "luồng khí",
      "khoa học",
      "kỹ thuật",
      "màu theo số liệu"
    ],
    "bestFor": [
      "Giải thích khoa học",
      "Giới thiệu công nghệ",
      "Bài về máy bay, quạt"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "CFD visualization",
      "turbulence",
      "supercomputer simulation"
    ],
    "stylePrompt": "Scientific airflow visualization: dense turbulent plume rendered as billowing coral-like volume, colour-mapped from red through blue to white by flow value, tiny vehicle at the tip, plain bright cyan background, slow side view.",
    "exampleSubject": "luồng gió chạy qua chiếc quạt không cánh"
  },
  {
    "id": "na-aerosol-earth",
    "ngayThem": "2026-12-25",
    "tag": "@aerosol-earth",
    "nameVi": "Bụi và mây xoáy quanh Trái Đất",
    "nameEn": "Swirling Aerosol Earth Map",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "NASA Image and Video Library",
    "sourceUrl": "https://images.nasa.gov/details/GSFC_20171113_Hurricanes_m12772_Aerosols",
    "previewUrl": "/demos/na-aerosol-earth.webp",
    "demoVideoUrl": "/demos/na-aerosol-earth.mp4",
    "fileTai": {
      "anh": "/demos/na-aerosol-earth.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Bản đồ Trái Đất nhìn thẳng, muối biển xanh sáng, bụi nâu và khói xám cuộn thành dòng, bão xoáy tròn trôi qua từng ngày.",
    "tuKhoaVi": [
      "bản đồ",
      "thời tiết",
      "bão",
      "Trái Đất",
      "dòng chảy"
    ],
    "bestFor": [
      "Tin thời tiết",
      "Bài về môi trường",
      "Kể chuyện toàn cầu"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "aerosol map",
      "weather visualization",
      "earth science"
    ],
    "stylePrompt": "Satellite-style world map where invisible flows become visible: glowing blue, brown and grey streams swirl over dark oceans and continents, spiral storms drifting day by day, timelapse, small legend at the bottom.",
    "exampleSubject": "đường đi của mùi cà phê từ Buôn Ma Thuột ra thế giới"
  },
  {
    "id": "cv-inkblot-mirror",
    "ngayThem": "2026-12-25",
    "tag": "@inkblot-mirror",
    "nameVi": "Vết mực loang đối xứng",
    "nameEn": "Symmetrical Inkblot",
    "category": "artmotion",
    "subCategory": "Hội họa chuyển động",
    "sourceRepo": "imjszhang/awesome-code-video",
    "sourceUrl": "https://github.com/imjszhang/awesome-code-video/blob/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/itssotsot-2122815187010883798/output.mp4",
    "previewUrl": "/demos/cv-inkblot-mirror.webp",
    "demoVideoUrl": "/demos/cv-inkblot-mirror.mp4",
    "fileTai": {
      "anh": "/demos/cv-inkblot-mirror.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/imjszhang/awesome-code-video/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/itssotsot-2122815187010883798/render.py",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Một giọt mực xanh đen rơi xuống giấy rồi loang ra hai bên giống hệt nhau, thành hình như mặt nạ hay cánh bướm.",
    "tuKhoaVi": [
      "vết mực",
      "đối xứng",
      "loang",
      "tâm lý",
      "giấy"
    ],
    "bestFor": [
      "Mở đầu bài tâm lý",
      "Podcast suy ngẫm",
      "Chuyển cảnh"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "inkblot",
      "symmetry",
      "ink diffusion"
    ],
    "stylePrompt": "Symmetrical inkblot animation: one drop of dark indigo ink lands on cream paper and spreads outward in perfect mirror symmetry, feathery edges and fine splatter, shape hints at a mask or butterfly, locked top-down camera.",
    "exampleSubject": "vết mực loang thành hình hai khuôn mặt nhìn nhau"
  },
  {
    "id": "cv-ink-mountain-glow",
    "ngayThem": "2026-12-25",
    "tag": "@ink-mountain-glow",
    "nameVi": "Núi đá bạc và dải sáng ngọc",
    "nameEn": "Silver Peaks with Jade Light",
    "category": "artmotion",
    "subCategory": "Hội họa chuyển động",
    "sourceRepo": "imjszhang/awesome-code-video",
    "sourceUrl": "https://github.com/imjszhang/awesome-code-video/blob/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/qingzhoucloud-2122172603335090447/output.mp4",
    "previewUrl": "/demos/cv-ink-mountain-glow.webp",
    "demoVideoUrl": "/demos/cv-ink-mountain-glow.mp4",
    "fileTai": {
      "anh": "/demos/cv-ink-mountain-glow.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/imjszhang/awesome-code-video/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/qingzhoucloud-2122172603335090447/render.py",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Dãy núi trắng bạc dựng đứng như thạch nhũ trong sương đêm, một dải sáng xanh ngọc lượn ngang qua các đỉnh.",
    "tuKhoaVi": [
      "núi",
      "huyền ảo",
      "sương",
      "ánh sáng",
      "thần thoại"
    ],
    "bestFor": [
      "Mở đầu truyện thần thoại",
      "Nhạc cổ phong",
      "Trà, rượu"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "2:1",
    "keywords": [
      "mythic mountains",
      "jade glow",
      "wide cinematic"
    ],
    "stylePrompt": "Ultra-wide mythic landscape: vertical silver-white peaks dissolving into night mist like ink wash turned into stone, one ribbon of jade light gliding between them, deep teal sky, slow lateral drift, small red seal accent.",
    "exampleSubject": "rồng ánh sáng bay qua vịnh đá"
  },
  {
    "id": "vt-woodblock-3d",
    "ngayThem": "2026-12-25",
    "tag": "@woodblock-3d",
    "nameVi": "Khắc gỗ Nhật dựng thành 3D",
    "nameEn": "3D Woodblock Print World",
    "category": "artmotion",
    "subCategory": "Hội họa chuyển động",
    "sourceRepo": "dogukanerguner/vithree",
    "sourceUrl": "https://github.com/dogukanerguner/vithree/blob/222c6196ce57b919eebee8366e5e0aa4e0c597b0/films/great-wave.json",
    "previewUrl": "/demos/vt-woodblock-3d.webp",
    "demoVideoUrl": "/demos/vt-woodblock-3d.mp4",
    "fileTai": {
      "anh": "/demos/vt-woodblock-3d.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/dogukanerguner/vithree/222c6196ce57b919eebee8366e5e0aa4e0c597b0/films/great-wave.json",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Nhân vật 3D đứng trước sóng, núi và mặt trời đỏ phẳng như tranh khắc gỗ, vân giấy phủ khắp, màu chàm, kem, đỏ gạch.",
    "tuKhoaVi": [
      "khắc gỗ",
      "Nhật",
      "sóng",
      "3D",
      "vân giấy"
    ],
    "bestFor": [
      "Truyện dân gian",
      "Quảng cáo có hồn xưa",
      "Hoạt hình ngắn"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "ukiyo-e",
      "3D toon",
      "paper grain"
    ],
    "stylePrompt": "3D characters living inside a woodblock print: flat indigo, cream and brick-red planes, stylised curling waves, printed wood-grain texture over everything, thin dark outlines, simple puppet-like acting, captions in small boxed labels.",
    "exampleSubject": "cô bé và chú rùa trong tranh khắc làng biển"
  },
  {
    "id": "vt-oil-swirl-3d",
    "ngayThem": "2026-12-25",
    "tag": "@oil-swirl-3d",
    "nameVi": "Nhân vật 3D phủ nét sơn dầu xoáy",
    "nameEn": "3D Under Swirling Oil Strokes",
    "category": "artmotion",
    "subCategory": "Hội họa chuyển động",
    "sourceRepo": "dogukanerguner/vithree",
    "sourceUrl": "https://github.com/dogukanerguner/vithree/blob/222c6196ce57b919eebee8366e5e0aa4e0c597b0/films/starry-night.json",
    "previewUrl": "/demos/vt-oil-swirl-3d.webp",
    "demoVideoUrl": "/demos/vt-oil-swirl-3d.mp4",
    "fileTai": {
      "anh": "/demos/vt-oil-swirl-3d.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/dogukanerguner/vithree/222c6196ce57b919eebee8366e5e0aa4e0c597b0/films/starry-night.json",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Cậu bé và chú vịt 3D như đắp bằng nét cọ dày, bầu trời đêm sau lưng xoáy tròn xanh vàng, thoại hiện trong ô nhỏ.",
    "tuKhoaVi": [
      "sơn dầu",
      "nét cọ",
      "bầu trời đêm",
      "3D",
      "kể chuyện"
    ],
    "bestFor": [
      "Truyện cổ tích",
      "Nhạc thiếu nhi",
      "Bài về hội họa"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok",
      "Antigravity"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "impasto",
      "swirling sky",
      "3D animation"
    ],
    "stylePrompt": "3D animated characters covered in thick directional oil-paint strokes, night sky of swirling blue and yellow brushwork, glowing lamps, visible impasto texture that shifts as they move, gentle dialogue captions.",
    "exampleSubject": "chú bé thổi sáo dưới trăng xoáy"
  },
  {
    "id": "cv-rain-night-drive",
    "ngayThem": "2026-12-25",
    "tag": "@rain-night-drive",
    "nameVi": "Lái xe đêm mưa phố biển hiệu",
    "nameEn": "Rainy Night Drive",
    "category": "video",
    "subCategory": "Điện ảnh & kể chuyện",
    "sourceRepo": "imjszhang/awesome-code-video",
    "sourceUrl": "https://github.com/imjszhang/awesome-code-video/blob/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/velkrux-2121300404293992897/output.mp4",
    "previewUrl": "/demos/cv-rain-night-drive.webp",
    "demoVideoUrl": "/demos/cv-rain-night-drive.mp4",
    "fileTai": {
      "anh": "/demos/cv-rain-night-drive.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/imjszhang/awesome-code-video/b12631d648628bdfa9869fd5c1b0a35a405b0411/web/public/spotlight/fable-5-2-rebuilds/velkrux-2121300404293992897/scene.py",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Nhìn từ sau chiếc xe chạy trên phố ướt, đèn hậu đỏ và biển hiệu hồng xanh soi xuống mặt đường, trời còn vệt cam.",
    "tuKhoaVi": [
      "lái xe",
      "mưa đêm",
      "biển hiệu",
      "đường phố",
      "tâm trạng"
    ],
    "bestFor": [
      "Nhạc, podcast đêm",
      "Quảng cáo xe",
      "Kể chuyện tâm trạng"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Claude Code"
    ],
    "aspectRatio": "4:5",
    "keywords": [
      "night drive",
      "wet asphalt",
      "neon reflections"
    ],
    "stylePrompt": "Chase-camera shot behind a dark car gliding through a rain-soaked city street at dusk, red tail lights and pink-cyan shop signs mirrored on wet asphalt, last orange glow on the horizon, light rain, steady forward motion.",
    "exampleSubject": "xe máy chạy qua phố Tạ Hiện sau mưa"
  },
  {
    "id": "vt-open-sea",
    "ngayThem": "2026-12-25",
    "tag": "@open-sea",
    "nameVi": "Phao biển lắc lư lúc hoàng hôn",
    "nameEn": "Buoy on a Dusk Sea",
    "category": "video",
    "subCategory": "Điện ảnh & kể chuyện",
    "sourceRepo": "dogukanerguner/vithree",
    "sourceUrl": "https://github.com/dogukanerguner/vithree/blob/222c6196ce57b919eebee8366e5e0aa4e0c597b0/src/compositions/open-water.js",
    "previewUrl": "/demos/vt-open-sea.webp",
    "demoVideoUrl": "/demos/vt-open-sea.mp4",
    "fileTai": {
      "anh": "/demos/vt-open-sea.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/dogukanerguner/vithree/222c6196ce57b919eebee8366e5e0aa4e0c597b0/src/compositions/open-water.js",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Phao đỏ có tháp đèn nhấp nhô giữa biển động lúc trời tím hồng, máy quay sát mặt nước rồi mở ra vệt nắng cuối.",
    "tuKhoaVi": [
      "biển",
      "hoàng hôn",
      "sóng",
      "cô đơn",
      "điện ảnh"
    ],
    "bestFor": [
      "Mở đầu phim",
      "Thơ, nhạc",
      "Du lịch biển"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "ocean simulation",
      "dusk",
      "low camera"
    ],
    "stylePrompt": "Cinematic ocean at dusk: a lone red navigation buoy rocking on heavy dark waves, camera almost at water level, pink-violet sky, then the last low sun laying a glittering path on the water, realistic swell, no people.",
    "exampleSubject": "chiếc thuyền thúng lắc lư ngoài khơi lúc chiều tối"
  },
  {
    "id": "vt-forest-season",
    "ngayThem": "2026-12-25",
    "tag": "@forest-season",
    "nameVi": "Khu rừng chuyển sang mùa đông",
    "nameEn": "Forest Turning to Winter",
    "category": "video",
    "subCategory": "Điện ảnh & kể chuyện",
    "sourceRepo": "dogukanerguner/vithree",
    "sourceUrl": "https://github.com/dogukanerguner/vithree/blob/222c6196ce57b919eebee8366e5e0aa4e0c597b0/src/compositions/first-snow.js",
    "previewUrl": "/demos/vt-forest-season.webp",
    "demoVideoUrl": "/demos/vt-forest-season.mp4",
    "fileTai": {
      "anh": "/demos/vt-forest-season.jpg"
    },
    "demoMaUrl": "https://raw.githubusercontent.com/dogukanerguner/vithree/222c6196ce57b919eebee8366e5e0aa4e0c597b0/src/compositions/first-snow.js",
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Cùng một khu rừng sương mù: lá vàng rụng, tuyết phủ dần đám dương xỉ rồi trắng cả mặt đất, máy quay trôi chậm.",
    "tuKhoaVi": [
      "rừng",
      "chuyển mùa",
      "tuyết",
      "sương mù",
      "thời gian"
    ],
    "bestFor": [
      "Kể chuyện thời gian trôi",
      "Phim thiên nhiên",
      "Lời chúc cuối năm"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "season change",
      "forest",
      "time passing"
    ],
    "stylePrompt": "One continuous slow camera drift through a misty forest while the season changes: golden leaves fall, snow gathers on ferns and branches until the ground is white, soft diffused light, photoreal detail, quiet mood.",
    "exampleSubject": "ruộng lúa chuyển từ mùa gieo sang mùa gặt"
  },
  {
    "id": "na-round-flame",
    "ngayThem": "2026-12-25",
    "tag": "@round-flame",
    "nameVi": "Ngọn lửa trong môi trường không trọng lực",
    "nameEn": "Zero-Gravity Flame",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "NASA Image and Video Library",
    "sourceUrl": "https://images.nasa.gov/details/SoFIE-GEL",
    "previewUrl": "/demos/na-round-flame.webp",
    "demoVideoUrl": "/demos/na-round-flame.mp4",
    "fileTai": {
      "anh": "/demos/na-round-flame.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Lửa không nhọn lên mà phồng thành chiếc bát xanh tím viền trắng quanh vật cháy, nền đen tuyệt đối, đổi dáng rất chậm.",
    "tuKhoaVi": [
      "ngọn lửa",
      "không trọng lực",
      "khoa học",
      "xanh tím",
      "siêu thực"
    ],
    "bestFor": [
      "Mở đầu khoa học",
      "Ảnh nền bí ẩn",
      "Bếp, nước hoa"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "microgravity flame",
      "combustion",
      "black background"
    ],
    "stylePrompt": "Flame in zero gravity: instead of rising to a point it swells into a smooth glowing bowl, deep blue-violet with a pale white rim, wrapped around a dark sphere, pure black background, macro, very slow breathing movement.",
    "exampleSubject": "ngọn nến cháy tròn trong khoang tàu"
  },
  {
    "id": "na-schlieren-flow",
    "ngayThem": "2026-12-25",
    "tag": "@schlieren-flow",
    "nameVi": "Camera nhìn thấy dòng chảy vô hình",
    "nameEn": "Schlieren Flow Imaging",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "NASA Image and Video Library",
    "sourceUrl": "https://images.nasa.gov/details/Schlieren%20Imaging%20of%20Fluid%20Mixture%20for%20Developmental%20Testing%20_High%20Speed%20CC2023",
    "previewUrl": "/demos/na-schlieren-flow.webp",
    "demoVideoUrl": "/demos/na-schlieren-flow.mp4",
    "fileTai": {
      "anh": "/demos/na-schlieren-flow.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Qua ô kính tròn đen trắng, chất lỏng đổ vào nước cuộn thành khối bọt và vân li ti mà mắt thường không thấy.",
    "tuKhoaVi": [
      "dòng chảy",
      "đen trắng",
      "ô kính tròn",
      "thí nghiệm",
      "vô hình"
    ],
    "bestFor": [
      "Giải thích khoa học",
      "Chứng minh hòa tan",
      "Hình nền trừu tượng"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Claude Code"
    ],
    "aspectRatio": "4:3",
    "keywords": [
      "schlieren",
      "high-speed camera",
      "fluid mixing"
    ],
    "stylePrompt": "Black-and-white schlieren high-speed footage seen through a round glass port: one liquid pours into another and rolls into boiling turbulent texture, density differences show as fine light and dark wrinkles, laboratory look, slow motion.",
    "exampleSubject": "sữa đổ vào cà phê nhìn bằng camera thí nghiệm"
  },
  {
    "id": "na-sun-closeup",
    "ngayThem": "2026-12-25",
    "tag": "@sun-closeup",
    "nameVi": "Cận cảnh bề mặt Mặt Trời",
    "nameEn": "Close-Up of the Sun",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "NASA Image and Video Library",
    "sourceUrl": "https://images.nasa.gov/details/GSFC_20160426_SDO_m12224_SolarFlare_4K",
    "previewUrl": "/demos/na-sun-closeup.webp",
    "demoVideoUrl": "/demos/na-sun-closeup.mp4",
    "fileTai": {
      "anh": "/demos/na-sun-closeup.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Mép Mặt Trời choán khung, bề mặt đỏ tím sôi như tơ lửa, một vùng cháy trắng lóe lên cạnh rìa tối của vũ trụ.",
    "tuKhoaVi": [
      "Mặt Trời",
      "vũ trụ",
      "lửa",
      "cận cảnh",
      "năng lượng"
    ],
    "bestFor": [
      "Mở đầu khoa học",
      "Năng lượng, pin mặt trời",
      "Nhạc hoành tráng"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "solar flare",
      "plasma",
      "space telescope"
    ],
    "stylePrompt": "Extreme close-up of the Sun's edge as seen by a space telescope: churning magenta-orange plasma threads, bright white-violet flare erupting near the limb, thin loops arching into black space, slow majestic motion.",
    "exampleSubject": "quả cầu lửa trong lò gốm nhìn như Mặt Trời"
  }
];
