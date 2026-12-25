> **Tên tiếng Việt:** Đèn quay hoạt hình bằng tre
>
> **Lời tả:** Chiếc trống tre có khe hở quay tròn, nhìn qua khe thấy hình bên trong chuyển động, dưới là dải phim chạy.
>
> **Từ khóa:** đồ chơi xưa, tre, quay tròn, hoạt hình đầu tiên, dải phim, thủ công, quy trình, lịch sử

# Đèn quay hoạt hình bằng tre (`lr-zoetrope-bamboo`)

**Bamboo Zoetrope** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Chiếc trống tre có khe hở quay tròn, nhìn qua khe thấy hình bên trong chuyển động, dưới là dải phim chạy.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
A hand-made bamboo zoetrope on a clean cream background: a round drum of thin bamboo slats with slots, wooden rims, turning at a steady speed. Through the slots a sequence of small dark figures appears to move. A thin scanning band of green light travels around the drum and marks one slot at a time; below, a matching strip of film frames advances and highlights the same frame. Soft studio shadow, warm wood texture, tidy educational layout.
```

Ví dụ chủ đề: Hoạt hình ra đời thế nào.

## Hợp với

- Giải thích quy trình lặp lại
- Lịch sử hình ảnh động
- Nghề thủ công

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền giấy kem `#E9E5D6`, hạt mịn; bóng đổ elip mờ xám nâu dưới trụ.
- Trụ zoetrope: vành trên + đáy gỗ cong `#B98A4A` viền `#6B4A22`, lòng trụ tối `#3A2A16`; ~40 nan tre dọc vàng `#D9B46A`/`#C9A055` có mắt tre (vạch ngang nâu `#8A6A34` ở 2 độ cao), khe giữa nan tối. Trục gỗ nâu `#5A3D22` dưới đáy.
- Hình chạy bên trong: tư thế con vật vẽ phẳng mực đen `#1C1A16`, 1 mảng đỏ `#C8341F` (yên/đốm), nhìn qua khe bị cắt sọc.
- Tia quét: dải ngang xanh neon `#3DF08A` dày 4px, quầng xanh rộng 50px hai bên, 2 ngoặc vuông góc xanh đậm `#0C3D22` ở mép trái/phải; phần trụ dưới tia đã quét có khe thành vạch mã (nan đen trắng sắc).
- Chip: nền xanh `#3DF08A`, chữ xanh đậm `#0C3D22` `'Space Mono'` 700 26px, bo 6px, quầng xanh.
- Hình nhảy ra: con vật to hơn 1,5 lần, mực đen + mảng đỏ, 2 bóng mờ xám kem phía sau (vệt chuyển động), vài chấm mực đỏ văng.
- Dải phim: băng đen `#111` có lỗ răng trắng 2 mép, 12 ô kem `#F3ECD8` chứa 12 tư thế nhỏ; ô được chọn nền xanh `#3DF08A` viền xanh đậm.
- Chữ: tiêu đề `'Lora'` 700 118px đen `#1C1A16`, cụm nhấn đỏ `#C8341F`. Số và nhãn `'Space Mono'` 700 26–30px xám `#7D7766`, letter-spacing 4–12px.

## Chuyển động

- Trụ quay liên tục theo `angle = f(t)` (hàm thuần của t, tích phân tốc độ đã biết dạng đóng), không bao giờ đứng trừ 5,8–6,3s.
- Ảo giác zoetrope: tư thế hiển thị qua khe = `floor(angle / (2π/12))` — đổi tư thế đồng bộ với khe, không trộn mờ.
- Tia quét đi đều (linear) với quầng thở ±10%.
- Camera nhìn hơi chếch từ trên (thấy miệng trụ elip), đứng yên; có thể đẩy vào 3% lúc 5,8s.
- Chữ vào bằng dập/gõ.

## Đừng làm

- Đừng vẽ hình bên trong bằng màu tươi nhiều màu; chỉ mực đen + 1 điểm đỏ.
- Đừng để hình chạy trơn (tween mờ); phải nhảy khung theo khe như zoetrope thật.
- Đừng đổi nền sang tối; giữ giấy kem.
- Đừng thay tia quét bằng màu khác xanh neon.
- Đừng vẽ lại texture tư thế mỗi khung.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-zoetrope-bamboo.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/114.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 114](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/114.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
