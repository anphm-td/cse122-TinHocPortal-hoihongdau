---
id: ch2-02
chapterId: ch2
order: 2
title: "CPU, RAM, Bộ nhớ & Biểu diễn nhị phân"
shortTitle: "CPU, RAM & Biểu diễn nhị phân"
summary: "Hiểu thông số CPU, phân cấp bộ nhớ từ thanh ghi đến SSD, cách chuyển đổi hệ nhị phân–thập phân–thập lục phân và phân biệt đơn vị SI (GB) với IEC (GiB)."
status: published
badge: Bài học
badgeVariant: info
tags: [CPU, RAM, Phân cấp bộ nhớ, Nhị phân, Đơn vị dung lượng]
videoUrl: ""
videoCaption: "Video • CPU, RAM, Bộ nhớ & Biểu diễn nhị phân"
videoDuration: "16:15"
practiceId: TH-OS01
rememberTitle: Ghi nhớ
rememberText: "1 Byte = 8 bit; RAM là bộ nhớ khả biến (mất dữ liệu khi mất điện); còn 1 GiB = 1.024 MiB lớn hơn 1 GB = 1.000 MB nên ổ đĩa 512 GB chỉ hiển thị khoảng 476 GiB trong Windows."
---

# CPU, RAM, Bộ nhớ & Biểu diễn nhị phân

## Mục tiêu bài học

Tiếp tục lặn sâu hơn trong **Tầng Ánh Sáng Yếu (200–1.000m)**, bạn sẽ mổ xẻ hai bộ phận quyết định tốc độ máy tính là CPU và hệ thống bộ nhớ, đồng thời giải mã ngôn ngữ duy nhất mà mạch điện hiểu được — **dãy bit 0 và 1**. Sau bài học, sinh viên có thể:

- Đọc hiểu các thông số kỹ thuật cơ bản của CPU (xung nhịp GHz, số nhân, số luồng, bộ nhớ đệm Cache).
- So sánh được các tầng trong **phân cấp bộ nhớ** (Thanh ghi, Cache, RAM, ROM, SSD/HDD) theo tốc độ, dung lượng và tính khả biến.
- Chuyển đổi thành thạo giữa hệ **nhị phân (cơ số 2)**, **thập phân (cơ số 10)** và **thập lục phân (cơ số 16)**.
- Quy đổi chính xác đơn vị dung lượng theo chuẩn **SI (KB/MB/GB)** và **IEC (KiB/MiB/GiB)**.

## 1. Thông số CPU và Phân cấp bộ nhớ (Memory Hierarchy)

Hiệu năng xử lý của CPU phụ thuộc vào tổ hợp nhiều yếu tố chứ không chỉ riêng tốc độ xung nhịp:

- **Xung nhịp (Clock Speed — GHz):** Số chu kỳ đồng hồ thực hiện mỗi giây. Ví dụ `3.5 GHz` tương đương `3,5 tỷ` chu kỳ mỗi giây.
- **Số nhân (Cores) & Số luồng (Threads):** Mỗi nhân là một đơn vị xử lý độc lập; công nghệ siêu phân luồng (Hyper-Threading / SMT) cho phép 1 nhân vật lý xử lý đồng thời 2 luồng lệnh.
- **Bộ nhớ đệm (Cache L1, L2, L3):** Bộ nhớ SRAM cực nhanh tích hợp trong CPU để lưu dữ liệu và lệnh hay dùng nhất.

Hệ thống máy tính tổ chức bộ nhớ theo hình **kim tự tháp phân cấp**: càng gần CPU tốc độ càng cao, chi phí trên mỗi MB càng đắt và dung lượng càng nhỏ.

| Tầng bộ nhớ | Tốc độ truy xuất | Dung lượng phổ biến | Tính khả biến (Volatile) | Vai trò chính |
| --- | --- | --- | --- | --- |
| **Thanh ghi (Register)** | Nhanh nhất (< 1 ns) | Vài trăm Byte | Khả biến (mất khi tắt máy) | Giữ toán hạng và địa chỉ lệnh ngay trong CPU |
| **Cache (L1/L2/L3)** | Rất nhanh (1–15 ns) | Vài KB đến vài chục MB | Khả biến | Đệm lệnh/dữ liệu nóng giữa CPU và RAM |
| **RAM (DRAM)** | Nhanh (50–100 ns) | 8 GB – 64 GB | Khả biến | Chứa hệ điều hành và ứng dụng đang chạy |
| **ROM / Flash UEFI** | Trung bình | Vài MB | Bất biến (Non-volatile) | Lưu chương trình khởi động BIOS/UEFI |
| **SSD (NVMe / SATA)** | Khá nhanh (0,05–0,5 ms) | 256 GB – 4 TB | Bất biến | Lưu trữ lâu dài hệ điều hành, ứng dụng, dữ liệu |
| **HDD (Đĩa từ cơ học)** | Chậm nhất (5–12 ms) | 1 TB – 20 TB | Bất biến | Lưu trữ khối lượng lớn giá rẻ, sao lưu |

## 2. Biểu diễn nhị phân, thập lục phân và mã hóa ký tự

Mạch điện tử kỹ thuật số hoạt động dựa trên hai trạng thái điện áp ổn định: tắt (`0`) và bật (`1`). Mỗi chữ số `0` hoặc `1` gọi là **1 bit (binary digit)** — đơn vị thông tin nhỏ nhất. Nhóm **8 bit** tạo thành **1 Byte** (biểu diễn được `2⁸ = 256` trạng thái từ `0` đến `255`).

### Quy đổi hệ thập phân ↔ nhị phân ↔ thập lục phân

- **Nhị phân sang Thập phân:** Nhân từng bit với lũy thừa của `2` theo vị trí từ phải sang trái (bắt đầu từ `2⁰ = 1`).
  - Ví dụ: `(101101)₂ = 1×32 + 0×16 + 1×8 + 1×4 + 0×2 + 1×1 = 45₁₀`.
- **Thập phân sang Nhị phân:** Chia liên tiếp cho `2`, lấy phần dư và đọc ngược từ dưới lên.
  - Ví dụ đổi `25₁₀`: `25 / 2 = 12 dư 1`, `12 / 2 = 6 dư 0`, `6 / 2 = 3 dư 0`, `3 / 2 = 1 dư 1`, `1 / 2 = 0 dư 1` → đọc ngược thành `(11001)₂`.
- **Nhị phân sang Thập lục phân (Hex, cơ số 16: `0–9, A–F`):** Gom từng nhóm **4 bit** từ phải sang trái.
  - Ví dụ: `(1101 1010)₂` → `1101 = 13 = D`, `1010 = 10 = A` → `0xDA`. Hệ Hex giúp lập trình viên đọc địa chỉ RAM và mã màu gọn gấp 4 lần nhị phân.

### Mã hóa văn bản: ASCII và Unicode (UTF-8)

- **ASCII chuẩn (7 bit):** Mã hóa 128 ký tự tiếng Anh, chữ số và ký tự điều khiển (ví dụ `'A' = 65₁₀ = 01000001₂`, `'a' = 97₁₀`). Không đủ chỗ cho tiếng Việt có dấu.
- **Unicode / UTF-8:** Chuẩn quốc tế mã hóa hơn 149.000 ký tự của mọi ngôn ngữ (gồm cả tiếng Việt và Emoji). UTF-8 dùng độ dài linh hoạt từ 1 đến 4 Byte/ký tự, tương thích ngược hoàn toàn với ASCII.

## 3. Đơn vị đo dung lượng: Chuẩn SI và Chuẩn IEC

Một nguyên nhân kinh điển khiến người dùng thắc mắc khi mua ổ cứng mới nằm ở sự khác biệt giữa **chuẩn thập phân (SI)** mà nhà sản xuất ổ đĩa sử dụng và **chuẩn nhị phân (IEC)** mà hệ điều hành Windows hiển thị:

| Bậc | Chuẩn SI (cơ số 1000) | Giá trị theo Byte | Chuẩn IEC (cơ số 1024) | Giá trị theo Byte |
| --- | --- | --- | --- | --- |
| 1 | **1 KB** (Kilobyte) | `1.000` B | **1 KiB** (Kibibyte) | `1.024` B (`2¹⁰`) |
| 2 | **1 MB** (Megabyte) | `1.000²` B | **1 MiB** (Mebibyte) | `1.024²` B (`2²⁰`) |
| 3 | **1 GB** (Gigabyte) | `1.000³` B | **1 GiB** (Gibibyte) | `1.024³` B (`2³⁰`) |
| 4 | **1 TB** (Terabyte) | `1.000⁴` B | **1 TiB** (Tebibyte) | `1.024⁴` B (`2⁴⁰`) |

**Ví dụ thực tế:** Một ổ SSD ghi nhãn **512 GB** (chuẩn SI) có tổng dung lượng là `512 × 1.000.000.000 = 512.000.000.000 Byte`. Khi Windows chia cho `1.024³` (`1.073.741.824`) để hiển thị theo chuẩn nhị phân, dung lượng nhận được là:

```text
512.000.000.000 / 1.073.741.824 ≈ 476,84 GiB
```

Lưu ý thêm: ký hiệu **`b` viết thường là bit**, còn **`B` viết hoa là Byte**. Đường truyền Internet tốc độ `100 Mbps` (Megabit/giây) tương đương tốc độ tải tệp tối đa lý thuyết là `100 / 8 = 12,5 MB/s` (Megabyte/giây).

## Lỗi thường gặp & Cách khắc phục

- **Nhầm `Mbps` với `MB/s`:** Khi thấy gói mạng 160 Mbps mà tải tệp chỉ đạt ~20 MB/s, người dùng tưởng nhà mạng bóp băng thông. Hãy luôn chia tốc độ `Mbps` cho `8` để đổi sang `MB/s`.
- **Quên lưu tài liệu đang mở trên RAM:** Vì RAM là bộ nhớ khả biến, cúp điện đột ngột khiến toàn bộ dữ liệu chưa lưu xuống SSD bị mất sạch. Khắc phục bằng cách bật **AutoSave** và tạo thói quen nhấn `Ctrl + S`.
- **Đọc ngược thứ tự bit khi chuyển đổi thập phân sang nhị phân:** Khi chia liên tiếp cho 2, số dư đầu tiên là bit thấp nhất (LSB — nằm ngoài cùng bên phải), số dư cuối cùng là bit cao nhất (MSB — nằm ngoài cùng bên trái).

## Tự kiểm tra nhanh

1. Chuyển số thập phân `42₁₀` sang dạng nhị phân 8 bit và dạng thập lục phân (Hex).
2. Vì sao mất điện đột ngột làm mất nội dung chưa lưu trong RAM nhưng không xóa mất hệ điều hành Windows trên ổ SSD?
3. Một tệp ảnh nặng `4 MiB` chứa chính xác bao nhiêu Byte và bao nhiêu bit?
4. Một đường truyền Internet có tốc độ `80 Mbps` cần tối thiểu bao nhiêu giây để tải một tệp kích thước `100 MB` (bỏ qua hao hụt giao thức)?
