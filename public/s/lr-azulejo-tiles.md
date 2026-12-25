> **Tên tiếng Việt:** Tranh gạch men xanh Bồ Đào Nha
>
> **Lời tả:** Bức tranh ghép từ gạch men trắng xanh, cô gái đứng bên cửa sổ nhìn ra biển, gạch lật từng cột để đổi cảnh.
>
> **Từ khóa:** gạch men, xanh trắng, Bồ Đào Nha, hoa văn, cổ điển, lật ô, biển, du lịch

# Tranh gạch men xanh Bồ Đào Nha (`lr-azulejo-tiles`)

**Azulejo Blue Tiles** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Bức tranh ghép từ gạch men trắng xanh, cô gái đứng bên cửa sổ nhìn ra biển, gạch lật từng cột để đổi cảnh.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
A picture painted in cobalt blue on glazed white square ceramic tiles, like an old Portuguese azulejo wall. Visible tile grid, hand-painted brush shading in several blues only, ornate scroll border and corner rosettes, a cartouche with elegant lettering on top. Inside the frame a quiet scene: a figure at an arched window looking at the sea. To change scene, tiles flip column by column in a wave and show the next picture. Slight glaze shine, no other colours.
```

Ví dụ chủ đề: Từ khó dịch nhất trong tiếng Bồ Đào Nha.

## Hợp với

- Du lịch, văn hóa, ẩm thực
- Kể một từ, một câu nói hay
- Bộ sưu tập gốm, nội thất

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Chỉ 2 màu nền tảng: xanh cobalt `#2E4FB8` (đậm nhất `#1F3A8F`, trung `#5B78CF`, nhạt `#A9B9E8`) và trắng men `#F4F6FB`. Không màu thứ ba.
- Lưới gạch vuông phủ toàn khung: ô ~11,5% chiều rộng (~124px), khe ron 3px màu xám trắng `#D8DCE6`; mỗi viên hơi lệch sáng tối ±4% và có vệt phản chiếu men bóng xiên.
- Tranh vẽ kiểu men vẽ tay: mảng xanh có nét bút lông sọc dọc mảnh (hatching), viền nét đậm `#1F3A8F` 3–4px, sóng biển vẽ bằng hàng hình bán nguyệt lặp, sàn ô bàn cờ xanh trắng phối cảnh.
- Viền khung ngoài: dải 9% chiều rộng mỗi bên với hoạ tiết dây leo lượn sóng xanh + lá; 4 góc có ô hoa thị tròn; dải trên/dưới có hoạ tiết mây cuộn.
- Ngoài viền: hoạ tiết gạch nhỏ lặp (hoa 4 cánh) nhìn thấy ở mép.
- Ô tên: khung cuộn kiểu baroque nền trắng viền xanh, chữ serif nghiêng xanh `#3A55A8`; "(ngôn ngữ)" serif đứng nhỏ.
- Băng rôn định nghĩa: dải trắng có hai đầu xoắn, chữ serif nghiêng xanh đậm (`'Playfair Display'` italic 400 hoặc `'Lora'` italic 400).
- Ánh sáng: một vệt loé trắng (lens glint) quét qua mặt men ở cuối, các ô sáng lên ~15%.

## Chuyển động

- Chữ không đổi sau khi đã hiện; chỉ tranh bên trong đổi qua các lần lật.
- Lật gạch là chuyển cảnh duy nhất: mỗi viên lật 180° quanh trục đứng, trễ lan theo cột (sóng từ trái sang phải), gạch viền không lật.
- Giữa hai lần lật luôn có chi tiết nhỏ chuyển động: tàu trôi, chim bay, mây trôi chậm.
- Camera gần như đứng yên; có thể đẩy rất nhẹ (scale 1,00→1,02 cả video).
- Easing lật: ease-in-out (cubic), mặt gạch tối đi ~30% khi vuông góc camera.

## Đừng làm

- Đừng thêm màu ngoài xanh cobalt và trắng men.
- Đừng chuyển cảnh bằng fade/trượt; chỉ lật gạch.
- Đừng vẽ tranh mượt kiểu vector phẳng không nét: phải có hatching và viền nét bút.
- Đừng bỏ lưới ron gạch; nó phải nhìn thấy trên cả chữ và tranh.
- Đừng viết chữ sans hoặc in hoa; luôn serif nghiêng chữ thường.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-azulejo-tiles.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/031.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 031](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/031.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
