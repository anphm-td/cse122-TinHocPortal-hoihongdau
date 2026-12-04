---
id: TH-E02
chapterId: ch1
lessonId: ch1-07
title: "Phân tích dữ liệu khảo sát với VLOOKUP và Pivot Table"
software: "Excel"
status: published
estimatedMinutes: 50
difficulty: "Trung bình – Khá"
relatedLessons: ["ch1-06", "ch1-07"]
type: practice
oceanLayer: "TẦNG 1 • MẶT TRỜI"
depth: "175m"
---

# Thực hành TH-E02: Phân tích dữ liệu khảo sát với VLOOKUP và Pivot Table

⏱️ **Thời lượng:** 50 phút | 🌊 **Độ sâu nhiệm vụ:** 175m | 🛠️ **Công cụ:** Excel | 🔗 **Bài học liên quan:** Bài 06, Bài 07

---

## Bối cảnh nhiệm vụ đại dương

Ở độ sâu **175m**, Trung tâm Điều hành Dữ liệu Biển TinHocPortal tiếp nhận nhật ký của **16 đợt quan trắc thực địa và cung cấp gói dữ liệu hải dương** cho các dự án đối tác. Hiện tại bảng nhật ký giao dịch chỉ mới ghi nhận mã chuyến (như `NT-Q1-01`, `PQ-Q2-04`), số mẫu thu thập, nhiệt độ và độ mặn đo được, còn thiếu Tên trạm biển, Vùng sinh thái và Đơn giá khai thác dữ liệu nằm ở bảng danh mục riêng. Nhiệm vụ của bạn là dùng **`VLOOKUP`** kết hợp xử lý chuỗi để tự động hoàn thiện bảng dữ liệu, tính thành tiền doanh thu dịch vụ quan trắc, sau đó dùng **`Pivot Table`** và **Biểu đồ kết hợp (`Combo Chart`)** dựng báo cáo phân tích đa chiều!

---

## Mục tiêu thực hành

1. Kết hợp hàm cắt chuỗi **`LEFT`** với **`VLOOKUP`** (và bọc bẫy lỗi **`IFERROR`**) để tự động tra cứu Tên trạm biển, Vùng biển và Đơn giá gói dữ liệu từ bảng danh mục phụ.
2. Áp dụng hàm `IF` tính phụ phí lặn sâu và thành tiền doanh thu khai thác dữ liệu quan trắc chuẩn xác.
3. Xây dựng **Pivot Table** tổng hợp đồng thời Tổng doanh thu (`Sum`), Tổng số mẫu (`Sum`), Nhiệt độ trung bình (`Average`) và Độ mặn trung bình (`Average`) theo từng Trạm biển và Quý kèm bộ lọc **Slicer**.
4. Thiết kế **Biểu đồ kết hợp (`Combo Chart` có trục tung phụ `Secondary Axis`)** trực quan hóa tương quan giữa Doanh thu quan trắc và Nhiệt độ nước biển trung bình.

---

## Dữ liệu & Chuẩn bị đầu vào

Mở một tệp **Microsoft Excel** mới và tạo **2 Sheet** theo đúng dữ liệu chuẩn dưới đây:

### Sheet 1: Đặt tên là `DanhMuc_Tram` (Bảng phụ để tra cứu — đặt từ ô `A1:D6`)

| `Ma_Tram` *(Cột A)* | `Ten_Tram_Bien` *(Cột B)* | `Khu_Vuc` *(Cột C)* | `Don_Gia_Mau` *(Cột D - VNĐ/mẫu)* |
| :---: | :--- | :--- | ---: |
| `NT` | Trạm Vịnh Nha Trang | Nam Trung Bộ | 450000 |
| `CD` | Trạm Quần đảo Côn Đảo | Đông Nam Bộ | 600000 |
| `PQ` | Trạm Nam Phú Quốc | Vịnh Thái Lan | 520000 |
| `CLC` | Trạm Cù Lao Chàm | Trung Trung Bộ | 480000 |
| `LY` | Trạm Đảo Lý Sơn | Bắc Trung Bộ & Duyên hải | 500000 |

### Sheet 2: Đặt tên là `NhatKy_KhaoSat` (Bảng dữ liệu chính — đặt tiêu đề tại dòng `1`, dữ liệu từ dòng `2` đến `17`)

*(Ghi chú cấu trúc `Ma_Chuyen`: các ký tự trước dấu gạch ngang `-` đầu tiên hoặc 2 ký tự đầu đại diện cho mã trạm; để đồng bộ dễ tra cứu, ta quy ước 2 ký tự đầu: `CL` thay cho `CLC` ở bảng trên hoặc sửa mã `CLC` ở bảng trên thành **`CL`**! Hãy thống nhất đặt mã Cù Lao Chàm ở ô `A5` của Sheet `DanhMuc_Tram` là **`CL`** để mọi mã trạm đều chuẩn đúng **2 ký tự đầu**).*

*(Cập nhật chuẩn ô `A5` Sheet `DanhMuc_Tram` = **`CL`**).*

| `Ma_Chuyen` *(A)* | `Quy` *(B)* | `Do_Sau_m` *(C)* | `Nhiet_Do_C` *(D)* | `Do_Man_psu` *(E)* | `So_Mau` *(F)* | `Ten_Tram` *(G)* | `Don_Gia` *(H)* | `Phu_Phi_Sau` *(I)* | `Doanh_Thu` *(J)* |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- | ---: | ---: | ---: |
| `NT-01` | Quý 1 | 25 | 26.8 | 33.4 | 18 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `CD-02` | Quý 1 | 140 | 22.5 | 34.6 | 24 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `PQ-03` | Quý 1 | 40 | 28.2 | 32.8 | 15 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `CL-04` | Quý 1 | 115 | 24.1 | 34.1 | 20 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `NT-05` | Quý 2 | 60 | 27.9 | 33.8 | 22 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `LY-06` | Quý 2 | 160 | 21.8 | 34.8 | 25 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `CD-07` | Quý 2 | 185 | 20.9 | 34.9 | 30 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `PQ-08` | Quý 2 | 55 | 29.1 | 33.0 | 19 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `CL-09` | Quý 3 | 90 | 25.4 | 33.9 | 21 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `NT-10` | Quý 3 | 150 | 22.2 | 34.5 | 28 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `LY-11` | Quý 3 | 75 | 26.0 | 34.0 | 16 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `CD-12` | Quý 3 | 195 | 20.4 | 35.1 | 32 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `PQ-13` | Quý 4 | 120 | 24.6 | 33.7 | 23 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `NT-14` | Quý 4 | 35 | 25.8 | 33.2 | 20 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `CL-15` | Quý 4 | 170 | 21.5 | 34.7 | 26 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `LY-16` | Quý 4 | 130 | 23.1 | 34.4 | 22 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |

---

## Hướng dẫn thực hiện từng bước

### Bước 1: Tra cứu Tên trạm & Đơn giá liên Sheet bằng `VLOOKUP` + `LEFT` + `IFERROR`
1. Tại Sheet `NhatKy_KhaoSat`, đặt con trỏ vào ô **`G2`** (`Ten_Tram`):
   - Mã chuyến tại `A2` là `"NT-01"`, ta dùng `LEFT(A2, 2)` để tách lấy `"NT"` đem dò sang vùng `DanhMuc_Tram!$A$2:$D$6`, lấy cột số `2` (`Ten_Tram_Bien`) với kiểu dò chính xác `0`:
   ```excel
   =IFERROR(VLOOKUP(LEFT(A2, 2), DanhMuc_Tram!$A$2:$D$6, 2, 0), "Trạm chưa đăng ký")
   ```
2. Tại ô **`H2`** (`Don_Gia`), tương tự lấy cột số `4` (`Don_Gia_Mau`):
   ```excel
   =IFERROR(VLOOKUP(LEFT(A2, 2), DanhMuc_Tram!$A$2:$D$6, 4, 0), 0)
   ```
3. Kéo sao chép công thức của cả `G2` và `H2` xuống đến dòng `17`!

> [!WARNING]
> Khi quét chuột sang Sheet `DanhMuc_Tram` để chọn vùng `A2:D6`, hãy **nhấn phím `F4` ngay lập tức** trước khi gõ dấu phẩy `,` tiếp theo! Nếu bạn quay về Sheet chính trước rồi mới nhấn `F4`, đôi khi địa chỉ không khóa trọn vẹn cả hai đầu `$A$2:$D$6`.

### Bước 2: Tính Phụ phí lặn sâu & Tổng Doanh thu dịch vụ dữ liệu
1. **Cột `Phu_Phi_Sau` (Ô `I2`):** Quy định của Trạm Hải dương học:
   - Nếu `Do_Sau_m` (`C2`) từ **`150m` trở lên**, phụ phí thiết bị chịu áp lực cao là **`1500000`** VNĐ.
   - Nếu `Do_Sau_m` từ **`100m` đến dưới `150m`**, phụ phí là **`800000`** VNĐ.
   - Dưới `100m` thì phụ phí bằng **`0`**.
   - Nhập công thức tại ô **`I2`**:
     ```excel
     =IF(C2>=150, 1500000, IF(C2>=100, 800000, 0))
     ```
2. **Cột `Doanh_Thu` (Ô `J2`):** Bằng `Số mẫu * Đơn giá + Phụ phí lặn sâu`:
   ```excel
   =F2*H2 + I2
   ```
3. Kéo công thức `I2:J2` xuống dòng `17`. Định dạng các cột tiền tệ `H2:J17` theo kiểu Number có dấu phân cách hàng nghìn (`#,##0`), đồng thời dùng `Conditional Formatting → Color Scales` phủ thang màu Xanh – Trắng cho cột `Nhiet_Do_C` (`D2:D17`) để thấy ngay quy luật nước càng sâu nhiệt độ càng lạnh!

### Bước 3: Tổng hợp Báo cáo đa chiều trên Sheet mới bằng Pivot Table & Slicer
1. Đặt con trỏ vào **1 ô bất kỳ** trong bảng `NhatKy_KhaoSat` (`A1:J17` — không tạo dòng tổng cộng dính sát dòng 18 trước khi làm Pivot!) → vào thẻ **Insert** → nhấn **PivotTable** → chọn **New Worksheet** → nhấn **OK**. Đổi tên Sheet mới tạo thành **`BaoCao_Pivot`**.
2. Trong khung **PivotTable Fields** bên phải, thực hiện kéo thả để tạo **Bảng Phân Tích Tổng Hợp 1**:
   - Kéo **`Ten_Tram`** thả vào vùng **`Rows`**.
   - Kéo **`So_Mau`** vào **`Values`** (giữ nguyên `Sum of So_Mau`, đổi tên hiển thị gọn thành `Tổng số mẫu`).
   - Kéo **`Doanh_Thu`** vào **`Values`** (`Sum of Doanh_Thu` → vào `Value Field Settings → Number Format` chọn `#,##0`, đặt tên hiển thị `Tổng doanh thu (VNĐ)`).
   - Kéo **`Nhiet_Do_C`** vào **`Values`** → nhấp vào trường vừa thả chọn **Value Field Settings...** → đổi từ *Sum* sang **`Average`** → vào `Number Format` lấy `1` chữ số lẻ (`0.0`) → đặt tên là `Nhiệt độ TB (°C)`.
   - Kéo **`Do_Man_psu`** vào **`Values`** → tương tự đổi sang **`Average`** lấy `2` chữ số lẻ (`0.00`) → đặt tên là `Độ mặn TB (psu)`.
3. **Tạo thêm Bảng Pivot Chéo thứ 2 (Doanh thu theo Trạm × Quý):**
   - Quay lại Sheet `NhatKy_KhaoSat`, chọn `Insert → PivotTable → Existing Worksheet`, chọn vị trí ô **`A12`** trên Sheet `BaoCao_Pivot` → **OK**.
   - Kéo `Ten_Tram` vào **`Rows`**, kéo `Quy` vào **`Columns`**, và kéo `Doanh_Thu` vào **`Values`**!
4. **Gắn bộ lọc tương tác Slicer:** Nhấp vào Bảng Pivot 1 → thẻ **PivotTable Analyze** → **Insert Slicer** → tích chọn **`Quy`** → **OK**. Đặt hộp nút bấm Slicer gọn gàng bên phải bảng báo cáo!

### Bước 4: Vẽ Biểu đồ Kết hợp (`Combo Chart`) có Trục phụ (`Secondary Axis`)
1. Để vẽ biểu đồ Combo linh hoạt nhất, hãy copy giá trị 3 cột từ Bảng Pivot 1 gồm `Ten_Tram`, `Tổng doanh thu (VNĐ)` và `Nhiệt độ TB (°C)` dán nhẹ sang vùng trống `G2:I7` (hoặc chọn trực tiếp và vào `Insert → Combo Chart`):
2. Bôi đen vùng dữ liệu 5 trạm gồm **Tên trạm**, **Tổng doanh thu** và **Nhiệt độ TB** → vào thẻ **Insert** → nhóm **Charts** → nhấn biểu tượng **Insert Combo Chart** → chọn **`Create Custom Combo Chart...`**:
   - Chuỗi `Tổng doanh thu (VNĐ)`: chọn kiểu **`Clustered Column`** (Cột đứng), không tích trục phụ.
   - Chuỗi `Nhiệt độ TB (°C)`: chọn kiểu **`Line with Markers`** (Đường có điểm đánh dấu) và **TÍCH CHỌN ô `Secondary Axis` (Trục tung phụ bên phải)** → nhấn **OK**!
3. Tinh chỉnh biểu đồ chuẩn chuyên gia:
   - Sửa tiêu đề biểu đồ thành: **`PHÂN TÍCH DOANH THU QUAN TRẮC & NHIỆT ĐỘ TRUNG BÌNH THEO TRẠM BIỂN (2026)`**.
   - Nhấn dấu **`+`** bật **Data Labels** và **Axis Titles** (trục trái ghi `VNĐ`, trục phải ghi `°C`). Tô cột màu xanh đại dương `#0EA5E9` và đường nhiệt độ màu cam sáng `#F97316` tương phản nổi bật!

> [!TIP]
> Hãy bấm thử lần lượt vào nút `Quý 1`, `Quý 2` trên hộp **Slicer** ở Sheet `BaoCao_Pivot`: bạn sẽ thấy các con số trên bảng Pivot lập tức lọc động theo quý cực kỳ mượt mà. Muốn xem lại cả 4 quý, chỉ cần nhấn biểu tượng cái phễu có dấu `x` đỏ (*Clear Filter*) ở góc trên hộp Slicer!

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

- **Tên file nộp:** `CSE122_C1_TH-E02_MSSV_HoTen.xlsx` *(gồm đầy đủ 3 Sheet: `DanhMuc_Tram`, `NhatKy_KhaoSat`, `BaoCao_Pivot`)*

| STT | Hạng mục đánh giá nghiệm thu | Yêu cầu kỹ thuật kiểm tra | Điểm tối đa |
| :---: | :--- | :--- | :---: |
| **1** | Hàm tra cứu `VLOOKUP` + `LEFT` + `IFERROR` | Khóa đúng địa chỉ bảng phụ `$A$2:$D$6`, tra chính xác Tên trạm & Đơn giá cho toàn bộ 16 chuyến | **25 điểm** |
| **2** | Tính Phụ phí lặn sâu & Doanh thu | Công thức `IF` phân 3 bậc độ sâu đúng logic, định dạng tiền tệ `#,##0` và `Color Scales` rõ ràng | **20 điểm** |
| **3** | Báo cáo `Pivot Table` & `Slicer` | Đổi đúng phép `Average` cho Nhiệt độ & Độ mặn (không để nhầm `Sum`), có bảng chéo theo Quý và Slicer hoạt động tốt | **30 điểm** |
| **4** | Biểu đồ `Combo Chart` 2 trục tung | Kết hợp Cột (Doanh thu) + Đường (Nhiệt độ) có bật `Secondary Axis`, đầy đủ tiêu đề và nhãn số liệu | **25 điểm** |
| **Tổng** | **Điểm hoàn thành nhiệm vụ TH-E02** | **Đạt yêu cầu qua trạm từ 80/100 điểm** | **100 điểm** |

---

## Thử thách lặn sâu hơn (Nâng cao)

1. **Liên kết 1 Slicer điều khiển đồng thời cả 2 bảng Pivot (`Report Connections`):** Nhấp chuột phải vào hộp Slicer `Quy` → chọn **`Report Connections...`** → tích chọn cả `PivotTable1` lẫn `PivotTable2` để chỉ cần bấm 1 nút lọc là cả 2 bảng báo cáo cùng nhảy số đồng bộ!
2. **Hiển thị Tỷ trọng đóng góp `%` doanh thu ngay trong Pivot Table:** Kéo trường `Doanh_Thu` thả thêm **lần thứ hai** vào vùng `Values` của Bảng Pivot 1 → nhấp chuột phải vào cột mới đó chọn **`Show Values As → % of Grand Total`** để thấy ngay mỗi trạm biển đóng góp bao nhiêu phần trăm tổng nguồn thu.
