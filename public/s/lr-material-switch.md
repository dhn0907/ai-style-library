> **Tên tiếng Việt:** Một cảnh biến qua mười chất liệu
>
> **Lời tả:** Cùng một cảnh khinh khí cầu giữ nguyên bố cục, nhưng cứ mỗi giây lại thành đèn LED, nét laser, dập nổi vàng, hạt nhựa.
>
> **Từ khóa:** biến hóa, chất liệu, đổi phong cách, khinh khí cầu, chuyển cảnh, LED, laser, dập nổi

# Một cảnh biến qua mười chất liệu (`lr-material-switch`)

**One Scene, Ten Materials** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Cùng một cảnh khinh khí cầu giữ nguyên bố cục, nhưng cứ mỗi giây lại thành đèn LED, nét laser, dập nổi vàng, hạt nhựa.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
One simple composition stays locked in place while its material changes every second: LED dots, green oscilloscope lines, embossed gold foil, plastic beads, oil paint, graffiti on brick, neon line, pixel dither. Shapes and positions never move, so the eye compares materials only. Each change is a fast diagonal wipe on the beat. Small label at the top names and numbers the material; one caption bar at the bottom stays constant.
```

Ví dụ chủ đề: Một chiếc áo qua mười phong cách.

## Hợp với

- Khoe nhiều phong cách trong một video
- Trước và sau, nhiều phiên bản
- Mở đầu bắt mắt

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

Phần cố định (giữ qua mọi phong cách):
- Thẻ tên phong cách góc trên trái: viên thuốc đen `#111111` alpha 0,85, số màu nhấn + "·" + tên in hoa monospace trắng (JetBrains Mono 700, cao ~1,3% khung).
- Hộp tiêu đề dưới: hộp đen `#121212` alpha 0,9 bo góc 18px, chữ sans tròn trắng (`'Space Grotesk'` 500–700 hoặc `'Manrope'` 700, cao ~2,4%), cụm nhấn vàng `#F2C94C`; dưới chữ là thanh tiến độ 10 đoạn ngắn, đoạn đã qua mang màu của phong cách đó, đoạn hiện tại sáng nhất, đoạn chưa tới xám `#444`.
Mười chất liệu (mỗi cái đổi TOÀN BỘ cảnh, bố cục giữ nguyên):
1. Sơn dầu impasto: trời tím `#4B3E9A` → hồng cam, nét cọ xoáy dày nổi khối, bóng đổ từng nét.
2. Tranh cát: nền nâu đen `#2A2018`, nét cát vàng sáng `#F2D9A0` phát sáng, có bóng tay đang vẽ.
3. Bảng LED: lưới chấm tròn ~10px trên nền đen tím, mỗi chấm một màu, có glow.
4. Gỗ khảm (marquetry): các mảnh gỗ phẳng nhuộm màu (xanh, tím, hồng, kem) có vân gỗ sóng, viền gỗ nâu.
5. 1-bit dither: chỉ đen/trắng, tông bằng mẫu chấm Bayer.
6. Dao động ký: nền đen lưới xanh mờ, nét phát sáng xanh lá `#39FF6A`, chỉ viền, khinh khí cầu thành lưới kinh vĩ tuyến.
7. Bản đồ địa hình: đường đồng mức xanh dương/xanh lá/be, vật thể nổi phù điêu, có đường chấm đỏ lộ trình.
8. Graffiti: tường gạch, sơn xịt rực (hồng, tím, cam, vàng), viền đen + highlight trắng, sơn chảy giọt.
9. Dập nổi vàng: toàn khối vàng đồng `#C9962E` dập nổi, ánh kim chải xước, khung viền.
10. Hạt nhựa ủi (fuse beads): lưới hạt tròn có lỗ giữa, màu pastel, nền bảng ghim.

## Chuyển động

- Mỗi phong cách sống 0,5–1,1s; không bao giờ có 2 phong cách trộn quá 0,4s.
- Khinh khí cầu bay lên rất chậm và đung đưa liên tục suốt 8s, vị trí liên tục qua các lần đổi (không nhảy).
- Mỗi chất liệu có "chuyển động riêng" của nó (cọ xoáy, LED quét, tia dao động ký, sơn chảy...).
- Chuyển cảnh đổi kiểu: rèm ngang, xé giấy đi lên, cắt cứng; tất cả đều đẩy theo vùng, không fade toàn khung.
- Thẻ tên và hộp tiêu đề đứng yên tuyệt đối; chỉ chữ thẻ tên và thanh tiến độ đổi.

## Đừng làm

- Đừng đổi bố cục hay vị trí chủ thể giữa các phong cách.
- Đừng dùng crossfade mờ toàn khung; chuyển cảnh phải có hình dạng (rèm, xé, cắt).
- Đừng để 2 phong cách liền nhau cùng bảng màu (xen tối/sáng, rực/đơn sắc).
- Đừng để một phong cách chỉ là đổi màu; mỗi cái phải đổi chất liệu bề mặt.
- Đừng quên cập nhật thẻ tên và đoạn tiến độ cùng lúc với chất liệu.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-material-switch.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/037.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 037](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/037.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
