---
id: ch3-03
chapterId: ch3
order: 3
title: "Địa chỉ IPv4/IPv6, Subnet & Định tuyến"
shortTitle: "Địa chỉ IPv4/IPv6, Subnet & Định tuyến"
summary: "Cấu trúc địa chỉ IPv4 và IPv6, dải địa chỉ Private/Public, cơ chế NAT, mặt nạ mạng Subnet Mask, ký pháp CIDR, Default Gateway và các lệnh chẩn đoán mạng ipconfig, ping, tracert."
status: published
badge: Bài học
badgeVariant: info
tags: [IPv4, IPv6, Subnet, CIDR, NAT, Gateway, ping, tracert]
videoUrl: ""
videoCaption: "Video • Địa chỉ IPv4/IPv6, Subnet & Định tuyến"
videoDuration: "18:45"
practiceId: TH-NET01
rememberTitle: Ghi nhớ
rememberText: "Với mạng IPv4 có tiền tố /n, số địa chỉ khả dụng cho thiết bị (host) bằng 2^(32 - n) - 2 (trừ 1 địa chỉ mạng và 1 địa chỉ broadcast); mọi gói tin gửi ra ngoài LAN đều đi qua Default Gateway."
---

# Địa chỉ IPv4/IPv6, Subnet & Định tuyến

## Mục tiêu bài học

Để một gói tin tìm đúng đường giữa hàng tỷ thiết bị kết nối dưới tầng **Vực Tối Internet**, mỗi thiết bị cần một tọa độ định danh rõ ràng. Sau bài học này, sinh viên có thể:

- Phân tích cấu trúc và so sánh hai thế hệ địa chỉ **IPv4** và **IPv6**.
- Nhận diện các dải địa chỉ **Private IP (RFC 1918)**, **Public IP**, địa chỉ **Loopback** và giải thích vai trò của cơ chế **NAT**.
- Sử dụng **Subnet Mask** và ký pháp **CIDR** (`/24`, `/26`, `/16`) để xác định địa chỉ mạng, địa chỉ broadcast và số host khả dụng.
- Hiểu vai trò của **Default Gateway**, bảng định tuyến và sử dụng thành thạo bộ ba lệnh `ipconfig`, `ping`, `tracert`.

## 1. Cấu trúc địa chỉ IPv4 và So sánh IPv4 với IPv6

**Địa chỉ IP (Internet Protocol Address)** là địa chỉ logic dùng để định danh thiết bị trên mạng và hỗ trợ Router định tuyến gói tin.

- **IPv4** dài **32 bit**, chia thành **4 octet** (mỗi octet 8 bit, giá trị từ `0` đến `255`), viết theo dạng thập phân có dấu chấm, ví dụ `192.168.1.25`. Tổng không gian chỉ có `2^32 ≈ 4,29 tỷ` địa chỉ — không đủ cho hàng chục tỷ điện thoại, máy chủ và thiết bị IoT ngày nay.
- **IPv6** ra đời với độ dài **128 bit**, viết bằng **8 nhóm hệ thập lục phân (Hex)** phân cách bởi dấu hai chấm `:`, ví dụ `2001:0db8:85a3:0000:0000:8a2e:0370:7334` (có thể rút gọn chuỗi `0000` liên tiếp bằng `::` tối đa một lần thành `2001:db8:85a3::8a2e:370:7334`).

| Tiêu chí so sánh | IPv4 | IPv6 |
| --- | --- | --- |
| **Độ dài địa chỉ** | **32 bit** (4 byte) | **128 bit** (16 byte) |
| **Cách biểu diễn** | Thập phân phân cách bằng dấu chấm (`192.168.1.1`) | Thập lục phân (Hex) phân cách bằng dấu hai chấm (`2001:db8::1`) |
| **Tổng số địa chỉ** | `2^32` (≈ 4,29 tỷ — đã cạn kiệt IP Public) | `2^128` (≈ 3,4 × 10^38 — gần như vô hạn) |
| **Cấu hình địa chỉ** | Thủ công hoặc qua **DHCP** | Hỗ trợ tự cấu hình không trạng thái (**SLAAC**) và DHCPv6 |
| **Nhu cầu dùng NAT** | Bắt buộc phổ biến để tiết kiệm IP Public | Không cần NAT, mỗi thiết bị có thể mang IP định tuyến trực tiếp |
| **Bảo mật IPsec** | Tùy chọn bổ sung | Được thiết kế tích hợp sẵn ngay từ chuẩn gốc |

## 2. Dải địa chỉ Private IP, Public IP, Loopback và NAT

Để kéo dài tuổi thọ của IPv4, tổ chức chuẩn Internet (IETF — **RFC 1918**) dành riêng ba dải **Private IP** sử dụng miễn phí bên trong các mạng LAN và **không được định tuyến trực tiếp trên Internet công cộng**:

| Dải Private IP (RFC 1918) | Ký pháp CIDR | Địa chỉ đầu – cuối | Quy mô sử dụng phổ biến |
| --- | --- | --- | --- |
| **10.0.0.0 – 10.255.255.255** | `10.0.0.0/8` | 16.777.214 host | Doanh nghiệp lớn, trường đại học, hạ tầng Cloud |
| **172.16.0.0 – 172.31.255.255** | `172.16.0.0/12` | 1.048.574 host | Mạng tổ chức vừa và hệ thống container (Docker) |
| **192.168.0.0 – 192.168.255.255** | `192.168.0.0/16` | 65.534 host (thường chia thành các mạng `/24`) | Mạng gia đình, văn phòng nhỏ, phòng thực hành |

Ngoài ra, cần nhớ hai địa chỉ đặc biệt thường xuất hiện trong đề thi:

- **Loopback (`127.0.0.1` / `localhost` ở IPv4 và `::1` ở IPv6):** Trỏ ngược về chính máy tính hiện tại, dùng để kiểm tra tầng TCP/IP nội bộ mà không cần cáp mạng.
- **APIPA (`169.254.0.0/16`):** Địa chỉ tự cấp tạm thời của Windows khi máy tính **không liên hệ được với máy chủ DHCP** (dấu hiệu điển hình của lỗi đứt kết nối tới Router/DHCP).

**NAT (Network Address Translation):** Kỹ thuật chạy trên Router biên giúp biên dịch hàng chục/hàng trăm địa chỉ **Private IP** trong mạng LAN dùng chung một địa chỉ **Public IP** duy nhất do ISP cấp khi truy cập Internet. Nhờ NAT, mạng gia đình có 20 thiết bị nhưng nhà mạng chỉ cần cấp 1 IPv4 Public.

## 3. Subnet Mask, Ký pháp CIDR và Định tuyến qua Default Gateway

Một địa chỉ IPv4 gồm hai phần: **Phần mạng (Network ID)** và **Phần máy trạm (Host ID)**. Ranh giới giữa hai phần được xác định bởi **Subnet Mask (Mặt nạ mạng)** hoặc ký pháp **CIDR (`/n`)** (trong đó `n` là số bit `1` dành cho phần mạng).

Ví dụ với mạng rất phổ biến `192.168.1.0/24`:

- **Subnet Mask:** `255.255.255.0` (24 bit `1` liên tiếp, còn lại `32 - 24 = 8` bit cho phần Host).
- **Địa chỉ mạng (Network Address):** `192.168.1.0` (tất cả bit Host = 0, không gán cho máy).
- **Địa chỉ quảng bá (Broadcast Address):** `192.168.1.255` (tất cả bit Host = 1, gửi tới mọi máy trong LAN, không gán cho máy).
- **Số host khả dụng:** `2^(32 - 24) - 2 = 2^8 - 2 = 254` địa chỉ (từ `192.168.1.1` đến `192.168.1.254`).

| Tiền tố CIDR | Subnet Mask | Số bit Host (`32 - n`) | Tổng IP trong Subnet | Số Host khả dụng (`2^h - 2`) |
| --- | --- | --- | --- | --- |
| `/8` | `255.0.0.0` | 24 | 16.777.216 | 16.777.214 |
| `/16` | `255.255.0.0` | 16 | 65.536 | 65.534 |
| `/24` | `255.255.255.0` | 8 | 256 | **254** |
| `/25` | `255.255.255.128` | 7 | 128 | **126** |
| `/26` | `255.255.255.192` | 6 | 64 | **62** |

### Định tuyến và Vai trò của Default Gateway

Khi máy A (`192.168.1.15/24`) muốn gửi gói tin tới đích B:

1. **Cùng mạng LAN** (ví dụ B là `192.168.1.40`): A so sánh phần Network ID thấy trùng `192.168.1.0`, dùng giao thức **ARP** hỏi địa chỉ MAC của B và gửi trực tiếp qua Switch.
2. **Khác mạng LAN** (ví dụ B là `8.8.8.8` — máy chủ DNS Google): A nhận ra khác mạng, nên đẩy gói tin tới **Default Gateway** (thường là IP cổng LAN của Router, ví dụ `192.168.1.1`). Từ đó mỗi Router trên đường đi sẽ tra cứu **Routing Table** để chuyển tiếp gói tin qua từng chặng (**hop**) tới đích.

### Bộ ba lệnh chẩn đoán mạng thực tế trên Windows

```powershell
# 1. Xem địa chỉ IPv4, Subnet Mask, Default Gateway, DNS và trạng thái DHCP
ipconfig /all

# 2. Kiểm tra kết nối và đo độ trễ RTT (Round-Trip Time) bằng giao thức ICMP
ping -n 4 8.8.8.8

# 3. Dò từng chặng Router (hop) từ máy bạn ra tới đích
tracert -d 8.8.8.8
```

Ví dụ đầu ra của `ping -n 4 8.8.8.8`:

```text
Reply from 8.8.8.8: bytes=32 time=24ms TTL=117
Packets: Sent = 4, Received = 4, Lost = 0 (0% loss),
Approximate round trip times in milli-seconds: Minimum = 23ms, Maximum = 26ms, Average = 24ms
```

Thông số **time = 24ms** là thời gian khứ hồi gói tin (độ trễ RTT), còn **TTL (Time To Live)** là bộ đếm chặng tối đa chống gói tin lặp vô hạn trên mạng (mỗi Router đi qua giảm TTL đi 1).

## Lỗi thường gặp & Cách khắc phục

- **Viết địa chỉ IPv4 có octet lớn hơn 255** (ví dụ `192.168.300.1`): Không hợp lệ vì mỗi octet chỉ có 8 bit (`0..255`). *Cách khắc phục:* Luôn kiểm tra cả 4 số đều nằm trong đoạn `[0, 255]`.
- **Quên trừ 2 khi tính số lượng máy tối đa trong Subnet:** Với `/24`, nhiều sinh viên chọn 256 thay vì **254**. *Cách khắc phục:* Nhớ luôn trừ 1 địa chỉ mạng đầu tiên và 1 địa chỉ broadcast cuối cùng.
- **Máy nhận IP dạng `169.254.x.x` và không vào được mạng:** Do dịch vụ DHCP không phản hồi hoặc lỏng dây mạng. *Cách khắc phục:* Kiểm tra cáp/Wi-Fi, sau đó chạy `ipconfig /release` rồi `ipconfig /renew`.
- **Thiết lập sai Default Gateway:** Máy vẫn `ping` được máy bên cạnh trong cùng LAN nhưng không ra được Internet. *Cách khắc phục:* Đối chiếu Default Gateway trùng với địa chỉ IP LAN của Router.

## Tự kiểm tra nhanh

1. Trong các địa chỉ sau, địa chỉ nào **không hợp lệ** theo chuẩn IPv4: `10.0.5.1`, `172.16.254.1`, `192.168.1.256`, `127.0.0.1`?
2. Một phòng máy dùng mạng con `192.168.10.0/26`. Có tối đa bao nhiêu máy tính có thể được cấp địa chỉ IP khả dụng trong mạng con này?
3. Địa chỉ `172.20.15.8` thuộc loại **Private IP** hay **Public IP**?
4. Nếu lệnh `ping 127.0.0.1` thành công nhưng `ping 192.168.1.1` (Default Gateway) thất bại (`Request timed out`), sự cố nhiều khả năng nằm ở đâu?
