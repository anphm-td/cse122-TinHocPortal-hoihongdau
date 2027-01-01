/* ============================================================
   TinHocPortal — review-bank.js
   Ngân hàng dữ liệu thẻ ôn tập nguyên tử (không dùng fetch / ES module).
   Gắn toàn cục vào window.REVIEW_BANK.
   Chuẩn hóa theo REVIEW_SPEC.md: 1 thẻ = 1 ý lõi, đủ 5 modes + Feynman.
   ============================================================ */
(function (global) {
  "use strict";

  global.REVIEW_BANK = [
    {
      cardId: "ch1-09a",
      lessonCode: "ch1-09",
      lessonTitle: "Cộng tác soạn thảo, Biểu mẫu tương tác và Xử lý PDF chuyên nghiệp",
      concept: "So sánh hai bản Word khi không bật Track Changes",
      trapMyth: "Combine mới tìm khác biệt giữa hai bản Word chưa bật theo dõi.",
      oneLineRule: "Compare dò bản rời; Combine gộp bản đã theo dõi.",
      twinPair: { leftLabel: "Compare", leftNote: "Dò khác biệt giữa hai bản", rightLabel: "Combine", rightNote: "Gộp nhiều bản có vết sửa" },
      microFix: { prefix: "Bản sửa không bật Track Changes: dùng ", wrongToken: "Combine", rightToken: "Compare", suffix: " để dò khác biệt." },
      contrastPair: ["Compare", "Combine"],
      modes: {
        match: {
          pairs: [
            {
              left: "Đối tác sửa hợp đồng nhưng quên bật Track Changes",
              right: "Compare"
            },
            {
              left: "Gộp nhận xét và vết sửa từ nhiều người vào một bản chính",
              right: "Combine"
            },
            {
              left: "Chốt chấp nhận hoặc từ chối từng vết sửa đổi",
              right: "Accept / Reject"
            },
            {
              left: "Khóa chỉnh sửa toàn văn bản, chỉ chừa ô biểu mẫu",
              right: "Restrict Editing"
            }
          ],
          distractor: "No Markup",
          hint: "Compare dò bản không bật theo dõi; Combine gộp nhiều bản có sẵn vết sửa."
        },
        cloze: {
          template: "Khi cần dò lại thay đổi giữa 2 bản .docx không bật Track Changes, dùng công cụ {{0}} trong tab {{1}}.",
          answers: ["Compare", "Review"],
          hint1: "Ô 1 bắt đầu bằng chữ C; ô 2 là tab chứa Track Changes.",
          wordBank: ["Compare", "Combine", "Review", "References", "Layout"]
        },
        pipeline: {
          prompt: "Sắp xếp đúng thứ tự dò khác biệt khi đối tác gửi lại bản Word không bật Track Changes:",
          steps: [
            "Mở tab Review trên thanh công cụ Word",
            "Chọn Compare → Compare...",
            "Chọn bản gốc và bản đã sửa cần đối chiếu",
            "Duyệt các điểm khác biệt bằng Accept hoặc Reject"
          ],
          hint: "Bắt đầu từ tab Review, mở hộp thoại Compare trước khi chọn hai tệp nguồn."
        },
        spot_error: {
          prompt: "Một bạn muốn tìm chỗ đối tác tự sửa trong hợp đồng nhưng thao tác như sau. Bấm vào dòng gây sót lỗi:",
          lines: [
            { text: "1. Mở song song 2 tệp hợp đồng bằng mắt thường", isError: false },
            { text: "2. Vào Review → chọn Combine để tìm khác biệt bản không bật Track Changes", isError: true },
            { text: "3. Kiểm tra khung Revisions sau khi Word đối chiếu xong", isError: false },
            { text: "4. Ghi nhận từng đoạn lệch để trao đổi lại với đối tác", isError: false }
          ],
          errorExplain: "Combine dùng để gộp vết sửa đã bật Track Changes từ nhiều người; khi đối tác quên bật Track Changes phải dùng Compare."
        },
        rapid_contrast: [
          {
            prompt: "Đối tác sửa lại tệp nhưng không bật Track Changes",
            options: ["Compare", "Combine"],
            answer: "Compare"
          },
          {
            prompt: "Gộp phản hồi từ 3 người duyệt khác nhau",
            options: ["Compare", "Combine"],
            answer: "Combine"
          },
          {
            prompt: "Ẩn tạm vết sửa trên màn hình nhưng vẫn giữ lịch sử",
            options: ["No Markup", "Accept All"],
            answer: "No Markup"
          }
        ]
      },
      explanation: "Compare dùng để tìm khác biệt giữa 2 bản tài liệu rời rạc kể cả khi đối tác quên bật Track Changes; Combine dùng để hợp nhất bản sửa của nhiều người.",
      feynmanPrompt: "Phân biệt Compare và Combine trong 1 câu ngắn.",
      feynmanRef: "Compare dò khác biệt giữa 2 bản không theo dõi sửa đổi, còn Combine gộp các bản đã bật Track Changes/Comments từ nhiều người."
    },
    {
      cardId: "ch1-09b",
      lessonCode: "ch1-09",
      lessonTitle: "Cộng tác soạn thảo, Biểu mẫu tương tác và Xử lý PDF chuyên nghiệp",
      concept: "Làm sạch bình luận và siêu dữ liệu ẩn trước khi gửi tệp",
      trapMyth: "No Markup ẩn lịch sử sửa nên tệp đã sạch để gửi.",
      oneLineRule: "Inspect Document xóa dữ liệu ẩn; No Markup chỉ che hiển thị.",
      twinPair: { leftLabel: "Inspect Document", leftNote: "Quét và gỡ dữ liệu ẩn", rightLabel: "No Markup", rightNote: "Chỉ ẩn vết sửa trên màn hình" },
      microFix: { prefix: "Muốn gỡ siêu dữ liệu trước khi gửi, chạy ", wrongToken: "No Markup", rightToken: "Inspect Document", suffix: " trước." },
      contrastPair: ["Inspect Document", "No Markup"],
      modes: {
        match: {
          pairs: [
            {
              left: "Quét và gỡ bình luận, tên tác giả và dữ liệu ẩn",
              right: "Inspect Document"
            },
            {
              left: "Chỉ ẩn tạm vết sửa trên màn hình để dễ đọc",
              right: "No Markup"
            },
            {
              left: "Chốt toàn bộ vết sửa để không còn lịch sử thay đổi",
              right: "Accept All"
            },
            {
              left: "Ngừng ghi nhận thêm vết sửa mới từ thao tác gõ",
              right: "Tắt Track Changes"
            }
          ],
          distractor: "Protect Document",
          hint: "Inspect Document mới xóa dữ liệu ẩn; No Markup và Protect Document không làm sạch lịch sử."
        },
        cloze: {
          template: "Để gỡ siêu dữ liệu ẩn trước khi gửi, vào File → Info → Check for Issues → {{0}}. Sau khi duyệt xong vết sửa, nhớ tắt {{1}} trước khi xuất PDF.",
          answers: ["Inspect Document", "Track Changes"],
          hint1: "Ô 1 bắt đầu bằng chữ I (2 từ); ô 2 là tính năng theo dõi sửa đổi trong tab Review.",
          wordBank: ["Inspect Document", "Protect Document", "Track Changes", "No Markup", "Combine"]
        },
        pipeline: {
          prompt: "Lắp đúng 4 bước làm sạch tệp Word trước khi gửi đối tác hoặc xuất PDF:",
          steps: [
            "Accept hoặc Reject toàn bộ thay đổi",
            "Tắt Track Changes",
            "Xóa hết Comments",
            "Chạy Inspect Document"
          ],
          hint: "Chốt nội dung trước, ngừng theo dõi, xóa bình luận rồi mới quét dữ liệu ẩn cuối cùng."
        },
        spot_error: {
          prompt: "Nhật ký thao tác trước giờ gửi hợp đồng cho đối tác. Bấm vào dòng gây rò rỉ dữ liệu ẩn:",
          lines: [
            { text: "1. Mở Review → chọn No Markup để không thấy vạch đỏ", isError: true },
            { text: "2. Đổi tên tệp thêm _FINAL.docx", isError: false },
            { text: "3. Xuất hoặc đính kèm tệp gửi đối tác", isError: false },
            { text: "4. Xóa lịch sử email nháp cũ trên máy", isError: false }
          ],
          errorExplain: "No Markup chỉ ẩn hiển thị trên màn hình, lịch sử sửa và bình luận vẫn nằm nguyên trong tệp; đổi tên _FINAL.docx không xóa dữ liệu ẩn."
        },
        rapid_contrast: [
          {
            prompt: "Xóa sạch tên tác giả, bình luận và thông tin ẩn",
            options: ["Inspect Document", "Protect Document"],
            answer: "Inspect Document"
          },
          {
            prompt: "Chốt hẳn nội dung để xóa sạch dấu vết chỉnh sửa",
            options: ["No Markup", "Accept All"],
            answer: "Accept All"
          },
          {
            prompt: "Che tạm ghi chú đỏ trên màn hình khi đang rà soát",
            options: ["No Markup", "Inspect Document"],
            answer: "No Markup"
          }
        ]
      },
      explanation: "No Markup chỉ ẩn hiển thị trên màn hình còn lịch sử sửa và bình luận vẫn nằm trong tệp; phải chốt thay đổi, tắt Track Changes và chạy Inspect Document trước khi gửi.",
      feynmanPrompt: "Vì sao chọn No Markup rồi đổi tên _FINAL.docx vẫn có thể lộ dữ liệu ẩn?",
      feynmanRef: "No Markup chỉ tắt hiển thị tạm thời chứ không xóa Comments/Revisions, còn đổi tên tệp không hề tác động vào siêu dữ liệu bên trong."
    }
  ];
})(window);
