> **Tên tiếng Việt:** Trời xanh kính bóng đầu 2000
>
> **Lời tả:** Trời xanh, đồi cỏ mướt, bong bóng kính bóng loáng và chai nước trong veo như giao diện máy tính năm 2007.
>
> **Từ khóa:** trời xanh, bong bóng, kính bóng, năm 2000, tươi mát, cỏ xanh, nước, trong veo, hoài niệm

# Trời xanh kính bóng đầu 2000 (`lr-frutiger-aero`)

**Frutiger Aero Gloss** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Trời xanh, đồi cỏ mướt, bong bóng kính bóng loáng và chai nước trong veo như giao diện máy tính năm 2007.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Mid-2000s glossy optimism, the Frutiger Aero look. Bright blue sky with sun flare and fluffy clouds, saturated rolling green grass, floating soap bubbles, water droplets and a few flying leaves. The product sits in crystal glass and shiny gel shapes with strong white highlights on the upper half. Buttons are aqua capsules with inner glow. Everything clean, wet, transparent and airy. Bubbles rise and pop, light sweeps over the glass, friendly rounded lettering.
```

Ví dụ chủ đề: Nước khoáng vị chanh mới.

## Hợp với

- Đồ uống, nước, sản phẩm sạch
- Ứng dụng muốn gợi hoài niệm
- Video mùa hè

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Trời: gradient dọc xanh dương `#2E8BE0` (trên) → xanh nhạt `#A8D8F5` (ngang đồi). Mặt trời ở góc trái trên (12% ngang, 15% dọc) là quầng trắng loá với 10–14 tia sáng thẳng mảnh trắng opacity 0,3 toả ra toàn khung.
- Mây: cụm trắng bông `#FFFFFF` đáy xanh nhạt `#D8ECFA`, mềm, bóng đổ mờ.
- Đồi cỏ: 3–4 lớp đồi lượn sóng xanh lá tươi `#7ED83A` → `#3EAA2A`, có vân cỏ mịn và dải sáng; cuối video đồi hạ xuống còn 20% đáy.
- Dải sáng: 3–4 đường cong trắng mảnh bán trong suốt chạy ngang khung (như gió/sóng ánh sáng), uốn sin.
- Bong bóng kính: cầu trong suốt viền trắng-xanh, 1 highlight trắng cong ở trên-trái, đôi khi ánh cầu vồng nhẹ; cỡ 2–12% bề ngang.
- Vòng crôm: torus bạc bóng phản chiếu xanh trời, 3–4 vòng bay nghiêng.
- Lá cây: lá xanh lá `#7EDC4A` có gân sáng, bay chéo.
- Lấp lánh: sao 4 cánh trắng nhỏ rải khắp.
- Chai: thủy tinh trong, nước xanh ngọc nhạt `#8EDDEB` có bọt li ti, nắp bạc; nhãn trắng mờ bo góc, icon giọt nước xanh, tên xanh navy `#14365A` sans đậm.
- Nút kết: viên thuốc (pill) kính bóng: gradient dọc trắng `#F2FAFF` → xanh `#7CCBF2`, viền trắng sáng 3px, highlight trắng phản chiếu ở nửa trên, bóng đổ mờ xanh. Chữ tên thương hiệu navy `#0E2A50` sans tròn đậm (`'Nunito'` 800), khẩu hiệu navy nhỏ hơn.

## Chuyển động

- Mọi thứ nổi và trôi: chuyển động chủ đạo là đi lên/trôi ngang chậm, ease-in-out mềm, không có cú nảy mạnh.
- Bong bóng mới sinh ra liên tục từ dưới đáy và trôi lên suốt video.
- Vòng crôm xoay 3D chậm (1 vòng/4s), lá xoay khi bay.
- Camera: đứng gần như yên tới 5s, rồi 1 cú tilt up mượt.
- Không cắt cảnh.
- Mỗi ~0,5s có 1 sự kiện ở giai đoạn 0,5–2,5s; sau đó nhịp chậm lại để thở.

## Đừng làm

- Đừng dùng thiết kế phẳng (flat) hay màu đục; mọi thứ phải bóng, trong, có highlight.
- Đừng dùng màu tối hoặc tông ấm cam-đỏ làm nền.
- Đừng để khung trống bong bóng hoặc để các phần tử đứng yên.
- Đừng dùng font mảnh, serif hay chữ quá nhiều.
- Đừng cắt cảnh; chỉ một cú tilt up.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-frutiger-aero.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/061.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 061](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/061.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
