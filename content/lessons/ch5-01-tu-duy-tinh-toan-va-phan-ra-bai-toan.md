---
id: ch5-01
chapterId: ch5
order: 1
title: Tư duy tính toán & Phân rã bài toán
shortTitle: Tư duy tính toán & Phân rã
summary: "Khám phá 4 trụ cột của tư duy tính toán, mô hình IPO và kỹ thuật phân rã bài toán phức tạp thành các bước tường minh cho máy tính."
status: published
badge: Bài học
badgeVariant: info
tags: [Tư duy tính toán, Phân rã bài toán, Mô hình IPO, Thuật toán]
videoUrl: ""
videoCaption: "Video • Tư duy tính toán & Phân rã bài toán"
videoDuration: "11:20"
practiceId: ""
rememberTitle: Ghi nhớ
rememberText: "Mọi thuật toán chuẩn đều khởi đầu bằng việc xác định rõ Đầu vào (Input), Đầu ra (Output) và 4 trụ cột tư duy tính toán: Phân rã, Nhận dạng mẫu, Trừu tượng hóa, Thiết kế thuật toán."
---

# Tư duy tính toán & Phân rã bài toán

## Mục tiêu bài học

Sau khi hoàn thành bài học mở đầu tầng **Rãnh Đại Dương (6.000–11.000m)** — tầng lõi sâu nhất của khoa học máy tính, sinh viên có thể:

- Trình bày khái niệm **tư duy tính toán (Computational Thinking)** và vai trò nền tảng của thuật toán đối với mọi phần mềm.
- Phân biệt và áp dụng **4 trụ cột** của tư duy tính toán vào bài toán học tập và đời sống.
- Phân tích bài toán theo mô hình **IPO (Input – Process – Output)** và mô tả đúng các đặc trưng bắt buộc của một thuật toán.
- Thực hiện **phân rã bài toán (Decomposition)** từ trên xuống (Top-down) trước khi chuyển sang bước vẽ lưu đồ hay viết mã giả.

## 1. Tư duy tính toán và 4 trụ cột cốt lõi

Ở các tầng trên của hành trình CSE122, chúng ta đã sử dụng phần mềm văn phòng, hiểu hệ điều hành, mạng Internet và bảo mật. Khi lặn xuống tầng **Rãnh Đại Dương (6.000–11.000m)**, ta chạm đến phần lõi của khoa học máy tính: cách con người diễn đạt bài toán sao cho máy tính có thể thực thi chính xác và tự động.

**Tư duy tính toán (Computational Thinking)** không đồng nghĩa với việc "suy nghĩ như máy tính", mà là phương pháp giải quyết vấn đề một cách hệ thống sao cho lời giải có thể được biểu diễn thành quy trình thực thi rõ ràng. Tư duy tính toán dựa trên **4 trụ cột**:

| Trụ cột | Tên tiếng Anh | Ý nghĩa cốt lõi | Ví dụ trong bài toán quản lý điểm sinh viên |
| --- | --- | --- | --- |
| **Phân rã** | Decomposition | Chia bài toán lớn thành các bài toán con nhỏ, độc lập và dễ xử lý hơn | Chia hệ thống quản lý điểm thành: nhập điểm, tính trung bình, xếp loại, xuất bảng tổng kết |
| **Nhận dạng mẫu** | Pattern Recognition | Tìm điểm tương đồng, quy luật lặp lại giữa các vấn đề hoặc dữ liệu | Nhận ra mọi sinh viên đều áp dụng chung một công thức tính điểm học phần và cùng bộ ngưỡng xếp loại |
| **Trừu tượng hóa** | Abstraction | Lược bỏ chi tiết không liên quan, chỉ giữ lại thuộc tính cần thiết cho bài toán | Khi tính GPA, chỉ giữ mã SV, số tín chỉ và điểm; bỏ qua sở thích, địa chỉ hay ảnh đại diện |
| **Thiết kế thuật toán** | Algorithm Design | Xây dựng dãy hữu hạn các bước tường minh để đi từ đầu vào đến đầu ra | Viết trình tự 5 bước đọc điểm, kiểm tra hợp lệ, tính trọng số, xét ngưỡng và in xếp loại |

## 2. Thuật toán là gì & Mô hình IPO

**Thuật toán (Algorithm)** là một dãy hữu hạn các thao tác được sắp xếp theo trình tự xác định sao cho khi thực hiện trên dữ liệu đầu vào hợp lệ, hệ thống sẽ dừng lại sau một số hữu hạn bước và cho ra kết quả đúng.

Để không bị lạc hướng khi đứng trước một yêu cầu dài dòng, bước đầu tiên luôn là xác định **mô hình IPO**:

- **Input (Đầu vào):** Dữ liệu ban đầu cần cung cấp cho thuật toán và miền giá trị hợp lệ của chúng.
- **Process (Xử lý):** Chuỗi bước biến đổi, tính toán, kiểm tra điều kiện hoặc lặp lại trên dữ liệu đầu vào.
- **Output (Đầu ra):** Kết quả cuối cùng cần hiển thị, lưu trữ hoặc trả về cho người dùng.

Một thuật toán đạt chuẩn khoa học máy tính phải thỏa mãn **5 tính chất cơ bản**:

1. **Tính đầu vào (Input):** Có 0 hoặc nhiều dữ liệu đầu vào được xác định rõ ràng.
2. **Tính đầu ra (Output):** Có ít nhất 1 kết quả đầu ra tương ứng với mục tiêu bài toán.
3. **Tính dừng (Finiteness):** Phải kết thúc sau một số hữu hạn bước, không rơi vào vòng lặp vô hạn.
4. **Tính xác định (Definiteness):** Mỗi bước chỉ có duy nhất một cách hiểu, không mơ hồ (tránh cụm từ chung chung như "tính đại khái" hoặc "số khá lớn").
5. **Tính hiệu quả & đúng đắn (Effectiveness & Correctness):** Mỗi thao tác đều khả thi để máy tính thực hiện trong thời gian chấp nhận được và cho kết quả chính xác với mọi bộ dữ liệu hợp lệ.

## 3. Kỹ thuật phân rã bài toán theo hướng Top-down

Với bài toán phức tạp, việc viết ngay các câu lệnh chi tiết rất dễ dẫn đến bỏ sót trường hợp biên. Phương pháp **Phân rã từ trên xuống (Top-down Design)** giúp tách bài toán thành cây nhiệm vụ nhiều mức:

```text
BÀI TOÁN CHÍNH: Tính học bổng khuyến khích học tập học kỳ
├── Input : Danh sách sinh viên (MaSV, GPA, DiemRenLuyen, SoTinChi)
├── Output: Danh sách sinh viên đạt học bổng & Mức học bổng
└── Process (Phân rã thành 4 bài toán con):
    ├── Bước 1: Kiểm tra tính hợp lệ dữ liệu đầu vào
    │           (0 <= GPA <= 4.0; 0 <= DiemRenLuyen <= 100; SoTinChi >= 15)
    ├── Bước 2: Lọc sinh viên đủ điều kiện tối thiểu
    │           (GPA >= 3.2 và DiemRenLuyen >= 80 và không rớt môn)
    ├── Bước 3: Phân mức học bổng theo ngưỡng GPA
    │           (Xuất sắc >= 3.6; Giỏi từ 3.2 đến < 3.6)
    └── Bước 4: Sắp xếp theo GPA giảm dần và in danh sách theo chỉ tiêu
```

Mỗi nhánh nhỏ sau khi phân rã đều có Input/Output cục bộ rõ ràng, giúp dễ kiểm thử độc lập và dễ chuyển đổi thành **lưu đồ** hoặc **mã giả** ở bài học tiếp theo.

## Lỗi thường gặp & Cách khắc phục

- **Viết bước xử lý trước khi xác định Input/Output:** Dẫn đến thừa hoặc thiếu dữ liệu cần nhập. *Cách khắc phục:* Luôn viết rõ 2 dòng `Input` và `Output` kèm điều kiện ràng buộc (ví dụ: điểm từ 0 đến 10) ngay đầu bài làm.
- **Mô tả bước thuật toán mơ hồ:** Ví dụ viết "Nếu điểm cao thì thưởng" mà không nêu ngưỡng cụ thể. *Cách khắc phục:* Thay mọi tính từ định tính bằng biểu thức định lượng cụ thể (`diemTB >= 8.0`).
- **Nhầm lẫn Trừu tượng hóa với Phân rã:** Phân rã là *chia nhỏ việc lớn thành việc nhỏ*, còn Trừu tượng hóa là *ẩn chi tiết thừa, giữ lại thông tin cốt lõi*. *Cách khắc phục:* Hỏi "Đang tách thành các bước con?" (Phân rã) hay "Đang lọc bỏ thông tin không cần thiết?" (Trừu tượng hóa).
- **Quên kiểm tra trường hợp biên (Edge Cases):** Ví dụ chia cho `0` khi danh sách rỗng hoặc nhập số âm cho số tín chỉ. *Cách khắc phục:* Luôn dành một bước kiểm tra hợp lệ đầu vào trước khi tính toán.

## Tự kiểm tra nhanh

1. Khi thiết kế chức năng tính tiền điện sinh hoạt, việc bỏ qua tên màu sơn nhà hay nghề nghiệp chủ hộ và chỉ giữ lại `chiSoCu`, `chiSoMoi`, `donGiaBacThang` thể hiện trụ cột nào của tư duy tính toán?
2. Một quy trình gồm bước: *"Lặp mãi việc cộng thêm 1 vào biến đếm cho đến khi người dùng thấy đủ"* vi phạm những tính chất nào của thuật toán?
3. Hãy xác định `Input`, `Output` và phân rã thành 3–4 bước con cho bài toán: *Tính hóa đơn thanh toán siêu thị có áp dụng mã giảm giá 10% cho đơn hàng từ 500.000đ trở lên*.
