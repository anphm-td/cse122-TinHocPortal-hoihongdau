# Đề cương chi tiết học phần CSE122 • Tin học đại cương (Phiên bản Chuẩn Học thuật)

> **Mã học phần:** `CSE122`  
> **Tên học phần:** Tin học đại cương (*Introduction to Computing*)  
> **Phiên bản:** `standard` (Thuần học thuật Đại học)  
> **Số tín chỉ:** `3` tín chỉ (`45` tiết: `27` tiết lý thuyết & đánh giá + `18` tiết thực hành)  
> **Quy mô học liệu:** `5` chương · `37` bài giảng · `24` bài thực hành có hướng dẫn & rubric · `5` bài kiểm tra cuối chương (ngân hàng `86` câu) · `1` Bài thi Tổng kết Cuối kỳ + Dự án Capstone

---

## 1. Mục tiêu và Chuẩn đầu ra học phần (CLO1–CLO5)

Học phần **CSE122 • Tin học đại cương** trang bị cho sinh viên đại học năm nhất nền tảng khoa học máy tính và kỹ năng công nghệ thông tin thiết yếu: từ soạn thảo, phân tích dữ liệu và thuyết trình chuyên nghiệp ở tầng ứng dụng đến hiểu biết kiến trúc phần cứng, hệ điều hành, mạng Internet, an toàn thông tin và tư duy thuật toán. Sau khi hoàn thành học phần, sinh viên đạt được 5 chuẩn đầu ra (Course Learning Outcomes — CLO):

| Mã CLO | Nội dung Chuẩn đầu ra học phần | Mức độ Bloom | Chương trọng tâm |
| :--- | :--- | :---: | :---: |
| **CLO1** | Vận dụng thành thạo bộ công cụ tin học văn phòng hiện đại (Word Styles, Bảng biểu, Section Break & Mục lục tự động, Mail Merge + Switch `Alt+F9`, cộng tác Track Changes/Content Controls/PDF sạch siêu dữ liệu; Excel tham chiếu ô, hàm `IF`/`VLOOKUP`/`XLOOKUP`, làm sạch dữ liệu & Data Validation, mảng động `FILTER`/`UNIQUE`/`SORT`, Power Query, biểu đồ & Dashboard KPI Pivot Table; PowerPoint Slide Master; và ứng dụng AI văn phòng theo khung CGSE có kiểm chứng) để xây dựng sản phẩm học thuật và công sở chuyên nghiệp. | Vận dụng (Apply) | Chương 1 |
| **CLO2** | Trình bày và vận dụng được kiến thức về kiến trúc máy tính Von Neumann, biểu diễn nhị phân (`KiB` vs `KB`, mã hóa `UTF-8`), cơ chế quản lý tiến trình và bộ nhớ của hệ điều hành, hệ thống tệp tin/đường dẫn, giao diện dòng lệnh CLI (PowerShell/Bash) và cấu hình/ảo hóa (VM & Container). | Hiểu & Vận dụng (Understand/Apply) | Chương 2 |
| **CLO3** | Phân tích được nguyên lý mạng máy tính và Internet (LAN/WAN, thiết bị mạng, mô hình TCP/IP, địa chỉ IPv4/IPv6, hệ thống tên miền DNS & giải phẫu URL, giao thức HTTP/HTTPS & phân tích DevTools Network, công cụ chẩn đoán mạng `ipconfig`/`ping`/`tracert`/`nslookup`, dịch vụ đám mây IaaS/PaaS/SaaS, tìm kiếm học thuật nâng cao và vận hành giao tiếp công sở số: Email BLUF/BCC, họp trực tuyến an toàn, MoM, Kanban). | Hiểu & Phân tích (Understand/Analyze) | Chương 3 |
| **CLO4** | Áp dụng được nguyên lý an toàn thông tin (Tam giác CIA, nhận diện Phishing và kỹ nghệ xã hội, xác thực đa yếu tố MFA/Passkeys & trình quản lý mật khẩu, mã hóa dữ liệu, hàm băm `SHA-256`, tường lửa & VPN, bảo vệ quyền riêng tư, chiến lược sao lưu `3-2-1`, phân loại dữ liệu 4 cấp & ẩn danh PII theo Nghị định 13/2023/NĐ-CP, phòng chống Shadow AI/Prompt Injection/Macro `.xlsm` và kiểm định thiên kiến AI). | Vận dụng & Phân tích (Apply/Analyze) | Chương 4 |
| **CLO5** | Vận dụng tư duy máy tính để phân rã bài toán theo mô hình Input–Process–Output (IPO), biểu diễn thuật toán bằng giả mã, lưu đồ và mã Python cơ bản, dò vết vòng lặp bằng bảng vết (`Trace Table`), so sánh độ phức tạp Big-O của tìm kiếm/sắp xếp cơ bản và thiết kế bộ ca kiểm thử (Normal/Boundary/Edge, phát hiện lỗi `Off-by-one`). | Vận dụng & Phân tích (Apply/Analyze) | Chương 5 |

---

## 2. Cấu trúc học phần theo 5 tầng Khoa học Máy tính

Chương trình CSE122 được thiết kế theo hướng tiếp cận **từ trên xuống (Top-Down)** qua 5 tầng kiến trúc của hệ thống máy tính hiện đại: bắt đầu từ phần mềm ứng dụng gần gũi nhất với người dùng, đi sâu vào phần cứng – hệ điều hành, hạ tầng mạng, lớp bảo vệ an toàn thông tin và cuối cùng là nền tảng tư duy thuật toán.

```mermaid
flowchart TD
    C1["Chương 1 • Tin học văn phòng<br/>Tầng Ứng dụng (Application Layer)<br/>12 bài giảng · 11 bài thực hành"]
    C2["Chương 2 • Hệ điều hành & Máy tính<br/>Tầng Hệ thống & Phần cứng (OS & Hardware)<br/>6 bài giảng · 3 bài thực hành"]
    C3["Chương 3 • Mạng máy tính & Internet<br/>Tầng Mạng & Internet (Network Layer)<br/>7 bài giảng · 4 bài thực hành"]
    C4["Chương 4 • An toàn & Bảo mật<br/>Tầng An toàn Thông tin (Security Layer)<br/>6 bài giảng · 3 bài thực hành"]
    C5["Chương 5 • Tư duy thuật toán<br/>Tầng Lõi Thuật toán (Algorithm Core)<br/>6 bài giảng · 3 bài thực hành"]
    FIN["Thi Tổng kết Cuối kỳ (quiz-final)<br/>25 câu trắc nghiệm + Dự án Capstone Khoa CNTT"]

    C1 -->|"Kiểm tra Chương 1 ≥ 7/10"| C2
    C2 -->|"Kiểm tra Chương 2 ≥ 7/10"| C3
    C3 -->|"Kiểm tra Chương 3 ≥ 7/10"| C4
    C4 -->|"Kiểm tra Chương 4 ≥ 7/10"| C5
    C5 -->|"Kiểm tra Chương 5 ≥ 7/10"| FIN
```

| Mã | Tên chương | Tầng Khoa học Máy tính | Số lượng | Trọng tâm chuyên môn | Tài liệu chương |
| :---: | :--- | :--- | :---: | :--- | :--- |
| **ch1** | **Chương 1 • Tin học văn phòng** | Tầng Ứng dụng (*Application Layer*) | 12 bài · 11 TH | Word Styles, Biểu mẫu & PDF, Mail Merge (`Alt+F9`), Excel Làm sạch/XLOOKUP/Power Query/Dashboard KPI, PowerPoint Slide Master & AI Văn phòng | [`chapters/ch1-readme.md`](./chapters/ch1-readme.md) |
| **ch2** | **Chương 2 • Hệ điều hành & Máy tính** | Tầng Hệ thống & Phần cứng (*OS & Hardware*) | 6 bài · 3 TH | Von Neumann, Nhị phân & `UTF-8`, Quản lý tiến trình OS, Hệ thống tệp tin, Giao diện dòng lệnh CLI, Biến `PATH` & Ảo hóa (VM/Container) | [`chapters/ch2-readme.md`](./chapters/ch2-readme.md) |
| **ch3** | **Chương 3 • Mạng máy tính & Internet** | Tầng Mạng & Internet (*Network Layer*) | 7 bài · 4 TH | LAN/WAN & Switch/Router, TCP/IP & IPv4/IPv6, DNS & Giải phẫu URL, HTTP/HTTPS & DevTools, Chẩn đoán mạng, Cloud & Công sở Số (Email BLUF, MoM, Kanban) | [`chapters/ch3-readme.md`](./chapters/ch3-readme.md) |
| **ch4** | **Chương 4 • An toàn & Bảo mật** | Tầng An toàn Thông tin (*Security Layer*) | 6 bài · 3 TH | Tam giác CIA & Mã độc, Phishing, MFA/Passkeys, Mã hóa/SHA-256/VPN, Sao lưu 3-2-1, An toàn Dữ liệu AI (Nghị định 13/2023) & Kiểm định Thiên kiến | [`chapters/ch4-readme.md`](./chapters/ch4-readme.md) |
| **ch5** | **Chương 5 • Tư duy thuật toán** | Tầng Lõi Thuật toán (*Algorithm Core*) | 6 bài · 3 TH | Tư duy máy tính & IPO, Giả mã & Lưu đồ, Biến & Rẽ nhánh, Vòng lặp & Trace Table, Tìm kiếm/Sắp xếp & Big-O, Kiểm thử & Gỡ lỗi | [`chapters/ch5-readme.md`](./chapters/ch5-readme.md) |

---

## 3. Phân bổ thời lượng (`3 tín chỉ = 45 tiết`)

| Nội dung / Chương | Số bài giảng | Số bài thực hành | Tiết Lý thuyết & Đánh giá | Tiết Thực hành | Tổng số tiết | Chuẩn đầu ra |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Chương 1 • Tin học văn phòng** | 12 | 11 | 7 | 7 | **14** | CLO1 |
| **Chương 2 • Hệ điều hành & Máy tính** | 6 | 3 | 4 | 3 | **7** | CLO2 |
| **Chương 3 • Mạng máy tính & Internet** | 7 | 4 | 5 | 3 | **8** | CLO3 |
| **Chương 4 • An toàn & Bảo mật** | 6 | 3 | 5 | 2 | **7** | CLO4 |
| **Chương 5 • Tư duy thuật toán** | 6 | 3 | 4 | 3 | **7** | CLO5 |
| **Ôn tập tổng hợp & Thi Tổng kết Cuối kỳ** | — | 1 Capstone | 2 | 0 | **2** | CLO1–CLO5 |
| **Tổng cộng** | **37** | **24 (+1 Capstone)** | **27** | **18** | **45** | **CLO1–CLO5** |

---

## 4. Danh mục chi tiết 37 bài giảng (`lessons/`)

### Chương 1 • Tin học văn phòng (`12` bài giảng)

| STT | Mã bài | Tệp Markdown | Tên bài giảng | Chủ đề trọng tâm | Thực hành liên kết | CLO |
| :---: | :--- | :--- | :--- | :--- | :---: | :---: |
| 1 | `ch1-01` | `ch1-01-dinh-dang-doan-van-ban.md` | Định dạng đoạn văn bản | Font, Paragraph, Tab Stop, Styles chuẩn hành chính | `TH-W01` | CLO1 |
| 2 | `ch1-02` | `ch1-02-lam-viec-voi-bang-bieu.md` | Làm việc với bảng biểu | Table, Merge/Split, Repeat Header Rows, công thức bảng | `TH-W02` | CLO1 |
| 3 | `ch1-03` | `ch1-03-tao-muc-luc-tu-dong.md` | Tạo mục lục tự động | Heading 1–3, Multilevel List, Section Break, TOC tự động | `TH-W03` | CLO1 |
| 4 | `ch1-04` | `ch1-04-mail-merge-thu-moi-hang-loat.md` | Mail Merge thư mời hàng loạt | Trộn thư từ Excel, Switch `Alt+F9`, `Preview Results` | `TH-W04` | CLO1 |
| 5 | `ch1-05` | `ch1-05-dia-chi-o-va-ham-tinh-toan-co-ban.md` | Địa chỉ ô và hàm tính toán cơ bản | Tham chiếu tương đối/tuyệt đối/hỗn hợp, `SUM`/`AVERAGE`/`COUNT` | `TH-E01` | CLO1 |
| 6 | `ch1-06` | `ch1-06-ham-dieu-kien-va-tra-cuu-du-lieu.md` | Hàm điều kiện và tra cứu dữ liệu | `IF`, `AND`/`OR`, `COUNTIF`/`SUMIF`, `VLOOKUP`/`XLOOKUP` | `TH-E01` | CLO1 |
| 7 | `ch1-07` | `ch1-07-truc-quan-hoa-bieu-do-va-pivot-table.md` | Trực quan hóa biểu đồ và Pivot Table | Biểu đồ Cột/Đường/Tròn/Combo, Pivot Table & Slicer | `TH-E02` | CLO1 |
| 8 | `ch1-08` | `ch1-08-thiet-ke-slide-va-thuyet-trinh-chuyen-nghiep.md` | Thiết kế Slide và thuyết trình chuyên nghiệp | Slide Master, nguyên tắc `1-6-6`, tương phản & Presenter View | `TH-P01` | CLO1 |
| 9 | `ch1-09` | `ch1-09-cong-tac-soan-thao-bieu-mau-va-pdf.md` | Cộng tác soạn thảo, Biểu mẫu tương tác và Xử lý PDF chuyên nghiệp | Track Changes, Comments, Compare, Content Controls, Document Inspector, PDF/OCR & Chữ ký số | `TH-W05` | CLO1 |
| 10 | `ch1-10` | `ch1-10-lam-sach-du-lieu-data-validation-va-excel-hien-dai.md` | Làm sạch dữ liệu, Data Validation và Excel hiện đại | Làm sạch CSV/ERP (`TRIM`/`CLEAN`), Data Validation, Protect Sheet, `XLOOKUP` & `FILTER`/`UNIQUE`/`SORT` | `TH-E03` | CLO1 |
| 11 | `ch1-11` | `ch1-11-power-query-dashboard-kpi-va-tu-dong-hoa.md` | Power Query, Dashboard KPI và Tự động hóa | Power Query Combine Files & Unpivot (1-click Refresh), Dashboard KPI + Slicer/Timeline, Print Titles & Macro `.xlsm` | `TH-E04` | CLO1 |
| 12 | `ch1-12` | `ch1-12-ung-dung-ai-trong-tin-hoc-van-phong.md` | Ứng dụng AI trong Tin học văn phòng | Khung prompt CGSE, viết/gỡ lỗi công thức Excel, trích xuất MoM & Action Items, dựng Slide Action Title + Nhật ký Kiểm chứng | `TH-AI01` | CLO1 |

### Chương 2 • Hệ điều hành & Máy tính (`6` bài giảng)

| STT | Mã bài | Tệp Markdown | Tên bài giảng | Chủ đề trọng tâm | Thực hành liên kết | CLO |
| :---: | :--- | :--- | :--- | :--- | :---: | :---: |
| 13 | `ch2-01` | `ch2-01-kien-truc-may-tinh-va-nguyen-ly-von-neumann.md` | Kiến trúc máy tính & Von Neumann | CPU (CU/ALU/Registers), RAM, Bus, chu kỳ Fetch–Decode–Execute | — | CLO2 |
| 14 | `ch2-02` | `ch2-02-he-dem-nhi-phan-va-bieu-dien-thong-tin.md` | Hệ đếm nhị phân & Biểu diễn thông tin | Hệ nhị phân/thập lục phân, `KiB` vs `KB`, ASCII/Unicode `UTF-8` | `TH-OS01` | CLO2 |
| 15 | `ch2-03` | `ch2-03-tong-quan-he-dieu-hanh-va-quan-ly-tien-trinh.md` | Tổng quan HĐH & Quản lý tiến trình | Kernel, Process/Thread, Bộ nhớ ảo & Task Manager | `TH-OS01` | CLO2 |
| 16 | `ch2-04` | `ch2-04-he-thong-tep-tin-va-quan-ly-luu-tru.md` | Hệ thống tệp tin & Lưu trữ | Cây thư mục, đường dẫn tuyệt đối/tương đối, NTFS/exFAT/ext4 | `TH-OS02` | CLO2 |
| 17 | `ch2-05` | `ch2-05-giao-dien-dong-lenh-cli-co-ban.md` | Giao diện dòng lệnh CLI cơ bản | PowerShell/Bash (`cd`, `ls`/`dir`, `mkdir`, `cp`, `*`, `|`, `>`) | `TH-OS03` | CLO2 |
| 18 | `ch2-06` | `ch2-06-cau-hinh-he-thong-phan-mem-va-ao-hoa.md` | Cấu hình hệ thống, phần mềm & Ảo hóa | Driver, biến môi trường `PATH`, Máy ảo (VM) vs Container | `TH-OS02` | CLO2 |

### Chương 3 • Mạng máy tính & Internet (`7` bài giảng)

| STT | Mã bài | Tệp Markdown | Tên bài giảng | Chủ đề trọng tâm | Thực hành liên kết | CLO |
| :---: | :--- | :--- | :--- | :--- | :---: | :---: |
| 19 | `ch3-01` | `ch3-01-tong-quan-mang-may-tinh-va-thiet-bi-ket-noi.md` | Tổng quan mạng & Thiết bị kết nối | LAN/WAN, Switch (MAC) vs Router (IP), Access Point, cáp mạng | — | CLO3 |
| 20 | `ch3-02` | `ch3-02-mo-hinh-tcp-ip-va-dia-chi-ip.md` | Mô hình TCP/IP & Địa chỉ IP | 4 tầng TCP/IP, TCP vs UDP, IPv4/IPv6, Private IP, NAT & DHCP | `TH-NET01` | CLO3 |
| 21 | `ch3-03` | `ch3-03-he-thong-phan-giai-ten-mien-dns-va-giai-phau-url.md` | Hệ thống DNS & Giải phẫu URL | Phân giải tên miền DNS, bản ghi `A`/`AAAA`/`CNAME`, cấu trúc URL | `TH-NET02` | CLO3 |
| 22 | `ch3-04` | `ch3-04-world-wide-web-va-giao-thuc-http-https.md` | World Wide Web & HTTP/HTTPS | Request/Response, Status Code `2xx`/`3xx`/`4xx`/`5xx`, TLS, Cookie | `TH-NET02` | CLO3 |
| 23 | `ch3-05` | `ch3-05-cong-cu-chan-doan-mang-va-kiem-tra-ket-noi.md` | Công cụ chẩn đoán mạng | `ipconfig`, `ping`, `tracert`, `nslookup`, độ trễ & mất gói | `TH-NET01` | CLO3 |
| 24 | `ch3-06` | `ch3-06-dich-vu-dam-may-va-cong-tac-truc-tuyen.md` | Dịch vụ đám mây & Cộng tác trực tuyến | IaaS/PaaS/SaaS, phân quyền Cloud, toán tử `site:`/`filetype:` | `TH-NET03` | CLO3 |
| 25 | `ch3-07` | `ch3-07-giao-tiep-va-van-hanh-cong-so-so.md` | Giao tiếp và vận hành công sở số | Email BLUF, To/CC/BCC, Rules/Schedule Send, họp trực tuyến an toàn & MoM, Shared Drive, Kanban, Forms-to-Sheet & AI tóm tắt có kiểm chứng | `TH-NET04` | CLO3 |

### Chương 4 • An toàn & Bảo mật (`6` bài giảng)

| STT | Mã bài | Tệp Markdown | Tên bài giảng | Chủ đề trọng tâm | Thực hành liên kết | CLO |
| :---: | :--- | :--- | :--- | :--- | :---: | :---: |
| 26 | `ch4-01` | `ch4-01-tam-giac-bao-mat-cia-va-cac-moi-de-doa-so.md` | Tam giác CIA & Các mối đe dọa số | Confidentiality–Integrity–Availability, Malware, Ransomware, DDoS | — | CLO4 |
| 27 | `ch4-02` | `ch4-02-tan-cong-lua-dao-phishing-va-ky-nghe-xa-hoi.md` | Tấn công Phishing & Kỹ nghệ xã hội | Phishing, Smishing, Quishing, Typosquatting & quy trình nhận diện | `TH-SEC02` | CLO4 |
| 28 | `ch4-03` | `ch4-03-xac-thuc-da-yeu-to-va-quan-ly-mat-khau-an-toan.md` | Xác thực đa yếu tố & Quản lý mật khẩu | Passphrase, Password Manager, TOTP, Passkeys (FIDO2) | `TH-SEC01` | CLO4 |
| 29 | `ch4-04` | `ch4-04-ma-hoa-du-lieu-tuong-lua-va-mang-rieng-ao-vpn.md` | Mã hóa dữ liệu, Tường lửa & VPN | Mã hóa đối xứng/bất đối xứng, SHA-256, Firewall, VPN & MitM | `TH-SEC01` | CLO4 |
| 30 | `ch4-05` | `ch4-05-quyen-rieng-tu-sao-luu-3-2-1-va-dao-duc-so.md` | Quyền riêng tư, Sao lưu 3-2-1 & Đạo đức số | Digital Footprint, Quy tắc 3-2-1, Creative Commons & Đạo đức AI | `TH-SEC02` | CLO4 |
| 31 | `ch4-06` | `ch4-06-an-toan-du-lieu-ai-va-dao-duc-so-doanh-nghiep.md` | An toàn dữ liệu AI và đạo đức số doanh nghiệp | Phân loại dữ liệu 4 cấp, ẩn danh PII, Nghị định 13/2023/NĐ-CP, Shadow AI, Prompt Injection, Macro `.xlsm` & kiểm định thiên kiến AI (OOD) | `TH-SEC03` | CLO4 |

### Chương 5 • Tư duy thuật toán (`6` bài giảng)

| STT | Mã bài | Tệp Markdown | Tên bài giảng | Chủ đề trọng tâm | Thực hành liên kết | CLO |
| :---: | :--- | :--- | :--- | :--- | :---: | :---: |
| 32 | `ch5-01` | `ch5-01-tu-duy-may-tinh-va-quy-trinh-giai-quyet-bai-toan.md` | Tư duy máy tính & Quy trình giải quyết bài toán | 4 trụ cột Computational Thinking, phân tích IPO | `TH-ALG01` | CLO5 |
| 33 | `ch5-02` | `ch5-02-bieu-dien-thuat-toan-bang-gia-ma-va-luu-do.md` | Biểu diễn thuật toán bằng giả mã & lưu đồ | Ký hiệu lưu đồ chuẩn, quy ước giả mã & chuyển đổi sang Python | `TH-ALG01` | CLO5 |
| 34 | `ch5-03` | `ch5-03-bien-kieu-du-lieu-va-cau-truc-re-nhanh.md` | Biến, kiểu dữ liệu & Cấu trúc rẽ nhánh | Kiểu dữ liệu cơ bản, toán tử logic, `IF–ELIF–ELSE` | `TH-ALG02` | CLO5 |
| 35 | `ch5-04` | `ch5-04-cau-truc-vong-lap-va-kiem-soat-luong-thuc-thi.md` | Cấu trúc vòng lặp & Kiểm soát luồng | Vòng lặp `FOR`/`WHILE`, `break`/`continue`, bảng vết `Trace Table` | `TH-ALG02` | CLO5 |
| 36 | `ch5-05` | `ch5-05-bai-toan-tim-kiem-va-sap-xep-co-ban.md` | Bài toán tìm kiếm & Sắp xếp cơ bản | Linear/Binary Search, Selection/Bubble Sort & độ phức tạp Big-O | `TH-ALG03` | CLO5 |
| 37 | `ch5-06` | `ch5-06-kiem-thu-go-loi-va-toi-uu-hoa-thuat-toan.md` | Kiểm thử, gỡ lỗi & Tối ưu hóa thuật toán | Lỗi Syntax/Runtime/Logic, ca kiểm thử Normal/Boundary/Edge, `Off-by-one` | `TH-ALG03` | CLO5 |

---

## 5. Danh mục 24 bài thực hành (`practices/`)

Mỗi bài thực hành gồm tệp hướng dẫn đầy đủ (`practices/TH-*.md` với kịch bản đại học/doanh nghiệp thực tế, dữ liệu mẫu và hướng dẫn từng bước) và bản ghi cấu trúc JSON (`practices/ch*-practices.json`) kèm `rubric` tổng đúng **10 điểm**.

| STT | Mã bài | Chương | Bài giảng chính | Tên bài thực hành | Tệp hướng dẫn | Tệp metadata | CLO |
| :---: | :--- | :---: | :---: | :--- | :--- | :--- | :---: |
| 1 | `TH-W01` | `ch1` | `ch1-01` | Soạn thảo và chuẩn hóa văn bản hành chính | `TH-W01.md` | `ch1-practices.json` | CLO1 |
| 2 | `TH-W02` | `ch1` | `ch1-02` | Thiết kế biểu mẫu và lịch trình bằng bảng biểu | `TH-W02.md` | `ch1-practices.json` | CLO1 |
| 3 | `TH-W03` | `ch1` | `ch1-03` | Dàn trang báo cáo và tạo mục lục tự động | `TH-W03.md` | `ch1-practices.json` | CLO1 |
| 4 | `TH-W04` | `ch1` | `ch1-04` | Trộn thư mời và giấy chứng nhận hàng loạt | `TH-W04.md` | `ch1-practices.json` | CLO1 |
| 5 | `TH-W05` | `ch1` | `ch1-09` | Cộng tác tài liệu, biểu mẫu Content Controls và xuất PDF sạch siêu dữ liệu | `TH-W05.md` | `ch1-practices.json` | CLO1 |
| 6 | `TH-E01` | `ch1` | `ch1-05` | Lập bảng điểm và thống kê kết quả học tập | `TH-E01.md` | `ch1-practices.json` | CLO1 |
| 7 | `TH-E02` | `ch1` | `ch1-07` | Phân tích doanh thu và khảo sát với VLOOKUP & Pivot Table | `TH-E02.md` | `ch1-practices.json` | CLO1 |
| 8 | `TH-E03` | `ch1` | `ch1-10` | Làm sạch dữ liệu CSV/ERP, Data Validation và XLOOKUP/Dynamic Arrays | `TH-E03.md` | `ch1-practices.json` | CLO1 |
| 9 | `TH-E04` | `ch1` | `ch1-11` | Hợp nhất dữ liệu bằng Power Query và dựng Dashboard KPI 1 trang | `TH-E04.md` | `ch1-practices.json` | CLO1 |
| 10 | `TH-P01` | `ch1` | `ch1-08` | Xây dựng bộ Slide bảo vệ dự án với Slide Master | `TH-P01.md` | `ch1-practices.json` | CLO1 |
| 11 | `TH-AI01` | `ch1` | `ch1-12` | Ứng dụng AI trong văn phòng kèm nhật ký kiểm chứng (Excel, MoM, Slide) | `TH-AI01.md` | `ch1-practices.json` | CLO1 |
| 12 | `TH-OS01` | `ch2` | `ch2-03` | Khảo sát cấu hình phần cứng và giám sát tiến trình | `TH-OS01.md` | `ch2-practices.json` | CLO2 |
| 13 | `TH-OS02` | `ch2` | `ch2-04` | Tổ chức cây thư mục và quản lý tệp tin khoa học | `TH-OS02.md` | `ch2-practices.json` | CLO2 |
| 14 | `TH-OS03` | `ch2` | `ch2-05` | Tự động hóa thao tác tệp tin bằng dòng lệnh (CLI) | `TH-OS03.md` | `ch2-practices.json` | CLO2 |
| 15 | `TH-NET01` | `ch3` | `ch3-05` | Khám phá cấu hình IP và chẩn đoán đường truyền mạng | `TH-NET01.md` | `ch3-practices.json` | CLO3 |
| 16 | `TH-NET02` | `ch3` | `ch3-04` | Quan sát HTTP Request & Response với trình duyệt DevTools | `TH-NET02.md` | `ch3-practices.json` | CLO3 |
| 17 | `TH-NET03` | `ch3` | `ch3-06` | Tìm kiếm học thuật nâng cao và tổ chức không gian đám mây | `TH-NET03.md` | `ch3-practices.json` | CLO3 |
| 18 | `TH-NET04` | `ch3` | `ch3-07` | Giao tiếp Email BLUF, Biên bản họp MoM và vận hành Kanban/Forms-to-Sheet | `TH-NET04.md` | `ch3-practices.json` | CLO3 |
| 19 | `TH-SEC01` | `ch4` | `ch4-03` | Thiết lập bảo vệ tài khoản với trình quản lý mật khẩu và 2FA | `TH-SEC01.md` | `ch4-practices.json` | CLO4 |
| 20 | `TH-SEC02` | `ch4` | `ch4-05` | Phân tích tình huống Phishing và lập kế hoạch sao lưu 3-2-1 | `TH-SEC02.md` | `ch4-practices.json` | CLO4 |
| 21 | `TH-SEC03` | `ch4` | `ch4-06` | Phân loại dữ liệu 4 cấp, ẩn danh PII trước khi dùng AI & kiểm định rủi ro Shadow AI | `TH-SEC03.md` | `ch4-practices.json` | CLO4 |
| 22 | `TH-ALG01` | `ch5` | `ch5-02` | Phân tích Input–Output và vẽ lưu đồ thuật toán thực tế | `TH-ALG01.md` | `ch5-practices.json` | CLO5 |
| 23 | `TH-ALG02` | `ch5` | `ch5-04` | Mô phỏng cấu trúc rẽ nhánh, vòng lặp và lập bảng vết | `TH-ALG02.md` | `ch5-practices.json` | CLO5 |
| 24 | `TH-ALG03` | `ch5` | `ch5-06` | Thiết kế và kiểm thử thuật toán tìm kiếm & sắp xếp | `TH-ALG03.md` | `ch5-practices.json` | CLO5 |

---

## 6. Hệ thống Đánh giá học phần

### 6.1. Kiểm tra cuối chương (`quizzes/ch*-quiz.json`)

| Mã bài kiểm tra | Chương | Tên bài kiểm tra | Ngân hàng | Đề chuẩn | Thời gian | Điểm đạt | Mở khóa | Tệp nguồn |
| :--- | :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `quiz-ch1` | `ch1` | Kiểm tra cuối chương 1 • Tin học văn phòng | 20 câu | 10 câu | 15 phút | ≥ 7/10 | `ch2` | `quizzes/ch1-quiz.json` |
| `quiz-ch2` | `ch2` | Kiểm tra cuối chương 2 • Hệ điều hành & Máy tính | 15 câu | 10 câu | 15 phút | ≥ 7/10 | `ch3` | `quizzes/ch2-quiz.json` |
| `quiz-ch3` | `ch3` | Kiểm tra cuối chương 3 • Mạng máy tính & Internet | 18 câu | 10 câu | 15 phút | ≥ 7/10 | `ch4` | `quizzes/ch3-quiz.json` |
| `quiz-ch4` | `ch4` | Kiểm tra cuối chương 4 • An toàn & Bảo mật | 18 câu | 10 câu | 15 phút | ≥ 7/10 | `ch5` | `quizzes/ch4-quiz.json` |
| `quiz-ch5` | `ch5` | Kiểm tra cuối chương 5 • Tư duy thuật toán | 15 câu | 10 câu | 15 phút | ≥ 7/10 | `final-exam` | `quizzes/ch5-quiz.json` |

### 6.2. Bài thi Tổng kết Cuối kỳ (`quizzes/final-exam.json`)

- **Mã bài thi:** `quiz-final` (`type: "final-exam"`) — mở sau khi sinh viên vượt qua cả 5 bài kiểm tra cuối chương (`ch1..ch5`).
- **Phần Lý thuyết tổng hợp (`60%` trọng số cuối kỳ):** `25` câu trắc nghiệm (`Q-FINAL-01`..`Q-FINAL-25`, đúng `5` câu/chương), thời gian `40` phút, ngưỡng đạt tối thiểu **`18/25` (`72%`)**.
- **Phần Thực hành Capstone (`40%` trọng số cuối kỳ — `TH-FINAL-01`, rubric 10 điểm):** Dự án tổng hợp **Hệ thống Báo cáo & Phân tích Học vụ Khoa CNTT** gồm 3 nhiệm vụ liên chương:
  1. **Nhiệm vụ 1 (Chương 1):** Lập bảng điểm và phân tích kết quả học tập trên Excel (tham chiếu tuyệt đối, `IF`/`VLOOKUP`, Pivot Table + biểu đồ) → Soạn báo cáo Word chuẩn Styles/Mục lục tự động + Mail Merge phiếu báo kết quả (`Alt+F9` định dạng số/ngày).
  2. **Nhiệm vụ 2 (Chương 2–3–4):** Tổ chức cây thư mục học vụ bằng lệnh CLI, xuất kết quả chẩn đoán mạng (`ipconfig`, `ping`, `tracert`, `nslookup`), tạo mã băm `SHA-256` kiểm tra tính toàn vẹn tệp `.zip` và lập kế hoạch sao lưu `3-2-1`.
  3. **Nhiệm vụ 3 (Chương 5):** Thiết kế lưu đồ, giả mã/Python xử lý danh sách điểm học phần, lập bảng vết `Trace Table`, đánh giá độ phức tạp Big-O và viết bộ ca kiểm thử (Normal, Boundary, Edge phát hiện lỗi `Off-by-one`).

---

## 7. Ma trận Chuẩn đầu ra (CLO × Thành phần đánh giá)

| Thành phần đánh giá | Trọng số HP | Quy mô & Hình thức | CLO1 | CLO2 | CLO3 | CLO4 | CLO5 |
| :--- | :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| **1. Chuyên cần & Tự học bài giảng (37 bài)** | `10%` | Hoàn thành đọc lý thuyết & câu hỏi tự kiểm tra cuối bài | Có | Có | Có | Có | Có |
| **2. Thực hành theo chương (24 bài)** | `25%` | Nộp sản phẩm thực hành chấm theo Rubric 10 điểm (`TH-W01..TH-ALG03`) | (11) | (3) | (4) | (3) | (3) |
| **3. Kiểm tra cuối chương (5 chương)** | `25%` | 5 bài × 10 câu / 15 phút (Ngân hàng 86 câu, đạt ≥ 7/10) | Có | Có | Có | Có | Có |
| **4. Thi Tổng kết — Trắc nghiệm (60% CK)** | `24%` | `quiz-final`: 25 câu / 40 phút (5 câu/chương, đạt ≥ 18/25) | (5) | (5) | (5) | (5) | (5) |
| **5. Thi Tổng kết — Capstone (40% CK)** | `16%` | `TH-FINAL-01`: 3 nhiệm vụ tích hợp liên chương (Rubric 10 điểm) | (NV1) | (NV2) | (NV2) | (NV2) | (NV3) |
| **Tổng cộng** | **`100%`** | **Đáp ứng toàn diện 5/5 chuẩn đầu ra** | **Đạt** | **Đạt** | **Đạt** | **Đạt** | **Đạt** |

---

## 8. Quy chế qua chương & Chính sách ôn tập – thi lại

1. **Trình tự học tập:** Chương 1 (`ch1`) được mở sẵn từ đầu học kỳ (`unlockedByDefault: true`). Sinh viên học tuần tự từng chương để đảm bảo kiến thức nền tảng.
2. **Điều kiện qua chương:** Sau khi hoàn thành bài giảng và bài thực hành trọng tâm, sinh viên làm bài **Kiểm tra cuối chương** (`10` câu trắc nghiệm rút từ ngân hàng `15–20` câu trong `15` phút). Đạt từ **`7/10` (`70%`)** trở lên để hoàn thành chương và mở khóa chương kế tiếp (hoàn thành Chương 5 sẽ mở khóa Bài thi Tổng kết Cuối kỳ `quiz-final`).
3. **Phản hồi học tập:** Sau khi nộp bài kiểm tra, hệ thống cung cấp giải thích chi tiết cho từng câu hỏi và gợi ý mã bài học (`lessonId`) cần ôn lại đối với các câu trả lời chưa chính xác.
4. **Hết thời gian làm bài:** Khi hết `15` phút (kiểm tra chương) hoặc `40` phút (thi cuối kỳ), hệ thống tự động nộp các đáp án đã chọn; câu bỏ trống tính `0` điểm.
5. **Chính sách ôn tập và thi lại (`unlimitedRetries: true`):** Sinh viên được ôn tập và làm lại bài kiểm tra chương không giới hạn số lần cho đến khi đạt chuẩn `7/10`; mọi tiến độ bài học, bài thực hành và kết quả các chương đã đạt đều được bảo lưu đầy đủ.

---

## 9. Áp dụng Phương pháp Học Tập Chủ Động DEEP-CS v2.0

Phiên bản chuẩn học thuật (`standard`) tích hợp đồng bộ khung sư phạm **DEEP-CS v2.0** (tổ chức tri thức theo mức trừu tượng `Z1`–`Z4`, mô hình khối Schulte và vòng lặp truy vấn PRIMM) vào đủ `5` chương (`ch1`..`ch5`), `17` trạm phân nhánh (`stationDag`) và `37` bài giảng (`ch1-01`..`ch5-06`) thông qua trường `deepCs` trong `db.standard.json`:

1. **Vòng lặp học tập 4 Nhịp tinh gọn (`① Chạm → ② Đoán → ③ Làm → ④ Neo`):**
   - **① Chạm (*Explore*):** Tiếp cận tình huống học thuật hoặc doanh nghiệp thực tế để xây dựng trực giác khái niệm trước khi đi vào thao tác/cú pháp.
   - **② Đoán (*Trace*):** Tự dự đoán kết quả thực thi và chọn **Mức độ tự tin (1–5)** trước khi đối chiếu đáp án để rèn tư duy dò vết.
   - **③ Làm (*Build*):** Thực hành trên 24 bài thực hành chuẩn hóa `TH-*.md`; khi gặp khó khăn có thể mở **Gợi ý Socratic từng bước** không bị trừ điểm.
   - **④ Neo (*Anchor*):** Xác định rõ giới hạn của ví dụ trực quan ban đầu, chuyển sang cơ chế thực thi lõi (**Notional Machine**) và ghi nhận vào **Nhật ký Học tập**.
2. **Hiệu chuẩn 2 trục chống Ảo giác hiểu bài:** Đối chiếu đồng thời *Độ tự tin chủ quan (1–5)* và *Kết quả thực chứng* để phân loại 4 trạng thái (*Thành thạo đã hiệu chuẩn*, *Ảo giác hiểu bài*, *Thành thạo còn mong manh*, *Khoảng trống đã nhận diện*). Các câu trả lời **Tự tin cao (≥ 4/5) nhưng Sai** được tự động lưu vào *Nhật ký Học tập* và ưu tiên nhắc ôn tập sau `1` ngày (`T+1d`).
3. **Điểm gãy ví dụ trực quan → Notional Machine:** Mỗi bài giảng trong 37 bài đều cung cấp bản đối chiếu giữa mô hình trực giác ban đầu, tình huống biên khiến mô hình đó sai lệch (ví dụ sai thứ tự nhánh `IF`, vỡ bảng mã `UTF-8`, ẩn Track Changes bằng `No Markup`, nhầm ổ khóa HTTPS với uy tín nội dung, bỏ qua thiên kiến AI ngoài phân phối, lỗi biên `Off-by-one`) và mô hình hoạt động chính xác của hệ thống máy tính.
4. **Đồ thị ràng buộc tiền đề 2D (`stationDag` 17 trạm), Kiểm tra Miễn trừ 3 phút & Tự tạo Lộ trình Cá nhân:**
   - 5 chương được mở rộng thành đồ thị phân nhánh `17` trạm (`R1-Z1`..`R5-Z3`, `max fan-in ≤ 2`, `3` cửa vào song song `R1-Z1`, `R2-Z1`, `R5-Z1` và `4` liên kết mềm liên vùng) với 3 trạng thái rõ ràng (`Đang khóa`, `Sẵn sàng`, `Đã xong`) cùng 4 tuyến học gợi ý (`Lộ trình Toàn khóa`, `Sẵn sàng đi làm: Văn phòng, Công sở Số & AI An toàn`, `Tuyến Ứng dụng & Hệ điều hành`, `Tuyến Mạng & An toàn Thông tin`).
   - Sinh viên có thể chọn trạm/chương mục tiêu để hệ thống tự dựng lộ trình học tối thiểu hợp lệ; người học đã có kiến thức nền tảng vững ở phần tiền đề có thể làm bài **Kiểm tra Miễn trừ Tiền đề 3 phút** (`ch2`..`ch5`, gồm `2` câu *Predict* + `1` câu *Quick-Fix*, đạt `≥ 80%`) để nhận xác nhận **`Miễn trừ có xác thực`** và mở học ngay mục tiêu.
5. **Nhật ký Học tập & Ôn tập ngắt quãng `1–3–7–21` ngày:** Theo dõi độ bền trí nhớ theo công thức $R(t) = e^{-t/S}$; khi $R(t) < 0{,}75$, hệ thống hiển thị lời nhắc ôn tập bằng bài toán chuyển giao (*Transfer Prompt*) hoàn toàn mới mà không khóa tiến độ đã hoàn thành.
