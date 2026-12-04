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
---

# Bài 05: Công cụ chẩn đoán mạng và kiểm tra kết nối

**Thời gian đọc:** 12 phút | **Chủ đề:** Mạng máy tính & Internet | **Điều kiện hoàn thành:** Đọc tối thiểu 12 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

Trong học tập và làm việc thực tế, sự cố mất kết nối hoặc mạng chập chờn là tình huống thường xuyên xảy ra tại ký túc xá, phòng thực hành hay văn phòng. Bài học này cung cấp bộ công cụ chẩn đoán mạng tích hợp sẵn trên mọi hệ điều hành:

- **Đọc hiểu 4 chỉ số chất lượng đường truyền**: Băng thông (`Bandwidth`), Độ trễ (`Latency`), Độ biến thiên trễ (`Jitter`) và Tỷ lệ mất gói (`Packet Loss`).
- **Làm chủ 4 câu lệnh dòng lệnh tiêu chuẩn**: `ipconfig`, `ping`, `tracert` và `nslookup`.
- **Áp dụng lưu đồ khoanh vùng sự cố từng bước** để tự xác định nguyên nhân mất mạng trước khi liên hệ bộ phận kỹ thuật.
- **Hoàn thành 3 câu hỏi tự kiểm tra** và cuộn đọc đạt tối thiểu **90%** bài học.

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:

1. Phân biệt rõ ý nghĩa thực tế của 4 chỉ số đo chất lượng kết nối mạng: **Bandwidth (Mbps), Latency/Ping (ms), Jitter (ms)** và **Packet Loss (%)**.
2. Đọc được các thông số cốt lõi (`IPv4 Address`, `Subnet Mask`, `Default Gateway`, `DNS Servers`) từ kết quả lệnh `ipconfig` / `ifconfig`.
3. Sử dụng đúng mục đích các công cụ `ping`, `tracert` (`traceroute`) và `nslookup` trên cửa sổ Command Prompt / PowerShell / Terminal.
4. Thực hiện quy trình **khoanh vùng sự cố mất mạng 4 bước** (từ card mạng máy tính → Router nội bộ → Đường truyền ra Internet → Máy chủ DNS).

---

## Bối cảnh ứng dụng thực tế

Khi máy tính tại phòng thực hành đột ngột không mở được cổng học tập LMS hay không gửi được bài thi, phản ứng cảm tính của người dùng phổ thông thường là khởi động lại máy nhiều lần hoặc gọi hỗ trợ kỹ thuật mà không biết lỗi nằm ở đâu. Thực tế, mỗi hệ điều hành đều tích hợp sẵn bộ công cụ dòng lệnh cho phép gửi tín hiệu kiểm tra (`ICMP Echo Request/Reply`), đọc cấu hình IP, kiểm tra phân giải DNS và truy vết từng chặng Router. Chỉ trong chưa đầy 1 phút chạy 4 lệnh cơ bản, sinh viên có thể phân biệt rạch ròi giữa lỗi Wi-Fi nội bộ, lỗi DHCP, đứt đường truyền nhà mạng ISP hay lỗi máy chủ DNS.

---

## 5.1. Bốn chỉ số đánh giá chất lượng đường truyền mạng

Nhiều người thắc mắc vì sao gói mạng tốc độ `300 Mbps` xem video độ phân giải 4K rất mượt nhưng khi họp Google Meet hoặc tương tác thời gian thực lại bị giật khựng. Nguyên nhân là vì chất lượng mạng không chỉ đo bằng một con số tốc độ tải, mà được quyết định bởi 4 chỉ số độc lập sau:

| Chỉ số kỹ thuật | Đơn vị đo | Phép ẩn dụ giao thông | Ngưỡng tốt tham khảo | Ảnh hưởng trực tiếp đến trải nghiệm |
| :--- | :--- | :--- | :--- | :--- |
| **1. Băng thông (`Bandwidth`)** | `Mbps` hoặc `Gbps` | **Số làn đường cao tốc rộng hay hẹp** (lượng xe tối đa đi qua mỗi giây). | `> 50 Mbps` cho cá nhân; `> 150 Mbps` cho gia đình nhiều thiết bị. | Quyết định tốc độ tải tệp dung lượng lớn, xem video `4K`, cập nhật phần mềm nhanh hay chậm. |
| **2. Độ trễ (`Latency` / `Ping`)** | `ms` (mili-giây, `1s = 1.000ms`) | **Thời gian 1 chiếc xe chạy từ điểm xuất phát tới đích rồi quay về** (`Round-Trip Time`). | Trong nước: `5 – 30 ms`; Quốc tế (cáp biển): `40 – 120 ms`; Quá `200 ms` bắt đầu thấy trễ rõ. | Quyết định độ nhạy tức thời khi đàm thoại trực tuyến, điều khiển máy từ xa, giao dịch tài chính hoặc tương tác thời gian thực. |
| **3. Độ biến thiên trễ (`Jitter`)** | `ms` | **Sự thất thường của tốc độ xe**: lúc chạy `10 ms`, lúc vọt lên `180 ms`, lúc lại `20 ms`. | Lý tưởng `< 15 ms` (càng thấp, đường truyền càng đều đặn). | `Jitter` cao làm cuộc gọi Google Meet/Zoom bị méo tiếng, hình đứng khựng rồi tua nhanh. |
| **4. Mất gói tin (`Packet Loss`)** | `%` (Phần trăm gói bị rơi) | **Tỷ lệ xe chở hàng bị thất lạc dọc đường** không tới được đích. | Lý tưởng **`0%`**; từ `1% – 2%` trở lên đã ảnh hưởng rõ rệt. | Gây rớt cuộc gọi, trang web tải thiếu tài nguyên, gián đoạn kết nối phiên làm việc. |

> [!NOTE]
> Khi tuyến cáp quang biển quốc tế (như AAG hoặc APG) gặp sự cố, băng thông đo tới máy chủ **trong nước** (Hà Nội, Đà Nẵng, TP.HCM) vẫn đạt `200–300 Mbps` với `Ping ~10 ms`, nhưng kết nối đi máy chủ **quốc tế** (Mỹ, châu Âu) sẽ tăng vọt `Latency` lên `250–350 ms` kèm `Packet Loss` do lưu lượng phải định tuyến vòng qua các tuyến dự phòng trên đất liền.

---

## 5.2. Bộ bốn công cụ dòng lệnh chẩn đoán mạng tiêu chuẩn

Bạn không cần cài thêm phần mềm bên ngoài: trên Windows mở **PowerShell** hoặc **Command Prompt (`cmd`)** (nhấn `Win + R` → gõ `cmd` → `Enter`); trên macOS / Linux mở **Terminal**. Dưới đây là 4 lệnh cốt lõi:

### 1. Kiểm tra cấu hình mạng của máy tính với `ipconfig` (Windows) / `ifconfig` hoặc `ip a` (macOS/Linux)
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
  - `IPv4 Address`: Địa chỉ **IP nội bộ** mà máy bạn được cấp (`192.168.1.24`).
  - `Default Gateway`: Địa chỉ IP của **Router cửa ngõ** trong mạng LAN (`192.168.1.1`) — mọi gói tin đi ra Internet đều đi qua địa chỉ này đầu tiên.
  - `DNS Servers`: Máy chủ phân giải tên miền mà máy bạn đang sử dụng.

### 2. Kiểm tra thông mạch và đo độ trễ với `ping`
- Cú pháp: `ping <địa_chỉ_IP_hoặc_tên_miền>` (ví dụ: `ping 8.8.8.8` hoặc `ping example.com`).
- Công dụng: Gửi các gói tin kiểm tra `ICMP Echo Request` tới đích và đo thời gian phản hồi tính bằng `ms` (`time=18ms`) cùng tỷ lệ mất gói (`0% loss`). Nếu hiện `Request timed out`, gói tin đã bị chặn tường lửa hoặc gián đoạn kết nối trên đường đi.

### 3. Truy vết từng chặng định tuyến với `tracert` (Windows) / `traceroute` (macOS/Linux)
- Cú pháp: `tracert example.com` (hoặc `tracert -d 8.8.8.8` để chạy nhanh hơn nhờ bỏ qua việc phân giải tên từng chặng).
- Công dụng: Liệt kê toàn bộ danh sách các **Router trung gian (gọi là các `Hop` – bước nhảy)** mà gói tin lần lượt đi qua: từ Router nội bộ (`Hop 1`) → Trạm tập trung khu vực của ISP (`Hop 2, 3`) → Cổng kết nối quốc tế → Đích đến cuối cùng. Nhờ đó bạn xác định được chính xác vị trí chặng bị nghẽn.

### 4. Kiểm tra máy chủ phân giải tên miền với `nslookup`
- Cú pháp: `nslookup wikipedia.org`
- Công dụng: Truy vấn trực tiếp máy chủ DNS xem tên miền đó đang trả về địa chỉ IPv4 và IPv6 nào, giúp xác định ngay lỗi *"truy cập bằng IP được nhưng gõ tên miền báo lỗi `DNS_PROBE_FINISHED_NXDOMAIN`"*.

---

## 5.3. Quy trình 4 bước khoanh vùng sự cố mất mạng có hệ thống

Khi máy tính đột ngột không mở được trang web học tập, hãy thực hiện tuần tự 4 phép kiểm tra từ trong ra ngoài theo lưu đồ sau (chỉ mất chưa tới `60 giây`):

```mermaid
flowchart TD
    START["Sự cố: Trình duyệt không vào được trang web!"] --> B1["Bước 1: Chạy 'ipconfig' kiểm tra IP máy mình"]
    B1 -->|"IP dạng 169.254.x.x hoặc Media disconnected"| E1["Lỗi kết nối LAN/Wi-Fi nội bộ: Chưa kết nối đúng Wi-Fi, lỏng cáp RJ45 hoặc lỗi DHCP trên Router"]
    B1 -->|"Có IP hợp lệ (VD: 192.168.1.x)"| B2["Bước 2: Chạy 'ping 192.168.1.1' (Ping tới Default Gateway)"]
    B2 -->|"Request timed out / 100% loss"| E2["Nghẽn sóng Wi-Fi hoặc treo Router nội bộ: Kiểm tra tín hiệu Wi-Fi hoặc khởi động lại Router"]
    B2 -->|"Reply < 5ms (Thông tới Router)"| B3["Bước 3: Chạy 'ping 8.8.8.8' (Ping thẳng IP ngoài Internet)"]
    B3 -->|"Request timed out"| E3["Đứt đường truyền WAN từ Modem ra ISP: Kiểm tra đèn đỏ LOS trên Modem quang & báo tổng đài nhà mạng"]
    B3 -->|"Reply thành công! (Có Internet)"| B4["Bước 4: Chạy 'nslookup wikipedia.org'"]
    B4 -->|"Timeout / Không phân giải được"| E4["Lỗi máy chủ DNS của nhà mạng: Đổi DNS máy tính sang 8.8.8.8 hoặc 1.1.1.1 để khắc phục"]
    B4 -->|"Phân giải ra IP bình thường"| E5["Mạng của bạn ổn định! Có thể riêng trang web đích đang bảo trì (lỗi 5xx) hoặc bị chặn tường lửa"]
```

> [!TIP]
> **Dấu hiệu đặc trưng của lỗi cấp phát IP (`APIPA`):** Khi chạy `ipconfig`, nếu dòng `IPv4 Address` bắt đầu bằng **`169.254.x.x`**, đó là địa chỉ tự sinh tạm thời của Windows khi máy tính không liên hệ được máy chủ **DHCP trên Router**. Lúc này máy không thể ra Internet — hãy ngắt kết nối mạng rồi kết nối lại hoặc kiểm tra dịch vụ DHCP trên Router.

### Bảng tra cứu nhanh triệu chứng và hướng xử lý

| Triệu chứng gặp phải | Lệnh kiểm tra xác nhận | Nguyên nhân gốc rễ | Hướng xử lý nhanh |
| :--- | :--- | :--- | :--- |
| Đèn `LOS` trên Modem cáp quang nhấp nháy **màu đỏ** | `ping 192.168.1.1` thành công nhưng `ping 8.8.8.8` báo lỗi | Sợi dây nhảy quang bị gập gãy hoặc đứt cáp quang ngoài hộp kỹ thuật. | Không rút đầu quang nhìn trực tiếp tia laser; báo tổng đài ISP cử kỹ thuật hàn lại cáp. |
| Ứng dụng nhắn tin vẫn hoạt động nhưng mở trang web mới báo `DNS_PROBE_...` | `ping 8.8.8.8` thông suốt, nhưng `nslookup` tên miền bị lỗi | Máy chủ DNS mặc định của nhà mạng quá tải hoặc bộ nhớ đệm DNS bị lỗi. | Chạy `ipconfig /flushdns` để xóa bộ nhớ đệm DNS cũ hoặc đổi sang Public DNS `1.1.1.1` / `8.8.8.8`. |
| Xem video ổn định nhưng họp trực tuyến hay bị khựng tiếng định kỳ | `ping 8.8.8.8 -n 20` thấy `time` nhảy thất thường `8ms → 450ms` | Nhiễu sóng Wi-Fi băng tần `2.4 GHz` hoặc có thiết bị trong mạng đang chiếm hết băng thông upload. | Chuyển sang băng tần `5 GHz`, lại gần Access Point hơn hoặc sử dụng cáp mạng `RJ45`. |

> [!IMPORTANT]
> Một số máy chủ lớn chủ động cấu hình tường lửa **tắt phản hồi gói tin ICMP** để phòng chống tấn công làm ngập mạng. Do đó, nếu một trang web cụ thể không trả lời lệnh `ping` (`Request timed out`) nhưng mở trên trình duyệt vẫn truy cập bình thường, đó là chính sách bảo mật của máy chủ chứ không phải sự cố mạng.

---

## Tóm tắt trọng tâm bài học

- Bốn thước đo chất lượng mạng gồm: **Bandwidth (`Mbps`)** đo độ rộng đường truyền, **Latency/Ping (`ms`)** đo độ trễ phản hồi khứ hồi, **Jitter (`ms`)** đo độ ổn định của độ trễ và **Packet Loss (`%`)** đo tỷ lệ mất gói tin.
- **`ipconfig` (`/all`)** hiển thị địa chỉ IP nội bộ, địa chỉ MAC, cổng ra `Default Gateway` và `DNS Server` hiện thời của máy tính.
- **`ping`** kiểm tra thông mạch và độ trễ; **`tracert` (`traceroute`)** liệt kê lộ trình qua từng trạm Router (`Hop`); **`nslookup`** kiểm tra khả năng phân giải tên miền sang IP.
- Khi mất mạng, luôn chẩn đoán tuần tự từ trong ra ngoài: **Kiểm tra IP máy (`ipconfig`) → Ping Router nội bộ (`Default Gateway`) → Ping IP ngoài Internet (`8.8.8.8`) → Kiểm tra phân giải tên miền (`nslookup`)**.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Khi máy tính của bạn không vào được bất kỳ trang web nào bằng trình duyệt, bạn mở Command Prompt gõ `ping 8.8.8.8` thì thấy phản hồi `Reply from 8.8.8.8: bytes=32 time=19ms TTL=117` (0% loss), nhưng gõ `ping wikipedia.org` lại báo `Ping request could not find host`. Sự cố nằm ở đâu?
- A. Đứt dây cáp mạng từ máy tính tới Router nội bộ.
- B. Hỏng hoàn toàn đường truyền cáp quang của nhà mạng.
- C. Gặp sự cố ở khâu phân giải tên miền **DNS** (kết nối Internet tầng IP vẫn thông suốt nhưng máy tính không dịch được tên miền ra địa chỉ IP).
- D. Hỏng màn hình máy tính.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C. Gặp sự cố ở khâu phân giải tên miền DNS (kết nối Internet tầng IP vẫn thông suốt nhưng máy tính không dịch được tên miền ra địa chỉ IP).**

**Giải thích:** Việc `ping 8.8.8.8` thành công với `19ms` chứng minh máy tính của bạn đã đi qua Router và kết nối ra Internet hoàn toàn tốt. Nguyên nhân duy nhất khiến không tìm thấy `wikipedia.org` là dịch vụ **DNS** đang gặp trục trặc (có thể xóa cache DNS hoặc cấu hình DNS `8.8.8.8` / `1.1.1.1` để khắc phục).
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

### Câu 3: Khi đang thuyết trình đồ án trực tuyến qua Google Meet, giọng nói của bạn bị ngắt quãng, lúc nhanh lúc chậm méo tiếng và thỉnh thoảng mất hẳn vài từ dù gói cước mạng có tốc độ tải tới `250 Mbps`. Hai chỉ số nào đang xấu đi gây ra hiện tượng trên?
- A. Địa chỉ MAC quá dài và thiếu cổng USB.
- B. Chỉ số **Jitter** cao (độ trễ biến động thất thường) và xảy ra **Packet Loss** (mất gói tin trên đường truyền Wi-Fi/mạng).
- C. Tên miền của Google Meet quá ngắn.
- D. Dung lượng ổ cứng máy tính còn trống quá nhiều.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B. Chỉ số Jitter cao (độ trễ biến động thất thường) và xảy ra Packet Loss (mất gói tin trên đường truyền Wi-Fi/mạng).**

**Giải thích:** Họp video trực tuyến chỉ tiêu thụ vài `Mbps` băng thông, nhưng rất nhạy cảm với sự ổn định thời gian thực: **Jitter** cao làm các gói âm thanh đến không đều gây méo tiếng, còn **Packet Loss** làm rơi mất hẳn các đoạn âm thanh không thể khôi phục kịp.
</details>

---

**Điều hướng Chương 3:** [⬅️ Bài 04: World Wide Web & HTTP/HTTPS](./ch3-04-world-wide-web-va-giao-thuc-http-https.md) | [Thực hành TH-NET01: Chẩn đoán đường truyền mạng](../practices/TH-NET01.md) | [Bài 06: Dịch vụ đám mây & Cộng tác trực tuyến ➡️](./ch3-06-dich-vu-dam-may-va-cong-tac-truc-tuyen.md)
