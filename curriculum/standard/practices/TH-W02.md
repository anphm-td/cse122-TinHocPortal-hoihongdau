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
---

# Thực hành TH-W02: Thiết kế biểu mẫu và lịch trình bằng bảng biểu

**Thời lượng:** 35 phút | **Công cụ:** Word | **Bài học liên quan:** Bài 02 – Làm việc với bảng biểu

---

## Bối cảnh ứng dụng thực tế

Khoa Công nghệ Thông tin đã chốt kế hoạch giảng dạy thực hành học kỳ này và cần công bố lịch sử dụng các phòng máy. Trưởng Phòng thực hành giao cho bạn thiết kế **Bảng Lịch trực & Quản lý thiết bị phòng máy thực hành Khoa CNTT** trên khổ giấy ngang để niêm yết tại cửa các phòng máy và phát cho các cán bộ phụ trách. Bảng này có phần tiêu đề gộp ô 2 tầng, màu sắc nhận diện học thuật rõ nét, căn lề 9 hướng chuẩn mực và kéo dài sang trang thứ 2 nên bắt buộc phải tự động lặp lại dòng tiêu đề đầu bảng.

---

## Mục tiêu thực hành

1. Chuyển đổi dữ liệu phân tách thô sang bảng biểu nhanh chóng bằng **Convert Text to Table** và thiết kế tiêu đề gộp ô đa tầng (**Merge Cells**).
2. Tinh chỉnh độ rộng cột thông minh (**AutoFit**), khoảng đệm trong ô (**Cell Margins**) và căn lề chuẩn **9 hướng** trong `Table Layout`.
3. Trang trí bảng biểu chuyên nghiệp bằng bảng màu xanh học thuật (`#1E3A5F` / `#0284C7` / `#EFF6FF`) và đường viền tùy biến (**Borders and Shading**).
4. Cấu hình bảng trải dài 2 trang tự động lặp dòng tiêu đề (**Repeat Header Rows**) và chống cắt đôi dòng dữ liệu (**Allow row to break across pages**).

---

## Dữ liệu & Chuẩn bị đầu vào

Mở một file **Microsoft Word** mới và chuẩn bị sao chép khối dữ liệu lịch trực 12 ca thực hành bên dưới (các cột đang được ngăn cách bởi ký tự gạch đứng `|` để bạn thực hành chuyển đổi tự động thành bảng trong 3 giây!):

```text
01 | 07:00 – 08:30 | Phòng A101 | 40 | Máy chiếu EPSON-01 | Có | Trần Minh Khôi | Thực hành soạn thảo văn bản hành chính (Word)
02 | 08:45 – 10:15 | Phòng A101 | 40 | Máy chiếu EPSON-01 | Có | Lê Thu Hà | Thực hành bảng biểu và biểu mẫu (Word)
03 | 10:30 – 12:00 | Phòng A102 | 35 | Máy chủ Dell R740 | Có | Nguyễn Quốc Bảo | Cài đặt và cấu hình hệ điều hành ảo hóa
04 | 13:30 – 15:00 | Phòng A102 | 35 | Switch Cisco 2960 | Không | Phạm Gia Hân | Cấu hình mạng LAN cơ bản
05 | 15:15 – 16:45 | Phòng A103 | 30 | Máy chiếu EPSON-02 | Có | Vũ Hoàng Nam | Thực hành hàm điều kiện và tra cứu trong Excel
06 | 07:00 – 08:30 | Phòng A103 | 30 | Máy quét Canon DR-C230 | Có | Đặng Ngọc Ánh | Số hóa tài liệu và nhận dạng văn bản OCR
07 | 08:45 – 10:15 | Phòng B201 | 45 | Router Cisco ISR-4331 | Có | Trần Minh Khôi | Kiểm tra định tuyến và cấu hình địa chỉ IP
08 | 10:30 – 12:00 | Phòng B201 | 45 | Máy chủ Dell R740 | Có | Hoàng Đức Anh | Sao lưu dữ liệu theo quy tắc 3-2-1
09 | 13:30 – 15:00 | Phòng B202 | 40 | Màn hình tương tác 75 inch | Có | Lê Thu Hà | Thuyết trình và bảo vệ đồ án nhóm
10 | 15:15 – 16:45 | Phòng B202 | 40 | Bộ lưu điện APC-3000 | Có | Nguyễn Quốc Bảo | Kiểm định bộ lưu điện và an toàn điện phòng máy
11 | 07:00 – 08:45 | Phòng B203 | 48 | Máy chủ Dell R740 | Có | Vũ Hoàng Nam | Tổ chức thi thực hành giữa kỳ học phần CSE122
12 | 09:15 – 11:00 | Phòng B204 | 50 | Tổ hợp Đa thiết bị | Có | TS. Nguyễn Hải Đăng | Nghiệm thu cuối kỳ và kiểm kê thiết bị phòng máy
```

---

## Hướng dẫn thực hiện từng bước

### Bước 1: Thiết lập Trang A4 Ngang & Chuyển đổi Văn bản thành Bảng
1. Vào thẻ **Layout**: chọn **Size: `A4`**, **Orientation: `Landscape`** (xoay ngang khổ giấy để bảng 8 cột hiển thị rộng rãi, thoáng mắt), **Margins:** `Top 2 cm`, `Bottom 2 cm`, `Left 2.5 cm`, `Right 2 cm`.
2. Nhập tiêu đề biểu mẫu ở đầu trang 1:
   - Dòng 1: **`LỊCH TRỰC & QUẢN LÝ THIẾT BỊ PHÒNG MÁY THỰC HÀNH KHOA CNTT`** (Phông `Segoe UI` hoặc `Times New Roman`, cỡ `16 pt`, **In đậm**, màu `#1E3A5F`, căn giữa, `Spacing After = 6 pt`).
   - Dòng 2: *`Đơn vị thực hiện: Phòng Thực hành Khoa Công nghệ Thông tin • Học phần CSE122`* (cỡ `11 pt`, *In nghiêng*, căn giữa, `Spacing After = 12 pt`).
3. Dán 12 dòng dữ liệu thô ở trên vào bên dưới → bôi đen toàn bộ 12 dòng này → vào thẻ **Insert** → **Table** → **Convert Text to Table...**:
   - Kiểm tra *Number of columns* tự nhận là **`8`**.
   - Tại mục *Separate text at*, chọn **Other:** và gõ ký tự **`|`** vào ô bên cạnh.
   - Chọn **AutoFit to window** → nhấn **OK**. Lập tức một bảng 8 cột × 12 dòng được tạo ra hoàn chỉnh! *(Mẹo: nhấn `Ctrl + H` tìm khoảng trắng thừa nếu cần, hoặc Word đã tự cắt gọn rất đẹp).*

### Bước 2: Thiết kế Tiêu đề Bảng 2 tầng bằng Merge Cells
1. Đặt con trỏ tại dòng đầu tiên của bảng (`01 | 07:00...`), vào thẻ **Table Layout** → nhấn **Insert Above** **2 lần** để thêm 2 dòng trống làm phần tiêu đề 2 tầng ở đỉnh bảng.
2. Cấu trúc gộp ô (**Merge Cells**) cho 2 dòng đầu tiên như sơ đồ mẫu dưới đây:

| Ca *(Gộp dọc 2 ô A1:A2)* | Khung giờ *(Gộp dọc 2 ô B1:B2)* | Địa điểm & Sĩ số *(Gộp ngang 2 ô C1:D1)* | *(đã gộp)* | Hệ thống Thiết bị *(Gộp ngang 2 ô E1:F1)* | *(đã gộp)* | Phụ trách chính *(Gộp dọc 2 ô G1:G2)* | Nội dung thực hành *(Gộp dọc 2 ô H1:H2)* |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| *(đã gộp)* | *(đã gộp)* | **Phòng máy** *(C2)* | **Sĩ số** *(D2)* | **Tên thiết bị** *(E2)* | **Còn bảo hành** *(F2)* | *(đã gộp)* | *(đã gộp)* |

   - Cách làm: Bôi đen 2 ô dòng 1 và dòng 2 của cột 1 → chuột phải chọn **Merge Cells** → gõ **`Ca`**. Làm tương tự cho cột 2 (**`Khung giờ`**), cột 7 (**`Phụ trách chính`**) và cột 8 (**`Nội dung thực hành`**).
   - Ở dòng 1, bôi đen cột 3 và cột 4 → **Merge Cells** → gõ **`Địa điểm & Sĩ số`**; bên dưới (dòng 2) gõ riêng **`Phòng máy`** (cột 3) và **`Sĩ số`** (cột 4).
   - Ở dòng 1, bôi đen cột 5 và cột 6 → **Merge Cells** → gõ **`Hệ thống Thiết bị`**; bên dưới (dòng 2) gõ riêng **`Tên thiết bị`** (cột 5) và **`Còn bảo hành`** (cột 6).

> [!TIP]
> Sau khi gõ xong tiêu đề, hãy chọn cả bảng → vào `Table Layout` → bấm **`AutoFit Contents`** trước để các cột hẹp (`Ca`, `Sĩ số`, `Còn bảo hành`) co gọn lại, rồi bấm ngay **`AutoFit Window`** để phần không gian dư được phân bổ rộng rãi cho cột `Nội dung thực hành`!

### Bước 3: Căn chỉnh 9 hướng, Cell Margins và Tô màu học thuật
1. Chọn toàn bộ bảng → vào thẻ **Table Layout** → nhấn **Cell Margins**: đặt `Top = 0.2 cm`, `Bottom = 0.2 cm`, `Left = 0.2 cm`, `Right = 0.2 cm` → **OK** (tạo độ thoáng rộng rãi giúp bảng trải sang trang 2 đẹp mắt để kiểm thử lặp tiêu đề).
2. Thiết lập **Căn lề 9 hướng (`Alignment`)**:
   - **2 dòng Tiêu đề đầu bảng:** Chọn **Align Center** (giữa ngang + giữa dọc), chữ **In đậm**, cỡ `11 pt` (nếu dùng `Segoe UI`) hoặc `12 pt` (`Times New Roman`).
   - Các cột **`Ca`**, **`Khung giờ`**, **`Sĩ số`**, **`Còn bảo hành`**: Chọn **Align Center**.
   - Các cột **`Phòng máy`**, **`Tên thiết bị`**, **`Phụ trách chính`**, **`Nội dung thực hành`**: Chọn **Align Center Left** (thẳng lề trái nhưng nằm chính giữa theo chiều cao của ô!).
3. Trang trí màu sắc tại thẻ **Table Design**:
   - Bôi đen **2 dòng tiêu đề đầu bảng** → nhấn **Shading** → **More Colors...** → thẻ **Custom**, nhập mã Hex **`#1E3A5F`** (Xanh navy học thuật) → đổi màu chữ sang **Trắng (`White`)**. Riêng 2 ô nhóm cha (`Địa điểm & Sĩ số` và `Hệ thống Thiết bị`) có thể tô màu nhấn **`#0284C7`** (Xanh dương sáng) chữ trắng đậm để phân biệt tầng rõ rệt!
   - Tô nền xen kẽ màu xanh nhạt (`#EFF6FF`) cho các dòng ca chẵn (`02, 04, 06, 08, 10, 12`).
   - Vào **Borders** → **Borders and Shading...**: chọn đường viền mảnh `0.5 pt` màu xám xanh `#94A3B8` cho toàn bộ lưới bảng, và đường viền đậm `1.5 pt` màu `#1E3A5F` cho cạnh trên cùng và cạnh dưới cùng của bảng.

### Bước 4: Cấu hình Lặp tiêu đề 2 tầng sang trang 2 & Khung xác nhận cuối biểu
1. Quan sát khi bảng kéo dài sang **Trang 2**: bôi đen trọn vẹn **cả 2 dòng tiêu đề đầu tiên** ở đầu bảng (dòng 1 và dòng 2) → vào thẻ **Table Layout** → nhóm **Data** → bật sáng nút **`Repeat Header Rows`**. Cuộn xuống đầu Trang 2 kiểm tra: cả 2 tầng tiêu đề màu xanh đã tự động xuất hiện!
2. Bôi đen toàn bộ 12 dòng dữ liệu → chuột phải chọn **Table Properties...** → thẻ **Row** → **bỏ dấu tích** tại ô *`Allow row to break across pages`* → nhấn **OK**.
3. Cuối bảng ở Trang 2, chèn thêm 1 dòng tổng kết bên dưới ca `12`: gộp 7 cột đầu tiên ghi **`TỔNG SỐ CA THỰC HÀNH TRONG TUẦN ĐẦU:`** (căn phải `Align Center Right`, in đậm), ô cột 8 ghi **`12 ca thực hành (Phủ 100% các phòng máy từ A101 đến B204)`** (in đậm, nền vàng nhạt `#FEF3C7`).
4. Dưới bảng cách `12 pt`, tạo một bảng `3 cột × 1 dòng` ẩn viền (`No Border`) cho 3 chữ ký ngang nhau: **TRƯỞNG PHÒNG THỰC HÀNH** — **CÁN BỘ QUẢN LÝ THIẾT BỊ** — **TRƯỞNG KHOA**.

> [!IMPORTANT]
> Vì tiêu đề bảng của chúng ta gồm **2 dòng** (có gộp ô cha – con), nếu ở Bước 4 bạn chỉ đặt chuột ở dòng 1 mà bấm `Repeat Header Rows`, sang trang 2 sẽ bị thiếu mất dòng tiêu đề con (`Phòng máy`, `Sĩ số`...)! Bắt buộc phải **quét chọn cả dòng 1 lẫn dòng 2** trước khi bật `Repeat Header Rows`.

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

- **Tên file nộp:** `CSE122_C1_TH-W02_MSSV_HoTen.docx`

| STT | Hạng mục đánh giá nghiệm thu | Yêu cầu kỹ thuật kiểm tra | Điểm tối đa |
| :---: | :--- | :--- | :---: |
| **1** | Dựng bảng & Gộp ô đa tầng | Khổ A4 ngang (`Landscape`), đầy đủ 12 ca thực hành + 1 dòng tổng kết, gộp ô đúng cấu trúc tiêu đề 2 tầng | **2.5 điểm** |
| **2** | Căn chỉnh 9 hướng & `Cell Margins` | Đặt đệm ô `0.2 cm`, dùng đúng `Align Center` và `Align Center Left` (không dùng phím `Enter` để đẩy chữ xuống giữa ô) | **2.5 điểm** |
| **3** | Thẩm mỹ màu sắc & Đường viền | Áp dụng bảng màu xanh học thuật `#1E3A5F` / `#0284C7` độ tương phản tốt, đường viền tinh tế, khung chữ ký 3 cột `No Border` | **2.5 điểm** |
| **4** | Kỹ thuật bảng nhiều trang | Bật thành công `Repeat Header Rows` cho cả 2 dòng tiêu đề sang trang 2 và tắt `Allow row to break across pages` | **2.5 điểm** |
| **Tổng** | **Điểm hoàn thành TH-W02** | **Đạt yêu cầu từ 8.0/10 điểm** | **10.0 điểm** |

---

## Thử thách nâng cao

1. **Xoay hướng chữ dọc (`Text Direction`) cho cột nhóm khu vực:** Chèn thêm 1 cột ngoài cùng bên trái tên là `Khu vực`, gộp các ca từ `01–06` (Phòng A101–A103) thành 1 ô lớn ghi **`KHU NHÀ A`** và các ca từ `07–12` (Phòng B201–B204) thành 1 ô lớn ghi **`KHU NHÀ B`**, sau đó dùng nút `Table Layout → Text Direction` xoay chữ nằm dọc từ dưới lên trên cực kỳ chuyên nghiệp!
2. **Tính toán tự động ngay trong bảng Word (`Formula`):** Đặt con trỏ ở một ô thống kê cuối cột `Sĩ số`, thử dùng `Table Layout → Data → Formula` với công thức `=MAX(ABOVE)` hoặc `=AVERAGE(ABOVE)` để khám phá khả năng tính toán ngầm của bảng Word.
