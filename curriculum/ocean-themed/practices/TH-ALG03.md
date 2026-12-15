---
id: TH-ALG03
chapterId: ch5
lessonId: ch5-06
title: "Thiết kế và kiểm thử thuật toán tìm kiếm & sắp xếp"
software: "draw.io / Mermaid / Python"
status: published
estimatedMinutes: 50
difficulty: "Trung bình – Nâng cao"
relatedLessons: ["ch5-05", "ch5-06"]
type: practice
oceanLayer: "TẦNG 5 • RÃNH ĐẠI DƯƠNG"
depth: "11.000m"
---

# Thực hành TH-ALG03: Thiết kế và kiểm thử thuật toán tìm kiếm & sắp xếp

 **Thời lượng:** 50 phút | **Độ sâu nhiệm vụ:** `11.000m` | **Công cụ:** draw.io / Mermaid / Python hoặc Giấy bút | **Bài học liên quan:** [Bài 05](../lessons/ch5-05-bai-toan-tim-kiem-va-sap-xep-co-ban.md), [Bài 06](../lessons/ch5-06-kiem-thu-go-loi-va-toi-uu-hoa-thuat-toan.md)

---

## Bối cảnh nhiệm vụ đại dương

Chào mừng bạn chạm tới **Đáy vực thẳm Challenger Deep (`11.000m`)** thuộc rãnh Mariana — điểm kết thúc của hành trình lặn xuyên 5 tầng đại dương! Robot tự hành đã thu thập 7 lõi đá trầm tích ở các độ sâu lộn xộn. Để chuẩn bị gửi dữ liệu lên tàu mẹ và sẵn sàng bước vào trận **Đấu Trùm Chương 5 (Cá Ốc Rãnh Mariana)**, bạn cần thực hiện 3 nhiệm vụ liên hoàn:
1. Sắp xếp danh sách độ sâu các mẫu địa chất tăng dần bằng **Selection Sort**.
2. Mô phỏng từng bước **Binary Search** cho cả trường hợp tìm thấy và không tìm thấy.
3. Thiết kế bộ **Test Cases** 3 lớp để vạch trần và sửa triệt để lỗi biên **Off-by-one** trong hàm tìm kiếm có sẵn.

---

## Mục tiêu thực hành

1. Mô phỏng chính xác từng lượt chạy của **Sắp xếp chọn (`Selection Sort`)** trên mảng số thực tế.
2. Lập bảng vết `left`, `right`, `mid` của **Tìm kiếm nhị phân (`Binary Search`)** và đối chiếu số phép so sánh với Tìm kiếm tuần tự.
3. Thiết kế bộ **Test Cases** đủ 3 lớp (*Normal*, *Boundary*, *Edge*) để bắt lỗi logic biên (`Off-by-one`).
4. Giải thích nguyên nhân gốc rễ (`Root Cause`), sửa hàm chuẩn và chạy kiểm thử hồi quy (`Regression Testing`) đạt 100% `PASS`.

---

## Dữ liệu & Chuẩn bị đầu vào

### Bộ dữ liệu 1 — Khay 7 mẫu lõi đá chưa sắp xếp (`mét`)
```text
Chỉ số ban đầu :    0       1       2       3       4       5       6
Mảng mau_tho   : [ 9650,  6400,  10920,   7250,   8900,  10200,   8100 ]
```

### Bộ dữ liệu 2 — Hai mục tiêu tra cứu sau khi sắp xếp tăng dần
* `x1 = 10200` *(có tồn tại trong danh sách)*.
* `x2 = 8500` *(không tồn tại trong danh sách)*.

### Bộ dữ liệu 3 — Hàm tìm kiếm chứa lỗi ẩn (`CHALLENGER-SEARCH v0.9`)
```python
# CẢNH BÁO: Hàm dưới đây có chứa lỗi biên (Off-by-one bug)!
def tim_mau_challenger_loi(A, x):
    left = 0
    right = len(A) - 1

    while left < right:              # <--- Chú ý dòng điều kiện này!
        mid = (left + right) // 2
        if A[mid] == x:
            return mid
        elif A[mid] < x:
            left = mid + 1
        else:
            right = mid - 1

    return -1
```

---

## Hướng dẫn thực hiện từng bước

### Bước 1: Mô phỏng Sắp xếp chọn (`Selection Sort`) trên 7 mẫu đá (12 phút)

Hoàn thiện bảng mô phỏng từ lượt `i = 2` đến `i = 5` để thu được mảng `mau_tang_dan`:

| Lượt chọn (`i`) | Vùng chưa sắp xếp | Giá trị nhỏ nhất (`min_val`) | Cặp hoán đổi | Trạng thái mảng sau lượt `i` |
| :---: | :--- | :--- | :---: | :--- |
| **Ban đầu** | `0..6` | — | — | `[9650, 6400, 10920, 7250, 8900, 10200, 8100]` |
| **Lượt `i = 0`** | `0..6` | `6400` *(chỉ số `1`)* | `A[0] ↔ A[1]` | `[6400, 9650, 10920, 7250, 8900, 10200, 8100]` |
| **Lượt `i = 1`** | `1..6` | `7250` *(chỉ số `3`)* | `A[1] ↔ A[3]` | `[6400, 7250, 10920, 9650, 8900, 10200, 8100]` |
| **Lượt `i = 2..5`** | *...tự hoàn thiện...* | *...tự xác định...* | *...tự ghi cặp đổi...* | *...mảng `mau_tang_dan` sau lượt `i = 5`...* |

<details>
<summary>Gợi ý kiểm chứng (chỉ mở sau khi tự làm)</summary>

- Kết quả cuối cùng sau lượt `i = 5`: `mau_tang_dan = [6400, 7250, 8100, 8900, 9650, 10200, 10920]`.

</details>

### Bước 2: Mô phỏng Tìm kiếm nhị phân (`Binary Search`) (13 phút)
Lập 2 bảng vết (`left`, `right`, `mid`, `A[mid]`) trên mảng `mau_tang_dan` vừa sắp xếp:
1. **Ca 1 (`x1 = 10200`):** Ghi rõ chỉ số tìm thấy, số bước so sánh và so sánh hiệu suất với Tìm kiếm tuần tự.
2. **Ca 2 (`x2 = 8500`):** Theo dõi quá trình thu hẹp khoảng tìm kiếm cho tới điều kiện dừng và giá trị trả về.

<details>
<summary>Gợi ý kiểm chứng (chỉ mở sau khi tự làm)</summary>

- **Ca 1 (`x1 = 10200`):** Tìm thấy tại chỉ số **`5`** sau đúng **`2`** bước so sánh (`mid = 3` → `8900 < 10200`, `left = 4`; `mid = 5` → `A[5] == 10200`), nhanh hơn nhiều so với `6` bước ở Tìm kiếm tuần tự.
- **Ca 2 (`x2 = 8500`):** Dừng an toàn khi `left > right` và trả về **`-1`**.

</details>

### Bước 3: Thiết kế 6 Ca kiểm thử (`Test Cases`) bắt lỗi `tim_mau_challenger_loi` (15 phút)
Thiết kế đủ 6 ca kiểm thử phủ 3 lớp (*Normal*, *Boundary*, *Edge*), tự chạy hàm `tim_mau_challenger_loi(A, x)` bằng tay hoặc Python rồi điền 3 cột cuối (`Expected`, `Actual`, `Kết luận`):

| Mã TC | Phân loại | Mảng `A` | `x` | `Expected` | `Actual` *(hàm lỗi)* | Kết luận |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: |
| **TC01** | `Normal` — Phần tử giữa | `mau_tang_dan` | `8900` | `...` | `...` | `...` |
| **TC02** | `Boundary` — Phần tử cuối | `mau_tang_dan` | `10920` | `...` | `...` | `...` |
| **TC03** | `Boundary` — Phần tử đầu | `mau_tang_dan` | `6400` | `...` | `...` | `...` |
| **TC04** | `Edge` — Mảng 1 phần tử | `[11000]` | `11000` | `...` | `...` | `...` |
| **TC05** | `Edge` — Mảng rỗng | `[]` | `11000` | `...` | `...` | `...` |
| **TC06** | `Normal Absent` — Không có | `mau_tang_dan` | `8500` | `...` | `...` | `...` |

<details>
<summary>Gợi ý kiểm chứng (chỉ mở sau khi tự làm)</summary>

| Mã TC | `Expected` | `Actual` *(hàm lỗi)* | Kết luận |
| :---: | :---: | :---: | :---: |
| **TC01** | `3` | `3` | `PASS` |
| **TC02** | `6` | `-1` | `FAIL` |
| **TC03** | `0` | `-1` | `FAIL` |
| **TC04** | `0` | `-1` | `FAIL` |
| **TC05** | `-1` | `-1` | `PASS` |
| **TC06** | `-1` | `-1` | `PASS` |

</details>

### Bước 4: Giải thích Root Cause, sửa code & Kiểm thử hồi quy (10 phút)
1. Dựa vào các ca bị `FAIL` ở Bước 3, hãy chỉ rõ **trạng thái biên nào bị vòng lặp bỏ sót** trong hàm `tim_mau_challenger_loi` (*Root Cause*).
2. Viết lại hàm chuẩn `tim_mau_challenger_chuan(A, x)` khắc phục triệt để lỗi biên.
3. Viết đoạn mã kiểm thử hồi quy bằng `assert` trong Python chạy lại toàn bộ `TC01..TC06` đạt 100% `PASS`.

<details>
<summary>Gợi ý kiểm chứng (chỉ mở sau khi tự làm)</summary>

- **Root Cause:** Khi vùng tìm kiếm chỉ còn đúng 1 phần tử (`left == right`), điều kiện sai `while left < right:` thoát vòng lặp sớm và bỏ qua chính phần tử cuối cùng đó (gây `FAIL` ở `TC02`, `TC03`, `TC04`).
- **Bản sửa chuẩn (`while left <= right:`):**

```python
def tim_mau_challenger_chuan(A, x):
    left = 0
    right = len(A) - 1
    while left <= right:
        mid = (left + right) // 2
        if A[mid] == x:
            return mid
        elif A[mid] < x:
            left = mid + 1
        else:
            right = mid - 1
    return -1

mau = [6400, 7250, 8100, 8900, 9650, 10200, 10920]
assert tim_mau_challenger_chuan(mau, 8900) == 3
assert tim_mau_challenger_chuan(mau, 10920) == 6
assert tim_mau_challenger_chuan(mau, 6400) == 0
assert tim_mau_challenger_chuan([11000], 11000) == 0
assert tim_mau_challenger_chuan([], 11000) == -1
assert tim_mau_challenger_chuan(mau, 8500) == -1
print("PASS 6/6 Test Cases!")
```

</details>

> [!IMPORTANT]
> Luôn chạy **kiểm thử hồi quy (`Regression Testing`)** trên cả các ca cũ (`TC01, TC05, TC06`) sau khi sửa lỗi để đảm bảo không phát sinh lỗi mới.

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

| Hạng mục đánh giá | Trọng số | Yêu cầu đạt điểm tối đa |
| :--- | :---: | :--- |
| **1. Bảng mô phỏng Selection Sort (Bước 1)** | **2.5 điểm** | Đủ các lượt `i = 0..5`, chỉ rõ `min_val` và cặp `swap`, ra đúng mảng tăng dần |
| **2. Bảng vết Binary Search (Bước 2)** | **2.5 điểm** | Đúng bảng vết `left, right, mid, A[mid]` cho cả `x1 = 10200` và `x2 = 8500` |
| **3. Bộ Test Cases 3 lớp (Bước 3)** | **3.0 điểm** | Đủ tối thiểu 6 `Test Cases`, chỉ đúng 3 ca bị `FAIL` (`TC02, TC03, TC04`) |
| **4. Giải thích Root Cause & Bản sửa (Bước 4)** | **2.0 điểm** | Giải thích đúng trạng thái `left == right`, sửa thành `left <= right` và pass 6/6 ca |
| **TỔNG CỘNG** | **10.0 điểm** | **Đạt yêu cầu chinh phục 11.000m từ 7.0/10 điểm** |

- **Tên tệp nộp:** `CSE122_TH-ALG03_<MSSV>_<HoTenKhongDau>.pdf` (hoặc `.md` kèm `.py`).

---

## Thử thách lặn sâu hơn (Nâng cao)

Cài đặt `bubble_sort_co_ban` và `bubble_sort_toi_uu` (có cờ `da_doi_cho`) cùng biến đếm `so_phep_so_sanh` trên mảng gần sắp xếp `[6100, 6800, 7200, 7900, 8500, 8300, 9100, 9700, 10400, 10950]` để so sánh số phép so sánh tiết kiệm được.
