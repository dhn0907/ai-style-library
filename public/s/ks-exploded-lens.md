> **Tên tiếng Việt:** Ống kính tách từng vòng dọc trục
>
> **Lời tả:** Ống kính máy ảnh viền cam trên nền kem tách thành từng vòng thép và mặt kính nằm thẳng hàng, rồi khép lại làm một.
>
> **Từ khóa:** ống kính, tách rời, cấu tạo, máy ảnh, linh kiện

# Ống kính tách từng vòng dọc trục (`ks-exploded-lens`)

**Lens Exploded Along Its Axis** · 16:9 · clip mẫu 10 giây, không tiếng

## Demo cho thấy gì

Ống kính máy ảnh viền cam trên nền kem tách thành từng vòng thép và mặt kính nằm thẳng hàng, rồi khép lại làm một.

Nhịp: giây 0–2 tách ra, giây 2–5 giữ nguyên và hiện ba nhãn 01, 02, 03 có đường chỉ, giây 5–7 khép lại, giây 7–10 quay về nhìn thẳng mặt kính nên phát lặp không giật. Clip ngắn trên thẻ chỉ có 5 giây đầu.

## Prompt ngắn

Dùng cho Google Flow, Grok hoặc Claude. Thêm chủ đề của bạn vào đầu. Màu là gợi ý, có thể đổi.

```text
Clean product anatomy: a camera lens separates along its optical axis into metal rings, glass elements and iris blades floating in a straight line, then slides back together, warm cream background, one bright orange accent, crisp engraved details, soft floor shadow.
```

Ví dụ chủ đề: chiếc bút máy tách rời từng khúc.

## Hợp với

- Giới thiệu cấu tạo sản phẩm
- Đồng hồ, tai nghe, máy ảnh
- Trang giới thiệu

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/ks-exploded-lens-day-du.mp4`.
2. Đọc đủ bốn file gốc, thiếu một file là không chạy:
   - Khung phim và mốc giây: https://raw.githubusercontent.com/kiselas/every-frame-is-code/11dde8528072f202ec44cb401bec6de6b85fa191/examples/anatomy/film.html
   - Cách tách, góc nhìn, nhãn chữ: https://raw.githubusercontent.com/kiselas/every-frame-is-code/11dde8528072f202ec44cb401bec6de6b85fa191/examples/anatomy/lens.js
   - Cách vẽ vòng và mặt kính: https://raw.githubusercontent.com/kiselas/every-frame-is-code/11dde8528072f202ec44cb401bec6de6b85fa191/runtime/anatomy.js
   - Bộ chạy phim: https://raw.githubusercontent.com/kiselas/every-frame-is-code/11dde8528072f202ec44cb401bec6de6b85fa191/runtime/film.js
   Mã này chỉ vẽ sẵn vật tròn; vật hình hộp thì phải tự viết phần vẽ khối bo góc.
3. Thay chữ, hình và nhân vật theo chủ đề mới; không chép nguyên nội dung mẫu.
4. Chụp vài khung, xem hình có bị cắt mép hay che nhau không, rồi mới xuất cả clip.

Không dựng bằng code thì đưa ảnh `https://ai-style-library.vercel.app/demos/ks-exploded-lens.jpg` cho Google Flow hoặc Grok làm ảnh tham khảo, dán prompt ở trên kèm chủ đề mới.

## Nguồn

- Mã: [kiselas/every-frame-is-code](https://github.com/kiselas/every-frame-is-code), giấy phép [MIT](https://github.com/kiselas/every-frame-is-code/blob/11dde8528072f202ec44cb401bec6de6b85fa191/LICENSE), [thư mục gốc](https://github.com/kiselas/every-frame-is-code/tree/11dde8528072f202ec44cb401bec6de6b85fa191/examples/anatomy).
- Viral Hub tự chạy phim gốc rồi quay 10 giây không tiếng. Tên, mô tả và prompt do Viral Hub tự viết.
