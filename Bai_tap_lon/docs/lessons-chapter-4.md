# GIÁO ÁN & NỘI DUNG BÀI GIẢNG CHƯƠNG 4 – TIN HỌC ĐẠI CƯƠNG (CSE122)

- **Hệ thống:** TinHocPortal – Chủ đề *Khám phá 5 Tầng Đại Dương*
- **Chương 4:** An toàn & Bảo mật thông tin
- **Tầng đại dương:** 🛡️ **Tầng Vực Thẳm (Abyssal Zone: `4.000m – 6.000m`)**
- **Trùm cuối tầng:** 🐟 **Cá Răng Nanh Vực Thẳm (Abyssal Fangtooth)** — *loài săn mồi trong bóng tối áp suất cao tượng trưng cho các mối đe dọa an ninh mạng*
- **Tổng thời lượng:** 5 bài giảng + 1 Trận Đấu Boss (20 câu, `> 40%` qua Chương 5)

---

## BÀI 1 (`C4-B1` • `4.000m – 4.400m` • 10 phút)
### Nguyên lý An toàn thông tin (Bộ ba CIA) & Bảo vệ dữ liệu cá nhân

#### 1. Mục tiêu bài học
- Hiểu 3 trụ cột cốt lõi của An toàn thông tin: **C – Confidentiality (Bí mật)**, **I – Integrity (Toàn vẹn)**, **A – Availability (Sẵn sàng)**.
- Biết những thông tin cá nhân nào tuyệt đối không công khai lên mạng xã hội (CCCD, số tài khoản, mã OTP, ảnh thẻ sinh viên có mã vạch).

#### 2. Nội dung lý thuyết trọng tâm
| Trụ cột CIA | Ý nghĩa dễ hiểu | Ví dụ vi phạm |
| :--- | :--- | :--- |
| **Bí mật (Confidentiality)** | Chỉ người có quyền mới được xem dữ liệu | Bị lộ mật khẩu email hoặc lộ ảnh CCCD |
| **Toàn vẹn (Integrity)** | Dữ liệu không bị sửa đổi trái phép trên đường truyền | Bảng điểm bị kẻ xấu xâm nhập sửa số |
| **Sẵn sàng (Availability)** | Hệ thống luôn hoạt động khi người dùng cần | Trang đăng ký tín chỉ bị tấn công DDoS gây sập |

---

## BÀI 2 (`C4-B2` • `4.400m – 4.800m` • 12 phút)
### Mật khẩu mạnh & Xác thực hai yếu tố (2FA)

#### 1. Mục tiêu bài học
- Tự tạo được mật khẩu mạnh khó bị dò đoán bằng công cụ tự động.
- Hiểu cơ chế và biết bật **Xác thực 2 yếu tố (2FA)** cho Gmail, Facebook, GitHub.

#### 2. Nội dung lý thuyết trọng tâm
1. **Tiêu chuẩn mật khẩu mạnh:**
   - Độ dài tối thiểu **12 ký tự** (kết hợp Chữ HOA + chữ thường + số + ký tự đặc biệt `!@#$`).
   - **Không dùng:** `123456`, ngày sinh, số điện thoại, tên người yêu, và **không dùng chung 1 mật khẩu cho mọi tài khoản**.
   - *Mẹo tạo mật khẩu vừa mạnh vừa dễ nhớ (Passphrase):* Biến 1 câu thành mật khẩu, VD: `"Tôi học lớp CSE122 năm 2026!"` → `Thl@CSE122#2026!`.
2. **Xác thực 2 yếu tố (2FA – Two-Factor Authentication):**
   - Kết hợp **2 lớp khóa**: (1) *Thứ bạn biết* (Mật khẩu) + (2) *Thứ bạn có* (Mã OTP gửi về ứng dụng Authenticator/điện thoại).
   - Ngay cả khi kẻ gian đánh cắp được mật khẩu, vẫn không thể đăng nhập nếu thiếu mã 2FA.

---

## BÀI 3 (`C4-B3` • `4.800m – 5.200m` • 12 phút)
### Nhận diện Lừa đảo trực tuyến (Phishing) & Kỹ nghệ xã hội (Social Engineering)

#### 1. Mục tiêu bài học
- Nhận diện ngay 5 dấu hiệu của email/tin nhắn lừa đảo **Phishing**.
- Biết cách xử lý khi nhận link lạ giả mạo ngân hàng, nhà trường hoặc người thân vay tiền.

#### 2. 5 dấu hiệu đỏ của bẫy Phishing
1. **Tạo áp lực khẩn cấp:** *"Tài khoản sẽ bị khóa trong 30 phút nếu không xác minh ngay!"*
2. **Tên miền giả mạo tinh vi:** `vietcombank-xacminh.xyz` hoặc `g00gle-login.com` (thay chữ `o` bằng số `0`).
3. **Yêu cầu nhập mật khẩu / mã OTP** qua đường link lạ gửi qua SMS/Zalo/Email.
4. **Đính kèm file `.exe`, `.scr`, `.zip` lạ** mời tải "danh sách nhận học bổng" hoặc "hóa đơn phạt nguội".
5. **Chính tả lủng củng hoặc địa chỉ người gửi không khớp tên tổ chức.**

---

## BÀI 4 (`C4-B4` • `5.200m – 5.600m` • 12 phút)
### Các loại Mã độc (Malware) & Tường lửa (Firewall)

#### 1. Mục tiêu bài học
- Phân biệt được **Virus**, **Trojan**, **Ransomware (Mã độc tống tiền)** và **Spyware**.
- Hiểu vai trò của **Tường lửa (Firewall)** và phần mềm diệt virus (Windows Defender).

#### 2. Bảng phân biệt nhanh Mã độc hay gặp
| Loại mã độc | Cách hoạt động | Hậu quả chính |
| :--- | :--- | :--- |
| **Virus** | Tự nhân bản bằng cách bám vào tệp tin thực thi | Làm hỏng tệp, chậm máy |
| **Trojan (Ngựa thành Troy)** | Giả dạng phần mềm crack / game miễn phí để lừa người dùng cài đặt | Mở cửa sau cho tin tặc điều khiển máy |
| **Ransomware** | **Mã hóa toàn bộ dữ liệu ổ cứng** rồi đòi tiền chuộc | Mất sạch tài liệu nếu không có bản Backup |
| **Spyware** | Theo dõi ngầm thao tác gõ phím (Keylogger) | Đánh cắp mật khẩu, thông tin thẻ |

- **Tường lửa (Firewall):** Ví như *chốt bảo vệ cổng* kiểm soát và chặn các kết nối mạng trái phép ra/vào máy tính.

---

## BÀI 5 (`C4-B5` • `5.600m – 6.000m` • 10 phút)
### An toàn Wi-Fi công cộng, Quy tắc số & Chuẩn bị Đấu Boss Chương 4

#### 1. Mục tiêu bài học
- Biết nguyên tắc an toàn khi dùng Wi-Fi miễn phí ở quán cà phê / sân bay (không đăng nhập ngân hàng trên Wi-Fi mở, ưu tiên 4G/5G hoặc VPN, luôn kiểm tra `HTTPS`).
- Tôn trọng bản quyền phần mềm và ứng xử văn minh trên không gian mạng (Luật An ninh mạng).

#### 2. Tổng kết Chương 4 & Thể lệ Đấu Boss
- **Trùm cuối:** 🐟 **Cá Răng Nanh Vực Thẳm (Abyssal Fangtooth)** — Tầng Vực Thẳm (`4.000m – 6.000m`).
- **Điều kiện qua Chương 5:** Đạt **> 40%** (`≥ 9/20` câu) để mở khóa rãnh sâu nhất hành tinh: **Chương 5 – Rãnh Đại Dương Mariana**.
