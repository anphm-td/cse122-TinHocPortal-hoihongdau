---
id: ch2-04
chapterId: ch2
order: 4
title: "Hệ thống tệp tin và quản lý lưu trữ"
shortTitle: "Hệ thống tệp tin & Lưu trữ"
summary: "Nắm vững cấu trúc cây thư mục phân cấp, viết chính xác đường dẫn tuyệt đối và tương đối (. và ..), phòng tránh mã độc giả mạo đuôi tệp kép, so sánh NTFS/exFAT/FAT32/APFS/ext4 và nén Lossless (.zip, .7z)."
status: published
badge: Bài học
badgeVariant: info
tags: [Hệ thống tệp, Đường dẫn, NTFS, exFAT, Nén dữ liệu]
videoUrl: ""
videoCaption: "Video • Hệ thống tệp tin và quản lý lưu trữ"
videoDuration: "10:00"
practiceId: TH-OS02
rememberTitle: Ghi nhớ
rememberText: "Đường dẫn tuyệt đối bắt đầu từ gốc (C:\\ hoặc /), còn đường dẫn tương đối tính từ thư mục hiện hành bằng '.' và '..'; luôn bật File name extensions và chọn exFAT cho USB đa nền tảng cần chép tệp > 4 GB."
readingTime: "10 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 2 • ÁNH SÁNG YẾU"
depth: "720m"
---

# Bài 04: Hệ thống tệp tin và quản lý lưu trữ

🦑 **TẦNG 2 • ÁNH SÁNG YẾU (200–1.000m)** | Chương 2 • Hệ điều hành & Máy tính  
⏱️ **Thời gian đọc:** 10 phút | 🤿 **Độ sâu trạm học:** 720m | 🖥️ **Chủ đề:** Hệ điều hành & Máy tính | ✅ **Điều kiện hoàn thành:** Đọc tối thiểu 10 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

- **Cách học hiệu quả:** Hãy nhấn tổ hợp phím `Win + E` để mở **File Explorer** trên Windows (hoặc mở **Finder** trên macOS). Trong lúc đọc bài, bạn hãy thử bật tùy chọn hiển thị phần mở rộng tệp (*File name extensions*) và bấm chuột phải chọn **Properties / Get Info** vào ổ đĩa chính để kiểm tra trực tiếp định dạng phân vùng đang dùng trên máy của mình.
- **Điều kiện ghi nhận trên TinHocPortal:** Dành tối thiểu **10 phút** đọc hiểu và thực hành quan sát, cuộn trang đạt **90% bài học** và trả lời trọn vẹn 3 câu hỏi tự kiểm tra cuối bài.

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:
1. Mô tả được cấu trúc cây thư mục phân cấp (*Directory Tree*) và viết chính xác **đường dẫn tuyệt đối** cũng như **đường dẫn tương đối** sử dụng ký hiệu `.` và `..`.
2. Giải thích vai trò của **phần mở rộng tệp (*File Extension*)** và nhận diện thủ đoạn giả mạo hai đuôi tệp của phần mềm độc hại khi hệ điều hành ẩn phần mở rộng.
3. Lựa chọn đúng định dạng hệ thống tệp (`NTFS`, `exFAT`, `FAT32`, `APFS`, `ext4`) phù hợp với từng nhu cầu lưu trữ ổ cứng trong, USB trao đổi đa nền tảng và thẻ nhớ.
4. Phân biệt nguyên lý nén dữ liệu không mất mát (*Lossless* như `.zip`, `.7z`) với nén có suy hao (*Lossy* như `.jpg`, `.mp3`) và áp dụng quy trình sao lưu đóng gói an toàn.

## Liên tưởng đại dương

Ở độ sâu `720m`, đoàn thám hiểm đã thu thập được hàng nghìn mẫu sinh vật phát quang, bản ghi âm sóng sonar và nhật ký nhiệt độ nước biển. Nếu tất cả lọ mẫu vật bị ném lộn xộn vào một khoang chứa tối tăm không nhãn mác, không chia kệ ngăn, thì toàn bộ chuyến lặn biển trở nên vô nghĩa vì không ai tìm lại được mẫu cần nghiên cứu! Một tàu khảo sát chuyên nghiệp luôn bố trí **kho lưu trữ theo sơ đồ khoang – kệ – ngăn kéo – mã nhãn chuẩn quốc tế**, kèm theo quy trình hút chân không đóng thùng gọn gàng. Trên máy tính, nghệ thuật sắp xếp hàng triệu tệp dữ liệu trên ổ cứng sao cho truy xuất tức thời, an toàn và tương thích mọi thiết bị chính là **Hệ thống tệp tin (*File System*) và Quản lý lưu trữ**.

---

## 4.1. Cấu trúc cây thư mục và Đường dẫn (Tuyệt đối vs Tương đối)

Hệ điều hành tổ chức dữ liệu theo mô hình **Cây phân cấp ngược (*Hierarchical Directory Tree*)**: bắt đầu từ **Thư mục gốc (*Root*)** ở trên cùng, tỏa nhánh xuống các thư mục con (*Folders / Directories*) và tận cùng là các **Tệp tin (*Files*)**.

Sự khác biệt nhỏ nhưng rất quan trọng về ký hiệu gốc và dấu phân cách giữa hai họ hệ điều hành:
- **Trên Windows:** Mỗi phân vùng ổ đĩa có một gốc riêng gắn với chữ cái như `C:\`, `D:\` và dùng dấu gạch chéo ngược `\` (*Backslash*) để ngăn cách thư mục (tuy nhiên PowerShell và nhiều công cụ hiện đại trên Windows vẫn chấp nhận cả dấu `/`).
- **Trên macOS và Linux (chuẩn POSIX/Unix):** Toàn bộ hệ thống chỉ có **một gốc duy nhất** là dấu gạch chéo xuôi `/` (*Forward slash*), mọi ổ đĩa gắn thêm đều được gắn (*mount*) thành nhánh con bên dưới `/Volumes/...` hoặc `/mnt/...`.

```mermaid
flowchart TD
    Root["Ổ đĩa gốc C: (Root Directory)"] --> Users["Users"]
    Users --> Lan["Lan"]
    Lan --> Docs["Documents"]
    Lan --> Pics["Pictures"]
    Docs --> CSE["CSE122"]
    CSE --> F1["bao-cao-tram-720m.docx"]
    CSE --> F2["nhat-ky-sonar.csv"]
    Pics --> F3["sua-phat-quang.png"]
```

Để chỉ đường cho máy tính tìm tới một tệp tin trong sơ đồ trên, ta có hai cách viết **Đường dẫn (*Path*)**:

### 1. Đường dẫn tuyệt đối (Absolute Path)
Luôn bắt đầu từ **thư mục gốc** đi đầy đủ qua từng nhánh cho đến đích, không phụ thuộc vào việc bạn đang đứng ở thư mục nào:
- Windows: `C:\Users\Lan\Documents\CSE122\bao-cao-tram-720m.docx`
- macOS / Linux: `/Users/lan/Documents/CSE122/bao-cao-tram-720m.docx`

### 2. Đường dẫn tương đối (Relative Path)
Tính từ **thư mục hiện tại đang đứng (*Working Directory*)**, sử dụng hai ký hiệu điều hướng chuẩn:
- Dấu một chấm `.` : Đại diện cho **chính thư mục hiện tại**.
- Dấu hai chấm `..` : Đại diện cho **thư mục cha** (lùi lên 1 cấp).

*Ví dụ thực tế trên cây thư mục ở hình trên:* Giả sử bạn đang đứng tại thư mục `C:\Users\Lan\Documents\CSE122`:
- Để trỏ tới tệp nằm ngay trong thư mục này: `./bao-cao-tram-720m.docx` (hoặc viết gọn `bao-cao-tram-720m.docx`).
- Để trỏ sang bức ảnh `sua-phat-quang.png` nằm ở nhánh `Pictures`: Bạn cần lùi 2 cấp từ `CSE122` -> `Documents` (`..`) -> `Lan` (`../..`), rồi rẽ sang `Pictures`:  
  `../../Pictures/sua-phat-quang.png`

> [!TIP]
> **Vì sao dân chuyên nghiệp luôn ưu tiên Đường dẫn tương đối trong dự án?** Khi làm web, viết chương trình hoặc liên kết tài liệu trong một thư mục bài tập rồi nén gửi cho giảng viên, nếu bạn dùng đường dẫn tuyệt đối `C:\Users\Lan\...`, sang máy giảng viên (không có thư mục `Lan`) liên kết sẽ bị gãy ngay! Dùng đường dẫn tương đối `../Pictures/sua-phat-quang.png` giúp cả gói thư mục chạy đúng trên bất kỳ máy tính nào.

---

## 4.2. Phần mở rộng tệp (File Extensions) và Cạm bẫy bảo mật ẩn đuôi tệp

Tên đầy đủ của một tệp tin thường gồm hai phần ngăn cách bởi dấu chấm cuối cùng: `<Tên_tệp>.<Phần_mở_rộng>`, ví dụ `nhat-ky-sonar.csv`.

**Phần mở rộng tệp (*File Extension*)** giúp hệ điều hành biết nên dùng phần mềm mặc định nào để mở tệp đó:
- **Văn bản & Tài liệu:** `.txt`, `.md` (văn bản thuần), `.docx`, `.xlsx`, `.pptx`, `.pdf`.
- **Dữ liệu có cấu trúc:** `.csv`, `.json`, `.xml`, `.sql`.
- **Hình ảnh, Âm thanh, Video:** `.png`, `.jpg`, `.svg`, `.webp`, `.mp3`, `.wav`, `.mp4`.
- **Tệp thực thi & Kịch bản hệ thống:** `.exe`, `.msi`, `.bat`, `.cmd`, `.ps1` (Windows); `.app`, `.dmg`, `.sh` (macOS/Linux).

> [!CAUTION]
> **Cảnh báo mã độc giả mạo đuôi tệp kép (Double Extension Attack):** Theo mặc định, Windows thường **ẩn phần mở rộng của các loại tệp quen thuộc** cho gọn mắt. Kẻ tấn công lợi dụng điểm này để gửi tệp đính kèm đặt tên là `Bang-diem-thi-cuoi-ky.pdf.exe` kèm biểu tượng giả giống hệt file PDF! Nếu máy bạn đang ẩn đuôi `.exe`, bạn chỉ nhìn thấy dòng chữ `Bang-diem-thi-cuoi-ky.pdf` và vô tình nhấp đúp kích hoạt mã độc tống tiền (*Ransomware*).  
> **Thao tác bảo vệ bắt buộc:** Mở **File Explorer** -> chọn menu **View** -> **Show** -> tích chọn **File name extensions** để luôn nhìn rõ đuôi tệp thật sự!

*Lưu ý thêm:* Việc bạn tự ý đổi tên đuôi tệp từ `anh-chup.png` thành `anh-chup.pdf` **không làm thay đổi cấu trúc dữ liệu bên trong tệp** — phần mềm đọc PDF sẽ báo lỗi tệp hỏng (*Corrupted*). Muốn đổi định dạng thật sự, bạn phải dùng chức năng **Export / Save As / Convert**.

---

## 4.3. So sánh các Định dạng Hệ thống tệp (File Systems)

Trước khi ổ cứng, USB hay thẻ nhớ có thể lưu tệp tin, nó phải được **Định dạng (*Format*)** theo một chuẩn hệ thống tệp nhất định để quy định cách đánh mục lục, giới hạn kích thước tệp và phân quyền bảo mật:

| Hệ thống tệp | Hệ điều hành tối ưu | Kích thước 1 tệp tối đa | Đọc/Ghi chéo Windows & macOS | Đặc điểm & Trường hợp sử dụng khuyên dùng |
| :--- | :--- | :--- | :--- | :--- |
| **NTFS** (*New Technology File System*) | Windows | Rất lớn (`16 TB` – `8 PB`) | Windows đọc/ghi đầy đủ; macOS mặc định **chỉ đọc** (*Read-only*) | **Chuẩn bắt buộc cho ổ đĩa cài Windows (`C:`)** và ổ cứng gắn trong trên PC; hỗ trợ phân quyền bảo mật, mã hóa BitLocker và tự phục hồi lỗi (*Journaling*). |
| **exFAT** (*Extended FAT*) | Đa nền tảng | Rất lớn (`> 16 EB`) | **Cả Windows và macOS đều đọc/ghi mượt mà** | **Lựa chọn số 1 cho USB và ổ cứng di động dùng chung** giữa Windows và Mac, thẻ nhớ máy ảnh/camera hành trình dung lượng lớn. |
| **FAT32** | Đa nền tảng (Cũ) | **Giới hạn tối đa `4 GB` / 1 tệp** | Đọc/ghi trên hầu hết mọi thiết bị cũ & mới | Chỉ dùng cho USB boot cài hệ điều hành (UEFI), máy in, loa, đầu phát đời cũ. Không thể chép 1 bộ phim hay file ISO nặng `5 GB` vào USB FAT32! |
| **APFS** (*Apple File System*) | macOS, iOS | Rất lớn (`8 EB`) | Chỉ dùng trong hệ sinh thái Apple (Windows không đọc trực tiếp được) | Chuẩn mặc định tối ưu tốc độ siêu nhanh, nhân bản tức thời (*Clone*) và chụp nhanh (*Snapshot*) cho ổ SSD trên Mac và iPhone. |
| **ext4** | Linux | `16 TB` | Đặc thù cho Linux | Hệ thống tệp ổn định, tin cậy tiêu chuẩn trên hầu hết máy chủ Linux. |

---

## 4.4. Nén và giải nén dữ liệu (`.zip`, `.7z`)

Khi cần gửi một thư mục gồm 50 tệp báo cáo qua email hoặc tải lên cổng nộp bài LMS, thay vì đính kèm rời rạc 50 lần và làm mất cấu trúc thư mục con, ta sử dụng kỹ thuật **Đóng gói và Nén dữ liệu (*Archiving & Compression*)**:

- **Nén không mất dữ liệu (*Lossless Compression*):** Khi giải nén ra, từng bit dữ liệu được khôi phục **nguyên vẹn 100%** so với bản gốc (nếu sai lệch dù chỉ 1 bit, chương trình `.exe` sẽ hỏng hoặc bảng tính tài chính sẽ sai số!). Đại diện tiêu biểu là **`.zip`**, **`.7z`**, `.rar`, `.tar.gz`:
  - **`.zip`:** Định dạng phổ thông nhất, mọi hệ điều hành (Windows, macOS, Linux) đều mở và tạo trực tiếp mà không cần cài thêm phần mềm; tốc độ nén nhanh.
  - **`.7z` (7-Zip — mã nguồn mở):** Sử dụng thuật toán `LZMA2` cho tỷ lệ nén cao hơn `.zip` đáng kể và hỗ trợ mã hóa mật khẩu chuẩn mạnh **AES-256** (kèm mã hóa cả danh sách tên tệp).
- **Nén có suy hao (*Lossy Compression*):** Đánh đổi việc loại bỏ vĩnh viễn những chi tiết thị giác/thính giác mà mắt và tai người khó nhận ra để giảm mạnh dung lượng (dùng cho đa phương tiện như ảnh `.jpg`, nhạc `.mp3`, video `.mp4`). Lưu ý: Vì các file `.mp4` hay `.jpg` bản thân chúng đã được nén rất chặt rồi, nên khi bạn bỏ chúng vào file `.zip`, dung lượng hầu như không giảm thêm bao nhiêu, nhưng vẫn rất hữu ích để **gom gọn thành 1 gói duy nhất**.

---

## Tóm tắt nhanh tại trạm lặn

- **Đường dẫn tuyệt đối** đi từ gốc (`C:\` hoặc `/`), còn **đường dẫn tương đối** tính từ vị trí hiện tại thông qua `.` (thư mục hiện tại) và `..` (thư mục cha cấp trên).
- Luôn bật hiển thị **File name extensions** trên hệ điều hành để phân biệt đúng định dạng tệp và tránh bẫy mã độc giả mạo đuôi kép (`.pdf.exe`).
- Chọn **`NTFS`** cho ổ đĩa hệ thống Windows, **`APFS`** cho ổ SSD máy Mac, và **`exFAT`** cho USB/ổ cứng di động cần chép tệp nặng hơn `4 GB` qua lại giữa cả Windows và macOS.
- Định dạng **`.zip`** và **`.7z`** là chuẩn nén **không mất dữ liệu (*Lossless*)**, giúp bảo toàn cấu trúc cây thư mục, giảm dung lượng văn bản và đóng gói gọn gàng khi sao lưu hoặc nộp bài.

---

## Tự kiểm tra & Minh chứng hoàn thành

**Câu 1:** Bạn đang đứng tại thư mục làm việc hiện hành là `D:\DuAnDaiDuong\BaoCao\Thang12`. Muốn tham chiếu bằng **đường dẫn tương đối** tới tệp dữ liệu nằm ở `D:\DuAnDaiDuong\DuLieuTho\nhiet-do.csv`, cách viết nào sau đây là chính xác?
- A. `./DuLieuTho/nhiet-do.csv`
- B. `../DuLieuTho/nhiet-do.csv`
- C. `../../DuLieuTho/nhiet-do.csv`
- D. `D:\DuLieuTho\nhiet-do.csv`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C**  
*Giải thích:* Từ `Thang12`, dùng `..` lần thứ nhất sẽ lùi ra `BaoCao`; dùng `..` lần thứ hai (`../..`) sẽ lùi ra `DuAnDaiDuong`. Từ đó đi vào nhánh `DuLieuTho/nhiet-do.csv`, ghép lại thành `../../DuLieuTho/nhiet-do.csv`.
</details>

---

**Câu 2:** Bạn có một chiếc USB dung lượng `64 GB` còn trống `50 GB`, nhưng khi chép một tệp video quay tàu lặn nặng `6,5 GB` vào USB thì máy tính báo lỗi *"The file is too large for the destination file system"* (Tệp quá lớn so với hệ thống tệp đích). Nguyên nhân và cách khắc phục tối ưu nhất là gì?
- A. USB đã bị hỏng chip nhớ vật lý, bắt buộc phải mua USB mới.
- B. USB đang được định dạng ở chuẩn `FAT32` (giới hạn tối đa `4 GB` cho mỗi tệp lẻ); cần sao lưu dữ liệu cũ trên USB rồi Format lại sang chuẩn `exFAT` (hoặc `NTFS`).
- C. Đổi tên đuôi tệp video từ `.mp4` sang `.txt` để đánh lừa USB cho phép chép vào.
- D. Do RAM máy tính ít hơn `8 GB` nên không chép được tệp `6,5 GB`.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B**  
*Giải thích:* Hệ thống tệp `FAT32` không thể lưu bất kỳ tệp đơn lẻ nào lớn hơn `4 GB` dù dung lượng trống của USB còn rất nhiều. Chuyển định dạng sang **`exFAT`** vừa xóa bỏ rào cản `4 GB`, vừa đọc/ghi tốt trên cả Windows lẫn macOS.
</details>

---

**Câu 3:** Vì sao khi đóng gói thư mục mã nguồn chương trình hoặc bảng số liệu kế toán để gửi đi, người ta bắt buộc phải dùng cơ chế nén **Lossless** (như `.zip`, `.7z`) thay vì nén **Lossy**?
- A. Vì nén Lossless đảm bảo khôi phục chính xác tuyệt đối 100% từng ký tự và từng bit dữ liệu ban đầu sau khi giải nén.
- B. Vì nén Lossy chỉ chạy được trên hệ điều hành Linux.
- C. Vì tệp `.zip` tự động xóa hết các con số lẻ trong bảng kế toán cho nhẹ tệp.
- D. Vì nén Lossless làm tăng độ phân giải của màn hình máy tính.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: A**  
*Giải thích:* Văn bản, bảng số liệu và tệp chương trình thực thi đòi hỏi độ toàn vẹn tuyệt đối; bất kỳ sự mất mát thông tin nào cũng làm sai lệch dữ liệu hoặc khiến phần mềm không thể chạy. Nén Lossless tìm các mẫu lặp lại để rút gọn dung lượng mà vẫn khôi phục nguyên bản 100% khi giải nén.
</details>
