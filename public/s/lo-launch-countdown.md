> **Tên tiếng Việt:** Đếm ngược nhiều màn hình trực tiếp
>
> **Lời tả:** Nhiều ô quay thật chạy cùng lúc quanh đồng hồ đếm ngược cam, danh sách việc được tích dần, như phòng điều khiển phóng tên lửa.
>
> **Từ khóa:** đếm ngược, nhiều màn hình, trực tiếp, tên lửa, phòng điều khiển, hồi hộp, ra mắt, sự kiện

# Đếm ngược nhiều màn hình trực tiếp (`lo-launch-countdown`)

**Live Countdown Split Screen** · 16:9 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Nhiều ô quay thật chạy cùng lúc quanh đồng hồ đếm ngược cam, danh sách việc được tích dần, như phòng điều khiển phóng tên lửa.

## Màu

Gần đen, trắng, một màu cam.

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

## Chất liệu và ánh sáng

Cảnh quay thật, màu trầm, ô chia bằng đường mảnh.

## Chữ

Đồng hồ thật lớn, nhãn ô rất nhỏ.

Khi làm tiếng Việt, dùng phông có đủ dấu: Be Vietnam Pro, Inter, Montserrat, Archivo, Nunito hoặc VT323.

## Máy quay và chuyển động

Các ô chạy cùng giờ; tới số 0 thì một cảnh chiếm cả khung.

## Giữ đúng chất

- Đồng hồ luôn thấy được.
- Việc xong được tích ngay lúc đó.

## Tránh

- Ô nào cũng to như nhau suốt video.
- Nhiều màu nhấn.

## Hợp với

- Đếm ngược giờ mở bán
- Dựng lại một sự kiện từng giây
- Hậu trường nhiều góc máy

Ví dụ chủ đề: 60 giây trước giờ mở bán lớn.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Mission-control split screen on near-black: six real camera feeds in a tight grid, each with a small label and live time, around one large countdown clock in white and orange (T-00:05). A checklist on the right ticks off steps in orange. At zero the grid drops away and one shot takes the full frame, the clock turns to T+. Documentary footage, muted colours, thin dividing lines, one sans-serif typeface. All feeds stay in sync with the clock.
```

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lo-launch-countdown.mp4`.
2. Đọc mã demo (giấy phép MIT): https://raw.githubusercontent.com/lemomo-ai/lemo-opuscar/439b98af08b04400f8fd8a8dd19cd773c0c96532/styles/countdown/demo/index.html
3. Học cách dựng hình và nhịp, thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip và ảnh mẫu: "Lemo-Opuscar" của Lemomo (LemoLab), [trang mẫu gốc](https://lemomo-ai.github.io/lemo-opuscar/styles/countdown/), [kho nguồn](https://github.com/lemomo-ai/lemo-opuscar), giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Viral Hub đã cắt còn 5 giây, bỏ dải phụ đề ở đáy, đổi cỡ và bỏ tiếng. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
- Cảnh quay phóng tên lửa là tư liệu NASA, phạm vi công cộng. NASA không bảo trợ hay xác nhận mẫu này.
