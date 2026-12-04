---
id: ch3-02
chapterId: ch3
order: 2
title: "Mô hình TCP/IP và địa chỉ IP"
shortTitle: "Mô hình TCP/IP & Địa chỉ IP"
summary: "Hiểu cơ chế chuyển mạch gói, 4 tầng mô hình TCP/IP, sự khác biệt giữa TCP và UDP, địa chỉ vật lý MAC vs địa chỉ logic IP, chuẩn IPv4/IPv6, dải Private/Public IP cùng bộ đôi DHCP và NAT."
status: published
badge: Bài học
badgeVariant: info
tags: ["TCP/IP", "Packet Switching", "TCP", "UDP", "MAC", "IPv4", "IPv6", "DHCP", "NAT"]
videoUrl: ""
videoCaption: "Video bài giảng • Mô hình TCP/IP và địa chỉ IP"
videoDuration: "12:00"
practiceId: TH-NET01
rememberTitle: Ghi nhớ
rememberText: "TCP/IP gồm 4 tầng (Ứng dụng → Giao vận → Liên mạng → Truy cập mạng); TCP tin cậy, UDP giảm trễ; DHCP cấp Private IP nội bộ và NAT ánh xạ ra 1 Public IP chung."
readingTime: "12 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 3 • VỰC TỐI"
depth: "2.000m"
---

# Bài 02: Mô hình TCP/IP và địa chỉ IP

⏱️ **Thời gian đọc:** 12 phút | 🤿 **Độ sâu trạm học:** 2.000m | 📡 **Chủ đề:** Mạng & Internet | ✅ **Điều kiện hoàn thành:** Đọc tối thiểu 12 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

Tại độ sâu `2.000m` của **Tầng Vực Tối**, chúng ta không còn nhìn vào vỏ bọc dây cáp nữa mà đi sâu vào quy tắc điều phối từng gói xung sáng bên trong lòng cáp biển. Để hoàn thành trạm học này:

- **Nắm vững cơ chế chuyển mạch gói** và vai trò của 4 tầng trong bộ giao thức nền tảng `TCP/IP`.
- **Phân biệt chính xác** các cặp khái niệm hay gặp nhất: `TCP` với `UDP`, địa chỉ `MAC` với địa chỉ `IP`, `IPv4` với `IPv6`, `IP Private` với `IP Public`, cùng bộ đôi `DHCP` và `NAT`.
- **Trả lời trọn vẹn 3 câu hỏi tự kiểm tra** ở cuối bài và cuộn đọc đạt tối thiểu **90%** nội dung.

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:

1. Giải thích được cơ chế chia nhỏ và đóng gói dữ liệu theo nguyên lý **Chuyển mạch gói (Packet Switching)** và luồng hoạt động của **4 tầng mô hình TCP/IP**.
2. Phân biệt được khi nào ứng dụng mạng chọn giao thức **TCP (đảm bảo tin cậy)** và khi nào chọn **UDP (ưu tiên tốc độ thời gian thực)**.
3. So sánh được vai trò định danh của **địa chỉ vật lý MAC** và **địa chỉ logic IP**, cũng như lý do thế giới chuyển dịch từ **IPv4** sang **IPv6**.
4. Hiểu rõ cách mạng gia đình/trường học kết nối ra Internet thông qua cơ chế cấp phát động **DHCP**, **IP Private / IP Public** và kỹ thuật biên dịch địa chỉ **NAT**.

---

## Liên tưởng đại dương

Hãy hình dung bạn cần vận chuyển một bộ khung trạm nghiên cứu khổng lồ từ cảng đất liền xuống trạm ngầm ở độ sâu `2.000m`. Không khoang tàu lặn nào chở vừa cả khối công trình nguyên chiếc! Giải pháp duy nhất là tháo rời trạm thành hàng nghìn kiện hàng tiêu chuẩn có đánh số thứ tự (`Kiện 01/1000`, `Kiện 02/1000`...), dán nhãn tọa độ trạm gửi – trạm nhận lên từng vỏ thùng chống áp lực, phóng chúng đi qua nhiều tuyến ống ngầm khác nhau dưới đáy Vực Tối, rồi lắp ghép hoàn chỉnh lại ở đích đến. Internet vận hành y hệt như vậy: bức ảnh `10 MB` hay bộ phim `4K` của bạn đều được cắt nhỏ thành hàng nghìn **gói tin (Packets)** độc lập, luồn lách qua các nút mạng toàn cầu theo bộ luật hàng hải chung mang tên **TCP/IP**.

---

## 2.1. Chuyển mạch gói (Packet Switching) và 4 tầng mô hình TCP/IP

### a) Tại sao Internet phải cắt nhỏ dữ liệu thành các Gói tin (Packets)?
Thời kỳ điện thoại bàn cổ điển sử dụng *Chuyển mạch kênh (Circuit Switching)*: hai người nói chuyện sẽ chiếm độc quyền một đường dây vật lý từ đầu đến cuối, dù im lặng không nói gì thì người khác cũng không dùng chung đường dây đó được.

Ngược lại, Internet sử dụng **Chuyển mạch gói (`Packet Switching`)**:
- Mọi tệp tin, email hay luồng video trước khi gửi đi đều được cắt thành nhiều mảnh nhỏ gọi là **Gói tin (`Packet`)** (thường kích thước khoảng `1.500 Bytes` mỗi gói).
- Mỗi gói tin gồm 2 phần: **Phần đầu (`Header` — chứa địa chỉ nơi gửi, nơi nhận, số thứ tự gói, mã kiểm tra lỗi)** và **Phần tải dữ liệu (`Payload` — mảnh nội dung thực sự)**.
- Các gói tin của cùng một bức ảnh có thể đi theo nhiều tuyến cáp khác nhau tùy tình trạng tắc nghẽn lúc đó; nếu một tuyến cáp biển bị đứt, Router tự động lái các gói tin còn lại sang tuyến cáp khác và máy nhận sẽ sắp xếp lại đúng thứ tự ban đầu!

### b) Kiến trúc 4 tầng của mô hình TCP/IP
Để hàng tỷ thiết bị của hàng trăm hãng sản xuất khác nhau (Apple, Dell, Samsung, Cisco...) nói chuyện được với nhau, Internet chuẩn hóa quy trình truyền tin thành **4 tầng chồng lên nhau** (quá trình gửi đi từ tầng 4 xuống tầng 1 gọi là **Đóng gói – Encapsulation**, nhận về từ tầng 1 lên tầng 4 gọi là **Mở gói – Decapsulation**):

```mermaid
flowchart TD
    subgraph SEND["Máy gửi (Đóng gói từ trên xuống)"]
        A1["4. Tầng Ứng dụng (Application): HTTP, HTTPS, DNS, SMTP"] --> A2["3. Tầng Giao vận (Transport): Cắt gói & đánh số cổng TCP / UDP"]
        A2 --> A3["2. Tầng Liên mạng (Internet): Gắn địa chỉ nguồn & đích IP"]
        A3 --> A4["1. Tầng Truy cập mạng (Network Access): Đóng khung MAC, phát qua Wi-Fi / Cáp quang"]
    end

    subgraph RECV["Máy nhận (Mở gói từ dưới lên)"]
        B4["1. Tầng Truy cập mạng: Thu xung sáng / sóng điện từ, kiểm tra MAC"] --> B3["2. Tầng Liên mạng: Kiểm tra địa chỉ IP đích"]
        B3 --> B2["3. Tầng Giao vận: Ráp thứ tự gói TCP / kiểm lỗi"]
        B2 --> B1["4. Tầng Ứng dụng: Hiển thị trang web / tin nhắn cho người dùng"]
    end

    A4 ==>|"Truyền qua cáp quang biển & Router"| B4
```

| Tầng trong TCP/IP | Nhiệm vụ cốt lõi | Đơn vị dữ liệu | Các giao thức / thành phần tiêu biểu |
| :--- | :--- | :--- | :--- |
| **4. Tầng Ứng dụng** (`Application Layer`) | Giao tiếp trực tiếp với phần mềm của người dùng (trình duyệt web, app email, truyền file). | `Data` / `Message` | `HTTP`, `HTTPS`, `DNS`, `SMTP` (gửi mail), `FTP`, `SSH` |
| **3. Tầng Giao vận** (`Transport Layer`) | Chia nhỏ dữ liệu, đánh số thứ tự, quản lý cổng dịch vụ (`Port`) và kiểm soát độ tin cậy đầu-cuối. | `Segment` (TCP) / `Datagram` (UDP) | `TCP`, `UDP` |
| **2. Tầng Liên mạng** (`Internet Layer`) | Định địa chỉ logic toàn cầu và tìm đường đi (định tuyến – Routing) xuyên qua các mạng khác nhau. | `Packet` | `IP` (`IPv4`, `IPv6`), `ICMP` (dùng trong lệnh `ping`) |
| **1. Tầng Truy cập mạng** (`Network Access / Link`) | Quy định cách gắn nhãn phần cứng (`MAC`) và biến bit `0/1` thành tín hiệu điện, sóng Wi-Fi hoặc ánh sáng. | `Frame` → `Bits` | `Ethernet (IEEE 802.3)`, `Wi-Fi (IEEE 802.11)`, `Fiber` |

> [!NOTE]
> Trong các giáo trình mạng chuyên sâu, bạn có thể nghe tới **Mô hình tham chiếu OSI 7 tầng**. Trên thực tế vận hành của Internet hiện đại, **mô hình TCP/IP 4 tầng** mới là bộ giao thức thực chiến đang chạy trong mọi hệ điều hành Windows, macOS, Linux, Android và iOS (trong đó Tầng Ứng dụng của TCP/IP gộp 3 tầng trên cùng của OSI).

---

## 2.2. Cuộc đối đầu ở Tầng Giao vận: TCP tin cậy hay UDP tốc độ cao?

Tại Tầng Giao vận, dữ liệu có hai phong cách vận chuyển hoàn toàn trái ngược nhau tùy mục đích sử dụng:

| Tiêu chí so sánh | Giao thức `TCP` (Transmission Control Protocol) | Giao thức `UDP` (User Datagram Protocol) |
| :--- | :--- | :--- |
| **Cơ chế thiết lập** | **Hướng kết nối**: Phải "bắt tay 3 bước" (`SYN` → `SYN-ACK` → `ACK`) xác nhận hai bên sẵn sàng rồi mới gửi dữ liệu. | **Phi kết nối**: Cứ thế bắn liên tiếp các gói tin tới đích mà không cần hỏi trước máy nhận có rảnh hay không. |
| **Độ tin cậy & Thứ tự** | **Đảm bảo 100% toàn vẹn**: Đánh số thứ tự từng gói; nếu rơi mất gói số 5 trên đường đi, máy nhận báo gửi bù lại đúng gói số 5. | **Không gửi lại gói rơi**: Rơi gói nào bỏ qua luôn gói đó để ưu tiên truyền ngay các gói mới nhất tiếp theo. |
| **Tốc độ & Độ trễ** | Chậm hơn đôi chút do tốn chi phí xác nhận và kiểm soát luồng. | **Cực nhanh, độ trễ tối thiểu**, phần đầu gói tin (`Header`) siêu nhẹ. |
| **Ứng dụng thực tế** | Duyệt web (`HTTP/HTTPS`), tải tệp cài đặt, gửi Email, chuyển khoản ngân hàng (sai hoặc thiếu 1 ký tự là hỏng toàn bộ!). | Họp trực tuyến (Zoom/Google Meet), gọi thoại VoIP, livestream, game đối kháng thời gian thực, truy vấn tên miền `DNS`. |

**Ví dụ dễ nhớ:** Tải một tệp bài tập Word cần **TCP** vì mất 1 mảnh dữ liệu sẽ làm hỏng tệp không mở được. Nhưng khi bạn đang gọi video Zalo với gia đình, nếu mạng lag mất `0,1 giây` khung hình, bạn cần nhìn thấy hình ảnh hiện tại ngay lập tức (**UDP**) chứ không muốn màn hình đứng im chờ tải lại câu nói của `5 giây` trước!

---

## 2.3. Hệ thống định danh trên mạng: Địa chỉ MAC, Địa chỉ IP, IPv4 và IPv6

Để gói tin tìm đúng người nhận giữa hàng tỷ thiết bị, mạng máy tính phối hợp hai loại địa chỉ:

### a) Phân biệt Địa chỉ vật lý `MAC` và Địa chỉ logic `IP`
- **Địa chỉ MAC (`Media Access Control`)**: Giống như **số căn cước công dân / số khung xe máy** được nhà sản xuất khắc cứng vào chip card mạng (Wi-Fi card hoặc cổng LAN) ngay từ trong nhà máy. Gồm `48 bit` viết dưới dạng 6 cặp số thập lục phân (Hexa), ví dụ: `A4:C3:F0:85:AC:2D`. Địa chỉ MAC dùng để Switch và Access Point giao hàng **bên trong cùng một mạng cục bộ LAN**.
- **Địa chỉ IP (`Internet Protocol Address`)**: Giống như **địa chỉ số nhà, tên đường, quận, thành phố** nơi bạn đang tạm trú. Khi bạn mang laptop từ nhà lên thư viện trường, địa chỉ **MAC giữ nguyên**, nhưng địa chỉ **IP sẽ thay đổi** theo mạng Wi-Fi mới để các Router trên Internet biết gửi gói tin về đâu!

### b) Từ `IPv4` cạn kiệt đến kỷ nguyên `IPv6` khổng lồ
Trong suốt nhiều thập kỷ, Internet sử dụng chuẩn **IPv4** dài `32 bit`, chia thành 4 cụm số thập phân cách nhau bởi dấu chấm (mỗi cụm từ `0` đến `255`), ví dụ: `192.168.1.15` hoặc `8.8.8.8`. Tuy nhiên, `2^32` (2³²) chỉ tạo ra khoảng **4,3 tỷ địa chỉ** — hoàn toàn không đủ khi mỗi người ngày nay sở hữu cả điện thoại, laptop, đồng hồ thông minh, tivi, camera an ninh!

Vì vậy, thế giới đã triển khai song song chuẩn thế hệ mới **IPv6** dài tới **`128 bit`**, viết dưới dạng 8 cụm số thập lục phân cách nhau bởi dấu hai chấm:

| Đặc điểm | Chuẩn `IPv4` | Chuẩn `IPv6` |
| :--- | :--- | :--- |
| **Độ dài địa chỉ** | `32 bit` (4 cụm số thập phân `0–255`) | `128 bit` (8 cụm số Hexa `0–9, a–f`) |
| **Ví dụ minh họa** | `172.217.24.78` | `2402:800:6105:12a0::1` |
| **Không gian địa chỉ** | Khoảng **4,3 tỷ** địa chỉ (`2^32`) | Khoảng **3,4 × 10³⁸** địa chỉ (`2^128`) — đủ cấp cho mỗi hạt cát trên Trái Đất hàng tỷ địa chỉ! |
| **Tình trạng hiện nay** | Đã cạn kho cấp mới, duy trì nhờ kỹ thuật dùng chung `NAT`. | Đang triển khai rộng rãi trên mạng di động 4G/5G và cáp quang tại Việt Nam (Việt Nam thuộc nhóm dẫn đầu khu vực về tỷ lệ IPv6). |

> [!TIP]
> Khi kiểm tra địa chỉ IPv4, nếu bạn thấy một con số vượt quá `255` — chẳng hạn `192.168.1.320` — bạn có thể khẳng định ngay lập tức đó là **địa chỉ IPv4 không hợp lệ**, bởi mỗi cụm của IPv4 có kích thước đúng `8 bit` (1 Byte), chỉ biểu diễn được giá trị từ `0` đến `255`!

---

## 2.4. Giải mã mạng nội bộ và Internet: IP Private, IP Public, DHCP và NAT

Nếu mở máy tính của bạn và máy tính của người bạn ở tỉnh khác cùng kiểm tra IP, rất có thể cả hai máy đều hiện địa chỉ giống hệt nhau là `192.168.1.10`! Tại sao hai máy khác tỉnh lại trùng IP mà không xung đột? Câu trả lời nằm ở bộ ba cơ chế thông minh sau:

### 1. `IP Private` (IP Nội bộ) và `IP Public` (IP Công cộng)
- **IP Private**: Là dải địa chỉ miễn phí chỉ dùng **bên trong mạng LAN nội bộ** (nhà riêng, quán cà phê, phòng máy công ty), không được phép định tuyến trực tiếp ngoài Internet công cộng. Ba dải IP Private chuẩn quốc tế (RFC 1918) gồm:
  - Lớp A: `10.0.0.0` → `10.255.255.255` (hay gặp ở mạng trường đại học, tập đoàn lớn)
  - Lớp B: `172.16.0.0` → `172.31.255.255`
  - Lớp C: `192.168.0.0` → `192.168.255.255` (phổ biến nhất ở Wi-Fi hộ gia đình, thường Router có địa chỉ `192.168.1.1` hoặc `192.168.0.1`)
- **IP Public**: Là địa chỉ định danh **duy nhất trên toàn cầu** do nhà mạng ISP cấp cho đường truyền Modem/Router nhà bạn để giao tiếp với thế giới bên ngoài (ví dụ: `113.161.72.45`).

### 2. `DHCP` (`Dynamic Host Configuration Protocol` – Cấp phát IP động)
Thay vì bắt bạn phải tự gõ tay địa chỉ IP mỗi khi bước vào quán cà phê bắt Wi-Fi, dịch vụ **DHCP** tích hợp sẵn trong Router sẽ tự động "cho thuê" một địa chỉ **IP Private** còn trống, kèm theo địa chỉ cổng ra (**Default Gateway** — chính là IP của Router) và máy chủ phân giải tên miền (**DNS Server**) chỉ trong chưa đầy 1 giây.

### 3. `NAT` (`Network Address Translation` – Biên dịch địa chỉ mạng)
Giống như tổng đài lễ tân của một khách sạn 500 phòng: cả khách sạn chỉ có **1 địa chỉ đường phố công khai (`IP Public`)**, còn 500 phòng bên trong đánh số `Phòng 101`, `Phòng 102` (`IP Private`). Khi thiết bị `192.168.1.10` trong nhà gửi yêu cầu đọc báo ra ngoài Internet, **Router thực hiện kỹ thuật NAT**: thay địa chỉ người gửi từ `192.168.1.10` thành địa chỉ **IP Public** của nhà bạn và ghi chú vào bảng theo dõi. Khi máy chủ báo điện tử trả kết quả về IP Public đó, Router tra bảng và chuyển chính xác về cho máy `192.168.1.10`!

```mermaid
flowchart LR
    subgraph LAN["Mạng nội bộ gia đình (LAN - Cấp phát bởi DHCP)"]
        D1["Laptop: 192.168.1.10 (IP Private)"]
        D2["Điện thoại: 192.168.1.11 (IP Private)"]
        D3["Smart TV: 192.168.1.12 (IP Private)"]
    end

    R["Router Gia Đình | LAN: 192.168.1.1 | WAN (IP Public): 14.232.160.88 | Chạy cơ chế NAT"]

    WEB["Máy chủ Web Quốc Tế (IP Public: 93.184.215.14)"]

    D1 -->|"Gửi gói tin nội bộ"| R
    D2 -->|"Gửi gói tin nội bộ"| R
    D3 -->|"Gửi gói tin nội bộ"| R
    R <==>|"Đại diện chung bằng 1 IP Public duy nhất"| WEB
```

> [!IMPORTANT]
> Địa chỉ đặc biệt **`127.0.0.1`** (tên gọi quen thuộc là **`localhost`**) được dành riêng làm địa chỉ tự kiểm tra khép kín (**Loopback**) ngay trên chính máy tính của bạn. Mọi gói tin gửi tới `127.0.0.1` sẽ quay vòng ngay trong hệ điều hành mà không hề đi ra card mạng bên ngoài!

---

## Tóm tắt nhanh tại trạm lặn

- Internet truyền dữ liệu bằng **Chuyển mạch gói (Packet Switching)** theo kiến trúc **4 tầng TCP/IP**: *Ứng dụng → Giao vận → Liên mạng → Truy cập mạng*.
- **TCP** ưu tiên độ tin cậy tuyệt đối (kiểm tra thứ tự và gửi bù gói lỗi — dùng cho Web, Email, tải file), trong khi **UDP** ưu tiên tốc độ thời gian thực (dùng cho gọi video, livestream, game online).
- **Địa chỉ MAC** (`48 bit` Hexa) gắn cố định với phần cứng card mạng để định danh trong LAN; **Địa chỉ IP** (`IPv4 32-bit` hoặc `IPv6 128-bit`) định danh logic để định tuyến liên mạng.
- Nhờ **DHCP** (tự động cấp IP nội bộ `192.168.x.x`) và **NAT** (biên dịch nhiều `IP Private` dùng chung một `IP Public`), hàng chục thiết bị trong gia đình hoặc trường học có thể truy cập Internet mượt mà mà không làm cạn kiệt kho IPv4.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Khi bạn tham gia một buổi học trực tuyến qua Google Meet hoặc Zoom, hình ảnh và âm thanh trực tiếp thường được ưu tiên truyền qua giao thức nào ở Tầng Giao vận để tránh bị trễ tiếng?
- A. TCP vì cần dừng toàn bộ cuộc gọi lại chờ gửi bù từng khung hình bị rớt.
- B. UDP vì ưu tiên tốc độ truyền thời gian thực và độ trễ thấp nhất.
- C. DHCP vì giao thức này chuyên nén âm thanh chất lượng cao.
- D. NAT vì giao thức này tự động tăng độ phân giải camera.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B. UDP vì ưu tiên tốc độ truyền thời gian thực và độ trễ thấp nhất.**

**Giải thích:** Trong truyền thông âm thanh/hình ảnh trực tiếp (Real-time audio/video), việc giữ cuộc hội thoại diễn ra tức thời quan trọng hơn vài điểm ảnh bị nhòe thoáng qua. **UDP** không mất thời gian bắt tay xác nhận hay chờ truyền lại gói cũ nên giảm thiểu hiện tượng trễ hình, trễ tiếng.
</details>

### Câu 2: Trong các địa chỉ dưới đây, đâu là một địa chỉ `IPv4 Private` hợp lệ thường được Router Wi-Fi tại nhà cấp tự động cho laptop của bạn?
- A. `192.168.1.25`
- B. `192.168.1.299`
- C. `8.8.8.8`
- D. `A4:5E:60:C8:11:09`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: A. `192.168.1.25`**

**Giải thích:** `192.168.1.25` nằm trong dải IP Private lớp C (`192.168.0.0 – 192.168.255.255`) và cả 4 cụm số đều nằm trong khoảng hợp lệ `0–255`. Phương án B sai vì `299 > 255`; phương án C (`8.8.8.8`) là IP Public của máy chủ Google DNS; phương án D là địa chỉ vật lý MAC.
</details>

### Câu 3: Cơ chế nào trên Router cho phép 30 chiếc điện thoại và máy tính trong cùng một quán cà phê có các địa chỉ nội bộ `192.168.x.x` khác nhau cùng truy cập Internet ra bên ngoài thông qua duy nhất 1 địa chỉ IP Public của nhà mạng?
- A. Cơ chế lặp quang Repeater
- B. Cơ chế biên dịch địa chỉ mạng NAT (Network Address Translation)
- C. Giao thức siêu văn bản HTTP
- D. Địa chỉ tự kiểm tra Loopback `127.0.0.1`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B. Cơ chế biên dịch địa chỉ mạng NAT (Network Address Translation)**

**Giải thích:** **NAT** đứng tại biên giới giữa mạng LAN và WAN trên Router, thực hiện ánh xạ nhiều địa chỉ `IP Private` nội bộ sang địa chỉ `IP Public` của đường truyền Internet khi gói tin đi ra ngoài và phân phối ngược lại chính xác khi gói tin phản hồi quay về.
</details>

---

📍 **Điều hướng hành trình Vực Tối:** [⬅️ Bài 01: Tổng quan mạng & thiết bị kết nối](./ch3-01-tong-quan-mang-may-tinh-va-thiet-bi-ket-noi.md) | [🛠️ Thử sức TH-NET01 (2.200m)](../practices/TH-NET01.md) | [Tiếp tục lặn xuống 2.500m: Bài 03 – DNS & Giải phẫu URL ➡️](./ch3-03-he-thong-phan-giai-ten-mien-dns-va-giai-phau-url.md)
