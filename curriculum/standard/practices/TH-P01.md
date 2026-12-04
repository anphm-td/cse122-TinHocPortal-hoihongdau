---
id: TH-P01
chapterId: ch1
lessonId: ch1-08
title: "Xây dựng bộ Slide bảo vệ dự án với Slide Master"
software: "PowerPoint"
status: published
estimatedMinutes: 45
difficulty: "Trung bình"
relatedLessons: ["ch1-08"]
type: practice
---

# Thực hành TH-P01: Xây dựng bộ Slide bảo vệ dự án với Slide Master

⏱️ **Thời lượng:** 45 phút | 🛠️ **Công cụ:** PowerPoint | 🔗 **Bài học liên quan:** Bài 08

---

## Bối cảnh ứng dụng thực tế

Để tổng kết nội dung Chương 1, nhóm sinh viên học phần CSE122 cần trình bày trước Hội đồng Khoa Công nghệ Thông tin đề tài **"Hệ thống Chuyển đổi số Học vụ Khoa CNTT"**. Nhiệm vụ của bạn là thiết kế bộ Slide **8 trang chuẩn khung hình 16:9**, quản trị nhận diện đồng bộ từ gốc bằng **Slide Master** (tông xanh học thuật `#0F172A` / `#1E3A5F` kết hợp `#0284C7` và `#38BDF8`), cô đọng thông tin theo quy tắc `1 – 6 – 6`, nhúng biểu đồ phân tích từ bài thực hành Excel (`TH-E02`) và áp dụng chuyển cảnh **Morph** mượt mà.

---

## Mục tiêu thực hành

1. Thiết lập bộ khung giao diện gốc trong **Slide Master**: bảng màu học thuật, bộ phông chữ không chân hiện đại, huy hiệu nhận diện góc trang, chân trang và đánh số trang tự động (ẩn trên trang bìa).
2. Tổ chức kịch bản thuyết trình **8 trang chiếu** mạch lạc, áp dụng quy tắc tinh gọn `1 – 6 – 6`, thẻ chỉ số lớn (*Big Number Cards*) và sơ đồ **SmartArt**.
3. Đưa biểu đồ phân tích từ **Excel (`TH-E02`)** sang PowerPoint rõ nét, đồng bộ tông màu nền tối – chữ sáng độ tương phản cao.
4. Ứng dụng hiệu ứng chuyển trang **Morph**, soạn ghi chú diễn giả (**Speaker Notes**) cho **Presenter View** và bật chế độ nhúng phông chữ (**Embed fonts**).

---

## Dữ liệu & Chuẩn bị đầu vào

Dưới đây là đề cương kịch bản thô của **8 trang Slide** bảo vệ dự án (tinh lọc thành từ khóa gọn trên mặt Slide và đưa phần diễn giải chi tiết xuống ô **Notes** bên dưới mỗi trang):

```text
[SLIDE 1 - TRANG BÌA (Layout: Title Slide)]
Tên dự án: HỆ THỐNG CHUYỂN ĐỔI SỐ HỌC VỤ KHOA CNTT
Phụ đề: Báo cáo Tổng kết Chương 1 • Học phần CSE122 Tin học đại cương
Báo cáo viên: [Họ và tên sinh viên - MSSV] | Tháng 11/2026

[SLIDE 2 - BỐI CẢNH & TẦM QUAN TRỌNG (Layout: 3 Thẻ chỉ số lớn)]
Tiêu đề: Vì sao số hóa quy trình học vụ là yêu cầu cấp thiết?
3 con số nổi bật (Big Numbers):
- 65% Thời gian hành chính được tiết kiệm khi tự động hóa biểu mẫu & trộn thư.
- > 95% Độ chính xác dữ liệu điểm số nhờ công thức kiểm tra tự động trên Excel.
- 24/7 Khả năng tra cứu tài liệu và báo cáo học tập trực tuyến cho sinh viên.

[SLIDE 3 - QUY TRÌNH TRIỂN KHAI 4 BƯỚC (Layout: Sơ đồ SmartArt ngang)]
Tiêu đề: Quy trình số hóa hồ sơ từ thu thập đến xuất bản báo cáo
Bước 1: Thu thập dữ liệu (Khảo sát 16 đợt dữ liệu tại 5 đơn vị/chi nhánh)
Bước 2: Chuẩn hóa văn bản (Đồng bộ biểu mẫu, mục lục & trộn thư trên Word)
Bước 3: Phân tích số liệu (Xử lý VLOOKUP & tổng hợp Pivot Table trên Excel)
Bước 4: Trình bày & Báo cáo (Trực quan hóa chỉ số trên PowerPoint & PDF)

[SLIDE 4 - KIẾN TRÚC 3 TẦNG HỆ THỐNG (Trang gốc chuẩn bị cho hiệu ứng Morph)]
Tiêu đề: Cấu trúc 3 phân hệ của Hệ thống Chuyển đổi số Học vụ
Vẽ sơ đồ xếp chồng gồm 3 dải màu:
- Phân hệ 1 – Quản lý Văn bản & Biểu mẫu: Chuẩn hóa NĐ 30/2020, Mục lục tự động, Mail Merge
- Phân hệ 2 – Phân tích Dữ liệu Học vụ: Bảng điểm tự động, VLOOKUP, Pivot Table
- Phân hệ 3 – Báo cáo & Trực quan hóa: Biểu đồ Combo, Dashboard chỉ số, Slide thuyết trình

[SLIDE 5 - TIÊU ĐIỂM PHÂN HỆ PHÂN TÍCH DỮ LIỆU (Nhân bản từ Slide 4 + Bật Morph)]
Tiêu đề: Tiêu điểm Phân hệ 2: Tự động hóa tổng hợp & cảnh báo sớm
(Phóng to dải Phân hệ 2 của Slide 4, thu nhỏ và làm mờ nhẹ 2 dải còn lại, bổ sung hộp thông số: Tự động lọc 100% ca điểm liệt, đối chiếu 5 chi nhánh/đơn vị, xuất báo cáo tổng hợp trong 30 giây).

[SLIDE 6 - KẾT QUẢ PHÂN TÍCH TỪ 5 CHI NHÁNH / ĐƠN VỊ (Layout: Biểu đồ trực quan)]
Tiêu đề: Kết quả phân tích doanh số & hiệu suất từ bài thực hành TH-E02
Chèn Biểu đồ cột/kết hợp (từ bài Thực hành TH-E02 hoặc nhập số liệu tóm tắt 5 chi nhánh: HN, HCM, DN, CT, HP) + 2 nhận xét cốt lõi bên cạnh.

[SLIDE 7 - LỘ TRÌNH MỞ RỘNG & ĐỀ XUẤT (Layout: Two Content - So sánh 2 cột)]
Tiêu đề: Kế hoạch Giai đoạn 2: Mở rộng hạ tầng & đào tạo
Cột trái (Hạ tầng kỹ thuật): Chuẩn hóa kho lưu trữ đám mây phân quyền; Tự động hóa sao lưu định kỳ theo quy tắc 3-2-1.
Cột phải (Đào tạo & Quy trình): Ban hành bộ mẫu chuẩn cho sinh viên CSE122; Tổ chức tập huấn kỹ năng phân tích dữ liệu định kỳ.

[SLIDE 8 - TỔNG KẾT & HỎI ĐÁP Q&A (Layout: Kết thúc trang trọng)]
Tiêu đề lớn: TRÂN TRỌNG CẢM ƠN HỘI ĐỒNG ĐÁNH GIÁ!
Thông điệp kết: "Chuẩn hóa dữ liệu hôm nay — Làm chủ công nghệ số ngày mai"
Thông tin liên hệ: Khoa Công nghệ Thông tin • Email: [Email sinh viên] • Mời Hội đồng đặt câu hỏi (Q&A)
```

---

## Hướng dẫn thực hiện từng bước

### Bước 1: Thiết lập Khung `16:9` & Xây dựng Bộ nhận diện trong `Slide Master`
1. Mở **Microsoft PowerPoint** → tạo *Blank Presentation* → kiểm tra `Design → Slide Size → Widescreen (16:9)`.
2. Chuyển sang thẻ **View** → nhóm **Master Views** → nhấn **`Slide Master`**:
   - Cuộn thanh danh sách bên trái **lên trên cùng** và chọn **trang Slide Master lớn nhất số 1**.
   - **Thiết lập nền tối học thuật:** Nhấn `Background Styles → Format Background...` → chọn *Gradient fill* chuyển nhẹ từ `#0F172A` sang `#1E3A5F` → đổi màu Tiêu đề sang `#38BDF8` (**Bold**, `32 pt`) và Nội dung sang `#F8FAFC` (`22 pt`).
   - **Bộ phông chữ đồng bộ:** Nhấn **Fonts** → *Customize Fonts...* → chọn **`Segoe UI`** (hoặc `Arial` / `Calibri`) cho cả *Heading* và *Body* → lưu tên `CSE122_Academic`.
   - **Huy hiệu góc trang & Chân trang:** Dùng `Insert → Shapes → Rounded Rectangle` đặt ở góc trên phải trang Master gốc, tô màu `#0284C7`, chữ trắng đậm `11 pt`: **`CSE122 • KHOA CNTT`**. Đặt ô số trang `<#>` góc dưới phải (`#94A3B8`, `12 pt`) và Footer ghi `Dự án Chuyển đổi số Học vụ • CSE122`.
3. Chọn bố cục con **`Title Slide Layout`** → tích chọn **`Hide Background Graphics`** để Trang bìa không lặp huy hiệu góc nhỏ.
4. Nhấn **`Close Master View`** để thoát ra màn hình soạn thảo chính, sau đó vào `Insert → Header & Footer` → tích **Slide number**, **Footer** và **`Don't show on title slide`** → **`Apply to All`**.

> [!WARNING]
> Đảm bảo thẻ `Slide Master` đã đóng trước khi gõ nội dung Slide 1. Nếu nhập chữ thuyết trình ngay trong `Slide Master`, nội dung đó sẽ bị khóa cứng làm nền lặp lại trên mọi trang chiếu.

### Bước 2: Thiết kế Nội dung Trực quan cho các Slide 1, 2, 3, 7, 8
1. **Slide 1 (Trang bìa):** Tên dự án cỡ `44 pt` **In đậm**, thêm đường nhấn ngang màu `#0284C7` dày `3 pt` tách biệt phần tên sinh viên và MSSV.
2. **Slide 2 (3 Thẻ chỉ số lớn — *Big Number Cards*):** Vẽ 3 hình chữ nhật bo góc bằng nhau xếp ngang (`Shape Format → Align Middle` và `Distribute Horizontally`), tô nền `#1E3A5F` viền `#0284C7`. Hiển thị **`65%`**, **`> 95%`**, **`24/7`** cỡ `48 pt` màu `#38BDF8`, phía dưới là mô tả ngắn 6–8 từ cỡ `18 pt`.
3. **Slide 3 (Quy trình 4 bước bằng `SmartArt`):** Nhập 4 bước → chuột phải **`Convert to SmartArt`** → chọn *Chevron Process* hoặc *Basic Process*, chỉnh tông màu xanh đồng bộ.
4. **Slide 7 (`Two Content`) & Slide 8 (Kết thúc & Q&A):** Giữ ít nhất `35%` khoảng trắng (*White Space*), không dùng cỡ chữ nhỏ hơn `18 pt`.

### Bước 3: Tạo Hiệu ứng Chuyển cảnh `Morph` (Slide 4 → Slide 5) & Nhúng Biểu đồ (Slide 6)
1. **Hiệu ứng `Morph` giữa Slide 4 và Slide 5:**
   - Tại **Slide 4**, vẽ 3 thanh ngang xếp chồng đại diện 3 phân hệ (`#38BDF8`, `#0284C7`, `#1E3A5F`).
   - Nhấp chuột phải vào **Slide 4** → **`Duplicate Slide`** (`Ctrl + D`) tạo **Slide 5**.
   - Tại **Slide 5**: sửa tiêu đề thành *Tiêu điểm Phân hệ 2*; thu nhỏ và làm mờ nhẹ 2 thanh còn lại, **phóng to thanh Phân hệ 2** ra trung tâm kèm khung thông số nổi bật.
   - Tại **Slide 5**, vào **Transitions** → chọn **`Morph`** (*Duration: `1.25s`*). Nhấn `Shift + F5` từ Slide 4 để kiểm tra hiệu ứng.
2. **Nhúng Biểu đồ từ `TH-E02` vào Slide 6:**
   - Copy biểu đồ từ tệp Excel `TH-E02` (hoặc tạo mới qua `Insert → Chart → Column` với số liệu 5 chi nhánh).
   - Đổi màu nhãn trục và *Data Labels* sang trắng `#F8FAFC` để tương phản rõ trên nền tối, kèm 2 dòng nhận xét cốt lõi bên phải.

> [!TIP]
> Với các trang còn lại (Slide 1→4 và 6→8), áp dụng thống nhất một hiệu ứng nhẹ là **`Fade`** (`Duration: 0.5s`) để giữ phong cách trang nhã, chuyên nghiệp.

### Bước 4: Soạn Ghi chú Diễn giả (`Speaker Notes`) & Nhúng Phông chữ
1. Nhấn nút **`Notes`** ở đáy màn hình, viết lời dẫn thuyết trình chi tiết (2–3 câu/trang) cho tối thiểu **4 trang chiếu**. Thử nhấn **`Alt + F5`** xem giao diện **Presenter View**.
2. Vào **`File → Options → Save`** → tích **`Embed fonts in the file`** (chọn *Embed only the characters used in the presentation*) → **OK** và nhấn `Ctrl + S`.

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

- **Tên tệp nộp:** `CSE122_C1_TH-P01_MSSV_HoTen.pptx`

| STT | Hạng mục đánh giá nghiệm thu | Yêu cầu kỹ thuật kiểm tra (kiểm tra cả `View → Slide Master`) | Điểm tối đa |
| :---: | :--- | :--- | :---: |
| **1** | Quản trị gốc bằng `Slide Master` | Thiết lập đúng huy hiệu, màu nền, bộ Font và số trang từ Slide Master tổng; Trang bìa ẩn huy hiệu & số trang | **3.0 điểm** |
| **2** | Tư duy thị giác & Quy tắc `1–6–6` | Đủ 8 trang khổ `16:9`, cô đọng từ khóa, cỡ chữ nội dung `>= 18 pt`, tương phản Nền – Chữ rõ nét | **2.5 điểm** |
| **3** | Trực quan hóa dữ liệu (`Cards`, `SmartArt`, `Chart`) | Có đủ 3 thẻ chỉ số căn thẳng hàng (Slide 2), SmartArt (Slide 3) và Biểu đồ chữ sáng rõ nét (Slide 6) | **2.5 điểm** |
| **4** | Hiệu ứng `Morph`, `Speaker Notes` & `Embed Fonts` | Chuyển động `Morph` từ Slide 4 sang Slide 5 mượt mà; có ghi chú ở ô `Notes` và đã bật nhúng Font | **2.0 điểm** |
| **Tổng** | **Điểm hoàn thành TH-P01** | **Đạt yêu cầu từ 8.0/10 điểm** | **10.0 điểm** |

---

## Thử thách nâng cao

1. **Menu điều hướng tương tác bằng `Slide Zoom`:** Dùng `Insert → Zoom → Slide Zoom` tạo 1 trang tổng quan chứa hình thu nhỏ Slide 3, Slide 4, Slide 6 để nhấp nhảy thẳng tới từng phần khi Hội đồng đặt câu hỏi.
2. **Xuất video trình bày Full HD:** Vào `File → Export → Create a Video → Full HD (1080p)` xuất bản giới thiệu tự động 40 giây làm hồ sơ năng lực học tập (*Portfolio*).
