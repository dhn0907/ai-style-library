> **Tên tiếng Việt:** Đám mây điểm quét laser
>
> **Lời tả:** Cả khu rừng dựng bằng hàng triệu chấm sáng trên nền đen, lớp cây tách lên để lộ mặt đất, kèm số đo màu cam.
>
> **Từ khóa:** quét laser, điểm sáng, địa hình, rừng, khảo sát, khảo cổ, bản đồ, đo đạc, 3D

# Đám mây điểm quét laser (`lo-lidar`)

**LiDAR Point Cloud** · 16:9 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Cả khu rừng dựng bằng hàng triệu chấm sáng trên nền đen, lớp cây tách lên để lộ mặt đất, kèm số đo màu cam.

## Màu

Đen, trắng xanh nhạt; số đo màu cam.

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

## Chất liệu và ánh sáng

Chỉ có chấm, không mặt phẳng, dày thưa tạo hình khối.

## Chữ

Số mảnh, nhãn nhỏ, tọa độ ở góc.

Khi làm tiếng Việt, dùng phông có đủ dấu: Be Vietnam Pro, Inter, Montserrat, Archivo, Nunito hoặc VT323.

## Máy quay và chuyển động

Bay thấp, chậm; lớp trên bay lên và tan.

## Giữ đúng chất

- Bóc lớp để lộ điều bất ngờ.
- Con số nào cũng có đơn vị.

## Tránh

- Phủ ảnh thật lên bề mặt.
- Quá nhiều màu theo độ cao.

## Hợp với

- Khám phá, khảo cổ, địa lý
- Giới thiệu công trình, đất đai
- Mở đầu công nghệ cao

Ví dụ chủ đề: Dưới khu rừng này có gì.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
A landscape shown as an airborne laser scan: millions of small points of light on black, no surfaces, no textures. Points carry height: pale green and white for tree tops, dim grey for ground. The upper layer lifts away and fades so the bare ground pattern appears underneath. One measured value in thin orange numerals with a short label, survey coordinates in tiny type at the corner. The camera glides low and slow over the terrain like a drone.
```

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lo-lidar.mp4`.
2. Đọc mã demo (giấy phép MIT): https://raw.githubusercontent.com/lemomo-ai/lemo-opuscar/439b98af08b04400f8fd8a8dd19cd773c0c96532/styles/lidar-survey/demo/film.js
3. Học cách dựng hình và nhịp, thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip và ảnh mẫu: "Lemo-Opuscar" của Lemomo (LemoLab), [trang mẫu gốc](https://lemomo-ai.github.io/lemo-opuscar/styles/lidar-survey/), [kho nguồn](https://github.com/lemomo-ai/lemo-opuscar), giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Viral Hub đã cắt còn 5 giây, bỏ dải phụ đề ở đáy, đổi cỡ và bỏ tiếng. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
- Dữ liệu điểm: USGS 3D Elevation Program (phạm vi công cộng) và ảnh hàng không USDA NAIP.
