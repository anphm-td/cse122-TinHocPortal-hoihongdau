# Bản đồ Đại dương Mở ↔ Tin học (DEEP-CS Open Ocean Map)

> **Thuộc hệ thống:** `DEEP-CS v2.0 — Phương pháp Hải Trình Đại Dương Mở có Ràng Buộc (Depth-Encoded Exploratory Pedagogy for Computer Science)`  
> **Mục đích tài liệu:** Đặc tả toàn bộ bản đồ tri thức Tin học & Lập trình cơ bản 2 chiều (`5 Vùng Biển × 4 Tầng Độ Sâu = 20 Trạm Lặn chuẩn`), hệ thống tọa độ 2 cấp, chốt ràng buộc mở khóa DAG + 4 tuyến Hải Lưu Gợi Ý và đặc tả trải nghiệm điều hướng không gian trên web tương tác. *(Xem chi tiết thuật toán DAG 24 cạnh cứng, Trình Tự Tạo Lộ Trình và kiểm toán độ phức tạp Hick–Hyman/Cowan tại [08-rang-buoc-lo-trinh-va-phan-tich-do-phuc-tap.md](./08-rang-buoc-lo-trinh-va-phan-tich-do-phuc-tap.md).)*

---

## 1. Hệ Tọa Độ & Ngôn ngữ Thị giác của Hải Đồ

### 1.1. Quy ước Tọa độ & Khí quyển Độ sâu

Mỗi Trạm Lặn trên Bản đồ Đại dương Mở được định danh duy nhất theo quy chuẩn 2 cấp toàn hệ thống:
- **Trạm chuẩn (20 trạm trên Hải đồ 2D):** **`[Mã Vùng]-[Mã Tầng]`** (`R1-Z1` đến `R5-Z4`).
- **Nút tương tác con bên trong Trạm (dùng trong các Kịch bản bài học chuyên sâu):** **`[Mã Vùng]-[Mã Tầng]-[Mã Nút]`** (`B` = Briefing `◆`, `S` = Unplugged Sim `◎`, `L` = PRIMM Lab `●`, `E` = Expedition Project `⬡`, `C` = Self-Check Buoy `▲`; ví dụ: `R2-Z1-S01`, `R4-Z3-L02`, `R5-Z4-E01`).

Mỗi Trạm Lặn gắn cặp tọa độ **`[Mã Vùng]-[Mã Tầng]`** kèm độ sâu danh định bằng mét (`m`), vừa tạo cảm giác thám hiểm chân thực (cảm hứng từ *The Deep Sea* của Neal.fun và bản đồ đo sâu đa tia *NOAA Ocean Exploration*), vừa báo ngay tầng trừu tượng Tin học của trạm:

- **Trục ngang — 5 Vùng Biển (`R1` → `R5`):** Chọn *chủ đề Tin học* muốn khám phá.
- **Trục dọc — 4 Tầng Độ Sâu (`Z1` → `Z4`):** Chọn *mức độ trừu tượng & cường độ lập trình* muốn thử sức (`0m` ở mặt nước → `11.000m` tại Rãnh Đáy Sâu).

| Tầng Độ Sâu | Dải độ sâu (`m`) | Bảng màu Khí quyển Web (Bathymetric Ramp) | Ý nghĩa Sư phạm Tức thì |
| :--- | :---: | :--- | :--- |
| **`Z1 — Tầng Mặt Trời`** | `0 – 200m` | Xanh ngọc sáng → Lam biển nông | Không viết code · Mô phỏng trực quan Unplugged |
| **`Z2 — Tầng Chạng Vạng`** | `200 – 1.000m` | Lam thẫm → Chàm sâu | Đọc mã · Dự đoán · Dò vết · Ghép khối Parsons |
| **`Z3 — Tầng Vực Tối`** | `1.000 – 4.000m` | Xanh đen đậm · Tuyết biển nhẹ | Biến đổi & Tự viết Python trên Pyodide + Parsons-as-Help |
| **`Z4 — Tầng Đáy Sâu / Rãnh Đại Dương`** | `4.000 – 11.000m` | Đen rãnh biển · Đường đồng mức phát quang | Notional Machine lõi · Phân tích biên giới hạn · Dự án Thám hiểm |

### 1.2. Ba Trạng thái Trạm Tinh gọn trên Hải Đồ (v2.0 — Giảm tải Nhận thức)

Để đạt chuẩn trí nhớ làm việc Cowan ($4 \pm 1$) và bảo vệ nền tảng người mới bằng **Chốt Ràng buộc Tiền đề (DAG)**, trên bề mặt Hải đồ chỉ hiển thị **3 trạng thái trực quan rõ ràng** (thay cho 4 lớp sương mù phức tạp ở v1.0):

1. **`🔒 Đang khóa` (*Locked — Chưa đủ Chốt Tiền đề*):** Chưa hoàn thành hoặc chưa miễn trừ các trạm nền bắt buộc (tối đa 2 chốt cứng/trạm). Người học vẫn đọc được tên, mục tiêu và có 2 nút 1-nhấp: **"Thêm vào Lộ trình của tôi"** (tự vạch đường ngắn nhất mở khóa) hoặc **"Kiểm tra Miễn trừ 3 phút (*Sonar Exemption*)"** cho người đã có nền tảng.
2. **`🟢 Sẵn sàng lặn` (*Active Frontier — Đủ Chốt Mở Khóa*):** Trạm đang mở sẵn (khởi đầu đúng `3` cửa `R1-Z1`, `R2-Z1`, `R3-Z1`; xuyên suốt hành trình luôn nằm gọn trong `3–5` trạm để triệt tiêu tê liệt lựa chọn). Nếu đang làm dở, viền nút phát nhịp sóng sonar nhẹ và tự lưu qua `localStorage`.
3. **`✅ Đã hoàn thành` (*Surveyed High-Res*):** Đã vượt qua điều kiện qua trạm và ghi *Nhật ký Lặn* — tự động mở khóa các trạm phụ thuộc phía sau và làm sáng địa hình đo sâu màu sắc chuẩn NOAA. *(Sau `7–14 ngày` không ôn, nút hiện thêm một chấm nhỏ màu cát — **Sương Mù Phù Sa / Memory Decay Haze** — mời làm thẻ ôn 60 giây, không bao giờ khóa lại trạm đã mở).*

### 1.3. Ký hiệu Loại Nút trên Hải Đồ (`3 Ký hiệu Người học` / `5 Ký hiệu Hệ thống`)

- **Trên giao diện Người học (v2.0 — chỉ 3 ký hiệu chính trên Bản đồ):**
  - `◎` **Khám phá (*Unplugged Sim*):** Mô phỏng trực quan không cú pháp tại `Z1`.
  - `●` **Thực hành Code (*PRIMM Lab*):** Đọc–đoán–dò vết–sửa–viết Python trên trình duyệt tại `Z2`–`Z3`.
  - `⬡` **Dự án Đáy Sâu (*Expedition Project*):** Dự án tích hợp & X-Quang Notional Machine tại `Z4`.
- **Hai nút hỗ trợ nhúng tự động bên trong mỗi trạm (ẩn khỏi lưới chính để giảm 40% mật độ ký hiệu):**
  - `◆` *Trạm Tín Hiệu Khái Niệm (Briefing)* — tích hợp thành màn mở đầu 1–2 phút của mỗi trạm.
  - `▲` *Phao Tự Kiểm Chứng (Self-Check Buoy)* — tích hợp thành cổng xác nhận qua trạm & thẻ ôn tập `1–3–7–21 ngày`.

---

## 2. Hải Đồ Tổng Thể 2D & Mạng Hải Lưu Phụ Thuộc Mềm

Sơ đồ dưới đây mô tả đồng thời **20 Trạm Lặn chuẩn** (`R1-Z1` đến `R5-Z4`), các **Phao Tự Kiểm Chứng (`▲`)** đặt tại giao điểm tầng, và các **Hải Lưu Gợi Ý Mềm** (mũi tên đứt nét `-.->` — thể hiện quan hệ khái niệm gợi ý, tuyệt đối không phải khóa cứng):

```mermaid
flowchart TD
    subgraph R1["R1 — Vịnh Tín Hiệu: Biểu diễn Thông tin & Tư duy Số"]
        R1Z1["◎ R1-Z1 60m: Đèn Hiệu Nhị Phân & Bảng Điểm Ảnh"]
        R1Z2["● R1-Z2 420m: Dò Vết Mã Hóa & Ảo Thuật Bit Chẵn Lẻ"]
        R1Z3["● R1-Z3 1.800m: Bộ Giải Mã Chuỗi Bit & Nén Ảnh RLE"]
        R1Z4["⬡ R1-Z4 6.200m: Sai Số Dấu Phẩy Động & Trạm Giải Mã Đa Kiểu"]
        R1Z1 -.-> R1Z2 -.-> R1Z3 -.-> R1Z4
    end

    subgraph R2["R2 — Eo Biển Dòng Chảy: Thuật toán & Luồng Điều khiển"]
        R2Z1["◎ R2-Z1 90m: Cuộc Săn Miệng Phun — Tuyến Tính vs Chia Đôi"]
        R2Z2["● R2-Z2 520m: Dự Đoán & Dò Vết Rẽ Nhánh, Vòng Lặp ROV"]
        R2Z3["● R2-Z3 2.400m: Lập Trình Tìm Kiếm Nhị Phân & Hàm Tự Hành"]
        R2Z4["⬡ R2-Z4 7.800m: Stress-Test Big-O & Đệ Quy Khám Phá Khe Nứt"]
        R2Z1 -.-> R2Z2 -.-> R2Z3 -.-> R2Z4
    end

    subgraph R3["R3 — Rạn San Hô Lưu Trữ: Cấu trúc Dữ liệu & Bộ nhớ"]
        R3Z1["◎ R3-Z1 120m: Thanh Ray Khoang Mẫu & Thẻ Phao RFID"]
        R3Z2["● R3-Z2 650m: Dò Vết Danh Sách, Chỉ Mục 0 & Từ Điển"]
        R3Z3["● R3-Z3 2.900m: Kho Sinh Vật Bằng Hash Map, Stack & Queue"]
        R3Z4["⬡ R3-Z4 8.500m: X-Quang Stack-Heap, Aliasing & Bảng Băm"]
        R3Z1 -.-> R3Z2 -.-> R3Z3 -.-> R3Z4
    end

    subgraph R4["R4 — Hành Lang Cáp Ngầm: Mạng Máy tính, Web & An toàn"]
        R4Z1["◎ R4-Z1 150m: Phao Thủy Âm & Đóng Gói Kiện Tin Biển Sâu"]
        R4Z2["● R4-Z2 740m: Đọc Lưu Lượng HTTP, DNS & Tài Liệu JSON"]
        R4Z3["● R4-Z3 3.200m: Xây Trạm Lọc Dữ Liệu API & Xác Nhận Gói Tin"]
        R4Z4["⬡ R4-Z4 9.400m: Mô Phỏng Định Tuyến Mất Gói & Bắt Tay TLS"]
        R4Z1 -.-> R4Z2 -.-> R4Z3 -.-> R4Z4
    end

    subgraph R5["R5 — Vùng Biển Sinh Thái Dữ Liệu: Dữ liệu Thực tế & AI"]
        R5Z1["◎ R5-Z1 180m: Băng Chuyền Gán Nhãn Sinh Vật & Rác Nhựa"]
        R5Z2["● R5-Z2 880m: Khảo Sát Bảng Dữ Liệu & Phát Hiện Nhãn Lệch"]
        R5Z3["● R5-Z3 3.600m: Làm Sạch Cảm Biến & Bộ Phân Loại Đặc Trưng"]
        R5Z4["⬡ R5-Z4 10.900m: Ranh Giới Quyết Định, Overfitting & Kiểm Toán AI"]
        R5Z1 -.-> R5Z2 -.-> R5Z3 -.-> R5Z4
    end

    B1["▲ Phao Tự Kiểm Chứng Liên Tầng Z1-Z2"]
    B2["▲ Phao Tự Kiểm Chứng Liên Tầng Z3-Z4"]

    R1Z1 -.->|"Bit & lưới"| R3Z2
    R1Z2 -.->|"Bit kiểm lỗi"| R4Z1
    R2Z2 -.->|"Vòng lặp duyệt"| R3Z2
    R3Z2 -.->|"JSON & Dict"| R4Z2
    R3Z3 -.->|"Cấu trúc bảng"| R5Z3
    R2Z3 -.->|"Đánh đổi hiệu năng"| R3Z4
    R4Z3 -.->|"Dữ liệu cảm biến trực tuyến"| R5Z3

    R2Z2 -.-> B1
    R3Z2 -.-> B1
    R3Z3 -.-> B2
    R5Z3 -.-> B2
```

---

## 3. Danh Mục Chi Tiết 20 Trạm Lặn Chuẩn (5 Vùng × 4 Tầng)

Mỗi vùng biển bắt đầu bằng một **`◆ Trạm Tín Hiệu Khái Niệm (Briefing)`** kéo dài 2 phút để mở bối cảnh khoa học đại dương (phong cách NOAA) rồi phân nhánh vào 4 Trạm Lặn theo độ sâu.

### 3.1. `R1 — Vịnh Tín Hiệu (Signal Bay): Biểu diễn Thông tin & Tư duy Số`

> **Câu hỏi truy vấn trung tâm:** *Làm thế nào tàu thám hiểm dưới đáy biển sâu chỉ dùng hai mức tín hiệu bật/tắt lại truyền được cả số đo độ sâu, ảnh địa hình san hô lẫn nhật ký khoa học mà không bị nhiễu?*

| Tọa độ & Độ sâu | Tên Trạm Lặn & Loại nút | Khái niệm Tin học Cốt lõi | Trải nghiệm Tương tác Web Cụ thể | Xung Sonar Ping (Tự chẩn đoán mềm) | Điểm Gãy Ẩn dụ → Notional Machine | Hải lưu kết nối mềm |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`R1-Z1`** · `60m` | `◎` **Đèn Hiệu Nhị Phân & Bảng Điểm Ảnh** | Bit, hệ cơ số 2, biểu diễn ảnh raster & màu RGB. | Bật/tắt 5–8 đèn hàng hải tạo đúng độ sâu mục tiêu; tô lưới ảnh đo sâu từ chuỗi `0/1` (cảm hứng *CS Unplugged Binary & Images*). | Không yêu cầu nền; 1 câu hỏi mở về số tổ hợp của 3 đèn. | `0` không phải "rỗng" mà là một trạng thái mang tin hợp lệ. | → `R1-Z2`, `R3-Z2` |
| **`R1-Z2`** · `420m` | `●` **Dò Vết Mã Hóa & Ảo Thuật Bit Chẵn Lẻ** | Mã hóa ASCII/UTF-8, phép toán modulo kiểm tra chẵn lẻ (*parity bit*), phát hiện lỗi 1 bit. | Tự phá nhiễu 1 ô trên lưới bit và xem thuật toán tìm ra đúng ô lỗi (mở rộng *CS Unplugged Error Detection*); đọc + dò vết hàm kiểm tra chẵn lẻ trong PRIMM P–R–I + ghép khối Parsons. | 2 câu ngắn: đổi số nhị phân 4-bit và xác định giá trị bảng ký tự. | Parity 1-bit chỉ **phát hiện** lỗi lẻ (1, 3 bit), bị đánh lừa khi có 2 bit cùng đảo → cần mã kiểm lỗi mạnh hơn (checksum/CRC). | `R1-Z1` → `R1-Z3`, `R4-Z1` |
| **`R1-Z3`** · `1.800m` | `●` **Bộ Giải Mã Chuỗi Bit & Nén Ảnh RLE** | Chuyển đổi cơ số, xử lý chuỗi bit, thuật toán nén *Run-Length Encoding (RLE)* không mất dữ liệu. | PRIMM Modify → Make trên **Pyodide**: viết bộ nén/giải nén băng quét địa hình đáy biển nhiều vùng phẳng; có phao *Parsons-as-Help* khi kẹt vòng lặp gom nhóm. | 2 câu: đọc chuỗi `for` đếm ký tự liên tiếp và tính kết quả nén 1 dòng mẫu. | Nén RLE không phải lúc nào cũng làm tệp nhỏ hơn — trên ảnh nhiễu cao kích thước thậm chí **phình to gấp đôi**. | `R1-Z2`, `R2-Z2` → `R1-Z4` |
| **`R1-Z4`** · `6.200m` | `⬡` **Sai Số Dấu Phẩy Động & Trạm Giải Mã Đa Kiểu** | Biểu diễn số âm bù hai, chuẩn *IEEE 754 floating-point*, lỗi tràn số nguyên kích thước cố định (*int32/int64 overflow* trong C/Java/NumPy — đối chiếu với kiểu `int` độ chính xác tùy ý không tràn của Python trên Pyodide) & sai số làm tròn (`0.1 + 0.2 != 0.3`). | Dự án Thám hiểm: xử lý sự cố tàu ROV lệch tọa độ tích lũy do sai số dấu phẩy động trên 100.000 bước đo; dùng **Trình Giải Mã Bit Đa Kiểu** xem cùng một chuỗi 32-bit ở 4 góc nhìn. | 3 câu: tính giới hạn 8-bit, dự đoán `0.1 + 0.2 == 0.3` trong Python. | Máy tính không lưu số thực liên tục vô hạn → Notional Machine *Chuỗi bit hữu hạn + Quy ước kiểu*. | `R1-Z3` → `R5-Z4` |

### 3.2. `R2 — Eo Biển Dòng Chảy (Current Strait): Thuật toán & Luồng Điều khiển Lập trình`

> **Câu hỏi truy vấn trung tâm:** *Làm sao thiết kế quy trình ra quyết định để tàu lặn tự hành điều hướng an toàn qua dòng hải lưu biến đổi và tìm ra miệng phun thủy nhiệt nhanh gấp hàng nghìn lần?*

| Tọa độ & Độ sâu | Tên Trạm Lặn & Loại nút | Khái niệm Tin học Cốt lõi | Trải nghiệm Tương tác Web Cụ thể | Xung Sonar Ping (Tự chẩn đoán mềm) | Điểm Gãy Ẩn dụ → Notional Machine | Hải lưu kết nối mềm |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`R2-Z1`** · `90m` | `◎` **Cuộc Săn Miệng Phun — Tuyến Tính vs Chia Đôi** | Phân rã bài toán, tìm kiếm tuyến tính (*Linear*) vs tìm kiếm nhị phân (*Binary Search*), điều kiện tiền sắp xếp. | Mini-sim 2 vòng lấy cảm hứng *The Great Number Hunt* (CS Unplugged) & NOAA: Vòng 1 tìm miệng phun trong dải nhiệt độ lộn xộn; Vòng 2 tìm trên dải nhiệt độ sắp xếp tăng dần để tự phát hiện chiến thuật chia đôi. | Không yêu cầu nền; dự đoán tối đa bao nhiêu lần quét cho 16 ô. | Chia đôi chỉ hoạt động khi không gian **đã sắp xếp**; bỏ qua điều kiện này sẽ bỏ lọt mục tiêu. | → `R2-Z2`, `R3-Z1` |
| **`R2-Z2`** · `520m` | `●` **Dự Đoán & Dò Vết Rẽ Nhánh, Vòng Lặp ROV** | Biểu thức Boolean, `if/elif/else`, vòng lặp `for/while`, bộ đếm & biến tích lũy. | PRIMM P–R–I trên mã điều khiển độ sâu tàu ROV: dự đoán hướng tàu trước khi bấm *Run*, dò vết bảng trạng thái từng bước (*Visual Tracer*), giải bài Parsons 2D cho khối điều khiển van áp suất. | 2 câu: đánh giá biểu thức `depth > 400 and battery >= 20`, nhận diện khối thụt lề. | `if` không giám sát thường trực & `while` chỉ kiểm tra lại ở **đầu vòng lặp** → Notional Machine *Instruction Pointer*. | `R2-Z1` → `R2-Z3`, `R3-Z2` |
| **`R2-Z3`** · `2.400m` | `●` **Lập Trình Tìm Kiếm Nhị Phân & Hàm Tự Hành** | Định nghĩa hàm, tham số, `return` vs `print`, phạm vi biến cục bộ, cài đặt `binary_search` không lỗi *off-by-one*. | PRIMM Modify → Make trên **Pyodide**: biến đổi hàm quét tuyến tính thành tìm kiếm nhị phân có cập nhật `low`, `high`, `mid`; kiểm thử tự động các biên (phần tử đầu, cuối, không tồn tại); hỗ trợ *Adaptive Parsons-as-Help* & *Socratic Companion*. | 2 câu: phân biệt kết quả trả về của hàm có `print` vs `return`; tính `mid = (low + high) // 2`. | Nhầm `print` là `return` và sai điều kiện `low <= high` gây vòng lặp vô hạn → X-Quang *Call Stack Frame* & *Loop Invariant*. | `R2-Z2`, `R3-Z2` → `R2-Z4` |
| **`R2-Z4`** · `7.800m` | `⬡` **Stress-Test Big-O & Đệ Quy Khám Phá Khe Nứt** | Độ phức tạp thời gian ($O(1), O(\log n), O(n), O(n^2)$), sắp xếp nền tảng, đệ quy & điều kiện dừng (*Base Case*). | Dự án Thám hiểm: nạp bộ dữ liệu `100.000` điểm đo sâu đa tia vào 2 thuật toán để quan sát *Đồng hồ Áp suất Phép Toán*, sau đó viết hàm đệ quy khảo sát bản đồ khe nứt dạng nhánh kèm thanh đo chiều sâu Call Stack. | 3 câu: đếm số vòng lặp lồng nhau, nhận diện thiếu `Base Case` gây `RecursionError`. | Big-O không phải số giây tuyệt đối; đệ quy có pha **nổi lên (`Pop`)** và giới hạn ngăn xếp vật lý. | `R2-Z3` → `R3-Z4` |

### 3.3. `R3 — Rạn San Hô Lưu Trữ (Memory Reef): Cấu trúc Dữ liệu & Trạng thái Bộ nhớ`

> **Câu hỏi truy vấn trung tâm:** *Khi tàu nghiên cứu thu thập hàng chục nghìn mẫu vật sinh học và tọa độ biển sâu, ta tổ chức bộ nhớ thế nào để tìm trong nháy mắt mà không làm lẫn lộn bản gốc với bản sao?*

| Tọa độ & Độ sâu | Tên Trạm Lặn & Loại nút | Khái niệm Tin học Cốt lõi | Trải nghiệm Tương tác Web Cụ thể | Xung Sonar Ping (Tự chẩn đoán mềm) | Điểm Gãy Ẩn dụ → Notional Machine | Hải lưu kết nối mềm |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`R3-Z1`** · `120m` | `◎` **Thanh Ray Khoang Mẫu & Thẻ Phao RFID** | Tổ chức tuần tự (mảng/danh sách), chỉ mục dịch chuyển từ `0`, cặp khóa–giá trị, khác biệt giữa *bản sao* và *dây buộc chung*. | Kéo thả mẫu vật vào thanh ray đánh số dịch chuyển `0..7`; thử buộc 2 thẻ RFID vào cùng 1 hũ san hô để quan sát khi đổi màu hũ, cả 2 thẻ đều báo màu mới. | Không yêu cầu nền; chọn cấu trúc phù hợp để tra nhanh theo mã loài. | Chuyển sớm từ ẩn dụ "hộp chứa" sang "thẻ buộc dây" để ngừa ngộ nhận aliasing. | → `R3-Z2`, `R5-Z1` |
| **`R3-Z2`** · `650m` | `●` **Dò Vết Danh Sách, Chỉ Mục 0 & Từ Điển** | Cú pháp `list`, `str` bất biến, `dict`, duyệt phần tử, lỗi `IndexError` & `KeyError`. | PRIMM P–R–I trên sổ kiểm kê sinh vật biển: dự đoán đầu ra của `slicing`, thao tác `append`/`pop`, tra cứu `.get()`; dò vết song song bảng mã và sơ đồ hộp đối tượng; ghép khối Parsons sắp xếp lại quy trình gom nhóm loài. | 2 câu: xác định phần tử `samples[0]` và `samples[-1]`, đọc vòng `for item in samples`. | Chuỗi (`str`) là **bất biến** (tạo đối tượng mới khi sửa) khác với `list` (**khả biến** sửa tại chỗ). | `R3-Z1`, `R2-Z2` → `R3-Z3`, `R4-Z2` |
| **`R3-Z3`** · `2.900m` | `●` **Kho Sinh Vật Bằng Hash Map, Stack & Queue** | Từ điển đếm tần suất, ngăn xếp (LIFO — hoàn tác/truy vết đường lặn), hàng đợi (FIFO — lập lịch xử lý cảm biến). | PRIMM Modify → Make trên **Pyodide**: viết trình quản lý kho mẫu có chức năng tìm theo mã loài ($O(1)$), nút "Quay lui hành trình" bằng Stack và hàng đợi ưu tiên mẫu khẩn cấp; hỗ trợ *Parsons-as-Help*. | 2 câu: phân biệt thứ tự lấy ra giữa Stack và Queue; chọn `dict` vs `list` cho bài toán tra cứu 50.000 mã. | Dùng `list.pop(0)` làm Queue gây dịch chuyển $O(n)$ toàn bộ thanh ray → cần `collections.deque`. | `R3-Z2`, `R2-Z3` → `R3-Z4`, `R5-Z3` |
| **`R3-Z4`** · `8.500m` | `⬡` **X-Quang Stack-Heap, Aliasing & Bảng Băm** | Tham chiếu đối tượng, *shallow copy vs deep copy*, hàm băm & xung đột băm (*hash collision*), tính bất biến của khóa (`hashable`). | Dự án Thám hiểm: sửa vụ "nhiễm chéo nhật ký 2 tàu lặn" do aliasing cấu trúc lồng nhau trên **Memory Reef X-Ray Visualizer** (hiển thị Frame → Heap trực tiếp); thử nghiệm bảng băm bị xung đột khóa để xem chi phí tra cứu trượt từ $O(1)$ xuống $O(n)$. | 3 câu: dự đoán kết quả `a = [1, 2]; b = a; b.append(3); print(a)` và lý do `list` không làm được key của `dict`. | Phá bỏ hoàn toàn ẩn dụ chiếc hộp → làm chủ *Namespace Frame → Heap Object Graph* & *Hash Bucket Collision*. | `R3-Z3`, `R2-Z4` → `R5-Z4` |

### 3.4. `R4 — Hành Lang Cáp Ngầm (Abyssal Cable Trench): Mạng Máy tính, Web & An toàn Truyền tin`

> **Câu hỏi truy vấn trung tâm:** *Làm thế nào một bức ảnh hay dữ liệu từ tàu thám hiểm giữa Thái Bình Dương vượt qua hàng nghìn km cáp quang ngầm, đến đúng trình duyệt của bạn mà không bị thất lạc hay đọc trộm?*

| Tọa độ & Độ sâu | Tên Trạm Lặn & Loại nút | Khái niệm Tin học Cốt lõi | Trải nghiệm Tương tác Web Cụ thể | Xung Sonar Ping (Tự chẩn đoán mềm) | Điểm Gãy Ẩn dụ → Notional Machine | Hải lưu kết nối mềm |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`R4-Z1`** · `150m` | `◎` **Phao Thủy Âm & Đóng Gói Kiện Tin Biển Sâu** | Chuyển mạch gói (*packet switching*), địa chỉ đích (IP), phân giải tên (DNS), định tuyến đa đường. | Mô phỏng mạng 6 trạm phao đáy biển: cắt đứt 1 tuyến cáp ngầm để xem các kiện tin được đánh số tự động tìm đường vòng và lắp ráp lại ở trạm bờ. | Không yêu cầu nền; 1 câu hỏi về việc gửi 1 kiện khổng lồ vs chia 5 kiện nhỏ khi đường truyền hay nhiễu. | Các gói tin không đi trên một "ống cố định" và có thể đến **sai thứ tự gửi**. | `R1-Z2` → `R4-Z2` |
| **`R4-Z2`** · `740m` | `●` **Đọc Lưu Lượng HTTP, DNS & Tài Liệu JSON** | Mô hình Client–Server, phương thức HTTP (`GET`/`POST`), mã trạng thái (`200/404/500`), cấu trúc JSON & cây DOM cơ bản. | PRIMM P–R–I: kiểm tra bản ghi yêu cầu/phản hồi HTTP thật từ trạm thời tiết biển mô phỏng, dự đoán kết quả trích xuất dữ liệu từ JSON lồng nhau, lắp Parsons cho trình kiểm tra mã trạng thái lỗi. | 2 câu: nhận diện cấu trúc cặp key–value JSON (liên kết `R3-Z2`) và ý nghĩa mã `404`. | Trình duyệt không "mở trực tiếp tệp trên máy chủ" mà gửi yêu cầu phi trạng thái (*stateless request/response*) qua giao thức chuẩn. | `R4-Z1`, `R3-Z2` → `R4-Z3` |
| **`R4-Z3`** · `3.200m` | `●` **Xây Trạm Lọc Dữ Liệu API & Xác Nhận Gói Tin** | Phân tích chuỗi JSON, xử lý lỗi mạng/dữ liệu thiếu (*defensive coding*), mô phỏng cơ chế xác nhận `ACK` & truyền lại (TCP) vs phát trực tiếp (UDP). | PRIMM Modify → Make trên **Pyodide**: viết bộ xử lý dữ liệu JSON từ cảm biến phao (lọc trạm lỗi, ghép mảnh gói tin đến lệch thứ tự bằng số thứ tự `seq`); bật *Parsons-as-Help* khi vấp xử lý ngoại lệ. | 2 câu: đọc hàm xử lý `dict` lồng `list` và dự đoán hậu quả khi thiếu trường dữ liệu. | Không thể giả định gói tin/phản hồi API luôn đầy đủ và đúng hạn → tư duy phòng thủ & giao thức có xác nhận. | `R4-Z2`, `R3-Z3` → `R4-Z4`, `R5-Z3` |
| **`R4-Z4`** · `9.400m` | `⬡` **Mô Phỏng Định Tuyến Mất Gói & Bắt Tay TLS** | Đóng gói phân tầng (`HTTP/TCP/IP`), đánh đổi độ trễ–tin cậy, mã hóa lai (*Asymmetric Key Exchange + Symmetric Session Cipher*) và chứng thư xác thực. | Dự án Thám hiểm: trực tiếp nhập vai "kẻ nghe lén trên cáp ngầm" để thử chặn bản tin chưa mã hóa vs đã bắt tay TLS trên **Packet & Handshake Inspector**; viết mô phỏng xác minh chữ ký và trao đổi khóa phiên. | 3 câu: phân biệt Public Key vs Private Key; chọn TCP hay UDP cho video trực tiếp ROV vs tải tệp nhật ký đo sâu. | Khóa bất đối xứng chỉ dùng lúc bắt tay; ổ khóa HTTPS bảo vệ **kênh truyền & định danh miền**, không bảo chứng nội dung trang web vô hại. | `R4-Z3`, `R1-Z4` → Liên vùng |

### 3.5. `R5 — Vùng Biển Sinh Thái Dữ Liệu (Pelagic Data Gyre): Dữ liệu Thực tế & AI Nhập môn`

> **Câu hỏi truy vấn trung tâm:** *Làm thế nào chúng ta biến hàng triệu dòng số liệu cảm biến biển nhiễu loạn thành tri thức đáng tin cậy — và vì sao một hệ thống AI nhận diện sinh vật biển có thể mắc sai lầm thiên lệch?*

| Tọa độ & Độ sâu | Tên Trạm Lặn & Loại nút | Khái niệm Tin học Cốt lõi | Trải nghiệm Tương tác Web Cụ thể | Xung Sonar Ping (Tự chẩn đoán mềm) | Điểm Gãy Ẩn dụ → Notional Machine | Hải lưu kết nối mềm |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`R5-Z1`** · `180m` | `◎` **Băng Chuyền Gán Nhãn Sinh Vật & Rác Nhựa** | Dữ liệu huấn luyện, đặc trưng (*features*), nhãn (*labels*) và thiên lệch do mẫu huấn luyện thiếu đại diện. | Kế thừa tinh thần *Code.org AI for Oceans*: phân loại mẫu vật trên băng chuyền dưới biển, sau đó cố tình chỉ huấn luyện cá nước nông để chứng kiến AI nhận nhầm cá biển sâu là "rác". | Không yêu cầu nền; 1 câu dự đoán điều gì xảy ra nếu 90% ảnh huấn luyện chỉ có 1 màu. | AI không "hiểu con cá" như con người — nó chỉ rút ra quy luật thống kê từ những gì ta cho xem. | `R3-Z1` → `R5-Z2` |
| **`R5-Z2`** · `880m` | `●` **Khảo Sát Bảng Dữ Liệu & Phát Hiện Nhãn Lệch** | Dữ liệu thiếu (`None`/`NaN`), giá trị ngoại lai (*outliers*), thống kê tóm tắt (trung bình vs trung vị) và ma trận nhầm lẫn (*Confusion Matrix*) trực giác. | PRIMM P–R–I trên tập dữ liệu nhiệt độ–độ sâu mô phỏng NOAA: dự đoán vì sao giá trị trung bình bị méo bởi 1 cảm biến hỏng (`-999°C`), khảo sát báo cáo độ chính xác giả tạo khi dữ liệu mất cân bằng lớp. | 2 câu: đọc vòng lặp tính tổng/trung bình trên `list` số và nhận diện giá trị bất thường. | Độ chính xác tổng (*Accuracy 95%*) có thể hoàn toàn vô nghĩa khi 95% mẫu thuộc 1 lớp (cần *Precision/Recall*). | `R5-Z1`, `R3-Z2` → `R5-Z3` |
| **`R5-Z3`** · `3.600m` | `●` **Làm Sạch Cảm Biến & Bộ Phân Loại Đặc Trưng** | Đường ống làm sạch dữ liệu (*data cleaning pipeline*), trích xuất đặc trưng số, viết bộ phân loại đơn giản (ngưỡng đa đặc trưng / k-NN tối giản bằng Python thuần). | PRIMM Modify → Make trên **Pyodide**: lọc dữ liệu nhiễu cảm biến biển sâu, tính khoảng cách đặc trưng để phân loại sinh vật mới trên tập dữ liệu sạch; hỗ trợ *Parsons-as-Help* & *Socratic Companion*. | 2 câu: lọc danh sách bản ghi `dict` theo điều kiện (liên kết `R3-Z3`) và tính khoảng cách Euclidean 2D. | Chất lượng mô hình phụ thuộc trực tiếp vào **tiền xử lý và chuẩn hóa thang đo đặc trưng** (độ sâu tính bằng mét dễ lấn át nhiệt độ). | `R5-Z2`, `R3-Z3`, `R4-Z3` → `R5-Z4` |
| **`R5-Z4`** · `10.900m` | `⬡` **Ranh Giới Quyết Định, Overfitting & Kiểm Toán AI** | Không gian đặc trưng, tách tập *Train / Test*, học tủ (*overfitting*) vs tổng quát hóa (*generalization*), kiểm toán công bằng & đạo đức AI. | Dự án Thám hiểm Đáy Rãnh Mariana: điều chỉnh độ phức tạp mô hình trên **Feature Space Visualizer** để thấy đường biên "uốn lượn quá mức" làm điểm *Train* đạt 100% nhưng *Unseen Test* lao dốc; viết báo cáo kiểm toán thiên lệch dữ liệu (Portfolio). | 3 câu: giải thích vì sao không được đánh giá mô hình trên chính dữ liệu vừa huấn luyện; đọc ma trận nhầm lẫn. | Phá bỏ hoàn toàn ảo tưởng "AI khách quan có ý thức" → Notional Machine *Tối ưu tham số theo hàm mất mát trên tập mẫu hữu hạn*. | `R5-Z3`, `R1-Z4`, `R3-Z4` |

### 3.6. Các Phao Tự Kiểm Chứng (`▲`) & Dự án Thám Hiểm Liên Vùng

Bên cạnh 20 trạm cốt lõi, Hải đồ bố trí 3 cụm **`▲ Phao Tự Kiểm Chứng (Self-Check Buoy)`** (không phạt, không khóa, lặp lại ngắt quãng theo Spaced Repetition) và 2 **Dự án Thám hiểm Liên Vùng Tùy chọn (`⬡ Cross-Region Capstone`)** dành cho người học muốn ghép nhiều vùng biển vào một sản phẩm hoàn chỉnh:

- **`▲ Phao Tầng Nông (Z1–Z2 Buoy):`** 5 thử thách 60 giây kiểm tra trực giác nhị phân, tìm kiếm chia đôi, chỉ mục 0, đóng gói gói tin và nhận diện bias dữ liệu.
- **`▲ Phao Thợ Lặn Mã Nguồn (Z2–Z3 Buoy):`** Bài kiểm tra *Predict-without-Run* và gỡ 1 lỗi kinh điển (off-by-one, `print` vs `return`, aliasing) trong 3 phút.
- **`▲ Phao Đáy Sâu (Z4 Buoy):`** Bài kiểm định *Notional Machine* (chọn sơ đồ Heap đúng, ước lượng Big-O, phân tích kịch bản mất gói TCP & overfitting).
- **`⬡ Thám Hiểm Liên Vùng A — Trạm Điều Phối Tàu ROV Thông Minh (R1 + R2 + R3):`** Giải mã tín hiệu cảm biến, tìm đường tối ưu và quản lý kho mẫu an toàn bộ nhớ trên Pyodide đa tệp.
- **`⬡ Thám Hiểm Liên Vùng B — Hệ Thống Giám Sát Sinh Thái Đại Dương (R3 + R4 + R5):`** Thu thập bản tin JSON mô phỏng từ mạng phao biển, làm sạch dữ liệu lỗi và kiểm toán mô hình phân loại sinh vật.

### 3.7. Cầu nối giữa 20 Trạm Chuẩn và 3 Tuyến Lặn Mẫu Dọc (*Vertical Deep-Dive Case Studies*)

Ba tài liệu kịch bản bài học chi tiết trong bộ tài liệu này đóng vai trò **3 Tuyến Lặn Mẫu Dọc** minh họa cách một chủ đề cốt lõi xuyên suốt trọn vẹn 4 tầng độ sâu (`Z1 → Z4`) bên trong một Vùng Biển:

1. **[Kịch bản 1 — Vùng R2 (`R2-Z1` → `R2-Z4`)](./04-kich-ban-01-sonar-tim-kiem-nhi-phan.md):** Đi sâu vào nhánh *Tìm kiếm Nhị phân & Vòng lặp* (ẩn dụ Quét Sonar Định vị Tàu Đắm / Rạn Ngầm — mở rộng chuyên sâu mạch `R2-Z1` → `R2-Z4`).
2. **[Kịch bản 2 — Vùng R4 (`R4-Z1` → `R4-Z4`)](./05-kich-ban-02-cap-quang-goi-tin-kiem-loi.md):** Đi sâu vào nhánh *Chuyển mạch Gói, Kiểm lỗi Parity 2D / Checksum & Giao thức TCP/UDP trên Cáp quang Đáy biển* (kế thừa trực tiếp nền bit chẵn lẻ 1 chiều từ cầu nối mềm `R1-Z2` sang ứng dụng mạng toàn diện ở `R4-Z1` → `R4-Z4`, song hành với nhánh HTTP/JSON/TLS của `R4`).
3. **[Kịch bản 3 — Vùng R5 (`R5-Z1` → `R5-Z4`)](./06-kich-ban-03-rov-du-lieu-ai-sinh-vat-bien.md):** Đi sâu vào nhánh *Dữ liệu Cảm biến ROV, Phân loại Sinh vật Biển, Dataset Shift & Đạo đức AI* (cụ thể hóa trọn vẹn mạch `R5-Z1` → `R5-Z4`).

---

## 4. Các Tuyến Hải Lưu Mẫu & Trình Tự Tạo Lộ Trình Cá Nhân (*Custom Dive Route Builder*)

Bên cạnh quyền **Tự tạo Lộ trình Cá nhân** bất kỳ trên đồ thị ràng buộc DAG (chọn đích đến → hệ thống tự sinh danh sách tiền đề tối thiểu hợp lệ bằng *Topological Sort*, chi tiết tại [08-rang-buoc-lo-trinh-va-phan-tich-do-phuc-tap.md](./08-rang-buoc-lo-trinh-va-phan-tich-do-phuc-tap.md)), người học có thể chọn nhanh 1 trong 4 **Tuyến Hải Lưu Mẫu** đã kiểm định hợp lệ mọi chốt ràng buộc cứng:

| Tuyến Hải Lưu | Đối tượng Phù hợp | Thứ tự Dẫn đường Gợi ý | Lợi ích Nhận thức (CLT × SDT) |
| :--- | :--- | :--- | :--- |
| **Hải lưu 1: Quét Bề Mặt Toàn Cảnh (*Surface-First Sweep*)** | Người mới hoàn toàn, sinh viên năm nhất chưa từng viết code, người có tâm lý sợ lập trình. | Quét ngang toàn bộ `Z1` (`R1-Z1 → R2-Z1 → R3-Z1 → R4-Z1 → R5-Z1`) → rồi mới chọn 1 vùng yêu thích lặn xuống `Z2`. | Xây trọn vẹn bản đồ tư duy Tin học không cú pháp trước khi chạm code; tạo cảm giác làm chủ sớm (*Competence*) với tải nhận thức cực thấp. |
| **Hải lưu 2: Lặn Sâu Lập Trình Thực Chiến (*Vertical Python Builder*)** | Sinh viên CS1 hoặc người muốn viết được chương trình Python vững vàng sớm. | `R2-Z1 → R2-Z2 → R3-Z1 → R3-Z2 → R2-Z3 → R3-Z3 → R2-Z4 → R3-Z4` (bổ sung `R1-Z1/Z2` song song). | Lặn dọc nhanh từ PRIMM đến Pyodide ở hai vùng cốt lõi nhất (Thuật toán & Dữ liệu/Bộ nhớ), tránh học dàn trải quá lâu mà chưa được viết code. |
| **Hải lưu 3: Chuyển Ngành Tăng Tốc Web & Dữ Liệu (*Career-Switcher Express*)** | Người chuyển ngành đã biết sơ cú pháp, cần nền tảng CS ứng dụng cho Web/Data/AI. | Bắt đầu bằng **Sonar Ping** tại `R3-Z2`, đi theo `R3-Z3 → R4-Z2 → R4-Z3 → R5-Z2 → R5-Z3 → R4-Z4 / R5-Z4` (chỉ nổi lên `Z1` khi Sonar báo áp suất cao). | Tôn trọng tối đa kiến thức sẵn có (*Autonomy*), loại bỏ cảm giác bị bắt học lại từ đầu, kết nối ngay với API, JSON, bảo mật Web và dữ liệu thực tế. |
| **Hải lưu 4: Thợ Lặn Kiến Trúc & Notional Machine (*Deep Systems Diver*)** | Người đã tự học code theo tutorial nhưng hay mắc lỗi ngầm, yếu nền tảng bản chất. | Đi thẳng vào tầng sâu `Z3`–`Z4` qua chuỗi `R1-Z4 → R3-Z4 → R2-Z4 → R4-Z4 → R5-Z4`, khai mở trọn vẹn mọi lớp X-Quang Điểm Gãy Ẩn dụ. | Vá triệt để lỗ hổng *Notional Machine* (floating-point, aliasing, call stack, Big-O, TLS, overfitting) mà các khóa dạy cú pháp bề mặt bỏ qua. |

```mermaid
flowchart LR
    Profile(["Người học chọn mục tiêu trên Hải đồ Mở"])

    Profile --> C1["Hải lưu 1: Quét Bề Mặt Toàn Cảnh"]
    Profile --> C2["Hải lưu 2: Lặn Sâu Lập Trình Thực Chiến"]
    Profile --> C3["Hải lưu 3: Chuyển Ngành Tăng Tốc Web & Dữ Liệu"]
    Profile --> C4["Hải lưu 4: Thợ Lặn Kiến Trúc & Notional Machine"]

    C1 -.-> P1["R1-Z1 -> R2-Z1 -> R3-Z1 -> R4-Z1 -> R5-Z1"]
    C2 -.-> P2["R2-Z1..Z2 -> R3-Z1..Z2 -> R2-Z3 -> R3-Z3 -> Z4"]
    C3 -.-> P3["Sonar Ping -> R3-Z3 -> R4-Z2..Z3 -> R5-Z2..Z4"]
    C4 -.-> P4["R1-Z4 -> R3-Z4 -> R2-Z4 -> R4-Z4 -> R5-Z4"]

    P1 --> Free(["Được tự do đổi thứ tự nhánh song song & thi Miễn trừ 3 phút để mở trạm sâu"])
    P2 --> Free
    P3 --> Free
    P4 --> Free
```

---

## 5. Bản Thiết kế Trải nghiệm Điều hướng Web (Spatial UX Blueprint)

### 5.1. Bố cục Giao diện Màn hình Hải Đồ Đại Dương Mở & Nguyên tắc HUD Tối giản

> **Nguyên tắc Giảm Tải Ngoại Lai (Progressive Disclosure & Minimal 3-Anchor HUD):** Khi mở lần đầu, Hải đồ bật **Mỏ neo Khởi hành 10 giây** làm sáng tầng bề mặt `Z1` và 4 nút chọn nhanh Tuyến Hải Lưu (mọi tầng `Z2–Z4` vẫn mở 100%). Khi người học đã lặn vào bên trong một trạm, giao diện chỉ giữ cố định tối đa **3 neo thị giác** (*Thước Đo Độ Sâu*, *Vệt Hải Trình / La Bàn*, *Nút Trợ giúp Ngữ cảnh*); các công cụ khác chỉ trượt ra đúng lúc (*just-in-time*).

1. **Thanh Hải Trình Trên Cùng (*Top Breadcrumb & Sonar Bar*):**
   - Bên trái: `Vệt Hải Trình` (VD: `Eo Biển Dòng Chảy › Tầng Vực Tối (2.400m) › R2-Z3 · Tìm Kiếm Nhị Phân › Bước 4: Make`).
   - Chính giữa: Bộ chọn `Hải Lưu Gợi Ý Mềm` (có thể bật/tắt 1-nhấp) và nút mở `La Bàn Toàn Cảnh` (*Overview Mini-Map*).
   - Bên phải: Chỉ báo `Nhật Ký Lặn` (số vùng đã đo vẽ trên `20` trạm) và nút bật/tắt *Chế độ Tương phản Sáng / Giảm Chuyển động*.
2. **Thước Đo Độ Sâu Cạnh Trái (*Persistent Depth Ticker*):**
   - Dọc theo mép trái màn hình là thước đo liên tục từ `0m` đến `11.000m` chia 4 phân khu ánh sáng (`Z1`–`Z4`), hiển thị đường ngang đứt nét đánh dấu độ sâu hiện tại và hai nút thoát hiểm nhanh: **`▲ Nổi lên tầng nông hơn`** (giảm trừu tượng tức thì) và **`▼ Lặn sâu hơn`** (tăng thử thách).
3. **Không gian Trung tâm (*Interactive Bathymetric Canvas*):**
   - Ở chế độ *Bản đồ*: Hiển thị lưới 5 Vùng × 4 Tầng trên nền chuyển sắc độ sâu tự nhiên với lớp phủ *Hải Đồ Sương Mù* và các dòng *Hải Lưu* động mảnh. Di chuột qua bất kỳ nút nào sẽ hiện thẻ xem trước (*Inline Dive Preview Popover* phong cách Brilliant): tên trạm, loại nút (`◆/◎/●/⬡/▲`), câu hỏi tò mò 1 dòng, thời lượng ước tính, tín hiệu *Sonar Ping* và nút **"Lặn ngay"**.
   - Ở chế độ *Trong Trạm Lặn*: Chia đôi màn hình thích ứng — bên trái là Mô phỏng Đại dương / Visual Tracer / X-Quang Notional Machine; bên phải là Khung Truy vấn PRIMM / Trình soạn thảo **Pyodide WebAssembly** + nút bật nhanh **Phao Ghép Khối (Parsons-as-Help)**.
4. **Ngăn Trượt Phải Thu Gọn (*Collapsible Dive Companion & Log Drawer*):**
   - Chứa hai thẻ thu gọn (mặc định đóng để tránh nhiễu thị giác): **`Trợ Lý Lặn Socratic`** (chỉ gợi mở câu hỏi 4 cấp) và **`Nhật Ký Lặn Cá Nhân`** (lưu ghi chú tự giải thích, đoạn mã mẫu vật và lịch nhắc *Phao Tự Kiểm Chứng*).

### 5.2. Kịch bản Xử lý 3 Tình huống Điều hướng Thực tế của Người Học

| Tình huống Hành vi | Phản ứng của Hệ thống DEEP-CS | Nguyên tắc Bảo toàn SDT × CLT |
| :--- | :--- | :--- |
| **1. Người chuyển ngành muốn nhảy thẳng xuống `R3-Z3` (2.900m) khi đang ở trạng thái khóa `🔒`.** | Hệ thống hiển thị rõ điều kiện mở khóa (`R3-Z2`) cùng 2 lựa chọn: **(a) Thi Miễn trừ Sonar 3 phút** — đạt $\ge 80\%$ sẽ gắn nhãn `⚡ Miễn trừ có xác thực` và mở thẳng `R3-Z3`; hoặc **(b) Thêm vào Lộ trình Cá nhân** để học nhanh chuỗi tối thiểu còn thiếu (`R3-Z1 → R2-Z1 → R2-Z2 → R3-Z2`). | Bảo vệ **Autonomy** cho người có nền, đồng thời chặn đứng rủi ro hổng kiến thức gây quá tải **CLT**. |
| **2. Sinh viên mới cảm thấy choáng khi chuyển từ `Z2` sang tự viết code ở `R2-Z3` (Pyodide).** | Sau 2 lần chạy lỗi hoặc khi người học nhấn trợ giúp, hệ thống gợi ý 2 phao ngang hàng không phạt: (a) bật **Adaptive Parsons-as-Help** để xếp khối 2D trước rồi mới quay lại viết mã; hoặc (b) bấm **`▲ Nổi lên tầng nông hơn`** về lại mô phỏng `R2-Z1`/`R2-Z2` trong đúng 1 cú nhấp. | Bảo vệ cảm giác **Competence** và triệt tiêu nỗi sợ màn hình trắng. |
| **3. Người học quay lại nền tảng sau 2 tuần gián đoạn.** | Vệt Hải Trình hiển thị trạm gần nhất đang dang dở; 2 trạm cũ đã có lớp **Sương Mù Phù Sa** nhẹ kèm 1 **`▲ Phao Tự Kiểm Chứng`** 60 giây để hâm nóng trí nhớ (Active Recall) trước khi tiếp tục chuyến lặn mới. | Chống "lạc lối khi quay lại" và củng cố ghi nhớ dài hạn qua *Spaced Repetition* mà không dùng chuỗi streak gây áp lực. |
