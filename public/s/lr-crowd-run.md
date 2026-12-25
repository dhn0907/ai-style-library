> **Tên tiếng Việt:** Đám đông chạy qua cổng nhân
>
> **Lời tả:** Đám người xanh tí hon chạy trên cầu, qua cổng cộng thì đông lên, qua cổng trừ thì vơi, số trên đầu nhảy liên tục.
>
> **Từ khóa:** game, đám đông, cổng nhân, chạy, quảng cáo game, tăng trưởng, lãi kép, vui

# Đám đông chạy qua cổng nhân (`lr-crowd-run`)

**Crowd Gate Runner Game** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Đám người xanh tí hon chạy trên cầu, qua cổng cộng thì đông lên, qua cổng trừ thì vơi, số trên đầu nhảy liên tục.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Hyper-casual mobile game ad look. A bright 3D bridge with blue and white stripes runs toward the horizon over a turquoise sea. A crowd of tiny smooth blue figures runs away from the camera with a number bubble floating above. Translucent gates show +10, x2 or -5; passing through instantly grows or shrinks the crowd. The last gate multiplies everything and the mass fills the bridge. Bold white outlined headline on top. Fast, clean, readable at a glance.
```

Ví dụ chủ đề: Tiết kiệm 20 nghìn mỗi ngày thì sao.

## Hợp với

- Giải thích lãi kép, tích lũy
- Chọn đúng, chọn sai
- Mở đầu giữ người xem

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền trời: gradient dọc xanh trời `#7FD3FF` (trên) → xanh nhạt `#D9F3FF` (chân trời ~40% cao); hai bên đường là mặt nước xanh ngọc `#28C7C9` có gợn sáng.
- Đường băng: mặt phẳng dài chạy vào điểm tụ ở ~40% cao; sọc ngang xanh dương `#2F7BFF` / trắng `#F4F8FF` mỗi sọc rộng bằng 1 thân người ×4; mép đường có gờ trắng cao.
- Người tí hon: hình viên nhộng (đầu cầu + thân nhộng) không mặt, xanh dương đậm `#1F5BFF` bóng nhẹ; người mới sinh ra từ cổng loé trắng 0,1s rồi về màu chung. Người bị trừ chuyển đỏ `#FF3B4A` rồi xẹp.
- Cổng: khung trụ trắng tròn hai bên + tấm kính bán trong alpha 0,45 giữa; cổng tốt xanh `#2FD07A`, cổng xấu đỏ `#FF3B4A`; số toán tử `'Bungee'` trắng cỡ to ~130px vẽ trên tấm kính, nhãn nhỏ `'Baloo 2'` 800 dưới số.
- Số đầu người trên đám đông: `'Bungee'` trắng 110–150px, viền đen 10px, nằm trong vòng tròn xanh `#1F5BFF` viền trắng.
- Tiêu đề: `'Baloo 2'` 800, ~96px, trắng viền đen 8px (`paint-order: stroke fill`), cụm nhấn vàng `#FFE14D`.
- Ánh sáng: nắng trưa trắng ấm từ trên trước; bóng người = đĩa mờ dưới chân.
- Không dùng nhân vật, đường đua, logo hay UI của game quảng cáo có thật.

## Chuyển động

- Đám đông luôn chạy (nhún lên xuống, lệch pha mỗi người) suốt 8s; đường sọc cuộn về phía máy để tạo tốc độ.
- Mỗi 0,8–1,2s có 1 cổng hoặc 1 thay đổi số.
- Số đầu người đổi bằng lăn số (hiện số trung gian), không nhảy cóc.
- Camera bám sau đám đông, cao ~3 lần người, nhìn chéo xuống 25°; chỉ có cú lùi lên cao ở 5–6,2s.
- Người mới xuất hiện kiểu bật (scale outBack), người bị trừ chuyển đỏ rồi xẹp; không fade đơn thuần.

## Đừng làm

- Đừng vẽ mặt, tóc hay trang phục riêng cho người tí hon; họ là khối viên nhộng đồng màu.
- Đừng để số đầu người sai phép tính theo thứ tự cổng.
- Đừng ghi lãi suất/lợi nhuận thật lên cổng; "×3" là ẩn dụ, phải có `ghi_chu` minh hoạ.
- Đừng để đám đông đứng yên hay thưa thớt ở cảnh chữ ký; cổng cuối phải tạo cảm giác biển người.
- Đừng để vòng số đầu người che chữ trên cổng, hay cổng sau chồng lên cổng trước làm chữ dính nhau.
- Đừng dùng logo, tên game hay đường đua giống một quảng cáo có thật.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-crowd-run.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/147.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 147](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/147.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
