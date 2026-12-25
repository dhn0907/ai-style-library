> **Tên tiếng Việt:** Món đồ 3D bóng đổi màu trên bục
>
> **Lời tả:** Món đồ 3D bóng loáng như nhựa xoay trên bục tròn, đổi ba màu kéo theo cả nền, rồi giá và nút mua đập xuống.
>
> **Từ khóa:** sản phẩm 3D, bục tròn, đổi màu, nhựa bóng, bán hàng, giảm giá, quảng cáo, thương mại điện tử

# Món đồ 3D bóng đổi màu trên bục (`lr-toy-podium-3d`)

**Glossy 3D Toy on a Podium** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Món đồ 3D bóng loáng như nhựa xoay trên bục tròn, đổi ba màu kéo theo cả nền, rồi giá và nút mua đập xuống.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Vertical product ad in clean soft 3D. One glossy, rounded, toy-like product drops with a squash onto a white round podium against a seamless single-colour backdrop. A small colour selector switches through three colours, and product, backdrop and light all change together. Soft studio reflections, soft contact shadow, drifting bokeh. Heavy condensed headline at the top; at the end the old name is struck out, a big offer word slams in with a round badge and a button. Snappy, bouncy timing.
```

Ví dụ chủ đề: Bình giữ nhiệt có ba màu mới.

## Hợp với

- Giới thiệu sản phẩm nhiều màu
- Video chốt giá, khuyến mãi
- Ra mắt món mới

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền là gradient toả tròn theo màu biến thể, sáng ở giữa sau sản phẩm, đậm ra 4 góc:
  - hồng: giữa `#FDEAF2` → góc `#F6B8D3`
  - bạc hà: giữa `#E6FBF1` → góc `#A9EFD2`
  - tím: giữa `#EEE8FF` → góc `#C3B5F5`
- Màu cố định: chữ tối/nút `#1C1838` (xanh đen ngả tím), hồng đỏ nhấn `#D6175F` (từ 2 tiêu đề, huy hiệu %, viền bóng của giá mới), xám giá cũ `#4A4560`, trắng `#FFFFFF`.
- Màu sản phẩm theo biến thể: hồng `#EC6FA0`/`#F7C4D9`, bạc hà `#5EDCAE`/`#D3F6E7`, tím `#8C6CE8`/`#D9CFFA`. Mặt đệm tai luôn là màu nhạt, vỏ là màu đậm, khung kim loại bạc `#C9CBD6`.
- Chất liệu 3D: nhựa bóng mềm như đồ chơi (clay/vinyl), cạnh bo tròn dày, có phản chiếu trắng mờ, bóng đổ mềm xuống bục.
- Bục: hình trụ trắng ngà `#F4F2F8`, có 1 sọc ngang màu đậm của biến thể cách mép trên ~25% chiều cao bục, mặt trên có viền bạc mảnh.
- Font: tiêu đề và giá là sans tròn rất đậm (`'Baloo 2'` 800); nhãn nhỏ và số đếm ngược là monospace đậm (JetBrains Mono 700 / Space Mono 700), nhãn giãn chữ 0,15em.
- Giá mới có bóng đổ cứng lệch xuống-phải ~6px màu `#D6175F` (kiểu chữ 2 lớp).
- Luôn có: các đốm bokeh tròn trắng mờ (opacity 0,2–0,4, đường kính 3–8% chiều rộng) rải 2 bên mép, trôi chậm.
- Hạt trang trí: sao 4 cánh nét mảnh màu `#1C1838`/trắng quanh sản phẩm khi đổi màu; pháo giấy hình chữ nhật nhỏ nhiều màu (hồng, xanh ngọc, tím, vàng `#F2C94C`) khi chốt giá.

## Chuyển động

- Mỗi 0,8–1,2s có một sự kiện lớn: rơi → bật chấm → đổi màu → đổi màu → đập giá → nút.
- Sản phẩm không bao giờ đứng im: luôn lơ lửng nhấp nhô ±1% khung và xoay chậm quanh trục dọc.
- Bokeh trôi và đồng hồ đếm ngược chạy suốt video.
- Đổi màu là đổi cứng cả cảnh (nền + vật + bục + chấm) cùng một khung, kèm hạt sao che chỗ đổi.
- Easing: spring có nảy cho mọi thứ bật vào; giá mới là cú đập mạnh nhất video.
- Camera đứng yên, nhìn hơi từ trên xuống (~10°). Không cắt cảnh.

## Đừng làm

- Đừng dùng ảnh chụp sản phẩm thật hay vật thể phẳng 2D: phải là khối 3D bóng mềm.
- Đừng đổi màu nền mà không đổi màu sản phẩm và sọc bục (3 thứ luôn cùng một biến thể).
- Đừng hiện giá mới ngay từ đầu; giá mới phải đập vào sau khi xem hết 3 màu.
- Đừng dùng font mảnh hay có chân; giá phải là chữ tròn rất đậm có bóng hồng đỏ lệch.
- Đừng để đồng hồ đếm ngược đứng yên.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-toy-podium-3d.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/016.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 016](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/016.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
