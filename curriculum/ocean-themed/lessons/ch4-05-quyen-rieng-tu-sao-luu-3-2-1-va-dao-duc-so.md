---
id: ch4-05
chapterId: ch4
order: 5
title: "Quyền riêng tư, quy tắc sao lưu 3-2-1 và đạo đức số"
shortTitle: "Quyền riêng tư, 3-2-1 & Đạo đức số"
summary: "Quản lý Dấu chân số và giới hạn chế độ Ẩn danh; triển khai Quy tắc sao lưu 3-2-1 kháng Ransomware và quy trình ứng phó sự cố; tuân thủ giấy phép Creative Commons và đạo đức AI."
status: published
badge: Bài học
badgeVariant: info
tags: [Digital Footprint, Sao lưu 3-2-1, Creative Commons, Đạo đức AI, Ransomware]
videoUrl: ""
videoCaption: "Video • Quyền riêng tư, quy tắc sao lưu 3-2-1 và đạo đức số"
videoDuration: "10:00"
practiceId: TH-SEC02
rememberTitle: Ghi nhớ
rememberText: "Duy trì Quy tắc sao lưu 3-2-1 (có bản ngoại tuyến Air-gapped & lịch sử phiên bản Cloud), tôn trọng bản quyền Creative Commons (BY/NC/ND/SA) và bảo vệ dữ liệu nhạy cảm khi làm việc với AI."
readingTime: "10 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 4 • VỰC SÂU"
depth: "6.000m"
---

# Bài 05: Quyền riêng tư, quy tắc sao lưu 3-2-1 và đạo đức số

🛡️ **TẦNG 4 • VỰC SÂU (4.000–6.000m) • 🐙 Bạch Tuộc Dumbo** | Chương 4 • An toàn & Bảo mật  
⏱️ **Thời gian đọc:** 10 phút | 🤿 **Độ sâu trạm học:** 6.000m | 🔐 **Chủ đề:** An toàn & Bảo mật | ✅ **Điều kiện hoàn thành:** Đọc tối thiểu 10 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

Chạm tới ranh giới đáy của Tầng Vực Sâu ở độ sâu `6.000m`, bạn sẽ hoàn thiện mảnh ghép cuối cùng của an toàn thông tin hiện đại: bảo vệ quyền riêng tư, xây dựng phương án phục hồi dữ liệu sau thảm họa và rèn luyện bản lĩnh đạo đức công dân số:
- Đọc trọn vẹn bài học trong tối thiểu **10 phút** và cuộn đạt **90%** chiều dài nội dung.
- Đối chiếu sơ đồ **Sao lưu 3-2-1** với cách bạn đang lưu trữ bài tập, đồ án trên máy tính hiện tại để chuẩn bị lập kế hoạch thực tế ở bài thực hành **TH-SEC02**.
- Trả lời **3 câu hỏi trắc nghiệm tình huống** cuối bài để hoàn thành toàn bộ 5 trạm lý thuyết Chương 4 và sẵn sàng đối đầu **Bạch Tuộc Dumbo 🐙** ở bài kiểm tra cuối chương.

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:
1. Phân biệt **Dấu chân số chủ động** và **Dấu chân số thụ động**, hiểu đúng giới hạn của Chế độ ẩn danh (*Incognito Mode*) và thiết lập quyền kiểm soát dữ liệu cá nhân trên trình duyệt, mạng xã hội, điện thoại.
2. Triển khai đúng **Quy tắc sao lưu 3-2-1** (phân biệt rạch ròi giữa *Đồng bộ hóa – Sync* và *Sao lưu tách biệt – Backup*) cùng quy trình ứng phó nhanh khi gặp sự cố lộ mật khẩu hoặc nhiễm **Ransomware**.
3. Giải mã ý nghĩa của các mô-đun giấy phép **Creative Commons (`CC BY`, `NC`, `SA`, `ND`)** và tuân thủ pháp luật về sở hữu trí tuệ, bản quyền phần mềm trong học tập.
4. Thực hành ứng xử văn minh trên không gian mạng và áp dụng nguyên tắc liêm chính học thuật, bảo mật dữ liệu khi làm việc cùng các công cụ Trí tuệ nhân tạo (AI).

---

## Liên tưởng đại dương

Ở cột mốc **6.000m** — rìa đáy sâu thẳm nhất của **Tầng Vực Sâu** nơi **Bạch Tuộc Dumbo 🐙** canh giữ cánh cổng xuống Rãnh Đại Dương — mọi con tàu thám hiểm viễn dương đều mang theo một thiết bị bất khả xâm phạm: **Hộp đen cứu sinh (Submersible Black Box)** bọc titan chịu nhiệt và phao tự nổi độc lập. Dù thân tàu chính có gặp sự cố va chạm đá ngầm hay chập điện toàn cục, hộp đen vẫn tự động tách rời và đưa toàn bộ dữ liệu nghiên cứu quý giá nổi lên mặt biển an toàn. Đồng thời, các đoàn khoa học quốc tế khi lặn xuống đây luôn tuân thủ nghiêm ngặt công ước bảo tồn sinh cảnh biển sâu: không xả rác thải, không phá hủy hệ sinh thái và minh bạch nguồn dữ liệu công bố.

Trong thế giới số, **Quy tắc sao lưu 3-2-1** chính là chiếc hộp đen cứu sinh bất bại của bạn, còn **Quyền riêng tư & Đạo đức số** là la bàn giữ cho danh tiếng học thuật và nghề nghiệp của bạn bền vững suốt nhiều thập kỷ sau khi ra trường.

---

## 5.1. Dấu chân số (Digital Footprint) và quyền kiểm soát dữ liệu cá nhân

Mỗi thao tác của bạn trên Internet đều để lại những vết tích dữ liệu lâu dài gọi là **Dấu chân số (Digital Footprint)**, được chia thành hai nhóm:

1. **Dấu chân số chủ động (Active Footprint):** Những nội dung chính bạn chủ ý đăng tải hoặc gửi đi — bài viết công khai, bình luận tranh luận trên diễn đàn, ảnh chụp thẻ sinh viên/vé máy bay có mã vạch đăng lên Story, hay hồ sơ xin việc trực tuyến.
2. **Dấu chân số thụ động (Passive Footprint):** Dữ liệu được các nền tảng âm thầm thu thập khi bạn lướt web — địa chỉ IP, lịch sử tìm kiếm, thời gian dừng lại xem một video, **Third-party Cookies** (cookie theo dõi quảng cáo liên trang), tọa độ định vị GPS ẩn trong siêu dữ liệu ảnh chụp (**EXIF Metadata**) và quyền truy cập danh bạ/micro của ứng dụng di động.

> [!WARNING]
> **Hiểu đúng về Chế độ Ẩn danh (Incognito / InPrivate Mode) trên trình duyệt!** Bật cửa sổ Ẩn danh **CHỈ giúp không lưu lại** lịch sử duyệt web, cookie và dữ liệu biểu mẫu trên chính chiếc máy tính đó sau khi bạn đóng cửa sổ (rất hữu ích khi mượn máy phòng thực hành). Chế độ Ẩn danh **KHÔNG HỀ ẩn danh bạn trên mạng**: Quản trị viên mạng Wi-Fi trường học/công ty, Nhà cung cấp dịch vụ Internet (ISP) và chính các trang web bạn đăng nhập vẫn nhìn thấy rõ địa chỉ IP và hoạt động của bạn!

### 4 thói quen bảo vệ quyền riêng tư thiết thực cho sinh viên
- **Không đăng ảnh chứa mã định danh nhạy cảm:** Tuyệt đối che kín số CCCD, mã QR vé tàu xe/vé sự kiện, mã vạch bưu phẩm và địa chỉ phòng trọ chi tiết trước khi đăng ảnh lên mạng xã hội.
- **Kiểm toán quyền ứng dụng (App Permissions):** Trên iOS/Android, chỉ cấp quyền *Vị trí (Location)* và *Micro/Camera* ở chế độ **"Chỉ khi dùng ứng dụng" (While Using the App)**; từ chối ngay nếu một ứng dụng đèn pin hay chỉnh ảnh đòi quyền đọc Danh bạ và Tin nhắn.
- **Tắt Cookie bên thứ ba & Trình theo dõi:** Bật chế độ *Enhanced Tracking Protection / Chặn cookie của bên thứ ba* trên trình duyệt để hạn chế mạng lưới quảng cáo bám đuôi.
- **Xóa dữ liệu cá nhân theo định kỳ:** Kiểm tra mục *Quản lý hoạt động (My Activity)* trên tài khoản Google/Facebook để giới hạn lưu lịch sử vị trí và lịch sử giọng nói tự động.

---

## 5.2. Quy tắc sao lưu bất bại 3-2-1 và Ứng phó sự cố Ransomware

Trong suốt 4 năm đại học, câu chuyện bi kịch lặp lại mỗi mùa bảo vệ đồ án tốt nghiệp là: *"Ổ cứng SSD laptop bỗng dưng đột tử không nhận diện"* hoặc *"Máy dính Ransomware khóa sạch toàn bộ thư mục luận văn đêm trước ngày nộp"*. Mọi chuyên gia an toàn thông tin đều khẳng định: **Người dùng chỉ chia làm hai nhóm — nhóm ĐÃ sao lưu dữ liệu và nhóm SẮP mất dữ liệu!**

Chuẩn mực vàng toàn cầu để bảo vệ dữ liệu quan trọng là **Quy tắc sao lưu 3-2-1**:

```mermaid
flowchart TD
    Data["Tài liệu Học tập & Đồ án Quan trọng"]
    Data --> Rule3["Số 3: Duy trì tối thiểu 3 BẢN dữ liệu (1 bản gốc làm việc + 2 bản sao lưu)"]
    Rule3 --> Rule2["Số 2: Lưu trên ít nhất 2 LOẠI phương tiện lưu trữ khác nhau (tránh hỏng cùng lúc)"]
    Rule2 --> Media1["Phương tiện 1: Ổ SSD bên trong Laptop cá nhân (Bản gốc)"]
    Rule2 --> Media2["Phương tiện 2: Ổ cứng di động gắn ngoài (Rút cáp cất riêng sau khi chép!)"]
    Rule3 --> Rule1["Số 1: Ít nhất 1 bản đặt KHÁC VỊ TRÍ ĐỊA LÝ / Đám mây (Cloud có Lịch sử phiên bản)"]
    Rule1 --> Cloud["OneDrive / Google Drive (Chống cháy nổ, ngập nước hoặc mất cắp cả balo đựng Laptop + Ổ rời)"]
```

### Cẩn trọng: Đồng bộ hóa (Sync) KHÔNG đồng nghĩa với Sao lưu cách ly (Backup)!
Rất nhiều người cài ứng dụng *Google Drive for Desktop* hoặc *OneDrive* đồng bộ tự động thư mục `Documents` rồi yên tâm rằng mình đã an toàn tuyệt đối trước Ransomware. Hãy xem điều gì xảy ra nếu không hiểu sâu cơ chế:
- Nếu laptop bị nhiễm **Ransomware**, mã độc mã hóa tệp `LuanVan.docx` trên máy thành tệp khóa hỏng -> Phần mềm đồng bộ thấy tệp thay đổi liền **tự động tải bản bị mã hóa đó đè lên đám mây trong tích tắc**!
- Nếu bạn cắm sẵn ổ cứng gắn ngoài vào cổng USB laptop 24/24 giờ, Ransomware cũng mã hóa luôn cả ổ cứng gắn ngoài như một ổ đĩa thông thường (`E:\`)!

Vì vậy, để Quy tắc `3-2-1` thực sự bất bại trước Ransomware, bạn cần tuân thủ **2 chốt chặn kỹ thuật**:
1. **Với bản lưu ngoại vi (Ổ cứng gắn ngoài / USB dung lượng lớn):** Thực hiện sao lưu định kỳ (ví dụ tối Chủ nhật hàng tuần), sau khi chép xong **BẮT BUỘC ngắt kết nối rút cáp vật lý (Offline / Air-gapped)** cất vào tủ. Mã độc trên mạng không thể vươn tới một ổ đĩa không cắm điện!
2. **Với bản lưu Đám mây (Off-site Cloud):** Sử dụng dịch vụ đám mây có tính năng **Lịch sử phiên bản tệp (Version History)** trong 30 ngày (như OneDrive Microsoft 365 hoặc Google Workspace) để dù tệp bị ghi đè bởi mã độc, bạn vẫn có thể bấm chuột phải khôi phục lại phiên bản sạch của ngày hôm qua. Cuối cùng, hãy thử mở kiểm tra tệp sao lưu định kỳ (*Test Restore*) để chắc chắn tệp không bị lỗi.

### Quy trình ứng phó khẩn cấp 4 bước khi gặp sự cố
- **Khi lỡ nhập mật khẩu vào trang Phishing:** (1) Đổi ngay mật khẩu tài khoản đó (và mọi tài khoản khác nếu lỡ dùng trùng) bằng thiết bị sạch; (2) Thu hồi toàn bộ phiên đăng nhập (*Sign out all devices*); (3) Bật ngay 2FA (TOTP/Passkey) và kiểm tra lại cài đặt chuyển tiếp email (*Forwarding rules*); (4) Cảnh báo bộ phận CNTT hoặc người liên quan nếu là tài khoản trường/công việc.
- **Khi máy tính bị nhiễm Ransomware:** (1) **Ngắt Wi-Fi / rút dây mạng LAN ngay lập tức** để cô lập, tuyệt đối KHÔNG cắm ổ cứng sao lưu vào máy đang nhiễm; (2) Chụp lại màn hình đòi tiền chuộc và báo bộ phận kỹ thuật, **không trả tiền chuộc**; (3) Cài đặt lại hệ điều hành sạch hoàn toàn; (4) Khôi phục dữ liệu từ bản sao lưu ngoại tuyến đạt chuẩn `3-2-1` hoặc lịch sử phiên bản sạch trên đám mây.

---

## 5.3. Sở hữu trí tuệ, bản quyền phần mềm và giấy phép Creative Commons

Bảo mật không chỉ là tự vệ mà còn là tôn trọng pháp luật và thành quả lao động trí tuệ của cộng đồng. Khi làm tiểu luận, thiết kế slide thuyết trình, biên tập video hay lập trình, bạn cần phân biệt rõ các loại giấy phép sử dụng tài nguyên số:

### 1. Phân loại bản quyền phần mềm
- **Phần mềm thương mại độc quyền (Proprietary Software):** Mã nguồn đóng, yêu cầu mua giấy phép hoặc thuê bao (Windows, Adobe Photoshop, Microsoft Office thương mại). Tự ý bẻ khóa (*crack*) vừa vi phạm Luật Sở hữu trí tuệ vừa rước mã độc Trojan vào máy.
- **Phần mềm miễn phí (Freeware):** Miễn phí chi phí sử dụng nhưng mã nguồn vẫn thuộc quyền sở hữu của tác giả, không được tự ý dịch ngược sửa đổi bán lại (Zoom bản cơ bản, DaVinci Resolve bản chuẩn).
- **Phần mềm nguồn mở (Open-Source Software – OSS):** Công khai mã nguồn kèm giấy phép mở (như `MIT`, `Apache 2.0`, `GNU GPL`) cho phép cộng đồng kiểm tra độ an toàn, học tập, tùy biến và phân phối theo điều kiện ghi công hoặc giữ nguyên tính mở.

### 2. Giải mã 4 thành tố giấy phép Creative Commons (CC) cho hình ảnh, âm nhạc, học liệu
Thay vì lấy đại bất kỳ tấm ảnh nào trên Google Images ("Cứ tìm thấy trên mạng là dùng miễn phí" là một lầm tưởng sai luật!), các nhà sáng tạo sử dụng hệ thống **Creative Commons (CC)** để nói rõ bạn được phép làm gì với tác phẩm của họ thông qua sự lắp ghép của 4 biểu tượng điều kiện:

| Ký hiệu | Tên tiếng Anh | Ý nghĩa bắt buộc tuân thủ khi sử dụng |
| :---: | :--- | :--- |
| **`BY`** | *Attribution* (Ghi công) | **Bắt buộc ghi rõ tên tác giả**, nguồn gốc và liên kết giấy phép gốc khi trích dẫn/sử dụng. |
| **`NC`** | *Non-Commercial* (Phi thương mại) | Chỉ được dùng cho mục đích học tập, nghiên cứu, phi lợi nhuận; **cấm dùng để kinh doanh thu tiền** (ví dụ in áo bán, chạy quảng cáo thương mại). |
| **`ND`** | *NoDerivatives* (Không phái sinh) | Chỉ được chia sẻ nguyên trạng tác phẩm gốc; **không được cắt ghép, phối lại nhạc hay chỉnh sửa biến tấu** nội dung. |
| **`SA`** | *ShareAlike* (Chia sẻ tương tự) | Nếu bạn chỉnh sửa, phát triển thêm từ tác phẩm gốc thì sản phẩm mới của bạn **cũng phải phát hành dưới đúng giấy phép mở tương đương**. |

*Ví dụ thực tế:* Một bản nhạc nền gắn nhãn **`CC BY-NC 4.0`** cho phép bạn lồng vào video bài tập nhóm môn Tin học đại cương hoàn toàn hợp pháp và miễn phí, miễn là bạn không bật kiếm tiền thương mại (`NC`) và có ghi dòng cảm ơn tên nhạc sĩ kèm nguồn ở cuối video/phần mô tả (`BY`). Ngoài ra, nhãn **`CC0` (Public Domain)** cho phép sử dụng tự do mà không ràng buộc điều kiện nào.

---

## 5.4. Ứng xử văn minh và đạo đức sử dụng AI trong môi trường học thuật

### 1. Văn hóa ứng xử trên không gian mạng (Netiquette)
Không gian mạng không phải là "vùng vô danh vô pháp". Mọi hành vi **bắt nạt trực tuyến (Cyberbullying)**, tung tin giả chưa kiểm chứng hay tự ý công khai thông tin đời tư, địa chỉ nhà, số điện thoại của người khác lên mạng để kích động tấn công tập thể (**Doxxing**) đều để lại hậu quả tâm lý nặng nề và chịu chế tài nghiêm khắc của pháp luật Việt Nam (Luật An ninh mạng, Nghị định bảo vệ dữ liệu cá nhân).

### 2. Ba nguyên tắc vàng khi sử dụng AI tạo sinh (Generative AI) có đạo đức & an toàn
Các mô hình ngôn ngữ lớn (ChatGPT, Gemini, Claude, Copilot) là trợ lý học tập đắc lực, nhưng người dùng thông thái tại Tầng Vực Sâu luôn giữ vững 3 ranh giới:

> [!IMPORTANT]
> **Ba ranh giới an toàn & đạo đức khi làm việc với AI:**
> 1. **Bảo mật dữ liệu đầu vào (Data Privacy):** Tuyệt đối KHÔNG dán dữ liệu mật nội bộ, danh sách số CCCD/điểm số của cả lớp, mật khẩu, khóa API (`API Keys`) hay tài liệu riêng tư chưa công bố lên các khung chat AI công cộng miễn phí (vì dữ liệu có thể được lưu trữ để huấn luyện mô hình tiếp theo).
> 2. **Kiểm chứng chống "Ảo giác AI" (Hallucination):** AI có thể viết ra những đoạn văn trôi chảy nhưng bịa đặt số liệu thống kê, trích dẫn những bài báo khoa học hoặc điều luật hoàn toàn không tồn tại. Bạn là người chịu trách nhiệm cuối cùng về tính chính xác (**Integrity**) của bài nộp!
> 3. **Liêm chính học thuật (Academic Integrity):** Dùng AI để gợi ý dàn ý, giải thích khái niệm khó, rà soát lỗi ngữ pháp hoặc gỡ lỗi code là học tập chủ động; ngược lại, sao chép nguyên văn sản phẩm do AI sinh ra rồi ký tên nộp như công trình tự nghiên cứu mà không khai báo minh bạch (khi môn học yêu cầu) chính là gian lận học thuật.

---

## Tóm tắt nhanh tại trạm lặn

- **Dấu chân số** gồm cả nội dung bạn tự đăng (*chủ động*) và dữ liệu theo dõi ngầm (*thụ động*); chế độ **Ẩn danh (Incognito)** chỉ xóa dấu vết cục bộ trên máy chứ không ẩn IP trước quản trị mạng hay ISP.
- **Quy tắc sao lưu 3-2-1** đòi hỏi: **3 bản dữ liệu** (1 chính + 2 sao), lưu trên **2 loại phương tiện khác nhau**, và có **1 bản Off-site** tách biệt địa lý; nhớ ngắt kết nối ổ cứng rời sau khi sao lưu và tận dụng *Version History* trên đám mây để kháng Ransomware.
- Tôn trọng bản quyền phần mềm và nắm vững 4 thành tố giấy phép **Creative Commons (`BY`, `NC`, `ND`, `SA`)** khi khai thác hình ảnh, âm thanh, tài liệu mở.
- Giữ gìn văn hóa mạng văn minh (nói không với *Cyberbullying* và *Doxxing*), bảo vệ dữ liệu nhạy cảm không đưa lên AI công cộng và tuân thủ liêm chính học thuật.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Kiểm định tính chuẩn xác của Quy tắc sao lưu 3-2-1
Để bảo vệ thư mục Đồ án tốt nghiệp dung lượng 15GB, Hùng tạo thêm 2 thư mục copy nữa đặt ở ổ `D:\Backup1` và `E:\Backup2` ngay trên cùng một chiếc ổ cứng vật lý SSD duy nhất bên trong laptop của mình (tổng cộng có đúng 3 bản). Cách làm của Hùng đã đạt chuẩn **Sao lưu 3-2-1** chưa và vì sao?

- A. Đạt chuẩn hoàn toàn vì Hùng đã có đủ 3 bản dữ liệu ở 3 ổ đĩa ký hiệu chữ cái khác nhau (`C:`, `D:`, `E:`).
- B. Chưa đạt chuẩn — vi phạm cả tiêu chí **2 loại phương tiện** lẫn **1 bản khác vị trí địa lý (Off-site)**: chỉ cần chiếc ổ cứng SSD vật lý đó bị cháy hỏng mạch, laptop bị mất cắp hoặc dính Ransomware là cả 3 bản `C:`, `D:`, `E:` mất trắng cùng một lúc!
- C. Đạt chuẩn chống Ransomware vì mã độc chỉ mã hóa được ổ `C:` chứ không bao giờ đọc được ổ `D:` và `E:`.
- D. Chỉ cần nén tệp `.zip` ngay trong ổ `D:` là thay thế được bản lưu trữ đám mây.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B. Chưa đạt chuẩn — vi phạm cả tiêu chí 2 loại phương tiện lẫn 1 bản khác vị trí địa lý (Off-site): chỉ cần ổ SSD hỏng vật lý, mất laptop hoặc dính Ransomware là cả 3 phân vùng mất trắng cùng lúc!**

**Giải thích:** Các phân vùng `C:`, `D:`, `E:` trên cùng một ổ SSD thực chất vẫn nằm trên **1 thiết bị phần cứng duy nhất** tại **1 địa điểm duy nhất** và đều đang gắn trực tuyến trong hệ điều hành. Đúng chuẩn `3-2-1`, Hùng cần 1 bản gốc trên laptop, 1 bản trên ổ cứng gắn ngoài (rút cáp sau khi chép) và 1 bản trên lưu trữ đám mây có lịch sử phiên bản (OneDrive/Google Drive).
</details>

---

### Câu 2: Áp dụng giấy phép Creative Commons trong bài tập thực tế
Nhóm của Lan đang thiết kế bộ cẩm nang điện tử phát miễn phí cho tân sinh viên trong trường (không thu tiền, không quảng cáo thương mại). Lan tìm được một bộ hình minh họa tuyệt đẹp trên mạng được tác giả gắn giấy phép **`CC BY-NC-ND 4.0`**. Hành động nào dưới đây của nhóm Lan là **VI PHẠM** điều khoản giấy phép này?

- A. Đưa nguyên vẹn bức ảnh minh họa vào cẩm nang phi lợi nhuận và ghi rõ tên tác giả kèm liên kết nguồn đúng chuẩn `BY`.
- B. Chia sẻ tệp PDF cẩm nang miễn phí cho sinh viên trong khoa đọc tham khảo (`NC`).
- C. Dùng phần mềm đồ họa xóa bớt nhân vật, vẽ thêm chi tiết biến đổi bức ảnh gốc thành một bức tranh khác rồi phát hành (vi phạm điều kiện `ND` — *NoDerivatives*).
- D. Dẫn đường link tới trang gốc của tác giả ở phần Tài liệu tham khảo.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C. Dùng phần mềm đồ họa xóa bớt nhân vật, vẽ thêm chi tiết biến đổi bức ảnh gốc thành một bức tranh khác rồi phát hành (vi phạm điều kiện `ND` — NoDerivatives).**

**Giải thích:** Giấy phép **`CC BY-NC-ND`** gồm 3 điều kiện: phải ghi công tác giả (`BY`), chỉ dùng phi thương mại (`NC` — nhóm Lan phát miễn phí nên hợp lệ), và **không được tạo tác phẩm phái sinh sửa đổi biến dạng tác phẩm gốc (`ND` — NoDerivatives)**. Nếu muốn chỉnh sửa cắt ghép ảnh hợp pháp, nhóm Lan nên lọc tìm các tài nguyên gắn nhãn `CC0`, `CC BY` hoặc `CC BY-NC` (không có chữ `ND`).
</details>

---

### Câu 3: Bảo mật dữ liệu & Đạo đức sử dụng AI
Khi được phân công làm thư ký tổng hợp danh sách đăng ký học bổng của 120 sinh viên trong khoa (tệp Excel gồm Họ tên, Ngày sinh, Số CCCD, Số tài khoản ngân hàng, Hoàn cảnh gia đình và Điểm trung bình), cách sử dụng AI nào dưới đây là **ĐÚNG ĐẮN và AN TOÀN** nhất?

- A. Tải thẳng toàn bộ tệp Excel chứa CCCD và số tài khoản của 120 bạn lên một trang web AI miễn phí trôi nổi trên mạng và ra lệnh *"Hãy lọc và viết nhận xét cho từng bạn"*.
- B. Không tải dữ liệu định danh nhạy cảm của 120 cá nhân lên AI công cộng; thay vào đó chỉ hỏi AI *"Hãy hướng dẫn tôi công thức hàm `FILTER` và `COUNTIFS` trong Excel cho bảng có cấu trúc cột A, B, C giả định"*, sau đó tự áp dụng công thức ngay trên máy tính cá nhân của mình.
- C. Nhờ AI tự bịa thêm minh chứng thành tích cho những bạn còn thiếu hồ sơ.
- D. Đăng công khai tệp Excel đó lên nhóm Facebook mở để mọi người cùng dùng AI kiểm tra giúp.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B. Không tải dữ liệu định danh nhạy cảm của 120 cá nhân lên AI công cộng; chỉ hỏi AI công thức xử lý trên cấu trúc cột giả định rồi tự thực thi cục bộ trên máy cá nhân.**

**Giải thích:** Số CCCD, tài khoản ngân hàng và hoàn cảnh gia đình là **dữ liệu cá nhân nhạy cảm** cần được bảo vệ nghiêm ngặt về Tính bí mật (**Confidentiality**) và pháp luật bảo vệ dữ liệu cá nhân. Hỏi AI phương pháp/công thức bằng dữ liệu ẩn danh giả lập vừa tận dụng tối đa sức mạnh hỗ trợ kỹ thuật của AI, vừa giữ an toàn tuyệt đối cho dữ liệu thật của tập thể!
</details>
