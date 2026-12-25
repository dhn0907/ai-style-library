> **Tên tiếng Việt:** Bóng bay xoắn thành nhân vật
>
> **Lời tả:** Chú cá sấu ghép từ bóng bay xoắn đứng giữa phòng hồng, thân bóng căng phản sáng, bóng bay nhỏ bay lên.
>
> **Từ khóa:** bóng bay, bóng xoắn, dễ thương, 3D, sinh nhật, cá sấu, vui nhộn, trẻ em

# Bóng bay xoắn thành nhân vật (`lr-balloon-twist`)

**Twisted Balloon Characters** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Chú cá sấu ghép từ bóng bay xoắn đứng giữa phòng hồng, thân bóng căng phản sáng, bóng bay nhỏ bay lên.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Cute 3D world where every character and prop is made of twisted modelling balloons: long latex segments with pinched joints, visible knots, tight glossy highlights and slightly see-through edges. A green balloon animal with googly eyes and a red bow stands in a soft pink studio room, a pump and spare balloons on a turquoise balloon table. Movements squeak, bounce and wobble; one balloon inflates and twists into a new object. Chunky yellow numbers and speech bubble.
```

Ví dụ chủ đề: Tiệm bánh sinh nhật giao trong 2 giờ.

## Hợp với

- Sản phẩm trẻ em, tiệc sinh nhật
- Quảng cáo vui, dễ nhớ
- Giải thích nhẹ nhàng

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Phòng studio hồng phấn `#F2C6CC` (tường) và `#EEBFC6` (sàn), không có góc tường rõ, ánh sáng mềm tán rộng, bóng đổ dưới vật rất mờ. Vài sợi dây treo trắng mảnh từ trên xuống; cuối video có bóng bay tròn treo ở mép trên (be `#E8C89A`, trắng `#F2EEEE`, tím `#B89AD8`).
- Mọi vật là bóng bay cao su: hình xúc xích/giọt dài nối khúc, bề mặt bóng loáng có điểm phản sáng trắng lớn, hơi trong ở rìa (subsurface), nút buộc nhỏ ở đầu.
- Khủng long: xanh lá tươi `#3FD13A` (bóng) với bụng vàng chanh `#E6F070`, răng là bóng trắng nhỏ, lưỡi hồng `#F07AA0`, nơ đỏ `#D41E2A` hai quả tròn, mắt to trắng đồng tử đen, lông mày xanh đậm `#1F8A2A`, mi viền xanh đậm.
- Ghế bóng: xanh ngọc `#3EC8D8`. Cột biểu đồ: xanh dương `#2E50D0` → `#4A78E0` → `#7AA0EC`, cột cuối cam `#F2A93A`. Cây chậu: lá xanh ngọc `#3FBF9A`, chậu cam đất `#E88A5A`. Nhà: mái đỏ `#E8323A`, thân trắng kem, cửa cam. Bóng hạt (confetti tròn) nhiều màu tươi.
- Chữ: sans tròn siêu đậm có viền (`'Baloo 2'` 800): trắng viền nâu tím `#4A2A3A` dày + bóng đổ; cụm nhấn vàng `#F7C82E`. Dòng 2 của bóng thoại ("GIẢM!") xanh lá viền đen. Con số vàng cam gradient `#FFD84A`→`#F2A41E` viền nâu, có quầng sáng vàng phía sau. Chữ tượng thanh trắng viền nâu nhỏ, nghiêng.
- Nhãn thương hiệu: viên thuốc trắng viền đen 3px, icon tròn xanh lá, chữ đen in hoa giãn chữ. Nút CTA: viên thuốc vàng `#F7C82E` gradient, viền nâu đậm, chữ nâu đậm, icon tròn đen mũi tên trắng.

## Chuyển động

- Nhân vật không bao giờ đứng im: thở (scale thân ±1,5%, chu kỳ 1,2s), lắc đuôi, chớp mắt mỗi ~2s.
- Mọi vật bóng bay chuyển động có "độ nảy cao su": overshoot 10–15% rồi dao động tắt dần (spring stiffness thấp, damping vừa).
- Camera: đứng gần cố định, có trôi nhẹ ngang/đẩy vào ~3% theo hành động; không cắt cảnh.
- Chữ UI pop-in có nảy; không fade chậm.
- Mỗi ~0,5s có một biểu cảm hoặc vật mới.

## Đừng làm

- Đừng làm nhân vật bằng vật liệu mờ/đất sét; phải là bóng cao su bóng loáng có phản sáng.
- Đừng đổi nền khỏi hồng pastel trơn hoặc thêm chi tiết phòng thật.
- Đừng để nhân vật đứng im hay chuyển động cứng không nảy.
- Đừng làm con số phẳng nhỏ; phải vàng cam viền nâu có quầng sáng.
- Đừng để câu chơi chữ không liên hệ tới điểm yếu nhân vật.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-balloon-twist.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/050.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 050](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/050.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
