# Đề cương học phần CSE122 • Tin học đại cương (Phiên bản Đại dương — TinHocPortal)

> **Mã học phần:** `CSE122`  
> **Tên học phần:** Tin học đại cương (*Introduction to Computing*)  
> **Phiên bản:** `ocean-themed` (Có chủ đề Đại dương `0 – 11.000m`)  
> **Số tín chỉ:** `3` tín chỉ (`45` tiết: `27` tiết lý thuyết & đánh giá + `18` tiết thực hành)  
> **Quy mô học liệu:** `5` chương · `37` bài giảng · `24` bài thực hành chi tiết · `5` bài Đấu Trùm qua chương (ngân hàng `86` câu) · `1` Bài thi Tổng kết Cuối kỳ + Dự án Capstone

---

## 1. Mục tiêu và Chuẩn đầu ra học phần (CLO1–CLO5)

Học phần **CSE122 • Tin học đại cương** trang bị cho sinh viên năm nhất nền tảng toàn diện từ kỹ năng tin học văn phòng chuyên nghiệp đến hiểu biết hệ thống máy tính, mạng Internet, an toàn thông tin và tư duy thuật toán cốt lõi. Sau khi hoàn thành học phần, sinh viên đạt 5 chuẩn đầu ra (Course Learning Outcomes — CLO):

| Mã CLO | Nội dung Chuẩn đầu ra học phần | Mức độ Bloom | Chương trọng tâm |
| :--- | :--- | :---: | :---: |
| **CLO1** | Sử dụng thành thạo bộ công cụ tin học văn phòng hiện đại (Word Styles, Bảng biểu, Section Break & Mục lục tự động, Mail Merge + Switch `Alt+F9`, cộng tác Track Changes/Content Controls/PDF sạch siêu dữ liệu; Excel tham chiếu ô, hàm `IF`/`VLOOKUP`/`XLOOKUP`, làm sạch dữ liệu & Data Validation, mảng động `FILTER`/`UNIQUE`/`SORT`, Power Query, biểu đồ & Dashboard KPI Pivot Table; PowerPoint Slide Master; và ứng dụng AI văn phòng theo khung CGSE có kiểm chứng) để tạo sản phẩm học thuật và công việc. | Vận dụng (Apply) | Chương 1 |
| **CLO2** | Giải thích được kiến trúc máy tính Von Neumann, biểu diễn nhị phân (`KiB` vs `KB`, mã hóa `UTF-8`), cơ chế quản lý tiến trình của hệ điều hành, tổ chức hệ thống tệp/đường dẫn, thao tác giao diện dòng lệnh CLI (PowerShell/Bash) và nguyên lý cấu hình/ảo hóa (VM & Container). | Hiểu & Vận dụng (Understand/Apply) | Chương 2 |
| **CLO3** | Phân tích được kiến trúc mạng máy tính và Internet (LAN/WAN, mô hình TCP/IP, địa chỉ IPv4/IPv6, DNS & giải phẫu URL, HTTP/HTTPS & phân tích DevTools Network, công cụ chẩn đoán mạng `ipconfig`/`ping`/`tracert`/`nslookup`, dịch vụ đám mây IaaS/PaaS/SaaS, tìm kiếm học thuật nâng cao và vận hành giao tiếp công sở số: Email BLUF/BCC, họp trực tuyến an toàn, MoM, Kanban). | Hiểu & Phân tích (Understand/Analyze) | Chương 3 |
| **CLO4** | Vận dụng được nguyên lý an toàn thông tin (Tam giác CIA, nhận diện Phishing/Kỹ nghệ xã hội, xác thực đa yếu tố MFA/Passkeys & trình quản lý mật khẩu, mã hóa dữ liệu, hàm băm `SHA-256`, tường lửa & VPN, quyền riêng tư, chiến lược sao lưu `3-2-1`, phân loại dữ liệu 4 cấp & ẩn danh PII theo Nghị định 13/2023/NĐ-CP, phòng chống Shadow AI/Prompt Injection/Macro `.xlsm` và kiểm định thiên kiến AI). | Vận dụng & Phân tích (Apply/Analyze) | Chương 4 |
| **CLO5** | Áp dụng tư duy máy tính để phân rã bài toán theo mô hình IPO, biểu diễn thuật toán bằng lưu đồ & giả mã/Python, kiểm chứng cấu trúc rẽ nhánh và vòng lặp bằng bảng vết (`Trace Table`), triển khai tìm kiếm/sắp xếp cơ bản kèm độ phức tạp Big-O và thiết kế ca kiểm thử (Normal/Boundary/Edge, bắt lỗi `Off-by-one`). | Vận dụng & Phân tích (Apply/Analyze) | Chương 5 |

---

## 2. Bản đồ 5 tầng đại dương (`0 – 11.000m`) & Thông số UI Figma

TinHocPortal tổ chức 5 chương CSE122 theo hành trình lặn từ mặt biển xuống đáy sâu Rãnh Mariana (`0 – 11.000m`): càng lặn sâu, người học đi từ tầng giao diện ứng dụng bề mặt xuống tới tầng lõi thuật toán của Khoa học Máy tính.

```mermaid
flowchart TD
    Z1["Tầng 1 • Mặt Trời (0–200m)<br/>Chương 1: Tin học văn phòng<br/>Trùm: Cá Mập Trắng Lớn "]
    Z2["Tầng 2 • Ánh Sáng Yếu (200–1.000m)<br/>Chương 2: Hệ điều hành & Máy tính<br/>Trùm: Mực Ma Cà Rồng "]
    Z3["Tầng 3 • Vực Tối (1.000–4.000m)<br/>Chương 3: Mạng máy tính & Internet<br/>Trùm: Cá Cần Câu Vực Sâu "]
    Z4["Tầng 4 • Vực Sâu (4.000–6.000m)<br/>Chương 4: An toàn & Bảo mật<br/>Trùm: Bạch Tuộc Dumbo "]
    Z5["Tầng 5 • Rãnh Đại Dương (6.000–11.000m)<br/>Chương 5: Tư duy thuật toán<br/>Trùm: Cá Ốc Rãnh Mariana "]
    FIN["Chinh phục 11.000m<br/>Bài thi Tổng kết Cuối kỳ (quiz-final)<br/>25 câu trắc nghiệm + Capstone Thám hiểm 11.000m"]

    Z1 -->|"Đấu Trùm Ch1 ≥ 7/10"| Z2
    Z2 -->|"Đấu Trùm Ch2 ≥ 7/10"| Z3
    Z3 -->|"Đấu Trùm Ch3 ≥ 7/10"| Z4
    Z4 -->|"Đấu Trùm Ch4 ≥ 7/10"| Z5
    Z5 -->|"Đấu Trùm Ch5 ≥ 7/10"| FIN
```

| Mã | Tầng đại dương & Độ sâu | Sinh vật Trùm chuẩn | Tầng Khoa học Máy tính | Số lượng | Accent / Nền thẻ Figma | Tài liệu chương |
| :---: | :--- | :--- | :--- | :---: | :---: | :--- |
| **ch1** | **TẦNG 1 • MẶT TRỜI** (`0–200m`) | Cá Mập Trắng Lớn | Tầng Ứng dụng (*Application Layer*) | 12 bài · 11 TH | `#0EA5E9` / `#082F49` | [`chapters/ch1-readme.md`](./chapters/ch1-readme.md) |
| **ch2** | **TẦNG 2 • ÁNH SÁNG YẾU** (`200–1.000m`) | Mực Ma Cà Rồng | Tầng Hệ thống & Phần cứng (*OS & Hardware*) | 6 bài · 3 TH | `#3B82F6` / `#0B2545` | [`chapters/ch2-readme.md`](./chapters/ch2-readme.md) |
| **ch3** | **TẦNG 3 • VỰC TỐI** (`1.000–4.000m`) | Cá Cần Câu Vực Sâu | Tầng Mạng & Internet (*Network Layer*) | 7 bài · 4 TH | `#06B6D4` / `#083344` | [`chapters/ch3-readme.md`](./chapters/ch3-readme.md) |
| **ch4** | **TẦNG 4 • VỰC SÂU** (`4.000–6.000m`) | Bạch Tuộc Dumbo | Tầng An toàn & Bảo mật (*Security Layer*) | 6 bài · 3 TH | `#10B981` / `#062E2B` | [`chapters/ch4-readme.md`](./chapters/ch4-readme.md) |
| **ch5** | **TẦNG 5 • RÃNH ĐẠI DƯƠNG** (`6.000–11.000m`) | Cá Ốc Rãnh Mariana | Tầng Lõi Thuật toán (*Algorithm Core*) | 6 bài · 3 TH | `#8B5CF6` / `#1E1B4B` | [`chapters/ch5-readme.md`](./chapters/ch5-readme.md) |
| **Tổng** | **5 tầng đại dương (`0–11.000m`)** | **5 Trùm chuẩn** | **Toàn khóa CSE122** | **37 bài · 24 TH** | `#061325` / `#0C1E35` | `curriculum/ocean-themed/` |

---

## 3. Dữ liệu Copy Nhanh Gắn Vào Các Card Trang Chủ Trên Figma

### Card 01 — `TẦNG 1 • MẶT TRỜI` (`12 bài học • 11 bài thực hành • 0–200m • Trùm: Cá Mập Trắng Lớn`)
```text
BÀI HỌC (12 bài • Bộ lọc: Word | Excel | PowerPoint | AI Văn phòng)
01 Định dạng đoạn văn bản [Word]
02 Làm việc với bảng biểu [Word]
03 Tạo mục lục tự động [Word]
04 Mail Merge thư mời hàng loạt [Word]
05 Địa chỉ ô và hàm tính toán cơ bản [Excel]
06 Hàm điều kiện và tra cứu dữ liệu [Excel]
07 Trực quan hóa biểu đồ và Pivot Table [Excel]
08 Thiết kế Slide và thuyết trình chuyên nghiệp [PowerPoint]
09 Cộng tác soạn thảo, Biểu mẫu tương tác và Xử lý PDF chuyên nghiệp [Word]
10 Làm sạch dữ liệu, Data Validation và Excel hiện đại [Excel]
11 Power Query, Dashboard KPI và Tự động hóa [Excel]
12 Ứng dụng AI trong Tin học văn phòng [AI Văn phòng]

BÀI THỰC HÀNH (11 bài)
TH-W01 Soạn thảo và chuẩn hóa văn bản hành chính [Word]
TH-W02 Thiết kế biểu mẫu và lịch trình bằng bảng biểu [Word]
TH-W03 Dàn trang báo cáo và tạo mục lục tự động [Word]
TH-W04 Trộn thư mời và giấy chứng nhận hàng loạt [Word]
TH-W05 Cộng tác tài liệu, biểu mẫu Content Controls và xuất PDF sạch siêu dữ liệu [Word]
TH-E01 Lập bảng điểm và thống kê kết quả học tập [Excel]
TH-E02 Phân tích dữ liệu khảo sát với VLOOKUP và Pivot Table [Excel]
TH-E03 Làm sạch dữ liệu CSV/ERP, Data Validation và XLOOKUP/Dynamic Arrays [Excel]
TH-E04 Hợp nhất dữ liệu bằng Power Query và dựng Dashboard KPI 1 trang [Excel]
TH-P01 Xây dựng bộ Slide bảo vệ dự án với Slide Master [PowerPoint]
TH-AI01 Ứng dụng AI trong văn phòng kèm nhật ký kiểm chứng [AI Văn phòng]
```

### Card 02 — `TẦNG 2 • ÁNH SÁNG YẾU` (`6 bài học • 3 bài thực hành • 200–1.000m • Trùm: Mực Ma Cà Rồng`)
```text
BÀI HỌC (6 bài)
01 Kiến trúc máy tính & Von Neumann
02 Hệ đếm nhị phân & Biểu diễn thông tin
03 Tổng quan HĐH & Quản lý tiến trình
04 Hệ thống tệp tin & Lưu trữ
05 Giao diện dòng lệnh CLI cơ bản
06 Cấu hình hệ thống, phần mềm & Ảo hóa

BÀI THỰC HÀNH (3 bài)
TH-OS01 Khảo sát cấu hình phần cứng và giám sát tiến trình
TH-OS02 Tổ chức cây thư mục và quản lý tệp tin khoa học
TH-OS03 Tự động hóa thao tác tệp tin bằng dòng lệnh (CLI)
```

### Card 03 — `TẦNG 3 • VỰC TỐI` (`7 bài học • 4 bài thực hành • 1.000–4.000m • Trùm: Cá Cần Câu Vực Sâu`)
```text
BÀI HỌC (7 bài)
01 Tổng quan mạng & Thiết bị kết nối
02 Mô hình TCP/IP & Địa chỉ IP
03 Hệ thống DNS & Giải phẫu URL
04 World Wide Web & HTTP/HTTPS
05 Công cụ chẩn đoán mạng
06 Dịch vụ đám mây & Cộng tác trực tuyến
07 Giao tiếp và vận hành công sở số

BÀI THỰC HÀNH (4 bài)
TH-NET01 Khám phá cấu hình IP và chẩn đoán đường truyền mạng
TH-NET02 Quan sát HTTP Request & Response với trình duyệt DevTools
TH-NET03 Tìm kiếm học thuật nâng cao và tổ chức không gian đám mây
TH-NET04 Giao tiếp Email BLUF, Biên bản họp MoM và vận hành Kanban/Forms-to-Sheet
```

### Card 04 — `TẦNG 4 • VỰC SÂU` (`6 bài học • 3 bài thực hành • 4.000–6.000m • Trùm: Bạch Tuộc Dumbo`)
```text
BÀI HỌC (6 bài)
01 Tam giác CIA & Các mối đe dọa số
02 Tấn công Phishing & Kỹ nghệ xã hội
03 Xác thực đa yếu tố & Quản lý mật khẩu
04 Mã hóa dữ liệu, Tường lửa & VPN
05 Quyền riêng tư, Sao lưu 3-2-1 & Đạo đức số
06 An toàn dữ liệu AI và đạo đức số doanh nghiệp

BÀI THỰC HÀNH (3 bài)
TH-SEC01 Thiết lập lá chắn tài khoản với trình quản lý mật khẩu và 2FA
TH-SEC02 Phân tích tình huống Phishing và lập kế hoạch sao lưu 3-2-1
TH-SEC03 Phân loại dữ liệu 4 cấp, ẩn danh PII trước khi dùng AI & kiểm định Shadow AI
```

### Card 05 — `TẦNG 5 • RÃNH ĐẠI DƯƠNG` (`6 bài học • 3 bài thực hành • 6.000–11.000m • Trùm: Cá Ốc Rãnh Mariana`)
```text
BÀI HỌC (6 bài)
01 Tư duy máy tính & Quy trình giải quyết bài toán
02 Biểu diễn thuật toán bằng giả mã & lưu đồ
03 Biến, kiểu dữ liệu & Cấu trúc rẽ nhánh
04 Cấu trúc vòng lặp & Kiểm soát luồng
05 Bài toán tìm kiếm & Sắp xếp cơ bản
06 Kiểm thử, gỡ lỗi & Tối ưu hóa thuật toán

BÀI THỰC HÀNH (3 bài)
TH-ALG01 Phân tích Input–Output và vẽ lưu đồ thuật toán thực tế
TH-ALG02 Mô phỏng cấu trúc rẽ nhánh, vòng lặp và lập bảng vết
TH-ALG03 Thiết kế và kiểm thử thuật toán tìm kiếm & sắp xếp
```

---

## 4. Phân bổ thời lượng (`3 tín chỉ = 45 tiết`)

| Học phần / Chương | Số bài giảng | Số bài thực hành | Tiết Lý thuyết & Đánh giá | Tiết Thực hành | Tổng số tiết | Chuẩn đầu ra |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Chương 1 • Tin học văn phòng** | 12 | 11 | 7 | 7 | **14** | CLO1 |
| **Chương 2 • Hệ điều hành & Máy tính** | 6 | 3 | 4 | 3 | **7** | CLO2 |
| **Chương 3 • Mạng máy tính & Internet** | 7 | 4 | 5 | 3 | **8** | CLO3 |
| **Chương 4 • An toàn & Bảo mật** | 6 | 3 | 5 | 2 | **7** | CLO4 |
| **Chương 5 • Tư duy thuật toán** | 6 | 3 | 4 | 3 | **7** | CLO5 |
| **Ôn tập tổng hợp & Thi Tổng kết Cuối kỳ** | — | 1 Capstone | 2 | 0 | **2** | CLO1–CLO5 |
| **Tổng cộng** | **37** | **24 (+1 Capstone)** | **27** | **18** | **45** | **CLO1–CLO5** |

---

## 5. Danh mục chi tiết 37 bài giảng (`lessons/`)

### Chương 1 • Tin học văn phòng (`12` bài giảng · `0–200m`)

| STT | Mã bài | Tệp Markdown | Tên bài giảng | Độ sâu | Thực hành liên kết | CLO |
| :---: | :--- | :--- | :--- | :---: | :---: | :---: |
| 1 | `ch1-01` | `ch1-01-dinh-dang-doan-van-ban.md` | Định dạng đoạn văn bản | `15m` | `TH-W01` | CLO1 |
| 2 | `ch1-02` | `ch1-02-lam-viec-voi-bang-bieu.md` | Làm việc với bảng biểu | `40m` | `TH-W02` | CLO1 |
| 3 | `ch1-03` | `ch1-03-tao-muc-luc-tu-dong.md` | Tạo mục lục tự động | `65m` | `TH-W03` | CLO1 |
| 4 | `ch1-04` | `ch1-04-mail-merge-thu-moi-hang-loat.md` | Mail Merge thư mời hàng loạt | `90m` | `TH-W04` | CLO1 |
| 5 | `ch1-05` | `ch1-05-dia-chi-o-va-ham-tinh-toan-co-ban.md` | Địa chỉ ô và hàm tính toán cơ bản | `115m` | `TH-E01` | CLO1 |
| 6 | `ch1-06` | `ch1-06-ham-dieu-kien-va-tra-cuu-du-lieu.md` | Hàm điều kiện và tra cứu dữ liệu | `145m` | `TH-E01` | CLO1 |
| 7 | `ch1-07` | `ch1-07-truc-quan-hoa-bieu-do-va-pivot-table.md` | Trực quan hóa biểu đồ và Pivot Table | `170m` | `TH-E02` | CLO1 |
| 8 | `ch1-08` | `ch1-08-thiet-ke-slide-va-thuyet-trinh-chuyen-nghiep.md` | Thiết kế Slide và thuyết trình chuyên nghiệp | `200m` | `TH-P01` | CLO1 |
| 9 | `ch1-09` | `ch1-09-cong-tac-soan-thao-bieu-mau-va-pdf.md` | Cộng tác soạn thảo, Biểu mẫu tương tác và Xử lý PDF chuyên nghiệp | `150m` | `TH-W05` | CLO1 |
| 10 | `ch1-10` | `ch1-10-lam-sach-du-lieu-data-validation-va-excel-hien-dai.md` | Làm sạch dữ liệu, Data Validation và Excel hiện đại | `165m` | `TH-E03` | CLO1 |
| 11 | `ch1-11` | `ch1-11-power-query-dashboard-kpi-va-tu-dong-hoa.md` | Power Query, Dashboard KPI và Tự động hóa | `185m` | `TH-E04` | CLO1 |
| 12 | `ch1-12` | `ch1-12-ung-dung-ai-trong-tin-hoc-van-phong.md` | Ứng dụng AI trong Tin học văn phòng | `200m` | `TH-AI01` | CLO1 |

### Chương 2 • Hệ điều hành & Máy tính (`6` bài giảng · `200–1.000m`)

| STT | Mã bài | Tệp Markdown | Tên bài giảng | Độ sâu | Thực hành liên kết | CLO |
| :---: | :--- | :--- | :--- | :---: | :---: | :---: |
| 13 | `ch2-01` | `ch2-01-kien-truc-may-tinh-va-nguyen-ly-von-neumann.md` | Kiến trúc máy tính & Von Neumann | `300m` | — | CLO2 |
| 14 | `ch2-02` | `ch2-02-he-dem-nhi-phan-va-bieu-dien-thong-tin.md` | Hệ đếm nhị phân & Biểu diễn thông tin | `440m` | `TH-OS01` | CLO2 |
| 15 | `ch2-03` | `ch2-03-tong-quan-he-dieu-hanh-va-quan-ly-tien-trinh.md` | Tổng quan HĐH & Quản lý tiến trình | `580m` | `TH-OS01` | CLO2 |
| 16 | `ch2-04` | `ch2-04-he-thong-tep-tin-va-quan-ly-luu-tru.md` | Hệ thống tệp tin & Lưu trữ | `720m` | `TH-OS02` | CLO2 |
| 17 | `ch2-05` | `ch2-05-giao-dien-dong-lenh-cli-co-ban.md` | Giao diện dòng lệnh CLI cơ bản | `860m` | `TH-OS03` | CLO2 |
| 18 | `ch2-06` | `ch2-06-cau-hinh-he-thong-phan-mem-va-ao-hoa.md` | Cấu hình hệ thống, phần mềm & Ảo hóa | `1.000m` | `TH-OS02` | CLO2 |

### Chương 3 • Mạng máy tính & Internet (`7` bài giảng · `1.000–4.000m`)

| STT | Mã bài | Tệp Markdown | Tên bài giảng | Độ sâu | Thực hành liên kết | CLO |
| :---: | :--- | :--- | :--- | :---: | :---: | :---: |
| 19 | `ch3-01` | `ch3-01-tong-quan-mang-may-tinh-va-thiet-bi-ket-noi.md` | Tổng quan mạng & Thiết bị kết nối | `1.500m` | — | CLO3 |
| 20 | `ch3-02` | `ch3-02-mo-hinh-tcp-ip-va-dia-chi-ip.md` | Mô hình TCP/IP & Địa chỉ IP | `2.000m` | `TH-NET01` | CLO3 |
| 21 | `ch3-03` | `ch3-03-he-thong-phan-giai-ten-mien-dns-va-giai-phau-url.md` | Hệ thống DNS & Giải phẫu URL | `2.500m` | `TH-NET02` | CLO3 |
| 22 | `ch3-04` | `ch3-04-world-wide-web-va-giao-thuc-http-https.md` | World Wide Web & HTTP/HTTPS | `3.000m` | `TH-NET02` | CLO3 |
| 23 | `ch3-05` | `ch3-05-cong-cu-chan-doan-mang-va-kiem-tra-ket-noi.md` | Công cụ chẩn đoán mạng | `3.500m` | `TH-NET01` | CLO3 |
| 24 | `ch3-06` | `ch3-06-dich-vu-dam-may-va-cong-tac-truc-tuyen.md` | Dịch vụ đám mây & Cộng tác trực tuyến | `4.000m` | `TH-NET03` | CLO3 |
| 25 | `ch3-07` | `ch3-07-giao-tiep-va-van-hanh-cong-so-so.md` | Giao tiếp và vận hành công sở số | `4.000m` | `TH-NET04` | CLO3 |

### Chương 4 • An toàn & Bảo mật (`6` bài giảng · `4.000–6.000m`)

| STT | Mã bài | Tệp Markdown | Tên bài giảng | Độ sâu | Thực hành liên kết | CLO |
| :---: | :--- | :--- | :--- | :---: | :---: | :---: |
| 26 | `ch4-01` | `ch4-01-tam-giac-bao-mat-cia-va-cac-moi-de-doa-so.md` | Tam giác CIA & Các mối đe dọa số | `4.400m` | — | CLO4 |
| 27 | `ch4-02` | `ch4-02-tan-cong-lua-dao-phishing-va-ky-nghe-xa-hoi.md` | Tấn công Phishing & Kỹ nghệ xã hội | `4.800m` | `TH-SEC02` | CLO4 |
| 28 | `ch4-03` | `ch4-03-xac-thuc-da-yeu-to-va-quan-ly-mat-khau-an-toan.md` | Xác thực đa yếu tố & Quản lý mật khẩu | `5.200m` | `TH-SEC01` | CLO4 |
| 29 | `ch4-04` | `ch4-04-ma-hoa-du-lieu-tuong-lua-va-mang-rieng-ao-vpn.md` | Mã hóa dữ liệu, Tường lửa & VPN | `5.600m` | `TH-SEC01` | CLO4 |
| 30 | `ch4-05` | `ch4-05-quyen-rieng-tu-sao-luu-3-2-1-va-dao-duc-so.md` | Quyền riêng tư, Sao lưu 3-2-1 & Đạo đức số | `6.000m` | `TH-SEC02` | CLO4 |
| 31 | `ch4-06` | `ch4-06-an-toan-du-lieu-ai-va-dao-duc-so-doanh-nghiep.md` | An toàn dữ liệu AI và đạo đức số doanh nghiệp | `6.000m` | `TH-SEC03` | CLO4 |

### Chương 5 • Tư duy thuật toán (`6` bài giảng · `6.000–11.000m`)

| STT | Mã bài | Tệp Markdown | Tên bài giảng | Độ sâu | Thực hành liên kết | CLO |
| :---: | :--- | :--- | :--- | :---: | :---: | :---: |
| 32 | `ch5-01` | `ch5-01-tu-duy-may-tinh-va-quy-trinh-giai-quyet-bai-toan.md` | Tư duy máy tính & Quy trình giải quyết bài toán | `6.800m` | `TH-ALG01` | CLO5 |
| 33 | `ch5-02` | `ch5-02-bieu-dien-thuat-toan-bang-gia-ma-va-luu-do.md` | Biểu diễn thuật toán bằng giả mã & lưu đồ | `7.600m` | `TH-ALG01` | CLO5 |
| 34 | `ch5-03` | `ch5-03-bien-kieu-du-lieu-va-cau-truc-re-nhanh.md` | Biến, kiểu dữ liệu & Cấu trúc rẽ nhánh | `8.400m` | `TH-ALG02` | CLO5 |
| 35 | `ch5-04` | `ch5-04-cau-truc-vong-lap-va-kiem-soat-luong-thuc-thi.md` | Cấu trúc vòng lặp & Kiểm soát luồng | `9.200m` | `TH-ALG02` | CLO5 |
| 36 | `ch5-05` | `ch5-05-bai-toan-tim-kiem-va-sap-xep-co-ban.md` | Bài toán tìm kiếm & Sắp xếp cơ bản | `10.100m` | `TH-ALG03` | CLO5 |
| 37 | `ch5-06` | `ch5-06-kiem-thu-go-loi-va-toi-uu-hoa-thuat-toan.md` | Kiểm thử, gỡ lỗi & Tối ưu hóa thuật toán | `11.000m` | `TH-ALG03` | CLO5 |

---

## 6. Danh mục 24 bài thực hành (`practices/`)

Mỗi bài thực hành có đầy đủ tệp hướng dẫn chi tiết (`practices/TH-*.md`, gồm dữ liệu mẫu, bước thực hiện, bảng kiểm) và bản ghi cấu trúc JSON (`practices/ch*-practices.json`) với thang điểm `rubric` tổng đúng **10 điểm**.

| STT | Mã bài | Chương | Bài giảng chính | Tên bài thực hành | Tệp chi tiết | Tệp metadata | CLO |
| :---: | :--- | :---: | :---: | :--- | :--- | :--- | :---: |
| 1 | `TH-W01` | `ch1` | `ch1-01` | Soạn thảo và chuẩn hóa văn bản hành chính | `TH-W01.md` | `ch1-practices.json` | CLO1 |
| 2 | `TH-W02` | `ch1` | `ch1-02` | Thiết kế biểu mẫu và lịch trình bằng bảng biểu | `TH-W02.md` | `ch1-practices.json` | CLO1 |
| 3 | `TH-W03` | `ch1` | `ch1-03` | Dàn trang báo cáo và tạo mục lục tự động | `TH-W03.md` | `ch1-practices.json` | CLO1 |
| 4 | `TH-W04` | `ch1` | `ch1-04` | Trộn thư mời và giấy chứng nhận hàng loạt | `TH-W04.md` | `ch1-practices.json` | CLO1 |
| 5 | `TH-W05` | `ch1` | `ch1-09` | Cộng tác tài liệu, biểu mẫu Content Controls và xuất PDF sạch siêu dữ liệu | `TH-W05.md` | `ch1-practices.json` | CLO1 |
| 6 | `TH-E01` | `ch1` | `ch1-05` | Lập bảng điểm và thống kê kết quả học tập | `TH-E01.md` | `ch1-practices.json` | CLO1 |
| 7 | `TH-E02` | `ch1` | `ch1-07` | Phân tích dữ liệu khảo sát với VLOOKUP và Pivot Table | `TH-E02.md` | `ch1-practices.json` | CLO1 |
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
| 19 | `TH-SEC01` | `ch4` | `ch4-03` | Thiết lập lá chắn tài khoản với trình quản lý mật khẩu và 2FA | `TH-SEC01.md` | `ch4-practices.json` | CLO4 |
| 20 | `TH-SEC02` | `ch4` | `ch4-05` | Phân tích tình huống Phishing và lập kế hoạch sao lưu 3-2-1 | `TH-SEC02.md` | `ch4-practices.json` | CLO4 |
| 21 | `TH-SEC03` | `ch4` | `ch4-06` | Phân loại dữ liệu 4 cấp, ẩn danh PII trước khi dùng AI & kiểm định Shadow AI | `TH-SEC03.md` | `ch4-practices.json` | CLO4 |
| 22 | `TH-ALG01` | `ch5` | `ch5-02` | Phân tích Input–Output và vẽ lưu đồ thuật toán thực tế | `TH-ALG01.md` | `ch5-practices.json` | CLO5 |
| 23 | `TH-ALG02` | `ch5` | `ch5-04` | Mô phỏng cấu trúc rẽ nhánh, vòng lặp và lập bảng vết | `TH-ALG02.md` | `ch5-practices.json` | CLO5 |
| 24 | `TH-ALG03` | `ch5` | `ch5-06` | Thiết kế và kiểm thử thuật toán tìm kiếm & sắp xếp | `TH-ALG03.md` | `ch5-practices.json` | CLO5 |

---

## 7. Hệ thống Đánh giá: 5 Đấu Trùm qua chương & 1 Thi Tổng kết Cuối kỳ

### 7.1. 5 bài kiểm tra Đấu Trùm cuối chương (`quizzes/ch*-quiz.json`)

| Mã bài thi | Chương | Trùm đại dương | Ngân hàng | Đề chuẩn | Thời gian | Điểm đạt | Mở khóa | Tệp nguồn |
| :--- | :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `quiz-ch1` | `ch1` | Cá Mập Trắng Lớn (`100 HP`) | 20 câu | 10 câu | 15 phút | ≥ 7/10 | `ch2` | `quizzes/ch1-quiz.json` |
| `quiz-ch2` | `ch2` | Mực Ma Cà Rồng (`100 HP`) | 15 câu | 10 câu | 15 phút | ≥ 7/10 | `ch3` | `quizzes/ch2-quiz.json` |
| `quiz-ch3` | `ch3` | Cá Cần Câu Vực Sâu (`100 HP`) | 18 câu | 10 câu | 15 phút | ≥ 7/10 | `ch4` | `quizzes/ch3-quiz.json` |
| `quiz-ch4` | `ch4` | Bạch Tuộc Dumbo (`100 HP`) | 18 câu | 10 câu | 15 phút | ≥ 7/10 | `ch5` | `quizzes/ch4-quiz.json` |
| `quiz-ch5` | `ch5` | Cá Ốc Rãnh Mariana (`100 HP`) | 15 câu | 10 câu | 15 phút | ≥ 7/10 | `final-exam` | `quizzes/ch5-quiz.json` |

### 7.2. Bài thi Tổng kết Cuối kỳ (`quizzes/final-exam.json`)

- **Mã bài thi:** `quiz-final` (`type: "final-exam"`) — mở khóa sau khi vượt qua cả 5 Đấu Trùm (`ch1..ch5`).
- **Phần Lý thuyết tổng hợp (`60%`):** `25` câu trắc nghiệm (`Q-FINAL-01`..`Q-FINAL-25`, đúng `5` câu/chương), `40` phút, đạt tối thiểu **`18/25` (`72%`)**.
- **Phần Thực hành Capstone (`40%` — `TH-FINAL-01`, rubric 10 điểm):** Dự án tổng hợp **Báo cáo Chiến dịch Thám hiểm 11.000m TinHocPortal** gồm 3 nhiệm vụ nối tiếp nhau:
  1. **Nhiệm vụ 1 (Chương 1):** Bảng dữ liệu khảo sát Excel (tham chiếu tuyệt đối, `IF`/`VLOOKUP`, Pivot Table + biểu đồ) → Báo cáo Word chuẩn Styles/Mục lục tự động + Mail Merge giấy chứng nhận (`Alt+F9` định dạng số/ngày).
  2. **Nhiệm vụ 2 (Chương 2–3–4):** Tổ chức cây thư mục bằng CLI, xuất log chẩn đoán mạng (`ipconfig`, `ping`, `tracert`, `nslookup`), tạo mã băm `SHA-256` xác minh gói nộp `.zip` và lập phương án sao lưu `3-2-1`.
  3. **Nhiệm vụ 3 (Chương 5):** Lưu đồ + giả mã/Python xử lý tập số liệu độ sâu/nhiệt độ khảo sát, bảng vết `Trace Table`, phân tích Big-O và bộ Test Cases (Normal, Boundary, Edge bắt lỗi `Off-by-one`).

---

## 8. Ma trận phủ Chuẩn đầu ra (CLO × Đánh giá)

| Thành phần đánh giá | Trọng số HP | Quy mô & Hình thức | CLO1 | CLO2 | CLO3 | CLO4 | CLO5 |
| :--- | :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| **1. Tiến độ đọc bài giảng (37 bài)** | `10%` | Đọc ≥ 90% độ dài bài, tự kiểm tra nhanh `<details>` | Có | Có | Có | Có | Có |
| **2. Thực hành theo chương (24 bài)** | `25%` | Nộp sản phẩm theo hướng dẫn `TH-*.md`, chấm Rubric 10đ | (11) | (3) | (4) | (3) | (3) |
| **3. Đấu Trùm qua chương (5 bài)** | `25%` | 5 bài × 10 câu / 15 phút (Ngân hàng 86 câu, đạt ≥ 7/10) | Có | Có | Có | Có | Có |
| **4. Thi Cuối kỳ — Trắc nghiệm (60% CK)** | `24%` | `quiz-final`: 25 câu / 40 phút (5 câu/chương, đạt ≥ 18/25) | (5) | (5) | (5) | (5) | (5) |
| **5. Thi Cuối kỳ — Capstone (40% CK)** | `16%` | `TH-FINAL-01`: 3 nhiệm vụ liên chương (Rubric 10 điểm) | (NV1) | (NV2) | (NV2) | (NV2) | (NV3) |
| **Tổng cộng** | **`100%`** | **Phủ toàn diện 5/5 chuẩn đầu ra** | **Đạt** | **Đạt** | **Đạt** | **Đạt** | **Đạt** |

---

## 9. Quy chế mở khóa chương & Chính sách ôn tập – thi lại

1. **Mở khóa khởi đầu:** Chương 1 (`ch1` — Tầng Mặt Trời `0–200m`) mở khóa sẵn (`unlockedByDefault: true`).
2. **Cổng Đấu Trùm cuối chương:** Đạt tối thiểu **`7/10` (`70%`)** trong `15` phút để hạ Trùm và mở khóa chương kế tiếp (hoàn thành Chương 5 mở khóa `quiz-final`).
3. **Cơ chế HP & Bình Oxy:** Trùm có `100 HP` (mỗi câu đúng gây `10` sát thương); sinh viên có `3` bình oxy (`oxygenTanks: 3`). Khi chưa đạt, hệ thống trả về giải thích chi tiết và chỉ đúng `lessonId` cần ôn tập lại.
4. **Thi lại không giới hạn (`unlimitedRetries: true`):** Sinh viên được ôn tập và thi lại không giới hạn số lần; mọi tiến độ bài học, bài thực hành và chương đã mở khóa đều được bảo lưu vĩnh viễn.

---

## 10. Áp dụng Phương pháp Học Tập DEEP-CS v2.0 trong Hành trình Đại dương

Phiên bản `ocean-themed` tích hợp trọn vẹn kiến trúc sư phạm **DEEP-CS v2.0 — Phương pháp Hải Trình Đại Dương Mở có Ràng Buộc** vào đủ `5` tầng (`ch1`..`ch5`), `17` trạm phân nhánh (`stationDag`) và `37` bài học (`ch1-01`..`ch5-06`) qua dữ liệu `deepCs` trong `db.ocean-themed.json`:

1. **Vòng lặp học tập 4 Nhịp tinh gọn (`① Chạm → ② Đoán → ③ Làm → ④ Neo`):**
   - **① Chạm (*Explore*):** Khởi động tò mò qua hiện tượng và tình huống thám hiểm đại dương `0–11.000m` trước khi chạm cú pháp.
   - **② Đoán (*Trace*):** Cam kết dự đoán kết quả trước khi kiểm chứng, kết hợp chọn **Độ tự tin (1–5)** để hiệu chuẩn siêu nhận thức.
   - **③ Làm (*Build*):** Thực hành trên 24 bài lab `TH-*.md`; khi gặp bế tắc có thể bấm nút **Cần Phao Hỗ Trợ Socratic** hoàn toàn không bị phạt điểm hay trừ oxy.
   - **④ Neo (*Anchor*):** Soi chiếu **Điểm gãy ẩn dụ đại dương → Notional Machine** lõi và lưu dấu mốc vào **Nhật ký Lặn**.
2. **Hiệu chuẩn 2 trục chống Ảo giác hiểu bài:** Hệ thống đối chiếu *Độ tự tin (1–5) × Kết quả thực tế* để nhận diện tức thì 4 trạng thái (*Thành thạo đã hiệu chuẩn*, *Ảo giác hiểu bài*, *Thành thạo còn mong manh*, *Khoảng trống đã nhận diện*). Mọi ca **Tự tin ≥ 4 nhưng Sai** được đánh dấu ưu tiên trong *Nhật ký Lặn* và đặt lịch ôn nóng sau `1` ngày (`T+1d`).
3. **Điểm gãy ẩn dụ → Notional Machine:** Mỗi bài giảng trong 37 bài đều kèm thẻ đối chiếu rõ nơi ẩn dụ bề mặt (ví dụ "đèn nhị phân 0 là trống", "ống dây mạng truyền liền mạch", "ổ khóa HTTPS bảo đảm web uy tín", "AI 95% ở biển nông sẽ đúng ở rãnh sâu") không còn đúng và chuyển sang mô hình thực thi chuẩn của Khoa học Máy tính.
4. **Đồ thị ràng buộc 2D (`stationDag` 17 trạm), Kiểm tra Miễn trừ Sonar 3 phút & Tự tạo Lộ trình Cá nhân:**
   - 5 vùng đại dương trải trên 4 đới độ sâu gồm `17` trạm liên kết theo chốt tiền đề cứng (`max fan-in ≤ 2`, `3` cửa lặn song song `R1-Z1`, `R2-Z1`, `R5-Z1`, `4` hải lưu liên vùng mềm) kèm 3 trạng thái trạm (`Đang khóa`, `Sẵn sàng`, `Đã xong`) và 4 tuyến Hải lưu gợi ý (`route-complete`, `route-workplace-ready`, `route-office-os`, `route-net-security`).
   - Người học chọn bất kỳ trạm/tầng đích nào để động cơ DAG tự động vạch lộ trình hợp lệ; sinh viên đã có nền tảng ở phần tiền đề có thể làm bài **Kiểm tra Miễn trừ Sonar 3 phút** (`ch2`..`ch5`, mỗi bài gồm `2` câu *Predict* + `1` câu *Quick-Fix*, đạt `≥ 80%`) để nhận nhãn **`Miễn trừ Sonar có xác thực`** và mở khóa thẳng mục tiêu.
5. **Nhật ký Lặn & Ôn tập ngắt quãng `1–3–7–21` ngày:** Theo dõi độ bền trí nhớ $R(t) = e^{-t/S}$; khi $R(t) < 0{,}75$, trạm hiển thị lớp **Sương Mù Phù Sa** nhẹ nhàng mời sinh viên giải một bài tập chuyển giao (*Transfer Prompt*) mới trong 60 giây mà không bao giờ khóa lại tiến độ đã mở.
