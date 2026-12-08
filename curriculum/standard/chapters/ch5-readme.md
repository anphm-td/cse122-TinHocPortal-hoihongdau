# Chương 5 • Tư duy thuật toán

> **Học phần CSE122 — Tin học đại cương qua thực hành** | **Khối kiến thức:** Tầng Lõi Thuật toán (Algorithm Core) | **Thời lượng:** 6 bài học lý thuyết • 3 bài thực hành • 1 bài kiểm tra cuối chương

---

## Giới thiệu Chương 5

Chương 5 là chương tổng hợp nền tảng tư duy khoa học máy tính của học phần **CSE122 — Tin học đại cương**. Sau khi nắm vững ứng dụng văn phòng (Chương 1), kiến trúc máy tính & hệ điều hành (Chương 2), mạng máy tính & Internet (Chương 3) và an toàn thông tin (Chương 4), sinh viên sẽ đi sâu vào tầng lõi chi phối mọi phần mềm hiện đại: **Tư duy thuật toán (Algorithmic Thinking)**.

Mục tiêu cốt lõi của chương không phải là ép người học ghi nhớ máy móc cú pháp của một ngôn ngữ lập trình cụ thể, mà là rèn luyện năng lực phân tích và giải quyết vấn đề có hệ thống: biết phân rã yêu cầu phức tạp thành mô-đun nhỏ, đặc tả rõ ràng theo mô hình `Input – Process – Output (IPO)`, biểu diễn giải pháp trực quan bằng lưu đồ khối chuẩn ISO 5807 và giả mã, điều khiển luồng thực thi bằng cấu trúc rẽ nhánh – vòng lặp kết hợp Bảng vết (`Trace Table`), so sánh hiệu năng thuật toán tìm kiếm – sắp xếp theo ký pháp Big-O, và thẩm định chất lượng lời giải thông qua kiểm thử, gỡ lỗi và tối ưu hóa.

---

## Lộ trình học tập Chương 5

```mermaid
flowchart TD
    B01["ch5-01: Tư duy máy tính & Mô hình IPO"] --> B02["ch5-02: Giả mã & Lưu đồ khối chuẩn ISO"]
    B02 --> TH01(["TH-ALG01: Phân tích IPO & Vẽ lưu đồ thực tế"])
    TH01 --> B03["ch5-03: Biến, kiểu dữ liệu & Cấu trúc rẽ nhánh"]
    B03 --> B04["ch5-04: Cấu trúc vòng lặp & Bảng vết Trace Table"]
    B04 --> TH02(["TH-ALG02: Mô phỏng vòng lặp & Lập bảng vết"])
    TH02 --> B05["ch5-05: Thuật toán tìm kiếm & Sắp xếp cơ bản"]
    B05 --> B06["ch5-06: Kiểm thử, gỡ lỗi & Tối ưu hóa thuật toán"]
    B06 --> TH03(["TH-ALG03: Thiết kế & Kiểm thử tìm kiếm – sắp xếp"])
    TH03 --> QUIZ{"Kiểm tra cuối chương 5 (quiz-ch5)"}
    QUIZ -- "Đạt >= 7/10 điểm" --> FINAL(["Mở khóa Bài thi Tổng kết Cuối kỳ (final-exam)"])
    QUIZ -- "Chưa đạt (< 7/10)" --> REVIEW["Ôn tập bài học & Làm lại bài kiểm tra"]
    REVIEW --> QUIZ
```

---

## Danh mục Bài học lý thuyết (6 Bài học)

| Mã bài | Tên bài học | Thời lượng | Thực hành gắn kết | Nội dung trọng tâm |
| :---: | :--- | :---: | :---: | :--- |
| **ch5-01** | [Bài 01: Tư duy máy tính và quy trình giải quyết bài toán](../lessons/ch5-01-tu-duy-may-tinh-va-quy-trinh-giai-quyet-bai-toan.md) | 12 phút | `TH-ALG01` | 4 trụ cột Computational Thinking (Phân rã, Nhận diện mẫu, Trừu tượng hóa, Thiết kế thuật toán), mô hình IPO và quy trình 5 bước giải quyết bài toán. |
| **ch5-02** | [Bài 02: Biểu diễn thuật toán bằng giả mã và lưu đồ](../lessons/ch5-02-bieu-dien-thuat-toan-bang-gia-ma-va-luu-do.md) | 12 phút | `TH-ALG01` | 5 đặc trưng bắt buộc của thuật toán, bộ ký hiệu lưu đồ khối chuẩn quốc tế ISO 5807 và quy tắc viết giả mã song song với minh họa Python. |
| **ch5-03** | [Bài 03: Biến, kiểu dữ liệu và cấu trúc rẽ nhánh](../lessons/ch5-03-bien-kieu-du-lieu-va-cau-truc-re-nhanh.md) | 12 phút | `TH-ALG02` | Biến & hằng số, 4 kiểu dữ liệu cơ sở (`Integer`, `Float`, `String`, `Boolean`), phép `DIV`/`MOD`, toán tử logic (`AND`, `OR`, `NOT`) và rẽ nhánh `IF–ELSE`. |
| **ch5-04** | [Bài 04: Cấu trúc vòng lặp và kiểm soát luồng thực thi](../lessons/ch5-04-cau-truc-vong-lap-va-kiem-soat-luong-thuc-thi.md) | 15 phút | `TH-ALG02` | Phân biệt vòng lặp `FOR` và `WHILE`, kỹ thuật biến đếm & biến tích lũy, lập Bảng vết (`Trace Table`), phòng tránh vòng lặp vô hạn và lệnh `BREAK`/`CONTINUE`. |
| **ch5-05** | [Bài 05: Bài toán tìm kiếm và sắp xếp cơ bản](../lessons/ch5-05-bai-toan-tim-kiem-va-sap-xep-co-ban.md) | 15 phút | `TH-ALG03` | Cấu trúc danh sách (`List`), Tìm kiếm tuần tự vs Tìm kiếm nhị phân, Sắp xếp chọn & Sắp xếp nổi bọt, đánh giá trực quan Big-O `O(1)`, `O(log n)`, `O(n)`, `O(n²)`. |
| **ch5-06** | [Bài 06: Kiểm thử, gỡ lỗi và tối ưu hóa thuật toán](../lessons/ch5-06-kiem-thu-go-loi-va-toi-uu-hoa-thuat-toan.md) | 12 phút | `TH-ALG03` | Phân biệt 3 nhóm lỗi (`Syntax`, `Runtime`, `Logic`), thiết kế ca kiểm thử 3 lớp (`Normal`, `Boundary`, `Edge`), bắt lỗi lệch biên `Off-by-one`, chạy tay (`Dry Run`) và tối ưu hóa. |

---

## Danh mục Bài thực hành (3 Bài thực hành)

| Mã TH | Tên bài thực hành | Thời lượng | Bài học liên kết | Kỹ năng rèn luyện |
| :---: | :--- | :---: | :---: | :--- |
| **TH-ALG01** | [Thực hành 01: Phân tích Input–Output và vẽ lưu đồ thuật toán thực tế](../practices/TH-ALG01.md) | 40 phút | `ch5-01`, `ch5-02` | Thiết kế bài toán học vụ và tính toán thực tế (tính học phí, kiểm tra điều kiện dự thi, xếp loại học lực): lập bảng IPO, viết giả mã và vẽ lưu đồ khối chuẩn ISO (Thang 10 điểm). |
| **TH-ALG02** | [Thực hành 02: Mô phỏng cấu trúc rẽ nhánh, vòng lặp và lập bảng vết](../practices/TH-ALG02.md) | 45 phút | `ch5-03`, `ch5-04` | Phân tích chuỗi dữ liệu điểm kiểm tra và cảm biến phòng máy chủ: lập `Trace Table` cho vòng lặp lồng `IF`, viết giả mã/Python lọc dữ liệu lỗi, tính tổng, cực đại và đếm vượt ngưỡng (Thang 10 điểm). |
| **TH-ALG03** | [Thực hành 03: Thiết kế và kiểm thử thuật toán tìm kiếm & sắp xếp](../practices/TH-ALG03.md) | 50 phút | `ch5-05`, `ch5-06` | Quản lý danh sách mã sinh viên: mô phỏng Sắp xếp chọn, dò vết Tìm kiếm nhị phân và thiết kế bộ Test Cases 3 lớp bắt lỗi lệch biên `Off-by-one` (Thang 10 điểm). |

---

## Quy định Kiểm tra cuối chương 5 (`quiz-ch5`)

Để hoàn thành Chương 5 và đủ điều kiện mở **Bài thi Tổng kết Cuối kỳ (`final-exam`)**, sinh viên cần hoàn tất bài kiểm tra đánh giá cuối chương với các quy định sau:

| Hạng mục đánh giá | Quy định học vụ |
| :--- | :--- |
| **Mã bài kiểm tra** | `quiz-ch5` ([quizzes/ch5-quiz.json](../quizzes/ch5-quiz.json)) |
| **Cấu trúc đề thi** | **10 câu trắc nghiệm** rút từ ngân hàng **15 câu** (`Q-CH5-01`..`Q-CH5-15`), bao phủ đều 6 bài `ch5-01`..`ch5-06` |
| **Thời gian làm bài** | **15 phút** |
| **Ngưỡng đạt yêu cầu** | Tối thiểu **7/10 điểm** (`passScore: 7`) — được phép làm lại không giới hạn số lần để củng cố kiến thức |
| **Điều kiện chuyển tiếp** | Đạt từ **7/10 điểm** trở lên để mở khóa **Bài thi Tổng kết Cuối kỳ (`final-exam`)** gồm 25 câu trắc nghiệm tổng hợp và dự án thực hành tổng hợp |

---

## Chuẩn đầu ra Chương 5 (CLO5 — Course Learning Outcomes)

Sau khi hoàn thành đầy đủ 6 bài học lý thuyết, 3 bài thực hành và bài kiểm tra cuối Chương 5, sinh viên có khả năng:

1. **Phân tích và đặc tả bài toán:** Vận dụng thành thạo 4 trụ cột của Tư duy máy tính và mô hình `Input – Process – Output` để chuyển hóa yêu cầu thực tiễn thành đặc tả bài toán tin học tường minh, kèm đầy đủ ràng buộc đầu vào.
2. **Thiết kế và biểu diễn thuật toán chuẩn mực:** Vẽ đúng bộ ký hiệu lưu đồ khối theo chuẩn quốc tế ISO 5807 và viết giả mã có cấu trúc rõ ràng, độc lập với ngôn ngữ lập trình.
3. **Làm chủ các cấu trúc điều khiển cơ bản:** Kết hợp chính xác biến, hằng số, kiểu dữ liệu, biểu thức logic (`AND`, `OR`, `NOT`), cấu trúc rẽ nhánh (`IF–ELSE`) và cấu trúc vòng lặp (`FOR`, `WHILE`); tự kiểm chứng tính đúng đắn bằng Bảng vết (`Trace Table`).
4. **Đánh giá hiệu năng và đảm bảo chất lượng thuật toán:** Phân tích sự khác biệt giữa `O(1)`, `O(log n)`, `O(n)` và `O(n²)` thông qua các thuật toán tìm kiếm – sắp xếp kinh điển; chủ động thiết kế bộ `Test Cases` 3 lớp (`Normal`, `Boundary`, `Edge`) để phát hiện, gỡ lỗi (`Syntax`, `Runtime`, `Logic`, `Off-by-one`) và tối ưu hóa thuật toán.

---

> [!IMPORTANT]
> **Ghi chú phương pháp học tập:** Sinh viên **không cần có nền tảng lập trình chuyên sâu từ trước** để học tốt Chương 5. Mọi đoạn mã Python minh họa đều được đặt song song với mô tả tự nhiên và giả mã tiếng Việt để giúp người học nắm vững **bản chất tư duy thuật toán** — nền tảng dùng chung cho Python, Excel, SQL và mọi công cụ phân tích dữ liệu trong đại học và nghề nghiệp.
