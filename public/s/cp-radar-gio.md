> **Tên tiếng Việt:** Radar quét cơn bão dựng khối
>
> **Lời tả:** Tia quét quay trên đĩa tròn nền tối, hiện dần khối mây xoáy xanh và đỏ cho thấy gió thổi ngược chiều nhau.
>
> **Từ khóa:** radar, bão, thời tiết, gió xoáy, dự báo, bản tin, mây

# Radar quét cơn bão dựng khối (`cp-radar-gio`)

**Volumetric Storm Radar** · 16:9 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Tia quét quay trên đĩa tròn nền tối, hiện dần khối mây xoáy xanh và đỏ cho thấy gió thổi ngược chiều nhau.

## Prompt ngắn

Dùng cho Google Flow, Grok hoặc Claude. Thêm chủ đề của bạn vào đầu. Màu trong clip mẫu chỉ là gợi ý, có thể đổi.

```text
Volumetric weather radar display: a dark round scope with thin range rings and tick marks seen at an angle, a bright fan-shaped beam rotating around the centre. Each sweep leaves behind soft, grainy translucent clouds of data rising above the disc, two contrasting colours showing opposite wind directions. Slow orbiting camera, glowing thin lines, no clutter.
```

Ví dụ chủ đề: tâm bão vào Biển Đông hiện dần theo từng vòng quét.

## Hợp với

- Bản tin thời tiết
- Giải thích bão
- Màn hình điều khiển trong phim

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/cp-radar-gio.mp4`.
2. Đọc phần tả kỹ thuật gốc (tiếng Anh): https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/562.json
3. Dựng bằng công cụ bạn quen (three.js, Blender, canvas). Thay vật, nhân vật và chữ theo chủ đề mới.
4. Chụp vài khung, xem hình có bị cắt mép hay che nhau không, rồi mới xuất cả clip.

Không dựng bằng code thì đưa ảnh `https://ai-style-library.vercel.app/demos/cp-radar-gio.jpg` cho Google Flow hoặc Grok làm ảnh tham khảo, dán prompt ở trên kèm chủ đề mới.

## Nguồn

- Clip: [petergpt/cpp-3d-styles](https://github.com/petergpt/cpp-3d-styles), giấy phép [MIT](https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/LICENSE), Copyright (c) 2026 petergpt and contributors. Nguyên văn giấy phép: `public/demos/cpp-3d/NGUON.md`.
- Viral Hub cắt còn 5 giây, nén lại. Tên, mô tả và prompt do Viral Hub tự viết.
