---
id: ch3-05
chapterId: ch3
order: 5
title: "Dịch vụ Internet, Cloud & Tìm kiếm thông tin học thuật"
shortTitle: "Dịch vụ Internet, Cloud & Tìm kiếm học thuật"
summary: "Các giao thức dịch vụ Internet phổ biến (SMTP/IMAP/POP3, SFTP), mô hình điện toán đám mây IaaS/PaaS/SaaS, nguyên tắc phân quyền chia sẻ Cloud và kỹ năng tìm kiếm học thuật nâng cao với toán tử tìm kiếm."
status: published
badge: Bài học
badgeVariant: info
tags: [Cloud, IaaS, PaaS, SaaS, Email, Tìm kiếm học thuật, Google Scholar]
videoUrl: ""
videoCaption: "Video • Dịch vụ Internet, Cloud & Tìm kiếm thông tin học thuật"
videoDuration: "15:50"
practiceId: TH-NET03
rememberTitle: Ghi nhớ
rememberText: "Phân biệt rõ Email gửi đi (SMTP) và nhận về (IMAP đồng bộ đa thiết bị, POP3 tải về một máy); chia sẻ tài liệu Cloud luôn tuân theo nguyên tắc đặc quyền tối thiểu và tìm kiếm học thuật kết hợp toán tử site:, filetype:, dấu ngoặc kép."
---

# Dịch vụ Internet, Cloud & Tìm kiếm thông tin học thuật

## Mục tiêu bài học

Từ hạ tầng cáp quang ngầm ở **Tầng Vực Tối 1.000–4.000m**, Internet không chỉ phục vụ duyệt web mà còn vận hành hàng loạt dịch vụ thiết yếu cho học tập và nghiên cứu đại học. Sau bài học này, sinh viên có thể:

- Phân biệt các giao thức dịch vụ Internet nền tảng: **Email (SMTP, IMAP, POP3)** và **truyền tệp (FTP, SFTP)**.
- So sánh ba mô hình **Điện toán đám mây (Cloud Computing)**: **IaaS**, **PaaS**, **SaaS** và thiết lập phân quyền chia sẻ tệp an toàn.
- Sử dụng thành thạo các **toán tử tìm kiếm nâng cao** (`"..."`, `site:`, `filetype:`, `-`, `OR`, `intitle:`) để lọc tài liệu chính xác.
- Đánh giá độ tin cậy của nguồn thông tin số và khai thác cơ sở dữ liệu học thuật như **Google Scholar**.

## 1. Các dịch vụ Internet cốt lõi: Email và Truyền tệp

Bên cạnh World Wide Web (HTTP/HTTPS), hai dịch vụ kinh điển giúp sinh viên và kỹ sư trao đổi thông tin hằng ngày là Thư điện tử (Email) và Truyền tệp (File Transfer):

| Dịch vụ | Giao thức | Cổng phổ biến | Vai trò & Đặc điểm nổi bật |
| --- | --- | --- | --- |
| **Gửi Email** | **SMTP** | 25 / 587 (TLS) | Đẩy thư từ phần mềm gửi thư (Mail Client) lên máy chủ thư và chuyển tiếp giữa các máy chủ thư |
| **Nhận Email (Đồng bộ)** | **IMAP** | 143 / 993 (SSL) | **Giữ thư trên máy chủ** và đồng bộ trạng thái (đã đọc, thư mục) trên nhiều thiết bị cùng lúc (laptop + điện thoại) |
| **Nhận Email (Tải về)** | **POP3** | 110 / 995 (SSL) | **Tải thư về máy cục bộ** và mặc định xóa bản sao trên máy chủ — chỉ phù hợp khi đọc thư cố định trên 1 máy |
| **Truyền tệp truyền thống** | **FTP** | 21 (TCP) | Truyền tải tệp tin nhưng **không mã hóa** mật khẩu và dữ liệu (không nên dùng qua Internet công cộng) |
| **Truyền tệp bảo mật** | **SFTP** | 22 (qua SSH) | Truyền tải tệp tin **có mã hóa hoàn toàn** qua đường hầm SSH |

## 2. Điện toán đám mây (Cloud Computing) & Phân quyền chia sẻ tài liệu

**Điện toán đám mây (Cloud Computing)** là mô hình cung cấp tài nguyên tính toán (máy chủ, lưu trữ, cơ sở dữ liệu, phần mềm) theo nhu cầu qua Internet, giúp người dùng không phải tự mua sắm và bảo trì hạ tầng phần cứng vật lý.

### So sánh 3 mô hình dịch vụ Cloud: IaaS, PaaS và SaaS

| Mô hình | Tên đầy đủ | Nhà cung cấp quản lý | Người dùng tự quản lý | Ví dụ thực tế |
| --- | --- | --- | --- | --- |
| **IaaS** | Infrastructure as a Service | Phần cứng máy chủ, lưu trữ, mạng ảo hóa | Hệ điều hành, môi trường chạy, ứng dụng, dữ liệu | Amazon EC2, Google Compute Engine, Azure VM |
| **PaaS** | Platform as a Service | Hạ tầng + Hệ điều hành + Runtime (Python/Node/DB) | Mã nguồn ứng dụng và dữ liệu của mình | Google App Engine, Render, Heroku, Firebase |
| **SaaS** | Software as a Service | Toàn bộ từ phần cứng đến phần mềm hoàn chỉnh | Chỉ sử dụng ứng dụng và quản lý dữ liệu/tài khoản | **Google Drive/Docs**, Microsoft 365, Gmail, Canva |

### Nguyên tắc phân quyền chia sẻ tài liệu trên Cloud (Google Drive / OneDrive)

Khi làm việc nhóm môn CSE122, sinh viên cần áp dụng **nguyên tắc đặc quyền tối thiểu (Least Privilege)** thay vì bật công khai tùy tiện:

- **Người xem (Viewer):** Chỉ đọc và tải xuống (có thể tắt quyền tải/in nếu tài liệu nội bộ); phù hợp khi nộp bài cho giảng viên hoặc gửi tài liệu tham khảo.
- **Người nhận xét (Commenter):** Được đọc và thêm bình luận góp ý nhưng không làm hỏng bố cục gốc; phù hợp khi nhờ bạn cùng nhóm rà soát báo cáo.
- **Người chỉnh sửa (Editor):** Toàn quyền sửa đổi, thêm/xóa nội dung; chỉ cấp cho thành viên trực tiếp đồng soạn thảo bằng địa chỉ email cụ thể, **không bao giờ** đặt chế độ *"Bất kỳ ai có đường liên kết đều có quyền Chỉnh sửa"*.

## 3. Kỹ năng tìm kiếm thông tin học thuật nâng cao

Trên Internet có hàng tỷ trang web với chất lượng rất khác nhau. Để tìm đúng giáo trình, tài liệu PDF chuẩn đại học hoặc văn bản chính thống trong vài giây, hãy kết hợp các **toán tử tìm kiếm (Search Operators)**:

| Toán tử | Cú pháp ví dụ | Tác dụng lọc kết quả |
| --- | --- | --- |
| **Dấu ngoặc kép `""`** | `"chuyển mạch gói"` | Tìm **chính xác cụm từ** theo đúng thứ tự, tránh kết quả tách rời |
| **`site:`** | `site:edu.vn "mô hình TCP/IP"` | Giới hạn kết quả chỉ nằm trong một tên miền hoặc đuôi miền nhất định (`.edu.vn`, `.gov.vn`, `ieee.org`) |
| **`filetype:`** | `"địa chỉ IPv4" filetype:pdf` | Chỉ trả về tệp theo định dạng yêu cầu (`pdf`, `docx`, `pptx`, `xlsx`) |
| **Dấu trừ `-`** | `"mạng máy tính" -quảng -bán` | **Loại trừ** các trang chứa từ khóa nhiễu không mong muốn |
| **`OR`** (viết hoa) | `IPv4 OR IPv6 "subnet mask"` | Trả về kết quả chứa một trong hai thuật ngữ (rất hữu ích với từ đồng nghĩa) |
| **`intitle:`** | `intitle:"tin học đại cương" filetype:pdf` | Chỉ lấy trang có cụm từ xuất hiện ngay trong **tiêu đề** |

### Ví dụ chuỗi truy vấn thực tế cho bài tập nghiên cứu CSE122

```text
site:edu.vn "mô hình TCP/IP" "định tuyến" filetype:pdf -tuyển-sinh
```

Truy vấn trên lọc ngay các giáo trình hoặc bài giảng định dạng PDF từ các trường đại học Việt Nam (`.edu.vn`) nói chính xác về mô hình TCP/IP và định tuyến, đồng thời loại bỏ các bài viết tuyển sinh gây nhiễu.

### Đánh giá độ tin cậy nguồn tin học thuật (Tiêu chí CRAAP)

Trước khi trích dẫn một tài liệu vào báo cáo đại học, hãy kiểm tra nhanh 5 câu hỏi:

1. **Currency (Tính cập nhật):** Tài liệu xuất bản năm nào? Có lỗi thời với công nghệ mạng hiện tại (như Wi-Fi 6, HTTP/3, TLS 1.3) không?
2. **Relevance (Tính liên quan):** Nội dung có trả lời đúng câu hỏi nghiên cứu và phù hợp trình độ đại học không?
3. **Authority (Thẩm quyền tác giả):** Tác giả là giảng viên, chuyên gia hay tổ chức chuẩn hóa (IETF, IEEE, W3C, RFC)? Tên miền có uy tín (`.edu`, `.gov`, tạp chí phản biện) không?
4. **Accuracy (Độ chính xác):** Có số liệu dẫn chứng, tài liệu tham khảo và mã định danh **DOI (Digital Object Identifier)** trên **Google Scholar** không?
5. **Purpose (Mục đích):** Bài viết nhằm giáo dục/nghiên cứu khách quan hay chỉ là bài quảng cáo bán thiết bị?

## Lỗi thường gặp & Cách khắc phục

- **Dùng dấu cách sau dấu hai chấm trong toán tử (`site: edu.vn` thay vì `site:edu.vn`):** Công cụ tìm kiếm sẽ hiểu sai cú pháp và không áp dụng bộ lọc. *Cách khắc phục:* Luôn viết **liền sát** không có khoảng trắng giữa `site:`, `filetype:`, `intitle:` và giá trị phía sau.
- **Mở quyền `Anyone with the link → Editor` khi nộp bài trên Google Drive:** Dẫn tới nguy cơ người lạ sửa hoặc xóa bài, thậm chí lộ dữ liệu cá nhân. *Cách khắc phục:* Chia sẻ trực tiếp qua email giảng viên với quyền **Viewer** hoặc **Commenter**, hoặc khóa chặt liên kết chỉ cho phép xem.
- **Trích dẫn bài viết blog không rõ tác giả hoặc Wikipedia trực tiếp làm nguồn khoa học chính:** Thiếu tính thẩm định học thuật. *Cách khắc phục:* Chỉ dùng Wikipedia để nắm khái niệm ban đầu, sau đó mở phần *References* ở cuối trang hoặc tra cứu bài báo gốc trên **Google Scholar** (`scholar.google.com`).

## Tự kiểm tra nhanh

1. Nếu bạn muốn đọc cùng một hộp thư sinh viên trên cả điện thoại và laptop sao cho thư đã đọc được đồng bộ ở cả hai thiết bị, bạn nên chọn giao thức **IMAP** hay **POP3**?
2. **Google Docs** và **Microsoft 365 Online** thuộc mô hình điện toán đám mây nào trong ba mô hình `IaaS`, `PaaS`, `SaaS`?
3. Hãy viết một câu truy vấn tìm kiếm chỉ trả về tệp trình chiếu **PowerPoint (`.pptx`)** từ các trang thuộc miền **`.edu.vn`** chứa chính xác cụm từ `"địa chỉ IPv6"`.
4. Tại sao giao thức **SFTP** được khuyến nghị thay thế **FTP** khi tải tệp lên máy chủ qua Internet?
