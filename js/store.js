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
    practices: "thp_practices_v3",
    practiceSteps: "thp_practice_steps_v2",
    submissions: "thp_submissions_v2",
    questions: "thp_question_bank_v3",
    quizAttempts: "thp_quiz_attempts_v2",
    activities: "thp_admin_activities_v2",
    classTeacherMap: "thp_class_teacher_v2",
    classes: "thp_classes_v1",
    lessonOverrides: "thp_lesson_overrides_v1"
  };

  var DEFAULTS = {
    settings: {
      darkMode: true,
      largeFont: false,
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

    lessonOverrides: { overrides: {}, custom: [], deleted: [] },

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
        "id": "TH-AI01",
        "chapterId": "ch1",
        "software": "AI Văn phòng (Word · Excel · PowerPoint)",
        "chapter": "Chương 1 • Tin học văn phòng",
        "title": "Ứng dụng AI trong Word, Excel, PowerPoint kèm Nhật ký kiểm chứng",
        "desc": "Thực hiện quy trình AI Văn phòng tách bạch 3 phần công cụ theo khung CGSE và bắt buộc ẩn danh PII ở Bước 1: Phần A (Excel + Ẩn danh PII gỡ lỗi công thức & kiểm thử mốc biên), Phần B (Word MoM & Action Items không ảo giác), Phần C (PowerPoint 6 Slide Action Titles khớp 100% số liệu) kèm Nhật ký kiểm chứng con người.",
        "classCode": "CSE122.01",
        "due": "30/11/2026 • 23:59 (GMT+7)",
        "status": "published",
        "steps": [
          {
            "type": "Bước 1",
            "text": ""
          },
          {
            "type": "Bước 2",
            "text": ""
          },
          {
            "type": "Bước 3",
            "text": ""
          },
          {
            "type": "Bước 4",
            "text": ""
          },
          {
            "type": "Bước 5",
            "text": ""
          }
        ]
      },
      {
        "id": "TH-E01",
        "chapterId": "ch1",
        "software": "Excel",
        "chapter": "Chương 1 • Tin học văn phòng",
        "title": "Lập bảng điểm và thống kê kết quả học tập",
        "desc": "Xây dựng Bảng điểm sát hạch khóa lặn 12 học viên: tính điểm tổng kết bằng địa chỉ tuyệt đối $D$3:$F$3 và ROUND, bắt điểm liệt bằng IF + AND + MIN, phân hạng chứng chỉ 4 mức rõ ràng, xét học bổng và thống kê bằng COUNTIF.",
        "classCode": "CSE122.01",
        "due": "30/11/2026 • 23:59 (GMT+7)",
        "status": "published",
        "steps": [
          {
            "type": "Bước 1",
            "text": ""
          },
          {
            "type": "Bước 2",
            "text": ""
          },
          {
            "type": "Bước 3",
            "text": ""
          },
          {
            "type": "Bước 4",
            "text": ""
          },
          {
            "type": "Bước 5",
            "text": ""
          }
        ]
      },
      {
        "id": "TH-E02",
        "chapterId": "ch1",
        "software": "Excel",
        "chapter": "Chương 1 • Tin học văn phòng",
        "title": "Phân tích dữ liệu khảo sát với VLOOKUP và Pivot Table",
        "desc": "Hoàn thiện nhật ký 16 chuyến quan trắc bằng VLOOKUP + LEFT + IFERROR, tính phụ phí lặn sâu và doanh thu bằng IF, tổng hợp bằng Pivot Table + Slicer (Average cho nhiệt độ, độ mặn) và vẽ Combo Chart có Secondary Axis.",
        "classCode": "CSE122.01",
        "due": "30/11/2026 • 23:59 (GMT+7)",
        "status": "published",
        "steps": [
          {
            "type": "Bước 1",
            "text": ""
          },
          {
            "type": "Bước 2",
            "text": ""
          },
          {
            "type": "Bước 3",
            "text": ""
          },
          {
            "type": "Bước 4",
            "text": ""
          },
          {
            "type": "Bước 5",
            "text": ""
          }
        ]
      },
      {
        "id": "TH-E03",
        "chapterId": "ch1",
        "software": "Excel",
        "chapter": "Chương 1 • Tin học văn phòng",
        "title": "Làm sạch dữ liệu ERP, thiết lập Data Validation và lọc động XLOOKUP/FILTER",
        "desc": "Làm sạch 14 dòng nhật ký thiết bị quan trắc bẩn (xóa trùng lặp, tách cột Text to Columns, TRIM/CLEAN/PROPER/UPPER/SUBSTITUTE/VALUE), chuyển Excel Table, thiết lập Data Validation + Protect Sheet khóa công thức và xây dựng bảng tra cứu mảng động XLOOKUP, UNIQUE, FILTER, SORT.",
        "classCode": "CSE122.01",
        "due": "30/11/2026 • 23:59 (GMT+7)",
        "status": "published",
        "steps": [
          {
            "type": "Bước 1",
            "text": ""
          },
          {
            "type": "Bước 2",
            "text": ""
          },
          {
            "type": "Bước 3",
            "text": ""
          },
          {
            "type": "Bước 4",
            "text": ""
          },
          {
            "type": "Bước 5",
            "text": ""
          }
        ]
      },
      {
        "id": "TH-E04",
        "chapterId": "ch1",
        "software": "Excel",
        "chapter": "Chương 1 • Tin học văn phòng",
        "title": "Gộp dữ liệu Power Query, dựng Dashboard KPI 1 trang và chuẩn hóa in ấn",
        "desc": "Xây dựng đường ống Power Query gộp tự động thư mục CSV tháng từ các trạm biển (Combine Files) và xoay bảng định mức ngang (Unpivot), dựng Dashboard KPI 1 trang 3 tầng nối đồng bộ bằng Slicer + Timeline + Report Connections, kiểm thử 1-click Refresh All, thiết lập Print Titles và kiểm toán an toàn Macro (.xlsm).",
        "classCode": "CSE122.01",
        "due": "30/11/2026 • 23:59 (GMT+7)",
        "status": "published",
        "steps": [
          {
            "type": "Bước 1",
            "text": ""
          },
          {
            "type": "Bước 2",
            "text": ""
          },
          {
            "type": "Bước 3",
            "text": ""
          },
          {
            "type": "Bước 4",
            "text": ""
          },
          {
            "type": "Bước 5",
            "text": ""
          }
        ]
      },
      {
        "id": "TH-P01",
        "chapterId": "ch1",
        "software": "PowerPoint",
        "chapter": "Chương 1 • Tin học văn phòng",
        "title": "Xây dựng bộ Slide bảo vệ dự án với Slide Master",
        "desc": "Thiết kế bộ Slide 8 trang 16:9 bảo vệ dự án 'Bản đồ số Hệ sinh thái Tầng Mặt Trời' bằng Slide Master, thẻ chỉ số lớn, SmartArt, biểu đồ từ TH-E02, chuyển cảnh Morph, Speaker Notes và Embed Fonts.",
        "classCode": "CSE122.01",
        "due": "30/11/2026 • 23:59 (GMT+7)",
        "status": "published",
        "steps": [
          {
            "type": "Bước 1",
            "text": ""
          },
          {
            "type": "Bước 2",
            "text": ""
          },
          {
            "type": "Bước 3",
            "text": ""
          },
          {
            "type": "Bước 4",
            "text": ""
          },
          {
            "type": "Bước 5",
            "text": ""
          }
        ]
      },
      {
        "id": "TH-W01",
        "chapterId": "ch1",
        "software": "Word",
        "chapter": "Chương 1 • Tin học văn phòng",
        "title": "Soạn thảo và chuẩn hóa văn bản hành chính",
        "desc": "Chuẩn hóa bản nháp Thông báo tuyển thành viên Đoàn Thám hiểm CSE122 theo Nghị định 30/2020/NĐ-CP: khổ A4, lề chuẩn, Quốc hiệu bằng bảng ẩn viền, định dạng đoạn và Phiếu đăng ký dùng Right Tab + Leader.",
        "classCode": "CSE122.01",
        "due": "30/11/2026 • 23:59 (GMT+7)",
        "status": "published",
        "steps": [
          {
            "type": "Bước 1",
            "text": ""
          },
          {
            "type": "Bước 2",
            "text": ""
          },
          {
            "type": "Bước 3",
            "text": ""
          },
          {
            "type": "Bước 4",
            "text": ""
          },
          {
            "type": "Bước 5",
            "text": ""
          }
        ]
      },
      {
        "id": "TH-W02",
        "chapterId": "ch1",
        "software": "Word",
        "chapter": "Chương 1 • Tin học văn phòng",
        "title": "Thiết kế biểu mẫu và lịch trình bằng bảng biểu",
        "desc": "Dựng Bảng Lịch trình 12 ca lặn khảo sát rạn san hô trên khổ A4 ngang từ văn bản thô bằng Convert Text to Table, tiêu đề 2 tầng gộp ô, căn 9 hướng và tự động lặp tiêu đề qua trang 2.",
        "classCode": "CSE122.01",
        "due": "30/11/2026 • 23:59 (GMT+7)",
        "status": "published",
        "steps": [
          {
            "type": "Bước 1",
            "text": ""
          },
          {
            "type": "Bước 2",
            "text": ""
          },
          {
            "type": "Bước 3",
            "text": ""
          },
          {
            "type": "Bước 4",
            "text": ""
          },
          {
            "type": "Bước 5",
            "text": ""
          }
        ]
      },
      {
        "id": "TH-W03",
        "chapterId": "ch1",
        "software": "Word",
        "chapter": "Chương 1 • Tin học văn phòng",
        "title": "Dàn trang báo cáo và tạo mục lục tự động",
        "desc": "Dàn trang Báo cáo Đa dạng sinh học biển nông thành 3 Section: Bìa không số, Lời mở đầu & Mục lục đánh số La Mã, nội dung đánh số Ả Rập từ 1, kèm Heading Styles, Multilevel List và Mục lục tự động 3 cấp.",
        "classCode": "CSE122.01",
        "due": "30/11/2026 • 23:59 (GMT+7)",
        "status": "published",
        "steps": [
          {
            "type": "Bước 1",
            "text": ""
          },
          {
            "type": "Bước 2",
            "text": ""
          },
          {
            "type": "Bước 3",
            "text": ""
          },
          {
            "type": "Bước 4",
            "text": ""
          },
          {
            "type": "Bước 5",
            "text": ""
          }
        ]
      },
      {
        "id": "TH-W04",
        "chapterId": "ch1",
        "software": "Word & Excel",
        "chapter": "Chương 1 • Tin học văn phòng",
        "title": "Trộn thư mời và giấy chứng nhận hàng loạt",
        "desc": "Kết hợp Excel (10 bản ghi Thợ lặn) với Word Mail Merge để xuất 10 Thư mời & Thẻ Thợ Lặn Đại dương số: tự đổi Anh/Chị bằng If...Then...Else, chuẩn hóa ngày, tiền, chữ IN HOA bằng Switches Alt+F9 và kiểm tra bằng Preview Results.",
        "classCode": "CSE122.01",
        "due": "30/11/2026 • 23:59 (GMT+7)",
        "status": "published",
        "steps": [
          {
            "type": "Bước 1",
            "text": ""
          },
          {
            "type": "Bước 2",
            "text": ""
          },
          {
            "type": "Bước 3",
            "text": ""
          },
          {
            "type": "Bước 4",
            "text": ""
          },
          {
            "type": "Bước 5",
            "text": ""
          }
        ]
      },
      {
        "id": "TH-W05",
        "chapterId": "ch1",
        "software": "Word & PDF",
        "chapter": "Chương 1 • Tin học văn phòng",
        "title": "Cộng tác rà soát hợp đồng, thiết kế biểu mẫu khóa và xuất PDF sạch",
        "desc": "Dùng Review → Compare phát hiện 3 sửa đổi ngầm trong dự thảo thỏa thuận thuê thiết bị quan trắc biển, phản biện bằng Track Changes & Comments, tẩy sạch dấu vết bằng Document Inspector, xuất PDF có Bookmarks từ Heading và thiết kế biểu mẫu xuất bến Content Controls khóa bằng Restrict Editing (Filling in forms).",
        "classCode": "CSE122.01",
        "due": "30/11/2026 • 23:59 (GMT+7)",
        "status": "published",
        "steps": [
          {
            "type": "Bước 1",
            "text": ""
          },
          {
            "type": "Bước 2",
            "text": ""
          },
          {
            "type": "Bước 3",
            "text": ""
          },
          {
            "type": "Bước 4",
            "text": ""
          },
          {
            "type": "Bước 5",
            "text": ""
          }
        ]
      },
      {
        "id": "TH-OS01",
        "chapterId": "ch2",
        "software": "Windows Settings / Task Manager / Activity Monitor",
        "chapter": "Chương 2 • Hệ điều hành & Máy tính",
        "title": "Khảo sát cấu hình phần cứng và giám sát tiến trình",
        "desc": "Thu thập đầy đủ thông số OS/Firmware, CPU (Cores/Threads/L1-L3 Cache), RAM và ổ đĩa của máy tính trạm Tầng Ánh Sáng Yếu, đối chiếu chênh lệch GB vs GiB, quy đổi cơ số 450 sang BIN/HEX và giám sát an toàn Top 3 tiến trình kèm mã PID.",
        "classCode": "CSE122.01",
        "due": "30/11/2026 • 23:59 (GMT+7)",
        "status": "published",
        "steps": [
          {
            "type": "Bước 1",
            "text": ""
          },
          {
            "type": "Bước 2",
            "text": ""
          },
          {
            "type": "Bước 3",
            "text": ""
          },
          {
            "type": "Bước 4",
            "text": ""
          }
        ]
      },
      {
        "id": "TH-OS02",
        "chapterId": "ch2",
        "software": "File Explorer / Finder / 7-Zip",
        "chapter": "Chương 2 • Hệ điều hành & Máy tính",
        "title": "Tổ chức cây thư mục và quản lý tệp tin khoa học",
        "desc": "Bật hiển thị đuôi tệp để phát hiện và loại bỏ tệp giả mạo đuôi kép (.pdf.bat), xây dựng cây thư mục phân cấp 4 nhánh chuẩn hóa không dấu gạch ngang (kebab-case) theo ngày ISO-8601, lập bảng đường dẫn tương đối và đóng gói .zip.",
        "classCode": "CSE122.01",
        "due": "30/11/2026 • 23:59 (GMT+7)",
        "status": "published",
        "steps": [
          {
            "type": "Bước 1",
            "text": ""
          },
          {
            "type": "Bước 2",
            "text": ""
          },
          {
            "type": "Bước 3",
            "text": ""
          },
          {
            "type": "Bước 4",
            "text": ""
          }
        ]
      },
      {
        "id": "TH-OS03",
        "chapterId": "ch2",
        "software": "PowerShell / Terminal (Bash)",
        "chapter": "Chương 2 • Hệ điều hành & Máy tính",
        "title": "Tự động hóa thao tác tệp tin bằng dòng lệnh (CLI)",
        "desc": "Điều hướng thư mục, khởi tạo hàng loạt phân khu lưu trữ, phân loại tệp bằng ký tự đại diện wildcard (*), lọc cảnh báo bằng đường ống pipe (|), xuất báo cáo bằng chuyển hướng (> / >>) hoàn toàn trên PowerShell/Terminal và nén nộp .zip.",
        "classCode": "CSE122.01",
        "due": "30/11/2026 • 23:59 (GMT+7)",
        "status": "published",
        "steps": [
          {
            "type": "Bước 1",
            "text": ""
          },
          {
            "type": "Bước 2",
            "text": ""
          },
          {
            "type": "Bước 3",
            "text": ""
          },
          {
            "type": "Bước 4",
            "text": ""
          }
        ]
      },
      {
        "id": "TH-NET01",
        "chapterId": "ch3",
        "software": "Command Prompt / PowerShell / Terminal (ipconfig, ping, nslookup, tracert)",
        "chapter": "Chương 3 • Mạng máy tính & Internet",
        "title": "Khám phá cấu hình IP và chẩn đoán đường truyền mạng",
        "desc": "Đóng vai Kỹ sư Thông tin Hải dương trực ca tại trạm nghiên cứu ngầm Abyss-03 (2.200m), sinh viên sử dụng bộ lệnh ipconfig /all, ping, nslookup và tracert để thu thập hồ sơ card mạng nội bộ, đo độ trễ 4 cự ly, đối chiếu phân giải DNS và vẽ lộ trình qua các chặng Router trung gian ra tuyến cáp quang biển quốc tế.",
        "classCode": "CSE122.01",
        "due": "30/11/2026 • 23:59 (GMT+7)",
        "status": "published",
        "steps": [
          {
            "type": "Bước 1",
            "text": ""
          },
          {
            "type": "Bước 2",
            "text": ""
          },
          {
            "type": "Bước 3",
            "text": ""
          },
          {
            "type": "Bước 4",
            "text": ""
          }
        ]
      },
      {
        "id": "TH-NET02",
        "chapterId": "ch3",
        "software": "Google Chrome hoặc Microsoft Edge DevTools (F12 – Thẻ Network & Certificate Viewer)",
        "chapter": "Chương 3 • Mạng máy tính & Internet",
        "title": "Quan sát HTTP Request & Response với trình duyệt DevTools",
        "desc": "Ở độ sâu 3.200m của Tầng Vực Tối, sinh viên mở 'hộp đen giao thức' Chrome/Edge DevTools (thẻ Network) để giải phẫu gói tin HTTP/HTTPS chuẩn tại example.com, bắt chuỗi chuyển hướng 301/307 và mã lỗi 404, phân tích biểu đồ thác nước Waterfall và kiểm định chứng chỉ số TLS trên Wikipedia.",
        "classCode": "CSE122.01",
        "due": "30/11/2026 • 23:59 (GMT+7)",
        "status": "published",
        "steps": [
          {
            "type": "Bước 1",
            "text": ""
          },
          {
            "type": "Bước 2",
            "text": ""
          },
          {
            "type": "Bước 3",
            "text": ""
          },
          {
            "type": "Bước 4",
            "text": ""
          }
        ]
      },
      {
        "id": "TH-NET03",
        "chapterId": "ch3",
        "software": "Google Search, Google Scholar & Google Drive (hoặc Microsoft OneDrive)",
        "chapter": "Chương 3 • Mạng máy tính & Internet",
        "title": "Tìm kiếm học thuật nâng cao và tổ chức không gian đám mây",
        "desc": "Chạm mốc 4.000m đáy Tầng Vực Tối, sinh viên rèn kỹ năng dùng toán tử tìm kiếm nâng cao (Search Operators) và Google Scholar để thu thập học liệu chính thống có trích dẫn chuẩn APA, đồng thời xây dựng cây thư mục dự án trên Cloud với ma trận phân quyền tối thiểu Viewer/Commenter/Editor và kiểm soát Version History.",
        "classCode": "CSE122.01",
        "due": "30/11/2026 • 23:59 (GMT+7)",
        "status": "published",
        "steps": [
          {
            "type": "Bước 1",
            "text": ""
          },
          {
            "type": "Bước 2",
            "text": ""
          },
          {
            "type": "Bước 3",
            "text": ""
          },
          {
            "type": "Bước 4",
            "text": ""
          }
        ]
      },
      {
        "id": "TH-NET04",
        "chapterId": "ch3",
        "software": "Gmail / Outlook, Google Calendar / Microsoft Teams, Trello / Planner, Google Forms & Sheets",
        "chapter": "Chương 3 • Mạng máy tính & Internet",
        "title": "Giao tiếp Email chuẩn BLUF, Điều phối họp trực tuyến và Vận hành không gian số",
        "desc": "Tại trạm 4.000m cuối Tầng Vực Tối, sinh viên đóng vai Điều phối viên Công sở Số soạn 2 email công việc chuẩn BLUF xử lý đúng To/CC/BCC cùng cấu hình Filter/Rule, Schedule Send và Out-of-Office; lập Meeting Agenda 30 phút, checklist chia sẻ 1 cửa sổ an toàn và Biên bản họp MoM Action Items kèm kiểm chứng đầu ra AI; đồng thời dựng bảng Kanban 3 cột và luồng tự động hóa Forms-to-Sheet.",
        "classCode": "CSE122.01",
        "due": "30/11/2026 • 23:59 (GMT+7)",
        "status": "published",
        "steps": [
          {
            "type": "Bước 1",
            "text": ""
          },
          {
            "type": "Bước 2",
            "text": ""
          },
          {
            "type": "Bước 3",
            "text": ""
          },
          {
            "type": "Bước 4",
            "text": ""
          }
        ]
      },
      {
        "id": "TH-SEC01",
        "chapterId": "ch4",
        "software": "Bitwarden / KeePassXC & Authenticator App (TOTP)",
        "chapter": "Chương 4 • An toàn & Bảo mật",
        "title": "Thiết lập lá chắn tài khoản với trình quản lý mật khẩu và 2FA",
        "desc": "Kiểm toán rò rỉ email, thiết kế Master Passphrase an toàn, thiết lập kho mật khẩu bằng Bitwarden/KeePassXC, kích hoạt xác thực 2 yếu tố TOTP và phương án lưu Recovery Codes an toàn (che mờ thông tin nhạy cảm khi nộp minh chứng).",
        "classCode": "CSE122.01",
        "due": "30/11/2026 • 23:59 (GMT+7)",
        "status": "published",
        "steps": [
          {
            "type": "Bước 1",
            "text": ""
          },
          {
            "type": "Bước 2",
            "text": ""
          },
          {
            "type": "Bước 3",
            "text": ""
          },
          {
            "type": "Bước 4",
            "text": ""
          },
          {
            "type": "Bước 5",
            "text": ""
          }
        ]
      },
      {
        "id": "TH-SEC02",
        "chapterId": "ch4",
        "software": "Trình duyệt / Bảng tính / Google Drive hoặc OneDrive",
        "chapter": "Chương 4 • An toàn & Bảo mật",
        "title": "Phân tích tình huống Phishing và lập kế hoạch sao lưu 3-2-1",
        "desc": "Giám định kỹ thuật 5 mẫu Email/SMS/QR tình huống để bóc trần Typosquatting, Subdomain Spoofing và kỹ nghệ xã hội, đồng thời xây dựng và diễn tập khôi phục phương án sao lưu 3-2-1 kháng Ransomware cho dữ liệu học kỳ.",
        "classCode": "CSE122.01",
        "due": "30/11/2026 • 23:59 (GMT+7)",
        "status": "published",
        "steps": [
          {
            "type": "Bước 1",
            "text": ""
          },
          {
            "type": "Bước 2",
            "text": ""
          },
          {
            "type": "Bước 3",
            "text": ""
          },
          {
            "type": "Bước 4",
            "text": ""
          }
        ]
      },
      {
        "id": "TH-SEC03",
        "chapterId": "ch4",
        "software": "Excel / Google Sheets, Trình soạn thảo Markdown/Word & Khung Nghị định 13/2023/NĐ-CP",
        "chapter": "Chương 4 • An toàn & Bảo mật",
        "title": "Phân loại dữ liệu doanh nghiệp, Ẩn danh PII trước khi dùng AI và Kiểm tra an toàn Shadow AI / Macro",
        "desc": "Ở độ sâu 6.000m Tầng Vực Sâu, sinh viên đóng vai Chuyên viên Kiểm toán An toàn Dữ liệu AI phân loại 10 tài liệu doanh nghiệp vào 4 cấp độ nhạy cảm gắn với Nghị định 13/2023/NĐ-CP, ẩn danh hoàn toàn tập dữ liệu nhân sự/bảng lương trước khi viết Prompt CGSE phân tích, và xây dựng bộ Checklist 12 tiêu chí phòng vệ Shadow AI, Prompt Injection, Macro .xlsm và kiểm toán OOD ROV AURA-05.",
        "classCode": "CSE122.01",
        "due": "30/11/2026 • 23:59 (GMT+7)",
        "status": "published",
        "steps": [
          {
            "type": "Bước 1",
            "text": ""
          },
          {
            "type": "Bước 2",
            "text": ""
          },
          {
            "type": "Bước 3",
            "text": ""
          },
          {
            "type": "Bước 4",
            "text": ""
          }
        ]
      },
      {
        "id": "TH-ALG01",
        "chapterId": "ch5",
        "software": "draw.io / Mermaid / Python",
        "chapter": "Chương 5 • Tư duy thuật toán",
        "title": "Phân tích Input–Output và vẽ lưu đồ thuật toán thực tế",
        "desc": "Lập bảng IPO, viết giả mã và vẽ lưu đồ khối chuẩn ISO 5807 cho 3 mô-đun an toàn tàu lặn Hadal Explorer ở 7.800m: tính thời gian oxy dự trữ, khóa liên động khoang mẫu và cảnh báo áp suất 4 mức.",
        "classCode": "CSE122.01",
        "due": "30/11/2026 • 23:59 (GMT+7)",
        "status": "published",
        "steps": [
          {
            "type": "Bước 1",
            "text": ""
          },
          {
            "type": "Bước 2",
            "text": ""
          },
          {
            "type": "Bước 3",
            "text": ""
          },
          {
            "type": "Bước 4",
            "text": ""
          }
        ]
      },
      {
        "id": "TH-ALG02",
        "chapterId": "ch5",
        "software": "draw.io / Mermaid / Python",
        "chapter": "Chương 5 • Tư duy thuật toán",
        "title": "Mô phỏng cấu trúc rẽ nhánh, vòng lặp và lập bảng vết",
        "desc": "Lập Bảng vết (Trace Table) từng bước cho bộ lọc tín hiệu địa chấn rãnh sâu 9.500m, giải thích lỗi vòng lặp vô hạn và cài đặt chương trình Python thống kê tổng, trung bình, cực đại đầu tiên và đếm mức cảnh báo.",
        "classCode": "CSE122.01",
        "due": "30/11/2026 • 23:59 (GMT+7)",
        "status": "published",
        "steps": [
          {
            "type": "Bước 1",
            "text": ""
          },
          {
            "type": "Bước 2",
            "text": ""
          },
          {
            "type": "Bước 3",
            "text": ""
          },
          {
            "type": "Bước 4",
            "text": ""
          }
        ]
      },
      {
        "id": "TH-ALG03",
        "chapterId": "ch5",
        "software": "draw.io / Mermaid / Python",
        "chapter": "Chương 5 • Tư duy thuật toán",
        "title": "Thiết kế và kiểm thử thuật toán tìm kiếm & sắp xếp",
        "desc": "Mô phỏng Selection Sort trên 7 mẫu trầm tích Challenger Deep 11.000m, lập bảng vết Binary Search, thiết kế 6 Test Cases 3 lớp bắt lỗi Off-by-one và sửa hàm chuẩn kèm kiểm thử hồi quy.",
        "classCode": "CSE122.01",
        "due": "30/11/2026 • 23:59 (GMT+7)",
        "status": "published",
        "steps": [
          {
            "type": "Bước 1",
            "text": ""
          },
          {
            "type": "Bước 2",
            "text": ""
          },
          {
            "type": "Bước 3",
            "text": ""
          },
          {
            "type": "Bước 4",
            "text": ""
          }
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
      "cse122-02": { className: "CSE122.02", teacherId: "ha-tran", teacherName: "Trần Thu Hà", teacherEmail: "ha.tran@example.com" }
    },

    classes: [
      { id: "cls-01", code: "CSE122.01", joinCode: "THP-01", name: "Tin học đại cương", schedule: "Thứ 2 • Tiết 1–3", room: "P.302-C5", term: "HK1 2026–2027", status: "active" },
      { id: "cls-02", code: "CSE122.02", joinCode: "THP-02", name: "Tin học đại cương", schedule: "Thứ 4 • Tiết 4–6", room: "P.205-C5", term: "HK1 2026–2027", status: "active" },
      { id: "cls-03", code: "CSE122.03", joinCode: "THP-03", name: "Tin học đại cương", schedule: "Thứ 5 • Tiết 7–9", room: "Lab 02-A2", term: "HK1 2026–2027", status: "active" },
      { id: "cls-04", code: "CSE122.04", joinCode: "THP-04", name: "Tin học đại cương", schedule: "Thứ 6 • Tiết 1–3", room: "Lab 04-A2", term: "HK2 2025–2026", status: "archived" }
    ]
  };

  function clone(val) {
    return JSON.parse(JSON.stringify(val));
  }

  function load(name) {
    var key = KEYS[name];
    if (!key) return null;
    try {
      var raw = localStorage.getItem(key);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed !== null && parsed !== undefined) return parsed;
      }
    } catch (e) {}
    var def = clone(DEFAULTS[name]);
    save(name, def);
    return def;
  }

  function save(name, value) {
    var key = KEYS[name];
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

  function getLessonOverrides() {
    var raw = load("lessonOverrides");
    if (!raw || typeof raw !== "object") {
      return { overrides: {}, custom: [], deleted: [] };
    }
    return {
      overrides: (raw.overrides && typeof raw.overrides === "object") ? raw.overrides : {},
      custom: Array.isArray(raw.custom) ? raw.custom : [],
      deleted: Array.isArray(raw.deleted) ? raw.deleted : []
    };
  }

  function invalidateCurriculumCache() {
    _curriculumCache = {};
    _curriculumPromises = {};
    _currentCurriculum = null;
  }

  function saveLessonOverrides(data) {
    var clean = {
      overrides: (data && data.overrides && typeof data.overrides === "object") ? data.overrides : {},
      custom: (data && Array.isArray(data.custom)) ? data.custom : [],
      deleted: (data && Array.isArray(data.deleted)) ? data.deleted : []
    };
    save("lessonOverrides", clean);
    invalidateCurriculumCache();
    try {
      window.dispatchEvent(new CustomEvent("thp:lessonsupdated", { detail: clean }));
    } catch (e) {}
    return clean;
  }

  function applyLessonOverrides(baseLessons) {
    var list = Array.isArray(baseLessons) ? baseLessons.slice() : [];
    var store = getLessonOverrides();
    var deletedSet = {};
    store.deleted.forEach(function (id) { deletedSet[id] = true; });

    var merged = [];
    var seenIds = {};
    list.forEach(function (lesson) {
      if (!lesson || !lesson.id || deletedSet[lesson.id]) return;
      var ov = store.overrides[lesson.id];
      var item = ov ? Object.assign({}, lesson, ov, { id: lesson.id, _isModified: true }) : Object.assign({}, lesson);
      if (ov && ov.rememberNote && typeof ov.rememberNote === "object") {
        item.rememberNote = Object.assign({}, lesson.rememberNote || {}, ov.rememberNote);
      }
      merged.push(item);
      seenIds[item.id] = true;
    });

    store.custom.forEach(function (cLesson) {
      if (!cLesson || !cLesson.id || deletedSet[cLesson.id] || seenIds[cLesson.id]) return;
      merged.push(Object.assign({}, cLesson, { _isCustom: true }));
      seenIds[cLesson.id] = true;
    });

    return merged;
  }

  function saveLessonEdit(lessonData) {
    if (!lessonData || !lessonData.id) return null;
    var store = getLessonOverrides();
    var id = String(lessonData.id);
    var customIdx = store.custom.findIndex(function (l) { return l && l.id === id; });
    var updated = Object.assign({}, lessonData, {
      id: id,
      updatedAt: new Date().toISOString()
    });
    if (customIdx !== -1) {
      store.custom[customIdx] = Object.assign({}, store.custom[customIdx], updated, { _isCustom: true });
    } else {
      store.overrides[id] = Object.assign({}, store.overrides[id] || {}, updated, { _isModified: true });
    }
    store.deleted = store.deleted.filter(function (d) { return d !== id; });
    saveLessonOverrides(store);

    // Sync legacy ch1 lessons array if matching id exists
    var legacy = load("lessons");
    if (Array.isArray(legacy)) {
      var lIdx = legacy.findIndex(function (l) { return l && l.id === id; });
      if (lIdx !== -1) {
        legacy[lIdx] = Object.assign({}, legacy[lIdx], {
          title: updated.title || legacy[lIdx].title,
          shortDesc: updated.summary || updated.shortDesc || legacy[lIdx].shortDesc,
          intro: updated.summary || updated.intro || legacy[lIdx].intro,
          status: updated.status || legacy[lIdx].status,
          badge: updated.badge || legacy[lIdx].badge,
          contentHtml: updated.contentHtml !== undefined ? updated.contentHtml : legacy[lIdx].contentHtml,
          note: (updated.rememberNote && updated.rememberNote.text) || updated.note || legacy[lIdx].note
        });
        save("lessons", legacy);
      }
    }
    return updated;
  }

  function createCustomLesson(lessonData) {
    var store = getLessonOverrides();
    var chId = (lessonData && lessonData.chapterId) || "ch1";
    var id = (lessonData && lessonData.id) || (chId + "-custom-" + Date.now());
    var newLesson = Object.assign({
      id: id,
      chapterId: chId,
      order: Number(lessonData && lessonData.order) || 99,
      num: String(lessonData && lessonData.num || "99").padStart(2, "0"),
      title: "Bài giảng mới",
      shortTitle: "Bài giảng mới",
      summary: "",
      shortDesc: "",
      status: "draft",
      badge: "Bài giảng",
      readingTime: "10 phút",
      duration: "10:00",
      rememberNote: { title: "Ghi nhớ nhanh", text: "" },
      note: "",
      contentHtml: "<h2>Nội dung bài học</h2><p>Nhập nội dung bài giảng tại đây...</p>",
      _isCustom: true,
      updatedAt: new Date().toISOString()
    }, lessonData || {}, { id: id, _isCustom: true });
    store.custom.push(newLesson);
    store.deleted = store.deleted.filter(function (d) { return d !== id; });
    saveLessonOverrides(store);
    return newLesson;
  }

  function deleteLessonById(lessonId) {
    if (!lessonId) return false;
    var id = String(lessonId);
    var store = getLessonOverrides();
    var wasCustom = store.custom.some(function (l) { return l && l.id === id; });
    store.custom = store.custom.filter(function (l) { return !l || l.id !== id; });
    delete store.overrides[id];
    if (!wasCustom && store.deleted.indexOf(id) === -1) {
      store.deleted.push(id);
    }
    saveLessonOverrides(store);
    return true;
  }

  function resetLessonEdit(lessonId) {
    if (!lessonId) return false;
    var id = String(lessonId);
    var store = getLessonOverrides();
    delete store.overrides[id];
    store.deleted = store.deleted.filter(function (d) { return d !== id; });
    saveLessonOverrides(store);
    return true;
  }

  function normalizeCurriculumPayload(raw, mode, sourceUrl, isFallback) {
    var m = normalizeCurriculumMode(mode);
    var data = raw && typeof raw === "object" ? raw : {};
    return {
      mode: m,
      course: data.course || { code: "CSE122", name: "Tin học đại cương", edition: m === "ocean" ? "ocean-themed" : "standard" },
      chapters: Array.isArray(data.chapters) ? data.chapters : [],
      lessons: applyLessonOverrides(Array.isArray(data.lessons) ? data.lessons : []),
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

  /* ---------- Per-practice required file formats & IndexedDB file store ---------- */
  var PRACTICE_FILE_SPECS = {
    "TH-W01": { exts: [".docx"], desc: "Tệp văn bản Microsoft Word (.docx)" },
    "TH-W02": { exts: [".docx"], desc: "Tệp văn bản Microsoft Word (.docx)" },
    "TH-W03": { exts: [".docx"], desc: "Tệp văn bản Microsoft Word (.docx)" },
    "TH-W04": { exts: [".zip", ".docx", ".xlsx"], desc: "Gói trộn thư (.zip) hoặc tệp Word/Excel (.docx, .xlsx)" },
    "TH-W05": { exts: [".zip", ".pdf", ".docx"], desc: "Gói hợp đồng (.zip) hoặc tệp PDF/Word (.pdf, .docx)" },
    "TH-E01": { exts: [".xlsx"], desc: "Bảng tính Microsoft Excel (.xlsx)" },
    "TH-E02": { exts: [".xlsx"], desc: "Bảng tính Microsoft Excel (.xlsx)" },
    "TH-E03": { exts: [".xlsx"], desc: "Bảng tính Microsoft Excel (.xlsx)" },
    "TH-E04": { exts: [".zip", ".xlsx"], desc: "Gói Power Query (.zip) hoặc tệp Excel (.xlsx)" },
    "TH-P01": { exts: [".pptx"], desc: "Bài trình chiếu PowerPoint (.pptx)" },
    "TH-AI01": { exts: [".zip", ".docx", ".xlsx"], desc: "Gói hồ sơ AI (.zip) hoặc tệp .docx / .xlsx" },
    "TH-OS01": { exts: [".zip", ".pdf", ".md", ".txt"], desc: "Gói minh chứng Hệ điều hành (.zip, .pdf, .md, .txt)" },
    "TH-OS02": { exts: [".zip", ".pdf", ".md", ".txt"], desc: "Gói cây thư mục & minh chứng (.zip, .pdf, .md, .txt)" },
    "TH-OS03": { exts: [".zip", ".pdf", ".md", ".txt"], desc: "Gói lệnh CLI & báo cáo (.zip, .pdf, .md, .txt)" },
    "TH-NET01": { exts: [".pdf", ".md"], desc: "Báo cáo chẩn đoán mạng (.pdf hoặc .md)" },
    "TH-NET02": { exts: [".pdf", ".md"], desc: "Báo cáo DevTools HTTP/HTTPS (.pdf hoặc .md)" },
    "TH-NET03": { exts: [".pdf", ".md"], desc: "Báo cáo tìm kiếm & Cloud (.pdf hoặc .md)" },
    "TH-NET04": { exts: [".pdf", ".md"], desc: "Báo cáo công sở số (.pdf hoặc .md)" },
    "TH-SEC01": { exts: [".pdf", ".docx", ".md"], desc: "Báo cáo kiểm toán mật khẩu & 2FA (.pdf, .docx, .md)" },
    "TH-SEC02": { exts: [".pdf", ".docx", ".xlsx", ".md"], desc: "Biên bản Phishing & sao lưu 3-2-1 (.pdf, .docx, .xlsx, .md)" },
    "TH-SEC03": { exts: [".pdf", ".docx", ".xlsx", ".md"], desc: "Báo cáo phân loại dữ liệu & PII (.pdf, .docx, .xlsx, .md)" },
    "TH-ALG01": { exts: [".py", ".pdf", ".md", ".txt", ".zip"], desc: "Báo cáo lưu đồ / mã nguồn (.py, .pdf, .md, .txt, .zip)" },
    "TH-ALG02": { exts: [".py", ".pdf", ".md", ".txt", ".zip"], desc: "Mã nguồn Python / Bảng vết (.py, .pdf, .md, .txt, .zip)" },
    "TH-ALG03": { exts: [".py", ".pdf", ".md", ".txt", ".zip"], desc: "Mã nguồn Python / Test Cases (.py, .pdf, .md, .txt, .zip)" }
  };

  function getPracticeFileSpec(practiceOrId) {
    var id = "";
    var sw = "";
    var deliv = "";
    if (typeof practiceOrId === "string") {
      id = practiceOrId.trim().toUpperCase();
    } else if (practiceOrId && typeof practiceOrId === "object") {
      id = String(practiceOrId.id || practiceOrId.practiceId || "").trim().toUpperCase();
      sw = String(practiceOrId.software || practiceOrId.shortSoftware || "").toLowerCase();
      deliv = String(practiceOrId.deliverable || "").toLowerCase();
    }
    var base = PRACTICE_FILE_SPECS[id];
    if (!base) {
      var found = [];
      [".docx", ".xlsx", ".pptx", ".pdf", ".zip", ".py", ".md", ".txt"].forEach(function (ext) {
        if (deliv.indexOf(ext) !== -1) found.push(ext);
      });
      if (!found.length) {
        if (/excel|sheet|calc/.test(sw) || /^TH-E/.test(id)) found = [".xlsx"];
        else if (/word|writer/.test(sw) || /^TH-W/.test(id)) found = [".docx"];
        else if (/powerpoint|slide|ppt/.test(sw) || /^TH-P/.test(id)) found = [".pptx"];
        else if (/python|thuật toán|alg/.test(sw) || /^TH-ALG/.test(id)) found = [".py", ".pdf", ".md", ".txt"];
        else if (/^TH-NET/.test(id)) found = [".pdf", ".md"];
        else if (/^TH-OS/.test(id)) found = [".zip", ".pdf", ".md", ".txt"];
        else found = [".docx", ".xlsx", ".pptx", ".pdf", ".zip"];
      }
      base = { exts: found, desc: "Định dạng yêu cầu (" + found.join(", ") + ")" };
    }
    return {
      id: id,
      exts: base.exts.slice(),
      accept: base.exts.join(","),
      label: base.exts.join(", "),
      desc: base.desc
    };
  }

  function validateSubmissionFile(practiceOrId, fileName) {
    var spec = getPracticeFileSpec(practiceOrId);
    var name = String(fileName || "").trim();
    var m = name.match(/(\.[a-z0-9]+)$/i);
    var ext = m ? m[1].toLowerCase() : "";
    var ok = !!ext && spec.exts.indexOf(ext) !== -1;
    return {
      ok: ok,
      ext: ext || "(không có đuôi)",
      spec: spec,
      message: ok
        ? ("Đúng định dạng yêu cầu (" + ext + ")")
        : ("Sai định dạng! Bài " + (spec.id || "này") + " chỉ chấp nhận " + spec.label + " (bạn chọn " + (ext || "tệp không có đuôi") + ").")
    };
  }

  function openSubmissionFilesDb() {
    return new Promise(function (resolve, reject) {
      if (typeof indexedDB === "undefined") {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      try {
        var req = indexedDB.open("thp_submission_files_db", 1);
        req.onupgradeneeded = function (e) {
          var db = e.target.result;
          if (!db.objectStoreNames.contains("files")) {
            db.createObjectStore("files", { keyPath: "id" });
          }
        };
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { reject(req.error || new Error("IDB open failed")); };
      } catch (err) {
        reject(err);
      }
    });
  }

  function saveSubmissionFile(subId, fileRecord) {
    if (!subId || !fileRecord) return Promise.resolve(false);
    return openSubmissionFilesDb().then(function (db) {
      return new Promise(function (resolve) {
        try {
          var tx = db.transaction("files", "readwrite");
          tx.objectStore("files").put(Object.assign({ id: subId, savedAt: new Date().toISOString() }, fileRecord));
          tx.oncomplete = function () { resolve(true); };
          tx.onerror = function () { resolve(false); };
        } catch (err) {
          resolve(false);
        }
      });
    }).catch(function () { return false; });
  }

  function getSubmissionFile(subId) {
    if (!subId) return Promise.resolve(null);
    return openSubmissionFilesDb().then(function (db) {
      return new Promise(function (resolve) {
        try {
          var tx = db.transaction("files", "readonly");
          var req = tx.objectStore("files").get(subId);
          req.onsuccess = function () { resolve(req.result || null); };
          req.onerror = function () { resolve(null); };
        } catch (err) {
          resolve(null);
        }
      });
    }).catch(function () { return null; });
  }

  /* ---------- Student Join Class by Code ---------- */
  function getClassJoinCode(cls) {
    if (!cls) return "";
    if (cls.joinCode) return String(cls.joinCode).trim().toUpperCase();
    var m = String(cls.code || "").match(/(\d+)$/);
    return "THP-" + (m ? m[1].padStart(2, "0") : String(cls.code || "01").replace(/[^A-Z0-9]/gi, "").slice(-4).toUpperCase());
  }

  function findClassByJoinCode(rawInput) {
    var q = String(rawInput || "").trim().toUpperCase();
    if (!q) return { ok: false, reason: "empty", message: "Vui lòng nhập mã lớp trước khi tham gia." };
    var classes = load("classes") || [];
    var found = classes.find(function (c) {
      if (!c) return false;
      var jc = getClassJoinCode(c);
      var cc = String(c.code || "").trim().toUpperCase();
      return jc === q || cc === q;
    });
    if (!found) {
      return { ok: false, reason: "not_found", message: "Không tìm thấy lớp nào ứng với mã \"" + q + "\". Hãy kiểm tra lại mã giảng viên cung cấp." };
    }
    if (found.status === "archived") {
      return { ok: false, reason: "archived", cls: found, message: "Lớp " + found.code + " đã đóng / lưu trữ nên không thể tham gia." };
    }
    return { ok: true, cls: found, joinCode: getClassJoinCode(found) };
  }

  function joinClassByCode(session, rawInput) {
    var res = findClassByJoinCode(rawInput);
    if (!res.ok) return res;
    var cls = res.cls;
    var curUnit = session && session.unit ? String(session.unit).trim().toUpperCase() : "";
    if (curUnit === String(cls.code || "").trim().toUpperCase()) {
      return { ok: false, reason: "already_in", cls: cls, message: "Bạn đang ở trong lớp " + cls.code + " rồi." };
    }
    if (window.THPAuth && session && session.id && typeof window.THPAuth.updateAccount === "function") {
      window.THPAuth.updateAccount(session.id, { unit: cls.code });
    }
    try {
      var sRaw = localStorage.getItem("thp_session_v2") || localStorage.getItem("thp_session");
      if (sRaw) {
        var sObj = JSON.parse(sRaw);
        if (sObj) {
          sObj.unit = cls.code;
          localStorage.setItem("thp_session_v2", JSON.stringify(sObj));
        }
      }
    } catch (_) {}
    pushNotification("Đã tham gia lớp " + cls.code, cls.name + " • " + (cls.schedule || "") + " • " + (cls.room || ""), "student-dashboard.html");
    pushActivity((session && session.name ? session.name : "Sinh viên") + " đã tham gia lớp " + cls.code + " (mã " + res.joinCode + ")");
    return { ok: true, cls: cls, joinCode: res.joinCode, message: "Đã tham gia lớp " + cls.code + " (" + (cls.schedule || "") + ") thành công!" };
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
    getLessonOverrides: getLessonOverrides,
    applyLessonOverrides: applyLessonOverrides,
    saveLessonEdit: saveLessonEdit,
    createCustomLesson: createCustomLesson,
    deleteLessonById: deleteLessonById,
    resetLessonEdit: resetLessonEdit,
    resolveRootPrefix: resolveRootPrefix,
    getPracticeFileSpec: getPracticeFileSpec,
    validateSubmissionFile: validateSubmissionFile,
    saveSubmissionFile: saveSubmissionFile,
    getSubmissionFile: getSubmissionFile,
    getClassJoinCode: getClassJoinCode,
    findClassByJoinCode: findClassByJoinCode,
    joinClassByCode: joinClassByCode,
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
