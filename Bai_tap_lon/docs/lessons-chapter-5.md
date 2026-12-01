# GIÁO ÁN & NỘI DUNG BÀI GIẢNG CHƯƠNG 5 – TIN HỌC ĐẠI CƯƠNG (CSE122)

- **Hệ thống:** TinHocPortal – Chủ đề *Khám phá 5 Tầng Đại Dương*
- **Chương 5:** Tư duy thuật toán & Giải quyết vấn đề
- **Tầng đại dương:** 🌌 **Rãnh Đại Dương (Hadal Zone: `6.000m – 11.000m`)**
- **Trùm cuối tầng:** 🐉 **Cá Ốc Rãnh Mariana (Mariana Snailfish)** — *loài cá sống sâu nhất hành tinh (~8.178m), thử thách tối thượng về tư duy logic*
- **Tổng thời lượng:** 6 bài giảng + 1 Trận Đấu Boss cuối khóa (20 câu, `> 40%` hoàn thành toàn môn học)

---

## BÀI 1 (`C5-B1` • `6.000m – 6.800m` • 12 phút)
### Tư duy tính toán (Computational Thinking) & 4 bước giải quyết vấn đề

#### 1. Mục tiêu bài học
- Hiểu 4 trụ cột của **Tư duy tính toán**: Phân rã (*Decomposition*), Nhận diện mẫu (*Pattern Recognition*), Trừu tượng hóa (*Abstraction*) và Thiết kế thuật toán (*Algorithms*).
- Xác định chính xác **Đầu vào (Input)** và **Đầu ra (Output)** của một bài toán thực tế.

#### 2. Nội dung lý thuyết trọng tâm
- **Bước đầu tiên luôn phải làm** trước khi viết bất kỳ thuật toán nào là xác định rõ:
  - **Input (Đầu vào):** Bài toán cho sẵn dữ liệu gì? (VD: Điểm chuyên cần, điểm giữa kỳ, điểm cuối kỳ).
  - **Output (Đầu ra):** Cần tính toán và in ra kết quả gì? (VD: Điểm tổng kết và xếp loại `Đạt / Trượt`).
- **Phân rã bài toán:** Chia việc lớn (VD: *"Tổ chức chuyến đi dã ngoại"* hoặc *"Xây dựng trang web TinHocPortal"*) thành các việc nhỏ độc lập để từng thành viên dễ xử lý.

---

## BÀI 2 (`C5-B2` • `6.800m – 7.600m` • 12 phút)
### Thuật toán là gì? 5 tính chất cơ bản & Cách biểu diễn

#### 1. Mục tiêu bài học
- Định nghĩa được **Thuật toán (Algorithm)** qua ví dụ đời sống (công thức nấu ăn, hướng dẫn chỉ đường).
- Nhớ rõ 5 tính chất bắt buộc của một thuật toán hợp lệ (đặc biệt là **Tính dừng** và **Tính xác định**).

#### 2. 5 tính chất của Thuật toán
1. **Tính đầu vào (Input):** Có 0 hoặc nhiều dữ liệu đầu vào.
2. **Tính đầu ra (Output):** Cho ra ít nhất 1 kết quả.
3. **Tính xác định (Definiteness):** Mỗi bước phải rõ ràng, không mơ hồ (máy tính không hiểu câu *"cho một ít muối"*).
4. **Tính dừng (Finiteness):** Phải **kết thúc sau một số hữu hạn bước** (không được lặp vô tận!).
5. **Tính hiệu quả (Effectiveness):** Các bước đủ đơn giản để máy tính thực thi được trong thời gian hợp lý.

---

## BÀI 3 (`C5-B3` • `7.600m – 8.500m` • 15 phút)
### Lưu đồ thuật toán (Flowchart) & Ý nghĩa 5 hình khối chuẩn

#### 1. Mục tiêu bài học
- Đọc hiểu và tự vẽ được **Lưu đồ thuật toán (Flowchart)** cho các bài toán tính toán cơ bản.
- Phân biệt chính xác 5 hình khối tiêu chuẩn trong lưu đồ.

#### 2. Bảng 5 hình khối chuẩn của Lưu đồ (rất hay ra thi!)
| Hình khối | Tên gọi | Ý nghĩa |
| :--- | :--- | :--- |
| ⬭ **Hình Oval (Elip)** | Terminator | **Bắt đầu (Start)** hoặc **Kết thúc (End)** thuật toán |
| ▱ **Hình Bình hành** | Input / Output | **Nhập** dữ liệu từ người dùng hoặc **Xuất/In** kết quả |
| ▭ **Hình Chữ nhật** | Process | Thực hiện **phép tính / gán giá trị** (VD: `TB = (a + b) / 2`) |
| ◇ **Hình Thoi (Diamond)** | Decision | **Kiểm tra điều kiện rẽ nhánh** (luôn có 2 nhánh ra: **Đúng / Sai**) |
| → **Mũi tên** | Flowline | Chỉ hướng thực thi tiếp theo của thuật toán |

---

## BÀI 4 (`C5-B4` • `8.500m – 9.300m` • 12 phút)
### Cấu trúc Tuần tự & Cấu trúc Rẽ nhánh (`IF – THEN – ELSE`)

#### 1. Mục tiêu bài học
- Biểu diễn được bài toán có điều kiện bằng cấu trúc **Rẽ nhánh** (VD: kiểm tra số chẵn/lẻ, xét qua môn `> 40%`, giải phương trình bậc nhất).

#### 2. Ví dụ minh họa gắn trực tiếp với TinHocPortal
```text
Bước 1: Nhập số câu đúng (D) trên tổng 20 câu.
Bước 2: Tính Tỷ_lệ = (D / 20) * 100.
Bước 3: NẾU Tỷ_lệ > 40 THÌ
           In "Chúc mừng! Bạn đã hạ Boss và qua chương mới!"
        NGƯỢC LẠI
           In "Chưa đạt (<= 40%). Hãy ôn lại và thử câu lại!"
Bước 4: Kết thúc.
```

---

## BÀI 5 (`C5-B5` • `9.300m – 10.200m` • 15 phút)
### Cấu trúc Lặp (`FOR` / `WHILE`) & Tránh vòng lặp vô tận

#### 1. Mục tiêu bài học
- Hiểu khi nào cần dùng **Vòng lặp (Loop)**: khi cần lặp lại một khối thao tác nhiều lần theo số lượt biết trước (`FOR`) hoặc theo điều kiện (`WHILE`).
- Biết cách chạy tay (trace bảng giá trị biến) để kiểm tra thuật toán tính tổng `1 + 2 + ... + N`.

#### 2. Ví dụ chạy tay tính tổng `S = 1 + 2 + 3 + 4`
```text
Khởi tạo: S = 0, i = 1
Trong khi (i <= 4):
   S = S + i
   i = i + 1   <-- BẮT BUỘC có bước thay đổi biến đếm để đảm bảo Tính dừng!
In ra S = 10
```

#### 3. Lỗi hay gặp
- **Vòng lặp vô tận (Infinite Loop):** Quên viết bước `i = i + 1` khiến điều kiện `i <= 4` mãi đúng, vi phạm **Tính dừng** của thuật toán!

---

## BÀI 6 (`C5-B6` • `10.200m – 11.000m` • 12 phút)
### Bài toán Tìm kiếm, Sắp xếp cơ bản & Chinh phục Trùm cuối Rãnh Mariana

#### 1. Mục tiêu bài học
- Hiểu ý tưởng trực quan của **Tìm kiếm tuần tự (Linear Search)** (duyệt từng phần tử từ đầu đến cuối) và **Tìm kiếm nhị phân (Binary Search)** (chia đôi liên tục trên danh sách *đã sắp xếp*).
- Tổng hợp tư duy thuật toán để chinh phục Trùm cuối cùng của toàn bộ khóa học.

#### 2. Tổng kết Chương 5 & Vinh danh Hoàn thành Khóa học
- **Trùm cuối:** 🐉 **Cá Ốc Rãnh Mariana (Mariana Snailfish)** — Rãnh Đại Dương (`6.000m – 11.000m`).
- **Hoàn thành (`> 40%`):** Nhận danh hiệu **Nhà Thám Hiểm Rãnh Mariana**, mở khóa đủ bộ 5 huy hiệu sinh vật biển và hoàn tất học phần Tin học đại cương!
