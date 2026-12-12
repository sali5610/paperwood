# Paperwood · Living World — Kế hoạch triển khai HSK 1

Cập nhật 13/12/2026. Mở tài liệu này trước mỗi lần làm tiếp Living World. Nếu người dùng thay đổi quyết định, cập nhật ở đây và trong quy chuẩn liên quan.

## Điểm tiếp tục

Mở [HSK1-NEXT.md](HSK1-NEXT.md) trước. Bản web đã chuyển sang tranh HSK1 cùng tuyến và mặt nạ lớp. Các phần cần kiểm tra tiếp được ghi trong tài liệu đó.

Đã duyệt tranh toàn cảnh HSK1 ngày 13/12/2026. Khóa bản gốc riêng tư trong Paperwood. Dùng Group 1 làm chuẩn vật liệu và chiều sâu cho HSK2. Đọc .agents/skills/paperwood-world/SKILL.md. Bắt đầu HSK2 từ chuyến bay cuối HSK1, đối chiếu giáo trình để thiết kế địa hình mới. Giữ nguyên bản tranh đã duyệt. Nếu tiếp tục HSK1, tách lớp chuyển động và kiểm tra lại tuyến trên tranh trước khi tích hợp. Chưa duyệt rig, đường tương tác trên tranh hay bản web.

| Tệp riêng tư | Nội dung | SHA-256 |
|---|---|---|
| Paperwood-HSK1.png | 34912 × 5496, tăng độ phân giải 4× | bd397cb540c7260d6a79665b80711e07d2b626ee75154b3fe4ef2b003f6ed34e |
| HSK1-source.zip | Nguồn dựng, mặt nạ phối cảnh và các bước ghép | dc3a2b2cead99633ed02d5bcb63d7998e996ea073c2227d2ad8b675b2ec4ed4f |
| Review.jpg | Ruộng lúa và mặt nước 5 nhóm | 35bd80cf394fa00b64c2a94d38b187e2aff5093289afa5ae632b91bc8c8834ca |

## Lịch sử thử nghiệm trước khi duyệt tranh

Các thông số lọc màu và trạng thái duyệt dưới đây chỉ áp dụng cho bản thử cũ.

13/12/2026 · Bản xem thử terrain. Chủ dự án yêu cầu mảng giấy có hình dáng, bớt vàng cam và xanh tươi. Năm tờ cắt rời gồm 36 mảng (6 mặt cỏ, 6 vách, 8 cụm ven đường và bờ nước, 4 dãy núi, 12 đá lát và bậc). Dùng cutouts.json để neo vào đường và sườn đã khóa, giữ các lớp che khuất riêng. Mẫu vật liệu chỉ làm lớp lót. Giảm độ bão hòa canvas còn 66%, tương phản 96%, sáng 98,5%, giữ bảng HTML. Đối chiếu cả tuyến trước khi làm từng làng. Chưa duyệt master hoặc rig. Bản chỉnh trực tiếp cho web trong docs/assets/world/scene.txt. Giữ nguyên điểm vào Living World.

Đã duyệt Phase 2 về bố cục terrain và đường đi ngày 13/12/2026. Đang duyệt bố cục giấy cắt và màu trầm Phase 3 trên cả 5 vùng. Bản Paperwood.html dựng terrain bằng Canvas 2D với mảng màu giấy, tách lớp nền, cầu, đường, nước và bậc theo tuyến gốc. Đã thay bề mặt trên 5 vùng. Kiểm tra đồng thời năm vùng và bốn điểm nối. Bản này là thử nghiệm chất liệu và chuyển động, chưa phê duyệt master raster. Còn kiểm tra mật độ điểm ảnh ở DPR 3, hiệu năng trên thiết bị thật, thay kiến trúc và nhân vật tạm. Giữ tuyến, zoom và bảng hiệu neo theo nhà. Tọa độ móng bản thử được điều chỉnh để tránh lấn đường.
Đã khóa đường đi ngày 13/12. Giữ điểm dừng, cao độ, kết nối, khớp cầu và bậc. Nắn đoạn giữa theo sườn đồi và mép nước, thay đổi bề rộng theo sân và lối mòn. Dùng chung mẫu tọa độ cho bước chân và mặt đường. Tránh vách nhọn và đường rộng đều. Giữ bản gốc Paperwood-Motion-source.zip (revision 14), gồm lớp, nguồn và manifest. SHA-256 motion.json là 67d6a15aa073a7c3d8d0a9f80fb9b14b827790a45f14474f25ce1a4440fabbcb.
Quy tắc địa hình 13/12. Các nhánh dốc nối sân theo tiếp tuyến, bước chân chia theo độ dài cung. Tạo sườn bằng biên của tầng nhận dốc, vách chỉ thuộc một tầng. Không dựng thêm vách cục bộ dưới đường. Kiểm tra vùng hiển thị bằng hộp bao hai chiều. Giữ thứ tự sinh chi tiết cố định khi lia camera. Đối chiếu render đầy đủ và render theo vùng nhìn ở 68%, 100%, 122%.
Bản duyệt ngày 13/12. Giữ sân thoáng. Bỏ bo viền, hàng đá và đầu đường tròn tại chuyển tiếp. Cho hai mép đường rẽ vào bậc theo đường cong, nối bước chân qua điểm đổi hướng, chuyển vật liệu theo chiều đi. Kiểm tra khi đi ngược. Chạy node clearance.cjs sau node test.cjs để đo khoảng cách tới móng cùng cao độ trên toàn bộ nhánh. Đây là kiểm tra hình học bổ sung. Phải xem chuyển động tại Bài 2, 9, cổng 3 và Bài 11.

Đã duyệt hành vi neo bảng cố định trên mái, ra khỏi khung cùng nhà và quay lại đúng vị trí ngày 12/12/2026. Giữ tuyến ở review-route.json. Sân được cắt theo tầng và vẽ trước cảnh phụ, đường, cầu, nhà. Bỏ cờ. Bảng giấy nổi khung gỗ neo trên mái 15 nhà, tên bài rút gọn theo mục lục, tiến độ mẫu. Paperwood.html là bản tương tác độc lập, kéo ngang, chụm hai ngón, nút cộng trừ và chạm phần trăm để về mặc định. Bản duyệt dùng giới hạn 68–122%, mở ở 100%. Giữ nguyên phép chiếu và tỉ lệ vật thể, tâm đáy bảng cố định theo mái. Khi kéo, bảng khuất dần cùng nhà ở cả bốn mép. Không bám màn hình, đổi vị trí hoặc thu gọn theo nhân vật. Chỉ thay đổi kích thước theo zoom. Artwork chưa duyệt. Kiểm tra các nhà trong video dọc và Hanh-trinh.png.

Đã duyệt địa hình HSK 1, cả hai chiều và ba nhánh tắt, gồm cầu tre ngang Nhà 7. Bản khóa nằm ở paperwood-art/approved/hsk1-route.json và Luot-ve-source.zip, video Luot-ve.mp4. Artwork và rig chưa duyệt. Chưa triển khai web. Bản xem hiện tại Paperwood-Motion.mp4 và Paperwood-Motion-source.zip. Thử chuyển động môi trường trên 4 lớp RGBA, bờ gần, nước, cỏ, sen, đèn lồng và cánh hoa. Chỉ phần nan trong guồng đang xoay, cần tách riêng vành, nan, giá và lớp nền lộ ra cho rig hoàn chỉnh. Chưa duyệt chuyển động. Giữ nguyên hình học và đường đi đã khóa.

Hành trình thị giác bắt buộc của HSK 1 theo chiều Nhà 1 đến Đại Hưng là Phố cổ → Làng quê → Thị trấn → Phố thương mại → Thành phố. Mở rộng quy mô và hiện đại hóa dần. Đổi cùng lúc đường chân trời, mật độ, hình dáng công trình, chất liệu mặt đường, bờ nước và phương tiện. Từng vùng có khoảng thở, đoạn chuyển tiếp và dấu hiệu riêng. Thử che tên vùng, nhìn khung dọc ở mỗi vùng vẫn phải nhận ra khác biệt. Giữ chất giấy cắt hình học vintage xuyên suốt.

Bản xem hiện tại đi từ Nhà 1 tới Nhà 15. Chỉ duyệt ý tưởng bố cục theo 5 vùng, dùng SVG tạm cho khối kiến trúc và cảnh phụ. Chưa duyệt artwork. Không gen hình và không đưa lên web. Giữ bản gốc đã khóa. Đã duyệt bố cục 5 vùng và hai sân trong test.cjs. Đang duyệt phối cảnh và tỉ lệ cùng tầng. Dùng người đứng làm thước chung, so từng căn thay vì cả dãy, xét riêng cửa, quả, bó lúa và tán cây. Không ép vừa khoảng trống bằng cách thu nhỏ dãy phố. Kiểm tra lại bằng scale.cjs, layers.json và video dọc. Các tỉ lệ là lựa chọn cho bản thử. Tham khảo https://dev.epicgames.com/documentation/unreal-engine/designer-01-project-setup-and-level-blockout-in-unreal-engine và https://docs.unity3d.com/kr/2018.3/Manual/CamerasOverview.html . Nhà được xếp từ tầng 200 về 100 rồi 0. Tỉ lệ nhân vật thử nghiệm lần lượt 0,53 / 0,595 / 0,66, chuyển liên tục theo độ sâu. Chân bám mặt đường, cửa cao hơn người, đạo cụ có nền đỡ, hậu cảnh không chen vào sân, lan can trước tách khỏi mặt cầu. Kiểm tra bằng khung dọc ở hai đầu dốc, cổng và cầu. Nhà 5 nới sân và tách hiên khỏi đầu cầu. Bản chờ duyệt thay thang và dốc ở Nhà 14 bằng đảo nền liền, hai lối cùng Z 100. Ngoại lệ đang xét riêng cho HSK 1 gồm Cổng 4 – Nhà 13 – Nhà 14 cùng tầng và tầng thấp Phố Viễn Du chỉ giữ cảnh phụ. Không áp dụng ngoại lệ sang HSK 2. Thêm chiếu nghỉ sau cầu Làng Sen, tách vách khỏi ao và tách chân Cổng 3 khỏi thang. Xem review-route.json trong nguồn hiện tại. Kiểm tra khoảng trống hai bên công trình và đường đi khi nhân vật di chuyển. Xem journey.cjs và props.cjs trong Paperwood-Motion-source.zip.

Khi bắt đầu HSK 2 hoặc map mới, đọc .agents/skills/paperwood-world/SKILL.md trong sali5610/paperwood và chạy scripts/check-world.mjs của skill trên dữ liệu map mới. Kế thừa quy tắc, lấy chủ đề từ giáo trình mới và dựng địa hình riêng. Các số đo bên dưới thuộc HSK 1.

Giữ đủ ba tầng địa hình xuyên suốt cả năm làng kể cả nơi nhân vật không đi. Đặt cây, ruộng, vườn và cảnh phụ đúng mặt tầng, chừa lòng suối và tránh chặn lối. Không cắt tầng theo phạm vi đường đi. Cổng Ôn 2 và mái Nhà 7 có khoảng trống. Từ cổng qua nhà 7 và hai đầu cầu đi ngang ở Z100. Bờ bên Nhà 8 có chiếu nghỉ rồi lên dốc. Không thêm thang vào cầu.

Quy tắc địa hình áp dụng toàn bản đồ. Dựng sân theo toàn bộ bề ngang móng nhà và chân trụ, nối cửa ra đường cùng tầng. Đắp nền theo tim dốc và bậc, tránh đường treo trên vách. Chừa dòng chảy dưới cầu, hai đầu có mố tiếp đất. Phải kiểm tra cả tuyến chính lẫn đường tắt khi thay nền.

Quãng đường phải gọn, tránh đi bộ lâu qua khoảng trống. Tuyến đã duyệt khoảng 51 giây. Giữ 3 cao độ trong mỗi làng. Hai điểm liên tiếp có thể cùng tầng. Kiểm tra mọi bộ ba nhà và cổng liên tiếp trên tuyến chính, không để cả ba cùng tầng. Không thêm dốc chỉ để tách hai điểm. Không xếp nhà cuối, cổng và nhà đầu kế tiếp sát nhau trên cùng cao độ. Chừa sân trước cổng, khoảng đệm sau cổng và chiếu nghỉ ngoài chân nhà. Nguồn hiện tại nằm trong valley-plan.mjs thuộc Luot-ve-source.zip. Sơ đồ gốc chỉ làm mốc đối chiếu ở các đoạn đã đổi.
 
- Cổng 1 giữ sân trước và đường ngang từ Nhà 2 sang Nhà 4.
- Từ Nhà 6 xuống Cổng 2 rồi đi ngang tới Nhà 7. Cầu tre ngang sân Nhà 7. Lên dốc sau cầu tới phòng khám.
- Từ Nhà 9 xuống Cổng 3 ở bến thấp, đi ngang tới Nhà 10.
- Từ Nhà 12 xuống sân Cổng 4 rồi đi ngang tới Nhà 13. Cổng 5 cùng tầng với Nhà 15.

Đã duyệt tuyến và chủ đề. Artwork và rig chưa chốt.

## Đã duyệt

- Đi tự do và học tự do trên cả 5 group. Số bài chỉ gợi ý thứ tự. Không khóa nhà, đường, cổng hay bài học theo tiến độ. Đi qua cổng không tự mở hoặc bắt làm tổng ôn. Tại Phố Gặp Gỡ, đường ngang h2 ↔ g1 ở Z=100 bổ sung vào sơ đồ gốc. Nhánh lên h3 luôn là lựa chọn.

- Giữ sơ đồ 5 group, 15 nhà, 5 cổng và 4 đoạn nối. Mỗi group có 3 cao độ đi được. Giữ tuyến gốc ngoài cụm Cổng 2 đến Nhà 8 đã chỉnh ở trên. Sơ đồ gốc Paperwood-5-group.png và terrain-plan-approved.zip. Tên mới theo paperwood-art/approved/hsk1-themes.json, thay cho tên tạm trên sơ đồ.
- Mỗi nhà ứng với một bài theo thứ tự. Cổng ôn đúng 3 bài của vùng vừa đi qua. Không đặt điều kiện điểm số. Nhà chưa học vẫn có đồ vật, chưa bật đèn, chưa có người. Giữ lối đi thông.

| Phần | Bối cảnh theo thứ tự bài | Tuyến địa hình |
|---|---|---|
| 1 · Phố Gặp Gỡ | 1. Lớp học → 2. Hiên giao lưu → 3. Nhà giao lưu quốc tế | Từ sân thấp đi gấp khúc lên cao, vòng xuống cổng giữa. |
| 2 · Làng Sen | 4. Nhà gia đình → 5. Sân vườn nghỉ ngơi → 6. Tiệm tạp hóa và liên lạc | Vào ở giữa, men ao xuống thấp, qua cầu rồi lên ruộng cao. |
| 3 · Thị Trấn Đồi Tre | 7. Xưởng làm việc → 8. Phòng khám → 9. Trường học | Vào ở giữa, qua cầu ngang, lên dốc tới phòng khám, xuống trường rồi ra bến thấp. |
| 4 · Phố Chợ Ven Sông | 10. Chợ trái cây → 11. Khu sinh viên → 12. Nhà trú tuyết | Vào từ bến thấp, đường rẽ qua sân cao hoặc ven nước, gặp lại ở giữa. |
| 5 · Phố Viễn Du | 13. Trà quán → 14. Rạp chiếu phim → 15. Nhà ga sân bay Đại Hưng | Đi ngang quanh rạp rồi lên Đại Hưng. Giữ vườn phía dưới. |

Nhà 15 là ga hành khách Đại Hưng. Cổng 5 là cửa lên máy bay tổng ôn bài 13–15. Qua cổng, người học bay tới bản đồ HSK 2. Chi tiết hoạt cảnh bay và đường quay lại chưa chốt.

## Phase 3 · Terrain toàn tuyến trước khi làm từng làng

Chỉ đạo ngày 13/12/2026. Tạo artwork terrain chung trước rồi gắn lên cả năm vùng. Không tập trung một làng trước bước này. Bản nền dùng 12 mẫu từ ba atlas giấy cắt 1254 × 1254, tách theo terrain-art.json. Các biên cong, mặt nạ, chuyển động và thứ tự lớp lấy từ map khóa. Hồ sơ gồm terrain.sha256, layers.json và ba PNG nguồn nguyên bản. Đo độ nét khi sản xuất từng batch. Duyệt terrain toàn tuyến trước khi thay kiến trúc và cảnh phụ riêng cho từng vùng. Bản xem thử trong Living World trên Asset Lab. Giới hạn bản xem 2×, chưa đo iPhone thật.

SHA-256 của bản duyệt HTML `f4b3815354ee0ea4ac5a1dd044d385a48e013c8b9bea5f190662205a3609202d`. Nguồn ZIP `7b855323482a787c07a76109b70c889bf0f5c235a780c8e2045f5bad4c2578dc`.

## Thứ tự sản xuất

1. Duyệt khung hình điện thoại cho từng group theo bảng. Bố trí đủ các điểm tiếp đất, lối lên xuống và khoảng chuyển sang cảnh tiếp theo trước khi vẽ chi tiết. Xem cả hai phía của mối nối. Không vẽ kín hai đầu.
2. Sau khi duyệt bố cục, tách lớp từ cùng phối cảnh. Địa hình, căn nhà, đạo cụ, nhân vật, bộ phận chuyển động và vật chắn có ID, trạng thái, pivot, chuyển động và thứ tự che khuất riêng. Inspector, xuất cảnh và animation dùng cùng dữ liệu.
3. Đăng ký mặt đất và từng bậc, kiểm tra chân, va chạm, quay đầu, đi dốc, camera bám, che khuất và lối qua trụ cổng. Đi cả hai chiều, xem khung hình khi di chuyển. Đường nối đúng trên đồ thị chưa chứng minh được chân bám cảnh.
4. Ghép group tiếp theo, giữ nguyên nhóm trước đã duyệt. Lặp kiểm tra tại bốn chỗ chuyển cao độ theo phương án đang xem. Sau group 5 mới dựng đoạn bay sang HSK 2.
5. Kiểm tra ảnh thật trên điện thoại mô phỏng, iPad và desktop, cả toàn cảnh lẫn zoom. Chỉ cập nhật một demo tại https://sali5610.github.io/paperwood/assets/ và xác minh live. Lưu riêng master, source, lớp, manifest, kiểm checksum và cập nhật GitHub khi duyệt. Ghi trạng thái và việc kế tiếp sau mỗi phần.

## Chuyển động bắt buộc cho cả 5 group

Mọi vật phải được thiết kế để diễn hoạt ngay từ bố cục. Trước khi vẽ, lập danh sách theo ID cho từng vật và từng bộ phận. Ghi tầng, điểm tiếp đất, phần cố định, phần di động, điểm xoay, giới hạn chuyển động, tác nhân, trạng thái nghỉ, nhịp, chuyển trạng thái, lớp che trước/sau và vùng nền sẽ lộ ra. Mọi đối tượng cần có chuyển động hoặc phản ứng phù hợp. Mặt đất và kết cấu chịu lực giữ vững, thể hiện qua ánh sáng, bóng đổ và tương tác. Không rung cả cảnh, không áp cùng một vòng lặp lên mọi vật.

Các chuyển động đề xuất cho Phố Gặp Gỡ cần thử trên cảnh thực tế:

| Cụm | Phần cần tách và kiểm tra |
|---|---|
| Trời và núi | Mây trôi, các dãy núi lệch theo chiều sâu khi pan. Kiểm tra mép nền ở hai cực camera. |
| Lớp học | Trang sách lật quanh gáy, cửa xoay trên bản lề. Vẽ đủ mặt bàn, khung cửa và phần trong phòng. |
| Hiên | Tách các cột, ghế, mặt bàn và đạo cụ. Ghế dịch khi có người ngồi, bóng lá chạy qua sân và ghế. |
| Nhà giao lưu | Đèn đung đưa từ móc, tua đèn trễ nhịp, quả địa cầu xoay quanh trục khi chạm. Giữ trạng thái chưa học tắt đèn. |
| Cây, cỏ và hoa | Tách thân, nhánh, cụm lá và ngọn. Gió chung hướng, lệch pha theo độ mềm. Giữ gốc cố định. |
| Nước và guồng | Tách giá, trục, bánh, dòng nước sau, giọt và bọt trước. Dòng chạm cánh đúng chiều quay. |
| Đường, bậc thang, đá | Bóng tiếp xúc theo từng bước, lá khô phản ứng khi đi qua. Giữ mặt đỡ và vùng va chạm ổn định. |
| Cổng | Tách mái, hai trụ, ngưỡng và vật treo. Bóng di chuyển qua người, trụ che đúng thứ tự, giữ lối thông. |
| Nhân vật | Chuyển trạng thái đứng, đi, quay, lên xuống bậc. Khớp chân trụ với mặt bậc, kiểm tra tay và đạo cụ khi đổi hướng. |

Trước khi khóa master, xem chuyển động ở biên độ lớn nhất, khung giữa và điểm nối vòng lặp. Kiểm tra xuyên lớp, hở nền, bóng đổ, pivot, chân trượt và mép cắt khi pan hoặc zoom trên điện thoại và desktop. Inspector, animation và export cùng đọc một bộ layer. Có chế độ giảm chuyển động. Danh sách này là yêu cầu sản xuất, chưa phải kết quả kiểm thử.

## Quy tắc không được bỏ

- Ưu tiên cảnh quan và di chuyển. Chưa mở rộng quiz hay gameplay. Không dựng trang sách, bản lề hoặc lật trang. Không lặp hay lật gương một mẫu địa hình. Bỏ hai nền thử ghép đôi khép kín đã bị loại.
- Khung tổng thể khoảng 20% trời, mây, núi và đồi xa độc lập, 70% trung cảnh chơi được ở ba cao độ, 10% sông, bờ và tiền cảnh. Pan X/Y, zoom, parallax, cao độ Z độc lập Y, cây và kiến trúc che khuất đúng lớp.
- Trước khi tạo hình, đọc Paperwood Art mới nhất và xem trực tiếp bộ tham chiếu gốc trong Paperwood. Hẻm Hanzi Group 01 chuẩn cảnh, Batch 05 chuẩn vật thể, Lão Lý chuẩn người. Giấy cắt 2D hình học, mảng lớn bất quy tắc, sắc độ trầm, tỷ lệ đời thường, texture nhẹ. Không ảnh 3D, chibi, SVG thay artwork hoặc chi tiết vụn.
- Giữ góc nhìn PW-CAM-01. Sai góc thì tạo lại. Giữ master đã duyệt nguyên bản. Đo độ phân giải nguồn so với pixel render ở mức zoom mục tiêu. Không phóng thumbnail thành nền lớn.
