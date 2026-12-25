> **Tên tiếng Việt:** Karaoke đĩa VCD hoàng hôn
>
> **Lời tả:** Nền biển hoàng hôn mờ nhòe, hàng dừa đen, lời hát viền dày đổi màu theo nhịp, có nhãn NAM và NỮ như đĩa karaoke xưa.
>
> **Từ khóa:** karaoke, đĩa VCD, hoàng hôn, biển, lời bài hát, hoài niệm, song ca, hài

# Karaoke đĩa VCD hoàng hôn (`lr-karaoke-vcd`)

**VCD Karaoke Sunset** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Nền biển hoàng hôn mờ nhòe, hàng dừa đen, lời hát viền dày đổi màu theo nhịp, có nhãn NAM và NỮ như đĩa karaoke xưa.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Early-2000s Vietnamese karaoke VCD look. A slightly blurry, over-saturated tropical sunset: magenta and orange sky, sun on the sea, black palm silhouettes, glitter on the waves, soft video noise. Two lines of thick outlined lyrics at the bottom fill with colour syllable by syllable in time with the song; blue tag for the male part, pink for the female part, four dots count in. Cheesy wipe transitions to a waterfall. Sincere and funny.
```

Ví dụ chủ đề: Lương về tiêu như mưa.

## Hợp với

- Chế lời hài hước
- Hoài niệm thế hệ 8x 9x
- Lời nhắn theo nhịp nhạc

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền hoàng hôn (shader): trời gradient cam `#FF8A3D` (chân trời) → hồng `#FF5E8A` → tím `#6A3FA0` (đỉnh); mặt trời tròn vàng trắng `#FFF1B0` ở 38% chiều cao có quầng loá lớn; biển tím xanh `#3B2E6E` có cột phản chiếu vàng lấp lánh dưới mặt trời; 3 cây dừa nghiêng đen in bóng `#1A0F24` ở mép trái và phải; vài cánh chim chữ V đen bay xa.
- Cảnh 2 (từ 4,9s, đổi bằng hoà tan): thác nước trắng giữa vách đá xanh tím trong ánh chiều; cùng chất nhoè.
- Chất VCD (bắt buộc): ảnh mềm (render ½ độ phân giải rồi phóng to), lệch kênh đỏ sang phải ~3px và xanh sang trái ~2px, bão hoà màu cao, 1 dải nhiễu băng ngang cao 3–5% trôi từ dưới lên (nhoè sáng, lệch ngang), vân quét ngang mờ alpha 0,08, mép khung tối nhẹ.
- Chữ lời: `'Be Vietnam Pro'` 800 ~84px, chưa hát = trắng `#FFFFFF`; viền xanh đậm `#0B1B6B` dày (thấy ~6px, dùng `-webkit-text-stroke: 12px` + `paint-order: stroke fill`) và bóng đặc đen (4, 4).
- Màu tô theo giọng: NAM = xanh lơ `#22B8FF`, NỮ = hồng cánh sen `#FF3FA4`, SONG CA = vàng `#FFE23A`. Phần đã hát đổi màu chữ, viền vẫn xanh đậm.
- Nhãn giọng: ô chữ nhật bo 6px, nền cùng màu giọng, chữ trắng `'Be Vietnam Pro'` 800 40px, viền trắng 3px, đặt đầu dòng.
- Bốn chấm đếm nhịp: 4 hình tròn đường kính 34px màu đỏ `#FF2A2A` viền trắng 4px, xếp ngang cách 22px ngay trên dòng lời đầu.
- Tên bài: `'Lobster'` 400 ~120px vàng `#FFE23A` viền đỏ thẫm `#8A0A1A` 8px + bóng đổ đen; `dong_phu` `'Be Vietnam Pro'` 700 44px trắng viền xanh đậm.
- Hình mờ kênh: góc trên phải `<tên kênh>` `'Be Vietnam Pro'` 700 32px trắng alpha 0,55 (như hình mờ hãng đĩa nhưng là kênh của người dùng).

## Chuyển động

- Chữ karaoke KHÔNG bật nảy hay xoay: chỉ hiện/tắt cắt thẳng và tô màu quét ngang, đúng chất đĩa.
- Tô màu chạy theo nhịp ~0,4s/từ, cạnh tô thẳng đứng sắc.
- Nền luôn chuyển động chậm: mặt trời loá nhấp nháy, sóng lấp lánh, dừa đung đưa nhẹ, mây trôi; camera "quay tay" lia ngang chậm 1% khung/giây.
- Dải nhiễu băng lướt lên mỗi ~2,5s (0,2 / 2,7 / 5,2 / 7,2s), mỗi lần 0,4s.
- Chuyển cảnh nền chỉ bằng hoà tan.

## Đừng làm

- Đừng chép lời, tên bài hát, tên ca sĩ, logo hãng đĩa hay cảnh quay có thật.
- Đừng làm ảnh nét căng, màu phẳng hiện đại: phải nhoè, lệch kênh, có nhiễu băng.
- Đừng cho chữ lời nảy, xoay, hiệu ứng mạng xã hội; karaoke chỉ hiện/tắt và tô màu.
- Đừng đặt lời ở giữa khung hay trên cao; lời luôn ở 1/3 dưới, dòng 1 canh trái, dòng 2 canh phải.
- Đừng dùng phong cảnh kiểu Nhật/Trung (núi Phú Sĩ, chùa mái cong, hoa anh đào); cảnh là biển dừa, thác nước, ruộng Việt.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-karaoke-vcd.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/158.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 158](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/158.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
