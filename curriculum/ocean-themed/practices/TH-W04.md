---
id: TH-W04
chapterId: ch1
lessonId: ch1-04
title: "Trộn thư mời và giấy chứng nhận hàng loạt"
software: "Word & Excel"
status: published
estimatedMinutes: 40
difficulty: "Trung bình"
relatedLessons: ["ch1-04"]
type: practice
oceanLayer: "TẦNG 1 • MẶT TRỜI"
depth: "105m"
---

# Thực hành TH-W04: Trộn thư mời và giấy chứng nhận hàng loạt

⏱️ **Thời lượng:** 40 phút | 🌊 **Độ sâu nhiệm vụ:** 105m | 🛠️ **Công cụ:** Word & Excel | 🔗 **Bài học liên quan:** Bài 04

---

## Bối cảnh nhiệm vụ đại dương

Hội thảo thường niên **"Đại Dương Số & Lễ Trao Thẻ Thợ Lặn Khảo Sát Tầng Mặt Trời"** sắp diễn ra vào cuối tuần này tại Trạm Hải dương học TinHocPortal. Ban Tổ chức cần phát hành ngay lập tức bộ **Thư mời kèm Chứng nhận Cấp Thẻ Thợ Lặn** cá nhân hóa cho từng thành viên dựa trên bảng danh sách Excel gồm mã thẻ, giới tính, cấp độ lặn tối đa, ngày cấp thẻ và mức tài trợ thiết bị. Ở độ sâu nhiệm vụ **105m**, bạn sẽ kết hợp Excel và Word Mail Merge để xuất trọn bộ hồ sơ cá nhân hóa chuẩn định dạng ngày tháng Việt Nam và phân tách hàng nghìn cho kinh phí chỉ trong một quy trình tự động!

---

## Mục tiêu thực hành

1. Thiết lập bảng dữ liệu nguồn sạch trên **Excel** (tiêu đề tại dòng 1, đúng kiểu dữ liệu Ngày và Số).
2. Thiết kế phôi **Thư mời & Giấy chứng nhận Thẻ Thợ Lặn** thẩm mỹ trên **Word** và kết nối thành công với file Excel qua thẻ `Mailings`.
3. Vận dụng quy tắc điều kiện **`Rules → If...Then...Else`** để tự động hiển thị danh xưng *"Anh"* / *"Chị"* theo giới tính.
4. Áp dụng thành thạo công tắc định dạng trường (**Formatting Switches** với `Alt + F9`) cho Ngày cấp (`dd/MM/yyyy`), Kinh phí tài trợ (`#,##0`) và xuất thành phẩm hàng loạt sang file Word/PDF.

---

## Dữ liệu & Chuẩn bị đầu vào

### Phần A: Dữ liệu tạo bảng nguồn Excel (`DanhSach_ThoLan.xlsx`)
Mở **Microsoft Excel**, tại Sheet đầu tiên đổi tên thành **`DS_ThoLan`**, đảm bảo dòng tiêu đề bắt đầu ngay tại ô **`A1`** và nhập (hoặc copy-paste) bảng 10 thành viên dưới đây:

| Ma_The | Ho_Ten | Gioi_Tinh | Don_Vi | Cap_Do_Lan | Do_Sau_Toi_Da | Ngay_Cap | Kinh_Phi_Ho_Tro | Vi_Tri_Ghe |
| :--- | :--- | :---: | :--- | :--- | :---: | :---: | ---: | :---: |
| `SUN-2601` | Trần Minh Khôi | Nam | Khoa KHMT | Advanced Explorer | 200m | 2026-10-18 | 3500000 | A-01 |
| `SUN-2602` | Lê Thu Hà | Nữ | Viện Hải Dương | Reef Specialist | 120m | 2026-10-18 | 2800000 | A-02 |
| `SUN-2603` | Nguyễn Quốc Bảo | Nam | Khoa Kỹ Thuật Dữ Liệu | Sensor Operator | 150m | 2026-10-18 | 3200000 | A-03 |
| `SUN-2604` | Phạm Gia Hân | Nữ | Khoa Môi Trường Biển | Bio Researcher | 90m | 2026-10-19 | 2500000 | A-04 |
| `SUN-2605` | Vũ Hoàng Nam | Nam | CLB Lặn Khoa Học | Advanced Explorer | 200m | 2026-10-19 | 3500000 | A-05 |
| `SUN-2606` | Đặng Ngọc Ánh | Nữ | Khoa Hệ Thống Thông Tin | Sonar Mapper | 140m | 2026-10-19 | 3000000 | B-01 |
| `SUN-2607` | Hoàng Đức Anh | Nam | Tổ Robot Ngầm ROV | ROV Pilot | 200m | 2026-10-20 | 4000000 | B-02 |
| `SUN-2608` | Bùi Thanh Thảo | Nữ | Khoa Truyền Thông Số | Ocean Media | 60m | 2026-10-20 | 2200000 | B-03 |
| `SUN-2609` | Đỗ Tuấn Kiệt | Nam | Khoa Điện Tử Viễn Thông | Sensor Operator | 150m | 2026-10-20 | 3200000 | B-04 |
| `SUN-2610` | Ngô Phương Linh | Nữ | Khoa KHMT | Data Analyst | 110m | 2026-10-20 | 2800000 | B-05 |

*(Ghi chú: Đảm bảo cột `Ngay_Cap` được định dạng kiểu `Date` và cột `Kinh_Phi_Ho_Tro` nhập số nguyên thuần không gõ dấu chấm tay. Nhấn `Ctrl + S` lưu thành `DanhSach_ThoLan.xlsx` trong thư mục bài làm và **đóng cửa sổ Excel lại** trước khi sang Bước 2).*

### Phần B: Nội dung văn bản mẫu cho Phôi Word (`Phoi_ThuMoi_TheLan.docx`)

```text
TRẠM HẢI DƯƠNG HỌC TINHOCPORTAL • CHƯƠNG TRÌNH CSE122
BAN TỔ CHỨC HỘI THẢO ĐẠI DƯƠNG SỐ 2026

THƯ MỜI THAM DỰ HỘI THẢO & QUYẾT ĐỊNH CẤP THẺ THỢ LẶN KHẢO SÁT

Trân trọng kính mời [Anh/Chị]: [Ho_Ten]
Đơn vị công tác / Học tập: [Don_Vi]

Ban Điều phối Chiến dịch Tầng Mặt Trời trân trọng chúc mừng [Anh/Chị] đã vượt qua kỳ huấn luyện sát hạch kỹ thuật và chính thức được cấp Thẻ Thợ Lặn Khoa Học với thông tin định danh dưới đây:

[KHUNG THẺ THỢ LẶN ĐẠI DƯƠNG SỐ - Bảng 2 cột trang trí nền xanh nhạt]
- Mã số thẻ định danh: [Ma_The]
- Họ và tên thành viên: [HO_TEN IN HOA]
- Hạng chứng chỉ chuyên môn: [Cap_Do_Lan] (Giới hạn độ sâu cho phép: [Do_Sau_Toi_Da])
- Ngày cấp hiệu lực: [Ngay_Cap định dạng dd/MM/yyyy]
- Mức kinh phí trang bị hỗ trợ: [Kinh_Phi_Ho_Tro định dạng #,##0] VNĐ

Kính mời [Anh/Chị] có mặt tại Hội trường Biển Đông (Tầng 2 – Trạm TinHocPortal) vào lúc 08h00 ngày 25/10/2026 để nhận thẻ cứng và tham dự Phiên toàn thể Hội thảo Đại dương số.
Vị trí ghế ngồi dành riêng tại hội trường: Ghế số [Vi_Tri_Ghe].

Khánh Hòa, ngày 20 tháng 10 năm 2026
TM. BAN TỔ CHỨC HỘI THẢO
TS. Nguyễn Hải Đăng
```

---

## Hướng dẫn thực hiện từng bước

### Bước 1: Thiết kế Phôi Thư mời & Khung Thẻ Thợ Lặn trên Word
1. Mở **Microsoft Word**, chọn khổ **A4 dọc**, căn lề `Top 2 cm, Bottom 2 cm, Left 2.5 cm, Right 2 cm`, tạo khung viền trang thanh lịch bằng `Design → Page Borders` (màu xanh đại dương `#0EA5E9`, độ dày `1.5 pt`).
2. Dán nội dung Phần B vào trang và trình bày đẹp mắt:
   - Tiêu đề lớn **`THƯ MỜI THAM DỰ HỘI THẢO & QUYẾT ĐỊNH CẤP THẺ THỢ LẶN KHẢO SÁT`** cỡ `15 pt`, **In đậm**, màu `#082F49`, căn giữa.
   - Khu vực **Khung Thẻ Thợ Lặn**: tạo một bảng `2 cột × 5 dòng` có độ rộng gọn khoảng `85%` trang căn giữa, tô nền xanh băng nhạt `#F0F9FF`, đường viền ngoài `#0284C7` dày `1.5 pt` để nhìn giống một tấm thẻ chứng nhận nổi bật ngay giữa lá thư! Cột trái chứa tiêu đề mục (như *Mã số thẻ định danh:*), cột phải để trống chờ chèn Merge Field ở Bước 2.

### Bước 2: Kết nối Excel và Chèn Merge Fields kết hợp Luật `If...Then...Else`
1. Vào thẻ **Mailings** → **Start Mail Merge** → chọn **Letters**.
2. Nhấn **Select Recipients** → **Use an Existing List...** → chọn file `DanhSach_ThoLan.xlsx` → chọn bảng `DS_ThoLan$` (kiểm tra ô *First row of data contains column headers* đã tích chọn) → nhấn **OK**.
3. **Tự động hóa danh xưng `Anh / Chị`:**
   - Xóa cụm giữ chỗ `[Anh/Chị]`, đặt con trỏ tại vị trí đó → trên thẻ `Mailings` nhấn **Rules** → chọn **`If...Then...Else...`**:
     - *Field name:* chọn `Gioi_Tinh`
     - *Comparison:* chọn `Equal to`
     - *Compare to:* gõ chính xác **`Nam`**
     - *Insert this text:* gõ **`Anh`**
     - *Otherwise insert this text:* gõ **`Chị`** → nhấn **OK**. (Nhớ gõ 1 dấu cách phía sau trước khi chèn Họ tên, và áp dụng tương tự cho 2 vị trí `[Anh/Chị]` còn lại trong bài!).
4. **Chèn các trường dữ liệu động (`Insert Merge Field`):**
   - Lần lượt thay thế các vị trí giữ chỗ bằng trường tương ứng từ menu **Insert Merge Field**: `«Ho_Ten»` (in đậm, cỡ `14 pt`, màu `#082F49`), `«Don_Vi»`, `«Ma_The»`, `«Cap_Do_Lan»`, `«Do_Sau_Toi_Da»`, `«Ngay_Cap»`, `«Kinh_Phi_Ho_Tro»`, và `«Vi_Tri_Ghe»` (in đậm màu cam/đỏ nổi bật).

> [!TIP]
> Nhấn bật nút kính lúp **`Preview Results`** trên thẻ `Mailings` để xem ngay dữ liệu thật của thành viên số 1 (`Trần Minh Khôi` → tự động hiện chữ `Anh`) và bấm mũi tên sang bản ghi số 2 (`Lê Thu Hà` → tự động nhảy sang chữ `Chị`)!

### Bước 3: Chuẩn hóa Ngày tháng, Tiền tệ và Chữ IN HOA bằng `Alt + F9`
Khi đang bật *Preview Results*, có thể bạn sẽ thấy ngày cấp bị ngược kiểu Mỹ (`10/18/2026`) và kinh phí hiện liền tù tì `3500000` rất khó đọc. Hãy xử lý bằng công tắc mã trường:

1. Nhấn tổ hợp phím **`Alt + F9`** (hoặc `Alt + Fn + F9` trên laptop) để mở toàn bộ mã trường `{ MERGEFIELD ... }` trên trang.
2. Chỉnh sửa chính xác 3 trường sau trong Khung Thẻ Thợ Lặn:
   - **Trường Họ tên trên Thẻ** (tự động chuyển sang IN HOA toàn bộ):
     ```text
     { MERGEFIELD Ho_Ten \* Upper }
     ```
   - **Trường Ngày cấp hiệu lực** (hiển thị chuẩn `18/10/2026` — chú ý `MM` viết hoa!):
     ```text
     { MERGEFIELD Ngay_Cap \@ "dd/MM/yyyy" }
     ```
   - **Trường Mức kinh phí hỗ trợ** (hiển thị có dấu phân cách hàng nghìn `3,500,000` VNĐ):
     ```text
     { MERGEFIELD Kinh_Phi_Ho_Tro \# "#,##0" }
     ```
3. Nhấn lại **`Alt + F9`** để đóng mã trường → nhấn `Ctrl + A` rồi nhấn **`F9`** (hoặc tắt/bật lại nút *Preview Results*) để cập nhật kết quả hiển thị mới tinh tươm!
4. Nhấn `Ctrl + S` lưu file phôi gốc này với tên: `CSE122_C1_TH-W04_MSSV_HoTen_PhoiGoc.docx`.

### Bước 4: Xuất hàng loạt Bộ 10 Thư mời hoàn chỉnh
1. Kiểm tra lại qua các bản ghi từ `1` đến `10` trên thanh `Preview Results` đảm bảo mỗi người gói gọn đẹp đẽ trên đúng **1 trang A4** (không bị tràn 1–2 dòng thừa sang trang sau).
2. Trên thẻ **Mailings** → góc ngoài cùng bên phải nhấn **Finish & Merge** → chọn **`Edit Individual Documents...`** → chọn **`All`** → nhấn **OK**.
3. Một cửa sổ Word mới (`Letters1`) lập tức mở ra với đầy đủ **10 trang** tương ứng 10 thành viên Đoàn Thám hiểm!
4. Lưu file kết quả này thành `CSE122_C1_TH-W04_MSSV_HoTen_KetQua.docx` và xuất thêm bản in `.pdf`.

> [!WARNING]
> Đừng quên kiểm tra khoảng trắng trước và sau các trường trộn (ví dụ giữa chữ `Anh` và `«Ho_Ten»` phải có đúng 1 dấu cách, nếu không kết quả sẽ bị dính chữ thành `AnhTrần Minh Khôi`!). Nếu phát hiện lỗi dính chữ, hãy quay lại sửa đúng 1 lần duy nhất ở file `_PhoiGoc.docx` rồi bấm `Finish & Merge` lại — tuyệt đối không sửa tay 10 lần trên file kết quả!

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

Nén chung 3 file (`DanhSach_ThoLan.xlsx`, `..._PhoiGoc.docx`, `..._KetQua.docx`) vào một tệp `.zip` duy nhất để nộp lên LMS:
- **Tên file nộp:** `CSE122_C1_TH-W04_MSSV_HoTen.zip`

| STT | Hạng mục đánh giá nghiệm thu | Yêu cầu kỹ thuật kiểm tra | Điểm tối đa |
| :---: | :--- | :--- | :---: |
| **1** | Chuẩn hóa bảng nguồn Excel | Tên cột nằm đúng ở dòng 1, không gộp ô, đủ 10 bản ghi đúng kiểu dữ liệu Ngày và Số | **20 điểm** |
| **2** | Thiết kế Phôi & Chèn Merge Field | Bố cục thẩm mỹ gói gọn trong 1 trang/người, Khung Thẻ Thợ Lặn nổi bật, chèn đầy đủ các trường thông tin | **25 điểm** |
| **3** | Quy tắc `If...Then...Else` & `Switches` | Tự động đổi `Anh`/`Chị` chính xác; dùng đúng mã `\* Upper`, `\@ "dd/MM/yyyy"` và `\# "#,##0"` | **35 điểm** |
| **4** | Xuất bản file Kết quả hàng loạt | File `_KetQua.docx` xuất đủ 10 trang độc lập sạch lỗi khoảng trắng, đồng bộ hoàn hảo | **20 điểm** |
| **Tổng** | **Điểm hoàn thành nhiệm vụ TH-W04** | **Đạt yêu cầu qua trạm từ 80/100 điểm** | **100 điểm** |

---

## Thử thách lặn sâu hơn (Nâng cao)

1. **Lọc danh sách cấp Chứng chỉ Lặn sâu (`Edit Recipient List → Filter`):** Giả sử Ban Tổ chức muốn xuất riêng một tệp PDF chỉ gồm những thành viên có `Do_Sau_Toi_Da` từ `150m` trở lên để triệu tập họp an toàn áp suất cao. Hãy sử dụng tính năng `Filter` trong `Edit Recipient List` để chỉ xuất đúng 5 thành viên đạt tiêu chí này!
2. **Trộn Tem nhãn thẻ đeo ngực (`Labels` / `Next Record`):** Thử tạo một bố cục trang gồm **4 thẻ đeo ngực trên cùng 1 tờ giấy A4** (bảng `2 cột × 2 dòng`) và tìm hiểu quy tắc `Rules → Next Record` (`«Next Record»` đặt ở đầu ô thứ 2, 3, 4) để in 10 thẻ tên chỉ tốn 3 tờ giấy!
