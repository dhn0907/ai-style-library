> **Tên tiếng Việt:** Vẽ chữ bằng vệt sáng đêm
>
> **Lời tả:** Bóng người mờ trong phòng tối, đèn LED ở tay để lại vệt sáng neon dài rồi viết thành tên giữa không trung.
>
> **Từ khóa:** vệt sáng, phơi sáng, neon, nhảy múa, đêm, năng động, vẽ bằng đèn, thể thao

# Vẽ chữ bằng vệt sáng đêm (`lr-light-painting`)

**Long-Exposure Light Painting** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Bóng người mờ trong phòng tối, đèn LED ở tay để lại vệt sáng neon dài rồi viết thành tên giữa không trung.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Long-exposure light painting filmed at night in a dark studio. A barely visible human figure moves with small LED lights on hands and shoes; every movement leaves a smooth glowing ribbon in cyan, pink and white that hangs in the air and slowly fades. The trails tighten and write a word in one continuous stroke. Black floor with faint reflections, soft coloured bokeh of a city behind. Flowing dance rhythm, camera almost still.
```

Ví dụ chủ đề: Buổi tập cuối cùng trong ngày.

## Hợp với

- Lớp nhảy, phòng tập
- Hiện tên thương hiệu
- Mở đầu âm nhạc

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền gần đen xanh `#0E121C`; phía sau là cửa kính phòng tập/ban công tối `#1A2030` với khung dọc mảnh, ngoài kính là đèn thành phố bokeh lục giác (hồng `#E04A8A`, tím `#8A5AD8`, xanh ngọc `#4AC8C0`, vàng `#E8C86A`) đường kính 1–4% khung, mờ mạnh; một lan can ngang mảnh ở ~40% khung.
- Sàn gỗ tối có phản chiếu mờ của vệt sáng.
- Vũ công: bóng người phẳng xanh tím mờ `#4A5490` alpha 0,55, không chi tiết mặt, mép nhoè (như người bị nhoè trong ảnh phơi sáng).
- Vệt sáng: ống neon dày 1,5–4% khung với 3 lớp: lõi trắng `#FFFFFF` mảnh, thân màu (hồng `#FF3AA0`, xanh ngọc `#3AE8F0`, tím `#A060FF`, vàng trắng `#FFE8A0`), quầng ngoài cùng màu alpha 0,3 rộng gấp 3. Một số vệt có viền cầu vồng ở mép (tách màu đỏ/xanh).
- Vệt cũ mờ dần thành màu xám nâu nhạt, rồi biến mất (như vệt sáng nguội).
- Đầu vệt là quả cầu sáng trắng có bloom.
- Chữ neon: chữ in hoa nét đơn mảnh, cao, hình học (giống ống neon uốn; không có font neon nét đơn có tiếng Việt — Monoton/Tilt Neon không dùng được — nên nét chữ là polyline tự định nghĩa, xem §8; dấu tiếng Việt cũng là nét polyline riêng); chuyển màu xanh ngọc ở trái → hồng tím ở phải; có quầng sáng.
- Chữ kết: tên sans tròn đậm (`'Nunito'` 800) trắng có quầng hồng nhạt; dòng lịch sans mảnh in hoa giãn chữ 0,15em màu xanh ngọc nhạt `#BFF0F0`.

## Chuyển động

- Mọi vệt sáng sinh ra từ đầu sáng gắn vào một điểm trên cơ thể (cổ tay, cổ chân); không có vệt nào tự xuất hiện không có nguồn.
- Độ dày vệt tỉ lệ nghịch tốc độ đầu sáng (chậm → dày, sáng hơn).
- Vệt có "tuổi": 0–0,8s rực, 0,8–2s phai sang xám nâu, sau 2s biến mất (trừ chữ neon).
- Vũ công chuyển động liên tục, mượt, không giật.
- Bokeh nền nhấp nháy nhẹ và trôi rất chậm.
- Camera đứng yên; không chuyển cảnh.

## Đừng làm

- Đừng thắp sáng phòng hay vẽ vũ công rõ chi tiết; vũ công chỉ là bóng mờ.
- Đừng để vệt sáng thiếu quầng bloom hay chỉ là đường kẻ phẳng.
- Đừng để vệt cũ biến mất tức thì; phải phai dần.
- Đừng dùng màu ấm như cam/đỏ làm chủ đạo; giữ hồng-xanh ngọc-tím.
- Đừng thêm chữ ngoài từ neon và 2 dòng kết.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-light-painting.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/103.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 103](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/103.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
