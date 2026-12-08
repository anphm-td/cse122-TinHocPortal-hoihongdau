---
id: TH-NET04
chapterId: ch3
lessonId: ch3-07
title: "Giao tiếp Email chuẩn BLUF, Điều phối họp trực tuyến và Vận hành không gian số"
oceanLayer: "TẦNG 3 • VỰC TỐI"
depth: "4.000m"
duration: "40 phút"
difficulty: "Trung bình"
relatedLessons: ["ch3-06", "ch3-07"]
type: "bai-thuc-hanh"
---

# Thực hành TH-NET04: Giao tiếp Email chuẩn BLUF, Điều phối họp trực tuyến và Vận hành không gian số

**Thời lượng:** 40 phút | **Độ sâu nhiệm vụ:** 4.000m | **Công cụ:** Gmail / Outlook, Google Calendar / Microsoft Teams, Trello / Planner, Google Forms & Sheets | **Bài học liên quan:** [Bài 06](../lessons/ch3-06-dich-vu-dam-may-va-cong-tac-truc-tuyen.md), [Bài 07](../lessons/ch3-07-giao-tiep-va-van-hanh-cong-so-so.md)

---

## Bối cảnh nhiệm vụ đại dương

Tại trạm liên lạc cuối cùng của **Tầng Vực Tối (`4.000m`)** — ngay trước cánh cổng đối đầu **Cá Cần Câu Vực Sâu** — bạn đảm nhận vai trò **Điều phối viên Công sở Số** cho chiến dịch *Ngày hội Định hướng Nghề nghiệp & Triển lãm Công nghệ 2026* quy mô 150 sinh viên và 25 doanh nghiệp đối tác. Giữa áp lực thông tin dày đặc như dòng hải lưu ngầm, Trưởng dự án (anh Trần Quốc Minh) giao cho bạn 3 nhiệm vụ chuẩn hóa giao tiếp và vận hành trong tuần nước rút:

1. Chuẩn hóa kênh điện tín Email: soạn email đề xuất bổ sung ngân sách in ấn lên Trưởng dự án (có `CC` Kế toán) theo khung **BLUF**, đồng thời gửi thư mời đồng loạt tới 25 đại diện doanh nghiệp sử dụng **`BCC`** để tuyệt đối không làm lộ địa chỉ đối tác, kết hợp thiết lập bộ lọc tự động (`Rules/Filters`) và mẫu phản hồi vắng mặt (`Out-of-Office`).
2. Điều phối buổi họp giao ban trực tuyến 30 phút: chuẩn bị **Agenda**, thiết lập quy trình chia sẻ 1 cửa sổ an toàn (`Single-Window Screen Share`), xuất **Biên bản họp (`MoM`) kèm bảng `Action Items`** và kiểm chứng chéo bản tóm tắt do AI tạo ra.
3. Dựng trung tâm điều hành số: thiết lập bảng **Kanban 3 cột (`To Do` – `Doing` – `Done`)** cùng luồng thu thập đăng ký tự động **Forms-to-Sheet** chuẩn hóa dữ liệu trên không gian lưu trữ dùng chung.

---

## Mục tiêu thực hành

Sau khi hoàn thành nhiệm vụ thực hành này, người học có năng lực:

1. Soạn thảo đúng chuẩn **2 email công việc theo khung BLUF** với quy ước tiêu đề, phân vai `To / CC / BCC` an toàn, chữ ký chuyên nghiệp, `Rules/Filters`, `Schedule Send` và `Out-of-Office`.
2. Xây dựng trọn bộ **Agenda cuộc họp 30 phút**, áp dụng quy trình chia sẻ màn hình 1 cửa sổ an toàn và lập **Biên bản họp (`MoM`) có bảng `Action Items`** gán đúng một người phụ trách cho từng đầu việc.
3. Thiết lập và vận hành **bảng Kanban 3 cột** (có giới hạn WIP, người phụ trách, hạn chót) kết hợp **luồng Forms-to-Sheet** có ràng buộc kiểm tra dữ liệu và tách riêng sheet dữ liệu thô (`Raw_Responses`) với sheet xử lý.
4. Đối chiếu nguồn gốc khi sử dụng AI hỗ trợ tóm tắt ghi chép họp để phát hiện và sửa kịp thời các sai lệch về số liệu, người phụ trách và thời hạn.

---

## Dữ liệu & Chuẩn bị đầu vào

### 1. Ghi chú thô từ buổi họp giao ban nhanh (dùng cho Bước 2)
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
Tạo tệp báo cáo gồm đủ 3 phần tương ứng với 3 bước hướng dẫn bên dưới, đính kèm đầy đủ ảnh chụp màn hình minh chứng rõ nét.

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
   - **CC:** `hoa.nt@event-cse122.edu.vn` (Kế toán — nắm thông tin dự trù thanh toán).
   - **Tiêu đề:** Đặt đúng công thức `[Dự án] [Hành động] Nội dung - Hạn xử lý` (ví dụ: `[NgayHoiCNTT26] [Phê duyệt] Bổ sung 1.500.000 VNĐ in ấn tài liệu - Hạn 16:00 13/05`).
   - **Nội dung:** Áp dụng khung **BLUF** (2–3 dòng đầu nêu thẳng yêu cầu phê duyệt 1.500.000 VNĐ và thời hạn; 2–3 gạch đầu dòng nêu lý do tăng quy mô lên 150 bộ + giấy C300; mục `Next Steps` rõ ràng; kết thúc bằng **Chữ ký chuẩn** gồm Họ tên, Vai trò, MSSV, Email, SĐT).
   - **Ghi chú vận hành:** Nếu hoàn thiện thư lúc 22:45 tối, trình bày cách dùng **`Schedule Send`** hẹn gửi vào **08:15 sáng hôm sau**.

2. **Email 2 — Thư mời 25 đại diện doanh nghiệp (Phòng ngừa rò rỉ `BCC`):**
   - **To:** Địa chỉ email Ban tổ chức (`btc.ngayhoicntt@event-cse122.edu.vn`).
   - **CC:** `minh.tq@event-cse122.edu.vn` (Trưởng dự án).
   - **BCC:** Toàn bộ 25 địa chỉ email doanh nghiệp khách mời (ghi rõ 3 địa chỉ mẫu đại diện trong báo cáo).
   - **Nội dung:** Viết gọn gàng theo BLUF nêu thời gian, địa điểm, quyền lợi tham dự, liên kết xác nhận và hạn phản hồi.
   - **Giải thích phòng sự cố:** Trình bày ngắn gọn 3–4 dòng vì sao **bắt buộc đặt danh sách khách mời vào `BCC`** (bảo vệ thông tin đối tác và ngăn thảm họa **`Reply All`**).

3. **Cấu hình tự động hóa hộp thư:**
   - Tạo **01 quy tắc lọc (`Filter/Rule`)** trên Gmail hoặc Outlook: tự động gắn nhãn `DuAn_NgayHoiCNTT26` cho mọi thư có tiêu đề chứa `[NgayHoiCNTT26]` (chụp ảnh màn hình cài đặt **`TH-NET04_Buoc1_EmailRule.png`**).
   - Soạn **01 mẫu thư `Out-of-Office` (OOO)** dài 5–6 dòng cho kịch bản nghỉ thi 2 ngày, đầy đủ 3 yếu tố: thời gian vắng mặt, ngày quay lại và thông tin người phụ trách thay thế (`Backup Contact`).

> [!WARNING]
> **Kiểm tra an toàn trước khi bấm nút:** Trong nhiệm vụ thực hành này, sinh viên **chỉ soạn ở chế độ bản nháp (`Draft`) hoặc chụp ảnh cấu hình**, không gửi thư hàng loạt tới địa chỉ thật bên ngoài. Luôn rà lại ô `To/CC/BCC` hai lần trước khi phát hành bất kỳ email nào.

---

### Bước 2: Lập Meeting Agenda, Kiểm soát chia sẻ màn hình & Xuất Biên bản họp MoM (12 phút)

1. **Soạn Lời mời họp có `Agenda` chuẩn (30 phút):**
   - Tạo sự kiện mẫu trên Google Calendar hoặc Outlook Calendar (nêu rõ thao tác dùng **`Scheduling Assistant / Find a Time`** để chọn khung giờ trống chung cho 4 thành viên).
   - Thiết kế khung `Agenda` gồm: Mục tiêu cuộc họp, 3 mục thảo luận phân bổ thời gian (`05 phút` – `15 phút` – `10 phút`) và liên kết tài liệu đọc trước (`Pre-read`).
2. **Checklist an toàn chia sẻ màn hình (`Single-Window Screen Share`):**
   - Liệt kê 4 thao tác bảo vệ bắt buộc trước khi bấm Share Screen (bật `Do Not Disturb`, đóng cửa sổ/tab nhạy cảm, chỉ chọn chia sẻ 1 `Window/Tab`, tắt mic khi không phát biểu & kiểm tra hậu cảnh).
3. **Xuất Biên bản họp (`Minutes of Meeting - MoM`) kèm bảng `Action Items`:**
   - Từ đoạn *Ghi chú thô* đầu vào, lập bảng `Action Items` chuẩn **4 cột**: `Hạng mục công việc | Người phụ trách duy nhất (Owner) | Hạn chót (Deadline) | Minh chứng bàn giao`, kèm mục **Quyết định đã chốt** và **Vấn đề mở (Open Issues)**.
4. **Kiểm chứng đầu ra AI (Source Verification Log):**
   - Giả sử trợ lý AI tóm tắt đoạn ghi chú trên và viết: *"Lan nộp poster trước tối thứ Sáu 15/05; quy mô sự kiện giữ nguyên 120 sinh viên; cả nhóm cùng đặt hội trường B201."*
   - Chỉ rõ chính xác **3 lỗi sai của AI** khi đối chiếu lại bản ghi gốc, viết lại phần đã hiệu chỉnh và soạn **1 mẫu Prompt chuẩn CGSE** yêu cầu AI trích dẫn nguồn để chống ảo giác.

---

### Bước 3: Dựng bảng Kanban 3 cột & Thiết lập luồng Forms-to-Sheet (13 phút)

1. **Xây dựng bảng Kanban 3 cột (`To Do` – `Doing` – `Done`):**
   - Sử dụng **Trello**, **Microsoft Planner**, **Notion** hoặc bảng chuẩn trên Google Sheets để dựng bảng `NgayHoiCNTT26_Kanban` gồm 3 cột: **`To Do`**, **`Doing` (giới hạn WIP <= 2 thẻ/người)** và **`Done`**.
   - Chuyển đủ **5 đầu việc** từ Biên bản họp Bước 2 thành 5 thẻ công việc chuẩn: tiêu đề mở đầu bằng động từ hành động, gắn đúng **1 người phụ trách**, **ngày hạn chót** và ít nhất **2 mục con (`Checklist`)** trong thẻ đang thực hiện. Chụp ảnh màn hình lưu thành **`TH-NET04_Buoc3_Kanban.png`**.
2. **Thiết lập luồng `Forms to Sheet` tự động hóa đăng ký:**
   - Tạo **01 Google Form** (hoặc Microsoft Form) đặt tên `DangKy_NgayHoiCNTT26_<MSSV>` gồm tối thiểu 5 trường:
     * Họ và tên (bắt buộc)
     * Mã số sinh viên (bắt buộc, cài **Response Validation** theo định dạng/độ dài)
     * Email sinh viên (bắt buộc, kiểm tra định dạng Email)
     * Khoa / Ngành học (dùng **Dropdown** cố định 4–5 lựa chọn để ngăn dữ liệu bẩn)
     * Khung giờ tham dự / Câu hỏi gửi doanh nghiệp
   - Nối Form sang bảng tính đích (**Link to Sheets**), nhập thử **3 bản ghi mẫu** để xác nhận dòng mới tự đổ về kèm dấu thời gian `Timestamp`.
   - Trong bảng tính kết quả, giữ nguyên tab **`Raw_Responses`** (không sửa đè) và tạo tab **`TongHop_Clean`** dùng hàm `COUNTIF` hoặc `COUNTA` thống kê số lượt đăng ký theo từng Khoa/Ngành.
   - Thiết lập chia sẻ an toàn và giải thích nguyên tắc lưu trữ trên **Shared Drive / SharePoint** kèm kiểm soát **`Version History`**. Chụp ảnh minh chứng **`TH-NET04_Buoc3_FormsToSheet.png`**.

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

Nộp **01 tệp báo cáo hoàn chỉnh** mang tên `CSE122_TH-NET04_<MSSV>_<HoTenKhongDau>.pdf` (kèm 3 ảnh chụp màn hình minh chứng rõ nét) lên hệ thống TinHocPortal. Thang điểm đánh giá **10.0 điểm**:

| Hạng mục đánh giá | Yêu cầu chi tiết cần đạt | Điểm tối đa |
| :--- | :--- | :---: |
| **1. Hai Email công việc chuẩn BLUF & CC/BCC (Bước 1)** | Tiêu đề đúng chuẩn; kết luận và hạn xử lý đặt ngay đầu thư; dùng đúng `To/CC` (Email 1) và `BCC` phòng rò rỉ (Email 2); có chữ ký chuẩn, ảnh Filter/Rule, ghi chú Schedule Send và mẫu OOO đủ 3 yếu tố. | **3.5 điểm** |
| **2. Meeting Agenda, Screen-share Safety & MoM (Bước 2)** | Có Agenda 30 phút rõ mục tiêu/phân bổ thời gian; Checklist 4 bước chia sẻ 1 cửa sổ; bảng MoM Action Items đủ 4 cột gắn 1 Owner duy nhất; bắt đúng 3 lỗi sai của AI và viết chuẩn Prompt CGSE. | **3.0 điểm** |
| **3. Bảng Kanban 3 cột (Bước 3A)** | Tạo đủ 3 cột `To Do / Doing / Done` với 5 thẻ từ MoM có động từ hành động, Owner, Deadline, Checklist và quy định giới hạn WIP kèm ảnh chụp. | **1.5 điểm** |
| **4. Luồng Forms-to-Sheet & Quản trị Workspace (Bước 3B)** | Biểu mẫu có Response Validation & Dropdown chống dữ liệu bẩn; đổ tự động tối thiểu 3 dòng vào Sheet; tách riêng `Raw_Responses` và `TongHop_Clean` có công thức thống kê; phân quyền & Version History đúng chuẩn. | **2.0 điểm** |
| **TỔNG CỘNG** | **Hoàn thành xuất sắc Hồ sơ Điều phối Công sở Số 4.000m** | **10.0 điểm** |

---

## Thử thách lặn sâu hơn (Nâng cao)

1. **Thực hành quy tắc "No Hello" trên Teams/Slack:** Chuyển đổi tin nhắn chưa chuẩn (*"Anh ơi có đó không em nhờ chút"*) thành 01 tin nhắn theo luồng (`Thread`) có đủ ngữ cảnh, liên kết tài liệu và hạn phản hồi.
2. **Tự động hóa trực quan trên bảng tính:** Trên tab `TongHop_Clean`, bổ sung **Conditional Formatting** tự động nổi bật nhóm ngành có số đăng ký vượt ngưỡng, đồng thời phác thảo kịch bản dùng Power Automate / Apps Script gửi email xác nhận tự động ngay khi sinh viên nộp Form.
