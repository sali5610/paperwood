# Paperwood HSK1 • Tiếp tục Living World

Mở https://sali5610.github.io/paperwood/assets/ và chọn Living World. Giữ nguyên các batch và điểm vào. Đọc AGENTS.md, paperwood-art/SKILL.md, .agents/skills/paperwood-world/SKILL.md và LIVING_WORLD.md. Tranh HSK1 đã duyệt. Giữ master riêng tư và làm trên bản dẫn xuất. Không quay về bản vector thử nghiệm.

## Trạng thái 3.1–3.3

- docs/assets/world/scene.txt chạy trong iframe srcdoc. Đường dẫn world/ tính từ docs/assets/. Tám WebP m0 tới m2100 là bản web 6 px trên mỗi đơn vị, khung 2182 × 343.5. Sân lớp học đã phục hồi. walker.webp là nhân vật tách nền, neo chân 50% 95%. Nhân vật còn tĩnh.
- Trong iframe gọi window.exportLayers(x,callback) sau khi ảnh decode, x lần lượt 0,300,…,2100. Callback nhận tên và canvas RGBA cùng gốc tile. Có sky, distance, ground, trees, houses, water, front, occlusion. Ghép lại ở vị trí gốc để kiểm tra. Web giữ nền phẳng và chỉ nạp lớp che cho cầu, liễu. Đây là mặt nạ vùng thô. Trước parallax cần tinh chỉnh mép từng vật thể, phục hồi phần bị che, chia riêng lá, nước và cánh quạt. Giữ nguyên điểm tiếp đất của cây. Không dịch nguyên mặt nạ thô.
- roads là tuyến hai chiều theo tranh, các nhánh dùng chung tọa độ nút. stops theo thứ tự 3 nhà và 1 cổng mỗi nhóm. Bật Lối đi để soi. Chạm điểm gần đường để đi, kéo ngang xem cảnh. Các nút số đưa camera tới từng vùng. Kiểm tra chân trên từng bậc cả hai chiều, cầu vòm và lan can. Đặc biệt đoạn x1497–1627 từ sân trường qua liễu tới cổng 4 là đường suy đoán do tranh bị che. Xác minh lối thực hoặc xin duyệt chỉnh nền. Không coi đường cũ hsk1-route.json là tọa độ pixel của tranh mới.

## Thứ tự tiếp theo

1. Chốt kiểm tra 3.2–3.3 trước khi chuyển động. Tách đối tượng theo ID, pivot, support, z, state, transition, occluder, backing và biên chuyển động. Kiểm tra bản ghép tắt motion ở cùng tỉ lệ với master. Sửa đường nếu cắt nhà, mất nền hoặc actor bị che hết.
2. 3.4 thử Group 1 với guồng nước, thác, gợn nước thuôn, lá, đèn, mây. Sau duyệt mở rộng qua ruộng lúa, tre, thuyền, tàu và máy bay. Giữ kiến trúc ổn định, tránh kéo giãn tranh. Hỗ trợ giảm chuyển động.
3. 3.5 làm bước chân, camera bám êm, dừng bám khi kéo. Tách chạm, kéo và pinch. Giới hạn zoom. Bảng bài và cổng neo mái, dạng gọn khi thu nhỏ, không dính mép. Giữ mọi đường mở. Cổng sân bay dẫn sang HSK2. Không đụng dữ liệu học.
4. 3.6 kiểm thử iPhone Safari thật, iPad, desktop, kiểm tra tải ảnh, bộ nhớ và seam khi zoom. Test 20 điểm, nhánh, ngược chiều, camera, crop và chuyển nhóm. Chỉ báo đạt những gì đã chạy thực tế. Giữ một bản web duy nhất.

## Group 4 — đường nối v4 duyệt tạm 13/12/2026
Chủ dự án duyệt tạm đúng crop v4, sẽ chỉnh lại sau; không phải chốt chất lượng toàn cảnh, rig hoặc 3.1–3.3. Khóa bản dẫn xuất riêng tư tại /Paperwood/HSK1-group4-route-v4-provisional.zip (SHA-256 df7b5475fc9f50fc9b353e39d5e45a71105e7342cdc33bc5d99d257dc02fb308), manifest cùng tên -manifest.json (SHA-256 286b95f503c82ccc3ec197427438092b4ad260f1d24e05dce020d52d22032062). Đã kiểm tra readback khớp. Archive chứa crop gốc, crop v4, mask sai khác, lớp RGBA patch, script dựng lại và manifest. Master toàn cảnh không thay đổi. Giữ nguyên toàn bộ sàn nhà, thang chữ S cũ và cổng; nhánh mới là đường dốc bình thường, không bậc. Điểm nối còn hẹp, cần chỉnh sau theo chủ dự án. Dừng sinh ảnh cho đoạn này. Candidate runtime ở fix/hsk1-contact-occlusion, scene commit 5c633edd5e40e00fb0f0fd22e0c37f0b4352eb5d; chưa tích hợp crop/route mới, chưa kiểm thử chuyển động hay deploy. Không dùng các bản sinh ảnh bị loại.
