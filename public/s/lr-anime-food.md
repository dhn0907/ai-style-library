> **Tên tiếng Việt:** Món ăn anime lấp lánh
>
> **Lời tả:** Cận cảnh bát nước dùng vẽ kiểu anime vàng óng, mỡ hành lấp lánh, đũa gắp lên bốc hơi rồi lùi ra quán đêm.
>
> **Từ khóa:** món ăn, anime, bát mì, lấp lánh, nóng hổi, đũa gắp, quán ăn, ẩm thực, thèm ăn

# Món ăn anime lấp lánh (`lr-anime-food`)

**Sparkling Anime Food** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Cận cảnh bát nước dùng vẽ kiểu anime vàng óng, mỡ hành lấp lánh, đũa gắp lên bốc hơi rồi lùi ra quán đêm.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Appetising food in high-detail anime background style. Extreme close-up of a blue-and-white bowl: golden glossy broth with round oil highlights, bright toppings, curling steam and small star sparkles. Chopsticks lift the noodles in slow motion and droplets shine. Then the camera pulls back to a cosy night eatery with red lanterns and a dark wooden table. Warm orange light, painted textures, rich saturated colours. A red ribbon with the dish name lands at the end.
```

Ví dụ chủ đề: Bát bún bò đầu tiên của ngày mưa.

## Hợp với

- Quán ăn, món mới
- Review đồ ăn không cần quay thật
- Mở đầu video ẩm thực

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Kiểu minh hoạ anime (cảm hứng phim hoạt hình Nhật vẽ tay / food anime): nét viền mảnh nâu đậm, tô cel 2–3 tông, cộng highlight trắng mạnh và đốm sáng.
- Nước dùng: hổ phách `#E0A050` → cam mật `#C87A30` ở rìa, có vệt phản chiếu trắng ngang và vòng gợn đồng tâm; đốm mỡ là vòng tròn vàng nhạt viền cam; hàng trăm đốm lấp lánh sao 4 cánh trắng-vàng `#FFF4C0`.
- Thịt bò: đỏ hồng `#C8505A`/`#A83A48` có vân trắng, mép nâu `#8A5A50` khi chín. Rau: xanh lá `#3FA040` có gân sáng, chanh `#9AD040`, ớt đỏ `#D02A2A`, hành lá tròn xanh, hoa hồi nâu đậm.
- Sợi phở: trắng ngà trong mờ, phát sáng vàng `#FFF0C8`, rủ thành chùm có giọt nước.
- Tô: sứ trắng `#F2F2F0` có bóng xanh xám, hoạ tiết hoa sen + mây xanh coban `#3A5AB0`, viền miệng 2 vạch xanh.
- Hơi nóng: dải trắng mờ alpha 0,3–0,5 uốn hình S bốc lên liên tục.
- Nền: bokeh tròn lớn vàng cam `#F0C060` và xanh lục mờ, quầy gỗ nâu `#5A3420`; cảnh kết là quán đêm: tường tối xanh tím, đèn lồng đỏ `#D83A2A` sáng, dây đèn vàng, biển neon hồng/xanh mờ, bàn gỗ nâu đậm `#3A2418` có vân.
- Tia sáng toả (god ray) trắng từ sau chùm sợi phở khi nhấc.
- Chữ: tên quán sans đậm nghiêng (`'Baloo 2'` 800 + `transform: skewX(-10deg)`; Be Vietnam Pro không có 900/italic) vàng `#F5C842` viền nâu, trên vệt cọ đỏ `#C0222A` mép xơ; câu chuyện serif (`'Lora'` 600) kem `#F2E6D0` kẹp 2 gạch mảnh; dòng thông tin sans nhỏ (`'Be Vietnam Pro'` 600, ≥ 32px) trong viên thuốc viền vàng mảnh nền nâu đen alpha, có icon đèn lồng đỏ.

## Chuyển động

- Hơi nóng bốc lên liên tục suốt video (3–5 dải uốn S, mỗi dải chu kỳ ~2,5s).
- Đốm lấp lánh trên nước nhấp nháy không ngừng (20–40 sao, mỗi sao sáng 300ms).
- Camera: 0–4s đẩy vào rất chậm (~4%); 4–5s ngước theo đũa; 5–5,5s lùi nhanh ra toàn cảnh; sau đó đứng yên.
- Vật rơi có xoay + tốc độ tăng (ease-in), chạm nước tạo splash + gợn sóng.
- Không cắt cảnh; chuyển từ cận sang toàn bằng một cú lùi máy liền.
- Chữ vào mềm (fade/trượt 200–300ms), không nảy, trừ vệt cọ quét nhanh.

## Đừng làm

- Đừng vẽ phẳng không có highlight; nước dùng phải lấp lánh và có phản chiếu.
- Đừng để món ăn đứng im; hơi nóng và đốm sáng phải chạy mọi khung.
- Đừng dùng ảnh chụp thật hoặc 3D bóng nhựa; phải là minh hoạ anime nét mảnh.
- Đừng đặt chữ đè lên món ở phần cận cảnh; chữ chỉ ở cảnh kết dưới tô.
- Đừng cắt cảnh giữa cận và toàn; phải lùi máy liền.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-anime-food.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/053.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 053](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/053.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
