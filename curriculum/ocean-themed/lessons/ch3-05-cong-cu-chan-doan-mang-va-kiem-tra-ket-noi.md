---
id: ch3-05
chapterId: ch3
order: 5
title: "Công cụ chẩn đoán mạng và kiểm tra kết nối"
shortTitle: "Công cụ chẩn đoán mạng"
summary: "Đọc hiểu 4 chỉ số chất lượng mạng (Bandwidth, Latency, Jitter, Packet Loss), làm chủ bộ lệnh ipconfig, ping, tracert, nslookup và quy trình 4 bước khoanh vùng sự cố kết nối."
status: published
badge: Bài học
badgeVariant: info
tags: ["ipconfig", "ping", "tracert", "nslookup", "Latency", "Jitter", "Packet Loss", "APIPA"]
videoUrl: ""
videoCaption: "Video bài giảng • Công cụ chẩn đoán mạng và kiểm tra kết nối"
videoDuration: "12:00"
practiceId: TH-NET01
rememberTitle: Ghi nhớ
rememberText: "Khoanh vùng sự cố mạng theo 4 bước từ trong ra ngoài: ipconfig (kiểm tra IP/APIPA 169.254.x.x) → ping Gateway → ping 8.8.8.8 → nslookup tên miền."
readingTime: "12 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 3 • VỰC TỐI"
depth: "3.500m"
---

# Bài 05: Công cụ chẩn đoán mạng và kiểm tra kết nối

⏱️ **Thời gian đọc:** 12 phút | 🤿 **Độ sâu trạm học:** 3.500m | 📡 **Chủ đề:** Mạng & Internet | ✅ **Điều kiện hoàn thành:** Đọc tối thiểu 12 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

Tại độ sâu `3.500m` sát đáy **Tầng Vực Tối**, mọi kỹ sư vận hành tàu ngầm đều phải thành thạo thiết bị phát xung dò đường **Sonar** để phát hiện vị trí cáp ngầm bị nghẽn hoặc đứt gãy. Ở trạm học này, bạn sẽ sở hữu bộ công cụ "Sonar mạng" tích hợp sẵn trong mọi máy tính:

- **Đọc hiểu 4 chỉ số sức khỏe đường truyền**: Băng thông (`Bandwidth`), Độ trễ (`Latency`), Độ rung trễ (`Jitter`) và Tỷ lệ mất gói (`Packet Loss`).
- **Làm chủ 4 câu lệnh dòng lệnh kinh điển**: `ipconfig`, `ping`, `tracert` và `nslookup`.
- **Áp dụng lưu đồ khoanh vùng sự cố từng bước** để tự chẩn đoán lỗi mất mạng tại nhà hoặc ký túc xá trước khi cần gọi kỹ thuật viên.
- **Hoàn thành 3 câu hỏi tự kiểm tra** và cuộn đọc đạt tối thiểu **90%** bài học.

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:

1. Phân biệt rõ ý nghĩa thực tế của 4 chỉ số đo chất lượng kết nối mạng: **Bandwidth (Mbps), Latency/Ping (ms), Jitter (ms)** và **Packet Loss (%)**.
2. Đọc được các thông số cốt lõi (`IPv4 Address`, `Subnet Mask`, `Default Gateway`, `DNS Servers`) từ kết quả lệnh `ipconfig` / `ifconfig`.
3. Sử dụng đúng mục đích các công cụ `ping`, `tracert` (`traceroute`) và `nslookup` trên cửa sổ Command Prompt / PowerShell / Terminal.
4. Thực hiện quy trình **khoanh vùng sự cố mất mạng 4 bước** (từ card mạng máy tính → Router nội bộ → Đường truyền ra Internet → Máy chủ DNS).

---

## Liên tưởng đại dương

Thuật ngữ **`ping`** trong ngành mạng máy tính thực chất bắt nguồn trực tiếp từ **âm thanh phát xung Sonar của tàu ngầm dưới đại dương**! Khi di chuyển trong bóng tối đặc quánh ở độ sâu `3.500m`, tàu ngầm phát đi một tiếng xung âm thanh ngắn *"Ping!"* vào lòng nước rồi bấm đồng hồ chờ nghe tiếng vọng dội ngược lại từ vách đá ngầm để tính khoảng cách và kiểm tra vật cản. Trên máy tính cũng hệt như vậy: khi mạng chậm hoặc không vào được web, thay vì đoán mò hay khởi động lại máy trong vô vọng, người học Tin học biết cách phóng những "xung Sonar số" đi dọc theo đường dây tới Router, tới nhà mạng và xuyên qua cáp biển để biết chính xác nút thắt đang nằm ở đâu!

---

## 5.1. Bốn chỉ số vàng đánh giá sức khỏe đường truyền mạng

Nhiều người thắc mắc: *"Tại sao gói mạng nhà mình tốc độ tới `300 Mbps`, xem YouTube 4K rất mượt mà lúc họp Zoom hoặc chơi game online vẫn bị giật khựng?"*. Đó là vì **"Mạng nhanh"** không chỉ có một con số duy nhất, mà được quyết định bởi 4 chỉ số độc lập sau:

| Chỉ số kỹ thuật | Đơn vị đo | Phép ẩn dụ giao thông | Ngưỡng tốt tham khảo | Ảnh hưởng trực tiếp đến trải nghiệm |
| :--- | :--- | :--- | :--- | :--- |
| **1. Băng thông (`Bandwidth`)** | `Mbps` hoặc `Gbps` | **Số làn đường cao tốc rộng hay hẹp** (lượng xe tối đa đi qua mỗi giây). | `> 50 Mbps` cho cá nhân; `> 150 Mbps` cho gia đình nhiều thiết bị. | Quyết định tốc độ tải tệp dung lượng lớn, xem phim `4K`, cập nhật phần mềm nhanh hay chậm. |
| **2. Độ trễ (`Latency` / `Ping`)** | `ms` (mili-giây, `1s = 1.000ms`) | **Thời gian 1 chiếc xe chạy từ nhà bạn tới đích rồi quay về** (`Round-Trip Time`). | Trong nước: `5 – 30 ms`; Quốc tế (cáp biển): `40 – 120 ms`; Quá `200 ms` bắt đầu thấy trễ rõ. | Quyết định độ nhạy tức thời khi đàm thoại trực tuyến, điều khiển máy từ xa, giao dịch tài chính hoặc chơi game. |
| **3. Độ biến thiên trễ (`Jitter`)** | `ms` | **Sự thất thường của tốc độ xe**: lúc chạy `10 ms`, lúc vọt lên `180 ms`, lúc lại `20 ms`. | Lý tưởng `< 15 ms` (càng thấp, đường truyền càng đều đặn). | `Jitter` cao làm cuộc gọi Google Meet/Zoom bị méo tiếng kiểu giọng robot, hình đứng khựng rồi tua nhanh. |
| **4. Mất gói tin (`Packet Loss`)** | `%` (Phần trăm gói bị rơi) | **Tỷ lệ xe chở hàng bị lạc mất dọc đường** không tới được đích. | Lý tưởng **`0%`**; từ `1% – 2%` trở lên đã gây khó chịu rõ rệt. | Gây rớt cuộc gọi, trang web tải mãi không xong ảnh, nhân vật trong game bị "giật lùi" về vị trí cũ. |

> [!NOTE]
> Khi cáp quang biển quốc tế (như tuyến AAG hoặc APG) gặp sự cố rò điện dưới đáy biển, băng thông đo tới máy chủ **trong nước** (Hà Nội, Đà Nẵng, TP.HCM) vẫn đạt `200–300 Mbps` với `Ping ~10 ms`, nhưng kết nối đi máy chủ **quốc tế** (Mỹ, châu Âu) sẽ bị tăng vọt `Latency` lên `250–350 ms` kèm `Packet Loss` do lưu lượng phải đi vòng qua các tuyến dự phòng trên đất liền!

---

## 5.2. Bộ tứ công cụ dòng lệnh chẩn đoán mạng kinh điển

Bạn không cần cài thêm bất kỳ phần mềm bên ngoài nào: trên Windows hãy mở **PowerShell** hoặc **Command Prompt (`cmd`)** (nhấn `Win + R` → gõ `cmd` → `Enter`); trên macOS / Linux hãy mở **Terminal**. Dưới đây là 4 câu lệnh thiết yếu nhất:

### 1. Xem "căn cước mạng" của máy tính với `ipconfig` (Windows) / `ifconfig` hoặc `ip a` (macOS/Linux)
- Cú pháp cơ bản: `ipconfig` (xem tóm tắt) hoặc `ipconfig /all` (xem chi tiết cả địa chỉ vật lý MAC, DHCP, DNS).
- Minh họa kết quả thực tế trên Windows:

```text
Wireless LAN adapter Wi-Fi:
   Physical Address. . . . . . . . . : A4-C3-F0-85-AC-2D
   DHCP Enabled. . . . . . . . . . . : Yes
   IPv4 Address. . . . . . . . . . . : 192.168.1.24(Preferred)
   Subnet Mask . . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . . : 192.168.1.1
   DNS Servers . . . . . . . . . . . : 8.8.8.8
```

- **Cách đọc nhanh 4 dòng quan trọng nhất**:
  - `Physical Address`: Địa chỉ phần cứng **MAC** của card Wi-Fi máy bạn.
  - `IPv4 Address`: Địa chỉ **IP nội bộ** mà máy bạn vừa được cấp (`192.168.1.24`).
  - `Default Gateway`: Địa chỉ IP của **Router cửa ngõ** trong phòng/nhà bạn (`192.168.1.1`) — mọi gói tin muốn đi ra Internet đều phải bước qua cánh cửa này đầu tiên!
  - `DNS Servers`: Máy chủ tra cứu tên miền mà máy bạn đang sử dụng.

### 2. Kiểm tra thông mạch và đo độ trễ với `ping`
- Cú pháp: `ping <địa_chỉ_IP_hoặc_tên_miền>` (ví dụ: `ping 8.8.8.8` hoặc `ping example.com`).
- Công dụng: Gửi các gói tin kiểm tra `ICMP Echo Request` tới đích và đo thời gian phản hồi tính bằng `ms` (`time=18ms`) cùng tỷ lệ mất gói (`0% loss`). Nếu hiện `Request timed out`, gói tin đã bị chặn tường lửa hoặc đứt kết nối trên đường đi.

### 3. Dò bản đồ từng trạm trung chuyển với `tracert` (Windows) / `traceroute` (macOS/Linux)
- Cú pháp: `tracert example.com` (hoặc `tracert -d 8.8.8.8` để chạy nhanh hơn nhờ bỏ qua việc tra tên từng trạm).
- Công dụng: Liệt kê toàn bộ danh sách các **Router trung gian (gọi là các `Hop` – bước nhảy)** mà gói tin lần lượt đi qua: từ Router nhà bạn (`Hop 1`) → Trạm tập trung khu vực của ISP (`Hop 2, 3`) → Cổng cáp quang biển quốc tế → Đích đến cuối cùng! Nhờ đó bạn biết chính xác gói tin bị "tắc đường" ở trạm thứ mấy.

### 4. Kiểm tra máy chủ phân giải tên miền với `nslookup`
- Cú pháp: `nslookup wikipedia.org`
- Công dụng: Hỏi trực tiếp máy chủ DNS xem tên miền đó đang trả về địa chỉ IPv4 và IPv6 nào, giúp xác định ngay lỗi *"vào bằng IP thì được nhưng gõ tên miền thì báo lỗi DNS_PROBE_FINISHED_NXDOMAIN"*.

---

## 5.3. Quy trình 4 bước khoanh vùng sự cố mất mạng như kỹ sư thực thụ

Khi máy tính bỗng nhiên không mở được trang web học tập, đừng vội kết luận *"mạng hỏng"* chung chung! Hãy chạy lần lượt 4 phép thử theo sơ đồ từ gần ra xa dưới đây (chỉ mất chưa tới `60 giây`):

```mermaid
flowchart TD
    START["Sự cố: Trình duyệt không vào được trang web!"] --> B1["Bước 1: Chạy 'ipconfig' kiểm tra IP máy mình"]
    B1 -->|"IP dạng 169.254.x.x hoặc Media disconnected"| E1["Lỗi kết nối LAN/Wi-Fi nội bộ: Chưa bắt đúng Wi-Fi, lỏng dây cáp RJ45 hoặc lỗi DHCP trên Router"]
    B1 -->|"Có IP hợp lệ (VD: 192.168.1.x)"| B2["Bước 2: Chạy 'ping 192.168.1.1' (Ping tới Default Gateway)"]
    B2 -->|"Request timed out / 100% loss"| E2["Nghẽn sóng Wi-Fi hoặc treo Router nội bộ: Thử lại gần cục Wi-Fi hoặc khởi động lại Router"]
    B2 -->|"Reply < 5ms (Thông tới Router)"| B3["Bước 3: Chạy 'ping 8.8.8.8' (Ping thẳng IP ngoài Internet)"]
    B3 -->|"Request timed out"| E3["Đứt đường truyền WAN từ Modem ra ISP: Kiểm tra đèn đỏ LOS trên Modem quang & báo tổng đài nhà mạng"]
    B3 -->|"Reply thành công! (Có Internet)"| B4["Bước 4: Chạy 'nslookup wikipedia.org'"]
    B4 -->|"Timeout / Không phân giải được"| E4["Lỗi máy chủ DNS của nhà mạng: Đổi DNS máy tính sang 8.8.8.8 hoặc 1.1.1.1 là vào web lại ngay!"]
    B4 -->|"Phân giải ra IP bình thường"| E5["Mạng của bạn TỐT! Có thể chỉ riêng trang web kia đang bảo trì (lỗi 5xx) hoặc bị chặn tường lửa"]
```

> [!TIP]
> **Dấu hiệu đặc trưng của lỗi cấp phát IP (`APIPA`):** Khi chạy `ipconfig`, nếu bạn thấy dòng `IPv4 Address` bắt đầu bằng **`169.254.x.x`**, đó là địa chỉ tự sinh tạm thời của Windows khi máy tính gọi tìm máy chủ **DHCP trên Router thất bại**. Lúc này bạn chắc chắn không thể ra Internet — hãy ngắt kết nối Wi-Fi rồi kết nối lại hoặc khởi động lại Router Wi-Fi!

### Bảng tra nhanh triệu chứng và cách xử lý thực tế

| Triệu chứng gặp phải | Lệnh kiểm tra xác nhận | Nguyên nhân gốc rễ | Hướng xử lý nhanh |
| :--- | :--- | :--- | :--- |
| Đèn `LOS` trên Modem cáp quang nhấp nháy **màu đỏ** | `ping 192.168.1.1` được nhưng `ping 8.8.8.8` báo lỗi | Sợi dây nhảy quang bị gập gãy hoặc đứt cáp quang ngoài hộp kỹ thuật. | Tuyệt đối không rút đầu quang nhìn thẳng tia laser; gọi tổng đài ISP cử kỹ thuật hàn lại cáp. |
| Vẫn đang nhắn tin Zalo/Telegram bình thường nhưng mở web mới báo `DNS_PROBE_...` | `ping 8.8.8.8` thông suốt, nhưng `nslookup` tên miền bị lỗi | Máy chủ DNS mặc định của nhà mạng tạm thời quá tải hoặc treo bộ nhớ đệm. | Chạy `ipconfig /flushdns` để xóa bộ nhớ đệm DNS cũ hoặc đổi sang Public DNS `1.1.1.1` / `8.8.8.8`. |
| Xem video vẫn nét nhưng gọi Meet hay bị khựng tiếng mỗi 10 giây | `ping 8.8.8.8 -n 20` thấy `time` nhảy thất thường `8ms → 450ms` | Nhiễu sóng Wi-Fi băng tần `2.4 GHz` hoặc có thiết bị trong nhà đang tải kéo hết băng thông upload. | Chuyển sang bắt Wi-Fi băng tần `5 GHz`, ngồi gần Access Point hơn hoặc cắm dây cáp mạng `RJ45`. |

> [!IMPORTANT]
> Một số máy chủ lớn trên thế giới chủ động cấu hình tường lửa **tắt phản hồi gói tin ICMP** để chống tấn công làm ngập mạng. Do đó, nếu một trang web cụ thể không trả lời lệnh `ping` (`Request timed out`) nhưng bạn mở trên trình duyệt vẫn hiển thị trang web bình thường, thì đó là chính sách bảo mật của máy chủ chứ không phải mạng của bạn bị hỏng!

---

## Tóm tắt nhanh tại trạm lặn

- Bốn thước đo chất lượng mạng gồm: **Bandwidth (`Mbps`)** đo độ rộng đường truyền tải dữ liệu, **Latency/Ping (`ms`)** đo độ trễ phản hồi khứ hồi, **Jitter (`ms`)** đo độ ổn định của độ trễ và **Packet Loss (`%`)** đo tỷ lệ rơi gói tin.
- **`ipconfig` (`/all`)** cho biết địa chỉ IP nội bộ, địa chỉ MAC, cổng ra `Default Gateway` và `DNS Server` hiện thời của máy tính.
- **`ping`** kiểm tra thông mạch và độ trễ; **`tracert` (`traceroute`)** vẽ lộ trình đi qua từng trạm Router (`Hop`); **`nslookup`** kiểm tra khả năng phân giải tên miền sang IP.
- Khi mất mạng, luôn chẩn đoán tuần tự từ trong ra ngoài: **Kiểm tra IP máy (`ipconfig`) → Ping Router nội bộ (`Default Gateway`) → Ping IP ngoài Internet (`8.8.8.8`) → Kiểm tra phân giải tên miền (`nslookup`)**.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Khi máy tính của bạn không vào được bất kỳ trang web nào bằng trình duyệt, bạn mở Command Prompt gõ `ping 8.8.8.8` thì thấy phản hồi `Reply from 8.8.8.8: bytes=32 time=19ms TTL=117` (0% loss), nhưng gõ `ping wikipedia.org` lại báo `Ping request could not find host`. Sự cố nằm ở đâu?
- A. Đứt dây cáp mạng từ máy tính tới Router trong nhà.
- B. Hỏng hoàn toàn đường truyền cáp quang của nhà mạng.
- C. Gặp sự cố ở khâu phân giải tên miền **DNS** (kết nối Internet tầng IP vẫn thông suốt nhưng máy tính không dịch được tên miền ra địa chỉ IP).
- D. Hỏng màn hình máy tính.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C. Gặp sự cố ở khâu phân giải tên miền DNS (kết nối Internet tầng IP vẫn thông suốt nhưng máy tính không dịch được tên miền ra địa chỉ IP).**

**Giải thích:** Việc `ping 8.8.8.8` thành công với `19ms` chứng minh máy tính của bạn đã đi qua Router và kết nối ra Internet hoàn toàn tốt! Nguyên nhân duy nhất khiến không tìm thấy `wikipedia.org` là dịch vụ **DNS** đang gặp trục trặc (chỉ cần xóa cache DNS hoặc cấu hình DNS `8.8.8.8` / `1.1.1.1` sẽ khắc phục ngay).
</details>

### Câu 2: Bạn muốn biết gói tin đi từ laptop của mình ở TP.HCM tới máy chủ `example.com` đặt tại nước ngoài đã đi qua bao nhiêu trạm định tuyến (Router trung gian) và bị chậm ở trạm nào. Bạn nên dùng câu lệnh nào trên Windows?
- A. `ipconfig /all`
- B. `tracert example.com`
- C. `nslookup 127.0.0.1`
- D. `delete example.com`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B. `tracert example.com`**

**Giải thích:** Lệnh **`tracert`** (Trace Route trên Windows, tương đương `traceroute` trên macOS/Linux) dò và hiển thị tuần tự từng bước nhảy (`Hop 1`, `Hop 2`, `Hop 3`...) cùng thời gian phản hồi tại mỗi trạm Router trên suốt hành trình tới đích.
</details>

### Câu 3: Khi đang thuyết trình đồ án trực tuyến qua Google Meet, giọng nói của bạn bị ngắt quãng, lúc nhanh lúc chậm méo tiếng và thỉnh thoảng mất hẳn vài từ dù gói cước mạng nhà bạn có tốc độ tải tới `250 Mbps`. Hai chỉ số nào đang xấu đi gây ra hiện tượng trên?
- A. Địa chỉ MAC quá dài và thiếu cổng USB.
- B. Chỉ số **Jitter** cao (độ trễ biến động thất thường) và xảy ra **Packet Loss** (mất gói tin trên đường truyền Wi-Fi/mạng).
- C. Tên miền của Google Meet quá ngắn.
- D. Dung lượng ổ cứng máy tính còn trống quá nhiều.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B. Chỉ số Jitter cao (độ trễ biến động thất thường) và xảy ra Packet Loss (mất gói tin trên đường truyền Wi-Fi/mạng).**

**Giải thích:** Họp video trực tuyến thực ra chỉ tốn vài `Mbps` băng thông, nhưng cực kỳ nhạy cảm với sự ổn định thời gian thực: **Jitter** cao làm các gói âm thanh đến không đều gây méo tiếng, còn **Packet Loss** làm rơi mất hẳn các đoạn âm thanh không thể khôi phục kịp.
</details>

---

📍 **Điều hướng hành trình Vực Tối:** [⬅️ Bài 04: World Wide Web & HTTP/HTTPS](./ch3-04-world-wide-web-va-giao-thuc-http-https.md) | [🛠️ Thực hành ngay TH-NET01: Chẩn đoán đường truyền mạng](../practices/TH-NET01.md) | [Chạm mốc 4.000m: Bài 06 – Dịch vụ đám mây & Cộng tác trực tuyến ➡️](./ch3-06-dich-vu-dam-may-va-cong-tac-truc-tuyen.md)
