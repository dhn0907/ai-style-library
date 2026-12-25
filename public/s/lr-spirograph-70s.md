> **Tên tiếng Việt:** Thước vẽ hoa văn thập niên 70
>
> **Lời tả:** Bánh răng nhựa quay trên giấy trong nắng chiều, bút màu vẽ dần bông hoa nhiều cánh, hình ngả nâu như tivi cũ.
>
> **Từ khóa:** thước vẽ, hoa văn, thập niên 70, hoài niệm, nắng chiều, bút màu, đồ chơi, vòng xoay

# Thước vẽ hoa văn thập niên 70 (`lr-spirograph-70s`)

**1970s Spirograph Drawing** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Bánh răng nhựa quay trên giấy trong nắng chiều, bút màu vẽ dần bông hoa nhiều cánh, hình ngả nâu như tivi cũ.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
A warm 1970s television commercial look: rounded picture corners, faded brown-orange film colour, soft grain and gentle flicker. From above, late afternoon window light falls on a checkered tablecloth and a sheet of paper. A toothed plastic wheel rolls inside a ring and a coloured pen draws a looping geometric flower line by line, in pink, green, yellow and blue, until the pattern glows. Rounded bubbly 70s lettering at the end. Slow and hypnotic.
```

Ví dụ chủ đề: Món đồ chơi của tuổi thơ bố mẹ.

## Hợp với

- Đồ chơi, họa cụ, thủ công
- Video hoài niệm tuổi thơ
- Nền cho lời kể nhẹ

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Khăn bàn caro: ô vuông ~9% chiều ngang, xen cam `#E8862A`, kem `#F6D8A0`, ô giao cam nhạt `#F0B060`; phía bóng ngả nâu đỏ `#7A3A2A` / `#4A2A28`.
- Nắng: mảng sáng vàng kem `#FFE8B0` hình khung cửa sổ (lưới chữ thập) đổ chéo, bóng mềm; phần tối chiếm nửa phải dưới.
- Giấy: trắng kem `#F4ECDC` (phần sáng), `#C8B8A8` (phần bóng).
- Vòng thước: nhựa trong mờ viền răng cưa, 3 đinh ghim tròn đỏ `#D8302A`, vàng `#F2C82A`, xanh lá `#3AB050`. Bánh răng cam trong `#F6A030` có lỗ bút.
- Nét hoa: đỏ `#E0303A`, xanh lá `#2EA85A`, vàng cam, tím hồng; ở cảnh cuối nét phát sáng: xanh ngọc `#7FF0C8`, hồng `#F070C0`, vàng `#FFE070` với glow.
- Tay: hoạt hình phẳng da `#F6C090`, tay áo len sọc nâu/kem/cam/xanh.
- Cảnh cuối: giấy chuyển cam `#E87A2A`, nền tối xuống nâu đen `#2A1A1E` alpha 0,6; sao lấp lánh 4 cánh trắng.
- Lớp phim TV 70s: khung bo góc đen (bán kính ~7% chiều ngang), vignette tối 4 góc, hạt nhiễu, màu ấm hơi bạc (giảm xanh), quầng sáng nhẹ (halation) quanh vùng sáng, đôi lúc vạch nhiễu dọc mảnh.
- Chữ: font tròn mập kiểu 70s (`'Baloo 2'` 800), vàng `#FFD62A` có gradient sáng ở trên, viền nâu sẫm `#3A1A10`, bóng đổ khối lệch xuống-phải 2 lớp đỏ `#E8303A` rồi hồng `#F07090` (extrude).

## Chuyển động

- Hạt nhiễu phim và rung sáng (flicker ±3% độ sáng) chạy suốt video, kể cả khung kết.
- Camera nhìn thẳng từ trên, đẩy vào rất chậm; chỉ 1 lần chuyển cảnh bằng hoà tan.
- Nét hoa vẽ theo đúng đường bánh răng lăn (toán học), không vẽ tay tự do.
- Chữ vào từng chữ cái, nảy vui (back-out), chữ nào cũng có bóng khối.

## Đừng làm

- Đừng bỏ lớp phim (hạt, khung bo góc, vignette): đó là chất retro.
- Đừng dùng màu lạnh hay xám: tông phải cam-nâu-kem ấm.
- Đừng vẽ hoa bằng hình tròn chồng: phải là đường bánh răng lăn (hypotrochoid) liên tục.
- Đừng dùng font gầy, chữ phẳng không bóng khối.
- Đừng cho camera xoay hay bay.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-spirograph-70s.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/075.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 075](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/075.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
