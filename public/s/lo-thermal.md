> **Tên tiếng Việt:** Nhìn qua máy ảnh nhiệt
>
> **Lời tả:** Tòa nhà nhìn qua máy đo nhiệt: chỗ lạnh tím, chỗ nóng vàng cam, vạch chia nửa cảnh thường nửa cảnh nhiệt trượt ngang.
>
> **Từ khóa:** ảnh nhiệt, nhiệt độ, nóng lạnh, tòa nhà, điều hòa, tiết kiệm điện, cách nhiệt, đo đạc

# Nhìn qua máy ảnh nhiệt (`lo-thermal`)

**Thermal Camera View** · 16:9 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Tòa nhà nhìn qua máy đo nhiệt: chỗ lạnh tím, chỗ nóng vàng cam, vạch chia nửa cảnh thường nửa cảnh nhiệt trượt ngang.

## Màu

Tím đậm, hồng tím, cam, vàng trắng theo nhiệt độ.

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

## Chất liệu và ánh sáng

Bề mặt chỉ có màu nhiệt, cạnh hơi mềm, hơi nóng tỏa ra.

## Chữ

Số độ C nhỏ, thang màu ở mép phải.

Khi làm tiếng Việt, dùng phông có đủ dấu: Be Vietnam Pro, Inter, Montserrat, Archivo, Nunito hoặc VT323.

## Máy quay và chuyển động

Lia chậm, vạch chia trượt ngang, phóng vào điểm nóng.

## Giữ đúng chất

- Màu đúng thang nhiệt.
- So với cảnh thường.

## Tránh

- Tô màu ngẫu nhiên.
- Người thật lộ mặt không xin phép.

## Hợp với

- Quảng cáo vật liệu cách nhiệt, điều hòa
- Giải thích thất thoát nhiệt
- So trước và sau

Ví dụ chủ đề: Vì sao phòng bạn mở điều hòa vẫn nóng.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
The world through an infrared camera. Surfaces have no normal colours, only temperature: deep violet for cold, magenta, orange, then yellow-white for the hottest spots. Edges are slightly soft, warm air leaks out as glowing plumes. A colour scale with degrees stands at the right edge, a small box follows the hottest point with its reading. A vertical divider slides across the frame to compare the ordinary night view with the thermal one. Slow surveying pans and one zoom into the leak.
```

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lo-thermal.mp4`.
2. Đọc mã demo (giấy phép MIT): https://raw.githubusercontent.com/lemomo-ai/lemo-opuscar/439b98af08b04400f8fd8a8dd19cd773c0c96532/styles/thermal-camera/demo/src/building.js
3. Học cách dựng hình và nhịp, thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip và ảnh mẫu: "Lemo-Opuscar" của Lemomo (LemoLab), [trang mẫu gốc](https://lemomo-ai.github.io/lemo-opuscar/styles/thermal-camera/), [kho nguồn](https://github.com/lemomo-ai/lemo-opuscar), giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Viral Hub đã cắt còn 5 giây, bỏ dải phụ đề ở đáy, đổi cỡ và bỏ tiếng. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
