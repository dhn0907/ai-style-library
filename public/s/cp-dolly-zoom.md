> **Tên tiếng Việt:** Phông nền phình to quanh nhân vật đứng yên
>
> **Lời tả:** Phi hành gia giữ nguyên cỡ giữa khung hình trong khi hành tinh có vành phía sau lớn dần tới mức choán cả bầu trời.
>
> **Từ khóa:** dolly zoom, phông nền giãn, góc máy, chóng mặt, phi hành gia, hành tinh, kịch tính

# Phông nền phình to quanh nhân vật đứng yên (`cp-dolly-zoom`)

**Dolly Zoom** · 16:9 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Phi hành gia giữ nguyên cỡ giữa khung hình trong khi hành tinh có vành phía sau lớn dần tới mức choán cả bầu trời.

## Prompt ngắn

Dùng cho Google Flow, Grok hoặc Claude. Thêm chủ đề của bạn vào đầu. Màu trong clip mẫu chỉ là gợi ý, có thể đổi.

```text
Dolly zoom shot: the camera moves back while zooming in, so the main character stays exactly the same size in the centre of frame while the background swells and crowds in behind them. Strong converging lines such as rails or corridors make the change of perspective obvious. Smooth continuous move, subject almost still, cinematic light, unsettling sense of scale.
```

Ví dụ chủ đề: cô gái đứng đầu cầu Long Biên, cây cầu phía sau dồn lại gần.

## Hợp với

- Khoảnh khắc nhận ra sự thật
- Cảnh choáng ngợp trong phim
- Mở đầu kịch tính

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/cp-dolly-zoom.mp4`.
2. Đọc phần tả kỹ thuật gốc (tiếng Anh): https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/583.json
3. Dựng bằng công cụ bạn quen (three.js, Blender, canvas). Thay vật, nhân vật và chữ theo chủ đề mới.
4. Chụp vài khung, xem hình có bị cắt mép hay che nhau không, rồi mới xuất cả clip.

Không dựng bằng code thì đưa ảnh `https://ai-style-library.vercel.app/demos/cp-dolly-zoom.jpg` cho Google Flow hoặc Grok làm ảnh tham khảo, dán prompt ở trên kèm chủ đề mới.

## Nguồn

- Clip: [petergpt/cpp-3d-styles](https://github.com/petergpt/cpp-3d-styles), giấy phép [MIT](https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/LICENSE), Copyright (c) 2026 petergpt and contributors. Nguyên văn giấy phép: `public/demos/cpp-3d/NGUON.md`.
- Viral Hub cắt còn 5 giây, nén lại. Tên, mô tả và prompt do Viral Hub tự viết.
