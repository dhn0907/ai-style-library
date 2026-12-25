> **Tên tiếng Việt:** Tin nhắn khắc trên đất sét
>
> **Lời tả:** Đoạn chat được khắc lên tấm đất nung như chữ cổ, cây que ấn từng dòng, bong bóng tin nhắn lõm xuống đất.
>
> **Từ khóa:** đất sét, khắc chữ, cổ đại, tin nhắn, đất nung, hài hước, lịch sử, giao tiếp

# Tin nhắn khắc trên đất sét (`lr-clay-tablet`)

**Clay Tablet Messages** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Đoạn chat được khắc lên tấm đất nung như chữ cổ, cây que ấn từng dòng, bong bóng tin nhắn lõm xuống đất.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
A modern chat screen carved into an ancient clay tablet. One slab of terracotta fills the frame, warm orange-brown, with chipped rounded edges and fine cracks, lit from the side so every groove has a shadow. Message bubbles are pressed-in rounded boxes, letters are engraved one by one by a wooden stylus that leaves small crumbs. The input bar and ruler marks are carved too. Single material, single colour; humour comes from the contrast.
```

Ví dụ chủ đề: Nếu người xưa cũng nhắn tin đòi nợ.

## Hợp với

- Chuyện xưa kể kiểu nay
- Mẹo ứng xử, nhắn tin khéo
- Video lịch sử vui

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền ngoài: gradient tròn nâu tối `#4A362A` (giữa) → `#16100C` (rìa).
- Tấm đất sét: hộp bo góc 60px, phủ x 5,5–94,5%, y 10,5–94%, dày ~34px (cạnh dưới lộ màu `#6E3219`), bóng đổ dày dưới. Mặt: gradient `#D08055 → #C4704A → #B5613D`, loang mảng sáng tối lớn, lấm tấm hạt sạn `#E19A6C → #A3532F`, vài vết nứt mảnh nâu tối, 1–2 dấu vân tay mờ.
- Viền trang trí: hàng ký hiệu nêm (tam giác + vạch) chìm chạy dọc mép trên và dưới.
- Bong bóng: lõm sâu 6–10px (gờ tối `rgba(60,20,5,.55)` cạnh trên-trái, gờ sáng `rgba(255,214,176,.55)` cạnh dưới-phải), màu lòng `#B9653D` (trái) và `#C06B40` (phải); bo 44px, góc "đuôi" bo 10px. Bong bóng câu chốt có viền vụn đất nổi quanh mép.
- Chữ khắc chìm: màu `#8A3F1F` (trên tấm) và `#7A3417` (trong bong bóng), bóng 2 lớp: `-2px -2px` tối và `2px 2px` sáng (kiểu khắc).
- Bút sậy: thân tre vàng nhạt gradient `#F1DCA6 → #D5B06A → #8F6A32`, 2–3 đốt nâu, đầu vát `#6B4A22`, nằm chéo từ góc dưới-phải.
- Ánh sáng: 1 nguồn từ trên-trái, ấm.
- Chữ: tiêu đề và tin `'Be Vietnam Pro'` 800/700 (tiêu đề 90–96px, tin 44–50px — không nhỏ hơn 44px; bong bóng rộng 57–70% khung). Dòng "Đã xem" `'Be Vietnam Pro'` 800 44–48px, cùng kiểu khắc, phải đọc rõ như một tin nhắn. Nhãn, giờ, meta `'Space Mono'` 600–700 24–26px giãn 2–5px.
- Tương phản chữ khắc: lòng chữ tối hơn mặt đất rõ rệt (`#7A3417` trên `#C4704A`), không để chữ gần trùng màu nền.

## Chuyển động

- Mọi thứ xuất hiện bằng ấn lún hoặc khắc, không fade, không bay.
- Mỗi lần ấn/khắc có vụn đất (5–30 hạt) và rung tấm rất nhẹ.
- Camera Three.js luôn trôi: xoay quanh trục Y ±2° chu kỳ 6s; ánh sáng hơi lắc như đèn bàn.
- Nhịp: 1 bong bóng mới mỗi ~0,8s.

## Đừng làm

- Đừng dùng màu giao diện chat hiện đại (xanh dương, xám phẳng); mọi thứ cùng tông đất.
- Đừng để chữ nổi phẳng không có bóng khắc.
- Đừng dùng glyph ✓ của font; vẽ bằng nét nêm.
- Đừng để quá 4 bong bóng trên một tấm.
- Đừng thêm biểu tượng ứng dụng nhắn tin thật.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-clay-tablet.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/119.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 119](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/119.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
