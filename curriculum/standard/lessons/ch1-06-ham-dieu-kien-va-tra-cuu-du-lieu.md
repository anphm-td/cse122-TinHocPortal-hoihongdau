---
id: ch1-06
chapterId: ch1
order: 6
title: "Hàm điều kiện và tra cứu dữ liệu"
shortTitle: "Hàm điều kiện & Tra cứu"
summary: "Xây dựng công thức rẽ nhánh với IF, AND, OR, IFS; tổng hợp dữ liệu có điều kiện bằng COUNTIF, SUMIF, SUMIFS; tra cứu liên bảng với VLOOKUP, HLOOKUP, XLOOKUP và xử lý lỗi #N/A bằng IFERROR."
status: published
badge: "Bài học"
badgeVariant: info
tags: ["Excel", "IF/AND/OR", "COUNTIF/SUMIF", "VLOOKUP/XLOOKUP"]
videoUrl: ""
videoCaption: "Video • Bài 06: Hàm điều kiện IF/SUMIF và tra cứu liên bảng VLOOKUP/XLOOKUP"
videoDuration: "15:00"
practiceId: "TH-E01"
rememberTitle: "Ghi nhớ"
rememberText: "Không đặt số trong ngoặc kép trong hàm IF để còn cộng SUM được; luôn nhấn F4 khóa cứng table_array trong VLOOKUP và dùng đối số 0 (FALSE) khi dò mã chính xác, bọc IFERROR sau khi đã kiểm tra công thức đúng."
readingTime: "15 phút"
scrollTarget: "90%"
---

# Bài 06: Hàm điều kiện và tra cứu dữ liệu

 **Thời gian đọc:** 15 phút | **Công cụ:** Excel | **Điều kiện hoàn thành:** Đọc tối thiểu 15 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

- **Cách học hiệu quả:** Đây là bài học trọng tâm bậc nhất của mô-đun Excel thực hành. Hãy mở một bảng tính gồm 2 bảng nhỏ: một bảng danh sách điểm học phần hoặc giao dịch bán hàng chính và một bảng danh mục tra cứu phụ để gõ thử hàm `IF`, `COUNTIF`, `SUMIF` và `VLOOKUP` ngay khi đọc từng mục.
- **Minh chứng hoàn thành học tập:** Đọc tối thiểu **15 phút**, cuộn đọc đạt **90% trang** và trả lời 3 câu hỏi tình huống cuối bài trước khi bước vào [Thực hành TH-E01](../practices/TH-E01.md) và [Thực hành TH-E02](../practices/TH-E02.md).

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:

1. Xây dựng biểu thức ra quyết định tự động bằng hàm `IF`, kết hợp nhiều điều kiện đồng thời bằng `AND`, `OR`, và phân loại nhiều mức bằng `IF` lồng nhau hoặc `IFS`.
2. Tổng hợp số liệu chọn lọc bằng nhóm hàm thống kê có điều kiện `COUNTIF`, `COUNTIFS`, `SUMIF`, `SUMIFS`.
3. Thực hiện dò tìm dữ liệu liên bảng chính xác bằng `VLOOKUP` (theo cột), `HLOOKUP` (theo dòng) và hàm thế hệ mới `XLOOKUP`.
4. Chẩn đoán nguyên nhân gây lỗi `#N/A` khi tra cứu và bọc bẫy lỗi thẩm mỹ bằng hàm `IFERROR`.

---

## Bối cảnh ứng dụng thực tế

Trong quản trị học vụ tại trường đại học hay phân tích kinh doanh tại doanh nghiệp, dữ liệu hiếm khi chỉ dừng ở phép cộng trừ đơn giản. Phòng Đào tạo cần xét tự động điều kiện cấp học bổng (**nếu** điểm học tập `>= 8.0` **và** điểm rèn luyện `>= 85`), thống kê tổng số sinh viên xếp loại Giỏi theo từng khoa; còn bộ phận Kinh doanh cần đối chiếu mã sản phẩm từ hóa đơn bán hàng sang bảng danh mục giá để tự động điền tên hàng, nhóm ngành và đơn giá. Trong **Excel**, bộ hàm logic **`IF / AND / OR`** đảm nhận vai trò ra quyết định theo ngưỡng điều kiện, còn **`VLOOKUP / XLOOKUP`** liên kết dữ liệu chính xác giữa nhiều bảng tính khác nhau.

---

## 6.1. Nhóm hàm Logic và Phân nhánh điều kiện (`IF`, `AND`, `OR`, `IFS`)

### 6.1.1. Hàm `IF` đơn và kết hợp `AND` / `OR`
Cú pháp hàm `IF`:
```excel
=IF(biểu_thức_điều_kiện, giá_trị_nếu_ĐÚNG, giá_trị_nếu_SAI)
```
Trong đó các toán tử so sánh gồm: `=` (bằng), `>` (lớn hơn), `<` (nhỏ hơn), `>=` (lớn hơn hoặc bằng), `<=` (nhỏ hơn hoặc bằng), và `<>` (khác nhau).

Khi bài toán đòi hỏi kiểm tra **nhiều điều kiện cùng lúc**, trong Excel bạn **không viết** `5 <= E2 <= 8` như toán học trên giấy, mà phải dùng hàm `AND` hoặc `OR` đặt ở đối số đầu tiên của `IF`:

| Hàm kết hợp | Cú pháp chuẩn | Quy tắc trả về `TRUE` | Ví dụ thực tế tại Phòng Đào tạo |
| :--- | :--- | :--- | :--- |
| **`AND`** *(Và)* | `AND(đk_1, đk_2, ...)` | Khi **TẤT CẢ** các điều kiện bên trong đều đúng. | Xét qua môn nếu Điểm TB (`F4`) `>= 5.0` **và** không có điểm thành phần nào (`C4, D4, E4`) bị điểm liệt `< 3.0`: `=IF(AND(F4>=5, MIN(C4:E4)>=3), "Đạt", "Chưa đạt")` |
| **`OR`** *(Hoặc)* | `OR(đk_1, đk_2, ...)` | Chỉ cần **ÍT NHẤT 1** điều kiện bên trong đúng. | Cộng điểm ưu tiên nếu sinh viên thuộc diện `"KV1"` **hoặc** có chứng chỉ tiếng Anh `"IELTS"`: `=IF(OR(C4="KV1", D4="IELTS"), 1, 0)` |

### 6.1.2. Xếp loại nhiều mức: `IF` lồng nhau vs `IFS`
Khi cần phân loại từ 3 mức trở lên (ví dụ: *Xuất sắc, Giỏi, Khá, Đạt, Chưa đạt*), hãy kiểm tra tuần tự **từ mức cao nhất giảm dần xuống mức thấp nhất**:

- **Cách truyền thống (`IF` lồng nhau — chạy trên mọi bản Excel):**
  ```excel
  =IF(F4>=9, "Xuất sắc", IF(F4>=8, "Giỏi", IF(F4>=6.5, "Khá", IF(F4>=5, "Đạt", "Chưa đạt"))))
  ```
- **Cách hiện đại (`IFS` — từ Excel 2019 / Microsoft 365, gọn đẹp không lo đếm ngoặc đóng):**
  ```excel
  =IFS(F4>=9, "Xuất sắc", F4>=8, "Giỏi", F4>=6.5, "Khá", F4>=5, "Đạt", TRUE, "Chưa đạt")
  ```
  *(Mẹo: cặp đối số cuối cùng `TRUE, "Chưa đạt"` trong `IFS` đóng vai trò "tất cả các trường hợp còn lại").*

> [!WARNING]
> Mọi chuỗi chữ trả về trong hàm `IF` (như `"Đạt"`, `"Khá"`) bắt buộc phải đặt trong cặp dấu ngoặc kép thẳng `" "`! Ngược lại, nếu giá trị trả về là **con số** (ví dụ thưởng `500000` hoặc hệ số `0.1`), **tuyệt đối KHÔNG đặt trong ngoặc kép** (vì viết `"500000"` sẽ biến kết quả thành chuỗi văn bản `Text`, không thể tính tổng `SUM` ở bước sau!).

---

## 6.2. Thống kê có điều kiện (`COUNTIF`, `SUMIF` và `COUNTIFS`, `SUMIFS`)

Khi bảng dữ liệu bán hàng có 500 giao dịch của 4 khu vực khác nhau, làm sao đếm riêng số đơn hàng tại `"Hà Nội"` hoặc cộng tổng doanh thu riêng của các đơn có số lượng `>= 20`? Hãy dùng bộ hàm thống kê có điều kiện:

| Tên hàm | Cú pháp chuẩn | Chức năng & Quy tắc viết điều kiện (`criteria`) | Ví dụ minh họa thực tế |
| :--- | :--- | :--- | :--- |
| **`COUNTIF`** | `=COUNTIF(vùng_xét, điều_kiện)` | Đếm số ô trong `vùng_xét` thỏa mãn **1 điều kiện**. | Đếm số sinh viên xếp loại `"Giỏi"`: `=COUNTIF($G$4:$G$50, "Giỏi")`; hoặc đếm số đơn hàng có số lượng từ `20` trở lên: `=COUNTIF($D$4:$D$50, ">=20")` |
| **`SUMIF`** | `=SUMIF(vùng_xét_đk, điều_kiện, vùng_tính_tổng)` | Kiểm tra `điều_kiện` trên `vùng_xét_đk`, dòng nào khớp thì cộng giá trị tương ứng bên `vùng_tính_tổng`. | Tính tổng doanh thu (cột `F`) riêng của chi nhánh `"Đà Nẵng"` (cột `C`): `=SUMIF($C$4:$C$50, "Đà Nẵng", $F$4:$F$50)` |
| **`COUNTIFS`** | `=COUNTIFS(vùng_1, đk_1, vùng_2, đk_2, ...)` | Đếm số dòng thỏa mãn đồng thời **nhiều điều kiện**. | Đếm số đơn tại `"Hà Nội"` có số lượng `>= 20`: `=COUNTIFS($C$4:$C$50, "Hà Nội", $D$4:$D$50, ">=20")` |
| **`SUMIFS`** | `=SUMIFS(vùng_tính_tổng, vùng_1, đk_1, vùng_2, đk_2, ...)` | Tính tổng theo **nhiều điều kiện** *(Chú ý: `vùng_tính_tổng` đảo lên đứng ĐẦU TIÊN trong `SUMIFS`!)*. | Tổng doanh thu tại `"TP.HCM"` trong Quý 1: `=SUMIFS($F$4:$F$50, $C$4:$C$50, "TP.HCM", $B$4:$B$50, 1)` |

*(Mẹo nâng cao: Trong `COUNTIF` và `SUMIF`, bạn có thể dùng ký tự đại diện `*` cho chuỗi bất kỳ — ví dụ `"*Laptop*"` sẽ khớp với mọi ô có chứa cụm từ `"Laptop"` ở bất kỳ vị trí nào trong tên sản phẩm!)*

---

## 6.3. Tra cứu dữ liệu liên bảng: `VLOOKUP`, `XLOOKUP` và `INDEX + MATCH`

### 6.3.1. Giải phẫu 4 đối số của hàm `VLOOKUP` (và `HLOOKUP`)
Khi bảng danh mục phụ được trình bày theo **từng cột dọc** (*Vertical*), hàm tra cứu kinh điển là `VLOOKUP`:
```excel
=VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup])
```

1. **`lookup_value` (Giá trị đem đi dò):** Ô chứa mã tra cứu ở bảng chính (ví dụ mã sản phẩm hoặc mã chi nhánh tại ô `B4`). Lưu ý: cột đầu tiên bên trái của bảng phụ cũng phải chứa đúng loại mã này!
2. **`table_array` (Vùng bảng danh mục phụ):** Quét từ cột chứa mã tra cứu đến cột chứa kết quả cần lấy (không cần quét dòng tiêu đề chữ). **BẮT BUỘC nhấn `F4` để khóa tuyệt đối** (ví dụ `$I$4:$K$10`) để khi kéo công thức xuống dưới, khung bảng tra cứu không bị tuột!
3. **`col_index_num` (Số thứ tự cột lấy kết quả):** Đếm từ trái sang phải **bên trong `table_array`**, cột chứa mã dò tìm tính là cột số `1`, cột kế tiếp là số `2`, số `3`...
4. **`[range_lookup]` (Kiểu dò tìm — cực kỳ quan trọng):**
   - **`0` (hoặc `FALSE` — Dò chính xác 100%):** Dùng trong **95% bài toán thực tế** khi tra cứu Mã hàng, Mã chi nhánh, Mã sinh viên, Mã phòng ban. Nếu không tìm thấy mã khớp y hệt, hàm báo `#N/A` ngay để phát hiện sai sót.
   - **`1` (hoặc `TRUE` — Dò xấp xỉ theo ngưỡng cận dưới):** Dùng khi tra bảng bậc thuế thu nhập, bảng mức chiết khấu hoặc xếp loại theo thang điểm mà cột đầu tiên của bảng phụ **đã được sắp xếp tăng dần**.

Nếu bảng danh mục phụ xếp **nằm ngang theo từng dòng** (mã dò nằm ở dòng đầu tiên, kết quả nằm ở dòng `2, 3...`), ta dùng **`HLOOKUP` (*Horizontal Lookup*)** với cấu trúc tương tự: `=HLOOKUP(C4, $B$15:$G$17, 2, 0)`.

> [!TIP]
> Đôi khi mã ở bảng chính cần cắt lấy 2 ký tự đầu hoặc 2 ký tự cuối mới khớp với bảng phụ (ví dụ mã đơn hàng `HN-05` cần lấy `"HN"` để tra ra `"Chi nhánh Hà Nội"`). Hãy kết hợp các hàm cắt chuỗi **`LEFT(B4, 2)`** (lấy 2 ký tự trái), **`RIGHT(B4, 2)`** (lấy 2 ký tự phải) hoặc **`MID(B4, 2, 3)`** đặt ngay vào đối số đầu tiên của `VLOOKUP` hoặc `XLOOKUP`: `=VLOOKUP(LEFT(B4, 2), $I$4:$K$8, 2, 0)`.

### 6.3.2. Làm chủ hàm `XLOOKUP` — Chuẩn tra cứu hiện đại tại doanh nghiệp (Excel 2021 / Microsoft 365)

Tại các doanh nghiệp hiện đại dùng **Excel 2021** hoặc **Microsoft 365**, **`XLOOKUP`** đã trở thành hàm tra cứu chủ lực thay thế cho cả `VLOOKUP` lẫn `HLOOKUP` vì giải quyết dứt điểm 4 nhược điểm lớn của `VLOOKUP` (không phải đếm cột, không sợ chèn thêm cột giữa bảng phụ, dò ngược được từ phải sang trái và mặc định dò chính xác an toàn):

```excel
=XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode])
```

| Đối số của `XLOOKUP` | Bắt buộc? | Ý nghĩa & Giá trị thường dùng trong công việc |
| :--- | :---: | :--- |
| **1. `lookup_value`** | Có | Giá trị/mã cần đi dò (ví dụ `B4`). |
| **2. `lookup_array`** | Có | Cột (hoặc dòng) **duy nhất** chứa danh sách mã tra cứu (ví dụ `$J$4:$J$50`). Nhớ khóa `F4`! |
| **3. `return_array`** | Có | Cột (hoặc nhiều cột liền kề) chứa kết quả cần trả về (ví dụ `$I$4:$I$50` nằm bên trái, hoặc `$K$4:$L$50` để trả về liền 2 cột Tên hàng + Đơn giá!). |
| **4. `[if_not_found]`** | Tùy chọn | Chuỗi hoặc số trả về khi không tìm thấy mã (ví dụ `"Mã chưa đăng ký"` hoặc `0`) — thay thế gọn cho việc phải bọc `IFERROR` ở bên ngoài! |
| **5. `[match_mode]`** | Tùy chọn | Mặc định là **`0` (Dò chính xác)**. Dùng **`-1`** cho dò ngưỡng cận dưới (tra bậc thuế/chiết khấu mà không sợ quên sắp xếp bảng!), **`1`** cho cận trên, **`2`** khi dùng ký tự đại diện `*`, `?`. |
| **6. `[search_mode]`** | Tùy chọn | Mặc định là **`1`** (tìm từ trên xuống). Dùng **`-1`** (tìm từ dưới lên) khi cần lấy **đơn giá hoặc giao dịch cập nhật gần nhất** trong nhật ký dữ liệu! |

**4 kịch bản ứng dụng `XLOOKUP` thực tế ngay ngày đầu đi làm:**
- **Tra cứu chuẩn + tự bẫy lỗi gọn gàng:** `=XLOOKUP(B4, $I$4:$I$20, $K$4:$K$20, "Chưa có mã")`
- **Tra ngược từ phải sang trái (cột Mã ở `J`, lấy Tên nhân viên ở cột `I` bên trái):** `=XLOOKUP(B4, $J$4:$J$50, $I$4:$I$50, "Không tìm thấy")` *(điều `VLOOKUP` không thể làm trực tiếp!)*.
- **Trả về đồng thời nhiều cột liên tiếp (Dynamic Array):** Đặt tại `C4` công thức `=XLOOKUP(B4, $I$4:$I$20, $J$4:$K$20, "")` sẽ tự tràn kết quả Tên sản phẩm sang `C4` và Đơn giá sang `D4`.
- **Lấy mức giá mới nhất từ cuối bảng lịch sử giá lên:** `=XLOOKUP(B4, $I$4:$I$500, $K$4:$K$500, 0, 0, -1)` (nhờ `search_mode = -1`).

### 6.3.3. Bộ đôi `INDEX + MATCH` cho môi trường doanh nghiệp dùng Excel phiên bản cũ

Nhiều doanh nghiệp, ngân hàng hoặc cơ quan hành chính vẫn đang vận hành **Excel 2016 / 2019** chưa có hàm `XLOOKUP` (nếu mở file chứa `XLOOKUP` trên máy cũ, Excel sẽ báo lỗi `#NAME?`). Trong môi trường đó, bộ đôi **`INDEX + MATCH`** chính là kỹ năng sống còn giúp bạn vừa tra cứu linh hoạt như `XLOOKUP` vừa tương thích 100% mọi phiên bản Excel:

- **`MATCH(lookup_value, lookup_array, 0)`:** Tìm xem mã ở `lookup_value` nằm ở **vị trí dòng thứ mấy** (trả về một số nguyên, ví dụ dòng số `7`) trong cột `lookup_array` (đối số `0` là dò chính xác).
- **`INDEX(return_array, row_num)`:** Đi tới đúng dòng thứ `row_num` trong cột kết quả `return_array` và lấy ra giá trị tại đó.

**Công thức kết hợp chuẩn (tra ngược từ cột Mã `$J$4:$J$50` sang cột Tên ở bên trái `$I$4:$I$50`):**
```excel
=INDEX($I$4:$I$50, MATCH(B4, $J$4:$J$50, 0))
```
Ngoài khả năng **tra ngược sang trái**, `INDEX + MATCH` còn **không bao giờ bị sai lệch khi đồng nghiệp chèn thêm cột mới ở giữa bảng phụ** vì bạn tham chiếu trực tiếp vào hai cột rời nhau thay vì gõ cứng số thứ tự cột (`col_index_num`) như `VLOOKUP`.

**Bảng chọn nhanh công cụ tra cứu phù hợp môi trường làm việc:**

| Tiêu chí so sánh | `VLOOKUP` | `INDEX + MATCH` | `XLOOKUP` |
| :--- | :---: | :---: | :---: |
| **Tra ngược từ phải sang trái** | Không | Có | Có |
| **An toàn khi chèn thêm cột vào bảng phụ** | Dễ hỏng (`col_index_num` cố định) | An toàn | An toàn |
| **Mặc định dò chính xác (`0`)** | Không (phải tự gõ `0`) | Phải tự gõ `0` trong `MATCH` | Có (mặc định `0`) |
| **Tích hợp sẵn xử lý lỗi `#N/A`** | Không (phải bọc `IFERROR`) | Không (phải bọc `IFERROR`) | Có (đối số thứ 4) |
| **Tương thích Excel 2016 / 2019** | Tương thích 100% | Tương thích 100% | Không (chỉ từ Excel 2021 / 365) |

---

## 6.4. Chẩn đoán lỗi `#N/A` và Bẫy lỗi thẩm mỹ bằng `IFERROR`

Khi dùng `VLOOKUP` hoặc `INDEX + MATCH` mà nhận về mã **`#N/A`** (*Not Available* — Không tìm thấy), đừng vội xóa công thức! Hãy kiểm tra ngay 4 nguyên nhân phổ biến nhất ngoài thực tế:

1. **Quên nhấn `F4` khóa `table_array` / `lookup_array`:** Dòng đầu tiên chạy đúng, nhưng từ dòng thứ 3 trở đi vùng bảng tra bị trượt tuột xuống vùng ô trống!
2. **Dư dấu cách thừa (*Trailing Space*):** Ô bảng chính gõ `"HN "` (có 1 dấu cách vô hình ở cuối) còn bảng phụ là `"HN"`. Dùng hàm `TRIM(B4)` để gọt sạch khoảng trắng thừa.
3. **Lệch kiểu Số và Chuỗi (`Number` vs `Text`):** Một bên mã `101` là số (căn phải), bên kia `'101` là chuỗi (căn trái). Có thể ép kiểu nhanh bằng `VALUE(RIGHT(B4,2))` nếu bảng phụ lưu kiểu số.
4. **Mã đó thực sự là mã mới chưa có trong danh mục:** Để bảng báo cáo không hiện chữ `#N/A` thô cứng (và không làm hỏng hàm `SUM` ở cuối cột), hãy dùng đối số thứ 4 của `XLOOKUP` hoặc bọc ngoài `VLOOKUP` / `INDEX + MATCH` bằng hàm **`IFERROR`**:

```excel
=IFERROR(VLOOKUP(B4, $I$4:$K$10, 2, 0), "Chưa cập nhật")
```
*(Nếu tra cứu thành công, Excel trả về kết quả bình thường; nếu vướng bất kỳ lỗi nào, Excel hiển thị dòng chữ `"Chưa cập nhật"` hoặc trả về số `0`).*

> [!IMPORTANT]
> Chỉ bọc `IFERROR` (hoặc điền đối số `[if_not_found]` trong `XLOOKUP`) **sau khi** bạn đã kiểm tra chắc chắn công thức gốc viết đúng cú pháp và đã khóa địa chỉ tuyệt đối `$` đầy đủ! Nếu bọc `IFERROR` ngay từ đầu khi quên khóa `$I$4:$K$10`, `IFERROR` sẽ che giấu luôn lỗi trượt bảng thành `"Chưa cập nhật"` khiến bạn tưởng nhầm dữ liệu bị thiếu.

---

## 6.5. Ứng dụng AI hỗ trợ nhanh và cách tự kiểm tra

Khi gặp một công thức lồng nhiều tầng `IF/AND/OR` từ đồng nghiệp hoặc cần chuyển đổi nhanh bảng tính từ `VLOOKUP` sang `XLOOKUP` (hoặc ngược lại sang `INDEX + MATCH` cho đối tác dùng Excel 2016), bạn hãy dùng kỹ thuật **`Explain this formula`** theo **khung đặt lệnh 4 phần CGSE**:

**Ví dụ Prompt mẫu theo khung CGSE (`Explain this formula` & chuyển đổi hàm tra cứu):**

```text
[Context] Tôi đang kiểm tra file báo cáo doanh số trên Microsoft Excel 2019 (chưa có XLOOKUP, máy dùng dấu phẩy "," ngăn cách đối số). Công thức VLOOKUP cũ đang bị lỗi #N/A ở nhiều dòng và không tra ngược được sang cột bên trái.
[Goal] Hãy thực hiện "Explain this formula" cho công thức dưới đây, giải thích nguyên nhân lỗi #N/A có thể xảy ra và viết lại thành 2 phiên bản: (1) dùng INDEX + MATCH chạy được trên Excel 2019 và (2) dùng XLOOKUP cho bản Microsoft 365.
[Source] Cấu trúc bảng (đã ẩn dữ liệu thật): Sheet "GiaoDich" có B4 là Mã SP dạng "HN-102"; Sheet "DanhMuc" có cột C ($C$4:$C$50) là Mã SP 2 chữ cái đầu (ví dụ "HN"), cột A ($A$4:$A$50) là Tên chi nhánh. Công thức cũ: =VLOOKUP(LEFT(B4,2), DanhMuc!A4:C50, 1, 1).
[Expectations] Chỉ rõ 3 lỗi trong công thức cũ, cung cấp công thức sạch kèm TRIM để lọc dấu cách thừa, và chỉ hướng dẫn bọc IFERROR ở bước kiểm tra cuối cùng. Không tự thêm cột không tồn tại trong nguồn.
```

**Quy trình tự kiểm tra bắt buộc (mọi đầu ra AI chỉ là bản nháp):**

1. **Ẩn danh dữ liệu bảng tính trước khi hỏi AI:** Không tải nguyên file Excel chứa bảng lương, danh sách khách hàng hay dữ liệu kinh doanh mật lên AI công cộng; chỉ mô tả tên Sheet, địa chỉ cột và 1–2 ví dụ mã giả lập.
2. **Kiểm thử đủ 3 kịch bản biên ngay trên Excel:** Sau khi dán công thức AI gợi ý, thử trực tiếp với: (a) một mã hợp lệ đầu bảng và cuối bảng, (b) một mã cố tình thêm dấu cách thừa ở cuối để kiểm tra `TRIM`, và (c) một mã không tồn tại để xác nhận cơ chế xử lý `#N/A` hoạt động đúng sau khi đã khóa đủ dấu `$`.
3. **Xác minh tương thích phiên bản và đối chiếu nguồn gốc sơ cấp:** Kiểm tra lại xem người nhận file dùng Excel bản nào (`XLOOKUP` vs `INDEX + MATCH`) và đối chiếu kết quả xếp loại, học bổng hay đơn giá của ít nhất 3 dòng mẫu với bảng quy định/bảng giá gốc sơ cấp trước khi chốt báo cáo.

---

## Tóm tắt trọng tâm bài học

- **Kết hợp điều kiện chuẩn xác:** Dùng `AND(...)` khi cần thỏa đồng thời mọi điều kiện, `OR(...)` khi chỉ cần thỏa ít nhất 1 điều kiện; không đặt số trong ngoặc kép `" "` nếu còn dùng để tính toán tiếp.
- **Thống kê chọn lọc với `COUNTIF` / `SUMIF`:** Nhớ cố định vùng dữ liệu bằng `F4` nếu bạn kéo công thức sang các dòng tiêu chí thống kê kế tiếp; điều kiện có dấu so sánh phải đặt trong ngoặc kép như `">=8.0"`.
- **Chọn đúng công cụ tra cứu theo môi trường làm việc:** Dùng **`XLOOKUP`** làm chuẩn hiện đại (Excel 2021/365) nhờ tra 2 chiều, mặc định dò chính xác và tích hợp `[if_not_found]`; dùng **`INDEX + MATCH`** cho doanh nghiệp dùng Excel cũ khi cần tra ngược hoặc chống vỡ khi chèn cột; luôn nhấn `F4` khóa vùng bảng tra với `VLOOKUP`.
- **Hoàn thiện báo cáo bằng `IFERROR`:** Bọc `=IFERROR(công_thức, giá_trị_thay_thế)` ở bước cuối sau khi đã xác minh công thức chạy đúng.
- **Giải mã & chuyển đổi công thức với AI theo khung CGSE:** Dùng `Explain this formula` trên cấu trúc cột ẩn danh, kiểm thử đủ 3 trường hợp biên và đối chiếu lại với bảng quy định gốc.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Để xét học bổng Khuyến khích học tập cho sinh viên có Điểm trung bình (`F5`) từ `8.0` trở lên VÀ Điểm rèn luyện (`G5`) từ `85` trở lên (nếu thỏa mãn thưởng `1500000`, ngược lại trả về `0`), công thức nào sau đây viết ĐÚNG để cột thưởng vẫn cộng tổng `SUM` được?
- A. `=IF(F5>=8.0 AND G5>=85, 1500000, 0)`
- B. `=IF(AND(F5>=8, G5>=85), "1500000", "0")`
- C. `=IF(AND(F5>=8, G5>=85), 1500000, 0)`
- D. `=IF(OR(F5>=8, G5>=85), 1500000, 0)`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C (`=IF(AND(F5>=8, G5>=85), 1500000, 0)`).**

- Trong Excel, `AND` là một hàm độc lập viết dạng `AND(đk1, đk2)` chứ không viết xen giữa như phương án A. Đồng thời con số tiền thưởng `1500000` và `0` không được đặt trong ngoặc kép (phương án B biến số thành chuỗi văn bản làm hàm `SUM` bằng `0`).
</details>

### Câu 2: Bạn dùng công thức `=VLOOKUP(B4, I4:K12, 3, 0)` tại ô `D4` thì ra kết quả đúng, nhưng khi kéo Fill Handle xuống đến `D15` thì nhiều ô báo lỗi `#N/A` dù mã tra cứu rõ ràng có tồn tại trong bảng phụ `I4:K12`. Nguyên nhân là gì?
- A. Đối số cuối cùng phải sửa từ `0` thành `1`.
- B. Bạn quên khóa địa chỉ tuyệt đối cho vùng bảng phụ (`$I$4:$K$12`), khiến khi kéo xuống `D15` vùng bảng tra đã bị trôi tuột xuống `I15:K23` (vùng trắng)!
- C. Phải đổi sang hàm `HLOOKUP`.
- D. Số thứ tự cột `3` vượt quá giới hạn của Excel.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B.**

- Đây là lỗi phổ biến số 1 khi viết `VLOOKUP`! Bảng danh mục phụ luôn nằm cố định một chỗ, do đó bắt buộc phải khóa tuyệt đối thành `=VLOOKUP(B4, $I$4:$K$12, 3, 0)` trước khi sao chép công thức xuống các dòng dưới.
</details>

### Câu 3: Cột `C` (`C4:C100`) lưu Tên chi nhánh, cột `E` (`E4:E100`) lưu Mức chiết khấu (%), cột `F` (`F4:F100`) lưu Số lượng sản phẩm bán ra. Để tính TỔNG số lượng sản phẩm bán ra của các đơn hàng có Mức chiết khấu lớn hơn `10`, bạn viết công thức nào?
- A. `=COUNTIF(E4:E100, ">10")`
- B. `=SUMIF(E4:E100, >10, F4:F100)`
- C. `=SUMIF(E4:E100, ">10", F4:F100)`
- D. `=SUMIF(F4:F100, ">10", E4:E100)`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C (`=SUMIF(E4:E100, ">10", F4:F100)`).**

- Trong hàm `SUMIF(range, criteria, sum_range)`: đối số 1 là vùng xét điều kiện (`E4:E100` — Mức chiết khấu), đối số 2 là biểu thức điều kiện đặt trong ngoặc kép `">10"`, và đối số 3 là vùng cần cộng giá trị (`F4:F100` — Số lượng sản phẩm).
</details>
