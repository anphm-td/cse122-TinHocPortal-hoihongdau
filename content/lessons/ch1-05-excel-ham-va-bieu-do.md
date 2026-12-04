---
id: ch1-05
chapterId: ch1
order: 5
title: "Excel: Hàm và biểu đồ"
shortTitle: "Excel: Hàm và biểu đồ"
summary: Làm chủ địa chỉ ô tương đối/tuyệt đối, các hàm tính toán, điều kiện, dò tìm (SUM, AVERAGE, IF, COUNTIF, VLOOKUP) và trực quan hóa dữ liệu bằng biểu đồ Excel.
status: published
badge: Bài học
badgeVariant: info
tags: [Excel, Hàm, VLOOKUP, Biểu đồ]
videoUrl: ""
videoCaption: Video • Excel hàm tính toán và biểu đồ trực quan
videoDuration: "15:40"
practiceId: TH-E03
rememberTitle: Ghi nhớ
rememberText: Khi kéo sao chép công thức có bảng dò tìm như VLOOKUP, luôn bấm F4 để cố định vùng bảng bằng địa chỉ tuyệt đối ($F$2:$G$6) và chọn FALSE (0) để dò chính xác.
---

# Excel: Hàm và biểu đồ

## Mục tiêu bài học

Trong hệ sinh thái **Tầng Mặt Trời (0–200m)**, Microsoft Excel là "bộ máy tính toán và trực quan hóa" mạnh mẽ nhất cho dữ liệu dạng bảng. Sau bài học này, sinh viên có thể:

- Phân biệt chính xác **địa chỉ tương đối**, **địa chỉ tuyệt đối** và **địa chỉ hỗn hợp** khi sao chép công thức bằng Fill Handle.
- Viết thành thạo các nhóm hàm nền tảng: thống kê (`SUM`, `AVERAGE`, `MIN`, `MAX`, `COUNT`, `COUNTIF`, `SUMIF`), logic (`IF`, `AND`, `OR`) và dò tìm (`VLOOKUP`).
- Chọn đúng loại **biểu đồ (Chart)** theo mục tiêu phân tích dữ liệu và trình bày biểu đồ đầy đủ thành phần chuẩn báo cáo.

## Địa chỉ ô và các nhóm hàm thiết yếu trong Excel

Mọi công thức trong Excel đều bắt đầu bằng dấu `=`. Khi dùng tay kéo ô (*Fill Handle*) để sao chép công thức sang các dòng/cột khác, hành vi thay đổi địa chỉ phụ thuộc vào dấu `$` (chuyển đổi nhanh bằng phím **`F4`**):

- **Địa chỉ tương đối (`B2`):** Tự động thay đổi cả cột và dòng theo hướng kéo (ví dụ kéo từ `D2` xuống `D3` thì `B2` thành `B3`).
- **Địa chỉ tuyệt đối (`$B$2`):** Cố định hoàn toàn cả cột `B` và dòng `2` dù sao chép đi đâu — bắt buộc dùng cho ô hệ số chung (thuế suất, trọng số điểm) và bảng tra cứu `VLOOKUP`.
- **Địa chỉ hỗn hợp (`$B2` hoặc `B$2`):** Chỉ cố định cột hoặc chỉ cố định dòng, rất hữu ích khi lập bảng tính 2 chiều.

### Bảng tổng hợp các hàm trọng tâm môn CSE122

| Nhóm hàm | Cú pháp mẫu | Ý nghĩa và ví dụ ứng dụng thực tế |
| :--- | :--- | :--- |
| **Thống kê cơ bản** | `=SUM(C2:C10)`, `=AVERAGE(C2:E2)` | Tính tổng doanh số, điểm trung bình, giá trị lớn nhất (`MAX`), nhỏ nhất (`MIN`), đếm ô số (`COUNT`) |
| **Thống kê có điều kiện** | `=COUNTIF(F2:F50, "Đạt")`, `=SUMIF(B2:B20, "Q1", D2:D20)` | Đếm số sinh viên đạt môn; tính tổng doanh thu riêng của Quý 1 |
| **Logic rẽ nhánh** | `=IF(E2>=5, "Đạt", "Học lại")` | Xét kết quả tự động; có thể lồng `IF` hoặc kết hợp `AND(E2>=8, D2>=6.5)` |
| **Dò tìm theo cột** | `=VLOOKUP(E2, $H$2:$I$6, 2, TRUE)` hoặc `FALSE` | Tra cứu tên ngành/xếp loại từ bảng phụ: đối số thứ 4 là `FALSE` (`0`) để dò **chính xác**, `TRUE` (`1`) để dò **xấp xỉ theo khoảng tăng dần** |

> Ví dụ bảng điểm sinh viên: Ô điểm tổng kết `E2 = B2*$B$1 + C2*$C$1 + D2*$D$1` (với dòng 1 chứa trọng số 20%–30%–50%), ô xếp loại `F2 = IF(E2>=8.5, "Giỏi", IF(E2>=7, "Khá", IF(E2>=5, "Trung bình", "Không đạt")))`.

## Trực quan hóa dữ liệu bằng Biểu đồ (Charts)

Biểu đồ biến những hàng số khô khan thành thông tin dễ nắm bắt trong vài giây. Quy trình tạo biểu đồ chuẩn (khớp bài thực hành **TH-E03**) gồm:

1. **Chọn vùng dữ liệu sạch:** Bôi đen cả dòng tiêu đề cột và cột nhãn danh mục (không chọn dòng "Tổng cộng" khi vẽ biểu đồ cột/tròn để tránh làm méo tỷ lệ).
2. **Chọn đúng loại biểu đồ** trong thẻ **Insert → Charts**:
   - **Column / Bar Chart (Biểu đồ cột/thanh):** So sánh giá trị giữa các danh mục (ví dụ doanh số theo từng sản phẩm hoặc từng quý).
   - **Line Chart (Biểu đồ đường):** Thể hiện xu hướng biến động theo thời gian (doanh thu 12 tháng, tăng trưởng qua các năm).
   - **Pie Chart (Biểu đồ tròn):** Thể hiện **tỷ trọng phần trăm** của từng thành phần trong một tổng thể 100% (chỉ nên dùng khi có ≤ 6 danh mục và không có số âm).
3. **Hoàn thiện thành phần biểu đồ** qua nút **`+` (Chart Elements)**: đặt **Chart Title** rõ ràng (nêu rõ cái gì – ở đâu – thời gian nào), bật **Axis Titles** (kèm đơn vị như *triệu đồng*), bật **Data Labels** khi cần đọc nhanh con số và đặt **Legend** gọn gàng.

## Lỗi thường gặp & Cách khắc phục

| Mã lỗi Excel | Nguyên nhân phổ biến | Cách khắc phục nhanh |
| :--- | :--- | :--- |
| `#DIV/0!` | Chia cho `0` hoặc ô mẫu số đang trống | Kiểm tra lại ô mẫu số hoặc bọc bằng `=IFERROR(A2/B2, 0)` |
| `#NAME?` | Gõ sai tên hàm (ví dụ `=AVARAGE(...)`) hoặc quên ngoặc kép quanh chuỗi văn bản | Kiểm tra lại chính tả hàm và đặt chuỗi chữ trong dấu `"..."` |
| `#VALUE!` | Thực hiện phép toán số học trên ô chứa chữ (ví dụ `=10+"5 điểm"`) | Làm sạch kiểu dữ liệu, chỉ nhập số thuần và định dạng đơn vị qua *Number Format* |
| `#N/A` | Hàm `VLOOKUP` không tìm thấy giá trị khớp (thường do quên cố định `$` bảng dò hoặc dư khoảng trắng) | Bấm `F4` cố định `table_array`, kiểm tra khoảng trắng thừa bằng hàm `TRIM()` |
| `####` | Độ rộng cột quá hẹp để hiển thị hết chữ số/ngày tháng | Nhấp đúp vào vách ngăn bên phải tiêu đề cột để *AutoFit Column Width* |

## Tự kiểm tra nhanh

1. Nếu bạn muốn theo dõi sự biến động điểm trung bình của lớp qua 6 học kỳ liên tiếp và so sánh tỷ trọng đóng góp doanh thu của 4 chi nhánh trong tổng doanh thu năm, bạn nên chọn lần lượt hai loại biểu đồ nào?
2. Tại sao công thức `=VLOOKUP(A2, E2:F10, 2, FALSE)` trả về đúng ở dòng 2 nhưng khi kéo xuống các dòng dưới lại bắt đầu báo lỗi `#N/A`?
