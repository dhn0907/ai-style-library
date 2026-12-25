> **Tên tiếng Việt:** Kính đóng băng tan lộ ánh đèn
>
> **Lời tả:** Băng hoa phủ kín ô kính xanh lạnh, một lỗ tan dần mở ra, bên trong là tách cà phê và ánh đèn vàng nhòe.
>
> **Từ khóa:** băng, kính, mùa đông, ấm lạnh, cà phê, lộ dần, ánh đèn, ấm cúng

# Kính đóng băng tan lộ ánh đèn (`lr-frost-window`)

**Frosted Window Melting** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Băng hoa phủ kín ô kính xanh lạnh, một lỗ tan dần mở ra, bên trong là tách cà phê và ánh đèn vàng nhòe.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
A cold night-blue window pane covered edge to edge with feathery fern-like ice crystals growing in fine detail. In the centre the frost melts from one warm spot, water beads run down, and the hole widens to reveal a softly blurred cosy interior: golden bokeh lights and one hot cup in focus. Strong contrast of icy blue outside and amber inside. Slow and quiet; a serif line fades in over the melted area at the end.
```

Ví dụ chủ đề: Quán nhỏ mở cửa sáng mùa đông.

## Hợp với

- Đồ uống nóng, quán cà phê
- Hé lộ sản phẩm mới
- Video mùa lạnh, Giáng sinh

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền kính lạnh: xanh đêm `#1E4A78` loang tối `#122E50` ở góc và mép, có noise mịn như kính mờ hơi nước.
- Băng: tinh thể trắng-xanh băng `#E8F4FF` (sáng) / `#A8CCEC` (mờ), dạng lông vũ/dương xỉ (fern frost) với trục chính và nhánh phụ hai bên nghiêng ~60°, nhánh phụ lại có nhánh con; một bông tuyết 6 cánh lớn ở chính giữa (cao ~25% khung). Băng có viền phát sáng nhẹ (glow trắng xanh).
- Hạt băng li ti và vài vạch sáng ngắn rơi chéo ở giai đoạn đầu.
- Lỗ tan: hình tròn méo, mép răng cưa nhỏ, có viền tối mỏng do nước; giọt nước tròn trong suốt bám trên kính và vệt chảy dọc xuống trong lỗ.
- Bên trong lỗ: tông nâu cam ấm `#8A4A20` → `#3A1E10`, bokeh tròn vàng `#FFC870`/cam `#F0904A`/hồng nhạt, ly cà phê trắng kem trên bàn gỗ nâu, hơi nước bốc lên. Toàn bộ hơi nhoè như nhìn qua kính ướt.
- Băng gần lỗ bị nhuốm ánh vàng ấm `#FFE6B0` (ánh đèn hắt ra).
- Đáy khung có dải gradient tối xanh than `#0E1A2A` cao ~30% cho chữ.
- Chữ: serif đậm (`'Playfair Display'` 700). `dong_1` cam `#F4A860` to; `dong_2` kem `#FFF2E0` nhỏ hơn. Nhãn quán: pill viền cam mảnh trong suốt, chữ kem sans (`'Manrope'` 600), icon ngọn lửa cam vẽ SVG.

## Chuyển động

- Hai lực ngược nhau theo thời gian: băng mọc (0–2s), rồi ấm làm tan (2s–cuối). Không có cắt cảnh.
- Camera đứng yên (nhìn thẳng vào kính); có thể đẩy vào rất chậm 2–3% trong cả clip.
- Luôn động: nhánh băng (giai đoạn mọc), giọt nước trượt, khói cà phê, bokeh nhấp nháy, điểm lấp lánh trên băng.
- Mọi easing mềm, không nảy.
- Chữ chỉ hiện sau 5s, khi lỗ đã đủ lớn.

## Đừng làm

- Đừng vẽ băng bằng hình bông tuyết vector đối xứng hoàn hảo lặp lại; phải là nhánh lông vũ mọc tự nhiên, không đều.
- Đừng để bên trong lỗ nét căng; phải nhoè, ấm, có bokeh.
- Đừng dùng màu ấm ngoài lỗ tan và chữ cam; kính giữ xanh lạnh.
- Đừng mở lỗ ngay từ đầu; băng phải mọc trước.
- Đừng để lỗ tròn hoàn hảo, mép thẳng; mép phải méo và có giọt nước.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-frost-window.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/066.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 066](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/066.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
