---
id: ch3-06
chapterId: ch3
order: 6
title: "Ôn tập: Mạng máy tính & Internet trước kiểm tra"
shortTitle: "Ôn tập Chương 3 trước kiểm tra"
summary: "Hệ thống hóa toàn bộ kiến thức Chương 3 trước trận Đấu Trùm Cá Cần Câu Vực Sâu: bảng tổng hợp giao thức & cổng, bộ công cụ dòng lệnh chẩn đoán mạng, công thức Subnet nhanh và các bẫy trắc nghiệm thường gặp."
status: published
badge: Ôn tập
badgeVariant: warning
tags: [Ôn tập, TCP/IP, Subnet, DNS, HTTP, Cloud, Kiểm tra]
videoUrl: ""
videoCaption: "Video • Ôn tập Mạng máy tính & Internet trước kiểm tra"
videoDuration: "13:15"
practiceId: TH-NET02
rememberTitle: Ghi nhớ
rememberText: "Trước khi đối đầu Trùm Cá Cần Câu Vực Sâu (≥ 7/10 điểm trong 15 phút để mở Chương 4), hãy nắm chắc 4 trụ cột: Switch/Router, 4 tầng TCP/IP + Port, công thức Subnet 2^(32-n) - 2 và mã trạng thái HTTP + DNS."
---

# Ôn tập: Mạng máy tính & Internet trước kiểm tra

## Mục tiêu bài học

Bạn đã đi qua toàn bộ hành trình **Tầng 3 • Vực Tối (1.000–4.000m)** dọc theo những tuyến cáp quang ngầm dưới đáy đại dương. Trước khi bước vào **Bài kiểm tra cuối chương 3 — Đấu Trùm Cá Cần Câu Vực Sâu (10 câu / 15 phút, đạt ≥ 7/10 để mở khóa Chương 4 • An toàn & Bảo mật)**, bài ôn tập này giúp sinh viên:

- Hệ thống hóa nhanh mối liên kết giữa **Thiết bị mạng**, **Mô hình TCP/IP**, **IPv4/IPv6 & Subnet**, **DNS & HTTP/HTTPS** và **Cloud / Tìm kiếm học thuật**.
- Ghi nhớ bảng tra cứu nhanh **Giao thức – Tầng – Cổng (Port)** và **bộ 4 lệnh chẩn đoán mạng** thường xuất hiện trong đề thi.
- Nhận diện và tránh các **bẫy trắc nghiệm kinh điển** để đạt điểm cao ngay từ lượt thi đầu tiên.

## 1. Bảng tổng hợp Giao thức, Tầng TCP/IP và Cổng (Port) chuẩn

Đây là nhóm câu hỏi chiếm tỷ trọng lớn nhất trong ngân hàng đề Chương 3:

| Giao thức | Tầng TCP/IP | Giao vận & Cổng mặc định | Chức năng cốt lõi cần nhớ |
| --- | --- | --- | --- |
| **HTTP** | Ứng dụng | TCP • **80** | Truyền tải trang web dạng văn bản thuần (không mã hóa) |
| **HTTPS** | Ứng dụng | TCP • **443** | HTTP được mã hóa & xác thực bằng chứng chỉ số **TLS/SSL** |
| **DNS** | Ứng dụng | UDP/TCP • **53** | Phân giải tên miền sang địa chỉ IP (bản ghi `A`, `AAAA`, `CNAME`, `MX`) |
| **SMTP** | Ứng dụng | TCP • **25 / 587** | **Gửi** thư điện tử từ Client lên Server và giữa các Mail Server |
| **IMAP / POP3** | Ứng dụng | TCP • **993 / 995** (SSL) | **Nhận** thư điện tử (IMAP đồng bộ trên Server; POP3 tải về 1 máy) |
| **SFTP / SSH** | Ứng dụng | TCP • **22** | Truyền tệp và điều khiển máy chủ từ xa có mã hóa (an toàn hơn FTP cổng 21) |
| **TCP** | Giao vận | Hướng kết nối | Bắt tay 3 bước (`SYN → SYN-ACK → ACK`), tin cậy, đúng thứ tự |
| **UDP** | Giao vận | Không kết nối | Nhanh, độ trễ thấp, không gửi lại gói mất (DNS, VoIP, Video call) |
| **IP / ICMP** | Internet | Không dùng Port | Định danh logic (IPv4 32-bit, IPv6 128-bit), định tuyến và chẩn đoán `ping` |

## 2. Bộ 4 lệnh chẩn đoán mạng & Công thức tính nhanh Subnet

### Bảng phân biệt 4 lệnh dòng lệnh (CLI) cốt lõi

| Lệnh Windows | Mục đích sử dụng chính | Thông số quan trọng đọc được |
| --- | --- | --- |
| `ipconfig /all` | Xem cấu hình mạng của chính máy đang dùng | IPv4, Subnet Mask, Default Gateway, DNS Server, địa chỉ MAC, DHCP |
| `ping <đích>` | Kiểm tra thông mạng và đo độ trễ đường truyền (dùng **ICMP**) | Thời gian khứ hồi (`time=...ms`), tỷ lệ mất gói (`% loss`), giá trị `TTL` |
| `tracert <đích>` | Liệt kê từng chặng **Router (hop)** gói tin đi qua tới đích | Vị trí chặng bị nghẽn hoặc đứt kết nối trên tuyến đường Internet |
| `nslookup <tên miền>` | Kiểm tra hoạt động phân giải tên miền **DNS** | Máy chủ DNS đang hỏi, địa chỉ IPv4/IPv6 tương ứng và bản ghi `MX`/`CNAME` |

Ví dụ kịch bản kiểm tra nhanh 4 bước khi không vào được một trang web:

```powershell
ipconfig /all           # Bước 1: Xem máy có nhận đúng IP (không phải 169.254.x.x) và Gateway không
ping -n 4 192.168.1.1   # Bước 2: Kiểm tra kết nối LAN tới Default Gateway
ping -n 4 8.8.8.8       # Bước 3: Kiểm tra kết nối Internet bằng IP thuần (bỏ qua DNS)
nslookup google.com     # Bước 4: Kiểm tra phân giải tên miền DNS
```

### Công thức tính nhanh IPv4 & Private IP

- **Số host khả dụng trong mạng `/n`:** `2^(32 - n) - 2`
  - `/24` (`255.255.255.0`) → `2^8 - 2 = 254` host.
  - `/25` (`255.255.255.128`) → `2^7 - 2 = 126` host.
  - `/26` (`255.255.255.192`) → `2^6 - 2 = 62` host.
- **Ba dải Private IP (RFC 1918):** `10.0.0.0/8`, `172.16.0.0/12` (`172.16.x.x` đến `172.31.x.x`), `192.168.0.0/16`.
- **Hai địa chỉ đặc biệt:** `127.0.0.1` (**Loopback** nội bộ máy) và `169.254.x.x` (**APIPA** khi lỗi không nhận được IP từ DHCP).

## 3. Tóm tắt nhanh các nhóm kiến thức hay ra câu hỏi phân tích

- **Thiết bị mạng:** **Switch** làm việc trong cùng LAN bằng địa chỉ **MAC** (Tầng 2 OSI); **Router** nối các mạng khác nhau bằng địa chỉ **IP** (Tầng 3 OSI) và thực hiện **NAT** đổi nhiều Private IP ra chung 1 Public IP.
- **Mã trạng thái HTTP:** `200 OK` (thành công), `301 Moved Permanently` (chuyển hướng vĩnh viễn), `403 Forbidden` (không đủ quyền — lỗi Client), `404 Not Found` (sai URL/không tồn tại — lỗi Client), `500 Internal Server Error` (lỗi nội bộ phía Server).
- **Mô hình Cloud:** **IaaS** (thuê máy ảo/hạ tầng như AWS EC2), **PaaS** (thuê nền tảng triển khai code như Render/App Engine), **SaaS** (dùng ngay phần mềm hoàn chỉnh như Google Docs/Gmail/Microsoft 365).
- **Toán tử tìm kiếm:** Viết sát không có khoảng trắng sau dấu `:` (`site:edu.vn filetype:pdf "TCP/IP" -quangcao`).

## Lỗi thường gặp & Cách khắc phục

- **Đánh đồng `172.32.0.1` là Private IP:** Dải Private lớp B chỉ chạy từ `172.16.0.0` đến `172.31.255.255`; từ `172.32.0.0` trở đi là **Public IP**. *Cách khắc phục:* Nhớ chặt mốc biên **16 đến 31**.
- **Nhầm `ping` là giao thức của TCP hoặc UDP:** Lệnh `ping` sử dụng giao thức **ICMP** ở **tầng Internet** (không dùng số hiệu cổng TCP/UDP). *Cách khắc phục:* Gắn liền cặp từ khóa `ping ↔ ICMP ↔ Tầng Internet`.
- **Chọn sai giữa IaaS, PaaS và SaaS trong câu hỏi tình huống:** *Cách khắc phục:* Tự hỏi "người dùng làm gì?" — cài hệ điều hành/máy ảo → **IaaS**; chỉ đẩy mã nguồn ứng dụng lên chạy → **PaaS**; mở trình duyệt dùng phần mềm có sẵn → **SaaS**.

## Tự kiểm tra nhanh

1. Máy tính vẫn `ping 8.8.8.8` nhận `Reply` bình thường nhưng không mở được bất kỳ trang web nào theo tên miền và `nslookup` báo lỗi `Timed out`. Thành phần nào đang gặp trục trặc?
2. Ghép đúng từng mã trạng thái HTTP với nguyên nhân: `200`, `301`, `403`, `404`, `500`.
3. Một công ty thuê máy chủ ảo (VM) trên đám mây rồi tự cài hệ điều hành Linux và phần mềm kế toán của riêng họ. Đây là mô hình Cloud nào (`IaaS`, `PaaS` hay `SaaS`)?
4. Trong dải `192.168.50.0/25`, địa chỉ mạng, địa chỉ broadcast và số thiết bị tối đa có thể gán IP là bao nhiêu?
