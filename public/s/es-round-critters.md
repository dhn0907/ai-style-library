> **Tên tiếng Việt:** Khoa học con vật tròn trịa, nền màu gắt
>
> **Lời tả:** Chú kiến đỏ tròn trịa không viền đứng trên tổ, rồi ngồi bập bênh với voi và chim cánh cụt. Nền xanh ngọc, vàng chanh, tím đổi theo cảnh.
>
> **Từ khóa:** khoa học, con kiến, động vật, so sánh, cân nặng, thiên nhiên, giáo dục, số liệu, dễ thương, Kurzgesagt

# Khoa học con vật tròn trịa, nền màu gắt (`es-round-critters`)

**Round Critters Science Cartoon** · 16:9 · 30 khung/giây

Chú kiến đỏ tròn trịa không viền đứng trên tổ, rồi ngồi bập bênh với voi và chim cánh cụt. Nền xanh ngọc, vàng chanh, tím đổi theo cảnh.

## Demo cho thấy gì

Kiến đỏ đứng trên tổ giữa vườn xanh ngọc. Cảnh chảy xuống thành nền vàng chanh, đống kiến nặng hơn voi và chim cánh cụt trên bập bênh. Lá quét ngang sang nền tím, cột kiến 12 cạnh cột người 60 triệu tấn.

Số liệu trong demo theo Schultheiss và cộng sự, PNAS 2022, như kho nguồn dẫn. Ba lớp hình nền vườn là ảnh AI có sẵn trong kho nguồn (MIT).

## Màu

| Dùng cho | Màu trong demo |
|---|---|
| Vườn | xanh ngọc, cam |
| Bập bênh | nền #fbfeb9, tím #6b2acc |
| Cột so sánh | nền #831fa1 xuống #4a17a0, cột #9326e1 |
| Nhãn số | hồng #da1bab, cam #eb6623 |

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

## Chất liệu và ánh sáng

- Không viền; tách hình bằng chênh lệch màu, mỗi vật ba sắc độ.
- Bóng là hình bầu dục đậm, không nhòe.
- Chuyển cảnh bằng chảy tan hoặc chiếc lá quét ngang.

## Chữ

Phông tròn đậm. Nhãn số cỡ 90 px trên khung 2560x1440, phụ đề trắng trong viên thuốc tối.

## Máy quay

Gần như đứng yên; nhân vật thở, chớp mắt, râu rung.

## Nhịp

| Lúc | Việc xảy ra |
|---|---|
| 0–5 s | Giới thiệu nhân vật |
| 5–11 s | Bập bênh so cân nặng |
| 11–15 s | Hai cột so với loài người |
| 15–21 s | Cận cảnh một con, câu hỏi |

## Giữ đúng chất

- Mỗi con số phải biến thành vật để so.
- Mỗi 1 đến 3 giây có một động tác mới.
- Ghi nguồn số liệu ở góc.

## Tránh

- Viền đen, hạt giấy, bóng nhòe.
- Quá ba màu nhấn một cảnh.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Friendly flat-vector science cartoon. Plump round animals and objects with no outlines, each shaded in three flat tones with small highlights and dot eyes. Every scene uses one loud flat background family: aqua garden, lemon-yellow stage, or a vertical purple-to-violet gradient. Explain a number by physical comparison: a seesaw with a pile of ants against an elephant and penguin, then cylinders of different heights. Values sit in magenta or orange hexagon tags with rolling digits. Things pop in within 0.25 seconds with a slight overshoot; the camera stays nearly still. Rounded bold white captions on a translucent dark pill. Clean, no grain, no brand characters.
```

## Dựng lại bằng code

1. Đọc mã demo: `https://ai-style-library.vercel.app/demos/ma/es-round-critters.txt`.
2. Giữ phần dựng hình, chỉ thay lời, nhân vật và đồ vật theo chủ đề mới.
3. Mọi vị trí phải tính từ thời gian `t`, không dùng số ngẫu nhiên hay đồng hồ lúc vẽ, để khung nào cũng vẽ lại được.
4. Dùng phông có đủ dấu tiếng Việt: Be Vietnam Pro, Inter, Montserrat, Archivo, Nunito hoặc VT323.
5. Chụp vài khung ở các mốc trong bảng Nhịp, xem chữ có tràn hay che mặt nhân vật không, rồi mới xuất cả clip.

## Nguồn

- [wechaserllc-code/explainer-style-library](https://github.com/wechaserllc-code/explainer-style-library/blob/6a5eb8caa9239144c605bf97b4e6a01f14da3835/science/STYLE.md), giấy phép MIT.
- Demo do Viral Hub render lại từ mã đó, đổi lời sang tiếng Việt. Không liên kết với hãng game, kênh hay thương hiệu nào.
