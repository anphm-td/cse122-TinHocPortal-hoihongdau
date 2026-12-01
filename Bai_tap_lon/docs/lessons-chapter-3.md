# GIÁO ÁN & NỘI DUNG BÀI GIẢNG CHƯƠNG 3 – TIN HỌC ĐẠI CƯƠNG (CSE122)

- **Hệ thống:** TinHocPortal – Chủ đề *Khám phá 5 Tầng Đại Dương*
- **Chương 3:** Mạng máy tính & Internet
- **Tầng đại dương:** 🌌 **Tầng Nửa Đêm (Midnight Zone: `1.000m – 4.000m`)**
- **Trùm cuối tầng:** 🐡 **Cá Cần Câu Vực Sâu (Deep-sea Anglerfish)** — *chiếc đèn phát quang sinh học tượng trưng cho luồng tín hiệu kết nối xuyên bóng tối*
- **Tổng thời lượng:** 5 bài giảng + 1 Trận Đấu Boss (20 câu, `> 40%` qua Chương 4)

---

## BÀI 1 (`C3-B1` • `1.000m – 1.600m` • 12 phút)
### Khái niệm Mạng máy tính & Phân loại mạng (LAN, MAN, WAN)

#### 1. Mục tiêu bài học
- Hiểu mạng máy tính là gì và lợi ích của việc kết nối mạng (chia sẻ tài nguyên, truyền dữ liệu, làm việc nhóm).
- Phân biệt chính xác 3 loại mạng theo phạm vi địa lý: **LAN**, **MAN**, **WAN**.

#### 2. Nội dung lý thuyết trọng tâm
| Loại mạng | Tên đầy đủ | Phạm vi hoạt động | Ví dụ thực tế |
| :--- | :--- | :--- | :--- |
| **LAN** | Local Area Network | Nhỏ (1 phòng máy, 1 tòa nhà, hộ gia đình) | Mạng Wi-Fi trong nhà, phòng thực hành trường |
| **MAN** | Metropolitan Area Network | Vừa (trong phạm vi 1 thành phố) | Hệ thống mạng kết nối các cơ sở trường đại học trong thành phố |
| **WAN** | Wide Area Network | Rộng (liên tỉnh, quốc gia, toàn cầu) | Mạng **Internet** toàn cầu, mạng ngân hàng xuyên quốc gia |

#### 3. Thiết bị mạng cơ bản
- **Router (Bộ định tuyến):** Dẫn đường (định tuyến) gói tin giữa mạng nội bộ (LAN) với mạng Internet bên ngoài.
- **Switch (Bộ chuyển mạch):** Kết nối nhiều máy tính trong cùng mạng LAN bằng cáp mạng.
- **Access Point (Điểm phát Wi-Fi):** Phát sóng không dây cho laptop và điện thoại.

---

## BÀI 2 (`C3-B2` • `1.600m – 2.200m` • 12 phút)
### Địa chỉ IP, Tên miền (Domain) & Hệ thống phân giải DNS

#### 1. Mục tiêu bài học
- Hiểu vai trò của **Địa chỉ IP** (ví như *số nhà* của mỗi thiết bị trên mạng).
- Hiểu cách **DNS** dịch tên miền dễ nhớ (`tlu.edu.vn`) thành địa chỉ IP để trình duyệt kết nối được tới máy chủ.

#### 2. Nội dung lý thuyết trọng tâm
1. **Địa chỉ IP (`IPv4` vs `IPv6`):**
   - `IPv4`: Gồm 4 nhóm số từ `0–255` cách nhau bởi dấu chấm (VD: `192.168.1.10`). Do thiết bị quá nhiều nên IPv4 đang cạn kiệt.
   - `IPv6`: Ra đời để thay thế với không gian địa chỉ gần như vô hạn (VD: `2001:0db8::1`).
2. **Hệ thống DNS (Domain Name System):**
   - Ví như **danh bạ điện thoại của Internet**: Con người nhớ tên `google.com`, máy tính gọi bằng số IP `142.250.xxx.xxx` → máy chủ DNS làm nhiệm vụ tra cứu và chuyển đổi tự động trong tích tắc.
3. **Cấu trúc tên miền:** `.edu.vn` (giáo dục Việt Nam), `.gov.vn` (cơ quan nhà nước), `.com` (thương mại), `.org` (tổ chức).

#### 3. Thực hành ngắn 3 phút
- Mở hộp thoại `Win + R` → gõ `cmd` → nhập lệnh `ipconfig` để xem địa chỉ IPv4 máy mình và `ping google.com` để kiểm tra kết nối mạng.

---

## BÀI 3 (`C3-B3` • `2.200m – 2.800m` • 12 phút)
### Web, URL & Giao thức truyền tải (HTTP, HTTPS, FTP, SMTP)

#### 1. Mục tiêu bài học
- Đọc hiểu cấu trúc một đường dẫn **URL** hoàn chỉnh.
- Phân biệt **HTTP** và **HTTPS** (tại sao không bao giờ nhập mật khẩu ở trang không có HTTPS).

#### 2. Nội dung lý thuyết trọng tâm
1. **Cấu trúc URL:** `https://portal.tlu.edu.vn/courses/cse122`
   - `https://`: Giao thức (Protocol)
   - `portal.tlu.edu.vn`: Tên miền (Domain)
   - `/courses/cse122`: Đường dẫn tài nguyên (Path)
2. **Các giao thức Internet hay thi:**
   - **HTTP:** Truyền tải trang web dạng văn bản thuần (không mã hóa).
   - **HTTPS:** Phiên bản an toàn của HTTP, sử dụng **SSL/TLS để mã hóa dữ liệu** chống nghe lén (có biểu tượng ổ khóa trên trình duyệt).
   - **FTP:** Truyền tải tệp tin lên/xuống máy chủ.
   - **SMTP / IMAP / POP3:** Gửi (`SMTP`) và nhận (`IMAP/POP3`) thư điện tử (Email).

---

## BÀI 4 (`C3-B4` • `2.800m – 3.400m` • 12 phút)
### Kỹ năng tìm kiếm thông tin học thuật & Đánh giá nguồn tin

#### 1. Mục tiêu bài học
- Sử dụng thành thạo toán tử tìm kiếm Google để tìm tài liệu học tập chính xác trong vài giây.
- Biết kiểm chứng độ tin cậy của thông tin trên Internet (tránh tin giả).

#### 2. Nội dung lý thuyết trọng tâm
| Toán tử tìm kiếm | Công dụng | Ví dụ thực tế |
| :--- | :--- | :--- |
| `"cụm từ"` | Tìm chính xác nguyên văn cụm từ | `"Tin học đại cương CSE122"` |
| `filetype:pdf` | Chỉ tìm đúng định dạng tệp (PDF, DOCX, PPTX) | `giáo trình excel filetype:pdf` |
| `site:edu.vn` | Chỉ tìm trong các trang giáo dục uy tín | `thuật toán flowchart site:edu.vn` |
| `-từ_khóa` | Loại bỏ kết quả chứa từ không mong muốn | `hàm VLOOKUP -quảng_cáo` |

---

## BÀI 5 (`C3-B5` • `3.400m – 4.000m` • 12 phút)
### Điện toán đám mây (Cloud), Email chuyên nghiệp & Chuẩn bị Đấu Boss Chương 3

#### 1. Mục tiêu bài học
- Hiểu lợi ích của lưu trữ đám mây (Google Drive, OneDrive, GitHub) trong làm việc nhóm đại học.
- Viết được 1 email gửi giảng viên chuẩn mực (tiêu đề rõ ràng, có lời chào, đính kèm file đúng tên, chữ ký).

#### 2. Quy tắc phân quyền chia sẻ Cloud cho bài tập lớn
- **Viewer (Người xem):** Dùng khi nộp bài cho giảng viên xem/chấm (như link Figma Mốc 1!).
- **Commenter (Người nhận xét):** Dùng khi nhờ bạn bè góp ý.
- **Editor (Người chỉnh sửa):** Chỉ cấp cho thành viên cùng nhóm.

#### 3. Tổng kết Chương 3 & Thể lệ Đấu Boss
- **Trùm cuối:** 🐡 **Cá Cần Câu Vực Sâu (Anglerfish)** — Tầng Nửa Đêm (`1.000m – 4.000m`).
- **Điều kiện qua Chương 4:** Đạt **> 40%** (`≥ 9/20` câu) theo thang 4 bậc (*Xuất sắc, Hoàn hảo, Tốt, Hoàn thành*).
