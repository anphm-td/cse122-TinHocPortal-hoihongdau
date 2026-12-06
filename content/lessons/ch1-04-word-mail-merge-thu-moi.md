---
id: ch1-04
chapterId: ch1
order: 4
title: "Word: Mail Merge thư mời"
shortTitle: "Word: Mail Merge thư mời"
summary: Tự động hóa tạo hàng chục đến hàng trăm thư mời cá nhân hóa bằng công cụ Mail Merge kết nối mẫu Word với danh sách sinh viên từ Excel.
status: published
badge: Bài học
badgeVariant: info
tags: [Word, Mail Merge, Excel, Tự động hóa]
videoUrl: ""
videoCaption: Video • Word Mail Merge tạo thư mời hàng loạt
videoDuration: "13:15"
practiceId: TH-W02
rememberTitle: Ghi nhớ
rememberText: Luôn chuẩn hóa dòng tiêu đề đầu tiên trong bảng Excel trước khi kết nối và bắt buộc kiểm tra từng bản ghi bằng Preview Results trước khi Finish & Merge.
---

# Word: Mail Merge thư mời

## Mục tiêu bài học

Trong công việc văn phòng và hoạt động lớp/câu lạc bộ ở **Tầng Mặt Trời (0–200m)**, việc gõ tay từng thư mời hay giấy chứng nhận cho 100 sinh viên vừa tốn thời gian vừa dễ sai sót. Sau bài học này, sinh viên có thể:

- Giải thích cơ chế phối hợp giữa **Tài liệu chính (Main Document)** trong Word và **Nguồn dữ liệu (Data Source)** trong Excel.
- Chuẩn hóa bảng danh sách Excel để Word đọc đúng từng trường dữ liệu.
- Thực hiện trọn vẹn **5 bước Mail Merge** để xuất thư mời cá nhân hóa hàng loạt và xử lý các lỗi định dạng thường gặp.

## Kiến trúc hai thành phần của Mail Merge

**Mail Merge (Trộn thư)** là tính năng tự động ghép một mẫu văn bản cố định với một bảng danh sách người nhận để sinh ra nhiều bản tài liệu cá nhân hóa cùng lúc:

1. **Main Document (Tài liệu chính — `.docx`):** Chứa nội dung cố định dùng chung cho tất cả người nhận (quốc hiệu, tiêu đề thư mời, thời gian, địa điểm, chữ ký) và các vị trí chừa sẵn gọi là **Merge Field** (ví dụ `«HoTen»`, `«Lop»`, `«MSSV»`).
2. **Data Source (Nguồn dữ liệu — `.xlsx`, `.csv` hoặc bảng Word):** Chứa danh sách chi tiết từng người nhận theo dạng bảng, trong đó mỗi **cột** là một trường thông tin và mỗi **dòng** là một bản ghi (*record*).

### Quy chuẩn chuẩn bị tệp Excel nguồn

Trước khi mở Word, tệp Excel (ví dụ `DanhSachSinhVien.xlsx`) cần đáp ứng 4 quy tắc:

| Quy tắc | Mô tả chuẩn | Hậu quả nếu vi phạm |
| :--- | :--- | :--- |
| **Dòng 1 là tiêu đề cột** | Đặt tên rõ ràng như `HoTen`, `Lop`, `MSSV`, `Email` ngay tại hàng 1 | Word hiển thị tên trường khó hiểu như `F1`, `F2` |
| **Không gộp ô (Merge Cells)** | Bảng dữ liệu phẳng, không có tiêu đề lớn gộp nhiều cột phía trên | Word không nhận diện đúng cấu trúc bảng |
| **Không để dòng/cột trống xen giữa** | Dữ liệu liên tục từ dòng 2 đến hết danh sách | Sinh ra các thư mời rỗng thông tin |
| **Đóng tệp Excel trước khi trộn** | Lưu và đóng tệp nguồn trước khi kết nối từ Word | Tránh xung đột khóa tệp (*file lock*) khi đọc dữ liệu |

## Quy trình 5 bước trộn thư chuẩn trên thẻ Mailings

Toàn bộ thao tác Mail Merge tập trung trong thẻ **Mailings** của Microsoft Word theo đúng trình tự 5 bước (khớp trực tiếp với bài thực hành **TH-W02**):

1. **Bước 1 — Khởi động trộn thư:** Mở thẻ **Mailings** và chọn **Start Mail Merge**.
2. **Bước 2 — Chọn loại tài liệu và mở nguồn người nhận:** Chọn **Letters** (thư mời/giấy báo), sau đó bấm **Select Recipients → Use an Existing List…**.
3. **Bước 3 — Kết nối danh sách sinh viên từ Excel:** Duyệt chọn tệp `.xlsx`, chọn đúng trang tính (*Sheet*) chứa danh sách và tích chọn **First row of data contains column headers** → bấm *OK*. (Có thể dùng **Edit Recipient List** để lọc/sắp xếp hoặc bỏ chọn người không gửi).
4. **Bước 4 — Chèn trường trộn dữ liệu:** Đặt con trỏ vào đúng vị trí trong mẫu thư → bấm **Insert Merge Field** để chèn `«HoTen»` và `«Lop»` (chú ý gõ khoảng trắng trước/sau trường và định dạng in đậm/màu chữ cho trường nếu cần).
5. **Bước 5 — Xem trước và hoàn tất:** Bấm **Preview Results** rồi dùng nút mũi tên Trước / Sau kiểm tra dữ liệu thực tế trên từng thư (tên, lớp, khoảng trắng, ngắt dòng). Khi mọi bản ghi đều chính xác, chọn **Finish & Merge**:
   - **Edit Individual Documents…**: Xuất ra một tệp Word mới chứa toàn bộ các thư đã trộn để lưu trữ hoặc chỉnh riêng từng thư.
   - **Print Documents…**: Gửi thẳng sang máy in.
   - **Send Email Messages…**: Gửi email hàng loạt (khi cấu hình Outlook).

> Lưu ý nâng cao: Nếu trường ngày tháng hoặc số tiền từ Excel bị đổi định dạng (ví dụ `1500000` mất dấu phân cách), bấm `Alt + F9` để xem mã trường và thêm công tắc định dạng như `{ MERGEFIELD HocPhi \# "#,##0" }` hoặc `{ MERGEFIELD NgaySinh \@ "dd/MM/yyyy" }`, rồi bấm `Alt + F9` và `F9` để cập nhật.

## Lỗi thường gặp & Cách khắc phục

- **Bỏ qua bước `Preview Results` và bấm ngay `Finish & Merge`:** Dẫn đến in hàng chục thư sai tên cột, thiếu dấu cách (như `Kính gửi:Nguyễn Minh An`) hoặc nhảy trang xấu. *Khắc phục:* Luôn bật **Preview Results** và duyệt ít nhất 3–5 bản ghi (đặc biệt bản ghi có họ tên dài nhất) trước khi hoàn tất.
- **Tự gõ tay dấu ngoặc `«HoTen»` bằng bàn phím thay vì dùng `Insert Merge Field`:** Word sẽ coi đó là văn bản thường và không thay thế dữ liệu. *Khắc phục:* Xóa chữ gõ tay và chèn bằng nút **Insert Merge Field**.
- **Di chuyển hoặc đổi tên tệp Excel sau khi lưu mẫu trộn:** Lần mở sau Word sẽ báo không tìm thấy nguồn dữ liệu. *Khắc phục:* Đặt cả tệp mẫu `.docx` và tệp danh sách `.xlsx` trong cùng một thư mục dự án.

## Tự kiểm tra nhanh

1. Sự khác nhau giữa tệp **Main Document** (mẫu gốc) và tệp tạo ra khi chọn **Finish & Merge → Edit Individual Documents…** là gì? Bạn nên lưu giữ tệp nào để tái sử dụng cho kỳ học sau?
2. Nếu trong danh sách Excel có 50 sinh viên nhưng bạn chỉ muốn tạo thư mời cho riêng lớp `CSE122.01`, công cụ nào trên thẻ **Mailings** giúp lọc nhanh mà không cần xóa dữ liệu trong Excel?
