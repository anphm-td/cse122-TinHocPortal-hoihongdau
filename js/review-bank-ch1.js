/* ============================================================
   TinHocPortal — review-bank-ch1.js
   Dữ liệu thẻ ôn tập Chương 1 (ch1-01 đến ch1-08).
   Tự gộp an toàn vào window.REVIEW_BANK (không ghi đè ch1-09a/b).
   Nguồn kiến thức: curriculum/standard/lessons/ch1-01..08*.md
   ============================================================ */
(function (global) {
  "use strict";

  global.REVIEW_BANK = Array.isArray(global.REVIEW_BANK) ? global.REVIEW_BANK : [];

  var ch1Cards = [
    {
      cardId: "ch1-01",
      lessonCode: "ch1-01",
      lessonTitle: "Định dạng đoạn văn bản",
      concept: "Phân biệt Enter/Shift+Enter, thụt lề đoạn và Tab Stops + Leader",
      trapMyth: "Enter tạo dòng mới nhưng không làm thay đổi cấu trúc đoạn.",
      oneLineRule: "Shift+Enter ngắt dòng; Enter tạo đoạn mới.",
      twinPair: { leftLabel: "Enter", leftNote: "Tạo đoạn mới", rightLabel: "Shift+Enter", rightNote: "Ngắt dòng trong cùng đoạn" },
      microFix: { prefix: "Muốn xuống hàng trong cùng đoạn, nhấn ", wrongToken: "Enter", rightToken: "Shift + Enter", suffix: "." },
      contrastPair: ["First line indent", "Hanging indent"],
      modes: {
        match: {
          pairs: [
            {
              left: "Ngắt dòng hiển thị nhưng vẫn chung một đoạn văn",
              right: "Shift + Enter"
            },
            {
              left: "Lùi dòng đầu của mọi đoạn mới vào 1.0–1.27 cm",
              right: "First line indent"
            },
            {
              left: "Giữ dòng đầu sát trái, lùi từ dòng 2 (APA/IEEE)",
              right: "Hanging indent"
            },
            {
              left: "Tạo dòng chấm biểu mẫu chốt thẳng sát lề phải 16 cm",
              right: "Right Tab + Leader"
            }
          ],
          distractor: "Ctrl + Enter",
          hint: "Ctrl + Enter dùng để ngắt sang trang mới; Shift + Enter chỉ ngắt dòng mềm trong cùng đoạn."
        },
        cloze: {
          template: "Bật ký tự ẩn Show/Hide ¶ bằng phím {{0}} để tránh gõ Space thừa. Khi tạo dòng dấu chấm biểu mẫu thẳng mép phải 16 cm, chọn {{1}} kèm Leader 2.",
          answers: ["Ctrl + Shift + 8", "Right Tab"],
          hint1: "Ô 1 là tổ hợp phím bật biểu tượng ¶; ô 2 là kiểu Tab căn sát mép phải.",
          wordBank: ["Ctrl + Shift + 8", "Ctrl + Enter", "Right Tab", "Left Tab", "Center Tab"]
        },
        pipeline: {
          prompt: "Sắp xếp đúng 4 bước tạo dòng dấu chấm biểu mẫu tự động bằng Tab Stops:",
          steps: [
            "Bôi đen tất cả các dòng biểu mẫu cần tạo dấu chấm",
            "Mở hộp thoại Paragraph và nhấn nút Tabs...",
            "Nhập vị trí dừng (VD: 16 cm), Alignment: Right và Leader: 2 (......)",
            "Nhấn Set → OK, đặt con trỏ cuối nhãn rồi nhấn phím Tab 1 lần"
          ],
          hint: "Bôi đen các dòng cần chỉnh trước, mở Tabs..., cấu hình mốc 16 cm rồi mới nhấn Set → OK và phím Tab."
        },
        spot_error: {
          prompt: "Nhật ký dàn trang đơn đề nghị theo chuẩn NĐ 30/2020. Bấm vào dòng thao tác sai:",
          lines: [
            { text: "1. Đổi khổ giấy sang A4 tại Layout → Size → A4", isError: false },
            { text: "2. Chỉnh lề trái 3.0 cm và bật Show/Hide ¶ để kiểm tra ký tự ẩn", isError: false },
            { text: "3. Nhấn Enter hai lần giữa mỗi đoạn để tạo khoảng cách thoáng đều", isError: true },
            { text: "4. Dùng Justify (Ctrl + J) và First line indent 1.27 cm cho nội dung", isError: false }
          ],
          errorExplain: "Không nhấn Enter hai lần để tạo dòng trắng thủ công (dễ dư dòng ở đầu trang mới); phải chỉnh Spacing After (ví dụ 6 pt) trong hộp thoại Paragraph."
        },
        rapid_contrast: [
          {
            prompt: "Xuống hàng giữ nguyên đoạn, không tách Spacing After",
            options: ["Shift + Enter", "Enter"],
            answer: "Shift + Enter"
          },
          {
            prompt: "Lùi dòng thứ 2 trở đi cho tài liệu tham khảo",
            options: ["First line indent", "Hanging indent"],
            answer: "Hanging indent"
          },
          {
            prompt: "Ngắt cứng sang trang A4 mới hoàn toàn",
            options: ["Shift + Enter", "Ctrl + Enter"],
            answer: "Ctrl + Enter"
          }
        ]
      },
      explanation: "Dùng Shift+Enter cho ngắt dòng mềm trong cùng đoạn, First line / Hanging indent để thụt lề tự động, Spacing After thay cho Enter thừa và Right Tab + Leader cho biểu mẫu phẳng mép phải.",
      feynmanPrompt: "Phân biệt First line indent và Hanging indent trong 1 câu ngắn.",
      feynmanRef: "First line indent lùi dòng đầu tiên của đoạn vào trong, còn Hanging indent giữ dòng đầu sát lề trái và lùi từ dòng thứ hai trở đi."
    },
    {
      cardId: "ch1-02",
      lessonCode: "ch1-02",
      lessonTitle: "Làm việc với bảng biểu",
      concept: "Xóa cấu trúc bảng, dàn trang No Border và lặp tiêu đề bảng nhiều trang",
      trapMyth: "Delete xóa cả dòng bảng khi đã chọn nguyên dòng.",
      oneLineRule: "Backspace xóa cấu trúc dòng; Delete chỉ xóa nội dung ô.",
      twinPair: { leftLabel: "Backspace", leftNote: "Xóa dòng hoặc cột đã chọn", rightLabel: "Delete", rightNote: "Giữ khung, xóa chữ trong ô" },
      microFix: { prefix: "Muốn xóa hẳn dòng bảng đã chọn, nhấn ", wrongToken: "Delete", rightToken: "Backspace", suffix: "." },
      contrastPair: ["Backspace", "Delete"],
      modes: {
        match: {
          pairs: [
            {
              left: "Xóa hẳn cấu trúc dòng hoặc cột đang bôi đen",
              right: "Backspace"
            },
            {
              left: "Chỉ xóa chữ bên trong ô, giữ nguyên khung bảng",
              right: "Delete"
            },
            {
              left: "Dàn Quốc hiệu – Tiêu ngữ và chữ ký 2 cột thẳng hàng",
              right: "Bảng 2 cột No Border"
            },
            {
              left: "Tự lặp dòng tiêu đề ở đầu trang sau của bảng dài",
              right: "Repeat Header Rows"
            }
          ],
          distractor: "AutoFit Window",
          hint: "AutoFit Window chỉ kéo giãn chiều rộng bảng vừa khung trang; xóa cấu trúc phải dùng Backspace."
        },
        cloze: {
          template: "Để xóa hẳn cấu trúc dòng đã bôi đen trong bảng Word, nhấn phím {{0}}. Với bảng dài nhiều trang, bật {{1}} ở dòng đầu tiên trong thẻ Table Layout.",
          answers: ["Backspace", "Repeat Header Rows"],
          hint1: "Ô 1 là phím xóa lùi (khác với Delete); ô 2 nằm trong nhóm Data của Table Layout.",
          wordBank: ["Backspace", "Delete", "Repeat Header Rows", "Split Table", "View Gridlines"]
        },
        pipeline: {
          prompt: "Sắp xếp 4 bước chuẩn hóa bảng danh sách 80 thiết bị trải dài 3 trang A4:",
          steps: [
            "Đặt Text Wrapping của bảng ở chế độ None trong Table Properties",
            "Bôi đen dòng tiêu đề đầu tiên của bảng",
            "Vào thẻ Table Layout → nhóm Data → bật Repeat Header Rows",
            "Vào Table Properties → thẻ Row → bỏ tích Allow row to break across pages"
          ],
          hint: "Đảm bảo Text Wrapping là None, chọn đúng dòng đầu, bật lặp tiêu đề rồi mới tắt cho phép ngắt đôi dòng."
        },
        spot_error: {
          prompt: "Một bạn xử lý bảng dài 3 trang nhưng sang trang 2 vẫn không thấy tiêu đề lặp lại. Bấm vào dòng sai:",
          lines: [
            { text: "1. Bôi đen dòng tiêu đề đầu tiên của bảng", isError: false },
            { text: "2. Vào Table Layout → bật Repeat Header Rows", isError: false },
            { text: "3. Nhấn Ctrl + Enter ngắt trang cứng ngay giữa bảng cho gọn", isError: true },
            { text: "4. Mở Table Properties → Row → bỏ tích Allow row to break across pages", isError: false }
          ],
          errorExplain: "Dùng Ctrl + Enter giữa bảng sẽ tách bảng thành 2 bảng rời nhau khiến Repeat Header Rows không hoạt động ở phần sau."
        },
        rapid_contrast: [
          {
            prompt: "Xóa mất cả khung dòng thừa đang bôi đen",
            options: ["Backspace", "Delete"],
            answer: "Backspace"
          },
          {
            prompt: "Thấy đường nét đứt mờ của bảng No Border khi soạn",
            options: ["View Gridlines", "Repeat Header Rows"],
            answer: "View Gridlines"
          },
          {
            prompt: "Tách 1 bảng thành 2 bảng độc lập tại dòng con trỏ",
            options: ["Split Cells", "Split Table"],
            answer: "Split Table"
          }
        ]
      },
      explanation: "Trong bảng Word, Delete chỉ xóa chữ còn Backspace xóa hẳn dòng/cột; bảng nhiều trang cần bật Repeat Header Rows (Text Wrapping = None) và bỏ tích Allow row to break across pages.",
      feynmanPrompt: "Vì sao bảng 2 cột No Border tốt hơn Space/Tab khi dàn Quốc hiệu và chữ ký?",
      feynmanRef: "Vì bảng 2 cột giữ mỗi khối văn bản căn giữa theo đúng trục ô riêng, không xô lệch khi đổi phông chữ hoặc xuất PDF, còn viền hoàn toàn ẩn khi in."
    },
    {
      cardId: "ch1-03",
      lessonCode: "ch1-03",
      lessonTitle: "Tạo mục lục tự động",
      concept: "Tách phân vùng Section Break, Link to Previous và cập nhật mục lục",
      trapMyth: "Page Break đủ để tách cách đánh số trang giữa các phần.",
      oneLineRule: "Section Break tạo vùng độc lập; Page Break chỉ sang trang.",
      twinPair: { leftLabel: "Section Break", leftNote: "Tách section và định dạng riêng", rightLabel: "Page Break", rightNote: "Ngắt trang trong cùng section" },
      microFix: { prefix: "Muốn đánh số trang riêng cho phần mới, chèn ", wrongToken: "Page Break", rightToken: "Section Break", suffix: "." },
      contrastPair: ["Section Break (Next Page)", "Page Break"],
      modes: {
        match: {
          pairs: [
            {
              left: "Gắn cấu trúc để Word tự đưa tiêu đề vào Mục lục",
              right: "Heading 1–3"
            },
            {
              left: "Tách riêng Bìa, Mục lục (i, ii) và Nội dung (1, 2)",
              right: "Section Break (Next Page)"
            },
            {
              left: "Ngắt liên kết Footer giữa 2 Section độc lập",
              right: "Tắt Link to Previous"
            },
            {
              left: "Cập nhật đồng thời đề mục mới sửa và số trang",
              right: "Update entire table"
            }
          ],
          distractor: "Page Break (Ctrl + Enter)",
          hint: "Page Break chỉ sang trang mới trong cùng 1 Section nên không tách được số trang hoặc hướng giấy."
        },
        cloze: {
          template: "Để tách riêng trang bìa và đánh số trang từ 1 tại Chương 1, chèn {{0}} rồi vào Footer tắt nút {{1}} trước khi đặt Start at: 1.",
          answers: ["Section Break (Next Page)", "Link to Previous"],
          hint1: "Ô 1 nằm trong Layout → Breaks (khác Page Break); ô 2 là nút nối dây xích ở Header & Footer.",
          wordBank: ["Section Break (Next Page)", "Page Break", "Link to Previous", "Different Odd & Even Pages", "Update Table"]
        },
        pipeline: {
          prompt: "Sắp xếp 4 bước đánh số trang (Bìa không số → Mục lục i, ii → Nội dung 1, 2, 3):",
          steps: [
            "Chèn Section Break (Next Page) cuối Trang bìa và cuối trang Mục lục",
            "Mở Footer của Section 2 và Section 3 rồi tắt nút Link to Previous",
            "Tại Section 2 chọn Format Page Numbers kiểu i, ii, iii và Start at: i",
            "Tại Section 3 chọn Format Page Numbers kiểu 1, 2, 3 và Start at: 1"
          ],
          hint: "Chia Section trước, ngắt liên kết Footer ngay sau đó, rồi mới định dạng số trang cho từng phần."
        },
        spot_error: {
          prompt: "Đoạn văn dài 5 dòng ở Chương 2 vô tình lọt vào bảng Mục lục. Bấm vào dòng xử lý SAI:",
          lines: [
            { text: "1. Giữ Ctrl và nhấp vào dòng lỗi trên Mục lục để nhảy tới gốc", isError: false },
            { text: "2. Xóa trực tiếp dòng đó ngay bên trong bảng Mục lục bằng Backspace", isError: true },
            { text: "3. Chuyển đoạn văn gốc ở Chương 2 về style Normal", isError: false },
            { text: "4. Quay lại Mục lục chọn Update Table → Update entire table", isError: false }
          ],
          errorExplain: "Xóa trực tiếp trong bảng Mục lục chỉ mang tính tạm thời; lần Update entire table sau lỗi sẽ hiện lại vì đoạn gốc vẫn đang gắn Heading."
        },
        rapid_contrast: [
          {
            prompt: "Xoay ngang duy nhất trang 12 chứa bảng 14 cột",
            options: ["Section Break", "Page Break"],
            answer: "Section Break"
          },
          {
            prompt: "Chỉ thêm đoạn văn làm trôi trang, không đổi tên mục",
            options: ["Update page numbers only", "Update entire table"],
            answer: "Update page numbers only"
          },
          {
            prompt: "Kiểu Style dùng cho chính chữ tiêu đề MỤC LỤC",
            options: ["Heading 1", "Normal"],
            answer: "Normal"
          }
        ]
      },
      explanation: "Section Break (Next Page) chia tài liệu thành các Section độc lập để tắt Link to Previous, đánh số trang La Mã/Ả Rập hoặc xoay ngang 1 trang lẻ; Mục lục chỉ lấy các đoạn gắn Heading Styles.",
      feynmanPrompt: "Vì sao xóa số trang ở Trang bìa lại làm mất sạch số trang cả báo cáo?",
      feynmanRef: "Vì mặc định toàn bộ tài liệu nằm chung 1 Section và bật Link to Previous, nên cần chèn Section Break (Next Page) và tắt Link to Previous trước."
    },
    {
      cardId: "ch1-04",
      lessonCode: "ch1-04",
      lessonTitle: "Mail Merge thư mời hàng loạt",
      concept: "Chuẩn hóa bảng nguồn Excel, xuất trộn thư và công tắc Alt+F9",
      trapMyth: "mm viết thường trong mã trường Word là tháng.",
      oneLineRule: "MM là tháng; mm là phút trong công tắc ngày Word.",
      twinPair: { leftLabel: "MM", leftNote: "Tháng trong ngày tháng", rightLabel: "mm", rightNote: "Phút trong thời gian" },
      microFix: { prefix: "Công tắc ngày cần tháng, dùng ", wrongToken: "dd/mm/yyyy", rightToken: "dd/MM/yyyy", suffix: "." },
      contrastPair: ['\\@ "dd/MM/yyyy"', '\\@ "dd/mm/yyyy"'],
      modes: {
        match: {
          pairs: [
            {
              left: "Kết nối danh sách người nhận từ file Excel sạch",
              right: "Select Recipients"
            },
            {
              left: "Tạo quy tắc xưng hô tự động Anh / Chị theo giới tính",
              right: "Rules → If...Then...Else"
            },
            {
              left: "Bật/tắt mã trường để thêm công tắc định dạng ngày, số",
              right: "Alt + F9"
            },
            {
              left: "Xuất toàn bộ bản trộn ra file Word mới để kiểm tra/PDF",
              right: "Edit Individual Documents"
            }
          ],
          distractor: "Print Documents",
          hint: "Edit Individual Documents sinh file Word mới an toàn để duyệt trước; Print Documents đẩy thẳng ra máy in."
        },
        cloze: {
          template: "Trong Mail Merge, nhấn {{0}} để mở mã trường rồi thêm công tắc {{1}} giúp hiển thị ngày theo chuẩn Việt Nam (tháng viết HOA).",
          answers: ["Alt + F9", '\\@ "dd/MM/yyyy"'],
          hint1: "Ô 1 là tổ hợp phím Toggle Field Codes; ô 2 bắt đầu bằng \\@ và dùng chữ MM hoa cho tháng.",
          wordBank: ["Alt + F9", "Ctrl + F9", '\\@ "dd/MM/yyyy"', '\\@ "dd/mm/yyyy"', '\\# "#,##0"']
        },
        pipeline: {
          prompt: "Sắp xếp 4 bước trộn thư chuẩn trên thẻ Mailings (sau khi đã chuẩn hóa Excel):",
          steps: [
            "Lưu và đóng file Excel có tiêu đề cột nằm ở dòng 1",
            "Vào Mailings → Select Recipients → Use an Existing List...",
            "Chèn các trường động bằng Insert Merge Field",
            "Duyệt bằng Preview Results rồi bấm Finish & Merge → Edit Individual Documents"
          ],
          hint: "Đóng file Excel trước khi kết nối, chèn trường động, xem trước rồi mới xuất file kết quả."
        },
        spot_error: {
          prompt: "Một bạn trộn thư nhưng Word chỉ hiện tên trường F2, F3, F4 và báo lỗi định dạng. Bấm vào dòng gây lỗi F2, F3:",
          lines: [
            { text: "1. Đặt tiêu đề lớn gộp ô từ A1:G1, tên các cột đặt ở dòng 5 Excel", isError: true },
            { text: "2. Lưu và đóng cửa sổ Excel trước khi mở Word", isError: false },
            { text: "3. Chọn Use an Existing List... và tích First row of data contains column headers", isError: false },
            { text: "4. Dùng Edit Individual Documents để kiểm tra đủ trang trước khi lưu PDF", isError: false }
          ],
          errorExplain: "Word mặc định đọc dòng 1 làm tên trường trộn; dòng 1 bị gộp ô A1:G1 làm B1–G1 trống rỗng nên Word tự sinh tên F2, F3, F4."
        },
        rapid_contrast: [
          {
            prompt: "Công tắc in đúng tháng 05/12/2026 (không phải phút 00)",
            options: ['\\@ "dd/MM/yyyy" (hoa)', '\\@ "dd/mm/yyyy" (thường)'],
            answer: '\\@ "dd/MM/yyyy" (hoa)'
          },
          {
            prompt: "Công tắc làm tròn điểm 8.50000001 thành 8.5",
            options: ['\\# "0.0"', '\\@ "0.0"'],
            answer: '\\# "0.0"'
          },
          {
            prompt: "Xuất ra file Word mới để rà soát trước khi in hàng loạt",
            options: ["Edit Individual Documents", "Print Documents"],
            answer: "Edit Individual Documents"
          }
        ]
      },
      explanation: "Dòng 1 của Sheet Excel phải là tên cột không gộp ô; Mail Merge chỉ lấy giá trị thô nên cần Alt+F9 kèm \\@ \"dd/MM/yyyy\" (MM hoa là tháng) hoặc \\# \"#,##0\" / \\# \"0.0\".",
      feynmanPrompt: "Vì sao phải dùng MM viết HOA thay vì mm viết thường trong công tắc ngày tháng Word?",
      feynmanRef: "Trong mã trường Word, MM hoa đại diện cho Tháng (Month) còn mm thường là Phút (Minute); gõ mm thường sẽ làm tháng biến thành 00."
    },
    {
      cardId: "ch1-05",
      lessonCode: "ch1-05",
      lessonTitle: "Địa chỉ ô và hàm tính toán cơ bản",
      concept: "Địa chỉ tuyệt đối F4, COUNT vs COUNTA, ROUND và chẩn đoán mã lỗi Excel",
      trapMyth: "COUNT và COUNTA đều đếm mọi ô có dữ liệu.",
      oneLineRule: "COUNT đếm số; COUNTA đếm mọi ô không rỗng.",
      twinPair: { leftLabel: "COUNT", leftNote: "Đếm ô chứa số", rightLabel: "COUNTA", rightNote: "Đếm mọi ô không rỗng" },
      microFix: { prefix: "Đếm cả ô chữ lẫn số, dùng ", wrongToken: "COUNT", rightToken: "COUNTA", suffix: "." },
      contrastPair: ["COUNT", "COUNTA"],
      modes: {
        match: {
          pairs: [
            {
              left: "Khóa cứng cả cột và dòng của ô hệ số (nhấn F4 1 lần)",
              right: "$E$1"
            },
            {
              left: "Chỉ đếm số lượng ô mang giá trị số (hoặc ngày tháng)",
              right: "COUNT"
            },
            {
              left: "Đếm tất cả ô không rỗng (gồm cả số lẫn chữ)",
              right: "COUNTA"
            },
            {
              left: "Lỗi gõ sai tên hàm (VD: =AVARAGE) hoặc thiếu ngoặc kép",
              right: "#NAME?"
            }
          ],
          distractor: "#VALUE!",
          hint: "#VALUE! xảy ra khi sai kiểu dữ liệu trong phép tính (như nhân với chữ); sai chính tả tên hàm báo #NAME?."
        },
        cloze: {
          template: "Để đếm số sinh viên đã có điểm số (bỏ qua chữ \"Hoãn thi\"), dùng hàm {{0}}. Khi cần làm tròn giá trị thực trong ô, bọc công thức bằng hàm {{1}}.",
          answers: ["COUNT", "ROUND"],
          hint1: "Ô 1 là hàm đếm ô số (không có chữ A); ô 2 khác với nút Decrease Decimal chỉ ẩn hiển thị.",
          wordBank: ["COUNT", "COUNTA", "COUNTBLANK", "ROUND", "Decrease Decimal"]
        },
        pipeline: {
          prompt: "Sắp xếp 4 bước viết công thức tính học phí (tín chỉ ở C4:C20, đơn giá cố định ở E1):",
          steps: [
            "Kiểm tra dữ liệu số cột C căn phải (không phải Text căn trái)",
            "Tại D4 gõ =C4*E1 rồi đặt con trỏ tại E1",
            "Nhấn F4 (hoặc Fn+F4) để khóa tuyệt đối thành =C4*$E$1",
            "Kéo Fill Handle từ D4 xuống D20 và kiểm tra dòng cuối"
          ],
          hint: "Kiểm tra kiểu dữ liệu số trước, gõ công thức, khóa ô hằng số bằng F4 rồi mới kéo Fill Handle."
        },
        spot_error: {
          prompt: "Công thức tính điểm theo trọng số ở F5 (hệ số nằm cố định tại C2, D2, E2). Bấm vào dòng gây sai kết quả khi kéo xuống:",
          lines: [
            { text: "1. Nhập hệ số 0.2, 0.3, 0.5 vào ba ô C2, D2, E2", isError: false },
            { text: "2. Tại F5 gõ =C5*C2 + D5*D2 + E5*E2 để tính dòng đầu tiên", isError: true },
            { text: "3. Kiểm tra lại dấu ngăn cách đối số (, hoặc ;) theo máy", isError: false },
            { text: "4. Bọc ROUND(..., 1) để giá trị thực khớp với số hiển thị", isError: false }
          ],
          errorExplain: "Quên khóa $C$2, $D$2, $E$2 khiến khi kéo Fill Handle xuống F6, F7 các ô hệ số bị trượt sang dòng 3, dòng 4 gây sai số hoặc lỗi #VALUE!."
        },
        rapid_contrast: [
          {
            prompt: "Lỗi khi vừa xóa hẳn dòng/cột mà công thức tham chiếu tới",
            options: ["#REF!", "#NAME?"],
            answer: "#REF!"
          },
          {
            prompt: "Cột quá hẹp không hiển thị hết con số dài",
            options: ["#####", "#DIV/0!"],
            answer: "#####"
          },
          {
            prompt: "Khóa cố định dòng 2 khi kéo dọc, cột vẫn đổi khi kéo ngang",
            options: ["B$2", "$B2"],
            answer: "B$2"
          }
        ]
      },
      explanation: "Nhấn F4 để khóa địa chỉ tuyệt đối ($E$1) cho ô hằng số; COUNT chỉ đếm ô số còn COUNTA đếm mọi ô không rỗng; ROUND làm tròn giá trị thực chứ không chỉ ẩn hiển thị như Decrease Decimal.",
      feynmanPrompt: "Vì sao nút Decrease Decimal không thay thế được hàm ROUND trên bảng tính?",
      feynmanRef: "Decrease Decimal chỉ ẩn phần thập phân hiển thị còn bên trong vẫn cộng giá trị lẻ gốc, dễ gây lệch tổng nhìn thấy; ROUND làm tròn trực tiếp giá trị thực."
    },
    {
      cardId: "ch1-06a",
      lessonCode: "ch1-06",
      lessonTitle: "Hàm điều kiện và tra cứu dữ liệu",
      concept: "Rẽ nhánh IF/AND/OR/IFS và thống kê có điều kiện COUNTIF/SUMIF/SUMIFS",
      trapMyth: "SUMIF và SUMIFS đều nhận vùng tính tổng ở đầu.",
      oneLineRule: "SUMIF đặt vùng tổng cuối; SUMIFS đặt vùng tổng đầu.",
      twinPair: { leftLabel: "SUMIF", leftNote: "Một điều kiện, vùng tổng ở cuối", rightLabel: "SUMIFS", rightNote: "Nhiều điều kiện, vùng tổng ở đầu" },
      microFix: { prefix: "Tính tổng theo nhiều điều kiện, chọn ", wrongToken: "SUMIF", rightToken: "SUMIFS", suffix: "." },
      contrastPair: ["SUMIF", "SUMIFS"],
      modes: {
        match: {
          pairs: [
            {
              left: "Đúng khi tất cả điều kiện con đều đồng thời thỏa mãn",
              right: "AND"
            },
            {
              left: "Đúng chỉ cần ít nhất 1 điều kiện con thỏa mãn",
              right: "OR"
            },
            {
              left: "Đếm số dòng thỏa mãn 1 điều kiện lọc duy nhất",
              right: "COUNTIF"
            },
            {
              left: "Tính tổng với nhiều điều kiện (vùng tính tổng đứng ĐẦU)",
              right: "SUMIFS"
            }
          ],
          distractor: "SUMIF",
          hint: "Trong SUMIF vùng tính tổng đứng cuối; còn trong SUMIFS vùng tính tổng đảo lên đứng đầu tiên."
        },
        cloze: {
          template: "Trong hàm {{0}}, đối số vùng tính tổng đảo lên đứng ĐẦU TIÊN trước các cặp vùng xét điều kiện. Với hàm IF trả về số tiền thưởng, tuyệt đối không đặt con số trong {{1}}.",
          answers: ["SUMIFS", "ngoặc kép"],
          hint1: "Ô 1 là hàm cộng nhiều điều kiện (có chữ S); ô 2 là ký hiệu \" \" dùng cho chuỗi văn bản.",
          wordBank: ["SUMIFS", "SUMIF", "COUNTIFS", "ngoặc kép", "dấu $"]
        },
        pipeline: {
          prompt: "Sắp xếp 4 thành phần đúng thứ tự trong công thức xét học bổng (ĐTB >= 8 và ĐRL >= 85):",
          steps: [
            "Mở hàm =IF(",
            "Đặt điều kiện kép AND(F5>=8, G5>=85)",
            "Nhập giá trị số khi đúng 1500000 (không ngoặc kép)",
            "Nhập giá trị khi sai 0 rồi đóng ngoặc )"
          ],
          hint: "Cú pháp IF gồm: biểu thức logic (AND...), giá trị nếu ĐÚNG (dạng số), giá trị nếu SAI rồi đóng ngoặc."
        },
        spot_error: {
          prompt: "Công thức tính thưởng để còn cộng SUM cuối cột. Bấm vào dòng viết SAI cú pháp/kiểu dữ liệu:",
          lines: [
            { text: "1. =IF(AND(F5>=8, G5>=85), \"1500000\", \"0\")", isError: true },
            { text: "2. =COUNTIF($G$4:$G$50, \"Giỏi\")", isError: false },
            { text: "3. =SUMIF(E4:E100, \">10\", F4:F100)", isError: false },
            { text: "4. =IFS(F4>=9, \"Xuất sắc\", F4>=8, \"Giỏi\", TRUE, \"Khác\")", isError: false }
          ],
          errorExplain: "Đặt \"1500000\" và \"0\" trong ngoặc kép biến số tiền thành chuỗi văn bản (Text), làm hàm SUM phía dưới bỏ qua và trả về 0."
        },
        rapid_contrast: [
          {
            prompt: "Xếp loại nhiều mức gọn đẹp, không lồng nhiều IF",
            options: ["IFS", "AND"],
            answer: "IFS"
          },
          {
            prompt: "Cộng doanh thu cột F theo điều kiện chi nhánh cột C",
            options: ["COUNTIF", "SUMIF"],
            answer: "SUMIF"
          },
          {
            prompt: "Điều kiện lớn hơn 10 trong SUMIF viết đúng cú pháp",
            options: ['">10"', ">10"],
            answer: '">10"'
          }
        ]
      },
      explanation: "AND cần tất cả điều kiện đúng, OR chỉ cần 1 điều kiện đúng; không bọc ngoặc kép quanh kết quả số trong IF để còn tính SUM; SUMIFS đặt sum_range lên đối số đầu tiên.",
      feynmanPrompt: "Khác biệt thứ tự đối số quan trọng nhất giữa SUMIF và SUMIFS là gì?",
      feynmanRef: "SUMIF đặt vùng tính tổng ở cuối cùng (range, criteria, sum_range), còn SUMIFS đảo vùng tính tổng lên đứng đầu tiên (sum_range, range1, criteria1, ...)."
    },
    {
      cardId: "ch1-06b",
      lessonCode: "ch1-06",
      lessonTitle: "Hàm điều kiện và tra cứu dữ liệu",
      concept: "Tra cứu liên bảng VLOOKUP, INDEX+MATCH, XLOOKUP và xử lý lỗi #N/A",
      trapMyth: "VLOOKUP mặc định luôn dò chính xác mã.",
      oneLineRule: "VLOOKUP dò chính xác khi đối số cuối là 0.",
      twinPair: { leftLabel: "VLOOKUP", leftNote: "Cần nhập 0 để dò chính xác", rightLabel: "XLOOKUP", rightNote: "Mặc định dò chính xác" },
      microFix: { prefix: "Dò chính xác bằng VLOOKUP, đối số cuối là ", wrongToken: "1", rightToken: "0", suffix: "." },
      contrastPair: ["VLOOKUP", "XLOOKUP"],
      modes: {
        match: {
          pairs: [
            {
              left: "Dò theo cột dọc, cần khóa F4 table_array và gõ 0 để khớp chính xác",
              right: "VLOOKUP"
            },
            {
              left: "Tra ngược từ phải sang trái và tương thích cả Excel 2016/2019",
              right: "INDEX + MATCH"
            },
            {
              left: "Mặc định dò chính xác, tích hợp sẵn [if_not_found] (Excel 2021/365)",
              right: "XLOOKUP"
            },
            {
              left: "Bọc ngoài VLOOKUP để hiện chữ thân thiện thay vì #N/A",
              right: "IFERROR"
            }
          ],
          distractor: "HLOOKUP",
          hint: "HLOOKUP chỉ tra theo dòng ngang; muốn tra ngược cột trên Excel cũ dùng INDEX + MATCH."
        },
        cloze: {
          template: "Khi dùng VLOOKUP để dò chính xác mã sản phẩm, đối số [range_lookup] phải nhập {{0}}. Trước khi bọc {{1}}, phải kiểm tra công thức gốc đã khóa dấu $ đầy đủ.",
          answers: ["0", "IFERROR"],
          hint1: "Ô 1 là con số đại diện cho FALSE; ô 2 là hàm bẫy lỗi thẩm mỹ.",
          wordBank: ["0", "1", "IFERROR", "TRIM", "HLOOKUP"]
        },
        pipeline: {
          prompt: "Sắp xếp 4 bước xây dựng và kiểm chứng công thức VLOOKUP an toàn:",
          steps: [
            "Chọn ô mã dò (lookup_value) và quét bảng phụ có mã nằm ở cột đầu",
            "Nhấn F4 khóa tuyệt đối vùng bảng phụ (VD: $I$4:$K$12)",
            "Đếm số thứ tự cột kết quả và nhập 0 để dò chính xác tuyệt đối",
            "Kiểm thử mã hợp lệ xong mới bọc IFERROR ở bước cuối cùng"
          ],
          hint: "Chọn mã + bảng phụ, khóa F4, gõ số cột và 0, kiểm thử đúng rồi mới bọc IFERROR cuối cùng."
        },
        spot_error: {
          prompt: "Dòng D4 tra đúng, nhưng kéo xuống D15 thì nhiều ô báo #N/A dù mã vẫn có trong bảng phụ I4:K12. Bấm vào dòng sai:",
          lines: [
            { text: "1. Đặt mã sản phẩm tại cột đầu tiên của bảng phụ I4:K12", isError: false },
            { text: "2. Tại D4 viết =VLOOKUP(B4, I4:K12, 3, 0) rồi kéo Fill Handle xuống D15", isError: true },
            { text: "3. Dùng TRIM để loại dấu cách thừa ở cuối mã tra cứu", isError: false },
            { text: "4. Kiểm tra kiểu dữ liệu mã (Text vs Number) giữa 2 bảng", isError: false }
          ],
          errorExplain: "Quên khóa địa chỉ tuyệt đối $I$4:$K$12 khiến khi kéo xuống D15, vùng bảng tra trượt tuột sang vùng trống I15:K23 gây lỗi #N/A."
        },
        rapid_contrast: [
          {
            prompt: "Cần tra ngược sang cột bên trái trên Excel 2019",
            options: ["VLOOKUP", "INDEX + MATCH"],
            answer: "INDEX + MATCH"
          },
          {
            prompt: "Dò mã chính xác 100% trong VLOOKUP",
            options: ["0 (FALSE)", "1 (TRUE)"],
            answer: "0 (FALSE)"
          },
          {
            prompt: "Lấy đơn giá cập nhật mới nhất từ dưới bảng lên (XLOOKUP)",
            options: ["search_mode = -1", "match_mode = 0"],
            answer: "search_mode = -1"
          }
        ]
      },
      explanation: "VLOOKUP bắt buộc khóa F4 table_array và dùng 0 cho dò chính xác; INDEX+MATCH tra ngược được trên Excel 2016/2019, XLOOKUP tích hợp sẵn if_not_found trên 2021/365; chỉ bọc IFERROR sau khi đã test công thức gốc.",
      feynmanPrompt: "Vì sao không nên bọc IFERROR ngay từ lúc mới viết VLOOKUP?",
      feynmanRef: "Vì IFERROR sẽ che giấu luôn lỗi quên khóa dấu $ hoặc sai cú pháp thành chữ thay thế, khiến bạn tưởng nhầm dữ liệu bị thiếu mã."
    },
    {
      cardId: "ch1-07",
      lessonCode: "ch1-07",
      lessonTitle: "Trực quan hóa biểu đồ và Pivot Table",
      concept: "Excel Table, Combo Chart + Secondary Axis, Pivot Table và Refresh",
      trapMyth: "Pivot Table tự cập nhật ngay khi dữ liệu nguồn thay đổi.",
      oneLineRule: "Nguồn đổi thì Refresh Pivot Table để cập nhật kết quả.",
      twinPair: { leftLabel: "Refresh", leftNote: "Nạp lại dữ liệu Pivot", rightLabel: "Sort", rightNote: "Sắp xếp dữ liệu, không cập nhật Pivot" },
      microFix: { prefix: "Dữ liệu nguồn đổi, cập nhật Pivot bằng ", wrongToken: "Sort", rightToken: "Refresh", suffix: "." },
      contrastPair: ["Combo Chart + Secondary Axis", "Clustered Column"],
      modes: {
        match: {
          pairs: [
            {
              left: "Biến dữ liệu thô thành bảng tự mở rộng vùng khi thêm dòng",
              right: "Excel Table (Ctrl + T)"
            },
            {
              left: "Vẽ Doanh thu (triệu đồng) chung với Tỷ suất lợi nhuận (%)",
              right: "Combo Chart + Secondary Axis"
            },
            {
              left: "Đổi Count/Sum sang Average cho chỉ số điểm trung bình",
              right: "Value Field Settings"
            },
            {
              left: "Liên kết 1 Slicer điều khiển đồng bộ nhiều Pivot Table",
              right: "Report Connections"
            }
          ],
          distractor: "Pie Chart",
          hint: "Pie Chart chỉ dùng cho cơ cấu tỷ trọng 100% gồm 2–6 nhóm; kết hợp 2 đơn vị đo khác nhau phải dùng Combo Chart."
        },
        cloze: {
          template: "Khi dữ liệu nguồn thay đổi, phải nhấp chuột phải vào Pivot Table chọn {{0}} để cập nhật số liệu mới. Để tô cả dòng theo điều kiện KPI cột E, viết công thức khóa cột {{1}}.",
          answers: ["Refresh", "=$E2<0.8"],
          hint1: "Ô 1 là lệnh làm mới bộ nhớ đệm Pivot Cache; ô 2 dùng địa chỉ hỗn hợp khóa cột E, mở dòng 2.",
          wordBank: ["Refresh", "Sort", "=$E2<0.8", "=$E$2<0.8", "Value Field Settings"]
        },
        pipeline: {
          prompt: "Sắp xếp 4 bước dựng Dashboard Pivot Table cập nhật tự động khi thêm dữ liệu:",
          steps: [
            "Đặt chuột trong bảng nguồn sạch rồi nhấn Ctrl + T tạo Excel Table",
            "Vào Insert → PivotTable trỏ tới bảng vừa tạo",
            "Kéo trường vào Rows/Columns/Values (đổi Sum/Average qua Value Field Settings)",
            "Thêm Slicer rồi liên kết tất cả Pivot Table qua Report Connections"
          ],
          hint: "Chuẩn hóa Excel Table trước, dựng Pivot, chỉnh hàm Values rồi mới kết nối Slicer dùng chung."
        },
        spot_error: {
          prompt: "Một bạn sắp xếp danh sách điểm nhưng làm ghép nhầm điểm người này sang tên người kia. Bấm vào dòng sai:",
          lines: [
            { text: "1. Đảm bảo bảng có dòng tiêu đề rõ ràng ở trên cùng", isError: false },
            { text: "2. Bôi đen riêng cột Điểm số rồi bấm Sort và chọn Continue with the current selection", isError: true },
            { text: "3. Tích chọn My data has headers trong hộp thoại Sort", isError: false },
            { text: "4. Dùng Add Level để thêm tiêu chí sắp xếp phụ khi trùng nhóm", isError: false }
          ],
          errorExplain: "Chỉ bôi đen 1 cột rồi chọn Continue with the current selection làm xáo trộn riêng cột đó khỏi các cột còn lại; phải đặt chuột ở 1 ô đơn lẻ trong bảng."
        },
        rapid_contrast: [
          {
            prompt: "Theo dõi xu hướng doanh thu liên tục qua 12 tháng",
            options: ["Line Chart", "Pie Chart"],
            answer: "Line Chart"
          },
          {
            prompt: "Công thức Conditional Formatting tô cả dòng khi KPI cột E < 80%",
            options: ["=$E2<0.8", "=$E$2<0.8"],
            answer: "=$E2<0.8"
          },
          {
            prompt: "Đổi Sum thành Average cho trường điểm đánh giá trong Pivot",
            options: ["Value Field Settings", "Refresh"],
            answer: "Value Field Settings"
          }
        ]
      },
      explanation: "Đặt 1 ô duy nhất khi Sort; chuẩn hóa nguồn bằng Ctrl+T; dùng Combo Chart + Secondary Axis khi trộn 2 đơn vị đo; đổi phép tính Pivot ở Value Field Settings và luôn Refresh khi nguồn thay đổi.",
      feynmanPrompt: "Vì sao phải viết =$E2<0.8 thay vì =$E$2<0.8 khi tô cả dòng theo KPI?",
      feynmanRef: "Khóa riêng cột $E để mọi ô trên cùng hàng đều nhìn vào cột E, còn số dòng 2 thả tự do để tự chạy theo từng hàng; nếu khóa $E$2 cả bảng sẽ đổi màu theo mỗi ô E2."
    },
    {
      cardId: "ch1-08",
      lessonCode: "ch1-08",
      lessonTitle: "Thiết kế Slide trực quan & Đồng bộ bằng Slide Master",
      concept: "Quy tắc 1-6-6, Theme Slide Master gốc vs Slide Layout và Accessibility",
      trapMyth: "Chèn logo ở một Slide Layout sẽ hiện trên mọi trang chiếu.",
      oneLineRule: "Theme Slide Master áp dụng chung; Layout chỉ áp dụng bố cục.",
      twinPair: { leftLabel: "Theme Slide Master", leftNote: "Đồng bộ nhận diện toàn bộ slide", rightLabel: "Slide Layout", rightNote: "Tùy chỉnh một bố cục cụ thể" },
      microFix: { prefix: "Muốn logo hiện trên mọi slide, chèn ở ", wrongToken: "Slide Layout", rightToken: "Theme Slide Master", suffix: "." },
      contrastPair: ["Theme Slide Master", "Slide Layout"],
      modes: {
        match: {
          pairs: [
            {
              left: "Gắn logo, phông và màu áp dụng đồng loạt mọi Slide",
              right: "Theme Slide Master (trên cùng)"
            },
            {
              left: "Ẩn logo nhỏ / số trang riêng trên Trang bìa",
              right: "Hide Background Graphics"
            },
            {
              left: "Mô tả ý nghĩa hình ảnh cho trình đọc màn hình",
              right: "Alt Text"
            },
            {
              left: "Kiểm tra tự động tương phản, Alt Text và thứ tự đọc",
              right: "Check Accessibility"
            }
          ],
          distractor: "Slide Layout con",
          hint: "Sửa ở Slide Layout con chỉ ảnh hưởng các Slide dùng riêng bố cục đó, không đồng bộ toàn bộ bài chiếu."
        },
        cloze: {
          template: "Khi vào View → Slide Master, phải cuộn lên trên cùng chọn trang {{0}} để chèn logo chung, và sau khi chỉnh xong bắt buộc nhấn {{1}} để quay về soạn nội dung.",
          answers: ["Theme Slide Master", "Close Master View"],
          hint1: "Ô 1 là bản cái tổng trên cùng; ô 2 là nút thoát khỏi chế độ Master.",
          wordBank: ["Theme Slide Master", "Slide Layout", "Close Master View", "Normal View", "Speaker Notes"]
        },
        pipeline: {
          prompt: "Sắp xếp 4 bước đồng bộ logo và bộ phông chữ cho toàn bộ 30 Slide:",
          steps: [
            "Vào thẻ View → nhóm Master Views → mở Slide Master",
            "Cuộn thanh bên trái lên trên cùng chọn trang Theme Slide Master lớn nhất",
            "Chỉnh Fonts, Colors và chèn Logo cố định (tích Hide Background Graphics ở Title Slide)",
            "Nhấn nút Close Master View để quay lại màn hình soạn nội dung"
          ],
          hint: "Mở Slide Master, cuộn lên trang gốc trên cùng, chỉnh nhận diện rồi mới nhấn Close Master View."
        },
        spot_error: {
          prompt: "Một nhóm đã chèn Logo trong Slide Master nhưng ra ngoài chỉ thấy trang Tiêu đề chương có Logo. Bấm vào dòng sai:",
          lines: [
            { text: "1. Mở View → Slide Master từ màn hình soạn thảo", isError: false },
            { text: "2. Chèn Logo ngay tại trang bố cục con đang được chọn sẵn ở phía dưới", isError: true },
            { text: "3. Chọn bộ phông Sans-serif và cỡ chữ thân bài ≥ 20 pt", isError: false },
            { text: "4. Nhấn Close Master View để quay lại Normal View", isError: false }
          ],
          errorExplain: "PowerPoint tự chọn Layout con tương ứng khi mở Slide Master; phải cuộn lên trên cùng chọn Theme Slide Master gốc để logo hiện trên mọi Slide."
        },
        rapid_contrast: [
          {
            prompt: "Tiêu đề 1 câu nêu thẳng kết luận thay vì nhãn chung chung",
            options: ["Action Title", "Topic Title"],
            answer: "Action Title"
          },
          {
            prompt: "Cỡ chữ thân bài an toàn trên Slide tỷ lệ 16:9",
            options: ["12–14 pt", "20–24 pt"],
            answer: "20–24 pt"
          },
          {
            prompt: "Nơi đặt lời giải thích dài thay vì nhồi chữ lên màn chiếu",
            options: ["Speaker Notes", "Slide Master"],
            answer: "Speaker Notes"
          }
        ]
      },
      explanation: "Tuân thủ 1-6-6 và chữ thân bài ≥ 18–20 pt trên khung 16:9; luôn chỉnh nhận diện chung trên trang Theme Slide Master trên cùng rồi nhấn Close Master View; kiểm tra tương phản ≥ 4.5:1 và Alt Text.",
      feynmanPrompt: "Quy tắc 1-6-6 và Action Title giúp cải thiện bài thuyết trình như thế nào?",
      feynmanRef: "1-6-6 giữ mỗi Slide 1 ý chính, tối đa 6 dòng gọn (6–8 từ/dòng) để khán giả vẫn nghe diễn giả; Action Title nêu thẳng kết luận ở tiêu đề."
    }
  ];

  var existingIds = {};
  global.REVIEW_BANK.forEach(function (item) {
    if (item && item.cardId) existingIds[item.cardId] = true;
  });
  ch1Cards.forEach(function (card) {
    if (card && card.cardId && !existingIds[card.cardId]) {
      global.REVIEW_BANK.push(card);
      existingIds[card.cardId] = true;
    }
  });
})(window);
