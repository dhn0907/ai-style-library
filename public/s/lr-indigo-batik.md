> **Tên tiếng Việt:** Vải chàm vẽ sáp ong
>
> **Lời tả:** Tấm vải nhấc khỏi chum nhuộm, màu xanh lục loang dần thành chàm đậm, hoa văn trắng vẽ sáp hiện rõ từng vòng.
>
> **Từ khóa:** vải chàm, nhuộm, sáp ong, thổ cẩm, vùng cao, hoa văn, thủ công, dân tộc, xanh chàm

# Vải chàm vẽ sáp ong (`lr-indigo-batik`)

**Indigo Wax-Resist Cloth** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Tấm vải nhấc khỏi chum nhuộm, màu xanh lục loang dần thành chàm đậm, hoa văn trắng vẽ sáp hiện rõ từng vòng.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Handwoven cloth fills the frame, hanging and rippling slightly, with visible coarse threads. It has just come out of the dye vat: wet yellow-green slowly oxidises into deep indigo from the edges inward. White wax-resist lines stay clean and form concentric sun circles, spirals, dots and zigzag borders, slightly uneven like hand work. Only indigo, white and a fading green. The fabric drips, settles, and short white serif text appears in the lower band.
```

Ví dụ chủ đề: Một tấm vải chàm mất bao nhiêu ngày.

## Hợp với

- Đồ thủ công, vải, trang trí nhà
- Chuyện làng nghề, du lịch
- Quy trình làm ra sản phẩm

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Vải: vải bông dệt thô thấy rõ sợi ngang-dọc, có nếp rủ dọc mềm (sáng-tối xen kẽ ~4 nếp/khung).
- Màu lục lúc đầu: `#8AB82A` (sáng) / `#5A8A1E` (nếp tối), hoạ tiết vàng chanh nhạt `#D8E87A`.
- Vùng đang chuyển: xanh ngọc lục `#2E8A7A` / xanh lơ `#3A7AB0` loang mềm.
- Màu đích chàm: `#24346E` (nền) → `#1A2550` (nếp tối) → `#34488A` (sáng); có loang không đều (vết đậm nhạt như nhuộm tay).
- Hoạ tiết trên vải chàm: trắng ngà `#E8E4D8`, nét như vẽ bằng hồ chặn màu: dày mỏng không đều, mép sần, có chỗ đứt.
- Bố cục hoạ tiết: lưới ô chữ nhật viền đôi; ô to giữa chứa mandala mặt trời (vòng răng cưa + vòng chấm + hoa giữa), 4 xoắn ốc góc, 8 chiếc lá toả; hàng ô nhỏ (chấm bi, xoắn đôi, hoa lá 4 cánh); dải thoi ngang.
- Cảnh đầu: mép vải có tua sợi, giọt nước lục nhỏ xuống; chum nước tối `#121E2A` viền đất nung `#8A4A2A`, mặt nước có gợn tròn đồng tâm mảnh trắng.
- Nền xung quanh rất tối `#0A1420`. Ánh sáng dịu, không bóng gắt.
- Chữ: serif đậm vừa (`'Playfair Display'` 600), trắng ngà `#F2EEE4`; từ cuối câu 2 xanh nhạt `#9AB8F0`; tên thương hiệu sans in hoa nhỏ giãn 0,25em màu ngà nhạt `#C8C8D0`.

## Chuyển động

- Chuyển màu là nhân vật chính: luôn có một vùng đang đổi màu từ 0,5s đến 4,8s; loang theo hình mây, từ mép vào giữa, thứ tự mép → thân → mandala → tâm.
- Vải không bao giờ đứng im: nếp rủ dao động chậm (chu kỳ ~3s, biên độ sáng tối ±5%).
- Camera: 1 cú tilt lên liên tục 0,5–3s, sau đó gần như đứng yên; không cắt cảnh.
- Chữ vào chậm, êm, không nảy.

## Đừng làm

- Đừng đổi màu đồng đều cả tấm một lúc hay theo đường quét thẳng: phải loang như mây.
- Đừng để vải phẳng trơn không thấy sợi dệt.
- Đừng vẽ hoạ tiết bằng nét vector đều sắc: nét phải sần, dày mỏng.
- Đừng thêm màu ngoài lục-ngọc-chàm-trắng ngà (và nâu đất của chum).
- Đừng dùng font sans đậm cho câu chốt.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-indigo-batik.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/078.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 078](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/078.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
