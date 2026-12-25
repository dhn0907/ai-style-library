> **Tên tiếng Việt:** Game mô phỏng đời sống đời 2004
>
> **Lời tả:** Căn bếp cắt bỏ tường nhìn chéo từ trên cao, nhân vật có viên pha lê trên đầu. Máy nướng bốc cháy, các thanh nhu cầu tụt đỏ.
>
> **Từ khóa:** trò chơi, game, ngôi nhà, bếp, đời thường, hài hước, hoài cổ, thanh nhu cầu, nội thất, The Sims

# Game mô phỏng đời sống đời 2004 (`as-life-sim-2004`)

**2004 Life-Sim Game** · 9:16 · 30 khung/giây

Căn bếp cắt bỏ tường nhìn chéo từ trên cao, nhân vật có viên pha lê trên đầu. Máy nướng bốc cháy, các thanh nhu cầu tụt đỏ.

## Demo cho thấy gì

Một người đứng nướng bánh mì trong bếp. Máy nướng bốc khói rồi phụt lửa, pha lê đổi từ xanh sang đỏ, bốn thanh nhu cầu tụt, hộp thoại báo "Kỹ năng mới: Nấu ăn, cấp độ 0".

## Màu

| Dùng cho | Màu trong demo |
|---|---|
| Giao diện | xanh dương bóng, bóng chữ #123a78 |
| Pha lê tốt / xấu | #46f07a / đỏ |
| Tường | sọc xanh lơ, viền gỗ đỏ cam |
| Mép tường cắt | đen #1d1b1c |

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

## Chất liệu và ánh sáng

- Tường sau cao đủ, tường bên hạ bậc về phía máy, tường trước chỉ chừa chân 16 cm.
- Vật liệu vẽ tay, hơi mờ, ánh sáng nướng sẵn; dưới mỗi đồ vật có vệt tối mềm.
- Người đứng cứng, tay diễn là chính, nét mặt đổi trong một khung hình.
- Dấu trừ đỏ bay lên cạnh thanh đang tụt.

## Chữ

Chữ không chân bo tròn màu trắng, viền bóng xanh đậm. Tên nhu cầu tối đa 8 ký tự.

## Máy quay

Máy ở trên cao nhìn xuống chéo, góc nhìn 40 độ, tiến vào chậm khi có chuyện.

## Nhịp

| Lúc | Việc xảy ra |
|---|---|
| 0–1,3 s | Đặt bánh, gạt cần |
| 1,3–2,3 s | Khói bốc, nhân vật cúi nhìn |
| 2,3–3,0 s | Lửa phụt, pha lê chuyển đỏ, thanh tụt |
| 2,8–5 s | Hộp thoại bật ra, bong bóng hình ngọn lửa |

## Giữ đúng chất

- Tường cắt, pha lê và bảng xanh phải cùng có mặt trong khung.
- Một người, một tai nạn ngớ ngẩn, một thông báo tỉnh bơ.

## Tránh

- Ảnh chụp làm hoa văn hoặc ánh sáng bóng loáng hiện đại.
- Chép giao diện, logo hay nhân vật của game có thật.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
2004 PC life-simulation game look. Three-quarter high camera looking into a doll-house room with the front walls cut away, thick black cut edges, striped wallpaper, red window trim, tiled floor and bright lawn outside. A slightly stiff game person with painted, slightly blurry clothes; a floating faceted crystal over the head, green when fine and red in trouble; a glowing ring at the feet. Glossy blue interface: a panel with four need bars and a pop-up message box. One small domestic disaster, one deadpan message. Original interface and characters only, no real game assets.
```

## Dựng lại bằng code

1. Đọc mã demo: `https://ai-style-library.vercel.app/demos/ma/as-life-sim-2004.txt`.
2. Giữ phần dựng hình, chỉ thay lời, nhân vật và đồ vật theo chủ đề mới.
3. Mọi vị trí phải tính từ thời gian `t`, không dùng số ngẫu nhiên hay đồng hồ lúc vẽ, để khung nào cũng vẽ lại được.
4. Dùng phông có đủ dấu tiếng Việt: Be Vietnam Pro, Inter, Montserrat, Archivo, Nunito hoặc VT323.
5. Chụp vài khung ở các mốc trong bảng Nhịp, xem chữ có tràn hay che mặt nhân vật không, rồi mới xuất cả clip.

## Nguồn

- [artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills/blob/e225238a715e5533c0c8f1579eb159a2b849760a/skills/sims/template.html), giấy phép MIT.
- Demo do Viral Hub render lại từ mã đó, đổi lời sang tiếng Việt. Không liên kết với hãng game, kênh hay thương hiệu nào.
