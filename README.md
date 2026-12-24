# AI Style Library

Thư viện tổng hợp **27 phong cách chuẩn hóa** cho **Ảnh AI**, **Video AI** và **Video Motion bằng Code (Claude / Remotion)** — chỉ cần 1 từ khóa (`@tag`), 1 đoạn Prompt hoặc 1 file `STYLE.md` để AI hiểu và tạo đúng phong cách ngay lập tức.

## Tính năng chính
- **3 nhóm phong cách rõ ràng:**
  - **Ảnh AI (9 phong cách):** Studio Sản phẩm tối giản, Raw Smartphone UGC, Tạp chí Giấy Kem, Cận cảnh chất liệu, 3D Clay Isometric, Swiss Grid Poster, Phim 35mm, Vector Phẳng, Công nghệ Đen nhám.
  - **Video AI (9 phong cách):** Quay tay UGC 9:16, POV Đôi tay ASMR, Điện ảnh 35mm, Warm Noir Tài liệu, Stop-Motion, Quảng cáo Slow-Motion, Hoạt hình 3D Pixar, Hoài niệm 90s, Chia đôi Trước–Sau.
  - **Video Code / Claude (9 phong cách):** Sổ Tay Kem Ô Ly, Tối Ấm Bằng Chứng Thật, Tạp chí Vox, Kurzgesagt Vector, Bảng đen 3Blue1Brown, SaaS 3D Launch, Vẽ tay Bảng trắng, CLI Terminal Demo, Chữ chuyển động Thụy Sĩ.
- **Ghép Prompt nhanh (Quick Prompt Builder):** Nhập tên sản phẩm/chủ đề → tự ghép với Style Prompt thành lệnh hoàn chỉnh để copy 1 chạm.
- **Hồ sơ `STYLE.md` cho AI Agent:** Tích hợp sẵn thư mục `styles/<id>/STYLE.md` và `AGENTS.md` để Claude Code / Antigravity / Cursor đọc trực tiếp.

## Cách chạy trên máy tính
```bash
npm install
npm run dev
```

## Cách đẩy lên Vercel (miễn phí, 1 phút)
1. Tạo 1 repository mới trên GitHub và đẩy thư mục này lên.
2. Vào [vercel.com](https://vercel.com) → bấm **Add New → Project** → chọn repo vừa tạo → bấm **Deploy** (Vercel tự nhận diện cấu hình Vite/React).
