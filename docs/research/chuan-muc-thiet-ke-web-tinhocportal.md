# CHUẨN MỰC THIẾT KẾ GIAO DIỆN WEB, TRẢI NGHIỆM NGƯỜI DÙNG & TUÂN THỦ PHÁP LÝ — TINHOCPORTAL (CSE122)

> **Tài liệu kỹ thuật chuẩn (Master Design & Compliance Standard)** — Căn cứ chính thức cho hoạt động thiết kế giao diện, phát triển mã nguồn, kiểm duyệt chất lượng (QA/Audit) và vận hành cổng học tập **TinHocPortal** học phần **Tin học đại cương (CSE122)**.

| Thuộc tính | Thông tin chi tiết |
| :--- | :--- |
| **Mã tài liệu** | `THP-STD-UIUX-001` |
| **Phiên bản** | `1.0` (Ban hành chuẩn hóa tháng 12/2026) |
| **Đơn vị biên soạn** | Nhóm phát triển **hoihongdau** — Kiến trúc Hệ thống Thiết kế (Design Systems Architecture) |
| **Đối tượng áp dụng** | UI/UX Designer, Frontend Developer, QA/Tester, Giảng viên biên soạn học liệu, Quản trị viên hệ thống |
| **Phạm vi áp dụng** | Toàn bộ **40 trang HTML** cổng thông tin thuộc **4 vai trò** (`guest`, `student`, `teacher`, `admin`), **2 chế độ học** (`standard`, `ocean`) và **2 chủ đề giao diện** (`dark`, `light`) |
| **Kho mã nguồn đối chiếu** | `cse122-TinHocPortal-hoihongdau` (HTML5 / CSS3 / Vanilla JS thuần + Bootstrap 5.3.9 scoped `.bs`) |

---

## Mục lục nhanh

1. [Tóm tắt điều hành & Hiện trạng nền tảng TinHocPortal](#1-tóm-tắt-điều-hành--hiện-trạng-nền-tảng-tinhocportal)
2. [Phần A: Các định luật và nguyên lý thiết kế UI/UX (Laws of UX)](#2-phần-a-các-định-luật-và-nguyên-lý-thiết-kế-uiux-laws-of-ux)
   - [A.1. Luật Hick (Hick's Law / Hick–Hyman Law)](#a1-luật-hick-hicks-law--hickhyman-law)
   - [A.2. Luật Fitts (Fitts's Law)](#a2-luật-fitts-fittss-law)
   - [A.3. Luật Jakob (Jakob's Law)](#a3-luật-jakob-jakobs-law)
   - [A.4. Nguyên lý Gestalt (Gestalt Principles)](#a4-nguyên-lý-gestalt-gestalt-principles)
   - [A.5. Luật Miller (Miller's Law)](#a5-luật-miller-millers-law)
   - [A.6. Quy tắc 80/20 (Pareto Principle)](#a6-quy-tắc-8020-pareto-principle)
   - [A.7. Ma trận kiểm duyệt nhanh theo Laws of UX](#a7-ma-trận-kiểm-duyệt-nhanh-theo-laws-of-ux)
3. [Phần B: Các chuẩn thiết kế giao diện Web (Web Design Standards)](#3-phần-b-các-chuẩn-thiết-kế-giao-diện-web-web-design-standards)
   - [B.1. Bố cục & Hệ thống lưới (Layout, Spacing & Breakpoints)](#b1-bố-cục--hệ-thống-lưới-layout-spacing--breakpoints)
   - [B.2. Khả năng tiếp cận (Accessibility — WCAG 2.1 / 2.2 mức AA)](#b2-khả-năng-tiếp-cận-accessibility--wcag-21--22-mức-aa)
   - [B.3. Chuẩn hiển thị, Trạng thái & Core Web Vitals (LCP, INP, CLS)](#b3-chuẩn-hiển-thị-trạng-thái--core-web-vitals-lcp-inp-cls)
   - [B.4. So sánh Design System & Kiến trúc khuyến nghị cho TinHocPortal](#b4-so-sánh-design-system--kiến-trúc-khuyến-nghị-cho-tinhocportal)
4. [Phần C: Quy định pháp lý và tuân thủ trên Web](#4-phần-c-quy-định-pháp-lý-và-tuân-thủ-trên-web)
   - [C.1. Bảo vệ dữ liệu cá nhân & Lưu trữ trình duyệt (Cookie / `localStorage`)](#c1-bảo-vệ-dữ-liệu-cá-nhân--lưu-trữ-trình-duyệt-cookie--localstorage)
   - [C.2. Bản quyền tài nguyên & Sở hữu trí tuệ trên Web](#c2-bản-quyền-tài-nguyên--sở-hữu-trí-tuệ-trên-web)
   - [C.3. Bảng kiểm tuân thủ pháp lý & bản quyền (Compliance Checklist)](#c3-bảng-kiểm-tuân-thủ-pháp-lý--bản-quyền-compliance-checklist)
5. [Phần D: Bảng tiêu chí đánh giá giao diện & Lộ trình áp dụng (Audit Scorecard)](#5-phần-d-bảng-tiêu-chí-đánh-giá-giao-diện--lộ-trình-áp-dụng-audit-scorecard)
   - [D.1. Thang chấm điểm & Phân mức ưu tiên (P0 / P1 / P2)](#d1-thang-chấm-điểm--phân-mức-ưu-tiên-p0--p1--p2)
   - [D.2. Bảng điểm kiểm duyệt phát hành (18 tiêu chí định lượng)](#d2-bảng-điểm-kiểm-duyệt-phát-hành-18-tiêu-chí-định-lượng)
   - [D.3. Lộ trình triển khai chuẩn hóa theo 3 giai đoạn](#d3-lộ-trình-triển-khai-chuẩn-hóa-theo-3-giai-đoạn)
6. [Tài liệu tham khảo chuẩn (References)](#6-tài-liệu-tham-khảo-chuẩn-references)

---

## 1. Tóm tắt điều hành & Hiện trạng nền tảng TinHocPortal

### 1.1. Tóm tắt điều hành

**TinHocPortal** đã xây dựng được nền tảng kỹ thuật gọn nhẹ, không phụ thuộc bundler, sở hữu bộ **Design Tokens** nhất quán cho 4 biến thể giao diện (`Dark`/`Light` × `Standard`/`Ocean`), cấu trúc điều hướng rõ vai trò và bộ biểu tượng SVG tự thiết kế sạch bản quyền. Tuy nhiên, qua kiểm toán thực tế trên 40 trang HTML và hệ thống CSS/JS hiện hành, dự án còn **04 nhóm khoảng trống trọng yếu** cần chuẩn hóa trước khi triển khai chính thức:

1. **Khả năng tiếp cận (WCAG 2.2 AA):** Một số cặp màu token cốt lõi (`--c-primary` Light/Dark, `--c-text-muted` trên panel, `--c-error` Dark, `--c-border` của ô nhập liệu) chưa đạt ngưỡng tương phản tối thiểu; cả 40 trang thiếu `skip-link`, thiếu `aria-live`, nhiều vùng chạm nhỏ dưới `44px` (đặc biệt `.toast__close`, `.pagination__page`, `.cr-toggle-btn`) và menu/modal dùng `:target` chưa quản lý bẫy tiêu điểm (focus trap) + phím `Esc`.
2. **Tính nhất quán hệ thống giao diện:** Tồn tại độ lệch breakpoint giữa `css/responsive.css` (`640/960/1024/1120px`) và Bootstrap 5.3.9 (`576/768/992/1200/1400px`); biến `--font-mono` trỏ nhầm vào `Roboto`; `html[data-font="large"]` chưa phóng to đồng bộ do dùng `px` cứng; `.btn` thuần thiếu `:active`; `.skeleton` chưa được gắn vào DOM; số liệu học liệu bị lệch giữa *31 bài giảng / 18 thực hành* và *37 bài giảng / 24 thực hành*.
3. **Tuân thủ pháp lý & Bảo vệ dữ liệu cá nhân:** Thiếu trang **Chính sách bảo mật** (`pages/privacy.html`) và **Điều khoản sử dụng** (`pages/terms.html`); checkbox đồng ý điều khoản tại `pages/register.html` đang tích sẵn (`checked`) và không gắn liên kết; thiếu thông báo lưu trữ cục bộ (`localStorage`); `js/auth.js` đang lưu mật khẩu dạng văn bản rõ (`plain text`) và phơi bày tài khoản demo trên `pages/login.html`.
4. **Quyền riêng tư & Bản quyền tài nguyên:** Phông chữ `Roboto`/`Roboto Mono` tải từ Google Fonts CDN (truyền địa chỉ IP người dùng ra nước ngoài và phụ thuộc Internet); chân trang thiếu thông tin bản quyền, đơn vị chủ quản và liên kết pháp lý; học liệu 5 chương chưa công bố giấy phép mở (OER).

### 1.2. Bảng tổng quan kiến trúc kỹ thuật & Quy mô hệ thống

Bảng dưới đây là **nguồn tham chiếu thống nhất** cho toàn bộ các Phần A, B, C, D trong tài liệu này:

| Hạng mục | Hiện trạng kỹ thuật trên TinHocPortal | Ghi chú chuẩn hóa |
| :--- | :--- | :--- |
| **Nền tảng & Chạy ứng dụng** | Static Web App: HTML5 + CSS3 + Vanilla JS thuần; chạy độc lập trên cả `http://localhost`, GitHub Pages lẫn `file:///`; không dùng bundler hay backend. | Giữ kiến trúc nhẹ; khi triển khai thực tế (production) cần backend cho xác thực và lưu trữ dữ liệu bảo mật. |
| **Framework CSS tích hợp** | **Bootstrap v5.3.9** (`vendor/bootstrap/5.3.9/bootstrap.scoped.min.css`, `bootstrap.bundle.min.js`) được cô lập phạm vi `:where(.bs)` + cầu nối `css/bs-bridge.css` ánh xạ `--bs-*` sang token nội bộ. | Giữ nguyên tệp `vendor/bootstrap/5.3.9/LICENSE` (MIT License); đồng bộ `data-theme` và `data-bs-theme` qua `js/theme.js`. |
| **Quy mô trang (40 trang HTML)** | **Khách (`guest`):** 13 trang (`index.html`, `pages/index.html`, 3 trang `visitor-*`, 6 trang xác thực, `403`, `404`).<br>**Dùng chung đã đăng nhập:** 3 trang (`profile`, `settings`, `notifications`).<br>**Sinh viên (`student`):** 10 trang (`student-*.html`).<br>**Giảng viên (`teacher`):** 10 trang (`teacher-*.html`).<br>**Quản trị viên (`admin`):** 4 trang (`admin-*.html`).<br>*(Ngoài ra có 2 tệp tham chiếu thiết kế trong `design/`).* | Quy mô học liệu chuẩn duy nhất cần đồng bộ trên mọi trang và thẻ `meta`: **5 chương — 37 bài giảng — 24 bài thực hành** (khắc phục các chỗ còn ghi 31/18). |
| **4 Vai trò (`body[data-role]`)** | `guest` (xem đề cương, học thử Mail Merge, góp ý, đăng ký/đăng nhập) • `student` (dashboard, Classroom Mode, thực hành, quiz, điểm) • `teacher` (lớp học, bài giảng, giao bài, chấm bài, phân tích, ngân hàng câu hỏi) • `admin` (tổng quan, quản lý tài khoản, cấu hình chương trình). | Áp dụng phân quyền rõ theo vai trò; ưu tiên kiểm thử toàn diện **8 màn hình Đường dẫn vàng** (xem Mục A.6). |
| **2 Chế độ học (`html[data-learning-mode]`)** | `standard` (mặc định — 5 chương học thuật CSE122, bài học 4 nhịp) và `ocean` (Biển sâu — ánh xạ 5 chương vào 5 tầng độ sâu `0–11.000m`: Mặt Trời → Chạng Vạng → Vực Tối → Đáy Sâu → Rãnh Mariana, kèm `.depth-ticker`, `.ocean-ladder`). | Lưu trạng thái qua `thp-learning-mode`; chuyển đổi không làm mất tiến độ và không thay đổi cấu trúc điều hướng. |
| **Lưu trữ phía trình duyệt** | Không dùng HTTP Cookie (`document.cookie`). Lưu > 20 khóa trên `localStorage` & `sessionStorage`: `thp-theme`, `thp-large-font`, `thp-learning-mode`, `thp_accounts_v2`, `thp_session_v2`, `thp_reset_email_v1`, 16 khóa `thp_*` (`js/store.js`), `thp-deepcs-state-v2`. | Cần banner minh bạch, công cụ xuất/xóa dữ liệu trong `settings.html`, và loại bỏ lưu mật khẩu plain text trước khi vận hành chính thức. |
| **Tài nguyên giao diện** | Phông chữ `Roboto` (400–700) & `Roboto Mono` (500–600) qua Google Fonts CDN; bộ **48 icon SVG nét đơn tự thiết kế** (`24×24`, `stroke-width: 1.5px`) trong `js/icons.js` & `assets/icons.svg`; chưa dùng thẻ `<img>`. | Khuyến nghị self-host `.woff2` kèm `OFL.txt` tại `vendor/fonts/` để tối ưu LCP/CLS, hoạt động ngoại tuyến và bảo vệ quyền riêng tư. |

### 1.3. Bảng tham chiếu Design Tokens hiện tại (`css/style.css`)

#### A. Bảng màu 4 biến thể giao diện

| Nhóm / Token | Dark (`:root`) | Light (`[data-theme="light"]`) | Ocean Dark (`[data-learning-mode="ocean"]`) | Ocean Light (`[data-theme="light"][data-learning-mode="ocean"]`) |
| :--- | :--- | :--- | :--- | :--- |
| `--c-primary` / `-hover` | `#3574f0` / `#548af7` | `#0284c7` / `#0369a1` | *(kế thừa Dark)* | *(kế thừa Light)* |
| `--c-teal` / `-hover` / `--c-icon` | `#2f9e95` / `#54b8ae` / `#54b8ae` | `#0d9488` / `#0f766e` / `#0f766e` | *(kế thừa Dark)* | `#0d9488` / `#0f766e` / `#0f766e` |
| `--c-accent` / `-hover` | `#548af7` / `#70a0ff` | `#0284c7` / `#0369a1` | `#38bdf8` / `#7dd3fc` | `#0284c7` / `#0369a1` |
| `--c-text` / `-secondary` / `-muted` | `#eceff4` / `#adb7c7` / `#828fa4` | `#0f172a` / `#475569` / `#64748b` | *(kế thừa Dark)* | *(kế thừa Light)* |
| `--c-bg` / `--c-surface` | `#1b202b` / `#161a24` | `#f8fafc` / `#ffffff` | `#0b1522` / `#08101b` | `#f0f7fb` / `#e6f2f8` |
| `--c-shell` / `--c-panel` / `--c-panel-2` | `#212735` / `#262e3e` / `#2f394c` | `#ffffff` / `#ffffff` / `#f1f5f9` | `#0f1c2d` / `#122236` / `#192d45` | `#ffffff` / `#ffffff` / `#e6f2f8` |
| `--c-deep` | `#1e2636` | `#e0f2fe` | `#0e2438` | `#e0f2fe` |
| `--c-border` / `--c-border-sky` | `#364156` / `#4a648a` | `#e2e8f0` / `rgba(2,132,199,0.25)` | `rgba(56,189,248,0.16)` / `rgba(56,189,248,0.34)` | `rgba(14,116,144,0.16)` / `rgba(2,132,199,0.28)` |
| `--c-success` / `-bg` | `#52b36e` / `#3e8a55` | `#047857` / `#10b981` | *(kế thừa Dark)* | *(kế thừa Light)* |
| `--c-warning` / `-bg` | `#e0a84b` / `#b88228` | `#b45309` / `#f59e0b` | *(kế thừa Dark)* | *(kế thừa Light)* |
| `--c-error` / `-bg` / `--c-danger` | `#e06c75` / `#c24e58` / `#b83b46` | `#be123c` / `#e11d48` / `#be123c` | *(kế thừa Dark)* | *(kế thừa Light)* |
| `--tint-sky` / `--tint-teal` | `rgba(53,116,240,0.16)` / `rgba(84,184,174,0.15)` | `rgba(2,132,199,0.10)` / `rgba(13,148,136,0.10)` | *(kế thừa Dark)* | *(kế thừa Light)* |
| `--tint-success` / `-warning` / `-error` | `rgba(82,179,110,0.15)` / `rgba(224,168,75,0.15)` / `rgba(224,108,117,0.15)` | `#ecfdf5` / `#fffbeb` / `#fff1f2` | *(kế thừa Dark)* | *(kế thừa Light)* |
| Token đặc thù Ocean / Vai trò | `teacher`: `#04202e` + `--c-teal-hover`<br>`admin`: `--tint-sky` + `--c-primary` | `teacher`: `--tint-teal` + `--c-teal-hover` | `--c-biolum: #38bdf8`, `--c-biolum-2: #2dd4bf`, `--c-biolum-glow: rgba(56,189,248,0.14)` | Gradient 5 tầng `.udacity-card__cover--ocean-1..5` |

#### B. Hệ phông chữ, Khoảng cách, Bo góc & Kích thước khung

| Nhóm Token | Giá trị hiện tại (`css/style.css`) | Lưu ý hiệu chỉnh chuẩn |
| :--- | :--- | :--- |
| **Font family** | `--font-sans`: `"Roboto", -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif`<br>`--font-mono`: *(hiện đang trỏ nhầm vào `"Roboto"`)*<br>`--font-code`: `"Roboto Mono", Consolas, monospace` | Sửa ngay `--font-mono: var(--font-code)` để đảm bảo nhất quán dữ liệu định lượng và mã nguồn. |
| **Type scale (`--fs-*` / `--lh-*`)** | `h1`: `48/56px` (`≤640px`: `32/40px`) • `greet`: `36/44px` (`26/34px`) • `h2`: `32/40px` (`24/32px`) • `h3`: `24/32px` (`20/28px`) • `lg`: `20/28px` • `base`: `16/24px` • `sm`: `14/20px` • `xs`: `13/18px` • `2xs`: `12/16px` | Chuyển dần sang `rem` dựa trên `html { font-size: 100% }` để `html[data-font="large"]` (`112.5%` = `18px`) hoạt động toàn cục. |
| **Spacing (`--sp-1..7`)** | `4px` • `8px` • `12px` • `16px` • `24px` • `32px` • `48px` | Tuân thủ chặt lưới nền 8px (bước phụ 4px). |
| **Radius & Shell** | `--r-card: 16px` • `--r-control: 10px` • `--r-pill: 999px` • `--h-topbar: 72px` • `--w-sidebar: 240px` • `--pad-page: 48px` (`≤640px`: `20px`) • `.container`: `1440px` • `.page-content`: `1200px` | Bổ sung `scroll-padding-top: 88px` cho `html` để chống `.topbar` che khuất focus. |

---

## 2. Phần A: Các định luật và nguyên lý thiết kế UI/UX (Laws of UX)

Phần này thiết lập nền tảng khoa học hành vi và nhận thức thị giác cho toàn bộ **40 trang HTML** của **TinHocPortal**. Mọi quyết định về kiến trúc thông tin, bố cục, điều hướng, biểu mẫu và nút hành động (CTA) phải đối chiếu với 06 định luật cốt lõi dưới đây trước khi triển khai và nghiệm thu.

---

### A.1. Luật Hick (Hick's Law / Hick–Hyman Law)

#### 1. Bản chất & Cơ sở khoa học
- **Khái niệm:** Thời gian người dùng cần để đưa ra quyết định tăng theo hàm **logarithm** khi số lượng và độ phức tạp của các lựa chọn tăng lên (William Edmund Hick & Ray Hyman, 1952).
- **Công thức:**
  ```text
  T = b · log₂(n + 1)
  ```
  Trong đó: `T` là thời gian phản hồi quyết định, `n` là số lựa chọn có xác suất ngang nhau, và `b` là hằng số xử lý thực nghiệm (~155 ms).
- **Ý nghĩa với cổng học tập:** Với khối lượng học liệu lớn (5 chương, 37 bài giảng, 24 bài thực hành, bài kiểm tra, quản trị lớp), việc phơi bày toàn bộ lựa chọn đồng cấp cùng lúc sẽ gây *quá tải lựa chọn (choice overload)*. Giải pháp đúng là **tối giản lựa chọn sơ cấp**, **phân cấp rõ ràng** và **hé lộ dần (progressive disclosure)**.

#### 2. Quy tắc thiết kế áp dụng cho TinHocPortal
1. **Giới hạn mục điều hướng cấp 1:** Thanh điều hướng chính không vượt quá **5–6 mục** cho vai trò học tập/giảng dạy và **3–4 mục** cho trang công khai/quản trị. Các mục thứ cấp (Hồ sơ, Cài đặt, Trợ giúp, Đăng xuất) thu gọn vào `#account-menu`.
2. **Mỗi vùng màn hình chỉ có 01 CTA chính duy nhất:** Trong cùng một nhóm nút hành động (hero, card, modal, footer bài học), tối đa **1 nút `.btn--primary` / `.btn-primary`**; các lựa chọn còn lại bắt buộc hạ cấp xuống `.btn-secondary`, `.btn--outline` hoặc `.btn--ghost`.
3. **Bộ lọc ngắn gọn và có trạng thái mặc định:** Nhóm nút lọc ngang (`.filter-row`) chỉ nên chứa **3–4 lựa chọn** loại trừ lẫn nhau; khi có từ 5 giá trị trở lên, chuyển sang `<select>` hoặc thanh tìm kiếm kết hợp bộ lọc.
4. **Phân tầng danh mục học liệu (Progressive Disclosure):** Không đổ phẳng 37 bài giảng ra một danh sách dài; luôn nhóm theo **5 chương** (`.chapter-card`, `#cr-curriculum-accordion`) và mặc định chỉ mở rộng chương đang học.
5. **Giảm trường nhập liệu ban đầu trên Form:** Chỉ giữ trường bắt buộc cho mục tiêu phiên làm việc (Đăng nhập tối đa 2 ô nhập; Đăng ký giữ gọn trong 1 màn hình với phân cụm logic).

#### 3. Ví dụ áp dụng thực tế trên TinHocPortal

| Nhóm thành phần | Màn hình & Phần tử thực tế | Điểm đã đạt | Điểm cần tối ưu / Lưu ý |
| :--- | :--- | :--- | :--- |
| **Thanh điều hướng** | `index.html` (`.site-nav`), `student-dashboard.html`, `teacher-dashboard.html`, `admin-user-management.html` (`.sidebar__nav`), `student-lesson-view.html` (`.cr-nav`) | Phân vai rõ ràng và gọn: Khách có **3 liên kết** (*Chương trình, Cách học, Góp ý*) + 2 CTA; Sinh viên có **5 mục** (*Tổng quan, Bài giảng, Bài tập, Kiểm tra, Kết quả*); Giảng viên có **6 mục**; Quản trị viên có **3 mục**; Classroom giữ **4 liên kết** trên `.cr-nav`. | Mục tài khoản phụ (`#account-menu`) gom 4 tùy chọn hợp lý; cần giữ kỷ luật không thêm mục mới lên `.sidebar__nav` khi mở rộng tính năng, mà gom vào tab con bên trong trang tương ứng. |
| **Danh mục nội dung** | `student-lesson-view.html` (`#cr-curriculum-accordion`, `#state-chapter-list`), `student-dashboard.html` (`#chapter-cards-grid`) | Đóng gói 37 bài giảng vào **5 chương** (hoặc 5 tầng độ sâu Biển sâu `0–11.000m`); trên `#state-chapter-list`, chương 2–5 ở trạng thái `.chapter-card--locked` giúp sinh viên tập trung hoàn thành Chương 1 trước. | Ở trạng thái mở toàn bộ bài học (tài khoản `fullaccess`), cần mặc định chỉ mở (expand) **1 chương hiện tại** trong `#cr-curriculum-accordion` và `#state-chapter-list` để tránh hiển thị đồng thời cả 37 dòng bài giảng. |
| **Bộ lọc & Tìm kiếm** | `student-lesson-view.html` (`.filter-row` 3 nút + `#lesson-search`), `student-my-assignments.html` (`.filter-row` 4 nút), `admin-user-management.html` (`role="search"`) | Lọc bài giảng gồm **3 lựa chọn** (*Tất cả chương, Chưa hoàn thành, Đã hoàn thành*); lọc bài tập gồm **4 trạng thái** (*Cần làm, Chờ chấm, Cần sửa, Đã có điểm*); trang Admin gom 1 ô tìm kiếm + 2 `<select>` (*Vai trò*, *Trạng thái*). | Hiển thị số đếm (badge số lượng) nhất quán trên cả 4 nút lọc ở `student-my-assignments.html` (hiện mới có số `• 2` trên nút *Cần làm*) để người dùng biết ngay nhánh nào có dữ liệu trước khi bấm. |
| **Form đăng nhập / đăng ký** | `pages/login.html`, `pages/register.html` | `login.html` tối giản chỉ gồm **2 ô nhập** (Email, Mật khẩu) + 1 nút chính. `register.html` gói gọn 6 trường thiết yếu vào lưới 2 cột + 2 dòng mật khẩu. | Trên `login.html`, khối `.auth-demo__grid` đang hiển thị sẵn **5 nút tài khoản mẫu** ngay dưới nút Đăng nhập, làm tăng mạnh số lựa chọn. Ở bản triển khai chính thức bắt buộc gỡ bỏ hoàn toàn (trong giai đoạn demo nên thu gọn vào `<details>`). |
| **Nút CTA** | `index.html` (`.hero__actions`), `student-dashboard.html` (`.sdash-resume-btn`, `#state-kmap`), `student-lesson-view.html` (`.cr-footer`) | `index.html` phân tách rõ 1 CTA chính (*Học thử bài Mail Merge* — `.btn-primary`) và 1 CTA phụ (*Xem đề cương 5 chương* — `.btn-secondary`). `.cr-footer` có đúng 1 nút chính (*Bài tiếp theo*). | Trong `#state-kmap` của `student-dashboard.html` đang đặt **2 nút `.btn-primary` cạnh nhau** (*Ôn lại Mail Merge* và *Làm kiểm tra chương 1*), tạo xung đột lựa chọn. Cần hạ *Ôn lại Mail Merge* xuống `.btn-secondary`. |

---

### A.2. Luật Fitts (Fitts's Law)

#### 1. Bản chất & Cơ sở khoa học
- **Khái niệm:** Thời gian di chuyển con trỏ (chuột hoặc ngón tay) tới một mục tiêu là hàm của **khoảng cách** tới mục tiêu và **kích thước** của mục tiêu đó (Paul Fitts, 1954).
- **Công thức (dạng Shannon – MacKenzie, 1992):**
  ```text
  MT = a + b · log₂(D / W + 1)
  ```
  Trong đó: `MT` là thời gian di chuyển, `D` là khoảng cách từ điểm xuất phát tới tâm mục tiêu, `W` là kích thước hiệu dụng của mục tiêu theo hướng di chuyển.
- **Liên kết chuẩn kích thước vùng chạm (chi tiết tại Mục B.2.3):**
  - **Tối thiểu bắt buộc (WCAG 2.2 SC 2.5.8 Level AA):** `≥ 24×24px`.
  - **Khuyến nghị tối ưu (WCAG 2.2 SC 2.5.5 AAA / Apple HIG / Material Design 3):** `44×44px` đến `48×48px`, kèm khoảng cách an toàn tối thiểu `8px` (`--sp-2`) giữa 2 mục tiêu chạm liền kề.

#### 2. Quy tắc thiết kế áp dụng cho TinHocPortal
1. **Chiều cao chuẩn hóa cho điều khiển tương tác:**
   - Nút chính/phụ chuẩn (`.btn`, `.bs .btn`) và ô nhập liệu (`.field__input`, `.form-control`, `.form-select`): duy trì chiều cao **`48px`**.
   - Nút nhỏ (`.btn--sm` / `.btn-sm`): tối thiểu **`40px`** trên desktop và **`≥ 44px`** trên thiết bị cảm ứng / mobile (`≤ 640px`).
   - Toàn bộ nút biểu tượng, phân trang, switch, nút đóng toast/modal và mục điều hướng trên mobile/tablet đạt vùng chạm hiệu dụng tối thiểu **`44×44px`** (có thể mở rộng bằng `padding` hoặc pseudo-element hit-area).
2. **Đặt CTA sát vị trí kết thúc thao tác (giảm `D`, tăng `W`):**
   - Trong form (`login.html`, `register.html`, `#admin-account-form`), nút submit đặt ngay dưới trường cuối và phủ toàn chiều rộng (`w-100`).
   - Trong phòng học (`student-lesson-view.html`), `.cr-footer` cố định ở đáy vùng đọc, neo *Bài trước* ở mép trái và *Bài tiếp theo* ở mép phải (tận dụng hiệu ứng cạnh màn hình).
3. **Tách biệt hành động phá hủy khỏi hành động thường dùng:** Giữ khoảng cách tối thiểu `12px–16px` (`--sp-3`/`--sp-4`) hoặc đường ngăn cách `.account-menu__sep` giữa các mục thường và *Đăng xuất* / *Vô hiệu hóa*.
4. **Toàn bộ hàng/thẻ điều hướng là vùng bấm:** Áp dụng `display: flex/block` full-width cho `.nav-item`, `.account-menu__item`, `.next-lesson`, `.ocean-ladder__item`.

#### 3. Ví dụ áp dụng thực tế trên TinHocPortal

| Nhóm thành phần | Màn hình & Phần tử thực tế | Điểm đã đạt | Điểm cần tối ưu / Lưu ý |
| :--- | :--- | :--- | :--- |
| **Nút CTA** | `login.html`, `register.html` (`.btn-primary.w-100`), `student-dashboard.html` (`.sdash-resume-btn`), `student-lesson-view.html` (`#cr-next-btn`), `student-my-assignments.html` (`.assign-card .btn-primary`) | Nút chuẩn cao **`48px`** (`--r-control: 10px`), nút gửi form trên `login.html` và `register.html` phủ `w-100` ngay sát trường cuối cùng — tối ưu đồng thời cả `W` lớn và `D` nhỏ. | Trên `student-dashboard.html`, nút `.sdash-resume-btn` dùng `.btn-sm` (`40px`); ở màn hình `≤ 640px` cần mở rộng full-width và nâng chiều cao tối thiểu `44px`. |
| **Điều hướng & Classroom** | `.sidebar__nav .nav-item` (`44px`), `.topbar__user`, `student-lesson-view.html` (`#cr-drawer-toggle`, `.cr-toggle-btn`) | `.nav-item` desktop cao **`44px`** và rộng hết sidebar (`240px`); `.account-menu` tách *Đăng xuất* bằng `.account-menu__sep`. | **Khắc phục vùng chạm `< 44px`:** `.cr-toggle-btn` (`32×32px`), `.nav-item` ở `≤ 1024px` (`36px`), `.sidebar__utility` (`36px`), `.mode-switcher [data-mode]` (`30px` desktop / `28px` mobile) — xem bảng chuẩn hóa chi tiết tại Mục B.2.3. |
| **Bộ lọc, Phân trang & Thông báo** | `student-my-assignments.html` (`.filter-row`), `admin-user-management.html` (`role="search"`), `.pagination__page`, `.toast__close`, `.switch__track` | Bộ lọc 4 cột và thanh tìm kiếm/lọc Admin dùng kích thước chuẩn **`48px`** đặt ngay trên danh sách (`D` ngắn). | `.pagination__page` (`26×26px`), `.omap-haze-btn` (`26px`) và `.toast__close` (chỉ có `font-size: 20px`, không có `min-width/min-height`) quá nhỏ; cần nâng ngay theo ngưỡng Mục B.2.3. |
| **Form đăng nhập / đăng ký** | `pages/login.html` (`.field__toggle`, checkbox *Ghi nhớ*), `pages/register.html` (checkbox *Điều khoản*) | Ô nhập cao **`48px`** với `g-3` (`16px`) tránh chạm nhầm; `<label class="form-check">` bao bọc cả checkbox lẫn chữ mở rộng vùng bấm. | Nút `Hiện` mật khẩu (`.field__toggle`) trên `login.html` cần vùng chạm tối thiểu `44×44px`, bổ sung `aria-label`/`aria-pressed`, và áp dụng tương tự cho ô mật khẩu tại `register.html`. |
| **Danh mục nội dung** | `student-lesson-view.html` (`.lesson-row`), `index.html` (`.next-lesson`), `student-dashboard.html` (`.udacity-grid`) | Thẻ `.next-lesson` trên `index.html` biến toàn bộ khối thẻ thành một liên kết `<a>` lớn, tối đa hóa `W`. | Trong `#state-chapter-list` của `student-lesson-view.html`, mỗi `.lesson-row` chỉ cho bấm ở nút nhỏ mép phải; nên mở rộng vùng bấm cho cả tiêu đề bài học để giảm quãng di chuyển chuột. |

---

### A.3. Luật Jakob (Jakob's Law)

#### 1. Bản chất & Cơ sở khoa học
- **Khái niệm:** Người dùng dành phần lớn thời gian trên **các trang web khác**, nên họ kỳ vọng hệ thống của bạn vận hành theo **cùng mô hình quen thuộc** (Jakob Nielsen, 2000).
- **Cơ sở nhận thức:** Người học mang theo **mô hình tâm trí (Mental Model)** từ Coursera, Udacity, Google Classroom, Canvas LMS và chuẩn web hiện đại. Tuân thủ quy ước quen thuộc giúp sinh viên dồn toàn bộ năng lượng nhận thức cho môn **CSE122** thay vì phải học cách dùng giao diện.

#### 2. Quy tắc thiết kế áp dụng cho TinHocPortal
1. **Giữ nguyên cấu trúc vỏ ứng dụng chuẩn LMS (App Shell):**
   - Logo **TinHocPortal** cố định ở góc trên bên trái (`topbar__brand`), bấm vào quay về trang chủ.
   - Điều hướng chính ở sidebar trái (`240px`) trên desktop và thanh ngang trên cùng ở `≤ 1024px`; cụm tài khoản (`.topbar__user`) cố định ở góc trên bên phải.
   - Phòng học Classroom Mode (`student-lesson-view.html`) giữ chuẩn Udacity/Coursera: mục lục ở ngăn kéo trái (`.cr-drawer`), nội dung học ở giữa (`.cr-stage`), điều hướng *Bài trước / Bài tiếp theo* cố định ở đáy (`.cr-footer`).
2. **Bảo toàn tính quen thuộc khi chuyển chế độ Biển sâu (`ocean`):**
   - Chế độ `ocean` chỉ thay đổi **ẩn dụ trực quan & bảng màu** (`--c-bg`, `--c-biolum`, `.ocean-ladder`, `.depth-ticker`), **tuyệt đối không thay đổi vị trí điều hướng, nhãn chức năng, cấu trúc 5 chương hay luồng làm bài**.
3. **Tuân thủ quy ước tương tác tiêu chuẩn cho Form, Bảng và Modal:**
   - Ô tìm kiếm dùng `type="search"`; liên kết *Quên mật khẩu?* đặt ngay hàng *Ghi nhớ đăng nhập* trên nút *Đăng nhập*; checkbox đồng ý điều khoản tại `register.html` **không tích sẵn** và gắn liên kết tới văn bản điều khoản thật (đồng thời là yêu cầu pháp lý tại Mục C.1).
   - Modal xác nhận (`#logout-confirm`) và menu (`#account-menu`) phải hỗ trợ phím `Esc`, quản lý focus trap và trả focus về nút mở khi đóng.
4. **Nhất quán nhãn và số liệu trên toàn cổng:** Mọi trang và thẻ `meta` phải dùng một nguồn sự thật duy nhất về quy mô khóa học (**37 bài giảng / 24 bài thực hành**).

#### 3. Ví dụ áp dụng thực tế trên TinHocPortal

| Nhóm thành phần | Màn hình & Phần tử thực tế | Điểm đã đạt | Điểm cần tối ưu / Lưu ý |
| :--- | :--- | :--- | :--- |
| **Thanh điều hướng** | 40 trang HTML (`.site-header`, `.topbar`, `.sidebar`, `.cr-shell`) | Chuẩn LMS: Logo trái → Ngữ cảnh khóa học giữa → Tài khoản phải; trang hiện tại đánh dấu `aria-current="page"` và `.nav-item--active`; phòng học có nút ẩn/hiện mục lục `#cr-drawer-toggle`. | `#account-menu` và `#logout-confirm` dùng CSS `:target` thuần nên không đóng được bằng `Esc`, không có focus trap và làm thay đổi URL hash — cần nâng cấp bằng JS hoặc Bootstrap Dropdown/Modal từ `bootstrap.bundle.min.js`. |
| **Danh mục nội dung** | `index.html` (`.learning-preview` vs `.ocean-depth-card`), `student-dashboard.html`, `student-lesson-view.html` | Khi chuyển giữa `standard` và `ocean` qua `.mode-switcher`, giữ nguyên đúng thứ tự 5 chương và 100% tiến độ học. | **Sai lệch số liệu phá vỡ niềm tin:** `topbar__rail` ở `student-my-assignments.html`, `admin-user-management.html`, `settings.html` và `meta[name="description"]` của `index.html` còn ghi **31 bài giảng / 18 thực hành**, mâu thuẫn với **37 bài giảng / 24 thực hành**. Cần đồng bộ từ `js/store.js`. |
| **Bộ lọc & Tìm kiếm** | `student-lesson-view.html` (`#lesson-search`), `student-my-assignments.html` (`.filter-row`), `admin-user-management.html` (`role="search"`) | Đặt thanh tìm kiếm + bộ lọc ngay phía trên danh sách dữ liệu, hỗ trợ gõ lọc nhanh theo họ tên, mã số, email, lớp. | Trên `admin-user-management.html`, trạng thái tải hiện dòng chữ tĩnh *"Đang tải danh sách tài khoản..."* thay vì `.skeleton`; cần thêm `aria-live="polite"` khi kết quả lọc thay đổi. |
| **Form đăng nhập / đăng ký** | `pages/login.html`, `pages/register.html` | Nhãn nằm trên ô nhập, có `autocomplete` đúng chuẩn (`email`, `current-password`, `new-password`), liên kết chuyển qua lại Đăng nhập / Đăng ký ở chân thẻ. | Trên `register.html`, checkbox *"Tôi đồng ý với điều khoản sử dụng."* đang bị **`checked` sẵn** và không bấm mở được văn bản điều khoản — trái cả quy ước web lẫn Điều 9 Luật 91/2025/QH15. |
| **Nút CTA & Trạng thái** | Toàn bộ hệ thống `.btn--*` / `.bs .btn-*` | Hệ màu ngữ nghĩa theo chuẩn quốc tế: xanh dương (`--c-primary`) hành động chính, xanh lá (`--c-success`) hoàn thành, vàng hổ phách (`--c-warning`) cảnh báo, đỏ (`--c-error`/`--c-danger`) lỗi và xóa. | `.btn` thuần trong `css/style.css` **thiếu trạng thái `:active`** (chỉ có ở `.bs .btn`), gây phản hồi bấm không đồng nhất giữa các vùng giao diện. |

---

### A.4. Nguyên lý Gestalt (Gestalt Principles)

#### 1. Bản chất & Cơ sở khoa học
Tâm lý học Gestalt (Wertheimer, Koffka, Köhler) chỉ ra não bộ tự động tổ chức các phần tử thị giác thành cấu trúc có nghĩa theo 05 nguyên lý cốt lõi đối với cổng học tập:
1. **Gần gũi (Proximity):** Các phần tử đặt gần nhau thuộc cùng nhóm; khoảng cách ngoài nhóm (*outer spacing*) phải lớn hơn rõ rệt khoảng cách trong nhóm (*inner spacing*).
2. **Tương đồng (Similarity):** Phần tử cùng hình dáng, màu sắc, kiểu chữ hoặc kích thước được nhận diện có cùng vai trò.
3. **Vùng chung (Common Region):** Phần tử nằm chung trong khung viền (`--c-border`) hoặc bề mặt tách biệt (`--c-panel`, `--c-panel-2`) được hiểu là một khối độc lập.
4. **Liên tục (Continuity):** Mắt tự nhiên đi theo trục căn lề hoặc đường dẫn tiến độ liên tục (breadcrumb, 4 nhịp bài học, thước độ sâu `0–11.000m`).
5. **Phân cấp thị giác (Visual Hierarchy):** Kết hợp cỡ chữ, độ đậm, tương phản màu và độ nổi bề mặt để dẫn mắt theo trình tự **Tiêu đề / CTA chính → Tóm tắt → Chi tiết phụ**.

#### 2. Quy tắc thiết kế áp dụng cho TinHocPortal
1. **Tỷ lệ khoảng cách theo hệ token 4px/8px (`--sp-1..7`):**
   - Nhãn ↔ Ô nhập liệu hoặc Tiêu đề ↔ Mô tả phụ: **`4px–8px`** (`--sp-1`/`--sp-2`).
   - Giữa các trường cùng nhóm form hoặc mục cùng danh sách: **`12px–16px`** (`--sp-3`/`--sp-4`).
   - Giữa các khối/section độc lập: **`24px–32px`** (`--sp-5`/`--sp-6`), đảm bảo khoảng cách ngoài ≥ **1,5×–2×** khoảng cách trong.
2. **Phân tầng bề mặt (Surface Elevation) nhất quán:** Nền trang `--c-bg` → Vỏ điều hướng `--c-shell` → Thẻ nội dung `--c-panel` (`--r-card: 16px`, `1px solid var(--c-border)`) → Khối lồng bên trong `--c-panel-2`.
3. **Thang chữ & độ tương phản 3 cấp:** Cấp 1 (`--fs-h1`/`--fs-greet`/`--fs-h2`, `--c-text`) → Cấp 2 (`--fs-h3`/`--fs-lg`, `--c-text`) → Cấp 3 (`--fs-base` `--c-text`, `--fs-sm` `--c-text-secondary`, `--fs-xs`/`--fs-2xs` `--c-text-muted` đã hiệu chỉnh đạt WCAG AA).
4. **Tính tương đồng có kỷ luật:** Mọi thẻ chương `.udacity-grid`, thẻ bài tập `.assign-card` và hàng bảng `.bs .table` dùng chung cấu trúc dữ liệu, vị trí badge và vị trí CTA.
5. **Duy trì trục liên tục cho tiến trình học:** Hiển thị chỉ báo tuyến tính: `.beat-strip`, `.lesson-breadcrumb`, `.ocean-ladder` và `.prog-row__track`.

#### 3. Ví dụ áp dụng thực tế trên TinHocPortal

| Nhóm thành phần | Màn hình & Phần tử thực tế | Điểm đã đạt | Điểm cần tối ưu / Lưu ý |
| :--- | :--- | :--- | :--- |
| **Dashboard & Danh mục** | `student-dashboard.html` (`.sdash-layout`, `.sdash-continue`, `.udacity-grid`, `.yp-card`), `index.html` (`.ocean-ladder`) | **Vùng chung & Phân cấp rõ:** Khối *Tiếp tục học* đứng đầu cột chính, tách khỏi *Lộ trình 5 chương* bằng `--sp-6` (`32px`); `.yp-card` gom chỉ số tiến độ vào cột riêng; `.ocean-ladder` thể hiện rõ **Liên tục**. | Kiểm toán Mục B.2.1 xác nhận `--c-text-muted` (`#828fa4` trên `--c-panel: #262e3e`) chỉ đạt **4.16:1** (< 4.5:1); cần nâng lên `#8f9db3` hoặc `#94a3b8` để vừa phân cấp vừa dễ đọc. |
| **Điều hướng & Phòng học** | `student-lesson-view.html` (`.cr-drawer`, `.beat-strip`, `.reading-card`, `#lesson-anchor-card`, `.cr-footer`) | **Vùng chung + Liên tục tốt:** `.cr-drawer` tách nền khỏi `.cr-stage`; bài học dẫn mắt dọc liền mạch từ `beat-strip` → `breadcrumb` → `video/reading` → `lab` → `inline-check` → `Chốt ý chính`. | Trên `≤ 1024px`, khi `.sidebar` chuyển thành thanh ngang phía trên, cần giữ khoảng đệm tách bạch giữa thanh điều hướng vai trò và `.page-title`. |
| **Bộ lọc & Bảng dữ liệu** | `admin-user-management.html` (`role="search"` + `.card > .table-responsive`), `student-my-assignments.html` (`.filter-row` + `.assign-card`) | 4 nút lọc cùng kích thước/kiểu dáng, chỉ khác `.is-on`; thanh tìm kiếm Admin đặt sát trên bảng dữ liệu thể hiện đúng phạm vi tác động. | Trên `≤ 640px`, bảng `.table` cũ chuyển thành card (`td[data-label]`) còn `.bs .table` cuộn ngang — cần thống nhất 1 quy chuẩn rõ ràng giữa bảng nhiều cột và ít cột để giữ **Tính tương đồng**. |
| **Form xác thực & Quản trị** | `pages/login.html` (`.auth-card`), `pages/register.html`, `admin-user-management.html` (`#account-editor`) | Toàn bộ trường nằm gọn trong `.auth-card` bo góc `16px`; các cặp trường liên quan trên `register.html` (*Họ tên – Mã SV*, *Email – Lớp*) xếp lưới `row g-3` tách biệt với nhóm mật khẩu. | Biến `--font-mono` đang trỏ nhầm `"Roboto"` trong khi `.font-monospace` của Bootstrap dùng monospace thật — gây mất đồng nhất chữ số định lượng (cần gán `--font-mono: var(--font-code)`). |
| **Nút CTA** | Toàn bộ hệ thống `.btn--*` vs `.bs .btn-*` | Phân tầng rõ bằng màu nền và độ nổi (filled chính, phẳng phụ, viền mảnh bổ trợ). | Một số trang như `student-lesson-view.html` pha trộn cả `.btn-secondary` lẫn `.btn--secondary`; cần kiểm soát chặt qua `css/bs-bridge.css` và đồng nhất dần về 1 bộ class. |

---

### A.5. Luật Miller (Miller's Law)

#### 1. Bản chất & Cơ sở khoa học
- **Khái niệm:** Trí nhớ làm việc (working memory) trung bình chỉ lưu giữ khoảng **`7 ± 2` đơn vị thông tin (chunks)** tại một thời điểm (George A. Miller, 1956); nghiên cứu nhận thức hiện đại (Nelson Cowan, 2001) thu hẹp ngưỡng xử lý tức thời xuống **`4 ± 1` khối**.
- **Cơ chế cốt lõi — Phân khối (Chunking):** Thay vì trình bày chuỗi dài và phẳng, cần gom các phần tử liên quan thành từng khối có nghĩa (3–5 đơn vị/nhóm). Con số `7 ± 2` không phải quy định phải đặt đúng 7 mục menu, mà là trần cảnh báo quá tải nhận thức.

#### 2. Quy tắc thiết kế áp dụng cho TinHocPortal
1. **Nhóm điều hướng và thẻ KPI theo ngưỡng Cowan (`4 ± 1`):** Tối đa **4 thẻ KPI/hàng** (như `#teacher-stats-grid`); điều hướng chính **3–6 mục**.
2. **Phân khối học liệu nhiều tầng (Multi-level Chunking):** Toàn khóa (37 bài) → **5 chương** (6–8 bài/chương, gọn trong `7 ± 2`) → Mỗi bài giảng chia theo **4 nhịp (4-beat lesson)** với danh sách bước cốt lõi `≤ 5–7` bước.
3. **Giới hạn mật độ thông tin trên thẻ (Card Density):** Mỗi thẻ bài tập (`.assign-card`) hoặc thẻ chương (`.udacity-grid`) chỉ hiển thị tối đa **3–4 điểm dữ liệu** (Mã/Chương, Tiêu đề, Tiến độ/Hạn nộp, 1 CTA).
4. **Phân cụm biểu mẫu dài (Form Chunking):** Biểu mẫu có > 4–5 trường (`register.html`, `#admin-account-form`) tách thành **2–3 cụm ngữ nghĩa** rõ ràng.
5. **Độ dài dòng đọc (Measure):** Giới hạn đoạn văn lý thuyết và mô tả phụ ở mức **`45–75 ký tự/dòng`** (`max-width: 60ch–68ch`).

#### 3. Ví dụ áp dụng thực tế trên TinHocPortal

| Nhóm thành phần | Màn hình & Phần tử thực tế | Điểm đã đạt | Điểm cần tối ưu / Lưu ý |
| :--- | :--- | :--- | :--- |
| **Danh mục nội dung** | `student-dashboard.html` (5 chương), `student-lesson-view.html` (4-beat lesson, Mail Merge 5 bước, Chương 1 gồm 8 bài) | Chunking bài bản ở 3 tầng: **5 chương**, **6–8 bài/chương**, **4 bước học/bài**; 5 tầng độ sâu Biển sâu là mốc neo trí nhớ rất hiệu quả. | Tại `#state-kmap` trên `student-dashboard.html`, danh sách kỹ năng trong `.kmap-branch__list` đang viết bằng văn bản ngắt dòng trong 1 thẻ `<p>`; nên chuyển sang `<ul><li>` để tăng tốc độ quét mắt. |
| **Thanh điều hướng** | `.sidebar__nav`, `.site-nav`, `.cr-nav`, `.topbar__context` | Tất cả thanh điều hướng giữ trong **3–6 mục** (Khách 3, Admin 3, Classroom 4, Sinh viên 5, Giảng viên 6). | Trong `.topbar__context` của `admin-user-management.html` đang gom 4 cụm thông tin trên 1 dòng và lặp chữ *"CSE122"* (*CSE122 • Tin học đại cương \| CHƯƠNG TRÌNH CSE122 \| ...*); nên lược bớt cụm trùng lặp. |
| **Bộ lọc & Tìm kiếm** | `student-my-assignments.html` (4 nút), `student-lesson-view.html` (3 nút), `admin-user-management.html` (1 tìm kiếm + 2 `<select>`) | Số tiêu chí lọc nằm gọn ở **3–4 đơn vị**, vừa đúng khả năng đối chiếu tức thời của trí nhớ làm việc. | Bổ sung nút *"Xóa bộ lọc"* xuất hiện khi đang kích hoạt nhiều bộ lọc đồng thời trên `admin-user-management.html` để tránh người dùng quên trạng thái lọc. |
| **Form nhiều trường** | `pages/register.html` (6 trường), `admin-user-management.html` (`#admin-account-form`, 6 trường) | `register.html` tách 4 trường định danh vào `row g-3` và nhóm mật khẩu xuống dưới kèm dòng gợi ý quy tắc ngay tại chỗ. | `#admin-account-form` xếp liền 6 ô nhập chưa có nhãn phân cụm; nên chia 2 cụm nhẹ (*Thông tin cơ bản* và *Phân quyền & Trạng thái*) khi mở rộng thêm trường. |
| **Nút CTA & Thẻ tác vụ** | `student-my-assignments.html` (`.assign-card`), `teacher-dashboard.html` (`#teacher-stats-grid`) | Mỗi `.assign-card` chứa đúng 4 đơn vị thông tin (quét trong < 2 giây); hàng KPI giảng viên đặt đúng **4 thẻ/hàng** (`col-xl-3`). | Trên `student-dashboard.html`, kiểm soát để `#custom-route-banner` và `#sdash-haze-banner` không hiển thị quá 2 banner đồng thời làm đẩy lưới 5 chương xuống sâu. |

---

### A.6. Quy tắc 80/20 (Pareto Principle)

#### 1. Bản chất & Cơ sở khoa học
- **Khái niệm:** Khoảng **80% giá trị sử dụng** của hệ thống đến từ **20% tính năng cốt lõi** (Vilfredo Pareto; ứng dụng vào quản trị chất lượng bởi Joseph Juran).
- **Phân bổ tác vụ trọng tâm trên TinHocPortal:**
  - `guest`: Xem nhanh đề cương 5 chương & học thử bài Mail Merge → Đăng ký/Đăng nhập.
  - `student`: Bấm *Tiếp tục học* → Học/thực hành trong Classroom → Nộp bài tập đến hạn & làm kiểm tra.
  - `teacher`: Xem bài chờ chấm → Chấm bài/phản hồi → Giao bài cho lớp.
  - `admin`: Tìm kiếm/cập nhật trạng thái tài khoản → Cấu hình khung chương trình.

#### 2. Quy tắc thiết kế áp dụng cho TinHocPortal
1. **Đưa 20% tác vụ cốt lõi lên khung nhìn đầu tiên (Above the Fold):** Hành động tần suất cao nhất của mỗi vai trò xuất hiện ngay khi mở trang, không cần cuộn, gắn `.btn-primary`.
2. **Đẩy 80% tác vụ phụ vào cấp truy cập 2:** Cài đặt giao diện, Hồ sơ, Đổi mật khẩu, Trợ giúp đặt trong `#account-menu` và `settings.html`/`profile.html`.
3. **Ưu tiên nguồn lực kiểm thử cho 8 màn hình "Đường dẫn vàng" (Golden Paths):** `index.html`, `login.html`, `student-dashboard.html`, `student-lesson-view.html`, `student-my-assignments.html`, `student-practice-do.html`, `teacher-dashboard.html`/`teacher-grading.html`, và `admin-user-management.html`.
4. **Mặc định thông minh (Smart Defaults):** Tự động chọn sẵn bộ lọc hoặc lựa chọn phổ biến nhất (tab *Cần làm* trên `student-my-assignments.html`, lớp `CSE122.01` trên `register.html`). *(Lưu ý: không áp dụng mặc định chọn sẵn cho checkbox đồng ý pháp lý).*

#### 3. Ví dụ áp dụng thực tế trên TinHocPortal

| Nhóm thành phần | Màn hình & Phần tử thực tế | Điểm đã đạt | Điểm cần tối ưu / Lưu ý |
| :--- | :--- | :--- | :--- |
| **Luồng chính & CTA** | `index.html` (*Học thử bài Mail Merge*), `student-dashboard.html` (`.sdash-continue`), `teacher-dashboard.html`, `student-lesson-view.html` (`#cr-next-btn`) | Vừa vào `student-dashboard.html` có ngay khối *Tiếp tục học* đúng bài dở; `index.html` đưa *Học thử* lên CTA số 1 để trải nghiệm ngay không cần đăng ký. | Trên `teacher-dashboard.html`, topbar báo **`12 bài chờ chấm`** nhưng 2 CTA đầu trang lại là *Giao bài* và *Tạo bài thực hành*; nên bổ sung lối tắt nổi bật *Chấm bài ngay (12)* lên vị trí ưu tiên đầu trang. |
| **Thanh điều hướng** | `.sidebar__nav` + `#account-menu` | Tách rạch ròi 20% điểm đến hằng ngày trên `.sidebar__nav` và 80% tác vụ phụ trong `#account-menu`. | Đảm bảo sinh viên bật/tắt nhanh chế độ `standard`/`ocean` hoặc cỡ chữ lớn trong ≤ 2 thao tác mà không làm chật sidebar. |
| **Bộ lọc & Tìm kiếm** | `student-my-assignments.html` (mặc định *Cần làm*), `admin-user-management.html` (`#admin-user-search` chiếm `col-md-6`) | Chọn sẵn tab **Cần làm** (đúng mục đích chính khi mở trang Bài tập); dành 50% chiều rộng thanh công cụ Admin cho ô tìm kiếm. | Trên `student-lesson-view.html` (`#state-chapter-list`), nên ghim nổi bật bài kế tiếp cần học ngay đầu danh sách cho sinh viên đang học dở. |
| **Chuyển đổi học thử** | `pages/visitor-practice-preview.html` → `pages/register.html` | `register.html` chọn sẵn lớp phổ biến `CSE122.01` giúp rút ngắn thao tác đăng ký. | Bổ sung CTA chuyển thẳng sau khi hoàn thành bài học thử sang `register.html` kèm thông điệp *"Đăng ký để lưu tiến độ học thử"*. *(Cân nhắc bỏ tích sẵn "Ghi nhớ đăng nhập" trên `login.html` nếu dùng nhiều tại phòng máy chung).* |
| **Nội dung trọng tâm** | `student-lesson-view.html` (`#lesson-anchor-card`) | Khối *Chốt ý chính* tóm lược đúng **20% kiến thức hay ra thi** (như lời nhắc kiểm tra `Preview Results` trước `Finish & Merge`), hỗ trợ ôn tập nhanh. | Ưu tiên triển khai hoàn chỉnh `.skeleton`, `data-font="large"` dạng `rem` và kiểm thử mobile `390px` trên **8 màn hình Đường dẫn vàng** trước các trang phụ. |

---

### A.7. Ma trận kiểm duyệt nhanh theo Laws of UX

| Định luật / Nguyên lý | Thành phần trọng điểm trên TinHocPortal | Ngưỡng / Tiêu chí kiểm duyệt bắt buộc |
| :--- | :--- | :--- |
| **Luật Hick** | `.site-nav`, `.sidebar__nav`, `.cr-nav`, `#cr-curriculum-accordion`, `.filter-row`, `login.html`, Nhóm CTA | • Menu cấp 1: **≤ 6 mục** (`guest`/`admin`: 3–4; `student`: 5; `teacher`: 6).<br>• Tối đa **01 nút `.btn-primary`/`.btn--primary`** trong cùng nhóm hành động.<br>• `.filter-row` ngang: **≤ 4 lựa chọn**; ≥ 5 giá trị dùng `<select>`/search.<br>• Mặc định mở rộng **01 chương hiện tại**; gỡ nút tài khoản demo công khai ở bản production. |
| **Luật Fitts** | `.btn`, `.form-control`, `.cr-toggle-btn`, `.mode-switcher`, `.pagination__page`, `.toast__close`, Nav mobile | • Nút chuẩn & ô nhập: cao **`48px`** (`.btn--sm` ≥ `40px` desktop, ≥ `44px` mobile).<br>• Mọi vùng chạm mobile/tablet: **≥ `44×44px`** (tuyệt đối không dưới ngưỡng WCAG AA `24×24px`).<br>• Khoảng hở giữa 2 mục tiêu chạm: **≥ `8px`** (`--sp-2`); hành động phá hủy cách nhóm thường **≥ `12–16px`**.<br>• Nút submit form đạt **`w-100`** sát dưới trường nhập cuối. |
| **Luật Jakob** | `.app-shell`, `.cr-shell`, `standard` vs `ocean`, Form xác thực, `#account-menu`, `#logout-confirm` | • Cố định trục: Logo trái → Ngữ cảnh giữa → Tài khoản phải; Sidebar trái `240px` trên desktop.<br>• Chế độ `ocean` không thay đổi vị trí điều hướng, thứ tự 5 chương hay luồng làm bài.<br>• Checkbox điều khoản (`register.html`) **không tích sẵn** và có liên kết mở được.<br>• Modal/Menu hỗ trợ phím `Esc` & focus trap; đồng nhất **37 bài giảng / 24 thực hành** trên 40 trang. |
| **Nguyên lý Gestalt** | `student-dashboard.html`, `student-lesson-view.html`, `.assign-card`, `.bs .table`, `css/style.css`, `css/bs-bridge.css` | • **Gần gũi:** Khoảng cách ngoài (`24–32px`) ≥ **1,5×–2×** khoảng cách trong (`8–12px`).<br>• **Tương đồng:** Đồng nhất `.btn-*`/`.btn--*`, sửa `--font-mono`, chuẩn hóa bảng responsive.<br>• **Vùng chung & Liên tục:** Phân tầng `--c-bg → --c-shell → --c-panel`; giữ trục liền mạch `.beat-strip`, `.ocean-ladder`.<br>• **Phân cấp thị giác:** Đủ 3 cấp chữ, tương phản đạt WCAG 2.2 AA. |
| **Luật Miller** | 5 chương / 37 bài giảng, Bài học 4 nhịp, `#teacher-stats-grid`, `.assign-card`, Form nhiều trường | • Phân khối trong ngưỡng **`4 ± 1` khối chính** (5 chương) và **`7 ± 2` mục con/khối** (6–8 bài/chương).<br>• Tối đa **4 thẻ KPI/hàng**; mỗi thẻ bài tập/chương **≤ 4 trường dữ liệu**.<br>• Form > 5 trường phân cụm ngữ nghĩa; danh sách bước dùng `<ul>/<ol>` (`≤ 5–7` bước/cụm); độ rộng đoạn đọc **`55–75 ký tự/dòng`**. |
| **Quy tắc 80/20** | Khung nhìn đầu trang của 4 vai trò, `#lesson-anchor-card`, `visitor-practice-preview.html` | • Tác vụ cốt lõi của mỗi vai trò nằm ngay **Above the Fold**.<br>• Áp dụng mặc định thông minh cho bộ lọc tần suất cao nhất (không áp dụng cho consent pháp lý).<br>• 80% cấu hình phụ đặt tại `#account-menu` / `settings.html`.<br>• Ưu tiên QA toàn diện cho **8 màn hình Đường dẫn vàng** trước các trang phụ. |

---

## 3. Phần B: Các chuẩn thiết kế giao diện Web (Web Design Standards)

Phần này quy chuẩn hóa hệ thống lưới, khoảng cách, điểm gãy responsive, khả năng tiếp cận **WCAG 2.2 mức AA**, kiểu chữ, trạng thái thành phần, **Core Web Vitals** và kiến trúc Design System cho **TinHocPortal**.

---

### B.1. Bố cục & Hệ thống lưới (Layout, Spacing & Breakpoints)

#### B.1.1. Hệ thống lưới 12 cột trên nền Bootstrap 5.3.9 phạm vi `.bs`

Nhờ cô lập selector bằng `:where(.bs)` (specificity = `0`) trong `vendor/bootstrap/5.3.9/bootstrap.scoped.min.css` và cầu nối token `css/bs-bridge.css`, hệ lưới 12 cột Bootstrap vận hành an toàn bên cạnh `css/style.css`:

- **Container:** `.container` (trang công khai & header) đặt `max-width: 1440px`; `.page-content` (App Shell nội bộ) đặt `max-width: 1200px`; khối đọc lý thuyết (`.reading-card`) đặt `max-width: 68ch`.
- **Columns & Gutters:** Hệ lưới 12 cột (`.row` + `.col-*`) với rãnh lưới bám hệ 8px: `row g-3` (`16px` = `--sp-4`) cho lưới thẻ mật độ cao/form, và `row g-4` (`24px` = `--sp-5`) cho phân vùng chính của trang.

| Ngữ cảnh / Trang điển hình | Cấu trúc khung (Shell) | Tỷ lệ phân cột (Desktop) | Hành vi thu gọn (Tablet / Mobile) |
| :--- | :--- | :--- | :--- |
| **Trang công khai (`guest`)** (`index.html`, `visitor-course-overview.html`) | `.site-header` (`72px`) + `.container` (`1440px`) + Footer | Hero `7/5` hoặc `6/6`; Lưới 5 chương `4/4/4` (3 cột) | Tablet: 2 cột (`col-md-6`); Mobile: 1 cột (`col-12`) |
| **App Shell Dashboard** (`student-dashboard.html`, `teacher-dashboard.html`, `admin-dashboard.html`) | `.sidebar` (`240px`) + `.topbar` (`72px`) + `.page-content` (`1200px`) | **Main / Aside = 8 / 4** (`col-lg-8` nội dung chính + `col-lg-4` tiến độ, `.ocean-ladder`) | `≤ 991.98px` *(hiện tại `≤ 1024px`)*: Sidebar thành thanh ngang trên cùng; khối `8/4` xếp dọc `12/12` |
| **Thực hành & Chấm bài** (`student-practice-detail.html`, `teacher-grading.html`, `teacher-analysis.html`) | App Shell chuẩn | **Main / Aside = 7 / 5** (`col-lg-7` đề bài/bài nộp + `col-lg-5` bảng chấm, tiêu chí) | Xếp dọc `12/12`, ưu tiên vùng thao tác chính lên trên |
| **Phòng học Classroom Mode** (`student-lesson-view.html`) | `.cr-shell` (`.cr-topbar` + `.cr-nav` + `.cr-drawer` + `.cr-footer`) | `.cr-drawer` (`288px`) + Khung bài giảng 4-beat ở giữa | `≤ 991.98px` *(hiện tại `≤ 960px`)*: Ẩn `.cr-nav`, `.cr-drawer` thành ngăn kéo trượt `position: fixed; width: 288px` |
| **Xác thực (`login`, `register`, `reset-password`)** | Khung tập trung không sidebar | 1 cột trung tâm `max-width: 440px–480px` | Mobile: Full-width với đệm trang `20px` |

#### B.1.2. Hệ thống khoảng cách (Spacing 4px / 8px Base Grid)

Áp dụng **lưới nền 8px (8-point Grid)** kết hợp bước phụ **4px** để hình ảnh và viền sắc nét trên mọi tỷ lệ màn hình (`1x`, `1.5x`, `2x`, `3x`):

| Token CSS | Giá trị | Bội số | Phạm vi ứng dụng chuẩn trong TinHocPortal |
| :--- | :---: | :---: | :--- |
| `--sp-1` | `4px` | `0.5 × 8px` | Khoảng cách ô nhập ↔ `.field__error`; khoảng hở icon trong badge/tag; đệm chip nhỏ. |
| `--sp-2` | `8px` | `1 × 8px` | Khoảng cách `<label>` ↔ `.field__input`; khoảng hở tối thiểu giữa 2 nút liền kề; gap icon ↔ chữ trong `.btn`/`.nav-item`. |
| `--sp-3` | `12px` | `1.5 × 8px` | Padding dọc nội bộ danh sách nhỏ (`.nav-item`, `.step-row`); gap giữa các nút lọc trong `.filter-row`. |
| `--sp-4` | `16px` | `2 × 8px` | Khoảng cách chuẩn giữa các trường trong biểu mẫu (`.field`); padding thẻ trên mobile (`≤ 640px`); gutter `g-3`. |
| `--sp-5` | `24px` | `3 × 8px` | Padding chuẩn bên trong thẻ/panel desktop (`.card`, `.panel`, `.modal`); gutter chính `g-4`; khoảng cách tiêu đề khu vực ↔ nội dung. |
| `--sp-6` | `32px` | `4 × 8px` | Khoảng cách dọc giữa các section độc lập trong App Shell; padding vùng đọc `.reading-card` trên desktop. |
| `--sp-7` | `48px` | `6 × 8px` | Lề bao trang desktop (`--pad-page: 48px`, thu về `20px` ở mobile); khoảng tách lớn trên `index.html`. |

> **Quy tắc kiểm soát:** Không dùng giá trị khoảng cách tùy tiện ngoài thang token (`10px`, `14px`, `18px`, `22px`) trong CSS mới, trừ tinh chỉnh quang học cho màn hình rất nhỏ (`≤ 430px`).

#### B.1.3. Chuẩn hóa Breakpoints Responsive (Khắc phục độ lệch giữa `responsive.css` và Bootstrap 5)

Hiện có độ lệch điểm gãy giữa `css/responsive.css` (desktop-first: `1120 / 1024 / 960 / 640 / 430px`) và `bootstrap.scoped.min.css` (mobile-first: `576 / 768 / 992 / 1200 / 1400px`), tạo vùng giao thoa lỗi bố cục tại `576–640px` và `992–1024px`.

| Nhóm thiết bị | Dải chiều rộng chuẩn (Canonical) | Mốc Bootstrap 5 (`.bs`) | Mốc `responsive.css` hiện tại | Quy tắc bố cục & hợp nhất bắt buộc |
| :--- | :--- | :--- | :--- | :--- |
| **Mobile nhỏ (Target 390px)** | `< 576px` *(tinh chỉnh phụ `≤ 430px`)* | Mặc định (`xs`, `< 576px`) | `≤ 430px` và `≤ 640px` | 1 cột toàn bộ; `--pad-page: 20px`; giảm cỡ heading (`H1: 32px`, `H2: 24px`); modal actions xếp dọc; bảng quản trị dùng `.table-responsive`. |
| **Mobile lớn / Phablet** | `576px – 767.98px` | `sm` (`≥ 576px`) | Đang bị tách đôi ở `640px` | Lưới thẻ nhỏ cho phép 2 cột (`col-sm-6`); form giữ 1 cột; thanh lọc gộp hàng ngang khi đủ chỗ. |
| **Tablet (Dọc & Ngang nhỏ)** | `768px – 991.98px` | `md` (`≥ 768px`) | Đang lệch ở `960px` | Lưới khóa học/bài tập 2 cột (`col-md-6`); Classroom `.cr-drawer` chuyển off-canvas; sidebar App Shell thành thanh ngang trên cùng. |
| **Laptop / Tablet ngang** | `992px – 1199.98px` | `lg` (`≥ 992px`) | Đang lệch ở `1024px` & `1120px` | Hiển thị đầy đủ App Shell (`.sidebar` `240px`); kích hoạt bố cục 2 cột `8/4` hoặc `7/5`; Classroom mở `.cr-drawer` cố định. |
| **Desktop tiêu chuẩn** | `1200px – 1399.98px` | `xl` (`≥ 1200px`) | Mặc định desktop | Đạt đủ độ rộng `.page-content` (`1200px`); lưới 3 cột chương, 4–5 cột KPI / `.depth-ticker__zones`. |
| **Wide Desktop** | `≥ 1400px` | `xxl` (`≥ 1400px`) | `.container` (`1440px`) | Giữ trần `1440px` / `1200px`, không kéo giãn vô hạn dòng văn bản hay thẻ nội dung. |

**Quy tắc hợp nhất kỹ thuật:** Module mới dùng `.bs` viết **Mobile-first** theo 5 mốc chuẩn Bootstrap (`576 / 768 / 992 / 1200 / 1400px`). Khi tái cấu trúc `css/responsive.css`, quy gọn dần các mốc lệch: `640px → 575.98px` (hoặc `767.98px`), `960px & 1024px → 991.98px`, `1120px → 1199.98px`. Với bảng quản trị nhiều cột (`admin-user-management.html`, `teacher-grading.html`), thống nhất dùng `.table-responsive` (cuộn ngang có bóng gợi ý cạnh) thay vì chuyển sang card làm mất đối chiếu cột.

---

### B.2. Khả năng tiếp cận (Accessibility — WCAG 2.1 / 2.2 mức AA)

TinHocPortal áp dụng mục tiêu tuân thủ tối thiểu **WCAG 2.2 mức AA** (kế thừa toàn bộ WCAG 2.1 AA và bổ sung các tiêu chí mới như *SC 2.5.8 Target Size Minimum* và *SC 2.4.11 Focus Not Obscured*) trên cả 4 tổ hợp giao diện.

#### B.2.1. Kiểm toán tỷ lệ tương phản màu thực tế (SC 1.4.3 & SC 1.4.11)

- **SC 1.4.3 (Văn bản):** Văn bản thường (`< 24px` nét thường hoặc `< 18.67px` nét đậm) bắt buộc **≥ 4.5:1**; văn bản lớn (`≥ 24px` nét thường hoặc `≥ 18.67px` nét đậm `≥ 700`) bắt buộc **≥ 3.0:1**.
- **SC 1.4.11 (Thành phần UI & Đồ họa):** Viền ô nhập liệu (input, select, checkbox, radio), nút viền, vòng focus và icon mang ý nghĩa bắt buộc **≥ 3.0:1** so với nền liền kề.

**Bảng kiểm toán thực tế bộ Design Tokens hiện tại** *(tính theo công thức độ chói tương đối của W3C: `L = 0.2126R + 0.7152G + 0.0722B`)*:

| Giao diện | Cặp màu (Tiền cảnh trên Nền) | Giá trị Hex / RGBA | Tỷ lệ thực tế | Kết quả AA | Giá trị khuyến nghị điều chỉnh |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **Dark (`:root`)** | `--c-text` trên `--c-bg` / `--c-panel` | `#eceff4` / `#1b202b`, `#262e3e` | **14.14:1** / **11.81:1** | Đạt AAA | Giữ nguyên |
| **Dark** | `--c-text-secondary` trên `--c-bg` / `--c-panel` | `#adb7c7` / `#1b202b`, `#262e3e` | **8.05:1** / **6.72:1** | Đạt AA/AAA | Giữ nguyên |
| **Dark** | `--c-text-muted` trên `--c-bg` / `--c-panel` | `#828fa4` / `#1b202b`, `#262e3e` | **4.98:1** / **4.16:1** | **CHƯA ĐẠT** trên panel | Nâng lên `#8f9db3` (**4.95:1**) hoặc `#94a3b8` (**5.31:1**) |
| **Dark** | `--c-primary` (chữ/link) trên `--c-bg` / `--c-panel` | `#3574f0` / `#1b202b`, `#262e3e` | **3.81:1** / **3.18:1** | **CHƯA ĐẠT** chữ thường | Không dùng `--c-primary` cho chữ; dùng `--c-accent` nâng lên `#6699ff` (**4.90:1**) |
| **Dark** | Chữ `#ffffff` trên nút `--c-primary` | `#ffffff` / `#3574f0` | **4.28:1** | **CHƯA ĐẠT** (chữ `15px`) | Hạ sáng nền nút chính về `#2563eb` (**5.17:1** với `#ffffff`) |
| **Dark** | `--c-accent` (`#548af7`) trên `--c-bg` / `--c-panel` | `#548af7` / `#1b202b`, `#262e3e` | **4.93:1** / **4.12:1** | **CHƯA ĐẠT** trên panel | Đổi sang `#6699ff` (**4.90:1**) hoặc `#6da0ff` (**5.26:1**) |
| **Dark** | `--c-error` trên `--c-bg` / `--c-panel` | `#e06c75` / `#1b202b`, `#262e3e` | **5.10:1** / **4.26:1** | **CHƯA ĐẠT** trên panel | Đổi lên `#eb7d85` (**5.06:1** trên panel) để lỗi form đạt AA |
| **Dark** | `--c-teal` trên `--c-panel` & chữ `#fff` trên `--c-teal` | `#2f9e95` / `#262e3e`; `#fff` / `#2f9e95` | **4.18:1** / **3.26:1** | **CHƯA ĐẠT** | Chữ dùng `--c-teal-hover` (`#54b8ae` = **5.73:1**); nền nút chữ trắng dùng màu tối hơn |
| **Dark** | `--c-border` trên `--c-panel` (viền input) | `#364156` / `#262e3e` | **1.33:1** | **CHƯA ĐẠT SC 1.4.11** | Tách token `--c-border-control: #6c7b96` (**3.18:1**) cho viền ô nhập/checkbox |
| **Light** | `--c-text` / `--c-text-secondary` trên `--c-panel` | `#0f172a`, `#475569` / `#ffffff` | **17.85:1** / **7.58:1** | Đạt AAA | Giữ nguyên |
| **Light** | `--c-text-muted` trên `--c-bg` / `--c-panel-2` | `#64748b` / `#f8fafc`, `#f1f5f9` | **4.55:1** / **4.34:1** | **CHƯA ĐẠT** trên `panel-2` | Đổi sang `#526075` (**5.83:1** trên `--c-panel-2`) |
| **Light** | `--c-primary` trên `--c-bg`, `#fff` & chữ `#fff` trên nút | `#0284c7` / `#f8fafc`, `#ffffff` | **3.91:1** / **4.10:1** | **CHƯA ĐẠT** | Đổi `--c-primary` Light sang `#0369a1` (**5.93:1** trên `#fff`, **5.67:1** trên `--c-bg`) |
| **Light** | `--c-teal` trên `--c-panel` (`#ffffff`) | `#0d9488` / `#ffffff` | **3.74:1** | **CHƯA ĐẠT** | Đổi `--c-teal` Light sang `#0f766e` (**5.47:1** trên `#fff`) |
| **Light** | `--c-border` trên `--c-panel` (viền input) | `#e2e8f0` / `#ffffff` | **1.23:1** | **CHƯA ĐẠT SC 1.4.11** | Tách token `--c-border-control: #7c8b9e` (**3.47:1**) cho viền ô nhập |
| **Ocean Dark** | `--c-text-muted` / `--c-accent` trên `--c-panel` | `#828fa4`, `#38bdf8` / `#122236` | **4.90:1** / **7.50:1** | Đạt AA / AAA | Tốt; nhưng vẫn cần sửa nền nút `--c-primary` (`4.28:1`) và tách viền input (`rgba(56,189,248,0.16)` = **1.37:1**) |
| **Ocean Light** | `--c-text-muted` trên `--c-bg` / `--c-surface` | `#64748b` / `#f0f7fb`, `#e6f2f8` | **4.40:1** / **4.17:1** | **CHƯA ĐẠT** | Dùng `#526075` (**5.60:1** trên `--c-surface`) |
| **Ocean Light** | `--c-primary` trên `--c-bg` (`#f0f7fb`) | `#0284c7` / `#f0f7fb` | **3.78:1** | **CHƯA ĐẠT** | Kế thừa `#0369a1` (**5.48:1** trên `--c-bg`) |

> **Cảnh báo bổ sung:** Nút `.omap-haze-btn` (`css/style.css` dòng 7251) đang dùng chữ `#ffffff` (`11px`, `font-weight: 600`) trên nền `#d97706`, chỉ đạt **3.19:1** và nhỏ hơn ngưỡng cỡ chữ tối thiểu `12px`. Cần đổi cỡ chữ lên `≥ 12px` và chuyển sang nền `#b45309` (**5.02:1** với `#ffffff`) hoặc chữ `#0f172a` (~5.6:1).

#### B.2.2. Kích thước chữ tối thiểu, Độ dài dòng & Phóng to 200% (`data-font="large"`)

- **Kích thước chữ tối thiểu:** Nội dung chính tối thiểu **`16px`** (`--fs-base: 16px`, `--lh-base: 24px`); vùng đọc bài giảng dài (`.reading-card`) đặt `line-height: 1.65–1.75` và khoảng cách đoạn `≥ 1.5×` cỡ chữ (WCAG SC 1.4.12). **Cấm sử dụng cỡ chữ `< 12px`** (nâng `.omap-haze-btn` từ `11px` lên `≥ 12px`).
- **Độ dài dòng đọc (Measure):** Giới hạn **45–75 ký tự/dòng** bằng `max-width: 68ch` (~`680–740px` với Roboto `16px`) cho `.reading-card`, hướng dẫn thực hành và thông báo dài.
- **Zoom 200% & Chế độ chữ lớn (SC 1.4.4 & SC 1.4.10):** Không phát sinh thanh cuộn ngang cho văn bản khi zoom 200% hoặc ở bề rộng `320 CSS px`. Chuyển đổi bộ token `--fs-*`/`--lh-*` từ `px` cứng sang **`rem`** dựa trên `html { font-size: 100%; }` (`16px`) và `html[data-font="large"] { font-size: 112.5%; }` (`18px`) để toàn bộ giao diện (cả phần CSS thuần lẫn `.bs`) phóng to đồng bộ.

#### B.2.3. Kích thước vùng chạm (Touch Target — WCAG 2.2 SC 2.5.8 & SC 2.5.5)

- **Ngưỡng tối thiểu bắt buộc (SC 2.5.8 Level AA):** `≥ 24×24 CSS px` (trừ 5 ngoại lệ chuẩn W3C: có khoảng trống bù đủ đường kính `24px`, có nút thay thế đạt chuẩn, liên kết inline trong văn bản, control gốc trình duyệt, hoặc bố cục đặc thù thiết yếu).
- **Ngưỡng khuyến nghị tối ưu (SC 2.5.5 AAA / Apple HIG / Material Design 3):** `44×44px` đến `48×48px`, kèm khoảng hở tối thiểu `8px` (`--sp-2`).

| Thành phần UI trong TinHocPortal | Kích thước hiện tại | WCAG 2.2 AA (`≥ 24px`) | Chuẩn tối ưu (`44–48px`) | Giải pháp chuẩn hóa |
| :--- | :---: | :---: | :---: | :--- |
| `.btn` chuẩn, `.field__input`, `.form-control` | Cao `48px` | Đạt | **Đạt tối ưu** | Giữ làm chuẩn cho mọi CTA và ô nhập chính |
| `.nav-item` (Desktop) | Cao `44px` | Đạt | **Đạt tối ưu** | Giữ nguyên |
| `.btn--sm` / `.bs .btn-sm` | Cao `40px` / `~38px` | Đạt | Chưa tối ưu | Chấp nhận trên desktop; trên `@media (pointer: coarse)` nâng `min-height: 44px` |
| `.sidebar__utility`, `.nav-item` (`≤ 1024px`) | Cao `36px` | Đạt | Chưa tối ưu | Nâng lên `min-height: 44px` trên thanh ngang tablet/mobile |
| `button.mode-switcher` / `[data-mode]` | `34px` (`30px` ở `≤ 430px`) / `30px` (`28px` ở `≤ 640px`) | Đạt sát | Chưa tối ưu | Nâng vùng chạm tối thiểu `36px` desktop và `44px` mobile |
| `.cr-toggle-btn`, `.cr-toggle-btn--icon` | `32×32px` | Đạt | Chưa tối ưu | Mở rộng `40×40px` (desktop) / `44×44px` (mobile) |
| `.switch__track` | `48×28px` | Đạt | Thiếu chiều cao | Bọc trong `<label class="switch">` có `min-height: 44px` |
| `.pagination__page` | `26×26px` | Đạt sát ngưỡng | **Rất nhỏ** | Nâng `36×36px` (desktop) và `44×44px` (mobile), gap `8px` |
| `.omap-haze-btn` | `min-height: 26px` | Đạt sát ngưỡng | **Rất nhỏ** | Nâng `min-height: 32px` desktop + mở rộng hit-area `44px` qua `::after` trên cảm ứng |
| `.toast__close` (`×`) | Chỉ có `font-size: 20px` (không đặt `min-width/height`) | **NGUY CƠ KHÔNG ĐẠT** | **Không đạt** | Bắt buộc đặt `min-width: 44px; min-height: 44px; display: inline-flex; align-items: center; justify-content: center;` |

#### B.2.4. Điều hướng bàn phím, Quản lý tiêu điểm & Ngữ nghĩa ARIA

1. **Skip-to-content link (SC 2.4.1 — hiện thiếu trên cả 40 trang):** Chèn làm phần tử đầu tiên trong `<body>` mọi trang:
   ```html
   <a class="skip-link" href="#main-content">Bỏ qua tới nội dung chính</a>
   ```
   Gắn `id="main-content" tabindex="-1"` cho `<main>`; ẩn ngoài màn hình ở trạng thái mặc định và hiện rõ góc trên trái khi `:focus-visible`.
2. **Thứ tự Tab & Focus Not Obscured (SC 2.4.11 Level AA):**
   - Duy trì thứ tự DOM tự nhiên, **không dùng `tabindex > 0`**.
   - Giữ `:focus-visible { outline: 2px solid var(--c-accent); outline-offset: 2px; }` (tương phản ≥ 3:1).
   - Bổ sung `html { scroll-padding-top: calc(var(--h-topbar) + var(--sp-4)); }` (`88px`) để `.topbar` / `.site-header` / `.cr-topbar` cố định không che khuất phần tử đang nhận focus.
3. **Bẫy tiêu điểm (Focus Trap) & Phím `Esc`:** Thay thế cơ chế CSS `:target` trên `#account-menu` và `#logout-confirm` bằng quản lý JS hoặc Bootstrap Dropdown/Modal (`bootstrap.bundle.min.js`): tự focus vào phần tử đầu khi mở, giữ `Tab`/`Shift+Tab` trong hộp thoại, đóng bằng `Esc` và gọi `triggerButton.focus()` khi đóng.
4. **Quy tắc `alt`, SVG & thuộc tính ARIA:**
   - Mọi `<img>` mang thông tin (khi bổ sung sau này) bắt buộc có `alt` mô tả ngắn gọn; ảnh thuần trang trí dùng `alt=""`.
   - Biểu tượng SVG đi kèm chữ và logo `.logo__mark` bắt buộc gắn `aria-hidden="true"` (bổ sung cho `student-dashboard.html`, `settings.html`, `admin-user-management.html`).
   - Nút chỉ có biểu tượng hoặc ký tự (`×`, `▼`, nút đóng toast) bắt buộc có `aria-label` tiếng Việt rõ nghĩa (ví dụ `aria-label="Đóng thông báo"`).
   - Nút bật/tắt (`.filter-row`, `.field__toggle` trên `login.html`, `.mode-switcher`) bắt buộc có `aria-pressed="true|false"` + `aria-label`; ngăn kéo/accordion (`#cr-drawer-toggle`, dropdown) dùng `aria-expanded` + `aria-controls`.
   - **Vùng thông báo động (`aria-live` — hiện đang thiếu toàn dự án):** Gắn `role="status" aria-live="polite" aria-atomic="true"` cho container Toast & bộ đếm kết quả lọc; gắn `role="alert" aria-live="assertive"` cho lỗi xác thực form và cảnh báo phân quyền.

---

### B.3. Chuẩn hiển thị, Trạng thái & Core Web Vitals (LCP, INP, CLS)

#### B.3.1. Phân cấp Typography (Typographic Hierarchy)

> **Hiệu chỉnh bắt buộc:** Hợp nhất `--font-mono: var(--font-code)` (`"Roboto Mono", Consolas, monospace`) trong `css/style.css` để khắc phục việc `--font-mono` đang trỏ nhầm `"Roboto"`.

| Cấp độ ngữ nghĩa | Token cỡ chữ / chiều cao dòng (Desktop → Mobile `≤ 640px`) | Độ đậm | Quy tắc sử dụng |
| :--- | :--- | :---: | :--- |
| **`H1` (Hero / Tiêu đề trang)** | `--fs-h1`: `48px / 56px` → `32px / 40px` | `700` | Chỉ dùng **01 thẻ `<h1>` duy nhất mỗi trang**. |
| **Display / Greeting** | `--fs-greet`: `36px / 44px` → `26px / 34px` | `700` | Lời chào Dashboard (`student`, `teacher`, `admin`). |
| **`H2` (Tiêu đề phân khu)** | `--fs-h2`: `32px / 40px` → `24px / 32px` | `700` | Tiêu đề chương, tiêu đề vùng nội dung chính. |
| **`H3` (Tiêu đề thẻ / Nhóm)** | `--fs-h3`: `24px / 32px` → `20px / 28px` | `600` | Tiêu đề bài học 4-beat, modal, thẻ tổng quan lớn. |
| **`H4` / Subheading (`--fs-lg`)** | `--fs-lg`: `20px / 28px` | `600` | Tiêu đề nhóm câu hỏi, panel phụ, mục lục chương. |
| **`Body` (Văn bản chuẩn)** | `--fs-base`: `16px / 24px` *(đọc bài: `line-height: 1.65–1.75`)* | `400` | Đoạn văn, câu hỏi trắc nghiệm, nội dung input, mô tả bài tập. |
| **`H5` / Label / UI Control** | `--fs-sm`: `14px / 20px` *(nút `.btn`: `15px`)* | `500–600` | Nhãn `<label>`, mục sidebar, tiêu đề cột bảng, nút phụ. |
| **`H6` / Meta / Helper** | `--fs-xs`: `13px / 18px` | `400–500` | Gợi ý dưới ô nhập, hạn nộp, siêu dữ liệu trạng thái. |
| **Caption / Badge** | `--fs-2xs`: `12px / 16px` | `500–600` | Nhãn vai trò, thẻ chương, mốc độ sâu (`0–200m`). |
| **Code / Numeric Data** | `14px–15px` (`--font-code`, `font-variant-numeric: tabular-nums`) | `500` | Hàm Excel (`=VLOOKUP(...)`), mã giả, IP, MSSV và cột điểm thẳng hàng. |

**Quy tắc cấu trúc:** Không nhảy cấp heading (`h1 → h2 → h3 → h4`); không dùng `<h4>` dưới `<h1>` chỉ để lấy cỡ nhỏ (dùng đúng thẻ ngữ nghĩa kèm utility class). Hai cấp kế cận chênh lệch tối thiểu **1.2× cỡ chữ** hoặc phân biệt rõ bằng độ đậm + màu sắc.

#### B.3.2. Ma trận 8 trạng thái thành phần (Component States)

| Trạng thái | Quy chuẩn hiển thị & hành vi | Điểm áp dụng & cần khắc phục trên TinHocPortal |
| :--- | :--- | :--- |
| **1. Default** | Bề mặt phẳng rõ cấu trúc, chữ ≥ 4.5:1, viền control ≥ 3:1. | Áp dụng `--c-border-control`; đồng bộ chiều cao `48px` cho `.btn` và `.field__input`. |
| **2. Hover** | Phản hồi trong `≤ 150ms` (đổi nền/viền nhẹ), không thay đổi kích thước gây giật dòng. | Bọc hover trong `@media (hover: hover)` để tránh "dính hover" trên màn hình cảm ứng. |
| **3. Focus (`:focus-visible`)** | Vòng tiêu điểm `2px solid var(--c-accent)` cách `2px`; input có thêm `box-shadow: 0 0 0 3px var(--tint-sky)`. | Đảm bảo tương phản ≥ 3:1 trên cả 4 theme; thêm `scroll-padding-top: 88px`. |
| **4. Active / Selected** | Phản hồi tức thì khi nhấn (`:active`: nền đậm thêm 8–10% hoặc `translateY(1px)`) và dấu chọn bền vững (`aria-current`, `aria-pressed="true"`). | **Cần bổ sung:** `.btn` thuần trong `css/style.css` hiện thiếu `:active` (chỉ `.bs .btn` có). |
| **5. Disabled** | `background: var(--c-panel-2); color: var(--c-text-muted); opacity: 0.65; cursor: not-allowed`. | Dùng thuộc tính `disabled` thật hoặc `aria-disabled="true"` kèm chú thích lý do chưa mở khóa. |
| **6. Error / Validation** | Không chỉ dựa vào màu đỏ (SC 1.4.1): kết hợp **viền đỏ (`--c-error`) + icon cảnh báo + thông báo cụ thể** liên kết bằng `aria-invalid="true"` và `aria-describedby`. | Nâng `--c-error` Dark lên `#eb7d85`; chuẩn hóa liên kết lỗi trên `login.html`, `register.html`, `visitor-topic-feedback.html`. |
| **7. Loading (Skeleton / Spinner)** | Dùng **Skeleton** đúng chiều cao khối dữ liệu (> 150ms) và **Spinner + khóa nút (`aria-busy="true"`)** khi gửi form chống bấm đúp. | **Cần triển khai:** Gắn `.skeleton` / `.skeleton__bar` (đã có trong `css/style.css`) vào `#admin-users-tbody` và các bảng động; tắt shimmer khi `prefers-reduced-motion: reduce`. |
| **8. Empty State** | Khối `.empty-state` gồm **icon (`aria-hidden="true"`) + tiêu đề ngắn + 01 CTA bước tiếp theo** (*"Xóa bộ lọc"* / *"Tạo bài tập đầu tiên"*). | Nhân rộng mẫu `.empty-state` từ `student-learning-results.html` và `teacher-question-bank.html` sang toàn bộ bảng/danh sách động. |

#### B.3.3. Tốc độ tải & Core Web Vitals liên quan đến UI

Google đánh giá trải nghiệm thực địa tại **phân vị thứ 75 (p75)** theo 03 chỉ số cốt lõi:

| Chỉ số | Ý nghĩa trải nghiệm | Đạt chuẩn (Good) | Cần cải thiện | Kém (Poor) | Mục tiêu riêng TinHocPortal |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **LCP** *(Largest Contentful Paint)* | Tốc độ hiển thị phần tử lớn nhất trong khung nhìn đầu tiên | **≤ 2.5 giây** | 2.5s – 4.0s | > 4.0 giây | **≤ 1.5 giây** trên 4G chuẩn (lợi thế ứng dụng tĩnh nhẹ) |
| **INP** *(Interaction to Next Paint — thay FID)* | Độ trễ phản hồi thị giác cho mọi cú nhấp, chạm, gõ phím suốt phiên | **≤ 200 ms** | 200ms – 500ms | > 500 ms | **≤ 100 ms** cho thao tác lọc, chuyển chế độ, mở drawer, nộp bước |
| **CLS** *(Cumulative Layout Shift)* | Tổng mức dịch chuyển bố cục ngoài ý muốn | **≤ 0.1** | 0.1 – 0.25 | > 0.25 | **≤ 0.02** (gần như không giật khung) |

**Danh mục kỹ thuật tối ưu UI cụ thể:**
1. **Triệt tiêu CLS (`≤ 0.1`):**
   - Khóa tỷ lệ khung hình bằng `aspect-ratio` / `width`+`height` cho mọi thẻ bìa (`.udacity-card__cover`, `.office__slide`), biểu đồ và SVG (`width="24" height="24"`).
   - Chống nhảy dòng tải phông (FOUT/FOIT): giữ `display=swap` + `preconnect` nếu còn dùng Google Fonts; ưu tiên **self-host WOFF2 (subset tiếng Việt)** kèm `<link rel="preload">` và `size-adjust`.
   - Dự trữ không gian bằng `min-height` cố định hoặc `.skeleton` đồng kích thước cho vùng render động từ `localStorage` (`#admin-users-tbody`, lưới tiến độ).
   - Tách Toast, dropdown `#account-menu`, modal `#logout-confirm` và `.cr-drawer` mobile lên `position: fixed`/`absolute` — không chèn banner đẩy nội dung sau lượt vẽ đầu.
   - Chạy đồng bộ script đọc `thp-theme`, `thp-learning-mode`, `thp-large-font` (`js/theme.js`) trong `<head>` trước khi trình duyệt paint `<body>` để triệt tiêu nháy giao diện (Zero-FOUC).
2. **Tối ưu INP (`≤ 200 ms`):** Debounce `150–200ms` cho `#lesson-search` và `#admin-user-search`; gom DOM render danh sách lớn bằng `DocumentFragment` tránh layout thrashing; chỉ animate thuộc tính GPU Compositor (`transform`, `opacity`).
3. **Tối ưu LCP (`≤ 2.5s`):** Gắn `defer` cho toàn bộ script nghiệp vụ (`js/store.js`, `js/app-*.js`, `bootstrap.bundle.min.js`); lên kế hoạch tách `css/style.css` (hiện > 9.000 dòng) thành các tệp theo vai trò/chế độ (`ocean.css`, `classroom.css`) để giảm thời gian phân tích CSSOM trên di động yếu.

---

### B.4. So sánh Design System & Kiến trúc khuyến nghị cho TinHocPortal

#### B.4.1. Bảng so sánh khách quan 3 Hệ thống thiết kế tiêu biểu

| Tiêu chí | Material Design 3 (Google) | Ant Design (Ant Group) | Tailwind UI / Tailwind Plus | Đối chiếu TinHocPortal |
| :--- | :--- | :--- | :--- | :--- |
| **Triết lý & Token** | *Dynamic Color Roles* chặt chẽ (`surface`/`on-surface`, `primary`/`on-primary`), *State Layers*, bo góc lớn, ưu tiên cảm ứng `48dp`. | Hướng doanh nghiệp (*Enterprise*), mật độ thông tin cao, bề mặt phẳng sắc nét, mạnh về bảng biểu, bộ lọc, biểu mẫu phức tạp. | *Utility-first* kết hợp mẫu bố cục ứng dụng tinh gọn, hiện đại, tùy biến bản sắc thương hiệu tối đa. | Phong cách **học thuật phẳng (JetBrains/Udacity)** + chế độ **Biển sâu (`ocean`)** + màn hình quản trị cho Teacher/Admin. |
| **Thế mạnh Domain** | Đa nền tảng (Web/Mobile), chuẩn A11y & cảm ứng cao nhất ngành. | LMS Admin, ERP, CRM, chấm bài, báo cáo phân tích dữ liệu. | SaaS, cổng nội dung giáo dục, landing page & dashboard hiện đại. | Giao thoa cả 3: Landing/Học tập (`guest`, `student`) + Quản trị/Chấm bài (`teacher`, `admin`). |
| **Ưu điểm nổi bật** | Kỷ luật cặp màu tương phản, chạm `48px` và hành vi 8 trạng thái rất chuẩn mực. | Mẫu Table, Filter, Modal, Form Validation, Empty/Skeleton cực kỳ thực dụng. | Tự do thẩm mỹ 100%, không bị "đồng phục" giao diện. | Cần kế thừa kỷ luật của cả 3 mà không tăng nặng hạ tầng. |
| **Rào cản áp dụng trực tiếp** | Thẩm mỹ bo tròn/ripple khó hòa hợp phong cách học thuật phẳng; Web Components/MUI cần bundler. | Gắn chặt hệ sinh thái React (`antd`), gói nặng, không phù hợp HTML/Vanilla JS tĩnh. | Cần chuỗi build (`Tailwind CLI`/PostCSS), sinh class dài trên 40 file HTML tĩnh và xung đột mô hình Bootstrap `.bs`. | **Ràng buộc cứng:** 40 trang HTML/CSS/Vanilla JS thuần, chạy được `file:///`, không React/bundler, đã tích hợp Bootstrap 5.3.9 `.bs`. |

#### B.4.2. Khuyến nghị hướng đi: Mô hình Lai định hướng Token (Hybrid Token-First Architecture)

Thay vì viết lại dự án sang React/Ant Design hay cài đặt chuỗi build Tailwind, **TinHocPortal giữ nguyên nền tảng CSS Custom Properties + Bootstrap 5.3.9 scoped `.bs`** và tích hợp có chọn lọc tinh hoa theo **3 lớp kỷ luật**:

1. **Lớp nền tảng kỹ thuật (Giữ & Chuẩn hóa):** CSS Custom Properties (`css/style.css`) là *Single Source of Truth* cho 4 biến thể giao diện; Bootstrap 5.3.9 scoped `.bs` + `css/bs-bridge.css` đảm nhận hệ lưới 12 cột, `.table-responsive`, Dropdown/Modal chuẩn bàn phím.
2. **Tiếp thu từ Material Design 3:** Áp dụng kỷ luật cặp màu vai trò (`surface`/`on-surface`, `primary`/`on-primary`, `--c-border-control`) để tự động bảo toàn WCAG 2.2 AA, chuẩn vùng chạm `44–48px` và ma trận 8 trạng thái.
3. **Tiếp thu từ Ant Design & Tailwind UI:** Vận dụng mẫu mật độ thông tin quản trị của **Ant Design** cho vai trò `teacher`/`admin` (thanh lọc, bảng `tabular-nums`, form validation tại chỗ, Skeleton/Empty State) và thang khoảng cách 4px/8px, phân cấp chữ tinh gọn của **Tailwind UI** cho `guest`/`student` để giữ vững bản sắc học thuật phẳng và trải nghiệm Biển sâu.

---

## 4. Phần C: Quy định pháp lý và tuân thủ trên Web

Phần này thiết lập khung tuân thủ pháp luật công nghệ thông tin, bảo vệ dữ liệu cá nhân và sở hữu trí tuệ cho **TinHocPortal**, đối chiếu trực tiếp với pháp luật Việt Nam hiện hành (cập nhật đến năm 2026) và hiện trạng 40 trang HTML tĩnh.

---

### C.1. Bảo vệ dữ liệu cá nhân & Lưu trữ trình duyệt (Cookie / `localStorage`)

#### C.1.1. Khung pháp lý bảo vệ dữ liệu cá nhân tại Việt Nam (2023–2026)

1. **Nền tảng khởi đầu — Nghị định số 13/2023/NĐ-CP** (ban hành 17/04/2023, hiệu lực từ 01/07/2023): Văn bản pháp quy toàn diện đầu tiên xác lập phân loại dữ liệu cá nhân cơ bản/nhạy cảm, quyền chủ thể dữ liệu (**Điều 9**), nguyên tắc đồng ý rõ ràng (**Điều 11**), thông báo xử lý dữ liệu (**Điều 13**) và nghĩa vụ thông báo vi phạm trong **72 giờ** (**Điều 23**).
2. **Khung pháp lý hiện hành từ 01/01/2026 — Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 & Nghị định số 356/2025/NĐ-CP:**
   - **Luật số 91/2025/QH15** (Quốc hội khóa XV thông qua ngày 26/06/2025, hiệu lực từ **01/01/2026**) nâng quy định bảo vệ dữ liệu cá nhân lên tầm đạo luật.
   - **Nghị định số 356/2025/NĐ-CP** (ban hành ngày 31/12/2025, hiệu lực từ **01/01/2026**) quy định chi tiết thi hành Luật 91/2025/QH15 và **thay thế Nghị định 13/2023/NĐ-CP**.
   - **Các điểm siết chặt trọng yếu với cổng học tập như TinHocPortal:**
     - **Điều 4, 9, 10 Luật 91/2025/QH15:** Luật hóa đầy đủ quyền chủ thể dữ liệu; khẳng định *sự im lặng, không phản hồi hoặc ô đồng ý tích sẵn (`pre-checked`) không phải sự đồng ý hợp lệ*.
     - **Điều 5 Nghị định 356/2025/NĐ-CP:** Ấn định mốc phản hồi trong vòng **02 ngày làm việc** kể từ khi nhận yêu cầu hợp lệ của chủ thể dữ liệu, sau đó hoàn tất đúng thời hạn luật định (10 ngày để xem/chỉnh sửa; 15 ngày để rút lại sự đồng ý/hạn chế xử lý; 20 ngày để xóa dữ liệu).
     - **Điều 23 Luật 91/2025/QH15 & Mẫu số 08 Nghị định 356/2025/NĐ-CP:** Duy trì nghiêm mốc **72 giờ** kể từ khi phát hiện sự cố vi phạm dữ liệu để thông báo tới **Cục An ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao (A05 – Bộ Công an)** và thông báo cho chủ thể dữ liệu bị ảnh hưởng.
     - **Mở rộng dữ liệu cá nhân nhạy cảm (Nghị định 356/2025/NĐ-CP):** Bổ sung dữ liệu theo dõi hành vi trên không gian mạng và dữ liệu vi phạm pháp luật — đòi hỏi lập **Hồ sơ đánh giá tác động xử lý dữ liệu cá nhân (DPIA)** trước khi tích hợp analytics hành vi hoặc giám sát thi (proctoring).

#### C.1.2. Phân loại dữ liệu & Phân định vai trò pháp lý trên TinHocPortal

| Nhóm dữ liệu | Hiện trạng / Phạm vi trên TinHocPortal | Nguồn phát sinh trong mã nguồn |
| :--- | :--- | :--- |
| **Dữ liệu cá nhân cơ bản** *(Điều 3 NĐ 356/2025/NĐ-CP; kế thừa Điều 2 NĐ 13/2023/NĐ-CP)* | Họ tên, MSSV/MSCB, email, số điện thoại, lớp học, vai trò (`student`/`teacher`/`admin`), GPA, tiến độ học & thực hành, bài nộp & điểm trắc nghiệm, nhật ký quản trị, góp ý chủ đề. | `pages/register.html`, `pages/profile.html`, `pages/visitor-topic-feedback.html`; các khóa `thp_accounts_v2`, `thp_session_v2`, `thp_submissions_v2`, `thp_quiz_attempts_v2`, `thp_completed_lessons_v2`, `thp_practice_steps_v2`, `thp_feedbacks_v2`, `thp_admin_activities_v2`, `thp-deepcs-state-v2`. |
| **Dữ liệu cá nhân nhạy cảm** *(chưa thu thập hiện tại; rủi ro khi mở rộng)* | Telemetry theo dõi hành vi trực tuyến chi tiết, webcam/màn hình giám sát thi, định vị thiết bị, thông tin sức khỏe hỗ trợ khuyết tật, thanh toán học phí, hồ sơ kỷ luật. | Chưa có ở bản tĩnh hiện tại; bắt buộc lập **DPIA** theo mẫu Nghị định 356/2025/NĐ-CP trước khi bổ sung. |
| **Rủi ro kỹ thuật & bảo mật đặc thù** | (1) Lưu mật khẩu dạng **văn bản rõ (`plain text`)** (`"12345678"` và mật khẩu đăng ký mới) trong `thp_accounts_v2` (`js/auth.js`) và hiện tài khoản mẫu ngay trên `pages/login.html`.<br>(2) Nạp phông chữ từ **Google Fonts CDN** làm phát sinh truyền địa chỉ IP người dùng ra máy chủ nước ngoài. | `js/auth.js`, `pages/login.html`, thẻ `<link>` Google Fonts trong `<head>` của cả 40 trang HTML. |

> **Ràng buộc triển khai thực tế:** Lưu mật khẩu plain text và danh sách tài khoản kiểm thử chỉ chấp nhận trong phạm vi **mô phỏng học tập ngoại tuyến/demo**. Trước khi vận hành thực tế (production), bắt buộc chuyển xác thực về backend, băm mật khẩu bằng `Argon2id` hoặc `bcrypt`, và gỡ bỏ tài khoản kiểm thử khỏi `pages/login.html`.

**Phân định chủ thể pháp lý:**
- **Bên Kiểm soát dữ liệu cá nhân** *(hoặc Bên Kiểm soát và xử lý nếu tự vận hành hạ tầng)*: Nhà trường / Khoa phụ trách CSE122 / Đơn vị chủ quản TinHocPortal.
- **Bên Xử lý dữ liệu cá nhân** *(khi mở rộng client–server)*: Nhà cung cấp hosting/cloud, dịch vụ email, CDN/analytics bên thứ ba (phải ký Thỏa thuận xử lý dữ liệu — DPA; nếu chuyển dữ liệu ra nước ngoài phải lập hồ sơ đánh giá tác động chuyển dữ liệu ra nước ngoài theo Luật 91/2025/QH15).
- **Chủ thể dữ liệu cá nhân:** Sinh viên (`student`), Giảng viên (`teacher`), Quản trị viên (`admin`) và Khách (`guest`) khi gửi góp ý hoặc truy cập cổng.

#### C.1.3. Quy chuẩn Chính sách bảo mật thông tin tài khoản (`pages/privacy.html`)

Bắt buộc công khai một trang độc lập `pages/privacy.html` (truy cập được khi chưa đăng nhập), đáp ứng đầy đủ **08 mục bắt buộc** (kế thừa Điều 13 NĐ 13/2023/NĐ-CP, cập nhật Luật 91/2025/QH15 & NĐ 356/2025/NĐ-CP):

1. **Định danh đơn vị chủ quản & đầu mối bảo vệ dữ liệu:** Tên đơn vị/nhà trường, địa chỉ, email chính thức tiếp nhận yêu cầu quyền riêng tư (và thông tin DPO khi vận hành chính thức).
2. **Loại dữ liệu thu thập & phương thức:** Liệt kê dữ liệu nhập trực tiếp và dữ liệu phát sinh tự động (tiến độ, điểm, cấu hình giao diện, phiên).
3. **Mục đích xử lý:** Chỉ phục vụ giảng dạy, quản lý lớp, chấm điểm, thống kê tiến độ CSE122 và hỗ trợ kỹ thuật; cam kết **không mua bán dữ liệu cá nhân**, không dùng cho quảng cáo ngoài phạm vi đồng ý.
4. **Phạm vi chia sẻ & bên thứ ba:** Công khai phân quyền RBAC theo 4 vai trò và minh bạch các kết nối bên thứ ba (Google Fonts CDN nếu chưa self-host).
5. **Thời gian xử lý & lưu trữ:** Nêu thời hạn lưu theo quy chế đào tạo, cơ chế xóa/ẩn danh hóa; với bản tĩnh hiện tại ghi rõ dữ liệu chỉ lưu cục bộ tại trình duyệt.
6. **Quyền và nghĩa vụ của chủ thể dữ liệu** *(Điều 4, 9, 10 Luật 91/2025/QH15)*: Quyền được biết, đồng ý/không đồng ý, rút lại sự đồng ý, xem/chỉnh sửa, xuất bản sao, yêu cầu xóa/hạn chế/phản đối xử lý, khiếu nại/khởi kiện; **cam kết phản hồi trong 02 ngày làm việc** (Điều 5 NĐ 356/2025/NĐ-CP); kèm nghĩa vụ tự bảo mật tài khoản.
7. **Biện pháp bảo vệ kỹ thuật & tuyên bố mô phỏng:** Mô tả HTTPS/TLS, băm mật khẩu, phân quyền 4 vai trò và nêu rõ giới hạn nếu đang ở chế độ Demo Client-side.
8. **Quy trình thông báo vi phạm dữ liệu trong 72 giờ** *(Điều 23 Luật 91/2025/QH15 & Mẫu số 08 NĐ 356/2025/NĐ-CP)*: Khoanh vùng khắc phục → Lập biên bản → Báo cáo **Cục A05 – Bộ Công an** trong vòng **72 giờ** → Thông báo chủ thể dữ liệu kèm hướng dẫn đổi mật khẩu/thu hồi phiên.

#### C.1.4. Quy chuẩn Thông báo Cookie & Lưu trữ cục bộ (`localStorage` / `sessionStorage`)

Dù **không sử dụng `document.cookie`**, TinHocPortal lưu > 20 khóa trên `localStorage`/`sessionStorage` và gọi Google Fonts CDN, do đó phải áp dụng 03 chuẩn sau:

1. **Phân nhóm minh bạch trên Banner Thông báo Lưu trữ / Cookie:**
   - *Lưu trữ thiết yếu & chức năng:* Phiên đăng nhập (`thp_session_v2`), khôi phục mật khẩu (`thp_reset_email_v1`), tùy chọn hiển thị (`thp-theme`, `thp-large-font`, `thp-learning-mode`), tiến độ học tập (`thp_*`, `thp-deepcs-state-v2`) — thông báo rõ ngay lần truy cập đầu.
   - *Cookie phân tích / bên thứ ba (tùy chọn khi mở rộng):* Bắt buộc **Opt-in chủ động**, không tích sẵn, không dùng dark patterns; nút *"Từ chối tùy chọn"* ngang hàng với *"Chấp nhận"*.
2. **Bảo vệ người dùng tại phòng máy dùng chung:** Không tích sẵn mặc định *"Ghi nhớ đăng nhập"* khi triển khai thực tế và cung cấp nút **"Xóa toàn bộ dữ liệu cục bộ trên trình duyệt này"** để sinh viên dọn dữ liệu sau buổi thực hành.
3. **Self-host phông chữ:** Chuyển `Roboto` & `Roboto Mono` về `vendor/fonts/` để chấm dứt truyền IP sang Google Fonts và vận hành ổn định trên `file:///`.

#### C.1.5. Quy chuẩn Điều khoản sử dụng (`pages/terms.html`)

Trang `pages/terms.html` bắt buộc bao gồm **05 nhóm điều khoản**:
1. **Trách nhiệm tài khoản & bảo mật:** Không chia sẻ tài khoản, tự chịu trách nhiệm với mọi thao tác trong phiên, đăng xuất trên máy dùng chung.
2. **Trung thực học thuật (Academic Integrity):** Cấm làm/nộp bài hộ (`student-practice-do.html`), trao đổi đáp án trái phép (`student-quiz.html`), hoặc can thiệp `localStorage`/DevTools để gian lận điểm số/vượt quyền.
3. **Sở hữu trí tuệ & phạm vi học liệu:** Học liệu 5 chương CSE122 chỉ dùng cho học tập/giảng dạy phi thương mại theo giấy phép công bố; cấm sao chép phát tán ngân hàng câu hỏi (`teacher-question-bank.html`).
4. **Giới hạn trách nhiệm & đặc thù lưu trữ cục bộ:** Quy định bảo trì hệ thống; cảnh báo rõ bản chạy `localStorage` sẽ mất tiến độ nếu người dùng xóa bộ nhớ trình duyệt hoặc đổi máy.
5. **Xử lý vi phạm & hỗ trợ:** Lộ trình nhắc nhở → tạm khóa (`admin-user-management.html`) → chuyển hội đồng kỷ luật theo quy chế đào tạo, kèm kênh hỗ trợ chính thức.

#### C.1.6. 05 điểm tích hợp UI pháp lý trực tiếp trên TinHocPortal

| Vị trí giao diện | Thay đổi UI bắt buộc |
| :--- | :--- |
| **`pages/register.html` (dòng 76–79)** | **Gỡ `checked` mặc định** trên checkbox điều khoản; đổi thành văn bản có liên kết clickable: *"Tôi đã đọc và đồng ý với [Điều khoản sử dụng](terms.html) và [Chính sách bảo mật dữ liệu cá nhân](privacy.html)."* và kiểm tra bắt buộc chọn trước khi submit. |
| **`pages/visitor-topic-feedback.html`** | Thêm ghi chú quyền riêng tư ngắn trên nút gửi (mục đích sử dụng góp ý + link `pages/privacy.html`). |
| **`pages/settings.html` & `pages/profile.html`** | Thêm mục **"Quyền riêng tư & Dữ liệu cá nhân"** với 4 thao tác: (i) Xem tóm tắt dữ liệu lưu trữ, (ii) Xuất dữ liệu cá nhân (JSON), (iii) Xóa dữ liệu cục bộ trên trình duyệt (kèm modal xác nhận), (iv) Rút lại đồng ý / Yêu cầu xóa tài khoản (ghi rõ mốc phản hồi **02 ngày làm việc**). |
| **Chân trang toàn hệ thống** (`index.html`, `pages/404.html`, trang khách & cụm tài khoản) | Chuẩn hóa gồm: `© 2026 TinHocPortal — Nhóm hoihongdau \| Học phần CSE122`, đơn vị chủ quản, email liên hệ chính thức, và 04 liên kết: **Chính sách bảo mật**, **Điều khoản sử dụng**, **Thông báo Lưu trữ & Cookie**, **Giấy phép mã nguồn mở**. |
| **`pages/login.html` & Thanh thông báo lưu trữ** | Gắn nhãn cảnh báo *"Chế độ mô phỏng học tập (Demo Client-side) — không nhập mật khẩu thật"* cạnh khối demo (và gỡ khối demo ở bản production); thêm banner thông báo `localStorage` gọn ở đáy trang lần đầu truy cập (`position: fixed`, không gây CLS). |

---

### C.2. Bản quyền tài nguyên & Sở hữu trí tuệ trên Web

#### C.2.1. Phông chữ (Typography Licenses)
- **SIL Open Font License 1.1 (OFL-1.1) — áp dụng cho `Roboto` và `Roboto Mono`:** Miễn phí cho mục đích thương mại và phi thương mại; cho phép nhúng web (`@font-face`) và **tự lưu trữ (self-host)**. Nghĩa vụ bắt buộc: không bán riêng tệp phông chữ; khi phân phối lại tệp phông (kể cả self-host trong repo công khai) phải giữ kèm toàn văn `OFL.txt` và thông báo bản quyền gốc; không dùng *Reserved Font Name* cho bản sửa đổi khi chưa được phép.
- **Phông thương mại:** Phải mua đúng **Webfont License** (khác với Desktop License); tuyệt đối không dùng tệp phông tải lậu hoặc trích xuất từ trang web khác.
- **Khuyến nghị hành động:** Tự lưu trữ tệp `.woff2` của `Roboto` và `Roboto Mono` trong `vendor/fonts/` kèm `LICENSE-OFL.txt`.

#### C.2.2. Biểu tượng (Icons) & Thư viện giao diện (UI Libraries)
- **Chuẩn giấy phép mã nguồn mở phổ biến:**
  - **MIT / ISC:** Tự do sử dụng, chỉnh sửa, thương mại hóa; bắt buộc giữ nguyên thông báo bản quyền và toàn văn giấy phép.
  - **Apache 2.0:** Tương tự MIT + cấp quyền sáng chế rõ ràng; bắt buộc giữ `LICENSE`, `NOTICE` (nếu có) và ghi rõ tệp đã chỉnh sửa đáng kể.
- **Hiện trạng & Mở rộng của TinHocPortal:**
  - **Bootstrap v5.3.9 (`vendor/bootstrap/5.3.9/`):** Đã tuân thủ cốt lõi khi giữ nguyên `vendor/bootstrap/5.3.9/LICENSE` (**MIT License**, *Copyright (c) 2011-2026 The Bootstrap Authors*). Nên bổ sung ghi chú bản biên dịch scoped `.bs` trong `THIRD-PARTY-LICENSES.md` và mục *Giấy phép mã nguồn mở* ở chân trang.
  - **Bộ 48 icon SVG tự thiết kế (`js/icons.js`, `assets/icons.svg`):** Tài sản gốc của nhóm `hoihongdau`; cần bổ sung header chú thích bản quyền rõ ràng ở đầu tệp.
  - **Khi cần bổ sung icon mở rộng:** Ưu tiên các bộ sạch bản quyền như **Lucide** (`ISC`), **Bootstrap Icons** (`MIT`), **Heroicons** (`MIT`), **Tabler Icons** (`MIT`) và ghi nhận đầy đủ vào danh mục giấy phép bên thứ ba.

#### C.2.3. Hình ảnh, Minh họa & Nội dung đa phương tiện (Media)
Hiện tại 40 trang chưa dùng thẻ `<img>` nên chưa phát sinh vi phạm ảnh. Khi bổ sung ảnh chụp màn hình, sơ đồ hoặc video thực hành, bắt buộc tuân thủ:
1. **Nguồn hợp lệ:** **CC0 / Public Domain**; kho ảnh miễn phí thương mại (**Unsplash, Pexels, Pixabay** — không bán lại bản gốc, không lập kho đối thủ). Luôn kiểm tra **quyền hình ảnh cá nhân** (**Điều 32 Bộ luật Dân sự 2015**) và tránh logo/nhãn hiệu gây hiểu nhầm bảo trợ.
2. **Ghi nguồn chuẩn TASL cho tài nguyên Creative Commons (CC BY / CC BY-SA / CC BY-NC):**
   - **T (Title):** Tên tác phẩm gốc;
   - **A (Author):** Tên tác giả (kèm link hồ sơ nếu có);
   - **S (Source):** Liên kết trực tiếp trang gốc;
   - **L (License):** Tên, phiên bản và link giấy phép (ví dụ `CC BY 4.0`), kèm chú thích nếu đã chỉnh sửa/Việt hóa.
   - *Mẫu chuẩn:* `"OSI Model Diagram" của Nguyen Van A, nguồn Wikimedia Commons (https://...), giấy phép CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Đã Việt hóa nhãn minh họa.`
3. **Nguồn tuyệt đối cấm:** Sao chép trực tiếp từ Google Images, Pinterest, mạng xã hội, sách giáo khoa hoặc báo điện tử chưa kiểm chứng giấy phép và chưa có đồng ý bằng văn bản.

#### C.2.4. Học liệu, Bài giảng, Văn bản pháp luật & Nội dung có hỗ trợ AI
1. **Luật Sở hữu trí tuệ Việt Nam** *(Luật 50/2005/QH11, sửa đổi bổ sung 2009, 2019 và **Luật 07/2022/QH15**)*:
   - **Điểm đ khoản 1 Điều 25:** Cho phép trích dẫn hợp lý tác phẩm đã công bố để minh họa bài giảng phi thương mại, bắt buộc ghi rõ tên tác giả, nguồn gốc, xuất xứ.
   - **Điểm c khoản 1 Điều 25:** Minh họa bài giảng trên môi trường mạng chỉ được giới hạn trong phạm vi người học và người dạy của buổi học bằng biện pháp kỹ thuật — do đó các trang công khai `guest` (`visitor-course-overview.html`, `visitor-practice-preview.html`) chỉ đăng nội dung tự biên soạn hoặc OER; trích đoạn giáo trình có bản quyền chỉ đặt trong phân vùng đã xác thực lớp học (`student`/`teacher`).
2. **Chuẩn Học liệu mở (OER):** Công bố giấy phép thống nhất cho 5 chương CSE122 tự biên soạn theo **CC BY 4.0** hoặc **CC BY-NC-SA 4.0**; không đưa tài liệu mang điều khoản **ND** vào bài giảng cần biên tập và không trộn tài liệu **NC** nếu có mục tiêu thương mại hóa. Đồng bộ chính xác số liệu học liệu (**37 bài giảng / 24 thực hành**) trên cả 40 trang.
3. **Trích dẫn văn bản quy phạm pháp luật (Nghị định 30/2020/NĐ-CP):** Theo **khoản 2 Điều 15 Luật SHTT**, văn bản quy phạm pháp luật và văn bản hành chính **không thuộc phạm vi bảo hộ quyền tác giả**. TinHocPortal được tự do trích dẫn, tái hiện mẫu biểu thể thức văn bản từ **Nghị định 30/2020/NĐ-CP** (ngày 05/03/2020) trong học phần Word, miễn đảm bảo chính xác số hiệu, ngày ban hành, quy cách kỹ thuật và kiểm tra hiệu lực định kỳ.
4. **Kiểm soát bản quyền nội dung có sử dụng AI tạo sinh (Generative AI):** Theo nguyên tắc **Điều 12a Luật SHTT (sửa đổi 2022)** và **Nghị định số 134/2026/NĐ-CP** (ban hành ngày 06/04/2026, sửa đổi bổ sung NĐ 17/2023/NĐ-CP): AI **không được công nhận là tác giả**; sản phẩm sinh tự động thuần túy không phát sinh quyền tác giả. Quyền tác giả chỉ phát sinh khi giảng viên/tác giả đóng góp sáng tạo quyết định (cấu trúc sư phạm, dữ liệu gốc, biên tập, chịu trách nhiệm học thuật) và không xâm phạm quyền tác giả dữ liệu đầu vào. Mọi bài giảng/câu hỏi dùng AI hỗ trợ phải qua kiểm duyệt chuyên môn và tuyệt đối **không đưa dữ liệu cá nhân sinh viên vào công cụ AI công cộng**.

---

### C.3. Bảng kiểm tuân thủ pháp lý & bản quyền (Compliance Checklist)

| STT | Hạng mục tuân thủ | Cơ sở pháp lý / Giấy phép | Hiện trạng trên TinHocPortal | Trạng thái | Hành động khắc phục & Mức ưu tiên |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | **Lưu giữ giấy phép thư viện UI** | MIT License (Bootstrap v5.3.9) | Đã giữ đầy đủ `vendor/bootstrap/5.3.9/LICENSE`. | **Đã đáp ứng** | *(Cải tiến nhẹ)* Ghi nhận bản scoped `.bs` tại mục *Giấy phép mã nguồn mở* ở chân trang. |
| 2 | **Bản quyền bộ biểu tượng** | Quyền tác giả gốc | Bộ 48 icon SVG tự thiết kế (`js/icons.js`, `assets/icons.svg`). | **Đã đáp ứng** | *(Cải tiến nhẹ)* Thêm header chú thích bản quyền dự án vào 2 tệp nguồn. |
| 3 | **Không dùng tracking cookie ngầm** | Luật 91/2025/QH15; NĐ 356/2025/NĐ-CP | Không đọc/ghi `document.cookie`, chưa gắn tracker bên thứ ba. | **Đã đáp ứng** | Duy trì nguyên tắc không gắn script đo lường khi chưa có opt-in. |
| 4 | **Trích dẫn NĐ 30/2020/NĐ-CP trong bài giảng Word** | Khoản 2 Điều 15 Luật SHTT; NĐ 30/2020/NĐ-CP | Tham chiếu quy chuẩn thể thức văn bản (không bảo hộ quyền tác giả). | **Đã đáp ứng** | Rà soát định kỳ tính chính xác số hiệu, ngày ban hành (05/03/2020) và hiệu lực. |
| 5 | **Trang Chính sách bảo mật (`pages/privacy.html`)** | Điều 4, 9, 10, 23 Luật 91/2025/QH15; Điều 5 & Mẫu 08 NĐ 356/2025/NĐ-CP *(kế thừa NĐ 13/2023/NĐ-CP)* | Chưa có trang `pages/privacy.html`; chưa công bố mốc 02 ngày làm việc & thông báo sự cố 72 giờ. | **Cần bổ sung** | **[P0 – Bắt buộc]** Tạo `pages/privacy.html` đủ 08 mục chuẩn và gắn link tại `register.html`, `visitor-topic-feedback.html`, `settings.html`, footer. |
| 6 | **Trang Điều khoản & sửa checkbox `register.html`** | Điều 9 Luật 91/2025/QH15 *(cấm pre-check)* | Checkbox tại `pages/register.html` đang `checked` sẵn và chữ *"điều khoản sử dụng"* không có link. | **Cần bổ sung** | **[P0 – Bắt buộc]** Gỡ `checked`, tạo `pages/terms.html`, gắn link clickable tới cả Điều khoản & Bảo mật. |
| 7 | **Bảo mật mật khẩu & tách tài khoản demo** | Luật 91/2025/QH15; NĐ 356/2025/NĐ-CP | `js/auth.js` lưu mật khẩu `plain text` trong `localStorage`; `login.html` phơi bày tài khoản kiểm thử. | **Cần bổ sung** | **[P0 – Bắt buộc]** Chuyển xác thực sang backend (`Argon2id`/`bcrypt`), gỡ tài khoản mẫu khi lên production; gắn cảnh báo rõ ở bản demo. |
| 8 | **Thông báo `localStorage` & công cụ quyền riêng tư** | Điều 4 Luật 91/2025/QH15 *(minh bạch & quyền xóa/xuất)* | Lưu > 20 khóa trên trình duyệt nhưng chưa có banner thông báo và công cụ xuất/xóa dữ liệu. | **Cần bổ sung** | **[P1 – Khuyến nghị cao]** Thêm banner lưu trữ cục bộ và mục **"Quyền riêng tư & Dữ liệu cá nhân"** trong `settings.html`/`profile.html`. |
| 9 | **Phông chữ `Roboto`/`Roboto Mono` & IP Google Fonts** | SIL OFL 1.1; Luật 91/2025/QH15 | Nạp từ `fonts.googleapis.com` trên 40 trang (truyền IP ra nước ngoài, phụ thuộc Internet). | **Cần bổ sung** | **[P1 – Khuyến nghị cao]** Self-host `.woff2` trong `vendor/fonts/` kèm `OFL.txt` (hoặc công bố rõ trong Privacy Policy nếu giữ CDN). |
| 10 | **Chân trang bản quyền & chủ quản** | Luật SHTT; minh bạch Bên Kiểm soát dữ liệu | Footer `index.html`, `404.html` thiếu `©`, năm, tên đơn vị/nhóm tác giả, email và 4 link pháp lý. | **Cần bổ sung** | **[P1 – Khuyến nghị cao]** Chuẩn hóa footer thống nhất trên các trang công khai và khu vực tài khoản. |
| 11 | **Giấy phép OER, TASL, kiểm duyệt AI & số liệu** | Điều 12a, 25 Luật SHTT; NĐ 134/2026/NĐ-CP; CC | Chưa công bố giấy phép OER cho 5 chương; lệch số liệu 31/18 vs 37/24. | **Cần bổ sung** | **[P0/P2]** Đồng bộ ngay số liệu 37/24 (**P0**); công bố giấy phép CC BY / CC BY-NC-SA, áp dụng TASL & quy trình duyệt AI (**P2**). |

---

## 5. Phần D: Bảng tiêu chí đánh giá giao diện & Lộ trình áp dụng (Audit Scorecard)

Phần này tổng hợp **18 tiêu chí kiểm duyệt định lượng** rút ra trực tiếp từ Phần A, B, C để nhóm phát triển và QA dùng làm **cổng kiểm soát chất lượng trước mỗi đợt phát hành (Pre-Release Gate)** cho **TinHocPortal**.

### D.1. Thang chấm điểm & Phân mức ưu tiên (P0 / P1 / P2)

| Mức ưu tiên | Ý nghĩa kiểm duyệt | Số tiêu chí | Ngưỡng đạt trước Release |
| :--- | :--- | :---: | :--- |
| **P0 — Bắt buộc (Release Blocker)** | Tiêu chí an toàn pháp lý, bảo mật cơ bản, WCAG AA cốt lõi và tính nhất quán nội dung; vi phạm sẽ **chặn phát hành chính thức**. | **7 tiêu chí** | **Bắt buộc đạt 7/7 (100%)** |
| **P1 — Khuyến nghị cao (Quality Gate)** | Tiêu chí tối ưu trải nghiệm, vùng chạm cảm ứng, khả năng tiếp cận nâng cao, Core Web Vitals và hoàn thiện minh bạch người dùng. | **7 tiêu chí** | **Mục tiêu đạt ≥ 6/7 (≥ 85%)** |
| **P2 — Mở rộng & Dài hạn (Enhancement)** | Tiêu chí kiến trúc bền vững, chuẩn học liệu mở OER, kiểm soát nội dung đa phương tiện/AI và quản trị rủi ro tính năng tương lai. | **4 tiêu chí** | **Lên kế hoạch theo quý / phiên bản lớn** |

**Quy ước chấm điểm mỗi tiêu chí:** `Đạt (2 điểm)` — đáp ứng 100% ngưỡng định lượng trên toàn bộ phạm vi áp dụng; `Đạt một phần (1 điểm)` — đã triển khai trên các màn hình chính nhưng còn sót trang phụ; `Chưa đạt (0 điểm)` — chưa đáp ứng ngưỡng quy định. **Tổng điểm tối đa: 36 điểm** *(Khuyến nghị phát hành chuẩn: ≥ 30/36 điểm và không có tiêu chí P0 nào dưới 2 điểm)*.

---

### D.2. Bảng điểm kiểm duyệt phát hành (18 tiêu chí định lượng)

#### Nhóm P0 — Bắt buộc (Release Blocker)

| Mã | Tiêu chí kiểm duyệt | Nguồn chuẩn | Ngưỡng định lượng bắt buộc | Hiện trạng | Điểm |
| :--- | :--- | :--- | :--- | :---: | :---: |
| **P0-01** | **Tương phản màu WCAG 2.2 AA trên 4 biến thể giao diện** | Mục B.2.1 (SC 1.4.3, 1.4.11) | 100% văn bản thường ≥ **4.5:1**, văn bản lớn ≥ **3.0:1**, viền input/control & focus ring ≥ **3.0:1** trên cả `Dark`, `Light`, `Ocean Dark`, `Ocean Light`; cỡ chữ ≥ `12px` (đã sửa `--c-primary`, `--c-text-muted`, `--c-error`, `--c-border-control`, `.omap-haze-btn`). | **Đạt** *(15/15 cặp PASS)* | `2 / 2` |
| **P0-02** | **Điều hướng bàn phím, Skip-link, Focus Trap & `aria-live`** | Mục A.3, B.2.4 (SC 2.4.1, 2.4.11) | 100% trong **42 trang HTML** có `.skip-link` tới `#main`; `scroll-padding-top: 88px`; `#account-menu`/`#logout-confirm` đóng bằng `Esc` + focus trap + `aria-expanded`; có `aria-live` cho toast & lỗi form; nút chỉ có icon/ký tự có `aria-label`. | **Đạt** | `2 / 2` |
| **P0-03** | **Vùng chạm tối thiểu WCAG 2.2 AA & 01 CTA chính duy nhất** | Mục A.1, A.2, B.2.3 (SC 2.5.8) | 0% phần tử tương tác dưới **`24×24px`** (`.toast__close` `44×44px`); 100% vùng màn hình/nhóm nút chỉ có tối đa **01 `.btn-primary`/`.btn--primary`** (đã hạ nút phụ ở `#state-kmap`); menu cấp 1 ≤ 6 mục. | **Đạt** | `2 / 2` |
| **P0-04** | **Trang Chính sách bảo mật (`pages/privacy.html`)** | Mục C.1.3 (Luật 91/2025/QH15, NĐ 356/2025/NĐ-CP) | Có trang `pages/privacy.html` truy cập công khai, đủ **08 mục bắt buộc** (gồm mốc phản hồi **02 ngày làm việc** và thông báo sự cố **72 giờ** tới Cục A05); gắn link từ `register.html`, `visitor-topic-feedback.html`, `settings.html`, footer. | **Đạt** | `2 / 2` |
| **P0-05** | **Trang Điều khoản sử dụng & Đồng ý tự nguyện** | Mục A.3, C.1.5, C.1.6 (Điều 9 Luật 91/2025/QH15) | Có trang `pages/terms.html` đủ **05 nhóm điều khoản** (gồm trung thực học thuật & giấy phép OER/OSS); checkbox tại `pages/register.html` **không tích sẵn (`checked` = false)**, có link clickable tới cả Điều khoản & Bảo mật. | **Đạt** | `2 / 2` |
| **P0-06** | **Bảo mật mật khẩu & Tách dữ liệu tài khoản kiểm thử** | Mục A.1, C.1.2 (Luật 91/2025/QH15) | Bản production: **0 mật khẩu plain text** trong `localStorage`/client, băm bằng `Argon2id`/`bcrypt` ở backend, gỡ 100% tài khoản mẫu khỏi `login.html`. *(Bản demo học tập: đã thu gọn vào `<details>` + gắn nhãn cảnh báo rõ ràng).* | Đạt một phần *(chờ backend)* | `1 / 2` |
| **P0-07** | **Đồng bộ số liệu học phần & Giấy phép thư viện bên thứ ba** | Mục A.3, C.2.2, C.2.4 | 100% các trang HTML và thẻ `meta` hiển thị đồng nhất **5 chương — 37 bài giảng — 24 bài thực hành** (0 trang còn ghi 31/18); giữ nguyên `LICENSE` của mọi thư viện bên thứ ba (Bootstrap 5.3.9 MIT). | **Đạt** | `2 / 2` |

#### Nhóm P1 — Khuyến nghị cao (Quality Gate)

| Mã | Tiêu chí kiểm duyệt | Nguồn chuẩn | Ngưỡng định lượng khuyến nghị | Hiện trạng | Điểm |
| :--- | :--- | :--- | :--- | :---: | :---: |
| **P1-01** | **Vùng chạm tối ưu cho cảm ứng (44–48px)** | Mục A.2, B.2.3 (SC 2.5.5) | Nút/input chuẩn `48px`; 100% điều khiển tương tác trên mobile/tablet (`≤ 1024px`) đạt vùng chạm hiệu dụng **≥ `44×44px`** (đã nâng `.cr-toggle-btn`, `.pagination__page`, `.mode-switcher`, `.nav-item` mobile, `.switch`, `.bs .btn-sm` cảm ứng) với khoảng hở ≥ `8px`. | **Đạt** | `2 / 2` |
| **P1-02** | **Chế độ chữ lớn (`data-font="large"`) & Zoom 200% + Measure** | Mục A.5, B.2.2, B.3.1 | Đã sửa `--font-mono` trỏ đúng `Roboto Mono`; khối đọc bài `.reading-card` đặt `max-width: 68ch` & `line-height: 1.7`; xử lý chống tràn ngang ở `≤ 430px` *(còn chuyển dần các token còn lại sang `rem`)*. | Đạt một phần | `1 / 2` |
| **P1-03** | **Hợp nhất Breakpoints & Chuẩn bảng Responsive** | Mục A.4, B.1.1, B.1.3 | Không còn xung đột bố cục tại vùng `576–640px` và `992–1024px`; hợp nhất `responsive.css` về 5 mốc Bootstrap (`576/768/992/1200/1400px`); chuẩn hóa `.table-responsive` cho toàn bộ bảng quản trị nhiều cột. | Đạt một phần | `1 / 2` |
| **P1-04** | **Đầy đủ 8 trạng thái thành phần (gồm `:active`, Skeleton, Empty)** | Mục A.3, B.3.2 | Đã bổ sung `:active` cho `.btn`, hỗ trợ `prefers-reduced-motion`, duy trì `.skeleton` & `.empty-state`. | **Đạt** | `2 / 2` |
| **P1-05** | **Chỉ số hiệu năng UI — Core Web Vitals (p75)** | Mục B.3.3 | Trên **8 màn hình Đường dẫn vàng**: banner lưu trữ cục bộ dùng `position: fixed` (CLS = 0), Zero-FOUC khi nạp theme. *(Cần đo định kỳ Lighthouse/CrUX trên môi trường mạng thực tế).* | Đạt một phần | `1 / 2` |
| **P1-06** | **Minh bạch Lưu trữ cục bộ & Tự phục vụ quyền riêng tư** | Mục C.1.4, C.1.6 | Đã có banner thông báo `localStorage` (CLS = 0); `settings.html` có mục **"Quyền riêng tư & Dữ liệu cá nhân"** cho phép xem tóm tắt, xuất JSON (lọc mật khẩu) và xóa dữ liệu cục bộ kèm Bootstrap Modal xác nhận. | **Đạt** | `2 / 2` |
| **P1-07** | **Phông chữ & Chuẩn hóa chân trang pháp lý** | Mục B.3.3, C.1.6, C.2.1 | Đã chuẩn hóa chân trang `© 2026 TinHocPortal (Nhóm hoihongdau)` + 3 liên kết pháp lý trên toàn bộ trang công khai/lỗi và công bố rõ Google Fonts trong `privacy.html` *(tùy chọn self-host `.woff2` ở giai đoạn sau)*. | Đạt một phần | `1 / 2` |

#### Nhóm P2 — Mở rộng & Tối ưu dài hạn (Enhancement)

| Mã | Tiêu chí kiểm duyệt | Nguồn chuẩn | Ngưỡng định lượng mục tiêu | Hiện trạng | Điểm |
| :--- | :--- | :--- | :--- | :---: | :---: |
| **P2-01** | **Tối ưu luồng 80/20 cho Giảng viên & Chuyển đổi Học thử** | Mục A.6 | Bổ sung lối tắt *Chấm bài ngay (N)* trên đầu `teacher-dashboard.html`; bổ sung CTA lưu tiến độ từ `visitor-practice-preview.html` sang `register.html`; mở rộng vùng bấm `.lesson-row` và chuyển `.kmap-branch__list` sang `<ul><li>`. | Chưa đạt | `0 / 2` |
| **P2-02** | **Công bố giấy phép OER & Quy trình kiểm duyệt học liệu AI** | Mục C.2.4 | Gắn nhãn giấy phép thống nhất (**CC BY 4.0** hoặc **CC BY-NC-SA 4.0**) cho 5 chương CSE122; thiết lập checklist kiểm duyệt học liệu có dùng AI hỗ trợ theo Điều 12a Luật SHTT & NĐ 134/2026/NĐ-CP; thêm header bản quyền cho `js/icons.js`, `assets/icons.svg`. | Chưa đạt | `0 / 2` |
| **P2-03** | **Chuẩn ghi nguồn TASL & Kiểm soát Media khi bổ sung ảnh/video** | Mục B.2.4, C.2.3 | 100% ảnh/minh họa/video mới sử dụng nguồn hợp lệ (tự tạo / CC0 / CC-BY), có đầy đủ `alt`, `width`/`height` hoặc `aspect-ratio`, và trích dẫn đủ 4 thành phần **TASL** cho tài nguyên Creative Commons. | Chưa áp dụng *(chưa có `<img>`)* | `N/A` |
| **P2-04** | **Tách mô-đun CSS & Quản trị rủi ro dữ liệu nhạy cảm (DPIA)** | Mục B.3.3, C.1.1, C.1.2 | Tách `css/style.css` (> 9.000 dòng) theo mô-đun (`base`, `classroom`, `ocean`) để giảm CSSOM parse time; bắt buộc lập **DPIA** và cơ chế Opt-in trước khi bổ sung analytics hành vi hoặc giám sát thi trực tuyến. | Chưa đạt | `0 / 2` |

> **Điểm sau đợt triển khai chuẩn hóa (13/12/2026):** **23 / 34 điểm khả dụng** *(tăng từ mức nền 7/34; đạt trọn vẹn 6/7 tiêu chí P0 cho web tĩnh và P0-06 ở mức demo an toàn chờ hạ tầng backend)*.

---

### D.3. Lộ trình triển khai chuẩn hóa theo 3 giai đoạn

| Giai đoạn | Thời lượng đề xuất | Phạm vi công việc trọng tâm | Đầu ra nghiệm thu (Exit Criteria) |
| :--- | :---: | :--- | :--- |
| **Giai đoạn 1: Khắc phục P0 (Tuân thủ & An toàn)** | Sprint 1 (1–2 tuần) | • Hiệu chỉnh bảng màu WCAG AA & tách `--c-border-control`, sửa `.omap-haze-btn` trong `css/style.css`.<br>• Chèn `.skip-link`, `scroll-padding-top: 88px`, `aria-live`, sửa `.toast__close` và nâng cấp `#account-menu`/`#logout-confirm` (hỗ trợ `Esc` + focus trap).<br>• Tạo `pages/privacy.html`, `pages/terms.html`, gỡ `checked` mặc định ở `register.html`, sửa 2 CTA chính ở `#state-kmap`, đồng bộ số liệu `37 bài giảng / 24 thực hành`.<br>• Gắn cảnh báo demo / lên kế hoạch tách backend xác thực (trước production). | **Đạt 7/7 tiêu chí P0** trên toàn bộ 40 trang HTML; kiểm tra tự động (axe / Lighthouse Accessibility) đạt **≥ 95/100** trên 8 màn hình Đường dẫn vàng. |
| **Giai đoạn 2: Chuẩn hóa P1 (Hệ thống & Hiệu năng)** | Sprint 2 (1–2 tuần) | • Nâng vùng chạm mobile lên `44–48px` (`.cr-toggle-btn`, `.pagination__page`, `.mode-switcher`, `.nav-item` mobile).<br>• Sửa `--font-mono`, chuyển `--fs-*` sang `rem` cho `data-font="large"`, áp dụng `max-width: 68ch` cho `.reading-card`.<br>• Hợp nhất breakpoints `responsive.css` về 5 mốc Bootstrap; bổ sung `:active` cho `.btn`, kích hoạt `.skeleton` & `.empty-state`.<br>• Self-host `Roboto` & `Roboto Mono` (`.woff2` + `OFL.txt`), thêm banner `localStorage`, mục quyền riêng tư ở `settings.html` và chuẩn hóa footer. | **Đạt ≥ 6/7 tiêu chí P1**; Core Web Vitals đạt mức **Good** (`LCP ≤ 2.5s`, `INP ≤ 200ms`, `CLS ≤ 0.1`); 0 request ngoài tới Google Fonts. |
| **Giai đoạn 3: Mở rộng P2 (Tối ưu & Quản trị bền vững)** | Sprint 3+ (Liên tục) | • Tối ưu 80/20 cho `teacher-dashboard.html` và luồng chuyển đổi từ `visitor-practice-preview.html`.<br>• Công bố giấy phép OER (CC BY / CC BY-NC-SA) cho 5 chương, áp dụng quy chuẩn TASL & duyệt học liệu AI.<br>• Tách mô-đun `css/style.css` theo vai trò/chế độ; thiết lập quy trình DPIA khi mở rộng tính năng phân tích/thi trực tuyến. | **Tổng điểm Scorecard ≥ 32/36**; tài liệu trở thành tiêu chuẩn bắt buộc trong quy trình Code Review (PR Template). |

---

## 6. Tài liệu tham khảo chuẩn (References)

### Tiêu chuẩn UI/UX, Khả năng tiếp cận & Hiệu năng Web quốc tế
1. **Laws of UX** (Jon Yablonski) — Tổng hợp cơ sở khoa học hành vi cho Hick's Law, Fitts's Law, Jakob's Law, Miller's Law, Gestalt Principles, Pareto Principle: https://lawsofux.com/
2. **W3C — Web Content Accessibility Guidelines (WCAG) 2.1 & 2.2** (W3C Recommendation, đặc biệt các tiêu chí SC 1.4.3, 1.4.4, 1.4.10, 1.4.11, 1.4.12, 2.4.1, 2.4.11, 2.5.5, 2.5.8): https://www.w3.org/TR/WCAG22/
3. **Google web.dev — Core Web Vitals** (LCP, INP, CLS & quy chuẩn đo p75 CrUX): https://web.dev/articles/vitals
4. **Material Design 3 (Google)** — Color Roles, Accessibility & Touch Target Guidelines: https://m3.material.io/
5. **Ant Design (Ant Group)** — Enterprise Design Values, Tables, Filters & Component States: https://ant.design/docs/spec/introduce
6. **Tailwind UI / Tailwind Plus** — Application UI Patterns & Spacing/Typography Systems: https://tailwindcss.com/plus
7. **Bootstrap v5.3 Documentation** — 12-Column Grid, Breakpoints & Accessible Components: https://getbootstrap.com/docs/5.3/

### Quy định pháp lý Việt Nam & Giấy phép tài nguyên
8. **Quốc hội nước CHXHCN Việt Nam** — *Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15* (thông qua ngày 26/06/2025, hiệu lực từ 01/01/2026).
9. **Chính phủ nước CHXHCN Việt Nam** — *Nghị định số 356/2025/NĐ-CP* (ban hành 31/12/2025, hiệu lực từ 01/01/2026, quy định chi tiết thi hành Luật Bảo vệ dữ liệu cá nhân, thay thế *Nghị định số 13/2023/NĐ-CP* ngày 17/04/2023).
10. **Quốc hội nước CHXHCN Việt Nam** — *Luật Sở hữu trí tuệ số 50/2005/QH11* (sửa đổi, bổ sung năm 2009, 2019 và *Luật số 07/2022/QH15*, đặc biệt Điều 12a, Điều 15, Điều 25) & *Nghị định số 134/2026/NĐ-CP* (ban hành 06/04/2026, sửa đổi bổ sung NĐ 17/2023/NĐ-CP về quyền tác giả, quyền liên quan).
11. **Chính phủ nước CHXHCN Việt Nam** — *Nghị định số 30/2020/NĐ-CP* (ngày 05/03/2020) về công tác văn thư *(căn cứ học liệu phần Tin học văn phòng CSE122)* và *Bộ luật Dân sự số 91/2015/QH13* (Điều 32 về quyền của cá nhân đối với hình ảnh).
12. **Giấy phép mã nguồn mở, phông chữ & học liệu mở:**
    - **SIL Open Font License 1.1 (OFL-1.1):** https://openfontlicense.org/
    - **The MIT License (OSI):** https://opensource.org/license/mit
    - **Creative Commons Licenses (CC BY 4.0, CC BY-NC-SA 4.0, CC0) & TASL Best Practices:** https://creativecommons.org/licenses/
