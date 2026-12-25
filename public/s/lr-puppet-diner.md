> **Tên tiếng Việt:** Rối gỗ 3D trong quán đêm
>
> **Lời tả:** Ông chủ quán là con rối gỗ có khớp tay, đứng sau quầy dưới ánh đèn vàng, ngoài kia phố mưa ướt soi bóng đèn.
>
> **Từ khóa:** rối gỗ, quán ăn, đêm mưa, ấm áp, 3D, kể chuyện, hoài niệm, điện ảnh

# Rối gỗ 3D trong quán đêm (`lr-puppet-diner`)

**Puppet Diner at Night** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Ông chủ quán là con rối gỗ có khớp tay, đứng sau quầy dưới ánh đèn vàng, ngoài kia phố mưa ướt soi bóng đèn.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Miniature stop-motion style 3D set. A tiny eatery glows amber on a rainy night street, wet asphalt mirroring its lights; then inside, an old shopkeeper made as a wooden puppet with visible ball joints and round glasses stands behind the counter. Warm tungsten lamp above, neon sign behind, calendar on the tiled wall, steam and dust in the light. Shallow depth of field, small stepped puppet movements, slow push-in. Small soft subtitle at the top.
```

Ví dụ chủ đề: Bát phở cuối cùng trong đêm giao thừa.

## Hợp với

- Kể chuyện quán nhỏ, nghề nghiệp
- Tâm sự cuối ngày
- Phim ngắn thương hiệu ẩm thực

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Hoạt hình 3D phẳng như sách tranh: khối đơn giản, bóng đổ mềm, texture vẽ tay nhẹ (vân gỗ, vết cọ), không chân thực.
- Bảng màu tương phản ấm/lạnh: ngoài phố xanh tím đêm `#1E2140`, tường nhà bên `#2A2C44`, mặt đường ướt `#141628`, cửa sổ toà nhà xa vàng nhạt `#E8C878`.
- Trong quán: tường cam ấm `#E89A5A`, vàng sáng quanh đèn `#FFD9A0`, ốp gạch xanh rêu `#3F6B62`, quầy gỗ nâu đỏ `#5A3020`, mặt quầy `#8A4E2E`, gạch hoa xanh xám dưới quầy `#7E8BA8`.
- Mái ngói đỏ đất `#B8492E` dạng vảy cá tròn; biển hiệu nền đỏ đô `#8E1F1F` chữ kem `#F6E7C8` sans đậm (Be Vietnam Pro 800); 2 đèn chiếu nhỏ trên biển.
- Neon OPEN: ống hồng `#FF7FB0` có glow, chữ "N" chập chờn tắt thành tím tối `#5A2A4A`.
- Nhân vật kiểu búp bê: đầu tròn to, da `#F3C8A0`, tóc bạc `#EDEDED`, kính tròn đen mảnh, áo ba lỗ trắng, tạp dề xanh xám `#6F8AA8`, khăn vắt vai.
- Mèo cam vằn `#D9894A` cuộn tròn ngủ trên ghế đẩu gỗ tròn.
- Mưa: vệt trắng xiên mảnh alpha 0,25–0,4 phủ toàn khung; giọt bắn vòng tròn trên mặt đường.
- Phản chiếu: nửa dưới khung là mặt đường ướt soi ngược quán, mờ và gợn sóng dọc; hơi nước bốc từ nồi.
- Lịch tờ đỏ-trắng: tháng chữ nhỏ, ngày số đỏ to, thứ chữ nhỏ (theo ô `lich_to`).

## Chuyển động

- Mưa, giọt bắn, gợn phản chiếu, hơi nước nồi luôn chạy, không bao giờ dừng.
- Camera chỉ có một kiểu: đẩy thẳng vào trục giữa (dolly-in), chậm, không lia ngang, không cắt.
- Nhân vật cử động chậm, ít, có quán tính; mèo chỉ thở (scale 1,00↔1,03, chu kỳ 2s).
- Đèn có nhấp nháy rất nhẹ ±3%; neon hỏng nhấp nháy không theo chu kỳ.
- Không chữ phủ, không phụ đề; chữ chỉ nằm trong cảnh (biển, lịch, neon).

## Đừng làm

- Đừng làm 3D chân thực hay nhân vật tỉ lệ thật; giữ kiểu búp bê sách tranh.
- Đừng để mưa hay phản chiếu đứng im ở bất kỳ khung nào.
- Đừng dùng chuyển cảnh nhanh, rung máy, hiệu ứng chữ.
- Đừng chiếu sáng ngoài phố ấm; ấm chỉ ở trong quán.
- Đừng cho người qua đường dừng lại hay nhìn vào quán.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-puppet-diner.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/035.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 035](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/035.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
