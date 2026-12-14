---
id: ch2-02
chapterId: ch2
order: 2
title: "Hệ đếm nhị phân và biểu diễn thông tin"
shortTitle: "Hệ đếm nhị phân & Biểu diễn thông tin"
summary: "Hiểu đơn vị bit/Byte, phân biệt chuẩn thập phân SI (KB/GB) với nhị phân IEC (KiB/GiB), chuyển đổi giữa cơ số 10–2–16, mã hóa văn bản ASCII/UTF-8 và số hóa hình ảnh RGB, âm thanh số."
status: published
badge: Bài học
badgeVariant: info
tags: [Hệ nhị phân, Thập lục phân, SI và IEC, UTF-8, Số hóa đa phương tiện]
videoUrl: ""
videoCaption: "Video • Hệ đếm nhị phân và biểu diễn thông tin"
videoDuration: "15:00"
practiceId: TH-OS01
rememberTitle: Ghi nhớ
rememberText: "1 Byte = 8 bit; nhà sản xuất ổ cứng tính dung lượng theo hệ SI (10^3) còn Windows tính theo hệ nhị phân IEC (2^10 = 1.024); UTF-8 là chuẩn mã hóa văn bản đa ngôn ngữ tương thích ngược 100% với ASCII."
readingTime: "15 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 2 • ÁNH SÁNG YẾU"
depth: "440m"
---

# Bài 02: Hệ đếm nhị phân và biểu diễn thông tin

 **TẦNG 2 • ÁNH SÁNG YẾU (200–1.000m)** | Chương 2 • Hệ điều hành & Máy tính
 **Thời gian đọc:** 15 phút | **Độ sâu trạm học:** 440m | **Chủ đề:** Hệ điều hành & Máy tính | **Điều kiện hoàn thành:** Đọc tối thiểu 15 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

- **Cách học hiệu quả:** Hãy chuẩn bị sẵn ứng dụng **Calculator** có sẵn trên máy tính và chuyển sang chế độ **Programmer** (Lập trình viên). Khi đọc tới từng ví dụ đổi cơ số giữa Thập phân (`DEC`), Nhị phân (`BIN`) và Thập lục phân (`HEX`), bạn hãy tự nhẩm tính trên giấy trước rồi bấm máy kiểm chứng lại ngay.
- **Điều kiện ghi nhận trên TinHocPortal:** Hoàn thành tối thiểu **15 phút** đọc và thực hành nháp phép tính, cuộn đạt mốc **90% bài học** và vượt qua 3 câu hỏi tự kiểm tra cuối bài.

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:
1. Giải thích vì sao máy tính sử dụng hệ nhị phân (`0` và `1`) và phân biệt chính xác đơn vị lưu trữ hệ thập phân (`KB`, `MB`, `GB`, `TB`) với hệ nhị phân chuẩn IEC (`KiB`, `MiB`, `GiB`, `TiB`).
2. Thực hiện thành thạo các phép chuyển đổi qua lại giữa hệ thập phân (cơ số 10), hệ nhị phân (cơ số 2) và hệ thập lục phân Hexadecimal (cơ số 16).
3. Phân biệt bảng mã ký tự ASCII với chuẩn mã hóa đa ngôn ngữ Unicode `UTF-8` để lý giải và xử lý lỗi hiển thị tiếng Việt ("lỗi font" / *Mojibake*).
4. Trình bày được nguyên lý số hóa hình ảnh (Pixel, hệ màu RGB) và âm thanh số (Lấy mẫu *Sampling* và Lượng tử hóa *Quantization*).

## Liên tưởng đại dương

Lặn xuống độ sâu `440m`, bóng tối ngày càng đặc quánh. Thế nhưng ngoài ô cửa kính tàu lặn, hàng đàn cá đèn lồng (*Lanternfish*) và sứa lược bất ngờ chớp tắt những đốm sáng sinh học theo nhịp điệu kỳ lạ để nhận diện đồng loại và truyền tin trong đêm tối đại dương. Sinh vật biển sâu không cần ngôn ngữ phức tạp; chỉ với hai trạng thái **Phát sáng (`1`)** và **Tắt sáng (`0`)**, chúng đã tạo nên cả một mạng lưới thông tin sống động. Bên trong hàng tỷ bóng bán dẫn của máy tính cũng vậy: dòng điện chỉ có hai trạng thái vật lý ổn định nhất là **Có điện áp cao (`1` — Bật)** và **Điện áp thấp (`0` — Tắt)**. Từ những đốm sáng `0–1` giản dị ấy, nhân loại đã mã hóa được cả kho tàng văn chương, bức tranh triệu màu lẫn những bản giao hưởng sống động.

---

## 2.1. Đơn vị đo thông tin: Bit, Byte và bí ẩn dung lượng ổ cứng bị "thiếu"

- **Bit (*Binary Digit* — ký hiệu `b` viết thường):** Là đơn vị thông tin nhỏ nhất trong máy tính, chỉ nhận một trong hai giá trị `0` hoặc `1`. Lưu ý tốc độ đường truyền mạng thường đo bằng *megabit trên giây* (`Mbps`).
- **Byte (ký hiệu `B` viết hoa):** Gồm một nhóm **8 bit** ghép lại (`1 Byte = 8 bits`). Với 8 vị trí mà mỗi vị trí có 2 khả năng, `1 Byte` biểu diễn được 2⁸ = 256 trạng thái khác nhau (từ `0` đến `255`). Dung lượng tệp tin và bộ nhớ thường đo bằng Byte.

Trong thực tế sử dụng máy tính, có hai hệ thống bội số song song tồn tại khiến người dùng rất dễ bối rối: **Hệ cơ số 10 (chuẩn SI)** do các nhà sản xuất ổ cứng sử dụng, và **Hệ cơ số 2 (chuẩn nhị phân IEC)** do kiến trúc bộ nhớ và hệ điều hành Windows sử dụng để tính toán.

| Tên gọi chuẩn SI (Cơ số 10) | Giá trị thập phân (10ⁿ) | Tên gọi chuẩn IEC (Cơ số 2) | Giá trị nhị phân (2ⁿ) | Độ lệch xấp xỉ |
| :--- | :--- | :--- | :--- | :---: |
| **1 KB** (*Kilobyte*) | 10³ = `1.000 B` | **1 KiB** (*Kibibyte*) | 2¹⁰ = `1.024 B` | `~2,4%` |
| **1 MB** (*Megabyte*) | 10⁶ = `1.000.000 B` | **1 MiB** (*Mebibyte*) | 2²⁰ = `1.048.576 B` | `~4,9%` |
| **1 GB** (*Gigabyte*) | 10⁹ = `1.000.000.000 B` | **1 GiB** (*Gibibyte*) | 2³⁰ = `1.073.741.824 B` | `~7,4%` |
| **1 TB** (*Terabyte*) | 10¹² = `1.000.000.000.000 B` | **1 TiB** (*Tebibyte*) | 2⁴⁰ = `1.099.511.627.776 B` | `~10,0%` |

> [!TIP]
> **Giải mã hiện tượng mua ổ SSD `500 GB` nhưng cắm vào Windows chỉ thấy `465 GB`:** Ổ cứng của bạn hoàn toàn không bị lỗi hay ăn bớt! Nhà sản xuất đóng gói đúng `500 × 10⁹ = 500.000.000.000 Bytes`. Khi cắm vào Windows, hệ điều hành lấy tổng số Byte này chia cho `2³⁰` (`1.073.741.824`) để tính theo đơn vị nhị phân `GiB` (nhưng trên giao diện Windows vẫn quen hiển thị nhãn là `GB`): `500.000.000.000 / 1.073.741.824 ≈ 465,66 GiB`. Trong khi đó, macOS (từ bản Snow Leopard trở đi) chia theo `10⁹` nên sẽ hiển thị gần đúng `500 GB`.

---

## 2.2. Hệ đếm cơ số 10, cơ số 2 (Nhị phân) và cơ số 16 (Thập lục phân)

Con người quen dùng **Hệ thập phân (cơ số 10)** gồm 10 chữ số `0..9`. Máy tính dùng **Hệ nhị phân (cơ số 2)** gồm `0, 1`. Tuy nhiên, chuỗi nhị phân rất dài và dễ nhìn nhầm (ví dụ `110101100101`), nên các kỹ sư dùng thêm **Hệ thập lục phân — Hexadecimal (cơ số 16)** để viết gọn chuỗi nhị phân (cứ **4 bit nhị phân** gom lại vừa khít **1 ký tự Hex**).

Hệ cơ số 16 dùng 16 ký hiệu: các chữ số từ `0` đến `9`, và 6 chữ cái in hoa biểu diễn giá trị từ 10 đến 15:
- `A` = 10, `B` = 11, `C` = 12, `D` = 13, `E` = 14, `F` = 15.

### Quy tắc chuyển đổi giữa các hệ cơ số

```mermaid
flowchart LR
    DEC["Thập phân (Cơ số 10)"] -->|"Chia liên tiếp cho 2, đọc số dư ngược từ dưới lên"| BIN["Nhị phân (Cơ số 2)"]
    BIN -->|"Nhân từng bit với lũy thừa 2^i rồi cộng tổng"| DEC
    BIN -->|"Nhóm 4 bit từ phải sang trái"| HEX["Thập lục phân (Cơ số 16)"]
    HEX -->|"Tách mỗi ký tự thành 4 bit nhị phân"| BIN
```

#### Ví dụ 1: Đổi số thập phân `45` sang hệ nhị phân
Ta chia nguyên liên tiếp cho `2` và ghi lại phần dư:
- `45 : 2 = 22` dư **`1`** (bit trọng số thấp nhất — LSB)
- `22 : 2 = 11` dư **`0`**
- `11 : 2 = 5` dư **`1`**
- `5 : 2 = 2` dư **`1`**
- `2 : 2 = 1` dư **`0`**
- `1 : 2 = 0` dư **`1`** (bit trọng số cao nhất — MSB)

Đọc ngược phần dư từ dưới lên trên: `45₁₀ = 101101₂` (hay viết đủ 1 Byte 8-bit bằng cách thêm số `0` vào bên trái: `00101101`).

#### Ví dụ 2: Kiểm tra ngược từ nhị phân `00101101` sang thập phân và sang Hex
- **Sang thập phân:** Cộng các vị trí có bit `1` theo trọng số `2^i` (tính `i=0` từ phải sang trái):  
  `00101101₂ = 1 × 2⁵ + 1 × 2³ + 1 × 2² + 1 × 2⁰ = 32 + 8 + 4 + 1 = 45₁₀`
- **Sang thập lục phân (Hex):** Tách `00101101` thành hai cụm 4-bit:
  - Cụm trái: `0010` = `2₁₀` -> ký tự Hex là `2`.
  - Cụm phải: `1101` = `8 + 4 + 0 + 1 = 13₁₀` -> ký tự Hex là `D`.
  - Kết quả: `45₁₀ = 2D₁₆` (trong lập trình và thiết kế thường viết là `0x2D` hoặc mã màu `#3B82F6`).

---

## 2.3. Biểu diễn văn bản: Từ bảng mã ASCII đến chuẩn toàn cầu Unicode UTF-8

Máy tính không lưu "chữ A" mà lưu một con số nguyên đại diện cho chữ cái đó thông qua quy ước gọi là **Bảng mã ký tự (*Character Encoding*)**:

1. **Bảng mã ASCII (*American Standard Code for Information Interchange*):**
   - Ra đời thập niên 1960, sử dụng **7 bit** (thường đặt trong 1 Byte) để mã hóa `2⁷ = 128` ký tự tiếng Anh cơ bản, chữ số và ký tự điều khiển.
   - Ví dụ kinh điển: Chữ `'A'` có mã thập phân `65` (`01000001`), chữ `'a'` là `97` (`01100001`), chữ số `'0'` là `48` (`00110000`), dấu cách Space là `32`.
   - *Hạn chế:* 128 hay mở rộng lên 256 vị trí (Extended ASCII) hoàn toàn không đủ chỗ cho tiếng Việt có dấu, chữ Hán, chữ Nhật, chữ Ả Rập hay các biểu tượng Emoji ``. Trước đây Việt Nam từng phải dùng nhiều bảng mã cục bộ khác nhau như `TCVN3`, `VNI Windows`, dẫn đến tình trạng mang văn bản sang máy khác bị biến dạng chữ.

2. **Unicode và phương thức mã hóa `UTF-8`:**
   - **Unicode** là bộ quy chuẩn thống nhất toàn cầu gán cho mỗi ký tự của mọi ngôn ngữ trên thế giới (kể cả ký hiệu toán học và Emoji) một mã định danh duy nhất gọi là *Code Point* (hiện hỗ trợ hơn 149.000 ký tự).
   - **`UTF-8` (*8-bit Unicode Transformation Format*)** là cách lưu trữ Unicode phổ biến nhất trên hơn 98% trang web hiện nay nhờ cơ chế **độ dài biến thiên thông minh từ 1 đến 4 Byte**:
     - Các ký tự tiếng Anh không dấu (`A-Z`, `0-9`): Chỉ tốn đúng **1 Byte** và tương thích ngược 100% với ASCII.
     - Các ký tự tiếng Việt có dấu (như `ă`, `ê`, `ệ`, `ư`): Thường dùng **2 đến 3 Byte** (ví dụ chữ `'ệ'` chiếm 3 Byte `E1 BB 87` ở hệ Hex).
     - Các biểu tượng Emoji (như mã điểm `U+1F600`, `U+1F680`): Dùng **4 Byte**.

> [!WARNING]
> **Nguyên nhân gây lỗi chữ loạn xạ khi mở file CSV hoặc văn bản tiếng Việt:** Nếu một tệp văn bản được lưu bằng chuẩn `UTF-8`, nhưng phần mềm đọc (như một số phiên bản Microsoft Excel cũ mở trực tiếp file `.csv`) lại diễn giải chuỗi Byte đó theo bảng mã 1-byte `Windows-1252`, chữ `"Hệ điều hành"` sẽ bị đọc chệch thành `"Há»‡ Ä‘iá» u hÃ nh"`. Khắc phục bằng cách chọn chuẩn mã hóa **`UTF-8` (hoặc `UTF-8 with BOM`)** khi xuất và nhập dữ liệu!

---

## 2.4. Số hóa Hình ảnh và Âm thanh trong máy tính

Thế giới tự nhiên mang tín hiệu liên tục (*Analog*), còn máy tính chỉ hiểu các con số rời rạc (*Digital*). Quá trình chuyển đổi hình ảnh và âm thanh thực tế vào máy tính diễn ra như sau:

### 1. Biểu diễn hình ảnh số (Raster / Bitmap Image)
- Màn hình và bức ảnh kỹ thuật số được chia thành một lưới dày đặc các ô vuông nhỏ li ti gọi là **Điểm ảnh (*Pixel — Picture Element*)**. Ví dụ màn hình chuẩn Full HD `1920 × 1080` có tổng cộng `2.073.600` điểm ảnh.
- Mỗi điểm ảnh được tạo màu bằng cách pha trộn 3 nguồn sáng cơ bản **Đỏ (Red) – Lục (Green) – Lam (Blue)** theo mô hình **RGB 24-bit (*True Color*)**:
  - Kênh Red: `8 bit` (giá trị `0–255`)
  - Kênh Green: `8 bit` (giá trị `0–255`)
  - Kênh Blue: `8 bit` (giá trị `0–255`)
- Tổng cộng mỗi Pixel chiếm `24 bit = 3 Bytes`, tạo ra `2²⁴ ≈ 16,77 triệu` sắc thái màu. Chẳng hạn, mã màu chủ đạo của Tầng Ánh Sáng Yếu trên TinHocPortal là `#3B82F6` tương ứng với `Red = 59` (`3B`), `Green = 130` (`82`), `Blue = 246` (`F6`).

### 2. Biểu diễn âm thanh số (Digital Audio)
Sóng âm trong nước biển hay không khí là dao động liên tục. Để lưu thành file `.wav` hay `.mp3`, bộ chuyển đổi ADC (*Analog-to-Digital Converter*) trong microphone thực hiện 2 bước:
- **Lấy mẫu (*Sampling*):** Đo biên độ sóng âm theo những khoảng thời gian đều đặn. **Tần số lấy mẫu (*Sample Rate*)** chuẩn CD âm nhạc là `44,1 kHz` — nghĩa là máy tính đo cao độ sóng âm **44.100 lần mỗi giây**.
- **Lượng tử hóa (*Quantization / Bit Depth*):** Làm tròn giá trị biên độ đo được thành chuỗi nhị phân cố định (ví dụ `16-bit` cho phép chia biên độ âm thanh thành `2¹⁶ = 65.536` mức chi tiết). Tần số lấy mẫu và độ sâu bit càng cao, âm thanh càng trung thực nhưng dung lượng tệp càng lớn.

---

## Tóm tắt nhanh tại trạm lặn

- `1 Byte = 8 bits` biểu diễn được `2⁸ = 256` giá trị; cần phân biệt bội số thập phân `10³` (`KB`, `GB`) của nhà sản xuất phần cứng với bội số nhị phân `2¹⁰` (`KiB`, `GiB`) mà hệ điều hành dùng để tính toán bộ nhớ.
- Hệ **Thập lục phân (Hex — cơ số 16)** dùng các ký hiệu `0–9` và `A–F`, giúp rút gọn mỗi cụm **4 bit nhị phân** thành đúng **1 ký tự Hex** (rất phổ biến trong địa chỉ bộ nhớ và mã màu `#RRGGBB`).
- **`UTF-8`** là chuẩn mã hóa văn bản phổ biến nhất thế giới hiện nay, tương thích ngược với ASCII (1 Byte cho chữ không dấu) và hỗ trợ trọn vẹn tiếng Việt có dấu cùng mọi ngôn ngữ khác.
- Hình ảnh số được cấu thành từ lưới **Pixel** pha màu **RGB**; âm thanh số được thu nhận bằng cách **Lấy mẫu (Sampling)** theo thời gian và **Lượng tử hóa (Bit Depth)** biên độ sóng.

---

## Tự kiểm tra & Minh chứng hoàn thành

**Câu 1:** Chuỗi nhị phân 8-bit `11001010` khi chuyển sang hệ thập phân (cơ số 10) và hệ thập lục phân (cơ số 16) lần lượt có giá trị là bao nhiêu?
- A. Thập phân `202` — Thập lục phân `CA`
- B. Thập phân `198` — Thập lục phân `C6`
- C. Thập phân `202` — Thập lục phân `1210`
- D. Thập phân `101` — Thập lục phân `AC`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: A**  
*Giải thích:*  
- Tính sang thập phân: `1×2⁷ + 1×2⁶ + 1×2³ + 1×2¹ = 128 + 64 + 8 + 2 = 202₁₀`.  
- Tách 4-bit sang Hex: `1100` = `12₁₀ = C`; `1010` = `10₁₀ = A`. Ghép lại được `CA`.
</details>

---

**Câu 2:** Một bức ảnh kỹ thuật số không nén có độ phân giải `1000 × 1000` điểm ảnh (1 triệu Pixel), sử dụng hệ màu chuẩn **RGB 24-bit** (chưa tính phần header siêu dữ liệu). Dung lượng dữ liệu thô của bức ảnh này xấp xỉ bao nhiêu?
- A. Khoảng `3.000.000 Bytes` (tức `3 MB` theo hệ cơ số 10)
- B. Khoảng `24.000.000 Bytes`
- C. Khoảng `1.000.000 Bytes`
- D. Khoảng `8.000.000 Bytes`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: A**  
*Giải thích:* Mỗi Pixel màu RGB 24-bit tiêu tốn `24 bits = 3 Bytes` (1 Byte cho Đỏ, 1 Byte cho Lục, 1 Byte cho Lam). Với `1.000.000` Pixel, dung lượng thô là `1.000.000 × 3 = 3.000.000 Bytes` (tương đương `3 MB` thập phân hoặc khoảng `2,86 MiB` nhị phân). Các định dạng như `.jpg` hay `.png` dùng thuật toán nén để giảm con số này xuống nhỏ hơn nhiều.
</details>

---

**Câu 3:** Để đảm bảo tệp dữ liệu danh sách sinh viên có họ tên tiếng Việt đầy đủ dấu thanh mở đúng trên cả Windows, macOS, Linux và các nền tảng web mà không bị lỗi hiển thị ký tự lạ, bạn nên lưu tệp với bảng mã nào?
- A. ASCII 7-bit tiêu chuẩn
- B. TCVN3 (ABC)
- C. VNI Windows
- D. Unicode `UTF-8`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: D**  
*Giải thích:* `UTF-8` là chuẩn mã hóa Unicode quốc tế được hỗ trợ mặc định trên mọi hệ điều hành hiện đại, trình duyệt web và cơ sở dữ liệu, loại bỏ hoàn toàn xung đột bảng mã cục bộ cũ như TCVN3 hay VNI.
</details>
