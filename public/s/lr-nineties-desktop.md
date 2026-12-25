> **Tên tiếng Việt:** Màn hình máy tính thập niên 90
>
> **Lời tả:** Màn hình máy tính cũ bằng pixel, con trỏ bấm mở từng cửa sổ, hộp cài đặt chạy phần trăm trên nền hoàng hôn tím.
>
> **Từ khóa:** máy tính cũ, thập niên 90, cửa sổ, hộp thoại, pixel, hoài niệm, cài đặt, con trỏ

# Màn hình máy tính thập niên 90 (`lr-nineties-desktop`)

**1990s Pixel Desktop** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Màn hình máy tính cũ bằng pixel, con trỏ bấm mở từng cửa sổ, hộp cài đặt chạy phần trăm trên nền hoàng hôn tím.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
A 1990s home computer desktop drawn in pixel art. Dithered purple sunset wallpaper with a mountain silhouette, blocky icons on the left, a taskbar at the bottom, grey bevelled windows with a coloured title bar. An arrow cursor moves by itself, double-clicks, and windows pop open hard with no easing: an install dialog with a filling progress bar, stacked cards for each feature, a final window with one big button. Bitmap font, limited palette, tiny clicks.
```

Ví dụ chủ đề: Cài đặt thói quen mới, phiên bản 1.0.

## Hợp với

- Giới thiệu tính năng theo kiểu hoài niệm
- Danh sách từng mục bật lên
- Shop online, đồ thủ công

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Khung ngoài là "màn hình CRT": viền bezel xám `#B9B4AE` dày ~3% ở trên và dưới, thanh trạng thái trên (ô logo, 4 thanh xám, đồng hồ, pin xanh `#4FD06B`), thanh taskbar dưới với 3 nút. 4 góc tối dần (vignette mạnh), có đường quét ngang (scanline) mờ.
- Hình nền desktop: phong cảnh hoàng hôn pixel art. Trời gradient dải ngang có dither: tím `#3B1C4E` (trên) → mận `#7A2E5C` → cam `#E07A3A` → vàng `#F2B04A` (ngang 50–60%). Mặt trời tròn mờ ở 55% có tia sáng dither. Núi tím `#5A2C5E`, rừng thông đen tím `#1E0F24`, có 1 căn nhà gỗ đèn vàng. Nửa dưới tối `#1C0E22` có hạt đom đóm cam li ti `#F29A3A`.
- Cửa sổ: nền kem `#F2E9D8`, thanh tiêu đề gradient xanh navy `#1E2A78` → tím `#6A4A9A`, chữ trắng, nút X vuông viền xám. Viền ngoài 2 lớp sáng/tối kiểu hệ điều hành thập niên 90, bóng đổ cứng đen 6px. Hộp cảnh báo dùng thanh tiêu đề đỏ sẫm `#7A1A2A`.
- Tên thương hiệu trong hộp thoại: chữ pixel đậm có viền 2 tông, màu đỏ gỗ `#7A2A2A`. Tiêu đề kết chữ pixel cam `#F0A040` trên băng tím `#5A2E6A` có tia nắng.
- Icon sản phẩm: cây nến pixel art 12×14 "điểm ảnh" thô, thân 3 sọc (cam/xanh xám/đỏ sẫm tuỳ SP), ngọn lửa dither cam-vàng.
- Font: chữ pixel tiêu đề `'VT323'` cỡ ×1,6 so với cỡ pixel gốc, làm đậm bằng `text-shadow: 2px 0 currentColor, 0 2px currentColor, 2px 2px currentColor`; chữ giao diện monospace kiểu hệ thống (`'VT323'` hoặc `'IBM Plex Mono'`); dòng giá kết sans đơn giản (`'Be Vietnam Pro'` 600). VT323 thiếu nhiều ký hiệu (→ ⚠ ■ ✓): vẽ bằng SVG/CSS.
- Nút CTA: nền cam `#F0A040` viền nâu, chữ monospace đen; nút CÀI/CÓ/KHÔNG xám nổi kiểu giao diện 90s.
- Thanh tiến độ: ô vuông cam `#E08A3A` rời nhau, khung lõm trắng.
- Màu đỏ cảnh báo `#D0302A` chỉ cho từ nhấn trong cảnh báo và ô bán.

## Chuyển động

- Giao diện chuyển động "cứng" như hệ điều hành cũ: cửa sổ bật ra không có ease mềm, có thể có khung outline phóng to trước 100–150ms.
- Mỗi 0,5s có 1 sự kiện giao diện mới (click, cửa sổ, dòng chữ, thanh tăng).
- Con trỏ là "diễn viên": luôn di chuyển tới chỗ sắp có chuyện, click trước khi chuyện xảy ra ~0,1s.
- Nền luôn sống: đom đóm cam trôi chậm, khói ống khói nhà gỗ, scanline nhấp nháy rất nhẹ.
- Camera đứng yên; toàn bộ là một màn hình, không cắt cảnh.

## Đừng làm

- Đừng làm cửa sổ bo góc, đổ bóng mềm hay kính mờ kiểu hệ điều hành hiện đại.
- Đừng dùng ảnh chụp sản phẩm; mọi thứ là pixel art.
- Đừng làm nền phẳng: phải có dither, scanline và vignette.
- Đừng để con trỏ đứng yên quá 1s hay biến mất.
- Đừng để chữ giao diện dùng font sans hiện đại.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-nineties-desktop.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/056.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 056](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/056.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
