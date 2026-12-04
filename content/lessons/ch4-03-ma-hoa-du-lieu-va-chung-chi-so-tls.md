---
id: ch4-03
chapterId: ch4
order: 3
title: "Mã hóa dữ liệu, Hàm băm & Chứng chỉ số SSL/TLS"
shortTitle: Mã hóa, Hàm băm & SSL/TLS
summary: Phân biệt mã hóa đối xứng, mã hóa bất đối xứng và hàm băm mật mã; hiểu cơ chế hoạt động của HTTPS, chứng chỉ số SSL/TLS và kiểm tra toàn vẹn tệp bằng SHA-256.
status: published
badge: Bài học
badgeVariant: info
tags: [Mã hóa, AES, RSA, SHA-256, SSL/TLS, HTTPS]
videoUrl: ""
videoCaption: "Video • Mã hóa dữ liệu, SHA-256 & HTTPS/TLS"
videoDuration: "14:20"
practiceId: TH-SEC01
rememberTitle: Ghi nhớ
rememberText: "Mã hóa có thể giải mã khi có khóa (bảo vệ Tính bảo mật — Confidentiality), còn Hàm băm (như SHA-256) là phép biến đổi một chiều không giải mã được (bảo vệ Tính toàn vẹn — Integrity)."
---

# Mã hóa dữ liệu, Hàm băm & Chứng chỉ số SSL/TLS

## Mục tiêu bài học

Khi dữ liệu di chuyển qua hàng nghìn nút mạng dưới đáy **Tầng Vực Sâu (4.000–6.000m)**, mật mã học đóng vai trò lớp vỏ chịu áp suất giúp thông tin không bị đọc trộm hay đánh tráo. Sau bài học này, sinh viên có thể:

- Phân biệt rõ **Mã hóa đối xứng (Symmetric)**, **Mã hóa bất đối xứng (Asymmetric)** và **Hàm băm mật mã (Cryptographic Hash Function)**.
- Giải thích cơ chế phối hợp của **Chứng chỉ số (Digital Certificate)**, **Tổ chức cấp chứng chỉ (CA)** và giao thức **HTTPS (SSL/TLS)**.
- Thực hành kiểm tra chứng chỉ HTTPS trên trình duyệt và xác minh tính toàn vẹn tệp tải về bằng mã băm **SHA-256**.

## 1. Mã hóa đối xứng, Mã hóa bất đối xứng và Hàm băm

Mật mã học hiện đại sử dụng 3 công cụ nền tảng với mục đích hoàn toàn khác nhau:

| Tiêu chí so sánh | Mã hóa đối xứng (Symmetric) | Mã hóa bất đối xứng (Asymmetric / Public-Key) | Hàm băm mật mã (Hash Function) |
| --- | --- | --- | --- |
| **Cơ chế khóa** | Dùng **1 khóa bí mật duy nhất** cho cả mã hóa và giải mã. | Dùng **1 cặp khóa** liên kết toán học: **Khóa công khai (Public Key)** và **Khóa bí mật (Private Key)**. | **Không dùng khóa** (biến đổi dữ liệu đầu vào bất kỳ thành chuỗi đầu ra có độ dài cố định). |
| **Tính đảo ngược** | Có thể giải mã khi có đúng khóa bí mật. | Có thể giải mã bằng khóa tương ứng trong cặp. | **Một chiều (One-way):** Không thể giải mã ngược lại dữ liệu gốc từ mã băm. |
| **Tốc độ xử lý** | Rất nhanh, tối ưu cho lượng dữ liệu lớn. | Chậm hơn nhiều (tính toán số học lớn). | Rất nhanh. |
| **Thuật toán tiêu biểu** | **AES-128 / AES-256**, ChaCha20. | **RSA (2048/4096-bit)**, **ECC** (Elliptic Curve Cryptography). | **SHA-256**, **SHA-3**, **Argon2** (cho mật khẩu). *(Lưu ý: MD5, SHA-1 đã lỗi thời.)* |
| **Ứng dụng chính** | Mã hóa ổ cứng (BitLocker), tệp nén, mã hóa luồng dữ liệu phiên HTTPS. | Trao đổi khóa an toàn, Chữ ký số (Digital Signature), chứng chỉ SSL/TLS, Passkey. | Kiểm tra toàn vẹn tệp tải về, lưu trữ mật khẩu dạng băm kèm muối (*salt*), chữ ký số. |

**Hai ứng dụng cốt lõi của cặp khóa bất đối xứng:**

- **Bảo mật đường truyền:** Người gửi dùng **Public Key của người nhận** để mã hóa; chỉ người nhận giữ **Private Key** tương ứng mới giải mã được.
- **Chữ ký số (Digital Signature):** Người gửi băm tài liệu rồi ký bằng **Private Key của chính mình**; bất kỳ ai có **Public Key** của người gửi đều xác minh được tài liệu đúng nguồn gốc (chống chối bỏ) và chưa bị chỉnh sửa.

## 2. Chứng chỉ số và Giao thức HTTPS (SSL/TLS)

Giao thức **HTTP** truyền dữ liệu ở dạng văn bản rõ (*plaintext*), dễ bị nghe lén trên mạng công cộng. **HTTPS** là sự kết hợp giữa **HTTP** và lớp bảo mật **TLS** (*Transport Layer Security* — phiên bản kế nhiệm hiện đại của **SSL**).

Quy trình thiết lập kết nối an toàn (**TLS Handshake**) kết hợp ưu điểm của cả hai loại mã hóa:

1. **Xác thực máy chủ qua Chứng chỉ số:** Khi trình duyệt truy cập `https://example.edu.vn`, máy chủ gửi về **Chứng chỉ số (Digital Certificate)** chứa tên miền, Public Key của máy chủ và chữ ký xác nhận từ một **Tổ chức cấp chứng chỉ tin cậy (CA — Certificate Authority)** như Let's Encrypt, DigiCert hoặc Sectigo.
2. **Thỏa thuận khóa phiên (Session Key):** Trình duyệt kiểm tra chứng chỉ còn hạn, đúng tên miền và do CA đáng tin cậy ký. Hai bên sử dụng **mã hóa bất đối xứng** (như ECDHE/RSA) để thống nhất an toàn một **khóa phiên đối xứng** dùng riêng cho phiên làm việc đó.
3. **Truyền dữ liệu được mã hóa:** Toàn bộ nội dung trang web, biểu mẫu và mật khẩu sau đó được mã hóa tốc độ cao bằng **mã hóa đối xứng** (như AES-256-GCM).

**Cảnh báo quan trọng:** Biểu tượng **HTTPS** chỉ chứng minh *kết nối giữa máy bạn và máy chủ đó được mã hóa*, **không chứng minh chủ sở hữu website là người tốt**. Một trang web lừa đảo (Phishing) hoàn toàn có thể đăng ký chứng chỉ TLS miễn phí hợp lệ cho tên miền giả mạo của nó.

## 3. Kiểm tra tính toàn vẹn tệp bằng mã băm SHA-256

Hàm băm mật mã sở hữu **hiệu ứng tuyết lở (Avalanche Effect)**: chỉ cần thay đổi 1 bit hoặc 1 dấu cách trong tệp gốc 1 GB, chuỗi băm SHA-256 (64 ký tự hệ thập lục phân — tương ứng 256 bit) sẽ biến đổi hoàn toàn. Nhờ vậy, các nhà phát hành phần mềm thường công bố mã `SHA256SUMS` để người dùng kiểm chứng bộ cài tải về không bị lỗi đường truyền hoặc bị kẻ xấu chèn mã độc.

Trên Windows PowerShell, bạn có thể tính mã SHA-256 của tệp tải về mà không cần cài thêm phần mềm:

```powershell
Get-FileHash .\installer.exe -Algorithm SHA256
```

Sau khi lệnh chạy xong, đối chiếu từng ký tự của chuỗi `Hash` thu được với chuỗi công bố trên trang chính thức của nhà phát hành (không phân biệt chữ hoa/thường). Nếu khác nhau dù chỉ một ký tự, tuyệt đối không chạy tệp đó.

## Lỗi thường gặp & Cách khắc phục

- **Nói "giải mã SHA-256":** Hàm băm là phép biến đổi một chiều, không có khái niệm "giải mã". Khi hệ thống kiểm tra mật khẩu đăng nhập, nó băm lại mật khẩu bạn vừa gõ (cùng với chuỗi ngẫu nhiên *salt*) rồi so sánh với mã băm đang lưu trong cơ sở dữ liệu.
- **Tin tưởng tuyệt đối mọi trang có HTTPS:** Nhiều sinh viên thấy `https://` liền vội nhập mật khẩu mà không kiểm tra tên miền chính xác. Luôn kiểm tra kỹ tên miền gốc trước khi nhập dữ liệu nhạy cảm.
- **Bỏ qua cảnh báo chứng chỉ trên trình duyệt (`NET::ERR_CERT_AUTHORITY_INVALID` hoặc chứng chỉ hết hạn):** Đây có thể là dấu hiệu tấn công MITM trên Wi-Fi lạ hoặc lỗi cấu hình nghiêm trọng. Không bấm "Tiếp tục truy cập (không an toàn)" khi đang đăng nhập tài khoản.

## Tự kiểm tra nhanh

1. Tại sao giao thức TLS không dùng mã hóa bất đối xứng (RSA/ECC) để mã hóa toàn bộ lưu lượng video hay tệp dung lượng lớn? *(Gợi ý: Mã hóa bất đối xứng tính toán rất chậm so với mã hóa đối xứng như AES.)*
2. Một tổ chức muốn lưu mật khẩu người dùng vào cơ sở dữ liệu để kể cả quản trị viên cũng không xem được mật khẩu gốc. Họ nên dùng AES-256 hay Hàm băm mật khẩu (như Argon2/bcrypt) kèm *salt*? *(Gợi ý: Dùng hàm băm một chiều kèm salt.)*
3. Nếu bạn thay đổi duy nhất một dấu chấm trong tệp PDF rồi tính lại SHA-256, mã băm mới sẽ thay đổi ít hay thay đổi hoàn toàn? *(Gợi ý: Thay đổi hoàn toàn — Hiệu ứng tuyết lở.)*
4. Một trang web có đường dẫn `https://sv-truong-login.xyz` hiển thị chứng chỉ HTTPS hợp lệ. Điều đó có đảm bảo đây là cổng sinh viên thật không? *(Gợi ý: Không, HTTPS chỉ mã hóa đường truyền tới tên miền đó.)*
