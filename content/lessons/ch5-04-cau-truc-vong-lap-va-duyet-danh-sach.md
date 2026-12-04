---
id: ch5-04
chapterId: ch5
order: 4
title: Cấu trúc vòng lặp & Duyệt danh sách
shortTitle: Vòng lặp & Duyệt danh sách
summary: "Làm chủ vòng lặp FOR và WHILE, kỹ thuật duyệt danh sách để tính tổng, đếm điều kiện, tìm min/max và phương pháp lập bảng dò vết (Trace Table) kiểm chứng thuật toán."
status: published
badge: Bài học
badgeVariant: info
tags: [Vòng lặp, FOR, WHILE, Duyệt danh sách, Trace Table]
videoUrl: ""
videoCaption: "Video • Cấu trúc vòng lặp, Duyệt danh sách và Bảng dò vết"
videoDuration: "15:05"
practiceId: TH-ALG02
rememberTitle: Ghi nhớ
rememberText: "Dùng vòng lặp FOR khi biết trước số lần lặp và WHILE khi lặp theo điều kiện chưa biết trước số bước; luôn khởi tạo biến tích lũy (tong <- 0, dem <- 0, maxVal <- A[0]) và cập nhật biến điều khiển để bảo đảm tính dừng."
---

# Cấu trúc vòng lặp & Duyệt danh sách

## Mục tiêu bài học

Sau khi hoàn thành bài học này, sinh viên có thể:

- Phân biệt thời điểm sử dụng **vòng lặp biết trước số lần (`FOR`)** và **vòng lặp theo điều kiện (`WHILE` / `REPEAT-UNTIL`)**.
- Viết mã giả cho 3 mẫu thuật toán duyệt danh sách kinh điển: **tính tổng/trung bình**, **đếm phần tử thỏa điều kiện**, và **tìm giá trị lớn nhất / nhỏ nhất (Max / Min)**.
- Lập **bảng dò vết (Trace Table)** để theo dõi giá trị từng biến qua từng bước thực thi nhằm phát hiện sớm lỗi logic và lỗi lệch 1 đơn vị (off-by-one).

## 1. Phân biệt vòng lặp FOR và WHILE

Sức mạnh thực sự của máy tính nằm ở khả năng thực hiện hàng triệu thao tác lặp lại với độ chính xác tuyệt đối. Khi thiết kế vòng lặp, mọi cấu trúc đều phải rõ 3 thành phần: **khởi tạo**, **điều kiện tiếp tục/dừng**, và **bước cập nhật**.

| Đặc điểm | Vòng lặp `FOR` (Lặp với số lần biết trước) | Vòng lặp `WHILE` (Kiểm tra điều kiện trước) | Vòng lặp `LẶP ... CHO ĐẾN KHI` (Kiểm tra sau) |
| --- | --- | --- | --- |
| **Khi nào dùng** | Biết rõ phạm vi lặp (ví dụ duyệt từ `0` đến `n - 1`) | Chưa biết trước số lần lặp, phụ thuộc dữ liệu vào | Cần thân vòng lặp chạy **ít nhất 1 lần** rồi mới kiểm tra |
| **Số lần chạy tối thiểu** | `0` lần (nếu phạm vi rỗng) | `0` lần (nếu điều kiện sai ngay từ đầu) | `1` lần |
| **Ví dụ điển hình** | Tính tổng điểm của `n` sinh viên trong danh sách | Yêu cầu nhập lại mật khẩu cho đến khi đúng | Hiển thị menu chọn chức năng cho đến khi chọn "Thoát" |

## 2. Duyệt danh sách: Tổng, Đếm điều kiện & Tìm Max/Min

Một **danh sách (List / Array)** lưu trữ dãy `n` phần tử cùng kiểu dữ liệu, đánh chỉ số từ `0` đến `n - 1` (quy ước chuẩn của khoa học máy tính: phần tử đầu tiên là `A[0]`, phần tử cuối cùng là `A[n - 1]`).

Đoạn mã giả dưới đây kết hợp cả 3 bài toán cốt lõi trên một danh sách điểm `D[0..n-1]` (trực tiếp phục vụ bài thực hành `TH-ALG02`):

```text
BẮT ĐẦU
    NHẬP n, danh sách điểm D[0..n-1]  // giả sử n >= 1
    tong   <- 0
    demGioi <- 0
    maxDiem <- D[0]
    minDiem <- D[0]

    LẶP i TỪ 0 ĐẾN n - 1:
        tong <- tong + D[i]
        NẾU D[i] >= 8.0 THÌ
            demGioi <- demGioi + 1
        KẾT THÚC NẾU
        NẾU D[i] > maxDiem THÌ
            maxDiem <- D[i]
        KẾT THÚC NẾU
        NẾU D[i] < minDiem THÌ
            minDiem <- D[i]
        KẾT THÚC NẾU
    KẾT THÚC LẶP

    diemTB <- tong / n
    XUẤT "Điểm TB =", diemTB, "Số điểm Giỏi =", demGioi
    XUẤT "Cao nhất =", maxDiem, "Thấp nhất =", minDiem
KẾT THÚC
```

Một ví dụ thực tế khác dùng vòng lặp `WHILE` để **kiểm tra dữ liệu nhập hợp lệ** (bảo vệ đầu vào):

```text
BẮT ĐẦU
    NHẬP diem
    TRONG KHI diem < 0 HOẶC diem > 10 THÌ
        XUẤT "Điểm phải nằm trong [0, 10]. Vui lòng nhập lại:"
        NHẬP diem
    KẾT THÚC TRONG KHI
    XUẤT "Điểm hợp lệ:", diem
KẾT THÚC
```

## 3. Kỹ thuật lập Bảng dò vết (Trace Table)

**Bảng dò vết (Trace Table)** là công cụ mô phỏng tay từng bước chạy của máy tính: mỗi cột biểu diễn một biến hoặc biểu thức điều kiện, mỗi dòng ghi lại trạng thái ngay sau khi thực hiện xong một bước. Đây là kỹ năng cốt lõi để "soi" lỗi ở tầng **Rãnh Đại Dương** mà không cần chạy thử mù quáng.

Hãy dò vết thuật toán duyệt danh sách ở mục 2 với `n = 4` và danh sách `D = [7.5, 9.0, 6.0, 8.5]`:

| Bước / Vòng | `i` | `D[i]` | `tong` | `D[i] >= 8.0` | `demGioi` | `maxDiem` | `minDiem` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Khởi tạo | — | — | `0` | — | `0` | `7.5` | `7.5` |
| Lượt 1 | `0` | `7.5` | `7.5` | `Sai` | `0` | `7.5` | `7.5` |
| Lượt 2 | `1` | `9.0` | `16.5` | `Đúng` | `1` | `9.0` | `7.5` |
| Lượt 3 | `2` | `6.0` | `22.5` | `Sai` | `1` | `9.0` | `6.0` |
| Lượt 4 | `3` | `8.5` | `31.0` | `Đúng` | `2` | `9.0` | `6.0` |
| Kết thúc | `4` (dừng) | — | `31.0` | — | `2` | `9.0` | `6.0` |

Sau khi thoát vòng lặp: `diemTB = 31.0 / 4 = 7.75`, `demGioi = 2`, `maxDiem = 9.0`, `minDiem = 6.0`. Nhờ bảng dò vết, ta khẳng định chắc chắn thuật toán cho kết quả chính xác 100%.

## Lỗi thường gặp & Cách khắc phục

- **Vòng lặp vô hạn (Infinite Loop):** Quên cập nhật biến điều kiện trong `WHILE` (ví dụ `i <- 1; TRONG KHI i <= 5: XUẤT i` mà quên `i <- i + 1`), làm vi phạm tính dừng của thuật toán. *Cách khắc phục:* Luôn kiểm tra xem biểu thức điều kiện có tiến dần về trạng thái `Sai` sau mỗi lượt hay không.
- **Khởi tạo sai `maxVal <- 0` hoặc `minVal <- 0`:** Nếu danh sách toàn số âm (ví dụ nhiệt độ `[-5, -2, -8]`), khởi tạo `maxVal <- 0` sẽ trả về `0` dù `0` không có trong danh sách; nếu toàn số dương `[7.5, 9.0]`, khởi tạo `minVal <- 0` sẽ trả về `0` sai hoàn toàn. *Cách khắc phục:* Luôn khởi tạo `maxVal <- A[0]` và `minVal <- A[0]` (với danh sách khác rỗng).
- **Lỗi lệch 1 đơn vị (Off-by-one):** Duyệt `i` từ `0` đến `n` (thay vì `n - 1`) gây truy cập vượt quá chỉ số mảng `A[n]`, hoặc dùng `<` thay vì `<=` khi lặp từ `1` đến `n`. *Cách khắc phục:* Kiểm tra rõ số lượt chạy = `cuối - đầu + 1`.
- **Quên đặt lại biến tích lũy:** Không khởi tạo `tong <- 0` hoặc `dem <- 0` trước vòng lặp khiến biến chứa giá trị rác. *Cách khắc phục:* Khởi tạo tường minh mọi biến đếm và tổng ngay trước khối `LẶP`.

## Tự kiểm tra nhanh

1. Nếu danh sách `A` có `10` phần tử đánh chỉ số từ `0`, chỉ số của phần tử đầu tiên và phần tử cuối cùng là bao nhiêu?
2. Đoạn mã giả sau lặp bao nhiêu lần và giá trị cuối cùng của `s` là bao nhiêu? `s <- 0; i <- 1; TRONG KHI i <= 4: s <- s + i * 2; i <- i + 1; KẾT THÚC TRONG KHI`.
3. Vì sao không nên khởi tạo `minDiem <- 0` khi tìm điểm thấp nhất trong danh sách điểm thi `[6.5, 8.0, 5.5, 9.0]`?
