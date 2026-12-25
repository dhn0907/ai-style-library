> **Tên tiếng Việt:** Thạch dẻo trong suốt nảy rung
>
> **Lời tả:** Vòng kẹo phủ đường, khối thạch và gấu dẻo trong suốt rơi xuống sàn gương tím, nảy và rung bần bật.
>
> **Từ khóa:** kẹo dẻo, thạch, gấu dẻo, trong suốt, nảy, rung, đồ ăn vặt, 3D, ngọt ngào

# Thạch dẻo trong suốt nảy rung (`lr-gummy-jelly`)

**Bouncy Gummy Jelly 3D** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Vòng kẹo phủ đường, khối thạch và gấu dẻo trong suốt rơi xuống sàn gương tím, nảy và rung bần bật.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Playful 3D candy scene. Translucent jelly cubes, gummy bears and a big sugar-coated ring fall onto a purple-pink mirror floor, squash, bounce and wobble with believable jelly physics. Light passes through the candy and glows at the thin edges; tiny sugar crystals sparkle. Saturated red, lime, violet and blue. Seamless gradient background, clear reflections, low close camera. The brand name in glossy rounded letters wobbles in the same way.
```

Ví dụ chủ đề: Hộp kẹo dẻo vị trái cây mới.

## Hợp với

- Kẹo, đồ ăn vặt, trà sữa
- Quảng cáo màu sắc cho giới trẻ
- Mở đầu vui mắt

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền: tím lavender `#B488E0` (trên) → hồng tím sáng `#E8A8EC` (sau vật hero, quầng sáng) → tím đậm hơn `#9A6AD0` ở sàn; không có đường chân trời rõ, sàn và tường liền mạch (cyclorama) có sương mờ.
- Sàn: mặt bóng như gương mờ, phản chiếu mọi vật lật ngược với độ mờ tăng dần ra xa (opacity ~0,5, blur nhẹ).
- Kẹo dẻo (vật liệu chung): trong suốt có tán xạ dưới bề mặt (subsurface), viền sáng hơn, lõi màu đậm, highlight trắng nhỏ sắc, rìa hơi phát sáng.
- Bảng màu kẹo: xanh chanh `#B8F040`, tím `#7A4AE0`, đỏ hồng `#F0305A`, cam `#F08A40`, hồng đậm `#F04A8A`.
- Khối thạch: lập phương bo góc lớn, vỏ trong nhạt, lõi màu đậm mờ (như thạch lồng thạch).
- Gấu dẻo: hình gấu chuẩn (đầu tròn tai tròn, tay chân mập), trong suốt.
- Vòng hero: donut dày màu đào-cam `#F27A5A` → `#F0A070`, phủ đầy hạt đường trắng-kem li ti nổi.
- Hạt sáng: vài đốm trắng nhỏ trôi.
- Chiều sâu: DOF nhẹ, vật xa mờ hơn.
- Nhãn góc: pill trắng `#FFFFFF` bo tròn, chấm tròn hồng bóng 3D, chữ in hoa tím than `#3A1A4A` sans tròn đậm (`'Nunito'` 900), giãn chữ nhẹ.
- Tên thương hiệu: chữ tròn mập (`'Baloo 2'` 800) màu mận `#8A0A3A`, viền trắng mảnh + bóng mờ tím.
- Nhãn khẩu hiệu: pill trắng, chấm tròn xanh chanh bóng, chữ tím than đậm.

## Chuyển động

- Rung lắc như thạch là luật số 1: mọi vật khi chạm, đáp, dừng đều squash & stretch rồi rung tắt dần như thạch (lò xo tắt dần, 3–4 dao động).
- Không vật nào đứng yên hoàn toàn: khi nghỉ vẫn nhún thở nhẹ ±2% scale.
- Kẹo nhỏ luôn trôi/rơi/xoay ở nền.
- Camera: trượt ngang chậm lúc đầu, 1 cú dolly lùi ở ~3s, rồi đứng.
- Không cắt cảnh. Chữ cũng nảy như kẹo.

## Đừng làm

- Đừng làm kẹo đục như nhựa; phải trong, có lõi màu và rìa sáng.
- Đừng để vật dừng cứng; mọi lần chạm phải rung lắc.
- Đừng bỏ sàn phản chiếu; nó là một nửa bố cục.
- Đừng dùng nền tối hoặc nền nhiều màu; chỉ tím → hồng.
- Đừng dùng font mảnh hay serif.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-gummy-jelly.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/067.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 067](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/067.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
