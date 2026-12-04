---
id: TH-NET01
chapterId: ch3
lessonId: ch3-05
title: "Khám phá cấu hình IP và chẩn đoán đường truyền mạng"
software: "Command Prompt / PowerShell / Terminal"
status: published
estimatedMinutes: 40
difficulty: "Cơ bản – Trung bình"
relatedLessons: ["ch3-01", "ch3-02", "ch3-05"]
type: practice
---

# Thực hành TH-NET01: Khám phá cấu hình IP và chẩn đoán đường truyền mạng

⏱️ **Thời lượng:** 40 phút | 🛠️ **Công cụ:** Command Prompt / PowerShell / Terminal | 🔗 **Bài học liên quan:** [Bài 01](../lessons/ch3-01-tong-quan-mang-may-tinh-va-thiet-bi-ket-noi.md), [Bài 02](../lessons/ch3-02-mo-hinh-tcp-ip-va-dia-chi-ip.md), [Bài 05](../lessons/ch3-05-cong-cu-chan-doan-mang-va-kiem-tra-ket-noi.md)

---

## Bối cảnh ứng dụng thực tế

Phòng máy thực hành số 03 của Khoa Công nghệ Thông tin vừa ghi nhận tình trạng truy cập hệ thống học trực tuyến bị chậm và chập chờn bất thường. Với vai trò kỹ thuật viên hỗ trợ mạng, bạn cần mở cửa sổ dòng lệnh, thu thập thông số nhận dạng card mạng nội bộ, đo độ trễ đường truyền tới cổng định tuyến (`Default Gateway`) và máy chủ Internet, kiểm tra khả năng phân giải tên miền (`DNS`) và dò lộ trình gói tin qua các trạm Router trung gian để lập **Biên bản Chẩn đoán Kết nối Mạng** hoàn chỉnh.

---

## Mục tiêu thực hành

Sau khi hoàn thành bài thực hành này, sinh viên có khả năng:

1. Khai thác thành thạo lệnh `ipconfig /all` (hoặc `ifconfig` / `ip a` trên macOS/Linux) để trích xuất chính xác địa chỉ vật lý **MAC**, **IPv4 Private**, **Subnet Mask**, **Default Gateway**, **DHCP Server** và **DNS Server**.
2. Đo đạc và so sánh thực nghiệm **Độ trễ (`Latency/ms`)** cùng **Tỷ lệ mất gói (`Packet Loss %`)** ở 4 cự ly: nội bộ máy (`127.0.0.1`), mạng LAN (`Default Gateway`), Google Public DNS và máy chủ quốc tế bằng lệnh `ping`.
3. Phân giải tên miền thành địa chỉ IPv4/IPv6 bằng `nslookup` và đối chiếu giữa DNS mặc định của nhà mạng với Public DNS (`1.1.1.1`).
4. Theo dõi lộ trình gói tin qua từng trạm Router trung gian (`Hop`) bằng `tracert` (`traceroute`) và lập biên bản kỹ thuật chuẩn mực.

---

## Dữ liệu & Chuẩn bị đầu vào

### 1. Môi trường và đích kiểm tra an toàn
- **Thiết bị:** Máy tính cá nhân hoặc máy phòng thực hành chạy Windows 10/11 (**PowerShell** hoặc **Command Prompt**), macOS hoặc Linux đang kết nối Wi-Fi hoặc dây Ethernet.
- **Danh sách đích kiểm tra tiêu chuẩn, an toàn:**
  - Vòng lặp nội tại máy tính: `127.0.0.1`
  - Máy chủ DNS công cộng Google: `8.8.8.8`
  - Tên miền thử nghiệm chuẩn IANA: `example.com`
  - Bách khoa toàn thư mở: `wikipedia.org`

### 2. Mẫu Biên bản Chẩn đoán Kết nối Mạng
Tạo tệp `CSE122_TH-NET01_<MSSV>_BienBanMang.md` (hoặc `.docx`) theo biểu mẫu sau để điền số liệu thực tế trên máy bạn:

```markdown
# BIÊN BẢN CHẨN ĐOÁN KẾT NỐI MẠNG (TH-NET01)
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

## Phần B: Bảng đo độ trễ đường truyền (Lệnh ping - 10 gói tin)
| Mục tiêu kiểm tra | Địa chỉ / Tên miền | Ping thấp nhất (Minimum) | Ping cao nhất (Maximum) | Ping trung bình (Average) | Tỷ lệ mất gói (Lost %) |
| :--- | :--- | :---: | :---: | :---: | :---: |
| 1. Tự kiểm tra nội tại | `127.0.0.1` | ... ms | ... ms | ... ms | ... % |
| 2. Cổng Router LAN | `<Điền IP Default Gateway>` | ... ms | ... ms | ... ms | ... % |
| 3. Google Public DNS | `8.8.8.8` | ... ms | ... ms | ... ms | ... % |
| 4. Máy chủ quốc tế | `example.com` | ... ms | ... ms | ... ms | ... % |

## Phần C: Kết quả phân giải tên miền DNS (Lệnh nslookup)
- Tên miền tra cứu: `wikipedia.org`
- Địa chỉ IPv4 trả về (Addresses): ........................................
- Địa chỉ IPv6 trả về (nếu có): ...........................................

## Phần D: Nhật ký dò tuyến gói tin (Lệnh tracert)
- Tổng số trạm trung chuyển (Hops) đi tới `8.8.8.8`: ....... trạm.
- Trạm Hop 1 (Router nội bộ): IP ................. | Thời gian: ....... ms
- Trạm Hop cuối (Đích đến): IP ................... | Thời gian: ....... ms
- Nhận xét tổng kết tình trạng mạng: ......................................
```

> [!NOTE]
> Trên **macOS hoặc Linux**, thay thế lệnh tương ứng: dùng `ifconfig` hoặc `ip addr` thay cho `ipconfig /all`; `ping -c 10 <đích>` thay cho `ping -n 10 <đích>`; và `traceroute -n 8.8.8.8` thay cho `tracert -d 8.8.8.8`.

---

## Hướng dẫn thực hiện từng bước

```mermaid
flowchart LR
    S1["Bước 1: Thu thập hồ sơ IP & MAC (ipconfig /all)"] --> S2["Bước 2: Đo độ trễ 4 cự ly (ping -n 10)"]
    S2 --> S3["Bước 3: Tra cứu phân giải tên miền (nslookup)"]
    S3 --> S4["Bước 4: Dò lộ trình qua các Router (tracert)"]
```

### Bước 1: Khám phá hồ sơ card mạng nội bộ bằng `ipconfig /all` (10 phút)
1. Nhấn `Windows + R`, gõ `cmd` (hoặc `powershell`) rồi nhấn `Enter`.
2. Chạy lệnh:
   ```powershell
   ipconfig /all
   ```
3. Cuộn tìm đúng card mạng đang hoạt động có `IPv4 Address` và `Default Gateway` thực tế (`Wireless LAN adapter Wi-Fi` hoặc `Ethernet adapter Ethernet`).
4. Ghi đủ 7 thông số vào **Phần A** của Biên bản và chụp ảnh màn hình **`TH-NET01_Buoc1_ipconfig.png`**.
5. Xác định xem `IPv4 Address` của máy bạn thuộc dải IP Private nào (`10.x.x.x`, `172.16–31.x.x` hay `192.168.x.x`).

### Bước 2: Đo độ trễ đường truyền ở 4 cự ly bằng lệnh `ping` (10 phút)
Dùng tham số `-n 10` gửi đúng **10 gói tin** cho mỗi mục tiêu để quan sát cả độ trễ trung bình và độ dao động (`Jitter`):
1. **Kiểm tra vòng lặp nội tại hệ điều hành:**
   ```powershell
   ping -n 10 127.0.0.1
   ```
   *(Kỳ vọng: `time<1ms` và `0% loss`, xác nhận ngăn xếp TCP/IP trên máy hoạt động ổn định).*
2. **Đo kết nối nội bộ mạng LAN tới Router** (thay bằng IP `Default Gateway` ở Bước 1):
   ```powershell
   ping -n 10 192.168.1.1
   ```
3. **Đo kết nối ra Internet tới Google Public DNS và máy chủ quốc tế:**
   ```powershell
   ping -n 10 8.8.8.8
   ping -n 10 example.com
   ```
4. Điền `Minimum`, `Maximum`, `Average`, `% loss` vào **Phần B** và chụp ảnh **`TH-NET01_Buoc2_ping.png`**.

> [!TIP]
> Lấy `Maximum - Minimum` ở phép đo `8.8.8.8` để ước lượng độ ổn định đường truyền (*Jitter*). Chênh lệch nhỏ (dưới `10ms`) cho thấy mạng rất ổn định cho học trực tuyến và họp video.

### Bước 3: Kiểm tra phân giải tên miền với `nslookup` (10 phút)
1. Chạy lệnh phân giải bằng máy chủ DNS mặc định:
   ```powershell
   nslookup wikipedia.org
   ```
   Đọc rõ 2 phần: `Server/Address` (máy chủ DNS trả lời) và `Non-authoritative answer` (địa chỉ IPv4/IPv6 thực của `wikipedia.org`).
2. Chỉ định hỏi trực tiếp Cloudflare DNS (`1.1.1.1`) để đối chiếu:
   ```powershell
   nslookup wikipedia.org 1.1.1.1
   ```
3. Ghi kết quả vào **Phần C** và chụp ảnh **`TH-NET01_Buoc3_nslookup.png`**.

### Bước 4: Dò lộ trình qua các trạm Router với `tracert` (10 phút)
1. Thực thi lệnh dò đường tới `8.8.8.8` (cờ `-d` bỏ phân giải tên ngược để chạy nhanh hơn):
   ```powershell
   tracert -d 8.8.8.8
   ```
2. Đọc hiểu lộ trình:
   - **Hop 1:** Địa chỉ `Default Gateway` nội bộ.
   - **Hop 2–4:** Các trạm định tuyến của nhà cung cấp dịch vụ mạng (ISP) trong nước (`3ms – 20ms`).
   - **Các Hop tăng lên `30ms – 70ms`:** Thời điểm gói tin đi qua tuyến cáp trục quốc tế tới trung tâm dữ liệu nước ngoài.
   - **Dòng `* * * Request timed out.` ở giữa nhưng vẫn tới đích:** Router trung gian tắt phản hồi gói dò ICMP nhưng vẫn chuyển tiếp gói tin bình thường.
3. Điền **Phần D** và chụp ảnh **`TH-NET01_Buoc4_tracert.png`**.

> [!IMPORTANT]
> Có thể nhấn **`Ctrl + C`** bất kỳ lúc nào nếu muốn dừng sớm lệnh `tracert` một cách an toàn.

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

| Hạng mục đánh giá | Yêu cầu chi tiết cần đạt | Điểm tối đa |
| :--- | :--- | :---: |
| **1. Hồ sơ cấu hình IP & MAC (Bước 1)** | Xác định đúng card mạng hoạt động; ghi đủ 7 thông số (`Adapter`, `MAC`, `DHCP`, `IPv4`, `Subnet Mask`, `Default Gateway`, `DNS`) kèm ảnh chụp rõ nét | **2.5 điểm** |
| **2. Bảng thực nghiệm Ping 4 cự ly (Bước 2)** | Thực hiện đủ 4 phép đo với `-n 10`, ghi đúng Min/Max/Avg/Loss và giải thích xu hướng tăng độ trễ theo khoảng cách | **3.0 điểm** |
| **3. Phân giải DNS bằng `nslookup` (Bước 3)** | Chạy thành công `nslookup wikipedia.org` (mặc định và qua `1.1.1.1`), phân biệt đúng IP DNS Server với IP máy chủ đích | **2.0 điểm** |
| **4. Phân tích lộ trình `tracert` & Kết luận (Bước 4)** | Chụp đủ hành trình `tracert -d 8.8.8.8` tới `Trace complete`, chỉ ra Hop nội bộ, bước nhảy quốc tế và kết luận tình trạng mạng | **2.5 điểm** |
| **TỔNG CỘNG** | **Hoàn thành Biên bản Chẩn đoán Kết nối Mạng** | **10.0 điểm** |

- **Quy cách nộp bài:** Nộp 01 tệp báo cáo duy nhất (`CSE122_TH-NET01_<MSSV>_<HoTenKhongDau>.pdf` hoặc `.md`) có chèn đầy đủ 4 ảnh chụp màn hình.

---

## Thử thách nâng cao

1. **So sánh Wi-Fi cố định và điểm phát 4G/5G:** Kết nối laptop vào *Personal Hotspot* của điện thoại, chạy lại `ipconfig` và `ping -n 10 8.8.8.8`, rồi so sánh dải IP Private được cấp và độ biến thiên `Max - Min`.
2. **Kiểm tra và làm mới bộ nhớ đệm DNS:** Thử lệnh `ipconfig /displaydns` để xem bộ nhớ đệm tên miền và tìm hiểu khi nào cần dùng `ipconfig /flushdns`.
