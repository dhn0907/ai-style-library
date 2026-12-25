> **Tên tiếng Việt:** Khung cửi dệt từng hàng sợi
>
> **Lời tả:** Khung cửi dệt từng hàng sợi xanh đỏ vàng, dải vải hoa văn dài dần rồi quấn thành chiếc khăn trên ma-nơ-canh.
>
> **Từ khóa:** dệt vải, khung cửi, thổ cẩm, khăn, hoa văn, thủ công, thời trang, sợi

# Khung cửi dệt từng hàng sợi (`lr-weaving-loom`)

**Weaving Loom Pattern** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Khung cửi dệt từng hàng sợi xanh đỏ vàng, dải vải hoa văn dài dần rồi quấn thành chiếc khăn trên ma-nơ-canh.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
A wooden loom seen from the front. Rows of thread in green, gold, red and black lock into place one by one with a steady beat, building bold geometric blocks in the style of a woven festival cloth. Threads have thickness and tiny shadows. When the strip is long enough, strips join side by side into fabric, and the fabric wraps around a tailor’s mannequin as a finished scarf in a dim shop with shelves of folded cloth. Rhythmic, tactile, proud.
```

Ví dụ chủ đề: Chiếc khăn dệt trong bảy ngày.

## Hợp với

- Thời trang, vải, làng nghề
- Kiên trì từng chút một
- Quy trình làm ra sản phẩm

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền: nâu gỗ tối `#3A2A1E` giữa → `#1A120C` ở mép (vignette tròn). Phẳng, chỉ có gradient.
- Màu sợi (bão hoà, ấm): vàng nghệ `#D9B020`, xanh lá `#1E8A3A`, đỏ thẫm `#B8202E`, đen `#141010`, tím `#5A3A8A`, xanh lam điểm `#2A4AA0`. Mỗi sợi có sắc độ sáng/tối lệch ±10% để thấy "từng sợi".
- Chất vải: mọi mảng màu được dựng bằng các mũi dệt li ti: mũi hình chữ nhật dọc ~3×6px xếp lưới, giữa các mũi có khe tối 1px; cột sợi dọc thấy rõ trên khung cửi.
- Hoạ tiết dải kente: các khối nối tiếp nhau dọc dải: sọc dọc (2–3 màu), bàn cờ ô nhỏ, lưới ô vuông đen viền đỏ, ô trám đồng tâm (tím/xanh/đỏ), mũi tên zigzag. Mỗi khối cao 6–15% dải, ranh giới khối là đường đen mảnh.
- Khung cửi: thanh gỗ tròn nâu sáng `#8A5A34` có highlight dọc, 2 cột đứng 2 bên + 3–4 thanh ngang.
- Cảnh cuối: kệ gỗ mờ (blur ~6px) với các cuộn vải nằm ngang nhiều màu (xanh lam, cam, xám bạc, tím, đỏ, xanh lá, vàng); ma-nơ-canh thân kem `#E8E2D0` đổ bóng mềm, cột đỡ đen; mũ cử nhân đen `#1A1A1A` có tua vàng `#E8B820`; khăn có tua rua vàng ở đầu vạt.
- Chữ: sans đậm trắng (`'Manrope'` 700–800) trên hộp đen bán trong `#141414` 85%, viền trái vàng `#E8B820` dày 6px; dòng phụ vàng nhạt `#F2D27A` `'Manrope'` 500.
- Ánh sáng: một vùng sáng mềm giữa khung, không bóng gắt.

## Chuyển động

- Cảnh khung cửi: luôn có hàng sợi mới; chuyển động nhịp đều như máy.
- Ba cảnh nối bằng cắt thẳng hoặc dịch camera, không fade chậm.
- Vật rơi vào (dải, khăn) dùng ease-out có chút vượt và đung đưa tắt dần, không nảy mạnh.
- Cảnh kết đứng yên; chỉ tua mũ và tua rua khăn đung đưa rất nhẹ.
- Một dải hoạ tiết không bao giờ đổi hoạ tiết sau khi xuất hiện.

## Đừng làm

- Đừng tô mảng màu phẳng trơn: mọi vải phải thấy lưới mũi dệt.
- Đừng dùng màu pastel hay neon; giữ vàng–xanh lá–đỏ–đen–tím ấm.
- Đừng cong vênh dải vải theo lối 3D mềm trong cảnh dải; dải luôn thẳng đứng.
- Đừng đặt chữ ở cảnh khung cửi hay cảnh dải.
- Đừng làm nền kệ vải sắc nét tranh chấp với khăn.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-weaving-loom.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/085.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 085](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/085.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
