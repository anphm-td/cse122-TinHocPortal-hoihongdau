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
