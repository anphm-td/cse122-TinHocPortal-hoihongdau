# Thiết kế Hệ thống Ràng buộc Mở khóa, Tự tạo Lộ trình Cá nhân & Tính toán lại Độ phức tạp Học tập (`DEEP-CS v2.0`)

> **Thuộc hệ thống:** `DEEP-CS — Phương pháp Hải Trình Đại Dương Mở (Depth-Encoded Exploratory Pedagogy for Computer Science)` — **Bản nâng cấp v2.0: Tự chủ có Chốt Ràng buộc (*Gated-but-Flexible DAG*)**  
> **Vấn đề giải quyết:** (1) Bổ sung **ràng buộc bắt buộc học qua mới mở** để bảo vệ người mới khỏi nhảy cóc quá sâu mà vẫn cho phép **tự tạo lộ trình cá nhân**; (2) **Tính toán định lượng lại độ phức tạp khi nhìn vào cách học** (Định luật Hick–Hyman, Giới hạn Trí nhớ Làm việc Cowan $4 \pm 1$, Lý thuyết Tải Nhận thức CLT) để tinh gọn triệt để bề mặt trải nghiệm cho người đọc/người học mới.

---

## 1. Tại sao nâng cấp từ v1.0 (Mở 100%) sang v2.0 (Tự chủ có Chốt Ràng buộc)?

Ở phiên bản **v1.0**, triết lý *"100% trạm mở tự do không khóa"* bảo vệ tối đa quyền tự chủ (*Autonomy*) nhưng khi đánh giá lại theo góc nhìn **người mới nhìn vào phương pháp**, tồn tại hai điểm nghẽn thực tế:

1. **Rủi ro nhảy cóc mất nền tảng & hiệu ứng tê liệt lựa chọn (*Choice Paralysis*):** Khi cả 20 trạm (`R1-Z1` → `R5-Z4`) cùng mở ngay từ giây đầu tiên, người mới phải đối mặt với $20$ lựa chọn song song ($H = \log_2(21) = 4{,}39\text{ bit}$), dễ lặn thẳng xuống tầng `Z3`/`Z4` khi chưa nắm vòng lặp hay `dict` rồi sốc tải nhận thức.
2. **Độ phức tạp bề mặt quá dày khi nhìn vào cách học:** Phiên bản v1.0 phơi bày đồng thời quá nhiều lớp thuật ngữ thiết kế lên mắt người học (`6 bước` lồng `5 chữ PRIMM` + `5 loại nút` + `4 trạng thái sương mù` + `3 mức áp suất` + `4 tuyến hải lưu` + `Schulte 3×4`), vượt xa giới hạn trí nhớ làm việc ngắn hạn của con người ($4 \pm 1$ khối thông tin theo Cowan, 2001).

**Lời giải của `DEEP-CS v2.0` — Hai nguyên tắc cốt lõi:**

- **Nguyên tắc A — Khóa theo Đồ thị Phụ thuộc (Gated DAG) + Miễn trừ Công bằng (*Sonar Exemption*):**  
  Các tiền đề *thực sự bắt buộc* được khóa bằng **Chốt Ràng buộc Cứng (*Hard Gate*)** — người học phải hoàn thành trạm nền mới mở khóa trạm sâu hơn. Tuy nhiên, để **không gây ức chế cho người chuyển ngành đã biết sẵn nền tảng**, mọi chốt cứng đều kèm một bài **Kiểm tra Miễn trừ 3 phút (*Sonar Exemption Check*)**: vượt qua sẽ mở thẳng trạm đích mà không phải học lại phần đã biết.
- **Nguyên tắc B — Tự tạo Lộ trình Cá nhân trong Khung Ràng buộc (*Constrained Custom Route*) + Tách 2 Lớp Độ phức tạp:**  
  Người học tự chọn đích đến bất kỳ (1 hoặc nhiều trạm mục tiêu) và tự sắp xếp thứ tự giữa các nhánh độc lập; hệ thống dùng thuật toán truy ngược tiền đề & sắp xếp tô-pô (*Topological Sort*) để bảo đảm lộ trình hợp lệ 100%. Song song đó, tách hẳn **Lớp Bề mặt Người học** (tối giản còn `4 nhịp học`, `3 loại nút`, `3 trạng thái trạm`, `3–5 nút mở đồng thời`) khỏi **Lớp Động cơ Sư phạm Hậu trường** (PRIMM, Schulte, Telemetry).

---

## 2. Đặc tả Đồ thị Ràng buộc 20 Trạm (`Hard Gates` vs. `Soft Links`)

### 2.1. Ba quy tắc vận hành Chốt Mở khóa

1. **Quy tắc 1 — Khởi điểm Tầng Nông (3 Cửa Lặn Mở sẵn):** Khi mới bắt đầu (`0` trạm đã học), chỉ **3 trạm nền cốt lõi** ở trạng thái **`🟢 Sẵn sàng lặn`**: `R1-Z1` (Tư duy Số/Nhị phân), `R2-Z1` (Tư duy Thuật toán), và `R3-Z1` (Cấu trúc Lưu trữ/Tham chiếu). Toàn bộ `17` trạm còn lại ở trạng thái **`🔒 Đang khóa`** (vẫn xem được tên, mục tiêu và điều kiện mở khóa để lập kế hoạch lộ trình).
2. **Quy tắc 2 — Điều kiện Qua Trạm chống lướt ẩu (*Gate Pass Criteria*):** Một trạm được đánh dấu **`✅ Đã hoàn thành`** (để mở khóa các trạm phụ thuộc phía sau) khi đạt đúng điều kiện thực chất của tầng đó — **không cần đạt điểm tuyệt đối 100%**, không phạt số lần thử:
   - **`Z1` (`◎ Khám phá`):** Hoàn thành mô phỏng tương tác + trả lời đúng ít nhất 1 câu hỏi rút ra quy luật bề mặt.
   - **`Z2` (`● Code Lab — Đọc & Dò`):** Thực hiện đủ pha *Predict → Run* + đạt $\ge 70\%$ câu hỏi dò vết/Parsons (được làm lại không giới hạn).
   - **`Z3` (`● Code Lab — Sửa & Viết`):** Vượt qua bộ kiểm thử chức năng lõi trên Pyodide (được phép bật *Adaptive Parsons-as-Help*, kèm 1 lần tự chạy không lỗi sau khi tắt phao).
   - **`Z4` (`⬡ Dự án Đáy Sâu`):** Vượt bộ kiểm thử biên giới hạn + hoàn thành 1 thẻ giải thích *Điểm Gãy Ẩn dụ → Notional Machine*.
3. **Quy tắc 3 — Lối tắt Miễn trừ Công bằng (*Sonar Exemption Check* — 3 phút):**  
   Người học đã có nền tảng bấm vào bất kỳ trạm đang khóa **`🔒`** nào sẽ thấy hai lựa chọn rõ ràng:
   - *(Mặc định)* **"Thêm vào Lộ trình của tôi"** → Hệ thống tự thêm toàn bộ chuỗi trạm nền còn thiếu vào lộ trình cá nhân.
   - *(Cho người đã biết)* **"Kiểm tra Miễn trừ Tiền đề (3 phút)"** → Gồm 2 câu *Predict-without-Run* + 1 bài sửa/viết nhanh kiểm tra đúng các trạm tiền đề đang thiếu. Nếu đạt $\ge 80\%$, các trạm nền tương ứng được gắn nhãn **`⚡ Miễn trừ có xác thực`** và **mở khóa ngay trạm đích**; nếu chưa đạt, hệ thống chỉ rõ lỗ hổng cụ thể và giữ nguyên khóa (cho phép thi miễn trừ lại sau khi ôn hoặc sau 24 giờ để chống đoán mò).

### 2.2. Sơ đồ Đồ thị Ràng buộc Cứng (`20 Trạm · 24 Cạnh Cứng · Tối giản Chuyển tiếp`)

> **Quy ước mũi tên:** Mũi tên liền nét (`-->`) là **Chốt Ràng buộc Cứng (*Hard Gate* — bắt buộc hoàn thành hoặc miễn trừ mới mở)**. Đồ thị đã được rút gọn bắc cầu (*transitive reduction*): mỗi trạm có **tối đa 2 điều kiện mở khóa trực tiếp** (`max fan-in = 2`) để giữ sơ đồ sạch, dễ đọc bằng mắt thường. *(Các mũi tên gợi ý mềm liên vùng không chặn được ẩn mặc định, chỉ bật khi người học mở chế độ "Xem liên kết mở rộng").*

```mermaid
flowchart TD
    subgraph ENTRY["3 Cửa Lặn Mở Sẵn Ngay Từ Đầu (Active Frontier F0 = 3)"]
        direction LR
        R1Z1["◎ R1-Z1: Nhị Phân & Điểm Ảnh"]
        R2Z1["◎ R2-Z1: Tư Duy Chia Đôi"]
        R3Z1["◎ R3-Z1: Thanh Ray & Thẻ RFID"]
    end

    subgraph MID1["Tầng Mở Khóa Nhịp 2 — Đọc, Dò Vết & Mạng/Dữ Liệu Bề Mặt"]
        direction LR
        R1Z2["● R1-Z2: Mã Hóa & Bit Chẵn Lẻ"]
        R2Z2["● R2-Z2: Rẽ Nhánh & Vòng Lặp"]
        R4Z1["◎ R4-Z1: Đóng Gói & Parity 2D"]
        R5Z1["◎ R5-Z1: Gán Nhãn ROV & Bias"]
    end

    subgraph MID2["Tầng Mở Khóa Nhịp 3 — Cấu Trúc Dữ Liệu & Lập Trình Lõi"]
        direction LR
        R3Z2["● R3-Z2: List, Index 0 & Dict"]
        R1Z3["● R1-Z3: Giải Mã Bit & Nén RLE"]
        R2Z3["● R2-Z3: Hàm & Tìm Kiếm Nhị Phân"]
    end

    subgraph MID3["Tầng Mở Khóa Nhịp 4 — Ứng Dụng Chuyên Sâu Pyodide"]
        direction LR
        R3Z3["● R3-Z3: Hash Map, Stack & Queue"]
        R4Z2["● R4-Z2: Đọc Gói Tin, HTTP/JSON"]
        R5Z2["● R5-Z2: Khảo Sát Dữ Liệu Lệch"]
        R1Z4["⬡ R1-Z4: Dấu Phẩy Động & Đa Kiểu"]
        R2Z4["⬡ R2-Z4: Stress-Test Big-O & Đệ Quy"]
    end

    subgraph DEEP["Tầng Đáy Sâu — Dự Án Tích Hợp & Notional Machine"]
        direction LR
        R3Z4["⬡ R3-Z4: X-Quang Stack-Heap"]
        R4Z3["● R4-Z3: Bộ Thu Gói Tin & API"]
        R5Z3["● R5-Z3: Kiểm Toán ROV & Bộ Phân Loại"]
        R4Z4["⬡ R4-Z4: Cáp Quang, TCP/UDP & TLS"]
        R5Z4["⬡ R5-Z4: Dataset Shift, OOD & Đạo Đức AI"]
    end

    R1Z1 --> R1Z2
    R1Z1 --> R4Z1
    R2Z1 --> R2Z2
    R3Z1 --> R3Z2
    R3Z1 --> R2Z3
    R3Z1 --> R5Z1

    R1Z2 --> R1Z3
    R2Z2 --> R1Z3
    R2Z2 --> R2Z3
    R2Z2 --> R3Z2

    R1Z3 --> R1Z4
    R2Z3 --> R2Z4
    R2Z3 --> R3Z4
    R2Z3 --> R5Z3

    R3Z2 --> R3Z3
    R3Z2 --> R4Z2
    R3Z2 --> R5Z2

    R3Z3 --> R3Z4
    R4Z1 --> R4Z2
    R4Z2 --> R4Z3
    R4Z3 --> R4Z4

    R5Z1 --> R5Z2
    R5Z2 --> R5Z3
    R5Z3 --> R5Z4
```

### 2.3. Bảng Ma trận Ràng buộc Đầy đủ của 20 Trạm

| Mã Trạm | Tên Trạm (Bản tinh gọn v2.0) | Thời lượng | Chốt Ràng buộc Cứng (*Bắt buộc qua / Miễn trừ*) | Gợi ý Mềm (*Không khóa*) | Lý do Sư phạm của Chốt Cứng |
| :--- | :--- | :-: | :--- | :--- | :--- |
| **`R1-Z1`** | `◎` Đèn Hiệu Nhị Phân & Bảng Điểm Ảnh | 15p | *(Mở sẵn)* | — | Cửa vào trực quan không cú pháp. |
| **`R1-Z2`** | `●` Dò Vết Mã Hóa & Bit Chẵn Lẻ | 20p | `R1-Z1` | — | Phải hiểu bit `0/1` trước khi kiểm tra chẵn–lẻ. |
| **`R1-Z3`** | `●` Bộ Giải Mã Chuỗi Bit & Nén RLE | 30p | `R1-Z2`, `R2-Z2` | — | Viết thuật toán nén trên Pyodide cần mã hóa bit + vòng lặp `for/if`. |
| **`R1-Z4`** | `⬡` Sai Số Dấu Phẩy Động & Giải Mã Đa Kiểu | 35p | `R1-Z3` | — | Cần thao tác vững chuỗi bit trước khi soi chuẩn IEEE 754. |
| **`R2-Z1`** | `◎` Quét Sonar — Tuyến Tính vs. Chia Đôi | 15p | *(Mở sẵn)* | — | Cửa vào tư duy thuật toán không cú pháp. |
| **`R2-Z2`** | `●` Dự Đoán & Dò Vết Rẽ Nhánh, Vòng Lặp | 25p | `R2-Z1` | — | Cần trực giác bài toán trước khi dò vết `if/while/for`. |
| **`R2-Z3`** | `●` Lập Trình Tìm Kiếm Nhị Phân & Hàm | 35p | `R2-Z2`, `R3-Z1` | `R3-Z2` | Viết `binary_search` bắt buộc vững vòng lặp + chỉ mục mảng từ `0`. |
| **`R2-Z4`** | `⬡` Stress-Test Big-O & Đệ Quy | 40p | `R2-Z3` | `R1-Z4` | Phải tự viết được hàm và đo bước lặp trước khi phân tích `O(log n)` & đệ quy. |
| **`R3-Z1`** | `◎` Thanh Ray Khoang Mẫu & Thẻ Phao RFID | 15p | *(Mở sẵn)* | `R1-Z1` | Cửa vào tư duy bộ nhớ & tham chiếu không cú pháp. |
| **`R3-Z2`** | `●` Dò Vết Danh Sách, Chỉ Mục 0 & Từ Điển | 25p | `R3-Z1`, `R2-Z2` | `R1-Z1` | Dò vết `list`/`dict` cần hiểu chỉ mục + vòng lặp duyệt phần tử. |
| **`R3-Z3`** | `●` Kho Sinh Vật Bằng Dict, Stack & Queue | 35p | `R3-Z2` | `R2-Z3` | Tự lập trình cấu trúc dữ liệu đòi hỏi đã đọc/dò vết vững `list`/`dict`. |
| **`R3-Z4`** | `⬡` X-Quang Stack-Heap, Aliasing & Bảng Băm | 40p | `R3-Z3`, `R2-Z3` | `R2-Z4` | Soi Call Stack & Heap đòi hỏi đã lập trình cả hàm lẫn cấu trúc dữ liệu khả biến. |
| **`R4-Z1`** | `◎` Phao Thủy Âm, Đóng Gói & Parity 2D | 20p | `R1-Z1` | `R1-Z2` | Lưới Parity 2D và đóng gói bit yêu cầu nắm khái niệm bit `0/1`. |
| **`R4-Z2`** | `●` Đọc Gói Tin, Kiểm Lỗi & HTTP/JSON | 25p | `R4-Z1`, `R3-Z2` | `R1-Z2` | Đọc gói tin dạng `list[dict]`/JSON đòi hỏi nắm mô hình chia gói + cấu trúc `dict`. |
| **`R4-Z3`** | `●` Bộ Thu Gói Tin, API & Xác Nhận ACK/NACK | 35p | `R4-Z2` | `R3-Z3` | Viết `reassemble_stream()` trên Pyodide kế thừa trực tiếp hàm kiểm lỗi ở `R4-Z2`. |
| **`R4-Z4`** | `⬡` Vật Lý Cáp Quang, TCP/UDP & Bắt Tay TLS | 40p | `R4-Z3` | `R1-Z4` | Đánh giá SLA TCP/UDP đòi hỏi đã nắm bộ đệm thu & truyền lại gói tin. |
| **`R5-Z1`** | `◎` Băng Chuyền Gán Nhãn ROV & Thiên Kiến Mẫu | 15p | `R3-Z1` | `R1-Z1` | Gắn thuộc tính mẫu vật vào thẻ dữ liệu yêu cầu trực giác cặp khóa–giá trị. |
| **`R5-Z2`** | `●` Khảo Sát Dữ Liệu Cảm Biến & Nhãn Lệch | 25p | `R5-Z1`, `R3-Z2` | — | Đọc/dò vết `classify_v1` cần hiểu thiên kiến mẫu + đọc được Python `dict`/`list`. |
| **`R5-Z3`** | `●` Kiểm Toán ROV & Bộ Phân Loại Đặc Trưng | 35p | `R5-Z2`, `R2-Z3` | `R3-Z3`, `R4-Z3` | Viết `audit_rov` & `classify_v2` đòi hỏi vững viết hàm + kiểm thử logic rẽ nhánh. |
| **`R5-Z4`** | `⬡` Dataset Shift, Chốt Chặn OOD & Đạo Đức AI | 40p | `R5-Z3` | `R3-Z4` | Phải từng lập trình và chứng kiến bộ phân loại đạt 100% ở `Z3` mới thấm cú sốc OOD. |

---

## 3. Cơ chế "Tự Tạo Lộ Trình Cá Nhân có Ràng Buộc" (*Custom Dive Route Builder*)

Người học **không bị ép đi theo một giáo trình cứng duy nhất**, nhưng cũng **không thể tạo lộ trình phá vỡ thứ tự tiền đề**. Quy trình tự tạo lộ trình gồm 3 bước thao tác cực gọn trên web:

1. **Chọn Đích Đến (*Pin Target Stations*):** Người học chọn 1 hoặc nhiều trạm mình muốn chinh phục (ví dụ: *"Tôi muốn làm được `R5-Z4` Kiểm toán AI"*, hoặc *"Tôi muốn học cả Mạng `R4-Z3` và AI `R5-Z3`"*).
2. **Tự động Sinh Khung Bắt Buộc (*Minimum Prerequisite Closure + Topological Sort*):** Hệ thống truy ngược toàn bộ tiền đề cứng (*Hard Gates*) chưa hoàn thành của các đích đã chọn, ẩn mờ các trạm không liên quan để giảm nhiễu thị giác, và tạo ra **Danh sách Lộ trình Tối thiểu Hợp lệ** kèm tổng thời lượng ước tính.
3. **Tùy biến Thứ tự Hợp lệ & Miễn trừ (*Constraint-Preserving Reorder*):**
   - Người học được phép **kéo-thả đổi thứ tự** giữa các trạm không phụ thuộc nhau (ví dụ học `R4-Z1` trước `R5-Z1` hay ngược lại đều hợp lệ).
   - Nếu kéo một trạm lên trước tiền đề cứng của nó (ví dụ đặt `R5-Z3` trước `R5-Z2`), giao diện chặn nhẹ và hiện rõ ràng: *"Cần qua `R5-Z2` trước khi mở `R5-Z3` — hoặc bấm Kiểm tra Miễn trừ 3 phút."*

### 3.1. Bảng 5 Lộ trình Tự tạo Mẫu (Kiểm chứng Toán học từ Động cơ DAG)

| Lộ trình Tự tạo của Người học | Các trạm đã Miễn trừ (*Sonar Exemption*) | Số trạm bắt buộc | Thời lượng ước tính | Nhánh song song tối đa | Thứ tự Mở khóa Hợp lệ (*Topological Route*) |
| :--- | :--- | :-: | :-: | :-: | :--- |
| **1. Chinh phục Thuật toán (`R2-Z4`)** | Không có (Người mới tinh) | `5` trạm | `130 phút` (~2,2 giờ) | `2` | `R2-Z1 → R3-Z1 → R2-Z2 → R2-Z3 → R2-Z4` |
| **2. Chinh phục Mạng & Cáp quang (`R4-Z4`)** | Không có (Người mới tinh) | `9` trạm | `215 phút` (~3,6 giờ) | `3` | `R1-Z1 → R2-Z1 → R3-Z1 → R4-Z1 → R2-Z2 → R3-Z2 → R4-Z2 → R4-Z3 → R4-Z4` |
| **3. Chinh phục Dữ liệu & AI ROV (`R5-Z4`)** | Không có (Người mới tinh) | `9` trạm | `230 phút` (~3,8 giờ) | `2` | `R2-Z1 → R3-Z1 → R5-Z1 → R2-Z2 → R3-Z2 → R5-Z2 → R2-Z3 → R5-Z3 → R5-Z4` |
| **4. Người chuyển ngành: Web + AI (`R4-Z3`, `R5-Z3`)** | Đã vượt Sonar Exemption nền (`R1-Z1`, `R2-Z1..Z2`, `R3-Z1..Z2`) | `7` trạm | `190 phút` (~3,2 giờ) | `3` | `R4-Z1 → R5-Z1 → R4-Z2 → R5-Z2 → R2-Z3 → R4-Z3 → R5-Z3` |
| **5. Chinh phục Toàn bộ Đại dương (20 trạm)** | Không có | `20` trạm | `565 phút` (~9,4 giờ) | `5` | Đi trọn `Z1` (5 trạm) → `Z2` (5 trạm) → `Z3` (5 trạm) → `Z4` (5 trạm) |

### 3.2. Động cơ Ràng buộc & Kiểm tra Lộ trình Tự tạo (Mã Python kiểm chứng chạy thực tế)

Đoạn mã dưới đây có thể chạy trực tiếp phía trình duyệt (Pyodide) hoặc chuyển sang TypeScript để vận hành *Custom Dive Route Builder* và kiểm tra tính hợp lệ của mọi lộ trình người dùng tự sắp xếp:

```python
import math


DEEP_CS_DAG = {
    "R1-Z1": {"mins": 15, "hard": []},
    "R1-Z2": {"mins": 20, "hard": ["R1-Z1"]},
    "R1-Z3": {"mins": 30, "hard": ["R1-Z2", "R2-Z2"]},
    "R1-Z4": {"mins": 35, "hard": ["R1-Z3"]},
    "R2-Z1": {"mins": 15, "hard": []},
    "R2-Z2": {"mins": 25, "hard": ["R2-Z1"]},
    "R2-Z3": {"mins": 35, "hard": ["R2-Z2", "R3-Z1"]},
    "R2-Z4": {"mins": 40, "hard": ["R2-Z3"]},
    "R3-Z1": {"mins": 15, "hard": []},
    "R3-Z2": {"mins": 25, "hard": ["R3-Z1", "R2-Z2"]},
    "R3-Z3": {"mins": 35, "hard": ["R3-Z2"]},
    "R3-Z4": {"mins": 40, "hard": ["R3-Z3", "R2-Z3"]},
    "R4-Z1": {"mins": 20, "hard": ["R1-Z1"]},
    "R4-Z2": {"mins": 25, "hard": ["R4-Z1", "R3-Z2"]},
    "R4-Z3": {"mins": 35, "hard": ["R4-Z2"]},
    "R4-Z4": {"mins": 40, "hard": ["R4-Z3"]},
    "R5-Z1": {"mins": 15, "hard": ["R3-Z1"]},
    "R5-Z2": {"mins": 25, "hard": ["R5-Z1", "R3-Z2"]},
    "R5-Z3": {"mins": 35, "hard": ["R5-Z2", "R2-Z3"]},
    "R5-Z4": {"mins": 40, "hard": ["R5-Z3"]},
}


def get_active_frontier(completed: set[str]) -> list[str]:
    """Trả về danh sách các trạm đang ở trạng thái 'Sẵn sàng lặn' (đủ mọi chốt cứng)."""
    return sorted(
        node for node, cfg in DEEP_CS_DAG.items()
        if node not in completed and all(p in completed for p in cfg["hard"])
    )


def hick_hyman_bits(choice_count: int) -> float:
    """Tính độ phức tạp quyết định theo định luật Hick-Hyman: H = log2(N + 1)."""
    return round(math.log2(choice_count + 1), 2)


def build_custom_route(targets: list[str], completed: set[str] | None = None) -> dict:
    """Sinh lộ trình tối thiểu hợp lệ tới các trạm đích bằng truy ngược tiền đề + Topological Sort."""
    done = set(completed or set())
    needed: set[str] = set()

    def collect_prereqs(node: str) -> None:
        if node in needed or node in done:
            return
        needed.add(node)
        for prereq in DEEP_CS_DAG[node]["hard"]:
            collect_prereqs(prereq)

    for target in targets:
        collect_prereqs(target)

    in_deg = {u: sum(1 for p in DEEP_CS_DAG[u]["hard"] if p in needed) for u in needed}
    adj = {u: [] for u in needed}
    for u in needed:
        for p in DEEP_CS_DAG[u]["hard"]:
            if p in needed:
                adj[p].append(u)

    ready = sorted([u for u, deg in in_deg.items() if deg == 0], key=lambda s: (s[3:], s[:2]))
    route: list[str] = []
    max_parallel = 0

    while ready:
        max_parallel = max(max_parallel, len(ready))
        u = ready.pop(0)
        route.append(u)
        for v in adj[u]:
            in_deg[v] -= 1
            if in_deg[v] == 0:
                ready.append(v)
                ready.sort(key=lambda s: (s[3:], s[:2]))

    return {
        "targets": targets,
        "route": route,
        "station_count": len(route),
        "estimated_minutes": sum(DEEP_CS_DAG[u]["mins"] for u in route),
        "max_parallel_choices": max_parallel,
        "max_route_hick_bits": hick_hyman_bits(max_parallel),
    }


def validate_custom_order(proposed_route: list[str], completed: set[str] | None = None) -> dict:
    """Kiểm tra lộ trình do người học tự kéo-thả có vi phạm chốt ràng buộc cứng nào không."""
    passed = set(completed or set())
    violations = []
    for step_idx, node in enumerate(proposed_route, start=1):
        missing = [p for p in DEEP_CS_DAG[node]["hard"] if p not in passed]
        if missing:
            violations.append({
                "step": step_idx,
                "station": node,
                "missing_hard_prereqs": missing,
                "message": f"Chưa thể mở {node}: cần hoàn thành hoặc miễn trừ Sonar cho {', '.join(missing)} trước.",
            })
        passed.add(node)
    return {"valid": len(violations) == 0, "violations": violations}


# --- Tự kiểm chứng ---
f0 = get_active_frontier(set())
assert f0 == ["R1-Z1", "R2-Z1", "R3-Z1"] and hick_hyman_bits(len(f0)) == 2.0

ai_plan = build_custom_route(["R5-Z4"])
assert ai_plan["station_count"] == 9 and ai_plan["estimated_minutes"] == 230
assert validate_custom_order(ai_plan["route"])["valid"] is True

# Thử cố tình nhảy cóc R5-Z3 lên đầu -> bị chốt ràng buộc chặn chính xác:
bad_check = validate_custom_order(["R5-Z3", "R2-Z1"])
assert bad_check["valid"] is False
assert bad_check["violations"][0]["missing_hard_prereqs"] == ["R5-Z2", "R2-Z3"]
print("DEEP-CS v2.0 DAG Route Engine: OK!", ai_plan)
```

---

## 4. Tính toán Định lượng lại Độ phức tạp khi Nhìn vào Cách học (`v1.0` vs. `v2.0`)

Một phương pháp học dù chặt chẽ về mặt nghiên cứu nhưng nếu **quá phức tạp ngay ở lần đầu nhìn vào** sẽ tạo ra *tải nhận thức ngoại lai (Extraneous Cognitive Load)* khiến người mới bỏ cuộc trước khi kịp học Tin học. Dưới đây là phép tính toán lại độ phức tạp của **DEEP-CS** trên **3 trục định lượng**.

### 4.1. Trục 1 — Độ phức tạp Ra Quyết định trên Bản đồ (Định luật Hick–Hyman)

Theo Định luật Hick–Hyman, thời gian và gánh nặng nhận thức để chọn hành động tiếp theo tỷ lệ thuận với lượng thông tin lựa chọn:

$$H = \log_2(F + 1)$$

trong đó $F$ (*Active Frontier*) là số lượng trạm đang mở sẵn có thể chọn tại thời điểm hiện tại.

| Thời điểm trên hành trình học | Bản v1.0 *(Mở tự do 100%)* | Bản v2.0 *(Gated DAG — Chế độ toàn bản đồ)* | Bản v2.0 *(Khi bật Tự tạo Lộ trình cá nhân)* | Mức giảm độ phức tạp quyết định |
| :--- | :---: | :---: | :---: | :---: |
| **Khởi đầu (`0` trạm đã học)** | $F = 20 \Rightarrow \mathbf{4{,}39\text{ bit}}$ | $F = 3 \Rightarrow \mathbf{2{,}00\text{ bit}}$ | $F \le 2\text{–}3 \Rightarrow \mathbf{1{,}58\text{–}2{,}00\text{ bit}}$ | **Giảm `54,4%` – `64,0%`** |
| **Sau 2 trạm nền (`R1-Z1`, `R2-Z1`)** | $F = 18 \Rightarrow \mathbf{4{,}25\text{ bit}}$ | $F = 4 \Rightarrow \mathbf{2{,}32\text{ bit}}$ | $F \le 2 \Rightarrow \mathbf{1{,}58\text{ bit}}$ | **Giảm `45,4%` – `62,8%`** |
| **Sau khối lõi nhập môn (`5` trạm)** | $F = 15 \Rightarrow \mathbf{4{,}00\text{ bit}}$ | $F = 5 \Rightarrow \mathbf{2{,}58\text{ bit}}$ | $F \le 2\text{–}3 \Rightarrow \mathbf{1{,}58\text{–}2{,}00\text{ bit}}$ | **Giảm `35,5%` – `60,5%`** |
| **Giữa hành trình (`8` trạm)** | $F = 12 \Rightarrow \mathbf{3{,}70\text{ bit}}$ | $F = 5 \Rightarrow \mathbf{2{,}58\text{ bit}}$ | $F \le 2 \Rightarrow \mathbf{1{,}58\text{ bit}}$ | **Giảm `30,3%` – `57,3%`** |
| **Nửa sau nâng cao (`12` trạm)** | $F = 8 \Rightarrow \mathbf{3{,}17\text{ bit}}$ | $F = 5 \Rightarrow \mathbf{2{,}58\text{ bit}}$ | $F = 1\text{–}2 \Rightarrow \mathbf{1{,}00\text{–}1{,}58\text{ bit}}$ | **Giảm `18,6%` – `68,5%`** |

> **Kết luận toán học:** Nhờ đồ thị ràng buộc `24` cạnh cứng với `max fan-in = 2`, vùng biên lựa chọn $F$ của v2.0 **tự nhiên bị chặn trên ở đúng ngưỡng `3–5` trạm** (khớp tuyệt đối vùng vàng $4 \pm 1$ của Cowan), loại bỏ triệt để hội chứng tê liệt lựa chọn ngay từ lần đầu mở trang.

### 4.2. Trục 2 — Độ phức tạp Bề mặt Cách học (Kiểm toán Giới hạn Trí nhớ Làm việc Cowan $4 \pm 1$)

Để giải quyết cảm giác "nhiều quy tắc, nhiều ký hiệu quá" khi đọc tài liệu v1.0, **DEEP-CS v2.0** áp dụng **Kiến trúc Tách 2 Lớp (*Dual-Layer Complexity Firewall*)**:

- **Lớp 1 — Bề mặt Người học Nhìn Thấy (*Learner-Facing Mental Model*):** Mọi khái niệm người học cần hiểu trước khi bắt đầu bị ép chặt về **$\le 4$ đơn vị** ở từng chiều.
- **Lớp 2 — Động cơ Sư phạm Hậu trường (*Backend Pedagogy Engine*):** Toàn bộ *PRIMM 5 chữ*, *Schulte Block Model 3×4*, *FSRS Memory Decay $R(t)$*, *Telemetry* và *Chu trình 6 bước chi tiết* là tài liệu dành cho **nhà thiết kế khóa học / giảng viên / kỹ sư EdTech**, tự vận hành ngầm bên dưới mà không bắt người học phải thuộc tên thuật ngữ.

| Chiều phức tạp khi người mới nhìn vào cách học | DEEP-CS v1.0 *(Chưa tách lớp)* | DEEP-CS v2.0 *(Lớp Người học tinh gọn)* | Tỷ lệ giảm & Chuẩn Cowan ($\le 4 \pm 1$) |
| :--- | :---: | :---: | :--- |
| **1. Quy trình học trong 1 bài** | `6 bước` (lồng thêm `5 chữ PRIMM` → `9` nhãn con) | **`4 nhịp` dễ nhớ:** `① Chạm → ② Đoán → ③ Làm → ④ Neo` | **Giảm 33%–55%** · Đạt chuẩn ($4 \le 4$) |
| **2. Số loại ký hiệu nút trên Bản đồ** | `5 ký hiệu` (`◆ ◎ ● ⬡ ▲`) | **`3 ký hiệu`:** `◎ Khám phá (Z1)` · `● Thực hành Code (Z2–Z3)` · `⬡ Dự án (Z4)` | **Giảm 40%** · Đạt chuẩn ($3 \le 4$) *(Briefing là màn mở đầu; Self-Check là cổng qua trạm)* |
| **3. Trạng thái trạm cần đọc trên Bản đồ** | `4 trạng thái sương mù` + `3 mức áp suất` = `7` tín hiệu | **`3 trạng thái`:** `🔒 Đang khóa` · `🟢 Sẵn sàng` · `✅ Đã xong` *(kèm chấm nhắc ôn)* | **Giảm 57%** · Đạt chuẩn ($3 \le 4$) |
| **4. Màn hình bài học (HUD cố định)** | `6 cơ chế` định vị & giàn giáo hiển thị rải rác | **`3 neo cố định`:** Thước Độ sâu · Lộ trình của tôi · Nút *Cần Phao Hỗ Trợ?* | **Giảm 50%** · Đạt chuẩn ($3 \le 4$) *(Parsons & Socratic ẩn trong 1 nút trợ giúp duy nhất)* |
| **5. Số khái niệm cách học phải hiểu trong 60 giây đầu** | **`~18–22` khái niệm** *(Quá tải gấp 4–5×)* | **`4` quy tắc đơn giản** *(Mục 5 bên dưới)* | **Giảm ~78% tải ngoại lai khởi đầu** · Đạt chuẩn Cowan |

#### Bảng Ánh xạ Tương đương: 4 Nhịp Người học (v2.0) ↔ 6 Bước Động cơ Hậu trường (v1.0)

| Nhịp hiển thị cho Người học (`v2.0`) | Thời lượng TB | Động cơ Sư phạm Hậu trường vận hành ngầm (`v1.0`) |
| :--- | :-: | :--- |
| **`① Chạm (Explore)`** — Xem tình huống & thử mô phỏng không code | 15–20% | `Bước 1 (Hook & Sonar)` + `Bước 2 (Unplugged Inquiry)` |
| **`② Đoán (Trace)`** — Đọc code có sẵn, đoán kết quả rồi bấm chạy soi từng dòng | 25–30% | `Bước 3 (PRIMM: Predict → Run → Investigate theo Schulte Block Model)` |
| **`③ Làm (Build)`** — Sửa & tự viết code trên trình duyệt; bí thì bấm *"Thả Phao"* | 35–40% | `Bước 4 (PRIMM: Modify → Make + Adaptive Parsons-as-Help + Socratic Companion)` |
| **`④ Neo (Anchor)`** — Soi chỗ ẩn dụ không còn đúng, chốt bản chất & lưu lịch ôn | 15% | `Bước 5 (Metaphor Breakpoint → Notional Machine)` + `Bước 6 (Dive Log & Active Recall 1–3–7–21d)` |

### 4.3. Trục 3 — Độ phức tạp Cấu trúc Đồ thị & Tải Nhận thức Tổng hợp (CLT)

- **Độ sâu đường găng (*Critical Path Length*):** Tối đa **`6` bước phụ thuộc** cho trạm sâu nhất (`R4-Z4`, `R5-Z4`) — đủ ngắn để người học luôn thấy đích trong tầm tay (2–4 giờ cho một nhánh chuyên sâu thay vì lộ trình dài hàng chục tuần mơ hồ).
- **Hệ số nhánh vào trung bình (*Average Hard Fan-in*):** **`1,20`** (tối đa `2`) — người học không bao giờ bị rơi vào cảnh muốn mở 1 bài mà phải cày trước 5–6 điều kiện chằng chịt.
- **Cân bằng Tải Nhận thức (CLT):**
  - *Tải Ngoại lai (*Extraneous Load*):* Giảm mạnh nhờ giới hạn *Active Frontier* còn `3–5` nút, gom bề mặt về `4 nhịp / 3 nút / 3 trạng thái`, và ẩn các trạm ngoài lộ trình cá nhân.
  - *Tải Nội tại (*Intrinsic Load*):* Được kiểm soát chặt bởi **Chốt Ràng buộc Cứng** — đảm bảo không ai rơi vào bài `Z3` hay `Z4` khi còn hổng `Z2` (trừ khi đã chứng minh năng lực qua *Sonar Exemption*).
  - *Tải Kiến tạo (*Germane Load*):* Toàn bộ năng lượng trí nhớ làm việc được dồn vào việc dự đoán, dò vết, gỡ lỗi và bóc tách *Notional Machine*.

---

## 5. Thẻ Hướng dẫn 30 Giây cho Người Mới (*Learner Quick-Start Card*)

Để kiểm chứng thực tế rằng độ phức tạp nhìn vào đã đủ nhẹ cho người mới, toàn bộ cách học **DEEP-CS v2.0** giờ chỉ cần tóm gọn trong đúng **4 dòng** hiển thị cho người học:

> ### 🌊 Cách học trong 30 giây (`DEEP-CS v2.0`)
> 1. **Chọn đích → Nhận lộ trình riêng:** Chọn 1 trong 3 cửa đang mở (`🟢`), hoặc bấm vào bất kỳ trạm đang khóa (`🔒`) để hệ thống tự vạch lộ trình ngắn nhất dẫn tới đó *(đã biết nền? Bấm làm bài Miễn trừ 3 phút để mở thẳng)*.
> 2. **Qua chốt để lặn sâu hơn:** Mỗi trạm hoàn thành (`✅`) sẽ mở khóa các trạm sâu kế tiếp — bạn tự do đổi thứ tự giữa các nhánh song song nhưng luôn có nền vững chắc.
> 3. **Mỗi trạm học đúng 4 nhịp:** **`① Chạm`** *(mô phỏng trực quan)* → **`② Đoán`** *(đọc & đoán code chạy)* → **`③ Làm`** *(sửa & viết Python ngay trên web)* → **`④ Neo`** *(hiểu bản chất máy tính & lưu thẻ ôn lại)*.
> 4. **Bí không bị phạt:** Bất cứ lúc nào kẹt lỗi, bấm nút **`🛟 Cần Phao Hỗ Trợ`** để chuyển sang ghép khối logic (*Parsons*) hoặc hỏi trợ lý gợi mở — làm lại thoải mái đến khi hiểu thật.
