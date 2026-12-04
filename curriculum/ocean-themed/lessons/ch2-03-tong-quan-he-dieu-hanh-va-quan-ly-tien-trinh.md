---
id: ch2-03
chapterId: ch2
order: 3
title: "Tổng quan hệ điều hành và quản lý tiến trình"
shortTitle: "Tổng quan HĐH & Quản lý tiến trình"
summary: "Tìm hiểu vai trò Hệ điều hành, phân biệt Nhân (Kernel) và Vỏ (Shell), so sánh Windows/macOS/Linux/Mobile OS, phân biệt Program–Process–Thread và chẩn đoán tài nguyên qua Task Manager."
status: published
badge: Bài học
badgeVariant: info
tags: [Hệ điều hành, Kernel, Shell, Tiến trình, Task Manager]
videoUrl: ""
videoCaption: "Video • Tổng quan hệ điều hành và quản lý tiến trình"
videoDuration: "12:00"
practiceId: TH-OS01
rememberTitle: Ghi nhớ
rememberText: "Hệ điều hành gồm Nhân (Kernel) điều khiển trực tiếp phần cứng và Vỏ (Shell) giao tiếp với người dùng; Tiến trình (Process) là thực thể động có PID riêng trong RAM, chứa một hoặc nhiều Luồng (Thread) chạy song song."
readingTime: "12 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 2 • ÁNH SÁNG YẾU"
depth: "580m"
---

# Bài 03: Tổng quan hệ điều hành và quản lý tiến trình

🦑 **TẦNG 2 • ÁNH SÁNG YẾU (200–1.000m)** | Chương 2 • Hệ điều hành & Máy tính  
⏱️ **Thời gian đọc:** 12 phút | 🤿 **Độ sâu trạm học:** 580m | 🖥️ **Chủ đề:** Hệ điều hành & Máy tính | ✅ **Điều kiện hoàn thành:** Đọc tối thiểu 12 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

- **Cách học hiệu quả:** Ngay khi bắt đầu bài học, hãy nhấn tổ hợp phím `Ctrl + Shift + Esc` trên Windows để mở **Task Manager** (hoặc mở `Cmd + Space` -> gõ **Activity Monitor** trên macOS). Hãy quan sát danh sách các ứng dụng đang chạy biến động theo thời gian thực khi bạn đọc mục **3.3** và **3.4**.
- **Điều kiện ghi nhận trên TinHocPortal:** Đọc và đối chiếu thực tế tối thiểu **12 phút**, cuộn đạt mốc **90% bài học** và hoàn thành 3 câu hỏi tự kiểm tra cuối bài.

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:
1. Giải thích vai trò "cầu nối và điều phối tài nguyên" của Hệ điều hành (*Operating System — OS*), phân biệt rõ phần Nhân (**Kernel**) và phần Vỏ (**Shell**).
2. So sánh đặc điểm kiến trúc, thế mạnh và bối cảnh sử dụng của các hệ điều hành phổ biến: Windows, macOS, Linux, Android và iOS.
3. Phân biệt chính xác 3 khái niệm cốt lõi: **Chương trình (*Program*)**, **Tiến trình (*Process*)** và **Luồng (*Thread*)**, cùng chu trình trạng thái của tiến trình.
4. Đọc hiểu các chỉ số sử dụng tài nguyên `CPU`, `Memory`, `Disk`, `Network` để chẩn đoán tình trạng treo máy và kết thúc tiến trình lỗi một cách an toàn.

## Liên tưởng đại dương

Tại độ sâu `580m`, áp suất nước bên ngoài thành tàu lặn đã tăng lên gần 58 lần so với mặt biển. Trong khoang tàu, hàng chục hệ thống sống còn phải chạy đồng thời: máy tái tạo oxy, hệ thống cân bằng áp suất khoang dằn, radar quét địa hình đá ngầm, đèn pha phát quang và màn hình ghi hình sinh vật biển. Nếu ai cũng tự ý giành lấy nguồn điện từ ắc-quy chính, con tàu sẽ sập nguồn ngay lập tức! Vì thế, tàu ngầm cần một **Hệ thống Điều phối Trung tâm** làm trung gian giữa thủy thủ đoàn và các cỗ máy cơ khí: phân chia công suất điện công bằng, ưu tiên tính năng khẩn cấp trước và cách ly ngay thiết bị chập mạch. Trên máy tính, "sĩ quan điều phối tối cao" đó chính là **Hệ điều hành (Operating System)**.

---

## 3.1. Vai trò của Hệ điều hành: Kiến trúc Nhân (Kernel) và Vỏ (Shell)

Nếu không có hệ điều hành, mỗi lập trình viên viết phần mềm soạn thảo văn bản sẽ phải tự viết hàng vạn dòng lệnh điều khiển từng vòng quay quạt tản nhiệt, từng địa chỉ ô nhớ RAM và từng điểm sáng trên màn hình. **Hệ điều hành (OS)** đóng vai trò là lớp phần mềm hệ thống nền tảng nằm giữa **Phần cứng vật lý** và **Phần mềm ứng dụng / Người dùng**.

Bốn nhiệm vụ trọng tâm của Hệ điều hành bao gồm:
1. **Quản lý tiến trình & CPU:** Lập lịch (*Scheduling*) phân chia thời gian sử dụng nhân CPU cho hàng trăm tác vụ chạy đa nhiệm.
2. **Quản lý bộ nhớ chính (RAM):** Cấp phát không gian nhớ riêng biệt cho từng ứng dụng (không để trình duyệt web đọc trộm vùng nhớ của ứng dụng ngân hàng) và thu hồi khi ứng dụng đóng lại.
3. **Quản lý lưu trữ & tệp tin:** Tổ chức các khối dữ liệu rời rạc trên SSD/HDD thành cây thư mục và tệp tin trực quan.
4. **Quản lý thiết bị ngoại vi & bảo mật:** Giao tiếp với phần cứng thông qua trình điều khiển (*Driver*) và kiểm soát quyền hạn tài khoản người dùng.

```mermaid
flowchart TD
    User["Người dùng & Phần mềm ứng dụng (Trình duyệt, Word, VS Code)"]
    subgraph OS["HỆ ĐIỀU HÀNH (Operating System)"]
        Shell["Lớp Vỏ - SHELL (Giao diện đồ họa GUI & Dòng lệnh CLI)"]
        Kernel["Lớp Nhân - KERNEL (Quản lý CPU, RAM, Hệ thống tệp, Driver)"]
        Shell <-->|"Lời gọi hệ thống (System Calls)"| Kernel
    end
    HW["Phần cứng vật lý (CPU, RAM, SSD/HDD, Màn hình, Card mạng)"]

    User <--> Shell
    Kernel <--> HW
```

Cấu trúc bên trong hệ điều hành được chia thành hai lớp tách biệt rõ rệt:
- **Kernel (Nhân hệ điều hành):** Là trái tim nằm ở tầng sâu nhất, luôn thường trú trong bộ nhớ từ lúc bật máy đến khi tắt máy, có toàn quyền truy cập trực tiếp phần cứng (chế độ đặc quyền *Kernel Mode*).
- **Shell (Vỏ hệ điều hành):** Là lớp giao tiếp bao bọc bên ngoài giúp con người ra lệnh cho Kernel. Shell có hai hình thái:
  - *Graphical Shell (GUI):* Màn hình Desktop, thanh Taskbar, cửa sổ File Explorer trên Windows hoặc Finder trên macOS.
  - *Command-Line Shell (CLI):* PowerShell, Command Prompt (`cmd`), Bash, Zsh.

---

## 3.2. Bản đồ các Hệ điều hành phổ biến hiện nay

Tùy vào thiết bị đích (máy trạm văn phòng, máy chủ đám mây hay thiết bị di động), mỗi hệ điều hành được tối ưu theo triết lý riêng:

| Hệ điều hành | Nền tảng Nhân (Kernel) | Bản chất mã nguồn | Thế mạnh nổi bật | Môi trường ứng dụng chính |
| :--- | :--- | :--- | :--- | :--- |
| **Microsoft Windows** | Windows NT | Thương mại (Đóng) | Tương thích phần cứng và phần mềm rộng nhất thế giới, mạnh về ứng dụng văn phòng doanh nghiệp và trò chơi điện tử | Laptop/PC cá nhân, máy trạm văn phòng, doanh nghiệp |
| **Apple macOS** | XNU (nền tảng Unix/Darwin) | Đóng (nhân lõi có thành phần mở) | Tối ưu đồng bộ phần cứng – phần mềm trên chip Apple Silicon, ổn định, thời lượng pin cao, sẵn môi trường dòng lệnh chuẩn Unix | Thiết kế đồ họa, dựng phim, lập trình phần mềm, người dùng hệ sinh thái Apple |
| **GNU/Linux** (Ubuntu, Debian, RHEL...) | Linux Kernel | **Mã nguồn mở** (Miễn phí, tự do tùy biến) | Cực kỳ ổn định, nhẹ, bảo mật cao, khả năng tự động hóa mạnh mẽ, hoạt động bền bỉ hàng năm không cần khởi động lại | Hơn 90% máy chủ đám mây (Cloud Server), siêu máy tính, thiết bị IoT, an ninh mạng |
| **Android** | Linux Kernel tùy biến | Mã nguồn mở (AOSP) + Dịch vụ Google | Hệ sinh thái thiết bị đa dạng từ phổ thông đến cao cấp, khả năng tùy biến linh hoạt | Điện thoại thông minh, máy tính bảng, TV thông minh, màn hình ô tô |
| **Apple iOS / iPadOS** | XNU (Darwin) | Thương mại (Đóng) | Cơ chế cô lập ứng dụng (*Sandboxing*) chặt chẽ, mượt mà, hỗ trợ cập nhật bảo mật dài hạn | Điện thoại iPhone và máy tính bảng iPad |

> [!NOTE]
> Bạn có biết: Dù hiếm khi xuất hiện trên màn hình máy tính văn phòng thông thường, **Linux** thực chất là hệ điều hành có mặt ở khắp mọi nơi — từ máy chủ vận hành Google, Facebook, hệ thống điều khiển tàu lặn thám hiểm đại dương, cho đến phần nhân bên dưới hàng tỷ chiếc điện thoại Android!

---

## 3.3. Chương trình (Program) vs Tiến trình (Process) vs Luồng (Thread)

Trong đời sống thường ngày ta hay gọi chung là "chương trình", nhưng trong Khoa học máy tính, ba khái niệm này khác nhau về trạng thái "tĩnh" và "động":

- **Chương trình (*Program* — Thực thể tĩnh):** Là tập hợp các tệp mã lệnh nằm im trên ổ cứng (ví dụ tệp `chrome.exe` hay `WINWORD.EXE` lưu trên SSD). Khi chưa chạy, chương trình không tốn RAM hay CPU, giống như **cuốn công thức nấu ăn** đang cất trên kệ sách.
- **Tiến trình (*Process* — Thực thể động):** Khi bạn nhấp đúp chuột mở chương trình, hệ điều hành nạp mã lệnh lên RAM, cấp cho nó một mã định danh **PID (*Process ID*)** duy nhất, một không gian bộ nhớ riêng và quyền xếp hàng dùng CPU. Lúc này nó trở thành một **Tiến trình đang sống**. Nếu bạn mở 2 cửa sổ độc lập của cùng một phần mềm, có thể xuất hiện nhiều tiến trình riêng biệt từ cùng 1 chương trình gốc.
- **Luồng (*Thread* — Đơn vị thực thi nhỏ nhất trong tiến trình):** Bên trong một tiến trình duy nhất có thể chia thành nhiều luồng công việc chạy song song và dùng chung vùng nhớ của tiến trình đó. Ví dụ trong tiến trình Microsoft Word:
  - *Luồng 1:* Nhận phím gõ từ người dùng và vẽ chữ lên màn hình.
  - *Luồng 2:* Quét kiểm tra lỗi chính tả gạch chân đỏ dưới nền.
  - *Luồng 3:* Âm thầm tự động lưu (*AutoSave*) sau mỗi vài phút mà không làm khựng thao tác gõ phím của bạn.

```mermaid
stateDiagram-v2
    [*] --> New: Người dùng khởi chạy ứng dụng
    New --> Ready: Đã nạp lên RAM, xếp hàng chờ CPU
    Ready --> Running: Được Bộ lập lịch cấp nhân CPU
    Running --> Ready: Hết lượt thời gian (Time Slice)
    Running --> Waiting: Chờ đọc ổ cứng / mạng / phím bấm I/O
    Waiting --> Ready: Đã nhận xong dữ liệu I/O
    Running --> Terminated: Hoàn tất hoặc bị đóng (End Task)
    Terminated --> [*]
```

Nhờ cơ chế **Chia sẻ thời gian (*Time-Sharing / Context Switching*)** diễn ra hàng nghìn lần mỗi giây giữa trạng thái `Ready` và `Running`, ngay cả một CPU ít nhân vẫn tạo cho con người cảm giác hàng chục tiến trình đang hoạt động mượt mà cùng một thời điểm.

---

## 3.4. Đọc hiểu Task Manager / Activity Monitor để chẩn đoán hệ thống

Công cụ **Task Manager** (Windows) và **Activity Monitor** (macOS) chính là "bảng đồng hồ áp suất khoang tàu" giúp người dùng phổ thông lẫn kỹ sư nắm bắt sức khỏe máy tính thông qua 4 thông số cốt lõi:

1. **`CPU` (% sử dụng vi xử lý):** Cho biết các nhân CPU đang bận tính toán tới mức nào. Nếu `CPU` vọt lên `95% – 100%` kéo dài và quạt tản nhiệt rú to, hãy bấm vào tiêu đề cột `CPU` để sắp xếp giảm dần nhằm tìm đúng tiến trình đang chiếm dụng (ví dụ đang xuất video 4K, quét virus hoặc một trang web bị treo vòng lặp vô hạn).
2. **`Memory` (% dung lượng RAM đang dùng):** Thể hiện mức lấp đầy "bàn làm việc" RAM. Khi `Memory` vượt ngưỡng `85% – 90%`, hệ điều hành buộc phải mượn tạm một phần ổ cứng làm **Bộ nhớ ảo (*Virtual Memory / Pagefile / Swap*)**. Do ổ cứng chậm hơn RAM rất nhiều, nếu tráo đổi trang nhớ liên tục (**Thrashing**), toàn bộ máy tính sẽ khựng lại rõ rệt khi chuyển đổi cửa sổ.
3. **`Disk` (% thời gian bận đọc/ghi ổ cứng):** Nếu máy dùng ổ HDD cũ hoặc đang chạy cập nhật hệ thống nền khiến cột `Disk` luôn dính ở mức `100%`, việc mở ứng dụng hay lưu file sẽ bị trễ nhiều giây dù CPU đang rất rảnh (`10%`).
4. **`Network` (Băng thông mạng Mbps):** Cho biết tiến trình nào đang tải dữ liệu lớn ngầm dưới nền làm nghẽn đường truyền cuộc họp trực tuyến của bạn.

> [!CAUTION]
> **Quy tắc an toàn khi dùng lệnh `End Task` (Kết thúc tiến trình):** Chỉ sử dụng `End Task` đối với các **ứng dụng người dùng** bị treo cứng báo trạng thái *Not Responding* (như trình duyệt, game, phần mềm văn phòng — và chấp nhận mất dữ liệu chưa kịp lưu của ứng dụng đó). **TUYỆT ĐỐI KHÔNG** bấm `End Task` bừa bãi vào các tiến trình hệ thống cốt lõi của Windows (như `System`, `csrss.exe`, `wininit.exe`, `lsass.exe`), vì hành động này có thể khiến máy tính sập màn hình xanh (*BSOD*) ngay lập tức! Riêng tiến trình giao diện `Windows Explorer` (`explorer.exe`) nếu bị đơ thanh Taskbar thì bạn có thể chọn **Restart** thay vì tắt hẳn.

---

## Tóm tắt nhanh tại trạm lặn

- **Hệ điều hành (OS)** quản lý phần cứng và phân phối tài nguyên công bằng cho các phần mềm; cấu tạo gồm **Kernel** (nhân giao tiếp trực tiếp phần cứng) và **Shell** (vỏ giao tiếp với người dùng qua GUI hoặc CLI).
- **Windows** mạnh về tương thích ứng dụng phổ thông, **macOS** tối ưu đồng bộ phần cứng – phần mềm chuẩn Unix, còn **Linux** thống trị mảng máy chủ, đám mây và hạ tầng mã nguồn mở.
- **Program** là tệp mã lệnh nằm tĩnh trên ổ đĩa; **Process** là chương trình đang sống trong RAM có mã `PID` riêng; **Thread** là luồng công việc con chạy song song bên trong một tiến trình.
- Khi máy tính chậm đơ, hãy kiểm tra **Task Manager / Activity Monitor** để xác định điểm nghẽn thực sự nằm ở **CPU**, đầy **RAM** (phải dùng bộ nhớ ảo Swap) hay nghẽn đọc/ghi **Disk**.

---

## Tự kiểm tra & Minh chứng hoàn thành

**Câu 1:** Thành phần nào của hệ điều hành luôn thường trú trong bộ nhớ, hoạt động ở chế độ đặc quyền cao nhất để trực tiếp điều phối CPU, cấp phát RAM và giao tiếp với thiết bị phần cứng?
- A. Trình duyệt web (Web Browser)
- B. Nhân hệ điều hành (Kernel)
- C. Phần mềm bảng tính (Spreadsheet)
- D. Giao diện biểu tượng màn hình nền (Desktop Icons)

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B**  
*Giải thích:* **Kernel (Nhân hệ điều hành)** là thành phần cốt lõi nằm sát phần cứng nhất, chịu trách nhiệm quản lý CPU, bộ nhớ, thiết bị ngoại vi và xử lý các lời gọi hệ thống (*System Calls*) từ tầng Shell và ứng dụng gửi xuống.
</details>

---

**Câu 2:** Phát biểu nào sau đây phân biệt **ĐÚNG** giữa Chương trình (*Program*) và Tiến trình (*Process*)?
- A. Chương trình là thực thể động đang chiếm dụng RAM, còn Tiến trình là tệp cài đặt `.exe` nằm trên USB.
- B. Chương trình và Tiến trình hoàn toàn giống hệt nhau, mỗi chương trình chỉ tạo ra được tối đa một luồng duy nhất.
- C. Chương trình là tập lệnh lưu trữ tĩnh trên ổ đĩa; khi được hệ điều hành nạp vào RAM và cấp tài nguyên để thực thi thì nó trở thành Tiến trình.
- D. Chỉ có hệ điều hành Linux mới có Tiến trình, còn Windows chỉ có Chương trình.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C**  
*Giải thích:* Chương trình là tệp tin thụ động lưu trên bộ nhớ thứ cấp (SSD/HDD). Khi khởi chạy, hệ điều hành cấp mã `PID`, không gian nhớ trên RAM và xếp lịch CPU — tạo thành thực thể động gọi là Tiến trình (*Process*).
</details>

---

**Câu 3:** Bạn mở Task Manager và thấy thông số `CPU` chỉ ở mức `12%`, nhưng thông số `Memory` đang đạt `96%` do mở hơn 50 tab trình duyệt cùng phần mềm chỉnh sửa ảnh nặng, khiến việc chuyển đổi cửa sổ rất giật lag. Nguyên nhân kỹ thuật chính gây ra hiện tượng giật lag này là gì?
- A. Do CPU đã bị hỏng khối tính toán ALU.
- B. Do RAM gần đầy nên hệ điều hành phải liên tục hoán đổi dữ liệu sang vùng bộ nhớ ảo (Pagefile/Swap) nằm trên ổ cứng vốn có tốc độ chậm hơn RAM rất nhiều.
- C. Do màn hình máy tính có độ phân giải quá thấp.
- D. Do cáp mạng Internet bị lỏng đầu cắm.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B**  
*Giải thích:* Khi dung lượng RAM vật lý cạn kiệt, hệ điều hành kích hoạt cơ chế phân trang (*Paging / Swapping*) đẩy bớt dữ liệu ít dùng từ RAM xuống ổ cứng và nạp lại khi cần. Vì tốc độ truy xuất ổ cứng chậm hơn RAM hàng trăm đến hàng nghìn lần, người dùng sẽ cảm nhận độ trễ lớn mỗi khi chuyển cửa sổ.
</details>
