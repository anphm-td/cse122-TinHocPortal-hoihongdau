---
id: TH-FINAL-01
course: CSE122
chapterId: capstone
oceanLayer: "TẦNG 1–5 • TỔNG HỢP 0–11.000m"
depth: "11.000m"
title: "Dự án Capstone • Chiến dịch 11.000m & Hồ sơ Sẵn sàng Công sở Số (Day-1 Workplace Portfolio)"
duration: "90 phút"
difficulty: "Tổng hợp liên chương (CLO1–CLO5)"
related_lessons: ["ch1-03", "ch1-06", "ch1-08", "ch1-09", "ch1-10", "ch1-11", "ch1-12", "ch2-05", "ch3-05", "ch3-07", "ch4-04", "ch4-05", "ch4-06", "ch5-02", "ch5-05", "ch5-06"]
type: "capstone"
---

# Dự án Capstone TH-FINAL-01: Chiến dịch 11.000m & Hồ sơ Sẵn sàng Công sở Số (Day-1 Workplace Portfolio)

**Học phần:** CSE122 – Tin học đại cương | **Độ sâu mục tiêu:** 11.000m | **Thời lượng:** 90 phút | **Trọng số đánh giá:** 40% điểm thi tổng kết cuối kỳ (Thang 10.0 điểm) | **Phạm vi:** Liên thông trọn vẹn 5 Tầng đại dương (CLO1–CLO5)

---

## Bối cảnh chiến dịch & Ứng dụng thực tế

Chúc mừng bạn đã vượt qua 5 tầng đại dương từ mặt biển (`0m`) xuống tận đáy sâu nhất của **Rãnh Mariana (`11.000m`)**! Dự án Capstone cuối kỳ biến toàn bộ kiến thức 5 chương của bạn thành **01 Bộ Hồ sơ Năng lực Sẵn sàng Công sở Số (`Day-1 Workplace Portfolio`)** dưới kịch bản **Kỹ sư Dữ liệu & Vận hành Số** tổng kết Chiến dịch Thám hiểm Hải dương 11.000m TinHocPortal trình Ban Giám đốc:

1. **Tầng 1 – Văn phòng & Phân tích Dữ liệu (Chương 1):** Làm sạch tập dữ liệu trạm đo 5 tầng đại dương còn nhiều lỗi nhập liệu thô, chuẩn hóa thành Excel Table (`Ctrl+T`), tra cứu mức cảnh báo bằng **`XLOOKUP`**, dựng **KPI Dashboard** (PivotTable + Slicer + Biểu đồ), biên tập **Báo cáo Word chuẩn Heading Styles & xuất PDF sạch siêu dữ liệu** qua *Document Inspector*, và thiết kế **03 trang Slide trình chiếu chuẩn Action Title (SCQA)**.
2. **Tầng 2–3–4 – Hệ thống, Mạng, Công sở Số & An toàn AI (Chương 2–3–4):** Tự động hóa cây thư mục chiến dịch bằng **CLI**, chẩn đoán đường truyền mạng, đóng gói hồ sơ kèm mã băm toàn vẹn **`SHA-256`**, lập **Kế hoạch Sao lưu 3-2-1 kháng Ransomware**, bổ sung **Nhật ký Ẩn danh PII trước khi dùng AI (`AI PII Redaction Log`)** và soạn **Email bàn giao chuẩn BLUF gửi Giám đốc Chiến dịch** xử lý chuẩn `To/CC/BCC`.
3. **Tầng 5 – Tư duy Thuật toán & Kiểm thử (Chương 5):** Thiết kế **Lưu đồ (Flowchart)**, **Giả mã / Python**, **Bảng vết (`Trace Table`)**, phân tích **độ phức tạp Big-O** và bộ **3 ca kiểm thử biên (`Normal / Boundary / Edge`)** chứng minh thuật toán phân tích cảm biến không mắc lỗi `Off-by-one`.

---

## Kiến trúc tổng thể 3 Nhiệm vụ Liên chương

```mermaid
flowchart LR
    T1["Nhiệm vụ 1 (Tầng 1 - 4.0đ)\nExcel Clean + XLOOKUP + KPI Dashboard\nWord Styles/Clean PDF + Slide Action Title"] --> T2["Nhiệm vụ 2 (Tầng 2-3-4 - 3.5đ)\nCLI + Network + SHA-256 + Backup 3-2-1\nAI PII Redaction Log + BLUF Email"]
    T2 --> T3["Nhiệm vụ 3 (Tầng 5 - 2.5đ)\nFlowchart + Python + Trace Table\nBig-O + 3 Edge Tests (Off-by-one)"]
```

---

## Hướng dẫn thực hiện chi tiết từng nhiệm vụ

### Nhiệm vụ 1: Phân tích Dữ liệu Excel Hiện đại, Báo cáo Word/PDF Sạch & Slide Action Title (Chương 1 — 40 phút — 4.0 điểm)

#### 1A. Làm sạch dữ liệu, XLOOKUP & KPI Dashboard trên Excel (`01_Office/du-lieu-chien-dich-kpi.xlsx`)
1. **Dữ liệu đầu vào (tối thiểu 15 trạm đo trải dài 5 tầng đại dương `0–11.000m`):** Tạo bảng dữ liệu thô (`Sheet 1: Raw_Data`) có ít nhất **3 lỗi dữ liệu bẩn thực tế** (khoảng trắng thừa đầu/cuối tên trạm, 01 dòng trạm trùng lặp, 01 giá trị độ sâu lưu nhầm dạng chuỗi văn bản) gồm các cột: `MaTram`, `TenTram`, `TangDaiDuong`, `DoSau_m`, `NhietDo_C`, `ApSuat_atm`, `DiemChatLuong`, `CanhBao`.
2. **Làm sạch & Chuẩn hóa (`Sheet 2: Clean_Data`):**
   - Dùng `TRIM` / `PROPER` (hoặc Power Query) làm sạch chuỗi, dùng `Remove Duplicates` loại bỏ dòng trùng và chuẩn hóa kiểu số.
   - Chuyển bảng sạch thành **Excel Table (`Ctrl+T`)**, thiết lập **Data Validation (Dropdown)** cho cột `TangDaiDuong`.
   - Tính cột chỉ số tổng hợp hoặc áp suất quy đổi bằng công thức sử dụng **tham chiếu tuyệt đối** đến ô hằng số (`$B$2`, `$C$2`).
   - Sử dụng **`XLOOKUP`** (với bảng quy đổi ngưỡng độ sâu hoặc mức cảnh báo riêng) để tự động gán `CanhBao` (`Bình thường`, `Áp suất cao`, `Cực hạn`), kết hợp **Conditional Formatting theo công thức** tô nổi bật toàn bộ hàng trạm đo ở độ sâu `>= 4.000m`.
3. **KPI Dashboard (`Sheet 3: KPI_Dashboard`):**
   - Tạo ít nhất **02 PivotTable** (số trạm & độ sâu trung bình theo từng tầng; phân bố mức `CanhBao`), gắn **01 Slicer** kết nối cả 2 PivotTable qua **`Report Connections`** và **01 Biểu đồ trực quan** có tiêu đề thông điệp rõ ràng.

#### 1B. Báo cáo Word chuẩn Styles & Xuất PDF sạch siêu dữ liệu (`01_Office/bao-cao-chien-dich-11000m.docx` & `.pdf`)
1. Soạn báo cáo 3–4 trang áp dụng đồng bộ **Heading 1 / Heading 2**, chèn **Section Break (Next Page)** tách trang bìa khỏi phần nội dung, tắt `Link to Previous` để đánh số trang riêng cho nội dung và chèn **Mục lục tự động (`Automatic Table of Contents`)**.
2. Chèn bảng tổng hợp và biểu đồ từ Excel ở dạng đối tượng/ảnh độc lập (tránh liên kết sống làm lộ bảng tính nguồn khi phát hành ra ngoài).
3. Chạy **`File -> Info -> Check for Issues -> Inspect Document` (Document Inspector)** để làm sạch thông tin tác giả cá nhân, nhận xét ẩn (`Comments`) và lịch sử sửa (`Track Changes`) trước khi xuất ra tệp **`bao-cao-chien-dich-clean.pdf`**.

#### 1C. Trình bày 03 Slide chuẩn Action Title (`01_Office/slide-chien-dich-kpi.pptx`)
1. Thiết kế bộ khung đồng bộ bằng **Slide Master** (bảng màu độ tương phản cao, phông chữ rõ, số trang đồng nhất).
2. Xây dựng tối thiểu **03 trang Slide** theo nguyên tắc **Action Title (SCQA)** — tiêu đề mỗi slide là một câu kết luận cụ thể thay vì nhãn đề mục chung chung (ví dụ: *"Nhóm trạm vượt ngưỡng 4.000m chiếm 33% nhưng tập trung toàn bộ cảnh báo áp suất cực hạn"* thay vì *"Thống kê trạm đo"*).
3. Áp dụng kỹ thuật **Highlight & De-emphasize** làm nổi bật nhóm dữ liệu trọng tâm, đảm bảo quy chuẩn trợ năng (cỡ chữ, tương phản và `Alt Text` cho biểu đồ).

---

### Nhiệm vụ 2: Tự động hóa CLI, Chẩn đoán Mạng, Bảo mật SHA-256 / 3-2-1, Ẩn danh AI PII & Email BLUF (Chương 2–3–4 — 25 phút — 3.5 điểm)

#### 2A. Tự động hóa cây thư mục bằng CLI (`02_System_Net_Sec/cli-log.txt`)
1. Dùng PowerShell hoặc Terminal (`mkdir`, `cd`, `dir`/`ls`, chuyển hướng `>`) tạo cây thư mục chuẩn:
   ```text
   CSE122_Expedition_<MSSV>/
   ├── 01_Office/
   ├── 02_System_Net_Sec/
   └── 03_Algorithm/
   ```
2. Lưu lịch sử lệnh vào `02_System_Net_Sec/cli-log.txt`, chú thích rõ **01 đường dẫn tuyệt đối** và **01 đường dẫn tương đối** trỏ tới tệp Excel trong `01_Office/`.

#### 2B. Chẩn đoán đường truyền mạng (`02_System_Net_Sec/network-diagnostics.txt`)
- Chạy lần lượt 4 lệnh: `ipconfig` (hoặc `ip a`), `ping 8.8.8.8 -n 4`, `nslookup google.com`, và `tracert -h 5 8.8.8.8` (trên macOS/Linux dùng `-c 4` và `traceroute -m 5`).
- Xuất kết quả vào `02_System_Net_Sec/network-diagnostics.txt` kèm nhận xét phân tích **IPv4 Private**, **Default Gateway**, **DNS Server** và độ trễ trung bình (`Average ms`).

#### 2C. Toàn vẹn SHA-256 & Kế hoạch sao lưu 3-2-1 (`checksum-sha256.txt` & `02_System_Net_Sec/backup-plan-321.md`)
- Lập bảng kế hoạch **Sao lưu 3-2-1 kháng Ransomware** trong `backup-plan-321.md` (đủ 3 bản sao, 2 loại phương tiện khác nhau, 1 bản Off-site có `Version History` và chốt cách ly ngoại tuyến `Air-gapped`).
- Nén toàn bộ thư mục chiến dịch thành `CSE122_Expedition_<MSSV>.zip`, tạo mã băm **`SHA-256`** bằng `Get-FileHash` (hoặc `shasum -a 256`) và lưu chuỗi mã băm vào `checksum-sha256.txt`.

#### 2D. Nhật ký Ẩn danh AI PII & Email Bàn giao chuẩn BLUF (`02_System_Net_Sec/ai-redaction-and-email.md`)
1. **AI PII Redaction Log:** Ghi lại tối thiểu **01 tác vụ bạn dùng AI hỗ trợ** trong dự án (gợi ý công thức `XLOOKUP`, rà soát Slide Action Title hoặc tóm tắt số liệu). Lập bảng nhật ký gồm: (a) thông tin định danh/nhạy cảm đã che mờ hoặc giả danh trước khi prompt (Họ tên thành viên đoàn, CCCD, Email, SĐT -> thay bằng `TV_001` hoặc dùng dữ liệu giả lập tuân thủ **Nghị định 13/2023/NĐ-CP**), (b) Prompt chuẩn **CGSE**, và (c) bằng chứng đối chiếu lại trên số liệu gốc.
2. **Email bàn giao chuẩn BLUF gửi Giám đốc Chiến dịch:** Soạn 01 email gửi người ra quyết định (`To`), đồng gửi bộ phận phối hợp (`CC`) và ghi chú kịch bản gửi thông cáo tới 30 đơn vị đối tác bắt buộc đặt vào **`BCC`** để ngăn lộ danh sách email và bão `Reply All`. Email đầy đủ tiêu đề chuẩn `[CSE122-11000m] [Bàn giao] ...`, khung **BLUF** (kết luận và liên kết/tệp bàn giao ngay 3 dòng đầu), mã băm SHA-256 đối chiếu và chữ ký chuyên nghiệp.

---

### Nhiệm vụ 3: Lưu đồ, Giả mã / Python, Bảng vết, Big-O & Kiểm thử Biên (Chương 5 — 25 phút — 2.5 điểm)

Lưu toàn bộ nội dung vào `03_Algorithm/thuat-toan-va-kiem-thu.md` (hoặc `.pdf`):

1. **Bài toán:** Cho danh sách `N` phép đo độ sâu cảm biến (ví dụ `ds = [180, 950, 4200, 10850, 3100]`). Viết thuật toán giải quyết đủ 4 yêu cầu:
   - (a) Tính độ sâu trung bình của toàn bộ danh sách;
   - (b) Đếm số trạm đạt ngưỡng Vực Sâu trở xuống (`>= 4000`) và số trạm Rãnh Đại Dương (`>= 6000`);
   - (c) Tìm độ sâu cực đại (`max_depth`) bằng vòng lặp (không dùng hàm `max()` dựng sẵn);
   - (d) Sắp xếp danh sách tăng dần bằng **Selection Sort** hoặc **Bubble Sort**.
2. **Lưu đồ & Mã nguồn:** Vẽ lưu đồ đúng ký hiệu chuẩn (Oval / Parallelogram / Rectangle / Diamond — có thể dùng Mermaid `flowchart TD`) và viết **Giả mã + đoạn mã Python chạy được**.
3. **Bảng vết (`Trace Table`) & Độ phức tạp Big-O:**
   - Lập bảng vết từng bước trên `ds = [180, 950, 4200, 10850, 3100]`.
   - Phân tích đúng độ phức tạp thời gian **Big-O**: duyệt thống kê là `O(n)` và sắp xếp Selection/Bubble Sort là `O(n^2)`.
4. **Bộ 3 Ca kiểm thử (`Normal / Boundary / Edge Test Cases`):**
   - Thiết kế đủ 3 ca kiểm thử (bình thường, biên như đúng mốc `4000`/`6000` hoặc độ sâu lớn nhất nằm ở đúng phần tử cuối cùng `len(ds) - 1`, và biên cực đoan như danh sách 1 phần tử hoặc danh sách rỗng `[]`) chứng minh chương trình **không mắc lỗi `Off-by-one`**.

---

## Danh mục sản phẩm bàn giao (`Deliverables`)

- `CSE122_Expedition_<MSSV>/01_Office/du-lieu-chien-dich-kpi.xlsx`
- `CSE122_Expedition_<MSSV>/01_Office/bao-cao-chien-dich-11000m.docx` và `bao-cao-chien-dich-clean.pdf`
- `CSE122_Expedition_<MSSV>/01_Office/slide-chien-dich-kpi.pptx`
- `CSE122_Expedition_<MSSV>/02_System_Net_Sec/cli-log.txt`
- `CSE122_Expedition_<MSSV>/02_System_Net_Sec/network-diagnostics.txt`
- `CSE122_Expedition_<MSSV>/02_System_Net_Sec/backup-plan-321.md`
- `CSE122_Expedition_<MSSV>/02_System_Net_Sec/ai-redaction-and-email.md`
- `CSE122_Expedition_<MSSV>/03_Algorithm/thuat-toan-va-kiem-thu.md` (hoặc `.pdf`)
- `CSE122_Expedition_<MSSV>.zip` và tệp `checksum-sha256.txt`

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
