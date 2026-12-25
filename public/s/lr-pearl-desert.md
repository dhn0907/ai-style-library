> **Tên tiếng Việt:** Sa mạc xà cừ siêu thực
>
> **Lời tả:** Sa mạc tím ánh ngọc trai, vật thể sáng trắng treo trên trời, cây pha lê mọc lên, phụ đề hiện từng cụm như truyện ngắn.
>
> **Từ khóa:** sa mạc, ngọc trai, xà cừ, siêu thực, khoa học viễn tưởng, mơ màng, tím, huyền ảo

# Sa mạc xà cừ siêu thực (`lr-pearl-desert`)

**Pearl Desert Dreamscape** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Sa mạc tím ánh ngọc trai, vật thể sáng trắng treo trên trời, cây pha lê mọc lên, phụ đề hiện từng cụm như truyện ngắn.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Surreal 3D dreamscape in violet and lilac. An empty desert whose dunes and crystals have a mother-of-pearl sheen that shifts between pink, white and blue. Smooth pearl spheres hang in a hazy dusk sky; a glowing ringed object floats down and casts a soft column of light, and pale crystal plants grow where it touches. Slow gliding camera, floating dust, soft bloom. White serif subtitles appear phrase by phrase, like a tiny science-fiction story.
```

Ví dụ chủ đề: Người ngoài hành tinh chỉ đến để trồng cây.

## Hợp với

- Truyện ngắn viễn tưởng
- Nước hoa, mỹ phẩm cao cấp
- Video nhạc nhẹ

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Trời: gradient dọc chàm `#2A1FB8` (đỉnh) → tím `#7A3FD8` → tím hồng `#C46BE0` sát chân trời; những dải mây ngang mờ hồng tím `#B060D0` alpha 0,4; sao trắng li ti.
- Mặt đất: đồi cát mềm, bề mặt xà cừ đổi màu giữa xanh băng `#A8D8F8`, hồng `#F0A8D8`, trắng tím `#E8DDF8`; có hoa văn gợn sóng mảnh.
- Tinh thể: cột lăng trụ nhọn cao gầy, mỗi mặt một tông pastel: vàng `#F4E28A`, xanh ngọc `#7FE3E0`, hồng `#F3A6D6`, tím `#C8A8F0`; cạnh sáng trắng.
- Mặt trăng/quả cầu: 2 khối cầu trắng ngọc `#F2F0FF` có quầng sáng tròn rộng gấp 2.
- Đĩa bay: dẹt, viền ngoài xà cừ cầu vồng có chấm đèn nhỏ, lõi tròn trắng hồng phát sáng `#FCE9F6`, tâm có vòng tròn đồng tâm mờ.
- Cột sáng: hình thang từ đáy đĩa xuống, trắng tím `#E9DCFF` alpha 0,6 → 0 ở đáy.
- Cây pha lê: thân trụ trong mờ, cành tách ra, lá là chùm gai/sao nhọn ánh cầu vồng pastel; hạt sáng nhỏ bay quanh.
- Chữ phụ đề: serif tương phản cao, đậm vừa (`'Playfair Display'` 600 hoặc 700); trắng `#FFFFFF` có bóng đổ mờ tối; từ vừa đọc tô vàng kem `#F5D98A`.
- Nhãn kênh: viên thuốc nền tím than `#1E1650` alpha 0,7, chữ trắng sans đậm nhỏ (`'Manrope'` 600), icon tròn trái.
- Toàn khung có lớp mờ sương nhẹ (bloom rộng), tối dần ở 25% dưới (vignette dưới tím than `#2A1E5C` alpha 0,6) để chữ đọc được.

## Chuyển động

- Chậm, êm, không có cú giật nào; mọi easing là ease-in-out dài (≥ 500ms).
- Mỗi lúc chỉ 1 câu trên màn; từ hiện theo nhịp lời đọc ~0,25s/từ; từ mới nhất tô vàng kem.
- Mây trôi ngang, sao nhấp nháy, đèn viền đĩa bay chạy vòng suốt video.
- Camera: đẩy rất chậm 0–1,5s, một cú ngẩng lên ở 1,5–2,5s, sau đó đứng gần yên (trôi lên ~1%/s). Không cắt cảnh.

## Đừng làm

- Đừng dùng màu bão hoà mạnh hay đen tuyền: mọi thứ pastel, phát sáng, có sương.
- Đừng hiện cả câu một lần, đừng để 2 câu cùng lúc.
- Đừng dùng font sans cho phụ đề: phải serif thanh lịch.
- Đừng cho chuyển động nhanh, rung, cắt cảnh.
- Đừng dùng vật liệu phẳng một màu cho đất/tinh thể: phải có ánh xà cừ đổi màu.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-pearl-desert.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/069.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 069](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/069.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
