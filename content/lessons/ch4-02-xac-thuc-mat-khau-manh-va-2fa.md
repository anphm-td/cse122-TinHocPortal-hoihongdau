---
id: ch4-02
chapterId: ch4
order: 2
title: Xác thực, Mật khẩu mạnh & Bảo mật 2 lớp (2FA)
shortTitle: Xác thực, Mật khẩu & 2FA
summary: Nắm vững 3 nhân tố xác thực, tiêu chuẩn tạo mật khẩu mạnh (passphrase), trình quản lý mật khẩu và cơ chế bảo mật 2 lớp (2FA/MFA) cùng Passkey.
status: published
badge: Bài học
badgeVariant: info
tags: [Xác thực, Mật khẩu mạnh, 2FA, MFA, Passkey]
videoUrl: ""
videoCaption: "Video • Mật khẩu mạnh, 2FA & Passkey"
videoDuration: "13:15"
practiceId: TH-SEC01
rememberTitle: Ghi nhớ
rememberText: "Cụm mật khẩu dài (tối thiểu 12–16 ký tự), duy nhất cho từng dịch vụ và kết hợp 2FA bằng ứng dụng xác thực (TOTP) hoặc Passkey giúp ngăn chặn hầu hết các cuộc tấn công chiếm đoạt tài khoản."
---

# Xác thực, Mật khẩu mạnh & Bảo mật 2 lớp (2FA)

## Mục tiêu bài học

Trong môi trường áp suất cao của **Tầng Vực Sâu (4.000–6.000m)**, mỗi tài khoản số (email sinh viên, cổng học tập, ngân hàng, lưu trữ đám mây) giống như một khoang kín áp. Nếu cánh cửa xác thực lỏng lẻo, toàn bộ dữ liệu bên trong sẽ bị xâm nhập. Sau bài học này, sinh viên có thể:

- Phân loại chính xác **3 nhân tố xác thực** và phân biệt xác thực 1 nhân tố với **2FA / MFA**.
- Thiết kế được **mật khẩu mạnh / cụm mật khẩu (passphrase)** đáp ứng khuyến nghị an toàn hiện đại (NIST SP 800-63B) và hiểu vai trò của **Trình quản lý mật khẩu**.
- So sánh được ưu nhược điểm giữa các phương thức 2FA (SMS OTP, ứng dụng TOTP, khóa bảo mật phần cứng và **Passkey**).

## 1. Ba nhân tố xác thực (Authentication Factors)

Để chứng minh danh tính với hệ thống, người dùng sử dụng một hoặc nhiều bằng chứng thuộc **3 nhóm nhân tố xác thực** độc lập:

| Nhóm nhân tố | Bản chất | Ví dụ phổ biến | Rủi ro đặc trưng |
| --- | --- | --- | --- |
| **Tri thức (Knowledge)** | *Thứ bạn biết* | Mật khẩu, mã PIN, hình vẽ mở khóa, câu hỏi bảo mật. | Dễ bị lộ qua Phishing, dùng lại mật khẩu (Credential Stuffing), đoán mò. |
| **Sở hữu (Possession)** | *Thứ bạn có* | Điện thoại cài ứng dụng tạo mã TOTP, SIM nhận SMS OTP, thẻ thông minh, khóa USB bảo mật (YubiKey). | Mất thiết bị, bị chiếm đoạt SIM (SIM Swapping) đối với SMS. |
| **Sinh trắc học (Inherence)** | *Đặc điểm thuộc về bạn* | Vân tay (Touch ID), nhận diện khuôn mặt (Face ID), quét mống mắt, giọng nói. | Không thể "đổi mật khẩu" sinh trắc học nếu mẫu dữ liệu bị rò rỉ; phụ thuộc chất lượng cảm biến. |

**Xác thực 2 lớp (2FA — Two-Factor Authentication)** hay tổng quát hơn là **Xác thực đa yếu tố (MFA — Multi-Factor Authentication)** yêu cầu kết hợp ít nhất **2 nhân tố thuộc 2 nhóm khác nhau** (ví dụ: *Mật khẩu* [Tri thức] + *Mã TOTP trên điện thoại* [Sở hữu]). Nếu một hệ thống đòi bạn nhập *Mật khẩu* rồi trả lời thêm *Câu hỏi bảo mật*, đó **không phải 2FA** vì cả hai đều thuộc nhóm *Tri thức*.

## 2. Mật khẩu mạnh, Cụm mật khẩu & Trình quản lý mật khẩu

Với sức mạnh tính toán của GPU hiện đại, kẻ tấn công có thể thử hàng tỷ tổ hợp mật khẩu mỗi giây nếu đánh cắp được cơ sở dữ liệu băm yếu. Theo khuyến nghị hiện đại (NIST SP 800-63B), **độ dài** quan trọng hơn nhiều so với việc tạo chuỗi ngắn nhưng rối mắt.

- **Độ dài tối thiểu 12–16 ký tự:** Mỗi ký tự tăng thêm làm số tổ hợp (độ phức tạp — *entropy*) tăng theo hàm mũ.
- **Sử dụng Cụm mật khẩu (Passphrase):** Ghép 4–5 từ ngẫu nhiên không liên quan nhau kèm chữ hoa, số hoặc ký tự phân tách (ví dụ: `Bachtuoc-VucSau#2026!Sanho`). Cách này vừa dài (> 20 ký tự), khó bị dò tự động, vừa dễ nhớ hơn chuỗi ngắn kiểu `P@ssw0rd!`.
- **Duy nhất cho từng dịch vụ:** Tuyệt đối không dùng chung một mật khẩu cho email trường, mạng xã hội và tài khoản ngân hàng. Nếu một diễn đàn nhỏ bị rò rỉ dữ liệu, kẻ xấu sẽ dùng kỹ thuật **Credential Stuffing** để thử cặp tài khoản đó trên các dịch vụ quan trọng hơn.
- **Trình quản lý mật khẩu (Password Manager):** Công cụ như **Bitwarden**, **KeePassXC** hoặc **1Password** lưu toàn bộ mật khẩu trong một "két sắt" được mã hóa cục bộ/đầu cuối (Zero-Knowledge). Bạn chỉ cần ghi nhớ **1 Mật khẩu chính (Master Password)** thật mạnh và bật 2FA cho két sắt; phần còn lại trình quản lý sẽ tự tạo chuỗi ngẫu nhiên 16–24 ký tự và tự động điền đúng tên miền (giúp tránh trang web giả mạo).

## 3. So sánh các phương thức 2FA và xu hướng Passkey

Không phải mọi hình thức 2FA đều có mức độ an toàn như nhau:

| Phương thức 2FA / Đăng nhập | Cách hoạt động | Ưu điểm | Hạn chế & Rủi ro |
| --- | --- | --- | --- |
| **SMS OTP / Email OTP** | Hệ thống gửi mã 6 chữ số qua tin nhắn SMS hoặc email. | Dễ dùng, không cần cài thêm ứng dụng. | Dễ bị tấn công hoán đổi SIM (SIM Swapping), bị nghe lén hoặc lừa nhập vào trang Phishing. |
| **Ứng dụng xác thực (TOTP)** | Ứng dụng (Google Authenticator, Microsoft Authenticator, Ente Auth) sinh mã 6 số đổi mới mỗi 30 giây theo thời gian. | Hoạt động ngoại tuyến, không phụ thuộc sóng di động, chống SIM Swapping. | Vẫn có nguy cơ bị lừa nhập mã trên trang giả mạo thời gian thực; cần sao lưu mã khôi phục (Backup Codes). |
| **Khóa bảo mật phần cứng & Passkey (FIDO2 / WebAuthn)** | Sử dụng cặp khóa mật mã bất đối xứng gắn chặt với thiết bị/khóa USB và tên miền website chính chủ. | **Chống Phishing hiệu quả nhất** vì trình duyệt tự kiểm tra tên miền trước khi ký xác thực; thao tác nhanh bằng vân tay/PIN thiết bị. | Cần thiết bị hoặc hệ điều hành hỗ trợ hiện đại; nên thiết lập tối thiểu 2 Passkey/phương án dự phòng. |

**Lưu ý khi bật 2FA:** Luôn tải xuống hoặc ghi chép **Mã khôi phục dự phòng (Recovery / Backup Codes)** và cất giữ ở nơi an toàn ngoài điện thoại (ví dụ: in ra giấy cất riêng hoặc lưu trong két quản lý mật khẩu) để không bị khóa vĩnh viễn tài khoản nếu mất điện thoại.

## Lỗi thường gặp & Cách khắc phục

- **Dùng thông tin cá nhân dễ đoán trong mật khẩu:** Ngày sinh, mã số sinh viên, số điện thoại hay tên thú cưng là những mục đầu tiên nằm trong từ điển tấn công (Dictionary Attack). Hãy chuyển sang cụm từ ngẫu nhiên hoặc mật khẩu sinh tự động từ Password Manager.
- **Bật 2FA nhưng quên lưu mã khôi phục (Backup Codes):** Khi đổi điện thoại hoặc reset máy, sinh viên thường mất quyền truy cập email trường hoặc GitHub. Khắc phục bằng cách lưu Backup Codes ngay tại bước kích hoạt và bật đồng bộ mã hóa cho ứng dụng xác thực.
- **Lưu mật khẩu trong tệp văn bản thuần (`passwords.txt` trên Desktop) hoặc tin nhắn chat:** Bất kỳ ai hoặc mã độc đánh cắp tệp nào truy cập máy đều đọc được ngay. Hãy chuyển sang trình quản lý mật khẩu có mã hóa mạnh.

## Tự kiểm tra nhanh

1. Nếu bạn đăng nhập bằng **Vân tay** kết hợp **Nhận diện khuôn mặt**, đây có được coi là 2FA đúng nghĩa không? Vì sao? *(Gợi ý: Không, vì cả hai đều thuộc cùng một nhóm nhân tố Sinh trắc học.)*
2. Giữa hai mật khẩu `Ab3$kL9!` (8 ký tự) và `RanhDaiDuong-4829-SanHoXanh` (27 ký tự), mật khẩu nào chống tấn công Brute Force tốt hơn? *(Gợi ý: Cụm mật khẩu dài 27 ký tự có không gian tìm kiếm lớn hơn gấp nhiều bậc.)*
3. Tại sao ứng dụng xác thực TOTP được khuyến nghị cao hơn SMS OTP, và tại sao Passkey lại vượt trội hơn cả TOTP về khả năng chống Phishing? *(Gợi ý: TOTP không phụ thuộc nhà mạng/SIM; Passkey ràng buộc mật mã theo đúng tên miền thật.)*
4. Hãy liên hệ với bài thực hành **TH-SEC01** để kiểm toán lại độ mạnh mật khẩu của chính bạn và xây dựng quy trình 2FA an toàn.
