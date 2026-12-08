---
id: ch1-09
chapterId: ch1
order: 9
title: "Cộng tác soạn thảo, Biểu mẫu tương tác và Xử lý PDF chuyên nghiệp"
shortTitle: "Cộng tác Word, Biểu mẫu & PDF"
summary: "Làm chủ quy trình phản biện văn bản bằng Track Changes, Comments và Compare; thiết kế biểu mẫu điện tử với Content Controls và Restrict Editing; kiểm tra siêu dữ liệu bằng Document Inspector và xuất, xử lý, ký số PDF chuẩn công sở."
status: published
badge: "Bài học"
badgeVariant: info
tags: ["Word", "Track Changes", "Content Controls", "PDF & Chữ ký số"]
videoUrl: ""
videoCaption: "Video • Bài 09: Quy trình cộng tác Word, Biểu mẫu điện tử và Xử lý PDF chuẩn doanh nghiệp"
videoDuration: "14:00"
practiceId: "TH-W05"
rememberTitle: "Ghi nhớ"
rememberText: "Luôn bật Track Changes (Ctrl+Shift+E) khi góp ý hợp đồng/báo cáo; dùng Compare để phát hiện chỉnh sửa lén; khóa biểu mẫu Content Controls bằng Filling in forms; và bắt buộc chạy Inspect Document xóa Comments/Metadata trước khi xuất PDF hoặc gửi đối tác."
readingTime: "14 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 1 • MẶT TRỜI"
depth: "150m"
---

# Bài 09: Cộng tác soạn thảo, Biểu mẫu tương tác và Xử lý PDF chuyên nghiệp

**Thời gian đọc:** 14 phút | **Độ sâu trạm học:** 150m | **Công cụ:** Microsoft Word & PDF | **Điều kiện hoàn thành:** Đọc tối thiểu 14 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

- **Cách học hiệu quả:** Trong môi trường doanh nghiệp và cơ quan nghiên cứu, một bản hợp đồng, nhật ký hải trình hay báo cáo dự án hiếm khi do một người viết một mạch rồi gửi đi ngay. Văn bản luôn đi qua nhiều vòng rà soát giữa chuyên viên, trưởng nhóm, pháp chế và đối tác. Hãy mở **Microsoft Word** song song khi đọc bài này để thử trực tiếp thẻ **Review** (Track Changes, Comments, Compare), bật thẻ **Developer** (Content Controls) và chạy thử lệnh **File → Info → Inspect Document** trước khi xuất tệp PDF.
- **Minh chứng hoàn thành trên TinHocPortal:** Đọc tối thiểu **14 phút**, cuộn đọc tối thiểu **90% trang** và hoàn thành 3 câu hỏi tự kiểm tra cuối bài trước khi thực hiện [Thực hành TH-W05](../practices/TH-W05.md).

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:

1. Vận hành thành thạo quy trình rà soát, phản biện và hợp nhất tài liệu nhiều người tham gia bằng **Track Changes**, **Comments**, **Accept/Reject** và **Compare/Combine**.
2. Thiết kế biểu mẫu điện tử chuyên nghiệp trong Word bằng nhóm công cụ **Content Controls** (Text, Date Picker, Drop-Down List, Check Box) kết hợp **Restrict Editing** để người điền không thể làm vỡ bố cục mẫu.
3. Kiểm toán và làm sạch hoàn toàn siêu dữ liệu ẩn (*Metadata*), lịch sử chỉnh sửa và bình luận nội bộ bằng **Document Inspector** trước khi phát hành tài liệu ra ngoài tổ chức.
4. Xuất tệp **PDF chuẩn công sở** (giữ nguyên Bookmark từ Heading, tối ưu dung lượng, hiểu rõ **PDF/A**, **OCR** nhận dạng chữ từ bản quét và phân biệt ảnh chữ ký với **Chữ ký số PKI**).
5. Ứng dụng trợ lý AI theo khung **CGSE** để rà soát mâu thuẫn điều khoản, chuẩn hóa văn phong phản biện mà không làm rò rỉ dữ liệu nhạy cảm.

---

## Liên tưởng đại dương

Ở độ sâu **150m** trong **Tầng Mặt Trời**, trước mỗi chuyến xuất bến của tàu khảo sát biển, cuốn **Nhật ký kiểm định an toàn (Safety Logbook)** phải đi qua chữ ký xác nhận của kỹ sư vỏ tàu, trưởng nhóm cảm biến và thuyền trưởng. Mọi chỉnh sửa thông số áp suất hay lịch trình không bao giờ được tẩy xóa lén bằng bút xóa — mỗi thay đổi đều phải ghi rõ người sửa, thời điểm sửa và lý do; khi chốt xong, hồ sơ được niêm phong chống giả mạo trước khi lưu kho. Trong **Microsoft Word**, **Track Changes**, **Compare**, **Content Controls**, **Document Inspector** và **PDF có chữ ký số** chính là quy trình kiểm định và niêm phong nhật ký chuyên nghiệp ấy cho mọi văn bản công sở.

```mermaid
flowchart LR
    A["1. Soạn bản nháp (Draft)"] --> B["2. Phản biện minh bạch (Track Changes & Comments)"]
    B --> C["3. Đối chiếu & Chốt bản (Compare -> Accept/Reject)"]
    C --> D["4. Làm sạch dấu vết (Document Inspector)"]
    D --> E["5. Niêm phong phát hành (PDF + Bookmarks / Chữ ký số)"]
```

---

## 9.1. Cộng tác soạn thảo và kiểm soát thay đổi trong Word

Toàn bộ công cụ cộng tác chuyên nghiệp tập trung tại thẻ **Review** trên thanh Ribbon của Microsoft Word.

### 9.1.1. Theo dõi thay đổi với Track Changes (`Ctrl + Shift + E`)

Khi bật **Track Changes**, mọi thao tác gõ thêm chữ, xóa bớt từ, đổi phông chữ hoặc chèn bảng của bạn đều được Word ghi lại thành một lớp đánh dấu (*Markup*) gắn liền với **tên tác giả** và **dấu thời gian (Timestamp)** mà không ghi đè mất nội dung gốc.

- **Bật/Tắt nhanh:** Nhấn `Ctrl + Shift + E` hoặc vào **Review → Tracking → Track Changes**.
- **Chế độ hiển thị (*Display for Review*) — CỰC KỲ QUAN TRỌNG:**

| Chế độ hiển thị | Điều bạn nhìn thấy trên màn hình | Mục đích sử dụng chuẩn | Rủi ro nếu hiểu nhầm |
| :--- | :--- | :--- | :--- |
| **Simple Markup** *(Mặc định)* | Văn bản trông sạch sẽ, chỉ có vạch đỏ dọc bên lề trái tại dòng có thay đổi. | Đọc mạch nội dung trơn tru trong khi vẫn biết đoạn nào đã bị sửa. | Dễ bỏ sót chi tiết từ bị xóa nếu không bấm vào vạch đỏ để mở rộng. |
| **All Markup** | Hiển thị đầy đủ chữ thêm (gạch chân màu), chữ xóa (gạch ngang) và khung bóng bình luận bên phải. | Dùng khi đối chiếu từng dấu phẩy, con số trong hợp đồng, báo giá, điều khoản kỹ thuật. | Màn hình rối nếu có quá nhiều vòng sửa cùng lúc. |
| **No Markup** | Hiển thị bản văn bản như thể mọi thay đổi đã được chấp nhận, ẩn toàn bộ vạch đỏ và ghi chú. | Xem trước bố cục trang in hoặc đọc thử bản sạch cuối cùng. | **Cạm bẫy nguy hiểm nhất:** Chỉ là *ẩn hiển thị*, lịch sử sửa và bình luận nội bộ vẫn nằm nguyên trong tệp `.docx`! |
| **Original** | Hiển thị văn bản gốc ban đầu trước khi có bất kỳ chỉnh sửa nào. | Đối chiếu nhanh ý tứ ban đầu của người soạn thảo. | Không thấy các góp ý mới nhất của đồng nghiệp. |

- **Khóa chế độ theo dõi (`Lock Tracking`):** Nếu bạn gửi tệp hợp đồng cho đối tác và muốn chắc chắn họ không thể tắt Track Changes rồi âm thầm sửa số tiền, hãy chọn mũi tên dưới nút **Track Changes → Lock Tracking** và đặt mật khẩu. Khi đó nút tắt Track Changes sẽ bị làm mờ cho đến khi nhập đúng mật khẩu.

### 9.1.2. Thảo luận có kiểm soát bằng Comments và `@mention`

Thay vì viết câu ghi chú như *"[Hỏi anh Minh: thông số chi phí thuê tàu này đã gồm VAT chưa?]"* trực tiếp vào thân văn bản (rất dễ quên xóa khi in), hãy dùng **Comments**:

1. Bôi đen đúng cụm từ hoặc con số cần trao đổi → nhấn **Review → New Comment** (hoặc `Ctrl + Alt + M`).
2. Nếu tài liệu đang lưu trên **OneDrive / SharePoint**, gõ `@TênĐồngNghiệp` để hệ thống tự gửi email thông báo kèm đường dẫn nhảy thẳng tới đúng đoạn văn đó.
3. Khi đồng nghiệp trả lời (*Reply*) và vấn đề đã chốt xong, nhấn **Resolve** (đánh dấu đã xử lý, bình luận mờ đi nhưng vẫn giữ biên bản trao đổi) hoặc **Delete** (xóa hẳn bình luận trước khi phát hành).

### 9.1.3. Duyệt thay đổi (`Accept` / `Reject`) và Quy trình chốt văn bản

Người chịu trách nhiệm cuối cùng (*Document Owner*) mở tệp ở chế độ **All Markup**, dùng nút **Previous / Next** trong nhóm **Changes** để đi lần lượt từng điểm sửa:
- Chọn **Accept and Move to Next** để biến phần sửa thành văn bản chính thức.
- Chọn **Reject and Move to Next** để hủy bỏ chỉnh sửa và giữ nguyên bản gốc.
- Sau khi xử lý xong toàn bộ thay đổi, **bắt buộc tắt Track Changes** (nếu quên tắt, những thao tác chỉnh sửa nhỏ tiếp theo lại tiếp tục sinh vạch đỏ mới).
- Kiểm tra cuối bằng **Review → Reviewing Pane**: khung thống kê bên trái phải báo **0 Revisions** và **0 Comments** trước khi chốt phát hành.

### 9.1.4. So sánh hai phiên bản bằng Compare & Combine

Tình huống thực tế rất phổ biến: đối tác trả lại tệp `HopDong_DaSua.docx` nhưng họ **không bật Track Changes** khi sửa. Nếu đọc bằng mắt thường một bản hợp đồng 20 trang, bạn gần như chắc chắn sẽ bỏ sót việc họ đổi thời hạn thanh toán từ `15 ngày` thành `45 ngày` hoặc đổi tỷ lệ phạt từ `8%` xuống `0.8%`.

Công cụ **Compare** giải quyết triệt để rủi ro này trong 5 giây:
1. Vào thẻ **Review → Compare → Compare...**
2. Tại **Original document**, chọn bản gốc bạn đã gửi đi (`v1`).
3. Tại **Revised document**, chọn bản đối tác vừa gửi trả về (`v2`).
4. Nhấn **OK**: Word mở ra một tài liệu so sánh mới gồm 3 khung đồng bộ cuộn (*Original*, *Revised*, và *Compared Document* ở giữa đánh dấu đỏ mọi ký tự, con số, khoảng trắng bị thay đổi).
5. **Phân biệt `Compare` và `Combine`:**
   - Dùng **Compare** khi so sánh 2 phiên bản liên tiếp của một tài liệu để tìm sự khác biệt.
   - Dùng **Combine** khi bạn gửi cùng 1 bản nháp cho nhiều bộ phận (ví dụ: Pháp chế, Tài chính, Kỹ thuật trạm lặn) phản biện song song trên các tệp rời nhau và cần gộp tất cả các góp ý vào một bản duy nhất.

> [!WARNING]
> Tuyệt đối không đặt tên tệp theo kiểu `BaoCao_Final_Final2_SuaChot.docx`. Hãy áp dụng quy ước đặt tên phiên bản có thứ tự sắp xếp chuẩn thời gian: `YYYYMMDD_MaDuAn_TenTaiLieu_v01_TenVietTat.docx` (ví dụ: `20260515_CSE122_HopDongKhaoSat_v02_NMH.docx`). Khi cộng tác trực tuyến trên OneDrive/SharePoint, hãy tận dụng **Co-authoring** (cùng sửa đồng thời) và **Version History** (`File → Info → Version History`) thay vì gửi đi gửi lại hàng chục bản đính kèm qua email.

---

## 9.2. Thiết kế Biểu mẫu điện tử với Content Controls và Restrict Editing

Nhiều đơn vị vẫn gửi các biểu mẫu Word tạo bằng dấu chấm `........` hoặc bảng trống không khóa. Hậu quả là khi người nhận gõ câu trả lời dài, dòng dấu chấm bị đẩy xuống hàng, các cột bị méo, ngày tháng người thì gõ `5/9/26`, người gõ `05-09-2026`, khiến bộ phận tổng hợp mất hàng giờ chuẩn hóa lại.

Giải pháp chuyên nghiệp trong Word là **Content Controls** (điều khiển nội dung có cấu trúc) kết hợp **Restrict Editing** (khóa bảo vệ mẫu).

### 9.2.1. Bật thẻ Developer trong Word

Mặc định thẻ **Developer** bị ẩn để giao diện gọn nhẹ. Bạn chỉ cần bật một lần duy nhất:
1. Vào **File → Options → Customize Ribbon**.
2. Ở cột danh sách bên phải (*Main Tabs*), tích chọn ô **Developer** → nhấn **OK**.

### 9.2.2. Các loại Content Controls thiết yếu cho biểu mẫu công sở

Tại thẻ **Developer → nhóm Controls**, hãy chèn các điều khiển đặt gọn bên trong các ô bảng đã căn chỉnh đẹp mắt:

| Loại Content Control | Ký hiệu trên Ribbon | Công dụng chuẩn hóa dữ liệu | Thiết lập trong Properties |
| :--- | :--- | :--- | :--- |
| **Plain Text Content Control** | `Aa` (không định dạng màu) | Nhập Họ tên, Số điện thoại, Mã nhân viên, Email. Không cho người dùng dán phông chữ lạ làm hỏng mẫu. | Đặt **Title** (nhãn trường), tích *Content control cannot be deleted*. |
| **Rich Text Content Control** | `Aa` (hỗ trợ định dạng) | Nhập phần mô tả dài nhiều đoạn, cho phép in đậm hoặc gạch đầu dòng bên trong ô. | Tích *Allow carriage returns (multiple paragraphs)* khi cần xuống dòng. |
| **Date Picker Content Control** | Lịch ngày | Chọn ngày khởi hành, ngày nghiệm thu, ngày sinh từ bảng lịch bật lên. | Chọn chuẩn hiển thị `dd/MM/yyyy` để mọi người nộp chung 1 định dạng ngày! |
| **Drop-Down List Content Control** | Danh sách thả xuống | Chọn Trạm khảo sát, Phòng ban, Mức độ ưu tiên từ danh sách cố định, loại bỏ lỗi gõ sai chính tả. | Nhấn **Add...** để khai báo từng lựa chọn (ví dụ: `Trạm Nha Trang`, `Trạm Côn Đảo`, `Trạm Phú Quốc`). |
| **Check Box Content Control** | Hộp kiểm tích chọn | Xác nhận các mục thiết bị đã bàn giao, đồng ý điều khoản bảo mật, lựa chọn nhiều phương án. | Trong *Checked symbol*, chọn dấu tích chuẩn rõ nét khi in ra giấy. |

- **Tùy chỉnh dòng chữ gợi ý (*Placeholder Text*):** Nhấn nút **Design Mode** trên thẻ **Developer**, sửa dòng chữ mặc định *"Click or tap here to enter text"* thành hướng dẫn tiếng Việt rõ ràng như `[Nhập họ và tên đầy đủ]` hoặc `[Chọn đơn vị công tác]`, sau đó **tắt Design Mode** để kiểm tra cảm giác điền mẫu thực tế.

### 9.2.3. Khóa biểu mẫu chỉ cho phép điền vào ô (`Restrict Editing`)

Thiết kế Content Controls xong mà chưa khóa thì người điền vẫn có thể vô tình xóa tiêu đề hoặc kéo lệch độ rộng cột bảng. Hãy khóa biểu mẫu qua 3 bước:
1. Vào **Review → Protect → Restrict Editing** (hoặc **Developer → Restrict Editing**).
2. Tại mục **2. Editing restrictions**, tích chọn **Allow only this type of editing in the document** → mở danh sách thả xuống chọn **`Filling in forms`** (Chỉ cho phép điền vào các trường biểu mẫu).
3. Nhấn nút **Yes, Start Enforcing Protection**, đặt mật khẩu quản trị (hoặc để trống nếu chỉ chống sửa nhầm trong nội bộ) → nhấn **OK**.

Từ lúc này, toàn bộ khung tiêu đề, điều khoản pháp lý và đường viền bảng được khóa cứng; người dùng bấm phím `Tab` sẽ nhảy thẳng từ ô biểu mẫu này sang ô biểu mẫu kế tiếp một cách mượt mà. Muốn sửa lại thiết kế mẫu, bạn chỉ cần mở lại khung *Restrict Editing* và nhấn **Stop Protection**.

> [!TIP]
> Nếu bạn muốn tái sử dụng biểu mẫu này hằng tháng mà không lo nhân sự lưu đè lên tệp mẫu gốc, hãy lưu dưới định dạng **Word Template (`.dotx`)** qua `File → Save As → Word Template (*.dotx)`. Mỗi lần nhấp đúp mở tệp `.dotx`, Word tự động sinh ra một tài liệu mới (`Document1`) giữ nguyên vẹn phôi mẫu gốc ban đầu.

---

## 9.3. Kiểm toán bảo mật tài liệu với Document Inspector

Một tệp `.docx` về bản chất là một gói nén chứa nhiều tệp XML. Ngoài nội dung chữ hiển thị trên trang giấy, Word âm thầm lưu trữ rất nhiều **siêu dữ liệu (Metadata)** và dấu vết ẩn:
- Tên tác giả, tên đơn vị, đường dẫn máy chủ nội bộ lưu tệp trước đó.
- Toàn bộ lịch sử xóa chữ (*Tracked Changes*) và bình luận nội bộ (*Comments*) đang bị ẩn dưới chế độ *No Markup*.
- Văn bản ẩn (*Hidden Text*), ghi chú ở Header/Footer/Watermark cũ hoặc các phần hình ảnh bị cắt xén ngoài khung (*Cropped areas of pictures*).

Gửi thẳng một tệp Word chưa làm sạch ra cho khách hàng hoặc đối tác đấu thầu từng gây ra nhiều vụ lộ giá vốn, lộ chiến lược đàm phán và lộ thông tin cá nhân cực kỳ nghiêm trọng.

### Quy trình 4 bước làm sạch tài liệu trước khi phát hành

1. **Sao lưu một bản làm việc nội bộ riêng** (ví dụ `..._Internal.docx`), vì bước làm sạch sẽ xóa vĩnh viễn lịch sử bình luận và không thể `Ctrl + Z` hoàn tác.
2. Vào **File → Info → Check for Issues → Inspect Document**.
3. Trong hộp thoại **Document Inspector**, tích kiểm tra các mục trọng yếu:
   - *Comments, Revisions, and Versions* (Bình luận, dấu vết sửa đổi và phiên bản cũ).
   - *Document Properties and Personal Information* (Tên tác giả, quản lý, công ty, đường dẫn tệp).
   - *Headers, Footers, and Watermarks* (Cẩn thận: chỉ xóa nếu bạn thực sự không cần Header/Footer; thông thường ta giữ lại Header/Footer của báo cáo!).
   - *Hidden Text* (Văn bản bị định dạng ẩn).
4. Nhấn **Inspect** → xem kết quả cảnh báo dấu chấm than đỏ → nhấn **Remove All** ở mục *Comments, Revisions, and Versions* và *Document Properties and Personal Information* → nhấn **Close** và lưu tệp phát hành.

> [!IMPORTANT]
> Hãy chạy thêm lệnh **File → Info → Check for Issues → Check Accessibility** ngay bên cạnh Document Inspector. Công cụ này phát hiện nhanh các lỗi khả năng tiếp cận như thiếu mô tả thay thế (*Alt Text*) cho hình ảnh/biểu đồ, thiếu dòng tiêu đề bảng (*Header Row*), hoặc độ tương phản màu chữ quá thấp — vốn là tiêu chuẩn bắt buộc trong chứng chỉ **IC3 GS6** và các hồ sơ dự án quốc tế.

---

## 9.4. Xuất, xử lý và ký số PDF chuẩn doanh nghiệp

**PDF (*Portable Document Format*, chuẩn ISO 32000)** được tạo ra để cố định tuyệt đối phông chữ, ngắt dòng, ngắt trang và bố cục đồ họa trên mọi hệ điều hành (Windows, macOS, Linux, điện thoại di động).

### 9.4.1. Xuất PDF chất lượng cao từ Word (Không dùng nhầm "Print to PDF")

Rất nhiều sinh viên quen dùng lệnh `Print → Microsoft Print to PDF`. Cách này biến toàn bộ trang thành dạng "in phẳng", làm **mất sạch mục lục tương tác (Bookmarks)**, **mất siêu liên kết (Hyperlinks)** và không giữ được cấu trúc thẻ đọc (*Tags*) cho trình đọc màn hình.

Cách xuất PDF chuẩn chuyên nghiệp trong Word:
1. Vào **File → Save As** (hoặc **File → Export → Create PDF/XPS**), chọn định dạng **PDF (*.pdf)**.
2. Nhấn nút **Options...** trước khi bấm Save và kiểm tra 4 thiết lập vàng:
   - Tích chọn **Create bookmarks using: Headings** → người đọc mở PDF sẽ có ngay thanh mục lục bên trái để nhảy tức thì tới từng chương, từng mục!
   - Tích chọn **Document structure tags for accessibility** → giúp tìm kiếm văn bản chính xác và hỗ trợ công cụ đọc màn hình.
   - Bỏ tích **Document properties** nếu bạn muốn giữ bản PDF sạch thông tin tác giả nội bộ.
   - Tích chọn **ISO 19005-1 compliant (PDF/A)** khi cần nộp luận văn lưu kho thư viện, hồ sơ pháp lý hoặc chứng từ lưu trữ dài hạn (chuẩn **PDF/A** bắt buộc nhúng toàn bộ phông chữ và cấm các thành phần phụ thuộc bên ngoài để 20 năm sau mở ra vẫn hiển thị y hệt hôm nay).
3. Chọn **Optimize for:**
   - *Standard (publishing online and printing)*: chất lượng cao cho in ấn, nộp hội đồng.
   - *Minimum size (publishing online)*: nén ảnh nhẹ hơn để gửi qua email hoặc cổng nộp bài có giới hạn dung lượng (ví dụ giới hạn 5 MB).

### 9.4.2. Các thao tác xử lý PDF thiết yếu nơi công sở

Trong công việc hằng ngày, bạn sẽ thường xuyên cần xử lý các tệp PDF từ nhiều phòng ban:

| Nhiệm vụ PDF thực tế | Nguyên tắc thao tác an toàn | Lưu ý bảo mật quan trọng |
| :--- | :--- | :--- |
| **Gộp nhiều tệp PDF (*Merge*) & Tách trang (*Split*)** | Gom hồ sơ năng lực, phụ lục bảng tính và đơn xác nhận thành 1 tệp PDF duy nhất theo đúng thứ tự trang. | Với tài liệu chứa CCCD, bảng lương, hợp đồng bảo mật: **tuyệt đối không tải lên các website ghép PDF miễn phí không rõ nguồn gốc**; hãy dùng phần mềm cài cục bộ (Adobe Acrobat, PDFgear offline, LibreOffice, Microsoft Edge/Print nội bộ). |
| **Nén dung lượng (*Compress PDF*)** | Giảm dung lượng bản quét (scan) từ 25 MB xuống dưới 3 MB để đính kèm email hoặc nộp cổng dịch vụ công. | Kiểm tra lại độ nét của con số nhỏ và mã QR sau khi nén ở mức zoom 100%. |
| **Nhận dạng văn bản quang học (*OCR*)** | Bản giấy quét bằng máy scan chỉ là một **tấm ảnh bọc trong vỏ PDF** — không thể bôi đen sao chép hay nhấn `Ctrl + F` tìm kiếm. Chạy **OCR** (*Optical Character Recognition*) tạo ra một lớp chữ tìm kiếm được phủ khớp lên ảnh gốc. | Luôn rà soát lỗi nhận dạng tiếng Việt có dấu (dễ nhầm `0`/`O`, `1`/`l`, dấu hỏi/ngã) và các con số tài chính sau khi OCR. |
| **Đặt mật khẩu PDF (*Password Protection*)** | Phân biệt *Document Open Password* (phải có mật khẩu mới mở xem được) và *Permissions Password* (hạn chế in ấn hoặc chỉnh sửa). | Gửi mật khẩu mở tệp qua một kênh tách biệt (ví dụ gửi tệp qua Email, gửi mật khẩu qua tin nhắn riêng), không ghi mật khẩu ngay trong cùng email đính kèm tệp. |

### 9.4.3. Phân biệt Ảnh chữ ký (Electronic Signature) và Chữ ký số (Digital Signature - PKI)

Đây là kiến thức pháp lý số tối quan trọng đối với nhân sự văn phòng hiện đại:

| Tiêu chí so sánh | Dán ảnh chữ ký tay / Vẽ chữ ký lên PDF | Chữ ký số điện tử (*Digital Signature* chuẩn PKI / USB Token / Remote Signing) |
| :--- | :--- | :--- |
| **Bản chất kỹ thuật** | Chỉ là một lớp hình ảnh PNG dán đè lên trang PDF; bất kỳ ai cũng có thể cắt dán lại sang văn bản khác. | Dùng mã hóa khóa công khai (**PKI**) kết hợp hàm băm mật mã (**Hash**) tạo dấu niêm phong toán học gắn chặt vào nội dung tệp và chứng thư số do tổ chức CA cấp phép. |
| **Phát hiện chỉnh sửa sau khi ký** | **Không thể phát hiện.** Ai đó sửa số tiền trong PDF sau khi dán ảnh cũng không để lại cảnh báo. | **Phát hiện tức thì.** Chỉ cần thay đổi 1 dấu phẩy hoặc 1 chữ số sau khi ký, phần mềm đọc PDF lập tức báo chữ ký không hợp lệ (*Invalid Signature*). |
| **Giá trị pháp lý tại Việt Nam** | Chỉ phù hợp trao đổi nội bộ mức độ thấp hoặc biểu mẫu xác nhận không mang tính ràng buộc pháp lý cao. | Có giá trị pháp lý tương đương chữ ký tay và con dấu theo Luật Giao dịch điện tử (dùng cho hóa đơn điện tử, khai thuế, hợp đồng kinh tế, văn bản hành chính). |

---

## 9.5. Ứng dụng AI hỗ trợ phản biện văn bản và cách tự kiểm tra (Khung CGSE)

Khi phải đọc bản hợp đồng hoặc quy chế dài 15 trang trong thời gian gấp, trợ lý AI (ChatGPT, Microsoft Copilot, Gemini) giúp bạn rà soát nhanh câu chữ mâu thuẫn, lỗi chính tả hoặc soạn khung phản hồi lịch sự. Tuy nhiên, hãy luôn áp dụng nguyên tắc **ẩn danh dữ liệu nhạy cảm trước khi hỏi AI** và cấu trúc lệnh theo **khung CGSE** (*Context – Goal – Source – Expectations*):

```text
[Context - Bối cảnh]: Tôi là điều phối viên dự án đang rà soát dự thảo Thỏa thuận thuê thiết bị quan trắc biển trước khi trình Trưởng trạm ký duyệt.
[Goal - Mục tiêu]: Tìm các điểm mơ hồ về mốc thời gian bàn giao, trách nhiệm nghiệm thu và đề xuất 3 bình luận phản biện ngắn gọn, chuyên nghiệp để chèn vào Word Comments.
[Source - Nguồn]: Dựa hoàn toàn vào 4 điều khoản đã ẩn danh tên đơn vị và giá trị hợp đồng dưới đây: [Dán 4 điều khoản đã thay tên đối tác thành "Bên B", giá trị thành "[GIÁ_TRỊ_X]"].
[Expectations - Kỳ vọng]: Trình bày thành bảng 3 cột: (1) Điều khoản trích dẫn nguyên văn, (2) Rủi ro/Điểm chưa rõ, (3) Câu bình luận đề xuất dưới 35 từ, văn phong hợp tác. Không tự suy diễn thêm điều khoản pháp lý ngoài văn bản nguồn.
```

**Quy trình tự kiểm tra bắt buộc (Human-in-the-Loop):**
1. **Kiểm tra rò rỉ dữ liệu (*PII & Confidential Check*):** Trước khi bấm gửi cho AI công cộng, kiểm tra lại đã thay thế hết tên thật khách hàng, mã số thuế, số tài khoản, đơn giá nội bộ chưa.
2. **Đối chiếu nguyên văn (*Primary Source Check*):** Mọi trích dẫn điều khoản AI nêu ra phải được `Ctrl + F` kiểm chứng lại trên tệp Word gốc (tránh tình trạng AI diễn giải sai số ngày hoặc tự bịa số điều khoản).
3. **Thao tác thật bằng Track Changes:** Tự tay bật `Track Changes` và dán từng bình luận đã chọn lọc vào đúng vị trí trong Word để bảo đảm trách nhiệm của người duyệt.

---

## Tóm tắt nhanh tại trạm lặn

- **Cộng tác minh bạch:** Bật **Track Changes (`Ctrl + Shift + E`)** khi sửa văn bản chung, dùng **Comments** để trao đổi thay vì gõ xen vào thân bài, và dùng **Review → Compare** để bắt mọi chỉnh sửa ẩn giữa hai phiên bản.
- **Hiểu đúng *No Markup*:** Chế độ *No Markup* chỉ ẩn hiển thị chứ không xóa lịch sử; phải **Accept/Reject** xong toàn bộ và tắt Track Changes trước khi phát hành.
- **Chuẩn hóa biểu mẫu:** Bật thẻ **Developer**, chèn **Content Controls** (Plain Text, Date Picker `dd/MM/yyyy`, Drop-Down List, Check Box) và khóa bằng **Restrict Editing → Filling in forms**.
- **Tẩy sạch dấu vết:** Chạy **File → Info → Check for Issues → Inspect Document** để gỡ sạch bình luận, lịch sử sửa và siêu dữ liệu cá nhân trước khi gửi ra bên ngoài.
- **PDF chuẩn công sở:** Xuất PDF trực tiếp từ Word kèm **Create bookmarks using: Headings** (hoặc **PDF/A** khi lưu trữ lâu dài), dùng công cụ ngoại tuyến cho tài liệu nhạy cảm và hiểu rõ giá trị chống giả mạo của **Chữ ký số PKI**.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Sau khi hoàn tất rà soát một bản dự thảo báo giá có nhiều bình luận nội bộ về mức chiết khấu tối đa, một nhân viên chuyển chế độ hiển thị trong thẻ Review sang `No Markup`, thấy trang văn bản sạch sẽ liền lưu tệp `.docx` gửi thẳng cho khách hàng. Rủi ro nghiêm trọng nhất của thao tác này là gì?
- A. Tệp Word sẽ tự động bị khóa mật khẩu khiến khách hàng không mở được.
- B. Toàn bộ bảng biểu và phông chữ bị chuyển thành hình ảnh không chỉnh sửa được.
- C. Mọi lịch sử chỉnh sửa và bình luận nội bộ vẫn còn nguyên trong tệp; khách hàng chỉ cần chuyển lại chế độ `All Markup` là đọc được toàn bộ nội dung mật đó.
- D. Tệp Word sẽ mất toàn bộ mục lục tự động.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C.**

- `No Markup` chỉ là chế độ **tạm ẩn hiển thị** trên màn hình để dễ đọc thử, hoàn toàn không xóa bỏ các Revision hay Comment khỏi cấu trúc XML của tệp `.docx`. Để phát hành an toàn, bắt buộc phải xử lý dứt điểm bằng `Accept/Reject`, xóa hết `Comments`, tắt `Track Changes`, rồi chạy **Document Inspector** kiểm tra lại trước khi xuất PDF hoặc gửi tệp.
</details>

### Câu 2: Bạn thiết kế "Phiếu đề nghị cấp thiết bị khảo sát" trong Word sử dụng các ô nhập liệu `Content Controls` (Họ tên, Ngày mượn `Date Picker`, Trạm biển `Drop-Down List`). Để thành viên chỉ có thể điền dữ liệu vào đúng các trường này mà không thể vô tình xóa tiêu đề hay làm lệch bảng, bạn cần chọn thiết lập nào trong `Restrict Editing`?
- A. Chọn `Tracked changes` rồi nhấn Start Enforcing Protection.
- B. Chọn `Filling in forms` ở mục `Editing restrictions` rồi nhấn `Yes, Start Enforcing Protection`.
- C. Bật `Design Mode` trong thẻ `Developer` rồi lưu tệp.
- D. Chuyển tệp sang chế độ `Read Mode` rồi đóng cửa sổ Word.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B.**

- Tùy chọn **`Filling in forms`** trong `Restrict Editing` khóa toàn bộ văn bản nền, khung bảng và điều khoản cố định, chỉ mở quyền tương tác cho các trường biểu mẫu (`Content Controls`), giúp chuẩn hóa dữ liệu đầu vào và giữ nguyên vẹn bố cục.
</details>

### Câu 3: Khi xuất một báo cáo khảo sát dài 45 trang từ Microsoft Word sang PDF để nộp hội đồng, cách làm nào giúp người đọc có sẵn thanh mục lục tương tác (*Bookmarks*) ở cạnh trái trình xem PDF để bấm nhảy thẳng đến từng chương?
- A. Chọn `File → Print → Microsoft Print to PDF`.
- B. Chụp ảnh màn hình từng trang rồi ghép thành PDF.
- C. Dùng `File → Save As` (hoặc `Export → Create PDF`), nhấn `Options...` và tích chọn `Create bookmarks using: Headings` (với điều kiện báo cáo đã gắn đúng `Heading Styles`).
- D. Đổi đuôi tệp từ `.docx` sang `.pdf` trực tiếp trong File Explorer.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C.**

- `Microsoft Print to PDF` làm phẳng cấu trúc nên mất hết Bookmarks và Hyperlinks, còn đổi đuôi thủ công sẽ làm hỏng tệp không mở được. Xuất PDF gốc từ Word kèm tùy chọn `Create bookmarks using: Headings` tận dụng cây Heading Styles để sinh thanh điều hướng tương tác hoàn chỉnh.
</details>
