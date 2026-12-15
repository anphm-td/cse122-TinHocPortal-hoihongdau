---
id: TH-W03
chapterId: ch1
lessonId: ch1-03
title: "Dàn trang báo cáo và tạo mục lục tự động"
software: "Word"
status: published
estimatedMinutes: 45
difficulty: "Trung bình"
relatedLessons: ["ch1-01", "ch1-02", "ch1-03"]
type: practice
---

# Thực hành TH-W03: Dàn trang báo cáo và tạo mục lục tự động

**Thời lượng:** 45 phút | **Công cụ:** Word | **Bài học liên quan:** Bài 01, Bài 02, Bài 03

---

## Bối cảnh ứng dụng thực tế

Sau khi hoàn tất khảo sát và thu thập tài liệu, nhóm nghiên cứu sinh viên đã gửi về bản thảo **Báo cáo Khoa học Sinh viên: Ứng dụng Công nghệ số trong Giáo dục**. Tuy nhiên bản thảo hiện chỉ là một chuỗi chữ phẳng lặng chưa phân cấp tiêu đề, chưa tách trang bìa, chưa đánh số trang và thiếu hẳn bảng Mục lục. Bạn đóng vai Biên tập viên chính của Khoa Công nghệ Thông tin để dàn trang cuốn báo cáo hoàn chỉnh theo chuẩn khóa luận đại học: **Trang bìa không đánh số** → **Lời mở đầu & Mục lục đánh số La Mã (`i, ii`)** → **Nội dung Chương 1, 2, 3 đánh số Ả Rập bắt đầu lại từ `1`** kèm **Mục lục tự động 3 cấp**!

---

## Mục tiêu thực hành

1. Tùy biến đồng loạt hệ thống **Styles** (`Heading 1`, `Heading 2`, `Heading 3`, `Normal`) và liên kết đánh số tự động **Multilevel List** (`CHƯƠNG 1` → `1.1.` → `1.1.1.`).
2. Chia cấu trúc báo cáo thành **3 phân vùng độc lập (3 Sections)** bằng `Section Break (Next Page)` và ngắt liên kết `Link to Previous`.
3. Thiết lập Header/Footer chuyên nghiệp: ẩn số trang ở Bìa, đánh số La Mã (`i, ii`) ở Phần đầu và đánh số Ả Rập (`1, 2, 3...`) từ Chương 1.
4. Khởi tạo và cập nhật thành công **Mục lục tự động (`Table of Contents`)** kiểm soát qua `Navigation Pane`.

---

## Dữ liệu & Chuẩn bị đầu vào

Mở một tài liệu trắng mới trên **Microsoft Word**, thiết lập khổ **A4 dọc** (`Margins: Top 2.5 cm, Bottom 2.5 cm, Left 3.0 cm, Right 2.0 cm`), sau đó sao chép và dán toàn bộ bản thảo thô dưới đây bằng chế độ **Keep Text Only**:

```text
KHOA CÔNG NGHỆ THÔNG TIN • HỌC PHẦN CSE122
BÁO CÁO KHOA HỌC SINH VIÊN
ỨNG DỤNG CÔNG NGHỆ SỐ TRONG GIÁO DỤC
Nhóm thực hiện: Nhóm NCKH Giáo dục số • Sinh viên thực hiện: [Điền Họ Tên & MSSV của bạn]
Năm xuất bản: 2026

LỜI MỞ ĐẦU
Chuyển đổi số trong giáo dục là quá trình ứng dụng công nghệ thông tin vào mọi khâu của hoạt động dạy và học, từ quản lý lớp học, phân phối học liệu đến kiểm tra đánh giá và hỗ trợ người học. Báo cáo này tổng hợp kết quả khảo sát tại 06 đơn vị đào tạo đại học, trình bày hiện trạng, các nền tảng tiêu biểu và đề xuất giải pháp ứng dụng công nghệ số hiệu quả.

MỤC LỤC
[Đặt con trỏ tại đây ở Bước 4 để chèn Mục lục tự động]

HIỆN TRẠNG CHUYỂN ĐỔI SỐ TRONG GIÁO DỤC ĐẠI HỌC
Hạ tầng và nền tảng học tập trực tuyến
Truy cập thiết bị và đường truyền
Phần lớn sinh viên đã có thiết bị cá nhân và kết nối Internet ổn định tại ký túc xá cũng như giảng đường, tạo điều kiện thuận lợi để triển khai học tập trực tuyến kết hợp học trực tiếp.
Năng lực số của giảng viên và sinh viên
Khả năng sử dụng công cụ số của người dạy và người học quyết định hiệu quả triển khai; các đơn vị cần tổ chức tập huấn định kỳ về kỹ năng số và an toàn thông tin.
Dữ liệu và phân tích học tập
Hệ thống học tập trực tuyến ghi nhận liên tục dữ liệu về lượt truy cập, thời gian học, điểm số và mức độ hoàn thành bài tập, tạo nền tảng để phân tích và cải tiến phương pháp giảng dạy.

CÁC NỀN TẢNG CÔNG NGHỆ SỐ TIÊU BIỂU
Hệ thống quản lý học tập (LMS)
Quản lý lớp học và nội dung bài giảng
LMS cho phép giảng viên tạo lớp, đăng tải bài giảng, giao bài tập và theo dõi tiến độ của từng sinh viên trên cùng một hệ thống tập trung.
Kiểm tra – đánh giá và phản hồi tự động
Ngân hàng câu hỏi trắc nghiệm, chấm điểm tự động và phản hồi tức thời giúp giảng viên giảm khối lượng chấm bài, đồng thời giúp sinh viên kịp thời điều chỉnh cách học.
Công cụ cộng tác và đánh giá trực tuyến
Bao gồm các công cụ họp trực tuyến, tài liệu cộng tác theo thời gian thực và biểu mẫu khảo sát, hỗ trợ làm việc nhóm và thu thập ý kiến phản hồi của người học.

ĐỀ XUẤT GIẢI PHÁP ỨNG DỤNG CÔNG NGHỆ SỐ
Ứng dụng phân tích dữ liệu cảnh báo sớm kết quả học tập
Hệ thống tự động gửi cảnh báo đến cố vấn học tập ngay khi sinh viên vắng mặt quá 20% số buổi học hoặc có điểm quá trình dưới 5.0 trong 2 tuần liên tiếp.
Xây dựng kho học liệu số mở
Chuẩn hóa toàn bộ giáo trình, bài giảng và đề thi tham khảo dưới dạng tài liệu số có mục lục định vị và bảng biểu chuẩn mực để chia sẻ giữa các khoa và các đơn vị đào tạo.

TÀI LIỆU THAM KHẢO
1. Bộ Giáo dục và Đào tạo (2022), Đề án Chuyển đổi số trong giáo dục và đào tạo giai đoạn 2022–2025, định hướng đến năm 2030.
2. Khoa CNTT – CSE122 (2026), Giáo trình thực hành Tin học đại cương.
```

---

## Hướng dẫn thực hiện từng bước

### Bước 1: Thiết lập Styles (`Normal`, `Heading 1/2/3`) & Đánh số Multilevel List
1. Trên thẻ **Home** → nhóm **Styles**, nhấp chuột phải vào từng Style và chọn **Modify...** để thiết lập chuẩn học thuật đồng bộ:
   - **`Normal`:** Font `Times New Roman`, cỡ `13 pt`, căn đều `Justify`, `First Line Indent = 1.27 cm`, `Line spacing = 1.3`, `Spacing After = 6 pt`.
   - **`Heading 1`:** Font `Times New Roman`, cỡ `15 pt`, **Bold**, màu `#1E3A5F` (hoặc Đen), căn trái, `First Line Indent = None` (`0 cm`), `Spacing Before = 12 pt`, `After = 6 pt`.
   - **`Heading 2`:** Font `Times New Roman`, cỡ `14 pt`, **Bold**, màu `#0284C7` (hoặc Đen), `First Line Indent = None`, `Spacing Before = 10 pt`, `After = 6 pt`.
   - **`Heading 3`:** Font `Times New Roman`, cỡ `13 pt`, **Bold + Italic**, màu Đen, `First Line Indent = None`, `Spacing Before = 6 pt`, `After = 4 pt`.
2. Bật **Navigation Pane** (`View → Navigation Pane`) và gắn Style cho các dòng đề mục trong bài:
   - **Gắn `Heading 1`** cho 5 mục lớn: `LỜI MỞ ĐẦU`, `HIỆN TRẠNG CHUYỂN ĐỔI SỐ TRONG GIÁO DỤC ĐẠI HỌC`, `CÁC NỀN TẢNG CÔNG NGHỆ SỐ TIÊU BIỂU`, `ĐỀ XUẤT GIẢI PHÁP ỨNG DỤNG CÔNG NGHỆ SỐ`, và `TÀI LIỆU THAM KHẢO`. *(Tuyệt đối **KHÔNG** gắn Heading 1 cho chữ `MỤC LỤC`!).*
   - **Gắn `Heading 2`** cho 6 mục cấp hai: *Hạ tầng và nền tảng học tập trực tuyến*, *Dữ liệu và phân tích học tập*, *Hệ thống quản lý học tập (LMS)*, *Công cụ cộng tác và đánh giá trực tuyến*, *Ứng dụng phân tích dữ liệu cảnh báo sớm kết quả học tập*, *Xây dựng kho học liệu số mở*.
   - **Gắn `Heading 3`** cho 4 tiểu mục cấp ba: *Truy cập thiết bị và đường truyền*, *Năng lực số của giảng viên và sinh viên*, *Quản lý lớp học và nội dung bài giảng*, *Kiểm tra – đánh giá và phản hồi tự động*.
3. **Đánh số tự động:** Đặt con trỏ vào dòng `HIỆN TRẠNG CHUYỂN ĐỔI SỐ TRONG GIÁO DỤC ĐẠI HỌC` → vào `Home → Multilevel List` → chọn mẫu **`1 Heading 1 — 1.1 Heading 2 — 1.1.1 Heading 3`**. Sau đó mở `Multilevel List → Define New Multilevel List...`: ở cấp `1`, sửa ô *Enter formatting for number* thành **`CHƯƠNG 1.`** (chọn *Follow number with: Space*).
4. Đặt con trỏ tại `LỜI MỞ ĐẦU` và `TÀI LIỆU THAM KHẢO`, tắt nút **Numbering** để hai mục này vẫn thuộc `Heading 1` nhưng không bị đánh số "CHƯƠNG", sau đó chuột phải vào `HIỆN TRẠNG CHUYỂN ĐỔI SỐ...` chọn **Restart at 1** để bắt đầu đúng từ **`CHƯƠNG 1.`**, **`CHƯƠNG 2.`**, **`CHƯƠNG 3.`**!

### Bước 2: Dựng Trang Bìa & Chia tài liệu thành 3 Section độc lập
1. Định dạng **5 dòng đầu tiên** thành một **Trang bìa** trang trọng: căn giữa toàn bộ, tên báo cáo lớn cỡ `20 pt` **In đậm** màu `#1E3A5F`, điền thật Họ tên & MSSV của bạn, đẩy dòng `Năm xuất bản: 2026` xuống gần cuối trang bìa và tạo khung viền bìa bằng `Design → Page Borders → Box` (chọn mục *Apply to: **`This section`*** sau khi đã chia Section ở ý dưới!).
2. Bật ký tự ẩn **`¶`** (`Home → ¶`) và thực hiện ngắt phân vùng chính xác:
   - Đặt con trỏ ngay sau dòng `Năm xuất bản: 2026` (cuối Trang bìa) → vào **Layout → Breaks → Section Breaks: `Next Page`**. *(Lúc này Bìa là **Section 1**, Lời mở đầu trở đi sang **Section 2**).*
   - Đặt con trỏ giữa `LỜI MỞ ĐẦU` và `MỤC LỤC` → nhấn **`Ctrl + Enter`** (`Page Break`) để Mục lục nằm trên trang riêng nhưng vẫn thuộc **Section 2**.
   - Đặt con trỏ ngay sau dòng chờ của `MỤC LỤC` (trước `CHƯƠNG 1`) → vào **Layout → Breaks → Section Breaks: `Next Page`**. *(Lúc này từ Chương 1 trở đi trở thành **Section 3**).*
   - Trước `CHƯƠNG 2`, `CHƯƠNG 3` và `TÀI LIỆU THAM KHẢO`, hãy nhấn **`Ctrl + Enter`** để mỗi chương lớn bắt đầu sang trọng ở đầu một trang mới!

> [!WARNING]
> Sau khi chia xong 3 Section, hãy quay lên Trang bìa kiểm tra lại `Design → Page Borders`: ở góc dưới bên phải hộp thoại *Borders and Shading*, nhớ chọn **Apply to: `This section`**! Nếu để mặc định *Whole document*, khung viền bìa sẽ bao quanh tất cả các trang nội dung bên trong.

### Bước 3: Ngắt `Link to Previous` và Đánh số trang La Mã (`i, ii`) + Ả Rập (`1, 2, 3`)
1. Nhấp đúp chuột vào vùng **Footer (chân trang)** của trang `LỜI MỞ ĐẦU` (bạn sẽ thấy nhãn ghi `Footer - Section 2-`):
   - Nhìn lên thanh công cụ **Header & Footer**, nhấn chuột **TẮT nút `Link to Previous`** (không còn nền xám đậm nữa).
2. Cuộn xuống vùng **Footer** của trang `CHƯƠNG 1` (nhãn ghi `Footer - Section 3-`):
   - Tiếp tục nhấn **TẮT nút `Link to Previous`** (đồng thời nếu có làm **Header** tiêu đề đầu trang cho Section 3, cũng nhấp lên Header Section 3 và tắt `Link to Previous` trước khi gõ dòng chữ nghiêng nhỏ *`Báo cáo Ứng dụng Công nghệ số trong Giáo dục – CSE122`*).
3. **Đánh số La Mã cho Section 2:** Đặt con trỏ tại Footer của Section 2 → vào `Header & Footer → Page Number → Format Page Numbers...` → chọn *Number format:* **`i, ii, iii, ...`** → chọn **Start at: `i`** → **OK** → sau đó bấm `Page Number → Bottom of Page → Plain Number 2` (căn giữa).
4. **Đánh số Ả Rập cho Section 3:** Đặt con trỏ tại Footer của Section 3 → vào `Page Number → Format Page Numbers...` → chọn *Number format:* **`1, 2, 3, ...`** → chọn **Start at: `1`** → **OK** → nếu chưa hiện số thì chọn `Bottom of Page → Plain Number 2`.
5. Cuộn ngược lên kiểm tra **Trang bìa (Section 1)**: hoàn toàn sạch đẹp, không hề dính Header hay số trang!

### Bước 4: Chèn và Chuẩn hóa Mục lục tự động (Table of Contents)
1. Nhấp đúp ra ngoài vùng văn bản để đóng chế độ Header/Footer, sau đó di chuyển tới trang **MỤC LỤC** (đang mang số trang `ii`).
2. Định dạng dòng chữ **`MỤC LỤC`** ở style `Normal`, cỡ `15 pt`, **In đậm**, căn giữa. Đặt con trỏ xuống dòng trống ngay bên dưới (xóa câu ghi chú giữ chỗ).
3. Vào thẻ **References** → góc trái chọn **Table of Contents** → **Custom Table of Contents...**:
   - Đảm bảo *Show page numbers* và *Right align page numbers* đều được tích chọn.
   - Chọn *Tab leader:* `.......`, *Show levels:* **`3`** → nhấn **OK**.
4. Bôi đen bảng Mục lục vừa sinh ra để chỉnh lại phông chữ về `Times New Roman`, cỡ `13 pt` cho đồng nhất toàn bài, sau đó nhấn chuột phải vào bảng Mục lục → **Update Field** → **Update page numbers only** để chốt số trang chính xác!

> [!TIP]
> Giữ phím **`Ctrl`** và nhấp chuột thử vào mục `2.1.2. Kiểm tra – đánh giá và phản hồi tự động` ngay trên bảng Mục lục: nếu con trỏ nhảy vút đến đúng tiêu đề đó ở trang nội dung bên dưới thì xin chúc mừng — hệ thống liên kết siêu văn bản của báo cáo đã hoạt động hoàn hảo!

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

- **Tên file nộp:** `CSE122_C1_TH-W03_MSSV_HoTen.docx`

| STT | Hạng mục đánh giá nghiệm thu | Yêu cầu kỹ thuật kiểm tra | Điểm tối đa |
| :---: | :--- | :--- | :---: |
| **1** | Hệ thống `Heading Styles` & `Multilevel List` | Gắn đúng 3 cấp `Heading 1/2/3`, hiển thị đầy đủ cây thư mục trên `Navigation Pane`, đánh số chương/mục tự động chuẩn xác | **3.0 điểm** |
| **2** | Kỹ thuật `Section Break` & Trang bìa | Chia đúng 3 Section bằng `Next Page`, khung viền bìa (`Page Borders`) chỉ xuất hiện ở Section 1 | **2.5 điểm** |
| **3** | Đánh số trang La Mã & Ả Rập độc lập | Đã tắt `Link to Previous`; Bìa không số; Lời mở đầu & Mục lục đánh số `i, ii`; Chương 1 bắt đầu đánh số từ `1, 2, 3...` | **2.5 điểm** |
| **4** | Bảng Mục lục tự động (`TOC`) | Mục lục trích xuất tự động đủ 3 cấp, không dính chữ "MỤC LỤC" vào bên trong bảng, số trang khớp 100% thực tế | **2.0 điểm** |
| **Tổng** | **Điểm hoàn thành TH-W03** | **Đạt yêu cầu từ 8.0/10 điểm** | **10.0 điểm** |

---

## Thử thách nâng cao

1. **Chèn thêm Bảng tổng hợp và tạo Danh mục Bảng biểu tự động (`Table of Figures`):** Tại Chương 1, hãy tạo một bảng nhỏ so sánh tỷ lệ sinh viên sử dụng nền tảng học trực tuyến ở 3 mốc năm học (`2022`, `2024`, `2026`), nhấp chuột phải vào bảng chọn **Insert Caption...** (đặt nhãn `Bảng 1.1: Tỷ lệ sinh viên sử dụng nền tảng học trực tuyến theo năm học`), sau đó quay lên sau trang Mục lục dùng `References → Insert Table of Figures` để tự động xuất **Danh mục Bảng biểu**!
2. **Xoay ngang 1 trang Phụ lục sơ đồ ở cuối báo cáo:** Sau Tài liệu tham khảo, chèn thêm một `Section Break (Next Page)` tạo Section 4 và xoay riêng trang Phụ lục đó sang hướng ngang (`Landscape`) mà không làm ảnh hưởng các trang trước.
