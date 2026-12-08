---
id: TH-OS01
course: CSE122
chapterId: ch2
lessonId: ch2-03
chapter_title: "Hệ điều hành & Máy tính"
ocean_layer: "TẦNG 2 • ÁNH SÁNG YẾU"
depth_range: "200–1.000m"
depth: "450m"
title: "Khảo sát cấu hình phần cứng và giám sát tiến trình"
duration: "35 phút"
difficulty: "Cơ bản – Trung bình"
related_lessons: [ch2-01, ch2-02, ch2-03]
type: "bai-thuc-hanh"
---

# Thực hành TH-OS01: Khảo sát cấu hình phần cứng và giám sát tiến trình

 **NHIỆM VỤ THÁM HIỂM • TẦNG 2: ÁNH SÁNG YẾU (200–1.000m)** | Chương 2 • Hệ điều hành & Máy tính
 **Thời lượng:** 35 phút | **Độ sâu nhiệm vụ:** 450m | **Công cụ:** System Information (`msinfo32` / `dxdiag`), Task Manager / Activity Monitor, Calculator (Programmer) | **Bài học liên quan:** `ch2-01`, `ch2-02`, `ch2-03`

---

## Bối cảnh nhiệm vụ đại dương

Tàu thám hiểm của đoàn nghiên cứu vừa hạ xuống độ sâu **`450m`** giữa Tầng Ánh Sáng Yếu. Trước khi bật đồng thời hệ thống quét địa hình Sonar 3D và camera độ nhạy cao để ghi hình đàn sứa phát quang, kỹ sư trưởng yêu cầu bạn thực hiện một đợt **"Kiểm định sức khỏe toàn diện trạm máy tính điều khiển"**.

Bạn cần trích xuất chính xác hồ sơ phần cứng bên trong khoang máy (vi xử lý CPU, bộ nhớ đệm Cache, dung lượng RAM khả dụng, chuẩn ổ cứng SSD/HDD), kiểm chứng độ chênh lệch đơn vị nhị phân `GiB` so với thông số thập phân `GB`, đồng thời theo dõi bảng điều phối tiến trình theo thời gian thực để phát hiện ứng dụng nào đang chiếm dụng tài nguyên ngầm nhiều nhất.

## Mục tiêu thực hành

Sau khi hoàn thành nhiệm vụ thực hành này, người học có thể:
1. Khai thác thành thạo công cụ chẩn đoán tích hợp sẵn của hệ điều hành (`msinfo32`, `dxdiag`, **Task Manager -> Performance** trên Windows hoặc **System Information / Activity Monitor** trên macOS) mà không cần cài phần mềm bên thứ ba.
2. Đọc và giải thích đúng ý nghĩa các thông số CPU (tên chip, số nhân vật lý *Cores*, số luồng logic *Logical Processors*, bộ nhớ đệm `L1/L2/L3 Cache`), RAM và ổ lưu trữ.
3. Tự tính toán quy đổi dung lượng bộ nhớ từ số `Bytes` nguyên bản sang hệ thập phân (`GB`) và hệ nhị phân (`GiB`), cũng như thực hành đổi cơ số trên Calculator chế độ *Programmer*.
4. Phân tích biểu đồ tải `CPU`, `Memory`, `Disk` của các tiến trình đang chạy và lập phiếu chẩn đoán sức khỏe hệ thống chuẩn kỹ thuật.

---

## Dữ liệu & Chuẩn bị đầu vào

Bạn không cần tải tệp bên ngoài — đối tượng khảo sát chính là **chiếc máy tính cá nhân hoặc máy trạm phòng máy** bạn đang sử dụng. Hãy tạo trước một thư mục làm việc tên là `CSE122_TH-OS01_<MSSV>` và tạo tệp báo cáo văn bản `phieu-kiem-dinh-tram-450m.md` (bằng Notepad, VS Code hoặc trình soạn thảo bất kỳ) theo khung mẫu sẵn sàng dưới đây để điền số liệu trong quá trình thực hiện:

```markdown
# PHIẾU KIỂM ĐỊNH SỨC KHỎE TRẠM ĐIỀU KHIỂN TÀU LẶN (ĐỘ SÂU 450M)
- Họ và tên kỹ thuật viên: <Điền họ tên>
- Mã số sinh viên: <Điền MSSV>
- Ngày giờ khảo sát: <YYYY-MM-DD HH:MM>

## 1. Hồ sơ Hệ điều hành & Vi xử lý (CPU)
- Tên Hệ điều hành & Phiên bản (Build): ...
- Kiến trúc hệ thống (64-bit / ARM64): ...
- Chế độ Firmware khởi động (UEFI / Legacy BIOS): ...
- Tên đầy đủ của CPU: ...
- Số nhân vật lý (Cores) / Số luồng (Logical Processors): ... / ...
- Bộ nhớ đệm Cache (L1 / L2 / L3): ...

## 2. Kiểm toán Bộ nhớ chính (RAM) & Ổ lưu trữ
- Tổng RAM lắp đặt / Dung lượng RAM khả dụng thực tế: ...
- Loại ổ cứng chính (SSD NVMe / SSD SATA / HDD) & Model: ...
- Tổng dung lượng ổ đĩa chính tính bằng Bytes: ... Bytes
- Quy đổi theo chuẩn thập phân SI (chia 10^9): ... GB
- Quy đổi theo chuẩn nhị phân IEC (chia 2^30): ... GiB
- Giải thích ngắn gọn lý do chênh lệch: ...

## 3. Đổi cơ số mã trạm cảm biến (Độ sâu 450m)
- Số thập phân (DEC): 450
- Chuyển sang Nhị phân (BIN): ...
- Chuyển sang Thập lục phân (HEX): ...

## 4. Giám sát Top 3 Tiến trình tiêu thụ tài nguyên cao nhất
| Hạng | Tên tiến trình (Process Name) | Mã PID (nếu có) | % CPU | Dung lượng RAM (MB) | Nhận xét vai trò |
| :---: | :--- | :---: | :---: | :---: | :--- |
| 1 | ... | ... | ... | ... | ... |
| 2 | ... | ... | ... | ... | ... |
| 3 | ... | ... | ... | ... | ... |

## 5. Kết luận đánh giá sức khỏe trạm máy
- Điểm nghẽn hiện tại (nếu có) & Khuyến nghị tối ưu: ...
```

---

## Hướng dẫn thực hiện từng bước

```mermaid
flowchart LR
    B1["Bước 1: Trích xuất cấu hình OS & Firmware (msinfo32)"] --> B2["Bước 2: Giải phẫu CPU, Cache, RAM & SSD (Task Manager)"]
    B2 --> B3["Bước 3: Đo đạc Bytes & Đổi cơ số nhị phân/Hex"]
    B3 --> B4["Bước 4: Giám sát tiến trình & Chốt báo cáo 450m"]
```

### Bước 1: Trích xuất hồ sơ Hệ điều hành và Firmware khởi động

- **Trên Windows:**
  1. Nhấn tổ hợp phím `Win + R` để mở hộp thoại **Run**, gõ `msinfo32` và nhấn `Enter` để mở cửa sổ **System Information**.
  2. Tại mục **System Summary**, quan sát và ghi chép chính xác vào phiếu kiểm định các dòng:
     - `OS Name` và `Version` (ví dụ: *Microsoft Windows 11 Home, Build 22631*).
     - `System Type` (ví dụ: *x64-based PC* — máy tính kiến trúc 64-bit).
     - `BIOS Mode` (kiểm tra xem máy đang khởi động chuẩn hiện đại `UEFI` hay `Legacy`).
     - `Installed Physical Memory (RAM)` và `Total Physical Memory` (bạn sẽ thấy dung lượng khả dụng nhỏ hơn một chút so với RAM lắp đặt do một phần được cấp riêng cho phần cứng/GPU tích hợp).
  3. *(Bổ trợ)* Mở tiếp `Win + R` -> gõ `dxdiag` -> nhấn `Enter` để đối chiếu thông tin tổng quan về hệ thống và card đồ họa tại thẻ **Display**.
- **Ghi chú tương đương trên macOS / Linux:**
  - *macOS:* Nhấp biểu tượng Apple góc trái trên -> giữ phím `Option` chọn **System Information...** để đọc mục *Hardware Overview* và *Software*.
  - *Linux:* Mở Terminal gõ `uname -a`, `lscpu` và `free -h`.

### Bước 2: Giải phẫu thông số CPU, Bộ nhớ đệm Cache và Ổ cứng

1. Nhấn tổ hợp phím `Ctrl + Shift + Esc` để mở **Task Manager** (nếu giao diện đang thu gọn, nhấn *More details*), sau đó chuyển sang thẻ **Performance** (biểu tượng biểu đồ nhịp tim).
2. **Khảo sát mục `CPU`:**
   - Đọc tên đầy đủ của vi xử lý ở góc trên bên phải.
   - Nhìn xuống góc dưới bên phải ghi nhận: `Base speed` (xung nhịp cơ bản), `Cores` (số nhân vật lý), `Logical processors` (số luồng xử lý) và dung lượng 3 tầng bộ nhớ đệm **`L1 cache`**, **`L2 cache`**, **`L3 cache`**. Hãy tự đối chiếu với kiến thức Bài 01: vì sao `L1 cache` luôn nhỏ nhất nhưng nhanh nhất, còn `L3 cache` lớn hơn nhiều?
   - Nhấp chuột phải vào vùng biểu đồ CPU -> chọn **Change graph to -> Logical processors** để quan sát trực quan từng luồng CPU hoạt động riêng biệt!
3. **Khảo sát mục `Memory` và `Disk 0 (C:)`:**
   - Tại mục `Memory`: Xem tốc độ bus RAM (`Speed`, ví dụ `3200 MHz` hoặc `4800 MT/s`) và số khe cắm đang dùng (`Slots used`, ví dụ `2 of 2`).
   - Tại mục `Disk 0`: Đọc dòng **`Type`** để xác nhận máy bạn đang dùng **`SSD (NVMe)`**, **`SSD (SATA)`** hay ổ cơ **`HDD`**, kèm tên model phần cứng. Chụp 01 ảnh màn hình thẻ **Performance** lưu tên `minh-chung-01-phan-cung.png`.

> [!TIP]
> Nếu ở mục `Disk` máy tính báo loại ổ cài hệ điều hành là `HDD` và biểu đồ `Active time` thường xuyên chạm `100%`, đó chính là nguyên nhân số 1 khiến máy khởi động chậm — nâng cấp lên ổ `SSD` sẽ cải thiện tốc độ phản hồi gấp 5–10 lần!

### Bước 3: Kiểm chứng dung lượng nhị phân (`GiB` vs `GB`) và đổi cơ số trạm `450m`

1. Mở **File Explorer** (`Win + E`) -> chọn **This PC** -> nhấp chuột phải vào ổ đĩa `Local Disk (C:)` -> chọn **Properties** (trên macOS chọn ổ `Macintosh HD` -> nhấn `Cmd + I`).
2. Quan sát dòng **Capacity**: bạn sẽ thấy con số chi tiết tính đến từng **Bytes** (ví dụ: `510.770.802.688 bytes`) nằm cạnh con số quy đổi (`475 GB`).
3. Mở ứng dụng **Calculator** trên máy:
   - Ở chế độ **Standard / Scientific**: Lấy con số `Bytes` vừa đọc được:
     - Chia cho `1.000.000.000` (`10⁹`) -> ghi kết quả chuẩn thập phân `GB` vào phiếu.
     - Chia cho `1.073.741.824` (`2³⁰`) -> ghi kết quả chuẩn nhị phân `GiB` vào phiếu và đối chiếu xem có khớp khít với con số hệ điều hành hiển thị không!
   - Chuyển Calculator sang chế độ **Programmer** (menu góc trên trái -> **Programmer**):
     - Nhấp chọn dòng **`DEC`** (Thập phân) và nhập độ sâu nhiệm vụ là `450`.
     - Đọc kết quả quy đổi tự động ở dòng **`BIN`** (`0001 1100 0010`) và **`HEX`** (`1C2`), sau đó tự kiểm tra nhẩm lại bằng tay (`1 × 16² + 12 × 16¹ + 2 × 16⁰ = 256 + 192 + 2 = 450`) rồi điền vào mục 3 của phiếu kiểm định.

### Bước 4: Giám sát tiến trình thực tế và lập kết luận chẩn đoán

1. Quay lại **Task Manager**, chuyển sang thẻ **Processes** (hoặc thẻ **Details** để xem kèm cột mã định danh **`PID`** — bạn cũng có thể bấm chuột phải vào thanh tiêu đề cột trong thẻ *Processes* và tích thêm cột **`PID`**).
2. Nhấp chuột vào tiêu đề cột **`Memory`** để sắp xếp các tiến trình từ tốn nhiều RAM nhất xuống thấp nhất.
3. Ghi lại **Top 3 tiến trình** đang chiếm nhiều bộ nhớ nhất vào bảng ở mục 4 của phiếu kiểm định (ghi rõ Tên tiến trình, `PID`, `% CPU`, dung lượng `MB` RAM và giải thích ngắn gọn ứng dụng đó đang làm nhiệm vụ gì, ví dụ: trình duyệt nhiều tab, trình soạn thảo, hay dịch vụ bảo mật Windows Defender).
4. *(Quan sát nâng cao)* Nhấn nút mở **Resource Monitor** (hoặc nhấn `Win + R` -> gõ `resmon`) trong 1 phút để quan sát trực tiếp tệp tin nào trên đĩa đang được đọc/ghi ở thẻ *Disk*. Chụp ảnh màn hình bảng sắp xếp tiến trình lưu tên `minh-chung-02-tien-trinh.png` và hoàn thiện phần kết luận của phiếu kiểm định.

> [!WARNING]
> Trong quá trình khảo sát tại Bước 4, bạn **chỉ quan sát và ghi nhận số liệu**, không nhấn `End task` vào các tiến trình hệ thống hoặc trình duyệt đang mở bài học để tránh mất bài đang làm dở!

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

### Thang điểm đánh giá (Rubric 10 điểm)

| Tiêu chí đánh giá | Trọng số | Yêu cầu đạt điểm tối đa |
| :--- | :---: | :--- |
| **1. Hồ sơ phần cứng & OS chính xác** | **3 điểm** | Trích xuất đầy đủ, đúng tên OS/Build, chế độ UEFI/BIOS, tên CPU, số nhân/luồng và đủ các mức Cache (`L1/L2/L3`) kèm ảnh chụp màn hình rõ nét. |
| **2. Kiểm toán bộ nhớ & Đổi cơ số** | **3 điểm** | Ghi đúng số `Bytes` gốc của ổ đĩa, tính đúng cả 2 giá trị `GB` (`10⁹`) và `GiB` (`2³⁰`), giải thích chuẩn xác nguyên nhân chênh lệch và đổi đúng mã độ sâu `450` sang `BIN`/`HEX`. |
| **3. Phân tích bảng tiến trình (`PID`, RAM, CPU)** | **3 điểm** | Bật được cột `PID`, liệt kê đúng Top 3 tiến trình chiếm tài nguyên thực tế trên máy kèm nhận xét đúng bản chất (ứng dụng người dùng hay tiến trình hệ thống). |
| **4. Kết luận chẩn đoán & Quy cách nộp bài** | **1 điểm** | Đưa ra nhận xét hợp lý về tình trạng sức khỏe máy tính hiện tại; đặt tên tệp và đóng gói minh chứng đúng chuẩn quy định. |
| **TỔNG CỘNG** | **10 điểm** | Đạt tối thiểu **7/10 điểm** để vượt qua trạm nhiệm vụ `450m`. |

### Quy cách đóng gói minh chứng nộp lên TinHocPortal
Đặt toàn bộ 3 tệp sau vào thư mục `CSE122_TH-OS01_<MSSV>` và nén thành tệp duy nhất **`CSE122_TH-OS01_<MSSV>.zip`**:
1. `phieu-kiem-dinh-tram-450m.md` (hoặc xuất ra `.pdf`) đã điền trọn vẹn 5 mục.
2. `minh-chung-01-phan-cung.png` (Ảnh chụp thẻ *Performance* trong Task Manager / System Information).
3. `minh-chung-02-tien-trinh.png` (Ảnh chụp danh sách tiến trình đã bật cột `PID` và sắp xếp theo `Memory`).

---

## Thử thách lặn sâu hơn (Nâng cao)

Dành cho các nhà thám hiểm muốn rèn kỹ năng quản trị chuyên nghiệp:
1. **Kiểm toán tiến trình khởi động cùng máy (*Startup Apps*):** Chuyển sang thẻ **Startup apps** trong Task Manager, thống kê xem có bao nhiêu ứng dụng đang ở trạng thái **`Enabled`** kèm mức `Startup impact = High`. Hãy xác định những ứng dụng không cần thiết tự bật lúc vừa mở máy (như trình cập nhật game, ứng dụng chat ít dùng) và đề xuất phương án tắt khởi động cùng hệ thống (`Disable`) để rút ngắn thời gian bật máy.
2. **Xuất báo cáo sức khỏe pin tàu lặn (Dành cho Laptop Windows):** Mở PowerShell và chạy lệnh `powercfg /batteryreport`, sau đó mở tệp báo cáo HTML vừa sinh ra để so sánh dung lượng pin thiết kế ban đầu (*Design Capacity*) với dung lượng sạc đầy thực tế hiện nay (*Full Charge Capacity*), từ đó tính tỷ lệ phần trăm độ chai pin của thiết bị!
