> **Tên tiếng Việt:** Rút bài tarot trên nhung đỏ
>
> **Lời tả:** Ba lá bài in kiểu cổ nằm trên nhung đỏ cạnh ngọn nến, lá giữa lật lên phóng to lộ hình và tên.
>
> **Từ khóa:** tarot, bói bài, nhung đỏ, nến, huyền bí, lật bài, dự đoán, chọn một

# Rút bài tarot trên nhung đỏ (`lr-tarot-cards`)

**Tarot Card Reading** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Ba lá bài in kiểu cổ nằm trên nhung đỏ cạnh ngọn nến, lá giữa lật lên phóng to lộ hình và tên.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
A mystical card reading on dark red velvet lit by one flickering candle. Three face-down cards with a red lattice back slide into place. The middle one lifts, flips and grows to show an old lithograph picture: thick ink lines, misregistered flat colours, Roman numeral on top, title on a ribbon below. Then the others turn. Faint gold astrology circles on the cloth, soft vignette. A cream paper slip with the message closes the scene. Slow, suspenseful.
```

Ví dụ chủ đề: Tuần này ví của bạn ra sao.

## Hợp với

- Chọn một lá, xem kết quả
- Dự báo tuần, cung hoàng đạo
- Ba lựa chọn sản phẩm

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền nhung đỏ: đỏ rượu `#5A0E10` ở giữa trên, tối dần về đen nâu `#120406` ở các góc và đáy; có vệt sáng loang ấm (vignette ngược) quanh ngọn nến và phía trên phải.
- Vòng tròn chiêm tinh mảnh: 2 vòng tròn đồng tâm vàng đồng `#B08A44` alpha 0,5, nét 2px, có ký hiệu mặt trời, trăng lưỡi liềm, vạch chia; tâm ở x 50%, y 45%, bán kính ~45% chiều rộng.
- Nến trắng ngà `#F4EAD0` trên đĩa đồng vàng, ngọn lửa có quầng sáng cam `#FFB060` bán kính ~10% khung.
- Mặt sau lá bài: đỏ `#C8423A` có lưới chéo kem, huy hiệu tròn giữa (vòng xanh `#7EB4D0`, sao 16 cánh vàng `#E8B83A`, tâm đỏ), 4 hoa văn góc.
- Mặt trước lá: giấy kem ố `#EDE3CC` viền đôi đen, ố vàng ở mép; hình vẽ nét đen đều, tô phẳng ít màu: xanh trời `#6EA8D8`, vàng `#F2D266`, đỏ `#C8302A`, xanh lá `#4E9A4A`, xanh biển `#3E6EA8`; trời có sọc ngang mảnh, vùng chuyển có chấm halftone, đất có gạch chéo. Băng tên đỏ dạng ruy băng ở đáy, chữ serif kem in hoa. Số La Mã serif đen giữa hai gạch ngang ở đỉnh, 2 ngôi sao 2 góc.
- Bề mặt lá: hạt li ti, vết xước trắng nhỏ, góc hơi sờn.
- Lấp lánh: sao 4 cánh vàng `#F2C860` 6–14px.
- Đáy khung: dải tua rua vàng đồng tối ~3% chiều cao.
- Thẻ thông điệp: chữ nhật giấy kem `#F2EBD8` viền đen 3px + viền trong mảnh, bóng đổ đen mềm; chữ serif đậm tương phản cao (`'Playfair Display'` 700 — không có 800; số đặt `font-variant-numeric: lining-nums`): "Hôm nay:" đen `#1A1414`, tên lá đỏ `#B8202A`, dòng 2 đen.
- Nhãn kênh: ruy băng đỏ `#B8202A` hai đầu cắt chữ V, chữ serif trắng.

## Chuyển động

- Chậm, trang trọng: mọi chuyển động dài 300–500ms, ease-in-out, không nảy.
- Lật bài luôn quanh trục dọc có phối cảnh (perspective ~1200px), giữa chừng thấy cạnh lá mỏng.
- Ngọn nến lay liên tục (scale Y 0,95–1,05, lệch ngang ±2px, đổi mỗi khung theo nhiễu).
- Vòng chiêm tinh xoay ~2°/s suốt video.
- Bụi sáng li ti bay lơ lửng nền.
- Camera đứng yên; không chuyển cảnh, cả video là một bàn bài.

## Đừng làm

- Đừng vẽ hình lá bài bằng gradient, bóng 3D hay phong cách hiện đại phẳng sạch; phải nét đen + tô phẳng + sọc/halftone như in cũ.
- Đừng dùng màu neon hay nền tím vũ trụ; nền là nhung đỏ thẫm.
- Đừng lật bài nhanh kiểu bật; lật chậm có phối cảnh.
- Đừng dùng font sans cho thẻ thông điệp.
- Đừng để quá 3 lá trên bàn.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-tarot-cards.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/098.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 098](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/098.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
