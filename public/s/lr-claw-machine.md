> **Tên tiếng Việt:** Máy gắp thú chọn phần thưởng
>
> **Lời tả:** Tủ gắp thú đèn hồng tím đầy viên nang màu, càng gắp hụt lần đầu, lần sau trúng và viên nang bung ra kết quả.
>
> **Từ khóa:** máy gắp thú, trò chơi, may mắn, phần thưởng, hồi hộp, đèn LED, quà tặng, khuyến mãi

# Máy gắp thú chọn phần thưởng (`lr-claw-machine`)

**Arcade Claw Machine** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Tủ gắp thú đèn hồng tím đầy viên nang màu, càng gắp hụt lần đầu, lần sau trúng và viên nang bung ra kết quả.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Front view of an arcade claw machine in hot pink and purple, chasing LED bulbs around the frame, striped back wall, glass reflections. Inside, a heap of two-colour plastic capsules, each with a small label. A chrome claw lowers, grabs, slips, and the capsule falls: MISS sign flashes. Second try, it lifts one, swings, drops it in the chute; the capsule pops open and the result card fills the glass. Joystick and buttons at the bottom. Suspense first, then a burst.
```

Ví dụ chủ đề: Hôm nay bạn gắp trúng ưu đãi nào.

## Hợp với

- Quay số, tặng quà
- Chọn một trong nhiều mẹo
- Bật mí ưu đãi

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Tủ máy: khung kim loại hồng tím `#C94BFF` → hồng `#FF4FA3`, viền dải đèn LED chấm tròn (40–60 đèn) xen kẽ hồng `#FF5FB8` / xanh băng `#5FE8FF`, chạy đuổi.
- Lòng tủ: tường sau giấy dán sọc chéo hồng nhạt `#FFD6EC` / trắng, sàn là đống viên nang.
- Viên nang: cầu ghép hai nửa: nửa trên trong suốt bóng, nửa dưới màu đặc (hồng `#FF6FB5`, vàng `#FFD84D`, xanh bạc hà `#53E0B8`, xanh trời `#5AA9FF`, cam `#FF9A3C`); chữ `chu_nang` in trên dải trắng quanh xích đạo, `'Baloo 2'` 800.
- Càng gắp: 3 móc kim loại bạc bóng (metalness 1, roughness 0,15) phản chiếu softbox giả, trục ống và dây xích; mô-tơ hộp đen trên ray.
- Kính tiền cảnh: vệt phản chiếu chéo trắng alpha 0,12–0,18 rộng ~15% khung, vài vết vân tay mờ (đoán, tuỳ chọn); khung kính bo 40px.
- Ô cửa nhận quà: hộp đen ở góc dưới trái có nắp nhựa trong lật, nhãn "LẤY QUÀ" vẽ chữ trắng.
- Thẻ kết quả: thẻ trắng bo 36px, viền hồng 8px, bóng khối tím `#7A3FD1` lệch (12,12); tiêu đề `'Bungee'` hồng `#FF2D8A`, mô tả `'Be Vietnam Pro'` 700 tím đậm `#3A1F6B`.
- Tiêu đề trên tủ: `'Baloo 2'` 800, ~96px, trắng viền tím đậm `#3A1F6B` 8px (`paint-order: stroke fill`), cụm nhấn vàng `#FFE14D` (không dùng hồng: chìm vào khung tủ hồng).
- Ánh sáng: đèn chính trắng từ đỉnh tủ, đèn viền hồng và xanh hai bên; viên nang có điểm loá.
- Không dùng thú bông, nhân vật hay logo đồ chơi có thật; không chữ thương hiệu trên tủ.

## Chuyển động

- LED viền luôn chạy đuổi (chuyển màu theo vị trí + t), không bao giờ tắt.
- Càng gắp luôn có quán tính: dừng là lắc như con lắc 2–3 nhịp tắt dần; móc mở/khép có khựng.
- Mỗi 0,6–1,0s có 1 hành động của càng hoặc 1 nhãn.
- Camera đứng yên nhìn thẳng qua kính; đẩy 5% chậm từ 4,2 đến 6,0s để tăng hồi hộp; rung nhẹ 4px khi trượt.
- Vệt phản chiếu kính tiền cảnh trượt chậm 2–3% theo t.

## Đừng làm

- Đừng bỏ lần gắp trượt: không có hụt hẫng thì không có hồi hộp máy gắp.
- Đừng dùng thú bông nhân vật, logo hay chữ thương hiệu trong tủ.
- Đừng để càng gắp chuyển động thẳng đơ không quán tính.
- Đừng để chữ trên viên nang nhỏ dưới 32px khi lên thẻ kết quả; chữ thật phải đọc ở thẻ, không chỉ trên viên nang.
- Đừng làm tủ tối u ám; ánh LED hồng xanh phải rực.
- Đừng để lòng tủ trống quá nửa: càng gắp và viên nang phải to, đống nang cao tới ~50% khung.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-claw-machine.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/149.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 149](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/149.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
