---
id: ch2-01
chapterId: ch2
order: 1
title: "Kiến trúc máy tính và nguyên lý Von Neumann"
shortTitle: "Kiến trúc máy tính & Von Neumann"
summary: "Khám phá nguyên lý chương trình lưu trữ (Stored-Program) của kiến trúc Von Neumann, cấu tạo CPU (CU, ALU, Registers), chu trình Fetch–Decode–Execute, tháp phân cấp bộ nhớ và thiết bị vào/ra I/O."
status: published
badge: Bài học
badgeVariant: info
tags: [Kiến trúc máy tính, Von Neumann, CPU, Bộ nhớ, Phần cứng]
videoUrl: ""
videoCaption: "Video • Kiến trúc máy tính và nguyên lý Von Neumann"
videoDuration: "12:00"
practiceId: ""
rememberTitle: Ghi nhớ
rememberText: "Kiến trúc Von Neumann lưu chung lệnh chương trình và dữ liệu trong bộ nhớ chính (RAM), vận hành liên tục theo chu trình Fetch – Decode – Execute với CPU (CU, ALU, Registers) và tháp phân cấp bộ nhớ."
readingTime: "12 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 2 • ÁNH SÁNG YẾU"
depth: "300m"
---

# Bài 01: Kiến trúc máy tính và nguyên lý Von Neumann

🦑 **TẦNG 2 • ÁNH SÁNG YẾU (200–1.000m)** | Chương 2 • Hệ điều hành & Máy tính  
⏱️ **Thời gian đọc:** 12 phút | 🤿 **Độ sâu trạm học:** 300m | 🖥️ **Chủ đề:** Hệ điều hành & Máy tính | ✅ **Điều kiện hoàn thành:** Đọc tối thiểu 12 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

- **Cách học hiệu quả:** Khi đọc tới từng thành phần phần cứng (CPU, RAM, ổ cứng), bạn hãy mở ngay mục **About / System Information** hoặc thẻ **Performance** trong *Task Manager* (`Ctrl + Shift + Esc` trên Windows) hoặc *About This Mac* trên macOS để đối chiếu thông số thực tế của chính chiếc máy tính bạn đang ngồi trước mặt.
- **Điều kiện ghi nhận trên TinHocPortal:** Hệ thống LMS tự động đánh dấu hoàn thành trạm lặn `300m` khi bạn dành tối thiểu **12 phút** đọc hiểu nội dung, cuộn trang đạt mốc **90% bài học**, và trả lời đúng các câu hỏi ở phần **Tự kiểm tra** cuối bài.

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:
1. Trình bày được sơ đồ khối và ý nghĩa cốt lõi của nguyên lý chương trình lưu trữ (*Stored-Program Concept*) trong kiến trúc Von Neumann.
2. Phân biệt rõ chức năng của ba bộ phận bên trong CPU gồm khối tính toán số học và logic (ALU), khối điều khiển (CU) và các thanh ghi (Registers).
3. So sánh được tháp phân cấp bộ nhớ (Thanh ghi, Cache, RAM, ROM, SSD/HDD) theo tốc độ truy xuất, dung lượng, chi phí và tính khả biến dữ liệu.
4. Giải thích được luồng di chuyển dữ liệu qua hệ thống Bus và chu trình thực thi lệnh **Fetch – Decode – Execute** cùng vai trò của thiết bị ngoại vi I/O.

## Liên tưởng đại dương

Ở độ sâu `300m`, ánh nắng mặt trời từ mặt biển đã suy giảm mạnh, chỉ còn lại sắc xanh lam trầm mặc bao quanh vỏ tàu lặn. Khi không còn bị phân tâm bởi cảnh sắc rực rỡ trên mặt nước, sự chú ý của bạn chuyển vào bên trong **khoang chỉ huy trung tâm của tàu ngầm thám hiểm**: nơi bộ não điều hướng liên tục nhận tín hiệu từ radar sonar bên ngoài, tra cứu bản đồ hải đồ đang trải sẵn trên bàn tác chiến, tính toán góc nghiêng bánh lái trong tích tắc rồi phát lệnh điều chỉnh động cơ chân vịt. Mọi chiếc máy tính hiện đại — từ điện thoại thông minh trong túi áo, laptop cá nhân cho đến siêu máy chủ đặt dưới đáy biển — đều vận hành theo đúng bản thiết kế khoang chỉ huy kinh điển ấy: **Kiến trúc Von Neumann**.

---

## 1.1. Sơ đồ khối kiến trúc Von Neumann và nguyên lý chương trình lưu trữ

Năm 1945, nhà toán học John von Neumann cùng các cộng sự đã công bố bản thiết kế đặt nền móng cho hầu hết máy tính điện tử ngày nay. Trước thời điểm đó, các cỗ máy tính sơ khai muốn đổi bài toán phải cắm rút lại hàng trăm sợi dây cáp vật lý. Kiến trúc Von Neumann tạo ra cuộc cách mạng nhờ **Nguyên lý chương trình lưu trữ (*Stored-Program Concept*)**: cả **lệnh chương trình** (*instructions*) lẫn **dữ liệu** (*data*) đều được mã hóa dưới dạng nhị phân và lưu chung trong cùng một không gian bộ nhớ chính có địa chỉ xác định.

Một hệ thống máy tính theo kiến trúc Von Neumann gồm **4 thành phần chính** kết nối với nhau thông qua **Hệ thống đường truyền (System Bus)**:

```mermaid
flowchart LR
    Input["Thiết bị vào (Input: Bàn phím, Chuột, Cảm biến)"] --> IO["Hệ thống Vào/Ra (I/O Controller)"]
    IO --> Output["Thiết bị ra (Output: Màn hình, Loa, Máy in)"]
    
    subgraph CPU["Bộ xử lý trung tâm (CPU)"]
        CU["Khối điều khiển (Control Unit - CU)"]
        ALU["Khối số học và logic (ALU)"]
        REG["Tập thanh ghi (Registers)"]
        CU <--> ALU
        CU <--> REG
        ALU <--> REG
    end

    MEM["Bộ nhớ chính (Main Memory - RAM/ROM)"]

    CPU <-->|"System Bus (Address, Data, Control)"| MEM
    MEM <-->|"System Bus"| IO
    CPU <-->|"System Bus"| IO
```

Hệ thống **System Bus** đóng vai trò như những đường ống dẫn truyền tín hiệu điện giữa các linh kiện trên bo mạch chủ (*Motherboard*), bao gồm 3 nhánh chuyên biệt:
- **Address Bus (Bus địa chỉ):** Đường truyền một chiều từ CPU chỉ định *ô nhớ nào* hoặc *thiết bị nào* cần đọc/ghi.
- **Data Bus (Bus dữ liệu):** Đường truyền hai chiều vận chuyển nội dung lệnh hoặc dữ liệu thực tế giữa CPU, RAM và I/O.
- **Control Bus (Bus điều khiển):** Mang các tín hiệu mệnh lệnh (Đọc, Ghi, Ngắt phần cứng, Xung nhịp đồng hồ).

> [!NOTE]
> **Hiện tượng "Cổ chai Von Neumann" (Von Neumann Bottleneck):** Vì cả lệnh chương trình và dữ liệu đều phải đi chung qua một đường truyền giữa CPU và RAM, trong khi tốc độ tính toán của CPU nhanh gấp hàng chục lần tốc độ truyền của RAM, CPU đôi khi phải "đứng chờ" dữ liệu nạp lên. Đây chính là lý do các kỹ sư máy tính phát minh ra bộ nhớ đệm **Cache** nằm ngay bên trong chip CPU.

---

## 1.2. Giải phẫu Bộ xử lý trung tâm (CPU)

**CPU (*Central Processing Unit*)** được mệnh danh là bộ não của máy tính. Bên trong một con chip kích thước chỉ bằng chiếc tem thư là hàng tỷ bóng bán dẫn (*transistors*) phối hợp nhịp nhàng qua 3 khu vực cốt lõi:

1. **Khối điều khiển — CU (*Control Unit*):** Đóng vai trò "nhạc trưởng" trong khoang lái. CU không trực tiếp cộng trừ con số mà đọc mã lệnh từ bộ nhớ, giải mã xem lệnh đó yêu cầu làm gì, sau đó phát tín hiệu điều khiển đến ALU, thanh ghi và các thiết bị khác theo đúng nhịp đồng hồ hệ thống (*Clock*).
2. **Khối tính toán số học và logic — ALU (*Arithmetic Logic Unit*):** Là "công xưởng tính toán" trực tiếp thực hiện hai nhóm phép toán:
   - *Phép toán số học:* Cộng, trừ, nhân, chia số nguyên. (Trên CPU hiện đại còn có thêm khối **FPU** chuyên xử lý số thực dấu phẩy động).
   - *Phép toán logic và so sánh:* `AND`, `OR`, `NOT`, `XOR`, dịch bit và các phép so sánh bằng (`=`), lớn hơn (`>`), nhỏ hơn (`<`).
3. **Tập thanh ghi — Registers:** Là những ô nhớ siêu tốc có dung lượng cực nhỏ (thường từ 32-bit đến 64-bit mỗi thanh ghi) nằm sát cạnh ALU và CU. Các thanh ghi tiêu biểu gồm:
   - `PC` (*Program Counter* — Bộ đếm chương trình): Lưu địa chỉ của lệnh **tiếp theo** sắp được nạp vào thực thi.
   - `IR` (*Instruction Register* — Thanh ghi lệnh): Giữ mã lệnh **hiện tại** đang được giải mã.
   - `ACC` (*Accumulator*) và các thanh ghi đa năng: Lưu tạm toán hạng đầu vào và kết quả vừa tính xong của ALU.

Khi đọc cấu hình một vi xử lý như `Intel Core i5-13400 (10 nhân, 16 luồng, xung nhịp cơ bản 2.5 GHz, Turbo 4.6 GHz)` hoặc `Apple M3`:
- **Số nhân (*Cores*):** Số đơn vị xử lý độc lập nằm trên cùng một đế chip, cho phép xử lý song song nhiều tác vụ thật sự cùng lúc.
- **Xung nhịp (*Clock Speed — Hz*):** Số chu kỳ xung điện mỗi giây. `1 GHz` tương đương 10⁹ (1 tỷ) chu kỳ nhịp đập mỗi giây.

---

## 1.3. Chu trình thực thi lệnh Fetch – Decode – Execute

Mỗi tác vụ phức tạp như mở trình duyệt web, phát nhạc hay chỉnh sửa ảnh đều được bẻ nhỏ thành hàng triệu lệnh máy cơ bản. Để hoàn tất một lệnh máy, CPU lặp đi lặp lại không ngừng **Chu trình lệnh 3 pha (Fetch – Decode – Execute)**, đôi khi mở rộng thêm bước lưu kết quả (*Store / Write-back*):

```mermaid
flowchart LR
    F["1. FETCH (Nhận lệnh từ RAM theo địa chỉ PC)"] --> D["2. DECODE (CU giải mã lệnh trong thanh ghi IR)"]
    D --> E["3. EXECUTE (ALU tính toán hoặc truy xuất dữ liệu)"]
    E --> S["4. STORE (Ghi kết quả vào Thanh ghi hoặc RAM)"]
    S -->|"Tăng PC sang lệnh kế tiếp"| F
```

- **Bước 1 — Fetch (Nạp lệnh):** CPU đọc địa chỉ lưu trong thanh ghi `PC`, tìm đến đúng ô nhớ đó trên RAM để lấy lệnh máy đưa vào thanh ghi `IR`, đồng thời tự động tăng giá trị `PC` trỏ sang lệnh kế tiếp.
- **Bước 2 — Decode (Giải mã):** Khối `CU` phân tích chuỗi bit trong `IR` để xác định thao tác cần làm (ví dụ: lệnh cộng hai số) và xác định nơi chứa dữ liệu đầu vào.
- **Bước 3 — Execute (Thực thi):** Khối `CU` kích hoạt `ALU` thực hiện phép toán trên các thanh ghi, hoặc ra lệnh đọc/ghi dữ liệu từ RAM và cổng I/O, sau đó lưu kết quả trở lại thanh ghi/bộ nhớ.

---

## 1.4. Tháp phân cấp bộ nhớ và Thiết bị ngoại vi I/O

Vì không có loại vật liệu lưu trữ nào vừa **cực nhanh**, vừa **dung lượng khổng lồ**, lại vừa **rẻ tiền**, máy tính tổ chức hệ thống lưu trữ theo mô hình **Tháp phân cấp bộ nhớ (*Memory Hierarchy*)**. Càng lên đỉnh tháp, tốc độ càng nhanh nhưng giá thành trên mỗi Byte càng đắt và dung lượng càng nhỏ.

| Cấp bộ nhớ | Vị trí | Tính khả biến (Khi mất điện) | Tốc độ truy xuất điển hình | Dung lượng phổ biến | Vai trò thực tế |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Thanh ghi (Registers)** | Trong nhân CPU | Mất dữ liệu (*Volatile*) | `< 1 ns` (Nhanh nhất) | Vài trăm Byte – vài KB | Giữ toán hạng và lệnh đang chạy tức thời |
| **Bộ nhớ đệm (Cache L1/L2/L3)** | Trên chip CPU | Mất dữ liệu (*Volatile*) | `1 – 10 ns` | `32 KB` đến `64 MB` | Lưu sẵn các lệnh và dữ liệu CPU dùng lặp lại nhiều lần |
| **RAM (Bộ nhớ truy cập ngẫu nhiên)** | Khe cắm Mainboard / SoC | Mất dữ liệu (*Volatile*) | `50 – 100 ns` | `8 GB – 64 GB` | "Bàn làm việc" chứa hệ điều hành và ứng dụng đang mở |
| **ROM / Flash UEFI-BIOS** | Chip hàn trên Mainboard | **Giữ nguyên** (*Non-volatile*) | Chậm hơn RAM | Vài MB – vài chục MB | Chứa chương trình khởi động máy (POST, UEFI/BIOS) |
| **Ổ cứng thể rắn (SSD NVMe/SATA)** | Khe M.2 / Cổng SATA | **Giữ nguyên** (*Non-volatile*) | `0.02 – 0.1 ms` | `256 GB – 4 TB` | Lưu trữ lâu dài hệ điều hành, phần mềm và tệp cá nhân bằng chip nhớ Flash |
| **Ổ cứng cơ học (HDD)** | Khay ổ đĩa (SATA/SAS) | **Giữ nguyên** (*Non-volatile*) | `5 – 10 ms` (Chậm nhất) | `1 TB – 20 TB` | Lưu trữ dung lượng lớn chi phí thấp bằng đĩa từ quay cơ học |

> [!WARNING]
> **Nhầm lẫn kinh điển giữa RAM và Ổ cứng (SSD/HDD):** Nhiều người dùng gọi nhầm dung lượng ổ cứng `512 GB` là "bộ nhớ RAM". Hãy nhớ quy tắc bàn làm việc: **Ổ cứng** là *tủ hồ sơ* giữ tài liệu lâu dài kể cả khi rút điện; còn **RAM** là *mặt bàn làm việc*. Mặt bàn (RAM) rộng giúp bạn mở cùng lúc 30 tab trình duyệt không bị giật lag, nhưng nếu tắt nguồn đột ngột mà chưa bấm `Ctrl + S` (ghi từ RAM xuống ổ cứng), mọi dữ liệu đang soạn dở trên mặt bàn sẽ biến mất hoàn toàn!

### Thiết bị ngoại vi Vào / Ra (Input / Output — I/O)
Để con người và môi trường bên ngoài giao tiếp được với thế giới nhị phân trong CPU, máy tính sử dụng hệ thống ngoại vi qua các cổng giao tiếp (`USB-A`, `USB-C / Thunderbolt`, `HDMI`, `DisplayPort`, `Bluetooth`, `PCIe`):
- **Thiết bị vào (*Input Devices*):** Chuyển đổi thao tác vật lý, âm thanh, hình ảnh thành tín hiệu số đưa vào máy tính (Bàn phím, chuột, microphone, webcam, máy quét mã vạch, cảm biến áp suất nước tàu lặn).
- **Thiết bị ra (*Output Devices*):** Chuyển đổi dữ liệu số đã xử lý thành dạng con người cảm nhận được (Màn hình hiển thị, loa, tai nghe, máy in, động cơ phản hồi rung).
- **Thiết bị Vào/Ra hỗn hợp (*I/O Devices*):** Vừa nhận vừa xuất dữ liệu (Màn hình cảm ứng, card mạng Wi-Fi/Ethernet, ổ đĩa USB gắn ngoài).

---

## Tóm tắt nhanh tại trạm lặn

- **Kiến trúc Von Neumann** lưu trữ chung cả lệnh chương trình và dữ liệu trong bộ nhớ chính, kết nối 4 khối (CPU, Bộ nhớ, Thiết bị Vào/Ra, Hệ thống Bus).
- **CPU** gồm 3 phần cốt lõi: **CU** điều phối giải mã lệnh, **ALU** tính toán số học/logic, và **Registers** lưu trữ tạm thời tốc độ cực cao; mọi lệnh đều đi qua chu trình **Fetch – Decode – Execute**.
- **RAM** là bộ nhớ khả biến (*mất dữ liệu khi tắt điện*) phục vụ các tác vụ đang chạy; **ROM** chứa vi chương trình khởi động UEFI/BIOS; **SSD/HDD** lưu trữ dữ liệu bền vững lâu dài.
- **SSD** sử dụng chip nhớ bán dẫn không có bộ phận chuyển động cơ học nên nhanh hơn gấp nhiều lần, chống sốc tốt hơn và êm ái hơn so với đĩa từ quay của **HDD**.

---

## Tự kiểm tra & Minh chứng hoàn thành

**Câu 1:** Theo nguyên lý chương trình lưu trữ (*Stored-Program Concept*) của kiến trúc Von Neumann, phát biểu nào sau đây là **ĐÚNG**?
- A. Lệnh chương trình bắt buộc phải lưu trên ổ cứng HDD, còn dữ liệu chỉ được phép lưu trong thanh ghi CPU.
- B. Cả lệnh chương trình và dữ liệu đều được biểu diễn dưới dạng nhị phân và lưu trữ chung trong bộ nhớ chính có đánh địa chỉ.
- C. Khối ALU đảm nhận việc lưu trữ toàn bộ hệ điều hành ngay cả khi máy tính đã tắt nguồn.
- D. Máy tính muốn chạy phần mềm mới bắt buộc phải thay đổi sơ đồ dây dẫn vật lý trên bo mạch chủ.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B**  
*Giải thích:* Điểm đột phá của kiến trúc Von Neumann là xem lệnh chương trình cũng giống như dữ liệu: cả hai cùng được mã hóa nhị phân và nạp vào bộ nhớ chính (RAM) để CPU lần lượt tìm nạp theo địa chỉ, giúp máy tính dễ dàng chạy hàng nghìn phần mềm khác nhau mà không cần đấu nối lại phần cứng.
</details>

---

**Câu 2:** Trong quá trình bạn đang gõ báo cáo trên phần mềm xử lý văn bản mà **chưa nhấn Lưu (Save)**, nội dung các dòng chữ vừa gõ đang nằm chủ yếu ở thành phần phần cứng nào?
- A. ROM (Read-Only Memory)
- B. Khối điều khiển CU
- C. RAM (Random Access Memory)
- D. Bus địa chỉ (Address Bus)

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C**  
*Giải thích:* Mọi dữ liệu phát sinh của chương trình đang mở được giữ trên bộ nhớ khả biến **RAM** để CPU truy xuất tức thời. Chỉ khi bạn nhấn Lưu (hoặc tính năng AutoSave kích hoạt), dữ liệu mới được ghi bền vững xuống ổ lưu trữ không khả biến (SSD/HDD).
</details>

---

**Câu 3:** Trong chu trình thực thi lệnh của CPU, bộ phận nào chịu trách nhiệm thực hiện phép so sánh kiểm tra xem `nhiet_do_dong_co > 85` là đúng hay sai?
- A. Khối tính toán số học và logic (ALU)
- B. Thanh ghi bộ đếm chương trình (PC)
- C. Thiết bị ngoại vi đầu ra (Output Device)
- D. Ổ cứng thể rắn (SSD)

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: A**  
*Giải thích:* Ngoài các phép cộng, trừ, nhân, chia, khối **ALU (Arithmetic Logic Unit)** còn đảm nhận toàn bộ các phép toán logic (`AND`, `OR`, `NOT`) và phép toán so sánh (`>`, `<`, `=`) trong pha **Execute**.
</details>
