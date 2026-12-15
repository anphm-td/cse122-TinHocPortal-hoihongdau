---
id: TH-E03
chapterId: ch1
lessonId: ch1-10
title: "Làm sạch dữ liệu ERP, thiết lập Data Validation và lọc động XLOOKUP/FILTER"
software: "Excel"
status: published
estimatedMinutes: 50
difficulty: "Khá"
relatedLessons: ["ch1-06", "ch1-10"]
type: practice
oceanLayer: "TẦNG 1 • MẶT TRỜI"
depth: "165m"
---

# Thực hành TH-E03: Làm sạch dữ liệu ERP, thiết lập Data Validation và lọc động XLOOKUP/FILTER

**Thời lượng:** 50 phút | **Độ sâu nhiệm vụ:** 165m | **Công cụ:** Microsoft Excel | **Bài học liên quan:** Bài 06, Bài 10

---

## Bối cảnh nhiệm vụ đại dương

Ở độ sâu **165m**, Trung tâm Điều hành Dữ liệu Biển TinHocPortal vừa xuất một bảng nhật ký cấp phát & đặt hàng thiết bị quan trắc từ hệ thống quản trị cũ (`14 dòng dữ liệu thô lẫn tạp chất`). Dữ liệu đầu vào chứa hàng loạt lỗi kinh điển: 2 dòng bị trùng mã phiếu, tên phụ trách dư khoảng trắng và viết hoa/thường lộn xộn, mã thiết bị có khoảng trắng thừa cuối chuỗi khiến công thức tra cứu báo `#N/A`, và cột phụ phí vận chuyển bị dính chữ `" VNĐ"` dưới dạng văn bản nên không cộng tổng được. Nhiệm vụ của bạn là **vận hành bộ lọc làm sạch dữ liệu**, dựng **van kiểm soát Data Validation + Protect Sheet**, rồi xây dựng **khung tra cứu động bằng `XLOOKUP`, `UNIQUE`, `FILTER`, `SORT`**.

---

## Mục tiêu thực hành

1. Làm sạch bảng dữ liệu bẩn bằng **Remove Duplicates**, **TRIM / CLEAN / PROPER / UPPER / SUBSTITUTE / VALUE** và chuyển thành **Excel Table (`Ctrl + T`)**.
2. Thiết lập **Data Validation** chuẩn doanh nghiệp: danh sách thả xuống động (`List`), giới hạn số lượng (`Whole number`), công thức chặn trùng mã (`=COUNTIF(...) = 1`), kèm `Input Message` và `Error Alert (Stop)`.
3. Thiết lập **Protect Sheet** đúng quy trình: chỉ bỏ khóa (`Unlocked`) cho các ô nhập liệu và khóa cứng toàn bộ ô công thức.
4. Xây dựng khu vực báo cáo động bằng **`XLOOKUP`** (đa cột & tìm phiếu mới nhất `search_mode = -1`) kết hợp mảng động **`UNIQUE`**, **`FILTER`**, **`SORT`**.

---

## Dữ liệu & Chuẩn bị đầu vào

Mở một tệp **Microsoft Excel** mới và tạo **2 Sheet** theo đúng dữ liệu đầu vào sau:

### Sheet 1: `DanhMuc_SP` (Đặt từ `A1:D6`, sau đó nhấn `Ctrl + T` đặt tên bảng là `tblSanPham`)

| `Ma_SP` *(A)* | `Ten_Thiet_Bi` *(B)* | `Nhom_Hang` *(C)* | `Don_Gia_Niem_Yet` *(D)* |
| :---: | :--- | :--- | ---: |
| `LP-01` | Máy tính đo hiện trường 14 inch | Máy tính | 14500000 |
| `LP-02` | Trạm xử lý hải đồ 16 inch | Máy tính | 24000000 |
| `TB-01` | Máy tính bảng chống nước 11 inch | Thiết bị di động | 9800000 |
| `PK-01` | Cảm biến nhiệt độ nước nông | Phụ kiện đo | 450000 |
| `PK-02` | Màn hình hiển thị Sonar 27 inch | Màn hình | 6200000 |

Tạo thêm danh sách 3 trạm biển chuẩn tại vùng `F1:F4` của Sheet `DanhMuc_SP` (tiêu đề `Tram_Chuan`): `Nha Trang`, `Đà Nẵng`, `Côn Đảo`.

### Sheet 2: `DuLieu_Ban` (Nhập nguyên văn 14 dòng dữ liệu bẩn dưới đây vào `A1:F15`, giữ nguyên các dấu cách thừa và lỗi chữ để thực hành làm sạch!)

| `Ma_DH` *(A)* | `Ngay_Ban` *(B)* | `Nguoi_Phu_Trach` *(C)* | `Tram_Bien` *(D)* | `Ma_SP` *(E)* | `So_Luong_Va_Phi` *(F)* |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `DH-1001` | `2026-04-02` | `  nguyễn   văn an ` | `Nha Trang` | `lp-01 ` | `2 | 50000 VNĐ` |
| `DH-1002` | `2026-04-03` | `TRẦN THỊ bình` | `Côn Đảo` | `LP-02` | `1 | 0 VNĐ` |
| `DH-1003` | `2026-04-05` | `  lê minh  cường` | `Đà Nẵng` | `tb-01 ` | `3 | 40000 VNĐ` |
| `DH-1002` | `2026-04-03` | `TRẦN THỊ bình` | `Côn Đảo` | `LP-02` | `1 | 0 VNĐ` |
| `DH-1004` | `2026-04-07` | `phạm  thu  dung ` | `Nha Trang` | `PK-01` | `10 | 25000 VNĐ` |
| `DH-1005` | `2026-04-09` | `  HOÀNG quốc  em` | `Côn Đảo` | `pk-02` | `2 | 60000 VNĐ` |
| `DH-1006` | `2026-04-11` | `võ thị  giang` | `Đà Nẵng` | `LP-01` | `2 | 50000 VNĐ` |
| `DH-1007` | `2026-04-12` | `  đặng  hữu hải ` | `Nha Trang` | `LP-02 ` | `1 | 0 VNĐ` |
| `DH-1005` | `2026-04-09` | `  HOÀNG quốc  em` | `Côn Đảo` | `pk-02` | `2 | 60000 VNĐ` |
| `DH-1008` | `2026-04-15` | `bùi  khánh  linh` | `Côn Đảo` | `TB-01` | `4 | 40000 VNĐ` |
| `DH-1009` | `2026-04-18` | `nguyễn   văn an` | `Nha Trang` | `PK-02` | `3 | 60000 VNĐ` |
| `DH-1010` | `2026-04-20` | `  ĐỖ  minh  nam ` | `Đà Nẵng` | `PK-01 ` | `8 | 25000 VNĐ` |
| `DH-1011` | `2026-04-22` | `trần  thị bình ` | `Côn Đảo` | `LP-01` | `3 | 50000 VNĐ` |
| `DH-1012` | `2026-04-25` | `  lê   quốc  tú` | `Nha Trang` | `TB-01` | `2 | 40000 VNĐ` |

---

## Hướng dẫn thực hiện từng bước

### Bước 1: Làm sạch dữ liệu bẩn và chuyển thành Excel Table (`DuLieu_Sach`)
1. Sao chép toàn bộ Sheet `DuLieu_Ban` sang một Sheet mới đặt tên là **`DuLieu_Sach`** (luôn giữ nguyên bản thô để đối chiếu!).
2. **Xóa dòng trùng lặp:** Đặt chuột trong bảng `DuLieu_Sach` → `Data → Remove Duplicates` → nhấn *Unselect All* → chỉ tích chọn cột **`Ma_DH`** → **OK**. Xác nhận Excel xóa đúng **2 dòng trùng** (`DH-1002` và `DH-1005`), còn lại đúng **12 phiếu duy nhất** (`A2:F13`).
3. **Tách cột `So_Luong_Va_Phi` (cột F):** Bôi đen `F1:F13` → `Data → Text to Columns` → chọn `Delimited` → tích `Other: |` → Finish. Đặt tiêu đề cột F là `So_Luong` và cột G là `Phi_Van_Chuyen_Raw`.
4. **Dùng công thức chuẩn hóa ở các cột phụ (`H:K`):**
   - `H2` (Người phụ trách sạch): `=PROPER(TRIM(CLEAN(C2)))`
   - `I2` (Mã SP sạch viết hoa): `=UPPER(TRIM(CLEAN(E2)))`
   - `J2` (Số lượng kiểu Số): `=VALUE(TRIM(F2))`
   - `K2` (Phí vận chuyển kiểu Số): `=VALUE(TRIM(SUBSTITUTE(G2, "VNĐ", "")))`
   - Kéo công thức xuống dòng 13, sau đó **Copy (`Ctrl + C`) → Paste Values (`123`)** đè sạch trở lại các cột `C`, `E`, `F`, `G` (đổi tên `G1` thành `Phi_Van_Chuyen`), rồi xóa các cột phụ `H:K`.
5. Định dạng cột `Ngay_Ban` kiểu `dd/MM/yyyy`, cột `Phi_Van_Chuyen` kiểu `#,##0`. Đặt chuột trong bảng → nhấn **`Ctrl + T`** tạo Excel Table đặt tên là **`tblDonHang`**.

### Bước 2: Tra cứu hiện đại bằng `XLOOKUP` và tính Thành tiền
Trên bảng `tblDonHang` (Sheet `DuLieu_Sach`), thêm 3 cột mới ở cột `H`, `I`, `J`:
1. **Cột `H` (`Ten_Thiet_Bi`):** Dùng `XLOOKUP` tra cứu từ `tblSanPham`:
   ```excel
   =XLOOKUP([@[Ma_SP]], tblSanPham[Ma_SP], tblSanPham[Ten_Thiet_Bi], "Mã không hợp lệ")
   ```
2. **Cột `I` (`Don_Gia`):**
   ```excel
   =XLOOKUP([@[Ma_SP]], tblSanPham[Ma_SP], tblSanPham[Don_Gia_Niem_Yet], 0)
   ```
3. **Cột `J` (`Thanh_Tien`):** Bằng `Số lượng * Đơn giá + Phí vận chuyển`:
   ```excel
   =[@[So_Luong]]*[@[Don_Gia]] + [@[Phi_Van_Chuyen]]
   ```
4. Kiểm tra đối chiếu: 100% cả 12 dòng phải ra đúng tên thiết bị, không có bất kỳ lỗi `#N/A` hay `#VALUE!` nào; tổng kinh phí toàn bảng 12 phiếu đúng bằng **`277,240,000`** VNĐ!

> [!NOTE]
> **Tương thích máy không có Excel 365 (Excel 2016 / 2019 / WPS):** Nếu máy báo `#NAME?` với `XLOOKUP`, bạn có thể thay trực tiếp bằng **`INDEX/MATCH`** hoặc **`VLOOKUP` + `IFERROR`** mà vẫn đạt đủ điểm tiêu chí tra cứu:
> - Cột `H` (`Ten_Thiet_Bi`): `=IFERROR(INDEX(tblSanPham[Ten_Thiet_Bi], MATCH([@[Ma_SP]], tblSanPham[Ma_SP], 0)), "Mã không hợp lệ")` hoặc `=IFERROR(VLOOKUP([@[Ma_SP]], tblSanPham, 2, FALSE), "Mã không hợp lệ")`
> - Cột `I` (`Don_Gia`): `=IFERROR(INDEX(tblSanPham[Don_Gia_Niem_Yet], MATCH([@[Ma_SP]], tblSanPham[Ma_SP], 0)), 0)` hoặc `=IFERROR(VLOOKUP([@[Ma_SP]], tblSanPham, 4, FALSE), 0)`

### Bước 3: Thiết lập Van kiểm soát `Data Validation` và `Protect Sheet`
Mở rộng vùng áp dụng chuẩn bị cho các dòng nhập mới từ dòng `2` đến dòng `30` trên Sheet `DuLieu_Sach`:
1. **Chặn trùng `Ma_DH` (`A2:A30`):** `Data → Data Validation` → `Allow: Custom` → Formula: `=COUNTIF($A$2:$A$30, A2)=1`. Thiết lập *Error Alert*: Style **`Stop`**, Message: *"Mã phiếu đã tồn tại, vui lòng nhập mã khác!"*.
2. **Dropdown `Tram_Bien` (`D2:D30`):** `Allow: List` → Source: `=DanhMuc_SP!$F$2:$F$4`. Bật *Input Message*: *"Chọn đúng 1 trong 3 trạm biển chuẩn"*.
3. **Dropdown `Ma_SP` (`E2:E30`):** `Allow: List` → Source: `=DanhMuc_SP!$A$2:$A$6`.
4. **Giới hạn `So_Luong` (`F2:F30`):** `Allow: Whole number`, `between`, `Minimum: 1`, `Maximum: 100`.
5. **Khóa bảo vệ công thức bằng `Protect Sheet`:**
   - Bôi đen vùng cho phép nhập liệu `A2:G30` (tô nền vàng nhạt `#FEF9C3` để nhận diện trực quan) → nhấn `Ctrl + 1` → thẻ **Protection** → **bỏ tích `Locked`** → **OK**.
   - Giữ nguyên thuộc tính `Locked` trên 3 cột công thức `H2:J30` (tô nền xám nhạt `#F1F5F9`).
   - Vào **Review → Protect Sheet** → bỏ trống mật khẩu (để giảng viên kiểm tra nhanh), tích *Select unlocked cells* → **OK**. Thử gõ vào ô `H2` để xác nhận Excel chặn sửa đè công thức, còn gõ vào dòng `14` cột `A:G` vẫn hoạt động mượt mà!

### Bước 4: Dựng Sheet Báo cáo Lọc động (`TraCuu_Dong`) bằng `UNIQUE`, `FILTER`, `SORT` và `XLOOKUP`
Tạo Sheet thứ 3 đặt tên **`TraCuu_Dong`** (không đặt công thức mảng động bên trong Excel Table để tránh lỗi `#SPILL!`):
1. **Danh sách trạm duy nhất sắp xếp A–Z** tại ô `A2`:
   ```excel
   =SORT(UNIQUE(tblDonHang[Tram_Bien]))
   ```
2. **Bộ chọn Trạm động** tại ô `D2`: tạo `Data Validation → Allow: List`, ô *Source* gõ **`=$A$2#`** (trỏ trực tiếp vào vùng tràn động của `UNIQUE`!). Chọn thử `Nha Trang` tại `D2`.
3. **Bảng trích xuất phiếu động theo Trạm** (dán dòng tiêu đề của `tblDonHang` vào `D5:M5`, đặt công thức duy nhất tại ô **`D6`**):
   ```excel
   =SORT(FILTER(tblDonHang, tblDonHang[Tram_Bien]=D2, "Không có phiếu"), 10, -1)
   ```
   *(Cột 10 là `Thanh_Tien`, `-1` sắp xếp giảm dần từ phiếu giá trị lớn nhất xuống thấp nhất!)*
4. **Tra cứu ngày nhận thiết bị GẦN NHẤT của người phụ trách** tại ô `G2` (nhập `"Nguyễn Văn An"` vào ô `F2`, đặt công thức tại `G2`):
   ```excel
   =XLOOKUP(F2, tblDonHang[Nguoi_Phu_Trach], tblDonHang[Ngay_Ban], "Chưa có giao dịch", 0, -1)
   ```
   Xác nhận kết quả trả về **`18/04/2026`** (phiếu `DH-1009` mới nhất thay vì phiếu `02/04/2026` đầu tiên!).

> [!NOTE]
> **Tương thích máy không có Excel 365 (Excel 2016 / 2019):** Nếu không có `UNIQUE`/`FILTER`/`XLOOKUP`, ghi rõ phiên bản Excel tại ô `D1` và dùng phương án thay thế:
> - Tạo danh sách trạm duy nhất bằng `Copy → Remove Duplicates`, dùng `AutoFilter` hoặc `PivotTable` thay `FILTER`, và lấy ngày nhận gần nhất bằng công thức tương thích `=IFERROR(LOOKUP(2, 1/(tblDonHang[Nguoi_Phu_Trach]=F2), tblDonHang[Ngay_Ban]), "Chưa có giao dịch")`. Khuyến nghị trải nghiệm thêm trên Excel for Web miễn phí để hoàn thành trọn vẹn mảng động.

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

- **Tên file nộp:** `CSE122_C1_TH-E03_MSSV_HoTen.xlsx` *(gồm đủ 4 Sheet: `DanhMuc_SP`, `DuLieu_Ban`, `DuLieu_Sach`, `TraCuu_Dong`)*

| STT | Hạng mục đánh giá nghiệm thu | Yêu cầu kỹ thuật kiểm tra | Điểm tối đa |
| :---: | :--- | :--- | :---: |
| **1** | Làm sạch dữ liệu bẩn & Excel Table | Xóa đúng 2 dòng trùng (còn 12 phiếu), sạch khoảng trắng/hoa-thường, tách cột Số lượng & Phí về kiểu Số thật, chuyển thành `tblDonHang` | **2.5 điểm** |
| **2** | Tra cứu `XLOOKUP` & Tính Thành tiền | Dùng đúng `XLOOKUP` cho Tên thiết bị & Đơn giá, không còn `#N/A`, tổng Thành tiền đạt chính xác `277,240,000` VNĐ | **2.0 điểm** |
| **3** | `Data Validation` & `Protect Sheet` | Đủ 4 luật Data Validation (chặn trùng mã, 2 Dropdown, giới hạn số) kèm cảnh báo; chỉ mở khóa `A2:G30` và khóa bảo vệ thành công cột công thức `H2:J30` | **2.5 điểm** |
| **4** | Báo cáo mảng động `TraCuu_Dong` | `SORT(UNIQUE(...))` nối Source `=$A$2#`, `SORT(FILTER(...))` chạy không lỗi `#SPILL!`, và `XLOOKUP(..., -1)` trả đúng ngày gần nhất `18/04/2026` | **3.0 điểm** |
| **Tổng** | **Điểm hoàn thành nhiệm vụ TH-E03** | **Đạt yêu cầu qua trạm từ 8.0/10 điểm** | **10.0 điểm** |

---

## Thử thách lặn sâu hơn (Nâng cao)

1. **Lọc động 2 điều kiện kết hợp (`*`):** Thêm ô chọn `Ngưỡng kinh phí tối thiểu` tại `E2` (ví dụ `20000000`) và nâng cấp công thức tại `D6` để lọc đồng thời theo Trạm biển **VÀ** `Thanh_Tien >= E2`.
2. **Thử nghiệm phát hiện & sửa lỗi `#SPILL!`:** Gõ thử một chữ bất kỳ vào ô `D8` trên Sheet `TraCuu_Dong` để quan sát khung lỗi `#SPILL!`, sau đó xóa ô cản đường để công thức tự bung lại hoàn chỉnh.
