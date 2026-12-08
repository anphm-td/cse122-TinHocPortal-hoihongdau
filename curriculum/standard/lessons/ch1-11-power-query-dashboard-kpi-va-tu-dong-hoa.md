---
id: ch1-11
chapterId: ch1
order: 11
title: "Power Query, Dashboard KPI và Tự động hóa báo cáo Excel"
shortTitle: "Power Query & Dashboard KPI"
summary: "Xây dựng đường ống tự động hóa ETL bằng Power Query (Combine Files, Unpivot Columns, Merge Queries, 1-click Refresh All), thiết kế Dashboard KPI 1 trang với PivotChart + Slicer + Timeline + Report Connections, chuẩn hóa in ấn Print Titles và nhận thức an toàn Macro (.xlsm)."
status: published
badge: "Bài học"
badgeVariant: info
tags: ["Excel", "Power Query", "KPI Dashboard", "Macro & Tự động hóa"]
videoUrl: ""
videoCaption: "Video • Bài 11: Tự động hóa gộp dữ liệu bằng Power Query và dựng Dashboard KPI 1 trang"
videoDuration: "15:00"
practiceId: "TH-E04"
rememberTitle: "Ghi nhớ"
rememberText: "Dùng Power Query (Applied Steps + Unpivot + Combine Files) để biến báo cáo lặp lại hằng tháng thành 1 cú bấm Refresh All; dựng Dashboard theo kiến trúc 3 tầng (Data -> Pivot -> Dashboard) nối chung bằng Report Connections; bật Print Titles khi in bảng dài và tuyệt đối không bấm Enable Content trên tệp .xlsm lạ."
readingTime: "15 phút"
scrollTarget: "90%"
---

# Bài 11: Power Query, Dashboard KPI và Tự động hóa báo cáo Excel

**Thời gian đọc:** 15 phút | **Công cụ:** Microsoft Excel (Power Query & Pivot) | **Điều kiện hoàn thành:** Đọc tối thiểu 15 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

- **Cách học hiệu quả:** Nếu bạn từng phải lặp đi lặp lại việc mở 12 tệp doanh thu tháng từ các chi nhánh, copy dán nối đuôi nhau, xóa dòng trống rồi vẽ lại biểu đồ mỗi cuối quý, **Power Query** sẽ thay đổi hoàn toàn cách bạn làm việc. Hãy mở **Microsoft Excel**, vào thẻ **Data → Get Data** để làm quen với cửa sổ **Power Query Editor**, đồng thời thực hành kết nối **Slicer/Timeline** qua **Report Connections** và kiểm tra chế độ **Page Break Preview** trước khi in báo cáo.
- **Minh chứng hoàn thành học tập:** Đọc tối thiểu **15 phút**, cuộn đọc tối thiểu **90% trang** và hoàn thành 3 câu hỏi tự kiểm tra cuối bài trước khi thực hiện [Thực hành TH-E04](../practices/TH-E04.md).

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:

1. Hiểu và vận hành quy trình **ETL (*Extract – Transform – Load*)** tích hợp sẵn trong Excel bằng **Power Query**: gộp tự động nhiều tệp từ một thư mục (**Combine Files**), xoay bảng ngang thành dọc (**Unpivot Columns**) và cập nhật toàn bộ chỉ với một lần nhấn **Refresh All**.
2. Thiết kế **Dashboard KPI 1 trang** theo kiến trúc 3 tầng chuyên nghiệp kết hợp **KPI Cards**, **PivotChart**, **Slicer**, **Timeline** và **Report Connections** đồng bộ nhiều bảng phân tích.
3. Làm chủ thiết lập in ấn và xuất PDF bảng tính Excel không bị cắt cột rời rạc bằng **Print Area**, **Print Titles**, **Fit All Columns on One Page** và **Page Break Preview**.
4. Phân biệt rõ định dạng tệp `.xlsx` với **`.xlsm` (Macro-Enabled)**, biết khi nào dùng Power Query hay Macro/Office Scripts và áp dụng nguyên tắc an toàn tuyệt đối khi gặp tệp chứa Macro từ nguồn bên ngoài.
5. Ứng dụng AI theo khung **CGSE** để đề xuất bố cục chỉ số KPI, giải thích chuỗi bước biến đổi Power Query và kiểm tra rủi ro mã Macro trước khi kích hoạt.

---

## Bối cảnh ứng dụng thực tế

Tại hầu hết doanh nghiệp bán lẻ, logistics, tài chính hay phòng kế hoạch, báo cáo tuần và báo cáo tháng là những công việc **lặp lại theo chu kỳ cố định**: cứ thứ Hai đầu tuần, 5 chi nhánh lại gửi về 5 tệp bảng tính có cấu trúc giống nhau, thường trình bày theo kiểu bảng ngang cho mắt người dễ nhìn (`Cột Tháng 1`, `Cột Tháng 2`, ..., `Cột Tháng 12`). Nếu tổng hợp bằng thao tác `Copy – Paste` thủ công, bạn không chỉ mất nửa ngày mỗi kỳ mà còn rất dễ dán thiếu dòng, dán lệch cột và không có nhật ký kiểm tra lại khi số liệu sai.

**Power Query** kết hợp **Pivot Dashboard 1 trang** giúp bạn xây dựng công thức quy trình một lần duy nhất: tháng sau chỉ cần thả tệp mới vào đúng thư mục rồi nhấn **`Data → Refresh All`**, toàn bộ bảng tổng hợp, thẻ KPI và biểu đồ đều tự động cập nhật trong chưa đầy 5 giây.

```mermaid
flowchart LR
    A["Thư mục dữ liệu thô (Thang01.csv, Thang02.csv...)"] --> B["Power Query: Combine Files + Clean + Unpivot"]
    B --> C["Bảng dữ liệu sạch (Excel Table / Data Model)"]
    C --> D["Tầng Phân tích (Nhiều Pivot Table ẩn gọn trên 1 Sheet)"]
    D --> E["Dashboard KPI 1 trang (KPI Cards + PivotCharts + Slicer/Timeline)"]
```

---

## 11.1. Tự động hóa làm sạch và gộp dữ liệu bằng Power Query

**Power Query** (nằm ngay tại thẻ **Data → nhóm Get & Transform Data** từ Excel 2016 trở lên) là công cụ xử lý dữ liệu **không cần lập trình** nhưng hoạt động theo đúng tư duy đường ống **ETL (*Extract – Transform – Load*)** của kỹ sư dữ liệu.

### 11.1.1. Cửa sổ Power Query Editor và sức mạnh của Applied Steps

Khi bạn lấy dữ liệu qua `Data → Get Data` và nhấn **Transform Data**, cửa sổ **Power Query Editor** mở ra với 3 khu vực chính:
- **Queries (bên trái):** Danh sách các bảng truy vấn đang xử lý.
- **Data Preview (ở giữa):** Bảng xem trước dữ liệu theo từng bước (không bao giờ làm hỏng tệp dữ liệu gốc ban đầu!).
- **Applied Steps (bên phải — linh hồn của Power Query):** Ghi lại tuần tự từng bước bạn đã làm (*Source → Promoted Headers → Changed Type → Filtered Rows → Unpivoted Columns*). Bạn có thể nhấp vào từng bước để xem lại lịch sử, bấm bánh răng để sửa tham số, hoặc bấm dấu `X` để xóa một bước sai mà không cần làm lại từ đầu!

### 11.1.2. Bốn phép biến đổi Power Query dùng nhiều nhất nơi công sở

| Phép biến đổi Power Query | Đường dẫn thao tác trong Editor | Bài toán công sở giải quyết triệt để |
| :--- | :--- | :--- |
| **1. Gộp hàng loạt tệp trong 1 thư mục (*Combine Files*)** | `Data → Get Data → From File → From Folder` → chọn thư mục → **Combine & Transform Data** | Gộp tự động 12 tệp doanh thu tháng hoặc 5 tệp chi nhánh có cùng cấu trúc cột thành 1 bảng lớn duy nhất. Tháng mới thả thêm tệp vào thư mục → bấm **Refresh All** là tự nối vào! |
| **2. Xoay bảng ngang thành bảng dọc (*Unpivot Columns*)** | Chọn các cột cố định (ví dụ `Ma_SP`, `Ten_SP`) → thẻ **Transform → Unpivot Columns → Unpivot Other Columns** | Chuyển bảng ma trận ngang (12 cột `T1`..`T12` không kéo Pivot theo thời gian được) thành 2 cột dọc chuẩn **`Attribute` (`Thang`)** và **`Value` (`Doanh_Thu`)** trong 2 giây! |
| **3. Làm sạch hàng loạt (*Trim / Clean / Split / Replace*)** | Chuột phải lên tiêu đề cột → `Transform → Trim / Clean / Capitalize Each Word` hoặc `Split Column → By Delimiter` | Làm sạch đồng thời hàng chục nghìn dòng mà không cần tạo hàng loạt cột phụ công thức nặng máy. |
| **4. Nối bảng thay thế `VLOOKUP` (*Merge Queries*)** | Thẻ **Home → Merge Queries** → chọn cột khóa chung của 2 bảng → chọn kiểu nối *Left Outer* → bung cột cần lấy | Tự động ghép thông tin Danh mục sản phẩm / Chi nhánh vào bảng Giao dịch ngay trong bước nạp dữ liệu, không lo công thức `#N/A` hay hỏng địa chỉ ô. |

### 11.1.3. Nạp kết quả (`Close & Load`) và Cơ chế 1 cú bấm `Refresh All`

Sau khi dọn xong trong Power Query Editor:
- Vào **Home → Close & Load → Close & Load To...** để chọn đích nạp thông minh:
  - **Table (New Worksheet):** Đổ ra thành một **Excel Table** sạch đẹp để kiểm tra hoặc vẽ Pivot.
  - **PivotTable Report:** Đẩy thẳng vào Pivot Table mà không cần đổ hàng trăm nghìn dòng ra bảng tính (giúp giảm mạnh dung lượng tệp `.xlsx`!).
  - **Only Create Connection:** Chỉ tạo kết nối trung gian (rất hữu ích cho các bảng phụ dùng để *Merge Queries*).
- **Cập nhật định kỳ:** Khi dữ liệu nguồn được sửa hoặc có tệp tháng mới bỏ vào thư mục, chỉ cần vào thẻ **Data → Refresh All** (phím tắt **`Ctrl + Alt + F5`**). Excel tự động chạy lại toàn bộ chuỗi *Applied Steps* trong Power Query và đồng bộ luôn các Pivot Table liên quan!

> [!WARNING]
> Khi dùng **Combine Files from Folder**, hãy đảm bảo mọi tệp bỏ vào thư mục có **tên cột tiêu đề khớp chính xác** (ví dụ đều đặt là `Doanh_Thu`, không để tệp tháng 3 ghi thành `Doanh Thu` có dấu cách) và **tuyệt đối không để tệp tạm hay tệp báo cáo tổng hợp lẫn chung** vào cùng thư mục dữ liệu đầu vào (nếu không Power Query sẽ đọc luôn tệp báo cáo đó gây nhân đôi số liệu!).

---

## 11.2. Thiết kế Dashboard KPI 1 trang chuẩn điều hành

Một bảng tính có hàng chục trang số liệu dày đặc khiến lãnh đạo không thể nắm tình hình trong 30 giây. Một **Dashboard KPI 1 trang** giúp trả lời ngay 3 câu hỏi cốt lõi trên duy nhất một khung màn hình: *Tình hình tổng thể đang thế nào? Xu hướng tăng hay giảm? Điểm nào tốt nhất và điểm nào cần xử lý ngay?*

### 11.2.1. Kiến trúc 3 tầng tách bạch (Best Practice doanh nghiệp)

Tuyệt đối không trộn lẫn dữ liệu gốc, bảng tính nháp và biểu đồ trên cùng một Sheet. Hãy tổ chức tệp Dashboard thành đúng **3 lớp**:

1. **Tầng 1 — Dữ liệu sạch (`Data_Clean`):** Bảng Excel Table hoặc kết quả xuất từ Power Query. Không đặt dòng tổng cộng hay ô gộp tại đây.
2. **Tầng 2 — Tầng Tính toán & Pivot (`Calc_Pivot`):** Đặt 3–4 bảng Pivot Table gọn gàng tách cách nhau tối thiểu 3–4 cột/dòng trống (tránh lỗi chồng lấn khi Pivot nở rộng lúc lọc!):
   - `Pivot_KPI`: Tính Tổng doanh thu, Tổng số đơn, Tỷ suất lợi nhuận TB.
   - `Pivot_Trend`: Doanh thu theo Tháng (dùng cho biểu đồ đường *Line Chart*).
   - `Pivot_Branch`: Doanh thu theo Chi nhánh xếp từ cao xuống thấp (dùng cho biểu đồ thanh *Bar/Column Chart*).
   - `Pivot_Category`: Cơ cấu tỷ trọng theo Nhóm hàng (dùng cho biểu đồ *Doughnut/Bar*).
3. **Tầng 3 — Giao diện điều hành (`Dashboard`):** Chỉ chứa 4 thành phần trực quan gọn gàng trong 1 màn hình `16:9`:
   - **Thanh tiêu đề + Bộ lọc tương tác** (trên cùng hoặc cột trái): Tiêu đề báo cáo, **Slicer** (lọc theo Chi nhánh / Nhóm hàng) và **Timeline** (thanh trượt thời gian theo Tháng/Quý, chỉ hoạt động khi cột Ngày ở định dạng Date chuẩn!).
   - **Hàng KPI Cards (3–4 thẻ chỉ số lớn):** Chèn hình chữ nhật bo góc (`Insert → Shapes`), chọn khung hình → bấm lên **Thanh công thức (`Formula Bar`)** → gõ dấu `=` rồi bấm trỏ vào ô tổng trong Sheet `Calc_Pivot` (ví dụ `=Calc_Pivot!B4`) → nhấn `Enter`. Khi bạn bấm lọc Slicer, con số trên thẻ KPI tự động nhảy theo tức thì!
   - **Khu vực Biểu đồ chính (2–3 PivotChart):** Cắt (`Ctrl + X`) các PivotChart từ Sheet `Calc_Pivot` dán sang `Dashboard`, ẩn toàn bộ các nút xám thừa trên biểu đồ (*PivotChart Analyze → Field Buttons → Hide All*) để giao diện sạch như phần mềm BI chuyên nghiệp.

### 11.2.2. Kết nối đồng bộ toàn bộ Dashboard bằng `Report Connections`

Lỗi phổ biến nhất của người mới dựng Dashboard là: bấm vào nút Slicer `Hà Nội`, chỉ thấy **1 biểu đồ thay đổi** còn 2 biểu đồ kia và các thẻ KPI vẫn đứng yên!

**Cách liên kết đồng bộ 100%:**
1. Nhấp chuột phải vào hộp **Slicer** (và làm tương tự với **Timeline**) → chọn **`Report Connections...`** (hoặc vào thẻ `Slicer → Report Connections`).
2. Tích chọn **TẤT CẢ các bảng Pivot Table** nằm trên Sheet `Calc_Pivot` (chỉ áp dụng được khi các Pivot Table dùng chung một nguồn dữ liệu sạch!) → nhấn **OK**.
3. **Tinh chỉnh thẩm mỹ Dashboard trong 1 phút:**
   - Vào thẻ **View** → **bỏ tích `Gridlines`** (tắt lưới ô Excel để nền Dashboard phẳng mịn).
   - Dùng tối đa **2–3 màu chủ đạo** nhất quán (ví dụ xanh đậm `#1E3A5F` cho dữ liệu chính, xanh nhạt `#0284C7` bổ trợ, cam `#F97316` cho cảnh báo hoặc mục tiêu).
   - Căn thẳng mép tất cả thẻ KPI và biểu đồ bằng `Shape Format → Align` (hoặc giữ phím **`Alt`** khi kéo cạnh biểu đồ để tự hít khít vào mép lưới ô Excel!).

---

## 11.3. Chuẩn hóa In ấn và Xuất PDF bảng tính chuyên nghiệp

Một trong những lỗi khiến nhân viên mới bị nhắc nhở nhiều nhất trong tuần đầu đi làm là in bảng Excel ra giấy nhưng **2 cột cuối cùng bị rơi lẻ loi sang trang thứ 2**, hoặc từ trang 2 trở đi **mất sạch dòng tiêu đề cột** khiến người đọc không biết cột số đó là gì.

### Bộ 5 thiết lập bắt buộc tại thẻ `Page Layout` trước khi in hoặc xuất PDF

| Thiết lập in ấn | Thao tác cụ thể trong Excel | Tác dụng thực tế |
| :--- | :--- | :--- |
| **1. Khoanh vùng in (`Print Area`)** | Bôi đen đúng khu vực báo cáo cần in → `Page Layout → Print Area → Set Print Area` | Tránh in lọt các bảng nháp hoặc ghi chú nằm bên ngoài vùng báo cáo. |
| **2. Lặp dòng tiêu đề mỗi trang (`Print Titles`)** | `Page Layout → Print Titles` → ô **Rows to repeat at top**: quét chọn dòng tiêu đề bảng (ví dụ `$1:$3`) → **OK** | Khi bảng dữ liệu dài 5 trang giấy, dòng tiêu đề cột tự động lặp lại ở đầu trang 2, 3, 4, 5! |
| **3. Co gọn vừa chiều ngang trang (`Scale to Fit`)** | `Page Layout → Scale to Fit`: chọn **Width = `1 page`**, **Height = `Automatic`** (với Dashboard 1 trang thì đặt cả Width và Height = `1 page`, Hướng giấy `Landscape`) | Chấm dứt 100% tình trạng rơi rớt 1–2 cột cuối sang trang phụ mà vẫn để bảng dài tự ngắt dòng đẹp theo chiều dọc. |
| **4. Kiểm soát đường ngắt trang (`Page Break Preview`)** | Chuyển sang thẻ **View → Page Break Preview** (hoặc nút góc dưới phải màn hình) | Nhìn thấy rõ đường viền xanh đánh số `Page 1`, `Page 2`... và kéo thả trực tiếp đường ngắt trang vào đúng ranh giới giữa các nhóm dữ liệu. |
| **5. Chân trang đánh số tự động (`Header & Footer`)** | `Insert → Header & Footer` → chèn `Trang &[Page] / &[Pages]` và ngày in `&[Date]` | Khi tập hồ sơ in ra bị rơi xáo trộn, người nhận vẫn dễ dàng kiểm tra đủ số trang và ngày cập nhật số liệu. |

> [!TIP]
> Trước khi nhấn `Print` hoặc `Save As PDF`, hãy luôn nhấn **`Ctrl + P`** để mở màn hình **Print Preview** kiểm tra lại toàn bộ số trang, cỡ chữ sau khi co tỷ lệ (tránh co nhỏ dưới 65% khiến chữ li ti khó đọc) và căn giữa bảng đẹp mắt bằng `Page Setup → Margins → Center on page: Horizontally`.

---

## 11.4. Nhận thức tự động hóa với Macro (`.xlsm`), Office Scripts và An toàn bảo mật

Khi một thao tác lặp lại không chỉ là biến đổi dữ liệu mà bao gồm cả việc tự động định dạng hàng chục Sheet, tách từng chi nhánh ra tệp PDF riêng hoặc gửi báo cáo theo quy trình, Excel cung cấp cơ chế **Macro (VBA)** và **Office Scripts (Excel on the Web / Power Automate)**.

### 11.4.1. Chọn đúng công cụ tự động hóa

| Tình huống công việc | Công cụ ưu tiên | Lý do lựa chọn |
| :--- | :--- | :--- |
| Nhập CSV, gộp nhiều tệp, làm sạch dữ liệu, Unpivot, nối bảng định kỳ | **Power Query** | Không cần viết mã, không chứa rủi ro bảo mật Macro, lưu dưới tệp `.xlsx` chuẩn được mọi bộ lọc email doanh nghiệp cho qua. |
| Lọc báo cáo động theo lựa chọn người dùng | **Pivot Table + Slicer** hoặc **Dynamic Arrays (`FILTER/SORT`)** | Nhanh, trực quan, dễ bảo trì cho cả nhóm. |
| Lặp chuỗi thao tác giao diện phức tạp (định dạng 20 Sheet, xuất 20 tệp PDF tự động theo tên chi nhánh) | **Record Macro (VBA)** trên Desktop hoặc **Office Scripts** trên Excel Web | Tự động hóa thao tác lặp ở mức ứng dụng, tiết kiệm hàng giờ thao tác tay. |

### 11.4.2. Phân biệt `.xlsx` và `.xlsm` & Cảnh báo an toàn Macro

- **Tệp `.xlsx` (Excel Workbook chuẩn):** Theo thiết kế bảo mật của Microsoft, tệp `.xlsx` **không thể chứa mã thực thi VBA Macro**. Đây là định dạng an toàn mặc định cho 95% công việc văn phòng.
- **Tệp `.xlsm` (Excel Macro-Enabled Workbook):** Cho phép lưu kèm mã lệnh VBA có khả năng đọc/ghi tệp trên ổ cứng, gọi lệnh hệ điều hành Windows hoặc kết nối mạng.

> [!CAUTION]
> **Rủi ro mã độc qua tệp `.xlsm` (Macro Malware):** Kẻ tấn công thường gửi email giả mạo *"Bảng lương mới.xlsm"* hoặc *"Hóa đơn quá hạn.xlsm"* kèm lời dụ *"Bấm Enable Content để xem đúng phông chữ"*. Ngay khi bạn bấm **Enable Content**, mã độc VBA chạy ngầm có thể đánh cắp mật khẩu hoặc mã hóa toàn bộ dữ liệu máy tính (*Ransomware*)!
> - **Nguyên tắc an toàn 3 bước:** (1) Tuyệt đối **không bấm Enable Content** trên tệp `.xlsm` nhận từ người lạ hoặc nguồn không xác thực; (2) Nếu đồng nghiệp tin cậy gửi tệp `.xlsm` công việc, hãy mở thẻ **Developer → Visual Basic (`Alt + F11`)** kiểm tra xem mã làm gì trước khi bật; (3) Mặc định Microsoft chặn Macro trên tệp tải từ Internet (*Mark of the Web*) — chỉ gỡ chặn khi có xác nhận từ bộ phận CNTT hoặc nguồn nội bộ rõ ràng.

---

## 11.5. Ứng dụng AI hỗ trợ Power Query, Dashboard KPI và đọc hiểu Macro (Khung CGSE)

Trợ lý AI cực kỳ hữu ích khi bạn cần thiết kế chỉ số KPI cho ngành mới, xử lý một bước Power Query khó hoặc đọc giải thích một đoạn mã VBA Macro trước khi chạy thử:

```text
[Context - Bối cảnh]: Tôi đang xây dựng Dashboard KPI 1 trang trên Excel cho phòng Kinh doanh bán lẻ gồm bảng dữ liệu đã Unpivot có các cột: Ngay, Chi_Nhanh, Nhom_Hang, Doanh_Thu, Gia_Von, So_Don.
[Goal - Mục tiêu]: Đề xuất 4 thẻ KPI trọng tâm nhất cần đặt ở hàng trên cùng và 3 loại biểu đồ tương ứng, kèm hướng dẫn ngắn cách tính Tỷ suất lợi nhuận gộp trong Pivot Table bằng Calculated Field để không bị sai khi cộng tổng.
[Source - Nguồn]: Chỉ sử dụng đúng 6 cột dữ liệu nêu trên (không gửi dữ liệu doanh số thật của công ty).
[Expectations - Kỳ vọng]: Trình bày gọn trong 1 bảng gồm: Tên KPI, Công thức tính, Cách hiển thị số, Loại biểu đồ gợi ý. Nêu rõ 1 sai lầm thường gặp khi tính trung bình tỷ suất % trên Pivot Table.
```

**Cách tự kiểm tra kết quả AI:**
1. **Kiểm chứng tỷ số trên Pivot Table:** Nếu tính `Tỷ suất lợi nhuận %` bằng cách lấy trung bình (`Average`) cột `%` của từng dòng đơn hàng nhỏ, kết quả sẽ **sai trọng số** so với `Tổng Lợi nhuận / Tổng Doanh thu`! Hãy kiểm tra công thức **Calculated Field** (`PivotTable Analyze → Fields, Items, & Sets → Calculated Field`: `=(Doanh_Thu - Gia_Von) / Doanh_Thu`) bằng máy tính bỏ túi trên 1 chi nhánh mẫu.
2. **Kiểm tra chéo sau Power Query:** Luôn đối chiếu `SUM(Doanh_Thu)` của bảng kết quả Power Query với tổng gốc của 1 tệp tháng bất kỳ để chắc chắn bước *Unpivot* hoặc *Merge Queries* không làm nhân đôi hay mất dòng dữ liệu.

---

## Tóm tắt trọng tâm bài học

- **Power Query (`Data → Get & Transform Data`):** Dùng **Combine Files from Folder** để gộp nhiều tệp cùng cấu trúc, **Unpivot Columns** để chuyển bảng ngang thành bảng dọc chuẩn phân tích, kiểm soát mọi bước qua **Applied Steps** và cập nhật toàn bộ chỉ với **`Refresh All` (`Ctrl + Alt + F5`)**.
- **Dashboard KPI 1 trang theo kiến trúc 3 tầng:** Tách riêng `Data_Clean` → `Calc_Pivot` → `Dashboard`; nối thẻ **KPI Cards** động bằng công thức `=`, đồng bộ toàn bộ biểu đồ qua **Slicer + Timeline + `Report Connections`**, tắt *Gridlines* và ẩn *Field Buttons*.
- **In ấn Excel chuyên nghiệp:** Thiết lập đủ **Print Area**, **Print Titles** (*Rows to repeat at top*), **Width = 1 page**, rà soát bằng **Page Break Preview** và **Print Preview (`Ctrl + P`)**.
- **An toàn tự động hóa:** Ưu tiên **Power Query** (lưu `.xlsx`) cho xử lý dữ liệu; chỉ dùng **`.xlsm`** khi thực sự cần Macro và tuyệt đối không bấm **Enable Content** trên tệp không rõ nguồn gốc.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Phòng kinh doanh gửi cho bạn bảng kế hoạch doanh thu gồm cột `Ten_Chi_Nhanh` và 12 cột ngang từ `Thang_01` đến `Thang_12`. Bạn muốn xoay 12 cột tháng này thành 2 cột dọc (`Thang` và `Doanh_Thu`) để đưa vào Pivot Table và vẽ biểu đồ xu hướng theo thời gian mà mỗi tháng sau chỉ cần bấm `Refresh`. Công cụ nào trong Power Query thực hiện việc này nhanh nhất?
- A. Dùng `Merge Queries`.
- B. Chọn cột `Ten_Chi_Nhanh` rồi chọn `Transform → Unpivot Columns → Unpivot Other Columns`.
- C. Dùng `Remove Duplicates` trên 12 cột tháng.
- D. Dùng `Split Column → By Delimiter`.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B.**

- **`Unpivot Other Columns`** giữ nguyên các cột định danh (`Ten_Chi_Nhanh`) và tự động xoay toàn bộ các cột tháng còn lại thành hai cột chuẩn dọc (`Attribute` và `Value`), kể cả khi tương lai bạn bổ sung thêm cột `Thang_13` thì bước này vẫn tự nhận diện và xoay tiếp mà không bị lỗi.
</details>

### Câu 2: Trên trang Dashboard Excel có 3 PivotChart được tạo từ 3 Pivot Table dùng chung một bảng dữ liệu nguồn. Khi bạn bấm lọc một chi nhánh trên hộp Slicer, chỉ có PivotChart số 1 thay đổi còn 2 biểu đồ kia giữ nguyên. Cách khắc phục chuẩn xác là gì?
- A. Xóa 2 biểu đồ kia và tạo thêm 2 hộp Slicer giống hệt nhau đặt cạnh nhau.
- B. Nhấp chuột phải vào hộp Slicer → chọn **`Report Connections...`** → tích chọn đầy đủ cả 3 Pivot Table rồi nhấn `OK`.
- C. Chuyển 2 biểu đồ kia sang chế độ in ngang `Landscape`.
- D. Lưu tệp sang định dạng `.xlsm` rồi mở lại.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B.**

- Mặc định một Slicer chỉ gắn với đúng bảng Pivot Table nơi bạn khởi tạo nó. Mở **`Report Connections...`** và tích chọn toàn bộ các Pivot Table dùng chung nguồn dữ liệu sẽ biến Slicer thành bộ điều khiển trung tâm đồng bộ cả trang Dashboard.
</details>

### Câu 3: Bạn nhận được một email từ địa chỉ lạ có đính kèm tệp `Bang_Doi_Soat_Cong_No.xlsm`, mở ra thấy thanh cảnh báo màu vàng ghi *"Macros have been disabled"* kèm nút `Enable Content` và nội dung trong bảng yêu cầu bạn bấm nút đó để hiện số liệu. Hành động an toàn nhất là gì?
- A. Bấm ngay `Enable Content` vì tệp mở được bằng Excel là đã được kiểm duyệt.
- B. Đổi tên tệp từ `.xlsm` sang `.xlsx` trong File Explorer rồi mở lại.
- C. **Tuyệt đối không bấm `Enable Content`**, đóng tệp và xác minh qua kênh riêng với người gửi hoặc chuyển bộ phận CNTT kiểm tra vì `.xlsm` có thể chứa mã độc VBA thực thi ngay khi bật Macro.
- D. Bấm `Data → Refresh All` để vượt qua cảnh báo.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C.**

- Các chiến dịch tấn công giả mạo (*Phishing*) rất hay lợi dụng tệp **`.xlsm`** để đánh lừa người dùng bấm `Enable Content` kích hoạt mã độc. Tuyệt đối không bật Macro từ nguồn chưa xác thực rõ ràng.
</details>
