> **Tên tiếng Việt:** Áp phích dạ quang Chicha
>
> **Lời tả:** Áp phích nền đen dán trên tường gạch, chữ khối dạ quang hồng vàng xanh nảy theo nhịp trống, người nhảy in bóng.
>
> **Từ khóa:** dạ quang, áp phích, tiệc, âm nhạc, Peru, chữ khối, sôi động, đêm, sự kiện

# Áp phích dạ quang Chicha (`lr-chicha-neon`)

**Chicha Neon Poster** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Áp phích nền đen dán trên tường gạch, chữ khối dạ quang hồng vàng xanh nảy theo nhịp trống, người nhảy in bóng.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Peruvian chicha street poster, silkscreened with fluorescent inks on black. Thick blocky hand-cut capitals fill the sheet in bands of hot pink, lemon, orange, lime and cyan that fade into each other, with thin outlines, small stars and two dancing silhouettes over a striped sunset. The posters slap onto a dark brick wall one after another and the letters jump on the drum beat, with quick ink misprint shifts. Loud, cheap and joyful.
```

Ví dụ chủ đề: Tối nay giảm giá đến nửa đêm.

## Hợp với

- Đêm nhạc, sự kiện, khai trương
- Sale chớp nhoáng
- Thông báo cần nổi bật

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Tường: gạch tối `#3A2A2E` mạch đen, phủ nhiều lớp poster cũ bị xé dọc (dải hồng tím `#7A2A50`, xanh lá `#3A6A3A`, vàng xỉn) bạc màu ~40%, có chữ cũ mờ, mép rách răng cưa.
- Poster chính: nền đen `#0E0E0E`; viền gồm 4–5 khung chữ nhật lồng nhau màu neon (hồng `#FF2A9A`, xanh lá `#3AFF5A`, vàng `#FFF02A`, xanh lam `#2AB8FF`); trong viền có hàng chấm vuông nhiều màu (đường chấm).
- Màu dạ quang chicha: hồng `#FF2A9A`, cam `#FF8A1A`, vàng `#FFE61A`, xanh lá `#4AFF4A`, xanh ngọc `#2AE0D0`, xanh lam `#3A8AFF`, tím `#8A4AFF`. Chữ tô gradient dọc nhiều dải màu (cầu vồng theo từng dải ngang, không mượt: dải 3–6 bậc rõ).
- Chữ khối: sans siêu đậm hẹp, hơi méo tay (`'Anton'` 400 — dáng hẹp gần chữ gốc nhất; `'Bungee'` chỉ khi muốn khối vuông), có viền đen + bóng khối lệch phải-dưới 4–6px màu đen/đỏ; 1–2 ngôi sao 5 cánh trang trí ở góc chữ.
- Dải giữa: khối gradient ngang hồng → cam → vàng (dải tầng), mép trên răng cưa bậc thang; silhouette đen đặt trên.
- Chất giấy: poster có nếp gấp dọc (nhiều sọc sáng–tối dọc như giấy nhăn/dán hồ), hạt nhiễu trắng li ti, mép hơi gợn.
- Poster phụ: nền hồng `#FF2A9A` trên, vàng `#FFF02A` dưới, chữ đen viền + chữ gradient xanh lá–ngọc.

## Chuyển động

- Mọi thứ khớp phách nhạc (đề xuất 120 BPM, 0,5s/phách): chữ nảy, sét nhấp nháy, silhouette đổi tư thế trên phách.
- Đổi nội dung luôn bằng glitch lát ngang (6–10 lát lệch ±20px, tách kênh màu), không fade.
- Không khung nào đứng yên: luôn có ít nhất 1 khối chữ đang nảy.
- Camera trôi nhẹ (dịch ≤ 8%, xoay ≤ 2°), không cắt cảnh.
- Phần tử vào: nhanh (≤ 300ms) có nảy (overshoot 5–8%).

## Đừng làm

- Đừng dùng màu pastel hay nền sáng cho poster chính: nền đen + neon.
- Đừng tô chữ bằng gradient mượt: phải là dải màu bậc rõ.
- Đừng đổi chữ bằng fade chậm: dùng glitch.
- Đừng để chữ đứng yên ngoài nhịp; mọi nảy phải rơi đúng phách.
- Đừng để tường sạch: phải có poster cũ bị xé.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-chicha-neon.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/090.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 090](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/090.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
