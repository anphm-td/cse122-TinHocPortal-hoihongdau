---
id: TH-SEC01
course: CSE122
chapterId: ch4
lessonId: ch4-03
chapter_title: "An toàn & Bảo mật"
oceanLayer: "TẦNG 4 • VỰC SÂU"
depth: "5.000m"
title: "Thiết lập lá chắn tài khoản với trình quản lý mật khẩu và 2FA"
duration: "40 phút"
difficulty: "Cơ bản – Thực chiến"
related_lessons: ["ch4-01", "ch4-03", "ch4-04"]
type: "bai-thuc-hanh"
---

# Thực hành TH-SEC01: Thiết lập lá chắn tài khoản với trình quản lý mật khẩu và 2FA

🤿 **NHIỆM VỤ THÁM HIỂM • TẦNG 4: VỰC SÂU (4.000–6.000m) • 🐙 Bạch Tuộc Dumbo** | Chương 4 • An toàn & Bảo mật  
⏱️ **Thời lượng:** 40 phút | 🌊 **Độ sâu nhiệm vụ:** 5.000m | 🛠️ **Công cụ:** Bitwarden / KeePassXC, App Authenticator (TOTP), Windows Security / macOS Settings | 🔗 **Bài học liên quan:** `ch4-01`, `ch4-03`, `ch4-04`

---

## Bối cảnh nhiệm vụ đại dương

Tàu thám hiểm của đoàn nghiên cứu **CSE122** vừa hạ độ sâu xuống mốc **5.000m** giữa **Tầng Vực Sâu** — vùng lãnh địa của **Bạch Tuộc Dumbo 🐙**. Hệ thống radar cảnh báo phát hiện hàng loạt sóng dò quét tự động (*Credential Stuffing*) đang thử xâm nhập vào khoang điều khiển của các thành viên dùng mật khẩu yếu hoặc trùng lặp từ những vụ rò rỉ dữ liệu cũ trên mặt biển.

Với vai trò **Kỹ sư An toàn Khoang điều áp**, nhiệm vụ của bạn trong 40 phút tới là kiểm toán lại toàn bộ hiện trạng lộ lọt định danh cá nhân, đúc một chiếc chìa khóa gốc **Master Passphrase** chịu áp suất cực đại, khởi tạo két sắt mã hóa trên **Trình quản lý mật khẩu**, lắp đặt chốt khóa kép **Xác thực 2 yếu tố (TOTP 2FA)** kèm phương án lưu giữ **Mã khôi phục dự phòng (Recovery Codes)** và rà soát lớp giáp bảo vệ thiết bị cục bộ.

---

## Mục tiêu thực hành

Sau khi hoàn thành nhiệm vụ thực hành này, người học có thể:
1. Tự tra cứu lịch sử rò rỉ dữ liệu của địa chỉ email cá nhân/email học tập và lập danh sách phân loại mức độ ưu tiên bảo vệ các tài khoản số.
2. Xây dựng công thức **Master Passphrase** đạt độ dài tối thiểu 18 ký tự có độ hỗn loạn (*entropy*) cao và khởi tạo kho lưu trữ mật khẩu mã hóa chuẩn `AES-256` trên **Bitwarden** hoặc **KeePassXC**.
3. Sử dụng trình sinh mật khẩu ngẫu nhiên (*Password Generator*) để tạo mật khẩu độc nhất cho từng nhóm dịch vụ và kiểm chứng tính năng khớp tên miền chống tự động điền sai trang.
4. Kích hoạt thành công **Xác thực 2 yếu tố qua ứng dụng Authenticator (TOTP)** trên ít nhất 01 tài khoản thực tế (Email/GitHub/Bitwarden), trích xuất an toàn bộ **Recovery Codes** và kiểm tra trạng thái Tường lửa / Mã hóa ổ đĩa trên máy tính.

---

## Dữ liệu & Chuẩn bị đầu vào

Trước khi bắt đầu lặn thực hành, hãy chuẩn bị sẵn các công cụ miễn phí và an toàn sau:

1. **Thiết bị thực hành:**
   - 01 Máy tính cá nhân (Windows, macOS hoặc Linux) có kết nối Internet.
   - 01 Điện thoại thông minh cá nhân đã cài sẵn một trong các ứng dụng sinh mã **TOTP Authenticator** uy tín, miễn phí: *Microsoft Authenticator*, *Google Authenticator*, *2FAS Auth* hoặc *Ente Auth*.
2. **Lựa chọn 1 trong 2 Trình quản lý mật khẩu mã nguồn mở (Miễn phí 100%):**
   - **Phương án A — Bitwarden (`bitwarden.com`):** Phù hợp nếu bạn muốn đồng bộ kho mật khẩu mã hóa đầu cuối giữa laptop và điện thoại qua đám mây (cài tiện ích mở rộng trình duyệt Bitwarden hoặc dùng Web Vault).
   - **Phương án B — KeePassXC (`keepassxc.org`):** Phù hợp nếu bạn muốn lưu tệp cơ sở dữ liệu `.kdbx` hoàn toàn ngoại tuyến (*Offline*) ngay trên máy tính phòng máy mà không cần tạo tài khoản trực tuyến.
3. **Danh mục 5 tài khoản mẫu để tổ chức cấu trúc thư mục trong kho mật khẩu:**
   - Nhóm `01-HocTap`: Tài khoản Email trường (`.edu.vn`) & Cổng LMS TinHocPortal.
   - Nhóm `02-QuanTrong`: Tài khoản Email cá nhân gốc (Gmail/Outlook).
   - Nhóm `03-CongNghe`: Tài khoản lưu trữ / học lập trình (GitHub / OneDrive / Google Drive).
   - Nhóm `04-MangXaHoi`: Tài khoản mạng xã hội hoặc diễn đàn học thuật.

> [!CAUTION]
> **Quy tắc bảo mật tuyệt đối khi làm bài nộp:** Trong toàn bộ ảnh chụp màn hình minh chứng nộp cho giảng viên, bạn **BẮT BUỘC phải ẩn dấu chấm tròn (`••••••`) hoặc dùng công cụ vẽ che đen (Redact/Blur)** mọi mật khẩu thật, mã QR bí mật và dãy số Recovery Codes thật của mình! Giảng viên chỉ chấm cấu trúc thiết lập, độ dài ký tự và trạng thái bật bảo mật — không bao giờ yêu cầu xem mật khẩu thật của sinh viên.

---

## Hướng dẫn thực hiện từng bước

```mermaid
flowchart LR
    S1["Bước 1: Kiểm toán rò rỉ Email & Phân tầng tài khoản"] --> S2["Bước 2: Thiết kế Master Passphrase & Tạo két Password Manager"]
    S2 --> S3["Bước 3: Sinh mật khẩu ngẫu nhiên & Cấu hình khóa tự động"]
    S3 --> S4["Bước 4: Kích hoạt 2FA (TOTP) & Cất giữ Recovery Codes"]
    S4 --> S5["Bước 5: Rà soát Tường lửa, Đuôi tệp & Mã hóa thiết bị"]
```

### Bước 1: Kiểm toán rò rỉ dữ liệu & Phân tầng rủi ro tài khoản (8 phút)

1. Mở trình duyệt và truy cập trang tra cứu an ninh mạng quốc tế **Have I Been Pwned** tại địa chỉ chính thức: `https://haveibeenpwned.com`.
2. Nhập địa chỉ email cá nhân lâu năm của bạn (và email sinh viên `.edu.vn`) để kiểm tra xem email đó đã từng xuất hiện trong vụ lộ cơ sở dữ liệu (*Data Breach*) nào của các trang web bên thứ ba hay chưa.
3. Tạo tệp báo cáo thực hành tên `MSSV_HoTen_TH-SEC01.pdf` (hoặc `.md`/`.docx` theo yêu cầu lớp học) và ghi nhận kết quả Bước 1:
   - Chụp ảnh màn hình kết quả tra cứu (`Good news — no pwnage found!` hoặc số vụ rò rỉ phát hiện được, lý do rò rỉ).
   - Lập bảng phân loại 5 tài khoản đang dùng theo 3 mức độ: **Tối mật (Cấp 1 — Email gốc, Ngân hàng)**, **Quan trọng (Cấp 2 — LMS, Cloud, Mạng xã hội chính)** và **Phụ trợ (Cấp 3 — Web đọc tin, Diễn đàn thử nghiệm)**, tự đánh giá trung thực xem trước hôm nay bạn có đang dùng trùng mật khẩu giữa Cấp 3 và Cấp 1 hay không.

---

### Bước 2: Đúc chìa khóa gốc Master Passphrase & Khởi tạo két Password Manager (10 phút)

1. **Thiết kế công thức Master Passphrase cá nhân:**
   - Chọn 4–5 từ ghép tạo thành một hình ảnh độc đáo chỉ mình bạn dễ hình dung (không lấy họ tên, ngày sinh, tên trường hay biển số xe), kết hợp chữ hoa, số và ký tự đặc biệt đạt độ dài **tối thiểu 18 ký tự**.
   - *Ví dụ minh họa cấu trúc (TUYỆT ĐỐI KHÔNG chép nguyên xi ví dụ này làm mật khẩu thật!):* `TauNgamXanh#LanSau5000m@BienDong$!` (34 ký tự).
   - Trong báo cáo thực hành, hãy giải thích **quy tắc cấu tạo** bạn đã áp dụng (tổng số ký tự, số từ ghép, các nhóm ký tự có mặt — **không ghi chuỗi mật khẩu thật của bạn vào báo cáo!** Chỉ ghi một ví dụ minh họa cấu trúc tương đương).
2. **Khởi tạo Kho mật khẩu (Vault):**
   - *Nếu dùng Bitwarden:* Đăng ký tài khoản miễn phí tại `vault.bitwarden.com` bằng Master Passphrase vừa thiết kế (lưu ý thuật toán băm khóa mặc định `PBKDF2 SHA-256` hoặc chuyển sang `Argon2id` trong phần *Settings -> Security -> Keys*).
   - *Nếu dùng KeePassXC:* Mở phần mềm -> chọn **Create new database** -> đặt tên kho `KhoBaoMat_VucSau.kdbx` -> chọn thuật toán mã hóa `AES-256` / `Argon2d` -> nhập Master Passphrase.
3. Tạo **4 thư mục (Folders / Groups)** trong kho đúng theo cấu trúc: `01-HocTap`, `02-QuanTrong`, `03-CongNghe`, `04-MangXaHoi`.

---

### Bước 3: Sinh mật khẩu độc nhất & Thiết lập tự động khóa két (8 phút)

1. Mở công cụ **Password Generator (Trình tạo mật khẩu)** tích hợp sẵn trong Bitwarden hoặc KeePassXC:
   - Cấu hình độ dài: **20 đến 24 ký tự**.
   - Bật đầy đủ: Chữ hoa (`A-Z`), Chữ thường (`a-z`), Chữ số (`0-9`) và Ký tự đặc biệt (`!@#$%^&*`).
2. Tạo tối thiểu **04 bản ghi tài khoản (Login Items)** phân bổ vào 4 thư mục đã tạo ở Bước 2 (có thể dùng bản ghi mẫu hoặc cập nhật mật khẩu mới cho tài khoản thực của bạn), đảm bảo:
   - Mỗi bản ghi có một mật khẩu ngẫu nhiên 20+ ký tự **khác nhau hoàn toàn 100%**.
   - Điền chính xác trường **Website URL / URI** gốc của dịch vụ (ví dụ: `https://github.com`, `https://accounts.google.com`) để kích hoạt cơ chế khớp tên miền chống Phishing.
3. Vào mục **Cài đặt bảo mật của Password Manager**, chỉnh thời gian tự động khóa két (**Vault Timeout / Auto-Lock**) thành **5 phút** hoặc **Khi khóa màn hình máy tính (On System Lock)** để ngăn người lạ thao tác khi bạn rời bàn học. Chụp ảnh màn hình giao diện kho (ở chế độ ẩn mật khẩu `••••••••`) đưa vào báo cáo.

> [!TIP]
> **Mẹo chuyển đổi êm ái không sợ rối:** Bạn không cần đổi mật khẩu của cả 50 tài khoản cũ trong cùng một buổi chiều! Hãy đổi ngay hôm nay cho **3 tài khoản gốc quan trọng nhất** (Email cá nhân chính, Email trường `.edu.vn`, Tài khoản lưu trữ đám mây), sau đó mỗi ngày khi đăng nhập tới trang web nào thì dùng Password Manager nâng cấp mật khẩu trang đó chỉ mất 30 giây.

---

### Bước 4: Kích hoạt Xác thực 2 yếu tố (TOTP 2FA) & Lưu trữ Recovery Codes (8 phút)

1. Chọn ít nhất **01 tài khoản quan trọng** của bạn (khuyến khích chọn chính tài khoản **Google**, **Microsoft**, **GitHub** hoặc chính tài khoản **Bitwarden** vừa tạo) và truy cập mục **Security / Bảo mật -> Two-Step Verification (2FA)**.
2. Chọn phương thức **Authenticator App (Ứng dụng xác thực TOTP)** thay vì chỉ dùng SMS:
   - Mở ứng dụng Authenticator trên điện thoại -> quét mã QR thiết lập trên màn hình máy tính (**nhớ không chụp ảnh mã QR này gửi cho bất kỳ ai!**).
   - Nhập mã xác nhận **6 chữ số** đang đếm ngược 30 giây từ điện thoại vào máy tính để hoàn tất liên kết.
3. **Bước bắt buộc chống tự khóa mình:** Tìm và tải/mở ngay mục **Recovery Codes / Backup Codes (Mã khôi phục dự phòng)** của tài khoản vừa bật 2FA:
   - Lưu bộ mã dự phòng theo **2 nơi an toàn**: (1) ghi chép cẩn thận vào sổ tay cất ở nơi kín đáo tại nhà, hoặc (2) lưu vào mục *Secure Note* của một kho mã hóa độc lập (lưu ý: không lưu mã khôi phục của chính Bitwarden nằm nhốt bên trong Bitwarden mà không có bản giấy bên ngoài!).
   - Chụp ảnh màn hình trạng thái báo **"2FA / Authenticator App: Enabled (Đã bật)"** (che mờ số điện thoại/mã dự phòng thật) đưa vào báo cáo.

---

### Bước 5: Gia cố vỏ tàu cục bộ — Hiển thị đuôi tệp, Tường lửa, Chứng chỉ HTTPS & Mã hóa ổ đĩa (6 phút)

Thực hiện kiểm tra nhanh 4 chốt chặn bảo vệ thiết bị từ `ch4-01` và `ch4-04`:
1. **Bật hiển thị phần mở rộng tệp (File Extensions):**
   - *Trên Windows:* Mở `File Explorer` -> `View` -> `Show` -> tích chọn `File name extensions`.
   - *Trên macOS:* Mở `Finder` -> `Settings` -> `Advanced` -> tích chọn `Show all filename extensions`.
2. **Kiểm tra Trình diệt mã độc & Tường lửa (Firewall):** Mở `Windows Security` (hoặc `System Settings -> Network -> Firewall` trên macOS), xác nhận cả **Virus & threat protection** và **Firewall & network protection** đều đang sáng tích xanh hoạt động cho cấu hình *Public network*.
3. **Kiểm tra hiện trạng Mã hóa ổ đĩa (BitLocker / Device Encryption / FileVault):** Mở phần cài đặt *Privacy & Security -> Device encryption* (Windows) hoặc *FileVault* (macOS) để ghi nhận xem ổ cứng SSD của máy tính hiện tại **Đã bật** hay **Chưa bật** mã hóa toàn ổ đĩa (nếu máy hỗ trợ nhưng chưa bật, ghi rõ lưu ý sao lưu khóa khôi phục BitLocker vào tài khoản Microsoft trước khi bật).
4. **Kiểm tra chứng chỉ SSL/TLS trên trình duyệt:** Mở trang `https://bitwarden.com` hoặc `https://developer.mozilla.org`, nhấn vào biểu tượng cài đặt trang bên cạnh thanh địa chỉ -> **Connection is secure -> Certificate is valid** để ghi nhận tên miền cấp phát (`CN`), Tổ chức cấp chứng chỉ (`CA`) và thời hạn hiệu lực. Chụp ảnh màn hình tổng hợp đưa vào báo cáo.

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

Nộp **01 tệp báo cáo duy nhất** định dạng PDF hoặc Markdown (`MSSV_HoTen_TH-SEC01.pdf`) lên cổng TinHocPortal. Bài thực hành được đánh giá trên thang **10 điểm** theo bảng tiêu chí sau:

| Hạng mục đánh giá | Yêu cầu minh chứng cụ thể trong báo cáo | Điểm tối đa |
| :--- | :--- | :---: |
| **1. Kiểm toán rò rỉ & Phân tầng rủi ro** | Có ảnh chụp tra cứu trên *Have I Been Pwned* + Bảng phân loại ít nhất 5 tài khoản theo 3 cấp độ rủi ro kèm nhận xét hiện trạng dùng mật khẩu. | **1.5 điểm** |
| **2. Công thức Master Passphrase & Cấu trúc Kho** | Giải thích rõ công thức tạo Master Passphrase (>= 18 ký tự, không lộ mật khẩu thật) + Ảnh chụp kho Password Manager có đủ 4 thư mục phân loại khoa học. | **2.5 điểm** |
| **3. Sinh mật khẩu độc nhất & Tự động khóa két** | Có tối thiểu 4 bản ghi tài khoản (che mật khẩu dạng `••••••`), điền đúng URL gốc chống Phishing + Ảnh chụp cấu hình *Vault Timeout / Auto-Lock* <= 5 phút. | **2.0 điểm** |
| **4. Kích hoạt TOTP 2FA & Quy trình Recovery Codes** | Ảnh chụp xác nhận trạng thái **Authenticator App 2FA: Đã bật** trên ít nhất 1 tài khoản + Mô tả rõ phương án cất giữ bộ mã khôi phục dự phòng an toàn. | **2.5 điểm** |
| **5. Gia cố thiết bị, Chứng chỉ HTTPS & Kỷ luật che thông tin mật** | Ảnh chụp đã bật hiển thị đuôi tệp, trạng thái tích xanh Firewall/Defender, kiểm tra BitLocker/FileVault & chứng chỉ SSL/TLS + Tuân thủ tuyệt đối việc che mờ thông tin nhạy cảm thật. | **1.5 điểm** |
| **Tổng cộng** | **Hoàn thành xuất sắc lá chắn khoang điều áp 5.000m** | **10.0 điểm** |

---

## Thử thách lặn sâu hơn (Nâng cao)

Dành cho các nhà thám hiểm muốn đạt chuẩn bảo mật không mật khẩu (*Passwordless*) tiên tiến nhất thế giới hiện nay:
1. **Thiết lập Passkey (Khóa truy cập FIDO2):** Truy cập `https://myaccount.google.com/signinoptions/passkeys` hoặc phần *Security -> Passkeys* trên **GitHub**, tạo một **Passkey** gắn với cảm biến vân tay / khuôn mặt (*Windows Hello* hoặc *Touch ID / Face ID*) của thiết bị cá nhân, sau đó mở cửa sổ trình duyệt mới đăng nhập thử chỉ bằng một chạm sinh trắc học không cần gõ mật khẩu!
2. **Kiểm toán phiên đăng nhập cũ (Session Hygiene):** Truy cập danh sách *Your devices / Thiết bị đã đăng nhập* trên tài khoản Google và Facebook cá nhân, rà soát và bấm **Sign out (Đăng xuất từ xa)** đối với toàn bộ các thiết bị cũ, trình duyệt lạ không còn sử dụng trong 6 tháng qua.
