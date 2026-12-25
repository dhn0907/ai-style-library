> **Tên tiếng Việt:** Sơn mài khảm vỏ trứng
>
> **Lời tả:** Mặt sơn mài đỏ đen bóng sâu, trăng khảm vỏ trứng rạn, bông sen dát vàng lá từng ô, viền chỉ vàng mảnh.
>
> **Từ khóa:** sơn mài, vỏ trứng, hoa sen, vàng lá, Việt Nam, sang trọng, mỹ nghệ, truyền thống, Tết

# Sơn mài khảm vỏ trứng (`lr-lacquer-eggshell`)

**Vietnamese Lacquer with Eggshell** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Mặt sơn mài đỏ đen bóng sâu, trăng khảm vỏ trứng rạn, bông sen dát vàng lá từng ô, viền chỉ vàng mảnh.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Vietnamese lacquer painting: a deep polished surface that fades from cinnabar red to near black, with faint diagonal polishing marks and a sheen that slides across it. A full moon inlaid with cracked cream eggshell mosaic, below it a lotus built from small uneven squares of gold leaf with thin red veins, framed by two fine gold lines. Pieces are laid in one at a time. Now and then the gold layer splits into red, green and blue copies and snaps back. Gold serif lettering.
```

Ví dụ chủ đề: Vì sao một bức sơn mài làm mất ba tháng.

## Hợp với

- Quà tặng, mỹ nghệ, trà, rượu
- Câu chuyện làng nghề
- Lời chúc Tết trang trọng

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền sơn mài: gradient toả tròn tâm (50%, 60%) đỏ son thẫm `#5A140C` → `#2A0806` → gần đen `#0B0302` ở mép; 9 vệt đánh bóng chéo mờ `rgba(255,200,160,0.04)` (vệt mài). Đường quét CRT ngang mảnh rất mờ.
- Khung: 2 chỉ vàng `#B8893A` (3px, cách mép 3,5%) và 1px lùi vào 14px.
- Trăng vỏ trứng: tròn bán kính ~21% ngang, tâm (50%, 45%); ghép mảnh đa giác 30px ngẫu nhiên, màu ngà `rgb(215–245, …)` hơi ngả vàng, khe nứt nâu đen `#2A0D08` 1–2px, sáng hơn ở góc trên-trái; vành vàng mảnh 50%, viền tách RGB (đỏ trái, lam phải).
- Lá vàng: hình hoa_tiet tô bằng ô vuông lá vàng 24–40px lệch nhau, màu `#E9C46A` / `#D9A441` / `#F3D98A` / `#B8893A` xen, mép ô sẫm hơn; đường gân đỏ son mảnh trên lá.
- Glitch RGB: bản đỏ `#FF0000`, lục `#00FF00`, lam `#0000FF` của lớp vàng, trộn cộng, lệch ngang ±14px; mảng vỡ khối chữ nhật bị dịch ngang 20–120px; vạch nhiễu ngang 6–14px màu xám xanh / đỏ / vàng nhạt 40% ngoài hình.
- Chữ: tiêu đề `'Playfair Display'` 700 118px vàng `#E9C46A`, cụm nhấn `#F3D98A`, bóng lệch RGB tĩnh: đỏ `rgba(255,30,70,.7)` lệch −5px, xanh `rgba(0,210,255,.65)` lệch +5px, quầng vàng mờ. Phụ đề `'IBM Plex Mono'` 500 28px vàng đất `#C9A35A`, letter-spacing 10px. HUD `'IBM Plex Mono'` 500 24px: R đỏ `#FF3355`, G lục `#33FF99`, B lam `#33CCFF`, nhịp vàng đất.

## Chuyển động

- Hai nhịp đối lập: phần sơn mài chậm, sang (ánh bóng trượt 0,8s, ease-in-out); phần glitch giật, cắt cứng, ≤ 0,1s.
- Glitch luôn khớp lại ĐÚNG phách nhạc (đề xuất 120 BPM, phách 0,5s).
- Luôn sống: vệt đánh bóng trôi chậm, nhiễu hạt rất nhẹ, độ lệch RGB tiêu đề rung 1px 8 lần/giây.
- Camera đứng yên, có thể đẩy rất chậm (scale 1→1,03 cả 8s).
- Không cắt cảnh.

## Đừng làm

- Đừng dùng nền đen tuyền phẳng; luôn là đen son ánh đỏ có vệt mài.
- Đừng dùng `'Cormorant Garamond'` cho chữ Việt (sai dấu); dùng `'Playfair Display'`.
- Đừng để glitch chạy liên tục suốt video; glitch là cú, xen khoảng sạch.
- Đừng để 3 kênh khớp lệch phách nhạc.
- Đừng tô lá vàng bằng gradient trơn; phải là ô vuông lá dát.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-lacquer-eggshell.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/112.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 112](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/112.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
