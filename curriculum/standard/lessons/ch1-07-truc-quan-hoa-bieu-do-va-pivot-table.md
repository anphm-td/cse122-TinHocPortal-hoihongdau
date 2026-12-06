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

**Tăng trải nghiệm tương tác với Slicer và PivotChart:**
Từ bảng Pivot Table vừa tạo, bạn có thể vào thẻ **PivotTable Analyze** → chọn **Insert Slicer** (đánh dấu chọn trường *Chi nhánh* hoặc *Quý*) để tạo ra các nút bấm lọc tương tác nổi trên màn hình giống hệt một Dashboard điều hành hiện đại, đồng thời nhấn **PivotChart** để biểu đồ tự động biến đổi tức thì mỗi khi bạn bấm nút Slicer.

> [!IMPORTANT]
> Khác với công thức hàm thông thường, khi bạn sửa hoặc thêm số liệu mới ở Sheet dữ liệu gốc, **Pivot Table không tự nhảy số ngay lập tức** nhằm tối ưu hiệu năng cho file lớn. Hãy luôn nhớ nhấp chuột phải vào bảng Pivot chọn **`Refresh`** (hoặc vào `Data → Refresh All` / `Ctrl + Alt + F5`) để đồng bộ số liệu mới nhất!

---

## Tóm tắt trọng tâm bài học

- **Sắp xếp an toàn:** Chỉ đặt con trỏ tại **1 ô đơn lẻ** trong bảng trước khi bấm `Data → Sort` để giữ trọn vẹn liên kết dữ liệu trên cùng một hàng.
- **Trực quan hóa ngay trên ô bằng `Conditional Formatting`:** Kết hợp *Highlight Cells Rules* (cảnh báo ngưỡng / tìm mã trùng), *Data Bars* và *Color Scales* để đọc nhanh điểm nóng dữ liệu.
- **Chọn đúng biểu đồ:** So sánh dùng **Column/Bar**, xu hướng thời gian dùng **Line**, tỷ trọng `100%` (ít nhóm) dùng **Pie**, và hai đại lượng khác đơn vị đo bắt buộc dùng **Combo Chart + Secondary Axis**.
- **Sức mạnh của `Pivot Table`:** Kéo thả linh hoạt vào 4 ô `Rows`, `Columns`, `Values`, `Filters`, tùy chỉnh phép tính qua `Value Field Settings` và luôn nhấn **`Refresh`** khi dữ liệu gốc thay đổi.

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
