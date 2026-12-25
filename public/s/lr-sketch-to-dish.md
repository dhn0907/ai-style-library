> **Tên tiếng Việt:** Phác chì hóa món thật
>
> **Lời tả:** Món ăn được phác bằng chì trên giấy kẻ, tờ giấy trượt đi và tô mì đủ màu nằm đúng vị trí nét vẽ.
>
> **Từ khóa:** phác thảo, bút chì, món ăn, nhìn từ trên, bàn gỗ, biến hóa, trước sau, ẩm thực

# Phác chì hóa món thật (`lr-sketch-to-dish`)

**Pencil Sketch to Real Dish** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Món ăn được phác bằng chì trên giấy kẻ, tờ giấy trượt đi và tô mì đủ màu nằm đúng vị trí nét vẽ.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Top-down shot. On lined cream paper a pencil sketches a dish and its side plates as thin grey outlines. Then the paper slides away and the finished full-colour dish sits in exactly the same place on a dark wooden table: glossy toppings, curling steam, folded cloth, spoon and dipping bowls. Perfect match between drawn lines and real shapes is the whole trick. A tiny switch at the top flips from SKETCH to REAL. Calm rhythm, warm light, elegant serif line at the end.
```

Ví dụ chủ đề: Từ bản vẽ đến chiếc bánh cưới.

## Hợp với

- Quán ăn giới thiệu món
- Từ ý tưởng tới thành phẩm
- Trước và sau

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Giấy: be xám `#E4DECC`, kẻ dòng ngang mảnh `#CFC8B4` cách ~10% chiều cao; hạt giấy mịn; vết nhoè chì xám mờ quanh vật.
- Nét chì: than chì `#3A3836` (đậm) và `#8A8680` (nét dựng hình mảnh); có đường dựng hình (trục chữ thập, vòng tròn phác) trước rồi nét chính đè lên; tô bóng bằng gạch chéo song song ở phía dưới-phải mỗi vật.
- Mặt bàn gỗ: ván ngang nâu `#9A6A3E` → `#7A5030`, khe ván tối `#4A2E1A` cách ~11% chiều cao, vân gỗ dọc ván.
- Món thật (phong cách vẽ tay hiện thực, không phải ảnh chụp): bát đen viền nâu, nước dùng nâu cam `#B8682A`, sợi mì vàng `#E8C070`, chả cuộn hồng nâu `#C07860` xoắn trắng, trứng lòng đỏ cam `#F09030`, rong biển xanh đen `#2A4A3A`, chả cá hồng `#F08AB0`, hành lá xanh `#7AC04A` rắc.
- Vật phụ: khăn trắng sọc xanh dương `#3A5AA8`, chén tương đỏ `#C0201A`, chén trà xanh `#B8C870`, thìa sứ trắng có nước dùng.
- Khói: 3–4 dải trắng mờ alpha 0,3 uốn lượn bay lên.
- Hạt xanh lá nhỏ (vụn hành) lơ lửng/rắc trên bàn.
- Đáy khung tối dần sang nâu sẫm `#2A1A10` (25% dưới) để đỡ chữ.
- Chữ chốt: serif đậm (`'Playfair Display'` 700), kem `#FBF1DE`, từ nhấn vàng cam `#F2A93A`, bóng đổ mờ.
- Nhãn quán: viên thuốc kem `#F6EEDC` chữ nâu đen in hoa giãn 0,1em, icon bát tròn. Nút gạt: viên thuốc nâu đen `#2A1E18`, 2 nhãn; nhãn đang bật có nền kem, chữ nâu.

## Chuyển động

- Giai đoạn phác thảo: luôn có ít nhất 1 nét đang được vẽ; thứ tự dựng hình → nét chính → chi tiết → gạch bóng.
- Cú chuyển duy nhất là tờ giấy trượt đi (vật lý thật, có bóng mép), không hoà tan.
- Giai đoạn thật: khói và hạt luôn động; camera đứng gần yên, nhìn thẳng từ trên.
- Chữ vào nhẹ, không nảy.

## Đừng làm

- Đừng để vị trí vật ở cảnh thật lệch so với phác thảo: sự trùng khớp là điểm hay nhất.
- Đừng hiện hết bản phác thảo một lần: nét phải tự vẽ ra.
- Đừng dùng nét vector đều tăm tắp, không rung.
- Đừng chuyển cảnh bằng mờ dần hay cắt thẳng.
- Đừng để món thật đứng im không khói.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-sketch-to-dish.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/076.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 076](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/076.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
