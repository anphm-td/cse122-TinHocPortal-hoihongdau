---
id: ch3-04
chapterId: ch3
order: 4
title: "World Wide Web và giao thức HTTP/HTTPS"
shortTitle: "World Wide Web & HTTP/HTTPS"
summary: "Phân biệt Internet và World Wide Web, nắm vững chu trình HTTP Request–Response, các phương thức GET/POST/PUT/DELETE, nhóm mã trạng thái 2xx–5xx, cơ chế Cookie và bảo mật HTTPS/TLS."
status: published
badge: Bài học
badgeVariant: info
tags: ["WWW", "HTTP", "HTTPS", "TLS", "Status Code", "Cookie", "GET", "POST"]
videoUrl: ""
videoCaption: "Video bài giảng • World Wide Web và giao thức HTTP/HTTPS"
videoDuration: "12:00"
practiceId: TH-NET02
rememberTitle: Ghi nhớ
rememberText: "Internet là hạ tầng mạng còn WWW là dịch vụ siêu văn bản chạy trên đó; HTTPS (cổng 443) mã hóa HTTP bằng TLS; nhóm mã 2xx thành công, 3xx chuyển hướng, 4xx lỗi Client, 5xx lỗi Server."
readingTime: "12 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 3 • VỰC TỐI"
depth: "3.000m"
---

# Bài 04: World Wide Web và giao thức HTTP/HTTPS

⏱️ **Thời gian đọc:** 12 phút | 🤿 **Độ sâu trạm học:** 3.000m | 📡 **Chủ đề:** Mạng & Internet | ✅ **Điều kiện hoàn thành:** Đọc tối thiểu 12 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

Đặt chân tới độ sâu `3.000m` của **Tầng Vực Tối**, bạn đã biết cách các gói tin tìm đường (Bài 02) và cách tra cứu tọa độ máy chủ qua tên miền (Bài 03). Bây giờ là lúc mở cánh cửa khoang dữ liệu để tìm hiểu ngôn ngữ đối thoại đằng sau mọi trang web bạn lướt mỗi ngày:

- **Phân biệt dứt điểm** hai khái niệm hay bị đánh đồng nhất: *Internet* và *World Wide Web (WWW)*.
- **Đọc hiểu cấu trúc** của một cặp thông điệp `HTTP Request – Response`, các phương thức hành động và ý nghĩa các mã trạng thái (`200`, `301`, `403`, `404`, `500`).
- **Hiểu rõ cơ chế lưu phiên `Cookie`** và lý do lớp khiên mã hóa `HTTPS/TLS` là bắt buộc trên không gian mạng hiện đại.
- **Hoàn thành 3 câu hỏi tự kiểm tra** và cuộn đọc đạt tối thiểu **90%** bài học.

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:

1. Phân biệt rõ bản chất hạ tầng của **Internet** với không gian tài liệu siêu văn bản **World Wide Web (WWW)**.
2. Mô tả được chu trình **HTTP Request – Response** và vai trò của 4 phương thức phổ biến: `GET`, `POST`, `PUT`, `DELETE`.
3. Giải thích chính xác ý nghĩa các nhóm **mã trạng thái HTTP (`Status Codes`)**, đặc biệt là `200 OK`, `301 Moved Permanently`, `403 Forbidden`, `404 Not Found` và `500 Internal Server Error`.
4. Trình bày được lý do cần **Cookie** để duy trì trạng thái đăng nhập và cách **HTTPS (HTTP over TLS)** bảo vệ mật khẩu, dữ liệu cá nhân trên đường truyền.

---

## Liên tưởng đại dương

Hãy tưởng tượng toàn bộ mạng lưới đường ống cáp ngầm, trạm bơm áp suất và tàu lặn giao vận chằng chịt dưới độ sâu `3.000m` của **Vực Tối** là **hạ tầng giao thông dưới đáy biển (Internet)**. Trên hệ thống giao thông đó, người ta có thể vận chuyển mẫu khoáng sản (Email), truyền tín hiệu bộ đàm trực tiếp (gọi VoIP), hoặc kết nối vào **Hệ thống Thư viện Hồ sơ Liên kết Mở** nơi mọi bản báo cáo khoa học đều có nút bấm dẫn sang hàng nghìn bản báo cáo khác — hệ thống thư viện liên kết đó chính là **World Wide Web (WWW)**! Và để khoang tàu của bạn mượn được đúng tài liệu từ thư viện trung tâm mà không ai đọc trộm được trên đường đi, cả hai bên giao tiếp qua những bức điện tín bọc trong vỏ titan khóa mật mã mang tên **HTTPS**.

---

## 4.1. Internet và World Wide Web (WWW) KHÔNG phải là một!

Trong giao tiếp đời thường, nhiều người nói *"lên mạng Internet"* và *"lướt Web"* như hai từ đồng nghĩa, nhưng về mặt khoa học máy tính, chúng thuộc hai tầng hoàn toàn khác nhau:

| Tiêu chí đối chiếu | **Internet** (Liên mạng toàn cầu) | **World Wide Web (`WWW` / `Web`)** |
| :--- | :--- | :--- |
| **Bản chất cốt lõi** | Là **hạ tầng mạng lưới phần cứng và liên mạng** kết nối hàng tỷ máy tính qua cáp quang, sóng vô tuyến, Router và bộ giao thức nền `TCP/IP`. | Là **một dịch vụ thông tin chạy bên trên nền tảng Internet**, gồm hàng tỷ trang siêu văn bản (`HTML`) liên kết với nhau qua các siêu liên kết (`Hyperlink`). |
| **Thời điểm hình thành** | Khởi nguồn từ mạng **ARPANET (1969)** và chuẩn hóa TCP/IP vào năm **1983**. | Do nhà khoa học **Tim Berners-Lee** phát minh tại trung tâm CERN vào năm **1989–1991**. |
| **Phép ẩn dụ trực quan** | Giống như **hệ thống đường cao tốc, đường sắt và cảng biển** của một quốc gia. | Giống như **chuỗi siêu thị và hệ thống xe buýt thương mại** chạy trên các con đường cao tốc đó. |
| **Ví dụ phạm vi** | Ngoài Web, Internet còn chạy rất nhiều dịch vụ *không phải Web* như: gửi nhận thư `SMTP/IMAP`, truyền tệp `FTP`, điều khiển máy chủ từ xa `SSH`, game online thuần `UDP`. | Truy cập bằng **Trình duyệt web (`Web Browser`)** như Chrome, Edge, Firefox, Safari thông qua giao thức **`HTTP / HTTPS`**. |

> [!NOTE]
> Ba trụ cột kỹ thuật do Tim Berners-Lee đặt nền móng cho World Wide Web gồm: ngôn ngữ đánh dấu siêu văn bản **`HTML`** (dựng khung nội dung trang web), định danh địa chỉ **`URL`** (định vị tài nguyên) và giao thức truyền tải siêu văn bản **`HTTP`** (quy tắc hỏi – đáp giữa trình duyệt và máy chủ).

---

## 4.2. Chu trình HTTP Request – Response và các phương thức hành động

**HTTP (`HyperText Transfer Protocol`)** là giao thức ở Tầng Ứng dụng hoạt động theo mô hình hỏi – đáp nghiêm ngặt giữa **Client (Trình duyệt)** và **Web Server (Máy chủ Web)**:

1. Trình duyệt đóng gói một bức thư yêu cầu gọi là **`HTTP Request`** gửi tới Web Server.
2. Web Server xử lý yêu cầu (đọc tệp HTML, truy vấn cơ sở dữ liệu...) rồi gửi trả về một bức thư phản hồi gọi là **`HTTP Response`**.
3. Trình duyệt đọc nội dung trong `Response` (mã `HTML`, trang trí `CSS`, kịch bản `JavaScript`, ảnh `PNG/WebP`) để vẽ nên giao diện trực quan trên màn hình cho bạn.

```mermaid
sequenceDiagram
    participant C as "Client (Trình duyệt Chrome / Edge)"
    participant S as "Web Server (tinhocportal.edu.vn)"

    C->>S: 1. HTTP Request: GET /chuong-03/bai-04.html (Kèm Headers: User-Agent, Cookie)
    Note over S: Kiểm tra quyền truy cập & đọc nội dung bài học
    S-->>C: 2. HTTP Response: 200 OK (Headers: Content-Type: text/html + Nội dung HTML)
    C->>S: 3. HTTP Request: GET /images/so-do-cap-bien.webp
    S-->>C: 4. HTTP Response: 200 OK (Dữ liệu ảnh nhị phân)
    Note over C: Kết xuất (Render) trang bài học hoàn chỉnh lên màn hình
```

### Bốn phương thức HTTP (`HTTP Methods / Verbs`) phổ biến nhất
Mỗi `HTTP Request` luôn mở đầu bằng một động từ cho máy chủ biết trình duyệt muốn **làm hành động gì** với tài nguyên:

| Phương thức | Ý nghĩa hành động | Dữ liệu gửi kèm nằm ở đâu? | Ví dụ thao tác thực tế của người dùng |
| :--- | :--- | :--- | :--- |
| **`GET`** | **Lấy / Đọc dữ liệu** từ máy chủ về hiển thị (không làm thay đổi dữ liệu gốc trên máy chủ). | Nằm ngay trên thanh địa chỉ URL (phần `?query=...`). | Mở đọc một bài báo, tìm kiếm từ khóa trên Google, xem danh sách khóa học. |
| **`POST`** | **Gửi / Tạo mới dữ liệu** lên máy chủ để xử lý hoặc lưu trữ. | Đóng gói kín bên trong phần thân thông điệp (**`Request Body`**), không lộ trên thanh URL. | Nhấn nút **"Đăng nhập"** gửi tài khoản & mật khẩu, nộp bài kiểm tra, đăng một bình luận mới, tải tệp đính kèm lên. |
| **`PUT`** | **Cập nhật / Ghi đè** toàn bộ thông tin của một tài nguyên đã tồn tại. | Trong `Request Body`. | Chỉnh sửa và lưu lại toàn bộ thông tin hồ sơ cá nhân của sinh viên. |
| **`DELETE`** | **Xóa bỏ** một tài nguyên xác định trên máy chủ. | Định danh qua URL hoặc `Body`. | Nhấn nút xóa một bài đăng nháp hoặc xóa một tệp trên ứng dụng web. |

---

## 4.3. Bảng mã trạng thái HTTP (`HTTP Status Codes`): Đọc hiểu phản hồi của máy chủ

Ngay dòng đầu tiên của mọi `HTTP Response`, máy chủ luôn đính kèm một **con số 3 chữ số** để thông báo nhanh kết quả xử lý. Chỉ cần nhìn chữ số hàng trăm đầu tiên, bạn đã đoán được ngay bản chất sự việc:

- **`2xx` (Thành công – Success)**: Yêu cầu hợp lệ và máy chủ đã trả dữ liệu thành công.
- **`3xx` (Chuyển hướng – Redirection)**: Tài nguyên đã dời sang địa chỉ URL khác, trình duyệt hãy tự động nhảy sang địa chỉ mới.
- **`4xx` (Lỗi từ phía Client – Client Error)**: Yêu cầu gửi lên bị sai địa chỉ, thiếu quyền truy cập hoặc sai cú pháp.
- **`5xx` (Lỗi từ phía Server – Server Error)**: Người dùng gửi yêu cầu đúng, nhưng máy chủ bên trong bị quá tải, lỗi code hoặc đứt kết nối cơ sở dữ liệu.

Bảng 5 mã trạng thái kinh điển mà mọi sinh viên đại học cần nhận diện tức thì:

| Mã số | Tên chuẩn tiếng Anh | Nhóm | Giải nghĩa dễ hiểu & Tình huống bắt gặp thực tế |
| :---: | :--- | :---: | :--- |
| **`200`** | `OK` | `2xx` | **Mọi thứ hoàn hảo!** Máy chủ tìm thấy trang/ảnh và gửi trả đầy đủ cho trình duyệt. |
| **`301`** | `Moved Permanently` | `3xx` | **Chuyển nhà vĩnh viễn!** Ví dụ bạn gõ `http://wikipedia.org`, máy chủ trả mã `301` chỉ đường cho trình duyệt tự động chuyển sang địa chỉ an toàn `https://www.wikipedia.org`. |
| **`403`** | `Forbidden` | `4xx` | **Cấm vào khu vực này!** Máy chủ hiểu bạn muốn mở gì, nhưng tài khoản của bạn không đủ quyền (ví dụ: sinh viên gõ link trang quản trị điểm dành riêng cho giảng viên). |
| **`404`** | `Not Found` | `4xx` | **Không tìm thấy tài nguyên!** Đường dẫn URL gõ sai chính tả hoặc bài viết cũ đã bị xóa khỏi máy chủ. |
| **`500`** | `Internal Server Error` | `5xx` | **Máy chủ gặp sự cố nội bộ!** Thường xảy ra vào đúng `8h00 sáng` đợt đăng ký tín chỉ khi hàng chục nghìn sinh viên bấm cùng lúc làm sập hệ thống xử lý phía trường! |

> [!TIP]
> Ngoài 5 mã trên, khi kiểm tra bằng công cụ **DevTools (F12)** trên trình duyệt ở Thực hành `TH-NET02`, bạn sẽ rất hay thấy mã **`304 Not Modified`**. Đây là một cơ chế tối ưu tuyệt vời: máy chủ báo rằng *"Bức ảnh logo này không hề thay đổi so với hôm qua đâu, trình duyệt hãy lấy ngay bản lưu tạm trong ổ cứng ra hiển thị cho nhanh, khỏi tốn băng thông tải lại!"*.

---

## 4.4. Cookie duy trì phiên làm việc & Khiên chắn bảo mật HTTPS / TLS

### a) Tại sao Web cần `Cookie`?
Về bản chất thiết kế ban đầu, giao thức HTTP là **phi trạng thái (`Stateless`)** — nghĩa là máy chủ hoàn toàn "mất trí nhớ ngắn hạn": ngay sau khi trả xong trang chủ ở giây thứ nhất, đến giây thứ hai bạn bấm sang trang *Giỏ hàng*, máy chủ không hề nhớ bạn vừa là ai!

Để giải quyết vấn đề này, **Cookie** ra đời:
- Khi bạn đăng nhập thành công lần đầu, Web Server gửi kèm một mẩu dữ liệu văn bản nhỏ gọi là **Cookie** (chứa mã phiên làm việc `Session ID`) về lưu trong trình duyệt của bạn.
- Ở mọi cú nhấp chuột tiếp theo trên cùng trang web đó, trình duyệt tự động đính kèm tấm thẻ `Cookie` này vào phần `Header` của `HTTP Request`. Nhờ vậy, máy chủ nhận ra ngay: *"À, đây là sinh viên Minh Quân đã đăng nhập, đang chọn dở 3 học phần và thích chế độ nền tối Dark Mode!"*.

### b) Khác biệt sống còn giữa `HTTP` và `HTTPS` (`HTTP over TLS`)
Với giao thức **`HTTP` thuần túy**, toàn bộ nội dung `Request` (bao gồm tài khoản, mật khẩu, số thẻ ngân hàng và cả tấm thẻ `Cookie`) đều truyền đi dưới dạng **văn bản thuần (`Plaintext` — chữ sao để nguyên vậy)**. Nếu bạn ngồi ở quán cà phê dùng Wi-Fi công cộng không mật khẩu và đăng nhập vào một trang `http://`, kẻ xấu ngồi bàn bên cạnh có thể bắt gói tin trên không trung và đọc rõ từng ký tự mật khẩu của bạn (tấn công nghe lén **Man-in-the-Middle**)!

**`HTTPS` (`HyperText Transfer Protocol Secure`)** khắc phục hoàn toàn lỗ hổng này bằng cách bọc giao thức HTTP bên trong lớp bảo mật **`TLS` (`Transport Layer Security` — hậu duệ hiện đại của `SSL`)** với 3 lớp bảo vệ:

```mermaid
flowchart LR
    subgraph HTTP_PLAIN["1. Giao thức HTTP thường (Nguy hiểm)"]
        B1["Trình duyệt"] -->|"user=sv01 & pass=MatKhau123 (Ai bắt gói tin cũng đọc được!)"| S1["Web Server"]
    end

    subgraph HTTPS_TLS["2. Giao thức HTTPS có TLS (An toàn)"]
        B2["Trình duyệt"] <==>|"a9f#8K!zP2@xQ... (Đã mã hóa đầu-cuối + Chứng chỉ số xác thực)"| S2["Web Server"]
    end
```

1. **Mã hóa đường truyền (`Encryption`)**: Biến mọi dữ liệu trao đổi thành chuỗi ký tự mật mã vô nghĩa đối với kẻ nghe lén trên đường truyền Wi-Fi hay cáp biển.
2. **Toàn vẹn dữ liệu (`Data Integrity`)**: Phát hiện ngay lập tức nếu gói tin bị kẻ trung gian lén chỉnh sửa hay chèn mã quảng cáo độc hại trên đường đi.
3. **Xác thực danh tính máy chủ (`Authentication`)**: Thông qua **Chứng chỉ số (`Digital Certificate`)** được cấp bởi các Tổ chức chứng thực uy tín (**CA – Certificate Authority**), trình duyệt kiểm tra chắc chắn bạn đang nói chuyện đúng với máy chủ thật của tên miền đó chứ không phải máy chủ giả danh.

> [!IMPORTANT]
> **Nguyên tắc an toàn tuyệt đối:** Tuyệt đối **KHÔNG nhập mật khẩu, mã OTP hay thông tin thẻ thanh toán** trên bất kỳ trang web nào bị trình duyệt cảnh báo **"Not Secure" (Không bảo mật — chỉ dùng `http://` hoặc chứng chỉ HTTPS hết hạn/không hợp lệ)**. Đồng thời, khi dùng máy tính công cộng ở phòng máy hay tiệm in ấn, hãy dùng cửa sổ ẩn danh (`Incognito / InPrivate`) để trình duyệt tự xóa sạch `Cookie` đăng nhập ngay khi đóng cửa sổ!

---

## Tóm tắt nhanh tại trạm lặn

- **Internet** là hạ tầng mạng lưới vật lý và giao thức liên mạng toàn cầu; **World Wide Web (WWW)** là dịch vụ không gian tài liệu siêu văn bản (`HTML`) vận hành trên Internet qua giao thức `HTTP/HTTPS`.
- Mọi tương tác Web diễn ra theo chu trình **HTTP Request – Response** với các phương thức chính: **`GET`** (đọc/tải dữ liệu), **`POST`** (gửi dữ liệu tạo mới/đăng nhập trong phần thân kín), **`PUT`** (cập nhật) và **`DELETE`** (xóa).
- Mã trạng thái phản hồi phân nhóm rõ ràng: **`200 OK`** (thành công), **`301`** (chuyển hướng vĩnh viễn), **`403`** (không đủ quyền truy cập), **`404`** (không tìm thấy đường dẫn), **`500`** (lỗi phía máy chủ).
- **Cookie** giúp trình duyệt và máy chủ ghi nhớ phiên đăng nhập, giỏ hàng và tùy chọn cá nhân; còn **HTTPS (TLS)** mã hóa toàn bộ thông điệp và xác thực chứng chỉ số để chống nghe lén trên đường truyền.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Khi bạn điền tên tài khoản và mật khẩu vào biểu mẫu đăng nhập của cổng sinh viên rồi nhấn nút "Đăng nhập", trình duyệt nên sử dụng tổ hợp giao thức và phương thức nào để bảo mật thông tin?
- A. Giao thức `HTTP` với phương thức `GET` để mật khẩu hiện rõ trên thanh địa chỉ URL cho dễ kiểm tra.
- B. Giao thức `HTTPS` với phương thức `POST` để dữ liệu nằm trong phần thân (`Body`) và được mã hóa TLS suốt đường truyền.
- C. Giao thức `HTTP` với phương thức `DELETE`.
- D. Giao thức `DNS` với mã trạng thái `404`.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B. Giao thức `HTTPS` với phương thức `POST` để dữ liệu nằm trong phần thân (`Body`) và được mã hóa TLS suốt đường truyền.**

**Giải thích:** Phương thức `POST` đặt thông tin nhạy cảm vào `Request Body` (không bị lưu lộ liễu vào lịch sử thanh địa chỉ URL như `GET`), kết hợp cùng `HTTPS` mã hóa toàn bộ gói tin qua lớp TLS giúp kẻ nghe lén Wi-Fi không thể đọc trộm mật khẩu.
</details>

### Câu 2: Trong đợt công bố điểm thi học kỳ, bạn bấm vào trang tra cứu điểm thì màn hình hiện thông báo lỗi `500 Internal Server Error` hoặc `503 Service Unavailable`. Điều này có ý nghĩa gì?
- A. Laptop của bạn đã bị hỏng card mạng Wi-Fi.
- B. Bạn gõ sai tên miền của nhà trường.
- C. Yêu cầu của bạn đã tới được máy chủ của trường, nhưng hệ thống máy chủ phía nhà trường đang gặp lỗi xử lý nội bộ hoặc quá tải lưu lượng truy cập.
- D. Tài khoản sinh viên của bạn đã bị khóa vĩnh viễn (`Forbidden`).

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C. Yêu cầu của bạn đã tới được máy chủ của trường, nhưng hệ thống máy chủ phía nhà trường đang gặp lỗi xử lý nội bộ hoặc quá tải lưu lượng truy cập.**

**Giải thích:** Nhóm mã trạng thái đầu **`5xx`** luôn báo hiệu sự cố nằm ở phía **Server** (quá tải kết nối đồng thời, lỗi truy vấn cơ sở dữ liệu hoặc lỗi mã nguồn phía máy chủ), không phải lỗi phần cứng máy cá nhân của người dùng.
</details>

### Câu 3: Vì sao sau khi bạn đóng tab Facebook hoặc cổng LMS rồi mở lại tab mới, trang web vẫn nhận ra tài khoản của bạn mà không bắt gõ lại mật khẩu từ đầu?
- A. Vì trình duyệt đã lưu và gửi kèm dữ liệu phiên đăng nhập thông qua `Cookie` (hoặc bộ nhớ phiên tương đương) trong các `HTTP Request` tiếp theo.
- B. Vì cáp quang biển có khả năng nhận diện khuôn mặt người gõ bàn phím.
- C. Vì địa chỉ vật lý MAC của máy tính chứa sẵn mật khẩu Facebook của bạn.
- D. Vì mã trạng thái `404 Not Found` tự động điền mật khẩu.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: A. Vì trình duyệt đã lưu và gửi kèm dữ liệu phiên đăng nhập thông qua `Cookie` (hoặc bộ nhớ phiên tương đương) trong các `HTTP Request` tiếp theo.**

**Giải thích:** Vì HTTP vốn là giao thức phi trạng thái (`Stateless`), máy chủ dựa vào mã định danh phiên (`Session Token`) lưu trong **Cookie** do trình duyệt tự động gửi kèm ở mỗi yêu cầu mới để duy trì trạng thái đã đăng nhập của người dùng.
</details>

---

📍 **Điều hướng hành trình Vực Tối:** [⬅️ Bài 03: DNS & Giải phẫu URL](./ch3-03-he-thong-phan-giai-ten-mien-dns-va-giai-phau-url.md) | [🛠️ Thử sức TH-NET02: DevTools Network (3.200m)](../practices/TH-NET02.md) | [Tiếp tục lặn xuống 3.500m: Bài 05 – Công cụ chẩn đoán mạng ➡️](./ch3-05-cong-cu-chan-doan-mang-va-kiem-tra-ket-noi.md)
