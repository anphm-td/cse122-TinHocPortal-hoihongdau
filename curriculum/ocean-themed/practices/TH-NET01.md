---
id: TH-NET01
chapterId: ch3
lessonId: ch3-05
title: "Khám phá cấu hình IP và chẩn đoán đường truyền mạng"
oceanLayer: "TẦNG 3 • VỰC TỐI"
depth: "2.200m"
duration: "40 phút"
difficulty: "Cơ bản – Trung bình"
relatedLessons: ["ch3-01", "ch3-02", "ch3-05"]
type: "bai-thuc-hanh"
---

# Thực hành TH-NET01: Khám phá cấu hình IP và chẩn đoán đường truyền mạng

⏱️ **Thời lượng:** 40 phút | 🌊 **Độ sâu nhiệm vụ:** 2.200m | 🛠️ **Công cụ:** Command Prompt / PowerShell / Terminal | 🔗 **Bài học liên quan:** [Bài 01](../lessons/ch3-01-tong-quan-mang-may-tinh-va-thiet-bi-ket-noi.md), [Bài 02](../lessons/ch3-02-mo-hinh-tcp-ip-va-dia-chi-ip.md), [Bài 05](../lessons/ch3-05-cong-cu-chan-doan-mang-va-kiem-tra-ket-noi.md)

---

## Bối cảnh nhiệm vụ đại dương

Trạm nghiên cứu ngầm **Abyss-03** đặt ở độ sâu `2.200m` dưới **Tầng Vực Tối** vừa báo cáo hiện tượng tín hiệu truyền dữ liệu về đất liền bị chập chờn bất thường sau một cơn địa chấn nhẹ dưới đáy biển. Với tư cách là **Kỹ sư Thông tin Hải dương trực ca**, bạn được giao nhiệm vụ mở bảng điều khiển dòng lệnh của trạm máy tính, thu thập toàn bộ thông số nhận dạng card mạng nội bộ, phóng các xung Sonar kiểm tra độ trễ tới cổng định tuyến (`Gateway`), kiểm tra khả năng phân giải hải đồ tên miền (`DNS`) và vẽ lại lộ trình đi qua các trạm cáp quang ngầm quốc tế để lập **Biên bản Chẩn đoán Kết nối Mạng** hoàn chỉnh.

---

## Mục tiêu thực hành

Sau khi hoàn thành bài thực hành này, người học có năng lực:

1. Khai thác thành thạo câu lệnh `ipconfig /all` (hoặc `ifconfig` / `ip a` trên macOS/Linux) để trích xuất chính xác địa chỉ vật lý **MAC**, **IPv4 Private**, **Subnet Mask**, **Default Gateway**, **DHCP Server** và **DNS Server**.
2. Đo đạc và so sánh thực nghiệm **Độ trễ (`Latency/ms`)** cùng **Tỷ lệ mất gói (`Packet Loss %`)** giữa 4 cự ly: nội bộ máy (`localhost`), mạng LAN (`Default Gateway`), Google Public DNS và máy chủ quốc tế bằng lệnh `ping`.
3. Phân giải tên miền thành địa chỉ IPv4/IPv6 bằng `nslookup` và đối chiếu kết quả giữa DNS mặc định của nhà mạng với Public DNS (`1.1.1.1`).
4. Theo dõi lộ trình gói tin đi qua từng trạm Router trung gian (`Hop`) bằng lệnh `tracert` (`traceroute`) và lập được biên bản kỹ thuật chuẩn mực.

---

## Dữ liệu & Chuẩn bị đầu vào

### 1. Môi trường và đích kiểm tra an toàn
- **Thiết bị**: Máy tính cá nhân hoặc máy phòng Lab chạy Windows 10/11 (khuyên dùng **PowerShell** hoặc **Command Prompt**), macOS hoặc Linux đang kết nối mạng Wi-Fi hoặc dây cáp Ethernet.
- **Danh sách đích kiểm tra tiêu chuẩn, an toàn tuyệt đối** (được các tổ chức chuẩn hóa Internet quốc tế IANA/Wikimedia/Google duy trì công khai):
  - Vòng lặp nội tại máy tính: `127.0.0.1`
  - Máy chủ DNS công cộng Google: `8.8.8.8`
  - Tên miền chuẩn thử nghiệm quốc tế IANA: `example.com`
  - Bách khoa toàn thư mở: `wikipedia.org`

### 2. Mẫu Phiếu ghi chép Biên bản Chẩn đoán Mạng (Sao chép ra file Markdown/Word để điền)
Hãy tạo một tệp văn bản mới mang tên `CSE122_TH-NET01_<MSSV>_BienBanMang.md` (hoặc `.docx`) và dán sẵn biểu mẫu dưới đây để điền số liệu thực tế trên máy của bạn trong lúc làm:

```markdown
# BIÊN BẢN CHẨN ĐOÁN KẾT NỐI TRẠM ABYSS-03 (TH-NET01)
- Họ và tên: ................................. | MSSV: ...................
- Thời điểm đo: ....../....../2026 - ......:......
- Loại kết nối đang dùng: [ ] Wi-Fi không dây   [ ] Cáp mạng Ethernet RJ45

## Phần A: Hồ sơ định danh card mạng nội bộ
- Tên bộ điều hợp mạng (Adapter Name): ....................................
- Địa chỉ vật lý (MAC / Physical Address): ................................
- Cấp phát động DHCP (DHCP Enabled): [ ] Yes   [ ] No
- Địa chỉ IPv4 nội bộ (IPv4 Address): .....................................
- Mặt nạ mạng con (Subnet Mask): ..........................................
- Cổng ra mặc định (Default Gateway): .....................................
- Máy chủ DNS đang dùng (DNS Servers): ....................................

## Phần B: Bảng đo xung Sonar độ trễ (Lệnh ping - 10 gói tin)
| Mục tiêu kiểm tra | Địa chỉ / Tên miền | Ping thấp nhất (Minimum) | Ping cao nhất (Maximum) | Ping trung bình (Average) | Tỷ lệ mất gói (Lost %) |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1. Tự kiểm tra nội tại | `127.0.0.1` | ... ms | ... ms | ... ms | ... % |
| 2. Cổng Router LAN | `<Điền IP Default Gateway>` | ... ms | ... ms | ... ms | ... % |
| 3. Google Public DNS | `8.8.8.8` | ... ms | ... ms | ... ms | ... % |
| 4. Máy chủ quốc tế | `example.com` | ... ms | ... ms | ... ms | ... % |

## Phần C: Kết quả phân giải hải đồ DNS (Lệnh nslookup)
- Tên miền tra cứu: `wikipedia.org`
- Địa chỉ IPv4 trả về (Addresses): ........................................
- Địa chỉ IPv6 trả về (nếu có): ...........................................

## Phần D: Nhật ký dò tuyến cáp ngầm (Lệnh tracert)
- Tổng số trạm trung chuyển (Hops) đi tới `8.8.8.8`: ....... trạm.
- Trạm Hop 1 (Router nội bộ): IP ................. | Thời gian: ....... ms
- Trạm Hop cuối (Đích đến): IP ................... | Thời gian: ....... ms
- Nhận xét tổng kết tình trạng mạng: ......................................
```

> [!NOTE]
> Nếu bạn đang thực hành trên **macOS hoặc Linux**, chỉ cần thay thế tên lệnh tương ứng như sau: dùng `ifconfig` hoặc `ip addr` thay cho `ipconfig /all`; dùng `ping -c 10 <đích>` thay cho `ping -n 10 <đích>`; và dùng `traceroute -n 8.8.8.8` thay cho `tracert -d 8.8.8.8`.

---

## Hướng dẫn thực hiện từng bước

```mermaid
flowchart LR
    S1["Bước 1: Thu thập hồ sơ IP & MAC (ipconfig /all)"] --> S2["Bước 2: Đo độ trễ 4 cự ly (ping -n 10)"]
    S2 --> S3["Bước 3: Tra cứu hải đồ tên miền (nslookup)"]
    S3 --> S4["Bước 4: Vẽ lộ trình qua các trạm Router (tracert)"]
```

### Bước 1: Khám phá hồ sơ card mạng nội bộ bằng `ipconfig /all` (10 phút)

1. Nhấn tổ hợp phím `Windows + R`, gõ `cmd` (hoặc `powershell`) rồi nhấn `Enter` để mở cửa sổ dòng lệnh.
2. Nhập chính xác câu lệnh sau và nhấn `Enter`:
   ```powershell
   ipconfig /all
   ```
3. **Cách tìm đúng card mạng đang hoạt động**: Trên máy tính thường hiện ra nhiều mục (như Bluetooth, VirtualBox, Ethernet bị `Media disconnected`). Hãy cuộn tìm đúng mục **đang có dòng `IPv4 Address` và `Default Gateway` chứa số thực tế**:
   - Nếu đang bắt Wi-Fi: nhìn mục **`Wireless LAN adapter Wi-Fi`**.
   - Nếu đang cắm dây mạng phòng máy: nhìn mục **`Ethernet adapter Ethernet`**.
4. Ghi chép đầy đủ 7 thông số từ màn hình vào **Phần A** của Biên bản và **chụp ảnh màn hình số 1 (`TH-NET01_Buoc1_ipconfig.png`)** làm minh chứng (bạn có thể che 2 cụm cuối của IPv6 nếu muốn, nhưng giữ rõ dòng `IPv4 Address` nội bộ `192.168.x.x` hoặc `10.x.x.x`).
5. **Câu hỏi tự đối chiếu ngay tại chỗ**: Địa chỉ `IPv4 Address` của máy bạn thuộc dải IP Private nào (`10.x.x.x`, `172.16–31.x.x` hay `192.168.x.x`)?

---

### Bước 2: Đo xung Sonar độ trễ 4 cự ly bằng lệnh `ping` (10 phút)

Mặc định trên Windows, lệnh `ping` chỉ gửi 4 gói tin — hơi ít để quan sát sự biến thiên độ trễ (`Jitter`). Chúng ta sẽ dùng tham số `-n 10` để gửi đúng **10 gói tin** cho mỗi phép đo:

1. **Đo cự ly 0m (Vòng lặp nội tại hệ điều hành)**:
   ```powershell
   ping -n 10 127.0.0.1
   ```
   *Quan sát:* Bạn sẽ thấy `time<1ms` và `0% loss` — chứng tỏ phần mềm ngăn xếp TCP/IP trên máy bạn hoạt động hoàn hảo.
2. **Đo cự ly nội bộ LAN (Từ máy bạn tới cục Router/Wi-Fi)**:
   Thay `<IP_Default_Gateway>` bằng con số bạn vừa tìm được ở Bước 1 (ví dụ `192.168.1.1`):
   ```powershell
   ping -n 10 192.168.1.1
   ```
   *Quan sát:* Nếu dùng dây cáp LAN thường đạt `<1ms – 2ms`; nếu dùng Wi-Fi thường từ `2ms – 15ms`. Nếu con số này nhảy vọt lên `150ms`, nghĩa là sóng Wi-Fi tại chỗ bạn ngồi đang bị yếu hoặc nhiễu nặng!
3. **Đo cự ly ra Internet tới máy chủ Google DNS và máy chủ quốc tế**:
   Chạy lần lượt hai lệnh sau:
   ```powershell
   ping -n 10 8.8.8.8
   ping -n 10 example.com
   ```
4. Điền đầy đủ các thông số `Minimum`, `Maximum`, `Average` và `% loss` của cả 4 phép đo vào bảng ở **Phần B** của Biên bản. Chụp ảnh màn hình kết quả thống kê `Ping statistics` lưu thành **`TH-NET01_Buoc2_ping.png`**.

> [!TIP]
> Hãy thử tính nhanh độ biến thiên trễ ước lượng bằng cách lấy `Maximum - Minimum` ở phép đo `8.8.8.8`. Nếu `Minimum = 18ms` và `Maximum = 22ms` (chênh lệch chỉ `4ms`), đường truyền của bạn cực kỳ phẳng và ổn định để họp trực tuyến!

---

### Bước 3: Kiểm tra phân giải hải đồ tên miền với `nslookup` (10 phút)

1. Tại cửa sổ dòng lệnh, kiểm tra xem máy chủ DNS mặc định đang dịch tên miền `wikipedia.org` sang địa chỉ IP nào:
   ```powershell
   nslookup wikipedia.org
   ```
   *Cách đọc kết quả:*
   - Hai dòng đầu (`Server` và `Address`) chính là **máy chủ DNS** vừa trả lời câu hỏi của bạn.
   - Phần dưới (`Non-authoritative answer` → `Name` và `Addresses`) chính là danh sách **IPv6** và **IPv4 Public** thực sự của máy chủ Wikipedia! (Ghi chữ *Non-authoritative* là hoàn toàn bình thường, nghĩa là kết quả được lấy nhanh từ bộ nhớ đệm Cache của DNS Resolver).
2. Bây giờ, hãy thử **chỉ định hỏi trực tiếp máy chủ Cloudflare DNS (`1.1.1.1`)** để so sánh xem kết quả có thống nhất không:
   ```powershell
   nslookup wikipedia.org 1.1.1.1
   ```
3. Ghi lại địa chỉ IPv4 và IPv6 thu được vào **Phần C** của Biên bản và chụp ảnh màn hình **`TH-NET01_Buoc3_nslookup.png`**.

---

### Bước 4: Dò bản đồ các trạm cáp ngầm với `tracert` (10 phút)

1. Thực thi lệnh dò đường tới máy chủ `8.8.8.8` (thêm cờ `-d` để không mất thời gian phân giải ngược tên từng trạm Router dọc đường, giúp lệnh chạy nhanh trong khoảng `15–30 giây`):
   ```powershell
   tracert -d 8.8.8.8
   ```
2. **Đọc hiểu bản đồ hành trình gói tin**:
   - **Dòng `1` (`Hop 1`)**: Luôn chính là địa chỉ `Default Gateway` (Router ngay trong nhà/trường của bạn).
   - **Các dòng `2, 3, 4...`**: Các trạm chuyển mạch khu vực và đường trục của nhà mạng ISP tại Việt Nam (thời gian thường từ `3ms – 20ms`).
   - **Các dòng có thời gian tăng lên `30ms – 70ms`**: Thời điểm gói tin phóng qua tuyến **cáp quang biển quốc tế** tới trung tâm dữ liệu nước ngoài (Hong Kong, Singapore, Đài Loan...).
   - **Dòng có dấu sao `*     *     *     Request timed out.` ở giữa chừng nhưng dòng cuối vẫn tới đích `8.8.8.8`**: Đừng lo lắng! Điều đó chỉ có nghĩa trạm Router trung gian ở bước đó tắt tính năng trả lời gói dò đường để tiết kiệm tải xử lý, nhưng nó **vẫn chuyển tiếp gói tin của bạn đi tiếp tới đích thành công**!
3. Điền tổng số trạm `Hop` và nhận xét tổng kết sức khỏe đường truyền vào **Phần D** của Biên bản, đồng thời chụp ảnh màn hình **`TH-NET01_Buoc4_tracert.png`**.

> [!IMPORTANT]
> Nếu lệnh `tracert` đang chạy quá lâu và bạn muốn dừng sớm, chỉ cần nhấn tổ hợp phím **`Ctrl + C`** ngay trong cửa sổ dòng lệnh để ngắt tiến trình an toàn mà không cần tắt cửa sổ.

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

### 1. Bảng chấm điểm nghiệm thu (Thang điểm 10)

| Hạng mục đánh giá | Yêu cầu chi tiết cần đạt | Điểm tối đa |
| :--- | :--- | :---: |
| **1. Hồ sơ cấu hình IP & MAC (Bước 1)** | Xác định đúng card mạng đang hoạt động; ghi chính xác đủ 7 trường thông số (`Adapter`, `MAC`, `DHCP`, `IPv4`, `Subnet Mask`, `Default Gateway`, `DNS`) kèm ảnh chụp rõ nét. | **2.5 điểm** |
| **2. Bảng thực nghiệm Ping 4 cự ly (Bước 2)** | Thực hiện đủ 4 phép đo với `-n 10` (`127.0.0.1`, `Gateway`, `8.8.8.8`, `example.com`), ghi đúng số liệu Min/Max/Avg/Loss và giải thích được vì sao độ trễ tăng dần theo khoảng cách địa lý. | **3.0 điểm** |
| **3. Phân giải DNS bằng `nslookup` (Bước 3)** | Chạy thành công `nslookup wikipedia.org` (cả mặc định và qua `1.1.1.1`), tách đúng đâu là IP của DNS Server trả lời và đâu là IP của máy chủ đích `wikipedia.org`. | **2.0 điểm** |
| **4. Phân tích lộ trình `tracert` & Kết luận (Bước 4)** | Chụp đủ hành trình `tracert -d 8.8.8.8` tới khi hiện `Trace complete`, chỉ ra đúng Hop nội bộ, bước nhảy ra quốc tế và đưa ra kết luận đánh giá sức khỏe mạng hợp lý. | **2.5 điểm** |
| **TỔNG CỘNG** | **Hoàn thành xuất sắc nhiệm vụ Kỹ sư Thông tin Trạm Abyss-03** | **10.0 điểm** |

### 2. Quy cách đóng gói minh chứng nộp lên TinHocPortal
- Nộp **01 tệp báo cáo duy nhất** định dạng `.pdf` hoặc `.md` đặt tên chuẩn: `CSE122_TH-NET01_<MSSV>_<HoTenKhongDau>.pdf` (chứa bảng biên bản đã điền đầy đủ và chèn trực tiếp 4 ảnh chụp màn hình từ Bước 1 đến Bước 4).

---

## Thử thách lặn sâu hơn (Nâng cao)

Dành cho các nhà thám hiểm muốn chinh phục thêm điểm thưởng hoặc rèn kỹ năng thực chiến:

1. **Thí nghiệm so sánh Wi-Fi và Mạng di động 4G/5G**: Hãy bật điểm phát sóng cá nhân (`Personal Hotspot`) trên điện thoại, cho laptop kết nối vào rồi chạy lại `ipconfig` và `ping -n 10 8.8.8.8`. Hãy nhận xét: dải IP Private mà điện thoại cấp cho laptop thay đổi thành gì? Độ trễ `Average` và độ biến thiên `Max - Min` trên sóng 4G/5G khác gì so với cáp quang cố định?
2. **Dọn sạch bộ nhớ đệm hải đồ DNS**: Tìm hiểu và chạy thử lệnh `ipconfig /displaydns` (xem các tên miền máy tính đang nhớ tạm) và `ipconfig /flushdns` (làm mới hoàn toàn bộ nhớ đệm DNS khi trang web vừa đổi máy chủ).

---

📍 **Điều hướng nhiệm vụ:** [⬅️ Ôn lại Bài 05: Công cụ chẩn đoán mạng](../lessons/ch3-05-cong-cu-chan-doan-mang-va-kiem-tra-ket-noi.md) | [Quay về Tổng quan Chương 3](../chapters/ch3-readme.md) | [Nhiệm vụ tiếp theo: TH-NET02 – Quan sát HTTP với DevTools (3.200m) ➡️](./TH-NET02.md)
