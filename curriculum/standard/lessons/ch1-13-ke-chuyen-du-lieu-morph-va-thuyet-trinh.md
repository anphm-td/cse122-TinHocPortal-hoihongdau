---
id: ch1-13
chapterId: ch1
order: 13
title: "Kể chuyện dữ liệu, Hiệu ứng Morph & Làm chủ Thuyết trình"
shortTitle: "Biểu đồ, Morph & Thuyết trình"
summary: "Kể chuyện dữ liệu bằng kỹ thuật Highlight & De-emphasize, chèn biểu đồ Excel an toàn (Linked/Embedded/Picture), dùng hiệu ứng Morph tiết chế, làm chủ Presenter View và đóng gói Embed Fonts + PDF."
status: published
badge: "Bài học"
badgeVariant: info
tags: ["PowerPoint", "Data Storytelling", "Morph", "Presenter View", "Embed Fonts"]
videoUrl: ""
videoCaption: "Video • PowerPoint 2: Kể chuyện dữ liệu, Morph & Làm chủ sân khấu"
videoDuration: "08:00"
practiceId: "TH-P01"
skillGroup: "powerpoint"
level: "core"
rememberTitle: "Ghi nhớ"
rememberText: "Dùng Highlight & De-emphasize để nhấn duy nhất 1 dữ liệu trọng tâm; dán biểu đồ gửi ngoài dưới dạng Picture để tránh rò rỉ file Excel gốc; chạy Compress Pictures, bật Embed fonts và xuất thêm bản PDF dự phòng."
readingTime: "4–8 phút"
scrollTarget: "90%"
---

# Bài 13: Kể chuyện dữ liệu, Hiệu ứng Morph & Làm chủ Thuyết trình

 **Thời gian đọc:** 4–8 phút | **Công cụ:** PowerPoint | **Nhóm kỹ năng:** PowerPoint (Phần 2/2)

---

## Mục tiêu bài học

Sau khi học xong phần PowerPoint 2 này, người học có thể:

1. Sử dụng hiệu ứng chuyển trang **Morph** và hiệu ứng đối tượng tiết chế (`Appear`/`Fade`) thay cho các hiệu ứng rối mắt.
2. Làm chủ chế độ diễn giả **Presenter View** và 6 phím tắt sân khấu (`F5`, `Shift + F5`, `B`, `W`, `Số_trang + Enter`, `Ctrl + P/L`).
3. Áp dụng kỹ thuật **Highlight & De-emphasize** cho biểu đồ và chọn đúng chế độ dán biểu đồ Excel (`Picture` vs `Link Data` vs `Embed Workbook`) để bảo vệ dữ liệu nguồn.
4. Thực hiện quy trình đóng gói 3 bước (**Embed Fonts**, **Compress Pictures**, xuất **PDF dự phòng**) trước khi trình chiếu hoặc nộp [Thực hành TH-P01](../practices/TH-P01.md).

---

## Bối cảnh ứng dụng thực tế

Sau khi đã dựng được bộ khung Slide đồng bộ bằng **Slide Master** ở [Bài 08](../lessons/ch1-08-thiet-ke-slide-va-thuyet-trinh-chuyen-nghiep.md), bước quyết định để chinh phục hội đồng hay đối tác nằm ở cách kể chuyện bằng biểu đồ (**Highlight & De-emphasize**), dán biểu đồ Excel an toàn không lộ dữ liệu nhạy cảm, tiết chế hiệu ứng **Morph** và làm chủ **Presenter View** cùng quy trình đóng gói file `.pptx` không lỗi phông.

---

## 13.1. Hiệu ứng Morph tiết chế & Làm chủ sân khấu với Presenter View

### 13.1.1. Tiết chế hiệu ứng động — Đỉnh cao với `Morph Transition`
Đừng làm phân tán sự tập trung của hội đồng phản biện bằng các hiệu ứng chữ xoay vòng rối mắt (*Boomerang*, *Pinwheel*, *Bounce*) kèm âm thanh không cần thiết! Trong thuyết trình học thuật hiện đại, bạn chỉ cần:
- **Animations (Hiệu ứng đối tượng):** Chỉ dùng **`Appear`** hoặc **`Fade`** (`0.25s – 0.5s`) khi cần dẫn dắt từng bước trên một sơ đồ phức tạp để khán giả không đọc trước kết luận.
- **Transitions → `Morph` (Biến hình mượt mà — có từ PowerPoint 2019/365):** Nhân bản trang hiện tại (`Ctrl + D`), ở trang thứ 2 hãy di chuyển vị trí hình ảnh, phóng to một phân hệ trong sơ đồ kiến trúc hệ thống cần nhấn mạnh hoặc dịch chuyển thanh tiêu đề → vào thẻ **Transitions** chọn **Morph**. PowerPoint sẽ tự động nội suy chuyển động mượt như video đồ họa chuyên nghiệp!

### 13.1.2. Chế độ diễn giả (Presenter View) và Phím tắt sân khấu
Khi cắm cáp HDMI vào máy chiếu, hãy vào thẻ **Slide Show** → đánh dấu ô **Use Presenter View** (hoặc nhấn `Alt + F5` để tập dượt ngay trên 1 màn hình laptop). Khi đó:
- **Màn chiếu lớn phía khán giả:** Chỉ hiển thị trang Slide toàn màn hình sạch đẹp.
- **Màn hình laptop trước mặt bạn:** Hiển thị đồng hồ đếm thời gian thuyết trình, xem trước trang kế tiếp (*Next Slide*) để chuyển ý mượt mà, và phần ghi chú nhắc bài (**Speaker Notes**) chỉ riêng bạn nhìn thấy!

| Phím tắt khi đang trình chiếu | Tác dụng điều khiển chuyên nghiệp trên sân khấu |
| :---: | :--- |
| **`F5`** | Bắt đầu trình chiếu ngay từ **trang đầu tiên (Slide 1)** |
| **`Shift + F5`** | Bắt đầu trình chiếu ngay từ **trang hiện tại đang mở** |
| **`B`** *(Black)* hoặc **`.`** | Tạm làm tối đen màn chiếu (khi bạn muốn khán giả ngừng nhìn màn hình để tập trung thảo luận với diễn giả); nhấn `B` lần nữa để bật lại |
| **`W`** *(White)* hoặc **`,`** | Tạm làm trắng màn chiếu |
| **`Số_trang + Enter`** *(vd: `5` rồi `Enter`)* | Nhảy thẳng tới trang số `5` ngay lập tức (cực kỳ đắc lực khi Hội đồng phản biện hỏi xoáy về số liệu ở trang phụ lục!) |
| **`Ctrl + P`** / **`Ctrl + L`** | Biến con trỏ chuột thành **Bút vẽ (`Pen`)** hoặc **Đèn chỉ Laser đỏ (`Laser Pointer`)** trực tiếp trên màn chiếu; nhấn `Ctrl + A` trả về mũi tên |

> [!IMPORTANT]
> Trước khi mang bài thuyết trình sang máy tính của hội trường (có thể thiếu phông chữ đặc biệt của máy bạn làm chữ tiếng Việt bị lỗi ô vuông!) hoặc gửi qua email, hãy thực hiện đủ 3 biện pháp bảo hiểm:
> 1. **Nhúng phông chữ (`Embed Fonts`):** Vào `File → Options → Save` → tích chọn **`Embed fonts in the file`**.
> 2. **Nén ảnh tối ưu dung lượng (`Compress Pictures`):** Nếu bài chiếu có nhiều ảnh độ phân giải cao khiến file nặng `50–150 MB` (khó gửi email và giật lag khi chạy `Morph`), hãy nhấp vào 1 ảnh bất kỳ → thẻ **`Picture Format`** → **`Compress Pictures`** → **bỏ tích** *Apply only to this picture* (để nén đồng loạt mọi ảnh trong file), tích chọn *Delete cropped areas of pictures*, chọn độ phân giải **`HD (330 ppi)`** hoặc **`Web (150 ppi)`** → `OK` (giúp giảm 70–85% dung lượng mà vẫn sắc nét trên máy chiếu Full HD!).
> 3. **Xuất sẵn bản dự phòng `.pdf`:** Phòng trường hợp máy hội trường dùng phiên bản Office quá cũ hoặc lỗi phông hệ thống.

---

## 13.2. Kể chuyện dữ liệu (`Highlight & De-emphasize`) và Chèn biểu đồ Excel an toàn

### 13.2.1. Kỹ thuật `Highlight & De-emphasize` khi đưa biểu đồ lên Slide
Thay vì để biểu đồ 7 màu sặc sỡ khiến người xem mất 30 giây không biết nhìn vào đâu, hãy điều hướng ánh mắt khán giả trong đúng 3 giây bằng kỹ thuật **Nhấn mạnh & Làm dịu (*Highlight & De-emphasize*)**:
1. **Làm dịu (*De-emphasize*):** Chuyển toàn bộ các cột hoặc đường nền không phải tâm điểm sang màu **xám trung tính nhạt** (`#CBD5E1` hoặc `#94A3B8`) và làm mờ đường lưới *Gridlines*.
2. **Nhấn mạnh (*Highlight*):** Tô duy nhất **1 màu thương hiệu nổi bật** (`#0284C7` hoặc cam nhấn `#F97316`) cho đúng cột/chuỗi dữ liệu chứng minh trực tiếp cho **Action Title** ở đầu trang, kèm 1 hộp chú thích ngắn (*Callout*) ghi con số biến động ngay tại điểm nhấn đó.

### 13.2.2. Chèn biểu đồ từ Excel: `Linked` vs. `Embedded` vs. `Picture` (Cảnh báo bảo mật!)

Khi sao chép biểu đồ từ Excel sang PowerPoint (`Ctrl + C` → nhấp chuột phải chọn *Paste Options*), việc chọn sai chế độ dán không chỉ làm hỏng biểu đồ mà còn có thể gây **rò rỉ dữ liệu bảo mật nghiêm trọng**:

| Chế độ dán (`Paste Options`) | Cơ chế hoạt động | Khi nào nên dùng & Cảnh báo rủi ro |
| :--- | :--- | :--- |
| **1. `Embed Workbook`** *(Nhúng tệp Excel)* | Đóng gói **TOÀN BỘ tệp Excel gốc** (bao gồm **tất cả các Sheet ẩn**, bảng lương, giá vốn, danh sách khách hàng nhạy cảm!) vào bên trong file `.pptx`. | **RỦI RO BẢO MẬT CAO:** Bất kỳ người nhận nào cũng có thể chuột phải vào biểu đồ → *Edit Data in Excel* để mở xem toàn bộ các Sheet khác trong workbook gốc! Đồng thời làm phình dung lượng `.pptx`. Tránh dùng khi gửi file ra bên ngoài đơn vị. |
| **2. `Link Data`** *(Liên kết dữ liệu)* | Biểu đồ trên Slide đọc động từ tệp `.xlsx` gốc; sửa số bên Excel thì biểu đồ PowerPoint tự cập nhật theo. | Rất hiệu quả cho **báo cáo định kỳ nội bộ** đặt cùng thư mục chia sẻ / SharePoint, nhưng sẽ **vỡ liên kết** nếu gửi file `.pptx` độc lập sang máy khác. |
| **3. `Picture` (Ảnh PNG / SVG)** | Chuyển biểu đồ thành đối tượng hình ảnh tĩnh sắc nét, tách hoàn toàn khỏi file Excel gốc. | **AN TOÀN TUYỆT ĐỐI 100%** khi gửi đối tác, khách hàng, hội đồng bên ngoài hoặc nộp bài — không bao giờ rò rỉ dữ liệu nguồn và không bị nhảy phông/lệch trục. |

---

## 13.3. Gợi ý dùng AI hỗ trợ dựng dàn ý Slide (mở rộng sau Bài 12)

Bạn có thể tận dụng AI (ChatGPT, Claude, Gemini hoặc Microsoft Copilot) theo **khung đặt lệnh 4 phần CGSE** (bạn sẽ học chi tiết cách xây dựng và kiểm chứng ở [Bài 12: Ứng dụng AI trong Tin học văn phòng](../lessons/ch1-12-ung-dung-ai-trong-tin-hoc-van-phong.md)) để chuyển bản báo cáo dài thành **dàn ý Slide theo khung SCQA + Action Title**, tinh gọn nội dung theo quy tắc `1 – 6 – 6`, soạn *Speaker Notes* và chạy bước **đối chiếu số liệu (*number fact-check*)**.

**Ví dụ Prompt mẫu theo khung CGSE (tạo dàn ý SCQA, Action Title & kiểm chứng số liệu):**

```text
[Context] Tôi cần chuẩn bị bài thuyết trình 8 trang PowerPoint (16:9, trình bày trong 7 phút) bảo vệ kết quả dự án cải thiện tỷ lệ nộp bài đúng hạn trên hệ thống LMS của Khoa CNTT.
[Goal] Dựa trên tóm tắt số liệu dưới đây, hãy (1) cấu trúc mạch 8 Slide theo khung SCQA, (2) viết sẵn Action Title 1 câu nêu thẳng kết luận cho từng trang kèm tối đa 4 ý ngắn (<= 8 từ/ý) theo quy tắc 1-6-6, (3) đề xuất điểm nhấn Highlight & De-emphasize cho Slide có biểu đồ, và (4) lập bảng kiểm chứng (Fact-check Table) liệt kê toàn bộ con số bạn đã sử dụng kèm dòng nguồn tương ứng.
[Source] <Dán 10-15 dòng số liệu tổng hợp đã ẩn danh từ báo cáo/Excel gốc, ghi rõ đơn vị và mốc thời gian>
[Expectations] Không viết đoạn văn dài lên phần nội dung Slide (đưa lời giải thích vào mục Speaker Notes riêng); giữ nguyên chính xác 100% mọi con số và tỷ lệ phần trăm từ nguồn, tuyệt đối không tự ước lượng hay nội suy số mới.
```

**Quy trình tự kiểm tra bắt buộc (mọi đầu ra AI chỉ là bản nháp):**

1. **Fact-check từng con số với nguồn gốc sơ cấp:** So khớp từng phần trăm, số tuyệt đối, đơn vị tính (`triệu đồng`, `%`, `sinh viên`) và mốc thời gian trên cả *Action Title*, biểu đồ lẫn *Speaker Notes* với bảng Excel/báo cáo gốc. AI rất dễ làm tròn sai hướng hoặc ghép nhầm con số của Quý 2 sang Quý 3.
2. **Kiểm tra kỹ thuật thiết kế & tiếp cận (`Accessibility`):** Mở `Review → Check Accessibility` để bổ sung `Alt Text` và sửa độ tương phản; kiểm tra mọi chữ thân bài `>= 18–20 pt` và áp dụng `Highlight & De-emphasize` trên biểu đồ.
3. **Kiểm tra bảo mật & đóng gói trước giờ trình chiếu:** Xác nhận mọi biểu đồ gửi ra ngoài đã dán dạng `Picture` (không dùng `Embed Workbook` gây lộ file Excel nguồn), chạy **`Compress Pictures`**, bật **`Embed fonts in the file`** và xuất kèm 1 bản **`.pdf`** dự phòng.

---

---

## Tóm tắt trọng tâm bài học

- **Hiệu ứng tiết chế & `Presenter View`:** Ưu tiên `Appear`/`Fade` và `Morph`; luyện tập với `Alt + F5`, ghi nhớ phím `B` (tối màn), `Số_trang + Enter` (nhảy trang nhanh).
- **Kể chuyện dữ liệu `Highlight & De-emphasize`:** Làm dịu chuỗi nền màu xám, chỉ nhấn 1 màu chủ đạo cho con số chứng minh trực tiếp cho *Action Title*.
- **An toàn dữ liệu & đóng gói:** Dán biểu đồ dạng `Picture` khi gửi ra ngoài để không lộ file Excel gốc; luôn chạy `Compress Pictures`, bật `Embed fonts in the file` và xuất kèm bản `.pdf`.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Trong lúc đang trả lời câu hỏi của Hội đồng bảo vệ đồ án ở trang Kết luận (trang 15), giảng viên yêu cầu mở lại ngay trang "Sơ đồ kiến trúc hệ thống" ở trang số 6. Thao tác nào trên bàn phím là chuyên nghiệp và nhanh nhất mà không cần bấm `Esc` thoát chế độ trình chiếu?
- A. Bấm phím mũi tên trái `←` liên tục 9 lần qua từng hiệu ứng.
- B. Gõ số **`6`** trên bàn phím rồi nhấn phím **`Enter`**.
- C. Nhấn tổ hợp phím `Ctrl + P`.
- D. Nhấn phím `B` trên bàn phím.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B (Gõ `6` rồi nhấn `Enter`).**

- Khi đang ở chế độ trình chiếu toàn màn hình (`Slide Show`), việc gõ trực tiếp số thứ tự trang rồi nhấn `Enter` sẽ đưa bạn nhảy thẳng đến trang đó trong tích tắc mà không lộ hậu trường các trang trung gian hay giao diện soạn thảo.
</details>

### Câu 2: Để tránh tình trạng mang file `.pptx` sang máy tính phòng hội thảo bị lỗi phông chữ tiếng Việt ngoằn ngoèo do máy hội trường chưa cài bộ phông thiết kế của bạn, bạn cần bật thiết lập nào trước khi lưu file?
- A. `Design → Slide Size → Standard (4:3)`
- B. `Transitions → Apply To All`
- C. `File → Options → Save → Embed fonts in the file`
- D. `Slide Show → Use Presenter View`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C (`File → Options → Save → Embed fonts in the file`).**

- Tùy chọn `Embed fonts in the file` sẽ đóng gói trực tiếp dữ liệu phông chữ bạn đã sử dụng vào bên trong tệp `.pptx`, đảm bảo khi mở trên máy tính Windows khác vẫn hiển thị chuẩn xác từng dấu tiếng Việt và độ dày nét chữ như bản thiết kế gốc.
</details>
