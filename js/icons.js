/* ============================================================
   TinHocPortal — icons.js
   Bộ 50 icon nét đơn tối giản (24x24, stroke 1.5px, round)
   - Hoạt động trên cả http://localhost lẫn mở file:/// trực tiếp
   - Khớp 1:1 với assets/icons.svg
   ============================================================ */
(function (global) {
  "use strict";

  var DEFAULT_SIZE = 20;
  var DEFAULT_STROKE = 1.5;
  var APPROVED_SPEC = {
    size: DEFAULT_SIZE,
    strokeWidth: DEFAULT_STROKE,
    colorDark: "#54b8ae",
    colorLight: "#0f766e",
    lineCap: "round",
    lineJoin: "round"
  };

  var GROUPS = [
    { id: "nav", label: "Điều hướng & Shell" },
    { id: "learn", label: "Học tập & Phòng học" },
    { id: "chapters", label: "5 Chương CSE122" },
    { id: "ocean", label: "Hành trình Biển sâu" },
    { id: "manage", label: "Giảng viên & Quản trị" },
    { id: "status", label: "Trạng thái & Phản hồi" },
    { id: "utils", label: "Thao tác & Tiện ích" }
  ];

  var CATALOG = [
    /* 1. Điều hướng & Shell (8) */
    {
      name: "home",
      group: "nav",
      label: "Tổng quan",
      usage: "Trang chủ, Tổng quan chương trình",
      body: '<path d="M3.5 10.5L12 3.5l8.5 7"/><path d="M5.5 9v10a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5V9"/><path d="M9.5 20.5v-6a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6"/>'
    },
    {
      name: "sidebar-toggle",
      group: "nav",
      label: "Ẩn / hiện mục lục",
      usage: "Nút icon-only trên thanh trên cùng phòng học",
      body: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><line x1="9" y1="4" x2="9" y2="20"/>'
    },
    {
      name: "menu",
      group: "nav",
      label: "Menu di động",
      usage: "Mở thanh điều hướng trên màn hình nhỏ",
      body: '<line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/>'
    },
    {
      name: "bell",
      group: "nav",
      label: "Thông báo",
      usage: "Trung tâm thông báo & nhắc lịch ôn tập",
      body: '<path d="M6.5 10a5.5 5.5 0 0 1 11 0c0 4 1.5 5.5 2 6.5H4.5c.5-1 2-2.5 2-6.5"/><path d="M9.8 19.5a2.4 2.4 0 0 0 4.4 0"/>'
    },
    {
      name: "user",
      group: "nav",
      label: "Hồ sơ cá nhân",
      usage: "Tài khoản & thông tin sinh viên/giảng viên",
      body: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>'
    },
    {
      name: "settings",
      group: "nav",
      label: "Cài đặt",
      usage: "Cài đặt trải nghiệm, chế độ sáng/tối",
      body: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a1.8 1.8 0 0 1-2.55 2.55l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a1.8 1.8 0 0 1-3.6 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a1.8 1.8 0 0 1-2.55-2.55l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a1.8 1.8 0 0 1 0-3.6h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a1.8 1.8 0 0 1 2.55-2.55l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a1.8 1.8 0 0 1 3.6 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a1.8 1.8 0 0 1 2.55 2.55l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a1.8 1.8 0 0 1 0 3.6h-.09a1.65 1.65 0 0 0-1.51 1z"/>'
    },
    {
      name: "help-circle",
      group: "nav",
      label: "Trợ giúp",
      usage: "Hướng dẫn sử dụng & hỗ trợ học tập",
      body: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.6 2.6 0 0 1 5 .9c0 1.7-2.5 2.2-2.5 3.6"/><line x1="12" y1="17" x2="12.01" y2="17"/>'
    },
    {
      name: "log-out",
      group: "nav",
      label: "Đăng xuất",
      usage: "Thoát phiên tài khoản hiện tại",
      body: '<path d="M9 20H5.5A1.5 1.5 0 0 1 4 18.5v-13A1.5 1.5 0 0 1 5.5 4H9"/><path d="M15.5 16l4-4-4-4"/><line x1="19.5" y1="12" x2="9.5" y2="12"/>'
    },

    /* 2. Học tập & Phòng học (8) */
    {
      name: "book-open",
      group: "learn",
      label: "Bài giảng",
      usage: "Nội dung bài học lý thuyết",
      body: '<path d="M2.5 5.5A2.5 2.5 0 0 1 5 3h4.5A2.5 2.5 0 0 1 12 5.5V20a2 2 0 0 0-2-2H4.5a2 2 0 0 1-2-2V5.5z"/><path d="M21.5 5.5A2.5 2.5 0 0 0 19 3h-4.5A2.5 2.5 0 0 0 12 5.5V20a2 2 0 0 1 2-2h5.5a2 2 0 0 0 2-2V5.5z"/>'
    },
    {
      name: "play",
      group: "learn",
      label: "Phát video",
      usage: "Trình phát video bài giảng",
      body: '<path d="M7.5 5.2l11 6.8-11 6.8V5.2z"/>'
    },
    {
      name: "pause",
      group: "learn",
      label: "Tạm dừng",
      usage: "Tạm dừng phát video bài giảng",
      body: '<rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/>'
    },
    {
      name: "clipboard-list",
      group: "learn",
      label: "Bài tập & Thực hành",
      usage: "Trang bài tập, đề bài thực hành, checklist",
      body: '<rect x="8.5" y="3" width="7" height="3" rx="1"/><path d="M8.5 4.5H6a1.5 1.5 0 0 0-1.5 1.5v13.5A1.5 1.5 0 0 0 6 21h12a1.5 1.5 0 0 0 1.5-1.5V6A1.5 1.5 0 0 0 18 4.5h-2.5"/><line x1="9" y1="11" x2="15.5" y2="11"/><line x1="9" y1="15.5" x2="14" y2="15.5"/>'
    },
    {
      name: "file-check",
      group: "learn",
      label: "Kiểm tra & Quiz",
      usage: "Bài kiểm tra cuối chương & thi tổng kết",
      body: '<path d="M14 3.5H6.5A1.5 1.5 0 0 0 5 5v14a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V8.5L14 3.5z"/><path d="M14 3.5V8.5h5"/><path d="M9 14.5l2 2 4-4"/>'
    },
    {
      name: "bar-chart",
      group: "learn",
      label: "Kết quả học tập",
      usage: "Bảng điểm GPA, biểu đồ tiến độ sinh viên",
      body: '<line x1="4" y1="20" x2="20" y2="20"/><rect x="6" y="12" width="3" height="8" rx="0.8"/><rect x="10.5" y="7" width="3" height="13" rx="0.8"/><rect x="15" y="10" width="3" height="10" rx="0.8"/>'
    },
    {
      name: "clock",
      group: "learn",
      label: "Thời gian",
      usage: "Thời gian đọc bài, đếm ngược bài kiểm tra",
      body: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>'
    },
    {
      name: "award",
      group: "learn",
      label: "Thành tích",
      usage: "Hoàn thành chương, đạt bài thi cuối kỳ",
      body: '<circle cx="12" cy="9" r="5.5"/><path d="M9 13.8L7.5 21l4.5-2.2L16.5 21 15 13.8"/>'
    },

    /* 3. 5 Chương học CSE122 (5) */
    {
      name: "file-text",
      group: "chapters",
      label: "Chương 1 • Tin học văn phòng",
      usage: "Word, Excel, PowerPoint & soạn thảo chuẩn",
      body: '<path d="M14 3.5H6.5A1.5 1.5 0 0 0 5 5v14a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V8.5L14 3.5z"/><path d="M14 3.5V8.5h5"/><line x1="8.5" y1="12.5" x2="15.5" y2="12.5"/><line x1="8.5" y1="16" x2="13.5" y2="16"/>'
    },
    {
      name: "cpu",
      group: "chapters",
      label: "Chương 2 • Hệ điều hành & Máy tính",
      usage: "Kiến trúc Von Neumann, phần cứng, CLI",
      body: '<rect x="6.5" y="6.5" width="11" height="11" rx="2"/><rect x="10" y="10" width="4" height="4" rx="0.6"/><line x1="9.5" y1="3.5" x2="9.5" y2="6.5"/><line x1="14.5" y1="3.5" x2="14.5" y2="6.5"/><line x1="9.5" y1="17.5" x2="9.5" y2="20.5"/><line x1="14.5" y1="17.5" x2="14.5" y2="20.5"/><line x1="3.5" y1="9.5" x2="6.5" y2="9.5"/><line x1="3.5" y1="14.5" x2="6.5" y2="14.5"/><line x1="17.5" y1="9.5" x2="20.5" y2="9.5"/><line x1="17.5" y1="14.5" x2="20.5" y2="14.5"/>'
    },
    {
      name: "globe",
      group: "chapters",
      label: "Chương 3 • Mạng & Internet",
      usage: "TCP/IP, DNS, HTTP/HTTPS, đám mây",
      body: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><line x1="3.5" y1="12" x2="20.5" y2="12"/>'
    },
    {
      name: "shield-check",
      group: "chapters",
      label: "Chương 4 • An toàn & Bảo mật",
      usage: "Tam giác CIA, MFA, mã hóa, VPN, sao lưu",
      body: '<path d="M12 3L4.5 6.2v5.5c0 4.6 3.1 7.9 7.5 9.3 4.4-1.4 7.5-4.7 7.5-9.3V6.2L12 3z"/><path d="M9 12.2l2 2 4.2-4.2"/>'
    },
    {
      name: "git-branch",
      group: "chapters",
      label: "Chương 5 • Tư duy thuật toán",
      usage: "Lưu đồ, rẽ nhánh, vòng lặp, tìm kiếm & sắp xếp",
      body: '<circle cx="7" cy="6" r="2.2"/><circle cx="17" cy="7.5" r="2.2"/><circle cx="7" cy="18" r="2.2"/><line x1="7" y1="8.2" x2="7" y2="15.8"/><path d="M17 9.7v.8a4 4 0 0 1-4 4H7"/>'
    },

    /* 4. Hành trình Biển sâu / DEEP-CS (7) */
    {
      name: "waves",
      group: "ocean",
      label: "Tầng đại dương",
      usage: "Chế độ Biển sâu, phân tầng học tập",
      body: '<path d="M3 8.5c1.5-1.2 3-1.2 4.5 0s3 1.2 4.5 0 3-1.2 4.5 0 3 1.2 4.5 0"/><path d="M3 13c1.5-1.2 3-1.2 4.5 0s3 1.2 4.5 0 3-1.2 4.5 0 3 1.2 4.5 0"/><path d="M3 17.5c1.5-1.2 3-1.2 4.5 0s3 1.2 4.5 0 3-1.2 4.5 0 3 1.2 4.5 0"/>'
    },
    {
      name: "gauge",
      group: "ocean",
      label: "Thang độ sâu",
      usage: "Thước đo độ sâu 0m → 11.000m trên topbar",
      body: '<path d="M4.2 17.5A9 9 0 1 1 19.8 17.5"/><line x1="12" y1="14" x2="16.2" y2="9.8"/><circle cx="12" cy="14" r="1.5"/>'
    },
    {
      name: "radar",
      group: "ocean",
      label: "Sonar miễn trừ",
      usage: "Kiểm tra miễn trừ 3 phút để mở khóa tầng mới",
      body: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><line x1="12" y1="12" x2="18.2" y2="5.8"/><circle cx="12" cy="12" r="1.2"/>'
    },
    {
      name: "compass",
      group: "ocean",
      label: "Lộ trình tùy chỉnh",
      usage: "Trình dựng lộ trình DAG & mục tiêu học",
      body: '<circle cx="12" cy="12" r="9"/><polygon points="15.5,8.5 13.4,13.4 8.5,15.5 10.6,10.6"/>'
    },
    {
      name: "anchor",
      group: "ocean",
      label: "Neo kiến thức",
      usage: "Ghi nhớ cốt lõi & lịch ôn tập giãn cách",
      body: '<circle cx="12" cy="5.5" r="2"/><line x1="12" y1="7.5" x2="12" y2="20.5"/><line x1="8.5" y1="10.5" x2="15.5" y2="10.5"/><path d="M5 13.5a7 7 0 0 0 14 0"/>'
    },
    {
      name: "flame",
      group: "ocean",
      label: "Thử thách cuối tầng",
      usage: "Bài kiểm tra trùm cuối tầng / chuỗi học tập",
      body: '<path d="M12.3 3.2c.6 3-1.8 4.6-1.8 6.8 0 1.2.9 2.2 2.1 2.2 1.4 0 2.3-1.2 2.1-2.8 2.4 1.6 3.8 4 3.8 6.4A6.5 6.5 0 0 1 5.5 16c0-4 2.8-6.4 4.3-8.5.9-1.3 1.8-2.7 2.5-4.3z"/>'
    },
    {
      name: "sparkles",
      group: "ocean",
      label: "Kiểm tra nhanh",
      usage: "Dự đoán nhận thức & hiệu chỉnh hiểu bài",
      body: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/><path d="M18.5 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z"/>'
    },

    /* 5. Giảng viên & Quản trị (8) */
    {
      name: "users",
      group: "manage",
      label: "Lớp học & Sinh viên",
      usage: "Danh sách lớp giảng dạy, nhóm sinh viên",
      body: '<circle cx="9.5" cy="8.5" r="3"/><path d="M3.5 19.5a6 6 0 0 1 12 0"/><circle cx="16.5" cy="9.5" r="2.2"/><path d="M16.5 14.2a4.5 4.5 0 0 1 4 4.8"/>'
    },
    {
      name: "graduation-cap",
      group: "manage",
      label: "Khóa học & Giảng dạy",
      usage: "Quản lý bài giảng, chương trình đào tạo",
      body: '<path d="M2.5 9.5L12 5l9.5 4.5L12 14 2.5 9.5z"/><path d="M6 11.4v4.6c0 1.4 2.7 2.8 6 2.8s6-1.4 6-2.8v-4.6"/><line x1="20.5" y1="10" x2="20.5" y2="15.5"/>'
    },
    {
      name: "check-square",
      group: "manage",
      label: "Chấm điểm",
      usage: "Chấm bài thực hành & rubric đánh giá",
      body: '<rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="M8.5 12.2l2.3 2.3 4.7-4.8"/>'
    },
    {
      name: "send",
      group: "manage",
      label: "Giao bài tập",
      usage: "Phát bài thực hành cho lớp học",
      body: '<path d="M20.5 3.5L10 14"/><path d="M20.5 3.5L14 20.5l-4-6.5-6.5-4L20.5 3.5z"/>'
    },
    {
      name: "database",
      group: "manage",
      label: "Ngân hàng câu hỏi",
      usage: "Quản lý kho câu hỏi trắc nghiệm 5 chương",
      body: '<ellipse cx="12" cy="6" rx="7.5" ry="2.8"/><path d="M4.5 6v6c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6"/><path d="M4.5 12v6c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-6"/>'
    },
    {
      name: "trending-up",
      group: "manage",
      label: "Phân tích học tập",
      usage: "Báo cáo tiến độ lớp & phát hiện sinh viên cần hỗ trợ",
      body: '<path d="M3.5 17l5.5-5.5 3.8 3.8 7.7-8.3"/><path d="M15.5 7h5v5"/>'
    },
    {
      name: "sliders",
      group: "manage",
      label: "Cấu hình chương trình",
      usage: "Thiết lập chuẩn đạt, mở khóa & tham số môn học",
      body: '<line x1="4" y1="7" x2="7.2" y2="7"/><line x1="10.8" y1="7" x2="20" y2="7"/><circle cx="9" cy="7" r="1.8"/><line x1="4" y1="12" x2="13.2" y2="12"/><line x1="16.8" y1="12" x2="20" y2="12"/><circle cx="15" cy="12" r="1.8"/><line x1="4" y1="17" x2="8.7" y2="17"/><line x1="12.3" y1="17" x2="20" y2="17"/><circle cx="10.5" cy="17" r="1.8"/>'
    },
    {
      name: "user-cog",
      group: "manage",
      label: "Quản lý người dùng",
      usage: "Phân quyền SV / GV / Quản trị & khóa tài khoản",
      body: '<circle cx="9.5" cy="8" r="3.2"/><path d="M3.5 19.5a6 6 0 0 1 9.5-4.9"/><circle cx="17.5" cy="16.5" r="2.2"/><line x1="17.5" y1="12.8" x2="17.5" y2="14.3"/><line x1="17.5" y1="18.7" x2="17.5" y2="20.2"/><line x1="13.8" y1="16.5" x2="15.3" y2="16.5"/><line x1="19.7" y1="16.5" x2="21.2" y2="16.5"/><line x1="14.9" y1="13.9" x2="15.9" y2="14.9"/><line x1="19.1" y1="18.1" x2="20.1" y2="19.1"/><line x1="20.1" y1="13.9" x2="19.1" y2="14.9"/><line x1="15.9" y1="18.1" x2="14.9" y2="19.1"/>'
    },

    /* 6. Trạng thái & Phản hồi (6) */
    {
      name: "check-circle",
      group: "status",
      label: "Đã hoàn thành",
      usage: "Dấu tích hoàn thành bên phải mỗi bài học",
      body: '<circle cx="12" cy="12" r="9"/><path d="M8.2 12.2l2.6 2.6 5-5.2"/>'
    },
    {
      name: "circle",
      group: "status",
      label: "Chưa hoàn thành",
      usage: "Trạng thái bài chưa đọc đủ điều kiện",
      body: '<circle cx="12" cy="12" r="9"/>'
    },
    {
      name: "lock",
      group: "status",
      label: "Chưa mở khóa",
      usage: "Chương đang khóa theo điều kiện tiên quyết",
      body: '<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/>'
    },
    {
      name: "unlock",
      group: "status",
      label: "Đã mở khóa",
      usage: "Chương vừa mở khóa hoặc đã miễn trừ",
      body: '<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 6.6-1.6"/>'
    },
    {
      name: "alert-triangle",
      group: "status",
      label: "Cảnh báo",
      usage: "Điểm dễ hiểu nhầm, bài bị trả về, cảnh báo",
      body: '<path d="M10.4 4.4L3.3 17a1.8 1.8 0 0 0 1.6 2.7h14.2a1.8 1.8 0 0 0 1.6-2.7L13.6 4.4a1.8 1.8 0 0 0-3.2 0z"/><line x1="12" y1="9.5" x2="12" y2="13.5"/><line x1="12" y1="16.5" x2="12.01" y2="16.5"/>'
    },
    {
      name: "info",
      group: "status",
      label: "Thông tin",
      usage: "Ghi chú, gợi ý và giải thích chi tiết",
      body: '<circle cx="12" cy="12" r="9"/><line x1="12" y1="11" x2="12" y2="16"/><line x1="12" y1="8" x2="12.01" y2="8"/>'
    },

    /* 7. Thao tác & Tiện ích (8) */
    {
      name: "search",
      group: "utils",
      label: "Tìm kiếm",
      usage: "Ô tìm kiếm bài học, bài tập, câu hỏi",
      body: '<circle cx="10.8" cy="10.8" r="6.8"/><line x1="16" y1="16" x2="20.5" y2="20.5"/>'
    },
    {
      name: "filter",
      group: "utils",
      label: "Bộ lọc",
      usage: "Lọc theo chương, trạng thái, vai trò",
      body: '<path d="M3.5 5h17l-6.5 7.6v5.2l-4 1.7v-6.9L3.5 5z"/>'
    },
    {
      name: "chevron-down",
      group: "utils",
      label: "Mở rộng",
      usage: "Accordion chương học & Điều kiện hoàn thành",
      body: '<path d="M6 9l6 6 6-6"/>'
    },
    {
      name: "upload",
      group: "utils",
      label: "Tải lên / Nộp bài",
      usage: "Khung kéo-thả nộp tệp thực hành",
      body: '<path d="M4 16.5v2A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5v-2"/><path d="M12 4v11.5"/><path d="M7.5 8.5L12 4l4.5 4.5"/>'
    },
    {
      name: "sun",
      group: "utils",
      label: "Giao diện sáng",
      usage: "Biểu tượng chế độ sáng trong trang Cài đặt",
      body: '<circle cx="12" cy="12" r="4"/><line x1="12" y1="3" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="21"/><line x1="3" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21" y2="12"/><line x1="5.6" y1="5.6" x2="7.1" y2="7.1"/><line x1="16.9" y1="16.9" x2="18.4" y2="18.4"/><line x1="18.4" y1="5.6" x2="16.9" y2="7.1"/><line x1="7.1" y1="16.9" x2="5.6" y2="18.4"/>'
    },
    {
      name: "moon",
      group: "utils",
      label: "Giao diện tối",
      usage: "Biểu tượng chế độ tối trong trang Cài đặt",
      body: '<path d="M19.8 14.6A8 8 0 0 1 9.4 4.2a8.5 8.5 0 1 0 10.4 10.4z"/>'
    },
    {
      name: "user-minus",
      group: "utils",
      label: "Gỡ khỏi lớp",
      usage: "Gỡ sinh viên khỏi lớp học phần mà vẫn giữ tài khoản",
      body: '<circle cx="9.5" cy="8" r="3.2"/><path d="M3.5 19.5a6 6 0 0 1 12 0"/><line x1="16" y1="11" x2="21" y2="11"/>'
    },
    {
      name: "trash",
      group: "utils",
      label: "Xóa",
      usage: "Xóa sinh viên, lớp học hoặc bản ghi trong bảng",
      body: '<path d="M4.5 6.5h15"/><path d="M9.5 6.5V4.8A1.3 1.3 0 0 1 10.8 3.5h2.4a1.3 1.3 0 0 1 1.3 1.3v1.7"/><path d="M6.5 6.5l.8 12.2a1.8 1.8 0 0 0 1.8 1.8h5.8a1.8 1.8 0 0 0 1.8-1.8l.8-12.2"/><line x1="10" y1="10.5" x2="10" y2="16.5"/><line x1="14" y1="10.5" x2="14" y2="16.5"/>'
    }
  ];

  var BY_NAME = {};
  CATALOG.forEach(function (item) {
    BY_NAME[item.name] = item;
  });

  function escAttr(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function svg(name, opts) {
    var icon = BY_NAME[name];
    if (!icon) return "";
    var o = opts || {};
    var size = Number(o.size) || 20;
    var sw = o.strokeWidth != null ? Number(o.strokeWidth) : DEFAULT_STROKE;
    var cls = o.className ? (' class="thp-icon ' + escAttr(o.className) + '"') : ' class="thp-icon"';
    var aria = o.label
      ? (' role="img" aria-label="' + escAttr(o.label) + '"')
      : ' aria-hidden="true"';
    return (
      '<svg' + cls + ' viewBox="0 0 24 24" width="' + size + '" height="' + size + '"' +
      ' fill="none" stroke="currentColor" stroke-width="' + sw + '"' +
      ' stroke-linecap="round" stroke-linejoin="round"' + aria + ">" +
      icon.body +
      "</svg>"
    );
  }

  function injectSprite() {
    if (typeof document === "undefined" || !document.body) return;
    if (document.getElementById("thp-icon-sprite")) return;
    var ns = "http://www.w3.org/2000/svg";
    var wrap = document.createElementNS(ns, "svg");
    wrap.setAttribute("id", "thp-icon-sprite");
    wrap.setAttribute("aria-hidden", "true");
    wrap.style.position = "absolute";
    wrap.style.width = "0";
    wrap.style.height = "0";
    wrap.style.overflow = "hidden";
    wrap.innerHTML = CATALOG.map(function (ic) {
      return (
        '<symbol id="icon-' + ic.name + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' +
        DEFAULT_STROKE + '" stroke-linecap="round" stroke-linejoin="round">' +
        ic.body +
        "</symbol>"
      );
    }).join("");
    document.body.insertBefore(wrap, document.body.firstChild);
  }

  function hydrate(root) {
    if (typeof document === "undefined") return;
    var scope = root || document;
    var nodes = scope.querySelectorAll("[data-icon]");
    nodes.forEach(function (el) {
      var name = el.getAttribute("data-icon");
      if (!BY_NAME[name]) return;
      var size = Number(el.getAttribute("data-size")) || 20;
      var swAttr = el.getAttribute("data-stroke");
      var sw = swAttr ? Number(swAttr) : DEFAULT_STROKE;
      var label = el.getAttribute("data-label") || "";
      el.innerHTML = svg(name, { size: size, strokeWidth: sw, label: label });
    });
  }

  var NAV_ICON_MAP = {
    "student-dashboard.html": "home",
    "teacher-dashboard.html": "home",
    "admin-dashboard.html": "home",
    "student-lesson-view.html": "book-open",
    "teacher-lesson-manage.html": "book-open",
    "student-my-assignments.html": "clipboard-list",
    "student-practice-detail.html": "clipboard-list",
    "student-practice-do.html": "clipboard-list",
    "teacher-practice-manage.html": "clipboard-list",
    "student-quiz-list.html": "file-check",
    "student-quiz.html": "file-check",
    "student-quick-review.html": "clock",
    "student-learning-results.html": "bar-chart",
    "teacher-my-classes.html": "users",
    "teacher-grading.html": "check-square",
    "teacher-analysis.html": "trending-up",
    "teacher-assign-practice.html": "send",
    "teacher-assigned-list.html": "send",
    "teacher-question-bank.html": "database",
    "admin-user-management.html": "user-cog",
    "admin-curriculum-config.html": "sliders",
    "admin-communications.html": "bell",
    "admin-system.html": "settings",
    "profile.html": "user",
    "settings.html": "settings",
    "notifications.html": "bell",
    "student-account.html": "help-circle",
    "teacher-account.html": "help-circle",
    "admin-account.html": "help-circle"
  };

  function resolveIconForHref(href) {
    if (!href) return "";
    if (href === "#logout-confirm" || href.indexOf("login.html") !== -1) return "log-out";
    var clean = String(href).split("#")[0].split("?")[0];
    var parts = clean.split("/");
    var file = parts[parts.length - 1];
    return NAV_ICON_MAP[file] || "";
  }

  function applyShellIcons(root) {
    if (typeof document === "undefined") return;
    var scope = root || document;

    /* 1. Sidebar navigation items (.nav-item) */
    scope.querySelectorAll(".sidebar__nav .nav-item").forEach(function (link) {
      var name = resolveIconForHref(link.getAttribute("href"));
      if (!name) return;
      var slot = link.querySelector(".nav-item__dot, .nav-item__icon");
      if (slot) {
        slot.className = "nav-item__icon";
        slot.setAttribute("aria-hidden", "true");
        slot.innerHTML = svg(name, { size: DEFAULT_SIZE, strokeWidth: DEFAULT_STROKE, className: "thp-icon--nav" });
      }
    });

    /* 2. Topbar user chevron (.topbar__chevron) */
    scope.querySelectorAll(".topbar__chevron").forEach(function (el) {
      el.innerHTML = svg("chevron-down", { size: 14, strokeWidth: 1.6, className: "thp-icon--inherit" });
    });

    /* 3. Account dropdown menu items (.account-menu__item) */
    scope.querySelectorAll(".account-menu__item").forEach(function (item) {
      if (item.querySelector(".account-menu__icon")) return;
      var name = resolveIconForHref(item.getAttribute("href"));
      if (!name) return;
      var span = document.createElement("span");
      span.className = "account-menu__icon";
      span.setAttribute("aria-hidden", "true");
      span.innerHTML = svg(name, { size: 18, strokeWidth: DEFAULT_STROKE, className: "thp-icon--menu" });
      item.insertBefore(span, item.firstChild);
    });

    /* 4. Video player play icon (default state) */
    scope.querySelectorAll(".video-player__play").forEach(function (el) {
      if (el.getAttribute("data-thp-icon-ready")) return;
      el.setAttribute("data-thp-icon-ready", "1");
      el.innerHTML = svg("play", { size: 22, strokeWidth: DEFAULT_STROKE, className: "thp-icon--video" });
    });

    /* 6. Settings page visual cues (titles only, never on buttons) */
    scope.querySelectorAll(".setting-row__title").forEach(function (titleEl) {
      if (titleEl.querySelector(".setting-row__icon")) return;
      var txt = (titleEl.textContent || "").trim();
      var iconName = "";
      if (txt === "Chế độ tối") iconName = "moon";
      else if (txt === "Học thông thường") iconName = "book-open";
      else if (txt.indexOf("Biển sâu") !== -1) iconName = "waves";
      if (!iconName) return;
      var sp = document.createElement("span");
      sp.className = "setting-row__icon";
      sp.setAttribute("aria-hidden", "true");
      sp.innerHTML = svg(iconName, { size: 18, strokeWidth: DEFAULT_STROKE });
      titleEl.insertBefore(sp, titleEl.firstChild);
    });

    /* 7. Practice upload dropzone cue (never on buttons) */
    scope.querySelectorAll(".dropzone").forEach(function (dz) {
      if (dz.querySelector(".dropzone__icon")) return;
      var sp = document.createElement("span");
      sp.className = "dropzone__icon";
      sp.setAttribute("aria-hidden", "true");
      sp.innerHTML = svg("upload", { size: 24, strokeWidth: DEFAULT_STROKE });
      dz.insertBefore(sp, dz.firstChild);
    });
  }

  global.THPIcons = {
    DEFAULT_SIZE: DEFAULT_SIZE,
    DEFAULT_STROKE: DEFAULT_STROKE,
    APPROVED_SPEC: APPROVED_SPEC,
    GROUPS: GROUPS,
    CATALOG: CATALOG,
    get: function (name) { return BY_NAME[name] || null; },
    svg: svg,
    injectSprite: injectSprite,
    hydrate: hydrate,
    applyShellIcons: applyShellIcons
  };

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () {
        injectSprite();
        hydrate(document);
        applyShellIcons(document);
      });
    } else {
      injectSprite();
      hydrate(document);
      applyShellIcons(document);
    }
  }
})(window);
