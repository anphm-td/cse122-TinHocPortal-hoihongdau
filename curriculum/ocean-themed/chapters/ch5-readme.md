# 🔮 Chương 5 • Tư duy thuật toán

> **TẦNG 5 • RÃNH ĐẠI DƯƠNG (`6.000–11.000m`)** | **Trùm tầng:** 🐌 **Cá Ốc Rãnh Mariana** | Học phần **CSE122 — Tin học đại cương qua thực hành** | Hệ thống **TinHocPortal**

---

## 🌊 Ý nghĩa chủ đề Đại dương — Chạm đáy Rãnh Đại Dương

Chào mừng bạn đến với chặng cuối cùng và cũng là đỉnh cao trí tuệ của hành trình **“Lặn từ tầng mặt trời xuống rãnh đại dương”**! Sau khi đi qua Tầng Mặt Trời (0–200m), Tầng Ánh Sáng Yếu (200–1.000m), Tầng Vực Tối (1.000–4.000m) và Tầng Vực Sâu (4.000–6.000m), con tàu tri thức của chúng ta chính thức tiến vào **Tầng 5 • Rãnh Đại Dương (Hadal Trench, độ sâu `6.000–11.000m`)** — nơi tọa lạc vực thẳm **Challenger Deep** thuộc rãnh Mariana sâu nhất hành tinh, lãnh địa của Trùm **Cá Ốc Rãnh Mariana 🐌**.

Ở độ sâu gần `11.000m`, bóng tối bao trùm tuyệt đối, nhiệt độ tiệm cận mức đóng băng và áp suất cột nước vượt ngưỡng **1.100 lần áp suất khí quyển mặt biển**. Tại môi trường khắc nghiệt ấy, không một thủy thủ nào có thể điều khiển tàu lặn bằng cảm tính hay phản xạ ngẫu hứng. Mọi hoạt động sinh tồn — từ cân bằng áp suất, né vách đá ngầm, quét sonar dò tìm mẫu địa chất cho đến tự động nổi khẩn cấp — đều phải dựa vào bộ não cốt lõi nhất của Khoa học máy tính: **Tư duy thuật toán (Algorithmic Thinking)**.

Chương 5 trang bị cho bạn năng lực tư duy như một kiến trúc sư thuật toán: biết cách chia nhỏ bài toán phức tạp, mô hình hóa dữ liệu đầu vào – đầu ra (`IPO`), vẽ bản đồ quyết định bằng lưu đồ khối và giả mã, điều khiển vòng lặp tự động xử lý hàng vạn phép tính, lập Bảng vết (`Trace Table`), lựa chọn chiến lược tìm kiếm – sắp xếp tối ưu (từ `O(n)` xuống `O(log n)`) và kiểm thử nghiêm ngặt để không một lỗi nhỏ ("bug") nào có thể đánh chìm hành trình chinh phục đáy đại dương.

---

## 🎨 Dữ liệu gắn trực tiếp vào Card Figma Trang chủ

> [!TIP]
> Khối thông số dưới đây được chuẩn hóa đúng cấu trúc thiết kế giao diện **TinHocPortal** để đội ngũ thiết kế hoặc giảng viên sao chép trực tiếp vào **Card Chương 5 trên Figma Trang chủ**.

```text
====================================================================
THÔNG SỐ CARD FIGMA TRANG CHỦ — CHƯƠNG 5
====================================================================
• Badge chương       : 05
• Nhãn tầng đại dương: TẦNG 5 • RÃNH ĐẠI DƯƠNG
• Tên chương         : Chương 5 • Tư duy thuật toán
• Trùm tầng (Boss)   : Cá Ốc Rãnh Mariana 🐌 (6.000–11.000m)
• Thông số tóm tắt   : 6 bài học • 3 bài thực hành • 1 Đấu Trùm • 6.000–11.000m
• Màu nhấn (Accent)  : #8B5CF6 (Hadal Trench Violet)
• Nền thẻ (Card BG)  : #1E1B4B (Deep Indigo Trench)
• Mô tả ngắn (Sub)   : Đích đến sâu thẳm nhất hành trình — rèn luyện tư duy máy tính, biểu diễn lưu đồ, cấu trúc điều khiển, tìm kiếm – sắp xếp tối ưu và gỡ lỗi thuật toán chuẩn xác.

DANH SÁCH BÀI HỌC TRÊN CARD (6 BÀI HỌC):
ch5-01 Tư duy máy tính và quy trình giải quyết bài toán        | 6.800m  | 12 phút
ch5-02 Biểu diễn thuật toán bằng giả mã và lưu đồ              | 7.600m  | 12 phút
ch5-03 Biến, kiểu dữ liệu và cấu trúc rẽ nhánh                 | 8.400m  | 12 phút
ch5-04 Cấu trúc vòng lặp và kiểm soát luồng thực thi           | 9.200m  | 15 phút
ch5-05 Bài toán tìm kiếm và sắp xếp cơ bản                     | 10.100m | 15 phút
ch5-06 Kiểm thử, gỡ lỗi và tối ưu hóa thuật toán               | 11.000m | 12 phút

DANH SÁCH BÀI THỰC HÀNH TRÊN CARD (3 BÀI THỰC HÀNH):
TH-ALG01 Phân tích Input–Output và vẽ lưu đồ thuật toán thực tế      | 7.800m  | 40 phút
TH-ALG02 Mô phỏng cấu trúc rẽ nhánh, vòng lặp và lập bảng vết        | 9.500m  | 45 phút
TH-ALG03 Thiết kế và kiểm thử thuật toán tìm kiếm & sắp xếp          | 11.000m | 50 phút

ĐẤU TRÙM CHƯƠNG 5 (GATE BOSS):
quiz-ch5 Đấu Trùm Cá Ốc Rãnh Mariana 🐌 • 10/15 câu • 15 phút • Đạt >= 7/10 mở Bài thi Tổng kết Cuối kỳ
====================================================================
```

---

## 🧭 Bản đồ hành trình lặn Chương 5 (`6.800m` → `11.000m`)

```mermaid
flowchart TD
    B01["6.800m • ch5-01: Tư duy máy tính & mô hình IPO"] --> B02["7.600m • ch5-02: Giả mã & Lưu đồ khối chuẩn ISO"]
    B02 --> TH01(["7.800m • TH-ALG01: Phân tích IPO & Vẽ lưu đồ thực tế"])
    TH01 --> B03["8.400m • ch5-03: Biến, kiểu dữ liệu & Cấu trúc rẽ nhánh"]
    B03 --> B04["9.200m • ch5-04: Cấu trúc vòng lặp & Bảng vết Trace Table"]
    B04 --> TH02(["9.500m • TH-ALG02: Mô phỏng vòng lặp & Lập bảng vết"])
    TH02 --> B05["10.100m • ch5-05: Thuật toán tìm kiếm & Sắp xếp cơ bản"]
    B05 --> B06["11.000m • ch5-06: Kiểm thử, gỡ lỗi & Tối ưu hóa thuật toán"]
    B06 --> TH03(["11.000m • TH-ALG03: Thiết kế & Kiểm thử tìm kiếm – sắp xếp"])
    TH03 --> BOSS{"🐌 Đấu Trùm Cá Ốc Rãnh Mariana (quiz-ch5)"}
    BOSS -- "Đạt >= 7/10 điểm" --> FINAL(["🏆 Mở khóa Bài thi Tổng kết Cuối kỳ (final-exam)"])
    BOSS -- "Chưa đạt (< 7/10)" --> REVIEW["Ôn tập lại bài học & Thử lại không giới hạn"]
    REVIEW --> BOSS
```

---

## 📚 Danh mục Bài học lý thuyết (6 Bài học)

| Mã bài | Tên bài học | Độ sâu | Thời lượng | Thực hành gắn kết | Nội dung trọng tâm |
| :---: | :--- | :---: | :---: | :---: | :--- |
| **ch5-01** | [Bài 01: Tư duy máy tính và quy trình giải quyết bài toán](../lessons/ch5-01-tu-duy-may-tinh-va-quy-trinh-giai-quyet-bai-toan.md) | `6.800m` | 12 phút | `TH-ALG01` | 4 trụ cột Computational Thinking (Phân rã, Nhận diện mẫu, Trừu tượng hóa, Thiết kế thuật toán), mô hình IPO và quy trình 5 bước giải quyết bài toán. |
| **ch5-02** | [Bài 02: Biểu diễn thuật toán bằng giả mã và lưu đồ](../lessons/ch5-02-bieu-dien-thuat-toan-bang-gia-ma-va-luu-do.md) | `7.600m` | 12 phút | `TH-ALG01` | 5 đặc trưng sống còn của thuật toán, bộ ký hiệu lưu đồ khối chuẩn quốc tế ISO 5807 và quy tắc viết giả mã sạch song song Python. |
| **ch5-03** | [Bài 03: Biến, kiểu dữ liệu và cấu trúc rẽ nhánh](../lessons/ch5-03-bien-kieu-du-lieu-va-cau-truc-re-nhanh.md) | `8.400m` | 12 phút | `TH-ALG02` | Biến & hằng số, 4 kiểu dữ liệu cơ bản (`Integer`, `Float`, `String`, `Boolean`), phép `DIV`/`MOD`, toán tử logic (`AND`, `OR`, `NOT`) và rẽ nhánh `IF–ELSE`. |
| **ch5-04** | [Bài 04: Cấu trúc vòng lặp và kiểm soát luồng thực thi](../lessons/ch5-04-cau-truc-vong-lap-va-kiem-soat-luong-thuc-thi.md) | `9.200m` | 15 phút | `TH-ALG02` | Phân biệt vòng lặp `FOR` và `WHILE`, biến đếm & biến tích lũy, kỹ thuật lập Bảng vết (`Trace Table`), phòng tránh vòng lặp vô hạn và `BREAK`/`CONTINUE`. |
| **ch5-05** | [Bài 05: Bài toán tìm kiếm và sắp xếp cơ bản](../lessons/ch5-05-bai-toan-tim-kiem-va-sap-xep-co-ban.md) | `10.100m` | 15 phút | `TH-ALG03` | Danh sách (`List`), Tìm kiếm tuần tự vs Tìm kiếm nhị phân, Sắp xếp chọn & Sắp xếp nổi bọt, phân tích trực quan Big-O `O(1)`, `O(log n)`, `O(n)`, `O(n²)`. |
| **ch5-06** | [Bài 06: Kiểm thử, gỡ lỗi và tối ưu hóa thuật toán](../lessons/ch5-06-kiem-thu-go-loi-va-toi-uu-hoa-thuat-toan.md) | `11.000m` | 12 phút | `TH-ALG03` | Phân biệt 3 nhóm lỗi (`Syntax`, `Runtime`, `Logic`), thiết kế ca kiểm thử (`Normal`, `Boundary`, `Edge`), bắt lỗi `Off-by-one`, chạy tay (`Dry Run`) và tối ưu thuật toán. |

---

## 🛠️ Danh mục Nhiệm vụ thực hành (3 Bài thực hành)

| Mã TH | Tên bài thực hành | Độ sâu | Thời lượng | Bài học liên kết | Kỹ năng rèn luyện |
| :---: | :--- | :---: | :---: | :---: | :--- |
| **TH-ALG01** | [Thực hành 01: Phân tích Input–Output và vẽ lưu đồ thuật toán thực tế](../practices/TH-ALG01.md) | `7.800m` | 40 phút | `ch5-01`, `ch5-02` | Thiết kế hệ thống cảnh báo áp suất & tính oxy dự trữ tàu lặn: lập bảng IPO, viết giả mã và vẽ lưu đồ khối cho 3 bài toán tăng dần độ khó (Rubric 10đ). |
| **TH-ALG02** | [Thực hành 02: Mô phỏng cấu trúc rẽ nhánh, vòng lặp và lập bảng vết](../practices/TH-ALG02.md) | `9.500m` | 45 phút | `ch5-03`, `ch5-04` | Phân tích chuỗi cảm biến địa chấn rãnh đại dương: lập `Trace Table` cho vòng lặp lồng `IF`, viết giả mã/Python lọc nhiễu, tìm tổng, cực đại và đếm vượt ngưỡng (Rubric 10đ). |
| **TH-ALG03** | [Thực hành 03: Thiết kế và kiểm thử thuật toán tìm kiếm & sắp xếp](../practices/TH-ALG03.md) | `11.000m` | 50 phút | `ch5-05`, `ch5-06` | Chạm đáy Challenger Deep `11.000m`: sắp xếp mẫu địa chất, mô phỏng từng bước Binary Search và thiết kế Test Cases 3 lớp bắt lỗi lệch biên `Off-by-one` (Rubric 10đ). |

---

## 🐌 Quy định Đấu Trùm Chương 5 (`quiz-ch5`)

Để chinh phục hoàn toàn **Tầng 5 • Rãnh Đại Dương** và mở khóa **Bài thi Tổng kết Cuối kỳ (`final-exam`)**, người học phải vượt qua thử thách **Đấu Trùm Chương 5**:

| Thông số Đấu Trùm | Quy định áp dụng |
| :--- | :--- |
| **Mã bài kiểm tra** | `quiz-ch5` ([quizzes/ch5-quiz.json](../quizzes/ch5-quiz.json)) |
| **Trùm bảo vệ tầng** | **Cá Ốc Rãnh Mariana 🐌** *(Trùm tầng Rãnh Đại Dương • 6.000–11.000m)* |
| **Cơ chế chiến đấu** | Máu Trùm (`maxHp`): **100 HP** • Mỗi câu đúng gây **10 sát thương** • Dự trữ **3 bình oxy** (`oxygenTanks: 3`) |
| **Cấu trúc đề thi** | **10 câu trắc nghiệm** rút từ ngân hàng **15 câu** (`Q-CH5-01`..`Q-CH5-15`) phủ trọn 6 bài `ch5-01`..`ch5-06` |
| **Thời gian làm bài** | **15 phút** |
| **Điều kiện chiến thắng** | Đạt tối thiểu **7/10 điểm** (`passScore: 7`) — được phép thử lại **không giới hạn số lần** |
| **Phần thưởng mở khóa** | Mở khóa **Bài thi Tổng kết Cuối kỳ (`final-exam`)** gồm 25 câu trắc nghiệm tổng hợp + Dự án Capstone thực hành |

---

## 🎯 Chuẩn đầu ra Chương 5 (CLO5 — Learning Outcomes)

Sau khi hoàn thành toàn bộ 6 trạm bài học, 3 nhiệm vụ thực hành và vượt qua Đấu Trùm ở **Tầng 5 • Rãnh Đại Dương**, người học đạt được các năng lực cốt lõi sau:

1. **Phân tích và đặc tả bài toán:** Áp dụng nhuần nhuyễn 4 trụ cột của Tư duy máy tính và mô hình `Input – Process – Output` để chuyển hóa một vấn đề thực tiễn mơ hồ thành bài toán tin học tường minh.
2. **Thiết kế và biểu diễn thuật toán chuẩn mực:** Vẽ đúng ký hiệu lưu đồ khối quốc tế ISO 5807 và viết giả mã có cấu trúc rõ ràng trước khi bắt tay vào viết mã nguồn.
3. **Làm chủ cấu trúc điều khiển cơ bản:** Kết hợp chính xác biến, kiểu dữ liệu, biểu thức logic (`AND`, `OR`, `NOT`), cấu trúc rẽ nhánh (`IF–ELSE`) và cấu trúc vòng lặp (`FOR`, `WHILE`), đồng thời tự kiểm chứng luồng chạy bằng Bảng vết (`Trace Table`).
4. **Đánh giá hiệu năng và đảm bảo chất lượng thuật toán:** Giải thích được sự khác biệt đột phá giữa `O(1)`, `O(log n)`, `O(n)` và `O(n²)` qua các bài toán tìm kiếm – sắp xếp kinh điển; chủ động thiết kế bộ `Test Cases` 3 lớp để phát hiện và sửa triệt để lỗi cú pháp, lỗi thực thi và lỗi logic (`Off-by-one`).

---

> [!IMPORTANT]
> **Lời khuyên trước khi lặn xuống độ sâu `6.000–11.000m`:** Bạn hoàn toàn **không cần biết lập trình chuyên sâu từ trước** để học tốt Chương 5. Mọi đoạn mã Python minh họa trong chương đều được đặt song song với ngôn ngữ đời thường và giả mã tiếng Việt để bạn nắm bắt **bản chất tư duy** — nền tảng bền vững nhất dù sau này bạn dùng Python, Excel, SQL hay bất kỳ công cụ công nghệ nào!
