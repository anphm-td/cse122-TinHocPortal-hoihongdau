# Hướng dẫn thêm bài giảng `.md` vào `db.json`

Thư mục `content/lessons/` chứa các bài giảng dạng Markdown. Script `scripts/import_lessons.py` sẽ đọc các file `.md` (có hoặc không có YAML frontmatter), chuyển sang JSON + HTML chuẩn theo `.reading-card` và cập nhật vào `db.json` mà không làm trùng dữ liệu.

## 1. Quy ước đặt tên file

Đặt tên theo mẫu:

```text
ch<số-chương>-<thứ-tự-2-chữ-số>-<slug>.md
```

Ví dụ:
- `ch1-01-gioi-thieu-office.md`
- `ch1-04-mail-merge-thu-moi.md`
- `ch2-01-he-dieu-hanh.md`

Các file bắt đầu bằng dấu `_` (như `_template.md`) và `README.md` sẽ tự động bị bỏ qua khi chạy quét thư mục.

## 2. Cấu trúc file Markdown

- **Cách chuẩn:** copy `_template.md` và điền thông tin trong phần `--- ... ---`.
- **Cách nhanh (không cần frontmatter):** chỉ cần gửi file `.md` bình thường có tiêu đề `# Tên bài học`, các mục `## ...`, danh sách `- ...` hoặc `1. ...`, bảng Markdown và tùy chọn khối `> **Ghi nhớ:** ...`. Script sẽ tự suy luận `chapterId`, `order`, `id`, `slug`, `summary` và `rememberNote`.

## 3. Các lệnh sử dụng

Chạy từ thư mục gốc dự án (`cse122-TinHocPortal-hoihongdau`):

```bash
# Đồng bộ toàn bộ bài giảng trong content/lessons/ vào db.json
python scripts/import_lessons.py

# Nhập 1 hoặc nhiều file .md từ bên ngoài (tự copy vào content/lessons/)
python scripts/import_lessons.py duong-dan/bai-giang.md --chapter ch1 --order 2 --copy

# Xem trước kết quả parse mà không ghi vào db.json
python scripts/import_lessons.py duong-dan/bai-giang.md --dry-run

# Kiểm tra tính hợp lệ của db.json
python scripts/import_lessons.py --validate
```
