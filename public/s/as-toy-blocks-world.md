> **Tên tiếng Việt:** Người đồ chơi khối tròn cạnh
>
> **Lời tả:** Lớp học 3D màu tươi, các bạn nhỏ tay chân khối tròn cạnh. Sàn vỡ thành dung nham, cậu mũ len vàng nhảy qua từng bàn học.
>
> **Từ khóa:** trò chơi, game, trẻ em, đồ chơi, lớp học, trường học, dung nham, màu tươi, dễ thương, Roblox

# Người đồ chơi khối tròn cạnh (`as-toy-blocks-world`)

**Rounded Toy-Block World** · 9:16 · 30 khung/giây

Lớp học 3D màu tươi, các bạn nhỏ tay chân khối tròn cạnh. Sàn vỡ thành dung nham, cậu mũ len vàng nhảy qua từng bàn học.

## Demo cho thấy gì

Sàn lớp học nứt từ cuối lớp ra trước và hóa dung nham cam. Cậu bé mũ len vàng, áo xanh nhảy qua ba chiếc bàn rồi đứng ăn mừng trên bàn giáo viên. Bạn áo sọc rơi xuống và vỡ thành khối, kèm chữ "ối".

## Màu

| Dùng cho | Màu trong demo |
|---|---|
| Nhân vật chính | áo #2f7be0, mũ #ffc928 |
| Dung nham | cam vàng #f6b73c |
| Lớp học | kem, bảng xanh lá |
| Chữ | trắng, viền #1b1a20 |

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

## Chất liệu và ánh sáng

- Đầu, thân, tay chân là khối bo tròn cạnh; mặt là hình phẳng dán lên.
- Nhựa bóng nhẹ, bóng đổ mềm, sáng đều, không góc tối.
- Hoa văn đơn giản: sọc, ngôi sao, tia chớp.

## Chữ

Không chân siêu đậm cỡ 100 px trở lên, trắng viền đen dày. Mỗi lần 1 đến 2 từ, từ cuối tối đa 8 ký tự và to nhất.

## Máy quay

Góc rộng 58 độ, máy ngang ngực và lùi trước nhân vật; hất lên khi nhảy.

## Nhịp

| Lúc | Việc xảy ra |
|---|---|
| 0–2 s | Sàn nứt dần, chữ đầu |
| 2–2,8 s | Chạy đà, nhảy, chữ cuối đập vào |
| 2,8–3,5 s | Bạn phía sau rơi, "ối" |
| 3,5–5 s | Ăn mừng, nhún vai |

## Giữ đúng chất

- Tắt tiếng vẫn hiểu.
- Vui, không đáng sợ: ai thua thì vỡ thành khối.

## Tránh

- Nhân vật chính mặc màu cam, sẽ chìm vào dung nham.
- Logo, gương mặt hay trang phục của game có thật.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Bright 3D toy-block game world. Children built from rounded box limbs and cylinder-like heads with simple printed faces, glossy plastic shading, soft shadows, saturated primary colors, a cheerful classroom with bunting, desks and a chalkboard. Wide lens, camera low and in front of the hero. Captions are one or two words at a time, huge white extra-bold letters with a thick black outline in the lower third; the last word slams in bigger. One silly problem, one hero, one payoff. Original characters, no real game logo or avatars.
```

## Dựng lại bằng code

1. Đọc mã demo: `https://ai-style-library.vercel.app/demos/ma/as-toy-blocks-world.txt`.
2. Giữ phần dựng hình, chỉ thay lời, nhân vật và đồ vật theo chủ đề mới.
3. Mọi vị trí phải tính từ thời gian `t`, không dùng số ngẫu nhiên hay đồng hồ lúc vẽ, để khung nào cũng vẽ lại được.
4. Dùng phông có đủ dấu tiếng Việt: Be Vietnam Pro, Inter, Montserrat, Archivo, Nunito hoặc VT323.
5. Chụp vài khung ở các mốc trong bảng Nhịp, xem chữ có tràn hay che mặt nhân vật không, rồi mới xuất cả clip.

## Nguồn

- [artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills/blob/e225238a715e5533c0c8f1579eb159a2b849760a/skills/roblox/template.html), giấy phép MIT.
- Demo do Viral Hub render lại từ mã đó, đổi lời sang tiếng Việt. Không liên kết với hãng game, kênh hay thương hiệu nào.
