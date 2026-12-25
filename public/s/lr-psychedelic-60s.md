> **Tên tiếng Việt:** Áp phích ảo giác thập niên 60
>
> **Lời tả:** Màu tím, xanh nõn chuối, hồng chói xoáy vào nhau, chữ uốn lượn như tan chảy quanh ly nước, nền đầy họa tiết giọt nước.
>
> **Từ khóa:** ảo giác, thập niên 60, hippie, xoáy, chữ uốn lượn, màu chói, âm nhạc, áp phích

# Áp phích ảo giác thập niên 60 (`lr-psychedelic-60s`)

**1960s Psychedelic Poster** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Màu tím, xanh nõn chuối, hồng chói xoáy vào nhau, chữ uốn lượn như tan chảy quanh ly nước, nền đầy họa tiết giọt nước.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
A 1960s psychedelic concert poster in motion. Clashing flat colours, violet, acid green, hot pink, orange, vibrate against each other with hard edges. The whole sheet melts and swirls into the centre like a whirlpool, then resolves into a drink or object inside a sunburst oval, surrounded by floating paisley drops. Hand-drawn lettering bends and swells to fill its frame. Constant slow wave distortion, rippled poster border, slightly rough ink edges.
```

Ví dụ chủ đề: Ly nước ép làm cả phố tỉnh ngủ.

## Hợp với

- Đồ uống, quán sinh tố
- Sự kiện âm nhạc
- Mở đầu bắt mắt

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Bảng màu chói, bão hoà tối đa: hồng magenta `#E0208A`, xanh chanh `#A8E83A`, cam `#F28A1A`, vàng `#F6C83A`, xanh dương điện `#3A3AD8`, kem `#F4E6C8`, tím than nền `#3A1A6A`, viền đen tím `#1E0E2A`.
- Viền mọi hình: đen tím dày 6–10px, nét hơi run tay; mép hình có viền kép (viền đen + viền kem mảnh bên trong).
- Nền mở đầu: ca-rô hồng/xanh chanh bị uốn sóng (lưới bị bẻ cong như qua thấu kính).
- Nền sau: tím than phẳng, có hoạ tiết paisley (giọt nước cong đuôi) nhiều lớp viền màu (xanh chanh → hồng → xanh dương → cam), đầu giọt là lát cam tròn; vòng tròn nhỏ rỗng rải rác.
- Vòng đồng tâm: quả xoài gồm 5–6 vòng màu lồng nhau (vàng nhạt → vàng → cam → hồng → cam đậm); sau quả là sọc tròn đồng tâm xanh dương/kem.
- Vòng tia: đĩa tròn méo viền xanh chanh + hồng, bên trong là nan tia xen kẽ xanh dương/kem, có vòng chấm hồng.
- Chữ tiêu đề: sans rất đậm tròn méo (bị biến dạng theo sóng), viền nhiều lớp (`'Bungee'` có biến dạng sóng; Shrikhand/Bungee Shade/Monoton/Righteous không có tiếng Việt); dòng 1 hồng viền kem, dòng 2 cam viền xanh dương có khối 3D xanh dương.
- Bảng tên kết: chữ nhật tím than viền hồng + viền xanh chanh; tên kem `#F4E6C8` sans đậm tròn có viền hồng và bóng; dòng phụ xanh chanh sans đậm.
- Toàn khung là tờ giấy kem có mép uốn sóng, lộ viền giấy `#E8D8B0` 2–3% quanh khung; hạt giấy nhẹ + vết gấp mờ chữ thập ở giữa.

## Chuyển động

- Không có gì đứng yên: toàn khung luôn bị một trường méo sóng chậm (biên độ 4–10px) đi qua.
- Hoạ tiết paisley lắc lư/trôi liên tục; nan tia xoay liên tục.
- Chuyển cảnh duy nhất là "tan chảy + xoáy" bằng biến dạng ảnh, không cắt, không fade.
- Vật mới hiện ra bằng nở từ tâm có xoắn, ease-out có nảy nhẹ (overshoot 5–8%).
- Nhịp chậm, lỏng như chất lỏng; tránh snap cứng.
- Camera đứng yên.

## Đừng làm

- Đừng dùng màu pastel hay màu nhạt; phải chói, tương phản bổ sung (hồng–xanh chanh, cam–xanh dương).
- Đừng vẽ nét viền mảnh hay sạch như vector công sở; viền phải dày, đen tím, hơi run.
- Đừng để khung đứng im ở bất kỳ khung nào; luôn có méo sóng.
- Đừng dùng font chữ thẳng, mỏng, hiện đại tối giản.
- Đừng chuyển cảnh bằng cắt cứng hoặc fade.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-psychedelic-60s.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/102.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 102](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/102.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
