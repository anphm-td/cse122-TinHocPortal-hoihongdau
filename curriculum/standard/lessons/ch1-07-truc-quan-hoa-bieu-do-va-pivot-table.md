---
id: ch1-07
chapterId: ch1
order: 7
title: "Trực quan hóa biểu đồ và Pivot Table"
shortTitle: "Biểu đồ & Pivot Table"
summary: "Sắp xếp đa cấp, lọc dữ liệu với Filter, làm nổi bật điểm nóng bằng Conditional Formatting, chọn đúng loại biểu đồ (Column/Line/Pie/Combo + Secondary Axis) và phân tích đa chiều với Pivot Table & Slicer."
status: published
badge: "Bài học"
badgeVariant: info
tags: ["Excel", "Conditional Formatting", "Combo Chart", "Pivot Table"]
videoUrl: ""
videoCaption: "Video • Bài 07: Trực quan hóa dữ liệu bằng Biểu đồ kết hợp và Pivot Table"
videoDuration: "12:00"
practiceId: "TH-E02"
rememberTitle: "Ghi nhớ"
rememberText: "Đặt chuột ở 1 ô duy nhất khi Sort; chọn đúng loại biểu đồ (Combo Chart + Secondary Axis cho 2 đơn vị đo khác nhau); đổi hàm tổng hợp trong Pivot Table qua Value Field Settings và luôn nhấn Refresh khi dữ liệu nguồn thay đổi."
readingTime: "12 phút"
scrollTarget: "90%"
---

# Bài 07: Trực quan hóa biểu đồ và Pivot Table

 **Thời gian đọc:** 12 phút | **Công cụ:** Excel | **Điều kiện hoàn thành:** Đọc tối thiểu 12 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

- **Cách học hiệu quả:** Khi dữ liệu vượt quá vài chục dòng, mắt người rất khó phát hiện xu hướng nếu chỉ nhìn vào ma trận con số đen trắng. Hãy chuẩn bị một bảng dữ liệu gồm tối thiểu 15–20 dòng trên Excel để thử nghiệm **Conditional Formatting**, chèn một **Biểu đồ** và kéo thả thử một bảng **Pivot Table** trong chưa đầy 1 phút!
- **Minh chứng hoàn thành học tập:** Đọc tối thiểu **12 phút**, cuộn đọc tối thiểu **90% trang** và trả lời 3 câu hỏi tình huống cuối bài trước khi thực hiện [Thực hành TH-E02](../practices/TH-E02.md).

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:

1. Sắp xếp dữ liệu đa cấp (**Multi-level Sort**) và lọc trích xuất dữ liệu thông minh bằng **AutoFilter** mà không làm xáo trộn liên kết dòng.
2. Làm nổi bật tức thì các giá trị bất thường, xu hướng tăng giảm và ngưỡng cảnh báo bằng định dạng có điều kiện (**Conditional Formatting**).
3. Lựa chọn đúng loại biểu đồ (**Column/Bar**, **Line**, **Pie/Doughnut**, **Combo Chart**) phù hợp với bản chất câu chuyện dữ liệu và tinh chỉnh các thành phần biểu đồ chuẩn báo cáo.
4. Tổng hợp, xoay chiều và phân tích hàng nghìn dòng dữ liệu trong vài giây bằng **Pivot Table** và bộ lọc trực quan **Slicer** mà không cần viết công thức phức tạp.

---

## Bối cảnh ứng dụng thực tế

Trong phân tích kinh doanh, nghiên cứu khoa học hay báo cáo tổng kết năm học của nhà trường, ban lãnh đạo và hội đồng đánh giá không thể đọc từng dòng giao dịch rời rạc trong bảng số liệu hàng nghìn bản ghi. **Conditional Formatting**, **Biểu đồ (Charts)** và **Pivot Table** trong Excel là bộ ba công cụ trực quan hóa và tổng hợp đa chiều giúp chuyển hóa dữ liệu thô thành bảng điều khiển (*Dashboard*) rõ ràng, làm nổi bật ngay xu hướng tăng trưởng, cơ cấu tỷ trọng và các chỉ tiêu vượt ngưỡng chỉ bằng vài thao tác kéo thả.

---

## 7.1. Sắp xếp đa tầng (Sort) và Lọc dữ liệu nâng cao (Filter)

Trước khi phân tích, dữ liệu cần được sắp xếp trật tự và khoanh vùng đúng nhóm đối tượng quan tâm tại thẻ **Data** → nhóm **Sort & Filter**:

### 7.1.1. Sắp xếp đa cấp (Custom Sort)
Giả sử bạn muốn sắp xếp bảng doanh thu bán hàng ưu tiên theo **Khu vực kinh doanh** (theo thứ tự chữ cái `A → Z`), và nếu hai dòng trùng khu vực thì dòng nào có **Doanh thu lớn hơn** sẽ xếp lên trước (`Largest to Smallest`):
1. Đặt con trỏ vào **1 ô bất kỳ** bên trong vùng bảng dữ liệu (tuyệt đối **không** bôi đen lẻ 1 cột duy nhất!).
2. Vào thẻ **Data** → nhấn **Sort** → đảm bảo ô `My data has headers` được tích chọn.
3. Tại *Sort by*: chọn cột `Khu vực` → *Order*: `A to Z`.
4. Nhấn nút **Add Level** → tại dòng *Then by*: chọn cột `Doanh thu` → *Order*: `Largest to Smallest` → nhấn **OK**.

> [!WARNING]
> Sai lầm tai hại nhất khi dùng `Sort` là chỉ bôi đen riêng cột `Điểm số` rồi bấm `Sort Largest to Smallest` và chọn *Continue with the current selection*! Khi đó điểm cao nhất nhảy lên dòng 1 ghép vào... họ tên của người dòng 1, làm lệch toàn bộ mối liên kết dữ liệu trên bảng tính. Hãy luôn đặt chuột ở **1 ô đơn lẻ** trong bảng để Excel tự động nhận diện và giữ nguyên vẹn từng dòng bản ghi!

### 7.1.2. Lọc dữ liệu nhanh với Filter (`Ctrl + Shift + L`)
Nhấn `Ctrl + Shift + L` để gắn mũi tên lọc lên dòng tiêu đề bảng. Ngoài việc tích chọn từng giá trị rời rạc, bạn có thể dùng bộ lọc thông minh theo kiểu dữ liệu:
- **Text Filters:** *Contains...* (chứa từ khóa), *Begins With...* (bắt đầu bằng mã vùng).
- **Number Filters:** *Top 10...* (lọc ra 5 hoặc 10 chi nhánh có doanh số cao nhất), *Above Average* (cao hơn mức trung bình chung), *Between...* (nằm trong khoảng điểm từ `7.0` đến `8.5`).
- **Date Filters:** Lọc nhanh theo *This Month*, *Quarter 1*, *Last Year*.

### 7.1.3. Chuẩn hóa bảng nguồn bằng Excel Table (`Ctrl + T`) và Tham chiếu có cấu trúc (Structured References)

Trước khi viết công thức, vẽ biểu đồ hay dựng Pivot Table trong công việc thực tế, thao tác chuẩn mực đầu tiên là biến vùng dữ liệu thô thành **Excel Table** chuyên dụng:
1. Đặt con trỏ vào 1 ô bất kỳ trong bảng dữ liệu → nhấn **`Ctrl + T`** → đảm bảo ô `My table has headers` được đánh dấu chọn → nhấn **OK**.
2. Vào thẻ ngữ cảnh **Table Design** → góc ngoài cùng bên trái mục **Table Name**, đặt tên bảng ngắn gọn không dấu cách (ví dụ: `tblBanHang` thay vì `Table1`).

**3 lợi ích vượt trội của Excel Table (`Ctrl + T`) tại nơi làm việc:**
- **Tự động mở rộng vùng dữ liệu:** Khi bạn nhập thêm 50 dòng đơn hàng mới ở cuối bảng, toàn bộ công thức, biểu đồ và Pivot Table bám theo `tblBanHang` tự động bao gồm 50 dòng mới sau khi bấm `Refresh` (không còn cảnh phải đi sửa tay vùng `$A$2:$G$500` thành `$A$2:$G$550`!).
- **Tham chiếu có cấu trúc (*Structured References*):** Thay vì viết công thức đầy tọa độ khó đọc như `=SUMIFS($F$2:$F$500, $C$2:$C$500, "Hà Nội")`, bạn viết trực tiếp bằng tên bảng và tên cột rõ nghĩa:
  ```excel
  =SUMIFS(tblBanHang[DoanhThu], tblBanHang[ChiNhanh], "Hà Nội")
  ```
  Còn ngay bên trong một cột mới của bảng, chỉ cần gõ `=[@SoLuong]*[@DonGia]` ở dòng đầu tiên, Excel tự động sao chép công thức xuống toàn bộ cột (*Calculated Column*).
- **Dòng tổng thông minh (`Total Row`):** Nhấn `Ctrl + Shift + T` (hoặc tích *Total Row* trong `Table Design`) để bật dòng tổng cuối bảng dùng hàm `SUBTOTAL` — tự động tính lại đúng riêng các dòng đang hiện khi bạn bật `Filter`!

---

## 7.2. Định dạng có điều kiện (Conditional Formatting)

Nằm ngay tại thẻ **Home** → **Conditional Formatting**, tính năng này tự động đổi màu nền, màu chữ hoặc vẽ thanh tiến độ ngay trong ô dựa trên giá trị thực tế (và tự động đổi màu lại ngay khi con số thay đổi!):

| Nhóm công cụ | Tác dụng trực quan hóa dữ liệu | Tình huống sử dụng thực tế |
| :--- | :--- | :--- |
| **Highlight Cells Rules** | Tô màu nổi bật các ô thỏa điều kiện (`Greater Than...`, `Less Than...`, `Text that Contains...`, `Duplicate Values...`). | Tô nền đỏ chữ đậm cho mọi ô điểm `< 5.0` hoặc phát hiện ngay các **Mã sinh viên bị nhập trùng (`Duplicate Values`)**! |
| **Top/Bottom Rules** | Tô màu `Top 10 Items`, `Top 10%`, `Above Average`. | Làm nổi bật 3 chi nhánh có doanh số cao nhất hệ thống. |
| **Data Bars** | Vẽ thanh biểu đồ ngang trực tiếp bên trong từng ô số liệu tương ứng độ lớn. | So sánh trực quan doanh thu hoặc tiến độ hoàn thành `%` ngay trên bảng số. |
| **Color Scales** | Phủ dải màu chuyển sắc (*Heatmap* 2 hoặc 3 màu: Xanh – Vàng – Đỏ). | Bản đồ nhiệt tỷ suất lợi nhuận hoặc ma trận doanh thu theo 12 tháng. |
| **Icon Sets** | Gắn biểu tượng đèn giao thông (Xanh / Vàng / Đỏ) hoặc mũi tên xu hướng (Tăng / Ngang / Giảm). | Báo cáo KPI, trạng thái hoàn thành chỉ tiêu theo quý. |

*(Khi muốn chỉnh sửa hoặc xóa bỏ luật tô màu đã tạo, hãy vào `Conditional Formatting → Manage Rules...` hoặc `Clear Rules`).*

### 7.2.1. Định dạng có điều kiện bằng Công thức (Highlight cả dòng theo KPI / Hạn chót)

Các luật có sẵn ở trên chỉ tô màu **một ô đơn lẻ**. Trong báo cáo theo dõi tiến độ dự án, công nợ hay KPI phòng ban, quản lý thường muốn **tô nổi bật toàn bộ cả hàng dữ liệu** (từ cột `A` đến cột `G`) khi một điều kiện về KPI hoặc hạn chót bị vi phạm. Hãy dùng luật công thức kết hợp **địa chỉ hỗn hợp khóa cột (`$`)**:

1. Bôi đen toàn bộ vùng dữ liệu **không bao gồm dòng tiêu đề** (ví dụ `A2:G50`).
2. Vào `Home → Conditional Formatting → New Rule...` → chọn dòng cuối cùng **`Use a formula to determine which cells to format`**.
3. Nhập biểu thức logic trả về `TRUE`/`FALSE` với **cột điều kiện bị khóa bằng `$`**, còn **số dòng để mở tự do** (trùng với dòng đầu tiên của vùng bôi đen là dòng `2`):
   - **Tô cả dòng các đầu việc quá hạn chưa hoàn thành** (cột `F` là Hạn chót, cột `G` là Trạng thái):
     ```excel
     =AND($F2<TODAY(), $G2<>"Hoàn thành")
     ```
   - **Tô cả dòng các nhân sự/chi nhánh đạt KPI dưới `80%`** (cột `E` là Tỷ lệ hoàn thành KPI):
     ```excel
     =$E2<0.8
     ```
4. Nhấn nút **Format...** chọn màu nền đỏ nhạt hoặc vàng nhạt (*Fill*) → nhấn **OK** hai lần.

> [!TIP]
> Vì sao phải viết `$E2` mà **không viết `$E$2`**? Vì khi Excel kiểm tra từng ô trên dòng `5` (từ `A5` đến `G5`), ký hiệu `$E` giữ cho mọi ô trên dòng `5` cùng soi vào đúng cột `E`, còn số dòng `2` không khóa sẽ tự nhảy thành `5` (`$E5`). Nếu bạn lỡ khóa cứng `$E$2`, cả 50 dòng dữ liệu sẽ đồng loạt đổi màu theo đúng giá trị của mỗi ô `E2`!

---

## 7.3. Chọn đúng loại Biểu đồ (Charts) cho từng câu chuyện dữ liệu

Vẽ biểu đồ trên Excel rất nhanh (`Insert → nhóm Charts`), nhưng chọn **sai loại biểu đồ** (ví dụ lấy biểu đồ Tròn vẽ cho 25 tỉnh thành hoặc vẽ xu hướng qua 10 năm) sẽ khiến người xem hoàn toàn rối loạn. Hãy tuân thủ nguyên tắc chọn biểu đồ chuẩn phân tích dữ liệu dưới đây:

| Mục đích truyền tải thông tin | Loại biểu đồ chuẩn khuyên dùng | Lưu ý thiết kế chuyên nghiệp |
| :--- | :--- | :--- |
| **So sánh độ lớn giữa các danh mục** (doanh thu 5 chi nhánh, điểm trung bình 4 lớp) | **Clustered Column** (Cột đứng) hoặc **Clustered Bar** (Thanh ngang — rất tốt khi tên danh mục dài) | Trục tung (`Value Axis`) của biểu đồ cột bắt buộc phải **bắt đầu từ mốc `0`** để không phóng đại sai lệch tỷ lệ! |
| **Theo dõi xu hướng biến động theo thời gian liên tục** (doanh thu theo 12 tháng, lưu lượng truy cập theo tuần) | **Line Chart** (Biểu đồ đường có đánh dấu điểm *Line with Markers*) | Đặt trục thời gian tăng dần từ trái sang phải trên trục hoành. |
| **Thể hiện cơ cấu tỷ trọng phần trăm trong một tổng thể `100%`** | **Pie Chart** (Biểu đồ tròn) hoặc **Doughnut Chart** (Vành khuyên) | Chỉ dùng khi số lượng nhóm **từ 2 đến tối đa 5–6 thành phần** và tổng các phần mang ý nghĩa cộng gộp `100%`. |
| **Kết hợp 2 đại lượng khác hẳn đơn vị đo trên cùng 1 biểu đồ** (Doanh thu *VNĐ* và Tỷ suất lợi nhuận *%*) | **Combo Chart** (`Insert → Insert Combo Chart`) | Bắt buộc tích chọn **`Secondary Axis` (Trục tung phụ bên phải)** cho đại lượng thứ hai (ví dụ cột là Doanh thu tỷ đồng, đường là Tăng trưởng `%`)! |

**4 tinh chỉnh giúp biểu đồ đạt chuẩn báo cáo:**
Nhấp vào biểu đồ và nhấn dấu cộng xanh **`+` (Chart Elements)** ở góc trên bên phải để:
1. Đặt **Chart Title** rõ ràng, có đơn vị và mốc thời gian (ví dụ: *Doanh thu và tỷ suất lợi nhuận bán lẻ theo chi nhánh - Năm 2026*).
2. Bật **Data Labels** (nhãn số liệu trực tiếp trên đỉnh cột/miếng bánh) để người đọc nắm con số ngay mà không phải dóng mắt sang trục tung.
3. Đặt màu sắc hài hòa (ví dụ tông xanh học thuật `#0284C7` / `#1E3A5F`, dùng màu cam nổi bật `#F97316` nhấn riêng cột cao nhất).
4. Làm mờ hoặc ẩn bớt đường lưới ngang (**Gridlines**) nếu đã bật *Data Labels* rõ ràng.

---

## 7.4. Tổng hợp dữ liệu đa chiều siêu tốc với Pivot Table

Thay vì viết hàng chục hàm `SUMIFS` và `COUNTIFS` phức tạp dễ nhầm địa chỉ, **Pivot Table** cho phép bạn tổng hợp bảng dữ liệu 10.000 dòng thành bảng báo cáo chéo chỉ trong **15 giây kéo thả chuột**:

### Quy trình 3 bước tạo Pivot Table chuẩn:
1. **Kiểm tra bảng nguồn:** Đảm bảo mọi cột đều có tiêu đề riêng biệt (không có cột nào trống tên tiêu đề!) và không có ô gộp (*Merged Cells*). Đặt chuột vào 1 ô bất kỳ trong bảng (hoặc nhấn `Ctrl + T` chuyển bảng nguồn thành *Excel Table* trước để dữ liệu mới thêm vào luôn được cập nhật tự động).
2. **Khởi tạo:** Vào thẻ **Insert** → nhấn **PivotTable** → chọn *New Worksheet* (hoặc chọn 1 ô trống trên *Existing Worksheet* để đặt cạnh biểu đồ) → **OK**.
3. **Kéo thả trường vào 4 vùng chức năng (`PivotTable Fields` bên phải màn hình):**

| Vùng trong `PivotTable Fields` | Ý nghĩa bố cục báo cáo | Kiểu trường thường kéo vào |
| :--- | :--- | :--- |
| **1. `Rows` (Hàng)** | Liệt kê danh mục phân nhóm theo từng dòng dọc bên trái. | Chi nhánh, Phòng ban, Tên sản phẩm, Nhóm thiết bị |
| **2. `Columns` (Cột)** | Tách nhỏ tiêu chí đối chiếu ngang sang các cột (tạo bảng chéo 2 chiều). | Quý (`Q1–Q4`), Năm, Kênh bán, Trạng thái |
| **3. `Values` (Giá trị tính toán)** | Thực hiện phép toán tổng hợp ở giao điểm Hàng × Cột (`Sum`, `Count`, `Average`, `% of Grand Total`). | Doanh thu (`Sum`), Số đơn hàng (`Count`), Điểm đánh giá (`Average`) |
| **4. `Filters` (Bộ lọc toàn cục)** | Đặt bộ lọc tổng ở phía trên cùng của bảng Pivot. | Năm tài chính, Người phụ trách (hoặc dùng **Insert Slicer** trực quan hơn!) |

> [!TIP]
> Khi kéo một cột số vào vùng **Values** nhưng Excel lại tự nhảy thành `Count of DoanhThu` (đếm số dòng) thay vì `Sum of DoanhThu` (tính tổng), hoặc khi bạn muốn tính **Trung bình (`Average`)** điểm hài lòng thay vì cộng tổng: hãy nhấp chuột vào trường đó trong ô **Values** → chọn **Value Field Settings...** → đổi sang **`Sum`** hoặc **`Average`** → nhấn thêm nút **Number Format** ở góc dưới để định dạng dấu phẩy hàng nghìn gọn đẹp cho cả bảng Pivot!

**Tăng trải nghiệm tương tác với Slicer, PivotChart và `Report Connections`:**
Từ bảng Pivot Table vừa tạo, bạn có thể vào thẻ **PivotTable Analyze** → chọn **Insert Slicer** (đánh dấu chọn trường *Chi nhánh* hoặc *Quý*) để tạo ra các nút bấm lọc tương tác nổi trên màn hình, đồng thời nhấn **PivotChart** để biểu đồ biến đổi tức thì theo bộ lọc.

Đặc biệt, khi xây dựng **Dashboard điều hành gồm nhiều Pivot Table cùng lúc** trên một trang tính (ví dụ: Pivot 1 tổng hợp Doanh thu theo Chi nhánh, Pivot 2 theo Nhóm sản phẩm, Pivot 3 theo Tháng — tất cả đều trỏ về cùng một *Excel Table* `tblBanHang`), bạn không cần tạo 3 bộ Slicer riêng lẻ:
1. Tạo 1 bộ Slicer duy nhất (ví dụ Slicer `Quý` và `Khu vực`) từ Pivot Table đầu tiên.
2. Nhấp chọn khung Slicer → vào thẻ ngữ cảnh **Slicer** → nhấn **`Report Connections`** (hoặc nhấp chuột phải vào Slicer → *Report Connections...*).
3. Đánh dấu tích chọn **tất cả các Pivot Table** có trong danh sách → nhấn **OK**. Từ thời điểm này, chỉ cần bấm 1 nút trên Slicer, toàn bộ bảng số và biểu đồ trên Dashboard đồng loạt cập nhật khớp nhau tuyệt đối!

> [!IMPORTANT]
> Khác với công thức hàm thông thường, khi bạn sửa hoặc thêm số liệu mới ở Sheet dữ liệu gốc, **Pivot Table không tự nhảy số ngay lập tức** nhằm tối ưu hiệu năng cho file lớn. Hãy luôn nhớ nhấp chuột phải vào bảng Pivot chọn **`Refresh`** (hoặc vào `Data → Refresh All` / `Ctrl + Alt + F5`) để đồng bộ số liệu mới nhất!

---

## 7.5. Ứng dụng AI hỗ trợ nhanh và cách tự kiểm tra

Khi phải phân tích nhanh một bảng số liệu kinh doanh hoặc kiểm tra xem biểu đồ/Dashboard đã làm nổi bật đúng xu hướng chưa, bạn có thể dùng AI theo **khung đặt lệnh 4 phần CGSE** để thực hiện **kiểm tra xu hướng & giá trị ngoại lai (*trend / outlier check*)**, chọn loại biểu đồ tối ưu hoặc viết công thức *Conditional Formatting* theo KPI.

**Ví dụ Prompt mẫu theo khung CGSE (kiểm tra xu hướng, ngoại lai & gợi ý trực quan hóa):**

```text
[Context] Tôi đang xây dựng báo cáo tổng hợp doanh thu và tỷ suất lợi nhuận bán lẻ theo 12 tháng trên Microsoft Excel (đã chuyển dữ liệu nguồn thành Excel Table tên tblBanHang).
[Goal] Dựa trên bảng tóm tắt ẩn danh dưới đây, hãy (1) chỉ ra xu hướng tăng/giảm chính và các điểm dữ liệu nghi ngờ là ngoại lai (outlier) cần tôi kiểm tra lại, (2) đề xuất loại biểu đồ phù hợp nhất kèm trục tung phụ nếu cần, và (3) viết công thức Conditional Formatting để tô đỏ cả dòng nào có Tỷ suất lợi nhuận dưới 12%.
[Source] <Dán bảng tổng hợp 12 dòng ẩn danh theo tháng: Thang | DoanhThu_Trieu | TySuatLN_PhanTram (không gửi tên khách hàng, mã hợp đồng hay dữ liệu nhạy cảm)>
[Expectations] Chia rõ 3 mục ngắn gọn; không tự suy diễn nguyên nhân kinh doanh ngoài dữ liệu; nêu rõ giả định địa chỉ cột cho công thức Conditional Formatting (dùng dấu phẩy "," ngăn cách đối số).
```

**Quy trình tự kiểm tra bắt buộc (mọi đầu ra AI chỉ là bản nháp):**

1. **Không bao giờ lấy con số AI tự cộng để đưa thẳng vào báo cáo:** Các mô hình ngôn ngữ có thể tính nhầm tổng, tính lệch phần trăm tăng trưởng hoặc bỏ sót dòng khi đọc bảng dán dạng chữ. Mọi tổng số, trung bình và tỷ trọng bắt buộc phải do **Pivot Table** hoặc công thức Excel (`tblBanHang[...]`) tính trực tiếp sau khi nhấn **`Data → Refresh All`**.
2. **Kiểm chứng từng giá trị ngoại lai (*outlier*) trên nguồn gốc sơ cấp:** Khi AI cảnh báo một tháng có doanh thu hoặc tỷ suất lợi nhuận bất thường, hãy quay lại bảng nguồn lọc `Filter` đúng tháng đó để kiểm tra xem là **lỗi nhập liệu** (gõ dư một số `0`, sai đơn vị) hay là **biến động thực tế** (chiến dịch khuyến mãi, hợp đồng lớn).
3. **Kiểm tra trực quan biểu đồ và kết nối Dashboard:** Xác nhận trục tung biểu đồ cột bắt đầu từ `0`, kiểm tra `Value Field Settings` (`Sum` hay `Average`), thử bấm lần lượt các nút trên Slicer để chắc chắn `Report Connections` đã liên kết đủ mọi Pivot Table.

---

## Tóm tắt trọng tâm bài học

- **Chuẩn hóa nguồn với Excel Table (`Ctrl + T`):** Đặt tên bảng rõ nghĩa để dùng *Structured References* dễ đọc, tự mở rộng vùng dữ liệu khi thêm dòng mới và luôn đặt chuột ở **1 ô đơn lẻ** khi `Sort`.
- **Trực quan hóa ngay trên ô bằng `Conditional Formatting`:** Kết hợp *Highlight Cells Rules*, *Data Bars*, *Color Scales* và luật **công thức khóa cột (`$E2`)** để tô nổi bật cả dòng theo KPI hoặc hạn chót.
- **Chọn đúng biểu đồ:** So sánh dùng **Column/Bar**, xu hướng thời gian dùng **Line**, tỷ trọng `100%` (ít nhóm) dùng **Pie**, và hai đại lượng khác đơn vị đo bắt buộc dùng **Combo Chart + Secondary Axis**.
- **Dashboard đa chiều với `Pivot Table` & `Report Connections`:** Kéo thả vào 4 vùng `Rows`, `Columns`, `Values`, `Filters`, kết nối 1 Slicer tới nhiều Pivot Table qua `Report Connections` và luôn nhấn **`Refresh All`** khi dữ liệu gốc thay đổi.
- **Kiểm tra xu hướng & ngoại lai với AI theo khung CGSE:** Coi phân tích của AI là bản nháp định hướng, luôn tính lại số liệu bằng Excel và đối chiếu mọi điểm ngoại lai với chứng từ/bảng nguồn gốc.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Bạn muốn vẽ 1 biểu đồ thể hiện đồng thời "Tổng doanh thu (triệu đồng)" (dao động từ `150` đến `900 triệu`) và "Tỷ suất lợi nhuận (%)" (dao động từ `12%` đến `28%`) qua 12 tháng trong năm. Nếu vẽ chung biểu đồ cột thông thường, đường tỷ suất lợi nhuận bị ép sát trục ngang vì giá trị quá nhỏ so với doanh thu. Giải pháp đúng nhất là gì?
- A. Nhân toàn bộ cột Tỷ suất lợi nhuận lên 100 lần trong bảng số liệu gốc.
- B. Vẽ 2 biểu đồ Pie Chart tách riêng cho từng tháng.
- C. Chuyển sang **Combo Chart** (`Insert Combo Chart`), đặt Doanh thu là `Clustered Column`, Tỷ suất lợi nhuận là `Line` và tích chọn **`Secondary Axis`** (trục tung phụ) cho Tỷ suất lợi nhuận.
- D. Dùng `Conditional Formatting` thay cho biểu đồ.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C.**

- Khi hai chuỗi dữ liệu có đơn vị đo và biên độ chênh lệch lớn (`triệu đồng` và `%`), sử dụng **Combo Chart** kèm **Secondary Axis** giúp hiển thị cột Doanh thu theo trục tung trái (`0–1000 triệu`) và đường Tỷ suất lợi nhuận theo trục tung phải (`0%–35%`), thể hiện rõ nét mối tương quan giữa hai đại lượng trên cùng một khung hình.
</details>

### Câu 2: Trong Pivot Table, bạn kéo trường `Điểm đánh giá (thang 5)` vào vùng `Values` để xem mức hài lòng trung bình của từng chi nhánh, nhưng bảng Pivot lại hiển thị `Sum of Điểm đánh giá` lên tới `420` (do cộng dồn tất cả các phiếu khảo sát). Bạn cần chỉnh ở đâu?
- A. Xóa bảng Pivot và dùng hàm `AVERAGE` ngoài bảng gốc.
- B. Nhấp vào trường `Sum of Điểm đánh giá` trong vùng `Values` → chọn `Value Field Settings...` → chuyển từ `Sum` sang **`Average`**.
- C. Kéo trường `Điểm đánh giá` sang vùng `Columns`.
- D. Nhấn nút `Refresh` trên thẻ `PivotTable Analyze`.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B.**

- Mặc định Excel tự chọn phép `Sum` cho trường kiểu số khi thả vào vùng `Values`. Với các chỉ số trung bình như điểm đánh giá, tỷ suất lợi nhuận, đơn giá bình quân, bạn chỉ cần mở `Value Field Settings` và đổi hàm tổng hợp sang `Average` (Trung bình), `Max` hoặc `Min`.
</details>

### Câu 3: Sau khi phát hiện 1 dòng nhập sai doanh thu ở bảng dữ liệu nguồn và đã sửa lại con số đúng, bạn quay sang Sheet chứa Pivot Table nhưng thấy con số tổng hợp vẫn chưa thay đổi. Thao tác nào cần thực hiện?
- A. Nhấp chuột phải vào bên trong bảng Pivot Table và chọn **`Refresh`** (hoặc vào `Data → Refresh All`).
- B. Nhấn `Ctrl + S` lưu file rồi khởi động lại máy tính.
- C. Bật lại `AutoFilter` ở bảng dữ liệu gốc.
- D. Đổi màu giao diện bảng Pivot trong thẻ `Design`.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: A.**

- Pivot Table lưu dữ liệu vào bộ nhớ đệm (*Pivot Cache*) để tăng tốc độ xoay chiều. Mỗi khi dữ liệu gốc được chỉnh sửa hoặc thêm dòng mới, thao tác chuột phải → `Refresh` sẽ cập nhật tức thì cả Pivot Table lẫn Pivot Chart đi kèm.
</details>
