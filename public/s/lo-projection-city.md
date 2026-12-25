> **Tên tiếng Việt:** Mô hình thành phố được chiếu sáng
>
> **Lời tả:** Mô hình thành phố xám trong phòng tối, ánh sáng cam, tím, xanh chiếu lên từng tòa nhà theo năm xây, máy quay lượn trên cao.
>
> **Từ khóa:** thành phố, mô hình, kiến trúc, bất động sản, quy hoạch, lịch sử, ánh sáng, 3D, bản đồ

# Mô hình thành phố được chiếu sáng (`lo-projection-city`)

**Projection-Mapped City Model** · 16:9 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Mô hình thành phố xám trong phòng tối, ánh sáng cam, tím, xanh chiếu lên từng tòa nhà theo năm xây, máy quay lượn trên cao.

## Màu

Xám, đen; cam, tím, xanh dương, trắng xanh theo thời kỳ.

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

## Chất liệu và ánh sáng

Khối lì không cửa sổ, sáng chiếu đúng mép tòa nhà, phòng tối.

## Chữ

Năm chạy cỡ lớn nét mảnh, chú giải nhỏ.

Khi làm tiếng Việt, dùng phông có đủ dấu: Be Vietnam Pro, Inter, Montserrat, Archivo, Nunito hoặc VT323.

## Máy quay và chuyển động

Lượn chậm như cần cẩu trên mặt bàn.

## Giữ đúng chất

- Màu là dữ liệu, không trang trí.
- Phần chưa nói tới thì để tối.

## Tránh

- Thành phố thật có xe, người.
- Đèn neon trang trí.

## Hợp với

- Giới thiệu khu đất, dự án
- Lịch sử một thành phố
- Số liệu theo khu vực

Ví dụ chủ đề: Quận 1 lớn lên qua từng thập niên.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
A large architectural model of a real city in a dark exhibition room: plain grey blocks, black water, no textures or trees. Coloured light is projected exactly onto the buildings to tell the story: orange for the oldest, violet, blue, then ice white for the newest, switching on year by year while a large thin year counter runs at the left. Unlit blocks stay dim. Fine label lines pick out one building. The camera moves like a slow crane above the table and tilts to show the edge of the model.
```

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lo-projection-city.mp4`.
2. Đọc mã demo (giấy phép MIT): https://raw.githubusercontent.com/lemomo-ai/lemo-opuscar/439b98af08b04400f8fd8a8dd19cd773c0c96532/styles/white-model/demo/main.js
3. Học cách dựng hình và nhịp, thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip và ảnh mẫu: "Lemo-Opuscar" của Lemomo (LemoLab), [trang mẫu gốc](https://lemomo-ai.github.io/lemo-opuscar/styles/white-model/), [kho nguồn](https://github.com/lemomo-ai/lemo-opuscar), giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Viral Hub đã cắt còn 5 giây, bỏ dải phụ đề ở đáy, đổi cỡ và bỏ tiếng. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
- Mô hình nhà: 3DBAG của TU Delft và 3DGI, CC BY 4.0; dữ liệu BAG và BGT, CC0.
