> **Tên tiếng Việt:** Kể chuyện bằng tin nhắn
>
> **Lời tả:** Chiếc điện thoại nghiêng nhẹ trên nền tím ấm, từng tin nhắn hiện ra kể một câu chuyện, cuối cùng tim bay kín màn hình.
>
> **Từ khóa:** tin nhắn, đoạn chat, điện thoại, gia đình, cảm động, hội thoại, bong bóng chat, tình cảm

# Kể chuyện bằng tin nhắn (`lr-text-message-story`)

**Text Message Story** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Chiếc điện thoại nghiêng nhẹ trên nền tím ấm, từng tin nhắn hiện ra kể một câu chuyện, cuối cùng tim bay kín màn hình.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
A short story told only through a phone chat. One smartphone floats slightly tilted over a warm purple-brown blurred background. Cream chat wallpaper, purple bubbles for me, white bubbles for the other person, time stamps and ticks, a keyboard at the bottom. Messages pop up one by one with a typing indicator; one draft is typed, deleted and rewritten. The last message triggers a burst of small hearts. Bold rounded title above the phone with one phrase in yellow.
```

Ví dụ chủ đề: Mẹ lần đầu biết nhắn tin cho con.

## Hợp với

- Chuyện ngắn có hai người nhắn tin
- Tình huống khách hỏi, shop trả lời
- Video cảm xúc có cú xoay cuối

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền ngoài điện thoại: bokeh tối ấm — gradient tím than `#2A1838` → nâu đỏ `#5A2E2A` → cam mờ `#A0583A` ở giữa trên, với 6–10 chấm bokeh tròn mờ to 80–200px, alpha 10–25%.
- Điện thoại: thân đen bo tròn lớn (bán kính ~10% rộng máy), viền kim loại tối `#2B2B30` có viền sáng mảnh 1px, notch tròn camera giữa trên, nghiêng phối cảnh nhẹ (rotateY ~ −8°, rotateX ~ 4°), đổ bóng đen mềm lớn.
- Màn hình chat: nền kem `#F6F1E7` có hoạ tiết doodle mờ (sóng ~, tim, sao) `#E6DFD0`.
- Bong bóng mình: tím gradient `#7A3CF0` → `#5B2BD6`, chữ trắng, bo 18px (góc dưới phải 4px), giờ + dấu đã xem (2 dấu tích vẽ bằng SVG, không gõ ký tự ✓) trắng 70% góc phải dưới; giờ và dấu tích tối thiểu 28px sau khi tính cả độ thu của máy. Bong bóng người kia: trắng `#FFFFFF`, chữ nâu đen `#2A2230`, bo 18px, bóng đổ rất nhẹ.
- Font chat: sans tròn (Nunito 600–700). Tin của người lớn tuổi viết IN HOA ở 2 tin đầu (đặc điểm nội dung, không phải luật).
- Thanh trên app: avatar tròn + tên đậm + "online" xanh lá `#22A85A` hoặc "typing…" tím; icon gọi/video tím `#6B35E8`.
- Bàn phím: kiểu bàn phím điện thoại sáng, nền `#E4E1EC`, phím trắng bo 6px, phím đang nhấn chuyển xám tím `#B9B3C9`; hàng gợi ý 3 cụm.
- Tiêu đề trên: sans tròn rất đậm ('Baloo 2' 800) trắng, cụm cuối vàng `#FFC94D`; nhãn series là viên nâu tối `#3A2620` chữ trắng nhỏ in hoa + icon bong bóng vàng.
- Tim cuối: tim hồng `#FF5C8A`, đỏ `#E8344E`, vàng `#FFD166` kiểu emoji bóng.

## Chuyển động

- Cứ ~0,4–0,5s có 1 bong bóng mới hoặc 1 trạng thái gõ; không có khoảng lặng > 0,8s trước khung kết.
- Luồng tin cuộn mượt (ease-out 250ms) mỗi khi có tin mới; không nhảy.
- Điện thoại trôi nhẹ (xoay ±1°, dịch 4px, chu kỳ ~4s) và bokeh nền trôi chậm — không đứng im.
- Bong bóng luôn vào bằng pop từ phía đuôi; tin mình từ phải, tin người kia từ trái.
- Camera cố định; không cắt cảnh.

## Đừng làm

- Đừng dùng giao diện app thật có logo; đây là app chung chung tím-kem.
- Đừng cho hiện cả cuộc chat ngay từ đầu; tin phải đến từng cái.
- Đừng đặt điện thoại thẳng đứng phẳng tuyệt đối; cần nghiêng phối cảnh nhẹ và bóng đổ.
- Đừng dùng nền chat trắng trơn; phải kem có doodle mờ.
- Đừng để tim bay trước tin kết.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-text-message-story.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/007.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 007](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/007.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
