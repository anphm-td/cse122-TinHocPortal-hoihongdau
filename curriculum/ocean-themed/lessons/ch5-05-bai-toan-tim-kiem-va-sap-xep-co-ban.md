---
id: ch5-05
chapterId: ch5
order: 5
title: "Bài toán tìm kiếm và sắp xếp cơ bản"
shortTitle: "Tìm kiếm, Sắp xếp & Big-O"
summary: "Làm quen cấu trúc danh sách (List), so sánh Tìm kiếm tuần tự O(n) vs Tìm kiếm nhị phân O(log n), mô phỏng Sắp xếp chọn & Sắp xếp nổi bọt O(n²) tại độ sâu 10.100m."
status: published
badge: Bài học
badgeVariant: info
tags: [Tìm kiếm tuần tự, Tìm kiếm nhị phân, Selection Sort, Bubble Sort, Độ phức tạp Big-O]
videoUrl: ""
videoCaption: "Video • Bài toán tìm kiếm và sắp xếp cơ bản"
videoDuration: "15:00"
practiceId: TH-ALG03
rememberTitle: Ghi nhớ
rememberText: "Tìm kiếm nhị phân đạt tốc độ O(log n) nhưng bắt buộc dữ liệu đã được sắp xếp; Sắp xếp chọn và Sắp xếp nổi bọt có độ phức tạp O(n²); thứ tự hiệu năng tăng dần chi phí là O(1) < O(log n) < O(n) < O(n²)."
readingTime: "15 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 5 • RÃNH ĐẠI DƯƠNG"
depth: "10.100m"
---

# Bài 05: Bài toán tìm kiếm và sắp xếp cơ bản

 **TẦNG 5 • RÃNH ĐẠI DƯƠNG (6.000–11.000m)** | Chương 5 • Tư duy thuật toán

 **Thời gian đọc:** 15 phút | **Độ sâu trạm học:** `10.100m` | **Chủ đề:** Tư duy thuật toán | **Điều kiện hoàn thành:** Đọc tối thiểu 15 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

1. **Cách học hiệu quả tại trạm `10.100m`:** Chú ý quy tắc đánh chỉ số (`index`) từ **`0`** của mảng/danh sách trước khi đọc các thuật toán. Khi xem phần **Tìm kiếm nhị phân (`Binary Search`)** và **Sắp xếp (`Sorting`)**, hãy theo dõi kỹ từng dòng biến đổi trong bảng minh họa để thấy tại sao cách tổ chức dữ liệu thông minh lại giúp máy tính chạy nhanh gấp hàng triệu lần.
2. **Ghi nhớ trọng tâm:** Nắm chắc điều kiện tiên quyết để được phép dùng Tìm kiếm nhị phân và sự khác nhau trực quan giữa các bậc hiệu năng `O(n)`, `O(log n)` và `O(n²)`.
3. **Minh chứng hoàn thành trên TinHocPortal:** Đọc tích lũy tối thiểu **15 phút**, cuộn đọc tối thiểu **90% trang** và trả lời đầy đủ **3 câu hỏi tự kiểm tra** ở cuối bài học.

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:

1. Hiểu cấu trúc lưu trữ **Danh sách / Mảng (`List` / `Array`)** và truy xuất chính xác phần tử thông qua chỉ số vị trí (`Index` tính từ `0`).
2. Trình bày được nguyên lý hoạt động và so sánh ưu – nhược điểm giữa **Tìm kiếm tuần tự (`Linear Search`)** và **Tìm kiếm nhị phân (`Binary Search`)**.
3. Mô phỏng được từng bước hoán đổi phần tử của hai thuật toán sắp xếp nền tảng: **Sắp xếp chọn (`Selection Sort`)** và **Sắp xếp nổi bọt (`Bubble Sort`)**.
4. Cảm nhận trực quan về hiệu năng và tốc độ tăng chi phí tính toán của thuật toán qua các ký hiệu độ phức tạp `O(1)`, `O(log n)`, `O(n)` và `O(n²)`.

---

## Liên tưởng đại dương

Tàu lặn của chúng ta đã vượt mốc `10 km` dưới mặt biển, chạm tới độ sâu **`10.100m`** sát thềm rãnh Mariana! Trong kho lưu trữ của tàu lúc này có `1.000.000` bản ghi tọa độ sonar đáy vực. Giả sử bộ điều hướng khẩn cấp cần tra cứu ngay tọa độ có độ sâu khớp chính xác mốc `10.100m`:

Nếu danh sách `1.000.000` tọa độ nằm lộn xộn không theo thứ tự, máy tính buộc phải rà từng mục từ đầu đến cuối — trường hợp xấu nhất mất trọn **1.000.000 lần so sánh**. Nhưng nếu các tọa độ đã được **sắp xếp tăng dần** từ nông đến sâu, tàu chỉ cần áp dụng chiến lược giống như chùm tia sonar chia đôi vùng quét: kiểm tra điểm chính giữa để loại bỏ ngay lập tức 50% vùng biển không chứa mục tiêu! Đáng kinh ngạc thay, với chiến lược chia đôi đó, trong `1.000.000` bản ghi máy tính chỉ cần tối đa **20 lần so sánh** là tìm ra đáp án! Sự chênh lệch giữa `1.000.000` bước và `20` bước chính là vẻ đẹp kỳ diệu nhất của **Thuật toán Tìm kiếm và Sắp xếp**.

---

## 5.1. Danh sách (`List` / `Array`) — Khay chứa mẫu vật đánh số thứ tự

Khi làm việc với hàng trăm mẫu địa chất, ta không thể đặt tên lẻ tẻ `mau_1`, `mau_2`, ..., `mau_100`. Thay vào đó, ta gom tất cả vào một biến cấu trúc duy nhất gọi là **Danh sách (`List`)** hay **Mảng (`Array`)** — hình dung như một khay dài gồm các ngăn liền kề được đánh số thứ tự liên tiếp gọi là **Chỉ số (`Index`)**.

> [!IMPORTANT]
> **Quy ước đánh số từ `0` (`Zero-based Indexing`):** Trong Python và hầu hết các ngôn ngữ lập trình hiện đại, ngăn đầu tiên của danh sách có độ dài `n` luôn mang chỉ số **`0`**, và ngăn cuối cùng mang chỉ số **`n - 1`**.

Ví dụ danh sách độ sâu (mét) của `7` mẫu trầm tích `A = [6200, 7100, 7900, 8500, 9300, 10100, 10800]` có độ dài `n = 7`:

| Chỉ số vị trí (`Index`) | `0` | `1` | `2` | `3` | `4` | `5` | `6` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Giá trị phần tử `A[i]`** | `6200` | `7100` | `7900` | `8500` | `9300` | `10100` | `10800` |

* Truy cập phần tử đầu tiên: `A[0]` cho giá trị `6200`.
* Truy cập phần tử ở vị trí thứ 6: `A[5]` cho giá trị `10100`.

---

## 5.2. Hai chiến lược Tìm kiếm: Tuần tự (`Linear`) vs Nhị phân (`Binary`)

**Bài toán Tìm kiếm:** Cho danh sách `A` gồm `n` phần tử và giá trị mục tiêu `x`. Hãy tìm chỉ số vị trí xuất hiện của `x` trong `A` (hoặc trả về `-1` nếu `x` không tồn tại).

### 1. Tìm kiếm tuần tự (`Linear Search` / `Sequential Search`)
* **Ý tưởng:** Duyệt lần lượt từng ngăn từ đầu danh sách (`i = 0`) đến cuối danh sách (`i = n - 1`). Hễ gặp `A[i] == x` thì dừng ngay và trả về vị trí `i`; nếu đi hết danh sách vẫn không thấy thì kết luận không có (`-1`).
* **Ưu điểm:** Đơn giản, chạy được trên **mọi danh sách bất kỳ (kể cả chưa sắp xếp)**.
* **Nhược điểm:** Chậm khi `n` lớn — trường hợp xấu nhất (`x` nằm cuối hoặc không có mặt) phải duyệt đủ `n` bước, độ phức tạp là **`O(n)`**.

### 2. Tìm kiếm nhị phân (`Binary Search`) — Sức mạnh "Chia đôi vùng dò"
* **Điều kiện tiên quyết BẮT BUỘC:** Danh sách `A` **phải được sắp xếp sẵn** (ví dụ tăng dần).
* **Ý tưởng thuật toán:** Duy trì phạm vi tìm kiếm từ biên trái `left = 0` đến biên phải `right = n - 1`:
  1. Tính chỉ số chính giữa: `mid = (left + right) // 2`.
  2. So sánh phần tử giữa `A[mid]` với mục tiêu `x`:
     * Nếu `A[mid] == x`: Tìm thấy ngay! Trả về vị trí `mid`.
     * Nếu `A[mid] < x`: Vì mảng tăng dần nên mọi phần tử bên trái `mid` đều nhỏ hơn `x` → Loại bỏ toàn bộ nửa trái bằng cách dịch biên trái: `left = mid + 1`.
     * Nếu `A[mid] > x`: Mọi phần tử bên phải `mid` đều lớn hơn `x` → Loại bỏ toàn bộ nửa phải bằng cách dịch biên phải: `right = mid - 1`.
  3. Lặp lại cho đến khi tìm thấy hoặc khi `left > right` (vùng tìm kiếm rỗng → kết luận không có, trả về `-1`).

#### Lưu đồ khối thuật toán Tìm kiếm nhị phân (`Binary Search`)

```mermaid
flowchart TD
    Start(["Bắt đầu"]) --> InData[/"Nhập mảng tăng dần A (n phần tử) và mục tiêu x"/]
    InData --> Init["Khởi tạo: left = 0, right = n - 1"]
    Init --> LoopCond{"left <= right ?"}
    LoopCond -- "Sai (Hết vùng dò)" --> NotFound[/"Xuất: -1 (Không tìm thấy x)"/]
    LoopCond -- "Đúng" --> CalcMid["Tính vị trí giữa: mid = (left + right) // 2"]
    CalcMid --> CheckEq{"A[mid] == x ?"}
    CheckEq -- "Đúng" --> Found[/"Xuất: Tìm thấy tại vị trí mid"/]
    CheckEq -- "Sai" --> CheckLess{"A[mid] < x ?"}
    CheckLess -- "Đúng (Bỏ nửa trái)" --> MoveLeft["Cập nhật: left = mid + 1"]
    CheckLess -- "Sai (Bỏ nửa phải)" --> MoveRight["Cập nhật: right = mid - 1"]
    MoveLeft --> LoopCond
    MoveRight --> LoopCond
    Found --> Stop(["Kết thúc"])
    NotFound --> Stop
```

#### Mô phỏng từng bước dò tọa độ `x = 10100` trên mảng `7` phần tử
Cho mảng đã sắp xếp tăng dần `A = [6200, 7100, 7900, 8500, 9300, 10100, 10800]` (`n = 7`) và mục tiêu `x = 10100`:

| Bước lặp | `left` | `right` | `mid = (left + right) // 2` | Giá trị `A[mid]` | So sánh với `x = 10100` | Quyết định thu hẹp vùng dò |
| :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| **Bước 1** | `0` | `6` | `(0 + 6) // 2 =` **`3`** | `A[3] = 8500` | `8500 < 10100` | Bỏ nửa trái → `left = 3 + 1 = 4` |
| **Bước 2** | `4` | `6` | `(4 + 6) // 2 =` **`5`** | `A[5] = 10100` | `10100 == 10100` | **Khớp chính xác! Trả về `mid = 5`** |

Chỉ mất **2 bước so sánh** (thay vì 6 bước nếu dò tuần tự từ đầu)! Dưới đây là đoạn mã Python chuẩn mực của `Binary Search`:

> [!NOTE]
> **Giải thích nhanh ký hiệu cho người mới:** `def ten_ham(...):` dùng để đặt tên cho một **hàm** (khối thao tác tái sử dụng), `return` trả về kết quả rồi kết thúc hàm, `//` là **chia lấy phần nguyên** (vd: `(0 + 6) // 2 = 3`), hoán đổi (*swap*) `A[i], A[min_idx] = A[min_idx], A[i]` đổi chỗ 2 phần tử, còn `log2(n)` là số lần **chia đôi liên tiếp** danh sách `n` phần tử cho tới khi còn 1 phần tử.

```python
def tim_kiem_nhi_phan(A, x):
    left = 0
    right = len(A) - 1

    while left <= right:
        mid = (left + right) // 2
        if A[mid] == x:
            return mid          # Trả về chỉ số tìm thấy
        elif A[mid] < x:
            left = mid + 1      # Nằm ở nửa bên phải
        else:
            right = mid - 1     # Nằm ở nửa bên trái

    return -1                   # Không tồn tại trong danh sách

toa_do_day_vuc = [6200, 7100, 7900, 8500, 9300, 10100, 10800]
print("Vị trí mẫu 10100m:", tim_kiem_nhi_phan(toa_do_day_vuc, 10100))
```

> [!WARNING]
> **Cảnh báo sống còn:** Tuyệt đối **không bao giờ** chạy Tìm kiếm nhị phân trên một danh sách chưa được sắp xếp! Chẳng hạn với mảng lộn xộn `[10100, 8000, 7000, 6200, 9500]`, nếu cần tìm `10100`, thuật toán thấy `A[2] = 7000 < 10100` sẽ rẽ nhầm sang nửa phải và báo **không tồn tại** dù `10100` nằm ngay đầu mảng!

---

## 5.3. Hai thuật toán Sắp xếp cơ bản: `Selection Sort` & `Bubble Sort`

Làm thế nào để biến một danh sách mẫu địa chất lộn xộn thành danh sách tăng dần nhằm phục vụ tra cứu nhanh? Hãy làm quen với hai thuật toán sắp xếp trực quan nhất (minh họa sắp xếp tăng dần mảng `A = [85, 40, 70, 20]`):

### 1. Sắp xếp chọn (`Selection Sort`) — "Chọn viên đá nhẹ nhất đưa về đầu hàng"
* **Nguyên lý:** Ở lượt thứ `i` (từ `0` đến `n - 2`), quét toàn bộ phần mảng chưa sắp xếp từ `i` đến cuối để **tìm vị trí phần tử nhỏ nhất (`min_idx`)**, sau đó **đổi chỗ (`swap`)** phần tử nhỏ nhất đó về đúng vị trí `i`.
* **Mô phỏng từng lượt trên `[85, 40, 70, 20]`:**
  * **Ban đầu:** `[85, 40, 70, 20]`
  * **Lượt 1 (`i = 0`):** Nhỏ nhất trong `[85, 40, 70, 20]` là `20` (tại chỉ số `3`) → Đổi chỗ `85` và `20` → **`[20 | 40, 70, 85]`** (`20` đã yên vị!).
  * **Lượt 2 (`i = 1`):** Nhỏ nhất trong phần còn lại `[40, 70, 85]` là `40` → Giữ nguyên → **`[20, 40 | 70, 85]`**.
  * **Lượt 3 (`i = 2`):** Nhỏ nhất trong `[70, 85]` là `70` → Giữ nguyên → **`[20, 40, 70, 85]`** (Hoàn tất!).

### 2. Sắp xếp nổi bọt (`Bubble Sort`) — "Bọt khí nhẹ nổi dần lên mặt nước"
* **Nguyên lý:** Lặp nhiều lượt; trong mỗi lượt, **so sánh từng cặp phần tử đứng kề nhau** (`A[j]` và `A[j + 1]`). Nếu phần tử đứng trước lớn hơn phần tử đứng sau (`A[j] > A[j + 1]`, tức bị ngược thứ tự), ta đổi chỗ ngay hai phần tử đó. Sau mỗi lượt quét, phần tử lớn nhất sẽ "chìm" về đúng cuối dãy (còn các phần tử nhỏ "nổi" dần lên đầu như bọt khí dưới biển sâu!).
* **Mô phỏng lượt quét đầu tiên trên `[85, 40, 70, 20]`:**
  * Cặp `(85, 40)` ngược thứ tự → đổi chỗ thành `[40, 85, 70, 20]`
  * Cặp `(85, 70)` ngược thứ tự → đổi chỗ thành `[40, 70, 85, 20]`
  * Cặp `(85, 20)` ngược thứ tự → đổi chỗ thành `[40, 70, 20 | 85]` *(Số lớn nhất `85` đã về đích cuối dãy sau Lượt 1! Tiếp tục tương tự cho phần đầu dãy cho đến khi thành `[20, 40, 70, 85]`).*

```python
# Minh họa Python gọn đẹp cho Sắp xếp chọn (Selection Sort)
def sap_xep_chon(A):
    n = len(A)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if A[j] < A[min_idx]:
                min_idx = j
        # Hoán đổi phần tử nhỏ nhất tìm được về vị trí i
        A[i], A[min_idx] = A[min_idx], A[i]
    return A

mau_do_sau = [8500, 6200, 10100, 7400]
print("Sau khi sắp xếp tăng dần:", sap_xep_chon(mau_do_sau))
```

---

## 5.4. Cảm nhận trực quan hiệu năng thuật toán: `O(1)` vs `O(log n)` vs `O(n)` vs `O(n²)`

Trong Khoa học máy tính, thay vì đo thời gian bằng giây (vì máy mạnh chạy nhanh hơn máy yếu), người ta đánh giá hiệu năng thuật toán bằng **ký hiệu Big-O** — biểu thị **tốc độ tăng của số phép toán** khi kích thước dữ liệu đầu vào `n` tăng lên rất lớn:

* **`O(1)` — Bậc Hằng số:** Thời gian chạy không đổi bất kể `n` lớn tới đâu (ví dụ: truy xuất trực tiếp `A[5]`).
* **`O(log n)` — Bậc Logarit (Tìm kiếm nhị phân):** Cứ nhân đôi lượng dữ liệu `n`, thuật toán chỉ tốn thêm **đúng `1` bước** so sánh! Cực kỳ thần tốc.
* **`O(n)` — Bậc Tuyến tính (Tìm kiếm tuần tự):** Dữ liệu tăng gấp `10` lần thì số bước tính toán tăng đúng gấp `10` lần.
* **`O(n²)` — Bậc Bình phương (Selection Sort, Bubble Sort với 2 vòng lặp lồng nhau):** Dữ liệu tăng gấp `10` lần thì số phép so sánh tăng vọt gấp **`100` lần** (`10 * 10`)!

Hãy nhìn bảng con số thực tế dưới đây để thấy sức mạnh khủng khiếp của việc chọn đúng thuật toán khi `n` đạt `1.000.000` phần tử (giả sử máy tính thực hiện `10.000.000` phép tính mỗi giây):

| Quy mô dữ liệu `n` | Tìm kiếm nhị phân `O(log n)` | Tìm kiếm tuần tự `O(n)` | Sắp xếp cơ bản `O(n²)` |
| :--- | :---: | :---: | :---: |
| **`n = 10` mẫu** | Tối đa `4` bước | Tối đa `10` bước | Khoảng `100` bước |
| **`n = 1.000` mẫu** | Tối đa `10` bước | Tối đa `1.000` bước | Khoảng `1.000.000` bước *(0,1 giây)* |
| **`n = 1.000.000` mẫu** | **Tối đa `20` bước** *(tức thì!)* | `1.000.000` bước *(0,1 giây)* | **`1.000.000.000.000` bước** *(gần 28 giờ!)* |

> [!TIP]
> **Bài học chiến lược cho thực tế:** Nếu bạn chỉ cần tìm kiếm **1 lần duy nhất** trên danh sách lộn xộn, hãy dùng thẳng Tìm kiếm tuần tự `O(n)`. Nhưng nếu hệ thống phải tra cứu dữ liệu **hàng nghìn, hàng triệu lần** (như danh bạ điện thoại, mã sinh viên hay bản đồ đáy biển), hãy sắp xếp dữ liệu một lần trước rồi dùng Tìm kiếm nhị phân `O(log n)` cho mọi lần tra cứu về sau! *(Trong thực tế công nghiệp, các ngôn ngữ như Python dùng thuật toán sắp xếp nâng cao `Timsort` đạt tốc độ `O(n log n)` nhanh hơn rất nhiều so với `O(n²)`).*

---

## Tóm tắt nhanh tại trạm lặn

* **Danh sách (`List`)** lưu trữ tập hợp các phần tử liên tiếp được truy xuất qua **chỉ số `Index` bắt đầu từ `0` đến `n - 1`**.
* **Tìm kiếm tuần tự (`Linear Search` — `O(n)`)** duyệt từng phần tử từ đầu đến cuối và không đòi hỏi dữ liệu sắp xếp; **Tìm kiếm nhị phân (`Binary Search` — `O(log n)`)** chia đôi vùng dò siêu tốc nhưng **bắt buộc dữ liệu đã được sắp xếp**.
* **Sắp xếp chọn (`Selection Sort`)** liên tục tìm phần tử nhỏ nhất đưa về đầu dãy, còn **Sắp xếp nổi bọt (`Bubble Sort`)** liên tục đổi chỗ các cặp kề nhau bị ngược thứ tự; cả hai đều dùng vòng lặp lồng nhau với độ phức tạp **`O(n²)`**.
* Hiểu sự khác biệt giữa `O(1)`, `O(log n)`, `O(n)` và `O(n²)` giúp ta chọn đúng giải thuật khi dữ liệu mở rộng lên hàng triệu bản ghi.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Cho danh sách độ sâu đã sắp xếp tăng dần gồm `9` phần tử: `A = [6100, 6500, 7000, 7400, 8000, 8600, 9200, 9800, 10500]` (chỉ số từ `0` đến `8`). Khi chạy thuật toán **Tìm kiếm nhị phân (`Binary Search`)** để tìm giá trị `x = 7000`, lần lượt các giá trị `A[mid]` được đem ra so sánh ở các bước là gì?

- A. `6100` → `6500` → `7000`
- B. `8000` → `6500` → `7000`
- C. `8000` → `7000`
- D. `7400` → `6500` → `7000`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B. `8000` → `6500` → `7000`**

* **Giải thích:** Lần theo từng bước cập nhật của `left`, `right` và `mid`:
  * **Bước 1:** `left = 0`, `right = 8` → `mid = (0 + 8) // 2 = 4` → So sánh với `A[4] =` **`8000`**. Vì `8000 > 7000`, ta bỏ nửa phải: cập nhật `right = 4 - 1 = 3`.
  * **Bước 2:** `left = 0`, `right = 3` → `mid = (0 + 3) // 2 = 1` → So sánh với `A[1] =` **`6500`**. Vì `6500 < 7000`, ta bỏ nửa trái: cập nhật `left = 1 + 1 = 2`.
  * **Bước 3:** `left = 2`, `right = 3` → `mid = (2 + 3) // 2 = 2` → So sánh với `A[2] =` **`7000`** → Khớp mục tiêu và dừng!
</details>

---

### Câu 2: Thực hiện thuật toán **Sắp xếp chọn (`Selection Sort`)** theo thứ tự tăng dần trên mảng `A = [50, 10, 40, 20]`. Ngay sau khi kết thúc **Lượt chọn đầu tiên (`i = 0`)**, trạng thái của mảng `A` là gì?

- A. `[10, 50, 40, 20]`
- B. `[10, 40, 20, 50]`
- C. `[10, 20, 40, 50]`
- D. `[50, 10, 20, 40]`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: A. `[10, 50, 40, 20]`**

* **Giải thích:** Ở lượt đầu tiên (`i = 0`), `Selection Sort` tìm phần tử nhỏ nhất trong toàn mảng `[50, 10, 40, 20]` là số `10` (đang ở chỉ số `1`), sau đó thực hiện **hoán đổi trực tiếp** giữa `A[0]` (`50`) và `A[1]` (`10`). Các phần tử còn lại (`40, 20`) chưa bị đụng tới nên mảng sau lượt 1 chính xác là `[10, 50, 40, 20]`. *(Phương án B là kết quả sau lượt 1 của `Bubble Sort`!).*
</details>

---

### Câu 3: Cơ sở dữ liệu hải dương học lưu trữ `1.048.576` (`= 2^20`) mã mẫu vật đã được sắp xếp theo thứ tự từ điển tăng dần. Nếu sử dụng **Tìm kiếm nhị phân (`Binary Search`)**, trong trường hợp xấu nhất máy tính cần tối đa khoảng bao nhiêu lần so sánh phần tử giữa `A[mid]` để khẳng định một mã mẫu vật có tồn tại hay không?

- A. Khoảng `1.048.576` lần
- B. Khoảng `524.288` lần
- C. Khoảng `20` đến `21` lần
- D. Chỉ đúng `2` lần

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C. Khoảng `20` đến `21` lần**

* **Giải thích:** Mỗi bước của Tìm kiếm nhị phân chia đôi kích thước vùng tìm kiếm còn lại. Vì `2^20 = 1.048.576`, nên chỉ sau tối đa `log2(1.048.576) + 1 = 21` phép kiểm tra `A[mid]`, vùng tìm kiếm hơn 1 triệu phần tử đã thu hẹp xuống còn `0` phần tử! Đây chính là uy lực vượt trội của độ phức tạp `O(log n)`.
</details>
