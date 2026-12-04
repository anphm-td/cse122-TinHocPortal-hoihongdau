---
id: ch2-06
chapterId: ch2
order: 6
title: "Ôn tập: Hệ điều hành & Máy tính trước kiểm tra"
shortTitle: "Ôn tập: Hệ điều hành & Máy tính"
summary: "Hệ thống hóa toàn bộ kiến thức trọng tâm Chương 2, bảng công thức quy đổi nhanh và chiến thuật vượt qua Trùm Mực Ma Cà Rồng (≥ 7/10 trong 15 phút) để mở khóa Chương 3."
status: published
badge: Ôn tập
badgeVariant: warning
tags: [Ôn tập, Kiểm tra, Hệ điều hành, Von Neumann, Mực Ma Cà Rồng]
videoUrl: ""
videoCaption: "Video • Ôn tập Hệ điều hành & Máy tính trước kiểm tra"
videoDuration: "12:30"
practiceId: TH-OS03
rememberTitle: Ghi nhớ
rememberText: "Bài kiểm tra cuối Chương 2 gồm 10 câu trong 15 phút; đạt từ 7/10 trở lên sẽ hạ Trùm Mực Ma Cà Rồng và mở khóa Chương 3 (Mạng máy tính & Internet) — bạn có thể ôn tập và thi lại không giới hạn."
---

# Ôn tập: Hệ điều hành & Máy tính trước kiểm tra

## Mục tiêu bài học

Trước khi chạm trán **Trùm tầng Ánh Sáng Yếu (200–1.000m) — Mực Ma Cà Rồng**, bài ôn tập này giúp bạn kết nối 5 bài học của Chương 2 thành một bức tranh mạch lạc và rà soát nhanh những điểm thường ra trong đề kiểm tra:

- Hệ thống hóa đầy đủ 5 trụ cột: Kiến trúc Von Neumann, CPU/RAM & Nhị phân, Hệ điều hành & Tiến trình, Hệ thống tệp & Đường dẫn, Ngoại vi/Driver & Tối ưu.
- Nắm vững bảng công thức quy đổi nhị phân – thập phân – SI/IEC để tính nhanh không nhầm dấu.
- Tránh các "bẫy" trắc nghiệm phổ biến và hoàn thành tốt mục tiêu **≥ 7/10** để mở khóa Chương 3.

## 1. Bản đồ tổng kết kiến thức Chương 2

| Bài học | Trọng tâm cốt lõi | Từ khóa cần nhớ chắc |
| --- | --- | --- |
| **2.1 Kiến trúc & Von Neumann** | 5 khối chức năng (CU, ALU, Bộ nhớ chính, Nhập, Xuất), nguyên lý chương trình lưu trữ, 3 loại Bus, chu kỳ lệnh | `Stored-Program`, `Data/Address/Control Bus`, `Fetch → Decode → Execute → Store`, `PC`, `IR` |
| **2.2 CPU, RAM & Nhị phân** | Phân cấp bộ nhớ (Register → Cache → RAM → ROM → SSD → HDD), chuyển đổi cơ số 2/10/16, ASCII/UTF-8, chuẩn SI vs IEC | `1 Byte = 8 bit`, `RAM khả biến`, `ROM bất biến`, `1 KiB = 1.024 B`, `Mbps / 8 = MB/s` |
| **2.3 Hệ điều hành & Tiến trình** | Nhân (Kernel) – Vỏ (Shell), phân biệt Program/Process/Thread, vòng đời 5 trạng thái, bộ nhớ ảo, Task Manager | `New → Ready → Running → Waiting → Terminated`, `Context Switch`, `Deadlock`, `Pagefile/Swap`, `Thrashing` |
| **2.4 Tệp, Thư mục & Đường dẫn** | Phần mở rộng tệp, NTFS vs FAT32 vs exFAT vs ext4, cây thư mục Windows (`\`) vs Linux (`/`), đường dẫn tuyệt đối & tương đối | `FAT32 giới hạn 4 GB`, `exFAT dùng chéo Windows/macOS`, `.` hiện tại, `..` thư mục cha, ký tự cấm |
| **2.5 Ngoại vi, Driver & Tối ưu** | Polling vs Interrupt vs DMA, Driver & Plug-and-Play, chuỗi khởi động POST → UEFI/BIOS → Bootloader → OS, tối ưu an toàn | `IRQ`, `DMA`, `UEFI + GPT + Secure Boot`, `TRIM cho SSD`, `Defrag cho HDD`, `Device Manager` |

## 2. Công thức nhanh và Bảng đối chiếu hay ra thi

### Bảng lũy thừa của 2 để nhẩm nhanh nhị phân 8-bit

| Vị trí bit (từ trái sang phải) | Bit 7 | Bit 6 | Bit 5 | Bit 4 | Bit 3 | Bit 2 | Bit 1 | Bit 0 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Lũy thừa** | `2⁷` | `2⁶` | `2⁵` | `2⁴` | `2³` | `2²` | `2¹` | `2⁰` |
| **Giá trị thập phân** | `128` | `64` | `32` | `16` | `8` | `4` | `2` | `1` |

*Mẹo nhẩm nhanh:* Để đổi `75₁₀` sang nhị phân 8 bit, tách thành tổng các lũy thừa của 2 từ lớn đến nhỏ: `75 = 64 + 8 + 2 + 1` → bật bit ở vị trí `64, 8, 2, 1` thành `01001011₂`. Đổi sang Hex bằng cách tách đôi 4 bit: `0100 = 4`, `1011 = 11 = B` → `0x4B`.

### Phím tắt và Công cụ hệ thống Windows cần thuộc

- `Ctrl + Shift + Esc`: Mở trực tiếp **Task Manager** để kiểm tra CPU, RAM, Disk và kết thúc ứng dụng treo.
- `Win + E`: Mở **File Explorer**.
- `Win + X`: Mở menu quản trị nhanh (Device Manager, Disk Management, Terminal, Task Manager).
- `Win + R`: Mở hộp thoại **Run** (ví dụ gõ `msinfo32` xem cấu hình chi tiết, `cmd` mở dòng lệnh, `cleanmgr` dọn ổ đĩa).

## 3. Chiến thuật Đấu Trùm Mực Ma Cà Rồng (10 câu / 15 phút)

Thể lệ cổng qua Chương 2:

- **Cấu trúc đề:** `10 câu` trắc nghiệm ngẫu nhiên từ ngân hàng chuẩn hóa, thời gian `15 phút` (trung bình `1,5 phút/câu`).
- **Điều kiện hạ Trùm & mở khóa Chương 3:** Đạt tối thiểu **7/10 điểm** (mỗi câu đúng gây `10 sát thương` lên thanh `100 HP` của Mực Ma Cà Rồng; có `3 bình oxy` dự phòng). Không giới hạn số lượt thi lại nếu cần củng cố thêm.

**Chiến thuật làm bài hiệu quả:**
1. **Đọc kỹ đơn vị trong câu hỏi tính toán:** Kiểm tra đề hỏi **bit (`b`)** hay **Byte (`B`)**, hỏi chuẩn **SI (`1.000`)** hay chuẩn **IEC (`1.024`)**.
2. **Vẽ nháp nhanh 2 dòng với câu đường dẫn và tiến trình:** Với đường dẫn tương đối, mỗi dấu `..` là xóa đi một thư mục ở cuối đường dẫn hiện tại. Với tiến trình, nhớ quy luật: từ `Waiting` khi xong I/O phải quay về **`Ready`** xếp hàng, **không nhảy thẳng** vào `Running`.
3. **Làm câu lý thuyết nhận biết trước, câu tính toán sau:** Dành 3 phút cuối kiểm tra lại toàn bộ 10 đáp án trước khi nộp bài.

## Lỗi thường gặp & Cách khắc phục

- **Nhầm FAT32 với NTFS/exFAT khi gặp câu hỏi chép tệp lớn hơn 4 GB:** Nhớ ngay con số mốc **4 GB** là giới hạn cứng của FAT32; cần lưu tệp lớn sang máy đa hệ điều hành thì chọn **exFAT**.
- **Nhầm ROM là bộ nhớ chỉ ghi hoặc mất dữ liệu khi tắt máy:** ROM là bộ nhớ **bất biến (Non-volatile)** giữ dữ liệu khi mất điện (chứa BIOS/UEFI); còn **RAM** mới là bộ nhớ **khả biến (Volatile)**.
- **Nhầm trình tự khởi động máy tính:** Luôn nhớ **POST → UEFI/BIOS → Bootloader → Nhân Hệ điều hành** (kiểm tra phần cứng trước rồi mới nạp hệ điều hành).

## Tự kiểm tra nhanh

1. Một thanh RAM 16 GB bị ngắt nguồn đột ngột, dữ liệu nào bị mất và dữ liệu nào còn nguyên trên máy tính?
2. Chuyển nhanh số thập phân `105₁₀` sang nhị phân 8 bit và mã thập lục phân (Hex).
3. Cho biết kết quả khi đang ở thư mục `D:\HocTap\CSE122\Ch2` và thực hiện đường dẫn tương đối `..\..\TaiLieu\DeCuong.pdf`.
4. Nếu máy tính mở quá nhiều ứng dụng khiến ổ đĩa liên tục báo 100% và chuột giật mạnh dù CPU chỉ ở mức 20%, hiện tượng này gọi là gì và giải pháp phần cứng triệt để nhất là gì?
