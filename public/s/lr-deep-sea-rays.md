> **Tên tiếng Việt:** Tia nắng xuyên đáy biển
>
> **Lời tả:** Nước xanh ngọc sâu thẳm, tia nắng rọi xuống, cá voi khổng lồ bơi chậm và phát ra những vòng sóng âm mảnh.
>
> **Từ khóa:** đại dương, cá voi, dưới nước, tia nắng, yên tĩnh, thiên nhiên, cô đơn, kể chuyện

# Tia nắng xuyên đáy biển (`lr-deep-sea-rays`)

**Deep-Sea Light Rays** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Nước xanh ngọc sâu thẳm, tia nắng rọi xuống, cá voi khổng lồ bơi chậm và phát ra những vòng sóng âm mảnh.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Vertical underwater scene in deep turquoise water. Broad soft sunbeams slant down from the bright surface and fade into dark blue. One huge grey sea creature drifts slowly across the middle, small silhouettes far above it, thin pale sonar circles expanding from its head. Fine floating particles, no seabed. Short white italic serif lines low in the frame, a faint sound-wave line under them. Very slow drift, no cuts, quiet and lonely.
```

Ví dụ chủ đề: Con cá voi hát mà không con nào nghe được.

## Hợp với

- Kể chuyện thiên nhiên, đại dương
- Video cảm xúc chậm rãi
- Mở đầu về điều ít người biết

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền nước: gradient dọc từ xanh ngọc sáng `#7FE3E8` (đỉnh, mặt nước) → `#2E8FA6` (25%) → xanh biển `#1A5C78` (55%) → gần đen xanh `#06121E` (đáy). Đỉnh khung có hoa văn ánh sáng mặt nước (caustics) dạng ô lưới cong trắng xanh `#C8FAFF` 40–60%.
- Tia nắng (god rays): 10–15 cột sáng dọc hơi xoè từ trên xuống, trắng xanh `#BFF4FF` 10–25% alpha, mờ dần trước khi chạm đáy (tắt ở ~70% chiều cao).
- Hạt lơ lửng: chấm trắng mờ 1–3px, rất thưa.
- Cá voi: vẽ kiểu minh hoạ mềm, lưng xám xanh `#5D7280`, bụng sọc trắng `#D9E4EA`, vây ngực dài trắng, có mảng sáng caustics trôi trên lưng. Đàn nhỏ phía sau là bóng tối `#1E3A4C` không chi tiết.
- Vòng sóng âm: đường tròn hơi gợn (không hoàn hảo), nét 1,5–2px trắng xanh `#D8FBFF` 60–80%, có glow nhẹ. Nhãn nhan_song monospace (IBM Plex Mono) trắng ~1,6% chiều cao khung, có 1 chấm sáng trắng ở đầu nhãn nằm trên vòng.
- Phụ đề: serif nghiêng mảnh ('Playfair Display' italic 400), trắng ngà `#EAF4F7`, không viền, không nền.
- Dải sóng âm đáy: 1 đường ngang mảnh trắng xanh `#9FC7D2` 60%, có vài cụm dao động nhỏ.

## Chuyển động

- Tia nắng lắc nhẹ trái phải và nhấp nháy cường độ chậm (chu kỳ 3–5s); caustics ở đỉnh luôn chảy. Không bao giờ đứng im.
- Cá voi bơi tại chỗ: thân uốn sóng nhẹ, đuôi đập lên xuống chu kỳ ~2s, dịch ngang rất chậm (≤ 3% khung trong 8s).
- Mỗi ~1,5–2s phát ra 1 vòng sóng mới từ đầu cá voi; vòng nở đều (linear) và mờ dần theo bán kính.
- Phụ đề: chữ vào bằng blur + fade (không trượt, không bật); câu ra cũng bằng blur.
- Dải sóng âm đáy: các cụm dao động trôi từ trái sang phải, biên độ khớp lúc có tiếng hát.
- Camera đứng yên, không cắt cảnh.

## Đừng làm

- Đừng dùng phông sans đậm hay phụ đề có viền/nền: phải là serif nghiêng mảnh, trắng ngà.
- Đừng cho vòng sóng là hình tròn cứng dày: nét mảnh, hơi gợn, mờ dần.
- Đừng đổi tông sang tím/hồng hay làm nước trong veo như hồ bơi.
- Đừng để chữ trượt/nảy: chỉ blur + fade.
- Đừng cho cá voi bơi qua khung nhanh; nó gần như đứng yên.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-deep-sea-rays.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/002.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 002](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/002.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
