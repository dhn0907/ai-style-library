> **Tên tiếng Việt:** Cẩm thạch lỏng gân vàng
>
> **Lời tả:** Mặt cẩm thạch hồng ngà chảy cuộn chậm, gân vàng lấp lánh, vài chữ mảnh hiện lên như hơi thở.
>
> **Từ khóa:** cẩm thạch, đá hoa, gân vàng, sang trọng, spa, mỹ phẩm, nhẹ nhàng, thư giãn, hồng

# Cẩm thạch lỏng gân vàng (`lr-liquid-marble`)

**Liquid Marble with Gold Veins** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Mặt cẩm thạch hồng ngà chảy cuộn chậm, gân vàng lấp lánh, vài chữ mảnh hiện lên như hơi thở.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Full-frame liquid marble slowly flowing: ivory white and blush pink swirling together with thin shimmering gold veins. Soft diffused light, silky surface, an occasional droplet sends one ripple through it. Almost nothing else on screen: a thin elegant serif phrase fades in at the centre, holds, dissolves into the next one, with a tiny wide-spaced line under it. Breathing pace, long holds, no hard cuts.
```

Ví dụ chủ đề: Serum dưỡng da ra mắt.

## Hợp với

- Mỹ phẩm, spa, trang sức
- Lời nhắn ngắn, thư giãn
- Nền cho tên thương hiệu

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền: đá cẩm thạch lỏng, 3 màu chính trộn xoáy:
  - trắng ngà `#F3EFEA` (khoảng ~45% diện tích)
  - hồng phấn `#E8B8B8` và hồng đất đậm hơn `#D49A9C` ở lõi các mảng (~45%)
  - gân vàng kim `#D9B45A` → điểm sáng `#F4DE8E`, chỉ chạy dọc mép giữa hồng và trắng, mảnh 2–6px.
- Bề mặt có độ bóng ướt: các mảng hồng có viền sáng mỏng và bóng nhẹ như men, như sơn lỏng dày chứ không phẳng.
- Có vignette nhẹ: 4 góc tối hơn ~8%.
- Hạt: vài sao 4 cánh vàng nhỏ xíu (≤ 1% rộng) nhấp nháy rải rác.
- Chữ: tất cả màu nâu sô-cô-la `#3E2C2A`.
  - tên thương hiệu: sans mảnh giãn chữ 0,35em (`'Montserrat'` 400); dòng phụ cỡ ~40%, giãn 0,4em; 2 vạch kẻ vàng mảnh 2 bên tên.
  - câu mời và tên gói: serif hiển thị mảnh, tương phản nét, chữ thường có hoa đầu.
  - thông số: sans mảnh in hoa giãn 0,25em, chấm giữa màu vàng `#C9A04A`.
- Khung tên gói: 1 vạch vàng mảnh phía trên có hình thoi nhỏ ở giữa, 1 vạch vàng mảnh phía dưới, mỗi vạch rộng ~50% khung.
- Nút: viên thuốc nâu `#4A3230` có bóng đổ mềm, chữ serif trắng ngà `#F7F2EC`, mũi tên mảnh.
- Không ảnh, không người, không icon. Không có màu nào ngoài hồng, ngà, vàng, nâu.

## Chuyển động

- Nhịp rất chậm: mỗi 1,5–2s mới có 1 phần tử chữ mới. Không có gì bật nảy.
- Nền đá không bao giờ đứng im: xoáy và trôi liên tục, tốc độ ~2–4% khung mỗi giây.
- Chữ chỉ có một kiểu vào: mờ nhoè → sắc nét kèm fade, không trượt, không nảy.
- Easing: ease-out mềm (cubic-bezier 0.22, 1, 0.36, 1), thời lượng 400–800ms.
- Camera đứng yên. Không cắt cảnh; đổi chữ bằng crossfade.
- Giọt nước là sự kiện vật lý duy nhất; gợn của nó làm méo nền thật (không chỉ vẽ vòng tròn lên trên).

## Đừng làm

- Đừng dùng ảnh/video đá cẩm thạch có sẵn; nền phải sinh bằng shader và chảy liên tục.
- Đừng dùng font đậm, font tròn, hay chữ in hoa cho câu mời/tên gói.
- Đừng cho chữ nảy, trượt nhanh hay xoay; chỉ mờ→nét.
- Đừng thêm màu bão hoà (đỏ, xanh, tím) hay icon.
- Đừng đặt 2 khối chữ lớn cùng lúc (câu mời phải tắt trước khi tên gói vào).

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-liquid-marble.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/018.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 018](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/018.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
