> **Tên tiếng Việt:** Sân khấu nhung đỏ đèn rọi
>
> **Lời tả:** Rèm nhung đỏ viền vàng mở ra giữa hai giá nến, món đồ hiện lên trong vòng sáng tròn như nhân vật chính.
>
> **Từ khóa:** sân khấu, rèm nhung, đèn rọi, sang trọng, ra mắt, đỏ vàng, bất ngờ, nhà hát

# Sân khấu nhung đỏ đèn rọi (`lr-velvet-stage`)

**Red Velvet Stage Reveal** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Rèm nhung đỏ viền vàng mở ra giữa hai giá nến, món đồ hiện lên trong vòng sáng tròn như nhân vật chính.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
An opera-house stage seen straight on, perfectly symmetrical. Heavy crimson velvet curtains with gold fringe inside an ornate gilded frame, tall candelabras with real flames on both sides, dark polished floor. The curtains part, a round spotlight snaps on and one object rises into it, slowly turning, with floating golden dust and a hint of smoke. Deep red, gold and black only. Elegant serif title and date fade in on the stage floor.
```

Ví dụ chủ đề: Món đặc biệt của tối thứ Bảy.

## Hợp với

- Hé lộ sản phẩm, giải thưởng
- Mời sự kiện, khai trương
- Mở đầu trang trọng

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền sân khấu: đen đỏ `#120406`; sàn gỗ bóng tối `#2A0E0A` phản chiếu nến và cột vàng.
- Rèm nhung: đỏ `#B0101A` → bóng nếp `#4A0408` → sáng nếp `#FF3A3A`; nếp dọc dày đặc ~22 nếp/chiều ngang khung; sau khi vén, rèm gom về 2 bên bằng dây vàng có tua. Có 2 lớp rèm: lớp trước vén ra, lớp phông đỏ phía sau vẫn đứng nguyên (vòng đèn rọi chiếu lên phông này) — nền ô sân khấu không bao giờ thành đen.
- Diềm trên: dải rèm lượn sóng (3 vòng cung) viền tua vàng, 2 tua lớn rủ.
- Vàng kim loại: `#F5D27A` (sáng) → `#C8962E` (giữa) → `#6E4A12` (tối); cột hai bên, xà trên có hoa văn, huy hiệu mặt trời với đá đỏ `#C0102A` ở chính giữa đỉnh.
- Dải đèn bóng tròn nhỏ dọc mép khung và mép sàn (chấm vàng sáng cách đều ~4% chiều ngang).
- Chân nến 5 ngọn mạ vàng 2 bên, lửa vàng cam `#FFD27A` có quầng sáng.
- Đèn rọi: chùm hình nón từ diềm xuống, vòng sáng tròn trên rèm, viền đỏ cam `#FF5A3A` sáng, lòng hồng cam `#FF8A6A`.
- Mặt nạ: vàng kim loại có hoa văn xoắn, đá đỏ và xanh ngọc, 3 lông vũ (trắng 2 bên, xanh ngọc giữa, đỉnh đỏ).
- Lấp lánh: ngôi sao 4 cánh trắng nhấp nháy rải rác; cánh hoa đỏ rơi.
- Chữ: dòng địa điểm sans in hoa giãn chữ 0,3em màu vàng nhạt `#E8C98A` cỡ nhỏ; tên sự kiện serif đậm cổ điển (`'Playfair Display'` 700) màu kem `#F8E8C8`; thời gian serif nhỏ hơn kẹp giữa "—".

## Chuyển động

- Khung sân khấu đứng im tuyệt đối; camera không di chuyển, không cắt cảnh.
- Thứ luôn động: ngọn nến lung linh (scale y ±6% nhiễu), sao lấp lánh (mỗi sao sống 400ms), cánh hoa rơi chéo xoay.
- Chuyển động lớn chỉ 3 cú: vén rèm, mặt nạ hiện, mặt nạ bay lên. Tất cả ease-in-out mềm, không nảy.
- Chữ vào chậm, trang trọng (≥ 400ms), không pop.

## Đừng làm

- Đừng dùng vàng phẳng một màu: phải có gradient kim loại sáng-tối.
- Đừng thêm màu ngoài đỏ-đen-vàng-kem (trừ chút xanh ngọc trên vật biểu tượng).
- Đừng dùng font sans cho tên sự kiện hay cho chữ pop nảy.
- Đừng để rèm phẳng không nếp hoặc không có bóng tối giữa nếp.
- Đừng di chuyển camera hay cắt cảnh.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-velvet-stage.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/071.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 071](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/071.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
