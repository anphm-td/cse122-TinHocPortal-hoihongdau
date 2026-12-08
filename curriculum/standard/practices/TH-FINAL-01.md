---
id: TH-FINAL-01
course: CSE122
chapterId: capstone
title: "Dự án Capstone • Hồ sơ Năng lực Sẵn sàng Công sở Số (Day-1 Workplace Portfolio)"
duration: "90 phút"
difficulty: "Tổng hợp liên chương (CLO1–CLO5)"
related_lessons: ["ch1-03", "ch1-06", "ch1-08", "ch1-09", "ch1-10", "ch1-11", "ch1-12", "ch2-05", "ch3-05", "ch3-07", "ch4-04", "ch4-05", "ch4-06", "ch5-02", "ch5-05", "ch5-06"]
type: "capstone"
---

# Dự án Capstone TH-FINAL-01: Hồ sơ Năng lực Sẵn sàng Công sở Số (Day-1 Workplace Portfolio)

**Học phần:** CSE122 – Tin học đại cương | **Thời lượng:** 90 phút | **Trọng số đánh giá:** 40% điểm thi tổng kết cuối kỳ (Thang 10.0 điểm) | **Phạm vi:** Liên thông trọn vẹn 5 Chương (CLO1–CLO5)

---

## Bối cảnh dự án thực tế

Chúc mừng bạn đã đi tới chặng tổng hợp cuối cùng của học phần CSE122. Trong dự án Capstone này, bạn vào vai **Nhân sự Phân tích & Vận hành Số mới nhận việc (*Day-1 Analyst*)** tại Trung tâm Đào tạo và Chuyển đổi Số. Ngay tuần đầu tiên, Giám đốc Dự án giao cho bạn xây dựng **01 Bộ Hồ sơ Năng lực Hoàn chỉnh (`Day-1 Workplace Portfolio`)** giải quyết đồng thời bài toán dữ liệu thực tế từ đầu đến cuối:

1. **Tầng Văn phòng & Phân tích Dữ liệu (Chương 1):** Làm sạch tập dữ liệu học vụ – đào tạo thô còn nhiều lỗi nhập liệu, chuẩn hóa bằng bảng Excel (`Ctrl+T`), tra cứu xếp loại bằng **`XLOOKUP`**, dựng **KPI Dashboard** (PivotTable + Slicer + Biểu đồ), biên tập **Báo cáo Word chuẩn Heading Styles & xuất PDF sạch siêu dữ liệu** qua *Document Inspector*, kèm **03 trang Slide trình bày chuẩn Action Title (SCQA)**.
2. **Tầng Hệ thống, Mạng, Giao tiếp & An toàn AI (Chương 2–3–4):** Tự động hóa cây thư mục dự án bằng **CLI**, chẩn đoán đường truyền mạng, đóng gói hồ sơ kèm mã băm toàn vẹn **`SHA-256`**, lập **Kế hoạch Sao lưu 3-2-1**, bổ sung **Nhật ký Ẩn danh PII trước khi dùng AI (`AI PII Redaction Log`)** và soạn **Email bàn giao chuẩn BLUF gửi Quản lý** có phân vai `To/CC/BCC` chuẩn mực.
3. **Tầng Tư duy Thuật toán & Kiểm thử (Chương 5):** Thiết kế **Lưu đồ (Flowchart)**, **Giả mã / Python**, **Bảng vết (`Trace Table`)**, phân tích **độ phức tạp Big-O** và bộ **3 ca kiểm thử biên (`Normal / Boundary / Edge`)** chứng minh thuật toán không mắc lỗi `Off-by-one`.

---

## Kiến trúc tổng thể 3 Nhiệm vụ Liên chương

```mermaid
flowchart LR
    T1["Nhiệm vụ 1 (Chương 1 - 4.0đ)\nExcel Clean + XLOOKUP + KPI Dashboard\nWord Styles/Clean PDF + Slide Action Title"] --> T2["Nhiệm vụ 2 (Chương 2-3-4 - 3.5đ)\nCLI + Network + SHA-256 + Backup 3-2-1\nAI PII Redaction Log + BLUF Email"]
    T2 --> T3["Nhiệm vụ 3 (Chương 5 - 2.5đ)\nFlowchart + Python + Trace Table\nBig-O + 3 Edge Tests (Off-by-one)"]
```

---

## Hướng dẫn thực hiện chi tiết từng nhiệm vụ

### Nhiệm vụ 1: Phân tích Dữ liệu Excel Hiện đại, Báo cáo Word/PDF Sạch & Slide Action Title (Chương 1 — 40 phút — 4.0 điểm)

#### 1A. Làm sạch dữ liệu, XLOOKUP & KPI Dashboard trên Excel (`01_Office/bang-du-lieu-kpi.xlsx`)
1. **Dữ liệu đầu vào (tối thiểu 15 bản ghi học viên/nhân sự thuộc 3 Lớp/Phòng ban):** Chủ động tạo một bảng dữ liệu thô (`Sheet 1: Raw_Data`) có ít nhất **3 lỗi dữ liệu bẩn thực tế** (khoảng trắng thừa đầu/cuối họ tên, 01 dòng trùng lặp, 01 ô số lưu nhầm dạng văn bản) kèm các cột: `MaHV`, `HoTen`, `NhomLop`, `DiemQT (30%)`, `DiemTH (30%)`, `DiemCK (40%)`, `TrangThai`.
2. **Làm sạch & Chuẩn hóa (`Sheet 2: Clean_Data`):**
   - Dùng `TRIM` / `PROPER` (hoặc Power Query) loại bỏ khoảng trắng thừa, dùng `Remove Duplicates` xóa dòng trùng lặp, chuẩn hóa kiểu số.
   - Chuyển bảng sạch thành **Excel Table (`Ctrl+T`)**, áp dụng **Data Validation (Dropdown)** cho cột `NhomLop`.
   - Tính `DiemTongKet` bằng công thức tham chiếu tuyệt đối đến ô trọng số (`$B$2`, `$C$2`, `$D$2`).
   - Sử dụng **`XLOOKUP`** (kết hợp chế độ `match_mode = -1` cho tra cứu ngưỡng điểm hoặc tra cứu mã xếp loại từ bảng quy đổi riêng) để điền cột `XepLoai` và `KetQua` (`Đạt` khi `>= 5.0`, `Cần hỗ trợ` khi `< 5.0`), kết hợp **Conditional Formatting theo công thức** tô sáng toàn bộ hàng đạt `>= 8.0`.
3. **KPI Dashboard (`Sheet 3: KPI_Dashboard`):**
   - Tạo ít nhất **02 PivotTable** (thống kê số lượng và điểm trung bình theo `NhomLop`; phân bố `XepLoai`), gắn **01 Slicer** kết nối đồng thời cả 2 PivotTable (`Report Connections`) và **01 Biểu đồ trực quan** có tiêu đề hành động rõ ràng.

#### 1B. Báo cáo Word chuẩn Styles & Xuất PDF sạch siêu dữ liệu (`01_Office/bao-cao-tong-hop.docx` & `.pdf`)
1. Soạn báo cáo 3–4 trang áp dụng đồng bộ **Heading 1 / Heading 2** (không bôi đậm thủ công), chèn **Section Break (Next Page)** tách trang bìa khỏi phần nội dung, tắt `Link to Previous` để đánh số trang bắt đầu từ trang nội dung, và chèn **Mục lục tự động (`Automatic Table of Contents`)**.
2. Chèn bảng tổng hợp và biểu đồ từ Excel ở dạng ảnh tĩnh/đối tượng độc lập (không giữ liên kết sống làm lộ tệp Excel gốc khi gửi đối tác).
3. Chạy công cụ **`File -> Info -> Check for Issues -> Inspect Document` (Document Inspector)** để gỡ bỏ thông tin tác giả cá nhân, ghi chú ẩn (`Comments`) và lịch sử chỉnh sửa (`Track Changes`) trước khi xuất ra tệp **`bao-cao-tong-hop-clean.pdf`**.

#### 1C. Trình bày 03 Slide chuẩn Action Title (`01_Office/slide-bao-cao-kpi.pptx`)
1. Thiết lập bố cục thống nhất bằng **Slide Master** (font chữ, chân trang, bảng màu độ tương phản cao chuẩn trợ năng).
2. Thiết kế tối thiểu **03 trang Slide** theo nguyên tắc **Action Title (SCQA)** — tiêu đề mỗi slide phải là một câu kết luận mang thông điệp chính thay vì tiêu đề mô tả chung chung (ví dụ: *"Lớp CNTT-02 dẫn đầu với 8,1 điểm trung bình nhờ tỷ lệ hoàn thành thực hành đạt 95%"* thay vì *"Kết quả học tập"*).
3. Áp dụng kỹ thuật **Highlight & De-emphasize** (tô nổi dữ liệu trọng tâm, làm dịu các cột phụ), kiểm tra độ tương phản chữ và bổ sung `Alt Text` mô tả cho biểu đồ.

---

### Nhiệm vụ 2: Tự động hóa CLI, Chẩn đoán Mạng, Bảo mật SHA-256 / 3-2-1, Ẩn danh AI PII & Email BLUF (Chương 2–3–4 — 25 phút — 3.5 điểm)

#### 2A. Tự động hóa cây thư mục bằng CLI (`02_System_Net_Sec/cli-log.txt`)
1. Mở PowerShell hoặc Terminal, sử dụng các lệnh `mkdir`, `cd`, `dir`/`ls`, và toán tử chuyển hướng `>` để tạo cây thư mục chuẩn:
   ```text
   CSE122_Portfolio_<MSSV>/
   ├── 01_Office/
   ├── 02_System_Net_Sec/
   └── 03_Algorithm/
   ```
2. Lưu toàn bộ lệnh thực thi và kết quả cây thư mục vào `02_System_Net_Sec/cli-log.txt`, trong đó chú thích rõ **01 ví dụ đường dẫn tuyệt đối** và **01 ví dụ đường dẫn tương đối** trỏ tới tệp Excel trong `01_Office/`.

#### 2B. Chẩn đoán đường truyền mạng (`02_System_Net_Sec/network-diagnostics.txt`)
- Chạy lần lượt 4 lệnh: `ipconfig` (hoặc `ip a`), `ping 8.8.8.8 -n 4`, `nslookup google.com`, và `tracert -h 5 8.8.8.8` (trên macOS/Linux dùng `-c 4` và `traceroute -m 5`).
- Xuất kết quả vào `02_System_Net_Sec/network-diagnostics.txt` và viết 4–5 dòng phân tích chỉ rõ **IPv4 Private**, **Default Gateway**, **DNS Server** và độ trễ trung bình (`Average ms`).

#### 2C. Toàn vẹn SHA-256 & Kế hoạch sao lưu 3-2-1 (`checksum-sha256.txt` & `02_System_Net_Sec/backup-plan-321.md`)
- Lập kế hoạch **Sao lưu 3-2-1 kháng Ransomware** trong `backup-plan-321.md` (ghi rõ 3 bản sao, 2 loại phương tiện khác nhau, 1 bản Off-site có `Version History` và cơ chế ngắt kết nối ngoại tuyến `Air-gapped`).
- Sau khi hoàn thiện tất cả tệp của Nhiệm vụ 1–3, nén toàn bộ thư mục gốc thành `CSE122_Portfolio_<MSSV>.zip`, chạy lệnh `Get-FileHash .\CSE122_Portfolio_<MSSV>.zip -Algorithm SHA256` (macOS/Linux: `shasum -a 256`) và lưu chuỗi mã băm vào `checksum-sha256.txt`.

#### 2D. Nhật ký Ẩn danh AI PII & Email Bàn giao chuẩn BLUF (`02_System_Net_Sec/ai-redaction-and-email.md`)
1. **AI PII Redaction Log:** Ghi lại ít nhất **01 tác vụ bạn dùng AI hỗ trợ** trong dự án (ví dụ gợi ý công thức `XLOOKUP`, rà soát dàn ý Slide Action Title hoặc tóm tắt điểm nổi bật). Trình bày bảng nhật ký gồm: (a) dữ liệu nhạy cảm đã được loại bỏ/ẩn danh trước khi đưa vào AI (Họ tên, MSSV, Email, SĐT -> thay bằng `HV_001` hoặc chỉ gửi Schema + dữ liệu giả lập theo **Nghị định 13/2023/NĐ-CP**), (b) Prompt viết theo khung **CGSE**, và (c) kết quả tự kiểm chứng lại trên nguồn gốc.
2. **Email bàn giao chuẩn BLUF gửi Quản lý:** Soạn hoàn chỉnh 01 email gửi Quản lý dự án (`To`), đồng gửi nhóm hỗ trợ (`CC`) và ghi chú trường hợp gửi thông báo tới 30 đối tác cần dùng **`BCC`** để tránh lộ danh sách email. Email có đủ: tiêu đề chuẩn `[CSE122-Capstone] [Bàn giao] ...`, nội dung theo khung **BLUF** (kết luận & link/tệp bàn giao ngay 3 dòng đầu), mã băm SHA-256 đối chiếu và chữ ký chuyên nghiệp.

---

### Nhiệm vụ 3: Lưu đồ, Giả mã / Python, Bảng vết, Big-O & Kiểm thử Biên (Chương 5 — 25 phút — 2.5 điểm)

Lưu toàn bộ sản phẩm vào `03_Algorithm/thuat-toan-phan-tich.md` (hoặc `.pdf`):

1. **Bài toán:** Cho danh sách `N` điểm tổng kết thực tế (ví dụ `ds = [6.5, 8.8, 4.2, 9.1, 7.0]`). Viết thuật toán thực hiện đầy đủ 4 yêu cầu:
   - (a) Tính điểm trung bình cả danh sách;
   - (b) Đếm số học viên Đạt (`>= 5.0`) và đạt loại Giỏi (`>= 8.0`);
   - (c) Tìm giá trị điểm cao nhất (`max_val`) mà không dùng hàm `max()` dựng sẵn;
   - (d) Sắp xếp danh sách tăng dần bằng **Selection Sort** hoặc **Bubble Sort**.
2. **Lưu đồ & Mã nguồn:** Vẽ lưu đồ chuẩn (Oval / Parallelogram / Rectangle / Diamond — có thể dùng Mermaid `flowchart TD`) và viết **Giả mã + đoạn mã Python chạy được**.
3. **Bảng vết (`Trace Table`) & Độ phức tạp Big-O:**
   - Lập bảng vết từng bước chạy thuật toán tính trung bình / đếm / tìm cực đại trên `ds = [6.5, 8.8, 4.2, 9.1, 7.0]`.
   - Phân tích đúng độ phức tạp thời gian **Big-O**: bước duyệt thống kê là `O(n)` và bước sắp xếp Selection/Bubble Sort là `O(n^2)`.
4. **Bộ 3 Ca kiểm thử (`Normal / Boundary / Edge Test Cases`):**
   - Thiết kế rõ 3 ca kiểm thử (bình thường, giá trị biên như đúng ngưỡng `5.0`/`8.0` hoặc phần tử cực đại nằm ở đúng vị trí cuối `len(ds) - 1`, và ca biên cực đoan như danh sách 1 phần tử hoặc danh sách rỗng `[]`) để chứng minh chương trình **không mắc lỗi `Off-by-one`** và không sập khi gặp đầu vào bất thường.

---

## Danh mục sản phẩm bàn giao (`Deliverables`)

- `CSE122_Portfolio_<MSSV>/01_Office/bang-du-lieu-kpi.xlsx`
- `CSE122_Portfolio_<MSSV>/01_Office/bao-cao-tong-hop.docx` và `bao-cao-tong-hop-clean.pdf`
- `CSE122_Portfolio_<MSSV>/01_Office/slide-bao-cao-kpi.pptx`
- `CSE122_Portfolio_<MSSV>/02_System_Net_Sec/cli-log.txt`
- `CSE122_Portfolio_<MSSV>/02_System_Net_Sec/network-diagnostics.txt`
- `CSE122_Portfolio_<MSSV>/02_System_Net_Sec/backup-plan-321.md`
- `CSE122_Portfolio_<MSSV>/02_System_Net_Sec/ai-redaction-and-email.md`
- `CSE122_Portfolio_<MSSV>/03_Algorithm/thuat-toan-phan-tich.md` (hoặc `.pdf`)
- `CSE122_Portfolio_<MSSV>.zip` và tệp `checksum-sha256.txt`

---

## Bảng tiêu chí chấm điểm Capstone (Thang điểm 10.0)

| STT | Tiêu chí đánh giá chi tiết | Chương | Điểm tối đa |
| :---: | :--- | :---: | :---: |
| 1 | Excel làm sạch dữ liệu bẩn, Excel Table + Data Validation, công thức tham chiếu tuyệt đối + `XLOOKUP`, KPI Dashboard gồm 2 PivotTable + Slicer (`Report Connections`) và biểu đồ trực quan | Chương 1 | **2.0 điểm** |
| 2 | Báo cáo Word chuẩn Heading Styles, Section Break, Mục lục tự động, xuất PDF sạch siêu dữ liệu qua Document Inspector; bộ 3 Slide chuẩn Slide Master, Action Title (SCQA) và Highlight & De-emphasize | Chương 1 | **2.0 điểm** |
| 3 | Tạo đúng cây thư mục bằng CLI, phân biệt rõ đường dẫn tuyệt đối/tương đối (`cli-log.txt`); thực thi và giải thích đúng 4 lệnh mạng (`ipconfig`, `ping`, `nslookup`, `tracert`) | Chương 2–3 | **1.0 điểm** |
| 4 | Tạo và đối chiếu đúng mã băm `SHA-256` cho gói `.zip`; lập kế hoạch sao lưu `3-2-1` kháng Ransomware có tách biệt bản offline và `Version History` | Chương 4 | **1.0 điểm** |
| 5 | Có Nhật ký ẩn danh AI PII (`Redaction Log` + Prompt CGSE + kiểm chứng nguồn tuân thủ Nghị định 13) và Email bàn giao gửi Quản lý chuẩn BLUF, tiêu đề chuẩn và xử lý đúng `To/CC/BCC` | Chương 3–4 | **1.5 điểm** |
| 6 | Lưu đồ đúng ký hiệu chuẩn, giả mã và mã Python chạy chính xác đủ 4 yêu cầu thống kê và sắp xếp | Chương 5 | **1.5 điểm** |
| 7 | Bảng vết `Trace Table` chính xác từng vòng lặp, phân tích `Big-O` đúng (`O(n)` và `O(n^2)`) và đủ 3 Test Cases (`Normal / Boundary / Edge`) bắt lỗi `Off-by-one` | Chương 5 | **1.0 điểm** |
| | **TỔNG CỘNG** | **CLO1–CLO5** | **10.0 điểm** |
