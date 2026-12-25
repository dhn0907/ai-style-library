> **Tên tiếng Việt:** Game thế giới mở đời 2000
>
> **Lời tả:** Xe cũ lao qua phố đêm ướt mưa đèn neon, xe cảnh sát đuổi sau. Có bản đồ tròn, năm ngôi sao và dòng chữ vàng báo xong nhiệm vụ.
>
> **Từ khóa:** trò chơi, game, xe hơi, rượt đuổi, thành phố đêm, hoài cổ, giao hàng, hài hước, PS2, GTA

# Game thế giới mở đời 2000 (`as-open-world-2000`)

**Early-2000s Open-World Game** · 9:16 · 30 khung/giây

Xe cũ lao qua phố đêm ướt mưa đèn neon, xe cảnh sát đuổi sau. Có bản đồ tròn, năm ngôi sao và dòng chữ vàng báo xong nhiệm vụ.

## Demo cho thấy gì

Một chiếc xe con màu be chạy thẳng về phía máy quay trên phố đêm ướt. Hai xe cảnh sát bám sau, đâm vào quầy trái cây. Người lái là bà cụ mặt tỉnh bơ, thùng hàng chất trên nóc.

## Màu

| Dùng cho | Màu trong demo |
|---|---|
| Trời và sương | #05040c đến tím xanh đậm |
| Đèn neon | hồng tím #ff3d6e, cam #e8582a |
| Chữ và sao | vàng #ffd034, chữ phụ #ffe23e |
| Xe chính | be #d8c49a |

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

## Chất liệu và ánh sáng

- Vẽ cảnh ở khổ nhỏ (rộng 432 px) rồi phóng lên 1080x1920 bằng lọc mềm: nhòe nhẹ, không vỡ ô vuông.
- Mỗi vật ít mặt, hoa văn vẽ tay và hơi mờ, bóng đổ nướng sẵn thành mảng.
- Mặt đường ướt soi lại đèn, xe và biển hiệu. Sương tím nuốt cuối phố.
- Có vệt bóng mờ của khung trước và sọc quét ngang rất nhạt.

## Chữ

Tiêu đề không chân rất đậm, chuyển sắc vàng, viền tối, tối đa 16 ký tự. Lời nhắc và dòng phụ dùng chữ có chân màu vàng, bóng đen.

## Máy quay

Máy thấp, đặt trước đầu xe và lùi theo xe; góc nhìn khoảng 46 đến 50 độ, rung nhẹ khi va chạm.

## Nhịp

| Lúc | Việc xảy ra |
|---|---|
| 0–2,2 s | Xe chạy, sao sáng lần lượt, lời nhắc bấm nút |
| 2,2–2,8 s | Bẻ lái, xe trượt ngang |
| 2,8–3,1 s | Xe cảnh sát tông quầy cam, tiêu đề vàng đập vào |
| 3,1–5,4 s | Dòng phụ hiện, sao tắt dần |

## Giữ đúng chất

- Một câu đùa, một cú va, một tiêu đề.
- Luôn có thứ sáng soi xuống đường ướt.
- Không ai bị thương: chỉ đồ vật văng.

## Tránh

- Điểm ảnh sắc cạnh hoặc đỉnh rung (đó là kiểu 3D ít khối đời 1990).
- Tên, bản đồ, phông chữ, nhân vật của game có thật.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Early-2000s sixth-generation console open-world game look. Soft low-resolution 3D, low-poly people and boxy cars with painted textures, wet night street reflecting pink and purple neon, thick violet fog, faint ghosting behind fast objects and light interlace lines. Low close chase camera. Game HUD: round radar bottom-left, five wanted stars top-right, a serif yellow button prompt, then a big gold beveled title slams in at the payoff. One ordinary person doing something absurdly serious. Invent the city, shop names and characters; no real game logo, map or font.
```

## Dựng lại bằng code

1. Đọc mã demo: `https://ai-style-library.vercel.app/demos/ma/as-open-world-2000.txt`.
2. Giữ phần dựng hình, chỉ thay lời, nhân vật và đồ vật theo chủ đề mới.
3. Mọi vị trí phải tính từ thời gian `t`, không dùng số ngẫu nhiên hay đồng hồ lúc vẽ, để khung nào cũng vẽ lại được.
4. Dùng phông có đủ dấu tiếng Việt: Be Vietnam Pro, Inter, Montserrat, Archivo, Nunito hoặc VT323.
5. Chụp vài khung ở các mốc trong bảng Nhịp, xem chữ có tràn hay che mặt nhân vật không, rồi mới xuất cả clip.

## Nguồn

- [artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills/blob/e225238a715e5533c0c8f1579eb159a2b849760a/skills/ps2/template.html), giấy phép MIT.
- Demo do Viral Hub render lại từ mã đó, đổi lời sang tiếng Việt. Không liên kết với hãng game, kênh hay thương hiệu nào.
