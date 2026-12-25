> **Tên tiếng Việt:** Bể cá số liệu
>
> **Lời tả:** Bảng số liệu nằm trong bể cá, mỗi dòng là một con cá to nhỏ theo con số, bơi ra khỏi ô khi được nhắc tới.
>
> **Từ khóa:** bể cá, số liệu, bảng tính, so sánh, chi tiêu, cá, dưới nước, xếp hạng

# Bể cá số liệu (`lr-fish-tank-data`)

**Fish Tank Data Table** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Bảng số liệu nằm trong bể cá, mỗi dòng là một con cá to nhỏ theo con số, bơi ra khỏi ô khi được nhắc tới.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
An aquarium that is also a spreadsheet. Clear turquoise water with light shafts, bubbles, weeds and pebbles at the bottom; over it a thin white table with a formula bar at the top. Every row has a fish whose size and colour match its number: a tiny grey one for small costs, a huge orange one for the biggest. The fish wriggle out of their cells, swim to rank themselves and the largest gets a small tag. Clean geometric sans-serif, easy to read.
```

Ví dụ chủ đề: Tháng này tiền bơi đi đâu nhiều nhất.

## Hợp với

- So sánh khoản lớn khoản nhỏ
- Báo cáo chi tiêu, doanh số
- Biến bảng khô khan thành vui

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nước: gradient dọc `#BFF0E0` (0%) → `#6CC8B4` (18%) → `#2A8F80` (60%) → `#0F4B47` (100%). Mặt nước ở ~5% có gợn sáng trắng alpha 0,3.
- Tia nắng: 6–8 dải chéo trắng alpha 0,08–0,15 từ trên xuống, rộng 60–140px. Vân nắng (caustics) trắng dạng lưới tổ ong méo alpha 0,15 ở 0–30% chiều cao.
- Đáy: sỏi 900 viên elip màu `#D9C7A3 #B59B72 #8C7658 #E8DCC2 #6F6150` ở 88–100%; rong xanh `#2E9A4A`/`#4CB060` dải cong cao 300–500px ở 2 góc dưới.
- Bong bóng: vòng tròn rỗng viền trắng 2px, r 6–14px, cột bong bóng sát mép phải và từ miệng cá.
- Thanh công thức: thẻ trắng ngà `rgba(240,250,246,.92)` bo 28px; nhãn `fx` nghiêng đậm xanh `#1A7F5A` trên nền `#E3F4EC` bo 8px; công thức mono xám `#6A8A84`.
- Bảng: nền ô trong suốt xanh `rgba(220,250,240,.10)`, đường kẻ trắng alpha 0,35; hàng tiêu đề cột nền `rgba(230,250,244,.75)` chữ mono `#2F5F58`; cột số hàng (2,3,4…) nền `rgba(220,240,235,.35)`.
- Cá (vẽ phẳng có gradient thân, đuôi xoè có gân, mắt tròn đen chấm trắng, bóng mờ dưới bụng): cá vàng cam `#FFB347/#E8641F`, neon `#CFE9FF` sọc `#19D3FF` + `#FF3B4E`, bảy màu `#F2F2E6` đuôi tím `#7B5CFF`, cá đen `#3A3F45` đuôi vàng `#F0C419`.
- Dòng thắng: nền ô vàng nhạt `#FFF6C8` alpha 0,35, viền chọn xanh lá `#1FD17A` 6px với ô vuông kéo ở góc phải-dưới (như bảng tính); nhãn pill vàng `#FFD166` chữ nâu `#5A3300` "★ DÒNG THẮNG" (★ vẽ SVG).
- Chữ: tiêu đề `'Manrope'` 800, 84–90px, `#0D3532`, giãn −2px, từ nhấn `#E8641F`. Tên khoản `'Manrope'` 700 38px `#EAFFF8` (dòng thắng `#FFF6C8` 800). Số, công thức, tiêu đề cột, kết luận: `'JetBrains Mono'` 500–600 26–30px.
- Ô kết luận: nền tối `rgba(10,40,38,.65)` bo 14px, chữ mono `#BFF7DE`.

## Chuyển động

- Nước luôn sống: tia nắng lắc ±2° chu kỳ 5s, vân nắng trôi, bong bóng bay lên 80–160px/s và lắc ngang.
- Cá luôn bơi: đuôi vẫy sin 3–4 Hz biên ±18°, thân nhấp nhô ±4px; cá không bao giờ ra khỏi hàng của mình (trừ cú lao 4,5s vẫn trong hàng).
- Rong đung đưa sin chậm, lệch pha theo chiều cao.
- Camera đứng; chỉ lắc nhẹ 0–1s.
- Chữ giao diện hiện kiểu gõ/điền ô, không bay.

## Đừng làm

- Đừng vẽ bảng nền trắng đục che nước; ô phải trong suốt để thấy nước và tia nắng.
- Đừng để cá cùng cỡ: cỡ phải theo số.
- Đừng để cá bơi lẫn sang hàng khác.
- Đừng dùng logo/giao diện phần mềm bảng tính thật; chỉ gợi kiểu "fx", viền chọn.
- Đừng quên dòng thắng có viền xanh lá + pill vàng.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-fish-tank-data.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/118.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 118](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/118.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
