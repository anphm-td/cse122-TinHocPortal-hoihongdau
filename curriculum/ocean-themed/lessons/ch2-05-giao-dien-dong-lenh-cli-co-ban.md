---
id: ch2-05
chapterId: ch2
order: 5
title: "Giao diện dòng lệnh (CLI) cơ bản"
shortTitle: "Giao diện dòng lệnh CLI cơ bản"
summary: "So sánh GUI và CLI, làm chủ PowerShell và Bash/Zsh Terminal với các lệnh điều hướng (pwd, ls, cd), thao tác tệp (mkdir, cp, mv, cat, rm), ký tự đại diện (*, ?), chuyển hướng (>, >>) và đường ống (|)."
status: published
badge: Bài học
badgeVariant: info
tags: [CLI, PowerShell, Bash, Wildcards, Đường ống Pipe]
videoUrl: ""
videoCaption: "Video • Giao diện dòng lệnh (CLI) cơ bản"
videoDuration: "15:00"
practiceId: TH-OS03
rememberTitle: Ghi nhớ
rememberText: "CLI cho phép tự động hóa xử lý hàng loạt tệp bằng ký tự đại diện (*), toán tử ghi đè (>), ghi nối tiếp (>>) và đường ống Pipe (|); lưu ý lệnh rm xóa vĩnh viễn không qua Thùng rác."
readingTime: "15 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 2 • ÁNH SÁNG YẾU"
depth: "860m"
---

# Bài 05: Giao diện dòng lệnh (CLI) cơ bản

🦑 **TẦNG 2 • ÁNH SÁNG YẾU (200–1.000m)** | Chương 2 • Hệ điều hành & Máy tính  
⏱️ **Thời gian đọc:** 15 phút | 🤿 **Độ sâu trạm học:** 860m | 🖥️ **Chủ đề:** Hệ điều hành & Máy tính | ✅ **Điều kiện hoàn thành:** Đọc tối thiểu 15 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

- **Cách học hiệu quả ("Học tới đâu gõ tới đó"):** Đừng chỉ đọc bằng mắt! Hãy mở ngay ứng dụng **Windows PowerShell** (hoặc **Terminal** trên Windows 11 / macOS / Linux). Tạo một thư mục nháp trên máy tính và gõ thử từng dòng lệnh được giới thiệu trong bài, đặc biệt luyện thói quen bấm phím `Tab` để tự động điền tên tệp.
- **Điều kiện ghi nhận trên TinHocPortal:** Thực hành đọc và gõ lệnh tối thiểu **15 phút**, cuộn trang đạt mốc **90% bài học** và hoàn thành 3 câu hỏi tự kiểm tra cuối bài.

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:
1. Phân tích được ưu, nhược điểm của **Giao diện đồ họa (*GUI*)** so với **Giao diện dòng lệnh (*CLI*)** và biết khi nào nên dùng CLI để tăng tốc độ làm việc gấp nhiều lần.
2. Sử dụng thành thạo nhóm lệnh định vị và điều hướng cây thư mục (`pwd`, `ls` / `dir`, `cd`) cùng phím tắt tăng tốc (`Tab`, mũi tên Lên/Xuống, `Ctrl + C`).
3. Thực hiện chính xác các thao tác tạo, sao chép, đổi tên/di chuyển, đọc nội dung và xóa tệp/thư mục (`mkdir`, `cp`, `mv`, `cat`, `rm`).
4. Ứng dụng ký tự đại diện (`*`, `?`) kết hợp toán tử chuyển hướng đầu ra (`>`, `>>`) và đường ống (`|`) để lọc và tổng hợp dữ liệu tự động.

## Liên tưởng đại dương

Ở độ sâu `860m`, màn đêm gần như bao trùm hoàn toàn Tầng Ánh Sáng Yếu. Giả sử tàu lặn của bạn kết nối từ xa với một trạm quan trắc tự động đặt trên sườn núi ngầm qua kênh liên lạc sóng âm băng thông cực hẹp: đường truyền không đủ mạnh để truyền hình ảnh màn hình đồ họa màu mè, chuột và biểu tượng lấp lánh. Lúc này, những kỹ sư hải dương học điêu luyện chỉ cần một màn hình đen tuyền với con trỏ nhấp nháy — gõ một dòng lệnh văn bản ngắn gọn gửi xuống đáy biển để yêu cầu trạm quan trắc gom 10.000 tệp nhật ký nhiệt độ, lọc ra các thời điểm bất thường và gửi kết quả về chỉ trong 2 giây! Sức mạnh tối giản, chính xác và tự động hóa vượt trội ấy chính là **Giao diện dòng lệnh — CLI (*Command-Line Interface*)**.

---

## 5.1. Giao diện đồ họa (GUI) vs Giao diện dòng lệnh (CLI)

Hầu hết chúng ta làm quen máy tính qua **GUI (*Graphical User Interface*)** — dùng chuột nhấp vào cửa sổ, biểu tượng, menu trực quan. Ngược lại, **CLI (*Command-Line Interface*)** cho phép bạn trò chuyện trực tiếp với lớp Vỏ (*Shell*) của hệ điều hành bằng những câu lệnh văn bản ngắn gọn.

| Tiêu chí so sánh | Giao diện đồ họa (GUI) | Giao diện dòng lệnh (CLI) |
| :--- | :--- | :--- |
| **Cách tương tác** | Trỏ chuột, nhấp đúp, kéo thả biểu tượng trực quan | Gõ lệnh văn bản từ bàn phím, nhận phản hồi dạng chữ |
| **Độ dễ tiếp cận ban đầu** | Rất dễ cho người mới bắt đầu (nhìn thấy ngay nút bấm) | Cần nhớ cú pháp lệnh cơ bản và khái niệm đường dẫn |
| **Xử lý tác vụ hàng loạt** | Rất chậm và thủ công (ví dụ: tạo 50 thư mục phải nhấp chuột 100 lần) | **Cực nhanh** (chỉ 1 dòng lệnh xử lý hàng nghìn tệp trong tích tắc) |
| **Khả năng tự động hóa & Lặp lại** | Khó ghi lại quy trình chính xác để máy tự chạy lại | Lưu các lệnh thành tệp kịch bản (*Script*) chạy tự động theo lịch |
| **Tiêu tốn tài nguyên & Quản trị từ xa** | Tốn nhiều RAM, GPU và băng thông mạng (Remote Desktop) | Siêu nhẹ, điều khiển mượt mà máy chủ đám mây ở nửa vòng Trái Đất qua SSH |

### Các môi trường dòng lệnh phổ biến
- **Trên Windows:** Hiện đại và khuyên dùng nhất là **PowerShell** (tích hợp sẵn trong ứng dụng *Windows Terminal*, dấu nhắc thường có dạng `PS C:\Users\Admin>`). Điểm tuyệt vời của PowerShell là hỗ trợ các tên gọi tắt (*Aliases*) như `ls`, `pwd`, `cd`, `mkdir`, `cp`, `mv`, `rm`, `cat` rất gần gũi với macOS/Linux! (Bên cạnh đó Windows vẫn giữ `cmd.exe` cổ điển để tương thích cũ).
- **Trên macOS và Linux:** Ứng dụng **Terminal** chạy trình thông dịch **Zsh** (mặc định trên macOS, dấu nhắc `%`) hoặc **Bash** (mặc định trên Ubuntu Linux, dấu nhắc người dùng thường là `$`).

> [!TIP]
> **Ba phím tắt "vàng" giúp gõ dòng lệnh nhanh gấp 5 lần và không bao giờ sai chính tả:**
> 1. Phím **`Tab` (Auto-complete):** Chỉ cần gõ 2–3 chữ cái đầu của tên thư mục hoặc tệp tin rồi nhấn `Tab`, máy tính sẽ tự động điền nốt phần tên còn lại (và tự bọc dấu ngoặc kép nếu tên tệp có khoảng trắng!).
> 2. Phím **Mũi tên Lên `↑` / Xuống `↓`:** Gọi lại các câu lệnh vừa gõ trước đó để sửa nhẹ và chạy lại mà không cần gõ từ đầu.
> 3. Tổ hợp **`Ctrl + C`:** Hủy bỏ ngay lập tức một lệnh đang chạy dở hoặc thoát khỏi dòng lệnh đang gõ nhầm (lưu ý trong Terminal đừng nhầm `Ctrl + C` với thao tác Copy thông thường; trên Windows Terminal hiện đại hãy dùng `Ctrl + Shift + C` / `Ctrl + Shift + V` để sao chép – dán).

---

## 5.2. Nhóm lệnh Điều hướng cây thư mục (`pwd`, `ls`, `cd`)

Khi vừa mở cửa sổ dòng lệnh, câu hỏi đầu tiên luôn là: *"Mình đang đứng ở đâu, xung quanh có gì và làm sao đi tới thư mục cần làm việc?"*

```mermaid
flowchart LR
    Q1["Đang đứng ở đâu?"] --> L1["pwd (In đường dẫn hiện tại)"]
    Q2["Trong này có tệp/thư mục gì?"] --> L2["ls hoặc dir (Liệt kê danh sách)"]
    Q3["Di chuyển sang nơi khác?"] --> L3["cd duong_dan (Đổi thư mục)"]
```

| Thao tác | Lệnh trên PowerShell (Windows) | Lệnh trên Bash / Zsh (macOS / Linux) | Ví dụ minh họa & Giải thích |
| :--- | :--- | :--- | :--- |
| **Xem vị trí hiện tại** | `pwd` *(Get-Location)* | `pwd` *(Print Working Directory)* | In ra đường dẫn tuyệt đối nơi bạn đang đứng, ví dụ `C:\Users\Admin\Documents`. |
| **Liệt kê nội dung** | `ls` hoặc `dir` *(Get-ChildItem)* | `ls` (hoặc `ls -la` xem chi tiết & tệp ẩn) | Liệt kê toàn bộ tệp và thư mục con trong thư mục hiện tại. |
| **Đi vào thư mục con** | `cd CSE122` | `cd CSE122` | Di chuyển vào thư mục con tên `CSE122`. |
| **Lùi ra thư mục cha** | `cd ..` | `cd ..` | Lùi ngược lên 1 cấp thư mục cha. (`cd ../..` lùi 2 cấp). |
| **Về nhanh thư mục cá nhân** | `cd ~` | `cd ~` hoặc chỉ gõ `cd` | Nhảy thẳng về thư mục Home của người dùng (ví dụ `C:\Users\Admin`). |
| **Xóa sạch màn hình chữ** | `clear` hoặc `cls` | `clear` (hoặc `Ctrl + L`) | Làm gọn màn hình hiển thị (không xóa dữ liệu nào cả). |

*Lưu ý quan trọng khi tên thư mục có dấu cách:* Nếu thư mục tên là `Bai Tap Tin Hoc`, bạn **bắt buộc phải đặt trong dấu ngoặc kép**: `cd "Bai Tap Tin Hoc"` để Shell hiểu đó là một đường dẫn duy nhất chứ không phải 4 tham số rời nhau.

---

## 5.3. Nhóm lệnh Thao tác Tệp tin và Thư mục

Sau khi đã điều hướng đến đúng nơi làm việc, bạn có thể tạo mới, sao chép, đổi tên, xem nội dung và dọn dẹp tệp tin bằng bộ lệnh chuẩn sau (hoạt động đồng nhất trên cả **PowerShell** lẫn **macOS/Linux Terminal**, kèm ghi chú một vài cờ tùy chọn khác biệt nhỏ):

| Mục đích | Cú pháp lệnh (PowerShell & Terminal) | Giải thích thực tế |
| :--- | :--- | :--- |
| **Tạo thư mục mới** | `mkdir tram-860m` | Tạo thư mục mới tên `tram-860m` ngay tại vị trí đang đứng. |
| **Tạo tệp rỗng mới** | PowerShell: `New-Item nhat-ky.txt` / macOS & Linux: `touch nhat-ky.txt` | Khởi tạo nhanh một tệp văn bản trống tên `nhat-ky.txt`. |
| **Đọc nội dung tệp văn bản** | `cat nhat-ky.txt` | In toàn bộ chữ bên trong tệp `nhat-ky.txt` ra màn hình mà không cần mở Notepad. |
| **Sao chép tệp tin** | `cp nhat-ky.txt ban-sao.txt` | Nhân bản tệp gốc thành tệp mới (hoặc `cp nhat-ky.txt ./luu-tru/` để chép vào thư mục con). |
| **Di chuyển hoặc Đổi tên** | `mv ban-sao.txt bao-cao-chinh.txt` | Nếu đích nằm cùng thư mục -> **Đổi tên tệp**; nếu đích là thư mục khác (`mv bao-cao-chinh.txt ./luu-tru/`) -> **Di chuyển tệp**. |
| **Xóa tệp tin** | `rm nhap.txt` | Xóa tệp `nhap.txt`. |
| **Xóa cả thư mục có chứa tệp** | PowerShell: `rm -Recurse -Force thu-muc-nhap` / macOS & Linux: `rm -rf thu-muc-nhap` | Đệ quy xóa toàn bộ thư mục cùng mọi tệp con bên trong. |

> [!CAUTION]
> **Xóa bằng dòng lệnh (`rm`) KHÔNG đi qua Thùng rác (Recycle Bin / Trash)!** Khác với khi nhấn phím `Delete` ngoài màn hình Desktop có thể vào Recycle Bin khôi phục lại, lệnh `rm` trong CLI sẽ giải phóng tệp ngay lập tức. Hãy luôn kiểm tra kỹ `pwd` và `ls` trước khi nhấn `Enter` với lệnh `rm`, đặc biệt là khi có cờ đệ quy `-Recurse` hay `-rf`!

---

## 5.4. Sức mạnh nâng cao: Ký tự đại diện (`*`), Chuyển hướng (`>`, `>>`) và Đường ống (`|`)

Điểm biến CLI thành "siêu năng lực" vượt xa thao tác chuột chính là khả năng gom nhóm hàng loạt tệp bằng **Wildcards** và nối kết quả lệnh này sang lệnh khác:

### 1. Ký tự đại diện (Wildcards)
- Dấu sao `*` : Đại diện cho **bất kỳ chuỗi ký tự nào** (kể cả chuỗi rỗng).
  - `ls *.csv` : Chỉ liệt kê các tệp có đuôi `.csv` giữa hàng trăm tệp hỗn hợp.
  - `cp sensor_*.log ./backup/` : Sao chép cùng lúc mọi tệp bắt đầu bằng `sensor_` và kết thúc bằng `.log` sang thư mục `backup` chỉ trong 1 câu lệnh!
- Dấu chấm hỏi `?` : Đại diện cho **đúng 1 ký tự đơn lẻ bất kỳ** (ví dụ `tram-0?.txt` khớp với `tram-01.txt` đến `tram-09.txt`, nhưng không khớp `tram-010.txt`).

### 2. Chuyển hướng đầu ra (`>` và `>>`)
Mặc định kết quả của lệnh sẽ in ra màn hình (*Standard Output*). Bạn có thể "bẻ lái" luồng chữ đó ghi thẳng vào một tệp văn bản:
- Toán tử `>` (**Ghi đè — Overwrite**): Tạo tệp mới (hoặc xóa sạch nội dung cũ nếu tệp đã tồn tại) rồi ghi kết quả vào.
  ```powershell
  ls > danh-sach-tep.txt
  ```
- Toán tử `>>` (**Ghi nối tiếp — Append**): Giữ nguyên nội dung cũ của tệp và nối thêm dòng kết quả mới xuống cuối tệp (rất hữu ích khi ghi nhật ký theo thời gian).
  ```powershell
  cat nhat-ky-ca-sang.txt > tong-hop.txt
  cat nhat-ky-ca-chieu.txt >> tong-hop.txt
  ```

### 3. Đường ống kết nối lệnh — Pipe (`|`)
Ký tự gạch đứng `|` (nhấn `Shift + \`) lấy **kết quả đầu ra của lệnh bên trái** truyền thẳng làm **dữ liệu đầu vào cho lệnh bên phải** xử lý tiếp:

```mermaid
flowchart LR
    Cmd1["Lệnh 1: cat nhat-ky-sonar.log (Đọc 5.000 dòng nhật ký)"] -->|"Toán tử đường ống (Pipe)"| Cmd2["Lệnh 2: Select-String / grep CANH_BAO (Chỉ lọc dòng có cảnh báo)"]
    Cmd2 -->|"Chuyển hướng ghi tệp"| FileOut["Tệp báo cáo: su-co.txt"]
```

Ví dụ thực tế lọc ra tất cả các dòng có chữ `"ERROR"` trong tệp log và lưu riêng ra tệp `loi-phat-hien.txt`:
- **Trên PowerShell (Windows):**
  ```powershell
  cat he-thong.log | Select-String "ERROR" > loi-phat-hien.txt
  ```
- **Trên Bash / Zsh (macOS / Linux):**
  ```bash
  cat he-thong.log | grep "ERROR" > loi-phat-hien.txt
  ```

---

## Tóm tắt nhanh tại trạm lặn

- **GUI** trực quan dễ làm quen cho tác vụ đơn lẻ; **CLI** (PowerShell, Bash/Zsh) vượt trội về tốc độ xử lý hàng loạt, tiêu thụ cực ít tài nguyên và cho phép viết kịch bản tự động hóa.
- Ba lệnh định vị nền tảng là `pwd` (xem vị trí đang đứng), `ls` / `dir` (xem danh sách tệp) và `cd` (di chuyển giữa các thư mục); luôn tận dụng phím **`Tab`** để tự động hoàn thiện đường dẫn.
- Bộ lệnh thao tác tệp cốt lõi gồm `mkdir` (tạo thư mục), `cp` (sao chép), `mv` (đổi tên hoặc di chuyển), `cat` (đọc nội dung văn bản) và `rm` (xóa vĩnh viễn không qua Thùng rác).
- Kết hợp ký tự đại diện `*`, toán tử ghi đè `>`, ghi nối `>>` và đường ống `|` giúp lọc, gộp và xuất báo cáo từ hàng trăm tệp dữ liệu chỉ trong vài giây.

---

## Tự kiểm tra & Minh chứng hoàn thành

**Câu 1:** Trong cửa sổ PowerShell hoặc Terminal, bạn muốn sao chép **tất cả các tệp hình ảnh có đuôi `.png`** từ thư mục hiện tại vào thư mục con có tên là `anh-mau-vat`. Câu lệnh nào sau đây thực hiện đúng yêu cầu?
- A. `cd *.png ./anh-mau-vat/`
- B. `cp *.png ./anh-mau-vat/`
- C. `mkdir *.png ./anh-mau-vat/`
- D. `pwd *.png > ./anh-mau-vat/`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B**  
*Giải thích:* Lệnh `cp` dùng để sao chép (*Copy*), kết hợp với mẫu ký tự đại diện `*.png` sẽ chọn toàn bộ các tệp kết thúc bằng `.png` trong thư mục hiện tại và nhân bản chúng vào thư mục đích `./anh-mau-vat/`.
</details>

---

**Câu 2:** Sự khác biệt cốt lõi giữa hai câu lệnh chuyển hướng `echo "Tram 860m OK" > bao-cao.txt` và `echo "Tram 860m OK" >> bao-cao.txt` khi tệp `bao-cao.txt` đã có sẵn 10 dòng dữ liệu từ trước là gì?
- A. Toán tử `>` giữ nguyên 10 dòng cũ và chèn thêm lên đầu tệp, còn `>>` xóa tệp đi.
- B. Hai toán tử hoạt động hoàn toàn giống nhau, không có gì khác biệt.
- C. Toán tử `>` sẽ **xóa sạch 10 dòng cũ và ghi đè** nội dung mới vào tệp; còn toán tử `>>` **giữ nguyên 10 dòng cũ và ghi nối tiếp** dòng mới xuống cuối tệp.
- D. Toán tử `>>` dùng để đổi tên tệp sang định dạng nén `.zip`.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C**  
*Giải thích:* Một dấu lớn hơn `>` là chuyển hướng ghi đè (*Overwrite*) — làm mất toàn bộ nội dung cũ của tệp đích; hai dấu lớn hơn `>>` là chuyển hướng ghi nối (*Append*) — bảo toàn dữ liệu cũ và nối thêm dữ liệu mới vào cuối tệp.
</details>

---

**Câu 3:** Khi đang gõ lệnh trong Terminal/PowerShell để chuyển vào thư mục có tên dài là `Du_Lieu_Khao_Sat_Tang_Anh_Sang_Yeu`, bạn mới gõ `cd Du_Lieu` thì nên bấm phím nào để hệ thống tự động điền chính xác phần còn lại của tên thư mục?
- A. Phím `Esc`
- B. Phím `Tab`
- C. Tổ hợp phím `Alt + F4`
- D. Phím `Delete`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B**  
*Giải thích:* Tính năng **Tab Completion** (nhấn phím `Tab`) là trợ thủ đắc lực nhất khi làm việc với CLI, giúp tự động hoàn tất tên lệnh, tên tệp và tên thư mục vừa nhanh chóng vừa tránh lỗi gõ sai ký tự.
</details>
