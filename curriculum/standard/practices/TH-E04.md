---
id: TH-E04
chapterId: ch1
lessonId: ch1-11
title: "Gộp dữ liệu Power Query, dựng Dashboard KPI 1 trang và chuẩn hóa in ấn"
software: "Excel"
status: published
estimatedMinutes: 55
difficulty: "Khá"
relatedLessons: ["ch1-07", "ch1-11"]
type: practice
---

# Thực hành TH-E04: Gộp dữ liệu Power Query, dựng Dashboard KPI 1 trang và chuẩn hóa in ấn

**Thời lượng:** 55 phút | **Công cụ:** Microsoft Excel (Power Query & Pivot) | **Bài học liên quan:** Bài 07, Bài 11

---

## Bối cảnh ứng dụng thực tế

Ban Giám đốc chuỗi **Phân phối Thiết bị Công nghệ Việt Nam** yêu cầu bạn thiết lập một hệ thống báo cáo kinh doanh tự động theo chu kỳ tháng. Hiện tại, mỗi cuối tháng bộ phận kế toán gửi về một tệp `.csv` riêng biệt (`2026_01.csv`, `2026_02.csv`, `2026_03.csv`), đồng thời phòng Kế hoạch lại gửi bảng mục tiêu doanh thu theo dạng **ma trận ngang** (`Cột T1`, `Cột T2`, `Cột T3`). Thay vì copy-paste thủ công, bạn phải dựng đường ống **Power Query** (*Combine Files* + *Unpivot*), xây dựng **Dashboard KPI 1 trang** nối đồng bộ bằng **Slicer + Timeline + `Report Connections`**, chuẩn hóa in ấn **Print Titles** và chứng minh khả năng cập nhật 1 cú bấm **`Refresh All`** khi có tệp Tháng 4 mới đổ vào thư mục!

---

## Mục tiêu thực hành

1. Tự động gộp nhiều tệp `.csv` từ một thư mục bằng **Power Query (`Combine Files from Folder`)** và xoay bảng kế hoạch ngang thành dọc bằng **`Unpivot Other Columns`**.
2. Kiểm chứng quy trình **1-click `Refresh All` (`Ctrl + Alt + F5`)** khi thả thêm tệp tháng mới (`2026_04.csv`) vào thư mục nguồn.
3. Xây dựng **Dashboard KPI 1 trang** theo kiến trúc 3 tầng (`Data_Clean` → `Calc_Pivot` → `Dashboard`) với 3 **KPI Cards** động, 3 **PivotCharts**, **Slicer**, **Timeline** và **`Report Connections`** đồng bộ 100%.
4. Thiết lập chuẩn in ấn **Print Area**, **Print Titles** (*Rows to repeat at top*), **Scale to Fit** và hoàn thành bảng kiểm nhận thức an toàn **Macro (`.xlsm` vs `.xlsx`)**.

---

## Dữ liệu & Chuẩn bị đầu vào

Tạo thư mục `TH-E04_DuLieuThang` trên máy tính và lưu **3 tệp CSV mã hóa UTF-8** sau đây (dùng Notepad chọn *Encoding: UTF-8*, hoặc tạo trong Excel rồi `Save As → CSV UTF-8`):

### Tệp 1: `2026_01.csv`
```csv
Ngay,Chi_Nhanh,Nhom_Hang,Doanh_Thu_Tr,Gia_Von_Tr,So_Don
2026-01-10,Hà Nội,Máy tính,180,135,12
2026-01-15,TP. Hồ Chí Minh,Máy tính,240,175,16
2026-01-18,Đà Nẵng,Thiết bị mạng,110,80,10
2026-01-24,Cần Thơ,Phụ kiện,70,48,14
```

### Tệp 2: `2026_02.csv`
```csv
Ngay,Chi_Nhanh,Nhom_Hang,Doanh_Thu_Tr,Gia_Von_Tr,So_Don
2026-02-08,Hà Nội,Thiết bị mạng,150,110,11
2026-02-14,TP. Hồ Chí Minh,Phụ kiện,130,88,20
2026-02-19,Đà Nẵng,Máy tính,165,122,10
2026-02-25,Cần Thơ,Thiết bị mạng,95,68,9
```

### Tệp 3: `2026_03.csv`
```csv
Ngay,Chi_Nhanh,Nhom_Hang,Doanh_Thu_Tr,Gia_Von_Tr,So_Don
2026-03-06,Hà Nội,Máy tính,220,162,15
2026-03-12,TP. Hồ Chí Minh,Máy tính,290,210,19
2026-03-20,Đà Nẵng,Phụ kiện,105,72,18
2026-03-27,Cần Thơ,Máy tính,145,108,10
```

### Tệp 4 (Dùng để kiểm thử `Refresh All` ở Bước 4 — CHƯA thả vào thư mục ngay lúc đầu!): `2026_04.csv`
```csv
Ngay,Chi_Nhanh,Nhom_Hang,Doanh_Thu_Tr,Gia_Von_Tr,So_Don
2026-04-09,Hà Nội,Máy tính,210,154,14
2026-04-16,TP. Hồ Chí Minh,Thiết bị mạng,190,136,15
```

### Bảng Kế hoạch ngang (Đặt trên Sheet `KeHoach_Ngang` của tệp Excel kết quả để thực hành `Unpivot`)

| `Chi_Nhanh` | `T1_2026` | `T2_2026` | `T3_2026` |
| :--- | ---: | ---: | ---: |
| Hà Nội | 175 | 160 | 210 |
| TP. Hồ Chí Minh | 230 | 150 | 280 |
| Đà Nẵng | 115 | 160 | 110 |
| Cần Thơ | 75 | 90 | 140 |

---

## Hướng dẫn thực hiện từng bước

### Bước 1: Tự động gộp 3 tệp tháng bằng Power Query (`Combine Files from Folder`)
1. Mở tệp Excel mới (lưu tên `CSE122_C1_TH-E04_MSSV_HoTen.xlsx` ở thư mục **BÊN NGOÀI** `TH-E04_DuLieuThang` để không bị Power Query đọc ngược!).
2. Vào thẻ **Data → Get Data → From File → From Folder** → chọn thư mục `TH-E04_DuLieuThang` → nhấn **Open**.
3. Trong hộp thoại xem trước danh sách 3 tệp, nhấn **Combine → Combine & Transform Data** → kiểm tra `File Origin: 65001: Unicode (UTF-8)` và `Delimiter: Comma` → nhấn **OK**.
4. Trong cửa sổ **Power Query Editor**:
   - Đổi tên Query thành `Data_Clean`.
   - Kiểm tra kiểu dữ liệu từng cột: `Ngay` kiểu **Date**, `Doanh_Thu_Tr`, `Gia_Von_Tr`, `So_Don` kiểu **Whole Number**.
   - Vào **Add Column → Custom Column** đặt tên **`Loi_Nhuan_Tr`** với công thức `=[Doanh_Thu_Tr] - [Gia_Von_Tr]`, đổi kiểu cột mới sang **Whole Number**.
   - Nhấn **Home → Close & Load → Close & Load To... → Table (New Worksheet)**. Đổi tên Sheet vừa tạo thành **`Data_Clean`**.
5. Đối chiếu nhanh kết quả Quý 1 (12 dòng): Tổng Doanh thu = **`1,900`** triệu, Tổng Lợi nhuận = **`522`** triệu (`27.5%`), Tổng Số đơn = **`164`**.

### Bước 2: Xoay bảng Kế hoạch ngang thành dọc bằng Power Query (`Unpivot`)
1. Tạo Sheet `KeHoach_Ngang` nhập bảng kế hoạch 4 chi nhánh × 3 tháng ở trên, nhấn `Ctrl + T` đặt tên là `tblKeHoachNgang`.
2. Đặt chuột vào bảng → **Data → From Table/Range** để mở Power Query Editor.
3. Chọn cột **`Chi_Nhanh`** → vào thẻ **Transform → Unpivot Columns → Unpivot Other Columns**.
4. Đổi tên cột `Attribute` thành **`Thang`**, cột `Value` thành **`Muc_Tieu_Tr`** (kiểu số nguyên).
5. Nhấn **Close & Load** → đổi tên Sheet mới thành **`KeHoach_Unpivot`** (gồm đúng 12 dòng chuẩn phân tích dọc!).

### Bước 3: Dựng tầng Tính toán (`Calc_Pivot`) và Dashboard KPI 1 trang (`Dashboard`)
1. Từ bảng `Data_Clean`, tạo 3 bảng Pivot Table đặt trên cùng 1 Sheet tên **`Calc_Pivot`** (cách nhau tối thiểu 4 cột để không chồng lấn):
   - **`Pivot_KPI` (tại `A3`):** Vùng `Values` gồm `Sum of Doanh_Thu_Tr`, `Sum of Loi_Nhuan_Tr`, `Sum of So_Don` và thêm 1 **Calculated Field** tên `Ty_Suat_LN` (`=Loi_Nhuan_Tr / Doanh_Thu_Tr`, định dạng `0.0%`).
   - **`Pivot_Branch` (tại `F3`):** `Rows = Chi_Nhanh`, `Values = Sum of Doanh_Thu_Tr`, sắp xếp giảm dần theo doanh thu → chèn **Clustered Bar PivotChart**.
   - **`Pivot_Trend` (tại `J3`):** `Rows = Ngay` (nhóm theo *Months*), `Values = Sum of Doanh_Thu_Tr` & `Sum of Loi_Nhuan_Tr` → chèn **Line with Markers PivotChart**.
2. Tạo Sheet **`Dashboard`** (kéo lên vị trí đầu tiên bên trái), vào **View → bỏ tích `Gridlines`**:
   - Dựng dải tiêu đề đầu trang: **`DASHBOARD KPI KINH DOANH — TỰ ĐỘNG HÓA POWER QUERY (2026)`**.
   - Vẽ **3 KPI Cards** bằng `Insert → Shapes` (chữ nhật bo góc) và liên kết động trên **Formula Bar** tới các ô giá trị của `Pivot_KPI`: (1) *Tổng Doanh thu (triệu VNĐ)*, (2) *Lợi nhuận gộp & Tỷ suất %*, (3) *Tổng số đơn hàng*.
   - Cắt (`Ctrl + X`) 2 PivotChart từ `Calc_Pivot` dán sang `Dashboard`, chọn **PivotChart Analyze → Field Buttons → Hide All**, bật *Data Labels* rõ nét và căn mép thẳng hàng.
   - Chèn bộ lọc tương tác từ `Pivot_KPI`: **Insert Slicer** cho **`Chi_Nhanh`** và **`Nhom_Hang`**, đồng thời **Insert Timeline** cho cột **`Ngay`**. Cắt dán cả Slicer và Timeline đặt gọn ở cột trái của `Dashboard`.
   - **BẮT BUỘC — Kết nối đồng bộ:** Nhấp chuột phải vào **từng Slicer và Timeline** → chọn **`Report Connections...`** → tích chọn **CẢ 3 bảng Pivot** (`Pivot_KPI`, `Pivot_Branch`, `Pivot_Trend`) → **OK**!

### Bước 4: Kiểm thử 1-click `Refresh All`, Thiết lập In ấn & Kiểm toán an toàn Macro
1. **Kiểm thử tự động hóa 1 cú bấm:** Copy tệp `2026_04.csv` thả vào thư mục `TH-E04_DuLieuThang` → quay lại Excel nhấn **`Data → Refresh All` (`Ctrl + Alt + F5`)**. Quan sát toàn bộ `Dashboard` lập tức cập nhật thêm Tháng 4:
   - Tổng Doanh thu nhảy từ `1,900` → **`2,300`** triệu VNĐ;
   - Lợi nhuận gộp nhảy từ `522` → **`632`** triệu VNĐ (`27.5%`);
   - Tổng số đơn nhảy từ `164` → **`193`** đơn; biểu đồ đường tự mọc thêm điểm **Tháng 4**!
2. **Thiết lập In ấn chuyên nghiệp:**
   - Trên Sheet `Dashboard`: chọn `Page Layout → Orientation → Landscape`, đặt `Print Area` phủ gọn khung Dashboard, chọn `Scale to Fit`: **Width = `1 page`**, **Height = `1 page`**, kiểm tra qua `Ctrl + P`.
   - Trên Sheet `Data_Clean`: chọn `Page Layout → Print Titles` → `Rows to repeat at top: $1:$1`, chọn `Width = 1 page`, `Height = Automatic`, thêm Footer `Trang &[Page] / &[Pages]`.
3. **Nhận thức an toàn Macro (`.xlsm`):** Tạo thêm một khung ghi chú nhỏ ở góc cuối Sheet `Calc_Pivot` nêu rõ: (a) Vì sao tệp Dashboard này lưu dạng **`.xlsx`** an toàn thay vì `.xlsm`; (b) Khi nhận tệp `.xlsm` lạ qua email đòi bấm *Enable Content*, cần xử lý như thế nào?

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

- **Gói nộp bài nén `.zip`:** `CSE122_C1_TH-E04_MSSV_HoTen.zip` gồm tệp Excel `CSE122_C1_TH-E04_MSSV_HoTen.xlsx` (định dạng `.xlsx` sạch, không chứa Macro) và thư mục nguồn `TH-E04_DuLieuThang` (đủ 4 tệp CSV).

| STT | Hạng mục đánh giá nghiệm thu | Yêu cầu kỹ thuật kiểm tra | Điểm tối đa |
| :---: | :--- | :--- | :---: |
| **1** | Đường ống Power Query (`Combine Files` + `Unpivot`) | Gộp đúng thư mục CSV, thêm cột `Loi_Nhuan_Tr`, xoay bảng kế hoạch ngang sang 12 dòng dọc chuẩn trong `KeHoach_Unpivot` | **2.5 điểm** |
| **2** | Kiểm chứng 1-click `Refresh All` | Sau khi thêm `2026_04.csv` và bấm `Refresh All`, số liệu cập nhật chính xác (`2,300` tr doanh thu, `632` tr lợi nhuận, `193` đơn) | **2.0 điểm** |
| **3** | Dashboard KPI 1 trang & `Report Connections` | Kiến trúc 3 tầng sạch, 3 KPI Cards động, 2+ PivotCharts ẩn Field Buttons, tắt Gridlines, Slicer + Timeline điều khiển đồng bộ cả 3 Pivot | **3.5 điểm** |
| **4** | Chuẩn hóa in ấn `Print Titles` & An toàn Macro `.xlsm` | `Dashboard` vừa khít 1 trang ngang, `Data_Clean` bật `Print Titles` lặp dòng tiêu đề, lưu `.xlsx` và hoàn thành đúng ghi chú an toàn Macro | **2.0 điểm** |
| **Tổng** | **Điểm hoàn thành bài thực hành TH-E04** | **Đạt yêu cầu từ 8.0/10 điểm** | **10.0 điểm** |

---

## Thử thách nâng cao

1. **Nối bảng Thực tế với Kế hoạch (`Merge Queries`):** Tạo cột `Thang` (dạng `T1_2026`..) trong `Data_Clean`, dùng Power Query **Group By** tính tổng doanh thu theo `Chi_Nhanh + Thang` rồi **Merge Queries** với `KeHoach_Unpivot` để tính ngay `% Hoàn thành kế hoạch` tự động!
2. **Xuất Dashboard sang PDF 1 trang chuẩn trình chiếu:** Dùng `File → Save As → PDF` (chọn *Active sheet*) để kiểm tra bản xuất PDF của Sheet `Dashboard` gọn đẹp không bị cắt viền.
