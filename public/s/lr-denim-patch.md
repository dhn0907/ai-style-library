> **Tên tiếng Việt:** Thêu miếng vá áo jean
>
> **Lời tả:** Cây kim kéo chỉ vàng trên vải jean xanh, chữ và miếng vá tròn hình núi mặt trời hiện dần từng mũi khâu.
>
> **Từ khóa:** vải jean, thêu, miếng vá, chỉ vàng, thời trang, túi quần, thủ công, tái chế

# Thêu miếng vá áo jean (`lr-denim-patch`)

**Denim Patch Embroidery** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Cây kim kéo chỉ vàng trên vải jean xanh, chữ và miếng vá tròn hình núi mặt trời hiện dần từng mũi khâu.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Close view of dark blue denim with visible twill weave, seams, orange double stitching and a back pocket with copper rivets. A real needle pulls golden thread and sews letters stitch by stitch in raised satin stitch; then a round patch appears, its border whipped in yellow thread, with a simple sun-and-mountain picture filled in by coloured threads. Threads have shine and thickness, the cloth puckers slightly. Something slides out of the pocket at the end.
```

Ví dụ chủ đề: Biến chiếc áo cũ thành đồ mới.

## Hợp với

- Quần áo, túi, phụ kiện
- Sửa đồ cũ, tái chế
- Hiện tên thương hiệu

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Vải jean: nền `#2D4C7C`, vân chéo 62° (sợi sáng `#4A6A9C` và tối `#1F3A66` xen nhau, chu kỳ 4–6px), sợi trắng li ti rải rác alpha 0,15, loang sáng-tối nhẹ (bạc màu), vignette tối.
- Đường may: đôi chỉ cam `#E48A2A` nét đứt (mũi 16px, cách 9px, dày 4,5px) có bóng tối nhỏ phía dưới mỗi mũi; một đường may dọc ở x 6,5% và 8%, một đường viền túi sau hình chữ V ngửa ở 80–84% chiều cao.
- Túi sau: mảng vải sáng hơn chút, 2 đinh tán đồng tròn r 18px gradient `#FFD9A8 → #C07A3A → #5E3414`.
- Miếng vá: tròn r ~300px, bóng đổ đậm xanh đen lệch (26, 40). Nền thêu đỏ `#E0453A → #A3201D`; viền satin vàng `#FFCF3A/#D99A0C` dày 40px với sợi chỉ xiên dày đặc; hình thêu: mặt trời vàng có 16 tia, núi trắng ngà `#F5EFE0` sợi xiên, mặt nước xanh đen `#1F3D6E` sợi dọc, 2 đường sóng xanh nhạt `#7FB2FF`. Mép vá có lông chỉ tua mảnh.
- Kim: bạc gradient `#FFFFFF → #A9B0B8 → #4A5058`, chỉ vàng `#F2C230` 4px nối từ lỗ kim; điểm kim chạm sáng quầng vàng nhỏ.
- Tiêu đề thêu: `'Alfa Slab One'` 400; dòng 1 ~150px kem (sọc chỉ xiên `#FFF8E6/#E8D6AE`), dòng 2 ~110px vàng (sọc `#FFD447/#E0A817`), bóng nổi 2px + bóng mờ 7px xanh đen. Chữ cung trên vá `'Alfa Slab One'` 34px kem.
- Nhãn: `'Space Mono'` 700 28px cam `#F0B24A`, giãn 8px.

## Chuyển động

- Kim nhấp lên xuống liên tục khi đang khâu; chỉ vàng nối kim luôn căng theo bezier.
- Sau khi nổi, miếng vá nghiêng chậm ±3° (camera hoặc ánh sáng lắc) để thấy chất sợi.
- Mặt vải đứng yên; chỉ ánh sáng trôi rất chậm.
- Chữ hiện bằng "thêu" (quét sọc), không fade.

## Đừng làm

- Đừng dùng nền xanh phẳng không có vân chéo; phải thấy sợi jean.
- Đừng để miếng vá nổi ngay từ đầu; viền phải được khâu xong mới bật.
- Đừng dùng logo thương hiệu thời trang thật trên vá.
- Đừng dùng chữ phẳng không có sọc chỉ.
- Đừng quên đường may đôi chỉ cam.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-denim-patch.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/122.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 122](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/122.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
