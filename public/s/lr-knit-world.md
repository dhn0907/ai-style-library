> **Tên tiếng Việt:** Thế giới đan len từng mũi
>
> **Lời tả:** Cả khung hình là vải len đan: đồi len, mặt trời len, chú heo len rung nhẹ như quay từng khung.
>
> **Từ khóa:** len, đan móc, thủ công, ấm áp, dễ thương, mùa đông, từng mũi, đồ handmade

# Thế giới đan len từng mũi (`lr-knit-world`)

**Knitted Yarn World** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Cả khung hình là vải len đan: đồi len, mặt trời len, chú heo len rung nhẹ như quay từng khung.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
The entire frame is one piece of knitting. Sky, hills and ground are rows of V-shaped stitches in soft wool colours, the lower half a granny-square crochet blanket. Raised knitted pieces, a yellow sun with looped rays, puffy clouds, a pink piglet, are sewn on top with visible yarn thickness and tiny shadows. Movement is choppy like stop-motion at eight frames a second, and new shapes grow stitch by stitch. Text sits on a sewn cream label.
```

Ví dụ chủ đề: Tiệm len nhỏ mở lớp cuối tuần.

## Hợp với

- Đồ thủ công, len, quà tặng
- Chuyện nhẹ nhàng cho bé
- Mùa đông, Giáng sinh

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Mọi bề mặt là len đan: lưới mũi đan stockinette (hàng chữ V lồng nhau), mỗi mũi cao ~1,6% khung, có bóng tối giữa các mũi và sợi xơ.
- Trời: len xanh ngọc nhạt `#9CCFD6` (trên) → trắng kem `#E8EEE8` gần đồi; hơi loang màu như len nhuộm tay, có vệt mờ bạc màu.
- Đồi: len xanh lá pastel `#A8D898` sáng → `#7EBE7A` tối, 2–3 lớp, mũi đan chạy theo đường cong đồi.
- Thảm dưới (66–100%): lưới ô granny square ~10 ô ngang mỗi hàng, mỗi ô là vòng tròn đồng tâm 3–4 màu pastel (hồng `#F2A8B8`, vàng `#F2D070`, xanh ngọc `#8CD8D0`, tím `#B8A0E0`, cam `#F2B080`), tâm có dấu sao 4 cánh tối, đường may kem giữa các ô.
- Mây: cụm vòng móc tròn trắng kem `#F2EEE6` nổi khối, mép xù, đổ bóng mềm xuống nền.
- Hoa: hoa len nhỏ 5 cánh hồng/vàng/tím rải trên đồi, có thân len.
- Cừu: thân là cụm vòng móc trắng xoăn, mặt và chân len nâu tối `#5A4040`, tai hồng, mắt hạt cườm đen; nổi khối, đổ bóng.
- Mặt trời: tâm là đĩa móc xoắn ốc vàng `#F2D860`, viền lỗ ren; 14 cánh hình hạt lá móc vàng xen cam `#F0B040`, viền vàng sậm, gân sợi chạy dọc.
- Ánh sáng: mềm từ trên-trái, mọi vật đính lên nền đổ bóng ngắn như đồ thật chụp từ trên (flat-lay).
- Nhãn tên tiệm: miếng vải kem viền hồng, chữ nâu mận đậm sans tròn (Nunito 800) như chữ thêu.
- Bảng khẩu hiệu: miếng vải đan kem `#EDE6DA` viền len hồng `#E8A0A8`, đổ bóng; chữ là sợi len mận `#7A1E3A` thô có highlight sợi, kiểu chữ tròn đậm hơi nguệch (`'Baloo 2'` 800).
- Kim móc: que hồng `#F28AA0` đầu móc, có sợi len đỏ chạy theo.

## Chuyển động

- Stop-motion: mọi chuyển động bước 12 hình/giây (giữ mỗi hình 2 khung ở 24fps), không nội suy mượt.
- Jitter thủ công: mỗi vật dịch ngẫu nhiên 1–2px và xoay ±0,5° mỗi khung hình, kể cả khi "đứng yên" — đây là thứ không bao giờ dừng.
- Camera tĩnh, nhìn thẳng xuống như chụp flat-lay. Không cắt cảnh.
- Vật xuất hiện bằng pop 2–3 khung (nhỏ → to quá → đúng), không fade.
- Nhịp chậm, ấm: 1 sự kiện mới mỗi ~1s.

## Đừng làm

- Đừng dùng mảng màu phẳng hay gradient trơn ở bất kỳ đâu; mọi bề mặt phải thấy mũi len.
- Đừng chuyển động mượt 60fps; phải có bước stop-motion và jitter.
- Đừng dùng màu đậm bão hoà; giữ pastel nhuộm len.
- Đừng để chữ hiện bằng fade; chữ phải được "khâu" ra.
- Đừng thêm bóng đổ dài hay ánh sáng gắt.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-knit-world.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/065.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 065](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/065.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
