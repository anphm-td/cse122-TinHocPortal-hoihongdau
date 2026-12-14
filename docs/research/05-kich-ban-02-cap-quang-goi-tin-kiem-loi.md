# Kịch bản 2: Mạng Máy tính, Gói tin & Kiểm lỗi Truyền tin — Hành Lang Cáp Quang Đáy Biển & Tín Hiệu Qua Vực Tối (Packet Switching, Routing & Error Detection/Parity)

> **Kiến trúc sư phạm:** `DEEP-CS — Phương pháp Hải Trình Đại Dương Mở (Depth-Encoded Exploratory Pedagogy for Computer Science)`  
> **Tuyến Lặn Mẫu Dọc:** `R4-Z1` → `R4-Z4` (Nút con `R4-Z1-B01`, `R4-Z1-S01`, `R4-Z2-L01`, `R4-Z3-L02`, `R4-Z4-B02`, `R4-Z4-E01`, `R4-Z4-C01`) thuộc vùng biển **R4 — Hành Lang Cáp Ngầm (Abyssal Cable Trench): Mạng Máy tính, Web & An toàn Truyền tin** *(nối tiếp cầu nối mềm về bit chẵn lẻ 1 chiều từ `R1-Z2`)*

---

### 1. Hồ sơ Trạm Lặn (Metadata)

| Thuộc tính | Thông số thiết kế |
| :--- | :--- |
| **Vùng biển chính** | **R4 — Hành Lang Cáp Ngầm (Abyssal Cable Trench): Mạng Máy tính, Web & An toàn Truyền tin** |
| **Tọa độ trên Hải đồ** | Cột vùng `R4`, trục độ sâu từ `50m` → `8.500m` trên **Hệ Tọa Độ Hải Dương 2 Chiều & Thước Đo Độ Sâu (2D Bathymetric Coordinate Grid & Depth Ticker)** |
| **Các tầng độ sâu đi qua** | • **Z1 — Tầng Mặt Trời (Sunlight Zone · 0–200m): Trực quan hóa & Tư duy Unplugged** *(50m–180m)*<br>• **Z2 — Tầng Chạng Vạng (Twilight Zone · 200–1.000m): Đọc, Dự đoán, Dò vết & Ghép khối (PRIMM P–R–I + Parsons)** *(350m–900m)*<br>• **Z3 — Tầng Vực Tối (Midnight Zone · 1.000–4.000m): Biến đổi & Lập trình Trực tiếp (PRIMM Modify–Make + Pyodide WebAssembly)** *(1.500m–3.600m)*<br>• **Z4 — Tầng Đáy Sâu / Rãnh Đại Dương (Abyssal & Hadal Trench · 4.000–11.000m): Notional Machine Lõi, Phân tích Biên Giới Hạn & Dự án Thám hiểm Tích hợp** *(4.800m–8.500m)* |
| **Đối tượng & Thời lượng dự kiến** | • **Đối tượng:** Sinh viên đại học nhập môn (CS0/CS1) và người mới chuyển ngành (career-switchers) tự học Tin học & Lập trình cơ bản trên web *(cũng phù hợp mở rộng cho học sinh THPT định hướng Khoa học Máy tính)*.<br>• **Thời lượng linh hoạt:** Tổng ~90–120 phút nếu đi trọn 4 tầng (`Z1`: 20 phút · `Z2`: 25 phút · `Z3`: 35 phút · `Z4`: 30 phút). Người học có thể dừng ở bất kỳ tầng nào hoặc lặn thẳng xuống `Z2`/`Z3` theo kết quả tự chẩn đoán. |
| **Chốt Ràng buộc Mở khóa (`DEEP-CS v2.0` DAG)** | • **`R4-Z1`** yêu cầu chốt cứng: **`R1-Z1`** *(biểu diễn bit `0/1`)*; gợi ý mềm `R1-Z2`.<br>• **`R4-Z2`** yêu cầu chốt cứng: **`R4-Z1`** + **`R3-Z2`** *(cấu trúc `list`/`dict` & vòng lặp)* → mở khóa **`R4-Z3`** → mở khóa **`R4-Z4`**.<br>• **Tự tạo Lộ trình & Miễn trừ Công bằng:** Chọn đích `R4-Z4` tự động sinh lộ trình tối thiểu 9 trạm; người đã có nền Python/bit có thể vượt **Kiểm tra Miễn trừ Sonar 3 phút ($\ge 80\%$)** để mở thẳng `R4-Z2`/`R4-Z3` mà vẫn giữ nguyên dấu vết trên *Vệt Hải Trình* (chi tiết tại [08-rang-buoc-lo-trinh-va-phan-tich-do-phuc-tap.md](./08-rang-buoc-lo-trinh-va-phan-tich-do-phuc-tap.md)). |
| **Các loại nút (*Glyphs*) xuất hiện** | • `◆ Trạm Tín Hiệu Khái Niệm (Briefing)` — Mã `R4-Z1-B01`, `R4-Z4-B02` *(Tóm lược ngữ cảnh, Khai mở & Soi chiếu Notional Machine)*<br>• `◎ Trạm Mô Phỏng Bề Mặt (Unplugged Sim)` — Mã `R4-Z1-S01` *(Mô phỏng lưới Parity 2D & Đứt cáp chia gói)*<br>• `● Phòng Lặn Mã Nguồn (PRIMM Lab)` — Mã `R4-Z2-L01` *(P–R–I & Dò vết)*, `R4-Z3-L02` *(Modify–Make trên Pyodide WebAssembly)*<br>• `⬡ Hải Trình Thám Hiểm (Expedition Project)` — Mã `R4-Z4-E01` *(Điều phối giao thức TCP/UDP & Phân tích biên vật lý cáp quang biển)*<br>• `▲ Phao Tự Kiểm Chứng (Self-Check Buoy)` — Mã `R4-Z4-C01` *(Kiểm chứng thực chiến & Neo phao ôn tập)* |

#### Mục tiêu năng lực theo Schulte's Block Model

| Chiều \ Mức độ cấu trúc | **Atoms** *(Phần tử đơn lẻ)* | **Blocks** *(Khối chức năng)* | **Relations** *(Quan hệ giữa các khối)* | **Macro Structure** *(Kiến trúc toàn cục)* |
| :--- | :--- | :--- | :--- | :--- |
| **Text Surface** *(Bề mặt ký hiệu & cú pháp)* | Nhận diện các trường trong cấu trúc gói tin (`seq`, `total`, `payload`, `parity`, `checksum`) và phép toán bit `^` (XOR), `% 256`. | Đọc hiểu khối hàm tách chuỗi thành mảnh (`packetize`), tính bit chẵn lẻ (`calc_even_parity`) và tổng kiểm tra (`calc_checksum`). | Nhận biết quan hệ dữ liệu truyền từ `packetize()` → `simulate_abyssal_channel()` → `reassemble_stream()` qua `list[dict]`. | Đọc kiến trúc mô phỏng hoàn chỉnh gồm 2 đầu cuối (ROV gửi – Trạm bờ nhận) và kênh truyền bất tin cậy ở giữa. |
| **Program Execution** *(Vận hành & Trạng thái chạy)* | Dò vết sự thay đổi của 1 bit khi áp dụng XOR và tác động lên tổng số bit `1` cũng như giá trị `checksum`. | Theo dõi sự hình thành từ điển bộ đệm `valid_buffer[seq]` khi các gói tin đến sai thứ tự, lặp lại hoặc bị nhiễu. | Giải thích tại sao bản sao bị hỏng đến trước bản sạch của cùng `seq` không được làm nhiễm bộ đệm và cách sinh danh sách `ACK`/`NACK`. | Vận hành mô hình trạng thái (state machine) của TCP (bắt tay 3 bước, RTT, truyền lại) so với UDP (0-RTT, không đảm bảo toàn vẹn) trên đường truyền có độ trễ vật lý. |
| **Function / Purpose** *(Mục đích & Ý nghĩa miền vấn đề)* | Lý giải vai trò của số thứ tự `seq` và bit kiểm lỗi khi đường truyền vật lý không đáng tin cậy. | Hiểu mục đích của cơ chế chuyển mạch gói (packet switching) giúp dữ liệu vượt qua đoạn cáp quang biển bị đứt. | Phân tích đánh đổi (trade-off) giữa độ tin cậy, độ trễ và băng thông khi chọn cơ chế kiểm lỗi (Parity vs Checksum vs CRC) hoặc giao thức (TCP vs UDP). | Thiết kế chính sách truyền tin lai cho nhiệm vụ thám hiểm ROV đa luồng (telemetry thời gian thực, video sonar, tệp khoa học) trong giới hạn vật lý tốc độ ánh sáng trong sợi quang. |

---

### 2. Câu hỏi Truy vấn Mở đầu (Inquiry Hook) & Ẩn dụ Đại dương Lõi

> **Vòng lặp truy vấn DEEP-CS:** **Bước 1 — Đánh Thức Tò Mò & Phát Xung Sonar (Hook & Sonar Ping)** · Nút `◆ Trạm Tín Hiệu Khái Niệm (Briefing)` (`R4-Z1-B01` · Độ sâu `50m`)

#### Tình huống mở màn & Câu hỏi Truy vấn

> *"Tàu lặn tự hành **ROV Hải Long-04** đang hoạt động tại rãnh sâu 4.200m thuộc Hành Lang Cáp Ngầm và vừa ghi lại được bức ảnh sonar hiếm hoi của một loài sinh vật phát quang mới. Đúng 20 mili-giây sau khi tàu bắt đầu truyền ảnh về **Trạm Bờ Đà Nẵng (DN-HUB)**, mỏ neo của một tàu hàng cắt đứt nhánh cáp quang chính ở độ sâu 800m, đồng thời nhiễu điện từ từ bộ lặp dưới đáy biển làm đảo một vài tín hiệu ánh sáng.*
>
> ***Làm thế nào một bức ảnh vẫn có thể vượt qua tuyến cáp biển đang đứt gãy, đến đúng nguyên vẹn từng điểm ảnh, và làm sao Trạm Bờ biết được chính xác mảnh nào đã bị nhiễu dù không hề thấy bản gốc?***"

#### Phát xung tự chẩn đoán mềm — `Sonar Ping — Tự Chẩn Đoán Mềm Không Khóa Cứng (Non-Blocking Sonar Ping)`

Trước khi lặn, giao diện phát ra một vòng tròn sonar dịu mắt với **3 câu hỏi trắc nghiệm chớp nhoáng (0 điểm, không khóa bất kỳ nút nào, có nút "Bỏ qua & Tự chọn độ sâu")**:

1. **Xung 1 (Tư duy mạng):** *"Khi một đoạn cáp quang biển quốc tế bị đứt, tại sao Internet của bạn vẫn vào được trang web nhưng chậm hơn thay vì mất trắng hoàn toàn?"*
   - A. Các gói dữ liệu được cắt nhỏ và tự động đổi sang các nhánh cáp dự phòng khác.
   - B. Tín hiệu truyền qua vệ tinh tự động thay thế 100% cáp biển.
   - C. Tôi chưa rõ — hãy cho tôi tự thử nghiệm ở bề mặt!
2. **Xung 2 (Tư duy kiểm lỗi):** *"Nếu bạn nhận chuỗi bit `1011` kèm quy ước tổng số bit `1` phải là số chẵn, bạn biết ngay điều gì?"*
   - A. Có ít nhất 1 bit đã bị sai lệch trong lúc truyền.
   - B. Chuỗi này chắc chắn đúng vì bắt đầu bằng `1`.
   - C. Tôi chưa gặp quy tắc này bao giờ.
3. **Xung 3 (Kỹ năng Python):** *"Bạn thấy thoải mái nhất khi nào?"*
   - A. Muốn mô phỏng trực quan bằng thao tác chuột trước (`Gợi ý xuất phát: Z1 · 50m`).
   - B. Đã quen đọc Python cơ bản, muốn nhảy vào dò vết mã ngay (`Gợi ý xuất phát: Z2 · 350m`).
   - C. Đã vững `dict`/`list` Python, muốn thử thách viết bộ thu gói tin trên Pyodide (`Gợi ý xuất phát: Z3 · 1.500m`).

> **Hành vi thích ứng:** Dựa trên 3 câu trả lời, **Hải Lưu Gợi Ý Mềm (Soft Currents & Recommended Routes)** thắp sáng một luồng dòng chảy màu xanh lơ dẫn đến độ sâu phù hợp nhất, nhưng toàn bộ các nút từ `Z1` đến `Z4` trên **Hệ Tọa Độ Hải Dương 2 Chiều & Thước Đo Độ Sâu (2D Bathymetric Coordinate Grid & Depth Ticker)** vẫn mở tự do cho người học tự quyết định.

#### Ẩn dụ Đại dương Lõi *(kèm cam kết soi chiếu ở Bước 5)*

| Thế giới Hành Lang Cáp Ngầm (Ẩn dụ khởi đầu) | Khái niệm Khoa học Máy tính tương ứng | Ghi chú ranh giới (Sẽ bẻ gãy ở Bước 5) |
| :--- | :--- | :--- |
| **Bức ảnh thám hiểm cắt thành từng bưu kiện áp suất có số hiệu** | Chia gói tin (**Packetization**) & Số thứ tự (**Sequence Number**) | Gói tin thực tế có tiêu đề nhiều tầng (Ethernet / IP / TCP), không chỉ 1 nhãn duy nhất. |
| **Mạng lưới các trạm chuyển tiếp đáy biển nối nhiều nhánh cáp** | Bộ định tuyến (**Router**) & Chuyển mạch gói (**Packet Switching**) | Đường đi không cố định như ống nước; mỗi gói có thể rẽ tuyến độc lập từng chặng (*hop-by-hop*). |
| **Con dấu cân bằng chẵn-lẻ trên từng thùng hàng** | Bit kiểm tra chẵn lẻ (**Parity Bit**) & Tổng kiểm tra (**Checksum**) | Con dấu chẵn-lẻ 1 chiều bị "mù" nếu đúng 2 bit cùng đảo; mạng thực dùng **CRC**. |
| **Xung laser chạy trong lõi sợi thủy tinh dưới đại dương** | Độ trễ lan truyền (**Propagation Delay**) & Giới hạn vật lý tốc độ ánh sáng | Mở rộng "đường ống" (băng thông) không làm xung ánh sáng bay nhanh hơn $c/n$. |

---

### 3. Diễn tiến Tương tác Từng Chặng (Tầng 1 → Tầng 4)

Xuyên suốt cả 4 chặng, cạnh trái màn hình luôn hiển thị **Thước Đo Độ Sâu (`Depth Ticker`)** trượt mượt từ `50m` xuống `8.500m` (màu nền chuyển dần từ xanh ngọc sáng sang lam đậm và đen vực thẳm), còn góc trên phải hiển thị **Vệt Hải Trình & La Bàn Toàn Cảnh (Dive Trail Breadcrumb & Overview Mini-Map)** cho phép nhảy tới/lui giữa các trạm đã đi qua và quan sát **Hải Đồ Sương Mù Đo Sâu & Sương Mù Phù Sa (Bathymetric Fog-of-War & Memory Decay Haze)** tan dần khi từng khu vực được khám phá.

---

#### Chặng 1 — `Z1 — Tầng Mặt Trời (Sunlight Zone · 0–200m): Trực quan hóa & Tư duy Unplugged`

* **Vòng lặp truy vấn:** **Bước 2 — Khám Phá Không Cú Pháp (Unplugged Inquiry & Mental Model)**
* **Nút bản đồ:** `◎ Trạm Mô Phỏng Bề Mặt (Unplugged Sim)` (`R4-Z1-S01` · Độ sâu `120m`)

##### (a) Màn hình / Widget tương tác web hiển thị gì
Giao diện chia đôi không có bất kỳ dòng code nào:
* **Khung trái — Phòng Thí Nghiệm Lưới Sonar 5×5 (CS Unplugged 2D Even Parity):** Hiển thị ảnh sonar đen-trắng `4×4` của sinh vật phát quang (ô sáng = `1`, ô tối = `0`), bao quanh bởi viền vàng gồm **4 bit chẵn lẻ hàng** (cột phải), **4 bit chẵn lẻ cột** (hàng dưới) và **1 bit góc tổng**. Mỗi hàng và cột có đèn báo xanh *(Chẵn — OK)* hoặc đỏ *(Lẻ — Báo động nhiễu)*.
* **Khung phải — Sa Bàn Cáp Quang Đáy Biển (Interactive SVG Network Graph):** Gồm 6 nút (`ROV` → `TRAM-A`, `TRAM-B`, `TRAM-C`, `TRAM-D` → `DN-HUB`) nối nhau bằng 7 đoạn cáp có ghi độ trễ mili-giây (`ms`). Trên thanh công cụ có biểu tượng **Kéo cắt cáp / Mỏ neo** và nút **Phóng 4 gói ảnh**. Dưới cùng là **Khay Lắp Ráp Trạm Bờ** hiển thị thứ tự gói đến thực tế và hình ảnh ghép được.

##### (b) Người học làm gì
1. **Nhiệm vụ 1 (Tự phát hiện & sửa bit nhiễu không cần bản gốc):** Người học bấm nút *"Kích hoạt bão nhiễu đáy biển"* (hệ thống ẩn giấu lật 1 bit bất kỳ, ví dụ tại `(hàng 2, cột 1)`). Người học quan sát 1 đèn hàng và 1 đèn cột cùng bật đỏ, lần theo giao điểm và nhấp trực tiếp vào đúng ô nghi vấn để lật lại bit. Sau đó thử thách mở rộng: người học tự tay lật **2 bit trên cùng một hàng** và quan sát hiện tượng đèn hàng vẫn sáng xanh!
2. **Nhiệm vụ 2 (Cắt cáp ngầm & Quan sát chuyển mạch gói):** Người học bấm *"Phóng 4 gói ảnh"* (`PKT-0` → `PKT-3`). Ngay sau khi `PKT-0` vừa vượt qua đoạn cáp `C3 (TRAM-A → TRAM-C)` lúc `t = 18ms`, người học nhấp công cụ **Mỏ neo** cắt đứt `C3` tại mốc `t = 20ms`. Lúc này, `PKT-1` vốn đã được bộ định tuyến ROV đẩy qua nhánh phụ `TRAM-B` (cân bằng tải từ `t = 8ms`, tuyến dài hơn nên tới sau cùng lúc `68ms`), còn `PKT-2` và `PKT-3` khi tới `TRAM-A` lúc `22ms` và `24ms` (sau sự cố `t = 20ms`) lập tức được chuyển hướng qua tuyến dự phòng `C4 (TRAM-A → TRAM-D)`. Kết quả 4 gói cập bến `DN-HUB` theo thứ tự đảo lộn **`[0, 2, 3, 1]`** (`30ms → 60ms → 62ms → 68ms`); người học kéo-thả sắp lại theo nhãn `seq` để khôi phục bức ảnh và phát hiện `PKT-2` sáng đèn đỏ vì nhiễu 1 bit!

##### (c) Dữ liệu JSON kịch bản mô phỏng (chạy trực tiếp bởi Widget JS/Canvas)
```json
{
  "station_id": "R4-Z1-S01",
  "expedition": "ROV Hải Long-04 — Khảo sát Rãnh Biển Sâu",
  "parity_grid_4x4": {
    "description": "Ảnh sonar 4x4 (1 = phát quang, 0 = nền tối) kèm bit chẵn lẻ hàng/cột (Even Parity)",
    "data_bits": [
      [0, 1, 1, 0],
      [1, 1, 1, 1],
      [0, 1, 0, 0],
      [1, 0, 1, 1]
    ],
    "row_parity": [0, 0, 1, 1],
    "col_parity": [0, 1, 1, 0],
    "corner_parity": 0,
    "injected_single_bit_flip": {
      "row": 2,
      "col": 1,
      "original": 1,
      "corrupted": 0
    }
  },
  "submarine_network": {
    "nodes": ["ROV", "TRAM-A", "TRAM-B", "TRAM-C", "TRAM-D", "DN-HUB"],
    "cables": [
      {"id": "C1", "from": "ROV",    "to": "TRAM-A", "latency_ms": 10, "status": "UP"},
      {"id": "C2", "from": "ROV",    "to": "TRAM-B", "latency_ms": 25, "status": "UP"},
      {"id": "C3", "from": "TRAM-A", "to": "TRAM-C", "latency_ms": 8,  "status": "CUT_AT_T20MS"},
      {"id": "C4", "from": "TRAM-A", "to": "TRAM-D", "latency_ms": 18, "status": "UP"},
      {"id": "C5", "from": "TRAM-B", "to": "TRAM-D", "latency_ms": 15, "status": "UP"},
      {"id": "C6", "from": "TRAM-C", "to": "DN-HUB", "latency_ms": 12, "status": "UP"},
      {"id": "C7", "from": "TRAM-D", "to": "DN-HUB", "latency_ms": 20, "status": "UP"}
    ],
    "packets": [
      {
        "seq": 0, "total": 4, "payload_bits": "0110", "parity": 0,
        "sent_at_ms": 0, "route": ["ROV", "TRAM-A", "TRAM-C", "DN-HUB"], "arrive_at_ms": 30,
        "note": "Đến TRAM-A lúc 10ms, qua xong C3 tới TRAM-C lúc 18ms (trước sự cố đứt cáp t=20ms), về DN-HUB lúc 30ms"
      },
      {
        "seq": 1, "total": 4, "payload_bits": "1111", "parity": 0,
        "sent_at_ms": 8, "route": ["ROV", "TRAM-B", "TRAM-D", "DN-HUB"], "arrive_at_ms": 68,
        "note": "Được cân bằng tải đa tuyến qua nhánh phụ TRAM-B từ t=8ms (8+25+15+20=68ms) nên cập bến sau cùng"
      },
      {
        "seq": 2, "total": 4, "payload_bits": "0000", "parity": 1,
        "sent_at_ms": 12, "route": ["ROV", "TRAM-A", "TRAM-D", "DN-HUB"], "arrive_at_ms": 60,
        "note": "Tới TRAM-A lúc 22ms (> 20ms, C3 đã đứt) nên rẽ sang C4->TRAM-D->DN-HUB (12+10+18+20=60ms); nhiễu đảo 1 bit '0100'->'0000'"
      },
      {
        "seq": 3, "total": 4, "payload_bits": "1011", "parity": 1,
        "sent_at_ms": 14, "route": ["ROV", "TRAM-A", "TRAM-D", "DN-HUB"], "arrive_at_ms": 62,
        "note": "Tới TRAM-A lúc 24ms (> 20ms, C3 đã đứt) nên rẽ sang C4->TRAM-D->DN-HUB (14+10+18+20=62ms)"
      }
    ]
  }
}
```

##### (d) Hệ thống phản hồi tức thì ra sao
* Khi người học nhấp đúng ô `(2, 1)`, hai tia laser xanh chiếu dọc hàng 2 và cột 1 hợp lại làm ô phát sáng, phát âm thanh sonar *"ping!"* nhẹ và hiện thẻ nhận xét: *"Bạn vừa tự sửa 1 bit sai mà hoàn toàn không cần xem ảnh gốc nhờ giao điểm chẵn-lẻ 2 chiều!"*.
* Nếu nhấp nhầm ô khác, **không trừ điểm** — hệ thống chỉ làm sáng số đếm bit `1` của hàng và cột vừa bấm để người học tự nhận ra hàng/cột nào đang lẻ.
* Khi hoàn tất lắp ráp 4 gói theo `seq` và gắn cờ lỗi cho `PKT-2`, lớp **Hải Đồ Sương Mù Đo Sâu (Bathymetric Fog-of-War)** ở vùng `0–200m` tan sạch, cập nhật dấu mốc lên **Vệt Hải Trình & La Bàn Toàn Cảnh**, và hiện luồng sáng dẫn xuống `Z2` (`350m`).

---

#### Chặng 2 — `Z2 — Tầng Chạng Vạng (Twilight Zone · 200–1.000m): Đọc, Dự đoán, Dò vết & Ghép khối (PRIMM P–R–I + Parsons)`

* **Vòng lặp truy vấn:** **Bước 3 — Dự Đoán, Chạy & Khảo Sát (PRIMM: Predict–Run–Investigate)**
* **Nút bản đồ:** `● Phòng Lặn Mã Nguồn (PRIMM Lab)` (`R4-Z2-L01` · Độ sâu `650m`)

##### (a) Màn hình / Widget tương tác web hiển thị gì
Giao diện chia 3 vùng theo chuẩn PRIMM:
* **Cột trái — Khung đọc mã nguồn (Read-Only ở pha Predict, Mở chỉnh tham số ở pha Investigate):** Hiển thị script Python mô phỏng quá trình ROV đóng gói thông điệp `"ROV:DEEPSEA_OK!!"`, gán `seq`, tính `parity` + `checksum`, đi qua kênh cáp đứt và in bảng kiểm tra tại Trạm Bờ. Các dòng mã quan trọng có chú giải bật nổi (*hover tooltips*).
* **Cột phải trên — Bảng Dự Đoán & Bảng Dò Vết (*Predict & Trace Table Widget*):** Nút **Chạy thử (Run trên Pyodide)** ở trạng thái mờ nhẹ cho tới khi người học chọn xong dự đoán cho 3 ô cốt lõi *(thứ tự `seq` cập bến, gói nào có `Parity OK? = False`, giá trị `actual_cs` bị lệch bao nhiêu)*.
* **Cột phải dưới — Cửa sổ Đầu ra & Bộ trực quan hóa dòng gói (*Packet Stream Visualizer*):** Vẽ trực tiếp hoạt ảnh 4 gói tin chạy từ ROV sang DN-HUB khớp chính xác với đầu ra Console từ Pyodide.

##### (b) Người học làm gì
1. **Predict (Dự đoán):** Đọc mã `packetize()` và `simulate_abyssal_channel()` (chưa được chạy). Điền vào bảng dò vết dự đoán:
   * Thông điệp `"ROV:DEEPSEA_OK!!"` dài 16 ký tự với `chunk_size = 4` tạo ra mấy gói? `payload` của từng `seq` là gì?
   * Khi `flip_bits("SEA_", char_index=0, bit_mask=1)` chạy trên `'S'` (ASCII `83` = `01010011`), ký tự mới là gì? `Parity OK?` và `Checksum OK?` trả về `True` hay `False`?
   * Thứ tự `seq` xuất hiện ở Trạm Bờ sẽ là gì?
2. **Run (Chạy đối chiếu):** Bấm **Chạy trên Pyodide** để so sánh bảng dự đoán với kết quả thực tế.
3. **Investigate (Khảo sát điểm mù của Parity):** Hệ thống giao nhiệm vụ khảo sát nhỏ: *"Thử đổi `bit_mask=1` thành `bit_mask=3` (lật cùng lúc 2 bit thấp nhất của `'S'`, biến `'S'` thành `'P'`) ở dòng mô phỏng nhiễu, rồi chạy lại. Điều gì xảy ra với `Parity OK?` và `Checksum OK?`?"* — Tiếp theo, thử truyền `"EDEP"` thay cho `"DEEP"` để khám phá xem `checksum` cộng đơn giản có bị đánh lừa khi hai ký tự đổi chỗ cho nhau không!

##### (c) Code Python mẫu (đã kiểm chứng chạy chính xác trên Python 3 / Pyodide)
```python
def calc_checksum(text: str) -> int:
    """Tính tổng kiểm tra (checksum) bằng tổng mã ASCII modulo 256."""
    return sum(ord(ch) for ch in text) % 256


def calc_even_parity(text: str) -> int:
    """Trả về 0 nếu tổng số bit '1' là chẵn, trả về 1 nếu lẻ."""
    total_ones = sum(bin(ord(ch)).count("1") for ch in text)
    return total_ones % 2


def packetize(message: str, chunk_size: int = 4) -> list[dict]:
    """Chia thông điệp thành các gói tin có seq, total, parity và checksum."""
    chunks = [message[i:i + chunk_size] for i in range(0, len(message), chunk_size)]
    total = len(chunks)
    packets = []
    for seq, chunk in enumerate(chunks):
        packets.append({
            "seq": seq,
            "total": total,
            "payload": chunk,
            "parity": calc_even_parity(chunk),
            "checksum": calc_checksum(chunk),
        })
    return packets


def flip_bits(text: str, char_index: int, bit_mask: int) -> str:
    """Mô phỏng nhiễu đáy biển làm đảo bit bằng phép XOR."""
    chars = list(text)
    chars[char_index] = chr(ord(chars[char_index]) ^ bit_mask)
    return "".join(chars)


def simulate_abyssal_channel(packets: list[dict], bit_mask: int = 1) -> list[dict]:
    """Mô phỏng cáp đứt giữa chừng: đảo thứ tự gói đến và gây nhiễu ở gói seq=2."""
    in_flight = [dict(p) for p in packets]
    # Gói seq=2 ("SEA_") bị nhiễu bit ở ký tự đầu tiên ('S' = 83 = 01010011)
    in_flight[2]["payload"] = flip_bits(in_flight[2]["payload"], char_index=0, bit_mask=bit_mask)
    # Cáp chính đứt khiến gói seq=1 phải đi tuyến vòng nên cập bến sau cùng
    return [in_flight[0], in_flight[2], in_flight[3], in_flight[1]]


def inspect_stream(received: list[dict]) -> None:
    print(f"{'Lượt đến':<9} | {'SEQ':<3} | {'Payload':<8} | {'Parity OK?':<10} | {'Checksum OK?':<12} | {'Chi tiết Checksum'}")
    print("-" * 76)
    for idx, pkt in enumerate(received, start=1):
        actual_parity = calc_even_parity(pkt["payload"])
        actual_cs = calc_checksum(pkt["payload"])
        p_ok = (actual_parity == pkt["parity"])
        cs_ok = (actual_cs == pkt["checksum"])
        print(f"#{idx:<8} | {pkt['seq']:<3} | {pkt['payload']!r:<8} | {str(p_ok):<10} | {str(cs_ok):<12} | nhận={pkt['checksum']}, tính={actual_cs}")


# --- Chạy mô phỏng ---
sent_packets = packetize("ROV:DEEPSEA_OK!!", chunk_size=4)
received_packets = simulate_abyssal_channel(sent_packets, bit_mask=1)
inspect_stream(received_packets)
```

**Đầu ra thực tế khi chạy với `bit_mask = 1`:**
```text
Lượt đến  | SEQ | Payload  | Parity OK? | Checksum OK? | Chi tiết Checksum
----------------------------------------------------------------------------
#1        | 0   | 'ROV:'   | True       | True         | nhận=49, tính=49
#2        | 2   | 'REA_'   | False      | False        | nhận=56, tính=55
#3        | 3   | 'OK!!'   | True       | True         | nhận=220, tính=220
#4        | 1   | 'DEEP'   | True       | True         | nhận=30, tính=30
```

**Đầu ra khảo sát khi đổi `bit_mask = 3` (nhiễu đảo 2 bit: `'S'` → `'P'`):**
* `'PEA_'` cho `Parity OK? = True` *(vì đảo 2 bit giữ nguyên tính chẵn-lẻ: `parity = 1` không đổi — **Parity bị đánh lừa!**)*, nhưng `Checksum OK? = False` *(nhận `56`, tính `53` — **Checksum vẫn bắt được!**)*.
* Nếu tráo đổi `'D'` và `'E'` trong gói `seq=1` (`"DEEP"` → `"EDEP"`), cả `parity` (`0`) lẫn `checksum` (`30`) đều **giữ nguyên**, hé lộ lý do mạng thực tế phải dùng **CRC**.

##### (d) Hệ thống phản hồi tức thì ra sao
* Khi so sánh Predict vs Run, những ô người học dự đoán sai được tô viền cam nhẹ kèm bộ giải thích từng bước (*step-by-step diff*, ví dụ: hiển thị biểu diễn nhị phân `01010011 ^ 00000001 = 01010010`), tuyệt đối không hiện dấu X đỏ gây áp lực.
* Ngay khi người học phát hiện trường hợp `bit_mask = 3` qua pha Investigate, hệ thống bật huy hiệu ghi chú *"Phát hiện điểm mù Parity 2-bit"* trên **Vệt Hải Trình**, làm trong sương mù tầng `200–1.000m` và gợi ý chuyển sang phòng lập trình trực tiếp `Z3`.

---

#### Chặng 3 — `Z3 — Tầng Vực Tối (Midnight Zone · 1.000–4.000m): Biến đổi & Lập trình Trực tiếp (PRIMM Modify–Make + Pyodide WebAssembly)`

* **Vòng lặp truy vấn:** **Bước 4 — Biến Đổi & Kiến Tạo Có Phao Thích Ứng (PRIMM: Modify–Make + Adaptive Parsons-as-Help & Socratic Companion)**
* **Nút bản đồ:** `● Phòng Lặn Mã Nguồn (PRIMM Lab)` (`R4-Z3-L02` · Độ sâu `2.400m`)

##### (a) Màn hình / Widget tương tác web hiển thị gì
* **Trình soạn thảo mã Python chạy cục bộ trên trình duyệt bằng Pyodide WebAssembly** (không cần server chấm bài từ xa, thời gian phản hồi `< 150ms`).
* **Khung trên phải — Trình Trực Quan Hóa Bộ Đệm Thu (*Receiver Buffer & ACK/NACK Radar*):** Vẽ các khe đánh số `0`, `1`, `2`, `3` tại Trạm Bờ; mỗi khi code người học chạy, từng gói tin từ bộ test bay vào khe tương ứng (màu xanh = hợp lệ, đỏ = loại bỏ do hỏng checksum/parity, xám = trùng lặp bỏ qua, nhấp nháy vàng = khe trống cần gửi `NACK`).
* **Khung dưới phải — Bảng Kiểm Thử Tự Động 5 Kịch Bản (*Zero-Penalty Test Suite*):** Hiển thị trạng thái trực quan từng kịch bản (1. Đúng thứ tự, 2. Sai thứ tự, 3. Mất gói & Nhiễu bit, 4. Gói trùng lặp, 5. Bản hỏng đến trước bản sạch của cùng `seq`).
* **Thanh hỗ trợ bên cạnh:** Nút **"Thả Phao Ghép Khối (Adaptive Parsons-as-Help)"** và biểu tượng cá phát quang **"Hỏi Trợ Lý Lặn Socratic (Socratic Dive Companion)"** luôn sẵn sàng không phạt điểm.

##### (b) Người học làm gì
1. **Modify (Biến đổi):** Bắt đầu từ bộ khung có sẵn hàm `calc_checksum`, `calc_even_parity` từ Z2 và một hàm `reassemble_stream()` còn thiếu xử lý sắp xếp & kiểm lỗi. Người học sửa code để kiểm tra toàn vẹn từng gói, lưu vào từ điển `valid_buffer` theo khóa `seq` và bỏ qua gói trùng.
2. **Make (Kiến tạo):** Mở rộng hàm `reassemble_stream()` để:
   * Trả về đủ báo cáo gồm `status` (`"COMPLETE"` / `"INCOMPLETE"`), `message` (thay khe thiếu bằng `"[MẤT GÓI]"`), `ack` (các `seq` hợp lệ đã nhận), `nack` (các `seq` thiếu hoặc hỏng cần ROV phát lại), `corrupted` (các `seq` từng bị nhiễu) và `duplicates_ignored` (số gói trùng hợp lệ bị bỏ qua).
   * Xử lý đúng tình huống biên: bản hỏng của gói `seq=2` cập bến *trước* bản sạch được phát lại của chính `seq=2`.

##### (c) Code Python mẫu hoàn chỉnh & Bộ kiểm thử tự động (chạy trực tiếp trên Pyodide WebAssembly)
```python
def calc_checksum(text: str) -> int:
    return sum(ord(ch) for ch in text) % 256


def calc_even_parity(text: str) -> int:
    return sum(bin(ord(ch)).count("1") for ch in text) % 2


def packetize(message: str, chunk_size: int = 4) -> list[dict]:
    chunks = [message[i:i + chunk_size] for i in range(0, len(message), chunk_size)]
    total = len(chunks)
    return [
        {
            "seq": seq,
            "total": total,
            "payload": chunk,
            "parity": calc_even_parity(chunk),
            "checksum": calc_checksum(chunk),
        }
        for seq, chunk in enumerate(chunks)
    ]


def flip_bits(text: str, char_index: int, bit_mask: int) -> str:
    chars = list(text)
    chars[char_index] = chr(ord(chars[char_index]) ^ bit_mask)
    return "".join(chars)


def reassemble_stream(received_packets: list[dict]) -> dict:
    """
    Bộ thu Trạm Bờ DN-HUB:
    1. Kiểm tra toàn vẹn gói bằng cả parity và checksum.
    2. Ghi nhận gói lỗi vào corrupted (không lưu vào bộ đệm hợp lệ).
    3. Bỏ qua gói trùng lặp nếu seq đã có bản hợp lệ trong valid_buffer.
    4. Lắp ráp theo đúng thứ tự 0 .. total-1 và sinh danh sách ACK / NACK.
    """
    if not received_packets:
        return {
            "status": "INCOMPLETE",
            "message": "",
            "ack": [],
            "nack": [],
            "corrupted": [],
            "duplicates_ignored": 0,
        }

    total = received_packets[0]["total"]
    valid_buffer: dict[int, str] = {}
    corrupted_seqs: set[int] = set()
    duplicates_ignored = 0

    for pkt in received_packets:
        seq = pkt["seq"]
        payload = pkt["payload"]
        is_valid = (
            calc_even_parity(payload) == pkt["parity"]
            and calc_checksum(payload) == pkt["checksum"]
        )

        if not is_valid:
            corrupted_seqs.add(seq)
            continue

        if seq in valid_buffer:
            duplicates_ignored += 1
            continue

        valid_buffer[seq] = payload

    ack = sorted(valid_buffer.keys())
    nack = [s for s in range(total) if s not in valid_buffer]

    if not nack:
        message = "".join(valid_buffer[s] for s in range(total))
        status = "COMPLETE"
    else:
        message = "".join(valid_buffer.get(s, "[MẤT GÓI]") for s in range(total))
        status = "INCOMPLETE"

    return {
        "status": status,
        "message": message,
        "ack": ack,
        "nack": nack,
        "corrupted": sorted(corrupted_seqs),
        "duplicates_ignored": duplicates_ignored,
    }


# --- Bộ kiểm thử tự động chạy trực tiếp trong Pyodide ---
base_pkts = packetize("ROV:DEEPSEA_OK!!", chunk_size=4)
bad_pkt2 = dict(base_pkts[2], payload=flip_bits(base_pkts[2]["payload"], 0, 1))

# Test 1: Đến đúng thứ tự
r1 = reassemble_stream(base_pkts)
assert r1["status"] == "COMPLETE" and r1["message"] == "ROV:DEEPSEA_OK!!" and r1["nack"] == []

# Test 2: Đến sai thứ tự hoàn toàn
r2 = reassemble_stream([base_pkts[3], base_pkts[1], base_pkts[0], base_pkts[2]])
assert r2["status"] == "COMPLETE" and r2["message"] == "ROV:DEEPSEA_OK!!"

# Test 3: Nhiễu 1 bit ở seq=2, mất tích seq=1 -> NACK=[1, 2]
r3 = reassemble_stream([base_pkts[3], bad_pkt2, base_pkts[0]])
assert r3["status"] == "INCOMPLETE"
assert r3["ack"] == [0, 3]
assert r3["nack"] == [1, 2]
assert r3["corrupted"] == [2]
assert r3["message"] == "ROV:[MẤT GÓI][MẤT GÓI]OK!!"

# Test 4: Gói trùng lặp (seq=0) + có 1 bản hỏng kèm 1 bản sạch (seq=2)
r4 = reassemble_stream([base_pkts[2], bad_pkt2, base_pkts[0], base_pkts[0], base_pkts[3], base_pkts[1]])
assert r4["status"] == "COMPLETE"
assert r4["message"] == "ROV:DEEPSEA_OK!!"
assert r4["duplicates_ignored"] == 1
assert r4["corrupted"] == [2]

# Test 5: Bản hỏng của seq=2 đến TRƯỚC bản sạch gửi lại của seq=2
r5 = reassemble_stream([bad_pkt2, base_pkts[3], base_pkts[2], base_pkts[1], base_pkts[0]])
assert r5["status"] == "COMPLETE" and r5["message"] == "ROV:DEEPSEA_OK!!" and r5["corrupted"] == [2]

print("TẤT CẢ 5/5 KỊCH BẢN TRẠM BỜ ĐẠT CHUẨN!")
```

##### (d) Hệ thống phản hồi tức thì ra sao
* Mỗi lần bấm **Chạy**, Pyodide thực thi code ngay trong trình duyệt và vẽ lại dòng chảy gói tin vào các khe bộ đệm: nếu Test 3 bị fail vì quên kiểm tra `parity`/`checksum`, khe số `2` sẽ sáng viền tím nhấp nháy kèm chữ `"REA_"` lạc vào thông điệp để người học thấy tận mắt lỗi thay vì chỉ đọc `AssertionError` khô khan.
* Nếu người học gặp lỗi lặp lại 2 lần liên tiếp, hệ thống tự động đề xuất (nhưng không ép buộc) kích hoạt **Phao Ghép Khối Thích Ứng & Trợ Lý Lặn Socratic (Adaptive Parsons-as-Help & Socratic Dive Companion)** *(chi tiết ở Mục 4)*.
* Khi qua hết 5/5 kịch bản, bức ảnh sonar của ROV tại giao diện chính hiện rõ nét 100%, sương mù tầng `1.000–4.000m` rút xuống, mở ra cổng lặn xuống đáy rãnh đại dương `Z4`.

---

#### Chặng 4 — `Z4 — Tầng Đáy Sâu / Rãnh Đại Dương (Abyssal & Hadal Trench · 4.000–11.000m): Notional Machine Lõi, Phân tích Biên Giới Hạn & Dự án Thám hiểm Tích hợp`

* **Vòng lặp truy vấn:** **Bước 5 — Soi Chiếu Điểm Gãy & Chuyển Sang Notional Machine (Metaphor Breakpoint & Notional Machine Reveal)**
* **Nút bản đồ:** `◆ Trạm Tín Hiệu Khái Niệm (Briefing)` (`R4-Z4-B02` · `5.200m`) kết nối liền mạch tới `⬡ Hải Trình Thám Hiểm (Expedition Project)` (`R4-Z4-E01` · `8.500m`)

##### (a) Màn hình / Widget tương tác web hiển thị gì
* **Bảng Mô Phỏng Vật Lý Cáp Quang & So Sánh TCP vs UDP (*Submarine Fiber & Transport Notional Machine Lab*):**
  * Bản đồ tuyến cáp quang biển thực tế với 2 tuyến chọn sẵn: **Đà Nẵng – Singapore (`2.500 km`, 6 chặng router)** và **Đà Nẵng – San Jose xuyên Thái Bình Dương (`13.500 km`, 14 chặng router)**.
  * 3 thanh trượt tương tác trực tiếp: **Chiều dài cáp (`km`)**, **Băng thông (`100 Mbps` → `10 Gbps`)**, và **Tỉ lệ mất gói (`0%` → `15%`)**.
  * Biểu đồ dòng thời gian (*Packet Sequence Timeline*) song song trên-dưới giữa **TCP** *(hiển thị rõ 1 RTT bắt tay `SYN → SYN-ACK → ACK`, vòng chờ truyền lại khi mất gói)* và **UDP** *(bắn thẳng `0-RTT`, không đợi ACK, hiển thị lỗ hổng khung bị rớt)*.
* **Bảng Điều Khiển Hải Trình Thám Hiểm (`⬡`):** Hiển thị 3 luồng dữ liệu đồng thời của tàu lặn ROV ở tuyến xuyên Thái Bình Dương (`13.500 km`, mất gói `5%`) với các ngưỡng SLA (Service Level Agreement):
  1. `telemetry_arm` *(Lệnh điều khiển tay máy ROV, 20 gói × 128B)*: Độ trễ gói đầu $\le 100\text{ ms}$, toàn vẹn $\ge 90\%$.
  2. `sonar_video` *(Video sonar trực tiếp, 40 gói × 1200B)*: Độ trễ gói đầu $\le 120\text{ ms}$, toàn vẹn $\ge 90\%$.
  3. `science_photo` *(Ảnh mẫu khoa học 120 KB, 100 gói × 1200B)*: Độ trễ gói đầu $\le 500\text{ ms}$, toàn vẹn bắt buộc $= 100\%$.

##### (b) Người học làm gì
1. **Thí nghiệm bức tường tốc độ ánh sáng:** Người học chọn tuyến **Đà Nẵng – San Jose (`13.500 km`)**, kéo thanh trượt băng thông từ `100 Mbps` vọt lên gấp 100 lần thành `10.000 Mbps (10 Gbps)` và quan sát xem độ trễ khứ hồi tối thiểu (`min_rtt_ms`) có giảm mạnh không. Người học phát hiện `min_rtt_ms` vẫn ghim cứng ở `143,41 ms` vì độ trễ lan truyền ánh sáng trong lõi sợi quang thủy tinh (chiết suất $n = 1{,}468$, vận tốc $v = c / n \approx 204.218{,}3\text{ km/s}$) chiếm tới `66,11 ms` mỗi chiều!
2. **Dự án Hải Trình Thám Hiểm (`⬡`):** Người học viết/chỉnh cấu hình từ điển `plan` chọn `"TCP"` hoặc `"UDP"` cho từng luồng dữ liệu trên Pyodide (sau khi thử nghiệm hai cực đoan *Toàn bộ TCP* và *Toàn bộ UDP* để thấy vì sao cả hai đều thất bại SLA), rồi giải thích ngắn trong ghi chú tại sao kiến trúc lai (Hybrid Transport) là bắt buộc.

##### (c) Code Python mẫu mô phỏng Vật lý Cáp Quang, TCP vs UDP & Đánh giá Dự án ROV (chạy chuẩn trên Pyodide)
```python
C_VACUUM_KM_S = 299_792.458
REFRACTIVE_INDEX_SILICA = 1.468
V_FIBER_KM_S = C_VACUUM_KM_S / REFRACTIVE_INDEX_SILICA  # ~204,218.30 km/s


def fiber_physics(
    distance_km: float,
    packet_bytes: int,
    bandwidth_mbps: float,
    hops: int = 8,
    hop_proc_ms: float = 0.4,
) -> dict:
    """Tính độ trễ lan truyền ánh sáng, truyền dẫn và RTT vật lý tối thiểu trong cáp quang biển."""
    prop_one_way_ms = (distance_km / V_FIBER_KM_S) * 1000.0
    trans_ms = (packet_bytes * 8) / (bandwidth_mbps * 1_000_000) * 1000.0
    proc_one_way_ms = hops * hop_proc_ms
    one_way_first_ms = prop_one_way_ms + proc_one_way_ms + trans_ms
    min_rtt_ms = 2.0 * (prop_one_way_ms + proc_one_way_ms)
    return {
        "v_fiber_km_s": round(V_FIBER_KM_S, 2),
        "prop_one_way_ms": round(prop_one_way_ms, 2),
        "trans_ms": round(trans_ms, 4),
        "proc_one_way_ms": round(proc_one_way_ms, 2),
        "one_way_first_ms": round(one_way_first_ms, 2),
        "min_rtt_ms": round(min_rtt_ms, 2),
    }


def simulate_transport(
    protocol: str,
    distance_km: float,
    total_packets: int,
    packet_bytes: int,
    bandwidth_mbps: float,
    loss_rate: float,
    hops: int = 8,
) -> dict:
    """Mô phỏng Notional Machine rút gọn của tầng vận chuyển TCP vs UDP."""
    phys = fiber_physics(distance_km, packet_bytes, bandwidth_mbps, hops=hops)
    rtt = phys["min_rtt_ms"]
    one_way = phys["one_way_first_ms"]
    pipelined_tail_ms = max(0, total_packets - 1) * phys["trans_ms"]
    lost_packets = round(total_packets * loss_rate)

    if protocol.upper() == "UDP":
        total_time_ms = one_way + pipelined_tail_ms
        integrity = ((total_packets - lost_packets) / total_packets) * 100.0 if total_packets else 100.0
        return {
            "protocol": "UDP",
            "handshake_ms": 0.0,
            "retransmit_penalty_ms": 0.0,
            "first_packet_arrival_ms": round(one_way, 2),
            "completion_time_ms": round(total_time_ms, 2),
            "integrity_pct": round(integrity, 1),
            "min_rtt_ms": rtt,
        }
    elif protocol.upper() == "TCP":
        handshake_ms = rtt  # 1 RTT cho bắt tay 3 bước (SYN -> SYN-ACK -> ACK kèm dữ liệu)
        retransmit_rounds = 0 if lost_packets == 0 else (1 if loss_rate < 0.10 else 2)
        retransmit_penalty_ms = retransmit_rounds * rtt
        first_packet_arrival_ms = handshake_ms + one_way
        total_time_ms = first_packet_arrival_ms + pipelined_tail_ms + retransmit_penalty_ms
        return {
            "protocol": "TCP",
            "handshake_ms": round(handshake_ms, 2),
            "retransmit_penalty_ms": round(retransmit_penalty_ms, 2),
            "first_packet_arrival_ms": round(first_packet_arrival_ms, 2),
            "completion_time_ms": round(total_time_ms, 2),
            "integrity_pct": 100.0,
            "min_rtt_ms": rtt,
        }
    raise ValueError("Giao thức chỉ hỗ trợ 'TCP' hoặc 'UDP'")


def evaluate_rov_mission(
    plan: dict[str, str],
    distance_km: float = 13500,
    bandwidth_mbps: float = 100,
    loss_rate: float = 0.05,
    hops: int = 14,
) -> dict:
    """Đánh giá cấu hình giao thức cho 3 luồng dữ liệu ROV theo ngưỡng SLA."""
    streams = {
        "telemetry_arm": {"packets": 20,  "bytes": 128,  "max_first_ms": 100.0, "min_integrity": 90.0},
        "sonar_video":   {"packets": 40,  "bytes": 1200, "max_first_ms": 120.0, "min_integrity": 90.0},
        "science_photo": {"packets": 100, "bytes": 1200, "max_first_ms": 500.0, "min_integrity": 100.0},
    }
    report = {}
    all_ok = True
    for name, cfg in streams.items():
        sim = simulate_transport(
            plan[name], distance_km, cfg["packets"], cfg["bytes"], bandwidth_mbps, loss_rate, hops
        )
        passed = (
            sim["first_packet_arrival_ms"] <= cfg["max_first_ms"]
            and sim["integrity_pct"] >= cfg["min_integrity"]
        )
        all_ok = all_ok and passed
        report[name] = {**sim, "sla_passed": passed}
    return {"mission_success": all_ok, "streams": report}


# --- Thí nghiệm 1: Nâng băng thông 100x trên tuyến Đà Nẵng - San Jose (13.500 km) ---
print("100 Mbps:", fiber_physics(13500, 1200, bandwidth_mbps=100, hops=14))
print("10 Gbps :", fiber_physics(13500, 1200, bandwidth_mbps=10000, hops=14))

# --- Thí nghiệm 2: Chạy cấu hình Hải Trình Thám Hiểm ROV ---
hybrid_plan = {
    "telemetry_arm": "UDP",   # Cần phản hồi < 100ms, chấp nhận rớt 1 mẫu lẻ vì mẫu mới tới sau 50ms
    "sonar_video":   "UDP",   # Cần độ trễ < 120ms, không để đứng hình vì chờ truyền lại TCP
    "science_photo": "TCP",   # Bắt buộc toàn vẹn 100%, chấp nhận trễ khởi đầu 215ms và hoàn tất 368ms
}
result = evaluate_rov_mission(hybrid_plan)
assert result["mission_success"] is True
for stream_name, metrics in result["streams"].items():
    print(f"- {stream_name:<14} | {metrics['protocol']} | gói đầu: {metrics['first_packet_arrival_ms']:>6} ms | hoàn tất: {metrics['completion_time_ms']:>6} ms | toàn vẹn: {metrics['integrity_pct']:>5}% | SLA: {metrics['sla_passed']}")
```

**Đầu ra đối chiếu thực tế:**
```text
100 Mbps: {'v_fiber_km_s': 204218.3, 'prop_one_way_ms': 66.11, 'trans_ms': 0.096, 'proc_one_way_ms': 5.6, 'one_way_first_ms': 71.8, 'min_rtt_ms': 143.41}
10 Gbps : {'v_fiber_km_s': 204218.3, 'prop_one_way_ms': 66.11, 'trans_ms': 0.001, 'proc_one_way_ms': 5.6, 'one_way_first_ms': 71.71, 'min_rtt_ms': 143.41}
- telemetry_arm  | UDP | gói đầu:  71.72 ms | hoàn tất:  71.91 ms | toàn vẹn:  95.0% | SLA: True
- sonar_video    | UDP | gói đầu:  71.8  ms | hoàn tất:  75.54 ms | toàn vẹn:  95.0% | SLA: True
- science_photo  | TCP | gói đầu: 215.21 ms | hoàn tất: 368.12 ms | toàn vẹn: 100.0% | SLA: True
```

##### (d) Hệ thống phản hồi tức thì ra sao
* Nếu người học chọn *Toàn bộ TCP*, bảng điều khiển lập tức minh họa tay máy ROV bị giật trễ `215,13 ms` (vượt ngưỡng `100 ms` do tốn `143,41 ms` bắt tay 3 bước) và video sonar khựng hình vì hiện tượng *Head-of-Line Blocking* khi chờ gửi lại gói mất.
* Nếu người học chọn *Toàn bộ UDP*, tay máy và video cực mượt (`~71,8 ms`) nhưng bức ảnh khoa học bị thủng 5 mảng pixel đen (`95,0% < 100%`) và hỏng cấu trúc tệp.
* Khi đạt cấu hình tối ưu `mission_success = True`, toàn bộ rãnh sâu `4.000–11.000m` sáng rực, hoàn thành **Hải Trình Thám Hiểm (`⬡`)** và tự động mở hộp **Điểm Gãy Ẩn Dụ & Notional Machine** (Mục 5).

---

### 4. Kịch bản Xử lý Khi Người Học Vấp Lỗi (Zero-Penalty Scaffolding)

> **Cơ chế trọng tâm:** **Phao Ghép Khối Thích Ứng & Trợ Lý Lặn Socratic (Adaptive Parsons-as-Help & Socratic Dive Companion)** — Áp dụng tại `Z3 — Tầng Vực Tối` (`R4-Z3-L02`). Nguyên tắc tuyệt đối: **Không trừ điểm, không khóa biên tập, không xóa mã người học, không đưa code đáp án.**

#### Tình huống lỗi điển hình của người mới

Do vẫn mang mô hình tinh thần *"dữ liệu đi qua ống theo đúng thứ tự như băng chuyền"*, người học viết hàm thu tại Trạm Bờ chỉ kiểm tra `checksum` rồi đẩy thẳng `payload` vào một danh sách:

```python
# Mã người học viết (lỗi điển hình về mô hình tinh thần)
def reassemble_stream_simple(received_packets: list[dict]) -> str:
    result = []
    for pkt in received_packets:
        if calc_checksum(pkt["payload"]) == pkt["checksum"]:
            result.append(pkt["payload"])
    return "".join(result)
```

* **Kết quả khi chạy trên Pyodide:**
  * `Test 1 (Đúng thứ tự)`: **PASS** → Trả về `'ROV:DEEPSEA_OK!!'`
  * `Test 2 & Test 4 (Sai thứ tự + Có gói lặp: [seq=0, seq=2, seq=0, seq=3, seq=1])`: **FAIL** → Trả về **`'ROV:SEA_ROV:OK!!DEEP'`** thay vì `'ROV:DEEPSEA_OK!!'`.

#### Kích hoạt *Adaptive Parsons-as-Help* (Phao Ghép Khối Thích Ứng)

Sau **2 lần bấm Chạy thất bại liên tiếp cùng mẫu lỗi** (mã vẫn dùng `list.append` không phân biệt `seq` và chưa lọc trùng) — hoặc bất cứ lúc nào người học chủ động bấm nút *"Thả Phao Ghép Khối"* — một ngăn kéo nổi bên cạnh trình soạn thảo nhẹ nhàng xuất hiện *(giữ nguyên code người học đang viết)*:

> **Thông báo không phán xét:** *"Kịch bản đúng thứ tự đã chạy chuẩn rồi! Chỉ còn 2 hiện tượng của cáp ngầm là gói đến lệch thứ tự và gói gửi trùng. Bạn có muốn mở **Phao Ghép Khối Thích Ứng** để xếp thử khung logic của bộ đệm theo `seq` không?"*

**Cấu trúc bài Parsons 2D thích ứng (chỉ gồm phần lõi xử lý bộ đệm — có thụt lề và 2 khối gây nhiễu / *distractors* nhắm đúng lỗi sai của người học):**

| Mã khối | Khối mã cần kéo-thả & căn thụt lề vào khung bên phải | Phân loại sư phạm |
| :--- | :--- | :--- |
| `[A]` | `valid_buffer = {}` | Khối đúng — Khởi tạo từ điển lưu theo khóa `seq` |
| `[B]` | `for pkt in received_packets:` | Khối đúng — Vòng lặp duyệt từng gói đến |
| `[C]` | `if calc_even_parity(pkt["payload"]) != pkt["parity"] or calc_checksum(pkt["payload"]) != pkt["checksum"]:` | Khối đúng — Lọc gói bị nhiễu bit |
| `[D]` | `continue` | Khối đúng — Bỏ qua gói hỏng (thụt lề dưới `[C]`) |
| `[E]` | `if pkt["seq"] not in valid_buffer:` | Khối đúng — Chống ghi trùng gói lặp |
| `[F]` | `valid_buffer[pkt["seq"]] = pkt["payload"]` | Khối đúng — Đặt mảnh dữ liệu vào đúng vị trí `seq` (thụt lề dưới `[E]`) |
| `[G]` | `return "".join(valid_buffer[s] for s in range(total))` | Khối đúng — Lắp ráp theo thứ tự `0 .. total-1` |
| `[X1]` | `valid_buffer.append(pkt["payload"])` | *Distractor 1* — Bẫy mô hình "băng chuyền nối đuôi" |
| `[X2]` | `return "".join(valid_buffer.values())` | *Distractor 2* — Bẫy nối theo thứ tự chèn vào `dict` thay vì sắp theo `seq`! |

* **Cơ chế thích ứng động (*Dynamic Fading*):** Nếu người học kéo nhầm khối `[X1]` hoặc `[X2]` quá 2 lần, hệ thống tự động mờ dần và thu gọn 1 khối distractor không liên quan, rồi ghim màu nhạt cặp `[C]+[D]` để giảm tải nhận thức (*cognitive load*). Khi xếp đúng, người học tự quay lại gõ phần nâng cấp vào trình soạn thảo Pyodide của mình.

#### Đối thoại 3 lượt với *Socratic Dive Companion* (Trợ Lý Lặn Socratic)

Nếu người học muốn tự suy luận mà không dùng Parsons, họ mở **Trợ Lý Lặn Socratic**. Trợ lý chỉ quan sát đầu ra `'ROV:SEA_ROV:OK!!DEEP'` và đặt câu hỏi dẫn dắt:

* **Lượt 1 — Chú ý sự bất thường của dữ liệu (Observation):**
  > **Socratic Dive Companion:** *"Nhìn vào chuỗi Trạm Bờ vừa ghép được là `'ROV:SEA_ROV:OK!!DEEP'` so với bản gốc `'ROV:DEEPSEA_OK!!'`, bạn phát hiện có hai dấu hiệu kỳ lạ nào đã xảy ra với mảnh `'ROV:'` và mảnh `'DEEP'`?"*
  > *(Người học trả lời: `'ROV:'` bị lặp 2 lần, còn `'DEEP'` bị trôi ra cuối cùng.)*

* **Lượt 2 — Liên kết sang thông tin có sẵn trong gói tin (Mapping to Data Structure):**
  > **Socratic Dive Companion:** *"Chính xác! Vì `'DEEP'` đến trễ nhất nên lệnh `result.append(...)` đã đặt nó vào cuối danh sách. Nhưng mỗi gói tin `pkt` thực ra đang mang theo một 'số ghế' riêng để biết mình đứng ở đâu — đó là khóa nào trong `pkt`, và kiểu cấu trúc dữ liệu nào trong Python cho phép bạn lưu từng `payload` gắn chặt với 'số ghế' đó thay vì nối đuôi nhau?"*
  > *(Người học trả lời: Khóa `pkt["seq"]`, và dùng `dict` để ánh xạ `seq -> payload`!)*

* **Lượt 3 — Xử lý xung đột trùng lặp & thứ tự ghép cuối cùng (Edge-Case Reasoning):**
  > **Socratic Dive Companion:** *"Tuyệt vời! Giờ giả sử bạn đã lưu các gói hợp lệ vào `valid_buffer` theo khóa `seq` là `0, 2, 3, 1`. Trước khi lưu một gói mới đến, bạn cần kiểm tra điều kiện gì để nhận biết đó là bản gửi trùng của một `seq` đã có sẵn? Và cuối cùng, nếu ta dùng `valid_buffer.values()` để ghép chuỗi thay vì duyệt `s` từ `0` đến `total - 1`, điều gì sẽ xảy ra với vị trí của `'DEEP'`?"*
  > *(Người học tự nhận ra: Trong Python `dict` giữ thứ tự chèn vào nên `.values()` vẫn ra sai thứ tự `0, 2, 3, 1`! Phải duyệt `range(total)` để ghép `valid_buffer[s]`, và kiểm tra `if seq in valid_buffer:` để đếm và bỏ qua gói trùng!)*

---

### 5. Điểm Gãy Ẩn dụ & Chuyển sang Notional Machine (Misconception Guardrail)

> **Vòng lặp truy vấn DEEP-CS:** **Bước 5 — Soi Chiếu Điểm Gãy & Chuyển Sang Notional Machine (Metaphor Breakpoint & Notional Machine Reveal)**

> [!WARNING]
> ### HỘP ĐIỂM GÃY ẨN DỤ (METAPHOR BREAKPOINT) — ĐỪNG NHẦM ẨN DỤ VỚI BẢN CHẤT MÁY TÍNH!
>
> 1. **Điểm gãy 1 — Cáp quang biển KHÔNG hoạt động như "ống nước 1 chiều liền mạch" hay "dây điện thoại nối cứng":**  
>    Ở đời thường, ta dễ hình dung dữ liệu chảy liên tục từ A sang B qua một đường ống duy nhất. Thực tế trong mạng Internet (**Chuyển mạch gói — Packet Switching**), dữ liệu bị cắt thành nhiều gói tin độc lập, mỗi gói mang tiêu đề (*header*) chứa địa chỉ đích và số thứ tự, có thể đi theo **những nhánh cáp hoàn toàn khác nhau**, vượt mặt nhau để đến **sai thứ tự**, bị nhân bản hoặc bị bộ định tuyến thẳng tay vứt bỏ (*packet drop*) khi tắc nghẽn. Chính lớp giao thức ở hai đầu cuối mới là nơi tái tạo lại "ảo giác dòng dữ liệu liền mạch".
>
> 2. **Điểm gãy 2 — Bit chẵn lẻ (Parity) KHÔNG phải "lá chắn chống lỗi tuyệt đối":**  
>    Ẩn dụ "con dấu chẵn-lẻ" chỉ phát hiện được số lẻ bit bị đảo (1 bit, 3 bit). Như bạn đã chứng kiến ở `Z2`, khi đúng **2 bit** cùng bị nhiễu (`'S'` → `'P'`), Parity 1 chiều **mù hoàn toàn**; còn Checksum cộng đơn giản lại bị đánh lừa khi 2 ký tự đổi chỗ cho nhau (`"DEEP"` → `"EDEP"`). Vì vậy, tầng liên kết thực tế (Ethernet, cáp quang SONET/OTN) phải dùng phép chia đa thức nhị phân **CRC (Cyclic Redundancy Check)** để phát hiện gần như mọi lỗi chùm (*burst errors*).
>
> 3. **Điểm gãy 3 — "Tăng băng thông cáp quang" KHÔNG làm xung tín hiệu đi nhanh hơn:**  
>    Nâng cấp cáp từ `100 Mbps` lên `10 Gbps` giống như mở rộng con đường từ 1 làn xe lên 100 làn xe: bạn đẩy được nhiều gói tin ra dây hơn trong 1 giây (*giảm Transmission Delay*), nhưng tốc độ tối đa của chiếc xe đầu tiên vẫn bị khóa chặt bởi định luật vật lý của ánh sáng trong lõi thủy tinh ($v = c / n \approx 204.218\text{ km/s}$). Băng thông lớn không bao giờ phá được bức tường **Độ trễ lan truyền (Propagation Delay)** của tuyến cáp xuyên đại dương!

#### Chuyển sang Notional Machine Lõi (Ngăn xếp Truyền tin 4 Tầng rút gọn)

Từ đây, ẩn dụ đại dương được gỡ bỏ để lộ **Notional Machine chuẩn hóa của Khoa học Máy tính** — nơi người học thấy chính xác mỗi kỹ thuật mình vừa lập trình nằm ở tầng nào:

```text
+------------------------------------------------------------------------------+
|  TẦNG ỨNG DỤNG (Application)                                                 |
|  Dữ liệu gốc: ảnh sonar ROV, lệnh tay máy, luồng video                       |
+--------------------------------------+---------------------------------------+
                                       |  Cắt gói & gắn số thứ tự (seq)
                                       v
+------------------------------------------------------------------------------+
|  TẦNG VẬN CHUYỂN (Transport) — Hai cỗ máy trạng thái (Notional Machines)     |
|                                                                              |
|  [ TCP — Đáng tin cậy, có trạng thái ]     [ UDP — Tối giản, không kết nối ] |
|  1. Bắt tay 3 bước (SYN -> SYN-ACK -> ACK) 1. Bỏ qua bắt tay (0-RTT)         |
|  2. Gắn seq, đợi ACK, phát NACK/Timeout    2. Không ACK, không truyền lại    |
|  3. Tái lắp ráp đúng thứ tự (Buffer Z3)    3. Gói tới sao giao vậy (rất nhanh)|
|  -> Toàn vẹn 100%, chịu ảnh hưởng RTT      -> Độ trễ thấp, chấp nhận mất gói |
+--------------------------------------+---------------------------------------+
                                       |  Đóng gói IP (địa chỉ nguồn/đích)
                                       v
+------------------------------------------------------------------------------+
|  TẦNG MẠNG (Network — IP Routing)                                            |
|  Mỗi Router độc lập tra bảng định tuyến -> Đứt cáp C3 => Tự rẽ sang C4/C5    |
|  (Best-effort: không hứa giữ thứ tự, không hứa không rớt gói)                |
+--------------------------------------+---------------------------------------+
                                       |  Tạo khung & gắn mã kiểm lỗi CRC
                                       v
+------------------------------------------------------------------------------+
|  TẦNG LIÊN KẾT & VẬT LÝ (Link & Physical — Submarine Optical Fiber)          |
|  • Kiểm lỗi khung bằng Parity / Checksum / CRC (phát hiện bit bị đảo)        |
|  • Chuyển bit 0/1 thành xung laser truyền với tốc độ v = c / n (~204 km/ms)  |
+------------------------------------------------------------------------------+
```

---

### 6. Tự kiểm chứng (`▲`), Thẻ Nhật ký Lặn & Gợi ý Hải lưu kế tiếp

> **Vòng lặp truy vấn DEEP-CS:** **Bước 6 — Ghi Nhật Ký Lặn & Neo Phao Ôn Tập (Dive Log Reflection & Active Recall Buoy)** · Nút `▲ Phao Tự Kiểm Chứng (Self-Check Buoy)` (`R4-Z4-C01`)

#### A. Phao Tự Kiểm Chứng (`▲ Phao Tự Kiểm Chứng (Self-Check Buoy)`)

Ba thử thách ngắn kiểm chứng năng lực thực chất (người học tự bấm *"Soi đáp án & Giải thích"* bất cứ lúc nào, không phạt điểm):

1. **Thử thách 1 — Truy tìm bit nhiễu trong lưới 2D Even Parity (Tư duy Z1):**  
   Trạm Bờ nhận được ma trận `4×4` kèm cột chẵn lẻ hàng (phải) và hàng chẵn lẻ cột (dưới). Có đúng **1 bit dữ liệu** bị đảo trên đường truyền. Hãy chỉ ra tọa độ `(hàng, cột)` *(đánh số từ 0)* và giá trị bit gốc:
   ```text
            Cột 0  Cột 1  Cột 2  Cột 3 | Parity Hàng
   Hàng 0 :   1      0      1      0   |      0
   Hàng 1 :   0      1      0      1   |      1
   Hàng 2 :   1      1      0      0   |      0
   Hàng 3 :   0      0      1      0   |      1
   ------------------------------------+------------
   ParityC:   0      0      1      1   |      0
   ```
   * **Đáp án tự đối chiếu:** Hàng 1 có tổng `0+1+0+1+1 = 3` (lẻ) và Cột 2 có tổng `1+0+0+1+1 = 3` (lẻ) → Giao điểm là **`(Hàng 1, Cột 2)`**, bit gốc phải là **`1`**.

2. **Thử thách 2 — Dò vết Bộ thu Trạm Bờ (Tư duy Z2–Z3):**  
   Với thông điệp 4 gói `seq ∈ {0, 1, 2, 3}`, Trạm Bờ lần lượt nhận được: `[seq=3 (hợp lệ), seq=1 (hỏng checksum), seq=0 (hợp lệ), seq=3 (hợp lệ - lặp), seq=1 (hợp lệ - bản phát lại)]`. Hỏi sau khi chạy `reassemble_stream()`, các giá trị `ack`, `nack`, `corrupted`, `duplicates_ignored` lần lượt là gì?
   * **Đáp án tự đối chiếu:** `ack = [0, 1, 3]`, `nack = [2]` *(vì `seq=1` đã được cứu bởi bản hợp lệ đến sau, chỉ thiếu `seq=2`)*, `corrupted = [1]`, `duplicates_ignored = 1` *(gói `seq=3` thứ hai)*.

3. **Thử thách 3 — Biện luận Biên Vật Lý & Giao Thức (Tư duy Z4):**  
   Một công ty quảng cáo rằng nâng cấp tuyến cáp quang biển dài `10.000 km` từ `1 Gbps` lên `100 Gbps` sẽ giúp game thủ chơi trên máy chủ ở đầu dây bên kia đạt độ trễ khứ hồi `ping = 25 ms`. Tuyên bố này có khả thi về mặt vật lý không? Giải thích bằng công thức.
   * **Đáp án tự đối chiếu:** **Không thể.** Tốc độ ánh sáng trong lõi cáp quang là $v = c / n \approx 204.218\text{ km/s}$, nên riêng độ trễ lan truyền một chiều đã là $10.000 / 204.218 \approx 48{,}97\text{ ms}$, dẫn đến RTT tối thiểu vật lý (chưa tính độ trễ xử lý tại router) đã là $\approx 97{,}93\text{ ms} > 25\text{ ms}$. Tăng băng thông chỉ rút ngắn *Transmission Delay*, không làm ánh sáng bay nhanh hơn!

---

#### B. Thẻ Nhật Ký Lặn (*Dive Log*) & Lịch Phao Ôn Tập Giãn Cách (*Active Recall Buoy*)

Sau khi hoàn tất tự kiểm chứng, hệ thống mở sổ **Nhật Ký Lặn** gồm 3 dòng phản tư ngắn (lưu cục bộ cho người học):
* *Điều khiến mình bất ngờ nhất trong hành trình Hành Lang Cáp Ngầm hôm nay là gì?*
* *Một nguyên tắc cốt lõi mình tự rút ra khi truyền dữ liệu qua đường truyền không đáng tin cậy:* `...`
* *Một ứng dụng đời thật (gọi video, tải tệp, chơi game online) mình có thể giải thích ngay bằng kiến thức hôm nay:* `...`

Để chống lại hiệu ứng **Sương Mù Phù Sa (Memory Decay Haze)** — khi sương mù màu nâu cát phủ mờ dần các nút đã khám phá trên hải đồ nếu lâu không ôn tập — hệ thống tự động neo **3 Phao Ôn Tập Chủ Động (*Active Recall Buoys*)**:

| Mốc ôn tập | Thẻ Hồi Tưởng Chủ Động (*Active Recall Prompt*) | Nội dung cốt lõi cần tự gợi nhớ (làm tan *Sương Mù Phù Sa*) |
| :--- | :--- | :--- |
| **+1 ngày** *(Củng cố trí nhớ ngắn hạn)* | *"Không mở lại mã nguồn: Hãy giải thích trong 2 câu tại sao khi dùng `dict` để lưu gói tin theo `seq`, lệnh `"".join(valid_buffer.values())` vẫn có thể cho ra chuỗi sai thứ tự?"* | Python `dict` giữ thứ tự **chèn vào** (thứ tự gói đến), không tự sắp xếp theo giá trị khóa `seq`; phải duyệt tường minh `range(total)`. |
| **+3 ngày** *(Kết nối điểm gãy ẩn dụ)* | *"Hãy tự tạo một ví dụ thay đổi 2 ký tự (hoặc 2 bit) khiến thuật toán **Even Parity** trả về `True` (bị đánh lừa), và phân biệt nó với lý do tại sao **Checksum cộng** cũng có điểm mù."* | Đảo chẵn số bit (2 bit) giữ nguyên tổng bit `1` chẵn/lẻ nên Parity không phát hiện; tráo đổi 2 ký tự (như `"DEEP"` → `"EDEP"`) giữ nguyên tổng mã ASCII nên Checksum cộng không phát hiện → cần CRC. |
| **+7 ngày** *(Chuyển giao sang bài toán mới)* | *"Ứng dụng gọi thoại thời gian thực (VoIP) và ứng dụng chuyển khoản ngân hàng cần chọn TCP hay UDP? Và tại sao nâng gói cước từ `100 Mbps` lên `10 Gbps` không giúp giảm ping qua cáp biển `13.500 km` xuống dưới `140 ms`?"* | VoIP → **UDP** (ưu tiên độ trễ thấp, chấp nhận mất mẫu âm thanh nhỏ); Chuyển khoản → **TCP** (bắt buộc toàn vẹn 100%, có bắt tay & truyền lại). Ping bị chặn dưới bởi độ trễ lan truyền ánh sáng $2 \times d / (c/n)$. |
| **+21 ngày** *(Chuyển giao xa xuyên vùng)* | *"Một cảm biến nhiệt độ ở R5 gửi 1.000 gói JSON qua mạng không ổn định (đến sai thứ tự, có gói trùng và gói mất trường). Không dùng Parsons, hãy phác thảo kiến trúc bộ thu kết hợp kiểm lỗi + bộ đệm `dict` + chính sách TCP/UDP phù hợp."* | Kết hợp kiểm tra toàn vẹn + bộ đệm `valid_buffer[seq]` khử trùng (`R3`) + chọn TCP cho dữ liệu khoa học tổng hợp và UDP cho tín hiệu giám sát trực tiếp dựa trên đánh đổi độ trễ/toàn vẹn (`R4 → R5`). |

---

#### C. Gợi ý Hải Lưu Kế Tiếp — Đa Nhánh Phi Tuyến Tính (`Hải Lưu Gợi Ý Mềm (Soft Currents & Recommended Routes)`)

Trên **Hệ Tọa Độ Hải Dương 2 Chiều & Thước Đo Độ Sâu**, không có "màn kế tiếp duy nhất". Sau khi chạm đáy `R4-Z4-E01`, **4 nhánh hải lưu mềm** cùng phát sáng để người học tự do chọn hướng thám hiểm tiếp theo:

1. **Nhánh Đào Sâu Cùng Vùng Biển (`R4` — Hành Lang Cáp Ngầm · Tầng Z2–Z4):**  
   *Trạm gợi ý:* **Bức Tường Mật Mã Dưới Vực Sâu (TLS/HTTPS & Mã hóa Khóa Công Khai)** — *Đặt vấn đề nối tiếp:* Vì gói tin bị cắt nhỏ và đi qua nhiều trạm định tuyến trung gian khác nhau, bất kỳ trạm nào trên đường đi cũng có thể đọc lén `payload` nếu nó chỉ là chuỗi `"ROV:DEEPSEA_OK!!"` như ở Z3! Làm sao mã hóa để chỉ `ROV` và `DN-HUB` đọc được?
2. **Nhánh Mở Rộng Toán Học & Sửa Lỗi (`R1` — Vịnh Tín Hiệu · Tầng Z2–Z3):**  
   *Trạm gợi ý:* **Mã Sửa Lỗi Hamming(7,4) & Phép Chia Đa Thức CRC** — Đi sâu vào bản chất bit, phép XOR và cơ chế vừa phát hiện vừa tự sửa lỗi không cần gửi lại (`FEC — Forward Error Correction`) cho các tàu vũ trụ và thiết bị đáy biển sâu.
3. **Nhánh Cấu Trúc Dữ Liệu Hệ Thống (`R3` — Rạn San Hô Lưu Trữ · Tầng Z2–Z3):**  
   *Trạm gợi ý:* **Hàng Đợi Bộ Đệm (Router Queue / Ring Buffer) & Cửa Sổ Trượt (Sliding Window)** — Khám phá cách bộ định tuyến quản lý hàng nghìn gói tin ùn ứ bằng hàng đợi FIFO, hiện tượng *Bufferbloat* và cách TCP điều tiết tốc độ gửi.
4. **Nhánh Khoa Học Dữ Liệu Thực Tế (`R5` — Vùng Biển Sinh Thái Dữ Liệu · Tầng Z2–Z4):**  
   *Trạm gợi ý:* **Phân Tích Bản Đồ Độ Trễ Cáp Quang Toàn Cầu & Phát Hiện Bất Thường Lưu Lượng** — Đọc tập dữ liệu đo đạc `ping`/RTT thực tế giữa các châu lục để phát hiện sự cố đứt cáp biển và dự đoán tắc nghẽn mạng bằng thống kê & AI nhập môn.
