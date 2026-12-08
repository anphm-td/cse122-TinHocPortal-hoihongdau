# Chương 3 • Mạng máy tính & Internet

> **TẦNG 3 • VỰC TỐI (Midnight Zone / Bathypelagic Zone)** • Độ sâu: `1.000–4.000m`  
> **Sinh vật Trùm tầng:** `Cá Cần Câu Vực Sâu `
> **Quy mô chương:** `7 bài học • 4 bài thực hành • 1 bài Đấu Trùm (quiz-ch3)`  
> **Mã màu giao diện (Figma UI):** Màu nhấn `#06B6D4` (Abyssal Cyan) • Nền thẻ `#083344`

---

## Ý nghĩa Chủ đề Đại dương của Chương 3

Khi tàu lặn vượt qua cột mốc `1.000m`, toàn bộ ánh sáng mặt trời biến mất nhường chỗ cho màn đêm vĩnh cửu của **Tầng Vực Tối (`1.000–4.000m`)** — lãnh địa của **Cá Cần Câu Vực Sâu ** với ánh đèn phát quang sinh học dẫn lối trong bóng tối. Thế nhưng ngay dưới lớp bùn sâu thẳm của đáy biển tối đen ấy lại đang ẩn giấu huyết mạch thông tin vĩ đại nhất của nhân loại: **hàng trăm tuyến cáp quang biển ngầm xuyên đại dương** truyền tải tới **99% lưu lượng Internet quốc tế** bằng những xung ánh sáng laser tốc độ cao!

Trong chương này, người học sẽ theo dấu đường đi của một gói tin ánh sáng từ lúc rời khỏi chiếc laptop cá nhân qua bộ định tuyến Wi-Fi, được đóng gói theo giao thức **TCP/IP**, tra cứu "hải đồ số" **DNS**, băng qua đại dương đến máy chủ **World Wide Web (HTTP/HTTPS)**, làm chủ bộ công cụ chẩn đoán sự cố mạng và không gian cộng tác **Điện toán đám mây**, trước khi bước vào trận **Đấu Trùm Chương 3** cùng **Cá Cần Câu Vực Sâu ** để mở khóa Tầng 4 • Vực Sâu (`4.000–6.000m`).

---

## Chuẩn đầu ra Chương 3 (CLO3)

Sau khi hoàn thành Chương 3, sinh viên có năng lực:
1. Phân loại được quy mô mạng (PAN/LAN/MAN/WAN/Internet), kiến trúc Client–Server vs Peer-to-Peer, vai trò các thiết bị mạng (Modem, Router, Switch, Access Point) và đặc tính môi trường truyền dẫn.
2. Giải thích được cơ chế chuyển mạch gói, 4 tầng mô hình TCP/IP, sự khác biệt TCP vs UDP, địa chỉ MAC vs IP, IPv4 vs IPv6, Private/Public IP cùng cơ chế DHCP và NAT.
3. Mô tả được quy trình phân giải tên miền DNS, giải phẫu đầy đủ 6 thành phần URL và vận dụng để nhận diện sớm liên kết giả mạo (Phishing URL).
4. Phân biệt Internet và World Wide Web, đọc hiểu chu trình HTTP Request–Response, các phương thức (`GET`/`POST`/`PUT`/`DELETE`), mã trạng thái (`200`/`301`/`403`/`404`/`500`), Cookie và cơ chế mã hóa HTTPS/TLS.
5. Sử dụng thành thạo công cụ dòng lệnh (`ipconfig`, `ping`, `tracert`, `nslookup`) và DevTools Network để kiểm tra cấu hình, đo trễ đường truyền và khoanh vùng sự cố mạng.
6. Vận dụng mô hình Điện toán đám mây (IaaS/PaaS/SaaS), toán tử tìm kiếm học thuật nâng cao (`"..."`, `site:`, `filetype:`, `-`, `OR`) và phân quyền chia sẻ an toàn (`Viewer`/`Commenter`/`Editor`).
7. Vận hành thành thạo giao tiếp và cộng tác công sở số: Email BLUF (phân biệt `To`/`CC`/`BCC`, Rules/Filters, Schedule Send, Out-of-Office), lịch họp & họp trực tuyến an toàn (Agenda, chia sẻ 1 cửa sổ, Biên bản họp `MoM` & Action Items, Teams/Slack), không gian số (`Shared Drive`/`SharePoint`, Kanban, Forms-to-Sheet, Version History) và AI tóm tắt có kiểm chứng nguồn.

---

## Dữ liệu gắn trực tiếp vào Card Figma Trang chủ

Sao chép trực tiếp các trường thông tin dưới đây để gắn vào thẻ **Chương 3** trên thiết kế trang chủ **TinHocPortal**:

```text
Nhãn tầng trên:   TẦNG 3 • VỰC TỐI
Badge số thứ tự:  03
Tiêu đề chương:   Chương 3 • Mạng máy tính & Internet
Dòng thông số:    7 bài học • 4 bài thực hành • 1.000–4.000m
Trùm cuối tầng:   Cá Cần Câu Vực Sâu (≥ 7/10 mở Chương 4)
Trạng thái nút:   Xem nội dung
Màu nhấn (Hex):   #06B6D4 (Viền/Chữ nổi bật) | #083344 (Nền Card)

--- DANH SÁCH BÀI HỌC (7 BÀI) ---
ch3-01 Tổng quan mạng máy tính và thiết bị kết nối
ch3-02 Mô hình TCP/IP và địa chỉ IP
ch3-03 Hệ thống phân giải tên miền DNS và giải phẫu URL
ch3-04 World Wide Web và giao thức HTTP/HTTPS
ch3-05 Công cụ chẩn đoán mạng và kiểm tra kết nối
ch3-06 Dịch vụ đám mây và cộng tác trực tuyến
ch3-07 Giao tiếp và vận hành công sở số

--- DANH SÁCH BÀI THỰC HÀNH (4 BÀI) ---
TH-NET01 Khám phá cấu hình IP và chẩn đoán đường truyền mạng
TH-NET02 Quan sát HTTP Request & Response với trình duyệt DevTools
TH-NET03 Tìm kiếm học thuật nâng cao và tổ chức không gian đám mây
TH-NET04 Giao tiếp Email BLUF, Biên bản họp MoM và vận hành Kanban/Forms-to-Sheet
```

---

## Lộ trình Hải trình Chương 3 (`1.000m → 4.000m`)

```mermaid
flowchart TD
    B01["ch3-01 (1.500m): Tổng quan mạng & Thiết bị kết nối (LAN/WAN, Router, Cáp biển)"] --> B02["ch3-02 (2.000m): Mô hình TCP/IP, Gói tin & Địa chỉ IP (IPv4/IPv6, DHCP, NAT)"]
    B02 --> B03["ch3-03 (2.500m): Hệ thống phân giải tên miền DNS & Giải phẫu URL"]
    B03 --> B04["ch3-04 (3.000m): World Wide Web & Giao thức HTTP/HTTPS"]
    B04 --> B05["ch3-05 (3.500m): Công cụ chẩn đoán mạng (ipconfig, ping, tracert, nslookup)"]
    B05 --> B06["ch3-06 (4.000m): Dịch vụ đám mây & Cộng tác trực tuyến"]
    B06 --> B07["ch3-07 (4.000m): Giao tiếp và vận hành công sở số (BLUF, MoM, Kanban)"]
    B07 --> BOSS["Đấu Trùm Chương 3 (quiz-ch3): Cá Cần Câu Vực Sâu — Đạt ≥ 7/10 mở Chương 4"]

    B02 -.-> TH01["TH-NET01 (2.200m): Cấu hình IP & Chẩn đoán đường truyền mạng"]
    B05 -.-> TH01
    B03 -.-> TH02["TH-NET02 (3.200m): Quan sát HTTP Request & Response với DevTools"]
    B04 -.-> TH02
    B06 -.-> TH03["TH-NET03 (4.000m): Tìm kiếm học thuật nâng cao & Không gian đám mây"]
    B07 -.-> TH04["TH-NET04 (4.000m): Email BLUF, MoM & Kanban/Forms-to-Sheet"]
```

---

## Danh mục Chi tiết Bài học & Bài thực hành

### Phần A — Hệ thống 7 Bài học Lý thuyết & Trực quan (`lessons/`)

| Mã bài | Tên bài học | Độ sâu | Thời gian đọc | Thực hành gắn kết | Trọng tâm kiến thức |
| :---: | :--- | :---: | :---: | :---: | :--- |
| **`ch3-01`** | [Tổng quan mạng máy tính và thiết bị kết nối](../lessons/ch3-01-tong-quan-mang-may-tinh-va-thiet-bi-ket-noi.md) | `1.500m` | `10 phút` | — | LAN/MAN/WAN, Client–Server vs P2P, Modem, Router, Switch, Access Point, Wi-Fi & cáp quang biển. |
| **`ch3-02`** | [Mô hình TCP/IP và địa chỉ IP](../lessons/ch3-02-mo-hinh-tcp-ip-va-dia-chi-ip.md) | `2.000m` | `12 phút` | `TH-NET01` | Chuyển mạch gói Packet Switching, 4 tầng TCP/IP, TCP vs UDP, MAC vs IP, IPv4/IPv6, Private/Public IP, DHCP & NAT. |
| **`ch3-03`** | [Hệ thống phân giải tên miền DNS và giải phẫu URL](../lessons/ch3-03-he-thong-phan-giai-ten-mien-dns-va-giai-phau-url.md) | `2.500m` | `12 phút` | `TH-NET02` | Chu trình phân giải DNS, bóc tách đầy đủ 6 thành phần URL (`scheme`, `host`, `port`, `path`, `query`, `fragment`), nhận diện Phishing URL. |
| **`ch3-04`** | [World Wide Web và giao thức HTTP/HTTPS](../lessons/ch3-04-world-wide-web-va-giao-thuc-http-https.md) | `3.000m` | `12 phút` | `TH-NET02` | Internet vs Web, chu trình Request–Response, `GET`/`POST`/`PUT`/`DELETE`, mã trạng thái `200`/`301`/`403`/`404`/`500`, Cookie & mã hóa TLS. |
| **`ch3-05`** | [Công cụ chẩn đoán mạng và kiểm tra kết nối](../lessons/ch3-05-cong-cu-chan-doan-mang-va-kiem-tra-ket-noi.md) | `3.500m` | `12 phút` | `TH-NET01` | Bandwidth, Latency, Jitter, Packet Loss; thực hành đọc hiểu `ipconfig`, `ping`, `tracert`, `nslookup` và khoanh vùng lỗi 4 bước. |
| **`ch3-06`** | [Dịch vụ đám mây và cộng tác trực tuyến](../lessons/ch3-06-dich-vu-dam-may-va-cong-tac-truc-tuyen.md) | `4.000m` | `10 phút` | `TH-NET03` | IaaS/PaaS/SaaS, lưu trữ và phân quyền `Viewer`/`Commenter`/`Editor`, toán tử tìm kiếm nâng cao (`site:`, `filetype:`), cộng tác đồng bộ & bất đồng bộ. |
| **`ch3-07`** | [Giao tiếp và vận hành công sở số](../lessons/ch3-07-giao-tiep-va-van-hanh-cong-so-so.md) | `4.000m` | `12 phút` | `TH-NET04` | Email chuyên nghiệp (BLUF, `To`/`CC`/`BCC`, Rules, Schedule Send, Out-of-Office), họp trực tuyến an toàn & `MoM`, Shared Drive/SharePoint, Kanban, Forms-to-Sheet & AI tóm tắt có kiểm chứng. |

### Phần B — Hệ thống 4 Nhiệm vụ Thực hành (`practices/`)

| Mã TH | Tên nhiệm vụ thực hành | Độ sâu | Thời lượng | Bài học chính | Thang điểm |
| :---: | :--- | :---: | :---: | :---: | :---: |
| **`TH-NET01`** | [Khám phá cấu hình IP và chẩn đoán đường truyền mạng](../practices/TH-NET01.md) | `2.200m` | `40 phút` | `ch3-05` (liên kết `ch3-01`, `ch3-02`) | `10 điểm` |
| **`TH-NET02`** | [Quan sát HTTP Request & Response với trình duyệt DevTools](../practices/TH-NET02.md) | `3.200m` | `40 phút` | `ch3-04` (liên kết `ch3-03`) | `10 điểm` |
| **`TH-NET03`** | [Tìm kiếm học thuật nâng cao và tổ chức không gian đám mây](../practices/TH-NET03.md) | `4.000m` | `35 phút` | `ch3-06` (liên kết `ch3-03`) | `10 điểm` |
| **`TH-NET04`** | [Giao tiếp Email BLUF, Biên bản họp MoM và vận hành Kanban/Forms-to-Sheet](../practices/TH-NET04.md) | `4.000m` | `40 phút` | `ch3-07` (liên kết `ch3-06`) | `10 điểm` |

---

## Quy định Đấu Trùm Chương 3 (`quiz-ch3`)

Sau khi hoàn tất 7 bài học và 4 bài thực hành của Tầng Vực Tối, sinh viên tham gia thử thách **Đấu Trùm Chương 3** đối đầu **Cá Cần Câu Vực Sâu** ([quizzes/ch3-quiz.json](../quizzes/ch3-quiz.json)):

| Thông số thử thách | Quy định chi tiết |
| :--- | :--- |
| **Mã bài kiểm tra** | `quiz-ch3` (`type: chapter-gate`) |
| **Sinh vật Trùm** | **Cá Cần Câu Vực Sâu** • Trùm tầng Vực Tối (`1.000–4.000m`) |
| **Cơ chế chiến đấu** | `100 HP` • Mỗi câu đúng gây `10 sát thương` • `3 bình oxy` dự phòng |
| **Cấu trúc đề** | **10 câu hỏi** (lấy từ ngân hàng **18 câu** `Q-CH3-01..Q-CH3-18`, phủ đều `ch3-01..ch3-07`) |
| **Thời gian làm bài** | **15 phút** |
| **Điều kiện qua cổng** | Đạt tối thiểu **7/10 điểm** để đánh bại Trùm và **mở khóa Chương 4 (`ch4`)** |
| **Quy chế ôn luyện** | **Không giới hạn lượt làm lại** (`unlimitedRetries: true`), có giải thích chi tiết từng đáp án sau khi nộp bài |

---

 **Điều hướng chương trình:** [Chương 2: Hệ điều hành & Máy tính (200–1.000m)](./ch2-readme.md) | [Đề cương tổng thể CSE122](../CURRICULUM.md) | [Chương 4: An toàn & Bảo mật (4.000–6.000m) ](./ch4-readme.md)
