> **Tên tiếng Việt:** Cắt cát động nhiều lớp
>
> **Lời tả:** Con dao cắt khối cát nhiều lớp màu thành từng lát đổ xuống, lát cuối lộ vòng tròn cầu vồng bên trong.
>
> **Từ khóa:** cắt cát, thỏa mãn, xả stress, nhiều lớp màu, dao cắt, 3D, thư giãn, gây nghiện

# Cắt cát động nhiều lớp (`lr-kinetic-sand`)

**Kinetic Sand Slicing** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Con dao cắt khối cát nhiều lớp màu thành từng lát đổ xuống, lát cuối lộ vòng tròn cầu vồng bên trong.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Oddly satisfying 3D video. A solid block of kinetic sand with neat coloured layers (blue, orange, green, purple) sits on a cream table with candy sprinkles. A flat blade presses down and cuts clean slices that lean, fall and crumble softly at the edges; the final cut reveals a hidden rainbow ring pattern inside. Fine grainy matte texture, soft daylight, close three-quarter camera that barely moves. One rounded caption pill per slice.
```

Ví dụ chủ đề: Lương tháng cắt thành từng khoản.

## Hợp với

- Video thỏa mãn giữ người xem
- Chia nhỏ một con số thành từng lát
- Lộ điều bất ngờ bên trong

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền: gradient dọc cam đào `#E9B49C` (trên) → hồng đất `#D9A08A` (dưới), quầng sáng mềm `#F6D8C8` sau vật thể; không hoạ tiết.
- Đĩa tròn trắng kem `#F4E8E2` nhìn nghiêng, chiếm từ y ~45% xuống đáy, viền mờ hồng `#D99C8A`.
- Lớp cát (trên → dưới): xanh dương `#9CC3EE`, vàng `#F3BC6A`, cam đỏ `#EC8E72`, xanh lá `#8FD9A3`, tím `#B08FE6`. Mép giữa các lớp lượn sóng nhẹ, không thẳng tắp.
- Chất liệu cát: bề mặt có hạt li ti (nhiễu sáng/tối biên độ ~8%), mặt trên khối sáng hơn mặt bên ~10%, bóng đổ mềm xuống đĩa.
- Dao: lưỡi thép xám gradient `#D9D9D9`→`#A8A8A8` có vệt phản chiếu sáng; cán tím `#9B7BC8` với 3 đinh tán trắng.
- Lõi cầu vồng: các vòng đồng tâm từ ngoài vào tím → xanh dương → xanh ngọc → xanh lá → vàng → cam → hồng đỏ ở tâm; ngoài cùng viền kem `#F6E6D6` dày ~4% đường kính.
- Hạt rắc: chấm tròn 6–14px nhiều màu pastel rải quanh chân khối, tăng dần sau mỗi lát.
- Chữ: hộp bo tròn (radius ~30% chiều cao) nền tím mận `#5A3B66`, chữ trắng `#FFFFFF`; từ nhấn vàng `#F7D774`. Font sans tròn đậm (`'Nunito'` 900 hoặc `'Baloo 2'` 700), chữ thường.
- Lấp lánh: ngôi sao 4 cánh mảnh, viền tím `#5A3B66` ruột trắng, 6–9 cái quanh hộp chữ kết.
- Nhãn kênh: viên thuốc trắng mờ `#FFFFFFCC`, icon tròn tím có xoắn ốc, chữ đen tím 2,2% chiều cao.

## Chuyển động

- Có một nhịp cắt đều ~0,9s; mỗi nhát chém kết thúc bằng một hạt bắn (8–15 hạt, bay parabol 300ms).
- Vật nặng: lát đổ có nảy nhỏ (overshoot ≤ 4°) rồi nằm yên; không lơ lửng.
- Camera đứng yên tới 5s, sau đó orbit chậm liên tục tới hết video.
- Hạt cát trên đĩa tích luỹ, không biến mất.
- Không có chuyển cảnh, cả video là một cú máy liên tục.
- Chữ chỉ đổi 2 lần (câu chờ → câu kết); không bao giờ có 3 câu.

## Đừng làm

- Đừng dùng màu bão hoà mạnh hay đen; mọi màu là pastel sáng.
- Đừng để mặt cát trơn láng như nhựa: phải có hạt.
- Đừng lộ lõi trước lát cuối.
- Đừng để dao chém mượt chậm đều; phải nhanh xuống, chậm lên.
- Đừng thêm chữ thứ ba hay phụ đề dài.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-kinetic-sand.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/030.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 030](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/030.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
