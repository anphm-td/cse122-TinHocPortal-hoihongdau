/* ============================================================
   TinHocPortal — practice-simulators.js (THPPracticeSimulators)
   Hệ thống mô phỏng tương tác trực tiếp cho toàn bộ 24 bài thực hành
   CSE122 (Chương 1 -> Chương 5) và 6 bài học thử công khai.
   - 8 vỏ phần mềm chân thực: Word, Excel, PowerPoint, AI Studio,
     OS/CLI, Network/DevTools, Security/Privacy, Algorithm/Trace.
   - Bấm trực tiếp các nút trên thanh công cụ / vùng mô phỏng để
     hoàn thành từng bước và thấy kết quả biến đổi tức thì.
   ============================================================ */
(function (global) {
  "use strict";

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function hasStep(checks, idx) {
    return !!(Array.isArray(checks) && checks[idx]);
  }

  function countDone(checks) {
    return Array.isArray(checks) ? checks.filter(Boolean).length : 0;
  }

  var MERGE_RECORDS = [
    { id: "TL-01", name: "Nguyễn Minh An", gender: "Nam", unit: "CSE122.01", level: "Open Water", depth: "18m", date: "19/12/2026", grant: "1,500,000", seat: "A-04" },
    { id: "TL-02", name: "Trần Bảo Ngọc", gender: "Nữ", unit: "CSE122.02", level: "Advanced", depth: "30m", date: "19/12/2026", grant: "2,200,000", seat: "A-05" },
    { id: "TL-03", name: "Lê Hoàng Nam", gender: "Nam", unit: "CSE122.01", level: "Rescue Diver", depth: "40m", date: "19/12/2026", grant: "2,800,000", seat: "B-02" }
  ];

  /* ------------------------------------------------------------
     Cấu hình mô phỏng cho từng bài thực hành (24 bài CSE122)
     ------------------------------------------------------------ */
  var CONFIGS = {
    /* ==================== CHƯƠNG 1: WORD ==================== */
    "TH-W01": {
      theme: "word",
      appName: "Microsoft Word",
      fileName: "CSE122_C1_TH-W01_ThongBao.docx",
      tabs: ["Tệp", "Trang chủ", "Chèn", "Bố trí (Layout)", "Xem lại"],
      defaultTab: 3,
      tools: [
        { step: 0, label: "Khổ A4 • Lề NĐ 30 & ¶", tab: 3 },
        { step: 1, label: "Bảng 2×2 Quốc hiệu", tab: 2 },
        { step: 2, label: "Justify • First line 1.27", tab: 1 },
        { step: 3, label: "Right Tab 16cm (....)", tab: 1 },
        { step: 4, label: "Kiểm 1 trang & Xuất PDF", tab: 0 }
      ],
      renderCanvas: function (s) {
        var s0 = hasStep(s, 0), s1 = hasStep(s, 1), s2 = hasStep(s, 2), s3 = hasStep(s, 3), s4 = hasStep(s, 4);
        var pilcrow = s0 ? '<span class="sim-mark">¶</span>' : "";
        return (
          '<div class="sim-paper' + (s0 ? " is-nd30" : "") + '">' +
            '<div class="sim-paper__meta">' +
              '<span>' + (s0 ? "Khổ A4 • Lề 2-2-3-2 cm • Times New Roman 13pt" : "Khổ Letter mặc định • Lề 2.54 cm • Calibri 11pt") + '</span>' +
              (s4 ? '<span class="sim-pill sim-pill--ok">1/1 trang • Đã xuất PDF</span>' : '<span class="sim-pill">Bản nháp</span>') +
            '</div>' +
            (s1
              ? '<div class="sim-doc-headgrid">' +
                  '<div><strong>TRƯỜNG ĐẠI HỌC CÔNG NGHỆ</strong><br><span>Số: 122/TB-CSE</span></div>' +
                  '<div><strong>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</strong><br><span class="sim-u">Độc lập - Tự do - Hạnh phúc</span><br><em>Ngày 19 tháng 12 năm 2026</em></div>' +
                '</div>'
              : '<p class="sim-muted-raw">TRƯỜNG ĐH CÔNG NGHỆ     CỘNG HÒA XHCN VIỆT NAM (đang căn bằng dấu cách...)</p>') +
            '<h4 class="' + (s1 ? "sim-doc-title-ok" : "") + '">THÔNG BÁO LỊCH THỰC HÀNH CSE122' + pilcrow + '</h4>' +
            '<p class="sim-doc-para' + (s2 ? " is-justified" : "") + '">' +
              'Ban chủ nhiệm học phần thông báo lịch hướng dẫn chuẩn hóa văn bản hành chính theo Nghị định 30/2020/NĐ-CP và quy ước đặt tên tệp cho toàn bộ sinh viên các lớp CSE122.' + pilcrow +
            '</p>' +
            '<div class="sim-doc-form">' +
              '<div class="sim-tab-line"><span>1. Họ và tên sinh viên:</span>' + (s3 ? '<span class="sim-tab-dots"></span><span class="sim-tab-end">┘ 16cm</span>' : '<span> ......... (gõ chấm tay)</span>') + '</div>' +
              '<div class="sim-tab-line"><span>2. Mã số sinh viên:</span>' + (s3 ? '<span class="sim-tab-dots"></span><span class="sim-tab-end">┘ 16cm</span>' : '<span> .........</span>') + '</div>' +
              '<div class="sim-tab-line"><span>3. Lớp học phần:</span>' + (s3 ? '<span class="sim-tab-dots"></span><span class="sim-tab-end">┘ 16cm</span>' : '<span> .........</span>') + '</div>' +
            '</div>' +
          '</div>'
        );
      }
    },

    "TH-W02": {
      theme: "word",
      appName: "Microsoft Word",
      fileName: "CSE122_C1_TH-W02_LichTrinh.docx",
      tabs: ["Tệp", "Trang chủ", "Chèn (Insert)", "Bố trí (Layout)", "Table Layout"],
      defaultTab: 2,
      tools: [
        { step: 0, label: "Landscape & Convert Table (|)", tab: 2 },
        { step: 1, label: "Merge Cells 2 tầng", tab: 4 },
        { step: 2, label: "Màu #082F49 & Zebra", tab: 4 },
        { step: 3, label: "Repeat Header Rows", tab: 4 },
        { step: 4, label: "Dòng tổng & Bảng chữ ký", tab: 2 }
      ],
      renderCanvas: function (s) {
        var s0 = hasStep(s, 0), s1 = hasStep(s, 1), s2 = hasStep(s, 2), s3 = hasStep(s, 3), s4 = hasStep(s, 4);
        if (!s0) {
          return (
            '<div class="sim-paper">' +
              '<div class="sim-paper__meta"><span>A4 Portrait • Dữ liệu thô ngăn cách bằng dấu "|"</span><span class="sim-pill">Chưa chuyển bảng</span></div>' +
              '<pre class="sim-raw-text">Ca 01 | 07:30-09:00 | 16.05°N | 120m | Sonar | ROV-A1 | Minh An | Đo độ mặn\nCa 02 | 09:30-11:00 | 16.08°N | 180m | Sonar | ROV-A2 | Bảo Ngọc | Thu mẫu đáy\nCa 03 | 13:30-15:00 | 16.12°N | 200m | Radar | ROV-B1 | Hoàng Nam | Kiểm cảm biến</pre>' +
              '<p class="sim-hint-inline">Bấm <strong>Landscape &amp; Convert Table (|)</strong> trên thanh công cụ để chuyển dữ liệu thành bảng 8 cột.</p>' +
            '</div>'
          );
        }
        return (
          '<div class="sim-paper is-landscape">' +
            '<div class="sim-paper__meta">' +
              '<span>A4 Landscape • Bảng 8 cột AutoFit to Window</span>' +
              (s3 ? '<span class="sim-pill sim-pill--ok">Repeat Header Rows: ON</span>' : '<span class="sim-pill">Chưa lặp tiêu đề</span>') +
            '</div>' +
            '<table class="sim-wtable' + (s2 ? " is-styled" : "") + '">' +
              '<thead>' +
                (s1
                  ? '<tr><th rowspan="2">Ca</th><th rowspan="2">Khung giờ</th><th colspan="2">Tọa độ &amp; Độ sâu</th><th colspan="2">Hệ thống Thiết bị</th><th rowspan="2">Phụ trách</th><th rowspan="2">Nhiệm vụ</th></tr>' +
                    '<tr><th>Tọa độ</th><th>Độ sâu</th><th>Cảm biến</th><th>Thiết bị</th></tr>'
                  : '<tr><th>Ca</th><th>Giờ</th><th>Tọa độ</th><th>Độ sâu</th><th>Cảm biến</th><th>Thiết bị</th><th>Phụ trách</th><th>Nhiệm vụ</th></tr>') +
              '</thead>' +
              '<tbody>' +
                '<tr><td>Ca 01</td><td>07:30</td><td>16.05°N</td><td>120m</td><td>Sonar</td><td>ROV-A1</td><td>Minh An</td><td>Đo độ mặn</td></tr>' +
                '<tr><td>Ca 02</td><td>09:30</td><td>16.08°N</td><td>180m</td><td>Sonar</td><td>ROV-A2</td><td>Bảo Ngọc</td><td>Thu mẫu đáy</td></tr>' +
                '<tr><td>Ca 03</td><td>13:30</td><td>16.12°N</td><td>200m</td><td>Radar</td><td>ROV-B1</td><td>Hoàng Nam</td><td>Kiểm cảm biến</td></tr>' +
                (s4 ? '<tr class="sim-wtable__sum"><td colspan="7"><strong>Tổng số ca khảo sát hợp lệ trong ngày</strong></td><td><strong>03 ca</strong></td></tr>' : '') +
              '</tbody>' +
            '</table>' +
            (s4
              ? '<div class="sim-sign-grid"><div><strong>Người lập biểu</strong><br><span>(Ký, ghi rõ họ tên)</span></div><div><strong>Trưởng nhóm</strong><br><span>(Ký xác nhận)</span></div><div><strong>Giảng viên duyệt</strong><br><span>(Ký, đóng dấu)</span></div></div>'
              : '') +
          '</div>'
        );
      }
    },

    "TH-W03": {
      theme: "word",
      appName: "Microsoft Word",
      fileName: "CSE122_C1_TH-W03_BaoCaoTOC.docx",
      tabs: ["Tệp", "Trang chủ", "Bố trí (Layout)", "Tham chiếu (References)"],
      defaultTab: 1,
      tools: [
        { step: 0, label: "Styles H1–H3 & Multilevel", tab: 1 },
        { step: 1, label: "Section Break (3 phần)", tab: 2 },
        { step: 2, label: "Tắt Link • Số i, ii / 1, 2", tab: 2 },
        { step: 3, label: "Insert Automatic TOC", tab: 3 },
        { step: 4, label: "Update Field & Kiểm link", tab: 3 }
      ],
      renderCanvas: function (s) {
        var s0 = hasStep(s, 0), s1 = hasStep(s, 1), s2 = hasStep(s, 2), s3 = hasStep(s, 3), s4 = hasStep(s, 4);
        return (
          '<div class="sim-multi-pages">' +
            '<div class="sim-mini-page' + (s1 ? " has-border" : "") + '">' +
              '<span class="sim-mini-page__tag">Section 1 • Trang bìa</span>' +
              '<h5>BÁO CÁO HỌC PHẦN CSE122</h5>' +
              '<p>Chủ đề: Dàn trang &amp; Mục lục tự động</p>' +
              '<div class="sim-mini-page__foot">' + (s2 ? "Không đánh số trang" : "Trang 1 (lỗi hiện số bìa)") + '</div>' +
            '</div>' +
            '<div class="sim-mini-page">' +
              '<span class="sim-mini-page__tag">Section 2 • Mục lục</span>' +
              '<h5>MỤC LỤC</h5>' +
              (s3
                ? '<div class="sim-toc-preview">' +
                    '<div><span>CHƯƠNG 1. Tổng quan hệ thống</span><span>' + (s4 ? "1" : "1") + '</span></div>' +
                    '<div class="is-sub"><span>1.1. Kiến trúc tài liệu chuẩn</span><span>' + (s4 ? "2" : "1") + '</span></div>' +
                    '<div class="is-sub"><span>1.2. Thực nghiệm đánh số</span><span>' + (s4 ? "3" : "2") + '</span></div>' +
                  '</div>'
                : '<p class="sim-muted-raw">Chưa chèn Table of Contents...</p>') +
              '<div class="sim-mini-page__foot">' + (s2 ? "Số trang: i (La Mã)" : "Trang 2") + '</div>' +
            '</div>' +
            '<div class="sim-mini-page">' +
              '<span class="sim-mini-page__tag">Section 3 • Nội dung</span>' +
              '<div class="' + (s0 ? "sim-h1-active" : "sim-muted-raw") + '">' + (s0 ? "CHƯƠNG 1. TỔNG QUAN" : "Chương 1 (Normal text)") + '</div>' +
              '<div class="' + (s0 ? "sim-h2-active" : "sim-muted-raw") + '">1.1. Kiến trúc tài liệu chuẩn</div>' +
              (s4 ? '<span class="sim-pill sim-pill--ok">Ctrl+Click: Liên kết khớp 100%</span>' : '') +
              '<div class="sim-mini-page__foot">' + (s2 ? "Số trang: 1 (Bắt đầu lại)" : "Trang 3") + '</div>' +
            '</div>' +
          '</div>'
        );
      }
    },

    "TH-W04": {
      theme: "word",
      appName: "Microsoft Word • Mail Merge",
      fileName: "CSE122_C1_TH-W04_MailMerge.docx",
      tabs: ["Tệp", "Trang chủ", "Chèn", "Bố trí", "Thư (Mailings)"],
      defaultTab: 4,
      tools: [
        { step: 0, label: "Chuẩn hóa DS_ThoLan.xlsx", tab: 4 },
        { step: 1, label: "Dựng phôi A4 & Thẻ 2×5", tab: 2 },
        { step: 2, label: "Select Recipients & Fields", tab: 4 },
        { step: 3, label: "Alt+F9 Switches (Upper/#,##0)", tab: 4 },
        { step: 4, label: "Preview & Finish Merge", tab: 4 }
      ],
      renderCanvas: function (s, ctx) {
        var s0 = hasStep(s, 0), s1 = hasStep(s, 1), s2 = hasStep(s, 2), s3 = hasStep(s, 3), s4 = hasStep(s, 4);
        var recIdx = (ctx.subState && typeof ctx.subState.recIdx === "number") ? ctx.subState.recIdx : 0;
        var rec = MERGE_RECORDS[recIdx % MERGE_RECORDS.length];
        var salutation = rec.gender === "Nam" ? "Anh" : "Chị";
        var displayName = s4
          ? (s3 ? rec.name.toUpperCase() : rec.name)
          : (s3 ? '{ MERGEFIELD Ho_Ten \\* Upper }' : (s2 ? '«Ho_Ten»' : '...........................'));
        var displayDate = s4 ? rec.date : (s3 ? '{ MERGEFIELD Ngay_Cap \\@ "dd/MM/yyyy" }' : (s2 ? '«Ngay_Cap»' : '..../..../2026'));
        var displayGrant = s4 ? (rec.grant + " VNĐ") : (s3 ? '{ MERGEFIELD Kinh_Phi \\# "#,##0" }' : (s2 ? '«Kinh_Phi»' : '............'));
        var heading = ctx.mode === "ocean" ? "THƯ ĐIỀU ĐỘNG & THẺ THỢ LẶN CSE122" : "THƯ MỜI HỌP LỚP & THẺ THAM DỰ CSE122";

        return (
          '<div class="sim-paper' + (s1 ? " has-page-border" : "") + '">' +
            '<div class="sim-paper__meta">' +
              '<span>' + (s0 ? "Nguồn: DS_ThoLan.xlsx (10 bản ghi hợp lệ)" : "Chưa kết nối tệp danh sách Excel") + '</span>' +
              (s4
                ? '<span class="sim-pager"><button type="button" class="sim-pager__btn" data-sim-action="prev-rec" aria-label="Bản ghi trước">‹</button><strong>Bản ghi ' + (recIdx + 1) + '/' + MERGE_RECORDS.length + '</strong><button type="button" class="sim-pager__btn" data-sim-action="next-rec" aria-label="Bản ghi sau">›</button></span>'
                : '<span class="sim-pill">' + (s2 ? "Đã chèn Merge Fields" : "Phôi văn bản") + '</span>') +
            '</div>' +
            '<h4 class="sim-doc-title-ok">' + heading + '</h4>' +
            '<p class="sim-doc-para">Kính gửi ' + (s4 ? ('<strong>' + salutation + '</strong> ') : (s2 ? '<code>«If Nam→Anh/Chị»</code> ' : '')) + '<strong class="' + (s4 ? "sim-live-val" : "sim-field-chip") + '">' + esc(displayName) + '</strong> — Lớp/Đơn vị: <strong class="' + (s4 ? "sim-live-val" : "sim-field-chip") + '">' + (s4 ? esc(rec.unit) : (s2 ? '«Don_Vi»' : '..........')) + '</strong></p>' +
            '<p class="sim-doc-para">Trân trọng mời bạn tham dự buổi sinh hoạt thực hành học phần CSE122 vào lúc 19:00, thứ Sáu tuần này. Kinh phí hỗ trợ: <strong class="' + (s4 ? "sim-live-val" : "sim-field-chip") + '">' + esc(displayGrant) + '</strong>.</p>' +
            (s1
              ? '<table class="sim-card-table"><tbody>' +
                  '<tr><th>Mã thẻ</th><td>' + (s4 ? esc(rec.id) : (s2 ? '«Ma_The»' : '—')) + '</td><th>Cấp độ</th><td>' + (s4 ? esc(rec.level) : (s2 ? '«Cap_Do»' : '—')) + '</td></tr>' +
                  '<tr><th>Ngày cấp</th><td>' + esc(displayDate) + '</td><th>Vị trí ghế</th><td>' + (s4 ? esc(rec.seat) : (s2 ? '«Vi_Tri_Ghe»' : '—')) + '</td></tr>' +
                '</tbody></table>'
              : '') +
          '</div>'
        );
      }
    },

    "TH-W05": {
      theme: "word",
      appName: "Microsoft Word • Review & PDF",
      fileName: "CSE122_C1_TH-W05_HopDong.docx",
      tabs: ["Tệp", "Trang chủ", "Xem lại (Review)", "Developer", "Xuất PDF"],
      defaultTab: 2,
      tools: [
        { step: 0, label: "Compare v1/v2 & Track Changes", tab: 2 },
        { step: 1, label: "Accept All & Inspect Document", tab: 0 },
        { step: 2, label: "Export PDF + Bookmarks", tab: 4 },
        { step: 3, label: "Form Controls & Restrict Edit", tab: 3 },
        { step: 4, label: "Kiểm tra bảo mật PDF", tab: 4 }
      ],
      renderCanvas: function (s) {
        var s0 = hasStep(s, 0), s1 = hasStep(s, 1), s2 = hasStep(s, 2), s3 = hasStep(s, 3), s4 = hasStep(s, 4);
        return (
          '<div class="sim-paper">' +
            '<div class="sim-paper__meta">' +
              '<span>' + (s1 ? "Reviewing Pane: 0 Revisions • Metadata đã xóa sạch" : (s0 ? "All Markup: Phát hiện 3 sửa đổi ngầm (v1 → v2)" : "Hợp đồng hợp tác nghiên cứu v2")) + '</span>' +
              (s2 ? '<span class="sim-pill sim-pill--ok">PDF Bookmarks: 3 điều khoản</span>' : '<span class="sim-pill">Bản nháp rà soát</span>') +
            '</div>' +
            '<h4 class="sim-doc-title-ok">HỢP ĐỒNG BẢO MẬT &amp; PHIẾU BIỂU MẪU</h4>' +
            '<p class="sim-doc-para">Điều 2. Thời hạn nghiệm thu: ' +
              (s1
                ? '<strong>15 ngày làm việc</strong> (đã phê duyệt sạch).'
                : (s0 ? '<del class="sim-del">30 ngày</del> <ins class="sim-ins">15 ngày làm việc</ins> <span class="sim-cmt">[Comment: Rút ngắn theo biên bản]</span>' : '30 ngày làm việc.')) +
            '</p>' +
            '<div class="sim-form-box">' +
              '<div><span>Họ tên người ký:</span> <span class="sim-ctrl">' + (s3 ? '[Plain Text Control • Khóa mẫu]' : 'Chưa gán Control') + '</span></div>' +
              '<div><span>Phân loại:</span> <span class="sim-ctrl">' + (s3 ? '[Drop-Down: Nội bộ ▾]' : 'Chưa gán Control') + '</span></div>' +
              '<div><span>Ngày ký:</span> <span class="sim-ctrl">' + (s3 ? '[Date Picker: 19/12/2026]' : 'Chưa gán Control') + '</span></div>' +
            '</div>' +
            (s4 ? '<div class="sim-callout-ok">✓ Đạt 3/3 tiêu chí an toàn PDF: Không upload PDF mật lên web lạ • Phân biệt Scan vs OCR • Phân biệt ảnh chữ ký vs Chữ ký số PKI.</div>' : '') +
          '</div>'
        );
      }
    },

    /* ==================== CHƯƠNG 1: EXCEL ==================== */
    "TH-E01": {
      theme: "excel",
      appName: "Microsoft Excel",
      fileName: "CSE122_C1_TH-E01_BangDiem.xlsx",
      tabs: ["Tệp", "Trang chủ", "Chèn", "Công thức (Formulas)", "Dữ liệu"],
      defaultTab: 3,
      tools: [
        { step: 0, label: "=ROUND(D6*$D$3+...,1)", tab: 3 },
        { step: 1, label: "IF(AND(...)) Bắt điểm liệt", tab: 3 },
        { step: 2, label: "Xếp hạng & Học bổng", tab: 3 },
        { step: 3, label: "COUNTIF Tỷ lệ %", tab: 3 },
        { step: 4, label: "Conditional Formatting", tab: 1 }
      ],
      renderCanvas: function (s) {
        var s0 = hasStep(s, 0), s1 = hasStep(s, 1), s2 = hasStep(s, 2), s3 = hasStep(s, 3), s4 = hasStep(s, 4);
        var formula = s3 ? '=COUNTIF($I$6:$I$17, L23)'
          : s2 ? '=IF(I6="Hạng Xuất sắc", 2000000, IF(AND(I6="Hạng Giỏi", F6>=8.5), 1000000, 0))'
          : s1 ? '=IF(AND(G6>=5, MIN(D6:F6)>=4), "Đạt", "Chưa đạt")'
          : s0 ? '=ROUND(D6*$D$3 + E6*$E$3 + F6*$F$3, 1)'
          : 'Chọn công cụ trên thanh Ribbon để áp công thức...';
        var rows = [
          { id: "HV-01", name: "Nguyễn Minh An", cc: 9.0, gk: 9.0, ck: 9.5, tk: "9.3", kq: "Đạt", hang: "Hạng Xuất sắc", hb: "2,000,000" },
          { id: "HV-04", name: "Phạm Quốc Huy", cc: 8.0, gk: 7.5, ck: 3.5, tk: "5.5", kq: "Chưa đạt", hang: "Học lại", hb: "0", failCk: true },
          { id: "HV-07", name: "Trần Bảo Ngọc", cc: 8.5, gk: 8.0, ck: 8.8, tk: "8.5", kq: "Đạt", hang: "Hạng Giỏi", hb: "1,000,000" },
          { id: "HV-11", name: "Lê Gia Bảo", cc: 7.5, gk: 3.2, ck: 7.0, tk: "6.0", kq: "Chưa đạt", hang: "Học lại", hb: "0", failGk: true }
        ];
        return (
          '<div class="sim-fx-bar"><span class="sim-fx-cell">' + (s3 ? "M23" : s2 ? "J6" : s1 ? "H6" : "G6") + '</span><span class="sim-fx-sym">fx</span><code>' + esc(formula) + '</code></div>' +
          '<div class="sim-sheet-wrap">' +
            '<table class="sim-sheet">' +
              '<thead><tr><th>Mã</th><th>Họ tên</th><th>CC (20%)</th><th>GK (30%)</th><th>CK (50%)</th><th>Tổng kết</th><th>Kết quả</th><th>Xếp hạng</th><th>Học bổng</th></tr></thead>' +
              '<tbody>' +
                rows.map(function (r) {
                  return '<tr>' +
                    '<td class="mono">' + r.id + '</td>' +
                    '<td>' + r.name + '</td>' +
                    '<td>' + r.cc.toFixed(1) + '</td>' +
                    '<td class="' + (s4 && r.failGk ? "sim-cell-red" : "") + '">' + r.gk.toFixed(1) + '</td>' +
                    '<td class="' + (s4 && r.failCk ? "sim-cell-red" : "") + '">' + r.ck.toFixed(1) + '</td>' +
                    '<td class="' + (s0 ? "sim-cell-calc" : "sim-cell-empty") + '">' + (s0 ? r.tk : "—") + '</td>' +
                    '<td class="' + (s1 ? (s4 && r.kq === "Chưa đạt" ? "sim-cell-amber" : "sim-cell-calc") : "sim-cell-empty") + '">' + (s1 ? r.kq : "—") + '</td>' +
                    '<td class="' + (s2 ? "sim-cell-calc" : "sim-cell-empty") + '">' + (s2 ? r.hang : "—") + '</td>' +
                    '<td class="mono ' + (s2 ? "sim-cell-calc" : "sim-cell-empty") + '">' + (s2 ? r.hb : "—") + '</td>' +
                  '</tr>';
                }).join("") +
              '</tbody>' +
            '</table>' +
          '</div>' +
          (s3 ? '<div class="sim-kpi-strip"><span>Xuất sắc: <b>25.0%</b></span><span>Giỏi: <b>33.3%</b></span><span>Khá: <b>25.0%</b></span><span>Học lại: <b>16.7% (2 HV)</b></span><span>Tổng M28 = <b>12</b></span></div>' : '')
        );
      }
    },

    "TH-E02": {
      theme: "excel",
      appName: "Microsoft Excel • Pivot & Chart",
      fileName: "CSE122_C1_TH-E02_KhaoSatPivot.xlsx",
      tabs: ["Trang chủ", "Chèn (Insert)", "Công thức", "PivotTable Analyze"],
      defaultTab: 2,
      tools: [
        { step: 0, label: "IFERROR(VLOOKUP(...))", tab: 2 },
        { step: 1, label: "Phụ cấp IF & Thành tiền", tab: 2 },
        { step: 2, label: "Insert PivotTable Trạm", tab: 1 },
        { step: 3, label: "Pivot Quý + Slicer", tab: 3 },
        { step: 4, label: "Combo Chart (2 trục)", tab: 1 }
      ],
      renderCanvas: function (s) {
        var s0 = hasStep(s, 0), s1 = hasStep(s, 1), s2 = hasStep(s, 2), s3 = hasStep(s, 3), s4 = hasStep(s, 4);
        return (
          '<div class="sim-fx-bar"><span class="sim-fx-cell">' + (s1 ? "J2" : "G2") + '</span><span class="sim-fx-sym">fx</span><code>' +
            esc(s1 ? '=F2*H2 + IF(C2>=150, 1500000, IF(C2>=100, 800000, 0))' : '=IFERROR(VLOOKUP(LEFT(A2,2), DanhMuc_Tram!$A$2:$D$6, 2, 0), "Trạm chưa đăng ký")') +
          '</code></div>' +
          '<div class="sim-sheet-wrap">' +
            '<table class="sim-sheet"><thead><tr><th>Mã phiếu</th><th>Độ sâu</th><th>Số mẫu</th><th>Tên trạm (VLOOKUP)</th><th>Phụ cấp</th><th>Doanh thu (VNĐ)</th></tr></thead><tbody>' +
              '<tr><td class="mono">CL-001</td><td>165m</td><td>42</td><td class="' + (s0 ? "sim-cell-calc" : "sim-cell-empty") + '">' + (s0 ? "Cù Lao Chàm" : "—") + '</td><td>' + (s1 ? "1,500,000" : "—") + '</td><td class="mono">' + (s1 ? "14,100,000" : "—") + '</td></tr>' +
              '<tr><td class="mono">PQ-004</td><td>115m</td><td>35</td><td class="' + (s0 ? "sim-cell-calc" : "sim-cell-empty") + '">' + (s0 ? "Phú Quốc" : "—") + '</td><td>' + (s1 ? "800,000" : "—") + '</td><td class="mono">' + (s1 ? "10,600,000" : "—") + '</td></tr>' +
              '<tr><td class="mono">XX-009</td><td>80m</td><td>12</td><td class="' + (s0 ? "sim-cell-amber" : "sim-cell-empty") + '">' + (s0 ? "Trạm chưa đăng ký" : "—") + '</td><td>' + (s1 ? "0" : "—") + '</td><td class="mono">' + (s1 ? "0" : "—") + '</td></tr>' +
            '</tbody></table>' +
          '</div>' +
          (s2 || s3 || s4
            ? '<div class="sim-split-mini">' +
                '<div class="sim-mini-card"><strong>PivotTable • Tổng hợp Trạm</strong>' +
                  (s3 ? '<div class="sim-slicer">Slicer Quý: <span class="is-on">Q1</span><span>Q2</span><span>Q3</span><span>Q4</span></div>' : '') +
                  '<p>Cù Lao Chàm: <b>14.1M</b> (26.4°C) • Phú Quốc: <b>10.6M</b> (27.8°C)</p></div>' +
                (s4 ? '<div class="sim-mini-card"><strong>Combo Chart (Doanh thu + Nhiệt độ)</strong><div class="sim-bars"><span style="height:86%">CL 14.1M</span><span style="height:66%">PQ 10.6M</span><span style="height:52%">NT 8.4M</span></div></div>' : '') +
              '</div>'
            : '')
        );
      }
    },

    "TH-E03": {
      theme: "excel",
      appName: "Microsoft Excel • ERP Clean & XLOOKUP",
      fileName: "CSE122_C1_TH-E03_ERP_XLOOKUP.xlsx",
      tabs: ["Trang chủ", "Dữ liệu (Data)", "Công thức", "Xem lại (Review)"],
      defaultTab: 1,
      tools: [
        { step: 0, label: "Remove Dup + TRIM/PROPER", tab: 1 },
        { step: 1, label: "XLOOKUP Tổng 277.24M", tab: 2 },
        { step: 2, label: "Data Validation chống trùng", tab: 1 },
        { step: 3, label: "Protect Sheet khóa H2:J30", tab: 3 },
        { step: 4, label: "SORT(FILTER) không #SPILL!", tab: 2 }
      ],
      renderCanvas: function (s) {
        var s0 = hasStep(s, 0), s1 = hasStep(s, 1), s2 = hasStep(s, 2), s3 = hasStep(s, 3), s4 = hasStep(s, 4);
        return (
          '<div class="sim-fx-bar"><span class="sim-fx-cell">' + (s4 ? "C2" : "H2") + '</span><span class="sim-fx-sym">fx</span><code>' +
            esc(s4 ? '=SORT(FILTER(tblDonHang, tblDonHang[Tram_Bien]=$B$1), 10, -1)' : s1 ? '=XLOOKUP(D2, tblSanPham[Ma_SP], tblSanPham[Don_Gia], 0)' : '=PROPER(TRIM(CLEAN(B2)))') +
          '</code></div>' +
          '<div class="sim-sheet-wrap">' +
            '<table class="sim-sheet"><thead><tr><th>Ma_DH</th><th>Tram_Bien</th><th>Ma_SP</th><th>SL</th><th>Đơn giá (XLOOKUP)</th><th>Thành tiền</th></tr></thead><tbody>' +
              '<tr><td class="mono">DH-101</td><td>' + (s0 ? "Cù Lao Chàm" : "  cù lao   chàm|") + '</td><td class="mono">SP-01</td><td>4</td><td class="mono">' + (s1 ? "24,500,000" : "#N/A") + '</td><td class="mono">' + (s1 ? "98,000,000" : "—") + '</td></tr>' +
              '<tr><td class="mono">DH-102</td><td>' + (s0 ? "Nha Trang" : "nha  TRANG |") + '</td><td class="mono">SP-03</td><td>6</td><td class="mono">' + (s1 ? "18,200,000" : "#N/A") + '</td><td class="mono">' + (s1 ? "109,200,000" : "—") + '</td></tr>' +
              '<tr><td class="mono">DH-103</td><td>' + (s0 ? "Phú Quốc" : "phú quốc|") + '</td><td class="mono">SP-02</td><td>5</td><td class="mono">' + (s1 ? "14,008,000" : "#N/A") + '</td><td class="mono">' + (s1 ? "70,040,000" : "—") + '</td></tr>' +
            '</tbody></table>' +
          '</div>' +
          '<div class="sim-kpi-strip">' +
            '<span>Bản ghi sạch: <b>' + (s0 ? "12 phiếu" : "15 (còn trùng)") + '</b></span>' +
            '<span>Tổng ERP: <b>' + (s1 ? "277,240,000 VNĐ" : "Chưa tính") + '</b></span>' +
            '<span>Validation: <b>' + (s2 ? "Chặn trùng ON" : "OFF") + '</b></span>' +
            '<span>Protect H2:J30: <b>' + (s3 ? "Đã khóa" : "Mở") + '</b></span>' +
            (s4 ? '<span>Ngày mới nhất: <b>18/04/2026</b></span>' : '') +
          '</div>'
        );
      }
    },

    "TH-E04": {
      theme: "excel",
      appName: "Microsoft Excel • Power Query & Dashboard",
      fileName: "CSE122_C1_TH-E04_DashboardKPI.xlsx",
      tabs: ["Dữ liệu (Power Query)", "Transform", "Dashboard", "Page Layout"],
      defaultTab: 0,
      tools: [
        { step: 0, label: "From Folder (Q1 CSV)", tab: 0 },
        { step: 1, label: "Unpivot Other Columns", tab: 1 },
        { step: 2, label: "Dựng 3 KPI & Slicer", tab: 2 },
        { step: 3, label: "Refresh All (+2026_04)", tab: 0 },
        { step: 4, label: "Landscape 1×1 & .xlsx sạch", tab: 3 }
      ],
      renderCanvas: function (s) {
        var s0 = hasStep(s, 0), s1 = hasStep(s, 1), s2 = hasStep(s, 2), s3 = hasStep(s, 3), s4 = hasStep(s, 4);
        var rev = s3 ? "2,300 tr" : (s0 ? "1,900 tr" : "—");
        var net = s3 ? "632 tr" : (s0 ? "522 tr" : "—");
        var trips = s3 ? "193 đợt" : (s0 ? "158 đợt" : "—");
        return (
          '<div class="sim-dash-stage">' +
            '<div class="sim-paper__meta">' +
              '<span>Power Query: ' + (s3 ? "4 tệp CSV (Tháng 1–4/2026)" : s0 ? "3 tệp CSV (Q1/2026)" : "Chưa gộp thư mục nguồn") + '</span>' +
              (s4 ? '<span class="sim-pill sim-pill--ok">In 1×1 Landscape • An toàn (Không .xlsm)</span>' : '<span class="sim-pill">' + (s1 ? "Unpivot: 12 dòng chuẩn" : "Bảng ngang chưa Unpivot") + '</span>') +
            '</div>' +
            '<div class="sim-kpi-cards">' +
              '<div class="sim-kpi-box"><span>Tổng doanh thu</span><strong>' + rev + '</strong></div>' +
              '<div class="sim-kpi-box"><span>Hiệu quả ròng</span><strong>' + net + '</strong></div>' +
              '<div class="sim-kpi-box"><span>Tổng số đợt</span><strong>' + trips + '</strong></div>' +
            '</div>' +
            (s2
              ? '<div class="sim-mini-card"><strong>PivotChart &amp; Timeline (Report Connections: 3/3 Pivot)</strong><div class="sim-bars"><span style="height:64%">T01</span><span style="height:74%">T02</span><span style="height:82%">T03</span>' + (s3 ? '<span class="is-new" style="height:95%">T04 mới</span>' : '') + '</div></div>'
              : '<p class="sim-hint-inline">Chạy lần lượt <strong>From Folder → Unpivot → Dựng KPI → Refresh All</strong> để xem Dashboard tự động nhảy số liệu tháng 4.</p>') +
          '</div>'
        );
      }
    },

    /* ==================== CHƯƠNG 1: POWERPOINT & AI ==================== */
    "TH-P01": {
      theme: "ppt",
      appName: "Microsoft PowerPoint",
      fileName: "CSE122_C1_TH-P01_SlideMaster.pptx",
      tabs: ["Tệp", "Trang chủ", "View (Slide Master)", "Transitions", "Slide Show"],
      defaultTab: 2,
      tools: [
        { step: 0, label: "Slide Master 16:9 #082F49", tab: 2 },
        { step: 1, label: "Bìa 44pt + 3 KPI + SmartArt", tab: 1 },
        { step: 2, label: "Morph 1.25s + Biểu đồ", tab: 3 },
        { step: 3, label: "Speaker Notes & Alt+F5", tab: 4 },
        { step: 4, label: "Embed Fonts & Cỡ ≥18pt", tab: 0 }
      ],
      renderCanvas: function (s) {
        var s0 = hasStep(s, 0), s1 = hasStep(s, 1), s2 = hasStep(s, 2), s3 = hasStep(s, 3), s4 = hasStep(s, 4);
        return (
          '<div class="sim-ppt-stage">' +
            '<div class="sim-ppt-rail">' +
              '<span class="sim-ppt-thumb is-on">1. Bìa</span>' +
              '<span class="sim-ppt-thumb' + (s1 ? " is-done" : "") + '">2. KPI</span>' +
              '<span class="sim-ppt-thumb' + (s1 ? " is-done" : "") + '">3. Quy trình</span>' +
              '<span class="sim-ppt-thumb' + (s2 ? " is-done" : "") + '">4–5. Morph</span>' +
              '<span class="sim-ppt-thumb' + (s2 ? " is-done" : "") + '">6. Biểu đồ</span>' +
            '</div>' +
            '<div class="sim-ppt-canvas' + (s0 ? " is-master" : "") + '">' +
              '<div class="sim-ppt-head"><span>' + (s0 ? "MASTER 16:9 • SEGOE UI • #082F49" : "Slide trống mặc định 4:3") + '</span><span>' + (s2 ? "Morph 1.25s" : "No Transition") + '</span></div>' +
              '<h4>BẢO VỆ DỰ ÁN KHẢO SÁT ĐẠI DƯƠNG CSE122</h4>' +
              (s1
                ? '<div class="sim-ppt-kpis"><div><strong>5%</strong><span>Đã khám phá</span></div><div><strong>&gt; 90%</strong><span>Chưa lập bản đồ</span></div><div><strong>+1.2°C</strong><span>Biến đổi nhiệt</span></div></div>' +
                  '<div class="sim-smartart"><span>1. Thu mẫu</span>→<span>2. Làm sạch</span>→<span>3. Phân tích</span>→<span>4. Báo cáo</span></div>'
                : '<p class="sim-ppt-placeholder">Áp dụng Slide Master và dựng 3 thẻ KPI + SmartArt 4 bước để thoát kiểu slide toàn chữ.</p>') +
              (s3 ? '<div class="sim-ppt-notes"><strong>Speaker Notes:</strong> “Kính chào hội đồng, 3 con số trên cho thấy vì sao dữ liệu cảm biến đại dương cần được chuẩn hóa trước khi phân tích...”</div>' : '') +
              '<div class="sim-ppt-foot"><span>CSE122 • Nhóm Nghiên cứu</span><span>' + (s4 ? "✓ Embed Fonts • ≥18pt" : "Slide 2 / 8") + '</span></div>' +
            '</div>' +
          '</div>'
        );
      }
    },

    "TH-AI01": {
      theme: "ai",
      appName: "AI Office Studio • CGSE & Kiểm chứng",
      fileName: "CSE122_C1_TH-AI01_NhatKyAI.zip",
      tabs: ["Ẩn danh PII", "Gỡ lỗi Excel", "Word Action Items", "Slide 1-6-6", "Nhật ký 5 cột"],
      defaultTab: 0,
      tools: [
        { step: 0, label: "Xóa PII + Prompt CGSE", tab: 0 },
        { step: 1, label: "Kiểm Excel SUM=30tr", tab: 1 },
        { step: 2, label: "Bảng Action Items (Cấm bịa)", tab: 2 },
        { step: 3, label: "Dàn ý 6 Slide đối chiếu số", tab: 3 },
        { step: 4, label: "Hoàn thiện Nhật ký 5 cột", tab: 4 }
      ],
      renderCanvas: function (s) {
        var s0 = hasStep(s, 0), s1 = hasStep(s, 1), s2 = hasStep(s, 2), s3 = hasStep(s, 3), s4 = hasStep(s, 4);
        return (
          '<div class="sim-ai-grid">' +
            '<div class="sim-mini-card">' +
              '<strong>1. Bộ lọc PII trước khi gửi AI</strong>' +
              '<div class="sim-pii-chips">' +
                '<span class="' + (s0 ? "is-clean" : "is-risk") + '">' + (s0 ? "[ĐÃ ẨN: NV02]" : "Ho_Ten: Trần Văn B") + '</span>' +
                '<span class="' + (s0 ? "is-clean" : "is-risk") + '">' + (s0 ? "[ĐÃ XÓA CCCD]" : "CCCD: 07920400xxxx") + '</span>' +
                '<span class="' + (s0 ? "is-clean" : "is-risk") + '">' + (s0 ? "[ĐÃ XÓA SĐT]" : "SĐT: 0912-345-678") + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="sim-mini-card">' +
              '<strong>2. Kiểm chứng số liệu Excel &amp; Slide</strong>' +
              '<p>Excel: ' + (s1 ? '<b class="sim-ok-txt">NV02 = 6 tr • NV03 = 12 tr • SUM(G2:G6) = 30 triệu ✓</b>' : 'Chưa chạy công thức sửa lỗi $J$2:$K$4') + '</p>' +
              '<p>Word Action Items: ' + (s2 ? '<b class="sim-ok-txt">4 cột • Giữ “Chưa xác định” (không bịa deadline) ✓</b>' : 'Chờ trích xuất') + '</p>' +
              '<p>Slide Q1/2026: ' + (s3 ? '<b class="sim-ok-txt">1,250 phiếu • +18% • 89.6% vs 90.0% • 9.4h → 6.2h ✓</b>' : 'Chưa đối chiếu số gốc') + '</p>' +
            '</div>' +
            (s4 ? '<div class="sim-callout-ok">✓ Hoàn tất Nhật ký kiểm chứng 5 cột (Bước ẩn danh PII → Prompt CGSE → Lỗi AI bịa số → Sửa cuối của người học) và đóng gói .zip.</div>' : '') +
          '</div>'
        );
      }
    },

    /* ==================== CHƯƠNG 2: OS & CLI ==================== */
    "TH-OS01": {
      theme: "os",
      appName: "Windows Task Manager & msinfo32",
      fileName: "CSE122_TH-OS01_KhaoSatPhanCung.pdf",
      tabs: ["Performance", "Disk (GB vs GiB)", "Processes (PID)", "End Task", "Báo cáo"],
      defaultTab: 0,
      tools: [
        { step: 0, label: "Đọc CPU / RAM / SSD", tab: 0 },
        { step: 1, label: "Quy đổi 512 GB → GiB", tab: 1 },
        { step: 2, label: "Sắp xếp Top 3 PID", tab: 2 },
        { step: 3, label: "End Task notepad.exe", tab: 3 },
        { step: 4, label: "Xuất phiếu khảo sát PDF", tab: 4 }
      ],
      renderCanvas: function (s) {
        var s0 = hasStep(s, 0), s1 = hasStep(s, 1), s2 = hasStep(s, 2), s3 = hasStep(s, 3), s4 = hasStep(s, 4);
        return (
          '<div class="sim-os-panel">' +
            '<div class="sim-kpi-cards">' +
              '<div class="sim-kpi-box"><span>CPU (8C / 16T)</span><strong>' + (s0 ? "34% • 3.8 GHz" : "Đang chờ đọc") + '</strong></div>' +
              '<div class="sim-kpi-box"><span>RAM DDR5</span><strong>' + (s0 ? "9.4 / 16 GB" : "—") + '</strong></div>' +
              '<div class="sim-kpi-box"><span>SSD 512 GB (SI)</span><strong>' + (s1 ? "476.8 GiB (IEC)" : "512 GB nhãn") + '</strong></div>' +
            '</div>' +
            '<table class="sim-dark-table"><thead><tr><th>Tiến trình</th><th>PID</th><th>RAM</th><th>Trạng thái</th></tr></thead><tbody>' +
              '<tr><td>chrome.exe</td><td class="mono">4120</td><td>1,420 MB</td><td>' + (s2 ? "Top 1 (Đã ghi PID)" : "Đang chạy") + '</td></tr>' +
              '<tr><td>Code.exe</td><td class="mono">6812</td><td>640 MB</td><td>' + (s2 ? "Top 2 (Đã ghi PID)" : "Đang chạy") + '</td></tr>' +
              '<tr><td>System (NT Kernel)</td><td class="mono">4</td><td>118 MB</td><td><span class="sim-tag-warn">Hệ thống • Cấm tắt</span></td></tr>' +
              '<tr class="' + (s3 ? "is-ended" : "") + '"><td>notepad.exe</td><td class="mono">9024</td><td>14 MB</td><td>' + (s3 ? "✓ Đã End Task an toàn" : "Thử nghiệm treo") + '</td></tr>' +
            '</tbody></table>' +
            (s4 ? '<div class="sim-callout-ok">✓ Phiếu khảo sát phần cứng &amp; ảnh chụp Task Manager đã sẵn sàng xuất CSE122_TH-OS01.pdf.</div>' : '') +
          '</div>'
        );
      }
    },

    "TH-OS02": {
      theme: "os",
      appName: "File Explorer & 7-Zip",
      fileName: "C:\\Users\\SinhVien\\CSE122_2026",
      tabs: ["View → Extensions", "Cây 3 cấp", "Đường dẫn", "NTFS & Nén .zip"],
      defaultTab: 0,
      tools: [
        { step: 0, label: "Bật File name extensions", tab: 0 },
        { step: 1, label: "Tạo cây 3 cấp không dấu", tab: 1 },
        { step: 2, label: "Kiểm Tuyệt đối & Tương đối", tab: 2 },
        { step: 3, label: "Kiểm NTFS & Nén .zip", tab: 3 }
      ],
      renderCanvas: function (s) {
        var s0 = hasStep(s, 0), s1 = hasStep(s, 1), s2 = hasStep(s, 2), s3 = hasStep(s, 3);
        return (
          '<div class="sim-os-panel">' +
            '<div class="sim-explorer-bar"><span>📁 ' + (s1 ? "D:\\CSE122_MSSV\\ThucHanh\\Ch2" : "D:\\Downloads") + '</span><span>Extensions: <b>' + (s0 ? "ON" : "OFF (Nguy hiểm)") + '</b></span></div>' +
            '<div class="sim-split-mini">' +
              '<div class="sim-mini-card"><strong>Cấu trúc thư mục</strong>' +
                '<pre class="sim-tree">' + (s1
                  ? 'CSE122_MSSV/\n├─ 01_LyThuyet/\n│  └─ 2026-12-19_Chuong2.pdf\n├─ 02_ThucHanh/\n│  └─ Ch2/\n└─ 03_TaiLieu/'
                  : 'Downloads/\n├─ ' + (s0 ? '⚠ HoaDon.pdf.exe  [ĐUÔI KÉP NGUY HIỂM!]' : 'HoaDon.pdf (ẩn đuôi .exe!)') + '\n└─ BaiTap.docx') + '</pre></div>' +
              '<div class="sim-mini-card"><strong>Kiểm chứng đường dẫn &amp; Phân vùng</strong>' +
                '<p>Tuyệt đối: <code>' + (s2 ? 'D:\\CSE122_MSSV\\01_LyThuyet\\2026-12-19_Chuong2.pdf' : 'Chưa kiểm chứng') + '</code></p>' +
                '<p>Tương đối (từ Ch2): <code>' + (s2 ? '..\\..\\01_LyThuyet\\2026-12-19_Chuong2.pdf' : '—') + '</code></p>' +
                '<p>Ổ D: <b>' + (s3 ? 'NTFS (hỗ trợ tệp > 4GB) • Đã nén MSSV_TH-OS02.zip' : 'Chưa kiểm định phân vùng') + '</b></p></div>' +
            '</div>' +
          '</div>'
        );
      }
    },

    "TH-OS03": {
      theme: "os",
      appName: "PowerShell / Bash Terminal (CLI)",
      fileName: "PS C:\\Users\\SinhVien\\CSE122>",
      tabs: ["Điều hướng (cd/ls)", "Tạo tệp (mkdir)", "Wildcard (*)", "Redirect & Pipe", "Xuất Tree"],
      defaultTab: 0,
      tools: [
        { step: 0, label: "pwd • ls • cd ..", tab: 0 },
        { step: 1, label: "mkdir & tạo .txt/.log", tab: 1 },
        { step: 2, label: "cp *.txt & mv *.log", tab: 2 },
        { step: 3, label: "ls > report.txt | grep", tab: 3 },
        { step: 4, label: "tree /f & Lưu báo cáo", tab: 4 }
      ],
      renderCanvas: function (s) {
        var s0 = hasStep(s, 0), s1 = hasStep(s, 1), s2 = hasStep(s, 2), s3 = hasStep(s, 3), s4 = hasStep(s, 4);
        var lines = ['Windows PowerShell — CSE122 CLI Practice Sandbox'];
        if (s0) lines.push('PS C:\\CSE122> pwd && ls', 'Path: C:\\CSE122   [Logs]  [Docs]  README.md');
        if (s1) lines.push('PS C:\\CSE122> mkdir Archive; New-Item app.log, note.txt, data.csv', 'Created: Archive/, app.log, note.txt, data.csv');
        if (s2) lines.push('PS C:\\CSE122> cp *.txt Docs\\; mv *.log Logs\\', 'Copied 1 .txt -> Docs\\ | Moved 1 .log -> Logs\\');
        if (s3) lines.push('PS C:\\CSE122> ls Logs > report.txt; Select-String "ERROR" Logs\\app.log | tee -Append report.txt', 'Filtered 2 ERROR lines >> report.txt');
        if (s4) lines.push('PS C:\\CSE122> tree /f', '├─Docs\\note.txt  ├─Logs\\app.log  └─report.txt   [OK: 5/5 bước]');
        if (!s0 && !s1 && !s2 && !s3 && !s4) {
          lines.push('PS C:\\CSE122> _   (Nhấp các lệnh CLI trên thanh công cụ để thực thi từng bước)');
        }
        return '<div class="sim-terminal"><pre>' + esc(lines.join("\n")) + '</pre></div>';
      }
    },

    /* ==================== CHƯƠNG 3: MẠNG & DEVTOOLS ==================== */
    "TH-NET01": {
      theme: "net",
      appName: "Network CLI (ipconfig • ping • nslookup • tracert)",
      fileName: "cmd.exe — CSE122 Network Diagnostics",
      tabs: ["ipconfig /all", "ping -n 10", "nslookup DNS", "tracert Hop"],
      defaultTab: 0,
      tools: [
        { step: 0, label: "Chạy ipconfig /all", tab: 0 },
        { step: 1, label: "Ping 4 đích (RTT)", tab: 1 },
        { step: 2, label: "nslookup (Default vs 1.1.1.1)", tab: 2 },
        { step: 3, label: "tracert -d 8.8.8.8", tab: 3 }
      ],
      renderCanvas: function (s) {
        var s0 = hasStep(s, 0), s1 = hasStep(s, 1), s2 = hasStep(s, 2), s3 = hasStep(s, 3);
        var lines = ['C:\\Users\\CSE122> # Phòng chẩn đoán đường truyền mạng TCP/IP'];
        if (s0) lines.push('C:\\> ipconfig /all', '  Adapter: Wi-Fi | MAC: 3C-52-82-A1-09-F4 | DHCP: Yes', '  IPv4: 192.168.1.24 (RFC 1918 Private) | Mask: 255.255.255.0 (/24)', '  Default Gateway: 192.168.1.1 | DNS: 192.168.1.1, 8.8.8.8');
        if (s1) lines.push('C:\\> ping -n 10 (4 đích)', '  127.0.0.1 -> Avg 0ms | 192.168.1.1 -> Avg 2ms | 8.8.8.8 -> Avg 28ms | example.com -> Avg 184ms (0% loss)');
        if (s2) lines.push('C:\\> nslookup wikipedia.org 1.1.1.1', '  Server: one.one.one.one (1.1.1.1) -> Answer: 103.102.166.224 (IPv4) / 2001:df2:e500:ed1a::1');
        if (s3) lines.push('C:\\> tracert -d 8.8.8.8', '  1: 2ms 192.168.1.1 (Router LAN)  2: 6ms 113.160.x.x (ISP)  3: * * * (ICMP blocked)  8: 27ms 8.8.8.8 [OK]');
        if (!s0 && !s1 && !s2 && !s3) lines.push('C:\\> _   (Chạy lần lượt 4 lệnh chẩn đoán mạng trên thanh công cụ)');
        return '<div class="sim-terminal sim-terminal--net"><pre>' + esc(lines.join("\n")) + '</pre></div>';
      }
    },

    "TH-NET02": {
      theme: "net",
      appName: "Chrome DevTools (F12 • Network & TLS)",
      fileName: "DevTools — Network Inspector",
      tabs: ["Network (All)", "Redirect 301 / 404", "Waterfall & Img", "Security (TLS)"],
      defaultTab: 0,
      tools: [
        { step: 0, label: "Disable Cache • GET 200", tab: 0 },
        { step: 1, label: "Bắt 301 → HTTPS & 404", tab: 1 },
        { step: 2, label: "Lọc Img & Waterfall", tab: 2 },
        { step: 3, label: "Soi Chứng chỉ TLS (CA)", tab: 3 }
      ],
      renderCanvas: function (s) {
        var s0 = hasStep(s, 0), s1 = hasStep(s, 1), s2 = hasStep(s, 2), s3 = hasStep(s, 3);
        return (
          '<div class="sim-devtools">' +
            '<div class="sim-devtools__bar"><span>● Record</span><span>' + (s0 ? "☑ Disable cache ☑ Preserve log" : "☐ Disable cache") + '</span><span>Filter: ' + (s2 ? "Img" : "All") + '</span></div>' +
            '<table class="sim-dark-table"><thead><tr><th>Name / URL</th><th>Status</th><th>Method</th><th>Type</th><th>Timing / Waterfall</th></tr></thead><tbody>' +
              (s0 ? '<tr><td class="mono">https://example.com/</td><td><span class="sim-http sim-http--200">200 OK</span></td><td>GET</td><td>document</td><td><span class="sim-wf" style="width:32%">42 ms (SSL 18ms)</span></td></tr>' : '<tr><td colspan="5" class="sim-muted-raw">Bấm <strong>Disable Cache • GET 200</strong> để bắt gói tin HTTP đầu tiên...</td></tr>') +
              (s1 ? '<tr><td class="mono">http://wikipedia.org/</td><td><span class="sim-http sim-http--301">301 Moved</span></td><td>GET</td><td>redirect</td><td>Location: https://www.wikipedia.org/</td></tr>' +
                    '<tr><td class="mono">/wiki/Trang_Khong_Ton_Tai</td><td><span class="sim-http sim-http--404">404 Not Found</span></td><td>GET</td><td>document</td><td>Client error 4xx</td></tr>' : '') +
              (s2 ? '<tr><td class="mono">Internet_map_1024.jpg</td><td><span class="sim-http sim-http--200">200 OK</span></td><td>GET</td><td>img (412 KB)</td><td><span class="sim-wf sim-wf--img" style="width:78%">DNS 12 • TTFB 64 • DL 140ms</span></td></tr>' : '') +
            '</tbody></table>' +
            (s3 ? '<div class="sim-tls-box">🔒 <strong>Certificate is valid (TLS 1.3)</strong> • Issued To: <code>*.wikipedia.org</code> • Issued By (CA): <code>DigiCert Global G2 TLS RSA SHA256</code> • Expires: <code>2027-04-18</code></div>' : '') +
          '</div>'
        );
      }
    },

    "TH-NET03": {
      theme: "net",
      appName: "Google Search, Scholar & Cloud Drive",
      fileName: "CSE122_TramVucToi_Cloud",
      tabs: ["Search Operators", "Google Scholar", "Cây Cloud Drive", "Share Viewer"],
      defaultTab: 0,
      tools: [
        { step: 0, label: 'site:edu.vn filetype:pdf', tab: 0 },
        { step: 1, label: "Trích dẫn APA Scholar", tab: 1 },
        { step: 2, label: "Tạo 3 thư mục Cloud", tab: 2 },
        { step: 3, label: "Share Viewer & Ẩn danh", tab: 3 }
      ],
      renderCanvas: function (s) {
        var s0 = hasStep(s, 0), s1 = hasStep(s, 1), s2 = hasStep(s, 2), s3 = hasStep(s, 3);
        return (
          '<div class="sim-os-panel">' +
            '<div class="sim-search-bar">🔍 <code>' + (s0 ? '"mô hình TCP/IP" site:edu.vn filetype:pdf -quangcao' : 'Nhập chuỗi toán tử tìm kiếm học thuật...') + '</code></div>' +
            '<div class="sim-split-mini">' +
              '<div class="sim-mini-card"><strong>Học thuật &amp; Trích dẫn</strong>' +
                '<p>' + (s0 ? '✓ Lọc đúng 14 giáo trình PDF từ tên miền <code>.edu.vn</code>' : 'Chưa áp dụng toán tử lọc') + '</p>' +
                '<p>' + (s1 ? '✓ APA: <em>Nguyen, T. A. (2024). Submarine Cable Networks in Higher Education. IEEE Access.</em>' : 'Chưa trích xuất nguồn Scholar') + '</p></div>' +
              '<div class="sim-mini-card"><strong>Google Drive / OneDrive</strong>' +
                '<p>' + (s2 ? '📁 01_TaiLieu_ThamKhao • 📁 02_BanThao_Nhom • 📁 03_BaoCao_XuatBan (có Comment)' : 'Chưa tạo cây 3 thư mục chuẩn') + '</p>' +
                '<p>' + (s3 ? '<span class="sim-pill sim-pill--ok">Anyone with link → Viewer ✓</span> (Đã kiểm ở ẩn danh)' : '<span class="sim-pill">Chưa cấu hình quyền chia sẻ</span>') + '</p></div>' +
            '</div>' +
          '</div>'
        );
      }
    },

    "TH-NET04": {
      theme: "net",
      appName: "Digital Workspace (Email BLUF • Kanban • Forms)",
      fileName: "CSE122_TH-NET04_Workspace",
      tabs: ["Email BLUF", "Meeting MoM", "Kanban (WIP)", "Forms → Sheets"],
      defaultTab: 0,
      tools: [
        { step: 0, label: "Email BLUF + BCC + Filter", tab: 0 },
        { step: 1, label: "Agenda 30p & MoM 4 cột", tab: 1 },
        { step: 2, label: "Bảng Kanban 3 cột (WIP)", tab: 2 },
        { step: 3, label: "Forms Validation → Clean", tab: 3 }
      ],
      renderCanvas: function (s) {
        var s0 = hasStep(s, 0), s1 = hasStep(s, 1), s2 = hasStep(s, 2), s3 = hasStep(s, 3);
        return (
          '<div class="sim-os-panel">' +
            '<div class="sim-mini-card"><strong>Email chuẩn BLUF &amp; Điều phối họp</strong>' +
              '<p>' + (s0 ? '✓ Subject: <code>[CSE122] Đề xuất duyệt ngân sách Q1</code> • BCC 25 doanh nghiệp (chống rò rỉ) • Auto-Label + OOO bật.' : 'Chưa soạn email chuẩn BLUF / BCC') + '</p>' +
              '<p>' + (s1 ? '✓ Agenda 30p • MoM 4 cột (1 Owner duy nhất) • Bắt đủ 3 lỗi tóm tắt AI.' : 'Chưa tạo Agenda & Biên bản MoM') + '</p></div>' +
            '<div class="sim-kanban">' +
              '<div><span>TO DO</span>' + (s2 ? '<p>Chuẩn hóa slide báo cáo • Minh An</p><p>Kiểm thử link Drive • Lan</p>' : '<p class="sim-muted-raw">Trống</p>') + '</div>' +
              '<div><span>DOING (WIP ≤ 2)</span>' + (s2 ? '<p>Hoàn thiện bảng kinh phí • Ngọc</p><p>Rà soát MoM • Nam</p>' : '<p class="sim-muted-raw">Trống</p>') + '</div>' +
              '<div><span>DONE</span>' + (s2 ? '<p>Gửi thư mời BCC • Huy ✓</p>' : '<p class="sim-muted-raw">Trống</p>') + '</div>' +
            '</div>' +
            (s3 ? '<div class="sim-callout-ok">✓ Forms-to-Sheet: 3 phản hồi chuẩn hóa chảy vào <code>Raw_Responses</code> → tách <code>TongHop_Clean</code> có công thức thống kê.</div>' : '') +
          '</div>'
        );
      }
    },

    /* ==================== CHƯƠNG 4: AN TOÀN & BẢO MẬT ==================== */
    "TH-SEC01": {
      theme: "sec",
      appName: "Security Vault • Bitwarden & TOTP 2FA",
      fileName: "CSE122_TH-SEC01_AccountShield.pdf",
      tabs: ["HIBP Audit", "Passphrase ≥16", "Password Vault", "2FA TOTP", "Redact Ảnh"],
      defaultTab: 0,
      tools: [
        { step: 0, label: "Quét HIBP rò rỉ", tab: 0 },
        { step: 1, label: "Tạo Passphrase ≥16 ký tự", tab: 1 },
        { step: 2, label: "Lưu Vault mật khẩu riêng", tab: 2 },
        { step: 3, label: "Bật 2FA TOTP + Recovery", tab: 3 },
        { step: 4, label: "Che mờ (Redact) QR/Pass", tab: 4 }
      ],
      renderCanvas: function (s) {
        var s0 = hasStep(s, 0), s1 = hasStep(s, 1), s2 = hasStep(s, 2), s3 = hasStep(s, 3), s4 = hasStep(s, 4);
        return (
          '<div class="sim-os-panel">' +
            '<div class="sim-kpi-cards">' +
              '<div class="sim-kpi-box"><span>HIBP Breach Check</span><strong>' + (s0 ? "2 rò rỉ cũ • Đã lập DS" : "Chưa quét") + '</strong></div>' +
              '<div class="sim-kpi-box"><span>Entropy Passphrase</span><strong>' + (s1 ? "94 bits • Mạnh" : "24 bits • Yếu") + '</strong></div>' +
              '<div class="sim-kpi-box"><span>2FA TOTP (30s)</span><strong>' + (s3 ? (s4 ? "••• ••• (Che mờ)" : "482 917") : "Chưa bật") + '</strong></div>' +
            '</div>' +
            '<div class="sim-mini-card">' +
              '<strong>Bitwarden / KeePassXC Vault</strong>' +
              '<p>Master Passphrase: <code class="' + (s4 ? "sim-blur" : "") + '">' + (s1 ? 'SanHo-DenBien#49-TauNgam!' : '12345678 (Rủi ro Brute-force)') + '</code></p>' +
              '<p>Mật khẩu sinh ngẫu nhiên: <code>' + (s2 ? (s4 ? '████████████████ (Đã Redact)' : 'k9$mP2!vQ8#xL4@wR7') : 'Đang dùng trùng mật khẩu') + '</code></p>' +
              '<p>Recovery Codes: <span>' + (s3 ? (s4 ? '✓ Đã che mờ trên ảnh nộp & lưu ngoại tuyến' : 'A4F9-K2M1 • B8Q2-Z9X4 (Cần che trước khi nộp!)') : 'Chưa tạo mã khôi phục') + '</span></p>' +
            '</div>' +
          '</div>'
        );
      }
    },

    "TH-SEC02": {
      theme: "sec",
      appName: "Phishing Triage & Backup 3-2-1 Lab",
      fileName: "CSE122_TH-SEC02_Phishing_321.pdf",
      tabs: ["Soi Email (5 điểm)", "Phân tích URL", "Ma trận 3-2-1", "Restore Test"],
      defaultTab: 0,
      tools: [
        { step: 0, label: "Soi 5 điểm Phishing", tab: 0 },
        { step: 1, label: "Bắt Subdomain Spoofing", tab: 1 },
        { step: 2, label: "Lập ma trận Sao lưu 3-2-1", tab: 2 },
        { step: 3, label: "Chạy Restore Test (RTO)", tab: 3 }
      ],
      renderCanvas: function (s) {
        var s0 = hasStep(s, 0), s1 = hasStep(s, 1), s2 = hasStep(s, 2), s3 = hasStep(s, 3);
        return (
          '<div class="sim-os-panel">' +
            '<div class="sim-mail-inspect">' +
              '<div class="sim-mail-row"><span>From:</span> <code class="' + (s0 ? "sim-flag-red" : "") + '">daotao-support@portal-edu-vn.verify-acc.xyz</code> ' + (s0 ? '<span class="sim-tag-err">Giả mạo tên miền</span>' : '') + '</div>' +
              '<div class="sim-mail-row"><span>Subject:</span> <strong class="' + (s0 ? "sim-flag-red" : "") + '">[KHẨN] Khóa tài khoản sinh viên sau 15 phút nếu không xác nhận!</strong></div>' +
              '<div class="sim-mail-row"><span>Link hover:</span> <code>https://portal.edu.vn.<b class="' + (s1 ? "sim-flag-red" : "") + '">verify-login.xyz</b>/steal</code> ' + (s1 ? '<span class="sim-tag-err">Subdomain Spoofing</span>' : '') + '</div>' +
            '</div>' +
            '<div class="sim-kpi-cards">' +
              '<div class="sim-kpi-box"><span>3 Bản sao</span><strong>' + (s2 ? "Laptop + SSD rời + Cloud" : "Chỉ 1 bản gốc") + '</strong></div>' +
              '<div class="sim-kpi-box"><span>2 Phương tiện</span><strong>' + (s2 ? "SSD nội bộ & Ổ rời/Cloud" : "Chưa phân bổ") + '</strong></div>' +
              '<div class="sim-kpi-box"><span>1 Offsite &amp; RTO</span><strong>' + (s3 ? "Khôi phục 42 giây ✓" : (s2 ? "OneDrive Version History" : "Chưa kiểm thử")) + '</strong></div>' +
            '</div>' +
          '</div>'
        );
      }
    },

    "TH-SEC03": {
      theme: "sec",
      appName: "Data Governance • NĐ 13/2023 & Safe AI",
      fileName: "CSE122_TH-SEC03_ND13_SafeAI.pdf",
      tabs: ["Phân loại NĐ 13", "Redaction Log", "Prompt CGSE", "Checklist 12 tiêu chí"],
      defaultTab: 0,
      tools: [
        { step: 0, label: "Phân loại 10 TL (4 cấp)", tab: 0 },
        { step: 1, label: "Suppress/Tokenize PII", tab: 1 },
        { step: 2, label: "Prompt CGSE dữ liệu sạch", tab: 2 },
        { step: 3, label: "Checklist 12 tiêu chí AI", tab: 3 }
      ],
      renderCanvas: function (s) {
        var s0 = hasStep(s, 0), s1 = hasStep(s, 1), s2 = hasStep(s, 2), s3 = hasStep(s, 3);
        return (
          '<div class="sim-os-panel">' +
            '<table class="sim-dark-table"><thead><tr><th>Tài liệu / Cột</th><th>Cấp độ NĐ 13</th><th>Kỹ thuật xử lý</th><th>Quyền dùng AI</th></tr></thead><tbody>' +
              '<tr><td>TL-01 Hồ sơ sức khỏe</td><td>' + (s0 ? '<span class="sim-tag-err">Nhạy cảm (Mật)</span>' : 'Chưa phân loại') + '</td><td>' + (s1 ? "Suppress (Xóa cột)" : "Nguyên gốc") + '</td><td>Cấm Free AI</td></tr>' +
              '<tr><td>TL-04 Bảng công NV</td><td>' + (s0 ? '<span class="sim-tag-warn">Nội bộ • PII cơ bản</span>' : 'Chưa phân loại') + '</td><td>' + (s1 ? "Tokenize (NV-001)" : "Nguyên gốc") + '</td><td>Enterprise AI sau ẩn danh</td></tr>' +
              '<tr><td>TL-09 Thông cáo báo chí</td><td>' + (s0 ? '<span class="sim-pill sim-pill--ok">Công khai</span>' : 'Chưa phân loại') + '</td><td>Giữ nguyên</td><td>Được phép</td></tr>' +
            '</tbody></table>' +
            (s2 ? '<div class="sim-mini-card"><strong>Prompt CGSE an toàn:</strong> <code>Chỉ gửi Schema [Ma_NV, Gio_OT, Phong_Ban] đã ẩn danh → AI trả công thức Excel chạy cục bộ.</code></div>' : '') +
            (s3 ? '<div class="sim-callout-ok">✓ Đạt 12/12 tiêu chí chống Shadow AI, Indirect Prompt Injection, Macro .xlsm (MOTW) và OOD Human-in-the-Loop.</div>' : '') +
          '</div>'
        );
      }
    },

    /* ==================== CHƯƠNG 5: THUẬT TOÁN ==================== */
    "TH-ALG01": {
      theme: "algo",
      appName: "Flowchart & IPO Studio (ISO / Mermaid)",
      fileName: "CSE122_TH-ALG01_IPO_Flowchart",
      tabs: ["Bảng IPO", "Giả mã chuẩn", "Lưu đồ ISO", "Kiểm thử 4 ca"],
      defaultTab: 0,
      tools: [
        { step: 0, label: "Lập bảng Input-Process-Output", tab: 0 },
        { step: 1, label: "Viết giả mã BEGIN/IF/END", tab: 1 },
        { step: 2, label: "Vẽ Lưu đồ 4 khối ISO", tab: 2 },
        { step: 3, label: "Chạy 4 ca biên (h=-50..9500)", tab: 3 }
      ],
      renderCanvas: function (s) {
        var s0 = hasStep(s, 0), s1 = hasStep(s, 1), s2 = hasStep(s, 2), s3 = hasStep(s, 3);
        return (
          '<div class="sim-algo-grid">' +
            '<div class="sim-mini-card"><strong>1. Phân tích IPO &amp; Lưu đồ ISO</strong>' +
              '<p>Input: <code>' + (s0 ? 'h (độ sâu mét, hợp lệ 0 ≤ h ≤ 11000)' : 'Chưa xác định ràng buộc') + '</code></p>' +
              (s2
                ? '<div class="sim-flow-chain"><span class="sim-f-oval">BEGIN</span>→<span class="sim-f-io">INPUT h</span>→<span class="sim-f-dec">h &lt; 0?</span>→<span class="sim-f-proc">Phân tầng độ sâu</span>→<span class="sim-f-oval">END</span></div>'
                : '<p class="sim-muted-raw">Chưa vẽ lưu đồ 4 ký hiệu chuẩn ISO...</p>') +
            '</div>' +
            '<div class="sim-mini-card"><strong>2. Giả mã &amp; 4 ca kiểm thử</strong>' +
              (s1 ? '<pre class="sim-code-mini">IF h &lt; 0 THEN OUTPUT "Lỗi"\nELSE IF h &lt;= 6000 THEN OUTPUT "Tầng Đáy"\nELSE OUTPUT "Rãnh Mariana"</pre>' : '<p class="sim-muted-raw">Chưa chuyển sang giả mã...</p>') +
              (s3 ? '<div class="sim-kpi-strip"><span>h=-50: <b>Lỗi ✓</b></span><span>h=4500: <b>Đáy sâu ✓</b></span><span>h=7800: <b>Rãnh ✓</b></span><span>h=9500: <b>Cảnh báo ✓</b></span></div>' : '') +
            '</div>' +
          '</div>'
        );
      }
    },

    "TH-ALG02": {
      theme: "algo",
      appName: "Trace Table & Loop Debugger (Python)",
      fileName: "CSE122_TH-ALG02_SeismicFilter.py",
      tabs: ["Trace Table (7 lượt)", "Lỗi Infinite Loop", "10 Trạm cảm biến", "Đối chiếu Python"],
      defaultTab: 0,
      tools: [
        { step: 0, label: "Chạy Trace i = 0..7", tab: 0 },
        { step: 1, label: "Bắt lỗi vô hạn tại i = 2", tab: 1 },
        { step: 2, label: "Lọc nhiễu <0 & chống /0", tab: 2 },
        { step: 3, label: "Chạy Python: 8/10 • 91.2 kJ", tab: 3 }
      ],
      renderCanvas: function (s) {
        var s0 = hasStep(s, 0), s1 = hasStep(s, 1), s2 = hasStep(s, 2), s3 = hasStep(s, 3);
        return (
          '<div class="sim-os-panel">' +
            '<table class="sim-dark-table"><thead><tr><th>i</th><th>x = A[i]</th><th>x ≥ 0?</th><th>valid_cnt</th><th>total (kJ)</th><th>Ghi chú vết</th></tr></thead><tbody>' +
              (s0
                ? '<tr><td>0</td><td>42.5</td><td>True</td><td>1</td><td>42.5</td><td>Cộng dồn mẫu hợp lệ</td></tr>' +
                  '<tr><td>1</td><td>68.0</td><td>True</td><td>2</td><td>110.5</td><td>Cập nhật max = 68.0</td></tr>' +
                  '<tr class="' + (s1 ? "sim-row-warn" : "") + '"><td>2</td><td><b>-99</b></td><td>False</td><td>2</td><td>110.5</td><td>' + (s1 ? "⚠ Nếu đặt i+=1 trong IF → LẶP VÔ HẠN!" : "Bỏ qua nhiễu âm") + '</td></tr>' +
                  '<tr><td>4</td><td><b>91.2</b></td><td>True</td><td>4</td><td>274.1</td><td>Cực đại mới tại chỉ số 4</td></tr>' +
                  '<tr><td>7</td><td>—</td><td>Stop</td><td>6</td><td>398.4</td><td>Kết thúc vòng lặp (i == n)</td></tr>'
                : '<tr><td colspan="6" class="sim-muted-raw">Bấm <strong>Chạy Trace i = 0..7</strong> để mô phỏng bảng vết SEISMIC-FILTER...</td></tr>') +
            '</tbody></table>' +
            (s2 || s3
              ? '<div class="sim-kpi-strip">' +
                  '<span>Mẫu hợp lệ: <b>' + (s3 ? "8/10" : "Đang lọc <0") + '</b></span>' +
                  '<span>Cực đại: <b>' + (s3 ? "91.2 kJ (i=4)" : "Dùng > chặt") + '</b></span>' +
                  '<span>Cảnh báo: <b>' + (s3 ? "2 Cam • 2 Đỏ ✓" : "Chống chia 0") + '</b></span>' +
                '</div>'
              : '') +
          '</div>'
        );
      }
    },

    "TH-ALG03": {
      theme: "algo",
      appName: "Search & Sort Benchmark (assert 6/6)",
      fileName: "CSE122_TH-ALG03_SearchSort.py",
      tabs: ["Sắp xếp (i=0..5)", "Binary Search Trace", "3 Lớp Test (FAIL)", "Sửa <= & Pass 6/6"],
      defaultTab: 0,
      tools: [
        { step: 0, label: "Mô phỏng Sort i=0..5", tab: 0 },
        { step: 1, label: "Trace Binary (10200 & 8500)", tab: 1 },
        { step: 2, label: "Bắt 3 ca FAIL (TC02–04)", tab: 2 },
        { step: 3, label: "Sửa left <= right (6/6)", tab: 3 }
      ],
      renderCanvas: function (s) {
        var s0 = hasStep(s, 0), s1 = hasStep(s, 1), s2 = hasStep(s, 2), s3 = hasStep(s, 3);
        var arr = s0 ? [3200, 5400, 7100, 8900, 10200, 10900] : [8900, 3200, 10900, 5400, 10200, 7100];
        return (
          '<div class="sim-os-panel">' +
            '<div class="sim-arr-row">' +
              arr.map(function (v, idx) {
                var hl = s1 && v === 10200 ? " is-target" : "";
                return '<div class="sim-arr-cell' + hl + '"><small>[' + idx + ']</small><strong>' + v + '</strong></div>';
              }).join("") +
            '</div>' +
            '<div class="sim-split-mini">' +
              '<div class="sim-mini-card"><strong>Binary Search Trace</strong>' +
                '<p>x1 = 10200: ' + (s1 ? '<b>Tìm thấy sau 2 bước (mid=4) ✓</b>' : 'Chưa chạy trace') + '</p>' +
                '<p>x2 = 8500: ' + (s1 ? '<b>Không tồn tại (dừng khi left &gt; right) ✓</b>' : '—') + '</p></div>' +
              '<div class="sim-mini-card"><strong>Kiểm thử hồi quy (assert)</strong>' +
                '<p>Điều kiện vòng lặp: <code>' + (s3 ? 'while left <= right:' : 'while left < right:  # LỖI BIÊN') + '</code></p>' +
                '<p>' + (s3 ? '<span class="sim-pill sim-pill--ok">PASS 6/6 assert ✓</span>' : (s2 ? '<span class="sim-tag-err">FAIL: TC02, TC03, TC04 (bỏ sót left==right)</span>' : 'Chưa chạy bộ test 3 lớp')) + '</p></div>' +
            '</div>' +
          '</div>'
        );
      }
    }
  };

  /* ------------------------------------------------------------
     6 Bài Học thử tiêu biểu phủ khắp 5 chương (Visitor Preview & Trang chủ)
     ------------------------------------------------------------ */
  var VISITOR_DEMOS = [
    {
      id: "TH-W04",
      chapter: "Chương 1 • Word & Excel",
      oceanZone: "Tầng 1 (0–200m) • Word & Excel",
      badge: "Word Mail Merge",
      title: "Trộn thư mời & Thẻ tham dự hàng loạt",
      shortDesc: "Kết nối danh sách Excel, chèn Merge Field, định dạng Switch và xem trước từng bản ghi.",
      steps: [
        "Chuẩn hóa bảng nguồn DS_ThoLan.xlsx gồm 10 bản ghi hợp lệ.",
        "Dựng phôi thư A4 kèm bảng thông tin thẻ 2×5.",
        "Kết nối Select Recipients và chèn Merge Field Họ tên, Đơn vị.",
        "Cấu hình Formatting Switches (\\* Upper, \\@ dd/MM/yyyy, \\# #,##0).",
        "Xem Preview Results từng người và Finish & Merge 10 trang."
      ]
    },
    {
      id: "TH-E01",
      chapter: "Chương 1 • Excel",
      oceanZone: "Tầng 1 (0–200m) • Excel",
      badge: "Excel Công thức",
      title: "Lập bảng điểm & Xét điều kiện tự động",
      shortDesc: "Tính điểm tổng kết bằng địa chỉ tuyệt đối, bắt điểm liệt bằng IF(AND) và tô màu cảnh báo.",
      steps: [
        "Tính cột Tổng kết bằng =ROUND(D6*$D$3 + E6*$E$3 + F6*$F$3, 1).",
        "Dùng =IF(AND(G6>=5, MIN(D6:F6)>=4), \"Đạt\", \"Chưa đạt\") bắt điểm liệt.",
        "Xếp hạng học lực và tính học bổng bằng hàm IF lồng nhau.",
        "Thống kê tỷ lệ % xếp loại lớp bằng COUNTIF.",
        "Áp dụng Conditional Formatting tô đỏ điểm < 4 và tô vàng Chưa đạt."
      ]
    },
    {
      id: "TH-OS03",
      chapter: "Chương 2 • Hệ điều hành",
      oceanZone: "Tầng 2 (200–1.000m) • Terminal CLI",
      badge: "PowerShell / Bash",
      title: "Tự động hóa quản lý tệp bằng dòng lệnh",
      shortDesc: "Di chuyển thư mục, tạo tệp, dùng ký tự đại diện *.txt/*.log và lọc nhật ký qua đường ống |.",
      steps: [
        "Dùng pwd, ls và cd để kiểm tra vị trí và duyệt cây thư mục.",
        "Tạo thư mục Archive và khởi tạo các tệp mẫu .txt, .log, .csv.",
        "Dùng wildcard *.txt, *.log để sao chép (cp) và di chuyển (mv) hàng loạt.",
        "Ghi kết quả ra report.txt bằng > và lọc lỗi ERROR bằng pipe |.",
        "Kiểm tra cấu trúc toàn cây bằng lệnh tree /f."
      ]
    },
    {
      id: "TH-NET02",
      chapter: "Chương 3 • Mạng & Internet",
      oceanZone: "Tầng 3 (1.000–4.000m) • DevTools",
      badge: "Chrome DevTools",
      title: "Quan sát HTTP 200 / 301 / 404 & Chứng chỉ TLS",
      shortDesc: "Mở thẻ Network F12 bắt gói tin chuyển hướng HTTPS, đọc biểu đồ Waterfall và soi chứng chỉ CA.",
      steps: [
        "Bật Disable cache & Preserve log, truy cập example.com để bắt mã 200 OK.",
        "Bắt chuỗi chuyển hướng 301 sang HTTPS và kiểm chứng mã lỗi 404 Not Found.",
        "Lọc tài nguyên Img và đọc pha DNS, SSL, TTFB trên biểu đồ Waterfall.",
        "Mở Certificate Viewer kiểm định tên miền, tổ chức CA và hạn hiệu lực TLS."
      ]
    },
    {
      id: "TH-SEC02",
      chapter: "Chương 4 • An toàn & Bảo mật",
      oceanZone: "Tầng 4 (4.000–6.000m) • Bảo mật",
      badge: "Phishing & 3-2-1",
      title: "Soi Email Phishing & Lập kế hoạch sao lưu 3-2-1",
      shortDesc: "Phát hiện tên miền giả mạo Subdomain Spoofing, thiết kế ma trận 3-2-1 và kiểm thử phục hồi.",
      steps: [
        "Kiểm tra 5 dấu hiệu Phishing trên tiêu đề, người gửi và yêu cầu khẩn cấp.",
        "Bóc tách tên miền gốc để phát hiện kỹ thuật Subdomain Spoofing.",
        "Thiết lập ma trận 3 bản sao — 2 phương tiện — 1 bản ngoại vi Offsite.",
        "Chạy Restore Test kiểm chứng khôi phục dữ liệu và đo thời gian RTO."
      ]
    },
    {
      id: "TH-ALG02",
      chapter: "Chương 5 • Tư duy thuật toán",
      oceanZone: "Tầng 5 (6.000–11.000m) • Thuật toán",
      badge: "Trace Table",
      title: "Mô phỏng vòng lặp & Bảng vết lọc dữ liệu nhiễu",
      shortDesc: "Chạy từng bước Trace Table, bắt lỗi lặp vô hạn khi bỏ sót biến đếm và đối chiếu kết quả Python.",
      steps: [
        "Chạy bảng vết Trace Table qua 7 phần tử mảng cảm biến chứa nhiễu -99.",
        "Phát hiện nguyên nhân lặp vô hạn tại i = 2 nếu đặt sai vị trí lệnh tăng i.",
        "Bổ sung điều kiện bỏ nhiễu < 0 và chống chia cho 0 trên 10 trạm.",
        "Chạy Python đối chiếu 8/10 mẫu hợp lệ và cực đại 91.2 kJ tại chỉ số 4."
      ]
    }
  ];

  function getConfig(practiceId, software) {
    if (practiceId && CONFIGS[practiceId]) return CONFIGS[practiceId];
    var sw = String(software || "").toLowerCase();
    if (sw.indexOf("excel") !== -1) return CONFIGS["TH-E01"];
    if (sw.indexOf("powerpoint") !== -1) return CONFIGS["TH-P01"];
    if (sw.indexOf("powershell") !== -1 || sw.indexOf("terminal") !== -1) return CONFIGS["TH-OS03"];
    if (sw.indexOf("devtools") !== -1) return CONFIGS["TH-NET02"];
    if (sw.indexOf("bitwarden") !== -1 || sw.indexOf("phishing") !== -1) return CONFIGS["TH-SEC02"];
    if (sw.indexOf("python") !== -1 || sw.indexOf("draw.io") !== -1) return CONFIGS["TH-ALG02"];
    return CONFIGS["TH-W04"];
  }

  function render(hostEl, practice, state, callbacks) {
    if (!hostEl || !practice) return;
    var cfg = getConfig(practice.id, practice.software);
    var checks = Array.isArray(state && state.stepChecks) ? state.stepChecks : [];
    var unlockedLimit = (state && typeof state.unlockedLimit === "number") ? state.unlockedLimit : null;
    var subState = (state && state.subState) || {};
    var totalSteps = (practice.steps && practice.steps.length) || cfg.tools.length;
    var nextIdx = checks.indexOf(false);
    if (nextIdx === -1) nextIdx = totalSteps;

    var activeTab = typeof subState.activeTab === "number" ? subState.activeTab : cfg.defaultTab;
    var activeTool = cfg.tools.find(function (t) { return t.step === nextIdx; });
    if (typeof subState.activeTab !== "number" && activeTool && typeof activeTool.tab === "number") {
      activeTab = activeTool.tab;
    }

    hostEl.className = "office office--sim office--" + cfg.theme;
    hostEl.setAttribute("role", "region");
    hostEl.setAttribute("aria-label", "Mô phỏng " + cfg.appName + " cho bài " + practice.id);

    var tabsHtml = cfg.tabs.map(function (tabName, idx) {
      return '<button type="button" class="office__tab-btn' + (idx === activeTab ? " is-active" : "") + '" data-sim-tab="' + idx + '">' + esc(tabName) + "</button>";
    }).join("");

    var toolsHtml = cfg.tools.map(function (tool) {
      var isDone = hasStep(checks, tool.step);
      var isLocked = unlockedLimit !== null && tool.step >= unlockedLimit;
      var isNext = !isDone && !isLocked && tool.step === nextIdx;
      var cls = "office__chip" + (isDone ? " is-done" : "") + (isNext ? " is-next" : "") + (isLocked ? " is-locked" : "");
      var prefix = isDone ? "✓ " : (isLocked ? "🔒 " : ("B" + (tool.step + 1) + " • "));
      return (
        '<button type="button" class="' + cls + '" data-sim-step="' + tool.step + '"' +
          (tool.tab != null ? ' data-sim-target-tab="' + tool.tab + '"' : "") +
          (isLocked ? ' data-sim-locked="1"' : "") + '>' +
          esc(prefix + tool.label) +
        "</button>"
      );
    }).join("");

    var canvasHtml = cfg.renderCanvas(checks, {
      mode: (state && state.mode) || "standard",
      studentName: (state && state.studentName) || "Nguyễn Minh An",
      studentUnit: (state && state.studentUnit) || "CSE122.01",
      subState: subState,
      practice: practice
    });

    var doneCount = countDone(checks);
    var statusText = unlockedLimit !== null
      ? ("Học thử " + Math.min(doneCount, unlockedLimit) + "/" + unlockedLimit + " bước mở")
      : ("Tiến độ mô phỏng: " + doneCount + "/" + totalSteps + " bước");

    hostEl.innerHTML =
      '<div class="office__titlebar">' +
        '<span class="office__brand-file"><strong>' + esc(practice.id) + '</strong> • ' + esc(cfg.appName) + '</span>' +
        '<div class="office__tabs" role="tablist" aria-label="Thanh thẻ ' + esc(cfg.appName) + '">' + tabsHtml + '</div>' +
      '</div>' +
      '<div class="office__ribbon" role="toolbar" aria-label="Công cụ thực hành theo bước">' +
        toolsHtml +
      '</div>' +
      '<div class="office__canvas">' + canvasHtml + '</div>' +
      '<div class="office__statusbar">' +
        '<span class="mono">' + esc(cfg.fileName) + '</span>' +
        '<span>' + esc(statusText) + '</span>' +
      '</div>';

    if (!hostEl.__simBound) {
      hostEl.__simBound = true;
      hostEl.addEventListener("click", function (e) {
        var ctx = hostEl.__simCtx;
        if (!ctx) return;

        var pagerBtn = e.target.closest("[data-sim-action]");
        if (pagerBtn) {
          var act = pagerBtn.getAttribute("data-sim-action");
          var cur = typeof ctx.subState.recIdx === "number" ? ctx.subState.recIdx : 0;
          var nextRec = act === "prev-rec"
            ? (cur - 1 + MERGE_RECORDS.length) % MERGE_RECORDS.length
            : (cur + 1) % MERGE_RECORDS.length;
          if (ctx.callbacks && typeof ctx.callbacks.onSubStateChange === "function") {
            ctx.callbacks.onSubStateChange("recIdx", nextRec);
          }
          return;
        }

        var tabBtn = e.target.closest("[data-sim-tab]");
        if (tabBtn) {
          var tIdx = Number(tabBtn.getAttribute("data-sim-tab"));
          if (ctx.callbacks && typeof ctx.callbacks.onSubStateChange === "function") {
            ctx.callbacks.onSubStateChange("activeTab", tIdx);
          }
          return;
        }

        var stepBtn = e.target.closest("[data-sim-step]");
        if (stepBtn) {
          var sIdx = Number(stepBtn.getAttribute("data-sim-step"));
          if (stepBtn.getAttribute("data-sim-locked") === "1") {
            if (ctx.callbacks && typeof ctx.callbacks.onLockedAction === "function") {
              ctx.callbacks.onLockedAction(sIdx);
            }
            return;
          }
          var targetTab = stepBtn.getAttribute("data-sim-target-tab");
          if (targetTab !== null && ctx.callbacks && typeof ctx.callbacks.onSubStateChange === "function") {
            ctx.callbacks.onSubStateChange("activeTab", Number(targetTab), true);
          }
          if (ctx.callbacks && typeof ctx.callbacks.onCompleteStep === "function") {
            ctx.callbacks.onCompleteStep(sIdx, stepBtn.textContent.replace(/^[✓🔒]\s*/, ""));
          }
        }
      });
    }

    hostEl.__simCtx = {
      practice: practice,
      subState: subState,
      callbacks: callbacks || {}
    };
  }

  global.THPPracticeSimulators = {
    render: render,
    getConfig: getConfig,
    getVisitorDemos: function () { return VISITOR_DEMOS.slice(); },
    getVisitorDemoById: function (id) {
      return VISITOR_DEMOS.find(function (d) { return d.id === id; }) || VISITOR_DEMOS[0];
    }
  };
})(window);
