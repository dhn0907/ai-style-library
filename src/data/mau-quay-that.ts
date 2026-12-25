import type { StyleItem } from './styles.ts';

/**
 * 18 mẫu Video AI `wm-*` cắt từ clip quay thật và phim 3D trên Wikimedia Commons.
 * Mỗi clip có tác giả và giấy phép riêng (CC0, CC BY, CC BY-SA): giữ dòng ghi công ở STYLE.md và public/demos/wikimedia/NGUON.md.
 * Mẫu ở đây khai đủ tiếng Việt và từ khóa nên không cần thêm dòng trong tieng-viet.ts.
 */
export const MAU_QUAY_THAT: StyleItem[] = [
  {
    "id": "wm-water-splash",
    "ngayThem": "2026-12-25",
    "tag": "@water-splash",
    "nameVi": "Nước bắn quay siêu chậm",
    "nameEn": "Super Slow-Motion Water Splash",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "Wikimedia Commons · Christoph Pantel",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Slowmotion_water_drop.webm",
    "previewUrl": "/demos/wm-water-splash.webp",
    "demoVideoUrl": "/demos/wm-water-splash.mp4",
    "fileTai": {
      "anh": "/demos/wm-water-splash.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Giọt nước rơi vào ly đầy, cột nước vọt lên rồi văng thành hạt trong như pha lê, quay siêu chậm trên nền trắng tinh.",
    "tuKhoaVi": [
      "siêu chậm",
      "giọt nước",
      "bắn nước",
      "ly nước",
      "trong suốt",
      "tươi mát",
      "đồ uống",
      "nền trắng"
    ],
    "bestFor": [
      "Đồ uống, nước khoáng",
      "Mỹ phẩm cấp ẩm",
      "Mở đầu quảng cáo sản phẩm"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "slow motion",
      "water splash",
      "high speed camera",
      "white background"
    ],
    "stylePrompt": "Real high-speed camera footage at about 1000 frames per second. A single drop falls into a glass filled to the brim; the surface dips, a tall thin column of water shoots up, the rim overflows and hundreds of clear beads fly outward and hang in the air. Pure white seamless background with strong backlight, so the water reads as deep blue-black outlines and bright highlights. Locked camera at rim height, very sharp, no text, movement almost frozen.",
    "exampleSubject": "Lát chanh rơi vào ly nước lạnh"
  },
  {
    "id": "wm-frozen-bubble",
    "ngayThem": "2026-12-25",
    "tag": "@frozen-bubble",
    "nameVi": "Siêu cận bong bóng đóng băng",
    "nameEn": "Freezing Bubble Macro",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "Wikimedia Commons · Lorie Shaull",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:A_freezing_soap_bubble_in_McGregor,_Minnesota.webm",
    "previewUrl": "/demos/wm-frozen-bubble.webp",
    "demoVideoUrl": "/demos/wm-frozen-bubble.mp4",
    "fileTai": {
      "anh": "/demos/wm-frozen-bubble.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Bong bóng xà phòng trên tuyết đóng băng dần, từng đốm tinh thể lớn lên rồi phủ kín mặt cầu trong nắng thấp.",
    "tuKhoaVi": [
      "siêu cận",
      "bong bóng",
      "đóng băng",
      "mùa đông",
      "nắng sớm",
      "xóa phông",
      "tinh thể",
      "yên tĩnh"
    ],
    "bestFor": [
      "Mùa đông, sản phẩm làm mát",
      "Khoảnh khắc thiên nhiên",
      "Video thư giãn"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "macro",
      "frozen bubble",
      "ice crystals",
      "bokeh",
      "winter"
    ],
    "stylePrompt": "Real macro footage outdoors on a cold winter morning. One soap bubble rests on icy snow and freezes in front of the camera: feather-shaped crystals appear, drift and join until the whole sphere is a frosted globe. Low golden backlight makes the edge glow. Extremely shallow depth of field; forest and snow behind are soft blue and brown blur. Tripod-steady, one uninterrupted shot, natural colours, tiny details razor-sharp, no text.",
    "exampleSubject": "Sương đóng băng trên cành cây"
  },
  {
    "id": "wm-night-camera",
    "ngayThem": "2026-12-25",
    "tag": "@night-camera",
    "nameVi": "Camera hồng ngoại ban đêm",
    "nameEn": "Night Infrared Trail Camera",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "Wikimedia Commons · Cabin Branch Wildlife",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Coyote_Scent_Marking,_Feb._2022.webm",
    "previewUrl": "/demos/wm-night-camera.webp",
    "demoVideoUrl": "/demos/wm-night-camera.mp4",
    "fileTai": {
      "anh": "/demos/wm-night-camera.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Khu rừng đen trắng xám nhìn qua camera đặt lén ban đêm, chó hoang lặng lẽ đi ngang như bóng trắng.",
    "tuKhoaVi": [
      "ban đêm",
      "hồng ngoại",
      "camera ẩn",
      "rừng",
      "thú hoang",
      "bí ẩn",
      "đen trắng",
      "theo dõi"
    ],
    "bestFor": [
      "Chuyện bí ẩn, rùng rợn",
      "Bắt gặp bất ngờ",
      "Quảng cáo camera an ninh"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "night vision",
      "infrared",
      "trail camera",
      "wildlife",
      "black and white"
    ],
    "stylePrompt": "Footage from a fixed infrared trail camera at night. Monochrome grey picture, slightly soft and noisy. The infrared lamp lights the nearest trunks and ground brightly and falls off into black behind. The frame is completely still and slightly too wide, mounted at knee height; an animal or figure walks through from one side, its eyes flaring white when it looks at the lens. No music, no camera movement, the feeling of watching something that does not know it is filmed.",
    "exampleSubject": "Kẻ lấy trộm thức ăn mèo lúc 2 giờ sáng"
  },
  {
    "id": "wm-city-hyperlapse",
    "ngayThem": "2026-12-25",
    "tag": "@city-hyperlapse",
    "nameVi": "Tua nhanh vừa đi vừa quay trong phố đêm",
    "nameEn": "City Night Hyperlapse",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "Wikimedia Commons · Mathieu Stanić",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Paris_-_4K_Hyperlapse_-_YouTube.webm",
    "previewUrl": "/demos/wm-city-hyperlapse.webp",
    "demoVideoUrl": "/demos/wm-city-hyperlapse.mp4",
    "fileTai": {
      "anh": "/demos/wm-city-hyperlapse.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Máy quay lướt quanh đài phun nước và vòng đu quay rực đèn, cảnh nhảy nhanh theo nhịp, trời đêm xanh thẫm.",
    "tuKhoaVi": [
      "tua nhanh",
      "phố đêm",
      "du lịch",
      "vệt sáng",
      "nhịp nhanh",
      "đèn thành phố",
      "di chuyển",
      "hyperlapse"
    ],
    "bestFor": [
      "Du lịch, giới thiệu thành phố",
      "Mở đầu video sự kiện",
      "Một ngày trôi qua"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "hyperlapse",
      "night city",
      "light trails",
      "travel"
    ],
    "stylePrompt": "A real night hyperlapse through a big city. The camera itself travels smoothly forward or around a landmark while time runs many times faster: car lights become white and red streaks, people flicker past, clouds race, a lit Ferris wheel spins. Wide-angle lens, the landmark locked in the centre of the frame, crisp stars on street lamps, wet reflections, deep blue sky against golden lights. Slight stop-and-go pulse of still photographs, quick cuts between places on the beat.",
    "exampleSubject": "Sài Gòn từ hoàng hôn tới nửa đêm"
  },
  {
    "id": "wm-drone-overhead",
    "ngayThem": "2026-12-25",
    "tag": "@drone-overhead",
    "nameVi": "Nhìn thẳng từ trên cao xuống",
    "nameEn": "Straight-Down Drone Shot",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "Wikimedia Commons · Sillerkiil",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Drone_video_of_Kakerdi_lake_and_Kakerdaja_bog_in_Estonia,_september_2021.webm",
    "previewUrl": "/demos/wm-drone-overhead.webp",
    "demoVideoUrl": "/demos/wm-drone-overhead.mp4",
    "fileTai": {
      "anh": "/demos/wm-drone-overhead.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Máy bay không người lái nhìn thẳng xuống vùng đầm lầy, hồ nhỏ và rêu đỏ thành hoa văn như tranh trừu tượng.",
    "tuKhoaVi": [
      "trên cao",
      "flycam",
      "đầm lầy",
      "hoa văn",
      "thiên nhiên",
      "trừu tượng",
      "bao la",
      "nhìn xuống"
    ],
    "bestFor": [
      "Bất động sản, nông trại, du lịch",
      "Chuyển cảnh mở rộng",
      "Nền cho lời dẫn"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "drone",
      "top-down",
      "aerial",
      "landscape pattern"
    ],
    "stylePrompt": "Real drone footage with the camera pointing exactly straight down. The land becomes a flat abstract pattern: dark blue pools, rust-red moss, green dots of trees, pale paths, with no horizon and no sky. The drone glides slowly sideways at constant height and never tilts, so the pattern simply slides through the frame. Soft overcast light, natural autumn colours, fine detail everywhere, perfectly smooth motion, no people, no text.",
    "exampleSubject": "Cánh đồng muối nhìn từ trên trời"
  },
  {
    "id": "wm-star-timelapse",
    "ngayThem": "2026-12-25",
    "tag": "@star-timelapse",
    "nameVi": "Dải Ngân Hà trôi qua đêm",
    "nameEn": "Milky Way Time-Lapse",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "Wikimedia Commons · Astrobond",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:A_timelapse_of_the_Milky_Way%27s_movement_against_the_backdrop_of_the_Assy-Turgen_Observatory_at_an_altitude_of_2,750_m._Kazakhstan.webm",
    "previewUrl": "/demos/wm-star-timelapse.webp",
    "demoVideoUrl": "/demos/wm-star-timelapse.mp4",
    "fileTai": {
      "anh": "/demos/wm-star-timelapse.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Máy đặt yên một chỗ, cả đêm rút lại còn vài giây: dải Ngân Hà trôi ngang bầu trời sau đài thiên văn.",
    "tuKhoaVi": [
      "tua nhanh",
      "ngân hà",
      "bầu trời sao",
      "đêm",
      "thiên văn",
      "yên tĩnh",
      "vũ trụ",
      "thời gian"
    ],
    "bestFor": [
      "Kể chuyện vũ trụ, thời gian",
      "Du lịch, cắm trại",
      "Đoạn mở đầu sâu lắng"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Claude Code"
    ],
    "aspectRatio": "3:2",
    "keywords": [
      "milky way",
      "time-lapse",
      "night sky",
      "observatory"
    ],
    "stylePrompt": "A real astrophotography time-lapse from a fixed tripod. A whole night passes in a few seconds: the Milky Way with its dusty core drifts diagonally across the sky, stars wheel together, thin clouds slide by, a car headlight briefly glows on the ground. A dark man-made silhouette, a dome, tent or tree, anchors one side of the frame. Wide lens, natural blue-green airglow near the horizon, gentle grain, slight flicker between frames, foreground completely still.",
    "exampleSubject": "Một đêm cắm trại trên núi"
  },
  {
    "id": "wm-infinite-zoom",
    "ngayThem": "2026-12-25",
    "tag": "@infinite-zoom",
    "nameVi": "Phóng to mãi tới mức kính hiển vi",
    "nameEn": "Infinite Microscope Zoom",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "Wikimedia Commons · Brandon Antonio Segura Torres và Priscilla Vieto Bonilla",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Aumento_infinito_a_ojo_de_mosca_com%C3%BAn.webm",
    "previewUrl": "/demos/wm-infinite-zoom.webp",
    "demoVideoUrl": "/demos/wm-infinite-zoom.mp4",
    "fileTai": {
      "anh": "/demos/wm-infinite-zoom.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Mắt ruồi dưới kính hiển vi phóng to không ngừng: hàng trăm ô tròn, rồi một ô, rồi nếp gấp li ti trên ô đó.",
    "tuKhoaVi": [
      "phóng to",
      "kính hiển vi",
      "siêu nhỏ",
      "côn trùng",
      "khoa học",
      "đen trắng",
      "tò mò",
      "chi tiết"
    ],
    "bestFor": [
      "Khoa học, sự thật thú vị",
      "Soi chất liệu sản phẩm",
      "Câu hỏi \"nhìn gần sẽ thấy gì\""
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "infinite zoom",
      "electron microscope",
      "insect eye",
      "scale"
    ],
    "stylePrompt": "One continuous zoom that never cuts, in the look of a scanning electron microscope: pure greyscale, crisp raised texture, soft bright edges, no colour. It starts on a whole small object, dives in until a pattern of round cells fills the frame, keeps going onto a single cell, then into the fine wrinkled ridges on its surface. Each level is sharp as it arrives. Constant zoom speed, the target always centred. Optional tiny scale bar in the corner.",
    "exampleSubject": "Sợi vải áo bạn đang mặc nhìn gần tới đâu"
  },
  {
    "id": "wm-uv-camera",
    "ngayThem": "2026-12-25",
    "tag": "@uv-camera",
    "nameVi": "Camera tia cực tím soi kem chống nắng",
    "nameEn": "Ultraviolet Camera Side by Side",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "Wikimedia Commons · Ewoud fotografie",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:(Full-spectrum-_Ultraviolet)_-_Applying_sunscreen_-_Kolari_Vision_UV_bandpass.webm",
    "previewUrl": "/demos/wm-uv-camera.webp",
    "demoVideoUrl": "/demos/wm-uv-camera.mp4",
    "fileTai": {
      "anh": "/demos/wm-uv-camera.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Hai khung cạnh nhau: bên thường, bên camera tia cực tím; chỗ bôi kem chống nắng hiện đen sẫm trên mặt.",
    "tuKhoaVi": [
      "tia cực tím",
      "kem chống nắng",
      "so sánh",
      "mỹ phẩm",
      "da",
      "thí nghiệm",
      "hai khung",
      "chứng minh"
    ],
    "bestFor": [
      "Mỹ phẩm chống nắng",
      "Trước và sau, thử nghiệm thật",
      "Kiến thức chăm sóc da"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Claude Code"
    ],
    "aspectRatio": "3:2",
    "keywords": [
      "ultraviolet camera",
      "sunscreen test",
      "split screen",
      "comparison"
    ],
    "stylePrompt": "A real side-by-side test. The same person filmed at the same moment by two cameras: on the right normal colour, on the left an ultraviolet camera with a cold monochrome picture. Skin looks slightly mottled in ultraviolet, and wherever sunscreen is spread the skin turns almost black, while the normal view shows no difference. Both halves stay perfectly in sync, plain outdoor daylight, waist-up framing, still camera, no effects. The proof is in the picture itself.",
    "exampleSubject": "Kem chống nắng thoa đủ chưa"
  },
  {
    "id": "wm-blacklight-glow",
    "ngayThem": "2026-12-25",
    "tag": "@blacklight-glow",
    "nameVi": "Phát sáng dưới đèn cực tím",
    "nameEn": "Blacklight Fluorescence",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "Wikimedia Commons · Alan Couch",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Scorpions_under_UV_Light.webm",
    "previewUrl": "/demos/wm-blacklight-glow.webp",
    "demoVideoUrl": "/demos/wm-blacklight-glow.mp4",
    "fileTai": {
      "anh": "/demos/wm-blacklight-glow.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Con bọ cạp sáng xanh ngọc rực lên giữa nền cát tím thẫm khi chiếu đèn cực tím trong đêm.",
    "tuKhoaVi": [
      "phát quang",
      "đèn tím",
      "bọ cạp",
      "đêm",
      "xanh ngọc",
      "kỳ lạ",
      "thiên nhiên",
      "huỳnh quang"
    ],
    "bestFor": [
      "Sự thật thú vị về động vật",
      "Tiệc đêm, sản phẩm dạ quang",
      "Kiểm tra tiền, vết bẩn bằng đèn tím"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "blacklight",
      "fluorescence",
      "uv light",
      "scorpion",
      "glow"
    ],
    "stylePrompt": "Real night footage lit only by an ultraviolet torch. Everything ordinary sinks into deep violet and dark blue, while the subject fluoresces bright turquoise green as if lit from inside, every edge and joint visible. Ground texture is barely readable. Close handheld camera following the subject at its own height, slight noise, no other light source, strong contrast between the glowing body and the purple dark. Slow, slightly uneasy mood.",
    "exampleSubject": "Những vật trong bếp biết phát sáng"
  },
  {
    "id": "wm-datamosh",
    "ngayThem": "2026-12-25",
    "tag": "@datamosh",
    "nameVi": "Hình vỡ khối tan vào nhau",
    "nameEn": "Datamosh Glitch",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "Wikimedia Commons · Lee Brenton",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:My_first_datamosh.webm",
    "previewUrl": "/demos/wm-datamosh.webp",
    "demoVideoUrl": "/demos/wm-datamosh.mp4",
    "fileTai": {
      "anh": "/demos/wm-datamosh.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Khuôn mặt và cảnh nền vỡ thành mảng màu lem nhem, cảnh này chảy tràn sang cảnh kia như video bị hỏng.",
    "tuKhoaVi": [
      "lỗi hình",
      "vỡ khối",
      "tan chảy",
      "nhiễu",
      "nghệ thuật số",
      "nổi loạn",
      "âm nhạc",
      "chuyển cảnh"
    ],
    "bestFor": [
      "Video ca nhạc, thời trang",
      "Chuyển cảnh gây sốc",
      "Nói về ký ức, hỗn loạn"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "datamosh",
      "glitch",
      "compression artifacts",
      "pixel smear"
    ],
    "stylePrompt": "Datamosh look: real footage whose compression is deliberately broken. Moving parts drag blocks of old pixels behind them, so a face smears into the sky, colours of the previous shot stay and are pushed around by the motion of the next one. Chunky square artefacts, torn edges, oversaturated reds, blues and oranges like thick paint. No clean cuts: each scene melts into the following one. In quiet moments the image almost recovers, then collapses again.",
    "exampleSubject": "Ký ức bị lỗi của một chiếc máy quay cũ"
  },
  {
    "id": "wm-fractal-flight",
    "ngayThem": "2026-12-25",
    "tag": "@fractal-flight",
    "nameVi": "Bay trong thế giới fractal 3D",
    "nameEn": "3D Fractal Flight",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "Wikimedia Commons · PantheraLeo1359531",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Visit_of_the_Mandelbulb_(4K_UHD;_50FPS).webm",
    "previewUrl": "/demos/wm-fractal-flight.webp",
    "demoVideoUrl": "/demos/wm-fractal-flight.mp4",
    "fileTai": {
      "anh": "/demos/wm-fractal-flight.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Khối hình lặp vô tận như súp lơ và san hô nhiều màu, máy quay lướt sát, càng lại gần càng hiện thêm chi tiết.",
    "tuKhoaVi": [
      "fractal",
      "vô tận",
      "hoa văn",
      "toán học",
      "ảo giác",
      "nhiều màu",
      "bay",
      "trừu tượng"
    ],
    "bestFor": [
      "Nhạc điện tử, hình nền sân khấu",
      "Giải thích vô hạn, toán học",
      "Video thôi miên"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "fractal",
      "mandelbulb",
      "3d",
      "infinite detail",
      "abstract"
    ],
    "stylePrompt": "Flight along the surface of a 3D mathematical fractal of the Mandelbulb kind. Bulbous towers, spirals and canyons repeat themselves at every size, like coral or cauliflower that never ends. Fine ribbed surface coloured in shifting bands of teal, magenta, yellow and olive against black. The camera glides slowly and close, turning around forms; the nearer it gets, the more new detail unfolds. Hard side light with deep crevices, perfect symmetry in places, no living things, no text.",
    "exampleSubject": "Bên trong một bông súp lơ vô tận"
  },
  {
    "id": "wm-sand-art",
    "ngayThem": "2026-12-25",
    "tag": "@sand-art",
    "nameVi": "Kể chuyện bằng tranh cát",
    "nameEn": "Sand Animation on Light Table",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "Wikimedia Commons · Телеканал КРТ",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:%D0%9A%D0%BE%D0%B7%D0%B0_%E2%80%93_%D0%A3%D0%BA%D1%80%D0%B0%D0%B8%D0%BD%D1%81%D0%BA%D0%B0%D1%8F_%D1%81%D0%BA%D0%B0%D0%B7%D0%BA%D0%B0_%D0%A1%D0%BA%D0%B0%D0%B7%D0%BA%D0%B8_%D0%BD%D0%B0_%D0%BF%D0%B5%D1%81%D0%BA%D0%B5_-2.webm",
    "previewUrl": "/demos/wm-sand-art.webp",
    "demoVideoUrl": "/demos/wm-sand-art.mp4",
    "fileTai": {
      "anh": "/demos/wm-sand-art.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Bàn tay rải và vuốt cát trên bàn kính sáng đèn, hình con thú và rừng cây hiện ra rồi biến thành cảnh khác.",
    "tuKhoaVi": [
      "tranh cát",
      "bàn tay",
      "kể chuyện",
      "cổ tích",
      "thủ công",
      "xúc động",
      "trẻ em",
      "biến hình"
    ],
    "bestFor": [
      "Chuyện cổ tích, chuyện gia đình",
      "Lễ kỷ niệm, tri ân",
      "Video cảm động"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "sand animation",
      "light table",
      "hands",
      "fairy tale"
    ],
    "stylePrompt": "Live sand animation filmed from directly above a glowing light table. Fine dark sand is thrown, pushed and scraped by real hands and fingertips; where sand is thin the light shines through white, pale green and warm yellow. Flowing lines and soft grainy shading form an animal, trees, the sun. The picture is never finished: a few strokes turn one scene into the next. Hands and their shadows cross the frame. No cuts, gentle rhythm of storytelling.",
    "exampleSubject": "Chuyện mẹ kể bên bếp lửa"
  },
  {
    "id": "wm-food-stopmotion",
    "ngayThem": "2026-12-25",
    "tag": "@food-stopmotion",
    "nameVi": "Nấu ăn ghép từng khung ảnh",
    "nameEn": "Food Product Stop-Motion",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "Wikimedia Commons · Ricky Lorenzo",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Applegate,_Primal_Kitchen,_Spindrift,_Chomp_Social_Product_AD_(Stop_Motion_Animation).webm",
    "previewUrl": "/demos/wm-food-stopmotion.webp",
    "demoVideoUrl": "/demos/wm-food-stopmotion.mp4",
    "fileTai": {
      "anh": "/demos/wm-food-stopmotion.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Nhìn từ trên xuống bàn bếp sáng, chảo, hũ gia vị, bàn tay rưới mật lên phô mai hiện ra từng nấc giật vui mắt.",
    "tuKhoaVi": [
      "từng khung",
      "món ăn",
      "nhìn từ trên",
      "bếp",
      "giật nấc",
      "quảng cáo",
      "công thức",
      "vui mắt"
    ],
    "bestFor": [
      "Quảng cáo thực phẩm, gia vị",
      "Hướng dẫn nấu nhanh",
      "Bài đăng bán hàng mạng xã hội"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Claude Code"
    ],
    "aspectRatio": "3:2",
    "keywords": [
      "stop motion",
      "top-down",
      "food ad",
      "recipe",
      "product"
    ],
    "stylePrompt": "Real stop-motion food advert made of still photographs, seen from straight above on a pale stone surface. Pan, jars and ingredients appear and shift in small jumps; now and then a hand drops in to drizzle or sprinkle and is gone in the next frame. Bright soft daylight from one side, clean styling, plenty of empty surface, fresh natural colours. About twelve pictures a second so the jerky rhythm is part of the charm. Ends on the finished dish with the pack beside it.",
    "exampleSubject": "Hộp gia vị tự rắc vào nồi"
  },
  {
    "id": "wm-3d-slapstick",
    "ngayThem": "2026-12-25",
    "tag": "@3d-slapstick",
    "nameVi": "Hoạt hình 3D hài thú ngố",
    "nameEn": "3D Animal Slapstick",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "Wikimedia Commons · Blender Foundation",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Caminandes_3_-_Llamigos_-_Blender_Animated_Short.webm",
    "previewUrl": "/demos/wm-3d-slapstick.webp",
    "demoVideoUrl": "/demos/wm-3d-slapstick.mp4",
    "fileTai": {
      "anh": "/demos/wm-3d-slapstick.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chú lạc đà mắt lồi trượt chân trên mặt băng giữa thảo nguyên tuyết sáng trưng, động tác phóng đại rất hài.",
    "tuKhoaVi": [
      "hoạt hình 3D",
      "hài",
      "thú vật",
      "lạc đà",
      "tuyết",
      "ngố",
      "phóng đại",
      "không lời"
    ],
    "bestFor": [
      "Video hài không lời",
      "Nhân vật đại diện thương hiệu",
      "Tình huống đời thường cường điệu"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "3d cartoon",
      "slapstick",
      "llama",
      "snow",
      "exaggerated animation"
    ],
    "stylePrompt": "High-quality 3D cartoon comedy with no dialogue. A lanky woolly animal with huge bulging eyes, thick eyelids and rubbery limbs slips and scrambles on ice. Cartoon physics: stretch, squash, frozen pause before the fall, long reaction shots straight to camera. Bright clean high-altitude daylight, turquoise sky, white snow, distant mountains, simple uncluttered staging with the character large in frame. Orange-brown fur stands out against the pale background.",
    "exampleSubject": "Chú mèo cố lấy hộp cá trên nóc tủ"
  },
  {
    "id": "wm-3d-real-fur",
    "ngayThem": "2026-12-25",
    "tag": "@3d-real-fur",
    "nameVi": "3D tả thực lông thú hoàng hôn",
    "nameEn": "Photoreal 3D Animal Film",
    "category": "video",
    "subCategory": "Điện ảnh & kể chuyện",
    "sourceRepo": "Wikimedia Commons · Blender Foundation",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Cosmos_Laundromat_-_First_Cycle_-_Official_Blender_Foundation_release.webm",
    "previewUrl": "/demos/wm-3d-real-fur.webp",
    "demoVideoUrl": "/demos/wm-3d-real-fur.mp4",
    "fileTai": {
      "anh": "/demos/wm-3d-real-fur.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chú cừu lông xoăn rối như thật đứng giữa đồng cỏ xanh, nắng chiều chiếu xiên làm rõ từng lọn lông.",
    "tuKhoaVi": [
      "3D tả thực",
      "lông thú",
      "cừu",
      "hoàng hôn",
      "đồng cỏ",
      "buồn",
      "điện ảnh",
      "chi tiết"
    ],
    "bestFor": [
      "Phim ngắn triết lý, tâm trạng",
      "Sản phẩm len, nông trại",
      "Nhân vật thú như thật"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "photoreal cg",
      "fur",
      "sheep",
      "golden hour",
      "cinematic"
    ],
    "stylePrompt": "Photoreal computer-animated film. An animal with thousands of separately visible tangled curly hairs, wet nose and tired, human-like eyes stands on a windswept green hill. Low sun breaks through heavy storm clouds and rims every hair with gold, grass blades move in the wind. Real-lens feel: shallow depth of field, slight flare, muted earthy colours. Only the expression is stylised, everything else could be a documentary. Slow close shots, melancholic, dry humour, no text.",
    "exampleSubject": "Con chó già đợi chủ ở sân ga"
  },
  {
    "id": "wm-live-action-robot",
    "ngayThem": "2026-12-25",
    "tag": "@live-action-robot",
    "nameVi": "Người thật đeo tay robot kỹ xảo",
    "nameEn": "Live Action with Robotic VFX",
    "category": "video",
    "subCategory": "Điện ảnh & kể chuyện",
    "sourceRepo": "Wikimedia Commons · Blender Foundation",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tears_of_Steel_1080p.webm",
    "previewUrl": "/demos/wm-live-action-robot.webp",
    "demoVideoUrl": "/demos/wm-live-action-robot.mp4",
    "fileTai": {
      "anh": "/demos/wm-live-action-robot.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chàng trai thật giơ cánh tay robot dựng bằng máy tính, đèn xưởng vàng chiếu lên da và máy cùng một kiểu.",
    "tuKhoaVi": [
      "robot",
      "kỹ xảo",
      "khoa học viễn tưởng",
      "phim thật",
      "máy móc",
      "tương lai",
      "bụi khói",
      "điện ảnh"
    ],
    "bestFor": [
      "Phim ngắn viễn tưởng",
      "Giới thiệu máy móc, công nghệ",
      "Mở đầu kịch tính"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "vfx",
      "robot",
      "live action",
      "sci-fi",
      "compositing"
    ],
    "stylePrompt": "Live-action science-fiction film where a real actor and computer-generated machinery share the shot. A young man in a pale work suit lifts his arm, and the hand is a robot: scratched off-white panels, black joints, small turning parts, lit by exactly the same workshop lamps as his face. Dust, haze, lens grain and focus fall equally on both. Dark cluttered hall behind, light shifting from cold blue to warm amber, close slow camera, small precise mechanical twitches, a quiet serious look. No text.",
    "exampleSubject": "Con robot giao hàng cuối cùng của thành phố"
  },
  {
    "id": "wm-underwater-cave",
    "ngayThem": "2026-12-25",
    "tag": "@underwater-cave",
    "nameVi": "Hang động dưới nước ngập nắng",
    "nameEn": "Underwater Cave Light",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "Wikimedia Commons · ZDF/Terra X",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Blue_Holes_auf_den_Bahamas_(CC_BY_4.0).webm",
    "previewUrl": "/demos/wm-underwater-cave.webp",
    "demoVideoUrl": "/demos/wm-underwater-cave.mp4",
    "fileTai": {
      "anh": "/demos/wm-underwater-cave.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Máy quay trôi trong hang ngập nước tối đen, chùm nắng xanh ngọc xòe từ miệng hang xuống tận đáy đá.",
    "tuKhoaVi": [
      "dưới nước",
      "lặn biển",
      "hang động",
      "chùm nắng",
      "xanh ngọc",
      "khám phá",
      "hùng vĩ",
      "thám hiểm"
    ],
    "bestFor": [
      "Du lịch, thám hiểm",
      "Phim tài liệu thiên nhiên",
      "Mở đầu bí ẩn"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "underwater",
      "cave diving",
      "light beams",
      "documentary"
    ],
    "stylePrompt": "Real underwater documentary footage inside a flooded cave. Almost everything is black rock; from an opening above, broad shafts of turquoise sunlight fan down through crystal-clear water. Jagged rock hangs in silhouette at the edges and the light ripples over the sandy floor. Fine particles drift through the beams. The camera floats weightlessly forward, no shake, no sudden moves. Colours limited to black, teal and pale aqua. Vast, silent, slightly dangerous.",
    "exampleSubject": "Bên dưới mặt hồ yên tĩnh nhất Việt Nam"
  },
  {
    "id": "wm-speedpaint",
    "ngayThem": "2026-12-25",
    "tag": "@speedpaint",
    "nameVi": "Tua nhanh quá trình vẽ tranh",
    "nameEn": "Digital Painting Speedpaint",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "Wikimedia Commons · SuZu_Art",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E8%83%8C%E6%99%AF_%E3%82%A4%E3%83%A9%E3%82%B9%E3%83%88%E3%83%A1%E3%82%A4%E3%82%AD%E3%83%B3%E3%82%B0_%E3%83%AF%E3%83%B3%E3%83%89%E3%83%AD%E3%80%90Photoshop%E3%80%91Illustration_Making.webm",
    "previewUrl": "/demos/wm-speedpaint.webp",
    "demoVideoUrl": "/demos/wm-speedpaint.mp4",
    "fileTai": {
      "anh": "/demos/wm-speedpaint.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Màn hình phần mềm vẽ, từ một vệt cọ xanh hiện dần thành thác nước giữa rừng rậm chỉ trong vài giây.",
    "tuKhoaVi": [
      "vẽ tranh",
      "tua nhanh",
      "quá trình",
      "phong cảnh",
      "kỹ thuật số",
      "cọ",
      "từ thô tới đẹp",
      "thư giãn"
    ],
    "bestFor": [
      "Khoe quá trình làm sản phẩm",
      "Họa sĩ, thiết kế",
      "Nền cho lời kể"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "speedpaint",
      "digital painting",
      "process",
      "time-lapse",
      "landscape"
    ],
    "stylePrompt": "Screen recording of a digital painting sped up many times. The canvas starts with a few rough blocks of colour; brush strokes flicker across it, shapes are corrected, layers of light, foliage and architecture build up until a detailed forest waterfall or any other landscape appears. The painting software frame with its tool strip and colour wheel stays visible around the edge, the view zooms and rotates in quick jumps. No hand in shot. Satisfying transformation from messy to finished, ending with a short hold on the full picture.",
    "exampleSubject": "Vẽ góc phố cũ trong 30 giây"
  }
];
