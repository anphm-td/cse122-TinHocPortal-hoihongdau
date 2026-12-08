---
id: ch1-03
chapterId: ch1
order: 3
title: "Tạo mục lục tự động"
shortTitle: "Mục lục tự động"
summary: "Xây dựng cấu trúc báo cáo chuẩn bằng Heading Styles, đánh số đa cấp Multilevel List, phân tách phân vùng bằng Section Break (Next Page) và khởi tạo, cập nhật Mục lục tự động Table of Contents."
status: published
badge: "Bài học"
badgeVariant: info
tags: ["Word", "Heading Styles", "Section Break", "Table of Contents"]
videoUrl: ""
videoCaption: "Video • Bài 03: Dàn trang báo cáo với Section Break và Mục lục tự động"
videoDuration: "12:00"
practiceId: "TH-W03"
rememberTitle: "Ghi nhớ"
rememberText: "Gắn Heading 1–3 và tùy biến qua Modify Style, dùng Section Break (Next Page) kết hợp tắt Link to Previous để đánh số trang La Mã/Ả Rập độc lập, và luôn bấm Update Table trước khi xuất PDF."
readingTime: "12 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 1 • MẶT TRỜI"
depth: "65m"
---

# Bài 03: Tạo mục lục tự động

 **Thời gian đọc:** 12 phút | **Độ sâu trạm học:** 65m | **Công cụ:** Word | **Điều kiện hoàn thành:** Đọc tối thiểu 12 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

- **Cách học hiệu quả:** Hãy bật sẵn bảng điều hướng **Navigation Pane** bằng phím tắt `Ctrl + F` (hoặc thẻ `View` → đánh dấu **Navigation Pane** → chọn tab **Headings**). Trong suốt bài học, bạn sẽ thấy mọi tiêu đề được gắn *Heading Style* đều hiện lên tức thì trên thanh bên trái như bản đồ định vị độ sâu.
- **Minh chứng hoàn thành trên TinHocPortal:** Đọc tối thiểu **12 phút**, cuộn đọc tối thiểu **90% trang** và vượt qua 3 câu hỏi tình huống cuối bài trước khi thực hiện [Thực hành TH-W03](../practices/TH-W03.md).

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:

1. Xây dựng cấu trúc phân cấp tài liệu chuẩn mực bằng hệ thống **Styles** (`Heading 1`, `Heading 2`, `Heading 3`) và quản lý bố cục tổng thể qua **Navigation Pane**.
2. Thiết lập đánh số đề mục đa cấp tự động (**Multilevel List**) liên kết chặt chẽ với các cấp *Heading* (`1.` → `1.1.` → `1.1.1.`).
3. Phân biệt và vận dụng chính xác **Page Break** (ngắt trang) và **Section Break – Next Page** (ngắt phân vùng) để tách trang bìa, đánh số trang La Mã (`i, ii, iii`) cho phần mở đầu và số Ả Rập (`1, 2, 3`) cho phần nội dung chính.
4. Khởi tạo, tùy biến và cập nhật **Mục lục tự động (Table of Contents)** chỉ với một cú nhấp chuột khi nội dung hoặc số trang thay đổi.

---

## Liên tưởng đại dương

Khi lặn xuống độ sâu **65m** của **Tầng Mặt Trời**, tầm nhìn bắt đầu rộng mở theo phương thẳng đứng với nhiều tầng sinh vật khác nhau: sát mặt nước là đàn cá trích bạc lấp lánh, lưng chừng là rùa biển xanh, sâu hơn nữa là những vách san hô quạt khổng lồ. Không một nhà hải dương học nào lặn khảo sát vùng biển lớn mà thiếu **dây neo phân vạch độ sâu và hải đồ định vị**. Trong một cuốn báo cáo hay khóa luận dài hàng chục trang cũng vậy: hệ thống **Heading Styles**, **Section Break** và **Mục lục tự động** chính là hệ thống phao tiêu định vị giúp cả tác giả lẫn người đọc nhảy đến đúng chương mục cần tìm trong tích tắc mà không bao giờ bị lạc trang.

---

## 3.1. Hệ thống Heading Styles và Bản đồ Navigation Pane

Nhiều người soạn báo cáo dài 30 trang theo cách thủ công: bôi đen dòng tiêu đề rồi tự chỉnh chữ đậm, tăng cỡ chữ lên `16 pt`, sau đó cuối giờ mở đầu trang tự gõ từng dòng mục lục kèm số trang. Chỉ cần giảng viên yêu cầu thêm 2 đoạn văn ở trang 5, toàn bộ số trang từ trang 6 đến trang 30 lập tức lệch hết!

Để Word hiểu dòng nào là tiêu đề chương, dòng nào là mục con và dòng nào là văn bản thường, bạn **bắt buộc** phải gắn **Styles** (tại thẻ `Home` → nhóm `Styles`):

| Cấp độ Style | Vai trò trong báo cáo / đồ án | Ví dụ phân cấp chuẩn | Cấp độ hiển thị trên TOC |
| :--- | :--- | :--- | :---: |
| **`Heading 1`** | Tên Chương lớn, hoặc các phần độc lập ngang cấp chương (Lời mở đầu, Kết luận, Tài liệu tham khảo) | `CHƯƠNG 1: TỔNG QUAN HỆ SINH THÁI TẦNG MẶT TRỜI` | Level 1 |
| **`Heading 2`** | Các mục lớn bên trong một chương | `1.1. Đặc điểm quang học vùng nước 0–200m` | Level 2 |
| **`Heading 3`** | Các tiểu mục chi tiết bên trong mục lớn | `1.1.1. Sự hấp thụ bước sóng đỏ và cam` | Level 3 |
| **`Normal`** | Toàn bộ các đoạn văn bản diễn giải nội dung bình thường | Nội dung đoạn văn căn đều `Justify`, cỡ `13 pt` | Không đưa vào TOC |

**Cách tùy biến giao diện Heading đồng loạt (Modify Style):**
Mặc định `Heading 1` của Word có màu xanh dương và phông *Calibri Light*. Thay vì sửa từng tiêu đề một, bạn chỉ cần **nhấp chuột phải vào ô `Heading 1`** trên thanh `Home` → chọn **Modify...** → chỉnh lại phông `Times New Roman`, cỡ `16 pt`, `Bold`, màu đen `Automatic`, `Paragraph Spacing Before 12 pt / After 6 pt` → nhấn **OK**. Lập tức toàn bộ các tiêu đề `Heading 1` trong cả cuốn báo cáo 100 trang sẽ đổi định dạng đồng bộ trong 1 giây!

> [!TIP]
> Mở **Navigation Pane** (`View` → đánh dấu `Navigation Pane` → thẻ `Headings`) trong suốt quá trình viết báo cáo. Bạn không chỉ kiểm tra ngay được xem có dòng văn bản thường nào vô tình bị dính `Heading` hay không, mà còn có thể **nắm kéo một mục `Heading` trên Navigation Pane thả lên/xuống** để đảo vị trí cả chương văn bản một cách an toàn!

---

## 3.2. Đánh số đề mục đa cấp tự động (Multilevel List)

Để Word tự động đánh số `1.` → `1.1.` → `1.1.1.` mỗi khi bạn chọn `Heading 1 / 2 / 3` (và tự đánh số lại khi bạn chèn thêm mục mới ở giữa), hãy thực hiện liên kết **Multilevel List với Heading**:

1. Đặt con trỏ tại tiêu đề `Heading 1` đầu tiên của phần nội dung.
2. Vào thẻ **Home** → nhóm **Paragraph** → nhấn biểu tượng **Multilevel List** (nằm cạnh *Bullets* và *Numbering*).
3. Trong thư viện hiện ra (**List Library**), chọn mẫu có ghi sẵn chữ mờ **`1 Heading 1` — `1.1 Heading 2` — `1.1.1 Heading 3`**.
4. Nếu muốn chữ "CHƯƠNG 1." thay vì chỉ số "1.", bạn vào lại **Multilevel List** → **Define New Multilevel List...** → chọn cấp `1`, gõ thêm chữ `CHƯƠNG ` vào trước số `1` trong ô *Enter formatting for number*, và tại mục *Follow number with* (nhấn nút **More >>** nếu chưa thấy) chọn **Space** thay vì *Tab character* để khoảng cách cân đối.

Riêng các mục ngang cấp chương nhưng không đánh số thứ tự như `LỜI CẢM ƠN`, `MỞ ĐẦU`, `KẾT LUẬN`, `TÀI LIỆU THAM KHẢO`: sau khi áp dụng `Heading 1`, bạn chỉ cần nhấn tắt nút **Numbering** (hoặc nhấn `Backspace` một lần ngay đầu dòng) để bỏ con số đi mà vẫn giữ nguyên bản chất `Heading 1` cho Mục lục!

---

## 3.3. Phân biệt Page Break và Section Break (Đánh số trang La Mã & Ả Rập)

Đây là kỹ thuật phân định trình độ dàn trang chuyên nghiệp trong các bài báo cáo đại học và doanh nghiệp. Tại sao khi xóa số trang ở **Trang bìa**, toàn bộ số trang của cả báo cáo cũng mất sạch? Vì mặc định toàn bộ file Word chỉ nằm trong **1 phân vùng (Section)** duy nhất và có chung một bộ *Header/Footer*.

Hãy phân biệt rõ hai công cụ ngắt tại thẻ **Layout** → **Breaks**:

| Tiêu chí so sánh | **Page Break** (`Ctrl + Enter`) | **Section Break (Next Page)** |
| :--- | :--- | :--- |
| **Bản chất** | Chỉ đẩy văn bản sang đầu trang mới nhưng **vẫn thuộc cùng một Section**. | Vừa sang trang mới, vừa **chia tài liệu thành 2 Section độc lập** hoàn toàn. |
| **Header / Footer & Số trang** | Dùng chung Header, Footer và chuỗi số trang liên tục với trang trước. | Có thể ngắt liên kết (**Link to Previous**) để đặt Header/Footer khác nhau, hoặc đánh lại số trang từ `1`. |
| **Hướng giấy (Portrait / Landscape)** | Đổi hướng giấy sẽ làm xoay cả tài liệu. | Cho phép xoay ngang **duy nhất 1 trang bảng biểu lớn** (`Landscape`) ở giữa các trang dọc (`Portrait`)! |
| **Khi nào sử dụng?** | Ngắt kết thúc Chương 1 để Chương 2 bắt đầu ở đầu trang mới. | Tách **Trang bìa** \| **Phần đầu (Mục lục: `i, ii, iii`)** \| **Phần nội dung chính (`1, 2, 3...`)**. |

**Quy trình 4 bước đánh số trang chuẩn học thuật (Bìa không số → Mục lục `i, ii` → Nội dung `1, 2, 3`):**
1. **Chia 3 Section:** Đặt con trỏ cuối Trang bìa → `Layout → Breaks → Section Breaks: Next Page` (tạo Section 2 cho Lời mở đầu & Mục lục). Đặt con trỏ cuối trang Mục lục → tiếp tục chọn `Section Breaks: Next Page` (tạo Section 3 cho Chương 1 trở đi).
2. **Ngắt dây xích liên kết (`Link to Previous`):** Nhấp đúp vào vùng chân trang (**Footer**) của Section 2 → trên thẻ **Header & Footer**, nhấn **tắt nút `Link to Previous`** (đang sáng đậm). Cuộn xuống Footer của Section 3 → tiếp tục **tắt nút `Link to Previous`** một lần nữa!
3. **Đánh số La Mã cho Section 2:** Đặt con trỏ tại Footer của Section 2 → `Insert → Page Number → Format Page Numbers...` → chọn kiểu `i, ii, iii...` → chọn **Start at: `i`** → `OK` → sau đó chọn `Page Number → Bottom of Page` để hiển thị số.
4. **Đánh số Ả Rập từ 1 cho Section 3:** Đặt con trỏ tại Footer của Section 3 → `Insert → Page Number → Format Page Numbers...` → chọn kiểu `1, 2, 3...` → chọn **Start at: `1`** → `OK`. Kiểm tra lại Trang bìa (Section 1): hoàn toàn sạch bóng số trang!

> [!WARNING]
> Thao tác **tắt nút `Link to Previous`** ở bước 2 là chốt chặn quan trọng nhất! Nếu bạn quên tắt nút này ở Section 3 mà xóa hoặc đổi định dạng ở Section 3, nó sẽ kéo ngược lên làm hỏng luôn phần đánh số của Section 2 và Trang bìa. Hãy luôn bật ký tự ẩn `¶` ở thẻ `Home` để nhìn thấy rõ dòng chữ `=== Section Break (Next Page) ===` trước khi thao tác xóa sửa.

---

## 3.4. Chèn và Cập nhật Mục lục tự động (Table of Contents)

Khi hệ thống `Heading 1, 2, 3` và số trang đã hoàn chỉnh, việc tạo mục lục dài 2 trang chỉ tốn đúng **5 giây**:

1. Đặt con trỏ tại trang trống dành riêng cho Mục lục (thuộc Section 2).
2. Vào thẻ **References** → nhóm **Table of Contents** (góc ngoài cùng bên trái) → nhấn **Table of Contents**.
3. Chọn **Automatic Table 1** hoặc **Automatic Table 2** (hoặc chọn **Custom Table of Contents...** nếu bạn muốn quy định chính xác số cấp hiển thị *Show levels: 3*, chọn kiểu đường chấm *Tab leader*, và chỉnh phông chữ qua nút *Modify...*).
4. Sửa dòng tiêu đề mặc định `Contents` thành **`MỤC LỤC`** (căn giữa, chữ in hoa đậm).

**Cách cập nhật Mục lục khi chỉnh sửa bài (Update Table):**
Mục lục trong Word không tự nhảy tức thời từng giây khi bạn gõ chữ, mà cập nhật theo lệnh. Trước khi xuất PDF hoặc nộp bài, hãy nhấp chuột vào bảng Mục lục → nhấn nút **Update Table** ở góc trên khung mục lục (hoặc nhấn phím **`F9`**) và chọn một trong hai chế độ:
- **Update page numbers only:** Chỉ cập nhật lại con số trang ở cột phải (dùng khi bạn chỉ thêm/bớt đoạn văn làm trôi trang nhưng không sửa tên các đề mục, giữ nguyên các chỉnh sửa phông chữ trên mục lục nếu có).
- **Update entire table:** Quét lại toàn bộ tài liệu để cập nhật cả đề mục mới thêm, đề mục vừa xóa/đổi tên lẫn số trang (khuyên dùng sau khi biên tập cấu trúc chương mục).

> [!IMPORTANT]
> Tuyệt đối không đặt định dạng `Heading 1` cho chính dòng chữ tiêu đề **`MỤC LỤC`**! Nếu làm vậy, mục lục sẽ tự đưa chính chữ "MỤC LỤC ........ i" vào bên trong... bảng mục lục. Hãy để dòng chữ `MỤC LỤC` ở style `Normal` (hoặc `TOC Heading`) rồi căn giữa và in đậm bình thường.

---

## 3.5. Chú thích tự động (Caption), Tham chiếu chéo (Cross-reference), Danh mục Hình/Bảng và Xuất sang PowerPoint bằng AI

Trong các báo cáo khảo sát hải dương học, khóa luận hay hồ sơ dự án dài hàng chục trang, ngoài Mục lục chương mục, bạn luôn phải gắn nhãn và quản lý hàng chục hình chụp rạn san hô, sơ đồ độ sâu và bảng số liệu đo đạc. Nếu tự gõ tay *"Bảng 2.1"* hay *"xem Hình 3.2"*, chỉ cần chèn thêm một ảnh mẫu vật mới ở Chương 1 là toàn bộ số thứ tự phía sau lập tức sai lệch dây chuyền.

### 3.5.1. Gắn nhãn tự động (`Insert Caption`), Tham chiếu chéo (`Cross-reference`) và Danh mục Hình/Bảng

| Công cụ tại thẻ `References` | Thao tác chuẩn trên Word | Lợi ích thực tế khi biên tập báo cáo dài |
| :--- | :--- | :--- |
| **1. `Insert Caption`** *(Chú thích tự động)* | Chọn hình hoặc bảng → `References → Insert Caption` → chọn nhãn (`New Label...` để tạo nhãn tiếng Việt **`Hình`** hoặc **`Bảng`**) → chọn vị trí (*Above selected item* cho **Bảng**, *Below selected item* cho **Hình**) → gõ tên mô tả → `OK`. Có thể bấm `Numbering...` và tích *Include chapter number* để tự sinh dạng `Hình 1.1`, `Bảng 2.3`. | Tự động đánh lại số thứ tự toàn bộ hình/bảng phía sau mỗi khi bạn chèn thêm hoặc xóa bớt một đối tượng ở giữa bài. |
| **2. `Cross-reference`** *(Tham chiếu chéo động)* | Đặt con trỏ trong lời văn (ví dụ sau chữ *"như minh họa tại "*) → `References → Cross-reference` → chọn *Reference type* là `Hình` hoặc `Bảng`, mục *Insert reference to* chọn **`Only label and number`** → chọn đúng đối tượng → `Insert`. | Chèn liên kết động (`Hình 2.3`) bám sát nhãn gốc; lời văn và số thứ tự hình/bảng không bao giờ bị lệch nhau khi biên tập. |
| **3. `Insert Table of Figures`** *(Danh mục Hình ảnh / Bảng biểu)* | Đặt con trỏ tại trang trống sau Mục lục (Section 2) → `References → Insert Table of Figures` → tại *Caption label* chọn **`Hình`** (tạo *Danh mục Hình ảnh*) hoặc **`Bảng`** (tạo *Danh mục Bảng biểu*) → `OK`. | Khởi tạo tức thì Danh mục Hình ảnh và Danh mục Bảng biểu kèm đường chấm dẫn tới đúng số trang chỉ trong 5 giây. |

> [!TIP]
> Trước khi xuất PDF nộp báo cáo, hãy nhấn **`Ctrl + A`** (chọn toàn bộ tài liệu) rồi nhấn **`F9`** (trên laptop là `Fn + F9`) để Word đồng loạt cập nhật **Mục lục**, **Danh mục Hình/Bảng**, toàn bộ số thứ tự **Caption** và mọi liên kết **Cross-reference** chỉ trong một lệnh!

### 3.5.2. Vì sao Heading Styles chuẩn giúp AI chuyển báo cáo Word thành dàn ý PowerPoint?

Hệ thống `Heading 1 / Heading 2 / Heading 3` không chỉ là dây neo định vị ở độ sâu **65m** cho Mục lục, mà còn là **bản đồ cấu trúc (*semantic outline*)** để các công cụ AI hiện đại đọc hiểu tài liệu ngay lập tức:

- **Microsoft 365 Copilot (`Create a presentation from file`) & Word for the Web (`File → Export → Export to PowerPoint presentation`):** Tự động ánh xạ `Heading 1` thành **Trang chuyển chương (Section Slide)**, `Heading 2` thành **Tiêu đề từng Slide nội dung**, và các mục `Heading 3` hoặc ý chính bên dưới thành **nội dung tóm tắt trên Slide**.
- **ChatGPT / Claude / Gemini:** Khi bạn đưa vào file `.docx` đã gắn Heading đúng chuẩn (thay vì bôi đậm thủ công ở style `Normal`), AI phân biệt rõ chương lớn, mục con và kết luận, nhờ đó rút gọn báo cáo khảo sát 30 trang thành bộ dàn ý 10–12 Slide rõ ràng mà không trộn lẫn số liệu giữa các trạm đo.

---

## 3.6. Ứng dụng AI hỗ trợ nhanh và cách tự kiểm tra

Bạn có thể tận dụng AI theo **khung đặt lệnh 4 thành phần CGSE** (*Context – Goal – Source – Expectations*) để rà soát tính logic của cây đề mục trước khi gắn Style, hoặc chuyển nhanh cấu trúc Heading của báo cáo Word sang dàn ý Slide thuyết trình.

**Ví dụ Prompt mẫu theo khung CGSE (kiểm tra cấu trúc Heading & chuyển sang dàn ý PowerPoint):**

```text
[Context] Tôi đã hoàn thiện báo cáo khảo sát Tầng Mặt Trời (0-200m) dài 25 trang trên Microsoft Word có gắn đầy đủ Heading 1, Heading 2 và Heading 3, chuẩn bị báo cáo trước hội đồng trong 10 phút.
[Goal] Dựa trên cây đề mục dưới đây, hãy (1) chỉ ra các mục bị trùng ý hoặc chưa song song về cấu trúc ngữ pháp, và (2) đề xuất dàn ý 10 Slide PowerPoint ánh xạ trực tiếp từ các Heading hiện có.
[Source] <Dán danh sách đề mục trích từ Mục lục hoặc Navigation Pane (đã ẩn thông tin nội bộ nhạy cảm)>
[Expectations] Chia rõ 2 phần: Bảng đề xuất chỉnh sửa Heading (tối đa 3 cấp) và Bảng ánh xạ Slide (Số Slide | Heading nguồn | Tối đa 3 ý trọng tâm). Không tự bịa thêm số liệu đo đạc hoặc chương mục không có trong báo cáo gốc.
```

**Quy trình tự kiểm tra bắt buộc (mọi đầu ra AI chỉ là bản nháp):**

1. **Kiểm tra cấu trúc trực tiếp trên `Navigation Pane`:** Mở `View → Navigation Pane → Headings` để xác nhận mọi tiêu đề nằm đúng cấp `Heading 1 / 2 / 3`, không có đoạn văn thường lọt vào Mục lục và tiêu đề `MỤC LỤC` vẫn giữ ở style `Normal` / `TOC Heading`.
2. **Cập nhật toàn bộ trường tự động:** Nhấn **`Ctrl + A`** rồi **`F9`** (chọn *Update entire table* cho Mục lục và Danh mục Hình/Bảng), sau đó quét nhanh toàn bài đảm bảo không có dòng báo lỗi `Error! Reference source not found.` ở các `Cross-reference`.
3. **Đối chiếu nguồn gốc sơ cấp trước khi dựng Slide:** So sánh từng ý trong dàn ý AI đề xuất với báo cáo Word gốc; loại bỏ ngay những nhận định hoặc con số AI diễn giải vượt quá dữ liệu khảo sát thực tế.

---

## Tóm tắt nhanh tại trạm lặn

- **Heading Styles là nền móng bắt buộc:** Chỉ những dòng được gắn `Heading 1, 2, 3` (hoặc cấp Outline tương ứng) mới được Word tự động trích xuất vào bảng Mục lục, `Navigation Pane` và giúp công cụ AI nhận diện cấu trúc khi chuyển báo cáo sang PowerPoint.
- **Tùy biến qua `Modify Style`:** Nhấp chuột phải vào Style trên thanh `Home` → `Modify` để đồng bộ phông chữ, màu sắc và khoảng cách cho toàn bộ tiêu đề cùng cấp trong cả cuốn báo cáo.
- **`Page Break` khác hẳn `Section Break`:** Dùng `Ctrl + Enter` để sang trang bình thường; dùng `Layout → Breaks → Next Page` kết hợp tắt **`Link to Previous`** khi cần tách số trang hoặc xoay ngang 1 trang bảng biểu lẻ.
- **Quản trị hình/bảng chuyên nghiệp:** Dùng `Insert Caption`, `Cross-reference` và `Insert Table of Figures`, sau đó nhấn `Ctrl + A` rồi `F9` để cập nhật đồng bộ toàn bộ Mục lục, Danh mục và tham chiếu chéo trước khi xuất PDF.
- **Dùng AI theo khung CGSE để rà soát đề mục và tạo dàn ý Slide:** Luôn coi kết quả AI là bản nháp cần kiểm chứng lại trên `Navigation Pane` và đối chiếu trực tiếp với báo cáo gốc.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Sau khi chèn Mục lục tự động xong, bạn phát hiện một đoạn văn bản dài 5 dòng ở Chương 2 vô tình bị lọt hẳn vào trong bảng Mục lục. Nguyên nhân và cách sửa đúng nhất là gì?
- A. Xóa dòng đó trực tiếp trong bảng Mục lục bằng phím `Backspace`.
- B. Giữ phím `Ctrl` và nhấp chuột vào đoạn bị lỗi ngay trên Mục lục để nhảy tới vị trí gốc ở Chương 2, chuyển đoạn đó về style `Normal`, sau đó quay lại Mục lục chọn `Update Table → Update entire table`.
- C. Xóa toàn bộ bảng Mục lục và gõ lại bằng tay.
- D. Tắt chế độ `Link to Previous` ở chân trang Chương 2.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B.**

- Đoạn văn bị lọt vào Mục lục là do vô tình bị gắn nhầm `Heading 1/2/3`. Nếu bạn chỉ xóa chữ trực tiếp trong bảng Mục lục (phương án A), lần sau bấm `Update entire table` lỗi đó sẽ hiện lại y nguyên. Phải sửa tận gốc bằng cách trả đoạn văn đó về style `Normal` rồi cập nhật lại bảng Mục lục.
</details>

### Câu 2: Trong một báo cáo 20 trang dọc (`Portrait`), trang số 12 chứa một bảng thống kê 14 cột rất rộng nên bạn muốn xoay ngang (`Landscape`) duy nhất trang 12, còn trang 1–11 và 13–20 vẫn giữ khổ dọc. Bạn phải làm gì?
- A. Bôi đen bảng ở trang 12 rồi chọn `Layout → Orientation → Landscape`.
- B. Đặt `Page Break` (`Ctrl + Enter`) ở đầu và cuối trang 12, sau đó chọn `Landscape`.
- C. Chèn `Section Break (Next Page)` ở cuối trang 11 và cuối trang 12 để cô lập trang 12 thành một Section riêng, sau đó đặt con trỏ tại trang 12 và chọn `Layout → Orientation → Landscape`.
- D. Phải tách trang 12 ra lưu thành một file Word riêng biệt.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C.**

- Thuộc tính hướng giấy (`Orientation`) áp dụng theo từng **Section**. Việc đặt hai chốt chặn `Section Break (Next Page)` trước và sau trang 12 giúp tách trang 12 thành một Section độc lập, nhờ đó khi chuyển sang `Landscape` các trang trước và sau vẫn giữ nguyên hướng dọc `Portrait`.
</details>

### Câu 3: Khi muốn đánh số trang từ `1` bắt đầu tại Chương 1 (nằm ở trang thứ 4 của file, sau Trang bìa và Mục lục), thao tác nào sau đây BẮT BUỘC phải thực hiện sau khi đã chèn `Section Break (Next Page)` trước Chương 1?
- A. Nhấp đúp vào Footer của Chương 1, tắt nút `Link to Previous`, sau đó vào `Page Number → Format Page Numbers` chọn `Start at: 1`.
- B. Đánh dấu chọn `Different Odd & Even Pages` trong thẻ `Header & Footer`.
- C. Dùng `Text Box` vẽ con số `1` đè lên góc trang Chương 1.
- D. Chuyển Chương 1 sang style `Heading 2`.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: A.**

- Tắt `Link to Previous` giúp tách rời Footer của Section Chương 1 khỏi các trang phía trước (để khi xóa số trang ở Trang bìa không ảnh hưởng đến Chương 1), và `Format Page Numbers → Start at: 1` buộc bộ đếm trang bắt đầu lại từ `1` thay vì đếm tiếp là trang `4`.
</details>
