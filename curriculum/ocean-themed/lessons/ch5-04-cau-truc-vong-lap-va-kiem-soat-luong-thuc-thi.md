---
id: ch5-04
chapterId: ch5
order: 4
title: "Cấu trúc vòng lặp và kiểm soát luồng thực thi"
shortTitle: "Vòng lặp & Bảng vết Trace Table"
summary: "Phân biệt vòng lặp FOR và WHILE, vận dụng biến đếm – biến tích lũy, lập Bảng vết (Trace Table), phòng tránh vòng lặp vô hạn và điều khiển luồng với BREAK/CONTINUE tại độ sâu 9.200m."
status: published
badge: Bài học
badgeVariant: info
tags: [Vòng lặp FOR, Vòng lặp WHILE, Trace Table, Biến tích lũy, Vòng lặp vô hạn]
videoUrl: ""
videoCaption: "Video • Cấu trúc vòng lặp và kiểm soát luồng thực thi"
videoDuration: "15:00"
practiceId: TH-ALG02
rememberTitle: Ghi nhớ
rememberText: "Dùng FOR khi biết trước số lượt lặp và WHILE khi lặp theo điều kiện động; luôn khởi tạo biến đếm/tích lũy bên ngoài vòng lặp, đảm bảo có bước cập nhật tiến tới điểm dừng và kiểm chứng luồng chạy bằng Bảng vết (Trace Table)."
readingTime: "15 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 5 • RÃNH ĐẠI DƯƠNG"
depth: "9.200m"
---

# Bài 04: Cấu trúc vòng lặp và kiểm soát luồng thực thi

🔮 **TẦNG 5 • RÃNH ĐẠI DƯƠNG (6.000–11.000m)** | Chương 5 • Tư duy thuật toán

⏱️ **Thời gian đọc:** 15 phút | 🤿 **Độ sâu trạm học:** `9.200m` | 🧠 **Chủ đề:** Tư duy thuật toán | ✅ **Điều kiện hoàn thành:** Đọc tối thiểu 15 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

1. **Cách học hiệu quả tại trạm `9.200m`:** Đừng chỉ đọc lướt qua mã vòng lặp bằng mắt! Vũ khí quan trọng nhất của bài học này là kỹ năng lập **Bảng vết (`Trace Table`)** ở mục `4.4` — hãy lấy giấy nháp tự ghi lại từng dòng thay đổi của biến `i` và biến tổng `tong` để cảm nhận chính xác nhịp đập bên trong vòng lặp.
2. **Trọng tâm cần phân biệt:** Nắm rõ khi nào nên dùng vòng lặp biết trước số bước (`FOR`) và khi nào bắt buộc phải dùng vòng lặp theo điều kiện (`WHILE`).
3. **Minh chứng hoàn thành trên TinHocPortal:** Đảm bảo thời gian đọc tích lũy tối thiểu **15 phút**, cuộn đọc tối thiểu **90% trang** và vượt qua **3 câu hỏi tự kiểm tra** ở cuối bài trước khi thực hiện **Thực hành `TH-ALG02` (`9.500m`)**.

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:

1. Giải thích được vì sao **Cấu trúc vòng lặp (Loop / Iteration)** là nguồn gốc sức mạnh tự động hóa vượt trội của máy tính so với thao tác thủ công của con người.
2. Phân biệt rõ bản chất và chọn đúng giữa vòng lặp xác định số lần **`FOR`** với vòng lặp phụ thuộc điều kiện **`WHILE`**.
3. Vận dụng thành thạo hai mẫu kỹ thuật cốt lõi trong vòng lặp: **Biến đếm (`Counter`)** và **Biến tích lũy (`Accumulator`)**.
4. Tự lập được **Bảng vết (`Trace Table`)** để theo dõi trạng thái các biến qua từng bước lặp, đồng thời nhận diện và phòng tránh được lỗi **Vòng lặp vô hạn (`Infinite Loop`)**.

---

## Liên tưởng đại dương

Ở độ sâu **`9.200m`**, tàu lặn tự hành bước vào pha quét bản đồ địa hình đáy vực kéo dài suốt 12 giờ liên tục. Cứ mỗi giây trôi qua, hệ thống sonar đa tia lại phát đi một xung âm thanh, đo thời gian dội ngược rồi tính toán độ sâu điểm đáy — tương đương **43.200 lần đo lặp đi lặp lại** trong một ca khảo sát!

Nếu không có cấu trúc vòng lặp, lập trình viên sẽ phải sao chép và dán câu lệnh đo sonar đúng 43.200 dòng liên tiếp, và nếu muốn kéo dài ca khảo sát thêm 1 giờ thì phải sửa lại toàn bộ chương trình. Thay vào đó, chỉ với **5 dòng lệnh vòng lặp**, máy tính có thể kiên nhẫn thực hiện hàng triệu phép đo chuẩn xác tuyệt đối mà không biết mỏi mệt, đồng thời tự động dừng ngay khoảnh khắc dung lượng pin chạm ngưỡng dự phòng an toàn. Đó chính là nghệ thuật **điều khiển vòng lặp và kiểm soát luồng thực thi**.

---

## 4.1. Tại sao máy tính vượt trội nhờ vòng lặp?

Trong thực tế, hầu hết các công việc xử lý dữ liệu lớn đều mang tính **chu kỳ lặp lại cùng một quy tắc**: tính lương cho `5.000` nhân viên, cộng tổng doanh thu `365` ngày trong năm, hay kiểm tra `10.000` tín hiệu địa chấn dưới đáy biển.

**Cấu trúc vòng lặp (Loop)** cho phép viết khối lệnh xử lý **chỉ một lần duy nhất**, và yêu cầu máy tính tự động quay lại thực hiện khối lệnh đó nhiều lần miễn là **điều kiện lặp (Loop Condition)** vẫn còn mang giá trị `True`.

Một vòng lặp hoàn chỉnh luôn gồm **3 thành phần không thể tách rời**:
1. **Khởi tạo (Initialization):** Thiết lập giá trị ban đầu cho các biến trước khi bước vào vòng lặp.
2. **Điều kiện duy trì lặp (Condition):** Biểu thức logic kiểm tra ở đầu mỗi chu kỳ — còn `True` thì tiếp tục lặp, chuyển sang `False` thì thoát khỏi vòng lặp.
3. **Bước cập nhật (Update / Step):** Câu lệnh làm thay đổi trạng thái biến sau mỗi vòng để tiến dần tới điểm dừng.

---

## 4.2. Phân biệt vòng lặp `FOR` và vòng lặp `WHILE`

Khoa học máy tính cung cấp hai loại vòng lặp chủ lực phục vụ hai tình huống tư duy khác nhau:

| Tiêu chí so sánh | Vòng lặp `FOR` *(Lặp xác định)* | Vòng lặp `WHILE` *(Lặp theo điều kiện)* |
| :--- | :--- | :--- |
| **Khi nào sử dụng?** | Khi **biết trước chính xác số lần lặp** hoặc duyệt qua từng phần tử của một danh sách có sẵn. | Khi **chưa biết trước sẽ lặp bao nhiêu lần**, chỉ biết lặp cho đến khi một sự kiện/điều kiện thay đổi. |
| **Cơ chế hoạt động** | Biến chạy tự động đi từ giá trị đầu đến giá trị cuối theo bước nhảy định sẵn. | Kiểm tra điều kiện ở đầu mỗi vòng: nếu ngay lần đầu đã `False` thì thân vòng lặp chạy **`0` lần**. |
| **Ví dụ tàu lặn `9.200m`** | *"Thu thập mẫu nước ở đúng `10` trạm tọa độ đã đánh dấu từ trạm `1` đến trạm `10`"*. | *"Tiếp tục bơm xả nước dằn **trong khi** áp suất khoang cân bằng vẫn còn thấp hơn áp suất ngoài vỏ"*. |
| **Ví dụ đời sống** | *"Tính điểm trung bình cho danh sách `45` sinh viên của lớp CSE122"*. | *"Cho người dùng nhập lại mật khẩu **trong khi** mật khẩu nhập vào vẫn chưa khớp"*. |

### Lưu đồ khối chuẩn của Vòng lặp (Minh họa `WHILE`)

Hãy chú ý **mũi tên quay ngược lên phía trước khối Hình thoi** — đây chính là dấu hiệu nhận biết đặc trưng nhất của cấu trúc vòng lặp trên Lưu đồ:

```mermaid
flowchart TD
    Start(["Bắt đầu"]) --> Init["Khởi tạo: do_sau = 6000, buoc = 0"]
    Init --> Check{"do_sau < 9200 ?"}
    Check -- "Đúng (Tiếp tục lặp)" --> Dive["Hạ thêm 800m: do_sau = do_sau + 800"]
    Dive --> Count["Tăng biến đếm: buoc = buoc + 1"]
    Count --> Check
    Check -- "Sai (Thoát vòng lặp)" --> OutRes[/"Xuất số chặng hạ độ sâu: buoc"/]
    OutRes --> Stop(["Kết thúc"])
```

> [!NOTE]
> Trong Python, hàm `range(1, n + 1)` được dùng rất phổ biến với vòng lặp `for` để duyệt các số nguyên từ `1` đến `n` (lưu ý Python dừng ngay **trước** cận trên, nên `range(1, 6)` sẽ lần lượt sinh ra các số `1, 2, 3, 4, 5`).

---

## 4.3. Hai kỹ thuật nền tảng: Biến đếm (`Counter`) và Biến tích lũy (`Accumulator`)

Gần như 80% các bài toán xử lý dữ liệu bằng vòng lặp đều xoay quanh sự phối hợp giữa hai loại biến đặc biệt này:

1. **Biến đếm (`Counter`):** Dùng để đếm xem một sự kiện xảy ra bao nhiêu lần (ví dụ: đếm số trạm có nhiệt độ vượt ngưỡng).
   * **Khởi tạo trước vòng lặp:** `SET dem = 0`
   * **Cập nhật trong vòng lặp (mỗi khi gặp phần tử thỏa mãn):** `SET dem = dem + 1`
2. **Biến tích lũy (`Accumulator`):** Dùng để cộng dồn (hoặc nhân dồn) các giá trị qua từng vòng lặp (ví dụ: tính tổng quãng đường, tổng lượng điện tiêu thụ).
   * **Khởi tạo khi cộng dồn:** `SET tong = 0` → Cập nhật: `SET tong = tong + gia_tri_moi`
   * **Khởi tạo khi nhân dồn (tính giai thừa, lãi kép):** `SET tich = 1` → Cập nhật: `SET tich = tich * he_so` (tuyệt đối không khởi tạo `tich = 0` vì nhân bao nhiêu lần cũng bằng `0`!).

### Minh họa Giả mã & Python kết hợp `FOR` + `IF` + Đếm & Tích lũy

> **Bài toán:** Tàu lặn đo độ rung địa chấn tại `5` mốc khảo sát liên tiếp với các chỉ số năng lượng `E` lần lượt là `12, 45, 28, 60, 15` (đơn vị kJ). Hãy tính **tổng năng lượng địa chấn** của cả `5` mốc và **đếm xem có bao nhiêu mốc vượt ngưỡng cảnh báo `30 kJ`**.

```text
BEGIN
    SET danh_sach_E = [12, 45, 28, 60, 15]
    SET tong_E = 0
    SET dem_vuot_nguong = 0

    FOR mỗi gia_tri TRONG danh_sach_E DO
        SET tong_E = tong_E + gia_tri
        IF gia_tri > 30 THEN
            SET dem_vuot_nguong = dem_vuot_nguong + 1
        ENDIF
    ENDFOR

    OUTPUT tong_E, dem_vuot_nguong
END
```

```python
# Minh họa Python xử lý chuỗi cảm biến bằng Biến tích lũy & Biến đếm
danh_sach_E = [12, 45, 28, 60, 15]
tong_E = 0
dem_vuot_nguong = 0

for gia_tri in danh_sach_E:
    tong_E = tong_E + gia_tri
    if gia_tri > 30:
        dem_vuot_nguong = dem_vuot_nguong + 1

print("Tổng năng lượng địa chấn (kJ):", tong_E)
print("Số mốc vượt ngưỡng 30 kJ:", dem_vuot_nguong)
```

---

## 4.4. Lập Bảng vết (`Trace Table`) — Chiếc kính hiển vi soi từng bước lặp

Khi vòng lặp chạy hàng chục bước, việc nhẩm bằng trí nhớ rất dễ nhầm lẫn. **Bảng vết (`Trace Table`)** là kỹ thuật ghi ra giấy một bảng gồm các cột tương ứng với từng biến và điều kiện kiểm tra; mỗi hàng ghi lại trạng thái của tất cả các biến ngay sau một lượt lặp.

Hãy lập **Bảng vết chi tiết** cho đoạn thuật toán ở mục `4.3` với danh sách `[12, 45, 28, 60, 15]`:

| Lượt thực thi | `gia_tri` hiện tại | `tong_E` *(sau khi cộng dồn)* | Kiểm tra `gia_tri > 30 ?` | `dem_vuot_nguong` *(sau khi xét `IF`)* |
| :--- | :---: | :---: | :---: | :---: |
| **Khởi tạo (Trước lặp)** | — | `0` | — | `0` |
| **Vòng lặp 1** | `12` | `0 + 12 =` **`12`** | `12 > 30` → `False` | `0` *(giữ nguyên)* |
| **Vòng lặp 2** | `45` | `12 + 45 =` **`57`** | `45 > 30` → **`True`** | `0 + 1 =` **`1`** |
| **Vòng lặp 3** | `28` | `57 + 28 =` **`85`** | `28 > 30` → `False` | `1` *(giữ nguyên)* |
| **Vòng lặp 4** | `60` | `85 + 60 =` **`145`** | `60 > 30` → **`True`** | `1 + 1 =` **`2`** |
| **Vòng lặp 5 (Cuối)** | `15` | `145 + 15 =` **`160`** | `15 > 30` → `False` | `2` *(giữ nguyên)* |

👉 **Kết quả xuất ra sau khi thoát vòng lặp:** `tong_E = 160` và `dem_vuot_nguong = 2`. Nhờ Bảng vết, mọi biến đổi nội bộ đều hiện rõ như ban ngày!

---

## 4.5. Vòng lặp vô hạn (`Infinite Loop`) và Kiểm soát luồng sớm (`BREAK` / `CONTINUE`)

### 1. Hiểm họa Vòng lặp vô hạn (`Infinite Loop`)
Một thuật toán vi phạm **Tính hữu hạn (dừng)** khi điều kiện của vòng lặp `WHILE` **không bao giờ chuyển sang `False`** — làm máy tính bị treo cứng, ngốn 100% CPU hoặc cạn sạch pin tàu lặn!

Hai nguyên nhân phổ biến nhất gây vòng lặp vô hạn:
* **Quên cập nhật biến điều khiển bên trong thân `WHILE`:**
  ```python
  # LỖI NGUY HIỂM: Quên tăng do_sau nên do_sau mãi mãi bằng 6000 (< 9200)!
  do_sau = 6000
  while do_sau < 9200:
      print("Đang hạ độ sâu...")
      # Thiếu dòng: do_sau = do_sau + 800
  ```
* **Cập nhật ngược chiều với điều kiện dừng:** Cần tăng `i` lên để vượt `10` (`while i <= 10:`), nhưng lại viết nhầm `i = i - 1` khiến `i` lùi mãi về âm vô cùng (`0, -1, -2, ...`).

> [!WARNING]
> **Quy tắc an toàn trước khi chạy mọi vòng lặp `WHILE`:** Luôn tự hỏi câu kiểm tra bắt buộc: *"Bên trong thân vòng lặp đã có câu lệnh nào làm thay đổi biến trong điều kiện để kéo nó tiến dần tới `False` hay chưa?"* Nếu lỡ chạy chương trình bị kẹt vòng lặp vô hạn trên cửa sổ dòng lệnh, hãy nhấn tổ hợp phím **`Ctrl + C`** để ngắt khẩn cấp.

### 2. Kiểm soát luồng linh hoạt với `BREAK` và `CONTINUE`
Đôi khi ta cần can thiệp đặc biệt ngay giữa chừng vòng lặp:
* **`BREAK` (Thoát khẩn cấp):** Lập tức chấm dứt toàn bộ vòng lặp ngay tại thời điểm đó mà không đợi hết lượt (ví dụ: đang quét `100` trạm nhưng phát hiện rò rỉ nước ở trạm số `4` → gọi `BREAK` để dừng quét và nổi lên ngay!).
* **`CONTINUE` (Bỏ qua lượt hiện tại):** Bỏ qua phần câu lệnh còn lại của lượt đang chạy để nhảy thẳng sang kiểm tra lượt kế tiếp (ví dụ: gặp mẫu tín hiệu bị nhiễu âm `-999` thì dùng `CONTINUE` bỏ qua không cộng vào tổng, rồi xét tiếp mẫu sau).

---

## Tóm tắt nhanh tại trạm lặn

* **Cấu trúc vòng lặp** giúp tự động hóa hàng vạn thao tác lặp lại chỉ bằng một khối lệnh gọn nhẹ, luôn gồm 3 yếu tố: *Khởi tạo* → *Điều kiện lặp* → *Bước cập nhật*.
* Dùng **`FOR`** khi biết trước số lần lặp hoặc duyệt danh sách; dùng **`WHILE`** khi lặp phụ thuộc vào một điều kiện trạng thái chưa biết trước thời điểm kết thúc.
* **Biến đếm (`Counter`)** khởi tạo bằng `0` và tăng `1` mỗi khi thỏa điều kiện; **Biến tích lũy (`Accumulator`)** khởi tạo bằng `0` (cho phép cộng) hoặc `1` (cho phép nhân) nằm **bên ngoài trước vòng lặp**.
* **Bảng vết (`Trace Table`)** là công cụ chuẩn mực nhất để kiểm tra từng bước chạy của vòng lặp và phát hiện sớm lỗi **Vòng lặp vô hạn (`Infinite Loop`)**.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Lập bảng vết nhanh cho đoạn giả mã sau và cho biết giá trị cuối cùng được xuất ra của biến `S` là bao nhiêu?
```text
BEGIN
    SET i = 1
    SET S = 0
    WHILE i <= 4 DO
        SET S = S + (i * 2)
        SET i = i + 1
    ENDWHILE
    OUTPUT S
END
```

- A. `10`
- B. `20`
- C. `12`
- D. `30`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B. `20`**

* **Giải thích:** Theo dõi bảng vết qua từng vòng:
  * Khởi tạo: `i = 1`, `S = 0`.
  * Vòng 1 (`i = 1 <= 4`): `S = 0 + 2 = 2`, `i` tăng lên `2`.
  * Vòng 2 (`i = 2 <= 4`): `S = 2 + 4 = 6`, `i` tăng lên `3`.
  * Vòng 3 (`i = 3 <= 4`): `S = 6 + 6 = 12`, `i` tăng lên `4`.
  * Vòng 4 (`i = 4 <= 4`): `S = 12 + 8 = 20`, `i` tăng lên `5`.
  * Kiểm tra lại: `i = 5 <= 4` là **Sai (`False`)** → Thoát vòng lặp và xuất `S = 20`.
</details>

---

### Câu 2: Một bạn sinh viên muốn tính tổng các số từ `1` đến `5` nhưng lại đặt nhầm câu lệnh khởi tạo `tong = 0` vào **bên trong** vòng lặp như sau:
```python
for i in range(1, 6):
    tong = 0
    tong = tong + i
print(tong)
```
Kết quả in ra màn hình sẽ là bao nhiêu?

- A. `15`
- B. `0`
- C. `5`
- D. Vòng lặp chạy vô hạn không dừng

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C. `5`**

* **Giải thích:** Do dòng `tong = 0` nằm **bên trong** thân vòng lặp `for`, nên ở đầu mỗi lượt mới, toàn bộ kết quả cộng dồn từ các lượt trước đều bị xóa sạch về `0`! Đến lượt cuối cùng (`i = 5`), biến `tong` bị đặt lại thành `0` rồi cộng `5`, nên thoát vòng lặp chỉ in ra `5` thay vì `15`. Đây là bài học kinh điển: **luôn khởi tạo biến tích lũy ở bên ngoài, phía trước vòng lặp!**
</details>

---

### Câu 3: Trong các tình huống thực tế dưới đây, tình huống nào phù hợp nhất để sử dụng vòng lặp **`WHILE`** thay vì vòng lặp **`FOR`**?

- A. Tính tổng tiền học phí của đúng `8` học kỳ đại học.
- B. In bảng cửu chương nhân `7` từ `7 x 1` đến `7 x 10`.
- C. Liên tục đọc cảm biến oxy trong buồng lái cho đến khi nồng độ oxy giảm xuống dưới ngưỡng `19.5%` thì kích hoạt bình oxy dự phòng.
- D. Duyệt qua danh sách `12` tháng trong năm để tìm tháng có lượng mưa cao nhất.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C.**

* **Giải thích:** Các phương án A (`8` học kỳ), B (`10` phép nhân) và D (`12` tháng) đều biết trước chính xác số lần lặp cố định nên rất hợp với vòng lặp `FOR`. Riêng phương án C không thể biết trước sau bao nhiêu giây hay bao nhiêu giờ nồng độ oxy mới chạm ngưỡng `< 19.5%` — quá trình giám sát phụ thuộc hoàn toàn vào điều kiện cảm biến nên bắt buộc dùng vòng lặp `WHILE`.
</details>
