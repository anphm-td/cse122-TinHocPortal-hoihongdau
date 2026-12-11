# cse122-TinHocPortal-hoihongdau

## Cập nhật mới — Tính năng Tham gia lớp bằng mã mời (`class-enrollment`)

Bổ sung luồng tham gia lớp học phần theo cơ chế **mã tham gia (Join Code)** đồng bộ hai chiều giữa **Giảng viên** và **Sinh viên** qua `localStorage` (`THPStore` & `THPAuth`).

### 1. Phía Giảng viên (`pages/teacher-my-classes.html`, `js/students.js`)
- **Quản lý mã tham gia lớp (`Join Code`):**
  - Hiển thị mã mời dạng `THP-XXXX` cho từng lớp học phần (tự động sinh mã khi tạo lớp mới và tự chuẩn hóa cho dữ liệu lớp cũ).
  - Hỗ trợ **Sao chép mã** nhanh và **Đổi mã mới** (vô hiệu hóa mã cũ).
- **Cấu hình chế độ duyệt theo từng lớp:**
  - `Vào ngay bằng mã` (`auto`): sinh viên nhập đúng mã sẽ gia nhập lớp ngay lập tức.
  - `Chờ giảng viên duyệt` (`approval`): sinh viên nhập đúng mã sẽ gửi yêu cầu vào hàng chờ duyệt.
  - Hỗ trợ **Mở / Tạm khóa nhận sinh viên** theo từng lớp (lớp ở trạng thái `Lưu trữ` tự động khóa tham gia).
  - Có thể thiết lập đầy đủ ngay trong modal **Tạo / Chỉnh sửa lớp** hoặc trực tiếp trên thanh công cụ lớp đang chọn.
- **Khối duyệt yêu cầu tham gia lớp:**
  - Hiển thị badge số yêu cầu chờ duyệt trên từng thẻ lớp và bảng duyệt ngay phía trên danh sách sinh viên.
  - Hỗ trợ **Chấp nhận**, **Từ chối**, **Duyệt tất cả**, chuyển phạm vi xem theo lớp đang chọn hoặc tất cả các lớp.
  - Tự động cập nhật lớp cho sinh viên, gửi thông báo kết quả và ghi nhật ký hoạt động.

### 2. Phía Sinh viên (`pages/student-dashboard.html`, `pages/register.html`, `js/app-student.js`, `js/auth.js`)
- **Trang đăng ký tài khoản (`pages/register.html`):**
  - Đã xóa trường chọn **Lớp học phần** khi đăng ký; sinh viên mới tạo tài khoản sẽ ở trạng thái `Chưa phân lớp` và chủ động nhập mã tham gia lớp do giảng viên cung cấp sau khi vào trang tổng quan.
- **Tách riêng tiến độ học tập theo từng tài khoản sinh viên (`js/store.js`, `js/deep-cs.js`, `js/app-student.js`):**
  - Khóa lưu tiến độ (`completedLessons`, `practiceSteps`, `quizAttempts`, `thp-deepcs-state-v2`, lộ trình cá nhân và tiến độ đọc bài) được phân tách theo `user.id`.
  - Tài khoản demo `sv-01` (Nguyễn Minh An) giữ nguyên dữ liệu demo; mọi tài khoản sinh viên đăng ký mới bắt đầu sạch (`0/37` bài, chỉ mở sẵn **Chương 1**, các Chương 2–5 khóa mặc định).
- **Thẻ "Lớp học của tôi" & nút `+ Tham gia lớp bằng mã`:**
  - Hiển thị lớp hiện tại, giảng viên phụ trách, lịch học/phòng học và trạng thái yêu cầu chờ duyệt (kèm nút **Hủy** yêu cầu).
- **Modal nhập mã tham gia lớp:**
  - Sinh viên chỉ tham gia bằng mã do giảng viên cung cấp (không phân biệt chữ hoa/thường).
  - Kiểm tra đầy đủ điều kiện: mã không hợp lệ, lớp đã lưu trữ, lớp đang tạm khóa, đã ở trong lớp đó, hoặc đã gửi yêu cầu chờ duyệt trước đó.
  - Tự động cập nhật phiên đăng nhập và giao diện ngay khi tham gia thành công.


### 3. Tệp & khóa lưu trữ đã cập nhật
- `js/store.js`:
  - Thêm trường `joinCode`, `joinMode`, `joinOpen` cho `thp_classes_v1` (tự động chuẩn hóa dữ liệu lớp cũ).
  - Thêm khóa `thp_class_join_requests_v1` và các API `generateJoinCode`, `findClassByJoinCode`, `getTeacherForClass`, `getJoinRequests`, `requestJoinClass`, `reviewJoinRequest`, `cancelJoinRequest`.
  - Tách riêng khóa tiến độ `completedLessons`, `practiceSteps`, `quizAttempts` theo `user.id` (ngoại trừ tài khoản demo `sv-01`).
- `js/deep-cs.js`: tách riêng khóa trạng thái `thp-deepcs-state-v2` theo `user.id` để tài khoản sinh viên mới chỉ mở mặc định **Chương 1** và không kế thừa tiến độ của tài khoản khác trên cùng trình duyệt.
- `js/auth.js`, `pages/register.html`: bỏ trường chọn **Lớp học phần** khi đăng ký (sinh viên mới mặc định `Chưa phân lớp`) và export `hydrateUserUI` để đồng bộ giao diện tài khoản ngay khi sinh viên vào lớp.
- `pages/teacher-my-classes.html`, `js/students.js`: giao diện quản lý mã tham gia lớp, cấu hình chế độ duyệt/khóa mở và bảng duyệt yêu cầu sinh viên.
- `pages/student-dashboard.html`, `js/app-student.js`: thẻ **Lớp học của tôi**, modal nhập mã tham gia lớp, và tách riêng khóa lưu lộ trình cá nhân (`thp_station_route_goal_v1`) cùng tiến độ đọc bài (`thp_lesson_read_progress_v1`) theo `user.id`.
- `css/style.css`: bổ sung style giao diện tham gia lớp cho cả Dark/Light mode và responsive mobile.
