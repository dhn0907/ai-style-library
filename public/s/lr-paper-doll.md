> **Tên tiếng Việt:** Búp bê giấy thay đồ
>
> **Lời tả:** Cô búp bê giấy có viền trắng đứng giữa trang, váy áo cắt giấy có tai gập lần lượt úp lên người, thẻ số ghi từng bộ.
>
> **Từ khóa:** búp bê giấy, thay đồ, phối đồ, thời trang, cắt giấy, tuổi thơ, quần áo, bộ sưu tập

# Búp bê giấy thay đồ (`lr-paper-doll`)

**Paper Doll Dress-Up** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Cô búp bê giấy có viền trắng đứng giữa trang, váy áo cắt giấy có tai gập lần lượt úp lên người, thẻ số ghi từng bộ.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
A vintage paper-doll catalogue page on warm cream paper. A simple flat girl figure with a white cut-out edge stands on a small round base. Paper clothes with folding tabs, a yellow blouse, a striped dress, a green shirt, lift off the page, flip over and press onto her with a soft snap; the unused ones stay scattered around as cut pieces. A red swing tag shows the outfit number, a round badge counts. Serif headline in dark and brick red.
```

Ví dụ chủ đề: Ba bộ đi làm từ một chiếc áo sơ mi.

## Hợp với

- Phối đồ, giới thiệu quần áo
- Ba lựa chọn trong một video
- Shop thời trang nữ, trẻ em

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền giấy kem `#F0E3CF` (trang), khung trang viền nâu nhạt `#C9AB86` 2px cách mép 3,7%; dải đầu trang ngăn bằng 1 đường cùng màu.
- Mực chữ chính nâu đen `#2A1D13`, chữ phụ nâu `#8A6A4A`, nhấn đỏ gạch `#B4472F`, vàng mù tạt `#E9B949` / `#DCA93A`.
- Búp bê: phẳng, không nét viền đen; mặt tròn da `#EAC09B`, má hồng `#E98F7A` alpha 0,6, tóc nâu đen `#2A1D13` kiểu bob, mắt 2 chấm, miệng cung đỏ gạch. Thân và chân da `#E8B48F`, giày nâu đen bầu dục. Toàn bộ búp bê có viền trắng dày 12–14px (lề cắt giấy) và bóng đổ mềm nâu alpha 0,18 lệch xuống phải.
- Chân đế: hình thang giấy bìa `#C9AB86` dưới chân.
- Bộ đồ giấy: màu phẳng mềm — vàng mù tạt kẻ ô `#DCA93A` với ô sáng `#E9B949`, xanh lá xám `#7FAE8E` (đoán), sọc xanh dương `#2F5D8C` trên trắng; viền trắng 10px; tai gập là chữ nhật trắng `#FFFAF0` nhỏ (40×30px) ở vai và hông, có bóng ngắn.
- Mẫu đồ chờ: thẻ giấy trắng ngà `#FFFAF0` có khung nét đứt nâu, số "Nº 03" dưới, nghiêng 6°.
- Font: tít `'Playfair Display'` 900 cỡ 110–120px, dòng 2 italic 700 đỏ gạch; đầu trang `'Playfair Display'` 700 giãn chữ 6px; nhãn nhỏ in hoa `'Be Vietnam Pro'` 700 giãn chữ 3–8px; số giá/đếm `'Playfair Display'` 900 với `font-variant-numeric: lining-nums`.
- Đồ trang trí: kéo vẽ nét nâu đen (2 vòng + 2 lưỡi), mũi tên cong đỏ gạch, 3 gạch "loé" đỏ quanh đồ vừa mặc.
- Luôn có: khung trang, đầu trang, tít, búp bê đứng giữa, ≥ 1 bộ đồ chờ ở bên.

## Chuyển động

- Nhịp phách cố định 1,6s (đổi đồ ở 1,0 / 2,7 / 4,5s ±0,1); giữa các phách có ít nhất 1 chuyển động nhỏ (nhãn lắc, mũi tên vẽ).
- Easing: đồ bay `easeOutCubic`, tai gập `easeInOutQuad` cực ngắn, nhãn treo dùng con lắc tắt dần `sin(ωt)·e^(−3t)`.
- Mọi vật là giấy mỏng: chỉ xoay 2D, lật trục Y (scaleX) và bóng đổ đổi độ lệch khi nhấc; không có phối cảnh 3D sâu.
- Camera đứng yên; không chuyển cảnh.
- Không bao giờ đứng im: búp bê thở (scaleY 1→1,008), bộ chờ trôi lên–xuống 4px, kéo đung đưa.

## Đừng làm

- Đừng vẽ nét viền đen quanh búp bê; giấy được phân tách bằng lề trắng + bóng mềm.
- Đừng để đồ biến/hiện bằng fade; luôn bay vào và gập tai.
- Đừng dùng màu neon hoặc nền tối; giữ tông giấy kem ấm.
- Đừng ghi giá cụ thể có thật; nhãn dùng chỗ giữ hoặc lời nhận xét.
- Đừng để kéo, nhãn, huy hiệu đè lên mặt búp bê.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-paper-doll.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/137.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 137](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/137.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
