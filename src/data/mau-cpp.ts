import type { StyleItem } from './styles.ts';

/**
 * 54 mẫu `cp-*` lấy clip từ petergpt/cpp-3d-styles (MIT). Mỗi clip cắt 5 giây, nén lại; tên, lời tả và prompt do Viral Hub tự viết.
 * Nguồn từng mẫu và giấy phép: public/demos/cpp-3d/NGUON.md.
 */
export const MAU_CPP_VIDEO: StyleItem[] = [
  {
    "id": "cp-mot-mau",
    "ngayThem": "2027-01-01",
    "tag": "@tone-on-tone-studio",
    "nameVi": "Cả cảnh nhuộm chung một màu",
    "nameEn": "Tone-on-Tone Studio",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/508.json",
    "previewUrl": "/demos/cp-mot-mau.webp",
    "demoVideoUrl": "/demos/cp-mot-mau.mp4",
    "fileTai": {
      "anh": "/demos/cp-mot-mau.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Hồng hạc, hồ nước và phông cùng một sắc hồng, chỉ khác đậm nhạt. Chim cúi mỏ chạm nước, gợn sóng lan ra thành vòng.",
    "tuKhoaVi": [
      "một màu",
      "đơn sắc",
      "tông xuyệt tông",
      "hồng",
      "studio",
      "phông trơn",
      "tối giản"
    ],
    "bestFor": [
      "Ảnh và clip sản phẩm theo màu thương hiệu",
      "Mỹ phẩm, phụ kiện thời trang",
      "Hình mở đầu bộ sưu tập"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "tone on tone",
      "monochromatic set",
      "colour drenched studio"
    ],
    "stylePrompt": "Tone-on-tone studio scene: subject, props, floor and backdrop all share one single hue, separated only by lighter and darker shades of it. Smooth lacquered surfaces, seamless curved backdrop, one soft key light with a clear cast shadow, a gentle mirror reflection, lots of empty space. Pick one hue and keep it everywhere; no second colour except tiny dark accents.",
    "exampleSubject": "chai sữa rửa mặt đứng giữa đĩa nước, chai, nước và phông cùng một màu"
  },
  {
    "id": "cp-xep-thang-hang",
    "ngayThem": "2027-01-01",
    "tag": "@knolling-flat-lay",
    "nameVi": "Đồ vật tự xếp thẳng hàng nhìn từ trên",
    "nameEn": "Knolling Flat Lay",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/556.json",
    "previewUrl": "/demos/cp-xep-thang-hang.webp",
    "demoVideoUrl": "/demos/cp-xep-thang-hang.mp4",
    "fileTai": {
      "anh": "/demos/cp-xep-thang-hang.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Bút chì, kéo, thước và cuộn băng dính tự trượt, xoay rồi nằm song song ngay ngắn trên nền xám nhạt, nhìn thẳng từ trên xuống.",
    "tuKhoaVi": [
      "xếp đồ",
      "sắp đồ",
      "thẳng hàng",
      "nhìn từ trên",
      "flat lay",
      "gọn gàng",
      "văn phòng phẩm",
      "bộ dụng cụ"
    ],
    "bestFor": [
      "Giới thiệu trọn bộ sản phẩm",
      "Liệt kê đồ trong hộp, trong túi",
      "Mở đầu video hướng dẫn"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "knolling",
      "flat lay",
      "top down",
      "organised objects"
    ],
    "stylePrompt": "Knolling arrangement seen from directly overhead: a set of related objects slides and rotates until every piece lies parallel or at right angles, with even gaps between them, like a tidy workbench. Plain light surface, one lamp from the upper left giving short crisp shadows, clean product detail, a few repeated accent colours. Static camera; only the objects move.",
    "exampleSubject": "bộ đồ pha cà phê phin: phin, ly, muỗng, lon sữa, gói cà phê nằm thẳng hàng"
  },
  {
    "id": "cp-thuy-tinh-vien-den",
    "ngayThem": "2027-01-01",
    "tag": "@bright-field-glass",
    "nameVi": "Thủy tinh viền đen trên nền trắng",
    "nameEn": "Bright-Field Glass",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/586.json",
    "previewUrl": "/demos/cp-thuy-tinh-vien-den.webp",
    "demoVideoUrl": "/demos/cp-thuy-tinh-vien-den.mp4",
    "fileTai": {
      "anh": "/demos/cp-thuy-tinh-vien-den.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chiếc cốc trong suốt lắc lư rồi đứng yên trên nền trắng tinh, mép kính hiện rõ nhờ hai đường viền đen sắc.",
    "tuKhoaVi": [
      "thủy tinh",
      "cốc",
      "ly",
      "trong suốt",
      "nền trắng",
      "viền đen",
      "chụp sản phẩm"
    ],
    "bestFor": [
      "Bán ly cốc, bình, lọ thủy tinh",
      "Nước hoa, tinh dầu",
      "Ảnh sản phẩm trên sàn"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "bright field lighting",
      "glass photography",
      "black edge definition"
    ],
    "stylePrompt": "Bright-field glass photography: clear glass in front of a glowing pure white background, its outline drawn by thin crisp black edges, thick base bending the light, faint cool tint inside the glass, soft contact reflection below. No colour cast, no props, very clean. The glass object gently rocks and settles while the dark edges slide along its contour.",
    "exampleSubject": "bình giữ nhiệt thủy tinh hai lớp đặt giữa nền trắng"
  },
  {
    "id": "cp-ep-nhu",
    "ngayThem": "2027-01-01",
    "tag": "@foil-stamping",
    "nameVi": "Ép nhũ kim loại lên giấy",
    "nameEn": "Foil Stamping",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/623.json",
    "previewUrl": "/demos/cp-ep-nhu.webp",
    "demoVideoUrl": "/demos/cp-ep-nhu.mp4",
    "fileTai": {
      "anh": "/demos/cp-ep-nhu.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Khuôn đồng nhấc lên, lá nhũ bóc dần để lại hình chim én ánh vàng lún xuống tấm bìa xanh, vệt sáng lướt qua mặt nhũ.",
    "tuKhoaVi": [
      "ép nhũ",
      "ép kim",
      "nhũ vàng",
      "thiệp cưới",
      "danh thiếp",
      "in ấn",
      "sang trọng",
      "giấy mỹ thuật"
    ],
    "bestFor": [
      "Ra mắt logo",
      "Thiệp cưới, danh thiếp",
      "Bao bì quà biếu cao cấp"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "gold foil",
      "hot stamping",
      "luxury stationery",
      "foil peel"
    ],
    "stylePrompt": "Hot-foil stamping on thick uncoated paper: a polished metal stamp lifts away, the leftover foil peels back and reveals a mirror-bright metallic emblem pressed slightly into the card. Visible paper fibre, sharp debossed edges, thin rim highlights, one glint travelling across the foil. Warm soft light, slow close-up, a deep paper colour that contrasts with the metal.",
    "exampleSubject": "chữ song hỷ ép nhũ trên bìa thiệp cưới"
  },
  {
    "id": "cp-ba-khung-noi",
    "ngayThem": "2027-01-01",
    "tag": "@split-screen-match-cut",
    "nameVi": "Chia ba khung, vật nhảy từ khung này sang khung kia",
    "nameEn": "Split-Screen Match Cut",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/558.json",
    "previewUrl": "/demos/cp-ba-khung-noi.webp",
    "demoVideoUrl": "/demos/cp-ba-khung-noi.mp4",
    "fileTai": {
      "anh": "/demos/cp-ba-khung-noi.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Ba ô màu đứng cạnh nhau; quả bóng vàng nảy từ vợt sang găng đấm rồi rơi vào chảo, thành quả trứng ốp la.",
    "tuKhoaVi": [
      "chia khung",
      "ba khung",
      "nối cảnh",
      "khớp hình",
      "chuyển cảnh",
      "màn hình chia",
      "hài hước",
      "trứng"
    ],
    "bestFor": [
      "Kể ba bước trong một khung hình",
      "Video ngắn vui cho quán ăn",
      "So ba công dụng"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "split screen",
      "match cut",
      "triptych",
      "object pass"
    ],
    "stylePrompt": "Three tall panels side by side, each with its own flat pastel backdrop and one simple glossy 3D prop. A small bright object bounces out of one panel and lands in the next without breaking its path, changing meaning at every stop and becoming something new in the last panel. Same object size and colour throughout, soft studio light, locked camera, playful timing.",
    "exampleSubject": "hạt cà phê rơi qua cối xay, phin rồi thành ly cà phê sữa đá"
  },
  {
    "id": "cp-ban-dinh",
    "ngayThem": "2027-01-01",
    "tag": "@pin-screen-relief",
    "nameVi": "Khuôn mặt nổi từ bàn đinh ghim",
    "nameEn": "Pin Screen Relief",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/41.json",
    "previewUrl": "/demos/cp-ban-dinh.webp",
    "demoVideoUrl": "/demos/cp-ban-dinh.mp4",
    "fileTai": {
      "anh": "/demos/cp-ban-dinh.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Hàng nghìn đầu đinh nhỏ thụt ra thụt vào thành gương mặt biết nhăn mũi, liếc mắt theo con bọ rùa đỏ.",
    "tuKhoaVi": [
      "đinh ghim",
      "bảng đinh",
      "hình nổi",
      "khuôn mặt",
      "kim loại",
      "bọ rùa"
    ],
    "bestFor": [
      "Nhân vật dẫn chuyện lạ mắt",
      "Logo hoặc gương mặt hiện ra",
      "Đồ chơi, quà công nghệ"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "pin art",
      "pin screen",
      "relief face",
      "metal pins"
    ],
    "stylePrompt": "Giant pin-screen toy come alive: thousands of tiny round-headed metal pins slide in and out to form a three-dimensional relief of the subject. Close view shows the regular grid of pin heads and the stepped edges; from further away it reads as a smooth sculpture. Low side light rakes across the pins, dark plain surround. The relief changes expression as the pins move.",
    "exampleSubject": "gương mặt ông Táo hiện ra từ bảng đinh, nháy mắt một cái"
  },
  {
    "id": "cp-da-cham",
    "ngayThem": "2027-01-01",
    "tag": "@tooled-leather",
    "nameVi": "Da thuộc chạm hoa văn, khâu chỉ nổi",
    "nameEn": "Tooled Leather",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/45.json",
    "previewUrl": "/demos/cp-da-cham.webp",
    "demoVideoUrl": "/demos/cp-da-cham.mp4",
    "fileTai": {
      "anh": "/demos/cp-da-cham.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Móng ngựa bằng da nâu đỏ khâu chỉ sáng rơi xuống nền da dập hoa văn tròn, mép bọc đồng, cọc quấn dây xanh.",
    "tuKhoaVi": [
      "da thuộc",
      "đồ da",
      "chạm khắc",
      "khâu tay",
      "da bò",
      "ví da",
      "thắt lưng",
      "miền tây"
    ],
    "bestFor": [
      "Bán ví, túi, thắt lưng da",
      "Thương hiệu thủ công",
      "Chủ đề cao bồi, trang trại"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "tooled leather",
      "saddle stitching",
      "stamped leather",
      "western craft"
    ],
    "stylePrompt": "A world made of tooled saddle leather: every surface is thick tanned hide with stamped scrolls and rosettes pressed into it, pale waxed stitching along the edges, burnished darker borders, small metal eyelets and corner caps. Warm late-afternoon light rakes over the carving so the grooves read clearly. Close, tactile, slightly worn.",
    "exampleSubject": "chiếc ví da chạm hoa sen nằm trên mặt bàn bọc da"
  },
  {
    "id": "cp-may-tre-lua",
    "ngayThem": "2027-01-01",
    "tag": "@wicker-and-embers",
    "nameVi": "Hình nhân mây tre đan giữa lửa",
    "nameEn": "Wicker and Embers",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/47.json",
    "previewUrl": "/demos/cp-may-tre-lua.webp",
    "demoVideoUrl": "/demos/cp-may-tre-lua.mp4",
    "fileTai": {
      "anh": "/demos/cp-may-tre-lua.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Đầu thú khổng lồ đan bằng mây tre, hai sừng cuộn tròn, lửa hắt sáng từ bên trong qua mắt và miệng trên nền đêm.",
    "tuKhoaVi": [
      "mây tre",
      "đan lát",
      "tre nứa",
      "lửa trại",
      "lễ hội",
      "hình nhân",
      "đêm"
    ],
    "bestFor": [
      "Lễ hội, đốt lửa trại",
      "Làng nghề mây tre",
      "Phim huyền bí, dân gian"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "wicker sculpture",
      "woven willow",
      "bonfire",
      "embers"
    ],
    "stylePrompt": "Monumental woven wicker sculpture: the subject is built from interlaced willow and rattan strands, loose twig ends sticking out at the edges, clear over-under weave. A fire burns inside and below, glowing orange through the gaps, sparks drifting up. Dark blue night landscape behind, low camera, strong contrast between warm glow and cold sky.",
    "exampleSubject": "đầu rồng đan bằng tre, lửa sáng bên trong, giữa sân đình đêm hội"
  },
  {
    "id": "cp-banh-gung",
    "ngayThem": "2027-01-01",
    "tag": "@gingerbread-village",
    "nameVi": "Ngôi làng bánh gừng phủ kem đường",
    "nameEn": "Gingerbread Village",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/57.json",
    "previewUrl": "/demos/cp-banh-gung.webp",
    "demoVideoUrl": "/demos/cp-banh-gung.mp4",
    "fileTai": {
      "anh": "/demos/cp-banh-gung.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Người bánh gừng ngồi cáp treo đỏ qua ngôi làng bánh quy, mái phủ kem bắt bông, cột kẹo sọc, núi đường trắng.",
    "tuKhoaVi": [
      "bánh gừng",
      "giáng sinh",
      "noel",
      "kem đường",
      "bánh quy",
      "kẹo",
      "mùa đông",
      "bánh kẹo"
    ],
    "bestFor": [
      "Quảng cáo mùa Giáng sinh",
      "Tiệm bánh",
      "Truyện cho bé"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "gingerbread",
      "royal icing",
      "candy cane",
      "christmas village"
    ],
    "stylePrompt": "Edible miniature world made of baked gingerbread and piped royal icing: walls with a fine biscuit crumb, thick white icing along every seam, swirled piped rosettes, striped candy posts, sugar snow on the ground. Cosy warm windows, low golden sun, shallow depth of field like a tabletop miniature. Friendly rounded characters cut from the same biscuit.",
    "exampleSubject": "phố cổ Hội An làm bằng bánh gừng, lồng đèn bằng kẹo"
  },
  {
    "id": "cp-kim-sa-hai-mat",
    "ngayThem": "2027-01-01",
    "tag": "@flip-sequin-cloth",
    "nameVi": "Vải kim sa vuốt lật ra hình",
    "nameEn": "Flip Sequin Cloth",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/118.json",
    "previewUrl": "/demos/cp-kim-sa-hai-mat.webp",
    "demoVideoUrl": "/demos/cp-kim-sa-hai-mat.mp4",
    "fileTai": {
      "anh": "/demos/cp-kim-sa-hai-mat.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Bàn tay đeo găng vuốt lên ống vải kim sa đen, từng vảy lật sang mặt trắng thành hình con thỏ biết chạy.",
    "tuKhoaVi": [
      "kim sa",
      "vải lật",
      "vuốt đổi hình",
      "ảo thuật",
      "thỏ",
      "sân khấu",
      "vải lấp lánh"
    ],
    "bestFor": [
      "Thời trang, phụ kiện biểu diễn",
      "Hé lộ hình hoặc logo",
      "Nội dung ảo thuật, thiếu nhi"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "reversible sequins",
      "flip sequin",
      "magic reveal"
    ],
    "stylePrompt": "Two-sided flip-sequin fabric: a dense field of small overlapping round discs, one colour on the front and a contrasting colour on the back. A hand strokes the cloth and the discs turn over in a wave, drawing a clear picture with slightly jagged, disc-by-disc edges. Draped fabric with soft folds, stage curtain and blurred round bulbs behind, warm theatrical light.",
    "exampleSubject": "tay vuốt lên gối kim sa, hiện ra chữ Chúc mừng năm mới"
  },
  {
    "id": "cp-den-sau-phu-dieu",
    "ngayThem": "2027-01-01",
    "tag": "@backlit-relief-reveal",
    "nameVi": "Phù điêu khổng lồ hiện lên khi có đèn phía sau",
    "nameEn": "Backlit Relief Reveal",
    "category": "video",
    "subCategory": "Điện ảnh & kể chuyện",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/90.json",
    "previewUrl": "/demos/cp-den-sau-phu-dieu.webp",
    "demoVideoUrl": "/demos/cp-den-sau-phu-dieu.mp4",
    "fileTai": {
      "anh": "/demos/cp-den-sau-phu-dieu.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Người áo đỏ cầm đèn qua cầu băng; vách hang xanh lạnh sáng dần, lộ gương mặt và đôi tay khổng lồ màu cam ấm.",
    "tuKhoaVi": [
      "đèn sau",
      "phù điêu",
      "hang động",
      "hiện hình",
      "huyền bí",
      "thần linh",
      "ánh sáng ấm",
      "xuyên sáng"
    ],
    "bestFor": [
      "Đoạn hé lộ trong phim",
      "Truyện cổ, thần thoại",
      "Giới thiệu đèn, đồ trang trí"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "lithophane",
      "backlit relief",
      "translucent wall",
      "reveal"
    ],
    "stylePrompt": "A thin translucent wall looks plain and cold until a small warm light passes behind it, then a huge carved relief image glows through: the thinner the material, the brighter it shines, so the picture is made only of light and shade. Cold dark cave around it, tiny figure carrying the lamp for scale, soft haze, slow side-on staging.",
    "exampleSubject": "em bé cầm đèn ông sao đi qua, vách đá sáng lên hình chị Hằng"
  },
  {
    "id": "cp-guong-tru",
    "ngayThem": "2027-01-01",
    "tag": "@mirror-anamorphosis",
    "nameVi": "Hình vẽ méo, soi vào xô bạc thì ngay ngắn",
    "nameEn": "Mirror Anamorphosis",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/99.json",
    "previewUrl": "/demos/cp-guong-tru.webp",
    "demoVideoUrl": "/demos/cp-guong-tru.mp4",
    "fileTai": {
      "anh": "/demos/cp-guong-tru.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Nét vẽ loang méo trên khay tròn phản chiếu vào thành xô đá mạ bạc, thành gương mặt ria cong, môi đỏ rõ ràng.",
    "tuKhoaVi": [
      "ảo giác",
      "gương cong",
      "hình méo",
      "phản chiếu",
      "xô đá",
      "đánh lừa mắt",
      "ria mép"
    ],
    "bestFor": [
      "Quán bar, đồ uống",
      "Đoạn mở đầu gây tò mò",
      "Trưng bày, sự kiện"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "anamorphic",
      "cylindrical mirror",
      "optical illusion",
      "reflection"
    ],
    "stylePrompt": "Cylindrical mirror anamorphosis: a stretched, unreadable drawing curves around a flat tray, and a polished metal cylinder standing in the middle reflects it as a clean, correctly proportioned picture. Show both at once, the distorted ink on the surface and the perfect image on the chrome. Glossy tabletop, crisp studio highlights, camera glides from the distorted part to the mirror.",
    "exampleSubject": "nét méo trên mâm, soi vào ấm trà bạc thành con mèo thần tài"
  },
  {
    "id": "cp-bong-phe-lieu",
    "ngayThem": "2027-01-01",
    "tag": "@scrap-shadow-sculpture",
    "nameVi": "Đống phế liệu hắt bóng thành con thú",
    "nameEn": "Scrap Shadow Sculpture",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/83.json",
    "previewUrl": "/demos/cp-bong-phe-lieu.webp",
    "demoVideoUrl": "/demos/cp-bong-phe-lieu.mp4",
    "fileTai": {
      "anh": "/demos/cp-bong-phe-lieu.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Mớ sắt gỉ treo lơ lửng trông vô nghĩa, nhưng đèn hắt lên tường gạch thành đầu sói há miệng trước chú chuột nhỏ.",
    "tuKhoaVi": [
      "bóng đổ",
      "múa bóng",
      "phế liệu",
      "sắt vụn",
      "con sói",
      "tường gạch",
      "tái chế"
    ],
    "bestFor": [
      "Kể chuyện bất ngờ",
      "Chủ đề tái chế",
      "Trưng bày nghệ thuật"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "shadow sculpture",
      "scrap metal",
      "shadow puppet"
    ],
    "stylePrompt": "Shadow sculpture: a hanging tangle of scrap metal looks random on its own, yet a single hard lamp throws its shadow onto a rough wall as a sharp, recognisable silhouette. Keep both the messy object and the precise shadow in frame. Warm spotlight on brick, dark industrial edges, slow rotation so the shadow forms, moves and falls apart again.",
    "exampleSubject": "đống muỗng nĩa cũ hắt bóng thành con trâu trên tường"
  },
  {
    "id": "cp-ren-trang",
    "ngayThem": "2027-01-01",
    "tag": "@bobbin-lace",
    "nameVi": "Tấm ren trắng bung tròn giữa vũ hội",
    "nameEn": "Bobbin Lace",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/251.json",
    "previewUrl": "/demos/cp-ren-trang.webp",
    "demoVideoUrl": "/demos/cp-ren-trang.mp4",
    "fileTai": {
      "anh": "/demos/cp-ren-trang.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Dải ren trắng cuộn theo tay người khiêu vũ rồi bung thành vòng hoa lớn, thấy rõ từng sợi chỉ bắt chéo trên nền xanh tối.",
    "tuKhoaVi": [
      "ren",
      "đăng ten",
      "móc chỉ",
      "khiêu vũ",
      "váy cưới",
      "sợi chỉ",
      "hoa văn"
    ],
    "bestFor": [
      "Váy cưới, khăn ren",
      "Tiệc cưới, sự kiện",
      "Đồ thủ công chỉ sợi"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "bobbin lace",
      "white lace",
      "thread work",
      "ballroom"
    ],
    "stylePrompt": "Oversized handmade lace as the hero of the scene: fine twisted white threads crossing over and under each other, petal shapes and open mesh arranged in a round medallion, delicate scalloped border. The lace unfurls like a fan against a deep dark background so every hole reads clearly. Soft warm points of light, elegant slow movement.",
    "exampleSubject": "tà khăn voan ren bung ra sau lưng cô dâu mặc áo dài"
  },
  {
    "id": "cp-dap-noi-trang",
    "ngayThem": "2027-01-01",
    "tag": "@blind-embossing",
    "nameVi": "Giấy trắng dập nổi không mực",
    "nameEn": "Blind Embossing",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/284.json",
    "previewUrl": "/demos/cp-dap-noi-trang.webp",
    "demoVideoUrl": "/demos/cp-dap-noi-trang.mp4",
    "fileTai": {
      "anh": "/demos/cp-dap-noi-trang.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chú chó xù trồi lên từ tờ giấy trắng, chỉ có bóng xám mỏng vẽ ra lông và dấu chân dập nổi; con ruồi đen bay quanh.",
    "tuKhoaVi": [
      "dập nổi",
      "giấy trắng",
      "trắng tinh",
      "không mực",
      "in nổi",
      "chó",
      "tối giản"
    ],
    "bestFor": [
      "Thiệp, bao bì cao cấp",
      "Thương hiệu tối giản",
      "Hoạt hình ngắn nhẹ nhàng"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "blind emboss",
      "white on white",
      "paper relief"
    ],
    "stylePrompt": "Blind-embossed paper animation: everything is pressed up out of one sheet of uninked white cotton paper, described only by soft grey shadows and small highlights along rounded raised edges. Subtle paper tooth, no printed colour, no outlines. One tiny dark accent element may move across the white field. Low raking light from one side, calm framing.",
    "exampleSubject": "đàn cá chép nổi lên từ tấm thiệp giấy trắng"
  },
  {
    "id": "cp-co-giay-duc",
    "ngayThem": "2027-01-01",
    "tag": "@papel-picado",
    "nameVi": "Dây cờ giấy đục lỗ rợp phố",
    "nameEn": "Papel Picado",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/286.json",
    "previewUrl": "/demos/cp-co-giay-duc.webp",
    "demoVideoUrl": "/demos/cp-co-giay-duc.mp4",
    "fileTai": {
      "anh": "/demos/cp-co-giay-duc.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Những lá cờ giấy màu đục hoa văn bay giữa phố nắng, bóng lỗ thủng in lên trái chanh xanh rơi vào tấm giấy hồng.",
    "tuKhoaVi": [
      "cờ giấy",
      "giấy đục lỗ",
      "lễ hội",
      "mexico",
      "dây cờ",
      "trang trí",
      "nắng",
      "trái cây"
    ],
    "bestFor": [
      "Lễ hội đường phố",
      "Quán ăn, nước trái cây",
      "Trang trí Tết, khai trương"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "papel picado",
      "perforated paper",
      "festival bunting"
    ],
    "stylePrompt": "Festival street hung with strings of thin coloured tissue-paper banners, each punched with intricate patterns of petals, scallops and diamonds. Bright sun shines through the paper and throws the cut-out pattern as light and shadow onto everything below. Painted house fronts softly out of focus, paper fluttering in the breeze, festive mixed colours.",
    "exampleSubject": "dây cờ giấy đục hình hoa mai giăng trên gánh trái cây ngày Tết"
  },
  {
    "id": "cp-vai-det-chau-phi",
    "ngayThem": "2027-01-01",
    "tag": "@kente-cloth-world",
    "nameVi": "Con vật khoác vải dệt ô màu châu Phi",
    "nameEn": "Kente Cloth World",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/391.json",
    "previewUrl": "/demos/cp-vai-det-chau-phi.webp",
    "demoVideoUrl": "/demos/cp-vai-det-chau-phi.mp4",
    "fileTai": {
      "anh": "/demos/cp-vai-det-chau-phi.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chú voi phủ kín vải dệt ô vuông, hình thoi rực màu kéo chiếc xe tải chở trái cây khỏi ổ gà trên đường đất đỏ.",
    "tuKhoaVi": [
      "vải dệt",
      "thổ cẩm",
      "châu phi",
      "kente",
      "voi",
      "ô màu",
      "hoa văn dệt"
    ],
    "bestFor": [
      "Thương hiệu vải, thổ cẩm",
      "Truyện cho bé",
      "Du lịch, văn hóa"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "kente",
      "woven cloth",
      "strip weaving",
      "textile character"
    ],
    "stylePrompt": "Characters and props covered in strip-woven cloth: narrow bands sewn side by side, packed with small blocks, steps, zigzags and diamonds in several saturated thread colours, visible ribbed weave and running stitches on the seams. The pattern follows the body of each character. Dusty open landscape, warm sun, toy-like proportions.",
    "exampleSubject": "chú trâu khoác vải thổ cẩm Tây Bắc kéo xe bắp trên nương"
  },
  {
    "id": "cp-day-thep",
    "ngayThem": "2027-01-01",
    "tag": "@bent-wire-portrait",
    "nameVi": "Chân dung uốn bằng dây thép",
    "nameEn": "Bent Wire Portrait",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/544.json",
    "previewUrl": "/demos/cp-day-thep.webp",
    "demoVideoUrl": "/demos/cp-day-thep.mp4",
    "fileTai": {
      "anh": "/demos/cp-day-thep.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Gương mặt phụ nữ uốn từ dây thép đen xoay chậm, bóng hắt lên tường giấy ngả vàng thành một gương mặt khác.",
    "tuKhoaVi": [
      "dây thép",
      "uốn dây",
      "chân dung",
      "nét mảnh",
      "bóng đổ",
      "hoa tai",
      "điêu khắc"
    ],
    "bestFor": [
      "Trang sức, phụ kiện",
      "Trưng bày nghệ thuật",
      "Chân dung tối giản"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "wire sculpture",
      "wire portrait",
      "cast shadow"
    ],
    "stylePrompt": "Wire sculpture portrait: the subject is drawn in space with a few lengths of hand-bent dark wire, small twisted joins, uneven thickness and tiny metallic glints, no filled surfaces. It hangs in front of a plain warm wall and casts a softer line shadow that shifts shape as the sculpture turns. One small bead or object carries the only strong colour.",
    "exampleSubject": "chân dung cô gái đội nón lá uốn bằng một sợi dây thép"
  },
  {
    "id": "cp-sat-cat",
    "ngayThem": "2027-01-01",
    "tag": "@cut-iron-sculpture",
    "nameVi": "Chim lá cắt từ tấm sắt",
    "nameEn": "Cut Iron Sculpture",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/578.json",
    "previewUrl": "/demos/cp-sat-cat.webp",
    "demoVideoUrl": "/demos/cp-sat-cat.mp4",
    "fileTai": {
      "anh": "/demos/cp-sat-cat.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chú chim và cành lá đục từ sắt đen, lá thủng lỗ, mặt kim loại có vết búa và gỉ nâu, đổ bóng lên tường kem.",
    "tuKhoaVi": [
      "sắt",
      "cắt sắt",
      "đồ sắt",
      "sắt mỹ thuật",
      "chim",
      "trang trí tường",
      "gỉ sét",
      "đục lỗ"
    ],
    "bestFor": [
      "Đồ trang trí tường, sân vườn",
      "Xưởng sắt mỹ thuật",
      "Logo kiểu thủ công"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "cut metal art",
      "steel drum art",
      "hammered iron"
    ],
    "stylePrompt": "Hand-cut iron wall sculpture: flat sheet metal chiselled into silhouettes, pierced with rows of leaf-shaped openings, hammered facets, punched dots along the edges, patches of rust and bare bright metal where tools have worked. Mounted slightly off a pale plaster wall so it throws a lacy shadow. Side light, gentle springy movement in the thin metal.",
    "exampleSubject": "đôi chim hạc và khóm trúc cắt từ tấm sắt treo phòng khách"
  },
  {
    "id": "cp-hop-tuong",
    "ngayThem": "2027-01-01",
    "tag": "@retablo-box",
    "nameVi": "Hộp gỗ mở cửa, bên trong là tượng nhỏ",
    "nameEn": "Retablo Box",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/609.json",
    "previewUrl": "/demos/cp-hop-tuong.webp",
    "demoVideoUrl": "/demos/cp-hop-tuong.mp4",
    "fileTai": {
      "anh": "/demos/cp-hop-tuong.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Hai cánh cửa vẽ hoa mở ra, lộ sân khấu hai tầng có lạc đà đứng trên, nhóm nhạc công và cô gái xoay váy bên dưới.",
    "tuKhoaVi": [
      "hộp gỗ",
      "tượng nhỏ",
      "peru",
      "cửa mở",
      "dân gian",
      "hoa vẽ",
      "nhạc công",
      "sân khấu nhỏ"
    ],
    "bestFor": [
      "Kể chuyện trong một khung",
      "Quà lưu niệm",
      "Lễ hội, văn hóa"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "retablo",
      "folk art box",
      "painted figurines"
    ],
    "stylePrompt": "Painted folk-art box with two hinged doors covered in bold hand-painted flowers. The doors swing open on small shelves filled with slightly lumpy hand-modelled figurines acting out a scene, each painted in thick matte colours with simple dot details. Scalloped top, visible wood grain, front-on view against a plain wall, one lamp giving a solid shadow.",
    "exampleSubject": "hộp gỗ mở ra cảnh gánh hát chèo, tầng trên có trâu và chú tễu"
  },
  {
    "id": "cp-cham-vach",
    "ngayThem": "2027-01-01",
    "tag": "@gond-dot-painting",
    "nameVi": "Tranh con thú tô kín chấm và vạch",
    "nameEn": "Gond Dot Painting",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/606.json",
    "previewUrl": "/demos/cp-cham-vach.webp",
    "demoVideoUrl": "/demos/cp-cham-vach.mp4",
    "fileTai": {
      "anh": "/demos/cp-cham-vach.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Con nai thân xanh, cổ vàng được lấp đầy bằng hàng chấm, vạch ngắn trên giấy kem; lá nhiều màu mọc dọc đôi sừng.",
    "tuKhoaVi": [
      "chấm vạch",
      "tranh dân gian",
      "ấn độ",
      "con nai",
      "họa tiết",
      "tranh gond",
      "lá cây"
    ],
    "bestFor": [
      "Sách tranh, truyện cổ",
      "Bao bì trà, đặc sản",
      "Chủ đề thiên nhiên"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "gond art",
      "dot and dash",
      "tribal painting"
    ],
    "stylePrompt": "Flat folk painting of an animal in clean profile on plain handmade paper. The whole body is filled with disciplined rows of tiny dots, dashes, seeds and fish-scale marks that follow the muscles, each body part in its own strong colour with a thin dark contour. Branches and leaves may grow out of the animal. No shading, no background scenery, generous empty margin.",
    "exampleSubject": "con cò lấp đầy chấm vạch, cánh mọc ra bông lúa"
  },
  {
    "id": "cp-son-bong-chau-phi",
    "ngayThem": "2027-01-01",
    "tag": "@tingatinga-enamel",
    "nameVi": "Tranh sơn bóng chim đốm trời lửa",
    "nameEn": "Tingatinga Enamel",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/608.json",
    "previewUrl": "/demos/cp-son-bong-chau-phi.webp",
    "demoVideoUrl": "/demos/cp-son-bong-chau-phi.mp4",
    "fileTai": {
      "anh": "/demos/cp-son-bong-chau-phi.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Hai con sếu đen đốm trắng, cánh viền màu, cúi chào nhau trước nền trời chuyển từ đỏ sang vàng bóng như sơn.",
    "tuKhoaVi": [
      "tranh châu phi",
      "sơn bóng",
      "chim sếu",
      "đốm trắng",
      "hoàng hôn",
      "rực rỡ"
    ],
    "bestFor": [
      "Áp phích lễ hội",
      "Quán cà phê, trang trí",
      "Truyện thú cho bé"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "tingatinga",
      "enamel paint",
      "east african art"
    ],
    "stylePrompt": "Glossy enamel folk painting: bold stylised animals with solid dark bodies covered in round pale dots, oversized eyes, every feather edged with repeated bright rings. Background is one smooth horizontal blend between two or three hot colours with visible wide brush streaks, simple dark grass at the bottom. Flat, decorative, high contrast, wet paint shine.",
    "exampleSubject": "hai con gà chọi đốm trắng trước nền trời chuyển màu"
  },
  {
    "id": "cp-nen-vang-thanh",
    "ngayThem": "2027-01-01",
    "tag": "@byzantine-icon",
    "nameVi": "Tranh thánh trên nền vàng lá",
    "nameEn": "Byzantine Icon",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/610.json",
    "previewUrl": "/demos/cp-nen-vang-thanh.webp",
    "demoVideoUrl": "/demos/cp-nen-vang-thanh.mp4",
    "fileTai": {
      "anh": "/demos/cp-nen-vang-thanh.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Sáu cánh đỏ kẻ chỉ vàng mở ra, lộ gương mặt nghiêm trang mắt to trên nền vàng lá, vệt sáng lướt ngang.",
    "tuKhoaVi": [
      "nền vàng",
      "vàng lá",
      "tranh thánh",
      "thiên thần",
      "cánh đỏ",
      "trang nghiêm",
      "cổ kính"
    ],
    "bestFor": [
      "Nội dung lịch sử, tôn giáo",
      "Bìa sách cổ điển",
      "Bao bì sang trọng"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "byzantine icon",
      "gold leaf",
      "egg tempera"
    ],
    "stylePrompt": "Byzantine-style icon panel: a frontal, solemn figure with large still eyes, skin built up from dark umber to fine pale highlights in thin tempera strokes. Robes or wings drawn with thin radiating gold lines. Background of real gold leaf with visible square joins, a punched halo and ornamented corners, framed by a flat painted border. A band of light slides across the gilding.",
    "exampleSubject": "vị tướng thời Trần trên nền vàng lá, hào quang tròn sau đầu"
  },
  {
    "id": "cp-gian-hoa-van-sao",
    "ngayThem": "2027-01-01",
    "tag": "@geometric-star-lattice",
    "nameVi": "Giàn hoa văn hình sao đổ bóng xuống sân",
    "nameEn": "Geometric Star Lattice",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/335.json",
    "previewUrl": "/demos/cp-gian-hoa-van-sao.webp",
    "demoVideoUrl": "/demos/cp-gian-hoa-van-sao.mp4",
    "fileTai": {
      "anh": "/demos/cp-gian-hoa-van-sao.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Nhìn từ trên xuống giàn nan đồng và xanh ngọc đan thành sao nhiều cánh, nắng lọt qua in bóng sao lên chú chó nằm ngủ.",
    "tuKhoaVi": [
      "hoa văn hình học",
      "ngôi sao",
      "hồi giáo",
      "giàn hoa",
      "bóng nắng",
      "đối xứng",
      "kiến trúc"
    ],
    "bestFor": [
      "Khách sạn, khu nghỉ dưỡng",
      "Gạch bông, vách ngăn",
      "Chủ đề Trung Đông"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "islamic geometry",
      "girih",
      "star lattice",
      "patterned shadow"
    ],
    "stylePrompt": "Interlaced geometric lattice in the Islamic tradition: straight bevelled straps weave over and under each other into repeating many-pointed stars and polygons, perfectly symmetrical. Hard sunlight passes through the openings and prints the same star pattern as shadow on the floor and on whatever rests below. Start looking straight down through the lattice, then descend through the central star.",
    "exampleSubject": "giàn hoa văn che sân quán trà, bóng sao in lên bàn ghế mây"
  },
  {
    "id": "cp-in-ca",
    "ngayThem": "2027-01-01",
    "tag": "@gyotaku-fish-print",
    "nameVi": "In hình con cá thật lên giấy",
    "nameEn": "Gyotaku Fish Print",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/516.json",
    "previewUrl": "/demos/cp-in-ca.webp",
    "demoVideoUrl": "/demos/cp-in-ca.mp4",
    "fileTai": {
      "anh": "/demos/cp-in-ca.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Tờ giấy ẩm lật khỏi con cá, để lại bản in mực đen rõ từng vảy và gai vây; cây cọ chấm thêm con mắt.",
    "tuKhoaVi": [
      "in cá",
      "mực đen",
      "nhật bản",
      "giấy dó",
      "hải sản",
      "vảy cá",
      "quán sushi"
    ],
    "bestFor": [
      "Quán hải sản, quán Nhật",
      "Thực đơn, tranh treo",
      "Bao bì cá khô, nước mắm"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "gyotaku",
      "fish rubbing",
      "ink print"
    ],
    "stylePrompt": "Japanese fish-rubbing print: a real subject is inked and pressed against damp handmade paper, then the sheet is peeled back to show a life-size impression in one dark ink. Scales, fins and ridges print as fine broken texture, heavier ink on raised parts, dry patches and paper grain showing through. Top-down view on a dark wooden table, soft daylight.",
    "exampleSubject": "con cá thu Phú Quốc in mực lên giấy dó, có dấu triện nhỏ"
  },
  {
    "id": "cp-ap-phich-ba-lan",
    "ngayThem": "2027-01-01",
    "tag": "@polish-poster",
    "nameVi": "Áp phích một hình ẩn ý, nét cọ thô",
    "nameEn": "Polish Poster",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/580.json",
    "previewUrl": "/demos/cp-ap-phich-ba-lan.webp",
    "demoVideoUrl": "/demos/cp-ap-phich-ba-lan.mp4",
    "fileTai": {
      "anh": "/demos/cp-ap-phich-ba-lan.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Đôi môi đỏ quét cọ thô chiếm trọn nền giấy kem, phím máy chữ bật lên thay hàm răng rồi bị môi khép lại.",
    "tuKhoaVi": [
      "áp phích",
      "ẩn dụ",
      "môi đỏ",
      "cọ thô",
      "sân khấu",
      "máy chữ",
      "kịch"
    ],
    "bestFor": [
      "Áp phích kịch, phim, hòa nhạc",
      "Bìa sách, bìa podcast",
      "Chiến dịch xã hội"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "polish school of posters",
      "visual metaphor",
      "painted poster"
    ],
    "stylePrompt": "Mid-century painted theatre poster built on one surprising visual metaphor: two unrelated things fused into a single big image in the centre of a plain aged-paper background. Rough dry-brush edges, broken flat colour masses, very few colours, no realistic shading, small hand-made lettering used as part of the picture. A single simple movement delivers the idea.",
    "exampleSubject": "cái loa phường có cánh hoa thay miệng loa, dòng chữ nhỏ tên vở kịch"
  },
  {
    "id": "cp-do-choi-go",
    "ngayThem": "2027-01-01",
    "tag": "@turned-wooden-toy",
    "nameVi": "Đồ chơi gỗ tiện tròn, lộ vân gỗ",
    "nameEn": "Turned Wooden Toy",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/627.json",
    "previewUrl": "/demos/cp-do-choi-go.webp",
    "demoVideoUrl": "/demos/cp-do-choi-go.mp4",
    "fileTai": {
      "anh": "/demos/cp-do-choi-go.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chú vịt gỗ sáng màu lắc lư gõ mỏ vào quả sồi, thấy rõ vân gỗ uốn theo thân tròn, phông xanh bạc hà trơn.",
    "tuKhoaVi": [
      "đồ chơi gỗ",
      "gỗ tiện",
      "con vịt",
      "vân gỗ",
      "trẻ em",
      "mộc",
      "lật đật"
    ],
    "bestFor": [
      "Đồ chơi, đồ cho bé",
      "Linh vật thương hiệu thân thiện",
      "Nội thất gỗ"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "wooden toy",
      "lathe turned",
      "beech wood"
    ],
    "stylePrompt": "Simple wooden toy character turned on a lathe: a few smooth rounded volumes pegged together, pale natural timber with growth rings and long grain wrapping around the curves, one or two parts in a darker wood, tiny glossy bead eyes. Satin waxed finish. Plain soft-gradient studio backdrop, large soft light, gentle rocking movement with real weight.",
    "exampleSubject": "con lật đật hình chú trâu bằng gỗ cao su"
  },
  {
    "id": "cp-bong-dai",
    "ngayThem": "2027-01-01",
    "tag": "@long-shadow-graphic",
    "nameVi": "Hình phẳng đổ bóng dài thành hình khác",
    "nameEn": "Long-Shadow Graphic",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/628.json",
    "previewUrl": "/demos/cp-bong-dai.webp",
    "demoVideoUrl": "/demos/cp-bong-dai.mp4",
    "fileTai": {
      "anh": "/demos/cp-bong-dai.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Quân tốt đỏ phẳng trên nền nhạt, bóng xanh đậm kéo dài và đổi dần thành quân hậu đội vương miện.",
    "tuKhoaVi": [
      "bóng dài",
      "hình phẳng",
      "cờ vua",
      "quân tốt",
      "ẩn dụ",
      "logo",
      "đồ họa"
    ],
    "bestFor": [
      "Nói về ước mơ, phát triển",
      "Logo, biểu tượng app",
      "Áp phích tối giản"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "long shadow",
      "flat design",
      "two colour graphic"
    ],
    "stylePrompt": "Flat graphic with one dominant object in a single solid colour and an extra-long diagonal shadow in one dark solid colour, hard-edged and without blur, on a pale plain background. As the light lowers, the shadow stretches and turns into the silhouette of what the object wants to become. Only three flat colours in total, huge empty space, no texture.",
    "exampleSubject": "hạt thóc nhỏ đổ bóng dài thành cây đa"
  },
  {
    "id": "cp-soc-den-trang",
    "ngayThem": "2027-01-01",
    "tag": "@op-art-stripes",
    "nameVi": "Sọc đen trắng gây ảo giác",
    "nameEn": "Op Art Stripes",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/463.json",
    "previewUrl": "/demos/cp-soc-den-trang.webp",
    "demoVideoUrl": "/demos/cp-soc-den-trang.mp4",
    "fileTai": {
      "anh": "/demos/cp-soc-den-trang.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Hai thợ áo cam kéo chiếc ghế sọc qua khung cửa, sọc đen trắng uốn cong khắp tường khiến mắt thấy như đang rung.",
    "tuKhoaVi": [
      "ảo giác",
      "sọc đen trắng",
      "đánh lừa mắt",
      "op art",
      "ghế",
      "vằn"
    ],
    "bestFor": [
      "Thời trang, nội thất cá tính",
      "Áp phích sự kiện",
      "Đoạn mở đầu bắt mắt"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "op art",
      "black and white stripes",
      "moire"
    ],
    "stylePrompt": "Op Art room: every wall, floor and piece of furniture is covered in high-contrast black and white stripes that bend, swell and narrow around the forms, so layered patterns shimmer when anything moves. Shapes are recognised only by the way the stripes curve. One flat accent colour on the characters to hold the eye. Even light, frontal stage-like view.",
    "exampleSubject": "cô gái mặc áo dài một màu đi qua căn phòng kín sọc đen trắng"
  },
  {
    "id": "cp-khoi-troi",
    "ngayThem": "2027-01-01",
    "tag": "@suprematist-composition",
    "nameVi": "Khối hình học trôi nghiêng trên nền trống",
    "nameEn": "Suprematist Composition",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/459.json",
    "previewUrl": "/demos/cp-khoi-troi.webp",
    "demoVideoUrl": "/demos/cp-khoi-troi.mp4",
    "fileTai": {
      "anh": "/demos/cp-khoi-troi.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Thanh đen, ô vuông đỏ, dải xanh và vàng đặt chéo trên nền trắng ngà; một khối rơi xuống làm cả thanh bập bênh.",
    "tuKhoaVi": [
      "hình học",
      "trừu tượng",
      "khối vuông",
      "nghiêng",
      "tối giản",
      "bập bênh",
      "nga"
    ],
    "bestFor": [
      "Áp phích triển lãm",
      "Logo chuyển động",
      "Minh họa cân bằng, tác động"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "suprematism",
      "abstract geometry",
      "floating shapes"
    ],
    "stylePrompt": "Suprematist abstract composition: a handful of plain rectangles, bars and squares float at tilted angles on an off-white field, with no figures, no letters and no ground line. Tension comes only from size, angle and empty space. Flat matte paint with slight paper grain, thin soft shadows lifting the shapes off the surface. One shape moves and the others react to its weight.",
    "exampleSubject": "các khối màu nghiêng dần rồi cân bằng, gợi hình đòn gánh"
  },
  {
    "id": "cp-mang-mau-ke-den",
    "ngayThem": "2027-01-01",
    "tag": "@de-stijl-interior",
    "nameVi": "Căn phòng mảng màu cơ bản kẻ đen",
    "nameEn": "De Stijl Interior",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/120.json",
    "previewUrl": "/demos/cp-mang-mau-ke-den.webp",
    "demoVideoUrl": "/demos/cp-mang-mau-ke-den.mp4",
    "fileTai": {
      "anh": "/demos/cp-mang-mau-ke-den.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chú mèo đen trắng nhảy qua căn phòng ghép từ tấm phẳng đỏ, vàng, xanh, trắng và các thanh đen vuông góc.",
    "tuKhoaVi": [
      "mảng màu",
      "kẻ đen",
      "màu cơ bản",
      "mondrian",
      "nội thất",
      "con mèo",
      "hình học"
    ],
    "bestFor": [
      "Nội thất, kiến trúc",
      "Thời trang khối màu",
      "Bối cảnh cho nhân vật"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "de stijl",
      "neoplasticism",
      "primary colours",
      "black grid"
    ],
    "stylePrompt": "De Stijl space in 3D: walls, shelves and furniture reduced to flat rectangular planes and straight bars meeting only at right angles, a few pure primary-colour panels set among large white and grey ones, thick black lines sliding past each other at the corners. Asymmetrical balance, hard sunlight with clean shadows, no curves except the living character.",
    "exampleSubject": "quán cà phê ghép từ tấm phẳng màu và thanh đen, có chú mèo mướp"
  },
  {
    "id": "cp-vi-lai",
    "ngayThem": "2027-01-01",
    "tag": "@futurist-motion",
    "nameVi": "Tốc độ cắt thành lớp kiểu vị lai",
    "nameEn": "Futurist Motion",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/382.json",
    "previewUrl": "/demos/cp-vi-lai.webp",
    "demoVideoUrl": "/demos/cp-vi-lai.mp4",
    "fileTai": {
      "anh": "/demos/cp-vi-lai.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Hai tay đua xe đạp lao trên đường gỗ, thân người kéo theo các mảng màu trong suốt xếp lớp và nét cọ xiên.",
    "tuKhoaVi": [
      "tốc độ",
      "vị lai",
      "xe đạp",
      "đua xe",
      "thể thao",
      "lớp màu",
      "nét cọ",
      "chuyển động"
    ],
    "bestFor": [
      "Thể thao, giải chạy, giải đua",
      "Giày, xe đạp",
      "Áp phích năng lượng"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "futurism",
      "dynamism",
      "speed lines",
      "cycling"
    ],
    "stylePrompt": "Futurist painting in motion: a fast subject leaves overlapping translucent slices of itself, sharp wedge-shaped planes of colour sweeping behind and through the body. Broken diagonal brush strokes follow the direction of speed across ground and sky, canvas texture visible, strong warm and cool contrast. Low dynamic camera angles, everything leaning forward.",
    "exampleSubject": "đua ghe ngo, mái chèo và thân ghe tách thành lớp màu"
  },
  {
    "id": "cp-da-thu",
    "ngayThem": "2027-01-01",
    "tag": "@fauvist-paint",
    "nameVi": "Tranh màu gắt, da cam nước xanh",
    "nameEn": "Fauvist Paint",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/270.json",
    "previewUrl": "/demos/cp-da-thu.webp",
    "demoVideoUrl": "/demos/cp-da-thu.mp4",
    "fileTai": {
      "anh": "/demos/cp-da-thu.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Người bơi vẽ bằng da cam rực, áo xanh chanh giữa nước xanh đậm vằn đỏ; nét cọ thô và viền tối đứt đoạn.",
    "tuKhoaVi": [
      "màu gắt",
      "dã thú",
      "rực rỡ",
      "nét cọ",
      "hồ bơi",
      "sơn dầu",
      "tương phản màu"
    ],
    "bestFor": [
      "Du lịch hè, hồ bơi",
      "Áp phích âm nhạc",
      "Tranh trang trí"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "fauvism",
      "wild colour",
      "expressive brushwork"
    ],
    "stylePrompt": "Fauvist oil painting: colour is chosen for energy instead of realism, so skin, water, shadows and buildings take intense unmixed complementary hues placed side by side. Loose thick strokes, broken dark contours, patches of bare ground showing, flat simplified shapes. Light is shown by changing hue, never by grey shading. Painted texture moves with the action.",
    "exampleSubject": "chợ nổi Cái Răng với nước tím, ghe cam, da người xanh vàng"
  },
  {
    "id": "cp-vay-son",
    "ngayThem": "2027-01-01",
    "tag": "@abstract-expressionism",
    "nameVi": "Nét cọ lớn trên lớp sơn vẩy rối",
    "nameEn": "Abstract Expressionism",
    "category": "video",
    "subCategory": "Hoạt hình & thủ công",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/452.json",
    "previewUrl": "/demos/cp-vay-son.webp",
    "demoVideoUrl": "/demos/cp-vay-son.mp4",
    "fileTai": {
      "anh": "/demos/cp-vay-son.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Cây cọ kéo một vệt sơn trắng dày uốn vòng trên nền chằng chịt dây sơn đen, đỏ, xanh két và vàng.",
    "tuKhoaVi": [
      "vẩy sơn",
      "trừu tượng",
      "cọ lớn",
      "sơn nhỏ giọt",
      "hội họa",
      "nghệ thuật"
    ],
    "bestFor": [
      "Bán sơn, họa cụ",
      "Mở đầu kênh nghệ thuật",
      "Nền cho tên thương hiệu"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "abstract expressionism",
      "drip painting",
      "action painting"
    ],
    "stylePrompt": "Action painting close-up: a dense web of thrown and dripped paint lines in several colours covers raw canvas, strings crossing over each other with real thickness, splatters and pools. One huge loaded brush pulls a single confident stroke across the chaos, bristle grooves and wet shine visible, paint thinning into threads as it lifts. Low side light, camera follows the brush.",
    "exampleSubject": "vệt cọ lớn uốn thành chữ S của thương hiệu trên nền sơn vẩy"
  },
  {
    "id": "cp-dolly-zoom",
    "ngayThem": "2027-01-01",
    "tag": "@dolly-zoom",
    "nameVi": "Phông nền phình to quanh nhân vật đứng yên",
    "nameEn": "Dolly Zoom",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/583.json",
    "previewUrl": "/demos/cp-dolly-zoom.webp",
    "demoVideoUrl": "/demos/cp-dolly-zoom.mp4",
    "fileTai": {
      "anh": "/demos/cp-dolly-zoom.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Phi hành gia giữ nguyên cỡ giữa khung hình trong khi hành tinh có vành phía sau lớn dần tới mức choán cả bầu trời.",
    "tuKhoaVi": [
      "dolly zoom",
      "phông nền giãn",
      "góc máy",
      "chóng mặt",
      "phi hành gia",
      "hành tinh",
      "kịch tính"
    ],
    "bestFor": [
      "Khoảnh khắc nhận ra sự thật",
      "Cảnh choáng ngợp trong phim",
      "Mở đầu kịch tính"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "dolly zoom",
      "vertigo effect",
      "zolly"
    ],
    "stylePrompt": "Dolly zoom shot: the camera moves back while zooming in, so the main character stays exactly the same size in the centre of frame while the background swells and crowds in behind them. Strong converging lines such as rails or corridors make the change of perspective obvious. Smooth continuous move, subject almost still, cinematic light, unsettling sense of scale.",
    "exampleSubject": "cô gái đứng đầu cầu Long Biên, cây cầu phía sau dồn lại gần"
  },
  {
    "id": "cp-den-chop-vet",
    "ngayThem": "2027-01-01",
    "tag": "@rear-curtain-flash",
    "nameVi": "Vật rõ nét kéo vệt sáng phía sau",
    "nameEn": "Rear-Curtain Flash",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/584.json",
    "previewUrl": "/demos/cp-den-chop-vet.webp",
    "demoVideoUrl": "/demos/cp-den-chop-vet.mp4",
    "fileTai": {
      "anh": "/demos/cp-den-chop-vet.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chiếc giày trượt bốn bánh sắc nét lướt qua nền xanh tối, bánh xe kéo theo dải sáng cam và bóng mờ của chính nó.",
    "tuKhoaVi": [
      "đèn chớp",
      "vệt sáng",
      "giày trượt",
      "phơi sáng",
      "tốc độ",
      "chụp đêm",
      "kéo vệt"
    ],
    "bestFor": [
      "Giày, đồ thể thao",
      "Xe máy, xe điện",
      "Clip sản phẩm có tốc độ"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "rear curtain sync",
      "flash and blur",
      "light trails"
    ],
    "stylePrompt": "Rear-curtain flash photography: the moving subject is frozen razor sharp at the front of its path while smooth ribbons of light and a ghostly blur trail only behind it, never in front. Dark plain studio with a faint coloured glow, glossy floor reflection, crisp flash detail on texture and stitching, small lights on the subject drawing continuous streaks.",
    "exampleSubject": "đôi giày chạy bộ lướt qua, đế giày kéo vệt sáng"
  },
  {
    "id": "cp-nen-xoay",
    "ngayThem": "2027-01-01",
    "tag": "@petzval-swirl-portrait",
    "nameVi": "Chân dung nền xoáy tròn",
    "nameEn": "Petzval Swirl Portrait",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/585.json",
    "previewUrl": "/demos/cp-nen-xoay.webp",
    "demoVideoUrl": "/demos/cp-nen-xoay.mp4",
    "fileTai": {
      "anh": "/demos/cp-nen-xoay.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Con cáo lông cam quay nhìn thẳng ống kính, rõ nét ở giữa, còn đốm lá phía sau xoáy thành vòng quanh đầu.",
    "tuKhoaVi": [
      "nền xoáy",
      "bokeh",
      "chân dung",
      "con cáo",
      "ống kính cổ",
      "xóa phông",
      "lá cây"
    ],
    "bestFor": [
      "Chân dung ngoài trời",
      "Ảnh cưới, kỷ yếu",
      "Thú cưng"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "petzval lens",
      "swirly bokeh",
      "portrait"
    ],
    "stylePrompt": "Portrait shot on a vintage Petzval lens: the subject's face in the centre is crisp, and sharpness falls away quickly towards the edges. Sunlit leaves behind become bright oval highlights that stretch and curve into a swirling ring around the head, gentle darkening in the corners. Warm natural light, calm close framing, subject turns slowly to the lens.",
    "exampleSubject": "cô dâu đứng dưới giàn hoa giấy, nền hoa xoáy quanh"
  },
  {
    "id": "cp-hong-ngoai",
    "ngayThem": "2027-01-01",
    "tag": "@infrared-black-and-white",
    "nameVi": "Ảnh hồng ngoại lá trắng trời đen",
    "nameEn": "Infrared Black and White",
    "category": "video",
    "subCategory": "Kỹ thuật quay đặc biệt",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/572.json",
    "previewUrl": "/demos/cp-hong-ngoai.webp",
    "demoVideoUrl": "/demos/cp-hong-ngoai.mp4",
    "fileTai": {
      "anh": "/demos/cp-hong-ngoai.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chiếc thuyền buồm đen lướt qua hồ; cây và lau sậy trắng như phủ tuyết, trời đen thẫm, mặt nước tối.",
    "tuKhoaVi": [
      "hồng ngoại",
      "đen trắng",
      "lá trắng",
      "trời đen",
      "phong cảnh",
      "thuyền buồm",
      "mộng mị"
    ],
    "bestFor": [
      "Phong cảnh khác lạ",
      "Bìa nhạc, bìa sách",
      "Cảnh giấc mơ trong phim"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "infrared photography",
      "white foliage",
      "black sky"
    ],
    "stylePrompt": "Black and white infrared landscape: all living leaves and grass glow bright white as if covered in frost, clear sky and water turn almost black, clouds stand out softly, man-made dark materials stay dark. Fine film grain, strong sunlight with real shadows, quiet composition, slight glow around the brightest foliage. No colour at all.",
    "exampleSubject": "hồ Tuyền Lâm với rặng thông trắng xóa và chiếc thuyền nhỏ"
  },
  {
    "id": "cp-phim-bac",
    "ngayThem": "2027-01-01",
    "tag": "@bleach-bypass",
    "nameVi": "Phim bạc màu, tương phản gắt",
    "nameEn": "Bleach Bypass",
    "category": "video",
    "subCategory": "Điện ảnh & kể chuyện",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/574.json",
    "previewUrl": "/demos/cp-phim-bac.webp",
    "demoVideoUrl": "/demos/cp-phim-bac.mp4",
    "fileTai": {
      "anh": "/demos/cp-phim-bac.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Bánh tàu hơi nước đỏ xỉn quay giữa hơi trắng; kim loại ánh bạc, vùng tối đen đặc, gần như không còn màu.",
    "tuKhoaVi": [
      "phim bạc màu",
      "tương phản",
      "tàu hỏa",
      "hơi nước",
      "lạnh",
      "gai góc",
      "kim loại"
    ],
    "bestFor": [
      "Phim hành động, chiến tranh",
      "Xưởng cơ khí, máy móc",
      "Quảng cáo nam tính"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "bleach bypass",
      "desaturated",
      "high contrast film"
    ],
    "stylePrompt": "Bleach-bypass film look: colour is drained until only a trace of the strongest hue remains, contrast is steep with dense black shadows and hard silvery highlights, metallic surfaces look wet and gritty, visible film grain. Overcast cold light, steam or dust in the air, tight shots of heavy texture. Harsh, physical, serious mood.",
    "exampleSubject": "thợ rèn đập sắt trong xưởng tối, tia lửa gần như mất màu"
  },
  {
    "id": "cp-gan-xa-cung-net",
    "ngayThem": "2027-01-01",
    "tag": "@split-diopter",
    "nameVi": "Gần và xa cùng nét trong một khung",
    "nameEn": "Split Diopter",
    "category": "video",
    "subCategory": "Điện ảnh & kể chuyện",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/355.json",
    "previewUrl": "/demos/cp-gan-xa-cung-net.webp",
    "demoVideoUrl": "/demos/cp-gan-xa-cung-net.mp4",
    "fileTai": {
      "anh": "/demos/cp-gan-xa-cung-net.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chiếc tai đeo khuyên ngọc choán nửa khung, nửa kia là người phục vụ cầm nhẫn ở xa; cả hai cùng rõ nét.",
    "tuKhoaVi": [
      "gần xa cùng nét",
      "ống kính chia",
      "hồi hộp",
      "góc máy",
      "khuyên tai",
      "nghe lén",
      "trinh thám"
    ],
    "bestFor": [
      "Cảnh nghe lén, nghi ngờ",
      "Trang sức",
      "Phim ngắn hồi hộp"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "split diopter",
      "deep focus",
      "suspense"
    ],
    "stylePrompt": "Split-diopter shot: one half of the frame holds an extreme close-up, the other half a figure several metres away, and both are perfectly sharp at the same time. A narrow soft blurred seam between the two halves, hidden along a vertical edge such as a door frame. Tense stillness, small gestures, moody practical lamps, rich interior.",
    "exampleSubject": "nửa khung là con mắt bà chủ, nửa kia là người làm mở ngăn tủ"
  },
  {
    "id": "cp-anh-kinh",
    "ngayThem": "2027-01-01",
    "tag": "@wet-plate-glass-photo",
    "nameVi": "Tấm ảnh kính xưa đổi từ âm sang dương",
    "nameEn": "Wet-Plate Glass Photo",
    "category": "video",
    "subCategory": "Điện ảnh & kể chuyện",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/474.json",
    "previewUrl": "/demos/cp-anh-kinh.webp",
    "demoVideoUrl": "/demos/cp-anh-kinh.mp4",
    "fileTai": {
      "anh": "/demos/cp-anh-kinh.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Hai tay cầm tấm kính ố mép; khi nền phía sau tối đi, hình gia đình trắng mờ hiện thành ảnh đen bạc nghiêm nghị.",
    "tuKhoaVi": [
      "ảnh kính",
      "ảnh cổ",
      "ảnh gia đình",
      "thế kỷ 19",
      "đen trắng",
      "âm bản",
      "hoài niệm"
    ],
    "bestFor": [
      "Chuyện gia đình, hồi ký",
      "Phim tài liệu lịch sử",
      "Chuyện ma, bí ẩn"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "wet plate collodion",
      "ambrotype",
      "antique photo"
    ],
    "stylePrompt": "Antique wet-plate collodion photograph on glass: silvery grey tones on black, uneven chemical edges, streaks, specks and peeled corners, sitters stiff and staring with slight blur where someone moved. Held in the hand, the plate looks like a pale negative over a light background and flips into a rich positive image when something dark slides behind it.",
    "exampleSubject": "ảnh cưới của ông bà trên tấm kính cũ, hiện rõ khi đặt lên vải đen"
  },
  {
    "id": "cp-anh-nghieng",
    "ngayThem": "2027-01-01",
    "tag": "@lenticular-card",
    "nameVi": "Tấm thẻ nghiêng qua nghiêng lại đổi hình",
    "nameEn": "Lenticular Card",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/604.json",
    "previewUrl": "/demos/cp-anh-nghieng.webp",
    "demoVideoUrl": "/demos/cp-anh-nghieng.mp4",
    "fileTai": {
      "anh": "/demos/cp-anh-nghieng.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Nghiêng tấm thẻ gân nhựa, máy bay đỏ lao qua vòng vàng ra khỏi khung; nghiêng ngược lại thì bay lùi vào mây.",
    "tuKhoaVi": [
      "ảnh nghiêng",
      "ảnh 3d",
      "thẻ nhựa",
      "đổi hình",
      "máy bay",
      "đồ chơi",
      "quà tặng kèm"
    ],
    "bestFor": [
      "Quà tặng kèm, thẻ sưu tầm",
      "Trước và sau",
      "Thiệp, vé sự kiện"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "lenticular print",
      "3d postcard",
      "tilt card"
    ],
    "stylePrompt": "Lenticular 3D picture card: a thick plastic card with fine vertical ribs and a rounded border. Tilting it left and right plays a short scene with strong layered depth, parts of the picture appearing to come out past the frame, faint ghosting between steps and a soft sheen sliding across the ribs. The card floats against a plain warm backdrop.",
    "exampleSubject": "thẻ nghiêng thấy nụ sen, nghiêng lại thấy hoa nở"
  },
  {
    "id": "cp-tivi-long-tivi",
    "ngayThem": "2027-01-01",
    "tag": "@video-feedback-loop",
    "nameVi": "Tivi cũ quay chính nó, hình lồng vô tận",
    "nameEn": "Video Feedback Loop",
    "category": "video",
    "subCategory": "Điện ảnh & kể chuyện",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/481.json",
    "previewUrl": "/demos/cp-tivi-long-tivi.webp",
    "demoVideoUrl": "/demos/cp-tivi-long-tivi.mp4",
    "fileTai": {
      "anh": "/demos/cp-tivi-long-tivi.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Người gác cửa áo đỏ vẫy tay trước dãy tivi cũ; trong màn hình xanh ngọc, hình anh lặp nhỏ dần thành đường hầm.",
    "tuKhoaVi": [
      "tivi cũ",
      "hình lồng hình",
      "lặp vô tận",
      "camera giám sát",
      "xanh ngọc",
      "vòng lặp",
      "khách sạn"
    ],
    "bestFor": [
      "Chuyện kỳ bí, giám sát",
      "Video nhạc",
      "Chủ đề vòng lặp, mạng xã hội"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "video feedback",
      "infinite loop",
      "crt monitors",
      "video art"
    ],
    "stylePrompt": "Analogue video feedback: a camera films the old tube monitor it is connected to, so the picture repeats inside itself, smaller and slightly rotated each time, sinking into a glowing tunnel. Scan lines, soft colour fringing, rolling bars, each copy a fraction of a second late. A real person stands beside the bulky monitors, lit by the screen glow in a dark room.",
    "exampleSubject": "anh bảo vệ chung cư vẫy tay, màn hình lồng hình mình vô tận"
  },
  {
    "id": "cp-quan-ven-duong",
    "ngayThem": "2027-01-01",
    "tag": "@googie-diner",
    "nameVi": "Quán ven đường thập niên 50 lúc chạng vạng",
    "nameEn": "Googie Diner",
    "category": "video",
    "subCategory": "Điện ảnh & kể chuyện",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/599.json",
    "previewUrl": "/demos/cp-quan-ven-duong.webp",
    "demoVideoUrl": "/demos/cp-quan-ven-duong.mp4",
    "fileTai": {
      "anh": "/demos/cp-quan-ven-duong.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Mái quán vút chéo viền đèn hồng xanh, biển mũi tên bóng vàng sáng dần từng chữ, xe cổ màu ngọc đỗ trước cửa.",
    "tuKhoaVi": [
      "quán ăn",
      "ven đường",
      "thập niên 50",
      "biển hiệu",
      "xe cổ",
      "hoàng hôn",
      "mái vút",
      "mỹ"
    ],
    "bestFor": [
      "Quán ăn, quán cà phê kiểu cũ",
      "Mở đầu chuyến đi",
      "Áp phích khai trương"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "googie architecture",
      "1950s diner",
      "roadside sign"
    ],
    "stylePrompt": "Mid-century roadside architecture at dusk: a low building with a dramatic upswept roof, slanted posts, big glass front and a tall sign with a starburst, stacked letter panels and a curved arrow of chasing bulbs. Thin neon tubes along the roof edge, warm interior lamps, a chrome-trimmed classic car, silhouetted trees and a smooth gradient sky. Clean stylised 3D.",
    "exampleSubject": "quán hủ tiếu ven quốc lộ mái vút, biển mũi tên sáng đèn, xe máy cũ đỗ trước"
  }
];

/** Mẫu giải thích, số liệu và màn hình cùng nguồn. */
export const MAU_CPP_EXPLAINER: StyleItem[] = [
  {
    "id": "cp-bang-lat-cham",
    "ngayThem": "2027-01-01",
    "tag": "@flip-dot-sign",
    "nameVi": "Bảng chỉ đường lật từng chấm tròn",
    "nameEn": "Flip-Dot Sign",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/281.json",
    "previewUrl": "/demos/cp-bang-lat-cham.webp",
    "demoVideoUrl": "/demos/cp-bang-lat-cham.mp4",
    "fileTai": {
      "anh": "/demos/cp-bang-lat-cham.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Mũi tên vàng trên bảng đen đổi hướng khi từng đĩa tròn lật mặt lan thành sóng, người giao hàng đạp xe chờ bên dưới.",
    "tuKhoaVi": [
      "bảng lật",
      "chấm tròn",
      "bến xe",
      "mũi tên",
      "bảng thông báo",
      "bảng đen",
      "giao hàng"
    ],
    "bestFor": [
      "Thông báo, đổi giờ, đổi giá",
      "Chỉ đường, giao hàng",
      "Mở đầu có chữ chạy"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "flip dot display",
      "flip disc",
      "transit sign"
    ],
    "stylePrompt": "Electromechanical flip-disc sign: a dark board packed with rows of small round discs, each with one bright side and one dark side. The picture changes as discs physically flip over in a travelling wave, some caught edge-on mid-turn. Bold low-resolution arrows, icons or words made only of dots, real outdoor light and tiny shadows on each disc, sturdy metal frame.",
    "exampleSubject": "bảng chấm ở bến xe lật từ chữ HẾT VÉ sang CÒN VÉ"
  },
  {
    "id": "cp-huynh-quang-xe",
    "ngayThem": "2027-01-01",
    "tag": "@vacuum-fluorescent-display",
    "nameVi": "Đồng hồ xe phát sáng xanh ngọc kiểu cũ",
    "nameEn": "Vacuum Fluorescent Display",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/288.json",
    "previewUrl": "/demos/cp-huynh-quang-xe.webp",
    "demoVideoUrl": "/demos/cp-huynh-quang-xe.mp4",
    "fileTai": {
      "anh": "/demos/cp-huynh-quang-xe.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Cánh quạt xếp từ các ô sáng xanh ngọc quay sau mặt kính taplo tím; vé gửi xe bay tới che mất khe gió.",
    "tuKhoaVi": [
      "màn hình huỳnh quang",
      "xanh ngọc",
      "taplo",
      "xe hơi",
      "đồng hồ xe",
      "hoài cổ",
      "thập niên 80"
    ],
    "bestFor": [
      "Giới thiệu xe, đồ điện tử",
      "Giao diện kiểu cũ",
      "Nhạc synth, đêm"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "vacuum fluorescent display",
      "retro dashboard",
      "glowing segments"
    ],
    "stylePrompt": "Retro vacuum-fluorescent instrument panel: pictures and numbers built from separate glowing segments with crisp gaps, faint unlit segments still visible, fine grid wires across the glass, soft halo and a short afterglow as segments switch. Set in a dark moulded dashboard with knobs and vents, coloured reflections on the curved glass, close camera.",
    "exampleSubject": "đồng hồ xe máy đời cũ hiện tốc độ bằng ô sáng khi chạy đêm"
  },
  {
    "id": "cp-ky-tu-mau",
    "ngayThem": "2027-01-01",
    "tag": "@colour-ascii-art",
    "nameVi": "Hình ghép từ chữ cái nhiều màu",
    "nameEn": "Colour ASCII Art",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/533.json",
    "previewUrl": "/demos/cp-ky-tu-mau.webp",
    "demoVideoUrl": "/demos/cp-ky-tu-mau.mp4",
    "fileTai": {
      "anh": "/demos/cp-ky-tu-mau.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Đầu mèo vằn quay lại nhìn thẳng, cả bộ lông, đôi mắt xanh và ria đều ghép từ chữ cái nhỏ phát sáng trên nền đen.",
    "tuKhoaVi": [
      "ký tự",
      "ascii",
      "chữ cái",
      "con mèo",
      "lập trình",
      "mã máy",
      "phát sáng",
      "nền đen"
    ],
    "bestFor": [
      "Kênh lập trình, công nghệ",
      "Ảnh đại diện động",
      "Mở đầu video về AI"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "ascii art",
      "text mode",
      "coloured characters"
    ],
    "stylePrompt": "Full-colour ASCII rendering: the subject is made entirely of small monospaced letters, digits and symbols on a fixed grid against a near-black background. Denser characters make brighter areas, thinner ones make shadows, and every character takes the local colour of the subject. Slight phosphor glow, characters keep flickering as the form turns in 3D, still readable as a solid object.",
    "exampleSubject": "đầu lân ghép từ chữ cái, quay lại chớp mắt"
  },
  {
    "id": "cp-dem-bang-hinh",
    "ngayThem": "2027-01-01",
    "tag": "@isotype-pictogram-chart",
    "nameVi": "Số liệu đếm bằng hàng hình giống nhau",
    "nameEn": "Isotype Pictogram Chart",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/624.json",
    "previewUrl": "/demos/cp-dem-bang-hinh.webp",
    "demoVideoUrl": "/demos/cp-dem-bang-hinh.mp4",
    "fileTai": {
      "anh": "/demos/cp-dem-bang-hinh.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Hàng bảy con chim đỏ và hàng ba con; từng con bay xuống tới khi hai hàng bằng nhau, nền kem trống.",
    "tuKhoaVi": [
      "số liệu",
      "biểu đồ hình",
      "đếm",
      "so sánh",
      "con chim",
      "hàng",
      "thống kê"
    ],
    "bestFor": [
      "So sánh số lượng dễ hiểu",
      "Dạy toán cho bé",
      "Báo cáo ngắn"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "isotype",
      "pictorial statistics",
      "unit chart"
    ],
    "stylePrompt": "Pictorial statistics: each unit of data is one identical simple icon, lined up in straight evenly spaced rows so amounts can be compared by counting. Icons are flat shapes with one main colour and a few dark details, very light shadow, plain pale background, no axes and no decoration. When the numbers change, single icons move from one row to another.",
    "exampleSubject": "mỗi bát phở là mười khách, hàng buổi sáng so với hàng buổi tối"
  },
  {
    "id": "cp-nut-noi",
    "ngayThem": "2027-01-01",
    "tag": "@neumorphic-control",
    "nameVi": "Nút gạt nổi lên từ chính mặt nền",
    "nameEn": "Neumorphic Control",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/626.json",
    "previewUrl": "/demos/cp-nut-noi.webp",
    "demoVideoUrl": "/demos/cp-nut-noi.mp4",
    "fileTai": {
      "anh": "/demos/cp-nut-noi.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Núm tròn trượt từ mặt trăng sang mặt trời trong rãnh lõm, nút và nền cùng một màu, chỉ phân biệt nhờ bóng mềm.",
    "tuKhoaVi": [
      "nút gạt",
      "công tắc",
      "giao diện",
      "app",
      "cùng màu nền",
      "bóng mềm",
      "sáng tối"
    ],
    "bestFor": [
      "Giới thiệu app, nhà thông minh",
      "Minh họa bật tắt",
      "Bộ giao diện tối giản"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "neumorphism",
      "soft ui",
      "toggle switch"
    ],
    "stylePrompt": "Neumorphic interface: buttons, tracks and icons are moulded out of the same smooth satin panel as the background, so nothing has an outline or a different colour. Shape is shown only by a soft highlight on one side and a soft shadow on the other; pressed parts sink, active parts rise. Rounded forms, one light source, very close straight-on view. The panel tint shifts gently when the state changes.",
    "exampleSubject": "công tắc đèn phòng ngủ gạt từ đêm sang sáng"
  },
  {
    "id": "cp-sonar-ho-phach",
    "ngayThem": "2027-01-01",
    "tag": "@side-scan-sonar",
    "nameVi": "Quét sonar một màu hổ phách, bóng đen dài",
    "nameEn": "Side-Scan Sonar",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/140.json",
    "previewUrl": "/demos/cp-sonar-ho-phach.webp",
    "demoVideoUrl": "/demos/cp-sonar-ho-phach.mp4",
    "fileTai": {
      "anh": "/demos/cp-sonar-ho-phach.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Vạch sáng quét qua nền sạn hạt thô một màu hổ phách, chiếc xe ba bánh hiện ra cùng vệt bóng đen kéo dài.",
    "tuKhoaVi": [
      "sonar",
      "quét",
      "đáy biển",
      "hổ phách",
      "bóng dài",
      "tìm kiếm",
      "máy quét",
      "xác tàu"
    ],
    "bestFor": [
      "Chuyện tìm tàu đắm, đồ thất lạc",
      "Khoa học biển",
      "Mở đầu phim trinh thám"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "side scan sonar",
      "acoustic shadow",
      "amber scan"
    ],
    "stylePrompt": "Side-scan sonar look: the whole scene in one monochrome tint from near-black to pale, coarse echo grain and fine scan lines over the ground, objects catching a bright edge on the side facing the scanner and throwing long pure-black acoustic shadows away from it. A thin bright scan line sweeps across and reveals the seabed strip by strip. No sky, low oblique view.",
    "exampleSubject": "chiếc thuyền thúng chìm hiện dần dưới đáy biển"
  },
  {
    "id": "cp-radar-gio",
    "ngayThem": "2027-01-01",
    "tag": "@volumetric-storm-radar",
    "nameVi": "Radar quét cơn bão dựng khối",
    "nameEn": "Volumetric Storm Radar",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/562.json",
    "previewUrl": "/demos/cp-radar-gio.webp",
    "demoVideoUrl": "/demos/cp-radar-gio.mp4",
    "fileTai": {
      "anh": "/demos/cp-radar-gio.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Tia quét quay trên đĩa tròn nền tối, hiện dần khối mây xoáy xanh và đỏ cho thấy gió thổi ngược chiều nhau.",
    "tuKhoaVi": [
      "radar",
      "bão",
      "thời tiết",
      "gió xoáy",
      "dự báo",
      "bản tin",
      "mây"
    ],
    "bestFor": [
      "Bản tin thời tiết",
      "Giải thích bão",
      "Màn hình điều khiển trong phim"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "doppler radar",
      "weather visualisation",
      "storm volume"
    ],
    "stylePrompt": "Volumetric weather radar display: a dark round scope with thin range rings and tick marks seen at an angle, a bright fan-shaped beam rotating around the centre. Each sweep leaves behind soft, grainy translucent clouds of data rising above the disc, two contrasting colours showing opposite wind directions. Slow orbiting camera, glowing thin lines, no clutter.",
    "exampleSubject": "tâm bão vào Biển Đông hiện dần theo từng vòng quét"
  },
  {
    "id": "cp-song-am-khoi",
    "ngayThem": "2027-01-01",
    "tag": "@spectral-waterfall",
    "nameVi": "Âm thanh dựng thành dãy núi màu",
    "nameEn": "Spectral Waterfall",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/565.json",
    "previewUrl": "/demos/cp-song-am-khoi.webp",
    "demoVideoUrl": "/demos/cp-song-am-khoi.mp4",
    "fileTai": {
      "anh": "/demos/cp-song-am-khoi.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Tiếng kèn trombone dựng thành dãy đỉnh nhọn xếp lớp, màu chuyển từ cam sang tím; kéo cần kèn thì cả dãy nghiêng theo.",
    "tuKhoaVi": [
      "âm thanh",
      "sóng âm",
      "dải phổ",
      "nhạc cụ",
      "kèn",
      "biểu đồ 3d",
      "âm nhạc"
    ],
    "bestFor": [
      "Dạy nhạc, vật lý âm thanh",
      "Giới thiệu loa, nhạc cụ",
      "Kênh podcast, sản xuất nhạc"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "spectrogram",
      "3d waterfall plot",
      "sound visualisation"
    ],
    "stylePrompt": "3D sound landscape: many thin glowing contour lines stacked one behind another form a ridge of sharp peaks, height showing loudness and the colour gradient running from newest to oldest line. Dark empty background, the instrument or sound source floating below in polished realistic detail. The ridges bend and slide as the pitch changes.",
    "exampleSubject": "tiếng đàn bầu dựng thành dãy núi sáng uốn theo tay nhấn"
  },
  {
    "id": "cp-canh-buom-hon-loan",
    "ngayThem": "2027-01-01",
    "tag": "@lorenz-attractor",
    "nameVi": "Vệt sáng vẽ quỹ đạo hình cánh bướm",
    "nameEn": "Lorenz Attractor",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/554.json",
    "previewUrl": "/demos/cp-canh-buom-hon-loan.webp",
    "demoVideoUrl": "/demos/cp-canh-buom-hon-loan.mp4",
    "fileTai": {
      "anh": "/demos/cp-canh-buom-hon-loan.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Đốm sáng chạy mãi quanh hai vòng xoáy, để lại hàng trăm sợi mảnh màu cam và xanh thành hình cánh bướm trên nền đen.",
    "tuKhoaVi": [
      "quỹ đạo",
      "hỗn loạn",
      "cánh bướm",
      "vệt sáng",
      "toán học",
      "sợi sáng",
      "nền đen"
    ],
    "bestFor": [
      "Giải thích toán, lý thuyết hỗn loạn",
      "Nền cho bài công nghệ",
      "Hình chờ nhạc nhẹ"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "lorenz attractor",
      "chaos theory",
      "light trails"
    ],
    "stylePrompt": "Mathematical light sculpture: a single bright spark travels endlessly along a smooth looping path and leaves hundreds of hair-thin translucent filaments that never quite overlap, building two joined spiral wings in black space. Colour shifts gradually from one wing to the other, brightest near the spark with a tapering wake. Slow rotation, no text, no grid.",
    "exampleSubject": "đốm sáng vẽ hai vòng xoáy thành hình đóa sen"
  },
  {
    "id": "cp-nhua-phan-cuc",
    "ngayThem": "2027-01-01",
    "tag": "@photoelastic-stress",
    "nameVi": "Nhựa trong hiện cầu vồng khi bị ép",
    "nameEn": "Photoelastic Stress",
    "category": "explainer",
    "subCategory": "3D Explainer & Science",
    "sourceRepo": "petergpt/cpp-3d-styles",
    "sourceUrl": "https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/68.json",
    "previewUrl": "/demos/cp-nhua-phan-cuc.webp",
    "demoVideoUrl": "/demos/cp-nhua-phan-cuc.mp4",
    "fileTai": {
      "anh": "/demos/cp-nhua-phan-cuc.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Đĩa nhựa trong bị hai đầu kim loại ép, dải cầu vồng dày lên quanh các lỗ rồi đĩa nứt đôi, mảnh vụn văng ra.",
    "tuKhoaVi": [
      "phân cực",
      "cầu vồng",
      "ứng suất",
      "nhựa trong",
      "ép vỡ",
      "vật lý",
      "thí nghiệm",
      "chịu lực"
    ],
    "bestFor": [
      "Giải thích lực, độ bền",
      "Thử sản phẩm chịu lực",
      "Kênh thí nghiệm"
    ],
    "compatibleTools": [
      "Claude Code",
      "Google Flow",
      "Grok"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "photoelasticity",
      "polarised light",
      "stress pattern"
    ],
    "stylePrompt": "Photoelastic stress experiment: a clear plastic part held between polarising filters in a dark lab. As force is applied, tight rainbow contour bands bloom and crowd together around holes, corners and contact points, while relaxed areas stay clear or milky. Precise machined metal clamps, shallow depth of field, slow build-up, then a clean crack with glittering fragments.",
    "exampleSubject": "móc treo nhựa trong bị kéo căng, cầu vồng dồn về chỗ sắp gãy"
  }
];
