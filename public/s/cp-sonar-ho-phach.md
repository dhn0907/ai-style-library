> **Tên tiếng Việt:** Quét sonar một màu hổ phách, bóng đen dài
>
> **Lời tả:** Vạch sáng quét qua nền sạn hạt thô một màu hổ phách, chiếc xe ba bánh hiện ra cùng vệt bóng đen kéo dài.
>
> **Từ khóa:** sonar, quét, đáy biển, hổ phách, bóng dài, tìm kiếm, máy quét, xác tàu

# Quét sonar một màu hổ phách, bóng đen dài (`cp-sonar-ho-phach`)

**Side-Scan Sonar** · 16:9 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Vạch sáng quét qua nền sạn hạt thô một màu hổ phách, chiếc xe ba bánh hiện ra cùng vệt bóng đen kéo dài.

## Prompt ngắn

Dùng cho Google Flow, Grok hoặc Claude. Thêm chủ đề của bạn vào đầu. Màu trong clip mẫu chỉ là gợi ý, có thể đổi.

```text
Side-scan sonar look: the whole scene in one monochrome tint from near-black to pale, coarse echo grain and fine scan lines over the ground, objects catching a bright edge on the side facing the scanner and throwing long pure-black acoustic shadows away from it. A thin bright scan line sweeps across and reveals the seabed strip by strip. No sky, low oblique view.
```

Ví dụ chủ đề: chiếc thuyền thúng chìm hiện dần dưới đáy biển.

## Hợp với

- Chuyện tìm tàu đắm, đồ thất lạc
- Khoa học biển
- Mở đầu phim trinh thám

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/cp-sonar-ho-phach.mp4`.
2. Đọc phần tả kỹ thuật gốc (tiếng Anh): https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/skills/code-to-video-cpp/library/recipes/140.json
3. Dựng bằng công cụ bạn quen (three.js, Blender, canvas). Thay vật, nhân vật và chữ theo chủ đề mới.
4. Chụp vài khung, xem hình có bị cắt mép hay che nhau không, rồi mới xuất cả clip.

Không dựng bằng code thì đưa ảnh `https://ai-style-library.vercel.app/demos/cp-sonar-ho-phach.jpg` cho Google Flow hoặc Grok làm ảnh tham khảo, dán prompt ở trên kèm chủ đề mới.

## Nguồn

- Clip: [petergpt/cpp-3d-styles](https://github.com/petergpt/cpp-3d-styles), giấy phép [MIT](https://github.com/petergpt/cpp-3d-styles/blob/21d98c164488e72c8a36d21b4824247d39ea9118/LICENSE), Copyright (c) 2026 petergpt and contributors. Nguyên văn giấy phép: `public/demos/cpp-3d/NGUON.md`.
- Viral Hub cắt còn 5 giây, nén lại. Tên, mô tả và prompt do Viral Hub tự viết.
