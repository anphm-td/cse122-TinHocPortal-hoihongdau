---
id: ch1-10
chapterId: ch1
order: 10
title: "Làm sạch dữ liệu, Data Validation và Excel hiện đại"
shortTitle: "Làm sạch dữ liệu & Excel hiện đại"
summary: "Xử lý dữ liệu bẩn xuất từ ERP/CSV (Text to Columns, Flash Fill, Remove Duplicates, TRIM/CLEAN/VALUE/DATEVALUE), thiết lập rào chắn Data Validation và Protect Sheet, làm chủ XLOOKUP nâng cao và mảng động FILTER/UNIQUE/SORT."
status: published
badge: "Bài học"
badgeVariant: info
tags: ["Excel", "Data Cleaning", "Data Validation", "XLOOKUP & Dynamic Arrays"]
videoUrl: ""
videoCaption: "Video • Bài 10: Quy trình làm sạch dữ liệu bẩn, Data Validation và hàm mảng động trong Excel"
videoDuration: "15:00"
practiceId: "TH-E03"
rememberTitle: "Ghi nhớ"
rememberText: "Dữ liệu bẩn luôn làm sai công thức — làm sạch bằng TRIM/CLEAN/Remove Duplicates/Text to Columns trước khi tính; chặn lỗi từ gốc bằng Data Validation + Protect Sheet (chỉ mở khóa ô nhập liệu); dùng XLOOKUP và Dynamic Arrays (FILTER, UNIQUE, SORT) thay cho công thức thủ công dễ gãy."
readingTime: "15 phút"
scrollTarget: "90%"
---

# Bài 10: Làm sạch dữ liệu, Data Validation và Excel hiện đại

**Thời gian đọc:** 15 phút | **Công cụ:** Microsoft Excel | **Điều kiện hoàn thành:** Đọc tối thiểu 15 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

- **Cách học hiệu quả:** Ở trường học, bảng dữ liệu Excel thường đã được dọn sẵn gọn gàng. Nhưng khi đi làm thực tế, dữ liệu xuất từ phần mềm bán hàng (POS), hệ thống ERP, Google Forms hay tệp CSV gửi từ các chi nhánh thường chứa hàng loạt lỗi ẩn: khoảng trắng thừa, số lưu dạng văn bản, ngày tháng đảo ngược, dòng trùng lặp và gõ sai tên danh mục. Hãy mở **Microsoft Excel** thực hành ngay các thao tác làm sạch, đặt **Data Validation**, thử bảo vệ vùng công thức bằng **Protect Sheet** và trải nghiệm sức mạnh của **`XLOOKUP`**, **`FILTER`**, **`UNIQUE`**, **`SORT`**.
- **Minh chứng hoàn thành học tập:** Đọc tối thiểu **15 phút**, cuộn đọc tối thiểu **90% trang** và hoàn thành 3 câu hỏi tự kiểm tra cuối bài trước khi thực hiện [Thực hành TH-E03](../practices/TH-E03.md).

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:

1. Nhận diện và xử lý triệt để 7 dạng **dữ liệu bẩn** phổ biến từ tệp CSV/ERP bằng **Text to Columns**, **Flash Fill (`Ctrl + E`)**, **Remove Duplicates** và bộ hàm chuẩn hóa (`TRIM`, `CLEAN`, `PROPER`, `SUBSTITUTE`, `VALUE`, `DATEVALUE`).
2. Xây dựng hệ thống kiểm soát đầu vào chặt chẽ bằng **Data Validation** (danh sách thả xuống động, giới hạn số/ngày, công thức chặn trùng mã, hộp thông báo lỗi) kết hợp **Protect Sheet** để khóa cứng vùng công thức.
3. Khai thác trọn vẹn sức mạnh của **`XLOOKUP`** hiện đại (tra cứu hai chiều, trả về nhiều cột, tìm giao dịch mới nhất, dò theo khoảng bậc thang và bẫy lỗi tích hợp).
4. Tạo báo cáo lọc động tự mở rộng không cần sao chép công thức bằng nhóm hàm mảng động (**Dynamic Arrays**: `UNIQUE`, `FILTER`, `SORT`, `SORTBY`) và xử lý lỗi **`#SPILL!`**.
5. Vận dụng trợ lý AI theo khung **CGSE** để chẩn đoán lỗi công thức, sinh công thức lọc phức tạp và tự kiểm chứng bằng dữ liệu biên.

---

## Bối cảnh ứng dụng thực tế

Theo thống kê thực tế của các chuyên gia phân tích dữ liệu doanh nghiệp, nhân sự văn phòng dành tới **60%–70% thời gian làm việc với Excel chỉ để dọn dẹp dữ liệu bẩn** trước khi vẽ được biểu đồ đầu tiên. Một dấu cách vô hình đứng sau mã `"HN-01 "` khiến toàn bộ cột `VLOOKUP` báo `#N/A`; một cột doanh thu bị xuất từ hệ thống dưới dạng chuỗi văn bản `"12.500.000"` khiến hàm `SUM` trả về `0`; hoặc một đồng nghiệp gõ nhầm `"Hà nội"` thay vì `"Hà Nội"` khiến báo cáo tổng hợp tách thành hai chi nhánh khác nhau.

Thay vì chữa cháy thủ công từng ô, người làm việc chuyên nghiệp kết hợp hai tuyến phòng thủ: **Làm sạch nhanh bằng công cụ tự động** cho dữ liệu đã nhận, và **Chặn lỗi ngay tại cửa vào** bằng *Data Validation* + *Protect Sheet*, sau đó dựng lớp phân tích linh hoạt với *XLOOKUP* và *Dynamic Arrays*.

```mermaid
flowchart LR
    A["1. Nhập dữ liệu thô (CSV / ERP / Form)"] --> B["2. Làm sạch chuẩn hóa (Text to Columns, TRIM, Remove Duplicates)"]
    B --> C["3. Khóa chuẩn nhập liệu (Excel Table, Data Validation, Protect Sheet)"]
    C --> D["4. Tra cứu & Lọc động (XLOOKUP, FILTER, UNIQUE, SORT)"]
    D --> E["5. Báo cáo tin cậy (0 lỗi #N/A, 0 sai lệch tổng hợp)"]
```

---

## 10.1. Quy trình làm sạch dữ liệu bẩn từ CSV và hệ thống ERP

### 10.1.1. Mở tệp CSV tiếng Việt không bị lỗi phông chữ (UTF-8)

Khi nhấp đúp mở thẳng tệp `.csv` xuất từ website, Google Forms hoặc phần mềm bán hàng, Excel thường đọc sai bảng mã và biến tiếng Việt thành ký tự hỏng như `Nguyá»…n VÄƒn An` hoặc dồn tất cả các cột vào chung một cột A.

**Cách nhập chuẩn xác:**
1. Mở một tệp Excel trống → vào thẻ **Data → Get Data → From File → From Text/CSV** (trên Excel mới, hoặc **From Text (Legacy)**).
2. Chọn tệp `.csv` → tại hộp thoại xem trước, kiểm tra đúng 2 tham số:
   - **File Origin:** chọn **`65001: Unicode (UTF-8)`** (lập tức tiếng Việt hiện rõ nét).
   - **Delimiter:** chọn dấu phân cách thực tế của tệp (thường là **Comma `,`** hoặc **Semicolon `;`**).
3. Nhấn **Load** (hoặc **Transform Data** nếu cần chỉnh kiểu dữ liệu trước).

### 10.1.2. Tách cột nhanh bằng Text to Columns và Flash Fill (`Ctrl + E`)

- **Text to Columns (`Data → Text to Columns`):** Dùng để tách một cột bị dính liền (như `NV012 - Nguyễn Minh Anh - Phòng Kế toán`) thành nhiều cột riêng dựa trên ký tự phân tách (*Delimited* theo dấu `-`, `,`, `;`, khoảng trắng) hoặc độ rộng cố định (*Fixed width*).
  - **Mẹo vàng cứu cột Số và Ngày bị lưu dạng Văn bản:** Bôi đen riêng cột số đang căn lề trái (hoặc cột ngày kiểu Mỹ `MM/DD/YYYY` đang bị hiểu sai) → vào `Data → Text to Columns` → bấm Next → Next → ở bước 3 chọn **`General`** (cho số) hoặc **`Date: MDY / DMY`** khớp với nguồn dữ liệu → nhấn **Finish**. Excel lập tức chuyển đổi toàn bộ cả nghìn ô về đúng kiểu Số/Ngày thật chỉ trong 2 giây!
- **Flash Fill (`Ctrl + E`):** Học theo quy luật mẫu của bạn mà không cần viết công thức cắt chuỗi phức tạp. Ví dụ cột A có `nguyễn văn an (NV-045)`: ở ô B2 bạn gõ tay đúng 1 mẫu `Nguyễn Văn An`, xuống ô B3 nhấn **`Ctrl + E`** (hoặc `Data → Flash Fill`), Excel tự nhận diện mẫu và điền toàn bộ cột còn lại.

> [!WARNING]
> **Flash Fill** chỉ tạo ra **giá trị tĩnh (Static Value)**, không phải công thức. Nếu dữ liệu ở cột A thay đổi về sau, cột B sẽ không tự cập nhật; đồng thời luôn rà soát các dòng ngoại lệ (ví dụ tên có 4 chữ hoặc thiếu mã trong ngoặc) vì Flash Fill đôi khi đoán nhầm ở mẫu dị biệt. Khi cần kết quả tự động cập nhật, hãy dùng công thức hoặc Power Query.

### 10.1.3. Loại bỏ dòng trùng lặp (`Remove Duplicates`) có kiểm soát

1. Đặt chuột trong bảng dữ liệu → nhấn **Data → Remove Duplicates**.
2. **Quan trọng:** Không phải lúc nào cũng tích chọn tất cả các cột!
   - Nếu muốn xóa các bản ghi trùng hoàn toàn giống nhau từng ô: giữ nguyên chọn toàn bộ cột.
   - Nếu muốn giữ duy nhất mỗi **Mã đơn hàng (`Ma_DH`)** một dòng (kể cả khi dòng trùng bị nhập khác giờ): nhấn *Unselect All* rồi **chỉ tích chọn cột `Ma_DH`**.
3. Excel giữ lại **bản ghi xuất hiện đầu tiên từ trên xuống** và xóa các bản ghi trùng phía dưới. Do đó, nếu muốn giữ bản cập nhật mới nhất, hãy **Sort cột Ngày cập nhật giảm dần (`Newest to Oldest`) trước** khi bấm *Remove Duplicates*.

### 10.1.4. Bộ hàm làm sạch chuỗi, số và ngày tháng chuẩn công sở

| Vấn đề dữ liệu bẩn | Hàm Excel giải quyết | Ví dụ công thức & Kết quả thực tế |
| :--- | :--- | :--- |
| Dư khoảng trắng đầu, cuối hoặc nhiều dấu cách giữa các từ (`"  Lê   Thu  Hà "`) | `TRIM(text)` | `=TRIM(A2)` → `"Lê Thu Hà"` |
| Ký tự không in được (ngắt dòng ẩn `CHAR(10)` từ ERP/Web) | `CLEAN(text)` | `=TRIM(CLEAN(A2))` → xóa sạch cả ký tự ẩn lẫn khoảng trắng thừa |
| Viết hoa/thường lộn xộn (`"nGUYễN mINH hÙNG"`) | `PROPER`, `UPPER`, `LOWER` | `=PROPER(TRIM(A2))` → `"Nguyễn Minh Hùng"`; dùng `UPPER` cho Mã sản phẩm/Mã tỉnh |
| Ký tự khoảng trắng cứng web (`CHAR(160)` mà `TRIM` không xóa được) hoặc chữ `"VNĐ"` dính vào số | `SUBSTITUTE(text, old, new)` | `=SUBSTITUTE(A2, CHAR(160), " ")` hoặc `=SUBSTITUTE(B2, " VNĐ", "")` |
| Chuỗi số đang lưu dạng Text (`"1500000"`) khiến `SUM` ra `0` | `VALUE(text)` hoặc `NUMBERVALUE` | `=VALUE(TRIM(SUBSTITUTE(B2, ".", "")))` → số `1500000` thực thụ cộng trừ được |
| Ngày tháng dạng chuỗi (`"15/08/2026"`) hoặc ký tự ngăn cách sai (`"15.08.2026"`) | `DATEVALUE` hoặc `DATE` + `LEFT/MID/RIGHT` | `=DATE(RIGHT(C2,4), MID(C2,4,2), LEFT(C2,2))` → đảm bảo 100% đúng ngày không phụ thuộc cài đặt vùng Windows |
| Cắt chuỗi linh hoạt theo dấu phân tách (Excel 365) | `TEXTSPLIT` / `TEXTBEFORE` / `TEXTAFTER` | `=TEXTBEFORE(A2, "-")` lấy mã chi nhánh trước dấu `-` dù mã dài 2 hay 3 ký tự |

> [!TIP]
> Sau khi dùng công thức làm sạch ở cột phụ (ví dụ cột F), để thay thế lại cột gốc mà không bị lỗi tham chiếu vòng, hãy sao chép cột F (`Ctrl + C`) → nhấp chuột phải vào cột gốc chọn **Paste Values (`123`)** (phím tắt `Ctrl + Shift + V` trên Excel 365 hoặc `Alt → H → V → V`), rồi mới xóa cột phụ!

---

## 10.2. Chặn lỗi từ gốc bằng Data Validation và Protect Sheet

Làm sạch dữ liệu là "chữa bệnh", còn **Data Validation** (`Data → Data Tools → Data Validation`) là "tiêm phòng" ngăn dữ liệu bẩn ngay lúc đồng nghiệp gõ phím.

### 10.2.1. Thiết lập các luật kiểm tra dữ liệu thiết yếu

Mở hộp thoại **Data Validation** gồm 3 thẻ (**Settings**, **Input Message**, **Error Alert**):

1. **Danh sách thả xuống chuẩn hóa (`Allow: List`):**
   - Đặt danh mục chuẩn (ví dụ cột `Ten_Chi_Nhanh`) ở một Sheet riêng như `DanhMuc` và chuyển thành **Excel Table (`Ctrl + T`)**.
   - Tại ô cần nhập, chọn `Allow: List`, ô *Source* trỏ đến vùng danh mục đó (ví dụ `=DanhMuc!$B$2:$B$6`). Khi người dùng bấm vào ô, mũi tên thả xuống hiện ra — loại bỏ 100% lỗi gõ `"HCM"`, `"TP HCM"`, `"TP.HCM"` không đồng nhất.
2. **Giới hạn khoảng giá trị Số hoặc Ngày (`Whole number` / `Decimal` / `Date`):**
   - Ví dụ cột `So_Luong`: chọn `Whole number`, *Data*: `between`, *Minimum*: `1`, *Maximum*: `500` (chặn ngay lỗi gõ nhầm số âm `-10` hoặc gõ thừa một số 0 thành `5000`).
   - Ví dụ cột `Ngay_Giao_Dich`: chọn `Date`, *between* `01/01/2026` và `=TODAY()` (không cho nhập ngày tương lai).
3. **Luật công thức tùy chỉnh (`Allow: Custom`) — Kỹ thuật chuyên gia:**
   - **Chặn nhập trùng Mã đơn hàng trên cột A (`A2:A100`):** Bôi đen `A2:A100` → chọn `Allow: Custom` → nhập công thức:
     ```excel
     =COUNTIF($A$2:$A$100, A2)=1
     ```
     Nếu có ai gõ lại mã đã tồn tại, `COUNTIF` trả về `2` (sai điều kiện `=1`) và Excel chặn đứng ngay lập tức!
   - **Bắt buộc mã bắt đầu bằng `"DH-"` và dài đúng 7 ký tự:**
     ```excel
     =AND(LEFT(A2,3)="DH-", LEN(A2)=7)
     ```

### 10.2.2. Thiết kế hướng dẫn nhập liệu và cảnh báo lỗi thân thiện

- **Thẻ `Input Message`:** Nhập tiêu đề và hướng dẫn ngắn gọn (ví dụ *"Quy cách mã: DH-0001"*). Khi đồng nghiệp bấm chuột vào ô, khung gợi ý tự hiện lên như một biểu mẫu phần mềm thật.
- **Thẻ `Error Alert` (3 mức độ nghiêm ngặt):**
  - **Stop (Dừng cứng — mặc định):** Bắt buộc phải sửa đúng luật mới được đi tiếp (dùng cho Mã đơn, Chi nhánh, Ngày hợp lệ).
  - **Warning (Cảnh báo):** Hiện thông báo bất thường nhưng cho phép người dùng nhấn *Yes* xác nhận vượt ngưỡng có chủ đích (ví dụ đơn hàng giá trị lớn bất thường).
  - **Information (Thông tin):** Chỉ nhắc nhẹ rồi vẫn cho lưu.
- **Kiểm tra dữ liệu cũ đã lỡ nhập sai:** Vào mũi tên cạnh nút **Data Validation → Circle Invalid Data**, Excel sẽ khoanh vòng tròn đỏ quanh tất cả những ô vi phạm luật đang tồn tại sẵn trong bảng!

### 10.2.3. Bảo vệ công thức thông minh với Protect Sheet

Rất nhiều bảng tính chia sẻ chung bị hỏng toàn bộ vì người nhập liệu vô tình gõ đè số cứng lên ô đang chứa công thức `XLOOKUP` hay `SUM`. Quy trình khóa bảng tính chuẩn công sở **chỉ mở khóa ô nhập liệu, khóa toàn bộ ô công thức**:

1. **Hiểu cơ chế mặc định:** Trong Excel, **TẤT CẢ mọi ô đều đang được tích sẵn thuộc tính `Locked`** (`Format Cells → Protection → Locked`), nhưng khóa này chỉ có tác dụng khi bạn bấm *Protect Sheet*.
2. **Bước 1 — Mở khóa riêng vùng cho phép nhập dữ liệu:** Bôi đen các cột nhân viên được phép gõ (ví dụ vùng nhập đơn hàng màu vàng nhạt) → nhấn `Ctrl + 1` → thẻ **Protection** → **bỏ tích `Locked`** → nhấn **OK**.
3. **Bước 2 (Tùy chọn) — Ẩn công thức nhạy cảm:** Bôi đen các ô chứa công thức tính giá vốn/hoa hồng → `Ctrl + 1` → thẻ **Protection** → giữ tích `Locked` và tích thêm **`Hidden`** (khi bảo vệ bật, bấm vào ô công thức sẽ không thấy nội dung công thức trên thanh Formula Bar).
4. **Bước 3 — Kích hoạt bảo vệ:** Vào thẻ **Review → Protect Sheet** → đặt mật khẩu (hoặc để trống nếu chống gõ nhầm nội bộ), giữ tích *Select unlocked cells* (có thể bỏ tích *Select locked cells* để con trỏ chỉ nhảy đúng qua các ô được nhập!) → nhấn **OK**.

> [!IMPORTANT]
> Phân biệt **Protect Sheet** (khóa chống sửa nhầm cấu trúc/công thức trên 1 trang tính) với **Protect Workbook** (`Review → Protect Workbook`: khóa chống xóa, đổi tên, di chuyển hoặc ẩn/hiện các Sheet) và **Encrypt with Password** (`File → Info → Protect Workbook → Encrypt with Password`: mã hóa tệp bắt buộc nhập mật khẩu mới mở xem được dữ liệu).

---

## 10.3. XLOOKUP nâng cao — Chuẩn tra cứu mới của Excel hiện đại

Ở Bài 06, bạn đã làm quen với `VLOOKUP` và `XLOOKUP` cơ bản. Khi làm việc với bảng dữ liệu doanh nghiệp nhiều cột phức tạp, **`XLOOKUP`** giải quyết triệt để mọi điểm yếu cố hữu của `VLOOKUP`:

```excel
=XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])
```

| Khả năng vượt trội của `XLOOKUP` | Cú pháp mẫu thực tế | Vì sao vượt xa `VLOOKUP` truyền thống |
| :--- | :--- | :--- |
| **1. Tra cứu từ phải sang trái & không gãy khi chèn cột** | `=XLOOKUP(A2, DanhMuc[Ma_SP], DanhMuc[Ten_SP], "Chưa có mã")` | Tách riêng cột dò và cột trả về; chèn thêm cột giữa bảng không làm lệch chỉ số cột như `col_index_num` của `VLOOKUP`. |
| **2. Bẫy lỗi tích hợp (không cần bọc `IFERROR`)** | Tham số thứ 4: `"Chưa có mã"` hoặc `0` | Gọn công thức hơn và không vô tình nuốt nhầm các lỗi công thức khác (`#REF!`, `#NAME?`). |
| **3. Trả về nhiều cột cùng lúc (Spill)** | `=XLOOKUP(A2, DanhMuc[Ma_SP], DanhMuc[[Ten_SP]:[Don_Gia]], "")` | Chỉ viết **1 công thức duy nhất** ở cột B là tự tràn kết quả sang cả cột C, D (`Tên SP`, `Nhóm hàng`, `Đơn giá`). |
| **4. Tìm giao dịch MỚI NHẤT từ dưới lên** | `=XLOOKUP(E2, NhatKy[Ma_KH], NhatKy[Ngay_Mua], "Chưa mua", 0, -1)` | Tham số `search_mode = -1` quét ngược từ cuối bảng lên đầu bảng — trả về ngay đơn hàng gần nhất của khách hàng! |
| **5. Dò theo bậc thang (`match_mode = -1`)** | `=XLOOKUP(D2, BacThue[Muc_Tu], BacThue[Thue_Suat], , -1)` | Tìm chính xác hoặc **bậc nhỏ hơn gần nhất** mà không bắt buộc phải sắp xếp bảng phụ tăng dần nghiêm ngặt như `VLOOKUP(..., TRUE)`. |
| **6. Tra cứu đa điều kiện (không cần cột phụ)** | `=XLOOKUP(A2&"-"&B2, BangGia[Ma_SP]&"-"&BangGia[Khu_Vuc], BangGia[Gia], 0)` | Nối trực tiếp hai cột làm khóa ghép để tìm đơn giá theo đồng thời *Sản phẩm* và *Khu vực*. |

*(Lưu ý tương thích: `XLOOKUP` hoạt động trên Excel 2021, Excel 365, Excel for Web và Google Sheets. Nếu phải gửi tệp cho đối tác vẫn dùng Excel 2016/2019, hãy dùng cặp `INDEX + MATCH` đã học ở Bài 06).*

---

## 10.4. Mảng động (Dynamic Arrays): UNIQUE, FILTER, SORT và lỗi `#SPILL!`

Trong Excel cổ điển, 1 ô công thức chỉ trả về đúng 1 giá trị — muốn rút trích danh sách lọc động bạn phải dùng Pivot Table hoặc bộ lọc nâng cao phức tạp. Với **Dynamic Arrays** (Excel 365 / Excel 2021+ / Google Sheets), **một công thức duy nhất ở ô đầu tiên sẽ tự động tràn (*Spill*) kết quả ra toàn bộ vùng cần thiết** và tự co giãn khi bảng nguồn thêm dòng mới!

### 10.4.1. Bộ tứ hàm mảng động thiết yếu nhất công sở

Giả sử bạn có bảng Excel Table tên `tblDonHang` gồm các cột `Ma_DH`, `Chi_Nhanh`, `Nhom_Hang`, `Doanh_Thu`, `Trang_Thai`:

1. **`UNIQUE` — Rút trích danh sách duy nhất không trùng lặp:**
   ```excel
   =UNIQUE(tblDonHang[Chi_Nhanh])
   ```
   Tự động liệt kê sạch các chi nhánh có trong bảng dữ liệu để làm nguồn cho bảng tổng hợp hoặc *Data Validation* (gõ `=G2#` ở ô Source của Data Validation để trỏ tới toàn bộ vùng Spill động!).
2. **`FILTER` — Trích xuất toàn bộ dòng thỏa 1 hoặc nhiều điều kiện:**
   - **1 điều kiện:** Lọc tất cả đơn hàng của chi nhánh đang chọn tại ô `J1`:
     ```excel
     =FILTER(tblDonHang, tblDonHang[Chi_Nhanh]=J1, "Không có đơn hàng phù hợp")
     ```
   - **Điều kiện VÀ (`*`):** Lọc đơn hàng của chi nhánh `J1` **VÀ** có `Doanh_Thu >= 20000000`:
     ```excel
     =FILTER(tblDonHang, (tblDonHang[Chi_Nhanh]=J1)*(tblDonHang[Doanh_Thu]>=20000000), "Không có dữ liệu")
     ```
   - **Điều kiện HOẶC (`+`):** Lọc đơn hàng thuộc `Hà Nội` **HOẶC** `Đà Nẵng`:
     ```excel
     =FILTER(tblDonHang, (tblDonHang[Chi_Nhanh]="Hà Nội")+(tblDonHang[Chi_Nhanh]="Đà Nẵng"), "Không có dữ liệu")
     ```
3. **`SORT` & `SORTBY` — Sắp xếp tự động bằng công thức:**
   - Lọc đơn hàng theo chi nhánh `J1` rồi **sắp xếp ngay theo cột 4 (`Doanh_Thu`) giảm dần (`-1`)**:
     ```excel
     =SORT(FILTER(tblDonHang, tblDonHang[Chi_Nhanh]=J1, "Trống"), 4, -1)
     ```
   - Kết hợp 3 tầng: Tạo danh sách chi nhánh duy nhất đã sắp xếp theo thứ tự chữ cái `A → Z`:
     ```excel
     =SORT(UNIQUE(tblDonHang[Chi_Nhanh]))
     ```

### 10.4.2. Hiểu và xử lý triệt để lỗi `#SPILL!`

Khi một hàm mảng động muốn tràn kết quả xuống 12 dòng bên dưới nhưng ở dòng thứ 5 đang có một chữ hoặc ô gộp (*Merged Cell*) cản đường, Excel báo lỗi **`#SPILL!`** kèm khung nét đứt màu xanh chỉ vùng bị chắn.

**3 nguyên nhân và cách sửa lỗi `#SPILL!`:**
1. **Có dữ liệu cản đường trong vùng tràn:** Xóa hoặc di chuyển nội dung nằm trong khung nét đứt xanh.
2. **Đặt hàm mảng động bên trong một Excel Table (`Ctrl + T`):** Excel Table không hỗ trợ công thức tràn nhiều dòng bên trong chính nó; hãy đặt các hàm `FILTER`/`UNIQUE`/`SORT` ở vùng báo cáo **bên ngoài** Excel Table.
3. **Vùng tràn chạm vào ô gộp (`Merged Cells`):** Bỏ gộp ô (*Unmerge Cells*) trên toàn bộ khu vực nhận kết quả.

---

## 10.5. Ứng dụng AI hỗ trợ viết, gỡ lỗi công thức Excel và kiểm chứng (Khung CGSE)

Khi gặp chuỗi dữ liệu bẩn phức tạp hoặc cần viết công thức kết hợp `FILTER` + `SORT` + `XLOOKUP` nhiều điều kiện, bạn có thể dùng AI để tăng tốc theo đúng khung **CGSE**:

```text
[Context - Bối cảnh]: Tôi đang làm việc trên Microsoft Excel 365 với bảng Excel Table tên tblDonHang gồm các cột: Ma_DH, Ngay, Chi_Nhanh, Doanh_Thu, Trang_Thai.
[Goal - Mục tiêu]: Viết 1 công thức mảng động đặt tại ô G5 để lọc tất cả đơn hàng có Trang_Thai là "Hoàn tất", thuộc chi nhánh được chọn tại ô G2 và có Doanh_Thu >= 15000000, sau đó sắp xếp giảm dần theo cột Doanh_Thu.
[Source - Nguồn]: Cấu trúc 5 cột của tblDonHang như trên (không gửi dữ liệu khách hàng thật). Nếu không có dòng nào thỏa điều kiện, hiển thị chuỗi "Không có đơn đạt ngưỡng".
[Expectations - Kỳ vọng]: Cung cấp đúng 1 công thức dùng dấu phẩy (,), giải thích từng tham số ngắn gọn và liệt kê 2 tình huống biên có thể khiến công thức trả lỗi để tôi tự kiểm thử.
```

**Quy trình kiểm chứng công thức AI (Bắt buộc trước khi báo cáo):**
1. **Kiểm tra dấu phân cách đối số:** Máy tính cài vùng Việt Nam/Châu Âu đôi khi dùng dấu chấm phẩy `;` thay vì dấu phẩy `,` — phải điều chỉnh theo thiết lập Excel của máy bạn.
2. **Kiểm tra tên hàm và phiên bản:** Đảm bảo AI không bịa ra hàm không tồn tại hoặc dùng hàm Excel 365 trên tệp cần nộp cho môi trường chỉ có Excel 2019.
3. **Kiểm thử thủ công trên 3 trường hợp biên (*Edge Case Test*):**
   - Trường hợp bình thường (đối chiếu tổng số dòng bằng AutoFilter thủ công xem có khớp 100% không).
   - Trường hợp rỗng (chọn chi nhánh không có đơn nào đạt ngưỡng xem có hiện đúng thông báo thay vì `#CALC!`).
   - Trường hợp dữ liệu bẩn (thử thêm 1 khoảng trắng vào tên chi nhánh để chắc chắn bước làm sạch `TRIM` đã chạy trước đó).

---

## Tóm tắt trọng tâm bài học

- **Dữ liệu sạch trước khi tính:** Nhập CSV tiếng Việt chuẩn bằng `Data → From Text/CSV` mã **UTF-8 (65001)**; xử lý nhanh bằng **Text to Columns**, **Flash Fill (`Ctrl + E`)**, **Remove Duplicates** và bộ hàm **`TRIM` / `CLEAN` / `PROPER` / `SUBSTITUTE` / `VALUE`**.
- **Chặn lỗi ngay tại ô nhập:** Dùng **Data Validation** (List động, khoảng số/ngày, Custom `COUNTIF=1` chống trùng mã) kết hợp **Protect Sheet** (chỉ bỏ khóa *Locked* ở các ô được nhập liệu, giữ khóa toàn bộ ô công thức).
- **Tra cứu hiện đại với `XLOOKUP`:** Tra hai chiều, trả về nhiều cột, tìm giao dịch mới nhất (`search_mode = -1`), bẫy lỗi tích hợp không gãy khi chèn cột.
- **Báo cáo động với Dynamic Arrays:** Kết hợp **`SORT(FILTER(...))`** và **`UNIQUE(...)`** giúp báo cáo tự động cập nhật mà không cần kéo công thức thủ công; nắm rõ cách giải quyết lỗi **`#SPILL!`**.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Khi mở một tệp `.csv` xuất từ hệ thống bán hàng bằng cách nhấp đúp trực tiếp, cột Họ tên hiển thị lỗi phông kiểu `Tráº§n Thá»‹ Mai` và cột Doanh thu bị dồn chung vào cột A. Cách nhập lại dữ liệu đúng chuẩn nhất trong Excel là gì?
- A. Bôi đen cột A rồi đổi phông chữ sang `Times New Roman`.
- B. Mở tệp Excel mới → vào `Data → Get Data → From File → From Text/CSV`, chọn `File Origin: 65001: Unicode (UTF-8)` và đúng ký tự phân tách `Delimiter` rồi nhấn `Load`.
- C. Dùng lệnh `Find & Replace` để thay từng ký tự bị lỗi phông.
- D. Sao chép sang Word rồi dán ngược lại vào Excel.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B.**

- Lỗi `Tráº§n Thá»‹ Mai` xảy ra do Excel mặc định đọc tệp CSV theo bảng mã Windows ANSI thay vì **UTF-8**. Nhập qua trình `From Text/CSV` với mã **65001: Unicode (UTF-8)** giải mã chính xác toàn bộ dấu tiếng Việt và tự tách đúng các cột theo dấu phẩy/chấm phẩy.
</details>

### Câu 2: Bạn muốn khóa bảng tính tính lương sao cho nhân viên nhập liệu CHỈ được gõ số giờ làm vào vùng `C2:C20`, còn toàn bộ các cột công thức tính lương ở `D2:G20` bị khóa không cho sửa đè. Trình tự thao tác đúng là gì?
- A. Bấm ngay `Review → Protect Sheet` vì Excel tự động nhận biết đâu là ô công thức để khóa.
- B. Bôi đen `D2:G20`, mở `Format Cells → Protection` và bỏ tích `Locked`, rồi bật `Protect Sheet`.
- C. Bôi đen vùng cho phép nhập `C2:C20`, mở `Format Cells (Ctrl+1) → Protection` và **bỏ tích `Locked`**, sau đó vào `Review → Protect Sheet` để bật khóa cho phần còn lại.
- D. Chỉ cần bật `Data Validation` trên cột công thức `D2:G20`.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C.**

- Mặc định mọi ô trong Excel đều đã bật thuộc tính `Locked`. Do đó trước khi bật `Protect Sheet`, bạn phải **mở khóa (bỏ tích `Locked`) cho riêng các ô cho phép nhập liệu (`C2:C20`)**; khi kích hoạt bảo vệ, toàn bộ phần còn lại bao gồm vùng công thức sẽ được khóa an toàn.
</details>

### Câu 3: Bạn viết công thức `=SORT(FILTER(tblDonHang, tblDonHang[Chi_Nhanh]="Hà Nội"), 4, -1)` tại ô `H5` để rút trích danh sách đơn hàng Hà Nội xếp theo doanh thu giảm dần, nhưng ô `H5` lại hiển thị lỗi `#SPILL!`. Nguyên nhân nào sau đây là phổ biến nhất?
- A. Hàm `FILTER` không thể dùng chung với hàm `SORT`.
- B. Trong vùng các ô bên dưới hoặc bên phải `H5` nơi kết quả cần tràn ra đang có dữ liệu cũ hoặc ô gộp (*Merged Cells*) chắn ngang.
- C. Không có đơn hàng nào của chi nhánh Hà Nội trong bảng `tblDonHang`.
- D. Bảng `tblDonHang` chưa được sắp xếp tăng dần trước đó.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B.**

- Lỗi **`#SPILL!`** xuất hiện khi vùng tràn (*Spill Range*) của công thức mảng động bị chặn bởi giá trị sẵn có, ô gộp hoặc do đặt công thức bên trong một Excel Table. Nếu không có dòng nào khớp điều kiện lọc và quên tham số dự phòng, Excel sẽ báo `#CALC!` chứ không phải `#SPILL!`.
</details>
