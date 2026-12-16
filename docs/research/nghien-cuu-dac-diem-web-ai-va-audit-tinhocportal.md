# Nghiên cứu Đặc điểm Web do AI Tạo ra (*AI Slop*) & Báo cáo Audit Thiết kế cho TinHocPortal

> **Ngày thực hiện:** 2026-12-07  
> **Mục tiêu:** Hệ thống hóa các dấu hiệu nhận diện trang web do AI tạo ra trên 3 trụ cột (**Thị giác/UI**, **Copywriting/Nội dung**, **UX & Kỹ thuật Frontend**), đối chiếu thực tế với các nền tảng giáo dục Khoa học Máy tính được thiết kế thủ công xuất sắc, từ đó lập **Bộ Checklist Chống "Mùi AI"** và **Bảng Audit + Đề xuất Cải thiện** riêng cho dự án **TinHocPortal (CSE122)** (chưa can thiệp mã nguồn).

---

## Tóm tắt Điều hành (*Executive Summary*)

Các trang web do AI tạo ra (dù bằng coding agent như v0, Bolt, Lovable, Cursor, Claude/GPT hay các trình tạo web AI không cần code) thường mang một "dấu vân tay" rất dễ nhận ra — cộng đồng thiết kế gọi là **"AI design slop"**. Nguyên nhân gốc rễ không phải vì AI tạo ra giao diện xấu về mặt kỹ thuật, mà do **hồi quy thống kê về giá trị trung bình (*statistical regression to the mean*)**: khi được yêu cầu thiết kế một trang web "hiện đại, chuyên nghiệp", mô hình ngôn ngữ sẽ chọn tổ hợp bố cục, bảng màu, font chữ và giọng văn xuất hiện nhiều nhất trong tập huấn luyện (chủ yếu là landing page SaaS mẫu dùng Tailwind/shadcn). Kết quả là giao diện *sạch sẽ, đúng chuẩn mẫu nhưng vô hồn, na ná nhau và dễ lộ lỗi tinh vi ở những chỗ cần sự kiểm chứng thực địa bằng mắt*.

Khi đối chiếu **TinHocPortal** trực tiếp trên trình duyệt (ở cả chế độ `Standard` / `Ocean`, giao diện `Dark` / `Light`, cùng các trang đại diện Khách – Học viên – Giảng viên) với 3 nền tảng học tập CS do con người thiết kế tinh tế (`Brilliant`, `Exercism`, `Harvard CS50x`), kết quả cho thấy:

- **Điểm mạnh cốt lõi của TinHocPortal:** Nội dung sư phạm bám sát môn `CSE122` (Word Styles, Mail Merge, Excel công thức, PowerPoint Slide Master), cấu trúc phân quyền 3 vai trò rõ ràng, đặc biệt trang bài học (`student-lesson-view.html`) có thành phần học chủ động rất giá trị (câu hỏi tự kiểm tra kèm giải thích, chọn mức độ tự tin 1–5, sandbox thử công thức, ghi nhớ bản chất).
- **Nhóm "dấu hiệu web AI" & lỗi kỹ thuật nổi bật đang làm giảm độ tin cậy:**
  1. **Lỗi hiển thị/tương phản nghiêm trọng (P0):** Thanh tiến độ `.progress__bar` bị trống hoàn toàn (`0×0px`) do gắn vào thẻ `<span>` inline thiếu `display: block`; thẻ đọc bài `.reading-card` nền trắng `#fff` đặt giữa nền tối `#0d1117` khiến chữ bảng `<td>` (màu `#e2e8f0`) gần như tàng hình trên nền trắng (tỷ lệ tương phản ~`1.24:1`); bảng `.table-wrap--light` trắng chói lạc lõng trên Dashboard Giảng viên.
  2. **Khung giao diện & ngôn ngữ thị giác đậm công thức mẫu AI (P1):** Trang chủ theo đúng "xương sống SaaS AI" (pill eyebrow → H1 2 dòng → card preview giả lập bên phải → dải 4 con số → lưới 3 card → 2 card so sánh → lưới 4 bước `01–04`); lưới 5 chương nhét vào 3 cột để trống ô thứ 6 với header gradient rỗng cao `112px` lặp màu Tailwind Indigo/Teal; chế độ **Biển sâu (Ocean)** hiện mới dừng ở đổi vài dòng chữ mà gần như không đổi trải nghiệm thị giác.
  3. **Dấu hiệu "nửa động nửa tĩnh" & phình CSS kiểu sinh mã cộng dồn (P1–P2):** Dữ liệu KPI cập nhật động nhưng bỏ quên phụ đề tĩnh gây mâu thuẫn (`03 bài chờ chấm` nhưng phụ đề ghi `4 bài đến hạn hôm nay`); `student-lesson-view.html` bài PowerPoint lại nhúng Sandbox Excel/Mail Merge; 3 cụm nút "thao tác nhanh" trùng lặp trên Dashboard Giảng viên; tệp `css/style.css` phình lên **6.579 dòng** với 51 giá trị màu trắng cứng `#fff`/`#ffffff` và `--font-mono` khai báo nhầm thành `"Roboto"`.

---

## Phần 1 — Giải phẫu Các Đặc điểm Nhận diện "Web AI" (*AI Slop*)

Một dấu hiệu đơn lẻ có thể chỉ là xu hướng thiết kế hợp lý. Tuy nhiên, một trang web mang **"mùi AI"** rõ rệt khi hội tụ đồng thời nhiều đặc điểm ở cả 3 trụ cột dưới đây.

### 1.1. Trụ cột 1: Thị giác & Bố cục UI (*Visual & Layout Tells*)

| Nhóm dấu hiệu | Biểu hiện đặc trưng của Web AI | Vì sao gây cảm giác "giả" / thiếu chuyên nghiệp |
| :--- | :--- | :--- |
| **1. Khung xương Landing Page công thức cứng** | Hero có pill badge nhỏ phía trên + H1 2 dòng + 2 nút CTA + card mockup nổi bên phải → dải 4 con số thống kê → lưới 3 card tính năng → 2 card so sánh → lưới 4 bước đánh số `01–04` → CTA cuối trang. | Người dùng đã thấy khung này ở hàng nghìn trang SaaS/startup sinh bằng AI; trang web mất ngay bản sắc riêng của lĩnh vực (ví dụ: cổng giáo dục lại giống trang bán phần mềm). |
| **2. Hội chứng "Dark Mode + Gradient Chàm/Tím/Teal"** | Nền tối xanh đen (`#0d1117`/`#11161f`) đi kèm gradient chàm–tím (`#3730a3 → #2563eb`, `#312e81 → #4f46e5`) hoặc xanh ngọc kèm đốm sáng mờ (*radial glow orb*) sau card/hero. | Đây là bảng màu mặc định của Tailwind CSS và shadcn/ui mà các LLM chọn nhiều nhất khi không được chỉ định hệ màu thương hiệu. |
| **3. "Card hóa mọi thứ" & Lưới 3 cột máy móc** | Bọc mọi đoạn thông tin vào khung bo góc `16px` có viền `1px` mờ; ép mọi danh sách vào lưới 3 cột ngay cả khi dữ liệu có 5 mục (tạo ra ô trống vô duyên ở hàng cuối). | Không dùng khoảng trắng và phân cấp chữ (*typographic hierarchy*) để nhóm thông tin; thiết kế bị dẫn dắt bởi khuôn lưới thay vì nội dung thật. |
| **4. Header ảnh bìa gradient rỗng & Glyph thay thế** | Banner đầu card cao `110–140px` chỉ chứa nền gradient, 1 vòng tròn mờ góc phải, 1 badge và 1 icon/chữ cái (`Aa`, `Σ`, hình chữ nhật vẽ bằng CSS). | Chiếm nhiều diện tích màn hình nhưng không truyền tải thông tin thực (không có ảnh màn hình sản phẩm, sơ đồ thật hay mục lục bài học). |
| **5. Đơn điệu Typography** | Chỉ dùng một font sans-serif an toàn duy nhất (`Inter`, `Roboto`, `Geist`) cho toàn bộ trang, không có sự tương phản sắc thái giữa tiêu đề và nội dung; đôi khi áp mánh lới in nghiêng 1 từ serif trong H1 để tạo vẻ "editorial" giả tạo. | Thiếu giọng điệu thị giác; mọi tiêu đề, nhãn và số liệu có cảm giác phẳng và giống giao diện mặc định trình duyệt/template. |
| **6. Cắt chữ lửng lơ (*Clamped Ellipsis*)** | Ép mọi mô tả trong card thành 2 dòng đều tăm tắp bằng `-webkit-line-clamp` khiến chữ bị cắt ngang giữa từ/ý (`xử...`, `trình...`, `bản...`). | AI ưu tiên độ đều hình học của các card hơn là khả năng đọc trọn vẹn thông tin của người dùng. |

### 1.2. Trụ cột 2: Nội dung & Copywriting (*The "LLM Voice"*)

1. **Lạm dụng dấu gạch ngang dài (`—`) và dấu chấm giữa (`•`):** LLM rất chuộng dùng `—` để nối mệnh đề tạo nhịp kịch tính và `•` để ghép danh sách thông số trên một dòng (`Không yêu cầu kinh nghiệm • Lộ trình 5 chương chuẩn • ...`).
2. **Câu ngắn giật cục & đối xứng máy móc (*Staccato & Contrast Framing*):** Tiêu đề hai vế đối xứng theo công thức `"Hiểu rõ X. Làm được từ Y."`, `"Một chương trình, ba kỹ năng cốt lõi"`, `"Hai chế độ học tập, một chuẩn đầu ra"`, hoặc `"Không chỉ là X — mà là Y"`.
3. **Luật bộ ba (*Rule of Three*) & từ khóa sáo rỗng:** Liệt kê lợi ích theo cụm 3 tính từ/động từ đều nhịp (*"hiểu, luyện, kiểm tra và ghi nhớ"*, *"trực quan, mạch lạc, hiệu quả"*), nói nhiều về cảm giác tốt đẹp nhưng ít chi tiết cụ thể người học sẽ thực sự làm gì.
4. **Nhãn Eyebrow viết hoa lặp lại điều hiển nhiên:** Đặt một dòng nhãn viết hoa nhỏ ngay trên tiêu đề nói lại đúng điều người dùng đã thấy (`CHẾ ĐỘ MẶC ĐỊNH` phía trên `Học thông thường`, `KHÔNG GIAN GIẢNG VIÊN` phía trên `Chào cô Trần Thu Hà`).
5. **Mâu thuẫn ngữ nghĩa giữa copy marketing và chương trình thật:** Khi AI viết landing page tách rời dữ liệu thật, các con số hoặc danh mục dễ vênh nhau (ví dụ: quảng bá 3 kỹ năng Word/Excel/PowerPoint với `6 + 7 + 5 = 18` bài thực hành trong khi chương trình thực tế có 5 chương gồm cả Hệ điều hành, Mạng, An toàn thông tin và Thuật toán).

### 1.3. Trụ cột 3: UX, Tương tác & Kỹ thuật Frontend (*Engineering & Craft Tells*)

1. **Chuyển đổi Dark/Light Mode chắp vá (*Half-baked Theming*):** Gắn một bảng trắng (`#ffffff`) hoặc thẻ đọc bài trắng trực tiếp vào giao diện nền tối mà quên kiểm tra kế thừa màu chữ (`var(--c-text)` màu sáng đè lên nền trắng gây hỏng tương phản WCAG).
2. **Lỗi CSS/HTML tinh vi do "viết mã mù" (không kiểm tra bằng mắt):**
   - Áp `width: 100%; height: 100%` lên thẻ `<span>` (mặc định là `display: inline`) khiến thanh tiến độ bị xẹp về `0×0px`.
   - Reset `a { color: inherit; text-decoration: none; }` toàn cục nhưng quên định nghĩa kiểu cho link nằm trong đoạn văn bản, khiến liên kết tàng hình giữa văn bản thường.
   - Tải Google Font `Roboto Mono` nhưng khai báo biến `--font-mono` trỏ về `"Roboto"`.
3. **Trạng thái dữ liệu "nửa động nửa tĩnh" (*Half-wired Prototype*):** JavaScript chỉ cập nhật phần số lớn trong thẻ KPI nhưng bỏ sót phần chú thích tĩnh phía dưới hoặc các thẻ cùng màn hình, tạo ra dữ liệu tự mâu thuẫn.
4. **Tính năng theo chủ đề dừng ở "lớp sơn" (*Shallow Reskin*):** Tạo công tắc chuyển chế độ (ví dụ Standard vs. Ocean) nhưng CSS vô hiệu hóa phần đồ họa đặc trưng, khiến việc chuyển chế độ chỉ đổi vài chuỗi chữ thay vì mang lại công cụ hay bố cục khác biệt thực sự.
5. **Lạm phát điều hướng (*Chrome Inflation*):** Đặt nhiều cụm nút thao tác nhanh trùng lặp ý nghĩa trên cùng một màn hình (trên thanh sidebar, thanh ngang trên đầu H1, nút cạnh H1, và cả một card `Thao tác nhanh` riêng) vì mỗi lần prompt thêm tính năng AI lại chèn thêm một khu vực nút mới.
6. **Phình to CSS cộng dồn (*Append-only CSS Bloat*):** Tệp CSS tăng lên hàng nghìn dòng do mỗi lượt sinh mã lại viết thêm class mới (`.course-card`, `.chapter-card`, `.udacity-card`, `.dag-chapter-card`, `.tier-card`, `.roadmap-card`) thay vì tái sử dụng hệ thống token gọn gàng; tên class thậm chí lộ nguồn cảm hứng mẫu (như `.udacity-card`).

---

## Phần 2 — Đối chứng Thực địa: 3 Nền tảng Học tập CS Thiết kế Thủ công

Để không rơi vào bẫy "chỉ trích nhưng không có chuẩn đích", quá trình nghiên cứu đã khảo sát trực tiếp qua trình duyệt 3 nền tảng học Khoa học Máy tính được đánh giá cao về độ tinh tế thiết kế:

### 2.1. Brilliant (`https://brilliant.org/`) — Chuẩn mực EdTech tương tác hiện đại
- **Thị giác & Typography:** Dùng nền giấy trắng ấm (`#F6F5F1`) và mực gần đen kết hợp một màu nhấn xanh lục bảo duy nhất cho nút chính — nói không với dark mode phát sáng hay gradient tím. Ghép có chủ đích **font Serif trang trọng** cho tiêu đề chính với **Sans-serif** sạch cho giao diện điều khiển.
- **Sản phẩm thật thay cho mockup giả:** Khu vực Hero không vẽ một chiếc "thẻ tiến độ giả" mà xòe 7 thẻ bài học có hình minh họa bài toán thật (lưới phân số, mã Python đệ quy, đồ thị, vòng tròn lượng giác), tiếp nối bằng bộ khám phá chủ đề có thể chuyển tab ngay và xem mã nguồn tương tác.
- **Copywriting & UX:** Phân luồng đối tượng ngay cú nhấp đầu tiên (`I'm a learner` vs `I'm a parent or teacher`), nêu thẳng 25 chủ đề học thuật cụ thể (`Big-O notation`, `Binary search`, `The call stack`) và chứng thực kiểm chứng được (`ACS WASC`, `kidSAFE COPPA`) thay vì lời hứa chung chung.

### 2.2. Exercism (`https://exercism.org/` & `/tracks`) — Bản sắc cộng đồng lập trình rõ nét
- **Hệ minh họa gắn chặt miền nghiệp vụ:** Logo linh vật dấu ngoặc nhọn `{^_^}`, họa tiết nền lục giác đồng bộ với huy hiệu ngôn ngữ lập trình lục giác và nét chia phân đoạn vẽ tay — tạo nhận diện không thể nhầm lẫn với bất kỳ template SaaS nào.
- **Tôn trọng quy trình làm việc thật:** Trưng ảnh chụp giao diện bài tập thật (`Iteration 3`, `PASSED`) kèm câu lệnh CLI thật (`exercism download --exercise=...`), và ở trang danh mục `/tracks` dùng lưới **2 cột rộng rãi** kèm tìm kiếm, bộ lọc phân loại kỹ thuật (`Compiled`, `Interpreted`, `Functional`, `Learning Mode`) và đếm số lượng chính xác.
- **Giọng văn chân thực:** Thẳng thắn, không hoa mỹ (`"Get really good at programming."`, `"You don't know what you don't know"`).

### 2.3. Harvard CS50x (`https://cs50.harvard.edu/x/` & `/weeks/1/`) — Chuẩn mực Cổng môn Tin học Đại học
- **Tối giản học thuật triệt để:** Nền tối sử dụng thanh bên đen tuyền kết hợp cột đọc xám than, phân tách bằng đường kẻ mảnh `<hr>`, **không bóng đổ, không gradient trang trí, không card bọc thừa**.
- **Ưu tiên 100% cho hiệu suất học tập:** Mọi tài nguyên sinh viên đại học thực sự cần (Giảng viên, `Week 0`–`Week 10`, Syllabus, Academic Honesty, Gradebook, Manual Pages, Style Guide) đều nằm gọn trên thanh bên cố định trong đúng 1 cú nhấp.
- **Trang bài học giàu cấu trúc thực dụng:** Mở đầu mỗi tuần bằng danh mục từ khóa chính xác, video bài giảng thật và cây tài nguyên đầy đủ (`Audio`, `Notes`, `Slides`, `Source Code`, `Subtitles`, `Problem Set`) — không có các khối quảng cáo rườm rà đẩy nội dung học xuống dưới màn hình.

### Bảng So sánh Tổng hợp

| Tiêu chí | Web AI điển hình (*AI Slop*) | Nền tảng CS thiết kế thủ công (`Brilliant` / `Exercism` / `CS50x`) | TinHocPortal hiện tại |
| :--- | :--- | :--- | :--- |
| **Ấn tượng Hero đầu tiên** | Pill eyebrow + H1 2 dòng + card tiến độ giả lập | Bài tập thật / luồng học thật / cấu trúc tuần học ngay lập tức | Đang đi theo công thức SaaS AI (`pill` + H1 2 dòng + card tiến độ bị lỗi thanh bar) |
| **Bảng màu & Theme** | Nền tối + gradient Indigo/Teal mặc định, dễ hỏng tương phản khi trộn theme | Hệ màu nhất quán có chủ đích (giấy ấm, trắng tinh, hoặc tối tối giản 100%) | Nền tối dịu mắt nhưng dính mảng trắng `#fff` lạc tông & lỗi chữ trắng trên nền trắng ở bài giảng |
| **Hiển thị Chương trình học** | Lưới 3 cột có banner gradient rỗng + mô tả bị cắt `...` | Lưới 2 cột có lọc kỹ thuật (Exercism) hoặc mục lục chi tiết bấm mở ngay (CS50x) | 5 chương trong lưới 3 cột (dư 1 ô trống), banner gradient lặp màu, mô tả bị cắt giữa từ |
| **Độ khớp Nội dung – Tính năng** | Copy và dữ liệu demo dễ lệch pha giữa các trang | 100% số liệu, ví dụ và công cụ khớp đúng từng bài học | Có điểm lệch (3 card Office vs 5 chương CS; bài PowerPoint nhúng Sandbox Excel; KPI `03` vs phụ đề `4 bài`) |
| **Bản sắc riêng** | Dễ thay tên thương hiệu khác vào vẫn vừa | Nhận ra ngay trong 2 giây nhờ minh họa, font hoặc cấu trúc học thuật đặc trưng | Ý tưởng **2 chế độ Chuẩn / Biển sâu** rất có tiềm năng nhưng bản thể hiện giao diện mới chỉ đổi chữ |

---

## Phần 3 — Bộ Checklist Tự Kiểm Định Chống "Mùi AI" (*Anti-AI Slop Checklist*)

Dùng bộ 25 tiêu chí sau để rà soát bất kỳ trang nào trước khi bàn giao:

### A. Thị giác & Bố cục (UI Craft)
- [ ] **Phá vỡ khung SaaS mặc định:** Trang chủ có đang bám đúng chuỗi *Pill Eyebrow → H1 2 dòng → 4 stat → 3 card → 4 bước `01–04`* không? Hãy thay ít nhất 2 khối bằng bằng chứng sản phẩm thật (mô phỏng tương tác, trích đoạn bài học, mục lục bấm xem ngay).
- [ ] **Không có banner gradient rỗng:** Mọi ảnh bìa/header của card đều mang thông tin thật (sơ đồ, xem trước giao diện, tiến độ, số bài) thay vì một hình chữ nhật gradient + đốm sáng mờ.
- [ ] **Số cột khớp số dữ liệu:** Không nhét 5 mục vào lưới 3 cột để thừa 1 ô trống; ưu tiên bố cục 2 cột rộng, danh sách có cấu trúc hoặc bố cục bất đối xứng có chủ đích.
- [ ] **Giảm "bọc hộp" thừa:** Các khối thông tin liên quan được nhóm bằng khoảng trắng và cỡ chữ thay vì mọi thứ đều nằm trong `.card` bo góc + viền.
- [ ] **Typography có phân cấp và sắc thái:** Có phân biệt rõ font hiển thị/tiêu đề, font văn bản và font mã/số liệu (`Roboto Mono` thực sự được dùng cho `.mono`).
- [ ] **Icon & minh họa nhất quán:** Không trộn glyph chữ (`Aa`, `Σ`), hình vẽ CSS sơ sài và icon SVG ở cùng một hàng.
- [ ] **Không cắt cụt mô tả bằng `...`:** Mỗi đoạn mô tả card được viết ngắn gọn vừa đủ không gian để người đọc hiểu trọn ý.

### B. Copywriting & Độ bám Miền Nghiệp vụ
- [ ] **Rà soát dấu `—` và `•`:** Không dùng quá 1 dấu `—` hoặc chuỗi `•` trên cùng một khối hiển thị; thay bằng cấu trúc câu tự nhiên hoặc danh sách rõ ràng.
- [ ] **Bỏ nhãn Eyebrow thừa:** Chỉ giữ nhãn viết hoa phía trên tiêu đề khi nó cung cấp ngữ cảnh định vị thật (ví dụ: mã môn/chương), không lặp lại tiêu đề ngay bên dưới.
- [ ] **Thay lời hứa chung bằng ví dụ cụ thể:** Thay các câu kiểu *"hiểu, luyện, kiểm tra và ghi nhớ"* bằng đầu ra thật (*"Tự tạo thư mời 100 người bằng Mail Merge trong 15 phút"*).
- [ ] **Đối soát số liệu toàn trang:** Mọi con số thống kê (số chương, số bài thực hành, số bài chờ chấm) phải cộng khớp 100% giữa trang chủ, tổng quan và dashboard.
- [ ] **Không dùng tiêu đề đối xứng sáo mòn:** Rà lại các câu kiểu *"Một X, ba Y"*, *"Hai X, một Y"*, *"Hiểu rõ X. Làm được Y."* để viết tự nhiên, gần gũi với sinh viên đại học hơn.

### C. UX & Chiều sâu Trải nghiệm
- [ ] **Link trong văn bản nhìn ra ngay là bấm được:** Mọi thẻ `<a>` trong đoạn văn đều có màu nhấn rõ ràng và gạch chân (hoặc tín hiệu tương tác rõ).
- [ ] **Mỗi nút dẫn tới đúng ngữ cảnh:** 3 nút *"Xem chương →"* không cùng trỏ về 1 trang chung mà phải dẫn đúng neo chương (`#chuong-1`...) hoặc lọc sẵn đúng kỹ năng.
- [ ] **Không lặp cụm nút thao tác:** Trên một màn hình dashboard, mỗi hành động chính chỉ xuất hiện ở 1 vị trí rõ ràng thay vì lặp lại ở 3 vùng khác nhau.
- [ ] **Chủ đề/Chế độ phụ phải khác biệt thật:** Nếu có chế độ phụ (như *Biển sâu / Ocean*), sự khác biệt phải thể hiện ở công cụ/bố cục/bầu không khí trực quan (ví dụ thước đo độ sâu, bản đồ tầng biển, bảng màu đặc trưng), không chỉ đổi vài dòng văn bản.
- [ ] **Công cụ tương tác khớp đúng bài học:** Sandbox/mô phỏng nhúng trong bài nào phải phục vụ đúng kỹ năng bài đó.
- [ ] **Trạng thái dữ liệu đồng bộ 100%:** Khi JS cập nhật một giá trị động (số bài chờ chấm, tiến độ %), mọi phụ đề và trạng thái liên quan cũng cập nhật theo.

### D. Kỹ thuật Frontend & Khả năng Tiếp cận (a11y)
- [ ] **Kiểm tra trực tiếp cả Dark Mode lẫn Light Mode trên mọi trang:** Không có bảng hoặc thẻ trắng `#fff` bị bỏ quên trong Dark Mode.
- [ ] **Đạt chuẩn tương phản WCAG AA ($\ge 4.5:1$ cho chữ thường):** Đặc biệt kiểm tra bảng biểu, nút bị vô hiệu hóa (`disabled`), chú thích mờ và badge.
- [ ] **Kiểm tra hình học mọi thanh tiến độ & thành phần `<span>`:** Bảo đảm mọi phần tử cần kích thước (`width`/`height`) có `display: block` hoặc `inline-block`.
- [ ] **Không tràn hay bẻ gãy cột bảng dữ liệu:** Mã bài (`TH-W02`), ngày giờ và nút hành động có `white-space: nowrap` hoặc độ rộng cột hợp lý.
- [ ] **CSS dựa trên Semantic Token, hạn chế màu cứng & `!important`:** Không chèn màu nền `#fff` cố định cho thành phần dùng chung giữa Dark/Light.
- [ ] **Giảm chiều cao vùng giữ chỗ (*placeholder*) trống:** Không để khung video giả cao `270px` đẩy toàn bộ nội dung bài giảng chính xuống dưới màn hình.
- [ ] **Kiểm tra chiều cao form trên màn hình laptop phổ thông (`1280×720`):** Trang đăng nhập gọn trong 1 màn hình không buộc cuộn chỉ vì danh sách tài khoản demo quá dài.

---

## Phần 4 — Bảng Audit Chi tiết & Đề xuất Cải thiện cho TinHocPortal

*(Lưu ý: Mọi vị trí mã nguồn dưới đây đã được đối chiếu trực tiếp giữa trình duyệt và tệp thực tế trong kho lưu trữ; báo cáo chỉ đề xuất phương án, chưa sửa đổi mã nguồn.)*

### 4.1. Nhóm P0 — Lỗi Hiển thị & Tương phản Nghiêm trọng (Cần xử lý đầu tiên)

| # | Trang & Vị trí mã nguồn | Hiện trạng quan sát trực tiếp | Dấu hiệu Web AI / Nguyên nhân gốc | Đề xuất cải thiện cụ thể |
| :-: | :--- | :--- | :--- | :--- |
| **1** | `student-lesson-view.html` (`?lesson=ch1-08`)<br>[style.css](file:///e:/PROJECT/cse122-TinHocPortal-hoihongdau/css/style.css#L1044-L1054), [style.css](file:///e:/PROJECT/cse122-TinHocPortal-hoihongdau/css/style.css#L573) | Nội dung bài học đặt trong `.reading-card` màu trắng tinh `#fff` giữa nền tối `#0d1117`; các ô bảng `<td>` kế thừa `.table td { color: var(--c-text); }` (`#e2e8f0`) nên **chữ gần như tàng hình trên nền trắng** (tương phản ~`1.24:1`). Các nút đáp án bên trong lại tối đen, xen kẽ chấm `<hr>` lạc tông. | **Chắp vá Dark/Light Mode** — lỗi kinh điển khi AI giữ card giấy trắng từ bản thiết kế sáng nhưng chạy trên biến màu tối. | Đổi `.reading-card` sang dùng semantic token theo theme (`background: var(--c-panel); color: var(--c-text);` ở dark mode và nền trắng ấm/trắng tinh ở light mode), đồng thời chuẩn hóa màu chữ `th`/`td`, nút đáp án và đường kẻ `<hr>` bên trong theo cùng một hệ token. |
| **2** | `index.html` & `student-dashboard.html`<br>[index.html](file:///e:/PROJECT/cse122-TinHocPortal-hoihongdau/index.html#L69), [style.css](file:///e:/PROJECT/cse122-TinHocPortal-hoihongdau/css/style.css#L363-L364) | Thanh tiến độ `100%` (ở Hero) và `26%` (ở card *Tiếp tục học* của Sinh viên) hiển thị **rãnh trống hoàn toàn**, không có phần màu lấp đầy. | **Lỗi "viết mã mù" CSS/HTML**: HTML dùng `<span class="progress__bar">` (`display: inline`) nhưng CSS quên `display: block;`, làm phần tử rỗng bị xẹp về `0×0px`. | Bổ sung `display: block;` cho `.progress__bar` trong `css/style.css:364` (hoặc dùng `div` cho thanh lấp đầy) và kiểm tra lại độ tương phản màu fill trên cả Dark & Light. |
| **3** | `teacher-dashboard.html`<br>[teacher-dashboard.html](file:///e:/PROJECT/cse122-TinHocPortal-hoihongdau/pages/teacher-dashboard.html#L108-L109), [style.css](file:///e:/PROJECT/cse122-TinHocPortal-hoihongdau/css/style.css#L1457-L1467) | Bảng `Bài nộp cần chấm` dùng `.table-wrap--light` / `.table--light` tạo ra một **khối trắng `#ffffff` chói gắt** lọt thỏm giữa card tối `#1a212e`; cột bị bóp khiến mã bài gãy dòng (`TH-` / `W02`), ngày giờ và link `Xem` / `điểm` bị xuống dòng xấu, nút dưới bảng dính sát viền. | **Trộn màu cứng `#ffffff` vào Dark Mode** và thiếu tinh chỉnh tỷ lệ cột bảng theo nội dung thực. | Bỏ class ép sáng `--light` trên giao diện tối (dùng `.table-wrap` / `.table` ăn theo token theme); thêm `white-space: nowrap` cho cột Mã bài, Thời gian, Hành động và thêm `margin-top: var(--sp-4)` trước nút `Mở hàng đợi chấm bài`. |
| **4** | `index.html`<br>[index.html](file:///e:/PROJECT/cse122-TinHocPortal-hoihongdau/index.html#L154), [style.css](file:///e:/PROJECT/cse122-TinHocPortal-hoihongdau/css/style.css#L114) | Liên kết `Cài đặt trải nghiệm` trong đoạn mô tả chế độ học hoàn toàn hòa vào màu chữ phụ, không có gạch chân hay màu nhấn để biết là bấm được. | Reset toàn cục `a { color: inherit; text-decoration: none; }` nhưng thiếu luật cho liên kết nội văn (*inline prose link*). | Tạo kiểu tường minh cho link trong nội dung (ví dụ `.section-heading__desc a`, `.reading-card a`, hoặc utility `.link-inline`) với `color: var(--c-accent); text-decoration: underline; text-underline-offset: 3px;`. |

### 4.2. Nhóm P1 — Dấu hiệu "Web AI" Rõ nhất Làm Giảm Độ Tin Cậy & Tính Tự Nhiên

| # | Trang & Vị trí mã nguồn | Hiện trạng quan sát trực tiếp | Dấu hiệu Web AI / Nguyên nhân gốc | Đề xuất cải thiện cụ thể |
| :-: | :--- | :--- | :--- | :--- |
| **5** | `index.html?mode=ocean`<br>[style.css](file:///e:/PROJECT/cse122-TinHocPortal-hoihongdau/css/style.css#L3437-L3445) | Bật chế độ **Biển sâu (Ocean)** trên trang chủ gần như y hệt chế độ Standard: chỉ đổi chữ ở pill badge và 4 câu mô tả; bảng màu, cấu trúc section và card hoàn toàn không đổi. | **Tính năng chủ đề kiểu "vỏ sơn"** (*shallow reskin*): CSS chỉ có 9 luật cho `data-learning-mode="ocean"` và thậm chí tự tắt `background-image: none; --c-biolum-glow: transparent;`. | Tạo khác biệt có ý nghĩa thực sự cho Ocean trên trang chủ & dashboard: thay thẻ tiến độ tĩnh ở Hero bằng một **thước đo độ sâu 5 tầng đại dương (0–11.000m)** trực quan tương tác nhẹ, dùng bảng màu xanh hải dương phân tầng rõ (không cần neon loè loẹt) và thêm công tắc chuyển thử ngay chế độ Standard ↔ Ocean tại chỗ thay vì giấu trong trang Cài đặt. |
| **6** | `visitor-course-overview.html` & `student-dashboard.html`<br>[style.css](file:///e:/PROJECT/cse122-TinHocPortal-hoihongdau/css/style.css#L4386-L4419) | 5 chương hiển thị trong lưới **3 cột** để trống ô thứ 6; mỗi card có bìa gradient cao `112–140px` rỗng nội dung, lặp màu Indigo/Teal mặc định của Tailwind (Ch.2 trùng tông Ch.5, Ch.3 trùng Ch.4), mô tả bị cắt giữa từ (`xử...`, `trình...`) và không xem trước được danh sách bài. | **Card-grid máy móc + Banner gradient rỗng + tên class lộ mẫu `.udacity-card`**. | Học theo **Exercism** và **CS50x**: chuyển sang bố cục **danh sách học phần dạng hàng ngang hoặc lưới 2 cột cân đối** (hoặc 1 chương nổi bật đang học ở trên + lưới 2×2 cho 4 chương còn lại); bỏ banner gradient rỗng cao `112px`, thay bằng thanh mã chương tinh gọn + liệt kê trực tiếp 3–4 đầu bài học tiêu biểu bên trong mỗi chương và viết lại mô tả ngắn không bị cắt `...`. |
| **7** | `index.html`<br>[index.html](file:///e:/PROJECT/cse122-TinHocPortal-hoihongdau/index.html#L42-L147), [style.css](file:///e:/PROJECT/cse122-TinHocPortal-hoihongdau/css/style.css#L762-L767) | Toàn bộ trang chủ đi theo công thức SaaS AI quen thuộc; 3 thẻ kỹ năng chỉ nói về Word/Excel/PowerPoint với glyph `Aa`, `Σ`, khung chữ nhật vẽ CSS bị lệch tâm; cả 3 link `Xem chương →` trỏ cùng 1 URL; tổng `6+7+5=18` bài thực hành vênh với cấu trúc 5 chương thực tế (trong đó có OS, Mạng, Bảo mật, Thuật toán). | **Khung Landing Page công thức cứng + Copy tách rời chương trình thật + Glyph giữ chỗ**. | 1) Thay thế mockup tiến độ giả bên phải Hero bằng một **tương tác thử thật cực gọn** (học theo Brilliant: ví dụ 1 thẻ bài tập mẫu Mail Merge / công thức Excel có thể bấm kiểm tra ngay) hoặc mục lục 5 chương thật có thể mở nhanh.<br>2) Đồng bộ phần chương trình với **đủ 5 chương CSE122** (không chỉ 3 phần mềm Office) và gắn anchor riêng cho từng link.<br>3) Thay các glyph `Aa`/`Σ`/ô vuông CSS bằng hình minh họa giao diện/sơ đồ đồng bộ hoặc bỏ khung banner rỗng. |
| **8** | `student-lesson-view.html` (`?lesson=ch1-08`) | Bài giảng `08` về **PowerPoint Slide Master** nhưng phía dưới lại nhúng **`Sandbox Công Thức Excel & Mail Merge Switches`**; đồng thời có khung video placeholder trống cao `~270px` đẩy nội dung bài đọc xuống sâu. | **Lắp ghép module theo mẫu chung (không bám ngữ cảnh bài học)** + khung media giả quá lớn. | Chỉ hiển thị Sandbox Excel/Mail Merge ở các bài Word/Excel tương ứng (bài PowerPoint nên hiển thị checklist/mô phỏng cấu trúc Slide Master hoặc ẩn sandbox không liên quan). Thu gọn khối video khi chưa có video thật thành một thanh tóm tắt gọn (1 hàng) để sinh viên đọc ngay nội dung trọng tâm mà không phải cuộn. |
| **9** | `teacher-dashboard.html`<br>[teacher-dashboard.html](file:///e:/PROJECT/cse122-TinHocPortal-hoihongdau/pages/teacher-dashboard.html#L62-L102) | 1) Xuất hiện **3 cụm nút thao tác nhanh cạnh tranh nhau** (hàng nút trên đầu H1, nút cạnh H1, và card `Thao tác nhanh` bên phải khiến cột phải ngắn cụt lủn để trống mảng đen lớn).<br>2) Thẻ KPI hiện `03` bài chờ chấm nhưng dòng phụ tĩnh vẫn ghi `4 bài đến hạn hôm nay`. | **Lạm phát điều hướng (*Chrome Inflation*)** + **Dữ liệu nửa động nửa tĩnh**. | Bỏ dải 3 nút `.quick-nav` đặt trên đầu H1 (đã có trong Sidebar) để trả lại sự thông thoáng cho tiêu đề trang; gộp/cân đối cột phải bằng thông tin hữu ích thật (ví dụ: sinh viên cần hỗ trợ gấp trong lớp thay vì card 3 nút lặp lại); cập nhật động cả dòng phụ đề KPI từ cùng nguồn dữ liệu với con số chính. |

### 4.3. Nhóm P2 — Tinh chỉnh Bản sắc, Copywriting & Vệ sinh Kỹ thuật

| # | Phạm vi & Vị trí mã nguồn | Hiện trạng quan sát trực tiếp | Đề xuất cải thiện cụ thể |
| :-: | :--- | :--- | :--- |
| **10** | **Typography & `.mono`**<br>[style.css](file:///e:/PROJECT/cse122-TinHocPortal-hoihongdau/css/style.css#L60-L62), [index.html](file:///e:/PROJECT/cse122-TinHocPortal-hoihongdau/index.html#L10) | Trang đã tải `Roboto Mono` nhưng `--font-mono` lại gán nhầm thành `"Roboto"`. Toàn bộ trang chỉ có 1 sắc thái Roboto nên hơi phẳng. | Sửa `--font-mono` trỏ về `"Roboto Mono", Consolas, monospace` cho các mã học phần (`CSE122`), mã bài (`TH-W02`), độ sâu (`200m / 11.000m`), số thứ tự; cân nhắc thêm 1 font hiển thị giàu cá tính học thuật hơn cho `h1/h2` (ví dụ `Be Vietnam Pro`, `Newsreader` hoặc `Space Grotesk` hỗ trợ tiếng Việt chuẩn). |
| **11** | **Copywriting tự nhiên hơn**<br>[index.html](file:///e:/PROJECT/cse122-TinHocPortal-hoihongdau/index.html#L44-L203) | Nhiều câu đối xứng kiểu marketing AI (`Hiểu rõ Tin học. Làm được từ bước đầu.`, `Một chương trình, ba kỹ năng cốt lõi`, `Bốn cách học kết nối`), chuỗi dấu `•` và nhãn viết hoa thừa (`CHẾ ĐỘ MẶC ĐỊNH`, `KHÔNG GIAN GIẢNG VIÊN`). | Viết lại tiêu đề và mô tả theo phong cách học thuật rõ ràng, cụ thể như **CS50x** / **Brilliant**: nói thẳng sinh viên CSE122 sẽ làm được bài tập/sản phẩm gì trong học kỳ, giảm nhãn eyebrow viết hoa không cần thiết và bỏ các chuỗi ghép nhiều dấu `•`. |
| **12** | **Đánh bóng các chi tiết nhỏ trên Dashboard & Login**<br>`login.html`, `student-dashboard.html`, `student-lesson-view.html`, `teacher-dashboard.html` | - `login.html`: 5 nút điền nhanh tài khoản demo làm form cao vượt khung hình laptop `727px`, tiêu đề nằm ngoài card.<br>- `student-lesson-view.html`: mục `Kiểm tra chương 1` bị cắt nửa ở đáy sidebar; nút disabled `Đã hoàn thành bài học` bị tối chìm chữ.<br>- `teacher-dashboard.html`: tiêu đề bài trong `Bài thực hành đang mở` bị căn giữa lơ lửng gây lệch hàng dọc. | - Gom các tài khoản demo ở `login.html` vào một khối gọn gàng (`<details>` hoặc lưới 2 cột nhỏ gọn) để vừa màn hình không cần cuộn.<br>- Thêm `padding-bottom` cho danh sách mục lục sidebar và nâng độ tương phản cho trạng thái nút `:disabled`.<br>- Căn trái nhất quán tên bài thực hành trong danh sách `Bài thực hành đang mở`. |
| **13** | **Tái cấu trúc vệ sinh CSS**<br>[style.css](file:///e:/PROJECT/cse122-TinHocPortal-hoihongdau/css/style.css) | Tệp đơn `css/style.css` dài **6.579 dòng**, chứa **51 giá trị màu `#fff`/`#ffffff` viết cứng**, `8` lệnh `!important` và nhiều họ card chồng chéo (`.course-card`, `.chapter-card`, `.udacity-card`, `.dag-chapter-card`). | Khi bước vào giai đoạn refactor, tách CSS thành các tệp theo tầng (`tokens.css`, `base.css`, `layout.css`, `components.css`, `pages/*.css`), thay toàn bộ `#fff` cứng bằng biến bề mặt/chữ theo theme và hợp nhất các biến thể card về 2–3 component chuẩn. |

### 4.4. Những Điểm Mạnh của TinHocPortal Cần Giữ Vững (Không nên xóa khi cải tiến)
1. **Triết lý Dark Mode phẳng (*matte*):** `css/style.css:9` đã chủ động tránh neon lòe loẹt (`#11161f`, `#1a212e`, `#3b78b8`, `#368f86`) — đây là nền tảng tốt, chỉ cần xử lý triệt để các mảng `#fff` lạc tông và nâng độ rõ cho phân cấp thị giác.
2. **Chiều sâu sư phạm của trang bài học (`student-lesson-view.html`):** Cấu trúc mục tiêu bài học, tình huống thực tế, quy tắc cốt lõi, câu hỏi tự kiểm tra có chọn độ tự tin (`1–5`) và giải thích điểm dễ hiểu nhầm là điểm sáng vượt xa các web mẫu AI thông thường.
3. **Phân quyền & điều hướng vai trò rõ ràng:** Thanh bên (Sidebar) và thanh ngữ cảnh trên cùng (`topbar__context`) trên Dashboard Sinh viên và Giảng viên gọn gàng, sạch sẽ, không rối mắt.

---

## Phần 5 — Nguồn Tham khảo & Nhật ký Đối chứng

### 5.1. Tổng hợp nghiên cứu về "AI Slop" / Đặc điểm Web AI
- Phân tích từ cộng đồng thiết kế và UX chuyên môn về hiện tượng *AI design slop*, hồi quy về giá trị trung bình, đơn điệu Tailwind/shadcn/Inter, và bộ tiêu chí chống mẫu AI (tổng hợp qua tìm kiếm từ Nielsen Norman Group `nngroup.com`, Smashing Magazine `smashingmagazine.com`, UX Collective `uxdesign.cc`, UX Planet `uxplanet.org`, DEV Community `dev.to`, cùng các checklist cộng đồng chuyên về typography, copywriting, accessibility và frontend tells).

### 5.2. Nhật ký Khảo sát Trực tiếp qua Trình duyệt (Đã xác thực)
1. **TinHocPortal (máy chủ cục bộ `http://127.0.0.1:8765`):**
   - `index.html?mode=standard`, `index.html?mode=ocean`, `index.html?mode=standard&theme=light`
   - `pages/visitor-course-overview.html`
   - `pages/login.html` → đăng nhập tài khoản học viên mẫu (`minhan@example.com`) → `pages/student-dashboard.html`, `pages/student-lesson-view.html?lesson=ch1-08`
   - Đăng nhập tài khoản giảng viên mẫu (`ha.tran@example.com`) → `pages/teacher-dashboard.html`
2. **Nền tảng đối chứng do con người thiết kế:**
   - `https://brilliant.org/`
   - `https://exercism.org/` & `https://exercism.org/tracks`
   - `https://cs50.harvard.edu/x/` & `https://cs50.harvard.edu/x/weeks/1/`
