# GIÁO ÁN & NỘI DUNG BÀI GIẢNG CHƯƠNG 1 – TIN HỌC ĐẠI CƯƠNG (CSE122)

- **Hệ thống:** TinHocPortal – Chủ đề *Khám phá 5 Tầng Đại Dương*
- **Chương 1:** Hệ điều hành & Tin học cơ bản
- **Tầng đại dương:** ☀️ **Tầng Mặt Trời (Sunlight Zone: `0m – 200m`)**
- **Đối tượng:** Sinh viên năm nhất các ngành (kể cả người mới bắt đầu dùng máy tính)
- **Tổng thời lượng:** 6 bài giảng (~70 phút lý thuyết + thực hành ngắn) + 1 Trận Đấu Boss cuối chương (*Cá Mập Trắng Lớn – 20 câu, đạt > 40% để qua Chương 2*)

---

## BÀI 1 (`C1-B1` • `0m – 35m` • 10 phút)
### Tổng quan máy tính: Phần cứng, Phần mềm & Đơn vị dữ liệu

#### 1. Mục tiêu bài học
- Phân biệt được **Phần cứng (Hardware)** và **Phần mềm (Software)**.
- Hiểu rõ vai trò 4 bộ phận cốt lõi: `CPU`, `RAM`, `Ổ cứng (SSD/HDD)`, thiết bị `Nhập / Xuất`.
- Quy đổi thành thạo các đơn vị dữ liệu: `Bit → Byte → KB → MB → GB → TB`.

#### 2. Nội dung lý thuyết trọng tâm
1. **Ví dụ dễ hiểu (So sánh với bàn làm việc):**
   - **CPU (Bộ xử lý trung tâm):** Giống như *bộ não của bạn* — đọc đề, tính toán và điều khiển mọi việc.
   - **RAM (Bộ nhớ tạm):** Giống như *mặt bàn làm việc* — bàn càng rộng (8GB / 16GB), mở được càng nhiều tài liệu cùng lúc mà không bị chậm. Nhưng **khi tắt máy (dọn bàn), mọi thứ trên RAM sẽ mất sạch**.
   - **Ổ cứng (SSD / HDD):** Giống như *tủ hồ sơ* — lưu tài liệu lâu dài, tắt máy mở lại vẫn còn nguyên.
2. **Thiết bị Nhập (Input) vs Thiết bị Xuất (Output):**
   | Nhóm thiết bị | Công dụng | Ví dụ quen thuộc |
   | :--- | :--- | :--- |
   | **Thiết bị Nhập (Input)** | Đưa dữ liệu/lệnh *vào* máy tính | Bàn phím, chuột, micro, webcam, máy quét (scanner) |
   | **Thiết bị Xuất (Output)** | Hiển thị/xuất kết quả *ra* cho người dùng | Màn hình, loa, tai nghe, máy in, máy chiếu |
3. **Thang đo dung lượng dữ liệu (Hệ nhị phân):**
   - `1 Bit` = đơn vị nhỏ nhất (`0` hoặc `1`).
   - `1 Byte = 8 Bit` (lưu được khoảng 1 ký tự chữ cái tiếng Anh).
   - `1 KB = 1024 Byte` • `1 MB = 1024 KB` • `1 GB = 1024 MB` • `1 TB = 1024 GB`.

#### 3. Minh họa thao tác trực quan (Hoạt ảnh Menu & Phím tắt)
- `Win + Pause` → Mở nhanh **System Properties** xem máy mình đang dùng CPU gì, RAM mấy GB.
- `Ctrl + Shift + Esc` → Mở **Task Manager → tab Performance** quan sát CPU/RAM chạy trực tiếp.
- `Win + I` → Mở **Settings → System → Storage** kiểm tra dung lượng ổ cứng còn trống.

#### 4. Lỗi hay gặp & Mẹo nhớ
- **Lỗi hay gặp:** Nhầm lẫn RAM với dung lượng ổ cứng (hỏi *"máy em RAM 512GB"* → thực chất là **SSD 512GB**, RAM thường 8GB hoặc 16GB).
- **Mẹo nhớ:** *"RAM nhớ tạm, mất điện là tan; SSD lưu tủ, ngủ dậy vẫn còn."*

#### 5. Câu hỏi củng cố & Thực hành 3 phút
- **Câu hỏi:** Bộ nhớ nào bị mất hết dữ liệu khi tắt nguồn máy tính? → **Đáp án: RAM.**
- **Thực hành:** Bấm `Win + I` → vào `System → About` và ghi lại tên CPU, dung lượng RAM máy tính của bạn vào Sổ tay Nhật ký Lặn.

---

## BÀI 2 (`C1-B2` • `35m – 70m` • 12 phút)
### Làm quen Hệ điều hành Windows & Quản lý đa cửa sổ

#### 1. Mục tiêu bài học
- Hiểu vai trò của **Hệ điều hành (Operating System)** và phân biệt hệ điều hành thương mại với mã nguồn mở.
- Làm chủ thanh Taskbar, Start Menu và thao tác chuyển đổi / chia đôi cửa sổ khi học online.

#### 2. Nội dung lý thuyết trọng tâm
1. **Hệ điều hành là gì?** Là phần mềm nền tảng chạy đầu tiên khi bật máy, đóng vai trò *người quản gia* kết nối phần cứng với phần mềm ứng dụng (Word, Chrome, Zalo...).
2. **3 hệ điều hành máy tính phổ biến:**
   - **Windows (Microsoft):** Phổ biến nhất tại Việt Nam và môi trường văn phòng (thương mại).
   - **macOS (Apple):** Chạy trên máy tính MacBook / iMac (thương mại).
   - **Linux (Ubuntu, Fedora...):** **Mã nguồn mở (Open Source)**, miễn phí, rất phổ biến trên máy chủ và lập trình.
3. **Thao tác đa cửa sổ cho sinh viên:** Chia đôi màn hình (trái mở bài giảng TinHocPortal, phải mở Word/Excel để làm theo mà không cần đóng mở liên tục).

#### 3. Minh họa thao tác trực quan (Hoạt ảnh Menu & Phím tắt)
- `Alt + Tab` → Chuyển nhanh giữa các cửa sổ ứng dụng đang mở.
- `Win + Mũi tên Trái / Phải` → **Ghim chia đôi màn hình (Snap Windows)** cực tiện khi vừa học vừa thực hành.
- `Win + D` → Thu nhỏ tất cả cửa sổ để hiện nhanh màn hình Desktop.
- `Alt + F4` → Đóng nhanh ứng dụng hiện tại.
- `Win + L` → Khóa màn hình ngay lập tức khi đứng dậy khỏi bàn học/phòng máy.

#### 4. Lỗi hay gặp & Mẹo nhớ
- **Lỗi hay gặp:** Mở quá nhiều cửa sổ rồi bấm nhầm dấu `X` tắt mất bài đang làm dở thay vì bấm nút thu nhỏ `-`.
- **Mẹo nhớ:** `Win + L` = **L**ock (Khóa máy); `Win + D` = **D**esktop.

#### 5. Câu hỏi củng cố & Thực hành 3 phút
- **Câu hỏi:** Hệ điều hành nào sau đây là phần mềm mã nguồn mở miễn phí? → **Đáp án: Linux (Ubuntu).**
- **Thực hành:** Mở 2 cửa sổ (Trình duyệt + Notepad), bấm `Win + ←` và `Win + →` để xếp song song hai bên màn hình.

---

## BÀI 3 (`C1-B3` • `70m – 110m` • 15 phút)
### Quản lý Tệp tin, Thư mục & Quy tắc đặt tên chuẩn

#### 1. Mục tiêu bài học
- Đọc hiểu cấu trúc cây thư mục và đường dẫn trên Windows (`C:\`, `D:\`).
- Phân biệt các phần mở rộng tệp (đuôi tệp) phổ biến.
- Đặt tên tệp khoa học, không vi phạm 9 ký tự cấm của Windows.

#### 2. Nội dung lý thuyết trọng tâm
1. **Tệp tin (File) & Thư mục (Folder):**
   - **Thư mục** giống như *chiếc cặp / ngăn tủ*; **Tệp tin** giống như *tờ giấy tài liệu* nằm bên trong.
   - **Thư mục gốc ổ C** ký hiệu là `C:\`. Ví dụ đường dẫn chuẩn: `D:\CSE122\Chuong1\BaiTap1.docx`.
2. **9 ký tự BỊ CẤM trong tên tệp Windows:**
   - `\  /  :  *  ?  "  <  >  |`
   - Quy tắc đặt tên chuyên nghiệp: **Không dấu tiếng Việt, dùng dấu gạch dưới `_` hoặc gạch ngang `-`**, ghi rõ mã sinh viên (VD: `CSE122_NguyenMinhAn_BT1.docx`).
3. **Bảng nhận diện đuôi tệp thường gặp:**
   | Đuôi tệp | Loại nội dung | Phần mềm mở phổ biến |
   | :--- | :--- | :--- |
   | `.docx` | Văn bản soạn thảo | Microsoft Word |
   | `.xlsx` | Bảng tính | Microsoft Excel |
   | `.pptx` | Bài thuyết trình | Microsoft PowerPoint |
   | `.pdf` | Tài liệu cố định bố cục (nộp báo cáo) | Trình duyệt / Adobe Reader |
   | `.zip` / `.rar` | Tệp nén chứa nhiều tệp/thư mục | Windows Explorer / WinRAR |
   | `.jpg` / `.png` | Hình ảnh | Photos |
   | `.exe` | Tệp cài đặt / chạy chương trình Windows | Chạy trực tiếp *(cẩn trọng virus!)* |

#### 3. Minh họa thao tác trực quan (Hoạt ảnh Menu & Phím tắt)
- `Win + E` → Mở nhanh **File Explorer**.
- `Ctrl + Shift + N` → Tạo ngay một **Thư mục mới (New Folder)**.
- `F2` → **Đổi tên (Rename)** nhanh tệp/thư mục đang chọn.
- `Delete` vs `Shift + Delete` → `Delete` đưa vào Thùng rác (có thể khôi phục); **`Shift + Delete` xóa vĩnh viễn không qua Thùng rác**.

#### 4. Lỗi hay gặp & Mẹo nhớ
- **Lỗi hay gặp:** Lưu mọi bài tập bừa bãi ngoài màn hình Desktop hoặc trong `Downloads` đến lúc nộp bài không tìm thấy; đặt tên `baocao_final_final2.docx`.
- **Mẹo nhớ:** Bật tùy chọn **View → Show → File name extensions** trong File Explorer để luôn nhìn thấy đuôi tệp thật.

#### 5. Câu hỏi củng cố & Thực hành 5 phút
- **Câu hỏi:** Khi nhấn `Shift + Delete` trên một tệp tin, tệp đó có vào Thùng rác không? → **Đáp án: Không, tệp bị xóa vĩnh viễn.**
- **Thực hành:** Bấm `Win + E`, vào ổ `D:\`, tạo cấu trúc `CSE122\Chuong1` bằng `Ctrl + Shift + N` và đổi tên bằng `F2`.

---

## BÀI 4 (`C1-B4` • `110m – 140m` • 10 phút)
### Bộ phím tắt vàng: Sao chép, Tìm kiếm & Hoàn tác

#### 1. Mục tiêu bài học
- Thuộc lòng và sử dụng phản xạ 8 phím tắt dùng chung cho mọi phần mềm văn phòng và trình duyệt.
- Biết cách sửa sai ngay lập tức bằng `Ctrl + Z` khi thao tác nhầm.

#### 2. Nội dung lý thuyết trọng tâm
| Phím tắt | Ý nghĩa tiếng Anh | Tác dụng thực tế |
| :--- | :--- | :--- |
| `Ctrl + C` | **C**opy | Sao chép đối tượng vào bộ nhớ tạm (bản gốc vẫn còn) |
| `Ctrl + X` | Cut (hình cây kéo) | Cắt để di chuyển đối tượng sang chỗ khác |
| `Ctrl + V` | Paste | Dán đối tượng vừa Copy/Cut vào vị trí mới |
| `Ctrl + Z` | Undo | **Phím cứu sinh!** Hoàn tác bước vừa lỡ tay làm sai |
| `Ctrl + Y` | Redo | Làm lại bước vừa Undo |
| `Ctrl + A` | Select **A**ll | Chọn toàn bộ tệp hoặc toàn bộ văn bản |
| `Ctrl + S` | **S**ave | Lưu tài liệu đang soạn thảo |
| `Ctrl + F` | **F**ind | Tìm nhanh từ khóa trong trang web hoặc tài liệu dài |

#### 3. Minh họa thao tác trực quan (Hoạt ảnh Menu & Phím tắt)
- Trình diễn chuỗi **3 bước di chuyển tệp không cần kéo chuột**: chọn tệp → `Ctrl + X` → mở thư mục đích → `Ctrl + V` → lỡ nhầm thì `Ctrl + Z`.

#### 4. Lỗi hay gặp & Mẹo nhớ
- **Lỗi hay gặp:** Cắt (`Ctrl + X`) một thư mục lớn nhưng quên dán (`Ctrl + V`) rồi đi sao chép thứ khác (nhưng trên Windows tệp chỉ mất khi đã dán xong nên không sao; riêng trong Word chữ bị cắt sẽ mất nếu không dán hoặc không `Ctrl + Z`!).
- **Mẹo nhớ:** 4 phím hàng dưới bên trái bàn phím đi liền nhau: **`Z` (Hoàn tác) – `X` (Cắt) – `C` (Chép) – `V` (Dán)**.

#### 5. Câu hỏi củng cố & Thực hành 3 phút
- **Câu hỏi:** Phím tắt nào dùng để chọn toàn bộ tệp trong một thư mục? → **Đáp án: `Ctrl + A`.**

---

## BÀI 5 (`C1-B5` • `140m – 175m` • 12 phút)
### Công cụ tiện ích: Chụp màn hình, Nén tệp & Gõ tiếng Việt chuẩn

#### 1. Mục tiêu bài học
- Chụp ảnh minh chứng một vùng màn hình trong 2 giây bằng Snipping Tool.
- Nén thư mục bài tập thành tệp `.zip` và giải nén đúng cách.
- Thiết lập bộ gõ tiếng Việt bảng mã **Unicode** tránh lỗi font chữ.

#### 2. Nội dung lý thuyết trọng tâm
1. **Chụp ảnh màn hình tích hợp Windows:**
   - Nhấn `Win + Shift + S` → màn hình tối nhẹ → kéo chuột khoanh đúng vùng cần chụp → ảnh tự nằm sẵn trong Clipboard → mở Word/Zalo bấm `Ctrl + V` là dán ra ngay!
2. **Lịch sử Clipboard (`Win + V`):**
   - Bình thường `Ctrl + C` chỉ nhớ 1 mục gần nhất; bật `Win + V` giúp lưu tới 25 ảnh/đoạn chữ gần nhất cực tiện khi tổng hợp báo cáo.
3. **Nén tệp `.zip` khi nộp bài:**
   - Chọn thư mục bài tập → chuột phải → **Compress to ZIP file** (Windows 11) hoặc **Send to → Compressed (zipped) folder** (Windows 10).
4. **Quy tắc gõ tiếng Việt chuẩn đại học:**
   - Bộ gõ (UniKey / EVKey): luôn chọn **Bảng mã: Unicode** (tuyệt đối không dùng VNI Windows hay TCVN3 khi soạn báo cáo mới) và **Kiểu gõ: Telex** (hoặc VNI tùy thói quen).

#### 3. Minh họa thao tác trực quan (Hoạt ảnh Menu & Phím tắt)
- `Win + Shift + S` → Khoanh vùng chụp ảnh màn hình.
- `Win + V` → Mở bảng lịch sử Clipboard chọn lại nội dung đã copy trước đó.
- `Win + R` → Mở hộp thoại Run gõ `calc` (mở máy tính bỏ túi) hoặc `notepad`.

#### 4. Lỗi hay gặp & Mẹo nhớ
- **Lỗi hay gặp:** Quên giải nén tệp `.zip` mà bấm chạy thẳng file bên trong khiến đường dẫn ảnh/CSS bị lỗi.

#### 5. Câu hỏi củng cố & Thực hành 3 phút
- **Câu hỏi:** Tổ hợp phím nào mở công cụ chụp nhanh một vùng màn hình trên Windows 10/11? → **Đáp án: `Win + Shift + S`.**

---

## BÀI 6 (`C1-B6` • `175m – 200m` • 10 phút)
### Bảo trì cơ bản, Sao lưu dữ liệu & Chuẩn bị Đấu Boss Chương 1

#### 1. Mục tiêu bài học
- Biết cách tự xử lý khi một phần mềm bị treo (Not Responding) mà không cần rút nguồn máy tính.
- Hiểu nguyên tắc sao lưu dữ liệu (Backup) bảo vệ bài tập lớn.
- Hệ thống hóa kiến thức Chương 1 để vượt qua **Trùm cuối Tầng Mặt Trời: Cá Mập Trắng Lớn**.

#### 2. Nội dung lý thuyết trọng tâm
1. **Xử lý khi ứng dụng bị treo (đơ):**
   - Nhấn `Ctrl + Shift + Esc` mở **Task Manager** → tìm ứng dụng có dòng `Not Responding` → bấm nút **End Task** để tắt riêng ứng dụng đó (an toàn, không ảnh hưởng dữ liệu ứng dụng khác).
2. **Nguyên tắc sao lưu dữ liệu (Backup 3-2-1 rút gọn cho sinh viên):**
   - Không bao giờ lưu bài tập lớn ở **duy nhất 1 nơi** (ổ cứng máy tính có thể hỏng bất ngờ).
   - Luôn đồng bộ thêm 1 bản lên **Đám mây (Google Drive / OneDrive / GitHub)** hoặc USB định kỳ sau mỗi buổi làm.
3. **Thể lệ Đấu Boss cuối Chương 1 (`student-quiz.html`):**
   - **Hình thức:** Minigame Câu Cá **Cá Mập Trắng Lớn** (20 câu trắc nghiệm tổng hợp Bài 1 → Bài 6).
   - **Điều kiện qua Chương 2:** Đạt **trên 40%** (từ **9/20 câu đúng** trở lên).
   - **Thang 4 bậc xếp loại:**
     - 🏆 **Xuất sắc:** `90% – 100%` (`18–20 câu`)
     - 🦈 **Hoàn hảo:** `75% – 85%` (`15–17 câu`)
     - 🎖️ **Tốt:** `60% – 70%` (`12–14 câu`)
     - ✅ **Hoàn thành:** `45% – 55%` (`9–11 câu`)
     - 🌊 **Chưa đạt:** `≤ 40%` (`0–8 câu`) — xem lại giải thích và thử câu lại.

#### 3. Câu hỏi củng cố
- **Câu hỏi:** Công cụ nào trên Windows giúp xem mức sử dụng CPU/RAM và buộc đóng ứng dụng bị treo? → **Đáp án: Task Manager (`Ctrl + Shift + Esc`).**
