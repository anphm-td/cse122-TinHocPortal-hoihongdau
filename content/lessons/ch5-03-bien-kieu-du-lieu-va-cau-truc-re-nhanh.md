---
id: ch5-03
chapterId: ch5
order: 3
title: Biến, Kiểu dữ liệu & Cấu trúc rẽ nhánh
shortTitle: Biến, Kiểu dữ liệu & Rẽ nhánh
summary: "Nắm vững khái niệm biến, hằng, 4 kiểu dữ liệu cơ bản, phép toán logic và cách xây dựng cấu trúc rẽ nhánh đơn, đủ và bậc thang không chồng lấn ngưỡng."
status: published
badge: Bài học
badgeVariant: info
tags: [Biến, Kiểu dữ liệu, Biểu thức logic, Cấu trúc rẽ nhánh, IF-ELSE]
videoUrl: ""
videoCaption: "Video • Biến, Kiểu dữ liệu và Cấu trúc rẽ nhánh"
videoDuration: "14:10"
practiceId: TH-ALG01
rememberTitle: Ghi nhớ
rememberText: "Trong cấu trúc rẽ nhánh bậc thang (NẾU - NGƯỢC LẠI NẾU), máy tính kiểm tra điều kiện từ trên xuống và chỉ thực thi nhánh Đúng đầu tiên; do đó phải sắp xếp ngưỡng điểm theo đúng thứ tự đơn điệu."
---

# Biến, Kiểu dữ liệu & Cấu trúc rẽ nhánh

## Mục tiêu bài học

Sau khi hoàn thành bài học này, sinh viên có thể:

- Phân biệt **biến (Variable)**, **hằng (Constant)** và chọn đúng **kiểu dữ liệu cơ bản** cho từng loại thông tin trong bài toán.
- Đánh giá chính xác kết quả của biểu thức số học, biểu thức so sánh và biểu thức logic (`VÀ`, `HOẶC`, `PHỦ ĐỊNH`).
- Phân biệt cấu trúc **tuần tự** với 3 dạng **cấu trúc rẽ nhánh**: rẽ nhánh thiếu (`IF`), rẽ nhánh đủ (`IF-ELSE`) và rẽ nhánh bậc thang (`IF-ELSE IF-ELSE`).
- Tránh các lỗi logic kinh điển về thứ tự ngưỡng và ranh giới biên khi giải bài toán xếp loại, tính thuế hoặc tính giá bậc thang.

## 1. Biến, Hằng và 4 kiểu dữ liệu cơ bản

Để máy tính lưu trữ và biến đổi thông tin trong bộ nhớ RAM (đã học ở Chương 2), thuật toán sử dụng **biến** — một vùng nhớ được đặt tên có thể thay đổi giá trị trong quá trình chạy. Ngược lại, **hằng** giữ nguyên giá trị cố định xuyên suốt thuật toán (ví dụ `PI = 3.14159`, `THUE_VAT = 0.08`).

Mỗi biến cần gắn với một **kiểu dữ liệu (Data Type)** phù hợp để máy tính biết cách cấp phát bộ nhớ và chọn phép toán hợp lệ:

| Kiểu dữ liệu | Tên tiếng Anh | Miền giá trị ví dụ | Phép toán tiêu biểu | Ứng dụng trong CSE122 |
| --- | --- | --- | --- | --- |
| **Số nguyên** | Integer (`int`) | `-10`, `0`, `42`, `2026` | `+`, `-`, `*`, chia nguyên (`DIV`), chia lấy dư (`MOD`) | Số lượng sinh viên, số tín chỉ, năm sinh, biến đếm |
| **Số thực** | Float (`float`) | `3.14`, `8.75`, `-0.5` | `+`, `-`, `*`, `/` | Điểm trung bình (GPA), đơn giá, chiều cao |
| **Chuỗi ký tự** | String (`str`) | `"SV001"`, `"Nguyễn An"`, `"Giỏi"` | Ghép chuỗi, tính độ dài, cắt chuỗi | Họ tên, mã sinh viên, email, nhãn xếp loại |
| **Logic (Boolean)** | Boolean (`bool`) | `Đúng` (`True`), `Sai` (`False`) | `VÀ` (`AND`), `HOẶC` (`OR`), `PHỦ ĐỊNH` (`NOT`) | Trạng thái đạt/rớt, điều kiện rẽ nhánh và dừng vòng lặp |

Lưu ý sự khác nhau giữa phép chia thường `/`, chia lấy nguyên `DIV` và chia lấy dư `MOD`: ví dụ với số nguyên `17` và `5`, ta có `17 / 5 = 3.4`, `17 DIV 5 = 3`, và `17 MOD 5 = 2`. Phép `MOD` cực kỳ hữu ích để kiểm tra số chẵn (`n MOD 2 == 0`) hoặc năm nhuận.

## 2. Biểu thức so sánh và Phép toán logic

Mọi quyết định rẽ nhánh đều dựa trên một **biểu thức điều kiện** trả về kiểu `Boolean` (`Đúng` hoặc `Sai`):

- **Toán tử so sánh:** `==` (bằng), `!=` (khác), `>` (lớn hơn), `>=` (lớn hơn hoặc bằng), `<` (nhỏ hơn), `<=` (nhỏ hơn hoặc bằng).
- **Toán tử logic:**
  - `A VÀ B` (`AND`): Chỉ `Đúng` khi **cả hai** vế đều `Đúng`.
  - `A HOẶC B` (`OR`): `Đúng` khi **ít nhất một** trong hai vế `Đúng`.
  - `KHÔNG A` (`NOT`): Đảo ngược giá trị chân lý (`Đúng` thành `Sai`, `Sai` thành `Đúng`).

Ví dụ: Điều kiện một sinh viên được dự thi cuối kỳ là *"điểm chuyên cần >= 5 VÀ số buổi vắng <= 3"*. Nếu `chuyenCan = 8` và `soBuoiVang = 4`, biểu thức `(8 >= 5) VÀ (4 <= 3)` trở thành `Đúng VÀ Sai` cho kết quả `Sai`.

## 3. Ba dạng cấu trúc rẽ nhánh trong thuật toán

Theo định lý lập trình cấu trúc (Böhm–Jacopini), mọi thuật toán đều được tạo nên từ 3 khối xây dựng cơ bản: **Tuần tự**, **Rẽ nhánh** và **Vòng lặp**. Riêng **cấu trúc rẽ nhánh (Selection)** cho phép thuật toán chọn một hướng thực thi tùy thuộc điều kiện tại thời điểm chạy:

1. **Rẽ nhánh thiếu (`NẾU ... THÌ`):** Chỉ làm thêm việc khi điều kiện đúng; nếu sai thì bỏ qua.
2. **Rẽ nhánh đủ (`NẾU ... THÌ ... NGƯỢC LẠI`):** Bắt buộc chọn đúng 1 trong 2 nhánh loại trừ nhau.
3. **Rẽ nhánh bậc thang (`NẾU ... NGƯỢC LẠI NẾU ... NGƯỢC LẠI`):** Chia miền dữ liệu thành nhiều khoảng liên tiếp (như xếp loại học lực).

Ví dụ mã giả chuẩn cho bài toán **xếp loại học lực sinh viên** (thang điểm 10, gắn trực tiếp với bài thực hành `TH-ALG01`):

```text
BẮT ĐẦU
    NHẬP diemTB
    NẾU diemTB < 0 HOẶC diemTB > 10 THÌ
        XUẤT "Điểm không hợp lệ"
    NGƯỢC LẠI NẾU diemTB >= 9.0 THÌ
        xepLoai <- "Xuất sắc"
        XUẤT xepLoai
    NGƯỢC LẠI NẾU diemTB >= 8.0 THÌ
        xepLoai <- "Giỏi"
        XUẤT xepLoai
    NGƯỢC LẠI NẾU diemTB >= 7.0 THÌ
        xepLoai <- "Khá"
        XUẤT xepLoai
    NGƯỢC LẠI NẾU diemTB >= 5.0 THÌ
        xepLoai <- "Trung bình"
        XUẤT xepLoai
    NGƯỢC LẠI
        xepLoai <- "Yếu"
        XUẤT xepLoai
    KẾT THÚC NẾU
KẾT THÚC
```

Hãy quan sát điểm tinh tế: ở nhánh `diemTB >= 8.0`, ta **không cần** viết thêm `VÀ diemTB < 9.0` vì những giá trị `>= 9.0` đã bị chặn ở nhánh ngay phía trên.

## Lỗi thường gặp & Cách khắc phục

- **Sắp xếp ngược thứ tự điều kiện trong `NẾU - NGƯỢC LẠI NẾU`:** Nếu đặt `NẾU diemTB >= 5.0` lên đầu tiên, thì sinh viên được `9.5` điểm cũng bị xếp loại `"Trung bình"` vì nhánh đầu đã thỏa mãn và bỏ qua các nhánh sau. *Cách khắc phục:* Luôn kiểm tra từ ngưỡng cao nhất xuống thấp nhất (hoặc thấp nhất lên cao nhất) một cách nhất quán.
- **Dùng chuỗi nhiều lệnh `NẾU` rời rạc thay cho `NGƯỢC LẠI NẾU`:** Khi viết hai lệnh `NẾU` độc lập (`NẾU diemTB >= 9.0` rồi `NẾU diemTB >= 8.0`), giá trị `9.2` sẽ kích hoạt cả hai nhánh và in ra hai kết quả trái ngược nhau. *Cách khắc phục:* Dùng `NGƯỢC LẠI NẾU` khi các trường hợp loại trừ lẫn nhau.
- **Hở ranh giới biên (`>` thay vì `>=`):** Ví dụ kiểm tra `diemTB > 8.0` và `diemTB < 8.0` sẽ làm giá trị đúng bằng `8.0` bị lọt khe không rơi vào nhánh nào. *Cách khắc phục:* Luôn kiểm thử các điểm biên quan trọng (`0`, `5.0`, `7.0`, `8.0`, `9.0`, `10`).
- **Nhầm lẫn phép gán và phép so sánh:** Viết `NẾU x <- 5` thay vì `NẾU x == 5`. *Cách khắc phục:* Trong biểu thức điều kiện chỉ dùng `==`, `!=`, `<`, `<=`, `>`, `>=`.

## Tự kiểm tra nhanh

1. Cho `a = 14`, `b = 4`. Tính giá trị của các biểu thức: `a DIV b`, `a MOD b`, và `(a MOD 2 == 0) VÀ (b > 5)`.
2. Một sinh viên nhập mã số `"012345"` có số `0` đứng đầu. Nên chọn kiểu dữ liệu nào (`Integer` hay `String`) để không bị mất chữ số `0`? Giải thích ngắn gọn.
3. Trong đoạn mã giả xếp loại học lực ở mục 3, nếu người dùng nhập `diemTB = 8.0`, thuật toán sẽ kiểm tra bao nhiêu điều kiện và in ra kết quả gì?
