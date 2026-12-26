/* ============================================================
   TinHocPortal — store.js
   Kho dữ liệu dùng chung (localStorage) đồng bộ toàn bộ 4 vai trò:
   Khách • Sinh viên • Giảng viên • Quản trị viên
   ============================================================ */
(function () {
  "use strict";

  var KEYS = {
    settings: "thp_settings_v2",
    notifications: "thp_notifications_v2",
    feedbacks: "thp_feedbacks_v2",
    chapters: "thp_chapters_v2",
    software: "thp_software_v2",
    assignments: "thp_class_assignments_v2",
    lessons: "thp_lessons_v2",
    completedLessons: "thp_completed_lessons_v2",
    practices: "thp_practices_v2",
    practiceSteps: "thp_practice_steps_v2",
    submissions: "thp_submissions_v2",
    questions: "thp_question_bank_v3",
    quizAttempts: "thp_quiz_attempts_v2",
    activities: "thp_admin_activities_v2",
    classTeacherMap: "thp_class_teacher_v2",
    classes: "thp_classes_v1",
    classJoinRequests: "thp_class_join_requests_v1"
  };

  var DEFAULTS = {
    settings: {
      darkMode: true,
      notifyGrades: true,
      notifyLessons: true,
      notifyDeadlines: false
    },

    notifications: [
      {
        id: "n-1",
        title: "Điểm bài thực hành đã được cập nhật",
        meta: "TH-W02 • 9.0/10 • 18 phút trước",
        href: "student-submission-result.html",
        read: false
      },
      {
        id: "n-2",
        title: "Giảng viên đã nhận xét bài làm",
        meta: "“Kiểm tra lại định dạng tên người nhận trước khi hoàn tất Mail Merge.” • 18 phút trước",
        href: "student-submission-result.html",
        read: false
      },
      {
        id: "n-3",
        title: "Bài học mới trong chương Tin học văn phòng",
        meta: "Hàm IF và xử lý điều kiện trong Excel • Hôm qua",
        href: "student-lesson-view.html",
        read: true
      },
      {
        id: "n-4",
        title: "Nhắc lịch nộp bài thực hành",
        meta: "TH-E03 • Tạo biểu đồ doanh số • Hạn 28/11/2026",
        href: "student-my-assignments.html",
        read: true
      }
    ],

    feedbacks: [
      { id: "fb-1", name: "Nguyễn Minh An", email: "minhan@example.com", topic: "Biểu mẫu nhập liệu", reason: "Thực hành tạo form thu thập khảo sát nhanh trong Word/Excel.", status: "reviewing", statusLabel: "Đang xem xét" },
      { id: "fb-2", name: "Lê Gia Bảo", email: "bao.le@example.com", topic: "Căn chỉnh slide chuyên nghiệp", reason: "Hướng dẫn Gridlines, Guides và Slide Master.", status: "noted", statusLabel: "Đã ghi nhận" },
      { id: "fb-3", name: "Phạm Khánh Linh", email: "linh.pham@example.com", topic: "Tìm kiếm nâng cao trong Word", reason: "Tìm và thay thế định dạng bằng Ctrl+H.", status: "sent", statusLabel: "Đã gửi" }
    ],

    chapters: [
      { id: "ch1", num: "01", title: "Chương 1 • Tin học văn phòng", shortTitle: "Tin học văn phòng", eyebrow: "CHƯƠNG 01 • NỀN TẢNG ỨNG DỤNG", meta: "8 bài học • 7 bài thực hành • Word, Excel, PowerPoint", status: "active", lessonCount: 8, practiceCount: 7, accent: "sky" },
      { id: "ch2", num: "02", title: "Chương 2 • Hệ điều hành & Máy tính", shortTitle: "Hệ điều hành & Máy tính", eyebrow: "CHƯƠNG 02 • HỆ THỐNG & PHẦN CỨNG", meta: "6 bài học • 3 bài thực hành • CPU, RAM, Hệ thống tệp", status: "active", lessonCount: 6, practiceCount: 3, accent: "blue" },
      { id: "ch3", num: "03", title: "Chương 3 • Mạng máy tính & Internet", shortTitle: "Mạng máy tính & Internet", eyebrow: "CHƯƠNG 03 • MẠNG & INTERNET", meta: "6 bài học • 3 bài thực hành • TCP/IP, DNS, Cloud", status: "active", lessonCount: 6, practiceCount: 3, accent: "cyan" },
      { id: "ch4", num: "04", title: "Chương 4 • An toàn & Bảo mật", shortTitle: "An toàn & Bảo mật", eyebrow: "CHƯƠNG 04 • AN TOÀN THÔNG TIN", meta: "5 bài học • 2 bài thực hành • Xác thực, Mã hóa, Phòng chống mã độc", status: "draft", lessonCount: 5, practiceCount: 2, accent: "teal" },
      { id: "ch5", num: "05", title: "Chương 5 • Tư duy thuật toán", shortTitle: "Tư duy thuật toán", eyebrow: "CHƯƠNG 05 • TƯ DUY THUẬT TOÁN", meta: "6 bài học • 3 bài thực hành • Lưu đồ, Rẽ nhánh, Vòng lặp", status: "active", lessonCount: 6, practiceCount: 3, accent: "purple" }
    ],

    software: [
      { id: "sw-1", name: "Word", slug: "soan-thao", status: "active" },
      { id: "sw-2", name: "Excel", slug: "bang-tinh", status: "active" },
      { id: "sw-3", name: "PowerPoint", slug: "thuyet-trinh", status: "active" },
      { id: "sw-4", name: "Google Workspace", slug: "google-workspace", status: "archived" }
    ],

    lessons: [
      {
        id: "ch1-01", num: "01", chapterId: "ch1", title: "Giới thiệu bộ Office",
        shortDesc: "Làm quen giao diện Ribbon, thanh công cụ nhanh và quy tắc lưu tệp chuẩn.",
        duration: "08:40", status: "published", badge: "Cơ bản",
        heading: "Tổng quan bộ công cụ Microsoft Office",
        intro: "Bộ công cụ văn phòng gồm ba phần mềm cốt lõi phục vụ học tập và báo cáo của sinh viên đại học:",
        bullets: [
          "<b>Microsoft Word:</b> Soạn thảo báo cáo, tiểu luận, định dạng Styles và trộn thư Mail Merge.",
          "<b>Microsoft Excel:</b> Tính toán bảng số liệu, hàm điều kiện, lọc dữ liệu và vẽ biểu đồ.",
          "<b>Microsoft PowerPoint:</b> Thiết kế bài thuyết trình trực quan, nhất quán bố cục và màu sắc."
        ],
        note: "Sử dụng phím tắt Ctrl + S thường xuyên để tránh mất dữ liệu khi đang soạn thảo."
      },
      {
        id: "ch1-02", num: "02", chapterId: "ch1", title: "Word: Styles và định dạng",
        shortDesc: "Thiết lập Heading 1, Heading 2, giãn dòng và định dạng đoạn văn nhất quán.",
        duration: "10:15", status: "published", badge: "Word",
        heading: "Chuẩn hóa văn bản bằng Styles",
        intro: "Thay vì bôi đen chỉnh từng tiêu đề thủ công, Styles giúp đồng bộ toàn bộ tài liệu chỉ trong một thao tác:",
        bullets: [
          "<b>Heading 1 / Heading 2:</b> Phân cấp chương và mục để Word nhận diện cấu trúc tài liệu.",
          "<b>Normal Style:</b> Thiết lập font chữ chuẩn (Times New Roman / Be Vietnam Pro), cỡ chữ 13pt, giãn dòng 1.3.",
          "<b>Modify Style:</b> Sửa một lần, toàn bộ văn bản áp dụng Style đó tự động cập nhật."
        ],
        note: "Áp dụng đúng Heading Styles là điều kiện bắt buộc để tạo mục lục tự động ở Bài 3."
      },
      {
        id: "ch1-03", num: "03", chapterId: "ch1", title: "Word: Bảng biểu và mục lục",
        shortDesc: "Chèn bảng dữ liệu, lặp lại dòng tiêu đề bảng và tạo Table of Contents tự động.",
        duration: "11:20", status: "published", badge: "Word",
        heading: "Tổ chức tài liệu dài với Bảng & Mục lục tự động",
        intro: "Báo cáo học thuật cần bảng biểu gọn gàng và mục lục cập nhật số trang chính xác:",
        bullets: [
          "<b>Insert → Table:</b> Tạo bảng, căn chỉnh độ rộng cột bằng AutoFit và bật Repeat Header Rows.",
          "<b>References → Table of Contents:</b> Chèn mục lục tự động dựa trên các cấp Heading.",
          "<b>Update Table:</b> Nhấn Update Entire Table mỗi khi thêm mục mới hoặc thay đổi số trang."
        ],
        note: "Không gõ dấu chấm thủ công cho mục lục vì rất dễ lệch dòng khi in hoặc xuất PDF."
      },
      {
        id: "ch1-04", num: "04", chapterId: "ch1", title: "Word: Mail Merge thư mời",
        shortDesc: "Tạo hàng loạt thư mời hoặc giấy chứng nhận cá nhân hóa từ tệp Excel.",
        duration: "12:30", status: "published", badge: "Word",
        heading: "Quy trình trộn thư Mail Merge",
        intro: "Mail Merge kết hợp 1 tệp mẫu trong Word với 1 danh sách dữ liệu trong Excel để sinh ra hàng chục văn bản riêng biệt:",
        bullets: [
          "<b>Start Mail Merge → Letters:</b> Khởi tạo chế độ trộn thư.",
          "<b>Select Recipients:</b> Chọn tệp Excel chứa cột Họ tên, Lớp, Mã SV.",
          "<b>Insert Merge Field:</b> Đặt các trường dữ liệu động vào đúng vị trí trên thư mẫu.",
          "<b>Preview Results → Finish &amp; Merge:</b> Kiểm tra từng bản ghi trước khi xuất."
        ],
        note: "Đảm bảo dòng đầu tiên trong tệp Excel là tiêu đề cột (không có dòng trống phía trên)."
      },
      {
        id: "ch1-05", num: "05", chapterId: "ch1", title: "Excel: Hàm và biểu đồ",
        shortDesc: "Sử dụng hàm SUM, AVERAGE, IF, SUMIF và biểu đồ cột/đường trực quan.",
        duration: "14:10", status: "published", badge: "Excel",
        heading: "Xử lý số liệu và trực quan hóa bằng biểu đồ",
        intro: "Excel giúp tự động hóa tính toán và biến bảng số khô khan thành biểu đồ dễ hiểu:",
        bullets: [
          "<b>Địa chỉ tuyệt đối ($A$1):</b> Cố định ô tham chiếu khi sao chép công thức xuống nhiều dòng.",
          "<b>Hàm IF / COUNTIF / SUMIF:</b> Phân loại đạt/chưa đạt và tổng hợp có điều kiện.",
          "<b>Insert → Charts:</b> Chọn biểu đồ cột cho so sánh nhóm và biểu đồ đường cho xu hướng theo thời gian."
        ],
        note: "Luôn thêm tiêu đề biểu đồ (Chart Title) và nhãn dữ liệu rõ ràng trước khi nộp bài."
      },
      {
        id: "ch1-06", num: "06", chapterId: "ch1", title: "PowerPoint: Thuyết trình hiệu quả",
        shortDesc: "Thiết kế Slide Master, bố cục thị giác 6x6 và hiệu ứng chuyển cảnh tinh gọn.",
        duration: "09:50", status: "published", badge: "PowerPoint",
        heading: "Nguyên tắc trình bày Slide chuyên nghiệp",
        intro: "Slide tốt đóng vai trò hỗ trợ người nói chứ không phải văn bản để đọc chép:",
        bullets: [
          "<b>Slide Master:</b> Thiết lập logo, font chữ và bảng màu đồng nhất cho mọi trang chiếu.",
          "<b>Quy tắc tối giản:</b> Mỗi slide tập trung 1 ý chính, tối đa 5–6 gạch đầu dòng ngắn.",
          "<b>Tương phản màu sắc:</b> Chữ rõ nét trên nền, hạn chế hiệu ứng bay nhảy gây rối mắt."
        ],
        note: "Kiểm tra chế độ Presenter View trước khi thuyết trình trước lớp."
      },
      {
        id: "ch1-07", num: "07", chapterId: "ch1", title: "Email, Cloud và trình duyệt",
        shortDesc: "Viết email học thuật chuẩn mực, chia sẻ tệp Google Drive/OneDrive đúng quyền.",
        duration: "08:25", status: "published", badge: "Kỹ năng số",
        heading: "Làm việc nhóm hiệu quả trên môi trường số",
        intro: "Kỹ năng giao tiếp qua Email và lưu trữ đám mây giúp làm việc nhóm mượt mà:",
        bullets: [
          "<b>Cấu trúc Email chuẩn:</b> Tiêu đề rõ ràng ([CSE122.01] Nộp bài...), lời chào, nội dung ngắn gọn và chữ ký.",
          "<b>Chia sẻ Cloud an toàn:</b> Phân biệt quyền Viewer (chỉ xem), Commenter (nhận xét) và Editor (chỉnh sửa).",
          "<b>Đặt tên tệp khoa học:</b> Dung_MaSV_TenBai.docx để giảng viên dễ tra cứu."
        ],
        note: "Kiểm tra lại tệp đính kèm và quyền truy cập liên kết trước khi nhấn Gửi."
      },
      {
        id: "ch1-08", num: "08", chapterId: "ch1", title: "Ôn tập: Mail Merge trước kiểm tra",
        shortDesc: "Tổng hợp 5 bước Mail Merge chuẩn và các lỗi thường gặp trong bài kiểm tra cuối chương 1.",
        duration: "12:04", status: "published", badge: "Ôn tập",
        heading: "Mail Merge — tóm tắt 5 bước",
        intro: "Mail Merge tạo nhiều thư mời từ một mẫu văn bản và một danh sách dữ liệu trong Excel. Quy trình chuẩn gồm:",
        bullets: [
          "<b>Mailings → Start Mail Merge → Letters.</b> Chọn kiểu tài liệu cần trộn.",
          "<b>Select Recipients → Use an Existing List…</b> Kết nối tệp Excel chứa danh sách sinh viên.",
          "<b>Insert Merge Field.</b> Chèn trường Họ tên và Lớp vào mẫu thư.",
          "<b>Preview Results.</b> Xem trước dữ liệu trên từng thư để phát hiện lỗi định dạng.",
          "<b>Finish &amp; Merge.</b> Hoàn tất trộn và in hoặc lưu tệp mới."
        ],
        note: "Luôn chạy Preview Results trước khi Finish & Merge — đây là thao tác thường ra trong kiểm tra cuối chương."
      }
    ],

    completedLessons: ["ch1-01", "ch1-02", "ch1-03", "ch1-04", "ch1-05", "ch1-06", "ch1-07", "ch1-08"],

    practices: [
      {
        id: "TH-W02",
        software: "Word",
        chapter: "Chương 1 • Tin học văn phòng",
        title: "Tạo thư mời hàng loạt trong Word",
        desc: "Sử dụng Mail Merge để tạo thư mời cá nhân hóa từ danh sách lớp.",
        classCode: "CSE122.01",
        due: "25/11/2026 • 23:59 (GMT+7)",
        status: "open",
        steps: [
          { type: "Mở menu", text: "Mở Mailings và chọn Start Mail Merge." },
          { type: "Chọn mục", text: "Chọn Letters, sau đó mở Select Recipients." },
          { type: "Mở tệp", text: "Kết nối danh sách sinh viên từ tệp Excel." },
          { type: "Chèn trường", text: "Chèn Merge Field cho Họ tên và Lớp." },
          { type: "Hoàn tất trộn thư", text: "Xem Preview Results rồi chọn Finish & Merge." }
        ]
      },
      {
        id: "TH-E03",
        software: "Excel",
        chapter: "Chương 1 • Tin học văn phòng",
        title: "Tạo biểu đồ doanh số theo quý",
        desc: "Sử dụng hàm SUM, AVERAGE và biểu đồ cột để so sánh doanh số theo quý.",
        classCode: "CSE122.01",
        due: "28/11/2026 • 23:59 (GMT+7)",
        status: "open",
        steps: [
          { type: "Nhập dữ liệu", text: "Kiểm tra bảng doanh số 4 quý và định dạng tiền tệ." },
          { type: "Công thức", text: "Dùng hàm SUM và AVERAGE tính tổng & trung bình." },
          { type: "Chọn vùng", text: "Chọn vùng bảng dữ liệu gồm cả nhãn tiêu đề." },
          { type: "Chèn biểu đồ", text: "Mở Insert → Clustered Column Chart." },
          { type: "Hoàn thiện", text: "Thêm tiêu đề biểu đồ, nhãn số liệu và kiểm tra lại." }
        ]
      },
      {
        id: "TH-P01",
        software: "PowerPoint",
        chapter: "Chương 1 • Tin học văn phòng",
        title: "Thiết kế slide giới thiệu nhóm",
        desc: "Thiết lập Slide Master, bố cục 5 trang chiếu và hiệu ứng chuyển trang tinh gọn.",
        classCode: "CSE122.01",
        due: "30/11/2026 • 23:59 (GMT+7)",
        status: "open",
        steps: [
          { type: "Slide Master", text: "Mở View → Slide Master để thiết lập font và màu chủ đạo." },
          { type: "Trang bìa", text: "Tạo tiêu đề đề tài và danh sách thành viên nhóm." },
          { type: "Nội dung", text: "Trình bày 3 slide nội dung theo bố cục cân đối." },
          { type: "Hình ảnh", text: "Chèn minh họa rõ nét, căn đều bằng Align." },
          { type: "Chuyển cảnh", text: "Áp dụng hiệu ứng Fade/Morph đồng nhất và chạy thử." }
        ]
      },
      {
        id: "TH-W01",
        software: "Word",
        chapter: "Chương 1 • Tin học văn phòng",
        title: "Định dạng văn bản, Styles và mục lục tự động",
        desc: "Áp dụng Heading 1–2, căn lề chuẩn và tạo Table of Contents tự động.",
        classCode: "CSE122.01",
        due: "18/11/2026 • 23:59 (GMT+7)",
        status: "archived",
        steps: [
          { type: "Định dạng trang", text: "Thiết lập khổ giấy A4 và lề chuẩn báo cáo." },
          { type: "Áp dụng Styles", text: "Gán Heading 1 cho tên chương và Heading 2 cho đề mục." },
          { type: "Chèn mục lục", text: "Tạo mục lục tự động bằng References → Table of Contents." }
        ]
      }
    ],

    practiceSteps: {},

    submissions: [
      {
        id: "SUB-023",
        studentId: "sv-01",
        studentName: "Nguyễn Minh An",
        classCode: "CSE122.01",
        practiceId: "TH-W02",
        practiceTitle: "Tạo thư mời hàng loạt trong Word",
        software: "Word",
        submittedAt: "23/11/2026 • 09:42",
        gradedAt: "23/11/2026 • 14:18",
        grader: "Trần Thu Hà",
        stepsDone: 5,
        stepsTotal: 5,
        status: "graded",
        score: 9.0,
        feedback: "Thao tác đúng quy trình, thư mời hiển thị đủ dữ liệu. Cần kiểm tra định dạng tên người nhận trước khi hoàn tất Mail Merge."
      },
      {
        id: "SUB-024",
        studentId: "sv-02",
        studentName: "Lê Gia Bảo",
        classCode: "CSE122.01",
        practiceId: "TH-E03",
        practiceTitle: "Tạo biểu đồ doanh số theo quý",
        software: "Excel",
        submittedAt: "23/11/2026 • 09:18",
        gradedAt: "",
        grader: "",
        stepsDone: 5,
        stepsTotal: 5,
        status: "waiting",
        score: null,
        feedback: ""
      },
      {
        id: "SUB-025",
        studentId: "sv-03",
        studentName: "Phạm Khánh Linh",
        classCode: "CSE122.01",
        practiceId: "TH-W02",
        practiceTitle: "Tạo thư mời hàng loạt trong Word",
        software: "Word",
        submittedAt: "23/11/2026 • 08:51",
        gradedAt: "",
        grader: "",
        stepsDone: 5,
        stepsTotal: 5,
        status: "waiting",
        score: null,
        feedback: ""
      },
      {
        id: "SUB-026",
        studentId: "sv-04",
        studentName: "Trần Đức Nam",
        classCode: "CSE122.01",
        practiceId: "TH-P01",
        practiceTitle: "Thiết kế slide giới thiệu nhóm",
        software: "PowerPoint",
        submittedAt: "22/11/2026 • 21:14",
        gradedAt: "",
        grader: "",
        stepsDone: 5,
        stepsTotal: 5,
        status: "resubmitted",
        score: null,
        feedback: ""
      }
    ],

    assignments: [
      {
        id: "asg-1",
        classCode: "CSE122.01",
        practiceId: "TH-W02",
        practiceTitle: "Tạo thư mời hàng loạt trong Word",
        due: "25/11/2026 • 23:59 (GMT+7)",
        note: "Kiểm tra dữ liệu và định dạng trước khi nộp.",
        stepsCount: 5,
        assignedAt: "20/11/2026"
      }
    ],

    questions: [
      /* --- Chương 1 • Tin học văn phòng (10 câu gắn theo từng bài học con ch1-01..ch1-08) --- */
      {
        id: "q-c1-01", chapter: "ch1", topic: "ch1-01",
        question: "Phím tắt nào trong bộ Microsoft Office dùng để lưu nhanh tài liệu đang soạn thảo?",
        options: { A: "Ctrl + P", B: "Ctrl + S", C: "Ctrl + Z", D: "Ctrl + F" },
        correct: "B",
        explain: "Ctrl + S lưu nhanh thay đổi của tài liệu, tránh mất dữ liệu khi đang làm việc."
      },
      {
        id: "q-c1-02", chapter: "ch1", topic: "ch1-02",
        question: "Trong Microsoft Word, công cụ nào giúp đồng bộ định dạng tiêu đề và tạo mục lục tự động?",
        options: { A: "Font Color", B: "Heading Styles (Heading 1, 2...)", C: "WordArt", D: "Text Highlight" },
        correct: "B",
        explain: "Heading Styles giúp Word nhận diện cấu trúc phân cấp tiêu đề để sinh Table of Contents tự động."
      },
      {
        id: "q-c1-03", chapter: "ch1", topic: "ch1-03",
        question: "Để cập nhật lại số trang sau khi chỉnh sửa nội dung văn bản đã có mục lục tự động, bạn chọn lệnh nào?",
        options: { A: "Xóa mục lục và gõ lại", B: "Update Table", C: "Insert Page Break", D: "Format Painter" },
        correct: "B",
        explain: "Lệnh Update Table tự động đồng bộ lại số trang và tiêu đề mục lục mới nhất."
      },
      {
        id: "q-c1-04", chapter: "ch1", topic: "ch1-04",
        question: "Trong quy trình Mail Merge, tệp Excel thường đóng vai trò là gì?",
        options: { A: "Tệp chứa danh sách dữ liệu người nhận", B: "Tệp định dạng màu nền trang in", C: "Tệp nén hình ảnh", D: "Tệp sao lưu hệ điều hành" },
        correct: "A",
        explain: "Mail Merge lấy dữ liệu từng dòng từ bảng Excel (như Họ tên, Lớp, Email) để điền vào mẫu thư Word."
      },
      {
        id: "q-c1-05", chapter: "ch1", topic: "ch1-04",
        question: "Bước Select Recipients → Use an Existing List… trong Mail Merge dùng để làm gì?",
        options: { A: "In trực tiếp tài liệu ra máy in", B: "Kết nối danh sách dữ liệu có sẵn (như tệp Excel)", C: "Chuyển văn bản sang PDF", D: "Đổi hướng giấy ngang" },
        correct: "B",
        explain: "Use an Existing List cho phép chọn bảng tính Excel hoặc tệp dữ liệu đã chuẩn bị sẵn làm nguồn trộn."
      },
      {
        id: "q-c1-06", chapter: "ch1", topic: "ch1-05",
        question: "Ký hiệu nào trong Excel dùng để cố định địa chỉ ô (địa chỉ tuyệt đối) khi sao chép công thức?",
        options: { A: "#", B: "@", C: "$", D: "&" },
        correct: "C",
        explain: "Dấu $ trước tên cột và số hàng (ví dụ $B$2) giữ nguyên ô tham chiếu khi kéo công thức."
      },
      {
        id: "q-c1-07", chapter: "ch1", topic: "ch1-05",
        question: "Hàm nào trong Excel dùng để tính tổng các ô thỏa mãn một điều kiện cho trước?",
        options: { A: "SUM", B: "AVERAGE", C: "SUMIF", D: "COUNT" },
        correct: "C",
        explain: "SUMIF(range, criteria, [sum_range]) cộng các giá trị thỏa điều kiện đã chỉ định."
      },
      {
        id: "q-c1-08", chapter: "ch1", topic: "ch1-06",
        question: "Công cụ nào trong PowerPoint giúp thiết lập logo, font chữ và màu nền dùng chung cho toàn bộ bài thuyết trình?",
        options: { A: "Slide Sorter", B: "Slide Master", C: "Animations", D: "Notes Page" },
        correct: "B",
        explain: "Chỉnh sửa trong View → Slide Master sẽ áp dụng nhất quán cho tất cả các slide sử dụng cùng layout."
      },
      {
        id: "q-c1-09", chapter: "ch1", topic: "ch1-07",
        question: "Khi chia sẻ tài liệu học tập trên Google Drive chỉ để người khác xem mà không chỉnh sửa, nên cấp quyền nào?",
        options: { A: "Editor (Người chỉnh sửa)", B: "Viewer (Người xem)", C: "Owner (Chủ sở hữu)", D: "Admin" },
        correct: "B",
        explain: "Quyền Viewer chỉ cho phép đọc/xem tài liệu và bảo vệ nội dung gốc khỏi bị sửa nhầm."
      },
      {
        id: "q-c1-10", chapter: "ch1", topic: "ch1-08",
        question: "Trước khi hoàn tất Mail Merge, thao tác nào giúp kiểm tra dữ liệu trên từng thư?",
        options: { A: "Chọn Finish & Merge ngay", B: "Chọn Preview Results", C: "Đóng tệp dữ liệu Excel", D: "Xóa các Merge Field" },
        correct: "B",
        explain: "Preview Results giúp xem trước dữ liệu trên từng thư trước khi hoàn tất để phát hiện lỗi định dạng."
      },

      /* --- Chương 2 • Hệ điều hành & Máy tính --- */
      {
        id: "q-c2-01", chapter: "ch2", topic: "ch2-01",
        question: "Bộ phận nào trong máy tính đóng vai trò xử lý lệnh và điều khiển mọi hoạt động tính toán?",
        options: { A: "Ổ cứng SSD", B: "CPU (Bộ xử lý trung tâm)", C: "Màn hình", D: "Bàn phím" },
        correct: "B",
        explain: "CPU thực hiện chu trình lấy lệnh, giải mã và thực thi các phép toán số học cũng như logic."
      },
      {
        id: "q-c2-02", chapter: "ch2", topic: "ch2-01",
        question: "Đặc điểm chính của bộ nhớ RAM so với ổ cứng SSD là gì?",
        options: { A: "Lưu trữ vĩnh viễn khi tắt nguồn", B: "Tốc độ truy xuất rất nhanh nhưng mất dữ liệu khi mất điện", C: "Chỉ dùng để đọc dữ liệu", D: "Không liên quan đến việc chạy ứng dụng" },
        correct: "B",
        explain: "RAM là bộ nhớ khả biến (volatile) tốc độ cao dùng để chứa chương trình và dữ liệu đang thực thi."
      },
      {
        id: "q-c2-03", chapter: "ch2", topic: "ch2-02",
        question: "Phần mở rộng (đuôi tệp) như .docx, .xlsx, .pdf giúp hệ điều hành xác định điều gì?",
        options: { A: "Dung lượng ổ đĩa còn trống", B: "Định dạng tệp và ứng dụng mặc định để mở", C: "Địa chỉ IP của máy tính", D: "Tốc độ xung nhịp CPU" },
        correct: "B",
        explain: "Hệ điều hành dựa vào phần mở rộng của tệp để nhận biết kiểu dữ liệu và chọn phần mềm mở phù hợp."
      },
      {
        id: "q-c2-04", chapter: "ch2", topic: "ch2-03",
        question: "Công cụ nào trên Windows cho phép theo dõi CPU, RAM và đóng ứng dụng bị treo?",
        options: { A: "Paint", B: "Task Manager", C: "Notepad", D: "Calculator" },
        correct: "B",
        explain: "Task Manager hiển thị các tiến trình đang chạy, mức sử dụng tài nguyên và cho phép End Task khi ứng dụng đứng."
      },

      /* --- Chương 3 • Mạng máy tính & Internet --- */
      {
        id: "q-c3-01", chapter: "ch3", topic: "ch3-01",
        question: "Mạng máy tính kết nối các thiết bị trong phạm vi một phòng máy hoặc một tòa nhà được gọi là gì?",
        options: { A: "WAN", B: "LAN", C: "MAN", D: "PAN toàn cầu" },
        correct: "B",
        explain: "LAN (Local Area Network) là mạng cục bộ trong phạm vi địa lý nhỏ như phòng học, văn phòng."
      },
      {
        id: "q-c3-02", chapter: "ch3", topic: "ch3-02",
        question: "Hệ thống DNS (Domain Name System) có chức năng chính là gì?",
        options: { A: "Mã hóa mật khẩu người dùng", B: "Phân giải tên miền dễ nhớ sang địa chỉ IP tương ứng", C: "Nén tệp tin trước khi gửi", D: "Quét virus máy tính" },
        correct: "B",
        explain: "DNS dịch tên miền (ví dụ tlu.edu.vn) thành địa chỉ IP để thiết bị kết nối đúng máy chủ."
      },
      {
        id: "q-c3-03", chapter: "ch3", topic: "ch3-03",
        question: "Điểm khác biệt cốt lõi giữa giao thức HTTPS và HTTP là gì?",
        options: { A: "HTTPS không cần Internet", B: "HTTPS mã hóa dữ liệu truyền tải bằng TLS/SSL", C: "HTTP chỉ mở được ảnh", D: "HTTPS chỉ chạy trên điện thoại" },
        correct: "B",
        explain: "HTTPS bổ sung lớp mã hóa TLS/SSL giúp bảo vệ dữ liệu trao đổi giữa trình duyệt và máy chủ."
      },

      /* --- Chương 4 • An toàn & Bảo mật --- */
      {
        id: "q-c4-01", chapter: "ch4", topic: "ch4-01",
        question: "Xác thực hai yếu tố (2FA) giúp tăng bảo mật tài khoản bằng cách nào?",
        options: { A: "Cho phép bỏ qua mật khẩu", B: "Yêu cầu thêm một lớp xác minh ngoài mật khẩu (như mã OTP)", C: "Tự động đặt mật khẩu đơn giản", D: "Lưu mật khẩu công khai" },
        correct: "B",
        explain: "Ngay cả khi bị lộ mật khẩu, kẻ tấn công vẫn không thể đăng nhập nếu thiếu mã xác thực thứ hai."
      },
      {
        id: "q-c4-02", chapter: "ch4", topic: "ch4-02",
        question: "Dấu hiệu phổ biến nhất của email lừa đảo (Phishing) là gì?",
        options: { A: "Tên miền gửi chính xác của nhà trường", B: "Tạo áp lực khẩn cấp kèm đường link giả mạo yêu cầu nhập mật khẩu", C: "Không chứa đường link lạ", D: "Thông báo lịch nghỉ lễ công khai" },
        correct: "B",
        explain: "Email phishing thường giả danh tổ chức uy tín, hối thúc hành động ngay và dẫn tới trang đăng nhập giả."
      },

      /* --- Chương 5 • Tư duy thuật toán --- */
      {
        id: "q-c5-01", chapter: "ch5", topic: "ch5-01",
        question: "Trong lưu đồ thuật toán (Flowchart), hình thoi (Diamond) thường biểu diễn thành phần nào?",
        options: { A: "Bắt đầu / Kết thúc", B: "Điều kiện rẽ nhánh (Đúng / Sai)", C: "Nhập / Xuất dữ liệu", D: "Phép gán giá trị" },
        correct: "B",
        explain: "Hình thoi thể hiện điểm ra quyết định điều kiện để thuật toán rẽ theo nhánh Đúng hoặc Sai."
      },
      {
        id: "q-c5-02", chapter: "ch5", topic: "ch5-03",
        question: "Cấu trúc vòng lặp (Loop) trong thuật toán được sử dụng khi nào?",
        options: { A: "Khi chỉ cần thực hiện một phép tính duy nhất", B: "Khi cần lặp lại một nhóm thao tác nhiều lần theo điều kiện", C: "Khi muốn xóa chương trình", D: "Khi không có dữ liệu đầu vào" },
        correct: "B",
        explain: "Vòng lặp giúp thực thi lặp lại các bước xử lý cho đến khi đạt điều kiện dừng mà không cần viết lặp lệnh."
      }
    ],

    quizAttempts: [
      {
        id: "att-1",
        chapterId: "ch1",
        attemptNo: 1,
        score: 8,
        total: 10,
        passed: false,
        note: "Bài luyện tập Lần 01",
        date: "20/11/2026 • 20:15",
        wrongQuestions: []
      }
    ],

    activities: [
      { time: "09:42", text: "Nguyễn Minh An đã nộp TH-W02" },
      { time: "09:30", text: "Trần Thu Hà cập nhật bài giảng Mail Merge" },
      { time: "09:12", text: "Admin kích hoạt tài khoản GV-008" },
      { time: "08:55", text: "Chương 1 thêm danh mục Excel nâng cao" }
    ],

    classTeacherMap: {
      "cse122-01": { className: "CSE122.01", teacherId: "ha-tran", teacherName: "Trần Thu Hà", teacherEmail: "ha.tran@example.com" },
      "cse122-02": { className: "CSE122.02", teacherId: "ha-tran", teacherName: "Trần Thu Hà", teacherEmail: "ha.tran@example.com" },
      "cse122-03": { className: "CSE122.03", teacherId: "ha-tran", teacherName: "Trần Thu Hà", teacherEmail: "ha.tran@example.com" },
      "cse122-04": { className: "CSE122.04", teacherId: "ha-tran", teacherName: "Trần Thu Hà", teacherEmail: "ha.tran@example.com" }
    },

    classes: [
      { id: "cls-01", code: "CSE122.01", name: "Tin học đại cương", schedule: "Thứ 2 • Tiết 1–3", room: "P.302-C5", term: "HK1 2026–2027", status: "active" },
      { id: "cls-02", code: "CSE122.02", name: "Tin học đại cương", schedule: "Thứ 4 • Tiết 4–6", room: "P.205-C5", term: "HK1 2026–2027", status: "active" },
      { id: "cls-03", code: "CSE122.03", name: "Tin học đại cương", schedule: "Thứ 5 • Tiết 7–9", room: "Lab 02-A2", term: "HK1 2026–2027", status: "active" },
      { id: "cls-04", code: "CSE122.04", name: "Tin học đại cương", schedule: "Thứ 6 • Tiết 1–3", room: "Lab 04-A2", term: "HK2 2025–2026", status: "archived" }
    ]
  };

  var JOIN_CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

  function generateJoinCode(existingClasses) {
    var used = {};
    (existingClasses || []).forEach(function (c) {
      if (c && c.joinCode) used[String(c.joinCode).trim().toUpperCase()] = true;
    });
    for (var attempt = 0; attempt < 40; attempt++) {
      var suffix = "";
      for (var i = 0; i < 4; i++) {
        suffix += JOIN_CODE_CHARS.charAt(Math.floor(Math.random() * JOIN_CODE_CHARS.length));
      }
      var code = "THP-" + suffix;
      if (!used[code]) return code;
    }
    return "THP-" + String(Date.now()).slice(-4);
  }

  function normalizeClassesList(list) {
    if (!Array.isArray(list)) return { list: [], changed: false };
    var changed = false;
    var defaultsByCode = {};
    (DEFAULTS.classes || []).forEach(function (d) {
      defaultsByCode[String(d.code).toUpperCase()] = d;
    });
    var next = list.map(function (c) {
      if (!c || typeof c !== "object") return c;
      var def = defaultsByCode[String(c.code || "").toUpperCase()];
      var copy = Object.assign({}, c);
      if (!copy.joinCode) {
        copy.joinCode = (def && def.joinCode) ? def.joinCode : generateJoinCode(list);
        changed = true;
      }
      if (copy.joinMode !== "auto" && copy.joinMode !== "approval") {
        copy.joinMode = (def && def.joinMode) ? def.joinMode : "auto";
        changed = true;
      }
      if (typeof copy.joinOpen !== "boolean") {
        copy.joinOpen = copy.status === "archived" ? false : (def ? !!def.joinOpen : true);
        changed = true;
      }
      return copy;
    });
    return { list: next, changed: changed };
  }

  var USER_SCOPED_EMPTY_DEFAULTS = {
    completedLessons: [],
    practiceSteps: {},
    quizAttempts: []
  };

  function getActiveStudentScopeId() {
    try {
      var session = (window.THPAuth && typeof window.THPAuth.getSession === "function")
        ? window.THPAuth.getSession()
        : null;
      if (!session) {
        var raw = (window.sessionStorage && window.sessionStorage.getItem("thp_session_v2")) ||
                  (window.localStorage && window.localStorage.getItem("thp_session_v2"));
        if (raw) session = JSON.parse(raw);
      }
      if (session && session.role === "student" && session.id && session.id !== "sv-01") {
        return String(session.id);
      }
    } catch (e) {}
    return "";
  }

  function resolveStorageKey(name) {
    var base = KEYS[name];
    if (!base) return null;
    if (Object.prototype.hasOwnProperty.call(USER_SCOPED_EMPTY_DEFAULTS, name)) {
      var scopeId = getActiveStudentScopeId();
      if (scopeId) return base + "__" + scopeId;
    }
    return base;
  }

  function clone(val) {
    return JSON.parse(JSON.stringify(val));
  }

  function load(name) {
    var key = resolveStorageKey(name);
    if (!key) return null;
    try {
      var raw = localStorage.getItem(key);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed !== null && parsed !== undefined) {
          if (name === "classes") {
            var norm = normalizeClassesList(parsed);
            if (norm.changed) save("classes", norm.list);
            return norm.list;
          }
          return parsed;
        }
      }
    } catch (e) {}
    var isScopedFresh = Object.prototype.hasOwnProperty.call(USER_SCOPED_EMPTY_DEFAULTS, name) && !!getActiveStudentScopeId();
    var def = clone(isScopedFresh ? USER_SCOPED_EMPTY_DEFAULTS[name] : DEFAULTS[name]);
    save(name, def);
    return def;
  }

  function save(name, value) {
    var key = resolveStorageKey(name);
    if (!key) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {}
  }

  function nowTime() {
    var d = new Date();
    return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }

  function nowDateTime() {
    var d = new Date();
    var day = String(d.getDate()).padStart(2, "0");
    var mon = String(d.getMonth() + 1).padStart(2, "0");
    return day + "/" + mon + "/" + d.getFullYear() + " • " + nowTime();
  }

  function getActiveSession() {
    if (window.THPAuth && typeof window.THPAuth.getSession === "function") {
      return window.THPAuth.getSession();
    }
    return null;
  }

  function sessionKey(session) {
    if (!session) return "guest";
    return String(session.id || session.email || session.role || "guest").toLowerCase();
  }

  function teacherManagesClass(session, classCode) {
    if (!session || session.role !== "teacher" || !classCode) return false;
    var map = load("classTeacherMap") || {};
    var targetCode = String(classCode).trim().toUpperCase();
    var emailLow = String(session.email || "").toLowerCase();
    var nameLow = String(session.name || "").toLowerCase();
    return Object.keys(map).some(function (k) {
      var entry = map[k];
      if (!entry) return false;
      var entryCode = String(entry.className || k).trim().toUpperCase();
      if (entryCode !== targetCode && k.toLowerCase() !== targetCode.toLowerCase().replace(/[^a-z0-9]+/g, "-")) {
        return false;
      }
      return (entry.teacherId && entry.teacherId === session.id) ||
        (entry.teacherEmail && String(entry.teacherEmail).toLowerCase() === emailLow) ||
        (entry.teacherName && String(entry.teacherName).toLowerCase() === nameLow);
    });
  }

  function isNotificationForSession(n, session) {
    if (!n) return false;
    var target = n.target;
    if (!target || !target.type || target.type === "all") return true;
    if (!session) return false;
    if (target.type === "role") {
      return session.role === target.value;
    }
    if (target.type === "class") {
      var targetCode = String(target.value || "").trim().toUpperCase();
      if (session.role === "student") {
        return String(session.unit || "").trim().toUpperCase() === targetCode;
      }
      if (session.role === "teacher") {
        return teacherManagesClass(session, targetCode);
      }
      return false;
    }
    if (target.type === "user") {
      var matchId = target.value && session.id && String(target.value) === String(session.id);
      var matchEmail = target.email && session.email && String(target.email).toLowerCase() === String(session.email).toLowerCase();
      return !!(matchId || matchEmail);
    }
    return false;
  }

  function isNotificationRead(n, session) {
    if (!n) return true;
    if (Array.isArray(n.readBy)) {
      var sk = sessionKey(session || getActiveSession());
      return n.readBy.indexOf(sk) !== -1;
    }
    return !!n.read;
  }

  function getNotificationsForSession(session) {
    var s = session || getActiveSession();
    return (load("notifications") || []).filter(function (n) {
      return isNotificationForSession(n, s);
    });
  }

  function toggleNotificationRead(nid, session) {
    var s = session || getActiveSession();
    var sk = sessionKey(s);
    var list = load("notifications") || [];
    var item = list.find(function (n) { return n.id === nid; });
    if (!item) return;
    if (!Array.isArray(item.readBy)) {
      item.readBy = item.read ? [sk] : [];
    }
    var idx = item.readBy.indexOf(sk);
    if (idx === -1) {
      item.readBy.push(sk);
      item.read = true;
    } else {
      item.readBy.splice(idx, 1);
      item.read = false;
    }
    save("notifications", list);
    syncUnreadBadges();
  }

  function markAllNotificationsRead(session) {
    var s = session || getActiveSession();
    var sk = sessionKey(s);
    var list = load("notifications") || [];
    list.forEach(function (n) {
      if (!isNotificationForSession(n, s)) return;
      if (!Array.isArray(n.readBy)) n.readBy = [];
      if (n.readBy.indexOf(sk) === -1) n.readBy.push(sk);
      n.read = true;
    });
    save("notifications", list);
    syncUnreadBadges();
  }

  function pushNotification(title, meta, href, target, source) {
    var list = load("notifications") || [];
    var normTarget = target && target.type ? target : { type: "all", label: "Toàn hệ thống" };
    list.unshift({
      id: "n-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
      title: title,
      meta: meta || nowDateTime(),
      href: href || "notifications.html",
      target: normTarget,
      source: source || "system",
      createdAt: nowDateTime(),
      read: false,
      readBy: []
    });
    save("notifications", list.slice(0, 60));
    syncUnreadBadges();
  }

  function pushActivity(text) {
    var list = load("activities");
    list.unshift({ time: nowTime(), text: text });
    save("activities", list.slice(0, 20));
  }

  function getUnreadCount() {
    var s = getActiveSession();
    return getNotificationsForSession(s).filter(function (n) {
      return !isNotificationRead(n, s);
    }).length;
  }

  function syncUnreadBadges() {
    var unread = getUnreadCount();
    document.querySelectorAll('.topbar__account a[href="notifications.html"]').forEach(function (el) {
      el.textContent = unread > 0 ? unread + " thông báo" : "0 thông báo";
    });
    document.querySelectorAll('.account-menu a[href="notifications.html"], .hub-tabs a[href="notifications.html"]').forEach(function (el) {
      var labelText = unread > 0 ? ("Thông báo (" + unread + " chưa đọc)") : "Thông báo";
      var labelEl = el.querySelector(".account-menu__label");
      if (labelEl) {
        labelEl.textContent = labelText;
        return;
      }
      var iconEl = el.querySelector(".account-menu__icon");
      if (iconEl) {
        el.innerHTML = "";
        el.appendChild(iconEl);
        var sp = document.createElement("span");
        sp.className = "account-menu__label";
        sp.textContent = labelText;
        el.appendChild(sp);
      } else {
        el.textContent = labelText;
      }
    });
  }

  function toast(title, desc, variant) {
    var existing = document.getElementById("thp-live-toast");
    if (existing) existing.remove();
    var el = document.createElement("div");
    var isErr = variant === "error";
    el.id = "thp-live-toast";
    el.className = "toast toast--visible alert alert--" + (variant || "success");
    el.setAttribute("role", isErr ? "alert" : "status");
    el.setAttribute("aria-live", isErr ? "assertive" : "polite");
    el.setAttribute("aria-atomic", "true");
    el.innerHTML =
      '<div class="row" style="justify-content: space-between; align-items: center; width: 100%;">' +
        '<div>' +
          '<p class="alert__title">' + esc(title) + '</p>' +
          (desc ? '<p class="alert__desc">' + esc(desc) + '</p>' : "") +
        '</div>' +
        '<button type="button" class="toast__close" aria-label="Đóng thông báo">×</button>' +
      '</div>';
    document.body.appendChild(el);
    el.querySelector(".toast__close").addEventListener("click", function () {
      el.remove();
    });
    setTimeout(function () {
      if (el.parentNode) el.remove();
    }, 3600);
  }

  function sanitizeExportValue(val) {
    if (Array.isArray(val)) return val.map(sanitizeExportValue);
    if (val && typeof val === "object") {
      var out = {};
      Object.keys(val).forEach(function (k) {
        if (/password/i.test(k)) return;
        out[k] = sanitizeExportValue(val[k]);
      });
      return out;
    }
    return val;
  }

  function exportUserData() {
    var data = {};
    var keyCount = 0;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k.indexOf("thp_") !== 0) continue;
        var raw = localStorage.getItem(k);
        try {
          data[k] = sanitizeExportValue(JSON.parse(raw));
        } catch (_e) {
          data[k] = raw;
        }
        keyCount++;
      }
    } catch (_err) {}
    return {
      portal: "TinHocPortal (CSE122)",
      exportedAt: new Date().toISOString(),
      storageMode: "client-side localStorage",
      totalKeys: keyCount,
      data: data
    };
  }

  function clearLocalUserData() {
    var removed = 0;
    try {
      var keys = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf("thp_") === 0) keys.push(k);
      }
      keys.forEach(function (k) {
        localStorage.removeItem(k);
        removed++;
      });
    } catch (_e) {}
    try {
      var sKeys = [];
      for (var j = 0; j < sessionStorage.length; j++) {
        var sk = sessionStorage.key(j);
        if (sk && sk.indexOf("thp_") === 0) sKeys.push(sk);
      }
      sKeys.forEach(function (sk) { sessionStorage.removeItem(sk); });
    } catch (_e2) {}
    return removed;
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function hasPassedChapter(chapterId) {
    var attempts = load("quizAttempts");
    if (attempts.some(function (a) { return a.chapterId === chapterId && a.passed; })) {
      return true;
    }
    try {
      if (window.THPDeepCS && typeof window.THPDeepCS.getCompletedChapters === "function") {
        return window.THPDeepCS.getCompletedChapters().indexOf(chapterId) !== -1;
      }
    } catch (e) {}
    return false;
  }

  function hasPassedChapter1() {
    return hasPassedChapter("ch1");
  }

  /* ---------- Nạp giáo trình động theo chế độ học (standard | ocean) ---------- */
  var _curriculumCache = {};
  var _curriculumPromises = {};
  var _currentCurriculum = null;

  function normalizeCurriculumMode(mode) {
    if (!mode) {
      if (window.THPTheme && typeof window.THPTheme.getLearningMode === "function") {
        mode = window.THPTheme.getLearningMode();
      } else {
        try {
          mode = document.documentElement.getAttribute("data-learning-mode") || localStorage.getItem("thp-learning-mode") || "standard";
        } catch (e) {
          mode = "standard";
        }
      }
    }
    var raw = String(mode || "").toLowerCase().trim();
    if (raw === "ocean" || raw === "ocean-themed" || raw === "biensau") {
      return "ocean";
    }
    return "standard";
  }

  function resolveRootPrefix() {
    try {
      var scripts = document.scripts || document.getElementsByTagName("script");
      for (var i = 0; i < scripts.length; i++) {
        var src = scripts[i].getAttribute("src") || "";
        var match = src.match(/^((?:\.\.\/)+|\.\/)?js\/store\.js(?:\?.*)?$/i);
        if (match) {
          var pfx = match[1] || "";
          return pfx === "./" ? "" : pfx;
        }
      }
    } catch (e) {}
    try {
      var pathname = String(window.location.pathname || "").replace(/\\/g, "/");
      if (/\/(pages|design)\//i.test(pathname)) return "../";
    } catch (e) {}
    return "";
  }

  function getCurriculumUrl(mode) {
    var m = normalizeCurriculumMode(mode);
    var prefix = resolveRootPrefix();
    return m === "ocean"
      ? prefix + "curriculum/ocean-themed/db.ocean-themed.json"
      : prefix + "curriculum/standard/db.standard.json";
  }

  function getCurriculumBundleUrl(mode) {
    var m = normalizeCurriculumMode(mode);
    var prefix = resolveRootPrefix();
    return m === "ocean"
      ? prefix + "curriculum/ocean-themed/db.ocean-themed.js"
      : prefix + "curriculum/standard/db.standard.js";
  }

  function loadScriptBundle(mode) {
    var m = normalizeCurriculumMode(mode);
    if (window.__THP_CURRICULUM_BUNDLES && window.__THP_CURRICULUM_BUNDLES[m]) {
      return Promise.resolve(window.__THP_CURRICULUM_BUNDLES[m]);
    }
    if (typeof document === "undefined") {
      return Promise.reject(new Error("document unavailable"));
    }
    var src = getCurriculumBundleUrl(m);
    return new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.onload = function () {
        if (window.__THP_CURRICULUM_BUNDLES && window.__THP_CURRICULUM_BUNDLES[m]) {
          resolve(window.__THP_CURRICULUM_BUNDLES[m]);
        } else {
          reject(new Error("Bundle loaded without payload: " + src));
        }
      };
      script.onerror = function () {
        reject(new Error("Failed to load script bundle: " + src));
      };
      (document.head || document.documentElement).appendChild(script);
    });
  }

  function buildFallbackCurriculum(mode) {
    var m = normalizeCurriculumMode(mode);
    var isOcean = m === "ocean";
    var chapters = clone(DEFAULTS.chapters).map(function (ch, idx) {
      return Object.assign({}, ch, {
        order: idx + 1,
        unlockedByDefault: idx === 0,
        quizId: "quiz-" + ch.id,
        gatePassScore: 7
      });
    });
    var lessons = clone(DEFAULTS.lessons).map(function (l, idx) {
      return Object.assign({}, l, {
        order: idx + 1,
        shortTitle: l.title,
        summary: l.shortDesc || ""
      });
    });
    Object.keys(STATIC_CHAPTER_TOPICS).forEach(function (cid) {
      (STATIC_CHAPTER_TOPICS[cid] || []).forEach(function (topic, idx) {
        if (!lessons.some(function (l) { return l.id === topic.id; })) {
          lessons.push({
            id: topic.id,
            chapterId: cid,
            num: topic.num || String(idx + 1).padStart(2, "0"),
            order: idx + 1,
            title: topic.title,
            shortTitle: topic.title,
            duration: "10:00",
            readingTime: "10 phút",
            summary: topic.title,
            shortDesc: topic.title,
            status: "published"
          });
        }
      });
    });
    var practices = clone(DEFAULTS.practices);
    var qs = clone(DEFAULTS.questions);
    var byChapter = {};
    qs.forEach(function (q) {
      var cid = q.chapter || "ch1";
      if (!byChapter[cid]) byChapter[cid] = [];
      byChapter[cid].push(Object.assign({}, q, { chapterId: cid, explanation: q.explain || "" }));
    });
    var quizzes = Object.keys(byChapter).map(function (cid) {
      return {
        id: "quiz-" + cid,
        chapterId: cid,
        type: "chapter-gate",
        title: "Kiểm tra cuối chương " + cid.toUpperCase(),
        rules: { questionCount: byChapter[cid].length, passScore: 7, maxScore: 10 },
        questions: byChapter[cid]
      };
    });

    return {
      mode: m,
      course: {
        code: "CSE122",
        name: "Tin học đại cương",
        edition: isOcean ? "ocean-themed" : "standard",
        description: isOcean
          ? "Tin học đại cương qua thực hành — hành trình lặn đại dương (0–11.000m)."
          : "Giáo trình chuẩn Đại học môn Tin học đại cương — 5 chương chuẩn học thuật."
      },
      chapters: chapters,
      lessons: lessons,
      practices: practices,
      quizzes: quizzes,
      finalExam: null,
      deepCs: {
        methodology: {
          name: "DEEP-CS v2.0",
          beats: ["touch", "predict", "do", "anchor"],
          spacedRecallDays: [1, 3, 7, 21]
        },
        dag: window.THPDeepCS ? window.THPDeepCS.DEFAULT_DAG : null,
        exemptionChecks: {},
        recommendedRoutes: []
      },
      sourceUrl: "embedded-fallback",
      isFallback: true
    };
  }

  function normalizeCurriculumPayload(raw, mode, sourceUrl, isFallback) {
    var m = normalizeCurriculumMode(mode);
    var data = raw && typeof raw === "object" ? raw : {};
    return {
      mode: m,
      course: data.course || { code: "CSE122", name: "Tin học đại cương", edition: m === "ocean" ? "ocean-themed" : "standard" },
      chapters: Array.isArray(data.chapters) ? data.chapters : [],
      lessons: Array.isArray(data.lessons) ? data.lessons : [],
      practices: Array.isArray(data.practices) ? data.practices : [],
      quizzes: Array.isArray(data.quizzes) ? data.quizzes : [],
      finalExam: data.finalExam || null,
      deepCs: data.deepCs || null,
      sourceUrl: sourceUrl || "",
      isFallback: !!isFallback
    };
  }

  function fetchJsonUrl(url) {
    if (typeof fetch !== "function") {
      return Promise.reject(new Error("fetch unavailable"));
    }
    return fetch(url, { cache: "no-cache" }).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status + " for " + url);
      return res.json();
    });
  }

  function loadCurriculumForMode(mode, options) {
    var m = normalizeCurriculumMode(mode);
    var opts = options || {};

    if (!opts.forceReload && _curriculumCache[m]) {
      _currentCurriculum = _curriculumCache[m];
      if (window.THPDeepCS && typeof window.THPDeepCS.setCurriculumData === "function") {
        window.THPDeepCS.setCurriculumData(_currentCurriculum);
      }
      return Promise.resolve(_currentCurriculum);
    }

    if (!opts.forceReload && _curriculumPromises[m]) {
      return _curriculumPromises[m];
    }

    var primaryUrl = getCurriculumUrl(m);
    var bundleUrl = getCurriculumBundleUrl(m);
    var fallbackUrl = resolveRootPrefix() + "db.json";
    var isFileProtocol = false;
    try {
      isFileProtocol = window.location && window.location.protocol === "file:";
    } catch (e) {}

    var promise;
    if (window.__THP_CURRICULUM_BUNDLES && window.__THP_CURRICULUM_BUNDLES[m]) {
      promise = Promise.resolve(normalizeCurriculumPayload(window.__THP_CURRICULUM_BUNDLES[m], m, bundleUrl, false));
    } else if (isFileProtocol) {
      promise = loadScriptBundle(m)
        .then(function (raw) {
          return normalizeCurriculumPayload(raw, m, bundleUrl, false);
        })
        .catch(function () {
          return buildFallbackCurriculum(m);
        });
    } else {
      promise = fetchJsonUrl(primaryUrl)
        .then(function (raw) {
          return normalizeCurriculumPayload(raw, m, primaryUrl, false);
        })
        .catch(function () {
          return loadScriptBundle(m)
            .then(function (raw) {
              return normalizeCurriculumPayload(raw, m, bundleUrl, false);
            })
            .catch(function () {
              return fetchJsonUrl(fallbackUrl)
                .then(function (raw) {
                  return normalizeCurriculumPayload(raw, m, fallbackUrl, false);
                })
                .catch(function () {
                  return buildFallbackCurriculum(m);
                });
            });
        });
    }

    promise = promise
      .then(function (payload) {
        _curriculumCache[m] = payload;
        _currentCurriculum = payload;
        delete _curriculumPromises[m];

        if (window.THPDeepCS && typeof window.THPDeepCS.setCurriculumData === "function") {
          window.THPDeepCS.setCurriculumData(payload);
        }

        try {
          window.dispatchEvent(new CustomEvent("thp:curriculumloaded", { detail: payload }));
        } catch (e) {}

        return payload;
      });

    _curriculumPromises[m] = promise;
    return promise;
  }

  function getCurrentCurriculum() {
    return _currentCurriculum;
  }

  function getCurriculumCache(mode) {
    if (!mode) return Object.assign({}, _curriculumCache);
    return _curriculumCache[normalizeCurriculumMode(mode)] || null;
  }

  var STATIC_CHAPTER_TOPICS = {
    ch2: [
      { id: "ch2-01", num: "01", title: "Kiến trúc CPU, RAM và thiết bị ngoại vi" },
      { id: "ch2-02", num: "02", title: "Hệ thống tệp, thư mục và quản lý lưu trữ" },
      { id: "ch2-03", num: "03", title: "Tiến trình và điều phối tài nguyên hệ điều hành" },
      { id: "ch2-04", num: "04", title: "Cài đặt, sao lưu và tối ưu hệ thống" }
    ],
    ch3: [
      { id: "ch3-01", num: "01", title: "Mô hình mạng LAN/WAN và địa chỉ IPv4" },
      { id: "ch3-02", num: "02", title: "Hệ thống tên miền DNS và định tuyến" },
      { id: "ch3-03", num: "03", title: "Giao thức Web HTTP/HTTPS và trình duyệt" },
      { id: "ch3-04", num: "04", title: "Dịch vụ điện toán đám mây & cộng tác trực tuyến" }
    ],
    ch4: [
      { id: "ch4-01", num: "01", title: "Xác thực tài khoản và mật khẩu mạnh" },
      { id: "ch4-02", num: "02", title: "Nhận diện lừa đảo trực tuyến (Phishing)" },
      { id: "ch4-03", num: "03", title: "Mã hóa dữ liệu cơ bản và chứng chỉ số" },
      { id: "ch4-04", num: "04", title: "Phòng chống mã độc và sao lưu an toàn" }
    ],
    ch5: [
      { id: "ch5-01", num: "01", title: "Phân rã bài toán và lưu đồ thuật toán" },
      { id: "ch5-02", num: "02", title: "Cấu trúc rẽ nhánh và biểu thức logic" },
      { id: "ch5-03", num: "03", title: "Cấu trúc vòng lặp và xử lý danh sách" },
      { id: "ch5-04", num: "04", title: "Đánh giá độ hiệu quả thuật toán cơ bản" }
    ]
  };

  function getChapterTopics(chapterId) {
    if (chapterId === "ch1") {
      return load("lessons").map(function (l) {
        return { id: l.id, num: l.num, title: l.title };
      });
    }
    if (_currentCurriculum && Array.isArray(_currentCurriculum.lessons)) {
      var found = _currentCurriculum.lessons.filter(function (l) {
        return l && l.chapterId === chapterId;
      });
      if (found.length) {
        return found.map(function (l, idx) {
          return {
            id: l.id,
            num: String(l.order || idx + 1).padStart(2, "0"),
            title: l.title
          };
        });
      }
    }
    return (STATIC_CHAPTER_TOPICS[chapterId] || []).map(function (t) {
      return Object.assign({}, t);
    });
  }

  /* ============================================================
     Quản lý Tham gia lớp (Join Code + Chế độ Vào ngay / Chờ duyệt)
     ============================================================ */
  function findClassByJoinCode(rawCode) {
    var norm = String(rawCode || "").trim().toUpperCase();
    if (!norm) return null;
    var classes = load("classes") || [];
    return classes.find(function (c) {
      return c && String(c.joinCode || "").trim().toUpperCase() === norm;
    }) || null;
  }

  function getTeacherForClass(classCode) {
    if (!classCode) return null;
    var map = load("classTeacherMap") || {};
    var key = String(classCode).toLowerCase().replace(/[^a-z0-9]+/g, "-");
    if (map[key]) return map[key];
    var keys = Object.keys(map);
    for (var i = 0; i < keys.length; i++) {
      var item = map[keys[i]];
      if (item && String(item.className || "").toUpperCase() === String(classCode).toUpperCase()) {
        return item;
      }
    }
    return null;
  }

  function getJoinRequests(classCode) {
    var list = load("classJoinRequests");
    if (!Array.isArray(list)) return [];
    if (!classCode || classCode === "all") return list;
    var target = String(classCode).toUpperCase();
    return list.filter(function (r) {
      return r && String(r.classCode || "").toUpperCase() === target;
    });
  }

  function requestJoinClass(student, rawCode) {
    if (!student || !student.id) {
      return { ok: false, message: "Vui lòng đăng nhập bằng tài khoản sinh viên trước khi tham gia lớp." };
    }
    var code = String(rawCode || "").trim().toUpperCase();
    if (!code) {
      return { ok: false, message: "Vui lòng nhập mã tham gia lớp do giảng viên cung cấp." };
    }

    var cls = findClassByJoinCode(code);
    if (!cls) {
      return { ok: false, message: "Mã tham gia \"" + code + "\" không hợp lệ hoặc không tồn tại. Hãy kiểm tra lại với giảng viên." };
    }
    if (cls.status === "archived") {
      return { ok: false, message: "Lớp " + cls.code + " đã lưu trữ, không thể tham gia." };
    }
    if (cls.joinOpen === false) {
      return { ok: false, message: "Lớp " + cls.code + " hiện đang tạm khóa nhận sinh viên mới." };
    }

    var freshUser = (window.THPAuth && window.THPAuth.findById)
      ? (window.THPAuth.findById(student.id) || student)
      : student;

    if (String(freshUser.unit || "").toUpperCase() === String(cls.code).toUpperCase()) {
      return { ok: false, message: "Bạn hiện đã là thành viên của lớp " + cls.code + "." };
    }

    var requests = load("classJoinRequests");
    if (!Array.isArray(requests)) requests = [];

    if (cls.joinMode === "approval") {
      var existing = requests.find(function (r) {
        return r && r.studentId === freshUser.id &&
          String(r.classCode || "").toUpperCase() === String(cls.code).toUpperCase() &&
          r.status === "pending";
      });
      if (existing) {
        return { ok: false, message: "Bạn đã gửi yêu cầu tham gia lớp " + cls.code + " và đang chờ giảng viên duyệt." };
      }

      var req = {
        id: "req-" + Date.now(),
        studentId: freshUser.id,
        studentCode: freshUser.code || "SV",
        studentName: freshUser.name || "Sinh viên",
        studentEmail: freshUser.email || "",
        currentUnit: freshUser.unit || "Chưa phân lớp",
        classId: cls.id,
        classCode: cls.code,
        className: cls.name || cls.code,
        joinCode: cls.joinCode,
        status: "pending",
        createdAt: nowDateTime(),
        reviewedAt: "",
        reviewedBy: ""
      };
      requests.unshift(req);
      save("classJoinRequests", requests);
      pushActivity(freshUser.name + " gửi yêu cầu tham gia lớp " + cls.code);
      return {
        ok: true,
        mode: "approval",
        classObj: cls,
        request: req,
        message: "Đã gửi yêu cầu tham gia lớp " + cls.code + ". Vui lòng chờ giảng viên xác nhận."
      };
    }

    // Chế độ vào ngay bằng mã (auto)
    var prevUnit = freshUser.unit || "Chưa phân lớp";
    var patch = { unit: cls.code };
    if (!freshUser.tracking) {
      patch.tracking = "Vừa tham gia lớp " + cls.code;
      patch.trackingType = "normal";
    }
    var updatedUser = freshUser;
    if (window.THPAuth && typeof window.THPAuth.updateAccount === "function") {
      var res = window.THPAuth.updateAccount(freshUser.id, patch);
      if (!res.ok) return { ok: false, message: res.message || "Không thể cập nhật lớp học." };
      updatedUser = res.user;
      if (typeof window.THPAuth.hydrateUserUI === "function") {
        window.THPAuth.hydrateUserUI(updatedUser);
      }
    }

    // Đánh dấu mọi yêu cầu pending cũ vào cùng lớp là đã vào
    var reqChanged = false;
    requests.forEach(function (r) {
      if (r && r.studentId === freshUser.id && String(r.classCode || "").toUpperCase() === String(cls.code).toUpperCase() && r.status === "pending") {
        r.status = "approved";
        r.reviewedAt = nowDateTime();
        r.reviewedBy = "Tự động bằng mã";
        reqChanged = true;
      }
    });
    if (reqChanged) save("classJoinRequests", requests);

    pushNotification(
      "Tham gia lớp " + cls.code + " thành công",
      cls.name + (cls.schedule ? " • " + cls.schedule : "") + " • " + nowDateTime(),
      "student-dashboard.html"
    );
    pushActivity(freshUser.name + " đã tham gia lớp " + cls.code + " bằng mã mời");

    return {
      ok: true,
      mode: "auto",
      classObj: cls,
      prevUnit: prevUnit,
      user: updatedUser,
      message: (prevUnit && prevUnit !== "Chưa phân lớp")
        ? ("Bạn đã chuyển từ lớp " + prevUnit + " sang lớp " + cls.code + " thành công!")
        : ("Bạn đã tham gia lớp " + cls.code + " thành công!")
    };
  }

  function reviewJoinRequest(requestId, decision, reviewerName) {
    var requests = load("classJoinRequests");
    if (!Array.isArray(requests)) return { ok: false, message: "Không tìm thấy danh sách yêu cầu." };
    var idx = requests.findIndex(function (r) { return r && r.id === requestId; });
    if (idx === -1) return { ok: false, message: "Không tìm thấy yêu cầu tham gia lớp." };

    var req = requests[idx];
    if (req.status !== "pending") {
      return { ok: false, message: "Yêu cầu này đã được xử lý trước đó." };
    }

    var isApprove = decision === "approved";
    if (isApprove && window.THPAuth && typeof window.THPAuth.updateAccount === "function") {
      var upd = window.THPAuth.updateAccount(req.studentId, { unit: req.classCode });
      if (!upd.ok) {
        return { ok: false, message: upd.message || "Không tìm thấy tài khoản sinh viên." };
      }
    }

    req.status = isApprove ? "approved" : "rejected";
    req.reviewedAt = nowDateTime();
    req.reviewedBy = reviewerName || "Giảng viên";
    requests[idx] = req;
    save("classJoinRequests", requests);

    if (isApprove) {
      pushNotification(
        "Đã được duyệt vào lớp " + req.classCode,
        "Giảng viên " + req.reviewedBy + " đã chấp nhận yêu cầu tham gia lớp " + req.classCode + " • " + req.reviewedAt,
        "student-dashboard.html"
      );
      pushActivity("Giảng viên đã duyệt " + req.studentName + " vào lớp " + req.classCode);
    } else {
      pushNotification(
        "Yêu cầu vào lớp " + req.classCode + " chưa được duyệt",
        "Giảng viên " + req.reviewedBy + " đã từ chối yêu cầu tham gia lớp " + req.classCode + " • " + req.reviewedAt,
        "student-dashboard.html"
      );
      pushActivity("Giảng viên đã từ chối yêu cầu vào lớp " + req.classCode + " của " + req.studentName);
    }

    return { ok: true, request: req, decision: req.status };
  }

  function cancelJoinRequest(requestId, studentId) {
    var requests = load("classJoinRequests");
    if (!Array.isArray(requests)) return { ok: false, message: "Không tìm thấy yêu cầu." };
    var target = requests.find(function (r) {
      return r && r.id === requestId && (!studentId || r.studentId === studentId) && r.status === "pending";
    });
    if (!target) return { ok: false, message: "Không tìm thấy yêu cầu đang chờ duyệt." };
    var next = requests.filter(function (r) { return r && r.id !== requestId; });
    save("classJoinRequests", next);
    pushActivity(target.studentName + " đã hủy yêu cầu tham gia lớp " + target.classCode);
    return { ok: true, request: target };
  }

  window.THPStore = {
    load: load,
    save: save,
    defaults: DEFAULTS,
    nowTime: nowTime,
    nowDateTime: nowDateTime,
    pushNotification: pushNotification,
    getNotificationsForSession: getNotificationsForSession,
    isNotificationRead: isNotificationRead,
    toggleNotificationRead: toggleNotificationRead,
    markAllNotificationsRead: markAllNotificationsRead,
    pushActivity: pushActivity,
    getUnreadCount: getUnreadCount,
    syncUnreadBadges: syncUnreadBadges,
    hasPassedChapter1: hasPassedChapter1,
    hasPassedChapter: hasPassedChapter,
    getChapterTopics: getChapterTopics,
    loadCurriculumForMode: loadCurriculumForMode,
    getCurrentCurriculum: getCurrentCurriculum,
    getCurriculumCache: getCurriculumCache,
    getCurriculumUrl: getCurriculumUrl,
    resolveRootPrefix: resolveRootPrefix,
    exportUserData: exportUserData,
    clearLocalUserData: clearLocalUserData,
    toast: toast,
    esc: esc
  };

  window.addEventListener("thp:modechange", function (e) {
    var nextMode = e && e.detail && e.detail.mode ? e.detail.mode : undefined;
    loadCurriculumForMode(nextMode);
  });

  document.addEventListener("DOMContentLoaded", syncUnreadBadges);
})();
