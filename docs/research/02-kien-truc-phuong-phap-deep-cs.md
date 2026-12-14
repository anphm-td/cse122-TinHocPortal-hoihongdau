# Kiến trúc Tổng thể Phương pháp Học Tin học Khám phá Đại dương — DEEP-CS

> **Tên chuẩn hóa:** `DEEP-CS v2.0 — Phương pháp Hải Trình Đại Dương Mở có Ràng Buộc (Depth-Encoded Exploratory Pedagogy for Computer Science)`  
> **Phạm vi:** Phương pháp sư phạm tổng quát cho Tin học & Lập trình cơ bản trên nền tảng web tương tác (độc lập với mọi giáo trình cứng).  
> **Đối tượng mục tiêu:** Sinh viên đại học nhập môn (CS0/CS1) và người chuyển ngành tự học Tin học & Lập trình cơ bản.  
> **Cập nhật v2.0:** Tích hợp **Đồ thị Ràng buộc Mở khóa có Miễn trừ (*Gated DAG + Sonar Exemption*)**, **Trình Tự Tạo Lộ Trình Cá Nhân** và **Kiến trúc Tách 2 Lớp Độ phức tạp** (chi tiết tính toán định lượng tại [08-rang-buoc-lo-trinh-va-phan-tich-do-phuc-tap.md](./08-rang-buoc-lo-trinh-va-phan-tich-do-phuc-tap.md)).

---

## 1. Tên Phương pháp, Định vị & Tuyên ngôn Sư phạm

### 1.1. Tên gọi & Giải mã Kiến trúc `DEEP-CS`

**DEEP-CS — Phương pháp Hải Trình Đại Dương Mở** (*Depth-Encoded Exploratory Pedagogy for Computer Science*) là một kiến trúc sư phạm Tin học tương tác trên web, sử dụng **cấu trúc không gian 2 chiều của hải dương học** (các vùng sinh thái biển theo phương ngang × các tầng áp suất và ánh sáng theo chiều sâu) làm bản thể học để tổ chức tri thức Tin học & Lập trình cơ bản.

Mỗi chữ cái trong **D.E.E.P.** định danh một trụ cột kiến trúc không thể tách rời:

- **D — Depth-Encoded Abstraction (Mã hóa Độ sâu Trừu tượng):** Chiều sâu đại dương (0m → 11.000m) không phải phông nền trang trí, mà mã hóa trực tiếp 4 tầng trừu tượng và năng lực lập trình theo *Block Model* (Schulte, 2008) và chu trình *PRIMM* (Sentance et al., 2019) — từ trực quan không cú pháp ở Tầng Mặt Trời đến *Notional Machine* lõi và dự án hệ thống ở Tầng Đáy Sâu.
- **E — Exploratory Gated Chart (Hải đồ Mở Tự chủ có Chốt Ràng buộc):** Không bắt buộc đi theo một đường thẳng duy nhất, nhưng áp dụng **Chốt Ràng buộc Tiền đề trên đồ thị DAG** (chỉ mở 3 trạm bề mặt ban đầu, hoàn thành hoặc vượt qua *Kiểm tra Miễn trừ Sonar 3 phút* mới mở trạm sâu hơn) kết hợp **Trình Tự Tạo Lộ Trình Cá Nhân** để vừa bảo toàn quyền tự chủ vừa triệt tiêu rủi ro nhảy cóc mất nền và tê liệt lựa chọn.
- **E — Embodied Metaphor & Breakpoint (Ẩn dụ Hiện thân kèm Điểm Gãy Tường minh):** Dùng các hiện tượng và thiết bị thám hiểm đại dương để khởi tạo nhanh mô hình tư duy (*Mental Model*), đồng thời **chủ động chỉ rõ điểm gãy của ẩn dụ** nhằm bắc cầu sang *Notional Machine* chính xác (du Boulay, 1986; Sorva, 2013; Fincher et al., 2020).
- **P — PRIMM-Parsons Inquiry Loop (Vòng lặp Truy vấn PRIMM & Parsons Thích ứng):** Tổ chức mọi trạm học theo chu trình truy vấn chủ động *Unplugged → Predict–Run–Investigate → Modify–Make*, tích hợp phao cứu sinh không phạt *Adaptive Parsons-as-Help* (Hou, Ericson, & Wang, 2023), *Trợ lý Lặn Socratic* và ôn tập truy hồi chủ động (*Active Recall / Spaced Repetition*).

### 1.2. Đối tượng Mục tiêu & 4 Điểm Đau Thực tế Cần Giải quyết

Sinh viên đại học nhập môn và người chuyển ngành tự học Tin học chia sẻ 4 rào cản nhận thức – động lực đặc thù mà giáo trình truyền thống (slide lý thuyết + màn hình soạn thảo trắng trơn) thường thất bại:

1. **Hội chứng "tê liệt trước màn hình trắng" (Blank-Editor Paralysis):** Bị đẩy vào việc tự viết cú pháp quá sớm trước khi biết đọc, dự đoán và dò vết thực thi chương trình (Lister et al., 2004; Sentance et al., 2019).
2. **Mất phương hướng tự học ("Không biết bắt đầu từ đâu" và "học cái này để làm gì"):** Người chuyển ngành thường đã biết rời rạc vài mảng (như HTML hoặc chạy thử Python) nên cực kỳ ức chế nếu bị khóa cứng bắt học lại từ bài 1, nhưng lại hoang mang nếu bị thả vào một kho tài liệu không có bản đồ phụ thuộc (vấn đề mà Boot.dev và Brilliant trực tiếp nhắm tới).
3. **Tri thức rời rạc & Ngộ nhận về Notional Machine (Máy Khái niệm) (Fragile Knowledge & Misconceptions):** Nhớ thuộc lòng cú pháp nhưng không hình dung được điều gì diễn ra bên trong bộ nhớ, ngăn xếp gọi hàm hay đường truyền mạng — dẫn đến "kiến thức chắp vá" (*knowledge in pieces*, Sorva, 2013).
4. **Sợ sai và sụt giảm tự tin (Low CS Self-Efficacy):** Lỗi biên dịch/traceback khó hiểu kết hợp cơ chế chấm điểm phạt sai khiến người mới tin rằng "mình không có tư chất lập trình" và bỏ cuộc sớm.

### 1.3. Điểm Khác biệt Cốt lõi: Kiến trúc Tri thức Nội tại vs. Gamification Bề mặt

DEEP-CS **không phải** là gamification gắn vỏ đại dương (*"bông cải xanh bọc sô-cô-la"*). Bảng dưới đây phân định ranh giới thiết kế giữa hai cách tiếp cận:

| Chiều thiết kế | Gamification Bề mặt (Surface Gamification) | Phương pháp DEEP-CS (Kiến trúc Tri thức Nội tại) |
| :--- | :--- | :--- |
| **Vai trò chủ đề Đại dương** | Lớp vỏ mỹ thuật: thêm hình cá, rương kho báu, hình đại diện thợ lặn lên trên các bài trắc nghiệm khô khan. | **Đẳng cấu nhận thức (Structural Isomorphism):** Tọa độ ngang = miền tri thức Tin học; độ sâu = tầng trừu tượng; cảm biến/sonar/cáp ngầm = mô hình hóa trực tiếp thuật toán, bộ nhớ và mạng. |
| **Cơ chế động lực (SDT)** | Động lực ngoại sinh: điểm XP, bảng xếp hạng, huy hiệu, chuỗi ngày (streak) bắt buộc → dễ gây *hiệu ứng biện minh quá mức (overjustification)*, học để cày điểm. | **Động lực nội sinh:** Nuôi dưỡng tò mò khoa học (như *The Deep Sea* của Neal.fun & nhật ký thám hiểm NOAA), cảm giác làm chủ thực chất (*Competence*) và quyền chọn hướng đi (*Autonomy*). |
| **Cách xử lý lỗi sai** | Phạt mất tim (hearts/lives), trừ điểm, chặn không cho đi tiếp → tăng lo âu và kích hoạt né tránh thử nghiệm. | **Thử sai không phạt (Zero-Penalty Inquiry):** Dự đoán sai trong pha *Predict* là dữ liệu học tập quý giá; vấp lỗi trong pha *Make* tự động mở phao *Adaptive Parsons-as-Help* và gợi mở Socratic. |
| **Kiểm soát tiến độ** | Khóa cứng tuyến tính 1 chiều (phải xong Bài 1 mới mở Bài 2, không có lối tắt cho người đã biết) — triệt tiêu tự chủ của người học trưởng thành/chuyển ngành. | **Tự chủ có Chốt Ràng buộc (*Gated-but-Flexible DAG*):** Khóa theo đúng quan hệ tiền đề thực chất (tối đa 2 điều kiện/trạm), cho phép **tự tạo lộ trình** qua nhiều nhánh song song và có **Kiểm tra Miễn trừ 3 phút (*Sonar Exemption*)** cho người đã có nền. |
| **Đích đến của người học** | Thu thập đủ điểm/chứng chỉ hoàn thành bài tập đóng. | **Tự chủ Notional Machine & Hồ sơ Năng lực:** Khai mở toàn bộ hải đồ đo sâu cá nhân, làm chủ mô hình thực thi lõi và sở hữu các dự án thám hiểm chạy thật trên trình duyệt. |

### 1.4. Cơ sở Thực chứng (Học thuật & Khảo sát 7 Nền tảng Thực tế)

Kiến trúc DEEP-CS tổng hợp trực tiếp hai nguồn bằng chứng đã xác thực:

- **Nền tảng nghiên cứu Sư phạm Tin học:** *PRIMM* (Sentance, Waite, & Kallia, 2019), *Block Model* (Schulte, 2008), *Parsons Problems* & *Adaptive Parsons-as-Help* (Parsons & Haden, 2006; Ericson, Haynes-Magyar, & Hou, 2021–2023; Hou, Ericson, & Wang, 2023), *Notional Machines & Metaphor Breakpoints* (du Boulay, 1986; Sorva, 2013; Fincher et al., 2020), kết hợp *Lý thuyết Tải Nhận thức — CLT* (Sweller) và *Lý thuyết Tự quyết — SDT* (Deci & Ryan).
- **Tổng hợp thiết kế từ 7 nền tảng web đã khảo sát thực tế:**
  1. *The Deep Sea (Neal.fun):* Không gian cuộn dọc không rào cản gia nhập (*zero-onboarding*), thanh đo độ sâu neo nhận thức không gian liên tục (`60 METERS DEEP` → `468 METERS DEEP`), chuyển sắc ánh sáng khí quyển qua các tầng đại dương, và các vi-sự-kiện gây kinh ngạc (*bite-sized micro-facts*) nuôi dưỡng tò mò mà không cần điểm số.
  2. *NOAA Ocean Exploration Education:* Cấu trúc cụm chủ đề phi tuyến tính (8 hiện tượng biển sâu), trực quan hóa đo sâu đa tia (*multibeam sonar bathymetry*) với dải màu mã hóa độ sâu chân thực, cùng các câu hỏi khơi gợi truy vấn trực diện (*"What is bathymetry?"*, *"Dive Deeper"*).
  3. *Code.org — AI for Oceans:* Gia nhập không cần đăng nhập (*zero-login*), hệ thống ký hiệu nút phân tách rõ khái niệm thụ động (hình thoi) với thực hành tương tác (hình tròn), băng chuyền gán nhãn sinh vật biển trực quan minh họa trực tiếp thiên lệch phân loại (*classification bias*).
  4. *Brilliant:* Thanh chọn lĩnh vực ngang kết hợp mật độ tương tác cực cao (khái niệm ngắn xen kẽ thử thách), khung điền khối/lưới không gian 2D trước trình soạn thảo trắng, ưu tiên đọc và gỡ lỗi trước khi tự viết, cùng trợ lý Socratic *Koji*.
  5. *Boot.dev:* Giải bài toán mất phương hướng của người chuyển ngành bằng cách đan xen khái niệm nền tảng với dự án thực chiến (*Guided/Portfolio Projects*), môi trường Python 3 đa tệp chạy ngay trên trình duyệt bằng **Pyodide/WebAssembly** (`localStorage` tự lưu, không cần cài đặt) và cố vấn Socratic *Boots*.
  6. *PRIMM Portal:* Vòng lặp 5 bước *Predict–Run–Investigate–Modify–Make* và chu trình chuyển giao quyền sở hữu mã nguồn (*Not mine → Partly mine → All mine*), hỗ trợ lặp phi tuyến qua *P–R–I–M* trước *Make*.
  7. *CS Unplugged:* Nguyên lý *"No Computers Required"* (xây mô hình tư duy trước cú pháp) và *"Real Computer Science"* (lập trình là phương tiện, không phải mục đích cuối), thông qua các bài toán truy vấn cụ thể như *The Great Number Hunt* (tìm kiếm tuyến tính vs nhị phân), nến nhị phân, và trò ảo thuật bit chẵn lẻ.

---

## 2. Triết lý "Bản đồ Đại dương Mở" — Tự chủ có Hải đồ (Controlled Autonomy)

### 2.1. Giải quyết Tận gốc Nghịch lý `SDT Autonomy × CLT Cognitive Load`

Thiết kế trải nghiệm tự học Tin học phi tuyến tính đối mặt với một nghịch lý kinh điển trong khoa học nhận thức:

- **Theo Lý thuyết Tự quyết (SDT — Deci & Ryan):** Động lực nội sinh bền vững đòi hỏi đồng thời 3 nhu cầu tâm lý: **Tự chủ (Autonomy)**, **Năng lực (Competence)** và **Gắn kết (Relatedness)**. Nếu hệ thống khóa cứng bài học theo chuỗi tuyến tính, người học trưởng thành và người chuyển ngành mất ngay *Autonomy*.
- **Theo Lý thuyết Tải Nhận thức (CLT — Sweller):** Tin học có **mức độ tương tác phần tử (element interactivity)** cực cao (biến, trạng thái bộ nhớ, luồng điều khiển và kiểu dữ liệu cùng tác động lẫn nhau). Nếu trao tự do tuyệt đối không định hướng (*pure unguided discovery*), người mới sẽ rơi vào hội chứng **"lạc trong siêu không gian" (lost in hyperspace)**: tiêu tốn phần lớn bộ nhớ làm việc vào **tải ngoại lai (extraneous load)** — loay hoay chọn bài nào, không hiểu vì sao thiếu nền tảng — khiến cảm giác *Competence* sụp đổ và dẫn tới bỏ cuộc.

**Lời giải kiến trúc của DEEP-CS v2.0: Tự chủ có Chốt Ràng buộc & Tách 2 Lớp Độ phức tạp (*Gated Controlled Autonomy*).**

> *"Không đóng khung thành một đường ray duy nhất — mà dùng Chốt Ràng buộc Tiền đề (DAG) để bảo vệ nền tảng, kèm Trình Tự Tạo Lộ Trình và Kiểm tra Miễn trừ 3 phút cho người đã biết."*

Hệ thống giữ **quyền tự chọn mục tiêu & tự sắp xếp thứ tự giữa các nhánh độc lập**, đồng thời giới hạn **Vùng Biên Sẵn Sàng (*Active Frontier*)** còn đúng **`3–5` trạm** tại mọi thời điểm (giảm **54,4%** bit quyết định Hick–Hyman ngay khi bắt đầu từ `4,39` xuống `2,00 bit` — xem chứng minh toán học tại [08-rang-buoc-lo-trinh-va-phan-tich-do-phuc-tap.md](./08-rang-buoc-lo-trinh-va-phan-tich-do-phuc-tap.md)) thông qua **6 cơ chế định vị & chốt kiểm soát** trên web:

### 2.2. Sáu Cơ chế Định vị & Giàn giáo Mềm trên Web Tương tác

1. **Hệ Tọa Độ Hải Dương 2 Chiều & Thước Đo Độ Sâu (`2D Bathymetric Coordinate Grid & Depth Ticker`):**
   - Mọi đơn vị tri thức có tọa độ tường minh `[Vùng R1–R5] × [Tầng Z1–Z4]` kèm độ sâu danh định (`0m` đến `11.000m`).
   - Khi đang học trong bất kỳ trạm nào, một **Thước Đo Độ Sâu** cố định ở cạnh trái (cảm hứng từ đường đứt nét đo mét của *The Deep Sea*) luôn hiển thị vị trí hiện tại (VD: `620m · Tầng Chạng Vạng · Đọc & Dò vết`) và cho phép kéo trực tiếp để chuyển tầng trừu tượng.

2. **Sonar Ping & Chốt Mở Khóa có Miễn Trừ (`Prerequisite Gates & 3-Min Sonar Exemption`):**
   - Các trạm sâu (`Z2`–`Z4` và trạm cần nền liên vùng) được bảo vệ bởi **Chốt Ràng buộc Cứng (*Hard Gate*, tối đa 2 tiền đề trực tiếp/trạm)** — người học phải hoàn thành trạm nền mới mở khóa trạm kế tiếp.
   - Khi nhấp vào một trạm đang khóa **`🔒`**, người học luôn có **2 lối đi minh bạch**:
     - **Lối 1 — Thêm vào Lộ trình Cá nhân (*Custom Dive Route Builder*):** Hệ thống tự động truy ngược toàn bộ tiền đề còn thiếu theo *Topological Sort* và tạo ra lộ trình tối thiểu hợp lệ để mở khóa đích đó.
     - **Lối 2 — Kiểm tra Miễn trừ 3 phút (*Sonar Exemption Check*, dành cho người đã có nền tảng):** 2 câu *Predict-without-Run* + 1 bài sửa mã nhanh kiểm tra đúng phần tiền đề đang thiếu. Đạt $\ge 80\%$ sẽ gắn nhãn **`⚡ Miễn trừ có xác thực`** và mở ngay trạm đích; chưa đạt sẽ chỉ rõ đúng lỗ hổng và dẫn về trạm nền tương ứng (không phạt điểm, không mất tiến độ).

3. **Hải Đồ Sương Mù Đo Sâu & Sương Mù Phù Sa (`Bathymetric Fog-of-War & Memory Decay Haze`):**
   - Khác với bản đồ game che đen kín vùng chưa mở, Hải đồ DEEP-CS mượn công nghệ **đo sâu đa tia (multibeam sonar swath)** của NOAA: các vùng chưa khám phá vẫn hiển thị đầy đủ tên trạm, tọa độ và câu hỏi tò mò dưới dạng đường đồng mức mờ (độ phân giải thấp).
   - Khi người học trải nghiệm, dự đoán, giải bài và ghi *Nhật ký Lặn*, vùng biển đó được "quét sonar" bừng sáng thành **bản đồ địa hình đáy biển độ phân giải cao** mã hóa màu theo độ sâu — phản hồi trực quan tức thì cho cảm giác *Competence* mà không cần điểm thưởng ảo.
   - Theo chu kỳ quên (*forgetting curve* sau 7–14 ngày), trạm đã đo vẽ xuất hiện lớp **"Sương Mù Phù Sa" (Memory Decay Haze)** dịu nhẹ (không bao giờ xóa thành tích), mời người học ghé qua một *Phao Tự Kiểm Chứng* 60 giây để làm sáng lại bản đồ.

4. **Hải Lưu Gợi Ý Mềm (`Soft Currents & Recommended Routes`):**
   - Các đường hải lưu phát quang mảnh nối liền những trạm có quan hệ phụ thuộc khái niệm (cả chiều dọc trong cùng vùng biển lẫn chiều ngang xuyên vùng).
   - Người học có thể bật/tắt các **Tuyến Hải Lưu Gợi Ý** theo mục tiêu cá nhân (VD: *Quét Bề Mặt Toàn Cảnh*, *Lặn Sâu Lập Trình Thực Chiến*, *Chuyển Ngành Tăng Tốc*, *Thợ Lặn Hệ Thống*) như một lớp phủ dẫn đường mềm — luôn được phép rẽ nhánh sang bất kỳ vùng biển nào ngoài dòng chảy.

5. **Vệt Hải Trình & La Bàn Toàn Cảnh (`Dive Trail Breadcrumb & Overview Mini-Map`):**
   - Thanh điều hướng đầu trang hiển thị **Breadcrumb Hải trình** theo đúng ngữ cảnh: `[Vùng biển] › [Tầng độ sâu (m)] › [Trạm Lặn] › [Pha Truy vấn]`.
   - Nút **La bàn Toàn cảnh** mở cửa sổ *Overview + Detail Mini-Map* ghi lại vệt đường đi theo thời gian thực của người học, kèm hai nút thoát hiểm nhận thức một-nhấp: **"Nổi lên tầng nông hơn (Surface Up)"** khi thấy quá tải (tự động nhảy về mô phỏng Unplugged/Parsons của chính khái niệm đó) và **"Lặn sâu hơn (Dive Deeper)"** khi muốn tăng thách thức.

6. **Phao Ghép Khối Thích Ứng & Trợ Lý Lặn Socratic (`Adaptive Parsons-as-Help & Socratic Dive Companion`):**
   - Giàn giáo nhận thức ngay bên trong trạm học, giải quyết trực tiếp tải ngoại lai về cú pháp và bế tắc gỡ lỗi trong pha lập trình (trình bày chi tiết tại Mục 5).

#### Ba Cơ chế Bảo vệ Chống Tê liệt Lựa chọn & Quá tải Giao diện (Anti-Disorientation Safeguards)

Để bản đồ mở 20 trạm không gây choáng ngợp (*Choice Paralysis*) cho người mới chuyển ngành trong những phút đầu:

1. **Mỏ neo Khởi hành 10 giây (*Zero-Friction Entry Beacon*) & Hiển thị Tăng tiến (*Progressive Disclosure*):** Lần đầu mở nền tảng, hệ thống làm nổi bật 1 điểm chạm bề mặt gợi ý (`R1-Z1` hoặc `R2-Z1`) kèm nút chọn nhanh 1-nhấp 1 trong 4 *Tuyến Hải Lưu Gợi Ý Mềm*; chế độ mặc định ưu tiên phóng rõ tầng bề mặt `Z1` trước khi người học cuộn sâu xuống `Z2–Z4` (toàn bộ `Z2–Z4` vẫn luôn mở 100%).
2. **HUD Học tập Tối giản 3 Neo Thị giác (*Minimal 3-Anchor Learning HUD*):** Tách bạch hoàn toàn giữa *hệ phân loại thiết kế nội bộ* và *giao diện thực tế*. Khi ở trong Trạm Lặn, màn hình chỉ ghim cố định tối đa **3 thành phần**: (i) *Thước Đo Độ Sâu*, (ii) *Vệt Hải Trình / La Bàn Toàn Cảnh*, và (iii) *Nút Trợ Giúp Ngữ Cảnh*; các công cụ còn lại (*Parsons-as-Help*, *Trợ Lý Socratic*, *Micro-Bridge*, *Nhật ký Lặn*) chỉ mở đúng lúc (*just-in-time*) khi cần.
3. **Trạm Nối Nhanh Tại Chỗ 3–5 phút (*In-Drawer Micro-Bridge*) & Neo Quay Lại (*Bookmark & Return*):** Khi người học nhảy thẳng vào `Z3` (VD: `R4-Z3` hay `R5-Z3`) nhưng thiếu lát cắt kiến thức `for`/`dict`, họ có thể ôn nhanh 3–5 phút ngay trong ngăn trượt trên chính dữ liệu đang làm, hoặc bấm rẽ sang `R2`/`R3` có gắn **Neo Quay Lại 1-nhấp** trên *Vệt Hải Trình* để trở về đúng dòng code đang dở mà không đứt mạch mục tiêu.

### 2.3. Luồng Xử lý Điều hướng Tự chủ có Hải đồ (Mermaid)

```mermaid
flowchart TD
    Start(["Người học mở Bản đồ DEEP-CS v2.0 — 3 Cửa Lặn nền R1-Z1, R2-Z1, R3-Z1 mở sẵn"]) --> Action{"Chọn hành động"}
    Action -->|"Lặn vào trạm đang mở (🟢)"| Loop["Thực hiện Chu trình 4 Nhịp tinh gọn (Hậu trường 6 bước)"]
    Action -->|"Chọn 1+ trạm đích đang khóa (🔒)"| GateChoice{"Cách mở khóa trạm đích?"}

    GateChoice -->|"Tự tạo Lộ trình Cá nhân"| Planner["Động cơ DAG truy ngược tiền đề + Topological Sort -> Sinh Lộ trình tối thiểu hợp lệ"]
    GateChoice -->|"Đã biết nền: Thi Miễn trừ 3 phút"| Exempt["Sonar Exemption Check: 2 Predict + 1 Mini-Fix"]

    Planner --> Reorder["Người học tự do đổi thứ tự các nhánh song song (giữ nguyên chốt cứng)"]
    Reorder --> Loop

    Exempt -->|"Đạt >= 80%"| Unlocked["Gắn nhãn Miễn trừ có xác thực -> Mở khóa ngay trạm đích"]
    Exempt -->|"Chưa đạt"| SoftGuide["Chỉ rõ lỗ hổng & thêm đúng trạm nền thiếu vào Lộ trình"]
    Unlocked --> Loop
    SoftGuide --> Loop

    Loop --> Overload{"Gặp lỗi cú pháp hoặc bế tắc?"}
    Overload -->|"Có"| Rescue["Bấm nút duy nhất 'Cần Phao Hỗ Trợ': Parsons-as-Help hoặc Trợ lý Socratic"]
    Rescue --> Loop
    Overload -->|"Qua điều kiện Trạm"| Done(["Đánh dấu Hoàn thành ✅ -> Tự động mở khóa các trạm phụ thuộc & Lên lịch ôn 1-3-7-21d"])
```

---

## 3. Cấu trúc Bản đồ 2 Chiều: 5 Vùng Biển Tin Học × 4 Tầng Độ Sâu Trừu Tượng

### 3.1. Trục Ngang: 5 Vùng Biển Tin Học (`R1`–`R5`)

Trục ngang tổ chức toàn bộ nền tảng Khoa học Máy tính & Lập trình nhập môn thành 5 vùng biển độc lập tương đối về chủ đề nhưng liên thông qua các hải lưu khái niệm:

1. **`R1 — Vịnh Tín Hiệu (Signal Bay): Biểu diễn Thông tin & Tư duy Số`**  
   *Trọng tâm Tin học:* Bit/Byte, hệ nhị phân, mã hóa văn bản–hình ảnh–âm thanh, cổng logic cơ bản, phát hiện lỗi chẵn lẻ (parity), nén dữ liệu và biểu diễn dấu phẩy động.
2. **`R2 — Eo Biển Dòng Chảy (Current Strait): Thuật toán & Luồng Điều khiển Lập trình`**  
   *Trọng tâm Tin học:* Phân rã bài toán, biến & biểu thức, rẽ nhánh điều kiện, vòng lặp, hàm & trừu tượng hóa thủ tục, đệ quy cơ bản, tìm kiếm (tuyến tính vs nhị phân), sắp xếp và phân tích độ phức tạp tăng trưởng ($O$).
3. **`R3 — Rạn San Hô Lưu Trữ (Memory Reef): Cấu trúc Dữ liệu & Trạng thái Bộ nhớ`**  
   *Trọng tâm Tin học:* Tham chiếu đối tượng & aliasing, mảng/danh sách & chỉ mục từ 0, tính bất biến (immutability), bảng băm/từ điển, ngăn xếp & hàng đợi, cấu trúc cây/đồ thị cơ bản, mô hình Call Stack & Heap.
4. **`R4 — Hành Lang Cáp Ngầm (Abyssal Cable Trench): Mạng Máy tính, Web & An toàn Truyền tin`**  
   *Trọng tâm Tin học:* Chuyển mạch gói (packet switching), địa chỉ IP & DNS, kiến trúc Client–Server & HTTP/JSON API, cấu trúc Web/DOM, độ tin cậy TCP vs UDP, mã hóa khóa công khai & cơ chế TLS/HTTPS.
5. **`R5 — Vùng Biển Sinh Thái Dữ Liệu (Pelagic Data Gyre): Dữ liệu Thực tế & AI Nhập môn`**  
   *Trọng tâm Tin học:* Chu trình thu thập–làm sạch–biến đổi dữ liệu bảng, thống kê mô tả & trực quan hóa bất thường, trích xuất đặc trưng & học có giám sát cơ bản, thiên lệch dữ liệu (data bias), overfitting vs generalization, đạo đức & giới hạn AI.

### 3.2. Trục Dọc: 4 Tầng Độ Sâu Trừu Tượng (`Z1`–`Z4`)

Trục dọc đồng bộ 4 tầng hải dương học thực tế với lộ trình nhận thức **Block Model (Schulte, 2008)** × **PRIMM (Sentance et al., 2019)** × **Công cụ Tương tác Web**:

| Tầng Độ sâu | Dải độ sâu & Thẩm mỹ Đại dương | Trọng tâm Sư phạm (Block Model × PRIMM) | Quyền sở hữu mã | Môi trường Tương tác Web Chủ đạo |
| :--- | :--- | :--- | :--- | :--- |
| **`Z1 — Tầng Mặt Trời` (Sunlight Zone)** | `0–200m` · Nước xanh ngọc sáng rực, tầm nhìn rộng, áp suất thấp (`1–20 atm`). | **Trực quan hóa & Tư duy Unplugged:** Xây *Mental Model* ở chiều *Function/Purpose* trước khi xuất hiện cú pháp. Không viết code. | Tiền cú pháp (*Pre-code*) | Mô phỏng tương tác Canvas/SVG không cần gõ code (đèn nhị phân, lưới quét sonar, băng chuyền phân loại mẫu vật, kéo-thả gói tin). |
| **`Z2 — Tầng Chạng Vạng` (Twilight Zone)** | `200–1.000m` · Xanh lam thẫm dần, phát quang sinh học nhẹ, áp suất vừa (`20–100 atm`). | **Đọc, Dự đoán, Dò vết & Ghép khối:** *PRIMM (Predict–Run–Investigate)* + *Parsons Problems*; chuyển từ *Text Surface* sang *Program Execution* mức Atoms & Blocks. | *Không phải của mình (Not mine)* | Trình đọc mã có hộp khóa dự đoán mềm, trình dò vết chạy từng bước (*Step-by-Step Visual Tracer*), khung ghép khối Parsons 2D hỗ trợ thụt lề. |
| **`Z3 — Tầng Vực Tối` (Midnight Zone)** | `1.000–4.000m` · Xanh đen sâu, tuyết biển trôi chậm, ánh sáng tập trung tối đa vào vùng mã. | **Biến đổi & Lập trình Trực tiếp:** *PRIMM (Modify → Make)* ở mức *Relations & Macro Structure*; kích hoạt *Adaptive Parsons-as-Help* khi vấp lỗi. | *Một phần → Hoàn toàn của mình (Partly → All mine)* | Trình soạn thảo Python 3 chạy trực tiếp trên trình duyệt qua **Pyodide / WebAssembly** (`localStorage` tự lưu), kiểm thử kịch bản tức thì, giải thích traceback sư phạm. |
| **`Z4 — Tầng Đáy Sâu / Rãnh Đại Dương` (Abyssal & Hadal Trench)** | `4.000–11.000m` · Đen tuyền vùng đáy rãnh, tín hiệu phát quang sắc nét, đồng hồ đo áp suất hiệu năng. | **Notional Machine Lõi, Biên Giới Hạn & Dự án Thám hiểm:** Bóc tách trọn vẹn *Notional Machine*, đánh giá hiệu năng/edge cases, kiến tạo dự án tích hợp liên vùng. | *Hoàn toàn của mình + Hệ thống (System Ownership)* | Workspace Pyodide đa tệp, X-Quang bộ nhớ (Stack/Heap Visualizer), trình đo áp suất hiệu năng ($10^5$ điểm đo), trình mô phỏng gói tin/ranh giới quyết định AI, xuất Portfolio. |

### 3.3. Sơ đồ Kiến trúc Không gian 2 Chiều (5 Vùng × 4 Tầng)

```mermaid
flowchart TD
    subgraph Z1["Z1 — Tầng Mặt Trời 0-200m: Trực quan hóa & Tư duy Unplugged"]
        direction LR
        R1Z1["R1-Z1: Đèn Hiệu Nhị Phân & Điểm Ảnh"]
        R2Z1["R2-Z1: Chiến Thuật Quét Miệng Phun"]
        R3Z1["R3-Z1: Khoang Mẫu Vật & Thẻ Đánh Dấu"]
        R4Z1["R4-Z1: Phao Chuyển Tiếp & Kiện Tin"]
        R5Z1["R5-Z1: Băng Chuyền Nhận Diện Sinh Vật"]
    end

    subgraph Z2["Z2 — Tầng Chạng Vạng 200-1.000m: PRIMM P-R-I & Ghép khối Parsons"]
        direction LR
        R1Z2["R1-Z2: Dò Vết Mã Hóa & Bit Chẵn Lẻ"]
        R2Z2["R2-Z2: Dự Đoán Rẽ Nhánh & Vòng Lặp ROV"]
        R3Z2["R3-Z2: Dò Vết Danh Sách & Từ Điển"]
        R4Z2["R4-Z2: Đọc Gói HTTP & Định Dạng JSON"]
        R5Z2["R5-Z2: Khảo Sát Dữ Liệu & Nhãn Lệch"]
    end

    subgraph Z3["Z3 — Tầng Vực Tối 1.000-4.000m: PRIMM Modify-Make & Pyodide WebAssembly"]
        direction LR
        R1Z3["R1-Z3: Lập Trình Bộ Giải Mã & Nén RLE"]
        R2Z3["R2-Z3: Viết Hàm Tìm Kiếm Nhị Phân"]
        R3Z3["R3-Z3: Quản Lý Kho Mẫu Bằng Map & Stack"]
        R4Z3["R4-Z3: Xây Bộ Phân Tích API & Giao Thức"]
        R5Z3["R5-Z3: Làm Sạch Dữ Liệu & Bộ Phân Loại"]
    end

    subgraph Z4["Z4 — Tầng Đáy Sâu 4.000-11.000m: Notional Machine Lõi & Dự án Thám hiểm"]
        direction LR
        R1Z4["R1-Z4: Dấu Phẩy Động & Giới Hạn Bit"]
        R2Z4["R2-Z4: Stress-Test Big-O & Đệ Quy"]
        R3Z4["R3-Z4: X-Quang Stack-Heap & Aliasing"]
        R4Z4["R4-Z4: Mô Phỏng TLS & Định Tuyến Mất Gói"]
        R5Z4["R5-Z4: Ranh Giới Quyết Định & Kiểm Toán AI"]
    end

    R1Z1 -.-> R1Z2 -.-> R1Z3 -.-> R1Z4
    R2Z1 -.-> R2Z2 -.-> R2Z3 -.-> R2Z4
    R3Z1 -.-> R3Z2 -.-> R3Z3 -.-> R3Z4
    R4Z1 -.-> R4Z2 -.-> R4Z3 -.-> R4Z4
    R5Z1 -.-> R5Z2 -.-> R5Z3 -.-> R5Z4

    R1Z1 -.->|"Hải lưu liên vùng"| R3Z2
    R2Z2 -.->|"Hải lưu liên vùng"| R3Z3
    R3Z3 -.->|"Hải lưu liên vùng"| R5Z3
    R1Z2 -.->|"Hải lưu liên vùng"| R4Z2
```

*(Danh mục chi tiết toàn bộ 20 Trạm Lặn chuẩn `R1-Z1`–`R5-Z4`, quy chuẩn mã nút con `[R#]-[Z#]-[MãNút]`, xung Sonar Ping và 4 tuyến Hải Lưu Gợi Ý được đặc tả đầy đủ trong [03-ban-do-dai-duong-mo-va-an-du-cot-loi.md](./03-ban-do-dai-duong-mo-va-an-du-cot-loi.md).)*

---

## 4. Ma trận Ẩn dụ Sư phạm Lõi & Điểm Gãy Ẩn dụ (Metaphor Bridge & Breakpoint Guardrails)

### 4.1. Nguyên tắc Chống Ngộ nhận theo Sorva (2013) & Fincher et al. (2020)

Ẩn dụ ý niệm (*conceptual metaphors*) là đòn bẩy nhận thức không thể thiếu để người mới nắm bắt nhanh các thực thể trừu tượng trong Tin học. Tuy nhiên, nghiên cứu sư phạm Tin học chỉ ra rằng **mọi ẩn dụ đều tất yếu sụp đổ tại một ranh giới nào đó**; nếu không dạy tường minh ranh giới này, ẩn dụ sẽ sinh ra **ngộ nhận bền vững (persistent misconceptions)** cản trở lập trình ở tầng sâu (Sorva, 2013).

Vì vậy, DEEP-CS áp dụng quy tắc **"Bắc cầu 3 nhịp"** (*Metaphor Bridge Protocol*) cho mọi khái niệm lõi:

1. **Khởi tạo trực giác (Bootstrap — Tầng Z1/Z2):** Dùng hiện tượng hoặc công cụ đại dương cụ thể để tạo điểm neo nhận thức.
2. **Kiểm định ranh giới (Breakpoint Stress-Test — cuối Z2/Z3):** Chủ động đưa ra một tình huống biên khiến mô hình ẩn dụ ban đầu dự đoán sai kết quả thực tế.
3. **Bật lớp X-Quang Notional Machine (Accurate Transition — Z3/Z4):** Chuyển sự chú ý (*education of attention*, Fincher et al., 2020) sang mô hình thực thi chính xác của máy tính thông qua trình mô phỏng đa tầng trên trình duyệt.

### 4.2. Ma trận 12 Khái niệm Tin học Cốt lõi ↔ Ẩn dụ Đại dương & Điểm Gãy

| # | Khái niệm Tin học (Vùng) | Ẩn dụ Khám phá Đại dương | Giá trị Khởi tạo Mental Model | Điểm Gãy Ẩn dụ (Where the Metaphor Breaks) | Cách Chuyển sang Notional Machine Chính xác trên Web |
| :-: | :--- | :--- | :--- | :--- | :--- |
| **1** | **Bit & Biểu diễn Nhị phân** (`R1`) | Đèn hiệu hàng hải hai trạng thái (Sáng/Tắt) hoặc phao báo nổi/chìm. | Hiểu nhanh bản chất hai trạng thái vật lý và cách ghép nhiều đèn để biểu diễn số lượng tổ hợp tăng theo $2^n$. | Lầm tưởng trạng thái `0` nghĩa là *"trống/không có dữ liệu"*; không giải thích được **số âm (bù hai)**, **sai số dấu phẩy động (IEEE 754)** và nguyên lý cùng một chuỗi bit mang nghĩa khác nhau tùy kiểu. | **Trình Giải Mã Bit Đa Kiểu:** Hiển thị một thanh 8/32 bit cố định cạnh 4 bộ giải mã song song (`uint`, `int bù hai`, `ASCII`, `IEEE 754 float`) để người học thấy *Dữ liệu = Chuỗi bit + Quy ước kiểu*. |
| **2** | **Biến & Phép Gán** (`R2`/`R3`) | Từ **Khoang chứa mẫu vật có nhãn** (Z1) nâng cấp lên **Thẻ phao RFID buộc dây vào mẫu vật** (Z2–Z3). | Tạo trực giác ban đầu về việc đặt tên để lưu và tái sử dụng dữ liệu đo sâu. | Ẩn dụ "chiếc hộp" gãy hoàn toàn ở 3 chỗ: (1) hiểu `x = x + 1` là phương trình toán học vô nghiệm; (2) không giải thích được **aliasing** (`b = a` trên `list` khiến sửa `b` làm đổi cả `a`); (3) tưởng biến lưu được lịch sử các giá trị trước đó. | **X-Quang Namespace & Heap (Memory Reef Visualizer):** Vẽ tách biệt bảng *Tên biến (Frame)* có mũi tên tham chiếu trỏ tới *Đối tượng có ID, Kiểu & Giá trị trong Heap*; nhấn mạnh sự khác biệt *mutable vs immutable*. |
| **3** | **Luồng Điều khiển & Rẽ nhánh `if/else`** (`R2`) | Ngã rẽ hải lưu nơi tàu ROV đọc cảm biến áp suất để chọn một hành lang lặn. | Nắm ngay tính loại trừ giữa các nhánh và mối liên hệ giữa điều kiện với hành động. | Ngộ nhận **giám sát thường trực** & **nhân cách hóa**: người mới tưởng lệnh `if depth > 500:` là một công tắc cảnh báo tự động bật bất kỳ lúc nào `depth` đổi về sau, thay vì chỉ kiểm tra đúng 1 lần khi luồng chạy tới dòng đó. | **Con trỏ Thực thi Rời rạc (Instruction Pointer Tracer):** Chạy từng dòng, làm sáng biểu thức điều kiện đánh giá thành `True`/`False` tại đúng thời điểm con trỏ đi qua, sau đó nhảy dòng không quay lại nếu không có vòng lặp. |
| **4** | **Vòng lặp & Biến Trạng thái** (`R2`) | Tàu quét sonar đi theo đường chữ chi từng dải đáy biển cho đến khi hết vùng hoặc cạn pin. | Hình dung trực quan tính lặp có điều kiện dừng và quá trình tích lũy kết quả sau mỗi lượt quét. | Tưởng vòng `while` thoát **tức thì ngay giữa thân vòng** khi điều kiện vừa sai; hoặc hiểu biến chạy trong `for` như các bản sao chạy đồng thời thay vì tuần tự, dẫn đến lỗi lệch 1 đơn vị (*off-by-one*). | **Bảng Dò Vết Chu Kỳ (Loop State Trace Table):** Minh họa tường minh 4 pha mỗi vòng: `Đánh giá điều kiện đầu vòng → Chạy trọn khối thân → Cập nhật trạng thái → Quay lại đầu vòng`. |
| **5** | **Hàm, Tham số & Phạm vi Biến** (`R2`/`R3`) | Khoang thao tác kín (*Submersible Airlock*): nạp mẫu qua cửa đầu vào (tham số), xử lý biệt lập, đẩy kết quả qua cửa xuất (`return`). | Tách bạch giao diện gọi hàm với phần cài đặt bên trong; khuyến khích tư duy mô-đun. | (1) Đánh đồng **`print` (phát chữ ra màn hình)** với **`return` (trả giá trị cho nơi gọi)**; (2) nhầm biến cục bộ cùng tên với biến toàn cục; (3) bối rối khi truyền đối tượng *mutable* (`list`/`dict`) qua cửa nạp nhưng chỉnh sửa bên trong lại ảnh hưởng ra ngoài. | **Ngăn xếp Khung Gọi Hàm (Call Stack Frames):** Mỗi lời gọi hàm đẩy (`push`) một khung cục bộ mới kèm địa chỉ quay về; lệnh `return` hủy (`pop`) khung và thay thế trực tiếp biểu thức lời gọi bằng giá trị trả về. |
| **6** | **Tìm kiếm & Độ phức tạp Thuật toán** (`R2`) | Quét từng ô đáy biển (*Linear*) vs. Chiến thuật "Chia đôi Vực Sâu" nhờ nhiệt độ tăng dần về miệng phun (*Binary Search*). | Cảm nhận tức thì sức mạnh của chia đôi không gian tìm kiếm trên dữ liệu có thứ tự (*The Great Number Hunt*). | Ba điểm gãy lớn: (1) Sóng sonar vật lý mất thời gian tỷ lệ theo khoảng cách (~1.500 m/s trong nước), khác với truy cập ngẫu nhiên $O(1)$ của mảng liên tiếp trong RAM (sẽ sụp đổ trên Linked List); (2) Quên **điều kiện tiền sắp xếp** $O(n \log n)$ và chi phí hằng số khi $n$ nhỏ; (3) Hiểu nhầm Big-O là số giây chạy thực tế thay vì tốc độ tăng trưởng phép toán. | **Bộ Đếm Phép Toán & Biểu Đồ Áp Suất Tăng Trưởng:** Đếm số phép so sánh cơ bản độc lập máy tính khi trượt $n$ từ $10 \to 10^5$, vẽ song song đường cong $O(1), O(\log n), O(n), O(n^2)$. |
| **7** | **Mảng / Danh sách & Chỉ mục từ 0** (`R3`) | Dãy khoang mẫu liền kề trên thanh ray; chỉ mục `i` là **số bước dịch chuyển (offset)** từ khoang đầu tiên (`0` bước = khoang đầu). | Giải thích tự nhiên vì sao phần tử đầu là `index 0` và truy cập theo chỉ số rất nhanh. | Nếu chỉ nghĩ như "dãy ngăn tủ đánh số", người học không hiểu vì sao chèn vào đầu danh sách tốn $O(n)$ (dịch chuyển toàn bộ phần tử sau), hay trong Python một `list` chứa được nhiều kiểu khác nhau nhờ lưu **mảng con trỏ** chứ không lưu trực tiếp giá trị to nhỏ lẫn lộn. | **Sơ đồ Vùng nhớ Liền kề & Công thức Dịch địa chỉ:** Trực quan hóa `base_addr + i * slot_size` (mảng con trỏ tham chiếu + cơ chế cấp phát động *over-allocation* khi `append`). |
| **8** | **Bảng Băm / Từ điển (`dict`)** (`R3`) | Kho mẫu vật gắn "máy tính tọa độ tức thì" biến trực tiếp tên loài thành số ngăn mà không cần dò từng ngăn. | Hiểu ngay lợi thế tra cứu gần như tức thì theo khóa (*key → value*) so với duyệt danh sách. | Tưởng mọi kiểu dữ liệu đều làm được khóa (không hiểu tính **bất biến / hashability** của khóa); không biết có **xung đột băm (hash collision)** nên tưởng mọi thao tác luôn tuyệt đối $O(1)$ cả trong trường hợp xấu nhất. | **Trình Mô Phỏng Bảng Băm:** Hiển thị phép tính `hash(key) % capacity`, ô chứa (*buckets*), cách xử lý va chạm (*chaining / open addressing*) và lý do thay đổi khóa *mutable* sẽ làm mất dấu vị trí lưu. |
| **9** | **Đệ quy & Chồng Khung Thực thi** (`R2`/`R3`) | Tàu lặn mẹ thả tàu con nhỏ hơn vào khe nứt hẹp hơn đến tận đáy khe (*Base Case*), rồi lần lượt chuyền mẫu ngược lên tàu mẹ. | Tạo hình ảnh tự nhiên về phân rã bài toán tự đồng dạng và điều kiện dừng. | Coi đệ quy như "vòng lặp chạy một chiều xuống đáy", bỏ quên **pha nổi lên tổng hợp kết quả (unwinding)**; không thấy mỗi lần gọi đều chiếm thêm bộ nhớ ngăn xếp dẫn đến **Stack Overflow / `RecursionError`**. | **Cây Lời Gọi song hành Ngăn Xếp LIFO:** Mô phỏng rõ từng nhịp `Push` (lặn xuống bài toán con), chạm `Base Case`, và nhịp `Pop` (nổi lên cộng gộp kết quả) kèm thanh đo giới hạn chiều sâu ngăn xếp. |
| **10** | **Chuyển mạch Gói & TCP/UDP** (`R4`) | Chia bản đồ đo sâu lớn thành nhiều nang thủy âm đánh số (`1/5`, `2/5`...) thả theo các dòng hải lưu khác nhau; trạm bờ gửi `ACK` báo nhận (TCP) hoặc chấp nhận mất vài điểm để phát trực tiếp (UDP). | Nắm ngay tư tưởng chia mảnh gói tin, đa đường truyền và đánh đổi giữa độ tin cậy với độ trễ. | Tưởng mọi gói tin luôn đi theo **cùng một ống dây cố định** và tới **đúng thứ tự gửi**; gộp chung vai trò của IP, TCP và HTTP thành một "đường truyền mờ ảo không độ trễ vật lý". | **Mô Phỏng Đóng Gói Phân Tầng (Packet Inspector):** Theo dõi từng gói tin mang tiêu đề phân tầng (`HTTP → TCP Seq/ACK → IP Dest → Link`), tạo tình huống rớt gói/đến đảo thứ tự và quan sát cơ chế đệm sắp xếp lại + truyền lại. |
| **11** | **Mã hóa Khóa Công khai & HTTPS/TLS** (`R4`) | Hộp áp suất có **ổ khóa mở công khai (Public Key)** để ai cũng khóa được, nhưng chỉ trạm trung tâm có **chìa mở riêng (Private Key)** kèm con dấu chứng thư xác nhận danh tính trạm. | Phân biệt tức thì bản chất mã hóa bất đối xứng (một chiều khóa, một chiều mở) và xác thực danh tính. | (1) Tưởng toàn bộ lưu lượng Web được mã hóa trực tiếp bằng khóa bất đối xứng (thực tế quá chậm); (2) lầm tưởng biểu tượng ổ khóa HTTPS đảm bảo **nội dung trang web an toàn/không lừa đảo**. | **Sơ đồ Bắt Tay TLS Lai (Hybrid Handshake):** Minh họa chuỗi *Xác minh Chứng thư → Trao đổi Khóa Phiên bằng Bất đối xứng → Mã hóa dữ liệu nhanh bằng Đối xứng*, tách bạch rõ *Bí mật*, *Toàn vẹn* và *Xác thực tên miền*. |
| **12** | **Học máy, Đặc trưng & Thiên lệch Dữ liệu** (`R5`) | Huấn luyện tàu robot AI phân biệt sinh vật biển và rác nhựa từ các mẫu ảnh gán nhãn (mở rộng từ *AI for Oceans*). | Nhận ra ngay AI học từ dữ liệu gán nhãn và các đặc trưng đo được, không phải lập trình tay mọi quy tắc cứng. | **Nhân cách hóa AI & Nhầm quy tắc đặt tay với học thống kê:** (1) Tưởng mô hình "hiểu con cá như người" hoặc "khách quan tuyệt đối", không thấy mô hình chỉ khớp tương quan thống kê trên vector đặc trưng số nên dễ dính **bias** và **overfitting**; (2) Cần phân biệt rạch ròi giữa bộ phân loại tuyến tính đặt trọng số thủ công (*rule-based heuristic*) với mô hình học máy khớp tham số tự động từ dữ liệu huấn luyện (*data-fitted model*). | **Không Gian Đặc Trưng & Đường Biên Quyết Định (Feature Space Plot):** Trực quan hóa điểm dữ liệu trên trục đặc trưng số, đường biên phân loại cập nhật theo hàm mất mát (*loss*) và so sánh độ chính xác trên tập *Train* vs tập *Unseen Test* bị lệch phân bố. |

---

## 5. Vòng lặp Học Truy vấn Tương tác trên Web (Chu trình Chuẩn cho 1 Trạm Lặn)

### 5.1. Kiến trúc 2 Lớp: 4 Nhịp Tinh gọn cho Người học trên Động cơ 6 Bước Hậu trường

Để giảm độ phức tạp nhận thức khởi đầu xuống chuẩn Cowan ($4 \pm 1$), **trên giao diện người học** chỉ hiển thị **4 Nhịp học cực gọn**: **`① Chạm (Explore)`** → **`② Đoán (Trace)`** → **`③ Làm (Build)`** → **`④ Neo (Anchor)`** (chi tiết bảng ánh xạ tại [08-rang-buoc-lo-trinh-va-phan-tich-do-phuc-tap.md](./08-rang-buoc-lo-trinh-va-phan-tich-do-phuc-tap.md)). Ở **lớp động cơ sư phạm hậu trường**, 4 nhịp này vận hành theo chu trình truy vấn 6 bước đầy đủ kết hợp *CS Unplugged*, *PRIMM*, *Schulte's Block Model*, *Adaptive Parsons-as-Help*, *Socratic Tutoring* và *Active Recall*:

1. **`Bước 1 — Đánh Thức Tò Mò & Phát Xung Sonar (Hook & Sonar Ping)`** *(1–2 phút)*  
   Mở đầu bằng một vi-sự-kiện hoặc câu hỏi khoa học đại dương có thật (phong cách *Neal.fun* & *NOAA*, VD: *"Làm sao tàu Okeanos Explorer tìm thấy một miệng phun rộng 30m giữa đáy biển dài 40km chỉ trong 11 lần quét?"*), đi kèm xung **Sonar Ping** mềm để kiểm tra cảm giác sẵn sàng mà không khóa lối vào.
2. **`Bước 2 — Khám Phá Không Cú Pháp (Unplugged Inquiry & Mental Model)`** *(3–8 phút)*  
   Người học trực tiếp thao tác trên một mô phỏng tương tác không dùng code (bật đèn nhị phân, tự chia đôi vùng quét đáy biển, kéo thẻ gán nhãn sinh vật, gửi kiện tin qua mạng phao) để tự rút ra quy luật trước khi nhìn thấy cú pháp lập trình.
3. **`Bước 3 — Dự Đoán, Chạy & Khảo Sát (PRIMM: Predict–Run–Investigate)`** *(5–10 phút)*  
   - **Predict:** Quan sát đoạn mã hoàn chỉnh có sẵn (*Not mine*) và chọn/nhập dự đoán đầu ra trước khi nút *Chạy* mở hiệu ứng đối chiếu (không trừ điểm khi đoán sai; sự lệch pha giữa dự đoán và thực tế chính là động cơ chỉnh sửa mô hình tư duy).
   - **Run:** Chạy mã ngay trên trình duyệt bằng *Visual Step-by-Step Tracer* để thấy từng dòng lệnh làm thay đổi trạng thái biến/mô phỏng đại dương ra sao.
   - **Investigate:** Trả lời 2–3 câu hỏi có chủ đích theo **Schulte's Block Model** (nhận diện thành phần cú pháp → dò vết biến qua từng vòng lặp → giải thích mục đích cả khối lệnh → tìm lỗi cố ý hoặc lắp bài Parsons ngắn).
4. **`Bước 4 — Biến Đổi & Kiến Tạo Có Phao Thích Ứng (PRIMM: Modify–Make + Adaptive Parsons-as-Help & Socratic Companion)`** *(8–20 phút)*  
   - **Modify (*Partly mine*):** Chỉnh sửa 1–2 điều kiện biên hoặc tham số trong mã sẵn có để đáp ứng nhiệm vụ hải dương mới.
   - **Make (*All mine*):** Tự viết hàm/chương trình giải bài toán mới ngay trên trình soạn thảo **Pyodide / WebAssembly** tích hợp bộ kiểm thử kịch bản tự động (*Dive Rig Diagnostics*).
   - **Hai cơ chế cứu sinh không phạt hoạt động song song:**
     - **Phao Ghép Khối Thích Ứng (`Adaptive Parsons-as-Help`):** Dựa trên nghiên cứu thực nghiệm của Hou, Ericson, & Wang (2023), bất cứ khi nào người học vấp lỗi cú pháp lặp lại, bế tắc >90 giây hoặc chủ động bấm *"Bật Phao Ghép Khối"*, nhiệm vụ viết mã từ đầu chuyển êm sang **bài toán Parsons kéo-thả 2D** (hỗ trợ thụt lề Python, chỉ dùng tối đa `0–2` khối gây nhiễu hợp lý theo khuyến nghị của Haynes-Magyar & Ericson 2021–2022 để không làm vọt tải ngoại lai và không ép cấu trúc giải bất tự nhiên). Sau khi ghép đúng logic, người học được mời quay lại chế độ viết mã để tự điều chỉnh — **không trừ điểm, không mất tiến độ**.
     - **Trợ Lý Lặn Socratic (`Socratic Dive Companion`):** Lấy cảm hứng từ *Boots* (Boot.dev) và *Koji* (Brilliant), trợ lý AI tương tác tuân thủ **thang 4 cấp gợi mở Socratic** và **tuyệt đối không xuất lời giải hoàn chỉnh**:
       - *Cấp 1 (Định hướng mục tiêu):* Hỏi lại đầu vào/đầu ra mong đợi của nhiệm vụ.
       - *Cấp 2 (Thu hẹp vị trí dò vết):* Chỉ ra dòng lệnh hoặc trạng thái biến đang lệch kỳ vọng bằng câu hỏi (*"Ở vòng lặp thứ 3, giá trị `mid` đang bằng bao nhiêu?"*).
       - *Cấp 3 (Tách nhỏ bước giải):* Đề xuất kiểm chứng một bước trung gian độc lập hoặc gợi ý bật *Parsons-as-Help*.
       - *Cấp 4 (Soi ví dụ tương đồng):* Đưa một ví dụ siêu nhỏ khác ngữ cảnh để người học tự đối chiếu và hoàn thiện mã của mình.
5. **`Bước 5 — Soi Chiếu Điểm Gãy & Chuyển Sang Notional Machine (Metaphor Breakpoint & Notional Machine Reveal)`** *(3–5 phút)*  
   Kích hoạt một *tình huống biên bất ngờ* làm ẩn dụ đại dương ban đầu "gãy" (VD: sao chép danh sách mẫu vật bằng `b = a` rồi thêm phần tử vào `b`, thấy `a` cũng đổi theo), từ đó bật **Chế độ X-Quang Notional Machine** để chốt chặt cơ chế thực thi chuẩn xác.
6. **`Bước 6 — Ghi Nhật Ký Lặn & Neo Phao Ôn Tập (Dive Log Reflection & Active Recall Buoy)`** *(2–3 phút)*  
   Người học viết 2–3 câu tự giải thích (*self-explanation*) vào **Nhật ký Lặn (Dive Log)** theo mẫu gợi ý (*"Mình từng đoán... / Thực tế máy tính làm... / Quy tắc cốt lõi cần nhớ..."*), lưu đoạn mã tốt nhất thành mẫu vật cá nhân, quét sáng vùng **Hải Đồ Sương Mù**, và tự động lên lịch **Phao Tự Kiểm Chứng (Active Recall / Spaced Repetition)** ở mốc `+1 ngày`, `+3 ngày`, `+7 ngày`, `+21 ngày`.

### 5.2. Sơ đồ Vòng lặp Truy vấn & Nhánh Cứu sinh Không Phạt (Mermaid)

```mermaid
flowchart TD
    S1["Bước 1: Đánh Thức Tò Mò & Phát Xung Sonar"] --> S2["Bước 2: Khám Phá Không Cú Pháp — Unplugged Inquiry"]
    S2 --> S3P["Bước 3a: PRIMM Predict — Ghi nhận dự đoán mềm"]
    S3P --> S3R["Bước 3b: PRIMM Run — Chạy Visual Tracer đối chiếu"]
    S3R --> S3I["Bước 3c: PRIMM Investigate — Dò vết theo Block Model"]
    S3I --> S4M["Bước 4a: PRIMM Modify — Biến đổi mã có sẵn"]
    S4M --> S4K["Bước 4b: PRIMM Make — Tự lập trình trên Pyodide"]

    S4K --> Check{"Kiểm định Kịch bản & Tự tin?"}
    Check -->|"Vấp lỗi cú pháp hoặc bế tắc"| HelpChoice{"Chọn Phao Cứu Sinh — Không Phạt"}
    HelpChoice -->|"Cần giảm tải cú pháp"| Parsons["Bật Adaptive Parsons-as-Help: Xếp khối 2D <= 2 distractors"]
    HelpChoice -->|"Cần gỡ rối tư duy"| Socratic["Hỏi Trợ Lý Lặn Socratic: Gợi mở 4 cấp, không cho đáp án"]
    Parsons -->|"Hiểu luồng logic, quay lại viết mã"| S4K
    Socratic -->|"Tự phát hiện lỗi"| S4K

    Check -->|"Vượt qua kiểm định"| S5["Bước 5: Soi Chiếu Điểm Gãy & X-Quang Notional Machine"]
    S5 --> S6["Bước 6: Ghi Nhật Ký Lặn & Neo Phao Active Recall"]
    S6 --> MapUpdate(["Quét sáng Hải Đồ Sương Mù + Lịch Spaced Repetition 1d-3d-7d-21d"])
```

### 5.3. Bảng Thích ứng Vòng lặp 6 Bước theo 4 Tầng Độ Sâu

Để tránh cồng kềnh hoặc lặp thừa, tỷ trọng 6 bước tự động co giãn theo tầng độ sâu của trạm lặn:

| Bước Truy vấn | `Z1 — Tầng Mặt Trời` (0–200m) | `Z2 — Tầng Chạng Vạng` (200–1.000m) | `Z3 — Tầng Vực Tối` (1.000–4.000m) | `Z4 — Tầng Đáy Sâu` (4.000–11.000m) |
| :--- | :--- | :--- | :--- | :--- |
| **1. Hook & Sonar Ping** | Micro-fact đại dương + câu hỏi mở (không cần Sonar nền). | Micro-fact + Sonar Ping nền Z1. | Micro-fact + Sonar Ping đọc/dò vết Z2. | Thách thức hệ thống thực tế + Sonar Ping Z3. |
| **2. Unplugged Inquiry** | **Trọng tâm chính (60% thời lượng):** mô phỏng tương tác sâu không cú pháp. | Ôn nhanh trực giác 1–2 phút trước khi mở code. | Tùy chọn ẩn trong *In-Drawer Micro-Bridge* khi cần. | Chuyển thành sơ đồ kiến trúc hệ thống trước khi lập trình. |
| **3. PRIMM: P–R–I** | Quy tắc trực quan không mã (dự đoán hành vi mô phỏng). | **Trọng tâm chính (55%):** Predict + Visual Tracer + Investigate Block Model + Parsons. | P–R–I nhanh (20%) trên đoạn mã khung. | Đọc & phân tích đoạn mã có lỗi tinh vi hoặc nút thắt hiệu năng. |
| **4. PRIMM: M–M + Phao** | Thử nghiệm đổi quy tắc trong mô phỏng (không gõ code). | **Modify nhẹ (20%)** + Parsons kéo-thả hoàn chỉnh. | **Trọng tâm chính (55%):** Modify → Make trên Pyodide + Adaptive Parsons-as-Help & Socratic. | **Trọng tâm chính (50%):** Dự án Thám hiểm đa tệp + Stress-test dữ liệu lớn + Socratic. |
| **5. Breakpoint & NM** | Gieo câu hỏi mở đầu về giới hạn mô hình trực quan. | Chỉ ra điểm gãy đầu tiên trên Visual Tracer. | Bóc tách điểm gãy qua Edge Case + X-Quang cơ chế. | **Trọng tâm sâu (25%):** Phân tích trọn vẹn Notional Machine & đánh đổi thiết kế. |
| **6. Dive Log & Buoy** | Nhật ký trực giác + quét sáng Tầng Mặt Trời. | Nhật ký dò vết + Phao Recall cú pháp/luồng. | Nhật ký gỡ lỗi + Phao Recall viết mã ngắn. | Báo cáo Thám hiểm (Portfolio) + Phao Recall hệ thống. |

### 5.4. Quy ước Trực quan 5 Loại Nút trên Hải Đồ (`Node Types`)

Kế thừa quy ước phân tách hình học rõ ràng giữa tiếp thu khái niệm và thực hành tương tác từ *Code.org* (hình thoi vs hình tròn) và *Brilliant* (Concept / Challenge / Review), DEEP-CS chuẩn hóa 5 ký hiệu nút hải đồ trên toàn bộ hệ thống:

| Ký hiệu & Tên chuẩn hóa | Hình dáng & Ngữ nghĩa Thị giác | Chức năng Sư phạm | Tầng xuất hiện chính | Thời lượng chuẩn |
| :--- | :--- | :--- | :--- | :---: |
| **`◆ Trạm Tín Hiệu Khái Niệm (Briefing)`** | Hình thoi phát sáng viền mảnh | Dẫn nhập bối cảnh đại dương, micro-fact gây kinh ngạc, câu hỏi nghiên cứu & phát xung Sonar Ping. | Mọi tầng (`Z1`–`Z4`) | 1–3 phút |
| **`◎ Trạm Mô Phỏng Bề Mặt (Unplugged Sim)`** | Vòng tròn đồng tâm kiểu sóng sonar | Thực nghiệm kéo-thả/mô phỏng tương tác không dùng code để kiến tạo *Mental Model* trước cú pháp. | Chủ đạo tại `Z1` | 5–10 phút |
| **`● Phòng Lặn Mã Nguồn (PRIMM Lab)`** | Vòng tròn đặc phát quang sinh học | Phòng thực hành PRIMM (P–R–I–M–M), Visual Tracer, Parsons 2D và Pyodide WebAssembly kèm Phao cứu sinh. | Chủ đạo tại `Z2` & `Z3` | 10–20 phút |
| **`⬡ Hải Trình Thám Hiểm (Expedition Project)`** | Hình lục giác trạm lặn đáy sâu | Dự án tích hợp đa tệp/liên vùng, kiểm thử áp suất dữ liệu, bóc tách *Notional Machine* và xuất hồ sơ Portfolio. | Chủ đạo tại `Z4` | 30–60 phút |
| **`▲ Phao Tự Kiểm Chứng (Self-Check Buoy)`** | Hình tam giác phao tiêu hàng hải | Thử thách truy hồi chủ động (*Active Recall*), dự đoán không chạy, sửa lỗi nhanh và ôn tập ngắt quãng — không phạt, không khóa. | Neo rải rác giữa các tầng & vùng | 3–5 phút |

---

## 6. Đặc tả Kỹ thuật Nền tảng Web Tương tác & Tiêu chuẩn Hóa Thuật ngữ

### 6.1. Nguyên tắc Kỹ thuật Web cho Tự học Không Ma sát

Để triết lý *DEEP-CS* vận hành mượt mà với sinh viên nhập môn và người chuyển ngành trên mọi thiết bị học tập:

1. **Zero-Login & Zero-Install First Impression:** Người học mở trình duyệt là thấy ngay Hải đồ Đại dương Mở và có thể bấm vào bất kỳ trạm nào (từ mô phỏng `Z1` đến chạy Python `Z3` qua **Pyodide / WebAssembly**) mà không cần cài Python, cấu hình môi trường hay tạo tài khoản trước; tiến độ, *Nhật ký Lặn* và trạng thái *Hải Đồ Sương Mù* tự động lưu cục bộ qua `localStorage`/`IndexedDB` (tùy chọn đồng bộ tài khoản sau).
2. **Phản hồi Tức thì & Dịch nghĩa Lỗi Sư phạm (Humanized Diagnostics):** Mọi lỗi thực thi Python (`SyntaxError`, `NameError`, `IndexError`, `TypeError`) đều đi kèm hai lớp: (a) traceback nguyên bản để người học làm quen công cụ thật, và (b) **Hộp Dịch Lỗi Sư phạm** chỉ rõ vị trí dòng, giải thích nguyên nhân bằng tiếng Việt súc tích và gợi ý bước dò vết đầu tiên.
3. **Khả năng Tiếp cận & An toàn Thị giác (Accessibility & Low-Strain Deep UI):** Dù giao diện chuyển từ sáng (`Z1`) sang tối (`Z4`), vùng đọc mã nguồn và sơ đồ luôn đảm bảo tương phản WCAG AA (≥ 4.5:1), hỗ trợ chế độ giảm chuyển động (*prefers-reduced-motion* tắt tuyết biển/sóng động), điều hướng đầy đủ bằng bàn phím (bao gồm cả thao tác kéo-thả Parsons bằng phím mũi tên) và nút chuyển nhanh sang nền sáng đọc tập trung khi học lâu.

### 6.2. Từ điển Thuật ngữ Chuẩn hóa cho Các Giai đoạn Thiết kế Bài học

Mọi tác nhân biên soạn kịch bản bài học tương tác, thiết kế UI và xây dựng khung đánh giá ở các giai đoạn tiếp theo **bắt buộc dùng thống nhất 100%** các tên chuẩn hóa sau:

- **Tên phương pháp:** `DEEP-CS — Phương pháp Hải Trình Đại Dương Mở (Depth-Encoded Exploratory Pedagogy for Computer Science)`
- **5 Vùng Biển Tin học:**
  1. `R1 — Vịnh Tín Hiệu (Signal Bay): Biểu diễn Thông tin & Tư duy Số`
  2. `R2 — Eo Biển Dòng Chảy (Current Strait): Thuật toán & Luồng Điều khiển Lập trình`
  3. `R3 — Rạn San Hô Lưu Trữ (Memory Reef): Cấu trúc Dữ liệu & Trạng thái Bộ nhớ`
  4. `R4 — Hành Lang Cáp Ngầm (Abyssal Cable Trench): Mạng Máy tính, Web & An toàn Truyền tin`
  5. `R5 — Vùng Biển Sinh Thái Dữ Liệu (Pelagic Data Gyre): Dữ liệu Thực tế & AI Nhập môn`
- **4 Tầng Độ Sâu Trừu Tượng:**
  1. `Z1 — Tầng Mặt Trời (Sunlight Zone · 0–200m): Trực quan hóa & Tư duy Unplugged`
  2. `Z2 — Tầng Chạng Vạng (Twilight Zone · 200–1.000m): Đọc, Dự đoán, Dò vết & Ghép khối (PRIMM P–R–I + Parsons)`
  3. `Z3 — Tầng Vực Tối (Midnight Zone · 1.000–4.000m): Biến đổi & Lập trình Trực tiếp (PRIMM Modify–Make + Pyodide WebAssembly)`
  4. `Z4 — Tầng Đáy Sâu / Rãnh Đại Dương (Abyssal & Hadal Trench · 4.000–11.000m): Notional Machine Lõi, Phân tích Biên Giới Hạn & Dự án Thám hiểm Tích hợp`
- **6 Bước Vòng lặp Truy vấn:**
  1. `Bước 1 — Đánh Thức Tò Mò & Phát Xung Sonar (Hook & Sonar Ping)`
  2. `Bước 2 — Khám Phá Không Cú Pháp (Unplugged Inquiry & Mental Model)`
  3. `Bước 3 — Dự Đoán, Chạy & Khảo Sát (PRIMM: Predict–Run–Investigate)`
  4. `Bước 4 — Biến Đổi & Kiến Tạo Có Phao Thích Ứng (PRIMM: Modify–Make + Adaptive Parsons-as-Help & Socratic Companion)`
  5. `Bước 5 — Soi Chiếu Điểm Gãy & Chuyển Sang Notional Machine (Metaphor Breakpoint & Notional Machine Reveal)`
  6. `Bước 6 — Ghi Nhật Ký Lặn & Neo Phao Ôn Tập (Dive Log Reflection & Active Recall Buoy)`
- **5 Loại Nút trên Hải Đồ:** `◆ Trạm Tín Hiệu Khái Niệm (Briefing)`, `◎ Trạm Mô Phỏng Bề Mặt (Unplugged Sim)`, `● Phòng Lặn Mã Nguồn (PRIMM Lab)`, `⬡ Hải Trình Thám Hiểm (Expedition Project)`, `▲ Phao Tự Kiểm Chứng (Self-Check Buoy)`.
- **6 Cơ chế Giàn giáo & Định vị Mềm:** `Hệ Tọa Độ Hải Dương 2 Chiều & Thước Đo Độ Sâu`, `Sonar Ping — Tự Chẩn Đoán Mềm Không Khóa Cứng`, `Hải Đồ Sương Mù Đo Sâu & Sương Mù Phù Sa`, `Hải Lưu Gợi Ý Mềm`, `Vệt Hải Trình & La Bàn Toàn Cảnh`, `Phao Ghép Khối Thích Ứng & Trợ Lý Lặn Socratic`.
