# Chương 3 • Mạng máy tính & Internet

> **Học phần:** CSE122 • Tin học đại cương  
> **Quy mô chương:** `7 bài học lý thuyết • 4 bài thực hành • 1 bài Kiểm tra cuối chương (quiz-ch3)`  
> **Điều kiện hoàn thành chương:** Hoàn thành nội dung học tập và đạt **≥ 7/10 điểm** bài Kiểm tra cuối chương 3 (`quiz-ch3`) để mở khóa Chương 4.

---

## Tổng quan học thuật của Chương 3

Chương 3 trang bị cho sinh viên nền tảng kiến thức và kỹ năng thực hành cốt lõi về **Mạng máy tính và Internet** — hạ tầng truyền thông kết nối mọi hệ thống thông tin hiện đại. Nội dung đi từ kiến trúc mạng cục bộ (LAN), thiết bị kết nối phần cứng và môi trường truyền dẫn (cáp đồng Ethernet, sóng vô tuyến Wi-Fi, hệ thống cáp quang biển quốc tế truyền tải hơn 99% lưu lượng Internet xuyên lục địa), đến bộ giao thức nền tảng **TCP/IP**, hệ thống định danh **IP/MAC**, phân giải tên miền **DNS**, cấu trúc **URL**, hoạt động của **World Wide Web (HTTP/HTTPS)**, kỹ năng chẩn đoán sự cố mạng bằng dòng lệnh và năng lực khai thác **Điện toán đám mây** cùng tìm kiếm học thuật nâng cao.

---

## Chuẩn đầu ra Chương 3 (CLO3)

Sau khi hoàn thành Chương 3, sinh viên có khả năng:
1. Phân loại được các quy mô mạng máy tính (**PAN, LAN, MAN, WAN, Internet**), so sánh kiến trúc **Client–Server** và **Peer-to-Peer (P2P)**, nhận diện đúng chức năng của **Modem, Router, Switch, Access Point** và phân tích ưu, nhược điểm các môi trường truyền dẫn.
2. Trình bày được nguyên lý **Chuyển mạch gói (Packet Switching)**, kiến trúc 4 tầng mô hình **TCP/IP**, phân biệt giao thức **TCP** và **UDP**, địa chỉ **MAC** và **IP**, chuẩn **IPv4/IPv6**, dải **Private/Public IP** cùng cơ chế **DHCP** và **NAT**.
3. Mô tả được cây phân cấp và quy trình phân giải tên miền **DNS**, tách đúng 6 thành phần của **URL** (`scheme`, `host`, `port`, `path`, `query`, `fragment`) và nhận diện được các đường dẫn giả mạo (**Phishing URL**).
4. Phân biệt rõ **Internet** và **World Wide Web (WWW)**, giải thích chu trình **HTTP Request–Response**, các phương thức (`GET`, `POST`, `PUT`, `DELETE`), mã trạng thái (`200`, `301`, `403`, `404`, `500`), vai trò của **Cookie** và cơ chế bảo mật **HTTPS/TLS**.
5. Đọc hiểu 4 chỉ số chất lượng đường truyền (**Bandwidth, Latency, Jitter, Packet Loss**), sử dụng thành thạo `ipconfig`, `ping`, `tracert`, `nslookup` và **Chrome/Edge DevTools (Network)** để kiểm tra, phân tích và khoanh vùng sự cố kết nối mạng.
6. Phân biệt các mô hình **Điện toán đám mây (IaaS, PaaS, SaaS)**, áp dụng thành thạo toán tử tìm kiếm học thuật nâng cao (`"..."`, `site:`, `filetype:`, `-`, `OR`) và thiết lập phân quyền chia sẻ tài liệu nhóm an toàn (`Viewer`, `Commenter`, `Editor`).
7. Vận hành thành thạo **giao tiếp và cộng tác công sở số**: viết Email chuẩn khung **BLUF** (phân biệt `To`/`CC`/`BCC`, Rules/Filters, Schedule Send, Out-of-Office), tổ chức lịch và họp trực tuyến an toàn (Agenda, chia sẻ 1 cửa sổ, Biên bản họp `MoM` & Action Items, luồng thảo luận Teams/Slack), quản trị không gian số (`Shared Drive`/`SharePoint`, Kanban, Forms-to-Sheet, Version History) và dùng AI tóm tắt chuỗi trao đổi có kiểm chứng nguồn.

---

## Lộ trình học tập Chương 3

```mermaid
flowchart TD
    B01["ch3-01: Tổng quan mạng & Thiết bị kết nối (LAN/WAN, Router, Switch, Cáp quang)"] --> B02["ch3-02: Mô hình TCP/IP, Gói tin & Địa chỉ IP (IPv4/IPv6, DHCP, NAT)"]
    B02 --> B03["ch3-03: Hệ thống phân giải tên miền DNS & Giải phẫu URL"]
    B03 --> B04["ch3-04: World Wide Web & Giao thức HTTP/HTTPS"]
    B04 --> B05["ch3-05: Công cụ chẩn đoán mạng (ipconfig, ping, tracert, nslookup)"]
    B05 --> B06["ch3-06: Dịch vụ đám mây & Cộng tác trực tuyến"]
    B06 --> B07["ch3-07: Giao tiếp và vận hành công sở số (Email BLUF, Họp trực tuyến, Kanban)"]
    B07 --> GATE["Kiểm tra cuối chương 3 (quiz-ch3): 10 câu / 15 phút — Đạt ≥ 7/10 mở Chương 4"]

    B02 -.-> TH01["TH-NET01: Cấu hình IP & Chẩn đoán đường truyền mạng"]
    B05 -.-> TH01
    B03 -.-> TH02["TH-NET02: Quan sát HTTP Request & Response với DevTools"]
    B04 -.-> TH02
    B06 -.-> TH03["TH-NET03: Tìm kiếm học thuật nâng cao & Không gian đám mây"]
    B07 -.-> TH04["TH-NET04: Email BLUF, Biên bản họp MoM & Vận hành Kanban/Forms-to-Sheet"]
```

---

## Danh mục Chi tiết Bài học & Bài thực hành

### Phần A — Hệ thống 7 Bài học Lý thuyết (`lessons/`)

| Mã bài | Tên bài học | Thời lượng đọc | Thực hành gắn kết | Trọng tâm kiến thức |
| :---: | :--- | :---: | :---: | :--- |
| **`ch3-01`** | [Tổng quan mạng máy tính và thiết bị kết nối](../lessons/ch3-01-tong-quan-mang-may-tinh-va-thiet-bi-ket-noi.md) | `10 phút` | — | LAN/MAN/WAN, Client–Server vs P2P, Modem, Router, Switch, Access Point, Wi-Fi, Ethernet & cáp quang biển quốc tế. |
| **`ch3-02`** | [Mô hình TCP/IP và địa chỉ IP](../lessons/ch3-02-mo-hinh-tcp-ip-va-dia-chi-ip.md) | `12 phút` | `TH-NET01` | Chuyển mạch gói Packet Switching, 4 tầng TCP/IP, TCP vs UDP, MAC vs IP, IPv4/IPv6, Private/Public IP, DHCP & NAT. |
| **`ch3-03`** | [Hệ thống phân giải tên miền DNS và giải phẫu URL](../lessons/ch3-03-he-thong-phan-giai-ten-mien-dns-va-giai-phau-url.md) | `12 phút` | `TH-NET02` | Chu trình phân giải DNS, bóc tách đầy đủ 6 thành phần URL (`scheme`, `host`, `port`, `path`, `query`, `fragment`), nhận diện Phishing URL. |
| **`ch3-04`** | [World Wide Web và giao thức HTTP/HTTPS](../lessons/ch3-04-world-wide-web-va-giao-thuc-http-https.md) | `12 phút` | `TH-NET02` | Internet vs Web, chu trình Request–Response, `GET`/`POST`/`PUT`/`DELETE`, mã trạng thái `200`/`301`/`403`/`404`/`500`, Cookie & mã hóa TLS. |
| **`ch3-05`** | [Công cụ chẩn đoán mạng và kiểm tra kết nối](../lessons/ch3-05-cong-cu-chan-doan-mang-va-kiem-tra-ket-noi.md) | `12 phút` | `TH-NET01` | Bandwidth, Latency, Jitter, Packet Loss; thực hành đọc hiểu `ipconfig`, `ping`, `tracert`, `nslookup` và quy trình khoanh vùng sự cố 4 bước. |
| **`ch3-06`** | [Dịch vụ đám mây và cộng tác trực tuyến](../lessons/ch3-06-dich-vu-dam-may-va-cong-tac-truc-tuyen.md) | `10 phút` | `TH-NET03` | IaaS/PaaS/SaaS, lưu trữ và phân quyền `Viewer`/`Commenter`/`Editor`, toán tử tìm kiếm nâng cao (`site:`, `filetype:`), cộng tác đồng bộ & bất đồng bộ. |
| **`ch3-07`** | [Giao tiếp và vận hành công sở số](../lessons/ch3-07-giao-tiep-va-van-hanh-cong-so-so.md) | `12 phút` | `TH-NET04` | Email chuyên nghiệp (BLUF, `To`/`CC`/`BCC`, Rules, Schedule Send, Out-of-Office), họp trực tuyến an toàn & `MoM`, Shared Drive/SharePoint, Kanban, Forms-to-Sheet & AI tóm tắt có kiểm chứng. |

### Phần B — Hệ thống 4 Bài thực hành (`practices/`)

| Mã TH | Tên bài thực hành | Thời lượng | Bài học chính | Thang điểm |
| :---: | :--- | :---: | :---: | :---: |
| **`TH-NET01`** | [Khám phá cấu hình IP và chẩn đoán đường truyền mạng](../practices/TH-NET01.md) | `40 phút` | `ch3-05` (liên kết `ch3-01`, `ch3-02`) | `10 điểm` |
| **`TH-NET02`** | [Quan sát HTTP Request & Response với trình duyệt DevTools](../practices/TH-NET02.md) | `40 phút` | `ch3-04` (liên kết `ch3-03`) | `10 điểm` |
| **`TH-NET03`** | [Tìm kiếm học thuật nâng cao và tổ chức không gian đám mây](../practices/TH-NET03.md) | `35 phút` | `ch3-06` (liên kết `ch3-03`) | `10 điểm` |
| **`TH-NET04`** | [Giao tiếp Email BLUF, Biên bản họp MoM và vận hành Kanban/Forms-to-Sheet](../practices/TH-NET04.md) | `40 phút` | `ch3-07` (liên kết `ch3-06`) | `10 điểm` |

---

## Quy định Kiểm tra cuối chương 3 (`quiz-ch3`)

Sau khi hoàn thành 7 bài học và 4 bài thực hành, sinh viên thực hiện bài **Kiểm tra cuối chương 3** ([quizzes/ch3-quiz.json](../quizzes/ch3-quiz.json)) để xác nhận chuẩn đầu ra CLO3:

| Thông số đánh giá | Quy định chi tiết |
| :--- | :--- |
| **Mã bài kiểm tra** | `quiz-ch3` (`type: chapter-gate`) |
| **Cấu trúc đề** | **10 câu hỏi trắc nghiệm** (rút từ ngân hàng **18 câu** `Q-CH3-01..Q-CH3-18`, phủ đều `ch3-01..ch3-07`) |
| **Thời gian làm bài** | **15 phút** |
| **Ngưỡng đạt chuẩn** | Tối thiểu **7/10 điểm** để hoàn thành Chương 3 và **mở khóa Chương 4 (`ch4`)** |
| **Quy chế thi lại** | **Không giới hạn lượt làm lại** (`unlimitedRetries: true`), hiển thị lời giải chi tiết sau khi nộp bài |

---

**Điều hướng chương trình:** [Chương 2: Hệ điều hành & Máy tính](./ch2-readme.md) | [Đề cương học phần CSE122](../CURRICULUM.md) | [Chương 4: An toàn & Bảo mật ](./ch4-readme.md)
