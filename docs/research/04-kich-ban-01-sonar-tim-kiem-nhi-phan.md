# Kịch bản 1: Thuật toán Tìm kiếm, Vòng lặp & Tư duy Chia để trị — Quét Sonar Định vị Tàu Đắm / Rạn Ngầm (Linear vs. Binary Search & While Loop)

> **Kiến trúc sư phạm:** `DEEP-CS — Phương pháp Hải Trình Đại Dương Mở (Depth-Encoded Exploratory Pedagogy for Computer Science)`

---

### 1. Hồ sơ Trạm Lặn (Metadata)

| Trường thông tin | Đặc tả chi tiết |
| :--- | :--- |
| **Tuyến Lặn Mẫu Dọc & Tọa độ Hải đồ** | Tuyến `R2-Z1` → `R2-Z4` (Nút con `R2-Z1-B01`, `R2-Z1-S01`, `R2-Z2-L01`, `R2-Z3-L02`, `R2-Z4-E01`, `R2-Z4-C01`) · Kinh độ chủ đề: **Thuật toán Tìm kiếm & Vòng lặp** · Dải độ sâu: **50m → 6.800m** |
| **Vùng biển chủ đạo** | **R2 — Eo Biển Dòng Chảy (Current Strait): Thuật toán & Luồng Điều khiển Lập trình** |
| **Vùng biển liên thông (Mềm)** | **R1 — Vịnh Tín Hiệu (Signal Bay): Biểu diễn Thông tin & Tư duy Số** *(tràn số nguyên nhị phân)* · **R3 — Rạn San Hô Lưu Trữ (Memory Reef): Cấu trúc Dữ liệu & Trạng thái Bộ nhớ** *(mảng truy cập ngẫu nhiên)* |
| **Các tầng độ sâu đi qua** | 1. **Z1 — Tầng Mặt Trời (Sunlight Zone · 0–200m): Trực quan hóa & Tư duy Unplugged** *(50m–180m)*<br>2. **Z2 — Tầng Chạng Vạng (Twilight Zone · 200–1.000m): Đọc, Dự đoán, Dò vết & Ghép khối (PRIMM P–R–I + Parsons)** *(350m–850m)*<br>3. **Z3 — Tầng Vực Tối (Midnight Zone · 1.000–4.000m): Biến đổi & Lập trình Trực tiếp (PRIMM Modify–Make + Pyodide WebAssembly)** *(1.800m–3.200m)*<br>4. **Z4 — Tầng Đáy Sâu / Rãnh Đại Dương (Abyssal & Hadal Trench · 4.000–11.000m): Notional Machine Lõi, Phân tích Biên Giới Hạn & Dự án Thám hiểm Tích hợp** *(5.200m–6.800m)* |
| **Đối tượng & Thời lượng dự kiến** | Sinh viên đại học nhập môn (CS0/CS1) và người mới chuyển ngành (career-switchers) tự học Tin học & Lập trình cơ bản trên web *(cũng phù hợp mở rộng cho học sinh THPT định hướng Khoa học Máy tính)*.<br>**Tổng thời lượng:** 75–90 phút *(thiết kế dạng mô-đun mở: Z1 ~15p · Z2 ~20p · Z3 ~25p · Z4 ~25p; người học có thể lặn liền mạch hoặc dừng tại bất kỳ mốc độ sâu nào).* |
| **Chốt Ràng buộc Mở khóa (`DEEP-CS v2.0` DAG)** | - **`R2-Z1`** *(Mở sẵn ngay từ đầu)* → mở khóa **`R2-Z2`**.<br>- **`R2-Z3`** yêu cầu chốt cứng: **`R2-Z2`** + **`R3-Z1`** *(chỉ mục mảng từ 0)* → mở khóa **`R2-Z4`**.<br>- **Tự tạo Lộ trình & Miễn trừ Công bằng:** Người học chọn đích `R2-Z4` sẽ nhận lộ trình tối thiểu 5 trạm (`R2-Z1 → R3-Z1 → R2-Z2 → R2-Z3 → R2-Z4`); người đã có nền có thể vượt **Kiểm tra Miễn trừ Sonar 3 phút ($\ge 80\%$)** để mở thẳng tầng sâu (chi tiết tại [08-rang-buoc-lo-trinh-va-phan-tich-do-phuc-tap.md](./08-rang-buoc-lo-trinh-va-phan-tich-do-phuc-tap.md)). |
| **Các loại nút (*Glyphs*) & Mốc hành trình** | - `◆ Trạm Tín Hiệu Khái Niệm (Briefing)` — *50m (Mở màn) & 5.200m (Notional Machine & Độ phức tạp)*<br>- `◎ Trạm Mô Phỏng Bề Mặt (Unplugged Sim)` — *120m (Quét Sonar chia đôi không cú pháp)*<br>- `● Phòng Lặn Mã Nguồn (PRIMM Lab)` — *450m (P–R–I + Parsons) · 1.800m (Modify) · 3.200m (Make)*<br>- `⬡ Hải Trình Thám Hiểm (Expedition Project)` — *6.800m (Hệ thống định vị toàn thân tàu đắm & phân tích biên)*<br>- `▲ Phao Tự Kiểm Chứng (Self-Check Buoy)` — *Mặt nước / Hồi quy ôn tập (+1, +3, +7 ngày)* |
| **Cơ chế giàn giáo DEEP-CS kích hoạt** | 1. **Hệ Tọa Độ Hải Dương 2 Chiều & Thước Đo Độ Sâu (2D Bathymetric Coordinate Grid & Depth Ticker)**<br>2. **Sonar Ping — Tự Chẩn Đoán Mềm Không Khóa Cứng (Non-Blocking Sonar Ping)**<br>3. **Hải Đồ Sương Mù Đo Sâu & Sương Mù Phù Sa (Bathymetric Fog-of-War & Memory Decay Haze)**<br>4. **Hải Lưu Gợi Ý Mềm (Soft Currents & Recommended Routes)**<br>5. **Vệt Hải Trình & La Bàn Toàn Cảnh (Dive Trail Breadcrumb & Overview Mini-Map)**<br>6. **Phao Ghép Khối Thích Ứng & Trợ Lý Lặn Socratic (Adaptive Parsons-as-Help & Socratic Dive Companion)** |

#### Mục tiêu năng lực theo Mô hình Khối của Schulte (Schulte's Block Model)

| Cấp độ cấu trúc \ Góc nhìn | Bề mặt Văn bản (*Text Surface*) | Thực thi Chương trình (*Program Execution*) | Chức năng / Mục đích (*Function / Purpose*) |
| :--- | :--- | :--- | :--- |
| **Nguyên tử (*Atoms*)** | Đọc đúng cú pháp phép chia lấy nguyên `//`, toán tử `<=`, truy cập chỉ số `depths[mid]` và các phép cập nhật `mid + 1`, `mid - 1`. | Theo dõi sự thay đổi từng giá trị đơn lẻ của `low`, `high`, `mid` sau mỗi phép gán trong khung ngăn xếp (stack frame). | Hiểu vai trò của `low` và `high` là hai biên đóng xác định vùng tìm kiếm hợp lệ còn lại. |
| **Khối lệnh (*Blocks*)** | Phân biệt cấu trúc khối điều kiện rẽ nhánh `if / elif / else` lồng trong vòng lặp `while low <= high:`. | Dò vết (*trace*) từng chu kỳ lặp, quan sát cách không gian tìm kiếm thu hẹp tối thiểu một nửa và điều kiện dừng khi `low > high`. | Giải thích được mục tiêu của khối rẽ nhánh: loại bỏ chắc chắn nửa không chứa mục tiêu nhờ tính đơn điệu. |
| **Quan hệ (*Relations*)** | Nhận diện mối liên kết chặt giữa khởi tạo `high = len(depths) - 1`, điều kiện `low <= high` và bước nhảy `mid ± 1`. | Phát hiện hệ quả khi thay đổi một mắt xích (VD: đổi `<=` thành `<` gây bỏ sót biên; đổi `mid + 1` thành `mid` gây vòng lặp vô hạn). | Liên kết bất biến vòng lặp (*loop invariant*) với tiền điều kiện mảng đã sắp xếp để chứng minh tính đúng đắn và tính dừng. |
| **Cấu trúc Vĩ mô (*Macro Structure*)** | Đọc, biến đổi và tự cài đặt hàm hoàn chỉnh cho tìm kiếm nhị phân chuẩn, tìm biên trái/phải (*lower/upper bound*) và kiểm tra tiền điều kiện. | Dự đoán và đo đạc số bước thực thi thực nghiệm trên dữ liệu lớn ($n = 10^3 \rightarrow 10^9$) chạy trong Pyodide WebAssembly. | Lựa chọn đúng giữa Linear Search `O(n)` và Binary Search `O(log n)` (kể cả đánh đổi chi phí sắp xếp `O(n log n)`) cho bài toán định vị thực tế. |

---

### 2. Câu hỏi Truy vấn Mở đầu (Inquiry Hook) & Ẩn dụ Đại dương Lõi

> **Chu trình Truy vấn:** `Bước 1 — Đánh Thức Tò Mò & Phát Xung Sonar (Hook & Sonar Ping)`  
> **Nút khởi đầu:** `◆ Trạm Tín Hiệu Khái Niệm (Briefing)` *(Độ sâu 50m)*

#### 2.1. Tình huống Truy vấn (Inquiry Hook)

Tàu nghiên cứu hải dương *R/V Abyssos* đang khảo sát một rãnh ngầm dài 100 km dọc **R2 — Eo Biển Dòng Chảy**. Dọc theo sườn lục địa dốc đều xuống đáy sâu, đội thủy văn đã neo sẵn **1.000 phao cảm biến độ sâu** đánh số từ `0` đến `999` với giá trị độ sâu **tăng dần liên tục** từ bờ ra khơi.

Hệ thống ghi nhận dấu vết một con tàu đắm lịch sử nằm đúng ở độ sâu đặc trưng **`742m`**, nhưng bình ắc-quy máy phát âm thanh đang cạn dần: bạn chỉ còn năng lượng cho **đúng 10 xung phát Sonar (Ping)**. Mỗi xung chỉ có thể hỏi đúng **1 phao** để nhận về độ sâu tại phao đó.

* **Nếu quét tuần tự từ phao `0` → `1` → `2`... (Linear Search):** Sau 10 xung, bạn mới kiểm tra được `1%` rãnh biển — xác suất thất bại là `99%`.
* **Câu hỏi Truy vấn Lõi:**
  > *"Làm thế nào để bạn **chắc chắn 100%** tìm thấy tọa độ tàu đắm — hoặc khẳng định chắc chắn nó không tồn tại — trong số **1.000 phao cảm biến** chỉ với **tối đa 10 xung Sonar**?"*

#### 2.2. `Sonar Ping — Tự Chẩn Đoán Mềm Không Khóa Cứng (Non-Blocking Sonar Ping)`

Trước khi hạ thủy xuống Tầng Mặt Trời, giao diện nổi một bảng **Sonar Ping (3 câu hỏi nhanh · 45 giây · Không tính điểm · Có nút "Bỏ qua & Lặn ngay")**:

1. **Ping 1 (Trực giác thứ tự):** Cho dãy độ sâu đã sắp xếp `[120, 240, 425, 630, 880]`. Nếu bạn quét phao giữa và thấy độ sâu `425m`, trong khi tàu đắm ở `630m`, bạn có cần kiểm tra các phao `120m` và `240m` nữa không?
2. **Ping 2 (Chỉ số mảng không âm):** Trong Python, nếu `depths` có 10 phao đánh số từ `0`, chỉ số không âm (*non-negative index*) của phao cuối cùng là bao nhiêu? (`8` / `9` / `10` / *"Chưa chắc chắn"*).
3. **Ping 3 (Vòng lặp `while`):** Một vòng lặp `while x > 0:` sẽ dừng lại khi nào?

**Cách hệ thống xử lý mềm (Zero-Blocking):**
* Đúng `3/3`: Hệ thống gợi ý **Hải Lưu Gợi Ý Mềm** lặn nhanh qua Z1 trong 3 phút rồi đi thẳng xuống Z2–Z3.
* Đúng `1–2/3` hoặc chọn *"Chưa chắc chắn"*: **Không khóa bài**, chỉ đặt nhẹ một phao tham chiếu nhanh (tooltip giải thích chỉ số `len(depths) - 1` ở thanh bên) và khởi tạo **Phao Ghép Khối Thích Ứng** ở chế độ hỗ trợ sẵn sàng.

#### 2.3. Bảng Ánh xạ Ẩn dụ Đại dương Lõi

| Thành phần trong Ẩn dụ Đại dương | Khái niệm Khoa học Máy tính tương ứng | Ghi chú sư phạm |
| :--- | :--- | :--- |
| Dãy phao đo độ sâu neo dọc sườn dốc tăng dần | Mảng/Danh sách một chiều đã sắp xếp (`sorted list/array`) | Tiền điều kiện bắt buộc của tìm kiếm nhị phân |
| Số hiệu phao (`0, 1, ..., n-1`) | Chỉ số mảng (`index`) | Cho phép truy cập trực tiếp tại mọi điểm trong `O(1)` |
| Độ sâu tàu đắm cần tìm (`target = 742`) | Giá trị khóa tìm kiếm (`target key`) | So sánh với phần tử tại `mid` |
| Một xung phát Sonar vào 1 phao | Một phép truy cập & so sánh phần tử (`depths[mid]` vs `target`) | Đơn vị đo chi phí thời gian (số phép so sánh) |
| Phao giới hạn trái & phải của vùng biển còn sáng | Con trỏ biên `low` và `high` | Xác định khoảng ứng viên đóng `[low, high]` |
| Phao nằm chính giữa vùng còn sáng | Chỉ số giữa `mid = (low + high) // 2` | Điểm chia đôi không gian tìm kiếm |
| Sương mù phủ đen một nửa vùng biển vừa loại bỏ | Thu hẹp không gian tìm kiếm (`low = mid + 1` hoặc `high = mid - 1`) | Bản chất tư duy Chia để trị (*Divide & Conquer / Decrease & Conquer*) |

---

### 3. Diễn tiến Tương tác Từng Chặng (Tầng 1 → Tầng 4)

---

#### Chặng 1: `Z1 — Tầng Mặt Trời (Sunlight Zone · 0–200m): Trực quan hóa & Tư duy Unplugged`

> **Bước truy vấn:** `Bước 2 — Khám Phá Không Cú Pháp (Unplugged Inquiry & Mental Model)`  
> **Loại nút:** `◎ Trạm Mô Phỏng Bề Mặt (Unplugged Sim)` *(Độ sâu 120m)*

##### (a) Màn hình / Widget tương tác web hiển thị gì?

Giao diện là bản đồ mặt cắt đại dương màu xanh ngọc sáng, thanh **Hệ Tọa Độ Hải Dương 2 Chiều & Thước Đo Độ Sâu** ghim ở cạnh trái hiển thị mốc `120m · Z1 Tầng Mặt Trời`, góc trên phải đặt **Vệt Hải Trình & La Bàn Toàn Cảnh** (mini-map hiển thị vị trí hiện tại trong `R2`).

```text
+------------------------------------------------------------------------------+
| [R2 Eo Biển Dòng Chảy]  Độ sâu: 120m (Z1)  |  Pin Sonar: [#####] 5/5 xung   |
| Nhiệm vụ: Tìm tàu đắm độ sâu TARGET = 630m trong 16 phao ĐÃ SẮP XẾP TĂNG DẦN |
+------------------------------------------------------------------------------+
|  Chế độ:  ( ) Quét Càn (Linear)   (*) Quét Chia Đôi (Tự do chọn phao)        |
|                                                                              |
|  Phao:  [0]  [1]  [2]  [3]  [4]  [5]  [6]  [7]  [8]  [9] [10] [11] ... [15]  |
|  Độ sâu: ?    ?    ?    ?    ?    ?    ?   460   ?    ?    ?    ?       ?    |
|         |<------ PHỦ SƯƠNG MÙ (ĐÃ LOẠI) ----->|  |<--- VÙNG SÁNG (CÒN 8) --->|
|          ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░    [low=8]           [high=15]|
|                                                                              |
|  Phản hồi Sonar tại Phao #7: 460m < 630m  ==>  Tàu đắm chắc chắn ở bên PHẢI! |
|  [Tự động phủ sương mù vùng loại: BẬT]   [So sánh với Quét Càn: 11 xung]     |
+------------------------------------------------------------------------------+
```

* Mỗi phao ban đầu bị che giá trị (`?`) giống trò chơi *Battleship* kiểu CS Unplugged.
* Khi người học nhấp vào một phao `i`, sóng âm tỏa tròn hiển thị độ sâu thực tại phao đó, đồng thời các phao chắc chắn không thể chứa mục tiêu lập tức bị phủ lớp **Hải Đồ Sương Mù Đo Sâu** màu xanh thẫm, giúp người học *nhìn thấy tận mắt* sự sụp đổ theo cấp số mũ của không gian tìm kiếm (`16 → 8 → 4 → 2 → 1`).

##### (b) Người học làm gì?

1. **Vòng 1 — Trải nghiệm thất bại có chủ đích với Quét Càn (Linear):** Chạy nút "Quét Càn Tự Động" trên 16 phao để thấy máy phải bắn tới **11 xung** (cháy pin ở xung thứ 5) mới chạm tới mục tiêu `630m` ở chỉ số `10`.
2. **Vòng 2 — Tự khám phá chiến lược trên 16 phao (giới hạn 5 xung):** Tự nhấp chọn phao theo trực giác. Nếu chọn lệch mép (VD: chọn phao `#2`), người học thấy vùng sương mù chỉ che được 3 phao thay vì 8 phao.
3. **Vòng 3 — Thử thách nâng cấp 64 phao (giới hạn 7 xung):** Kiểm chứng giả thuyết: khi số phao **tăng gấp 4 lần** (`16 → 64`), số xung tối đa chỉ tăng thêm đúng **2 xung** (`5 → 7`)!
4. **Phiếu Rút ra Quy luật (Không cú pháp):** Kéo thả để hoàn thiện quy tắc bằng ngôn ngữ tự nhiên: *"Mỗi lần phát xung ở phao chính giữa, nếu kết quả nhỏ hơn mục tiêu thì loại bỏ [nửa bên trái và chính phao giữa]; nếu lớn hơn thì loại bỏ [nửa bên phải và chính phao giữa]."*

##### (c) Dữ liệu JSON chuẩn cấu hình mô phỏng Z1 (`z1_sonar_sim_config.json`)

```json
{
  "stationId": "R2-Z1-S01",
  "depthMeters": 120,
  "zone": "Z1",
  "scenarios": [
    {
      "id": "unplugged-16",
      "title": "Thử thách 1: Dải 16 phao ven bờ",
      "sorted": true,
      "targetDepth": 630,
      "maxPingsBudget": 5,
      "optimalWorstCasePings": 5,
      "buoyDepths": [
        80, 120, 165, 210, 260, 315, 390, 460,
        510, 575, 630, 690, 742, 810, 895, 960
      ],
      "targetIndex": 10,
      "linearPingsRequired": 11
    },
    {
      "id": "unplugged-64",
      "title": "Thử thách 2: Rãnh 64 phao ngoài khơi",
      "sorted": true,
      "targetDepth": 1480,
      "maxPingsBudget": 7,
      "optimalWorstCasePings": 7,
      "generator": {
        "count": 64,
        "startDepth": 100,
        "step": 30,
        "targetIndex": 46
      },
      "linearPingsRequired": 47
    }
  ],
  "telemetryMetrics": [
    "pingsUsed",
    "eliminationRatioPerPing",
    "worstCaseDeviation"
  ]
}
```

> *Kiểm chứng dữ liệu kịch bản 2:* Với `startDepth = 100`, `step = 30`, phần tử tại `targetIndex = 46` có giá trị `100 + 46 * 30 = 1480` (khớp `targetDepth`), tìm tuyến tính mất `46 + 1 = 47` xung, tìm nhị phân trường hợp xấu nhất mất $\lfloor \log_2 64 \rfloor + 1 = 7$ xung.

##### (d) Hệ thống phản hồi tức thì ra sao?

* **Chỉ số Tỷ lệ Loại trừ (*Elimination Ratio*) sau mỗi cú nhấp:**
  * Nếu chọn đúng giữa (`mid`): Thanh phản hồi lóe sáng xanh lục: *"Tối ưu! Một xung vừa loại bỏ `50%` vùng biển còn lại (`8/16` phao)."*
  * Nếu chọn sát mép (VD: phao `#1` trong vùng `[0..15]`): Thanh phản hồi hiện vàng dịu: *"Bạn chỉ loại được `2/16` phao (`12.5%`). Nếu tàu đắm nằm bên phải, ta vẫn còn 14 phao phải dò!"*
* **Phản hồi Zero-Penalty khi hết pin:** Không báo "Thất bại", mà hiển thị bảng đối chiếu trực quan 2 đường đi (*Đường đi của bạn* vs *Đường đi Chia đôi tối ưu*) và nút **"Nạp lại pin miễn phí & Thử chiến lược mới"**.

---

#### Chặng 2: `Z2 — Tầng Chạng Vạng (Twilight Zone · 200–1.000m): Đọc, Dự đoán, Dò vết & Ghép khối (PRIMM P–R–I + Parsons)`

> **Bước truy vấn:** `Bước 3 — Dự Đoán, Chạy & Khảo Sát (PRIMM: Predict–Run–Investigate)`  
> **Loại nút:** `● Phòng Lặn Mã Nguồn (PRIMM Lab)` *(Độ sâu 450m)*

##### (a) Màn hình / Widget tương tác web hiển thị gì?

Ánh sáng nền chuyển sang xanh chàm sâu (`Depth Ticker: 450m · Z2 Tầng Chạng Vạng`). Widget chia 2 cột tương tác đồng bộ:

```text
+-----------------------------------+------------------------------------------+
| MÃ NGUỒN PYTHON (Đang chạy dòng 6)| BẢNG DÒ VẾT DỰ ĐOÁN (Trace Table)        |
| 1  def binary_search_sonar(...):  | Target = 630                             |
| 2      low = 0                    | +------+-----+-----+-----+------+------+ |
| 3      high = len(depths) - 1     | | Bước | low |high | mid |val[m]|Hành  | |
| 4      pings = 0                  | |      |     |     |     |      |động? | |
| 5      while low <= high:         | +------+-----+-----+-----+------+------+ |
| 6  -->     mid = (low + high) // 2| |  1   |  0  |  9  | [4] | [425]|[L=5] | |
| 7          pings += 1             | |  2   | [5] | [9] | [7] | [742]|[H=6] | |
| ...                               | |  3   | [5] | [6] | [5] | [510]|[L=6] | |
|                                   | |  4   | [6] | [6] | [6] | [630]|[BINGO]| |
+-----------------------------------+------------------------------------------+
| CON TRỎ TRỰC QUAN (Pointer Strip):                                           |
|  idx:   0    1    2    3    4    5    6    7    8    9                       |
|  val: [120][185][240][310][425][510][630][742][880][950]                     |
|                             ^                                                |
|                            mid         (low=0 xanh lam | high=9 cam)         |
|  [1. Khoá Dự Đoán]  [2. Chạy Từng Bước ▶|]  [3. Khảo Sát]  [4. Ghép Khối]    |
+------------------------------------------------------------------------------+
```

##### (b) Người học làm gì?

1. **Predict (Dự đoán trước khi chạy):** Đọc hàm `binary_search_sonar` với `depths = [120, 185, 240, 310, 425, 510, 630, 742, 880, 950]` và `target = 630`. Người học tự điền ít nhất 3 dòng đầu của bảng Trace Table (`low`, `high`, `mid`, nhánh cập nhật).
2. **Run (Chạy & So khớp trực quan):** Nhấn `Chạy Từng Bước` để quan sát con trỏ `low` (xanh lam), `mid` (vàng), `high` (cam) trượt trên thanh mảng, đối chiếu tức thì với từng ô mình đã dự đoán — đặc biệt quan sát Bước 4 khi **`low == high == 6`** mà mục tiêu vẫn nằm đúng tại đó!
3. **Investigate (Khảo sát cơ chế):** Trả lời 3 câu hỏi nhỏ gắn trực tiếp vào từng dòng code (có thể bấm thử biến thể ngay trong hộp chạy thử an toàn):
   * *Câu I1:* Nếu thay `// 2` ở dòng 6 bằng `/ 2`, Python báo lỗi gì khi chạy `depths[mid]`? *(Gợi ý: `TypeError` vì chỉ số mảng phải là `int`, không thể là `float` `4.5`).*
   * *Câu I2:* Tại sao phải cập nhật `low = mid + 1` và `high = mid - 1` mà không giữ `low = mid` hoặc `high = mid`? *(Quan sát điều gì xảy ra khi `low = 5, high = 6` và `mid = 5` với `low = mid` → mắc kẹt mãi ở `5`!).*
   * *Câu I3:* Nếu tìm `target = 600` (không có trong mảng), giá trị cuối cùng của `low` và `high` ngay lúc thoát vòng lặp `while` là bao nhiêu? *(Đáp án: `low = 6, high = 5`, tức hai biên đã vượt chéo nhau `low > high`).*
4. **Parsons Problem (Ghép khối 2D có thụt lề & khối nhiễu):** Kéo các khối mã từ cột trái sang cột phải, sắp đúng thứ tự và mức thụt lề để tái tạo hoàn chỉnh vòng lặp tìm kiếm nhị phân (6 khối đúng + 3 khối nhiễu kinh điển).

##### (c) Code Python mẫu (PRIMM P–R–I) & Dữ liệu JSON bài tập Parsons

**Code Python mẫu (Chạy kiểm chứng chính xác cho PRIMM P–R–I):**

```python
def binary_search_sonar(depths, target):
    low = 0
    high = len(depths) - 1
    pings = 0

    while low <= high:
        mid = (low + high) // 2
        pings += 1
        reading = depths[mid]

        if reading == target:
            return mid, pings
        elif reading < target:
            low = mid + 1
        else:
            high = mid - 1

    return -1, pings


depths = [120, 185, 240, 310, 425, 510, 630, 742, 880, 950]

# Ca 1: Tìm thấy đúng tại khoảnh khắc low == high == 6
idx_found, pings_found = binary_search_sonar(depths, 630)
print(f"Target 630 -> Phao #{idx_found}, Số xung: {pings_found}")
# Kết quả: Target 630 -> Phao #6, Số xung: 4

# Ca 2: Không tồn tại — low vượt qua high (low=6, high=5) rồi dừng
idx_miss, pings_miss = binary_search_sonar(depths, 600)
print(f"Target 600 -> Phao #{idx_miss}, Số xung: {pings_miss}")
# Kết quả: Target 600 -> Phao #-1, Số xung: 4
```

**Dữ liệu JSON cấu hình bài tập Parsons 2D (`z2_parsons_binary_search.json`):**

```json
{
  "problemId": "R2-Z2-L01-PARSONS",
  "depthMeters": 780,
  "indentUnitSpaces": 4,
  "headerLockedLines": [
    "def binary_search_sonar(depths, target):",
    "    low = 0",
    "    high = len(depths) - 1"
  ],
  "footerLockedLines": [
    "    return -1"
  ],
  "blocks": [
    { "id": "b1", "code": "while low <= high:", "correctOrder": 1, "correctIndent": 1, "isDistractor": false },
    { "id": "d1", "code": "while low < high:", "isDistractor": true, "pairedWith": "b1", "misconceptionTag": "OFF_BY_ONE_TERMINATION" },
    { "id": "b2", "code": "mid = (low + high) // 2", "correctOrder": 2, "correctIndent": 2, "isDistractor": false },
    { "id": "d2", "code": "mid = (low + high) / 2", "isDistractor": true, "pairedWith": "b2", "misconceptionTag": "FLOAT_INDEX" },
    { "id": "b3", "code": "if depths[mid] == target:", "correctOrder": 3, "correctIndent": 2, "isDistractor": false },
    { "id": "b4", "code": "return mid", "correctOrder": 4, "correctIndent": 3, "isDistractor": false },
    { "id": "b5", "code": "elif depths[mid] < target:", "correctOrder": 5, "correctIndent": 2, "isDistractor": false },
    { "id": "b6", "code": "low = mid + 1", "correctOrder": 6, "correctIndent": 3, "isDistractor": false },
    { "id": "d3", "code": "low = mid", "isDistractor": true, "pairedWith": "b6", "misconceptionTag": "INFINITE_LOOP_NO_PROGRESS" },
    { "id": "b7", "code": "else:", "correctOrder": 7, "correctIndent": 2, "isDistractor": false },
    { "id": "b8", "code": "high = mid - 1", "correctOrder": 8, "correctIndent": 3, "isDistractor": false }
  ],
  "solutionBlockIds": ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8"]
}
```

##### (d) Hệ thống phản hồi tức thì ra sao?

* **Ở bảng Trace Table:** Ô dự đoán đúng viền xanh lục; ô lệch hiện đồng thời *"Bạn đoán `mid = 6` · Thực tế `(5 + 9) // 2 = 7`"* kèm mũi tên chỉ thẳng vào công thức chia nguyên — tuyệt đối không trừ điểm.
* **Ở bài Parsons 2D:** Phản hồi theo mức khối (*line-based feedback*):
  * Nếu chọn nhầm `d2` (`/`): Hiện chú thích gắn vào thẻ khối *"Phép `/` trả về số thực `4.5`, Python không cho dùng số thực làm chỉ số phao!"*
  * Nếu thụt lề sai cho `return mid` (đặt cùng cấp `if`): Hiện đường kẻ dọc mờ gợi ý khối con bên trong `if`.

---

#### Chặng 3: `Z3 — Tầng Vực Tối (Midnight Zone · 1.000–4.000m): Biến đổi & Lập trình Trực tiếp (PRIMM Modify–Make + Pyodide WebAssembly)`

> **Bước truy vấn:** `Bước 4 — Biến Đổi & Kiến Tạo Có Phao Thích Ứng (PRIMM: Modify–Make + Adaptive Parsons-as-Help & Socratic Companion)`  
> **Loại nút:** `● Phòng Lặn Mã Nguồn (PRIMM Lab)` *(Pha Modify: 1.800m · Pha Make: 3.200m)*

##### (a) Màn hình / Widget tương tác web hiển thị gì?

Nền giao diện chuyển sang màu xanh mực sâu đặc trưng của Tầng Vực Tối (`Depth Ticker: 1.800m → 3.200m`). Trình soạn thảo mã Python (Monaco/CodeMirror) chạy trực tiếp trên trình duyệt nhờ **Pyodide WebAssembly (trong Web Worker độc lập)** — không cần cài đặt, không cần gửi code lên máy chủ.

```text
+--------------------------------------------+---------------------------------+
| TRÌNH SOẠN THẢO PYTHON (Pyodide WASM 3.12) | BẢNG KIỂM THỬ TỰ ĐỘNG (PyTest)  |
| [Tab: Modify 1.800m] [Tab: Make 3.200m]    | Trạng thái: Pyodide Sẵn sàng ⚡  |
|                                            |                                 |
| 1  def find_first_reef(depths, min_danger):| [✓] Test 1: Ngưỡng duy nhất     |
| 2      low = 0                             | [✓] Test 2: Giá trị nằm giữa    |
| 3      high = len(depths) - 1              | [✓] Test 3: Trùng độ sâu (300)  |
| 4      answer = -1                         | [✓] Test 4: Mảng rỗng []        |
| ...                                        | [✓] Test 5: Tất cả < ngưỡng     |
|                                            | [✓] Test 6: Hiệu năng 100.000   |
|                                            |     phao (đã dùng 17/60 xung!)  |
+--------------------------------------------+---------------------------------+
| [▶ Chạy & Kiểm thử]  [🛟 Gọi Phao Ghép Khối]  [🧭 Hỏi Trợ Lý Lặn Socratic]   |
| MÔ PHỎNG XUNG THỰC TẾ: ping#1[idx=5] → ping#2[idx=2] → ping#3[idx=0] ...     |
+------------------------------------------------------------------------------+
```

* **Cơ chế chống treo trình duyệt (WASM Watchdog):** Do WebAssembly không hỗ trợ POSIX `SIGALRM`, bộ chấm tự động bọc dữ liệu đầu vào trong lớp `TrackedDepthArray` đếm chính xác số lần đọc `depths[mid]` và ngắt ngay với ngoại lệ thân thiện `SonarLimitExceeded` nếu người học viết vòng lặp vô hạn hoặc dùng vòng lặp `for` tuyến tính `O(n)` trên mảng 100.000 phần tử.

##### (b) Người học làm gì?

* **Pha Modify (Độ sâu 1.800m — Biến đổi có cấu trúc):** Từ hàm `binary_search_sonar` sẵn có ở Z2, biến đổi thành `trace_binary_search(depths, target)` để trả về đối tượng từ điển ghi lại toàn bộ nhật ký xung quét `{"index": ..., "pings": ..., "probes": [...]}`. Kết quả JSON trả về lập tức vẽ đường nhảy của các xung trên biểu đồ sóng âm bên dưới.
* **Pha Make (Độ sâu 3.200m — Kiến tạo biến thể tìm biên trái *Lower Bound*):** Tự viết hàm `find_first_reef(depths, min_danger_depth)` từ khung trống: cho mảng độ sâu đã sắp xếp tăng dần (có thể chứa **nhiều rạn ngầm cùng độ sâu**), tìm **chỉ số nhỏ nhất (đầu tiên từ trái sang phải)** có `depths[i] >= min_danger_depth`, hoặc trả về `-1` nếu toàn bộ tuyến đường đều nông hơn ngưỡng nguy hiểm.

##### (c) Code Python mẫu chuẩn xác & Bộ kiểm thử tự động chạy trên Pyodide WebAssembly

**1. Lời giải chuẩn Pha Modify (`1.800m`):**

```python
def trace_binary_search(depths, target):
    """Tìm target trong mảng depths đã sắp xếp tăng dần và ghi nhật ký từng xung sonar."""
    low = 0
    high = len(depths) - 1
    probes = []

    while low <= high:
        mid = (low + high) // 2
        val = depths[mid]
        probes.append({
            "ping": len(probes) + 1,
            "low": low,
            "mid": mid,
            "high": high,
            "value": val,
        })
        if val == target:
            return {"index": mid, "pings": len(probes), "probes": probes}
        elif val < target:
            low = mid + 1
        else:
            high = mid - 1

    return {"index": -1, "pings": len(probes), "probes": probes}
```

**2. Lời giải chuẩn Pha Make (`3.200m` — Lower Bound Binary Search):**

```python
def find_first_reef(depths, min_danger_depth):
    """
    Trả về chỉ số nhỏ nhất i sao cho depths[i] >= min_danger_depth.
    Nếu không tồn tại phần tử nào đạt ngưỡng, trả về -1.
    Yêu cầu: Độ phức tạp thời gian O(log n).
    """
    low = 0
    high = len(depths) - 1
    answer = -1

    while low <= high:
        mid = (low + high) // 2
        if depths[mid] >= min_danger_depth:
            answer = mid      # Lưu ứng viên hợp lệ, tiếp tục tìm xem bên trái còn phao nào không
            high = mid - 1
        else:
            low = mid + 1

    return answer
```

**3. Bộ kiểm thử tự động chạy trực tiếp trong Pyodide Web Worker (`pyodide_test_runner.py`):**

```python
import json


class SonarLimitExceeded(Exception):
    pass


class TrackedDepthArray:
    """Bọc mảng để đếm số phép đọc phần tử & chặn vòng lặp vô hạn / lời giải O(n) trên WASM."""

    def __init__(self, data, max_reads):
        self._data = data
        self._max_reads = max_reads
        self.reads = 0

    def __len__(self):
        return len(self._data)

    def __getitem__(self, idx):
        self.reads += 1
        if self.reads > self._max_reads:
            raise SonarLimitExceeded(
                f"Vượt quá {self._max_reads} xung sonar cho phép! "
                "Kiểm tra vòng lặp vô hạn hoặc thuật toán chưa thu hẹp đôi O(log n)."
            )
        return self._data[idx]


def run_z3_make_suite(user_fn):
    large_depths = [i * 2 for i in range(100_000)]  # 0, 2, 4, ..., 199998

    test_cases = [
        ("Ngưỡng trùng khớp nhiều phao (biên trái)", [100, 200, 300, 300, 300, 450], 300, 2, 12),
        ("Không trùng chính xác, lấy phao lớn hơn gần nhất", [100, 200, 350, 450], 300, 2, 10),
        ("Tất cả phao đều vượt ngưỡng (vị trí 0)", [500, 600, 700], 300, 0, 10),
        ("Tất cả phao nông hơn ngưỡng (trả về -1)", [100, 200, 250], 300, -1, 10),
        ("Biên 1 phần tử đạt ngưỡng", [300], 300, 0, 5),
        ("Biên mảng rỗng", [], 300, -1, 5),
        ("Kiểm chứng O(log n) trên 100.000 phao", large_depths, 149_999, 75_000, 60),
    ]

    report = []
    for name, raw_data, threshold, expected, max_reads in test_cases:
        tracked = TrackedDepthArray(raw_data, max_reads=max_reads)
        try:
            actual = user_fn(tracked, threshold)
            passed = actual == expected
            report.append({
                "name": name,
                "passed": passed,
                "expected": expected,
                "actual": actual,
                "sonarReads": tracked.reads,
                "maxReads": max_reads,
                "error": None,
            })
        except Exception as exc:
            report.append({
                "name": name,
                "passed": False,
                "expected": expected,
                "actual": None,
                "sonarReads": tracked.reads,
                "maxReads": max_reads,
                "error": f"{type(exc).__name__}: {exc}",
            })

    return json.dumps(report, ensure_ascii=False, indent=2)


# Tự kiểm chứng bộ test (khi chạy cùng hàm find_first_reef ở mục 2):
if __name__ == "__main__" and "find_first_reef" in globals():
    print(run_z3_make_suite(find_first_reef))
```

##### (d) Hệ thống phản hồi tức thì ra sao?

* **Tốc độ phản hồi `< 50ms`** ngay trong trình duyệt.
* **Bộ phân loại lỗi chẩn đoán (Diagnostic Classifier):**
  * Fail Test 1 (`expected = 2`, `actual = 3` hoặc `4`): Gợi ý *"Thuật toán đã tìm thấy rạn ngầm `300m`, nhưng dừng ngay khi gặp thay vì tiếp tục dò sang bên trái để tìm vị trí đầu tiên."*
  * Fail Test 5 (`depths = [300]`, `actual = -1`): Phát hiện dấu hiệu `OFF_BY_ONE_TERMINATION` → kích hoạt đề nghị mở **Phao Ghép Khối Thích Ứng** (chi tiết tại Mục 4).
  * Ném `SonarLimitExceeded` trên Test 7 (`100.000` phao): Giải thích trực quan *"Mã của bạn đã phát hơn 60 xung trên 100.000 phao, trong khi tìm kiếm nhị phân chỉ cần khoảng 17 xung!"*

---

#### Chặng 4: `Z4 — Tầng Đáy Sâu / Rãnh Đại Dương (Abyssal & Hadal Trench · 4.000–11.000m): Notional Machine Lõi, Phân tích Biên Giới Hạn & Dự án Thám hiểm Tích hợp`

> **Bước truy vấn:** Liên thông `Bước 5 — Soi Chiếu Điểm Gãy & Chuyển Sang Notional Machine` + Tổng hợp kiến tạo  
> **Loại nút:** `◆ Trạm Tín Hiệu Khái Niệm (Briefing)` *(5.200m)* → `⬡ Hải Trình Thám Hiểm (Expedition Project)` *(6.800m)*

##### (a) Màn hình / Widget tương tác web hiển thị gì?

Giao diện chuyển sang sắc đen thẳm điểm ánh sáng phát quang sinh học xanh lam (`Depth Ticker: 5.200m → 6.800m · Z4 Tầng Đáy Sâu`), gồm 2 phân hệ:

1. **Buồng Áp Suất Trường Hợp Biên (*Edge-Case Pressure Chamber* — 5.200m):** 3 tab thí nghiệm trực tiếp trên Pyodide kết hợp thanh trượt quy mô dữ liệu $n \in [16, 10^9]$ vẽ song song hai đường cong tăng trưởng `O(n)` (đỏ) và `O(log n)` (xanh ngọc).
   * *Tab 1 — Nhiễu Mất Thứ Tự (Unsorted Input):* Cho phép kéo thả hoán đổi 2 phao bất kỳ rồi bấm chạy Binary Search để tận mắt thấy lỗi **âm tính giả im lặng (Silent False Negative)**.
   * *Tab 2 — Tràn Số Nguyên 32-bit (Integer Overflow Lab):* Bảng mô phỏng thanh ghi 32-bit có dấu (như trong C/C++/Java/NumPy `int32`) cho thấy `low + high` lật bit dấu thành số âm khi vượt $2^{31} - 1 = 2.147.483.647$, đối chiếu với công thức an toàn `low + (high - low) // 2` *(đồng thời làm rõ vì sao kiểu `int` độ chính xác tùy ý của Python trên Pyodide không bị tràn, giúp người học tránh hiểu nhầm khi tự thử nghiệm trực tiếp trên trình duyệt)*.
   * *Tab 3 — Bất Biến Vòng Lặp & Khoảng Đóng vs. Nửa Mở (Off-by-One Inspector):* So sánh trực tiếp hai mô hình `[low, high]` (`while low <= high`) và `[low, high)` (`while low < high`), kiểm tra tự động điều kiện bất biến (*Loop Invariant*) ở từng bước.
2. **Bảng Điều Khiển `⬡ Hải Trình Thám Hiểm` (`6.800m`):** Xây dựng mô-đun `locate_shipwreck_span` tìm toàn bộ dải chiều dài thân tàu đắm (biên trái + biên phải trong `O(log n)`), có chế độ cảnh báo mất thứ tự và xuất báo cáo JSON hiệu năng.

##### (b) Người học làm gì?

1. **Phân tích định lượng độ phức tạp `O(n)` vs. `O(log n)`:** Trượt quy mô $n$ từ $16$ lên $10^9$ và quan sát bảng số phép so sánh trường hợp xấu nhất ($\lfloor \log_2 n \rfloor + 1$):

| Số phao cảm biến ($n$) | Linear Search — `O(n)` (xấu nhất) | Binary Search — `O(log n)` (xấu nhất: $\lfloor \log_2 n \rfloor + 1$) | Hệ số tăng tốc |
| ---: | ---: | ---: | ---: |
| `16` | `16` xung | `5` xung | `3,2×` |
| `64` | `64` xung | `7` xung | `9,1×` |
| `1.000` | `1.000` xung | `10` xung | `100×` |
| `1.024` | `1.024` xung | `11` xung | `93,1×` |
| `1.000.000` | `1.000.000` xung | `20` xung | `50.000×` |
| `1.000.000.000` ($10^9$) | `1.000.000.000` xung | `30` xung | `33.333.333×` |

2. **Chạy thí nghiệm phá vỡ thuật toán trong Buồng Áp Suất:** Tự tạo 1 ca dữ liệu chưa sắp xếp làm Binary Search trả sai `-1`, tính toán ngưỡng khi nào **Sort `O(n log n)` + `q` lần Binary Search `O(q log n)`** rẻ hơn **`q` lần Linear Search `O(q·n)`** (trả lời câu hỏi đánh đổi: nếu chỉ tìm đúng 1 lần trên mảng lộn xộn thì Linear Search `O(n)` nhanh hơn Sort + Binary Search!).
3. **Hoàn thành `⬡ Hải Trình Thám Hiểm`:** Cài đặt và kiểm thử hàm `locate_shipwreck_span(depths, target, assume_sorted=True)` đạt 100% test suite bao gồm biên mảng rỗng, thân tàu dài nhiều phao, tàu không tồn tại, và fallback an toàn khi cảm biến báo cờ mất thứ tự.

##### (c) Code Python mẫu (Thí nghiệm Biên & Dự án Thám hiểm Tích hợp) + JSON Báo cáo

**1. Script thí nghiệm 3 bẫy biên kinh điển (chạy trong Pressure Chamber):**

```python
# === BẪY 1: MẢNG CHƯA SẮP XẾP -> ÂM TÍNH GIẢ IM LẶNG ===
def binary_search_basic(depths, target):
    low, high = 0, len(depths) - 1
    while low <= high:
        mid = low + (high - low) // 2
        if depths[mid] == target:
            return mid
        elif depths[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

# Hoán đổi duy nhất 1 cặp (742 ở vị trí 3, 310 ở vị trí 7):
unsorted_depths = [120, 185, 240, 742, 425, 510, 630, 310, 880, 950]
print("Bẫy 1 (mảng lệch 1 cặp, tìm 742):", binary_search_basic(unsorted_depths, 742))
# Kết quả: -1 (SAI IM LẶNG dù 742 nằm ở chỉ số 3, vì mid=4 có giá trị 425 < 742 đã loại bỏ [0..4]!)


# === BẪY 2: TRÀN SỐ NGUYÊN 32-BIT (Lỗi lịch sử 9 năm trong java.util.Arrays.binarySearch) ===
def simulate_int32(value):
    """Mô phỏng số nguyên có dấu 32-bit bù hai (giới hạn [-2^31, 2^31 - 1])."""
    return ((value + 2**31) % 2**32) - 2**31

low_big, high_big = 1_500_000_000, 2_000_000_000
mid_overflow_32 = int(simulate_int32(low_big + high_big) / 2)
mid_safe = low_big + (high_big - low_big) // 2
print(f"Bẫy 2 (C/Java int32): (low+high)/2 = {mid_overflow_32} | An toàn = {mid_safe}")
# Kết quả: (low+high)/2 = -397483648 (ÂM -> CRASH!) | An toàn = 1750000000
# Lưu ý Python: kiểu int của Python có độ chính xác tùy ý nên không tràn,
# nhưng low + (high - low) // 2 là chuẩn kỹ nghệ bắt buộc khi làm việc đa ngôn ngữ.


# === BẪY 3: ĐỐI CHIẾU HAI CHUẨN KHOẢNG & KIỂM CHỨNG BẤT BIẾN VÒNG LẶP ===
def binary_search_half_open(depths, target):
    """Chuẩn khoảng nửa mở [low, high) — KHÔNG được trộn lẫn với chuẩn khoảng đóng [low, high]!"""
    low, high = 0, len(depths)
    while low < high:  # Hợp lệ CHỈ KHI high khởi tạo là len(depths) và cập nhật high = mid
        mid = low + (high - low) // 2
        if depths[mid] == target:
            return mid
        elif depths[mid] < target:
            low = mid + 1
        else:
            high = mid  # Không trừ 1 vì biên phải mở
    return -1
```

**2. Lời giải chuẩn Dự án Thám hiểm Tích hợp (`⬡ Hải Trình Thám Hiểm` — 6.800m):**

```python
def is_non_decreasing(depths):
    """Kiểm tra tính đơn điệu không giảm trong O(n). Chỉ gọi 1 lần lúc nạp dữ liệu thô."""
    return all(depths[i] <= depths[i + 1] for i in range(len(depths) - 1))


def _bound_search(depths, target, find_left):
    """Tìm biên trái (find_left=True) hoặc biên phải (find_left=False) trong O(log n)."""
    low = 0
    high = len(depths) - 1
    result = -1
    pings = 0

    while low <= high:
        mid = low + (high - low) // 2
        pings += 1
        val = depths[mid]

        if val == target:
            result = mid
            if find_left:
                high = mid - 1  # Ép tiếp về trái tìm đầu tàu đắm
            else:
                low = mid + 1   # Ép tiếp về phải tìm đuôi tàu đắm
        elif val < target:
            low = mid + 1
        else:
            high = mid - 1

    return result, pings


def locate_shipwreck_span(depths, target, assume_sorted=True):
    """
    Định vị trọn vẹn thân tàu đắm trải dài trên các phao có cùng độ sâu `target`.
    - Khi assume_sorted=True: đạt O(log n) thực thụ (2 lần tìm kiếm nhị phân).
    - Khi assume_sorted=False: kiểm tra tiền điều kiện; nếu cảm biến nhiễu gây mất thứ tự,
      tự động chuyển sang linear_fallback O(n) để tránh âm tính giả im lặng.
    """
    if not depths:
        return {"found": False, "mode": "binary", "span": None, "count": 0, "pings": 0}

    if not assume_sorted and not is_non_decreasing(depths):
        matches = [i for i, d in enumerate(depths) if d == target]
        if not matches:
            return {
                "found": False,
                "mode": "linear_fallback",
                "span": None,
                "count": 0,
                "pings": len(depths),
            }
        return {
            "found": True,
            "mode": "linear_fallback",
            "span": [matches[0], matches[-1]],
            "count": len(matches),
            "pings": len(depths),
        }

    left_idx, left_pings = _bound_search(depths, target, find_left=True)
    if left_idx == -1:
        return {
            "found": False,
            "mode": "binary",
            "span": None,
            "count": 0,
            "pings": left_pings,
        }

    right_idx, right_pings = _bound_search(depths, target, find_left=False)
    return {
        "found": True,
        "mode": "binary",
        "span": [left_idx, right_idx],
        "count": right_idx - left_idx + 1,
        "pings": left_pings + right_pings,
    }


# Kiểm chứng nhanh:
expedition_depths = [120, 310, 742, 742, 742, 880, 950]
print(locate_shipwreck_span(expedition_depths, 742))
# Kết quả: {'found': True, 'mode': 'binary', 'span': [2, 4], 'count': 3, 'pings': 6}
```

**3. Dữ liệu JSON báo cáo đầu ra hiển thị trên Dashboard Z4 (`z4_expedition_report.json`):**

```json
{
  "expeditionId": "R2-Z4-E01-ABYSSOS",
  "targetDepthMeters": 742,
  "sensorArraySize": 1000000,
  "shipwreckResult": {
    "found": true,
    "mode": "binary",
    "span": [614200, 614217],
    "count": 18,
    "pings": 40
  },
  "complexityComparison": {
    "linearWorstCasePings": 1000000,
    "binaryTwoPassWorstCasePings": 40,
    "energySavedPercent": 99.996
  }
}
```

##### (d) Hệ thống phản hồi tức thì ra sao?

* Khi chạy `locate_shipwreck_span` với `assume_sorted=True` trên mảng `1.000.000` phần tử, Dashboard hiển thị đồng thời:
  * **Kiểm tra độ phức tạp thực nghiệm:** Nếu người học tìm biên trái bằng Binary Search rồi dùng vòng `while` quét tuyến tính sang phải để tìm biên phải (khi thân tàu dài `500.000` phao giống nhau), bộ test stress *All-Equal Shipwreck* lập tức cảnh báo: *"Tìm biên phải bằng quét từng bước bị suy biến thành `O(n)` khi tàu đắm trải dài! Hãy dùng lần tìm kiếm nhị phân thứ hai để giữ trọn `O(log n)`."*
  * **Huy hiệu Độ sâu 6.800m:** Xóa tan hoàn toàn lớp **Hải Đồ Sương Mù Đo Sâu** của trạm `R2-Z1..Z4` trên bản đồ đại dương 2D.

---

### 4. Kịch bản Xử lý Khi Người Học Vấp Lỗi (Zero-Penalty Scaffolding)

> **Cơ chế kích hoạt:** `Phao Ghép Khối Thích Ứng & Trợ Lý Lặn Socratic (Adaptive Parsons-as-Help & Socratic Dive Companion)`  
> **Triết lý vận hành:** **Zero-Penalty Scaffolding** — không trừ điểm, không giảm xếp hạng, không chặn tiến trình; lỗi sai được xem là *dữ liệu chẩn đoán vàng* để điều chỉnh mức hỗ trợ.

#### 4.1. Lỗi điển hình của người mới: Sai điều kiện dừng (`while low < high:`)

Ở Tầng Z3, người học tự viết lại hàm tìm kiếm nhị phân nhưng mắc lỗi kinh điển: khởi tạo khoảng đóng `high = len(depths) - 1`, song lại viết điều kiện dừng `while low < high:` (thiếu dấu `=`):

```python
# MÃ LỖI CỦA NGƯỜI HỌC (Off-by-One Termination Bug)
def binary_search_sonar(depths, target):
    low = 0
    high = len(depths) - 1
    while low < high:          # <--- LỖI: dừng sớm khi chỉ còn đúng 1 phao (low == high)
        mid = (low + high) // 2
        if depths[mid] == target:
            return mid
        elif depths[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1
```

**Bối cảnh gây hoang mang cho người học:** Khi chạy bộ test trên `depths = [120, 250, 410, 580, 742]`:
* Test tìm `120` → trả về `0` (**PASS**)
* Test tìm `410` → trả về `2` (**PASS**)
* Test tìm `580` → trả về `3` (**PASS**)
* Test tìm `999` (không có) → trả về `-1` (**PASS**)
* Test tìm **`742`** (phần tử cuối) → trả về **`-1`** (**FAIL**, kỳ vọng `4`)
* Test mảng 1 phần tử **`[742]`** → trả về **`-1`** (**FAIL**, kỳ vọng `0`)

**Tín hiệu kích hoạt tự động:** Sau 2 lần bấm chạy vẫn fail đúng nhóm lỗi `OFF_BY_ONE_TERMINATION` (4/6 pass, chỉ rớt các ca mà mục tiêu nằm lại ở phần tử cuối cùng `low == high`), thanh thông báo màu ngọc lam nhẹ nhàng trượt ra bên cạnh (không popup gây gián đoạn):

> *"Tín hiệu sonar của bạn đã bắt trúng 4/6 mục tiêu, nhưng lại để lọt mục tiêu khi vùng sáng thu nhỏ chỉ còn 1 phao duy nhất. Bạn muốn thả **🛟 Phao Ghép Khối Thích Ứng** hay trò chuyện 1 phút với **🧭 Trợ Lý Lặn Socratic**? (Không ảnh hưởng điểm số)"*

---

#### 4.2. Kích hoạt `Phao Ghép Khối Thích Ứng (Adaptive Parsons-as-Help)`

Thay vì bắt người học làm lại toàn bộ bài từ đầu, hệ thống giữ nguyên các dòng đúng của họ và chỉ chuyển phần thân vòng lặp sang **Phao Ghép Khối Thích Ứng** với **3 nấc điều chỉnh độ khó tự động** (nếu người học ghép sai, bài tự hạ độ khó một nấc; nếu ghép đúng, đưa thẳng mã nguồn sạch trở lại trình soạn thảo Pyodide):

* **Nấc 1 — Parsons Tập trung (Focused Repair):** Hiển thị 5 khối mảnh xung quanh điều kiện lặp và bước cập nhật (gồm 3 khối đúng + 2 khối nhiễu `while low < high:` và `while low <= len(depths):`).
* **Nấc 2 — Tự động Giảm Nhiễu & Ghép Cặp Đối Sánh (*Distractor Removal + Visual Pairing*):** Nếu người học tiếp tục chọn nhầm `while low < high:`, hệ thống tự loại bỏ khối nhiễu xa (`while low <= len(depths):`), đặt cặp đối sánh trực diện cạnh nhau và bật cửa sổ mini-trace trực tiếp cho mảng 1 phần tử `[742]`:

```text
+-------------------------------------------------------------------+
| 🛟 PHAO GHÉP KHỐI THÍCH ỨNG — Nấc 2 (Đã tinh giản nhiễu)           |
+-------------------------------------------------------------------+
| Chọn 1 trong 2 mảnh ghép cho dòng 4 để kiểm thử trên depths=[742]:|
|                                                                   |
|   (A) [ while low < high:  ]  --> low=0, high=0 => 0 < 0 là False |
|   (B) [ while low <= high: ]  --> low=0, high=0 => 0 <= 0 là True |
|                                                                   |
| [Khối đã khóa đúng]  mid = (low + high) // 2                      |
| [Khối đã khóa đúng]  if depths[mid] == target: return mid         |
+-------------------------------------------------------------------+
```

* **Nấc 3 — Khóa Khung Khuyết Một Toán Tử (*Faded Slot*):** Nếu vẫn lúng túng, hệ thống khóa toàn bộ cấu trúc và chỉ để trống ô toán tử `while low [___] high:` kèm nút bấm chạy thử 1 bước trực tiếp từng lựa chọn (`<`, `<=`, `!=`). Khi người học hoàn tất, nút **"Đưa về Phòng Lặn Pyodide & Chạy lại 6/6 Test"** giúp họ tự mình kiểm chứng toàn bộ đèn test chuyển xanh.

---

#### 4.3. Đối thoại mẫu với `Trợ Lý Lặn Socratic (Socratic Dive Companion)`

> **Quy tắc nghiêm ngặt của Trợ Lý Lặn Socratic:** Đọc trực tiếp mã và dấu vết chạy (*execution trace*) thực tế của người học; **tuyệt đối không tiết lộ đáp án `while low <= high:`**; chỉ đặt câu hỏi ngắn, định hướng quan sát tại đúng thời điểm xảy ra sự cố.

* **Người học:** *"Ủa sao code mình tìm 120, 410, 580 trong `[120, 250, 410, 580, 742]` đều ra đúng, mà tìm `742` lại trả về `-1` vậy? Rõ ràng `742` nằm ngay trong mảng mà!"*

* **🧭 Trợ Lý Lặn Socratic (Lượt 1 — Neo vào dữ liệu chạy thực tế):**
  *"Mình vừa tua lại nhật ký sonar ca tìm `742` giúp bạn này:*
  - *Sau vòng 1 (`mid = 2`, thấy `410 < 742`), khoảng quét thu về `low = 3, high = 4`.*
  - *Sau vòng 2 (`mid = 3`, thấy `580 < 742`), khoảng quét cập nhật thành `low = 4, high = 4`.*
  *Theo bạn, ngay tại khoảnh khắc `low = 4` và `high = 4`, phao số `#4` (`742`) đã từng được máy sonar bắn xung kiểm tra lần nào chưa?"*

* **Người học:** *"À chưa! Vòng 1 bắn phao 2, vòng 2 bắn phao 3. Phao 4 chưa hề được kiểm tra. Thế sao vòng lặp lại không chạy vòng thứ 3?"*

* **🧭 Trợ Lý Lặn Socratic (Lượt 2 — Soi thẳng vào điều kiện dừng):**
  *"Câu hỏi cực kỳ sắc bén! Bạn thử thay trực tiếp cặp giá trị `low = 4` và `high = 4` vào điều kiện ở dòng 4 trong code của bạn xem biểu thức đó cho ra `True` hay `False` nhé?"*

* **Người học:** *"Dòng 4 mình viết `while low < high:`... thay vào thành `4 < 4` là `False` mất rồi! Ồ, nên cứ khi nào vùng tìm kiếm chỉ còn đúng 1 phao là nó bỏ chạy luôn mà không kiểm tra phao cuối cùng đó!"*

* **🧭 Trợ Lý Lặn Socratic (Lượt 3 — Khái quát hóa sang biên `depths = [742]` & tự sửa):**
  *"Chính xác tuyệt đối! Đó cũng là lý do ca kiểm thử mảng chỉ có 1 phao `[742]` bị trả về `-1` ngay từ đầu vì `low = 0, high = 0`. Vậy bạn cần điều chỉnh phép so sánh ở dòng 4 như thế nào để vòng lặp vẫn chạy thêm một lượt khi `low` bằng `high`, và chỉ dừng khi hai biên thực sự vượt chéo qua nhau (`low > high`)?"*

* **Người học:** *"Mình đổi thành `while low <= high:`! Để mình bấm chạy lại trên Pyodide xem sao."* *(→ Chạy lại: `6/6` test xanh, người học tự làm chủ kiến thức).*

---

### 5. Điểm Gãy Ẩn dụ & Chuyển sang Notional Machine (Misconception Guardrail)

> **Bước truy vấn:** `Bước 5 — Soi Chiếu Điểm Gãy & Chuyển Sang Notional Machine (Metaphor Breakpoint & Notional Machine Reveal)`  
> **Nút thực hiện:** `◆ Trạm Tín Hiệu Khái Niệm (Briefing)` *(Độ sâu 5.200m — ngay cửa ngõ Tầng Đáy Sâu Z4)*

> ### ⚠️ HỘP ĐIỂM GÃY ẨN DỤ (METAPHOR BREAKPOINT): KHI SONAR ĐẠI DƯƠNG KHÔNG CÒN GIỐNG BINARY SEARCH
>
> Ẩn dụ *"Quét Sonar tìm tàu đắm"* giúp bạn hình dung trực giác chia đôi ở Tầng Mặt Trời, nhưng nếu mang nguyên xi trực giác vật lý xuống máy tính, bạn sẽ mắc **4 ngộ nhận nghiêm trọng**:
>
> 1. **Không gian vật lý liên tục vs. Dãy rời rạc có thứ tự đơn điệu (Điểm gãy quan trọng nhất):**
>    - *Ngoài đại dương:* Sóng sonar lan truyền trong môi trường nước 3D liên tục; tiếng vọng phản xạ phụ thuộc hình học không gian, hoàn toàn **không đòi hỏi** tàu đắm hay đá ngầm phải "xếp hàng từ nhỏ đến lớn".
>    - *Trong Binary Search:* Thuật toán **bất lực hoàn toàn** trên dữ liệu không có thứ tự. Phép kiểm tra `depths[mid] < target` chỉ hợp lệ để loại bỏ nửa trái nhờ **tính chất bắc cầu của thứ tự toàn phần** (*monotonicity*): mọi phần tử bên trái `mid` đều $\le$ `depths[mid]` $<$ `target`. Chỉ cần 1 phần tử bị xếp sai chỗ, thuật toán có thể ném đúng đáp án vào vùng bị loại mà không hề báo lỗi!
> 2. **Thời gian truyền sóng vật lý vs. Truy cập ngẫu nhiên `O(1)` (Random Access):**
>    - *Ngoài đại dương:* Phao càng xa thì sóng âm đi và về càng lâu (~1.500 m/s trong nước biển).
>    - *Trong máy tính:* `depths[mid]` đạt `O(1)` **chỉ khi** dữ liệu nằm trên **mảng liên tiếp trong RAM** (như `array` / Python `list` tính thẳng địa chỉ `base + mid * slot_size`). Nếu dữ liệu lưu trên **Danh sách liên kết (Linked List)**, chỉ riêng việc đi tới phao giữa `mid` đã tốn `O(n)` bước duyệt, phá hủy hoàn toàn tốc độ `O(log n)`!
> 3. **Phủ sương mù loại bỏ vs. Không cắt hay sao chép dữ liệu trong bộ nhớ:**
>    - *Trên mô phỏng Z1:* Vùng biển bị phủ sương mù tạo cảm giác ta đang "cắt đôi mảng" (`depths[mid+1:]`).
>    - *Trong thực tế thực thi:* Nếu bạn viết đệ quy hay vòng lặp bằng phép cắt lát `depths = depths[mid+1:]` trong Python, mỗi lần cắt lại **sao chép một mảng mới** tốn `O(n)` thời gian & bộ nhớ — tổng độ phức tạp bị tụt từ `O(log n)` xuống thành `O(n)`! Binary Search chuẩn **không hề chạm hay sửa mảng gốc**, nó chỉ cập nhật đúng **2 biến số nguyên `low` và `high`** với bộ nhớ phụ `O(1)`.
> 4. **Độ sâu thực liên tục vs. Số học nguyên rời rạc (Integer Truncation & Overflow):**
>    - Phép chia đôi nguyên `//` luôn làm tròn xuống (*floor*), tạo sự bất đối xứng giữa biên trái và biên phải (gốc rễ của lỗi vòng lặp vô hạn khi viết `low = mid` lúc `high == low + 1`), đồng thời ở ngôn ngữ kiểu số nguyên kích thước cố định (C/C++/Java) phép cộng `low + high` có thể tràn bit dấu thành số âm.

#### Lột vỏ Ẩn dụ → Chuyển sang Notional Machine Lõi (*Notional Machine Reveal*)

Ở độ sâu `5.200m`, giao diện từ từ làm mờ hình tàu đắm và phao biển, thay thế bằng **Sơ đồ Notional Machine (Máy Khái niệm)** của Python VM thực thi Binary Search:

```text
+-------------------------------+       +-----------------------------------------------+
| STACK FRAME: binary_search    |       | HEAP MEMORY (Mảng liên tiếp · O(1) indexing)  |
+-------------------------------+       | Địa chỉ gốc: 0x7F10                           |
| depths  ──────────────────────┼──────>| idx:  [0]   [1]   [2]   [3]   [4]   [5]   [6] |
| target  = 630                 |       | val:  120   185   240   310   425   510   630 |
| low     = 5   (int, O(1) mem) |       |                                ^     ^     ^  |
| high    = 6   (int, O(1) mem) |       |                              low   mid  high  |
| mid     = 5   (int, O(1) mem) |       |  [0..4]: KHÔNG bị xóa, chỉ nằm ngoài [low,hi] |
+-------------------------------+       +-----------------------------------------------+
```

**Hai định luật toán học lõi của Notional Machine (Thay cho trực giác mờ):**

1. **Bất biến Vòng lặp (*Loop Invariant* — Chứng minh Tính Đúng đắn):**
   > Tại thời điểm bắt đầu mỗi lần lặp của `while low <= high:`, **nếu `target` tồn tại trong `depths`, thì chỉ số của nó chắc chắn nằm trong đoạn đóng `[low, high]`**.
   - *Khởi tạo:* `[0, n-1]` chứa toàn bộ mảng → Đúng.
   - *Bảo toàn:* Nếu `depths[mid] < target`, do mảng tăng dần nên mọi phần tử ở `[low..mid]` đều `< target` → thu về `[mid+1, high]` vẫn bảo toàn bất biến. Tương tự với trường hợp `> target`.
   - *Kết thúc:* Khi vòng lặp dừng vì `low > high`, đoạn `[low, high]` rỗng → kết luận `target` chắc chắn không tồn tại (`-1`).
2. **Hàm Biến thiên Giảm ngặt (*Termination Variant* — Chứng minh Tính Dừng & Độ phức tạp):**
   > Đặt kích thước vùng tìm kiếm là $V = \text{high} - \text{low} + 1$. Sau mỗi vòng lặp không trả về ngay, kích thước mới $V' \le \lfloor V / 2 \rfloor < V$ (giảm ngặt ít nhất một nửa nhờ bước nhảy `mid + 1` hoặc `mid - 1`). Vì $V$ là số nguyên không âm, vòng lặp **chắc chắn dừng** sau tối đa $\lfloor \log_2 n \rfloor + 1$ bước.

---

### 6. Tự kiểm chứng (Self-Verification Buoy), Thẻ Nhật ký Lặn (Dive Log) & Hải lưu Kế tiếp

> **Bước truy vấn:** `Bước 6 — Ghi Nhật Ký Lặn & Neo Phao Ôn Tập (Dive Log Reflection & Active Recall Buoy)`  
> **Loại nút:** `▲ Phao Tự Kiểm Chứng (Self-Check Buoy)`

#### 6.1. `▲ Phao Tự Kiểm Chứng (Self-Check Buoy)` — 4 Trạm Kiểm tra Đa tầng

1. **[Tầng Z1 — Trực giác Chia để trị]:** Một cơ sở dữ liệu hải dương học có `4.000.000` bản ghi đã sắp xếp theo mã tọa độ. Khi ta **tăng gấp đôi** số bản ghi lên `8.000.000`, số bước so sánh xấu nhất của Binary Search thay đổi như thế nào?
   - *Đáp án chuẩn:* Chỉ tăng thêm **đúng 1 bước** (từ 22 lên 23 bước), vì 1 bước đầu tiên chia `8.000.000` về ngay `4.000.000`!
2. **[Tầng Z2 — Đọc & Dò vết mã]:** Cho `depths = [10, 20, 30, 40, 50]` và `target = 25`. Khi thoát vòng lặp `while low <= high:`, giá trị cuối cùng của `(low, high)` là bao nhiêu?
   - *Đáp án chuẩn:* `low = 2, high = 1` *(dò vết: `[0,4] mid=2(30>25) → [0,1] mid=0(10<25) → [1,1] mid=1(20<25) → low=2, high=1`)*. Nhận xét thêm: `low = 2` chính là vị trí cần chèn `25` để mảng giữ nguyên thứ tự!
3. **[Tầng Z3 — Chẩn đoán lỗi thực thi]:** Một lập trình viên viết biến thể tìm kiếm nhị phân bằng slicing đệ quy: `binary_search(depths[mid+1:], target)`. Kết quả trả về tìm đúng hay sai, và độ phức tạp thời gian thực tế có còn là `O(log n)` không?
   - *Đáp án chuẩn:* Độ phức tạp **không còn là `O(log n)`** mà bị suy biến thành **`O(n)`** do tổng chi phí sao chép mảng $n/2 + n/4 + n/8 + \dots = O(n)$ (đồng thời chỉ số trả về từ mảng con sẽ bị lệch so với mảng gốc nếu không cộng bù `mid + 1`).
4. **[Tầng Z4 — Phân tích Đánh đổi Biên]:** Bạn nhận được một mảng `500.000` mẫu đo nhiệt độ biển **chưa sắp xếp** và chỉ cần tìm xem giá trị `4.2°C` có xuất hiện hay không **đúng 1 lần duy nhất**. Bạn chọn *(A) Chạy Linear Search ngay* hay *(B) Sắp xếp `O(n log n)` rồi chạy Binary Search `O(log n)`*? Giải thích.
   - *Đáp án chuẩn:* Chọn **(A) Linear Search** (`O(n)`), vì chi phí sắp xếp `O(n log n)` đắt hơn nhiều lần so với 1 lượt quét tuyến tính. Phương án (B) chỉ có lãi khi cần thực hiện **nhiều truy vấn tìm kiếm lặp lại** trên cùng tập dữ liệu tĩnh.

---

#### 6.2. Thẻ Nhật ký Lặn (*Dive Log Reflection*) & Chuỗi Phao Ôn tập Ngắt quãng (*Spaced Repetition Active Recall*)

**Mẫu Thẻ Nhật ký Lặn (Người học ghi 3 dòng ngắn để đóng dấu hành trình trên `Vệt Hải Trình`):**
* *Tóm tắt bằng lời của tôi:* "Điều kiện tiên quyết để dùng tìm kiếm nhị phân là ..., và lý do nó đạt `O(log n)` là ..."
* *Cái bẫy tôi từng vấp (hoặc suýt vấp):* `[ ] Điều kiện dừng < vs <=` · `[ ] Phép chia / vs //` · `[ ] Quên cập nhật mid ± 1` · `[ ] Dữ liệu trùng lặp / chưa sắp xếp`
* *Một bài toán trong đời sống hoặc dự án tôi có thể áp dụng chia đôi:* *(VD: tìm trang từ điển, tìm bản commit gây lỗi bằng `git bisect`, dò dòng code gây lỗi bằng cách comment một nửa...)*

**Lịch trình Phao Ôn Tập chống `Sương Mù Phù Sa (Memory Decay Haze)`:**
Khi không ôn tập, lớp **Sương Mù Phù Sa** sẽ lắng dần trên trạm `R2-Z1..Z4` trên hải đồ 2D; hoàn thành mỗi Phao Ôn Tập nhanh (2–3 phút) sẽ làm sáng trong trở lại vùng biển này:

| Mốc ôn tập | Mục tiêu củng cố trí nhớ | Nhiệm vụ Active Recall cụ thể |
| :--- | :--- | :--- |
| **+1 ngày** *(Neo cơ chế lõi)* | Củng cố điều kiện dừng, bước nhảy `mid ± 1` và thao tác chia nguyên `//`. | **Thử thách 90 giây (Không nhìn lại bài):** Dò vết nhanh bằng tay mảng 7 phần tử `[5, 12, 19, 26, 33, 41, 58]` tìm `58` và `20`; chọn ra lỗi trong đoạn mã ẩn giấu lỗi `low = mid` (gây vòng lặp vô hạn). |
| **+3 ngày** *(Chống ngộ nhận & Chuyển giao)* | Kiểm tra hiểu biết thực chất thay vì học thuộc lòng khuôn mẫu. | **Thử thách Đảo ngược Đơn điệu:** Dữ liệu phao sonar lần này được sắp xếp **giảm dần** (từ rãnh sâu vào bờ: `[980, 810, 640, 420, 190]`). Hãy sửa đúng 1 dòng trong hàm Binary Search trên Pyodide để tìm kiếm chính xác, đồng thời giải thích vì sao dùng `depths[mid+1:]` lại làm mất `O(log n)`. |
| **+7 ngày** *(Tổng hợp sâu & Mở rộng)* | Chuyển giao tư duy Chia để trị sang không gian nghiệm trừu tượng (*Binary Search on Answer*). | **Bài toán Mở rộng Không gian Nghiệm:** Vỏ tàu lặn chịu áp suất tối đa $P$ (số nguyên trong `[1..10.000]`). Có sẵn hàm `can_survive(P)` trả về `True` nếu chịu được và `False` nếu nứt (đơn điệu: `True, True, ..., True, False, False`). Không có mảng lưu sẵn — hãy dùng Binary Search tìm ngưỡng áp suất tối đa $P^*$ trong không quá `14` lần gọi `can_survive`! |
| **+21 ngày** *(Chuyển giao xa xuyên vùng)* | Củng cố Notional Machine & khả năng áp dụng sang ngữ cảnh mới không giàn giáo. | **Far-Transfer Xuyên Vùng (`R2 → R4/R5`):** Cho nhật ký `200.000` mốc thời gian đo độ trễ cáp quang (hoặc tập mẫu cảm biến đã sắp theo độ sâu): tự viết không dùng Parsons hàm tìm khoảng chỉ số nằm trong đoạn `[a, b]` bằng 2 lần Binary Search và giải thích điều kiện dừng bằng Bất biến Vòng lặp (*Loop Invariant*). |

---

#### 6.3. `Hải Lưu Gợi Ý Mềm (Soft Currents & Recommended Routes)` — Đa nhánh Phi tuyến tính

Trên **Vệt Hải Trình & La Bàn Toàn Cảnh (Dive Trail Breadcrumb & Overview Mini-Map)**, 4 luồng hải lưu phát sáng nhẹ mở ra nhiều hướng đi tự do để người học tự chọn hành trình kế tiếp tùy theo tò mò cá nhân:

```text
                       [Bạn đang ở đây: R2-Z1..Z4 Quét Sonar Binary Search]
                                       /       |        |        \
             +------------------------+        |        |         +------------------------+
             v                                 v        v                                  v
  [Nhánh A · Cùng vùng R2]        [Nhánh B · Sang R3]  [Nhánh C · Sang R1]      [Nhánh D · Sang R4/R5]
  Thuật toán Sắp xếp              Mảng vs Linked List  Biểu diễn Nhị phân &     Gỡ lỗi Git Bisect (R4)
  (Merge Sort · O(n log n))       & Cây BST (Memory)   Tràn số nguyên 32-bit    hoặc Cây Quyết Định (R5)
```

1. **Hải lưu A — Đào sâu cùng vùng `R2 — Eo Biển Dòng Chảy (Current Strait): Thuật toán & Luồng Điều khiển Lập trình`:**
   - *Trạm đích:* **Sắp xếp Phân đôi (Merge Sort & Quick Sort)** — *"Binary Search đòi hỏi mảng đã sắp xếp: vậy làm thế nào dùng chính tư duy Chia để trị để sắp xếp 1.000 phao hỗn loạn trong `O(n log n)`?"*
2. **Hải lưu B — Rẽ nhánh sang `R3 — Rạn San Hô Lưu Trữ (Memory Reef): Cấu trúc Dữ liệu & Trạng thái Bộ nhớ`:**
   - *Trạm đích:* **Mảng Liên tiếp vs. Danh sách Liên kết & Cây Tìm Kiếm Nhị Phân (BST)** — *"Nếu phao mới liên tục được thả thêm giữa biển (chèn phần tử tốn `O(n)` trên mảng), cấu trúc dữ liệu dạng cây nào giúp vừa tìm nhanh `O(log n)` vừa chèn linh hoạt?"*
3. **Hải lưu C — Rẽ nhánh sang `R1 — Vịnh Tín Hiệu (Signal Bay): Biểu diễn Thông tin & Tư duy Số`:**
   - *Trạm đích:* **Số nguyên Bù hai (Two's Complement) & Phép dịch bit** — *"Giải mã tận gốc vì sao `(low + high)` ở Tầng Z4 lại lật thành số âm `-397.483.648`, và cách phép dịch bit không dấu `(low + high) >>> 1` hoạt động ở tầng phần cứng."*
4. **Hải lưu D — Rẽ nhánh ứng dụng liên vùng sang `R4 — Hành Lang Cáp Ngầm (Abyssal Cable Trench)` hoặc `R5 — Vùng Biển Sinh Thái Dữ Liệu (Pelagic Data Gyre)`:**
   - *Sang R4:* **Định vị Điểm Đứt Cáp & Gỡ lỗi `git bisect`** — Áp dụng Binary Search trên lịch sử truyền tin / commit mạng để khoanh vùng sự cố giữa 1.000 mốc thời gian chỉ sau 10 lần kiểm thử.
   - *Sang R5:* **Nhập môn Cây Quyết Định (Decision Trees)** — Mở rộng ý tưởng đặt câu hỏi chia đôi 1 chiều sang phân chia dữ liệu sinh thái đại dương đa chiều trong Trí tuệ Nhân tạo.