---
id: ch3-01
chapterId: ch3
order: 1
title: "Tổng quan mạng máy tính: LAN, WAN & Thiết bị mạng"
shortTitle: "Tổng quan mạng máy tính & Thiết bị mạng"
summary: "Khái niệm mạng máy tính, phân loại LAN/MAN/WAN, kiến trúc Client–Server và Peer-to-Peer, cùng vai trò của Switch, Router, Access Point và Modem."
status: published
badge: Bài học
badgeVariant: info
tags: [Mạng máy tính, LAN, WAN, Switch, Router]
videoUrl: ""
videoCaption: "Video • Tổng quan mạng máy tính: LAN, WAN & Thiết bị mạng"
videoDuration: "14:20"
practiceId: ""
rememberTitle: Ghi nhớ
rememberText: "Switch kết nối các thiết bị trong cùng một mạng LAN dựa trên địa chỉ MAC, còn Router định tuyến gói tin giữa các mạng khác nhau dựa trên địa chỉ IP."
---

# Tổng quan mạng máy tính: LAN, WAN & Thiết bị mạng

## Mục tiêu bài học

Bước xuống **Tầng 3 • Vực Tối (1.000–4.000m)** của đại dương tri thức CSE122, chúng ta rời khỏi từng máy tính đơn lẻ để khám phá mạng lưới kết nối toàn cầu — nơi hơn 95% lưu lượng Internet quốc tế thực sự đi qua hàng trăm tuyến **cáp quang ngầm dưới đáy đại dương**. Sau bài học này, sinh viên có thể:

- Trình bày khái niệm mạng máy tính, lợi ích chia sẻ tài nguyên và các thành phần cơ bản (thiết bị đầu cuối, môi trường truyền dẫn, thiết bị trung gian, giao thức).
- Phân biệt mạng **LAN**, **MAN**, **WAN** theo phạm vi địa lý, tốc độ truyền và quyền quản trị.
- So sánh hai mô hình tổ chức mạng phổ biến: **Client–Server** và **Peer-to-Peer (P2P)**.
- Phân biệt rõ chức năng của **Switch**, **Router**, **Access Point** và **Modem** trong hạ tầng mạng thực tế.

## 1. Khái niệm mạng máy tính & Phân loại theo phạm vi địa lý

**Mạng máy tính (Computer Network)** là tập hợp từ hai thiết bị tính toán trở lên (máy tính, điện thoại, máy chủ, thiết bị IoT) được liên kết thông qua môi trường truyền dẫn (có dây hoặc không dây) để trao đổi dữ liệu và chia sẻ tài nguyên theo những quy tắc thống nhất gọi là **giao thức (Protocol)**.

Trong thực tế, mạng máy tính được phân loại theo quy mô địa lý thành ba nhóm chính:

| Loại mạng | Tên đầy đủ | Phạm vi điển hình | Tốc độ & Độ trễ | Ví dụ thực tế |
| --- | --- | --- | --- | --- |
| **LAN** | Local Area Network | Một phòng máy, căn hộ, tòa nhà hoặc khuôn viên trường | Rất cao (100 Mbps – 10 Gbps), độ trễ cực thấp (< 2 ms) | Mạng nội bộ phòng thực hành CSE122, Wi-Fi gia đình |
| **MAN** | Metropolitan Area Network | Một thành phố hoặc khu đô thị (vài km đến hàng chục km) | Cao (1 Gbps – 100 Gbps), dùng cáp quang liên kết | Mạng kết nối các cơ sở của một đại học trong thành phố |
| **WAN** | Wide Area Network | Liên tỉnh, quốc gia hoặc xuyên lục địa | Thấp hơn LAN, độ trễ lớn hơn (10 – 250 ms) | Hệ thống mạng chi nhánh ngân hàng toàn quốc, **Internet** |

**Internet** chính là mạng **WAN lớn nhất thế giới** ("mạng của các mạng"), kết nối hàng triệu mạng LAN và mạng nhà cung cấp dịch vụ (ISP) lại với nhau bằng đường trục cáp quang đất liền, **cáp quang ngầm xuyên đại dương** (như tuyến AAG, APG, ADC đi qua biển Đông) và vệ tinh.

### Môi trường truyền dẫn (Transmission Media)

- **Cáp xoắn đôi (Twisted Pair — Cat5e, Cat6, Cat6a):** Dùng đầu nối `RJ-45`, phổ biến nhất trong mạng LAN văn phòng, khoảng cách chuẩn tối đa **100 mét** mỗi đoạn cáp.
- **Cáp quang (Fiber Optic):** Truyền tín hiệu bằng xung ánh sáng qua lõi thủy tinh/nhựa; miễn nhiễu điện từ, băng thông cực lớn (hàng chục Gbps đến Tbps), truyền xa hàng chục km không cần khuếch đại và là xương sống của mạng WAN dưới đáy biển.
- **Sóng vô tuyến (Wireless — Wi-Fi, 4G/5G):** Tiện lợi cho thiết bị di động (chuẩn `IEEE 802.11ac` / Wi-Fi 5, `802.11ax` / Wi-Fi 6), nhưng dễ suy hao bởi tường bê tông và nhiễu sóng.

## 2. Mô hình tổ chức mạng: Client–Server và Peer-to-Peer

Tùy vào mục đích quản trị và quy mô, mạng máy tính thường vận hành theo một trong hai kiến trúc:

- **Mô hình Khách–Chủ (Client–Server):** Một hoặc nhiều máy chủ (**Server**) có cấu hình mạnh cung cấp dịch vụ (Web, Email, Cơ sở dữ liệu, Quản lý đào tạo); các máy trạm (**Client**) gửi yêu cầu và nhận kết quả. Ưu điểm là **quản trị tập trung, bảo mật cao, dễ sao lưu**; nhược điểm là chi phí đầu tư máy chủ cao và phụ thuộc vào Server trung tâm.
- **Mô hình Ngang hàng (Peer-to-Peer — P2P):** Mọi máy tính (Peer) đều bình đẳng, vừa đóng vai trò cung cấp vừa đóng vai trò sử dụng tài nguyên, không cần máy chủ trung tâm. Ưu điểm là **triển khai đơn giản, chi phí thấp**; nhược điểm là khó kiểm soát phân quyền và bảo mật khi số lượng máy tăng lớn (ví dụ: chia sẻ tệp mạng nội bộ nhóm nhỏ, giao thức BitTorrent).

## 3. Các thiết bị mạng cốt lõi: Switch, Router, Access Point & Modem

Một trong những nhầm lẫn phổ biến nhất của người mới học là gọi mọi hộp phát mạng ở nhà là "cục Wi-Fi". Thực tế, thiết bị gia đình là thiết bị tích hợp nhiều chức năng, còn trong kỹ thuật mạng chuẩn mỗi thiết bị đảm nhiệm một vai trò riêng biệt:

| Tiêu chí so sánh | Switch (Bộ chuyển mạch) | Router (Bộ định tuyến) |
| --- | --- | --- |
| **Phạm vi hoạt động** | Kết nối các thiết bị trong **cùng một mạng LAN** | Kết nối và dẫn đường giữa **hai hay nhiều mạng khác nhau** (ví dụ LAN ↔ WAN/Internet) |
| **Địa chỉ dùng để xử lý** | Địa chỉ vật lý **MAC** (48-bit, ví dụ `A4-5E-60-C1-22-09`) | Địa chỉ logic **IP** (IPv4/IPv6, ví dụ `192.168.1.10`) |
| **Bảng tra cứu** | Bảng địa chỉ MAC (**MAC Address Table**) | Bảng định tuyến (**Routing Table**) |
| **Tầng hoạt động (TCP/IP)** | Tầng Truy cập mạng (Tầng 2 trong OSI — Data Link) | Tầng Internet (Tầng 3 trong OSI — Network) |
| **Xử lý gói quảng bá (Broadcast)** | Chuyển tiếp broadcast tới mọi cổng trong cùng LAN | **Chặn broadcast**, chia tách các miền quảng bá độc lập |

Ngoài hai thiết bị trụ cột trên, hạ tầng mạng còn có:

- **Hub (Bộ tập trung — công nghệ cũ):** Nhận tín hiệu vào một cổng và phát lặp lại ra **tất cả các cổng còn lại**, gây xung đột gói tin (collision) và lãng phí băng thông; hiện nay đã được thay thế hoàn toàn bằng **Switch**.
- **Access Point (AP — Điểm truy cập không dây):** Cầu nối cho phép điện thoại, laptop kết nối không dây (Wi-Fi) vào mạng LAN có dây.
- **Modem (Modulator–Demodulator):** Bộ điều chế và giải điều chế tín hiệu, chuyển đổi tín hiệu quang/đồng trục từ nhà mạng ISP (FTTH) thành tín hiệu số Ethernet cho Router sử dụng.
- **Card mạng (NIC — Network Interface Card):** Giao diện phần cứng gắn trên máy tính (cổng RJ-45 hoặc chip Wi-Fi), mang một địa chỉ **MAC** duy nhất do nhà sản xuất ghi sẵn.

### Kiểm tra nhanh giao diện mạng và địa chỉ MAC trên Windows

Sinh viên có thể mở Command Prompt (`cmd`) và chạy lệnh sau để xem danh sách card mạng (NIC) cùng địa chỉ vật lý MAC (`Physical Address`):

```powershell
getmac /v /fo table
```

Ví dụ kết quả rút gọn:

```text
Connection Name   Network Adapter                       Physical Address    Transport Name
===============   ====================================  ==================  ========================================
Ethernet          Intel(R) Ethernet Connection I219-V   A4-5E-60-C1-22-09   \Device\Tcpip_{8F1A...}
Wi-Fi             Intel(R) Wi-Fi 6 AX201 160MHz         3C-91-80-4B-7D-12   \Device\Tcpip_{3B2C...}
```

## Lỗi thường gặp & Cách khắc phục

- **Nhầm lẫn Switch với Router khi vẽ sơ đồ mạng:** Sinh viên thường dùng Switch để nối trực tiếp hai mạng có dải IP khác nhau (ví dụ `192.168.1.0/24` và `10.0.0.0/24`). *Cách khắc phục:* Ghi nhớ quy tắc "cùng mạng dùng Switch, khác mạng cần Router".
- **Kéo cáp mạng đồng (Cat5e/Cat6) vượt quá 100 mét:** Tín hiệu bị suy hao mạnh gây mất gói tin (packet loss) hoặc rớt tốc độ xuống 10 Mbps. *Cách khắc phục:* Đặt thêm Switch trung gian hoặc chuyển sang cáp quang cho đoạn nối dài.
- **Hiểu nhầm "có sóng Wi-Fi mạnh là có Internet":** Wi-Fi chỉ là kết nối từ máy tới Access Point/Router trong mạng LAN; nếu đường truyền từ Modem ra ISP đứt, thiết bị vẫn báo đầy vạch Wi-Fi nhưng không vào được web (*No Internet, secured*). *Cách khắc phục:* Kiểm tra đèn tín hiệu quang (`PON`/`LOS`) trên Modem và kiểm tra kết nối từ Router ra Internet.

## Tự kiểm tra nhanh

1. Mạng kết nối 40 máy tính trong phòng thực hành Tin học của một tòa nhà thuộc loại mạng nào (LAN, MAN hay WAN)?
2. Tại sao Switch giúp mạng LAN hoạt động hiệu quả và an toàn hơn nhiều so với Hub đời cũ?
3. Thiết bị nào giữ vai trò quyết định đường đi cho gói tin từ mạng gia đình của bạn tới máy chủ đặt ở Singapore: Switch hay Router?
4. Địa chỉ `A4-5E-60-C1-22-09` là loại địa chỉ gì và được gắn ở thành phần nào của máy tính?
