> **Tên tiếng Việt:** Rót kim loại nóng chảy
>
> **Lời tả:** Dòng kim loại sáng rực rót vào khuôn, tia lửa văng, chớp trắng rồi chiếc nhẫn bóng gương xoay trong bóng tối.
>
> **Từ khóa:** kim loại, nóng chảy, tia lửa, nhẫn, trang sức, chế tác, rực sáng, 3D, sang trọng

# Rót kim loại nóng chảy (`lr-molten-metal`)

**Molten Metal Pour** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Dòng kim loại sáng rực rót vào khuôn, tia lửa văng, chớp trắng rồi chiếc nhẫn bóng gương xoay trong bóng tối.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Cinematic 3D macro in darkness. A crucible tilts and white-hot liquid metal pours in a thick glowing stream into a small mould, throwing sparks and lighting the deep red workshop around it. The surface shimmers and cools from white to orange. A flash fills the frame, then the finished polished piece turns slowly above a black mirror floor with a thin rim of gold light. Heat haze, shallow focus, slow heavy motion, almost no text.
```

Ví dụ chủ đề: Chiếc nhẫn cưới được đúc thế nào.

## Hợp với

- Trang sức, đồ kim loại
- Quá trình tôi luyện, ra lò
- Hé lộ sản phẩm cao cấp

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Hai cảnh màu hoàn toàn khác nhau:
  - Xưởng (0–5,9s): tông cam hổ phách. Nền bàn gỗ nâu `#5A2A12` vân ngang, mặt bàn bắt sáng cam `#C4601E`; đen nâu `#1A0A04` ở trên cùng và các mặt khuất.
  - Kết (6,4–8s): nền gần đen `#080604`, chỉ có vàng.
- Kim loại lỏng: lõi trắng vàng `#FFF4C8`, thân vàng `#FFC23A`, rìa cam `#FF7A18`; tự phát sáng (emissive) và có bloom loang 20–40px.
- Kim loại vừa đúc trong khuôn: đỏ cam rực `#FF3A12` với quầng đỏ.
- Nhẫn thành phẩm: vàng bóng gương `#E8B84A`, vệt phản chiếu trắng kem `#FFF1C0` hình mảng cắt sắc (phản chiếu môi trường dạng "studio softbox"), bóng đen tuyền; có rim light vàng mỏng.
- Hạt: đốm lửa tròn 2–8px vàng `#FFD070` và cam `#FF8A2A`, có mờ chiều sâu (bokeh) ở hạt gần camera.
- Vật dụng (muôi, nồi, khay, khối khuôn): kim loại tối `#2A1810` cạnh bắt sáng cam, phong cách 3D bóng mượt hơi hoạt hình (không phải ảnh thật).
- Font kết: tên là serif cao, tương phản nét mạnh (`'Playfair Display'` 400–700) màu kem vàng `#F3E2B0`; câu phụ sans hình học (`'Manrope'` 400) trắng ngà `#EDE6D6`, giãn chữ 0,02em; giữa hai dòng có 1 đường kẻ vàng mảnh dài ~40% khung, mờ hai đầu.
- Độ sâu trường ảnh nông: nền phía xa và tiền cảnh luôn nhoè.

## Chuyển động

- Camera luôn trôi chậm (dolly/orbit 1–3°/s), không bao giờ đứng tuyệt đối.
- Hạt lửa bay lên chậm liên tục trong cả cảnh xưởng và cảnh kết.
- Kim loại lỏng chảy nặng, sánh: tốc độ rơi chậm hơn nước; bắn tung có giọt tròn ở đầu tia.
- Chỉ có 2 chuyển cảnh: trượt camera (2,5s) và loé trắng (5,9s).
- Chữ chỉ có ở khung kết, vào chậm (≥ 300ms), không nảy.

## Đừng làm

- Đừng để kim loại lỏng trông như nước (trong, mỏng, nhanh); phải đặc, sáng, chậm.
- Đừng thắp sáng xưởng bằng ánh trắng lạnh; mọi ánh sáng là cam ấm từ lửa.
- Đừng thêm chữ trong cảnh xưởng.
- Đừng dùng font sans đậm hay chữ màu trắng tinh cho tên thương hiệu.
- Đừng để nhẫn mờ/nhám; phải bóng gương có vệt phản chiếu sắc.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-molten-metal.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/096.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 096](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/096.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
