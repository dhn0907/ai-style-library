> **Tên tiếng Việt:** Mở gói thẻ ánh kim cực hiếm
>
> **Lời tả:** Gói giấy bạc bị xé, thẻ trượt ra, lá cuối lóa cầu vồng xoay nghiêng khoe tên và chỉ số giữa tia sáng tỏa.
>
> **Từ khóa:** thẻ bài, ánh kim, mở gói, cầu vồng, cực hiếm, sưu tầm, chỉ số, hồi hộp

# Mở gói thẻ ánh kim cực hiếm (`lr-holo-card`)

**Holographic Card Pack Opening** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Gói giấy bạc bị xé, thẻ trượt ra, lá cuối lóa cầu vồng xoay nghiêng khoe tên và chỉ số giữa tia sáng tỏa.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Trading-card pack opening on a dark violet background. A crinkled silver foil pack tears along the top, cards slide out one after another; the last one stays face down for a beat, then flips. Its holographic foil shifts through rainbow colours as the card tilts in 3D, with a gold frame, a centre illustration, three stat bars and a rarity ribbon on the corner. Light rays burst behind it. Tension, flash, then slow showing-off rotation. Bold white headline above.
```

Ví dụ chủ đề: Lá thẻ hiếm nhất của tủ đồ bạn.

## Hợp với

- Giới thiệu sản phẩm bằng chỉ số
- Hé lộ món hiếm, giới hạn
- Giới thiệu thành viên

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền: nhung xanh tím đêm `#140F2E` → `#2A1458` gradient tròn sáng ở tâm, vài hạt bụi sáng trôi; vignette tối 4 góc.
- Gói giấy bạc: tấm chữ nhật bo, bề mặt nhăn (normal giả từ texture nhiễu), kim loại bạc `#C9CED8` metalness 1, roughness 0,25, in hoạ tiết sao 4 cánh và chữ khối tự đặt (không tên thương hiệu); mép trên răng cưa hàn nhiệt.
- Thẻ: tỉ lệ 63:88, bo 24px. Thẻ thường: khung xanh xám `#5B6B8C`, ô hình minh hoạ phẳng (icon đơn giản tự vẽ: ví, đồng xu, hộp), tên `'Baloo 2'` 800 trắng. Mặt sau thẻ: tím đậm `#3A1F7A` có vòng tròn đồng tâm vàng.
- Thẻ siêu hiếm: viền vàng kim loại `#FFC94A` → `#B8860B` dày 24px có khía; ô hình là biểu tượng lớn tự vẽ (hũ, khiên, cây); nền thẻ phủ lớp holo: dải cầu vồng (hồng `#FF6EC7`, vàng `#FFE66D`, xanh băng `#6EFFF2`, tím `#9B6BFF`) dạng sọc chéo + lấp lánh hạt, chạy theo góc nghiêng thẻ.
- Nhãn độ hiếm: băng chéo góc trên phải, vàng chữ tím đậm `'Bungee'`, kèm 3 ngôi sao vẽ path.
- Chỉ số: 3 thanh ngang trong thẻ, nền tím đậm alpha 0,6, phần đầy gradient vàng → cam `#FF8A3D`, số `'Bungee'` trắng bên phải.
- Tia sáng sau thẻ: 12–16 tia tam giác vàng trắng alpha 0,25, xoay chậm.
- Tiêu đề: `'Baloo 2'` 800, ~96px, trắng viền tím đậm `#2A1458` 8px (`paint-order: stroke fill`), cụm nhấn vàng `#FFE14D`.
- Không mô phỏng khung, biểu tượng hiếm, mặt sau hay font của bộ thẻ có thật.

## Chuyển động

- Luôn có ánh lướt: giấy bạc loé, holo chạy, tia sáng xoay; khung nào cũng có ít nhất 1 vùng sáng đang đổi.
- Mỗi 0,8–1,0s có 1 sự kiện mở pack (xé, thẻ ra, lật, bật hiếm).
- Thẻ chuyển động có quán tính, nghiêng theo hướng bay; không trượt phẳng 2D.
- Camera đứng yên, đẩy 6% chậm từ 3,4 đến 5,5s; rung nhỏ 4px lúc bật hiếm.
- Holo phải đổi theo góc nghiêng thẻ, không phải sọc chạy cố định trên mặt.

## Đừng làm

- Đừng chép khung thẻ, biểu tượng năng lượng, mặt sau hay logo của bộ thẻ sưu tầm có thật.
- Đừng để holo là sọc tĩnh; phải chạy theo góc nghiêng.
- Đừng để holo phủ lên chữ làm khó đọc; chữ và thanh chỉ số luôn rõ.
- Đừng mở pack phẳng 2D: gói và thẻ phải có độ sâu, nghiêng, phản chiếu.
- Đừng để băng nhãn độ hiếm hay thẻ phóng to chạm vào tiêu đề: mép trên thẻ (kể cả băng chéo) luôn thấp hơn đáy tiêu đề ≥ 2% khung.
- Đừng ghi điểm chỉ số như số liệu thật (lãi suất, %); đó là đánh giá.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-holo-card.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/150.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 150](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/150.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
