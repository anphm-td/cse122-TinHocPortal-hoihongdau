---
id: ch5-05
chapterId: ch5
order: 5
title: Thuật toán Tìm kiếm, Sắp xếp & Đánh giá độ phức tạp
shortTitle: Tìm kiếm, Sắp xếp & Big-O
summary: "Tìm hiểu Tìm kiếm tuần tự, Tìm kiếm nhị phân, Sắp xếp nổi bọt (Bubble Sort), Sắp xếp chọn (Selection Sort) và cách đánh giá tốc độ thuật toán bằng ký pháp Big-O."
status: published
badge: Bài học
badgeVariant: info
tags: [Tìm kiếm tuần tự, Tìm kiếm nhị phân, Bubble Sort, Selection Sort, Big-O]
videoUrl: ""
videoCaption: "Video • Tìm kiếm, Sắp xếp và Độ phức tạp Big-O"
videoDuration: "16:20"
practiceId: TH-ALG03
rememberTitle: Ghi nhớ
rememberText: "Tìm kiếm nhị phân chỉ áp dụng khi danh sách đã được sắp xếp nhưng giảm số phép so sánh từ O(n) xuống O(log n); cùng giải một bài toán, chọn đúng thuật toán tạo ra khác biệt gấp hàng nghìn lần khi dữ liệu lớn."
---

# Thuật toán Tìm kiếm, Sắp xếp & Đánh giá độ phức tạp

## Mục tiêu bài học

Sau khi hoàn thành bài học sâu nhất của tầng **Rãnh Đại Dương (6.000–11.000m)**, sinh viên có thể:

- Trình bày ý tưởng, điều kiện áp dụng và mã giả của **Tìm kiếm tuần tự (Linear Search)** và **Tìm kiếm nhị phân (Binary Search)**.
- Mô phỏng từng bước **Sắp xếp nổi bọt (Bubble Sort)** và **Sắp xếp chọn (Selection Sort)** trên một dãy số cụ thể.
- Hiểu ý nghĩa của **ký pháp Big-O** và so sánh trực quan 4 mức độ phức tạp kinh điển: `O(1)`, `O(log n)`, `O(n)` và `O(n²)`.

## 1. Tìm kiếm tuần tự vs Tìm kiếm nhị phân

Khi cần tra cứu một mã sinh viên `x` trong danh sách `A[0..n-1]`, ta có hai chiến lược kinh điển:

### Tìm kiếm tuần tự (Linear Search)
- **Ý tưởng:** Kiểm tra lần lượt từng phần tử từ `A[0]` đến `A[n - 1]`. Nếu gặp `A[i] == x` thì trả về chỉ số `i`; nếu đi hết danh sách không thấy thì trả về `-1`.
- **Điều kiện:** Áp dụng cho **mọi danh sách** (không cần sắp xếp trước).
- **Số phép so sánh trường hợp xấu nhất:** `n` phép so sánh -> độ phức tạp **`O(n)`**.

### Tìm kiếm nhị phân (Binary Search)
- **Ý tưởng:** Yêu cầu bắt buộc là danh sách **đã được sắp xếp** (ví dụ tăng dần). Ở mỗi bước, so sánh `x` với phần tử ở giữa `mid = (left + right) DIV 2`:
  - Nếu `A[mid] == x`: tìm thấy, trả về `mid`.
  - Nếu `x < A[mid]`: loại bỏ toàn bộ nửa phải, tìm tiếp trên `[left, mid - 1]`.
  - Nếu `x > A[mid]`: loại bỏ toàn bộ nửa trái, tìm tiếp trên `[mid + 1, right]`.
- **Số phép so sánh trường hợp xấu nhất:** Mỗi bước giảm một nửa không gian tìm kiếm, nên tối đa khoảng `log2(n) + 1` bước -> độ phức tạp **`O(log n)`**.

```text
// Mã giả Tìm kiếm nhị phân trên mảng A[0..n-1] đã sắp xếp tăng dần
BẮT ĐẦU
    left <- 0
    right <- n - 1
    TRONG KHI left <= right THÌ
        mid <- (left + right) DIV 2
        NẾU A[mid] == x THÌ
            TRẢ VỀ mid
        NGƯỢC LẠI NẾU x < A[mid] THÌ
            right <- mid - 1
        NGƯỢC LẠI
            left <- mid + 1
        KẾT THÚC NẾU
    KẾT THÚC TRONG KHI
    TRẢ VỀ -1   // Không tìm thấy
KẾT THÚC
```

**Ví dụ minh họa:** Tìm `x = 23` trong danh sách đã sắp xếp `A = [4, 9, 15, 23, 31, 42, 58]` (`n = 7`):
- Lượt 1: `left = 0`, `right = 6` -> `mid = 3`, `A[3] = 23 == x` -> tìm thấy ngay sau **1** phép so sánh! (Tìm kiếm tuần tự cần 4 phép so sánh).
- Nếu tìm `x = 58`: Lượt 1 (`mid = 3`, `A[3]=23 < 58` -> `left=4`); Lượt 2 (`mid = 5`, `A[5]=42 < 58` -> `left=6`); Lượt 3 (`mid = 6`, `A[6]=58 == 58`) -> chỉ tốn **3** phép so sánh thay vì 7!

## 2. Thuật toán Sắp xếp: Nổi bọt & Chọn

Sắp xếp đưa danh sách về thứ tự tăng dần hoặc giảm dần để dễ thống kê và mở đường cho Tìm kiếm nhị phân.

### Sắp xếp nổi bọt (Bubble Sort)
- **Ý tưởng:** Lặp nhiều lượt; trong mỗi lượt, so sánh từng cặp phần tử **liền kề** `A[j]` và `A[j + 1]`. Nếu sai thứ tự (`A[j] > A[j + 1]` khi sắp tăng dần) thì **hoán đổi (swap)**. Sau mỗi lượt `i`, phần tử lớn nhất còn lại sẽ "nổi" về đúng vị trí cuối dãy `n - 1 - i`.

```text
// Mã giả Bubble Sort tăng dần cho A[0..n-1]
BẮT ĐẦU
    LẶP i TỪ 0 ĐẾN n - 2:
        daHoanDoi <- Sai
        LẶP j TỪ 0 ĐẾN n - 2 - i:
            NẾU A[j] > A[j + 1] THÌ
                tam <- A[j]
                A[j] <- A[j + 1]
                A[j + 1] <- tam
                daHoanDoi <- Đúng
            KẾT THÚC NẾU
        KẾT THÚC LẶP
        NẾU daHoanDoi == Sai THÌ
            DỪNG LẶP   // Dãy đã có thứ tự, dừng sớm
        KẾT THÚC NẾU
    KẾT THÚC LẶP
KẾT THÚC
```

**Mô phỏng Bubble Sort** trên dãy `[5, 1, 4, 2]`:
- **Lượt `i = 0`:** so sánh `(5,1)` đổi -> `[1, 5, 4, 2]`; `(5,4)` đổi -> `[1, 4, 5, 2]`; `(5,2)` đổi -> `[1, 4, 2, 5]`. (Số `5` đã nằm đúng cuối dãy).
- **Lượt `i = 1`:** `(1,4)` giữ; `(4,2)` đổi -> `[1, 2, 4, 5]`. (Số `4` đã về đúng vị trí).
- **Lượt `i = 2`:** `(1,2)` giữ -> không có hoán đổi nào (`daHoanDoi == Sai`) -> kết thúc sớm!

### Sắp xếp chọn (Selection Sort)
- **Ý tưởng:** Chia dãy thành phần đã sắp xếp (bên trái) và chưa sắp xếp (bên phải). Ở mỗi lượt `i` từ `0` đến `n - 2`, tìm chỉ số `minIdx` của phần tử **nhỏ nhất** trong đoạn `A[i..n-1]`, rồi hoán đổi `A[i]` với `A[minIdx]`.
- **Điểm mạnh so với Bubble Sort:** Số lần hoán đổi tối đa chỉ là `n - 1` (rất ít), nhưng số phép so sánh luôn là `n * (n - 1) / 2`, tương đương **`O(n²)`**.

## 3. Đánh giá độ phức tạp thuật toán với Big-O

Thay vì đo thời gian bằng giây (vốn phụ thuộc tốc độ CPU mạnh hay yếu), khoa học máy tính dùng ký pháp **Big-O** để mô tả **tốc độ tăng số thao tác cơ bản** khi kích thước dữ liệu `n` tăng lên rất lớn (thường xét trường hợp xấu nhất):

| Ký pháp Big-O | Tên gọi | Ví dụ thuật toán tiêu biểu | Số thao tác ước lượng (`n = 1.000`) | Số thao tác ước lượng (`n = 1.000.000`) |
| --- | --- | --- | --- | --- |
| **`O(1)`** | Hằng số (Constant) | Truy cập `A[5]`, kiểm tra chẵn lẻ `n MOD 2` | `1` | `1` |
| **`O(log n)`** | Logarit (Logarithmic) | Tìm kiếm nhị phân trên mảng đã sắp xếp | `~10` | `~20` |
| **`O(n)`** | Tuyến tính (Linear) | Tìm kiếm tuần tự, tính tổng, tìm Max/Min | `1.000` | `1.000.000` |
| **`O(n²)`** | Bậc hai (Quadratic) | Bubble Sort, Selection Sort (2 vòng lặp lồng nhau) | `1.000.000` | `1.000.000.000.000` |

Thứ tự tăng độ phức tạp từ nhanh nhất đến chậm nhất: **`O(1) < O(log n) < O(n) < O(n log n) < O(n²)`**. Với danh sách `1.000.000` bản ghi, Tìm kiếm nhị phân chỉ cần tối đa **20 bước**, trong khi Tìm kiếm tuần tự có thể tốn tới **1.000.000 bước**!

## Lỗi thường gặp & Cách khắc phục

- **Dùng Tìm kiếm nhị phân trên danh sách chưa sắp xếp:** Sẽ bỏ sót phần tử cần tìm vì loại nhầm nửa chứa đáp án. *Cách khắc phục:* Chỉ dùng Binary Search khi chắc chắn danh sách đã sắp xếp (hoặc sắp xếp trước một lần nếu cần tìm kiếm nhiều lần).
- **Hoán đổi 2 biến không dùng biến tạm:** Viết `A <- B; B <- A` làm mất hoàn toàn giá trị ban đầu của `A` (cả hai đều mang giá trị cũ của `B`). *Cách khắc phục:* Luôn dùng biến trung gian: `tam <- A; A <- B; B <- tam`.
- **Viết sai điều kiện dừng `TRONG KHI left < right` trong Binary Search:** Khi mảng chỉ còn 1 phần tử (`left == right`) mà đó lại là đáp án, vòng lặp sẽ thoát sớm và trả về `-1`. *Cách khắc phục:* Luôn dùng điều kiện `left <= right`.
- **Nhầm lẫn độ phức tạp vòng lặp nối tiếp với vòng lặp lồng nhau:** Hai vòng lặp `n` bước chạy *nối tiếp* nhau tốn `n + n = 2n` -> vẫn là `O(n)`, chỉ khi **lồng nhau** mới là `O(n²)`. *Cách khắc phục:* Đếm số vòng lặp lồng nhau phụ thuộc `n` và bỏ qua hệ số hằng.

## Tự kiểm tra nhanh

1. Để tìm một mã số trong danh bạ **1.024** sinh viên đã sắp xếp tăng dần bằng Tìm kiếm nhị phân, cần tối đa khoảng bao nhiêu phép so sánh? (Gợi ý: `2^10 = 1024`).
2. Cho dãy `[6, 3, 8, 2]`. Sau **lượt đầu tiên (`i = 0`)** của thuật toán Bubble Sort tăng dần, dãy trở thành gì?
3. Một thuật toán có 2 vòng lặp `FOR` chạy từ `1` đến `n` nằm **nối tiếp nhau** (không lồng nhau). Độ phức tạp thời gian theo Big-O của thuật toán này là `O(n)` hay `O(n²)`?
