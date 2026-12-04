---
id: TH-ALG01
chapterId: ch5
lessonId: ch5-02
title: "Phân tích Input–Output và vẽ lưu đồ thuật toán thực tế"
software: "draw.io / Mermaid / Python"
status: published
estimatedMinutes: 40
difficulty: "Cơ bản – Trung bình"
relatedLessons: ["ch5-01", "ch5-02"]
type: practice
---

# Thực hành TH-ALG01: Phân tích Input–Output và vẽ lưu đồ thuật toán thực tế

⏱️ **Thời lượng:** 40 phút | 🛠️ **Công cụ:** draw.io / Mermaid / Python hoặc Giấy bút | 🔗 **Bài học liên quan:** [Bài 01](../lessons/ch5-01-tu-duy-may-tinh-va-quy-trinh-giai-quyet-bai-toan.md), [Bài 02](../lessons/ch5-02-bieu-dien-thuat-toan-bang-gia-ma-va-luu-do.md)

---

## Bối cảnh ứng dụng thực tế

Trước khi viết mã nguồn bằng bất kỳ ngôn ngữ lập trình nào, kỹ sư phần mềm luôn phải đặc tả chính xác bài toán bằng bảng **Input – Process – Output (IPO)**, **Giả mã (`Pseudocode`)** và **Lưu đồ khối (`Flowchart`)**. Trong bài thực hành này, bạn sẽ xây dựng bản thiết kế thuật toán cho **3 mô-đun ứng dụng thực tế** tại phòng quản lý đào tạo và vận hành hệ thống phòng máy đại học:
1. Mô-đun tính thời lượng dự phòng pin UPS cho phòng máy tính khi mất điện.
2. Mô-đun kiểm tra điều kiện cấp học bổng khuyến khích học tập của sinh viên.
3. Mô-đun phân loại xếp hạng học lực 4 mức kèm kiểm tra dữ liệu đầu vào hợp lệ.

---

## Mục tiêu thực hành

1. Lập được bảng đặc tả **Input – Process – Output (IPO)** đầy đủ đơn vị đo và điều kiện ràng buộc dữ liệu hợp lệ.
2. Viết được **Giả mã (`Pseudocode`)** sạch, thụt lề đúng chuẩn cho cả cấu trúc tuần tự và rẽ nhánh.
3. Vẽ chính xác **Lưu đồ khối (`Flowchart`)** theo chuẩn ISO 5807 (*Oval, Hình bình hành, Hình chữ nhật, Hình thoi*) trên `draw.io`, `Mermaid` hoặc giấy A4.
4. Tự kiểm chứng bản thiết kế thuật toán bằng các bộ số liệu thử nghiệm cụ thể.

---

## Dữ liệu & Chuẩn bị đầu vào

### Bài toán 1 (Cơ bản — Cấu trúc tuần tự): Tính thời gian cấp điện dự phòng của hệ thống UPS
* **Mô tả kỹ thuật:** Phòng máy có `so_bo_ups` bộ lưu điện, mỗi bộ có dung lượng `dung_luong_wh` (Wh). Để bảo vệ tuổi thọ ắc-quy, hệ thống bắt buộc giữ lại **`15%` tổng dung lượng** làm mức dự phòng an toàn (chỉ sử dụng `85%`). Phòng có `so_may` máy tính hoạt động, mỗi máy tiêu thụ công suất `cong_suat_w` (W). Hãy tính **năng lượng khả dụng `nang_luong_kha_dung` (Wh)** và **thời gian duy trì hoạt động `thoi_gian_gio` (Giờ)**.
* **Bộ số kiểm chứng:** `so_bo_ups = 4`, `dung_luong_wh = 600`, `so_may = 3`, `cong_suat_w = 48` (W) → Kỳ vọng: `tong = 2400 Wh`, `nang_luong_kha_dung = 2040 Wh`, tổng công suất `144 W`, `thoi_gian_gio = 14.17` giờ.

### Bài toán 2 (Trung bình — Rẽ nhánh điều kiện ghép): Xét điều kiện học bổng khuyến khích
* **Mô tả kỹ thuật:** Nhập điểm trung bình học kỳ `gpa` (thang `4.0`), điểm rèn luyện `drl` (thang `100`) và số tín chỉ hoàn thành `tin_chi`. Sinh viên đủ điều kiện nhận học bổng khi `gpa >= 3.2`, **ĐỒNG THỜI** `drl >= 80` **VÀ** `tin_chi >= 15`.
  * Nếu thỏa mãn đồng thời cả ba điều kiện: Xuất `"ĐỦ ĐIỀU KIỆN NHẬN HỌC BỔNG"`.
  * Ngược lại: Xuất `"CHƯA ĐỦ ĐIỀU KIỆN HỌC BỔNG"` kèm độ lệch điểm `do_lech_gpa = |3.2 - gpa|` (nếu `gpa < 3.2`).
* **Bộ số kiểm chứng:**
  * Ca A: `gpa = 3.5`, `drl = 85`, `tin_chi = 18` → **ĐỦ ĐIỀU KIỆN NHẬN HỌC BỔNG**.
  * Ca B: `gpa = 3.6`, `drl = 75`, `tin_chi = 18` → **CHƯA ĐỦ ĐIỀU KIỆN HỌC BỔNG**.

### Bài toán 3 (Trung bình — Rẽ nhánh đa tầng): Phân loại học lực học phần 4 mức
* **Mô tả kỹ thuật:** Nhập điểm tổng kết môn `diem` (thang `10`):
  * Kiểm tra hợp lệ trước: nếu `diem < 0` hoặc `diem > 10`, xuất `"LỖI DỮ LIỆU: Điểm phải nằm trong khoảng 0 đến 10!"`.
  * Nếu hợp lệ, phân loại theo thứ tự giảm dần:
    * `diem >= 8.5`: `"XẾP LOẠI GIỎI (A)"`.
    * `diem >= 7.0`: `"XẾP LOẠI KHÁ (B)"`.
    * `diem >= 5.0`: `"XẾP LOẠI TRUNG BÌNH (C/D)"`.
    * `diem < 5.0`: `"KHÔNG ĐẠT (F) - CẦN HỌC LẠI"`.
* **Bộ số kiểm chứng:** Kiểm tra đủ 5 ca: `diem = -1.5`, `4.2`, `6.5`, `7.8`, `9.2`.

---

## Hướng dẫn thực hiện từng bước

### Bước 1: Lập bảng phân tích IPO chuẩn hóa cho cả 3 bài toán (10 phút)

| Bài toán | Input & Điều kiện hợp lệ | Process (Các bước tính toán) | Output |
| :--- | :--- | :--- | :--- |
| **Bài toán 1** *(Mẫu)* | `so_bo_ups` (`> 0`), `dung_luong_wh` (`> 0`, Wh), `so_may` (`> 0`), `cong_suat_w` (`> 0`, W) | `tong_wh = so_bo_ups * dung_luong_wh`; `nang_luong_kha_dung = tong_wh * 0.85`; `tong_cong_suat = so_may * cong_suat_w`; `thoi_gian_gio = nang_luong_kha_dung / tong_cong_suat` | `nang_luong_kha_dung` (Wh), `thoi_gian_gio` (giờ, làm tròn 2 chữ số) |

### Bước 2: Viết Giả mã (`Pseudocode`) mạch lạc cho 3 bài toán (10 phút)

```text
BEGIN
    INPUT gpa, drl, tin_chi
    IF (gpa >= 3.2) AND (drl >= 80) AND (tin_chi >= 15) THEN
        OUTPUT "ĐỦ ĐIỀU KIỆN NHẬN HỌC BỔNG"
    ELSE
        OUTPUT "CHƯA ĐỦ ĐIỀU KIỆN HỌC BỔNG"
    ENDIF
END
```

### Bước 3: Vẽ Lưu đồ khối (`Flowchart`) chuẩn ISO 5807 (15 phút)
Vẽ bằng `draw.io` hoặc viết mã `Mermaid` theo mẫu Bài toán 2:

```mermaid
flowchart TD
    Start(["Bắt đầu"]) --> InData[/"Nhập gpa, drl, tin_chi"/]
    InData --> CheckCond{"gpa >= 3.2 AND drl >= 80 AND tin_chi >= 15 ?"}
    CheckCond -- "Đúng (True)" --> Grant[/"Xuất: ĐỦ ĐIỀU KIỆN NHẬN HỌC BỔNG"/]
    CheckCond -- "Sai (False)" --> Deny[/"Xuất: CHƯA ĐỦ ĐIỀU KIỆN HỌC BỔNG"/]
    Grant --> Stop(["Kết thúc"])
    Deny --> Stop
```

> [!WARNING]
> Kiểm tra tất cả khối Hình thoi trong Bài toán 3 đảm bảo có đủ nhãn **`Đúng`** / **`Sai`** và mọi nhánh đều hội tụ về một khối Oval **`Kết thúc`**.

### Bước 4: Chạy kiểm chứng với bộ số liệu mẫu (5 phút)
Chạy tay dọc theo mũi tên Lưu đồ (hoặc cài thử nhanh bằng Python) với toàn bộ các ca kiểm chứng và ghi lại bảng kết quả.

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

| Hạng mục đánh giá | Trọng số | Yêu cầu đạt điểm tối đa |
| :--- | :---: | :--- |
| **1. Bảng phân tích IPO (3 bài toán)** | **2.5 điểm** | Đủ biến Input kèm điều kiện hợp lệ, công thức Process chính xác đơn vị và Output rõ ràng |
| **2. Bản thiết kế Giả mã (`Pseudocode`)** | **2.5 điểm** | Từ khóa điều khiển chuẩn, thụt lề nhất quán, đúng toán tử `AND`/`OR` và thứ tự `ELSE IF` |
| **3. Sơ đồ Lưu đồ khối (`Flowchart`)** | **3.5 điểm** | Đúng 100% ký hiệu chuẩn ISO 5807, đủ nhãn `Đúng`/`Sai`, không có nhánh cụt |
| **4. Bảng kiểm chứng dữ liệu mẫu** | **1.5 điểm** | Trình bày đầy đủ kết quả kiểm chứng cho cả 3 bài toán |
| **TỔNG CỘNG** | **10.0 điểm** | **Đạt yêu cầu từ 7.0/10 điểm** |

- **Tên tệp nộp:** `CSE122_TH-ALG01_<MSSV>_<HoTenKhongDau>.pdf` (hoặc `.md`).

---

## Thử thách nâng cao

Nâng cấp Bài toán 1 thành **Hệ thống cảnh báo lưu dữ liệu an toàn trước khi sập nguồn**: nhập thêm thời gian cần thiết để sao lưu toàn bộ máy chủ `t_luu_phut` (phút). Nếu `thoi_gian_gio * 60 <= t_luu_phut + 15`, phát lệnh `"KÍCH HOẠT SAO LƯU & TẮT MÁY CHỦ KHẨN CẤP!"`; ngược lại thông báo số phút phòng máy còn được phép vận hành tiếp.
