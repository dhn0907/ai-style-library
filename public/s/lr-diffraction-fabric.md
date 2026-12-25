> **Tên tiếng Việt:** Tà áo tím ánh cầu vồng
>
> **Lời tả:** Hai tà áo dài tím uốn thành chữ S trên nền vàng chanh, mặt vải loang ánh cầu vồng như mặt đĩa, thẻ màu bay vào.
>
> **Từ khóa:** áo dài, cầu vồng, ánh kim, thời trang, tím Huế, bảng màu, vải lụa, hiện đại

# Tà áo tím ánh cầu vồng (`lr-diffraction-fabric`)

**Diffraction Áo Dài** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Hai tà áo dài tím uốn thành chữ S trên nền vàng chanh, mặt vải loang ánh cầu vồng như mặt đĩa, thẻ màu bay vào.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Bold fashion spot on a flat acid-lime background. A purple áo dài on an invisible mannequin; its two long panels float and curl into an S shape, and the silk shimmers with rainbow diffraction bands like the back of a compact disc, moving as it folds. Solid colour swatch cards with small labels fly in and line up. A sweep of the fabric splits a beam of white light into a spectrum that uncovers the headline. High contrast, crisp edges, elegant black serif.
```

Ví dụ chủ đề: Bảng màu áo dài Tết năm nay.

## Hợp với

- Bộ sưu tập thời trang
- Bảng màu mới
- Ra mắt vải, lụa

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền: vàng chanh phẳng `#E8F04A`, góc dưới phải ngả `#D7E23A`; không hoạ tiết, chỉ 1 vệt bóng mềm tĩnh dưới tà áo.
- Tà áo dài: lụa tím Huế gốc `#5B2A86`, sáng `#8A55C2`, tối `#2E1248`. Mặt lụa phủ các sọc quang phổ song song rất mảnh (8–14px) chạy theo chiều dọc tà; màu sọc là phổ đỏ `#FF3B3B` → cam `#FF9A2E` → vàng `#FFE14A` → lục `#3BE07A` → lam `#2FB8FF` → chàm `#4A5BFF` → tím `#B04AFF`, cường độ chỉ hiện mạnh ở chỗ tà cong (độ uốn lớn) và gần như tím trơn ở chỗ phẳng.
- Dáng áo dài đúng kiểu Việt (vẽ 1 dáng người mặc, cắt khung ở cằm, không vẽ mặt): thân áo ôm từ cổ đứng thấp tới eo, tay áo dài tới cổ tay; từ eo trở xuống **tà trước buông ở phía trước, tà sau buông ở phía sau**, mỗi tà là một dải vải riêng rộng bằng thân, dài tới mắt cá. Chữ S tạo ra do gió thổi tà trước lượn sang một bên và tà sau lượn sang bên kia, như hai dải cờ bay song song — hai tà KHÔNG quấn chéo nhau, không quấn quanh chân, không thắt nút.  Tà xẻ cao tới eo hai bên hông; bên trong lộ ống quần lụa trắng ngà `#F6F2EA` rộng. Không xẻ đùi kiểu sườn xám, không cúc vải hình nút thắt Tàu, không hoạ tiết rồng phượng.
- Thẻ swatch: kiểu sổ mẫu thời trang, chữ nhật đứng 200×300px, ô màu chiếm 70% trên, phần dưới trắng `#FFFFFF` có mã + nhãn; bóng đổ cứng mảnh `rgba(40,20,60,.25)` lệch (0,8).
- Bảy dải sáng: chùm sáng xoè hình quạt hẹp từ điểm tia trắng chạm mép tà, màu chuyển liên tục mềm như quang phổ qua lăng kính (không phải 7 sọc phẳng kiểu lá cờ), tổng bề dày ≤ 22% chiều cao khung, có độ trong 0,85.
- Chữ: tiêu đề `'Playfair Display'` 900 in thường, 96px, chữ tím đậm `#2E1248` đặt ngay trên nền vàng chanh phía trên chùm sáng (không viền nét, không đặt chữ trắng lên sọc màu); nhãn bộ sưu tập `'Manrope'` 800 giãn chữ 8px tím `#2E1248`; mã swatch `'Barlow Condensed'` 800; nhãn swatch `'Be Vietnam Pro'` 700 tím đậm ≥ 34px, thẻ rộng ≥ 220px.
- Điểm loá: 3–5 sao 4 cánh trắng nhỏ lấp lánh trên mép tà.

## Chuyển động

- Tà áo không bao giờ đứng im: sóng dọc tà (2 bước sóng trên chiều dài), tốc độ pha 0,6 chu kỳ/giây; tà sau lệch pha 0,35 so với tà trước.
- Màu sọc phụ thuộc độ cong cục bộ + góc nhìn, nên khi tà lượn màu tự chạy; không tô màu theo thời gian độc lập.
- Mỗi ~0,55s một swatch mới trước 3,6s.
- Chuyển động mềm, sang: outCubic/outBack nhẹ, không rung lắc, không camera shake.
- Camera đứng yên; nền không đổi.

## Đừng làm

- Đừng vẽ sườn xám/xường xám (xẻ đùi, áo ngắn không quần, cúc thắt nút Tàu) hay hoạ tiết rồng phượng: phải là áo dài hai tà dài trên quần trắng rộng.
- Đừng để hai tà quấn chéo nhau thành hình số 8 hay xoắn quanh chân.
- Đừng tô cầu vồng phẳng cả tà: quang phổ chỉ mạnh ở chỗ cong, chỗ phẳng là tím Huế.
- Đừng thêm mặt người, nón lá hay cảnh Huế có thật làm nền; nền phẳng vàng chanh.
- Đừng dùng tên hãng thời trang, logo hay mã màu thương mại có thật trên swatch.
- Đừng dùng blur, bloom, `mix-blend-mode` toàn khung theo t.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-diffraction-fabric.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/164.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 164](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/164.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
