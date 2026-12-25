> **Tên tiếng Việt:** Xây nhà bằng khối vuông tự xếp
>
> **Lời tả:** Từng khối đá, gỗ rơi xuống tự xếp thành ngôi nhà nhỏ trên đồi cỏ khối vuông. Ống khói đáp xuống, cửa sổ sáng đèn, khói bay lên.
>
> **Từ khóa:** trò chơi, game, xây dựng, ngôi nhà, khối vuông, quá trình, từng bước, nhà đất, điểm ảnh, Minecraft

# Xây nhà bằng khối vuông tự xếp (`as-voxel-build`)

**Self-Building Voxel House** · 9:16 · 30 khung/giây

Từng khối đá, gỗ rơi xuống tự xếp thành ngôi nhà nhỏ trên đồi cỏ khối vuông. Ống khói đáp xuống, cửa sổ sáng đèn, khói bay lên.

## Demo cho thấy gì

Đồi cỏ khối vuông dưới trời xanh. Móng đá, tường ván, mái gỗ rơi xuống từng khối theo thứ tự. Khối cuối là ống khói; đúng lúc đó đèn trong nhà bật sáng.

## Màu

| Dùng cho | Màu trong demo |
|---|---|
| Trời | #86b3f5 |
| Cỏ | xanh lá nhiều sắc độ |
| Đá / gỗ | #7d7a76 / nâu #5a3a20 |
| Đèn cửa sổ | cam #ffa748 |

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

## Chất liệu và ánh sáng

- Mọi hoa văn là ảnh 16x16 vẽ bằng code, phóng không làm mịn.
- Mỗi khối có giờ rơi riêng, nảy nhẹ khi chạm.
- Nắng trắng ngả vàng, bóng đổ rõ, sương nhạt ở chân trời.

## Chữ

Phông điểm ảnh màu trắng, bóng cứng lệch xuống phải. Dòng đầu rơi vào từng chữ, dòng hai to gấp rưỡi. Demo dùng VT323 vì có dấu tiếng Việt.

## Máy quay

Góc nhìn 45 độ, xoay chậm quanh ngôi nhà và lùi nhẹ.

## Nhịp

| Lúc | Việc xảy ra |
|---|---|
| 0–1 s | Xếp móng và khung |
| 1–2,6 s | Tường rồi mái |
| 2,7 s | Ống khói đáp xuống, dòng hai |
| 2,7–5 s | Đèn sáng, khói bay |

## Giữ đúng chất

- Thứ tự móng, tường, mái, khối cuối.
- Một công trình, một khoảnh khắc trả thưởng.

## Tránh

- Hoa văn độ nét cao, bo tròn cạnh.
- Hình ảnh lấy từ game có thật.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Voxel block world. A small cottage builds itself block by block on a grassy cube-terrain hill: stone foundation, plank walls, dark wood roof, then the chimney drops in last, the windows light up and square smoke rises. Every texture is a 16x16 pixel image with hard edges. Clear daylight, blue sky with flat blocky clouds, square trees. Camera orbits slowly and rises slightly. Pixel-font caption in white with a hard dark drop shadow at the top; second line larger at the payoff. No real game textures, logo or characters.
```

## Dựng lại bằng code

1. Đọc mã demo: `https://ai-style-library.vercel.app/demos/ma/as-voxel-build.txt`.
2. Giữ phần dựng hình, chỉ thay lời, nhân vật và đồ vật theo chủ đề mới.
3. Mọi vị trí phải tính từ thời gian `t`, không dùng số ngẫu nhiên hay đồng hồ lúc vẽ, để khung nào cũng vẽ lại được.
4. Dùng phông có đủ dấu tiếng Việt: Be Vietnam Pro, Inter, Montserrat, Archivo, Nunito hoặc VT323.
5. Chụp vài khung ở các mốc trong bảng Nhịp, xem chữ có tràn hay che mặt nhân vật không, rồi mới xuất cả clip.

## Nguồn

- [artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills/blob/e225238a715e5533c0c8f1579eb159a2b849760a/skills/minecraft/template.html), giấy phép MIT.
- Demo do Viral Hub render lại từ mã đó, đổi lời sang tiếng Việt. Không liên kết với hãng game, kênh hay thương hiệu nào.
