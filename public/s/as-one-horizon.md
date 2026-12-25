> **Tên tiếng Việt:** Một đường chân trời, nhiều thế giới
>
> **Lời tả:** Đường chân trời cong đứng yên, thế giới đổi liên tục: thảo nguyên, biển, sa mạc, băng, Mặt Trăng, Sao Hỏa. Một bóng nhỏ luôn đi tới.
>
> **Từ khóa:** hành trình, du hành, thiên nhiên, sa mạc, mặt trăng, truyền cảm hứng, ra mắt sản phẩm, điện ảnh, thương hiệu, Anthropic

# Một đường chân trời, nhiều thế giới (`as-one-horizon`)

**One Horizon, Many Worlds** · 9:16 · 30 khung/giây

Đường chân trời cong đứng yên, thế giới đổi liên tục: thảo nguyên, biển, sa mạc, băng, Mặt Trăng, Sao Hỏa. Một bóng nhỏ luôn đi tới.

## Demo cho thấy gì

Tám thế giới thay nhau quanh cùng một đường chân trời: người chạy trên thảo nguyên, kỵ sĩ cầm đuốc, thuyền buồm, đoàn lạc đà, người kéo xe trượt, trạm vũ trụ, phi hành gia, xe tự hành. Cuối cùng hiện chữ "Cứ đi tiếp".

## Màu

| Dùng cho | Màu trong demo |
|---|---|
| Thảo nguyên | vàng nâu |
| Đêm, quỹ đạo | xanh đen có sao |
| Băng | xanh trắng |
| Sao Hỏa | cam đất |
| Chữ | trắng kem #fffaf0 |

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

## Chất liệu và ánh sáng

- Chân trời là một cung tròn, giữa ở y 960, hai mép 1037 trên khung 1080x1920.
- Nguồn sáng chọn trước, rồi mặt đất, người và bóng đổ theo cùng nguồn đó.
- Sương mỏng ở chân trời, hạt phim nhẹ, bốn góc hơi tối.

## Chữ

Chữ có chân cỡ 100 px, trắng, một dòng duy nhất nằm ngay trên chân trời.

## Máy quay

Không di chuyển, không phóng, không rung.

## Nhịp

| Lúc | Việc xảy ra |
|---|---|
| 0–1,8 s | Ba thế giới đầu, mỗi cảnh khoảng 0,6 s |
| 1,8–2,7 s | Cắt nhanh dần, 0,2 đến 0,3 s |
| 2,7–4,9 s | Thế giới cuối đứng lại, tiêu đề hiện |

## Giữ đúng chất

- Chân trời không bao giờ nhúc nhích.
- Người đi cùng chỗ, cùng cỡ, cùng tốc độ qua mọi cảnh.
- Chỉ cắt cứng.

## Tránh

- Chuyển mờ giữa các cảnh.
- Vệt lóa ống kính, chuyển sắc tím.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Quiet cinematic launch film built on match cuts. One gently curved horizon stays locked at mid-frame for the whole film; the camera never moves. A tiny near-silhouette traveler, about 100 px tall, keeps walking at the same place and speed while the world hard-cuts around it: golden savanna, starry steppe, evening sea, orange dune, blue-white ice, Earth orbit at night, gray moon, red Mars. Cuts speed up toward the last world, which holds. Warm next to cold, bright next to black, haze at the horizon, light film grain, gentle vignette. One small white serif title at the end. No logo.
```

## Dựng lại bằng code

1. Đọc mã demo: `https://ai-style-library.vercel.app/demos/ma/as-one-horizon.txt`.
2. Giữ phần dựng hình, chỉ thay lời, nhân vật và đồ vật theo chủ đề mới.
3. Mọi vị trí phải tính từ thời gian `t`, không dùng số ngẫu nhiên hay đồng hồ lúc vẽ, để khung nào cũng vẽ lại được.
4. Dùng phông có đủ dấu tiếng Việt: Be Vietnam Pro, Inter, Montserrat, Archivo, Nunito hoặc VT323.
5. Chụp vài khung ở các mốc trong bảng Nhịp, xem chữ có tràn hay che mặt nhân vật không, rồi mới xuất cả clip.

## Nguồn

- [artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills/blob/e225238a715e5533c0c8f1579eb159a2b849760a/skills/anthropic/template.html), giấy phép MIT.
- Demo do Viral Hub render lại từ mã đó, đổi lời sang tiếng Việt. Không liên kết với hãng game, kênh hay thương hiệu nào.
