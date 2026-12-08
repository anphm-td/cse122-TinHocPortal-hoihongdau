---
id: ch4-04
chapterId: ch4
order: 4
title: "Phòng tránh Phishing, Mã độc & Chiến lược sao lưu 3-2-1"
shortTitle: Phishing, Mã độc & Sao lưu 3-2-1
summary: Nhận diện email/URL lừa đảo (Phishing), phân biệt các loại mã độc phổ biến (Virus, Worm, Trojan, Ransomware) và xây dựng kế hoạch sao lưu dữ liệu theo quy tắc 3-2-1.
status: published
badge: Bài học
badgeVariant: info
tags: [Phishing, Malware, Ransomware, Sao lưu 3-2-1]
videoUrl: ""
videoCaption: "Video • Nhận diện Phishing, Mã độc & Sao lưu 3-2-1"
videoDuration: "13:45"
practiceId: TH-SEC02
rememberTitle: Ghi nhớ
rememberText: "Khi gặp Ransomware, không trả tiền chuộc mà hãy ngắt kết nối mạng ngay và khôi phục dữ liệu từ bản sao lưu ngoại tuyến theo quy tắc 3-2-1 (3 bản sao, 2 loại phương tiện, 1 bản ngoài vị trí/offline)."
---

# Phòng tránh Phishing, Mã độc & Chiến lược sao lưu 3-2-1

## Mục tiêu bài học

Ở độ sâu **4.000–6.000m của Tầng Vực Sâu**, nguy hiểm không chỉ đến từ lỗi kỹ thuật mà còn từ những "mồi nhử" ngụy trang tinh vi trong bóng tối. Bài học này trang bị kỹ năng phòng thủ thực tế hằng ngày cho sinh viên:

- Nhận diện các dấu hiệu của tấn công **Phishing** qua email, tin nhắn và phân tích cấu trúc **URL giả mạo**.
- Phân biệt chính xác 5 loại **mã độc (Malware)** thường gặp: **Virus, Worm, Trojan, Ransomware** và **Spyware**.
- Thiết kế được chiến lược sao lưu dữ liệu học tập theo **Quy tắc 3-2-1** và phân biệt đúng giữa *Đồng bộ đám mây (Sync)* với *Sao lưu (Backup)*.

## 1. Nhận diện tấn công lừa đảo (Phishing)

**Phishing** là hình thức kỹ nghệ xã hội giả mạo tổ chức uy tín (phòng đào tạo, ngân hàng, nhà cung cấp dịch vụ) để lừa nạn nhân bấm vào liên kết độc hại, mở tệp nhiễm mã độc hoặc tiết lộ mật khẩu/OTP. Các biến thể phổ biến gồm **Spear Phishing** (nhắm mục tiêu cụ thể theo họ tên, lớp học), **Smishing** (lừa đảo qua SMS) và **Vishing** (lừa đảo qua cuộc gọi thoại).

| Dấu hiệu đáng ngờ | Biểu hiện thường gặp trong email / tin nhắn Phishing | Cách kiểm chứng an toàn |
| --- | --- | --- |
| **Tên miền người gửi lạ** | Tên hiển thị là "Phòng Đào tạo" nhưng địa chỉ thực là `daotao-truong@gmail.com` hoặc `support@tinhoc-p0rtal.xyz`. | Mở rộng chi tiết người gửi (`From` và `Reply-To`) để đọc đúng tên miền sau ký tự `@`. |
| **URL đánh lừa thị giác (Typosquatting / Subdomain giả)** | Chữ hiển thị là `https://portal.edu.vn` nhưng khi di chuột vào, liên kết thật là `https://portal.edu.vn.verify-user.com/login`. | **Không bấm vội**; di chuột kiểm tra đích đến và đọc phần **tên miền gốc** nằm ngay trước dấu `/` đầu tiên sau `https://` (ở ví dụ trên là `verify-user.com`, không phải `portal.edu.vn`). |
| **Tạo áp lực khẩn cấp hoặc mồi nhử quá hấp dẫn** | *"Tài khoản sẽ bị khóa sau 2 giờ nếu không xác minh ngay"* hoặc *"Bạn trúng học bổng 20 triệu, bấm link nhận gấp"*. | Dừng lại 30 giây, tự gõ địa chỉ trang chính thức hoặc gọi hotline xác nhận thay vì bấm link trong thư. |
| **Tệp đính kèm nguy hiểm** | Tệp có đuôi thực thi/kịch bản `.exe`, `.scr`, `.js`, `.html`, tệp nén đặt mật khẩu để qua mặt bộ lọc, hoặc tệp Word/Excel có Macro (`.docm`, `.xlsm`), tệp giả đuôi kép `BangDiem.pdf.exe`. | Bật chế độ hiển thị phần mở rộng tệp (*File name extensions*) trên Windows; tuyệt đối không bật *Enable Content / Macros* với tệp từ nguồn lạ. |

## 2. Phân loại các loại Mã độc (Malware)

**Malware** (*Malicious Software*) là thuật ngữ chung chỉ mọi phần mềm được viết với mục đích gây hại. Cần phân biệt rõ cơ chế hoạt động của từng loại:

| Loại mã độc | Cơ chế lây lan | Hành vi gây hại chính | Biện pháp phòng tránh trọng tâm |
| --- | --- | --- | --- |
| **Virus** | Tự gắn vào tệp chương trình hoặc tài liệu hợp lệ; **cần hành động của người dùng** (mở/chạy tệp) để kích hoạt và lây lan. | Phá hỏng tệp, làm chậm hoặc tê liệt hệ điều hành. | Không mở tệp đính kèm/USB không rõ nguồn, bật Windows Defender và quét định kỳ. |
| **Worm (Sâu máy tính)** | **Tự động phát tán** qua lỗ hổng mạng hoặc ổ đĩa dùng chung mà **không cần người dùng bấm mở**. | Chiếm dụng băng thông mạng, lây lan diện rộng cực nhanh trên toàn hệ thống mạng LAN/Internet. | Cập nhật bản vá hệ điều hành (Windows Update) kịp thời, bật tường lửa (Firewall). |
| **Trojan (Ngựa thành Troy)** | Ngụy trang thành phần mềm hữu ích (công cụ crack Office, game lậu, tiện ích miễn phí); không tự nhân bản như Virus/Worm. | Mở cửa hậu (*backdoor*) cho kẻ tấn công điều khiển máy từ xa hoặc tải thêm mã độc khác. | **Tuyệt đối không cài phần mềm crack/lậu**, chỉ tải từ trang chính chủ và kiểm tra SHA-256. |
| **Ransomware (Mã độc tống tiền)** | Xâm nhập qua email Phishing, lỗ hổng mạng (như WannaCry) hoặc phần mềm lậu. | Mã hóa toàn bộ tài liệu người dùng và đòi tiền chuộc (thường bằng tiền mã hóa) để nhận khóa giải mã. | Sao lưu ngoại tuyến chuẩn **3-2-1**, cập nhật vá lỗi, phân quyền tối thiểu. |
| **Spyware / Keylogger** | Thường đi kèm phần mềm miễn phí không rõ nguồn hoặc qua lỗ hổng trình duyệt. | Theo dõi ngầm hoạt động, ghi lại phím bấm (Keylogger) để đánh cắp mật khẩu, thông tin thẻ. | Dùng trình quản lý mật khẩu (tự điền không cần gõ phím), bật 2FA, kiểm tra danh sách tiện ích trình duyệt. |

**Ứng phó khẩn cấp khi nghi ngờ máy nhiễm Ransomware:** (1) Ngắt Wi-Fi và rút dây mạng LAN ngay lập tức để ngăn mã độc lây sang máy khác trong cùng mạng; (2) Không tắt nguồn đột ngột nếu cần bộ phận CNTT hỗ trợ điều tra, đồng thời không cắm thêm ổ cứng sao lưu vào máy đang nhiễm; (3) Không trả tiền chuộc (không có gì đảm bảo nhận lại dữ liệu và tiếp tay cho tội phạm); (4) Cài lại hệ điều hành sạch và phục hồi dữ liệu từ bản sao lưu ngoại tuyến an toàn.

## 3. Chiến lược sao lưu dữ liệu 3-2-1

Khi ổ cứng đột ngột hỏng, laptop bị mất hoặc máy dính Ransomware, **sao lưu (Backup)** là tuyến phòng thủ cuối cùng bảo vệ **Tính sẵn sàng (Availability)** của khóa luận và bài tập lớn. Tiêu chuẩn vàng được áp dụng rộng rãi là **Quy tắc 3-2-1**:

- **3 bản sao dữ liệu:** Gồm **1 bản chính** đang làm việc hằng ngày và ít nhất **2 bản sao dự phòng**.
- **2 loại phương tiện lưu trữ khác nhau:** Tránh phụ thuộc vào một điểm lỗi duy nhất (ví dụ: kết hợp ổ SSD trên laptop + ổ cứng gắn ngoài/USB + lưu trữ đám mây).
- **1 bản lưu ngoài vị trí (Offsite) hoặc ngoại tuyến (Offline / Air-gapped):** Một bản đặt tách biệt khỏi vị trí máy chính (như lưu trữ đám mây có tính năng lịch sử phiên bản *Version History*, hoặc ổ cứng ngoài chỉ cắm vào lúc sao lưu rồi rút cất riêng) để sống sót qua sự cố cháy nổ, trộm cắp hoặc Ransomware.

**Phân biệt Đồng bộ (Sync) và Sao lưu (Backup):** Thư mục đồng bộ tự động (như OneDrive/Google Drive Sync) giúp bạn làm việc trên nhiều máy nhưng **không tự động thay thế hoàn toàn Backup**. Nếu Ransomware mã hóa tệp trên laptop, phần mềm đồng bộ có thể lập tức đồng bộ phiên bản đã bị mã hóa đó lên mây! Vì vậy, cần kết hợp tính năng **Lịch sử phiên bản (Version History)** trên đám mây cùng một bản sao lưu **ngoại tuyến (rút khỏi máy)** và **kiểm thử khôi phục (Restore Test)** định kỳ mỗi học kỳ.

## Lỗi thường gặp & Cách khắc phục

- **Sao lưu 2 bản nhưng để cùng trên 1 ổ đĩa (ổ C và ổ D của cùng một SSD):** Nếu ổ SSD hỏng vật lý hoặc bị mất laptop, cả hai bản mất sạch. Phải đưa bản sao ra ít nhất một phương tiện vật lý khác và một vị trí bên ngoài.
- **Nhầm lẫn Virus và Worm:** Ghi nhớ điểm phân biệt cốt lõi — **Virus** cần tệp vật chủ và thao tác kích hoạt của người dùng, còn **Worm** tự lan truyền qua mạng mà không cần tương tác người dùng.
- **Tắt Windows Defender để chạy công cụ kích hoạt (crack) Office/Windows:** Rất nhiều công cụ "crack" thực chất là **Trojan** hoặc **Keylogger** đánh cắp toàn bộ cookie phiên đăng nhập trình duyệt (kể cả đã đăng nhập 2FA). Sinh viên nên dùng giấy phép bản quyền giáo dục (Microsoft 365 Education) hoặc phần mềm mã nguồn mở hợp pháp như LibreOffice.

## Tự kiểm tra nhanh

1. Trong đường dẫn `https://portal.tinhoc.edu.vn.account-update.net/auth`, tên miền thực sự mà trình duyệt sẽ kết nối tới là gì? *(Gợi ý: `account-update.net`.)*
2. Một sinh viên lưu đồ án ở 3 nơi: ổ `C:\DoAn`, ổ `D:\BackupDoAn` (cùng một ổ cứng laptop) và một thư mục OneDrive đồng bộ liên tục. Cách làm này đã đạt chuẩn 3-2-1 tối ưu trước Ransomware chưa? *(Gợi ý: Chưa đủ mạnh — ổ C và D là cùng một ổ cứng vật lý; cần bổ sung bản lưu ngoại tuyến độc lập hoặc ổ cứng rời rút ra sau khi sao lưu.)*
3. Loại mã độc nào tự động phát tán qua lỗ hổng mạng LAN mà không cần người dùng mở tệp đính kèm? *(Gợi ý: Worm — Sâu máy tính.)*
4. Hãy áp dụng trực tiếp kiến thức bài học vào bài thực hành **TH-SEC02** để phân loại email Phishing và lập bảng kế hoạch sao lưu 3-2-1 cho riêng bạn.
