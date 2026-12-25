> **Tên tiếng Việt:** Hoạt hình kawaii màu kẹo
>
> **Lời tả:** Chú mèo tròn má hồng ngồi giữa phòng màu kẹo, kính lúp tròn soi vào bụng cho thấy bên trong đang có gì.
>
> **Từ khóa:** kawaii, dễ thương, mèo, màu kẹo, pastel, trẻ em, kính lúp, đáng yêu, Nhật Bản

# Hoạt hình kawaii màu kẹo (`lr-kawaii-pastel`)

**Pastel Kawaii Cartoon** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Chú mèo tròn má hồng ngồi giữa phòng màu kẹo, kính lúp tròn soi vào bụng cho thấy bên trong đang có gì.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Pastel kawaii cartoon with thick soft brown outlines and flat fills in mint, pink, cream and lavender. A round big-eyed animal with blushing cheeks sits in the centre of a tidy little room with a few cute props. A round magnifier slides in and shows a simple cute picture of what is happening inside. Tiny hearts and sound words float around. Rounded chunky lettering at the top, one white pill caption at the bottom. Gentle bouncing and blinking.
```

Ví dụ chủ đề: Vì sao mèo kêu rừ rừ khi được vuốt.

## Hợp với

- Giải thích cho trẻ em, mẹ và bé
- Sản phẩm dễ thương, thú cưng
- Kiến thức đời sống nhẹ nhàng

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Minh hoạ vector phẳng kawaii, mọi hình viền nâu tím đậm `#3B2A3A` dày ~5px (ở 1080 rộng), bo tròn, đổ bóng 1 tông nhạt hơn ở mặt dưới. Không gradient trừ hiệu ứng phát sáng.
- Tường xanh bạc hà `#BFF0DC` có chấm bi hồng nhạt `#F2C9D9` lưới ~45px; sàn hồng phấn `#F7C9DA`; thảm tròn kem `#F8EFE4` viền nét đứt hồng `#E58BAA`.
- Mèo kem `#FBF1E1`, ngực trắng, sọc trán cam nhạt `#E8B48A`, tai trong hồng `#F6A8C0`, má hồng ellipse có 3 vạch, mắt tím than to có 2 đốm sáng (mở) hoặc cung "^ ^" (híp).
- Đệm tím `#B9A3F0` 2 tầng, tím đậm `#8C6FE0` cạnh dưới. Tay người da `#F2C6A8`, tay áo tím lavender `#B79CF5`.
- Từ khoá tiêu đề hồng đậm `#E0347A`; phần còn lại nâu tím `#3B2A3A`; font tròn đậm ('Baloo 2' 800).
- Nhãn kênh: viên tím `#6A4BD8` viền tối, ngôi sao vàng `#FFD23F`, chữ trắng.
- Phụ đề: hộp kem `#FFF8EE` viền nâu 4px bo tròn hoàn toàn, chữ nâu tím đậm sans tròn (Nunito 800), từ đang đọc có nền hồng nhạt `#F8C6DA` (highlight chạy theo từ).
- Kính lúp: vòng tròn hồng có các vòng đồng tâm hồng đậm dần ra ngoài + lõi vàng cam phát sáng, viền nâu; đường nối nét đứt nâu từ 1 vòng tròn nhỏ trên ngực mèo; nhãn tên trong viên kem viền nâu.
- Hiệu ứng rung: các vạch cong dọc 2 bên mèo màu tím/hồng nhạt; tim hồng `#F0507E`, sao lấp lánh 4 cánh nâu, dấu cộng xanh lá `#7BD88F` cho ý "chữa lành".

## Chuyển động

- Mèo luôn có chuyển động: thở (scaleY 1↔1,02 chu kỳ 2s), đuôi vẫy, rung khi kêu.
- Tim, sao, dấu cộng, chữ tượng thanh liên tục nổi lên quanh mèo rồi mờ (mỗi 0,2–0,3s một cái) từ 1s trở đi.
- Mọi phần tử vào bằng pop có overshoot (easeOutBack); không trượt phẳng.
- Phụ đề: hộp giữ nguyên, chữ đổi theo câu; highlight hồng nhảy theo từ đang đọc.
- Camera đứng yên; đạo cụ nền (cửa sổ, tranh) lắc nhẹ ±1°. Không cắt cảnh.

## Đừng làm

- Đừng dùng màu đậm/tối hay đen thuần; viền là nâu tím, nền pastel bạc hà + hồng.
- Đừng bỏ viền dày; nét mảnh sẽ mất chất kawaii.
- Đừng để nhân vật đứng im lâu hơn 0,5s.
- Đừng đặt chữ phụ đề trần trên nền; luôn trong hộp kem bo tròn.
- Đừng dùng hình vẽ giải phẫu thật; bộ phận bên trong phải là đồ vật dễ thương có mặt cười.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-kawaii-pastel.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/008.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 008](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/008.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
