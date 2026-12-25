> **Tên tiếng Việt:** Trailer phim hành động nhại
>
> **Lời tả:** Món đồ bình thường được dựng như phim bom tấn: lửa nổ, khói, bay chậm, rồi tên hiện bằng chữ kim loại khổng lồ.
>
> **Từ khóa:** trailer, phim hành động, nổ, lửa, chậm, chữ kim loại, hài, hoành tráng

# Trailer phim hành động nhại (`lr-action-trailer`)

**Mock Action Movie Trailer** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Món đồ bình thường được dựng như phim bom tấn: lửa nổ, khói, bay chậm, rồi tên hiện bằng chữ kim loại khổng lồ.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Parody blockbuster trailer for an ordinary product. Dark teal space, the object tumbles in slow motion through a fireball, sparks and drifting smoke, hit by hard rim light. Between shots, black cards with short tense lines in wide steel capitals. Finale: light rays burst from behind the object and a huge bevelled chrome-and-gold title slams in with a camera shake, small credit block and a red button below. Deadly serious tone, orange against teal.
```

Ví dụ chủ đề: Tiệm giặt sấy mở cửa 24/7.

## Hợp với

- Quảng cáo hài cho tiệm nhỏ
- Ra mắt, đếm ngược khuyến mãi
- Làm quá một chuyện nhỏ

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Tông phim bom tấn "cam–xanh mòng két": bóng tối xanh mòng két `#0E3A3C` (sâu `#082426`), lửa cam vàng `#F7A83A` → lõi trắng vàng `#FFE7A8`, viền khói nâu `#5A2A10`.
- Khung có dải đen letterbox trên dưới ~2,5% khung, nhiễu hạt phim nhẹ, quang sai màu ở mép, vệt loé ống kính (lens flare) ngang trắng xanh.
- Tia lửa/tàn lửa: chấm và vệt cam nhỏ bay khắp khung suốt các cảnh nổ.
- Chữ câu kể: sans hẹp rất đậm in hoa trắng `#F2F4F2` (`'Oswald'` 700), giãn chữ ~0,06em, bóng đen mềm; 2 dòng in hoa có dấu (Á, Í, Ế) thì `line-height ≥ 1,05` để dấu dòng dưới không đè dòng trên.
- Tựa phim chrome: sans đậm hẹp (`'Anton'` 400) có bevel 3D, line-height ≥ 1,05 khi có dấu, nửa trên gradient xanh bạc `#BFE6F2`→trắng, nửa dưới vàng kim `#E8C77A`→`#8A6A2A`, đường chân trời phản chiếu sắc ở giữa chữ, viền tối, loé sáng sao 4 cánh ở góc chữ.
- Tiệm giặt nền (cảnh đầu): dãy nhà phẳng tối, biển neon `loai_hinh` xanh ngọc `#5FF0E0` glow, hàng cửa máy giặt tròn, biển `cta` neon đỏ nhỏ.
- Màn LED `bien_canh_bao`: chữ đỏ `#FF3A3A` chấm LED trên nền đen.
- Cảnh kết: nền xanh mòng két có tia sáng toả từ sau tất (god rays trắng xanh), bong bóng xà phòng trong suốt viền ánh cầu vồng, sàn phản chiếu.
- Tên tiệm: sans hẹp đậm trắng (`'Oswald'` 700), "&" xanh ngọc `#4FD6C8`, icon 3 bong bóng viền; `loai_hinh` chữ nhỏ giãn rộng 0,4em; ưu đãi sans thường trắng (Montserrat 600), chấm "·" cam; nút CTA viên thuốc đỏ cam `#D9442A` chữ trắng.

## Chuyển động

- Nhịp trailer: mỗi 0,5–1s một dòng chữ hoặc một cú cắt; chữ luôn canh giữa, trắng, in hoa.
- Vật ngôi sao luôn chuyển động chậm như slow-motion (xoay, trôi), trong khi tàn lửa bay nhanh.
- Cắt cứng giữa cảnh, có 1 cú loé trắng; rung khung ở cảnh cửa máy giặt.
- Tàn lửa/bong bóng không bao giờ dừng.
- Camera: đẩy vào chậm liên tục ở cảnh lửa (scale +3%/s), một cú zoom xuyên kính cửa.

## Đừng làm

- Đừng dùng chữ thường hay font mảnh cho câu kể; luôn in hoa sans hẹp đậm.
- Đừng để tựa phim phẳng một màu; phải chrome 2 nửa xanh bạc/vàng.
- Đừng bỏ letterbox và hạt phim; mất chất trailer.
- Đừng để vật ngôi sao đứng yên trong cảnh lửa.
- Đừng nhồi ưu đãi vào giữa video; thông tin tiệm chỉ ở cảnh kết.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-action-trailer.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/039.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 039](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/039.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
