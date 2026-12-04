---
id: ch5-03
chapterId: ch5
order: 3
title: "Biến, kiểu dữ liệu và cấu trúc rẽ nhánh"
shortTitle: "Biến, Kiểu dữ liệu & Rẽ nhánh"
summary: "Làm chủ biến, hằng số, 4 kiểu dữ liệu cơ sở (Integer, Float, String, Boolean), phép chia nguyên DIV/MOD, bảng chân trị logic AND/OR/NOT và cấu trúc rẽ nhánh IF–ELSE tại độ sâu 8.400m."
status: published
badge: Bài học
badgeVariant: info
tags: [Biến và hằng số, Kiểu dữ liệu, Toán tử logic, Cấu trúc rẽ nhánh, IF-ELSE]
videoUrl: ""
videoCaption: "Video • Biến, kiểu dữ liệu và cấu trúc rẽ nhánh"
videoDuration: "12:00"
practiceId: TH-ALG02
rememberTitle: Ghi nhớ
rememberText: "Phân biệt rõ phép gán (=) và so sánh bằng (==), nắm vững 4 kiểu dữ liệu cơ sở (int, float, str, bool) và luôn đặt điều kiện nghiêm ngặt nhất lên đầu trong chuỗi rẽ nhánh IF – ELSE IF – ELSE."
readingTime: "12 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 5 • RÃNH ĐẠI DƯƠNG"
depth: "8.400m"
---

# Bài 03: Biến, kiểu dữ liệu và cấu trúc rẽ nhánh

🔮 **TẦNG 5 • RÃNH ĐẠI DƯƠNG (6.000–11.000m)** | Chương 5 • Tư duy thuật toán

⏱️ **Thời gian đọc:** 12 phút | 🤿 **Độ sâu trạm học:** `8.400m` | 🧠 **Chủ đề:** Tư duy thuật toán | ✅ **Điều kiện hoàn thành:** Đọc tối thiểu 12 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

1. **Cách học hiệu quả tại trạm `8.400m`:** Hình dung mỗi biến trong bộ nhớ máy tính giống như một chiếc hộp đựng mẫu vật có dán nhãn rõ ràng. Khi học đến phần toán tử logic (`AND`, `OR`, `NOT`) và cấu trúc `IF–THEN–ELSE`, hãy tự thay các giá trị cảm biến khác nhau vào biểu thức để kiểm tra xem luồng chương trình rẽ sang nhánh nào.
2. **Thực hành nhanh:** Tự nhẩm kết quả của các phép chia nguyên (`DIV` / `//`), chia lấy dư (`MOD` / `%`) và bảng chân trị logic trước khi xem đáp số mẫu.
3. **Minh chứng hoàn thành trên TinHocPortal:** Đảm bảo thời gian đọc tối thiểu **12 phút**, cuộn đọc tối thiểu **90% trang** và hoàn thành trọn vẹn **3 câu hỏi tự kiểm tra** ở cuối bài học.

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:

1. Giải thích được vai trò của **Biến (Variable)** và **Hằng số (Constant)** trong bộ nhớ máy tính, đồng thời phân biệt rạch ròi phép gán giá trị với dấu bằng toán học.
2. Lựa chọn đúng **4 kiểu dữ liệu cơ sở** (`Integer`, `Float`, `String`, `Boolean`) phù hợp với bản chất của từng thông tin thực tế.
3. Tính toán chính xác giá trị của các biểu thức kết hợp **toán tử số học**, **toán tử so sánh** và **toán tử logic** (`AND`, `OR`, `NOT`).
4. Thiết kế được **cấu trúc tuần tự** và **cấu trúc rẽ nhánh** (`IF–THEN`, `IF–THEN–ELSE` đơn và lồng nhau) bằng lưu đồ, giả mã và mã Python trực quan.

---

## Liên tưởng đại dương

Tại độ sâu **`8.400m`** dưới lòng Rãnh Đại Dương, tàu lặn tự hành đi ngang qua một cánh đồng **miệng phun thủy nhiệt (Hydrothermal Vents)** kỳ vĩ — nơi dòng nước khoáng nóng hơn `350°C` phun trào giữa làn nước đáy biển lạnh `2°C`. Để thu thập dữ liệu khoa học mà không bị nấu chảy lớp cảm biến mũi tàu, bộ vi xử lý trung tâm phải làm đồng thời hai việc liên tục trong từng mili-giây:

Thứ nhất, nó cần hệ thống **khoang chứa mẫu dữ liệu** ngăn nắp trong bộ nhớ để cất giữ từng thông số khác nhau: số lượng ống mẫu đã lấy (số nguyên), nhiệt độ dòng nước (số thực), mã định danh trạm khảo sát (chuỗi ký tự) và trạng thái cửa khoang kín hay hở (đúng/sai). Thứ hai, dựa trên tổ hợp các thông số ấy, nó phải **ra quyết định rẽ nhánh tức thì**: nếu nhiệt độ vừa cao *và* khoảng cách tới miệng phun quá gần thì lập tức lùi tàu; nếu an toàn thì vươn cánh tay robot thu mẫu. Toàn bộ cơ chế lưu trữ và ra quyết định thông minh đó được xây dựng từ **Biến, Kiểu dữ liệu và Cấu trúc rẽ nhánh**.

---

## 3.1. Biến và Hằng số — Những "ngăn chứa mẫu vật" trong bộ nhớ

Khi thuật toán xử lý dữ liệu, máy tính cần nơi lưu giữ tạm thời các con số đầu vào, kết quả trung gian và kết quả cuối cùng trong bộ nhớ RAM.

* **Biến (Variable):** Là một vùng nhớ được đặt tên (giống như chiếc ngăn chứa mẫu vật có dán nhãn), dùng để lưu trữ giá trị và **giá trị bên trong có thể thay đổi** nhiều lần trong suốt quá trình thuật toán chạy.
* **Hằng số (Constant):** Cũng là vùng nhớ có tên nhưng **giá trị được cố định ngay từ đầu và không được phép thay đổi** trong suốt chương trình (thường viết IN HOA toàn bộ để dễ nhận biết, ví dụ: `GIA_TOC_TRONG_TRUONG = 9.81`, `DO_SAU_TOI_DA = 11000`).

### Quy tắc đặt tên biến sạch và Phép gán giá trị
* **Quy tắc đặt tên:** Tên biến chỉ gồm chữ cái không dấu, chữ số và dấu gạch dưới `_`; **không bắt đầu bằng chữ số**, **không chứa khoảng trắng** và không trùng từ khóa ngôn ngữ. Chuẩn phổ biến dễ đọc nhất là `snake_case` (ví dụ: `do_sau_hien_tai`, `so_mau_da`, `muc_pin`).
* **Bản chất phép gán (`SET x = ...` hoặc `<-`):** Trong thuật toán và lập trình, dấu `=` là **phép gán một chiều từ phải sang trái** (tính giá trị biểu thức bên phải trước, rồi cất kết quả mới đè vào ngăn chứa bên trái), **không phải** phương trình toán học!

```python
# Minh họa sự thay đổi giá trị trong "ngăn chứa" biến so_mau_vat
so_mau_vat = 3               # Ban đầu ngăn chứa giữ số 3
so_mau_vat = so_mau_vat + 1  # Lấy 3 + 1 = 4, rồi cất số 4 đè lại vào ngăn so_mau_vat
print(so_mau_vat)            # Kết quả in ra: 4
```

> [!NOTE]
> Trong toán học phổ thông, viết `x = x + 1` là vô nghiệm. Nhưng trong tư duy thuật toán, câu lệnh `SET x = x + 1` hoàn toàn hợp lệ và cực kỳ phổ biến — nó có nghĩa là: *"Lấy giá trị hiện tại đang nằm trong ngăn `x`, cộng thêm `1`, rồi cập nhật giá trị mới đó trở lại ngăn `x`"*.

---

## 3.2. Bốn kiểu dữ liệu cơ sở (Primitive Data Types)

Không ai đổ mẫu nước biển lỏng vào rổ lưới đựng đá, và bộ nhớ máy tính cũng vậy: mỗi loại dữ liệu có cách biểu diễn nhị phân và tập phép toán riêng. Dưới đây là **4 kiểu dữ liệu nền tảng** xuất hiện trong hầu hết mọi ngôn ngữ lập trình:

| Kiểu dữ liệu | Tên trong Python | Bản chất lưu trữ | Ví dụ thông số tàu lặn `8.400m` | Lưu ý quan trọng khi sử dụng |
| :--- | :---: | :--- | :--- | :--- |
| **Số nguyên** *(Integer)* | `int` | Các số đếm nguyên âm, `0`, nguyên dương (không có phần thập phân). | `so_ong_mau = 12`<br>`do_sau_met = 8400`<br>`chenh_lech = -15` | Dùng cho số đếm, chỉ số thứ tự, năm sinh; tính toán chính xác tuyệt đối. |
| **Số thực** *(Floating-point)* | `float` | Các số có phần thập phân (dấu chấm động `.`). | `nhiet_do = 352.65`<br>`ap_suat_atm = 841.0`<br>`ty_le_oxy = 0.78` | Dùng cho đại lượng đo lường vật lý liên tục, điểm trung bình, tỷ lệ. |
| **Chuỗi ký tự** *(String)* | `str` | Văn bản gồm chữ cái, chữ số, ký hiệu đặt trong cặp dấu nháy kép `"..."` hoặc nháy đơn `'...'`. | `ma_tram = "HADAL-03"`<br>`trang_thai = "An toàn"` | Chuỗi `"8400"` là **văn bản**, không cộng trừ trực tiếp với số `100` nếu chưa ép kiểu! |
| **Logic / Luận lý** *(Boolean)* | `bool` | Chỉ nhận một trong hai giá trị đối lập: **Đúng (`True`)** hoặc **Sai (`False`)**. | `cua_ham_kin = True`<br>`co_ro_ri_nuoc = False` | Là "chìa khóa" điều khiển mọi khối rẽ nhánh `IF` và vòng lặp `WHILE`. |

---

## 3.3. Hệ thống toán tử: Số học, So sánh và Logic

Để biến đổi dữ liệu và đặt điều kiện kiểm tra, thuật toán sử dụng 3 nhóm toán tử cốt lõi:

### 1. Toán tử số học (Arithmetic Operators)
Ngoài 4 phép tính quen thuộc `+`, `-`, `*`, `/` (chia thực), tin học có **2 phép chia nguyên cực kỳ lợi hại** khi xử lý bài toán đổi đơn vị thời gian, kiểm tra chẵn lẻ hoặc tách chữ số:
* **Chia lấy phần nguyên (`DIV` trong giả mã / `//` trong Python):** Ví dụ `135 // 60 = 2` (`135` phút đổi được `2` giờ nguyên).
* **Chia lấy phần dư (`MOD` trong giả mã / `%` trong Python):** Ví dụ `135 % 60 = 15` (còn lẻ `15` phút). Một số `n` là số chẵn khi và chỉ khi `n % 2 == 0`.

### 2. Toán tử so sánh (Comparison Operators)
Gồm: Bằng nhau (`==`), Khác nhau (`!=`), Lớn hơn (`>`), Nhỏ hơn (`<`), Lớn hơn hoặc bằng (`>=`), Nhỏ hơn hoặc bằng (`<=`). Kết quả của phép so sánh **luôn luôn là kiểu `Boolean` (`True` hoặc `False`)**.

### 3. Toán tử logic (`AND`, `OR`, `NOT`) — Ghép nhiều điều kiện phức hợp
Khi một quyết định phụ thuộc đồng thời vào nhiều cảm biến, ta nối các phép so sánh bằng 3 toán tử logic theo **Bảng chân trị (Truth Table)** sau:

| Điều kiện `A` | Điều kiện `B` | `A AND B` *(Cả hai cùng Đúng)* | `A OR B` *(Ít nhất một cái Đúng)* | `NOT A` *(Đảo ngược giá trị `A`)* |
| :---: | :---: | :---: | :---: | :---: |
| `True` | `True` | **`True`** | **`True`** | `False` |
| `True` | `False` | `False` | **`True`** | `False` |
| `False` | `True` | `False` | **`True`** | **`True`** |
| `False` | `False` | `False` | `False` | **`True`** |

* **Ví dụ tàu lặn:** Điều kiện cho phép mở cánh tay thu mẫu vật là:
  `(pin >= 30) AND (nhiet_do_mui_tau < 120) AND (NOT co_canh_bao_va_cham)`
  Chỉ cần **một** trong ba vế vi phạm (ví dụ pin chỉ còn `25%`), toàn bộ cụm `AND` lập tức trả về `False` để bảo vệ tàu!

> [!WARNING]
> **Cạm bẫy kinh điển giữa `=` và `==`:**
> * Một dấu bằng (`=`) dùng để **gán giá trị** (`muc_pin = 50`).
> * Hai dấu bằng liên tiếp (`==`) dùng để **so sánh bằng nhau** (`muc_pin == 50` trả về `True` hoặc `False`). Viết nhầm `=` bên trong điều kiện `if` của Python sẽ gây lỗi cú pháp ngay lập tức!

---

## 3.4. Cấu trúc tuần tự và Cấu trúc rẽ nhánh (`IF–THEN–ELSE`)

Mọi thuật toán trên thế giới, dù phức tạp tới đâu (kể cả phần mềm tự lái tàu ngầm hay hệ thống ngân hàng), đều được lắp ghép từ **3 cấu trúc điều khiển cơ bản**: *Tuần tự*, *Rẽ nhánh* (bài này) và *Vòng lặp* (Bài 04).

### 1. Cấu trúc tuần tự (Sequential Structure)
Các câu lệnh được thực hiện lần lượt từ trên xuống dưới theo một đường thẳng duy nhất, không bỏ sót bước nào (như bài toán tính thời gian lặn và lượng pin tiêu hao ở Bài 01).

### 2. Cấu trúc rẽ nhánh đơn và đủ (`IF–THEN` và `IF–THEN–ELSE`)
* **Dạng thiếu (`IF–THEN`):** Nếu điều kiện `Đúng` thì làm hành động A; nếu `Sai` thì bỏ qua và đi tiếp câu lệnh phía dưới.
* **Dạng đủ (`IF–THEN–ELSE`):** Chọn **1 trong 2 ngả rẽ loại trừ nhau** — nếu điều kiện `Đúng` thì làm nhánh `THEN`, ngược lại (`Sai`) chắc chắn làm nhánh `ELSE`.

### 3. Cấu trúc rẽ nhánh đa tầng / lồng nhau (`IF – ELSE IF – ELSE`)
Khi bài toán có từ **3 mức phân loại trở lên**, ta ghép nối tiếp các điều kiện kiểm tra theo bậc thang. Hãy xét bài toán thực tế tại trạm `8.400m`:

> **Bài toán phân loại mức an toàn nhiệt tại miệng phun thủy nhiệt:**
> Cảm biến đọc nhiệt độ nước bên ngoài vỏ mũi tàu `T` (`°C`) và khoảng cách tới tâm miệng phun `kc` (`mét`):
> 1. Nếu `T >= 300` **hoặc** `kc < 2.0`: Phát lệnh `"MỨC ĐỎ: Lùi tàu khẩn cấp 10m!"`
> 2. Ngược lại, nếu `T >= 100`: Phát lệnh `"MỨC VÀNG: Bật khiên tản nhiệt, chỉ chụp ảnh từ xa"`
> 3. Ngược lại (tức `T < 100` và `kc >= 2.0`): Phát lệnh `"MỨC XANH: Cho phép vươn cánh tay robot thu mẫu"`

#### Lưu đồ khối chuẩn cho rẽ nhánh đa tầng

```mermaid
flowchart TD
    Start(["Bắt đầu"]) --> InputTK[/"Nhập nhiệt độ T (°C) và khoảng cách kc (m)"/]
    InputTK --> Cond1{"T >= 300 OR kc < 2.0 ?"}
    Cond1 -- "Đúng" --> Red[/"Xuất: MỨC ĐỎ - Lùi tàu khẩn cấp 10m!"/]
    Cond1 -- "Sai" --> Cond2{"T >= 100 ?"}
    Cond2 -- "Đúng" --> Yellow[/"Xuất: MỨC VÀNG - Bật khiên tản nhiệt"/]
    Cond2 -- "Sai" --> Green[/"Xuất: MỨC XANH - Vươn cánh tay thu mẫu"/]
    Red --> Stop(["Kết thúc"])
    Yellow --> Stop
    Green --> Stop
```

#### Giả mã và Minh họa Python trực quan

```text
BEGIN
    INPUT T, kc
    IF (T >= 300) OR (kc < 2.0) THEN
        OUTPUT "MỨC ĐỎ: Lùi tàu khẩn cấp 10m!"
    ELSE IF T >= 100 THEN
        OUTPUT "MỨC VÀNG: Bật khiên tản nhiệt, chỉ chụp ảnh từ xa"
    ELSE
        OUTPUT "MỨC XANH: Cho phép vươn cánh tay robot thu mẫu"
    ENDIF
END
```

```python
# Chương trình điều khiển phản ứng tàu lặn trước miệng phun thủy nhiệt
T = 145.5   # Nhiệt độ nước đo được (°C) — kiểu float
kc = 4.5    # Khoảng cách tới miệng phun (m) — kiểu float

if (T >= 300) or (kc < 2.0):
    ket_luan = "MỨC ĐỎ: Lùi tàu khẩn cấp 10m!"
elif T >= 100:
    ket_luan = "MỨC VÀNG: Bật khiên tản nhiệt, chỉ chụp ảnh từ xa"
else:
    ket_luan = "MỨC XANH: Cho phép vươn cánh tay robot thu mẫu"

print(ket_luan)
```

#### Bảng vết dữ liệu qua các nhánh quyết định

| Bộ thử nghiệm | `T` (`°C`) | `kc` (`m`) | `T >= 300 OR kc < 2.0` | `T >= 100` | Nhánh được kích hoạt |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Mẫu 1: Nước nguội nhưng áp quá sát** | `45.0` | `1.2` | `False OR True` → **`True`** | *(Không cần xét)* | **MỨC ĐỎ** *(nhờ vế `kc < 2.0`)* |
| **Mẫu 2: Khoảng cách an toàn, nước nóng vừa** | `145.5` | `4.5` | `False OR False` → `False` | **`True`** | **MỨC VÀNG** |
| **Mẫu 3: Môi trường ổn định hoàn toàn** | `18.0` | `5.0` | `False OR False` → `False` | `False` | **MỨC XANH** |

> [!TIP]
> **Nguyên tắc sắp xếp thứ tự điều kiện trong `IF – ELSE IF – ELSE`:** Luôn đặt điều kiện **nghiêm ngặt nhất / ưu tiên khẩn cấp nhất lên trên đầu**! Chẳng hạn khi xếp loại học lực (`>= 8.5` Giỏi, `>= 7.0` Khá, `>= 5.0` Trung bình), nếu bạn đặt nhầm `if diem >= 5.0:` lên đầu tiên thì sinh viên đạt `9.0` điểm cũng sẽ rơi ngay vào nhánh `Trung bình` và thoát khỏi khối `if`!

---

## Tóm tắt nhanh tại trạm lặn

* **Biến (`Variable`)** là vùng nhớ đặt tên lưu trữ giá trị có thể cập nhật qua phép gán (`=`), còn **Hằng số (`Constant`)** giữ giá trị cố định xuyên suốt chương trình.
* **Bốn kiểu dữ liệu cơ bản** cần phân biệt rõ: `Integer` (số nguyên), `Float` (số thực thập phân), `String` (chuỗi văn bản trong dấu nháy) và `Boolean` (`True` / `False`).
* Phép chia nguyên (`//` hay `DIV`) và chia lấy dư (`%` hay `MOD`), cùng 3 toán tử logic **`AND`** (cùng đúng), **`OR`** (một trong hai đúng), **`NOT`** (phủ định) là nền tảng để viết biểu thức điều kiện.
* **Cấu trúc rẽ nhánh `IF – ELSE IF – ELSE`** kiểm tra điều kiện tuần tự từ trên xuống dưới và **chỉ thực thi duy nhất nhánh đầu tiên** có điều kiện mang giá trị `True`.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Theo dõi đoạn giả mã dưới đây và cho biết sau khi kết thúc, biến `x` và biến `y` lần lượt mang giá trị bao nhiêu?
```text
SET x = 10
SET y = 4
SET x = x + y
SET y = x - y
```

- A. `x = 14`, `y = 6`
- B. `x = 14`, `y = 10`
- C. `x = 10`, `y = 6`
- D. `x = 14`, `y = 14`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B. `x = 14`, `y = 10`**

* **Giải thích:** Hãy lần theo từng bước cập nhật của biến:
  1. Ban đầu: `x = 10`, `y = 4`.
  2. Dòng 3 (`SET x = x + y`): Lấy `10 + 4 = 14`, gán đè vào `x`. Lúc này `x` đã mang giá trị mới là **`14`** (còn `y` vẫn là `4`).
  3. Dòng 4 (`SET y = x - y`): Dùng giá trị **mới nhất** của `x` là `14` trừ đi `y` (`4`), được `14 - 4 = 10`, gán vào `y`. Vậy kết thúc: `x = 14` và `y = 10`.
</details>

---

### Câu 2: Cho trạng thái cảm biến của tàu lặn như sau: `muc_pin = 25`, `ap_suat_on_dinh = True`, `co_vat_can = False`. Giá trị của biểu thức logic `(muc_pin >= 30 OR ap_suat_on_dinh) AND (NOT co_vat_can)` là gì?

- A. `True`
- B. `False`
- C. `"True"` (kiểu chuỗi ký tự)
- D. Báo lỗi vì không thể kết hợp `OR` và `AND` trong cùng một biểu thức

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: A. `True`**

* **Giải thích:** Ta tính giá trị từng ngoặc tròn:
  * Ngoặc thứ nhất: `(muc_pin >= 30 OR ap_suat_on_dinh)` ⇔ `(25 >= 30 OR True)` ⇔ `(False OR True)` = **`True`** (vì phép `OR` chỉ cần ít nhất một vế `True`).
  * Ngoặc thứ hai: `(NOT co_vat_can)` ⇔ `(NOT False)` = **`True`**.
  * Kết hợp hai ngoặc: `True AND True` = **`True`** (kiểu `Boolean`).
</details>

---

### Câu 3: Một bạn sinh viên viết đoạn mã Python để phân loại tầng đại dương theo độ sâu `d` (mét) nhưng kết quả chạy bị sai với độ sâu `d = 8400`:
```python
if d >= 200:
    print("Tầng Ánh Sáng Yếu")
elif d >= 1000:
    print("Tầng Vực Tối")
elif d >= 6000:
    print("Tầng Rãnh Đại Dương")
else:
    print("Tầng Mặt Trời")
```
Khi `d = 8400`, chương trình in ra kết quả gì và nguyên nhân lỗi nằm ở đâu?

- A. In ra `"Tầng Rãnh Đại Dương"` hoàn toàn đúng, không hề có lỗi.
- B. In ra `"Tầng Mặt Trời"` vì `8400` vượt quá giới hạn kiểu số nguyên.
- C. In nhầm ra `"Tầng Ánh Sáng Yếu"` vì điều kiện `d >= 200` quá rộng được đặt ở trên cùng, nuốt mất mọi giá trị lớn hơn như `1000` hay `8400`.
- D. Chương trình in ra đồng thời cả 3 dòng `"Tầng Ánh Sáng Yếu"`, `"Tầng Vực Tối"` và `"Tầng Rãnh Đại Dương"`.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C.**

* **Giải thích:** Cấu trúc `if – elif – else` kiểm tra từ trên xuống dưới và dừng ngay ở nhánh đầu tiên thỏa mãn. Với `d = 8400`, ngay câu lệnh đầu tiên `8400 >= 200` đã trả về `True`, nên máy in ra `"Tầng Ánh Sáng Yếu"` rồi bỏ qua toàn bộ các nhánh `elif` bên dưới! Cách sửa đúng là phải xét ngưỡng chặt nhất trước: kiểm tra `d >= 6000` trước, rồi tới `d >= 1000`, `d >= 200`, và cuối cùng `else` cho `< 200`.
</details>
