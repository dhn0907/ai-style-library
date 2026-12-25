// Nhóm con hiện trên web cho Ảnh AI và Video AI: gom hơn 20 nhãn cũ trong styles.ts còn 7 và 7 nhóm.
// Mẫu mới trong styles.ts thuộc hai loại này thì thêm một dòng ở đây; mẫu ở file riêng ghi thẳng tên nhóm vào subCategory.
import type { StyleCategory } from './styles.ts';

export const NHOM_CON: Partial<Record<StyleCategory, readonly string[]>> = {
  image: ['Quảng cáo & sản phẩm', 'Ảnh chụp & điện ảnh', 'Hoạt hình & truyện tranh', 'Vẽ tay & hội họa', 'Áp phích & in ấn', '3D & thủ công', 'Sơ đồ & đồ họa thông tin'],
  video: ['Bán hàng & người thật', 'Quảng cáo & mở hộp', 'Điện ảnh & kể chuyện', 'Hoạt hình & thủ công', 'Kỹ thuật quay đặc biệt', 'Phim cổ & kỹ xảo xưa', 'Thư giãn & giải trí'],
};

const xep = (nhom: string, ids: string) => ids.trim().split(/\s+/).map((id) => [id, nhom] as const);

export const NHOM_CUA_MAU: Record<string, string> = Object.fromEntries([
  ...xep('Quảng cáo & sản phẩm', 'ai-img-case-100 cb-giant-visitors cb-quiet-luxury-furniture-nameplate-poster-style cb-warm-fisheye-product-impact-ad-style cb-multi-color-beverage-splash-ad-system-style cb-electric-blue-liquid-frame-product-poster-style cb-sunlit-coastal-product-blitz ai-img-case-92 ai-img-case-80'),
  ...xep('Ảnh chụp & điện ảnh', 'ai-img-case-99 ai-img-case-98 ai-img-case-86'),
  ...xep('Vẽ tay & hội họa', 'ai-img-case-85'),
  ...xep('Áp phích & in ấn', 'cb-tokyo-kawaii-travel-collage-poster-style cb-crimson-noir-newsprint-editorial-style cb-primary-block-isometric-editorial-poster-style cb-y2k-streetwear-sticker-collage-style ai-img-case-87'),
  ...xep('3D & thủ công', 'cb-candy-plastic-retro-desk-diorama-style cb-plush-comic-toy-product-poster-style ai-img-case-97 ai-img-case-96 ai-img-case-93 ai-img-case-90 ai-img-case-89 ai-img-case-82 ai-img-case-81 ai-img-case-79 ai-img-case-77 ai-img-case-75'),
  ...xep('Sơ đồ & đồ họa thông tin', 'ai-img-case-91 ai-img-case-83'),
  ...xep('Bán hàng & người thật', 'ai-vid-ugc-handheld-9x16 veo-koc-product-review'),
  ...xep('Quảng cáo & mở hộp', 'veo-amazon-room-unboxing veo-ikea-room-unboxing veo-apple-product-commercial veo-nike-sport-commercial veo-ps5-exploded-assembly ai-vid-luxury-macro-commercial ai-vid-creative-doodle-ad'),
  ...xep('Điện ảnh & kể chuyện', 'veo-fpv-highspeed-flythrough veo-scifi-hologram-ui ai-vid-crystal-emotion-35mm ai-vid-noir-frosted-mystery'),
  ...xep('Hoạt hình & thủ công', 'veo-claymation-stopmotion veo-lego-miniature-world ai-vid-knitted-cozy-stopmotion ai-vid-3d-isometric-world ai-vid-anime-desktop-figure'),
  ...xep('Thư giãn & giải trí', 'veo-asmr-glass-fruit veo-yeti-selfie-vlog'),
]);
