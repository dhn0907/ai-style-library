import type { StyleItem } from './styles.ts';

/**
 * 64 mẫu Ảnh AI `gp-*` từ wuyoscar/GPT-Image2-Skill (MIT, xem public/anh-mau/gpt/NGUON.md).
 * Ảnh to ở public/anh-mau/gpt, bìa nhẹ ở public/anh-nho. Đã khai đủ tiếng Việt nên không cần thêm dòng trong tieng-viet.ts.
 */
export const MAU_ANH_GPT: StyleItem[] = [
  {
    "id": "gp-bang-bieu-cam",
    "ngayThem": "2026-12-25",
    "tag": "@bang-bieu-cam",
    "nameVi": "Bảng Biểu Cảm Nhân Vật",
    "nameEn": "Anime Expression Sheet",
    "category": "image",
    "subCategory": "Hoạt hình & truyện tranh",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/anime-manga/anime-expression-grid.png",
    "previewUrl": "/anh-mau/gpt/gp-bang-bieu-cam.webp",
    "biaUrl": "/anh-nho/gp-bang-bieu-cam.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Một nhân vật anime tóc bạc lặp lại trong 16 ô nền trắng, mỗi ô một nét mặt, tên cảm xúc ghi ngay bên dưới.",
    "tuKhoaVi": [
      "biểu cảm",
      "nhân vật",
      "nhãn dán chat",
      "linh vật",
      "cảm xúc"
    ],
    "bestFor": [
      "Bộ nhãn dán chat",
      "Linh vật thương hiệu",
      "Giữ một nhân vật cho video nhiều cảnh"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "1:1",
    "keywords": [
      "expression sheet",
      "character consistency",
      "emotion grid"
    ],
    "stylePrompt": "Character expression sheet: 4x4 grid on clean white, the same character head-and-shoulders in every cell with one distinct emotion each, crisp anime cel shading, small emotion label under each cell. No watermark, no real brand logo.",
    "exampleSubject": "cô chủ tiệm bánh tóc búi, 16 nét mặt khi bán hàng"
  },
  {
    "id": "gp-truyen-sau-o",
    "ngayThem": "2026-12-25",
    "tag": "@truyen-sau-o",
    "nameVi": "Truyện Vui Sáu Ô",
    "nameEn": "Six-Panel Gag Comic",
    "category": "image",
    "subCategory": "Hoạt hình & truyện tranh",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/anime-manga/five-minute-fix-26.png",
    "previewUrl": "/anh-mau/gpt/gp-truyen-sau-o.webp",
    "biaUrl": "/anh-nho/gp-truyen-sau-o.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Truyện sáu ô viền mực dày, tông vàng nghệ với một ô xanh đêm, nhân vật áo vàng làm trò trong từng ô.",
    "tuKhoaVi": [
      "truyện tranh",
      "hài hước",
      "sáu ô",
      "kể chuyện",
      "văn phòng"
    ],
    "bestFor": [
      "Bài đăng hài",
      "Kể tình huống khách hàng",
      "Truyện nội bộ"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "2:3",
    "keywords": [
      "comic strip",
      "gag comic",
      "six panels"
    ],
    "stylePrompt": "Six-panel gag comic page: thick ink outlines, limited mustard-yellow palette with one night-blue panel, exaggerated poses, big title banner on top, short speech bubbles, clear setup-to-punchline order. No watermark, no real brand logo.",
    "exampleSubject": "chủ shop định trả lời một tin nhắn rồi thức tới sáng"
  },
  {
    "id": "gp-so-do-nhan-vat",
    "ngayThem": "2026-12-25",
    "tag": "@so-do-nhan-vat",
    "nameVi": "Sơ Đồ Quan Hệ Nhân Vật",
    "nameEn": "Character Relationship Chart",
    "category": "image",
    "subCategory": "Sơ đồ & đồ họa thông tin",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/anime-manga/manga-relationship.png",
    "previewUrl": "/anh-mau/gpt/gp-so-do-nhan-vat.webp",
    "biaUrl": "/anh-nho/gp-so-do-nhan-vat.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Chân dung mực đen trắng đặt trong khung, nối nhau bằng mũi tên ghi quan hệ, viền trang hoa văn cổ và cảnh phố xưa.",
    "tuKhoaVi": [
      "sơ đồ",
      "quan hệ",
      "nhân vật",
      "đen trắng",
      "tóm tắt truyện"
    ],
    "bestFor": [
      "Tóm tắt phim, sách",
      "Giới thiệu đội ngũ",
      "Giải thích cốt truyện"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "2:3",
    "keywords": [
      "relationship chart",
      "ink portraits",
      "ornate border"
    ],
    "stylePrompt": "Character relationship chart: black-and-white ink portraits in framed cards connected by labelled arrows, ornate vintage engraved border, old city skyline drawn at the edges, serif title on top. No watermark, no real brand logo.",
    "exampleSubject": "sơ đồ quan hệ gia đình ba đời làm nghề gốm"
  },
  {
    "id": "gp-be-tong-tho",
    "ngayThem": "2026-12-25",
    "tag": "@be-tong-tho",
    "nameVi": "Kiến Trúc Bê Tông Thô",
    "nameEn": "Brutalist Concrete Interior",
    "category": "image",
    "subCategory": "Ảnh chụp & điện ảnh",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/architecture-interior/brutalist-concrete-museum-atrium.png",
    "previewUrl": "/anh-mau/gpt/gp-be-tong-tho.webp",
    "biaUrl": "/anh-nho/gp-be-tong-tho.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Sảnh lớn toàn bê tông xám lộ vân ván khuôn, khối nghiêng khổng lồ, ánh trời rọi từ mái, người đi bộ bé xíu.",
    "tuKhoaVi": [
      "bê tông",
      "kiến trúc",
      "không gian",
      "tối giản",
      "xám"
    ],
    "bestFor": [
      "Bất động sản",
      "Bối cảnh sang, lạnh",
      "Giới thiệu công trình"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "brutalism",
      "raw concrete",
      "skylight",
      "architecture photography"
    ],
    "stylePrompt": "Brutalist architecture photograph: monumental raw board-formed concrete, sharp diagonal volumes, soft skylight from above, polished grey floor, tiny human figures for scale, cool neutral tones. No watermark, no real brand logo.",
    "exampleSubject": "phòng trưng bày đồ nội thất nằm trong nhà bê tông"
  },
  {
    "id": "gp-noi-that-nhat",
    "ngayThem": "2026-12-25",
    "tag": "@noi-that-nhat",
    "nameVi": "Nội Thất Nhật Tối Giản",
    "nameEn": "Japanese Minimalist Interior",
    "category": "image",
    "subCategory": "Ảnh chụp & điện ảnh",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/architecture-interior/japanese-minimalist-living-room-render.png",
    "previewUrl": "/anh-mau/gpt/gp-noi-that-nhat.webp",
    "biaUrl": "/anh-nho/gp-noi-that-nhat.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Phòng khách gỗ sáng màu, cửa kéo giấy, ghế thấp, cây bonsai một góc, ánh sáng chiều dịu và nhiều khoảng trống.",
    "tuKhoaVi": [
      "nội thất",
      "gỗ sáng",
      "tối giản",
      "phòng khách",
      "yên tĩnh"
    ],
    "bestFor": [
      "Cửa hàng nội thất",
      "Homestay",
      "Bài viết về nhà ở"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "3:2",
    "keywords": [
      "japandi",
      "interior render",
      "natural wood",
      "shoji"
    ],
    "stylePrompt": "Japanese minimalist interior: light oak wood, paper sliding doors, low linen seating, one bonsai accent, warm indirect ceiling light, soft daylight from a garden window, generous empty space, wide-angle interior photography. No watermark, no real brand logo.",
    "exampleSubject": "phòng ngủ nhỏ trong căn hộ chung cư"
  },
  {
    "id": "gp-my-pham-nang-som",
    "ngayThem": "2026-12-25",
    "tag": "@my-pham-nang-som",
    "nameVi": "Góc Mỹ Phẩm Nắng Sớm",
    "nameEn": "Morning Light Beauty Still Life",
    "category": "image",
    "subCategory": "Quảng cáo & sản phẩm",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/beauty-lifestyle/skincare-morning-routine-tray.png",
    "previewUrl": "/anh-mau/gpt/gp-my-pham-nang-som.webp",
    "biaUrl": "/anh-nho/gp-my-pham-nang-som.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Chai lọ trắng kem trên bệ đá cạnh cửa sổ, khăn gấp, hoa trắng, nắng sớm xiên nhẹ và bóng đổ mềm.",
    "tuKhoaVi": [
      "mỹ phẩm",
      "nắng sớm",
      "chăm da",
      "tĩnh vật",
      "kem dưỡng"
    ],
    "bestFor": [
      "Ảnh bán mỹ phẩm",
      "Bài đăng chăm da",
      "Quà tặng spa"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "2:3",
    "keywords": [
      "beauty still life",
      "soft morning light",
      "cream tones"
    ],
    "stylePrompt": "Beauty still life: cream-white bottles and jars on a stone windowsill, folded towel, single white flower, low morning sun raking across, soft long shadows, tone-on-tone ivory palette, shallow depth of field. No watermark, no real brand logo.",
    "exampleSubject": "lọ tinh chất rau má cạnh khăn bông trắng"
  },
  {
    "id": "gp-chin-goc-chup",
    "ngayThem": "2026-12-25",
    "tag": "@chin-goc-chup",
    "nameVi": "Một Sản Phẩm Chín Cách Chụp",
    "nameEn": "Nine-Shot Product Board",
    "category": "image",
    "subCategory": "Quảng cáo & sản phẩm",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/brand-systems-identity/berry-board.png",
    "previewUrl": "/anh-mau/gpt/gp-chin-goc-chup.webp",
    "biaUrl": "/anh-nho/gp-chin-goc-chup.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Cùng một lon nước chụp chín kiểu trong lưới 3×3: cận nhãn, trên đá, giữa đống quả, đứng một mình; chung hai màu.",
    "tuKhoaVi": [
      "sản phẩm",
      "lưới chín ô",
      "đồ uống",
      "quảng cáo",
      "bộ ảnh"
    ],
    "bestFor": [
      "Bộ ảnh bán hàng",
      "Trang giới thiệu sản phẩm",
      "Chọn góc trước khi quay"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "1:1",
    "keywords": [
      "product grid",
      "campaign board",
      "color blocking"
    ],
    "stylePrompt": "3x3 product campaign board: the same product shot nine ways (hero, macro label, top view, on ice, with ingredients, group shot, tiny in empty space), strict two-colour palette, hard studio light, crisp shadows. No watermark, no real brand logo.",
    "exampleSubject": "tuýp kem chống nắng chụp chín kiểu, hai màu vàng và trắng"
  },
  {
    "id": "gp-bang-thuong-hieu",
    "ngayThem": "2026-12-25",
    "tag": "@bang-thuong-hieu",
    "nameVi": "Bảng Nhận Diện Thương Hiệu",
    "nameEn": "Brand Identity Board",
    "category": "image",
    "subCategory": "Áp phích & in ấn",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/brand-systems-identity/brand-identity-moss-radio.png",
    "previewUrl": "/anh-mau/gpt/gp-bang-thuong-hieu.webp",
    "biaUrl": "/anh-nho/gp-bang-thuong-hieu.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Một trang xếp kín ô: logo, màu, kiểu chữ, danh thiếp, bao bì, túi vải và mũ, tất cả cùng tông rêu, kem, nâu.",
    "tuKhoaVi": [
      "thương hiệu",
      "logo",
      "bảng màu",
      "bộ nhận diện",
      "bao bì"
    ],
    "bestFor": [
      "Trình bày thương hiệu mới",
      "Đồng bộ hình ảnh cửa hàng",
      "Hồ sơ năng lực"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "1:1",
    "keywords": [
      "brand board",
      "identity system",
      "bento grid"
    ],
    "stylePrompt": "Brand identity board: dense tidy grid showing logo variations, colour swatches, type specimen, business cards, packaging, tote bag, cap and storefront, one consistent earthy palette, realistic mockups. No watermark, no real brand logo.",
    "exampleSubject": "bộ nhận diện cho tiệm trà nhỏ ở Đà Lạt"
  },
  {
    "id": "gp-ban-thiet-ke-nhan-vat",
    "ngayThem": "2026-12-25",
    "tag": "@ban-thiet-ke-nhan-vat",
    "nameVi": "Bản Thiết Kế Nhân Vật Ba Góc",
    "nameEn": "Character Turnaround Sheet",
    "category": "image",
    "subCategory": "Hoạt hình & truyện tranh",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/character-design/character-sheet.png",
    "previewUrl": "/anh-mau/gpt/gp-ban-thiet-ke-nhan-vat.webp",
    "biaUrl": "/anh-nho/gp-ban-thiet-ke-nhan-vat.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Nhân vật đứng trước, nghiêng, sau trên nền trắng, kèm sáu nét mặt, chi tiết phụ kiện, bảng màu và ghi chú nhỏ.",
    "tuKhoaVi": [
      "nhân vật",
      "ba góc nhìn",
      "thiết kế",
      "phụ kiện",
      "bảng màu"
    ],
    "bestFor": [
      "Giữ nhân vật giống nhau khi làm video AI",
      "Thiết kế linh vật",
      "Hồ sơ game"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "3:2",
    "keywords": [
      "turnaround",
      "model sheet",
      "character reference"
    ],
    "stylePrompt": "Character reference sheet on white: full-body front, side and back views at the same scale, row of facial expressions, close-ups of outfit details and props, colour palette swatches, thin technical labels. No watermark, no real brand logo.",
    "exampleSubject": "linh vật chú mèo giao hàng mặc áo mưa"
  },
  {
    "id": "gp-phac-thao-nhan-vat-co",
    "ngayThem": "2026-12-25",
    "tag": "@phac-thao-nhan-vat-co",
    "nameVi": "Trang Phác Thảo Nhân Vật Giấy Cũ",
    "nameEn": "Aged Parchment Concept Sketch",
    "category": "image",
    "subCategory": "Vẽ tay & hội họa",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/character-design/elven-archer-sheet.png",
    "previewUrl": "/anh-mau/gpt/gp-phac-thao-nhan-vat-co.webp",
    "biaUrl": "/anh-nho/gp-phac-thao-nhan-vat-co.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Giấy ngả nâu lem vết, nhân vật áo choàng vẽ bút chì ở giữa, quanh lề là phác thảo áo, cung tên, dáng đứng và chữ tay.",
    "tuKhoaVi": [
      "phác thảo",
      "bút chì",
      "giấy cũ",
      "giả tưởng",
      "ý tưởng"
    ],
    "bestFor": [
      "Ý tưởng nhân vật",
      "Hậu trường sáng tạo",
      "Truyện giả tưởng"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "2:3",
    "keywords": [
      "concept art sketch",
      "parchment",
      "graphite notes"
    ],
    "stylePrompt": "Fantasy concept sketch page: graphite and sepia on stained parchment, one detailed full figure in the centre, margins filled with small studies of clothing, props and poses, handwritten notes, faint green wash accents. No watermark, no real brand logo.",
    "exampleSubject": "ông thầy thuốc rừng với giỏ lá và cây gậy"
  },
  {
    "id": "gp-bang-phan-canh",
    "ngayThem": "2026-12-25",
    "tag": "@bang-phan-canh",
    "nameVi": "Bảng Phân Cảnh Phim",
    "nameEn": "Film Storyboard Sheet",
    "category": "image",
    "subCategory": "Sơ đồ & đồ họa thông tin",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/cinematic-animation/storyboard.png",
    "previewUrl": "/anh-mau/gpt/gp-bang-phan-canh.webp",
    "biaUrl": "/anh-nho/gp-bang-phan-canh.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Sáu khung vẽ than đen trắng cảnh rượt đuổi dưới mưa, dưới mỗi khung ghi góc máy, chuyển động và số giây.",
    "tuKhoaVi": [
      "phân cảnh",
      "kịch bản",
      "góc máy",
      "làm phim",
      "đen trắng"
    ],
    "bestFor": [
      "Lên kế hoạch quay",
      "Trình ý tưởng video",
      "Đưa AI dựng từng cảnh"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "3:2",
    "keywords": [
      "storyboard",
      "shot list",
      "charcoal frames"
    ],
    "stylePrompt": "Film storyboard sheet: six charcoal-and-ink frames in two rows, strong lighting and motion lines, a caption under each frame with shot number, camera angle, movement and duration, cream paper. No watermark, no real brand logo.",
    "exampleSubject": "sáu cảnh quảng cáo 15 giây cho quán phở đêm"
  },
  {
    "id": "gp-suong-cam-tuong-lai",
    "ngayThem": "2026-12-25",
    "tag": "@suong-cam-tuong-lai",
    "nameVi": "Sương Cam Thành Phố Hoang",
    "nameEn": "Orange Haze Megacity",
    "category": "image",
    "subCategory": "Ảnh chụp & điện ảnh",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/cinematic-film-references/blade-runner-neo-noir-orange.png",
    "previewUrl": "/anh-mau/gpt/gp-suong-cam-tuong-lai.webp",
    "biaUrl": "/anh-nho/gp-suong-cam-tuong-lai.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Cả khung chìm trong bụi cam dày, bóng tháp đen mờ dần ra xa, tượng đầu người khổng lồ và một chiếc xe bay đèn xanh.",
    "tuKhoaVi": [
      "sương cam",
      "tương lai",
      "hoang tàn",
      "khoa học viễn tưởng",
      "bóng đen"
    ],
    "bestFor": [
      "Mở đầu phim",
      "Bìa truyện viễn tưởng",
      "Nhạc nền điện tử"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "orange haze",
      "megastructure",
      "sci-fi matte painting"
    ],
    "stylePrompt": "Epic sci-fi wide shot: thick orange dust haze over a ruined megacity, layered black silhouettes fading with distance, colossal broken statue, one tiny vehicle with cold blue lights, almost monochrome. No watermark, no real brand logo.",
    "exampleSubject": "chiếc xe tải nhỏ chạy qua thành phố cát"
  },
  {
    "id": "gp-suong-som-tinh-lang",
    "ngayThem": "2026-12-25",
    "tag": "@suong-som-tinh-lang",
    "nameVi": "Sương Sớm Tĩnh Lặng",
    "nameEn": "Misty Slow-Cinema Morning",
    "category": "image",
    "subCategory": "Ảnh chụp & điện ảnh",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/cinematic-film-references/tarkovsky-misty-dacha-morning.png",
    "previewUrl": "/anh-mau/gpt/gp-suong-som-tinh-lang.webp",
    "biaUrl": "/anh-nho/gp-suong-som-tinh-lang.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Bàn gỗ cũ với ly nước giữa vườn mờ sương, màu xanh xám rất trầm, xa xa một ô cửa sáng đèn.",
    "tuKhoaVi": [
      "sương mù",
      "tĩnh lặng",
      "xanh xám",
      "hoài niệm",
      "điện ảnh"
    ],
    "bestFor": [
      "Mở đầu kể chuyện",
      "Thơ, tản văn",
      "Video chậm"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "slow cinema",
      "fog",
      "muted green"
    ],
    "stylePrompt": "Slow-cinema still: misty garden at dawn, weathered wooden table with a single glass, one warm lit window far away in the fog, desaturated grey-green palette, deep quiet shadows, long lens, no people. No watermark, no real brand logo.",
    "exampleSubject": "chiếc xe đạp dựng bên giếng làng lúc mờ sáng"
  },
  {
    "id": "gp-vong-day-noi",
    "ngayThem": "2026-12-25",
    "tag": "@vong-day-noi",
    "nameVi": "Vòng Dây Nối Hai Chiều",
    "nameEn": "Chord Diagram",
    "category": "image",
    "subCategory": "Sơ đồ & đồ họa thông tin",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/data-visualization/chord-diagram-energy-flows.png",
    "previewUrl": "/anh-mau/gpt/gp-vong-day-noi.webp",
    "biaUrl": "/anh-nho/gp-vong-day-noi.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Vòng tròn chia cung màu, bên trong là dải cong bán trong suốt nối từ cung này sang cung kia, dày mỏng theo số lượng.",
    "tuKhoaVi": [
      "dòng chảy",
      "số liệu",
      "vòng tròn",
      "quan hệ",
      "biểu đồ"
    ],
    "bestFor": [
      "Trao đổi giữa các vùng",
      "Luồng khách giữa kênh bán",
      "Báo cáo năm"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "1:1",
    "keywords": [
      "chord diagram",
      "circular flow chart",
      "data visualization"
    ],
    "stylePrompt": "Chord diagram infographic: coloured arc segments around a circle, semi-transparent ribbons curving through the centre with width by volume, small line icons outside each arc, serif title, cream background. No watermark, no real brand logo.",
    "exampleSubject": "khách chuyển qua lại giữa TikTok, Shopee và cửa hàng"
  },
  {
    "id": "gp-ban-do-dam-nhat",
    "ngayThem": "2026-12-25",
    "tag": "@ban-do-dam-nhat",
    "nameVi": "Bản Đồ Tô Đậm Nhạt Theo Số",
    "nameEn": "Choropleth Map",
    "category": "image",
    "subCategory": "Sơ đồ & đồ họa thông tin",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/data-visualization/geographic-choropleth-harvest-yield.png",
    "previewUrl": "/anh-mau/gpt/gp-ban-do-dam-nhat.webp",
    "biaUrl": "/anh-nho/gp-ban-do-dam-nhat.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Bản đồ các vùng tô cùng một màu từ vàng nhạt tới xanh đậm theo số liệu, có thang màu, la bàn và nền núi vẽ mảnh.",
    "tuKhoaVi": [
      "bản đồ",
      "số liệu",
      "vùng miền",
      "thang màu",
      "so sánh"
    ],
    "bestFor": [
      "So sánh tỉnh thành",
      "Báo cáo bán hàng theo vùng",
      "Bài báo số liệu"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "choropleth",
      "thematic map",
      "legend"
    ],
    "stylePrompt": "Choropleth map infographic: regions filled in one hue from pale to dark by value, name and number inside each region, colour-scale legend, compass and scale bar, faint engraved mountains on parchment-coloured background. No watermark, no real brand logo.",
    "exampleSubject": "sản lượng cà phê của từng huyện Tây Nguyên"
  },
  {
    "id": "gp-mang-nut-sang",
    "ngayThem": "2026-12-25",
    "tag": "@mang-nut-sang",
    "nameVi": "Mạng Lưới Nút Sáng",
    "nameEn": "Glowing Network Graph",
    "category": "image",
    "subCategory": "Sơ đồ & đồ họa thông tin",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/data-visualization/network-graph-collaboration-map.png",
    "previewUrl": "/anh-mau/gpt/gp-mang-nut-sang.webp",
    "biaUrl": "/anh-nho/gp-mang-nut-sang.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Nền xanh đen, nhiều nút tròn sáng to nhỏ nối nhau bằng đường mảnh, mỗi nút có biểu tượng và tên.",
    "tuKhoaVi": [
      "mạng lưới",
      "kết nối",
      "nút",
      "nền tối",
      "quan hệ"
    ],
    "bestFor": [
      "Hệ sinh thái đối tác",
      "Bản đồ kiến thức",
      "Giới thiệu nền tảng"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "3:2",
    "keywords": [
      "network graph",
      "node link diagram",
      "dark mode"
    ],
    "stylePrompt": "Network graph infographic on dark navy: large glowing hub nodes with line icons, smaller satellite nodes, thin luminous links, tiny labels, small statistics card in the corner. No watermark, no real brand logo.",
    "exampleSubject": "mạng lưới đối tác của một sàn thương mại"
  },
  {
    "id": "gp-o-vuong-chia-phan",
    "ngayThem": "2026-12-25",
    "tag": "@o-vuong-chia-phan",
    "nameVi": "Ô Vuông Chia Phần Ngân Sách",
    "nameEn": "Treemap Infographic",
    "category": "image",
    "subCategory": "Sơ đồ & đồ họa thông tin",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/data-visualization/treemap-startup-budget-allocation.png",
    "previewUrl": "/anh-mau/gpt/gp-o-vuong-chia-phan.webp",
    "biaUrl": "/anh-nho/gp-o-vuong-chia-phan.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Hình chữ nhật lớn cắt thành ô màu to nhỏ theo tỷ lệ, số phần trăm rất to, biểu tượng trắng góc ô.",
    "tuKhoaVi": [
      "ngân sách",
      "tỷ lệ",
      "phần trăm",
      "biểu đồ",
      "chi phí"
    ],
    "bestFor": [
      "Chia ngân sách quảng cáo",
      "Cơ cấu chi phí",
      "Báo cáo công ty"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "3:2",
    "keywords": [
      "treemap",
      "proportional blocks",
      "budget chart"
    ],
    "stylePrompt": "Treemap infographic: one large rectangle split into flat coloured blocks sized by share, huge percentage numbers, white line icons, nested smaller blocks, summary card on the side, clean white margin. No watermark, no real brand logo.",
    "exampleSubject": "chi tiêu một tháng của gia đình bốn người"
  },
  {
    "id": "gp-ban-do-tham-quan",
    "ngayThem": "2026-12-25",
    "tag": "@ban-do-tham-quan",
    "nameVi": "Bản Đồ Tham Quan Vẽ Tay",
    "nameEn": "Illustrated Visitor Map",
    "category": "image",
    "subCategory": "Sơ đồ & đồ họa thông tin",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/events-experience/zoo-visitor-wayfinding-map.png",
    "previewUrl": "/anh-mau/gpt/gp-ban-do-tham-quan.webp",
    "biaUrl": "/anh-nho/gp-ban-do-tham-quan.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Bản đồ công viên vẽ màu ấm nhìn chéo từ trên, đường đi chấm chấm, khu vực đánh số, con vật và chú thích quanh lề.",
    "tuKhoaVi": [
      "bản đồ",
      "tham quan",
      "du lịch",
      "vẽ tay",
      "chỉ đường"
    ],
    "bestFor": [
      "Khu du lịch",
      "Sự kiện, hội chợ",
      "Trường học"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "3:2",
    "keywords": [
      "illustrated map",
      "wayfinding",
      "visitor guide"
    ],
    "stylePrompt": "Illustrated visitor map: friendly hand-painted bird's-eye view of a park, winding dotted paths, numbered zones with small buildings and animals, legend with icons, decorative leaf border, warm cream background. No watermark, no real brand logo.",
    "exampleSubject": "bản đồ phố cổ Hội An cho khách đi bộ"
  },
  {
    "id": "gp-thoi-trang-dieu-khac",
    "ngayThem": "2026-12-25",
    "tag": "@thoi-trang-dieu-khac",
    "nameVi": "Thời Trang Điêu Khắc Sàn Diễn Tối",
    "nameEn": "Sculptural Couture Runway",
    "category": "image",
    "subCategory": "Ảnh chụp & điện ảnh",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/fashion-editorial/haute-couture-sculptural-runway.png",
    "previewUrl": "/anh-mau/gpt/gp-thoi-trang-dieu-khac.webp",
    "biaUrl": "/anh-nho/gp-thoi-trang-dieu-khac.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Người mẫu mặc váy bạc cứng cáp như tượng, đi giữa sảnh đá tối, một luồng sáng duy nhất rọi thẳng từ trên xuống.",
    "tuKhoaVi": [
      "thời trang",
      "sàn diễn",
      "váy",
      "ánh sáng",
      "sang trọng"
    ],
    "bestFor": [
      "Bộ sưu tập thời trang",
      "Ảnh bìa tạp chí",
      "Trang sức"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "haute couture",
      "runway",
      "single spotlight"
    ],
    "stylePrompt": "Haute couture runway photograph: rigid sculptural metallic gown with frozen folds, single hard spotlight from above, dark monumental stone hall, blurred audience in shadow, full-length low angle, desaturated tones. No watermark, no real brand logo.",
    "exampleSubject": "áo dài ánh bạc xếp nếp như sóng"
  },
  {
    "id": "gp-dong-que-quy-toc",
    "ngayThem": "2026-12-25",
    "tag": "@dong-que-quy-toc",
    "nameVi": "Đồng Quê Quý Phái Chiều Vàng",
    "nameEn": "Old Money Countryside Editorial",
    "category": "image",
    "subCategory": "Ảnh chụp & điện ảnh",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/fashion-editorial/old-money-equestrian-estate.png",
    "previewUrl": "/anh-mau/gpt/gp-dong-que-quy-toc.webp",
    "biaUrl": "/anh-nho/gp-dong-que-quy-toc.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Người mẫu áo khoác lạc đà ngồi bên tường đá, xe cổ xanh rêu và nhà phủ dây leo, nắng chiều vàng, màu nâu xanh trầm.",
    "tuKhoaVi": [
      "quý phái",
      "thời trang",
      "đồng quê",
      "nắng chiều",
      "cổ điển"
    ],
    "bestFor": [
      "Thời trang cao cấp",
      "Đồng hồ, túi da",
      "Ảnh thương hiệu"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "3:2",
    "keywords": [
      "old money",
      "editorial fashion",
      "golden hour"
    ],
    "stylePrompt": "Quiet-luxury countryside editorial: tailored camel and tweed clothing, ivy-covered stone manor, vintage car, low golden-hour sun, rich brown and moss palette, relaxed seated pose, medium-format film look. No watermark, no real brand logo.",
    "exampleSubject": "chiếc túi da nâu đặt trên bậc đá nhà cổ"
  },
  {
    "id": "gp-duong-pho-mua-dem",
    "ngayThem": "2026-12-25",
    "tag": "@duong-pho-mua-dem",
    "nameVi": "Đường Phố Mưa Đêm Biển Sáng",
    "nameEn": "Rainy Night Streetwear",
    "category": "image",
    "subCategory": "Ảnh chụp & điện ảnh",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/fashion-editorial/streetwear-tokyo-lookbook.png",
    "previewUrl": "/anh-mau/gpt/gp-duong-pho-mua-dem.webp",
    "biaUrl": "/anh-nho/gp-duong-pho-mua-dem.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Người mẫu áo khoác xanh đứng giữa ngã tư ướt mưa, biển quảng cáo hồng xanh nhòe thành đốm sáng phía sau.",
    "tuKhoaVi": [
      "đường phố",
      "thời trang",
      "mưa đêm",
      "biển sáng",
      "giới trẻ"
    ],
    "bestFor": [
      "Quần áo trẻ",
      "Giày, balo",
      "Ảnh giới thiệu bộ đồ"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "2:3",
    "keywords": [
      "streetwear",
      "lookbook",
      "neon bokeh"
    ],
    "stylePrompt": "Streetwear lookbook photograph: full-body model in oversized technical jacket at a rain-soaked city crossing at night, glowing billboards blurred into bokeh, coloured reflections on wet asphalt, slight low angle, flash fill. No watermark, no real brand logo.",
    "exampleSubject": "đôi giày thể thao trắng trên vạch qua đường ướt"
  },
  {
    "id": "gp-ho-boi-nang-gat",
    "ngayThem": "2026-12-25",
    "tag": "@ho-boi-nang-gat",
    "nameVi": "Hồ Bơi Nắng Gắt Mảng Phẳng",
    "nameEn": "Flat Poolside Pop Painting",
    "category": "image",
    "subCategory": "Vẽ tay & hội họa",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/fine-art-painting/hockney-california-backyard.png",
    "previewUrl": "/anh-mau/gpt/gp-ho-boi-nang-gat.webp",
    "biaUrl": "/anh-nho/gp-ho-boi-nang-gat.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Hồ bơi, nhà kính và cây cọ tô bằng mảng phẳng rực màu, không bóng mờ; một vụt nước trắng bắn lên giữa tranh.",
    "tuKhoaVi": [
      "hồ bơi",
      "mùa hè",
      "mảng phẳng",
      "màu rực",
      "tranh"
    ],
    "bestFor": [
      "Khu nghỉ dưỡng",
      "Khuyến mãi mùa hè",
      "Áp phích du lịch"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "3:2",
    "keywords": [
      "poolside painting",
      "flat acrylic",
      "California modern"
    ],
    "stylePrompt": "Flat acrylic painting: modernist poolside house with palm trees, large uniform colour planes in turquoise, orange and yellow, hard-edged shadows, no gradients, one stylised white splash in the pool. No watermark, no real brand logo.",
    "exampleSubject": "quán cà phê bên biển giữa trưa hè"
  },
  {
    "id": "gp-dai-chay-phan-nhanh",
    "ngayThem": "2026-12-25",
    "tag": "@dai-chay-phan-nhanh",
    "nameVi": "Dải Chảy Phân Nhánh",
    "nameEn": "Sankey Flow Diagram",
    "category": "image",
    "subCategory": "Sơ đồ & đồ họa thông tin",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/research-paper-figures/data-sankey.png",
    "previewUrl": "/anh-mau/gpt/gp-dai-chay-phan-nhanh.webp",
    "biaUrl": "/anh-nho/gp-dai-chay-phan-nhanh.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Ba cột khối nối nhau bằng dải màu mềm chảy từ trái sang phải, tách và nhập lại, dải càng dày số càng lớn.",
    "tuKhoaVi": [
      "dòng chảy",
      "tiền",
      "phân nhánh",
      "số liệu",
      "quy trình"
    ],
    "bestFor": [
      "Tiền vào tiền ra",
      "Khách đi qua các bước mua",
      "Nguồn dữ liệu"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "3:2",
    "keywords": [
      "sankey diagram",
      "flow chart",
      "academic figure"
    ],
    "stylePrompt": "Sankey diagram: three columns of labelled blocks joined by soft translucent ribbons that split and merge left to right, ribbon thickness by amount, muted editorial palette, serif title, white background. No watermark, no real brand logo.",
    "exampleSubject": "từ lượt xem tới đơn hàng của một shop"
  },
  {
    "id": "gp-bich-hoa-nha-may",
    "ngayThem": "2026-12-25",
    "tag": "@bich-hoa-nha-may",
    "nameVi": "Bích Họa Công Nhân Nhà Máy",
    "nameEn": "Industrial Workers Mural",
    "category": "image",
    "subCategory": "Vẽ tay & hội họa",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/fine-art-painting/rivera-social-industrial-mural.png",
    "previewUrl": "/anh-mau/gpt/gp-bich-hoa-nha-may.webp",
    "biaUrl": "/anh-nho/gp-bich-hoa-nha-may.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Tranh tường cong khổ lớn: công nhân vạm vỡ quanh lò thép rực cam, bánh răng, ống khói và băng rôn, tông nâu đất.",
    "tuKhoaVi": [
      "bích họa",
      "công nhân",
      "nhà máy",
      "tranh tường",
      "lao động"
    ],
    "bestFor": [
      "Chuyện nghề",
      "Kỷ niệm công ty",
      "Tranh tường quán"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "social realism mural",
      "fresco",
      "industrial"
    ],
    "stylePrompt": "Monumental social-realist fresco: muscular workers operating giant gears around a glowing furnace, crowded rhythmic composition, earthy browns with molten orange, curved wall, visible plaster texture. No watermark, no real brand logo.",
    "exampleSubject": "thợ rèn làng nghề quanh bễ lửa"
  },
  {
    "id": "gp-mang-mau-nhoe",
    "ngayThem": "2026-12-25",
    "tag": "@mang-mau-nhoe",
    "nameVi": "Mảng Màu Nhòe Trừu Tượng",
    "nameEn": "Color Field Abstraction",
    "category": "image",
    "subCategory": "Vẽ tay & hội họa",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/fine-art-painting/rothko-color-field-meditation.png",
    "previewUrl": "/anh-mau/gpt/gp-mang-mau-nhoe.webp",
    "biaUrl": "/anh-nho/gp-mang-mau-nhoe.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Ba khối chữ nhật đỏ, cam, vàng đất chồng dọc trên nền sẫm, mép nhòe mềm, không có hình vật nào.",
    "tuKhoaVi": [
      "trừu tượng",
      "mảng màu",
      "tĩnh",
      "tranh treo",
      "nền"
    ],
    "bestFor": [
      "Nền cho chữ",
      "Tranh trang trí",
      "Hình cho nhạc, thơ"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "color field",
      "abstract painting",
      "soft edges"
    ],
    "stylePrompt": "Color field abstract painting: three stacked soft-edged rectangles of saturated warm colour floating on a dark ground, thin layered washes, feathered borders, visible canvas, no objects, vertical format. No watermark, no real brand logo.",
    "exampleSubject": "cảm giác bình minh trên đồng muối"
  },
  {
    "id": "gp-man-hinh-game-nhap-vai",
    "ngayThem": "2026-12-25",
    "tag": "@man-hinh-game-nhap-vai",
    "nameVi": "Màn Hình Game Nhập Vai Anime",
    "nameEn": "Anime RPG Gameplay Screen",
    "category": "image",
    "subCategory": "Hoạt hình & truyện tranh",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/gaming/anime-open-world.png",
    "previewUrl": "/anh-mau/gpt/gp-man-hinh-game-nhap-vai.webp",
    "biaUrl": "/anh-nho/gp-man-hinh-game-nhap-vai.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Nhìn từ sau lưng cung thủ anime trong rừng có tia nắng, quanh khung là bản đồ tròn, thanh máu, nút kỹ năng.",
    "tuKhoaVi": [
      "game",
      "anime",
      "nhập vai",
      "rừng",
      "giao diện"
    ],
    "bestFor": [
      "Quảng cáo kiểu game",
      "Kể chuyện nhập vai",
      "Ảnh bìa kênh game"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "3:2",
    "keywords": [
      "game screenshot",
      "HUD",
      "open world",
      "anime"
    ],
    "stylePrompt": "Anime open-world RPG gameplay screenshot: third-person view from behind the hero, lush forest with god rays, full game HUD with round minimap, quest text, health bar, skill buttons and party portraits. No watermark, no real brand logo.",
    "exampleSubject": "shipper đi tìm địa chỉ trong hẻm như làm nhiệm vụ"
  },
  {
    "id": "gp-kho-do-nhan-vat",
    "ngayThem": "2026-12-25",
    "tag": "@kho-do-nhan-vat",
    "nameVi": "Kho Đồ Nhân Vật Game",
    "nameEn": "Game Inventory Screen",
    "category": "image",
    "subCategory": "Sơ đồ & đồ họa thông tin",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/gaming/engineer-inventory-26.png",
    "previewUrl": "/anh-mau/gpt/gp-kho-do-nhan-vat.webp",
    "biaUrl": "/anh-nho/gp-kho-do-nhan-vat.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Giao diện túi đồ game xanh trắng: lưới hai chục ô vật phẩm có tên và số lượng, nhân vật chibi bình luận bên góc.",
    "tuKhoaVi": [
      "túi đồ",
      "game",
      "vật phẩm",
      "danh sách",
      "giao diện"
    ],
    "bestFor": [
      "Giới thiệu nhiều món một lúc",
      "Đồ nghề của một nghề",
      "Combo sản phẩm"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "2:3",
    "keywords": [
      "inventory UI",
      "item grid",
      "game menu"
    ],
    "stylePrompt": "Game inventory screen: icy blue and white UI, grid of item cards each with a small rendered object, name, short joke description and quantity, character art banner on top, highlighted item detail panel below. No watermark, no real brand logo.",
    "exampleSubject": "túi đồ của mẹ bỉm khi ra khỏi nhà"
  },
  {
    "id": "gp-tranh-tim-nguoi",
    "ngayThem": "2026-12-25",
    "tag": "@tranh-tim-nguoi",
    "nameVi": "Tranh Tìm Người Siêu Đông",
    "nameEn": "Hidden Object Crowd Scene",
    "category": "image",
    "subCategory": "Hoạt hình & truyện tranh",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/illustration/find-engineer-night-market-26.png",
    "previewUrl": "/anh-mau/gpt/gp-tranh-tim-nguoi.webp",
    "biaUrl": "/anh-nho/gp-tranh-tim-nguoi.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Chợ đêm nhìn chéo từ trên cao, hàng trăm người và sạp nhỏ chen kín khung, đèn tím cam, phải dò mới thấy nhân vật.",
    "tuKhoaVi": [
      "tìm hình",
      "đám đông",
      "chợ đêm",
      "chi tiết",
      "trò chơi"
    ],
    "bestFor": [
      "Trò chơi tương tác",
      "Bài đăng giữ người xem lâu",
      "Tranh khổ lớn"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "3:2",
    "keywords": [
      "hidden object",
      "crowded scene",
      "isometric illustration"
    ],
    "stylePrompt": "Hidden-object illustration: extremely dense isometric night market packed with hundreds of tiny people, stalls and signs, tiny jokes everywhere, crisp line art, violet and orange lights, one target character hidden in the crowd. No watermark, no real brand logo.",
    "exampleSubject": "hội chợ Tết, tìm chú lân đi lạc"
  },
  {
    "id": "gp-the-day-nau-an",
    "ngayThem": "2026-12-25",
    "tag": "@the-day-nau-an",
    "nameVi": "Thẻ Dạy Nấu Ăn Từng Bước",
    "nameEn": "Step-by-Step Recipe Card",
    "category": "image",
    "subCategory": "Sơ đồ & đồ họa thông tin",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/infographics-field-guides/cooking-tutorial-card.png",
    "previewUrl": "/anh-mau/gpt/gp-the-day-nau-an.webp",
    "biaUrl": "/anh-nho/gp-the-day-nau-an.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Lưới ảnh thật hai cột tông nâu ấm, mỗi ô là một bước nấu chụp cận tay, chữ trắng ngắn dưới từng bước.",
    "tuKhoaVi": [
      "nấu ăn",
      "công thức",
      "từng bước",
      "đồ ăn",
      "hướng dẫn"
    ],
    "bestFor": [
      "Công thức nấu ăn",
      "Hướng dẫn dùng sản phẩm",
      "Bài đăng nhiều ảnh"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "2:3",
    "keywords": [
      "recipe card",
      "step photos",
      "warm food photography"
    ],
    "stylePrompt": "Step-by-step recipe card: two-column grid of warm close-up food photos showing hands at each cooking step, consistent wooden table and side light, one short white caption per step, dish name on top. No watermark, no real brand logo.",
    "exampleSubject": "các bước pha cà phê trứng"
  },
  {
    "id": "gp-trang-bach-khoa",
    "ngayThem": "2026-12-25",
    "tag": "@trang-bach-khoa",
    "nameVi": "Trang Bách Khoa Động Vật",
    "nameEn": "Encyclopedia Species Page",
    "category": "image",
    "subCategory": "Sơ đồ & đồ họa thông tin",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/infographics-field-guides/encyclopedia-panda.png",
    "previewUrl": "/anh-mau/gpt/gp-trang-bach-khoa.webp",
    "biaUrl": "/anh-nho/gp-trang-bach-khoa.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Con vật vẽ chi tiết ở giữa trang kem, vòng tròn phóng to từng bộ phận, bảng điểm sao và các ô thông tin nhỏ.",
    "tuKhoaVi": [
      "bách khoa",
      "động vật",
      "tra cứu",
      "thông tin",
      "giáo dục"
    ],
    "bestFor": [
      "Giáo dục trẻ em",
      "Giới thiệu loài, giống cây",
      "Hồ sơ sản phẩm"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "2:3",
    "keywords": [
      "encyclopedia page",
      "species profile",
      "field guide"
    ],
    "stylePrompt": "Encyclopedia species page: detailed realistic illustration in the centre on cream paper, circular close-up insets with numbered notes, star-rating fact panel, row of small info boxes with icons, vintage serif headline. No watermark, no real brand logo.",
    "exampleSubject": "trang bách khoa về con trâu Việt Nam"
  },
  {
    "id": "gp-bo-nao-nha-may",
    "ngayThem": "2026-12-25",
    "tag": "@bo-nao-nha-may",
    "nameVi": "Bộ Não Cắt Ngang Thành Tòa Nhà",
    "nameEn": "Brain Cutaway Building",
    "category": "image",
    "subCategory": "Hoạt hình & truyện tranh",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/infographics-field-guides/overthinking-departments-26.png",
    "previewUrl": "/anh-mau/gpt/gp-bo-nao-nha-may.webp",
    "biaUrl": "/anh-nho/gp-bo-nao-nha-may.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Bộ não cắt ngang thành nhiều tầng phòng làm việc tí hon, người chạy lăng xăng, ống dẫn và biển tên từng phòng.",
    "tuKhoaVi": [
      "bộ não",
      "cắt ngang",
      "nhiều tầng",
      "hài hước",
      "tâm lý"
    ],
    "bestFor": [
      "Giải thích tâm lý",
      "Quy trình công ty kiểu vui",
      "Áp phích lớn"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "2:3",
    "keywords": [
      "cutaway illustration",
      "tiny workers",
      "detailed cartoon"
    ],
    "stylePrompt": "Humorous cutaway illustration: a giant brain opened like a multi-storey building, each room a department with tiny busy workers, pipes, stairs and hand-lettered signs, warm brown ink-and-colour cartoon, very dense detail. No watermark, no real brand logo.",
    "exampleSubject": "bên trong đầu người đang chốt đơn lúc nửa đêm"
  },
  {
    "id": "gp-the-lich-trinh",
    "ngayThem": "2026-12-25",
    "tag": "@the-lich-trinh",
    "nameVi": "Thẻ Lịch Trình Biểu Tượng Phẳng",
    "nameEn": "Flat Icon Itinerary Card",
    "category": "image",
    "subCategory": "Sơ đồ & đồ họa thông tin",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/infographics-field-guides/seoul-travel-guide.png",
    "previewUrl": "/anh-mau/gpt/gp-the-lich-trinh.webp",
    "biaUrl": "/anh-nho/gp-the-lich-trinh.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Thẻ dọc nền kem, tiêu đề chữ to xanh ngọc, gạch đầu dòng ngắn và vài biểu tượng cam nối bằng đường chấm.",
    "tuKhoaVi": [
      "lịch trình",
      "du lịch",
      "biểu tượng",
      "tối giản",
      "danh sách"
    ],
    "bestFor": [
      "Lịch đi chơi",
      "Danh sách mua sắm",
      "Ghi chú chia sẻ mạng xã hội"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "2:3",
    "keywords": [
      "itinerary card",
      "flat icons",
      "social media note"
    ],
    "stylePrompt": "Simple travel itinerary card: cream background, very large bold teal headline, short bullet lists under peach label tags, a few flat orange icons linked by a dotted route line, lots of breathing room, vertical. No watermark, no real brand logo.",
    "exampleSubject": "hai ngày ăn chơi ở Huế"
  },
  {
    "id": "gp-mang-xa-hoi-thoi-xua",
    "ngayThem": "2026-12-25",
    "tag": "@mang-xa-hoi-thoi-xua",
    "nameVi": "Mạng Xã Hội Thời Xưa",
    "nameEn": "Ancient Social Media Feed",
    "category": "image",
    "subCategory": "Hoạt hình & truyện tranh",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/infographics-field-guides/song-dynasty-feed.png",
    "previewUrl": "/anh-mau/gpt/gp-mang-xa-hoi-thoi-xua.webp",
    "biaUrl": "/anh-nho/gp-mang-xa-hoi-thoi-xua.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Bài đăng điện thoại như thật nhưng người đăng là nhân vật cổ, ảnh là tranh lụa cũ, nền nâu đen, có lượt thích và bình luận.",
    "tuKhoaVi": [
      "mạng xã hội",
      "lịch sử",
      "hài hước",
      "cổ trang",
      "điện thoại"
    ],
    "bestFor": [
      "Kể lịch sử kiểu vui",
      "Bài đăng bắt trend",
      "Giáo dục"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "2:3",
    "keywords": [
      "anachronism",
      "social feed mockup",
      "ancient painting"
    ],
    "stylePrompt": "Anachronistic social media post: modern phone feed interface restyled in dark lacquer brown and aged silk, historical figure avatar, post photo painted like an antique scroll, likes and witty comments in period tone. No watermark, no real brand logo.",
    "exampleSubject": "bài đăng của một ông trạng nguyên vừa đỗ"
  },
  {
    "id": "gp-nhan-dan-anh-kim",
    "ngayThem": "2026-12-25",
    "tag": "@nhan-dan-anh-kim",
    "nameVi": "Bộ Nhãn Dán Ánh Kim",
    "nameEn": "Holographic Sticker Set",
    "category": "image",
    "subCategory": "3D & thủ công",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/more-illustration-styles/holographic-sticker-badge.png",
    "previewUrl": "/anh-mau/gpt/gp-nhan-dan-anh-kim.webp",
    "biaUrl": "/anh-nho/gp-nhan-dan-anh-kim.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Năm nhãn dán cắt viền trắng ánh tím xanh cầu vồng: tên lửa, hành tinh, phi hành gia, đặt trên nền sợi carbon đen.",
    "tuKhoaVi": [
      "nhãn dán",
      "ánh kim",
      "cầu vồng",
      "huy hiệu",
      "quà tặng"
    ],
    "bestFor": [
      "Quà tặng kèm",
      "Huy hiệu sự kiện",
      "Bao bì cho giới trẻ"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "1:1",
    "keywords": [
      "holographic",
      "die-cut sticker",
      "iridescent"
    ],
    "stylePrompt": "Set of die-cut holographic stickers: thick white cut border, iridescent violet-cyan foil shimmer, bold graphic icons, slight peel shadow, arranged on a dark carbon-fibre surface, top-down product photo. No watermark, no real brand logo.",
    "exampleSubject": "bộ nhãn dán trà sữa trân châu"
  },
  {
    "id": "gp-phong-canh-tam-giac",
    "ngayThem": "2026-12-25",
    "tag": "@phong-canh-tam-giac",
    "nameVi": "Phong Cảnh Khối Tam Giác",
    "nameEn": "Low-Poly Landscape",
    "category": "image",
    "subCategory": "3D & thủ công",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/more-illustration-styles/low-poly-mountain-voyage.png",
    "previewUrl": "/anh-mau/gpt/gp-phong-canh-tam-giac.webp",
    "biaUrl": "/anh-nho/gp-phong-canh-tam-giac.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Núi, rừng và bầu trời hoàng hôn ghép từ mặt tam giác sắc cạnh, mỗi mặt một màu phẳng, chuyển từ tím sang cam.",
    "tuKhoaVi": [
      "tam giác",
      "phong cảnh",
      "núi",
      "hoàng hôn",
      "khối"
    ],
    "bestFor": [
      "Hình nền",
      "Ảnh bìa ứng dụng",
      "Du lịch"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "3:2",
    "keywords": [
      "low poly",
      "geometric landscape",
      "faceted"
    ],
    "stylePrompt": "Low-poly geometric landscape: mountains, pine forest and striped sunset sky built from sharp triangular facets, each facet one flat colour, purple-to-orange gradient across planes, wide format, clean edges. No watermark, no real brand logo.",
    "exampleSubject": "ruộng bậc thang mùa lúa chín"
  },
  {
    "id": "gp-logo-minh-hoa",
    "ngayThem": "2026-12-25",
    "tag": "@logo-minh-hoa",
    "nameVi": "Logo Minh Họa Hai Màu",
    "nameEn": "Two-Color Illustrated Logo",
    "category": "image",
    "subCategory": "Áp phích & in ấn",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/official-openai-cookbook/logo-bakery.png",
    "previewUrl": "/anh-mau/gpt/gp-logo-minh-hoa.webp",
    "biaUrl": "/anh-nho/gp-logo-minh-hoa.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Biểu tượng tròn ghép bông lúa, đồng ruộng và ổ bánh bằng hai màu phẳng nâu, xanh ô liu; tên tiệm chữ có chân bên dưới.",
    "tuKhoaVi": [
      "logo",
      "hai màu",
      "tiệm bánh",
      "biểu tượng",
      "tối giản"
    ],
    "bestFor": [
      "Logo cửa hàng",
      "Con dấu bao bì",
      "Bảng hiệu"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "1:1",
    "keywords": [
      "logo design",
      "emblem",
      "two-color"
    ],
    "stylePrompt": "Illustrated emblem logo: simple merged shapes telling the brand story inside a circle, two flat earthy colours, clean curves readable at small size, elegant serif name below with small caps tagline, pure white background. No watermark, no real brand logo.",
    "exampleSubject": "logo tiệm mật ong rừng"
  },
  {
    "id": "gp-chan-dung-lam-nghe",
    "ngayThem": "2026-12-25",
    "tag": "@chan-dung-lam-nghe",
    "nameVi": "Chân Dung Người Làm Nghề",
    "nameEn": "Working Portrait in Natural Light",
    "category": "image",
    "subCategory": "Ảnh chụp & điện ảnh",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/official-openai-cookbook/sailor.png",
    "previewUrl": "/anh-mau/gpt/gp-chan-dung-lam-nghe.webp",
    "biaUrl": "/anh-nho/gp-chan-dung-lam-nghe.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Ông lão vá lưới trên thuyền cạnh chú chó, ánh trời dịu, da nhăn và sợi lưới rõ từng nét, không ai nhìn máy.",
    "tuKhoaVi": [
      "chân dung",
      "nghề",
      "đời thường",
      "ánh sáng tự nhiên",
      "người thật"
    ],
    "bestFor": [
      "Kể chuyện người làm ra sản phẩm",
      "Phóng sự",
      "Thương hiệu địa phương"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "2:3",
    "keywords": [
      "documentary portrait",
      "natural light",
      "craftsperson"
    ],
    "stylePrompt": "Candid working portrait: weathered craftsperson absorbed in the job, eyes on the hands not the camera, soft overcast daylight, true-to-life skin texture, real worn clothes and tools, 50mm lens, gentle film colour. No watermark, no real brand logo.",
    "exampleSubject": "cô thợ đan nón lá ở sân nhà"
  },
  {
    "id": "gp-can-phong-trong-mon-an",
    "ngayThem": "2026-12-25",
    "tag": "@can-phong-trong-mon-an",
    "nameVi": "Căn Phòng Tí Hon Trong Món Ăn",
    "nameEn": "Miniature Room Inside Food",
    "category": "image",
    "subCategory": "3D & thủ công",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/product-food/loaf-library.png",
    "previewUrl": "/anh-mau/gpt/gp-can-phong-trong-mon-an.webp",
    "biaUrl": "/anh-nho/gp-can-phong-trong-mon-an.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Ổ bánh mì cắt ngang, trong ruột bánh là phòng đọc sách tí hon có bàn, ghế, đèn xanh; vụn bánh rơi trên bàn gỗ.",
    "tuKhoaVi": [
      "tí hon",
      "bánh mì",
      "căn phòng",
      "bất ngờ",
      "mô hình"
    ],
    "bestFor": [
      "Quảng cáo đồ ăn",
      "Ảnh gây tò mò",
      "Bìa sách"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "3:4",
    "keywords": [
      "miniature",
      "surreal food",
      "macro photography"
    ],
    "stylePrompt": "Surreal miniature photograph: a real loaf cut open to reveal a tiny furnished room carved into the crumb, warm glowing lamp inside, realistic crust texture, crumbs on dark wood, macro lens, moody teal backdrop. No watermark, no real brand logo.",
    "exampleSubject": "quán cà phê tí hon trong trái sầu riêng"
  },
  {
    "id": "gp-cuon-anh-chup-hong",
    "ngayThem": "2026-12-25",
    "tag": "@cuon-anh-chup-hong",
    "nameVi": "Cuộn Ảnh Chụp Hỏng",
    "nameEn": "Failed Camera Roll",
    "category": "image",
    "subCategory": "Ảnh chụp & điện ảnh",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/photography/failed-camera-roll-26.png",
    "previewUrl": "/anh-mau/gpt/gp-cuon-anh-chup-hong.webp",
    "biaUrl": "/anh-nho/gp-cuon-anh-chup-hong.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Lưới chín ảnh điện thoại chụp hụt: nhòe, lệch khung, ngón tay che ống kính, mặt nửa khung, như thật và buồn cười.",
    "tuKhoaVi": [
      "chụp hỏng",
      "hài hước",
      "điện thoại",
      "đời thường",
      "chín ô"
    ],
    "bestFor": [
      "Bài đăng hài",
      "Hậu trường",
      "Nội dung gần gũi"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "camera roll",
      "blurry photos",
      "candid"
    ],
    "stylePrompt": "3x3 phone camera roll of failed shots: motion blur, cut-off faces, finger over the lens, extreme low angles, bad flash, tilted horizons, same person in every shot, authentic smartphone quality. No watermark, no real brand logo.",
    "exampleSubject": "chín tấm chụp hụt khi quay sản phẩm với em bé"
  },
  {
    "id": "gp-soi-guong-dien-thoai",
    "ngayThem": "2026-12-25",
    "tag": "@soi-guong-dien-thoai",
    "nameVi": "Tự Chụp Trước Gương",
    "nameEn": "Mirror Phone Selfie",
    "category": "image",
    "subCategory": "Ảnh chụp & điện ảnh",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/photography/natural-sns-portrait.png",
    "previewUrl": "/anh-mau/gpt/gp-soi-guong-dien-thoai.webp",
    "biaUrl": "/anh-nho/gp-soi-guong-dien-thoai.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Cô gái áo thun trắng tự chụp trước gương trong phòng ngủ, ánh sáng phòng bình thường, da và tóc tự nhiên.",
    "tuKhoaVi": [
      "tự chụp",
      "gương",
      "điện thoại",
      "quần áo",
      "đời thường"
    ],
    "bestFor": [
      "Khoe đồ mới mua",
      "Người dùng thật",
      "Bài đăng cá nhân"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "3:4",
    "keywords": [
      "mirror selfie",
      "casual",
      "smartphone photo"
    ],
    "stylePrompt": "Casual mirror selfie: person holding a phone in front of a bedroom mirror, plain everyday clothes, ordinary indoor light, natural skin and loose hair, slightly off-centre framing, clothes rack in the background, unretouched smartphone look. No watermark, no real brand logo.",
    "exampleSubject": "thử áo khoác len mới trước gương"
  },
  {
    "id": "gp-toan-canh-360",
    "ngayThem": "2026-12-25",
    "tag": "@toan-canh-360",
    "nameVi": "Ảnh Toàn Cảnh 360 Độ",
    "nameEn": "360 Equirectangular Panorama",
    "category": "image",
    "subCategory": "Ảnh chụp & điện ảnh",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/photography/panorama-jungle.png",
    "previewUrl": "/anh-mau/gpt/gp-toan-canh-360.webp",
    "biaUrl": "/anh-nho/gp-toan-canh-360.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Rừng cổ đại có khủng long trải kín khung ngang, mép trên và dưới cong méo như ảnh 360 độ để xoay xem.",
    "tuKhoaVi": [
      "toàn cảnh",
      "360 độ",
      "rừng",
      "thực tế ảo",
      "cong"
    ],
    "bestFor": [
      "Tham quan ảo",
      "Nền cho cảnh 3D",
      "Trải nghiệm kính thực tế ảo"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "equirectangular",
      "360 panorama",
      "VR"
    ],
    "stylePrompt": "Seamless 360-degree equirectangular panorama: whole environment wrapped around the viewer, horizon at mid-height, natural stretching at top and bottom, left and right edges match, warm sun shafts, highly detailed. No watermark, no real brand logo.",
    "exampleSubject": "chợ nổi buổi sớm nhìn quanh từ trên ghe"
  },
  {
    "id": "gp-vet-nhoe-tau",
    "ngayThem": "2026-12-25",
    "tag": "@vet-nhoe-tau",
    "nameVi": "Vệt Nhòe Tàu Chạy Qua",
    "nameEn": "Motion Blur Street Photo",
    "category": "image",
    "subCategory": "Ảnh chụp & điện ảnh",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/photography/photoreal-subway.png",
    "previewUrl": "/anh-mau/gpt/gp-vet-nhoe-tau.webp",
    "biaUrl": "/anh-nho/gp-vet-nhoe-tau.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Đoàn tàu lướt qua nhòe thành vệt dài, hai người đứng chờ vẫn rõ nét, đèn hầm vàng xanh như ảnh phố thật.",
    "tuKhoaVi": [
      "chuyển động",
      "tàu",
      "nhòe",
      "đường phố",
      "thành phố"
    ],
    "bestFor": [
      "Nhịp sống thành phố",
      "Bìa bài viết",
      "Quảng cáo dịch vụ nhanh"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "3:2",
    "keywords": [
      "motion blur",
      "slow shutter",
      "street photography"
    ],
    "stylePrompt": "Street photograph with slow shutter: a train rushing past dissolves into streaks while waiting people stay sharp, mixed fluorescent and tungsten light, gritty platform textures, 35mm lens, unposed moment. No watermark, no real brand logo.",
    "exampleSubject": "dòng xe máy lướt qua gánh hàng rong"
  },
  {
    "id": "gp-vi-thuoc-trai-cay",
    "ngayThem": "2026-12-25",
    "tag": "@vi-thuoc-trai-cay",
    "nameVi": "Trái Cây Đóng Vỉ Như Thuốc",
    "nameEn": "Blister-Pack Concept Ad",
    "category": "image",
    "subCategory": "Quảng cáo & sản phẩm",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/product-food/citrus-pod.png",
    "previewUrl": "/anh-mau/gpt/gp-vi-thuoc-trai-cay.webp",
    "biaUrl": "/anh-nho/gp-vi-thuoc-trai-cay.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Vỉ nhôm sáng loáng như vỉ thuốc nhưng trong viên nhựa là lát cam và nước cam, nắng gắt, bóng xanh đậm.",
    "tuKhoaVi": [
      "ý tưởng",
      "trái cây",
      "vỉ thuốc",
      "quảng cáo",
      "vitamin"
    ],
    "bestFor": [
      "Thực phẩm bổ sung",
      "Nước ép",
      "Quảng cáo ý tưởng lạ"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "3:4",
    "keywords": [
      "conceptual ad",
      "blister pack",
      "hard light"
    ],
    "stylePrompt": "Conceptual product photograph: a shiny foil blister pack whose clear capsules hold real fruit slices and juice instead of pills, hard sunlight, crisp deep-blue shadows, a few whole fruits at the edge, diagonal composition. No watermark, no real brand logo.",
    "exampleSubject": "vỉ thuốc chứa những lát gừng và mật ong"
  },
  {
    "id": "gp-mon-an-bung",
    "ngayThem": "2026-12-25",
    "tag": "@mon-an-bung",
    "nameVi": "Món Ăn Bung Lơ Lửng",
    "nameEn": "Exploding Levitation Food",
    "category": "image",
    "subCategory": "Quảng cáo & sản phẩm",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/product-food/food-salad-explosion.png",
    "previewUrl": "/anh-mau/gpt/gp-mon-an-bung.webp",
    "biaUrl": "/anh-nho/gp-mon-an-bung.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Rau, cà chua, ô liu và phô mai bay lơ lửng phía trên tô đen, đứng yên giữa không trung, nền kem ấm.",
    "tuKhoaVi": [
      "đồ ăn",
      "lơ lửng",
      "nguyên liệu",
      "bung",
      "quảng cáo"
    ],
    "bestFor": [
      "Thực đơn quán ăn",
      "Giới thiệu nguyên liệu",
      "Ảnh bìa giao đồ ăn"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "2:3",
    "keywords": [
      "levitation food",
      "frozen motion",
      "ingredients"
    ],
    "stylePrompt": "Levitating food photograph: every ingredient of the dish frozen in mid-air above the bowl in a rising column, tiny droplets, razor-sharp detail, warm cream backdrop, soft studio light, wooden stand. No watermark, no real brand logo.",
    "exampleSubject": "tô bún bò với rau, thịt, chanh bay lên"
  },
  {
    "id": "gp-bao-bi-toi-gian",
    "ngayThem": "2026-12-25",
    "tag": "@bao-bi-toi-gian",
    "nameVi": "Bao Bì Hộp Tối Giản",
    "nameEn": "Minimal Box Packaging",
    "category": "image",
    "subCategory": "Quảng cáo & sản phẩm",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/product-food/product-dieline-box.png",
    "previewUrl": "/anh-mau/gpt/gp-bao-bi-toi-gian.webp",
    "biaUrl": "/anh-nho/gp-bao-bi-toi-gian.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Hộp giấy đứng một mình trên nền kem, mặt trước chỉ có tên và hình lá xanh chồng lớp, cạnh hộp là bảng thông tin.",
    "tuKhoaVi": [
      "bao bì",
      "hộp giấy",
      "tối giản",
      "trà",
      "thiết kế"
    ],
    "bestFor": [
      "Mẫu hộp sản phẩm",
      "Trình khách duyệt bao bì",
      "Ảnh sàn thương mại"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "2:3",
    "keywords": [
      "packaging mockup",
      "minimal box",
      "natural product"
    ],
    "stylePrompt": "Minimal packaging mockup: single standing carton on a seamless cream background, large calm front with brand name and one translucent organic shape, detailed information panel on the side face, soft shadow, three-quarter view. No watermark, no real brand logo.",
    "exampleSubject": "hộp trà sen Tây Hồ"
  },
  {
    "id": "gp-anh-that-thanh-hinh-phang",
    "ngayThem": "2026-12-25",
    "tag": "@anh-that-thanh-hinh-phang",
    "nameVi": "Ảnh Thật Hóa Hình Phẳng",
    "nameEn": "Photo-to-Pictogram Split",
    "category": "image",
    "subCategory": "Áp phích & in ấn",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/typography-posters/alpine-mark.png",
    "previewUrl": "/anh-mau/gpt/gp-anh-that-thanh-hinh-phang.webp",
    "biaUrl": "/anh-nho/gp-anh-that-thanh-hinh-phang.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Nửa trên là ảnh cáp treo đỏ trước núi tuyết, nửa dưới là đúng cảnh ấy rút thành vài hình phẳng; dây cáp nối hai nửa.",
    "tuKhoaVi": [
      "so sánh",
      "tối giản",
      "biểu tượng",
      "hai nửa",
      "áp phích"
    ],
    "bestFor": [
      "Kể quá trình thiết kế logo",
      "Áp phích du lịch",
      "Trước và sau"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "2:3",
    "keywords": [
      "photo to icon",
      "split composition",
      "flat pictogram"
    ],
    "stylePrompt": "Two-part poster: top half a crisp real photograph, bottom half the exact same scene reduced to a few flat geometric shapes in matching colours, one line continues across both halves, cream lower background. No watermark, no real brand logo.",
    "exampleSubject": "thuyền thúng ngoài biển thành biểu tượng"
  },
  {
    "id": "gp-hinh-bai-bao",
    "ngayThem": "2026-12-25",
    "tag": "@hinh-bai-bao",
    "nameVi": "Hình Minh Họa Bài Báo Khoa Học",
    "nameEn": "Academic Paper Figure",
    "category": "image",
    "subCategory": "Sơ đồ & đồ họa thông tin",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/research-paper-figures/agent-architecture.png",
    "previewUrl": "/anh-mau/gpt/gp-hinh-bai-bao.webp",
    "biaUrl": "/anh-nho/gp-hinh-bai-bao.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Sơ đồ nền trắng nét mảnh như trong bài báo: khối lục giác, mũi tên đánh số, màu nhạt, dưới cùng là ví dụ từng bước.",
    "tuKhoaVi": [
      "khoa học",
      "sơ đồ",
      "bài báo",
      "hệ thống",
      "quy trình"
    ],
    "bestFor": [
      "Báo cáo kỹ thuật",
      "Giải thích hệ thống",
      "Luận văn"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "3:2",
    "keywords": [
      "academic figure",
      "system diagram",
      "vector"
    ],
    "stylePrompt": "Publication-style system figure: white background, thin outlined boxes and hexagons in pale tints, numbered arrows between columns, small line icons, serif title, worked example strip along the bottom, no shadows. No watermark, no real brand logo.",
    "exampleSubject": "sơ đồ quy trình xử lý đơn hàng tự động"
  },
  {
    "id": "gp-mat-cat-dia-chat",
    "ngayThem": "2026-12-25",
    "tag": "@mat-cat-dia-chat",
    "nameVi": "Mặt Cắt Lòng Đất",
    "nameEn": "Geological Cross-Section",
    "category": "image",
    "subCategory": "Sơ đồ & đồ họa thông tin",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/scientific-educational/geological-strata-cross-section.png",
    "previewUrl": "/anh-mau/gpt/gp-mat-cat-dia-chat.webp",
    "biaUrl": "/anh-nho/gp-mat-cat-dia-chat.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Phía trên là hẻm núi và dòng sông, phía dưới đất bị cắt đứng lộ từng lớp đá, hóa thạch, mạch nước, có thước đo sâu.",
    "tuKhoaVi": [
      "lòng đất",
      "mặt cắt",
      "địa chất",
      "lớp",
      "giáo dục"
    ],
    "bestFor": [
      "Giáo dục",
      "Giải thích móng nhà, giếng",
      "Khoáng sản"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "cross-section",
      "strata",
      "educational illustration"
    ],
    "stylePrompt": "Geological cross-section illustration: realistic landscape on top, ground sliced vertically to reveal textured rock layers, fossils and water, depth scale at the left, label tags with thin leader lines, vintage textbook title. No watermark, no real brand logo.",
    "exampleSubject": "các lớp đất dưới một vườn cà phê"
  },
  {
    "id": "gp-ap-phich-giai-phau",
    "ngayThem": "2026-12-25",
    "tag": "@ap-phich-giai-phau",
    "nameVi": "Áp Phích Giải Phẫu Cổ Điển",
    "nameEn": "Vintage Anatomy Chart",
    "category": "image",
    "subCategory": "Sơ đồ & đồ họa thông tin",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/scientific-educational/human-anatomy-muscular-poster.png",
    "previewUrl": "/anh-mau/gpt/gp-ap-phich-giai-phau.webp",
    "biaUrl": "/anh-nho/gp-ap-phich-giai-phau.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Hai hình cơ thể trước và sau lộ cơ đỏ vẽ tỉ mỉ trên giấy kem, đường chỉ tên mảnh, viền hoa văn như tranh treo phòng khám.",
    "tuKhoaVi": [
      "giải phẫu",
      "cơ thể",
      "y khoa",
      "cổ điển",
      "tranh treo"
    ],
    "bestFor": [
      "Phòng khám, phòng tập",
      "Dạy học",
      "Giải thích sức khỏe"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "anatomy chart",
      "medical illustration",
      "vintage poster"
    ],
    "stylePrompt": "Vintage anatomical wall chart: precise front and back figures showing muscles in red watercolour tones, fine leader lines with names, cream paper, slim ornamental border, serif title, small legend at the bottom. No watermark, no real brand logo.",
    "exampleSubject": "các nhóm cơ dùng khi bê đồ nặng"
  },
  {
    "id": "gp-bang-tuan-hoan",
    "ngayThem": "2026-12-25",
    "tag": "@bang-tuan-hoan",
    "nameVi": "Bảng Ô Phát Sáng Nền Đen",
    "nameEn": "Glowing Grid Table",
    "category": "image",
    "subCategory": "Sơ đồ & đồ họa thông tin",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/scientific-educational/periodic-table-spectral-variant.png",
    "previewUrl": "/anh-mau/gpt/gp-bang-tuan-hoan.webp",
    "biaUrl": "/anh-nho/gp-bang-tuan-hoan.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Bảng tuần hoàn trên nền xanh đen, mỗi nhóm một màu dạ quang, ô viền sáng có ký hiệu to, chú thích xếp cột trái.",
    "tuKhoaVi": [
      "bảng",
      "phân loại",
      "phát sáng",
      "khoa học",
      "lưới ô"
    ],
    "bestFor": [
      "Bảng phân loại sản phẩm",
      "Giáo dục",
      "Áp phích tra cứu"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "periodic table",
      "neon grid",
      "classification"
    ],
    "stylePrompt": "Glowing classification table on near-black navy: periodic-table layout of small bordered tiles, each family in its own neon hue, big symbol and tiny data in every tile, legend cards on the left with mini graphs. No watermark, no real brand logo.",
    "exampleSubject": "bảng tuần hoàn các loại gia vị Việt"
  },
  {
    "id": "gp-cay-pha-he",
    "ngayThem": "2026-12-25",
    "tag": "@cay-pha-he",
    "nameVi": "Cây Phả Hệ Tỏa Tròn",
    "nameEn": "Radial Family Tree Poster",
    "category": "image",
    "subCategory": "Sơ đồ & đồ họa thông tin",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/scientific-educational/tree-of-life-phylogeny-poster.png",
    "previewUrl": "/anh-mau/gpt/gp-cay-pha-he.webp",
    "biaUrl": "/anh-nho/gp-cay-pha-he.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Từ một vòng tròn giữa trang, các nhánh cây vẽ mực tỏa ra bốn phía, mỗi nhánh một màu và mang sinh vật nhỏ ở ngọn.",
    "tuKhoaVi": [
      "phả hệ",
      "cây",
      "nguồn gốc",
      "nhánh",
      "sinh vật"
    ],
    "bestFor": [
      "Gia phả",
      "Lịch sử dòng sản phẩm",
      "Giáo dục sinh học"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "phylogeny",
      "radial tree",
      "botanical illustration"
    ],
    "stylePrompt": "Radial family-tree poster: one origin circle in the centre, organic ink branches spreading in all directions, each branch in its own muted colour with tiny detailed creatures at the tips, vintage natural-history style, cream paper. No watermark, no real brand logo.",
    "exampleSubject": "cây phả hệ các món bún Việt Nam"
  },
  {
    "id": "gp-xam-cham-den",
    "ngayThem": "2026-12-25",
    "tag": "@xam-cham-den",
    "nameVi": "Hình Xăm Chấm Đen Siêu Thực",
    "nameEn": "Dark Dotwork Tattoo Design",
    "category": "image",
    "subCategory": "Vẽ tay & hội họa",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/tattoo-design/dark-surrealist-moth-cathedral.png",
    "previewUrl": "/anh-mau/gpt/gp-xam-cham-den.webp",
    "biaUrl": "/anh-nho/gp-xam-cham-den.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Bướm đêm đối xứng, thân là nhà thờ gothic, hoa hồng đen và mặt trăng; tô bóng bằng hàng nghìn chấm mực.",
    "tuKhoaVi": [
      "hình xăm",
      "chấm mực",
      "bướm đêm",
      "đối xứng",
      "huyền bí"
    ],
    "bestFor": [
      "Mẫu xăm",
      "Bìa nhạc rock",
      "In áo"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "2:3",
    "keywords": [
      "blackwork",
      "dotwork",
      "gothic surrealism"
    ],
    "stylePrompt": "Blackwork tattoo design: perfectly symmetrical moth merged with gothic cathedral, roses and moon phases, shading made only of fine ink dots, hairline sacred-geometry circles, muted violet accents, off-white paper. No watermark, no real brand logo.",
    "exampleSubject": "con cú ôm chiếc đồng hồ cổ"
  },
  {
    "id": "gp-xam-lung-nhat",
    "ngayThem": "2026-12-25",
    "tag": "@xam-lung-nhat",
    "nameVi": "Hình Xăm Kín Lưng Kiểu Nhật",
    "nameEn": "Japanese Full-Back Tattoo",
    "category": "image",
    "subCategory": "Vẽ tay & hội họa",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/tattoo-design/japanese-traditional-dragon-koi.png",
    "previewUrl": "/anh-mau/gpt/gp-xam-lung-nhat.webp",
    "biaUrl": "/anh-nho/gp-xam-lung-nhat.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Khuôn hình lưng người phủ kín rồng xanh, cá chép cam, lá phong đỏ và sóng cuộn, viền đen dày trên giấy nâu.",
    "tuKhoaVi": [
      "hình xăm",
      "rồng",
      "cá chép",
      "Nhật",
      "sóng"
    ],
    "bestFor": [
      "Mẫu xăm",
      "In áo khoác",
      "Bao bì rượu, bia"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "2:3",
    "keywords": [
      "irezumi",
      "dragon and koi",
      "back piece"
    ],
    "stylePrompt": "Traditional Japanese full-back tattoo sheet: body-shaped layout filled edge to edge with dragon, koi, maple leaves and finger waves, bold black outlines, limited green, orange and indigo palette, tan paper. No watermark, no real brand logo.",
    "exampleSubject": "hổ và cây trúc phủ kín lưng"
  },
  {
    "id": "gp-xe-trong-suot",
    "ngayThem": "2026-12-25",
    "tag": "@xe-trong-suot",
    "nameVi": "Xe Trong Suốt Lộ Máy Bên Trong",
    "nameEn": "Transparent Car Cutaway",
    "category": "image",
    "subCategory": "Quảng cáo & sản phẩm",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/technical-illustration/car-powertrain-transparent-cutaway.png",
    "previewUrl": "/anh-mau/gpt/gp-xe-trong-suot.webp",
    "biaUrl": "/anh-nho/gp-xe-trong-suot.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Xe thể thao nhìn ngang, vỏ xám trong mờ để lộ động cơ, pin và dây cam xanh, nền đen có số liệu và chú thích nhỏ.",
    "tuKhoaVi": [
      "ô tô",
      "trong suốt",
      "động cơ",
      "kỹ thuật",
      "thông số"
    ],
    "bestFor": [
      "Giới thiệu xe, máy",
      "Giải thích công nghệ bên trong",
      "Trang thông số"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "3:2",
    "keywords": [
      "transparent cutaway",
      "x-ray body",
      "technical infographic"
    ],
    "stylePrompt": "Technical product infographic: side view of a car with semi-transparent smoked body revealing engine, battery pack and colour-coded cables, near-black studio background, thin white labels, large headline specs on top, small icon notes below. No watermark, no real brand logo.",
    "exampleSubject": "máy lọc nước nhìn xuyên vỏ"
  },
  {
    "id": "gp-ap-phich-hanh-trinh",
    "ngayThem": "2026-12-25",
    "tag": "@ap-phich-hanh-trinh",
    "nameVi": "Áp Phích Hành Trình Vận Động Viên",
    "nameEn": "Athlete Journey Montage Poster",
    "category": "image",
    "subCategory": "Áp phích & in ấn",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/typography-posters/athlete-journey-poster-aya-navarro.png",
    "previewUrl": "/anh-mau/gpt/gp-ap-phich-hanh-trinh.webp",
    "biaUrl": "/anh-nho/gp-ap-phich-hanh-trinh.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Vận động viên quay lưng ở giữa, quanh là khoảnh khắc từ bé tới lúc nâng cúp, mốc năm chạy dọc, chữ to như phim.",
    "tuKhoaVi": [
      "thể thao",
      "hành trình",
      "ghép ảnh",
      "cảm hứng",
      "mốc thời gian"
    ],
    "bestFor": [
      "Câu chuyện thành công",
      "Kỷ niệm công ty",
      "Giải đấu"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "2:3",
    "keywords": [
      "sports poster",
      "montage",
      "timeline"
    ],
    "stylePrompt": "Cinematic sports montage poster: athlete seen from behind in the centre, smaller scenes from childhood to victory blended around, vertical year timeline on the left, distressed bold typography, navy and gold grading, dust and light particles. No watermark, no real brand logo.",
    "exampleSubject": "hành trình của cô chủ xưởng may từ một chiếc máy khâu"
  },
  {
    "id": "gp-thanh-pho-trong-dong-song",
    "ngayThem": "2026-12-25",
    "tag": "@thanh-pho-trong-dong-song",
    "nameVi": "Thành Phố Uốn Trong Dòng Sông",
    "nameEn": "City Inside a River Curve",
    "category": "image",
    "subCategory": "Áp phích & in ấn",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/typography-posters/boston-poster.png",
    "previewUrl": "/anh-mau/gpt/gp-thanh-pho-trong-dong-song.webp",
    "biaUrl": "/anh-nho/gp-thanh-pho-trong-dong-song.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Nền kem trống, một dải uốn hình chữ S chứa cả thành phố, cầu và thuyền, cuối dải tan thành sông có người chèo.",
    "tuKhoaVi": [
      "thành phố",
      "dòng sông",
      "du lịch",
      "áp phích",
      "uốn lượn"
    ],
    "bestFor": [
      "Áp phích du lịch",
      "Lễ hội thành phố",
      "Bìa lịch"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "2:3",
    "keywords": [
      "double exposure city",
      "S-curve",
      "travel poster"
    ],
    "stylePrompt": "Elegant travel poster: a single S-shaped ribbon on an empty cream page contains a detailed painted city, bridges and gardens, the ribbon dissolves into a river with a small rower at the bottom, tall condensed serif title. No watermark, no real brand logo.",
    "exampleSubject": "thành phố Huế trong dòng sông Hương"
  },
  {
    "id": "gp-to-roi-chu-no",
    "ngayThem": "2026-12-25",
    "tag": "@to-roi-chu-no",
    "nameVi": "Tờ Rơi Chữ Nổ Kín Trang",
    "nameEn": "Maximal Explosive Flyer",
    "category": "image",
    "subCategory": "Áp phích & in ấn",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/typography-posters/japanese-pachinko-flyer.png",
    "previewUrl": "/anh-mau/gpt/gp-to-roi-chu-no.webp",
    "biaUrl": "/anh-nho/gp-to-roi-chu-no.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Chữ vàng đỏ dập nổi phóng to, tia lửa, đá quý và khung sản phẩm chen kín, không chừa khoảng trống nào.",
    "tuKhoaVi": [
      "tờ rơi",
      "khuyến mãi",
      "chữ nổi",
      "rực rỡ",
      "kín trang"
    ],
    "bestFor": [
      "Khai trương, xả hàng",
      "Khuyến mãi lớn",
      "Bài đăng gây chú ý"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "3:4",
    "keywords": [
      "maximalist flyer",
      "gold 3D type",
      "Japanese ad"
    ],
    "stylePrompt": "Maximalist Japanese-style promo flyer: huge embossed gold and red 3D lettering with sparks and gems, date in giant numerals, packed product panels, clashing saturated colours, zero empty space, glossy print. No watermark, no real brand logo.",
    "exampleSubject": "xả kho cuối năm của tiệm điện máy"
  },
  {
    "id": "gp-chu-nhu-cong-trinh",
    "ngayThem": "2026-12-25",
    "tag": "@chu-nhu-cong-trinh",
    "nameVi": "Chữ Khổng Lồ Như Công Trình",
    "nameEn": "Monumental Letter Architecture",
    "category": "image",
    "subCategory": "Áp phích & in ấn",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/typography-posters/light-well.png",
    "previewUrl": "/anh-mau/gpt/gp-chu-nhu-cong-trinh.webp",
    "biaUrl": "/anh-nho/gp-chu-nhu-cong-trinh.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Một chữ đỏ dựng đứng to như tòa nhà giữa sân trống, bóng đổ dài, người mặc đồ đen bé xíu đi ngang.",
    "tuKhoaVi": [
      "chữ",
      "khổng lồ",
      "công trình",
      "tối giản",
      "bóng đổ"
    ],
    "bestFor": [
      "Áp phích sự kiện",
      "Bìa sách",
      "Tên thương hiệu"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "3:4",
    "keywords": [
      "typographic architecture",
      "monumental",
      "minimal poster"
    ],
    "stylePrompt": "Minimal typographic poster: one single character built as a colossal red concrete monument standing on an empty pale plaza, low sun casting a long shadow, one tiny walking figure for scale, vast empty sky, small caption in the corner. No watermark, no real brand logo.",
    "exampleSubject": "chữ Tết dựng như cổng làng"
  },
  {
    "id": "gp-bia-truyen-vien-tuong",
    "ngayThem": "2026-12-25",
    "tag": "@bia-truyen-vien-tuong",
    "nameVi": "Bìa Truyện Viễn Tưởng Thập Niên 50",
    "nameEn": "Vintage Pulp Sci-Fi Cover",
    "category": "image",
    "subCategory": "Áp phích & in ấn",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/typography-posters/pulp-scifi-cover.png",
    "previewUrl": "/anh-mau/gpt/gp-bia-truyen-vien-tuong.webp",
    "biaUrl": "/anh-nho/gp-bia-truyen-vien-tuong.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Phi hành gia áo đỏ đứng trước quái vật xúc tu, tên lửa phụt lửa và hành tinh có vành, giấy sờn, chữ đỏ vàng dưới chân.",
    "tuKhoaVi": [
      "viễn tưởng",
      "bìa cổ",
      "quái vật",
      "tên lửa",
      "hoài cổ"
    ],
    "bestFor": [
      "Bìa podcast",
      "Sự kiện hóa trang",
      "Quảng cáo hoài cổ"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "3:4",
    "keywords": [
      "pulp magazine",
      "retro sci-fi",
      "gouache"
    ],
    "stylePrompt": "1950s pulp science-fiction cover painting: dramatic gouache scene with astronaut, tentacled creature, rocket and ringed planet, purple sky, worn paper edges and creases, bold red and yellow sensational headlines. No watermark, no real brand logo.",
    "exampleSubject": "anh shipper gặp quái vật ngoài không gian"
  },
  {
    "id": "gp-ap-phich-cat-giay-goc-canh",
    "ngayThem": "2026-12-25",
    "tag": "@ap-phich-cat-giay-goc-canh",
    "nameVi": "Áp Phích Hồi Hộp Cắt Giấy",
    "nameEn": "Jagged Cut-Paper Thriller Poster",
    "category": "image",
    "subCategory": "Áp phích & in ấn",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/typography-posters/saul-bass-sunburst.png",
    "previewUrl": "/anh-mau/gpt/gp-ap-phich-cat-giay-goc-canh.webp",
    "biaUrl": "/anh-nho/gp-ap-phich-cat-giay-goc-canh.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Ba màu đen, đỏ, kem: bóng người đỏ chạy trên dốc xé răng cưa, một con mắt vàng nhìn xuống, chữ cắt lệch.",
    "tuKhoaVi": [
      "cắt giấy",
      "phim hồi hộp",
      "bóng người",
      "ba màu",
      "thập niên 50"
    ],
    "bestFor": [
      "Bìa truyện trinh thám",
      "Mở đầu series",
      "Áp phích kịch"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "3:4",
    "keywords": [
      "mid-century film poster",
      "paper cutout",
      "thriller"
    ],
    "stylePrompt": "Mid-century thriller poster: jagged hand-cut paper shapes in only black, red and cream, falling silhouette with a long shadow, single staring eye, crooked hand-cut lettering, flat print with slight grain. No watermark, no real brand logo.",
    "exampleSubject": "vụ án mất trộm trong tiệm vàng"
  },
  {
    "id": "gp-ap-phich-phim-gia-tuong",
    "ngayThem": "2026-12-25",
    "tag": "@ap-phich-phim-gia-tuong",
    "nameVi": "Áp Phích Phim Giả Tưởng Dưới Biển",
    "nameEn": "Epic Fantasy Movie Poster",
    "category": "image",
    "subCategory": "Áp phích & in ấn",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/typography-posters/spanish-fantasy-mobile-poster.png",
    "previewUrl": "/anh-mau/gpt/gp-ap-phich-phim-gia-tuong.webp",
    "biaUrl": "/anh-nho/gp-ap-phich-phim-gia-tuong.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Cô gái quay lưng trên bậc đá nhìn thành phố chìm dưới biển, tia sáng xanh ngọc rọi xuống, tên phim chữ vàng cổ.",
    "tuKhoaVi": [
      "áp phích phim",
      "giả tưởng",
      "đáy biển",
      "hoành tráng",
      "chữ vàng"
    ],
    "bestFor": [
      "Ra mắt phim, series",
      "Quảng cáo kiểu trailer",
      "Bìa truyện"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "3:4",
    "keywords": [
      "movie poster",
      "fantasy",
      "underwater city"
    ],
    "stylePrompt": "Epic fantasy movie poster: lone figure from behind facing a vast glowing sunken city, teal volumetric light rays, tiny fish and particles, strong depth, ornate gold serif title in the lower third, small credit block. No watermark, no real brand logo.",
    "exampleSubject": "cô gái trước cung điện chìm dưới vịnh Hạ Long"
  },
  {
    "id": "gp-anh-trong-chu",
    "ngayThem": "2026-12-25",
    "tag": "@anh-trong-chu",
    "nameVi": "Ảnh Thật Lồng Trong Chữ",
    "nameEn": "Photo Inside Giant Type",
    "category": "image",
    "subCategory": "Áp phích & in ấn",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/typography-posters/swell-type.png",
    "previewUrl": "/anh-mau/gpt/gp-anh-trong-chu.webp",
    "biaUrl": "/anh-nho/gp-anh-trong-chu.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Bốn chữ cái cao kín trang làm cửa sổ nhìn ra ảnh biển xanh, người lướt sóng và bọt nước tràn ra ngoài nét chữ.",
    "tuKhoaVi": [
      "chữ lớn",
      "lồng ảnh",
      "biển",
      "áp phích",
      "mùa hè"
    ],
    "bestFor": [
      "Tên sự kiện",
      "Áp phích du lịch",
      "Ảnh bìa kênh"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "3:4",
    "keywords": [
      "type as window",
      "photo clipping",
      "summer poster"
    ],
    "stylePrompt": "Typographic poster: giant condensed sans-serif letters filling the page act as a window onto one real photograph, the main subject and splash break out over the letter edges, cream background, two-tone upper part. No watermark, no real brand logo.",
    "exampleSubject": "chữ ĐÀ LẠT chứa đồi thông trong sương"
  },
  {
    "id": "gp-bo-thanh-phan-giao-dien",
    "ngayThem": "2026-12-25",
    "tag": "@bo-thanh-phan-giao-dien",
    "nameVi": "Bộ Thành Phần Giao Diện",
    "nameEn": "UI Component Sheet",
    "category": "image",
    "subCategory": "Sơ đồ & đồ họa thông tin",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/uiux-mockups/design-system-component-card-set.png",
    "previewUrl": "/anh-mau/gpt/gp-bo-thanh-phan-giao-dien.webp",
    "biaUrl": "/anh-nho/gp-bo-thanh-phan-giao-dien.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Trang trắng gọn xếp đủ nút bấm, ô nhập, thẻ giá, nhãn, công tắc và cỡ chữ của một ứng dụng, thêm hàng màu ở góc.",
    "tuKhoaVi": [
      "giao diện",
      "nút bấm",
      "ứng dụng",
      "thiết kế",
      "hệ thống"
    ],
    "bestFor": [
      "Trình thiết kế ứng dụng",
      "Đồng bộ web",
      "Đưa AI làm giao diện"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "1:1",
    "keywords": [
      "design system",
      "UI kit",
      "component library"
    ],
    "stylePrompt": "Clean design system sheet on white: grouped UI components (buttons with states, inputs, toggles, tabs, pricing cards, alerts, avatars), type scale samples, small palette row, consistent rounded corners and spacing. No watermark, no real brand logo.",
    "exampleSubject": "bộ giao diện cho ứng dụng đặt món"
  },
  {
    "id": "gp-man-hinh-ung-dung",
    "ngayThem": "2026-12-25",
    "tag": "@man-hinh-ung-dung",
    "nameVi": "Màn Hình Ứng Dụng Trên Điện Thoại",
    "nameEn": "Mobile App Screen Mockup",
    "category": "image",
    "subCategory": "Sơ đồ & đồ họa thông tin",
    "sourceRepo": "wuyoscar/GPT-Image2-Skill",
    "sourceUrl": "https://github.com/wuyoscar/GPT-Image2-Skill/blob/a43ac26e6bd26bd58fafefa49e789321c68192f4/docs/uiux-mockups/mobile-budgeting-app-neobank.png",
    "previewUrl": "/anh-mau/gpt/gp-man-hinh-ung-dung.webp",
    "biaUrl": "/anh-nho/gp-man-hinh-ung-dung.webp",
    "isAnimatedDemo": false,
    "summaryVi": "Điện thoại viền đen trên nền trắng, màn hình có số dư to, ba ô tóm tắt, biểu đồ cột và danh sách giao dịch.",
    "tuKhoaVi": [
      "ứng dụng",
      "điện thoại",
      "giao diện",
      "tài chính",
      "màn hình"
    ],
    "bestFor": [
      "Giới thiệu ứng dụng",
      "Trình nhà đầu tư",
      "Ảnh cửa hàng ứng dụng"
    ],
    "compatibleTools": [
      "GPT Image",
      "Nano Banana",
      "Google Flow",
      "Grok",
      "Midjourney"
    ],
    "aspectRatio": "2:3",
    "keywords": [
      "app mockup",
      "fintech UI",
      "iOS style"
    ],
    "stylePrompt": "Mobile app screen mockup: front-facing phone on white, airy interface with one big number on top, three summary chips, simple bar chart with one highlighted bar, transaction list and bottom tab bar, navy and mint accents. No watermark, no real brand logo.",
    "exampleSubject": "ứng dụng theo dõi đơn hàng cho shop nhỏ"
  }
];
