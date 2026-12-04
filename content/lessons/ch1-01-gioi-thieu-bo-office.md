---
id: ch1-01
chapterId: ch1
order: 1
title: Giới thiệu bộ Office
shortTitle: Giới thiệu bộ Office
summary: Làm quen tầng ứng dụng văn phòng (Word, Excel, PowerPoint), giao diện Ribbon, định dạng tệp chuẩn OOXML và quy trình lưu trữ bài làm an toàn.
status: published
badge: Bài học
badgeVariant: info
tags: [Office, Word, Excel, PowerPoint, Tầng Mặt Trời]
videoUrl: ""
videoCaption: Video • Giới thiệu bộ Office và giao diện Ribbon
videoDuration: "11:20"
practiceId: TH-W01
rememberTitle: Ghi nhớ
rememberText: Luôn lưu tệp đúng định dạng chuẩn (.docx, .xlsx, .pptx) theo quy ước đặt tên không dấu và bấm Ctrl+S định kỳ để tránh mất dữ liệu.
---

# Giới thiệu bộ Office

## Mục tiêu bài học

Bắt đầu hành trình lặn đại dương **CSE122** tại **Tầng 1 • Mặt Trời (0–200m)** — nơi ánh sáng gặp mặt nước và người dùng tương tác trực tiếp với **Tầng Ứng dụng (Application Layer)**. Sau bài học này, sinh viên có thể:

- Phân biệt đúng chức năng cốt lõi và bối cảnh sử dụng của **Microsoft Word**, **Excel** và **PowerPoint**.
- Thành thạo cấu trúc giao diện **Ribbon**, **Quick Access Toolbar**, thanh trạng thái và **Backstage View (`File`)**.
- Hiểu sự khác nhau giữa các định dạng tệp văn phòng chuẩn (`.docx`, `.xlsx`, `.pptx`, `.pdf`) và áp dụng quy tắc lưu, đặt tên tệp khoa học.

## Kiến trúc giao diện Ribbon và hệ sinh thái Office

Bộ phần mềm văn phòng Microsoft Office (và các bộ tương thích như LibreOffice, Google Workspace) là công cụ nền tảng trong học tập đại học và công việc chuyên môn. Mọi ứng dụng trong bộ Office đều chia sẻ cùng một ngôn ngữ thiết kế giao diện giúp người dùng dễ dàng chuyển đổi kỹ năng:

- **Quick Access Toolbar (Thanh truy cập nhanh):** Nằm ở góc trên bên trái, chứa các lệnh dùng liên tục như *Save* (`Ctrl+S`), *Undo* (`Ctrl+Z`), *Redo* (`Ctrl+Y`).
- **Ribbon (Thanh công cụ dải băng):** Tổ chức theo 3 cấp phân tầng **Tab (Thẻ)** → **Group (Nhóm lệnh)** → **Command (Nút lệnh)**. Khi chọn đối tượng đặc biệt (bảng, hình ảnh, biểu đồ), các **Contextual Tabs (Thẻ ngữ cảnh)** sẽ tự động xuất hiện.
- **Backstage View (`File`):** Quản lý vòng đời tệp: tạo mới (*New*), mở (*Open*), lưu (*Save / Save As*), xuất PDF (*Export*), in ấn (*Print*) và bảo vệ tài liệu (*Info → Protect*).
- **Status Bar (Thanh trạng thái):** Nằm ở đáy cửa sổ, hiển thị số trang, số từ (Word), tổng/trung bình nhanh (Excel), chế độ xem và thanh phóng to/thu nhỏ (*Zoom*).

| Ứng dụng | Thế mạnh cốt lõi | Đuôi tệp chuẩn | Sản phẩm tiêu biểu ở bậc đại học |
| :--- | :--- | :--- | :--- |
| **Microsoft Word** | Soạn thảo văn bản dài, định dạng chuẩn, trộn thư | `.docx` | Báo cáo tiểu luận, đơn xin việc, thư mời hàng loạt |
| **Microsoft Excel** | Tính toán bằng công thức/hàm, lọc dữ liệu, vẽ biểu đồ | `.xlsx` | Bảng điểm sinh viên, bảng kê doanh số, thống kê khảo sát |
| **Microsoft PowerPoint** | Thiết kế bài trình chiếu trực quan theo từng trang slide | `.pptx` | Slide báo cáo nhóm, bảo vệ đồ án môn học |
| **Định dạng xuất (PDF)** | Cố định bố cục và phông chữ trên mọi thiết bị | `.pdf` | Nộp bản in chính thức, gửi hồ sơ/CV cho nhà tuyển dụng |

## Định dạng tệp OOXML và quy trình lưu trữ chuẩn

Từ Office 2007 trở đi, bộ Office sử dụng chuẩn mở **Office Open XML (OOXML)** với ký tự `x` ở cuối phần mở rộng (`.docx`, `.xlsx`, `.pptx`). So với định dạng nhị phân cũ (`.doc`, `.xls`, `.ppt`), định dạng OOXML có dung lượng nhẹ hơn nhờ nén ZIP bên trong, ít bị lỗi hỏng tệp hơn và tương thích tốt hơn với trình soạn thảo đám mây.

Quy trình tạo và lưu tệp chuẩn khi làm bài thực hành CSE122 gồm 4 bước:

1. **Khởi tạo đúng loại tệp:** Chọn *Blank document / Blank workbook / Blank presentation* hoặc mẫu (*Template*) phù hợp.
2. **Lưu lần đầu bằng `Save As` (`F12`):** Chọn đúng thư mục môn học (ví dụ `CSE122\Chuong1\`) và đặt tên không dấu, không chứa ký tự đặc biệt (`\ / : * ? " < > |`), theo mẫu `MSSV_HoTen_MaBai.docx` (ví dụ `2401001_NguyenMinhAn_TH-W01.docx`).
3. **Lưu định kỳ trong lúc làm:** Bấm `Ctrl+S` sau mỗi đoạn công việc quan trọng hoặc bật **AutoSave** khi lưu trên OneDrive.
4. **Xuất bản kiểm tra:** Trước khi nộp hoặc in, dùng `File → Export → Create PDF/XPS` (hoặc `Save As → PDF`) để giữ nguyên bố cục khi mở trên máy khác.

### Tổ hợp phím tắt dùng chung trên cả Word, Excel, PowerPoint

| Phím tắt | Chức năng | Phím tắt | Chức năng |
| :--- | :--- | :--- | :--- |
| `Ctrl + S` | Lưu tệp hiện tại | `Ctrl + C` / `Ctrl + X` / `Ctrl + V` | Sao chép / Cắt / Dán |
| `Ctrl + Z` / `Ctrl + Y` | Hoàn tác / Làm lại | `Ctrl + F` / `Ctrl + H` | Tìm kiếm / Tìm và thay thế |
| `Ctrl + P` | Xem trước và in ấn | `F12` | Mở nhanh hộp thoại **Save As** |

## Lỗi thường gặp & Cách khắc phục

- **Quên lưu tệp hoặc lưu đè lên tệp gốc mẫu:** Khi cần tạo phiên bản mới từ tệp mẫu giảng viên cung cấp, luôn dùng `Save As` (`F12`) ngay từ đầu thay vì bấm `Ctrl+S`. Nếu lỡ tắt máy đột ngột, mở `File → Info → Manage Document → Recover Unsaved Documents`.
- **Nộp tệp PDF thay vì tệp gốc khi yêu cầu kiểm tra công thức/Style:** PDF chỉ lưu hình thức hiển thị nên giảng viên không thể kiểm tra công thức Excel hay Word Styles. Chỉ nộp PDF khi đề bài yêu cầu rõ; mặc định nộp `.docx`, `.xlsx`, `.pptx`.
- **Đặt tên tệp chung chung (`Document1.docx`, `Book1.xlsx`) và lưu bừa trên Desktop:** Dễ nộp nhầm bài hoặc thất lạc. Tạo thư mục theo từng chương `Chuong1`..`Chuong5` và đặt tên có mã bài thực hành.

## Tự kiểm tra nhanh

1. Sự khác biệt cơ bản giữa lệnh **Save** (`Ctrl+S`) và **Save As** (`F12`) là gì? Khi nào bạn bắt buộc phải dùng **Save As**?
2. Tại sao khi gửi CV xin việc qua email nên xuất sang định dạng `.pdf`, nhưng khi nộp bài thực hành bảng điểm Excel cho giảng viên lại phải nộp tệp `.xlsx`?
