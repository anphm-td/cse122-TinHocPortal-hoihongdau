---
id: ch5-06
chapterId: ch5
order: 6
title: "Ôn tập: Tư duy thuật toán trước kiểm tra"
shortTitle: "Ôn tập: Tư duy thuật toán"
summary: "Hệ thống hóa toàn bộ kiến thức Chương 5 (tầng Rãnh Đại Dương 6.000–11.000m), luyện dò vết mã giả và chuẩn bị chiến thuật hạ Trùm Cá Ốc Rãnh Mariana để mở khóa Bài thi Tổng kết Cuối kỳ."
status: published
badge: Ôn tập
badgeVariant: warning
tags: [Ôn tập, Thuật toán, Trace Table, Big-O, Kiểm tra Chương 5]
videoUrl: ""
videoCaption: "Video • Ôn tập Tư duy thuật toán trước kiểm tra Chương 5"
videoDuration: "14:45"
practiceId: TH-ALG03
rememberTitle: Ghi nhớ
rememberText: "Để vượt qua Trùm Cá Ốc Rãnh Mariana (≥ 7/10 trong 15 phút) và mở khóa Bài thi Tổng kết Cuối kỳ, hãy nắm chắc 4 trụ cột tư duy tính toán, ký hiệu lưu đồ, dò vết bảng Trace Table và so sánh O(1) / O(log n) / O(n) / O(n²)."
---

# Ôn tập: Tư duy thuật toán trước kiểm tra

## Mục tiêu bài học

Bài ôn tập cuối cùng ở độ sâu **6.000–11.000m (Tầng Rãnh Đại Dương)** giúp sinh viên:

- Hệ thống hóa trọn vẹn 5 mạch kiến thức trọng tâm của Chương 5 từ Phân rã bài toán đến Đánh giá độ phức tạp Big-O.
- Thực hành đọc hiểu, **dò vết (Trace Table)** nhanh và tìm lỗi sai logic trong các đoạn mã giả dạng câu hỏi trắc nghiệm.
- Sẵn sàng vượt qua **Đấu Trùm Chương 5 — Cá Ốc Rãnh Mariana** (10 câu / 15 phút / đạt `>= 7/10`) để mở khóa **Bài thi Tổng kết Cuối kỳ CSE122**.

## 1. Bản đồ tổng hợp kiến thức Chương 5

| Bài học | Trọng tâm cốt lõi cần nhớ | Dạng câu hỏi hay gặp trong đề kiểm tra |
| --- | --- | --- |
| **5.1 Tư duy tính toán & Phân rã** | 4 trụ cột (Phân rã, Nhận dạng mẫu, Trừu tượng hóa, Thiết kế thuật toán); mô hình IPO; 5 tính chất thuật toán | Nhận diện đúng trụ cột từ tình huống thực tế; phát hiện quy trình vi phạm tính dừng hoặc tính xác định |
| **5.2 Lưu đồ & Mã giả** | Oval (`Start/End`), Bình hành (`Input/Output`), Chữ nhật (`Process`), Hình thoi (`Decision` 1 vào – 2 ra); quy ước `<-` và thụt lề | Chọn đúng hình khối cho từng thao tác; chuyển đổi tương đương giữa lưu đồ và mã giả |
| **5.3 Biến, Kiểu dữ liệu & Rẽ nhánh** | `int`, `float`, `str`, `bool`; `DIV`, `MOD`; `VÀ`, `HOẶC`, `KHÔNG`; `IF`, `IF-ELSE`, bậc thang `ELSE IF` | Tính giá trị biểu thức `MOD` / logic; tìm lỗi xếp ngược ngưỡng trong `NẾU - NGƯỢC LẠI NẾU` |
| **5.4 Vòng lặp & Duyệt danh sách** | `FOR` vs `WHILE`; chỉ số mảng `0..n-1`; khởi tạo `tong <- 0`, `max <- A[0]`; kỹ thuật lập **Trace Table** | Chạy tay đoạn mã giả 4–6 dòng để tìm giá trị cuối của biến `tong`, `dem`, `i`; phát hiện vòng lặp vô hạn |
| **5.5 Tìm kiếm, Sắp xếp & Big-O** | Linear Search `O(n)` vs Binary Search `O(log n)` (cần sắp xếp trước); Bubble Sort & Selection Sort `O(n²)`; thứ tự Big-O | Đếm số bước Tìm kiếm nhị phân; xác định trạng thái mảng sau 1 lượt Bubble/Selection Sort; nhận diện độ phức tạp `O(1), O(log n), O(n), O(n²)` |

## 2. Bài tập mẫu tổng hợp trước khi Đấu Trùm

### Tình huống A: Dò vết nhanh vòng lặp kết hợp rẽ nhánh
Cho danh sách `A = [3, 8, 5, 10, 4]` (`n = 5`) và đoạn mã giả:

```text
tongChan <- 0
dem <- 0
LẶP i TỪ 0 ĐẾN 4:
    NẾU A[i] MOD 2 == 0 THÌ
        tongChan <- tongChan + A[i]
        dem <- dem + 1
    KẾT THÚC NẾU
KẾT THÚC LẶP
XUẤT tongChan, dem
```

**Bảng dò vết nhanh:**

| `i` | `A[i]` | `A[i] MOD 2 == 0` | `tongChan` | `dem` |
| --- | --- | --- | --- | --- |
| `0` | `3` | `Sai` | `0` | `0` |
| `1` | `8` | `Đúng` | `8` | `1` |
| `2` | `5` | `Sai` | `8` | `1` |
| `3` | `10` | `Đúng` | `18` | `2` |
| `4` | `4` | `Đúng` | `22` | `3` |

-> Kết quả xuất ra là `tongChan = 22` và `dem = 3`. Độ phức tạp thời gian của đoạn mã trên là **`O(n)`** vì chỉ duyệt mảng đúng một lượt.

### Tình huống B: So sánh hiệu năng thực tế trên danh sách 10.000 sinh viên
- Truy cập trực tiếp phần tử thứ 500 qua chỉ số `DS[499]`: **`O(1)`** (1 thao tác).
- Tìm sinh viên theo `MaSV` khi danh sách **đã sắp xếp** tăng dần theo `MaSV`: dùng **Tìm kiếm nhị phân** **`O(log n)`** (tối đa khoảng `14` phép so sánh vì `2^14 = 16.384`).
- Đếm số sinh viên có GPA `>= 3.2`: duyệt toàn bộ danh sách **`O(n)`** (`10.000` thao tác).
- Sắp xếp danh sách bằng **Bubble Sort** hoặc **Selection Sort**: **`O(n²)`** (cỡ hàng chục triệu phép so sánh).

## 3. Chiến thuật làm bài kiểm tra cuối Chương 5

- **Cấu trúc trận Đấu Trùm:** 10 câu trắc nghiệm chọn từ ngân hàng 15 câu, thời gian **15 phút**, cần đạt tối thiểu **7/10** để hạ **Cá Ốc Rãnh Mariana** và mở khóa **Bài thi Tổng kết Cuối kỳ** (không giới hạn số lượt thi lại).
- **Quy tắc 3 bước cho câu dò vết:** Đừng tính nhẩm trong đầu với vòng lặp trên 3 lượt; hãy kẻ nháp nhanh các cột biến (`i`, `A[i]`, `s`, `max`) để tránh cộng sót phần tử đầu hoặc cuối.
- **Kiểm tra điều kiện biên trước khi chọn đáp án:** Chú ý dấu `<` hay `<=`, chỉ số bắt đầu từ `0` hay `1`, mảng đã sắp xếp chưa trước khi chọn Tìm kiếm nhị phân.

## Lỗi thường gặp & Cách khắc phục

- **Nhầm lẫn câu hỏi "điều kiện bắt buộc của Tìm kiếm nhị phân":** Nhiều bạn chọn "số lượng phần tử phải là lũy thừa của 2" — điều này **sai**. Điều kiện bắt buộc duy nhất là **danh sách đã được sắp xếp theo thứ tự**.
- **Quên quy tắc bỏ hằng số trong Big-O:** Cho rằng thuật toán tốn `3n + 5` thao tác có độ phức tạp `O(3n)` hoặc `O(n²)`. *Cách khắc phục:* Trong Big-O, bỏ hệ số nhân và số hạng bậc thấp -> `3n + 5` thuộc **`O(n)`**.
- **Đọc sót từ khóa phủ định hoặc điều kiện `VÀ / HOẶC`:** Đặc biệt khi câu hỏi hỏi *"phát biểu nào SAI"* hoặc *"vi phạm tính chất nào"*. *Cách khắc phục:* Gạch chân từ khóa `KHÔNG`, `SAI`, `VÀ`, `HOẶC` trước khi chốt phương án.

## Tự kiểm tra nhanh

1. Cho mảng đã sắp xếp `A = [2, 6, 11, 18, 25, 30, 41]`. Khi chạy Tìm kiếm nhị phân tìm `x = 11`, phần tử `A[mid]` được so sánh đầu tiên có giá trị là bao nhiêu?
2. Sắp xếp các mức độ phức tạp sau theo thứ tự **từ nhanh nhất đến chậm nhất**: `O(n)`, `O(n²)`, `O(1)`, `O(log n)`.
3. Trong thuật toán hoán đổi hai biến `x` và `y`, vì sao cần thêm biến trung gian `tam`? Viết 3 dòng mã giả thực hiện đúng phép hoán đổi này.
