---
id: ch4-05
chapterId: ch4
order: 5
title: "Ôn tập: An toàn & Bảo mật trước kiểm tra"
shortTitle: "Ôn tập: An toàn & Bảo mật"
summary: Hệ thống hóa toàn bộ kiến thức Chương 4 (Tam giác CIA, Xác thực & 2FA, Mã hóa/SHA-256/TLS, Phishing, Mã độc, Sao lưu 3-2-1) và chiến lược vượt Trùm Bạch Tuộc Dumbo.
status: published
badge: Ôn tập
badgeVariant: warning
tags: [Ôn tập, Chương 4, Bảo mật, Đấu Trùm]
videoUrl: ""
videoCaption: "Video • Ôn tập Chương 4 trước kiểm tra"
videoDuration: "10:50"
practiceId: TH-SEC02
rememberTitle: Ghi nhớ
rememberText: "Bài kiểm tra cuối Chương 4 gồm 10 câu trong 15 phút, cần đạt từ 7/10 trở lên để vượt Trùm Bạch Tuộc Dumbo (4.000–6.000m) và mở khóa Chương 5."
---

# Ôn tập: An toàn & Bảo mật trước kiểm tra

## Mục tiêu bài học

Bạn đã hoàn thành toàn bộ chặng lý thuyết tại **Tầng 4 • Vực Sâu (4.000–6.000m)**. Trước khi đối mặt với **Trùm Bạch Tuộc Dumbo 🐙** để mở khóa cánh cửa xuống **Chương 5 • Tư duy thuật toán (Tầng Rãnh Đại Dương 6.000–11.000m)**, bài ôn tập này giúp bạn:

- Hệ thống hóa nhanh toàn bộ khung kiến thức trọng tâm từ bài `ch4-01` đến `ch4-04`.
- Luyện phản xạ xử lý 5 dạng câu hỏi tình huống xuất hiện nhiều nhất trong bài kiểm tra cuối chương và bài thi cuối kỳ.
- Tránh các bẫy khái niệm dễ mất điểm khi làm trắc nghiệm trong giới hạn 15 phút.

## 1. Bảng tổng hợp kiến thức cốt lõi Chương 4

| Bài học | Chủ đề trọng tâm | Từ khóa & Nguyên tắc phải thuộc | Điểm dễ nhầm khi thi |
| --- | --- | --- | --- |
| **ch4-01** | Tam giác CIA & Mối đe dọa | **C** (Bảo mật), **I** (Toàn vẹn), **A** (Sẵn sàng); **AAA** (Authentication, Authorization, Accounting); Defense in Depth; Least Privilege. | Sửa dữ liệu trái phép là vi phạm **Integrity**, không phải Confidentiality; DDoS đánh vào **Availability**. |
| **ch4-02** | Xác thực, Mật khẩu & 2FA | 3 nhân tố: **Tri thức — Sở hữu — Sinh trắc học**; Passphrase ≥ 12–16 ký tự; Password Manager; **TOTP** vs **SMS OTP** vs **Passkey (FIDO2)**. | Mật khẩu + Câu hỏi bảo mật đều là *Tri thức* nên **không phải 2FA**; phải lưu Backup Codes khi bật 2FA. |
| **ch4-03** | Mã hóa, Hàm băm & SSL/TLS | **Đối xứng** (AES-256, 1 khóa, nhanh); **Bất đối xứng** (RSA/ECC, cặp Public/Private Key); **Hàm băm** (SHA-256, 1 chiều, hiệu ứng tuyết lở); **HTTPS/TLS + CA**. | Hàm băm **không thể giải mã ngược**; **HTTPS không đảm bảo website là chính chủ/an toàn** khỏi Phishing. |
| **ch4-04** | Phishing, Mã độc & Sao lưu 3-2-1 | Soi tên miền gốc trước `/` đầu tiên; phân biệt **Virus, Worm, Trojan, Ransomware, Spyware**; quy tắc **3 bản sao – 2 phương tiện – 1 ngoài vị trí/ngoại tuyến**. | **Worm** tự lan không cần người bấm, **Virus** cần kích hoạt; **Cloud Sync không tự động thay thế Backup** trước Ransomware. |

## 2. Năm dạng tình huống thực tế hay gặp trong đề kiểm tra

Khi đọc câu hỏi tình huống, hãy áp dụng nhanh 5 quy tắc phân loại sau:

1. **Xác định trụ cột CIA bị ảnh hưởng:** Hỏi xem hậu quả chính là *bị đọc trộm* (**C**), *bị thay đổi/giả mạo* (**I**), hay *không truy cập/sử dụng được* (**A**).
2. **Kiểm tra điều kiện 2FA hợp lệ:** Đếm xem có ít nhất **2 nhóm nhân tố khác nhau** trong 3 nhóm (*Biết* – *Có* – *Sinh trắc học*) hay không.
3. **Chọn đúng công cụ mật mã:** Cần mã hóa tệp/luồng dữ liệu tốc độ cao → **AES (đối xứng)**; cần trao đổi khóa hoặc ký số xác thực danh tính → **RSA/ECC (bất đối xứng)**; cần kiểm tra tệp có bị sửa đổi không hoặc lưu mật khẩu trong CSDL → **Hàm băm (SHA-256 / Argon2)**.
4. **Đọc cấu trúc URL lừa đảo:** Tách phần sau `https://` đến trước dấu `/` đầu tiên; hai nhãn cuối cùng (hoặc ba với `.edu.vn`, `.gov.vn`, `.com.vn`) mới là **tên miền gốc**. Mọi phần đứng trước dấu chấm bên trái chỉ là tên miền phụ (*subdomain*) mà kẻ xấu có thể tùy ý đặt tên giả mạo.
5. **Ứng phó Ransomware & Đánh giá kế hoạch 3-2-1:** Luôn ưu tiên **ngắt mạng ngay** → **không trả tiền chuộc** → **phục hồi từ bản sao lưu ngoại tuyến/độc lập**. Một kế hoạch chỉ đạt 3-2-1 khi có đủ 3 bản, trên ít nhất 2 loại phương tiện vật lý khác nhau và ít nhất 1 bản tách biệt vị trí/ngắt kết nối khỏi máy chính.

## Lỗi thường gặp & Cách khắc phục

- **Đọc lướt từ khóa phủ định ("KHÔNG phải", "NGOẠI TRỪ", "SAI"):** Trong áp lực 15 phút làm 10 câu (trung bình 1,5 phút/câu), rất dễ chọn đáp án đúng cho câu hỏi tìm phát biểu sai. Hãy gạch chân trong đầu từ khóa phủ định trước khi xét 4 phương án A, B, C, D.
- **Đánh đồng mã hóa bất đối xứng với lưu trữ mật khẩu:** Để lưu mật khẩu người dùng trên máy chủ web, chuẩn an toàn là dùng **Hàm băm chậm kèm salt** (Argon2id/bcrypt), không dùng mã hóa hai chiều vì nếu lộ khóa giải mã thì toàn bộ mật khẩu bị phơi bày.
- **Bỏ quên bước kiểm thử khôi phục (Restore Test):** Sao lưu mà chưa từng thử mở hoặc phục hồi có thể dẫn tới bản sao bị lỗi mà không biết.

## Tự kiểm tra nhanh

Trước khi vào phòng **Đấu Trùm Chương 4** (10 câu • 15 phút • đạt ≥ 7/10 để mở khóa Chương 5 • không giới hạn lượt thi lại), hãy tự trả lời nhanh 5 câu chốt sau:

1. Việc nhân viên IT kiểm tra mã SHA-256 của bộ cài hệ điều hành trước khi triển khai bảo vệ trực tiếp trụ cột nào của Tam giác CIA? *(Đáp án: Integrity — Tính toàn vẹn.)*
2. Phương thức 2FA nào có khả năng chống tấn công Phishing tốt nhất nhờ ràng buộc mật mã với tên miền thật? *(Đáp án: Passkey / Khóa bảo mật phần cứng chuẩn FIDO2/WebAuthn.)*
3. Trong TLS Handshake, vai trò của mã hóa bất đối xứng là gì so với mã hóa đối xứng? *(Đáp án: Xác thực máy chủ và thỏa thuận an toàn khóa phiên; sau đó dùng mã hóa đối xứng để mã hóa dữ liệu truyền tải cho nhanh.)*
4. Một tệp giả mạo mang tên `DeCuongOnTap.pdf.exe` đính kèm trong email là dấu hiệu đặc trưng của mối đe dọa nào? *(Đáp án: Phishing phát tán mã độc / Trojan lợi dụng ẩn phần mở rộng tệp.)*
5. Nếu bạn đã tự tin trả lời đúng ít nhất 4/5 câu trên và hoàn thành thực hành **TH-SEC01**, **TH-SEC02**, hãy sẵn sàng chinh phục **Trùm Bạch Tuộc Dumbo 🐙**!
