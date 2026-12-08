---
id: ch3-02
chapterId: ch3
order: 2
title: "Mô hình TCP/IP & Chuyển mạch gói"
shortTitle: "Mô hình TCP/IP & Chuyển mạch gói"
summary: "Cơ chế chuyển mạch gói tin trên Internet, cấu trúc 4 tầng của mô hình TCP/IP đối chiếu với OSI, quá trình đóng gói dữ liệu và so sánh chi tiết giao thức TCP với UDP."
status: published
badge: Bài học
badgeVariant: info
tags: [TCP/IP, OSI, Chuyển mạch gói, TCP, UDP, Port]
videoUrl: ""
videoCaption: "Video • Mô hình TCP/IP & Chuyển mạch gói"
videoDuration: "16:10"
practiceId: TH-NET01
rememberTitle: Ghi nhớ
rememberText: "Internet truyền dữ liệu bằng chuyển mạch gói theo mô hình TCP/IP 4 tầng: TCP đảm bảo tin cậy, đúng thứ tự (Web, Email), còn UDP ưu tiên tốc độ và độ trễ thấp (DNS, gọi video)."
---

# Mô hình TCP/IP & Chuyển mạch gói

## Mục tiêu bài học

Dưới độ sâu **1.000–4.000m của Tầng Vực Tối**, hàng tỷ tin nhắn, hình ảnh và dòng video cùng chia sẻ chung những sợi cáp quang ngầm xuyên đại dương mà không bị trộn lẫn vào nhau. Bí quyết nằm ở **chuyển mạch gói (Packet Switching)** và bộ giao thức phân tầng **TCP/IP**. Sau bài học này, sinh viên có thể:

- Giải thích cơ chế **chuyển mạch gói** và ưu thế so với chuyển mạch kênh truyền thống.
- Trình bày chức năng, giao thức tiêu biểu và đơn vị dữ liệu (PDU) của **4 tầng mô hình TCP/IP** (đối chiếu với 7 tầng OSI).
- Mô tả quá trình **đóng gói (Encapsulation)** ở bên gửi và **mở gói (Decapsulation)** ở bên nhận.
- So sánh chính xác hai giao thức tầng Giao vận **TCP** và **UDP**, cùng vai trò của **số hiệu cổng (Port)**.

## 1. Chuyển mạch gói (Packet Switching) — Xương sống của Internet

Trước khi có Internet, mạng điện thoại cố định dùng **chuyển mạch kênh (Circuit Switching)**: một đường truyền vật lý riêng biệt được giữ cố định suốt cuộc gọi, kể cả khi hai bên im lặng — rất tốn tài nguyên và dễ nghẽn.

Internet sử dụng **chuyển mạch gói (Packet Switching)**:

1. **Chia nhỏ dữ liệu:** Một tệp tin lớn (ví dụ ảnh 2 MB) được cắt thành hàng nghìn mảnh nhỏ gọi là **gói tin (Packet)**, mỗi gói có kích thước tối đa khoảng 1.500 byte (MTU chuẩn Ethernet).
2. **Gắn tiêu đề (Header):** Mỗi gói được gắn nhãn chứa địa chỉ IP nguồn, địa chỉ IP đích, số thứ tự gói và mã kiểm tra lỗi (Checksum).
3. **Truyền độc lập qua nhiều tuyến:** Các Router dọc đường tự chọn tuyến tối ưu tại thời điểm hiện tại; các gói tin của cùng một tệp có thể đi qua những tuyến cáp quang khác nhau nếu một nhánh bị nghẽn.
4. **Tái lắp ghép ở đích:** Máy nhận dựa vào số thứ tự để ghép các gói lại thành dữ liệu nguyên vẹn; nếu gói nào thất lạc, giao thức tin cậy sẽ yêu cầu gửi lại đúng gói đó.

## 2. Mô hình 4 tầng TCP/IP và đối chiếu với mô hình OSI

Để các thiết bị từ hàng trăm hãng khác nhau giao tiếp được với nhau, kỹ sư mạng chia bài toán truyền tin thành các tầng độc lập. **Mô hình OSI (7 tầng)** thường dùng làm chuẩn tham chiếu học thuật, còn **mô hình TCP/IP (4 tầng)** là chuẩn triển khai thực tế trên toàn Internet:

| Tầng TCP/IP | Tương ứng trong OSI | Đơn vị dữ liệu (PDU) | Chức năng chính | Giao thức tiêu biểu |
| --- | --- | --- | --- | --- |
| **4. Ứng dụng (Application)** | Ứng dụng, Trình diễn, Phiên (Tầng 7–5) | Data / Message | Cung cấp giao diện mạng trực tiếp cho phần mềm người dùng | HTTP, HTTPS, DNS, SMTP, IMAP, FTP |
| **3. Giao vận (Transport)** | Giao vận (Tầng 4) | Segment (TCP) / Datagram (UDP) | Truyền dữ liệu giữa các tiến trình ứng dụng qua số hiệu cổng (Port), kiểm soát lỗi & luồng | **TCP**, **UDP** |
| **2. Internet** | Mạng (Tầng 3) | Packet | Đánh địa chỉ logic (IP) và định tuyến gói tin xuyên qua các mạng trung gian | **IP (IPv4/IPv6)**, ICMP, ARP |
| **1. Truy cập mạng (Network Access)** | Liên kết dữ liệu, Vật lý (Tầng 2–1) | Frame → Bit | Đóng khung gắn địa chỉ MAC và truyền chuỗi bit qua cáp đồng, cáp quang hoặc Wi-Fi | Ethernet (`802.3`), Wi-Fi (`802.11`) |

### Quá trình Đóng gói (Encapsulation) và Mở gói (Decapsulation)

Khi trình duyệt của bạn gửi một yêu cầu web, dữ liệu đi từ trên xuống dưới ở máy gửi:

```text
[Dữ liệu HTTP]
   ↓ Tầng Giao vận gắn TCP Header (Port nguồn, Port đích = 443)
[TCP Header | Dữ liệu HTTP]                         → Segment
   ↓ Tầng Internet gắn IP Header (IP nguồn, IP đích)
[IP Header | TCP Header | Dữ liệu HTTP]             → Packet
   ↓ Tầng Truy cập mạng gắn Frame Header (MAC) & Trailer (FCS)
[MAC Header | IP Header | TCP Header | Dữ liệu | FCS] → Frame → Chuỗi Bit 0/1
```

Tại máy chủ đích, quá trình diễn ra ngược lại (**Decapsulation**): từng tầng kiểm tra và bóc lớp tiêu đề của mình rồi chuyển phần ruột lên tầng cao hơn cho tới khi ứng dụng nhận được trọn vẹn nội dung.

## 3. So sánh TCP và UDP & Khái niệm Cổng (Port)

Một máy tính có thể đồng thời mở trình duyệt web, gửi email và gọi trực tuyến trên cùng một địa chỉ IP nhờ **số hiệu cổng (Port)** dài 16-bit (từ `0` đến `65535`). Các cổng nổi tiếng (Well-known Ports `0–1023`) gắn với dịch vụ chuẩn như: **HTTP (80)**, **HTTPS (443)**, **DNS (53)**, **SSH (22)**, **SMTP (25)**.

Hai giao thức ở tầng Giao vận phục vụ hai triết lý trái ngược nhau:

| Tiêu chí | TCP (Transmission Control Protocol) | UDP (User Datagram Protocol) |
| --- | --- | --- |
| **Loại kết nối** | Hướng kết nối (**Connection-oriented**), thiết lập qua **Bắt tay 3 bước (3-Way Handshake: SYN → SYN-ACK → ACK)** | Không kết nối (**Connectionless**), gửi gói tin trực tiếp không cần bắt tay |
| **Độ tin cậy** | **Cao**: phát hiện mất gói, tự động gửi lại (Retransmission) và xác nhận (`ACK`) | **Không đảm bảo (Best-effort)**: gói mất sẽ bị bỏ qua, không tự gửi lại |
| **Thứ tự dữ liệu** | Đảm bảo sắp xếp lại **đúng thứ tự** bằng Sequence Number | Không đảm bảo thứ tự đến |
| **Tốc độ & Chi phí tiêu đề** | Chậm hơn do cơ chế kiểm soát luồng/tắc nghẽn; Header tối thiểu **20 byte** | **Rất nhanh**, độ trễ thấp; Header gọn nhẹ chỉ **8 byte** |
| **Ứng dụng phù hợp** | Web (HTTP/HTTPS), Email (SMTP/IMAP), truyền tệp (FTP/SFTP), SSH | Truy vấn **DNS**, gọi video/VoIP (Zoom, Meet), phát trực tiếp, game trực tuyến |

### Quan sát các kết nối TCP và Port đang mở bằng dòng lệnh

Trên Windows, lệnh `netstat` cho phép quan sát trực tiếp các kết nối TCP/UDP, địa chỉ IP và số hiệu cổng đang hoạt động trên máy:

```powershell
netstat -ano -p tcp | Select-Object -First 12
```

Ví dụ một dòng đầu ra:

```text
Proto  Local Address          Foreign Address        State           PID
TCP    192.168.1.15:54312     142.250.199.78:443     ESTABLISHED     6824
```

Dòng trên cho thấy tiến trình có `PID = 6824` trên máy bạn (cổng tạm `54312`) đang thiết lập phiên **TCP** thành công (`ESTABLISHED`) tới máy chủ `142.250.199.78` qua cổng `443` (**HTTPS**).

## Lỗi thường gặp & Cách khắc phục

- **Nhầm số tầng giữa TCP/IP và OSI:** Nhiều sinh viên trả lời mô hình TCP/IP có 7 tầng hoặc xếp giao thức IP vào tầng Giao vận. *Cách khắc phục:* Ghi nhớ câu thần chú 4 tầng TCP/IP từ trên xuống: **Ứng dụng (HTTP/DNS) → Giao vận (TCP/UDP) → Internet (IP/ICMP) → Truy cập mạng (Ethernet/Wi-Fi)**.
- **Cho rằng UDP luôn kém hơn TCP:** Thực tế với gọi video hoặc game thời gian thực, việc TCP dừng lại chờ truyền lại một khung hình cũ đã quá hạn 1 giây sẽ gây giật đứng hình tệ hơn nhiều so với bỏ qua gói đó bằng UDP. *Cách khắc phục:* Chọn TCP khi **tính toàn vẹn** là tối quan trọng, chọn UDP khi **tính thời gian thực** quan trọng hơn.
- **Quên vai trò của Port:** Chỉ có địa chỉ IP mới đưa gói tin tới đúng **máy tính**, còn **Port** mới đưa gói tin tới đúng **ứng dụng** đang chạy trên máy đó.

## Tự kiểm tra nhanh

1. Trong mô hình TCP/IP, giao thức **IP** và giao thức **TCP** nằm ở những tầng nào?
2. Quá trình thiết lập kết nối tin cậy của TCP gồm 3 bước nào?
3. Tại sao các ứng dụng họp trực tuyến (Zoom, Microsoft Teams) thường dùng **UDP** cho luồng âm thanh/hình ảnh thay vì chỉ dùng TCP?
4. Trong địa chỉ socket `192.168.1.15:443`, phần số `443` biểu thị thông tin gì?
