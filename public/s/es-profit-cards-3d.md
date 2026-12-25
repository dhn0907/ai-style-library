> **Tên tiếng Việt:** Sơ đồ thẻ bài 3D quanh vòng sáng
>
> **Lời tả:** Các thẻ bài viền vàng nằm nghiêng quanh vòng lửa sáng trên sàn đen, nối bằng ruy băng gấp khúc. Thẻ bị gạch chéo mờ đi, thẻ chính rực lên.
>
> **Từ khóa:** tài chính, lợi nhuận, doanh thu, chi phí, kinh doanh, bán hàng, sơ đồ, thẻ bài, dòng tiền, hội viên

# Sơ đồ thẻ bài 3D quanh vòng sáng (`es-profit-cards-3d`)

**3D Concept Cards Around a Glowing Ring** · 16:9 · 30 khung/giây

Các thẻ bài viền vàng nằm nghiêng quanh vòng lửa sáng trên sàn đen, nối bằng ruy băng gấp khúc. Thẻ bị gạch chéo mờ đi, thẻ chính rực lên.

## Demo cho thấy gì

Vòng lửa ghi "Lợi nhuận 104 triệu" ở giữa. Bảy thẻ lật xuống sàn. Thẻ lãi bán hàng và chi phí bị gạch chéo, xám đi. Thẻ phí hội viên nhấc lên, sáng viền, cung xanh quét nửa vòng.

Demo chỉ dùng cảnh sơ đồ thẻ, không dùng ảnh cửa hàng trong kho nguồn. Cửa hàng và con số là giả định.

## Màu

| Dùng cho | Màu trong demo |
|---|---|
| Sàn | #0d0b0a |
| Thẻ | xanh lục, mận, xanh đậm, tím than |
| Viền, chữ thẻ | vàng chuyển sắc |
| Vòng | lửa trắng cam trên đỏ sẫm |
| Ruy băng | vàng sang hồng tím |

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

## Chất liệu và ánh sáng

- Thẻ có độ dày, viền vàng mảnh, hoa văn góc, bóng đổ mềm trên sàn.
- Ruy băng gấp ba khúc: lên, ngang, xuống.
- Màu sáng chỉ chiếm ít diện tích; phần còn lại tối.

## Chữ

Tên thẻ không chân siêu đậm vàng, dòng phụ trắng nhỏ. Phụ đề trắng đậm nghiêng, viền tối, ở 86% chiều cao.

## Máy quay

Ống kính dài gần như song song, mặt sàn nghiêng 51 độ, xoay chậm 2 độ trong 8 giây và phóng 1,16 lần.

## Nhịp

| Lúc | Việc xảy ra |
|---|---|
| 0–1,5 s | Thẻ lật xuống, cách nhau 0,15 s |
| 1,4–3,8 s | Gạch hai thẻ, làm xám |
| 3,8–5,2 s | Thẻ chính nhấc lên và sáng |
| 5,2–8 s | Cung xanh quét tỉ lệ |

## Giữ đúng chất

- Một kết quả ở giữa, tối đa bảy thẻ.
- Ghi rõ nguồn hoặc "số minh họa".

## Tránh

- Chữ dài tràn thẻ: tên thẻ dưới 14 ký tự.
- Quá hai màu nhấn cùng lúc.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Premium dark 3D concept map. On a black floor with faint concentric red-gold lines, tilted trading-card tiles in teal, plum, navy and green with thin gold borders and gold-gradient titles stand around a glowing fiery ring that holds the main result. Folded ribbons in yellow-to-magenta connect cards to the ring; thin cream arrows carry small boxed labels. Telephoto near-isometric camera, slow rotation and push. Cards flip in one by one, rejected cards turn gray with a wide X, then the key card lifts and lights up while a green arc sweeps around the ring to show its share. White bold slanted captions with dark outline at the bottom.
```

## Dựng lại bằng code

1. Đọc mã demo: `https://ai-style-library.vercel.app/demos/ma/es-profit-cards-3d.txt`.
2. Giữ phần dựng hình, chỉ thay lời, nhân vật và đồ vật theo chủ đề mới.
3. Mọi vị trí phải tính từ thời gian `t`, không dùng số ngẫu nhiên hay đồng hồ lúc vẽ, để khung nào cũng vẽ lại được.
4. Dùng phông có đủ dấu tiếng Việt: Be Vietnam Pro, Inter, Montserrat, Archivo, Nunito hoặc VT323.
5. Chụp vài khung ở các mốc trong bảng Nhịp, xem chữ có tràn hay che mặt nhân vật không, rồi mới xuất cả clip.

## Nguồn

- [wechaserllc-code/explainer-style-library](https://github.com/wechaserllc-code/explainer-style-library/blob/6a5eb8caa9239144c605bf97b4e6a01f14da3835/finance/STYLE.md), giấy phép MIT.
- Demo do Viral Hub render lại từ mã đó, đổi lời sang tiếng Việt. Không liên kết với hãng game, kênh hay thương hiệu nào.
