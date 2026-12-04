---
id: ch1-03
chapterId: ch1
order: 3
title: "Word: Bảng biểu và mục lục"
shortTitle: "Word: Bảng biểu và mục lục"
summary: Thiết kế bảng biểu chuyên nghiệp, sử dụng Page Break/Section Break để phân tách đánh số trang và tạo mục lục tự động chuẩn học thuật trong Word.
status: published
badge: Bài học
badgeVariant: info
tags: [Word, Bảng biểu, Mục lục, Section Break]
videoUrl: ""
videoCaption: Video • Tạo bảng biểu, phân trang và mục lục tự động
videoDuration: "14:30"
practiceId: TH-W03
rememberTitle: Ghi nhớ
rememberText: Dùng Section Break (Next Page) kèm tắt Link to Previous để đánh số trang khác nhau giữa bìa, mục lục và nội dung; luôn chọn Update Field sau khi sửa báo cáo.
---

# Word: Bảng biểu và mục lục

## Mục tiêu bài học

Khi soạn thảo báo cáo thực hành hoặc tiểu luận đại học tại **Tầng Mặt Trời (0–200m)**, dữ liệu có cấu trúc bảng và hệ thống mục lục tự động quyết định tính chuyên nghiệp của tài liệu. Sau bài học này, bạn có thể:

- Tạo, chỉnh sửa bố cục bảng biểu, lặp lại dòng tiêu đề khi bảng tràn sang trang mới và dùng công thức cơ bản trong bảng Word.
- Phân biệt rõ **Page Break** và **Section Break** để tạo Header/Footer và đánh số trang độc lập giữa các phần.
- Chèn và cập nhật **Mục lục tự động (Table of Contents)** từ hệ thống `Heading Styles`.

## Tạo và trình bày bảng biểu chuyên nghiệp

Vào **Insert → Table** để chèn bảng theo lưới ô hoặc hộp thoại *Insert Table* (nhập chính xác số cột, số dòng). Khi con trỏ đặt trong bảng, hai thẻ ngữ cảnh **Table Design** và **Layout** xuất hiện với các thao tác thiết yếu:

- **Trộn và tách ô:** Chọn nhiều ô → `Layout → Merge Cells` (dùng cho tiêu đề tổng hợp); chọn một ô → `Split Cells` để chia nhỏ cột/dòng.
- **Căn chỉnh độ rộng và vị trí chữ:** Dùng `AutoFit → AutoFit Window` để bảng vừa khít chiều rộng lề trang; chọn 9 vị trí căn chỉnh trong nhóm *Alignment* (thường chọn **Align Center Left** cho văn bản và **Align Center Right** cho số liệu).
- **Lặp lại dòng tiêu đề khi bảng dài nhiều trang:** Chọn dòng tiêu đề đầu tiên của bảng → `Layout → Repeat Header Rows`. Nhờ đó, người đọc không phải lật ngược trang trước để biết cột đang thể hiện thông tin gì.
- **Ngăn một dòng bị cắt đôi giữa hai trang:** Chuột phải vào bảng → `Table Properties → Row` → bỏ chọn *Allow row to break across pages*.
- **Tính toán nhanh trong bảng Word:** Đặt con trỏ ở ô tổng cuối cột → `Layout → Formula` → dùng `=SUM(ABOVE)` hoặc `=AVERAGE(LEFT)` khi cần tổng hợp nhanh số liệu nhỏ ngay trong Word.

## Phân tách trang bằng Page Break và Section Break

Một lỗi phổ biến khi làm báo cáo là nhấn `Enter` liên tục để đẩy sang trang mới. Thay vào đó, hãy chọn đúng loại ngắt trong **Layout → Breaks**:

| Loại ngắt | Phím tắt / Đường dẫn | Tác dụng chính | Khi nào sử dụng? |
| :--- | :--- | :--- | :--- |
| **Page Break** | `Ctrl + Enter` | Đẩy nội dung sang đầu trang kế tiếp nhưng vẫn giữ chung định dạng trang và Header/Footer | Chuyển sang trang mới giữa các mục trong cùng một phần |
| **Section Break (Next Page)** | `Layout → Breaks → Next Page` | Tạo một phân vùng (*Section*) hoàn toàn độc lập về hướng giấy, lề trang, Header/Footer và kiểu số trang | Tách trang bìa (không đánh số), mục lục (số `i, ii`), nội dung chính (số `1, 2`) hoặc chèn 1 trang ngang chứa bảng rộng |

### Quy trình đánh số trang khác nhau (Trang bìa không số, Nội dung bắt đầu từ trang 1)

1. Đặt con trỏ ở cuối trang bìa → chọn **Layout → Breaks → Next Page** để tạo *Section 2*.
2. Nhấp đúp vào vùng chân trang (*Footer*) của *Section 2* → trên thẻ **Header & Footer**, bấm **tắt nút `Link to Previous`** để ngắt liên kết với trang bìa.
3. Chọn **Page Number → Bottom of Page** để chèn số trang cho *Section 2*.
4. Chọn **Page Number → Format Page Numbers…** → chọn **Start at: `1`** (hoặc định dạng `i, ii, iii` cho phần mục lục). Trang bìa ở *Section 1* sẽ hoàn toàn trống số trang.

## Tạo và cập nhật Mục lục tự động (Table of Contents)

Khi các tiêu đề trong báo cáo đã được gán chuẩn `Heading 1`, `Heading 2`, `Heading 3` (từ bài học `ch1-02`), việc tạo mục lục chỉ mất 3 bước:

1. Đặt con trỏ tại trang dành riêng cho Mục lục (sau trang bìa).
2. Vào **References → Table of Contents** → chọn mẫu **Automatic Table 1** hoặc **Custom Table of Contents…** (để chỉnh số cấp độ *Show levels* và kiểu đường chấm *Tab leader*).
3. Sau khi chỉnh sửa thêm/bớt nội dung báo cáo, nhấp vào khối mục lục → chọn **Update Table** (hoặc bấm `F9`):
   - **Update page numbers only:** Chỉ cập nhật lại số trang (nhanh, giữ nguyên định dạng chỉnh tay nếu có).
   - **Update entire table:** Cập nhật cả tên tiêu đề mới thêm/đổi tên và số trang (khuyến nghị dùng trước khi nộp bài).

## Lỗi thường gặp & Cách khắc phục

- **Chèn Mục lục báo "No table of contents entries found":** Nguyên nhân do chưa áp dụng `Heading 1–3` cho tiêu đề nào. *Khắc phục:* Gán Styles `Heading` cho các đề mục rồi chèn lại mục lục.
- **Xóa số trang ở trang bìa nhưng toàn bộ báo cáo bị mất số trang theo:** Do chưa ngắt *Section Break* hoặc quên tắt **Link to Previous** ở *Section 2*. *Khắc phục:* Tạo *Section Break (Next Page)*, mở Footer của Section 2, tắt `Link to Previous` trước khi xóa số trang ở Section 1.
- **Sửa tên mục trực tiếp bên trong bảng mục lục:** Khi cập nhật lại mục lục, phần sửa tay sẽ bị ghi đè mất. *Khắc phục:* Luôn sửa tên tiêu đề tại phần nội dung chính, rồi bấm **Update Table → Update entire table**.

## Tự kiểm tra nhanh

1. Nếu báo cáo của bạn có trang 5 cần xoay ngang (*Landscape*) để đặt bảng thống kê rộng, còn các trang khác giữ dọc (*Portrait*), bạn cần đặt bao nhiêu **Section Break (Next Page)** và đặt ở đâu?
2. Khi nào bạn chọn **Update page numbers only** và khi nào bắt buộc chọn **Update entire table** lúc cập nhật mục lục?
