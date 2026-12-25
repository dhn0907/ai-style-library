> **Tên tiếng Việt:** Tem thư xé đôi đóng dấu
>
> **Lời tả:** Con tem răng cưa trên giấy gói nâu bị xé làm đôi lộ hình bên trong, dấu bưu điện đỏ đóng cộp xuống.
>
> **Từ khóa:** tem thư, bưu điện, con dấu, giấy nâu, mở hộp, đơn hàng, cổ điển, xé giấy

# Tem thư xé đôi đóng dấu (`lr-postage-stamp`)

**Postage Stamp Tear** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Con tem răng cưa trên giấy gói nâu bị xé làm đôi lộ hình bên trong, dấu bưu điện đỏ đóng cộp xuống.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Everything happens on brown kraft paper like a parcel. A large postage stamp with perforated edges, printed in cream and deep teal with fine engraved lines, lies in the centre. It tears down the dotted middle, the two halves slide apart and tilt, and a red circular postmark slams across them with ink texture and a small shake. A barcode shipping label and wavy cancel lines below. Slab-serif headline in dark brown with one red phrase.
```

Ví dụ chủ đề: Đơn hàng đi nửa vòng Trái Đất.

## Hợp với

- Mở hộp, giao hàng
- So sánh hai phần
- Ưu đãi có hạn

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền thùng kraft `#C79A62`, thớ giấy ngang (sọc mảnh nâu `rgba(90,56,26,0.35)` dài, hướng ngang), hạt li ti.
- Băng keo ngang rộng ~4% khung, màu `#E3C48D` 55%, chữ nâu `#8D6131` `'IBM Plex Mono'` 600 letter-spacing 6px chạy lặp.
- Tem: giấy kem `#F6EEDB`, mép răng cưa (lỗ tròn ~16px cách nhau ~32px), khung đôi lam mòng két `#1F5A66` (10px + 2px), ô tranh lam rất nhạt `#DDE8E4`, vật vẽ nét lam 6–7px kiểu khắc, đổ bóng bằng gạch chéo lam (hatch 30°). Dải đáy tem lam đặc chứa con_so to kem và ten_mon chữ nhỏ kem, dòng cuối vàng `#E9B949`.
- Tem nghiêng −3°, đổ bóng nâu `#3A2410` lệch (10,18) mờ ~14px.
- Dấu bưu điện: đỏ `#C4271F`, 2 vòng tròn (9px, 5px), chữ chạy theo cung trên + cung dưới, nhãn + con số `'Alfa Slab One'` ở giữa; bên phải là 4 đường lượn sóng hủy tem. Mực sần: mép rỗ, chỗ đậm chỗ nhạt, đốm mực văng.
- Phiếu gửi: thẻ kem `#F3EAD6` đầu thẻ nâu đen `#2B1A0D`, mã vạch đen dưới, nghiêng −5°.
- Dấu oval: viền đỏ oval, chữ `'Alfa Slab One'` + dòng mono, nghiêng 6°, mực sần.
- Chữ: tiêu đề `'Alfa Slab One'` 96px nâu đen `#2B1A0D`, dòng 2 đỏ `#B8261F`. Chữ nhỏ `'IBM Plex Mono'` 600, letter-spacing 3–8px.

## Chuyển động

- Vật lý giấy: rơi có nảy, xé có lực cản (ease-in rồi giật), dấu đập cực nhanh (≤ 0,1s) có rung khung.
- Mỗi 0,5–0,8s một sự kiện mới; cao trào dồn vào 3,6–4,8s.
- Luôn chạy: băng keo trôi chữ, bóng tem thở nhẹ ±2px, hạt giấy kraft đổi mẫu 8 lần/giây (rất nhẹ).
- Camera đứng yên, chỉ lắc khung lúc dấu đập.
- Chữ vào bằng dập/gõ, không trượt mềm dài.

## Đừng làm

- Đừng vẽ tem kiểu ảnh chụp hay gradient; tem là nét khắc lam 1 màu + kem.
- Đừng để mép tem thẳng: luôn có răng cưa lỗ tròn.
- Đừng dùng dấu đỏ sạch nét vector đều; mực phải rỗ, văng đốm.
- Đừng cho dấu hiện bằng mờ dần; dấu phải đập.
- Đừng bỏ nền kraft có thớ.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-postage-stamp.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/108.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 108](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/108.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
