---
id: ch4-01
chapterId: ch4
order: 1
title: Tam giác CIA & Các mối đe dọa an toàn thông tin
shortTitle: Tam giác CIA & Mối đe dọa
summary: Hiểu mô hình bảo mật nền tảng CIA (Bảo mật, Toàn vẹn, Sẵn sàng), cơ chế AAA và phân loại các mối đe dọa an toàn thông tin phổ biến.
status: published
badge: Bài học
badgeVariant: info
tags: [CIA Triad, AAA, An toàn thông tin, Rủi ro mạng]
videoUrl: ""
videoCaption: "Video • Tam giác CIA & Mối đe dọa mạng"
videoDuration: "11:30"
practiceId: ""
rememberTitle: Ghi nhớ
rememberText: "Mọi biện pháp bảo mật đều nhằm bảo vệ ít nhất một trụ cột của Tam giác CIA: Confidentiality (Bảo mật), Integrity (Toàn vẹn) và Availability (Sẵn sàng)."
---

# Tam giác CIA & Các mối đe dọa an toàn thông tin

## Mục tiêu bài học

Bước xuống **Tầng 4 • Vực Sâu (4.000–6.000m)** — lãnh địa của Bạch Tuộc Dumbo, áp suất từ các rủi ro mạng tăng lên đột biến. Ở tầng này, dữ liệu và tài khoản số cần một "lớp giáp bảo vệ" vững chắc. Sau khi hoàn thành bài học, sinh viên có thể:

- Giải thích được 3 trụ cột của **Tam giác CIA** và xác định trụ cột nào bị ảnh hưởng trong một sự cố an toàn thông tin thực tế.
- Phân biệt được 3 khái niệm **Xác thực (Authentication)**, **Phân quyền (Authorization)** và **Ghi nhật ký kiểm toán (Accounting)** trong mô hình AAA.
- Nhận diện các nhóm mối đe dọa mạng phổ biến và phân biệt rõ **Tài sản (Asset)**, **Lỗ hổng (Vulnerability)**, **Mối đe dọa (Threat)** và **Rủi ro (Risk)**.

## 1. Tam giác CIA và mô hình kiểm soát AAA

**Tam giác CIA (CIA Triad)** là mô hình nền tảng của ngành An toàn thông tin (Information Security), đại diện cho 3 thuộc tính cốt lõi cần đảm bảo đối với dữ liệu ở mọi trạng thái: đang lưu trữ (*data at rest*), đang truyền tải (*data in transit*) và đang xử lý (*data in use*).

| Trụ cột CIA | Ý nghĩa cốt lõi | Sự cố vi phạm điển hình | Biện pháp bảo vệ tiêu biểu |
| --- | --- | --- | --- |
| **Confidentiality (Tính bảo mật / Bí mật)** | Chỉ những chủ thể được cấp phép mới có quyền đọc hoặc truy cập dữ liệu. | Rò rỉ bảng điểm sinh viên, nghe lén mật khẩu trên Wi-Fi công cộng, lộ tệp hồ sơ cá nhân. | Mã hóa dữ liệu (AES, TLS), mật khẩu mạnh, xác thực 2 lớp (2FA), phân quyền chặt chẽ. |
| **Integrity (Tính toàn vẹn)** | Dữ liệu giữ nguyên độ chính xác, không bị sửa đổi trái phép hoặc sai lệch trên đường truyền. | Kẻ gian sửa điểm thi trong CSDL, chèn mã độc vào bộ cài phần mềm tải từ Internet. | Hàm băm mật mã (SHA-256), chữ ký số, kiểm soát phiên bản, nhật ký thay đổi. |
| **Availability (Tính sẵn sàng)** | Hệ thống và dữ liệu luôn hoạt động ổn định, truy cập được đúng lúc người dùng hợp lệ cần. | Tấn công DDoS làm sập cổng đăng ký học phần, mã độc tống tiền (Ransomware) khóa ổ đĩa, hỏng ổ cứng không có bản sao lưu. | Sao lưu 3-2-1, cân bằng tải (Load Balancing), hệ thống dự phòng (Redundancy), bộ lưu điện (UPS). |

Bên cạnh Tam giác CIA, hệ thống quản trị truy cập hiện đại vận hành theo khung **AAA**:

- **Authentication (Xác thực):** Trả lời câu hỏi *"Bạn là ai?"* thông qua mật khẩu, mã OTP hoặc sinh trắc học.
- **Authorization (Phân quyền):** Trả lời câu hỏi *"Bạn được làm gì?"* (ví dụ: sinh viên chỉ được xem điểm, giảng viên mới có quyền nhập điểm).
- **Accounting / Auditing (Ghi nhật ký & Kiểm toán):** Ghi lại lịch sử truy cập và hành động để truy vết khi xảy ra sự cố.

## 2. Phân biệt Tài sản, Lỗ hổng, Mối đe dọa và Rủi ro

Khi đánh giá an toàn cho máy tính cá nhân hoặc hệ thống trường học, cần phân biệt chính xác 4 khái niệm quản trị rủi ro:

- **Tài sản (Asset):** Thứ có giá trị cần bảo vệ (tài khoản email trường, khóa luận tốt nghiệp, cơ sở dữ liệu sinh viên).
- **Lỗ hổng (Vulnerability):** Điểm yếu kỹ thuật hoặc quy trình cho phép kẻ xấu khai thác (chưa cập nhật bản vá Windows, đặt mật khẩu `123456`, chia sẻ liên kết Google Drive ở chế độ công khai).
- **Mối đe dọa (Threat):** Tác nhân hoặc sự kiện có khả năng khai thác lỗ hổng gây thiệt hại (tin tặc, mã độc Ransomware, nhân viên thao tác nhầm, thiên tai).
- **Rủi ro (Risk):** Khả năng xảy ra sự cố và mức độ thiệt hại khi mối đe dọa khai thác thành công lỗ hổng.

## 3. Các mối đe dọa an toàn thông tin phổ biến

Dưới bề mặt Internet phẳng lặng là nhiều hình thức tấn công nhắm trực tiếp vào người dùng cuối:

| Nhóm mối đe dọa | Cơ chế hoạt động | Trụ cột CIA bị ảnh hưởng chính | Biện pháp phòng vệ cơ bản |
| --- | --- | --- | --- |
| **Kỹ nghệ xã hội (Social Engineering)** | Thao túng tâm lý (khẩn cấp, sợ hãi, tham lợi) để nạn nhân tự tiết lộ mật khẩu hoặc mã OTP. | Confidentiality | Luôn xác minh qua kênh chính thức, không chia sẻ OTP, cảnh giác email/tin nhắn hối thúc. |
| **Tấn công tài khoản (Brute Force / Credential Stuffing)** | Thử hàng loạt mật khẩu tự động hoặc dùng cặp email/mật khẩu bị rò rỉ từ web khác để đăng nhập. | Confidentiality, Integrity | Dùng mật khẩu dài duy nhất cho mỗi dịch vụ và bật 2FA. |
| **Xen giữa (Man-in-the-Middle — MITM)** | Chặn bắt, nghe lén hoặc chỉnh sửa gói tin giữa máy người dùng và máy chủ (thường trên Wi-Fi công cộng không bảo mật). | Confidentiality, Integrity | Chỉ giao dịch qua HTTPS, tránh Wi-Fi công cộng không rõ nguồn hoặc dùng VPN tin cậy. |
| **Từ chối dịch vụ (DoS / DDoS)** | Gửi lưu lượng yêu cầu khổng lồ làm quá tải băng thông hoặc tài nguyên máy chủ. | Availability | Tường lửa ứng dụng (WAF), hệ thống lọc lưu lượng chống DDoS, phân tán tài nguyên. |
| **Mã độc (Malware) & Lỗ hổng Zero-day** | Phần mềm độc hại đánh cắp, phá hoại hoặc mã hóa dữ liệu; Zero-day là lỗ hổng chưa có bản vá từ nhà sản xuất. | Cả 3 trụ cột (C, I, A) | Cập nhật hệ điều hành thường xuyên, dùng phần mềm bản quyền, sao lưu dữ liệu độc lập. |

Hai nguyên tắc thiết kế bảo mật luôn được áp dụng song hành là **Phòng thủ theo chiều sâu (Defense in Depth)** — xây dựng nhiều lớp bảo vệ độc lập để nếu một lớp bị xuyên thủng thì các lớp khác vẫn ngăn chặn được tấn công — và **Nguyên tắc đặc quyền tối thiểu (Principle of Least Privilege)** — chỉ cấp cho tài khoản đúng quyền tối thiểu cần thiết để hoàn thành công việc.

## Lỗi thường gặp & Cách khắc phục

- **Nhầm lẫn giữa Confidentiality và Integrity:** Nhiều sinh viên cho rằng việc bị người khác tự ý sửa tệp báo cáo là vi phạm *Confidentiality*. Thực tế, việc *đọc trộm* mới vi phạm Confidentiality, còn *sửa đổi trái phép* vi phạm **Integrity**.
- **Nhầm Authentication với Authorization:** Đăng nhập thành công vào cổng sinh viên là **Authentication**; việc hệ thống chặn bạn truy cập trang quản trị của giảng viên là **Authorization**.
- **Tâm lý "mình không có gì quan trọng để tin tặc nhắm tới":** Kẻ xấu thường tấn công tự động hàng loạt nhằm biến máy tính sinh viên thành mắt xích mạng ma (botnet), đào tiền mã hóa trái phép hoặc dùng tài khoản email `.edu.vn` để gửi thư lừa đảo. Khắc phục bằng cách áp dụng chuẩn bảo mật cơ bản cho mọi tài khoản cá nhân.

## Tự kiểm tra nhanh

1. Nếu một cuộc tấn công DDoS khiến website đăng ký tín chỉ của trường không thể truy cập suốt 3 giờ nhưng dữ liệu điểm không bị lộ hay bị sửa, trụ cột nào của Tam giác CIA bị ảnh hưởng trực tiếp? *(Gợi ý: Availability — Tính sẵn sàng.)*
2. Khi bạn tải một tệp cài đặt và đối chiếu mã kiểm tra SHA-256 do nhà phát hành cung cấp, thao tác này nhằm đảm bảo trụ cột nào trong CIA? *(Gợi ý: Integrity — Tính toàn vẹn.)*
3. Trong mô hình AAA, việc hệ thống lưu lại nhật ký thời điểm và địa chỉ IP đăng nhập thuộc thành phần nào? *(Gợi ý: Accounting / Auditing.)*
4. Vì sao không nên dùng tài khoản quyền Quản trị viên (Administrator) để lướt web và làm việc hằng ngày? *(Gợi ý: Liên hệ Nguyên tắc đặc quyền tối thiểu — Least Privilege.)*
