# GIÁO ÁN & NỘI DUNG BÀI GIẢNG CHƯƠNG 2 – TIN HỌC ĐẠI CƯƠNG (CSE122)

- **Hệ thống:** TinHocPortal – Chủ đề *Khám phá 5 Tầng Đại Dương*
- **Chương 2:** Tin học văn phòng (Microsoft Word, Excel & PowerPoint)
- **Tầng đại dương:** 🌊 **Tầng Chạng Vạng (Twilight Zone: `200m – 1.000m`)**
- **Trùm cuối tầng:** 🦑 **Mực Khổng Lồ (Giant Squid)** — *nhiều xúc tu linh hoạt tượng trưng cho việc làm chủ đồng thời 3 phần mềm văn phòng*
- **Tổng thời lượng:** 6 bài giảng + 3 bài thực hành mô phỏng phần mềm + 1 Trận Đấu Boss (20 câu, `> 40%` qua Chương 3)

---

## BÀI 1 (`C2-B1` • `200m – 330m` • 15 phút)
### Microsoft Word cơ bản: Định dạng văn bản, Đoạn văn & Mục lục tự động

#### 1. Mục tiêu bài học
- Định dạng chuẩn báo cáo đại học: Font (`Times New Roman` / `Arial`), cỡ chữ `13pt`, giãn dòng `1.5`, căn đều hai bên (`Justify`).
- Sử dụng **Styles (`Heading 1`, `Heading 2`)** để tạo **Mục lục tự động (Table of Contents)** thay vì gõ tay.

#### 2. Nội dung lý thuyết trọng tâm
1. **Quy chuẩn trình bày báo cáo đại học:**
   - Khổ giấy `A4`, lề chuẩn: Trái `3 cm`, Phải `2 cm`, Trên `2 cm`, Dưới `2 cm`.
   - Không dùng phím `Space` liên tiếp để căn lề hoặc phím `Enter` nhiều lần để sang trang mới → dùng **Page Break (`Ctrl + Enter`)**.
2. **Tại sao phải dùng Styles (`Heading 1/2/3`)?**
   - Chỉ cần gắn `Heading 1` cho tên chương, `Heading 2` cho tên mục → vào **References → Table of Contents** để sinh mục lục tự động có sẵn số trang; khi sửa nội dung chỉ cần bấm **Update Table**.

#### 3. Kịch bản minh họa trực quan (Menu & Phím tắt)
- `Ctrl + B / I / U`: In đậm / In nghiêng / Gạch chân.
- `Ctrl + E / J / L / R`: Căn giữa / Căn đều hai bên / Căn trái / Căn phải.
- `Ctrl + Enter`: Ngắt sang trang mới sạch sẽ.
- **Vòng sóng Sonar:** Phóng sáng tab **References → Table of Contents**.

#### 4. Lỗi hay gặp & Mẹo nhớ
- **Lỗi hay gặp:** Gõ mục lục bằng cách bấm dấu chấm `........` thủ công → khi thêm ảnh làm nhảy trang là lệch toàn bộ số trang!

---

## BÀI 2 (`C2-B2` • `330m – 480m` • 15 phút)
### Microsoft Word nâng cao: Bảng biểu, Header/Footer & Trộn thư (Mail Merge)

#### 1. Mục tiêu bài học
- Chèn và căn chỉnh bảng biểu chuyên nghiệp, lặp dòng tiêu đề bảng khi sang trang.
- Đánh số trang (`Page Number`) đúng vị trí trong Header/Footer.
- Thực hiện quy trình **Trộn thư (Mail Merge)** tạo hàng chục giấy mời/chứng nhận tự động từ danh sách Excel.

#### 2. Nội dung lý thuyết trọng tâm
- **Quy trình 4 bước Mail Merge chuẩn (gắn trực tiếp bài thực hành `TH-W02`):**
  1. Mở tab **Mailings → Start Mail Merge** (chọn loại Letters).
  2. Chọn **Select Recipients → Use an Existing List** để nạp file Excel (`DanhSach_SV.xlsx`).
  3. Chèn trường trộn bằng **Insert Merge Field** (`«Ho_va_Ten»`, `«Ma_Lop»`).
  4. Bấm **Preview Results** để kiểm tra dữ liệu từng thư trước khi bấm **Finish & Merge** xuất hàng loạt!

#### 3. Lỗi hay gặp & Mẹo nhớ
- **Lỗi hay gặp:** Bấm thẳng `Finish & Merge` mà quên kiểm tra bằng `Preview Results`, dẫn tới in ra hàng loạt thư bị sai cột hoặc lỗi định dạng ngày.

---

## BÀI 3 (`C2-B3` • `480m – 620m` • 15 phút)
### Microsoft Excel cơ bản: Địa chỉ ô, Công thức & Các hàm thống kê

#### 1. Mục tiêu bài học
- Phân biệt **Địa chỉ tương đối (`A1`)**, **Địa chỉ tuyệt đối (`$A$1`)** và **Địa chỉ hỗn hợp (`$A1`, `A$1`)**.
- Sử dụng thành thạo 5 hàm nền tảng: `SUM`, `AVERAGE`, `COUNT`, `MAX`, `MIN`.

#### 2. Nội dung lý thuyết trọng tâm
| Hàm Excel | Công dụng | Ví dụ mẫu |
| :--- | :--- | :--- |
| `=SUM(vùng)` | Tính tổng các số trong vùng | `=SUM(B2:B10)` |
| `=AVERAGE(vùng)` | Tính trung bình cộng | `=AVERAGE(B2:B10)` |
| `=COUNT(vùng)` | Đếm số ô chứa **dữ liệu số** | `=COUNT(B2:B10)` |
| `=MAX(vùng)` / `=MIN(vùng)` | Tìm giá trị lớn nhất / nhỏ nhất | `=MAX(B2:B10)` |

- **Bí quyết cố định ô (`F4`):** Khi nhân cả cột với 1 ô tỷ giá cố định ở `E1`, phải viết `$E$1` (nhấn phím `F4`) để khi kéo công thức xuống không bị trượt sang `E2, E3`.

#### 3. Lỗi hay gặp & Mẹo nhớ
- **Lỗi hay gặp:** Quên dấu `=` ở đầu công thức; quên cố định vùng tham chiếu khiến lỗi `#VALUE!` hoặc kết quả bằng `0`.

---

## BÀI 4 (`C2-B4` • `620m – 760m` • 15 phút)
### Microsoft Excel nâng cao: Hàm điều kiện `IF`, Tra cứu `VLOOKUP` & Lọc dữ liệu

#### 1. Mục tiêu bài học
- Viết được hàm rẽ nhánh `IF` để xếp loại học lực (`Đạt` / `Chưa đạt`).
- Dùng hàm `VLOOKUP` tra cứu tên môn học, đơn giá từ bảng phụ.
- Biết sắp xếp (Sort) và lọc bảng (Filter) nhanh.

#### 2. Nội dung lý thuyết trọng tâm
1. **Cú pháp hàm `IF`:**
   - `=IF(Điều_kiện, Giá_trị_nếu_Đúng, Giá_trị_nếu_Sai)`
   - Ví dụ: `=IF(D2>=4, "Đạt", "Học lại")`
2. **Cú pháp hàm `VLOOKUP`:**
   - `=VLOOKUP(Giá_trị_tìm, Bảng_tra_cứu_cố_định, Số_cột_trả_về, 0)`
   - Ví dụ: `=VLOOKUP(A2, $F$2:$G$6, 2, 0)` *(tham số cuối `0` hoặc `FALSE` là tìm kiếm chính xác tuyệt đối)*.

#### 3. Minh họa thao tác trực quan
- `Ctrl + Shift + L`: Bật/tắt nhanh bộ lọc **Filter** cho bảng dữ liệu.
- `F4`: Chuyển nhanh `F2:G6` thành `$F$2:$G$6`.

---

## BÀI 5 (`C2-B5` • `760m – 880m` • 12 phút)
### Trực quan hóa dữ liệu bằng Biểu đồ Excel (Charts)

#### 1. Mục tiêu bài học
- Chọn đúng loại biểu đồ phù hợp với từng loại dữ liệu (`Column`, `Line`, `Pie`).
- Tạo, đặt tiêu đề và thêm nhãn số liệu (`Data Labels`) cho biểu đồ doanh số (`TH-E03`).

#### 2. Nội dung lý thuyết trọng tâm
- **Biểu đồ Cột (`Column/Bar`):** So sánh giá trị giữa các danh mục (VD: điểm trung bình các lớp).
- **Biểu đồ Đường (`Line`):** Thể hiện xu hướng tăng/giảm theo thời gian (VD: doanh số 12 tháng).
- **Biểu đồ Tròn (`Pie`):** Thể hiện tỷ trọng `%` trong tổng thể 100% (chỉ nên dùng khi có ≤ 5–6 nhóm).
- **Quy trình tạo nhanh:** Bôi đen vùng dữ liệu (kèm tiêu đề) → **Insert → Charts** → chọn loại biểu đồ → bấm dấu `+` bên cạnh biểu đồ để bật **Chart Title** & **Data Labels**.

---

## BÀI 6 (`C2-B6` • `880m – 1.000m` • 12 phút)
### Microsoft PowerPoint: Thiết kế Slide chuyên nghiệp & Chuẩn bị Đấu Boss Chương 2

#### 1. Mục tiêu bài học
- Áp dụng nguyên tắc thiết kế slide gọn gàng (**Quy tắc 6x6**, độ tương phản chữ/nền, dùng **Slide Master**).
- Phân biệt **Transitions** (hiệu ứng chuyển slide) và **Animations** (hiệu ứng cho từng đối tượng trên slide).

#### 2. Nội dung lý thuyết trọng tâm
- **3 lỗi "chết người" khi làm slide sinh viên:** Chép nguyên đoạn văn dài lên slide; dùng quá 4 màu/font chữ loè loẹt; lạm dụng hiệu ứng chữ bay xoay gây chóng mặt.
- **Phím tắt trình chiếu vàng:**
  - `F5`: Trình chiếu từ Slide đầu tiên.
  - `Shift + F5`: Trình chiếu từ Slide hiện tại.
  - `Esc`: Thoát chế độ trình chiếu.
  - `Ctrl + M`: Thêm nhanh một Slide mới.

#### 3. Tổng kết Chương 2 & Thể lệ Đấu Boss
- **Trùm cuối:** 🦑 **Mực Khổng Lồ (Giant Squid)** — Tầng Chạng Vạng (`200m – 1.000m`).
- **Hình thức:** 20 câu trắc nghiệm tổng hợp Word, Excel, PowerPoint; đạt **> 40%** (`≥ 9/20` câu) để mở khóa **Chương 3 – Tầng Nửa Đêm** (thang 4 bậc: *Xuất sắc, Hoàn hảo, Tốt, Hoàn thành*).
