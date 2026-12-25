> **Tên tiếng Việt:** Món hàng trên bục xoay phòng tối 3D
>
> **Lời tả:** Bánh mì xúc xích và cốc nước vạch đỏ trên bục tròn viền sáng, phòng xi măng tối. Món hàng tách từng phần có nhãn, rồi hiện cột giá.
>
> **Từ khóa:** sản phẩm, món hàng, bán hàng, quảng cáo, đồ ăn, xúc xích, giá vốn, bóc tách, bục xoay, phòng tối

# Món hàng trên bục xoay phòng tối 3D (`es-dark-showroom-3d`)

**Dark Showroom Product Teardown** · 16:9 · 30 khung/giây

Bánh mì xúc xích và cốc nước vạch đỏ trên bục tròn viền sáng, phòng xi măng tối. Món hàng tách từng phần có nhãn, rồi hiện cột giá.

## Demo cho thấy gì

Đèn nhấp nháy rồi sáng, bánh mì xúc xích và cốc nước quay trên bục. Cận cảnh mặt bánh. Bánh, xúc xích, nắp, ống hút tách nhau kèm nhãn. Hai cột so tiền nguyên liệu với giá bán.

Đã thay lời và số bằng ví dụ giả định; bỏ cảnh khu ăn uống ghép từ ảnh AI của kho nguồn.

## Màu

| Dùng cho | Màu trong demo |
|---|---|
| Phòng | #0a0b0d, #292224 |
| Xi măng | #4b4442 |
| Màu duy nhất | màu thật của món hàng, ở đây đỏ và nâu bánh |
| Cột, nhãn | #dddfe2 |

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

## Chất liệu và ánh sáng

- Sàn ẩm phản chiếu đèn thành vệt dọc; bục có vành sáng trắng.
- Tối đa ba nguồn sáng: đèn trên ấm, viền lạnh, nền rất tối.
- Chỉ món hàng có màu, còn lại xám.

## Chữ

Không chân vừa. Nhãn hiện như gõ phím, đường dẫn vẽ trong 0,2 s. Phụ đề trắng viền đen mảnh ở 90% chiều cao.

## Máy quay

Bục quay 7 độ mỗi giây, máy tiến chậm, đổi góc bằng cắt cứng.

## Nhịp

| Lúc | Việc xảy ra |
|---|---|
| 0–5 s | Bốn góc máy giới thiệu món |
| 5–10,5 s | Tách lớp, hiện nhãn |
| 10,5–15,5 s | Cột giá cạnh món hàng |
| 15,5–19 s | Cận cảnh, câu hỏi cuối |

## Giữ đúng chất

- Một món chính, một màu chính.
- Mỗi cảnh tối đa một cụm chữ.

## Tránh

- Nhãn hiệu thật trên bao bì.
- Kim loại bóng gắt, nhiều nguồn sáng.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Dark cinematic 3D product showroom. An empty charcoal concrete hall with softly wet reflective floor, long industrial tube lights, light fog, and one round turntable with a glowing white ring. The product is the only colorful thing, with realistic materials and long highlight strips; everything else is desaturated gray. Fast hard cuts between low wide shot, hero close-up and a slow push. Then the product separates vertically into its parts, each with a thin white leader line and a typed label. End with a small two-bar price chart beside the product. White captions with thin black outline, film grain, subtle vignette. No brand names.
```

## Dựng lại bằng code

1. Đọc mã demo: `https://ai-style-library.vercel.app/demos/ma/es-dark-showroom-3d.txt`.
2. Giữ phần dựng hình, chỉ thay lời, nhân vật và đồ vật theo chủ đề mới.
3. Mọi vị trí phải tính từ thời gian `t`, không dùng số ngẫu nhiên hay đồng hồ lúc vẽ, để khung nào cũng vẽ lại được.
4. Dùng phông có đủ dấu tiếng Việt: Be Vietnam Pro, Inter, Montserrat, Archivo, Nunito hoặc VT323.
5. Chụp vài khung ở các mốc trong bảng Nhịp, xem chữ có tràn hay che mặt nhân vật không, rồi mới xuất cả clip.

## Nguồn

- [wechaserllc-code/explainer-style-library](https://github.com/wechaserllc-code/explainer-style-library/blob/6a5eb8caa9239144c605bf97b4e6a01f14da3835/brand3d/STYLE.md), giấy phép MIT.
- Demo do Viral Hub render lại từ mã đó, đổi lời sang tiếng Việt. Không liên kết với hãng game, kênh hay thương hiệu nào.
