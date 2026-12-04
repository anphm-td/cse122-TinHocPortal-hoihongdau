---
id: TH-W02
chapterId: ch1
lessonId: ch1-02
title: "Thiết kế biểu mẫu và lịch trình bằng bảng biểu"
software: "Word"
status: published
estimatedMinutes: 35
difficulty: "Cơ bản – Trung bình"
relatedLessons: ["ch1-02"]
type: practice
oceanLayer: "TẦNG 1 • MẶT TRỜI"
depth: "55m"
---

# Thực hành TH-W02: Thiết kế biểu mẫu và lịch trình bằng bảng biểu

⏱️ **Thời lượng:** 35 phút | 🌊 **Độ sâu nhiệm vụ:** 55m | 🛠️ **Công cụ:** Word | 🔗 **Bài học liên quan:** Bài 02

---

## Bối cảnh nhiệm vụ đại dương

Đoàn Thám hiểm Hải dương học CSE122 đã chốt danh sách thành viên và chuẩn bị ra khơi khảo sát rạn san hô vùng nước sáng (**0–200m**). Đội trưởng kỹ thuật giao cho bạn thiết kế **Bảng Lịch Trình Lặn Khảo Sát & Nhật Ký Thiết Bị Tầng Mặt Trời** trên khổ giấy ngang để phát cho các kíp thợ lặn trên boong tàu. Bảng lịch trình này có phần tiêu đề gộp ô 2 tầng, màu sắc nhận diện đại dương rõ nét, căn lề 9 hướng chuẩn mực và kéo dài sang trang thứ 2 nên bắt buộc phải tự động lặp lại dòng tiêu đề đầu bảng!

---

## Mục tiêu thực hành

1. Chuyển đổi dữ liệu phân tách thô sang bảng biểu nhanh chóng bằng **Convert Text to Table** và thiết kế tiêu đề gộp ô đa tầng (**Merge Cells**).
2. Tinh chỉnh độ rộng cột thông minh (**AutoFit**), khoảng đệm trong ô (**Cell Margins**) và căn lề chuẩn **9 hướng** trong `Table Layout`.
3. Trang trí bảng biểu chuyên nghiệp bằng bảng màu đại dương (`#082F49` / `#0EA5E9` / `#F0F9FF`) và đường viền tùy biến (**Borders and Shading**).
4. Cấu hình bảng trải dài 2 trang tự động lặp dòng tiêu đề (**Repeat Header Rows**) và chống cắt đôi dòng dữ liệu (**Allow row to break across pages**).

---

## Dữ liệu & Chuẩn bị đầu vào

Mở một file **Microsoft Word** mới và chuẩn bị sao chép khối dữ liệu lịch trình 12 ca lặn khảo sát bên dưới (các cột đang được ngăn cách bởi ký tự gạch đứng `|` để bạn thực hành chuyển đổi tự động thành bảng trong 3 giây!):

```text
01 | 06:00 – 07:30 | Rạn Hòn Mun | 15m | Cảm biến LUX-01 | Có | Trần Minh Khôi | Đo cường độ bức xạ mặt trời tầng mặt nước
02 | 08:00 – 09:30 | Rạn Hòn Mun | 35m | Camera 4K-UW | Có | Lê Thu Hà | Ghi hình mật độ san hô cành Acropora
03 | 10:00 – 11:30 | Vịnh Vĩnh Hy | 45m | Đầu dò CTD-Pro | Có | Nguyễn Quốc Bảo | Đo độ mặn, nhiệt độ và oxy hòa tan
04 | 13:30 – 15:00 | Vịnh Vĩnh Hy | 65m | Lưới Plankton | Không | Phạm Gia Hân | Thu mẫu sinh vật phù du quang hợp
05 | 15:30 – 17:00 | Đảo Cù Lao Chàm | 80m | Cảm biến LUX-02 | Có | Vũ Hoàng Nam | Khảo sát giới hạn tảo lục tầng trung
06 | 06:30 – 08:00 | Đảo Cù Lao Chàm | 95m | Sonar Mini-S2 | Có | Đặng Ngọc Ánh | Lập bản đồ địa hình vách đá ngầm
07 | 08:30 – 10:00 | Mũi Điện Phú Yên | 110m | Đầu dò CTD-Pro | Có | Trần Minh Khôi | Đo biên độ thay đổi nhiệt độ tầng giữa
08 | 10:30 – 12:00 | Mũi Điện Phú Yên | 130m | ROV Tàu lặn mini | Có | Hoàng Đức Anh | Kiểm tra luồng hải lưu lạnh theo mùa
09 | 13:30 – 15:00 | Quần đảo Côn Đảo | 150m | Camera LowLight | Có | Lê Thu Hà | Quan sát đàn cá thu và rùa biển xanh
10 | 15:30 – 17:00 | Quần đảo Côn Đảo | 165m | Cảm biến Áp suất | Có | Nguyễn Quốc Bảo | Kiểm định áp suất vỏ thiết bị lặn sâu
11 | 07:00 – 08:45 | Hòn Khô Quy Nhơn | 185m | ROV Tàu lặn mini | Có | Vũ Hoàng Nam | Thu thập dữ liệu quang phổ lam cận đáy
12 | 09:15 – 11:00 | Hòn Khô Quy Nhơn | 200m | Tổ hợp Đa cảm biến | Có | TS. Nguyễn Hải Đăng | Nghiệm thu mốc ranh giới đáy Tầng Mặt Trời
```

---

## Hướng dẫn thực hiện từng bước

### Bước 1: Thiết lập Trang A4 Ngang & Chuyển đổi Văn bản thành Bảng
1. Vào thẻ **Layout**: chọn **Size: `A4`**, **Orientation: `Landscape`** (xoay ngang khổ giấy để bảng 8 cột hiển thị rộng rãi, thoáng mắt), **Margins:** `Top 2 cm`, `Bottom 2 cm`, `Left 2.5 cm`, `Right 2 cm`.
2. Nhập tiêu đề biểu mẫu ở đầu trang 1:
   - Dòng 1: **`LỊCH TRÌNH LẶN KHẢO SÁT & NHẬT KÝ THIẾT BỊ TẦNG MẶT TRỜI (0–200M)`** (Phông `Segoe UI` hoặc `Times New Roman`, cỡ `16 pt`, **In đậm**, màu `#082F49`, căn giữa, `Spacing After = 6 pt`).
   - Dòng 2: *`Đơn vị thực hiện: Đoàn Thám hiểm Hải dương học CSE122 • Trạm TinHocPortal`* (cỡ `11 pt`, *In nghiêng*, căn giữa, `Spacing After = 12 pt`).
3. Dán 12 dòng dữ liệu thô ở trên vào bên dưới → bôi đen toàn bộ 12 dòng này → vào thẻ **Insert** → **Table** → **Convert Text to Table...**:
   - Kiểm tra *Number of columns* tự nhận là **`8`**.
   - Tại mục *Separate text at*, chọn **Other:** và gõ ký tự **`|`** vào ô bên cạnh.
   - Chọn **AutoFit to window** → nhấn **OK**. Lập tức một bảng 8 cột × 12 dòng được tạo ra hoàn chỉnh! *(Mẹo: nhấn `Ctrl + H` tìm khoảng trắng thừa nếu cần, hoặc Word đã tự cắt gọn rất đẹp).*

### Bước 2: Thiết kế Tiêu đề Bảng 2 tầng bằng Merge Cells
1. Đặt con trỏ tại dòng đầu tiên của bảng (`01 | 06:00...`), vào thẻ **Table Layout** → nhấn **Insert Above** **2 lần** để thêm 2 dòng trống làm phần tiêu đề 2 tầng ở đỉnh bảng.
2. Cấu trúc gộp ô (**Merge Cells**) cho 2 dòng đầu tiên như sơ đồ mẫu dưới đây:

| Ca lặn *(Gộp dọc 2 ô A1:A2)* | Khung giờ *(Gộp dọc 2 ô B1:B2)* | Tọa độ & Độ sâu khảo sát *(Gộp ngang 2 ô C1:D1)* | *(đã gộp)* | Hệ thống Thiết bị *(Gộp ngang 2 ô E1:F1)* | *(đã gộp)* | Phụ trách chính *(Gộp dọc 2 ô G1:G2)* | Nhiệm vụ chuyên môn *(Gộp dọc 2 ô H1:H2)* |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| *(đã gộp)* | *(đã gộp)* | **Điểm trạm** *(C2)* | **Độ sâu** *(D2)* | **Tên thiết bị** *(E2)* | **Pin dự phòng** *(F2)* | *(đã gộp)* | *(đã gộp)* |

   - Cách làm: Bôi đen 2 ô dòng 1 và dòng 2 của cột 1 → chuột phải chọn **Merge Cells** → gõ **`Ca lặn`**. Làm tương tự cho cột 2 (**`Khung giờ`**), cột 7 (**`Phụ trách chính`**) và cột 8 (**`Nhiệm vụ chuyên môn`**).
   - Ở dòng 1, bôi đen cột 3 và cột 4 → **Merge Cells** → gõ **`Tọa độ & Độ sâu khảo sát`**; bên dưới (dòng 2) gõ riêng **`Điểm trạm`** (cột 3) và **`Độ sâu`** (cột 4).
   - Ở dòng 1, bôi đen cột 5 và cột 6 → **Merge Cells** → gõ **`Hệ thống Thiết bị`**; bên dưới (dòng 2) gõ riêng **`Tên thiết bị`** (cột 5) và **`Pin dự phòng`** (cột 6).

> [!TIP]
> Sau khi gõ xong tiêu đề, hãy chọn cả bảng → vào `Table Layout` → bấm **`AutoFit Contents`** trước để các cột hẹp (`Ca lặn`, `Độ sâu`, `Pin dự phòng`) co gọn lại, rồi bấm ngay **`AutoFit Window`** để phần không gian dư được phân bổ rộng rãi cho cột `Nhiệm vụ chuyên môn`!

### Bước 3: Căn chỉnh 9 hướng, Cell Margins và Tô màu Đại dương
1. Chọn toàn bộ bảng → vào thẻ **Table Layout** → nhấn **Cell Margins**: đặt `Top = 0.2 cm`, `Bottom = 0.2 cm`, `Left = 0.2 cm`, `Right = 0.2 cm` → **OK** (tạo độ thoáng rộng rãi giúp bảng trải sang trang 2 đẹp mắt để kiểm thử lặp tiêu đề).
2. Thiết lập **Căn lề 9 hướng (`Alignment`)**:
   - **2 dòng Tiêu đề đầu bảng:** Chọn **Align Center** (giữa ngang + giữa dọc), chữ **In đậm**, cỡ `11 pt` (nếu dùng `Segoe UI`) hoặc `12 pt` (`Times New Roman`).
   - Các cột **`Ca lặn`**, **`Khung giờ`**, **`Độ sâu`**, **`Pin dự phòng`**: Chọn **Align Center**.
   - Các cột **`Điểm trạm`**, **`Tên thiết bị`**, **`Phụ trách chính`**, **`Nhiệm vụ chuyên môn`**: Chọn **Align Center Left** (thẳng lề trái nhưng nằm chính giữa theo chiều cao của ô!).
3. Trang trí màu sắc tại thẻ **Table Design**:
   - Bôi đen **2 dòng tiêu đề đầu bảng** → nhấn **Shading** → **More Colors...** → thẻ **Custom**, nhập mã Hex **`#082F49`** (Xanh biển thẳm) → đổi màu chữ sang **Trắng (`White`)**. Riêng 2 ô nhóm cha (`Tọa độ & Độ sâu khảo sát` và `Hệ thống Thiết bị`) có thể tô màu nhấn **`#0EA5E9`** (Sky Ocean Blue) chữ trắng đậm để phân biệt tầng rõ rệt!
   - Tô nền xen kẽ màu xanh băng cực nhạt (`#F0F9FF`) cho các dòng ca lặn chẵn (`02, 04, 06, 08, 10, 12`).
   - Vào **Borders** → **Borders and Shading...**: chọn đường viền mảnh `0.5 pt` màu xám xanh `#94A3B8` cho toàn bộ lưới bảng, và đường viền đậm `1.5 pt` màu `#082F49` cho cạnh trên cùng và cạnh dưới cùng của bảng.

### Bước 4: Cấu hình Lặp tiêu đề 2 tầng sang trang 2 & Khung xác nhận cuối biểu
1. Quan sát khi bảng kéo dài sang **Trang 2**: bôi đen trọn vẹn **cả 2 dòng tiêu đề đầu tiên** ở đầu bảng (dòng 1 và dòng 2) → vào thẻ **Table Layout** → nhóm **Data** → bật sáng nút **`Repeat Header Rows`**. Cuộn xuống đầu Trang 2 kiểm tra: cả 2 tầng tiêu đề màu xanh đã tự động xuất hiện!
2. Bôi đen toàn bộ 12 dòng dữ liệu → chuột phải chọn **Table Properties...** → thẻ **Row** → **bỏ dấu tích** tại ô *`Allow row to break across pages`* → nhấn **OK**.
3. Cuối bảng ở Trang 2, chèn thêm 1 dòng tổng kết bên dưới ca `12`: gộp 7 cột đầu tiên ghi **`TỔNG SỐ CA KHẢO SÁT TRONG ĐỢT 1:`** (căn phải `Align Center Right`, in đậm), ô cột 8 ghi **`12 ca lặn (Hoàn thành 100% dải độ sâu 15m – 200m)`** (in đậm, nền vàng nhạt `#FEF3C7`).
4. Dưới bảng cách `12 pt`, tạo một bảng `3 cột × 1 dòng` ẩn viền (`No Border`) cho 3 chữ ký ngang nhau: **ĐỘI TRƯỞNG KỸ THUẬT** — **GIÁM SÁT AN TOÀN LẶN** — **CHỈ HUY TRẠM HẢI DƯƠNG**.

> [!IMPORTANT]
> Vì tiêu đề bảng của chúng ta gồm **2 dòng** (có gộp ô cha – con), nếu ở Bước 4 bạn chỉ đặt chuột ở dòng 1 mà bấm `Repeat Header Rows`, sang trang 2 sẽ bị thiếu mất dòng tiêu đề con (`Điểm trạm`, `Độ sâu`...)! Bắt buộc phải **quét chọn cả dòng 1 lẫn dòng 2** trước khi bật `Repeat Header Rows`.

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

- **Tên file nộp:** `CSE122_C1_TH-W02_MSSV_HoTen.docx`

| STT | Hạng mục đánh giá nghiệm thu | Yêu cầu kỹ thuật kiểm tra | Điểm tối đa |
| :---: | :--- | :--- | :---: |
| **1** | Dựng bảng & Gộp ô đa tầng | Khổ A4 ngang (`Landscape`), đầy đủ 12 ca lặn + 1 dòng tổng kết, gộp ô đúng cấu trúc tiêu đề 2 tầng | **25 điểm** |
| **2** | Căn chỉnh 9 hướng & `Cell Margins` | Đặt đệm ô `0.2 cm`, dùng đúng `Align Center` và `Align Center Left` (không dùng phím `Enter` để đẩy chữ xuống giữa ô) | **25 điểm** |
| **3** | Thẩm mỹ màu sắc & Đường viền | Áp dụng bảng màu đại dương `#082F49` / `#0EA5E9` độ tương phản tốt, đường viền tinh tế, khung chữ ký 3 cột `No Border` | **25 điểm** |
| **4** | Kỹ thuật bảng nhiều trang | Bật thành công `Repeat Header Rows` cho cả 2 dòng tiêu đề sang trang 2 và tắt `Allow row to break across pages` | **25 điểm** |
| **Tổng** | **Điểm hoàn thành nhiệm vụ TH-W02** | **Đạt yêu cầu qua trạm từ 80/100 điểm** | **100 điểm** |

---

## Thử thách lặn sâu hơn (Nâng cao)

1. **Xoay hướng chữ dọc (`Text Direction`) cho cột nhóm vùng biển:** Chèn thêm 1 cột ngoài cùng bên trái tên là `Phân tầng`, gộp các ca từ `15m–95m` thành 1 ô lớn ghi **`VÙNG SÁNG TRÊN`** và từ `110m–200m` thành 1 ô lớn ghi **`VÙNG SÁNG DƯỚI`**, sau đó dùng nút `Table Layout → Text Direction` xoay chữ nằm dọc từ dưới lên trên cực kỳ chuyên nghiệp!
2. **Tính toán tự động ngay trong bảng Word (`Formula`):** Đặt con trỏ ở một ô thống kê cuối cột `Độ sâu`, thử dùng `Table Layout → Data → Formula` với công thức `=MAX(ABOVE)` hoặc trung bình độ sâu để khám phá khả năng tính toán ngầm của bảng Word.
