> **Tên tiếng Việt:** Phim câm kinh dị bóng đổ
>
> **Lời tả:** Cầu thang méo mó trắng đen, cửa sổ xiên, cái bóng đen cao lớn tách khỏi tường bám theo cô gái cầm đèn.
>
> **Từ khóa:** kinh dị, phim câm, bóng đen, cầu thang, trắng đen, rùng rợn, ma, căng thẳng

# Phim câm kinh dị bóng đổ (`lr-silent-horror`)

**Expressionist Silent Horror** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Cầu thang méo mó trắng đen, cửa sổ xiên, cái bóng đen cao lớn tách khỏi tường bám theo cô gái cầm đèn.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Silent horror film look inspired by 1920s expressionist stage sets, in cold black and grey. A crooked staircase with striped steps, leaning windows, painted hard shadows, no straight verticals. A small figure with a lantern climbs, and a tall hooded shadow slowly peels off the wall and follows. Film flicker, grain, vignette. Text appears only as short ornate intertitle cards. Slow creeping movement, then one sudden dark cut.
```

Ví dụ chủ đề: Tiếng bước chân sau lưng lúc nửa đêm.

## Hợp với

- Truyện ma, chuyện rùng rợn
- Mở đầu giữ người xem
- Cảnh báo chiêu lừa theo kiểu bí ẩn

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Bảng màu gần đơn sắc lạnh: tường xanh xám sáng `#8FA3C4`, mảng sáng nhất `#B8C8E0`, bóng trung `#4A5878`, đen ngả xanh `#0B0E14` (bóng đổ, viền khung), đen thuần `#050505` (nền thẻ chữ).
- Một điểm ấm duy nhất: ngọn nến `#FFE7B0` với quầng cam `#F2A54A` bán kính ~4% khung. Chữ thẻ kết màu vàng giấy cũ `#D9C39A`.
- Hình học méo kiểu Caligari: tường là đa giác nghiêng, các tia sáng xuyên chéo, cửa sổ và cửa ra vào hình vòm nhọn, lệch khỏi phương đứng 3–6°. Mọi mảng màu phẳng, cạnh sắc, không gradient mềm trừ quầng nến.
- Hạt phim dày khắp khung (nhiễu đơn sắc biên độ ~12%), vài vết nứt mảnh đen trên tường, vệt xước dọc 1px chạy ngẫu nhiên, đốm bụi trắng 2–4px loé 1 khung.
- Bậc cầu thang: sọc ngang xen kẽ sáng `#9DB0CC`/tối `#1A2130`, mỗi bậc cao ~2,2% khung ở dưới, nhỏ dần lên trên; có vệt bóng xiên đổ ngang bậc.
- Thẻ chữ phụ đề: hộp chữ nhật nền `#0B0E14` đục 85%, viền đôi mảnh `#8FA3C4` cách nhau 6px, 4 góc có hoạ tiết móc nhọn Art Deco; chữ serif in hoa xám xanh nhạt `#C9D4E6`.
- Thẻ chữ toàn màn: nền đen, khung đôi vàng `#B89B6A` bo cắt góc, trên/dưới có biểu tượng mắt + tia sáng hình quạt, hai đường zigzag mảnh ngang ở 22% và 78%.
- Font: serif in hoa `'Playfair Display'` 900 cho chữ to, 700 cho phụ đề và tên kênh, giãn chữ 0,08em. Thẻ toàn màn xếp 4 dòng in hoa có dấu chồng (Ỗ, Ế): `line-height ≥ 1,12` để dấu không chạm dòng trên.

## Chuyển động

- Toàn video có "rung máy chiếu": cả khung dịch ngẫu nhiên 2–6px mỗi khung, độ sáng nhấp nháy ±6%.
- Hạt phim và vệt xước đổi mỗi khung, không bao giờ đứng im kể cả trên thẻ chữ đen.
- Nhân vật và bóng chuyển động theo kiểu cắt pose (stop-motion 8–12 fps), không ease mượt.
- Nến: quầng sáng đập ±15% bán kính, chu kỳ không đều 0,2–0,4s.
- Camera đứng yên (ngoài rung máy chiếu). Chuyển cảnh chỉ dùng cắt cứng và một lần tối sầm; không trượt, không zoom.
- Mỗi 1–1,5s có một thay đổi kể chuyện (thẻ chữ mới hoặc pose bóng mới).

## Đừng làm

- Đừng thêm màu ấm ngoài ngọn nến và chữ vàng thẻ kết.
- Đừng cho nhân vật/bóng chuyển động mượt 30fps; phải giật kiểu cắt pose.
- Đừng dùng chuyển cảnh trượt/zoom/fade dài; chỉ cắt cứng.
- Đừng vẽ tường thẳng góc, cửa vuông: mọi thứ phải nghiêng méo.
- Đừng dùng font sans hoặc chữ thường; thẻ chữ luôn serif in hoa.
- Đừng để khung sạch: thiếu hạt phim là mất chất phim câm.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-silent-horror.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/029.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 029](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/029.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
