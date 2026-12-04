---
id: TH-E02
chapterId: ch1
lessonId: ch1-07
title: "Phân tích doanh thu với VLOOKUP và Pivot Table"
software: "Excel"
status: published
estimatedMinutes: 50
difficulty: "Trung bình – Khá"
relatedLessons: ["ch1-06", "ch1-07"]
type: practice
---

# Thực hành TH-E02: Phân tích doanh thu với VLOOKUP và Pivot Table

⏱️ **Thời lượng:** 50 phút | 🛠️ **Công cụ:** Excel | 🔗 **Bài học liên quan:** Bài 06, Bài 07

---

## Bối cảnh ứng dụng thực tế

Phòng Phân tích Kinh doanh của một chuỗi **bán lẻ thiết bị công nghệ** (laptop, máy tính bảng, phụ kiện) nhận bảng nhật ký của **16 giao dịch bán sỉ/bán lẻ** trong năm 2026 tại 5 chi nhánh. Hiện tại bảng nhật ký chỉ mới ghi nhận mã giao dịch (như `HN-01`, `HC-02`), quý, số lượng bán, tỷ suất lợi nhuận và điểm hài lòng của khách hàng, còn thiếu Tên chi nhánh, Khu vực và Đơn giá bình quân nằm ở bảng danh mục riêng. Nhiệm vụ của bạn là dùng **`VLOOKUP`** kết hợp xử lý chuỗi để tự động hoàn thiện bảng dữ liệu, tính chiết khấu và doanh thu thực thu, sau đó dùng **`Pivot Table`** và **Biểu đồ kết hợp (`Combo Chart`)** dựng báo cáo phân tích đa chiều!

---

## Mục tiêu thực hành

1. Kết hợp hàm cắt chuỗi **`LEFT`** với **`VLOOKUP`** (và bọc bẫy lỗi **`IFERROR`**) để tự động tra cứu Tên chi nhánh, Khu vực và Đơn giá từ bảng danh mục phụ.
2. Áp dụng hàm `IF` lồng nhau tính chiết khấu theo bậc số lượng và Doanh thu thực thu chuẩn xác.
3. Xây dựng **Pivot Table** tổng hợp đồng thời Tổng doanh thu (`Sum`), Tổng số lượng (`Sum`), Tỷ suất lợi nhuận trung bình (`Average`) và Điểm hài lòng trung bình (`Average`) theo từng Chi nhánh và Quý kèm bộ lọc **Slicer**.
4. Thiết kế **Biểu đồ kết hợp (`Combo Chart` có trục tung phụ `Secondary Axis`)** trực quan hóa tương quan giữa Doanh thu và Tỷ suất lợi nhuận trung bình của từng chi nhánh.

---

## Dữ liệu & Chuẩn bị đầu vào

Mở một tệp **Microsoft Excel** mới và tạo **2 Sheet** theo đúng dữ liệu chuẩn dưới đây:

### Sheet 1: Đặt tên là `DanhMuc_ChiNhanh` (Bảng phụ để tra cứu — đặt từ ô `A1:D6`)

| `Ma_CN` *(Cột A)* | `Ten_Chi_Nhanh` *(Cột B)* | `Khu_Vuc` *(Cột C)* | `Don_Gia` *(Cột D - VNĐ/thiết bị, bình quân)* |
| :---: | :--- | :--- | ---: |
| `HN` | Chi nhánh Hà Nội | Miền Bắc | 4500000 |
| `HC` | Chi nhánh TP. Hồ Chí Minh | Miền Nam | 6000000 |
| `DN` | Chi nhánh Đà Nẵng | Miền Trung | 5200000 |
| `CT` | Chi nhánh Cần Thơ | Đồng bằng sông Cửu Long | 4800000 |
| `HP` | Chi nhánh Hải Phòng | Duyên hải Bắc Bộ | 5000000 |

*(Ghi chú: để đồng bộ dễ tra cứu, ta quy ước mã chi nhánh luôn gồm đúng **2 ký tự đầu** của `Ma_GD`. Do đó chi nhánh TP. Hồ Chí Minh (`HCM`) được ghi tắt là **`HC`** ở ô `A3` của Sheet `DanhMuc_ChiNhanh` — hãy thống nhất dùng `HC` ở cả bảng danh mục lẫn mã giao dịch!)*

### Sheet 2: Đặt tên là `GiaoDich_BanLe` (Bảng dữ liệu chính — đặt tiêu đề tại dòng `1`, dữ liệu từ dòng `2` đến `17`)

| `Ma_GD` *(A)* | `Quy` *(B)* | `So_Luong` *(C)* | `Ty_Suat_Loi_Nhuan_%` *(D)* | `Diem_Hai_Long` *(E, thang 5)* | `Ten_Chi_Nhanh` *(F)* | `Don_Gia` *(G)* | `Chiet_Khau` *(H)* | `Doanh_Thu` *(I)* |
| :---: | :---: | :---: | :---: | :---: | :--- | ---: | ---: | ---: |
| `HN-01` | Quý 1 | 18 | 12.5 | 4.2 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `HC-02` | Quý 1 | 24 | 15.8 | 4.5 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `DN-03` | Quý 1 | 15 | 10.2 | 4.0 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `CT-04` | Quý 1 | 20 | 11.6 | 4.1 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `HN-05` | Quý 2 | 22 | 13.4 | 4.3 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `HP-06` | Quý 2 | 25 | 14.2 | 4.4 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `HC-07` | Quý 2 | 30 | 17.5 | 4.6 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `DN-08` | Quý 2 | 19 | 10.9 | 4.1 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `CT-09` | Quý 3 | 21 | 12.1 | 4.2 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `HN-10` | Quý 3 | 28 | 16.0 | 4.5 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `HP-11` | Quý 3 | 16 | 9.8 | 3.9 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `HC-12` | Quý 3 | 32 | 18.2 | 4.7 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `DN-13` | Quý 4 | 23 | 12.7 | 4.3 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `HN-14` | Quý 4 | 20 | 12.9 | 4.2 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `CT-15` | Quý 4 | 26 | 14.8 | 4.4 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |
| `HP-16` | Quý 4 | 22 | 13.0 | 4.2 | *(VLOOKUP)* | *(VLOOKUP)* | *(IF)* | *(Tính)* |

---

## Hướng dẫn thực hiện từng bước

### Bước 1: Tra cứu Tên chi nhánh & Đơn giá liên Sheet bằng `VLOOKUP` + `LEFT` + `IFERROR`
1. Tại Sheet `GiaoDich_BanLe`, đặt con trỏ vào ô **`F2`** (`Ten_Chi_Nhanh`):
   - Mã giao dịch tại `A2` là `"HN-01"`, ta dùng `LEFT(A2, 2)` để tách lấy `"HN"` đem dò sang vùng `DanhMuc_ChiNhanh!$A$2:$D$6`, lấy cột số `2` (`Ten_Chi_Nhanh`) với kiểu dò chính xác `0`:
   ```excel
   =IFERROR(VLOOKUP(LEFT(A2, 2), DanhMuc_ChiNhanh!$A$2:$D$6, 2, 0), "Chi nhánh chưa đăng ký")
   ```
2. Tại ô **`G2`** (`Don_Gia`), tương tự lấy cột số `4` (`Don_Gia`):
   ```excel
   =IFERROR(VLOOKUP(LEFT(A2, 2), DanhMuc_ChiNhanh!$A$2:$D$6, 4, 0), 0)
   ```
3. Kéo sao chép công thức của cả `F2` và `G2` xuống đến dòng `17`!

> [!WARNING]
> Khi quét chuột sang Sheet `DanhMuc_ChiNhanh` để chọn vùng `A2:D6`, hãy **nhấn phím `F4` ngay lập tức** trước khi gõ dấu phẩy `,` tiếp theo! Nếu bạn quay về Sheet chính trước rồi mới nhấn `F4`, đôi khi địa chỉ không khóa trọn vẹn cả hai đầu `$A$2:$D$6`.

### Bước 2: Tính Chiết khấu theo bậc số lượng & Doanh thu thực thu
1. **Cột `Chiet_Khau` (Ô `H2`):** Chính sách bán hàng của chuỗi:
   - Nếu `So_Luong` (`C2`) từ **`25` thiết bị trở lên**, chiết khấu đơn hàng lớn là **`3000000`** VNĐ.
   - Nếu `So_Luong` từ **`20` đến dưới `25`** thiết bị, chiết khấu là **`1500000`** VNĐ.
   - Dưới `20` thiết bị thì chiết khấu bằng **`0`**.
   - Nhập công thức tại ô **`H2`**:
     ```excel
     =IF(C2>=25, 3000000, IF(C2>=20, 1500000, 0))
     ```
2. **Cột `Doanh_Thu` (Ô `I2`):** Bằng `Số lượng * Đơn giá - Chiết khấu`:
   ```excel
   =C2*G2 - H2
   ```
3. Kéo công thức `H2:I2` xuống dòng `17`. Định dạng các cột tiền tệ `G2:I17` theo kiểu Number có dấu phân cách hàng nghìn (`#,##0`), đồng thời dùng `Conditional Formatting → Color Scales` phủ thang màu Trắng – Xanh cho cột `Ty_Suat_Loi_Nhuan_%` (`D2:D17`) để thấy ngay quy luật chi nhánh có doanh thu lớn thường đạt tỷ suất lợi nhuận cao hơn!

### Bước 3: Tổng hợp Báo cáo đa chiều trên Sheet mới bằng Pivot Table & Slicer
1. Đặt con trỏ vào **1 ô bất kỳ** trong bảng `GiaoDich_BanLe` (`A1:I17` — không tạo dòng tổng cộng dính sát dòng 18 trước khi làm Pivot!) → vào thẻ **Insert** → nhấn **PivotTable** → chọn **New Worksheet** → nhấn **OK**. Đổi tên Sheet mới tạo thành **`BaoCao_Pivot`**.
2. Trong khung **PivotTable Fields** bên phải, thực hiện kéo thả để tạo **Bảng Phân Tích Tổng Hợp 1**:
   - Kéo **`Ten_Chi_Nhanh`** thả vào vùng **`Rows`**.
   - Kéo **`So_Luong`** vào **`Values`** (giữ nguyên `Sum of So_Luong`, đổi tên hiển thị gọn thành `Tổng số lượng`).
   - Kéo **`Doanh_Thu`** vào **`Values`** (`Sum of Doanh_Thu` → vào `Value Field Settings → Number Format` chọn `#,##0`, đặt tên hiển thị `Tổng doanh thu (VNĐ)`).
   - Kéo **`Ty_Suat_Loi_Nhuan_%`** vào **`Values`** → nhấp vào trường vừa thả chọn **Value Field Settings...** → đổi từ *Sum* sang **`Average`** → vào `Number Format` lấy `1` chữ số lẻ (`0.0`) → đặt tên là `Tỷ suất LN TB (%)`.
   - Kéo **`Diem_Hai_Long`** vào **`Values`** → tương tự đổi sang **`Average`** lấy `2` chữ số lẻ (`0.00`) → đặt tên là `Điểm hài lòng TB`.
3. **Tạo thêm Bảng Pivot Chéo thứ 2 (Doanh thu theo Chi nhánh × Quý):**
   - Quay lại Sheet `GiaoDich_BanLe`, chọn `Insert → PivotTable → Existing Worksheet`, chọn vị trí ô **`A12`** trên Sheet `BaoCao_Pivot` → **OK**.
   - Kéo `Ten_Chi_Nhanh` vào **`Rows`**, kéo `Quy` vào **`Columns`**, và kéo `Doanh_Thu` vào **`Values`**!
4. **Gắn bộ lọc tương tác Slicer:** Nhấp vào Bảng Pivot 1 → thẻ **PivotTable Analyze** → **Insert Slicer** → tích chọn **`Quy`** → **OK**. Đặt hộp nút bấm Slicer gọn gàng bên phải bảng báo cáo!
5. **Đối chiếu kết quả Bảng Pivot 1 (khi chưa lọc Slicer):**

   | Chi nhánh | Tổng số lượng | Tổng doanh thu (VNĐ) | Tỷ suất LN TB (%) | Điểm hài lòng TB |
   | :--- | ---: | ---: | ---: | ---: |
   | Chi nhánh Cần Thơ | 67 | 315,600,000 | 12.8 | 4.23 |
   | Chi nhánh Đà Nẵng | 57 | 294,900,000 | 11.3 | 4.13 |
   | Chi nhánh Hà Nội | 88 | 390,000,000 | 13.7 | 4.30 |
   | Chi nhánh Hải Phòng | 63 | 310,500,000 | 12.3 | 4.17 |
   | Chi nhánh TP. Hồ Chí Minh | 86 | 508,500,000 | 17.2 | 4.60 |
   | **Tổng cộng** | **361** | **1,819,500,000** | | |

### Bước 4: Vẽ Biểu đồ Kết hợp (`Combo Chart`) có Trục phụ (`Secondary Axis`)
1. Để vẽ biểu đồ Combo linh hoạt nhất, hãy copy giá trị 3 cột từ Bảng Pivot 1 gồm `Ten_Chi_Nhanh`, `Tổng doanh thu (VNĐ)` và `Tỷ suất LN TB (%)` dán nhẹ sang vùng trống `G2:I7` (hoặc chọn trực tiếp và vào `Insert → Combo Chart`):
2. Bôi đen vùng dữ liệu 5 chi nhánh gồm **Tên chi nhánh**, **Tổng doanh thu** và **Tỷ suất LN TB** → vào thẻ **Insert** → nhóm **Charts** → nhấn biểu tượng **Insert Combo Chart** → chọn **`Create Custom Combo Chart...`**:
   - Chuỗi `Tổng doanh thu (VNĐ)`: chọn kiểu **`Clustered Column`** (Cột đứng), không tích trục phụ.
   - Chuỗi `Tỷ suất LN TB (%)`: chọn kiểu **`Line with Markers`** (Đường có điểm đánh dấu) và **TÍCH CHỌN ô `Secondary Axis` (Trục tung phụ bên phải)** → nhấn **OK**!
3. Tinh chỉnh biểu đồ chuẩn chuyên gia:
   - Sửa tiêu đề biểu đồ thành: **`PHÂN TÍCH DOANH THU & TỶ SUẤT LỢI NHUẬN TRUNG BÌNH THEO CHI NHÁNH (2026)`**.
   - Nhấn dấu **`+`** bật **Data Labels** và **Axis Titles** (trục trái ghi `VNĐ`, trục phải ghi `%`). Tô cột màu xanh học thuật `#0284C7` và đường tỷ suất lợi nhuận màu cam sáng `#F97316` tương phản nổi bật!

> [!TIP]
> Hãy bấm thử lần lượt vào nút `Quý 1`, `Quý 2` trên hộp **Slicer** ở Sheet `BaoCao_Pivot`: bạn sẽ thấy các con số trên bảng Pivot lập tức lọc động theo quý cực kỳ mượt mà. Muốn xem lại cả 4 quý, chỉ cần nhấn biểu tượng cái phễu có dấu `x` đỏ (*Clear Filter*) ở góc trên hộp Slicer!

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

- **Tên file nộp:** `CSE122_C1_TH-E02_MSSV_HoTen.xlsx` *(gồm đầy đủ 3 Sheet: `DanhMuc_ChiNhanh`, `GiaoDich_BanLe`, `BaoCao_Pivot`)*

| STT | Hạng mục đánh giá nghiệm thu | Yêu cầu kỹ thuật kiểm tra | Điểm tối đa |
| :---: | :--- | :--- | :---: |
| **1** | Hàm tra cứu `VLOOKUP` + `LEFT` + `IFERROR` | Khóa đúng địa chỉ bảng phụ `$A$2:$D$6`, tra chính xác Tên chi nhánh & Đơn giá cho toàn bộ 16 giao dịch | **25 điểm** |
| **2** | Tính Chiết khấu & Doanh thu | Công thức `IF` phân 3 bậc số lượng đúng logic, định dạng tiền tệ `#,##0` và `Color Scales` rõ ràng | **20 điểm** |
| **3** | Báo cáo `Pivot Table` & `Slicer` | Đổi đúng phép `Average` cho Tỷ suất lợi nhuận & Điểm hài lòng (không để nhầm `Sum`), có bảng chéo theo Quý và Slicer hoạt động tốt | **30 điểm** |
| **4** | Biểu đồ `Combo Chart` 2 trục tung | Kết hợp Cột (Doanh thu) + Đường (Tỷ suất lợi nhuận) có bật `Secondary Axis`, đầy đủ tiêu đề và nhãn số liệu | **25 điểm** |
| **Tổng** | **Điểm hoàn thành bài thực hành TH-E02** | **Đạt yêu cầu từ 80/100 điểm** | **100 điểm** |

---

## Thử thách nâng cao

1. **Liên kết 1 Slicer điều khiển đồng thời cả 2 bảng Pivot (`Report Connections`):** Nhấp chuột phải vào hộp Slicer `Quy` → chọn **`Report Connections...`** → tích chọn cả `PivotTable1` lẫn `PivotTable2` để chỉ cần bấm 1 nút lọc là cả 2 bảng báo cáo cùng nhảy số đồng bộ!
2. **Hiển thị Tỷ trọng đóng góp `%` doanh thu ngay trong Pivot Table:** Kéo trường `Doanh_Thu` thả thêm **lần thứ hai** vào vùng `Values` của Bảng Pivot 1 → nhấp chuột phải vào cột mới đó chọn **`Show Values As → % of Grand Total`** để thấy ngay mỗi chi nhánh đóng góp bao nhiêu phần trăm tổng doanh thu.
