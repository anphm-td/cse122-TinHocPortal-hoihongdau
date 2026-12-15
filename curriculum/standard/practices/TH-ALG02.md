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
---

# Thực hành TH-ALG02: Mô phỏng cấu trúc rẽ nhánh, vòng lặp và lập bảng vết

 **Thời lượng:** 45 phút | **Công cụ:** draw.io / Mermaid / Python hoặc Giấy bút | **Bài học liên quan:** [Bài 03](../lessons/ch5-03-bien-kieu-du-lieu-va-cau-truc-re-nhanh.md), [Bài 04](../lessons/ch5-04-cau-truc-vong-lap-va-kiem-soat-luong-thuc-thi.md)

---

## Bối cảnh ứng dụng thực tế

Trong các hệ thống giám sát nhiệt độ phòng máy chủ (Data Center) hoặc tổng hợp điểm kiểm tra tự động, dữ liệu thu thập từ cảm biến đôi khi xuất hiện các giá trị âm bất thường (như `-99` hoặc `-1`) do lỗi kết nối hoặc sinh viên vắng thi. Bài thực hành gồm 2 phần giúp bạn rèn kỹ năng đọc vết và lập trình vòng lặp:
1. **Phần A:** Đọc hiểu thuật toán lọc dữ liệu hợp lệ và lập **Bảng vết (`Trace Table`)** chi tiết từng vòng lặp.
2. **Phần B:** Thiết kế giả mã và viết chương trình Python thống kê tổng, trung bình, cực đại (`Max`) kèm vị trí xuất hiện đầu tiên và đếm các bản ghi vượt ngưỡng cảnh báo.

---

## Mục tiêu thực hành

1. Theo dõi chính xác luồng thực thi khi cấu trúc `IF–ELSE` lồng trong vòng lặp `WHILE` hoặc `FOR`.
2. Lập thành thạo **Bảng vết (`Trace Table`)** đầy đủ biến chỉ số, điều kiện lặp, rẽ nhánh, biến đếm và biến tích lũy.
3. Xử lý dữ liệu lỗi (bỏ qua giá trị âm) và phòng tránh lỗi chia cho `0`.
4. Cài đặt và kiểm chứng chương trình Python thống kê danh sách số liệu thực tế.

---

## Dữ liệu & Chuẩn bị đầu vào

### Phần A — Thuật toán & Bộ dữ liệu lập Bảng vết (`Trace Table`)
Cho danh sách `A` gồm `n = 7` số đo tải CPU (%) thu được từ các máy chủ trong phòng Lab (giá trị `< 0` như `-99` là mã báo lỗi mất kết nối cảm biến):
```text
Chỉ số i :   0     1     2     3     4     5     6
Giá trị A: [ 25,   60,  -99,   42,   85,  -99,   53 ]
```

**Giả mã Bộ lọc Dữ liệu `METRIC-FILTER v1.0`:**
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

### Phần B — Bộ dữ liệu thực tế 10 máy chủ (đánh số `0` đến `9`)
```python
du_lieu_10_may = [32.5, -1.0, 68.0, 45.5, 91.2, 19.8, -99.0, 54.0, 91.2, 27.8]
```
**Yêu cầu thống kê:**
1. Lọc bỏ mẫu lỗi (`< 0`), tính **Tổng** và **Trung bình** các mẫu hợp lệ (xử lý an toàn khi không có mẫu hợp lệ nào để tránh chia cho `0`).
2. Tìm **Giá trị tải lớn nhất (`max_val`)** và **chỉ số máy đầu tiên** đạt cực đại đó.
3. Đếm số máy nằm ở mức **Cảnh báo Cam (`50.0 <= v < 80.0`)** và mức **Cảnh báo Đỏ (`v >= 80.0`)**.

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
Tự thiết kế giả mã cho bộ dữ liệu `du_lieu_10_may` đảm bảo:
1. Lọc bỏ các giá trị lỗi `< 0` trước khi cộng dồn và đếm.
2. Khởi tạo `max_val = -1.0` và `vi_tri_max = -1`; suy nghĩ kỹ nên dùng dấu `>` hay `>=` để giữ đúng **chỉ số máy đầu tiên** đạt cực đại.
3. Rẽ nhánh đếm số máy mức **Cảnh báo Cam** (`50.0 <= v < 80.0`) và **Cảnh báo Đỏ** (`v >= 80.0`), đồng thời kiểm tra `dem_hop_le > 0` trước khi chia trung bình để tránh lỗi chia cho `0`.

### Bước 3: Cài đặt và chạy kiểm chứng bằng Python (15 phút)
Tự viết chương trình Python cài đặt giả mã ở Bước 2 với danh sách `du_lieu_10_may`, chạy thử trên máy (hoặc trình thông dịch Python trực tuyến) và ghi nhận toàn bộ kết quả in ra màn hình.

<details>
<summary>Gợi ý kiểm chứng (chỉ mở sau khi tự làm)</summary>

**Mã nguồn Python tham khảo cho Phần B:**

```python
du_lieu_10_may = [32.5, -1.0, 68.0, 45.5, 91.2, 19.8, -99.0, 54.0, 91.2, 27.8]
n = len(du_lieu_10_may)

tong_v = 0.0
dem_hop_le = 0
max_val = -1.0
vi_tri_max = -1
dem_cam = 0
dem_do = 0

for i in range(n):
    v = du_lieu_10_may[i]
    if v < 0:
        continue
    tong_v += v
    dem_hop_le += 1
    if v > max_val:
        max_val = v
        vi_tri_max = i
    if v >= 80.0:
        dem_do += 1
    elif v >= 50.0:
        dem_cam += 1

if dem_hop_le > 0:
    print("Số mẫu hợp lệ:", dem_hop_le, "/", n)
    print("Tổng giá trị hợp lệ:", round(tong_v, 2))
    print("Giá trị trung bình:", round(tong_v / dem_hop_le, 2))
    print("Cực đại:", max_val, "tại máy đầu tiên số", vi_tri_max)
    print("Cảnh báo Cam:", dem_cam, "| Cảnh báo Đỏ:", dem_do)
else:
    print("Không có dữ liệu sạch để thống kê!")
```

</details>

### Bước 4: Đối chiếu kết quả (5 phút)
Sau khi chạy xong chương trình của riêng bạn, hãy tự kiểm tra xem vị trí cực đại có giữ đúng chỉ số xuất hiện **đầu tiên** (không bị ghi đè khi gặp giá trị trùng nhau) và số mẫu hợp lệ có loại đúng toàn bộ số âm hay không, rồi mới mở khối đối chiếu bên dưới.

<details>
<summary>Gợi ý kiểm chứng (chỉ mở sau khi tự làm)</summary>

- Số mẫu hợp lệ: **`8 / 10`** (loại `-1.0` và `-99.0`).
- Tổng giá trị hợp lệ: **`430.0`** | Giá trị trung bình: **`53.75`**.
- Cực đại: **`91.2`** tại **chỉ số `4`** (không bị ghi đè sang chỉ số `8` nhờ dùng dấu `>` chặt).
- Cảnh báo Cam: **`2`** máy | Cảnh báo Đỏ: **`2`** máy.

</details>

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

| Hạng mục đánh giá | Trọng số | Yêu cầu đạt điểm tối đa |
| :--- | :---: | :--- |
| **1. Bảng vết (`Trace Table`) Phần A** | **3.5 điểm** | Điền đúng đủ 7 vòng lặp + dòng thoát `i = 7`, kết quả `tong_hop_le = 265`, `dem_hop_le = 5`, `dem_canh_bao = 2` |
| **2. Giải thích lỗi lặp vô hạn** | **1.5 điểm** | Giải thích rõ hiện tượng kẹt vô hạn tại `i = 2` nếu đặt `i = i + 1` sai vị trí |
| **3. Giả mã & Code Python Phần B** | **3.5 điểm** | Lọc nhiễu đúng, chống chia cho `0`, tìm đúng `max_val = 91.2` tại chỉ số `4`, đếm đúng Cam (`2`) và Đỏ (`2`) |
| **4. Trình bày & Minh chứng chạy thử** | **1.5 điểm** | Tên biến rõ nghĩa, có ảnh chụp kết quả chạy code hoặc bảng chạy tay kiểm chứng |
| **TỔNG CỘNG** | **10.0 điểm** | **Đạt yêu cầu từ 7.0/10 điểm** |

- **Tên tệp nộp:** `CSE122_TH-ALG02_<MSSV>_<HoTenKhongDau>.pdf` (hoặc `.md` kèm `.py`).

---

## Thử thách nâng cao

Viết thêm thuật toán phát hiện **3 mẫu hợp lệ liên tiếp `>= 40.0`** bằng biến `chuoi_lien_tiep` (bỏ qua giá trị âm, đặt lại `0` khi gặp mẫu hợp lệ `< 40.0`) và dùng `break` thoát vòng lặp ngay khi kích hoạt cảnh báo quá tải liên tục.
