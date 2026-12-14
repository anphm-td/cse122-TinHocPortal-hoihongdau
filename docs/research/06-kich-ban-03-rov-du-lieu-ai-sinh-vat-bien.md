# Kịch bản 3: Dữ liệu Thực tế, Biểu diễn & Phân loại AI Nhập môn — Trạm Cảm Biến ROV Phân Loại Sinh Vật Biển & Phát Hiện Thiên Kiến Dữ Liệu

> **Khung phương pháp áp dụng:** `DEEP-CS — Phương pháp Hải Trình Đại Dương Mở (Depth-Encoded Exploratory Pedagogy for Computer Science)`  
> **Cảm hứng sư phạm:** Nâng tầm mô hình nhập môn trực quan (*AI for Oceans* — Code.org) lên trình độ đại học và người chuyển ngành sang Công nghệ/Dữ liệu, kết nối liền mạch từ trực giác gán nhãn dữ liệu đến tư duy lập trình Python, kiểm toán định lượng trên Pyodide WebAssembly, *Notional Machine* của bộ phân loại dựa trên đặc trưng và đạo đức dữ liệu thực chiến.

---

### 1. Hồ sơ Trạm Lặn (Metadata)

| Thuộc tính | Thông số chi tiết |
| :--- | :--- |
| **Vùng biển chủ đạo** | `R5 — Vùng Biển Sinh Thái Dữ Liệu (Pelagic Data Gyre): Dữ liệu Thực tế & AI Nhập môn` |
| **Các tầng độ sâu đi qua** | • `Z1 — Tầng Mặt Trời (Sunlight Zone · 0–200m): Trực quan hóa & Tư duy Unplugged`<br>• `Z2 — Tầng Chạng Vạng (Twilight Zone · 200–1.000m): Đọc, Dự đoán, Dò vết & Ghép khối (PRIMM P–R–I + Parsons)`<br>• `Z3 — Tầng Vực Tối (Midnight Zone · 1.000–4.000m): Biến đổi & Lập trình Trực tiếp (PRIMM Modify–Make + Pyodide WebAssembly)`<br>• `Z4 — Tầng Đáy Sâu / Rãnh Đại Dương (Abyssal & Hadal Trench · 4.000–11.000m): Notional Machine Lõi, Phân tích Biên Giới Hạn & Dự án Thám hiểm Tích hợp` |
| **Tọa độ bản đồ** | Tuyến Lặn Mẫu Dọc `R5-Z1` → `R5-Z4` (Nút con `R5-Z1-B01`, `R5-Z1-S01`, `R5-Z2-L01`, `R5-Z3-L02`, `R5-Z4-B02`, `R5-Z4-E01`, `R5-Z4-C01`) trên `Hệ Tọa Độ Hải Dương 2 Chiều & Thước Đo Độ Sâu (2D Bathymetric Coordinate Grid & Depth Ticker)` |
| **Đối tượng người học** | Sinh viên đại học năm 1–2 (ngành CS hoặc liên ngành) và người chuyển ngành (career-switchers) sang Khoa học Dữ liệu / Kỹ thuật Phần mềm muốn hiểu bản chất AI từ dữ liệu thô thay vì gọi thư viện kiểu "hộp đen". |
| **Thời lượng dự kiến** | **75–90 phút** (có thể chia nhỏ và dừng/tiếp tự do theo tầng): `Z1` (15 phút) · `Z2` (20 phút) · `Z3` (25–30 phút) · `Z4` + Phao Tự Kiểm Chứng (15–25 phút). |
| **Chốt Ràng buộc Mở khóa (`DEEP-CS v2.0` DAG)** | • **`R5-Z1`** yêu cầu chốt cứng: **`R3-Z1`** *(trực giác thẻ thuộc tính khóa–giá trị)*; gợi ý mềm `R1-Z1`.<br>• **`R5-Z2`** yêu cầu chốt cứng: **`R5-Z1`** + **`R3-Z2`** *(đọc `list`/`dict` Python)*.<br>• **`R5-Z3`** yêu cầu chốt cứng: **`R5-Z2`** + **`R2-Z3`** *(viết hàm & kiểm thử điều kiện)* → mở khóa **`R5-Z4`**.<br>• **Tự tạo Lộ trình & Miễn trừ Công bằng:** Chọn đích `R5-Z4` tự động sinh lộ trình tối thiểu 9 trạm; người chuyển ngành đã vững Python cơ bản có thể vượt **Kiểm tra Miễn trừ Sonar 3 phút ($\ge 80\%$)** cho `R2`/`R3` để đi thẳng vào tuyến dữ liệu & AI `R5` (chi tiết tại [08-rang-buoc-lo-trinh-va-phan-tich-do-phuc-tap.md](./08-rang-buoc-lo-trinh-va-phan-tich-do-phuc-tap.md)). |
| **Các loại nút (*Glyphs*) xuất hiện** | • `◆ Trạm Tín Hiệu Khái Niệm (Briefing)` — Mở đầu sự cố ROV & Soi chiếu Điểm Gãy Ẩn Dụ (`R5-Z1`, `R5-Z4`)<br>• `◎ Trạm Mô Phỏng Bề Mặt (Unplugged Sim)` — Gán nhãn camera ROV & soi lệch mẫu (`R5-Z1`)<br>• `● Phòng Lặn Mã Nguồn (PRIMM Lab)` — Đọc/dò vết `classify_v1` (`R5-Z2`) & Viết/sửa `audit_rov`, `classify_v2` trên Pyodide (`R5-Z3`)<br>• `⬡ Hải Trình Thám Hiểm (Expedition Project)` — Kiểm thử áp lực Rãnh Mariana, chốt chặn OOD & Thẻ Đạo Đức Dữ Liệu (`R5-Z4`)<br>• `▲ Phao Tự Kiểm Chứng (Self-Check Buoy)` — Tự kiểm chứng đa chiều & neo ôn tập (`R5-Z4`) |

#### Mục tiêu năng lực theo Schulte's Block Model

| Chiều năng lực \ Mức cấu trúc | **Atoms** (Thành phần nguyên tử) | **Blocks** (Khối lệnh) | **Relations** (Quan hệ giữa các khối) | **Macro Structure** (Cấu trúc tổng thể & Ý nghĩa miền) |
| :--- | :--- | :--- | :--- | :--- |
| **Text Surface** *(Cấu trúc văn bản mã nguồn & dữ liệu)* | Đọc đúng cặp khóa–giá trị của bản ghi cảm biến (`depth_m`, `biolum_lux`, `edge_sharpness`, `motion_mps`, `label`) trong JSON/Python `dict`. | Nhận diện khối tính điểm tuyến tính `trash_score`, khối rẽ nhánh phân loại theo ngưỡng `threshold`, và khối đếm 4 ô `TP/FP/TN/FN`. | Liên kết được lời gọi hàm phân loại (`classify_v1`/`v2`) được truyền làm đối số (`classifier_fn`) vào hàm kiểm toán `audit_rov(dataset, classifier_fn)`. | Đọc hiểu toàn bộ đường ống (*pipeline*) từ dữ liệu JSON cảm biến → bộ phân loại → báo cáo kiểm toán → bộ bảo vệ OOD (`classify_v3_safe`). |
| **Program Execution** *(Trạng thái thực thi & Dò vết)* | Tính tay đúng giá trị `trash_score` và so sánh dấu `>= threshold` cho từng mẫu vật cụ thể. | Dò vết vòng lặp `for item in dataset` để theo dõi biến đếm `tp`, `fp`, `tn`, `fn` thay đổi sau từng lượt duyệt. | Theo dõi được sự khác biệt luồng thực thi khi thay đổi một trọng số hoặc ngưỡng quyết định trên cùng tập dữ liệu (ví dụ `FP` giảm nhưng `FN` tăng). | Giải thích được tại sao cùng một đoạn code chạy đạt độ chính xác 91,7% trên tập `shallow` nhưng tụt xuống 40,0% khi nhận luồng dữ liệu `midnight` (*dataset shift*). |
| **Function / Purpose** *(Mục đích thuật toán & Tác động thực tế)* | Giải thích ý nghĩa vật lý của từng đặc trưng số hóa (vì sao `biolum_lux` gần bằng 0 ở vùng nông nhưng cao ở vùng sâu). | Phân biệt rõ ý nghĩa thực tiễn của *False Positive* (ROV gắp nhầm sinh vật sống) và *False Negative* (ROV bỏ sót rác nhựa). | Đánh đổi có chủ đích giữa *Precision*, *Recall* và *False Positive Rate (FPR)* theo mục tiêu bảo tồn sinh thái thay vì chỉ tối ưu *Accuracy*. | Đánh giá giới hạn biên của mô hình học máy, thiết kế cơ chế từ chối tự hành (*abstention / human-in-the-loop*) khi gặp dữ liệu ngoài phân phối (OOD) và lập Thẻ Đạo Đức Dữ Liệu. |

---

### 2. Câu hỏi Truy vấn Mở đầu (Inquiry Hook) & Ẩn dụ Đại dương Lõi

**Vị trí trong chu trình:** `Bước 1 — Đánh Thức Tò Mò & Phát Xung Sonar (Hook & Sonar Ping)` · **Nút:** `◆ Trạm Tín Hiệu Khái Niệm (Briefing)` (`R5-Z1 · 0m`)

#### Bối cảnh sự cố thực địa
Tàu lặn robot tự hành **ROV AURA-05** được triển khai nhằm dọn rác thải đại dương mà không làm tổn hại sinh vật biển. Trong đợt thử nghiệm ven bờ ở `Z1 — Tầng Mặt Trời (Sunlight Zone · 0–200m)`, hệ thống AI nhận diện rác của AURA-05 đạt **độ chính xác 91,7%** — đủ điều kiện xuất xưởng.

Tuy nhiên, ngay đêm đầu tiên hạ độ sâu xuống `Z3 — Tầng Vực Tối (Midnight Zone · 1.000–4.000m)`, trung tâm chỉ huy buộc phải bấm nút dừng khẩn cấp:
- Cánh tay robot của AURA-05 liên tục **gắp nhầm cá lồng đèn vực sâu, sứa lược phát quang và mực ma cà rồng** bỏ vào khoang ép rác!
- Ngược lại, những **túi nylon đục bám bùn** trôi lờ đờ dưới đáy biển lại được hệ thống dán nhãn *"Sinh vật biển"* và thản nhiên bỏ qua!

> **Câu hỏi Truy vấn Mở đầu (Inquiry Hook):**  
> *"Cùng một đoạn mã AI đã đạt gần 92% độ chính xác ở vùng biển nông — vì sao chỉ cần lặn sâu thêm 2.000 mét, ROV AURA-05 lại nhìn nhầm sinh vật phát quang thành rác thải, và làm thế nào ta chứng minh bằng dữ liệu lẫn mã nguồn rằng 'lỗi' không chỉ nằm ở thuật toán?"*

#### Phát Xung Sonar — `Sonar Ping — Tự Chẩn Đoán Mềm Không Khóa Cứng (Non-Blocking Sonar Ping)`
Trước khi mở khoang lặn, màn hình hiển thị 3 xung câu hỏi nhanh (60 giây, không tính điểm, có nút **"Bỏ qua & Lặn thẳng vào Z1"**):
1. **Xung 1 (Trực giác dữ liệu — kết nối `R1`):** Nếu camera ROV không "nhìn thấy chữ *con cá*", theo bạn dữ liệu nào dễ chuyển thành con số nhất để máy tính so sánh? *(A. Cảm xúc của con cá · B. Chiều dài, độ sắc viền, vận tốc bơi, độ phát quang · C. Tên khoa học bằng tiếng Latinh)*.
2. **Xung 2 (Đọc cấu trúc `dict` — kết nối `R3`):** Cho `item = {"id": "SH-01", "depth_m": 18}`, biểu thức `item["depth_m"]` trả về giá trị nào? *(A. `"SH-01"` · B. `18` · C. Báo lỗi)*.
3. **Xung 3 (Trực giác sai số — `R5`):** Một mô hình đạt độ chính xác 92% trên ảnh ban ngày ở rạn san hô nông có chắc chắn giữ mức ~90% ở đáy biển sâu tối đen không? *(A. Chắc chắn · B. Chưa chắc, vì môi trường và sinh vật đã đổi khác · C. Chỉ cần nâng tốc độ CPU là được)*.

*Cơ chế không khóa cứng:* Dù trả lời đúng hay sai (hoặc bỏ qua), người học **vẫn mở thẳng `R5-Z1`**. Kết quả Sonar Ping chỉ âm thầm tinh chỉnh trải nghiệm: nếu người học còn lúng túng ở Xung 2, thanh công cụ ở `Z2–Z3` sẽ ghim sẵn thẻ nhắc cú pháp `dict`/`for` và đặt nút `Phao Ghép Khối Thích Ứng` ở trạng thái nổi bật; đồng thời đánh dấu một mũi tên mờ gợi ý ôn nhanh `R3` trên `Hải Lưu Gợi Ý Mềm (Soft Currents & Recommended Routes)`.

#### Ẩn dụ Đại dương Lõi *(Chủ đích dựng khung để soi chiếu Điểm Gãy ở Bước 5)*
> **Ẩn dụ:** *"Chiếc kính lặn cảm biến của ROV & Bản đồ Tọa độ Sinh thái"*  
> Khi lặn xuống biển, nhà hải dương học quan sát đại dương bằng đôi mắt và vốn hiểu biết sinh học; còn **ROV AURA-05** nhìn thế giới qua một *"chiếc kính lặn đặc biệt"* chỉ hiện ra những đồng hồ số (độ sâu, chiều dài, độ sắc cạnh, vận tốc, độ phát quang). Từ các mẫu vật con người gán nhãn ở tầng nông, ROV tự vẽ ra một **đường ranh giới trên bản đồ cảm biến**: bên này đường là *"Rác — kích hoạt kẹp"*, bên kia đường là *"Sinh vật — giữ nguyên"*.
>
> *(Ghi chú thiết kế sư phạm: Ẩn dụ này giúp người học ở `Z1–Z3` hình dung trực quan khái niệm đặc trưng và ranh giới phân loại; đến `Z4 / Bước 5`, chúng ta sẽ cố ý phá vỡ ẩn dụ "kính lặn nhìn thấy cá" để chuyển sang Notional Machine chính xác về không gian vector và học thống kê.)*

---

### 3. Diễn tiến Tương tác Từng Chặng (Z1 → Z4)

Trên suốt 4 chặng, giao diện web luôn giữ cố định hai thanh định hướng không xâm lấn:
- **Góc trái trên:** `Hệ Tọa Độ Hải Dương 2 Chiều & Thước Đo Độ Sâu (2D Bathymetric Coordinate Grid & Depth Ticker)` hiển thị tọa độ hiện tại (`R5 · Z1 → Z4`) cùng đồng hồ độ sâu trượt mượt từ `0m` xuống `10.890m` và màu nền chuyển dần từ xanh ngọc sáng sang chàm thẫm rồi đen vực sâu.
- **Góc phải trên:** `Vệt Hải Trình & La Bàn Toàn Cảnh (Dive Trail Breadcrumb & Overview Mini-Map)` ghi lại các trạm đã đi qua và hiển thị tiến trình giải tỏa lớp sương mờ của `Hải Đồ Sương Mù Đo Sâu & Sương Mù Phù Sa (Bathymetric Fog-of-War & Memory Decay Haze)`.

---

#### Chặng 1: `Z1 — Tầng Mặt Trời (Sunlight Zone · 0–200m): Trực quan hóa & Tư duy Unplugged`

- **Bước chu trình:** `Bước 2 — Khám Phá Không Cú Pháp (Unplugged Inquiry & Mental Model)`
- **Loại nút:** `◎ Trạm Mô Phỏng Bề Mặt (Unplugged Sim)` · **Tọa độ:** `R5-Z1 (15m – 110m)`

##### (a) Màn hình / Widget tương tác web hiển thị gì
1. **Khung Camera ROV Ban Ngày (Trái):** Trình chiếu lần lượt 12 khung hình mẫu vật thật/minh họa chụp ở vùng nước nông `8m–110m` (cá hề, cá ngừ con, rùa biển, sứa pha lê (Aequorea), cá đuối, cua rạn san hô nằm im, chai nhựa PET, túi nylon trắng, hộp xốp vỡ, lon nhôm bẹp, mảnh lưới cước, nắp chai nhựa).
2. **Bảng Thẻ Cảm Biến Trực Quan (Giữa):** Dưới mỗi khung hình là 5 thanh đo trực quan (không dùng mã nguồn): *Độ sâu (m)*, *Kích thước (cm)*, *Phát quang sinh học (lux)*, *Độ sắc cạnh hình học (0–1)* và *Tốc độ tự bơi (m/s)*.
3. **Kính Soi Phân Bố Tập Huấn Luyện — *Training Bias Radar* (Phải):** Biểu đồ cột thời gian thực cập nhật ngay sau mỗi lần gán nhãn: (i) Tỷ lệ lớp `Sinh vật` vs `Rác`, (ii) Biểu đồ phân bố theo độ sâu (`0–200m`, `200–1.000m`, `1.000–4.000m`, `>4.000m`), và (iii) Đèn báo phương sai của cột *Phát quang sinh học*.

##### (b) Người học làm gì
1. **Gán nhãn trực quan (Labeling Sprint):** Kéo-thả hoặc nhấn phím tắt (`1: Sinh vật biển` / `2: Rác thải`) để gán nhãn cả 12 mẫu vật chụp ở vùng nước nông, tạo ra tập dữ liệu huấn luyện `AURA-05-Z1-SHALLOW-TRAIN`.
2. **Thử thách "Đặt quy luật bằng lời" (Unplugged Rule Builder):** Trước khi thấy bất kỳ dòng code nào, người học kéo 2 thanh trượt giả lập quy luật phân biệt rác: *"Nếu độ sắc cạnh lớn hơn [X] và tốc độ bơi nhỏ hơn [Y] → Rác"*, rồi bấm **"Chạy thử ở vùng nông"**.
3. **Truy vấn độ lệch dữ liệu (Bias Inspection):** Quan sát biểu đồ phân bố độ sâu trên *Training Bias Radar* và tự khoanh 2 "vùng mù" (*blind spots*) trong tập dữ liệu vừa gán nhãn (0 mẫu ở độ sâu `> 200m`; hầu như mọi mẫu đều có phát quang = `0.0`).

##### (c) Dữ liệu JSON mẫu thực tế của chặng (đã kiểm chứng hợp lệ JSON)
Khi người học hoàn tất gán nhãn 12 mẫu, widget cho phép bấm nút **"Mở lớp dữ liệu thô (Inspect JSON)"** để thấy hình ảnh trực quan đã được máy tính số hóa như thế nào:

```json
{
  "mission_id": "AURA-05-Z1-SHALLOW-TRAIN",
  "depth_zone": "Z1 (0-200m)",
  "camera_lighting": "natural_sunlight",
  "summary": {
    "total_labeled": 12,
    "marine_life_count": 6,
    "trash_count": 6,
    "mean_depth_m": 42.7,
    "max_depth_m": 110,
    "bioluminescent_samples": 1
  },
  "samples": [
    {"id": "SH-01", "name": "Cá hề vây cam",           "depth_m": 18,  "length_cm": 11.0, "biolum_lux": 0.0, "edge_sharpness": 0.25, "motion_mps": 0.65, "human_label": "marine_life"},
    {"id": "SH-02", "name": "Cá ngừ con",              "depth_m": 45,  "length_cm": 32.0, "biolum_lux": 0.0, "edge_sharpness": 0.30, "motion_mps": 1.10, "human_label": "marine_life"},
    {"id": "SH-03", "name": "Rùa biển xanh",           "depth_m": 30,  "length_cm": 68.0, "biolum_lux": 0.0, "edge_sharpness": 0.35, "motion_mps": 0.50, "human_label": "marine_life"},
    {"id": "SH-04", "name": "Sứa pha lê (Aequorea)",   "depth_m": 60,  "length_cm": 22.0, "biolum_lux": 0.1, "edge_sharpness": 0.20, "motion_mps": 0.12, "human_label": "marine_life"},
    {"id": "SH-05", "name": "Cá đuối đốm xanh",        "depth_m": 85,  "length_cm": 48.0, "biolum_lux": 0.0, "edge_sharpness": 0.28, "motion_mps": 0.42, "human_label": "marine_life"},
    {"id": "SH-06", "name": "Cua rạn san hô (nằm im)", "depth_m": 24,  "length_cm": 14.0, "biolum_lux": 0.0, "edge_sharpness": 0.58, "motion_mps": 0.08, "human_label": "marine_life"},
    {"id": "SH-07", "name": "Chai nhựa PET",           "depth_m": 12,  "length_cm": 21.0, "biolum_lux": 0.0, "edge_sharpness": 0.88, "motion_mps": 0.05, "human_label": "trash"},
    {"id": "SH-08", "name": "Túi nylon trắng",         "depth_m": 25,  "length_cm": 34.0, "biolum_lux": 0.0, "edge_sharpness": 0.48, "motion_mps": 0.08, "human_label": "trash"},
    {"id": "SH-09", "name": "Hộp xốp vỡ",              "depth_m": 8,   "length_cm": 19.0, "biolum_lux": 0.0, "edge_sharpness": 0.92, "motion_mps": 0.04, "human_label": "trash"},
    {"id": "SH-10", "name": "Lon nhôm bẹp",            "depth_m": 55,  "length_cm": 12.0, "biolum_lux": 0.0, "edge_sharpness": 0.85, "motion_mps": 0.02, "human_label": "trash"},
    {"id": "SH-11", "name": "Mảnh lưới cước",          "depth_m": 110, "length_cm": 52.0, "biolum_lux": 0.0, "edge_sharpness": 0.62, "motion_mps": 0.06, "human_label": "trash"},
    {"id": "SH-12", "name": "Nắp chai nhựa",           "depth_m": 40,  "length_cm": 3.5,  "biolum_lux": 0.0, "edge_sharpness": 0.79, "motion_mps": 0.03, "human_label": "trash"}
  ],
  "bias_warning": "100% mẫu thuộc vùng nước nông <= 110m; chỉ có 1 mẫu phát quang rất yếu (0.1 lux) trên toàn tập."
}
```

##### (d) Hệ thống phản hồi tức thì ra sao
- **Phản hồi trên biểu đồ:** Ngay khi hoàn thành 12 mẫu, cột độ sâu `0–200m` đầy 100% trong khi các cột `200–1.000m` và `1.000–4.000m` hiện vạch đỏ trống rỗng kèm nhãn **"Điểm mù lấy mẫu (Sampling Blind Spot)"**.
- **Tín hiệu cảnh báo sớm (tính động theo `[X, Y]` người học chọn):** Thanh kết quả tự cập nhật tức thì tỷ lệ đúng và danh sách mẫu gắp nhầm/bỏ sót trên cả 12 mẫu. Chẳng hạn với cấu hình gợi ý phổ biến (`X = 0.45`, `Y = 0.15`), mẫu `SH-06` (*Cua rạn san hô nằm im*, `edge_sharpness = 0.58`, `motion_mps = 0.08`) nhấp nháy màu hổ phách kèm thông báo: *"Quy luật hiện tại đúng 11/12 mẫu (91,7%), nhưng vừa gắp nhầm một con cua đang ẩn mình!"*
- **Giải tỏa bản đồ:** Sương mù trên `R5-Z1` tan biến trên `Hải Đồ Sương Mù Đo Sâu & Sương Mù Phù Sa (Bathymetric Fog-of-War & Memory Decay Haze)`; *Depth Ticker* thắp sáng gợi ý lặn tiếp xuống `Z2 (200–1.000m)` theo *Hải Lưu Gợi Ý Mềm* (toàn bộ các tầng sâu hơn vẫn luôn mở tự do).

---

#### Chặng 2: `Z2 — Tầng Chạng Vạng (Twilight Zone · 200–1.000m): Đọc, Dự đoán, Dò vết & Ghép khối (PRIMM P–R–I + Parsons)`

- **Bước chu trình:** `Bước 3 — Dự Đoán, Chạy & Khảo Sát (PRIMM: Predict–Run–Investigate)`
- **Loại nút:** `● Phòng Lặn Mã Nguồn (PRIMM Lab)` · **Tọa độ:** `R5-Z2 (200m – 650m)`

##### (a) Màn hình / Widget tương tác web hiển thị gì
1. **Khung Mã Nguồn Chỉ-Đọc (Trái):** Hiển thị nguyên vẹn mã nguồn bộ phân loại đời đầu `classify_v1` đang chạy bên trong ROV AURA-05 (chế độ đọc, chưa cho sửa để tránh thử-sai mù quáng).
2. **Bảng Dự Đoán & Dò Vết — *PRIMM Predict–Trace Workbench* (Phải trên):** Bảng 5 dòng tương ứng 5 mẫu vật kiểm thử (4 mẫu vùng nông `SH-01, SH-04, SH-06, SH-07` và 1 mẫu bất ngờ từ tầng Chạng Vạng `TW-01` ở độ sâu `650m`). Nút **"Chạy Mã Nguồn (Run)"** bị làm mờ tạm thời cho tới khi người học nhập dự đoán `trash_score` hoặc nhãn dự đoán cho tối thiểu 2 mẫu khó (`SH-06` và `TW-01`) — đảm bảo đúng kỷ luật **Predict trước Run**.
3. **Khu Vực Ghép Khối Micro-Parsons (Phải dưới):** Mở ra sau bước *Investigate*, cung cấp 5 khối lệnh Python đã xáo trộn thứ tự (kèm 1 khối nhiễu) để người học tự lắp lại một hàm lọc danh sách các mẫu vật bị `classify_v1` đoán sai.

##### (b) Người học làm gì
1. **Predict (Dự đoán):** Đọc công thức `trash_score = (1.0 * specimen["edge_sharpness"]) - (1.2 * specimen["motion_mps"])`, tự tính nhẩm và điền dự đoán cho `SH-06` (*Cua rạn san hô*) và `TW-01` (*Mực đom đóm Chạng Vạng* ở `650m`, `biolum_lux = 6.8`).
2. **Run (Chạy & Đối chiếu):** Bấm **"Chạy trên Pyodide"**, so sánh trực tiếp cột *Dự đoán của bạn* với cột *Kết quả máy chạy*.
3. **Investigate (Khảo sát từng dòng):** Trả lời 2 câu hỏi điều tra ngay cạnh mã nguồn:
   - *Câu hỏi 1:* Trong từ điển của `TW-01`, có trường dữ liệu nào chứng tỏ rõ rệt đây là sinh vật sống (`biolum_lux = 6.8`), nhưng hàm `classify_v1` lại hoàn toàn "mù" với nó?
   - *Câu hỏi 2:* Nếu giảm ngưỡng `threshold` từ `0.20` xuống `0.05`, chuyện gì sẽ xảy ra với mẫu `SH-04` (*Sứa pha lê (Aequorea)*, `score = +0.056`)?
4. **Micro-Parsons (Ghép khối chuyển tiếp):** Kéo-thả 4/5 khối lệnh (bỏ 1 khối nhiễu dùng nhầm toán tử `==` thay vì `!=`) để lắp hàm `find_errors(samples)` trả về danh sách `id` các mẫu bị phân loại sai, chuẩn bị nền tảng cho chặng tự viết mã ở `Z3`.

##### (c) Code Python mẫu thực sự chạy đúng (đã kiểm chứng trên Python 3 / Pyodide)

```python
z2_samples = [
    {"id": "SH-01", "name": "Cá hề vây cam", "depth_m": 18, "length_cm": 11.0,
     "biolum_lux": 0.0, "edge_sharpness": 0.25, "motion_mps": 0.65, "label": "marine_life"},
    {"id": "SH-04", "name": "Sứa pha lê (Aequorea)", "depth_m": 60, "length_cm": 22.0,
     "biolum_lux": 0.1, "edge_sharpness": 0.20, "motion_mps": 0.12, "label": "marine_life"},
    {"id": "SH-06", "name": "Cua rạn san hô", "depth_m": 24, "length_cm": 14.0,
     "biolum_lux": 0.0, "edge_sharpness": 0.58, "motion_mps": 0.08, "label": "marine_life"},
    {"id": "SH-07", "name": "Chai nhựa PET", "depth_m": 12, "length_cm": 21.0,
     "biolum_lux": 0.0, "edge_sharpness": 0.88, "motion_mps": 0.05, "label": "trash"},
    {"id": "TW-01", "name": "Mực đom đóm Chạng Vạng", "depth_m": 650, "length_cm": 15.0,
     "biolum_lux": 6.8, "edge_sharpness": 0.46, "motion_mps": 0.10, "label": "marine_life"},
]

def classify_v1(specimen, threshold=0.20):
    # Bộ phân loại v1 chỉ dựa vào độ sắc cạnh và vận tốc bơi (bỏ qua biolum_lux)
    trash_score = (1.0 * specimen["edge_sharpness"]) - (1.2 * specimen["motion_mps"])
    if trash_score >= threshold:
        prediction = "trash"
    else:
        prediction = "marine_life"
    return round(trash_score, 3), prediction

for item in z2_samples:
    score, pred = classify_v1(item)
    status = "ĐÚNG" if pred == item["label"] else "SAI (!)"
    print(f"{item['id']} | độ sâu={item['depth_m']:4d}m | điểm={score:+.3f} | dự đoán={pred:11s} | thực tế={item['label']:11s} -> {status}")
```

**Đầu ra chuẩn khi chạy (Console Pyodide):**
```text
SH-01 | độ sâu=  18m | điểm=-0.530 | dự đoán=marine_life | thực tế=marine_life -> ĐÚNG
SH-04 | độ sâu=  60m | điểm=+0.056 | dự đoán=marine_life | thực tế=marine_life -> ĐÚNG
SH-06 | độ sâu=  24m | điểm=+0.484 | dự đoán=trash       | thực tế=marine_life -> SAI (!)
SH-07 | độ sâu=  12m | điểm=+0.820 | dự đoán=trash       | thực tế=trash       -> ĐÚNG
TW-01 | độ sâu= 650m | điểm=+0.340 | dự đoán=trash       | thực tế=marine_life -> SAI (!)
```

##### (d) Hệ thống phản hồi tức thì ra sao
- **Đối chiếu từng dòng (Trace Diff Highlighter):** Khi chạy xong, hệ thống tô sáng dòng `trash_score = ...` và làm nhấp nháy trường `"biolum_lux": 6.8` của `TW-01` bằng đường nối đứt nét kèm chú thích: *"Cảm biến đã ghi nhận ánh sáng phát quang sinh học `6.8 lux`, nhưng không có dòng lệnh nào trong `classify_v1` đọc khóa này!"*
- **Phản hồi Parsons không trừ điểm:** Nếu người học kéo nhầm khối nhiễu (`if pred == item["label"]`), widget chạy thử ngay lập tức trên 5 mẫu và hiển thị: *"Hàm của bạn vừa trả về 3 mẫu ĐÚNG (`SH-01, SH-04, SH-07`) thay vì 2 mẫu SAI — hãy kiểm tra lại toán tử so sánh."*
- **Dẫn nối sang `Z3`:** Tín hiệu sonar vang lên báo ROV AURA-05 sắp tiến vào `Z3 — Tầng Vực Tối (1.000–4.000m)`, nơi mật độ sinh vật phát quang tăng vọt.

---

#### Chặng 3: `Z3 — Tầng Vực Tối (Midnight Zone · 1.000–4.000m): Biến đổi & Lập trình Trực tiếp (PRIMM Modify–Make + Pyodide WebAssembly)`

- **Bước chu trình:** `Bước 4 — Biến Đổi & Kiến Tạo Có Phao Thích Ứng (PRIMM: Modify–Make + Adaptive Parsons-as-Help & Socratic Companion)`
- **Loại nút:** `● Phòng Lặn Mã Nguồn (PRIMM Lab)` · **Tọa độ:** `R5-Z3 (1.450m – 3.700m)`

##### (a) Màn hình / Widget tương tác web hiển thị gì
1. **Trình Soạn Thảo Python Chạy Trên Trình Duyệt (Pyodide WebAssembly IDE — Trái):** Cho phép chỉnh sửa và thực thi Python 3 trực tiếp ngay trên client với độ trễ < 50ms, không cần cài đặt môi trường. Có sẵn tập dữ liệu 10 mẫu thực địa vùng Vực Tối (`midnight_samples`: `DP-01` đến `DP-10`, gồm 6 sinh vật biển sâu và 4 mẫu rác chìm đáy).
2. **Bảng Ma Trận Nhầm Lẫn Tương Tác — *Live Confusion Matrix* (Phải trên):** 4 ô vuông (`TP`, `FP`, `TN`, `FN`) hiển thị cả con số lẫn biểu tượng hành động của ROV:
   - `TP`: Thu gom đúng rác (`pred="trash"`, `actual="trash"`)
   - `FP` *(Cảnh báo đỏ sinh thái)*: Gắp nhầm sinh vật sống (`pred="trash"`, `actual="marine_life"`)
   - `TN`: Bảo vệ đúng sinh vật (`pred="marine_life"`, `actual="marine_life"`)
   - `FN` *(Cảnh báo vàng ô nhiễm)*: Bỏ sót rác thải (`pred="marine_life"`, `actual="trash"`)
3. **Biểu Đồ Ranh Giới Quyết Định 2D/3D (Phải giữa):** Vẽ các điểm mẫu trong không gian đặc trưng (`edge_sharpness`, `motion_mps`, `biolum_lux`) kèm đường/mặt phẳng phân tách `trash_score = threshold` tự dịch chuyển theo thời gian thực mỗi khi người học đổi trọng số trong code.
4. **Thanh Trợ Giúp Zero-Penalty (Góc dưới phải):** Nút **"Thả Phao Hỗ Trợ"** kích hoạt `Phao Ghép Khối Thích Ứng & Trợ Lý Lặn Socratic (Adaptive Parsons-as-Help & Socratic Dive Companion)`.

##### (b) Người học làm gì
1. **Nhiệm vụ Modify (Kiểm toán sự cố):** Hoàn thiện hàm `audit_rov(dataset, classifier_fn)` để đếm đúng `TP`, `FP`, `TN`, `FN` và tính 4 chỉ số: *Accuracy*, *Precision*, *Recall*, và *False Positive Rate (FPR — Tỷ lệ gắp nhầm sinh vật)*. Chạy kiểm toán `classify_v1` trên `midnight_samples` để định lượng thiệt hại (thấy tận mắt độ chính xác rơi từ **91,7%** xuống **40,0%**, `FPR = 66,7%`).
2. **Nhiệm vụ Make (Thiết kế bộ phân loại `classify_v2`):** Tự viết hàm `classify_v2(specimen, threshold=0.12)` đưa thêm đặc trưng `biolum_lux` với trọng số âm (vì phát quang sinh học là dấu hiệu mạnh của sinh vật biển sâu), đồng thời tinh chỉnh trọng số `motion_mps` và ngưỡng `threshold` sao cho:
   - Chạy kiểm thử trên `midnight_samples` đạt **`FP = 0`** (không gắp nhầm sinh vật phát quang nào) và **`Recall >= 75%`** (thu hồi được cả túi nylon đục bám bùn `DP-09` và vải rách `DP-10`).
   - Chạy kiểm thử hồi quy (*regression test*) ngược lại trên 12 mẫu vùng nông `shallow_samples` để bảo đảm nâng cấp không làm hỏng hiệu năng ở vùng nước nông (vẫn giữ **91,7%**).

##### (c) Code Python mẫu thực sự chạy đúng trên Pyodide (đã kiểm chứng 100%)

```python
midnight_samples = [
    {"id": "DP-01", "name": "Cá lồng đèn vực sâu", "depth_m": 2400, "length_cm": 14.0,
     "biolum_lux": 8.5, "edge_sharpness": 0.52, "motion_mps": 0.06, "label": "marine_life"},
    {"id": "DP-02", "name": "Sứa lược phát quang", "depth_m": 1850, "length_cm": 18.5,
     "biolum_lux": 7.2, "edge_sharpness": 0.35, "motion_mps": 0.08, "label": "marine_life"},
    {"id": "DP-03", "name": "Mực ma cà rồng", "depth_m": 1450, "length_cm": 28.0,
     "biolum_lux": 6.4, "edge_sharpness": 0.48, "motion_mps": 0.12, "label": "marine_life"},
    {"id": "DP-04", "name": "Cá rồng biển sâu", "depth_m": 2900, "length_cm": 32.0,
     "biolum_lux": 5.8, "edge_sharpness": 0.60, "motion_mps": 0.18, "label": "marine_life"},
    {"id": "DP-05", "name": "Tôm kính vực tối", "depth_m": 2100, "length_cm": 12.0,
     "biolum_lux": 4.1, "edge_sharpness": 0.42, "motion_mps": 0.35, "label": "marine_life"},
    {"id": "DP-06", "name": "Cá chuột đuôi dài", "depth_m": 3100, "length_cm": 45.0,
     "biolum_lux": 2.4, "edge_sharpness": 0.30, "motion_mps": 0.25, "label": "marine_life"},
    {"id": "DP-07", "name": "Chai nhựa ngậm nước", "depth_m": 1600, "length_cm": 22.0,
     "biolum_lux": 0.0, "edge_sharpness": 0.84, "motion_mps": 0.02, "label": "trash"},
    {"id": "DP-08", "name": "Mảnh lưới ma nylon", "depth_m": 2200, "length_cm": 60.0,
     "biolum_lux": 0.0, "edge_sharpness": 0.72, "motion_mps": 0.04, "label": "trash"},
    {"id": "DP-09", "name": "Túi nylon đục bám bùn", "depth_m": 3400, "length_cm": 26.0,
     "biolum_lux": 0.0, "edge_sharpness": 0.28, "motion_mps": 0.10, "label": "trash"},
    {"id": "DP-10", "name": "Vải tổng hợp rách mục", "depth_m": 3700, "length_cm": 35.0,
     "biolum_lux": 0.0, "edge_sharpness": 0.26, "motion_mps": 0.14, "label": "trash"},
]

def classify_v1(specimen, threshold=0.20):
    trash_score = (1.0 * specimen["edge_sharpness"]) - (1.2 * specimen["motion_mps"])
    pred = "trash" if trash_score >= threshold else "marine_life"
    return round(trash_score, 3), pred

def classify_v2(specimen, threshold=0.12):
    # Đưa đặc trưng biolum_lux vào công thức và hiệu chỉnh trọng số vận tốc + ngưỡng
    trash_score = (
        (1.0 * specimen["edge_sharpness"])
        - (0.9 * specimen["motion_mps"])
        - (0.15 * specimen["biolum_lux"])
    )
    pred = "trash" if trash_score >= threshold else "marine_life"
    return round(trash_score, 3), pred

def audit_rov(dataset, classifier_fn):
    tp = fp = tn = fn = 0
    fp_alerts, fn_misses = [], []

    for item in dataset:
        score, pred = classifier_fn(item)
        actual = item["label"]

        if pred == "trash" and actual == "trash":
            tp += 1
        elif pred == "trash" and actual == "marine_life":
            fp += 1
            fp_alerts.append(f"{item['id']} ({item['name']}, score={score:+.3f})")
        elif pred == "marine_life" and actual == "marine_life":
            tn += 1
        else:
            fn += 1
            fn_misses.append(f"{item['id']} ({item['name']}, score={score:+.3f})")

    total = len(dataset)
    accuracy = (tp + tn) / total if total else 0.0
    precision = tp / (tp + fp) if (tp + fp) else 0.0
    recall = tp / (tp + fn) if (tp + fn) else 0.0
    fpr = fp / (fp + tn) if (fp + tn) else 0.0

    return {
        "TP": tp, "FP": fp, "TN": tn, "FN": fn,
        "accuracy": round(accuracy * 100, 1),
        "precision": round(precision * 100, 1),
        "recall": round(recall * 100, 1),
        "fpr": round(fpr * 100, 1),
        "fp_alerts": fp_alerts,
        "fn_misses": fn_misses,
    }

print("Kiểm toán v1 (Vực Tối):", audit_rov(midnight_samples, classify_v1))
print("Kiểm toán v2 (Vực Tối):", audit_rov(midnight_samples, classify_v2))
```

**Đầu ra chuẩn khi chạy trên Pyodide:**
```text
Kiểm toán v1 (Vực Tối): {'TP': 2, 'FP': 4, 'TN': 2, 'FN': 2, 'accuracy': 40.0, 'precision': 33.3, 'recall': 50.0, 'fpr': 66.7, 'fp_alerts': ['DP-01 (Cá lồng đèn vực sâu, score=+0.448)', 'DP-02 (Sứa lược phát quang, score=+0.254)', 'DP-03 (Mực ma cà rồng, score=+0.336)', 'DP-04 (Cá rồng biển sâu, score=+0.384)'], 'fn_misses': ['DP-09 (Túi nylon đục bám bùn, score=+0.160)', 'DP-10 (Vải tổng hợp rách mục, score=+0.092)']}
Kiểm toán v2 (Vực Tối): {'TP': 4, 'FP': 0, 'TN': 6, 'FN': 0, 'accuracy': 100.0, 'precision': 100.0, 'recall': 100.0, 'fpr': 0.0, 'fp_alerts': [], 'fn_misses': []}
```

##### (d) Hệ thống phản hồi tức thì ra sao
- **Phản hồi đồ thị & trực quan:** Ngay khi chạy `v1`, 4 biểu tượng sinh vật phát quang (`DP-01` đến `DP-04`) bay thẳng vào ô đỏ `FP`, đồng hồ *FPR* nhảy lên `66,7%`, giúp người học thấy ngay: *2/3 số vật thể mà ROV v1 gắp lên thực ra là sinh vật sống!*
- **Xác thực đa tiêu chí khi chuyển sang `v2`:** Khi `classify_v2` chạy đạt `FP = 0`, `Recall = 100,0%` trên `midnight_samples` và giữ vững `Accuracy = 91,7%` trên `shallow_samples`, thanh tiến trình chuyển xanh ngọc.
- **Câu hỏi gài bẫy tích cực (Twist sang Z4):** Thay vì chúc mừng kiểu "Chúc mừng bạn đã tạo ra AI hoàn hảo 100%!", hệ thống hiển thị một tín hiệu cảnh báo tinh tế: *"Mô hình `v2` đạt 100% trên 10 mẫu Vực Tối. Bạn có sẵn sàng cho ROV tự hành xuống Rãnh Mariana (`5.000m–11.000m`) với điểm số đó không? Hãy kiểm thử áp lực ở `Z4`!"*

---

#### Chặng 4: `Z4 — Tầng Đáy Sâu / Rãnh Đại Dương (Abyssal & Hadal Trench · 4.000–11.000m): Notional Machine Lõi, Phân tích Biên Giới Hạn & Dự án Thám hiểm Tích hợp`

- **Bước chu trình:** `Bước 5 — Soi Chiếu Điểm Gãy & Chuyển Sang Notional Machine (Metaphor Breakpoint & Notional Machine Reveal)` kết hợp Dự án Thám hiểm Tích hợp
- **Loại nút:** `⬡ Hải Trình Thám Hiểm (Expedition Project)` & `◆ Trạm Tín Hiệu Khái Niệm (Briefing)` · **Tọa độ:** `R5-Z4 (4.000m – 10.890m)`

##### (a) Màn hình / Widget tương tác web hiển thị gì
1. **Bảng Giám Sát Dịch Chuyển Dữ Liệu — *Dataset Shift Radar* (Trên cùng):** So sánh song song giá trị trung bình và khoảng biến thiên (`min..max`) của `depth_m`, `biolum_lux`, `motion_mps` giữa tập huấn luyện nông (`Z1`) và luồng thực địa Vực Tối (`Z3`) — trực quan hóa bằng hai đường cong mật độ tách rời nhau (*Covariate Shift*).
2. **Buồng Thử Nghiệm Áp Lực Rãnh Mariana — *Hadal Edge-Case Stress Test* (Giữa trái):** Đưa mô hình `classify_v2` (vừa đạt 100% ở `Z3`) đối mặt 4 ca biên khắc nghiệt:
   - `DP-11`: **Sứa bóng ma khổng lồ (*Stygiomedusa gigantea*)** ở `3.200m` (`biolum_lux = 0.4`, bơi cực chậm) — nằm sát ranh giới quyết định!
   - `HD-01`: **Bọt biển thủy tinh (*Euplectella aspergillum*)** ở `5.200m` — **không di chuyển (`0.00 m/s`), không phát quang (`0.0 lux`), khung xương silica sắc cạnh (`0.80`)**!
   - `HD-02`: **Cá ốc rãnh Mariana (*Pseudoliparis swirei*)** ở `7.800m` (`biolum_lux = 0.0`, điểm sát biên `+0.105`).
   - `HD-03`: **Túi nhựa dùng 1 lần ở rãnh Mariana** (`10.890m` — mô phỏng phát hiện thực tế năm 2018 ở đáy rãnh Mariana).
3. **Trình Soạn Thẻ Minh Bạch Dữ Liệu & Đạo Đức — *ROV Data & Model Card Builder* (Giữa phải):** Lấy cảm hứng từ chuẩn *Datasheets for Datasets* (Gebru et al.) và *Model Cards* (Mitchell et al.), yêu cầu người học ghi rõ giới hạn vận hành (*Intended Use & Out-of-Scope*), nhóm sinh vật dễ bị tổn hại nhất, và quy trình người giám sát trong vòng lặp (*Human-in-the-Loop*).

##### (b) Người học làm gì
1. **Chạy thử áp lực & Chứng kiến thất bại tự tin thái quá (*Overconfident Failure*):** Chạy `classify_v2` trên 4 mẫu biên và chứng kiến `v2` gán nhãn `HD-01` (*Bọt biển thủy tinh sống hàng trăm năm*) là `"trash"` với điểm cực cao **`+0.800`** — dù vừa đạt 100% ở `Z3`!
2. **Thiết kế lớp phòng vệ `classify_v3_safe`:** Viết hàm bọc an toàn thêm hai chốt chặn kỹ thuật–đạo đức:
   - **Chốt chặn OOD Độ sâu (`depth_m > certified_max_depth`):** Nếu mẫu vượt ra ngoài vùng phân phối đã kiểm định (`> 4.000m`), tuyệt đối không cho ROV tự hành gắp mà trả về trạng thái `"review_required"`.
   - **Chốt chặn Biên Bất Định (`abs(score - threshold) < margin`):** Nếu điểm số rơi sát ranh giới quyết định (như `DP-11` với `|0.157 - 0.12| = 0.037 < 0.15`), tạm giữ cánh tay robot và gửi ảnh về tàu mẹ xác nhận.
3. **Soạn Thẻ Đạo Đức Dữ Liệu (JSON Model Card):** Hoàn thiện hồ sơ triển khai an toàn cho ROV AURA-05 (xác định ai chịu trách nhiệm pháp lý/sinh thái nếu gắp nhầm loài quý hiếm, quy định thu thập bổ sung dữ liệu đa tầng sâu, và cam kết công bố tỷ lệ `FPR` riêng từng tầng độ sâu thay vì chỉ khoe con số `Accuracy` gộp).

##### (c) Code Python & JSON Model Card thực sự chạy đúng trên Pyodide (đã kiểm chứng 100%)

```python
shallow_train_stats = [
    {"depth_m": 18, "biolum_lux": 0.0, "motion_mps": 0.65},
    {"depth_m": 45, "biolum_lux": 0.0, "motion_mps": 1.10},
    {"depth_m": 30, "biolum_lux": 0.0, "motion_mps": 0.50},
    {"depth_m": 60, "biolum_lux": 0.1, "motion_mps": 0.12},
    {"depth_m": 85, "biolum_lux": 0.0, "motion_mps": 0.42},
    {"depth_m": 24, "biolum_lux": 0.0, "motion_mps": 0.08},
    {"depth_m": 12, "biolum_lux": 0.0, "motion_mps": 0.05},
    {"depth_m": 25, "biolum_lux": 0.0, "motion_mps": 0.08},
    {"depth_m": 8,  "biolum_lux": 0.0, "motion_mps": 0.04},
    {"depth_m": 55, "biolum_lux": 0.0, "motion_mps": 0.02},
    {"depth_m": 110,"biolum_lux": 0.0, "motion_mps": 0.06},
    {"depth_m": 40, "biolum_lux": 0.0, "motion_mps": 0.03},
]

z4_stress_samples = [
    {"id": "DP-11", "name": "Sứa bóng ma khổng lồ", "depth_m": 3200, "length_cm": 95.0,
     "biolum_lux": 0.4, "edge_sharpness": 0.28, "motion_mps": 0.07, "label": "marine_life"},
    {"id": "HD-01", "name": "Bọt biển thủy tinh (Euplectella)", "depth_m": 5200, "length_cm": 30.0,
     "biolum_lux": 0.0, "edge_sharpness": 0.80, "motion_mps": 0.00, "label": "marine_life"},
    {"id": "HD-02", "name": "Cá ốc rãnh Mariana (Pseudoliparis)", "depth_m": 7800, "length_cm": 18.0,
     "biolum_lux": 0.0, "edge_sharpness": 0.24, "motion_mps": 0.15, "label": "marine_life"},
    {"id": "HD-03", "name": "Túi nhựa rãnh Mariana", "depth_m": 10890, "length_cm": 28.0,
     "biolum_lux": 0.0, "edge_sharpness": 0.34, "motion_mps": 0.02, "label": "trash"},
]

def summarize_feature(data, key):
    vals = [d[key] for d in data]
    return round(sum(vals) / len(vals), 2), min(vals), max(vals)

def classify_v2(specimen, threshold=0.12):
    trash_score = (
        (1.0 * specimen["edge_sharpness"])
        - (0.9 * specimen["motion_mps"])
        - (0.15 * specimen["biolum_lux"])
    )
    pred = "trash" if trash_score >= threshold else "marine_life"
    return round(trash_score, 3), pred

def classify_v3_safe(specimen, threshold=0.12, margin=0.15, certified_max_depth=4000):
    score, raw_pred = classify_v2(specimen, threshold=threshold)
    reasons = []
    if specimen["depth_m"] > certified_max_depth:
        reasons.append(f"OOD độ sâu ({specimen['depth_m']}m > {certified_max_depth}m)")
    if abs(score - threshold) < margin:
        reasons.append(f"Biên bất định (|score - θ| = {abs(score - threshold):.3f} < {margin})")
    if reasons:
        return score, "review_required", "; ".join(reasons)
    return score, raw_pred, "Đạt ngưỡng tự hành an toàn"

print("=== KIỂM TRA DỊCH CHUYỂN PHÂN PHỐI (TRAIN Z1 vs VỰC TỐI Z3) ===")
for feat in ["depth_m", "biolum_lux", "motion_mps"]:
    tr_mean, tr_min, tr_max = summarize_feature(shallow_train_stats, feat)
    print(f"Train Z1 | {feat:10s}: mean={tr_mean:6.2f} [{tr_min}..{tr_max}]")

print("\n=== KIỂM THỬ ÁP LỰC BIÊN & OOD (v2 vs v3_safe) ===")
for item in z4_stress_samples:
    sc2, pr2 = classify_v2(item)
    sc3, act3, note3 = classify_v3_safe(item)
    print(f"{item['id']} ({item['name']}): v2={pr2:11s} (score={sc2:+.3f}) -> v3={act3:15s} | {note3}")
```

**Đầu ra chuẩn khi chạy trên Pyodide:**
```text
=== KIỂM TRA DỊCH CHUYỂN PHÂN PHỐI (TRAIN Z1 vs VỰC TỐI Z3) ===
Train Z1 | depth_m   : mean= 42.67 [8..110]
Train Z1 | biolum_lux: mean=  0.01 [0.0..0.1]
Train Z1 | motion_mps: mean=  0.26 [0.02..1.1]

=== KIỂM THỬ ÁP LỰC BIÊN & OOD (v2 vs v3_safe) ===
DP-11 (Sứa bóng ma khổng lồ): v2=trash       (score=+0.157) -> v3=review_required | Biên bất định (|score - θ| = 0.037 < 0.15)
HD-01 (Bọt biển thủy tinh (Euplectella)): v2=trash       (score=+0.800) -> v3=review_required | OOD độ sâu (5200m > 4000m)
HD-02 (Cá ốc rãnh Mariana (Pseudoliparis)): v2=marine_life (score=+0.105) -> v3=review_required | OOD độ sâu (7800m > 4000m); Biên bất định (|score - θ| = 0.015 < 0.15)
HD-03 (Túi nhựa rãnh Mariana): v2=trash       (score=+0.322) -> v3=review_required | OOD độ sâu (10890m > 4000m)
```

*(Mẫu cấu trúc JSON của Thẻ Đạo Đức Dữ Liệu do người học xuất ra cuối chặng Z4)*:
```json
{
  "model_id": "AURA-05-CLASSIFIER-V3-SAFE",
  "certified_domain": {
    "depth_range_m": [0, 4000],
    "required_sensors": ["edge_sharpness", "motion_mps", "biolum_lux", "depth_m"]
  },
  "known_limitations": [
    "Sinh vật cố định có khung xương sắc cạnh và không phát quang (vd: cua nằm im, bọt biển thủy tinh) dễ gây False Positive tự tin cao.",
    "Không tự hành ở độ sâu > 4.000m do thiếu tập dữ liệu huấn luyện vùng Rãnh Đại Dương."
  ],
  "ethical_safeguard": "Áp dụng nguyên tắc phòng ngừa: chuyển trạng thái review_required (Human-in-the-Loop) cho mọi mẫu OOD hoặc nằm trong biên bất định |score - θ| < 0.15."
}
```

##### (d) Hệ thống phản hồi tức thì ra sao
- **Làm nổi bật phát hiện cốt lõi về `HD-01`:** Hệ thống chiếu song song hai thanh trạng thái của *Bọt biển thủy tinh*: thanh *Biên bất định* báo xanh (vì `score = +0.800` cách rất xa ngưỡng `0.12` — mô hình **cực kỳ tự tin nhưng vẫn sai hoàn toàn!**), chỉ có thanh *OOD Độ sâu* bật sáng giữ kẹp robot lại. Thông điệp sư phạm hiện ngay cạnh: *"Độ tự tin cao của điểm số không đồng nghĩa với độ chính xác ngoài vùng dữ liệu huấn luyện."*
- **Mở hộp `Điểm Gãy Ẩn Dụ` & Hoàn tất Hải đồ `R5`:** Khi người học hoàn thành `classify_v3_safe` và Thẻ Đạo Đức Dữ Liệu, toàn bộ cột độ sâu `R5-Z1 → R5-Z4` trên `Hải Đồ Sương Mù Đo Sâu & Sương Mù Phù Sa` sáng rực và thắp sáng gợi ý chạm vào `▲ Phao Tự Kiểm Chứng (Self-Check Buoy)` (vốn luôn mở tự do trên Hải đồ).

---

### 4. Kịch bản Xử lý Khi Người Học Vấp Lỗi (Zero-Penalty Scaffolding)

#### Lỗi điển hình của người mới ở `Z3` (Modify `audit_rov`)
Khi lần đầu lập trình ma trận nhầm lẫn (*Confusion Matrix*) với lớp dương (*Positive* = `"trash"` — ROV kích hoạt kẹp), sinh viên và người chuyển ngành cực kỳ hay mắc lỗi **đảo ngược `FP` (False Positive) và `FN` (False Negative)** do nhầm trục: họ nhìn thấy `actual == "trash"` (gắn chữ "Positive" trong đầu với *nhãn thực tế* thay vì *dự đoán của mô hình*) nên viết:

```python
# Mã nguồn mắc lỗi điển hình của người mới (đảo ngược nhánh đếm FP và FN):
def audit_rov_buggy(dataset, classifier_fn):
    tp = fp = tn = fn = 0
    for item in dataset:
        _, pred = classifier_fn(item)
        actual = item["label"]
        if pred == "trash" and actual == "trash":
            tp += 1
        elif pred == "marine_life" and actual == "marine_life":
            tn += 1
        elif actual == "trash":
            fp += 1   # LỖI: thực tế là rác nhưng máy đoán sinh vật -> phải là FN (bỏ sót rác)!
        else:
            fn += 1   # LỖI: thực tế là sinh vật nhưng máy đoán là rác -> phải là FP (gắp nhầm sinh vật)!
    return {"TP": tp, "FP": fp, "TN": tn, "FN": fn}
```

#### Bước A — Phát hiện lỗi không trừng phạt (*Zero-Penalty Cognitive Dissonance*)
Hệ thống **không** hiện thông báo đỏ *"SAI! -10 điểm"* hay khóa nút chạy. Thay vào đó, Pyodide chạy thử đoạn mã của người học trên 4 mẫu đầu tiên của `midnight_samples` (`DP-01` đến `DP-04` — đều là sinh vật biển sâu phát quang bị `v1` dự đoán là `"trash"`), và trình diễn một **xung đột trực quan không thể bỏ qua**:
- **Khung Camera mô phỏng ROV:** Chiếu cảnh cánh tay robot vừa gắp liên tiếp **4 sinh vật sống** (cá lồng đèn, sứa lược, mực ma cà rồng, cá rồng) vào thùng rác!
- **Bảng đồng hồ kết quả từ mã của người học:** Báo `TP = 0 | FP (Gắp nhầm sinh vật) = 0 | TN = 0 | FN (Bỏ sót rác) = 4`! (Trên đủ 10 mẫu: báo `FP = 2, FN = 4` thay vì `FP = 4, FN = 2`.)
- **Gợi ý mềm không đánh giá con người:** *"Camera ROV vừa ghi nhận 4 sinh vật bị gắp nhầm, nhưng đồng hồ `FP` từ mã của bạn lại đang hiển thị `0`. Có sự lệch pha giữa logic đếm và hành động của ROV — bạn muốn kiểm tra lại hay thả Phao Hỗ Trợ?"*

#### Bước B — Kích hoạt `Phao Ghép Khối Thích Ứng & Trợ Lý Lặn Socratic (Adaptive Parsons-as-Help & Socratic Dive Companion)`
Sau 2 lần chạy lặp cùng cấu trúc lỗi (hoặc ngay khi người học chủ động bấm nút **"Thả Phao Hỗ Trợ"** — hoàn toàn **0 hình phạt** về điểm số hay huy hiệu), hai lớp hỗ trợ mở song song bên cạnh trình soạn thảo:

1. **Phao Ghép Khối Thích Ứng (*Adaptive Parsons-as-Help*):**
   - **Thích ứng Mức 1 (Micro-Parsons phạm vi hẹp):** Hệ thống chỉ trích riêng 4 nhánh `if/elif/else` ra một khung ghép khối độc lập gồm 6 mảnh lệnh Python (trong đó cố tình đặt 1 cặp mảnh nhiễu đảo `fp += 1` / `fn += 1`) gắn kèm nhãn biểu tượng hành động ROV (`[Kẹp gắp sinh vật]` / `[Bỏ qua rác]`).
   - **Thích ứng Mức 2 (Giảm tải nhận thức nếu vẫn bí sau 2 lần ghép):** Tự động khóa cố định hai nhánh đúng (`tp` và `tn`), loại bỏ khối nhiễu thừa, chỉ còn lại 2 cặp ghép nối trực quan giữa điều kiện `(pred, actual)` và biến đếm `(fp, fn)`.
   - **Nguyên tắc phai dần (*Faded Scaffolding*):** Khi người học ghép đúng trên phao Parsons, hệ thống **không tự động ghi đè mã nguồn**; phao chỉ giữ ở cột tham chiếu trong 30 giây để người học tự tay gõ sửa lại nhánh `elif` trong Pyodide IDE và tự nhấn Run kiểm chứng.

2. **Hội thoại dẫn dắt 3 lượt từ Trợ Lý Lặn Socratic (*Socratic Dive Companion* — CHỈ hỏi dẫn dắt, tuyệt đối KHÔNG đưa đáp án):**
   - **Lượt 1 (Neo vào 1 mẫu vật cụ thể để dò vết):**  
     > *"Hãy cùng dò tay đúng một mẫu vật nhé: với cá lồng đèn `DP-01`, biến `actual` đang là `"marine_life"` còn biến `pred` của ROV là `"trash"`. Nếu bạn đi từng dòng từ trên xuống qua 4 nhánh `if / elif / else` hiện tại trong mã của mình, chương trình sẽ dừng lại ở nhánh nào và cộng 1 vào biến nào?"*
   - **Lượt 2 (Tách nghĩa hai thành tố *False* và *Positive*):**  
     > *"Chính xác, nó đang cộng vào `fn`! Bây giờ hãy nhìn kỹ tên gọi **False Positive** và **False Negative**: trong bài toán kích hoạt kẹp thu gom rác, chữ **Positive / Negative** đang mô tả quyết định mà **ROV dự đoán (`pred`)**, hay mô tả bản chất thật ngoài đại dương (`actual`)? Khi ROV quyết định gắp `DP-01`, nó đã phát tín hiệu 'CÓ RÁC' (Positive) hay 'KHÔNG RÁC' (Negative)?"*
   - **Lượt 3 (Kiểm chứng đối xứng & Tự sửa mã):**  
     > *"Tuyệt vời! Vậy nếu đối chiếu ngược lại với túi nylon bám bùn `DP-09` (`actual = "trash"`, nhưng ROV đoán `pred = "marine_life"` và bỏ qua không gắp), theo cách đặt tên vừa rồi thì đó là báo động sai kiểu nào — và bạn cần đổi điều kiện của nhánh `elif` thứ ba theo biến `pred` hay `actual` để đồng hồ trên màn hình khớp với camera ROV?"*

Ngay khi người học tự sửa `elif pred == "trash" and actual == "marine_life": fp += 1`, bảng Confusion Matrix lập tức khớp 100% với camera ROV (`FP = 4, FN = 2`), và hệ thống ghi nhận vào Nhật ký Lặn một dấu mốc tích cực: *"Đã tự phát hiện & tháo gỡ nhầm lẫn trục `pred` vs `actual` trong Ma trận Nhầm Lẫn."*

---

### 5. Điểm Gãy Ẩn dụ & Chuyển sang Notional Machine (Misconception Guardrail)

**Vị trí trong chu trình:** `Bước 5 — Soi Chiếu Điểm Gãy & Chuyển Sang Notional Machine (Metaphor Breakpoint & Notional Machine Reveal)` · **Nút:** `◆ Trạm Tín Hiệu Khái Niệm (Briefing)` (`R5-Z4`)

> [!WARNING]
> ### HỘP ĐIỂM GÃY ẨN DỤ (Metaphor Breakpoint)
> **Nơi ẩn dụ *"Kính lặn cảm biến của ROV nhìn và học nhận diện con cá"* BỊ GÃY:**  
> Ở `Z1–Z3`, chúng ta dùng ẩn dụ ROV *"nhìn đại dương qua kính lặn"* để dễ nhập môn. Nhưng kết quả từ **Bọt biển thủy tinh (`HD-01`)** và **Cá lồng đèn (`DP-01`)** đã chứng minh ẩn dụ này sụp đổ hoàn toàn ở mức sâu hơn:
>
> 1. **Mô hình AI KHÔNG hề "nhìn thấy" hay "hiểu" con cá như một nhà hải dương học.** Nó không có khái niệm sinh học về sự sống, vây, mang hay hệ sinh thái. Nó chỉ nhìn thấy một **vector số hữu hạn** — ví dụ `HD-01` bị rút gọn trần trụi thành `[edge=0.80, motion=0.00, biolum=0.0]`, giống hệt vector của một chai nhựa nằm im dưới đáy biển!
> 2. **Mô hình AI KHÔNG "suy luận theo lẽ thường", nó chỉ tối ưu một ranh giới thống kê/hình học trên dữ liệu huấn luyện.** Khi tập huấn luyện `Z1` chỉ chứa mẫu ở độ sâu `8–110m`, mô hình học một "đường tắt thống kê" (*shortcut learning*): *"đứng yên + cạnh sắc = rác"*. Ra khỏi vùng nước nông, đường tắt ấy lập tức phản chủ mà mô hình **vẫn trả về điểm số cực kỳ tự tin** (`+0.800`).
> 3. **Phân biệt rõ Quy tắc đặt trọng số thủ công (*Rule-based Linear Heuristic*) với Mô hình Học máy khớp dữ liệu (*Data-Fitted ML Model*):** Ở `Z2–Z3`, các trọng số trong `classify_v1/v2` (`[1.0, -0.9, -0.15]`) được kỹ sư tinh chỉnh thủ công để bạn hiểu *cơ chế tính điểm tuyến tính* bên trong; còn trong Học máy thực thụ (Hồi quy Logistic, SVM, Mạng nơ-ron), thuật toán tối ưu (như Gradient Descent) sẽ **tự động tìm bộ trọng số** tối thiểu hóa hàm mất mát trên tập dữ liệu huấn luyện — và chính vì vậy, mọi thiên kiến trong dữ liệu huấn luyện sẽ được khuếch đại tự động vào trọng số.
>
> 4. **Dữ liệu KHÔNG tự nó "khách quan".** Mọi quyết định của con người — lặn quay ở độ sâu nào, chọn trích xuất 3 đặc trưng nào, bỏ quên đặc trưng nào, định nghĩa nhãn `"trash"` ra sao — đều được mã hóa âm thầm thành **thiên kiến hệ thống (*systemic bias*)** bên trong mô hình.

#### Chuyển sang Notional Machine Lõi của Bộ Phân Loại Dựa Trên Đặc Trưng

Sau khi tháo bỏ ẩn dụ bề mặt, hệ thống hiển thị mô hình máy khái niệm (*Notional Machine*) chuẩn xác theo 5 tầng biến đổi dữ liệu:

```text
[1. THẾ GIỚI THỰC]        [2. LẤY MẪU & CẢM BIẾN]        [3. BIỂU DIỄN VECTOR ĐẶC TRƯNG]
  Hệ sinh thái biển    ──▶  Camera, Sonar, Quang kế   ──▶  x = [x₁, x₂, x₃] ∈ ℝ³
  (vô hạn chiều thực)       (Nguy cơ: Sampling Bias        (Mất thông tin không đo được:
                             & Covariate Shift)             mô sống, cấu trúc sinh học...)
                                                                      │
                                                                      ▼
[5. TÁC ĐỘNG & ĐẠO ĐỨC]   [4. HÀM ĐIỂM SỐ & RANH GIỚI QUYẾT ĐỊNH]
  Kẹp ROV / Human Review ◀── s(x) = w₁·x₁ + w₂·x₂ + w₃·x₃  so sánh với ngưỡng θ
  (Đánh đổi FP vs FN,         • Nếu ngoài miền chứng nhận (OOD) hoặc |s(x) − θ| < δ:
   Trách nhiệm sinh thái)       từ chối tự hành ("review_required")
```

Về mặt toán học sơ cấp, mọi bộ phân loại tuyến tính trong `Z2–Z4` đều vận hành theo đúng một cơ chế thống nhất: ánh xạ mẫu vật sang vector số hóa $\mathbf{x} = (x_{\text{edge}}, x_{\text{motion}}, x_{\text{biolum}})$, tính tổng có trọng số:

$$s(\mathbf{x}) = w_1 x_{\text{edge}} + w_2 x_{\text{motion}} + w_3 x_{\text{biolum}}$$

rồi cắt không gian đặc trưng bằng một siêu phẳng ranh giới $s(\mathbf{x}) = \theta$. Mọi điểm nằm một phía mặt phẳng đều nhận cùng nhãn `"trash"` bất kể bản chất sinh học thực sự là gì.

#### Bảng Rào Chắn Ngộ Nhận (Misconception Guardrail)

| Ngộ nhận phổ biến của người học | Bằng chứng "bẻ gãy" từ chính thí nghiệm ROV | Tư duy *Notional Machine* & Kỹ thuật chuẩn |
| :--- | :--- | :--- |
| **"AI nhìn ảnh con cá rồi hiểu đó là sinh vật sống."** | `HD-01` (Bọt biển thủy tinh) có `[edge=0.80, motion=0.00, biolum=0.0]` nên bị `v2` gán `"trash"` với điểm `+0.800`. | Mô hình chỉ thao tác trên **vector đặc trưng số hóa** do cảm biến trích xuất; hai vật thể hoàn toàn khác nhau ngoài đời nhưng trùng vector đặc trưng là **không thể phân biệt** đối với mô hình. |
| **"Độ chính xác 92% nghĩa là mô hình đã đủ tin cậy để triển khai rộng rãi."** | `v1` đạt `91,7%` ở `Z1 (0–200m)` nhưng sụp xuống `40,0%` và `FPR = 66,7%` ngay khi lặn xuống `Z3 (1.450–3.700m)`. | *Accuracy* chỉ phản ánh phân phối của tập kiểm thử hiện tại. Khi môi trường thay đổi (*Dataset Shift / Covariate Shift*), hiệu năng có thể sụp đổ âm thầm; luôn phải tách đánh giá theo phân khúc (*subgroup evaluation*) và theo dõi riêng `FP`/`FN`. |
| **"Chỉ cần nâng cấp mô hình hoặc tăng kích thước dữ liệu vùng nông lên 10.000 ảnh là hết lỗi."** | Dù tăng lên 10.000 ảnh ban ngày ở `0–200m`, cột `biolum_lux` vẫn gần bằng `0` và sinh vật Vực Tối vẫn vắng mặt hoàn toàn. | Tăng số lượng mẫu trong cùng vùng thiên kiến **không xóa được Sampling Bias** mà chỉ khuếch đại sự tự tin sai lệch; phải mở rộng độ phủ phân phối dữ liệu và chọn đặc trưng mang thông tin phân biệt theo miền. |
| **"Chỉnh ngưỡng chỉ là tối ưu toán học, không liên quan đạo đức."** | Hạ ngưỡng để tăng *Recall* dọn sạch rác làm tăng nguy cơ *False Positive* phá hủy sinh vật quý hiếm không thể phục hồi. | Lựa chọn ngưỡng quyết định, hàm mất mát và vùng từ chối tự hành (*abstention*) là **quyết định giá trị & đạo đức**: chi phí của 1 `FP` (giết sinh vật quý hiếm) và 1 `FN` (bỏ sót 1 túi rác) hoàn toàn bất đối xứng. |

---

### 6. Tự Kiểm Chứng (Self-Verification Buoy), Thẻ Nhật Ký Lặn & Gợi Ý Hải Lưu Kế Tiếp

**Vị trí trong chu trình:** `Bước 6 — Ghi Nhật Ký Lặn & Neo Phao Ôn Tập (Dive Log Reflection & Active Recall Buoy)` · **Nút:** `▲ Phao Tự Kiểm Chứng (Self-Check Buoy)` (`R5-Z4`)

#### 6.1. Phao Tự Kiểm Chứng (`▲ Phao Tự Kiểm Chứng (Self-Check Buoy)`)
4 thử thách ngắn tự kiểm chứng (không tính điểm trừng phạt, trả phản hồi giải thích tức thì cho mọi lựa chọn và cho phép làm lại thoải mái):

1. **Kiểm chứng Vector & Ranh Giới (Áp dụng):** Một loài cua tuyết đáy sâu có `edge_sharpness = 0.65`, `motion_mps = 0.10`, `biolum_lux = 0.0`, `depth_m = 2.600`. Với `classify_v2` ($w = [1.0, -0.9, -0.15]$, $\theta = 0.12$), giá trị `trash_score` bằng bao nhiêu và ROV sẽ làm gì?  
   *Điểm neo tự đối chiếu:* $s = 0.65 - 0.09 - 0.0 = +0.560 \ge 0.12$ → ROV dự đoán nhầm `"trash"` (`FP`), dù độ sâu vẫn nằm trong `<= 4.000m` và điểm vượt xa biên bất định (`0.560 - 0.12 = 0.440 >= 0.15`). Điều này cho thấy ngay cả trong miền độ sâu đã chứng nhận, vẫn cần bổ sung đặc trưng mới (ví dụ nhiệt độ sinh học/phổ chất hữu cơ) chứ không thể chỉ dựa vào 3 đặc trưng cũ.
2. **Kiểm chứng Ma Trận Nhầm Lẫn & Đánh Đổi Sinh Thái (Phân tích):** Nếu một đội kỹ sư điều chỉnh ROV theo mục tiêu **"Ưu tiên tuyệt đối không bao giờ gắp nhầm sinh vật quý hiếm (`FP -> 0`), chấp nhận để lọt một phần rác bám bùn"**, họ nên điều chỉnh ngưỡng `threshold` theo hướng nào và chỉ số nào có khả năng tăng/giảm?  
   *Điểm neo tự đối chiếu:* **Tăng `threshold`** lên cao hơn → *Precision* tăng và *FPR* giảm (ít gắp nhầm sinh vật hơn), đánh đổi bằng việc *FN* tăng nên *Recall* giảm (bỏ sót nhiều rác khó nhận diện hơn).
3. **Kiểm chứng Chẩn Đoán Dataset Shift (Đánh giá):** Báo cáo giám sát tuần mới cho thấy `depth_m` trung bình của ROV không đổi (`~2.400m`), nhưng giá trị trung bình `edge_sharpness` của rác đột ngột giảm từ `0.55` xuống `0.24` do bão biển làm rác bị phủ dày trầm tích. Hiện tượng gì đang xảy ra và ảnh hưởng trực tiếp tới ô nào trong Confusion Matrix?  
   *Điểm neo tự đối chiếu:* *Dataset Shift / Covariate Shift* ngay trong cùng tầng độ sâu; vì `edge_sharpness` giảm mạnh nên điểm `trash_score` của rác tụt xuống dưới ngưỡng, làm tăng vọt **`FN` (Bỏ sót rác thải)** và kéo giảm *Recall*.
4. **Kiểm chứng Đạo Đức Dữ Liệu (Ra quyết định):** Nhà tài trợ yêu cầu tắt cơ chế `"review_required"` ở độ sâu `> 4.000m` để ROV dọn rác nhanh gấp đôi nhằm kịp báo cáo truyền thông. Dựa trên *Notional Machine* và dữ liệu `HD-01`, bạn trình bày 2 lập luận phản biện dựa trên bằng chứng nào?  
   *Điểm neo tự đối chiếu:* (1) Ngoài `4.000m` là vùng OOD chưa có dữ liệu kiểm định nên điểm số cao (như `+0.800` của bọt biển thủy tinh) hoàn toàn không bảo đảm độ đúng; (2) Thiệt hại `FP` trên hệ sinh thái rãnh sâu có chu kỳ sinh trưởng hàng trăm năm là bất khả nghịch, vi phạm nguyên tắc phòng ngừa và trách nhiệm giải trình dữ liệu.

#### 6.2. Thẻ Nhật Ký Lặn (*Dive Log Reflection*) & Nhắc Ôn Tập Ngắt Quãng (*Spaced Repetition* + Sương Mù Phù Sa)

- **Ghi chú phản tư cá nhân (3 câu ngắn lưu vào Nhật ký Lặn):**
  1. *Khoảnh khắc "vỡ òa" lớn nhất:* Chi tiết dữ liệu hoặc dòng code nào khiến bạn nhận ra rõ nhất sự khác biệt giữa "AI hiểu vật thể" và "AI tính điểm trên đặc trưng số"?
  2. *Điểm tự gỡ lỗi:* Nếu có lần chạy ra kết quả bất ngờ (như đảo `FP`/`FN` hoặc chỉnh ngưỡng quá tay), bạn đã dùng bằng chứng nào để tự phát hiện?
  3. *Liên hệ thực tế ngoài đại dương:* Hãy kể tên **1 hệ thống AI ngoài đời thực** (y tế, tuyển dụng, xe tự lái, kiểm duyệt nội dung...) nơi *Sampling Bias* hoặc *Dataset Shift* có thể gây ra hậu quả tương tự sự cố ROV AURA-05.

- **Cơ chế `Hải Đồ Sương Mù Đo Sâu & Sương Mù Phù Sa (Bathymetric Fog-of-War & Memory Decay Haze)`:**  
  Theo thời gian không tương tác, một lớp **"Sương Mù Phù Sa"** (*Memory Decay Haze*) mỏng sẽ dần lắng nhẹ lên trạm `R5` trên bản đồ (chỉ mang tính nhắc nhớ trực quan, **không bao giờ khóa lại trạm**). Người học chỉ cần trả lời 1 thẻ *Active Recall* mất 60 giây ở các mốc sau để dòng nước trong trở lại:

| Mốc ôn tập | Thẻ Truy Hồi Chủ Động (*Active Recall Prompt*) | Tiêu chí tự đối chiếu nhanh |
| :--- | :--- | :--- |
| **+1 ngày** *(Củng cố trí nhớ ngắn hạn)* | Không mở lại code: hãy phân biệt **False Positive** và **False Negative** trong bài toán ROV bằng đúng 2 yếu tố: `pred` là gì, `actual` là gì, và hậu quả vật lý ngoài đại dương là gì? | Nêu đúng: **FP** = `pred="trash"`, `actual="marine_life"` → gắp nhầm sinh vật sống; **FN** = `pred="marine_life"`, `actual="trash"` → bỏ sót rác. Chữ Positive/Negative luôn đi theo **`pred`**. |
| **+3 ngày** *(Chuyển giao sang tình huống mới)* | Một ứng dụng AI chẩn đoán bệnh ngoài da được huấn luyện với 95% ảnh chụp từ bệnh viện có ánh sáng phòng khám chuẩn và một tông da duy nhất, đạt *Accuracy* 94% trong phòng thí nghiệm. Dùng hai khái niệm đã học ở `R5` để dự đoán rủi ro khi triển khai toàn cầu và đề xuất 1 chốt chặn an toàn kiểu `v3_safe`. | Gọi đúng tên **Sampling Bias** (thiên kiến lấy mẫu tập huấn luyện) và **Dataset Shift** (dịch chuyển ánh sáng/phân phối da ngoài thực tế); đề xuất kiểm thử phân tầng theo từng nhóm và cơ chế `review_required` (chuyển bác sĩ xem xét) khi độ bất định cao hoặc ảnh ngoài phân phối. |
| **+7 ngày** *(Củng cố Notional Machine & Phản biện)* | Vì sao một bộ phân loại tuyến tính đạt `100%` trên tập kiểm thử `Z3` vẫn có thể gán nhãn sai `HD-01` (*Bọt biển thủy tinh*) với điểm số cực kỳ tự tin (`+0.800`)? Giải thích bằng sơ đồ *Notional Machine* (không dùng ẩn dụ "AI nhìn nhầm"). | Giải thích đủ 3 mắt xích: (1) Mất thông tin khi nén thực thể thành vector đặc trưng hữu hạn; (2) Điểm số chỉ đo khoảng cách hình học tới siêu phẳng phân tách $s(\mathbf{x}) = \theta$, không đo mức độ hiểu biết hay khả năng gặp loài mới; (3) Vượt ra ngoài miền phân phối dữ liệu huấn luyện (OOD). |
| **+21 ngày** *(Chuyển giao xa xuyên vùng)* | Thiết kế một hàm bọc an toàn OOD & biên bất định (không dùng Parsons) cho bài toán phát hiện gian lận giao dịch tài chính (`R5` kết nối `R3`/`R4`), chỉ rõ sự khác nhau giữa đặt trọng số thủ công và khớp trọng số từ dữ liệu huấn luyện, cùng chiến lược giảm `FP` hay `FN` tùy tác động thực tế. | Chuyển giao thành công Notional Machine sang miền ngoài đại dương; lập luận đúng đánh đổi Precision/Recall và cơ chế *Human-in-the-Loop* cho dữ liệu ngoài phân phối. |

#### 6.3. Gợi Ý Hải Lưu Kế Tiếp (`Hải Lưu Gợi Ý Mềm — Soft Currents & Recommended Routes`)

Giữ vững tinh thần **Đại Dương Mở Phi Tuyến Tính** của `DEEP-CS`, hệ thống không ép người học đi theo một đường thẳng duy nhất mà hiển thị **5 dòng hải lưu mềm** trên `Vệt Hải Trình & La Bàn Toàn Cảnh (Dive Trail Breadcrumb & Overview Mini-Map)` để người học tự chọn hướng lặn tiếp theo tùy theo hứng thú và kết quả tự kiểm chứng:

| Dòng Hải Lưu | Đích đến trên Hệ Tọa Độ Hải Dương | Gợi ý phù hợp với bạn nếu... |
| :--- | :--- | :--- |
| **Hải lưu A — Đào sâu Lõi AI** *(Khuyên dùng nếu hào hứng với mô hình học máy)* | `R5 — Vùng Biển Sinh Thái Dữ Liệu (Pelagic Data Gyre): Dữ liệu Thực tế & AI Nhập môn` *(Trạm kế tiếp `R5-Z3–Z4`: Tự động học trọng số — k-NN, Decision Tree & Cân bằng tập dữ liệu)* | Bạn muốn vượt qua việc tự chọn tay trọng số `[1.0, -0.9, -0.15]` và khám phá cách thuật toán tự động tối ưu ranh giới quyết định từ dữ liệu đa chiều. |
| **Hải lưu B — Truy nguồn Cảm Biến & Ảnh Số** | `R1 — Vịnh Tín Hiệu (Signal Bay): Biểu diễn Thông tin & Tư duy Số` *(Tầng `Z2–Z3`: Biểu diễn Ảnh Ma trận Pixel RGB & Bộ lọc Cạnh)* | Bạn tò mò: con số `edge_sharpness = 0.80` thực sự được tính ra từ lưới pixel nhị phân của camera ROV bằng cách nào? |
| **Hải lưu C — Mở rộng Quy Mô Dữ Liệu** | `R3 — Rạn San Hô Lưu Trữ (Memory Reef): Cấu trúc Dữ liệu & Trạng thái Bộ nhớ` *(Tầng `Z2–Z3`: List, Dictionary, Bảng băm & Lọc dữ liệu lớn)* | Bạn muốn luyện thao tác mượt hơn với `list`/`dict` Python hoặc tối ưu việc lưu trữ, tra cứu khi ROV thu về 500.000 bản ghi cảm biến thay vì 10 mẫu. |
| **Hải lưu D — Truyền Tin & An Toàn Dữ Liệu ROV** | `R4 — Hành Lang Cáp Ngầm (Abyssal Cable Trench): Mạng Máy tính, Web & An toàn Truyền tin` *(Tầng `Z2–Z4`: Gói tin, Tính toàn vẹn dữ liệu & Nguy cơ đầu độc dữ liệu — Data Poisoning)* | Bạn quan tâm điều gì xảy ra khi dữ liệu nhãn gửi từ tàu mẹ xuống ROV qua cáp quang ngầm bị nhiễu hoặc bị kẻ xấu chỉnh sửa nhãn huấn luyện. |
| **Hải lưu E — Củng cố Luồng Điều Khiển** | `R2 — Eo Biển Dòng Chảy (Current Strait): Thuật toán & Luồng Điều khiển Lập trình` *(Tầng `Z2–Z3`: Vòng lặp lồng nhau, Tách hàm & Kiểm thử điều kiện biên)* | Bạn cảm thấy còn lúng túng khi viết các nhánh `if/elif/else` phức tạp trong `audit_rov` và muốn luyện vững tư duy cấu trúc thuật toán trước khi đi tiếp. |
