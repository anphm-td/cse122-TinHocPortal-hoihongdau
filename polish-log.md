# Polish Log — 3 Hướng Thiết kế Hải đồ Đại dương 2D (CSE122)

## Vòng 1 (Initial Drafts → Polished Preview)

### 1. `design-demos/dir-1.html` (Hải đồ Trắc địa Đại dương)
- **3 lỗi nặng nhất phát hiện qua kiểm tra ảnh chụp `1440×900`:**
  1. Nhãn `R1-Z3a` bị nhãn `R1-Z3b` đè lên và `R1-Z3b` lấn sang cột `R2`.
  2. 3 phao kiểm tra (`200m`, `1.000m`, `4.000m`) đặt ở giữa bản đồ chạm vào nhãn dưới của các trạm cột `R3` & `R4`.
  3. Phần lớn tên trạm bị cắt cụt bằng `...` và trạm `R5-Z1` sát mép phải khung SVG.
- **Đã sửa:** Mở rộng `viewBox` lên `1060×720`, tách rõ khoảng cách `R1-Z3a` (`x=146`) / `R1-Z3b` (`x=268`) kèm hộp nhãn hẹp riêng cho nhánh rẽ (`114px`), neo 3 phao kiểm tra gọn về lề trái hành lang trống giữa các tầng (`x=94`), viết tên ngắn bản đồ học không cắt `...` (giữ tên đầy đủ ở cột Hồ sơ bên phải) và thêm lề phải thoáng cho `R5`.

### 2. `design-demos/dir-2.html` (Đài Quan sát Phát quang Biển Sâu)
- **3 lỗi nặng nhất phát hiện qua kiểm tra ảnh chụp `1440×900`:**
  1. Tổng chiều cao `1113px` đẩy khay `Dive Deck` xuống hoàn toàn dưới nếp gấp `900px`.
  2. Đường cáp lộ trình `R2-Z3 → R3-Z1` (không đúng cạnh tiên quyết thật) chạy cắt ngang phao và trạm `R3-Z2`.
  3. Cột trục độ sâu `Z4` (`4.000–11.000m` / `401–1.100 atm`) bị xuống 4 dòng chật chội và hai thẻ `R1-Z3a/b` xếp dọc làm tầng Z3 bị kéo dài thừa khoảng trống.
- **Đã sửa:** Xếp `R1-Z3a` và `R1-Z3b` thành 2 cột ngang gọn trong ô `R1`, thu gọn nhịp dọc HUD/tầng để toàn bộ đài quan sát + `Dive Deck` nằm gọn trong `1440×900`, mở rộng cột trục độ sâu lên `112px` (`white-space: nowrap`), dùng nền đặc `#061C34` + `z-index: 4` cho thanh phao, và đồng bộ lộ trình mẫu khớp cạnh DAG thật (`R1-Z1 → R1-Z2 → R1-Z3b → R1-Z4`).

### 3. `design-demos/dir-3.html` (Hải đồ Tuyến lặn Topology Thụy Sĩ)
- **3 lỗi nặng nhất phát hiện qua kiểm tra ảnh chụp `1440×900`:**
  1. Tên trạm đặt ngay dưới vòng tròn bị đường tuyến màu dọc cắt ngang qua chữ trên cả 5 tuyến `R1`–`R5`.
  2. 3 phao kiểm tra bên phải chạm sát nhãn `R5-Z1`/`R5-Z2` và cắt qua tuyến tím `R5`.
  3. Tổng chiều cao `1056px` làm thanh Inspector 3 cột bên dưới bị cắt đôi ở nếp gấp `900px`.
- **Đã sửa:** Áp dụng đúng quy tắc bản đồ tàu điện Thụy Sĩ — dời toàn bộ nhãn sang bên phải điểm dừng (`x + 20`, riêng `R1-Z3a` sang trái) kèm viền halo trắng chống nhiễu để đường tuyến không bao giờ cắt chữ; neo 3 phao kiểm tra gọn vào lề trái (`x=10..132`) ngoài vùng tuyến; tinh gọn chiều cao `viewBox="0 0 1280 436"` để toàn bộ sơ đồ + thanh Inspector nằm trọn trên một màn hình `1440×900`.

*Ghi chú môi trường:* Máy cục bộ chưa cài Python runtime thật (`python.exe` là stub WindowsApps), nên vòng polish & kiểm định trực quan được thực hiện trực tiếp bằng trình duyệt thật ở `1440×900` thông qua bản render HTML và so sánh từng lỗi cụ thể.
