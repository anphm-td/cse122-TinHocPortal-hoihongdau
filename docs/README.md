# Thư mục Tài liệu & Nghiên cứu — TinHocPortal (CSE122)

Mục lục tổng hợp toàn bộ **tài liệu nghiên cứu** (gom gọn tại [`docs/research/`](./research/)) và **hướng dẫn kỹ thuật** của dự án **TinHocPortal**.

---

## 1. Tài liệu Nghiên cứu UI/UX, Chuẩn mực Web & Kiểm toán (`docs/research/`)

| STT | Tài liệu | Nội dung cốt lõi |
| :-: | :--- | :--- |
| **A1** | [chuan-muc-thiet-ke-web-tinhocportal.md](./research/chuan-muc-thiet-ke-web-tinhocportal.md) | Bộ chuẩn mực thiết kế Web (`THP-STD-UIUX-001`): 6 định luật **Laws of UX**, chuẩn lưới/spacing/breakpoints, **WCAG 2.1/2.2 mức AA**, Core Web Vitals (LCP/INP/CLS), so sánh Design System, quy định pháp lý Việt Nam (**Luật 91/2025/QH15**, **NĐ 356/2025/NĐ-CP**, **NĐ 13/2023/NĐ-CP**, bản quyền OER/OSS) và bảng điểm Audit Scorecard 18 tiêu chí. |
| **A2** | [nghien-cuu-dac-diem-web-ai-va-audit-tinhocportal.md](./research/nghien-cuu-dac-diem-web-ai-va-audit-tinhocportal.md) | Nghiên cứu nhận diện các đặc điểm "web AI tạo ra" (AI-slop UI), đối chiếu trực tiếp với các nền tảng EdTech thực tế (Udacity/Coursera/Khan Academy) và báo cáo kiểm toán giao diện cho TinHocPortal. |
| **A3** | [nghien-cuu-sdk-sandbox-tinhocportal.md](./research/nghien-cuu-sdk-sandbox-tinhocportal.md) | Nghiên cứu bộ SDK nguồn mở giống ứng dụng thực tế (`THP-RES-SDK-001`: Univer Sheets, SuperDoc, PPTist, Driver.js, Xterm.js, CodeMirror 6, LogicFlow, Skulpt), kiến trúc `ISandboxAdapter` lazy-load tĩnh và bản đồ vị trí áp dụng cho 38 bài giảng & 24 bài thực hành. |

---

## 2. Nghiên cứu Phương pháp Sư phạm DEEP-CS v2.0 (`docs/research/`)
*(Depth-Encoded Exploratory Pedagogy for Computer Science — Gated-but-Flexible DAG)*

> **Phạm vi:** Bộ tài liệu thiết kế phương pháp học **Tin học & Lập trình cơ bản tổng quát** theo chủ đề **Khám phá Đại dương** (hoàn toàn độc lập, không ràng buộc vào giáo trình hay mã nguồn CSE122 hiện có).  
> **Đối tượng mục tiêu:** Sinh viên đại học nhập môn (`CS0/CS1`) và người mới chuyển ngành (*career-switchers*) tự học trên nền tảng web/app tương tác.  
> **Trục sư phạm cốt lõi (v2.0):** Ẩn dụ sư phạm lõi kèm Điểm Gãy tường minh (*Deep Conceptual Metaphor + Metaphor Breakpoint → Notional Machine*) × **Bề mặt 4 Nhịp tinh gọn cho Người học** (*Chạm → Đoán → Làm → Neo* trên động cơ hậu trường 6 bước PRIMM/Parsons/Active Recall) × **Đồ thị Ràng buộc Mở khóa có Miễn trừ & Tự tạo Lộ trình Cá nhân** (*Gated DAG + Sonar Exemption + Custom Dive Route Builder*).

| STT | Tài liệu | Nội dung cốt lõi |
| :-: | :--- | :--- |
| **01** | [01-bao-cao-khao-sat-doi-chung.md](./research/01-bao-cao-khao-sat-doi-chung.md) | Khảo sát trực tiếp 7 nền tảng thực tế qua trình duyệt (`neal.fun/deep-sea`, `oceanexplorer.noaa.gov`, `studio.code.org/courses/oceans`, `brilliant.org`, `boot.dev`, `primmportal.com`, `csunplugged.org`), đối chiếu 4 trụ cột Khoa học Giáo dục Tin học (CER) và rút ra **6 Yêu cầu Thiết kế Cốt lõi (`DP1`–`DP6`)**. |
| **02** | [02-kien-truc-phuong-phap-deep-cs.md](./research/02-kien-truc-phuong-phap-deep-cs.md) | Kiến trúc tổng thể phương pháp **DEEP-CS**: giải mã 4 trụ cột *D.E.E.P.*, triết lý *Tự chủ có Hải đồ (Controlled Autonomy)*, 6 cơ chế định vị mềm + 3 rào chắn chống lạc lối (*Entry Beacon*, *Minimal 3-Anchor HUD*, *In-Drawer Micro-Bridge*), **Ma trận 12 Ẩn dụ ↔ Điểm Gãy Ẩn dụ ↔ Notional Machine**, và **Vòng lặp Truy vấn 6 bước** cùng 5 loại nút trên web. |
| **03** | [03-ban-do-dai-duong-mo-va-an-du-cot-loi.md](./research/03-ban-do-dai-duong-mo-va-an-du-cot-loi.md) | **Bản đồ Đại dương Mở 2 chiều** (`5 Vùng Biển Tin học R1–R5 × 4 Tầng Độ Sâu Z1–Z4 = 20 Trạm Lặn chuẩn`), quy ước tọa độ 2 cấp `[R#]-[Z#]` & `[R#]-[Z#]-[MãNút]`, **4 Tuyến Hải Lưu Gợi Ý Mềm**, sơ đồ Mermaid toàn cảnh và đặc tả UX điều hướng không gian. |
| **04** | [04-kich-ban-01-sonar-tim-kiem-nhi-phan.md](./research/04-kich-ban-01-sonar-tim-kiem-nhi-phan.md) | **Tuyến Lặn Mẫu Dọc 1 (`R2-Z1` → `R2-Z4`):** *Quét Sonar Định vị Tàu Đắm / Rạn Ngầm* — Tìm kiếm Nhị phân, Vòng lặp `while`, độ phức tạp `O(log n)`, bẫy *off-by-one* / tràn `int32`, kèm mã Python kiểm thử trên Pyodide WebAssembly, Adaptive Parsons-as-Help và đối thoại Socratic 3 lượt. |
| **05** | [05-kich-ban-02-cap-quang-goi-tin-kiem-loi.md](./research/05-kich-ban-02-cap-quang-goi-tin-kiem-loi.md) | **Tuyến Lặn Mẫu Dọc 2 (`R4-Z1` → `R4-Z4`):** *Hành Lang Cáp Quang Đáy Biển & Tín Hiệu Qua Vực Tối* — Chuyển mạch gói, Parity 2D, Checksum, lắp ráp bộ đệm `valid_buffer[seq]`, vật lý tốc độ ánh sáng trong sợi quang và so sánh TCP vs. UDP. |
| **06** | [06-kich-ban-03-rov-du-lieu-ai-sinh-vat-bien.md](./research/06-kich-ban-03-rov-du-lieu-ai-sinh-vat-bien.md) | **Tuyến Lặn Mẫu Dọc 3 (`R5-Z1` → `R5-Z4`):** *Trạm Cảm Biến ROV Phân Loại Sinh Vật Biển* — Nâng tầm *AI for Oceans* lên cấp đại học/chuyển ngành: gán nhãn 12 mẫu nông, Ma trận Nhầm lẫn (`TP/FP/TN/FN`), dịch chuyển phân phối (*Dataset Shift*), chốt chặn OOD và Thẻ Đạo Đức Dữ Liệu. |
| **07** | [07-khung-tu-kiem-chung-va-danh-gia.md](./research/07-khung-tu-kiem-chung-va-danh-gia.md) | **Đánh giá là La bàn & Chốt Ràng buộc Minh bạch:** Hiệu chuẩn hai trục Siêu nhận thức chống *Ảo giác hiểu bài*, Ma trận Rubric `4 Tầng × Schulte Block Model (3×4) × PRIMM`, *Nhật ký Lặn* & Ôn tập ngắt quãng `1–3–7–21 ngày` với *Transfer Tasks*, bộ chỉ số Telemetry Web và Kế hoạch Pilot A/B/C 4 tuần. |
| **08** | [08-rang-buoc-lo-trinh-va-phan-tich-do-phuc-tap.md](./research/08-rang-buoc-lo-trinh-va-phan-tich-do-phuc-tap.md) | **Nâng cấp v2.0 — Hệ thống Chốt Ràng buộc Mở khóa (DAG 20 trạm / 24 cạnh cứng), Tự tạo Lộ trình Cá nhân (*Custom Dive Route Builder*), Miễn trừ *Sonar Exemption 3 phút*, và Tính toán Định lượng lại Độ phức tạp Học tập** theo Định luật Hick–Hyman, giới hạn trí nhớ Cowan ($4 \pm 1$) & CLT. |

---

## 3. Hướng dẫn Kỹ thuật (`docs/`)

| Tài liệu | Nội dung cốt lõi |
| :--- | :--- |
| [tich-hop-bootstrap-vao-tinhocportal.md](./tich-hop-bootstrap-vao-tinhocportal.md) | Quy ước tích hợp Bootstrap 5.3.9 phạm vi `:where(.bs)` trên 42 trang HTML, lớp cầu nối `css/bs-bridge.css` và lệnh kiểm tra `scripts/scope_bootstrap.py --check`. |

---

## 4. Từ điển Thuật ngữ Chuẩn hóa DEEP-CS (*Canonical Glossary*)

Mọi tài liệu trong bộ thiết kế tuân thủ nhất quán 100% hệ thuật ngữ sau:

- **Tên phương pháp:** `DEEP-CS — Phương pháp Hải Trình Đại Dương Mở (Depth-Encoded Exploratory Pedagogy for Computer Science)`
- **5 Vùng Biển Tin học (Trục ngang — Chủ đề):**
  1. `R1 — Vịnh Tín Hiệu (Signal Bay): Biểu diễn Thông tin & Tư duy Số`
  2. `R2 — Eo Biển Dòng Chảy (Current Strait): Thuật toán & Luồng Điều khiển Lập trình`
  3. `R3 — Rạn San Hô Lưu Trữ (Memory Reef): Cấu trúc Dữ liệu & Trạng thái Bộ nhớ`
  4. `R4 — Hành Lang Cáp Ngầm (Abyssal Cable Trench): Mạng Máy tính, Web & An toàn Truyền tin`
  5. `R5 — Vùng Biển Sinh Thái Dữ Liệu (Pelagic Data Gyre): Dữ liệu Thực tế & AI Nhập môn`
- **4 Tầng Độ Sâu Trừu Tượng (Trục dọc — Mức trừu tượng & Thành thạo):**
  1. `Z1 — Tầng Mặt Trời (Sunlight Zone · 0–200m): Trực quan hóa & Tư duy Unplugged`
  2. `Z2 — Tầng Chạng Vạng (Twilight Zone · 200–1.000m): Đọc, Dự đoán, Dò vết & Ghép khối (PRIMM P–R–I + Parsons)`
  3. `Z3 — Tầng Vực Tối (Midnight Zone · 1.000–4.000m): Biến đổi & Lập trình Trực tiếp (PRIMM Modify–Make + Pyodide WebAssembly)`
  4. `Z4 — Tầng Đáy Sâu / Rãnh Đại Dương (Abyssal & Hadal Trench · 4.000–11.000m): Notional Machine Lõi, Phân tích Biên Giới Hạn & Dự án Thám hiểm Tích hợp`
- **Quy chuẩn Mã Tọa độ:** `[R#]-[Z#]` cho 20 trạm chính (`R1-Z1`..`R5-Z4`) và `[R#]-[Z#]-[MãNút]` cho nút con bên trong kịch bản (`B` = Briefing, `S` = Unplugged Sim, `L` = PRIMM Lab, `E` = Expedition Project, `C` = Self-Check Buoy).
- **Kiến trúc Tách 2 Lớp Độ phức tạp (v2.0 — Đạt chuẩn Cowan $4 \pm 1$):**
  - **Lớp Người học Nhìn Thấy (*Learner-Facing Surface*):** Tối giản còn **`3` trạng thái trạm** (`🔒 Đang khóa`, `🟢 Sẵn sàng`, `✅ Đã xong`), **`3` loại nút chính** (`◎ Khám phá`, `● Thực hành Code`, `⬡ Dự án Đáy Sâu`), **`4` nhịp học** (`① Chạm → ② Đoán → ③ Làm → ④ Neo`) và **`3–5` nút sẵn sàng mở đồng thời** (*Active Frontier*, giảm `54,4%` bit quyết định Hick–Hyman ngay lúc khởi đầu).
  - **Lớp Động cơ Sư phạm Hậu trường (*Backend Engine — cho nhà thiết kế/giảng viên*):** Vận hành đầy đủ `5` loại nút chi tiết (`◆ ◎ ● ⬡ ▲`), `6` bước truy vấn (PRIMM + Parsons + Breakpoint + Dive Log `1–3–7–21 ngày`), ma trận `Schulte 3×4` và `6` cơ chế giàn giáo.
- **Cơ chế Khóa–Mở & Lộ trình Cá nhân (v2.0):** `24` chốt ràng buộc cứng (*max fan-in = 2*, khởi đầu mở `R1-Z1`, `R2-Z1`, `R3-Z1`), cho phép **Tự tạo Lộ trình Cá nhân** theo đích đến bằng *Topological Sort* và hỗ trợ **Kiểm tra Miễn trừ 3 phút (*Sonar Exemption Check*)** cho người đã có nền tảng.
- **6 Cơ chế Định vị & Giàn giáo Mềm:**
  1. `Hệ Tọa Độ Hải Dương 2 Chiều & Thước Đo Độ Sâu`
  2. `Sonar Ping — Tự Chẩn Đoán Mềm Không Khóa Cứng`
  3. `Hải Đồ Sương Mù Đo Sâu & Sương Mù Phù Sa`
  4. `Hải Lưu Gợi Ý Mềm`
  5. `Vệt Hải Trình & La Bàn Toàn Cảnh`
  6. `Phao Ghép Khối Thích Ứng & Trợ Lý Lặn Socratic`

---

## 5. Tóm tắt Kiểm định Chất lượng & Đối chứng Thực thi

Toàn bộ bộ tài liệu đã trải qua **quy trình tổng hợp đa tác nhân + phản biện sư phạm độc lập + kiểm thử mã tự động**:
- **Đối chứng thực địa:** 7/7 miền web mục tiêu được khảo sát trực tiếp qua trình duyệt ở trạng thái xác thực (0 miền bị chặn, không bịa URL/số liệu).
- **Chính xác học thuật CER:** Chuẩn hóa đầy đủ trích dẫn (*Parsons & Haden, 2006*; *Sentance, Waite, & Kallia, 2019*; *Schulte, 2008*; *Lister et al., 2004*; *du Boulay, 1986*; *Sorva, 2013*; *Fincher et al., 2020*; *Haynes-Magyar & Ericson, 2021–2022*; *Hou, Ericson, & Wang, 2023*; *CLT × SDT*).
- **Kiểm chứng thực thi mã nguồn & dữ liệu:** 100% các đoạn mã Python và tệp cấu hình JSON trong cả 3 kịch bản mẫu (`04`, `05`, `06`) đã được kiểm tra cú pháp, kiểm toán toán học/nhân quả và thực thi trực tiếp bằng Python 3 không lỗi.
- **Bảo toàn nguyên tắc tự chủ có chốt chặn & độc lập:** Khóa tiền đề hợp lý kèm *Sonar Exemption 3 phút* + *Custom Route Builder*, giảm ~54–78% tải phức tạp khởi đầu cho người mới, và 0% sửa đổi mã nguồn CSE122 sẵn có trong kho lưu trữ.
