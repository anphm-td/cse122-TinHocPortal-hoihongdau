---
id: ch3-01
chapterId: ch3
order: 1
title: "Tổng quan mạng máy tính và thiết bị kết nối"
shortTitle: "Tổng quan mạng & Thiết bị kết nối"
summary: "Phân loại mạng PAN/LAN/MAN/WAN/Internet, kiến trúc Client–Server vs P2P, vai trò của Modem, Router, Switch, Access Point và các phương tiện truyền dẫn từ Wi-Fi, cáp đồng Ethernet đến cáp quang biển quốc tế."
status: published
badge: Bài học
badgeVariant: info
tags: ["LAN", "WAN", "Internet", "Router", "Switch", "Modem", "Access Point", "Cáp quang biển"]
videoUrl: ""
videoCaption: "Video bài giảng • Tổng quan mạng máy tính và thiết bị kết nối"
videoDuration: "10:00"
practiceId: ""
rememberTitle: Ghi nhớ
rememberText: "Mạng phân cấp từ PAN → LAN → MAN → WAN → Internet; Switch chuyển mạch trong LAN theo MAC, Router định tuyến liên mạng theo IP; tốc độ mạng Mbps chia 8 ra MB/s."
readingTime: "10 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 3 • VỰC TỐI"
depth: "1.500m"
---

# Bài 01: Tổng quan mạng máy tính và thiết bị kết nối

⏱️ **Thời gian đọc:** 10 phút | 🤿 **Độ sâu trạm học:** 1.500m | 📡 **Chủ đề:** Mạng & Internet | ✅ **Điều kiện hoàn thành:** Đọc tối thiểu 10 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

Chào mừng bạn rời khỏi Tầng Ánh Sáng Yếu để chính thức hạ độ sâu xuống **Tầng Vực Tối (1.000–4.000m)** — nơi ánh sáng mặt trời tắt hẳn nhưng lại ẩn chứa huyết mạch thông tin vĩ đại nhất của nhân loại. Để hoàn thành trạm học ở độ sâu `1.500m` này:

- **Đọc hiểu trọn vẹn** các khái niệm về phân loại mạng, mô hình giao tiếp, thiết bị phần cứng mạng và môi trường truyền dẫn.
- **Quan sát thực tế** cụm thiết bị mạng tại nhà, ký túc xá hoặc phòng máy trường học để đối chiếu với sơ đồ trong bài.
- **Hoàn thành 3 câu hỏi tự kiểm tra** ở cuối bài và đảm bảo thanh tiến độ đọc đạt tối thiểu **90%**.

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:

1. Trình bày được bản chất của mạng máy tính và phân biệt rõ các quy mô mạng **LAN, MAN, WAN** cùng mạng toàn cầu **Internet**.
2. So sánh được kiến trúc giao tiếp **Khách – Chủ (Client–Server)** và **Ngang hàng (Peer-to-Peer / P2P)** trong các ứng dụng thực tiễn.
3. Nhận diện đúng vai trò của 4 thiết bị kết nối phổ biến: **Modem, Router, Switch và Access Point (AP)**.
4. Phân tích ưu, nhược điểm của các môi trường truyền dẫn gồm **sóng Wi-Fi, cáp xoắn đôi Ethernet** và **hệ thống cáp quang biển xuyên đại dương**.

---

## Liên tưởng đại dương

Ở độ sâu `1.500m` dưới mặt nước biển, màn đêm vĩnh cửu bao trùm và áp suất nước lên tới hàng trăm atmosphere. Thế nhưng, nếu bật đèn pha của tàu lặn thám hiểm quét dọc thềm đáy biển, bạn sẽ bắt gặp những đường ống bọc thép mảnh chỉ bằng cổ tay nằm im lìm trên lớp trầm tích — đó chính là **mạng lưới cáp quang biển quốc tế**. Trái với lầm tưởng rằng Internet bay lơ lửng trên mây hay truyền qua vệ tinh vũ trụ, có tới **hơn 99% lưu lượng dữ liệu xuyên lục địa** (từ tin nhắn, video trực tuyến đến giao dịch ngân hàng) đang lao đi dưới đáy Vực Tối bằng các xung ánh sáng laser với tốc độ gần bằng vận tốc ánh sáng trong thủy tinh. Mỗi căn phòng học là một khoang tàu nhỏ kết nối vào trạm trung chuyển bờ biển, để rồi hòa mình vào đại lộ ánh sáng dưới lòng đại dương ấy.

---

## 1.1. Khái niệm và phân loại mạng máy tính theo quy mô địa lý

**Mạng máy tính (Computer Network)** là tập hợp từ hai hay nhiều thiết bị tính toán (máy tính cá nhân, điện thoại thông minh, máy chủ, cảm biến IoT, máy in mạng...) được kết nối với nhau thông qua môi trường truyền dẫn và tuân theo một bộ quy tắc giao tiếp chung (gọi là **giao thức – Protocol**) nhằm chia sẻ dữ liệu, tài nguyên phần cứng và dịch vụ.

Dựa trên phạm vi địa lý và quy mô quản trị, mạng máy tính được chia thành các cấp độ từ nhỏ đến lớn:

| Phân loại mạng | Tên tiếng Anh đầy đủ | Phạm vi hoạt động điển hình | Quyền quản trị & Đặc điểm nổi bật | Ví dụ thực tế gần gũi |
| :--- | :--- | :--- | :--- | :--- |
| **LAN** | Local Area Network (Mạng cục bộ) | Trong một phòng, một tòa nhà hoặc khuôn viên nhỏ (`< 1 km`) | Do cá nhân, hộ gia đình hoặc một tổ chức tự lắp đặt, tốc độ nội bộ rất cao (`100 Mbps – 10 Gbps`), độ trễ cực thấp. | Mạng phòng thực hành Tin học, mạng Wi-Fi gia đình, mạng nội bộ văn phòng. |
| **MAN** | Metropolitan Area Network (Mạng đô thị) | Trong phạm vi một thành phố hoặc cụm cơ sở cách nhau vài chục km (`1 – 50 km`) | Kết nối nhiều mạng LAN của cùng một tập đoàn, đại học hoặc chính quyền đô thị qua cáp quang chuyên dụng. | Mạng liên kết các cơ sở của Đại học Quốc gia trong cùng thành phố, mạng camera giao thông đô thị. |
| **WAN** | Wide Area Network (Mạng diện rộng) | Xuyên tỉnh, xuyên quốc gia hoặc xuyên lục địa (`> 50 km` đến toàn cầu) | Thuê hạ tầng đường trục của các nhà cung cấp dịch vụ viễn thông (ISP); kết nối hàng nghìn mạng LAN/MAN lại với nhau. | Mạng nội bộ toàn quốc của hệ thống ngân hàng thương mại, mạng viễn thông quốc gia. |
| **Internet** | Interconnected Networks (Liên mạng toàn cầu) | Toàn bộ hành tinh (và mở rộng tới quỹ đạo vệ tinh tầm thấp) | **Mạng của các mạng (WAN lớn nhất thế giới)** — không thuộc sở hữu riêng của quốc gia nào, vận hành dựa trên bộ giao thức chuẩn TCP/IP. | Hệ sinh thái kết nối hàng tỷ thiết bị giúp bạn truy cập web, gửi email đi khắp thế giới. |

> [!NOTE]
> Ngoài 4 cấp độ trên, trong đời sống hằng ngày bạn còn sử dụng **PAN (Personal Area Network – Mạng cá nhân)** với phạm vi vài mét quanh cơ thể, tiêu biểu như kết nối tai nghe không dây qua **Bluetooth**, chuột không dây hoặc chia sẻ file nhanh qua AirDrop / Nearby Share.

---

## 1.2. Hai mô hình kiến trúc giao tiếp cốt lõi: Client–Server và Peer-to-Peer

Khi các máy tính đã nối dây hoặc bắt sóng với nhau, chúng phân công vai trò trao đổi dữ liệu theo hai mô hình tiêu biểu:

### a) Mô hình Khách – Chủ (`Client–Server`)
- **Máy chủ (`Server`)**: Là hệ thống máy tính cấu hình mạnh, hoạt động liên tục `24/7`, có địa chỉ xác định, chuyên lưu trữ dữ liệu và cung cấp dịch vụ (Web Server, Mail Server, Database Server, Game Server).
- **Máy khách (`Client`)**: Là thiết bị của người dùng cuối (laptop mở trình duyệt Chrome, điện thoại mở ứng dụng ngân hàng) chủ động gửi **yêu cầu (`Request`)** tới máy chủ và chờ nhận **phản hồi (`Response`)**.
- **Ưu điểm**: Dễ quản lý tập trung, bảo mật và phân quyền chặt chẽ, sao lưu dữ liệu thuận tiện.
- **Hạn chế**: Chi phí đầu tư máy chủ lớn; nếu máy chủ trung tâm quá tải hoặc gặp sự cố, toàn bộ máy khách sẽ bị gián đoạn dịch vụ.

### b) Mô hình Ngang hàng (`Peer-to-Peer` / `P2P`)
- Trong mạng P2P, không có máy chủ tối cao cố định. Mỗi máy tính tham gia mạng (gọi là một **Node** hay **Peer**) vừa đóng vai trò **Client** (tải dữ liệu từ máy khác) vừa đóng vai trò **Server** (chia sẻ mảnh dữ liệu mình đang có cho máy khác).
- **Ứng dụng thực tế**: Chia sẻ tệp phân tán **BitTorrent** (tải các bản cài đặt hệ điều hành mã nguồn mở Linux Ubuntu), truyền cuộc gọi video trực tiếp **WebRTC**, mạng lưới sổ cái phân tán **Blockchain**, hoặc chia sẻ máy in nội bộ giữa vài máy tính trong phòng nhỏ.

```mermaid
flowchart LR
    subgraph CS["Mô hình Client-Server (Tập trung)"]
        C1["Laptop sinh viên (Client)"] <-->|"Request / Response"| S["Máy chủ LMS TinHocPortal (Server)"]
        C2["Điện thoại (Client)"] <-->|"Request / Response"| S
        C3["Máy tính phòng Lab (Client)"] <-->|"Request / Response"| S
    end

    subgraph P2P["Mô hình Peer-to-Peer (Ngang hàng)"]
        P1["Máy trạm A (Peer)"] <--> P2["Máy trạm B (Peer)"]
        P2 <--> P3["Máy trạm C (Peer)"]
        P3 <--> P1
    end
```

---

## 1.3. Giải phẫu 4 thiết bị kết nối mạng quen thuộc

Khi lắp mạng Internet tại nhà, nhà mạng thường cấp cho bạn một "cục phát Wi-Fi" nhỏ gọn. Thực chất, hộp thiết bị gia dụng đó là thiết bị **"4 trong 1"** tích hợp cả Modem, Router, Switch và Access Point! Trong môi trường doanh nghiệp hoặc trường đại học, 4 chức năng này được tách thành các thiết bị chuyên biệt để chịu tải hàng nghìn người dùng:

1. **Modem (`Modulator – Demodulator` / Bộ điều giải)**:
   - Đóng vai trò "người phiên dịch tín hiệu vật lý" ở cửa ngõ kết nối với nhà mạng (**ISP** như Viettel, VNPT, FPT).
   - Với mạng cáp quang gia đình hiện nay (FTTH), thiết bị này thường là **ONT / Modem quang**, có nhiệm vụ biến đổi **xung ánh sáng** từ sợi cáp quang ngoài cột điện thành **tín hiệu điện số** mà thiết bị mạng trong nhà hiểu được (và ngược lại).
2. **Router (`Bộ định tuyến`)**:
   - Là "cảnh sát giao thông chỉ đường" kết nối giữa các mạng khác nhau (ví dụ: nối mạng nội bộ **LAN** trong nhà bạn ra mạng **WAN / Internet** bên ngoài).
   - Router đọc địa chỉ IP đích của gói tin để quyết định đường đi tối ưu nhất và cấp phát địa chỉ IP nội bộ cho các thiết bị trong nhà.
3. **Switch (`Bộ chuyển mạch`)**:
   - Là "trạm chia cổng thông minh" nằm bên trong mạng **LAN** có dây, thường có `8`, `16`, `24` hoặc `48` cổng cắm cáp mạng RJ45.
   - Khác với thiết bị `Hub` cổ điển (nhận tin ở 1 cổng rồi phát tràn lan ra mọi cổng gây nghẽn), **Switch** ghi nhớ địa chỉ vật lý (**MAC Address**) của từng máy tính để chuyển gói tin chính xác tới đúng cổng của máy nhận.
4. **Access Point (`AP` – Điểm truy cập không dây)**:
   - Thiết bị thu phát sóng vô tuyến **Wi-Fi**, đóng vai trò cầu nối chuyển đổi từ mạng dây Ethernet nội bộ sang sóng không dây để điện thoại, laptop kết nối mà không cần cắm cáp. Ở giảng đường lớn, bạn thường thấy các đĩa tròn hoặc hộp vuông trắng gắn trên trần hành lang — đó chính là các Access Point chuyên dụng.

```mermaid
flowchart LR
    ISP["Hạ tầng cáp quang ISP (Internet)"] ==>|"Sợi quang"| MODEM["1. Modem quang (Chuyển quang sang điện)"]
    MODEM ==>|"Cáp mạng WAN"| ROUTER["2. Router (Định tuyến LAN - WAN)"]
    ROUTER ==>|"Cáp mạng LAN"| SWITCH["3. Switch 24 cổng (Chuyển mạch nội bộ)"]
    SWITCH -->|"Cáp RJ45"| PC1["Máy bàn Phòng Lab 01"]
    SWITCH -->|"Cáp RJ45"| PC2["Máy in mạng nội bộ"]
    SWITCH -->|"Cáp RJ45"| AP["4. Access Point (Phát sóng Wi-Fi)"]
    AP -.->|"Sóng Wi-Fi"| LAP["Laptop & Điện thoại"]
```

> [!TIP]
> **Mẹo phân biệt nhanh khi mất mạng:** Nếu biểu tượng Wi-Fi trên laptop vẫn đầy vạch nhưng hiện dòng chữ *"Connected, no internet"*, điều đó chứng tỏ kết nối từ máy bạn tới **Access Point / Router** trong nhà vẫn tốt (mạng LAN thông suốt), nhưng đường truyền từ **Modem** ra ngoài nhà mạng ISP đang gặp sự cố (ví dụ đứt dây quang đầu ngõ hoặc chưa đóng cước).

---

## 1.4. Phương tiện truyền dẫn: Từ cáp đồng, sóng Wi-Fi đến cáp quang đáy biển

Để bit `0` và `1` di chuyển giữa các thiết bị, chúng cần một môi trường vật lý mang tín hiệu:

| Môi trường truyền dẫn | Bản chất tín hiệu | Tốc độ & Khoảng cách thực tế | Ưu điểm chính | Nhược điểm cần lưu ý |
| :--- | :--- | :--- | :--- | :--- |
| **Cáp xoắn đôi Ethernet** (`Cat5e`, `Cat6`, `Cat6A` đầu bấm `RJ45`) | Xung điện chạy qua 8 sợi dây đồng xoắn từng cặp chống nhiễu | `100 Mbps` – `10 Gbps`; hiệu quả tối đa trong khoảng cách **`100 mét`** | Giá rẻ, dễ bấm đầu và thi công trong tòa nhà, độ ổn định cao hơn Wi-Fi khi chơi game/họp trực tuyến. | Suy hao tín hiệu nếu kéo dài quá `100m`, có thể bị nhiễu điện từ nếu đi sát đường dây điện cao thế. |
| **Sóng vô tuyến Wi-Fi** (`IEEE 802.11` – băng tần `2.4 GHz`, `5 GHz`, `6 GHz`) | Sóng điện từ lan truyền trong không gian | Vài chục `Mbps` đến hàng `Gbps`; bán kính phủ sóng `15 – 50m` trong nhà | Tiện lợi tuyệt đối cho thiết bị di động, không vướng dây cáp, dễ mở rộng vùng phủ. | Bị cản mạnh bởi tường bê tông cốt thép, kính dày; dễ nhiễu sóng ở khu chung cư đông đúc (`2.4 GHz` đi xuyên tường tốt hơn nhưng chậm hơn `5 GHz`). |
| **Cáp quang** (`Fiber Optic Cable` & Cáp quang biển) | Xung ánh sáng phản xạ toàn phần bên trong lõi sợi thủy tinh siêu tinh khiết | Hàng chục đến hàng trăm **`Tbps`** (Terabit/giây) trên một tuyến cáp biển; truyền đi hàng chục nghìn km | Không bị nhiễu điện từ, không dẫn điện (an toàn trước sét đánh), suy hao cực thấp, băng thông khổng lồ. | Sợi thủy tinh giòn nếu gập góc nhọn, cần máy hàn quang chuyên dụng để nối sửa khi đứt cáp. |

### Kỳ quan kỹ thuật dưới đáy Vực Tối: Tuyến cáp quang biển hoạt động ra sao?
Việt Nam kết nối Internet quốc tế chủ yếu qua các tuyến cáp quang biển huyết mạch như **AAG, APG, IA, AAE-1, ADC, SJC2** cập bờ tại Đà Nẵng, Quy Nhơn, Vũng Tàu. Ở vùng nước nông gần bờ, cáp được bọc nhiều lớp dây thép chống mỏ neo tàu thuyền và hàm răng cá mập; ở vùng đáy sâu `3.000–4.000m`, cáp chỉ nhỏ cỡ ống nước vườn. Cứ mỗi `50–100 km` dưới đáy biển lại có một **bộ lặp khuếch đại quang (Optical Repeater)** được cấp nguồn điện cao áp truyền dọc theo ống đồng bao quanh cáp để "tiếp sức" cho chùm tia sáng vượt Thái Bình Dương chỉ trong tích tắc khoảng `60–150 mili-giây`!

> [!IMPORTANT]
> Hãy phân biệt rõ đơn vị tốc độ mạng **`Mbps` (Megabit trên giây — chữ `b` viết thường)** và đơn vị dung lượng tệp **`MB/s` (Megabyte trên giây — chữ `B` viết hoa)**. Vì `1 Byte = 8 bit`, nên gói cước mạng nhà bạn quảng cáo tốc độ **`160 Mbps`** khi tải tệp thực tế trên trình duyệt sẽ đạt tốc độ tối đa xấp xỉ `160 / 8 = 20 MB/s`.

---

## Tóm tắt nhanh tại trạm lặn

- **Mạng máy tính** kết nối các thiết bị qua môi trường truyền dẫn và giao thức chung; quy mô tăng dần từ **PAN → LAN → MAN → WAN → Internet**.
- **Client–Server** tập trung dịch vụ tại máy chủ chuyên dụng (dễ quản trị, phổ biến trên Web), còn **Peer-to-Peer (P2P)** phân tán vai trò đồng đẳng cho mọi máy trạm.
- Bộ tứ thiết bị hạ tầng mạng gồm: **Modem** (chuyển đổi tín hiệu quang/điện với ISP), **Router** (định tuyến liên mạng LAN–WAN), **Switch** (chuyển mạch nhiều cổng dây trong LAN) và **Access Point** (phát sóng Wi-Fi).
- **Cáp đồng Ethernet** ổn định trong bán kính `100m`, **Wi-Fi** linh hoạt cho di động (`2.4 GHz` xuyên tường xa hơn, `5 GHz` tốc độ cao hơn), còn **cáp quang biển** truyền xung ánh sáng dưới đáy đại dương gánh vác 99% lưu lượng Internet toàn cầu.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Một phòng thực hành máy tính tại trường đại học gồm 40 máy bàn nối dây cáp RJ45 tập trung về một thiết bị chia cổng duy nhất để các máy trao đổi bài tập nội bộ tốc độ cao. Thiết bị chia cổng chuyên dụng đó là gì?
- A. Modem quang
- B. Switch (Bộ chuyển mạch)
- C. Trạm lặp cáp biển (Repeater)
- D. Máy chủ tên miền

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B. Switch (Bộ chuyển mạch)**

**Giải thích:** Trong mạng cục bộ (LAN), **Switch** là thiết bị chuyên dụng cung cấp nhiều cổng RJ45 (24 hoặc 48 cổng) để kết nối các máy tính nội bộ với nhau và chuyển gói tin chính xác theo địa chỉ vật lý MAC của từng máy. Modem dùng để chuyển đổi tín hiệu với nhà mạng ISP, còn Router dùng để định tuyến giữa mạng LAN nội bộ với các mạng bên ngoài.
</details>

### Câu 2: Bạn đăng ký gói cước Internet cáp quang tốc độ `240 Mbps`. Về mặt lý thuyết trong điều kiện lý tưởng không hao hụt, bạn mất khoảng bao lâu để tải xong một bộ tài liệu video học tập nặng `600 MB` (Megabyte)?
- A. Khoảng `2,5 giây`
- B. Khoảng `20 giây`
- C. Khoảng `60 giây`
- D. Khoảng `240 giây`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B. Khoảng `20 giây`**

**Giải thích:** Quy đổi từ Megabit sang Megabyte theo công thức `1 Byte = 8 bit`: tốc độ tải tối đa tính theo Megabyte/giây là `240 Mbps / 8 = 30 MB/s`. Với tệp nặng `600 MB`, thời gian tải lý thuyết là `600 MB / 30 MB/s = 20 giây`. Nhiều người nhầm `Mbps` với `MB/s` nên tính nhầm ra `2,5 giây`!
</details>

### Câu 3: Khi ngồi ở phòng ngủ cách cục phát Wi-Fi hai bức tường gạch dày, bạn thấy mạng Wi-Fi có tên hậu tố `_2.4G` bắt được nhiều vạch sóng hơn mạng `_5G`. Nguyên nhân vật lý nào giải thích hiện tượng này?
- A. Băng tần `2.4 GHz` có bước sóng dài hơn nên khả năng xuyên vật cản và phủ xa tốt hơn băng tần `5 GHz`, đổi lại tốc độ tối đa thấp hơn và dễ nhiễu hơn.
- B. Băng tần `5 GHz` là mạng di động 5G của sim điện thoại nên không dùng được trong nhà.
- C. Băng tần `2.4 GHz` sử dụng sợi cáp quang vô hình còn `5 GHz` dùng cáp đồng.
- D. Mạng `_5G` chỉ hoạt động vào ban đêm khi ít người truy cập.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: A. Băng tần `2.4 GHz` có bước sóng dài hơn nên khả năng xuyên vật cản và phủ xa tốt hơn băng tần `5 GHz`, đổi lại tốc độ tối đa thấp hơn và dễ nhiễu hơn.**

**Giải thích:** Sóng vô tuyến tần số thấp hơn (`2.4 GHz`) ít bị hấp thụ khi đi xuyên tường gạch hơn tần số cao (`5 GHz`). Lưu ý thêm: Wi-Fi băng tần `5 GHz` hoàn toàn khác với công nghệ mạng di động thế hệ thứ 5 (`5G` trên SIM điện thoại).
</details>

---

📍 **Điều hướng hành trình Vực Tối:** [⬅️ Quay lại Tổng quan Chương 3](../chapters/ch3-readme.md) | [Tiếp tục lặn xuống 2.000m: Bài 02 – Mô hình TCP/IP và địa chỉ IP ➡️](./ch3-02-mo-hinh-tcp-ip-va-dia-chi-ip.md)
