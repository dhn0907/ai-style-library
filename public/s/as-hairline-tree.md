> **Tên tiếng Việt:** Nét trắng mảnh trên nền đen tuyền
>
> **Lời tả:** Nền đen tuyền, một chấm trắng tách đôi mãi thành cái cây hàng trăm nhánh nét mảnh. Chỉ một dòng chữ nhỏ phía trên.
>
> **Từ khóa:** tối giản, đen trắng, lựa chọn, thói quen, lãi kép, tư duy, cái cây, nét vẽ, phát triển bản thân, Dan Koe

# Nét trắng mảnh trên nền đen tuyền (`as-hairline-tree`)

**White Hairline on Black** · 9:16 · 30 khung/giây

Nền đen tuyền, một chấm trắng tách đôi mãi thành cái cây hàng trăm nhánh nét mảnh. Chỉ một dòng chữ nhỏ phía trên.

## Demo cho thấy gì

Một chấm trắng mọc thân, chẻ đôi, rồi chẻ tiếp tám lần thành tán cây. Khi nhánh cuối chạm chỗ, vài chấm bay ra và dòng chữ thứ hai thay dòng đầu.

## Màu

| Dùng cho | Màu trong demo |
|---|---|
| Nền | đen #000000 |
| Nét, chấm, chữ | trắng #f4f4f4 |

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

## Chất liệu và ánh sáng

- Nét mảnh đều; khi cây lớn, nét già mờ bớt để ngọn nổi lên.
- Hơn nửa khung để trống.
- Có thể thay cây bằng bậc thang, mê cung, vòng tròn, miễn giữ đúng ba thứ: đen, nét mảnh, chấm trắng.

## Chữ

Không chân thường, cỡ 44 px, viết thường, căn giữa ở y khoảng 236. Mỗi lúc một dòng.

## Máy quay

Đứng yên.

## Nhịp

| Lúc | Việc xảy ra |
|---|---|
| 0–0,3 s | Một chấm |
| 0,3–2,6 s | Tách nhánh, mỗi bậc 0,25 s |
| 2,6–5 s | Tán cây đầy, dòng hai |

## Giữ đúng chất

- Một ý: một thứ thành nhiều thứ.
- Yên và chậm.

## Tránh

- Biểu tượng cảm xúc, chữ đậm, dấu chấm than.
- Thêm màu.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Ultra-minimal line animation. Pure black background, hairline white strokes and small solid white dots, nothing else. One dot at the bottom grows a stem, splits in two, and keeps splitting until it becomes a wide tree with hundreds of fine tips; a few dots drift off like sparks. One quiet line of lowercase white sans-serif text near the top, replaced once at the payoff. No color, no bold, no texture, no camera shake, lots of empty space.
```

## Dựng lại bằng code

1. Đọc mã demo: `https://ai-style-library.vercel.app/demos/ma/as-hairline-tree.txt`.
2. Giữ phần dựng hình, chỉ thay lời, nhân vật và đồ vật theo chủ đề mới.
3. Mọi vị trí phải tính từ thời gian `t`, không dùng số ngẫu nhiên hay đồng hồ lúc vẽ, để khung nào cũng vẽ lại được.
4. Dùng phông có đủ dấu tiếng Việt: Be Vietnam Pro, Inter, Montserrat, Archivo, Nunito hoặc VT323.
5. Chụp vài khung ở các mốc trong bảng Nhịp, xem chữ có tràn hay che mặt nhân vật không, rồi mới xuất cả clip.

## Nguồn

- [artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills/blob/e225238a715e5533c0c8f1579eb159a2b849760a/skills/dan-koe/template.html), giấy phép MIT.
- Demo do Viral Hub render lại từ mã đó, đổi lời sang tiếng Việt. Không liên kết với hãng game, kênh hay thương hiệu nào.
