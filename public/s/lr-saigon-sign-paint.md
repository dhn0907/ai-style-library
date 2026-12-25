> **Tên tiếng Việt:** Biển hiệu kẻ tay Sài Gòn
>
> **Lời tả:** Tấm biển gỗ sơn xanh, cọ kẻ từng chữ vàng đỏ đổ bóng dày, sơn còn chảy giọt, dưới là mái hiên sọc.
>
> **Từ khóa:** biển hiệu, kẻ tay, Sài Gòn, hoài cổ, chữ đổ bóng, sơn, quán xá, vỉa hè

# Biển hiệu kẻ tay Sài Gòn (`lr-saigon-sign-paint`)

**Saigon Hand-Painted Sign** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Tấm biển gỗ sơn xanh, cọ kẻ từng chữ vàng đỏ đổ bóng dày, sơn còn chảy giọt, dưới là mái hiên sọc.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
An old Saigon shop sign being painted by hand. A blue wooden board with a thin yellow line border hangs above a green-and-white striped awning. A flat brush fills in thick capital letters stroke by stroke, yellow with an orange-red block shadow and a white highlight; the paint is wet, edges wobble slightly and a few drips run down. Small script line on top, small caps below. Warm street light, faded wood and dust, cheerful and local.
```

Ví dụ chủ đề: Tên quán do chính tay ba kẻ.

## Hợp với

- Quán ăn, tiệm nhỏ
- Hiện tên cửa hàng
- Chuyện phố cũ

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Tường vàng đất `#D9B77E` (hơi sần, nhiễu tĩnh), 3 dây điện nâu đen `#2A211A` võng cong ở 3–10% trên cùng.
- Biển: tôn xanh dương `#2C5FA8` (đoán, quanh `#0A1F38` bóng tối) với vân quệt cọ ngang sáng/tối alpha 0,08; viền ngoài xanh đậm `#0A1F38` 10px, trong là đường kem `#F4EFE2` 6px rồi đường đỏ `#E23A2A` 3px; 4 đinh tán tròn kem.
- Chữ lớn vàng `#FFD23F` / `#F2B705`; viền trong đỏ `#E23A2A` 6px, viền ngoài kem `#F4EFE2` 10px; bóng đổ 3 lớp lệch xuống-phải: đỏ đậm `#B62A1C` (6px), nâu đỏ `#7A1D14` (12px), gần đen `#5C140D` (18px).
- Chữ script: `'Lobster'` 150px, trắng kem `#F4EFE2`, viền đỏ `#E23A2A`, bóng đỏ đậm, nghiêng −6°.
- Dòng lớn 1: `'Alfa Slab One'` 128px (slab bầu). Dòng lớn 2: `'Anton'` 220px (poster hẹp cao). Không dùng font khác cho chữ lớn.
- Dòng đầu và chân: `'Be Vietnam Pro'` 800/700 40px kem, giãn chữ 10px/4px; 2 tam giác vàng nhỏ hai bên dòng đầu.
- Hai gạch ngang vàng `#FFD23F` lệch nhau dưới góc trái (nét cọ thử).
- Giọt sơn: vệt dọc vàng bo tròn đầu, có vệt sáng trắng mảnh, đáy giọt tròn phồng; 3–5 giọt dưới dòng lớn 2.
- Cọ: cán gỗ nâu `#8A5A2B` (đoán), khâu bạc `#C9CED6`, đầu lông nâu đen chấm sơn vàng.
- Mái hiên: sọc xanh lá `#1F8A4C` và kem `#F4EFE2`, mép dưới lượn sóng; dưới cùng nền tối `#2A211A`.

## Chuyển động

- Chữ luôn hiện THEO cọ (mask theo đường đi), không fade, không bật scale.
- Thứ tự lớp cho mỗi chữ lớn: thân vàng → viền đỏ → viền kem → bóng 3 lớp đổ ra.
- Cọ di chuyển nhanh–chậm như tay người: tăng tốc giữa nét, chậm ở cuối, nhấc lên giữa các chữ cái (cung nhỏ).
- Không bao giờ đứng im: dây điện võng lắc rất nhẹ, giọt sơn dài dần, biển đung đưa sau 5,6s.
- Camera đứng yên, có thể đẩy vào 3% trong 0–5s rồi giữ.

## Đừng làm

- Đừng làm chữ phẳng một màu; luôn có viền kép và bóng 3 lớp.
- Đừng hiện chữ bằng fade hay gõ máy; phải theo đầu cọ.
- Đừng dùng font ngoài Lobster / Alfa Slab One / Anton / Be Vietnam Pro.
- Đừng để giọt sơn rơi ra ngoài biển hay che dòng chân.
- Đừng đặt tên quán, số điện thoại, giá thật trên biển.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-saigon-sign-paint.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/140.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 140](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/140.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
