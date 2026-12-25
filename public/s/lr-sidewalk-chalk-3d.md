> **Tên tiếng Việt:** Phấn vỉa hè 3D đánh lừa mắt
>
> **Lời tả:** Hình vẽ phấn trên vỉa hè xám, nhìn đúng góc thì cột biểu đồ như mọc lên khỏi mặt đất, cạnh đó là dấu chân đứng xem.
>
> **Từ khóa:** phấn màu, vỉa hè, 3D, ảo giác, đường phố, biểu đồ, vẽ tay, góc nhìn

# Phấn vỉa hè 3D đánh lừa mắt (`lr-sidewalk-chalk-3d`)

**3D Sidewalk Chalk Illusion** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Hình vẽ phấn trên vỉa hè xám, nhìn đúng góc thì cột biểu đồ như mọc lên khỏi mặt đất, cạnh đó là dấu chân đứng xem.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Looking down at grey pavement slabs with a phone camera. Pastel chalk draws itself on the ground, dusty and slightly uneven, at first a stretched odd shape. The camera walks round to a marked spot with chalk footprints, and from that angle the drawing snaps into a perfect 3D illusion: a pit with coloured bars rising out of the ground and a white arrow. Real chalk sticks lie beside it. Hand-written chalk lettering, daylight, small camera overlay in the corner.
```

Ví dụ chủ đề: Vẽ cái hố giữa vỉa hè cho người ta né.

## Hợp với

- Số liệu tăng trưởng
- Mẹo nhìn đúng góc
- Video đường phố, trẻ trung

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Bê tông: gradient dọc `#7C7A76` → `#A3A09A`, hạt sáng/tối li ti dày (alpha ≤ 0,14), vệt nắng ấm tròn `rgba(255,240,210,.22)` góc dưới phải; khe tấm bê tông đường nâu xám `rgba(40,38,35,.55)` 3px theo phối cảnh, ô 500 đơn vị.
- Phấn: mảng màu tô bằng nét chéo ngắn 20–80px dày 1–4px chồng lên lớp nền alpha 0,82; hạt bê tông xám `rgba(110,108,104,.25–.75)` lộ qua (chất phấn không phủ kín).
- 5 màu phấn, mỗi màu 3 sắc (mặt trước / mặt bên tối / mặt trên sáng): hồng `#FF8FB1/#D66A8E/#FFC2D4`, cam `#FFB36B/#D98A45/#FFD6A8`, vàng `#FFE66B/#D4BD42/#FFF4B0`, ngọc `#7BE0C3/#4FB89B/#BFF3E3`, xanh trời `#7CB7FF/#4F8AD6/#C2DCFF`.
- Hố: thành xa tím xám `#3A3550` có vạch gạch tím nhạt `#8C86B0`; thành bên `#2B2740`; đáy `#1D1A2C`; miệng hố viền phấn trắng 5px; quanh miệng hố là lớp phấn trắng mờ alpha 0,16 và bụi phấn chấm trắng.
- Nét viền phấn: trắng, vẽ 3 lần rung ±1,5px alpha 0,45 (nét run).
- Đạo cụ: 3 viên phấn tròn dài (hồng, xanh, vàng) có bóng đổ lệch nằm trên đất; 2 dấu chân trắng alpha 0,75 dưới chữ `nhan_dung` vàng.
- Mũi tên tăng trưởng: nét phấn trắng 12px, cong lên phải, đầu mũi tên chữ V.
- HUD quay phim: chấm đỏ `#FF4848` + `nhan_rec` mono trắng góc trái; viên thuốc tối `rgba(20,20,24,.72)` có vòng tròn xanh lá `#3DDC84` dấu tích (vẽ bằng path) + `nhan_goc` góc phải.
- Chữ: tiêu đề và nhãn cột `'Patrick Hand'` 400 (tiêu đề ~128px; dòng 1 kem trắng `#FDFBF4`, dòng 2 vàng `#FFE66B`), làm dày bằng viền cùng màu `paint-order: stroke fill`; có hạt bê tông rắc lên chữ; gạch chân phấn hồng. HUD `'JetBrains Mono'` 600 và `'Be Vietnam Pro'` 700. Số liệu (nếu ghi số) dùng `'Be Vietnam Pro'` hoặc mono, không dùng Patrick Hand cho số dài.

## Chuyển động

- Camera là nhân vật chính: luôn di chuyển (lướt, chậm, đẩy), không cắt cảnh.
- Trước 4,2s mọi hình phấn PHẢI là texture phẳng nằm trên mặt đất (méo theo góc nhìn); sau 4,2s mới có hình học 3D.
- Bụi phấn: hạt trắng nhỏ bay lên rồi rơi, vị trí theo hàm t.
- HUD chấm đỏ nhấp nháy 1 lần/giây suốt video.

## Đừng làm

- Đừng để hình 3D lộ ra trước lúc đúng góc; mất ảo giác là mất chữ ký.
- Đừng dùng màu đặc mịn như vector; phải có nét chéo phấn và hạt bê tông lộ qua.
- Đừng dùng nền khác bê tông xám (gỗ, cỏ, nền trắng).
- Đừng cắt cảnh hay nhảy góc máy; mọi đổi góc là camera bay liên tục.
- Đừng vẽ cột sai tỉ lệ với số liệu.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-sidewalk-chalk-3d.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/132.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 132](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/132.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
