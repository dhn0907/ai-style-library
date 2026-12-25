> **Tên tiếng Việt:** Mực từ bò trong mê cung
>
> **Lời tả:** Chất lỏng đen dựng gai tua tủa tràn vào mê cung trắng, vạch sáng xanh dẫn đường từ đầu này sang đầu kia.
>
> **Từ khóa:** mực từ, nam châm, mê cung, chất lỏng đen, gai nhọn, khoa học, tìm đường, bảo mật

# Mực từ bò trong mê cung (`lr-ferrofluid-maze`)

**Ferrofluid Maze** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Chất lỏng đen dựng gai tua tủa tràn vào mê cung trắng, vạch sáng xanh dẫn đường từ đầu này sang đầu kia.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Top view of a clean white maze box under bright neutral light. Glossy black ferrofluid creeps through the corridors, its surface bristling into sharp magnetic spikes that lean toward a hidden moving magnet. It fills dead ends and shrinks back, while a thin cyan line traces the correct route from a blue marker to a red one. Pure white, black and one glowing accent. Precise shadows, liquid highlights, heavy black sans-serif headline above.
```

Ví dụ chủ đề: Đường ngắn nhất để ra khỏi nợ.

## Hợp với

- Tìm lối ra cho một vấn đề
- Bảo mật, công nghệ
- Thí nghiệm khoa học lạ mắt

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền `#EEF0F4`; bảng mê cung trắng `#FBFBFD` bo 28px, bóng đổ mềm xanh than `rgba(20,30,60,.15)` lệch xuống 16px; chấm lưới `#DFE3EA` ở giao điểm.
- Mê cung: lưới 9 cột × 10 hàng, ô 100px; tường là thanh bo tròn `#AAB3C3` dày 18px, bóng `rgba(40,50,80,.22)` lệch xuống 5px, viền sáng trắng 4px phía trên trái (tường nổi nhẹ). Sinh bằng DFS seed cố định.
- Mực từ: đen bóng gradient `#1A1B22` → `#050507`; phản chiếu softbox: 10–14 đốm sáng mờ xanh trắng `rgba(170,185,220,.28)`; viền sáng mảnh trắng xanh `rgba(235,240,255,.85)` ở mép trên trái; bóng đổ dưới.
- Gai: hình gai nhọn cong, gradient ngang thân xám `#3A3D4A` → đen `#0A0A0D` → `#000`, 1 vệt sáng mảnh trắng dọc sống gai. Trước 5,9s gai dựng toả ra ngoài (nhìn từ trên thấy hình sao); sau 5,9s gai nằm rạp cùng hướng (chéo xuống phải), xếp đều như lông chải.
- Nhân vật: giọt mực to ~120×100px có 2 mắt trắng elip đồng tử đen.
- Nam châm: tròn r 26 xanh dương `#2F6BFF` có múi đỏ `#E5242B`, chữ cực trắng mono, quầng xanh; cung từ trường nét mảnh có mũi tên. Đường sức từ: nét đứt xanh `rgba(47,107,255,.35)` cong ngang bảng.
- Đường tắt: vệt rộng 46px xanh lơ `rgba(126,240,255,.35)` + nét đứt xanh lơ đậm `#18C8E0` 10px; đích là tròn xanh lơ r 30 có ngôi sao trắng vẽ bằng path.
- Mảnh vụn: chấm xám nhạt `#CFD5DF` nơi tường bị đẩy mở.
- Chữ: tiêu đề `'Montserrat'` 900, ~98px, đen `#0B0B0E`, letter-spacing −2px, canh trái; dòng 2 đỏ `#E5242B`. HUD mono `'JetBrains Mono'` 700, 26px; chỉ báo cực: 2 tròn N đỏ / S xanh nối bằng mũi tên 2 chiều vẽ path. Thẻ dưới: khối đen bo 22px, nhãn mốc mono đỏ `#FF5A5F` có tia sét vẽ path, câu `'Montserrat'` 800 trắng, số chốt mono xanh lơ `#7EF0FF`.

## Chuyển động

- Gai không bao giờ đứng im: dao động nhẹ độ dài ±8% và góc ±4° theo sin có pha riêng, trước và sau đảo cực.
- Lớp mực phủ là chất lỏng: mép gợn sóng chậm, mở ô bằng bắn tóe (giọt văng ra rồi co về), không biến mất cứng.
- Đảo cực là thay đổi toàn cục duy nhất, lan như sóng từ vị trí giọt.
- Camera nhìn thẳng từ trên, đứng yên; giật nhẹ 1 lần ở 5,9s.

## Đừng làm

- Đừng vẽ mực từ thành hình đen phẳng không bóng; phải có phản chiếu softbox và viền sáng.
- Đừng để gai đứng im hoặc mọc lộn xộn vô hướng; hướng gai luôn theo từ trường.
- Đừng dùng nền tối cho bảng; mê cung trắng sạch, chất lỏng đen là tương phản chính.
- Đừng để đường tắt hiện trước 5,9s.
- Đừng chạy metaball/gai full độ phân giải bằng canvas2d từng pixel mỗi khung.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-ferrofluid-maze.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/135.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 135](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/135.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
