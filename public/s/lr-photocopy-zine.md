> **Tên tiếng Việt:** Báo tay photocopy cắt dán
>
> **Lời tả:** Trang báo tự làm trắng đen lem mực, chữ cắt từ báo, chấm tram, băng keo và một màu đỏ cam đập vào mắt.
>
> **Từ khóa:** zine, photocopy, cắt dán, đường phố, nổi loạn, trắng đen đỏ, băng keo, streetwear

# Báo tay photocopy cắt dán (`lr-photocopy-zine`)

**Photocopied Punk Zine** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Trang báo tự làm trắng đen lem mực, chữ cắt từ báo, chấm tram, băng keo và một màu đỏ cam đập vào mắt.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Do-it-yourself punk zine page, photocopied in rough black and white with toner smudges, coarse halftone dots and torn edges, plus one single orange-red ink. Ransom-note headline made of mismatched cut-out letters. Scissors cut along dashed lines, stickers get slapped on, strips of tape hold small boxes with icons. Everything jitters at a low frame rate as if each frame were copied again. Barcode, tiny fake column text, round stamp badge.
```

Ví dụ chủ đề: Đợt áo mới chỉ có 100 chiếc.

## Hợp với

- Thời trang đường phố, đợt hàng mới
- Tuyên bố, quan điểm mạnh
- Sự kiện âm nhạc

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Ba màu: giấy photocopy trắng xám `#E9E6DF`, mực đen `#141414`, đỏ cam `#E8461E`. Không màu nào khác (ô biến thể đỏ và đen dùng đúng bảng này).
- Mọi mảng xám là tram chấm thô (halftone chấm tròn lớn 6–12px), như ảnh photocopy kém: nền sau là ảnh tram mờ của một hình hoa/bóng sáng đen trắng phóng to.
- Mỗi chữ của tiêu đề là một mẩu giấy cắt riêng: font khác nhau, cỡ và độ xoay khác nhau ±8°, mép cắt hơi lởm chởm; chữ số đặt trên mẩu giấy đỏ cam. Luân phiên 5 kiểu: serif đậm (`'Playfair Display'` 900), gothic (`'Grenze Gotisch'` 800), chữ nền trắng viền đen (`'Montserrat'` 900), chữ trắng trên nền đen (`'Bungee'`), slab (`'Alfa Slab One'`).
- Băng keo giấy trong mờ màu ngà `#E8E2CF` alpha 0,7, mép răng cưa, dán chéo 4 góc sticker.
- Nhãn thương hiệu: chữ trắng đậm (`'Montserrat'` 900) trên dải đen bo nhẹ. Chữ viết tay trắng nét bút (`'Patrick Hand'` 400 cỡ to, làm dày bằng viền cùng màu `paint-order: stroke fill`). Chú thích mono kiểu máy chữ (`'Space Mono'`). Ngày giờ: chữ đen viết tay nét bút dạ to (`'Patrick Hand'` làm dày; số giờ có thể dùng `'Anton'` nếu engine cảnh báo số viết tay) trên vệt dạ quang đỏ cam ngang.
- Phụ kiện photocopy: mã vạch, khối chữ báo giả (các vạch xám ngang), giấy kẻ ô, dải sọc chéo đen trắng kiểu băng cảnh báo, ngôi sao 5 cánh vẽ tay (SVG), nét nguệch ngoạc, hình xoắn.
- Hạt: nhiễu photocopy, vết bẩn đen nhỏ, vệt sáng vàng nhạt và loé sáng (light leak) thỉnh thoảng; mép khung có viền giấy trắng (cảm giác trang zine đặt trên bàn).

## Chuyển động

- Mọi thứ vào kiểu "dán": đập từ to xuống, lắc 1 lần, có bóng đổ ngắn — không fade, không trượt mượt.
- Trang luôn rung/trôi nhẹ (1–3px, 6–12fps cảm giác stop-motion); nhiễu photocopy đổi mỗi 2 khung.
- Camera tay: 1–3,5s bám theo kéo (pan + zoom 10–20%), sau đó lùi ra toàn trang và chỉ trôi.
- Cứ 0,25–0,5s có một mẩu mới dán vào cho tới 7s.
- Chuyển động hơi giật (bước 12fps) cho vật dán; camera mượt hơn.

## Đừng làm

- Đừng dùng màu ngoài trắng xám, đen, đỏ cam; không gradient mượt.
- Đừng để tiêu đề một font đồng đều; phải là mẩu cắt báo lệch font, lệch góc.
- Đừng cho vật trượt/fade mượt; phải đập + lắc như vừa dán tay.
- Đừng để trang đứng im tuyệt đối; phải rung/nhiễu photocopy.
- Đừng vẽ sản phẩm kiểu 3D hoặc ảnh thật; phải là sticker nét đen tram chấm.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-photocopy-zine.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/048.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 048](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/048.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
