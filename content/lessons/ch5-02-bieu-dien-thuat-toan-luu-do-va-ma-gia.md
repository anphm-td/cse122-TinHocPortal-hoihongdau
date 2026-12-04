---
id: ch5-02
chapterId: ch5
order: 2
title: "Biểu diễn thuật toán: Lưu đồ & Mã giả"
shortTitle: Lưu đồ & Mã giả
summary: "Học cách mô tả thuật toán bằng ký hiệu lưu đồ chuẩn ISO, quy ước mã giả (pseudocode) độc lập ngôn ngữ lập trình và chuyển đổi hai chiều chính xác."
status: published
badge: Bài học
badgeVariant: info
tags: [Lưu đồ, Flowchart, Mã giả, Pseudocode, Biểu diễn thuật toán]
videoUrl: ""
videoCaption: "Video • Biểu diễn thuật toán bằng Lưu đồ và Mã giả"
videoDuration: "13:15"
practiceId: TH-ALG01
rememberTitle: Ghi nhớ
rememberText: "Lưu đồ trực quan hóa luồng điều khiển bằng hình khối chuẩn (Oval, Bình hành, Chữ nhật, Hình thoi), còn mã giả diễn đạt thuật toán súc tích, không phụ thuộc cú pháp riêng của C, Python hay Java."
---

# Biểu diễn thuật toán: Lưu đồ & Mã giả

## Mục tiêu bài học

Sau khi hoàn thành bài học này, sinh viên có thể:

- So sánh ưu và nhược điểm của 3 cách biểu diễn thuật toán: ngôn ngữ tự nhiên, **lưu đồ (Flowchart)** và **mã giả (Pseudocode)**.
- Sử dụng đúng các ký hiệu hình học tiêu chuẩn trong lưu đồ thuật toán.
- Viết được **mã giả** chuẩn mực, thụt lề mạch lạc và độc lập với ngôn ngữ lập trình.
- Chuyển đổi chính xác qua lại giữa mô tả bài toán, lưu đồ và mã giả cho bài toán tuần tự và rẽ nhánh cơ bản.

## 1. Ba cách biểu diễn thuật toán

Sau khi phân rã bài toán ở tầng lõi **Rãnh Đại Dương**, ta cần một ngôn ngữ chung để ghi lại lời giải trước khi lập trình. Có 3 phương pháp phổ biến:

1. **Ngôn ngữ tự nhiên (Liệt kê từng bước):** Dễ viết cho người mới, nhưng dài dòng, dễ gây hiểu nhầm khi có nhiều nhánh điều kiện hoặc vòng lặp lồng nhau.
2. **Lưu đồ (Flowchart):** Dùng các khối hình học tiêu chuẩn nối với nhau bằng mũi tên có hướng. Rất trực quan để kiểm tra luồng đi của chương trình, nhưng khó vẽ khi thuật toán dài hàng trăm dòng.
3. **Mã giả (Pseudocode):** Dùng từ khóa cấu trúc gần với tiếng Việt/tiếng Anh kết hợp phép toán toán học, tuân thủ quy tắc thụt lề. Gọn nhẹ, dễ chuyển sang Python, C, Java hay JavaScript.

## 2. Hệ thống ký hiệu chuẩn của Lưu đồ (Flowchart)

Để mọi kỹ sư và sinh viên đều đọc hiểu giống nhau, lưu đồ sử dụng các ký hiệu quy ước theo chuẩn ISO 5807:

| Hình khối | Tên gọi | Chức năng chính | Quy ước mũi tên |
| --- | --- | --- | --- |
| **Hình bầu dục (Oval)** | Bắt đầu / Kết thúc (`Start` / `End`) | Đánh dấu điểm khởi đầu và điểm dừng của thuật toán | `Start`: 0 vào, 1 ra; `End`: >= 1 vào, 0 ra |
| **Hình bình hành** | Nhập / Xuất (`Input` / `Output`) | Đọc dữ liệu từ người dùng hoặc hiển thị kết quả | 1 mũi tên vào, 1 mũi tên ra |
| **Hình chữ nhật** | Xử lý (`Process`) | Gán giá trị, tính toán công thức, cập nhật biến | 1 mũi tên vào, 1 mũi tên ra |
| **Hình thoi (Diamond)** | Điều kiện / Rẽ nhánh (`Decision`) | Kiểm tra biểu thức logic Đúng (`True`) hoặc Sai (`False`) | 1 mũi tên vào, đúng 2 mũi tên ra có nhãn `Đúng` / `Sai` |
| **Mũi tên (Flowline)** | Đường dòng chảy | Chỉ định thứ tự thực hiện từ bước này sang bước kế tiếp | Chạy từ trên xuống dưới, từ trái sang phải |
| **Hình tròn nhỏ** | Điểm nối (`Connector`) | Nối hai đoạn lưu đồ cùng trang khi hình quá rộng hoặc tránh cắt chéo đường | Dùng ký hiệu chữ cái giống nhau như `A` -> `A` |

Ví dụ cấu trúc dòng chảy của bài toán **tính diện tích và chu vi hình chữ nhật** có kiểm tra cạnh hợp lệ:

```text
       ( BẮT ĐẦU )
            |
            v
   / Nhập dài, rộng /
            |
            v
  < dài > 0 VÀ rộng > 0 ? > ---- Sai ----> / Xuất "Dữ liệu không hợp lệ" /
            |                                            |
          Đúng                                           |
            v                                            |
  [ dienTich <- dài * rộng ]                             |
  [ chuVi    <- 2 * (dài + rộng) ]                       |
            |                                            |
            v                                            |
  / Xuất dienTich, chuVi /                               |
            |                                            |
            +--------------------<-----------------------+
            v
       ( KẾT THÚC )
```

## 3. Quy ước viết Mã giả (Pseudocode) chuẩn

Mã giả không có trình biên dịch bắt lỗi cú pháp cứng nhắc, nhưng trong CSE122 cần tuân theo bộ quy ước thống nhất để bảo đảm tính rõ ràng:

- **Khối chương trình:** Mở bằng `BẮT ĐẦU` và đóng bằng `KẾT THÚC`.
- **Nhập / Xuất:** Dùng từ khóa `NHẬP <biến>` và `XUẤT <biểu thức hoặc chuỗi>`.
- **Phép gán:** Dùng mũi tên `<-` (ví dụ `tong <- tong + x`) để phân biệt rạch ròi với phép so sánh bằng `=` hoặc `==`.
- **Thụt lề (Indentation):** Mọi lệnh bên trong nhánh `NẾU...THÌ`, `NGƯỢC LẠI` hoặc vòng lặp `LẶP` đều phải thụt vào 4 khoảng trắng.
- **Đặt tên biến gợi nghĩa:** Dùng tên rõ ràng như `diemTB`, `soLuong`, tránh đặt toàn `a, b, c` khi bài toán có nhiều đại lượng.

Chuyển đổi chính bài toán hình chữ nhật phía trên sang **Mã giả**:

```text
BẮT ĐẦU
    NHẬP dai, rong
    NẾU dai > 0 VÀ rong > 0 THÌ
        dienTich <- dai * rong
        chuVi <- 2 * (dai + rong)
        XUẤT "Diện tích =", dienTich
        XUẤT "Chu vi =", chuVi
    NGƯỢC LẠI
        XUẤT "Dữ liệu không hợp lệ"
    KẾT THÚC NẾU
KẾT THÚC
```

Nhìn vào hai biểu diễn trên, ta thấy mọi khối trong lưu đồ đều ánh xạ **1-1** sang từng dòng lệnh trong mã giả: `Oval` tương ứng `BẮT ĐẦU / KẾT THÚC`, `Bình hành` tương ứng `NHẬP / XUẤT`, `Hình thoi` tương ứng `NẾU ... THÌ / NGƯỢC LẠI`, và `Chữ nhật` tương ứng các lệnh gán `<-`.

## Lỗi thường gặp & Cách khắc phục

- **Dùng sai hình khối lưu đồ:** Ví dụ dùng hình chữ nhật cho lệnh `Nhập x` hoặc `Xuất kết quả`. *Cách khắc phục:* Ghi nhớ quy tắc "Nhập/Xuất nghiêng (bình hành), Tính toán vuông (chữ nhật), Hỏi điều kiện nhọn (hình thoi)".
- **Hình thoi thiếu nhãn `Đúng` / `Sai` hoặc có 3 đường ra:** Làm người đọc không biết nhánh nào chạy khi điều kiện đúng. *Cách khắc phục:* Mỗi hình thoi chỉ kiểm tra một điều kiện nhị phân Đúng/Sai; nếu có 3 trường hợp (ví dụ `< 0`, `= 0`, `> 0`), hãy nối tiếp 2 hình thoi.
- **Nhánh cụt không dẫn về `KẾT THÚC`:** Một số nhánh rẽ bị bỏ lơ lửng không hội tụ về khối kết thúc. *Cách khắc phục:* Kiểm tra mọi đường đi từ `BẮT ĐẦU` đều phải đi tới duy nhất khối `KẾT THÚC`.
- **Mã giả không thụt lề hoặc thiếu `KẾT THÚC NẾU`:** Khiến cấu trúc khối lệnh bị nhập nhằng. *Cách khắc phục:* Luôn đóng khối rõ ràng bằng `KẾT THÚC NẾU`, `KẾT THÚC LẶP` và căn lề đều nhau.

## Tự kiểm tra nhanh

1. Trong lưu đồ thuật toán, hình khối nào bắt buộc có **1 đường vào và 2 đường ra** được gắn nhãn?
2. Vì sao trong mã giả ta nên dùng ký hiệu `<-` cho phép gán (ví dụ `x <- x + 1`) thay vì viết `x = x + 1`?
3. Hãy viết mã giả (tương ứng bài thực hành `TH-ALG01`) nhận vào điểm trung bình `dtb` (0–10) và in ra `"Đạt"` nếu `dtb >= 5.0`, ngược lại in `"Chưa đạt"`.
