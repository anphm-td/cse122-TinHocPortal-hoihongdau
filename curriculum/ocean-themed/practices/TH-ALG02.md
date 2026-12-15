---
id: TH-ALG02
chapterId: ch5
lessonId: ch5-04
title: "Mô phỏng cấu trúc rẽ nhánh, vòng lặp và lập bảng vết"
software: "draw.io / Mermaid / Python"
status: published
estimatedMinutes: 45
difficulty: "Trung bình"
relatedLessons: ["ch5-03", "ch5-04"]
type: practice
oceanLayer: "TẦNG 5 • RÃNH ĐẠI DƯƠNG"
depth: "9.500m"
---

# Thực hành TH-ALG02: Mô phỏng cấu trúc rẽ nhánh, vòng lặp và lập bảng vết

 **Thời lượng:** 45 phút | **Độ sâu nhiệm vụ:** `9.500m` | **Công cụ:** draw.io / Mermaid / Python hoặc Giấy bút | **Bài học liên quan:** [Bài 03](../lessons/ch5-03-bien-kieu-du-lieu-va-cau-truc-re-nhanh.md), [Bài 04](../lessons/ch5-04-cau-truc-vong-lap-va-kiem-soat-luong-thuc-thi.md)

---

## Bối cảnh nhiệm vụ đại dương

Tại độ sâu **`9.500m`** — nơi hai mảng kiến tạo Thái Bình Dương và Philippines trượt ép nhau dữ dội dưới đáy rãnh sâu — trạm địa chấn tự động truyền về tàu nghiên cứu một chuỗi tín hiệu năng lượng rung chấn liên tiếp. Áp suất cao đôi khi gây nhiễu điện từ sinh ra các số âm vô nghĩa (như `-99` hoặc `-1`) xen lẫn số đo thật. Nhiệm vụ của bạn gồm 2 chặng:
1. **Chặng 1:** Đọc hiểu thuật toán lọc nhiễu địa chấn và lập **Bảng vết (`Trace Table`)** từng vòng lặp.
2. **Chặng 2:** Thiết kế giả mã và viết chương trình Python thống kê tổng năng lượng hợp lệ, tìm đỉnh cực đại (`Max`) kèm vị trí đầu tiên và đếm các trạm vượt ngưỡng cảnh báo.

---

## Mục tiêu thực hành

1. Đọc hiểu chính xác luồng thực thi khi cấu trúc `IF–ELSE` lồng bên trong vòng lặp `WHILE` hoặc `FOR`.
2. Lập thành thạo **Bảng vết (`Trace Table`)** ghi lại đầy đủ chỉ số, điều kiện lặp, điều kiện rẽ nhánh, biến đếm và biến tích lũy.
3. Lọc đúng dữ liệu nhiễu (bỏ qua giá trị âm) và phòng tránh lỗi chia cho `0`.
4. Cài đặt chương trình Python hoàn chỉnh cho bài toán thống kê chuỗi cảm biến.

---

## Dữ liệu & Chuẩn bị đầu vào

### Phần A — Thuật toán & Bộ dữ liệu lập Bảng vết (`Trace Table`)
Danh sách `A` gồm `n = 7` mẫu tín hiệu địa chấn (`kJ`) tại độ sâu `9.500m`:
```text
Chỉ số i :   0     1     2     3     4     5     6
Giá trị A: [ 25,   60,  -99,   42,   85,  -99,   53 ]
```

**Giả mã Bộ lọc Địa chấn `SEISMIC-FILTER v1.0`:**
```text
BEGIN
    SET A = [25, 60, -99, 42, 85, -99, 53]
    SET n = 7
    SET i = 0
    SET tong_hop_le = 0
    SET dem_hop_le = 0
    SET dem_canh_bao = 0

    WHILE i < n DO
        SET x = A[i]
        IF x >= 0 THEN
            SET tong_hop_le = tong_hop_le + x
            SET dem_hop_le = dem_hop_le + 1
            IF x >= 55 THEN
                SET dem_canh_bao = dem_canh_bao + 1
            ENDIF
        ENDIF
        SET i = i + 1
    ENDWHILE

    OUTPUT tong_hop_le, dem_hop_le, dem_canh_bao
END
```

### Phần B — Bộ dữ liệu thực tế 10 trạm cảm biến
```python
du_lieu_10_tram = [32.5, -1.0, 68.0, 45.5, 91.2, 19.8, -99.0, 54.0, 91.2, 27.8]
```
**Yêu cầu thống kê:**
1. Lọc bỏ mẫu nhiễu (`< 0`), tính **Tổng** và **Trung bình** các mẫu hợp lệ (xử lý an toàn khi `dem_hop_le == 0`).
2. Tìm **Cực đại (`max_E`)** và **chỉ số trạm đầu tiên** đạt cực đại đó.
3. Đếm số trạm mức **Cảnh báo Cam (`50.0 <= E < 80.0`)** và **Cảnh báo Đỏ (`E >= 80.0`)**.

---

## Hướng dẫn thực hiện từng bước

### Bước 1: Lập Bảng vết đầy đủ cho Phần A (15 phút)

Điền đầy đủ 7 vòng lặp và dòng kiểm tra dừng cho bảng dưới đây, sau đó trả lời câu hỏi phân tích bên dưới bảng trước khi mở gợi ý kiểm chứng:

| Lượt xét | `i` | `i < 7 ?` | `x = A[i]` | `x >= 0 ?` | `x >= 55 ?` | `tong_hop_le` | `dem_hop_le` | `dem_canh_bao` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Khởi tạo** | `0` | — | — | — | — | `0` | `0` | `0` |
| **Vòng 1** | `0` | `True` | `25` | `True` | `False` | `25` | `1` | `0` |
| **Vòng 2** | `1` | `True` | `60` | `True` | `True` | `85` | `2` | `1` |
| **Vòng 3..7** | *...tự điền tiếp...* | ... | ... | ... | ... | ... | ... | ... |
| **Kiểm tra dừng** | `?` | `False` | *(Thoát)* | — | — | *...tự tính...* | *...tự tính...* | *...tự tính...* |

- **Câu hỏi phân tích lỗi lặp vô hạn:** Điều gì sẽ xảy ra nếu lập trình viên đặt nhầm lệnh `SET i = i + 1` vào **bên trong** khối `IF x >= 0`? Hãy chỉ rõ vị trí vòng lặp bị kẹt và giải thích nguyên nhân.

<details>
<summary>Gợi ý kiểm chứng (chỉ mở sau khi tự làm)</summary>

- **Giá trị cuối bảng vết (dòng kiểm tra dừng `i = 7`):** `tong_hop_le = 265`, `dem_hop_le = 5`, `dem_canh_bao = 2`.
- **Giải thích lỗi vòng lặp vô hạn:** Nếu đặt nhầm `SET i = i + 1` vào bên trong khối `IF x >= 0`, tại `i = 2` (`x = -99 < 0`) khối `IF` bị bỏ qua nên `i` không bao giờ tăng, điều kiện `i < 7` luôn đúng và chương trình kẹt vào vòng lặp vô hạn (*Infinite Loop*).

</details>

### Bước 2: Thiết kế Giả mã cho Phần B (10 phút)
Tự thiết kế giả mã cho bộ dữ liệu `du_lieu_10_tram` đảm bảo:
1. Lọc bỏ các giá trị nhiễu `< 0` trước khi cộng dồn và đếm.
2. Khởi tạo `max_E = -1.0` và `vi_tri_max = -1`; suy nghĩ kỹ nên dùng dấu `>` hay `>=` để giữ nguyên chỉ số trạm **đầu tiên** đạt cực đại.
3. Rẽ nhánh tính số trạm mức **Cảnh báo Cam** (`50.0 <= E < 80.0`) và **Cảnh báo Đỏ** (`E >= 80.0`), đồng thời kiểm tra `dem_hop_le > 0` trước khi tính trung bình để chống chia cho `0`.

### Bước 3: Cài đặt và chạy kiểm chứng bằng Python (15 phút)
Tự viết chương trình Python cài đặt giả mã ở Bước 2 với danh sách `du_lieu_10_tram`, chạy thử trên máy (hoặc trình thông dịch Python trực tuyến) và ghi nhận toàn bộ kết quả in ra màn hình.

<details>
<summary>Gợi ý kiểm chứng (chỉ mở sau khi tự làm)</summary>

**Mã nguồn Python tham khảo cho Phần B:**

```python
du_lieu_10_tram = [32.5, -1.0, 68.0, 45.5, 91.2, 19.8, -99.0, 54.0, 91.2, 27.8]
n = len(du_lieu_10_tram)

tong_E = 0.0
dem_hop_le = 0
max_E = -1.0
vi_tri_max = -1
dem_cam = 0
dem_do = 0

for i in range(n):
    E = du_lieu_10_tram[i]
    if E < 0:
        continue
    tong_E += E
    dem_hop_le += 1
    if E > max_E:
        max_E = E
        vi_tri_max = i
    if E >= 80.0:
        dem_do += 1
    elif E >= 50.0:
        dem_cam += 1

if dem_hop_le > 0:
    print("Số mẫu hợp lệ:", dem_hop_le, "/", n)
    print("Tổng năng lượng (kJ):", round(tong_E, 2))
    print("Trung bình (kJ):", round(tong_E / dem_hop_le, 2))
    print("Cực đại:", max_E, "tại trạm đầu tiên số", vi_tri_max)
    print("Cảnh báo Cam:", dem_cam, "| Cảnh báo Đỏ:", dem_do)
else:
    print("Không có dữ liệu sạch để thống kê!")
```

</details>

### Bước 4: Đối chiếu kết quả (5 phút)
Sau khi chạy xong chương trình của riêng bạn, hãy tự kiểm tra xem vị trí cực đại có giữ đúng trạm xuất hiện **đầu tiên** (không bị ghi đè khi gặp giá trị trùng nhau) và số mẫu hợp lệ có loại đúng tất cả số âm hay không, rồi mới mở khối đối chiếu bên dưới.

<details>
<summary>Gợi ý kiểm chứng (chỉ mở sau khi tự làm)</summary>

- Số mẫu hợp lệ: **`8 / 10`** (loại `-1.0` và `-99.0`).
- Tổng năng lượng hợp lệ: **`430.0 kJ`** | Trung bình: **`53.75 kJ`**.
- Cực đại: **`91.2 kJ`** tại **chỉ số `4`** (không bị ghi đè sang chỉ số `8` nhờ dùng dấu `>` chặt).
- Cảnh báo Cam: **`2`** trạm | Cảnh báo Đỏ: **`2`** trạm.

</details>

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

| Hạng mục đánh giá | Trọng số | Yêu cầu đạt điểm tối đa |
| :--- | :---: | :--- |
| **1. Bảng vết (`Trace Table`) Phần A** | **3.5 điểm** | Điền đúng đủ 7 vòng lặp + dòng thoát `i = 7`, kết quả `tong_hop_le = 265`, `dem_hop_le = 5`, `dem_canh_bao = 2` |
| **2. Giải thích lỗi lặp vô hạn** | **1.5 điểm** | Giải thích rõ vì sao đặt `i = i + 1` trong `IF x >= 0` gây kẹt vô hạn tại `i = 2` |
| **3. Giả mã & Code Python Phần B** | **3.5 điểm** | Lọc nhiễu đúng, chống chia cho `0`, tìm đúng `max_E = 91.2` tại chỉ số `4`, đếm đúng Cam (`2`) và Đỏ (`2`) |
| **4. Trình bày & Minh chứng chạy thử** | **1.5 điểm** | Đặt tên biến rõ nghĩa, có ảnh chụp kết quả chạy code hoặc bảng chạy tay kiểm chứng |
| **TỔNG CỘNG** | **10.0 điểm** | **Đạt yêu cầu qua trạm từ 7.0/10 điểm** |

- **Tên tệp nộp:** `CSE122_TH-ALG02_<MSSV>_<HoTenKhongDau>.pdf` (hoặc `.md` kèm `.py`).

---

## Thử thách lặn sâu hơn (Nâng cao)

Viết thuật toán phát hiện **3 mẫu hợp lệ liên tiếp `>= 40.0 kJ`** bằng biến đếm `chuoi_lien_tiep` (bỏ qua số âm nhiễu, đặt lại `0` khi gặp mẫu hợp lệ `< 40.0`) và dùng `break` thoát ngay khi kích hoạt báo động tránh sạt lở vách rãnh.
