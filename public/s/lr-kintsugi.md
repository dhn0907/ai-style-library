> **Tên tiếng Việt:** Gốm vỡ hàn gắn bằng vàng
>
> **Lời tả:** Mảnh bát vỡ bay lại ghép vào nhau trong nắng xiên, vàng lỏng chảy theo từng vết nứt, rồi trà xanh rót đầy.
>
> **Từ khóa:** gốm vỡ, hàn gắn, vàng, Nhật Bản, chữa lành, bát trà, sâu lắng, 3D

# Gốm vỡ hàn gắn bằng vàng (`lr-kintsugi`)

**Kintsugi Gold Repair** · 9:16 · clip mẫu 5 giây, không tiếng

## Demo cho thấy gì

Mảnh bát vỡ bay lại ghép vào nhau trong nắng xiên, vàng lỏng chảy theo từng vết nứt, rồi trà xanh rót đầy.

## Prompt ngắn

Dùng cho Claude, Google Flow hoặc Grok. Thêm chủ đề của bạn vào đầu.

```text
Quiet cinematic 3D on a dark brown background with one slanting beam of light. Shards of a dark ceramic bowl float in slow motion and fly back together, piece by piece. Molten gold runs along the cracks, glows, cools and stays as raised shining seams. The repaired bowl turns slowly and a thin stream of green tea fills it, light steam rising. Matte clay against bright gold, dust in the light, very little text, long pauses.
```

Ví dụ chủ đề: Thất bại đầu tiên dạy tôi điều gì.

## Hợp với

- Bài học vượt qua đổ vỡ
- Đồ gốm, trà, thủ công
- Video chữa lành, truyền cảm hứng

## Phong cách hình

Màu là gợi ý để giữ không khí, có thể đổi theo thương hiệu.

- Nền: mặt bàn gỗ tối `#2A1A10` chuyển xuống gần đen `#0E0805` ở mép trên và đáy; vân gỗ chạy chéo rất mờ. Không có tường hay vật thể khác.
- Ánh sáng: một nguồn nắng ấm từ trên-trái xiên xuống, chiếu qua song cửa sổ nên trên mặt bàn có 3–4 sọc sáng chéo mềm `#4A3220` (gobo). Bóng bát đổ về phải-dưới, mềm.
- Bát: ngoài men nâu sẫm `#3A2216` bóng loáng có điểm phản chiếu trắng; miệng bát viền đồng `#8A5A3A`; lòng bát men kem `#E8DCC0` với mạng rạn men (đa giác nhỏ 20–40px, nét nâu `#8A6A4A` mảnh); chân bát đất nung mộc `#9A5A3A` nhám.
- Vàng kintsugi: `#D4A23A` thân, `#FFE08A` mép sáng, có độ nổi (đường vàng dày 6–12px, mép uốn lượn không đều). Lúc đang chảy, đầu dòng vàng là một chấm phát sáng `#FFD070` có quầng.
- Trà: `#7FAE2A` bề mặt, `#A8CC44` vùng nắng chiếu, lấm tấm bọt li ti sáng hơn; dòng rót là sợi xanh `#5E9A1E` mảnh 6–8px.
- Hạt bụi vàng lơ lửng (10–20 chấm 2–4px `#E8C070`) và vài mảnh vụn nhỏ trắng, luôn có trên khung.
- Chữ chốt: serif đậm tương phản cao, kem `#F3E6CC` (`'Playfair Display'` 700). Dòng phụ: sans mảnh giãn chữ 0,04em, kem 85% (`'Montserrat'` 500). Gạch chân vàng `#D4A23A` lượn nhẹ như nét cọ.
- Vignette đậm 4 góc; độ sâu trường ảnh nông (mép trên/dưới khung hơi mờ).

## Chuyển động

- Mỗi pha 1–1,5s, chỉ một hành động chính mỗi lúc: ghép → chảy vàng → rót → chữ.
- Camera luôn trôi rất chậm (dolly/orbit ≤ 3° trong cả video), ngoài cú dời lên ở 6,0s; không cắt cảnh, cả video là một cảnh liền.
- Bụi vàng và (từ 6s) hơi nước không bao giờ đứng im.
- Chuyển động nặng, có quán tính (ease-in-out dài); không có gì nảy kiểu hoạt hình.
- Ánh vàng chỉ phát sáng khi đang chảy; khi đứng yên vàng là kim loại phản chiếu, không glow.

## Đừng làm

- Đừng dùng nền sáng hay ánh sáng đều: phải có một nguồn nắng xiên và nhiều vùng tối.
- Đừng để vết nứt vàng là nét thẳng hoặc đều nét: phải lượn và dày mỏng không đều.
- Đừng hiện chữ trước 6s hay đặt chữ đè lên bát.
- Đừng thêm màu nổi khác ngoài nâu, kem, vàng và màu chất rót.
- Đừng cho vàng phát sáng mãi; glow chỉ khi đang chảy.

## Dựng lại bằng code

1. Xem clip mẫu: `https://ai-style-library.vercel.app/demos/lr-kintsugi.mp4`.
2. Đọc bản hướng dẫn gốc bằng tiếng Việt, có bố cục và dòng thời gian từng giây: https://raw.githubusercontent.com/lumtekvn/lumreels/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/081.md
3. Thay hoàn toàn lời, nhân vật và đồ vật theo chủ đề mới; không giữ tên "Lumfin" hay "LumReels" trong clip mẫu.
4. Tính mọi vị trí từ thời gian `t` để khung nào cũng vẽ lại được.
5. Chụp vài khung, xem chữ có tràn hay che hình không, rồi mới xuất cả clip.

## Nguồn

- Clip, ảnh và phần "Phong cách hình", "Chuyển động", "Đừng làm": LumReels, © 2026 Lumtek, [giấy phép MIT](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/LICENSE), [mẫu gốc số 081](https://github.com/lumtekvn/lumreels/blob/49ac3bd2c727b4bb687155f7fb7aa62d2a8656a3/templates/guidance/081.md).
- Viral Hub đã cắt clip còn 5 giây, đổi cỡ, bỏ tiếng và rút gọn phần hướng dẫn. Tên, mô tả và prompt ở đây do Viral Hub tự viết.
