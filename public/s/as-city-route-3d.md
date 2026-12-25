> **Tên tiếng Việt:** Bản đồ phố trắng 3D vẽ đường đi
>
> **Lời tả:** Thành phố khối trắng nhìn chéo từ trên cao. Vệt xanh dương chạy qua từng góc phố đến ghim đỏ, kèm thẻ số phút và quãng đường.
>
> **Từ khóa:** bản đồ, chỉ đường, giao hàng, vận chuyển, thành phố, địa chỉ cửa hàng, quãng đường, kho hàng, tối giản

# Bản đồ phố trắng 3D vẽ đường đi (`as-city-route-3d`)

**White 3D City Route** · 9:16 · 30 khung/giây

Thành phố khối trắng nhìn chéo từ trên cao. Vệt xanh dương chạy qua từng góc phố đến ghim đỏ, kèm thẻ số phút và quãng đường.

## Demo cho thấy gì

Chấm xanh rời điểm đầu, vệt xanh kéo dài qua sông và rẽ theo ô phố. Thẻ góc trái đếm phút còn lại. Ghim đỏ rơi xuống ở đích, thẻ tên kho hiện ra.

## Màu

| Dùng cho | Màu trong demo |
|---|---|
| Nền, đường | #eef0f1 |
| Nhà | trắng #fafaf8, mặt bên #cfd3d6 |
| Tuyến | xanh #2f7cf6 |
| Ghim | đỏ #f0483e |
| Sông / công viên | #9fcbf2 / #d3e9c6 |

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

## Chất liệu và ánh sáng

- Nhà là hộp trơn, không cửa sổ, khối cao thấp ngẫu nhiên.
- Ánh sáng trắng đều, bóng ngắn và nhạt.
- Tuyến đường dày, góc bo tròn, có viền trắng mảnh.

## Chữ

Không chân đậm vừa, chữ chính #16181b, chữ phụ #6b6f75, trên thẻ trắng bo góc.

## Máy quay

Nhìn chéo từ trên, góc nhìn hẹp 30 độ, bám theo chấm xanh rồi lùi ra cho thấy cả tuyến.

## Nhịp

| Lúc | Việc xảy ra |
|---|---|
| 0–2,6 s | Tuyến tự vẽ, số phút giảm |
| 2,6–3 s | Ghim rơi, nảy nhẹ |
| 3–5 s | Lùi máy, thẻ điểm đến |

## Giữ đúng chất

- Một tuyến, một ghim.
- Nói rõ đây là bản đồ minh họa nếu không dùng số đo thật.

## Tránh

- Thêm mũi tên, nhiều chú thích.
- Giao diện của ứng dụng bản đồ có thật.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Clean 3D navigation map. A city of plain white boxes with soft gray shadows seen from a high three-quarter angle, pale gray streets, a light blue river with bridges and small green parks with round trees. A thick rounded blue route line draws itself block by block behind a moving blue dot; camera follows, then pulls back when a glossy red pin drops at the destination. White rounded cards show minutes left and distance in a simple sans-serif. Calm, one route, one pin, no extra arrows, no real map brand.
```

## Dựng lại bằng code

1. Đọc mã demo: `https://ai-style-library.vercel.app/demos/ma/as-city-route-3d.txt`.
2. Giữ phần dựng hình, chỉ thay lời, nhân vật và đồ vật theo chủ đề mới.
3. Mọi vị trí phải tính từ thời gian `t`, không dùng số ngẫu nhiên hay đồng hồ lúc vẽ, để khung nào cũng vẽ lại được.
4. Dùng phông có đủ dấu tiếng Việt: Be Vietnam Pro, Inter, Montserrat, Archivo, Nunito hoặc VT323.
5. Chụp vài khung ở các mốc trong bảng Nhịp, xem chữ có tràn hay che mặt nhân vật không, rồi mới xuất cả clip.

## Nguồn

- [artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills/blob/e225238a715e5533c0c8f1579eb159a2b849760a/skills/map-route/template.html), giấy phép MIT.
- Demo do Viral Hub render lại từ mã đó, đổi lời sang tiếng Việt. Không liên kết với hãng game, kênh hay thương hiệu nào.
