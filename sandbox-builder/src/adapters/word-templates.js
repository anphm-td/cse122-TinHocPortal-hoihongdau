/**
 * Starter .docx template mapping & Driver.js step guides for Word practices (TH-W01..TH-W05).
 */

export const WORD_SAMPLE_FILES = {
  "TH-W01": "TH-W01_ThongBao_ND30.docx",
  "TH-W02": "TH-W02_LichTruc_PhongMay.docx",
  "TH-W03": "TH-W03_BaoCao_KhoaHoc.docx",
  "TH-W04": "TH-W04_Phoi_ThuMoi_MailMerge.docx",
  "TH-W05": "TH-W05_ThoaThuan_v1.docx"
};

/**
 * Interactive Driver.js spotlight tours highlighting REAL Word (SuperDoc) toolbar buttons
 * for Lesson Split-View micro-sandboxes (ch1-01..ch1-04, ch1-09).
 */
export const WORD_LESSON_TOOLBAR_TOURS = {
  "ch1-01": [
    {
      toolbarItems: ["btn-zoom"],
      title: "1. Tỷ lệ hiển thị (Zoom — 100%)",
      description:
        "Phóng to hoặc thu nhỏ trang văn bản (50% – 200%) để dễ đọc chữ nhỏ hoặc xem tổng thể bố cục toàn trang."
    },
    {
      toolbarItems: ["btn-fontFamily"],
      title: "2. Phông chữ (Font family)",
      description:
        "Bôi đen đoạn văn bản rồi bấm vào đây để đổi phông chữ (ví dụ: Times New Roman, Arial, Calibri)."
    },
    {
      toolbarItems: ["btn-fontSize"],
      title: "3. Cỡ chữ (Font size)",
      description:
        "Chọn kích thước chữ phù hợp: thường dùng 13–14 pt cho nội dung văn bản và 15–16 pt cho tiêu đề."
    },
    {
      toolbarItems: ["btn-bold"],
      title: "4. In đậm (Bold • Ctrl+B)",
      description:
        "Bôi đen tiêu đề hoặc từ khóa quan trọng rồi bấm nút B (hoặc phím tắt Ctrl+B) để làm nổi bật."
    },
    {
      toolbarItems: ["btn-italic"],
      title: "5. In nghiêng (Italic • Ctrl+I)",
      description:
        "Dùng để nhấn mạnh nhẹ, viết trích dẫn, chú thích hình ảnh hoặc thuật ngữ tiếng Anh."
    },
    {
      toolbarItems: ["btn-underline"],
      title: "6. Gạch chân (Underline • Ctrl+U)",
      description:
        "Tạo đường gạch chân dưới cụm từ cần lưu ý hoặc đề mục ngắn."
    },
    {
      toolbarItems: ["btn-strike"],
      title: "7. Gạch ngang chữ (Strikethrough)",
      description:
        "Gạch ngang giữa chữ để đánh dấu phần nội dung đã hủy hoặc chờ sửa đổi khi rà soát."
    },
    {
      toolbarItems: ["btn-color"],
      title: "8. Màu chữ (Text color)",
      description:
        "Đổi màu chữ trực tiếp để phân cấp tiêu đề hoặc đánh dấu điểm cần chú ý trong văn bản."
    },
    {
      toolbarItems: ["btn-undo"],
      title: "9. Hoàn tác (Undo • Ctrl+Z)",
      description:
        "Quay lại thao tác ngay trước đó nếu bạn lỡ xóa nhầm hoặc muốn hủy định dạng vừa bấm."
    },
    {
      shellTarget: '[data-guide-id="export-file"]',
      title: "10. Xuất tệp Word (.docx)",
      description:
        "Sau khi thử định dạng trên văn bản bên dưới, bấm “Xuất .docx” để tải tệp chuẩn OOXML về máy."
    }
  ],
  "ch1-02": [
    {
      toolbarItems: ["btn-linkedStyles", "btn-fontFamily"],
      title: "1. Kiểu định dạng (Styles / Phông chữ)",
      description:
        "Chọn Styles (Normal, Heading 1–3) hoặc phông chữ chuẩn để định dạng đồng bộ toàn bài thay vì sửa tay từng dòng."
    },
    {
      toolbarItems: ["btn-fontSize"],
      title: "2. Cỡ chữ (Font size)",
      description:
        "Thiết lập cỡ chữ rõ ràng cho từng cấp tiêu đề và đoạn nội dung."
    },
    {
      toolbarItems: ["btn-bold"],
      title: "3. Định dạng ký tự (B / I / U)",
      description:
        "Kết hợp In đậm (Ctrl+B), In nghiêng (Ctrl+I), Gạch chân (Ctrl+U) cho tiêu đề và từ khóa."
    },
    {
      toolbarItems: ["btn-textAlign"],
      title: "4. Căn lề đoạn văn (Alignment)",
      description:
        "Căn trái (Ctrl+L), căn giữa (Ctrl+E) cho tiêu đề, căn phải (Ctrl+R) hoặc căn đều hai bên (Justify • Ctrl+J)."
    },
    {
      toolbarItems: ["btn-lineHeight"],
      title: "5. Giãn dòng (Line spacing)",
      description:
        "Điều chỉnh khoảng cách giữa các dòng (1.15 – 1.5) giúp đoạn văn thoáng và dễ đọc."
    },
    {
      toolbarItems: ["btn-list", "btn-numberedlist"],
      title: "6. Danh sách (Bullets & Numbering)",
      description:
        "Tạo danh sách gạch đầu dòng hoặc đánh số tự động cho các ý liệt kê."
    }
  ],
  "ch1-03": [
    {
      toolbarItems: ["btn-table"],
      title: "1. Chèn Bảng (Insert Table)",
      description:
        "Đặt con trỏ tại vị trí muốn chèn rồi chọn số dòng × số cột để tạo bảng biểu trực tiếp."
    },
    {
      toolbarItems: ["btn-tableActions", "btn-table"],
      title: "2. Thao tác trên Bảng",
      description:
        "Khi con trỏ ở trong bảng, dùng các lệnh bảng để thêm/xóa hàng cột, gộp ô (Merge) hoặc tách ô (Split)."
    },
    {
      toolbarItems: ["btn-linkedStyles", "btn-bold"],
      title: "3. Gắn Heading cho tiêu đề mục",
      description:
        "Định dạng các chương/mục bằng Styles Heading 1–3 để Word tự nhận diện cấu trúc tài liệu."
    },
    {
      toolbarItems: ["btn-pageNumber", "btn-overflow"],
      title: "4. Đánh số trang (Page Number)",
      description:
        "Chèn số trang tự động vào đầu hoặc chân trang cho báo cáo nhiều trang."
    },
    {
      toolbarItems: ["btn-tableOfContents", "btn-overflow"],
      title: "5. Mục lục tự động (Table of Contents)",
      description:
        "Chèn mục lục tự động trích xuất từ các đề mục Heading đã gắn."
    }
  ],
  "ch1-04": [
    {
      shellTarget: '[data-guide-id="word-editor-surface"]',
      title: "1. Quan sát phôi Thư mời (.docx)",
      description:
        "Kiểm tra bố cục thư mời mẫu và các trường thông tin cần cá nhân hóa (Họ tên, MSSV, Lớp, Phòng thi)."
    },
    {
      toolbarItems: ["btn-fontFamily"],
      title: "2. Đồng bộ phông chữ cho trường trộn thư",
      description:
        "Bôi đen các trường thông tin và chọn cùng một phông chữ để toàn bộ thư mời xuất ra đều nhau."
    },
    {
      toolbarItems: ["btn-fontSize"],
      title: "3. Chỉnh cỡ chữ tiêu đề & nội dung",
      description:
        "Đặt cỡ chữ lớn hơn cho tiêu đề Thư mời và cỡ chuẩn cho phần nội dung chi tiết."
    },
    {
      toolbarItems: ["btn-bold"],
      title: "4. In đậm thông tin người nhận (Ctrl+B)",
      description:
        "In đậm tên người nhận, MSSV hoặc thời gian để người đọc nắm ngay thông tin chính."
    },
    {
      toolbarItems: ["btn-color"],
      title: "5. Đổi màu chữ nhấn mạnh",
      description:
        "Dùng màu chữ phù hợp để làm nổi bật tiêu đề thư mời hoặc mã sự kiện."
    }
  ],
  "ch1-09": [
    {
      toolbarItems: ["btn-documentMode", "btn-overflow"],
      title: "1. Chế độ Đề xuất sửa (Track Changes)",
      description:
        "Chuyển giữa Editing (sửa trực tiếp) và Suggesting (ghi lại mọi vết chỉnh sửa để người khác duyệt)."
    },
    {
      toolbarItems: ["btn-undo"],
      title: "2. Hoàn tác / Làm lại (Ctrl+Z / Ctrl+Y)",
      description:
        "Kiểm soát các bước chỉnh sửa an toàn trong quá trình rà soát văn bản."
    },
    {
      shellTarget: '[data-guide-id="export-pdf"]',
      title: "3. In / Xuất tệp PDF",
      description:
        "Xuất bản sang PDF để cố định bố cục và phông chữ trước khi gửi đi chính thức."
    }
  ]
};

export const WORD_STEP_GUIDES = {
  "TH-W01": [
    {
      target: '[data-guide-id="word-nd30-preset"]',
      title: "Bước 1/5: Thiết lập trang chuẩn NĐ 30/2020",
      description:
        "Bấm 'Chuẩn NĐ 30 (A4 • 2-2-3-2)' để áp dụng khổ A4, lề Trên/Dưới/Phải 2 cm – Trái 3 cm, phông Times New Roman 13 pt và xóa dòng trống thừa."
    },
    {
      target: '[data-guide-id="word-quochien"]',
      title: "Bước 2/5: Dàn Quốc hiệu bằng bảng No Border",
      description:
        "Kiểm tra bảng 2 cột Quốc hiệu – Tiêu ngữ ẩn viền và định dạng tiêu đề THÔNG BÁO 15 pt đậm căn giữa (hoặc bấm 'Kiểm tra Quốc hiệu')."
    },
    {
      target: '[data-guide-id="word-editor-surface"]',
      title: "Bước 3/5: Định dạng đoạn văn & First Line Indent",
      description:
        "Bôi đen các đoạn nội dung trong trang Word (Justify, thụt đầu dòng 1.27 cm, giãn dòng 1.2) hoặc bấm nút 'Kiểm tra chuẩn NĐ 30'."
    },
    {
      target: '[data-guide-id="word-tab-leader"]',
      title: "Bước 4/5: Tab Stops & Leader cho Phiếu đăng ký",
      description:
        "Bấm 'Chuẩn hóa Tab Leader 16 cm' để áp Right Tab + Leader chấm (......) cho 5 dòng Phiếu đăng ký thay vì gõ chấm thủ công."
    },
    {
      target: '[data-guide-id="export-file"]',
      title: "Bước 5/5: Kiểm tra 1 trang A4 & Xuất .docx / PDF",
      description:
        "Bấm 'Xuất .docx' (hoặc 'In / PDF') trên thanh công cụ để xuất tệp hoàn chỉnh CSE122_C1_TH-W01."
    }
  ],
  "TH-W02": [
    {
      target: '[data-guide-id="word-convert-table"]',
      title: "Bước 1/5: Convert Text to Table (8 cột '|')",
      description:
        "Bấm 'Chuyển 12 dòng → Bảng 8 cột' để chuyển đổi dữ liệu ngăn cách bởi '|' thành bảng chuẩn A4 ngang."
    },
    {
      target: '[data-guide-id="word-merge-header"]',
      title: "Bước 2/5: Gộp ô tiêu đề 2 tầng",
      description:
        "Bấm 'Gộp tiêu đề 2 tầng' để dựng cấu trúc nhóm cột Thời gian / Phòng máy / Phụ trách."
    },
    {
      target: '[data-guide-id="word-table-style"]',
      title: "Bước 3/5: Căn 9 hướng & Tô nền học thuật",
      description:
        "Áp dụng nền tiêu đề #1E3A5F chữ trắng, dòng chẵn #EFF6FF và Cell Margins 0.2 cm cho bảng 12 ca."
    },
    {
      target: '[data-guide-id="word-repeat-header"]',
      title: "Bước 4/5: Bật Repeat Header Rows",
      description:
        "Bấm 'Bật Repeat Header Rows' để lặp tự động cả 2 dòng tiêu đề khi bảng tràn sang trang 2 và chặn ngắt dòng giữa trang."
    },
    {
      target: '[data-guide-id="export-file"]',
      title: "Bước 5/5: Dòng tổng kết, chữ ký 3 cột & Xuất .docx",
      description:
        "Kiểm tra dòng tổng kết + khung chữ ký 3 cột No Border rồi bấm 'Xuất .docx' để tải tệp hoàn chỉnh."
    }
  ],
  "TH-W03": [
    {
      target: '[data-guide-id="word-apply-headings"]',
      title: "Bước 1/5: Áp dụng Heading 1–3 & Multilevel List",
      description:
        "Bấm 'Kiểm tra / Áp Styles H1–H3' để xác thực cây đề mục CHƯƠNG 1 → 1.1 → 1.1.1 trên báo cáo."
    },
    {
      target: '[data-guide-id="word-sections"]',
      title: "Bước 2/5: Chia 3 Section (Next Page)",
      description:
        "Bấm 'Chia 3 Section' để tách độc lập Section 1 (Trang bìa), Section 2 (Lời mở đầu & Mục lục) và Section 3 (Nội dung)."
    },
    {
      target: '[data-guide-id="word-page-numbers"]',
      title: "Bước 3/5: Đánh số trang i, ii và 1, 2, 3",
      description:
        "Tắt Link to Previous giữa các Section: Bìa không số, Section 2 đánh số La Mã (i, ii), Section 3 đánh số Ả Rập từ 1."
    },
    {
      target: '[data-guide-id="word-toc"]',
      title: "Bước 4/5: Chèn Mục lục tự động (TOC 3 cấp)",
      description:
        "Bấm 'Sinh Mục lục tự động (TOC)' để trích xuất tự động các đề mục Heading 1–3 kèm số trang."
    },
    {
      target: '[data-guide-id="export-file"]',
      title: "Bước 5/5: Cập nhật trường & Xuất .docx",
      description:
        "Rà soát liên kết mục lục và bấm 'Xuất .docx' để lưu báo cáo hoàn chỉnh."
    }
  ],
  "TH-W04": [
    {
      target: '[data-guide-id="word-mm-load"]',
      title: "Bước 1/5: Kết nối nguồn 10 sinh viên (CSV)",
      description:
        "Bấm 'Mở bảng Mail Merge (10 SV)' để kiểm tra dữ liệu nguồn TH-W04_DanhSach_SinhVien.csv chuẩn UTF-8."
    },
    {
      target: '[data-guide-id="word-editor-surface"]',
      title: "Bước 2/5: Kiểm tra phôi Thư mời & bảng 2×5",
      description:
        "Quan sát phôi thư mời đã mở sẵn trên SuperDoc với các trường «Ho_Ten», «MSSV», «Lop», «Phong_Thi», «Ngay_Bao_Ve»."
    },
    {
      target: '[data-guide-id="word-mm-rules"]',
      title: "Bước 3/5: Thiết lập Rules If...Then...Else (Anh/Chị)",
      description:
        "Bật quy tắc tự động đổi Anh/Chị theo cột Gioi_Tinh (Nam → Anh, Nữ → Chị) trong bảng Mail Merge."
    },
    {
      target: '[data-guide-id="word-mm-switches"]',
      title: "Bước 4/5: Chuẩn hóa Switches & Preview Results",
      description:
        "Áp Switches \\* Upper (Họ tên IN HOA), \\@ \"dd/MM/yyyy\" (Ngày), \\# \"#,##0\" (Kinh phí) và bấm duyệt từng bản ghi 1/10 → 10/10."
    },
    {
      target: '[data-guide-id="export-file"]',
      title: "Bước 5/5: Finish & Merge — Xuất .docx",
      description:
        "Bấm 'Xuất .docx' để tải tệp kết quả cá nhân hóa về máy."
    }
  ],
  "TH-W05": [
    {
      target: '[data-guide-id="word-compare"]',
      title: "Bước 1/5: Compare v1 vs v2 & Bật Track Changes",
      description:
        "Bấm 'So sánh v1 vs v2' để phát hiện 3 sửa đổi ngầm (15→05 ngày, phạt 8%→2%, bảo hành 30→07 ngày) và bật chế độ Suggesting (Track Changes thật)."
    },
    {
      target: '[data-guide-id="word-inspector"]',
      title: "Bước 2/5: Chốt bản & Document Inspector",
      description:
        "Chấp nhận/từ chối phản biện, tắt Tracking và chạy Document Inspector để xóa sạch Comments, Revisions và Metadata cá nhân."
    },
    {
      target: '[data-guide-id="export-pdf"]',
      title: "Bước 3/5: Xuất PDF có Bookmarks từ Heading",
      description:
        "Bấm 'In / PDF' trên thanh công cụ để xuất bản phát hành PDF sạch Metadata có Bookmarks 3 điều khoản."
    },
    {
      target: '[data-guide-id="word-forms"]',
      title: "Bước 4/5: Biểu mẫu Content Controls & Khóa Filling in forms",
      description:
        "Mở bảng 'Biểu mẫu & Kiểm tra PDF/PKI' để dựng Content Controls (Text, Dropdown, Date Picker, Checkbox) và khóa Restrict Editing."
    },
    {
      target: '[data-guide-id="word-forms"]',
      title: "Bước 5/5: Hoàn thành 3 câu kiểm tra an toàn PDF/PKI",
      description:
        "Trả lời chính xác 3 câu hỏi bảo mật PDF/OCR/PKI trong bảng kiểm để hoàn tất bài thực hành."
    }
  ]
};
