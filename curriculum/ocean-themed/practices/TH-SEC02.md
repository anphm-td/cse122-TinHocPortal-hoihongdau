---
id: TH-SEC02
course: CSE122
chapterId: ch4
lessonId: ch4-05
chapter_title: "An toàn & Bảo mật"
oceanLayer: "TẦNG 4 • VỰC SÂU"
depth: "6.000m"
title: "Phân tích tình huống Phishing và lập kế hoạch sao lưu 3-2-1"
duration: "45 phút"
difficulty: "Trung bình – Phân tích chuyên sâu"
related_lessons: ["ch4-02", "ch4-04", "ch4-05"]
type: "bai-thuc-hanh"
---

# Thực hành TH-SEC02: Phân tích tình huống Phishing và lập kế hoạch sao lưu 3-2-1

🤿 **NHIỆM VỤ THÁM HIỂM • TẦNG 4: VỰC SÂU (4.000–6.000m) • 🐙 Bạch Tuộc Dumbo** | Chương 4 • An toàn & Bảo mật  
⏱️ **Thời lượng:** 45 phút | 🌊 **Độ sâu nhiệm vụ:** 6.000m | 🛠️ **Công cụ:** Tư duy giám định URL/Header, Sơ đồ kiến trúc lưu trữ, Cloud Drive & Ổ lưu trữ ngoài | 🔗 **Bài học liên quan:** `ch4-02`, `ch4-04`, `ch4-05`

---

## Bối cảnh nhiệm vụ đại dương

Tàu lặn nghiên cứu đã chạm mốc **6.000m** — đáy sâu nhất của **Tầng Vực Sâu**, lãnh địa của **Bạch Tuộc Dumbo 🐙**, nơi bóng tối bao trùm tuyệt đối và những tín hiệu phát quang giả mạo liên tục xuất hiện đánh lừa cảm biến định vị của tàu. Trong vòng 24 giờ qua, trung tâm liên lạc của đoàn thám hiểm nhận được **5 bức điện tín (Email, SMS, tờ rơi QR)** lẫn lộn giữa thông báo vận hành thật sự của nhà trường và những cái bẫy lừa đảo tinh vi nhằm cướp quyền điều khiển hoặc thả mã độc khóa dữ liệu.

Bạn được giao hai sứ mệnh then chốt trước khi đối đầu **Bạch Tuộc Dumbo 🐙** để bước xuống tầng cuối cùng của đại dương:
1. **Sứ mệnh Giám định An ninh:** Phân tích từng chi tiết kỹ thuật và tâm lý của cả **5 mẫu tình huống**, vạch trần đâu là mồi nhử lừa đảo (**Phishing / Smishing / Quishing**) và xác nhận đâu là thông báo chính thống (**Hợp lệ / An toàn**) để không bỏ lỡ công việc học tập thật.
2. **Sứ mệnh Thiết kế Hộp đen Cứu sinh:** Xây dựng kiến trúc, sổ tay ứng phó sự cố và lịch trình **Sao lưu 3-2-1 kháng Ransomware** hoàn chỉnh cho toàn bộ kho dữ liệu học tập học kỳ hiện tại của chính bạn.

---

## Mục tiêu thực hành

Sau khi hoàn thành nhiệm vụ thực hành này, người học có thể:
1. Áp dụng chính xác **Quy trình 5 điểm kiểm tra an toàn** và kỹ thuật đọc ngược tên miền gốc để phân loại đúng thông điệp thật – giả, tránh cả hai thái cực *"nhẹ dạ bấm nhầm link độc"* và *"hoang mang bỏ sót thông báo thật của trường"*.
2. Chỉ rõ được thủ thuật kỹ thuật (*Subdomain Spoofing, Typosquatting, tệp nén đặt mật khẩu né trình quét virus, cài ứng dụng `.apk` ngoài luồng, Quishing*) và đòn bẩy tâm lý (*Social Engineering*) trong từng mẫu lừa đảo.
3. Kiểm kê, phân loại dữ liệu học tập thực tế trên máy tính cá nhân và thiết kế được sơ đồ + quy trình vận hành **Sao lưu 3-2-1** tách biệt rõ giữa *Đồng bộ (Sync)* và *Sao lưu cách ly (Air-gapped / Versioned Backup)* cùng quy trình ứng phó Ransomware.
4. Thực hiện thử nghiệm sao lưu và diễn tập khôi phục phiên bản tệp (*Test Restore*) thành công trên thực tế.

---

## Dữ liệu & Chuẩn bị đầu vào

Đọc kỹ **nguyên văn 5 mẫu thông điệp đầu vào** được trích xuất từ hộp thư và điện thoại của sinh viên đoàn thám hiểm dưới đây (**Lưu ý:** Các đường dẫn minh họa trong bài chỉ phục vụ mục đích phân tích văn bản, bạn **không** truy cập các URL giả định này trên trình duyệt, mà hãy bóc tách trực tiếp cấu trúc chuỗi của chúng!):

---

### 📩 MẪU TÌNH HUỐNG #01 — Email cảnh báo dung lượng hộp thư sinh viên
```text
Từ (From): Ban Quản Trị Hệ Thống CNTT <it-helpdesk@daihoc-support247.com>
Tới (To): sinhvien2026@st.tinhocportal.edu.vn
Tiêu đề: [KHẨN CẤP] Hộp thư sinh viên của bạn sẽ bị KHÓA VĨNH VIỄN sau 45 phút!

Kính gửi Sinh viên,
Hệ thống phát hiện hộp thư Microsoft 365 của bạn đã vượt quá 99.8% giới hạn lưu trữ mới và có đăng nhập bất thường. Nếu không xác thực lại mật khẩu hiện tại trước 17:00 hôm nay, toàn bộ tài khoản học tập và kết quả thi học kỳ sẽ bị xóa tự động không thể khôi phục.

Vui lòng nhấp vào cổng xác thực chính thức dưới đây ngay lập tức:
[Nút bấm: XÁC THỰC TÀI KHOẢN NGAY]
-> Đường dẫn hiển thị khi rê chuột (Hover URL):
https://login.microsoftonline.com.xacthuc-edu-vn.top/oauth2/reverify?id=sv2026
```

---

### 📩 MẪU TÌNH HUỐNG #02 — Email thông báo lịch thi kết thúc học phần
```text
Từ (From): Phòng Đào Tạo Đại Học <phongdaotao@tinhocportal.edu.vn>
Chữ ký xác thực máy chủ (SPF/DKIM): PASS (tinhocportal.edu.vn)
Tới (To): danh-sach-lop-cse122@st.tinhocportal.edu.vn
Tiêu đề: [Thông báo] Công bố lịch thi chính thức học phần CSE122 - Học kỳ I năm học 2026-2027

Thân gửi các bạn sinh viên lớp học phần CSE122,
Phòng Đào tạo thông báo lịch thi kết thúc học phần Tin học đại cương qua thực hành đã được cập nhật trên Cổng thông tin Đào tạo từ ngày hôm nay.

Hướng dẫn tra cứu:
1. Sinh viên chủ động mở trình duyệt, truy cập Cổng thông tin quen thuộc của trường tại địa chỉ: https://daotao.tinhocportal.edu.vn
2. Vào mục "Lịch thi cá nhân" để kiểm tra phòng máy và ca thi.
3. Nếu phát hiện trùng ca thi với môn khác, sinh viên nộp đơn điều chỉnh trực tiếp tại Văn phòng Phòng Đào tạo (Phòng A102) trước thứ Sáu tuần sau.

Lưu ý: Phòng Đào tạo KHÔNG BAO GIỜ yêu cầu sinh viên gửi mật khẩu hay mã OTP qua email.
Trân trọng,
Phòng Đào Tạo.
```

---

### 📱 MẪU TÌNH HUỐNG #03 — Tin nhắn SMS thông báo hoàn học phí & điểm rèn luyện
```text
Người gửi: +84 918 XXX 402
Nội dung SMS:
[PHONG TAI VU] Thong bao: Ban du dieu kien nhan khoan hoan le phi bao hiem & hoc bong khuyen khich tri gia 2.450.000 VND. Do loi he thong chuyen khoan lien ngan hang, vui long truy cap http://vietcombank-hoantien-sv.vn/nhan-tien, dang nhap Internet Banking va tai ung dung XacThucSinhVien_v2.apk de kich hoat nhan tien truoc 21h00 toi nay. Qua han se xung cong quy!
```

---

### 📎 MẪU TÌNH HUỐNG #04 — Email mời thực tập hưởng lương cao kèm tệp nén có mật khẩu
```text
Từ (From): Phòng Tuyển Dụng Tập Đoàn Quốc Tế <hr.tuyendung.fptsoftware@gmail.com>
Tới (To): Bạn (gửi đích danh Họ tên và Mã số sinh viên của bạn)
Tiêu đề: Thư mời nhận việc Thực tập sinh Từ xa (Lương 800 USD/tháng - Không cần phỏng vấn)

Chào bạn [Đúng Họ tên bạn],
Hồ sơ sinh viên ngành học của bạn đã được Giám đốc khu vực duyệt đặc cách vào vị trí Trợ lý Dữ liệu Online làm việc 2 giờ/ngày tại nhà với mức trợ cấp 800 USD/tháng nhận ngay tuần đầu tiên.

Do tài liệu Hợp đồng chứa mức lương bảo mật nên hệ thống Antivirus của Google thường chặn nhầm, bạn vui lòng tải tệp đính kèm "HopDong_ThucTap_2026.zip" về máy tính Windows, giải nén bằng mật khẩu: 2026 và chạy tệp "BangMoTaCongViec.pdf.exe" (nhớ bấm Enable/Run anyway nếu Windows hỏi) để ký nhận trước 12:00 trưa nay nhé!
```

---

### 📷 MẪU TÌNH HUỐNG #05 — Cảnh báo bảo mật tự động và Tờ rơi QR tại quán nước cổng trường
Mẫu này gồm **2 tiểu mục nhỏ (5A và 5B)** xuất hiện trong cùng một buổi chiều khi bạn vừa đăng nhập tài khoản Google trên máy tính phòng thực hành tầng 3 của trường, sau đó bước ra quán trà sữa đối diện cổng trường:
- **5A (Email gửi về điện thoại lúc bạn vừa đăng nhập ở phòng máy):**
  - Từ: `Google <no-reply@accounts.google.com>` (Xác thực DKIM: `accounts.google.com`).
  - Nội dung: *"Cảnh báo bảo mật: Tài khoản của bạn vừa đăng nhập mới trên thiết bị Windows tại TP.HCM. Nếu đây chính là bạn, bạn có thể bỏ qua email này và không cần làm gì thêm. Nếu không phải bạn, hãy mở cài đặt tài khoản Google của bạn hoặc truy cập `https://myaccount.google.com/notifications` để kiểm tra hoạt động."*
- **5B (Miếng decal mã QR dán đè hơi lệch lên bảng menu thanh toán tại quán trà sữa):**
  - Dòng chữ in kèm: *"Quét mã QR đăng nhập Facebook bình chọn cho Quán nhận ngay 01 ly Trà sữa miễn phí 100%!"*
  - Khi đưa camera điện thoại lên xem trước URL ẩn trong mã QR, màn hình hiện: `https://bit.ly/tra-sua-free-99` -> chuyển hướng tới `http://faceb00k-vote-event.xyz/login.php`.

---

## Hướng dẫn thực hiện từng bước

### Bước 1: Lập Biên bản Giám định An ninh cho 5 Mẫu tình huống (20 phút)

Tạo tệp báo cáo thực hành `MSSV_HoTen_TH-SEC02.pdf` (hoặc `.md`). Đối với **từng mẫu từ #01 đến #05 (gồm cả 5A và 5B)**, hãy lập bảng hoặc mục phân tích trả lời rõ **4 câu hỏi giám định bắt buộc**:
1. **Phán quyết phân loại:** Thông báo **HỢP LỆ (An toàn)** hay **BẪY TẤN CÔNG (Phishing / Smishing / Quishing / Phát tán Malware)**? Gọi đúng tên kỹ thuật biến thể tấn công (nếu là bẫy).
2. **Phân tích Tên miền gốc & Địa chỉ người gửi:** Chỉ rõ **Tên miền gốc thực sự** của URL trong mẫu là gì (áp dụng quy tắc đọc ngược trước dấu `/` đơn đầu tiên) và địa chỉ sau dấu `@` của người gửi có khớp với tổ chức mà họ tự xưng không.
3. **Bóc tách dấu hiệu Kỹ thuật & Tâm lý (Social Engineering):** Chỉ ra tối thiểu **3 dấu hiệu bằng chứng** (cờ đỏ lừa đảo hoặc dấu hiệu chuẩn mực an toàn nếu là thư thật — ví dụ giao thức `http://` vs `https://`, tệp nén `.zip` có mật khẩu chứa đuôi kép `.pdf.exe`, đòi cài `.apk`, thúc ép thời gian...).
4. **Quy trình xử lý chuẩn của bạn:** Bạn sẽ làm gì tiếp theo với thông điệp đó? (Báo cáo Phishing, xóa thư, tự kiểm tra qua kênh độc lập nào, hay thực hiện tra cứu lịch thi ra sao?).

> [!TIP]
> **Gợi ý tư duy chuyên gia:** Một chuyên viên an ninh mạng giỏi không phải là người "thấy email nào cũng bảo là lừa đảo", mà là người giải thích được bằng **bằng chứng kỹ thuật khách quan** vì sao một bức thư là giả và vì sao một bức thư khác là thật! Hãy chú ý đối chiếu sự đối lập sắc nét giữa văn phong và URL của **Mẫu #01** với **Mẫu #02**, cũng như giữa **Mẫu #5A** với **Mẫu #5B**.

---

### Bước 2: Kiểm kê & Phân loại Tài sản dữ liệu học kỳ của bạn (8 phút)

Chuyển sang sứ mệnh thứ hai — xây dựng hệ thống sao lưu cho chính dữ liệu thật trên máy tính của bạn:
1. Mở ổ cứng máy tính cá nhân, kiểm tra các thư mục học tập hiện tại (Bài tập các môn, Slide bài giảng ghi chú, Mã nguồn lập trình / Đồ án, Hồ sơ giấy tờ cá nhân số hóa).
2. Lập bảng kiểm kê gồm: **Tên nhóm dữ liệu**, **Dung lượng ước tính (MB/GB)**, **Tần suất thay đổi (Hàng ngày / Hàng tuần / Ít đổi)** và **Mức độ thiệt hại nếu mất trắng** (Nghiêm trọng / Trung bình).
3. Tổ chức lại một thư mục gốc gọn gàng trên máy tính mang tên chuẩn hóa, ví dụ: `HocKy1_2026_CSE122` chứa tối thiểu 3 thư mục con ngăn nắp (`01-BaiTap`, `02-TaiLieu`, `03-BaoCaoThucHanh`) thay vì để tệp vương vãi lộn xộn ngoài màn hình Desktop hay thư mục `Downloads`.

---

### Bước 3: Thiết kế Sơ đồ & Lịch trình vận hành Sao lưu 3-2-1 kháng Ransomware (10 phút)

Dựa trên điều kiện thiết bị thực tế của bạn, hãy vẽ một sơ đồ (bằng khối Mermaid, Draw.io, Canva hoặc bảng kiến trúc rõ ràng) và mô tả chi tiết **Kế hoạch Sao lưu 3-2-1** cho thư mục học kỳ vừa tổ chức ở Bước 2:

```mermaid
flowchart TD
    Root["Thư mục gốc: HocKy1_2026_CSE122"] --> Copy1["Bản 1 (Bản chính làm việc): Ổ SSD nội bộ trên Laptop"]
    Root --> Copy2["Bản 2 (Phương tiện thứ 2 - Offline): Ổ cứng rời / USB cá nhân -> Sao chép tối Chủ nhật & RÚT CÁP CẤT TỦ"]
    Root --> Copy3["Bản 3 (Off-site khác vị trí địa lý): OneDrive (.edu.vn) / Google Drive có bật Lịch sử phiên bản (Version History)"]
```

Kế hoạch của bạn phải trả lời thuyết phục **2 câu hỏi hóc búa chống Ransomware** kèm quy trình ứng phó sự cố:
1. **Chốt chặn cách ly vật lý:** Nếu trưa thứ Tư laptop của bạn chẳng may chạy nhầm tệp độc và bị Ransomware mã hóa toàn bộ ổ cứng trong máy, tại sao **Bản số 2** của bạn vẫn sống sót nguyên vẹn? (Nêu rõ quy tắc ngắt kết nối vật lý sau khi chép và quy trình 4 bước ứng phó khẩn cấp: ngắt mạng -> không cắm ổ sao lưu -> không trả tiền chuộc -> cài lại hệ điều hành sạch & khôi phục).
2. **Chốt chặn khôi phục đám mây:** Nếu thư mục đồng bộ tự động lên Đám mây (**Bản số 3**) bị đồng bộ đè phiên bản tệp hỏng lên trên, bạn sẽ dùng tính năng cụ thể nào trên OneDrive / Google Drive để lấy lại tệp sạch trước thời điểm bị tấn công?

---

### Bước 4: Thực thi sao lưu thật & Diễn tập khôi phục phiên bản (Test Restore) (7 phút)

Một bản sao lưu chưa từng được kiểm tra khôi phục thử thì chưa thể gọi là bản sao lưu đáng tin cậy! Hãy thực hiện ngay trên dữ liệu bài tập môn CSE122 của bạn:
1. Tải thư mục `HocKy1_2026_CSE122` (có chứa tệp nháp báo cáo thực hành này) lên dịch vụ lưu trữ đám mây của bạn (**OneDrive** hoặc **Google Drive**).
2. Mở tệp trên đám mây (hoặc tải bản cập nhật thứ hai đè lên tệp cũ), sau đó nhấp chuột phải vào tệp trên giao diện web của OneDrive / Google Drive -> chọn **Version history (Lịch sử phiên bản / Quản lý phiên bản)**.
3. Chụp ảnh màn hình danh sách các mốc thời gian phiên bản (`Version 1`, `Version 2`) hiển thị rõ nút **Restore (Khôi phục)** — đây chính là minh chứng sống động chứng tỏ bạn đã nắm vững kỹ năng cứu dữ liệu khỏi sự cố ghi đè hoặc mã độc!

> [!WARNING]
> **Lưu ý khi dùng USB làm Bản sao lưu số 2:** USB Flash thông thường rất tiện lợi cho dữ liệu học kỳ dung lượng nhỏ (vài GB), nhưng tuổi thọ chip nhớ của USB giá rẻ thấp hơn ổ cứng SSD/HDD gắn ngoài và dễ bị thất lạc. Nếu lưu tài liệu nhạy cảm (ảnh CCCD, hồ sơ cá nhân) vào USB dự phòng, hãy nén mã hóa bằng **7-Zip (`AES-256`)** với một Passphrase mạnh hoặc bật **BitLocker To Go** để lỡ đánh rơi USB cũng không bị lộ thông tin (**Confidentiality**)!

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

Nộp **01 tệp báo cáo hoàn chỉnh** (`MSSV_HoTen_TH-SEC02.pdf` hoặc `.md`) lên hệ thống TinHocPortal. Thang điểm đánh giá **10 điểm** được phân bổ chi tiết như sau:

| Hạng mục đánh giá | Yêu cầu minh chứng cụ thể trong báo cáo | Điểm tối đa |
| :--- | :--- | :---: |
| **1. Phân loại chính xác cả 5 Mẫu tình huống** | Xác định đúng bản chất thật/giả của Mẫu #01, #02, #03, #04 và cặp #5A – #5B (không kết luận bừa tất cả đều là lừa đảo mà không phân biệt được thông báo hợp lệ). | **2.5 điểm** |
| **2. Bóc tách kỹ thuật URL, Tệp đính kèm & Tâm lý** | Chỉ đúng tên miền gốc của từng URL (`xacthuc-edu-vn.top`, `tinhocportal.edu.vn`, `vietcombank-hoantien-sv.vn`, `faceb00k-vote-event.xyz`), giải thích đúng thủ đoạn `.zip` đặt mật khẩu + đuôi kép `.pdf.exe`, tệp `.apk` và đòn tâm lý khẩn cấp/tham thưởng. | **3.0 điểm** |
| **3. Thiết kế Kiến trúc, Ứng phó Ransomware & Quy trình Sao lưu 3-2-1** | Có bảng kiểm kê dữ liệu học kỳ thực tế + Sơ đồ `3-2-1` rõ ràng đủ 3 bản, 2 loại phương tiện, 1 bản Off-site + Giải thích đúng cơ chế chống Ransomware (Air-gapped, quy trình 4 bước ứng phó & Version History). | **2.5 điểm** |
| **4. Minh chứng thực thi & Diễn tập Version History** | Có ảnh chụp cấu trúc thư mục học kỳ ngăn nắp trên máy + Ảnh chụp màn hình giao diện *Version History (Lịch sử phiên bản)* thực tế trên OneDrive / Google Drive. | **2.0 điểm** |
| **Tổng cộng** | **Hoàn thành xuất sắc trạm đáy Vực Sâu 6.000m** | **10.0 điểm** |

---

## Thử thách lặn sâu hơn (Nâng cao)

Nếu muốn nâng cấp năng lực điều tra số và tự động hóa sao lưu lên tầm chuyên nghiệp, bạn hãy thử sức với 2 thử thách bổ sung sau:
1. **Kiểm tra độ toàn vẹn tệp bằng mã băm `SHA-256` trên dòng lệnh (Không cần cài thêm phần mềm!):**
   - Mở **PowerShell** trên Windows và chạy lệnh: `Get-FileHash .\BaoCao_TH-SEC02.pdf -Algorithm SHA256` (hoặc trên macOS/Linux chạy lệnh `shasum -a 256 BaoCao_TH-SEC02.pdf`).
   - Ghi lại chuỗi mã băm 64 ký tự thập lục phân thu được, sau đó thử mở tệp thêm đúng 1 dấu chấm `.` rồi lưu lại và chạy lệnh băm lần nữa để tận mắt chứng kiến **Hiệu ứng tuyết lở (Avalanche Effect)** làm thay đổi hoàn toàn mã băm như thế nào!
2. **Mã hóa gói sao lưu ngoại vi bằng 7-Zip `AES-256`:** Sử dụng phần mềm mã nguồn mở **7-Zip** (`7-zip.org`) nén thư mục sao lưu ra định dạng `.7z`, chọn phương thức mã hóa `AES-256`, tích chọn ô **Encrypt file names (Mã hóa cả tên tệp)** trước khi chép sang USB dự phòng để đạt đồng thời cả **Availability** (Tính sẵn sàng) và **Confidentiality** (Tính bí mật).
