---
id: TH-E01
chapterId: ch1
lessonId: ch1-05
title: "Lập bảng điểm và thống kê kết quả học tập"
software: "Excel"
status: published
estimatedMinutes: 45
difficulty: "Trung bình"
relatedLessons: ["ch1-05", "ch1-06"]
type: practice
---

# Thực hành TH-E01: Lập bảng điểm và thống kê kết quả học tập

 **Thời lượng:** 45 phút | **Công cụ:** Excel | **Bài học liên quan:** Bài 05, Bài 06

---

## Bối cảnh ứng dụng thực tế

Kết thúc học kỳ, giảng viên học phần **CSE122 – Tin học cơ sở** của Khoa CNTT phải lập **Bảng điểm tổng kết** cho một lớp thực hành gồm 12 sinh viên với 3 thành phần: *Lý thuyết* (hệ số 0.2), *Quá trình* (hệ số 0.3) và *Thực hành* (hệ số 0.5). Theo quy chế đào tạo, sinh viên chỉ được công nhận qua môn khi điểm tổng kết từ 5.0 trở lên **và** không có thành phần nào bị **điểm liệt** (dưới 4.0). Văn phòng Khoa giao cho bạn xây dựng **Bảng điểm tổng kết & thống kê xếp loại tự động** trên Excel: nhân trọng số cố định, làm tròn điểm chuẩn xác, kiểm tra điểm liệt bằng `IF` + `AND`, xếp loại học lực, xét học bổng khuyến khích học tập và lập bảng thống kê tỷ lệ xếp loại toàn lớp!

---

## Mục tiêu thực hành

1. Thiết kế bố cục bảng tính chuyên nghiệp và sử dụng **địa chỉ tuyệt đối (`$D$3`, `$E$3`, `$F$3`)** kết hợp hàm `ROUND` để tính Điểm tổng kết theo hệ số trọng số.
2. Áp dụng hàm logic `IF` kết hợp `AND` và `MIN` để xét điều kiện Đạt/Chưa đạt có kiểm soát ngưỡng điểm liệt theo quy chế đào tạo.
3. Xây dựng công thức xếp loại học lực **4 mức rõ ràng** (*Giỏi, Khá, Trung bình, Học lại*) bằng `IF` lồng nhau hoặc `IFS`.
4. Tổng hợp báo cáo thống kê tự động bằng nhóm hàm `MAX`, `MIN`, `AVERAGE`, `COUNT`, `COUNTIF` và tô màu cảnh báo bằng `Conditional Formatting`.

---

## Dữ liệu & Chuẩn bị đầu vào

Mở **Microsoft Excel**, đổi tên Sheet đầu tiên thành **`BangDiem_CSE122`** và nhập dữ liệu thô theo đúng tọa độ dòng – cột gợi ý dưới đây để dễ đối chiếu công thức:

### 1. Bảng tham số Hệ số trọng số (Đặt tại dòng `1` và `3`)
- Ô `A1`: **`BẢNG ĐIỂM TỔNG KẾT HỌC PHẦN CSE122 - LỚP THỰC HÀNH 01`**
- Dòng `3` lưu hệ số thành phần (tổng bằng `100%` tức `1.0`):
  - Ô `C3`: `Hệ số điểm:` | Ô **`D3`**: **`0.2`** *(Lý thuyết 20%)* | Ô **`E3`**: **`0.3`** *(Quá trình 30%)* | Ô **`F3`**: **`0.5`** *(Thực hành 50%)*

### 2. Bảng danh sách điểm thành phần (Tiêu đề cột đặt tại dòng `5`, dữ liệu từ dòng `6` đến dòng `17`)

| Cột `A` (`STT`) | Cột `B` (`Ma_SV`) | Cột `C` (`Ho_Ten`) | Cột `D` (`Ly_Thuyet`) | Cột `E` (`Qua_Trinh`) | Cột `F` (`Thuc_Hanh`) | Cột `G` (`Diem_TK`) | Cột `H` (`Ket_Qua`) | Cột `I` (`Xep_Loai`) | Cột `J` (`Hoc_Bong`) |
| :---: | :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | `SV-01` | Trần Minh Khôi | 8.5 | 9.0 | 9.2 | *(Tính)* | *(Tính)* | *(Tính)* | *(Tính)* |
| 2 | `SV-02` | Lê Thu Hà | 9.0 | 8.5 | 8.6 | *(Tính)* | *(Tính)* | *(Tính)* | *(Tính)* |
| 3 | `SV-03` | Nguyễn Quốc Bảo | 7.0 | 7.5 | 8.0 | *(Tính)* | *(Tính)* | *(Tính)* | *(Tính)* |
| 4 | `SV-04` | Phạm Gia Hân | 8.0 | 3.5 | 7.5 | *(Tính)* | *(Tính)* | *(Tính)* | *(Tính)* |
| 5 | `SV-05` | Vũ Hoàng Nam | 6.5 | 6.0 | 5.8 | *(Tính)* | *(Tính)* | *(Tính)* | *(Tính)* |
| 6 | `SV-06` | Đặng Ngọc Ánh | 9.5 | 9.2 | 9.4 | *(Tính)* | *(Tính)* | *(Tính)* | *(Tính)* |
| 7 | `SV-07` | Hoàng Đức Anh | 4.5 | 5.0 | 4.2 | *(Tính)* | *(Tính)* | *(Tính)* | *(Tính)* |
| 8 | `SV-08` | Bùi Thanh Thảo | 7.5 | 8.0 | 7.2 | *(Tính)* | *(Tính)* | *(Tính)* | *(Tính)* |
| 9 | `SV-09` | Đỗ Tuấn Kiệt | 5.5 | 6.0 | 5.0 | *(Tính)* | *(Tính)* | *(Tính)* | *(Tính)* |
| 10 | `SV-10` | Ngô Phương Linh | 8.2 | 8.8 | 8.4 | *(Tính)* | *(Tính)* | *(Tính)* | *(Tính)* |
| 11 | `SV-11` | Lý Gia Huy | 6.0 | 7.0 | 3.8 | *(Tính)* | *(Tính)* | *(Tính)* | *(Tính)* |
| 12 | `SV-12` | Trương Mỹ Duyên | 7.8 | 8.2 | 8.5 | *(Tính)* | *(Tính)* | *(Tính)* | *(Tính)* |

*(Lưu ý kiểm tra: Đảm bảo các con số điểm tự động căn phải trong ô! Nếu máy bạn dùng dấu phẩy thập phân kiểu Việt Nam, hãy nhập `8,5` thay cho `8.5`).*

---

## Hướng dẫn thực hiện từng bước

### Bước 1: Tính Điểm Tổng Kết (`Diem_TK`) với Địa chỉ tuyệt đối & hàm `ROUND`
Quy chế học phần: Điểm tổng kết bằng `Lý thuyết * Hệ số LT + Quá trình * Hệ số QT + Thực hành * Hệ số TH`, và làm tròn thực đến **1 chữ số thập phân**.
1. Đặt con trỏ tại ô **`G6`** (dòng của sinh viên đầu tiên `Trần Minh Khôi`) và nhập công thức:
   ```excel
   =ROUND(D6*$D$3 + E6*$E$3 + F6*$F$3, 1)
   ```
   *(Nhớ dùng phím `F4` hoặc `Fn + F4` để khóa chặt 3 ô hệ số `$D$3`, `$E$3`, `$F$3`!).*
2. Nhấn `Enter` (kết quả của `SV-01` sẽ ra đúng **`9.0`**), sau đó nhấp đúp vào dấu cộng đen góc dưới phải ô `G6` (**Fill Handle**) để điền tự động đến `G17`.
3. Ở dòng `18` ngay dưới bảng, lập 3 dòng thống kê nhanh cho từng cột điểm (`D` đến `G`):
   - Dòng `18` (*Điểm trung bình lớp*): tại `D18` gõ `=ROUND(AVERAGE(D6:D17), 2)` rồi kéo ngang sang `G18`.
   - Dòng `19` (*Điểm cao nhất*): tại `D19` gõ `=MAX(D6:D17)` rồi kéo ngang sang `G19`.
   - Dòng `20` (*Điểm thấp nhất*): tại `D20` gõ `=MIN(D6:D17)` rồi kéo ngang sang `G20`.
4. Đối chiếu kết quả: điểm trung bình lớp lần lượt là `7.33`, `7.23`, `7.13`, `7.22`; điểm cao nhất `9.5`, `9.2`, `9.4`, `9.4`; điểm thấp nhất `4.5`, `3.5`, `3.8`, `4.5` (cột `D` → `G`).

### Bước 2: Xét Kết quả Đạt / Chưa đạt có kiểm soát Điểm liệt (`IF` + `AND`)
Theo quy chế đào tạo, sinh viên chỉ được công nhận **`"Đạt"`** khi thỏa mãn **ĐỒNG THỜI 2 điều kiện**:
- Điểm tổng kết (`G6`) **`>= 5.0`**
- **VÀ** không có bất kỳ điểm thành phần nào (`D6, E6, F6`) bị dưới **`4.0`** (tức điểm thấp nhất trong 3 thành phần `MIN(D6:F6) >= 4.0`). Ngược lại ghi **`"Chưa đạt"`**.

1. Tại ô **`H6`**, nhập công thức:
   ```excel
   =IF(AND(G6>=5, MIN(D6:F6)>=4), "Đạt", "Chưa đạt")
   ```
2. Sao chép công thức từ `H6` xuống `H17`.
3. **Kiểm chứng quan trọng:** Hãy nhìn vào dòng của `SV-04 (Phạm Gia Hân)` và `SV-11 (Lý Gia Huy)`: dù `Diem_TK` của hai bạn đều trên `5.0` (`6.4` và `5.2`), nhưng do vướng điểm Quá trình `3.5` và điểm Thực hành `3.8` (`< 4.0`) nên cột `Ket_Qua` tự động bắt chính xác là **`"Chưa đạt"`**! (Riêng `SV-07` bị `"Chưa đạt"` vì `Diem_TK = 4.5 < 5.0`.)

> [!IMPORTANT]
> Đây chính là lý do trong quy chế đào tạo luôn phải kết hợp `AND` kiểm tra điểm liệt: ở Bước 3 kế tiếp, khi **xếp loại**, bạn phải kiểm tra xem sinh viên đã `"Đạt"` ở cột `H` hay chưa trước khi xét mức điểm tổng kết (nếu không `Phạm Gia Hân` có điểm TB `6.4` dù bị điểm liệt vẫn được xếp loại Khá và qua môn nhầm!).

### Bước 3: Xếp loại học lực 4 mức (`IF` lồng nhau) & Xét Học bổng khuyến khích học tập
1. **Quy tắc cột `Xep_Loai` (Ô `I6`) — 4 mức rõ ràng:**
   - Trước hết nếu `H6="Chưa đạt"` thì trả về **`"Học lại"`**.
   - Ngược lại (đã `"Đạt"`), xét theo `G6`: nếu `>= 8.0` → **`"Giỏi"`**; nếu `>= 6.5` → **`"Khá"`**; còn lại (`>= 5.0`) → **`"Trung bình"`**.
   - Nhập công thức tại ô **`I6`** và kéo xuống `I17`:
     ```excel
     =IF(H6="Chưa đạt", "Học lại", IF(G6>=8, "Giỏi", IF(G6>=6.5, "Khá", "Trung bình")))
     ```
2. **Quy tắc cột `Hoc_Bong` (Ô `J6`):**
   - Sinh viên xếp loại `"Giỏi"` có `Diem_TK >= 9.0` được thưởng học bổng khuyến khích học tập `2000000`; xếp loại `"Giỏi"` có `Diem_TK < 9.0` **và** điểm Thực hành (`F6`) từ `8.5` trở lên được thưởng `1000000`; các trường hợp còn lại nhận `0`.
   - Nhập công thức tại ô **`J6`** (tuyệt đối không để số tiền trong ngoặc kép!):
     ```excel
     =IF(AND(I6="Giỏi", G6>=9), 2000000, IF(AND(I6="Giỏi", F6>=8.5), 1000000, 0))
     ```
   - Kéo công thức xuống `J17`, tính tổng quỹ học bổng tại ô `J18` bằng `=SUM(J6:J17)` (kết quả đúng là **`6000000`**) và định dạng tiền tệ dấu phẩy hàng nghìn (`#,##0`).

### Bước 4: Lập Bảng Thống Kê Tổng Hợp 4 mức bằng `COUNTIF` & Tô màu Cảnh báo
1. Ở khu vực dòng `22` đến `27` (hoặc bên phải bảng chính tại cột `L:N`), tạo **Bảng Thống Kê Chất Lượng Học Tập** gồm 3 cột: `Xếp loại` (`L23:L26`), `Số lượng SV` (`M23:M26`), và `Tỷ lệ %` (`N23:N26`):
   - Nhập đúng **4 nhãn** tại `L23:L26` khớp chính xác từng dấu tiếng Việt với cột `I`: `Giỏi`, `Khá`, `Trung bình`, `Học lại`.
   - Tại ô **`M23`**, dùng `COUNTIF` kết hợp khóa tuyệt đối vùng xét:
     ```excel
     =COUNTIF($I$6:$I$17, L23)
     ```
     Kéo xuống `M26`, và tại `M27` dùng `=SUM(M23:M26)` kiểm tra tổng có khớp đúng **`12`** sinh viên hay không! *(Kết quả đối chiếu: Giỏi `5`, Khá `2`, Trung bình `2`, Học lại `3`.)*
   - Tại ô **`N23`**, tính tỷ lệ phần trăm `=M23/$M$27`, định dạng kiểu **Percentage (`%`)** lấy 1 số lẻ (`0.0%`) và kéo xuống `N26`.
2. **Định dạng có điều kiện (`Conditional Formatting`):**
   - Bôi đen vùng điểm thành phần `D6:F17` → `Home → Conditional Formatting → Highlight Cells Rules → Less Than...` → nhập `4` → chọn *Light Red Fill with Dark Red Text* để làm nổi bật ngay các ô bị điểm liệt!
   - Bôi đen cột `H6:H17` → `Highlight Cells Rules → Equal To...` → nhập `Chưa đạt` → tô nền vàng cảnh báo.

> [!TIP]
> Trong công thức `=COUNTIF($I$6:$I$17, L23)` ở Bước 4, việc truyền trực tiếp ô địa chỉ `L23` thay vì gõ cứng chuỗi `"Giỏi"` giúp bạn chỉ cần viết công thức **1 lần duy nhất** rồi kéo xuống cho cả 4 mức xếp loại!

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

- **Tên file nộp:** `CSE122_C1_TH-E01_MSSV_HoTen.xlsx`

| STT | Hạng mục đánh giá nghiệm thu | Yêu cầu kỹ thuật kiểm tra | Điểm tối đa |
| :---: | :--- | :--- | :---: |
| **1** | Điểm tổng kết & Khóa địa chỉ | Dùng đúng `$D$3, $E$3, $F$3` kết hợp `ROUND(..., 1)`; tính đúng `AVERAGE`, `MAX`, `MIN` cuối bảng | **2.5 điểm** |
| **2** | Xét Đạt/Chưa đạt có điểm liệt | Dùng `IF` + `AND` bắt chính xác 2 trường hợp điểm liệt `< 4.0` của `SV-04` và `SV-11` | **2.5 điểm** |
| **3** | Xếp loại học lực 4 mức & Học bổng | Xếp loại đúng 4 mức rõ ràng (`Giỏi`, `Khá`, `Trung bình`, `Học lại`), không xếp loại qua môn nhầm cho sinh viên bị điểm liệt; học bổng kiểu Số cộng `SUM = 6,000,000` | **2.5 điểm** |
| **4** | Bảng thống kê `COUNTIF` & Thẩm mỹ | Bảng tổng hợp khớp đúng 4 mức & tỷ lệ `%` tổng bằng `100%`, áp dụng `Conditional Formatting` rõ nét | **2.5 điểm** |
| **Tổng** | **Điểm hoàn thành bài thực hành TH-E01** | **Đạt yêu cầu từ 8.0/10 điểm** | **10.0 điểm** |

---

## Thử thách nâng cao

1. **Xếp thứ hạng sinh viên trong lớp bằng hàm `RANK.EQ`:** Chèn thêm cột `Xep_Hang` kế bên `Diem_TK` và dùng công thức `=RANK.EQ(G6, $G$6:$G$17, 0)` để tự động đánh thứ hạng từ `1` đến `12` cho cả lớp.
2. **Thống kê tổng học bổng theo từng mức xếp loại bằng `SUMIF`:** Thêm 1 cột `Tổng kinh phí học bổng` vào Bảng Thống Kê Tổng Hợp ở Bước 4 bằng công thức `=SUMIF($I$6:$I$17, L23, $J$6:$J$17)`.
