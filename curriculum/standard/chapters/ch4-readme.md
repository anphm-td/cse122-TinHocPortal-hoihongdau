# Chương 4 • An toàn & Bảo mật

> **Học phần CSE122: Tin học đại cương qua thực hành**  
> **Chủ đề:** An toàn thông tin cá nhân, bảo mật dữ liệu và đạo đức số  
> **Thời lượng khuyến nghị:** 6 bài học lý thuyết (72 phút đọc) • 3 bài thực hành (130 phút) • 1 bài kiểm tra cuối chương (15 phút)

---

## Tổng quan Chương 4

Trong môi trường đại học và làm việc số hóa hiện đại, mọi hoạt động học tập, giao tiếp, lưu trữ tài liệu và giao dịch tài chính đều gắn liền với tài khoản trực tuyến và kết nối mạng. Sự gia tăng nhanh chóng của các cuộc tấn công tự động nhắm vào mật khẩu yếu, chiến dịch lừa đảo tinh vi (**Phishing / Social Engineering**), mã độc tống tiền (**Ransomware**), nghe lén trên mạng Wi-Fi công cộng (**MitM / Evil Twin**) và rủi ro rò rỉ dữ liệu cá nhân đòi hỏi sinh viên phải được trang bị năng lực tự bảo vệ bài bản.

Chương 4 cung cấp nền tảng lý thuyết và kỹ năng thực hành cốt lõi về an toàn thông tin cho người dùng cuối, giúp sinh viên chuyển dịch từ trạng thái *"sử dụng thụ động, thiếu cảnh giác"* sang *"chủ động phòng vệ theo chiều sâu, quản trị định danh an toàn và tuân thủ chuẩn mực đạo đức số"*:
- Nắm vững **Tam giác bảo mật CIA**, mô hình **AAA** và cơ chế của các dòng phần mềm độc hại phổ biến.
- Nhận diện, phân tích kỹ thuật các biến thể **Phishing / Smishing / Vishing / Quishing** và thủ thuật giả mạo tên miền.
- Triển khai thực tế **Passphrase**, **Trình quản lý mật khẩu (Password Manager)**, **Xác thực đa yếu tố (TOTP / Passkeys)** và quản lý **Mã khôi phục dự phòng**.
- Vận dụng đúng **Mã hóa dữ liệu**, **Hàm băm SHA-256**, **Chứng chỉ số SSL/TLS**, **Tường lửa (Firewall)** và **Mạng riêng ảo (VPN)**.
- Xây dựng chiến lược **Sao lưu 3-2-1** chống mất dữ liệu & Ransomware, quản lý **Dấu chân số**, tuân thủ giấy phép **Creative Commons** và thực hành liêm chính học thuật khi sử dụng Trí tuệ nhân tạo (AI).
- Vận dụng **An toàn dữ liệu AI & Đạo đức số doanh nghiệp**: phân loại dữ liệu 4 cấp (`Public`/`Internal`/`Confidential`/`Restricted-PII`), ẩn danh PII theo **Nghị định 13/2023/NĐ-CP** trước khi dùng AI, phòng tránh **Shadow AI**, **Prompt Injection**, rủi ro Macro `.xlsm`, và kiểm định **Thiên kiến dữ liệu AI (Sampling Bias / OOD)**.

---

## Sơ đồ lộ trình học tập Chương 4

```mermaid
flowchart TD
    Start["Bắt đầu Chương 4: An toàn & Bảo mật"] --> L01["Bài 01: Tam giác bảo mật CIA & Malware"]
    L01 --> L02["Bài 02: Tấn công Phishing & Kỹ nghệ xã hội"]
    L02 --> L03["Bài 03: Xác thực đa yếu tố (2FA) & Quản lý mật khẩu"]
    L01 --> P01["TH-SEC01: Thiết lập Password Manager & 2FA"]
    L03 --> P01
    L03 --> L04["Bài 04: Mã hóa dữ liệu, Tường lửa & VPN"]
    L04 --> P01
    L04 --> L05["Bài 05: Quyền riêng tư, Sao lưu 3-2-1 & Đạo đức số"]
    L05 --> L06["Bài 06: An toàn dữ liệu AI & Đạo đức số doanh nghiệp"]
    L02 --> P02["TH-SEC02: Phân tích Phishing & Kế hoạch Sao lưu 3-2-1"]
    L04 --> P02
    L05 --> P02
    L06 --> P03["TH-SEC03: Phân loại dữ liệu 4 cấp, Ẩn danh PII & Kiểm định Shadow AI"]
    P01 --> Exam["Kiểm tra cuối chương 4 (quiz-ch4, đạt >= 7/10)"]
    P02 --> Exam
    P03 --> Exam
    Exam --> Next["Đủ điều kiện chuyển tiếp sang Chương 5: Tư duy thuật toán"]
```

---

## Danh mục học liệu Chương 4

### 1. Hệ thống 6 Bài học lý thuyết & tình huống

| Mã | Tên bài học | Thời gian đọc | Trọng tâm kiến thức cốt lõi | Liên kết tệp |
| :---: | :--- | :---: | :--- | :--- |
| **ch4-01** | **Tam giác bảo mật CIA và các mối đe dọa số** | `12 phút` | Ba trụ cột Confidentiality – Integrity – Availability, mô hình AAA, Asset/Vulnerability/Threat/Risk; phân biệt Virus, Worm, Trojan Horse, Ransomware, Spyware/Keylogger và Adware. | [ch4-01-tam-giac-bao-mat-cia-va-cac-moi-de-doa-so.md](../lessons/ch4-01-tam-giac-bao-mat-cia-va-cac-moi-de-doa-so.md) |
| **ch4-02** | **Tấn công lừa đảo Phishing và kỹ nghệ xã hội** | `12 phút` | Bản chất Social Engineering; nhận diện Email Phishing, Spear Phishing, Smishing, Vishing/Deepfake, Quishing; bóc tách Typosquatting & Subdomain Spoofing; quy trình 5 điểm kiểm tra an toàn. | [ch4-02-tan-cong-lua-dao-phishing-va-ky-nghe-xa-hoi.md](../lessons/ch4-02-tan-cong-lua-dao-phishing-va-ky-nghe-xa-hoi.md) |
| **ch4-03** | **Xác thực đa yếu tố và quản lý mật khẩu an toàn** | `12 phút` | Brute-force, Dictionary Attack, Credential Stuffing; thiết kế Passphrase; cơ chế Password Manager; so sánh SMS OTP, App TOTP và Passkeys (FIDO2); lưu Recovery Codes. | [ch4-03-xac-thuc-da-yeu-to-va-quan-ly-mat-khau-an-toan.md](../lessons/ch4-03-xac-thuc-da-yeu-to-va-quan-ly-mat-khau-an-toan.md) |
| **ch4-04** | **Mã hóa dữ liệu, Tường lửa và Mạng riêng ảo (VPN)** | `12 phút` | Plaintext vs Ciphertext; Mã hóa đối xứng, bất đối xứng & Hàm băm SHA-256 (`Get-FileHash`); Chứng chỉ SSL/TLS, E2EE, BitLocker/FileVault; rủi ro MitM/Evil Twin Wi-Fi công cộng; Firewall & VPN. | [ch4-04-ma-hoa-du-lieu-tuong-lua-va-mang-rieng-ao-vpn.md](../lessons/ch4-04-ma-hoa-du-lieu-tuong-lua-va-mang-rieng-ao-vpn.md) |
| **ch4-05** | **Quyền riêng tư, quy tắc sao lưu 3-2-1 và đạo đức số** | `10 phút` | Dấu chân số Digital Footprint & giới hạn Incognito; chiến lược sao lưu `3-2-1` kháng Ransomware & ứng phó sự cố; Creative Commons (`BY/NC/ND/SA`) và đạo đức sử dụng AI trong học thuật. | [ch4-05-quyen-rieng-tu-sao-luu-3-2-1-va-dao-duc-so.md](../lessons/ch4-05-quyen-rieng-tu-sao-luu-3-2-1-va-dao-duc-so.md) |
| **ch4-06** | **An toàn dữ liệu AI và đạo đức số doanh nghiệp** | `14 phút` | Phân loại dữ liệu 4 cấp (`Public`/`Internal`/`Confidential`/`Restricted-PII`), ẩn danh PII theo Nghị định `13/2023/NĐ-CP`, Consumer Free AI vs Enterprise (`Zero Data Retention`), Shadow AI, Prompt Injection, rủi ro Macro `.xlsm` và kiểm định thiên kiến AI (OOD). | [ch4-06-an-toan-du-lieu-ai-va-dao-duc-so-doanh-nghiep.md](../lessons/ch4-06-an-toan-du-lieu-ai-va-dao-duc-so-doanh-nghiep.md) |

### 2. Hệ thống 3 Bài thực hành

| Mã | Tên bài thực hành | Thời lượng | Bài học liên quan | Sản phẩm đầu ra (Minh chứng nghiệm thu) | Liên kết tệp |
| :---: | :--- | :---: | :---: | :--- | :--- |
| **TH-SEC01** | **Thiết lập lá chắn tài khoản với trình quản lý mật khẩu và 2FA** | `40 phút` | `ch4-01`, `ch4-03`, `ch4-04` | Báo cáo kiểm toán rò rỉ email, công thức Master Passphrase, kho mật khẩu Bitwarden/KeePassXC, kích hoạt TOTP 2FA & phương án lưu Recovery Codes, kiểm tra Firewall/BitLocker/SHA-256. | [TH-SEC01.md](../practices/TH-SEC01.md) |
| **TH-SEC02** | **Phân tích tình huống Phishing và lập kế hoạch sao lưu 3-2-1** | `45 phút` | `ch4-02`, `ch4-04`, `ch4-05` | Biên bản giám định kỹ thuật 5 mẫu Email/SMS/QR tình huống, quy trình ứng phó sự cố và Bản thiết kế + diễn tập khôi phục Sao lưu `3-2-1` cho dữ liệu học kỳ. | [TH-SEC02.md](../practices/TH-SEC02.md) |
| **TH-SEC03** | **Phân loại dữ liệu 4 cấp, ẩn danh PII trước khi dùng AI & kiểm định Shadow AI** | `45 phút` | `ch4-06` (liên kết `ch4-05`) | Bảng phân loại 10 tài liệu doanh nghiệp theo 4 cấp độ nhạy cảm, bộ dữ liệu khách hàng/bảng lương đã ẩn danh PII kèm prompt an toàn và Bảng kiểm an toàn Shadow AI + Macro `.xlsm`. | [TH-SEC03.md](../practices/TH-SEC03.md) |

---

## Quy định Kiểm tra cuối Chương 4 (`quiz-ch4`)

Để hoàn tất Chương 4 và đủ điều kiện chuyển sang **Chương 5 • Tư duy thuật toán**, sinh viên phải hoàn thành bài kiểm tra trắc nghiệm cuối chương:

- **Mã bài kiểm tra:** `quiz-ch4` ([ch4-quiz.json](../quizzes/ch4-quiz.json))
- **Hình thức & cấu trúc:** **10 câu hỏi trắc nghiệm** trích xuất từ ngân hàng **18 câu hỏi chuẩn hóa** (`Q-CH4-01`..`Q-CH4-18`), bao quát đầy đủ nội dung 6 bài học `ch4-01`..`ch4-06`.
- **Thời gian làm bài:** **15 phút** (cho phép thực hiện lại không giới hạn để củng cố kiến thức).
- **Ngưỡng đạt yêu cầu:** Tối thiểu **7/10 điểm** (70%) để ghi nhận hoàn thành Chương 4 và mở khóa **Chương 5 (`ch5`)**.

---

## Chuẩn đầu ra Chương 4 (Learning Outcomes)

Sau khi hoàn thành trọn vẹn 6 bài học (72 phút đọc), 3 bài thực hành (130 phút) và bài kiểm tra cuối Chương 4, sinh viên đạt được các năng lực thực tiễn sau:
1. **Nhận diện rủi ro & mã độc:** Phân tích sự cố theo Tam giác bảo mật **CIA**, mô hình **AAA** và phân biệt rõ cơ chế hoạt động của Virus, Worm, Trojan, Ransomware, Spyware/Keylogger, Adware.
2. **Phòng tránh lừa đảo trực tuyến:** Giải mã các đòn thao túng tâm lý **Social Engineering**, đọc chuẩn tên miền gốc để phát hiện **Typosquatting / Subdomain Spoofing** và thực thi quy trình 5 điểm kiểm tra an toàn.
3. **Quản trị định danh an toàn:** Loại bỏ rủi ro **Credential Stuffing** bằng **Passphrase**, **Trình quản lý mật khẩu** và **Xác thực đa yếu tố (TOTP / Passkeys)** kèm quy trình lưu trữ mã dự phòng.
4. **Bảo vệ kết nối & thiết bị:** Vận dụng đúng **Mã hóa dữ liệu**, **Hàm băm SHA-256**, **BitLocker/FileVault**, **Tường lửa (Firewall)** và **Mạng riêng ảo (VPN)** trong học tập và làm việc di động.
5. **Chủ động phục hồi & tuân thủ đạo đức số:** Vận hành kiến trúc sao lưu **3-2-1** kháng Ransomware, quản lý dấu chân số, tuân thủ giấy phép **Creative Commons** và giữ gìn liêm chính học thuật khi sử dụng AI.
6. **An toàn dữ liệu AI & kiểm định thiên kiến:** Phân loại dữ liệu 4 cấp, ẩn danh PII tuân thủ **Nghị định 13/2023/NĐ-CP**, nhận diện rủi ro **Shadow AI / Prompt Injection / Macro `.xlsm`** và đặt chốt kiểm duyệt con người trước giới hạn thiên kiến/OOD của mô hình AI.

> [!IMPORTANT]
> **Nguyên tắc an toàn thực hành Chương 4:** Không bao giờ tải thử mã độc thật hoặc truy cập trực tiếp đường dẫn lừa đảo trên máy tính cá nhân, và luôn che mờ (`Redact/Blur`) mật khẩu thật, mã QR thiết lập 2FA cùng mã khôi phục dự phòng trong mọi ảnh chụp màn hình nộp bài!
