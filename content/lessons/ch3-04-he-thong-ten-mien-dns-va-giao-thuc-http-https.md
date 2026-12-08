---
id: ch3-04
chapterId: ch3
order: 4
title: "Hệ thống tên miền DNS & Giao thức HTTP/HTTPS"
shortTitle: "DNS & Giao thức HTTP/HTTPS"
summary: "Cơ chế phân giải tên miền DNS phân cấp, các loại bản ghi DNS phổ biến, cấu trúc URL, giao thức HTTP/HTTPS với mã hóa TLS và bảng mã trạng thái HTTP 200/301/403/404/500."
status: published
badge: Bài học
badgeVariant: info
tags: [DNS, HTTP, HTTPS, TLS, Status Codes, nslookup, URL]
videoUrl: ""
videoCaption: "Video • Hệ thống tên miền DNS & Giao thức HTTP/HTTPS"
videoDuration: "17:30"
practiceId: TH-NET02
rememberTitle: Ghi nhớ
rememberText: "DNS (cổng 53) dịch tên miền dễ nhớ sang địa chỉ IP; sau đó trình duyệt trao đổi dữ liệu web qua HTTP (cổng 80) hoặc HTTPS mã hóa bằng TLS (cổng 443) với các mã trạng thái 2xx/3xx/4xx/5xx."
---

# Hệ thống tên miền DNS & Giao thức HTTP/HTTPS

## Mục tiêu bài học

Con người nhớ tên miền như `portal.edu.vn` rất dễ, nhưng các Router dưới tầng **Vực Tối 1.000–4.000m** chỉ hiểu những con số IP như `103.28.36.12`. Giữa con người và hạ tầng mạng tồn tại hai trụ cột của Web hiện đại: **DNS** và **HTTP/HTTPS**. Sau bài học này, sinh viên có thể:

- Giải thích vai trò, cấu trúc phân cấp của **Hệ thống tên miền DNS** và luồng phân giải tên miền sang địa chỉ IP.
- Phân biệt các bản ghi DNS phổ biến (`A`, `AAAA`, `CNAME`, `MX`, `TXT`).
- Phân tích cấu trúc đầy đủ của một **URL**, các phương thức HTTP (`GET`, `POST`, `PUT`, `DELETE`) và sự khác biệt giữa **HTTP** và **HTTPS (TLS)**.
- Đọc hiểu chính xác các nhóm **mã trạng thái HTTP** (`200`, `301`, `403`, `404`, `500`) và thực hành tra cứu với lệnh `nslookup`, `curl -I` và DevTools Network.

## 1. Hệ thống tên miền DNS (Domain Name System)

**DNS** được ví như "cuốn danh bạ toàn cầu của Internet", chạy mặc định ở **cổng 53 (UDP cho truy vấn nhanh, TCP cho truyền vùng/gói lớn)** để ánh xạ tên miền sang địa chỉ IP.

### Cấu trúc phân cấp tên miền (đọc từ phải sang trái)

Ví dụ với tên miền đầy đủ `lms.tinhoc.edu.vn.`:

1. **Root Domain (`.`):** Gốc cao nhất do 13 cụm máy chủ gốc quản lý.
2. **TLD — Top-Level Domain (`.vn`, `.com`, `.org`, `.edu`):** Tên miền cấp cao nhất theo quốc gia (ccTLD) hoặc lĩnh vực (gTLD).
3. **Second-Level / Subdomain (`edu.vn` → `tinhoc.edu.vn` → `lms.tinhoc.edu.vn`):** Tên miền tổ chức và tên miền con trỏ tới từng hệ thống cụ thể.

### Quy trình phân giải DNS khi bạn gõ một địa chỉ web

1. Trình duyệt và Hệ điều hành kiểm tra **DNS Cache** cục bộ (và tệp `hosts`).
2. Nếu chưa có, máy gửi truy vấn tới **Recursive DNS Resolver** (thường của ISP hoặc DNS công cộng như Google `8.8.8.8`, Cloudflare `1.1.1.1`).
3. Resolver lần lượt hỏi **Root Server** → **TLD Server** (`.vn`) → **Authoritative Name Server** quản lý tên miền đó để nhận về bản ghi IP chính thức.
4. Resolver lưu tạm kết quả theo thời gian sống (**TTL**) rồi trả IP về cho trình duyệt.

### Các bản ghi DNS quan trọng

| Loại bản ghi | Chức năng | Ví dụ ngắn |
| --- | --- | --- |
| **A** | Ánh xạ tên miền tới địa chỉ **IPv4** (32-bit) | `example.com → 93.184.216.34` |
| **AAAA** | Ánh xạ tên miền tới địa chỉ **IPv6** (128-bit) | `example.com → 2606:2800:220:1:...` |
| **CNAME** | Tạo bí danh (Alias) trỏ một tên miền sang tên miền khác | `www.example.com → example.com` |
| **MX** | Chỉ định máy chủ nhận thư điện tử (Mail Exchange) cho tên miền | `example.com → mail.example.com` |
| **TXT** | Lưu chuỗi văn bản phục vụ xác minh chủ sở hữu tên miền & chống giả mạo email (SPF/DKIM) | `v=spf1 include:_spf.google.com ~all` |

## 2. Cấu trúc URL và Giao thức HTTP / HTTPS

Một địa chỉ tài nguyên web đầy đủ (**URL — Uniform Resource Locator**) có cấu trúc:

```text
https://portal.cse122.edu.vn:443/lessons/ch3-04?lang=vi#dns
└──┬──┘ └─────────┬────────┘└┬─┘└──────┬───────┘└───┬───┘└─┬─┘
Scheme          Host        Port      Path       Query   Fragment
```

**HTTP (HyperText Transfer Protocol)** là giao thức tầng Ứng dụng hoạt động theo mô hình **Request – Response** và có tính chất **phi trạng thái (Stateless)** (mỗi yêu cầu độc lập; để duy trì phiên đăng nhập, web phải dùng **Cookie** hoặc **Token**).

### Các phương thức HTTP phổ biến

- **`GET`:** Lấy dữ liệu từ máy chủ (tải trang HTML, ảnh, tìm kiếm). Không nên chứa mật khẩu trên tham số URL vì lộ trong lịch sử trình duyệt và nhật ký máy chủ.
- **`POST`:** Gửi dữ liệu mới trong phần thân gói tin (**Body**) lên máy chủ (đăng nhập, nộp bài thực hành, gửi biểu mẫu).
- **`PUT` / `PATCH`:** Cập nhật toàn bộ hoặc một phần tài nguyên sẵn có.
- **`DELETE`:** Yêu cầu xóa một tài nguyên trên máy chủ.

### So sánh HTTP và HTTPS

| Tiêu chí | HTTP | HTTPS (HTTP over TLS/SSL) |
| --- | --- | --- |
| **Cổng mặc định (Port)** | **80** (TCP) | **443** (TCP) |
| **Bảo mật dữ liệu truyền** | Truyền **văn bản thuần (Plaintext)** — dễ bị nghe lén (Sniffing) trên Wi-Fi công cộng | **Mã hóa đầu cuối** trên đường truyền bằng giao thức **TLS** |
| **Xác thực máy chủ** | Không có chứng chỉ xác minh | Sử dụng **Chứng chỉ số SSL/TLS** do tổ chức chứng thực uy tín (**CA**) cấp |
| **Tính toàn vẹn** | Dữ liệu có thể bị chèn mã hoặc sửa giữa đường (MITM) | Phát hiện ngay nếu gói tin bị thay đổi trái phép trên đường truyền |

## 3. Bảng mã trạng thái HTTP (HTTP Status Codes) & Thực hành dòng lệnh

Mỗi phản hồi từ máy chủ web đều mang một mã số 3 chữ số chia theo 5 nhóm (`1xx` Thông tin, `2xx` Thành công, `3xx` Chuyển hướng, `4xx` Lỗi phía Client, `5xx` Lỗi phía Server):

| Mã trạng thái | Ý nghĩa chuẩn | Nhóm lỗi | Tình huống thực tế thường gặp |
| --- | --- | --- | --- |
| **200 OK** | Thành công | 2xx | Trình duyệt tải thành công trang web, ảnh hoặc dữ liệu JSON |
| **301 Moved Permanently** | Chuyển hướng vĩnh viễn | 3xx | Tự động chuyển người dùng từ `http://` sang `https://` hoặc đổi tên miền mới |
| **403 Forbidden** | Bị cấm truy cập | 4xx (Client) | Đã hiểu yêu cầu nhưng người dùng **không có quyền** xem tài nguyên (ví dụ truy cập trang quản trị) |
| **404 Not Found** | Không tìm thấy tài nguyên | 4xx (Client) | Gõ sai đường dẫn URL hoặc bài viết đã bị xóa khỏi máy chủ |
| **500 Internal Server Error** | Lỗi nội bộ máy chủ | 5xx (Server) | Mã nguồn backend bị ngoại lệ hoặc kết nối cơ sở dữ liệu phía máy chủ bị sập |

### Ví dụ tra cứu DNS và kiểm tra tiêu đề HTTP bằng dòng lệnh

```powershell
# 1. Phân giải tên miền bằng máy chủ DNS mặc định hoặc qua Google DNS 8.8.8.8
nslookup google.com
nslookup -type=MX gmail.com 8.8.8.8

# 2. Xem nhanh mã trạng thái HTTP và Response Headers (không tải toàn bộ nội dung trang)
curl.exe -I https://www.wikipedia.org
```

Ví dụ phần đầu phản hồi từ `curl.exe -I`:

```text
HTTP/2 200
content-type: text/html; charset=utf-8
server: mw-web.eqiad
strict-transport-security: max-age=106384710; includeSubDomains; preload
```

## Lỗi thường gặp & Cách khắc phục

- **Nhầm lỗi `404` với lỗi `500` hoặc `403`:** Sinh viên thường nói "máy chủ bị lỗi" khi thấy `404`. *Cách khắc phục:* Nhớ quy tắc **4xx là lỗi phía yêu cầu/quyền của Client** (`403` cấm quyền, `404` sai đường dẫn), còn **5xx mới là lỗi phía Server** (`500`, `502`, `503`).
- **Tưởng biểu tượng ổ khóa HTTPS đồng nghĩa trang web hoàn toàn đáng tin cậy:** Kẻ lừa đảo (Phishing) vẫn có thể xin chứng chỉ TLS miễn phí cho tên miền giả mạo (như `nganhang-giamao.com`). *Cách khắc phục:* HTTPS chỉ bảo vệ **đường truyền không bị nghe lén**; người dùng vẫn phải kiểm tra chính xác **tên miền gốc** trên thanh địa chỉ.
- **Vào web báo `DNS_PROBE_FINISHED_NXDOMAIN` nhưng vẫn `ping 8.8.8.8` được:** Đường truyền Internet vẫn thông nhưng máy chủ DNS đang gặp sự cố hoặc tên miền viết sai. *Cách khắc phục:* Kiểm tra lại chính tả URL, chạy `ipconfig /flushdns` hoặc đổi DNS sang `8.8.8.8` / `1.1.1.1`.

## Tự kiểm tra nhanh

1. Bản ghi DNS nào dùng để ánh xạ tên miền tới địa chỉ **IPv4**, và bản ghi nào dùng để khai báo máy chủ nhận **Email**?
2. Giao thức **HTTPS** mặc định hoạt động trên cổng số mấy và sử dụng lớp giao thức nào để mã hóa dữ liệu?
3. Khi sinh viên truy cập một đường dẫn bị gõ sai ký tự cuối và nhận mã **404**, lỗi này thuộc nhóm phía Client hay phía Server?
4. Trong tab **Network** của Chrome/Edge DevTools, nếu một yêu cầu trả về mã **301**, trình duyệt sẽ thực hiện hành động gì tiếp theo?
