> **Tên tiếng Việt:** Chữ in từ khuôn bánh gỗ
>
> **Lời tả:** Khuôn gỗ úp xuống rồi nhấc lên, chiếc bánh vàng ruộm hiện ra với chữ và hoa văn nổi rõ từng nét.
>
> **Từ khóa:** khuôn bánh, trung thu, gỗ, chữ nổi, bánh nướng, quà tặng, mùa lễ, truyền thống

# Chữ in từ khuôn bánh gỗ (`lr-mooncake-mold`)

**Wooden Mold Pressed Letters** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Khuôn gỗ úp xuống rồi nhấc lên, chiếc bánh vàng ruộm hiện ra với chữ và hoa văn nổi rõ từng nét.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Warm dark wooden table top in low golden light. A carved hardwood mould presses down on a ball of dough, taps, lifts, and leaves a round golden cake with scalloped edges. The message is the relief itself: bold raised letters and small patterns, with oven-browned high points and soft shadows in the grooves. Fine flour dust in the air. Each new word is another cake from the same mould. Elegant serif headline above in cream and amber.
```

Ví dụ chủ đề: Lời chúc Trung thu nằm trên mặt bánh.

## Hợp với

- Mùa Trung thu, Tết, quà biếu
- Lời chúc ngắn
- Đồ ăn truyền thống

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền: mặt bàn gỗ tối `#3B2416`, ván ngang rộng ~250px có rãnh tối, vân gỗ mảnh; phía trên tối dần thành `#1A0F08` (đèn chiếu từ trên xuống, vùng tiêu đề tối nhất).
- Khuôn gỗ: khối chữ nhật bo góc 80px (~82% ngang), gỗ `#A8703C` có vân dọc `#7A4A22`, cạnh dày lộ `#5A3214`, tay cầm tròn chìa sang phải. Lòng khuôn: hình hoa 12 múi trũng `#8C5426`, vòng hạt elip khắc chìm quanh mép, chữ khắc chìm NGƯỢC GƯƠNG (đọc ngược) với gờ tối trên-trái, sáng dưới-phải.
- Bánh nướng: hình hoa 12 múi, dày ~110px; mặt trên gradient tròn `#FFD58E → #EAB060 → #C97A2E`, cạnh bánh `#6B300C → #B4672A → #8A4518` (nướng sậm dần xuống đáy); viền hạt elip nổi quanh mép, vòng chấm nhỏ, chữ nổi ở giữa với bóng tối `#4A1E05` lệch (7, 9) mờ 4px và gờ sáng `#FFE2A8` lệch (−4, −5). Mặt có lấm tấm bóng dầu sáng.
- Bột áo: hạt trắng ngà `#F5EBDC` r 1–3px, alpha 0,5–0,9, rơi và đọng trên bàn quanh bánh.
- Ánh sáng: 1 đèn ấm từ trên-trái; bóng đổ dày dưới khuôn và bánh `rgba(0,0,0,.7)`.
- Chữ: tiêu đề `'Playfair Display'` 900, 108–115px, kem `#FBE9C6`, bóng mờ đen; cụm nghiêng `'Playfair Display'` italic 700 vàng `#F0B04A`. Nhãn `'Be Vietnam Pro'` 600 26px vàng cam `#E7A94F` giãn 7px. Chữ trên bánh/khuôn `'Playfair Display'` 900 ~170px (2 dòng) hoặc ~230px (1 dòng). Số nếu có: `lining-nums`.

## Chuyển động

- Nặng và chắc: khuôn rơi ease-in nhanh, chạm thì rung khung, không nảy.
- Bột áo luôn có trong không khí sau lần chạm đầu: hạt trôi chậm và rơi.
- Camera Three.js chuyển từ nhìn thẳng xuống (0–2s) sang 3/4 (từ 3,6s), luôn trôi nhẹ.
- Chữ giao diện trượt lên + sáng dần, không bay xoay.

## Đừng làm

- Đừng để chữ trên khuôn đọc xuôi; khuôn khắc ngược gương, bánh mới đọc xuôi.
- Đừng để chữ trên bánh dài hơn 5 ký tự/dòng (tràn khỏi lòng hoa).
- Đừng dùng nền sáng hay bánh màu phẳng không có gradient nướng.
- Đừng cho khuôn nảy như cao su; phải nặng.
- Đừng dùng tên/logo tiệm bánh thật trên mặt bánh.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-mooncake-mold.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/123.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 123](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/123.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
