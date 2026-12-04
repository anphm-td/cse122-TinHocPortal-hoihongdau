---
id: TH-NET02
chapterId: ch3
lessonId: ch3-04
title: "Quan sát HTTP Request & Response với trình duyệt DevTools"
software: "Chrome / Edge DevTools (F12 - Network)"
status: published
estimatedMinutes: 40
difficulty: "Trung bình"
relatedLessons: ["ch3-03", "ch3-04"]
type: practice
---

# Thực hành TH-NET02: Quan sát HTTP Request & Response với trình duyệt DevTools

⏱️ **Thời lượng:** 40 phút | 🛠️ **Công cụ:** Chrome / Edge DevTools (Phím F12 – Thẻ Network) | 🔗 **Bài học liên quan:** [Bài 03](../lessons/ch3-03-he-thong-phan-giai-ten-mien-dns-va-giai-phau-url.md), [Bài 04](../lessons/ch3-04-world-wide-web-va-giao-thuc-http-https.md)

---

## Bối cảnh ứng dụng thực tế

Mỗi khi mở một trang web trên trình duyệt Google Chrome hay Microsoft Edge, hàng chục gói yêu cầu (`HTTP Request`) và phản hồi (`HTTP Response`) âm thầm trao đổi giữa máy khách và máy chủ. Bộ công cụ nhà phát triển tích hợp sẵn **Developer Tools (`DevTools`)** giúp bạn quan sát trực tiếp toàn bộ quá trình này. Trong bài thực hành này, bạn sẽ dùng thẻ **Network** để phân tích các trường `Headers`, đối chứng mã trạng thái `200`, `301/307`, `404`, đọc biểu đồ thời gian tải (`Waterfall`) và kiểm định chứng chỉ bảo mật `HTTPS/TLS`.

---

## Mục tiêu thực hành

1. Mở và cấu hình thành thạo bảng điều khiển **Network** trong **Chrome / Edge DevTools** với chế độ `Preserve log` và `Disable cache`.
2. Trích xuất được các thông tin cốt lõi của giao dịch Web trong mục **Headers**: `Request URL`, `Request Method`, `Status Code`, `Remote Address`, `Content-Type` và `User-Agent`.
3. Thực nghiệm và phân biệt rõ mã thành công **`200 OK`**, mã chuyển hướng **`301 / 307`** (từ `http` sang `https`) và mã không tìm thấy tài nguyên **`404 Not Found`**.
4. Phân tích biểu đồ thác nước (**Waterfall / Timing**) và kiểm tra tính hợp lệ của **Chứng chỉ số bảo mật HTTPS (TLS Certificate)**.

---

## Dữ liệu & Chuẩn bị đầu vào

### 1. Trình duyệt và các URL thực nghiệm chuẩn
- **Trình duyệt khuyến nghị:** **Google Chrome** hoặc **Microsoft Edge**.
- **Ba đường dẫn mẫu an toàn:**
  1. Trang chuẩn tối giản của IANA: `https://example.com`
  2. Kiểm tra tự động chuyển hướng sang HTTPS: `http://wikipedia.org`
  3. Kiểm tra mã lỗi không tìm thấy `404`: `https://vi.wikipedia.org/wiki/Trang_Khong_Ton_Tai_CSE122_Lab`

### 2. Mẫu Báo cáo Phân tích Giao thức HTTP/HTTPS
Tạo tệp `CSE122_TH-NET02_<MSSV>_BaoCaoDevTools.md` (hoặc `.docx`) theo khung sau:

```markdown
# BÁO CÁO PHÂN TÍCH GIAO THỨC HTTP/HTTPS (TH-NET02)
- Họ và tên: ................................. | MSSV: ...................
- Trình duyệt sử dụng: ....................... | Hệ điều hành: ...........

## Phần 1: Phân tích gói tin chuẩn tại https://example.com
- Request URL: ............................................................
- Request Method: ................... | Status Code: ......................
- Remote Address (IP:Port máy chủ): .......................................
- Response Header `content-type`: .........................................
- Request Header `user-agent`: ............................................

## Phần 2: Đối chứng chuỗi chuyển hướng & mã lỗi (3xx, 200, 404)
| Kịch bản thử nghiệm | URL nhập vào thanh địa chỉ | Mã Status đầu tiên | Mã Status cuối cùng | Giải thích ngắn gọn hiện tượng |
| :--- | :--- | :---: | :---: | :--- |
| Chuyển hướng bảo mật | `http://wikipedia.org` | ....... | ....... | .............................. |
| Đường dẫn không tồn tại | `https://vi.wikipedia.org/wiki/Trang_Khong_Ton_Tai_CSE122_Lab` | ....... | ....... | .............................. |

## Phần 3: Thống kê tài nguyên & Biểu đồ Waterfall trên Wikipedia
- Trang kiểm tra: `https://vi.wikipedia.org/wiki/Internet`
- Tổng số lượng requests: ............ requests
- Tổng dung lượng truyền tải (transferred): .......... KB / MB
- Tài nguyên ảnh có kích thước lớn nhất: .............. (Loại: .....)

## Phần 4: Kiểm định chứng chỉ bảo mật HTTPS / TLS
- Tên miền kiểm tra: `vi.wikipedia.org`
- Tổ chức cấp chứng chỉ (Issued By / Organization): .......................
- Ngày hết hạn chứng chỉ (Expires On): ....................................
```

---

## Hướng dẫn thực hiện từng bước

```mermaid
flowchart LR
    B1["Bước 1: Mở DevTools (F12) & Bắt gói tin tại example.com"] --> B2["Bước 2: Quan sát chuyển hướng 301/307 & lỗi 404"]
    B2 --> B3["Bước 3: Lọc tài nguyên Ảnh/CSS/JS & đọc biểu đồ Waterfall"]
    B3 --> B4["Bước 4: Kiểm định chứng chỉ bảo mật HTTPS/TLS"]
```

### Bước 1: Mở DevTools và phân tích gói tin đầu tiên (10 phút)
1. Mở một cửa sổ ẩn danh (`Ctrl + Shift + N`) trên Chrome hoặc Edge để tránh nhiễu từ tiện ích mở rộng.
2. Nhấn **`F12`** (hoặc `Ctrl + Shift + I`) và chọn thẻ **`Network`**.
3. Đánh dấu chọn cả hai tùy chọn: **`Disable cache`** (tải mới hoàn toàn từ máy chủ) và **`Preserve log`** (giữ nhật ký khi trang chuyển hướng).

> [!IMPORTANT]
> Thẻ **Network** chỉ ghi lại các gói tin từ thời điểm bạn mở nó. Nếu đã tải trang trước khi mở DevTools, nhấn **`F5`** để tải lại trang.

4. Nhập `https://example.com` vào thanh địa chỉ và nhấn `Enter`.
5. Nhấp vào dòng **`example.com`** trong danh sách Network → tại thẻ **`Headers`**:
   - Đọc `Request URL`, `Request Method` (`GET`), `Status Code` (`200`), `Remote Address` (chú ý cổng `:443` của HTTPS).
   - Tìm `content-type` trong *Response Headers* và `user-agent` trong *Request Headers*.
   - Xem thẻ **`Response`** để quan sát mã nguồn `<!doctype html>...` máy chủ trả về.
6. Điền **Phần 1** và chụp ảnh **`TH-NET02_Buoc1_ExampleHeaders.png`**.

### Bước 2: Quan sát chuyển hướng `http → https` và mã lỗi `404` (10 phút)
1. Nhấn **Clear network log** (`🚫`), đảm bảo **`Preserve log`** vẫn bật.
2. **Thí nghiệm chuyển hướng bảo mật:** Nhập `http://wikipedia.org` (không có chữ `s`) và nhấn `Enter`. Quan sát dòng đầu báo mã **`301`** hoặc **`307`** (kiểm tra dòng `location:` trong *Response Headers*), theo sau là trang đích mã **`200`**.
3. **Thí nghiệm mã lỗi `404`:** Xóa log (`🚫`), truy cập `https://vi.wikipedia.org/wiki/Trang_Khong_Ton_Tai_CSE122_Lab`. Quan sát dòng tài liệu đầu tiên hiện màu đỏ với mã **`404`**, dù tab `Preview` vẫn hiển thị trang thông báo HTML thân thiện.
4. Điền **Phần 2** và chụp ảnh **`TH-NET02_Buoc2_StatusCodes.png`**.

### Bước 3: Lọc tài nguyên và đọc biểu đồ `Waterfall` (10 phút)
1. Xóa log (`🚫`), truy cập `https://vi.wikipedia.org/wiki/Internet`.
2. Đọc tổng số `requests` và dung lượng `transferred` ở thanh trạng thái cuối bảng Network.
3. Dùng thanh bộ lọc loại tệp (`Doc`, `CSS`, `JS`, `Img`) để quan sát từng nhóm tài nguyên; trong mục **`Img`**, sắp xếp giảm dần theo cột **`Size`** để tìm tệp ảnh lớn nhất.
4. Chọn lại **`All`**, mở thẻ **`Timing`** của dòng đầu tiên để xem thời gian *DNS Lookup → Initial connection & SSL → Waiting (TTFB) → Content Download*.

> [!TIP]
> Dải màu tím **`SSL`** trong biểu đồ *Timing* thể hiện thời gian trình duyệt và máy chủ thực hiện bắt tay mật mã `TLS` trước khi truyền dữ liệu an toàn.

5. Hoàn thiện **Phần 3** và chụp ảnh **`TH-NET02_Buoc3_Waterfall.png`**.

### Bước 4: Kiểm định Chứng chỉ số bảo mật HTTPS / TLS (10 phút)
1. Trên thanh địa chỉ trang `https://vi.wikipedia.org/wiki/Internet`, nhấp vào biểu tượng **Tùy chọn trang / Ổ khóa** bên trái tên miền.
2. Chọn **`Connection is secure`** → **`Certificate is valid`** để mở cửa sổ **Certificate Viewer**.
3. Ghi lại tổ chức cấp chứng chỉ (**Issued By**) và ngày hết hạn (**Expires On**) vào **Phần 4**, chụp ảnh **`TH-NET02_Buoc4_Certificate.png`**.

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

| Hạng mục đánh giá | Yêu cầu chi tiết cần đạt | Điểm tối đa |
| :--- | :--- | :---: |
| **1. Phân tích gói tin chuẩn (Bước 1)** | Trích xuất đúng `URL`, `Method`, `Status 200`, `Remote Address (:443)`, `Content-Type`, `User-Agent` tại `example.com` kèm ảnh chụp Headers | **2.5 điểm** |
| **2. Thực nghiệm mã `3xx` & `404` (Bước 2)** | Bật `Preserve log` bắt được chuyển hướng `301/307` và lỗi `404 Not Found` kèm giải thích chính xác bản chất từng mã | **3.0 điểm** |
| **3. Phân tích tài nguyên & Waterfall (Bước 3)** | Ghi đúng số requests, dung lượng truyền tải, lọc được ảnh lớn nhất ở mục `Img` và chụp rõ biểu đồ `Waterfall / Timing` | **2.5 điểm** |
| **4. Kiểm định chứng chỉ HTTPS/TLS (Bước 4)** | Mở `Certificate Viewer`, ghi chính xác tổ chức cấp phát (`Issued By`) và ngày hết hạn chứng chỉ | **2.0 điểm** |
| **TỔNG CỘNG** | **Hoàn thành Báo cáo Phân tích Giao thức HTTP/HTTPS** | **10.0 điểm** |

- **Quy cách nộp bài:** Nộp 01 tệp duy nhất `CSE122_TH-NET02_<MSSV>_<HoTenKhongDau>.pdf` (hoặc `.md`) kèm 4 ảnh chụp màn hình.

---

## Thử thách nâng cao

1. **Giả lập mạng tốc độ chậm (`Network Throttling`):** Chuyển menu `No throttling` trên thẻ Network sang `Slow 4G` hoặc `3G`, nhấn `F5` tải lại Wikipedia để quan sát thời gian tải thay đổi ra sao *(nhớ trả về `No throttling` sau khi xong)*.
2. **Đo hiệu quả bộ nhớ đệm (`Cache`):** Bỏ tích `Disable cache` rồi nhấn `F5` tải lại trang lần hai, quan sát cột `Size` xuất hiện `(memory cache)` / `(disk cache)` giúp giảm 80–90% lưu lượng tải lại.
