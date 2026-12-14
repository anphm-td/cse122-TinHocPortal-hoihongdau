# TinHocPortal — CSE122 (Tin học đại cương)

Cổng học tập tĩnh (HTML/CSS/JS thuần, chạy trực tiếp trên GitHub Pages) cho học phần **CSE122 • Tin học đại cương**, hỗ trợ 2 chế độ trải nghiệm (**Học thông thường** & **Biển sâu 0–11.000m**), hệ thống phòng thí nghiệm tương tác và phương pháp học tập DEEP-CS v2.0.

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
