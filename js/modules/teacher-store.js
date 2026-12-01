/* ==========================================================================
   TinHocPortal • Shared Teacher Data Store (LocalStorage Sync across D18–D22)
   ========================================================================== */

const THP_TEACHER_KEYS = {
  practices: "thp_teacher_practices_v1",
  submissions: "thp_teacher_submissions_v1",
  chapters: "thp_chapters_config_v1",
  reminders: "thp_teacher_reminders_v1"
};

const DEFAULT_TEACHER_PRACTICES = [
  {
    id: "TH-W02",
    software: "Word",
    title: "Tạo thư mời hàng loạt trong Word",
    chapterId: 1,
    chapterLabel: "Chương 1 • Tin văn phòng & Ứng dụng phổ thông",
    className: "CSE122.01",
    status: "open",
    completionPct: 72,
    description: "Sử dụng Mail Merge để tạo thư mời cá nhân hóa từ danh sách sinh viên Excel, kiểm tra trước bằng Preview Results rồi xuất thư.",
    steps: [
      { action: "open_menu", text: "Mở Mailings và chọn Start Mail Merge." },
      { action: "select_option", text: "Chọn Letters, sau đó mở Select Recipients." },
      { action: "open_file", text: "Kết nối danh sách sinh viên từ tệp Excel." },
      { action: "insert_field", text: "Chèn Merge Field cho Họ tên và Lớp." },
      { action: "finish_merge", text: "Xem Preview Results rồi chọn Finish & Merge." }
    ]
  },
  {
    id: "TH-E03",
    software: "Excel",
    title: "Tạo biểu đồ doanh số",
    chapterId: 1,
    chapterLabel: "Chương 1 • Tin văn phòng & Ứng dụng phổ thông",
    className: "CSE122.01",
    status: "open",
    completionPct: 45,
    description: "Tổng hợp doanh số theo quý bằng hàm SUM/AVERAGE và trực quan hóa bằng biểu đồ cột (Column Chart) có tiêu đề và nhãn số liệu.",
    steps: [
      { action: "enter_formula", text: "Tính tổng từng quý bằng hàm =SUM(B2:E2)." },
      { action: "select_range", text: "Bôi đen vùng bảng gồm cả tiêu đề cột." },
      { action: "insert_chart", text: "Mở Insert → Charts và chọn Clustered Column." },
      { action: "edit_title", text: "Đặt Chart Title là 'Doanh số các quý 2026'." },
      { action: "toggle_option", text: "Bật Data Labels để hiển thị số liệu trên đầu cột." }
    ]
  },
  {
    id: "TH-P01",
    software: "PowerPoint",
    title: "Thiết kế slide giới thiệu nhóm",
    chapterId: 1,
    chapterLabel: "Chương 1 • Tin văn phòng & Ứng dụng phổ thông",
    className: "CSE122.01",
    status: "open",
    completionPct: 28,
    description: "Áp dụng quy tắc 6x6 và Slide Master để xây dựng bộ 5 slide giới thiệu nhóm học phần CSE122 chuyên nghiệp.",
    steps: [
      { action: "open_menu", text: "Mở View → Slide Master để thống nhất font và logo." },
      { action: "insert_slide", text: "Tạo 5 slide bố cục rõ ràng bằng Ctrl + M." },
      { action: "apply_style", text: "Áp dụng quy tắc 6x6, tránh đoạn văn quá dài." },
      { action: "add_transition", text: "Gắn hiệu ứng chuyển trang Fade ở tab Transitions." },
      { action: "preview", text: "Nhấn F5 kiểm tra trình chiếu toàn màn hình." }
    ]
  },
  {
    id: "TH-W01",
    software: "Word",
    title: "Định dạng đơn xin việc",
    chapterId: 1,
    chapterLabel: "Chương 1 • Tin văn phòng & Ứng dụng phổ thông",
    className: "CSE122.01",
    status: "archived",
    completionPct: 94,
    description: "Định dạng trang A4 chuẩn lề 3–2–2–2 cm, font Times New Roman 13pt, giãn dòng 1.5 và căn đều hai bên.",
    steps: [
      { action: "page_setup", text: "Thiết lập khổ giấy A4 và lề Trái 3cm, Phải/Trên/Dưới 2cm." },
      { action: "apply_style", text: "Chọn font Times New Roman cỡ 13pt, giãn dòng 1.5." },
      { action: "shortcut", text: "Nhấn Ctrl + J căn đều hai bên toàn bộ nội dung." }
    ]
  },
  {
    id: "TH-W03",
    software: "Word",
    title: "Tạo mục lục tự động bằng Styles",
    chapterId: 1,
    chapterLabel: "Chương 1 • Tin văn phòng & Ứng dụng phổ thông",
    className: "CSE122.01",
    status: "open",
    completionPct: 81,
    description: "Gắn Heading 1, Heading 2 cho đề mục báo cáo và chèn Table of Contents tự động cập nhật số trang.",
    steps: [
      { action: "apply_style", text: "Gắn Heading 1 cho tên chương và Heading 2 cho mục nhỏ." },
      { action: "shortcut", text: "Nhấn Ctrl + Enter tạo trang trắng riêng cho Mục lục." },
      { action: "open_menu", text: "Mở References → Table of Contents → Automatic Table 1." }
    ]
  },
  {
    id: "TH-E01",
    software: "Excel",
    title: "Thống kê điểm sinh viên với SUM, AVERAGE, MAX, MIN",
    chapterId: 1,
    chapterLabel: "Chương 1 • Tin văn phòng & Ứng dụng phổ thông",
    className: "CSE122.01",
    status: "open",
    completionPct: 68,
    description: "Sử dụng địa chỉ tuyệt đối ($A$1) và 5 hàm thống kê cơ bản tính điểm trung bình và tổng kết lớp.",
    steps: [
      { action: "enter_formula", text: "Nhập =AVERAGE(C2:E2) tính điểm trung bình từng sinh viên." },
      { action: "shortcut", text: "Nhấn F4 cố định ô hệ số điểm $G$1 khi sao chép công thức." },
      { action: "enter_formula", text: "Dùng MAX và MIN tìm điểm cao nhất và thấp nhất lớp." }
    ]
  },
  {
    id: "TH-E02",
    software: "Excel",
    title: "Xếp loại học lực bằng hàm IF & VLOOKUP",
    chapterId: 1,
    chapterLabel: "Chương 1 • Tin văn phòng & Ứng dụng phổ thông",
    className: "CSE122.02",
    status: "open",
    completionPct: 54,
    description: "Kết hợp hàm điều kiện IF và hàm tra cứu VLOOKUP với bảng phụ cố định để tự động điền xếp loại và học bổng.",
    steps: [
      { action: "enter_formula", text: 'Viết hàm =IF(F2>=4,"Đạt","Học lại") tại cột Kết quả.' },
      { action: "enter_formula", text: "Viết =VLOOKUP(A2,$I$2:$J$6,2,0) để tra tên lớp." },
      { action: "shortcut", text: "Bật bộ lọc Ctrl + Shift + L lọc riêng sinh viên đạt Giỏi." }
    ]
  },
  {
    id: "TH-P02",
    software: "PowerPoint",
    title: "Tạo hiệu ứng Animation & Chuyển cảnh bài báo cáo",
    chapterId: 1,
    chapterLabel: "Chương 1 • Tin văn phòng & Ứng dụng phổ thông",
    className: "CSE122.02",
    status: "open",
    completionPct: 61,
    description: "Phân biệt Transitions và Animations, thiết lập thứ tự xuất hiện đối tượng hợp lý trên Animation Pane.",
    steps: [
      { action: "add_transition", text: "Chọn hiệu ứng Push tinh tế cho toàn bộ slide." },
      { action: "apply_style", text: "Mở Animation Pane sắp xếp thứ tự xuất hiện của biểu đồ." },
      { action: "preview", text: "Nhấn Shift + F5 kiểm tra từ slide hiện tại." }
    ]
  }
];

const DEFAULT_TEACHER_SUBMISSIONS = [
  {
    id: "SUB-023",
    studentName: "Nguyễn Minh An",
    studentCode: "2551060123",
    className: "CSE122.01",
    practiceId: "TH-W02",
    software: "Word",
    submittedDate: "23/11/2026",
    submittedTime: "09:42",
    stepsDone: 5,
    stepsTotal: 5,
    status: "in_review",
    score: 9,
    feedback: "Thao tác đúng quy trình, thư mời hiển thị chính xác các trường Họ tên và Lớp.",
    stepLog: [
      { ok: true, text: "1. Mở Mailings và chọn Start Mail Merge" },
      { ok: true, text: "2. Chọn Letters, sau đó mở Select Recipients" },
      { ok: true, text: "3. Kết nối danh sách sinh viên từ tệp Excel" },
      { ok: true, text: "4. Chèn Merge Field cho Họ tên và Lớp" },
      { ok: true, text: "5. Xem Preview Results rồi chọn Finish & Merge" }
    ]
  },
  {
    id: "SUB-024",
    studentName: "Lê Gia Bảo",
    studentCode: "2551060145",
    className: "CSE122.01",
    practiceId: "TH-E03",
    software: "Excel",
    submittedDate: "23/11/2026",
    submittedTime: "09:18",
    stepsDone: 5,
    stepsTotal: 5,
    status: "pending",
    score: "",
    feedback: "",
    stepLog: [
      { ok: true, text: "1. Tính tổng từng quý bằng hàm =SUM(B2:E2)" },
      { ok: true, text: "2. Bôi đen vùng bảng gồm cả tiêu đề cột" },
      { ok: true, text: "3. Mở Insert → Charts và chọn Clustered Column" },
      { ok: true, text: "4. Đặt Chart Title là 'Doanh số các quý 2026'" },
      { ok: true, text: "5. Bật Data Labels hiển thị số liệu trên cột" }
    ]
  },
  {
    id: "SUB-025",
    studentName: "Phạm Khánh Linh",
    studentCode: "2551060188",
    className: "CSE122.01",
    practiceId: "TH-W02",
    software: "Word",
    submittedDate: "23/11/2026",
    submittedTime: "08:51",
    stepsDone: 5,
    stepsTotal: 5,
    status: "pending",
    score: "",
    feedback: "",
    stepLog: [
      { ok: true, text: "1. Mở Mailings và chọn Start Mail Merge" },
      { ok: true, text: "2. Chọn Letters, sau đó mở Select Recipients" },
      { ok: true, text: "3. Kết nối danh sách sinh viên từ tệp Excel" },
      { ok: true, text: "4. Chèn Merge Field cho Họ tên và Lớp" },
      { ok: true, text: "5. Xem Preview Results rồi chọn Finish & Merge" }
    ]
  },
  {
    id: "SUB-026",
    studentName: "Trần Đức Nam",
    studentCode: "2551060204",
    className: "CSE122.01",
    practiceId: "TH-P01",
    software: "PowerPoint",
    submittedDate: "22/11/2026",
    submittedTime: "Hôm qua",
    stepsDone: 3,
    stepsTotal: 5,
    status: "resubmitted",
    score: "",
    feedback: "",
    stepLog: [
      { ok: true, text: "1. Mở View → Slide Master thống nhất font" },
      { ok: true, text: "2. Tạo 5 slide bố cục bằng Ctrl + M" },
      { ok: false, text: "3. Chưa áp dụng quy tắc 6x6 (slide 3 còn nhiều chữ)" },
      { ok: true, text: "4. Gắn hiệu ứng chuyển trang Fade" },
      { ok: false, text: "5. Chưa kiểm tra trình chiếu F5 toàn màn hình" }
    ]
  },
  {
    id: "SUB-027",
    studentName: "Vũ Ngọc Mai",
    studentCode: "2551060219",
    className: "CSE122.01",
    practiceId: "TH-E02",
    software: "Excel",
    submittedDate: "22/11/2026",
    submittedTime: "17:20",
    stepsDone: 2,
    stepsTotal: 3,
    status: "pending",
    score: "",
    feedback: "",
    stepLog: [
      { ok: true, text: '1. Viết hàm =IF(F2>=4,"Đạt","Học lại") đúng cú pháp' },
      { ok: false, text: "2. Quên nhấn F4 cố định vùng bảng tra cứu VLOOKUP" },
      { ok: true, text: "3. Bật bộ lọc Ctrl + Shift + L" }
    ]
  },
  {
    id: "SUB-028",
    studentName: "Đỗ Minh Quân",
    studentCode: "2551060231",
    className: "CSE122.02",
    practiceId: "TH-W03",
    software: "Word",
    submittedDate: "22/11/2026",
    submittedTime: "15:10",
    stepsDone: 3,
    stepsTotal: 3,
    status: "completed",
    score: 8.5,
    feedback: "Mục lục tự động chuẩn, cập nhật số trang chính xác. Lưu ý căn lại khoảng cách đầu mục.",
    stepLog: [
      { ok: true, text: "1. Gắn Heading 1 và Heading 2 đầy đủ" },
      { ok: true, text: "2. Ngắt trang bằng Ctrl + Enter" },
      { ok: true, text: "3. Chèn Automatic Table 1 từ References" }
    ]
  },
  {
    id: "SUB-029",
    studentName: "Lê Thu Trang",
    studentCode: "2551060242",
    className: "CSE122.02",
    practiceId: "TH-P02",
    software: "PowerPoint",
    submittedDate: "21/11/2026",
    submittedTime: "11:05",
    stepsDone: 3,
    stepsTotal: 3,
    status: "pending",
    score: "",
    feedback: "",
    stepLog: [
      { ok: true, text: "1. Chọn hiệu ứng Push cho toàn bộ slide" },
      { ok: true, text: "2. Sắp xếp Animation Pane hợp lý" },
      { ok: true, text: "3. Kiểm tra bằng Shift + F5" }
    ]
  }
];

function getTeacherPractices() {
  try {
    const raw = JSON.parse(localStorage.getItem(THP_TEACHER_KEYS.practices) || "null");
    if (Array.isArray(raw) && raw.length) return raw;
  } catch (e) {}
  return DEFAULT_TEACHER_PRACTICES.map(p => ({ ...p, steps: p.steps.map(s => ({ ...s })) }));
}

function saveTeacherPractices(list) {
  localStorage.setItem(THP_TEACHER_KEYS.practices, JSON.stringify(list));
}

function getTeacherSubmissions() {
  try {
    const raw = JSON.parse(localStorage.getItem(THP_TEACHER_KEYS.submissions) || "null");
    if (Array.isArray(raw) && raw.length) return raw;
  } catch (e) {}
  return DEFAULT_TEACHER_SUBMISSIONS.map(s => ({ ...s, stepLog: s.stepLog.map(l => ({ ...l })) }));
}

function saveTeacherSubmissions(list) {
  localStorage.setItem(THP_TEACHER_KEYS.submissions, JSON.stringify(list));
}

function getTeacherChapters() {
  try {
    const raw = JSON.parse(localStorage.getItem(THP_TEACHER_KEYS.chapters) || "null");
    if (Array.isArray(raw) && raw.length) return raw;
  } catch (e) {}
  return [
    { id: 1, title: "Chương 1 • Tin văn phòng & Ứng dụng phổ thông" },
    { id: 2, title: "Chương 2 • Hệ điều hành & Máy tính cơ bản" },
    { id: 3, title: "Chương 3 • Mạng máy tính & Internet" },
    { id: 4, title: "Chương 4 • An toàn & Bảo mật thông tin" },
    { id: 5, title: "Chương 5 • Tư duy thuật toán" }
  ];
}

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function initTeacherShell() {
  const menuBtn = document.getElementById("menuToggle");
  const sidebar = document.getElementById("sidebar");
  if (menuBtn && sidebar) {
    menuBtn.addEventListener("click", () => sidebar.classList.toggle("open"));
  }

  const notifModal = document.getElementById("notifModal");
  const openNotifBtns = document.querySelectorAll("[data-open-notif]");
  const closeNotifBtn = document.getElementById("closeNotifModal");
  if (notifModal) {
    openNotifBtns.forEach(btn => btn.addEventListener("click", () => notifModal.classList.add("open")));
    if (closeNotifBtn) closeNotifBtn.addEventListener("click", () => notifModal.classList.remove("open"));
    notifModal.addEventListener("click", e => {
      if (e.target === notifModal) notifModal.classList.remove("open");
    });
  }

  // Update pending grading pill in sidebar if present
  const subs = getTeacherSubmissions();
  const pendingCount = subs.filter(s => s.status === "pending" || s.status === "in_review" || s.status === "resubmitted").length;
  const pill = document.getElementById("navGradingCount");
  if (pill) pill.textContent = String(pendingCount);
}
