# AI Style Library — Hướng Dẫn Dành Cho AI Agent (`AGENTS.md` / `CLAUDE.md`)

Kho mã nguồn của web **AI Style Library** (`https://ai-style-library.vercel.app/`), tự động deploy qua Vercel mỗi khi nhánh `main` được cập nhật.

## 1. Cấu trúc kho
- `src/data/styles.ts` — Danh sách toàn bộ phong cách (`STYLES: StyleItem[]`). Đây là nguồn dữ liệu duy nhất hiển thị trên web.
- `styles/<id>/STYLE.md` — File đặc tả chi tiết cho từng phong cách (trùng `id` với `src/data/styles.ts`).
- `src/components/StylePreview.tsx` — Khung xem trước (hỗ trợ video `.mp4` thật qua `demoVideoUrl`, Live Demo code qua `customDemo`, và ảnh/GIF/WebP qua `previewUrl`).
- `src/App.tsx` — Giao diện chính (chuẩn Editorial Light Gallery mặc định + nút đổi Dark Mode, lọc nhánh con, phân trang 24 thẻ/lần, phím tắt `Ctrl+K`, Copy Toast).
- `public/demos/` — Thư mục chứa clip demo 5 giây nén nhẹ (`< 500 KB`, dùng `scripts/cut-5s-demo.ps1`).

## 2. Quy tắc bắt buộc khi thêm hoặc sửa phong cách
1. **Không dùng ảnh giả / ảnh trùng / link chết:** Mọi `previewUrl` hoặc `demoVideoUrl` phải là ảnh/video thật do AI tạo hoặc demo thật của phong cách đó và trả về HTTP `200`.
2. **Đủ bộ 2 nơi:** Khi thêm phong cách mới, cập nhật cả `src/data/styles.ts` **và** tạo file `styles/<id>/STYLE.md`.
3. **Danh mục hợp lệ (`category`):** `'custom' | 'image' | 'video' | 'explainer' | 'artmotion' | 'stickman'`.
4. **Video demo nhẹ:** Clip tự host trong `public/demos/` cắt đúng 5 giây, nén H.264/AAC dưới `500 KB` để web tải nhanh.
5. **Giữ sạch giao diện (Apple HIG):** Không thêm nhiều nhãn rối mắt lên thẻ; giữ 3 tầng rõ ràng (Khung xem trước theo đúng tỉ lệ hình → Nhóm + `@tag` + Tiêu đề & mô tả 2 dòng → Nguồn + nút Copy).

## 3. Quy trình kiểm tra & đẩy code an toàn
1. Chạy `npm run build` (Windows PowerShell dùng `npm.cmd run build`) và đảm bảo **0 lỗi TypeScript / Vite**.
2. Kiểm tra trực quan bằng trình duyệt trước khi chốt thay đổi giao diện lớn.
3. **Ưu tiên an toàn:** Khi sửa lớn, tạo nhánh mới và mở **Pull Request** để Vercel sinh link xem trước (Preview URL) cho chủ kho duyệt trước khi merge vào `main`. Chỉ đẩy thẳng vào `main` khi chủ kho yêu cầu rõ.

## 4. Bổ sung: tiếng Việt, kết quả thử và script kiểm
- `src/data/tieng-viet.ts`: tên, mô tả, từ khóa tiếng Việt (và hình riêng) cho `explainer`, `artmotion`, `stickman`. Thêm mẫu thuộc ba nhóm này thì thêm một dòng ở đây; prompt gốc và `STYLE.md` giữ nguyên.
- Lời tả (`summaryVi` hoặc `moTa`): nói điều nhìn thấy trong demo (chất liệu, ánh sáng, màu, bố cục, chuyển động), 1-2 câu, dưới 160 ký tự, không trùng mẫu khác. `check:data` chặn các câu mẫu chung chung.
- `src/data/library.ts` nối `styles.ts` với các file dữ liệu riêng (`anh-atlas.ts`: 59 mẫu Ảnh AI; `mau-explainer-moi.ts`: 13 mẫu; `mau-lemo.ts`: 36 mẫu `lo-*` (5 mẫu `lo-*` nữa ở `mau-3d.ts`), clip CC BY 4.0 nên giữ dòng ghi công ở `STYLE.md` và `NGUON.md`; `mau-lumreels.ts`: 61 mẫu `lr-*`, MIT; `mau-quay-that.ts`: 18 mẫu Video AI `wm-*`, mỗi clip một giấy phép riêng, có clip CC BY-SA, nên giữ dòng ghi công; `mau-do-hoa-nho.ts`: 5 mẫu `mg-*`, `pc-*`, MIT; `mau-anh-gpt.ts`: 64 mẫu Ảnh AI `gp-*`, MIT, ảnh ở `public/anh-mau/gpt/`; `mau-dung-lai.ts`: 30 mẫu `cv-*` CC0, `vt-*`, `vs-*` MIT, `na-*` của NASA; `mau-phim-co.ts`: 8 mẫu `pf-*`, phim cổ phạm vi công cộng; `mau-cpp.ts`: 54 mẫu `cp-*`, MIT, giấy phép ở `public/demos/cpp-3d/NGUON.md`; `mau-3d.ts`: 42 mẫu Explainer 3D, trong đó 12 mẫu `m3-*` tự dựng bằng three.js, mã ở `public/demos/ma/m3-*.txt`). Lô mẫu mới nên để file riêng rồi nối vào `GOC`; mỗi mẫu ở file riêng phải ghi `ngayThem` (YYYY-MM-DD) để hiện trong bộ lọc "Mới thêm" (14 ngày tính từ lần bổ sung gần nhất).
- `src/data/nhom-nhu-cau.ts`: 10 mục trên thanh nhóm của web, chia theo việc người xem đang cần (Bán hàng, Kiến thức, Phim & kể chuyện...), trộn ảnh lẫn video. Giao diện không hiện tên `category`/`subCategory`. Thêm mẫu `explainer` hay `custom` thì phải ghi id vào `CHON_NHOM`; `check:data` báo nếu quên.
- `src/data/nhom-con.ts`: nhãn bên trong, nhóm con của Ảnh AI (7 nhóm) và Video AI (7 nhóm). Thêm mẫu hai loại này thì chọn một nhóm có sẵn.
- Danh mục cho AI đọc (`public/llms.txt`, `styles-index.json`, `s/*.md`) do `node scripts/generate-ai-native.mjs` sinh ra, kèm tên và lời tả tiếng Việt. Đổi dữ liệu mẫu xong phải chạy lại; `check:data` báo nếu quên. Không sửa tay các file đó.
- `src/utils/ganGiong.ts`: "Mẫu gần giống", tính từ chữ trong dữ liệu lúc build. Explainer xếp theo kiểu thể hiện ở `src/data/kieu-the-hien.ts` (xem ảnh bìa mà ghi, một mẫu được nhiều kiểu); `check:data` bắt mọi mẫu Explainer đang hiện phải ghi kiểu; đoán từ chữ chỉ là dự phòng, đúng khoảng 6/10. Gợi ý nào còn lệch thì chọn tay ở `CHON_TAY`.
- `src/utils/xepXen.ts`: thứ tự thẻ. Lô ảnh vẽ chung một cảnh ghi cùng `canh` để được trải xen giữa mẫu khác (tối đa 2 thẻ liền nhau); trong từng mục của web thì xen cả ảnh với video.
- `src/data/trang-dau.ts`: 5 mẫu nổi bật ở đầu trang và 12 thẻ đầu của "Tất cả" khi chưa lọc. Đổi mẫu nổi bật thì tạo thêm bìa ở `public/noi-bat/` (lệnh ghi trong file). Không chọn mẫu có logo hãng thật.
- `src/data/ti-le-hinh.ts`: tỉ lệ thật của hình trên thẻ, do `node scripts/tao-ti-le.mjs` sinh ra. Thêm mẫu hoặc đổi hình xong phải chạy lại; `check:data` báo nếu quên.
- `src/utils/chuyenDong.ts`: hiệu ứng của web (hình phóng từ thẻ vào chi tiết, thẻ hiện lần lượt). Chỉ dùng transform và opacity, 180 đến 420 ms; máy đặt giảm chuyển động thì tắt hết. `check:ui` kiểm cả hai; đang sửa thì chạy một đợt bằng `DOT=5 npm run check:ui`.
- Phòng chiếu (`src/components/PhongChieu.tsx`): xem mẫu toàn màn hình, link dạng `#/phong-chieu/<id>`, mã tải riêng khi mở. Chỉ dựng mẫu đang xem và hai mẫu kề, chỉ một clip chạy; `check:ui` đợt 6 kiểm việc này.
- Link gửi đi: `/m/<id>`, trang tĩnh có thẻ og và ảnh `og/<id>.jpg` 1200x630, do `scripts/lib/the-chia-se.mjs` tạo vào `dist` mỗi lần build, không commit ảnh. Mẫu có hình ngoài kho dùng ảnh chung `public/og-chung.jpg`. Địa chỉ `/m/` không có mẫu thì `vercel.json` đưa về trang chủ.
- Màu nền theo mẫu (`src/utils/mauNen.ts`): tính từ ảnh bìa trong kho lúc build (`scripts/lib/hinh-bia.mjs`, dùng `sharp`), không phải ghi tay.
- So sánh mẫu (`src/components/SoSanh.tsx`): link dạng `#/so-sanh/<id1>,<id2>,<id3>`.
- Không chạy `scripts/export-style-mds.mjs`: nó xóa cả thư mục `styles/` và chỉ biết mẫu trong `styles.ts`.
- `src/utils/search.ts`: gõ có dấu khớp đúng dấu trước; kết quả xếp theo tên, từ khóa, lời tả, rồi phần còn lại. Từ khóa tiếng Việt chỉ gắn khi demo thực sự hợp.
- `src/data/ket-qua-thu.ts`: chỉ ghi kết quả đã thử thật (công cụ, ngày, điểm).
- Mọi mẫu đang hiện phải khác nhau rõ về chất liệu, nét, ánh sáng hoặc bố cục; chỉ khác đề tài hay màu là trùng. Trước khi thêm mẫu, xếp cạnh cả kho để so. Mẫu trùng thì ghi vào `GIONG` trong `src/data/demo.ts` (id cất → id giữ): dữ liệu giữ nguyên, link và mục yêu thích cũ mở mẫu giữ lại, xóa dòng là hiện lại.
- `public/style-embeddings.json`: vector hình của mọi mẫu, cửa "Gửi video" dùng để soi trùng. Thêm mẫu hay đổi bìa thì chạy `node scripts/build-clip-embeddings.mjs` (khoảng 1–2 phút, cần `ffmpeg`).
- `src/data/demo.ts`: mẫu chưa có demo đúng thì đưa id vào `TAM_AN` (dữ liệu giữ nguyên, xóa dòng là hiện lại). File này cũng ghi demo cũ tự lưu, link mã demo cho AI đọc và file tải của mẫu dựng bằng code.
- `src/utils/copyChoAi.ts`: nội dung nút "Copy cho AI". `src/utils/taiMau.ts`: nút "Tải mẫu"; hình nên tự lưu trong kho hoặc nằm ở máy chủ cho phép tải (CORS), kèm ghi công trong `NGUON.md`.
- Hình trên thẻ (`src/components/HinhMau.tsx`): bìa tĩnh nhẹ hiện trước, clip chỉ tải khi thẻ vào gần màn hình và bị gỡ khi thẻ ra xa. Không dùng GIF hay WebP động làm `previewUrl`; đổi sang MP4 H.264 không tiếng kèm bìa.
- Cỡ file (`check:data` chặn): bìa mới trong `public/demos/` dưới 40 KB, bìa khác dưới 80 KB (ảnh lớn thì thêm bản nhẹ ở `public/anh-nho/` và ghi `biaUrl`), clip trên thẻ dưới 500 KB. Clip nén dưới 500 KB mà vỡ thì ghi vào `CLIP_NANG` (tối đa 900 KB). Clip đủ dài có tiếng để ở `clipDayDu`, tối đa 3 MB.
- `styles/<id>/STYLE.md` được đưa lên web ở `/styles/<id>/STYLE.md` khi build.
- Trước khi mở PR, sau `npm run build` chạy thêm `npm run check:data` (id/tag/hình trùng, thiếu tiếng Việt), `npm run check:links` (link hình và clip còn sống) `npm run check:ui` (bấm thử bằng Chrome headless) và `npm run check:hinh` (cuộn từng nhóm trên mạng giả lập 10 Mbps, không thẻ nào được trống).
