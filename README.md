# AI Style Library

Thư viện phong cách cho **Ảnh AI**, **Video AI** và **video dựng bằng code** (Explainer 3D, Art Motion, Stickman). Xem mẫu, chọn, gõ chủ đề rồi chép prompt.

## Tính năng chính
- **Chia theo nhóm:** Tự sáng tạo, Ảnh AI, Video AI, Explainer 3D, Art Motion, Stickman. Số lượng trên giao diện tính thẳng từ dữ liệu.
- **Tìm không cần dấu:** gõ `ban do` hay `bản đồ` đều ra như nhau; tìm được cả tên Anh và tag.
- **Yêu thích:** bấm trái tim để lưu; danh sách nằm trên trình duyệt đang dùng.
- **Link riêng từng mẫu:** `/#/mau/<id>`, có nút "Chép link" trong chi tiết.
- **Copy cho AI:** chép đoạn nhờ Claude đọc demo và `STYLE.md` rồi làm theo chủ đề của bạn.
- **Tải mẫu:** tải clip và ảnh tĩnh để đưa vào Google Flow, Grok.
- **Chỉ rõ nơi dán prompt** và mẫu đã có ai thử chưa.
- **Ghép Prompt nhanh (Quick Prompt Builder):** Nhập tên sản phẩm/chủ đề → tự ghép với Style Prompt thành lệnh hoàn chỉnh để copy 1 chạm.
- **Hồ sơ `STYLE.md` cho AI Agent:** Tích hợp sẵn thư mục `styles/<id>/STYLE.md` và `AGENTS.md` để Claude Code / Antigravity / Cursor đọc trực tiếp.

## Cách chạy trên máy tính
```bash
npm install
npm run dev
```

## Kiểm tra trước khi gửi thay đổi
```bash
npm run build        # kiểm kiểu và build
npm run check:data   # id/tag trùng, thiếu tiếng Việt, hình dùng chung (cần Node 22.18+)
npm run check:links  # link hình và clip ngoài còn sống
npm run check:ui     # mở bản build bằng Chrome headless và bấm thử như người dùng
```

## Dữ liệu nằm ở đâu
- `src/data/styles.ts`: bản gốc (prompt, STYLE.md, tên Anh).
- `src/data/tieng-viet.ts`: tên, mô tả, từ khóa tiếng Việt và hình riêng cho Explainer, Art Motion, Stickman.
- `src/data/demo.ts`: danh sách mẫu tạm ẩn, demo cũ tự lưu và link mã demo.
- `src/data/ket-qua-thu.ts`: kết quả thử thật (công cụ, ngày, điểm). Mẫu chưa có ở đây hiện "Chưa thử".
- `public/demos/explainer-video/`, `public/anh-mau/`: demo và ảnh tự lưu, nguồn và giấy phép ghi trong `NGUON.md`.
- `public/art-motion/`: hình mẫu Art Motion, nguồn và giấy phép ghi trong `NGUON.md`.

## Cách đẩy lên Vercel (miễn phí, 1 phút)
1. Tạo 1 repository mới trên GitHub và đẩy thư mục này lên.
2. Vào [vercel.com](https://vercel.com) → bấm **Add New → Project** → chọn repo vừa tạo → bấm **Deploy** (Vercel tự nhận diện cấu hình Vite/React).
