import type { StyleItem } from './styles.ts';

/**
 * 56 mẫu Video AI bán hàng `bh-*`: cầm sản phẩm nói, thử đồ, mở hộp, cận cảnh sản phẩm, đồ ăn thức uống.
 * Clip của RefVid (CC BY 4.0), microsoft/AVGen-Bench (MIT), coleam00/ai-content-factory (MIT) và Viral Hub tự tạo: giữ dòng ghi công ở STYLE.md và public/demos/ban-hang/NGUON.md.
 */
export const MAU_BAN_HANG: StyleItem[] = [
  {
    "id": "bh-selfie-khoe",
    "ngayThem": "2026-12-25",
    "tag": "@arm-length-selfie-product-talk",
    "nameVi": "Tự quay selfie khoe sản phẩm",
    "nameEn": "Arm-Length Selfie Product Talk",
    "category": "video",
    "subCategory": "Bán hàng & người thật",
    "sourceRepo": "coleam00/ai-content-factory",
    "sourceUrl": "https://github.com/coleam00/ai-content-factory/tree/3c6edf6d73f1d54f636c55f07b8f2a7d12e47afb",
    "previewUrl": "/demos/bh-selfie-khoe.webp",
    "demoVideoUrl": "/demos/bh-selfie-khoe.mp4",
    "clipDayDu": "/demos/bh-selfie-khoe-day-du.mp4",
    "fileTai": {
      "anh": "/demos/bh-selfie-khoe.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Cô gái giơ thẳng tay tự quay trong bếp nắng, tay kia cầm bình giữ nhiệt sát mặt, vừa nói vừa xoay cho thấy sản phẩm.",
    "tuKhoaVi": [
      "cầm sản phẩm nói",
      "review sản phẩm",
      "tự quay",
      "selfie",
      "người dùng thật",
      "bán hàng",
      "đồ gia dụng",
      "affiliate"
    ],
    "bestFor": [
      "Review sản phẩm kiểu người dùng thật",
      "Video affiliate TikTok, Reels",
      "Đồ gia dụng, đồ uống, phụ kiện"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "ugc",
      "selfie video",
      "product review",
      "talking to camera"
    ],
    "stylePrompt": "Vertical arm-length selfie filmed on a phone front camera. One person stands in a bright lived-in kitchen, one arm reaching toward the lens and the other hand holding the product beside the face at chin height. They talk straight to camera in a casual excited tone, tilt the product so every side shows, glance at it, then back at the lens. Soft window daylight, real skin texture, slight hand shake, everything in the room in focus like a phone, no captions, no music.",
    "exampleSubject": "Bình giữ nhiệt mang đi làm"
  },
  {
    "id": "bh-dung-thu-tay",
    "ngayThem": "2026-12-25",
    "tag": "@hold-show-and-apply-demo",
    "nameVi": "Vừa giới thiệu vừa dùng thử lên tay",
    "nameEn": "Hold, Show and Apply Demo",
    "category": "video",
    "subCategory": "Bán hàng & người thật",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/product-in-hand-ugc",
    "previewUrl": "/demos/bh-dung-thu-tay.webp",
    "demoVideoUrl": "/demos/bh-dung-thu-tay.mp4",
    "clipDayDu": "/demos/bh-dung-thu-tay-day-du.mp4",
    "fileTai": {
      "anh": "/demos/bh-dung-thu-tay.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Cô gái ngồi cạnh cửa sổ giơ lọ serum sát má, mở nắp rồi nhỏ lên mu bàn tay cho xem, máy đặt yên ngang ngực.",
    "tuKhoaVi": [
      "cầm sản phẩm nói",
      "dùng thử",
      "review sản phẩm",
      "mỹ phẩm",
      "serum",
      "người dùng thật",
      "bán hàng",
      "affiliate"
    ],
    "bestFor": [
      "Mỹ phẩm, chăm sóc da",
      "Sản phẩm cần cho thấy cách dùng",
      "Video affiliate TikTok, Reels"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "ugc",
      "product demo",
      "skincare",
      "hands-on review"
    ],
    "stylePrompt": "Vertical phone video on a steady stand at chest height, one person sitting near a tall window against a pale wall. Shot 1: they hold the product up next to the cheek, smile and say one short line to camera. Shot 2: closer, they open it and apply a little on the back of the hand, turning the hand to catch the light, then look back up and nod. Plain daylight, natural skin, simple everyday clothes, calm pace, no captions.",
    "exampleSubject": "Serum dưỡng ẩm cho da khô"
  },
  {
    "id": "bh-podcast",
    "ngayThem": "2026-12-25",
    "tag": "@podcast-studio-host-shot",
    "nameVi": "Trò chuyện kiểu phòng thu podcast",
    "nameEn": "Podcast Studio Host Shot",
    "category": "video",
    "subCategory": "Bán hàng & người thật",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/podcast-host",
    "previewUrl": "/demos/bh-podcast.webp",
    "demoVideoUrl": "/demos/bh-podcast.mp4",
    "fileTai": {
      "anh": "/demos/bh-podcast.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Người đàn ông đeo tai nghe nghiêng người nói vào micro cần dài, đèn bàn vàng ấm và tấm tiêu âm tối phía sau.",
    "tuKhoaVi": [
      "podcast",
      "phòng thu",
      "micro",
      "chuyên gia",
      "kể chuyện thương hiệu",
      "bán hàng",
      "chia sẻ kinh nghiệm"
    ],
    "bestFor": [
      "Trích đoạn chia sẻ kinh nghiệm",
      "Giới thiệu dịch vụ, khóa học",
      "Kể chuyện thương hiệu"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "podcast",
      "talking head",
      "studio microphone",
      "warm lamp"
    ],
    "stylePrompt": "Medium shot of a host at a podcast desk, microphone on a boom arm close to the mouth, headphones on, leaning in and speaking with a relaxed smile. Dark acoustic panels and one warm table lamp behind, soft key light on the face, shallow depth of field. Camera locked off slightly to the side of the microphone, the host looks just past the lens as if to a guest, small natural hand gestures.",
    "exampleSubject": "Chủ quán kể vì sao đổi nguồn cà phê"
  },
  {
    "id": "bh-bep-dau-bep",
    "ngayThem": "2026-12-25",
    "tag": "@home-cooking-show-host",
    "nameVi": "Đầu bếp dẫn chương trình nấu ăn",
    "nameEn": "Home Cooking Show Host",
    "category": "video",
    "subCategory": "Bán hàng & người thật",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/chef-cooking-show",
    "previewUrl": "/demos/bh-bep-dau-bep.webp",
    "demoVideoUrl": "/demos/bh-bep-dau-bep.mp4",
    "clipDayDu": "/demos/bh-bep-dau-bep-day-du.mp4",
    "fileTai": {
      "anh": "/demos/bh-bep-dau-bep.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Đầu bếp đeo tạp dề nói chuyện trước dãy chảo đồng, rồi cắt sang cận chảo cà chua xèo xèo trên bếp lửa.",
    "tuKhoaVi": [
      "nấu ăn",
      "đồ ăn",
      "đầu bếp",
      "công thức",
      "bếp",
      "gia vị",
      "chảo",
      "bán hàng"
    ],
    "bestFor": [
      "Đồ ăn, gia vị, dụng cụ bếp",
      "Video công thức nấu nhanh",
      "Kênh ẩm thực"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "cooking show",
      "chef",
      "food video",
      "sizzling pan"
    ],
    "stylePrompt": "Warm home kitchen with copper pans hanging on a rail and fresh herbs on the counter. Shot 1: a cook in a navy apron faces the camera at waist height, smiles and introduces the dish with open hands. Shot 2: hard cut to a close overhead three-quarter view of a pan as they toss the ingredients in oil, steam and a lick of flame rising, loud sizzle. Shot 3: the finished plate is set down in front of the lens. Golden practical lighting, rich food colour.",
    "exampleSubject": "Nước sốt cà chua nấu mì trong 10 phút"
  },
  {
    "id": "bh-tap-mau",
    "ngayThem": "2026-12-25",
    "tag": "@coach-demonstrates-then-talks",
    "nameVi": "Huấn luyện viên làm mẫu rồi nói",
    "nameEn": "Coach Demonstrates Then Talks",
    "category": "video",
    "subCategory": "Bán hàng & người thật",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/fitness-coach-demo",
    "previewUrl": "/demos/bh-tap-mau.webp",
    "demoVideoUrl": "/demos/bh-tap-mau.mp4",
    "fileTai": {
      "anh": "/demos/bh-tap-mau.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Huấn luyện viên tập ngang khung trong phòng gym sáng để thấy rõ tư thế, rồi cắt sang cận mặt nói thẳng với người xem.",
    "tuKhoaVi": [
      "phòng gym",
      "tập luyện",
      "huấn luyện viên",
      "thể thao",
      "hướng dẫn",
      "sức khỏe",
      "bán hàng"
    ],
    "bestFor": [
      "Đồ tập, dụng cụ thể thao",
      "Khóa tập, phòng gym",
      "Hướng dẫn động tác"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "fitness coach",
      "gym demo",
      "exercise tutorial",
      "side view"
    ],
    "stylePrompt": "Bright gym with a long window and dumbbell racks. Shot 1: wide locked-off side view, the coach does one slow clean repetition of the exercise in full body profile so the form is easy to read. Shot 2: straight cut to a chest-up shot, the coach a little out of breath, looks into the lens and gives one short tip with a grin. Crisp even daylight, black mats, simple dark sportswear.",
    "exampleSubject": "Dây kháng lực tập chân tại nhà"
  },
  {
    "id": "bh-xoay-doi-do",
    "ngayThem": "2026-12-25",
    "tag": "@mirror-spin-outfit-switch",
    "nameVi": "Xoay một vòng đổi một bộ",
    "nameEn": "Mirror Spin Outfit Switch",
    "category": "video",
    "subCategory": "Bán hàng & người thật",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/halloween-costume-try-on",
    "previewUrl": "/demos/bh-xoay-doi-do.webp",
    "demoVideoUrl": "/demos/bh-xoay-doi-do.mp4",
    "clipDayDu": "/demos/bh-xoay-doi-do-day-du.mp4",
    "fileTai": {
      "anh": "/demos/bh-xoay-doi-do.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Cô gái đứng trước gương viền đèn vàng, mỗi vòng xoay là hiện ra trong một bộ đồ khác hẳn, cắt cảnh đúng nhịp xoay.",
    "tuKhoaVi": [
      "thử đồ",
      "đổi trang phục",
      "quần áo",
      "trước gương",
      "xoay người",
      "thời trang",
      "hóa trang",
      "bán hàng"
    ],
    "bestFor": [
      "Thử nhiều bộ trong một video",
      "Đồ hóa trang, đồ lễ hội",
      "Shop quần áo"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "outfit switch",
      "try on haul",
      "mirror video",
      "match cut"
    ],
    "stylePrompt": "Vertical phone video in a cosy bedroom, a tall mirror framed with warm fairy lights behind. The person spins once on the spot; exactly at the blur of the turn a hard cut lands them facing the camera in a completely different outfit. Repeat for three outfits, each ending on a clear full-body pose and a different facial expression. Same spot, same framing, same warm light in every shot so only the clothes change.",
    "exampleSubject": "Ba bộ đồ mặc đi làm trong tuần"
  },
  {
    "id": "bh-nguoi-mau-xoay",
    "ngayThem": "2026-12-25",
    "tag": "@seamless-studio-model-turn",
    "nameVi": "Người mẫu xoay tròn trong phòng chụp",
    "nameEn": "Seamless Studio Model Turn",
    "category": "video",
    "subCategory": "Bán hàng & người thật",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/clothing-on-model-video",
    "previewUrl": "/demos/bh-nguoi-mau-xoay.webp",
    "demoVideoUrl": "/demos/bh-nguoi-mau-xoay.mp4",
    "fileTai": {
      "anh": "/demos/bh-nguoi-mau-xoay.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Người mẫu mặc áo nỉ xoay chậm đủ một vòng trên nền xám trơn, khung từ cằm tới gối nên thấy rõ mặt trước, lưng và hình in.",
    "tuKhoaVi": [
      "thử đồ",
      "quần áo",
      "người mẫu",
      "xem đủ các mặt",
      "áo nỉ",
      "thời trang",
      "nền trơn",
      "bán hàng"
    ],
    "bestFor": [
      "Trang bán quần áo",
      "Khoe hình in, đường may",
      "Video sản phẩm trên sàn"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "model turn",
      "apparel video",
      "seamless studio",
      "clothing on model"
    ],
    "stylePrompt": "A model wearing the garment stands on a plain pale seamless studio background and turns slowly on the spot: front, side, back, side, front again in one unbroken take. Framed from chin to knees so the face stays out of the way, arms relaxed so sleeves, hem and print stay visible. Camera locked at chest height, soft even light with no hard shadow, fabric texture crisp. No props, no text.",
    "exampleSubject": "Áo khoác nỉ in hình sau lưng"
  },
  {
    "id": "bh-dao-pho",
    "ngayThem": "2026-12-25",
    "tag": "@street-lookbook-walk",
    "nameVi": "Dạo phố khoe đồ như phim thời trang",
    "nameEn": "Street Lookbook Walk",
    "category": "video",
    "subCategory": "Bán hàng & người thật",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/fashion-lookbook-walk",
    "previewUrl": "/demos/bh-dao-pho.webp",
    "demoVideoUrl": "/demos/bh-dao-pho.mp4",
    "clipDayDu": "/demos/bh-dao-pho-day-du.mp4",
    "fileTai": {
      "anh": "/demos/bh-dao-pho.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Cô gái khoác áo măng tô bước thẳng về ống kính trên phố lát đá buổi sớm, cắt sang góc ngang rồi cận gương mặt ngoái lại.",
    "tuKhoaVi": [
      "thử đồ",
      "phối đồ",
      "dạo phố",
      "áo khoác",
      "thời trang",
      "lookbook",
      "quần áo",
      "bán hàng"
    ],
    "bestFor": [
      "Bộ sưu tập quần áo mới",
      "Phối đồ theo mùa",
      "Thương hiệu thời trang"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "lookbook",
      "street style",
      "fashion film",
      "walking shot"
    ],
    "stylePrompt": "Quiet old stone-paved street in soft early light. Shot 1: wide and symmetrical, the person walks straight toward the camera, coat open, buildings framing both sides. Shot 2: low side angle tracking them mid-stride, fabric swinging, shopfronts sliding past. Shot 3: close-up as they turn over the shoulder with a slight smile. Long-lens look, gentle colour, slow confident pace, no text.",
    "exampleSubject": "Bộ đồ thu đông đi làm"
  },
  {
    "id": "bh-buoi-sang",
    "ngayThem": "2026-12-25",
    "tag": "@slow-morning-routine-vlog",
    "nameVi": "Thói quen buổi sáng nhẹ nhàng",
    "nameEn": "Slow Morning Routine Vlog",
    "category": "video",
    "subCategory": "Bán hàng & người thật",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/morning-routine",
    "previewUrl": "/demos/bh-buoi-sang.webp",
    "demoVideoUrl": "/demos/bh-buoi-sang.mp4",
    "fileTai": {
      "anh": "/demos/bh-buoi-sang.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Tay rót nước nóng qua phễu cà phê trong bếp tối giản, hơi nước bay lên, rồi cô gái ôm cốc nhấp ngụm đầu bên cửa sổ.",
    "tuKhoaVi": [
      "buổi sáng",
      "cà phê",
      "thói quen",
      "vlog",
      "nhẹ nhàng",
      "đồ gia dụng",
      "đồ uống",
      "bán hàng"
    ],
    "bestFor": [
      "Đồ gia dụng, cà phê, trà",
      "Vlog một ngày của tôi",
      "Đưa sản phẩm vào đời sống"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "morning routine",
      "slow living",
      "lifestyle vlog",
      "pour over"
    ],
    "stylePrompt": "Calm minimal kitchen in low morning sun. Shot 1: only hands in frame, slowly using the product as part of a daily ritual, steam rising through the light, long soft shadows on the counter. Shot 2: the person in loose linen by the window takes the first slow sip or first use, eyes half closed, looks outside and smiles a little. Shallow depth of field, quiet pace, muted natural palette, nobody talks to camera.",
    "exampleSubject": "Bộ pha cà phê thủ công tại nhà"
  },
  {
    "id": "bh-truoc-sau-lau",
    "ngayThem": "2026-12-25",
    "tag": "@locked-camera-before-and-after-wipe",
    "nameVi": "Lau tới đâu sạch tới đó, thấy rõ trước và sau",
    "nameEn": "Locked-Camera Before and After Wipe",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "Viral Hub tự tạo",
    "sourceUrl": "https://github.com/dhn0907/ai-style-library/tree/main/public/demos/ban-hang",
    "previewUrl": "/demos/bh-truoc-sau-lau.webp",
    "demoVideoUrl": "/demos/bh-truoc-sau-lau.mp4",
    "fileTai": {
      "anh": "/demos/bh-truoc-sau-lau.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Tay đeo găng vàng lau dần từ trái sang phải mặt bếp kính bám dầu: bên trái đã sạch bóng, bên phải còn bẩn, máy đứng yên từ đầu tới cuối.",
    "tuKhoaVi": [
      "trước sau",
      "trước và sau",
      "lau sạch",
      "tẩy rửa",
      "nhà bếp",
      "đồ gia dụng",
      "vết bẩn",
      "bán hàng"
    ],
    "bestFor": [
      "Nước tẩy rửa, khăn lau",
      "Chăm sóc giày, xe, đồ da",
      "Sản phẩm thấy kết quả ngay"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "before and after",
      "cleaning demo",
      "satisfying wipe",
      "locked camera"
    ],
    "stylePrompt": "Before-and-after demo in one unbroken take, camera completely locked. The whole surface starts dull and covered with the problem; a hand places the product or cloth at the left edge. It works steadily across from left to right: behind it the surface turns spotless and bright, ahead of it the problem is still there, so a sharp vertical line divides before and after across the frame. The hand leaves on the right and the finished surface shines for a full second. Same framing and same soft daylight from start to finish so the only change is the result. Real phone-video look, everything in focus, satisfying wiping sound, no text.",
    "exampleSubject": "Kem lau giày trắng bị ố vàng"
  },
  {
    "id": "bh-mo-hop-tu-tren",
    "ngayThem": "2026-12-25",
    "tag": "@top-down-hands-unboxing",
    "nameVi": "Mở hộp nhìn từ trên xuống",
    "nameEn": "Top-Down Hands Unboxing",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/product-unboxing",
    "previewUrl": "/demos/bh-mo-hop-tu-tren.webp",
    "demoVideoUrl": "/demos/bh-mo-hop-tu-tren.mp4",
    "clipDayDu": "/demos/bh-mo-hop-tu-tren-day-du.mp4",
    "fileTai": {
      "anh": "/demos/bh-mo-hop-tu-tren.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Hai bàn tay lật nắp hộp giấy nâu trên bàn gỗ sáng, gạt lớp giấy lụa rồi nâng sản phẩm ra khỏi hộp, xoay nhãn về ống kính.",
    "tuKhoaVi": [
      "mở hộp",
      "đập hộp",
      "bàn tay",
      "hộp giấy",
      "giao hàng",
      "sản phẩm",
      "mỹ phẩm",
      "bán hàng"
    ],
    "bestFor": [
      "Video mở hộp cho shop",
      "Khoe cách đóng gói",
      "Hàng quà tặng, mỹ phẩm"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "unboxing",
      "top down",
      "hands only",
      "kraft box"
    ],
    "stylePrompt": "Hands-only unboxing. Shot 1: straight-down view of a plain kraft box on a light wooden table in soft daylight; two hands lift the lid and fold back white tissue paper, gentle paper rustle. Shot 2: close at table height as the hands lift the product out of the box and turn it slowly until the label faces the camera. Shot 3: the product stands beside the open box, camera pushing in slightly. Clean, bright, shallow depth of field, no face.",
    "exampleSubject": "Hộp quà dưỡng da gửi khách"
  },
  {
    "id": "bh-mo-qua-no",
    "ngayThem": "2026-12-25",
    "tag": "@ribbon-gift-reveal",
    "nameVi": "Kéo nơ mở quà dưới đèn lễ",
    "nameEn": "Ribbon Gift Reveal",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/product-christmas-gift",
    "previewUrl": "/demos/bh-mo-qua-no.webp",
    "demoVideoUrl": "/demos/bh-mo-qua-no.mp4",
    "fileTai": {
      "anh": "/demos/bh-mo-qua-no.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Bàn tay kéo dải nơ đỏ, nhấc nắp hộp trắng dưới cây thông lấp lánh, sản phẩm hiện ra trên giấy lụa giữa đốm đèn vàng.",
    "tuKhoaVi": [
      "mở hộp",
      "quà tặng",
      "nơ đỏ",
      "giáng sinh",
      "lễ tết",
      "đốm sáng",
      "nước hoa",
      "bán hàng"
    ],
    "bestFor": [
      "Quà lễ, tết, sinh nhật",
      "Khuyến mãi mùa lễ",
      "Nước hoa, trang sức"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "gift reveal",
      "christmas ad",
      "ribbon",
      "bokeh lights"
    ],
    "stylePrompt": "Festive gift reveal. Shot 1: a white box tied with a red satin ribbon sits under a decorated tree, big round golden bokeh behind; a pair of hands pulls the ribbon loose and lifts the lid. Shot 2: looking into the open box, the product rests on crisp white tissue, label sharp, fairy lights twinkling around as the camera pushes in slowly. Warm low light, glossy reflections, tender mood.",
    "exampleSubject": "Set quà Tết cho mẹ"
  },
  {
    "id": "bh-dung-hinh-giot-nuoc",
    "ngayThem": "2026-12-25",
    "tag": "@frozen-droplets-bullet-time",
    "nameVi": "Đứng hình giữa giọt nước, máy quay vòng",
    "nameEn": "Frozen Droplets Bullet Time",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/product-bullet-time",
    "previewUrl": "/demos/bh-dung-hinh-giot-nuoc.webp",
    "demoVideoUrl": "/demos/bh-dung-hinh-giot-nuoc.mp4",
    "fileTai": {
      "anh": "/demos/bh-dung-hinh-giot-nuoc.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Lọ serum lơ lửng giữa vòng nước bắn đang đứng im từng giọt, chỉ máy quay lượn nửa vòng rồi dừng ở mặt nhãn.",
    "tuKhoaVi": [
      "đứng hình",
      "giọt nước",
      "cận cảnh sản phẩm",
      "mỹ phẩm",
      "quay vòng",
      "cấp nước",
      "quảng cáo",
      "bán hàng"
    ],
    "bestFor": [
      "Mỹ phẩm cấp nước",
      "Đồ uống, nước khoáng",
      "Cảnh mở đầu gây chú ý"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "bullet time",
      "frozen water",
      "orbit shot",
      "product ad"
    ],
    "stylePrompt": "Bullet-time effect: the product hangs in mid-air inside a burst of clear water, every droplet and ribbon of liquid suspended and perfectly still, while only the camera moves, orbiting smoothly about half a circle and ending square on the label. Smooth blue-white gradient background, hard bright studio light giving each drop a sharp highlight, macro detail, no other motion.",
    "exampleSubject": "Serum cấp nước cho da khô"
  },
  {
    "id": "bh-roi-xuong-nuoc",
    "ngayThem": "2026-12-25",
    "tag": "@half-submerged-product-drop",
    "nameVi": "Thả sản phẩm xuống bể nước trong",
    "nameEn": "Half-Submerged Product Drop",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/product-water-splash",
    "previewUrl": "/demos/bh-roi-xuong-nuoc.webp",
    "demoVideoUrl": "/demos/bh-roi-xuong-nuoc.mp4",
    "fileTai": {
      "anh": "/demos/bh-roi-xuong-nuoc.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Lọ serum rơi tõm xuống bể nước xanh, máy đặt ngang mặt nước nên thấy cả phần trên lẫn phần chìm, bọt khí tan dần.",
    "tuKhoaVi": [
      "thả xuống nước",
      "mặt nước",
      "bọt khí",
      "quay chậm",
      "cận cảnh sản phẩm",
      "mỹ phẩm",
      "chống nước",
      "bán hàng"
    ],
    "bestFor": [
      "Sản phẩm chống nước",
      "Mỹ phẩm, sữa tắm",
      "Đồ uống mát lạnh"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "water drop",
      "split waterline",
      "slow motion",
      "splash"
    ],
    "stylePrompt": "Slow motion, camera level with the waterline of a clear glass tank so the frame is split between air above and water below. The product drops in from the top, opens a deep crown-shaped cavity, bubbles and droplets explode, then it bobs up and settles upright with the label facing the camera while ripples calm down. Flat turquoise background, bright even studio light, very clean.",
    "exampleSubject": "Đồng hồ chống nước đi bơi"
  },
  {
    "id": "bh-nguyen-lieu-bung",
    "ngayThem": "2026-12-25",
    "tag": "@ingredient-burst",
    "nameVi": "Nguyên liệu bung tỏa quanh sản phẩm",
    "nameEn": "Ingredient Burst",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/product-ingredient-splash",
    "previewUrl": "/demos/bh-nguyen-lieu-bung.webp",
    "demoVideoUrl": "/demos/bh-nguyen-lieu-bung.mp4",
    "fileTai": {
      "anh": "/demos/bh-nguyen-lieu-bung.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Cam, chanh, lá bạc hà và đá viên bắn tung quanh lon nước trên nền vàng rực, rồi rơi hết, để lại sản phẩm sạch giữa khung.",
    "tuKhoaVi": [
      "nguyên liệu",
      "trái cây",
      "bung tỏa",
      "đồ uống",
      "đồ ăn",
      "quay chậm",
      "quảng cáo",
      "bán hàng"
    ],
    "bestFor": [
      "Nước trái cây, trà, sữa chua",
      "Thực phẩm, gia vị",
      "Mỹ phẩm chiết xuất tự nhiên"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "ingredient explosion",
      "fruit splash",
      "beverage ad",
      "slow motion"
    ],
    "stylePrompt": "Slow motion on a bright seamless background in the main colour of the pack. The product stands in the centre while its real ingredients burst up from below, whole slices, leaves and ice cubes tumbling around it with fine droplets catching the light. After the peak they fall out of frame and the product is left alone, clean and centred, label to camera. Saturated, crisp, high-key studio light.",
    "exampleSubject": "Trà chanh sả đóng lon"
  },
  {
    "id": "bh-canh-hoa-roi",
    "ngayThem": "2026-12-25",
    "tag": "@petal-fall-pedestal",
    "nameVi": "Cánh hoa rơi quanh bục đá",
    "nameEn": "Petal Fall Pedestal",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/product-petal-fall",
    "previewUrl": "/demos/bh-canh-hoa-roi.webp",
    "demoVideoUrl": "/demos/bh-canh-hoa-roi.mp4",
    "fileTai": {
      "anh": "/demos/bh-canh-hoa-roi.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Cánh hoa hồng rơi chậm qua luồng nắng ấm quanh lọ dưỡng da đặt trên bục đá tròn, nền hồng phấn mờ, máy tiến dần tới nhãn.",
    "tuKhoaVi": [
      "cánh hoa",
      "hoa hồng",
      "mỹ phẩm",
      "nhẹ nhàng",
      "bục đá",
      "dưỡng da",
      "quảng cáo",
      "bán hàng"
    ],
    "bestFor": [
      "Mỹ phẩm, nước hoa",
      "Quà cho phái đẹp",
      "Hàng chiết xuất hoa"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "rose petals",
      "beauty ad",
      "pedestal",
      "dreamy"
    ],
    "stylePrompt": "Soft slow-motion beauty shot. The product stands on a round pale stone pedestal against a blush background; loose petals drift down through a warm diagonal beam of light, some out of focus close to the lens, a few landing beside the base. The camera pushes in gently until the label fills the frame. Creamy bokeh, delicate highlights, romantic and quiet, no hands, no text.",
    "exampleSubject": "Nước hoa hồng cho da nhạy cảm"
  },
  {
    "id": "bh-phu-suong-da",
    "ngayThem": "2026-12-25",
    "tag": "@frost-creep-on-ice",
    "nameVi": "Phủ sương lạnh trên đá viên",
    "nameEn": "Frost Creep on Ice",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/iced-drink-frost",
    "previewUrl": "/demos/bh-phu-suong-da.webp",
    "demoVideoUrl": "/demos/bh-phu-suong-da.mp4",
    "fileTai": {
      "anh": "/demos/bh-phu-suong-da.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Lon nước cắm giữa đá viên, sương trắng bò dần lên vỏ, hơi lạnh cuộn quanh và giọt nước chảy xuống dưới đèn xanh.",
    "tuKhoaVi": [
      "lạnh",
      "đá viên",
      "phủ sương",
      "giọt nước",
      "đồ uống",
      "cận cảnh sản phẩm",
      "giải khát",
      "bán hàng"
    ],
    "bestFor": [
      "Bia, nước ngọt, nước tăng lực",
      "Kem, đồ đông lạnh",
      "Khuyến mãi mùa hè"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "ice cold",
      "frost",
      "condensation",
      "beverage ad"
    ],
    "stylePrompt": "The product stands half buried in crushed ice. White frost creeps up from the base across the surface, cold mist curls off it, then beads of condensation form and run slowly past the label. Dark background with cool blue backlight outlining the edges, camera in a slow push-in ending on macro detail of the droplets. Crisp, high contrast, thirst-quenching.",
    "exampleSubject": "Lon nước tăng lực ướp lạnh"
  },
  {
    "id": "bh-rot-boc-hoi",
    "ngayThem": "2026-12-25",
    "tag": "@steaming-hot-pour",
    "nameVi": "Rót nóng bốc hơi trên nền tối",
    "nameEn": "Steaming Hot Pour",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/food-pour-steam",
    "previewUrl": "/demos/bh-rot-boc-hoi.webp",
    "demoVideoUrl": "/demos/bh-rot-boc-hoi.mp4",
    "fileTai": {
      "anh": "/demos/bh-rot-boc-hoi.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Dòng cà phê sánh rót chậm vào cốc trắng, hơi nóng cuộn lên trong ánh sáng xiên trên nền đen, rồi hiện gói sản phẩm.",
    "tuKhoaVi": [
      "rót nước",
      "bốc hơi",
      "cà phê",
      "đồ ăn",
      "đồ uống",
      "nóng hổi",
      "nền tối",
      "bán hàng"
    ],
    "bestFor": [
      "Cà phê, trà, súp, mì",
      "Món nóng của quán ăn",
      "Thực phẩm đóng gói"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "hot pour",
      "steam",
      "coffee ad",
      "dark food"
    ],
    "stylePrompt": "Dark moody food shot. Shot 1: slow-motion side view of the hot drink or dish pouring in a glossy stream into a white cup or bowl, steam curling up through a single warm side light against black. Shot 2: the pack stands beside the steaming cup on a wooden counter with a few loose ingredients, camera pushing in to the label. Deep shadows, rich browns, close and appetising, no people.",
    "exampleSubject": "Mì bò cay đóng gói"
  },
  {
    "id": "bh-xep-do-tu-tren",
    "ngayThem": "2026-12-25",
    "tag": "@top-down-props-slide-in",
    "nameVi": "Phụ kiện trượt vào quanh sản phẩm",
    "nameEn": "Top-Down Props Slide In",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/product-flat-lay",
    "previewUrl": "/demos/bh-xep-do-tu-tren.webp",
    "demoVideoUrl": "/demos/bh-xep-do-tu-tren.mp4",
    "fileTai": {
      "anh": "/demos/bh-xep-do-tu-tren.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Nhìn thẳng từ trên xuống nền vải be, gói cà phê nằm giữa, cốc, hạt cà phê, lá cây và cuốn sổ lần lượt trượt vào vị trí.",
    "tuKhoaVi": [
      "nhìn từ trên xuống",
      "bày biện",
      "phụ kiện",
      "gọn gàng",
      "sản phẩm",
      "cà phê",
      "bộ quà",
      "bán hàng"
    ],
    "bestFor": [
      "Bộ sản phẩm, combo quà",
      "Giới thiệu những gì có trong gói",
      "Bài đăng vuông"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "1:1",
    "keywords": [
      "flat lay",
      "top down",
      "props slide in",
      "knolling"
    ],
    "stylePrompt": "Locked straight-down view of a plain warm linen surface. The product lies still in the centre. One by one, three or four everyday items that belong with it slide in from the edges and stop neatly around it, leaving even gaps. Soft shadow from one side, flat even daylight, tidy magazine-like arrangement, smooth easing on each item, no hands visible.",
    "exampleSubject": "Bộ dụng cụ đi cắm trại"
  },
  {
    "id": "bh-xoay-360",
    "ngayThem": "2026-12-25",
    "tag": "@clean-360-turntable",
    "nameVi": "Xoay tròn 360 độ trên nền trắng",
    "nameEn": "Clean 360 Turntable",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/product-360-turntable",
    "previewUrl": "/demos/bh-xoay-360.webp",
    "demoVideoUrl": "/demos/bh-xoay-360.mp4",
    "fileTai": {
      "anh": "/demos/bh-xoay-360.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Đôi giày xoay đều đủ một vòng trên nền trắng trơn, ánh sáng phẳng, cả sản phẩm nét từ mũi tới gót.",
    "tuKhoaVi": [
      "xoay 360 độ",
      "xem đủ các mặt",
      "nền trắng",
      "giày",
      "sản phẩm",
      "sàn thương mại",
      "bán hàng"
    ],
    "bestFor": [
      "Ảnh động cho trang sản phẩm",
      "Giày, túi, đồ điện tử",
      "Sàn thương mại điện tử"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "1:1",
    "keywords": [
      "360 spin",
      "turntable",
      "white background",
      "ecommerce"
    ],
    "stylePrompt": "The product alone in the centre of a plain near-white seamless background, rotating at constant speed through one full turn as if on an invisible turntable, ending exactly where it began so the clip loops. Camera completely still at product height, soft even light from both sides, a faint contact shadow, the whole object in sharp focus. Nothing else in frame.",
    "exampleSubject": "Giày chạy bộ nhìn đủ các mặt"
  },
  {
    "id": "bh-bien-quang-cao-3d",
    "ngayThem": "2026-12-25",
    "tag": "@giant-3d-billboard",
    "nameVi": "Sản phẩm khổng lồ vọt khỏi biển LED",
    "nameEn": "Giant 3D Billboard",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/product-3d-billboard",
    "previewUrl": "/demos/bh-bien-quang-cao-3d.webp",
    "demoVideoUrl": "/demos/bh-bien-quang-cao-3d.mp4",
    "fileTai": {
      "anh": "/demos/bh-bien-quang-cao-3d.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Gói cà phê to bằng tòa nhà trồi ra khỏi màn hình LED cong ở góc phố lúc chập tối, xe cộ chạy bên dưới, máy ngước lên.",
    "tuKhoaVi": [
      "biển quảng cáo",
      "màn hình led",
      "khổng lồ",
      "thành phố",
      "chập tối",
      "quảng cáo",
      "gây chú ý",
      "bán hàng"
    ],
    "bestFor": [
      "Ra mắt sản phẩm lớn",
      "Video gây tò mò trên mạng",
      "Khai trương, sự kiện"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "3d billboard",
      "anamorphic",
      "fooh",
      "giant product"
    ],
    "stylePrompt": "Street-level view looking up at a curved LED billboard wrapping the corner of a tall building at dusk. A giant version of the product turns on the screen, then seems to push out past the edge over the street in forced perspective, casting light on the facade. Traffic and tail lights move below for scale, camera tilts up slowly. Realistic city lighting, blue hour sky, phone-filmed feel.",
    "exampleSubject": "Lon nước mới ra mắt giữa phố"
  },
  {
    "id": "bh-hop-den-neon",
    "ngayThem": "2026-12-25",
    "tag": "@neon-gift-stack",
    "nameVi": "Chồng hộp đen dưới đèn neon hồng xanh",
    "nameEn": "Neon Gift Stack",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/product-black-friday",
    "previewUrl": "/demos/bh-hop-den-neon.webp",
    "demoVideoUrl": "/demos/bh-hop-den-neon.mp4",
    "fileTai": {
      "anh": "/demos/bh-hop-den-neon.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Máy lướt lên chồng hộp quà đen thắt nơ, chai nước hoa đứng trên đỉnh giữa ống đèn neon hồng xanh, kim tuyến rơi lấp lánh.",
    "tuKhoaVi": [
      "neon",
      "khuyến mãi",
      "hộp quà",
      "giảm giá",
      "kim tuyến",
      "nước hoa",
      "nền tối",
      "bán hàng"
    ],
    "bestFor": [
      "Khuyến mãi lớn trong năm",
      "Hàng công nghệ, nước hoa",
      "Đếm ngược mở bán"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "black friday",
      "neon lights",
      "gift boxes",
      "sale ad"
    ],
    "stylePrompt": "Dark glossy studio set lit only by pink and blue neon tubes. Shot 1: the camera rises along a tall stack of black gift boxes tied with satin ribbon until it reaches the product standing on top. Shot 2: slow push-in on the product, neon streaks sliding across its surface, fine glitter confetti drifting down. High contrast, mirror-like reflections, premium sale-night energy.",
    "exampleSubject": "Đại hạ giá cuối năm"
  },
  {
    "id": "bh-tia-sang-quet",
    "ngayThem": "2026-12-25",
    "tag": "@light-beam-sweep-reveal",
    "nameVi": "Tia sáng hẹp quét qua trong bóng tối",
    "nameEn": "Light Beam Sweep Reveal",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/product-hero-reveal",
    "previewUrl": "/demos/bh-tia-sang-quet.webp",
    "demoVideoUrl": "/demos/bh-tia-sang-quet.mp4",
    "fileTai": {
      "anh": "/demos/bh-tia-sang-quet.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Màn hình tối đen, một luồng sáng vàng hẹp quét ngang làm lộ dần chai nước hoa trên bục đá đen, khói mỏng bay trong tia sáng.",
    "tuKhoaVi": [
      "tia sáng",
      "bóng tối",
      "bí ẩn",
      "nước hoa",
      "bục đá",
      "sang trọng",
      "cận cảnh sản phẩm",
      "bán hàng"
    ],
    "bestFor": [
      "Nước hoa, rượu, đồ cao cấp",
      "Nhá hàng trước ngày ra mắt",
      "Mở đầu quảng cáo"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "light sweep",
      "low key",
      "product reveal",
      "teaser"
    ],
    "stylePrompt": "Near-total darkness. A narrow hard-edged beam of warm light, visible in thin haze, sweeps slowly across the frame and reveals the product piece by piece on a black stone pedestal, catching edges and glass. The beam passes behind it, the outline glows, then the light settles and the camera pushes in with the label centred. Deep blacks, one light source, silent and suspenseful.",
    "exampleSubject": "Nhá hàng chai nước hoa mới"
  },
  {
    "id": "bh-sieu-can-dong-ho",
    "ngayThem": "2026-12-25",
    "tag": "@macro-glide-to-full-reveal",
    "nameVi": "Lướt siêu cận trên mặt sản phẩm",
    "nameEn": "Macro Glide to Full Reveal",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/watch-macro",
    "previewUrl": "/demos/bh-sieu-can-dong-ho.webp",
    "demoVideoUrl": "/demos/bh-sieu-can-dong-ho.mp4",
    "fileTai": {
      "anh": "/demos/bh-sieu-can-dong-ho.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Ống kính lướt sát mặt đồng hồ xanh thẫm, kim giây quét qua, ánh sáng lăn trên viền thép rồi lùi ra thấy cả chiếc.",
    "tuKhoaVi": [
      "cận cảnh sản phẩm",
      "siêu cận",
      "đồng hồ",
      "chi tiết",
      "kim loại",
      "sang trọng",
      "phụ kiện",
      "bán hàng"
    ],
    "bestFor": [
      "Đồng hồ, bút, đồ kim loại",
      "Khoe chi tiết hoàn thiện",
      "Hàng cao cấp"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "1:1",
    "keywords": [
      "macro",
      "watch commercial",
      "detail shot",
      "pull back"
    ],
    "stylePrompt": "Extreme macro start: the lens glides slowly just above the surface of the product, showing engraved marks, brushed metal and tiny moving parts, a soft highlight rolling along the polished edge. Then it pulls back in one move to show the whole item resting on dark leather. Warm low-key light from one side, razor-thin focus, slow and precise, no text.",
    "exampleSubject": "Đồng hồ cơ cho nam"
  },
  {
    "id": "bh-lap-lanh-nhung-den",
    "ngayThem": "2026-12-25",
    "tag": "@black-velvet-sparkle",
    "nameVi": "Xoay lấp lánh trên nhung đen",
    "nameEn": "Black Velvet Sparkle",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/jewelry-sparkle",
    "previewUrl": "/demos/bh-lap-lanh-nhung-den.webp",
    "demoVideoUrl": "/demos/bh-lap-lanh-nhung-den.mp4",
    "fileTai": {
      "anh": "/demos/bh-lap-lanh-nhung-den.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chiếc nhẫn đính đá xoay chậm trên nền nhung đen, luồng sáng nhỏ lướt qua làm mặt đá lóe từng tia.",
    "tuKhoaVi": [
      "trang sức",
      "nhẫn",
      "lấp lánh",
      "nhung đen",
      "đá quý",
      "cận cảnh sản phẩm",
      "quà tặng",
      "bán hàng"
    ],
    "bestFor": [
      "Trang sức, đá quý",
      "Quà cầu hôn, kỷ niệm",
      "Phụ kiện kim loại sáng"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "1:1",
    "keywords": [
      "jewelry",
      "black velvet",
      "sparkle",
      "slow turn"
    ],
    "stylePrompt": "A small precious item stands alone on rich black velvet and turns slowly while a tight pin light moves across it, so facets fire off tiny star-shaped glints one after another. Background falls to pure black, faint dust-like texture of the fabric near the base, shallow focus. Camera almost still at object height, silent and luxurious.",
    "exampleSubject": "Nhẫn bạc đính đá"
  },
  {
    "id": "bh-tren-tay-nang-cua-so",
    "ngayThem": "2026-12-25",
    "tag": "@worn-on-hand-window-light",
    "nameVi": "Đeo trên tay dưới nắng cửa sổ",
    "nameEn": "Worn on Hand, Window Light",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/jewelry-on-hand",
    "previewUrl": "/demos/bh-tren-tay-nang-cua-so.webp",
    "demoVideoUrl": "/demos/bh-tren-tay-nang-cua-so.mp4",
    "fileTai": {
      "anh": "/demos/bh-tren-tay-nang-cua-so.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Bàn tay đeo nhẫn đặt trên vải lụa kem, nắng cửa sổ chiếu xiên, máy nhích dần vào để thấy độ lớn thật của món trang sức.",
    "tuKhoaVi": [
      "trang sức",
      "đeo thử",
      "bàn tay",
      "nắng cửa sổ",
      "vải lụa",
      "nhẫn",
      "tự nhiên",
      "bán hàng"
    ],
    "bestFor": [
      "Nhẫn, vòng tay, sơn móng",
      "Cho khách thấy cỡ thật khi đeo",
      "Đồ thủ công nhỏ"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "1:1",
    "keywords": [
      "jewelry on hand",
      "natural light",
      "linen",
      "close up"
    ],
    "stylePrompt": "Close-up of a real hand wearing the item, resting relaxed on draped cream fabric. Low window sun comes in at an angle, soft folds and long gentle shadows, visible natural skin texture. The fingers move very slightly and the camera creeps in so the piece catches one small glint. Shallow depth of field, neutral warm palette, honest scale, no face.",
    "exampleSubject": "Vòng tay bạc khắc tên"
  },
  {
    "id": "bh-quet-son",
    "ngayThem": "2026-12-25",
    "tag": "@glossy-swatch-smear",
    "nameVi": "Quệt màu son siêu cận",
    "nameEn": "Glossy Swatch Smear",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/lipstick-swatch",
    "previewUrl": "/demos/bh-quet-son.webp",
    "demoVideoUrl": "/demos/bh-quet-son.mp4",
    "fileTai": {
      "anh": "/demos/bh-quet-son.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Thỏi son miết một đường màu mận bóng trên mặt kem nhẵn, rồi máy nâng lên thấy cả thỏi vỏ vàng cạnh vệt son.",
    "tuKhoaVi": [
      "son môi",
      "quệt màu",
      "mỹ phẩm",
      "làm đẹp",
      "bảng màu",
      "cận cảnh sản phẩm",
      "chất son",
      "bán hàng"
    ],
    "bestFor": [
      "Son, phấn mắt, kem nền",
      "Khoe màu thật của sản phẩm",
      "Sơn móng, màu vẽ"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "lipstick swatch",
      "beauty macro",
      "texture",
      "color payoff"
    ],
    "stylePrompt": "Macro beauty shot: the tip of the product presses down and glides across a smooth cream surface, leaving one thick glossy smear with visible ridges and wet highlights. The camera follows the stroke, then rises to the product standing upright beside its own swatch. Soft directional daylight with leaf-like shadows, clean neutral set, shallow focus.",
    "exampleSubject": "Son dưỡng có màu"
  },
  {
    "id": "bh-giot-serum",
    "ngayThem": "2026-12-25",
    "tag": "@serum-drop-texture",
    "nameVi": "Giọt tinh chất rơi loang trên đá",
    "nameEn": "Serum Drop Texture",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/skincare-texture-macro",
    "previewUrl": "/demos/bh-giot-serum.webp",
    "demoVideoUrl": "/demos/bh-giot-serum.mp4",
    "fileTai": {
      "anh": "/demos/bh-giot-serum.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Một giọt tinh chất vàng óng kéo sợi rồi rơi loang tròn trên mặt đá trắng, sau đó lọ sản phẩm hiện ra bên nhánh lá.",
    "tuKhoaVi": [
      "tinh chất",
      "serum",
      "kết cấu",
      "dưỡng da",
      "mỹ phẩm",
      "cận cảnh sản phẩm",
      "mật ong",
      "bán hàng"
    ],
    "bestFor": [
      "Serum, dầu dưỡng, mật ong",
      "Khoe độ sánh, độ trong",
      "Sản phẩm thiên nhiên"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "serum texture",
      "macro drop",
      "skincare",
      "viscous liquid"
    ],
    "stylePrompt": "Shot 1: extreme macro of the formula itself, one thick glossy drop stretching from above on a thin thread, landing on pale stone and spreading in slow concentric rings, light passing through it. Shot 2: the product stands on the same stone next to a sprig of its key ingredient in soft morning light, camera pushing in to the label. Creamy blurred background, very clean, no hands.",
    "exampleSubject": "Mật ong rừng nguyên chất"
  },
  {
    "id": "bh-bam-got-giay",
    "ngayThem": "2026-12-25",
    "tag": "@ankle-level-tracking-walk",
    "nameVi": "Bám sát mặt đất theo bước chân",
    "nameEn": "Ankle-Level Tracking Walk",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/sneaker-street-walk",
    "previewUrl": "/demos/bh-bam-got-giay.webp",
    "demoVideoUrl": "/demos/bh-bam-got-giay.mp4",
    "fileTai": {
      "anh": "/demos/bh-bam-got-giay.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Máy chạy sát mặt đất cạnh đôi giày đang bước nhanh trên vỉa hè nắng gắt, bóng đổ dài, rồi dừng lại cận mũi giày chạm đất.",
    "tuKhoaVi": [
      "giày",
      "bước chân",
      "góc thấp",
      "vỉa hè",
      "thể thao",
      "chuyển động",
      "quay bám theo",
      "bán hàng"
    ],
    "bestFor": [
      "Giày dép, tất",
      "Đồ thể thao",
      "Vali, xe đẩy, đồ có bánh"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "sneaker ad",
      "low angle tracking",
      "street",
      "motion"
    ],
    "stylePrompt": "Camera at ankle height moving alongside a pair of feet walking briskly on a sunlit pavement, long hard shadows stretching across the ground, passers-by blurred behind. The background streaks while the footwear stays sharp. Then a close-up as the foot lands mid-step, a little dust lifts and the camera eases to a stop beside it. Bright contrasty daylight, energetic rhythm, no face shown.",
    "exampleSubject": "Giày đi bộ cả ngày không đau chân"
  },
  {
    "id": "bh-nen-am-cung",
    "ngayThem": "2026-12-25",
    "tag": "@cosy-evening-glide",
    "nameVi": "Góc nhà ấm buổi tối bên ngọn nến",
    "nameEn": "Cosy Evening Glide",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/candle-product-video",
    "previewUrl": "/demos/bh-nen-am-cung.webp",
    "demoVideoUrl": "/demos/bh-nen-am-cung.mp4",
    "fileTai": {
      "anh": "/demos/bh-nen-am-cung.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Máy trôi chậm tới hũ nến đang cháy trên bàn gỗ cạnh chồng sách, đèn bàn vàng và đốm sáng mờ phía sau.",
    "tuKhoaVi": [
      "ấm cúng",
      "buổi tối",
      "nến thơm",
      "đèn vàng",
      "trang trí nhà",
      "thư giãn",
      "quà tặng",
      "bán hàng"
    ],
    "bestFor": [
      "Nến thơm, đèn, tinh dầu",
      "Đồ trang trí phòng ngủ",
      "Quà tân gia"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "cozy home",
      "candle",
      "warm lamp",
      "slow push in"
    ],
    "stylePrompt": "Cosy evening living room. The product sits on a dark wooden side table beside a small stack of books, a real flame or small warm glow flickering on it. The camera glides slowly toward it at table height and settles with the label sharp. A shaded lamp and a few round lights melt into soft bokeh behind. Dim, amber, quiet and intimate, no people.",
    "exampleSubject": "Nến thơm hương gỗ"
  },
  {
    "id": "bh-goc-nha-nang",
    "ngayThem": "2026-12-25",
    "tag": "@sunlit-room-reveal",
    "nameVi": "Lướt qua phòng khách ngập nắng",
    "nameEn": "Sunlit Room Reveal",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/home-decor-video",
    "previewUrl": "/demos/bh-goc-nha-nang.webp",
    "demoVideoUrl": "/demos/bh-goc-nha-nang.mp4",
    "fileTai": {
      "anh": "/demos/bh-goc-nha-nang.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Máy lướt qua tay ghế sofa và chậu cây rồi dừng ở chiếc gối thêu, bóng lá lay động trên nền vải kem sáng.",
    "tuKhoaVi": [
      "trang trí nhà",
      "phòng khách",
      "nội thất",
      "bóng lá",
      "nắng sớm",
      "gối",
      "sofa",
      "bán hàng"
    ],
    "bestFor": [
      "Nội thất, chăn ga, rèm",
      "Đồ trang trí nhà cửa",
      "Căn hộ, homestay"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "home decor",
      "interior reveal",
      "morning light",
      "slider shot"
    ],
    "stylePrompt": "Calm bright living room in soft morning sun. The camera slides sideways past a blurred foreground object such as a sofa arm or a plant, and the product comes into view in its natural place in the room; the move slows and settles on it. Dappled leaf shadows sway gently over the fabric and wall. Cream and wood tones, airy, shallow depth of field, no people.",
    "exampleSubject": "Vỏ gối thêu tay"
  },
  {
    "id": "bh-day-chuyen-xuong",
    "ngayThem": "2026-12-26",
    "tag": "@factory-line-close-up",
    "nameVi": "Chạy trên dây chuyền trong xưởng",
    "nameEn": "Factory Line Close-Up",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/ads",
    "previewUrl": "/demos/bh-day-chuyen-xuong.webp",
    "demoVideoUrl": "/demos/bh-day-chuyen-xuong.mp4",
    "fileTai": {
      "anh": "/demos/bh-day-chuyen-xuong.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Bánh vòng lăn trên băng chuyền inox về phía ống kính, chui qua tấm màn kem trắng đang chảy và phủ bóng.",
    "tuKhoaVi": [
      "bán hàng",
      "nhà máy",
      "dây chuyền",
      "quy trình sản xuất",
      "đồ ăn",
      "bánh kẹo",
      "quảng cáo",
      "xem xưởng"
    ],
    "bestFor": [
      "Giới thiệu xưởng, quy trình làm hàng",
      "Bánh kẹo, thực phẩm đóng gói",
      "Hàng cần cho thấy làm sạch, làm thật"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "factory line",
      "conveyor",
      "production process",
      "food commercial"
    ],
    "stylePrompt": "Low camera sitting on a stainless steel conveyor, looking straight down the production line. The product travels toward the lens and passes under a machine that coats, fills or stamps it, coming out finished and glossy. Neat rows of the same product repeat into the soft background. Clean bright factory light, shallow depth of field, real machine hum and wet pattering sounds, steady rhythm, no text, no people in focus.",
    "exampleSubject": "Bánh trung thu chạy qua máy phủ trứng"
  },
  {
    "id": "bh-roi-len",
    "ngayThem": "2026-12-26",
    "tag": "@knitted-puppet-commercial",
    "nameVi": "Rối len đóng quảng cáo",
    "nameEn": "Knitted Puppet Commercial",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/ads",
    "previewUrl": "/demos/bh-roi-len.webp",
    "demoVideoUrl": "/demos/bh-roi-len.mp4",
    "clipDayDu": "/demos/bh-roi-len-day-du.mp4",
    "fileTai": {
      "anh": "/demos/bh-roi-len.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Bàn tay rối len nhúng túi trà vào cốc kính, rồi chú khỉ len mặc áo thun nâng cốc uống ngon lành cạnh chồng hộp trà.",
    "tuKhoaVi": [
      "bán hàng",
      "con rối",
      "rối tay",
      "len",
      "trà",
      "đồ uống",
      "quảng cáo vui",
      "nhân vật"
    ],
    "bestFor": [
      "Đồ uống, bánh kẹo cho gia đình",
      "Thương hiệu muốn có nhân vật riêng",
      "Quảng cáo vui, dễ nhớ"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "puppet",
      "knitted",
      "mascot commercial",
      "tea ad"
    ],
    "stylePrompt": "Live-action commercial starring a hand puppet made of knitted wool, on a clean white tabletop against a plain pale wall. Shot 1: close-up of the knitted hand using the product. Shot 2: the puppet, wearing a plain white T-shirt, tries the product and reacts with a happy open mouth, a small stack of product boxes beside it. Visible yarn texture, slightly clumsy real puppet movement, soft daylight, gentle humour.",
    "exampleSubject": "Rối len pha gói trà gừng"
  },
  {
    "id": "bh-goi-don-hang",
    "ngayThem": "2026-12-26",
    "tag": "@pack-an-order-with-me",
    "nameVi": "Tự tay xếp hộp gói đơn cho khách",
    "nameEn": "Pack an Order With Me",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Veo_3.1_quality/ads",
    "previewUrl": "/demos/bh-goi-don-hang.webp",
    "demoVideoUrl": "/demos/bh-goi-don-hang.mp4",
    "fileTai": {
      "anh": "/demos/bh-goi-don-hang.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Nhìn từ trên xuống mặt bàn gỗ, hai tay xếp hũ mật ong và thìa gỗ vào hộp hoa văn, thả tấm thiệp rồi gập nắp.",
    "tuKhoaVi": [
      "bán hàng",
      "gói hàng",
      "đóng đơn",
      "đóng hộp",
      "hộp quà",
      "thiệp cảm ơn",
      "shop nhỏ",
      "affiliate"
    ],
    "bestFor": [
      "Shop nhỏ khoe cách gói đơn",
      "Hộp quà, set quà tặng",
      "Video đóng đơn hằng ngày"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "pack an order",
      "packing asmr",
      "small business",
      "top-down"
    ],
    "stylePrompt": "Top-down shot over a warm wooden table. Two hands quickly pack an order: line a patterned box, set the product in with a soft clink, add one small extra, drop in a thank-you card, then fold the lid shut and press it down. Crisp side daylight with clear shadows, tidy table, real packing sounds, brisk satisfying rhythm, no face, no captions.",
    "exampleSubject": "Đóng hộp quà mật ong cho khách"
  },
  {
    "id": "bh-bieu-tuong-bien-hinh",
    "ngayThem": "2026-12-26",
    "tag": "@morphing-3d-icon-ad",
    "nameVi": "Biểu tượng 3D biến hình trên phông trơn",
    "nameEn": "Morphing 3D Icon Ad",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Wan_2.6/ads",
    "previewUrl": "/demos/bh-bieu-tuong-bien-hinh.webp",
    "demoVideoUrl": "/demos/bh-bieu-tuong-bien-hinh.mp4",
    "fileTai": {
      "anh": "/demos/bh-bieu-tuong-bien-hinh.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Dấu hỏi nhiều màu tách khối, cuộn thành vòng biểu đồ rồi các biểu tượng ngôi sao, tin nhắn bay quanh trên nền xanh lá.",
    "tuKhoaVi": [
      "bán hàng",
      "phần mềm",
      "ứng dụng",
      "dịch vụ",
      "biểu tượng 3D",
      "biến hình",
      "quảng cáo app",
      "khảo sát"
    ],
    "bestFor": [
      "Quảng cáo ứng dụng, phần mềm",
      "Dịch vụ khó quay thành hình",
      "Mở đầu video giới thiệu tính năng"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "3d icons",
      "morph",
      "app ad",
      "saas commercial"
    ],
    "stylePrompt": "Glossy 3D icon animation on one plain solid-colour background. A single chunky object made of colourful segments rotates in the centre, breaks apart and re-forms into a second object that explains the service, then small rounded icons pop out and orbit around it before snapping together into a final symbol. Soft studio light, subtle contact shadow, crisp clicks and whooshes, one short white headline beside the object.",
    "exampleSubject": "Ứng dụng quản lý đơn hàng"
  },
  {
    "id": "bh-xe-ham-toi",
    "ngayThem": "2026-12-26",
    "tag": "@dark-tunnel-title-punch",
    "nameVi": "Chữ lớn đè lên xe trong hầm tối",
    "nameEn": "Dark Tunnel Title Punch",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/ads",
    "previewUrl": "/demos/bh-xe-ham-toi.webp",
    "demoVideoUrl": "/demos/bh-xe-ham-toi.mp4",
    "fileTai": {
      "anh": "/demos/bh-xe-ham-toi.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Chiếc xe bạc lao tới trong đường hầm mù khói xanh lạnh, chữ trắng thật to đập vào giữa hình theo nhịp.",
    "tuKhoaVi": [
      "bán hàng",
      "ô tô",
      "xe máy",
      "quảng cáo xe",
      "chữ to",
      "hầm tối",
      "ngầu",
      "ra mắt"
    ],
    "bestFor": [
      "Ra mắt xe, phụ kiện xe",
      "Sản phẩm cần vẻ mạnh mẽ",
      "Video mở màn sự kiện"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "car commercial",
      "tunnel",
      "big type",
      "dark cinematic"
    ],
    "stylePrompt": "Cinematic teaser in a dark tunnel lit only by a row of cold strip lights fading into haze. The product or vehicle comes slowly toward the low camera, light bars sliding over its surface. Huge bold white capital letters punch onto the middle of the screen one word at a time, then whip away to reveal the product again. Cold blue-black tones, wet floor reflections, deep engine-like bass hits on every word.",
    "exampleSubject": "Ra mắt mẫu xe điện mới"
  },
  {
    "id": "bh-xe-ven-bien",
    "ngayThem": "2026-12-26",
    "tag": "@coastal-sunset-car-drive",
    "nameVi": "Xe chạy đường ven biển lúc hoàng hôn",
    "nameEn": "Coastal Sunset Car Drive",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/car-cinematic-drive",
    "previewUrl": "/demos/bh-xe-ven-bien.webp",
    "demoVideoUrl": "/demos/bh-xe-ven-bien.mp4",
    "fileTai": {
      "anh": "/demos/bh-xe-ven-bien.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chiếc xe xanh rêu ôm cua sát vách đá bên biển, nắng chiều chói vào ống kính, máy quay chạy phía trước rồi áp sát.",
    "tuKhoaVi": [
      "bán hàng",
      "ô tô",
      "quảng cáo xe",
      "hoàng hôn",
      "biển",
      "đường đèo",
      "du lịch",
      "điện ảnh"
    ],
    "bestFor": [
      "Quảng cáo ô tô, xe máy",
      "Thuê xe, du lịch tự lái",
      "Phụ kiện đi đường xa"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "car commercial",
      "coastal road",
      "sunset",
      "tracking shot"
    ],
    "stylePrompt": "Classic car commercial at sunset on a winding coastal road, cliffs on one side and calm sea on the other. The camera drives ahead of the vehicle, then swings alongside and drops low as it passes. Sun just above the horizon flaring into the lens, golden rim light on the bodywork, clean reflections, smooth stabilised movement, no text, no visible badge.",
    "exampleSubject": "Dịch vụ thuê xe tự lái đi biển"
  },
  {
    "id": "bh-man-hinh-dat-hang",
    "ngayThem": "2026-12-26",
    "tag": "@on-screen-add-to-cart",
    "nameVi": "Con trỏ bấm nút mua trên màn hình",
    "nameEn": "On-Screen Add to Cart",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Veo_3.1_quality/ads",
    "previewUrl": "/demos/bh-man-hinh-dat-hang.webp",
    "demoVideoUrl": "/demos/bh-man-hinh-dat-hang.mp4",
    "fileTai": {
      "anh": "/demos/bh-man-hinh-dat-hang.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Trang bán hàng nền trắng chỉ có chai xịt đỏ, giá thật to và nút vàng; bàn tay con trỏ bấm vào, nút sáng lóe.",
    "tuKhoaVi": [
      "bán hàng",
      "đặt hàng online",
      "giỏ hàng",
      "giá",
      "nút mua",
      "website",
      "kêu gọi mua",
      "chốt đơn"
    ],
    "bestFor": [
      "Cảnh cuối kêu gọi đặt hàng",
      "Quảng cáo website, sàn bán hàng",
      "Báo giá, báo khuyến mãi"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "add to cart",
      "screen recording",
      "call to action",
      "online store"
    ],
    "stylePrompt": "Straight-on view of a very clean online shop page filling the frame. White background, one product standing in the centre, a big bold price under it and one bright yellow button. A cartoon hand cursor glides in, hovers and clicks; the button flashes with a small burst. Crisp interface, slow gentle zoom toward the product, soft mouse click sounds, nothing else on the page.",
    "exampleSubject": "Chai xịt vệ sinh màn hình giá 99K"
  },
  {
    "id": "bh-tieu-pham-hai",
    "ngayThem": "2026-12-26",
    "tag": "@absurd-office-comedy-ad",
    "nameVi": "Tiểu phẩm hài vào thẳng tình huống lố",
    "nameEn": "Absurd Office Comedy Ad",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/ads",
    "previewUrl": "/demos/bh-tieu-pham-hai.webp",
    "demoVideoUrl": "/demos/bh-tieu-pham-hai.mp4",
    "fileTai": {
      "anh": "/demos/bh-tieu-pham-hai.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Người đàn ông ướt sũng mặc áo phao, cầm mái chèo xô cửa kính xông vào văn phòng rồi lao tới bàn mở máy tính.",
    "tuKhoaVi": [
      "bán hàng",
      "hài",
      "tình huống",
      "văn phòng",
      "quảng cáo vui",
      "kịch ngắn",
      "du lịch",
      "dịch vụ"
    ],
    "bestFor": [
      "Quảng cáo dịch vụ, du lịch",
      "Mở đầu gây chú ý trong 2 giây đầu",
      "Thương hiệu thích giọng hài"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "comedy ad",
      "absurd situation",
      "office",
      "short sketch"
    ],
    "stylePrompt": "Deadpan comedy commercial shot like a real film. In a quiet modern office someone bursts through the glass doors dressed for a completely different situation, soaked and out of breath, and rushes to a desk to solve one urgent everyday problem with the product or service. Played totally serious, natural daylight, wide shot first, then a quick cut closer, real room sounds, no captions.",
    "exampleSubject": "Đặt vé du lịch gấp giữa giờ làm"
  },
  {
    "id": "bh-ban-tin",
    "ngayThem": "2026-12-26",
    "tag": "@news-desk-sale-report",
    "nameVi": "Bản tin trường quay báo tin khuyến mãi",
    "nameEn": "News Desk Sale Report",
    "category": "video",
    "subCategory": "Bán hàng & người thật",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/news",
    "previewUrl": "/demos/bh-ban-tin.webp",
    "demoVideoUrl": "/demos/bh-ban-tin.mp4",
    "clipDayDu": "/demos/bh-ban-tin-day-du.mp4",
    "fileTai": {
      "anh": "/demos/bh-ban-tin.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Người dẫn mặc vest ngồi bàn tin xanh, chỉ tay vào túi mua sắm in dấu phần trăm rồi cắt sang cảnh khách đông kín cửa hàng.",
    "tuKhoaVi": [
      "bán hàng",
      "bản tin",
      "thời sự",
      "người dẫn",
      "khuyến mãi",
      "giảm giá",
      "trường quay",
      "khai trương"
    ],
    "bestFor": [
      "Báo khuyến mãi, khai trương",
      "Ra mắt sản phẩm mới",
      "Kể tin thương hiệu cho vui"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "news desk",
      "anchor",
      "sale announcement",
      "studio"
    ],
    "stylePrompt": "Parody TV news report about the product. Shot 1: an anchor in a suit at a glossy blue news desk speaks to camera and gestures at a big screen showing a simple icon of the offer. Shot 2: hard cut to the scene itself, a wide shot of a busy store full of people. Bright even studio light, smooth slow push-in, confident newsreader tone, invented channel look with no real logo and no small text.",
    "exampleSubject": "Tin khai trương cửa hàng giảm 30%"
  },
  {
    "id": "bh-san-dien",
    "ngayThem": "2026-12-26",
    "tag": "@fashion-runway-walk",
    "nameVi": "Sải bước trên sàn diễn giữa hai hàng khách",
    "nameEn": "Fashion Runway Walk",
    "category": "video",
    "subCategory": "Bán hàng & người thật",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Veo_3.1_quality/news",
    "previewUrl": "/demos/bh-san-dien.webp",
    "demoVideoUrl": "/demos/bh-san-dien.mp4",
    "fileTai": {
      "anh": "/demos/bh-san-dien.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Người mẫu mặc váy bạc đính mảnh gương đi thẳng về ống kính, hai bên là khách ngồi trong bóng tối, đèn tím rọi từ trên.",
    "tuKhoaVi": [
      "bán hàng",
      "thời trang",
      "sàn diễn",
      "người mẫu",
      "catwalk",
      "váy",
      "bộ sưu tập",
      "ra mắt"
    ],
    "bestFor": [
      "Ra mắt bộ sưu tập thời trang",
      "Giày dép, túi xách, trang sức",
      "Video mở màn sự kiện"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "runway",
      "catwalk",
      "fashion show",
      "collection launch"
    ],
    "stylePrompt": "Fashion show runway at night. One model walks confidently straight toward the camera wearing the product, starting full length and ending in a medium shot. Rows of seated guests on both sides stay in dark silhouette, tall blurred screens glow behind, violet and white beams come down from the ceiling. Glossy floor reflections, steady low camera, pulsing electronic music, sharp fabric detail.",
    "exampleSubject": "Bộ sưu tập váy dạ hội cuối năm"
  },
  {
    "id": "bh-rot-nuoc-sui-bot",
    "ngayThem": "2026-12-26",
    "tag": "@pour-over-ice-on-white",
    "nameVi": "Rót nước vào ly đá trên nền trắng tinh",
    "nameEn": "Pour Over Ice on White",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/asmr",
    "previewUrl": "/demos/bh-rot-nuoc-sui-bot.webp",
    "demoVideoUrl": "/demos/bh-rot-nuoc-sui-bot.mp4",
    "fileTai": {
      "anh": "/demos/bh-rot-nuoc-sui-bot.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Dòng nước hổ phách rót xuống ly thủy tinh đầy đá viên tròn, bọt khí nổi lên, nền trắng sạch không có gì khác.",
    "tuKhoaVi": [
      "bán hàng",
      "đồ uống",
      "nước ngọt",
      "trà đá",
      "đá viên",
      "rót nước",
      "giải khát",
      "quảng cáo"
    ],
    "bestFor": [
      "Trà, nước ngọt, đồ uống lạnh",
      "Thực đơn quán nước",
      "Cảnh chèn cho video đồ uống"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "drink pour",
      "ice",
      "white background",
      "beverage commercial"
    ],
    "stylePrompt": "Beverage commercial on a pure white seamless background. A clear glass packed with large round ice balls stands in the centre while the drink is poured in from the top edge of the frame. Bubbles race upward, the level rises, the ice shifts and crackles, and the camera moves slowly closer to the rim. High-key light, sharp edges, loud fizz and ice cracks, no label, no text.",
    "exampleSubject": "Trà tắc mật ong đá viên"
  },
  {
    "id": "bh-go-ban-phim",
    "ngayThem": "2026-12-26",
    "tag": "@tech-sound-hands-on",
    "nameVi": "Tay dùng đồ công nghệ nghe rõ từng tiếng",
    "nameEn": "Tech Sound Hands-On",
    "category": "video",
    "subCategory": "Thư giãn & giải trí",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/asmr",
    "previewUrl": "/demos/bh-go-ban-phim.webp",
    "demoVideoUrl": "/demos/bh-go-ban-phim.mp4",
    "fileTai": {
      "anh": "/demos/bh-go-ban-phim.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Ngón tay ấn chậm từng phím rồi hai tay gõ nhanh trên bàn phím cơ màu kem, máy quay sát mặt bàn tối, nghe rõ tiếng phím.",
    "tuKhoaVi": [
      "bán hàng",
      "ASMR",
      "âm thanh",
      "bàn phím",
      "đồ công nghệ",
      "góc làm việc",
      "tay không lộ mặt",
      "review sản phẩm"
    ],
    "bestFor": [
      "Bàn phím, chuột, đồ bàn làm việc",
      "Sản phẩm có âm thanh hay",
      "Kênh không lộ mặt"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "asmr",
      "keyboard",
      "hands only",
      "desk setup"
    ],
    "stylePrompt": "Close hands-only product video on a dark desk mat. First one finger slowly presses a single part of the product so the travel and the sound are clear, then both hands use it at full speed. Three-quarter top angle, soft side light, natural skin, crisp surface texture. Sound is the hero: deep, clean, close-recorded clicks and taps in perfect sync, no music, no voice, no face.",
    "exampleSubject": "Bàn phím cơ cho dân văn phòng"
  },
  {
    "id": "bh-cao-phan-ma",
    "ngayThem": "2026-12-26",
    "tag": "@crushed-makeup-texture",
    "nameVi": "Cạo vỡ mặt phấn cho thấy độ mịn",
    "nameEn": "Crushed Makeup Texture",
    "category": "video",
    "subCategory": "Thư giãn & giải trí",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Sora_2/asmr",
    "previewUrl": "/demos/bh-cao-phan-ma.webp",
    "demoVideoUrl": "/demos/bh-cao-phan-ma.mp4",
    "fileTai": {
      "anh": "/demos/bh-cao-phan-ma.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Lưỡi dao nhỏ cạo vào hộp phấn má hồng còn nguyên, mặt phấn nứt thành mảng rồi vụn mịn, nhìn từ trên xuống nền trắng.",
    "tuKhoaVi": [
      "bán hàng",
      "ASMR",
      "mỹ phẩm",
      "phấn má",
      "trang điểm",
      "chất phấn",
      "cận cảnh",
      "thư giãn"
    ],
    "bestFor": [
      "Phấn má, phấn mắt, phấn phủ",
      "Khoe chất và độ mịn mỹ phẩm",
      "Video thư giãn gắn sản phẩm"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "makeup destruction",
      "asmr",
      "texture",
      "cosmetics macro"
    ],
    "stylePrompt": "Top-down macro of an untouched pressed powder compact on a white surface. A small metal spatula digs into the centre; the smooth surface cracks into flakes, then crumbles into soft fine powder as the blade scrapes and spreads it. Bright even light, rich colour, every grain visible, slow deliberate movement. Close gritty scraping sounds, no music, no text.",
    "exampleSubject": "Phấn má hồng đất cho da ngăm"
  },
  {
    "id": "bh-can-mieng-to",
    "ngayThem": "2026-12-26",
    "tag": "@big-bite-close-up",
    "nameVi": "Cắn một miếng to sát ống kính",
    "nameEn": "Big Bite Close-Up",
    "category": "video",
    "subCategory": "Thư giãn & giải trí",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/asmr",
    "previewUrl": "/demos/bh-can-mieng-to.webp",
    "demoVideoUrl": "/demos/bh-can-mieng-to.mp4",
    "fileTai": {
      "anh": "/demos/bh-can-mieng-to.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Khung hình chỉ có nửa dưới gương mặt: miệng cắn miếng sáp ong căng mọng trên que gỗ, mật vàng chảy dài.",
    "tuKhoaVi": [
      "bán hàng",
      "đồ ăn",
      "mukbang",
      "ASMR",
      "ăn thử",
      "cắn",
      "giòn",
      "cận cảnh"
    ],
    "bestFor": [
      "Đồ ăn vặt, bánh, trái cây",
      "Đồ giòn, dẻo, nhiều sốt",
      "Video ăn thử cho quán ăn"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "mukbang",
      "big bite",
      "food asmr",
      "extreme close-up"
    ],
    "stylePrompt": "Extreme close-up of only the lower half of a face against a dark blurred background. The person brings the food up to the lips and takes one big bite; the surface breaks, the filling or sauce stretches and drips, then slow chewing. Warm side light making the food glow, natural skin, sharp food texture. Loud clean crunch and chewing sounds, no music, no words.",
    "exampleSubject": "Bánh mì chảo giòn chảy phô mai"
  },
  {
    "id": "bh-xe-doi-rau",
    "ngayThem": "2026-12-26",
    "tag": "@fresh-produce-tear-in-slow-motion",
    "nameVi": "Xé đôi rau tươi bắn nước quay chậm",
    "nameEn": "Fresh Produce Tear in Slow Motion",
    "category": "video",
    "subCategory": "Thư giãn & giải trí",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/asmr",
    "previewUrl": "/demos/bh-xe-doi-rau.webp",
    "demoVideoUrl": "/demos/bh-xe-doi-rau.mp4",
    "fileTai": {
      "anh": "/demos/bh-xe-doi-rau.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Hai bàn tay nắm cây xà lách rồi xé toạc làm đôi, giọt nước bay tung trước nền xanh nhạt mờ.",
    "tuKhoaVi": [
      "bán hàng",
      "rau củ",
      "trái cây",
      "thực phẩm sạch",
      "tươi",
      "quay chậm",
      "nông sản",
      "ASMR"
    ],
    "bestFor": [
      "Rau củ, trái cây, nông sản",
      "Quán salad, đồ ăn lành mạnh",
      "Siêu thị, giao rau tận nhà"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "fresh produce",
      "slow motion",
      "water droplets",
      "food commercial"
    ],
    "stylePrompt": "Slow-motion food shot. Two hands grip a whole fresh vegetable or fruit in the centre of the frame and pull it firmly apart; the crisp fibres split open and water droplets burst into the air. Pale green out-of-focus garden background, soft bright daylight, backlit droplets, very sharp leaf veins. Loud juicy crunch and tearing sound, no text.",
    "exampleSubject": "Rau xà lách Đà Lạt giao trong ngày"
  },
  {
    "id": "bh-chao-lua",
    "ngayThem": "2026-12-26",
    "tag": "@wok-fire-kitchen-shot",
    "nameVi": "Chảo lửa bùng cháy trong bếp nhà hàng",
    "nameEn": "Wok Fire Kitchen Shot",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Veo_3.1_quality/cooking",
    "previewUrl": "/demos/bh-chao-lua.webp",
    "demoVideoUrl": "/demos/bh-chao-lua.mp4",
    "fileTai": {
      "anh": "/demos/bh-chao-lua.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Lửa vàng bốc cao quanh chiếc chảo gang, tay đầu bếp xóc thịt và rau tung lên trong gian bếp tối.",
    "tuKhoaVi": [
      "bán hàng",
      "đồ ăn",
      "nhà hàng",
      "quán ăn",
      "lửa",
      "xào",
      "bếp",
      "đầu bếp"
    ],
    "bestFor": [
      "Quán ăn, nhà hàng, giao đồ ăn",
      "Bếp gas, chảo, gia vị",
      "Mở đầu video món xào"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "wok fire",
      "stir fry",
      "restaurant ad",
      "flames"
    ],
    "stylePrompt": "Handheld close-up in a dark professional kitchen. A black wok sits on a roaring burner, tall yellow flames licking up its side while the cook stirs fast and tosses the food so it arcs through the air and lands back. Smoke catches the warm firelight, sparks and steam everywhere, face out of frame. Quick energetic rhythm, real sizzling, metal clacking and flame whoosh.",
    "exampleSubject": "Bún xào bò quán vỉa hè"
  },
  {
    "id": "bh-bay-mon",
    "ngayThem": "2026-12-26",
    "tag": "@fine-dining-plating",
    "nameVi": "Bày món kiểu nhà hàng sang",
    "nameEn": "Fine Dining Plating",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Seedance_2/cooking",
    "previewUrl": "/demos/bh-bay-mon.webp",
    "demoVideoUrl": "/demos/bh-bay-mon.mp4",
    "clipDayDu": "/demos/bh-bay-mon-day-du.mp4",
    "fileTai": {
      "anh": "/demos/bh-bay-mon.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Thìa rót sốt loang tròn trên đĩa trắng, kẹp đặt miếng bò áp chảo vào giữa rồi rắc lá thơm, ánh sáng xám lạnh.",
    "tuKhoaVi": [
      "bán hàng",
      "đồ ăn",
      "nhà hàng",
      "món cao cấp",
      "bày món",
      "bít tết",
      "đầu bếp",
      "thực đơn"
    ],
    "bestFor": [
      "Nhà hàng, tiệc cưới, khách sạn",
      "Thực phẩm cao cấp",
      "Giới thiệu thực đơn mới"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "plating",
      "fine dining",
      "restaurant",
      "chef hands"
    ],
    "stylePrompt": "Quiet fine-dining commercial at the kitchen pass. A wide white plate fills the frame at table height. Three calm cuts: a spoon lets sauce fall and draws a clean circle, tongs place the main piece exactly in the centre, fingers drop a few herbs. The camera then rests on the finished dish. Cool neutral light, dark steel background, slow precise hands, soft real sounds, no face.",
    "exampleSubject": "Món cá hồi sốt chanh leo của nhà hàng"
  },
  {
    "id": "bh-may-chay-that",
    "ngayThem": "2026-12-26",
    "tag": "@appliance-proof-demo",
    "nameVi": "Máy chạy thật cho xem kết quả",
    "nameEn": "Appliance Proof Demo",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "microsoft/AVGen-Bench",
    "sourceUrl": "https://huggingface.co/datasets/microsoft/AVGen-Bench/tree/69eb2a20b2d47659be7cd40984baf02b7f2395a8/Wan_2.6/cooking",
    "previewUrl": "/demos/bh-may-chay-that.webp",
    "demoVideoUrl": "/demos/bh-may-chay-that.mp4",
    "clipDayDu": "/demos/bh-may-chay-that-day-du.mp4",
    "fileTai": {
      "anh": "/demos/bh-may-chay-that.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Tay ấn chặt nắp máy xay, rau củ còn nguyên miếng quay tít thành súp mịn ngay trước ống kính, rồi lùi ra người nấu.",
    "tuKhoaVi": [
      "bán hàng",
      "đồ gia dụng",
      "máy xay",
      "dùng thử",
      "chứng minh",
      "nhà bếp",
      "review sản phẩm",
      "trước sau"
    ],
    "bestFor": [
      "Máy xay, nồi chiên, máy hút bụi",
      "Sản phẩm cần chứng minh chạy tốt",
      "Video bán đồ gia dụng"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "appliance demo",
      "blender",
      "proof",
      "kitchen gadget"
    ],
    "stylePrompt": "Honest product demo in a lived-in home kitchen. Shot 1: hands press the lid or switch firmly. Shot 2: tight close-up of the machine working, so the viewer sees the contents change from rough chunks to a smooth finished result without a cut. Shot 3: pull back to the person standing beside it, satisfied. Natural daylight, real motor sound, simple colours, no captions.",
    "exampleSubject": "Máy xay nấu cháo cho bé"
  },
  {
    "id": "bh-phim-ngan",
    "ngayThem": "2026-12-26",
    "tag": "@mini-drama-cold-open",
    "nameVi": "Phim ngắn kịch tính trong quán cà phê",
    "nameEn": "Mini Drama Cold Open",
    "category": "video",
    "subCategory": "Bán hàng & người thật",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/mini-drama-scene",
    "previewUrl": "/demos/bh-phim-ngan.webp",
    "demoVideoUrl": "/demos/bh-phim-ngan.mp4",
    "clipDayDu": "/demos/bh-phim-ngan-day-du.mp4",
    "fileTai": {
      "anh": "/demos/bh-phim-ngan.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Đôi nam nữ ngồi lặng hai bên bàn cạnh cửa kính, rồi cắt sát gương mặt cô gái mắt ngấn buồn, tông màu lạnh.",
    "tuKhoaVi": [
      "bán hàng",
      "phim ngắn",
      "kịch tính",
      "tình cảm",
      "cặp đôi",
      "tâm trạng",
      "drama",
      "kể chuyện"
    ],
    "bestFor": [
      "Kịch bản phim ngắn lồng sản phẩm",
      "Quà tặng, mỹ phẩm, trang sức",
      "Mở đầu gây tò mò"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "mini drama",
      "short drama",
      "couple",
      "emotional story"
    ],
    "stylePrompt": "Vertical short-drama opening. Shot 1: wide view across an empty table of two people sitting in silence by a cafe window, faces half in shadow. Shot 2: tight close-up of one of them, holding back tears, looking up slowly. Shot 3: the other person looks away. Cool grey-blue daylight outside, dim warm lamps inside, shallow focus, long pauses, low piano. The product appears later as the turning point.",
    "exampleSubject": "Chiếc nhẫn làm lành sau cãi vã"
  },
  {
    "id": "bh-hat-rap",
    "ngayThem": "2026-12-26",
    "tag": "@jingle-duo-on-solid-backdrop",
    "nameVi": "Hát quảng cáo trước phông một màu",
    "nameEn": "Jingle Duo on Solid Backdrop",
    "category": "video",
    "subCategory": "Bán hàng & người thật",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/rap-duo-booth",
    "previewUrl": "/demos/bh-hat-rap.webp",
    "demoVideoUrl": "/demos/bh-hat-rap.mp4",
    "clipDayDu": "/demos/bh-hat-rap-day-du.mp4",
    "fileTai": {
      "anh": "/demos/bh-hat-rap.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Hai người đứng cạnh nhau trước phông cam rực, micro dựng sát miệng, cô gái đọc rap theo nhịp, máy quay đứng yên.",
    "tuKhoaVi": [
      "bán hàng",
      "hát",
      "rap",
      "nhạc quảng cáo",
      "phông màu",
      "micro",
      "vui nhộn",
      "cặp đôi"
    ],
    "bestFor": [
      "Bài hát quảng cáo, slogan",
      "Khuyến mãi, lễ hội",
      "Thương hiệu trẻ"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "jingle",
      "rap duo",
      "solid backdrop",
      "music ad"
    ],
    "stylePrompt": "Vertical music-style ad. Two people stand side by side, full length, in front of a single saturated solid-colour backdrop, each with a microphone. One performs a short catchy rhyme about the product with small hand moves while the other nods along, then they swap. Locked-off camera, flat bright studio light with soft shadows on the backdrop, clean everyday outfits, strong beat, no props, no text.",
    "exampleSubject": "Bài rap giới thiệu trà sữa mới"
  },
  {
    "id": "bh-meo-dau-bep",
    "ngayThem": "2026-12-26",
    "tag": "@pet-playing-the-chef",
    "nameVi": "Thú cưng đóng vai đầu bếp",
    "nameEn": "Pet Playing the Chef",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/pet-chef",
    "previewUrl": "/demos/bh-meo-dau-bep.webp",
    "demoVideoUrl": "/demos/bh-meo-dau-bep.mp4",
    "fileTai": {
      "anh": "/demos/bh-meo-dau-bep.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Chú mèo lông cam đội mũ đầu bếp ngồi sau chảo bốc hơi, rồi khoe đĩa mì thành phẩm với vẻ mặt nghiêm túc.",
    "tuKhoaVi": [
      "bán hàng",
      "mèo",
      "thú cưng",
      "chó mèo",
      "hài",
      "đồ ăn",
      "đầu bếp",
      "dễ thương"
    ],
    "bestFor": [
      "Thức ăn, phụ kiện thú cưng",
      "Quán ăn muốn video vui",
      "Gia vị, đồ bếp"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "pet",
      "cat chef",
      "funny animal",
      "food ad"
    ],
    "stylePrompt": "Photorealistic vertical comedy ad with a pet doing a human job. Shot 1: a fluffy cat in a small white chef hat sits upright behind the counter while food steams in front of it. Shot 2: closer, the cat sits proudly beside the finished plate and stares into the lens with a very serious face. Real fur and real paws, natural small movements only, bright home kitchen, soft daylight, no talking mouth, no text.",
    "exampleSubject": "Pate mèo vị cá ngừ"
  },
  {
    "id": "bh-gau-bong-du-lich",
    "ngayThem": "2026-12-26",
    "tag": "@product-goes-traveling",
    "nameVi": "Sản phẩm đi du lịch như nhân vật chính",
    "nameEn": "Product Goes Traveling",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/plush-adventure",
    "previewUrl": "/demos/bh-gau-bong-du-lich.webp",
    "demoVideoUrl": "/demos/bh-gau-bong-du-lich.mp4",
    "clipDayDu": "/demos/bh-gau-bong-du-lich-day-du.mp4",
    "fileTai": {
      "anh": "/demos/bh-gau-bong-du-lich.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Chú gấu bông quàng khăn đỏ ngồi tàu điện gỗ ngắm phố, rồi ngồi quán bên tách cà phê, không có người nào xuất hiện.",
    "tuKhoaVi": [
      "bán hàng",
      "gấu bông",
      "đồ chơi",
      "du lịch",
      "dễ thương",
      "nhân vật",
      "kể chuyện",
      "quà tặng"
    ],
    "bestFor": [
      "Đồ chơi, thú bông, quà lưu niệm",
      "Du lịch, khách sạn",
      "Kể chuyện nhiều tập bằng sản phẩm"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "plush toy",
      "travel story",
      "product as character",
      "cute"
    ],
    "stylePrompt": "Vertical storybook-style live-action video where the product is the traveller. Shot 1: it sits alone by the window of an old wooden tram as the city slides past. Shot 2: it sits at a small cafe table with a tiny cup. Shot 3: it watches the sunset from a riverside wall. Eye-level with the product, warm soft light, only tiny believable movements, real locations, no people in focus, no text.",
    "exampleSubject": "Móc khóa gấu bông đi Đà Lạt"
  },
  {
    "id": "bh-flash-gat",
    "ngayThem": "2026-12-26",
    "tag": "@hard-flash-y2k-party",
    "nameVi": "Đèn flash gắt kiểu máy ảnh đầu 2000",
    "nameEn": "Hard Flash Y2K Party",
    "category": "video",
    "subCategory": "Bán hàng & người thật",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/halloween-y2k-flash",
    "previewUrl": "/demos/bh-flash-gat.webp",
    "demoVideoUrl": "/demos/bh-flash-gat.mp4",
    "fileTai": {
      "anh": "/demos/bh-flash-gat.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Cô gái đeo bờm tai mèo cầm cốc đỏ quay lại cười trước ống kính, đèn flash chiếu thẳng để bóng đổ đậm lên tường.",
    "tuKhoaVi": [
      "bán hàng",
      "y2k",
      "flash",
      "tiệc",
      "thời trang",
      "giới trẻ",
      "máy ảnh cũ",
      "đồ uống"
    ],
    "bestFor": [
      "Thời trang trẻ, phụ kiện",
      "Đồ uống, tiệc tùng, sự kiện",
      "Bộ sưu tập theo mùa lễ"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "y2k",
      "direct flash",
      "party",
      "digicam look"
    ],
    "stylePrompt": "Vertical early-2000s digicam party look. One person stands close to a plain wall at night holding or wearing the product, turns to the lens, laughs and flashes a peace sign. Harsh direct on-camera flash, bright skin, hard dark shadow right behind them, background party falling into warm darkness with blurred string lights. Slight handheld wobble, casual framing, no filter text, no date stamp.",
    "exampleSubject": "Bờm tóc và áo khoác mùa lễ hội"
  },
  {
    "id": "bh-ban-tiec-nen",
    "ngayThem": "2026-12-26",
    "tag": "@candlelit-feast-glide",
    "nameVi": "Lướt dọc bàn tiệc dưới ánh nến",
    "nameEn": "Candlelit Feast Glide",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/thanksgiving-table",
    "previewUrl": "/demos/bh-ban-tiec-nen.webp",
    "demoVideoUrl": "/demos/bh-ban-tiec-nen.mp4",
    "fileTai": {
      "anh": "/demos/bh-ban-tiec-nen.jpg"
    },
    "isAnimatedDemo": true,
    "summaryVi": "Máy quay lướt qua bàn gỗ bày gà quay, bí ngô, ly và nến cháy trong phòng tối ấm, dừng ở người chủ tiệc nâng ly.",
    "tuKhoaVi": [
      "bán hàng",
      "bàn tiệc",
      "đồ ăn",
      "lễ tết",
      "nến",
      "gia đình",
      "sum họp",
      "đặt tiệc"
    ],
    "bestFor": [
      "Mâm cỗ, đặt tiệc, đồ ăn lễ",
      "Bát đĩa, khăn bàn, đồ trang trí",
      "Quảng cáo sum họp cuối năm"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "16:9",
    "keywords": [
      "feast table",
      "candlelight",
      "family dinner",
      "holiday ad"
    ],
    "stylePrompt": "Holiday dinner commercial in a dim cozy dining room lit mostly by candles. The camera glides low along a long wooden table past full dishes, glasses and seasonal decorations, flames flickering in the foreground, guests only partly visible. Then cut to the host smiling and raising a glass toward the table. Deep warm shadows, amber highlights, slow smooth move, quiet room sounds, no text.",
    "exampleSubject": "Mâm cỗ Tết đặt sẵn giao tận nhà"
  },
  {
    "id": "bh-song-day",
    "ngayThem": "2026-12-26",
    "tag": "@desk-toy-comes-alive",
    "nameVi": "Món đồ trên bàn bỗng cựa mình",
    "nameEn": "Desk Toy Comes Alive",
    "category": "video",
    "subCategory": "Quảng cáo & mở hộp",
    "sourceRepo": "refvid/awesome-reference-to-video-prompts",
    "sourceUrl": "https://refvid.com/toy-comes-alive",
    "previewUrl": "/demos/bh-song-day.webp",
    "demoVideoUrl": "/demos/bh-song-day.mp4",
    "fileTai": {
      "anh": "/demos/bh-song-day.jpg"
    },
    "khongTieng": true,
    "isAnimatedDemo": true,
    "summaryVi": "Tượng cáo nhỏ đứng im cạnh ống bút bỗng liếc mắt, nghiêng đầu rồi bước một bước trên mặt bàn gỗ sáng.",
    "tuKhoaVi": [
      "bán hàng",
      "đồ chơi",
      "mô hình",
      "sống dậy",
      "dễ thương",
      "bàn làm việc",
      "linh vật",
      "quà tặng"
    ],
    "bestFor": [
      "Đồ chơi, mô hình, móc khóa",
      "Linh vật thương hiệu",
      "Quà tặng trẻ em"
    ],
    "compatibleTools": [
      "Google Flow",
      "Grok",
      "Kling",
      "Claude Code"
    ],
    "aspectRatio": "9:16",
    "keywords": [
      "toy comes alive",
      "figure",
      "mascot",
      "magic moment"
    ],
    "stylePrompt": "Vertical shot at desk height. A small collectible figure or product stands perfectly still beside a pencil cup and a notebook. After a beat its eyes move, it tilts its head, looks into the lens, then takes one small step forward. Real toy materials with soft plastic shine, bright window light from behind, shallow focus, tiny believable movements, camera almost still, no hands, no text.",
    "exampleSubject": "Mô hình linh vật thương hiệu tặng kèm"
  }
];
