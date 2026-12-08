---
id: ch1-02
chapterId: ch1
order: 2
title: "Word: Styles và định dạng"
shortTitle: "Word: Styles và định dạng"
summary: Làm chủ thiết lập trang chuẩn A4, định dạng ký tự, đoạn văn, Tab stops và hệ thống Styles (Normal, Heading) để trình bày văn bản chuyên nghiệp trong Word.
status: published
badge: Bài học
badgeVariant: info
tags: [Word, Styles, Định dạng, Page Setup]
videoUrl: ""
videoCaption: Video • Word Styles và định dạng văn bản chuẩn
videoDuration: "13:45"
practiceId: TH-W01
rememberTitle: Ghi nhớ
rememberText: Luôn định dạng tiêu đề bằng bộ Styles (Heading 1, Heading 2, Heading 3) thay vì tô đậm thủ công để đồng bộ toàn văn bản và làm nền tạo mục lục tự động.
---

# Word: Styles và định dạng

## Mục tiêu bài học

Ở **Tầng Mặt Trời (0–200m)**, trình bày văn bản rõ ràng là kỹ năng giao tiếp nền tảng nhất của sinh viên. Sau bài học này, bạn sẽ nắm vững:

- Thiết lập khổ giấy, hướng trang và căn lề đúng chuẩn văn bản hành chính/học thuật.
- Phân biệt và kết hợp hợp lý **định dạng ký tự (Font)**, **định dạng đoạn văn (Paragraph)** và **điểm dừng Tab (Tab stops)**.
- Sử dụng và tùy chỉnh **Styles** (`Normal`, `Heading 1`, `Heading 2`, `Heading 3`) cùng **Format Painter** để định dạng nhanh, nhất quán trên tài liệu dài.

## Thiết lập trang (Page Setup) và định dạng ký tự – đoạn văn

Trước khi gõ hoặc định dạng nội dung, thao tác đầu tiên luôn là cấu hình trang trong thẻ **Layout → Page Setup**:

- **Size (Khổ giấy):** Chọn **A4** (`21 cm × 29.7 cm`) thay vì mặc định *Letter* của Mỹ để tránh lệch dòng khi in ấn tại Việt Nam.
- **Margins (Căn lề):** Theo chuẩn văn bản hành chính Việt Nam (Nghị định 30/2020/NĐ-CP) và báo cáo học thuật: lề trên `2–2.5 cm`, lề dưới `2–2.5 cm`, lề trái `3–3.5 cm` (chừa khoảng đóng gáy), lề phải `1.5–2 cm`.
- **Orientation (Hướng giấy):** *Portrait* (dọc) cho văn bản thông thường; *Landscape* (ngang) cho trang chứa bảng rộng.

Khi định dạng nội dung trên thẻ **Home**, cần phân biệt rõ hai cấp độ:

| Cấp độ | Nhóm lệnh | Thuộc tính quan trọng | Thực hành chuẩn CSE122 |
| :--- | :--- | :--- | :--- |
| **Ký tự (Font)** | `Home → Font` | Phông chữ, cỡ chữ, đậm/nghiêng/gạch chân, màu chữ | Unicode chuẩn (`Times New Roman`, `Calibri`, `Segoe UI`), cỡ `12–13 pt` |
| **Đoạn văn (Paragraph)** | `Home → Paragraph` | Căn lề (*Left / Center / Right / Justify*), giãn dòng (*Line spacing*), khoảng cách đoạn (*Before / After*), thụt lề (*First line indent*) | Căn đều 2 bên (`Justify`), giãn dòng `1.15–1.5 lines`, khoảng cách đoạn `After: 6 pt` thay vì nhấn `Enter` trống |
| **Định vị ngang (Tab stops)** | Thước ngang (*Ruler*) hoặc hộp thoại `Paragraph → Tabs` | Left Tab, Center Tab, Right Tab, Decimal Tab và đường dẫn (*Leader* `.....`) | Tạo dòng chấm điền thông tin trong đơn xin việc hoặc căn chữ ký thẳng hàng |

## Hệ thống Styles và nguyên tắc định dạng có cấu trúc

**Style** là tập hợp các thuộc tính Font + Paragraph được đóng gói dưới một tên gọi duy nhất (như `Normal`, `Heading 1`, `Heading 2`, `Title`, `Quote`). Khác với việc bôi đen rồi chỉnh cỡ chữ thủ công từng chỗ (*direct formatting*), Styles mang lại 4 lợi ích lớn:

1. **Đồng bộ tức thì:** Chỉ cần bấm chuột phải vào Style trên `Home → Styles` → chọn **Modify…**, mọi đoạn văn đang áp dụng Style đó trên toàn tài liệu (dù 5 hay 100 trang) sẽ tự động cập nhật đồng loạt.
2. **Điều hướng nhanh:** Mở `View → Navigation Pane` (`Ctrl+F`), toàn bộ các mục áp dụng `Heading 1–3` hiện thành cây cấu trúc giúp di chuyển hoặc kéo thả sắp xếp lại cả chương mục trong vài giây.
3. **Tạo Mục lục tự động:** Công cụ *Table of Contents* ở bài học tiếp theo hoạt động hoàn toàn dựa trên cấp bậc `Heading 1`, `Heading 2`, `Heading 3`.
4. **Dọn sạch định dạng rác khi sao chép:** Khi dán văn bản từ web, dùng nút **Clear All Formatting** (`Ctrl+Space`) hoặc dán dạng **Keep Text Only**, sau đó áp lại Style `Normal` chuẩn.

### Quy trình chuẩn áp dụng Styles cho đơn xin việc và báo cáo

1. Chỉnh Style **Normal** trước: chuột phải `Normal` → *Modify* → đặt phông chữ (ví dụ `Times New Roman`, cỡ `13 pt`), vào *Format → Paragraph* đặt căn đều `Justify`, giãn dòng `1.3` hoặc `1.5`, `After: 6 pt`.
2. Thiết lập **Heading 1** (tiêu đề phần/chương: in đậm, cỡ `14–16 pt`, `Before: 12 pt`, `After: 6 pt`) và **Heading 2** (tiêu đề mục con: in đậm, cỡ `13–14 pt`).
3. Áp dụng Styles cho từng tiêu đề thay vì nhấn `Ctrl+B` thủ công; dùng **Format Painter** (`Ctrl+Shift+C` / `Ctrl+Shift+V`) khi cần sao chép nhanh định dạng cục bộ.

## Lỗi thường gặp & Cách khắc phục

- **Nhấn phím `Space` liên tục để căn chữ hoặc nhấn `Enter` nhiều lần để cách đoạn:** Khi đổi cỡ chữ hoặc mở trên máy khác, bố cục bị vỡ hoàn toàn. *Khắc phục:* Bật biểu tượng **Show/Hide ¶** (`Ctrl+Shift+8`) để phát hiện ký tự trắng thừa; dùng `Tab stops`, `First line indent`, và `Spacing Before/After` trong hộp thoại Paragraph.
- **Không đồng nhất bảng mã tiếng Việt (TCVN3/VNI lẫn với Unicode):** Gây lỗi hiển thị chữ như `Céng hßa`. *Khắc phục:* Luôn chọn bảng mã **Unicode dựng sẵn** trên bộ gõ (UniKey/EVKey) và dùng phông chữ hỗ trợ Unicode chuẩn.
- **Tự tô đậm tiêu đề thay vì gán `Heading`:** Dẫn đến không tạo được mục lục tự động. *Khắc phục:* Quét lại các tiêu đề và áp dụng đúng cấp `Heading 1`, `Heading 2`, `Heading 3`.

## Tự kiểm tra nhanh

1. Nếu một báo cáo dài 40 trang có 25 tiêu đề mục cấp 2 và giảng viên yêu cầu đổi tất cả các tiêu đề này từ màu đen sang màu xanh đậm, cách làm nào nhanh và ít sai sót nhất?
2. Vì sao nên bật công cụ **Show/Hide ¶** khi kiểm tra định dạng văn bản trước khi nộp?
