import type { StyleItem } from './styles.ts';

/**
 * 14 mẫu Ảnh AI và 6 mẫu Video AI `pt-*` lấy từ prompts.chat.
 * Chỉ dùng ảnh, clip do công cụ của trang tạo ra (CC0); ảnh người dùng tự tải lên thì không rõ quyền nên không lấy.
 * Nguồn từng mẫu: public/anh-mau/prompts-chat/NGUON.md và public/demos/prompts-chat/NGUON.md.
 */
export const MAU_PROMPTS_CHAT_ANH: StyleItem[] = [
  {
    "id": "pt-giay-cuon",
    "tag": "@pt-giay-cuon",
    "nameVi": "Tranh Giấy Cuốn Từng Sợi",
    "nameEn": "Paper Quilling",
    "category": "image",
    "subCategory": "3D & thủ công",
    "sourceRepo": "f/prompts.chat",
    "sourceUrl": "https://prompts.chat/prompts/cmv4xykt30001js063q3rqljo_paper-quilling-portrait-of-a-hummingbird-and-hibiscus",
    "previewUrl": "/anh-mau/prompts-chat/pt-giay-cuon.webp",
    "biaUrl": "/anh-nho/pt-giay-cuon.webp",
    "isAnimatedDemo": false,
    "ngayThem": "2026-12-26",
    "summaryVi": "Chim ruồi và hoa dâm bụt ghép từ hàng nghìn dải giấy mảnh cuộn tròn, dựng cạnh trên nền trắng, đổ bóng nhẹ.",
    "bestFor": [
      "Thiệp, quà tặng thủ công",
      "Mỹ phẩm hoa cỏ",
      "Ngày lễ, 8/3, 20/10"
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
      "paper quilling",
      "rolled paper strips",
      "handmade card"
    ],
    "tuKhoaVi": [
      "giấy cuốn",
      "giấy xoắn",
      "thủ công",
      "hoa",
      "chim",
      "thiệp",
      "quilling"
    ],
    "stylePrompt": "Handmade paper quilling artwork photographed from slightly above: the subject built entirely from thin coloured paper strips standing on edge, rolled into coils, teardrops and flowing parallel lines, visible paper edges, small soft shadows between the strips, plain off-white card background, clean soft studio light. No watermark, no signature, no logo.",
    "exampleSubject": "bó sen hồng và chai tinh dầu ghép từ dải giấy cuốn"
  },
  {
    "id": "pt-phap-lam",
    "tag": "@pt-phap-lam",
    "nameVi": "Pháp Lam Viền Chỉ Vàng",
    "nameEn": "Cloisonné Enamel",
    "category": "image",
    "subCategory": "3D & thủ công",
    "sourceRepo": "f/prompts.chat",
    "sourceUrl": "https://prompts.chat/prompts/cmv7rrjmu0004jw06v00b55o7_cloisonn-enamel-dish-of-two-cranes-over-a-mountain-lake",
    "previewUrl": "/anh-mau/prompts-chat/pt-phap-lam.webp",
    "biaUrl": "/anh-nho/pt-phap-lam.webp",
    "isAnimatedDemo": false,
    "ngayThem": "2026-12-26",
    "summaryVi": "Đĩa men bóng màu xanh lam sâu, đôi hạc và núi ngăn từng ô bằng sợi vàng mảnh, đặt trên vải tối.",
    "bestFor": [
      "Quà biếu cao cấp",
      "Trang sức, đồ sứ",
      "Hộp trà, bánh trung thu"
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
      "cloisonne",
      "enamel",
      "gold wire",
      "luxury craft"
    ],
    "tuKhoaVi": [
      "pháp lam",
      "men màu",
      "viền vàng",
      "sang trọng",
      "á đông",
      "đĩa",
      "quà biếu",
      "hạc"
    ],
    "stylePrompt": "Cloisonne enamel object: every shape outlined by thin raised gold wire and filled with glossy, slightly pooled enamel, deep cobalt, turquoise and small coral accents, ornate patterned gold rim, resting on dark draped fabric, single soft studio light with crisp highlights on the glaze. No watermark, no signature, no logo.",
    "exampleSubject": "hộp trà pháp lam vẽ sen và chim công"
  },
  {
    "id": "pt-len-choc",
    "tag": "@pt-len-choc",
    "nameVi": "Thú Len Chọc Kim Mịn Lông",
    "nameEn": "Needle-Felted Wool",
    "category": "image",
    "subCategory": "3D & thủ công",
    "sourceRepo": "f/prompts.chat",
    "sourceUrl": "https://prompts.chat/prompts/cmv6cakn50001l506zb1vjakv_needle-felted-wool-red-panda-on-a-mossy-branch",
    "previewUrl": "/anh-mau/prompts-chat/pt-len-choc.webp",
    "biaUrl": "/anh-nho/pt-len-choc.webp",
    "isAnimatedDemo": false,
    "ngayThem": "2026-12-26",
    "summaryVi": "Gấu trúc đỏ làm từ sợi len chọc kim, bề mặt xù mịn không thấy mũi đan, ngồi cạnh cành rêu trên bàn thợ.",
    "bestFor": [
      "Đồ chơi, quà cho bé",
      "Linh vật thương hiệu",
      "Đồ thủ công"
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
      "needle felting",
      "wool sculpture",
      "soft toy"
    ],
    "tuKhoaVi": [
      "len chọc",
      "nỉ",
      "len",
      "thú nhỏ",
      "thủ công",
      "dễ thương",
      "đồ chơi",
      "linh vật"
    ],
    "stylePrompt": "Needle-felted wool sculpture: the subject shaped from densely poked wool fibres, soft matte fuzzy surface with fine stray hairs, no knitting stitches, glossy bead eyes, sitting on a craft table with a few tools blurred behind, soft window light from the side, shallow depth of field. No watermark, no signature, no logo.",
    "exampleSubject": "chú trâu con bằng len chọc ngồi cạnh gói cà phê"
  },
  {
    "id": "pt-may-dong-ho",
    "tag": "@pt-may-dong-ho",
    "nameVi": "Con Vật Máy Đồng Hồ Bằng Đồng",
    "nameEn": "Clockwork Brass Creature",
    "category": "image",
    "subCategory": "3D & thủ công",
    "sourceRepo": "f/prompts.chat",
    "sourceUrl": "https://prompts.chat/prompts/cmuvoorro0001nu05ijipuw75_clockwork-hummingbird-drinking-from-a-brass-flower",
    "previewUrl": "/anh-mau/prompts-chat/pt-may-dong-ho.webp",
    "biaUrl": "/anh-nho/pt-may-dong-ho.webp",
    "isAnimatedDemo": false,
    "ngayThem": "2026-12-26",
    "summaryVi": "Chim ruồi ráp từ bánh răng, đồng thau và men màu, mắt đá xanh, hút mật bông hoa kim loại trên nền hồng mờ.",
    "bestFor": [
      "Đồng hồ, trang sức",
      "Đồ công nghệ tinh xảo",
      "Bìa truyện giả tưởng"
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
      "clockwork",
      "steampunk",
      "brass and enamel",
      "macro"
    ],
    "tuKhoaVi": [
      "đồng hồ",
      "bánh răng",
      "đồng thau",
      "cơ khí",
      "steampunk",
      "trang sức",
      "tinh xảo"
    ],
    "stylePrompt": "Macro photograph of a delicate clockwork creature made of polished brass, tiny visible gears and coloured enamel plates, gemstone eyes, thin metal feathers or limbs, interacting with a flower made of the same warm metal, smooth blurred pastel background, soft studio light, very shallow depth of field, extremely fine metal detail. No watermark, no signature, no logo.",
    "exampleSubject": "chuồn chuồn bằng đồng đậu trên mặt đồng hồ"
  },
  {
    "id": "pt-tiem-nho-cat-mo",
    "tag": "@pt-tiem-nho-cat-mo",
    "nameVi": "Mô Hình Tiệm Nhỏ Cắt Mở",
    "nameEn": "Cutaway Shop Diorama",
    "category": "image",
    "subCategory": "3D & thủ công",
    "sourceRepo": "f/prompts.chat",
    "sourceUrl": "https://prompts.chat/prompts/cmuxrkyah0001qb06gk8lvkbf_isometric-cozy-corner-bakery-at-dawn-3d-diorama",
    "previewUrl": "/anh-mau/prompts-chat/pt-tiem-nho-cat-mo.webp",
    "biaUrl": "/anh-nho/pt-tiem-nho-cat-mo.webp",
    "isAnimatedDemo": false,
    "ngayThem": "2026-12-26",
    "summaryVi": "Tiệm bánh hai tầng nhìn chéo từ trên, cắt mở tường thấy lò nướng, quầy và người thợ, đặt gọn trên một miếng đế.",
    "bestFor": [
      "Giới thiệu cửa hàng, quán",
      "Khai trương",
      "Kể quy trình trong tiệm"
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
      "isometric diorama",
      "cutaway shop",
      "miniature store"
    ],
    "tuKhoaVi": [
      "mô hình",
      "cửa hàng",
      "tiệm bánh",
      "quán",
      "nhìn chéo",
      "isometric",
      "cắt mở",
      "khai trương"
    ],
    "stylePrompt": "Charming 3D isometric diorama of a small two-storey shop on a square slab of pavement, the front walls cut away like a dollhouse to show every room, staff at work, shelves full of tiny products, striped awnings, plants, a street lamp and a bicycle outside, warm glowing interior light, rounded clay-like materials, plain cream background with soft shadow. No watermark, no signature, no logo.",
    "exampleSubject": "tiệm trà sữa hai tầng có quầy pha chế và khách ngồi ban công"
  },
  {
    "id": "pt-cat-ngang-tram-phong",
    "tag": "@pt-cat-ngang-tram-phong",
    "nameVi": "Hình Cắt Ngang Trăm Phòng Nhỏ",
    "nameEn": "Vintage Many-Room Cutaway",
    "category": "image",
    "subCategory": "Sơ đồ & đồ họa thông tin",
    "sourceRepo": "f/prompts.chat",
    "sourceUrl": "https://prompts.chat/prompts/cmv22lgnc0005ig0652pfogrr_vintage-cutaway-illustration-of-a-deep-sea-research-submarine",
    "previewUrl": "/anh-mau/prompts-chat/pt-cat-ngang-tram-phong.webp",
    "biaUrl": "/anh-nho/pt-cat-ngang-tram-phong.webp",
    "isAnimatedDemo": false,
    "ngayThem": "2026-12-26",
    "summaryVi": "Tàu ngầm vàng bổ dọc, bên trong chia hàng chục phòng vẽ mực tỉ mỉ, vạch chỉ dẫn tỏa ra các đoạn chú thích.",
    "bestFor": [
      "Giải thích một cỗ máy, tòa nhà",
      "Áp phích học tập",
      "Giới thiệu nhà máy, công ty"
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
      "cutaway illustration",
      "cross-section",
      "mid-century science magazine"
    ],
    "tuKhoaVi": [
      "cắt ngang",
      "mặt cắt",
      "bên trong",
      "chú thích",
      "tàu",
      "sách khoa học",
      "chi tiết",
      "giải thích"
    ],
    "stylePrompt": "Vintage science-magazine cutaway illustration: a long object in clean side view, its shell sliced open to reveal dozens of tiny furnished rooms, each with different objects, precise thin ink outlines with flat muted colour, thin leader lines running out to small caption blocks above and below, aged cream paper, wide centred layout. No watermark, no signature, no logo.",
    "exampleSubject": "xe tải giao hàng bổ dọc, mỗi ngăn là một khâu đóng gói"
  },
  {
    "id": "pt-ban-do-khac",
    "tag": "@pt-ban-do-khac",
    "nameVi": "Bản Đồ Cổ Khắc Nét Đen Trắng",
    "nameEn": "Engraved Antique Map",
    "category": "image",
    "subCategory": "Sơ đồ & đồ họa thông tin",
    "sourceRepo": "f/prompts.chat",
    "sourceUrl": "https://prompts.chat/prompts/cmo02i9750001k004577jeyyp_map",
    "previewUrl": "/anh-mau/prompts-chat/pt-ban-do-khac.webp",
    "biaUrl": "/anh-nho/pt-ban-do-khac.webp",
    "isAnimatedDemo": false,
    "ngayThem": "2026-12-26",
    "summaryVi": "Bản đồ thế giới chỉ có nét đen trên nền trắng: bờ biển gạch bóng, thuyền buồm, la bàn và viền hoa văn dày.",
    "bestFor": [
      "Lịch sử, địa lý",
      "Hành trình, du lịch",
      "Khắc laser, in ấn"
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
      "antique map",
      "engraving",
      "black and white",
      "cartography"
    ],
    "tuKhoaVi": [
      "bản đồ",
      "bản đồ cổ",
      "khắc",
      "đen trắng",
      "la bàn",
      "thuyền buồm",
      "lịch sử",
      "hàng hải"
    ],
    "stylePrompt": "Antique engraved map in pure black line on white: coastlines thickened with fine parallel hatching, tiny mountains, trees and sailing ships drawn in line, compass roses in the corners, ornate scrollwork border and a decorative title cartouche, no grey tones, no colour, crisp enough for laser engraving. No watermark, no signature, no logo.",
    "exampleSubject": "bản đồ Việt Nam thời thuyền buồm với các cảng cổ"
  },
  {
    "id": "pt-bo-nhan-vat-mot-khuon",
    "tag": "@pt-bo-nhan-vat-mot-khuon",
    "nameVi": "Bộ Nhân Vật Tròn Chung Một Khuôn",
    "nameEn": "One-Mould Mascot Set",
    "category": "image",
    "subCategory": "Hoạt hình & truyện tranh",
    "sourceRepo": "f/prompts.chat",
    "sourceUrl": "https://prompts.chat/prompts/cmkqy81gs0001l704ey0sul0u_elements",
    "previewUrl": "/anh-mau/prompts-chat/pt-bo-nhan-vat-mot-khuon.webp",
    "biaUrl": "/anh-nho/pt-bo-nhan-vat-mot-khuon.webp",
    "isAnimatedDemo": false,
    "ngayThem": "2026-12-26",
    "summaryVi": "Tám nhân vật nhựa bóng cùng dáng tròn, mỗi bạn khác màu, tóc và phụ kiện, xếp hai hàng trên nền hồng.",
    "bestFor": [
      "Bộ linh vật cho dòng sản phẩm",
      "Nhãn dán, đồ chơi",
      "Dạy học cho trẻ"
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
      "mascot set",
      "kawaii 3d",
      "collectible figures",
      "character line-up"
    ],
    "tuKhoaVi": [
      "bộ nhân vật",
      "linh vật",
      "kawaii",
      "đồ chơi",
      "sưu tập",
      "dễ thương",
      "3d",
      "hồng"
    ],
    "stylePrompt": "Set of eight cute 3D mascots made from one shared mould: same rounded capsule body, short arms and legs, rosy cheeks and simple smile, each one with its own colour, hairstyle, small accessory and chest label, glossy soft vinyl, two neat rows on pastel pink shelves, bright even studio light. No watermark, no signature, no logo.",
    "exampleSubject": "tám vị trà, mỗi vị là một nhân vật"
  },
  {
    "id": "pt-truyen-noir",
    "tag": "@pt-truyen-noir",
    "nameVi": "Khung Truyện Trinh Thám Đen Đặc",
    "nameEn": "Noir Comic Panel",
    "category": "image",
    "subCategory": "Hoạt hình & truyện tranh",
    "sourceRepo": "f/prompts.chat",
    "sourceUrl": "https://prompts.chat/prompts/cmv4y07ni000hjv061j25q4pz_noir-comic-panel-of-a-detective-in-a-rain-soaked-phone-booth",
    "previewUrl": "/anh-mau/prompts-chat/pt-truyen-noir.webp",
    "biaUrl": "/anh-nho/pt-truyen-noir.webp",
    "isAnimatedDemo": false,
    "ngayThem": "2026-12-26",
    "summaryVi": "Chỉ hai màu đen và trắng tuyệt đối: mưa gạch chéo kín trời, bốt điện thoại sáng rực, thám tử chỉ còn là mảng bóng.",
    "bestFor": [
      "Kể vụ án, bí ẩn",
      "Truyện tranh",
      "Bìa podcast"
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
      "noir comic",
      "pure black and white",
      "high contrast ink"
    ],
    "tuKhoaVi": [
      "truyện tranh",
      "noir",
      "trinh thám",
      "đen trắng",
      "mưa",
      "bóng tối",
      "bí ẩn",
      "vụ án"
    ],
    "stylePrompt": "Noir comic book panel in pure black and pure white only, no grey: large solid black shapes, the night rain drawn as dense slanted white strokes, one harsh light source carving the figure out of the dark, faces mostly hidden in shadow, wet street with broken white reflections, thin white gutter around the panel. No watermark, no signature, no logo.",
    "exampleSubject": "người giao hàng đứng dưới ngọn đèn đường giữa mưa đêm"
  },
  {
    "id": "pt-bep-ngay-bao",
    "tag": "@pt-bep-ngay-bao",
    "nameVi": "Căn Bếp Ngày Bão Vẽ Nét Dày",
    "nameEn": "Storm-Lit Painted Interior",
    "category": "image",
    "subCategory": "Vẽ tay & hội họa",
    "sourceRepo": "f/prompts.chat",
    "sourceUrl": "https://prompts.chat/prompts/cmvamujlf000el606gv9wr3b6_oil-painting-of-a-lighthouse-keepers-kitchen-in-a-storm",
    "previewUrl": "/anh-mau/prompts-chat/pt-bep-ngay-bao.webp",
    "biaUrl": "/anh-nho/pt-bep-ngay-bao.webp",
    "isAnimatedDemo": false,
    "ngayThem": "2026-12-26",
    "summaryVi": "Bếp đá tường nứt vẽ bằng nét cọ dày, ngoài cửa sổ biển xám nổi sóng, trong nhà áo mưa vàng và ấm đồng bốc hơi.",
    "bestFor": [
      "Kể chuyện gia đình, ký ức",
      "Bìa sách, truyện",
      "Đồ uống, bánh mì"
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
      "oil painting",
      "interior",
      "storm outside",
      "still life"
    ],
    "tuKhoaVi": [
      "sơn dầu",
      "tranh vẽ",
      "căn bếp",
      "ngày mưa",
      "ấm cúng",
      "tĩnh vật",
      "cửa sổ",
      "hoài niệm"
    ],
    "stylePrompt": "Painted interior in thick visible brush and palette-knife strokes: a rustic room with rough cracked walls and a heavy wooden table, everyday objects telling who lives here, a small window showing a cold grey storm outside, the inside lifted by a few warm yellow and copper accents and rising steam, muted grey-brown base, strong contrast between shelter and weather. No watermark, no signature, no logo.",
    "exampleSubject": "gian bếp quê ngày bão, nồi cá kho bốc khói cạnh áo mưa"
  },
  {
    "id": "pt-bia-hop-game",
    "tag": "@pt-bia-hop-game",
    "nameVi": "Tranh Bìa Hộp Board Game",
    "nameEn": "Board Game Box Art",
    "category": "image",
    "subCategory": "Vẽ tay & hội họa",
    "sourceRepo": "f/prompts.chat",
    "sourceUrl": "https://prompts.chat/prompts/cmuxrzl4x0001mr06iavq0dut_sky-orchard-merchants-board-game-box-cover",
    "previewUrl": "/anh-mau/prompts-chat/pt-bia-hop-game.webp",
    "biaUrl": "/anh-nho/pt-bia-hop-game.webp",
    "isAnimatedDemo": false,
    "ngayThem": "2026-12-26",
    "summaryVi": "Thuyền gỗ rễ cây bay giữa biển mây, thuỷ thủ leo thang dây, vườn quả vàng hai bên, màu kem nắng trong trẻo.",
    "bestFor": [
      "Bìa trò chơi, sách thiếu nhi",
      "Phiêu lưu, giả tưởng",
      "Bao bì trái cây, bánh kẹo"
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
      "board game cover",
      "fantasy illustration",
      "cozy adventure"
    ],
    "tuKhoaVi": [
      "bìa hộp",
      "board game",
      "giả tưởng",
      "phiêu lưu",
      "thuyền bay",
      "mây",
      "trái cây",
      "minh họa"
    ],
    "stylePrompt": "Cozy fantasy board game box cover illustration: polished painterly rendering with clean edges, one large hero vehicle in the foreground and two smaller ones fading into the distance, tiny busy characters doing jobs all over it, lush fruit and leaves framing the corners, bright cream clouds and soft teal sky, warm afternoon sun, open sky area left for a title. No watermark, no signature, no logo.",
    "exampleSubject": "chợ nổi bay trên mây, ghe chở đầy xoài và dừa"
  },
  {
    "id": "pt-cuc-quang",
    "tag": "@pt-cuc-quang",
    "nameVi": "Đêm Tuyết Dưới Cực Quang",
    "nameEn": "Aurora Night Photography",
    "category": "image",
    "subCategory": "Ảnh chụp & điện ảnh",
    "sourceRepo": "f/prompts.chat",
    "sourceUrl": "https://prompts.chat/prompts/cmuxrk1w40001o106gb83hu0k_arctic-research-station-under-a-green-aurora",
    "previewUrl": "/anh-mau/prompts-chat/pt-cuc-quang.webp",
    "biaUrl": "/anh-nho/pt-cuc-quang.webp",
    "isAnimatedDemo": false,
    "ngayThem": "2026-12-26",
    "summaryVi": "Dải cực quang xanh lục phủ kín trời, nhuộm cả mặt tuyết; nhà trạm đỏ sáng đèn vàng, hai người nhỏ xíu đi về.",
    "bestFor": [
      "Áo ấm, đồ dã ngoại",
      "Du lịch xứ lạnh",
      "Mùa lễ cuối năm"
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
      "aurora",
      "night photography",
      "snow",
      "long exposure"
    ],
    "tuKhoaVi": [
      "cực quang",
      "đêm",
      "tuyết",
      "xanh lục",
      "mùa đông",
      "du lịch",
      "bầu trời",
      "lạnh"
    ],
    "stylePrompt": "Wide-angle night photograph under a strong green aurora: flowing curtains of green with a hint of violet fill most of the sky and tint the snow below, one small red building with warm lit windows, tiny human figures with headlamps leaving footprints for scale, sharp stars, crisp cold air, long-exposure look. No watermark, no signature, no logo.",
    "exampleSubject": "lều dã ngoại sáng đèn giữa đồng tuyết"
  },
  {
    "id": "pt-nha-chang-vang",
    "tag": "@pt-nha-chang-vang",
    "nameVi": "Ngôi Nhà Lên Đèn Lúc Chạng Vạng",
    "nameEn": "Architecture at Blue Hour",
    "category": "image",
    "subCategory": "Ảnh chụp & điện ảnh",
    "sourceRepo": "f/prompts.chat",
    "sourceUrl": "https://prompts.chat/prompts/cmvex8uk0000ijm08iz9euik3_rammed-earth-village-library-at-dusk-reading-garden-view",
    "previewUrl": "/anh-mau/prompts-chat/pt-nha-chang-vang.webp",
    "biaUrl": "/anh-nho/pt-nha-chang-vang.webp",
    "isAnimatedDemo": false,
    "ngayThem": "2026-12-26",
    "summaryVi": "Nhà tường đất nện chụp chéo lúc trời xanh sẫm, ánh đèn vàng hắt ra từ các khe cửa dọc và lối đi sân vườn.",
    "bestFor": [
      "Bất động sản, homestay",
      "Kiến trúc, nội thất",
      "Đèn, vật liệu xây dựng"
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
      "architecture photography",
      "blue hour",
      "dusk exterior"
    ],
    "tuKhoaVi": [
      "kiến trúc",
      "ngôi nhà",
      "bất động sản",
      "chạng vạng",
      "đèn vàng",
      "homestay",
      "sân vườn"
    ],
    "stylePrompt": "Professional architecture photograph at blue hour: the building seen from a low three-quarter angle with straight verticals, deep clear blue sky, warm golden light glowing out of every window and from small garden path lamps, natural wall texture raked by the light, neat native planting in front, no people, no cars. No watermark, no signature, no logo.",
    "exampleSubject": "nhà vườn ba gian mái ngói lên đèn lúc chập tối"
  },
  {
    "id": "pt-trong-am-ngoai-lanh",
    "tag": "@pt-trong-am-ngoai-lanh",
    "nameVi": "Trong Nhà Ấm, Ngoài Trời Lạnh",
    "nameEn": "Warm Inside, Cold Outside",
    "category": "image",
    "subCategory": "Ảnh chụp & điện ảnh",
    "sourceRepo": "f/prompts.chat",
    "sourceUrl": "https://prompts.chat/prompts/cmv97rwsm000dla066sy1wsti_cedar-observatory-cabin-warm-interior-looking-out-to-the-stars",
    "previewUrl": "/anh-mau/prompts-chat/pt-trong-am-ngoai-lanh.webp",
    "biaUrl": "/anh-nho/pt-trong-am-ngoai-lanh.webp",
    "isAnimatedDemo": false,
    "ngayThem": "2026-12-26",
    "summaryVi": "Phòng gỗ đỏ cam vì bếp lò và đèn bàn, ba ô cửa mở ra núi tuyết xanh thẫm và trời sao, hai màu đối nhau rõ.",
    "bestFor": [
      "Nội thất, đồ gỗ, chăn đệm",
      "Homestay miền núi",
      "Video thư giãn, đọc sách"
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
      "warm interior",
      "cold exterior",
      "cabin",
      "colour contrast"
    ],
    "tuKhoaVi": [
      "trong ấm ngoài lạnh",
      "nội thất",
      "nhà gỗ",
      "bếp lò",
      "núi tuyết",
      "đêm",
      "ấm cúng"
    ],
    "stylePrompt": "Interior photograph at night built on warm against cold: a wood-lined room glowing deep orange from a stove fire and one desk lamp, an armchair and a work desk in the foreground, large windows showing a snowy mountain and starry sky in deep blue, no other light, rich shadows, wide lens, everything in focus. No watermark, no signature, no logo.",
    "exampleSubject": "phòng homestay Sa Pa có bếp lửa, ngoài cửa là biển mây đêm"
  }
];

export const MAU_PROMPTS_CHAT_VIDEO: StyleItem[] = [
  {
    "id": "pt-hai-thoi-dai",
    "ngayThem": "2026-12-26",
    "tag": "@split-screen-comparison",
    "nameVi": "Chia đôi màn hình, hai người so sánh",
    "nameEn": "Split-Screen Comparison",
    "category": "video",
    "subCategory": "Bán hàng & người thật",
    "sourceRepo": "f/prompts.chat",
    "sourceUrl": "https://prompts.chat/prompts/cmui603eq000ajn0432ghgvfs_1980s-vs-modern-caf-split-screen-video-scene",
    "previewUrl": "/demos/pt-hai-thoi-dai.webp",
    "demoVideoUrl": "/demos/pt-hai-thoi-dai.mp4",
    "clipDayDu": "/demos/pt-hai-thoi-dai-day-du.mp4",
    "fileTai": {
      "anh": "/demos/pt-hai-thoi-dai.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Khung chia hai như cuộn phim: bên trái ông thập niên 80 khoe băng cassette, bên phải cô gái khoe điện thoại, mỗi người nói một câu.",
    "tuKhoaVi": [
      "so sánh",
      "so sánh hai bên",
      "chia đôi màn hình",
      "trước sau",
      "cũ và mới",
      "xưa và nay",
      "đối đáp",
      "bán hàng"
    ],
    "bestFor": [
      "So sánh hàng cũ và hàng mới",
      "Xưa và nay",
      "Hai người đối đáp hài"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "split screen",
      "comparison",
      "then and now",
      "film frame"
    ],
    "stylePrompt": "Split-screen video with a thin black divider, framed like a strip of film with dark borders above and below. Left half: a person from the old way, warm tungsten light, vintage clothes, proudly holding the old product. Right half: a person from the new way, bright daylight, modern clothes, holding up the new product. Both face the centre as if answering each other: the left speaks one short boastful line first, then the right replies with a smile. Locked medium shots, same eye level on both sides, natural room sound.",
    "exampleSubject": "Bên trái chổi quét nhà, bên phải robot hút bụi"
  },
  {
    "id": "pt-do-gia-dung-cai-nhau",
    "ngayThem": "2026-12-26",
    "tag": "@arguing-appliances",
    "nameVi": "Đồ gia dụng có mặt cãi nhau",
    "nameEn": "Arguing Appliances",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "f/prompts.chat",
    "sourceUrl": "https://prompts.chat/prompts/cmq66bz2u0001jr04j0xss9kt_hewar",
    "previewUrl": "/demos/pt-do-gia-dung-cai-nhau.webp",
    "demoVideoUrl": "/demos/pt-do-gia-dung-cai-nhau.mp4",
    "fileTai": {
      "anh": "/demos/pt-do-gia-dung-cai-nhau.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Quạt, hai máy làm mát mọc mắt miệng và tay đeo găng trắng, tranh nhau khoe ngay trên bục cửa hàng điện máy.",
    "tuKhoaVi": [
      "đồ vật biết nói",
      "đồ gia dụng",
      "điện máy",
      "hài",
      "hoạt hình",
      "nhân hóa",
      "quảng cáo",
      "bán hàng"
    ],
    "bestFor": [
      "Đồ gia dụng, điện máy",
      "So sánh vài món cùng hãng",
      "Quảng cáo hài"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "talking objects",
      "3d cartoon",
      "appliances",
      "comedy ad"
    ],
    "stylePrompt": "Funny 3D cartoon inside a bright, colourful appliance showroom. Three household products stand on a white display podium, each with big expressive eyes, eyebrows, a wide mouth and thin arms with white gloves. They argue about who is the best: one brags with open arms, the second laughs back, the third frowns and interrupts. Rounded shapes, glossy plastic, exaggerated facial expressions, locked front camera, lively voices.",
    "exampleSubject": "Nồi chiên, nồi cơm và lò vi sóng tranh nhau ai nấu nhanh hơn"
  },
  {
    "id": "pt-nguoi-que-pho-3d",
    "ngayThem": "2026-12-26",
    "tag": "@2d-stickman-in-a-3d-cartoon-street",
    "nameVi": "Người que 2D giữa phố hoạt hình 3D",
    "nameEn": "2D Stickman in a 3D Cartoon Street",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "f/prompts.chat",
    "sourceUrl": "https://prompts.chat/prompts/cmuhpkqcg0007l004aoe4kyjg_what-if-a-stick-man-could-stop-time-animated-short",
    "previewUrl": "/demos/pt-nguoi-que-pho-3d.webp",
    "demoVideoUrl": "/demos/pt-nguoi-que-pho-3d.mp4",
    "clipDayDu": "/demos/pt-nguoi-que-pho-3d-day-du.mp4",
    "fileTai": {
      "anh": "/demos/pt-nguoi-que-pho-3d.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Người que nét đen áo đỏ, phẳng như vẽ tay, đi trên con phố 3D rực rỡ rồi gặp chiếc nút xanh phát sáng.",
    "tuKhoaVi": [
      "người que",
      "2d trong 3d",
      "hoạt hình",
      "thành phố",
      "vui nhộn",
      "kể chuyện",
      "giả tưởng"
    ],
    "bestFor": [
      "Kể chuyện \"nếu như…\"",
      "Video cho trẻ em",
      "Mở đầu một tình huống"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "stickman",
      "2d in 3d",
      "cartoon street",
      "mixed media"
    ],
    "stylePrompt": "A flat hand-drawn 2D stick figure with thick black outlines, spiky hair and a red shirt walks through a bright, glossy 3D cartoon city street with rounded trees, candy-coloured buildings and smiling cars. The character stays completely flat and see-through between the lines while the world has full 3D light and shadow. A glowing object rolls in and stops at his feet; he leans down to look at it. Slow side-tracking camera, cheerful music, light footsteps.",
    "exampleSubject": "Người que nhặt được chiếc điện thoại phát sáng giữa phố"
  },
  {
    "id": "pt-cua-so-dem-mua",
    "ngayThem": "2026-12-26",
    "tag": "@push-in-to-a-warm-window",
    "nameVi": "Tiến dần tới ô cửa sáng trong đêm mưa",
    "nameEn": "Push-In to a Warm Window",
    "category": "video",
    "subCategory": "Điện ảnh & kể chuyện",
    "sourceRepo": "f/prompts.chat",
    "sourceUrl": "https://prompts.chat/prompts/cmsexuabg0001ky04slb4jnfo_cozy-cabin-in-a-rainy-forest",
    "previewUrl": "/demos/pt-cua-so-dem-mua.webp",
    "demoVideoUrl": "/demos/pt-cua-so-dem-mua.mp4",
    "clipDayDu": "/demos/pt-cua-so-dem-mua-day-du.mp4",
    "fileTai": {
      "anh": "/demos/pt-cua-so-dem-mua.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Rừng tối xanh lạnh, máy tiến chậm tới ô cửa nhà gỗ có ánh lửa cam, nước mưa chảy trên kính, chớp lóe phản vào.",
    "tuKhoaVi": [
      "mưa",
      "cửa sổ",
      "nhà gỗ",
      "đêm",
      "ấm áp",
      "chớp",
      "máy tiến vào",
      "không khí",
      "thư giãn"
    ],
    "bestFor": [
      "Mở đầu câu chuyện",
      "Homestay, nhà nghỉ",
      "Video nghe mưa thư giãn"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "push in",
      "rainy window",
      "warm and cold",
      "cozy cabin"
    ],
    "stylePrompt": "Cinematic slow push-in from a cold, dark, rainy pine forest toward the window of an old log cabin. The whole frame is blue-grey except the window, which glows warm orange from a fire inside. Rain streaks and beads run down the glass, blurring the light. A distant flash of lightning briefly reflects in the pane. One continuous move, no people, rain sound and low thunder.",
    "exampleSubject": "Tiến dần tới ô cửa sáng đèn của quán cà phê nhỏ trong hẻm mưa"
  },
  {
    "id": "pt-luot-doc-hang-tuong",
    "ngayThem": "2026-12-26",
    "tag": "@glide-past-giant-silhouettes",
    "nameVi": "Lướt dọc hàng vật khổng lồ ngược nắng",
    "nameEn": "Glide Past Giant Silhouettes",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "f/prompts.chat",
    "sourceUrl": "https://prompts.chat/prompts/cmrv7tp2w0007ld04f9ej8jrd_the-mystery-of-easter-island-who-built-the-giant-moai-statues-in-the-middle-of-the-pacific-ocean-lie",
    "previewUrl": "/demos/pt-luot-doc-hang-tuong.webp",
    "demoVideoUrl": "/demos/pt-luot-doc-hang-tuong.mp4",
    "fileTai": {
      "anh": "/demos/pt-luot-doc-hang-tuong.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Máy bay thấp lướt dọc hàng tượng đá sẫm màu, nắng sớm lấp ló phía sau, bóng đổ kéo dài trên cỏ ra tận biển.",
    "tuKhoaVi": [
      "flycam",
      "bay lướt",
      "ngược nắng",
      "bóng đổ dài",
      "khổng lồ",
      "bí ẩn",
      "du lịch",
      "khám phá"
    ],
    "bestFor": [
      "Mở đầu video bí ẩn, khám phá",
      "Du lịch",
      "Dãy sản phẩm phóng to như tượng đài"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "drone glide",
      "long shadows",
      "sunrise backlight",
      "monument"
    ],
    "stylePrompt": "Low aerial camera glides sideways along a receding row of giant dark forms standing on open grassland by the sea. The low sun sits directly behind them, so each one crosses the light and turns into a near-silhouette with a glowing edge. Very long shadows stretch across the grass toward the camera, heavy textured clouds above, warm gold against teal. Slow, steady, continuous move, no people, no text.",
    "exampleSubject": "Dãy chai nước hoa cao như tòa nhà đứng trên đồng cỏ lúc bình minh"
  },
  {
    "id": "pt-trang-khong-lo",
    "ngayThem": "2026-12-26",
    "tag": "@giant-moon-portrait",
    "nameVi": "Người ngắm trăng khổng lồ, viền sáng",
    "nameEn": "Giant Moon Portrait",
    "category": "video",
    "subCategory": "Điện ảnh & kể chuyện",
    "sourceRepo": "f/prompts.chat",
    "sourceUrl": "https://prompts.chat/prompts/cmv85c8kc0001kz060on0c9wf_old-friends-reunion-painterly-fantasy-short-film",
    "previewUrl": "/demos/pt-trang-khong-lo.webp",
    "demoVideoUrl": "/demos/pt-trang-khong-lo.mp4",
    "clipDayDu": "/demos/pt-trang-khong-lo-day-du.mp4",
    "fileTai": {
      "anh": "/demos/pt-trang-khong-lo.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Như tranh vẽ chuyển động: người đàn ông nhìn nghiêng trên mái nhà, trăng vàng to bất thường viền sáng mái tóc và cổ áo.",
    "tuKhoaVi": [
      "trăng",
      "đêm",
      "viền sáng",
      "hoài niệm",
      "cảm xúc",
      "tranh vẽ chuyển động",
      "trung thu",
      "cô đơn"
    ],
    "bestFor": [
      "Kể chuyện cảm xúc, hoài niệm",
      "Trung thu, quà tặng",
      "Nhạc và thơ"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "giant moon",
      "rim light",
      "painterly animation",
      "profile shot"
    ],
    "stylePrompt": "Painterly animated film look with soft brushed shading. A person in side profile sits on a rooftop at night and looks up at an enormous, unrealistically close golden moon. The moon is the only light: it draws a thin bright rim along the hair, face and collar while the rest stays in deep midnight blue. Blurred city windows and slow snow-like specks behind. Very slow push-in and slight orbit, hair moving in the wind, quiet nostalgic music.",
    "exampleSubject": "Hai mẹ con ngồi trên sân thượng ngắm trăng rằm, cạnh hộp bánh trung thu"
  }
];
