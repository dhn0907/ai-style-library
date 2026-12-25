> **Tên tiếng Việt:** Biển hiệu hoa cuộn Fileteado
>
> **Lời tả:** Biển hiệu sơn tay nền đen bóng, dây lá cuộn vàng xanh mọc ra, ruy băng chữ và viên bi 3D giả nổi bật.
>
> **Từ khóa:** biển hiệu, sơn tay, hoa cuộn, Argentina, ruy băng, cổ điển, bóng loáng, trang trí

# Biển hiệu hoa cuộn Fileteado (`lr-fileteado-sign`)

**Fileteado Sign Painting** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Biển hiệu sơn tay nền đen bóng, dây lá cuộn vàng xanh mọc ra, ruy băng chữ và viên bi 3D giả nổi bật.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Hand-painted fileteado porteño sign from Buenos Aires on glossy black enamel. Mirror-symmetrical acanthus scrolls in gold, sky blue and red, each with a bright highlight and dark shadow line that makes it look raised; flowers, small balls and a banner ribbon carrying bold shaded lettering. The ornaments grow outward from the centre as if painted stroke by stroke, then a round badge with the product appears below. Tiled shop wall behind.
```

Ví dụ chủ đề: Tiệm bánh ba đời ở góc phố.

## Hợp với

- Tên quán, tiệm bánh, tiệm tóc
- Khung cho câu nói hay
- Nhãn sản phẩm cổ điển

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Tường: gạch kem `#D8CFB4` xếp so le (viên ~10% × 3% khung), mạch vữa tối hơn `#B8AE94`; có 2 dải gạch men xanh ngọc `#3A8AA8`/`#2E7090` (y 7–10% và y 89–92%). Vignette nhẹ.
- Biển: nền đen bóng `#0C0C10` có phản chiếu mờ ô cửa sổ (4 ô xám rất mờ); viền ngoài nâu sẫm `#3A2418` dày ~1,5%, chỉ xanh lam mảnh bên trong; bóng đổ mềm xuống tường.
- Bảng màu fileteado: vàng kim `#E0B040` → `#9A6A18` (gradient tạo khối tròn), đỏ `#C8242E`, xanh lam `#3A78C8` → trắng (lá chuyển trắng ở đầu), xanh lá `#2E9A48`, trắng `#F2F2F2`. Mỗi lá/cánh tô gradient 2–3 bậc từ màu đậm sang trắng ở mép (kiểu sơn chuyển sắc fileteado).
- Hoạ tiết: 4 góc đối xứng (gương trái–phải và trên–dưới), mỗi góc có thanh vàng cong chữ U/C kết thúc bằng xoắn ốc và nút tròn vàng; hoa đỏ cánh xoắn (chong chóng), hoa trắng xanh hình sao, lá acanthus nhọn.
- Chữ tiêu đề: serif chân chữ nhỏ kiểu Didone/Clarendon (`'Playfair Display'` 900; Rye/Abril không có tiếng Việt), vàng kim gradient, viền đỏ, bóng đổ khối đỏ thẫm lệch phải-dưới 3–4px, đặt trên dải ruy băng xanh `#2E6AAA` có gradient sáng giữa và mép gấp hai đầu.
- Cuộn giấy tên: kem `#F0E6C8` với gradient cong, tên tiệm serif đen `#1A1A2A` (Playfair Display 700), dòng năm serif đỏ `#C8242E` giãn chữ 0,2em, `font-variant-numeric: lining-nums` để số không kiểu cổ.
- Hiệu ứng bóng: chấm loé sáng 4 cánh trắng trên các điểm vàng; vệt sơn bóng là dải trắng mờ chéo ~30°.

## Chuyển động

- Mọi thứ "mọc" ra như được sơn: nét chạy rồi mảng tô; không có phần tử fade đơn thuần.
- Đối xứng: 4 góc mọc cùng lúc, cùng tốc độ.
- Mỗi 0,3–0,5s có một phần tử mới; mỗi phần tử mới kèm 1 chấm loé sáng 4 cánh (200ms).
- Vệt sơn bóng quét chéo từ trái-trên xuống phải-dưới khoảng mỗi 2,5s (0,2s, 5,0s, 7,3s).
- Camera đứng yên, biển không rung; tường không đổi. Không chuyển cảnh.

## Đừng làm

- Đừng tô màu phẳng: mỗi lá, chữ, dây phải có gradient tạo khối.
- Đừng phá đối xứng 4 góc.
- Đừng dùng font sans hay font mảnh cho tiêu đề; phải serif đậm có bóng khối.
- Đừng để nền biển màu khác đen bóng.
- Đừng bỏ vệt sơn bóng và các chấm loé: đó là chất "sơn bóng" của mẫu.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-fileteado-sign.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/087.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 087](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/087.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
