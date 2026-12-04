# 🛡️ Chương 4 • An toàn & Bảo mật

> **TẦNG 4 • VỰC SÂU (Abyssal Zone • 4.000–6.000m)**  
> **Sinh vật biểu tượng / Trùm chương:** 🐙 **Bạch Tuộc Dumbo**  
> *Hành trình TinHocPortal — Học phần CSE122: Tin học đại cương qua thực hành*

---

## 🌊 Tổng quan trạm thám hiểm Tầng 4: Vực Sâu

Khi tàu lặn rời khỏi **Tầng Vực Tối (Midnight Zone)** và hạ độ sâu xuống mốc **4.000–6.000m**, bạn chính thức tiến vào **Tầng Vực Sâu (Abyssal Zone)** — vùng biển tối đen vĩnh cửu, nhiệt độ tiệm cận mức đóng băng và áp suất thủy tĩnh lên tới hàng trăm atmosphere sẵn sàng nghiền nát mọi kết cấu mỏng manh. Giữa làn nước sâu thẳm ấy là lãnh địa của loài **Bạch Tuộc Dumbo 🐙**, sinh vật huyền bí thích nghi tuyệt hảo với áp suất cực đại nhờ cấu trúc cơ thể dẻo dai và khả năng cảm nhận tinh nhạy mọi rung động xung quanh.

Không gian mạng hiện đại vận hành giống hệt Tầng Vực Sâu:
- **Áp suất vây ép liên tục** chính là hàng triệu cuộc dò quét mật khẩu tự động, mã độc tống tiền (**Ransomware**), phần mềm gián điệp (**Spyware/Keylogger**) và tấn công nghe lén (**MitM / Evil Twin**) trên mạng Wi-Fi công cộng.
- **Những tín hiệu phát quang giả mạo giữa màn đêm sâu thẳm** chính là các chiến dịch lừa đảo **Phishing**, **Smishing**, **Quishing** và **Kỹ nghệ xã hội (Social Engineering)** giả danh nhà trường, ngân hàng, doanh nghiệp tuyển dụng hay cơ quan chức năng.
- **Vỏ tàu hợp kim titan & hộp đen cứu sinh** chính là hệ thống phòng vệ chủ động mà mỗi sinh viên cần tự trang bị: **Trình quản lý mật khẩu, Xác thực đa yếu tố (2FA/MFA & Passkeys), Mã hóa dữ liệu, Tường lửa, Mạng riêng ảo (VPN) và Quy tắc sao lưu 3-2-1**.

Chương 4 giúp người học chuyển dịch tư duy từ *"người dùng thụ động hy vọng mình không bị tấn công"* sang *"kỹ sư vận hành khoang điều áp số chủ động, tỉnh táo và có kỷ luật đạo đức số"*.

---

## 🎨 Dữ liệu gắn trực tiếp vào Card Figma Trang chủ

Khối thông số chuẩn hóa dưới đây được thiết kế để sao chép trực tiếp vào thẻ chương (Chapter Card) trên giao diện Figma của cổng học tập **TinHocPortal**:

```text
Badge: 04
Tầng đại dương: TẦNG 4 • VỰC SÂU
Sinh vật biểu tượng / Trùm: Bạch Tuộc Dumbo 🐙
Tên chương: Chương 4 • An toàn & Bảo mật
Thông số: 5 bài học • 2 bài thực hành • 4.000–6.000m
Mã màu UI chủ đạo (Accent): #10B981 (Abyssal Emerald Teal)
Mã màu nền thẻ (Card Background): #062E2B

Danh sách Bài học:
01 Tam giác bảo mật CIA và các mối đe dọa số (4.400m • 12 phút)
02 Tấn công lừa đảo Phishing và kỹ nghệ xã hội (4.800m • 12 phút)
03 Xác thực đa yếu tố và quản lý mật khẩu an toàn (5.200m • 12 phút)
04 Mã hóa dữ liệu, Tường lửa và Mạng riêng ảo (VPN) (5.600m • 12 phút)
05 Quyền riêng tư, quy tắc sao lưu 3-2-1 và đạo đức số (6.000m • 10 phút)

Danh sách Bài thực hành:
TH-SEC01 Thiết lập lá chắn tài khoản với trình quản lý mật khẩu và 2FA (5.000m • 40 phút)
TH-SEC02 Phân tích tình huống Phishing và lập kế hoạch sao lưu 3-2-1 (6.000m • 45 phút)

Đấu Trùm Chương 4:
quiz-ch4 • Trùm: Bạch Tuộc Dumbo 🐙 • 10/15 câu • 15 phút • Đạt >= 7/10 mở khóa Chương 5
```

---

## 🗺️ Sơ đồ lộ trình lặn Chương 4

```mermaid
flowchart TD
    Start["Bắt đầu Tầng 4: Vực Sâu (4.000m)"] --> L01["Bài 01 (4.400m): Tam giác bảo mật CIA & Malware"]
    L01 --> L02["Bài 02 (4.800m): Tấn công Phishing & Kỹ nghệ xã hội"]
    L02 --> L03["Bài 03 (5.200m): Xác thực đa yếu tố (2FA) & Quản lý mật khẩu"]
    L01 --> P01["TH-SEC01 (5.000m): Thiết lập Password Manager & 2FA"]
    L03 --> P01
    L03 --> L04["Bài 04 (5.600m): Mã hóa dữ liệu, Tường lửa & VPN"]
    L04 --> P01
    L04 --> L05["Bài 05 (6.000m): Quyền riêng tư, Sao lưu 3-2-1 & Đạo đức số"]
    L02 --> P02["TH-SEC02 (6.000m): Điều tra Phishing & Kế hoạch Sao lưu 3-2-1"]
    L04 --> P02
    L05 --> P02
    P01 --> Boss["Đấu Trùm Chương 4: Bạch Tuộc Dumbo (quiz-ch4, đạt >= 7/10)"]
    P02 --> Boss
    Boss --> Next["Mở khóa Chương 5 • Tầng Rãnh Đại Dương (6.000–11.000m)"]
```

---

## 📚 Danh mục học liệu Chương 4

### 1. Hệ thống 5 Bài học lý thuyết & tình huống

| Mã | Tên bài học | Độ sâu | Thời gian đọc | Trọng tâm kiến thức cốt lõi | Liên kết tệp |
| :---: | :--- | :---: | :---: | :--- | :--- |
| **ch4-01** | **Tam giác bảo mật CIA và các mối đe dọa số** | `4.400m` | `12 phút` | Ba trụ cột Confidentiality – Integrity – Availability, mô hình AAA, Asset/Vulnerability/Threat/Risk; phân biệt Virus, Worm, Trojan Horse, Ransomware, Spyware/Keylogger và Adware. | [ch4-01-tam-giac-bao-mat-cia-va-cac-moi-de-doa-so.md](../lessons/ch4-01-tam-giac-bao-mat-cia-va-cac-moi-de-doa-so.md) |
| **ch4-02** | **Tấn công lừa đảo Phishing và kỹ nghệ xã hội** | `4.800m` | `12 phút` | Bản chất Social Engineering; nhận diện Email Phishing, Spear Phishing, Smishing, Vishing/Deepfake, Quishing; bóc tách Typosquatting & Subdomain Spoofing; quy trình 5 điểm kiểm tra an toàn. | [ch4-02-tan-cong-lua-dao-phishing-va-ky-nghe-xa-hoi.md](../lessons/ch4-02-tan-cong-lua-dao-phishing-va-ky-nghe-xa-hoi.md) |
| **ch4-03** | **Xác thực đa yếu tố và quản lý mật khẩu an toàn** | `5.200m` | `12 phút` | Brute-force, Dictionary Attack, Credential Stuffing; thiết kế Passphrase; cơ chế Password Manager; so sánh SMS OTP, App TOTP và Passkeys (FIDO2); lưu Recovery Codes. | [ch4-03-xac-thuc-da-yeu-to-va-quan-ly-mat-khau-an-toan.md](../lessons/ch4-03-xac-thuc-da-yeu-to-va-quan-ly-mat-khau-an-toan.md) |
| **ch4-04** | **Mã hóa dữ liệu, Tường lửa và Mạng riêng ảo (VPN)** | `5.600m` | `12 phút` | Plaintext vs Ciphertext; Mã hóa đối xứng, bất đối xứng & Hàm băm SHA-256 (`Get-FileHash`); Chứng chỉ SSL/TLS, E2EE, BitLocker/FileVault; rủi ro MitM/Evil Twin Wi-Fi công cộng; Firewall & VPN. | [ch4-04-ma-hoa-du-lieu-tuong-lua-va-mang-rieng-ao-vpn.md](../lessons/ch4-04-ma-hoa-du-lieu-tuong-lua-va-mang-rieng-ao-vpn.md) |
| **ch4-05** | **Quyền riêng tư, quy tắc sao lưu 3-2-1 và đạo đức số** | `6.000m` | `10 phút` | Dấu chân số Digital Footprint & giới hạn Incognito; chiến lược sao lưu `3-2-1` kháng Ransomware & ứng phó sự cố; Creative Commons (`BY/NC/ND/SA`) và đạo đức sử dụng AI trong học thuật. | [ch4-05-quyen-rieng-tu-sao-luu-3-2-1-va-dao-duc-so.md](../lessons/ch4-05-quyen-rieng-tu-sao-luu-3-2-1-va-dao-duc-so.md) |

### 2. Hệ thống 2 Bài thực hành nhiệm vụ thám hiểm

| Mã | Tên bài thực hành | Độ sâu | Thời lượng | Bài học liên quan | Sản phẩm đầu ra (Minh chứng nghiệm thu) | Liên kết tệp |
| :---: | :--- | :---: | :---: | :---: | :--- | :--- |
| **TH-SEC01** | **Thiết lập lá chắn tài khoản với trình quản lý mật khẩu và 2FA** | `5.000m` | `40 phút` | `ch4-01`, `ch4-03`, `ch4-04` | Báo cáo kiểm toán rò rỉ email, công thức Master Passphrase, kho mật khẩu Bitwarden/KeePassXC, kích hoạt TOTP 2FA & phương án lưu Recovery Codes, kiểm tra Firewall/BitLocker/SHA-256. | [TH-SEC01.md](../practices/TH-SEC01.md) |
| **TH-SEC02** | **Phân tích tình huống Phishing và lập kế hoạch sao lưu 3-2-1** | `6.000m` | `45 phút` | `ch4-02`, `ch4-04`, `ch4-05` | Biên bản giám định kỹ thuật 5 mẫu Email/SMS/QR tình huống, quy trình ứng phó sự cố và Bản thiết kế + diễn tập khôi phục Sao lưu `3-2-1` cho dữ liệu học kỳ. | [TH-SEC02.md](../practices/TH-SEC02.md) |

---

## 🐙 Đấu Trùm Chương 4 — Thử thách Bạch Tuộc Dumbo (`quiz-ch4`)

Để hoàn tất hành trình tại **Tầng 4 • Vực Sâu (4.000–6.000m)** và mở khóa cánh cổng bước xuống **Chương 5 • Tư duy thuật toán (Tầng Rãnh Đại Dương)**, người học cần vượt qua bài kiểm tra Đấu Trùm cuối chương:

- **Mã bài kiểm tra:** `quiz-ch4` ([ch4-quiz.json](../quizzes/ch4-quiz.json))
- **Trùm bảo vệ cổng:** **Bạch Tuộc Dumbo 🐙** — *Trùm tầng Vực Sâu • 4.000–6.000m*
- **Cấu trúc đề thi:** **10 câu trắc nghiệm** rút từ ngân hàng **15 câu hỏi chuẩn hóa** (`Q-CH4-01`..`Q-CH4-15`), phủ đều 5 bài học `ch4-01`..`ch4-05`.
- **Thời gian làm bài:** **15 phút** (được phép làm lại không giới hạn số lần).
- **Cơ chế chiến đấu:** Trùm có `100 HP` (mỗi câu đúng gây `10 sát thương`), tàu lặn mang `3 bình oxy`.
- **Điều kiện qua cổng:** Đạt tối thiểu **7/10 điểm** để đánh bại **Bạch Tuộc Dumbo 🐙** và tự động mở khóa **Chương 5 (`ch5`)**.

---

## 🎯 Chuẩn đầu ra Chương 4 (Learning Outcomes)

Sau khi hoàn thành trọn vẹn 5 bài học (tổng thời gian đọc 58 phút), 2 nhiệm vụ thực hành (85 phút) và Đấu Trùm Chương 4 tại Tầng Vực Sâu, người học đạt được các năng lực thực tiễn:
1. **Nhận diện rủi ro & mã độc:** Phân tích sự cố theo Tam giác bảo mật **CIA**, mô hình **AAA** và phân biệt rõ cơ chế hoạt động của Virus, Worm, Trojan, Ransomware, Spyware/Keylogger, Adware.
2. **Miễn nhiễm trước bẫy lừa đảo:** Giải mã các đòn thao túng tâm lý **Social Engineering**, đọc chuẩn tên miền gốc để vạch trần **Typosquatting / Subdomain Spoofing** và thực thi quy trình 5 điểm kiểm tra an toàn.
3. **Quản trị định danh vững chắc:** Chấm dứt rủi ro **Credential Stuffing** bằng **Passphrase**, **Trình quản lý mật khẩu** và **Xác thực đa yếu tố (TOTP / Passkeys)** kèm quy trình giữ mã dự phòng.
4. **Bảo vệ kết nối & thiết bị:** Vận dụng đúng **Mã hóa dữ liệu**, **Hàm băm SHA-256**, **BitLocker/FileVault**, **Tường lửa (Firewall)** và **Mạng riêng ảo (VPN)** khi học tập, làm việc di động.
5. **Chủ động phục hồi & chuẩn mực đạo đức số:** Vận hành kiến trúc sao lưu **3-2-1** kháng Ransomware, quản lý dấu chân số, tuân thủ giấy phép **Creative Commons** và giữ gìn liêm chính học thuật khi sử dụng AI.

> [!IMPORTANT]
> **Nguyên tắc an toàn thực hành Chương 4:** Không bao giờ tải thử mã độc thật hoặc truy cập trực tiếp đường dẫn lừa đảo trên máy tính cá nhân, và luôn che mờ (`Redact/Blur`) mật khẩu thật, mã QR thiết lập 2FA cùng mã khôi phục dự phòng trong mọi ảnh chụp màn hình nộp bài!
