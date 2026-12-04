---
id: ch3-03
chapterId: ch3
order: 3
title: "Hệ thống phân giải tên miền DNS và giải phẫu URL"
shortTitle: "DNS & Giải phẫu URL"
summary: "Tìm hiểu cây phân cấp và chu trình phân giải tên miền DNS (A, AAAA, CNAME, MX), giải phẫu chi tiết 6 thành phần URL và kỹ năng nhận diện sớm đường dẫn giả mạo Phishing."
status: published
badge: Bài học
badgeVariant: info
tags: ["DNS", "URL", "Domain", "TLD", "Subdomain", "Phishing", "Port"]
videoUrl: ""
videoCaption: "Video bài giảng • Hệ thống phân giải tên miền DNS và giải phẫu URL"
videoDuration: "12:00"
practiceId: TH-NET02
rememberTitle: Ghi nhớ
rememberText: "DNS dịch tên miền thành IP theo cây phân cấp từ phải sang trái; URL chuẩn gồm scheme://host:port/path?query#fragment; kiểm tra Phishing bằng cách đọc tên miền gốc ngay trước dấu '/' đầu tiên."
readingTime: "12 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 3 • VỰC TỐI"
depth: "2.500m"
---

# Bài 03: Hệ thống phân giải tên miền DNS và giải phẫu URL

⏱️ **Thời gian đọc:** 12 phút | 🤿 **Độ sâu trạm học:** 2.500m | 📡 **Chủ đề:** Mạng & Internet | ✅ **Điều kiện hoàn thành:** Đọc tối thiểu 12 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

Ở độ sâu `2.500m` của **Tầng Vực Tối**, không có bất kỳ cột mốc địa hình nào có thể nhìn thấy bằng mắt thường — mọi con tàu ngầm đều định vị bằng tọa độ số và hải đồ điện tử. Trạm học này giúp bạn khám phá "cuốn danh bạ hải đồ của Internet":

- **Theo dõi từng bước** hành trình trình duyệt biến một tên miền thân thuộc như `wikipedia.org` thành địa chỉ IP máy chủ chỉ trong vài chục mili-giây.
- **Giải phẫu thành thạo** mọi đường dẫn URL dài ngoằng trên thanh địa chỉ trình duyệt thành 6 mảnh ghép rõ ràng.
- **Hoàn thành 3 câu hỏi tự kiểm tra** cuối bài và cuộn đọc đạt tối thiểu **90%**.

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:

1. Giải thích được lý do ra đời của **Hệ thống tên miền DNS (Domain Name System)** và cấu trúc phân cấp của một tên miền (Root, TLD, Second-Level Domain, Subdomain).
2. Mô tả được quy trình **phân giải tên miền** từ bộ nhớ đệm trình duyệt qua **DNS Resolver** tới các máy chủ tên miền phân cấp.
3. Tách và đọc hiểu chính xác 6 thành phần cấu tạo nên một **URL chuẩn**: `scheme`, `host`, `port`, `path`, `query` và `fragment`.
4. Vận dụng kiến thức về tên miền và cấu trúc URL để nhận diện sớm các **đường dẫn giả mạo (Phishing URL)** trên không gian mạng.

---

## Liên tưởng đại dương

Dưới đáy biển tối đen ở độ sâu `2.500m`, các trạm quan trắc địa chấn và miệng phun thủy nhiệt được máy tính định vị bằng những cặp tọa độ khô khan như `11.3493° N, 142.1996° E`. Thế nhưng khi trao đổi trên bộ đàm, các nhà hải dương học luôn gọi tên chúng thật dễ nhớ như *"Trạm Sao Biển Đỏ"* hay *"Cổng Thủy Nhiệt Phương Nam"*, rồi để máy tính hải đồ tự động tra tên đó ra tọa độ số trước khi lái tàu tới. Trên Internet cũng vậy: bộ định tuyến Router chỉ hiểu các con số địa chỉ IP như `142.250.199.78` hay `2404:6800:4005:80a::200e`, trong khi bộ não con người lại giỏi nhớ từ ngữ có nghĩa như `google.com` hay `edu.vn`. Cầu nối dịch thuật tức thời giữa "tên gọi của con người" và "tọa độ IP của máy móc" chính là hệ thống **DNS — Danh bạ hải đồ của toàn bộ Internet**.

---

## 3.1. Tại sao cần DNS? Cấu trúc phân cấp của tên miền

### a) Bản chất của DNS (`Domain Name System`)
Nếu không có **DNS**, mỗi lần muốn tra cứu từ điển hay đọc tin tức, bạn sẽ phải học thuộc lòng hàng trăm dãy số như `208.80.154.224` giống như phải nhớ số điện thoại của từng người bạn mà không có ứng dụng Danh bạ trên smartphone. Tệ hơn nữa, nếu ngày mai trang web đó chuyển sang thuê máy chủ mới có địa chỉ IP khác, toàn bộ người dùng cũ sẽ không biết đường nào truy cập!

**DNS** giải quyết triệt để bài toán này bằng cách ánh xạ một **Tên miền (`Domain Name`)** cố định, dễ nhớ sang một hoặc nhiều **Địa chỉ IP** thực tế của máy chủ, đồng thời sử dụng bộ nhớ đệm (**DNS Cache**) để không phải hỏi đi hỏi lại nhiều lần.

### b) Đọc tên miền từ phải sang trái: Cây phân cấp DNS
Một tên miền như `lms.tinhocportal.edu.vn` thực chất được tổ chức theo cây phân cấp chặt chẽ tính **từ phải sang trái** (ngăn cách bởi dấu chấm `.`):

| Cấp độ (từ phải sang trái) | Phần minh họa trong `lms.tinhocportal.edu.vn` | Tên gọi kỹ thuật | Ý nghĩa & Tổ chức quản lý |
| :--- | :--- | :--- | :--- |
| **1. Gốc (`Root`)** | Dấu chấm ẩn ở tận cùng bên phải (`.`) | Root Zone | Đỉnh cao nhất của cây DNS toàn cầu, vận hành bởi 13 cụm máy chủ gốc (Root Servers ký hiệu `A` đến `M`). |
| **2. Tên miền cấp cao nhất (`TLD`)** | `.vn` (hoặc `.com`, `.org`, `.net`, `.edu`) | Top-Level Domain | Gồm **ccTLD** theo mã quốc gia (`.vn` – Việt Nam, `.jp` – Nhật Bản) và **gTLD** theo lĩnh vực chung (`.com` thương mại, `.org` tổ chức, `.gov` chính phủ). |
| **3. Tên miền cấp hai (`SLD`)** | `.edu.vn` → `tinhocportal.edu.vn` | Second-Level / Organizational Domain | Định danh chính thức của cơ quan, trường học hoặc doanh nghiệp đăng ký sở hữu (tại Việt Nam, `.edu.vn` dành cho cơ sở giáo dục, `.gov.vn` dành cho cơ quan nhà nước). |
| **4. Tên miền phụ (`Subdomain`)** | `lms.` (hoặc `mail.`, `lib.`, `www.`) | Subdomain | Nhánh con do chính chủ sở hữu tên miền tự tạo miễn phí để tách các dịch vụ khác nhau (`lms` cho cổng học tập, `lib` cho thư viện số, `mail` cho thư điện tử). |

> [!NOTE]
> Nhiều hãng công nghệ cung cấp các máy chủ **Public DNS Resolver** miễn phí, tốc độ cao và tích hợp lọc trang độc hại mà người dùng hay cấu hình trên máy cá nhân, nổi tiếng nhất là **Google Public DNS** (`8.8.8.8` và `8.8.4.4`) hoặc **Cloudflare DNS** (`1.1.1.1` và `1.0.0.1`).

---

## 3.2. Hành trình phân giải tên miền diễn ra trong chớp mắt như thế nào?

Khi bạn gõ `https://vi.wikipedia.org` vào thanh địa chỉ trình duyệt và nhấn `Enter`, trước khi tải được bất kỳ dòng chữ nào, máy tính thực hiện cuộc truy tìm tọa độ IP qua các bước sau (thường chỉ mất `10 – 50 ms`):

```mermaid
sequenceDiagram
    actor User as "Người dùng"
    participant Browser as "Trình duyệt & Hệ điều hành (Cache)"
    participant Resolver as "DNS Resolver (ISP hoặc 8.8.8.8)"
    participant Root as "1. Root DNS Server (.)"
    participant TLD as "2. TLD Server (.org)"
    participant Auth as "3. Authoritative DNS (wikipedia.org)"

    User->>Browser: Nhập vi.wikipedia.org
    Note over Browser: Kiểm tra bộ nhớ tạm (Cache) -> Chưa có!
    Browser->>Resolver: Hỏi: IP của vi.wikipedia.org là gì?
    Note over Resolver: Kiểm tra Cache tại Resolver -> Nếu chưa có, đi hỏi 3 cấp:
    Resolver->>Root: Ai quản lý đuôi .org?
    Root-->>Resolver: Hãy hỏi cụm máy chủ TLD .org
    Resolver->>TLD: Ai quản lý miền wikipedia.org?
    TLD-->>Resolver: Hãy hỏi Authoritative Server của Wikipedia
    Resolver->>Auth: IP chính xác của vi.wikipedia.org là bao nhiêu?
    Auth-->>Resolver: Trả bản ghi A: 103.102.166.224 (Lưu tạm TTL)
    Resolver-->>Browser: Địa chỉ IP là 103.102.166.224!
    Browser->>User: Kết nối thẳng tới IP 103.102.166.224 để tải trang web
```

Trong bảng dữ liệu của máy chủ DNS (Zone File), mỗi tên miền có thể chứa nhiều loại **bản ghi (`DNS Records`)** phục vụ các mục đích khác nhau:
- **Bản ghi `A` (Address)**: Ánh xạ tên miền sang địa chỉ **IPv4** (ví dụ `example.com` → `93.184.215.14`).
- **Bản ghi `AAAA`**: Ánh xạ tên miền sang địa chỉ **IPv6** `128-bit`.
- **Bản ghi `CNAME` (Canonical Name)**: Tạo bí danh trỏ từ tên miền phụ này sang một tên miền chuẩn khác.
- **Bản ghi `MX` (Mail Exchange)**: Chỉ định máy chủ nào chịu trách nhiệm nhận thư điện tử `@tenmien.edu.vn`.

---

## 3.3. Giải phẫu chi tiết một URL (Uniform Resource Locator)

Nếu **DNS** giúp tìm đúng "tòa nhà máy chủ", thì **URL (`Uniform Resource Locator` – Bộ định vị tài nguyên thống nhất)** chính là địa chỉ trọn gói chỉ rõ: *Đi bằng phương tiện gì, vào tòa nhà nào, gõ cửa phòng số mấy, mở ngăn tủ nào và lật thẳng tới đoạn văn nào!*

Hãy cùng đặt lên bàn mổ một đường dẫn URL học thuật đầy đủ 6 thành phần:

```text
https://lib.ocean-uni.edu.vn:8443/tai-lieu/hai-duong-hoc.html?tang=vuc-toi&nam=2026#muc-cap-quang
\___/   \__________________/ \__/ \_________________________/ \___________________/ \___________/
  1              2             3               4                        5                 6
Scheme          Host         Port            Path                     Query            Fragment
```

Bảng giải phẫu chi tiết từng thành phần của URL:

| STT | Thành phần | Giá trị trong mẫu | Dấu hiệu nhận biết | Chức năng & Ý nghĩa thực tế |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **`scheme`** (Giao thức) | `https` | Đứng đầu URL, theo sau bởi dấu `://` | Cho trình duyệt biết quy tắc giao tiếp cần dùng: `https` (Web mã hóa an toàn), `http` (Web không mã hóa), `ftp` (truyền tệp), `mailto:` (mở trình soạn email). |
| **2** | **`host`** (Máy chủ / Tên miền) | `lib.ocean-uni.edu.vn` | Nằm ngay sau `://` | Định danh máy chủ lưu trữ tài nguyên (có thể viết bằng tên miền hoặc trực tiếp bằng địa chỉ IP như `192.168.1.1`). |
| **3** | **`port`** (Cổng dịch vụ) | `:8443` | Đứng sau dấu hai chấm `:` ngay cạnh `host` | "Cửa ngõ phần mềm" trên máy chủ tiếp nhận kết nối. Thông thường cổng mặc định sẽ **được ẩn đi** (`:80` cho `http` và `:443` cho `https`); chỉ hiện rõ khi chạy cổng tùy chỉnh như `:8080`, `:3000`, `:8443`. |
| **4** | **`path`** (Đường dẫn tài nguyên) | `/tai-lieu/hai-duong-hoc.html` | Bắt đầu bằng dấu gạch chéo `/` sau host/port | Chỉ vị trí phân cấp thư mục hoặc định tuyến logic tới trang/tệp cụ thể trên máy chủ Web. |
| **5** | **`query`** (Chuỗi tham số truy vấn) | `?tang=vuc-toi&nam=2026` | Bắt đầu bằng dấu hỏi chấm `?`, nối nhiều cặp `khoa=gia_tri` bằng dấu `&` | Gửi tham số lọc, từ khóa tìm kiếm hoặc số trang lên máy chủ xử lý động (ở đây gửi 2 tham số: `tang` bằng `vuc-toi` và `nam` bằng `2026`). |
| **6** | **`fragment`** (Mỏ neo nội trang / Anchor) | `#muc-cap-quang` | Bắt đầu bằng dấu thăng `#` ở cuối URL | Chỉ dẫn trình duyệt tự động **cuộn màn hình nhảy thẳng tới đúng tiêu đề/vị trí** có `id="muc-cap-quang"` ngay trong trang hiện tại (phần `#...` xử lý ngay tại trình duyệt, không gửi lên Server). |

---

## 3.4. Kỹ năng sinh tồn số: Đọc vị URL để phòng chống lừa đảo (Phishing)

Kẻ xấu trên mạng thường lợi dụng sự lơ là của người dùng khi nhìn lướt qua URL dài để dựng các trang web giả mạo ngân hàng, cổng sinh viên hoặc mạng xã hội nhằm đánh cắp mật khẩu. Nắm vững cấu trúc tên miền và URL giúp bạn vạch trần bẫy giả mạo trong `3 giây`:

```mermaid
flowchart TD
    URL["Gặp một đường link lạ yêu cầu đăng nhập tài khoản"] --> STEP1["Bước 1: Tìm dấu gạch chéo đơn '/' đầu tiên sau 'https://'"]
    STEP1 --> STEP2["Bước 2: Nhìn cụm từ nằm NGAY TRƯỚC dấu '/' đó (Chính là Host thật)"]
    STEP2 --> STEP3["Bước 3: Đọc 2-3 cụm cuối cùng bên phải của Host (Tên miền gốc SLD + TLD)"]
    STEP3 --> SAFE["Khớp chính xác tên miền tổ chức (VD: vietcombank.com.vn) -> An toàn hơn"]
    STEP3 --> FAKE["Đuôi lạ (VD: vietcombank.com-login.top) -> CẢNH BÁO GIẢ MẠO!"]
```

Hãy so sánh các ví dụ thực tế dưới đây:
- **URL chính chủ an toàn:** `https://digibank.vietcombank.com.vn/dang-nhap`
  - Phần `host` là `digibank.vietcombank.com.vn` → Tên miền gốc bên phải là **`vietcombank.com.vn`** (chính xác!).
- **Bẫy giả mạo số 1 (Đánh tráo tên miền gốc bằng Subdomain):** `https://vietcombank.com.vn.xac-minh-tai-khoan.top/login`
  - Nhiều người chỉ đọc chữ đầu thấy `vietcombank.com.vn` là tin tưởng bấm vào! Nhưng đọc từ phải sang trái của phần `host`, tên miền thực sự sở hữu trang web này lại là **`xac-minh-tai-khoan.top`** — còn `vietcombank.com.vn` ở đầu chỉ là một `subdomain` do kẻ lừa đảo tự đặt!
- **Bẫy giả mạo số 2 (Nhái ký tự gần giống – Typosquatting):** `https://rnicrosoft.com/security` (ghép chữ `r` và chữ `n` sát nhau thành `rn` trông rất giống chữ `m` trong `microsoft.com`!).

> [!IMPORTANT]
> **Quy tắc vàng kiểm tra URL:** Đừng bao giờ chỉ nhìn chữ xuất hiện ở đầu đường link! Hãy luôn tìm **phần `host` nằm ngay trước dấu `/` đơn đầu tiên**, sau đó kiểm tra **cụm tên miền chính nằm ở phía bên phải của `host`**. Biểu tượng ổ khóa `https://` chỉ chứng tỏ đường truyền được mã hóa, **không chứng minh** chủ nhân trang web đó là người tốt (kẻ lừa đảo ngày nay cũng đăng ký chứng chỉ `https` miễn phí rất dễ dàng).

---

## Tóm tắt nhanh tại trạm lặn

- **DNS (Domain Name System)** là hệ thống phân giải tên miền phân cấp toàn cầu, chuyển đổi tên miền con người dễ nhớ (như `wikipedia.org`) thành địa chỉ IP máy tính định tuyến được (như `103.102.166.224`).
- Tên miền luôn được phân cấp **từ phải sang trái**: `Root (.)` → `TLD (.vn, .com, .org)` → `Tên miền chính (SLD)` → `Tên miền phụ (Subdomain)`.
- Một **URL** chuẩn gồm tối đa 6 mảnh ghép: `scheme://host:port/path?query#fragment` (trong đó cổng mặc định `:80` cho HTTP và `:443` cho HTTPS thường được ẩn đi).
- Phần **`query` (`?k1=v1&k2=v2`)** truyền tham số lọc/tìm kiếm lên máy chủ, còn phần **`fragment` (`#ten-muc`)** giúp trình duyệt cuộn nhanh đến đúng mục bài viết ngay trên màn hình.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Cho đường dẫn truy cập tài liệu: `https://scholar.uni.edu.vn/tim-kiem?mon=cse122&hoc_ky=1#ket-qua`. Đâu là phần `query` (chuỗi tham số truy vấn) và nó gồm mấy cặp tham số?
- A. `/tim-kiem` — gồm 1 tham số
- B. `?mon=cse122&hoc_ky=1` — gồm 2 cặp tham số (`mon` và `hoc_ky`)
- C. `#ket-qua` — gồm 1 tham số
- D. `scholar.uni.edu.vn` — gồm 4 tham số

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B. `?mon=cse122&hoc_ky=1` — gồm 2 cặp tham số (`mon` và `hoc_ky`)**

**Giải thích:** Trong cấu trúc URL, chuỗi `query` bắt đầu bằng dấu `?` và kết thúc trước dấu `#` (nếu có). Các cặp `khóa=giá_trị` được nối với nhau bởi ký tự `&`, gồm `mon=cse122` và `hoc_ky=1`. Phần `/tim-kiem` là `path`, còn `#ket-qua` là `fragment`.
</details>

### Câu 2: Bạn nhận được tin nhắn cảnh báo tài khoản học tập kèm đường dẫn `https://daotao.truongdaihoc.edu.vn.cap-nhat-ho-so.xyz/dang-nhap`. Tên miền gốc thực sự đang điều khiển trang web này là gì?
- A. `truongdaihoc.edu.vn`
- B. `daotao.truongdaihoc.edu.vn`
- C. `cap-nhat-ho-so.xyz`
- D. `dang-nhap`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C. `cap-nhat-ho-so.xyz`**

**Giải thích:** Phần `host` nằm giữa `https://` và dấu `/` đầu tiên là `daotao.truongdaihoc.edu.vn.cap-nhat-ho-so.xyz`. Khi đọc tên miền theo quy tắc **từ phải sang trái**, TLD là `.xyz` và tên miền cấp hai (SLD) thuộc quyền kiểm soát thực sự là **`cap-nhat-ho-so.xyz`**. Toàn bộ cụm `daotao.truongdaihoc.edu.vn` phía trước chỉ là `subdomain` mạo danh nhằm đánh lừa thị giác!
</details>

### Câu 3: Khi bạn truy cập một trang web qua địa chỉ `https://example.com/index.html` mà không ghi rõ số cổng (`port`), trình duyệt ngầm định kết nối tới cổng tiêu chuẩn nào trên máy chủ?
- A. Cổng `21`
- B. Cổng `53`
- C. Cổng `80`
- D. Cổng `443`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: D. Cổng `443`**

**Giải thích:** Giao thức `https` sử dụng cổng mặc định chuẩn quốc tế là **`443`** (còn giao thức `http` không mã hóa sử dụng cổng mặc định là `80`, `DNS` dùng cổng `53`). Vì là cổng mặc định nên trình duyệt tự động ẩn `:443` trên thanh địa chỉ cho gọn gàng.
</details>

---

📍 **Điều hướng hành trình Vực Tối:** [⬅️ Bài 02: Mô hình TCP/IP và địa chỉ IP](./ch3-02-mo-hinh-tcp-ip-va-dia-chi-ip.md) | [Tiếp tục lặn xuống 3.000m: Bài 04 – World Wide Web & HTTP/HTTPS ➡️](./ch3-04-world-wide-web-va-giao-thuc-http-https.md)
