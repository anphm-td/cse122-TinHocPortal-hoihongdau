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
oceanLayer: "TẦNG 1 • MẶT TRỜI"
depth: "80m"
---

# Thực hành TH-W03: Dàn trang báo cáo và tạo mục lục tự động

⏱️ **Thời lượng:** 45 phút | 🌊 **Độ sâu nhiệm vụ:** 80m | 🛠️ **Công cụ:** Word | 🔗 **Bài học liên quan:** Bài 01, Bài 02, Bài 03

---

## Bối cảnh nhiệm vụ đại dương

Sau đợt khảo sát thực địa ở độ sâu **80m**, các tổ nghiên cứu đã gửi về bản thảo **Báo cáo Khoa học: Đa dạng Sinh học Biển nông Tầng Mặt Trời Việt Nam**. Tuy nhiên bản thảo hiện chỉ là một chuỗi chữ phẳng lặng chưa phân cấp tiêu đề, chưa tách trang bìa, chưa đánh số trang và thiếu hẳn bảng Mục lục. Nhiệm vụ của bạn là đóng vai Biên tập viên chính của Trạm TinHocPortal để dàn trang cuốn báo cáo hoàn chỉnh theo chuẩn khóa luận đại học: **Trang bìa không đánh số** → **Lời mở đầu & Mục lục đánh số La Mã (`i, ii`)** → **Nội dung Chương 1, 2, 3 đánh số Ả Rập bắt đầu lại từ `1`** kèm **Mục lục tự động 3 cấp**!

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
CỔNG HỌC TẬP TINHOCPORTAL • HỌC PHẦN CSE122
BÁO CÁO TỔNG KẾT CHIẾN DỊCH THÁM HIỂM TẦNG 1
ĐA DẠNG SINH HỌC BIỂN NÔNG TẦNG MẶT TRỜI (0–200M) TẠI VÙNG BIỂN NAM TRUNG BỘ
Nhóm thực hiện: Tổ Hải dương học số • Sinh viên thực hiện: [Điền Họ Tên & MSSV của bạn]
Năm xuất bản: 2026

LỜI MỞ ĐẦU
Tầng Mặt Trời (Epipelagic Zone, độ sâu từ 0m đến 200m) chỉ chiếm khoảng 5% tổng thể tích đại dương toàn cầu nhưng lại là cái nôi nuôi dưỡng hơn 90% sinh khối sinh vật biển nhờ quá trình quang hợp trực tiếp từ ánh sáng mặt trời. Báo cáo này tổng hợp dữ liệu khảo sát từ 06 trạm quan trắc trọng điểm dọc vùng biển Nam Trung Bộ.

MỤC LỤC
[Đặt con trỏ tại đây ở Bước 4 để chèn Mục lục tự động]

ĐẶC ĐIỂM MÔI TRƯỜNG VẬT LÝ TẦNG MẶT TRỜI
Sự phân bố cường độ ánh sáng theo độ sâu
Sự suy giảm bức xạ đỏ ở tầng 0–30m
Trong 30 mét nước đầu tiên, các bước sóng dài mang màu đỏ và cam bị phân tử nước hấp thụ mạnh mẽ, giải thích vì sao thế giới dưới nước nhanh chóng chuyển sang sắc xanh ngọc bích dịu mát khi thợ lặn hạ độ sâu.
Cửa sổ quang phổ xanh lam ở tầng 30–200m
Ánh sáng xanh lam có bước sóng ngắn và năng lượng cao nhất nên xuyên thấu được tới mốc 200m, duy trì ranh giới cuối cùng cho tảo quang hợp tầng sâu.
Chế độ nhiệt độ và độ mặn lớp nước mặt
Nhiệt độ tầng mặt dao động ổn định từ 25°C đến 29°C và chịu tác động trộn đều liên tục của gió mùa cùng sóng mặt biển.

QUẦN XÃ SINH VẬT TIÊU BIỂU VÙNG NƯỚC SÁNG
Hệ sinh thái rạn san hô tạo đá
Nhóm san hô cành Acropora ưa sáng
Phân bố tập trung ở độ sâu 5m–25m nơi nước trong, giàu oxy hòa tan và dòng chảy lưu thông mạnh để cung cấp vi sinh vật làm thức ăn.
Nhóm san hô khối Porites chịu sóng
Có cấu trúc vòm đá vôi vững chắc, đóng vai trò đê chắn sóng tự nhiên bảo vệ đường bờ biển trước bão nhiệt đới.
Nhóm sinh vật bơi lội chủ động (Nekton)
Bao gồm các đàn cá trích, cá thu đại dương, cá heo mũi chai và rùa biển xanh di cư theo các dải hải lưu ấm giàu dinh dưỡng.

ĐỀ XUẤT GIẢI PHÁP BẢO TỒN SỐ HÓA
Ứng dụng cảm biến IoT cảnh báo tẩy trắng san hô
Hệ thống phao đo nhiệt độ liên tục gửi cảnh báo sớm về Trạm TinHocPortal ngay khi nhiệt độ mặt biển vượt ngưỡng 30.5°C kéo dài trên 72 giờ.
Xây dựng cơ sở dữ liệu mở cho cộng đồng nghiên cứu
Chuẩn hóa toàn bộ hồ sơ quan trắc dưới dạng báo cáo số có mục lục định vị và bảng biểu chuẩn mực để chia sẻ liên viện nghiên cứu.

TÀI LIỆU THAM KHẢO
1. Viện Hải dương học Nha Trang (2025), Cẩm nang Đa dạng sinh học rạn san hô Việt Nam.
2. TinHocPortal CSE122 (2026), Giáo trình thực hành Tin học đại cương – Hành trình Đại dương.
```

---

## Hướng dẫn thực hiện từng bước

### Bước 1: Thiết lập Styles (`Normal`, `Heading 1/2/3`) & Đánh số Multilevel List
1. Trên thẻ **Home** → nhóm **Styles**, nhấp chuột phải vào từng Style và chọn **Modify...** để thiết lập chuẩn học thuật đồng bộ:
   - **`Normal`:** Font `Times New Roman`, cỡ `13 pt`, căn đều `Justify`, `First Line Indent = 1.27 cm`, `Line spacing = 1.3`, `Spacing After = 6 pt`.
   - **`Heading 1`:** Font `Times New Roman`, cỡ `15 pt`, **Bold**, màu `#082F49` (hoặc Đen), căn trái, `First Line Indent = None` (`0 cm`), `Spacing Before = 12 pt`, `After = 6 pt`.
   - **`Heading 2`:** Font `Times New Roman`, cỡ `14 pt`, **Bold**, màu `#0284C7` (hoặc Đen), `First Line Indent = None`, `Spacing Before = 10 pt`, `After = 6 pt`.
   - **`Heading 3`:** Font `Times New Roman`, cỡ `13 pt`, **Bold + Italic**, màu Đen, `First Line Indent = None`, `Spacing Before = 6 pt`, `After = 4 pt`.
2. Bật **Navigation Pane** (`View → Navigation Pane`) và gắn Style cho các dòng đề mục trong bài:
   - **Gắn `Heading 1`** cho 5 mục lớn: `LỜI MỞ ĐẦU`, `ĐẶC ĐIỂM MÔI TRƯỜNG VẬT LÝ TẦNG MẶT TRỜI`, `QUẦN XÃ SINH VẬT TIÊU BIỂU VÙNG NƯỚC SÁNG`, `ĐỀ XUẤT GIẢI PHÁP BẢO TỒN SỐ HÓA`, và `TÀI LIỆU THAM KHẢO`. *(Tuyệt đối **KHÔNG** gắn Heading 1 cho chữ `MỤC LỤC`!).*
   - **Gắn `Heading 2`** cho 6 mục cấp hai: *Sự phân bố cường độ ánh sáng theo độ sâu*, *Chế độ nhiệt độ và độ mặn lớp nước mặt*, *Hệ sinh thái rạn san hô tạo đá*, *Nhóm sinh vật bơi lội chủ động (Nekton)*, *Ứng dụng cảm biến IoT cảnh báo tẩy trắng san hô*, *Xây dựng cơ sở dữ liệu mở cho cộng đồng nghiên cứu*.
   - **Gắn `Heading 3`** cho 4 tiểu mục cấp ba: *Sự suy giảm bức xạ đỏ ở tầng 0–30m*, *Cửa sổ quang phổ xanh lam ở tầng 30–200m*, *Nhóm san hô cành Acropora ưa sáng*, *Nhóm san hô khối Porites chịu sóng*.
3. **Đánh số tự động:** Đặt con trỏ vào dòng `ĐẶC ĐIỂM MÔI TRƯỜNG VẬT LÝ...` → vào `Home → Multilevel List` → chọn mẫu **`1 Heading 1 — 1.1 Heading 2 — 1.1.1 Heading 3`**. Sau đó mở `Multilevel List → Define New Multilevel List...`: ở cấp `1`, sửa ô *Enter formatting for number* thành **`CHƯƠNG 1.`** (chọn *Follow number with: Space*).
4. Đặt con trỏ tại `LỜI MỞ ĐẦU` và `TÀI LIỆU THAM KHẢO`, tắt nút **Numbering** để hai mục này vẫn thuộc `Heading 1` nhưng không bị đánh số "CHƯƠNG", sau đó chuột phải vào `ĐẶC ĐIỂM MÔI TRƯỜNG...` chọn **Restart at 1** để bắt đầu đúng từ **`CHƯƠNG 1.`**, **`CHƯƠNG 2.`**, **`CHƯƠNG 3.`**!

### Bước 2: Dựng Trang Bìa & Chia tài liệu thành 3 Section độc lập
1. Định dạng **5 dòng đầu tiên** thành một **Trang bìa** trang trọng: căn giữa toàn bộ, tên báo cáo lớn cỡ `20 pt` **In đậm** màu `#082F49`, điền thật Họ tên & MSSV của bạn, đẩy dòng `Năm xuất bản: 2026` xuống gần cuối trang bìa và tạo khung viền bìa bằng `Design → Page Borders → Box` (chọn mục *Apply to: **`This section`*** sau khi đã chia Section ở ý dưới!).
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
   - Tiếp tục nhấn **TẮT nút `Link to Previous`** (đồng thời nếu có làm **Header** tiêu đề đầu trang cho Section 3, cũng nhấp lên Header Section 3 và tắt `Link to Previous` trước khi gõ dòng chữ nghiêng nhỏ *`Báo cáo Đa dạng sinh học Tầng Mặt Trời – CSE122`*).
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
> Giữ phím **`Ctrl`** và nhấp chuột thử vào mục `2.1.2. Nhóm san hô khối Porites chịu sóng` ngay trên bảng Mục lục: nếu con trỏ nhảy vút đến đúng tiêu đề đó ở trang nội dung bên dưới thì xin chúc mừng — hệ thống liên kết siêu văn bản của báo cáo đã hoạt động hoàn hảo!

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

- **Tên file nộp:** `CSE122_C1_TH-W03_MSSV_HoTen.docx`

| STT | Hạng mục đánh giá nghiệm thu | Yêu cầu kỹ thuật kiểm tra | Điểm tối đa |
| :---: | :--- | :--- | :---: |
| **1** | Hệ thống `Heading Styles` & `Multilevel List` | Gắn đúng 3 cấp `Heading 1/2/3`, hiển thị đầy đủ cây thư mục trên `Navigation Pane`, đánh số chương/mục tự động chuẩn xác | **30 điểm** |
| **2** | Kỹ thuật `Section Break` & Trang bìa | Chia đúng 3 Section bằng `Next Page`, khung viền bìa (`Page Borders`) chỉ xuất hiện ở Section 1 | **25 điểm** |
| **3** | Đánh số trang La Mã & Ả Rập độc lập | Đã tắt `Link to Previous`; Bìa không số; Lời mở đầu & Mục lục đánh số `i, ii`; Chương 1 bắt đầu đánh số từ `1, 2, 3...` | **25 điểm** |
| **4** | Bảng Mục lục tự động (`TOC`) | Mục lục trích xuất tự động đủ 3 cấp, không dính chữ "MỤC LỤC" vào bên trong bảng, số trang khớp 100% thực tế | **20 điểm** |
| **Tổng** | **Điểm hoàn thành nhiệm vụ TH-W03** | **Đạt yêu cầu qua trạm từ 80/100 điểm** | **100 điểm** |

---

## Thử thách lặn sâu hơn (Nâng cao)

1. **Chèn thêm Bảng tổng hợp và tạo Danh mục Bảng biểu tự động (`Table of Figures`):** Tại Chương 1, hãy tạo một bảng nhỏ so sánh độ xuyên sáng ở 3 mốc độ sâu (`15m`, `80m`, `200m`), nhấp chuột phải vào bảng chọn **Insert Caption...** (đặt nhãn `Bảng 1.1: Độ suy giảm bức xạ mặt trời theo độ sâu`), sau đó quay lên sau trang Mục lục dùng `References → Insert Table of Figures` để tự động xuất **Danh mục Bảng biểu**!
2. **Xoay ngang 1 trang Phụ lục bản đồ ở cuối báo cáo:** Sau Tài liệu tham khảo, chèn thêm một `Section Break (Next Page)` tạo Section 4 và xoay riêng trang Phụ lục đó sang hướng ngang (`Landscape`) mà không làm ảnh hưởng các trang trước.
