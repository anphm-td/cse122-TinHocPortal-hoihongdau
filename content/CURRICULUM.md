# Đề cương chi tiết học phần CSE122 • Tin học đại cương (TinHocPortal)

> **Mã học phần:** `CSE122`  
> **Tên học phần:** Tin học đại cương (*Introduction to Computing*)  
> **Số tín chỉ:** `3` tín chỉ (`45` tiết: `27` tiết lý thuyết & đánh giá + `18` tiết thực hành)  
> **Nền tảng học tập:** TinHocPortal — Học Tin học qua thực hành theo hành trình lặn 5 tầng đại dương (`0 – 11.000m`)  
> **Cấu trúc nội dung:** `5` chương · `31` bài giảng · `18` bài thực hành · `5` bài kiểm tra Đấu Trùm qua chương · `1` Bài thi Tổng kết Cuối kỳ

---

## 1. Mục tiêu và Chuẩn đầu ra học phần (CLO1–CLO5)

Học phần **CSE122 • Tin học đại cương** trang bị cho sinh viên năm nhất nền tảng toàn diện từ kỹ năng tin học văn phòng ứng dụng đến hiểu biết hệ thống máy tính, mạng Internet, an toàn thông tin và tư duy thuật toán cốt lõi. Sau khi hoàn thành học phần, sinh viên đạt được 5 chuẩn đầu ra (Course Learning Outcomes — CLO):

| Mã CLO | Nội dung Chuẩn đầu ra học phần | Mức độ Bloom | Chương trọng tâm |
| :--- | :--- | :---: | :---: |
| **CLO1** | Sử dụng thành thạo bộ công cụ tin học văn phòng (Word Styles, Bảng biểu, Mục lục tự động, Mail Merge; Excel hàm tính toán, lọc/sắp xếp, biểu đồ; PowerPoint thuyết trình; Email & Cloud) để tạo sản phẩm học thuật và công việc đúng chuẩn. | Vận dụng (Apply) | Chương 1 |
| **CLO2** | Trình bày và giải thích được kiến trúc máy tính Von Neumann, cơ chế phối hợp CPU–RAM–Bộ nhớ, biểu diễn nhị phân, vai trò hệ điều hành, quản lý tiến trình, hệ thống tệp/đường dẫn và tối ưu tài nguyên hệ thống. | Hiểu & Vận dụng (Understand/Apply) | Chương 2 |
| **CLO3** | Phân tích được nguyên lý mạng máy tính và Internet (LAN/WAN, mô hình TCP/IP, chuyển mạch gói, IPv4/IPv6, Subnet, DNS, HTTP/HTTPS, dịch vụ Cloud) và sử dụng được công cụ dòng lệnh cơ bản để kiểm tra kết nối, phân giải tên miền và tìm kiếm học thuật hiệu quả. | Hiểu & Phân tích (Understand/Analyze) | Chương 3 |
| **CLO4** | Vận dụng được nguyên lý an toàn thông tin (Tam giác CIA, xác thực đa yếu tố 2FA/Passkey, mã hóa đối xứng/bất đối xứng, hàm băm SHA-256, chứng chỉ SSL/TLS, phòng chống Phishing/Mã độc, sao lưu 3-2-1) để bảo vệ tài khoản và dữ liệu cá nhân. | Vận dụng & Phân tích (Apply/Analyze) | Chương 4 |
| **CLO5** | Áp dụng tư duy tính toán để phân rã bài toán, biểu diễn thuật toán bằng lưu đồ và mã giả, kiểm chứng thuật toán bằng bảng dò vết (Trace Table) cho cấu trúc rẽ nhánh/vòng lặp, và đánh giá hiệu năng thuật toán tìm kiếm/sắp xếp cơ bản theo ký hiệu Big-O. | Vận dụng & Phân tích (Apply/Analyze) | Chương 5 |

---

## 2. Bản đồ 5 tầng đại dương (`0 – 11.000m`)

TinHocPortal tổ chức 5 chương CSE122 theo ẩn dụ **hành trình lặn từ bề mặt xuống đáy sâu Rãnh Mariana (`0 – 11.000m`)**: càng lặn sâu, người học đi từ tầng giao diện ứng dụng quen thuộc xuống tới tầng lõi thuật toán của khoa học máy tính.

```mermaid
flowchart TD
    Z1["Tầng 1 • Mặt Trời (0–200m)<br/>Chương 1: Tin học văn phòng<br/>Trùm: Cá Mập Trắng Lớn 🦈"]
    Z2["Tầng 2 • Ánh Sáng Yếu (200–1.000m)<br/>Chương 2: Hệ điều hành & Máy tính<br/>Trùm: Mực Ma Cà Rồng 🦑"]
    Z3["Tầng 3 • Vực Tối (1.000–4.000m)<br/>Chương 3: Mạng máy tính & Internet<br/>Trùm: Cá Cần Câu Vực Sâu 🐟"]
    Z4["Tầng 4 • Vực Sâu (4.000–6.000m)<br/>Chương 4: An toàn & Bảo mật<br/>Trùm: Bạch Tuộc Dumbo 🐙"]
    Z5["Tầng 5 • Rãnh Đại Dương (6.000–11.000m)<br/>Chương 5: Tư duy thuật toán<br/>Trùm: Cá Ốc Rãnh Mariana 🐌"]
    FIN["Chinh phục 11.000m<br/>Bài thi Tổng kết Cuối kỳ (quiz-final)<br/>25 câu trắc nghiệm + Capstone liên chương"]

    Z1 -->|"Đấu Trùm Ch1 ≥ 7/10"| Z2
    Z2 -->|"Đấu Trùm Ch2 ≥ 7/10"| Z3
    Z3 -->|"Đấu Trùm Ch3 ≥ 7/10"| Z4
    Z4 -->|"Đấu Trùm Ch4 ≥ 7/10"| Z5
    Z5 -->|"Đấu Trùm Ch5 ≥ 7/10"| FIN
```

| Chương | Tầng đại dương & Độ sâu | Sinh vật biểu tượng (Trùm) | Tầng Khoa học Máy tính | Cầu nối sư phạm | Trọng tâm kiến thức |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Chương 1 (`ch1`)** | **Tầng 1 • Mặt Trời (Sunlight)**<br/>`0–200m` | Cá Mập Trắng Lớn 🦈 | Tầng Ứng dụng (*Application Layer*) | Nơi ánh sáng và người dùng gặp nhau trực tiếp: soạn thảo, bảng tính và thuyết trình ở tầng ứng dụng bề mặt. | Word Styles & Mail Merge, Excel Hàm & Biểu đồ, PowerPoint, Email & Cloud |
| **Chương 2 (`ch2`)** | **Tầng 2 • Ánh Sáng Yếu (Twilight)**<br/>`200–1.000m` | Mực Ma Cà Rồng 🦑 | Tầng Hệ thống & Phần cứng (*OS & Hardware*) | Lặn qua bề mặt ứng dụng để thấy CPU, RAM, hệ thống tệp và hệ điều hành điều phối tài nguyên bên dưới. | Kiến trúc Von Neumann, CPU & RAM, Tiến trình OS, Cây thư mục & Đường dẫn |
| **Chương 3 (`ch3`)** | **Tầng 3 • Vực Tối (Midnight)**<br/>`1.000–4.000m` | Cá Cần Câu Vực Sâu 🐟 | Tầng Mạng & Internet (*Network Layer*) | Như hệ thống cáp quang ngầm xuyên đại dương: giải thích gói tin, địa chỉ IP, DNS và giao thức web toàn cầu. | Mô hình TCP/IP, Chuyển mạch gói, IPv4/IPv6 & Subnet, DNS & HTTP/HTTPS |
| **Chương 4 (`ch4`)** | **Tầng 4 • Vực Sâu (Abyssal)**<br/>`4.000–6.000m` | Bạch Tuộc Dumbo 🐙 | Tầng An toàn & Bảo mật (*Security Layer*) | Dưới áp suất lớn của rủi ro mạng, dữ liệu cần lớp giáp bảo vệ: xác thực, mã hóa và phòng chống mã độc. | Tam giác CIA, Mật khẩu mạnh & 2FA, Mã hóa & TLS/SHA-256, Phishing & 3-2-1 |
| **Chương 5 (`ch5`)** | **Tầng 5 • Rãnh Đại Dương (Hadal Trench)**<br/>`6.000–11.000m` | Cá Ốc Rãnh Mariana 🐌 | Tầng Lõi Thuật toán (*Algorithm Core*) | Đáy lõi sâu nhất của khoa học máy tính: phân rã bài toán, lưu đồ, cấu trúc điều khiển làm nền cho mọi phần mềm. | Phân rã bài toán, Lưu đồ & Mã giả, Rẽ nhánh & Vòng lặp, Tìm kiếm/Sắp xếp & Big-O |

---

## 3. Phân bổ thời lượng (`3 tín chỉ = 45 tiết`)

| Học phần / Chương | Số bài giảng | Số bài thực hành | Tiết Lý thuyết & Đánh giá | Tiết Thực hành | Tổng số tiết | Chuẩn đầu ra |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Chương 1 • Tin học văn phòng** | 8 | 7 | 6 | 7 | **13** | CLO1 |
| **Chương 2 • Hệ điều hành & Máy tính** | 6 | 3 | 5 | 3 | **8** | CLO2 |
| **Chương 3 • Mạng máy tính & Internet** | 6 | 3 | 5 | 3 | **8** | CLO3 |
| **Chương 4 • An toàn & Bảo mật** | 5 | 2 | 4 | 2 | **6** | CLO4 |
| **Chương 5 • Tư duy thuật toán** | 6 | 3 | 5 | 3 | **8** | CLO5 |
| **Ôn tập tổng hợp & Thi Tổng kết Cuối kỳ** | — | 1 Capstone | 2 | 0 | **2** | CLO1–CLO5 |
| **Tổng cộng** | **31** | **18 (+1 Capstone)** | **27** | **18** | **45** | **CLO1–CLO5** |

---

## 4. Danh mục chi tiết 31 bài giảng

### Chương 1 • Tin học văn phòng (`8` bài giảng · `0–200m`)

| STT | Mã bài | Tệp Markdown | Tên bài giảng | Phân loại | Thực hành liên kết | CLO |
| :---: | :--- | :--- | :--- | :---: | :---: | :---: |
| 1 | `ch1-01` | `ch1-01-gioi-thieu-bo-office.md` | Giới thiệu bộ Office | Bài học | `TH-W01` | CLO1 |
| 2 | `ch1-02` | `ch1-02-word-styles-va-dinh-dang.md` | Word: Styles và định dạng | Bài học | `TH-W01` | CLO1 |
| 3 | `ch1-03` | `ch1-03-word-bang-bieu-va-muc-luc.md` | Word: Bảng biểu và mục lục | Bài học | `TH-W03` | CLO1 |
| 4 | `ch1-04` | `ch1-04-word-mail-merge-thu-moi.md` | Word: Mail Merge thư mời | Bài học | `TH-W02` | CLO1 |
| 5 | `ch1-05` | `ch1-05-excel-ham-va-bieu-do.md` | Excel: Hàm và biểu đồ | Bài học | `TH-E03` | CLO1 |
| 6 | `ch1-06` | `ch1-06-powerpoint-thuyet-trinh-hieu-qua.md` | PowerPoint: Thuyết trình hiệu quả | Bài học | `TH-P01` | CLO1 |
| 7 | `ch1-07` | `ch1-07-email-cloud-va-trinh-duyet.md` | Email, Cloud và trình duyệt | Bài học | `TH-E02` | CLO1 |
| 8 | `ch1-08` | `ch1-08-on-tap-mail-merge.md` | Ôn tập: Mail Merge trước kiểm tra | Ôn tập | `TH-W02` | CLO1 |

### Chương 2 • Hệ điều hành & Máy tính (`6` bài giảng · `200–1.000m`)

| STT | Mã bài | Tệp Markdown | Tên bài giảng | Phân loại | Thực hành liên kết | CLO |
| :---: | :--- | :--- | :--- | :---: | :---: | :---: |
| 9 | `ch2-01` | `ch2-01-kien-truc-may-tinh-va-von-neumann.md` | Kiến trúc máy tính & Mô hình Von Neumann | Bài học | — | CLO2 |
| 10 | `ch2-02` | `ch2-02-cpu-ram-bo-nho-va-bieu-dien-nhi-phan.md` | CPU, RAM, Bộ nhớ & Biểu diễn nhị phân | Bài học | `TH-OS01` | CLO2 |
| 11 | `ch2-03` | `ch2-03-he-dieu-hanh-va-quan-ly-tien-trinh.md` | Hệ điều hành & Quản lý tiến trình | Bài học | `TH-OS02` | CLO2 |
| 12 | `ch2-04` | `ch2-04-he-thong-tep-thu-muc-va-duong-dan.md` | Hệ thống tệp, thư mục & Đường dẫn | Bài học | `TH-OS03` | CLO2 |
| 13 | `ch2-05` | `ch2-05-thiet-bi-ngoai-vi-driver-va-toi-uu-he-thong.md` | Thiết bị ngoại vi, Driver & Tối ưu hệ thống | Bài học | `TH-OS02` | CLO2 |
| 14 | `ch2-06` | `ch2-06-on-tap-he-dieu-hanh-truoc-kiem-tra.md` | Ôn tập: Hệ điều hành & Máy tính trước kiểm tra | Ôn tập | `TH-OS03` | CLO2 |

### Chương 3 • Mạng máy tính & Internet (`6` bài giảng · `1.000–4.000m`)

| STT | Mã bài | Tệp Markdown | Tên bài giảng | Phân loại | Thực hành liên kết | CLO |
| :---: | :--- | :--- | :--- | :---: | :---: | :---: |
| 15 | `ch3-01` | `ch3-01-tong-quan-mang-may-tinh-lan-wan.md` | Tổng quan mạng máy tính: LAN, WAN & Thiết bị mạng | Bài học | — | CLO3 |
| 16 | `ch3-02` | `ch3-02-mo-hinh-tcp-ip-va-chuyen-mach-goi.md` | Mô hình TCP/IP & Chuyển mạch gói | Bài học | `TH-NET01` | CLO3 |
| 17 | `ch3-03` | `ch3-03-dia-chi-ip-subnet-va-dinh-tuyen.md` | Địa chỉ IPv4/IPv6, Subnet & Định tuyến | Bài học | `TH-NET01` | CLO3 |
| 18 | `ch3-04` | `ch3-04-he-thong-ten-mien-dns-va-giao-thuc-http-https.md` | Hệ thống tên miền DNS & Giao thức HTTP/HTTPS | Bài học | `TH-NET02` | CLO3 |
| 19 | `ch3-05` | `ch3-05-dich-vu-internet-cloud-va-tim-kiem-thong-tin.md` | Dịch vụ Internet, Cloud & Tìm kiếm thông tin học thuật | Bài học | `TH-NET03` | CLO3 |
| 20 | `ch3-06` | `ch3-06-on-tap-mang-may-tinh-truoc-kiem-tra.md` | Ôn tập: Mạng máy tính & Internet trước kiểm tra | Ôn tập | `TH-NET02` | CLO3 |

### Chương 4 • An toàn & Bảo mật (`5` bài giảng · `4.000–6.000m`)

| STT | Mã bài | Tệp Markdown | Tên bài giảng | Phân loại | Thực hành liên kết | CLO |
| :---: | :--- | :--- | :--- | :---: | :---: | :---: |
| 21 | `ch4-01` | `ch4-01-tam-giac-cia-va-cac-moi-de-doa-mang.md` | Tam giác CIA & Các mối đe dọa an toàn thông tin | Bài học | — | CLO4 |
| 22 | `ch4-02` | `ch4-02-xac-thuc-mat-khau-manh-va-2fa.md` | Xác thực, Mật khẩu mạnh & Bảo mật 2 lớp (2FA) | Bài học | `TH-SEC01` | CLO4 |
| 23 | `ch4-03` | `ch4-03-ma-hoa-du-lieu-va-chung-chi-so-tls.md` | Mã hóa dữ liệu, Hàm băm & Chứng chỉ số SSL/TLS | Bài học | `TH-SEC01` | CLO4 |
| 24 | `ch4-04` | `ch4-04-phong-tranh-phishing-ma-doc-va-sao-luu-3-2-1.md` | Phòng tránh Phishing, Mã độc & Chiến lược sao lưu 3-2-1 | Bài học | `TH-SEC02` | CLO4 |
| 25 | `ch4-05` | `ch4-05-on-tap-an-toan-bao-mat-truoc-kiem-tra.md` | Ôn tập: An toàn & Bảo mật trước kiểm tra | Ôn tập | `TH-SEC02` | CLO4 |

### Chương 5 • Tư duy thuật toán (`6` bài giảng · `6.000–11.000m`)

| STT | Mã bài | Tệp Markdown | Tên bài giảng | Phân loại | Thực hành liên kết | CLO |
| :---: | :--- | :--- | :--- | :---: | :---: | :---: |
| 26 | `ch5-01` | `ch5-01-tu-duy-tinh-toan-va-phan-ra-bai-toan.md` | Tư duy tính toán & Phân rã bài toán | Bài học | — | CLO5 |
| 27 | `ch5-02` | `ch5-02-bieu-dien-thuat-toan-luu-do-va-ma-gia.md` | Biểu diễn thuật toán: Lưu đồ & Mã giả | Bài học | `TH-ALG01` | CLO5 |
| 28 | `ch5-03` | `ch5-03-bien-kieu-du-lieu-va-cau-truc-re-nhanh.md` | Biến, Kiểu dữ liệu & Cấu trúc rẽ nhánh | Bài học | `TH-ALG01` | CLO5 |
| 29 | `ch5-04` | `ch5-04-cau-truc-vong-lap-va-duyet-danh-sach.md` | Cấu trúc vòng lặp & Duyệt danh sách | Bài học | `TH-ALG02` | CLO5 |
| 30 | `ch5-05` | `ch5-05-thuat-toan-tim-kiem-sap-xep-va-do-phuc-tap.md` | Thuật toán Tìm kiếm, Sắp xếp & Đánh giá độ phức tạp | Bài học | `TH-ALG03` | CLO5 |
| 31 | `ch5-06` | `ch5-06-on-tap-tu-duy-thuat-toan-truoc-kiem-tra.md` | Ôn tập: Tư duy thuật toán trước kiểm tra | Ôn tập | `TH-ALG03` | CLO5 |

---

## 5. Danh mục 18 bài thực hành (`content/practices/`)

Mỗi bài thực hành gồm `4–5` bước hướng dẫn có cấu trúc, sản phẩm nộp (`deliverable`) rõ ràng và thang điểm `rubric` tổng đúng **10 điểm**.

| STT | Mã bài | Chương | Tên bài thực hành | Công cụ / Phần mềm | Tệp nguồn | CLO |
| :---: | :--- | :---: | :--- | :--- | :--- | :---: |
| 1 | `TH-W01` | `ch1` | Định dạng đơn xin việc & Styles | Microsoft Word | `ch1-practices.json` | CLO1 |
| 2 | `TH-W02` | `ch1` | Tạo thư mời hàng loạt trong Word | Microsoft Word & Excel | `ch1-practices.json` | CLO1 |
| 3 | `TH-W03` | `ch1` | Tạo báo cáo có bảng biểu và mục lục tự động | Microsoft Word | `ch1-practices.json` | CLO1 |
| 4 | `TH-E01` | `ch1` | Bảng điểm sinh viên với hàm SUM/AVERAGE/IF/VLOOKUP | Microsoft Excel | `ch1-practices.json` | CLO1 |
| 5 | `TH-E02` | `ch1` | Lọc, sắp xếp dữ liệu và đồng bộ lên Cloud | Microsoft Excel & OneDrive/Google Drive | `ch1-practices.json` | CLO1 |
| 6 | `TH-E03` | `ch1` | Tạo biểu đồ doanh số | Microsoft Excel | `ch1-practices.json` | CLO1 |
| 7 | `TH-P01` | `ch1` | Thiết kế slide giới thiệu nhóm | Microsoft PowerPoint | `ch1-practices.json` | CLO1 |
| 8 | `TH-OS01` | `ch2` | Khảo sát cấu hình phần cứng (CPU, RAM, Ổ đĩa) & Quy đổi nhị phân–thập phân–byte | Windows System Info / PowerShell | `ch2-practices.json` | CLO2 |
| 9 | `TH-OS02` | `ch2` | Theo dõi tiến trình, tài nguyên CPU/RAM bằng Task Manager & Chẩn đoán ứng dụng treo | Task Manager / Resource Monitor | `ch2-practices.json` | CLO2 |
| 10 | `TH-OS03` | `ch2` | Tổ chức cây thư mục học tập, đường dẫn tuyệt đối/tương đối & Nén/giải nén tệp bằng lệnh/Explorer | File Explorer / Terminal | `ch2-practices.json` | CLO2 |
| 11 | `TH-NET01` | `ch3` | Kiểm tra cấu hình mạng, địa chỉ IP, Gateway & Đo trễ đường truyền (`ipconfig`, `ping`, `tracert`) | Command Prompt / PowerShell | `ch3-practices.json` | CLO3 |
| 12 | `TH-NET02` | `ch3` | Phân giải tên miền DNS (`nslookup`) & Quan sát yêu cầu/phản hồi HTTP/HTTPS bằng DevTools Network | Terminal & Browser DevTools | `ch3-practices.json` | CLO3 |
| 13 | `TH-NET03` | `ch3` | Tìm kiếm học thuật nâng cao với toán tử tìm kiếm & Chia sẻ phân quyền tài liệu trên Cloud | Google Scholar / Cloud Drive | `ch3-practices.json` | CLO3 |
| 14 | `TH-SEC01` | `ch4` | Kiểm toán độ mạnh mật khẩu, thiết lập quy trình 2FA/Passkey & Kiểm tra chứng chỉ HTTPS/Hash SHA-256 tệp tải về | Browser / Authenticator / PowerShell | `ch4-practices.json` | CLO4 |
| 15 | `TH-SEC02` | `ch4` | Phân tích email/URL lừa đảo (Phishing Triage) & Lập kế hoạch sao lưu dữ liệu học tập theo quy tắc 3-2-1 | Email Client & Backup Plan | `ch4-practices.json` | CLO4 |
| 16 | `TH-ALG01` | `ch5` | Phân rã bài toán, vẽ lưu đồ & viết mã giả xếp loại học lực sinh viên (tuần tự + rẽ nhánh) | Draw.io / Pseudocode | `ch5-practices.json` | CLO5 |
| 17 | `TH-ALG02` | `ch5` | Dò vết (Trace Table) vòng lặp tính tổng, đếm điều kiện & tìm giá trị lớn nhất/nhỏ nhất trong danh sách điểm | Bảng tính / Trace Table | `ch5-practices.json` | CLO5 |
| 18 | `TH-ALG03` | `ch5` | So sánh Tìm kiếm tuần tự vs Tìm kiếm nhị phân & Mô phỏng sắp xếp nổi bọt (Bubble Sort) từng bước | Bảng tính / Mô phỏng | `ch5-practices.json` | CLO5 |

---

## 6. Hệ thống Đánh giá: 5 bài Đấu Trùm qua chương & 1 Bài thi Tổng kết Cuối kỳ

### 6.1. 5 bài kiểm tra Đấu Trùm cuối chương (`content/quizzes/ch*-quiz.json`)

| Mã bài thi | Chương | Trùm đại dương | Ngân hàng câu hỏi | Số câu đề chuẩn | Thời gian | Điểm đạt | Mở khóa | Tệp nguồn |
| :--- | :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `quiz-ch1` | `ch1` | Cá Mập Trắng Lớn 🦈 (`100 HP`) | 15 câu (`Q-CH1-01..15`) | 10 câu | 15 phút | ≥ 7/10 | `ch2` | `ch1-quiz.json` |
| `quiz-ch2` | `ch2` | Mực Ma Cà Rồng 🦑 (`100 HP`) | 15 câu (`Q-CH2-01..15`) | 10 câu | 15 phút | ≥ 7/10 | `ch3` | `ch2-quiz.json` |
| `quiz-ch3` | `ch3` | Cá Cần Câu Vực Sâu 🐟 (`100 HP`) | 15 câu (`Q-CH3-01..15`) | 10 câu | 15 phút | ≥ 7/10 | `ch4` | `ch3-quiz.json` |
| `quiz-ch4` | `ch4` | Bạch Tuộc Dumbo 🐙 (`100 HP`) | 15 câu (`Q-CH4-01..15`) | 10 câu | 15 phút | ≥ 7/10 | `ch5` | `ch4-quiz.json` |
| `quiz-ch5` | `ch5` | Cá Ốc Rãnh Mariana 🐌 (`100 HP`) | 15 câu (`Q-CH5-01..15`) | 10 câu | 15 phút | ≥ 7/10 | `final-exam` | `ch5-quiz.json` |

### 6.2. Bài thi Tổng kết Cuối kỳ (`content/quizzes/final-exam.json`)

- **Mã bài thi:** `quiz-final` (`type: "final-exam"`)
- **Điều kiện mở khóa:** Đã hoàn thành và vượt qua cả 5 bài Đấu Trùm (`ch1`, `ch2`, `ch3`, `ch4`, `ch5`).
- **Cấu trúc gồm 2 phần:**
  1. **Phần Lý thuyết tổng hợp (`60%` trọng số):** `25` câu trắc nghiệm (`Q-FINAL-01`..`Q-FINAL-25`, đúng `5` câu/chương), thời gian làm bài `40` phút, điểm đạt tối thiểu **`18/25` (`72%`)**. Câu hỏi thiên về tình huống ứng dụng và phân tích liên hệ thực tế.
  2. **Phần Thực hành Capstone liên chương (`40%` trọng số — thang điểm `10`):** Gồm 3 nhiệm vụ nối tiếp nhau tích hợp trọn 5 chương:
     - **Nhiệm vụ 1 (Chương 1):** Xử lý bảng điểm Excel (hàm + biểu đồ) → Tạo báo cáo Word chuẩn Styles/Mục lục tự động + Mail Merge phiếu báo kết quả.
     - **Nhiệm vụ 2 (Chương 2–3–4):** Tổ chức cây thư mục học phần & đường dẫn chuẩn, xuất log kiểm tra mạng (`ipconfig`, `ping`, `nslookup`), tạo mã băm `SHA-256` kiểm tra toàn vẹn gói nộp bài và lập phương án sao lưu `3-2-1`.
     - **Nhiệm vụ 3 (Chương 5):** Vẽ lưu đồ và viết mã giả xử lý bảng điểm (phân loại học lực, tính trung bình, tìm điểm cao nhất) kèm bảng dò vết `Trace Table`.

---

## 7. Ma trận phủ Chuẩn đầu ra (CLO × Đánh giá)

| Thành phần đánh giá | Trọng số điểm HP | Hình thức & Quy mô | CLO1 | CLO2 | CLO3 | CLO4 | CLO5 |
| :--- | :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| **1. Chuyên cần & Bài giảng (31 bài)** | `10%` | Hoàn thành đọc lý thuyết, video & tự kiểm tra nhanh | ✓ | ✓ | ✓ | ✓ | ✓ |
| **2. Thực hành theo chương (18 bài)** | `25%` | Nộp sản phẩm thực hành chấm theo Rubric 10 điểm (`TH-W01..TH-ALG03`) | ✓ (`7`) | ✓ (`3`) | ✓ (`3`) | ✓ (`2`) | ✓ (`3`) |
| **3. Kiểm tra Đấu Trùm (5 chương)** | `25%` | 5 bài × 10 câu / 15 phút (Ngân hàng 75 câu, đạt ≥ 7/10) | ✓ (`quiz-ch1`) | ✓ (`quiz-ch2`) | ✓ (`quiz-ch3`) | ✓ (`quiz-ch4`) | ✓ (`quiz-ch5`) |
| **4. Thi Tổng kết — Trắc nghiệm (60% CK)** | `24%` | `quiz-final`: 25 câu / 40 phút (`5` câu mỗi chương, đạt ≥ 18/25) | ✓ (`5` câu) | ✓ (`5` câu) | ✓ (`5` câu) | ✓ (`5` câu) | ✓ (`5` câu) |
| **5. Thi Tổng kết — Capstone (40% CK)** | `16%` | Đề thực hành tổng hợp 3 nhiệm vụ liên chương (Rubric 10 điểm) | ✓ (NV1) | ✓ (NV2) | ✓ (NV2) | ✓ (NV2) | ✓ (NV3) |
| **Tổng cộng** | **`100%`** | **Phủ toàn diện 5/5 chuẩn đầu ra** | **Đạt** | **Đạt** | **Đạt** | **Đạt** | **Đạt** |

---

## 8. Quy chế mở khóa chương & Chính sách ôn tập – thi lại

1. **Khởi đầu hành trình:** Chương 1 (`ch1` — Tầng Mặt Trời `0–200m`) được mở khóa sẵn ngay khi sinh viên tham gia khóa học (`unlockedByDefault: true`).
2. **Điều kiện mở khóa chương tiếp theo (Cổng Đấu Trùm):**
   - Sinh viên hoàn thành các bài giảng và bài thực hành trọng tâm trong chương hiện tại.
   - Tham gia bài kiểm tra **Đấu Trùm cuối chương**: `10` câu trắc nghiệm ngẫu nhiên/chuẩn từ ngân hàng `15` câu trong **`15` phút**.
   - Đạt tối thiểu **`7/10` điểm (`70%`)** để hạ Trùm và tự động mở khóa chương kế tiếp (riêng vượt qua Trùm Chương 5 sẽ mở khóa **Bài thi Tổng kết Cuối kỳ `quiz-final`**).
3. **Cơ chế Đấu Trùm & Bình Oxy:**
   - Mỗi Trùm có `100 HP`; mỗi câu trả lời đúng gây `10` sát thương (`10%` máu Trùm).
   - Mỗi lần thử thách sinh viên có `3` bình oxy (`oxygenTanks: 3`). Nếu trả lời sai vượt quá khả năng chịu đựng (hết oxy) hoặc chưa đạt `7/10`, thử thách kết thúc và hệ thống gợi ý chính xác các bài học (`lessonId`) cần ôn lại ("sửa tàu") kèm giải thích chi tiết từng câu sai.
4. **Hết thời gian làm bài:** Khi đồng hồ đếm ngược kết thúc (`15` phút với Đấu Trùm, `40` phút với Thi Tổng kết), hệ thống tự động lưu toàn bộ các đáp án đã chọn; câu chưa trả lời tính `0` điểm.
5. **Không giới hạn lượt ôn tập & thi lại (`unlimitedRetries: true`):**
   - Sinh viên được phép ôn tập bài giảng và thi lại **không giới hạn số lần** cho đến khi đạt chuẩn.
   - Mọi tiến độ bài giảng đã hoàn thành, bài thực hành đã nộp và lịch sử các lần kiểm tra đều được bảo lưu đầy đủ; không bao giờ bị mất tiến độ hay bị khóa ngược các chương đã mở.
