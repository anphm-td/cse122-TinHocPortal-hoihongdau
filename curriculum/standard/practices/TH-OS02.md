---
id: TH-OS02
course: CSE122
chapterId: ch2
lessonId: ch2-04
chapter_title: "Hệ điều hành & Máy tính"
title: "Tổ chức cây thư mục và quản lý tệp tin khoa học"
duration: "35 phút"
difficulty: "Trung bình"
related_lessons: [ch2-04, ch2-06]
type: "bai-thuc-hanh"
---

# Thực hành TH-OS02: Tổ chức cây thư mục và quản lý tệp tin khoa học

**Chương 2 • Hệ điều hành & Máy tính** | **Thời lượng:** 35 phút | **Công cụ:** File Explorer / Finder, Trình soạn thảo văn bản, Công cụ nén `.zip` / 7-Zip | **Bài học liên quan:** `ch2-04`, `ch2-06`

---

## Bối cảnh bài thực hành

Trong quá trình làm đồ án nhóm học phần CSE122, một nhóm sinh viên tập hợp dữ liệu từ nhiều máy tính vào chung một thư mục tạm nhưng không thống nhất quy chuẩn đặt tên: tên tệp chứa tiếng Việt có dấu lẫn khoảng trắng, ngày tháng viết lẫn lộn kiểu `2/12` và `12-2`, nhiều bản báo cáo chồng chéo dạng `bao cao final (2) sua lai that su cuoi.md`, và đặc biệt có một tệp đáng ngờ mang tên `de-cuong-on-tap.pdf.bat` bị ẩn mất đuôi thực thi.

Nhiệm vụ của bạn là đóng vai **Trưởng nhóm quản trị tài liệu học tập**: bật hiển thị phần mở rộng tệp để loại bỏ tệp giả mạo nguy hiểm, thiết kế lại cây thư mục phân cấp chuẩn mực `HocTap_CSE122_<MSSV>`, chuẩn hóa toàn bộ tên tệp theo quy ước quốc tế **ISO-8601 (`YYYY-MM-DD`) không dấu**, lập danh mục đường dẫn tương đối và đóng gói sao lưu chuẩn `.zip`.

## Mục tiêu thực hành

Sau khi hoàn thành bài thực hành này, sinh viên có thể:
1. Bật chế độ hiển thị phần mở rộng tệp (*File name extensions*) trên hệ điều hành để nhận diện chính xác loại tệp và phát hiện bẫy đuôi tệp kép (`.pdf.bat` / `.pdf.exe`).
2. Thiết kế và xây dựng cây thư mục phân cấp 3 tầng rõ ràng, tách biệt giữa dữ liệu thực hành, hình ảnh/biểu đồ, báo cáo học phần và tài liệu cấu hình hệ thống.
3. Áp dụng quy tắc đặt tên tệp khoa học: **chữ thường không dấu, nối bằng dấu gạch ngang `-` (*kebab-case*), ngày tháng chuẩn ISO-8601 `YYYY-MM-DD` và hậu tố phiên bản `v01`, `v02`** giúp máy tính tự động sắp xếp đúng thứ tự thời gian.
4. Viết chính xác đường dẫn tuyệt đối, đường dẫn tương đối (`.` và `..`), đồng thời đóng gói và kiểm tra tính toàn vẹn của gói sao lưu `.zip`.

---

## Dữ liệu & Chuẩn bị đầu vào

Trước khi sắp xếp, hãy mô phỏng thư mục dữ liệu lộn xộn ban đầu ngay trên máy của bạn. Tạo một thư mục tạm tên `ThuMuc_Tam_CSE122` trong `Documents`, sau đó tạo **7 tệp văn bản mẫu** mang tên y hệt bảng dưới đây (có thể chứa 1–2 dòng chữ mô tả ngắn bên trong mỗi tệp):

| STT | Tên tệp gốc trong `ThuMuc_Tam_CSE122` | Nội dung / Bản chất thực tế của tệp |
| :---: | :--- | :--- |
| 1 | `Bảng điểm thực hành ngày 4 tháng 12 năm 2026.csv` | Dữ liệu kết quả thực hành ghi nhận ngày `04/12/2026` |
| 2 | `So lieu khao sat 15-11-2026.csv` | Dữ liệu khảo sát phòng máy thu ngày `15/11/2026` |
| 3 | `Ảnh biểu đồ báo cáo nhóm 1.txt` *(mô phỏng metadata ảnh)* | Hồ sơ mô tả biểu đồ thống kê mã `BD01` ngày `04/12/2026` |
| 4 | `Báo cáo học phần CSE122 bản nháp.md` | Báo cáo phân tích phiên bản nháp đầu tiên (`v01`) |
| 5 | `Báo cáo học phần CSE122 FINAL sửa lần cuối (2).md` | Báo cáo phân tích phiên bản hoàn chỉnh (`v02`) |
| 6 | `ghi chu cai dat phan mem 7zip va bien PATH.txt` | Tài liệu hướng dẫn cấu hình công cụ hệ thống phòng máy |
| 7 | `de-cuong-on-tap.pdf.bat` | **Tệp kịch bản dòng lệnh giả mạo tài liệu PDF** (chỉ chứa dòng chữ `REM Tep mo phong canh bao bao mat - KHONG CHAY` để an toàn tuyệt đối) |

---

## Hướng dẫn thực hiện từng bước

### Bước 1: Bật hiển thị phần mở rộng tệp và loại bỏ tệp giả mạo

1. **Bật hiển thị phần mở rộng tệp:**
   - **Trên Windows 11:** Mở **File Explorer** (`Win + E`) -> chọn menu **View** trên thanh công cụ -> trỏ vào **Show** -> tích chọn **File name extensions** (trên Windows 10 vào thẻ **View** trên dải Ribbon -> tích ô **File name extensions**).
   - **Trên macOS:** Mở **Finder** -> chọn menu **Finder -> Settings... (Preferences)** -> thẻ **Advanced** -> tích chọn **Show all filename extensions**.
2. Quay lại thư mục `ThuMuc_Tam_CSE122` vừa chuẩn bị: Quan sát tệp số 7 (`de-cuong-on-tap.pdf.bat`). Khi bật hiển thị đuôi tệp, bạn thấy rõ phần mở rộng thực sự đứng sau dấu chấm cuối cùng là **`.bat`** (*Windows Batch Script*), hoàn toàn không phải tài liệu `.pdf`.
3. **Xử lý an toàn:** Xóa bỏ tệp giả mạo `de-cuong-on-tap.pdf.bat` và ghi nhận phát hiện này vào tệp danh mục đường dẫn ở Bước 3.

> [!IMPORTANT]
> Hãy giữ tùy chọn **Show file name extensions** luôn bật vĩnh viễn trên máy tính cá nhân của bạn sau bài thực hành này — đó là lớp phòng thủ trực quan đơn giản nhưng hiệu quả nhất trước các tệp đính kèm giả mạo qua email và tin nhắn.

### Bước 2: Thiết kế cây thư mục chuẩn hóa và đặt lại tên theo chuẩn ISO-8601

Tại thư mục `Documents`, tạo thư mục gốc của kho lưu trữ học tập mang tên **`HocTap_CSE122_<MSSV>`** với cấu trúc cây phân cấp 4 nhánh con được đánh số thứ tự đầu mục (`01-`, `02-`...) để cố định trật tự hiển thị trên mọi hệ điều hành:

```mermaid
flowchart TD
    Root["HocTap_CSE122_MSSV"] --> D1["01-du-lieu-thuc-hanh"]
    Root --> D2["02-hinh-anh-bieu-do"]
    Root --> D3["03-bao-cao-hoc-phan"]
    Root --> D4["04-tai-lieu-he-thong"]
    
    D1 --> F1["2026-11-15-so-lieu-khao-sat.csv"]
    D1 --> F2["2026-12-04-bang-diem-thuc-hanh.csv"]
    D2 --> F3["2026-12-04-bieu-do-bao-cao-bd01.txt"]
    D3 --> F4["bao-cao-cse122-v01.md"]
    D3 --> F5["bao-cao-cse122-v02.md"]
    D3 --> F6["danh-muc-duong-dan.md"]
    D4 --> F7["huong-dan-7zip-va-bien-path.txt"]
```

Hãy di chuyển 6 tệp hợp lệ từ `ThuMuc_Tam_CSE122` sang đúng 4 thư mục con tương ứng và **đổi tên (`F2` trên Windows / `Enter` trên macOS)** theo đúng 4 nguyên tắc chuẩn:
- **Nguyên tắc 1:** Chỉ dùng chữ cái Latin không dấu (`a-z`), chữ số (`0-9`) và dấu gạch ngang `-` (không dùng khoảng trắng hay ký tự đặc biệt `/ \ : * ? " < > |` để tránh lỗi khi đưa lên dòng lệnh CLI hoặc máy chủ web).
- **Nguyên tắc 2:** Ngày tháng đứng đầu luôn viết theo chuẩn **ISO-8601 `YYYY-MM-DD`** (ví dụ `2026-11-15` tự động xếp đứng trước `2026-12-04` khi sắp xếp theo bảng chữ cái).
- **Nguyên tắc 3:** Quản lý phiên bản bằng hậu tố có số `0` đệm đầu (`-v01`, `-v02` thay vì chữ `final_sua_lai`).
- **Nguyên tắc 4:** Giữ nguyên đúng phần mở rộng gốc của từng tệp (`.csv`, `.txt`, `.md`).

### Bước 3: Lập bảng tra cứu Đường dẫn Tương đối & Tư vấn hệ thống lưu trữ

Bên trong thư mục `03-bao-cao-hoc-phan`, hãy tạo tệp mới tên là **`danh-muc-duong-dan.md`** và hoàn thành đầy đủ các nội dung kỹ thuật sau:

1. **Giả định vị trí đang đứng (Working Directory)** là ngay bên trong thư mục `03-bao-cao-hoc-phan`:
   - Viết **đường dẫn tuyệt đối** đầy đủ trên máy bạn dẫn tới tệp `2026-12-04-bang-diem-thuc-hanh.csv`.
   - Viết **đường dẫn tương đối** từ `03-bao-cao-hoc-phan` trỏ tới:
     - Tệp nằm cùng thư mục: `./bao-cao-cse122-v02.md`
     - Tệp dữ liệu ở nhánh `01-du-lieu-thuc-hanh`: `../01-du-lieu-thuc-hanh/2026-12-04-bang-diem-thuc-hanh.csv`
     - Tệp hướng dẫn cấu hình ở nhánh `04-tai-lieu-he-thong`: `../04-tai-lieu-he-thong/huong-dan-7zip-va-bien-path.txt`
2. **Tư vấn cấu hình lưu trữ & phần mềm cho nhóm đồ án** (trả lời ngắn gọn 5–7 dòng ngay trong tệp `danh-muc-duong-dan.md`):
   - Nhóm nghiên cứu dùng chung một ổ SSD gắn ngoài dung lượng `1 TB` để chép video thuyết trình đồ án nặng `12 GB/tệp` qua lại giữa máy trạm **Windows 11** và laptop **MacBook Pro**. Cần định dạng ổ SSD ngoài này theo chuẩn nào (`FAT32`, `NTFS` hay `exFAT`)? Giải thích vì sao 2 chuẩn còn lại gây bất tiện.
   - Nêu ngắn gọn cách kiểm tra danh sách thư mục trong biến môi trường `PATH` trên máy bạn và cách gỡ bỏ sạch một phần mềm không còn sử dụng qua trình *Installed apps* thay vì xóa Shortcut.

### Bước 4: Đóng gói sao lưu chuẩn `.zip` và kiểm tra khôi phục

1. Chụp 01 ảnh màn hình cửa sổ File Explorer / Finder thể hiện rõ cấu trúc thư mục `HocTap_CSE122_<MSSV>` và các tệp đã hiện đầy đủ phần mở rộng (`.csv`, `.md`, `.txt`), lưu ảnh tên `minh-chung-cay-thu-muc.png` đặt ngay ở gốc thư mục `HocTap_CSE122_<MSSV>`.
2. Đóng gói nén không mất dữ liệu (*Lossless*):
   - **Trên Windows:** Nhấp chuột phải vào thư mục `HocTap_CSE122_<MSSV>` -> chọn **Compress to -> ZIP file** (hoặc **Send to -> Compressed (zipped) folder**, hoặc dùng phần mềm mã nguồn mở **7-Zip -> Add to archive... -> Archive format: `zip`**).
   - **Trên macOS:** Nhấp chuột phải vào thư mục -> chọn **Compress "HocTap_CSE122_<MSSV>"**.
3. **Bước kiểm thử bắt buộc trước khi nộp:** Mở thử tệp `.zip` vừa tạo (hoặc giải nén thử ra một thư mục nháp khác) để chắc chắn cả 4 thư mục con và toàn bộ tệp văn bản bên trong đều mở đọc bình thường, không bị rỗng.

> [!TIP]
> Khi nén thư mục nộp bài, hãy nhấp chuột phải nén **thư mục gốc `HocTap_CSE122_<MSSV>`** sao cho khi giảng viên giải nén ra sẽ thu được 1 thư mục gọn gàng duy nhất, tránh bôi chọn rời rạc hàng chục tệp làm bung lộn xộn ra màn hình máy người nhận.

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

### Thang điểm đánh giá (Rubric 10 điểm)

| Tiêu chí đánh giá | Trọng số | Yêu cầu đạt điểm tối đa |
| :--- | :---: | :--- |
| **1. Bật hiển thị đuôi tệp & Loại bỏ tệp giả mạo** | **2 điểm** | Ảnh chụp minh chứng chứng minh đã bật *File name extensions*; tệp giả mạo `.pdf.bat` đã được phát hiện và loại bỏ khỏi thư mục chính thức. |
| **2. Cấu trúc cây thư mục & Chuẩn hóa tên ISO-8601** | **3 điểm** | Đúng 4 nhánh thư mục đánh số `01-`..`04-`; toàn bộ tên tệp tuân thủ chuẩn không dấu, `kebab-case`, ngày tháng `YYYY-MM-DD` và đánh phiên bản `v01`/`v02`. |
| **3. Chính xác Đường dẫn & Tư vấn hệ thống lưu trữ** | **3 điểm** | Tệp `danh-muc-duong-dan.md` viết đúng đường dẫn tuyệt đối và 3 đường dẫn tương đối (`.` và `..`), giải thích đúng lý do chọn `exFAT` và quy trình gỡ sạch phần mềm / biến `PATH`. |
| **4. Đóng gói `.zip` nguyên vẹn đúng quy cách** | **2 điểm** | Tệp nén `.zip` giải nén không lỗi, giữ nguyên phân cấp thư mục, đặt tên đúng mẫu. |
| **TỔNG CỘNG** | **10 điểm** | Đạt tối thiểu **7/10 điểm** để hoàn thành bài thực hành `TH-OS02`. |

### Quy cách đặt tên minh chứng nộp bài
Nộp duy nhất 01 tệp nén định dạng `.zip` lên cổng học tập với tên chính xác:
**`CSE122_TH-OS02_<MSSV>.zip`** (bên trong chứa trọn vẹn thư mục `HocTap_CSE122_<MSSV>` cùng ảnh chụp minh chứng và các tệp đã chuẩn hóa).

---

## Bài tập mở rộng (Nâng cao)

1. **Thực nghiệm tỷ lệ nén `.zip` vs `.7z` và bảo mật AES-256:** Nếu máy tính có cài đặt phần mềm mã nguồn mở **7-Zip**, hãy thử nén cùng một thư mục chứa nhiều tệp văn bản lớn ở hai định dạng `.zip` và `.7z` (thuật toán `LZMA2`), ghi nhận tỷ lệ chênh lệch dung lượng sau nén. Thử tạo một bản sao lưu riêng có đặt mật khẩu với tùy chọn **Encrypt file names** (mã hóa chuẩn `AES-256`) để hiểu cách bảo vệ dữ liệu nhạy cảm khi gửi qua Internet.
2. **Chiến lược sao lưu 3-2-1:** Tìm hiểu và viết thêm 3 gạch đầu dòng vào cuối tệp báo cáo đề xuất áp dụng quy tắc sao lưu **3-2-1** (3 bản dữ liệu, trên 2 phương tiện lưu trữ khác nhau, trong đó có 1 bản lưu ngoài vị trí làm việc / trên đám mây) cho kho đồ án và tài liệu học tập đại học của bạn.
