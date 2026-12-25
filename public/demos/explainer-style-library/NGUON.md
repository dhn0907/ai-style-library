# Mẫu `es-*`

Dựng lại từ mã của [wechaserllc-code/explainer-style-library](https://github.com/wechaserllc-code/explainer-style-library) (giấy phép MIT, xem `LICENSE`; ghi chú riêng ở `NOTICE.md` của kho nguồn), commit `6a5eb8caa9239144c605bf97b4e6a01f14da3835`.

| Mẫu | Thư mục gốc |
|---|---|
| es-profit-cards-3d | finance/test |
| es-round-critters | science/test |
| es-dark-showroom-3d | brand3d/test |

## Đã đổi
- Đổi toàn bộ chữ Trung sang tiếng Việt, đổi phông sang loại có đủ dấu, bỏ rãnh lồng tiếng.
- `es-profit-cards-3d`: chỉ lấy cảnh sơ đồ thẻ, dùng cửa hàng và số giả định. Không dùng bốn ảnh cửa hàng thật của kho nguồn.
- `es-round-critters`: đổi đơn vị sang triệu tấn. Số liệu theo Schultheiss và cộng sự, PNAS 2022, như kho nguồn dẫn. Ba lớp nền vườn là ảnh do kho nguồn tạo bằng AI.
- `es-dark-showroom-3d`: đổi lời, nhãn và số sang ví dụ giả định, bỏ cảnh ghép từ ảnh AI.

Phông dùng khi render: Be Vietnam Pro, Nunito, Oswald, Montserrat (SIL Open Font License 1.1).
