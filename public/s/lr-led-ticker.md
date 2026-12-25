> **Tên tiếng Việt:** Bảng điện chữ chạy LED
>
> **Lời tả:** Bảng điện tử đen như sàn chứng khoán, chữ hổ phách ghép từ chấm đèn chạy ngang, ô nào khớp thì sáng xanh.
>
> **Từ khóa:** bảng điện, LED, chữ chạy, chứng khoán, chấm sáng, tài chính, sân bay, số liệu

# Bảng điện chữ chạy LED (`lr-led-ticker`)

**LED Ticker Board** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Bảng điện tử đen như sàn chứng khoán, chữ hổ phách ghép từ chấm đèn chạy ngang, ô nào khớp thì sáng xanh.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
An electronic trading board filling the frame. Everything is drawn with small round LED dots on black panels with thin metal gaps: amber headline text, two rows of words scrolling in opposite directions, and a small price table in green, red and violet. When the two rows line up, a green frame lights up around the matching words. Slight glow around lit dots, unlit dots still faintly visible, real clock in the corner. Mechanical, steady, no curves.
```

Ví dụ chủ đề: Giá vàng hôm nay nói gì.

## Hợp với

- Tin tài chính, giá cả
- Câu nói hay hiện từng chữ
- Thông báo giờ, lịch

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền đen ấm `#0B0A09`. Mỗi bảng là khung `#16130F` viền `#2C261D` 4px, rộng 96% (lề 2,2%).
- Lưới LED tắt: chấm tròn `rgba(255,190,120,.055)` phủ đều trong mỗi khung, bước 7–10px.
- Chữ LED: lấy hình chữ font `'Be Vietnam Pro'` 800, lấy mẫu theo lưới bước 4–9px, mỗi điểm có mực thì vẽ 1 chấm tròn bán kính 0,42·bước; có quầng sáng cùng màu.
- Màu LED: hổ phách `#FFB21A` (mặc định), trắng ấm `#FFF1D6` (tiêu đề dòng 2, mã), xanh lá `#3DFF7A` (vần, tăng), đỏ `#FF3B2F` (giảm), tím `#D66BFF` (trần/nổi bật), xanh lơ `#5AD8FF` (nhịp).
- Cột khớp vần: khung chữ nhật viền xanh lá 4px có quầng, nền `rgba(61,255,122,.10)`, rộng ~19% khung, phủ cả 2 dải; dưới chân có nhãn đặc xanh lá chữ đen-xanh `#062B12` "KHỚP VẦN" + tam giác vẽ bằng path.
- Dải chạy: chữ mờ dần ở 2 mép trái/phải (140px).
- Bảng mã: header hổ phách nhỏ (MÃ, GIÁ, +/−, %), hàng xen kẽ nền `rgba(255,255,255,.025)`, hàng vần có khung tím phát sáng.
- Kính phủ: gradient chéo trắng alpha 0,03–0,05 như mặt kính bảng điện.
- Chữ thường: câu chốt `'Be Vietnam Pro'` 600, 38px, `rgba(255,241,214,.85)`; nhãn phụ `'JetBrains Mono'` 700, 26px hổ phách alpha 0,7. Đồng hồ góc phải là LED xanh lá.

## Chuyển động

- Mọi chữ trên bảng là LED: hiện bằng bật từng cột chấm, đổi chữ bằng quét, không fade mềm, không trượt mượt nửa chấm (vị trí dải chạy làm tròn theo bước lưới).
- Luôn có ít nhất 1 thứ chạy: băng dưới, đồng hồ, dải thơ.
- Khoảnh khắc chữ ký là lần duy nhất mọi dải đứng yên cùng lúc; vị trí dừng tính ngược từ chữ vần để nó vào giữa cột.
- Màu mang nghĩa: xanh = tốt/vần khớp, đỏ = xấu/giảm, tím = nổi bật. Không dùng màu tuỳ hứng.
- Camera đứng yên.

## Đừng làm

- Đừng viết chữ bằng font thường lên bảng; chữ trên bảng phải là chấm LED.
- Đừng dùng nền xanh/xám hay gradient màu; bảng đen, LED tự phát sáng.
- Đừng để dải thơ dừng lệch khỏi cột vần.
- Đừng ghi giá cổ phiếu thật, mã thật hay lời khuyên đầu tư.
- Đừng gọi `getImageData` mỗi khung (render quá giờ).

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-led-ticker.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/128.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 128](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/128.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
