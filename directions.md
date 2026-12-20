# Spec & 6 Direction Cards — Redesign Hải đồ Đại dương 2D (CSE122 TinHocPortal)

## 1. Design Spec (Chung cho cả 3 bản)
- **Mục tiêu:** Thiết kế lại thành phần **Hải đồ Đại dương 2D** (`#ocean-map-host` trong `pages/student-dashboard.html`) từ dạng bảng thẻ chữ nhật chật hẹp (đang bị cắt cột `R5` và cắt chữ `...` ở `1440×900`) thành một giao diện hải đồ tương tác thực sự giàu tính thẩm mỹ, dễ đọc và trực quan.
- **Đối tượng & ngữ cảnh:** Sinh viên đại học môn Tin học đại cương CSE122 xem lộ trình học theo chủ đề Đại dương (`0m → 11.000m`), nhúng trực tiếp trong vùng nội dung chính của Dashboard hoặc mở rộng toàn màn hình.
- **Dữ liệu thật bắt buộc (100% từ `curriculum/deep-cs-metadata.json`):**
  - **5 Vùng Biển (`R1`..`R5`):** Văn phòng & AI, Hệ thống & HĐH, Mạng & Công sở Số, Bảo mật & An toàn AI, Tư duy Thuật toán.
  - **4 Tầng Độ Sâu (`Z1`..`Z4`):** `0–200m` (Tầng Mặt Trời), `200–1.000m` (Ánh Sáng Yếu), `1.000–4.000m` (Vực Tối), `4.000–11.000m` (Vực Sâu & Rãnh Mariana).
  - **16 Trạm học thật:** `R1-Z1`, `R1-Z2`, `R1-Z3a`, `R1-Z3b`, `R1-Z4`, `R2-Z1`, `R2-Z2`, `R2-Z3`, `R3-Z1`, `R3-Z2`, `R3-Z3`, `R4-Z1`, `R4-Z2`, `R4-Z3`, `R5-Z1`, `R5-Z2`, `R5-Z3`.
  - **3 Phao Tự Kiểm Tra:** Mốc `200m`, `1.000m`, `4.000m`.
  - **Trạng thái & tương tác:** `Đã xong`, `Sẵn sàng lặn`, `Sương mù phù sa (Ôn nhanh 60 giây)`, `Đang khóa (Kiểm tra nhanh 3 phút)`, bật/tắt `Hải lưu liên vùng` (`softLinks`), bật/tắt `Lộ trình cá nhân` + `Chế độ tập trung`, xem chi tiết trạm khi nhấp.
- **Kích thước thống nhất:** Xem chuẩn ở Desktop `1440×900` và Mobile `390×844`; cỡ chữ正文 ≥ 14px, nhãn ≥ 12px, tương phản ≥ 4.5:1, không tràn ngang.

---

## 2. Sáu Thẻ Định Hướng (6 Candidates → Chọn 3 làm bản hoàn chỉnh)

### ★ Hướng 1 (CHỌN LÀM `design-demos/dir-1.html`) — Hải đồ Trắc địa Đại dương (Bathymetric Cartography Atlas)
- **Logic & Nguồn:** Best Designer #1 — Tư duy bản đồ học đại dương của **Marie Tharp** (người vẽ bản đồ đáy biển 2D đầu tiên) kết hợp kỷ luật mật độ dữ liệu của **Edward Tufte**.
- **Cơ chế mượn (1 lớp):** Biểu diễn mặt cắt địa hình đáy biển thật (Thềm lục địa → Dốc lục địa → Đồng bằng vực thẳm → Rãnh Mariana) bằng đường đồng mức SVG mảnh, kết hợp cột **Hồ sơ trạm cố định bên phải (28%)** thay cho modal che bản đồ.
- **Tự mọc từ đề tài (không mượn vỏ):** Bảng màu giấy hải đồ cổ điển (`#F4F1EA`), mực xanh Phổ (`#0E3A5D`), xanh hải lưu (`#0D7377`), đỏ san hô cảnh báo sương mù (`#C84B31`); typography kết hợp `Newsreader` (tiêu đề bản đồ học) + `Plus Jakarta Sans` + `JetBrains Mono` (tọa độ độ sâu).
- **Nhân vật chính:** Mặt cắt địa hình đáy biển SVG đa lớp + 16 phao trạm đo sâu tròn & đường hải lưu cong mượt.
- **Bộ khung:** 2 cột bất đối xứng — 72% Hải đồ mặt cắt liên tục (trục độ sâu trái + 5 vùng biển không tràn ngang) | 28% Bảng Hồ sơ Trạm (Station Dossier) cập nhật tức thì khi bấm bất kỳ trạm nào.
- **Điểm táo bạo duy nhất:** Nền hải đồ sáng ấm như tập bản đồ hải dương học in ấn — phá bỏ hoàn toàn lối mòn "hải đồ là phải đen-neon".
- **Form đến từ nội dung:** Đáy đại dương thực sự dốc xuống từ 0m đến 11.000m, nên vị trí các trạm đi theo đúng đường cắt địa hình tự nhiên từ thềm lục địa xuống rãnh Mariana.

### ★ Hướng 2 (CHỌN LÀM `design-demos/dir-2.html`) — Đài Quan sát Phát quang Biển Sâu (Bioluminescent Abyssal Observatory)
- **Logic & Nguồn:** Best Designer #2 — Tư duy thị giác kịch tính của **Studio Dumbar** kết hợp ngôn ngữ khoa học biển sâu hiện đại.
- **Cơ chế mượn (1 lớp):** Chuyển sắc quang học theo độ sâu thực tế (ánh sáng suy giảm theo định luật Beer–Lambert từ mặt nước sáng lam xuống bóng tối mực sâu 11.000m) + đồng hồ áp suất thủy tĩnh (`1 atm → 1.100 atm`).
- **Tự mọc từ đề tài:** Nền vực sâu `#040B16` chuyển sắc 4 tầng độ sâu liên tục, điểm sáng sinh học Cyan (`#22D3EE`) cho trạm sẵn sàng, Ngọc lục bảo (`#34D399`) cho trạm đã xong, Hổ phách (`#F59E0B`) cho sương mù phù sa; font `Space Grotesk` + `Be Vietnam Pro` + `JetBrains Mono`.
- **Nhân vật chính:** Cột lặn biển sâu toàn khổ với 16 viên nang trạm phát quang, vòng sonar nhịp thở và tuyến cáp lộ trình phát sáng.
- **Bộ khung:** Thanh HUD tối giản phía trên (bộ lọc vùng biển + công tắc Hải lưu / Tập trung) → Toàn cảnh Cột lặn 4 tầng co giãn 100% chiều ngang (khắc phục hoàn toàn lỗi cắt R5) → Khay Chi tiết Trạm trượt gọn ở đáy.
- **Điểm táo bạo duy nhất:** Tầng độ sâu thay đổi độ sáng vật lý theo chiều dọc kèm vạch đo áp suất `atm` và tia sáng khúc xạ từ mặt biển ở tầng 0–200m.
- **Form đến từ nội dung:** Học sâu vào khoa học máy tính giống như tàu lặn xuống đáy vực — càng sâu càng tĩnh lặng, chỉ những trạm đã mở và lộ trình cá nhân mới phát quang dẫn đường.

### ★ Hướng 3 (CHỌN LÀM `design-demos/dir-3.html`) — Hải đồ Tuyến lặn Topology Thụy Sĩ (Swiss Marine Transit Topology)
- **Logic & Nguồn:** Real-World Reference #1 — Mượn cơ chế sơ đồ mạng lưới giao thông ngầm kiểu **Massimo Vignelli** (bản đồ tàu điện chuẩn hình học 45°/90°) kết hợp thẩm mỹ phòng lab Thụy Sĩ sáng sạch.
- **Cơ chế mượn (1 lớp):** Tuyến trục dọc rõ màu cho từng vùng kiến thức (`R1`..`R5`) với điểm dừng hình tròn đánh số trạm và các nhánh chuyển tuyến góc 45°/90° cho điều kiện tiên quyết & hải lưu liên vùng — triệt tiêu hoàn toàn đường cong rối chéo nhau.
- **Tự mọc từ đề tài:** Nền trắng sương phòng nghiên cứu biển (`#F7FAFC`), chữ đen mực sắc nét (`#0F172A`), 5 màu tuyến lấy từ hệ sinh thái biển (Xanh san hô, Xanh coban, Chàm sâu, Cam hải quỳ, Tím rãnh biển); font `Plus Jakarta Sans` + `JetBrains Mono`.
- **Nhân vật chính:** Đồ thị tuyến lặn Topology 5 đường dây song song đi qua 3 trạm trung chuyển Phao kiểm tra (`200m / 1.000m / 4.000m`).
- **Bộ khung:** Thanh điều khiển gọn dạng thanh công cụ Thụy Sĩ → Sơ đồ tuyến lặn Topology rộng thoáng + thẻ thông tin trạm gắn ngay dưới chân sơ đồ (hoặc mở ngang mượt khi chọn trạm).
- **Điểm táo bạo duy nhất:** Biến ma trận thẻ cồng kềnh thành sơ đồ tuyến lặn trực giác đọc hiểu trong 0.5 giây — nhìn phát biết ngay 3 cửa vào song song (`R1-Z1`, `R2-Z1`, `R5-Z1`), điểm rẽ nhánh (`R1-Z3a / Z3b`) và điểm hội tụ (`R1-Z4`).
- **Form đến từ nội dung:** Đồ thị điều kiện tiên quyết (DAG) của CSE122 vốn có cấu trúc phân nhánh và hội tụ giống hệt một mạng lưới tuyến lặn liên trạm.

---

### 3 Phương án Dự phòng (Chưa dựng bản đầy đủ — có thể dựng ngay nếu bạn thích)
4. **Mặt cắt Kiến trúc Tàu lặn Blueprint (Info #03):** Bản vẽ kỹ thuật nét mảnh trắng trên nền xanh blueprint mô phỏng tàu nghiên cứu trên mặt nước thả cáp ROV xuống 4 tầng đá ngầm.
5. **Khung Triển lãm Biển sâu Tối giản (Vòng quay giây Web #18 — `SEC=37`):** Từng tầng độ sâu được đóng khung như một tác phẩm bảo tàng hải dương học với ánh đèn spotlight đơn sắc và bảng chú thích trưng bày.
6. **Hải đồ Đồng tâm Mandala Đại dương (Vòng quay giây Đông Á #02/#08 — `SEC=37`):** Vẽ đại dương theo hình tròn đồng tâm (vành ngoài 0m mặt biển, tâm điểm 11.000m Rãnh Mariana) chia 5 múi kiến thức như la bàn hàng hải cổ.
