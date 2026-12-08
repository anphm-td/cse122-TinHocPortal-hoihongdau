---
id: TH-NET04
chapterId: ch3
lessonId: ch3-07
title: "Giao tiếp Email chuẩn BLUF, Điều phối họp trực tuyến và Vận hành không gian số"
software: "Gmail / Outlook, Google Calendar / Teams, Trello / Microsoft Planner, Google Forms & Sheets"
status: published
estimatedMinutes: 40
difficulty: "Trung bình"
relatedLessons: ["ch3-06", "ch3-07"]
type: practice
---

# Thực hành TH-NET04: Giao tiếp Email chuẩn BLUF, Điều phối họp trực tuyến và Vận hành không gian số

**Thời lượng:** 40 phút | **Công cụ:** Gmail / Outlook, Google Calendar / Microsoft Teams, Trello / Planner, Google Forms & Sheets | **Bài học liên quan:** [Bài 06](../lessons/ch3-06-dich-vu-dam-may-va-cong-tac-truc-tuyen.md), [Bài 07](../lessons/ch3-07-giao-tiep-va-van-hanh-cong-so-so.md)

---

## Bối cảnh ứng dụng thực tế

Bạn đang đóng vai **Trợ lý Điều phối Dự án** cho sự kiện *Ngày hội Định hướng Nghề nghiệp CNTT 2026* quy mô 150 sinh viên và 25 doanh nghiệp khách mời. Trưởng dự án (anh Trần Quốc Minh) giao cho bạn 3 nhiệm vụ vận hành gấp trong tuần chuẩn bị cuối cùng:

1. Xử lý liên lạc qua Email: gửi email đề xuất điều chỉnh ngân sách in ấn lên Trưởng dự án (có `CC` Kế toán) theo đúng chuẩn **BLUF**, đồng thời gửi thư mời đồng loạt tới 25 đại diện doanh nghiệp mà **tuyệt đối không làm lộ địa chỉ email của nhau** (`BCC`), kèm thiết lập bộ lọc tự động (`Rules/Filters`) và mẫu phản hồi vắng mặt (`Out-of-Office`).
2. Tổ chức buổi họp rà soát trực tuyến kéo dài 30 phút: lập **Agenda** gửi trước buổi họp, kiểm soát an toàn chia sẻ 1 cửa sổ (`Single-Window Screen Share`), và xuất **Biên bản họp (`MoM`) kèm bảng `Action Items`** (có nhật ký kiểm chứng chéo nếu sử dụng AI tóm tắt).
3. Số hóa quy trình theo dõi công việc và thu thập đăng ký: dựng bảng **Kanban 3 cột (`To Do` – `Doing` – `Done`)** kèm luồng **Forms-to-Sheet** chuẩn hóa dữ liệu đầu vào trên không gian dùng chung.

---

## Mục tiêu thực hành

Sau khi hoàn thành bài thực hành này, người học có thể:

1. Soạn thảo đúng chuẩn **2 email công việc theo khung BLUF** với quy ước tiêu đề, phân vai `To / CC / BCC` an toàn, chữ ký chuyên nghiệp, `Rules/Filters`, `Schedule Send` và `Out-of-Office`.
2. Xây dựng trọn bộ **Agenda cuộc họp 30 phút**, áp dụng quy trình chia sẻ màn hình 1 cửa sổ an toàn và lập **Biên bản họp (`MoM`) có bảng `Action Items`** gán đúng một người phụ trách cho mỗi đầu việc.
3. Thiết lập và vận hành **bảng Kanban 3 cột** (có giới hạn WIP, người phụ trách, hạn chót) kết hợp **luồng Forms-to-Sheet** có ràng buộc kiểm tra dữ liệu và tách riêng sheet dữ liệu thô (`Raw_Responses`) với sheet xử lý.
4. Thực hành đối chiếu nguồn gốc khi dùng AI hỗ trợ tóm tắt ghi chép họp, phát hiện và sửa sai lệch về thời hạn hoặc người phụ trách.

---

## Dữ liệu & Chuẩn bị đầu vào

### 1. Ghi chú thô từ buổi họp rà soát nhanh (dùng cho Bước 2)
```text
Cuộc họp rà soát Ngày hội Nghề nghiệp CNTT 2026 (Thứ Ba 12/05, 14:00 - 14:30, Google Meet)
Thành phần: Anh Minh (Trưởng dự án), Lan (Truyền thông), Hùng (Hậu cần), Bạn (Điều phối).
Vắng mặt: Chị Hoa (Kế toán - bận họp ngân sách).

Nội dung trao đổi:
- Anh Minh chốt mở thêm 30 ghế sinh viên, tổng quy mô nâng từ 120 lên 150 người.
- Hùng báo nhà in đòi thêm 1.500.000 VNĐ do in thêm 30 bộ tài liệu và nâng giấy bìa C300;
  anh Minh yêu cầu gửi email đề xuất chính thức để duyệt và CC chị Hoa trước 16:00 thứ Tư 13/05.
- Lan nhận viết bài đăng thông báo và hoàn thiện poster trước 17:00 thứ Năm 14/05 (ban đầu Lan
  định nộp tối thứ Sáu 15/05 nhưng anh Minh đề nghị đẩy lên thứ Năm để kịp mở đơn đăng ký).
- Hùng chịu trách nhiệm đặt hội trường B201 và kiểm tra micro, máy chiếu trước 10:00 thứ Sáu 15/05.
- Bạn tạo Form đăng ký sinh viên nối sang Google Sheets trước 12:00 thứ Tư 13/05 và gửi thư mời
  cho 25 doanh nghiệp (nhớ dùng BCC) trước 09:00 thứ Năm 14/05.
- Vướng mắc mở: Chưa chốt danh sách 2 diễn giả khách mời từ Công ty Alpha (chờ phản hồi trước 16/05).
```

### 2. Mẫu Hồ sơ Thực hành (`CSE122_TH-NET04_<MSSV>_<HoTenKhongDau>.md` hoặc `.docx` xuất `.pdf`)
Khởi tạo tệp báo cáo gồm đủ 3 phần tương ứng với 3 bước hướng dẫn bên dưới, chèn đầy đủ ảnh chụp màn hình minh chứng rõ nét.

---

## Hướng dẫn thực hiện từng bước

```mermaid
flowchart LR
    B1["Bước 1 (15 phút): Soạn 2 Email BLUF\n+ CC/BCC + Filter/OOO"] --> B2["Bước 2 (12 phút): Lập Agenda\n+ MoM Action Items & Kiểm chứng AI"]
    B2 --> B3["Bước 3 (13 phút): Dựng Kanban 3 cột\n+ Luồng Forms-to-Sheet"]
```

### Bước 1: Soạn 2 Email công việc chuẩn BLUF & Cấu hình vận hành hộp thư (15 phút)

1. **Email 1 — Đề xuất phê duyệt ngân sách (Chuẩn BLUF + `To / CC`):**
   - **To:** `minh.tq@event-cse122.edu.vn` (Trưởng dự án — người ra quyết định).
   - **CC:** `hoa.nt@event-cse122.edu.vn` (Kế toán — cần nắm thông tin để chuẩn bị thanh toán).
   - **Tiêu đề:** Đặt đúng công thức `[Dự án] [Hành động] Nội dung - Hạn xử lý` (ví dụ: `[NgayHoiCNTT26] [Phê duyệt] Bổ sung 1.500.000 VNĐ in ấn tài liệu - Hạn 16:00 13/05`).
   - **Nội dung:** Áp dụng chặt chẽ khung **BLUF** (2–3 dòng đầu nêu thẳng yêu cầu duyệt bổ sung 1.500.000 VNĐ và thời hạn; 2–3 gạch đầu dòng nêu lý do tăng từ 120 lên 150 bộ + nâng giấy C300; mục `Next Steps` rõ ràng; kết thúc bằng **Chữ ký chuẩn** có Họ tên, Vai trò, MSSV, Email, SĐT).
   - **Ghi chú vận hành:** Nếu soạn xong lúc 22:45 tối, mô tả cách dùng **`Schedule Send`** hẹn gửi vào **08:15 sáng hôm sau**.

2. **Email 2 — Thư mời 25 đại diện doanh nghiệp (Phòng ngừa rò rỉ `BCC`):**
   - **To:** Địa chỉ email Ban tổ chức (`btc.ngayhoicntt@event-cse122.edu.vn`).
   - **CC:** `minh.tq@event-cse122.edu.vn` (Trưởng dự án).
   - **BCC:** Toàn bộ 25 địa chỉ email doanh nghiệp khách mời (ghi rõ 3 địa chỉ mẫu đại diện trong báo cáo).
   - **Nội dung:** Viết ngắn gọn theo BLUF nêu rõ thời gian, địa điểm, quyền lợi doanh nghiệp, đường dẫn xác nhận tham dự và thời hạn phản hồi.
   - **Giải thích phòng sự cố:** Viết 3–4 dòng giải thích vì sao **bắt buộc đặt danh sách khách mời vào `BCC`** (ngăn lộ dữ liệu cá nhân/đối tác và ngăn bão **`Reply All`**).

3. **Cấu hình tự động hóa hộp thư:**
   - Tạo **01 quy tắc lọc (`Filter/Rule`)** trên Gmail hoặc Outlook: tự động gắn nhãn `DuAn_NgayHoiCNTT26` cho mọi thư có tiêu đề chứa `[NgayHoiCNTT26]` (chụp ảnh màn hình cài đặt **`TH-NET04_Buoc1_EmailRule.png`**).
   - Soạn **01 mẫu thư `Out-of-Office` (OOO)** dài 5–6 dòng cho trường hợp bạn nghỉ thi 2 ngày, có đủ 3 yếu tố: thời gian vắng mặt, ngày quay lại, và tên + email người phụ trách thay thế (`Backup Contact`).

> [!WARNING]
> **Kiểm tra trước khi gửi thật:** Trong bài thực hành này, sinh viên **chỉ tạo bản nháp (`Draft`) hoặc chụp ảnh cấu hình**, không gửi thư spam tới địa chỉ email thật của người lạ. Kiểm tra kỹ không để sót địa chỉ đối tác trong ô `To/CC`.

---

### Bước 2: Lập Meeting Agenda, Kiểm soát chia sẻ màn hình & Xuất Biên bản họp MoM (12 phút)

1. **Soạn Lời mời họp có `Agenda` chuẩn (30 phút):**
   - Tạo sự kiện mẫu trên Google Calendar hoặc Outlook Calendar (mô tả cách dùng **`Scheduling Assistant / Find a Time`** để tránh trùng lịch 4 thành viên).
   - Trình bày khung `Agenda` gồm: Mục tiêu cuộc họp, 3 mục thảo luận phân bổ thời gian (`05 phút` – `15 phút` – `10 phút`) và liên kết tài liệu đọc trước (`Pre-read`).
2. **Checklist an toàn chia sẻ màn hình (`Single-Window Screen Share`):**
   - Liệt kê 4 thao tác bắt buộc bạn thực hiện trước khi bấm Share Screen trong buổi họp (bật `Do Not Disturb`, đóng tab/chat nhạy cảm, chỉ chọn chia sẻ đúng 1 `Window/Tab`, tắt mic khi không nói & kiểm tra hậu cảnh).
3. **Xuất Biên bản họp (`Minutes of Meeting - MoM`) kèm bảng `Action Items`:**
   - Từ đoạn *Ghi chú thô* ở phần Dữ liệu đầu vào, lập bảng `Action Items` chuẩn **4 cột**: `Hạng mục công việc | Người phụ trách duy nhất (Owner) | Hạn chót (Deadline) | Minh chứng bàn giao`, kèm mục **Quyết định đã chốt** và **Vấn đề mở (Open Issues)**.
4. **Kiểm chứng đầu ra AI (Source Verification Log):**
   - Giả sử một trợ lý AI tóm tắt đoạn ghi chú trên và ghi: *"Lan nộp poster trước tối thứ Sáu 15/05; quy mô sự kiện giữ nguyên 120 sinh viên; cả nhóm cùng đặt hội trường B201."*
   - Hãy chỉ ra chính xác **3 lỗi sai của AI** khi đối chiếu lại nguồn gốc và viết lại bản đã hiệu chỉnh chuẩn xác, kèm **1 mẫu Prompt theo khung CGSE** giúp AI tóm tắt hạn chế sai sót ngay từ đầu.

---

### Bước 3: Dựng bảng Kanban 3 cột & Thiết lập luồng Forms-to-Sheet (13 phút)

1. **Xây dựng bảng Kanban 3 cột (`To Do` – `Doing` – `Done`):**
   - Sử dụng **Trello** (miễn phí), **Microsoft Planner**, **Notion** hoặc bảng cấu trúc chuẩn trên Google Sheets để tạo bảng dự án `NgayHoiCNTT26_Kanban` gồm 3 cột: **`To Do`**, **`Doing` (giới hạn WIP <= 2 thẻ/người)** và **`Done`**.
   - Chuyển toàn bộ **5 đầu việc** từ Biên bản họp Bước 2 thành 5 thẻ công việc đầy đủ: tiêu đề mở đầu bằng động từ, gắn đúng **1 người phụ trách**, **ngày hạn chót**, và ít nhất **2 mục con (`Checklist`)** trong thẻ đang thực hiện. Chụp ảnh bảng Kanban lưu thành **`TH-NET04_Buoc3_Kanban.png`**.
2. **Thiết lập luồng `Forms to Sheet` tự động hóa đăng ký:**
   - Tạo **01 Google Form** (hoặc Microsoft Form) mang tên `DangKy_NgayHoiCNTT26_<MSSV>` gồm tối thiểu 5 trường:
     * Họ và tên (bắt buộc)
     * Mã số sinh viên (bắt buộc, thiết lập **Response Validation** theo độ dài/số)
     * Email sinh viên (bắt buộc, kiểm tra định dạng Email)
     * Khoa / Ngành học (dùng **Dropdown** gồm 4–5 lựa chọn cố định để tránh dữ liệu bẩn)
     * Khung giờ tham dự / Câu hỏi cho doanh nghiệp
   - Liên kết Form sang bảng tính đích (**Link to Sheets**), tự nhập thử **3 bản ghi mẫu** để xác nhận dữ liệu tự động đổ về có `Timestamp`.
   - Trong bảng tính kết quả, giữ nguyên tab **`Raw_Responses`** (không sửa đè) và tạo thêm tab **`TongHop_Clean`** dùng hàm `COUNTIF` hoặc `COUNTA` thống kê số lượng sinh viên đăng ký theo từng Khoa/Ngành.
   - Chia sẻ chế độ **chỉ xem (`Viewer`)** cho bản mẫu trình bày (hoặc giải thích quy tắc bảo vệ quyền truy cập bảng dữ liệu chứa thông tin cá nhân trên **Shared Drive / SharePoint** và cách kiểm tra **`Version History`**). Chụp ảnh minh chứng **`TH-NET04_Buoc3_FormsToSheet.png`**.

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

Nộp **01 tệp báo cáo hoàn chỉnh** đặt tên `CSE122_TH-NET04_<MSSV>_<HoTenKhongDau>.pdf` (kèm 3 ảnh chụp màn hình minh chứng rõ nét). Thang điểm đánh giá **10.0 điểm**:

| Hạng mục đánh giá | Yêu cầu chi tiết cần đạt | Điểm tối đa |
| :--- | :--- | :---: |
| **1. Hai Email công việc chuẩn BLUF & CC/BCC (Bước 1)** | Tiêu đề đúng chuẩn; kết luận và hạn xử lý ở ngay đầu thư; dùng đúng `To/CC` (Email 1) và `BCC` phòng rò rỉ (Email 2); có chữ ký chuẩn, ảnh Filter/Rule, ghi chú Schedule Send và mẫu OOO đủ 3 yếu tố. | **3.5 điểm** |
| **2. Meeting Agenda, Screen-share Safety & MoM (Bước 2)** | Có Agenda 30 phút rõ mục tiêu/phân bổ thời gian; Checklist 4 bước chia sẻ 1 cửa sổ; bảng MoM Action Items đủ 4 cột gắn 1 Owner duy nhất; bắt đúng 3 lỗi sai của AI và viết chuẩn Prompt CGSE. | **3.0 điểm** |
| **3. Bảng Kanban 3 cột (Bước 3A)** | Tạo đủ 3 cột `To Do / Doing / Done` với 5 thẻ từ MoM có động từ hành động, Owner, Deadline, Checklist và quy định giới hạn WIP kèm ảnh chụp. | **1.5 điểm** |
| **4. Luồng Forms-to-Sheet & Quản trị Workspace (Bước 3B)** | Biểu mẫu có Response Validation & Dropdown chống dữ liệu bẩn; đổ tự động tối thiểu 3 dòng vào Sheet; tách riêng `Raw_Responses` và `TongHop_Clean` có công thức thống kê; phân quyền & Version History đúng chuẩn. | **2.0 điểm** |
| **TỔNG CỘNG** | **Hoàn thành Bộ hồ sơ Vận hành Công sở Số** | **10.0 điểm** |

---

## Thử thách nâng cao

1. **Chuẩn hóa phản hồi theo luồng (`Thread Etiquette`):** Viết lại một tin nhắn chat chưa đạt (*"Anh ơi rảnh không em hỏi cái này xíu"*) thành 01 tin nhắn chuẩn **No Hello** trên Microsoft Teams/Slack có đủ ngữ cảnh, đường dẫn tài liệu và thời hạn phản hồi.
2. **Tự động hóa cảnh báo hạn chót:** Trên bảng tính `TongHop_Clean`, thiết lập **Conditional Formatting** tự động tô màu nổi bật những dòng đăng ký mới trong ngày hoặc dùng Google Forms Add-on / Power Automate mô tả kịch bản tự động gửi email xác nhận đăng ký thành công cho sinh viên.
