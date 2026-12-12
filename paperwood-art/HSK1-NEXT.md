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

## Candidate 3.2–3.3 · 13/12/2026

Nhánh fix/hsk1-contact-occlusion, scene.txt commit 5e6a9a9d8cd8cedf0262c9b19a86cb6c7c2942ec. Chưa merge/deploy. 18 lớp che tĩnh có ID (6 phần cầu đá, 7 phần cầu gỗ, 3 cọc, tán liễu, cạnh thang). Mặt nạ theo raster, chưa phải rig hay backing hoàn chỉnh. Runtime/exportOccluders cùng dùng danh sách. Tuyến 130 nút, 380/380 cặp điểm dừng qua test logic với DOM stub. Đã xem ảnh master theo lưới; render fixture Chromium cục bộ ở viewport 390 và 900 px cho cầu đá, cầu gỗ, chợ, thang trà quán, liễu. Fixture dùng crop nhân vật từ master, không phải walker.webp thật và không thay thế QA runtime. Chợ điều chỉnh y246 sau khi phát hiện y240 chạm thùng; fixture mới đặt chân trên sân. Đã kiểm tra trực tiếp m0.webp trong repo: nhân vật baked trong master đã được xóa ở tile web. Không thay master.

Blocker: x1497–1627 thiếu mặt đỡ liên tục, vách đá và cây chắn giữa hai lối. Cần thiết kế bản dẫn xuất cục bộ có đường/mặt đỡ và nền che thật, duyệt thay đổi trước phát hành. Không dùng mặt nạ tán để giả đường. Giữ tuyến provisional trong candidate, đường debug nét đứt. Chưa xác nhận silhouette mọi vị trí, chuyển động hai chiều trên runtime thật, iPhone/Safari, hoặc tách đủ đối tượng/hidden backing; không chốt 3.1–3.3. Không bắt đầu 3.4.

### Tiếp 3.2–3.3 — route centerline audit
Scene candidate 5c633edd5e40e00fb0f0fd22e0c37f0b4352eb5d. Đối chiếu lưới toàn cảnh với raster master; chỉnh tâm thang Làng Sen, cầu gỗ y188, sân xe đạp, thang phải trà quán, thang Đại Hưng; nắn tâm/chóp trụ cầu đá theo crop. 380/380 cặp điểm dừng vẫn qua test logic; chưa render runtime bản này. Kiểm tra world47/base.png và art48/layout.png trong HSK1-source.zip: không có mặt đỡ liên tục qua tán cây. Đề xuất sửa địa hình cục bộ, đi từ chiếu nghỉ nhà 12 qua sườn trên tới bậc xuống sân trước cổng 4: [1544,156] → [1560,155] → [1585,155] → [1605,158] → [1616,163] → [1622,174] → [1631,188] → [1652,190]. Đây là geometry brief, chưa có artwork/đường được duyệt, không thay tuyến runtime. Ưu tiên không che hết actor, giữ hai cây và nền/kiến trúc ngoài corridor, bảo toàn master. Chưa truy xuất đủ canonical Batch05/Lão Lý nên không generate patch. Không merge/deploy trước kiểm thử hình ảnh runtime và xử lý mặt đỡ.
