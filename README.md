# TinHocPortal — CSE122 (Tin học đại cương)

Cổng học tập tĩnh (HTML/CSS/JS thuần, chạy trực tiếp trên GitHub Pages) cho học phần **CSE122 • Tin học đại cương**, hỗ trợ 2 chế độ trải nghiệm (**Học thông thường** & **Biển sâu 0–11.000m**), hệ thống phòng thí nghiệm tương tác và phương pháp học tập DEEP-CS v2.0.

## Footer điện ảnh 'nút nguồn' (offline-footer)

Thay thế chân trang tĩnh `site-footer` trên các trang công khai bằng footer toàn màn hình (`100svh`) lấy cảm hứng từ cảnh màn hình CRT cổ trên đồi cỏ, giữ nguyên đầy đủ nội dung và chức năng của TinHocPortal (liên kết pháp lý **Chính sách bảo mật / Điều khoản sử dụng / Giấy phép mã nguồn mở** ngay dưới dòng bản quyền, các liên kết điều hướng, chuyển đổi chế độ **Học thông thường / Biển sâu 0–11.000m**, bật/tắt **Sáng / Tối**, và đồng bộ dòng bản quyền `.site-footer__note`).

- **Tệp mới:** `css/offline-footer.css`, `js/offline-footer.js`.
- **Trang áp dụng (9 trang công khai):** `index.html`, `pages/index.html`, `pages/403.html`, `pages/404.html`, `pages/privacy.html`, `pages/terms.html`, `pages/visitor-course-overview.html`, `pages/visitor-practice-preview.html`, `pages/visitor-topic-feedback.html` (đồng bộ mẫu trong `design/snippet-shells.html`).
- **Tương tác:**
  - Khi cuộn thấy ≥ 35% footer, văn bản trượt nhẹ lên theo thứ tự (stagger 60 ms) và video phát từ `0.6 s`, dừng tại khung colour bars `2.3 s` kèm tia quét scanline và sao lấp lánh trên bầu trời.
  - Chữ `o` trong wordmark `TinHocPortal` là nút nguồn SVG (`<button aria-pressed>`): bấm khi đang bật sẽ phát hết clip sang đêm, thu gọn CRT, bắn đốm sáng bay theo đường cong lên tâm chữ `o` và thắp sáng vòng halo `--lit`; bấm lại khi đang tắt sẽ cắt về `0.6 s` để khởi động lại.
  - Hover vào liên kết có gạch chân quét từ trái sang phải; các nút cột **Chế độ học** dùng lại trực tiếp cơ chế của `js/theme.js` và `js/app-portal.js`.
- **Mobile (`≤ 760 px`) & Giảm chuyển động (`prefers-reduced-motion`):**
  - Trên điện thoại, lưới chuyển sang 2 cột (nhãn thương hiệu và liên kết pháp lý chiếm cả 2 cột), clip nằm ở đáy rộng `170%` với mặt nạ chuyển mềm vào nền trời vẽ bằng `<canvas class="ofl-sky">` mờ `18 px`.
  - Khi bật `prefers-reduced-motion: reduce`, video không tải/phát, poster và văn bản hiển thị tĩnh ngay lập tức; bấm nút nguồn vẫn chuyển đổi bộ lọc sáng/đêm.

## Cấu trúc chính

- `index.html` & `pages/` — Giao diện cho 4 vai trò: Khách, Sinh viên, Giảng viên, Quản trị viên.
- `css/` — Hệ thống giao diện gốc (`style.css`, `responsive.css`) và lớp cầu nối Bootstrap (`bs-bridge.css`).
- `js/` — Logic phiên đăng nhập (`auth.js`), kho dữ liệu cục bộ (`store.js`), giao diện sáng/tối & chế độ học (`theme.js`), động cơ DEEP-CS (`deep-cs.js`), hải đồ 2D (`ocean-map.js`), phòng lab (`labs.js`) và các module theo vai trò (`app-student.js`, `app-teacher.js`, `app-portal.js`, `results.js`).
- `curriculum/` — Dữ liệu giáo trình 5 chương (37 bài giảng, 24 bài thực hành, 5 bài kiểm tra chương và bài thi cuối kỳ) cho 2 chế độ.
- `vendor/bootstrap/5.3.9/` & `scripts/scope_bootstrap.py` — Bootstrap 5.3.9 cô lập phạm vi `:where(.bs)` (xem hướng dẫn chi tiết tại [docs/tich-hop-bootstrap-vao-tinhocportal.md](docs/tich-hop-bootstrap-vao-tinhocportal.md)).
- `docs/research/` — Toàn bộ 10 tài liệu nghiên cứu (Chuẩn mực thiết kế Web & Pháp lý, Audit Web AI, và 8 tài liệu phương pháp sư phạm DEEP-CS v2.0; xem mục lục tại [docs/README.md](docs/README.md)).

## Kiểm tra nhanh sau khi chỉnh sửa

```powershell
# Kiểm tra CSS Bootstrap scoped đồng bộ với bản gốc
python scripts/scope_bootstrap.py --check

# Kiểm tra cú pháp JS
node --check js/theme.js
node --check js/auth.js
node --check js/app-portal.js
node --check js/app-student.js
```

---

## Cập nhật mới — Trực quan hóa toàn khóa 5 chương & Trắc nghiệm Tự kiểm tra (`chapter-visualizing`)

Nâng cấp trải nghiệm đọc bài giảng (`pages/student-lesson-view.html`) theo hướng **trực quan hóa tương tác trực tiếp ngay trong từng mục kiến thức** (áp dụng đồng bộ cho cả 2 chế độ **Tiêu chuẩn** và **Đại dương**, phủ kín **37/37 bài giảng**).

### 1. Bộ widget trực quan hóa tương tác trực tiếp (37/37 bài)
- **Chương 1 — Tin học văn phòng & AI (`js/app-student.js`, `js/ch1-widgets.js` — 12 bài `ch1-01` → `ch1-12`):**
  - Chỉnh đoạn văn chuẩn NĐ 30/2020 trực tiếp (Show/Hide `¶`, căn lề, `First line`/`Hanging`, giãn dòng/đoạn), thước mini kéo thả Right Tab (`┘`), chỉnh Bảng biểu & AutoFit, gán Heading Styles sinh Mục lục tự động, trộn thư Mail Merge + Formatting Switches, mô phỏng phím `F4`, hàm `SUM/IF/VLOOKUP/IFERROR`, Pivot Table & biểu đồ, cải tạo Slide `6×6`, Track Changes & Document Inspector, `TRIM/PROPER/UNIQUE/SORT/#SPILL!`, Dashboard KPI Slicer và lắp ghép Prompt `CGSE` + ẩn danh PII.
- **Chương 2 — Hệ điều hành & Máy tính (`js/ch23-widgets.js` — 6 bài `ch2-01` → `ch2-06`):**
  - Mô phỏng chu trình CPU **Fetch → Decode → Execute → Store**, tháp bộ nhớ & thí nghiệm cúp điện đột ngột, bảng công tắc **8-Bit** (`BIN/DEC/HEX/ASCII`) + quy đổi `GB ↔ GiB` + pha màu Pixel **RGB 24-bit**, Mini Task Manager chẩn đoán CPU/RAM/Disk, so sánh đường dẫn Tuyệt đối/Tương đối + soi tệp hai đuôi `.pdf.exe` + kiểm tra `FAT32/exFAT/NTFS/APFS`, **Mini Terminal CLI**, biến môi trường `PATH` và sơ đồ **VM vs Container**.
- **Chương 3 — Mạng máy tính & Internet (`js/ch23-widgets.js` — 7 bài `ch3-01` → `ch3-07`):**
  - So sánh Wi-Fi / Ethernet / Cáp quang biển, mô phỏng rớt gói tin **TCP vs UDP**, kiểm định **IPv4 & NAT**, máy giải phẫu **URL** phát hiện Phishing (`Root Domain`), mô phỏng mã trạng thái **HTTP & HTTPS/TLS**, phòng giả lập `ipconfig / ping / nslookup` + kéo–thả 4 bước khoanh vùng sự cố mạng, lắp ghép **Search Operators** & phân quyền Cloud, và chuẩn hóa Email học thuật 5/5.
- **Chương 4 — An toàn & Bảo mật (`js/ch45-widgets.js` — 6 bài `ch4-01` → `ch4-06`):**
  - Mô phỏng **Tam giác bảo mật CIA** & phòng tuyến nhiều lớp, soi 4 dấu hiệu Email **Phishing**, máy đo **Entropy** mật khẩu / Passphrase + lá chắn **MFA**, thí nghiệm hiệu ứng tuyết lở **Hàm băm** & đường hầm **VPN**, kiểm định kế hoạch **Sao lưu 3-2-1**, và chốt chặn an toàn AI ngoài phân phối (**OOD > 4.000m** / `Human-in-the-Loop`).
- **Chương 5 — Tư duy thuật toán (`js/ch45-widgets.js` — 6 bài `ch5-01` → `ch5-06`):**
  - Mô phỏng **IPO** & kéo–thả 5 bước giải bài toán, lưu đồ rẽ nhánh giải phương trình **$ax + b = 0$**, bảng chân trị logic `AND / OR / NOT`, chạy từng bước **Bảng vết (Trace Table)** (`Normal / CONTINUE / BREAK`), đấu trường **Linear Search vs Binary Search** + biểu đồ bùng nổ **Big-O**, bắt lỗi bằng **Boundary Test Cases** và so sánh vòng lặp `O(n)` vs công thức Gauss `O(1)`.

### 2. Đồng bộ Trắc nghiệm "Tự kiểm tra & Minh chứng hoàn thành" & Tinh gọn phòng học
- **Trắc nghiệm chấm tức thì (37/37 bài • 111 câu hỏi):** Tự động chuyển phần `Tự kiểm tra & Minh chứng hoàn thành` thành thẻ chọn A/B/C/D chấm đúng/sai ngay lập tức; chuẩn hóa tiêu đề câu hỏi và nội dung giải thích đồng nhất giữa Chương 1 và Chương 2–5.
- **Tinh gọn giao diện bài giảng (Chương 1 → Chương 5):** Ẩn 3 khối phụ (*Thực hành tương tác ngay*, *3. Thử tay & Gợi ý từng bước*, *2. THỬ ĐOÁN TRƯỚC KHI XEM*), đồng bộ thanh tiến trình 2 bước (*1. Tình huống* → *2. Chốt ý chính*) và gỡ dòng liên kết thừa *Điều hướng Chương 4* cuối bài `ch4-06`.

### 3. Các tệp chính đã tạo / cập nhật
- `js/ch1-widgets.js`, `js/ch23-widgets.js`, `js/ch45-widgets.js`: các module widget trực quan hóa cho 5 chương.
- `js/labs.js`: thiết kế lại phần **Thực hành tương tác ngay** riêng biệt cho từng bài học của Chương 4 (`ch4-01` → `ch4-06`: CIA/Mã độc, Phishing/Kỹ nghệ xã hội, Passphrase/MFA, SHA-256/VPN-Tường lửa, Sao lưu 3-2-1/Quyền riêng tư, Ẩn danh hóa PII/Kiểm toán AI) và Chương 5 (`ch5-01` → `ch5-06`: IPO/4 trụ cột CT, Lưu đồ/Giả mã, Kiểu dữ liệu/`if-elif-else`, Trace Table `for`/`while-break` + Parsons 2D, Tìm kiếm nhị phân/Bubble Sort, Buồng kiểm thử biên/Phân loại lỗi).
- `js/app-student.js`: chuẩn hóa trắc nghiệm Tự kiểm tra, gắn các module widget, tinh gọn 3 khối phụ & gỡ dòng Điều hướng Chương 4.
- `pages/student-lesson-view.html`: nạp đủ 3 module widget và cập nhật cache-buster `?v=20261213c`.
- `css/style.css`: bổ sung style `.l1-*`, `.vz-*` và `.lab-case-card pre` hỗ trợ Dark/Light mode & responsive mobile.
