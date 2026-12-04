---
id: ch5-06
chapterId: ch5
order: 6
title: "Kiểm thử, gỡ lỗi và tối ưu hóa thuật toán"
shortTitle: "Kiểm thử, Gỡ lỗi & Tối ưu"
summary: "Phân biệt 3 loại lỗi (Syntax, Runtime, Logic), thiết kế bộ Test Cases 3 lớp (Normal, Boundary, Edge), khoanh vùng lỗi lệch biên Off-by-one bằng Dry Run và tối ưu hóa thuật toán."
status: published
badge: Bài học
badgeVariant: info
tags: [Kiểm thử thuật toán, Debugging, Syntax Runtime Logic, Test Cases, Off-by-one, Tối ưu hóa]
videoUrl: ""
videoCaption: "Video • Kiểm thử, gỡ lỗi và tối ưu hóa thuật toán"
videoDuration: "12:00"
practiceId: TH-ALG03
rememberTitle: Ghi nhớ
rememberText: "Phân biệt rõ Syntax Error, Runtime Error và Logic Error; luôn kiểm thử đủ 3 vùng (Normal, Boundary, Edge) để bắt lỗi Off-by-one và tuân thủ nguyên tắc: chạy được -> đúng tuyệt đối -> rồi mới tối ưu tốc độ."
readingTime: "12 phút"
scrollTarget: "90%"
---

# Bài 06: Kiểm thử, gỡ lỗi và tối ưu hóa thuật toán

**Học phần CSE122 — Tin học đại cương** | Chương 5 • Tư duy thuật toán

**Thời gian đọc:** 12 phút | **Chủ đề:** Tư duy thuật toán | **Điều kiện hoàn thành:** Đọc tối thiểu 12 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

1. **Cách học hiệu quả:** Ở các bài trước, bạn đã học cách *xây dựng* thuật toán; ở bài học kết thúc chương này, bạn sẽ học cách tư duy như một **chuyên gia đảm bảo chất lượng phần mềm (QA)**: chủ động tìm những dữ liệu "khó nhằn" nhất để thử thách thuật toán của chính mình trước khi đưa vào vận hành.
2. **Trọng tâm cần nắm chắc:** Phân biệt rạch ròi 3 nhóm lỗi (`Syntax`, `Runtime`, `Logic`), cách thiết kế bộ `Test Cases` đủ 3 lớp (`Normal`, `Boundary`, `Edge`) và tư duy tối ưu thuật toán.
3. **Minh chứng hoàn thành:** Đảm bảo thời gian đọc tích lũy tối thiểu **12 phút**, cuộn đọc tối thiểu **90% trang** và trả lời trọn vẹn **3 câu hỏi tự kiểm tra** cuối bài trước khi hoàn thành **Thực hành `TH-ALG03`** và **Kiểm tra cuối chương 5 (`quiz-ch5`)**.

---

## Mục tiêu bài học

Sau khi học xong bài này, sinh viên có thể:

1. Hiểu nguồn gốc lịch sử của thuật ngữ **"Bug" / "Debugging"** và phân biệt chính xác 3 loại lỗi trong lập trình: **Lỗi cú pháp (`Syntax Error`)**, **Lỗi thực thi (`Runtime Error`)** và **Lỗi tư duy logic (`Logic Error`)**.
2. Thiết kế được **Bộ ca kiểm thử (`Test Suite` / `Test Cases`)** bài bản bao phủ đầy đủ *trường hợp chuẩn (`Normal`)*, *trường hợp biên (`Boundary`)* và *trường hợp đặc biệt (`Edge case`)*.
3. Thực hiện thành thạo kỹ thuật **Chạy thử bằng tay (`Dry Run`)** kết hợp in vết trung gian để khoanh vùng và sửa triệt để lỗi lệch biên (`Off-by-one bug`).
4. Áp dụng tư duy **Tối ưu hóa thuật toán (`Optimization`)** để cắt giảm các phép tính dư thừa, nâng cao tốc độ thực thi mà vẫn giữ nguyên tính đúng đắn.

---

## Bối cảnh ứng dụng thực tế

Trong kỹ thuật phần mềm hiện đại — từ hệ thống thanh toán ngân hàng, phần mềm quản lý đào tạo đến thiết bị y tế và hàng không vũ trụ — chỉ một sai sót nhỏ (chẳng hạn viết nhầm dấu `<` thành `<=`, hay quên kiểm tra trường hợp danh sách dữ liệu rỗng) cũng có thể gây ra thiệt hại nghiêm trọng.

Năm 1999, tàu thăm dò sao Hỏa *Mars Climate Orbiter* của NASA trị giá hàng trăm triệu USD đã bị mất liên lạc và phá hủy chỉ vì một mô-đun phần mềm tính lực đẩy theo hệ đo lường Anh (`pound-force`) trong khi mô-đun kia đọc theo hệ Mét (`Newton`) — một **lỗi logic** không hề làm máy báo đỏ lúc biên dịch! Vì vậy, trình độ cao nhất của Tư duy thuật toán không chỉ là viết ra lời giải chạy được với dữ liệu đẹp, mà là **kiểm thử nghiêm ngặt, gỡ lỗi khoa học và tối ưu hóa đến mức tinh gọn nhất**.

---

## 6.1. Nguồn gốc "Bug" và Phân biệt 3 loại lỗi trong thuật toán & lập trình

Ngày 9/9/1947, tại Đại học Harvard, nhóm kỹ sư của nhà khoa học máy tính tiên phong **Grace Hopper** phát hiện chiếc máy tính *Harvard Mark II* tính toán sai do **một con bọ ngài thật sự** bay vào mắc kẹt giữa hai tiếp điểm rơ-le điện cơ. Họ gắp con côn trùng dán vào sổ nhật ký với dòng chữ nổi tiếng: *"First actual case of bug being found"* (Trường hợp đầu tiên tìm thấy bọ gây lỗi thực tế). Từ đó, **"Bug"** trở thành tên gọi chung cho mọi khiếm khuyết trong phần mềm, còn **"Debugging" (Gỡ lỗi)** là quá trình truy tìm và loại bỏ chúng.

Trong thực hành tin học, mọi lỗi đều thuộc **1 trong 3 nhóm** từ dễ phát hiện nhất đến nguy hiểm nhất sau đây:

| Loại lỗi | Thời điểm phát sinh | Dấu hiệu nhận biết | Ví dụ minh họa trong Python | Mức độ nguy hiểm |
| :--- | :--- | :--- | :--- | :--- |
| **1. Lỗi cú pháp** *(Syntax Error)* | Ngay trước khi chương trình kịp chạy. | Viết sai quy tắc ngữ pháp ngôn ngữ; trình dịch chỉ thẳng dòng lỗi và từ chối chạy. | Thiếu dấu hai chấm `:` cuối dòng `if P > 800`, hoặc mở ngoặc `(` mà quên đóng ngoặc `)`. | **Thấp** *(Dễ sửa nhất vì máy báo ngay vị trí).* |
| **2. Lỗi thực thi** *(Runtime Error)* | Đang chạy giữa chừng thì bị sập (*Crash*). | Cú pháp đúng hoàn toàn, nhưng gặp dữ liệu làm phép toán bất khả thi. | Chia một số cho `0` (`ZeroDivisionError`), hoặc truy cập `A[10]` trên mảng chỉ có `5` phần tử (`IndexError`). | **Cao** *(Làm hệ thống dừng đột ngột khi đang vận hành).* |
| **3. Lỗi tư duy logic** *(Logic Error)* | Chạy trơn tru từ đầu đến cuối **không báo lỗi**, nhưng **ra kết quả sai**! | Thiết kế sai công thức, nhầm dấu `<` với `>`, hoặc sai điều kiện dừng vòng lặp. | Tìm số lớn nhất nhưng viết nhầm dấu `<`, hoặc tính trung bình `a + b / 2` thiếu ngoặc đơn. | **Cực kỳ nguy hiểm!** *(Âm thầm sai nếu không kiểm thử kỹ).* |

> [!WARNING]
> **Đừng vội kết luận thuật toán đúng chỉ vì chương trình không báo lỗi đỏ!** Chương trình không báo lỗi chỉ chứng tỏ bạn không mắc *Syntax Error* ở lần chạy đó, hoàn toàn **chưa chứng minh** thuật toán của bạn không chứa *Runtime Error* tiềm ẩn hay *Logic Error*!

---

## 6.2. Nghệ thuật thiết kế Bộ ca kiểm thử (`Test Cases`)

**Kiểm thử (`Testing`)** không phải là nhập đại một vài con số ngẫu nhiên xem chương trình có chạy không. Một **Ca kiểm thử (`Test Case`)** chuẩn gồm 3 cột: *(1) Dữ liệu đầu vào `Input`*, *(2) Kết quả kỳ vọng tính tay `Expected Output`* và *(3) Kết quả thực tế của thuật toán `Actual Output`*. Nếu `Actual == Expected` thì ca đó đạt (`PASS`), ngược lại là thất bại (`FAIL`).

Để phát hiện mọi lỗi tiềm ẩn, bộ `Test Cases` bắt buộc phải phủ đủ **3 vùng dữ liệu chiến lược**:

1. **Trường hợp chuẩn (`Normal / Typical Cases`):** Dữ liệu thông thường, nằm gọn ở khoảng giữa miền hợp lệ (ví dụ: tìm phần tử nằm giữa danh sách, danh sách có `6` số dương khác nhau).
2. **Trường hợp biên (`Boundary Cases`):** Dữ liệu nằm **ngay sát vạch ranh giới** của điều kiện `IF` hoặc hai đầu mút của mảng (`index = 0` và `index = n - 1`). *Đây là nơi ẩn náu của hơn 50% lỗi lập trình kinh điển mang tên **`Off-by-one` (lệch 1 đơn vị)** do dùng nhầm `<` thay vì `<=`!*
3. **Trường hợp đặc biệt / ngoại lệ (`Edge / Corner Cases`):** Các tình huống cực đoan nhưng hợp lệ hoặc dữ liệu bất thường cần chặn lọc: danh sách chỉ có `1` phần tử, danh sách rỗng `[]`, toàn bộ phần tử bằng nhau `[5, 5, 5]`, hoặc toàn bộ là số âm `[-80, -20, -50]`.

### Ví dụ thực chiến: Dùng `Test Cases` vạch trần lỗi ẩn trong bài toán Tìm giá trị lớn nhất!
Giả sử một lập trình viên viết thuật toán tìm nhiệt độ cao nhất `max_val` trong danh sách cảm biến kho lạnh như sau:

```python
# THUẬT TOÁN CÓ CHỨA LỖI LOGIC TIỀM ẨN!
def tim_nhiet_do_max_loi(ds_nhiet_do):
    max_val = 0                      # <--- Nghi vấn: Khởi tạo cứng bằng 0!
    for t in ds_nhiet_do:
        if t > max_val:
            max_val = t
    return max_val
```

Hãy xem bảng kiểm thử 3 lớp lật tẩy lỗi này như thế nào:

| Mã Test | Phân loại | Input `ds_nhiet_do` | Kết quả kỳ vọng (`Expected`) | Kết quả hàm chạy (`Actual`) | Đánh giá |
| :---: | :--- | :--- | :---: | :---: | :---: |
| **TC01** | **Chuẩn (`Normal`)** | `[4.2, 18.5, 9.0, 12.1]` | `18.5` | `18.5` | ✅ `PASS` *(Bị đánh lừa là đúng!)* |
| **TC02** | **Biên (`Boundary`)** | `[25.0, 3.0, 1.5]` *(Max ở đầu mảng)* | `25.0` | `25.0` | ✅ `PASS` |
| **TC03** | **Đặc biệt (`Edge` — Toàn số âm)** | `[-1.8, -0.5, -2.1]` *(Kho lạnh âm độ bảo quản sinh phẩm)* | **`-0.5`** | **`0`** | ❌ **`FAIL`!** *(Phát hiện Bug!)* |

**Nguyên nhân & Cách sửa triệt để:** Vì khởi tạo `max_val = 0`, khi mọi số trong mảng đều âm (`< 0`), điều kiện `t > max_val` không bao giờ đúng nên hàm trả về con số `0` không hề có trong mảng! Cách chuẩn xác tuyệt đối là **khởi tạo `max_val` bằng ngay phần tử đầu tiên của danh sách**: `max_val = ds_nhiet_do[0]` (sau khi đã kiểm tra danh sách khác rỗng).

---

## 6.3. Quy trình Gỡ lỗi khoa học (`Debugging`) và Chạy thử bằng tay (`Dry Run`)

Khi phát hiện một `Test Case` bị `FAIL`, tuyệt đối **không sửa mò mẫm ngẫu nhiên**! Hãy tuân thủ quy trình gỡ lỗi 4 bước khép kín:

```mermaid
flowchart TD
    Fail(["Phát hiện Test Case bị FAIL"]) --> Step1["1. Tái hiện lỗi ổn định với bộ Input nhỏ nhất có thể"]
    Step1 --> Step2["2. Khoanh vùng nghi vấn bằng Dry Run (Bảng vết) hoặc lệnh in trung gian"]
    Step2 --> Step3["3. Xác định đúng nguyên nhân gốc rễ (Root Cause) và sửa thuật toán"]
    Step3 --> Step4{"4. Chạy lại TOÀN BỘ bộ Test Cases ?"}
    Step4 -- "Vẫn còn ca FAIL" --> Step2
    Step4 -- "Tất cả đều PASS" --> Done(["Hoàn tất gỡ lỗi an toàn"])
```

* **Chạy thử bằng tay (`Dry Run`):** Bạn đóng vai CPU, cầm bộ `Input` nhỏ đang gây lỗi (ví dụ mảng chỉ có 2–3 số) và lập **Bảng vết (`Trace Table`)** thực hiện đúng từng chữ mà code đang viết *(chứ không phải thực hiện theo ý bạn tưởng tượng trong đầu!)*. Ngay tại dòng nào giá trị trên bảng vết bắt đầu chệch khỏi dự tính, dòng đó chính là ổ lỗi!
* **Đặt lệnh quan sát (`Print Debugging`):** Chèn tạm câu lệnh `print("Bước i =", i, "| giá trị =", x)` vào giữa vòng lặp hoặc nhánh `IF` để nhìn tận mắt trạng thái biến biến đổi trên màn hình.

---

## 6.4. Tối ưu hóa thuật toán (`Algorithmic Optimization`)

Sau khi thuật toán đã **chạy đúng 100%** trên mọi `Test Cases`, bước nâng tầm cuối cùng của người thiết kế là tự hỏi: *"Liệu có cách nào đạt cùng kết quả này nhưng tốn ít bước lặp và ít tài nguyên tính toán hơn không?"*

### Ví dụ 1: Cắt bỏ hoàn toàn vòng lặp nhờ tư duy toán học (`O(n)` → `O(1)`)
> **Bài toán:** Tính tổng dãy số nguyên dương liên tiếp `S = 1 + 2 + 3 + ... + n` với `n = 100.000.000`.

* **Cách 1 — Thuật toán dùng vòng lặp (`O(n)`):** Cho biến `i` chạy từ `1` đến `100.000.000` cộng dồn vào `S` → Máy phải thực hiện **100 triệu phép cộng** (tốn vài giây).
* **Cách 2 — Thuật toán tối ưu dùng công thức cấp số cộng Gauss (`O(1)`):** Nhận diện mẫu ghép cặp đầu – cuối, ta có công thức trực tiếp:
  ```python
  # Chỉ tốn đúng 3 phép toán số học (nhân, cộng, chia nguyên) bất kể n bằng 10 hay 10 tỷ!
  S = n * (n + 1) // 2
  ```
  Thời gian chạy giảm từ hàng trăm triệu bước xuống **hằng số `1` bước (`O(1)`)**!

### Ví dụ 2: Đặt "Cờ dừng sớm" (`Early Exit Flag`) cho Sắp xếp nổi bọt (`Bubble Sort`)
Trong thuật toán `Bubble Sort` ở Bài 05, nếu danh sách mã sinh viên đưa vào thực chất **đã gần như có thứ tự sẵn** (ví dụ `[6000, 7000, 8000, 9000, 10000]`), vòng lặp chuẩn vẫn chạy hết `n - 1` lượt kiểm tra vô ích.
* **Cách tối ưu thông minh:** Đặt một biến cờ `da_doi_cho = False` ở đầu mỗi lượt quét. Nếu đi hết cả một lượt quét từ đầu đến cuối mà **không xảy ra bất kỳ lần đổi chỗ nào** (`da_doi_cho` vẫn bằng `False`), chứng tỏ toàn bộ dãy đã tăng dần hoàn hảo → Gọi `break` dừng ngay lập tức! Chỉ với 3 dòng mã nhỏ, tốc độ trên dữ liệu đã sắp xếp tăng vọt từ `O(n²)` lên thẳng `O(n)`!

> [!TIP]
> **Triết lý kinh điển của ngành Kỹ thuật Phần mềm (Donald Knuth & Kent Beck):**
> *"Make it work, make it right, make it fast"* — Đầu tiên hãy làm cho thuật toán **chạy được**, tiếp theo kiểm thử kỹ để nó **đúng tuyệt đối trong mọi trường hợp biên**, và chỉ sau đó mới tiến hành **tối ưu tốc độ**! Một thuật toán chạy siêu nhanh nhưng cho kết quả sai thì hoàn toàn vô giá trị.

---

## Tóm tắt trọng tâm bài học

* Mọi lỗi chương trình được chia thành 3 cấp độ: **Lỗi cú pháp (`Syntax Error`)** bị trình dịch chặn ngay từ đầu; **Lỗi thực thi (`Runtime Error`)** làm sập chương trình khi gặp dữ liệu bất khả thi (chia cho `0`, tràn chỉ số mảng); và **Lỗi logic (`Logic Error`)** âm thầm cho kết quả sai.
* Một bộ **Ca kiểm thử (`Test Cases`)** đáng tin cậy phải phủ đủ 3 nhóm: *Trường hợp chuẩn (`Normal`)*, *Trường hợp biên (`Boundary` — bắt lỗi lệch 1 đơn vị `Off-by-one`)* và *Trường hợp đặc biệt (`Edge case` — mảng rỗng, 1 phần tử, số âm)*.
* **Gỡ lỗi (`Debugging`)** hiệu quả dựa trên việc thu nhỏ dữ liệu gây lỗi, lập bảng vết **Chạy thử bằng tay (`Dry Run`)** và kiểm thử hồi quy lại toàn bộ `Test Cases` sau khi sửa.
* **Tối ưu hóa thuật toán** giúp giảm bậc độ phức tạp (như từ `O(n²)` về `O(n)` hoặc `O(log n)`, từ `O(n)` về `O(1)`) hoặc dùng cờ dừng sớm để tránh các vòng lặp thừa thãi.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Một lập trình viên viết chương trình Python tính vận tốc di chuyển trung bình `v = quang_duong / thoi_gian`. Chương trình viết hoàn toàn đúng cú pháp và chạy tốt suốt 1 tuần đầu. Đến ngày thứ 8, khi xe giao hàng đứng yên nên hệ thống truyền vào `thoi_gian = 0`, chương trình đột ngột dừng hoạt động và văng thông báo `ZeroDivisionError: division by zero`. Đây là loại lỗi gì?

- A. Lỗi cú pháp (`Syntax Error`)
- B. Lỗi thực thi (`Runtime Error`)
- C. Lỗi phần cứng màn hình
- D. Không phải lỗi mà là tính năng tiết kiệm điện

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B. Lỗi thực thi (`Runtime Error`)**

* **Giải thích:** Cú pháp câu lệnh `v = quang_duong / thoi_gian` hoàn toàn hợp lệ nên không có *Syntax Error*. Tuy nhiên trong lúc đang thực thi (*Runtime*), dữ liệu đầu vào `thoi_gian = 0` khiến CPU gặp phép chia cho `0` bất khả thi và làm sập chương trình. Để phòng tránh, thuật toán cần thêm nhánh `IF thoi_gian > 0` kiểm tra trước khi chia.
</details>

---

### Câu 2: Đề bài yêu cầu: *"Miễn phí bảo trì định kỳ cho thiết bị nếu tổng số giờ vận hành `h` từ `100` giờ trở lên (`h >= 100`), ngược lại thu phí dịch vụ"*. Một lập trình viên sơ ý viết nhầm điều kiện thành `if h > 100:` (thiếu dấu bằng — lỗi `Off-by-one`). Giá trị `Test Case` nào dưới đây sẽ **PHÁT HIỆN NGAY LẬP TỨC** lỗi viết nhầm này?

- A. `h = 50`
- B. `h = 150`
- C. `h = 100`
- D. `h = 0`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C. `h = 100`**

* **Giải thích:** Với `h = 50` hoặc `0`, cả `h >= 100` và `h > 100` đều cho `False` (thu phí). Với `h = 150`, cả hai đều cho `True` (miễn phí). Chỉ duy nhất tại **giá trị biên `h = 100`**, kết quả kỳ vọng đúng phải là *Miễn phí* (`100 >= 100` là `True`), trong khi đoạn code lỗi `100 > 100` lại trả về `False` (*Thu phí*)! Đó là lý do kiểm thử giá trị biên (`Boundary Testing`) luôn là công cụ phát hiện lỗi sắc bén nhất.
</details>

---

### Câu 3: Cho bài toán kiểm tra xem trong danh sách `A` gồm `1.000.000` số đo nhiệt độ lò công nghiệp có tồn tại **ít nhất một** giá trị vượt ngưỡng nguy hiểm `400°C` hay không. Giữa hai đoạn mã dưới đây, vì sao **Cách 2** được đánh giá là tối ưu hơn hẳn **Cách 1**?

* **Cách 1:** Khởi tạo `co_nguy_hiem = False`, duyệt `for` hết sạch `1.000.000` phần tử, nếu gặp phần tử `> 400` thì gán `co_nguy_hiem = True`, hết vòng lặp mới trả về kết quả.
* **Cách 2:** Duyệt `for` qua các phần tử, ngay khoảnh khắc gặp phần tử đầu tiên `> 400` thì trả về `True` và **dừng vòng lặp ngay lập tức (`return` / `break`)**.

- A. Vì Cách 1 cho kết quả sai còn Cách 2 cho kết quả đúng.
- B. Vì nếu giá trị `> 400°C` xuất hiện ngay ở phần tử thứ `3`, Cách 2 chỉ tốn đúng `3` bước rồi dừng ngay, tiết kiệm được `999.997` phép so sánh vô ích so với Cách 1!
- C. Vì Cách 2 không cần dùng đến danh sách `A`.
- D. Hai cách tốn số phép tính luôn bằng hệt nhau trong mọi trường hợp.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B.**

* **Giải thích:** Cả hai cách đều cho kết quả đúng như nhau, nhưng Cách 1 luôn cứng nhắc chạy đủ `1.000.000` bước bất kể đã tìm thấy cảnh báo ngay từ đầu dãy. Cách 2 áp dụng kỹ thuật **Thoát sớm (`Early Exit`)** — dừng ngay khi mục tiêu bài toán ("tồn tại ít nhất một") đã được chứng minh, giúp hệ thống phản ứng cảnh báo gần như tức thì trong thực tế!
</details>
