> **Tên tiếng Việt:** Hoa văn trống đồng tỏa sáng
>
> **Lời tả:** Mặt trống đồng xanh rêu với ngôi sao giữa tâm, vòng chim lạc quay chậm, hàng trăm đốm vàng bắn ra thành hoa.
>
> **Từ khóa:** trống đồng, Đông Sơn, chim lạc, Việt Nam, hoa văn, lịch sử, đốm sáng, hào hùng

# Hoa văn trống đồng tỏa sáng (`lr-bronze-drum`)

**Bronze Drum Radiance** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Mặt trống đồng xanh rêu với ngôi sao giữa tâm, vòng chim lạc quay chậm, hàng trăm đốm vàng bắn ra thành hoa.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
The face of an ancient Dong Son bronze drum seen straight on: green patina, a many-pointed star in the centre, concentric rings of flying birds, dotted bands and geometric borders in fine engraved lines. The rings rotate slowly in opposite directions. On each beat, hundreds of golden sparks shoot out from the star in flower-like radial waves, like an arcade bullet pattern. Small score and progress bar around the edge, heavy slab headline in cream and orange.
```

Ví dụ chủ đề: Hoa văn trên mặt trống đồng kể chuyện gì.

## Hợp với

- Lịch sử, văn hóa Việt Nam
- Thử thách, đếm ngày
- Mở đầu trang nghiêm

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền: đồng xanh patina, gradient tròn từ tâm `#4F9480` → `#2F6B5C` (45%) → `#10302A` ở mép; loang lổ bằng ~2.600 đốm tròn mờ (sáng `rgba(120,200,170,.07)`, tối `rgba(10,40,30,.10)`), bán kính 4–30px.
- Hoa văn nổi: nét đồng vàng `#D8B067` dày 3–4px, mỗi nét có bóng xanh đậm `#1D4A3F` lệch xuống 3px (cảm giác đúc nổi). Không tô màu khác cho hoa văn.
- Vành hoa văn từ tâm ra (bán kính, tâm trống ở 50% ngang, 55% dọc): vòng chấm tròn kép r 175–235 (30 vòng nhỏ có chấm giữa); vạch bậc thang r 262–300 (96 vạch); dải chim bay r 330–470 (10 chim dáng cò mỏ dài, cánh tam giác); răng cưa r 500–540; vòng tròn tiếp tuyến r 570–640 (44 vòng kép); gạch chéo r 668–760 (160 nét). Các vòng tròn ranh giới đơn ở 150, 470, 640, 760, 790.
- Ánh mài mòn: quầng sáng kem `rgba(255,235,190,.22)` lệch lên trái tâm; viền tối `rgba(4,14,12,.8)` ở 4 góc.
- Đạn: lõi kem `#FFF0C8` → cam `#FF962A` → trong suốt, bán kính lõi 6–9px, quầng ×3,2; vệt đuôi gradient cam dài ~70px; cộng sáng (`lighter`).
- Ngôi sao chữ ký: sao 14 cánh đồng `#F2B552` viền nâu `#7A4210`, tâm tròn kem `#FFF6DC` r 40, 14 tia mảnh nâu; quầng cam r 420; vòng sóng xung kích kem.
- Tàu người chơi: tam giác trắng xanh `#F4FFF9` cao ~60px, chấm đỏ `#E5492B` ở giữa, vòng nét đứt `rgba(200,255,235,.5)` r 54, nhãn mono "KHE AN TOÀN" bên phải.
- Chữ: tiêu đề `'Alfa Slab One'` 400, ~104px, kem `#FFF4DC`, cụm nhấn cam `#FF9A2E`, bóng khối 2 lớp `#6B3A12` (6px) và `#2B1405` (10px) + quầng cam. HUD và nhãn mốc `'Bungee'` 400 màu `#FFD9A0`; nhãn nhỏ `'JetBrains Mono'` 600 màu `#BFE3D6`, giãn chữ 3px.
- Ký hiệu ◆ (mạng) và `×` vẽ bằng path/canvas, không gõ ký tự đặc biệt.

## Chuyển động

- Không bao giờ đứng im trước 4,8s: luôn có đạn bay và ít nhất 2 vành hoa văn quay ngược chiều.
- Khoảnh khắc đông cứng là lần duy nhất cả cảnh dừng; phải dừng gắt (không ease) để người xem cảm nhận "pause game".
- Đạn bay theo hàm của t: `a = a0 + w·t`, `r = r0 - v·t` (xoắn vào) hoặc theo vành cánh hoa `r = R + A·sin(k·a)`; khi r < 60 thì sinh lại ở ngoài (dùng `mod`).
- Camera đứng yên, chỉ rung nhẹ 3,6–4,8s và giật 1 lần khi sao bung.
- Chữ vào bằng dập (scale lớn → 1), không fade mềm.

## Đừng làm

- Đừng đổi nền sang đen/tím kiểu game thường; nền luôn là đồng xanh patina có hoa văn nổi.
- Đừng tô hoa văn nhiều màu; chỉ nét đồng vàng + bóng xanh đậm.
- Đừng để đạn thưa (< 150 viên) hay đứng im trước 4,8s.
- Đừng chép nguyên một mặt trống thật; hoa văn tái cấu trúc bằng hình học.
- Đừng thả chữ bằng fade chậm hay dùng font tròn mềm.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-bronze-drum.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/126.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 126](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/126.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
