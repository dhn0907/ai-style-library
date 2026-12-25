> **Tên tiếng Việt:** Tranh Madhubani Ấn Độ
>
> **Lời tả:** Đôi công xòe đuôi quanh cây đời, voi hồng bên hồ sen, mọi hình viền nét đôi và lấp kín hoa văn tự vẽ ra.
>
> **Từ khóa:** Ấn Độ, chim công, voi, hoa văn, dân gian, rực rỡ, đối xứng, cưới hỏi

# Tranh Madhubani Ấn Độ (`lr-madhubani`)

**Madhubani Folk Painting** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Đôi công xòe đuôi quanh cây đời, voi hồng bên hồ sen, mọi hình viền nét đôi và lấp kín hoa văn tự vẽ ra.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Madhubani folk painting from India drawing itself on handmade paper with ragged edges. Flat bright magenta, blue, green and ochre inside double black outlines, every gap filled with fine hatching, dots and leaves. Two peacocks face each other around a tree of life, a sun with a face above, an elephant by a lotus pond below, all inside a patterned border. Strict left-right symmetry. Lines are drawn first, then colours fill in, then small parts sway.
```

Ví dụ chủ đề: Lời mời đến đám cưới mùa xuân.

## Hợp với

- Tiệc cưới, bánh kẹo, quà tặng
- Giới thiệu văn hóa Ấn Độ
- Thiệp mời động

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền ngoài: gỗ tối `#3A2A1E`, chỉ lộ 2–4% ở mép. Trên đó là tờ giấy thủ công kem `#E9E0C8` có loang mây `#D8CDB0`, mép rách răng cưa (deckle), bóng đổ mềm xuống gỗ; giữa giấy sáng hơn mép (vignette nhẹ).
- Màu tranh (phẳng, bão hoà, không gradient): xanh chàm `#3C4FA8` (viền, ao, thân chim), đỏ son `#C8283A`, hồng cánh sen `#D23C8C`, vàng nghệ `#E8B030`, xanh lá `#3E9A3C`, cam `#E07828`, đen `#1A1414` cho nét.
- Nét: mọi hình có viền ĐÔI (2 nét đen song song cách 4–6px, khoảng giữa tô vàng hoặc đỏ). Bên trong mảng màu có gạch bóng: lưới chéo ô trám, vảy cá (bán nguyệt chồng), sọc song song, chấm.
- Nền trong khung tranh: kem có lưới chấm đen li ti đều (chấm 2px, bước ~14px).
- Viền khung: dải xanh chàm dày ~7% chiều rộng, mép trong và ngoài có vạch đỏ + vàng; bên trong dải xen kẽ cá (đỏ/vàng/hồng, mắt to) và hoa sen 3 cánh.
- Phân tầng: dưới chim công có dải tam giác răng cưa xanh–đỏ–vàng làm "mặt đất".
- Chữ: sans đậm đen (`'Nunito'` 800) trong một biển vàng `#E8B030` bo góc 12px viền đỏ đôi; dòng phụ sans 500 nhỏ.
- Không có ánh sáng 3D, không bóng đổ trong tranh; chỉ tờ giấy có bóng.

## Chuyển động

- Mọi thứ xuất hiện theo thứ tự thợ vẽ: phác chì → nét đôi đen → tô màu phẳng → gạch bóng. Không có phần tử nào hiện ra đã tô sẵn (trừ biển tên).
- Cứ 0,3–0,5s có một phần tử mới được vẽ/tô; vẽ từ trên xuống, từ trục giữa ra hai bên, hai bên đối xứng làm cùng lúc.
- Camera: zoom out chậm ~8% trong 0–2,5s rồi đứng yên. Không chuyển cảnh.
- Sau khi vẽ xong, các con vật chỉ cử động rất nhỏ (cá lắc đuôi, bướm vỗ cánh); không cho chúng di chuyển xa.
- Easing: nét vẽ đều tuyến tính; mảng tô và nhân vật vào dùng ease-out 200–800ms.

## Đừng làm

- Đừng dùng gradient, bóng đổ hay ánh sáng 3D bên trong tranh: màu phải phẳng.
- Đừng vẽ nét đơn: mọi hình phải có viền đôi đen + dải màu giữa.
- Đừng phá đối xứng trục giữa.
- Đừng để vùng trống lớn trong khung: chỗ trống phải có lưới chấm, bướm, hoa hoặc hoạ tiết.
- Đừng chèn ảnh sản phẩm thật hay font serif cầu kỳ.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-madhubani.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/082.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 082](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/082.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
