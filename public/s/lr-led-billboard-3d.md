> **Tên tiếng Việt:** Biển LED 3D nhô khỏi tòa nhà
>
> **Lời tả:** Màn hình LED ôm góc tòa nhà trong đêm, cây kem và chú gấu tuyết như bước ra ngoài, người qua đường giơ máy quay.
>
> **Từ khóa:** biển quảng cáo, LED, 3D, tòa nhà, ảo giác, thành phố, kem, khổng lồ, viral

# Biển LED 3D nhô khỏi tòa nhà (`lr-led-billboard-3d`)

**Naked-Eye 3D Billboard** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Màn hình LED ôm góc tòa nhà trong đêm, cây kem và chú gấu tuyết như bước ra ngoài, người qua đường giơ máy quay.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Night street view of a huge curved LED screen wrapped around the corner of a building. The content is an anamorphic illusion: inside a deep white room on the screen, a giant product and a small mascot lean out past the frame edge as if leaving the building. Crisp 3D shading and a cast shadow over the border sell the trick. Small dark silhouettes of people below hold up phones; wet road reflects the glow. Camera is fixed at street level.
```

Ví dụ chủ đề: Ly trà sữa khổng lồ giữa ngã tư.

## Hợp với

- Ra mắt sản phẩm cho hoành tráng
- Đồ ăn vặt, đồ uống
- Video dễ được chia sẻ

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Cảnh đêm thành phố 3D kiểu hoạt hình bóng mượt: toà nhà tím than `#2E2438` với ô cửa sổ vuông, vài ô sáng vàng `#F2D08A` và xanh trắng `#C8D8F2`; trời tím đen `#2A1A3A`.
- Biển LED: hộp cong 90° ôm góc toà nhà (2 mặt vuông góc, góc ở giữa khung), viền khung trắng kem `#F2EEE2` dày ~3% khung; trần hộp có lưới ô đèn trắng `#FFF6E0` và một bóng đèn tròn sáng; sàn hộp là bục trắng.
- Nền trong hộp: sọc dọc xanh ngọc `#2AA8B0` xen xanh nhạt `#7ED8D8` và vài sọc trắng; có tuyết/chấm trắng li ti rơi.
- Sản phẩm: ốc quế vàng nâu `#D89A4A` vân ô trám nổi; viên vani kem `#F2EAD8` có hạt nâu; viên cam `#F08A2A` vân sần, sốt caramel `#D87A1A` chảy; vật liệu bóng mềm (sheen nhẹ).
- Mascot: gấu trắng `#F6F6F2` dạng đồ chơi nhựa mềm, mắt đen chấm, mũi đen, khăn đỏ `#E0303A` có đuôi buông.
- Phố: vỉa hè ướt đen phản chiếu ánh đèn; cột đèn đường có quầng vàng; bóng người đứng xem (silhouette đen, 1 người giơ tay chụp hình); ô tô đen chạy ngang có đèn pha trắng.
- Dưới biển là mặt tiền cửa hàng sọc hồng `#E8A8B8`/xanh mint, có biển tên nhỏ.
- Chữ tên vị: sans tròn rất đậm (`'Baloo 2'` 800; Fredoka không có tiếng Việt), 2 dòng: dòng 1 xanh trời `#4AB8F0` viền trắng, dòng 2 cam `#F08A2A` viền trắng, cả hai có khối đùn 3D xanh đậm/cam đậm và bóng đổ — trông như vật thể 3D trong hộp.
- Thẻ thương hiệu: viên thuốc tối `#1E2A3A` alpha 0,9 bo tròn hoàn toàn, viền mảnh `#3A4A5A`; trái là vòng tròn logo; tên trắng sans tròn đậm (Nunito 800), dòng phụ vàng `#F2C24A` sans 600.
- Không khí: sương nhẹ, bloom quanh đèn, độ tương phản trong hộp sáng hơn hẳn phố tối.

## Chuyển động

- Camera gần như đứng yên (trôi ≤ 1% khung trong cả video) vì ảo giác anamorphic chỉ đúng ở một điểm nhìn.
- Mọi vật trong hộp chuyển động kiểu hoạt hình: squash & stretch, nảy khi chạm, ease-out có overshoot 8–12%.
- Tuyết trong hộp rơi liên tục; mưa/phản chiếu ngoài phố lung linh liên tục.
- Phố có sự sống: người đứng xem lắc lư nhẹ, 1 chiếc xe chạy ngang giữa video.
- Vật bay ra phía trước phải che lên viền khung (vượt ra khỏi hộp) ít nhất 1 lần.
- Không chuyển cảnh.

## Đừng làm

- Đừng di chuyển camera nhiều: ảo giác 3D của biển sẽ vỡ.
- Đừng làm biển phẳng như màn hình 2D chiếu video; phải là hộp có chiều sâu và góc cong.
- Đừng để phố sáng hoặc ban ngày; tương phản hộp sáng / phố tối là chủ đạo.
- Đừng dùng chữ phẳng mảnh; tên vị phải dày, có khối đùn.
- Đừng thiếu người xem và phản chiếu ướt dưới chân khung.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-led-billboard-3d.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/105.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 105](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/105.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
