> **Tên tiếng Việt:** Kính vạn hoa xoay đối xứng
>
> **Lời tả:** Vòng tròn tím hồng chia nhiều múi soi gương, tim và tam giác xoay lồng vào nhau thành hoa văn mới không ngừng.
>
> **Từ khóa:** kính vạn hoa, đối xứng, xoay, hoa văn, tím hồng, thôi miên, kỷ niệm, trái tim

# Kính vạn hoa xoay đối xứng (`lr-kaleidoscope`)

**Kaleidoscope Pattern** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Vòng tròn tím hồng chia nhiều múi soi gương, tim và tam giác xoay lồng vào nhau thành hoa văn mới không ngừng.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
A kaleidoscope seen from the front: one big circle divided into mirrored wedges, filled with small hearts, triangles, beads and gems in violet, magenta, cyan and gold. The pieces slide and rotate so the pattern keeps folding into a new star or flower, always perfectly symmetrical around the centre. Plain pale pink background so the circle stands out. A rounded pill with a counting number sits below, small tags pop around it. Loops seamlessly.
```

Ví dụ chủ đề: Cảm ơn 100 nghìn người theo dõi.

## Hợp với

- Ăn mừng cột mốc người theo dõi
- Nền cho con số lớn
- Đoạn nghỉ mê mắt

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền hồng phấn `#FFE6EE`; tim nhỏ trôi rải rác: hồng `#FF2E74`, tím `#B44CFF`, hồng nhạt `#FF9AB8`, đào `#FFC2D6`, kích thước 20–60px, nghiêng ngẫu nhiên.
- Ô kính: hình tròn đường kính ~80% bề ngang, nền gradient toả tròn hồng đỏ `#FF5C93` ở tâm → tím `#5A1A7A` → tím than `#2A0B45` ở mép; viền ngoài là vành hồng `#FFC2D6` dày ~40px có viền trắng mảnh và bóng hồng mềm.
- Hoa văn 12 múi gương: tim hồng to ở tâm có tim nhỏ hồng nhạt; vòng 1: cánh vàng `#FFD166`/`#FFF3C4`; vòng 2: tim hồng `#FF7AA6` + chuỗi chấm trắng; vòng 3: tim trắng `#FFFFFF` đôi; vòng 4: tim tím `#B44CFF`; mép: tam giác xanh lam `#7EE0FF` pha xám tím với chấm trắng. Đường tia trắng mảnh 10% chia múi, 2 vòng tròn vàng mảnh.
- Viên thuốc (pill): trắng, bo tròn hoàn toàn, bóng hồng `rgba(200,40,100,.25)`, viền trong đáy `#FFD2E0`; trong có tim hồng + con_so `'Montserrat'` 800 64px nâu tím `#3A0D2A`.
- Pop: nhãn trắng bo 30px, chữ `'Montserrat'` 800 40px hồng `#FF2E74`, nghiêng ±7°.
- Tiêu đề `'Montserrat'` 800 100px nâu tím `#3A0D2A` letter-spacing −3px, cụm nhấn hồng `#FF2E74` 900. Chip `'Manrope'` 700 30px hồng tím `#B0567A` letter-spacing 4px.

## Chuyển động

- Nhịp vui, nảy (back-out) cho mọi thứ bật vào; mỗi 0,4–0,8s một sự kiện.
- Hoa văn kính vạn hoa luôn xoay (không bao giờ dừng), các lớp xoay ngược chiều nhau nhẹ.
- Tim nhỏ ngoài ô kính luôn trôi lên chậm và lắc ±8°.
- Camera đứng yên; không cắt cảnh.
- Số đếm bằng ease-out, dừng đúng số đích, có dấu chấm ngăn nghìn suốt khi đếm.

## Đừng làm

- Đừng làm nền tối toàn khung; ngoài ô kính luôn là hồng phấn sáng.
- Đừng để hoa văn mất đối xứng 12 múi hoặc đứng yên.
- Đừng dùng hình chụp hay icon thương hiệu mạng xã hội thật.
- Đừng vẽ lại texture múi bằng canvas mỗi khung (chậm khi render).
- Đừng hiện con số bằng mờ dần; phải đếm lên.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-kaleidoscope.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/111.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 111](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/111.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
