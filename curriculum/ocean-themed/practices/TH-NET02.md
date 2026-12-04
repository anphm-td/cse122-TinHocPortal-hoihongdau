---
id: TH-NET02
chapterId: ch3
lessonId: ch3-04
title: "Quan sát HTTP Request & Response với trình duyệt DevTools"
oceanLayer: "TẦNG 3 • VỰC TỐI"
depth: "3.200m"
duration: "40 phút"
difficulty: "Trung bình"
relatedLessons: ["ch3-03", "ch3-04"]
type: "bai-thuc-hanh"
---

# Thực hành TH-NET02: Quan sát HTTP Request & Response với trình duyệt DevTools

⏱️ **Thời lượng:** 40 phút | 🌊 **Độ sâu nhiệm vụ:** 3.200m | 🛠️ **Công cụ:** Chrome / Edge DevTools (Phím F12 – Thẻ Network) | 🔗 **Bài học liên quan:** [Bài 03](../lessons/ch3-03-he-thong-phan-giai-ten-mien-dns-va-giai-phau-url.md), [Bài 04](../lessons/ch3-04-world-wide-web-va-giao-thuc-http-https.md)

---

## Bối cảnh nhiệm vụ đại dương

Ở độ sâu `3.200m` của **Tầng Vực Tối**, mọi cuộc trao đổi dữ liệu giữa khoang điều khiển tàu lặn và cổng dữ liệu trên tàu mẹ đều được ghi âm tự động vào một thiết bị gọi là **"Hộp đen giao thức"**. Ít ai biết rằng ngay bên trong trình duyệt Google Chrome, Microsoft Edge hay Firefox mà bạn dùng hàng ngày cũng ẩn giấu một "hộp đen" chuyên nghiệp như vậy mang tên **Developer Tools (`DevTools`)**! Trong nhiệm vụ này, bạn sẽ bật nắp hộp đen thẻ **Network**, trực tiếp tận mắt nhìn thấy hàng chục gói `HTTP Request` và `HTTP Response` bay qua lại khi mở một trang web, mổ xẻ các dòng `Headers`, bóc tách mã trạng thái `200`, `301`, `404` và kiểm tra chứng chỉ mã hóa `HTTPS/TLS` ngoài đời thực.

---

## Mục tiêu thực hành

Sau khi hoàn thành bài thực hành này, người học có năng lực:

1. Mở và cấu hình thành thạo bảng điều khiển **Network** trong bộ công cụ nhà phát triển (**Chrome / Edge DevTools**) với chế độ `Preserve log` và `Disable cache`.
2. Đọc và trích xuất được các thông tin cốt lõi của một giao dịch Web trong mục **Headers**: `Request URL`, `Request Method`, `Status Code`, `Remote Address`, `Content-Type` và `User-Agent`.
3. Thực nghiệm và quan sát trực tiếp sự khác biệt giữa mã thành công **`200 OK`**, mã chuyển hướng tự động **`301 / 307`** (từ `http` sang `https`) và mã không tìm thấy tài nguyên **`404 Not Found`**.
4. Phân tích biểu đồ thác nước thời gian tải tài nguyên (**Waterfall**) và kiểm tra tính hợp lệ của **Chứng chỉ số bảo mật HTTPS (TLS Certificate)**.

---

## Dữ liệu & Chuẩn bị đầu vào

### 1. Trình duyệt và các URL thực nghiệm chuẩn quốc tế
- **Trình duyệt khuyến nghị**: **Google Chrome** hoặc **Microsoft Edge** (cả hai đều dùng chung nhân Chromium nên giao diện DevTools giống nhau 99%).
- **Ba đường dẫn mẫu an toàn phục vụ giải mã hộp đen**:
  1. Trang chuẩn tối giản của tổ chức IANA: `https://example.com` (chỉ có 1 tài liệu HTML gọn nhẹ, cực dễ quan sát cho lần đầu tiên!).
  2. Thử nghiệm chuyển hướng từ không mã hóa sang mã hóa: `http://wikipedia.org`
  3. Thử nghiệm đường dẫn không tồn tại để bắt mã `404`: `https://vi.wikipedia.org/wiki/Trang_Khong_Ton_Tai_CSE122_Abyss`

### 2. Mẫu Hồ sơ Giải mã Hộp đen Giao thức Web (Sao chép để điền kết quả)
Hãy tạo tệp `CSE122_TH-NET02_<MSSV>_BaoCaoDevTools.md` (hoặc `.docx`) theo khung chuẩn dưới đây:

```markdown
# HỒ SƠ GIẢI MÃ HỘP ĐEN HTTP/HTTPS (TH-NET02)
- Họ và tên: ................................. | MSSV: ...................
- Trình duyệt sử dụng: ....................... | Hệ điều hành: ...........

## Nhiệm vụ 1: Giải phẫu gói tin chuẩn tại https://example.com
- Request URL: ............................................................
- Request Method: ................... | Status Code: ......................
- Remote Address (IP:Port máy chủ): .......................................
- Response Header `content-type`: .........................................
- Request Header `user-agent`: ............................................

## Nhiệm vụ 2: Đối chứng chuỗi chuyển hướng & mã lỗi (3xx, 200, 404)
| Kịch bản thử nghiệm | URL nhập vào thanh địa chỉ | Mã Status đầu tiên bắt được | Mã Status đích cuối cùng | Giải thích ngắn gọn hiện tượng |
| :--- | :--- | :---: | :---: | :--- |
| Chuyển hướng bảo mật | `http://wikipedia.org` | ....... | ....... | .............................. |
| Đường dẫn không tồn tại | `https://vi.wikipedia.org/wiki/Trang_Khong_Ton_Tai_CSE122_Abyss` | ....... | ....... | .............................. |

## Nhiệm vụ 3: Thống kê tài nguyên & Biểu đồ Waterfall trên Wikipedia
- Trang kiểm tra: `https://vi.wikipedia.org/wiki/Internet`
- Tổng số lượng requests (góc dưới trái DevTools): ............ requests
- Tổng dung lượng truyền tải qua mạng (transferred): .......... KB / MB
- Tài nguyên ảnh có kích thước lớn nhất tên là: .............. (Loại: .....)

## Nhiệm vụ 4: Kiểm định chứng chỉ bảo mật HTTPS / TLS
- Tên miền kiểm tra: `vi.wikipedia.org`
- Tổ chức cấp chứng chỉ (Issued By / Organization): .......................
- Ngày hết hạn chứng chỉ (Expires On): ....................................
```

---

## Hướng dẫn thực hiện từng bước

```mermaid
flowchart LR
    B1["Bước 1: Mở DevTools (F12) & Bắt gói tin đầu tiên tại example.com"] --> B2["Bước 2: Bắt quả tang mã chuyển hướng 301/307 & lỗi 404"]
    B2 --> B3["Bước 3: Lọc tài nguyên Ảnh/CSS/JS & đọc biểu đồ Waterfall"]
    B3 --> B4["Bước 4: Kiểm định chứng chỉ bảo mật HTTPS/TLS"]
```

### Bước 1: Mở "Hộp đen" DevTools và giải phẫu gói tin đầu tiên (10 phút)

1. Mở một cửa sổ trình duyệt Chrome hoặc Edge mới (khuyên dùng **Cửa sổ ẩn danh `Ctrl + Shift + N`** để các tiện ích mở rộng như chặn quảng cáo không làm nhiễu danh sách gói tin).
2. Nhấn phím **`F12`** (hoặc tổ hợp `Ctrl + Shift + I`, hoặc nhấp chuột phải vào vùng trống bất kỳ chọn **Inspect / Kiểm tra**).
3. Trên thanh menu ngang của khung DevTools vừa hiện ra, nhấp chọn thẻ **`Network` (Mạng)**.
4. **Thiết lập 2 ô đánh dấu quan trọng trên thanh công cụ thẻ Network**:
   - Đánh dấu chọn **`Disable cache`** (Tắt bộ nhớ đệm): Buộc trình duyệt tải mới hoàn toàn từ máy chủ thay vì lấy bản cũ trong ổ cứng, giúp bạn thấy đúng mã `200 OK`.
   - Đánh dấu chọn **`Preserve log`** (Giữ lại nhật ký): Không xóa danh sách gói tin cũ khi trang web tự động chuyển hướng sang URL khác!

> [!IMPORTANT]
> Thẻ **Network** chỉ bắt đầu ghi hình các gói tin **kể từ thời điểm bạn mở nó lên**. Vì vậy, nếu bạn mở trang web trước rồi mới bấm `F12`, bảng Network sẽ trống trơn — lúc đó chỉ cần nhấn **`F5` (Reload)** để tải lại trang là toàn bộ gói tin sẽ hiện ra ngay!

5. Giữ nguyên khung Network đang mở, gõ `https://example.com` vào thanh địa chỉ trình duyệt rồi nhấn `Enter`.
6. Nhấp chuột vào dòng đầu tiên tên là **`example.com`** trong bảng danh sách Network, một khung chi tiết sẽ mở ra bên phải gồm các thẻ con (`Headers`, `Preview`, `Response`, `Timing`):
   - Tại thẻ **`Headers`** → mục **General**: Đọc và ghi chép `Request URL`, `Request Method` (`GET`), `Status Code` (`200`), và `Remote Address` (chú ý phần đuôi `:443` ở cuối địa chỉ IP — chính là cổng chuẩn của `HTTPS` mà bạn đã học ở Bài 03!).
   - Cuộn xuống mục **Response Headers**: Tìm dòng `content-type` (sẽ thấy `text/html...`).
   - Cuộn xuống mục **Request Headers**: Tìm dòng `user-agent` (thông tin trình duyệt và hệ điều hành máy bạn tự giới thiệu với Server).
   - Chuyển sang thẻ con **`Response`**: Bạn sẽ thấy nguyên văn mã nguồn `<!doctype html>...` mà máy chủ gửi về!
7. Điền thông tin vào **Nhiệm vụ 1** trong hồ sơ và chụp ảnh màn hình **`TH-NET02_Buoc1_ExampleHeaders.png`**.

---

### Bước 2: Bắt tận tay chuỗi chuyển hướng `http → https` và mã lỗi `404` (10 phút)

1. Nhấn biểu tượng **Clear network log** (`🚫` – hình tròn gạch chéo ở góc trên bên trái thẻ Network) để làm sạch màn hình ghi. Đảm bảo ô **`Preserve log` vẫn đang được tích chọn**.
2. **Thí nghiệm A – Xem cơ chế tự động nâng cấp bảo mật**:
   - Nhập cố tình giao thức không mã hóa `http://wikipedia.org` (không có chữ `s`) vào thanh địa chỉ và nhấn `Enter`.
   - Quan sát 2–3 dòng đầu tiên xuất hiện trong bảng Network: Bạn sẽ thấy dòng đầu tiên có cột **Status** báo mã **`301`** hoặc **`307`** (chuyển hướng từ `http://` sang `https://www.wikipedia.org/`), và dòng tiếp theo mới đạt mã **`200`**! Nhấp vào dòng `301/307` và tìm dòng `location:` trong *Response Headers* để thấy địa chỉ mới mà Server chỉ đường cho trình duyệt nhảy tới.
3. **Thí nghiệm B – Quan sát phản hồi `404 Not Found` thực tế**:
   - Xóa log cũ (`🚫`), sau đó dán đường dẫn không tồn tại sau vào thanh địa chỉ:
     `https://vi.wikipedia.org/wiki/Trang_Khong_Ton_Tai_CSE122_Abyss`
   - Quan sát dòng tài liệu đầu tiên được tô đỏ trong bảng Network với cột **Status** hiện rõ con số **`404`**. Dù báo mã `404`, khi bấm sang tab `Preview`, bạn vẫn thấy máy chủ Wikipedia trả về một trang giao diện HTML thông báo rất lịch sự rằng *"Wikipedia hiện chưa có bài viết với tên này"*.
4. Điền bảng kết quả vào **Nhiệm vụ 2** và chụp ảnh màn hình **`TH-NET02_Buoc2_StatusCodes.png`**.

---

### Bước 3: Phân loại tài nguyên trang web phức tạp và đọc biểu đồ thác nước `Waterfall` (10 phút)

Một trang web thực tế không chỉ tải 1 tệp duy nhất mà gồm hàng chục mảnh ghép tải song song:

1. Xóa log cũ (`🚫`), truy cập vào bài viết `https://vi.wikipedia.org/wiki/Internet`.
2. Nhìn xuống **thanh trạng thái dưới cùng** của khung Network: Ghi nhận tổng số lượng yêu cầu (`... requests`), dung lượng truyền qua mạng (`... transferred`) và tổng thời gian hoàn tất.
3. Trên thanh bộ lọc loại tệp (nằm ngay dưới thanh công cụ Network: `All`, `Fetch/XHR`, `Doc`, `CSS`, `JS`, `Font`, `Img`...):
   - Bấm thử vào **`Doc`**: Chỉ hiện khung xương văn bản HTML chính.
   - Bấm vào **`CSS`** và **`JS`**: Hiện các tệp định dạng giao diện và mã kịch bản tương tác.
   - Bấm vào **`Img`**: Hiện toàn bộ các bức ảnh minh họa trên trang! Nhấp vào tiêu đề cột **`Size`** để sắp xếp giảm dần và tìm xem bức ảnh nào nặng nhất (chú ý cột `Type` thường là `webp`, `png` hoặc `svg+xml`).
4. Bấm lại bộ lọc **`All`**, sau đó di chuột lên một thanh màu ngang ở cột **`Waterfall`** phía bên phải hoặc bấm sang thẻ con **`Timing`** của dòng đầu tiên để quan sát thời gian phân bổ cho từng công đoạn: *DNS Lookup (tra tên miền) → Initial connection & SSL (bắt tay TCP + mã hóa TLS) → Waiting for server response (TTFB) → Content Download*.

> [!TIP]
> Trong biểu đồ **Timing / Waterfall**, dải màu tím mang tên **`SSL`** chính là khoảng thời gian vài chục mili-giây mà trình duyệt và máy chủ thực hiện nghi thức trao đổi khóa mật mã `TLS` trước khi truyền dữ liệu an toàn!

5. Hoàn thiện **Nhiệm vụ 3** trong hồ sơ và chụp ảnh màn hình **`TH-NET02_Buoc3_Waterfall.png`**.

---

### Bước 4: Kiểm định Chứng chỉ số bảo mật HTTPS / TLS (10 phút)

Làm sao trình duyệt biết chắc chắn trang `vi.wikipedia.org` là Wikipedia thật chứ không phải máy chủ giả mạo? Hãy tự tay mở giấy chứng nhận số của trang web:

1. Trên thanh địa chỉ trình duyệt (đang mở `https://vi.wikipedia.org/wiki/Internet`), nhấp chuột vào **biểu tượng Tùy chọn trang / Ổ khóa** nằm ngay bên trái dòng chữ `vi.wikipedia.org`.
2. Chọn mục **`Connection is secure` (Kết nối an toàn)** → nhấp tiếp vào **`Certificate is valid` (Chứng chỉ hợp lệ)** (biểu tượng hình tấm bằng chứng nhận nhỏ).
3. Một cửa sổ **Certificate Viewer** bật lên, tại thẻ **General (Chung)**:
   - Xem mục **Issued To (Cấp cho)**: Khớp với tên miền `*.wikipedia.org`.
   - Xem mục **Issued By (Cấp bởi)**: Ghi lại tên Tổ chức chứng thực quốc tế (**CA**, ví dụ *Let's Encrypt* hoặc *DigiCert*).
   - Xem mục **Validity Period (Thời hạn hiệu lực)**: Ghi lại ngày cấp và ngày hết hạn (`Expires On`).
4. Điền thông tin vào **Nhiệm vụ 4** và chụp ảnh cửa sổ chứng chỉ lưu thành **`TH-NET02_Buoc4_Certificate.png`**.

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

### 1. Bảng chấm điểm nghiệm thu (Thang điểm 10)

| Hạng mục đánh giá | Yêu cầu chi tiết cần đạt | Điểm tối đa |
| :--- | :--- | :---: |
| **1. Giải phẫu gói tin chuẩn (Bước 1)** | Trích xuất chính xác `URL`, `Method`, `Status 200`, `Remote Address (:443)`, `Content-Type` và `User-Agent` tại `example.com` kèm ảnh chụp thẻ Headers rõ nét. | **2.5 điểm** |
| **2. Thực nghiệm mã trạng thái `3xx` & `404` (Bước 2)** | Bật `Preserve log` bắt được dòng chuyển hướng `301/307` từ `http` sang `https` và bắt được dòng lỗi `404 Not Found` kèm giải thích đúng bản chất từng mã. | **3.0 điểm** |
| **3. Phân tích tài nguyên & Waterfall (Bước 3)** | Ghi đúng tổng số requests, dung lượng truyền tải, lọc được tệp ảnh lớn nhất trong mục `Img` và chụp rõ biểu đồ `Waterfall / Timing`. | **2.5 điểm** |
| **4. Kiểm tra chứng chỉ HTTPS/TLS (Bước 4)** | Mở được cửa sổ `Certificate Viewer`, ghi chính xác tổ chức cấp phát (`Issued By`) và ngày hết hạn hiệu lực của chứng chỉ. | **2.0 điểm** |
| **TỔNG CỘNG** | **Hoàn thành xuất sắc nhiệm vụ Giải mã Hộp đen Giao thức Web** | **10.0 điểm** |

### 2. Quy cách nộp minh chứng
- Đóng gói hồ sơ báo cáo kèm 4 ảnh chụp màn hình vào 01 tệp duy nhất đặt tên: `CSE122_TH-NET02_<MSSV>_<HoTenKhongDau>.pdf` (hoặc `.md`) và tải lên mục nộp bài Thực hành `TH-NET02` trên hệ thống TinHocPortal.

---

## Thử thách lặn sâu hơn (Nâng cao)

1. **Giả lập đường truyền tàu ngầm băng thông hẹp (`Network Throttling`)**: Ngay trên thanh công cụ thẻ Network (cạnh ô `Disable cache`), có menu thả xuống mặc định ghi **`No throttling`**. Hãy thử đổi sang **`Slow 4G` hoặc `3G`** rồi bấm `F5` tải lại trang Wikipedia! Quan sát xem tổng thời gian tải trang tăng từ vài trăm mili-giây lên bao nhiêu giây và các bức ảnh xuất hiện tuần tự như thế nào. *(Nhớ chỉnh lại về `No throttling` sau khi thử xong nhé!)*
2. **So sánh hiệu quả của Bộ nhớ đệm (`Cache`)**: Bỏ tích ô `Disable cache` rồi nhấn `F5` tải lại trang Wikipedia lần thứ hai. Hãy quan sát cột `Size`: bạn sẽ thấy hàng loạt dòng hiện chữ `(memory cache)` hoặc `(disk cache)` và dung lượng truyền tải qua mạng giảm đi tới `80–90%`!

---

📍 **Điều hướng nhiệm vụ:** [⬅️ TH-NET01: Cấu hình IP & Chẩn đoán mạng](./TH-NET01.md) | [Ôn lại Bài 04: HTTP/HTTPS](../lessons/ch3-04-world-wide-web-va-giao-thuc-http-https.md) | [Nhiệm vụ cuối Chương 3: TH-NET03 – Tìm kiếm học thuật & Đám mây (4.000m) ➡️](./TH-NET03.md)
