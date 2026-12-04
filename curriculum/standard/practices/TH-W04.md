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
---

# Thực hành TH-W04: Trộn thư mời và giấy chứng nhận hàng loạt

⏱️ **Thời lượng:** 40 phút | 🛠️ **Công cụ:** Word & Excel | 🔗 **Bài học liên quan:** Bài 04

---

## Bối cảnh ứng dụng thực tế

Hội thảo thường niên **"Chuyển đổi số & Lễ Trao Chứng nhận Thành viên CLB Tin học Khoa CNTT"** sắp diễn ra vào cuối tuần này. Ban Tổ chức cần phát hành bộ **Thư mời kèm Giấy chứng nhận thành viên** cá nhân hóa cho từng sinh viên dựa trên bảng danh sách Excel gồm mã thẻ, giới tính, vai trò chuyên môn, ngày cấp, mức kinh phí hỗ trợ hoạt động và vị trí ghế ngồi. Bạn sẽ kết hợp Excel và Word Mail Merge để xuất trọn bộ hồ sơ cá nhân hóa chuẩn định dạng ngày tháng Việt Nam và phân tách hàng nghìn cho kinh phí chỉ trong một quy trình tự động.

---

## Mục tiêu thực hành

1. Thiết lập bảng dữ liệu nguồn sạch trên **Excel** (tiêu đề tại dòng 1, đúng kiểu dữ liệu Ngày và Số).
2. Thiết kế phôi **Thư mời & Giấy chứng nhận** thẩm mỹ trên **Word** và kết nối thành công với tệp Excel qua thẻ `Mailings`.
3. Vận dụng quy tắc điều kiện **`Rules → If...Then...Else`** để tự động hiển thị danh xưng *"Anh"* / *"Chị"* theo giới tính.
4. Áp dụng thành thạo công tắc định dạng trường (**Formatting Switches** với `Alt + F9`) cho Ngày cấp (`dd/MM/yyyy`), Kinh phí hỗ trợ (`#,##0`), Họ tên IN HOA (`\* Upper`) và xuất thành phẩm hàng loạt sang tệp Word/PDF.

---

## Dữ liệu & Chuẩn bị đầu vào

### Phần A: Dữ liệu tạo bảng nguồn Excel (`DanhSach_ThanhVien.xlsx`)
Mở **Microsoft Excel**, tại Sheet đầu tiên đổi tên thành **`DS_ThanhVien`**, đảm bảo dòng tiêu đề bắt đầu ngay tại ô **`A1`** và nhập bảng 10 sinh viên dưới đây:

| Ma_The | Ho_Ten | Gioi_Tinh | Don_Vi | Vai_Tro | Hang_Chung_Chi | Ngay_Cap | Kinh_Phi_Ho_Tro | Vi_Tri_Ghe |
| :--- | :--- | :---: | :--- | :--- | :---: | :---: | ---: | :---: |
| `CLB-2601` | Trần Minh Khôi | Nam | Khoa KHMT | Trưởng nhóm Kỹ thuật | Hạng A | 2026-10-18 | 3500000 | A-01 |
| `CLB-2602` | Lê Thu Hà | Nữ | Khoa Hệ thống TT | Điều phối Học thuật | Hạng A | 2026-10-18 | 2800000 | A-02 |
| `CLB-2603` | Nguyễn Quốc Bảo | Nam | Khoa Khoa học Dữ liệu | Chuyên viên Phân tích | Hạng A | 2026-10-18 | 3200000 | A-03 |
| `CLB-2604` | Phạm Gia Hân | Nữ | Khoa CNTT | Thành viên NCKH | Hạng B | 2026-10-19 | 2500000 | A-04 |
| `CLB-2605` | Vũ Hoàng Nam | Nam | CLB Tin học | Cố vấn Thuật toán | Hạng A | 2026-10-19 | 3500000 | A-05 |
| `CLB-2606` | Đặng Ngọc Ánh | Nữ | Khoa Hệ thống TT | Quản trị Cơ sở dữ liệu | Hạng B | 2026-10-19 | 3000000 | B-01 |
| `CLB-2607` | Hoàng Đức Anh | Nam | Khoa Kỹ thuật Phần mềm | Kỹ sư Ứng dụng | Hạng A | 2026-10-20 | 4000000 | B-02 |
| `CLB-2608` | Bùi Thanh Thảo | Nữ | Khoa Truyền thông Số | Phụ trách Nội dung | Hạng B | 2026-10-20 | 2200000 | B-03 |
| `CLB-2609` | Đỗ Tuấn Kiệt | Nam | Khoa Mạng & ATTT | Phụ trách Hạ tầng | Hạng A | 2026-10-20 | 3200000 | B-04 |
| `CLB-2610` | Ngô Phương Linh | Nữ | Khoa KHMT | Phân tích Dữ liệu | Hạng B | 2026-10-20 | 2800000 | B-05 |

*(Ghi chú: Đảm bảo cột `Ngay_Cap` định dạng kiểu `Date` và cột `Kinh_Phi_Ho_Tro` nhập số nguyên thuần không gõ dấu chấm tay. Nhấn `Ctrl + S` lưu thành `DanhSach_ThanhVien.xlsx` rồi **đóng cửa sổ Excel lại** trước khi sang Bước 2).*

### Phần B: Nội dung văn bản mẫu cho Phôi Word (`Phoi_ThuMoi_ChungNhan.docx`)

```text
KHOA CÔNG NGHỆ THÔNG TIN • HỌC PHẦN CSE122
BAN TỔ CHỨC HỘI THẢO SINH VIÊN NGHIÊN CỨU KHOA HỌC 2026

THƯ MỜI THAM DỰ HỘI THẢO & QUYẾT ĐỊNH CẤP GIẤY CHỨNG NHẬN

Trân trọng kính mời [Anh/Chị]: [Ho_Ten]
Đơn vị công tác / Học tập: [Don_Vi]

Ban Chủ nhiệm Khoa Công nghệ Thông tin trân trọng chúc mừng [Anh/Chị] đã hoàn thành xuất sắc chương trình huấn luyện học kỳ và chính thức được cấp Giấy chứng nhận thành viên nòng cốt với thông tin định danh dưới đây:

[KHUNG CHỨNG NHẬN THÀNH VIÊN - Bảng 2 cột trang trí nền xanh nhạt]
- Mã số thẻ định danh: [Ma_The]
- Họ và tên thành viên: [HO_TEN IN HOA]
- Vai trò chuyên môn: [Vai_Tro] (Xếp loại: [Hang_Chung_Chi])
- Ngày cấp hiệu lực: [Ngay_Cap định dạng dd/MM/yyyy]
- Mức kinh phí hỗ trợ nghiên cứu: [Kinh_Phi_Ho_Tro định dạng #,##0] VNĐ

Kính mời [Anh/Chị] có mặt tại Hội trường A1 (Tầng 2 – Tòa nhà CNTT) vào lúc 08h00 ngày 25/10/2026 để nhận giấy chứng nhận và tham dự Phiên toàn thể Hội thảo.
Vị trí ghế ngồi dành riêng tại hội trường: Ghế số [Vi_Tri_Ghe].

Hà Nội, ngày 20 tháng 10 năm 2026
TM. BAN TỔ CHỨC HỘI THẢO
TS. Nguyễn Hải Đăng
```

---

## Hướng dẫn thực hiện từng bước

### Bước 1: Thiết kế Phôi Thư mời & Khung Chứng nhận trên Word
1. Mở **Microsoft Word**, chọn khổ **A4 dọc**, căn lề `Top 2 cm, Bottom 2 cm, Left 2.5 cm, Right 2 cm`, tạo khung viền trang bằng `Design → Page Borders` (màu xanh học thuật `#0284C7`, độ dày `1.5 pt`).
2. Dán nội dung Phần B vào trang và trình bày gọn gàng:
   - Tiêu đề lớn **`THƯ MỜI THAM DỰ HỘI THẢO & QUYẾT ĐỊNH CẤP GIẤY CHỨNG NHẬN`** cỡ `15 pt`, **In đậm**, màu `#1E3A5F`, căn giữa.
   - Khu vực **Khung Chứng nhận**: tạo bảng `2 cột × 5 dòng` rộng `85%` trang căn giữa, tô nền xanh nhạt `#EFF6FF`, viền ngoài `#0284C7` dày `1.5 pt`. Cột trái chứa nhãn thông tin, cột phải để trống chờ chèn Merge Field ở Bước 2.

### Bước 2: Kết nối Excel và Chèn Merge Fields kết hợp Luật `If...Then...Else`
1. Vào thẻ **Mailings** → **Start Mail Merge** → chọn **Letters**.
2. Nhấn **Select Recipients** → **Use an Existing List...** → chọn tệp `DanhSach_ThanhVien.xlsx` → chọn bảng `DS_ThanhVien$` (đảm bảo tích chọn *First row of data contains column headers*) → nhấn **OK**.
3. **Tự động hóa danh xưng `Anh / Chị`:**
   - Xóa cụm giữ chỗ `[Anh/Chị]`, đặt con trỏ tại vị trí đó → trên thẻ `Mailings` nhấn **Rules** → **`If...Then...Else...`**:
     - *Field name:* `Gioi_Tinh`
     - *Comparison:* `Equal to`
     - *Compare to:* `Nam`
     - *Insert this text:* `Anh`
     - *Otherwise insert this text:* `Chị` → nhấn **OK** (áp dụng cho cả 3 vị trí `[Anh/Chị]` trong thư).
4. **Chèn các trường dữ liệu động (`Insert Merge Field`):**
   - Lần lượt thay các vị trí giữ chỗ bằng: `«Ho_Ten»` (in đậm, cỡ `14 pt`, màu `#1E3A5F`), `«Don_Vi»`, `«Ma_The»`, `«Vai_Tro»`, `«Hang_Chung_Chi»`, `«Ngay_Cap»`, `«Kinh_Phi_Ho_Tro»` và `«Vi_Tri_Ghe»`.

> [!TIP]
> Nhấn bật **`Preview Results`** trên thẻ `Mailings` để xem ngay dữ liệu thật của bản ghi 1 (`Trần Minh Khôi` → tự động hiện `Anh`) và bấm mũi tên sang bản ghi 2 (`Lê Thu Hà` → tự động chuyển sang `Chị`).

### Bước 3: Chuẩn hóa Ngày tháng, Tiền tệ và Chữ IN HOA bằng `Alt + F9`
1. Nhấn tổ hợp phím **`Alt + F9`** (hoặc `Alt + Fn + F9`) để mở mã trường `{ MERGEFIELD ... }`.
2. Thêm công tắc định dạng (**Formatting Switches**) cho 3 trường trong Khung Chứng nhận:
   - Họ tên IN HOA toàn bộ:
     ```text
     { MERGEFIELD Ho_Ten \* Upper }
     ```
   - Ngày cấp chuẩn Việt Nam (`MM` viết hoa cho tháng):
     ```text
     { MERGEFIELD Ngay_Cap \@ "dd/MM/yyyy" }
     ```
   - Mức kinh phí có dấu phân cách hàng nghìn:
     ```text
     { MERGEFIELD Kinh_Phi_Ho_Tro \# "#,##0" }
     ```
3. Nhấn lại **`Alt + F9`** để đóng mã trường → nhấn `Ctrl + A` rồi **`F9`** (hoặc tắt/bật lại *Preview Results*) để cập nhật hiển thị.
4. Lưu tệp phôi gốc thành `CSE122_C1_TH-W04_MSSV_HoTen_PhoiGoc.docx`.

### Bước 4: Xuất hàng loạt Bộ 10 Thư mời hoàn chỉnh
1. Duyệt qua toàn bộ 10 bản ghi bằng `Preview Results` đảm bảo mỗi thư nằm gọn trên đúng **1 trang A4** và không có lỗi dính chữ.
2. Vào thẻ **Mailings** → **Finish & Merge** → **`Edit Individual Documents...`** → chọn **`All`** → **OK** để sinh tệp Word mới gồm 10 trang độc lập.
3. Lưu tệp kết quả thành `CSE122_C1_TH-W04_MSSV_HoTen_KetQua.docx` và xuất thêm bản in `.pdf`.

> [!WARNING]
> Luôn kiểm tra khoảng trắng trước và sau các trường trộn (ví dụ giữa `Anh` và `«Ho_Ten»` phải có đúng 1 dấu cách). Nếu phát hiện lỗi, sửa 1 lần duy nhất ở tệp `_PhoiGoc.docx` rồi chạy lại `Finish & Merge` thay vì sửa thủ công từng trang.

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

Nén chung 3 tệp (`DanhSach_ThanhVien.xlsx`, `..._PhoiGoc.docx`, `..._KetQua.docx`) vào một tệp `.zip`:
- **Tên tệp nộp:** `CSE122_C1_TH-W04_MSSV_HoTen.zip`

| STT | Hạng mục đánh giá nghiệm thu | Yêu cầu kỹ thuật kiểm tra | Điểm tối đa |
| :---: | :--- | :--- | :---: |
| **1** | Chuẩn hóa bảng nguồn Excel | Tên cột nằm đúng ở dòng 1, không gộp ô, đủ 10 bản ghi đúng kiểu Ngày và Số | **2.0 điểm** |
| **2** | Thiết kế Phôi & Chèn Merge Field | Bố cục thẩm mỹ gói gọn trong 1 trang/người, Khung Chứng nhận rõ ràng, chèn đủ trường | **2.5 điểm** |
| **3** | Quy tắc `If...Then...Else` & `Switches` | Tự động đổi `Anh`/`Chị` chính xác; dùng đúng `\* Upper`, `\@ "dd/MM/yyyy"`, `\# "#,##0"` | **3.5 điểm** |
| **4** | Xuất bản tệp Kết quả hàng loạt | Tệp `_KetQua.docx` đủ 10 trang độc lập sạch lỗi khoảng trắng, đồng bộ hoàn hảo | **2.0 điểm** |
| **Tổng** | **Điểm hoàn thành TH-W04** | **Đạt yêu cầu từ 8.0/10 điểm** | **10.0 điểm** |

---

## Thử thách nâng cao

1. **Lọc theo nhóm đối tượng (`Edit Recipient List → Filter`):** Tạo thêm một bản xuất chỉ gửi riêng cho những sinh viên có `Hang_Chung_Chi = Hạng A` mà không xóa dòng nào trong tệp Excel gốc.
2. **Định dạng ngày trang trọng:** Thử sửa công tắc ngày thành `{ MERGEFIELD Ngay_Cap \@ "'Ngày' dd 'tháng' MM 'năm' yyyy" }` và kiểm tra kết quả sau khi nhấn `F9`.
