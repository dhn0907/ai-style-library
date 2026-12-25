> **Tên tiếng Việt:** 3D ít khối đời máy chơi game 1990
>
> **Lời tả:** Chú chó vàng ít khối ngồi đợi ở sân ga lúc chiều muộn, điểm ảnh to và cạnh rung nhẹ. Tàu chạy qua, tuyết rơi, chú vẫn ngồi đó.
>
> **Từ khóa:** trò chơi, game, con chó, thú cưng, nhà ga, tàu hỏa, cảm động, hoài cổ, điểm ảnh, PS1

# 3D ít khối đời máy chơi game 1990 (`as-low-poly-1990s`)

**1990s Low-Poly 3D Story** · 9:16 · 30 khung/giây

Chú chó vàng ít khối ngồi đợi ở sân ga lúc chiều muộn, điểm ảnh to và cạnh rung nhẹ. Tàu chạy qua, tuyết rơi, chú vẫn ngồi đó.

## Demo cho thấy gì

Sân ga gỗ lúc chiều muộn, một chú chó ngồi giữa khung dưới biển tên ga. Đoàn tàu lướt qua che kín màn hình. Khi tàu qua hết, cánh hoa đã thành tuyết và chú chó vẫn ngồi đó.

## Màu

| Dùng cho | Màu trong demo |
|---|---|
| Nền ấm | nâu gỗ #3a2a1f |
| Ánh chính | cam nhạt #ffc285 |
| Chữ | vàng #fff21a |
| Biển ga | kem #f3e6c8, vạch xanh lá #2f4a2a |

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

## Chất liệu và ánh sáng

- Vẽ ở 360x640 rồi phóng ba lần, không làm mịn.
- Đỉnh khối bắt vào lưới nên rung nhẹ khi máy di chuyển.
- Màu rải chấm, hoa văn 16 đến 64 px vẽ bằng code.

## Chữ

Phụ đề vàng, không chân đậm cỡ 50 px, viền tối, đặt ở khoảng 2/3 chiều cao. Tối đa 26 ký tự một dòng.

## Máy quay

Góc rộng 52 độ, sát nhân vật, tiến vào rất chậm.

## Nhịp

| Lúc | Việc xảy ra |
|---|---|
| 0–1,2 s | Chú chó đợi |
| 1,2–2,7 s | Tàu che kín khung |
| 2,7 s | Tàu qua, mùa đã đổi |
| 3,4–5,8 s | Chú quay đầu nhìn dọc sân ga |

## Giữ đúng chất

- Dùng vật che khung để nhảy thời gian.
- Mỗi dòng chữ là một vế của chuyện.

## Tránh

- Làm mịn cạnh hoặc ánh sáng thật.
- Quá nhiều chi tiết nhỏ, sẽ nát ở 360 px.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
1990s first-generation 3D console look. Render the scene at 360x640 and enlarge three times with nearest-neighbour so pixels stay big and hard. Models made of a few boxes and cones, 16 to 64 px hand-drawn textures, dithered colors, vertices that wobble slightly as the camera moves, short fog. Warm late-afternoon light in a small wooden station. Wide lens close to the subject, slow push in. One small yellow caption about two thirds of the way down. A quiet, true, slightly sad story in two lines.
```

## Dựng lại bằng code

1. Đọc mã demo: `https://ai-style-library.vercel.app/demos/ma/as-low-poly-1990s.txt`.
2. Giữ phần dựng hình, chỉ thay lời, nhân vật và đồ vật theo chủ đề mới.
3. Mọi vị trí phải tính từ thời gian `t`, không dùng số ngẫu nhiên hay đồng hồ lúc vẽ, để khung nào cũng vẽ lại được.
4. Dùng phông có đủ dấu tiếng Việt: Be Vietnam Pro, Inter, Montserrat, Archivo, Nunito hoặc VT323.
5. Chụp vài khung ở các mốc trong bảng Nhịp, xem chữ có tràn hay che mặt nhân vật không, rồi mới xuất cả clip.

## Nguồn

- [artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills/blob/e225238a715e5533c0c8f1579eb159a2b849760a/skills/low-poly/template.html), giấy phép MIT.
- Demo do Viral Hub render lại từ mã đó, đổi lời sang tiếng Việt. Không liên kết với hãng game, kênh hay thương hiệu nào.
