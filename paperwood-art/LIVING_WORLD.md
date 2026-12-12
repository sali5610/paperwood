# Paperwood · Living World — Kế hoạch triển khai HSK 1

Cập nhật 12/12/2026. Mở tài liệu này trước mỗi lần làm tiếp Living World. Nếu người dùng thay đổi quyết định, cập nhật ở đây và trong quy chuẩn liên quan.

## Điểm tiếp tục

Đang ở phần 1, duyệt bố cục dọc Phố Gặp Gỡ. V13 vẫn là demo cũ. Chưa phát hành cảnh mới. Bản phác có lớp học dưới trái, hiên giữa, nhà giao lưu quốc tế trên phải, cổng giữa bên phải và guồng nước dưới phải. Cần làm rõ chân cầu thang trên bên trái nối sân hiên và lối dốc từ nhà 3 xuống cổng. Kiểm tra lại đường đi hai chiều ở mép nối với Làng Sen. Chưa duyệt artwork, chuyển động hay collision.

## Đã duyệt

- Giữ sơ đồ 5 group, 15 nhà, 5 cổng và 4 đoạn nối. Mỗi group có 3 cao độ đi được. Giữ đường cong, hướng đi và các nhánh trong paperwood-art/scripts/valley-plan.mjs. Sơ đồ gốc Paperwood-5-group.png và terrain-plan-approved.zip. Tên mới theo paperwood-art/approved/hsk1-themes.json, thay cho tên tạm trên sơ đồ.
- Mỗi nhà ứng với một bài theo thứ tự. Cổng ôn đúng 3 bài của vùng vừa đi qua. Không đặt điều kiện điểm số. Nhà chưa học vẫn có đồ vật, chưa bật đèn, chưa có người. Giữ lối đi thông.

| Phần | Bối cảnh theo thứ tự bài | Tuyến địa hình |
|---|---|---|
| 1 · Phố Gặp Gỡ | 1. Lớp học → 2. Hiên giao lưu → 3. Nhà giao lưu quốc tế | Từ sân thấp đi gấp khúc lên cao, vòng xuống cổng giữa. |
| 2 · Làng Sen | 4. Nhà gia đình → 5. Sân vườn nghỉ ngơi → 6. Tiệm tạp hóa và liên lạc | Vào ở giữa, men ao xuống thấp, qua cầu rồi lên ruộng cao. |
| 3 · Thị Trấn Đồi Tre | 7. Xưởng làm việc → 8. Phòng khám → 9. Trường học | Vào từ cao, qua cầu, xuống hai đoạn dốc khác nhau, ra thấp. |
| 4 · Phố Chợ Ven Sông | 10. Chợ trái cây → 11. Khu sinh viên → 12. Nhà trú tuyết | Vào từ bến thấp, đường rẽ qua sân cao hoặc ven nước, gặp lại ở giữa. |
| 5 · Phố Viễn Du | 13. Trà quán → 14. Rạp chiếu phim → 15. Nhà ga sân bay Đại Hưng | Từ giữa đi vòng xuống vườn hoặc theo đường nhánh, lên cao tới Đại Hưng. |

Nhà 15 là ga hành khách Đại Hưng. Cổng 5 là cửa lên máy bay tổng ôn bài 13–15. Qua cổng, người học bay tới bản đồ HSK 2. Chi tiết hoạt cảnh bay và đường quay lại chưa chốt.

## Thứ tự sản xuất

1. Duyệt khung hình điện thoại cho từng group theo bảng. Bố trí đủ các điểm tiếp đất, lối lên xuống và khoảng chuyển sang cảnh tiếp theo trước khi vẽ chi tiết. Xem cả hai phía của mối nối. Không vẽ kín hai đầu.
2. Sau khi duyệt bố cục, tách lớp từ cùng phối cảnh. Địa hình, căn nhà, đạo cụ, nhân vật, bộ phận chuyển động và vật chắn có ID, trạng thái, pivot, chuyển động và thứ tự che khuất riêng. Inspector, xuất cảnh và animation dùng cùng dữ liệu.
3. Đăng ký mặt đất và từng bậc, kiểm tra chân, va chạm, quay đầu, đi dốc, camera bám, che khuất và lối qua trụ cổng. Đi cả hai chiều, xem khung hình khi di chuyển. Đường nối đúng trên đồ thị chưa chứng minh được chân bám cảnh.
4. Ghép group tiếp theo, giữ nguyên nhóm trước đã duyệt. Lặp kiểm tra tại bốn chỗ chuyển cao độ giữa → cao → thấp → giữa. Sau group 5 mới dựng đoạn bay sang HSK 2.
5. Kiểm tra ảnh thật trên điện thoại mô phỏng, iPad và desktop, cả toàn cảnh lẫn zoom. Chỉ cập nhật một demo tại https://sali5610.github.io/paperwood/assets/ và xác minh live. Lưu riêng master, source, lớp, manifest, kiểm checksum và cập nhật GitHub khi duyệt. Ghi trạng thái và việc kế tiếp sau mỗi phần.

## Quy tắc không được bỏ

- Ưu tiên cảnh quan và di chuyển. Chưa mở rộng quiz hay gameplay. Không dựng trang sách, bản lề hoặc lật trang. Không lặp hay lật gương một mẫu địa hình. Bỏ hai nền thử ghép đôi khép kín đã bị loại.
- Khung tổng thể khoảng 20% trời, mây, núi và đồi xa độc lập, 70% trung cảnh chơi được ở ba cao độ, 10% sông, bờ và tiền cảnh. Pan X/Y, zoom, parallax, cao độ Z độc lập Y, cây và kiến trúc che khuất đúng lớp.
- Trước khi tạo hình, đọc Paperwood Art mới nhất và xem trực tiếp bộ tham chiếu gốc trong Paperwood. Hẻm Hanzi Group 01 chuẩn cảnh, Batch 05 chuẩn vật thể, Lão Lý chuẩn người. Giấy cắt 2D hình học, mảng lớn bất quy tắc, sắc độ trầm, tỷ lệ đời thường, texture nhẹ. Không ảnh 3D, chibi, SVG thay artwork hoặc chi tiết vụn.
- Giữ góc nhìn PW-CAM-01. Sai góc thì tạo lại. Giữ master đã duyệt nguyên bản. Đo độ phân giải nguồn so với pixel render ở mức zoom mục tiêu. Không phóng thumbnail thành nền lớn.
