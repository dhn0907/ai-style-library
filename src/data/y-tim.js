// Ý người dùng hay gõ khi tìm. Dùng chung cho ô tìm trên web (src/utils/search.ts) và api/mcp.js,
// nên file này là JavaScript thuần, không import gì.

/**
 * Từ cùng nghĩa. Gõ một từ trong `go` thì ra cả mẫu có từ trong `go` lẫn `khop`, hoặc thuộc nhóm con trong `nhom` (nhóm ghi trước đứng trước).
 * `go`: cách người dùng gõ. `khop`: từ chỉ dùng để dò trong dữ liệu, không coi là người dùng đang hỏi ý này.
 * Viết đủ dấu; gõ không dấu tự hiểu, trừ từ một chữ (vd "son", "váy") phải gõ đúng dấu để khỏi nhầm "sơn", "vay".
 */
export const Y_TIM = [
  {
    go: ['bán hàng', 'chốt đơn', 'affiliate', 'tiếp thị liên kết', 'ra đơn', 'tiktok shop', 'shopee', 'lazada', 'thương mại điện tử', 'ecommerce'],
    khop: ['trang bán', 'cho shop', 'sản phẩm', 'mở hộp', 'khuyến mãi'],
    nhom: ['Bán hàng & người thật', 'Quảng cáo & mở hộp', 'Quảng cáo & sản phẩm'],
  },
  {
    go: ['review sản phẩm', 'đánh giá sản phẩm', 'cầm sản phẩm nói', 'cầm sản phẩm', 'giới thiệu sản phẩm', 'review', 'reviewer', 'koc', 'kol', 'ugc', 'người dùng thật', 'dùng thử', 'trải nghiệm sản phẩm'],
    khop: ['đánh giá', 'product review', 'hands on review', 'mở hộp', 'thử đồ', 'đeo thử', 'trên tay'],
    nhom: ['Bán hàng & người thật'],
  },
  { go: ['mở hộp', 'đập hộp', 'khui hộp', 'unbox', 'unboxing'], khop: ['mở quà', 'hộp quà'] },
  { go: ['thử đồ', 'mặc thử', 'thay đồ', 'đổi đồ', 'try on', 'outfit'], khop: ['phối đồ', 'đổi trang phục', 'lookbook', 'người mẫu'] },
  { go: ['trước sau', 'trước và sau', 'before after', 'before and after'], khop: ['trước/sau', 'lột xác'] },
  { go: ['cận cảnh sản phẩm', 'quay cận sản phẩm', 'cận sản phẩm', 'cận cảnh', 'siêu cận', 'macro', 'close up'], khop: ['đặc tả chi tiết'] },
  { go: ['đồ ăn', 'món ăn', 'thức ăn', 'ẩm thực', 'nấu ăn', 'food', 'quán ăn'], khop: ['đồ uống', 'thực phẩm', 'trái cây', 'gia vị', 'công thức'] },
  { go: ['đồ uống', 'nước uống', 'nước giải khát', 'trà sữa', 'cà phê', 'beverage', 'drink'], khop: ['giải khát', 'nước ngọt', 'pha cà phê'] },
  { go: ['mỹ phẩm', 'làm đẹp', 'dưỡng da', 'chăm sóc da', 'skincare', 'beauty'], khop: ['tinh chất', 'trang điểm', 'serum', 'son môi', 'nước hoa'] },
  { go: ['son môi', 'son', 'serum', 'nước hoa', 'kem dưỡng', 'sữa rửa mặt'], khop: ['mỹ phẩm', 'làm đẹp', 'dưỡng da'] },
  { go: ['quần áo', 'thời trang', 'fashion'], khop: ['phối đồ', 'thử đồ', 'áo khoác'] },
  { go: ['váy', 'đầm', 'áo dài', 'áo khoác', 'áo thun'], khop: ['quần áo', 'thử đồ', 'phối đồ'] },
  { go: ['giày', 'giày dép', 'túi xách', 'sneaker'], khop: ['thời trang', 'phụ kiện'] },
  { go: ['trang sức', 'jewelry'], khop: ['đá quý', 'nhẫn', 'vòng tay'] },
  { go: ['nhẫn', 'vòng tay', 'dây chuyền', 'bông tai', 'đồng hồ đeo tay'], khop: ['trang sức', 'phụ kiện'] },
  { go: ['đồ gia dụng', 'nội thất', 'trang trí nhà', 'đồ nhà bếp'], khop: ['phòng khách', 'nhà cửa'] },
  { go: ['quảng cáo', 'tvc', 'commercial'], khop: ['ra mắt sản phẩm', 'khuyến mãi'], nhom: ['Quảng cáo & mở hộp', 'Quảng cáo & sản phẩm'] },
  { go: ['khuyến mãi', 'giảm giá', 'sale', 'flash sale', 'xả hàng'], khop: ['hạ giá', 'mùa lễ'] },
  { go: ['quà tặng', 'quà', 'gift'], khop: ['mở quà', 'hộp quà', 'quà lễ'] },
  { go: ['hình nộm', 'manơcanh', 'ma nơ canh', 'người mẫu nhựa', 'mannequin'], khop: [] },
  { go: ['góc nhìn thứ nhất', 'ngôi thứ nhất', 'pov', 'fpv', 'first person'], khop: [] },
  { go: ['tạo dáng', 'dáng người', 'tư thế', 'pose'], khop: ['dáng ngồi', 'dáng đứng', 'hình nộm trắng'] },
  { go: ['cách đánh sáng', 'đánh sáng', 'đặt đèn', 'kiểu ánh sáng', 'lighting'], khop: ['ánh sáng', 'ngược sáng'] },
  { go: ['sản phẩm', 'mặt hàng', 'product'], khop: [], nhom: ['Quảng cáo & mở hộp', 'Quảng cáo & sản phẩm'] },
];

/** Hình khung người dùng muốn: đối chiếu với trường aspectRatio. */
export const KHUNG = [
  { go: ['video dọc', 'clip dọc', 'khung dọc', 'màn hình dọc', 'ảnh dọc', 'dọc', '9:16', 'tiktok', 'reels', 'reel', 'youtube shorts', 'shorts'], tyLe: ['9:16'] },
  { go: ['video ngang', 'clip ngang', 'khung ngang', 'màn hình ngang', 'ảnh ngang', 'ngang', '16:9', 'youtube'], tyLe: ['16:9'] },
  { go: ['video vuông', 'khung vuông', 'ảnh vuông', '1:1'], tyLe: ['1:1'] },
];

/** Chữ chỉ loại mẫu, chỉ xét khi đi kèm một ý khác: "video bán hàng" bỏ ảnh tĩnh, "ảnh sản phẩm" chỉ lấy ảnh. */
export const LOAI = { dong: ['video', 'clip', 'phim'], tinh: ['ảnh', 'hình ảnh', 'poster', 'áp phích'] };

/** Chữ đệm bỏ qua khi câu gõ đã có ý rõ. */
export const CHU_DEM = 'mẫu kiểu phong cách làm cho của về bằng có và với các những một để theo cảnh quay ai tôi cần tìm muốn hay đẹp'.split(' ');
