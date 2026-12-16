# Khung Tự Kiểm Chứng Năng Lực, Đánh Giá & Đo Lường Hiệu Quả Học Tập

Tài liệu này thiết kế trọn bộ kiến trúc đánh giá năng lực, chống ảo giác hiểu bài và đo lường hiệu quả cho nền tảng học Tin học & Lập trình nhập môn trên web tương tác vận hành theo **DEEP-CS — Phương pháp Hải Trình Đại Dương Mở (Depth-Encoded Exploratory Pedagogy for Computer Science)**.

Mục tiêu cốt lõi của khung thiết kế (**DEEP-CS v2.0**) là giải quyết nghịch lý trung tâm của tự học lập trình ở sinh viên đại học nhập môn và người mới chuyển ngành: **làm thế nào để kết hợp chốt ràng buộc tiền đề hợp lý (*Gated DAG + Sonar Exemption 3 phút*) với quyền tự tạo lộ trình cá nhân, đồng thời triệt tiêu "ảo giác hiểu bài" (*Illusion of Competence*) và hiện tượng suy giảm trí nhớ sau khi tự học?** *(Xem chi tiết ma trận 24 chốt ràng buộc cứng và phép tính độ phức tạp Hick–Hyman/Cowan tại [08-rang-buoc-lo-trinh-va-phan-tich-do-phuc-tap.md](./08-rang-buoc-lo-trinh-va-phan-tich-do-phuc-tap.md).)*

---

## 1. Triết lý Đánh giá Phi tuyến tính: Đánh giá là La bàn, Không phải Cổng gác (Assessment as Compass, Not Gatekeeper)

Trong các nền tảng học lập trình truyền thống, đánh giá thường đóng vai trò **cổng gác (Gatekeeper)**: người học bị buộc phải hoàn thành đúng một chuỗi bài kiểm tra tuyến tính, đạt điểm chuẩn tối thiểu mới được "mở khóa" bài tiếp theo. Cách tiếp cận này xung đột trực diện với nhu cầu tự chủ của người học trưởng thành, tạo lo âu thi cử, kích thích hành vi đối phó (đoán mò, tìm đáp án để qua cửa) và khiến người học có nền tảng không đồng đều (đặc biệt là người chuyển ngành) sớm bỏ cuộc vì chán nản ở phần quá dễ hoặc tắc nghẽn ở một nút cú pháp cục bộ.

Trong **DEEP-CS**, đánh giá được tái định vị thành **la bàn hiệu chuẩn nhận thức (Assessment as Compass)**: mọi tín hiệu kiểm chứng chỉ nhằm soi sáng độ sâu hiểu biết thực tế của người học trên **Hệ Tọa Độ Hải Dương 2 Chiều & Thước Đo Độ Sâu (2D Bathymetric Coordinate Grid & Depth Ticker)**, giúp họ tự ra quyết định hải trình một cách có căn cứ.

### 1.1. Ba nguyên lý cốt lõi của đánh giá trong DEEP-CS

1. **Chốt Ràng buộc Minh bạch & Công bằng — Có Lối tắt Miễn trừ (Fair Gating with 3-Min Exemption):**
   Thay vì khóa cứng tuyến tính 1 chiều (buộc người đã biết học lại từ đầu) hay mở thả nổi 100% (gây tê liệt lựa chọn và nhảy cóc hổng nền), **DEEP-CS v2.0** dùng đồ thị phụ thuộc **DAG có chốt tiền đề tối giản (`max fan-in = 2`)**. Người học được tự do chọn đích và tự tạo lộ trình cá nhân qua nhiều nhánh song song; khi muốn mở thẳng một trạm sâu đang khóa (`🔒`), họ chỉ cần vượt qua bài **Kiểm tra Miễn trừ Sonar 3 phút (*Sonar Exemption Check*, $\ge 80\%$)** (2 câu *Predict* + 1 bài sửa mã nhanh) — tuyệt đối không khóa cơ học mà luôn dựa trên năng lực thực chứng.
2. **Phản hồi thông tin thay cho hình phạt cảm xúc (Informational Feedback over Punitive Scoring):**
   Không trừ điểm, không có cơ chế "mất tim / hết mạng", không phạt đứt chuỗi (streak penalty) và không chặn truy cập. Mọi lỗi dự đoán tại `● Phòng Lặn Mã Nguồn (PRIMM Lab)` hay `▲ Phao Tự Kiểm Chứng (Self-Check Buoy)` được khung sư phạm coi là **"Tín hiệu Hiệu chuẩn Vàng" (Golden Calibration Signal)** — bằng chứng quý giá nhất để phát hiện sai lệch giữa mô hình tâm trí (Mental Model) và cơ chế thực thi thật (Notional Machine).
3. **Hiệu chuẩn hai trục Siêu nhận thức (Metacognitive Dual-Axis Calibration):**
   Để chống ảo giác hiểu bài, mọi điểm tự kiểm chứng đều ghi nhận đồng thời **Độ tự tin chủ quan** (thang 1–5 trước khi thấy kết quả) và **Hiệu suất thực chứng** (kết quả dự đoán, dò vết, biến đổi hoặc chạy mã trên `Pyodide WebAssembly`). Bốn trạng thái hiệu chuẩn được ánh xạ trực tiếp thành phản hồi sư phạm:
   - *Tự tin cao + Đúng* → **Thành thạo đã hiệu chuẩn (Calibrated Mastery)**: Gợi ý rút giàn giáo hoặc lặn sâu hơn.
   - *Tự tin cao + Sai* → **Vùng Ảo giác Hiểu bài (Illusion of Competence / High-Confidence Error)**: Ưu tiên cao nhất — lập tức lưu vào *Nhật ký Lặn*, bật đối chiếu điểm gãy ẩn dụ (tận dụng *Hiệu ứng Siêu sửa lỗi — Hypercorrection Effect*).
   - *Tự tin thấp + Đúng* → **Thành thạo còn mong manh (Fragile / Underconfident Competence)**: Khích lệ củng cố bằng một biến thể chuyển giao gần để chuyển từ đoán đúng sang hiểu chắc.
   - *Tự tin thấp + Sai* → **Khoảng trống đã nhận diện (Calibrated Gap)**: Bật **Hải Lưu Gợi Ý Mềm** dẫn về `◎ Trạm Mô Phỏng Bề Mặt (Unplugged Sim)` hoặc mở **Phao Ghép Khối Thích Ứng & Trợ Lý Lặn Socratic (Adaptive Parsons-as-Help & Socratic Dive Companion)**.

### 1.2. Đối chiếu: Kiểm chứng Tự nguyện (DEEP-CS) vs. Thi cử Khóa màn Truyền thống

| Phương diện | Kiểm chứng Tự nguyện (`▲ Phao Tự Kiểm Chứng` & `Sonar Ping`) | Thi cử Khóa màn Truyền thống (Gatekept Testing) |
| :--- | :--- | :--- |
| **Vai trò sư phạm** | **La bàn định hướng & gương soi nhận thức** giúp người học thấy rõ mình thực sự hiểu đến tầng sâu nào. | **Cổng gác hành chính** quyết định người học có được đi tiếp hay bị chặn lại. |
| **Tác động lên điều hướng** | **Phi tuyến tính, không khóa cứng.** Kết quả chỉ làm sáng/mờ lớp **Hải Đồ Sương Mù Đo Sâu & Sương Mù Phù Sa** và gợi ý **Hải Lưu Gợi Ý Mềm**. | **Tuyến tính, khóa cứng.** Không đạt ngưỡng điểm (ví dụ 80%) sẽ khóa toàn bộ bài sau. |
| **Cách xử lý sai lầm** | Sai lầm — đặc biệt là dự đoán sai có độ tự tin cao — được trân trọng lưu thành mục *Dự đoán sai đáng nhớ* trong *Nhật ký Lặn*. | Sai lầm bị trừ điểm, mất mạng, gắn nhãn "Không đạt" (Fail), kích hoạt tâm lý né tránh thử nghiệm. |
| **Ảnh hưởng động lực (SDT)** | Nuôi dưỡng đồng thời **Tự chủ (Autonomy)** và **Năng lực cảm nhận (Competence)** thông qua phản hồi mang tính thông tin. | Tạo áp lực kiểm soát ngoại sinh, khuyến khích học vẹt và gian lận/dán lời giải để qua màn. |
| **Bản chất nhiệm vụ đánh giá** | Vi-nhiệm vụ giàu ngữ cảnh gắn với 6 bước DEEP-CS: dự đoán trước khi chạy (PRIMM), dò vết trạng thái, sửa đổi trên `Pyodide WebAssembly`, giải quyết biến thể chuyển giao (Transfer). | Trắc nghiệm ghi nhớ cú pháp tách rời ngữ cảnh hoặc bài tập chấm đúng/sai theo output cố định, dễ bị "học thuộc đề". |
| **Tín hiệu trực quan trạng thái** | Độ sâu đã hiệu chuẩn (`Z1`–`Z4`) trên lưới tọa độ 2D và độ trong/mờ của **Sương Mù Phù Sa (Memory Decay Haze)** phản ánh độ tươi mới của trí nhớ. | Biểu tượng ổ khóa đỏ, dấu tích hoàn thành vĩnh viễn (tạo ảo giác "đã xong mãi mãi" dù đã quên sạch). |
| **Khả năng chống ảo giác hiểu bài** | **Cao:** Bắt buộc cam kết dự đoán kèm mức tự tin trước khi chạy mã; kiểm chứng lại sau 1–3–7–21 ngày bằng tình huống hoàn toàn mới. | **Thấp:** Người học dễ pass nhờ thử-sai (trial-and-error) hoặc nhớ mẹo nhất thời ngay sau khi vừa đọc bài. |

### 1.3. Kiến trúc 3 chốt tự kiểm chứng dọc theo Hải trình DEEP-CS

- **Chốt 1 — Hiệu chuẩn đầu vào (Entry Calibration):** `Sonar Ping — Tự Chẩn Đoán Mềm Không Khóa Cứng` tại `Bước 1`, gồm 1–2 vi-tình huống dưới 45 giây đo trực giác khái niệm trước khi lặn.
- **Chốt 2 — Vi-kiểm chứng trong khi lặn (In-Dive Micro-Verification):** Cổng dự đoán mềm (soft prediction commitment) trước nút *Run* trong `Bước 3` tại `● Phòng Lặn Mã Nguồn (PRIMM Lab)` và câu hỏi đối thoại kiểm tra mô hình của `Trợ Lý Lặn Socratic (Socratic Dive Companion)` tại `Bước 4` và `Bước 5`.
- **Chốt 3 — Phao tự kiểm chứng & Tái hiệu chuẩn theo thời gian (Post-Dive & Decay Calibration):** `▲ Phao Tự Kiểm Chứng (Self-Check Buoy)` tại `Bước 6` và các lần tái kích hoạt tự nguyện khi `Sương Mù Phù Sa (Memory Decay Haze)` xuất hiện trên hải đồ.

---

## 2. Ma trận Rubric 4 Cấp độ Thành thạo

Khung Rubric của **DEEP-CS** liên kết trực tiếp 4 trục khoa học giáo dục Tin học:
1. **4 Tầng Độ sâu Đại dương (`Z1` → `Z4`)** trên **Hệ Tọa Độ Hải Dương 2 Chiều & Thước Đo Độ Sâu**.
2. **Ma trận 3 × 4 của Schulte's Block Model (2008):** 4 cấp độ phạm vi cấu trúc (*Atoms* → *Blocks* → *Relations* → *Macro Structure*) giao cắt với 3 chiều nghĩa nhận thức (*Text Surface* → *Program Execution* → *Function / Purpose*).
3. **Thang quyền sở hữu mã nguồn PRIMM (Sentance et al., 2019):** Chuyển hóa tâm lý từ **Not mine** (mã/mô hình của người khác, chỉ quan sát và giải mã) → **Partly mine** (biến đổi, lắp ghép có chủ đích trên khung sẵn có) → **All mine** (tự kiến tạo, làm chủ mô hình thực thi lõi và chịu trách nhiệm với biên giới hạn).
4. **Bằng chứng hành vi thực chứng trên web:** Tín hiệu đo được tự động trong trình duyệt mà không cần chấm bài thủ công tuyến tính.

### 2.1. Bảng Ma trận Rubric Tổng thể 4 Cấp độ Thành thạo

| Tầng Độ sâu & Mức Thành thạo | Chiều Schulte's Block Model | Mức Sở hữu PRIMM | Trạm nút & Bước DEEP-CS đặc trưng | Năng lực cốt lõi (Học viên làm được gì?) | Bằng chứng hành vi thực chứng trên Web (Web Behavioral Evidence) | Dấu hiệu nhận diện "Ảo giác hiểu bài" tại tầng này |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Z1 — Tầng Mặt Trời (Sunlight Zone · 0–200m)**<br>*Cấp 1: Nhận diện & Mô hình Trực quan (Surface & Conceptual Intuition)* | **Atoms** *(chủ yếu ở chiều Text Surface & trực giác Function)*:<br>Nhận diện các đơn vị cơ sở (bit, biến, điều kiện, gói tin, đặc trưng dữ liệu) và ý nghĩa từng phần tử rời rạc. | **Not mine (Pre-code / Conceptual)**<br>Tiếp xúc hiện tượng thông qua mô phỏng trực quan và ẩn dụ, chưa sở hữu mã nguồn. | `◆ Trạm Tín Hiệu Khái Niệm (Briefing)`<br>`◎ Trạm Mô Phỏng Bề Mặt (Unplugged Sim)`<br>(`Bước 1`–`Bước 2`) | Diễn đạt lại được quy luật cơ bản bằng ngôn ngữ đời thường; thao tác đúng trên mô phỏng không cú pháp (Unplugged) để đạt trạng thái đích; nhận diện được khái niệm gốc trong tình huống quen thuộc. | - Hoàn thành tương tác có chủ đích trên `◎ Trạm Mô Phỏng Bề Mặt` (ít bước thử-sai ngẫu nhiên, hội tụ về quy luật sau $\le 3$ lượt).<br>- Trả lời đúng câu hỏi định hướng sau `Sonar Ping` hoặc chỉnh lại được dự đoán ban đầu.<br>- Chọn đúng nhãn/câu giải thích ngắn về quy luật vừa khám phá. | Đọc lướt `◆ Trạm Tín Hiệu Khái Niệm` cực nhanh ($< 15\text{s}$), kéo thanh trượt Unplugged Sim ngẫu nhiên cho đến khi "trúng", tự đánh giá tự tin 5/5 nhưng trả lời sai ngay câu hỏi đổi tham số bề mặt. |
| **Z2 — Tầng Chạng Vạng (Twilight Zone · 200–1.000m)**<br>*Cấp 2: Đọc, Dự đoán, Dò vết & Lắp ghép (Guided Execution Tracing)* | **Blocks** *(Text Surface → Program Execution cục bộ)*:<br>Hiểu cách các nguyên tử kết hợp thành khối chức năng (vòng lặp, nhánh rẽ, hàm đơn, truy cập mảng/dict) và dò vết từng bước thực thi của khối đó. | **Not mine → Chạm ngưỡng Partly mine**<br>Làm việc trên mã sẵn có (Predict–Run–Investigate) và lắp ghép các mảnh logic cho trước (Parsons). | `● Phòng Lặn Mã Nguồn (PRIMM Lab)` (giai đoạn P–R–I)<br>`▲ Phao Tự Kiểm Chứng (Self-Check Buoy)`<br>(`Bước 3` + `Adaptive Parsons-as-Help`) | Dự đoán chính xác đầu ra và trạng thái biến trung gian trước khi bấm *Run*; phát hiện vai trò của từng khối lệnh; sắp xếp đúng trình tự khối và loại bỏ dòng nhiễu (distractor) trong bài toán Parsons 2D (có thụt lề). | - Tỷ lệ **Predict Accuracy** $\ge 75\%$ trước khi bấm *Run* trên các biến thể dữ liệu mới.<br>- Hoàn thành bảng dò vết (trace table) hoặc chọn đúng giá trị biến ở từng bước lặp.<br>- Giải đúng bài toán Parsons có distractor với số lần đổi chỗ (swap count) hội tụ, không thử mọi hoán vị. | Bấm *Run* lặp lại khi chưa nhập dự đoán nghiêm túc (nhập ký tự rỗng/ngẫu nhiên); hoặc chỉ ghép đúng Parsons sau khi hệ thống tự động loại bỏ toàn bộ distractor và gợi ý ghép sẵn. |
| **Z3 — Tầng Vực Tối (Midnight Zone · 1.000–4.000m)**<br>*Cấp 3: Biến đổi, Kết nối & Tự Kiến tạo (Independent Modify–Make)* | **Relations** *(Program Execution liên khối & Data/Control Flow)*:<br>Hiểu sự tương tác giữa nhiều khối lệnh, luồng truyền tham số, chia sẻ trạng thái bộ nhớ, phụ thuộc lẫn nhau giữa các hàm/cấu trúc dữ liệu. | **Partly mine → All mine**<br>Chuyển từ sửa đổi có mục tiêu (*Modify*) sang tự viết mã mới (*Make*) để giải quyết yêu cầu thay đổi. | `● Phòng Lặn Mã Nguồn (PRIMM Lab)` (giai đoạn Modify–Make + `Pyodide WebAssembly`)<br>`▲ Phao Tự Kiểm Chứng`<br>(`Bước 4`–`Bước 5`) | Sửa đổi chương trình có sẵn để đáp ứng yêu cầu mới mà không phá vỡ luồng hiện tại; tự viết đoạn mã hoàn chỉnh từ trang trắng (không cần Parsons) trong `Pyodide WebAssembly`; tự gỡ lỗi logic dựa trên kết quả chạy và đầu mối từ `Trợ Lý Lặn Socratic`. | - Thực thi thành công bài tập *Modify* và *Make* trên `Pyodide WebAssembly` vượt qua cả test case công khai lẫn **test case ẩn (hidden edge tests)**.<br>- **Scaffold Fade:** Hoàn thành được nhiệm vụ tương đương ở cấp giàn giáo thấp hơn (từ Parsons → khung sườn → tự viết).<br>- Số vòng lặp sửa mò giảm dần; thay đổi mã mang tính có chủ đích (semantic edit thay vì đổi toán tử ngẫu nhiên). | Sửa mò theo kiểu "nhồi if/else cho từng test case" (hard-coding) để làm xanh kết quả chạy trên Pyodide; hoặc viết chạy đúng khi có `Phao Ghép Khối Thích Ứng` nhưng thất bại hoàn toàn khi tự viết lại sau 3 ngày. |
| **Z4 — Tầng Đáy Sâu / Rãnh Đại Dương (Abyssal & Hadal Trench · 4.000–11.000m)**<br>*Cấp 4: Làm chủ Notional Machine, Biên Giới Hạn & Tích hợp Hệ thống (Deep Transfer & Architectural Mastery)* | **Macro Structure** *(tổng hợp Function / Purpose)* *(Tổng hợp Execution + Purpose + System Constraints)*:<br>Hiểu kiến trúc toàn cục của chương trình, lý giải hành vi bằng Notional Machine lõi, đánh giá đánh đổi (độ phức tạp, bộ nhớ, bảo mật, thiên lệch dữ liệu) và thiết kế giải pháp tổng thể. | **All mine (System-Aware & Transferable)**<br>Hoàn toàn làm chủ thiết kế, tự giải thích được giới hạn mô hình và chuyển giao kiến thức sang vùng bài toán mới. | `⬡ Hải Trình Thám Hiểm (Expedition Project)`<br>`▲ Phao Tự Kiểm Chứng` (Transfer nâng cao)<br>(`Bước 5`–`Bước 6`) | Chỉ ra chính xác nơi ẩn dụ bề mặt ở `Z1` bị gãy và dùng **Notional Machine** để giải thích; dự đoán và xử lý các ca biên cực đoan (aliasing, stack overflow, sai số dấu phẩy động, race/timeout mạng, data leakage); tích hợp kiến thức đa vùng (`R1`–`R5`) tạo sản phẩm hoàn chỉnh. | - Hoàn thành `⬡ Hải Trình Thám Hiểm` đáp ứng tiêu chí kỹ thuật + vượt qua bộ kiểm thử biên giới hạn (boundary/adversarial tests).<br>- Ghi nhận ít nhất 1 mục phân tích **Điểm gãy ẩn dụ → Notional Machine** mạch lạc trong *Nhật ký Lặn*.<br>- Giải đúng nhiệm vụ chuyển giao xa (Far Transfer) ở mốc `T+21 ngày` không dùng giàn giáo. | Thiết kế được dự án chạy tốt ở "đường đi hạnh phúc" (happy path) nhưng không giải thích được vì sao mã hỏng ở dữ liệu biên hoặc khi bị đổi ngữ cảnh sang vùng biển khác. |

### 2.2. Ví dụ minh họa xuyên suốt 4 tầng sâu tại một nút khái niệm

Xét khái niệm **"Danh sách, Tham chiếu & Sao chép dữ liệu trong Python"** thuộc **`R3 — Rạn San Hô Lưu Trữ (Memory Reef): Cấu trúc Dữ liệu & Trạng thái Bộ nhớ`**:

- **Tại `Z1` (Atoms / Not mine):** Trong `◎ Trạm Mô Phỏng Bề Mặt (Unplugged Sim)`, người học dùng ẩn dụ "ngăn tủ dán nhãn" để phân biệt 1 giá trị đơn với 1 dãy phần tử có chỉ số (`index` bắt đầu từ `0`).
- **Tại `Z2` (Blocks / Not mine → Partly mine):** Trong `● Phòng Lặn Mã Nguồn`, người học dự đoán kết quả khi chạy `b = a; b.append(4)` rồi quan sát biến `a` cũng bị đổi; sau đó ghép các khối Parsons để tạo một danh sách mới không làm thay đổi danh sách gốc.
- **Tại `Z3` (Relations / Partly mine → All mine):** Trên `Pyodide WebAssembly`, người học viết hàm chuẩn hóa một danh sách điểm số trả về danh sách mới mà không gây hiệu ứng phụ (side effect) lên dữ liệu gốc đang được hàm khác sử dụng; vượt qua test kiểm tra tính bất biến của tham số đầu vào.
- **Tại `Z4` (Macro Structure · Function/Purpose / All mine):** Người học chỉ ra điểm gãy của ẩn dụ "biến là chiếc hộp" và chuyển sang **Notional Machine** "tên biến là thẻ neo trỏ tới đối tượng trên vùng nhớ Heap"; xử lý thành công lỗi **shallow copy vs. deep copy** trên cấu trúc lồng nhau khi xây dựng pipeline tiền xử lý bảng dữ liệu thực tế kết nối sang `R5 — Vùng Biển Sinh Thái Dữ Liệu (Pelagic Data Gyre)` trong `⬡ Hải Trình Thám Hiểm`.

### 2.3. Ánh xạ Rubric lên trực quan Hải đồ (Không ổ khóa, Không chấm điểm phạt)

Thay cho điểm số phần trăm khô cứng hay ổ khóa chặn đường, mức thành thạo đạt được tại mỗi nút tọa độ `(Region, Depth Zone)` được hiển thị bằng ngôn ngữ hải dương học trên **Hải Đồ Sương Mù Đo Sâu & Sương Mù Phù Sa (Bathymetric Fog-of-War & Memory Decay Haze)**:

- **Sương Mù Đo Sâu (Fog-of-War — chưa khám phá):** Vùng biển mờ tối nhưng **luôn nhấp vào được** để bắt đầu thám hiểm hoặc phát `Sonar Ping`.
- **Ánh sáng Tọa độ đã hiệu chuẩn (Calibrated Illumination):** Từng tầng sâu đã đạt chứng cứ hành vi sẽ sáng rõ với sắc độ tương ứng độ sâu (`Z1` lam sáng → `Z2` xanh biếc → `Z3` chàm sâu → `Z4` ánh quang sinh học đáy rãnh).
- **Sương Mù Phù Sa (Memory Decay Haze):** Sau một khoảng thời gian không ôn tập, lớp phù sa nhẹ phủ dần lên nút đã sáng như lời nhắc thị giác tự nhiên để người học chủ động kích hoạt `▲ Phao Tự Kiểm Chứng (Self-Check Buoy)`.

---

## 3. Cơ chế Chống Ảo giác Hiểu bài & Ôn tập Ngắt quãng (Dive Log + Adaptive Spaced Repetition)

Người tự học lập trình qua web đối mặt với 4 dạng **Ảo giác Hiểu bài (Illusion of Competence)** phổ biến nhất:
1. **Ảo giác trôi chảy khi đọc (Reading Fluency Illusion):** Đọc `◆ Trạm Tín Hiệu Khái Niệm` thấy mọi thứ hợp lý nên tin rằng mình đã hiểu, nhưng bế tắc khi phải tự dự đoán trạng thái biến.
2. **Ảo giác thử-sai (Tinkering Illusion):** Chỉnh đại một toán tử (`<` thành `<=`, `+1` thành `-1`) trên `Pyodide WebAssembly` đến khi xanh test case mà không hề hiểu nguyên nhân.
3. **Ảo giác nương tựa phao (Scaffold Dependency Illusion):** Giải đúng nhờ `Phao Ghép Khối Thích Ứng` hoặc gợi ý từng bước từ `Trợ Lý Lặn Socratic`, nhưng không tự tái tạo được khi rút phao.
4. **Ảo giác kéo dài ẩn dụ (Metaphor Over-Extension):** Áp dụng máy móc ẩn dụ ở `Z1` sang các tình huống sâu hơn (`Z3`–`Z4`) nơi ẩn dụ đã mất hiệu lực.

Để phá vỡ cả 4 ảo giác này và chống quên lâu dài, **DEEP-CS** đặt **`Bước 6 — Ghi Nhật Ký Lặn & Neo Phao Ôn Tập (Dive Log Reflection & Active Recall Buoy)`** làm bộ nhớ siêu nhận thức trung tâm của người học.

### 3.1. Cấu trúc dữ liệu & Thiết kế *Nhật ký Lặn (Dive Log)*

*Nhật ký Lặn* không phải một trang ghi chú tự do để trống (vốn ít người tự học chịu viết), mà là một **hồ sơ nhận thức bán tự động** được hệ thống tổng hợp trực tiếp từ quá trình tương tác tại `Bước 3`–`Bước 5`, người học chỉ cần hoàn tất những điểm chạm phản tư siêu ngắn (15–45 giây). Nhật ký gồm **3 phân hệ liên kết chặt chẽ**:

#### Phân hệ A: Dự đoán Sai Đáng Nhớ (Prediction Mismatches — "Kho Báu Hiệu Chuẩn")

Mỗi khi xảy ra sai lệch `Predicted ≠ Actual` tại `Bước 3 — Dự Đoán, Chạy & Khảo Sát (PRIMM: Predict–Run–Investigate)` (ưu tiên đánh dấu nổi bật những ca **Tự tin $\ge 4/5$ nhưng Dự đoán Sai**), hệ thống tự động đóng gói một *Thẻ Mismatch* gồm:
- **Tọa độ & Dấu vết:** Vùng biển (`R1`–`R5`), Tầng sâu (`Z1`–`Z4`), Mã nút, thời điểm lặn.
- **Ảnh chụp đối chiếu (Diff Snapshot):** Đoạn mã ngắn + đầu vào | *Tôi đã dự đoán gì?* (kèm mức tự tin 1–5) | *Máy thực thi thực tế ra gì?* (từ `Pyodide WebAssembly` / `Unplugged Sim`).
- **Câu tự giải thích 1 dòng (Micro Self-Explanation):** Người học điền hoặc chọn-và-chỉnh sửa một câu hoàn thiện mệnh đề: *"Mình đã tưởng rằng [...], nhưng thực tế mô hình thực thi làm [...] vì [...]"*.
- **Gắn thẻ cấp độ Schulte:** Lỗi xuất phát từ `Atoms` (nhầm ký hiệu/toán tử), `Blocks` (nhầm thứ tự lặp/điều kiện), `Relations` (nhầm tham chiếu/phạm vi biến), hay `Macro` (nhầm mục tiêu tổng thể).

#### Phân hệ B: Bản đồ Điểm Gãy Ẩn dụ Đã Nắm (Metaphor Breakpoint Atlas)

Được cập nhật tự động sau `Bước 5 — Soi Chiếu Điểm Gãy & Chuyển Sang Notional Machine (Metaphor Breakpoint & Notional Machine Reveal)`. Mỗi bản ghi cho thấy ranh giới nơi trực giác bề mặt nhường chỗ cho cơ chế thực sự của máy tính:

| Vùng biển | Ẩn dụ bề mặt (`Z1`) | Tình huống gây gãy (`Z3`–`Z4`) | Notional Machine chuẩn thay thế |
| :--- | :--- | :--- | :--- |
| **`R1 — Vịnh Tín Hiệu (Signal Bay)`** | Số trên máy tính giống hệt trục số thực toán học. | `0.1 + 0.2 == 0.3` trả về `False` trong Python. | Biểu diễn dấu phẩy động nhị phân hữu hạn (IEEE 754) và sai số làm tròn biểu diễn. |
| **`R2 — Eo Biển Dòng Chảy (Current Strait)`** | Hàm giống như chiếc máy bỏ nguyên liệu vào rồi lấy ra một món đồ, mọi câu lệnh chạy phẳng một lượt. | Gọi đệ quy hoặc thay đổi biến cục bộ trùng tên biến toàn cục. | Ngăn xếp khung gọi hàm (**Call Stack & Stack Frames**) với bảng ký hiệu (Scope) tách biệt cho mỗi lời gọi. |
| **`R3 — Rạn San Hô Lưu Trữ (Memory Reef)`** | Biến là "chiếc hộp" chứa thẳng giá trị bên trong. | `b = a; b.append(9)` làm `a` thay đổi theo dù không chạm vào `a`. | Mô hình **Name-to-Object Reference trên Heap**: biến là thẻ tên gắn vào địa chỉ đối tượng khả biến (mutable) / bất biến (immutable). |
| **`R4 — Hành Lang Cáp Ngầm (Abyssal Cable Trench)`** | Gửi request Web như "gửi một lá thư nguyên vẹn đi thẳng một mạch". | Gói tin đến sai thứ tự, rớt gói, mất trạng thái đăng nhập giữa các request HTTP. | Phân mảnh gói tin qua tầng TCP/IP + bản chất **Stateless** của HTTP và cơ chế duy trì phiên bằng Cookie/Token. |
| **`R5 — Vùng Biển Sinh Thái Dữ Liệu (Pelagic Data Gyre)`** | Mô hình AI "hiểu" bài toán như con người khi đạt độ chính xác 99% trên tập huấn luyện. | Mô hình đạt 99% khi tập dữ liệu mất cân bằng lớp hoặc bị rò rỉ dữ liệu (data leakage), sụp đổ trên dữ liệu mới. | Tối ưu hóa hàm mất mát thống kê trên phân phối huấn luyện; tách biệt **Train / Validation / Test** và đánh giá Precision/Recall. |

Mỗi mục trong *Bản đồ Điểm Gãy Ẩn dụ* lưu 3 trạng thái: `Chưa chạm` → `Đã soi chiếu (Exposed)` → `Đã vượt qua trong chuyển giao (Mastered under Transfer)`.

#### Phân hệ C: Hàng đợi Ôn tập Active Recall Thích ứng (1–3–7–21 Ngày gắn với Transfer Tasks)

Để triệt tiêu việc "học vẹt câu hỏi cũ", hàng đợi ôn tập trong *Nhật ký Lặn* **không bao giờ lưu nguyên văn câu hỏi tĩnh** mà lưu **hồ sơ khái niệm + lỗ hổng cá nhân** để sinh ra các **Nhiệm vụ Chuyển giao (Transfer Tasks)** hoàn toàn mới tại 4 mốc chuẩn **1 – 3 – 7 – 21 ngày**:

| Mốc ôn tập | Trọng tâm nhận thức | Dạng nhiệm vụ chuyển giao (Transfer Task) tại `▲ Phao Tự Kiểm Chứng` | Thời lượng | Mức giàn giáo mặc định |
| :--- | :--- | :--- | :---: | :--- |
| **Mốc 1 ngày (`T+1d`)**<br>*Củng cố hiệu chuẩn nóng* | Chặn suy giảm nhanh và kiểm tra lại đúng lỗ hổng vừa gây *Prediction Mismatch*. | **Near-Transfer Predict & Trace:** Đổi toàn bộ tên biến, dữ liệu đầu vào và bối cảnh bề mặt; yêu cầu dự đoán + chọn mức tự tin trước khi kiểm chứng. | 60–90 giây | Không giàn giáo; nếu sai mới bật gợi ý Socratic. |
| **Mốc 3 ngày (`T+3d`)**<br>*Tách khỏi ký ức cú pháp* | Đảm bảo hiểu cấu trúc khối (`Blocks`) và quan hệ (`Relations`) thay vì nhớ vị trí dòng lệnh cũ. | **Isomorphic Bug-Spot / Parsons Distractor Challenge:** Một đoạn mã đẳng cấu trong tình huống mới có gài đúng lỗi tư duy cũ (hoặc 1 dòng distractor nhắm vào điểm gãy). Người học khoanh vùng lỗi hoặc ghép lại khối đúng. | 2–3 phút | Giàn giáo tối thiểu (không tự loại distractor). |
| **Mốc 7 ngày (`T+7d`)**<br>*Chuyển giao tự thực thi* | Kiểm chứng khả năng tự viết/sửa mã độc lập (`Partly mine → All mine`) sau khi đã rời xa bài học 1 tuần. | **Unassisted Micro-Modify / Micro-Make trên `Pyodide WebAssembly`:** Yêu cầu tự sửa hoặc viết 3–8 dòng mã cho yêu cầu mới hoàn toàn; vượt qua test case biên ẩn. | 3–5 phút | **Tắt Parsons mặc định** (chỉ mở khi người học chủ động bấm cầu cứu — ghi nhận vào chỉ số rút giàn giáo). |
| **Mốc 21 ngày (`T+21d`)**<br>*Chuyển giao xa & Xuyên vùng* | Xác nhận lưu giữ dài hạn và khả năng vận dụng **Notional Machine** trong ngữ cảnh lạ (`Z3`–`Z4`). | **Far-Transfer & Cross-Region Edge Audit:** Đặt khái niệm vào một vùng biển khác (ví dụ đưa xử lý cấu trúc lồng `R3` vào lọc dữ liệu cảm biến `R5`, hoặc phân tích ca gãy biên ở `R2`–`R4`). | 4–6 phút | Tự chủ hoàn toàn; ghi nhận dấu mốc "Phao Đáy Sâu Vững Chắc" cho nút tọa độ (không khóa/chặn bất kỳ trạm nào). |

#### Cơ chế Chống Lặp Câu Hỏi Cũ (Anti-Memorization Parameterized Generator)

Mỗi khái niệm sở hữu một **Mẫu Bài Toán Tham Số Hóa (Parameterized Transfer Template)** kết hợp 4 phép biến đổi bất biến về mặt nhận thức:
1. **Biến đổi bề mặt (Surface Renaming & Value Seeding):** Sinh ngẫu nhiên miền giá trị, tên biến ngữ nghĩa và thứ tự nhánh tương đương.
2. **Đổi bối cảnh xuyên miền (Domain Re-skinning):** Chuyển cùng cấu trúc thuật toán/dữ liệu qua các ngữ cảnh thực tế khác nhau (cảm biến độ sâu đại dương, giỏ hàng thương mại điện tử, nhật ký truy cập web, bảng điểm sinh viên).
3. **Biến đổi cấu trúc (Structural Inversion):** Thay vì hỏi *Đầu vào → Đoán Đầu ra*, đổi sang *Đầu ra mong muốn → Tìm Đầu vào gây lỗi* hoặc *Tìm đúng 1 dòng mã gây sai lệch trạng thái*.
4. **Cài bẫy cá nhân hóa (Personalized Misconception Seeding):** Lấy thẻ lỗi từ Phân hệ A (*Prediction Mismatches*) để đưa đúng loại bẫy mà học viên từng mắc vào bộ ca kiểm thử biên.

#### Quy tắc Thích ứng Khoảng cách & Kích hoạt *Sương Mù Phù Sa*

Độ bền trí nhớ của mỗi nút khái niệm được mô hình hóa theo hàm xác suất truy hồi ước lượng (cảm hứng từ FSRS / đường cong quên Ebbinghaus):

$$R(t) = e^{-\frac{t}{S}}$$

Trong đó $t$ là số ngày kể từ lần tự kiểm chứng gần nhất và $S$ là **độ ổn định trí nhớ (Memory Stability)** khởi tạo tương ứng các mốc $1, 3, 7, 21$ ngày và được cập nhật dựa trên **ma trận hiệu chuẩn Confidence × Correctness**:

| Kết quả tại `▲ Phao Tự Kiểm Chứng` | Cập nhật Độ ổn định $S$ & Nhịp kế tiếp | Hành động trực quan & Giàn giáo |
| :--- | :--- | :--- |
| **Đúng + Tự tin cao (4–5/5)** | Tiến mốc kế tiếp ($1 \to 3 \to 7 \to 21 \to 45\text{ ngày}$) | Quét sạch hoàn toàn `Sương Mù Phù Sa`; nút sáng ổn định. |
| **Đúng + Tự tin thấp (1–3/5)** | Nhân nhẹ ($S_{\text{new}} = 1{,}2 \times S$), chưa nhảy bậc xa | Hiển thị thông điệp củng cố năng lực + hỏi 1 câu *"Điểm nào khiến bạn còn phân vân?"*. |
| **Sai + Tự tin thấp (1–3/5)** | Lùi 1 mốc (ví dụ $7\text{d} \to 3\text{d}$) | Gợi ý `Hải Lưu Gợi Ý Mềm` quay lại xem lại thẻ *Điểm gãy ẩn dụ* trong *Nhật ký Lặn*. |
| **Sai + Tự tin cao (4–5/5 — Ảo giác hiểu bài)** | **Reset về mốc `T+1d`**, gắn cờ ưu tiên cao | Bật ngay đối chiếu **Notional Machine** (tận dụng *Hypercorrection Effect*); thêm bản ghi mới vào *Prediction Mismatches*. |

Khi $R(t) < 0{,}75$, hệ thống tự động phủ một lớp **`Sương Mù Phù Sa (Memory Decay Haze)`** nhẹ lên tọa độ nút tương ứng trên hải đồ kèm lời mời không ép buộc (*"Thổi tan phù sa trong 90 giây?"*) — tuyệt đối không khóa quyền khám phá vùng biển mới.

#### Lược đồ JSON cốt lõi của một bản ghi *Nhật ký Lặn (Dive Log)*

```json
{
  "diveLogId": "dl_r3_z2_042",
  "learnerId": "anon_u8821",
  "coordinate": { "region": "R3", "depthZone": "Z2", "nodeId": "r3_z2_list_aliasing" },
  "predictionMismatches": [
    {
      "timestamp": "2026-12-04T14:22:10Z",
      "schulteLevel": "Relations",
      "predictedOutput": "[1, 2, 3]",
      "actualOutput": "[1, 2, 3, 99]",
      "confidence": 5,
      "isHighConfidenceError": true,
      "selfExplanation": "Tưởng b = a tạo bản sao mới, nhưng cả hai cùng trỏ tới một list trên Heap."
    }
  ],
  "metaphorBreakpoint": {
    "surfaceMetaphor": "Biến là chiếc hộp chứa giá trị",
    "notionalMachineModel": "Tên biến là nhãn tham chiếu trỏ tới đối tượng khả biến trên Heap",
    "status": "Exposed"
  },
  "activeRecallQueue": {
    "stageDays": 3,
    "stabilityS": 3.0,
    "nextReviewAt": "2026-12-07T14:22:10Z",
    "transferTemplateId": "tpl_r3_aliasing_isomorphic_v2",
    "usedSeedIds": ["seed_104"],
    "decayHazeActive": false
  }
}
```

---

## 4. Khung Chỉ số Đo lường Hiệu quả Nền tảng Web (Evaluation Metrics, Telemetry & Kế hoạch Thử nghiệm 4 Tuần)

Để chứng minh bằng dữ liệu thực chứng rằng **DEEP-CS** vừa giữ được tự do phi tuyến tính vừa đạt hiệu quả học tập cao hơn mô hình khóa màn truyền thống, hệ thống triển khai lớp **Telemetry ngữ nghĩa nhẹ chạy phía trình duyệt** (tuân thủ bảo mật ẩn danh, chỉ ghi chuỗi hành vi sư phạm trên `Unplugged Sim`, `PRIMM Lab`, `Pyodide WebAssembly`, `Dive Log` và bản đồ 2D).

### 4.1. Nhóm 1 — Chỉ số Nhận thức & Hiệu suất Học tập (Cognitive & Learning Efficiency)

| Chỉ số | Định nghĩa & Công thức đo lường | Tín hiệu Telemetry đầu vào | Ngưỡng mục tiêu / Cảnh báo | Ý nghĩa sư phạm |
| :--- | :--- | :--- | :--- | :--- |
| **1. Hiệu suất Học tập kiểu Ericson (Ericson-Style Learning Efficiency)** | Đo mức tăng năng lực chuyển giao trên đơn vị thời gian học thực tế ($LE_{\text{time}}$) và chỉ số hiệu suất nhận thức chuẩn hóa Paas–Ericson ($E_{\text{cog}}$):<br>$$LE_{\text{time}} = \frac{\text{Score}_{\text{post\_transfer}} - \text{Score}_{\text{pre}}}{T_{\text{active\_hours}}}$$<br>$$E_{\text{cog}} = \frac{z(\text{Score}_{\text{post\_transfer}}) - z(T_{\text{active}} + w \cdot \text{Effort}_{\text{Paas}})}{\sqrt{2}}$$ | Thời gian tương tác thực tế (loại idle $> 90\text{s}$), điểm kiểm tra chuyển giao Pre/Post, vi-thang đo nỗ lực nhận thức Paas (1–9) sau mỗi cụm nút. | **Mục tiêu:** $LE_{\text{time}}$ và $E_{\text{cog}}$ nhóm DEEP-CS cao hơn nhóm đối chứng tuyến tính có ý nghĩa thống kê ($p < 0{,}05$, Cohen's $d \ge 0{,}4$). | Chứng minh việc kết hợp `Adaptive Parsons-as-Help` + `PRIMM` giúp đạt hiểu sâu nhanh hơn mà không quá tải nhận thức (Cognitive Load). |
| **2. Biến thiên Độ chính xác Dự đoán & Chỉ số Hiệu chuẩn ($\Delta PA$ & $OI$)** | Đo sự tiến bộ trong khả năng mô phỏng mã trong đầu và mức giảm ảo giác hiểu bài:<br>$$\Delta PA = PA_{\text{cuối vùng}} - PA_{\text{đầu vùng}}$$<br>$$OI = \frac{N(\text{Sai} \land \text{Tự tin} \ge 4)}{N_{\text{tổng dự đoán}}} \times 100\%$$ | Sự kiện `primm_predict_submit` (giá trị dự đoán, mức tự tin 1–5) ghép cặp với `pyodide_run_result`. | **Mục tiêu:** $\Delta PA \ge +20\%$ sau mỗi vùng; **Overconfidence Index ($OI$)** giảm từ vùng đầu xuống $< 10\%$ ở tuần 3–4.<br>**Cảnh báo:** $OI > 25\%$ kéo dài → cần tăng cường `Bước 5 (Metaphor Breakpoint)`. | Chỉ báo trực tiếp nhất về khả năng xây dựng **Notional Machine** chính xác và xóa bỏ ảo giác hiểu bài. |
| **3. Tỷ lệ Rút dần Giàn giáo (Scaffold Fade Rate — $SFR$)** | Đo mức độ người học thoát khỏi sự phụ thuộc vào `Phao Ghép Khối Thích Ứng` và `Trợ Lý Lặn Socratic` để tự viết mã trên `Pyodide WebAssembly`. Gán cường độ giàn giáo $SI \in [0, 4]$ (0 = Tự viết, 1 = Gợi ý Socratic khái niệm, 2 = Faded Parsons, 3 = Parsons 2D chuẩn, 4 = Adaptive Parsons đã giản lược):<br>$$SFR = \frac{SI_{\text{đầu chu kỳ}} - SI_{\text{cuối chu kỳ}}}{\max(SI_{\text{đầu chu kỳ}}, 1)}$$ | Sự kiện `parsons_invoked`, `parsons_adapt_level`, `socratic_hint_tier`, `pyodide_unassisted_pass`. | **Mục tiêu:** $SFR \ge 0{,}50$ sau 2 tuần và tỷ lệ tự viết thành công không cần Parsons ở `T+7d` đạt $\ge 70\%$.<br>**Cảnh báo:** $SFR < 0{,}15$ (lệ thuộc phao) → tự động chuyển sang Faded Parsons (khuyết một phần mã để ép viết tay). | Đảm bảo giàn giáo thực sự giúp người học trưởng thành sang mức sở hữu `All mine` chứ không tạo thói quen lệ thuộc. |
| **4. Tỷ lệ Giải quyết Hiểu nhầm (Misconception Resolution Rate — $MRR$)** | Tỷ lệ các lỗ hổng nhận thức / điểm gãy ẩn dụ từng gây *Prediction Mismatch* được giải quyết dứt điểm qua bài toán chuyển giao ở mốc $\ge 7$ ngày:<br>$$MRR = \frac{N_{\text{pass\_transfer}(\ge 7\text{d}, \text{no\_scaffold})}}{N_{\text{detected\_misconceptions}}} \times 100\%$$ | Dữ liệu vòng đời thẻ trong *Nhật ký Lặn*: từ `mismatch_logged` → `breakpoint_viewed` → `buoy_transfer_pass` ở mốc `T+7d` và `T+21d`. | **Mục tiêu:** $MRR \ge 65\%$ ở mốc `T+7d` và $\ge 60\%$ ở mốc `T+21d`.<br>**Cảnh báo:** Khái niệm nào có $MRR < 40\%$ toàn hệ thống → cần thiết kế lại `◎ Trạm Mô Phỏng Bề Mặt` và bài tập điểm gãy của nút đó. | Thước đo vàng chứng minh việc học thay đổi được mô hình tư duy bền vững, không bị tái phát lỗi cũ sau khi quên. |

### 4.2. Nhóm 2 — Chỉ số Tự chủ & Trải nghiệm Phi tuyến tính (Autonomy & Non-Linear UX)

| Chỉ số | Định nghĩa & Công thức đo lường | Tín hiệu Telemetry & Khảo sát đầu vào | Ngưỡng mục tiêu / Cảnh báo | Ý nghĩa thiết kế & Can thiệp mềm |
| :--- | :--- | :--- | :--- | :--- |
| **1. Chỉ số Tự chủ & Năng lực theo Thuyết Tự quyết (SDT Autonomy & Competence Index)** | Kết hợp **Điểm cảm nhận** (6 mục vi-khảo sát rút gọn từ *Intrinsic Motivation Inventory / BPNSFS*, thang 1–7, hỏi không gây gián đoạn cuối mỗi tuần) và **Tỷ lệ Chủ động Điều hướng (Agency Ratio — $AR$)**:<br>$$AR = \frac{N_{\text{chuyển nút chủ động có chủ đích}}}{N_{\text{tổng chuyển nút có tương tác}}}$$ | Điểm khảo sát vi-mô SDT (Autonomy & Perceived Competence); nhật ký nhấp chọn trên `Hệ Tọa Độ Hải Dương 2 Chiều` (tự chọn vs. đi theo `Hải Lưu Gợi Ý Mềm`). | **Mục tiêu:** Điểm SDT Autonomy $\ge 5{,}5/7$, Competence $\ge 5{,}2/7$; $AR$ ổn định trong vùng khỏe mạnh $0{,}25\text{–}0{,}65$ (có tự chủ nhưng vẫn tận dụng hợp lý hải lưu gợi ý). | Đánh giá xem bản đồ mở có thực sự tạo cảm giác làm chủ và tăng niềm tin vào năng lực bản thân cho người mới chuyển ngành hay không. |
| **2. Tỷ lệ Mất phương hướng Điều hướng (Navigation Disorientation Rate — Tín hiệu "Lost at Sea")** | Tỷ lệ phiên học xuất hiện hành vi *lạc hướng trên bản đồ mở*: người học chuyển qua lại $\ge 4$ nút khác nhau trong $< 90\text{s}$ mà không có tương tác thực chất (không chạy Sim/Code/Buoy), hoặc thoát trang đột ngột trong $< 60\text{s}$ sau khi lặn quá sâu vượt mức `Sonar Ping`:<br>$$NDR = \frac{N_{\text{phiên có sự kiện Lost at Sea}}}{N_{\text{tổng phiên hoạt động}}} \times 100\%$$ | Chuỗi sự kiện `map_node_enter`, `map_node_exit`, `dwell_time`, `sonar_warning_ignored`, `minimap_opened`. | **Mục tiêu:** $NDR < 12\%$ sau tuần đầu.<br>**Ngưỡng can thiệp tức thời:** Khi chuỗi "Lost at Sea" kích hoạt trong phiên, hệ thống tự làm nổi nhẹ **Vệt Hải Trình & La Bàn Toàn Cảnh (Dive Trail Breadcrumb & Overview Mini-Map)** và gợi ý 1 tuyến `Hải Lưu Gợi Ý Mềm` sát trình độ nhất. | Chốt an toàn quan trọng nhất của thiết kế phi tuyến tính: đảm bảo tự do không biến thành choáng ngợp hay lạc lối. |
| **3. Thời gian Chạm Điểm "À Há!" Đầu Tiên (Time-to-First-Aha — $TTFA$)** | Khoảng thời gian từ lúc người học vào phiên đầu tiên cho đến khi hoàn thành cột mốc *Aha đầu tiên*: (a) dự đoán → chạy → nhận phản hồi sáng tỏ tại `◎ Trạm Mô Phỏng Bề Mặt` hoặc `● Phòng Lặn Mã Nguồn`, hoặc (b) tự biến đổi 1 dòng mã chạy thành công trên `Pyodide WebAssembly`. | Hiệu dấu thời gian `session_1_start` đến `first_aha_milestone_reached`. | **Mục tiêu:** Trung vị $TTFA \le 7\text{ phút}$; $P_{90} \le 12\text{ phút}$.<br>**Cảnh báo:** Nếu $TTFA > 15\text{ phút}$ → giảm ma sát onboarding, đưa ngay một `Sonar Ping` trực quan gắn với `◎ Trạm Mô Phỏng Bề Mặt`. | Người mới chuyển ngành thường bỏ cuộc trong 15 phút đầu vì cài môi trường hay cú pháp khó; $TTFA$ ngắn kích hoạt ngay cảm nhận năng lực (*Competence*). |
| **4. Tỷ lệ Quay lại & Duy trì Nhật ký Lặn (Return & Dive-Log Retention)** | Đo hai tầng duy trì khớp nhịp Spaced Repetition:<br>- **Meaningful Return ($D1, D7, D14, D21$):** Tỷ lệ học viên quay lại thực hiện ít nhất 1 hành vi học thật (lặn nút mới hoặc mở phao ôn tập).<br>- **Dive-Log Buoy Completion Rate ($BCR$):** Tỷ lệ `▲ Phao Tự Kiểm Chứng` đến hạn (hoặc đang phủ `Sương Mù Phù Sa`) được người học chủ động hoàn thành trong vòng 48 giờ:<br>$$BCR = \frac{N_{\text{buoy\_completed\_within\_48h}}}{N_{\text{buoy\_due}}} \times 100\%$$ | Sự kiện `session_return`, `dive_log_opened`, `decay_haze_cleared`, `buoy_completed`. | **Mục tiêu:** $D7 \ge 55\%$, $D21 \ge 35\%$ (vượt chuẩn MOOC tự học thường $< 15\%$); $BCR \ge 50\%$ cho các phao có *Sương Mù Phù Sa*. | Kiểm chứng sức hút nội tại của *Nhật ký Lặn* và chứng minh ôn tập ngắt quãng hoạt động được mà không cần cưỡng ép khóa màn. |

### 4.3. Kế hoạch Thử nghiệm Pilot & A/B 4 Tuần

Để kiểm định khoa học tính hiệu quả của phương pháp **DEEP-CS**, nền tảng triển khai nghiên cứu thực nghiệm đối chứng ngẫu nhiên phân tầng kéo dài **4 tuần** trên phạm vi cốt lõi 3 vùng biển đầu tiên (`R1 — Vịnh Tín Hiệu`, `R2 — Eo Biển Dòng Chảy`, `R3 — Rạn San Hô Lưu Trữ`) cùng một nhiệm vụ chuyển giao kết nối sang `R5 — Vùng Biển Sinh Thái Dữ Liệu`.

#### Giả thuyết nghiên cứu cần kiểm định
- **H1 (Hiệu suất & Chuyển giao):** Nhóm sử dụng **DEEP-CS Đầy đủ** đạt điểm bài kiểm tra chuyển giao cuối tuần 4 và chỉ số $LE_{\text{time}}$ kiểu Ericson cao hơn nhóm đối chứng khóa màn tuyến tính.
- **H2 (Chống Ảo giác & Lưu giữ dài hạn):** Nhóm **DEEP-CS Đầy đủ** có *Overconfidence Index ($OI$)* thấp hơn rõ rệt và tỷ lệ duy trì kiến thức trên bài kiểm tra trì hoãn (`Delayed Transfer Test`) cao hơn cả nhóm Tuyến tính lẫn nhóm Bản đồ Mở không có giàn giáo hiệu chuẩn.
- **H3 (Tự chủ SDT & Không lạc hướng):** Nhóm **DEEP-CS Đầy đủ** đạt điểm SDT Autonomy & Competence cao hơn và tỷ lệ bỏ cuộc (Dropout) thấp hơn nhóm Tuyến tính, đồng thời giữ `Navigation Disorientation Rate` dưới 12%.

#### Thiết kế Mẫu & Phân nhóm A/B/C (Stratified Randomized Trial)
- **Đối tượng & Cỡ mẫu:** $N = 150$ người học (gồm 75 sinh viên đại học năm nhất nhập môn Tin học/không chuyên CNTT và 75 người mới chuyển ngành tự học), khuyến nghị tối thiểu 50 người/nhánh để đạt lực thống kê (statistical power $1 - \beta \ge 0{,}80$ cho hiệu ứng trung bình $d = 0{,}5$). *(Nếu quy mô Pilot nhỏ hơn ở mức $N = 80\text{–}100$, gom gọn thành 2 nhánh A vs. B).*
- **Phân tầng ngẫu nhiên (Stratified Randomization):** Phân tầng theo (1) nhóm đối tượng (sinh viên vs. chuyển ngành) và (2) mức nền tảng đầu vào qua bài Pre-Test 15 phút (chưa từng viết mã vs. đã tự học cơ bản) trước khi chia ngẫu nhiên vào 3 nhánh:
  - **Nhánh A — Đối chứng Tuyến tính Khóa màn (Control: Linear Gatekept):** Cùng nội dung kiến thức `R1`–`R3`, nhưng sắp xếp thành danh sách tuyến tính bắt buộc vượt qua quiz 80% mới mở bài sau; trình chạy mã Python chuẩn không bắt buộc dự đoán PRIMM; không có `Adaptive Parsons-as-Help`; ôn tập bằng câu hỏi lặp lại giống bài cũ.
  - **Nhánh B — DEEP-CS Đầy đủ (Treatment Full):** Trọn bộ Bản đồ Đại dương Mở phi tuyến tính, 6 bước DEEP-CS, `Sonar Ping` không khóa cứng, `Adaptive Parsons-as-Help`, `Trợ Lý Lặn Socratic`, *Nhật ký Lặn*, hàng đợi Active Recall 1–3–7–21 ngày (Transfer Tasks) và `Sương Mù Phù Sa`.
  - **Nhánh C — A/B Bản đồ Mở Tối giản (Treatment Uncalibrated — Ablation Arm):** Có Bản đồ Đại dương Mở phi tuyến tính không khóa cứng, nhưng **tắt** cơ chế *Prediction Mismatch Dive Log*, **tắt** *Sương Mù Phù Sa* và thay *Active Recall Transfer* bằng ôn tập tự chọn thông thường. Nhánh C giúp chứng minh tách bạch: tự do phi tuyến tính đơn thuần dễ tạo ảo giác hiểu bài và lạc hướng nếu thiếu hệ thống hiệu chuẩn và giàn giáo thích ứng của DEEP-CS.

#### Lộ trình Thực nghiệm 4 Tuần

| Giai đoạn | Trọng tâm triển khai | Hoạt động của Học viên & Công cụ Đo lường | Dữ liệu thu thập chính |
| :--- | :--- | :--- | :--- |
| **Tuần 0 (Chuẩn bị — 3 ngày trước Pilot)** | Chuẩn hóa đầu vào & Chia nhánh | - Pre-Test tư duy tính toán & đọc hiểu mã cơ bản (15 phút, gắn thang tự tin để đo $OI$ nền).<br>- Khảo sát nền tảng học tập & động lực ban đầu.<br>- Chia ngẫu nhiên phân tầng vào 3 nhánh A, B, C. | Điểm Pre-Test, $OI_{\text{baseline}}$, hồ sơ nhân khẩu học ẩn danh. |
| **Tuần 1 (Khởi động & Khám phá `R1`–`R2`)** | Kiểm định Onboarding, $TTFA$ & định hướng ban đầu | - Học viên tự học tối thiểu 2,5–3 giờ/tuần trên nền tảng web.<br>- Nhánh B trải nghiệm đủ `Bước 1`–`Bước 6`, phát sinh các thẻ *Prediction Mismatch* đầu tiên và nhịp ôn tập `T+1d`, `T+3d`.<br>- Vi-khảo sát SDT lần 1 cuối tuần 1. | $TTFA$, $NDR$ ("Lost at Sea"), tỷ lệ sử dụng `Sonar Ping`, $PA_{\text{early}}$, tỷ lệ quay lại $D7$. |
| **Tuần 2 (Đào sâu `R2`–`R3` & Rút giàn giáo)** | Kiểm định `Adaptive Parsons` → `Pyodide Write-Code` & Điểm gãy ẩn dụ | - Tiếp cận các khái niệm dễ gây ảo giác (vòng lặp lồng, scope hàm, list aliasing ở `R3`).<br>- Kích hoạt nhịp ôn tập `T+7d` (tự viết không Parsons) và lớp `Sương Mù Phù Sa` đầu tiên.<br>- Phỏng vấn quan sát Think-Aloud (15 học viên mẫu, gồm cả người có tín hiệu *Lost at Sea*). | Scaffold Fade Rate ($SFR$), $\Delta PA$, $MRR_{\text{7d}}$, $BCR$, bản ghi định tính Think-Aloud. |
| **Tuần 3 (Tích hợp `Z3`–`Z4` & Dự án Thám hiểm)** | Kiểm định chuyển giao sâu & sở hữu `All mine` | - Hoàn thành 1 `⬡ Hải Trình Thám Hiểm (Expedition Project)` kết nối `R2`/`R3` sang xử lý dữ liệu thật `R5`.<br>- Tiếp tục xử lý hàng đợi `T+7d` và các nút phủ `Sương Mù Phù Sa`.<br>- Vi-khảo sát SDT lần 2 + đo nỗ lực nhận thức Paas. | Tỷ lệ hoàn thành dự án, chất lượng vượt test biên ẩn, SDT Autonomy & Competence, Retention $D14$. |
| **Tuần 4 (Kiểm định Chuyển giao, Lưu giữ `T+21d` & Tổng kết)** | Đo kết quả đầu ra & Ra quyết định | - **Post-Test Chuyển giao (30 phút):** Gồm 4 phần tương ứng 4 tầng Schulte (`Atoms` → `Macro`) bằng các bối cảnh hoàn toàn mới + yêu cầu tự đánh giá độ tự tin.<br>- **Delayed Retention Check (`T+21d`):** Đánh giá các khái niệm đã học từ Tuần 1 (đo $MRR_{\text{21d}}$).<br>- Khảo sát UX tổng thể & phỏng vấn sâu nhóm chuyển ngành. | $LE_{\text{time}}$, $E_{\text{cog}}$, $OI_{\text{post}}$, $MRR_{\text{21d}}$, Retention $D21$, Dropout Rate giữa 3 nhánh. |

#### Phương pháp Phân tích & Ngưỡng Quyết định (Decision Gates)
- **Phân tích thống kê:** Sử dụng **ANCOVA** (so sánh điểm Post-Test và Delayed Retention giữa 3 nhánh có kiểm soát điểm Pre-Test), **Linear Mixed-Effects Models** cho dữ liệu chuỗi thời gian (diễn tiến $PA$, $OI$ và $SFR$ qua 4 tuần), **Phân tích sống còn Kaplan–Meier** so sánh tỷ lệ bỏ học theo thời gian, và phân tích nội dung định tính trên *Nhật ký Lặn* để nhận diện các điểm gãy ẩn dụ phổ biến nhất.
- **Tiêu chí Quyết định sau Pilot 4 Tuần:**
  - **GO (Nhân rộng toàn bộ `R1`–`R5`):** Nhánh B vượt Nhánh A về $LE_{\text{time}}$ hoặc Điểm lưu giữ `T+21d` ($d \ge 0{,}35$), $OI_{\text{post}} < 12\%$, SDT Autonomy $\ge 5{,}5/7$, và $NDR < 12\%$.
  - **ITERATE (Tinh chỉnh giàn giáo & điều hướng):** Học tập hiệu quả nhưng $NDR \ge 12\%$ hoặc $SFR < 0{,}35$ → tăng độ rõ của **Hải Lưu Gợi Ý Mềm**, tinh chỉnh ngưỡng rút Parsons và rút ngắn thời lượng mỗi `▲ Phao Tự Kiểm Chứng`.
  - **PIVOT (Thiết kế lại cơ chế hiệu chuẩn):** Nếu Nhánh B không giảm được *Overconfidence Index* so với Nhánh C → xem xét lại chất lượng câu hỏi dự đoán ở `Bước 3` và thuật toán tạo biến thể Transfer Task ở `Bước 6`.

---

## 5. Sơ đồ Vòng lặp Khép kín Học tập – Telemetry – Giàn giáo Thích ứng – Tự Kiểm chứng

Sơ đồ dưới đây mô tả luồng dữ liệu thời gian thực và vòng lặp tự hiệu chuẩn khép kín trong hệ sinh thái **DEEP-CS**, kết nối từ từng cú nhấp chuột và dòng mã chạy trên trình duyệt đến động cơ giàn giáo không khóa cứng và hàng đợi ôn tập dài hạn.

```mermaid
flowchart TD
    subgraph S1["1. Tương tác Học tập trên Bản đồ Đại dương Mở (DEEP-CS)"]
        A1["Hệ Tọa Độ Hải Dương 2D (R1-R5 x Z1-Z4) và Thước Đo Độ Sâu"]
        A2["Bước 1: Hook và Sonar Ping (Tự chẩn đoán mềm không khóa cứng)"]
        A3["Bước 2: Trạm Mô Phỏng Bề Mặt (Unplugged Sim - Z1)"]
        A4["Bước 3-4: Phòng Lặn Mã Nguồn (PRIMM P-R-I-M-M và Pyodide - Z2, Z3)"]
        A5["Bước 5: Soi chiếu Điểm gãy Ẩn dụ sang Notional Machine và Hải Trình Thám Hiểm (Z4)"]
        A1 --> A2
        A2 --> A3
        A2 --> A4
        A3 --> A4
        A4 --> A5
    end

    subgraph S2["2. Động cơ Telemetry Ngữ nghĩa và Phát hiện Tín hiệu"]
        B1["Ghi nhận Predict vs. Run và Độ tự tin (1-5)"]
        B2["Theo dõi Thao tác Parsons, Lỗi Pyodide và Tốc độ Rút Giàn giáo"]
        B3["Giám sát Điều hướng (Tín hiệu Lost at Sea và Thời gian chạm Aha)"]
        B4["Phân loại Năng lực theo Rubric (Z1-Z4 x Schulte Block Model x PRIMM)"]
    end

    subgraph S3["3. Giàn giáo Thích ứng và Điều hướng Mềm (Không khóa cứng)"]
        C1["Tải nhận thức cao / Kẹt cú pháp: Kích hoạt Phao Ghép Khối Thích Ứng và Trợ Lý Lặn Socratic"]
        C2["Phát hiện Lost at Sea / Quá sâu: Nổi bật Vệt Hải Trình, La Bàn Toàn Cảnh và Hải Lưu Gợi Ý Mềm"]
        C3["Hiệu chuẩn vững (Calibrated Mastery): Rút dần giàn giáo và mở gợi ý lặn sâu Z3-Z4"]
    end

    subgraph S4["4. Bước 6: Nhật ký Lặn (Dive Log) và Tự Kiểm chứng Ngắt quãng"]
        D1["Lưu Dự đoán Sai Đáng Nhớ (Ưu tiên High-Confidence Error) và Bản đồ Điểm gãy Ẩn dụ"]
        D2["Hàng đợi Active Recall Thích ứng (1-3-7-21 ngày) và Bộ sinh Transfer Tasks mới"]
        D3["Mô hình Suy giảm Trí nhớ R(t): Phủ Sương Mù Phù Sa lên Hải đồ khi dưới ngưỡng"]
        D4["Phao Tự Kiểm Chứng (Self-Check Buoy): Tái hiệu chuẩn trên tình huống chuyển giao mới"]
        D1 --> D2
        D2 --> D3
        D3 --> D4
    end

    A2 --> B3
    A3 --> B1
    A4 --> B1
    A4 --> B2
    A5 --> B4

    B1 --> B4
    B2 --> B4
    B3 --> C2
    B2 --> C1
    B4 --> C3

    C1 -.->|"Hỗ trợ tức thời không phạt điểm"| A4
    C2 -.->|"Gợi ý hải lưu mềm, vẫn cho phép tự chọn"| A1
    C3 -.->|"Rút phao và khuyến khích tăng độ sâu"| A4

    B1 -->|"Ghi tự động Mismatch"| D1
    A5 -->|"Cập nhật Notional Machine"| D1
    B4 -->|"Cập nhật Độ ổn định S"| D2

    D4 -->|"Quét tan Sương Mù Phù Sa và cập nhật tọa độ sáng"| A1
    D4 -->|"Kết quả Transfer đưa ngược về Telemetry (MRR, OI)"| B4
    D4 -.->|"Nếu Sai + Tự tin cao: Reset về mốc 1 ngày và soi chiếu lại điểm gãy"| D1
```

### Diễn giải cơ chế vận hành của vòng lặp khép kín

1. **Vòng phản hồi vi mô trong phiên học (Real-Time Micro-Loop — S1 → S2 → S3 → S1):**
   Diễn ra trong vài giây ngay trên trình duyệt. Khi Telemetry (`S2`) phát hiện người học gặp khó ở `● Phòng Lặn Mã Nguồn` hay có dấu hiệu lạc hướng *Lost at Sea* trên `Hệ Tọa Độ Hải Dương 2D`, động cơ `S3` lập tức bơm đúng liều lượng **Phao Ghép Khối Thích Ứng**, lời gợi mở từ **Trợ Lý Lặn Socratic**, hoặc làm nổi nhẹ **Hải Lưu Gợi Ý Mềm** cùng **Vệt Hải Trình & La Bàn Toàn Cảnh** — và rút dần phao ngay khi người học cho thấy bằng chứng làm chủ.
2. **Vòng phản hồi vĩ mô chống quên & chống ảo giác (Long-Term Retention Loop — S1/S2 → S4 → S1/S2):**
   Diễn ra trên trục ngày (1–3–7–21 ngày). Mọi sai biệt dự đoán có độ tự tin cao và điểm gãy ẩn dụ đều chảy vào **Nhật ký Lặn (`S4`)**, tạo thành đầu vào cho bộ sinh **Transfer Tasks** (không lặp đề cũ). Khi độ tươi mới trí nhớ $R(t)$ suy giảm, **Sương Mù Phù Sa** nhẹ nhàng xuất hiện trên hải đồ để mời người học chạm vào **`▲ Phao Tự Kiểm Chứng`**. Kết quả tự kiểm chứng vừa quét tan phù sa trên bản đồ, vừa cập nhật ngược lại hồ sơ năng lực (`S2`), khép kín hoàn toàn chu trình tự học bền vững không cần bất kỳ cơ chế khóa cứng hay trừng phạt nào.
