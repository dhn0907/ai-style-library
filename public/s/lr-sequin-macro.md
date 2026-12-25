> **Tên tiếng Việt:** Siêu cận mặt vải hạt cườm
>
> **Lời tả:** Ống kính siêu cận lướt trên bề mặt hạt cườm xanh tím li ti, chỉ một hoa văn tròn như con mắt được lấy nét.
>
> **Từ khóa:** siêu cận, macro, hạt cườm, kim sa, lấp lánh, chi tiết, xóa phông, chất liệu

# Siêu cận mặt vải hạt cườm (`lr-sequin-macro`)

**Bead and Sequin Macro** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Ống kính siêu cận lướt trên bề mặt hạt cườm xanh tím li ti, chỉ một hoa văn tròn như con mắt được lấy nét.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Extreme macro shot gliding over a curved surface covered in thousands of tiny glass beads and scales in electric blue and violet, with two dark seams running through it. Razor-thin depth of field: only one round amber-and-teal eye pattern is sharp, everything else melts into sparkling bokeh. A few clear droplets sit on the beads. Tiny specular glints flicker as the light moves. Slow focus pull and side drift; a soft serif line at the bottom.
```

Ví dụ chủ đề: Nhìn thật gần một chiếc váy đính cườm.

## Hợp với

- Khoe chất liệu vải, túi, trang sức
- Sự thật thú vị về thiên nhiên
- Mở đầu gây tò mò

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Vảy: các hạt tròn dẹt nhỏ (đường kính ~0,8% chiều ngang khung khi nét) xếp so le như ngói/hạt cườm; mỗi hạt một tông ngẫu nhiên trong dải xanh cyan `#3FA8F0`, xanh dương `#2F5FE0`, tím `#6A3FD0`, xanh sáng `#8FD0F8`; có vùng loang tím đậm `#4A2AB0` và vùng sáng xanh băng `#A8DCF8`.
- Gân cánh: đường cong đen nâu `#1E1410` dày ~1,5% khung, chạy chéo dọc.
- Mép cánh: dải viền đen với hàng chấm trắng xám `#D8D0C8` như hạt cườm ở ~10–15% từ trên.
- Phía trên mép cánh: nền xanh lá bokeh `#4FA84A` → `#8CC860`, nhiều vòng tròn sáng mờ xanh vàng `#B8E88A` (bokeh).
- Đốm mắt: vòng ngoài trắng ngà mảnh, vòng đen `#1A1410`, vòng vàng cam `#F2A81E`, vòng đen, lòng xanh `#3FA0E8`, đồng tử đen + 1 điểm sáng trắng; tất cả cũng làm bằng vảy hạt. Đốm phụ nhỏ hơn mờ phía dưới phải.
- Giọt sương: cầu trong suốt khúc xạ, có điểm phản quang trắng và viền tối; cỡ 1–5% khung.
- Độ sâu: chỉ một dải ~25% chiều cao nét, còn lại nhoè rất mạnh; ánh sáng mềm từ trên trái; ánh lấp lánh (sparkle) li ti trên vảy.
- Đáy khung tối dần sang xanh than `#0A1A40` (vignette dưới 25%) để đỡ chữ.
- Chữ: serif đậm thân mập (`'Playfair Display'` 900), trắng `#FFFFFF` bóng đổ tối; từ nhấn đặt trong khung bo góc 10px nền trắng `#E8EEF8` alpha 0,9 (đặc, không blur nền), chữ xanh than `#0E1A3A`.
- Nhãn kênh: viên thuốc xanh than `#0E1A30` alpha 0,8, icon bướm tím, chữ trắng serif đậm nhỏ.

## Chuyển động

- Camera không bao giờ đứng im: luôn trôi hoặc đẩy chậm, mượt, không rung.
- Chỉ 1 lần rack focus lớn (khi đốm mắt vào tâm).
- Sparkle li ti trên vảy nhấp nháy suốt video (mỗi điểm sống 200–400ms).
- Phụ đề kiểu karaoke: từ đang đọc nằm trong khung kính, khung nhảy sang từ kế; tối đa 2 dòng; câu cũ tắt hẳn trước câu mới.

## Đừng làm

- Đừng vẽ vảy thành mặt phẳng trơn hay gradient: phải thấy từng hạt tròn.
- Đừng để toàn khung nét: độ sâu trường ảnh mỏng là bắt buộc.
- Đừng cho chữ hiện trước ~5s hoặc hiện cả câu một lần.
- Đừng dùng font sans; đừng tô màu sặc sỡ cho chữ.
- Đừng rung hay zoom giật camera.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-sequin-macro.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/073.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 073](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/073.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
