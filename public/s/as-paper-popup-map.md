> **Tên tiếng Việt:** Giấy cắt dựng nổi trên bàn báo cũ
>
> **Lời tả:** Bản đồ giấy gấp nếp trên bàn trải báo cũ, máy bay giấy kéo đường đỏ. Núi in chấm bật dựng lên, tiêu đề được quét bút vàng.
>
> **Từ khóa:** bản đồ, giấy, cắt dán, địa lý, du lịch, máy bay, báo chí, bút dạ quang, giải thích, Vox

# Giấy cắt dựng nổi trên bàn báo cũ (`as-paper-popup-map`)

**Paper Pop-Up Explainer** · 9:16 · 30 khung/giây

Bản đồ giấy gấp nếp trên bàn trải báo cũ, máy bay giấy kéo đường đỏ. Núi in chấm bật dựng lên, tiêu đề được quét bút vàng.

## Demo cho thấy gì

Máy quay lướt trên bản đồ giấy, máy bay giấy bay từ châu Âu về phía đông theo đường đứt đỏ. Tới vùng vàng thì núi giấy bật lên chặn đường, thẻ câu hỏi dựng dậy, bút vàng quét đáp án.

## Màu

| Dùng cho | Màu trong demo |
|---|---|
| Giấy | #f6f0e3, bóng #b9ad98 |
| Màu nhấn duy nhất | vàng #ffd800 |
| Đường đi | đỏ #e0261c |
| Mực | #2a2725 |

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

## Chất liệu và ánh sáng

- Mọi thứ là giấy thật có độ dày, mép cắt và bóng đổ.
- Ảnh đen trắng in chấm rồi cắt theo hình.
- Đèn ấm rọi từ trái, hậu cảnh mờ, chuyển động nhảy hai khung một lần.

## Chữ

Tiêu đề có chân cỡ lớn trên thẻ kem, 1 đến 2 dòng, mỗi dòng dưới 16 ký tự. Nhãn địa danh không chân đậm trên mẩu giấy trắng.

## Máy quay

Nhìn xuống bàn 52 đến 60 độ, góc nhìn 38 độ, lướt theo máy bay rồi hạ thấp khi núi bật lên.

## Nhịp

| Lúc | Việc xảy ra |
|---|---|
| 0–1,8 s | Máy bay kéo đường đỏ |
| 1,8–2,5 s | Giấy phồng, núi bật dựng |
| 2,5–3,2 s | Thẻ câu hỏi đứng dậy, bút vàng quét, nhãn số dán vào |
| 3,2–5 s | Máy bay vòng tránh |

## Giữ đúng chất

- Vật được nói tới trong câu hỏi phải là vật chuyển động.
- Một câu hỏi, một con số, vài địa danh.

## Tránh

- Băng dính, logo, nhiều màu nhấn.
- Chữ dưới 44 px.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Tactile paper-craft explainer on a real desk. A folded paper relief map lies over old newsprint and graph paper; a black-and-white halftone paper airplane drags a red route line across it. At the reveal, halftone paper mountains pop up like a pop-up book in front of a flat yellow circle, a cream paper headline card stands up and a yellow highlighter swipes the key words, then a yellow number label slaps on. Warm lamp from the left, real paper shadows, shallow depth of field, animation stepped on twos. Yellow is the only loud color, red only for lines. No logo.
```

## Dựng lại bằng code

1. Đọc mã demo: `https://ai-style-library.vercel.app/demos/ma/as-paper-popup-map.txt`.
2. Giữ phần dựng hình, chỉ thay lời, nhân vật và đồ vật theo chủ đề mới.
3. Mọi vị trí phải tính từ thời gian `t`, không dùng số ngẫu nhiên hay đồng hồ lúc vẽ, để khung nào cũng vẽ lại được.
4. Dùng phông có đủ dấu tiếng Việt: Be Vietnam Pro, Inter, Montserrat, Archivo, Nunito hoặc VT323.
5. Chụp vài khung ở các mốc trong bảng Nhịp, xem chữ có tràn hay che mặt nhân vật không, rồi mới xuất cả clip.

## Nguồn

- [artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills/blob/e225238a715e5533c0c8f1579eb159a2b849760a/skills/vox/template.html), giấy phép MIT.
- Demo do Viral Hub render lại từ mã đó, đổi lời sang tiếng Việt. Không liên kết với hãng game, kênh hay thương hiệu nào.
