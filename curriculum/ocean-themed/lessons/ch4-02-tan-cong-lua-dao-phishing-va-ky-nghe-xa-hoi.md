---
id: ch4-02
chapterId: ch4
order: 2
title: "Tấn công lừa đảo Phishing và kỹ nghệ xã hội"
shortTitle: "Phishing & Kỹ nghệ xã hội"
summary: "Giải mã các đòn thao túng tâm lý Social Engineering, nhận diện Email Phishing, Smishing, Vishing/Deepfake, Quishing, bóc tách Typosquatting/Subdomain Spoofing và thực thi quy trình 5 điểm kiểm tra an toàn."
status: published
badge: Bài học
badgeVariant: info
tags: [Phishing, Social Engineering, Smishing, Quishing, Typosquatting]
videoUrl: ""
videoCaption: "Video • Tấn công lừa đảo Phishing và kỹ nghệ xã hội"
videoDuration: "12:00"
practiceId: TH-SEC02
rememberTitle: Ghi nhớ
rememberText: "Luôn đọc ngược tên miền gốc ngay trước dấu '/' đơn đầu tiên để phát hiện Subdomain Spoofing và Typosquatting; biểu tượng ổ khóa HTTPS không chứng minh trang web là chính chủ."
readingTime: "12 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 4 • VỰC SÂU"
depth: "4.800m"
---

# Bài 02: Tấn công lừa đảo Phishing và kỹ nghệ xã hội

🛡️ **TẦNG 4 • VỰC SÂU (4.000–6.000m) • 🐙 Bạch Tuộc Dumbo** | Chương 4 • An toàn & Bảo mật  
⏱️ **Thời gian đọc:** 12 phút | 🤿 **Độ sâu trạm học:** 4.800m | 🔐 **Chủ đề:** An toàn & Bảo mật | ✅ **Điều kiện hoàn thành:** Đọc tối thiểu 12 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

Tại trạm lặn độ sâu `4.800m`, bạn sẽ học cách nhận diện thứ vũ khí nguy hiểm nhất của tội phạm mạng hiện đại — những cái bẫy thao túng tâm lý con người:
- Đọc trọn vẹn bài học trong tối thiểu **12 phút**, đạt mốc cuộn trang **90%** và thực hành quan sát kỹ cấu trúc giải phẫu của một URL giả mạo.
- Ghi nhớ quy trình **5 điểm kiểm tra an toàn** trước khi nhấp liên kết, quét mã QR hoặc tải tệp đính kèm (kiến thức nền tảng trực tiếp cho bài thực hành **TH-SEC02**).
- Hoàn thành **3 câu hỏi trắc nghiệm tình huống** ở cuối bài để xác nhận minh chứng qua trạm.

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:
1. Giải thích bản chất của **Kỹ nghệ xã hội (Social Engineering)** và chỉ ra các đòn bẩy tâm lý cốt lõi (sợ hãi, khẩn cấp, lòng tham, sự tò mò, uy quyền) mà kẻ lừa đảo khai thác để làm tê liệt tư duy phản biện của nạn nhân.
2. Nhận diện và phân biệt các hình thức tấn công lừa đảo đa kênh phổ biến: **Email Phishing, Spear Phishing, Smishing (SMS/OTT), Vishing (Giọng nói/Deepfake)** và **Quishing (Mã QR giả mạo)**.
3. Bóc tách chính xác các thủ thuật giả mạo tên miền (**Typosquatting** và **Subdomain Spoofing**) bằng quy tắc đọc tên miền gốc từ phải sang trái.
4. Áp dụng thành thạo **Quy trình 5 điểm kiểm tra an toàn** trước mọi email, tin nhắn, liên kết hoặc tệp đính kèm đáng ngờ trong học tập và giao dịch tài chính.

---

## Liên tưởng đại dương

Giữa bóng tối đặc quánh ở độ sâu **4.800m** của **Tầng Vực Sâu** — vùng lãnh địa của **Bạch Tuộc Dumbo 🐙**, tầm nhìn của tàu lặn gần như bằng không và mọi quyết định đều phải dựa vào tín hiệu cảm biến. Nhiều sinh vật săn mồi biển sâu lợi dụng màn đêm này bằng cách phát ra những xung ánh sáng sinh học dịu nhẹ giả dạng tín hiệu đèn dẫn đường hoặc mồi thức ăn. Nếu hoa tiêu tàu lặn chỉ tin vào mắt thường mà không đối chiếu tọa độ trên radar chuẩn, con tàu rất dễ bị dẫn dụ lạc hướng vào vùng nguy hiểm.

Trên không gian mạng, ngay cả khi máy tính của bạn được cập nhật bản vá mới nhất và bật tường lửa kiên cố nhất, tin tặc vẫn có thể chiếm đoạt tài khoản mà không cần viết một dòng mã khai thác lỗ hổng phần cứng nào. Chúng chỉ cần tung ra một "tín hiệu phát quang giả mạo" — một email báo *"Cảnh báo đình chỉ học vụ khẩn cấp"* hay tin nhắn *"Tài khoản ngân hàng của bạn bị trừ 8.500.000đ"* — để chính bạn tự tay gõ mật khẩu và mã OTP dâng cho chúng. Đó chính là **Phishing** (Tấn công lừa đảo) và **Social Engineering** (Kỹ nghệ xã hội).

---

## 2.1. Kỹ nghệ xã hội (Social Engineering) — Khi tin tặc "hack" con người thay vì máy móc

Trong giới bảo mật có một câu châm ngôn nổi tiếng: *"Người mới vào nghề tấn công máy móc; kẻ lão luyện tấn công con người"*. **Kỹ nghệ xã hội (Social Engineering)** là nghệ thuật thao túng tâm lý con người nhằm dụ dỗ, gây áp lực hoặc đánh lừa nạn nhân tự tiết lộ thông tin mật, chuyển tiền hoặc thực hiện hành vi mở cửa hệ thống bảo mật.

```mermaid
flowchart LR
    Bait["Mồi nhử ngụy trang (Email trường, SMS Ngân hàng, Công an, Tuyển dụng)"] --> Trigger["Kích hoạt cảm xúc mạnh (Hoảng sợ, Gấp gáp, Tham thưởng, Tò mò)"]
    Trigger --> Bypass["Làm tê liệt tư duy kiểm chứng logic"]
    Bypass --> Action["Hành động vội vã: Nhấp link giả, Nhập mật khẩu/OTP, Cài app lạ (.apk)"]
    Action --> Loss["Mất quyền kiểm soát tài khoản & thiệt hại tài chính"]
```

Mọi kịch bản Social Engineering thành công đều đánh trúng ít nhất một trong **5 tử huyệt tâm lý tự nhiên** sau đây:

1. **Sự khẩn cấp và giới hạn thời gian (Urgency & Scarcity):** *"Tài khoản email sinh viên `.edu.vn` của bạn sẽ bị xóa vĩnh viễn sau 2 giờ nữa nếu không xác nhận tại đây!"* — Khi đồng hồ đếm ngược thúc ép, não bộ chuyển sang phản xạ hoảng loạn thay vì dừng lại suy xét.
2. **Nỗi sợ hãi và uy quyền (Fear & Authority):** Mạo danh Phòng Đào tạo, Phòng Công tác sinh viên, cơ quan Thuế, Công an hoặc Bộ phận An ninh Ngân hàng để ra lệnh và đe dọa chế tài nặng.
3. **Lòng tham hoặc phần thưởng bất ngờ (Greed / Reward):** *"Chúc mừng bạn nhận được suất học bổng trao đổi quốc tế trị giá `1.000 USD` / phiếu quà tặng 500.000đ, chỉ cần đóng phí hồ sơ 50.000đ hoặc đăng nhập để nhận"*.
4. **Sự tò mò (Curiosity):** Tin nhắn từ tài khoản bạn bè vừa bị chiếm quyền: *"Ê coi hình ai chụp lén cậu trên confession trường mình nè [link]"*.
5. **Thiện chí giúp đỡ hoặc sự quen thuộc (Helpfulness & Trust):** Giả danh giảng viên hướng dẫn hoặc trưởng nhóm đồ án nhờ mua hộ thẻ cào, chuyển khoản gấp hoặc mở tệp báo cáo đính kèm.

---

## 2.2. Các biến thể tấn công lừa đảo đa kênh phổ biến hiện nay

Phishing ngày nay không còn gói gọn trong những bức thư điện tử sai chính tả ngô nghê như thập niên trước, mà đã tiến hóa thành nhiều kênh tinh vi nhắm thẳng vào điện thoại thông minh của sinh viên:

| Hình thức | Kênh phát tán | Thủ đoạn thực tế thường gặp với sinh viên |
| :--- | :--- | :--- |
| **Email Phishing (Lừa đảo diện rộng)** | Thư điện tử hàng loạt | Gửi thông báo giả mạo Microsoft 365, Google Workspace, Netflix hoặc ngân hàng yêu cầu "cập nhật thông tin bảo mật" qua biểu mẫu web giả. |
| **Spear Phishing (Lừa đảo nhắm mục tiêu)** | Email / Tin nhắn cá nhân hóa | Kẻ tấn công thu thập trước họ tên, mã số sinh viên, tên lớp và tên giảng viên của bạn để soạn email cực kỳ thuyết phục (ví dụ: mời phỏng vấn thực tập đúng ngành bạn đang học). |
| **Smishing (SMS + Phishing)** | Tin nhắn SMS (kể cả chèn vào luồng Brandname giả trạm BTS) | Tin nhắn báo *"Điểm tín dụng/VNeID/Tài khoản ngân hàng cần định danh lại"* hoặc *"Đơn hàng giao thất bại, bấm link hoàn phí"*. |
| **Vishing & Deepfake** | Cuộc gọi thoại / Video call qua Zalo, Messenger, Điện thoại | Giả danh nhân viên giao hàng, cơ quan chức năng yêu cầu cài ứng dụng đuôi `.apk` ngoài kho ứng dụng, hoặc dùng AI **Deepfake** ghép mặt và giọng bạn thân gọi video chập chờn vài giây để vay tiền gấp. |
| **Quishing (QR Code Phishing)** | Mã QR dán trên bảng tin, tờ rơi, bàn quán nước, biên lai gửi xe hoặc trong tệp PDF | Dán đè mã QR lừa đảo lên mã QR khảo sát điểm rèn luyện, mã đăng ký CLB hoặc mã thanh toán tại quán ăn để dẫn người quét thẳng vào trang web đánh cắp đăng nhập (vì mắt thường không đọc được URL ẩn trong mã QR!). |

> [!CAUTION]
> **Tuyệt đối cảnh giác với yêu cầu cài ứng dụng ngoài chợ chính thống (`.apk` trên Android hoặc cấu hình quản lý thiết bị MDM)!** Không một cơ quan nhà nước, ngân hàng hay trường đại học hợp pháp nào gửi tệp cài đặt qua Zalo/Telegram hoặc bắt bạn cấp quyền *Trợ năng (Accessibility Service)* để "hỗ trợ cập nhật sinh trắc học". Quyền này cho phép kẻ gian đọc màn hình mã OTP và tự động bấm nút chuyển sạch tiền trên điện thoại của bạn từ xa.

---

## 2.3. Nghệ thuật bóc tách tên miền giả mạo (Typosquatting & Subdomain Spoofing)

Để không bao giờ sập bẫy trang đăng nhập giả mạo (dù giao diện logo và màu sắc giống trang thật tới 99,9%), kỹ năng quan trọng nhất bạn cần nắm vững là **đọc đúng tên miền gốc (Root Domain / Registrable Domain)** của một đường dẫn URL.

### Quy tắc vàng: Đọc ngược từ dấu gạch chéo đơn `/` đầu tiên sang bên trái!

Cấu trúc chuẩn của một địa chỉ web có dạng:
`https://` + `[Các tên miền phụ (Subdomains)].` + **`[TÊN MIỀN GỐC THỰC SỰ]`** + `/đường-dẫn-trang-con`

Hãy đối chiếu hai đường dẫn dưới đây:

1. **Đường dẫn HỢP LỆ của Microsoft:**
   `https://login.microsoftonline.com/common/oauth2/authorize`
   - Tìm dấu `/` đơn đầu tiên sau `https://` -> Cụm máy chủ đứng trước nó là `login.microsoftonline.com`.
   - Đọc từ phải sang trái cụm máy chủ này: tên miền gốc là **`microsoftonline.com`** (thuộc sở hữu chính thức của Microsoft), còn `login` là tên miền phụ hợp lệ.

2. **Đường dẫn LỪA ĐẢO dùng Subdomain Spoofing (Giả mạo tên miền phụ):**
   `https://login.microsoftonline.com.xac-thuc-sv.top/auth/portal`
   - Tìm dấu `/` đơn đầu tiên sau `https://` -> Cụm máy chủ là `login.microsoftonline.com.xac-thuc-sv.top`.
   - Đọc từ phải sang trái hai cấp cuối cùng: tên miền gốc thực sự lại là **`xac-thuc-sv.top`**! Toàn bộ cụm `login.microsoftonline.com` phía trước chỉ là tên miền phụ do tin tặc tự đặt miễn phí để đánh lừa những ai chỉ liếc mắt đọc từ trái sang phải (đặc biệt trên màn hình điện thoại hẹp bị che khuất phần đuôi!).

Ngoài ra, tin tặc còn sử dụng kỹ thuật **Typosquatting (Giả mạo lỗi gõ phím / ký tự tương đồng thị giác)**:
- Thay chữ `m` bằng hai chữ `r` + `n` viết sát nhau: `rnicrosoft.com` thay vì `microsoft.com`.
- Thay chữ `o` bằng số `0`, chữ `l` (L thường) bằng chữ `I` (i hoa): `g00gle.com`, `paypaI.com`.
- Thêm từ nối đánh lừa cảm giác chính thống: `vietcombank-ibanking.vn`, `pdt-truongdaihoc-support.com`.

> [!WARNING]
> **Biểu tượng ổ khóa `https://` KHÔNG có nghĩa là trang web uy tín hay không lừa đảo!** `HTTPS` chỉ chứng nhận đường truyền giữa trình duyệt của bạn và máy chủ đó được mã hóa (sẽ học ở Bài 04). Ngày nay, tội phạm mạng có thể đăng ký chứng chỉ HTTPS miễn phí trong 30 giây cho trang web lừa đảo của chúng — tức là dữ liệu mật khẩu của bạn được truyền đi một cách "an toàn và bảo mật" thẳng tới tay... kẻ lừa đảo!

---

## 2.4. Quy trình 5 điểm kiểm tra an toàn trước khi nhấp chuột hoặc tải tệp

Mỗi khi nhận được một thông báo yêu cầu đăng nhập, thanh toán, quét mã QR hoặc mở tệp đính kèm bất ngờ, hãy rèn phản xạ dừng lại **10 giây** và thực hiện **5 điểm kiểm tra an toàn** sau:

```mermaid
flowchart TD
    Msg["Nhận Email / Tin nhắn / Mã QR đáng chú ý"] --> P1["1. Kiểm tra Người gửi thực sự (Địa chỉ sau ký tự @, không chỉ nhìn Tên hiển thị)"]
    P1 --> P2["2. Soi Liên kết đích (Rê chuột Hover hoặc nhấn giữ xem trước Tên miền gốc)"]
    P2 --> P3["3. Đánh giá Tâm lý & Ngôn từ (Có thúc ép khẩn cấp, dọa khóa tài khoản, đòi OTP?)"]
    P3 --> P4["4. Kiểm tra Tệp đính kèm (Cảnh giác đuôi .exe, .zip có mật khẩu, .iso, Word đòi bật Macro)"]
    P4 --> P5["5. Xác minh độc lập qua Kênh thứ hai (Tự gõ web chính thức hoặc gọi số hotline chuẩn)"]
    P5 --> Safe["Chỉ tương tác khi vượt qua cả 5 bước kiểm định"]
```

1. **Điểm 1 — Soi địa chỉ người gửi thực (Sender Address), đừng tin Tên hiển thị (Display Name):** Kẻ gian dễ dàng đặt tên hiển thị là `"Phòng Đào Tạo Đại Học"` nhưng khi bấm mở chi tiết người gửi, địa chỉ thật lại là `phongdaotao.thongbao99@gmail.com` hoặc `@hotro-sinhvien.xyz` thay vì tên miền `.edu.vn` chính thức của trường.
2. **Điểm 2 — Rê chuột xem trước đường dẫn thật (Hover before Click):** Trên máy tính, hãy đưa con trỏ chuột lên nút bấm hoặc dòng chữ liên kết (không nhấp!) rồi nhìn góc dưới bên trái trình duyệt để kiểm tra tên miền gốc. Với mã QR ngoài đời thực, hãy dùng trình quét có chế độ **hiển thị xem trước URL** thay vì tự động mở ngay trang web, và cảnh giác cao độ với các link rút gọn (`bit.ly`, `tinyurl.com`) che giấu đích đến trong các tin nhắn tài chính.
3. **Điểm 3 — Nhận diện cờ đỏ tâm lý (Psychological Red Flags):** Bất kỳ thông điệp nào hối thúc hành động ngay trong vài chục phút, chào mời việc nhẹ lương cao (cộng tác viên chốt đơn, hoàn tiền nhiệm vụ), hoặc hỏi mật khẩu / mã OTP 6 số đều là lừa đảo 100%.
4. **Điểm 4 — Cẩn trọng tối đa với tệp đính kèm lạ:** Đừng mở các tệp nén `.zip`/`.rar` đặt sẵn mật khẩu trong email lạ (thủ thuật tin tặc dùng để vượt qua bộ quét virus của máy chủ mail!) hoặc tệp Office hiển thị thanh màu vàng yêu cầu bấm **"Enable Content / Enable Macros"**.
5. **Điểm 5 — Xác minh ngoài luồng (Out-of-Band Verification):** Nếu email báo tài khoản ngân hàng hoặc cổng sinh viên gặp sự cố, **tuyệt đối không bấm vào liên kết trong email đó**. Hãy đóng email lại, tự mở ứng dụng chính thức trên điện thoại hoặc tự gõ địa chỉ quen thuộc đã lưu sẵn trên trình duyệt để kiểm tra! Nếu bạn bè nhắn tin mượn tiền, hãy gọi điện thoại di động thông thường và hỏi một chi tiết kỷ niệm chỉ hai người biết.

---

## Tóm tắt nhanh tại trạm lặn

- **Social Engineering (Kỹ nghệ xã hội)** tấn công vào tâm lý con người (khẩn cấp, sợ hãi, uy quyền, tò mò, lòng tham) để khiến nạn nhân tự vô hiệu hóa lớp bảo vệ kỹ thuật.
- Lừa đảo trực tuyến xuất hiện trên mọi kênh: **Email Phishing**, **Spear Phishing** (nhắm đích danh cá nhân), **Smishing** (SMS), **Vishing/Deepfake** (gọi thoại/video giả) và **Quishing** (mã QR giả mạo).
- Luôn xác định **Tên miền gốc** bằng cách đọc cụm máy chủ ngay trước dấu `/` đơn đầu tiên theo chiều từ phải sang trái để phát hiện **Subdomain Spoofing** và **Typosquatting**.
- Biểu tượng ổ khóa **`HTTPS`** không chứng minh trang web chính chủ; nó chỉ mã hóa đường truyền.
- Giữ vững **Quy trình 5 điểm kiểm tra** và nguyên tắc vàng: *Khi nghi ngờ, đừng bấm link trong tin nhắn — hãy tự truy cập ứng dụng/trang web chính thức qua kênh độc lập*.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Giải phẫu URL tìm bẫy Subdomain Spoofing
Bạn nhận được email thông báo xác nhận lịch thi học kỳ kèm đường dẫn đăng nhập cổng tài khoản Microsoft của trường. Trong 4 đường dẫn dưới đây, đường dẫn nào thuộc tên miền chính thức của Microsoft (không phải tên miền giả mạo)?

- A. `https://login.microsoftonline.com.edu-verify.net/signin`
- B. `https://rnicrosoftonline.com/common/oauth2`
- C. `https://login.microsoftonline.com/organizations/oauth2/v2.0/authorize`
- D. `https://microsoft-student-portal.com/login.microsoftonline.com`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C. `https://login.microsoftonline.com/organizations/oauth2/v2.0/authorize`**

**Giải thích:** Áp dụng quy tắc tìm dấu `/` đơn đầu tiên sau `https://`:
- Ở đáp án **C**, cụm máy chủ đứng trước dấu `/` đầu tiên là `login.microsoftonline.com`, có tên miền gốc chính xác là **`microsoftonline.com`**.
- Đáp án **A** có tên miền gốc là `edu-verify.net` (Subdomain Spoofing).
- Đáp án **B** dùng thủ thuật Typosquatting ghép chữ `r` + `n` thành `rnicrosoftonline.com`.
- Đáp án **D** có tên miền gốc là `microsoft-student-portal.com`, còn cụm `login.microsoftonline.com` phía sau dấu `/` chỉ là tên thư mục con vô nghĩa!
</details>

---

### Câu 2: Xử lý tình huống mượn tiền khẩn cấp thời đại Deepfake
Linh nhận được tin nhắn Messenger từ tài khoản chính chủ của cô bạn cùng phòng ký túc xá kèm một cuộc gọi video kéo dài 5 giây (hình hơi mờ và giật rồi tắt máy với lý do sóng yếu) nhờ chuyển gấp 3.000.000đ vào một số tài khoản tên người lạ để đóng viện phí cho người nhà đang cấp cứu. Theo quy tắc phòng chống Social Engineering, Linh nên xử lý thế nào?

- A. Chuyển ngay vì đã nhìn thấy mặt bạn qua cuộc gọi video 5 giây và đúng tài khoản Messenger quen thuộc.
- B. Nhắn tin hỏi lại trên chính khung chat Messenger đó: *"Cậu có phải người thật không?"*.
- C. Dừng lại chưa chuyển tiền; chủ động gọi trực tiếp vào số điện thoại di động cá nhân của bạn (hoặc liên hệ bạn cùng phòng khác/gia đình bạn) và kiểm chứng bằng câu hỏi riêng tư ngoài luồng.
- D. Bấm vào đường link hóa đơn bệnh viện mà tài khoản Messenger đó gửi để đăng nhập xem chi tiết.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C. Dừng lại chưa chuyển tiền; chủ động gọi trực tiếp vào số điện thoại di động cá nhân của bạn và kiểm chứng bằng câu hỏi riêng tư ngoài luồng.**

**Giải thích:** Tội phạm mạng hiện nay thường chiếm tài khoản mạng xã hội, đọc lịch sử tin nhắn để bắt chước văn phong của nạn nhân và dùng công nghệ **AI Deepfake** tạo đoạn video ngắn vài giây kèm cớ "mạng yếu" để lấy lòng tin, đồng thời dùng yếu tố "cấp cứu khẩn cấp" cộng với số tài khoản người lạ ("nhờ tài khoản y tá/bạn bè"). Chỉ có **xác minh ngoài luồng (Out-of-Band)** qua cuộc gọi di động trực tiếp mới bóc trần được kịch bản này.
</details>

---

### Câu 3: Cảnh giác với Quishing (Lừa đảo qua mã QR)
Tại bảng tin khu tự học, có một tờ giấy dán mới in dòng chữ *"Quét mã QR để đăng nhập email sinh viên nhận ngay 50GB dung lượng lưu trữ học tập miễn phí trong hôm nay!"*. Khi quét thử bằng camera, điện thoại báo đường dẫn rút gọn `https://bit.ly/3xYz99` chuyển hướng tới trang `http://sv-cloud-storage.click` yêu cầu nhập email và mật khẩu trường. Đâu là nhận định chính xác nhất?

- A. Hoàn toàn an toàn vì mã QR được in và dán ngay trong khuôn viên trường học.
- B. Đây là dấu hiệu điển hình của tấn công **Quishing** kết hợp mồi nhử lợi ích khẩn cấp; tuyệt đối không nhập mật khẩu trường vào tên miền lạ `.click` và cần báo cho bộ phận quản lý/CNTT nhà trường gỡ bỏ tờ rơi giả.
- C. Cứ nhập thử mật khẩu cũ xem có được tặng dung lượng không rồi đổi mật khẩu sau.
- D. Mã QR là hình ảnh ma trận toán học nên không bao giờ chứa được liên kết độc hại.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B. Đây là dấu hiệu điển hình của tấn công Quishing kết hợp mồi nhử lợi ích khẩn cấp; tuyệt đối không nhập mật khẩu trường vào tên miền lạ `.click` và cần báo cho bộ phận quản lý/CNTT nhà trường gỡ bỏ tờ rơi giả.**

**Giải thích:** Mã QR thực chất chỉ là cách mã hóa văn bản/URL dưới dạng ô vuông đen trắng — bất kỳ ai cũng có thể in mã QR dẫn tới trang thu thập mật khẩu (Credential Harvesting) rồi dán đè ở nơi công cộng. Tên miền lạ không thuộc `.edu.vn`, giao thức `http://` không bảo mật và mồi nhử giới hạn thời gian ("trong hôm nay") là bộ ba dấu hiệu khẳng định bẫy **Quishing**.
</details>
