> **Tên tiếng Việt:** Thí nghiệm "nếu… thì sao" 3D hoạt hình
>
> **Lời tả:** Người 3D hoạt hình mặc giáp sắt trên nền trời xanh trơn, chịu kiếm, chùy rồi tên bắn. Vòng sóng đỏ lan trên thép cho thấy lực truyền.
>
> **Từ khóa:** thí nghiệm, giả sử, khoa học, vật lý, lịch sử, áo giáp, kiểm tra độ bền, quay chậm, kiến thức, Zack D. Films

# Thí nghiệm "nếu… thì sao" 3D hoạt hình (`as-what-if-3d`)

**3D Cartoon What-If Explainer** · 9:16 · 30 khung/giây

Người 3D hoạt hình mặc giáp sắt trên nền trời xanh trơn, chịu kiếm, chùy rồi tên bắn. Vòng sóng đỏ lan trên thép cho thấy lực truyền.

## Demo cho thấy gì

Sáu cảnh: hiệp sĩ chém vào áo lưới sắt, lưỡi kiếm tóe lửa, chùy gai nện vào giáp tấm, sóng đỏ lan khắp tấm thép, cung thủ bắn, mũi tên cắm vào giáp và nhân vật há miệng kêu.

Demo dùng bộ dựng hình của kho nguồn, đã bỏ ba cảnh có súng đạn và viết lại lời tiếng Việt.

## Màu

| Dùng cho | Màu trong demo |
|---|---|
| Trời | #2b78d6 xuống #92c3f2 |
| Sàn | #a9cdf1 |
| Thép | xám bóng, phản chiếu hộp đèn |
| Sóng lực | đỏ phát sáng |

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

## Chất liệu và ánh sáng

- Người là khối đơn giản, mắt và miệng to; đồ vật thì giống thật để thấy tương phản.
- Mỗi cảnh một ý, nền luôn trống.
- Va chạm quay chậm, tia lửa, sóng đỏ đồng tâm lan theo mặt cong.

## Chữ

Không chân đậm, trắng, bóng mềm, 1 đến 3 từ mỗi lần, đặt ở khoảng 3/4 chiều cao.

## Máy quay

Góc nhìn 30 đến 40 độ, trôi chậm về phía điểm va; rung ngắn khi chạm. Cắt cứng, một lần tối màn hình ở chữ "Nhưng".

## Nhịp

| Lúc | Việc xảy ra |
|---|---|
| 0–4,4 s | Kiếm chém, áo lưới chỉ tóe lửa |
| 4,4–9,7 s | Chùy nện, lực lan khắp tấm thép |
| 9,7 s | Tối màn hình, "Nhưng" |
| 9,9–15,6 s | Mũi tên dồn lực vào một điểm |

## Giữ đúng chất

- Câu hỏi, thử, "nhưng", cơ chế.
- Kiểm tra sự thật trước khi viết lời.

## Tránh

- Máu me, súng đạn trong video bán hàng.
- Chữ dài hơn ba từ.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
3D cartoon what-if explainer. Simple smooth cartoon people with big expressive faces and separate rounded limbs, realistic brushed metal props, plain bright blue studio sky fading to a pale floor, soft daylight shadows, gentle depth of field. Show a question, a test, a surprising 'but', and the mechanism: on impact use slow motion, sparks, a short camera shake and glowing red concentric ripples spreading across the surface to visualize force. Fast hard cuts every two to three seconds. Captions of one to three words, white bold sans-serif, lower third. No blood, no gore.
```

## Dựng lại bằng code

1. Đọc mã demo: `https://ai-style-library.vercel.app/demos/ma/as-what-if-3d.txt`.
2. Giữ phần dựng hình, chỉ thay lời, nhân vật và đồ vật theo chủ đề mới.
3. Mọi vị trí phải tính từ thời gian `t`, không dùng số ngẫu nhiên hay đồng hồ lúc vẽ, để khung nào cũng vẽ lại được.
4. Dùng phông có đủ dấu tiếng Việt: Be Vietnam Pro, Inter, Montserrat, Archivo, Nunito hoặc VT323.
5. Chụp vài khung ở các mốc trong bảng Nhịp, xem chữ có tràn hay che mặt nhân vật không, rồi mới xuất cả clip.

## Nguồn

- [artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills/blob/e225238a715e5533c0c8f1579eb159a2b849760a/skills/zach-d-films/SKILL.md), giấy phép MIT.
- Demo do Viral Hub render lại từ mã đó, đổi lời sang tiếng Việt. Không liên kết với hãng game, kênh hay thương hiệu nào.
