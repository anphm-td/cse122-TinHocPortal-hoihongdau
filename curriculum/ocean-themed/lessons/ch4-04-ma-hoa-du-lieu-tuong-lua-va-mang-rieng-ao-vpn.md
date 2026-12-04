---
id: ch4-04
chapterId: ch4
order: 4
title: "Mã hóa dữ liệu, Tường lửa và Mạng riêng ảo (VPN)"
shortTitle: "Mã hóa, Tường lửa & VPN"
summary: "Phân biệt Mã hóa đối xứng, Bất đối xứng và Hàm băm SHA-256; hiểu Chứng chỉ SSL/TLS, E2EE, BitLocker/FileVault, rủi ro MitM/Evil Twin Wi-Fi công cộng, Firewall và VPN."
status: published
badge: Bài học
badgeVariant: info
tags: [Mã hóa, SHA-256, SSL/TLS, E2EE, Firewall, VPN, MitM]
videoUrl: ""
videoCaption: "Video • Mã hóa dữ liệu, Tường lửa và Mạng riêng ảo (VPN)"
videoDuration: "12:00"
practiceId: TH-SEC01
rememberTitle: Ghi nhớ
rememberText: "Mã hóa bảo vệ Tính bí mật (có thể giải mã bằng khóa), Hàm băm SHA-256 một chiều bảo vệ Tính toàn vẹn; Firewall lọc kết nối ra/vào còn VPN mã hóa đường truyền qua Wi-Fi công cộng nhưng không thay thế cảnh giác chống Phishing."
readingTime: "12 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 4 • VỰC SÂU"
depth: "5.600m"
---

# Bài 04: Mã hóa dữ liệu, Tường lửa và Mạng riêng ảo (VPN)

🛡️ **TẦNG 4 • VỰC SÂU (4.000–6.000m) • 🐙 Bạch Tuộc Dumbo** | Chương 4 • An toàn & Bảo mật  
⏱️ **Thời gian đọc:** 12 phút | 🤿 **Độ sâu trạm học:** 5.600m | 🔐 **Chủ đề:** An toàn & Bảo mật | ✅ **Điều kiện hoàn thành:** Đọc tối thiểu 12 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

Chào mừng bạn hạ độ sâu xuống mốc `5.600m` — trạm kỹ thuật mật mã và hạ tầng truyền tin an toàn của Tầng Vực Sâu:
- Dành tối thiểu **12 phút** đọc kỹ bài học và đạt mốc cuộn trang **90%**, đặc biệt chú ý bảng phân biệt 3 khái niệm **Mã hóa đối xứng, Mã hóa bất đối xứng và Hàm băm (Hashing)** cùng lệnh kiểm tra `SHA-256` trên PowerShell.
- Quan sát sơ đồ đường hầm **VPN** trên mạng Wi-Fi công cộng để hiểu đúng những gì VPN bảo vệ được và những gì VPN **không thể** bảo vệ.
- Trả lời đầy đủ **3 câu hỏi trắc nghiệm tình huống** ở cuối bài trước khi đối chiếu đáp án.

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:
1. Giải thích quá trình biến đổi từ **Bản rõ (Plaintext)** sang **Bản mã (Ciphertext)** và phân biệt chính xác mục đích, cơ chế khóa của **Mã hóa đối xứng**, **Mã hóa bất đối xứng** và **Hàm băm (Hashing / SHA-256)**.
2. Hiểu rõ hai trạng thái bảo vệ dữ liệu thiết yếu: dữ liệu trên đường truyền (**HTTPS/TLS & Chứng chỉ số CA**, **Mã hóa đầu cuối E2EE**) và dữ liệu nằm yên trên thiết bị (**BitLocker / FileVault**).
3. Phân tích kịch bản tấn công nghe lén xen giữa (**Man-in-the-Middle – MitM**) và điểm phát sóng giả mạo (**Evil Twin Wi-Fi**) tại các địa điểm công cộng.
4. Trình bày chính xác cơ chế lọc lưu lượng của **Tường lửa (Firewall)** và đường hầm mã hóa của **Mạng riêng ảo (VPN)**, tránh những ngộ nhận phổ biến do quảng cáo thổi phồng.

---

## Liên tưởng đại dương

Ở độ sâu **5.600m** dưới đáy Vực Sâu — vùng lãnh địa sâu thẳm của **Bạch Tuộc Dumbo 🐙**, sóng âm thanh sonar truyền qua làn nước biển có thể bị mọi thiết bị thu âm ngầm xung quanh bắt sóng được. Để bảo vệ tọa độ mỏ khoáng sản quý hiếm mới phát hiện, tàu lặn thám hiểm không bao giờ phát đi thông điệp thô bằng tiếng nói thông thường. Mọi tín hiệu liên lạc lên tàu mẹ trên mặt biển đều được biến đổi bằng thuật toán mật mã thành chuỗi nhiễu âm vô nghĩa đối với kẻ nghe lén, đồng thời bản thân thân tàu có van một chiều (**Tường lửa**) ngăn dòng nước độc bên ngoài tràn vào khoang máy, và một ống dẫn cáp quang bọc thép riêng biệt (**VPN**) nối thẳng về trung tâm chỉ huy.

Khi bạn ngồi làm bài tập ở quán cà phê và kết nối Wi-Fi miễn phí, hàng tỷ gói tin bay trong không khí quanh bạn cũng giống hệt sóng âm giữa đại dương mở — nếu thiếu lớp áo giáp **Mã hóa**, mọi bí mật đều phơi bày.

---

## 4.1. Ba trụ cột mật mã học: Mã hóa đối xứng, Bất đối xứng và Hàm băm

**Mã hóa (Encryption)** là quá trình sử dụng thuật toán toán học kết hợp với một **Khóa (Key)** để chuyển đổi dữ liệu đọc hiểu được (**Plaintext – Bản rõ**) thành chuỗi ký tự xáo trộn không thể hiểu nổi (**Ciphertext – Bản mã**). Chỉ người nắm giữ khóa giải mã hợp lệ mới khôi phục lại được Bản rõ ban đầu.

Trong khoa học máy tính thực hành, có **3 kỹ thuật mật mã nền tảng** phục vụ ba bài toán hoàn toàn khác nhau mà bạn cần phân biệt rạch ròi:

```mermaid
flowchart TD
    Crypto["3 Kỹ thuật Mật mã Cốt lõi"]
    Crypto --> Sym["Mã hóa Đối xứng (AES): Dùng CHUNG 1 khóa bí mật để khóa & mở -> Tốc độ cực nhanh"]
    Crypto --> Asym["Mã hóa Bất đối xứng (RSA/ECC): Cặp Khóa Công khai (khóa) & Khóa Riêng tư (mở) -> Trao đổi an toàn qua mạng mở"]
    Crypto --> Hash["Hàm băm (SHA-256 / Argon2): Biến đổi 1 CHIỀU thành dấu vân tay cố định -> Không thể dịch ngược!"]
```

| Tiêu chí đối chiếu | Mã hóa đối xứng (*Symmetric*) | Mã hóa bất đối xứng (*Asymmetric*) | Hàm băm (*Cryptographic Hashing*) |
| :--- | :--- | :--- | :--- |
| **Số lượng khóa** | **1 khóa bí mật duy nhất** dùng cho cả mã hóa và giải mã. | **1 cặp 2 khóa gắn liền toán học:** Khóa công khai (*Public Key*) phát cho mọi người và Khóa riêng tư (*Private Key*) giữ tuyệt mật. | **Không dùng khóa giải mã** (hàm toán học một chiều). |
| **Khả năng dịch ngược** | Có (dùng lại chính khóa bí mật đó). | Có (dữ liệu khóa bằng *Public Key* chỉ mở được bằng *Private Key* tương ứng). | **KHÔNG THỂ dịch ngược** từ mã băm về dữ liệu gốc! |
| **Tốc độ xử lý** | Rất nhanh, tối ưu cho tệp dung lượng lớn (hàng chục GB). | Chậm hơn nhiều do phép tính toán học phức tạp. | Rất nhanh (với SHA-256) hoặc cố tình làm chậm có kiểm soát để bảo vệ mật khẩu (với Argon2/bcrypt). |
| **Thuật toán tiêu biểu** | `AES-128`, `AES-256`, `ChaCha20`. | `RSA`, `Elliptic Curve (ECC / Ed25519)`. | `SHA-256`, `SHA-3`, `bcrypt`, `Argon2id`. *(MD5, SHA-1 đã lỗi thời.)* |
| **Ứng dụng thực tế sát sườn** | Mã hóa ổ cứng laptop, khóa két Password Manager, truyền dữ liệu sau khi đã bắt tay kết nối. | Thiết lập kết nối `HTTPS`, chữ ký số điện tử (*Digital Signature*), xác thực `Passkeys`, `SSH`. | Kiểm tra tệp tải về có bị sửa đổi không (*Checksum* — Tính toàn vẹn **I**); lưu trữ mật khẩu kèm muối (*salt*) trên máy chủ web. |

### Kiểm chứng tính toàn vẹn tệp bằng `SHA-256` & Hiệu ứng tuyết lở
Hàm băm mật mã sở hữu **Hiệu ứng tuyết lở (Avalanche Effect)**: chỉ cần thay đổi 1 bit hoặc 1 dấu chấm trong tệp 1 GB, chuỗi băm `SHA-256` (64 ký tự hệ thập lục phân — 256 bit) sẽ biến đổi hoàn toàn khác biệt. Trên Windows PowerShell, bạn có thể đối chiếu mã băm bộ cài tải về với mã công bố trên trang chủ nhà phát hành chỉ bằng một lệnh:

```powershell
Get-FileHash .\installer.exe -Algorithm SHA256
```

Nếu chuỗi `Hash` khác dù chỉ một ký tự so với mã gốc, tuyệt đối không cài đặt tệp đó vì tệp đã bị hỏng khi tải hoặc bị chèn mã độc!

> [!TIP]
> **Tại sao các trang web uy tín luôn nói "Ngay cả nhân viên chúng tôi cũng không biết mật khẩu của bạn"?** Vì máy chủ chuẩn bảo mật không bao giờ lưu mật khẩu dạng Bản rõ (`Plaintext`), mà chỉ lưu **giá trị Băm (Hash)** kèm chuỗi ngẫu nhiên (*salt*) của mật khẩu đó! Khi bạn đăng nhập, hệ thống băm chuỗi bạn vừa gõ rồi so sánh hai mã băm với nhau. Nếu bạn quên mật khẩu, hệ thống chỉ có thể cho bạn *"Đặt lại mật khẩu mới"* chứ không thể gửi lại mật khẩu cũ — nếu trang web nào gửi email nhắc lại nguyên văn mật khẩu cũ của bạn, hãy hiểu rằng hệ thống đó đang lưu mật khẩu không an toàn!

---

## 4.2. Bảo vệ dữ liệu toàn diện: Trên đường truyền (In Transit) và Trên thiết bị (At Rest)

Dữ liệu của bạn cần được mã hóa ở cả hai trạng thái sống:

### 1. Khi dữ liệu đang di chuyển trên mạng (Data in Transit)
- **Giao thức HTTPS (HTTP over TLS) & Chứng chỉ số (SSL/TLS Certificate):** Khi trình duyệt truy cập website `https://`, máy chủ gửi **Chứng chỉ số** chứa tên miền, Khóa công khai (*Public Key*) và chữ ký xác thực từ **Tổ chức cấp chứng chỉ tin cậy (CA — Certificate Authority)** như Let's Encrypt hay DigiCert. Trong quá trình **TLS Handshake**, hai bên dùng *Mã hóa bất đối xứng* để xác thực chứng chỉ và thỏa thuận an toàn khóa phiên (*Session Key*), sau đó chuyển sang *Mã hóa đối xứng (`AES` / `ChaCha20`)* để truyền nội dung web tốc độ cao. Tuyệt đối không nhập mật khẩu vào trang web chỉ chạy `http://` hoặc bỏ qua cảnh báo chứng chỉ lỗi (`NET::ERR_CERT_AUTHORITY_INVALID`).
- **Mã hóa đầu cuối (End-to-End Encryption – E2EE):** Trong thông tin liên lạc thông thường (như email tiêu chuẩn), nhà cung cấp dịch vụ giữ khóa trên máy chủ nên về mặt kỹ thuật có thể đọc nội dung thư để lọc rác. Ngược lại, với **E2EE** (như trên Signal, iMessage, WhatsApp hoặc tính năng trò chuyện bí mật mã hóa đầu cuối), khóa giải mã **chỉ nằm trên thiết bị của người gửi và người nhận** — ngay cả máy chủ trung gian của nhà phát triển ứng dụng hay tin tặc tấn công máy chủ cũng không thể đọc được nội dung tin nhắn!

### 2. Khi dữ liệu nằm yên trong ổ cứng (Data at Rest)
Nhiều sinh viên đặt mật khẩu đăng nhập Windows rất dài, nhưng lại **chưa bật mã hóa ổ cứng**. Điều gì xảy ra nếu bạn để quên chiếc laptop ở thư viện hoặc bị kẻ gian lấy mất balo?
- Nếu ổ cứng **chưa mã hóa**, kẻ gian chẳng cần biết mật khẩu Windows của bạn! Chúng chỉ cần tháo ổ cứng SSD ra cắm vào một hộp đọc USB nối sang máy tính khác (hoặc khởi động bằng một chiếc USB cứu hộ Linux) là sao chép sạch toàn bộ tài liệu, ảnh cá nhân và dữ liệu trình duyệt trong 5 phút!
- Ngược lại, khi bật **Mã hóa toàn bộ ổ đĩa (Full-Disk Encryption)** bằng **BitLocker / Device Encryption** (trên Windows) hoặc **FileVault** (trên macOS), toàn bộ ổ SSD biến thành khối bản mã `AES` không thể đọc được nếu không có khóa giải mã gắn với chip bảo mật phần cứng TPM và tài khoản chủ máy.

---

## 4.3. Cạm bẫy Wi-Fi công cộng: Tấn công Man-in-the-Middle (MitM) và Evil Twin

Tại sân bay, bến xe, ký túc xá hay chuỗi quán cà phê đông đúc, kết nối vào mạng Wi-Fi mở không mật khẩu (hoặc mật khẩu dán công khai trên tường) tiềm ẩn rủi ro tấn công **Man-in-the-Middle (MitM — Kẻ đứng giữa nghe lén)**.

Nguy hiểm nhất là kịch bản **Evil Twin (Điểm phát sóng song sinh độc ác)**: Kẻ tấn công ngồi ngay bàn bên cạnh dùng thiết bị phát sóng tạo ra một mạng Wi-Fi miễn phí mang tên cực kỳ hợp lý như `Highlands_Free_5G` hoặc `ThuVien_DaiHoc_Open`. Khi laptop hoặc điện thoại của bạn kết nối vào mạng Wi-Fi giả này, toàn bộ lưu lượng Internet của bạn đều chảy qua máy tính của kẻ tấn công trước khi ra ngoài:
- Chúng có thể theo dõi danh sách các tên miền bạn truy cập (*DNS Spoofing / Sniffing*).
- Chặn bắt toàn bộ dữ liệu trên các kết nối chưa mã hóa (`HTTP`).
- Điều hướng trang đăng nhập Wi-Fi (*Captive Portal*) giả mạo yêu cầu bạn "Đăng nhập bằng Facebook / Google để dùng Wi-Fi miễn phí" nhằm cướp tài khoản ngay lập tức!

---

## 4.4. Tường lửa (Firewall) và Mạng riêng ảo (VPN) — Hiểu đúng để dùng chuẩn

Để bảo vệ kết nối mạng, hệ thống máy tính dựa vào hai công cụ phòng vệ có chức năng hoàn toàn khác nhau là **Firewall** và **VPN**:

```mermaid
flowchart LR
    Laptop["Laptop Sinh viên (Đã bật Firewall & VPN Client)"]
    subgraph Cafe["Mạng Wi-Fi Công cộng Quán Cà Phê (Không đáng tin cậy)"]
        Hacker["Kẻ nghe lén MitM (Chỉ thấy luồng dữ liệu mã hóa vô nghĩa)"]
        Tunnel["Đường hầm mã hóa VPN (Encrypted Tunnel)"]
    end
    VPNServer["Máy chủ VPN An toàn / Mạng Trường Đại học"]
    Internet["Các dịch vụ đích trên Internet"]

    Laptop --> Tunnel
    Tunnel -. "Bị chặn đọc bởi Mã hóa" .- Hacker
    Tunnel --> VPNServer
    VPNServer --> Internet
```

### 1. Tường lửa (Firewall) — Người gác cổng kiểm soát ra/vào
- **Cơ chế hoạt động:** Firewall (như *Windows Defender Firewall* tích hợp sẵn trên hệ điều hành hoặc tường lửa trên Router gia đình) đứng ở ranh giới giữa thiết bị của bạn và mạng bên ngoài. Nó kiểm tra từng gói tin dựa trên bộ quy tắc định sẵn (địa chỉ IP, cổng kết nối *Port*, ứng dụng nào xin phép truy cập mạng) để quyết định **Cho phép (Allow)** hay **Chặn đứng (Block)**.
- **Vai trò thực tế:** Ngăn chặn tin tặc hoặc sâu máy tính (Worm) từ mạng LAN bên ngoài tự ý kết nối vào các cổng dịch vụ đang mở trên laptop của bạn khi bạn ngồi ở mạng công cộng (hãy luôn chọn cấu hình mạng là **Public Network** khi nối Wi-Fi quán cà phê để Windows Firewall bật chế độ chặn khắt khe nhất!).

### 2. Mạng riêng ảo (Virtual Private Network – VPN) — Đường hầm bọc thép
- **Cơ chế hoạt động:** Khi bật VPN, phần mềm VPN trên máy bạn thiết lập một **đường hầm mã hóa khép kín** xuyên qua mạng Wi-Fi công cộng nối thẳng tới một **Máy chủ VPN (VPN Server)** ở xa, rồi từ máy chủ đó mới đi tiếp ra Internet.
- **Tác dụng thực sự của VPN:**
  1. **Chống nghe lén cục bộ:** Kẻ tấn công MitM tại quán cà phê hay chủ mạng Wi-Fi công cộng không thể biết bạn đang truy cập những trang web nào hay can thiệp vào luồng gói tin của bạn.
  2. **Truy cập mạng nội bộ từ xa an toàn:** Giúp sinh viên, giảng viên hoặc nhân viên làm việc tại nhà kết nối an toàn vào hệ thống máy chủ phòng thí nghiệm, thư viện cơ sở dữ liệu học thuật nội bộ của trường/doanh nghiệp.
  3. **Ẩn địa chỉ IP thật của thiết bị** đối với trang web đích (trang web đích chỉ nhìn thấy IP của máy chủ VPN).

> [!CAUTION]
> **Giải ảo 3 hiểu lầm tai hại về VPN!** Nhiều quảng cáo trực tuyến thổi phồng VPN như "chiếc khiên vạn năng", nhưng bạn phải nhớ kỹ:
> 1. **VPN KHÔNG chặn được Phishing:** Nếu bạn bật VPN rồi tự tay gõ mật khẩu vào một trang web lừa đảo tinh vi (Phishing), mật khẩu vẫn bay thẳng tới tay tin tặc qua đường hầm mã hóa đó!
> 2. **VPN KHÔNG phải phần mềm diệt Virus:** Nếu bạn tự tải tệp phần mềm *crack* chứa Ransomware về chạy trên máy, VPN không hề ngăn chặn mã độc khóa ổ cứng của bạn.
> 3. **Cẩn thận với "VPN miễn phí không rõ nguồn gốc":** Vì toàn bộ lưu lượng của bạn đi qua máy chủ nhà cung cấp VPN, việc cài các ứng dụng VPN miễn phí trôi nổi thực chất là trao toàn bộ lịch sử duyệt web của bạn cho một bên thứ ba thu thập và bán dữ liệu quảng cáo! Khi ở nơi công cộng không có VPN uy tín (như Proton VPN, Cloudflare WARP, hoặc VPN của trường đại học), việc tự phát **4G/5G Hotspot từ điện thoại cá nhân** để giao dịch ngân hàng luôn là lựa chọn cực kỳ an toàn.

---

## Tóm tắt nhanh tại trạm lặn

- **Mã hóa (Encryption)** biến Bản rõ (*Plaintext*) thành Bản mã (*Ciphertext*): **Đối xứng (`AES`)** dùng chung 1 khóa cho tốc độ cao; **Bất đối xứng (`RSA/ECC`)** dùng cặp Khóa công khai – Khóa riêng tư để trao đổi an toàn; còn **Hàm băm (`SHA-256`, `Argon2`)** là phép biến đổi một chiều không thể dịch ngược dùng kiểm tra tính toàn vẹn (`Get-FileHash`) và lưu mật khẩu.
- Bảo vệ dữ liệu trên đường truyền bằng **`HTTPS/TLS`** (với chứng chỉ số từ CA) và **Mã hóa đầu cuối (`E2EE`)**; bảo vệ dữ liệu trên thiết bị phòng khi mất cắp laptop bằng **BitLocker (Windows)** hoặc **FileVault (macOS)**.
- Mạng Wi-Fi công cộng tiềm ẩn nguy cơ nghe lén **Man-in-the-Middle (MitM)** và điểm phát giả mạo **Evil Twin**.
- **Tường lửa (Firewall)** lọc và chặn các kết nối mạng trái phép ra/vào thiết bị; **VPN** tạo đường hầm mã hóa bảo vệ lưu lượng qua mạng không tin cậy và kết nối mạng nội bộ từ xa, nhưng VPN không thay thế được cảnh giác chống Phishing hay trình diệt mã độc.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Phân biệt Mã hóa và Hàm băm (Hashing)
Khi bạn tải bộ cài hệ điều hành Ubuntu dung lượng 5GB từ trang chủ, nhà phát hành luôn đính kèm một chuỗi ký tự dài cố định gọi là mã `SHA-256 Checksum` để bạn kiểm tra xem tệp tải về có bị lỗi đường truyền hay bị kẻ xấu lén chèn mã độc sửa đổi hay không. Kỹ thuật `SHA-256` này thuộc nhóm nào và phục vụ trụ cột nào của Tam giác CIA?

- A. Mã hóa đối xứng — phục vụ Tính sẵn sàng (Availability).
- B. Hàm băm mật mã một chiều (Hashing) — phục vụ Tính toàn vẹn (Integrity).
- C. Mã hóa bất đối xứng — dùng để giải nén tệp 5GB nhanh hơn.
- D. Tường lửa phần cứng — dùng để tăng tốc độ Wi-Fi.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B. Hàm băm mật mã một chiều (Hashing) — phục vụ Tính toàn vẹn (Integrity).**

**Giải thích:** `SHA-256` là **hàm băm mật mã một chiều**: nó tạo ra một "dấu vân tay số" duy nhất cho tệp 5GB mà không thể dịch ngược lại thành tệp gốc. Chỉ cần 1 bit duy nhất trong tệp 5GB bị sửa đổi hoặc lỗi khi tải, chuỗi mã băm tính ra sẽ thay đổi hoàn toàn khác biệt — giúp người dùng xác minh tuyệt đối **Tính toàn vẹn (Integrity)** của tệp tin.
</details>

---

### Câu 2: Bảo vệ dữ liệu khi thất lạc thiết bị vật lý
Tuấn có đặt mật khẩu đăng nhập tài khoản cục bộ trên laptop Windows, nhưng chưa kích hoạt tính năng mã hóa ổ đĩa **BitLocker / Device Encryption**. Nếu chẳng may Tuấn bị kẻ gian lấy cắp chiếc laptop này trên xe buýt, kịch bản nào dưới đây là đúng thực tế kỹ thuật nhất?

- A. Kẻ gian hoàn toàn bất lực không thể xem được bất kỳ tệp tài liệu nào trên ổ cứng vì không biết mật khẩu mở màn hình khóa Windows.
- B. Dữ liệu tự động bốc hơi lên đám mây ngay khi laptop mất kết nối Wi-Fi nhà Tuấn.
- C. Kẻ gian có thể tháo ổ cứng SSD ra gắn vào máy tính khác (hoặc dùng USB khởi động ngoài) và đọc/sao chép trực tiếp toàn bộ tài liệu chưa mã hóa trên ổ cứng đó.
- D. Chỉ cần Tuấn bật Tường lửa (Firewall) từ trước là ổ cứng tự động không tháo ra được.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C. Kẻ gian có thể tháo ổ cứng SSD ra gắn vào máy tính khác (hoặc dùng USB khởi động ngoài) và đọc/sao chép trực tiếp toàn bộ tài liệu chưa mã hóa trên ổ cứng đó.**

**Giải thích:** Mật khẩu đăng nhập hệ điều hành chỉ kiểm soát truy cập khi Windows đang chạy. Khi kẻ tấn công có quyền tiếp cận vật lý vào ổ cứng **chưa được mã hóa (Data at Rest unencrypted)**, chúng có thể bỏ qua hệ điều hành Windows để đọc thẳng dữ liệu thô trên ổ lưu trữ. Chỉ khi bật **BitLocker** (Windows) hoặc **FileVault** (macOS), dữ liệu trên ổ cứng mới biến thành *Ciphertext* vô nghĩa đối với kẻ trộm.
</details>

---

### Câu 3: Hiểu đúng giới hạn của Mạng riêng ảo (VPN)
Ngồi tại quán cà phê, Mai kết nối Wi-Fi miễn phí của quán và cẩn thận bật một dịch vụ **VPN** bản quyền uy tín trên laptop. Sau đó, Mai mở email, nhấp vào một đường link khuyến mãi giả mạo ngân hàng và tự tay nhập tên đăng nhập, mật khẩu cùng mã OTP vào trang web giả đó. Điều gì sẽ xảy ra?

- A. VPN tự động nhận ra trang web lừa đảo và xóa mật khẩu Mai vừa gõ nên Mai vẫn an toàn.
- B. Kẻ ngồi cạnh trong quán cà phê không nghe lén được đường truyền Wi-Fi của Mai nhờ có VPN, NHƯNG tên đăng nhập, mật khẩu và OTP của Mai vẫn được gửi an toàn xuyên qua đường hầm VPN tới thẳng máy chủ của kẻ lừa đảo Phishing — Mai vẫn mất tài khoản!
- C. VPN tự động hoàn tiền giao dịch ngân hàng nếu phát hiện lừa đảo.
- D. Bật VPN làm trang web giả mạo tự động biến thành trang web thật của ngân hàng.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B. Kẻ ngồi cạnh trong quán cà phê không nghe lén được đường truyền Wi-Fi nhờ có VPN, NHƯNG thông tin Mai tự nhập vẫn được gửi thẳng tới máy chủ của kẻ lừa đảo Phishing — Mai vẫn mất tài khoản!**

**Giải thích:** VPN chỉ mã hóa chặng đường truyền mạng giữa thiết bị của bạn và máy chủ VPN để chống nghe lén cục bộ (**MitM**). VPN không thể ngăn cản hậu quả của **Social Engineering / Phishing** khi chính người dùng chủ động gửi dữ liệu mật tới máy chủ đích của tội phạm mạng.
</details>
