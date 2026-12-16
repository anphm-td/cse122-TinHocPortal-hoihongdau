# Nghiên cứu Bộ SDK Nguồn mở & Bản đồ Áp dụng Phòng Thực hành (Sandbox) — TinHocPortal

> **Mã tài liệu:** `THP-RES-SDK-001`  
> **Phạm vi:** Thiết kế kiến trúc Sandbox chuẩn ứng dụng thực tế cho toàn bộ **38 bài giảng**, **24 bài thực hành** (`CSE122 — Tin học đại cương`), **Split-View bài giảng** và **Trang Học thử**.  
> **Hạ tầng mục tiêu:** GitHub Pages tĩnh (**0đ**), build cục bộ bằng **Vite** thành các chunk **lazy-load** (không lệ thuộc CDN ngoài), thiết kế theo **Adapter Pattern (`ISandboxAdapter`)** sẵn sàng nâng cấp lên **ONLYOFFICE / Docker Backend** trong tương lai.

---

## 1. Bối cảnh & Yêu cầu thiết kế

Hệ thống mô phỏng cũ trong `js/practice-sandboxes.js` xây dựng 6 mini-sandbox bằng HTML/JS thuần gặp 3 hạn chế lớn:
1. **Khác biệt giao diện ứng dụng thực tế:** Word chỉ có các nút bật/tắt khối HTML; Excel thiếu Ribbon/Formula Bar và động cơ tính toán thật; PowerPoint chưa kéo-thả/trình chiếu được; 7 bài Chương 2–3 bị gộp vào 1 khung CLI giả; 6 bài Chương 4–5 bị gộp vào 1 form tĩnh.
2. **Khó thao tác đối với sinh viên mới:** Thiếu chỉ dẫn trực tiếp trên nút (spotlight), chưa phân tách giữa *Chế độ Học* và *Chế độ Tự làm*, không có nút mở rộng toàn màn hình (*Fullscreen*) cho các ứng dụng desktop-class.
3. **Chồng chéo vùng tương tác & thiếu tệp thật:** Cột phải Split-View hiển thị cùng một sandbox chung cho cả chương (không khớp ngữ cảnh bài đang đọc); cuối trang `student-practice-do.html` bày lặp lại `#lesson-interactive-lab`; chưa cho phép nhập/xuất tệp `.docx`, `.xlsx`, `.pptx` thật từ `assets/samples/`.

---

## 2. Kiến trúc Adapter Pattern & Chiến lược Lazy-Load

Mọi SDK đều được bọc sau một hợp đồng duy nhất `ISandboxAdapter`:

| Phương thức | Vai trò |
| :--- | :--- |
| `mount(containerEl, context)` | Gắn SDK vào container cô lập `.thp-sandbox-host`. |
| `loadInitialData(samplePayload)` | Tự động nạp tệp mẫu tương ứng từ `assets/samples/`. |
| `importFile(file)` | Mở tệp `.xlsx` / `.csv` / `.docx` / `.pptx` từ máy người học. |
| `exportFile(format)` | Xuất tệp thật tải về máy để lưu trữ hoặc đối chiếu trên Office desktop. |
| `getGuideStepTarget(stepIndex)` | Trả về selector / thông điệp cho **Driver.js v1** spotlight ở *Chế độ Học*. |
| `evaluateStep(stepIndex)` | Đọc trực tiếp trạng thái nội bộ của SDK (công thức ô, cấu trúc DOM/OOXML, kết quả lệnh CLI, đồ thị lưu đồ) để tự động xác nhận bước. |
| `destroy()` | Giải phóng bộ nhớ, hủy sự kiện và dọn sạch DOM khi chuyển bài. |

**Lợi ích dài hạn:**
- **Hiệu năng:** Các trang đọc lý thuyết/dashboard tải **0 KB** mã nguồn SDK. Mỗi SDK chỉ tải động (`import()`) khi mở đúng bài.
- **Khả năng nâng cấp Backend:** Khi có VPS/Docker trong tương lai, chỉ cần bổ sung `OnlyOfficeBackendAdapter` thực thi đúng hợp đồng `ISandboxAdapter` mà không cần sửa `db.*.json` hay luật chấm điểm.

---

## 3. Ma trận Lựa chọn SDK theo Nhóm Ứng dụng (24 Bài thực hành)

### 3.1. Lớp dùng chung (Shell, Hướng dẫn, Xử lý tệp)

| Vai trò | Thư viện / SDK | Giấy phép | Ghi chú kỹ thuật |
| :--- | :--- | :--- | :--- |
| **Hướng dẫn Spotlight từng bước** | `driver.js` (v1) | MIT | ~5 KB gzipped; hỗ trợ 2 chế độ **Chế độ Học** (spotlight + tự chuyển bước) và **Chế độ Tự làm** (tắt gợi ý, vẫn chấm tự động). |
| **Đọc/Ghi `.xlsx` & `.csv` phía Client** | `xlsx` (SheetJS CE) / `exceljs` | Apache-2.0 / MIT | Chuyển đổi hai chiều giữa `.xlsx`/`.csv` và JSON Snapshot của Univer Sheets hoàn toàn trong trình duyệt. |
| **Xuất `.pptx` phía Client** | `pptxgenjs` | MIT | Sinh tệp PowerPoint `.pptx` chuẩn từ JSON slide. |
| **Nén/Giải nén `.zip` phía Client** | `jszip` | MIT | Dùng cho bài `TH-OS02`, `TH-OS03` đóng gói cây thư mục thật. |

### 3.2. Bộ SDK theo 5 Chương

| Chương | Mã bài thực hành | SDK chính | Giấy phép | Đặc tính giống App thực tế |
| :--- | :--- | :--- | :--- | :--- |
| **Ch.1 — Excel** | `TH-E01`, `TH-E02`, `TH-E03`, `TH-E04` | **Univer Sheets** (`@univerjs/presets` + `@univerjs/preset-sheets-core`) + **SheetJS** + **Pivot/Power Query Drawers** | Apache-2.0 | Ribbon Excel, Formula Bar, 400+ hàm thật (`ROUND`, `SUM`, `IF`, `AND`, `COUNTIF`, `VLOOKUP`, `IFERROR`, `XLOOKUP`, `FILTER`, `UNIQUE`), Conditional Formatting, Data Validation, nạp trực tiếp `assets/samples/TH-E01..E04*.csv` và Export `.xlsx`. |
| **Ch.1 — Word** | `TH-W01` → `TH-W05` + **Học thử** | **SuperDoc** (`superdoc`) + Ribbon NĐ 30 / TOC / Mail Merge | AGPL-3.0 | Lõi OOXML `.docx` gốc chạy client-side, phân trang A4, bảng biểu, **Track Changes (`suggesting`) & Comments** cho `TH-W05`, Mail Merge nạp `TH-W04_DanhSach_SinhVien.csv`, Import/Export `.docx` & PDF. |
| **Ch.1 — PowerPoint** | `TH-P01` | **PPTist** (cục bộ + `postMessage` bridge) / **Konva.js + PptxGenJS** (Split-View) | AGPL-3.0 / MIT | Slide Rail, Canvas kéo-thả, Slide Master, trình chiếu Fullscreen, xuất `.pptx`. |
| **Ch.1 — Office + AI** | `TH-AI01` | **Univer / SuperDoc** + **AI Copilot Drawer** | Apache-2.0 / AGPL-3.0 | Giao diện 2 cột giống Microsoft 365 Copilot, tự nạp `TH-AI01_NhanSu_CoPII.csv`, quét rò rỉ PII và Nhật ký kiểm chứng 5 cột. |
| **Ch.2 — Hệ điều hành** | `TH-OS01`, `TH-OS02`, `TH-OS03` | **Task Manager UI**, **Virtual File Explorer**, **Xterm.js** (`@xterm/xterm` + `@xterm/addon-fit`) dùng chung **Shared VFS** | MIT | Gõ lệnh PowerShell/Bash thật (`ls/dir`, `cd`, `mkdir`, `*.log`, `\|`, `>`/`>>`, `Compress-Archive`), xem CPU/RAM/PID, bật phần mở rộng tệp lọc `.pdf.exe`. |
| **Ch.3 — Mạng & Internet** | `TH-NET01` → `TH-NET04` | **Xterm.js Network CLI**, **Chrome DevTools Network + CodeMirror 6**, **Scholar/Cloud UI**, **Email BLUF + Kanban WIP** | MIT | Chạy `ipconfig`, `ping`, `nslookup`, `tracert`; bắt `301/307` & `200`, xem Headers/TLS Certificate trong DevTools; soạn Email BLUF & bảng Kanban 3 cột. |
| **Ch.4 — An toàn Bảo mật** | `TH-SEC01` → `TH-SEC03` | **Bitwarden Vault + zxcvbn-ts + OTPAuth + QRCode**, **Phishing Inspector**, **PII Studio + Web Crypto SHA-256** | MIT | Đo entropy Passphrase ≥16 ký tự, tạo mã QR 2FA TOTP 6 chữ số đếm ngược 30s quét thật bằng điện thoại, giám định 5 điểm Phishing & ẩn danh PII. |
| **Ch.5 — Tư duy Thuật toán** | `TH-ALG01` → `TH-ALG03` | **LogicFlow** (Flowchart giống Draw.io), **CodeMirror 6 + Step Debugger**, **Skulpt** (Python runner ~250 KB, không cần COOP/COEP) | Apache-2.0 / MIT | Kéo-thả 4 khối lưu đồ chuẩn + chấm cấu trúc đồ thị; lập bảng vết từng dòng; chạy kiểm thử Python 6 Test Cases (Normal/Boundary/Edge) cho Selection Sort & Binary Search. |

---

## 4. Phân vai 4 Bề mặt Tương tác & Bản đồ Áp dụng cho 38 Bài giảng

### 4.1. Nguyên tắc phân vai (Chống trùng lặp & Tối ưu tốc độ)

1. **Cột trái Bài giảng (`#lesson-reading-card`):** Giữ sạch thuần văn bản & kiểm tra nhanh (0 KB SDK).
2. **Cột phải Bài giảng — Tab 1 "Thực hành nhanh" (`#lesson-sandbox-host`):** Chạy **Micro-Sandbox đúng `lessonId`** theo cơ chế **Click-to-Launch** (bấm *"Khởi động..."* mới tải chunk SDK). Với **3 bài thuần lý thuyết không có `practiceId`** (`ch2-01`, `ch3-01`, `ch4-01`), ẩn Tab 1 và mở thẳng Tab 2.
3. **Cột phải Bài giảng — Tab 2 "Mô phỏng bài học" (`#lesson-widgets-dock` + `#lesson-interactive-lab`):** **Giữ nguyên** 38 widget khái niệm (`ch1/ch23/ch45-widgets.js`) và 12 lab trực quan (`js/labs.js`).
4. **Phòng Thực hành chính (`student-practice-do.html` — `#practice-sandbox-mount`):** **Nơi áp dụng chính 100% SDK thực tế** (tự động lazy-load đúng SDK của bài, có Driver.js 2 chế độ + Fullscreen + Import/Export tệp). Khối `#lesson-interactive-lab` ở cuối trang được gom thành nút mở ngăn kéo *"Xem lại mô phỏng lý thuyết"* để giao diện gọn gàng.
5. **Trang Học thử (`visitor-practice-preview.html`):** Nhúng bản Word thật chạy 2/5 bước đầu (`TH-W04` Mail Merge) kèm Driver.js spotlight.

### 4.2. Bản đồ chi tiết 38 Bài giảng ↔ 24 Bài thực hành

| Chương | Bài giảng (`lessonId`) | Bài thực hành | Ứng dụng SDK chính (`student-practice-do`) | Micro-Sandbox Split-View (`student-lesson-view`) |
| :--- | :--- | :--- | :--- | :--- |
| Ch.1 | `ch1-01` → `ch1-04`, `ch1-09` | `TH-W01` → `TH-W05` | SuperDoc (.docx native) + Ribbon chuyên biệt | Kịch bản rút gọn đúng bài (NĐ 30 / Bảng / TOC / Mail Merge / Track Changes) |
| Ch.1 | `ch1-05`, `ch1-06`, `ch1-07`, `ch1-10`, `ch1-11` | `TH-E01` → `TH-E04` | Univer Sheets + SheetJS + Pivot/PQ Drawers | Bảng rút gọn đúng kỹ năng (`$` & `ROUND` / `IF` / `VLOOKUP` / `XLOOKUP` / Gộp Q1+Q2) |
| Ch.1 | `ch1-08`, `ch1-13` | `TH-P01` | PPTist Bridge (+ Export `.pptx`) | Konva Slide Master mini |
| Ch.1 | `ch1-12` | `TH-AI01` | Univer/SuperDoc + AI Copilot Drawer | Lọc PII + thử prompt CGSE |
| Ch.2 | `ch2-01` | *(Lý thuyết)* | — | Mở thẳng Tab 2 Mô phỏng Von Neumann |
| Ch.2 | `ch2-02`, `ch2-03` | `TH-OS01` | Task Manager & System Info Simulator | Mini Task Manager / Lab Nhị phân |
| Ch.2 | `ch2-04`, `ch2-06` | `TH-OS02` | Virtual File Explorer + JSZip | Mini File Explorer lọc phần mở rộng |
| Ch.2 | `ch2-05` | `TH-OS03` | Xterm.js + Shared VFS | Mini Terminal CLI |
| Ch.3 | `ch3-01` | *(Lý thuyết)* | — | Mở thẳng Tab 2 Mô phỏng Mạng & Parity |
| Ch.3 | `ch3-02`, `ch3-05` | `TH-NET01` | Xterm.js Network CLI | Mini Terminal `ping`/`nslookup` |
| Ch.3 | `ch3-03`, `ch3-04` | `TH-NET02` | Chrome DevTools Network + CodeMirror 6 | Mini DevTools bắt Redirect 301→HTTPS |
| Ch.3 | `ch3-06` | `TH-NET03` | Scholar Search + Cloud Drive Permissions | Thử toán tử tìm kiếm học thuật |
| Ch.3 | `ch3-07` | `TH-NET04` | Email BLUF + Meeting + Kanban WIP + Forms | Soạn Email chuẩn BLUF |
| Ch.4 | `ch4-01` | *(Lý thuyết)* | — | Mở thẳng Tab 2 Mô phỏng CIA |
| Ch.4 | `ch4-03`, `ch4-04` | `TH-SEC01` | Bitwarden Vault + zxcvbn-ts + OTPAuth QR | Tạo Passphrase & mã 2FA 30s |
| Ch.4 | `ch4-02`, `ch4-05` | `TH-SEC02` | Phishing Webmail Inspector + Backup 3-2-1 | Soi nhanh 1 mẫu email Phishing |
| Ch.4 | `ch4-06` | `TH-SEC03` | PII Masking Studio + Web Crypto SHA-256 | Ẩn danh nhanh 3 cột PII |
| Ch.5 | `ch5-01`, `ch5-02` | `TH-ALG01` | LogicFlow (Draw.io style) + CodeMirror + Skulpt | Kéo thả nhánh `IF-ELSE` |
| Ch.5 | `ch5-03`, `ch5-04` | `TH-ALG02` | CodeMirror 6 + Trace Debugger + Skulpt | Chạy từng dòng vòng lặp `for/while` |
| Ch.5 | `ch5-05`, `ch5-06` | `TH-ALG03` | CodeMirror 6 + Skulpt 6-Case Test Runner | Thử ca biên `left == right` |

---

## 5. Lộ trình Triển khai

- **Đợt 0 (Nền móng):** Tài liệu nghiên cứu, `THIRD_PARTY_LICENSES.md`, hạ tầng Vite `sandbox-builder/`, khung `THPPracticeShell` (`Driver.js` 2 chế độ + Fullscreen + Import/Export + Legacy fallback + Click-to-Launch Split-View).
- **Đợt 1 (Chương 1 Office):** 1A Excel (**Univer Sheets**) → 1B Word (**SuperDoc** + Học thử) → 1C PowerPoint (**PPTist/Konva**) & AI Copilot.
- **Đợt 2 (Chương 2 & 3):** OS (**Xterm.js**, File Explorer, Task Manager) & Mạng (**DevTools + CodeMirror 6**, Scholar/Cloud, Email/Kanban).
- **Đợt 3 (Chương 4 & 5):** Bảo mật (**zxcvbn-ts + OTPAuth QR**, Phishing, PII) & Thuật toán (**LogicFlow**, **CodeMirror 6 + Skulpt**).
- **Đợt 4 (Tương lai):** `OnlyOfficeBackendAdapter` (Docker) & đồng bộ LMS (Supabase).
