> **Tên tiếng Việt:** Vẽ màu trên mặt nước ebru
>
> **Lời tả:** Đốm màu nổi trên khay nước, cây kim kéo nhẹ biến chúng thành trái tim, tờ giấy úp xuống là in được cả bức tranh.
>
> **Từ khóa:** ebru, vẽ trên nước, loang màu, Thổ Nhĩ Kỳ, cây kim, thư giãn, nghệ thuật, in giấy

# Vẽ màu trên mặt nước ebru (`lr-ebru-marbling`)

**Ebru Water Marbling** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Đốm màu nổi trên khay nước, cây kim kéo nhẹ biến chúng thành trái tim, tờ giấy úp xuống là in được cả bức tranh.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Turkish ebru marbling filmed from directly above. A shallow tray of thickened water; drops of red, green, blue, yellow and white paint fall and spread into floating rounded patches that never mix. A thin needle drags through them and pulls the colours into veins, then into a layered heart or flower. Finally a sheet of paper is laid on the surface and lifted with the finished print. Crisp colour edges, slight wet shine, slow hypnotic hand rhythm.
```

Ví dụ chủ đề: Tấm thiệp làm từ nước và màu.

## Hợp với

- Video thư giãn, mê mắt
- Họa cụ, giấy, thiệp
- Nền cho lời nhắn yêu thương

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Khay: viền gỗ nâu sẫm `#4A2A18` dày ~3% mỗi cạnh, vân dọc mảnh, bóng đổ vào trong mặt nước.
- Mặt nước/giấy: kem `#EDE6D6` có loang mây xám nhạt `#DCD4C2` (texture giấy).
- Màu sơn (phẳng, đục, không gradient): đỏ gạch `#C2412D`, xanh ngọc `#2E9A86`, xanh chàm `#26408A`, vàng nghệ `#E2A92E`, hồng san hô `#E06A6A` (lõi hoa), xanh lá `#4A8A32` (cuống), trắng ngà `#F2EEE4` (giọt trắng).
- Mỗi mảng màu có: viền rất mảnh sáng hơn ~1px, lốm đốm hạt trắng li ti (sơn rỗ), và bóng mờ cực nhẹ như nổi trên mặt nước.
- Kim: thanh thép mảnh xám bạc `#B8BCC0`→`#7A7E84`, có đường sáng dọc, đặt chéo ~25° so với phương dọc, đổ bóng mảnh lên mặt nước.
- Khung kết: tờ giấy in có mép rách răng cưa, xoay ~-4°, bóng đổ dày mềm; nền phía sau là mặt nước cũ mờ 40%, nhạt đi.
- Chữ: sans hình học đậm (`'Manrope'` 800) màu nâu đen `#2A1E1A`; dòng phụ sans 400 nhỏ; một gạch ngắn đỏ `#C2412D` dưới dòng phụ. Icon tách cà phê vẽ phẳng có bóng elip.

## Chuyển động

- Chậm, thư thái: không có gì nhanh hơn 0,4s; nét kéo kim tốc độ đều, không ease.
- Màu luôn biến dạng liên tục (dù rất chậm) như trôi trên nước; không bao giờ có khung đứng hoàn toàn.
- Camera nhìn thẳng từ trên, đứng yên trong suốt phần vẽ; chỉ có một lần chuyển sang khung kết (giấy nhấc lên).
- Mỗi lần chỉ một thao tác: thả giọt HOẶC kéo kim, không làm cùng lúc.
- Màu không bao giờ hoà trộn ra màu mới: mảng nào giữ màu đó, chỉ đổi hình.

## Đừng làm

- Đừng cho màu trộn lẫn hay chuyển gradient: ebru giữ ranh giới màu rõ.
- Đừng làm chuyển động nhanh, giật, hay có hiệu ứng nảy.
- Đừng thêm màu neon hoặc màu ngoài bảng đất (đỏ gạch, ngọc, chàm, nghệ, trắng).
- Đừng vẽ bông hoa bằng path tĩnh rồi fade vào: hoa phải thành hình từ thao tác kéo.
- Đừng để chữ đè lên mặt nước khi đang vẽ.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-ebru-marbling.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/083.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 083](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/083.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
