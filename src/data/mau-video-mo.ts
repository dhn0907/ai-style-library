import type { StyleItem } from './styles.ts';

/**
 * 27 mẫu Video AI `vd-*`: màn hình game, trailer phim, thí nghiệm thỏa mắt, thể thao, dáng mẫu.
 * Clip của microsoft/AVGen-Bench (MIT) và wquguru/shisei (Apache 2.0): giữ dòng ghi công ở STYLE.md và public/demos/video-mo/NGUON.md.
 */
export const MAU_VIDEO_MO: StyleItem[] = [
  {
    "id": "vd-game-nhip",
    "ngayThem": "2026-12-26",
    "tag": "@rhythm-game-note-highway",
    "nameVi": "Thanh nốt chạy theo nhạc như game nhịp điệu",
    "nameEn": "Rhythm Game Note Highway",
    "category": "video",
    "subCategory": "Thư giãn & giải trí",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/gameplays",
    "previewUrl": "/demos/vd-game-nhip.webp",
    "demoVideoUrl": "/demos/vd-game-nhip.mp4",
    "fileTai": {
      "anh": "/demos/vd-game-nhip.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Nốt nhạc và mũi tên nhiều màu lao xuống các làn sáng xanh, chạm vạch là tóe sáng, điểm số nhảy ở góc.",
    "tuKhoaVi": [
      "game",
      "nhạc",
      "nhịp điệu",
      "nốt nhạc",
      "neon",
      "bắt trend",
      "màn hình game"
    ],
    "bestFor": [
      "Video bắt theo nhạc",
      "Đếm ngược khuyến mãi",
      "Nội dung game, âm nhạc"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "rhythm game",
      "note highway",
      "music game",
      "neon"
    ],
    "stylePrompt": "Front-facing rhythm game screen, a glowing blue note highway running from a far vanishing point toward the viewer. Colourful arrows and music notes stream down the lanes and burst into white-blue light exactly on the beat when they reach the hit line. Neon V-shaped panels on both sides, a score counter in the upper corner. Locked camera, high contrast, steady electronic track with crisp hit clicks.",
    "exampleSubject": "Biểu tượng món ăn trong menu chạy xuống theo nhạc"
  },
  {
    "id": "vd-buong-lai",
    "ngayThem": "2026-12-26",
    "tag": "@cockpit-point-of-view",
    "nameVi": "Ngồi trong buồng lái nhìn ra",
    "nameEn": "Cockpit Point of View",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/gameplays",
    "previewUrl": "/demos/vd-buong-lai.webp",
    "demoVideoUrl": "/demos/vd-buong-lai.mp4",
    "fileTai": {
      "anh": "/demos/vd-buong-lai.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Góc rộng từ ghế phi công máy bay nhỏ: tay cầm lái, đồng hồ kín bảng, đường băng trôi tới trong nắng chiều.",
    "tuKhoaVi": [
      "buồng lái",
      "máy bay",
      "góc nhìn thứ nhất",
      "lái xe",
      "du lịch",
      "trải nghiệm"
    ],
    "bestFor": [
      "Du lịch, trải nghiệm",
      "Xe, đồ chơi mô hình lái",
      "Mở đầu một hành trình"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "cockpit pov",
      "pilot view",
      "wide angle",
      "first person"
    ],
    "stylePrompt": "Wide-angle first-person view from the pilot seat of a small propeller plane. Hands rest on the controls at the bottom of frame, a full panel of round instruments below the windshield, the runway sliding toward the camera in warm late-afternoon light. Slight cabin vibration, real engine rumble rising, no cuts, no text.",
    "exampleSubject": "Tài xế nhìn từ ghế lái ra con đường đèo Hà Giang"
  },
  {
    "id": "vd-mat-nguoi-lam",
    "ngayThem": "2026-12-26",
    "tag": "@first-person-hands-view",
    "nameVi": "Nhìn bằng mắt người đang làm",
    "nameEn": "First-Person Hands View",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/gameplays",
    "previewUrl": "/demos/vd-mat-nguoi-lam.webp",
    "demoVideoUrl": "/demos/vd-mat-nguoi-lam.mp4",
    "fileTai": {
      "anh": "/demos/vd-mat-nguoi-lam.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Máy như gắn trên đầu người câu cá: thấy hai tay áo xanh đang quay cần, mặt hồ phẳng, trời xanh, mũi thuyền bên dưới.",
    "tuKhoaVi": [
      "góc nhìn thứ nhất",
      "pov",
      "hai tay",
      "dùng thử",
      "câu cá",
      "dã ngoại",
      "bán hàng",
      "hướng dẫn"
    ],
    "bestFor": [
      "Dùng thử sản phẩm bằng hai tay",
      "Đồ câu cá, dã ngoại, làm vườn",
      "Hướng dẫn từng bước"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "pov",
      "first person",
      "hands in frame",
      "action camera"
    ],
    "stylePrompt": "First-person view as if from a camera strapped to the head. Both hands and sleeves are visible at the bottom of frame using the product, the real environment stretching out ahead in bright daylight. Natural head sway, slightly wide lens, hands move with purpose and stay in frame, real ambient sound only, one continuous take, no text.",
    "exampleSubject": "Hai tay lắp lều dã ngoại bên hồ"
  },
  {
    "id": "vd-game-nhap-vai",
    "ngayThem": "2026-12-26",
    "tag": "@rpg-tavern-dialogue",
    "nameVi": "Hội thoại trong game nhập vai",
    "nameEn": "RPG Tavern Dialogue",
    "category": "video",
    "subCategory": "Thư giãn & giải trí",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/gameplays",
    "previewUrl": "/demos/vd-game-nhap-vai.webp",
    "demoVideoUrl": "/demos/vd-game-nhap-vai.mp4",
    "fileTai": {
      "anh": "/demos/vd-game-nhap-vai.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Chiến binh đi vào quán rượu gỗ ánh nến, chủ quán ngồi đối diện, bảng lựa chọn hiện bên phải như game thật.",
    "tuKhoaVi": [
      "game",
      "nhập vai",
      "hội thoại",
      "quán rượu",
      "trung cổ",
      "lựa chọn",
      "kể chuyện"
    ],
    "bestFor": [
      "Hỏi đáp với khách kiểu vui",
      "Giới thiệu menu, gói dịch vụ",
      "Nội dung game"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "rpg",
      "dialogue menu",
      "tavern",
      "game cinematic"
    ],
    "stylePrompt": "Third-person fantasy role-playing game cutscene rendered in a modern game engine. An armoured hero walks into a warm candlelit wooden tavern and stops at a table; cut to the innkeeper sitting face to face with the camera, talking and gesturing, while a dark translucent dialogue menu with short choices appears on the right side. Warm amber light, detailed wood and cloth textures, lute and quiet chatter.",
    "exampleSubject": "Chủ quán cà phê hỏi khách chọn món nào"
  },
  {
    "id": "vd-game-trum-cuoi",
    "ngayThem": "2026-12-26",
    "tag": "@boss-fight-intro",
    "nameVi": "Màn ra mắt trùm cuối",
    "nameEn": "Boss Fight Intro",
    "category": "video",
    "subCategory": "Thư giãn & giải trí",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/gameplays",
    "previewUrl": "/demos/vd-game-trum-cuoi.webp",
    "demoVideoUrl": "/demos/vd-game-trum-cuoi.mp4",
    "clipDayDu": "/demos/vd-game-trum-cuoi-day-du.mp4",
    "fileTai": {
      "anh": "/demos/vd-game-trum-cuoi.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Chiến binh nhỏ xíu đứng góc trái, gã khổng lồ giáp đen bước ra từ làn khói giữa sảnh đá xám lạnh.",
    "tuKhoaVi": [
      "game",
      "trùm cuối",
      "khổng lồ",
      "hoành tráng",
      "tối",
      "khói",
      "ra mắt"
    ],
    "bestFor": [
      "Ra mắt sản phẩm kiểu hoành tráng",
      "Nói về một vấn đề lớn",
      "Nội dung game"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "boss fight",
      "dark fantasy",
      "soulslike",
      "dramatic reveal"
    ],
    "stylePrompt": "Dark fantasy game boss introduction. A small armoured hero stands in the lower left with their back to the camera, facing a huge cold stone hall. Pale fog glows in the far doorway, then a towering figure in black armour steps out and fills the frame. Desaturated grey-blue light, a few distant torches, floating dust, low choir and heavy footsteps, slow push-in.",
    "exampleSubject": "Chiếc máy lọc không khí khổng lồ bước ra khỏi làn khói"
  },
  {
    "id": "vd-game-dan-tran",
    "ngayThem": "2026-12-26",
    "tag": "@strategy-game-base-view",
    "nameVi": "Bản đồ dàn trận nhìn từ trên cao",
    "nameEn": "Strategy Game Base View",
    "category": "video",
    "subCategory": "Thư giãn & giải trí",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/gameplays",
    "previewUrl": "/demos/vd-game-dan-tran.webp",
    "demoVideoUrl": "/demos/vd-game-dan-tran.mp4",
    "fileTai": {
      "anh": "/demos/vd-game-dan-tran.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Căn cứ nhỏ xíu nhìn chéo từ trên xuống, đường sá chằng chịt, báo động đỏ hiện ở góc rồi các đốm nổ lóe lên.",
    "tuKhoaVi": [
      "game",
      "chiến thuật",
      "bản đồ",
      "nhìn từ trên",
      "báo động",
      "mô hình nhỏ",
      "logistics"
    ],
    "bestFor": [
      "Giải thích quy trình, vận chuyển",
      "So sánh chiến lược",
      "Nội dung game"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "strategy game",
      "top-down map",
      "base building",
      "rts"
    ],
    "stylePrompt": "Top-down angled strategy game view of a compact base at night, tiny buildings, roads and vehicles inside a walled ring, dark land around it. A red alert banner slides in at the top right, small orange flashes appear on the map, units start moving along the roads. Fixed high camera, readable miniature detail, game interface along the bottom edge, siren and quick interface clicks.",
    "exampleSubject": "Mạng lưới kho hàng và xe giao hàng của shop"
  },
  {
    "id": "vd-den-pin",
    "ngayThem": "2026-12-26",
    "tag": "@flashlight-in-the-dark",
    "nameVi": "Đèn pin soi trong bóng tối",
    "nameEn": "Flashlight in the Dark",
    "category": "video",
    "subCategory": "Điện ảnh & kể chuyện",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/gameplays",
    "previewUrl": "/demos/vd-den-pin.webp",
    "demoVideoUrl": "/demos/vd-den-pin.mp4",
    "fileTai": {
      "anh": "/demos/vd-den-pin.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Màn hình đen kịt, chỉ một vòng sáng đèn pin lướt trên cánh cửa cũ, bàn tay đưa ra đẩy cửa.",
    "tuKhoaVi": [
      "đèn pin",
      "bóng tối",
      "hồi hộp",
      "kinh dị",
      "bí ẩn",
      "cánh cửa",
      "gây tò mò"
    ],
    "bestFor": [
      "Mở đầu gây tò mò",
      "Kể chuyện bí ẩn",
      "Hé lộ sản phẩm mới"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "flashlight",
      "horror pov",
      "dark corridor",
      "suspense"
    ],
    "stylePrompt": "First-person walk through a pitch-black corridor lit only by a single round flashlight beam. The beam slides across an old wooden door, a hand reaches into the light and slowly pushes it open. Everything outside the circle stays black, dust in the beam, handheld sway, low electrical hum and a long hinge creak, no text.",
    "exampleSubject": "Đèn pin soi thấy hộp quà bí mật trên gác xép"
  },
  {
    "id": "vd-game-the-bai",
    "ngayThem": "2026-12-26",
    "tag": "@digital-card-battle",
    "nameVi": "Rút thẻ bài trên bàn đấu phát sáng",
    "nameEn": "Digital Card Battle",
    "category": "video",
    "subCategory": "Thư giãn & giải trí",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/gameplays",
    "previewUrl": "/demos/vd-game-the-bai.webp",
    "demoVideoUrl": "/demos/vd-game-the-bai.mp4",
    "fileTai": {
      "anh": "/demos/vd-game-the-bai.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Bàn tay thả lá bài xuống mặt bàn kẻ ô xanh phát sáng giữa vũ trụ, lá bài bùng lửa và tung tia sáng.",
    "tuKhoaVi": [
      "game",
      "thẻ bài",
      "bàn đấu",
      "phát sáng",
      "neon",
      "vũ trụ",
      "ưu đãi"
    ],
    "bestFor": [
      "Tung ưu đãi như ra bài",
      "Giới thiệu từng tính năng",
      "Nội dung game"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "card game",
      "deckbuilder",
      "glowing grid",
      "battle board"
    ],
    "stylePrompt": "Digital card game seen from the player seat. A hand holds a card over a glowing blue grid table that stretches into deep space, then plays it; the card slams onto the board, erupts in orange fire and sparks and light bursts outward. Symmetrical perspective, dark blue with red accents, crisp whoosh and impact sounds.",
    "exampleSubject": "Mỗi lá bài là một ưu đãi trong ngày hội mua sắm"
  },
  {
    "id": "vd-lau-dai-carton",
    "ngayThem": "2026-12-26",
    "tag": "@cardboard-kingdom",
    "nameVi": "Thế giới dựng bằng bìa carton",
    "nameEn": "Cardboard Kingdom",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/movie_trailer",
    "previewUrl": "/demos/vd-lau-dai-carton.webp",
    "demoVideoUrl": "/demos/vd-lau-dai-carton.mp4",
    "clipDayDu": "/demos/vd-lau-dai-carton-day-du.mp4",
    "fileTai": {
      "anh": "/demos/vd-lau-dai-carton.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Lâu đài bìa carton trong phòng ngủ sáng đèn dây ấm, rồi tên phim màu vàng hiện lên trên cổng.",
    "tuKhoaVi": [
      "bìa carton",
      "thủ công",
      "trẻ em",
      "lâu đài",
      "tuổi thơ",
      "gia đình",
      "tự làm",
      "đèn dây"
    ],
    "bestFor": [
      "Đồ chơi, đồ dùng trẻ em",
      "Thương hiệu gia đình",
      "Kể chuyện ấm áp"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "cardboard",
      "handmade set",
      "childhood",
      "fairy lights"
    ],
    "stylePrompt": "Playful live-action scene in a cosy bedroom where everything important is hand-built from brown cardboard and tape. A big cardboard castle with cut-out doors and paper flags fills the room; fairy lights switch on around its gate and the space turns warm and magical, then a chunky yellow title pops onto it letter by letter. Visible tape, folds and marker lines, soft warm light, cheerful music.",
    "exampleSubject": "Cửa hàng tí hon bằng bìa carton bán bánh mì"
  },
  {
    "id": "vd-trinh-tham-tuyet",
    "ngayThem": "2026-12-26",
    "tag": "@cold-winter-mystery",
    "nameVi": "Trinh thám giữa rừng tuyết",
    "nameEn": "Cold Winter Mystery",
    "category": "video",
    "subCategory": "Điện ảnh & kể chuyện",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/movie_trailer",
    "previewUrl": "/demos/vd-trinh-tham-tuyet.webp",
    "demoVideoUrl": "/demos/vd-trinh-tham-tuyet.mp4",
    "clipDayDu": "/demos/vd-trinh-tham-tuyet-day-du.mp4",
    "fileTai": {
      "anh": "/demos/vd-trinh-tham-tuyet.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Người đàn ông áo đen đi một mình trên đường rừng phủ tuyết, cả khung ngả xanh lạnh, rồi cận bàn tay cầm bộ đàm.",
    "tuKhoaVi": [
      "trinh thám",
      "tuyết",
      "lạnh",
      "bí ẩn",
      "rừng",
      "phim",
      "xanh lạnh"
    ],
    "bestFor": [
      "Kể chuyện bí ẩn",
      "Áo ấm, đồ mùa đông",
      "Mở đầu phim ngắn"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "winter noir",
      "snow road",
      "mystery",
      "cold blue grade"
    ],
    "stylePrompt": "Cold mystery film. A lone figure in a dark coat walks toward the camera down the centre of a snowy forest road, bare black trees closing in on both sides. Cut to an extreme close-up of a gloved hand holding a crackling radio. Desaturated steel-blue grade, falling snow, long lens, wind and crunching boots, slow and quiet.",
    "exampleSubject": "Người phụ nữ khoác áo phao đi giữa sương Sa Pa"
  },
  {
    "id": "vd-sach-co",
    "ngayThem": "2026-12-26",
    "tag": "@candlelit-old-map",
    "nameVi": "Sách cổ và la bàn dưới ánh nến",
    "nameEn": "Candlelit Old Map",
    "category": "video",
    "subCategory": "Điện ảnh & kể chuyện",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/movie_trailer",
    "previewUrl": "/demos/vd-sach-co.webp",
    "demoVideoUrl": "/demos/vd-sach-co.mp4",
    "clipDayDu": "/demos/vd-sach-co-day-du.mp4",
    "fileTai": {
      "anh": "/demos/vd-sach-co.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Cuốn sách bản đồ cũ lật trang giữa hàng nến, rồi cận chiếc la bàn đồng có kim xoay trong ánh vàng nâu.",
    "tuKhoaVi": [
      "sách cổ",
      "la bàn",
      "ánh nến",
      "phiêu lưu",
      "bản đồ",
      "cổ xưa",
      "kể chuyện"
    ],
    "bestFor": [
      "Mở đầu chuyện lịch sử",
      "Trà, rượu, đồ thủ công",
      "Thương hiệu lâu đời"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "old book",
      "compass",
      "candlelight",
      "adventure"
    ],
    "stylePrompt": "Adventure film opening in a candlelit library. Close-up of an old leather book of hand-drawn maps as a page turns by itself, then an engraved brass compass on a dark wooden desk, its needle swinging and settling. Deep amber and brown light, shallow depth of field, drifting dust, soft page flutter and low strings.",
    "exampleSubject": "Cuốn sổ công thức gia truyền bên ấm trà"
  },
  {
    "id": "vd-phim-gia-tai-lieu",
    "ngayThem": "2026-12-26",
    "tag": "@behind-the-scenes-mockumentary",
    "nameVi": "Phim giả tài liệu hậu trường",
    "nameEn": "Behind-the-Scenes Mockumentary",
    "category": "video",
    "subCategory": "Điện ảnh & kể chuyện",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/movie_trailer",
    "previewUrl": "/demos/vd-phim-gia-tai-lieu.webp",
    "demoVideoUrl": "/demos/vd-phim-gia-tai-lieu.mp4",
    "clipDayDu": "/demos/vd-phim-gia-tai-lieu-day-du.mp4",
    "fileTai": {
      "anh": "/demos/vd-phim-gia-tai-lieu.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Bảng gõ mở cảnh, đoàn phim đứng lóng ngóng, rồi người đàn ông mặc vest ngồi trước phông kem trả lời phỏng vấn.",
    "tuKhoaVi": [
      "hậu trường",
      "hài",
      "phỏng vấn",
      "đoàn phim",
      "giả tài liệu",
      "nói thẳng máy",
      "doanh nghiệp"
    ],
    "bestFor": [
      "Giới thiệu đội ngũ",
      "Quảng cáo hài",
      "Hậu trường làm sản phẩm"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "mockumentary",
      "behind the scenes",
      "deadpan interview",
      "clapperboard"
    ],
    "stylePrompt": "Deadpan mockumentary. Shot 1: a crew member snaps a clapperboard in front of the lens. Shot 2: the team stands around the set awkwardly, unsure what to do, a boom mic dipping into frame. Shot 3: a man looks straight into the camera with a blank expression as if being interviewed. Handheld documentary camera, small crash zooms, plain practical light, dry humour, awkward pauses.",
    "exampleSubject": "Cả xưởng mộc lúng túng khi quay quảng cáo đầu tiên"
  },
  {
    "id": "vd-chien-hao",
    "ngayThem": "2026-12-26",
    "tag": "@muddy-war-film",
    "nameVi": "Phim chiến tranh lấm bùn",
    "nameEn": "Muddy War Film",
    "category": "video",
    "subCategory": "Điện ảnh & kể chuyện",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/movie_trailer",
    "previewUrl": "/demos/vd-chien-hao.webp",
    "demoVideoUrl": "/demos/vd-chien-hao.mp4",
    "fileTai": {
      "anh": "/demos/vd-chien-hao.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Đôi ủng chạy qua bãi bùn giăng dây thép gai, trời xám lạnh, rồi đôi tay lấm lem mở lá thư nhàu.",
    "tuKhoaVi": [
      "chiến tranh",
      "lịch sử",
      "bùn",
      "lá thư",
      "xúc động",
      "xám lạnh",
      "phim"
    ],
    "bestFor": [
      "Kể chuyện lịch sử",
      "Video tri ân",
      "Phim ngắn xúc động"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "war film",
      "trench",
      "mud",
      "letter from home"
    ],
    "stylePrompt": "Grounded war drama. Low tracking shot of worn boots running through deep mud past tangled barbed wire under a flat grey dawn sky; cut to dirty hands slowly unfolding a creased letter. Almost no colour, wet textures, handheld urgency then stillness, distant rumble and close breathing, no gore, no text.",
    "exampleSubject": "Người lính trẻ mở lá thư mẹ gửi"
  },
  {
    "id": "vd-trailer-cat-nhanh",
    "ngayThem": "2026-12-26",
    "tag": "@fast-cut-movie-trailer",
    "nameVi": "Trailer cắt nhanh, chốt bằng tên phim",
    "nameEn": "Fast-Cut Movie Trailer",
    "category": "video",
    "subCategory": "Điện ảnh & kể chuyện",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/movie_trailer",
    "previewUrl": "/demos/vd-trailer-cat-nhanh.webp",
    "demoVideoUrl": "/demos/vd-trailer-cat-nhanh.mp4",
    "clipDayDu": "/demos/vd-trailer-cat-nhanh-day-du.mp4",
    "fileTai": {
      "anh": "/demos/vd-trailer-cat-nhanh.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Bốn cảnh võ đài cắt nối liên tục, từ quấn băng tay tới cú đấm, rồi tên phim ánh thép hiện trên nền đen.",
    "tuKhoaVi": [
      "trailer",
      "cắt nhanh",
      "giới thiệu phim",
      "tên phim",
      "thể thao",
      "kịch tính",
      "ra mắt"
    ],
    "bestFor": [
      "Hé lộ sản phẩm sắp bán",
      "Giới thiệu khóa học, sự kiện",
      "Mở đầu kênh"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "movie trailer",
      "fast cuts",
      "title card",
      "teaser"
    ],
    "stylePrompt": "Movie teaser built from four very short shots on one theme: a wide establishing shot, a tense close-up of hands preparing, a slow-motion peak moment, a quiet reaction shot, then a hard cut to black with a bold brushed-metal title in the centre. Cool desaturated grade with one warm accent, each cut lands on a drum hit, the title lands on the final boom.",
    "exampleSubject": "Trailer cho chiếc nồi chiên sắp mở bán"
  },
  {
    "id": "vd-chat-long-gai",
    "ngayThem": "2026-12-26",
    "tag": "@ferrofluid-spikes",
    "nameVi": "Chất lỏng đen mọc gai",
    "nameEn": "Ferrofluid Spikes",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/chemical_reaction",
    "previewUrl": "/demos/vd-chat-long-gai.webp",
    "demoVideoUrl": "/demos/vd-chat-long-gai.mp4",
    "fileTai": {
      "anh": "/demos/vd-chat-long-gai.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Đĩa chất lỏng đen bóng như gương, nam châm lướt dưới đáy là cả mặt dựng lên thành rừng gai nhọn.",
    "tuKhoaVi": [
      "chất lỏng từ tính",
      "gai",
      "đen bóng",
      "nam châm",
      "thí nghiệm",
      "thỏa mắt",
      "công nghệ"
    ],
    "bestFor": [
      "Đồ công nghệ, nam giới",
      "Mở đầu gây chú ý",
      "Nền cho logo, tên sản phẩm"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "ferrofluid",
      "magnet",
      "black liquid",
      "satisfying macro"
    ],
    "stylePrompt": "Macro shot of a shallow glass dish of glossy black ferrofluid, perfectly still like a mirror. A magnet slides underneath and the surface rises into a dense crown of sharp liquid spikes that ripple and re-form. Dark slate background, narrow studio reflections on the black liquid, slow camera drift, near silence with a faint scrape.",
    "exampleSubject": "Gai chất lỏng dựng lên quanh lọ nước hoa đen"
  },
  {
    "id": "vd-hoa-van-cat",
    "ngayThem": "2026-12-26",
    "tag": "@sand-vibration-patterns",
    "nameVi": "Cát tự xếp thành hoa văn",
    "nameEn": "Sand Vibration Patterns",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/physical_experiment",
    "previewUrl": "/demos/vd-hoa-van-cat.webp",
    "demoVideoUrl": "/demos/vd-hoa-van-cat.mp4",
    "fileTai": {
      "anh": "/demos/vd-hoa-van-cat.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Lớp cát trắng mịn trên tấm kim loại đen rung lên rồi tự dồn thành những đường hoa văn đối xứng.",
    "tuKhoaVi": [
      "cát",
      "hoa văn",
      "âm thanh",
      "rung",
      "đối xứng",
      "thí nghiệm",
      "thỏa mắt"
    ],
    "bestFor": [
      "Loa, tai nghe, nhạc",
      "Hoa văn thương hiệu",
      "Video kiến thức"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "chladni",
      "vibration pattern",
      "sand",
      "cymatics"
    ],
    "stylePrompt": "A square black metal plate dusted evenly with fine white sand, seen from a slight angle on a black background. As a rising tone plays, the plate vibrates and the sand jumps and gathers into thin, sharp, perfectly symmetrical line patterns that keep getting more complex. Locked camera, clean studio light, only the pure tone and a dry sand hiss.",
    "exampleSubject": "Cát tự xếp thành logo của hãng loa"
  },
  {
    "id": "vd-ket-tinh",
    "ngayThem": "2026-12-26",
    "tag": "@instant-crystal-tower",
    "nameVi": "Rót tới đâu đông thành tháp tới đó",
    "nameEn": "Instant Crystal Tower",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/chemical_reaction",
    "previewUrl": "/demos/vd-ket-tinh.webp",
    "demoVideoUrl": "/demos/vd-ket-tinh.mp4",
    "fileTai": {
      "anh": "/demos/vd-ket-tinh.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Dòng nước trong rót xuống đĩa là đông ngay thành tháp tinh thể trắng, cao dần lên tới miệng cốc.",
    "tuKhoaVi": [
      "tinh thể",
      "đông đá",
      "rót nước",
      "băng",
      "thí nghiệm",
      "thỏa mắt",
      "lạnh"
    ],
    "bestFor": [
      "Đồ uống lạnh, kem",
      "Mở đầu gây tò mò",
      "Video kiến thức"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "hot ice",
      "instant crystal",
      "pouring",
      "frozen tower"
    ],
    "stylePrompt": "Close-up tabletop shot against a dark background. A hand pours a clear liquid in a thin steady stream into a small glass dish; the moment it lands it freezes into white crystals that stack into a growing spiky tower climbing toward the pour. Side light catching every facet, locked camera, quiet trickle and faint crackle.",
    "exampleSubject": "Nước rót xuống đông thành hình ly kem"
  },
  {
    "id": "vd-cat-ky-nuoc",
    "ngayThem": "2026-12-26",
    "tag": "@magic-sand-underwater",
    "nameVi": "Cát màu đổ vào nước vẫn khô",
    "nameEn": "Magic Sand Underwater",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/chemical_reaction",
    "previewUrl": "/demos/vd-cat-ky-nuoc.webp",
    "demoVideoUrl": "/demos/vd-cat-ky-nuoc.mp4",
    "clipDayDu": "/demos/vd-cat-ky-nuoc-day-du.mp4",
    "fileTai": {
      "anh": "/demos/vd-cat-ky-nuoc.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Cát xanh biển đổ vào bể kính vón thành khối phồng dưới nước, thìa múc lên lại tơi khô.",
    "tuKhoaVi": [
      "cát",
      "xanh biển",
      "chống nước",
      "thí nghiệm",
      "bể kính",
      "thỏa mắt",
      "chứng minh"
    ],
    "bestFor": [
      "Hàng chống nước, chống bám",
      "Chứng minh công dụng",
      "Đồ chơi trẻ em"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "hydrophobic",
      "magic sand",
      "waterproof demo",
      "glass tank"
    ],
    "stylePrompt": "Clean product-demo shot of a clear glass tank of water on a white background. A hand pours bright coloured sand in; under water it clumps into soft silvery-edged lumps instead of dissolving, then a spoon lifts some out and it falls away completely dry. Bright even studio light, locked camera, one strong colour against white, splash and soft sand sounds.",
    "exampleSubject": "Vải chống thấm nhúng nước vớt lên vẫn khô"
  },
  {
    "id": "vd-bot-mau",
    "ngayThem": "2026-12-26",
    "tag": "@rainbow-foam-eruption",
    "nameVi": "Bọt màu phun trào khỏi ống",
    "nameEn": "Rainbow Foam Eruption",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/chemical_reaction",
    "previewUrl": "/demos/vd-bot-mau.webp",
    "demoVideoUrl": "/demos/vd-bot-mau.mp4",
    "clipDayDu": "/demos/vd-bot-mau-day-du.mp4",
    "fileTai": {
      "anh": "/demos/vd-bot-mau.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Ống chất lỏng bảy màu ngoài sân bỗng dâng bọt cao quá đầu người rồi đổ cong xuống bàn trong làn khói.",
    "tuKhoaVi": [
      "bọt",
      "phun trào",
      "bảy màu",
      "thí nghiệm",
      "ngoài trời",
      "bất ngờ",
      "vui"
    ],
    "bestFor": [
      "Đồ chơi, giáo dục",
      "Khoảnh khắc bùng nổ ưu đãi",
      "Video bắt mắt cho trẻ em"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "foam eruption",
      "elephant toothpaste",
      "science demo",
      "rainbow"
    ],
    "stylePrompt": "Outdoor science show. A tall clear cylinder filled with rainbow-layered liquid stands on a table while a presenter in goggles pours in the last ingredient; thick foam shoots up far above their head, bends over and pours onto the table in a fat rope, steam drifting around it. Locked wide shot, natural evening light, real surprise, loud hiss.",
    "exampleSubject": "Bọt trào ra khỏi chai nước rửa chén"
  },
  {
    "id": "vd-vong-mau-no",
    "ngayThem": "2026-12-26",
    "tag": "@blooming-color-rings",
    "nameVi": "Vòng màu nở lan trong đĩa",
    "nameEn": "Blooming Color Rings",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/chemical_reaction",
    "previewUrl": "/demos/vd-vong-mau-no.webp",
    "demoVideoUrl": "/demos/vd-vong-mau-no.mp4",
    "fileTai": {
      "anh": "/demos/vd-vong-mau-no.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Nhìn thẳng xuống đĩa thủy tinh: các chấm xanh nở như cánh hoa, lan vào nhau tới khi kín cả đĩa.",
    "tuKhoaVi": [
      "vòng màu",
      "hoa nở",
      "tua nhanh",
      "xanh đậm",
      "thí nghiệm",
      "thư giãn",
      "trừu tượng"
    ],
    "bestFor": [
      "Mỹ phẩm, mực, phẩm màu",
      "Nền chuyển cảnh",
      "Video thư giãn"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "reaction diffusion",
      "petri dish",
      "time-lapse",
      "blooming"
    ],
    "stylePrompt": "Straight top-down time-lapse of a round glass dish of pale liquid on white. Small dark-blue dots appear at the rim and bloom into concentric petal-like rings that spread, touch and merge until the whole dish is a deep blue flower. Soft even light, locked camera, slow hypnotic growth, quiet room tone.",
    "exampleSubject": "Giọt mực đỏ nở thành bông hoa mừng Tết"
  },
  {
    "id": "vd-moc-trong-coc",
    "ngayThem": "2026-12-26",
    "tag": "@garden-growing-in-a-glass",
    "nameVi": "Khu vườn mọc lên trong cốc",
    "nameEn": "Garden Growing in a Glass",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/chemical_reaction",
    "previewUrl": "/demos/vd-moc-trong-coc.webp",
    "demoVideoUrl": "/demos/vd-moc-trong-coc.mp4",
    "fileTai": {
      "anh": "/demos/vd-moc-trong-coc.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Vài hạt dưới đáy cốc nước mọc thành những sợi trắng, xanh, cam vươn lên như rong biển, quay tua nhanh.",
    "tuKhoaVi": [
      "tua nhanh",
      "mọc lên",
      "sinh trưởng",
      "cốc nước",
      "thí nghiệm",
      "rong biển"
    ],
    "bestFor": [
      "Thực phẩm chức năng, cây trồng",
      "Nói về sự lớn lên",
      "Video kiến thức"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "chemical garden",
      "time-lapse growth",
      "beaker",
      "tendrils"
    ],
    "stylePrompt": "Time-lapse of a clear glass beaker of water on a lab bench. A few small grains at the bottom sprout thin tendrils in white, teal and orange that climb, branch and sway upward like seaweed until they fill the glass. Locked close-up, soft window light, blurred bottles behind, gentle organic movement, no text.",
    "exampleSubject": "Hạt giống nảy mầm vươn lên trong cốc"
  },
  {
    "id": "vd-lo-lung",
    "ngayThem": "2026-12-26",
    "tag": "@object-levitating-in-a-lab",
    "nameVi": "Món đồ nhỏ tự lơ lửng",
    "nameEn": "Object Levitating in a Lab",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/physical_experiment",
    "previewUrl": "/demos/vd-lo-lung.webp",
    "demoVideoUrl": "/demos/vd-lo-lung.mp4",
    "fileTai": {
      "anh": "/demos/vd-lo-lung.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Tay đeo găng buông ra, miếng kim loại nhỏ tự lơ lửng trên mặt đĩa đen phủ sương trong phòng thí nghiệm sáng.",
    "tuKhoaVi": [
      "lơ lửng",
      "không trọng lực",
      "sương lạnh",
      "công nghệ",
      "phòng thí nghiệm",
      "bất ngờ"
    ],
    "bestFor": [
      "Đồ công nghệ, trang sức",
      "Hé lộ sản phẩm",
      "Nói về sự nhẹ, êm"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "levitation",
      "superconductor",
      "frost",
      "lab close-up"
    ],
    "stylePrompt": "Clean lab close-up. A gloved hand lowers a small shiny object over a frosted black disk and lets go; the object stays floating in mid-air, turning very slowly, while frost glitters on the disk below. Bright cool background blurred into soft shapes, shallow depth of field, locked camera, soft hiss, a sense of quiet wonder.",
    "exampleSubject": "Chiếc nhẫn lơ lửng trên mặt đĩa phủ sương"
  },
  {
    "id": "vd-dau-kiem",
    "ngayThem": "2026-12-26",
    "tag": "@symmetrical-duel",
    "nameVi": "Hai bên đối đầu cân xứng",
    "nameEn": "Symmetrical Duel",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/sports",
    "previewUrl": "/demos/vd-dau-kiem.webp",
    "demoVideoUrl": "/demos/vd-dau-kiem.mp4",
    "fileTai": {
      "anh": "/demos/vd-dau-kiem.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Hai kiếm thủ áo trắng đứng cân hai đầu sàn xanh đậm, máy đứng yên, rồi một người lao tới tung đòn.",
    "tuKhoaVi": [
      "đối đầu",
      "so sánh",
      "đối xứng",
      "kiếm",
      "thể thao",
      "xanh đậm",
      "thi đấu"
    ],
    "bestFor": [
      "So sánh hai sản phẩm",
      "Mở đầu cuộc thi, thử thách",
      "Thể thao"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "duel",
      "symmetrical wide shot",
      "fencing",
      "versus"
    ],
    "stylePrompt": "Perfectly symmetrical wide shot. Two opponents in white stand at opposite ends of a deep-blue floor against dark blue curtains, a row of overhead lights above. They hold still, inch forward, then one suddenly launches across the frame. Locked camera at waist height, high contrast white on blue, quiet hall, sharp footwork and one metallic clash.",
    "exampleSubject": "Hai chiếc máy hút bụi đấu nhau trên sàn nhà"
  },
  {
    "id": "vd-lao-xuong-nuoc",
    "ngayThem": "2026-12-26",
    "tag": "@cut-to-underwater",
    "nameVi": "Từ trên bờ cắt xuống dưới nước",
    "nameEn": "Cut to Underwater",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/sports",
    "previewUrl": "/demos/vd-lao-xuong-nuoc.webp",
    "demoVideoUrl": "/demos/vd-lao-xuong-nuoc.mp4",
    "fileTai": {
      "anh": "/demos/vd-lao-xuong-nuoc.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Đang ở bể nhảy yên ắng thì cắt hẳn xuống dưới nước: thân người lao thẳng xuống, kéo theo cột bọt trắng.",
    "tuKhoaVi": [
      "dưới nước",
      "bể bơi",
      "nhảy cầu",
      "bọt nước",
      "xanh dương",
      "thể thao",
      "mùa hè"
    ],
    "bestFor": [
      "Đồ bơi, đồ chống nước",
      "Nước uống, mùa hè",
      "Chuyển cảnh bất ngờ"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "underwater",
      "diving",
      "bubbles",
      "match cut"
    ],
    "stylePrompt": "Two-shot sequence. Shot 1: a quiet wide view of a blue diving pool, a tiny figure leaves the high platform. Shot 2: hard cut to deep underwater looking slightly up as the diver pierces the surface and drops straight down, trailing a tall column of white bubbles through clear blue water. Sound cuts from hall echo to muffled underwater rumble.",
    "exampleSubject": "Chai nước khoáng lao xuống hồ trong xanh"
  },
  {
    "id": "vd-mua-bun",
    "ngayThem": "2026-12-26",
    "tag": "@rain-and-mud-sports",
    "nameVi": "Thể thao dưới mưa bùn",
    "nameEn": "Rain and Mud Sports",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/sports",
    "previewUrl": "/demos/vd-mua-bun.webp",
    "demoVideoUrl": "/demos/vd-mua-bun.mp4",
    "fileTai": {
      "anh": "/demos/vd-mua-bun.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Hai đội húc vào nhau giữa sân ngập nước, mưa xối, áo sũng bùn, trời xám và máy quay ngang tầm người.",
    "tuKhoaVi": [
      "mưa",
      "bùn",
      "thể thao",
      "đồng đội",
      "gắng sức",
      "mạnh mẽ",
      "xám"
    ],
    "bestFor": [
      "Đồ thể thao, giày chống nước",
      "Nước tăng lực",
      "Video tinh thần đồng đội"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "rain",
      "mud",
      "rugby",
      "gritty sports"
    ],
    "stylePrompt": "Gritty sideline sports shot in torrential rain. Two packs of players lock shoulders and drive against each other on a flooded muddy pitch, water spraying off soaked jerseys, breath visible in the cold air. Flat grey daylight, muted colours, long lens at player height, rain drumming, boots squelching, shouted calls, no logos.",
    "exampleSubject": "Đội bóng xóm đá dưới mưa rào"
  },
  {
    "id": "vd-trong-khung-thanh",
    "ngayThem": "2026-12-26",
    "tag": "@camera-inside-the-goal",
    "nameVi": "Máy đặt trong khung thành",
    "nameEn": "Camera Inside the Goal",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/sports",
    "previewUrl": "/demos/vd-trong-khung-thanh.webp",
    "demoVideoUrl": "/demos/vd-trong-khung-thanh.mp4",
    "fileTai": {
      "anh": "/demos/vd-trong-khung-thanh.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Ống kính nằm sau lưng thủ môn, khung đỏ ôm trọn khung hình, cầu thủ áo xanh lao tới từ bên phải.",
    "tuKhoaVi": [
      "khung thành",
      "góc máy lạ",
      "thể thao",
      "băng",
      "thủ môn",
      "trong lòng vật"
    ],
    "bestFor": [
      "Thể thao",
      "Đặt máy trong tủ lạnh, hộp, giỏ hàng",
      "Mở đầu bằng góc lạ"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "inside the goal",
      "unusual angle",
      "framed shot",
      "sports"
    ],
    "stylePrompt": "Camera locked inside the goal, looking out past the goalkeeper. The red frame and white net border the whole picture, the goalkeeper crouches in the centre with their back to us, and an attacker rushes in from the right across bright ice. Wide lens, deep focus, arena lights above, skates carving, crowd swell, plain unbranded uniforms.",
    "exampleSubject": "Máy đặt trong tủ lạnh nhìn ra người mở cửa"
  },
  {
    "id": "vd-hinh-nom-nguoi",
    "ngayThem": "2026-12-26",
    "tag": "@mannequin-to-real-person",
    "nameVi": "Hình nộm trắng hóa người thật",
    "nameEn": "Mannequin to Real Person",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "wquguru/shisei",
    "sourceUrl": "https://github.com/wquguru/shisei/tree/4ad9e43c96dafbeec74b453a58b83e3708aa617d/web/demo",
    "previewUrl": "/demos/vd-hinh-nom-nguoi.webp",
    "demoVideoUrl": "/demos/vd-hinh-nom-nguoi.mp4",
    "fileTai": {
      "anh": "/demos/vd-hinh-nom-nguoi.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chia đôi màn hình: bên trái hình nộm trắng bước đi chống hông, bên phải cô gái tóc tết làm y hệt từng động tác.",
    "tuKhoaVi": [
      "dáng",
      "động tác",
      "hình nộm",
      "người mẫu",
      "chia đôi",
      "thời trang",
      "bán hàng",
      "thử đồ"
    ],
    "bestFor": [
      "Giữ nguyên động tác khi đổi người mẫu",
      "Khoe quần áo trên nhiều người",
      "Làm theo điệu nhảy mẫu"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "4:5",
    "keywords": [
      "pose reference",
      "motion transfer",
      "mannequin",
      "side by side"
    ],
    "stylePrompt": "Use the plain white mannequin clip as the motion reference. Create an adult model who copies every movement exactly: same steps, same arm positions, same timing, same framing and camera. The model wears the outfit from the product photo, natural skin and hair, soft diagonal studio light on a plain grey backdrop. Do not change the pose, the speed or the background.",
    "exampleSubject": "Người mẫu mặc bộ đồ của shop đi đúng dáng mẫu"
  }
];
