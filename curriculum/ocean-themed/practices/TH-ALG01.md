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
oceanLayer: "TẦNG 5 • RÃNH ĐẠI DƯƠNG"
depth: "7.800m"
---

# Thực hành TH-ALG01: Phân tích Input–Output và vẽ lưu đồ thuật toán thực tế

⏱️ **Thời lượng:** 40 phút | 🌊 **Độ sâu nhiệm vụ:** `7.800m` | 🛠️ **Công cụ:** draw.io / Mermaid / Python hoặc Giấy bút | 🔗 **Bài học liên quan:** [Bài 01](../lessons/ch5-01-tu-duy-may-tinh-va-quy-trinh-giai-quyet-bai-toan.md), [Bài 02](../lessons/ch5-02-bieu-dien-thuat-toan-bang-gia-ma-va-luu-do.md)

---

## Bối cảnh nhiệm vụ đại dương

Tàu nghiên cứu có người lái *Hadal Explorer* đang lặn khảo sát vách hẻm vực ở độ sâu **`7.800m`** — nơi áp suất nước biển bên ngoài đạt xấp xỉ `781 atm`. Trước khi cho phép tàu tiến sâu hơn, Trưởng đoàn thám hiểm giao cho bạn — Kỹ sư Thiết kế Hệ thống An toàn — nhiệm vụ xây dựng bản đặc tả thuật toán cho **ba mô-đun sống còn** trên bảng điều khiển buồng lái:
1. Mô-đun tính toán thời gian oxy dự trữ còn lại cho phi hành đoàn.
2. Mô-đun khóa liên động kiểm tra cân bằng áp suất trước khi mở khoang lấy mẫu vật.
3. Mô-đun cảnh báo đa cấp tự động phân loại trạng thái áp suất vỏ tàu.

Mọi bản vẽ lưu đồ và giả mã của bạn phải tuân thủ nghiêm ngặt chuẩn ký hiệu quốc tế để đội lập trình nhúng có thể nạp thẳng vào máy tính điều khiển mà không xảy ra bất kỳ sự hiểu nhầm nào!

---

## Mục tiêu thực hành

1. Lập được bảng đặc tả **Input – Process – Output (IPO)** đầy đủ đơn vị đo và điều kiện ràng buộc dữ liệu hợp lệ cho các bài toán kỹ thuật thực tế.
2. Viết được **Giả mã (`Pseudocode`)** sạch, thụt lề đúng chuẩn cho cả cấu trúc tuần tự và cấu trúc rẽ nhánh.
3. Vẽ chính xác **Lưu đồ khối (`Flowchart`)** sử dụng đúng 4 hình cơ bản (*Oval, Hình bình hành, Hình chữ nhật, Hình thoi*) trên `draw.io`, `Mermaid` hoặc giấy A4.
4. Tự kiểm chứng bản thiết kế thuật toán bằng các bộ số liệu cảm biến mẫu ở độ sâu `7.800m`.

---

## Dữ liệu & Chuẩn bị đầu vào

### Bài toán 1 (Cơ bản — Tuần tự): Tính thời gian oxy dự trữ khả dụng
* **Mô tả kỹ thuật:** Khoang lái có `so_binh` bình khí oxy nén, mỗi bình chứa `dung_tich_binh` lít oxy ở áp suất chuẩn. Hệ thống bắt buộc chừa lại **`15%` tổng lượng oxy** làm mức dự phòng an toàn. Trên tàu có `so_thuy_thu` người, mỗi người tiêu thụ `muc_tho` lít oxy/phút (`muc_tho = 0.8` lít/phút). Tính **tổng lượng oxy khả dụng `oxy_kha_dung` (lít)** và **thời gian duy trì sự sống an toàn `thoi_gian_gio` (Giờ)**.
* **Bộ số kiểm chứng:** `so_binh = 4`, `dung_tich_binh = 600`, `so_thuy_thu = 3`, `muc_tho = 0.8` → Kỳ vọng: `oxy_kha_dung = 2040` lít, `thoi_gian_gio = 14.17` giờ.

### Bài toán 2 (Trung bình — Rẽ nhánh điều kiện ghép): Khóa an toàn khoang lấy mẫu
* **Mô tả kỹ thuật:** Ở độ sâu `h` (mét), áp suất ngoài là `P_ngoai = 1 + h / 10` (atm). Để mở khoang mẫu an toàn, `do_lech = |P_ngoai - P_khoang| <= 1.5` **ĐỒNG THỜI** `pin >= 30` (%):
  * Nếu thỏa mãn: Xuất `"CHO PHÉP MỞ CHỐT KHOANG MẪU"`.
  * Ngược lại: Xuất `"KHÓA CHỐT AN TOÀN - Chưa đủ điều kiện mở khoang"` kèm giá trị `do_lech`.
* **Bộ số kiểm chứng:**
  * Ca A: `h = 7800`, `P_khoang = 780.2`, `pin = 65` → `do_lech = 0.8` → **CHO PHÉP MỞ CHỐT**.
  * Ca B: `h = 7800`, `P_khoang = 775.0`, `pin = 80` → `do_lech = 6.0` → **KHÓA CHỐT AN TOÀN**.

### Bài toán 3 (Trung bình — Rẽ nhánh đa tầng): Cảnh báo áp suất vỏ tàu 4 mức
* **Mô tả kỹ thuật:** Nhập độ sâu `h` (mét):
  * Nếu `h < 0` hoặc `h > 11000`: Xuất `"LỖI CẢM BIẾN: Độ sâu nằm ngoài phạm vi đại dương Trái Đất!"`.
  * Nếu hợp lệ, tính `P = 1 + h / 10` (atm):
    * `P >= 900`: `"MỨC ĐỎ: Áp suất cực hạn - Chỉ lặn tối đa 30 phút!"`.
    * `P >= 600`: `"MỨC CAM: Tầng Rãnh Đại Dương - Bật giám sát vỏ titan liên tục"`.
    * `P < 600`: `"MỨC XANH: Áp suất trong ngưỡng vận hành tiêu chuẩn"`.
* **Bộ số kiểm chứng:** Kiểm tra đủ 4 ca `h = -50`, `4500`, `7800`, `9500`.

---

## Hướng dẫn thực hiện từng bước

### Bước 1: Lập bảng phân tích IPO chuẩn hóa cho cả 3 bài toán (10 phút)

| Bài toán | Input & Điều kiện hợp lệ | Process (Các bước tính toán) | Output |
| :--- | :--- | :--- | :--- |
| **Bài toán 1** *(Mẫu)* | `so_binh` (`> 0`), `dung_tich_binh` (`> 0`, lít), `so_thuy_thu` (`> 0`), `muc_tho` (`> 0`, lít/phút) | `tong_oxy = so_binh * dung_tich_binh`; `oxy_kha_dung = tong_oxy * 0.85`; `toc_do_tho = so_thuy_thu * muc_tho`; `thoi_gian_gio = (oxy_kha_dung / toc_do_tho) / 60` | `oxy_kha_dung` (lít), `thoi_gian_gio` (giờ, làm tròn 2 chữ số) |

> [!TIP]
> Ở Bài toán 2, nếu không dùng `abs()`, hãy tính `do_lech = P_ngoai - P_khoang`, rồi `IF do_lech < 0 THEN SET do_lech = -do_lech`.

### Bước 2: Viết Giả mã (`Pseudocode`) mạch lạc cho 3 bài toán (10 phút)

```text
BEGIN
    INPUT h, P_khoang, pin
    SET P_ngoai = 1 + h / 10
    SET do_lech = P_ngoai - P_khoang
    IF do_lech < 0 THEN
        SET do_lech = -do_lech
    ENDIF

    IF (do_lech <= 1.5) AND (pin >= 30) THEN
        OUTPUT "CHO PHÉP MỞ CHỐT KHOANG MẪU"
    ELSE
        OUTPUT "KHÓA CHỐT AN TOÀN - Độ lệch hiện tại:", do_lech
    ENDIF
END
```

### Bước 3: Vẽ Lưu đồ khối (`Flowchart`) chuẩn ISO 5807 (15 phút)
Vẽ trên `draw.io` hoặc viết mã `Mermaid` trực tiếp theo mẫu Bài toán 2:

```mermaid
flowchart TD
    Start(["Bắt đầu"]) --> InData[/"Nhập h, P_khoang, pin"/]
    InData --> CalcP["Tính P_ngoai = 1 + h / 10 và do_lech = |P_ngoai - P_khoang|"]
    CalcP --> CheckSafe{"do_lech <= 1.5 AND pin >= 30 ?"}
    CheckSafe -- "Đúng (True)" --> OpenLatch[/"Xuất: CHO PHÉP MỞ CHỐT KHOANG MẪU"/]
    CheckSafe -- "Sai (False)" --> LockLatch[/"Xuất: KHÓA CHỐT AN TOÀN & do_lech"/]
    OpenLatch --> Stop(["Kết thúc"])
    LockLatch --> Stop
```

> [!WARNING]
> Kiểm tra từng Hình thoi xem đã ghi đủ nhãn **`Đúng`** / **`Sai`** và tất cả nhánh có hội tụ về khối Oval **`Kết thúc`** hay chưa.

### Bước 4: Chạy kiểm chứng với bộ số liệu thực tế (5 phút)
Thay từng bộ số mẫu đi dọc mũi tên Lưu đồ (hoặc chạy thử bằng Python) và ghi bảng kết quả.

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

| Hạng mục đánh giá | Trọng số | Yêu cầu đạt điểm tối đa |
| :--- | :---: | :--- |
| **1. Bảng phân tích IPO (3 bài toán)** | **2.5 điểm** | Xác định đúng Input kèm ràng buộc hợp lệ, công thức Process đúng đơn vị và Output rõ ràng |
| **2. Bản thiết kế Giả mã (`Pseudocode`)** | **2.5 điểm** | Dùng đúng từ khóa điều khiển, thụt lề nhất quán, xử lý đúng `AND`/`OR` và thứ tự `ELSE IF` |
| **3. Sơ đồ Lưu đồ khối (`Flowchart`)** | **3.5 điểm** | Đúng 100% hình dạng khối chuẩn quốc tế, đủ nhãn `Đúng`/`Sai`, không có nhánh cụt |
| **4. Bảng kiểm chứng dữ liệu mẫu** | **1.5 điểm** | Ghi đầy đủ đầu ra kiểm chứng cho cả 3 bài toán (đủ 4 ca cho Bài toán 3) |
| **TỔNG CỘNG** | **10.0 điểm** | **Đạt yêu cầu qua trạm từ 7.0/10 điểm** |

- **Tên tệp nộp:** `CSE122_TH-ALG01_<MSSV>_<HoTenKhongDau>.pdf` (hoặc `.md`).

---

## Thử thách lặn sâu hơn (Nâng cao)

Nâng cấp Bài toán 1 thành **Hệ thống quyết định thời điểm quay đầu**: nhập thêm độ sâu `h` (`7.800m`) và vận tốc nổi `v_noi = 50 m/phút`, tính thời gian nổi `t_noi = h / v_noi`. Nếu `thoi_gian_phut <= t_noi + 30`, phát lệnh `"BẮT ĐẦU NỔI LÊN NGAY LẬP TỨC!"`; ngược lại thông báo số phút còn được khảo sát dưới đáy.
