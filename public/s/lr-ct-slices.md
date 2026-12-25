> **Tên tiếng Việt:** Cắt lớp từng lát như máy CT
>
> **Lời tả:** Tia sáng quét ngang, vật được tách thành nhiều lát mỏng phát màu bay tách nhau, thanh trượt cho biết đang ở lát thứ mấy.
>
> **Từ khóa:** cắt lớp, CT, từng lát, bên trong, quét, cấu tạo, phát sáng, bóc tách

# Cắt lớp từng lát như máy CT (`lr-ct-slices`)

**CT Slice Breakdown** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Tia sáng quét ngang, vật được tách thành nhiều lát mỏng phát màu bay tách nhau, thanh trượt cho biết đang ở lát thứ mấy.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Medical-scanner look on near-black burgundy. A bright white scan plane moves through an object and leaves behind a stack of thin luminous cross-sections, like glass slices in hot pink, lime and yellow. The slices spread apart, tilt so each pattern can be seen, then close back into the whole object. Thin leader lines name each layer; at the bottom a slider with a slice counter and millimetre readout moves in sync. Serif headline on top. Calm and precise.
```

Ví dụ chủ đề: Bên trong một lon nước ngọt có gì.

## Hợp với

- Cấu tạo bên trong sản phẩm
- Bóc tách chi phí
- Kiến thức y khoa, kỹ thuật

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền đen `#050505`; quầng đỏ mận rất tối `#2A0812` (đoán) sau vật thể, radial.
- Khung giao diện: chữ nhật viền xám `#3A3A3A` 2px cách mép 3,7%; 4 góc ngắm (chữ L) xám `#8A8A8A` quanh vùng vật thể; thước khắc vạch dọc lề trái (vạch dài mỗi 5).
- Nhãn UI: `'JetBrains Mono'` 500 26px xám `#8A8A8A`; nhãn phải "×12" và chi tiết nhấn vàng `#F4C542`.
- Dòng nhỏ: `'Be Vietnam Pro'` 700 32px vàng `#F4C542`, giãn chữ 10px. Tít dòng 1 `'Lora'` 700 120px trắng `#FFFDF2`; dòng 2 `'Lora'` italic 700 hồng `#FF2E7A`.
- Tranh kính: các mảng màu bão hoà phẳng — hồng sen `#FF2E7A` / `#B0003E`, lục `#3FBF4A`, vàng kim `#F4C542` / `#D4A017`, kem `#FFF3C4`, hồng phấn `#FFE0EA`; mọi mảng có "chì" viền vàng kim `#D4A017` 3–4px (thay vì viền chì đen); 1 vệt phản quang trắng cong ở góc trên trái mỗi lát.
- Lát cắt: hình tròn/elip phẳng; vỏ ngoài có răng cưa/vảy lục; lõi có chia múi bằng đường vàng và chấm hạt đen.
- Vạch quét: đường ngang trắng 3px, quầng trắng alpha 0,3 hai bên.
- Thanh trượt: rãnh xám `#2A2A2A`, phần đã kéo vàng `#F4C542` dày 10px, núm trắng bo vuông 40×52px có quầng trắng; khi kéo nhanh để lại 5 "bóng núm" vàng mờ dần.

## Chuyển động

- Vạch quét luôn chạy (trên ↔ dưới, chu kỳ ~2,4s) — thứ không bao giờ đứng im; nơi vạch đi qua, viền vàng kim lát cắt loé sáng.
- Chuyển động "máy móc" chính xác: tuyến tính hoặc easeInOut, chỉ cú xoè quạt có overshoot.
- Vệt phản quang trên kính trượt nhẹ theo góc xoay lát.
- Camera đứng yên; không chuyển cảnh trong 8s.
- Số trên nhãn UI (SLICE, Δ mm) đổi liên tục theo vị trí núm.

## Đừng làm

- Đừng vẽ ảnh y khoa, xương, nội tạng hay hình người thật.
- Đừng dùng viền chì đen dày; chì là vàng kim mảnh.
- Đừng làm màu nhạt/pastel; tranh kính phải bão hoà trên nền đen.
- Đừng bỏ khung UI và nhãn mono; thiếu chúng là mất chất "trình xem cắt lớp".
- Đừng fade quạt kính; nó xoè ra từ tâm và gập lại.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-ct-slices.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/141.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 141](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/141.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
