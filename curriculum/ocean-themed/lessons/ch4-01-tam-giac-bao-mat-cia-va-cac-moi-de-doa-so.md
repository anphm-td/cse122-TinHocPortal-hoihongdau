---
id: ch4-01
chapterId: ch4
order: 1
title: "Tam giác bảo mật CIA và các mối đe dọa số"
shortTitle: "Tam giác CIA & Mối đe dọa số"
summary: "Hiểu ba trụ cột Tam giác bảo mật CIA, mô hình kiểm soát AAA, quản trị rủi ro và phân biệt 6 nhóm phần mềm độc hại (Malware) cùng nguyên tắc phòng thủ nhiều lớp."
status: published
badge: Bài học
badgeVariant: info
tags: [CIA Triad, AAA, Malware, Ransomware, Defense in Depth]
videoUrl: ""
videoCaption: "Video • Tam giác bảo mật CIA và các mối đe dọa số"
videoDuration: "12:00"
practiceId: ""
rememberTitle: Ghi nhớ
rememberText: "Mọi biện pháp bảo mật đều hướng tới bảo vệ Tam giác CIA (Confidentiality – Integrity – Availability) kết hợp mô hình AAA; tuyệt đối không tắt trình diệt virus để chạy phần mềm crack."
readingTime: "12 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 4 • VỰC SÂU"
depth: "4.400m"
---

# Bài 01: Tam giác bảo mật CIA và các mối đe dọa số

🛡️ **TẦNG 4 • VỰC SÂU (4.000–6.000m) • 🐙 Bạch Tuộc Dumbo** | Chương 4 • An toàn & Bảo mật  
⏱️ **Thời gian đọc:** 12 phút | 🤿 **Độ sâu trạm học:** 4.400m | 🔐 **Chủ đề:** An toàn & Bảo mật | ✅ **Điều kiện hoàn thành:** Đọc tối thiểu 12 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

Để hoàn thành trạm lặn đầu tiên của Tầng Vực Sâu ở độ sâu `4.400m`, bạn cần thực hiện tuần tự các bước sau:
- Đọc kỹ toàn bộ nội dung lý thuyết và đối chiếu bảng phân loại các dòng phần mềm độc hại (Malware), đảm bảo thời gian học tối thiểu **12 phút** và thanh tiến trình cuộn trang đạt **90%** trở lên.
- Quan sát sơ đồ **Tam giác bảo mật CIA**, mô hình **AAA** và tự liên hệ với ít nhất một tài sản số cá nhân của bạn (tài khoản LMS, email sinh viên, ứng dụng ngân hàng hoặc thư mục đồ án).
- Tự trả lời **3 câu hỏi trắc nghiệm tình huống** ở cuối bài trước khi nhấp mở phần giải thích đáp án để ghi nhận minh chứng hoàn thành trên hệ thống TinHocPortal.

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:
1. Giải thích chính xác ba trụ cột của **Tam giác bảo mật CIA** (*Confidentiality – Tính bí mật*, *Integrity – Tính toàn vẹn*, *Availability – Tính sẵn sàng*), mô hình kiểm soát **AAA** (*Authentication – Authorization – Accounting*) và xác định trụ cột nào bị xâm phạm trong các sự cố thực tế.
2. Phân biệt rõ bốn khái niệm quản trị rủi ro: **Tài sản (Asset)**, **Lỗ hổng (Vulnerability)**, **Mối đe dọa (Threat)** và **Rủi ro (Risk)**.
3. Phân biệt rõ ràng cơ chế lây nhiễm, khả năng tự nhân bản và mục đích phá hoại của 6 nhóm mã độc phổ biến: **Virus, Worm, Trojan Horse, Ransomware, Spyware/Keylogger** và **Adware**.
4. Nhận diện các con đường lây nhiễm mã độc thường gặp nhất đối với sinh viên đại học (phần mềm *crack*, USB công cộng, tệp đuôi kép) và vận dụng nguyên tắc **Phòng thủ nhiều lớp (Defense in Depth)** cùng **Đặc quyền tối thiểu (Least Privilege)**.

---

## Liên tưởng đại dương

Ở độ sâu **4.400m** của **Tầng Vực Sâu (Abyssal Zone)** — lãnh địa của **Bạch Tuộc Dumbo 🐙**, cột nước khổng lồ phía trên tạo ra áp suất hơn 440 kg trên mỗi xăng-ti-mét vuông vỏ tàu. Một con tàu lặn thám hiểm muốn sống sót và hoàn thành sứ mệnh khoa học phải giữ vững đồng thời ba điều kiện: khoang liên lạc không bị rò rỉ tín hiệu mật ra ngoài (**Tính bí mật**), cảm biến đo đạc áp suất không bị sai lệch thông số (**Tính toàn vẹn**), và hệ thống dưỡng khí cùng động cơ luôn sẵn sàng vận hành khi cần nổi lên (**Tính sẵn sàng**).

Bên ngoài lớp kính cường lực dày hàng chục xăng-ti-mét kia là những loài ký sinh trùng biển sâu, vi khuẩn ăn mòn vỏ thép và những mối nguy hiểm ẩn mình trong bóng tối — giống hệt thế giới **phần mềm độc hại (Malware)** đang âm thầm rình rập mọi lỗ hổng hệ điều hành chưa vá trên chiếc laptop của bạn. Muốn gia cố vỏ tàu, trước hết bạn phải hiểu rõ kết cấu chịu lực của nó và nhận mặt từng kẻ thù dưới đáy biển.

---

## 1.1. Tam giác bảo mật CIA, mô hình AAA và quản trị rủi ro

Trong ngành an toàn thông tin quốc tế, **CIA Triad** (viết tắt của **Confidentiality – Integrity – Availability**) đóng vai trò là kim chỉ nam để thiết kế và đánh giá mọi hệ thống bảo mật, từ chiếc điện thoại cá nhân cho tới hạ tầng ngân hàng trung ương.

```mermaid
flowchart TD
    CIA["Tam giác Bảo mật Thông tin (CIA Triad)"]
    CIA --> C["Confidentiality (Tính bí mật): Chỉ người có thẩm quyền mới được XEM"]
    CIA --> I["Integrity (Tính toàn vẹn): Dữ liệu chính xác, không bị SỬA ĐỔI trái phép"]
    CIA --> A["Availability (Tính sẵn sàng): Truy cập được ĐÚNG LÚC khi người dùng cần"]
    C --- MeasureC["Giải pháp: Mật khẩu mạnh, 2FA, Mã hóa, Phân quyền"]
    I --- MeasureI["Giải pháp: Hàm băm (Hash), Chữ ký số, Nhật ký kiểm toán"]
    A --- MeasureA["Giải pháp: Sao lưu 3-2-1, Chống DDoS, Dự phòng phần cứng"]
```

Hãy xem xét chi tiết từng trụ cột thông qua các tình huống sát sườn với đời sống sinh viên:

### 1. Tính bí mật (Confidentiality)
- **Bản chất:** Đảm bảo thông tin nhạy cảm chỉ được tiếp cận bởi đúng chủ thể được cấp quyền; người lạ hoặc kẻ tấn công không thể đọc hay sao chép trộm.
- **Ví dụ vi phạm:** Bạn để quên tài khoản email sinh viên đang đăng nhập trên máy tính phòng thực hành, kẻ xấu tải về ảnh chụp Căn cước công dân và bảng điểm cá nhân của bạn; hoặc tin tặc nghe lén mật khẩu khi bạn đăng nhập web không mã hóa ở quán cà phê.

### 2. Tính toàn vẹn (Integrity)
- **Bản chất:** Đảm bảo dữ liệu giữ nguyên sự chính xác, đầy đủ và đáng tin cậy từ lúc tạo ra, trong suốt quá trình truyền tải cho đến khi lưu trữ — không bị chỉnh sửa, chèn thêm hay xóa bớt trái phép.
- **Ví dụ vi phạm:** Kẻ gian xâm nhập hệ thống sửa điểm thi môn Tin học đại cương từ `4.5` thành `9.0`; hoặc nguy hiểm hơn, mã độc âm thầm sửa số tài khoản nhận học phí trong thông báo PDF của nhà trường thành số tài khoản của kẻ lừa đảo (dữ liệu vẫn đọc được, hệ thống vẫn chạy, nhưng nội dung đã bị làm sai lệch!).

### 3. Tính sẵn sàng (Availability)
- **Bản chất:** Đảm bảo hệ thống, mạng lưới và dữ liệu luôn hoạt động ổn định, sẵn sàng phục vụ người dùng hợp pháp bất cứ khi nào họ cần.
- **Ví dụ vi phạm:** Cổng đăng ký tín chỉ bị quá tải hoặc bị tấn công từ chối dịch vụ phân tán (**DDoS**) khiến sinh viên không thể vào đăng ký môn học; hoặc ổ cứng laptop bị hỏng đúng 30 phút trước giờ bảo vệ đồ án mà không có bản sao lưu dự phòng.

> [!TIP]
> **Mẹo phân biệt nhanh trong 5 giây:** Khi đọc một sự cố bảo mật, hãy tự hỏi: *"Dữ liệu bị lộ cho người ngoài biết (**C**), bị lén sửa sai nội dung (**I**), hay bị khóa/sập không dùng được nữa (**A**)?"* Lưu ý rằng một cuộc tấn công thực tế hoàn toàn có thể phá vỡ cùng lúc 2 hoặc cả 3 trụ cột (chẳng hạn Ransomware vừa đánh cắp dữ liệu để tống tiền — mất **C**, vừa khóa toàn bộ tệp khiến bạn không thể làm việc — mất **A**).

### 4. Mô hình kiểm soát AAA và 4 khái niệm quản trị rủi ro
Bên cạnh Tam giác CIA, mọi hệ thống quản trị truy cập hiện đại đều vận hành theo khung **AAA**:
- **Authentication (Xác thực):** Trả lời câu hỏi *"Bạn là ai?"* thông qua mật khẩu, mã OTP hoặc sinh trắc học.
- **Authorization (Phân quyền):** Trả lời câu hỏi *"Bạn được làm gì?"* (ví dụ: sinh viên chỉ được xem điểm cá nhân trên TinHocPortal, giảng viên mới có quyền nhập hoặc chỉnh sửa điểm).
- **Accounting / Auditing (Ghi nhật ký & Kiểm toán):** Ghi lại lịch sử truy cập, địa chỉ IP và thao tác để truy vết khi xảy ra sự cố.

Đồng thời, khi đánh giá mức độ an toàn của một thiết bị hay hệ thống, cần phân biệt 4 khái niệm:
- **Tài sản (Asset):** Thứ có giá trị cần bảo vệ (tài khoản `.edu.vn`, khóa luận tốt nghiệp, cơ sở dữ liệu sinh viên).
- **Lỗ hổng (Vulnerability):** Điểm yếu kỹ thuật hoặc quy trình cho phép kẻ xấu khai thác (máy tính phòng thực hành lâu ngày không cập nhật bản vá Windows, mật khẩu yếu, thư mục đám mây chia sẻ công khai).
- **Mối đe dọa (Threat):** Tác nhân hoặc sự kiện có khả năng khai thác lỗ hổng gây thiệt hại (tin tặc, mã độc Ransomware, lỗi thao tác, sự cố phần cứng).
- **Rủi ro (Risk):** Xác suất xảy ra sự cố và mức độ tổn thất khi một mối đe dọa khai thác thành công lỗ hổng trên tài sản.

---

## 1.2. Hệ sinh thái phần mềm độc hại (Malware) dưới đáy vực số

**Malware** (*Malicious Software* — Phần mềm độc hại) là thuật ngữ chung chỉ mọi đoạn mã hoặc chương trình được viết ra với ý đồ xâm nhập, đánh cắp, phá hoại hoặc chiếm quyền điều khiển thiết bị mà không có sự đồng ý minh bạch của chủ sở hữu. Nhiều người quen gọi tất cả mã độc là "virus", nhưng thực tế mỗi chủng loại có cơ chế tấn công hoàn toàn khác nhau:

| Loại Malware | Vật chủ & Cơ chế lây lan | Khả năng tự nhân bản | Mục đích & Tác hại điển hình |
| :--- | :--- | :---: | :--- |
| **Virus** | Phải **bám ký sinh vào một tệp sạch** (tệp `.exe`, tài liệu Word chứa Macro độc). Chỉ kích hoạt khi người dùng mở/chạy tệp đó. | Có (khi tệp vật chủ được kích hoạt) | Làm hỏng tệp hệ thống, xóa dữ liệu, chiếm dụng tài nguyên làm chậm máy. |
| **Worm (Sâu máy tính)** | Chương trình độc lập, tự động dò quét lỗ hổng mạng LAN/Internet hoặc phát tán qua cổng USB mà **không cần người dùng nhấp mở tệp**. | **Rất mạnh** (tự động lan qua mạng) | Làm nghẽn băng thông mạng nội bộ, mở đường tải thêm mã độc khác vào hàng nghìn máy cùng lúc. |
| **Trojan Horse (Ngựa thành Troy)** | **Ngụy trang** dưới vỏ bọc phần mềm hữu ích, miễn phí (công cụ *crack* phần mềm, bản mod game, trình tăng tốc máy tính). | Không tự nhân bản | Âm thầm mở "cửa hậu" (*Backdoor*) cho tin tặc điều khiển máy từ xa, đánh cắp phiên đăng nhập trình duyệt. |
| **Ransomware (Mã độc tống tiền)** | Thường xâm nhập qua email lừa đảo, lỗ hổng hệ điều hành hoặc đi kèm Trojan trong phần mềm lậu. | Tùy biến thể (nhiều dòng kết hợp Worm như WannaCry) | **Mã hóa khóa chặt toàn bộ tài liệu** (`.docx`, `.xlsx`, `.pdf`, ảnh kỷ niệm) và đòi tiền chuộc (thường từ `300 USD` đến hàng nghìn USD bằng tiền mã hóa). |
| **Spyware / Keylogger** | Cài lén qua phần mềm trôi nổi, tiện ích mở rộng trình duyệt (Browser Extension) độc hại hoặc đường dẫn lừa đảo. | Không tự nhân bản | **Theo dõi ngầm**: chụp màn hình, thu âm webcam, đặc biệt **Keylogger** ghi lại từng phím bạn gõ để lấy cắp mật khẩu ngân hàng, email. |
| **Adware (Phần mềm quảng cáo)** | Đính kèm theo các bộ cài phần mềm miễn phí khi người dùng bấm *"Next -> Next"* liên tục mà không đọc kỹ tùy chọn đi kèm. | Không tự nhân bản | Tự động bật hàng loạt cửa sổ quảng cáo phản cảm, tự đổi trang chủ trình duyệt, thu thập lịch sử tìm kiếm và làm máy nóng, giật lag. |

---

## 1.3. Giải phẫu con đường lây nhiễm thực tế: Cái bẫy "Phần mềm Crack" và Tệp hai đuôi

Tại sao sinh viên đại học lại là một trong những nhóm nạn nhân chịu thiệt hại nặng nề nhất bởi **Trojan Info-stealer** (mã độc đánh cắp cookie đăng nhập) và **Ransomware**? Nguyên nhân số một đến từ thói quen tìm kiếm các công cụ kích hoạt bản quyền lậu (*crack, keygen, patch*) cho phần mềm đồ họa, kỹ thuật hoặc game.

```mermaid
sequenceDiagram
    participant SV as "Sinh viên"
    participant Web as "Web tải phần mềm Crack"
    participant AV as "Trình diệt Virus (Defender)"
    participant Malware as "Trojan / Ransomware"
    participant Hacker as "Máy chủ Tin tặc"

    SV->>Web: Tải bộ cài kèm tệp Patch_Active.exe
    Web-->>SV: Hướng dẫn: "Hãy tắt Windows Defender trước khi giải nén!"
    SV->>AV: Tự tay tắt bảo vệ thời gian thực (Real-time Protection)
    SV->>Malware: Chạy tệp Patch_Active.exe dưới quyền Quản trị (Run as Admin)
    Malware->>SV: Vẫn kích hoạt được phần mềm để tránh nghi ngờ
    Malware->>Hacker: Âm thầm gửi toàn bộ mật khẩu & Cookie trình duyệt về máy chủ
    Malware->>SV: Mã hóa toàn bộ ổ đĩa D:, đổi đuôi tệp thành .locked và hiện thông báo đòi 500 USD
```

> [!CAUTION]
> **Không có bữa trưa nào miễn phí trên chợ đen mạng!** Khi một trang web hướng dẫn bạn *"Tắt trình diệt virus vì phần mềm nhận nhầm tệp crack là mã độc"*, bạn đang tự tay mở khóa cửa khoang tàu lặn ở độ sâu 4.400m. Hơn 80% các công cụ bẻ khóa trôi nổi hiện nay cài cắm dòng mã độc **Lumma Stealer / RedLine Stealer** có khả năng hút sạch Cookie phiên đăng nhập khiến bạn mất quyền kiểm soát Facebook, Gmail, YouTube chỉ trong vài phút mà không cần hỏi lại mật khẩu!

Bên cạnh phần mềm lậu, hãy đặc biệt cảnh giác với hai thủ đoạn ngụy trang tệp kinh điển sau:
1. **Thủ đoạn tệp mở rộng kép (Double Extension):** Mặc định Windows thường ẩn phần đuôi tệp quen thuộc. Tin tặc đặt tên tệp là `Danh-sach-hoc-bong-HK1.pdf.exe` kèm biểu tượng hình tờ giấy PDF. Trên màn hình máy chưa bật hiển thị đuôi tệp, bạn chỉ nhìn thấy `Danh-sach-hoc-bong-HK1.pdf` — nhưng thực chất đó là tệp thực thi `.exe`!
2. **USB tại tiệm in ấn công cộng:** Sâu máy tính (Worm) tại các máy in dịch vụ thường ẩn toàn bộ thư mục thật của bạn trên USB, rồi tạo ra các lối tắt (`.lnk`) trùng tên thư mục kèm biểu tượng y hệt. Khi bạn cắm lại USB vào laptop cá nhân và nhấp đúp vào lối tắt đó, mã độc lập tức kích hoạt.

---

## 1.4. Nguyên tắc phòng tuyến nhiều lớp (Defense in Depth) & Đặc quyền tối thiểu

Không có một công cụ đơn lẻ nào chặn được 100% mối đe dọa. Các kỹ sư an ninh mạng luôn áp dụng song hành hai triết lý: **Phòng thủ chiều sâu (Defense in Depth)** — dựng nhiều lớp vỏ bảo vệ lồng vào nhau để nếu lớp ngoài bị xuyên thủng thì lớp trong vẫn kịp thời ngăn chặn thiệt hại — và **Nguyên tắc đặc quyền tối thiểu (Principle of Least Privilege)** — chỉ sử dụng tài khoản có đúng quyền hạn cần thiết thay vì dùng quyền Quản trị viên (*Administrator*) cho mọi thao tác lướt web thường ngày:

1. **Cập nhật hệ điều hành và trình duyệt tự động (Patch Management):** Các bản cập nhật Windows Update, macOS Update hay Chrome/Edge không chỉ thêm tính năng mới mà chủ yếu để **vá các lỗ hổng bảo mật nghiêm trọng (Zero-day / CVE)** mà Worm và Ransomware lợi dụng để xâm nhập.
2. **Giữ trình bảo vệ tích hợp luôn bật:** Trên Windows 10/11, **Windows Security (Microsoft Defender)** đã đạt chuẩn bảo vệ hàng đầu thế giới cho người dùng phổ thông mà hoàn toàn miễn phí — tuyệt đối không vô hiệu hóa tính năng *Real-time protection*.
3. **Hiển thị phần mở rộng tệp tin (File Name Extensions):** Mở *File Explorer* trên Windows -> chọn thẻ **View** -> **Show** -> tích chọn **File name extensions** để lật tẩy ngay mọi tệp `.pdf.exe`, `.docx.scr` hay `.jpg.vbs`.
4. **Ưu tiên phần mềm mã nguồn mở hoặc bản quyền giáo dục:** Thay vì tìm bản *crack* tiềm ẩn Trojan, sinh viên hãy tận dụng gói bản quyền miễn phí theo email `.edu.vn` của trường (Microsoft 365 Education, GitHub Student Developer Pack, AutoCAD Educational) hoặc các phần mềm nguồn mở uy tín (LibreOffice, GIMP, Blender, Inkscape, VLC).

> [!WARNING]
> **Nếu không may dính Ransomware đòi tiền chuộc (ví dụ \$500 Bitcoin), bạn có nên trả tiền không?** Câu trả lời của các tổ chức an ninh mạng quốc tế là **KHÔNG KHUYẾN KHÍCH**. Việc chuyển tiền không hề đảm bảo tin tặc sẽ gửi khóa giải mã hoạt động được, đồng thời còn đánh dấu bạn là "con mồi sẵn sàng chi trả" cho các đợt tống tiền tiếp theo. Ngắt kết nối Wi-Fi/dây mạng ngay lập tức để ngăn mã độc lan sang ổ mạng chung, kiểm tra công cụ giải mã miễn phí tại dự án quốc tế *No More Ransom* (`nomoreransom.org`), và khôi phục dữ liệu từ bản sao lưu sạch (sẽ học kỹ ở Bài 05).

---

## Tóm tắt nhanh tại trạm lặn

- **Tam giác bảo mật CIA** gồm ba trụ cột không thể tách rời: **Confidentiality** (chống lộ lọt), **Integrity** (chống sửa đổi sai lệch) và **Availability** (đảm bảo truy cập thông suốt), phối hợp với mô hình kiểm soát **AAA** (*Authentication, Authorization, Accounting*).
- **Virus** cần bám vào tệp vật chủ và chờ người dùng mở tệp; **Worm** tự động nhân bản và lây lan qua lỗ hổng mạng/USB không cần tương tác.
- **Trojan Horse** giả dạng phần mềm hợp pháp (nhất là công cụ *crack*) để mở cửa hậu; **Spyware/Keylogger** rình mò thao tác bàn phím; **Ransomware** khóa mã hóa dữ liệu để đòi tiền chuộc.
- Tuyệt đối không tắt trình diệt virus theo lời hướng dẫn của các trang tải phần mềm lậu và luôn bật chế độ hiển thị phần mở rộng tệp (`.exe`, `.scr`, `.lnk`) trên hệ điều hành.
- Phòng vệ hiệu quả nhất là kết hợp cập nhật bản vá thường xuyên, tuân thủ **Defense in Depth** & **Least Privilege**, sử dụng phần mềm nguồn gốc rõ ràng và duy trì bản sao lưu dữ liệu tách biệt.

---

## Tự kiểm tra & Minh chứng hoàn thành

Hãy đọc kỹ 3 tình huống thực tế dưới đây, tự chọn phương án đúng nhất rồi nhấp vào mũi tên mở rộng để đối chiếu kết quả:

### Câu 1: Xác định trụ cột bảo mật bị xâm phạm
Trong đợt đóng học phí đầu học kỳ, kẻ tấn công xâm nhập vào trang tin tức của khoa và sửa đổi duy nhất dãy số tài khoản ngân hàng nhận tiền trong thông báo chính thức thành tài khoản cá nhân của hắn, trong khi trang web vẫn truy cập nhanh chóng và công khai cho mọi người. Trụ cột chính nào trong Tam giác bảo mật CIA đã bị xâm phạm trực tiếp nhất?

- A. Tính bí mật (Confidentiality)
- B. Tính toàn vẹn (Integrity)
- C. Tính sẵn sàng (Availability)
- D. Tính ẩn danh (Anonymity)

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B. Tính toàn vẹn (Integrity)**

**Giải thích:** Thông báo học phí vốn là thông tin công khai (không vi phạm Tính bí mật) và trang web vẫn hoạt động bình thường (không vi phạm Tính sẵn sàng). Tuy nhiên, dữ liệu gốc đã bị **sửa đổi trái phép làm sai lệch tính chính xác**, khiến sinh viên chuyển nhầm tiền — đây chính là biểu hiện điển hình nhất của việc mất **Tính toàn vẹn (Integrity)**.
</details>

---

### Câu 2: Phân biệt cơ chế hoạt động của Malware
Một sinh viên cắm chiếc USB vừa in tài liệu ngoài tiệm photocopy vào máy tính phòng CLB. Dù bạn ấy chưa hề nhấp mở bất kỳ tệp văn bản nào bên trong, chỉ vài phút sau toàn bộ 15 máy tính nối chung mạng nội bộ (LAN) chưa cập nhật bản vá của phòng CLB đều tự động bị nhiễm mã độc tương tự. Loại mã độc nào có đặc trưng tự nhân bản và phát tán độc lập qua mạng như vậy?

- A. Adware (Phần mềm quảng cáo)
- B. Spyware thuần túy
- C. Worm (Sâu máy tính)
- D. Tệp văn bản Word thông thường

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C. Worm (Sâu máy tính)**

**Giải thích:** Khác với Virus (phải bám vào tệp vật chủ và chờ người dùng kích hoạt tệp) hay Trojan (không tự nhân bản), **Worm (Sâu máy tính)** là chương trình độc lập có khả năng tự động dò tìm lỗ hổng bảo mật trên mạng nội bộ/Internet hoặc cơ chế tự chạy ngoại vi để tự nhân bản sang hàng loạt máy tính khác mà không cần thao tác mở tệp của con người.
</details>

---

### Câu 3: Phản ứng an toàn trước phần mềm không rõ nguồn gốc
Để làm bài tập dựng video gấp, Nam tải một bộ cài phần mềm biên tập chuyên nghiệp kèm tệp `Keygen_Patch_2026.exe` từ một diễn đàn chia sẻ miễn phí. Trong tệp hướng dẫn `ReadMe.txt` có ghi rõ: *"Bắt buộc tắt Windows Security trước khi chạy tệp Patch vì trình diệt virus nhận diện nhầm thuật toán kích hoạt"*. Hành động đúng đắn nhất Nam nên làm là gì?

- A. Tắt tạm Windows Security trong 5 phút để chạy tệp Patch xong rồi bật lại ngay là an toàn tuyệt đối.
- B. Bấm chuột phải chọn *Run as administrator* thật nhanh để vượt qua cảnh báo bảo mật.
- C. Dừng lại và xóa ngay bộ cài đó, không tắt trình bảo vệ; chuyển sang dùng phần mềm miễn phí/mã nguồn mở uy tín (như DaVinci Resolve bản Free, CapCut chính chủ, Kdenlive) hoặc gói ưu đãi sinh viên.
- D. Đổi đuôi tệp `.exe` thành `.txt` rồi đổi ngược lại để làm sạch virus bên trong tệp.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C. Dừng lại và xóa ngay bộ cài đó, không tắt trình bảo vệ; chuyển sang dùng phần mềm miễn phí/mã nguồn mở uy tín hoặc gói ưu đãi sinh viên.**

**Giải thích:** Chỉ cần 1–2 giây chạy dưới quyền Administrator khi đã tắt trình diệt virus, một **Trojan / Info-stealer** đã kịp trích xuất toàn bộ mật khẩu, cookie trình duyệt và cài cửa hậu bền vững vào hệ thống — việc bật lại trình diệt virus sau đó thường đã quá muộn. Việc đổi tên đuôi tệp cũng không làm thay đổi mã nhị phân độc hại bên trong.
</details>
