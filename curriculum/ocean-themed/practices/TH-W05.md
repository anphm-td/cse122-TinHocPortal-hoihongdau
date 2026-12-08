---
id: TH-W05
chapterId: ch1
lessonId: ch1-09
title: "Cộng tác rà soát hợp đồng, thiết kế biểu mẫu khóa và xuất PDF sạch"
software: "Word & PDF"
status: published
estimatedMinutes: 45
difficulty: "Trung bình – Khá"
relatedLessons: ["ch1-09"]
type: practice
oceanLayer: "TẦNG 1 • MẶT TRỜI"
depth: "150m"
---

# Thực hành TH-W05: Cộng tác rà soát hợp đồng, thiết kế biểu mẫu khóa và xuất PDF sạch

**Thời lượng:** 45 phút | **Độ sâu nhiệm vụ:** 150m | **Công cụ:** Microsoft Word & PDF | **Bài học liên quan:** Bài 09

---

## Bối cảnh nhiệm vụ đại dương

Tại trạm kiểm định ở độ sâu **150m** thuộc **Tầng Mặt Trời**, bạn là điều phối viên hồ sơ của **Trung tâm Khảo sát Hải dương TinHocPortal**. Tuần này bạn phải hoàn tất hai hồ sơ nghiệp vụ trước chuyến xuất bến:
1. **Hồ sơ A (Cộng tác & Truy vết nhật ký hợp đồng):** Nhà cung cấp thiết bị quan trắc vừa gửi trả tệp dự thảo *Thỏa thuận thuê thiết bị đo biển* nhưng **không bật Track Changes**. Bạn phải dùng công cụ **Compare** của Word để phát hiện 3 thay đổi âm thầm (thời hạn thanh toán, tỷ lệ phạt chậm bàn giao và thời gian bảo hành thiết bị), phản biện minh bạch bằng **Track Changes + Comments**, chốt bản sạch, chạy **Document Inspector** tẩy sạch siêu dữ liệu và xuất **PDF có Bookmarks**.
2. **Hồ sơ B (Biểu mẫu điện tử có khóa):** Thiết kế *Phiếu đăng ký xuất bến & cấp phát thiết bị khảo sát* bằng **Content Controls** (Plain Text, Date Picker chuẩn `dd/MM/yyyy`, Drop-Down List, Check Box) và khóa bảo vệ bằng **Restrict Editing (`Filling in forms`)** để các đội lặn điền nhanh mà không làm vỡ bố cục phiếu.

---

## Mục tiêu thực hành

1. Sử dụng thành thạo **Review → Compare**, **Track Changes (`Ctrl + Shift + E`)**, **Comments** và quy trình **Accept/Reject** chốt văn bản đạt `0 Revisions / 0 Comments`.
2. Thiết kế biểu mẫu điện tử chuẩn hóa bằng thẻ **Developer → Content Controls** và khóa chống sửa bố cục bằng **Restrict Editing (`Filling in forms`)**.
3. Chạy kiểm toán bảo mật **Document Inspector** xóa sạch siêu dữ liệu cá nhân, bình luận ẩn và xuất **PDF chất lượng cao có Bookmarks từ Heading**.
4. Hoàn thành bảng kiểm phân biệt thao tác xử lý PDF an toàn (OCR, nén ngoại tuyến, phân biệt ảnh chữ ký và chữ ký số PKI).

---

## Dữ liệu & Chuẩn bị đầu vào

Tạo một thư mục thực hành `TH-W05_HoSo` trên máy tính và chuẩn bị **2 tệp Word nháp** sau đây (gắn **Heading 1** cho các dòng `Điều 1`, `Điều 2`, `Điều 3` để kiểm tra xuất PDF Bookmarks ở Bước 2):

### Tệp 1: `ThoaThuan_v1_Goc.docx` (Bản gốc do bạn gửi đi)
```text
THỎA THUẬN THUÊ THIẾT BỊ QUAN TRẮC BIỂN
Mã hồ sơ: HD-2026-09 | Ngày lập: 15/05/2026

Điều 1. Phạm vi và tiến độ bàn giao
Bên B cung cấp trọn gói phao cảm biến nhiệt độ, máy đo độ mặn và bộ định vị GPS cho đợt khảo sát Vịnh Nha Trang 2026. Thời gian bàn giao và kiểm định hoàn tất trước 17:00 ngày 28/05/2026.

Điều 2. Giá trị và thời hạn thanh toán
Tổng giá trị thỏa thuận là 85.000.000 VNĐ (đã bao gồm thuế VAT). Bên A thanh toán 50% sau khi ký và 50% còn lại trong vòng 15 ngày làm việc kể từ ngày ký Biên bản nghiệm thu.

Điều 3. Phạt vi phạm và bảo hành kỹ thuật
Trường hợp Bên B chậm tiến độ bàn giao quá 02 giờ làm ảnh hưởng lịch xuất bến, Bên B chịu phạt 8% giá trị hợp đồng. Bên B cam kết hỗ trợ kỹ thuật xuyên suốt hải trình và bảo hành dữ liệu cảm biến trong 30 ngày.
```

### Tệp 2: `ThoaThuan_v2_DoiTacTra.docx` (Bản đối tác tự sửa không bật Track Changes)
Sao chép Tệp 1 sang tên `ThoaThuan_v2_DoiTacTra.docx`, tắt Track Changes và thực hiện 3 chỉnh sửa ngầm sau:
- Ở **Điều 2:** sửa `15 ngày làm việc` thành **`05 ngày làm việc`**.
- Ở **Điều 3:** sửa `phạt 8%` thành **`phạt 2%`** và sửa `30 ngày` thành **`07 ngày`**.

---

## Hướng dẫn thực hiện từng bước

### Bước 1: Dùng `Compare` truy vết sửa đổi ngầm và Phản biện bằng `Track Changes` & `Comments`
1. Mở một cửa sổ Word mới → vào thẻ **Review → Compare → Compare...**
2. Tại **Original document**, chọn `ThoaThuan_v1_Goc.docx`; tại **Revised document**, chọn `ThoaThuan_v2_DoiTacTra.docx` → nhấn **OK**.
3. Quan sát khung **Compared Document** ở giữa và **Reviewing Pane** bên trái: xác nhận Word đã tự động khoanh đỏ chính xác cả **3 thay đổi** (`15` → `05`, `8%` → `2%`, `30` → `07`).
4. Lưu tài liệu so sánh thành `TH-W05_PhanBien_NoiBo.docx`. Đảm bảo **Track Changes (`Ctrl + Shift + E`)** đang bật và chế độ hiển thị là **All Markup**:
   - **Điều 2:** Chọn cụm `05 ngày làm việc` → nhấn `Review → New Comment` (`Ctrl + Alt + M`) nhập bình luận: *"Đề xuất điều chỉnh thành 10 ngày làm việc để phù hợp quy trình giải ngân kế toán"*, đồng thời gõ sửa thành `10 ngày làm việc` (để Track Changes ghi nhận).
   - **Điều 3 (tỷ lệ phạt):** Dùng `Review → Reject` với phần sửa `2%` của đối tác (khôi phục về `8%`) và thêm Comment: *"Giữ nguyên mức phạt 8% theo quy định chuẩn xuất bến"*.
   - **Điều 3 (bảo hành):** Dùng `Review → Accept` phần sửa `07 ngày` (chấp nhận phương án rút gọn của đối tác) và thêm Comment giải thích đã đồng ý.

### Bước 2: Chốt bản sạch, tẩy siêu dữ liệu bằng `Document Inspector` và xuất PDF chuẩn
1. Lưu bản sao mới tên `TH-W05_BanChot_PhatHanh.docx` (tuyệt đối giữ lại tệp `_PhanBien_NoiBo.docx` làm hồ sơ lưu!).
2. Trên tệp `BanChot_PhatHanh.docx`:
   - Vào **Review → Accept → Accept All Changes and Stop Tracking**.
   - Vào **Review → Delete → Delete All Comments in Document**.
   - Mở **Review → Reviewing Pane** xác nhận báo **`0 Revisions`**.
3. Chạy kiểm toán bảo mật:
   - Vào **File → Info → Check for Issues → Inspect Document** → nhấn **Inspect**.
   - Tại mục **Comments, Revisions, and Versions** và **Document Properties and Personal Information**, nhấn **Remove All** → nhấn **Close** → lưu tệp (`Ctrl + S`).
4. Xuất PDF chuẩn có Bookmarks:
   - Vào **File → Export → Create PDF/XPS** (hoặc `Save As → PDF`) → nhấn **Options...**
   - Tích chọn **`Create bookmarks using: Headings`** và **`Document structure tags for accessibility`**; **bỏ tích** `Document properties` → nhấn **OK → Publish** lưu thành `TH-W05_BanChot_PhatHanh.pdf`.
   - Mở tệp PDF vừa xuất bằng Microsoft Edge hoặc Adobe Reader, mở thanh **Bookmarks (Mục lục)** bên trái kiểm tra có đủ 3 mục `Điều 1`, `Điều 2`, `Điều 3` bấm nhảy được.

### Bước 3: Thiết kế Biểu mẫu điện tử `Content Controls` và khóa `Restrict Editing`
1. Tạo tệp Word mới lưu tên `TH-W05_BieuMau_XuatBen.docx` (hoặc mẫu `.dotx`).
2. Bật thẻ **Developer** (`File → Options → Customize Ribbon → tích Developer`).
3. Soạn tiêu đề **`PHIẾU ĐĂNG KÝ XUẤT BẾN & CẤP PHÁT THIẾT BỊ KHẢO SÁT`** và chèn bảng **2 cột × 6 dòng** gồm 6 trường dữ liệu, đặt đúng loại **Content Control** vào cột bên phải:

| Nhãn thông tin (Cột 1) | Loại Content Control cần chèn (Cột 2) | Thiết lập Properties bắt buộc |
| :--- | :--- | :--- |
| **Họ và tên trưởng nhóm** | `Plain Text Content Control` | Title: `HoTen`; sửa placeholder (bật Design Mode) thành `[Nhập họ và tên]` |
| **Trạm khảo sát biển** | `Drop-Down List Content Control` | Title: `TramBien`; Add 4 mục: `Trạm Nha Trang`, `Trạm Côn Đảo`, `Trạm Phú Quốc`, `Trạm Cù Lao Chàm` |
| **Ngày dự kiến xuất bến** | `Date Picker Content Control` | Title: `NgayXuatBen`; Display format: **`dd/MM/yyyy`** |
| **Phạm vi độ sâu hoạt động** | `Drop-Down List Content Control` | Title: `DoSau`; Add 3 mục: `0 – 50m (Nông)`, `50 – 150m (Trung bình)`, `150 – 200m (Đáy tầng Mặt Trời)` |
| **Thiết bị đăng ký mang theo** | 3 ô `Check Box Content Control` trên cùng 1 dòng | Lần lượt gắn nhãn: `[ ] Cảm biến nhiệt độ`, `[ ] Máy đo độ mặn`, `[ ] Camera dưới nước` |
| **Ghi chú an toàn đặc biệt** | `Rich Text Content Control` | Tích `Allow carriage returns (multiple paragraphs)` |

4. Tắt **Design Mode**. Vào **Review → Protect → Restrict Editing** → mục 2 tích chọn *Allow only this type of editing* → chọn **`Filling in forms`** → nhấn **Yes, Start Enforcing Protection** (để trống mật khẩu để giảng viên dễ kiểm tra) → **OK**.
5. Thử bấm vào tiêu đề hoặc viền bảng (xác nhận không xóa/sửa được) và nhấn `Tab` điền thử dữ liệu mẫu vào các trường (xác nhận chọn lịch, danh sách và tích hộp kiểm trơn tru).

### Bước 4: Bảng kiểm an toàn xử lý PDF và Chữ ký số
Ở trang cuối của tệp `TH-W05_PhanBien_NoiBo.docx` (hoặc tệp phụ lục ngắn), điền nhanh bảng kiểm 3 câu xác nhận quy trình: (1) Vì sao không dùng trang web ghép PDF miễn phí cho hợp đồng có CCCD/đơn giá mật? (2) Khác biệt cốt lõi giữa bản scan PDF thường và bản PDF đã chạy OCR? (3) Dán ảnh chữ ký PNG lên PDF có phát hiện được việc sửa số tiền sau khi ký như Chữ ký số PKI không?

> [!WARNING]
> Ở Bước 2, nếu bạn chỉ chuyển chế độ hiển thị sang **No Markup** thay vì chạy `Accept All Changes and Stop Tracking` + `Delete All Comments` + `Document Inspector`, bài nộp sẽ bị trừ điểm trực tiếp ở tiêu chí làm sạch tài liệu vì toàn bộ bình luận nội bộ vẫn nằm nguyên bên trong tệp `.docx`!

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

- **Gói nộp bài nén `.zip`:** `CSE122_C1_TH-W05_MSSV_HoTen.zip` gồm 4 tệp:
  1. `TH-W05_PhanBien_NoiBo.docx` (còn giữ Track Changes + Comments + bảng kiểm PDF)
  2. `TH-W05_BanChot_PhatHanh.docx` (0 Revisions, 0 Comments, đã tẩy Metadata)
  3. `TH-W05_BanChot_PhatHanh.pdf` (xuất từ Word có Bookmarks bấm nhảy được)
  4. `TH-W05_BieuMau_XuatBen.docx` (đủ Content Controls và đã khóa `Filling in forms`)

| STT | Hạng mục đánh giá nghiệm thu | Yêu cầu kỹ thuật kiểm tra | Điểm tối đa |
| :---: | :--- | :--- | :---: |
| **1** | Truy vết `Compare` & Phản biện `Track Changes`/`Comments` | Phát hiện đủ 3 sửa đổi ngầm giữa v1 và v2; phản biện đúng yêu cầu trên 3 điểm bằng Track Changes và Comments rõ ràng | **2.5 điểm** |
| **2** | Chốt bản sạch & Kiểm toán `Document Inspector` | Tệp phát hành có 0 Revisions, 0 Comments, đã tắt Track Changes và xóa sạch Personal Info bằng Document Inspector | **2.5 điểm** |
| **3** | Thiết kế Biểu mẫu `Content Controls` & `Restrict Editing` | Đủ 4 loại điều khiển (Plain Text, Drop-Down, Date Picker `dd/MM/yyyy`, Check Box), có Placeholder tiếng Việt và khóa `Filling in forms` hoạt động đúng | **3.0 điểm** |
| **4** | Xuất PDF chuẩn Bookmarks & Bảng kiểm an toàn PDF/PKI | Tệp PDF hiển thị đủ Bookmarks 3 điều khoản từ Heading, bỏ Document properties và trả lời đúng 3 tình huống bảo mật PDF/PKI | **2.0 điểm** |
| **Tổng** | **Điểm hoàn thành nhiệm vụ TH-W05** | **Đạt yêu cầu qua trạm từ 8.0/10 điểm** | **10.0 điểm** |

---

## Thử thách lặn sâu hơn (Nâng cao)

1. **Lưu biểu mẫu dưới dạng Word Template (`.dotx`):** Lưu thêm một bản `TH-W05_BieuMau_XuatBen.dotx` và kiểm chứng khi nhấp đúp mở tệp `.dotx`, Word tự tạo tệp mới (`Document1`) giúp bảo vệ phôi gốc không bao giờ bị ghi đè.
2. **Kiểm tra khả năng tiếp cận (`Check Accessibility`):** Chạy `File → Info → Check for Issues → Check Accessibility` trên cả 2 tệp phát hành, sửa toàn bộ cảnh báo về *Header Row* của bảng để đạt trạng thái *"No accessibility issues found"*.
