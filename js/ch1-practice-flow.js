(function (global) {
  "use strict";

  global.THPCh1PracticeFlow = {
    "ch1-01": {
      wordGuide: true,
      prediction: "Trong bản mẫu, lệnh nào lùi riêng dòng đầu của mỗi đoạn?",
      options: ["First line", "Hanging"],
      correct: 0,
      recap: "Enter tạo đoạn mới. First line lùi dòng đầu. After cách đoạn. Right Tab kèm Leader tạo dòng chấm."
    },
    "ch1-02": {
      scenario: "Bảng danh sách sinh viên dài hai trang. Trang sau thiếu dòng tên cột.",
      prediction: "Thao tác nào giúp tên cột tự lặp trên trang tiếp theo?",
      options: ["AutoFit Window", "Repeat Header Rows"],
      correct: 1,
      control: "[data-t-toggle='repeatHdr']",
      task: "Bật Repeat Header Rows. Sau đó đổi AutoFit để xem hai tùy chọn tác động vào đâu.",
      transfer: "Giữ chế độ lặp tiêu đề và chọn AutoFit Window để bảng vừa chiều rộng trang.",
      recap: "Repeat Header Rows giúp đọc bảng dài qua nhiều trang. AutoFit Window điều chỉnh chiều rộng bảng."
    },
    "ch1-03": {
      scenario: "Đề mục đã được in đậm trong báo cáo nhưng mục lục tự động vẫn bỏ sót.",
      prediction: "Word dùng gì để nhận ra một đề mục trong mục lục?",
      options: ["Heading Style", "Chữ in đậm"],
      correct: 0,
      control: "[data-c3-auto]",
      task: "Gán chuẩn mẫu, rồi đổi một dòng về Normal và quan sát mục lục.",
      transfer: "Đưa dòng đó trở lại mục lục ở cấp dưới bằng Heading 2.",
      recap: "Mục lục dựa vào cấp Heading. In đậm chỉ thay đổi cách chữ hiển thị."
    },
    "ch1-04": {
      scenario: "Một mẫu thư mời dùng chung cho ba sinh viên. Mỗi người có ngày sinh và mức học bổng riêng.",
      prediction: "Để kiểm tra thông tin của từng người trước khi xuất thư, bạn bật gì?",
      options: ["Finish & Merge", "Preview Results"],
      correct: 1,
      control: "[data-m-toggle='preview']",
      task: "Bật Preview Results và chuyển sang người nhận thứ hai. Thử công tắc định dạng ngày.",
      transfer: "Chuyển sang người nhận thứ ba và định dạng mức học bổng để dễ đọc.",
      recap: "Preview Results cho xem từng bản ghi. Công tắc định dạng đổi cách hiển thị ngày và số trong thư."
    },
    "ch1-05": {
      scenario: "Ba sản phẩm cùng dùng tỷ giá trong ô C2 để đổi từ USD sang VND.",
      prediction: "Địa chỉ nào giữ tỷ giá ở C2 khi kéo công thức xuống?",
      options: ["C2", "$C$2"],
      correct: 1,
      control: "[data-f4-btn]",
      task: "Bấm F4 đến khi thấy $C$2. So sánh số tiền ở ba dòng trước và sau khi cố định.",
      transfer: "Tìm một địa chỉ khác bằng F4 vẫn giữ được tỷ giá khi chỉ sao chép xuống.",
      recap: "$C$2 giữ cả cột và dòng. Khi chỉ kéo xuống, C$2 cũng giữ được dòng chứa tỷ giá."
    },
    "ch1-06": {
      scenario: "Một lớp yêu cầu điểm từ 5 và nghỉ tối đa 3 buổi để được qua môn.",
      prediction: "Điểm 9 nhưng nghỉ 4 buổi thì kết quả là gì?",
      options: ["Học lại", "Đạt"],
      correct: 0,
      control: "[data-c6di]",
      task: "Đặt điểm 9 và số buổi nghỉ là 4. Giảm xuống 3 và so sánh kết quả.",
      transfer: "Giữ số buổi nghỉ là 3. Thử lần lượt điểm 4,9 và 5 để tìm ranh giới qua môn.",
      recap: "AND chỉ đúng khi cả hai điều kiện đều đạt. IF dùng kết quả đó để chọn nhánh."
    },
    "ch1-07": {
      scenario: "Bạn có bảng doanh số theo khu vực và theo nhóm hàng.",
      prediction: "Muốn xem tổng doanh số từng khu vực, bạn đưa gì vào Rows?",
      options: ["Nhóm hàng", "Khu vực"],
      correct: 1,
      control: "[data-pv]",
      task: "Chọn Khu vực trong Pivot Table và đọc cột có doanh số cao nhất.",
      transfer: "Đổi trục Rows sang nhóm hàng để trả lời câu hỏi nhóm nào bán tốt nhất.",
      recap: "Trường trong Rows quyết định cách nhóm dữ liệu. Pivot Table tính lại tổng theo từng nhóm."
    },
    "ch1-08": {
      scenario: "Bạn cần đổi logo và phông chữ cho hai slide dùng cùng mẫu.",
      prediction: "Bạn chỉnh ở đâu để cả hai slide cùng cập nhật?",
      options: ["Slide Master", "Từng hộp tiêu đề"],
      correct: 0,
      control: "[data-s8t='master']",
      task: "Bật Slide Master và quan sát cả hai slide. Sau đó rút gọn nội dung.",
      transfer: "Chỉnh một slide để đọc từ xa bằng cách tăng cỡ chữ và tương phản.",
      recap: "Slide Master giúp đồng bộ thiết kế. Cỡ chữ, tương phản và lượng nội dung quyết định độ dễ đọc."
    },
    "ch1-09": {
      scenario: "Tài liệu gửi đi vẫn có hai ngày nộp bài do Track Changes ghi lại lần chỉnh sửa.",
      prediction: "Sau khi chọn No Markup, người nhận còn có thể bật lại để xem vết sửa không?",
      options: ["Không, vết sửa đã bị xóa", "Có, vết sửa chỉ đang được ẩn"],
      correct: 1,
      control: "[data-c9-view]",
      task: "Chọn No Markup, rồi bật All Markup để kiểm tra hai ngày nộp.",
      transfer: "Giữ ngày nộp mới bằng Accept All, rồi bật lại All Markup để kiểm tra.",
      recap: "No Markup chỉ ẩn cách hiển thị. Accept hoặc Reject xử lý vết sửa trong tài liệu."
    },
    "ch1-10": {
      scenario: "Danh sách tên có khoảng trắng thừa và tên trùng, khiến bảng tổng hợp khó dùng.",
      prediction: "Bạn dùng hàm nào để loại khoảng trắng thừa trước khi lọc trùng?",
      options: ["TRIM", "SORT"],
      correct: 0,
      control: "[data-c10='trim']",
      task: "Bật TRIM, PROPER và UNIQUE. Quan sát danh sách sau mỗi thao tác.",
      transfer: "Bật SORT, chặn vùng kết quả rồi bỏ chặn để quan sát và xử lý lỗi #SPILL!.",
      recap: "Làm sạch dữ liệu trước khi lọc trùng. Công thức mảng cần vùng kết quả trống để mở rộng."
    },
    "ch1-11": {
      scenario: "Người xem chỉ muốn kiểm tra kết quả quý 2 trong báo cáo cả năm.",
      prediction: "Dùng công cụ nào để xem riêng quý 2 mà vẫn giữ dữ liệu gốc?",
      options: ["Xóa các quý còn lại", "Slicer theo quý"],
      correct: 1,
      control: "[data-q='Q2']",
      task: "Chọn quý 2 trên Slicer và đọc các chỉ số đã cập nhật.",
      transfer: "Chuyển về Cả năm, rồi thử tùy chọn in vừa một trang theo chiều ngang.",
      recap: "Slicer đổi dữ liệu đang xem. Tùy chọn in đổi bố cục đầu ra và có thể làm chữ nhỏ đi."
    },
    "ch1-12": {
      scenario: "Bạn muốn nhờ AI tóm tắt danh sách khảo sát có số điện thoại mẫu.",
      prediction: "Bạn làm gì với số điện thoại trước khi gửi dữ liệu?",
      options: ["Ẩn danh dữ liệu", "Gửi nguyên văn để AI tự bỏ qua"],
      correct: 0,
      control: "[data-pii]",
      task: "Bật ẩn danh rồi ghép đủ mục tiêu, nguồn và yêu cầu đầu ra vào lời nhắc.",
      transfer: "Tắt phần nguồn và so sánh hai lời nhắc. Xác định bản nào giúp người đọc kiểm chứng kết quả.",
      recap: "Chỉ cung cấp dữ liệu đã xử lý phù hợp. Nêu rõ nguồn và kiểm tra đầu ra AI với dữ liệu gốc."
    },
    "ch1-13": {
      scenario: "Slide gửi đối tác cần nhấn mạnh quý 3. Tệp Excel nguồn có các sheet nội bộ.",
      prediction: "Cách dán nào giữ hình biểu đồ mà không đính kèm sổ Excel?",
      options: ["Embed Workbook", "Picture"],
      correct: 1,
      control: "[data-p13-hl]",
      task: "Bật Highlight & De-emphasize và quan sát cột quý 3.",
      transfer: "So sánh Embed Workbook với Picture, rồi chọn chế độ phù hợp để gửi ra ngoài.",
      recap: "Màu nhấn hướng mắt người xem vào số liệu chính. Dán dưới dạng ảnh tách biểu đồ khỏi sổ Excel nguồn."
    }
  };
})(window);
