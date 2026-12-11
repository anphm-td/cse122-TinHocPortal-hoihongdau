# Hướng dẫn tích hợp Bootstrap 5.3.9 (Scoped `.bs`) vào TinHocPortal

Tài liệu này mô tả quy ước dùng **Bootstrap 5.3.9** an toàn trong dự án **TinHocPortal** (HTML/CSS/JS tĩnh chạy trực tiếp trên GitHub Pages) mà không làm xung đột với 13 class cũ trùng tên trong `css/style.css` (`.row`, `.btn`, `.card`, `.modal`, `.badge`, `.alert`, `.table`, `.container`, `.nav-item`, `.toast`, `.progress`, `.pagination`, `.text-muted`).

---

## 1. Kiến trúc tệp

| Tệp | Vai trò |
|---|---|
| `vendor/bootstrap/5.3.9/bootstrap.min.css` | Bản gốc Bootstrap 5.3.9 dùng làm nguồn đầu vào (không nhúng trực tiếp vào HTML) |
| `vendor/bootstrap/5.3.9/bootstrap.scoped.min.css` | Bản CSS đã gắn tiền tố phạm vi `.bs` (nhúng vào các trang dùng Bootstrap) |
| `vendor/bootstrap/5.3.9/bootstrap.bundle.min.js` | Bootstrap JS + Popper cho Modal, Dropdown, Collapse, Offcanvas... |
| `vendor/bootstrap/5.3.9/LICENSE` | Giấy phép MIT của Bootstrap |
| `scripts/scope_bootstrap.py` | Script Python (chỉ dùng stdlib) chuyển `bootstrap.min.css` → `bootstrap.scoped.min.css` và tự kiểm chứng (`--check`) |
| `css/bs-bridge.css` | Nối biến `--bs-*` sang token màu/chữ/bo góc của `css/style.css` và trung hòa các thuộc tính rò rỉ từ class cũ |
| `js/theme.js` | Tự động đồng bộ `data-bs-theme="light" | "dark"` trong `applyTheme()` |

---

## 2. Cách áp dụng Bootstrap cho trang mới hoặc trang chuyển đổi

### Bước 1: Thứ tự nạp CSS và JS trong `<head>`

Nạp bản Bootstrap scoped **sau** `style.css` + `responsive.css`, và nạp `bs-bridge.css` **cuối cùng**:

```html
<link rel="stylesheet" href="../css/style.css">
<link rel="stylesheet" href="../css/responsive.css">
<link rel="stylesheet" href="../vendor/bootstrap/5.3.9/bootstrap.scoped.min.css">
<link rel="stylesheet" href="../css/bs-bridge.css">

<script src="../js/theme.js"></script>
<script src="../js/icons.js" defer></script>
<script src="../js/store.js" defer></script>
<script src="../js/deep-cs.js" defer></script>
<script src="../vendor/bootstrap/5.3.9/bootstrap.bundle.min.js" defer></script>
<script src="../js/auth.js" defer></script>
<script src="../js/app-portal.js" defer></script>
```

### Bước 2: Gắn vùng phạm vi `.bs`

- Đặt class `bs` ở vùng nội dung chính `<main>` (ví dụ `<main id="main" class="page-content bs">`, `<main id="main" class="cr-main bs">`, `<main id="main" class="auth-page bs">`, hoặc `<main id="main" class="bs">` trên trang công khai).
- Các thành phần Bootstrap Modal gắn ở cuối `<body>` phải bọc trong `<div class="bs">...</div>`.
- **Không** bọc các thành phần overlay cũ của shell (`#account-menu`, `#logout-confirm`, `#deepcs-modal-host`, `.toast`) trong `.bs`.

### Bước 3: Quy ước viết HTML/JS trong vùng `.bs`

1. **Ưu tiên class Bootstrap chuẩn trong vùng `.bs`:** Dùng `btn btn-primary`, `btn btn-secondary`, `form-control`, `form-select`, `row g-3` + `col-*`, `d-flex flex-wrap align-items-center gap-*`. Lớp `css/bs-bridge.css` vẫn duy trì tương thích cho các modifier động (`btn--*`, `badge--*`, `alert--*`) sinh từ phòng lab / module chuyên biệt.
2. **Không dùng `class="row"` kiểu flex cũ bên trong `.bs`:** Trong `.bs`, `.row` là lưới 12 cột của Bootstrap (có margin âm ngang và yêu cầu con trực tiếp là `.col-*`). Mọi thanh hành động ngang bên trong `.bs` dùng `d-flex flex-wrap align-items-center gap-*`.
3. **Không đặt `.card` chung thẻ với `.col-*`:** Luôn bọc `<section class="card h-100">` bên trong `<div class="col-12 col-lg-7">` để giữ đúng khoảng hở `g-*` của lưới Bootstrap.
4. **Bảng trên màn hình hẹp:** Bọc `<table class="table table-hover align-middle mb-0">` trong `<div class="table-responsive">` để cuộn ngang mượt mà.
5. **Thông báo lỗi/chú ý trong `.alert`:** Dùng `.alert-heading` cho tiêu đề và `.alert-text` (hoặc giữ `.alert--*` + `.alert__title` / `.alert__text` cho các khối do JS động ghi đè).
6. **Modal tuần tự:** Bootstrap chỉ mở một modal tại một thời điểm — khi chuyển từ modal A sang modal B, chờ sự kiện `hidden.bs.modal` của modal A rồi mới gọi `bootstrap.Modal.getOrCreateInstance(modalB).show()`.

---

## 3. Phạm vi áp dụng hiện tại (40/40 trang HTML)

Bootstrap 5.3.9 theo phạm vi `.bs` đã được áp dụng đồng bộ trên **toàn bộ 40/40 trang HTML** của dự án:

- **Quản trị viên (3):** `admin-dashboard.html`, `admin-user-management.html`, `admin-curriculum-config.html`
- **Tài khoản & Dùng chung (6):** `admin-account.html`, `teacher-account.html`, `student-account.html`, `profile.html`, `settings.html`, `notifications.html`
- **Xác thực & Trang lỗi (8):** `login.html`, `register.html`, `forgot-password.html`, `reset-password.html`, `reset-password-expired.html`, `reset-password-success.html`, `403.html`, `404.html`
- **Công khai & Khách tham quan (5):** `index.html`, `pages/index.html`, `visitor-course-overview.html`, `visitor-practice-preview.html`, `visitor-topic-feedback.html`
- **Giảng viên (9):** `teacher-dashboard.html`, `teacher-my-classes.html`, `teacher-assign-practice.html`, `teacher-assigned-list.html`, `teacher-practice-manage.html`, `teacher-lesson-manage.html`, `teacher-grading.html`, `teacher-question-bank.html`, `teacher-analysis.html`
- **Sinh viên (9):** `student-dashboard.html`, `student-my-assignments.html`, `student-practice-detail.html`, `student-quiz-list.html`, `student-learning-results.html`, `student-submission-result.html`, `student-lesson-view.html`, `student-practice-do.html`, `student-quiz.html`

---

## 4. Lệnh tạo lại và kiểm tra CSS scoped

Khi cập nhật phiên bản Bootstrap trong `vendor/bootstrap/<version>/bootstrap.min.css` hoặc sửa `scripts/scope_bootstrap.py`:

```powershell
# Sinh lại file bootstrap.scoped.min.css
python scripts/scope_bootstrap.py

# Kiểm tra file bootstrap.scoped.min.css đã khớp bản nguồn chưa
python scripts/scope_bootstrap.py --check
```
