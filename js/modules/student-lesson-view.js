// Dữ liệu tập trung 5 Chương (28 bài giảng) bao phủ đủ 6 chủ đề cốt lõi CSE122 (docs/curriculum-content.md)
const COURSE_CHAPTERS = [
  {
    id: 1,
    zoneLabel: "TẦNG 1/5 · MẶT TRỜI",
    title: "Chương 1 • Tin văn phòng & Ứng dụng phổ thông",
    depthRange: "0m – 200m",
    depthMax: 200,
    color: "#0ea5e9",
    boss: "Cá Mập Trắng Lớn",
    lessons: [
      {
        id: "c1-b1", num: 1, title: "Word: Định dạng báo cáo chuẩn & Styles", duration: "15 phút",
        lead: "Định dạng chuẩn báo cáo đại học khổ A4 (3–2–2–2 cm, Times New Roman 13pt, giãn dòng 1.5) và dùng Styles Heading để tạo Mục lục tự động.",
        concepts: [
          { h: "Chuẩn trình bày báo cáo", p: "Lề Trái 3cm, Phải 2cm, Trên/Dưới 2cm, căn đều hai bên (Justify)." },
          { h: "Styles (Heading 1/2/3)", p: "Gắn Heading cho đề mục để Word tự sinh Table of Contents có sẵn số trang." },
          { h: "Ngắt trang chuẩn", p: "Dùng Ctrl + Enter (Page Break) thay vì nhấn Enter nhiều lần gây lệch trang." }
        ],
        sonarSteps: [
          { text: "Căn đều hai bên cho đoạn văn bản báo cáo.", keys: "CTRL + J" },
          { text: "Ngắt sang trang mới sạch sẽ (Page Break).", keys: "CTRL + ENTER" },
          { text: "Mở tab References → Table of Contents tạo mục lục tự động.", keys: "ALT + S + T" }
        ],
        remember: "Không bao giờ gõ dấu chấm '......' thủ công cho mục lục — hãy dùng Styles và bấm Update Table."
      },
      {
        id: "c1-b2", num: 2, title: "Word: Bảng biểu, Header/Footer & Đánh số trang", duration: "12 phút",
        lead: "Chèn và căn chỉnh bảng biểu chuyên nghiệp, lặp dòng tiêu đề bảng khi sang trang và đánh số trang đúng chuẩn báo cáo.",
        concepts: [
          { h: "Bảng biểu (Table)", p: "Chèn bảng, gộp/tách ô (Merge/Split Cells) và bật Repeat Header Rows." },
          { h: "Header & Footer", p: "Thêm tên môn học ở đầu trang và đánh số trang tự động ở chân trang." },
          { h: "Định dạng nhấn mạnh", p: "Dùng Ctrl + B (Đậm), Ctrl + I (Nghiêng), Ctrl + U (Gạch chân) hợp lý." }
        ],
        sonarSteps: [
          { text: "Mở tab Insert → Table để chèn bảng biểu mới.", keys: "ALT + N + T" },
          { text: "Bật định dạng In đậm / In nghiêng / Gạch chân nhanh.", keys: "CTRL + B / I / U" }
        ],
        remember: "Với bảng dữ liệu dài hơn 1 trang, luôn bật Repeat Header Rows để tự động lặp dòng tiêu đề."
      },
      {
        id: "c1-b3", num: 3, title: "Word: Trộn thư hàng loạt (Mail Merge)", duration: "15 phút",
        lead: "Mail Merge giúp tạo nhiều tài liệu cá nhân hóa từ một mẫu chung và một danh sách Excel cho thư mời, phiếu điểm hoặc giấy chứng nhận.",
        concepts: [
          { h: "Bước 1–2: Chọn nguồn", p: "Mailings → Start Mail Merge (Letters) → Select Recipients nạp file Excel." },
          { h: "Bước 3: Chèn trường", p: "Dùng Insert Merge Field chèn «Ho_va_Ten», «Ma_Lop» vào đúng vị trí." },
          { h: "Bước 4: Kiểm tra & Xuất", p: "Luôn bấm Preview Results kiểm tra dữ liệu từng thư trước khi Finish & Merge." }
        ],
        sonarSteps: [
          { text: "Mở tab Mailings và chọn Start Mail Merge.", keys: "ALT + M" },
          { text: "Chọn Letters, sau đó mở Select Recipients nạp danh sách Excel.", keys: "ALT + M + R" },
          { text: "Chèn Merge Field và xem trước dữ liệu bằng Preview Results.", keys: "ALT + SHIFT + K" }
        ],
        remember: "Luôn dùng Preview Results để kiểm tra dữ liệu trên từng thư trước khi chọn Finish & Merge."
      },
      {
        id: "c1-b4", num: 4, title: "Excel: Địa chỉ ô & 5 hàm thống kê nền tảng", duration: "15 phút",
        lead: "Phân biệt địa chỉ tương đối (A1) vs tuyệt đối ($A$1) và sử dụng thành thạo SUM, AVERAGE, COUNT, MAX, MIN.",
        concepts: [
          { h: "SUM & AVERAGE", p: "=SUM(B2:B10) tính tổng; =AVERAGE(B2:B10) tính trung bình cộng." },
          { h: "COUNT / MAX / MIN", p: "COUNT đếm số ô chứa số; MAX/MIN tìm giá trị lớn nhất và nhỏ nhất." },
          { h: "Cố định địa chỉ ($A$1)", p: "Nhấn F4 để cố định hàng và cột giúp công thức không bị trượt khi kéo." }
        ],
        sonarSteps: [
          { text: "Chuyển nhanh địa chỉ ô sang tuyệt đối ($A$1).", keys: "F4" },
          { text: "Chèn nhanh hàm AutoSum tính tổng cả cột.", keys: "ALT + =" },
          { text: "Mở chế độ chỉnh sửa công thức trực tiếp trong ô.", keys: "F2" }
        ],
        remember: "Mọi công thức Excel bắt buộc bắt đầu bằng dấu '='; nhấn F4 để cố định vùng tham chiếu."
      },
      {
        id: "c1-b5", num: 5, title: "Excel: Hàm IF, VLOOKUP & Lọc dữ liệu", duration: "15 phút",
        lead: "Tự động xếp loại bằng hàm điều kiện IF, tra cứu bảng phụ bằng VLOOKUP và lọc dữ liệu nhanh với Filter.",
        concepts: [
          { h: "Hàm điều kiện IF", p: '=IF(D2>=4, "Đạt", "Học lại") kiểm tra điều kiện và trả kết quả tương ứng.' },
          { h: "Hàm tra cứu VLOOKUP", p: "=VLOOKUP(A2, $F$2:$G$6, 2, 0) tìm kiếm chính xác (tham số cuối = 0)." },
          { h: "Sort & Filter", p: "Sắp xếp điểm từ cao xuống thấp hoặc lọc danh sách theo từng lớp." }
        ],
        sonarSteps: [
          { text: "Bật / tắt nhanh bộ lọc Filter cho bảng dữ liệu.", keys: "CTRL + SHIFT + L" },
          { text: "Cố định bảng tra cứu $F$2:$G$6 trong VLOOKUP.", keys: "F4" }
        ],
        remember: "Lỗi phổ biến nhất khi dùng VLOOKUP là quên cố định bảng tra cứu ($F$2:$G$6) và thiếu số 0 ở cuối."
      },
      {
        id: "c1-b6", num: 6, title: "Excel: Trực quan hóa dữ liệu bằng Biểu đồ", duration: "12 phút",
        lead: "Chọn đúng loại biểu đồ (Column, Line, Pie), đặt tiêu đề Chart Title và bật nhãn số liệu Data Labels.",
        concepts: [
          { h: "Column (Cột)", p: "So sánh giá trị giữa các danh mục (VD: điểm trung bình các lớp)." },
          { h: "Line (Đường)", p: "Thể hiện xu hướng tăng giảm theo thời gian (tháng/quý/năm)." },
          { h: "Pie (Tròn)", p: "Thể hiện tỷ trọng % trong tổng thể 100% (tối đa 5–6 nhóm)." }
        ],
        sonarSteps: [
          { text: "Tạo nhanh biểu đồ cột mặc định từ vùng dữ liệu đã chọn.", keys: "ALT + F1" },
          { text: "Mở tab Insert → Charts chọn đúng loại biểu đồ.", keys: "ALT + N" }
        ],
        remember: "Luôn bôi đen cả hàng tiêu đề cột trước khi vẽ biểu đồ để Excel tự gắn nhãn trục chính xác."
      },
      {
        id: "c1-b7", num: 7, title: "PowerPoint: Thiết kế Slide chuẩn & Trình chiếu", duration: "12 phút",
        lead: "Áp dụng quy tắc 6x6, đồng bộ bố cục bằng Slide Master, phân biệt Transitions vs Animations và làm chủ phím tắt trình chiếu.",
        concepts: [
          { h: "Quy tắc 6x6", p: "Mỗi slide ngắn gọn tối đa ~6 ý; ưu tiên hình ảnh và sơ đồ trực quan." },
          { h: "Transitions vs Animations", p: "Transitions là hiệu ứng chuyển trang slide; Animations là hiệu ứng đối tượng." },
          { h: "Slide Master", p: "Chỉnh logo, font chữ và màu nền một lần áp dụng đồng bộ toàn bài." }
        ],
        sonarSteps: [
          { text: "Bắt đầu trình chiếu từ Slide đầu tiên.", keys: "F5" },
          { text: "Bắt đầu trình chiếu ngay từ Slide đang chọn.", keys: "SHIFT + F5" },
          { text: "Thêm nhanh một Slide mới.", keys: "CTRL + M" }
        ],
        remember: "F5 chiếu từ đầu; Shift + F5 chiếu từ slide hiện tại; Esc để thoát chế độ trình chiếu."
      },
      {
        id: "c1-b8", num: 8, title: "Ứng dụng phổ thông thiết yếu cho sinh viên", duration: "12 phút",
        lead: "Làm chủ bộ công cụ phổ thông: Snipping Tool chụp màn hình, Clipboard History, nén .zip, xuất PDF, gõ Unicode và Google Docs/Sheets/Drive.",
        concepts: [
          { h: "Chụp màn hình & Clipboard", p: "Win + Shift + S chụp nhanh vùng màn hình; Win + V xem lịch sử sao chép." },
          { h: "PDF & Nén .zip", p: "Xuất báo cáo sang .pdf chống nhảy font; nén thư mục .zip gọn khi nộp LMS." },
          { h: "Unicode & Google Workspace", p: "Gõ tiếng Việt bảng mã Unicode; cộng tác thời gian thực trên Google Docs/Drive." }
        ],
        sonarSteps: [
          { text: "Mở Snipping Tool khoanh vùng chụp ảnh màn hình.", keys: "WIN + SHIFT + S" },
          { text: "Mở lịch sử Clipboard chọn lại văn bản/ảnh đã copy.", keys: "WIN + V" },
          { text: "Xuất nhanh tài liệu sang định dạng PDF.", keys: "CTRL + P → PDF" }
        ],
        remember: "Luôn chọn bảng mã Unicode trên UniKey/EVKey và giải nén file .zip trước khi mở chạy."
      }
    ]
  },
  {
    id: 2,
    zoneLabel: "TẦNG 2/5 · CHẠNG VẠNG",
    title: "Chương 2 • Hệ điều hành & Máy tính cơ bản",
    depthRange: "200m – 1.000m",
    depthMax: 1000,
    color: "#3b82f6",
    boss: "Mực Khổng Lồ",
    lessons: [
      {
        id: "c2-b1", num: 1, title: "Phần cứng, Phần mềm & Đơn vị dữ liệu", duration: "10 phút",
        lead: "Hiểu rõ vai trò CPU, RAM, ổ cứng SSD/HDD, thiết bị Nhập/Xuất và quy đổi Bit → Byte → KB → MB → GB → TB.",
        concepts: [
          { h: "CPU – Bộ não xử lý", p: "Thực hiện phép tính và điều khiển toàn bộ hoạt động máy tính." },
          { h: "RAM vs SSD/HDD", p: "RAM nhớ tạm (mất dữ liệu khi tắt máy); SSD/HDD lưu trữ lâu dài." },
          { h: "Thang đo dữ liệu", p: "1 Byte = 8 Bit; 1 KB = 1024 Byte; 1 MB = 1024 KB; 1 GB = 1024 MB." }
        ],
        sonarSteps: [
          { text: "Mở nhanh System Properties kiểm tra CPU & dung lượng RAM.", keys: "WIN + PAUSE" },
          { text: "Mở Settings → Storage xem dung lượng ổ cứng còn trống.", keys: "WIN + I" }
        ],
        remember: "Đừng nhầm RAM với ổ cứng: RAM thường 8GB–16GB (nhớ tạm), còn 512GB là dung lượng ổ SSD."
      },
      {
        id: "c2-b2", num: 2, title: "Hệ điều hành: Windows, macOS & Linux", duration: "12 phút",
        lead: "Hiểu vai trò cầu nối của Hệ điều hành và phân biệt hệ điều hành thương mại (Windows, macOS) với mã nguồn mở (Linux).",
        concepts: [
          { h: "Vai trò Hệ điều hành", p: "Quản lý tài nguyên phần cứng và cung cấp môi trường chạy ứng dụng." },
          { h: "Windows & macOS", p: "Hai hệ điều hành thương mại phổ biến nhất cho văn phòng và sáng tạo." },
          { h: "Linux (Ubuntu)", p: "Hệ điều hành mã nguồn mở miễn phí, phổ biến trên máy chủ và lập trình." }
        ],
        sonarSteps: [
          { text: "Thu nhỏ toàn bộ cửa sổ để hiện nhanh màn hình Desktop.", keys: "WIN + D" },
          { text: "Khóa màn hình an toàn khi rời bàn học hoặc phòng máy.", keys: "WIN + L" }
        ],
        remember: "Linux (như Ubuntu) là phần mềm nguồn mở miễn phí; Win + L dùng để khóa màn hình ngay lập tức."
      },
      {
        id: "c2-b3", num: 3, title: "Quản lý Đa cửa sổ & Snap Windows", duration: "10 phút",
        lead: "Làm chủ chuyển đổi ứng dụng nhanh, chia đôi màn hình khi học trực tuyến và đóng cửa sổ bằng bàn phím.",
        concepts: [
          { h: "Chuyển cửa sổ nhanh", p: "Alt + Tab chuyển mượt giữa trình duyệt bài giảng và Word/Excel." },
          { h: "Chia đôi màn hình", p: "Win + Mũi tên Trái/Phải xếp song song 2 cửa sổ không cần kéo tay." },
          { h: "Đóng ứng dụng nhanh", p: "Alt + F4 đóng cửa sổ đang hoạt động." }
        ],
        sonarSteps: [
          { text: "Chuyển đổi nhanh giữa các ứng dụng đang chạy.", keys: "ALT + TAB" },
          { text: "Chia đôi màn hình trái / phải (Snap Windows).", keys: "WIN + ← / →" },
          { text: "Đóng nhanh cửa sổ ứng dụng hiện hành.", keys: "ALT + F4" }
        ],
        remember: "Kết hợp Win + ← và Win + → giúp vừa đọc hướng dẫn bên trái vừa thực hành bên phải cực nhanh."
      },
      {
        id: "c2-b4", num: 4, title: "Quản lý Tệp tin, Thư mục & 9 ký tự cấm", duration: "15 phút",
        lead: "Tổ chức cây thư mục từ ổ gốc C:\\, nhận diện phần mở rộng tệp và tránh 9 ký tự cấm khi đặt tên trên Windows.",
        concepts: [
          { h: "Thư mục gốc & Đuôi tệp", p: "Ổ gốc ký hiệu C:\\; đuôi phổ biến .docx, .xlsx, .pptx, .pdf, .zip, .exe." },
          { h: "9 ký tự bị cấm", p: "Không dùng \\ / : * ? \" < > | khi đặt tên tệp và thư mục." },
          { h: "Delete vs Shift + Delete", p: "Delete đưa vào Thùng rác; Shift + Delete xóa vĩnh viễn khỏi ổ đĩa." }
        ],
        sonarSteps: [
          { text: "Mở nhanh File Explorer quản lý tệp và thư mục.", keys: "WIN + E" },
          { text: "Tạo nhanh thư mục mới ngay trong cửa sổ hiện tại.", keys: "CTRL + SHIFT + N" },
          { text: "Đổi tên nhanh tệp/thư mục đang chọn.", keys: "F2" },
          { text: "Xóa vĩnh viễn tệp không qua Thùng rác (cẩn trọng).", keys: "SHIFT + DEL" }
        ],
        remember: "Bật Show File name extensions trong File Explorer để luôn thấy rõ đuôi tệp thật."
      },
      {
        id: "c2-b5", num: 5, title: "Task Manager & Bộ phím tắt vàng hệ thống", duration: "10 phút",
        lead: "Xử lý ứng dụng bị treo bằng Task Manager và sử dụng phản xạ dãy phím tắt Z–X–C–V, A, S, F trên toàn hệ thống.",
        concepts: [
          { h: "Task Manager", p: "Xem hiệu năng CPU/RAM và buộc tắt (End Task) ứng dụng Not Responding." },
          { h: "Dãy phím Z – X – C – V", p: "Ctrl + Z (Hoàn tác), Ctrl + X (Cắt), Ctrl + C (Chép), Ctrl + V (Dán)." },
          { h: "Chọn, Lưu & Tìm kiếm", p: "Ctrl + A (Chọn hết), Ctrl + S (Lưu bài), Ctrl + F (Tìm kiếm)." }
        ],
        sonarSteps: [
          { text: "Mở thẳng Task Manager xử lý ứng dụng bị đứng.", keys: "CTRL + SHIFT + ESC" },
          { text: "Hoàn tác ngay bước vừa thao tác nhầm.", keys: "CTRL + Z" },
          { text: "Lưu bài định kỳ tránh mất dữ liệu.", keys: "CTRL + S" }
        ],
        remember: "4 phím hàng dưới bên trái đi liền nhau: Z (Hoàn tác) – X (Cắt) – C (Chép) – V (Dán)."
      }
    ]
  },
  {
    id: 3,
    zoneLabel: "TẦNG 3/5 · NỬA ĐÊM",
    title: "Chương 3 • Mạng máy tính & Internet",
    depthRange: "1.000m – 4.000m",
    depthMax: 4000,
    color: "#06b6d4",
    boss: "Cá Cần Câu Vực Sâu",
    lessons: [
      {
        id: "c3-b1", num: 1, title: "Phân loại mạng LAN, MAN, WAN & Thiết bị", duration: "12 phút",
        lead: "Phân biệt 3 mô hình mạng theo phạm vi địa lý và vai trò của Router, Switch, Access Point.",
        concepts: [
          { h: "LAN / MAN / WAN", p: "LAN (phòng/tòa nhà), MAN (thành phố), WAN (toàn cầu như Internet)." },
          { h: "Router (Bộ định tuyến)", p: "Định tuyến gói tin giữa mạng nội bộ LAN với Internet." },
          { h: "Switch & Access Point", p: "Switch kết nối có dây trong LAN; Access Point phát sóng Wi-Fi." }
        ],
        sonarSteps: [
          { text: "Mở nhanh bảng cài đặt Wi-Fi và mạng trên Windows.", keys: "WIN + A" },
          { text: "Mở Command Prompt kiểm tra kết nối mạng.", keys: "WIN + R → CMD" }
        ],
        remember: "LAN là mạng cục bộ phạm vi nhỏ, còn Internet chính là mạng WAN lớn nhất toàn cầu."
      },
      {
        id: "c3-b2", num: 2, title: "Địa chỉ IP, Tên miền & Hệ thống DNS", duration: "12 phút",
        lead: "Hiểu IPv4/IPv6 như số nhà trên mạng và cách DNS phân giải tên miền dễ nhớ thành địa chỉ IP.",
        concepts: [
          { h: "IPv4 vs IPv6", p: "IPv4 gồm 4 nhóm số (192.168.1.10); IPv6 mở rộng không gian địa chỉ." },
          { h: "Hệ thống DNS", p: "Danh bạ của Internet: dịch tên miền (google.com) thành địa chỉ IP." },
          { h: "Đuôi tên miền", p: ".edu.vn (giáo dục), .gov.vn (nhà nước), .com (thương mại)." }
        ],
        sonarSteps: [
          { text: "Xem địa chỉ IPv4 hiện tại của máy tính trong CMD.", keys: "IPCONFIG" },
          { text: "Kiểm tra kết nối tới máy chủ web.", keys: "PING GOOGLE.COM" }
        ],
        remember: "DNS giúp con người chỉ cần nhớ tên miền thay vì phải thuộc các dãy số IP phức tạp."
      },
      {
        id: "c3-b3", num: 3, title: "Web, URL & Giao thức HTTP, HTTPS, FTP, SMTP", duration: "12 phút",
        lead: "Đọc hiểu cấu trúc URL và phân biệt các giao thức truyền tải web, tệp tin và thư điện tử.",
        concepts: [
          { h: "HTTP vs HTTPS", p: "HTTPS mã hóa dữ liệu bằng SSL/TLS chống nghe lén; HTTP không mã hóa." },
          { h: "FTP", p: "Giao thức truyền tải tệp tin lên/xuống máy chủ." },
          { h: "SMTP / IMAP", p: "SMTP gửi email; IMAP/POP3 nhận email." }
        ],
        sonarSteps: [
          { text: "Chọn thanh địa chỉ trình duyệt kiểm tra ổ khóa HTTPS.", keys: "CTRL + L" },
          { text: "Mở cửa sổ ẩn danh khi dùng máy tính công cộng.", keys: "CTRL + SHIFT + N" }
        ],
        remember: "Không nhập mật khẩu hay thông tin ngân hàng ở trang web chỉ dùng HTTP (thiếu ổ khóa bảo mật)."
      },
      {
        id: "c3-b4", num: 4, title: "Tìm kiếm học thuật & Kiểm chứng nguồn tin", duration: "12 phút",
        lead: "Dùng các toán tử Google để tra tài liệu PDF, trang .edu.vn chính xác trong vài giây.",
        concepts: [
          { h: 'Dấu ngoặc kép "..."', p: "Tìm chính xác nguyên văn cụm từ bên trong ngoặc kép." },
          { h: "filetype:pdf", p: "Chỉ lọc tài liệu định dạng PDF, DOCX hoặc PPTX." },
          { h: "site:edu.vn", p: "Chỉ tìm kiếm trong phạm vi các trang giáo dục uy tín." }
        ],
        sonarSteps: [
          { text: "Tìm từ khóa nhanh ngay trong trang tài liệu đang mở.", keys: "CTRL + F" },
          { text: "Mở tab mới đối chiếu độ tin cậy nguồn tin.", keys: "CTRL + T" }
        ],
        remember: "Kết hợp filetype:pdf + site:edu.vn giúp tìm giáo trình đại học chuẩn nhanh hơn gấp nhiều lần."
      },
      {
        id: "c3-b5", num: 5, title: "Email chuyên nghiệp & Phân quyền Đám mây", duration: "12 phút",
        lead: "Làm việc nhóm trên Google Drive / GitHub với phân quyền Viewer/Editor và viết email học thuật chuẩn mực.",
        concepts: [
          { h: "Viewer (Người xem)", p: "Dùng khi nộp link Figma / báo cáo cho giảng viên chấm bài." },
          { h: "Editor (Người sửa)", p: "Chỉ cấp cho thành viên cùng nhóm để tránh bị chỉnh sửa nhầm." },
          { h: "Email chuẩn mực", p: "Tiêu đề rõ mã lớp + nội dung, có lời chào, đính kèm đúng tên tệp." }
        ],
        sonarSteps: [
          { text: "Mở lại tab trình duyệt vừa lỡ tay đóng nhầm.", keys: "CTRL + SHIFT + T" }
        ],
        remember: "Trước khi nộp link Figma hoặc Google Drive lên LMS, luôn kiểm tra lại quyền 'Anyone with the link can view'."
      }
    ]
  },
  {
    id: 4,
    zoneLabel: "TẦNG 4/5 · VỰC THẲM",
    title: "Chương 4 • An toàn & Bảo mật thông tin",
    depthRange: "4.000m – 6.000m",
    depthMax: 6000,
    color: "#14b8a6",
    boss: "Cá Răng Nanh Vực Thẳm",
    lessons: [
      {
        id: "c4-b1", num: 1, title: "Bộ ba CIA & Bảo vệ dữ liệu cá nhân", duration: "10 phút",
        lead: "Hiểu 3 trụ cột Bí mật – Toàn vẹn – Sẵn sàng và danh mục dữ liệu nhạy cảm không công khai trên mạng.",
        concepts: [
          { h: "Confidentiality (Bí mật)", p: "Chỉ người có quyền mới được xem dữ liệu nhạy cảm." },
          { h: "Integrity (Toàn vẹn)", p: "Dữ liệu không bị sửa đổi trái phép trên đường truyền." },
          { h: "Availability (Sẵn sàng)", p: "Hệ thống luôn hoạt động khi người dùng cần truy cập." }
        ],
        sonarSteps: [
          { text: "Khóa máy ngay khi rời khỏi phòng máy thực hành.", keys: "WIN + L" }
        ],
        remember: "Tuyệt đối không đăng ảnh CCCD, mã OTP hoặc thẻ sinh viên lộ mã vạch lên mạng xã hội."
      },
      {
        id: "c4-b2", num: 2, title: "Mật khẩu mạnh & Xác thực 2 yếu tố (2FA)", duration: "12 phút",
        lead: "Đặt mật khẩu Passphrase tối thiểu 12 ký tự và kích hoạt lớp khóa 2FA cho Gmail, GitHub, LMS.",
        concepts: [
          { h: "Mật khẩu mạnh", p: "Tối thiểu 12 ký tự gồm HOA + thường + số + ký tự đặc biệt." },
          { h: "Xác thực 2FA", p: "Yêu cầu thêm mã OTP từ điện thoại ngay cả khi lộ mật khẩu." },
          { h: "Không dùng chung", p: "Mỗi tài khoản quan trọng cần một mật khẩu riêng biệt." }
        ],
        sonarSteps: [
          { text: "Bật Xác minh 2 bước (2FA) trong phần Bảo mật tài khoản.", keys: "2FA ON" }
        ],
        remember: "Bật 2FA chặn được trên 90% nguy cơ bị chiếm đoạt tài khoản ngay cả khi lộ mật khẩu."
      },
      {
        id: "c4-b3", num: 3, title: "Nhận diện Lừa đảo trực tuyến (Phishing)", duration: "12 phút",
        lead: "Nhận biết 5 dấu hiệu của email/link giả mạo ngân hàng, nhà trường để bảo vệ mật khẩu và OTP.",
        concepts: [
          { h: "Tạo áp lực khẩn cấp", p: "Dọa khóa tài khoản trong 30 phút để nạn nhân hoảng loạn bấm link." },
          { h: "Tên miền giả tinh vi", p: "Soi kỹ ký tự giả như g00gle-login.com hay bank-xacminh.xyz." },
          { h: "Không chia sẻ OTP", p: "Ngân hàng và nhà trường không bao giờ hỏi mật khẩu hoặc OTP qua tin nhắn." }
        ],
        sonarSteps: [
          { text: "Di chuột qua đường link (không bấm) để xem tên miền thật.", keys: "HOVER CHECK" }
        ],
        remember: "Phishing là hình thức giả mạo tổ chức uy tín nhằm lừa người dùng tự tay cung cấp mật khẩu/OTP."
      },
      {
        id: "c4-b4", num: 4, title: "Mã độc (Malware) & Tường lửa (Firewall)", duration: "12 phút",
        lead: "Phân biệt Virus, Trojan, Ransomware, Spyware và vai trò lọc lưu lượng mạng của Firewall.",
        concepts: [
          { h: "Ransomware", p: "Mã hóa toàn bộ dữ liệu ổ cứng rồi đòi tiền chuộc." },
          { h: "Trojan & Spyware", p: "Trojan giả dạng phần mềm crack; Spyware ghi lén thao tác bàn phím." },
          { h: "Firewall (Tường lửa)", p: "Chốt bảo vệ kiểm soát và chặn các kết nối mạng trái phép." }
        ],
        sonarSteps: [
          { text: "Mở Windows Security quét nhanh mã độc và kiểm tra Firewall.", keys: "WIN → SECURITY" }
        ],
        remember: "Không tải phần mềm crack không rõ nguồn gốc — đó là nguồn lây nhiễm Trojan và Ransomware phổ biến nhất."
      },
      {
        id: "c4-b5", num: 5, title: "An toàn Wi-Fi công cộng, Backup & Bản quyền số", duration: "10 phút",
        lead: "Nguyên tắc dùng Wi-Fi công cộng an toàn, sao lưu dữ liệu định kỳ (Backup) và tôn trọng bản quyền số.",
        concepts: [
          { h: "Wi-Fi công cộng", p: "Không giao dịch ngân hàng trên Wi-Fi mở; ưu tiên 4G/5G hoặc VPN." },
          { h: "Sao lưu (Backup)", p: "Luôn lưu bài tập lớn ở ít nhất 2 nơi (Máy tính + Cloud/USB)." }
        ],
        sonarSteps: [
          { text: "Kiểm tra biểu tượng ổ khóa HTTPS trước khi đăng nhập.", keys: "CTRL + L" }
        ],
        remember: "Sao lưu định kỳ lên đám mây giúp bảo vệ toàn bộ bài tập lớn khi ổ cứng hỏng hoặc gặp Ransomware."
      }
    ]
  },
  {
    id: 5,
    zoneLabel: "TẦNG 5/5 · RÃNH MARIANA",
    title: "Chương 5 • Tư duy thuật toán",
    depthRange: "6.000m – 11.000m",
    depthMax: 11000,
    color: "#8b5cf6",
    boss: "Cá Ốc Rãnh Mariana",
    lessons: [
      {
        id: "c5-b1", num: 1, title: "Tư duy tính toán & Xác định Input / Output", duration: "12 phút",
        lead: "Nắm 4 trụ cột Tư duy tính toán và bước đầu tiên bắt buộc: xác định rõ Đầu vào (Input) và Đầu ra (Output).",
        concepts: [
          { h: "Input & Output", p: "Xác định rõ bài toán cho dữ liệu gì và cần tính ra kết quả gì." },
          { h: "Phân rã bài toán", p: "Chia bài toán lớn thành các phần nhỏ độc lập để dễ giải quyết." },
          { h: "Trừu tượng hóa", p: "Tập trung vào yếu tố cốt lõi, bỏ qua chi tiết thừa." }
        ],
        sonarSteps: [
          { text: "Ghi rõ 2 dòng Input / Output trước khi vẽ lưu đồ.", keys: "STEP 1: I/O" }
        ],
        remember: "Hiểu rõ Input và Output ngay từ đầu giúp thiết kế thuật toán đúng hướng, không lạc đề."
      },
      {
        id: "c5-b2", num: 2, title: "Thuật toán & 5 tính chất bắt buộc", duration: "12 phút",
        lead: "Hiểu khái niệm thuật toán và 5 tính chất bắt buộc: Đầu vào, Đầu ra, Tính xác định, Tính dừng, Tính hiệu quả.",
        concepts: [
          { h: "Tính xác định", p: "Mỗi bước phải rõ ràng duy nhất, không mơ hồ." },
          { h: "Tính dừng (Finiteness)", p: "Thuật toán phải kết thúc sau một số hữu hạn bước." },
          { h: "Tính hiệu quả", p: "Các bước đủ đơn giản để máy tính thực thi được." }
        ],
        sonarSteps: [
          { text: "Kiểm tra điều kiện dừng của mọi bước lặp.", keys: "FINITENESS" }
        ],
        remember: "Một quy trình chạy mãi không bao giờ dừng KHÔNG phải là thuật toán hợp lệ."
      },
      {
        id: "c5-b3", num: 3, title: "Lưu đồ thuật toán (Flowchart – 5 hình khối)", duration: "15 phút",
        lead: "Ghi nhớ ý nghĩa 5 hình khối chuẩn trong lưu đồ thuật toán để đọc và tự vẽ lưu đồ chính xác.",
        concepts: [
          { h: "Oval & Bình hành", p: "Oval: Bắt đầu / Kết thúc; Bình hành: Nhập / Xuất dữ liệu." },
          { h: "Hình Chữ nhật", p: "Khối xử lý: thực hiện phép tính hoặc gán giá trị." },
          { h: "Hình Thoi (Diamond)", p: "Khối quyết định: kiểm tra điều kiện rẽ nhánh Đúng / Sai." }
        ],
        sonarSteps: [
          { text: "Dùng Hình Thoi cho mọi câu hỏi có 2 nhánh Đúng / Sai.", keys: "DIAMOND = IF" }
        ],
        remember: "Hình thoi trong Flowchart luôn biểu thị khối kiểm tra điều kiện rẽ nhánh (Đúng/Sai)."
      },
      {
        id: "c5-b4", num: 4, title: "Cấu trúc Tuần tự & Rẽ nhánh (IF – ELSE)", duration: "12 phút",
        lead: "Biểu diễn bài toán rẽ nhánh theo điều kiện, ví dụ xét qua chương TinHocPortal khi tỷ lệ > 40% và xếp 4 bậc.",
        concepts: [
          { h: "Tuần tự", p: "Thực hiện lần lượt từ bước 1 đến bước cuối theo đúng thứ tự." },
          { h: "Rẽ nhánh IF–ELSE", p: "Nếu điều kiện Đúng làm nhánh A, ngược lại làm nhánh B." }
        ],
        sonarSteps: [
          { text: "Mô phỏng nhánh: Nếu Tỷ_lệ > 40% → Qua chương, ngược lại → Thử lại.", keys: "IF > 40%" }
        ],
        remember: "Cấu trúc rẽ nhánh giúp chương trình tự ra quyết định dựa trên dữ liệu đầu vào."
      },
      {
        id: "c5-b5", num: 5, title: "Cấu trúc Lặp (FOR/WHILE) & Tìm kiếm cơ bản", duration: "15 phút",
        lead: "Dùng vòng lặp xử lý lặp lại, chạy tay trace biến tránh lặp vô tận và phân biệt Tìm kiếm tuần tự vs nhị phân.",
        concepts: [
          { h: "Vòng lặp & Biến đếm", p: "Luôn có bước cập nhật biến đếm (i = i + 1) để đảm bảo Tính dừng." },
          { h: "Tìm kiếm tuần tự", p: "Duyệt lần lượt từ đầu đến cuối, dùng cho mọi danh sách." },
          { h: "Tìm kiếm nhị phân", p: "Chia đôi khoảng tìm cực nhanh nhưng yêu cầu danh sách ĐÃ SẮP XẾP." }
        ],
        sonarSteps: [
          { text: "Kiểm tra bảng trace biến S và i qua từng vòng lặp.", keys: "TRACE LOOP" }
        ],
        remember: "Tìm kiếm nhị phân chỉ chạy đúng trên danh sách đã sắp xếp; vòng lặp bắt buộc phải có điều kiện dừng."
      }
    ]
  }
];

const STORAGE_DONE = "thp_all_lessons_done_v3";
const CUSTOM_LESSONS_KEY = "thp_custom_lessons_v1";
const CHAPTERS_CONFIG_KEY = "thp_chapters_config_v1";
const HIDDEN_LESSONS_KEY = "thp_hidden_lessons_v1";

// Đồng bộ danh sách Chương (đặt tên / thêm / xóa), Bài giảng tự tạo và danh sách Bài giảng đang ẩn từ trang Giảng viên
(function syncChaptersAndLessons() {
  try {
    const savedChapters = JSON.parse(localStorage.getItem(CHAPTERS_CONFIG_KEY) || "null");
    if (Array.isArray(savedChapters)) {
      const builtInMap = new Map(COURSE_CHAPTERS.map(c => [c.id, c]));
      const nextList = savedChapters.map((cfg, i) => {
        const base = builtInMap.get(Number(cfg.id));
        return {
          id: Number(cfg.id),
          zoneLabel: `TẦNG ${i + 1}/${savedChapters.length} · ${(cfg.depthRange || "").toUpperCase()}`,
          title: cfg.title,
          depthRange: cfg.depthRange || "Tùy chỉnh",
          depthMax: cfg.depthMax || 11000,
          color: cfg.color || "#0ea5e9",
          boss: cfg.boss || "Trùm Đại Dương",
          lessons: base ? base.lessons.map(l => ({ ...l })) : []
        };
      });
      COURSE_CHAPTERS.splice(0, COURSE_CHAPTERS.length, ...nextList);
    }

    const hiddenIds = new Set(JSON.parse(localStorage.getItem(HIDDEN_LESSONS_KEY) || "[]"));

    const customList = JSON.parse(localStorage.getItem(CUSTOM_LESSONS_KEY) || "[]");
    customList
      .filter(item => item.status === "published" && !hiddenIds.has(item.id))
      .forEach(item => {
        const targetCh = COURSE_CHAPTERS.find(c => c.id === Number(item.chapterId));
        if (targetCh) {
          targetCh.lessons.push({
            id: item.id,
            num: targetCh.lessons.length + 1,
            title: `${item.title} (GV mới tạo)`,
            duration: item.duration || "12 phút",
            lead: item.lead || "",
            bodyHtml: item.bodyHtml || "",
            blocks: Array.isArray(item.blocks) ? item.blocks : null,
            concepts: [],
            sonarSteps: item.sonarSteps || [],
            remember: item.remember || "Ôn kỹ phần nội dung giảng viên vừa cập nhật."
          });
        }
      });

    // Lọc bỏ các bài giảng đang bị Giảng viên ẩn và đánh lại số thứ tự liên tục
    COURSE_CHAPTERS.forEach(ch => {
      ch.lessons = ch.lessons
        .filter(l => !hiddenIds.has(l.id))
        .map((l, idx) => ({ ...l, num: idx + 1 }));
    });
  } catch (e) {}
})();

let completedIds = new Set(JSON.parse(localStorage.getItem(STORAGE_DONE) || '["c1-b1","c1-b2","c1-b3","c1-b4","c1-b5","c1-b6","c1-b7"]'));
let currentChapterIdx = 0;
let currentLessonIdx = 0;
let activeSonarIdx = 0;
let searchKeyword = "";

function saveDone() {
  localStorage.setItem(STORAGE_DONE, JSON.stringify([...completedIds]));
}

function getAllLessonsCount() {
  return COURSE_CHAPTERS.reduce((sum, ch) => sum + ch.lessons.length, 0);
}

function applyChapterAccent(ch) {
  document.documentElement.style.setProperty("--accent", ch.color);
  document.documentElement.style.setProperty("--accent-soft", `${ch.color}22`);
}

function updateTopbarDepthRail() {
  const ch = COURSE_CHAPTERS[currentChapterIdx];
  if (!ch) return;
  const totalAll = getAllLessonsCount();
  const doneAll = COURSE_CHAPTERS.reduce(
    (sum, c) => sum + c.lessons.filter(l => completedIds.has(l.id)).length,
    0
  );
  const pctAll = totalAll ? Math.round((doneAll / totalAll) * 100) : 0;
  const currentDepth = totalAll ? Math.round((doneAll / totalAll) * 11000) : 0;

  document.getElementById("railZoneLabel").textContent = ch.zoneLabel;
  document.getElementById("railDepthNum").textContent = `${currentDepth.toLocaleString("vi-VN")}m`;
  document.getElementById("railProgressPct").textContent = `${pctAll}%`;
  document.getElementById("railProgressCount").textContent = `${doneAll}/${totalAll} bài`;

  const segWrap = document.getElementById("depthSegments");
  segWrap.innerHTML = COURSE_CHAPTERS.map((c, idx) => `
    <button
      class="seg-bar ${idx <= currentChapterIdx ? "reached" : ""} ${idx === currentChapterIdx ? "active" : ""}"
      style="background:${c.color};"
      type="button"
      title="${c.title} (${c.depthRange})"
      onclick="selectChapter(${idx})"
    ></button>
  `).join("");
}

function renderOutline() {
  const ch = COURSE_CHAPTERS[currentChapterIdx];
  if (!ch) return;
  const doneInCh = ch.lessons.filter(l => completedIds.has(l.id)).length;
  const pctInCh = ch.lessons.length ? Math.round((doneInCh / ch.lessons.length) * 100) : 0;
  const depthInCh = ch.lessons.length ? Math.round((doneInCh / ch.lessons.length) * ch.depthMax) : 0;

  document.getElementById("outlineProgressPct").textContent = `${pctInCh}%`;
  document.getElementById("outlineProgressFill").style.width = `${pctInCh}%`;
  document.getElementById("outlineDepthText").textContent = `${depthInCh.toLocaleString("vi-VN")}m / ${ch.depthMax.toLocaleString("vi-VN")}m`;

  const list = document.getElementById("outlineList");
  const filtered = ch.lessons.filter(l =>
    l.title.toLowerCase().includes(searchKeyword) || l.lead.toLowerCase().includes(searchKeyword)
  );

  if (filtered.length === 0) {
    list.innerHTML = `<div class="empty-box">Không tìm thấy bài học phù hợp.<br><button class="btn btn-ghost-link" style="height:32px; padding:0 8px;" type="button" onclick="clearSearch()">Xóa bộ lọc</button></div>`;
    return;
  }

  list.innerHTML = filtered.map(l => {
    const isAct = ch.lessons[currentLessonIdx]?.id === l.id;
    const isDone = completedIds.has(l.id);
    return `
      <button class="outline-item ${isAct ? "active" : ""} ${isDone ? "done" : ""}" type="button" onclick="selectLesson('${l.id}')">
        <span class="lesson-mark">${isDone ? "✓" : l.num}</span>
        <span>${l.title}</span>
      </button>
    `;
  }).join("") + `
    <a class="boss-link-item" href="student-quiz.html">
      <span class="lesson-mark" style="border-color:#fbbf24; color:#fbbf24;">B</span>
      <span>Đấu Trùm: ${ch.boss}</span>
    </a>
  `;
}

function renderStage() {
  if (!COURSE_CHAPTERS.length) {
    document.getElementById("breadcrumbText").textContent = "Chưa có chương học nào";
    document.getElementById("lessonTitle").textContent = "Hiện chưa có chương học nào được xuất bản";
    document.getElementById("lessonMeta").textContent = "Giảng viên có thể tạo chương mới tại trang Thiết kế bài giảng.";
    document.getElementById("lessonBlocksStack").innerHTML = `<div class="empty-box">Danh sách chương đang trống. Hãy vào <a href="teacher-lesson-manage.html" style="color:#38bdf8; text-decoration:underline;">Thiết kế bài giảng</a> để thêm hoặc khôi phục chương.</div>`;
    document.getElementById("sonarStepsList").innerHTML = "";
    document.getElementById("outlineList").innerHTML = `<div class="empty-box">Chưa có chương nào.</div>`;
    return;
  }

  const ch = COURSE_CHAPTERS[currentChapterIdx];
  applyChapterAccent(ch);
  updateTopbarDepthRail();
  renderOutline();

  if (!ch.lessons.length) {
    document.getElementById("breadcrumbText").textContent = `${ch.title}  /  ${ch.depthRange}`;
    document.getElementById("lessonTitle").textContent = ch.title;
    document.getElementById("lessonMeta").textContent = `Trùm chương: ${ch.boss} • Chưa có bài giảng nào trong chương này`;
    document.getElementById("lessonBlocksStack").innerHTML = `<div class="empty-box">Chương <strong>${ch.title}</strong> hiện chưa có bài giảng nào. Hãy sang <a href="teacher-lesson-manage.html" style="color:#38bdf8; text-decoration:underline;">trang Giảng viên</a> để thêm bài giảng dạng Block cho chương này!</div>`;
    document.getElementById("sonarStepsList").innerHTML = `<div class="empty-box">Chưa có hướng dẫn Sonar Ping.</div>`;
    document.getElementById("rememberText").textContent = "Chương mới đang chờ giảng viên xuất bản bài học.";
    document.getElementById("prevBtn").disabled = true;
    return;
  }

  const lesson = ch.lessons[currentLessonIdx];
  const isDone = completedIds.has(lesson.id);

  document.getElementById("breadcrumbText").textContent = `Chương ${ch.id}  /  Bài ${lesson.num}  /  ${ch.depthRange}`;
  document.getElementById("lessonTitle").textContent = lesson.title;
  document.getElementById("lessonMeta").textContent = `Thời lượng ${lesson.duration} • ${lesson.sonarSteps.length} hướng dẫn thao tác Sonar • Trùm chương: ${ch.boss}`;

  const badge = document.getElementById("markDoneBadge");
  badge.textContent = isDone ? "✓ ĐÃ HOÀN THÀNH" : "ĐÁNH DẤU HOÀN THÀNH";
  badge.className = `boss-ready-badge ${isDone ? "done" : ""}`;

  renderLessonBlocks(lesson);

  renderSonarSteps();
  document.getElementById("rememberText").textContent = lesson.remember;

  document.getElementById("prevBtn").disabled = currentLessonIdx === 0;
  const nextBtn = document.getElementById("nextBtn");
  if (currentLessonIdx === ch.lessons.length - 1) {
    nextBtn.textContent = `Vào Đấu Trùm: ${ch.boss} →`;
    nextBtn.onclick = () => { window.location.href = "student-quiz.html"; };
  } else {
    nextBtn.textContent = "Bài tiếp theo →";
    nextBtn.onclick = () => {
      currentLessonIdx++;
      activeSonarIdx = 0;
      loadWithSkeleton();
    };
  }
}

function toYoutubeEmbed(url = "") {
  const m = String(url).match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/);
  return m ? `https://www.youtube.com/embed/${m[1]}` : null;
}

function buildDefaultBlocks(lesson) {
  if (Array.isArray(lesson.blocks) && lesson.blocks.length) return lesson.blocks;
  const out = [
    { type: "heading", level: "h2", align: "left", color: "#38bdf8", text: lesson.title },
    { type: "content", style: "paragraph", html: lesson.bodyHtml || lesson.lead, mediaType: "none", mediaUrl: "", mediaCaption: "" }
  ];
  (lesson.concepts || []).forEach((c, idx) => {
    out.push({ type: "heading", level: "h3", align: "left", color: "#2dd4bf", text: `${idx + 1}. ${c.h}` });
    out.push({ type: "content", style: idx === 0 ? "callout" : "paragraph", html: c.p, mediaType: "none", mediaUrl: "", mediaCaption: "" });
  });
  return out;
}

function renderLessonBlocks(lesson) {
  const stack = document.getElementById("lessonBlocksStack");
  const blocks = buildDefaultBlocks(lesson);

  stack.innerHTML = blocks.map(b => {
    if (b.type === "heading") {
      const tag = ["h1", "h2", "h3"].includes(b.level) ? b.level : "h2";
      const sizeStyle = b.fontSize ? `font-size:${b.fontSize}px;` : "";
      return `
        <div class="view-block-heading">
          <${tag} style="${sizeStyle} text-align:${b.align || "left"}; color:${b.color || "#f0f9ff"};">${b.text || ""}</${tag}>
        </div>
      `;
    }

    let mediaHtml = "";
    if (b.mediaType === "image" && b.mediaUrl) {
      mediaHtml = `
        <figure class="block-media-figure">
          <img src="${b.mediaUrl}" alt="${b.mediaCaption || "Ảnh minh họa"}" />
          ${b.mediaCaption ? `<figcaption class="block-media-caption">${b.mediaCaption}</figcaption>` : ""}
        </figure>
      `;
    } else if (b.mediaType === "video" && b.mediaUrl) {
      const yt = toYoutubeEmbed(b.mediaUrl);
      mediaHtml = `
        <figure class="block-media-figure">
          ${yt
            ? `<iframe src="${yt}" allowfullscreen title="Video minh họa"></iframe>`
            : `<video src="${b.mediaUrl}" controls></video>`}
          ${b.mediaCaption ? `<figcaption class="block-media-caption">${b.mediaCaption}</figcaption>` : ""}
        </figure>
      `;
    }

    const contentSizeStyle = b.fontSize ? `font-size:${b.fontSize}px;` : "";
    return `
      <div class="view-block-content style-${b.style || "paragraph"}" style="${contentSizeStyle}">
        <div>${b.html || ""}</div>
        ${mediaHtml}
      </div>
    `;
  }).join("");
}

function renderSonarSteps() {
  const lesson = COURSE_CHAPTERS[currentChapterIdx].lessons[currentLessonIdx];
  document.getElementById("sonarStepsList").innerHTML = lesson.sonarSteps.map((s, idx) => `
    <div class="sonar-step-row ${idx === activeSonarIdx ? "active" : ""}" onclick="setSonarStep(${idx})">
      <div class="sonar-ring"><div class="sonar-dot"></div></div>
      <div class="sonar-step-text">${s.text}</div>
      <span class="shortcut-pill mono">${s.keys}</span>
    </div>
  `).join("");
}

function setSonarStep(idx) {
  activeSonarIdx = idx;
  renderSonarSteps();
}

function loadWithSkeleton() {
  document.getElementById("loadingSkeleton").style.display = "block";
  document.getElementById("stageContent").style.display = "none";
  setTimeout(() => {
    document.getElementById("loadingSkeleton").style.display = "none";
    document.getElementById("stageContent").style.display = "flex";
    renderStage();
  }, 220);
}

function selectChapter(idx) {
  currentChapterIdx = idx;
  currentLessonIdx = 0;
  activeSonarIdx = 0;
  searchKeyword = "";
  document.getElementById("outlineSearch").value = "";
  document.getElementById("chapterSelect").value = String(idx);
  loadWithSkeleton();
}

function selectLesson(id) {
  const ch = COURSE_CHAPTERS[currentChapterIdx];
  const idx = ch.lessons.findIndex(l => l.id === id);
  if (idx !== -1) {
    currentLessonIdx = idx;
    activeSonarIdx = 0;
    loadWithSkeleton();
  }
}

function clearSearch() {
  searchKeyword = "";
  document.getElementById("outlineSearch").value = "";
  renderOutline();
}

const chSelect = document.getElementById("chapterSelect");
chSelect.innerHTML = COURSE_CHAPTERS.map((c, idx) => `<option value="${idx}">${c.title}</option>`).join("");
chSelect.addEventListener("change", (e) => selectChapter(Number(e.target.value)));

document.getElementById("outlineSearch").addEventListener("input", (e) => {
  searchKeyword = e.target.value.trim().toLowerCase();
  renderOutline();
});

document.getElementById("markDoneBadge").addEventListener("click", () => {
  const id = COURSE_CHAPTERS[currentChapterIdx].lessons[currentLessonIdx].id;
  if (completedIds.has(id)) completedIds.delete(id);
  else completedIds.add(id);
  saveDone();
  renderStage();
});

document.getElementById("prevBtn").addEventListener("click", () => {
  if (currentLessonIdx > 0) {
    currentLessonIdx--;
    activeSonarIdx = 0;
    loadWithSkeleton();
  }
});

document.getElementById("feedbackBtn").addEventListener("click", () => {
  document.getElementById("feedbackMsg").textContent = "";
  document.getElementById("feedbackModal").classList.add("open");
});

document.getElementById("closeFeedbackBtn").addEventListener("click", () => {
  document.getElementById("feedbackModal").classList.remove("open");
});

document.getElementById("feedbackForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const val = document.getElementById("feedbackInput").value.trim();
  const msg = document.getElementById("feedbackMsg");
  if (val.length < 5) {
    msg.style.color = "#fb7185";
    msg.textContent = "Vui lòng nhập góp ý ít nhất 5 ký tự.";
    return;
  }
  msg.style.color = "#34d399";
  msg.textContent = "✓ Đã gửi góp ý bài học thành công!";
  document.getElementById("feedbackInput").value = "";
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

renderStage();
