---
id: TH-OS02
course: CSE122
chapterId: ch2
lessonId: ch2-04
chapter_title: "Hệ điều hành & Máy tính"
ocean_layer: "TẦNG 2 • ÁNH SÁNG YẾU"
depth_range: "200–1.000m"
depth: "750m"
title: "Tổ chức cây thư mục và quản lý tệp tin khoa học"
duration: "35 phút"
difficulty: "Trung bình"
related_lessons: [ch2-04, ch2-06]
type: "bai-thuc-hanh"
---

# Thực hành TH-OS02: Tổ chức cây thư mục và quản lý tệp tin khoa học

🤿 **NHIỆM VỤ THÁM HIỂM • TẦNG 2: ÁNH SÁNG YẾU (200–1.000m)** | Chương 2 • Hệ điều hành & Máy tính  
⏱️ **Thời lượng:** 35 phút | 🌊 **Độ sâu nhiệm vụ:** 750m | 🛠️ **Công cụ:** File Explorer / Finder, Trình soạn thảo văn bản, Công cụ nén `.zip` / 7-Zip | 🔗 **Bài học liên quan:** `ch2-04`, `ch2-06`

---

## Bối cảnh nhiệm vụ đại dương

Ở độ sâu **`750m`**, robot thu mẫu của tàu lặn vừa gửi về khoang dữ liệu một lô tệp tin vô cùng hỗn độn do các thực tập sinh ca trước lưu vội trên màn hình nền: tên tệp tiếng Việt có dấu lẫn lộn khoảng trắng, cách viết ngày tháng kiểu `2/12` và `12-2` gây nhầm lẫn tháng với ngày, các phiên bản `bao cao final (2) sua lai that su cuoi.txt` chồng chéo, thậm chí xuất hiện một tệp đáng ngờ mang tên `so-do-khoang-tau.pdf.bat` bị ẩn mất đuôi thực thi!

Nhiệm vụ của bạn là đóng vai **Quản trị viên Kho Lưu trữ Hải dương học**: bật hiển thị phần mở rộng tệp để loại bỏ tệp giả mạo nguy hiểm, thiết kế lại cây thư mục phân cấp chuẩn mực, chuẩn hóa toàn bộ tên tệp theo quy ước quốc tế **ISO-8601 (`YYYY-MM-DD`) không dấu**, lập danh mục đường dẫn tương đối và đóng gói sao lưu chuẩn `.zip`.

## Mục tiêu thực hành

Sau khi hoàn thành nhiệm vụ thực hành này, người học có thể:
1. Bật chế độ hiển thị phần mở rộng tệp (*File name extensions*) trên hệ điều hành để nhận diện chính xác loại tệp và phát hiện bẫy đuôi tệp kép (`.pdf.bat` / `.pdf.exe`).
2. Thiết kế và xây dựng cây thư mục phân cấp 3 tầng rõ ràng, tách biệt giữa dữ liệu thô, hình ảnh mẫu vật, báo cáo phân tích và bản lưu trữ.
3. Áp dụng quy tắc đặt tên tệp khoa học: **chữ thường không dấu, nối bằng dấu gạch ngang `-` (*kebab-case*), ngày tháng chuẩn ISO-8601 `YYYY-MM-DD` và hậu tố phiên bản `v01`, `v02`** giúp máy tính tự động sắp xếp đúng thứ tự thời gian.
4. Viết chính xác đường dẫn tuyệt đối, đường dẫn tương đối (`.` và `..`), đồng thời đóng gói và kiểm tra tính toàn vẹn của gói sao lưu `.zip`.

---

## Dữ liệu & Chuẩn bị đầu vào

Trước khi sắp xếp, hãy mô phỏng "khoang dữ liệu lộn xộn ban đầu" ngay trên máy của bạn. Tạo một thư mục tạm tên `Khoang_Tam_750m` trong `Documents`, sau đó tạo **7 tệp văn bản mẫu** mang tên y hệt bảng dưới đây (có thể chứa 1–2 dòng chữ mô tả ngắn bên trong mỗi tệp):

| STT | Tên tệp gốc đang bị lộn xộn trong `Khoang_Tam_750m` | Nội dung / Bản chất thực tế của tệp |
| :---: | :--- | :--- |
| 1 | `Nhật ký nhiệt độ ngày 4 tháng 12 năm 2026.csv` | Dữ liệu cảm biến nhiệt độ thu ngày `04/12/2026` |
| 2 | `Do ap suat 15-11-2026.csv` | Dữ liệu cảm biến áp suất thu ngày `15/11/2026` |
| 3 | `Ảnh sứa phát quang mẫu số 1.txt` *(mô phỏng metadata ảnh)* | Hồ sơ mô tả mẫu vật sứa phát quang mã `SPQ01` ngày `04/12/2026` |
| 4 | `Báo cáo tổng hợp tầng ánh sáng yếu bản nháp.md` | Báo cáo phân tích phiên bản nháp đầu tiên (`v01`) |
| 5 | `Báo cáo tổng hợp tầng ánh sáng yếu FINAL sửa lần cuối (2).md` | Báo cáo phân tích phiên bản hoàn chỉnh (`v02`) |
| 6 | `ghi chu cai dat phan mem 7zip va bien PATH.txt` | Tài liệu hướng dẫn cấu hình công cụ hệ thống cho trạm lặn |
| 7 | `so-do-khoang-tau.pdf.bat` | **Tệp kịch bản dòng lệnh giả mạo tài liệu PDF** (chỉ chứa dòng chữ `REM Tep mo phong canh bao bao mat - KHONG CHAY` để an toàn tuyệt đối) |

---

## Hướng dẫn thực hiện từng bước

### Bước 1: Kích hoạt "Kính quét đuôi tệp" và cách ly tệp giả mạo

1. **Bật hiển thị phần mở rộng tệp:**
   - **Trên Windows 11:** Mở **File Explorer** (`Win + E`) -> chọn menu **View** trên thanh công cụ -> trỏ vào **Show** -> tích chọn **File name extensions** (trên Windows 10 vào thẻ **View** trên dải Ribbon -> tích ô **File name extensions**).
   - **Trên macOS:** Mở **Finder** -> chọn menu **Finder -> Settings... (Preferences)** -> thẻ **Advanced** -> tích chọn **Show all filename extensions**.
2. Quay lại thư mục `Khoang_Tam_750m` vừa chuẩn bị: Quan sát tệp số 7 (`so-do-khoang-tau.pdf.bat`). Khi bật hiển thị đuôi tệp, bạn thấy rõ phần mở rộng thực sự đứng sau dấu chấm cuối cùng là **`.bat`** (*Windows Batch Script*), hoàn toàn không phải tài liệu `.pdf`!
3. **Xử lý an toàn:** Xóa bỏ tệp giả mạo `so-do-khoang-tau.pdf.bat` và ghi nhận phát hiện này vào tệp nhật ký danh mục ở Bước 3.

> [!IMPORTANT]
> Hãy giữ tùy chọn **Show file name extensions** luôn bật vĩnh viễn trên máy tính cá nhân của bạn sau bài thực hành này — đó là lớp phòng thủ trực quan đơn giản nhưng hiệu quả nhất trước các tệp đính kèm giả mạo qua email và tin nhắn!

### Bước 2: Thiết kế cây thư mục chuẩn hóa và đặt lại tên theo chuẩn ISO-8601

Tại thư mục `Documents`, tạo thư mục gốc của kho lưu trữ mang tên **`TramLuuTru_750m_<MSSV>`** với cấu trúc cây phân cấp 4 nhánh con được đánh số thứ tự đầu mục (`01-`, `02-`...) để cố định trật tự hiển thị trên mọi hệ điều hành:

```mermaid
flowchart TD
    Root["TramLuuTru_750m_MSSV"] --> D1["01-du-lieu-cam-bien"]
    Root --> D2["02-ho-so-mau-vat"]
    Root --> D3["03-bao-cao-phan-tich"]
    Root --> D4["04-tai-lieu-he-thong"]
    
    D1 --> F1["2026-11-15-cam-bien-ap-suat-750m.csv"]
    D1 --> F2["2026-12-04-cam-bien-nhiet-do-750m.csv"]
    D2 --> F3["2026-12-04-mau-sua-phat-quang-spq01.txt"]
    D3 --> F4["bao-cao-tang-anh-sang-yeu-v01.md"]
    D3 --> F5["bao-cao-tang-anh-sang-yeu-v02.md"]
    D3 --> F6["danh-muc-duong-dan.md"]
    D4 --> F7["huong-dan-7zip-va-bien-path.txt"]
```

Hãy di chuyển 6 tệp hợp lệ từ `Khoang_Tam_750m` sang đúng 4 thư mục con tương ứng và **đổi tên (`F2` trên Windows / `Enter` trên macOS)** theo đúng 4 nguyên tắc vàng:
- **Nguyên tắc 1:** Chỉ dùng chữ cái Latin không dấu (`a-z`), chữ số (`0-9`) và dấu gạch ngang `-` (không dùng khoảng trắng hay ký tự đặc biệt `/ \ : * ? " < > |` để tránh lỗi khi đưa lên dòng lệnh CLI hoặc máy chủ web).
- **Nguyên tắc 2:** Ngày tháng đứng đầu luôn viết theo chuẩn **ISO-8601 `YYYY-MM-DD`** (ví dụ `2026-11-15` tự động xếp đứng trước `2026-12-04` khi sắp xếp theo bảng chữ cái!).
- **Nguyên tắc 3:** Quản lý phiên bản bằng hậu tố có số `0` đệm đầu (`-v01`, `-v02` thay vì chữ `final_sua_lai`).
- **Nguyên tắc 4:** Giữ nguyên đúng phần mở rộng gốc của từng tệp (`.csv`, `.txt`, `.md`).

### Bước 3: Lập bảng tra cứu Đường dẫn Tương đối & Hệ thống lưu trữ

Bên trong thư mục `03-bao-cao-phan-tich`, hãy tạo tệp mới tên là **`danh-muc-duong-dan.md`** và hoàn thành đầy đủ các nội dung kỹ thuật sau:

1. **Giả định vị trí đang đứng (Working Directory)** là ngay bên trong thư mục `03-bao-cao-phan-tich`:
   - Viết **đường dẫn tuyệt đối** đầy đủ trên máy bạn dẫn tới tệp `2026-12-04-cam-bien-nhiet-do-750m.csv`.
   - Viết **đường dẫn tương đối** từ `03-bao-cao-phan-tich` trỏ tới:
     - Tệp nằm cùng thư mục: `./bao-cao-tang-anh-sang-yeu-v02.md`
     - Tệp dữ liệu nhiệt độ ở nhánh `01-du-lieu-cam-bien`: `../01-du-lieu-cam-bien/2026-12-04-cam-bien-nhiet-do-750m.csv`
     - Tệp hướng dẫn cấu hình ở nhánh `04-tai-lieu-he-thong`: `../04-tai-lieu-he-thong/huong-dan-7zip-va-bien-path.txt`
2. **Tư vấn cấu hình lưu trữ & phần mềm cho đoàn thám hiểm** (trả lời ngắn gọn 5–7 dòng ngay trong tệp `danh-muc-duong-dan.md`):
   - Đoàn nghiên cứu dùng chung một ổ SSD gắn ngoài dung lượng `1 TB` để chép video quay tàu lặn nặng `12 GB/tệp` qua lại giữa máy trạm **Windows 11** và laptop **MacBook Pro**. Cần định dạng ổ SSD ngoài này theo chuẩn nào (`FAT32`, `NTFS` hay `exFAT`)? Giải thích vì sao 2 chuẩn còn lại gây bất tiện.
   - Nêu ngắn gọn cách kiểm tra danh sách thư mục trong biến môi trường `PATH` trên máy bạn và cách gỡ bỏ sạch một phần mềm không còn sử dụng qua trình *Installed apps* thay vì xóa Shortcut.

### Bước 4: Đóng gói sao lưu chuẩn `.zip` và kiểm tra khôi phục

1. Chụp 01 ảnh màn hình cửa sổ File Explorer / Finder thể hiện rõ cấu trúc thư mục `TramLuuTru_750m_<MSSV>` và các tệp đã hiện đầy đủ phần mở rộng (`.csv`, `.md`, `.txt`), lưu ảnh tên `minh-chung-cay-thu-muc-750m.png` đặt ngay ở gốc thư mục `TramLuuTru_750m_<MSSV>`.
2. Đóng gói nén không mất dữ liệu (*Lossless*):
   - **Trên Windows:** Nhấp chuột phải vào thư mục `TramLuuTru_750m_<MSSV>` -> chọn **Compress to -> ZIP file** (hoặc **Send to -> Compressed (zipped) folder**, hoặc dùng phần mềm mã nguồn mở **7-Zip -> Add to archive... -> Archive format: `zip`**).
   - **Trên macOS:** Nhấp chuột phải vào thư mục -> chọn **Compress "TramLuuTru_750m_<MSSV>"**.
3. **Bước kiểm thử bắt buộc trước khi nộp:** Mở thử tệp `.zip` vừa tạo (hoặc giải nén thử ra một thư mục nháp khác) để chắc chắn cả 4 thư mục con và toàn bộ tệp văn bản bên trong đều mở đọc bình thường, không bị rỗng!

> [!TIP]
> Khi nén thư mục nộp bài, hãy nhấp chuột phải nén **thư mục gốc `TramLuuTru_750m_<MSSV>`** sao cho khi người chấm giải nén ra sẽ thu được 1 thư mục gọn gàng duy nhất, tránh bôi chọn rời rạc hàng chục tệp làm bung lộn xộn ra màn hình máy người nhận!

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

### Thang điểm đánh giá (Rubric 10 điểm)

| Tiêu chí đánh giá | Trọng số | Yêu cầu đạt điểm tối đa |
| :--- | :---: | :--- |
| **1. Bật hiển thị đuôi tệp & Loại bỏ tệp giả mạo** | **2 điểm** | Ảnh chụp minh chứng chứng minh đã bật *File name extensions*; tệp giả mạo `.pdf.bat` đã được phát hiện và loại bỏ khỏi kho lưu trữ chính thức. |
| **2. Cấu trúc cây thư mục & Chuẩn hóa tên ISO-8601** | **3 điểm** | Đúng 4 nhánh thư mục đánh số `01-`..`04-`; toàn bộ tên tệp tuân thủ chuẩn không dấu, `kebab-case`, ngày tháng `YYYY-MM-DD` và đánh phiên bản `v01`/`v02`. |
| **3. Chính xác Đường dẫn & Tư vấn hệ thống lưu trữ** | **3 điểm** | Tệp `danh-muc-duong-dan.md` viết đúng đường dẫn tuyệt đối và 3 đường dẫn tương đối (`.` và `..`), giải thích đúng lý do chọn `exFAT` và quy trình gỡ sạch phần mềm / biến `PATH`. |
| **4. Đóng gói `.zip` nguyên vẹn đúng quy cách** | **2 điểm** | Tệp nén `.zip` giải nén không lỗi, giữ nguyên phân cấp thư mục, đặt tên đúng mẫu. |
| **TỔNG CỘNG** | **10 điểm** | Đạt tối thiểu **7/10 điểm** để vượt qua trạm nhiệm vụ `750m`. |

### Quy cách đặt tên minh chứng nộp bài
Nộp duy nhất 01 tệp nén định dạng `.zip` lên cổng TinHocPortal với tên chính xác:
**`CSE122_TH-OS02_<MSSV>.zip`** (bên trong chứa trọn vẹn thư mục `TramLuuTru_750m_<MSSV>` cùng ảnh chụp minh chứng và các tệp đã chuẩn hóa).

---

## Thử thách lặn sâu hơn (Nâng cao)

1. **Thực nghiệm tỷ lệ nén `.zip` vs `.7z` và bảo mật AES-256:** Nếu máy tính có cài đặt phần mềm mã nguồn mở **7-Zip**, hãy thử nén cùng một thư mục chứa nhiều tệp văn bản lớn ở hai định dạng `.zip` và `.7z` (thuật toán `LZMA2`), ghi nhận tỷ lệ chênh lệch dung lượng sau nén. Thử tạo một bản sao lưu riêng có đặt mật khẩu với tùy chọn **Encrypt file names** (mã hóa chuẩn `AES-256`) để hiểu cách bảo vệ dữ liệu nhạy cảm khi gửi qua Internet.
2. **Chiến lược sao lưu 3-2-1:** Tìm hiểu và viết thêm 3 gạch đầu dòng vào cuối tệp báo cáo đề xuất áp dụng quy tắc sao lưu vàng **3-2-1** (3 bản dữ liệu, trên 2 phương tiện lưu trữ khác nhau, trong đó có 1 bản lưu ngoài trạm / trên đám mây) cho dữ liệu nghiên cứu của tàu lặn.
