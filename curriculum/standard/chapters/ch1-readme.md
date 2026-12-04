---
course: CSE122
chapterId: ch1
order: 1
chapterTitle: "Chương 1 • Tin học văn phòng"
lessonsCount: 8
practicesCount: 7
quizId: "quiz-ch1"
status: "Đang mở"
type: "chapter-readme"
---

# Chương 1 • Tin học văn phòng

> **Học phần:** CSE122 – Tin học đại cương qua thực hành | **Phiên bản:** Chuẩn học thuật Đại học  
> **Cấu trúc chương:** 8 bài giảng • 7 bài thực hành • 1 bài Kiểm tra cuối chương (`quiz-ch1`)

---

## 1. Tổng quan Chương 1 & Chuẩn đầu ra (CLO1)

Chương 1 cung cấp hệ thống kiến thức và kỹ năng thực hành cốt lõi về **bộ công cụ Tin học văn phòng (Microsoft Word, Microsoft Excel, Microsoft PowerPoint)** ở tầng ứng dụng. Đây là nhóm năng lực nền tảng phục vụ trực tiếp việc soạn thảo báo cáo học thuật, chuẩn hóa văn bản hành chính, phân tích dữ liệu bảng tính và thuyết trình bảo vệ đồ án trong suốt bậc đại học cũng như môi trường làm việc doanh nghiệp.

### Chuẩn đầu ra chương (CLO1)
Sau khi hoàn thành Chương 1, sinh viên có khả năng:
- **Soạn thảo & Xuất bản tài liệu chuẩn mực (`Word`):** Làm chủ định dạng đoạn văn theo chuẩn Nghị định 30/2020/NĐ-CP, điểm dừng `Tab Stops`, kiến trúc bảng biểu nhiều trang (`Repeat Header Rows`), dàn trang báo cáo khoa học bằng `Heading Styles`, `Section Break`, Mục lục tự động (`Table of Contents`) và trộn tài liệu hàng loạt với `Mail Merge` + `Alt + F9` Formatting Switches.
- **Xử lý & Phân tích dữ liệu bảng tính (`Excel`):** Kiểm soát kiểu dữ liệu và địa chỉ ô (tương đối, tuyệt đối, hỗn hợp), xây dựng công thức logic & thống kê có điều kiện (`IF`, `AND`, `OR`, `IFS`, `COUNTIF`, `SUMIF`, `SUMIFS`), tra cứu dữ liệu liên bảng (`VLOOKUP`, `HLOOKUP`, `XLOOKUP`, `IFERROR`) và trực quan hóa dữ liệu đa chiều với Biểu đồ kết hợp (`Combo Chart`) và `Pivot Table + Slicer`.
- **Thiết kế thị giác & Thuyết trình học thuật (`PowerPoint`):** Quản trị bố cục đồng bộ bằng `Slide Master`, cô đọng thông điệp theo quy tắc `1 – 6 – 6`, đảm bảo phân cấp chữ và tương phản màu sắc, ứng dụng chuyển cảnh `Morph`, sử dụng `Presenter View` và nhúng phông chữ (`Embed Fonts`) an toàn khi báo cáo.

---

## 2. Danh mục 8 Bài giảng (`../lessons/`)

| Mã bài | Tên bài giảng & Liên kết | Công cụ | Thời lượng đọc | Thực hành gắn kết | Nội dung trọng tâm |
| :---: | :--- | :---: | :---: | :---: | :--- |
| **`ch1-01`** | [Bài 01: Định dạng đoạn văn bản](../lessons/ch1-01-dinh-dang-doan-van-ban.md) | `Word` | 10 phút | `TH-W01` | Phân biệt Paragraph vs Line Break, giãn dòng `Line Spacing`, khoảng cách đoạn `Before/After`, `First Line/Hanging Indent`, `Tab Stops & Leader`, chuẩn trang A4 NĐ 30/2020. |
| **`ch1-02`** | [Bài 02: Làm việc với bảng biểu](../lessons/ch1-02-lam-viec-voi-bang-bieu.md) | `Word` | 10 phút | `TH-W02` | Khởi tạo bảng, `Merge/Split Cells`, `AutoFit`, căn lề 9 hướng & `Cell Margins`, dàn trang Quốc hiệu bằng bảng `No Border`, lặp tiêu đề `Repeat Header Rows`. |
| **`ch1-03`** | [Bài 03: Tạo mục lục tự động](../lessons/ch1-03-tao-muc-luc-tu-dong.md) | `Word` | 12 phút | `TH-W03` | Hệ thống `Heading 1/2/3`, `Navigation Pane`, đánh số tự động `Multilevel List`, tách số trang La Mã/Ả Rập bằng `Section Break` và cập nhật `Table of Contents`. |
| **`ch1-04`** | [Bài 04: Mail Merge thư mời hàng loạt](../lessons/ch1-04-mail-merge-thu-moi-hang-loat.md) | `Word` | 12 phút | `TH-W04` | Nguyên lý trộn thư, 5 quy tắc chuẩn hóa nguồn Excel, quy trình 6 bước `Mailings`, `Preview Results`, luật `If...Then...Else` và công tắc định dạng `Alt + F9` (`\@`, `\#`, `\*`). |
| **`ch1-05`** | [Bài 05: Địa chỉ ô và hàm tính toán cơ bản](../lessons/ch1-05-dia-chi-o-va-ham-tinh-toan-co-ban.md) | `Excel` | 12 phút | `TH-E01` | Quy tắc căn lề 4 kiểu dữ liệu, địa chỉ tương đối `A1` / tuyệt đối `$A$1` / hỗn hợp `$A1` (`F4`), hàm `SUM`, `AVERAGE`, `MIN`, `MAX`, `COUNT`, `COUNTA`, `ROUND` và xử lý 5 mã lỗi. |
| **`ch1-06`** | [Bài 06: Hàm điều kiện và tra cứu dữ liệu](../lessons/ch1-06-ham-dieu-kien-va-tra-cuu-du-lieu.md) | `Excel` | 15 phút | `TH-E01` | Phân nhánh `IF`, `AND`, `OR`, `IFS`; thống kê có điều kiện `COUNTIF`, `SUMIF`, `SUMIFS`; dò tìm liên bảng `VLOOKUP`, `HLOOKUP`, `XLOOKUP` và bẫy lỗi `IFERROR`. |
| **`ch1-07`** | [Bài 07: Trực quan hóa biểu đồ và Pivot Table](../lessons/ch1-07-truc-quan-hoa-bieu-do-va-pivot-table.md) | `Excel` | 12 phút | `TH-E02` | Sắp xếp đa tầng & `Filter`, bản đồ nhiệt `Conditional Formatting`, chọn đúng biểu đồ `Column/Line/Pie/Combo + Secondary Axis`, phân tích đa chiều với `Pivot Table & Slicer`. |
| **`ch1-08`** | [Bài 08: Thiết kế Slide và thuyết trình chuyên nghiệp](../lessons/ch1-08-thiet-ke-slide-va-thuyet-trinh-chuyen-nghiep.md) | `PowerPoint` | 10 phút | `TH-P01` | Tư duy thị giác `1 – 6 – 6`, đồng bộ nhận diện bằng `Slide Master`, phân cấp chữ & tương phản màu sắc, chuyển cảnh `Morph`, `Presenter View` và `Embed Fonts`. |

---

## 3. Danh mục 7 Bài thực hành (`../practices/`)

| Mã TH | Tên bài thực hành & Liên kết | Công cụ | Thời lượng | Bài học liên quan | Sản phẩm đầu ra nghiệm thu |
| :---: | :--- | :---: | :---: | :---: | :--- |
| **`TH-W01`** | [TH-W01: Soạn thảo và chuẩn hóa văn bản hành chính](../practices/TH-W01.md) | `Word` | 30 phút | `ch1-01` | Thông báo tuyển thành viên Hội thảo Sinh viên NCKH Khoa CNTT kèm Phiếu đăng ký `Right Tab` chuẩn NĐ 30/2020 (`.docx`). |
| **`TH-W02`** | [TH-W02: Thiết kế biểu mẫu và lịch trình bằng bảng biểu](../practices/TH-W02.md) | `Word` | 35 phút | `ch1-02` | Bảng Lịch trực & Quản lý thiết bị 12 ca thực hành phòng máy Khoa CNTT khổ A4 ngang, gộp tiêu đề 2 tầng, `Repeat Header Rows` qua trang 2 (`.docx`). |
| **`TH-W03`** | [TH-W03: Dàn trang báo cáo và tạo mục lục tự động](../practices/TH-W03.md) | `Word` | 45 phút | `ch1-03` | Báo cáo Khoa học Sinh viên về Ứng dụng Công nghệ số trong Giáo dục chia 3 `Section`, Bìa không số, Mục lục `i, ii`, Nội dung `1, 2, 3` + `TOC` 3 cấp (`.docx`). |
| **`TH-W04`** | [TH-W04: Trộn thư mời và giấy chứng nhận hàng loạt](../practices/TH-W04.md) | `Word` | 40 phút | `ch1-04` | Bộ 10 Thư mời & Giấy chứng nhận tham dự Hội thảo CNTT cá nhân hóa từ Excel, tự đổi `Anh/Chị` và chuẩn hóa ngày/kinh phí bằng `Switches` (`.zip`). |
| **`TH-E01`** | [TH-E01: Lập bảng điểm và thống kê kết quả học tập](../practices/TH-E01.md) | `Excel` | 45 phút | `ch1-05`, `ch1-06` | Bảng điểm học phần CSE122 cố định trọng số `$D$3:$F$3`, bắt điểm liệt bằng `IF+AND`, xếp loại học lực, xét học bổng và thống kê `COUNTIF` (`.xlsx`). |
| **`TH-E02`** | [TH-E02: Phân tích doanh thu với VLOOKUP và Pivot Table](../practices/TH-E02.md) | `Excel` | 50 phút | `ch1-06`, `ch1-07` | Sổ nhật ký 16 lô bán lẻ thiết bị công nghệ nối `VLOOKUP`, báo cáo `Pivot Table + Slicer` và biểu đồ `Combo Chart` 2 trục tung (`.xlsx`). |
| **`TH-P01`** | [TH-P01: Xây dựng bộ Slide bảo vệ dự án với Slide Master](../practices/TH-P01.md) | `PowerPoint` | 45 phút | `ch1-08` | Bộ Slide 8 trang `16:9` bảo vệ đồ án *"Hệ thống Chuyển đổi số Học vụ Khoa CNTT"* thiết kế từ `Slide Master`, có thẻ chỉ số lớn, biểu đồ và hiệu ứng `Morph` (`.pptx`). |

---

## 4. Quy định Kiểm tra cuối chương 1 (`quiz-ch1`)

Để hoàn thành Chương 1 và mở quyền học **Chương 2 • Hệ điều hành & Máy tính**, sinh viên cần vượt qua bài **Kiểm tra cuối chương 1** (file dữ liệu: [`../quizzes/ch1-quiz.json`](../quizzes/ch1-quiz.json)):

| Thông số đánh giá | Quy định chuẩn học phần |
| :--- | :--- |
| **Mã bài kiểm tra** | `quiz-ch1` (`type: chapter-gate`) |
| **Hình thức** | Trắc nghiệm trực tuyến 4 phương án A–D (chọn 1 đáp án đúng nhất) |
| **Cấu trúc đề thi** | **10 câu trắc nghiệm** rút từ ngân hàng **15 câu** (`Q-CH1-01`..`Q-CH1-15`), phủ đều `ch1-01`..`ch1-08` |
| **Thời gian làm bài** | **15 phút** |
| **Điều kiện đạt** | Đạt tối thiểu **`≥ 7/10` điểm** (`70%`) → Mở khóa **Chương 2** (`unlocksChapterId: "ch2"`) |
| **Quyền làm lại** | **Không giới hạn số lần làm lại** (`unlimitedRetries: true`) nhằm củng cố kiến thức |

---

## 5. Lộ trình học tập khuyến nghị

Theo định hướng **"Học lý thuyết gắn liền với thực hành"** của học phần **CSE122**, sinh viên nên triển khai Chương 1 theo 4 giai đoạn nối tiếp:

1. **Giai đoạn 1 – Soạn thảo & Bảng biểu cơ bản (Word):** Học `ch1-01` → thực hành `TH-W01` → học `ch1-02` → thực hành `TH-W02`.
2. **Giai đoạn 2 – Tự động hóa tài liệu dài & Trộn thư (Word):** Học `ch1-03` → thực hành `TH-W03` → học `ch1-04` → thực hành `TH-W04`.
3. **Giai đoạn 3 – Tính toán, Tra cứu & Phân tích dữ liệu (Excel):** Học `ch1-05` + `ch1-06` → thực hành `TH-E01` → học `ch1-07` → thực hành `TH-E02`.
4. **Giai đoạn 4 – Trình chiếu & Kiểm tra cuối chương (PowerPoint & Đánh giá):** Học `ch1-08` → hoàn thành `TH-P01` → vượt qua bài **Kiểm tra cuối chương 1 (`quiz-ch1`, ≥ 7/10)** để chuyển sang **Chương 2 • Hệ điều hành & Máy tính**.
