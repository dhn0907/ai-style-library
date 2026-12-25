# Demo cũ của explainer-video

Các trang trong thư mục này chép từ [doorlessai/explainer-video](https://github.com/doorlessai/explainer-video) (giấy phép MIT, xem `LICENSE`), vì kho nguồn đã thay bằng demo mới không còn khớp tên phong cách.

| Thư mục | Commit nguồn | Mẫu |
|---|---|---|
| `42edc4a/` | `42edc4ad045927c9030781865b057f532beff629` | 16 mẫu |
| `b7d78ce/` | `b7d78cedf74c957a52d1a13996303660f0c2f929` | product-hunt-teaser, bento-keynote, social-thread-viral, cyberpunk-glitch, cinema-code-diff |

Mỗi thư mục có `runtime/` lấy đúng từ commit của nó, chỉ gồm file mà demo cần. `42edc4a/` lấy từ `docs/demos` và `docs/runtime`; `b7d78ce/` cũng vậy.

## Chỗ đã sửa so với bản gốc
- `42edc4a/demos/pricing-tier-magnet` và `before-after-ux-slider`: sửa dấu nháy lệch (`"...'`) ở các dòng `import`, vì bản gốc không chạy được.
- `42edc4a/runtime/repo-payload.js`: bỏ ký tự HTML trong dữ liệu nhận từ `?payload=`, để không ai chèn mã vào trang qua link.

Clip `public/demos/ev-<id>.mp4` và ảnh `ev-<id>.webp` của 21 mẫu quay từ chính các demo này.

## Clip và ảnh bìa của 111 mẫu còn lại
Clip `public/demos/ev-<id>.mp4`, ảnh bìa `ev-<id>.webp` và ảnh `ev-<id>.jpg` của các mẫu `ev-` không nằm trong bảng trên làm từ WebP động ở `docs/cards/` của kho nguồn (bản tải ngày 25/12/2026), cùng giấy phép MIT.

Thay đổi: đổi WebP động sang MP4 không tiếng cho nhẹ, giữ đủ độ dài và tốc độ; trích một khung làm ảnh bìa. Không sửa nội dung hình.
