> **Tên tiếng Việt:** Rút chốt cứu kho vàng
>
> **Lời tả:** Ống kính đứng chứa vàng và dung nham ngăn bởi các chốt, rút sai chốt là hỏng hết và tua lại, rút đúng thì vàng đổ đầy hũ.
>
> **Từ khóa:** rút chốt, giải đố, game, vàng, dung nham, thứ tự, quảng cáo game, chọn đúng sai

# Rút chốt cứu kho vàng (`lr-pull-pin`)

**Pull-the-Pin Puzzle** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Ống kính đứng chứa vàng và dung nham ngăn bởi các chốt, rút sai chốt là hỏng hết và tua lại, rút đúng thì vàng đổ đầy hũ.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Mobile puzzle ad look on a dark navy background. A tall glass tube with thick pale walls is divided by sliding golden pins with round handles, each labelled. Hundreds of tiny glossy balls, gold on top, glowing red lava or blue water between, press against the pins. A wrong pin is pulled, everything spills and burns, the scene rewinds quickly; then the right order lets gold pour into the jar below, which fills up and shines. Real falling-ball physics, bold headline.
```

Ví dụ chủ đề: Trả nợ trước hay để dành trước.

## Hợp với

- Việc nào làm trước, việc nào sau
- Sai lầm thường gặp
- Câu đố giữ người xem

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền: xanh lam đêm `#14244A` phẳng có chấm lưới nhạt `#1E3366` cách 40px (vẽ 1 lần), viền khung tối `#0B1530`.
- Buồng ống: thành ống dày 26px, màu kính xanh xám `#9FB7D6`, viền trong trắng alpha 0,5 (ánh kính), mặt trong tối `#0F1B38`. Hình dạng: 1 ống dọc chia 3 ngăn xếp chéo, có 1 khúc gấp chữ L, cổ phễu dẫn xuống hũ đáy. Góc bo 30px.
- Chốt: thanh trụ vàng `#FFC531` → `#E39A0B` (gradient trụ dọc), dài ~45% khung, đầu tròn có vòng kéo; nhãn chốt trong viên trắng `#FFFFFF` chữ xanh đậm `#14244A` `'Baloo 2'` 800, 46–52px (không nhỏ hơn).
- Hạt vàng: hình tròn 14–18px, vàng `#FFD23F` có chấm sáng `#FFF6C2`, viền cam `#C97A00`.
- Dung nham: hạt tròn 18px đỏ cam `#FF4A1C` → `#FF9A2E`, kèm quầng đỏ (vẽ quầng chồng nét, không `shadowBlur`).
- Nước: hạt tròn 18px xanh `#36B6FF` alpha 0,9, chấm sáng trắng.
- Đá đông (nước gặp dung nham): khối xám `#5A5F6E` viền `#3A3E4A`, có hơi nước trắng bốc lên.
- Hũ "TIẾT KIỆM": thủy tinh trong, nắp vàng, chữ khắc `'Bungee'` trắng; mực vàng dâng trong hũ.
- Bàn tay icon: găng trắng viền đen 5px, ngón trỏ chỉ (vẽ SVG path), có vệt chuyển động khi kéo.
- Tiêu đề: `'Baloo 2'` 800, ~100px, trắng viền đen 8px (`paint-order: stroke fill`), cụm nhấn vàng `#FFD23F`.
- Nhãn sai: viên đỏ `#FF3B3B` chữ trắng `'Bungee'`; nhãn đúng: viên xanh lá `#2FD07A` chữ trắng `'Bungee'`.
- Hiệu ứng tua ngược: sọc nhiễu ngang trắng/xanh, lệch màu đỏ-xanh 6px, chữ "◀◀" vẽ bằng path ở góc trên trái.

## Chuyển động

- Hạt (vàng, dung nham, nước) luôn có chuyển động: lắc nhẹ trong ngăn, rơi khi mở chốt, lấp lánh khi lắng.
- Mỗi 0,6–0,9s có 1 sự kiện: kéo chốt, đổ, đổi màu, nhãn.
- Chốt trượt thẳng, cứng, có khựng nhẹ ở cuối (overshoot 4px).
- Camera đứng yên; chỉ rung khi đổ sai và zoom 4% lúc vàng đầy hũ.
- Tua ngược phải nhìn ra là "đang chạy ngược" (hạt bay lên, nhiễu sọc), không cắt cảnh.

## Đừng làm

- Đừng mô phỏng vật lý cộng dồn qua khung; hạt phải tính từ t (tua ngược mới đúng).
- Đừng bỏ cú rút sai: thiếu nó không còn hồi hộp kiểu quảng cáo giải đố.
- Đừng dùng nhân vật, đồ hoạ hay màn chơi của một game có thật.
- Đừng để buồng ống rối: tối đa 3 chốt, 3 ngăn chất lỏng.
- Đừng để nhãn chốt chạm thành ống hay bị hạt che mất chữ; đừng để nhãn chốt dưới 46px.
- Đừng để buồng ống nhỏ giữa khoảng trống lớn: buồng + hũ phải phủ 22–80% chiều cao, không để dải trống > 8% phía dưới.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-pull-pin.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/148.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 148](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/148.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
