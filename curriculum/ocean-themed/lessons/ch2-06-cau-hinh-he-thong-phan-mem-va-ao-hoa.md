---
id: ch2-06
chapterId: ch2
order: 6
title: "Cấu hình hệ thống, phần mềm và ảo hóa"
shortTitle: "Cấu hình hệ thống, Phần mềm & Ảo hóa"
summary: "Phân loại phần mềm hệ thống và ứng dụng, mã nguồn mở (OSS) vs thương mại, quy trình cài đặt/gỡ bỏ sạch, vai trò Driver, biến môi trường PATH và so sánh kiến trúc Máy ảo (VM) với Container."
status: published
badge: Bài học
badgeVariant: info
tags: [Phần mềm, Driver, Biến môi trường PATH, Máy ảo VM, Container]
videoUrl: ""
videoCaption: "Video • Cấu hình hệ thống, phần mềm và ảo hóa"
videoDuration: "10:00"
practiceId: TH-OS02
rememberTitle: Ghi nhớ
rememberText: "Luôn gỡ phần mềm qua trình Uninstall chính thức thay vì xóa Shortcut; biến môi trường PATH giúp Shell tìm tệp thực thi ở mọi thư mục; Máy ảo (VM) ảo hóa phần cứng có Guest OS riêng, còn Container dùng chung Nhân Kernel nên siêu nhẹ."
readingTime: "10 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 2 • ÁNH SÁNG YẾU"
depth: "1.000m"
---

# Bài 06: Cấu hình hệ thống, phần mềm và ảo hóa

🦑 **TẦNG 2 • ÁNH SÁNG YẾU (200–1.000m)** | Chương 2 • Hệ điều hành & Máy tính  
⏱️ **Thời gian đọc:** 10 phút | 🤿 **Độ sâu trạm học:** 1.000m | 🖥️ **Chủ đề:** Hệ điều hành & Máy tính | ✅ **Điều kiện hoàn thành:** Đọc tối thiểu 10 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

- **Cách học hiệu quả:** Khi đọc tới mục **6.2** và **6.3**, bạn hãy mở **Settings -> Apps -> Installed apps** trên Windows (hoặc thư mục `Applications` trên macOS) và mở hộp thoại **Environment Variables** (nhấn phím `Win`, gõ `env`) để tận mắt quan sát danh sách đường dẫn trong biến môi trường `PATH` của máy mình (chỉ quan sát, không xóa các dòng hệ thống có sẵn).
- **Điều kiện ghi nhận trên TinHocPortal:** Đọc hiểu nội dung tối thiểu **10 phút**, cuộn trang đạt **90% bài học** và trả lời đúng 3 câu hỏi tự kiểm tra để chính thức chinh phục mốc đáy Tầng Ánh Sáng Yếu (`1.000m`).

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:
1. Phân loại rõ ràng **Phần mềm hệ thống** và **Phần mềm ứng dụng**, đồng thời phân biệt mô hình bản quyền **Phần mềm mã nguồn mở (*Open Source*)** với **Phần mềm thương mại độc quyền (*Proprietary*)**.
2. Thực hiện đúng quy trình cài đặt phần mềm an toàn, gỡ bỏ phần mềm sạch sẽ (*Clean Uninstall*) và giải thích vai trò của **Trình điều khiển thiết bị (*Device Driver*)**.
3. Giải thích cơ chế hoạt động của **Biến môi trường (*Environment Variables*)**, đặc biệt là biến `PATH` giúp hệ điều hành tìm thấy công cụ dòng lệnh ở mọi thư mục.
4. Phân biệt kiến trúc, ưu điểm và ứng dụng thực tiễn của **Máy ảo (*Virtual Machine — VM*)** so với **Container** trong học tập và triển khai phần mềm hiện đại.

## Liên tưởng đại dương

Chạm tới ranh giới `1.000m` — điểm sâu nhất của Tầng Ánh Sáng Yếu trước khi bước sang vùng biển tối đen vĩnh cửu (*Midnight Zone*), tàu thám hiểm của bạn lúc này vận hành như một trạm nghiên cứu đa năng tự chủ. Bên cạnh việc trang bị thêm cánh tay robot thu mẫu (phải nạp đúng bộ vi mạch phiên dịch **Driver** thì bảng điều khiển mới hiểu được khớp nối mới), bên trong khoang tàu còn tích hợp những **buồng áp suất cô lập thu nhỏ**: cho phép các nhà khoa học thử nghiệm nuôi cấy vi sinh vật lạ hoặc chạy thử phần mềm điều khiển mới ngay trong buồng kín mà tuyệt đối không gây nguy hiểm cho hệ thống sống còn của tàu mẹ. Trong thế giới máy tính, kỹ thuật tạo ra "chiếc máy tính bên trong máy tính" kỳ diệu đó chính là công nghệ **Ảo hóa (*Virtualization*) và Container**.

---

## 6.1. Hệ sinh thái Phần mềm: Hệ thống vs Ứng dụng, Mã nguồn mở vs Thương mại

Mọi chương trình chạy trên máy tính được phân chia theo **vai trò kỹ thuật** và theo **mô hình cấp phép bản quyền**:

### 1. Phân loại theo vai trò kỹ thuật
- **Phần mềm hệ thống (*System Software*):** Làm nền tảng vận hành và bảo dưỡng phần cứng, tạo môi trường cho các phần mềm khác hoạt động. Gồm có: *Hệ điều hành* (Windows, macOS, Linux), *Vi chương trình khởi động Firmware* (UEFI/BIOS), *Trình điều khiển phần cứng* (Drivers) và các *Tiện ích hệ thống* (Disk Management, Windows Security).
- **Phần mềm ứng dụng (*Application Software*):** Trực tiếp giải quyết nhu cầu công việc, học tập, giải trí của con người như: Trình duyệt web (Chrome, Edge, Firefox), bộ ứng dụng văn phòng (Microsoft 365, LibreOffice), thiết kế đồ họa (Figma, GIMP, Photoshop), công cụ lập trình (VS Code).

### 2. Phân loại theo mô hình mã nguồn & bản quyền

| Tiêu chí | Phần mềm mã nguồn mở (Open-Source Software — OSS) | Phần mềm độc quyền / Thương mại (Proprietary Software) |
| :--- | :--- | :--- |
| **Quyền tiếp cận mã nguồn** | Công khai mã nguồn; cộng đồng được quyền đọc, kiểm tra bảo mật, sửa đổi và phân phối lại theo giấy phép (`MIT`, `Apache 2.0`, `GPL`...) | Mã nguồn đóng kín thuộc sở hữu riêng của hãng sản xuất; người dùng chỉ nhận bản biên dịch chạy máy |
| **Chi phí sử dụng** | Đa số hoàn toàn miễn phí (có thể thu phí dịch vụ hỗ trợ doanh nghiệp) | Thường thu phí mua đứt (*One-time*), thuê bao định kỳ (*Subscription*), hoặc miễn phí giới hạn tính năng (*Freemium*) |
| **Ví dụ tiêu biểu** | Hệ điều hành **Linux**, trình nén **7-Zip**, bộ văn phòng **LibreOffice**, trình phát **VLC**, ngôn ngữ **Python**, trình duyệt **Firefox** | **Microsoft Windows**, **Microsoft Office 365**, **Adobe Photoshop**, **macOS** |

> [!WARNING]
> **Tuyệt đối nói KHÔNG với phần mềm bẻ khóa ("Crack / Keygen"):** Các công cụ "bẻ khóa" phần mềm thương mại trên mạng là con đường phát tán mã độc đánh cắp mật khẩu trình duyệt (*Info-stealer*) và mã độc tống tiền phổ biến nhất hiện nay. Khi chưa có ngân sách mua bản quyền thương mại, sinh viên hãy sử dụng **gói bản quyền giáo dục qua email trường (`.edu.vn`)** hoặc chọn các **phần mềm mã nguồn mở uy tín tương đương** (như LibreOffice, 7-Zip, GIMP, Inkscape, OBS Studio, VLC).

---

## 6.2. Cài đặt/Gỡ bỏ sạch phần mềm và Trình điều khiển (Driver)

### 1. Quy trình cài đặt và gỡ bỏ phần mềm đúng chuẩn
- **Cài đặt an toàn:** Chỉ tải bộ cài đặt (`.exe`, `.msi` trên Windows; `.dmg`, `.pkg` trên macOS) từ **trang chủ chính thức của nhà phát triển** hoặc kho ứng dụng chính thống (*Microsoft Store*, *Mac App Store*, hoặc trình quản lý gói `winget` / `brew`). Trong quá trình nhấn *Next*, luôn đọc kỹ từng bước để bỏ tích các phần mềm quảng cáo đi kèm (*Bundleware / Adware*).
- **Sai lầm phổ biến khi gỡ phần mềm trên Windows:** Nhiều người muốn gỡ phần mềm chỉ ra màn hình Desktop **xóa biểu tượng Shortcut** (nặng `2 KB`), hoặc vào thẳng ổ `C:\Program Files` nhấn `Delete` thư mục cài đặt! Làm vậy không những để lại hàng loạt khóa cấu hình rác trong *Windows Registry* và dịch vụ chạy ngầm, mà xóa biểu tượng Shortcut thực chất chẳng gỡ đi một Byte phần mềm nào cả.
- **Gỡ bỏ sạch (*Clean Uninstall*):**
  - Trên Windows: Vào **Settings -> Apps -> Installed apps**, tìm đúng phần mềm và chọn **Uninstall** (hoặc dùng trình gỡ chuyên sâu mã nguồn mở như *Bulk Crap Uninstaller* để quét sạch thư mục cấu hình còn sót trong `AppData`).
  - Trên macOS: Kéo ứng dụng từ `Applications` vào `Trash` (hoặc dùng tiện ích gọn nhẹ như *AppCleaner* để dọn kèm các tệp `Library/Preferences` liên quan).

### 2. Trình điều khiển thiết bị — Device Driver
Mỗi hãng sản xuất card đồ họa (NVIDIA, AMD, Intel), máy in (Canon, HP), bảng vẽ điện tử hay cảm biến chuyên dụng đều có thiết kế mạch điện riêng. Hệ điều hành không thể tự biết trước chi tiết điều khiển của hàng triệu linh kiện mới ra đời sau nó.  
**Driver (Trình điều khiển)** chính là **"người thông dịch chuyên biệt"** giúp hệ điều hành giao tiếp chuẩn xác với từng thiết bị phần cứng. Nếu thiếu hoặc lỗi Driver: màn hình không chỉnh được độ phân giải/tần số quét tối đa, loa mất tiếng, máy in không nhận lệnh hoặc laptop không bắt được Wi-Fi. Bạn có thể kiểm tra trạng thái Driver trên Windows qua công cụ **Device Manager** (các thiết bị thiếu/lỗi Driver sẽ hiện biểu tượng tam giác vàng chấm than `⚠️`).

---

## 6.3. Biến môi trường (Environment Variables) và vai trò của biến `PATH`

**Biến môi trường (*Environment Variables*)** là tập hợp các cặp `TÊN_BIẾN = Giá_trị` do hệ điều hành duy trì để cung cấp thông tin cấu hình chung cho mọi tiến trình đang chạy (ví dụ: thư mục người dùng nằm ở đâu, ngôn ngữ hệ thống là gì, thư mục lưu tệp tạm `TEMP` đặt ở đâu).

Trong đó, biến môi trường quan trọng bậc nhất mà mọi sinh viên Công nghệ và Tin học đều sẽ gặp là **`PATH`** (trên PowerShell truy xuất qua `$env:PATH`, trên macOS/Linux truy xuất qua `$PATH`):

- **Bài toán thực tế:** Khi bạn mở cửa sổ dòng lệnh ở bất kỳ thư mục nào và gõ `ping`, `notepad` hay `python`, tại sao hệ điều hành không phải lục tung toàn bộ hàng triệu tệp trên ổ cứng mà vẫn khởi chạy được ngay chương trình đó chỉ trong một phần nghìn giây?
- **Cơ chế của `PATH`:** Biến `PATH` lưu một danh sách các thư mục ngăn cách nhau bởi dấu chấm phẩy `;` (trên Windows) hoặc dấu hai chấm `:` (trên macOS/Linux), chẳng hạn `C:\Windows\System32;C:\Program Files\Git\cmd`. Khi bạn gõ tên một lệnh, Shell chỉ lần lượt tìm tệp thực thi (`.exe`) trong đúng danh sách thư mục của `PATH`!
- Nếu bạn cài một công cụ mới (như Python hay FFmpeg) mà quên tích chọn *"Add to PATH"*, khi gõ `python` trong Terminal máy sẽ báo lỗi quen thuộc: *`'python' is not recognized as the name of a cmdlet, function, script file, or operable program`*. Chỉ cần bổ sung đường dẫn thư mục cài đặt công cụ đó vào biến `PATH` và mở lại Terminal là lệnh chạy mượt mà ở mọi nơi.

---

## 6.4. Khái niệm Ảo hóa: Máy ảo (Virtual Machine) và Container

Làm thế nào để bạn đang dùng một chiếc laptop cài Windows nhưng muốn thực hành quản trị hệ điều hành Ubuntu Linux, hoặc muốn mở thử một tệp lạ nghi ngờ không an toàn mà không làm hỏng máy thật? Công nghệ **Ảo hóa (*Virtualization*)** cho phép chia sẻ phần cứng của **Máy chủ vật lý (*Host Machine*)** để tạo ra các môi trường độc lập, hiện diện dưới hai kiến trúc phổ biến:

```mermaid
flowchart TD
    subgraph ArchVM["Kiến trúc MÁY ẢO (Virtual Machine - VM)"]
        VM1["Máy ảo 1: Guest OS đầy đủ (Ubuntu) + Ứng dụng A"]
        VM2["Máy ảo 2: Guest OS đầy đủ (Windows) + Ứng dụng B"]
        Hyp["Trình quản lý ảo hóa - Hypervisor (VirtualBox, VMware, Hyper-V)"]
        HostOS1["Hệ điều hành máy thật (Host OS) & Phần cứng vật lý"]
        VM1 --> Hyp
        VM2 --> Hyp
        Hyp --> HostOS1
    end

    subgraph ArchCont["Kiến trúc CONTAINER (Docker / Podman)"]
        C1["Container 1: Thư viện riêng + Ứng dụng A"]
        C2["Container 2: Thư viện riêng + Ứng dụng B"]
        Engine["Container Engine (Chia sẻ chung Nhân Kernel)"]
        HostOS2["Hệ điều hành (Linux Kernel) & Phần cứng vật lý"]
        C1 --> Engine
        C2 --> Engine
        Engine --> HostOS2
    end
```

| Tiêu chí | Máy ảo — Virtual Machine (VM) | Container (ví dụ: Docker) |
| :--- | :--- | :--- |
| **Cấp độ ảo hóa** | Ảo hóa **phần cứng** (CPU ảo, RAM ảo, ổ cứng ảo, card mạng ảo) thông qua lớp **Hypervisor** (như *VirtualBox*, *VMware*, *Hyper-V*, *UTM*) | Ảo hóa **tầng hệ điều hành**: các Container cô lập không gian chạy nhưng **dùng chung Nhân (Kernel)** của hệ thống bên dưới |
| **Hệ điều hành bên trong** | Mỗi máy ảo phải cài một bản Hệ điều hành khách (*Guest OS*) hoàn chỉnh riêng biệt | Không cần cài cả hệ điều hành nặng nề, chỉ đóng gói đúng ứng dụng và thư viện cần thiết |
| **Dung lượng & Tốc độ khởi động** | Nặng (vài GB đến hàng chục GB mỗi máy ảo), khởi động mất từ vài chục giây đến vài phút | **Siêu nhẹ** (chỉ vài chục đến vài trăm MB), khởi động gần như **tức thì trong 1–2 giây** |
| **Khi nào nên sử dụng?** | Khi cần chạy một hệ điều hành hoàn toàn khác (chạy Windows trên Mac hoặc Linux trên Windows), học cài đặt OS, kiểm thử phần mềm cách ly hoàn toàn | Đóng gói ứng dụng web/AI để chạy đồng nhất trên mọi máy tính ("chạy được trên máy tôi là chạy được trên máy chủ"), triển khai đám mây hiện đại |

> [!NOTE]
> **Windows Subsystem for Linux (WSL 2):** Trên Windows 10 và Windows 11 hiện nay, Microsoft đã tích hợp sẵn **WSL 2** sử dụng công nghệ ảo hóa siêu nhẹ để nhúng một nhân Linux thật sự ngay bên trong Windows — giúp sinh viên có thể gõ lệnh Linux và chạy Docker Container mượt mà mà không cần cài máy ảo cồng kềnh truyền thống!

---

## Tóm tắt nhanh tại trạm lặn

- **Phần mềm hệ thống** (OS, UEFI/BIOS, Driver) điều hành phần cứng làm nền móng cho **Phần mềm ứng dụng**; luôn ưu tiên phần mềm bản quyền giáo dục hoặc **Mã nguồn mở (OSS)** thay vì phần mềm bẻ khóa tiềm ẩn mã độc.
- Gỡ phần mềm phải thực hiện qua trình **Uninstall** chính thức của hệ điều hành chứ không phải chỉ xóa biểu tượng Shortcut trên màn hình nền; **Driver** là cầu nối phiên dịch giữa hệ điều hành và thiết bị phần cứng.
- Biến môi trường **`PATH`** chứa danh sách các thư mục mà hệ điều hành tự động tra cứu khi người dùng gõ tên lệnh trong CLI.
- **Máy ảo (VM)** mô phỏng cả cỗ máy phần cứng kèm hệ điều hành riêng thông qua *Hypervisor*; trong khi **Container** chia sẻ chung nhân hệ điều hành để đóng gói ứng dụng gọn nhẹ, khởi động tức thì.

---

## Tự kiểm tra & Minh chứng hoàn thành

**Câu 1:** Bạn vừa tải một tệp báo cáo dạng nén `.7z`, nhưng chưa có phần mềm giải nén. Theo nguyên tắc an toàn thông tin và bản quyền phần mềm, lựa chọn nào sau đây là chuẩn mực nhất?
- A. Lên các diễn đàn ẩn danh tải bản bẻ khóa (Crack) của một phần mềm nén trả phí và tắt trình diệt virus để chạy.
- B. Truy cập trang chủ chính thức `7-zip.org` (hoặc kho ứng dụng chính thống) để tải phần mềm mã nguồn mở miễn phí **7-Zip** về cài đặt.
- C. Xóa phần mở rộng `.7z` đi để Windows tự mở bằng Paint.
- D. Xóa thư mục `C:\Windows\System32` để giải phóng bộ nhớ mở tệp.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B**  
*Giải thích:* **7-Zip** là phần mềm mã nguồn mở hoàn toàn miễn phí, nhẹ và an toàn khi tải trực tiếp từ trang chủ chính thức của dự án, giúp tránh tuyệt đối nguy cơ nhiễm mã độc từ các công cụ bẻ khóa trái phép.
</details>

---

**Câu 2:** Sau khi cài đặt công cụ lập trình vào thư mục `C:\Tools\MyApp`, bạn mở PowerShell ở thư mục `D:\BaiTap` và gõ lệnh `myapp` thì nhận được thông báo lỗi không tìm thấy lệnh, dù vào tận `C:\Tools\MyApp` chạy trực tiếp tệp `myapp.exe` vẫn hoạt động bình thường. Bạn cần cấu hình thành phần nào để gọi được lệnh `myapp` từ bất kỳ thư mục nào?
- A. Đổi định dạng ổ cứng từ `NTFS` sang `FAT32`.
- B. Bổ sung đường dẫn `C:\Tools\MyApp` vào biến môi trường **`PATH`** của hệ thống/người dùng.
- C. Tăng độ sáng màn hình máy tính lên 100%.
- D. Cài đặt lại trình điều khiển âm thanh (Audio Driver).

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B**  
*Giải thích:* Hệ điều hành dựa vào danh sách thư mục khai báo trong biến môi trường **`PATH`** để tìm kiếm tệp thực thi mỗi khi người dùng gõ lệnh mà không kèm đường dẫn đầy đủ.
</details>

---

**Câu 3:** Điểm khác biệt kiến trúc quan trọng nhất giúp **Container** (như Docker) nhẹ hơn và khởi động nhanh hơn rất nhiều so với **Máy ảo truyền thống (Virtual Machine)** là gì?
- A. Container không cần dùng đến RAM và CPU của máy tính thật.
- B. Mỗi Container tự cài một hệ điều hành Windows đầy đủ nặng 20 GB bên trong.
- C. Các Container chia sẻ chung phần Nhân (Kernel) của hệ điều hành bên dưới và chỉ đóng gói phần ứng dụng cùng thư viện cần thiết, thay vì phải giả lập phần cứng và khởi động cả một hệ điều hành khách (Guest OS) riêng như Máy ảo.
- D. Container chỉ lưu trữ được tệp hình ảnh `.png`, không chạy được chương trình.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C**  
*Giải thích:* Máy ảo dùng Hypervisor ảo hóa phần cứng và phải nạp toàn bộ một Guest OS độc lập cho mỗi máy ảo; trong khi Container cô lập tiến trình ở tầng hệ điều hành và dùng chung Kernel nên tiết kiệm dung lượng và khởi động chỉ trong tích tắc.
</details>
