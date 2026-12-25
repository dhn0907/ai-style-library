> **Tên tiếng Việt:** Múa rối nước đêm hội
>
> **Lời tả:** Thủy đình mái đỏ thắp đèn lồng, con rối sơn bóng và rồng vàng phun nước diễn trên mặt hồ soi bóng.
>
> **Từ khóa:** rối nước, thủy đình, rồng, đèn lồng, lễ hội, Việt Nam, dân gian, du lịch, 3D

# Múa rối nước đêm hội (`lr-water-puppet-night`)

**Water Puppet Night Stage** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Thủy đình mái đỏ thắp đèn lồng, con rối sơn bóng và rồng vàng phun nước diễn trên mặt hồ soi bóng.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Vietnamese water puppet theatre at night, in rich 3D. A red-tiled pavilion with hanging lanterns and a woven bamboo screen stands in a dark pond; glossy lacquered wooden puppets, a farmer in a conical hat, ducks, a golden dragon, glide on the surface. The dragon spouts water, spray and small fireworks sparkle, and everything is mirrored in the rippling water. Deep blue night, vermilion, gold. Gentle swaying puppet motion, slow push toward the stage.
```

Ví dụ chủ đề: Chú Tễu kể chuyện làng.

## Hợp với

- Quảng bá du lịch, văn hóa Việt
- Kể tích xưa
- Tết, lễ hội

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Trời: gradient xanh đêm `#1A1E5A` (đỉnh) → tím `#5A3A8A` → hồng cam `#E89A9A` sát nóc thuỷ đình; vài sao.
- Tre: lá tre và thân xanh rêu tối `#1E3A3A` / `#2A4A40` ở 2 mép trái phải (bóng gần như silhouette).
- Thuỷ đình: mái 2 tầng đỏ son `#B8202A` với đầu đao cong vút viền vàng, diềm hồng `#E86A7A` hoạ tiết vòng tròn, cột đỏ, vách song gỗ kem `#E8C8A8` sáng đèn ấm `#FFD8A0`; mặt trời vàng `#F2B830` toả tia trên đỉnh mái; biển chữ vàng trên nền đỏ đậm.
- Đèn lồng: hồng kem `#F6C8C0` phát sáng, treo cột vàng 2 bên và dọc mái.
- Nước: tối `#1A1E30` phẳng như gương, phản chiếu lộn ngược toàn bộ cảnh với gợn sóng ngang nhẹ làm méo; quanh chân rối có vòng gợn.
- Rối: chất gỗ sơn mài bóng (clearcoat), cạnh hơi vát low-poly; da cam đào `#E8A070`, má hồng, áo chàm `#3A3A8A` thắt đai đỏ `#D8302A`, nón lá vàng rơm `#D8C070`.
- Rồng: vàng kim `#D8A830` bóng, thân là chuỗi đốt tròn có vòng đỏ, gai bờm đỏ `#E02A3A`, mắt đỏ, miệng mở.
- Vịt: trắng/đầu xanh lục như vịt trời, mỏ cam. Cá chép: đỏ `#E0301A` vảy chấm vàng.
- Hiệu ứng: vòi nước trắng xanh có hạt lấp lánh dày; hạt sáng vàng-xanh lơ lửng; bloom ấm quanh đèn.
- Chữ: sans tròn đậm (`'Nunito'` 800), kem `#FBEFD8` + từ nhấn vàng `#F6C24A`, bóng đổ tối mờ; dòng địa điểm nhỏ hơn màu kem, kẹp 2 hình thoi vàng vẽ bằng SVG (không gõ ký tự ◆). Phải hỗ trợ dấu tiếng Việt.

## Chuyển động

- Cứ ~1s có một "tiết mục" mới (rồng trồi, phun nước, vịt, cá nhảy, phun hạt).
- Nhân vật chuyển động kiểu rối nước: lắc lư, nghiêng cứng cả khối, nhấp nhô theo nước; không co duỗi tay chân mềm.
- Mặt hồ luôn gợn nhẹ, phản chiếu luôn rung; đèn lồng chập chờn; hạt sáng trôi.
- Không cắt cảnh; camera chỉ đẩy vào chậm.
- Chữ chỉ ở 2 giây cuối.

## Đừng làm

- Đừng để mặt nước không phản chiếu: phản chiếu gương là chất chính.
- Đừng dùng vật liệu mờ cho rối: phải bóng sơn mài.
- Đừng dùng trời ban ngày hay ánh sáng lạnh trắng.
- Đừng cho nhân vật cử động mềm như hoạt hình người: phải cứng khối kiểu rối.
- Đừng dùng font không có dấu tiếng Việt chuẩn.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-water-puppet-night.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/079.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 079](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/079.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
