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
oceanLayer: "TẦNG 1 • MẶT TRỜI"
depth: "140m"
---

# Thực hành TH-E01: Lập bảng điểm và thống kê kết quả học tập

 **Thời lượng:** 45 phút | **Độ sâu nhiệm vụ:** 140m | **Công cụ:** Excel | **Bài học liên quan:** Bài 05, Bài 06

---

## Bối cảnh nhiệm vụ đại dương

Trước khi được phép lặn sâu xuống ranh giới **140m – 200m**, toàn bộ 12 học viên mới của Trạm Hải dương học TinHocPortal vừa trải qua kỳ sát hạch **Khóa Huấn luyện Kỹ thuật Lặn & Vận hành Cảm biến Cơ bản** gồm 3 học phần: *Lý thuyết Hải dương*, *Kỹ thuật An toàn Áp suất* và *Thực hành Lặn biển mở*. Ban Đào tạo giao cho bạn xây dựng **Bảng Điểm Tổng Kết & Thống Kê Cấp Chứng Chỉ Tự Động** trên Excel: tự động nhân trọng số cố định, làm tròn điểm chuẩn xác, kiểm tra điều kiện chống điểm liệt bằng `IF` + `AND`, phân hạng chứng chỉ và lập bảng tổng hợp tỷ lệ đạt toàn khóa!

---

## Mục tiêu thực hành

1. Thiết kế bố cục bảng tính chuyên nghiệp và sử dụng **địa chỉ tuyệt đối (`$D$3`, `$E$3`, `$F$3`)** kết hợp hàm `ROUND` để tính Điểm tổng kết theo hệ số trọng số.
2. Áp dụng hàm logic `IF` kết hợp `AND` và `MIN` để xét điều kiện Đạt/Chưa đạt có kiểm soát ngưỡng điểm liệt an toàn lặn.
3. Xây dựng công thức phân loại hạng chứng chỉ **4 mức rõ ràng** (*Hạng Giỏi, Hạng Khá, Hạng Tiêu chuẩn, Học lại*) bằng `IF` lồng nhau hoặc `IFS`.
4. Tổng hợp báo cáo thống kê tự động bằng nhóm hàm `MAX`, `MIN`, `AVERAGE`, `COUNT`, `COUNTIF` và tô màu cảnh báo bằng `Conditional Formatting`.

---

## Dữ liệu & Chuẩn bị đầu vào

Mở **Microsoft Excel**, đổi tên Sheet đầu tiên thành **`BangDiem_KhoaLan`** và nhập dữ liệu thô theo đúng tọa độ dòng – cột gợi ý dưới đây để dễ đối chiếu công thức:

### 1. Bảng tham số Hệ số trọng số (Đặt tại dòng `2` và `3`)
- Ô `A1`: **`BẢNG ĐIỂM SÁT HẠCH KHÓA HUẤN LUYỆN LẶN HẢI DƯƠNG CSE122 - ĐỢT 1`**
- Dòng `3` lưu hệ số thành phần (tổng bằng `100%` tức `1.0`):
  - Ô `C3`: `Hệ số môn:` | Ô **`D3`**: **`0.2`** *(Lý thuyết 20%)* | Ô **`E3`**: **`0.3`** *(An toàn 30%)* | Ô **`F3`**: **`0.5`** *(Thực hành 50%)*

### 2. Bảng danh sách điểm thành phần (Tiêu đề cột đặt tại dòng `5`, dữ liệu từ dòng `6` đến dòng `17`)

| Ô / Cột `A` (`STT`) | Cột `B` (`Ma_HV`) | Cột `C` (`Ho_Ten`) | Cột `D` (`Ly_Thuyet`) | Cột `E` (`An_Toan`) | Cột `F` (`Thuc_Hanh`) | Cột `G` (`Diem_TK`) | Cột `H` (`Ket_Qua`) | Cột `I` (`Hang_Chung_Chi`) | Cột `J` (`Hoc_Bong`) |
| :---: | :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | `HV-01` | Trần Minh Khôi | 8.5 | 9.0 | 9.2 | *(Tính)* | *(Tính)* | *(Tính)* | *(Tính)* |
| 2 | `HV-02` | Lê Thu Hà | 9.0 | 8.5 | 8.6 | *(Tính)* | *(Tính)* | *(Tính)* | *(Tính)* |
| 3 | `HV-03` | Nguyễn Quốc Bảo | 7.0 | 7.5 | 8.0 | *(Tính)* | *(Tính)* | *(Tính)* | *(Tính)* |
| 4 | `HV-04` | Phạm Gia Hân | 8.0 | 3.5 | 7.5 | *(Tính)* | *(Tính)* | *(Tính)* | *(Tính)* |
| 5 | `HV-05` | Vũ Hoàng Nam | 6.5 | 6.0 | 5.8 | *(Tính)* | *(Tính)* | *(Tính)* | *(Tính)* |
| 6 | `HV-06` | Đặng Ngọc Ánh | 9.5 | 9.2 | 9.4 | *(Tính)* | *(Tính)* | *(Tính)* | *(Tính)* |
| 7 | `HV-07` | Hoàng Đức Anh | 4.5 | 5.0 | 4.2 | *(Tính)* | *(Tính)* | *(Tính)* | *(Tính)* |
| 8 | `HV-08` | Bùi Thanh Thảo | 7.5 | 8.0 | 7.2 | *(Tính)* | *(Tính)* | *(Tính)* | *(Tính)* |
| 9 | `HV-09` | Đỗ Tuấn Kiệt | 5.5 | 6.0 | 5.0 | *(Tính)* | *(Tính)* | *(Tính)* | *(Tính)* |
| 10 | `HV-10` | Ngô Phương Linh | 8.2 | 8.8 | 8.4 | *(Tính)* | *(Tính)* | *(Tính)* | *(Tính)* |
| 11 | `HV-11` | Lý Gia Huy | 6.0 | 7.0 | 3.8 | *(Tính)* | *(Tính)* | *(Tính)* | *(Tính)* |
| 12 | `HV-12` | Trương Mỹ Duyên | 7.8 | 8.2 | 8.5 | *(Tính)* | *(Tính)* | *(Tính)* | *(Tính)* |

*(Lưu ý kiểm tra: Đảm bảo các con số điểm tự động căn phải trong ô! Nếu máy bạn dùng dấu phẩy thập phân kiểu Việt Nam, hãy nhập `8,5` thay cho `8.5`).*

---

## Hướng dẫn thực hiện từng bước

### Bước 1: Tính Điểm Tổng Kết (`Diem_TK`) với Địa chỉ tuyệt đối & hàm `ROUND`
Quy chế khóa học: Điểm tổng kết bằng `Lý thuyết * Hệ số LT + An toàn * Hệ số AT + Thực hành * Hệ số TH`, và làm tròn thực đến **1 chữ số thập phân**.
1. Đặt con trỏ tại ô **`G6`** (dòng của học viên đầu tiên `Trần Minh Khôi`) và nhập công thức:
   ```excel
   =ROUND(D6*$D$3 + E6*$E$3 + F6*$F$3, 1)
   ```
   *(Nhớ dùng phím `F4` hoặc `Fn + F4` để khóa chặt 3 ô hệ số `$D$3`, `$E$3`, `$F$3`!).*
2. Nhấn `Enter` (kết quả của `HV-01` sẽ ra đúng **`9.0`**), sau đó nhấp đúp vào dấu cộng đen góc dưới phải ô `G6` (**Fill Handle**) để điền tự động đến `G17`.
3. Ở dòng `18` ngay dưới bảng, lập 3 dòng thống kê nhanh cho từng cột điểm (`D` đến `G`):
   - Dòng `18` (*Điểm trung bình lớp*): tại `D18` gõ `=ROUND(AVERAGE(D6:D17), 2)` rồi kéo ngang sang `G18`.
   - Dòng `19` (*Điểm cao nhất*): tại `D19` gõ `=MAX(D6:D17)` rồi kéo ngang sang `G19`.
   - Dòng `20` (*Điểm thấp nhất*): tại `D20` gõ `=MIN(D6:D17)` rồi kéo ngang sang `G20`.

### Bước 2: Xét Kết quả Đạt / Chưa đạt có kiểm soát Điểm liệt An toàn (`IF` + `AND`)
Vì an toàn dưới áp suất nước là tối thượng, học viên chỉ được công nhận **`"Đạt"`** khi thỏa mãn **ĐỒNG THỜI 2 điều kiện**:
- Điểm tổng kết (`G6`) **`>= 5.0`**
- **VÀ** không có bất kỳ môn thành phần nào (`D6, E6, F6`) bị dưới **`4.0`** (tức điểm thấp nhất trong 3 môn `MIN(D6:F6) >= 4.0`). Ngược lại ghi **`"Chưa đạt"`**.

1. Tại ô **`H6`**, nhập công thức:
   ```excel
   =IF(AND(G6>=5, MIN(D6:F6)>=4), "Đạt", "Chưa đạt")
   ```
2. Sao chép công thức từ `H6` xuống `H17`.
3. **Kiểm chứng quan trọng:** Hãy nhìn vào dòng của `HV-04 (Phạm Gia Hân)` và `HV-11 (Lý Gia Huy)`: dù `Diem_TK` của hai bạn đều trên `5.0` (`6.4` và `5.2`), nhưng do vướng môn An toàn `3.5` và Thực hành `3.8` (`< 4.0`) nên cột `Ket_Qua` tự động bắt chính xác là **`"Chưa đạt"`**!

> [!IMPORTANT]
> Đây chính là lý do ngoài thực tế luôn phải kết hợp `AND` kiểm tra điểm liệt: ở Bước 3 kế tiếp, khi xét **Hạng chứng chỉ**, bạn phải kiểm tra xem học viên đã `"Đạt"` ở cột `H` hay chưa trước khi xét mức điểm tổng kết (nếu không `Phạm Gia Hân` có điểm TB `6.4` dù bị điểm liệt vẫn được cấp nhầm chứng chỉ!).

### Bước 3: Phân loại Hạng Chứng Chỉ 4 mức (`IF` lồng nhau) & Xét Học bổng Thiết bị
1. **Quy tắc cột `Hang_Chung_Chi` (Ô `I6`) — 4 mức rõ ràng:**
   - Trước hết nếu `H6="Chưa đạt"` thì trả về **`"Học lại"`**.
   - Ngược lại (đã `"Đạt"`), xét theo `G6`: nếu `>= 8.0` → **`"Hạng Giỏi"`**; nếu `>= 6.5` → **`"Hạng Khá"`**; còn lại (`>= 5.0`) → **`"Hạng Tiêu chuẩn"`**.
   - Nhập công thức tại ô **`I6`** và kéo xuống `I17`:
     ```excel
     =IF(H6="Chưa đạt", "Học lại", IF(G6>=8, "Hạng Giỏi", IF(G6>=6.5, "Hạng Khá", "Hạng Tiêu chuẩn")))
     ```
2. **Quy tắc cột `Hoc_Bong` (Ô `J6`):**
   - Học viên đạt `"Hạng Giỏi"` có `Diem_TK >= 9.0` được thưởng `2000000`; đạt `"Hạng Giỏi"` có `Diem_TK < 9.0` **và** điểm Thực hành (`F6`) từ `8.5` trở lên được thưởng `1000000`; các trường hợp còn lại nhận `0`.
   - Nhập công thức tại ô **`J6`** (tuyệt đối không để số tiền trong ngoặc kép!):
     ```excel
     =IF(AND(I6="Hạng Giỏi", G6>=9), 2000000, IF(AND(I6="Hạng Giỏi", F6>=8.5), 1000000, 0))
     ```
   - Kéo công thức xuống `J17`, tính tổng quỹ học bổng tại ô `J18` bằng `=SUM(J6:J17)` (kết quả đối chiếu đúng **`6,000,000`** VNĐ) và định dạng tiền tệ dấu phẩy hàng nghìn (`#,##0`).

### Bước 4: Lập Bảng Thống Kê Tổng Hợp 4 mức bằng `COUNTIF` & Tô màu Cảnh báo
1. Ở khu vực dòng `22` đến `27` (hoặc bên phải bảng chính tại cột `L:N`), tạo **Bảng Thống Kê Chất Lượng Đào Tạo** gồm 3 cột: `Hạng chứng chỉ` (`L23:L26`), `Số lượng HV` (`M23:M26`), và `Tỷ lệ %` (`N23:N26`):
   - Nhập đúng **4 nhãn** tại `L23:L26` khớp chính xác từng dấu tiếng Việt với cột `I`: `Hạng Giỏi`, `Hạng Khá`, `Hạng Tiêu chuẩn`, `Học lại`.
   - Tại ô **`M23`**, dùng `COUNTIF` kết hợp khóa tuyệt đối vùng xét:
     ```excel
     =COUNTIF($I$6:$I$17, L23)
     ```
     Kéo xuống `M26`, và tại `M27` dùng `=SUM(M23:M26)` kiểm tra tổng có khớp đúng **`12`** học viên hay không! *(Kết quả đối chiếu: Hạng Giỏi `5`, Hạng Khá `2`, Hạng Tiêu chuẩn `2`, Học lại `3`.)*
   - Tại ô **`N23`**, tính tỷ lệ phần trăm `=M23/$M$27`, định dạng kiểu **Percentage (`%`)** lấy 1 số lẻ (`0.0%`) và kéo xuống `N26`.
2. **Định dạng có điều kiện (`Conditional Formatting`):**
   - Bôi đen vùng điểm thành phần `D6:F17` → `Home → Conditional Formatting → Highlight Cells Rules → Less Than...` → nhập `4` → chọn *Light Red Fill with Dark Red Text* để làm nổi bật ngay các ô bị điểm liệt!
   - Bôi đen cột `H6:H17` → `Highlight Cells Rules → Equal To...` → nhập `Chưa đạt` → tô nền vàng cảnh báo.

> [!TIP]
> Trong công thức `=COUNTIF($I$6:$I$17, L23)` ở Bước 4, việc truyền trực tiếp ô địa chỉ `L23` thay vì gõ cứng chuỗi `"Hạng Giỏi"` giúp bạn chỉ cần viết công thức **1 lần duy nhất** rồi kéo xuống cho cả 4 mức xếp loại!

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

- **Tên file nộp:** `CSE122_C1_TH-E01_MSSV_HoTen.xlsx`

| STT | Hạng mục đánh giá nghiệm thu | Yêu cầu kỹ thuật kiểm tra | Điểm tối đa |
| :---: | :--- | :--- | :---: |
| **1** | Điểm tổng kết & Khóa địa chỉ | Dùng đúng `$D$3, $E$3, $F$3` kết hợp `ROUND(..., 1)`; tính đúng `AVERAGE`, `MAX`, `MIN` cuối bảng | **2.5 điểm** |
| **2** | Xét Đạt/Chưa đạt có điểm liệt | Dùng `IF` + `AND` bắt chính xác 2 trường hợp điểm liệt `< 4.0` của `HV-04` và `HV-11` | **2.5 điểm** |
| **3** | Phân hạng chứng chỉ 4 mức & Học bổng | Xếp loại đúng 4 mức rõ ràng (`Hạng Giỏi`, `Hạng Khá`, `Hạng Tiêu chuẩn`, `Học lại`), không cấp nhầm cho người bị điểm liệt; học bổng kiểu Số cộng `SUM = 6,000,000` | **2.5 điểm** |
| **4** | Bảng thống kê `COUNTIF` & Thẩm mỹ | Bảng tổng hợp khớp đúng 4 mức & tỷ lệ `%` tổng bằng `100%`, áp dụng `Conditional Formatting` rõ nét | **2.5 điểm** |
| **Tổng** | **Điểm hoàn thành nhiệm vụ TH-E01** | **Đạt yêu cầu qua trạm từ 8.0/10 điểm** | **10.0 điểm** |

---

## Thử thách lặn sâu hơn (Nâng cao)

1. **Xếp thứ hạng học viên trong khóa bằng hàm `RANK.EQ`:** Chèn thêm cột `Xep_Hang` kế bên `Diem_TK` và dùng công thức `=RANK.EQ(G6, $G$6:$G$17, 0)` để tự động đánh thứ hạng từ `1` đến `12` cho cả đoàn.
2. **Thống kê tổng học bổng theo từng hạng bằng `SUMIF`:** Thêm 1 cột `Tổng kinh phí thưởng` vào Bảng Thống Kê Tổng Hợp ở Bước 4 bằng công thức `=SUMIF($I$6:$I$17, L23, $J$6:$J$17)`.
