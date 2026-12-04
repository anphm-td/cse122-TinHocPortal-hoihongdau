---
id: ch2-05
chapterId: ch2
order: 5
title: "Thiết bị ngoại vi, Driver & Tối ưu hệ thống"
shortTitle: "Ngoại vi, Driver & Tối ưu"
summary: "Hiểu cơ chế giao tiếp thiết bị ngoại vi qua Interrupt/DMA, vai trò của Driver và BIOS/UEFI khi khởi động, cùng các nguyên tắc bảo trì, tối ưu máy tính an toàn."
status: published
badge: Bài học
badgeVariant: info
tags: [Thiết bị ngoại vi, Driver, UEFI, Khởi động, Tối ưu hệ thống]
videoUrl: ""
videoCaption: "Video • Thiết bị ngoại vi, Driver & Tối ưu hệ thống"
videoDuration: "13:50"
practiceId: TH-OS02
rememberTitle: Ghi nhớ
rememberText: "Driver là 'thông dịch viên' giúp hệ điều hành điều khiển phần cứng; khi bảo trì hệ thống, chỉ dùng TRIM cho ổ SSD (không chống phân mảnh kiểu HDD) và luôn tải Driver từ trang chủ nhà sản xuất."
---

# Thiết bị ngoại vi, Driver & Tối ưu hệ thống

## Mục tiêu bài học

Hoàn tất chặng khám phá **Tầng Ánh Sáng Yếu (200–1.000m)**, bạn sẽ tìm hiểu cách máy tính giao tiếp với thế giới bên ngoài qua thiết bị ngoại vi, cách hệ thống tự đánh thức từ giây đầu tiên khi nhấn nút nguồn và phương pháp giữ máy chạy mượt mà lâu dài. Sau bài học, sinh viên có thể:

- Phân loại thiết bị ngoại vi, nhận diện các chuẩn kết nối phổ biến và phân biệt cơ chế **Polling, Interrupt, DMA**.
- Giải thích vai trò của **Driver**, cơ chế **Plug and Play** và trình tự khởi động **Power On → POST → UEFI/BIOS → Bootloader → OS**.
- Áp dụng đúng quy trình bảo trì và tối ưu hệ thống an toàn (Startup Apps, Windows Update, TRIM cho SSD vs Defrag cho HDD, theo dõi S.M.A.R.T.).

## 1. Thiết bị ngoại vi, Chuẩn kết nối và Cơ chế Ngắt (Interrupt)

**Thiết bị ngoại vi (Peripherals)** được chia làm 3 nhóm: thiết bị **Nhập** (bàn phím, chuột, webcam, máy quét), thiết bị **Xuất** (màn hình, máy in, máy chiếu, loa) và thiết bị **Nhập/Xuất hai chiều** (màn hình cảm ứng, ổ cứng gắn ngoài, card mạng, tai nghe kèm micro).

| Chuẩn kết nối | Công dụng chính | Đặc điểm nổi bật |
| --- | --- | --- |
| **USB-A / USB-C** | Kết nối đa năng ngoại vi & lưu trữ | USB-C cắm đảo chiều tiện lợi, hỗ trợ truyền dữ liệu tốc độ cao, sạc nhanh (PD) và xuất hình (DisplayPort Alt Mode) |
| **Thunderbolt 3/4** | Ngoại vi băng thông cực cao | Dùng đầu cắm USB-C, băng thông lên tới 40 Gbps, nối dock màn hình 4K/8K và SSD ngoài tốc độ cao |
| **HDMI / DisplayPort** | Truyền tín hiệu hình ảnh & âm thanh số | HDMI phổ biến trên TV/máy chiếu; DisplayPort mạnh ở màn hình tần số quét cao và chuỗi màn hình |
| **RJ-45 (Ethernet)** | Kết nối mạng dây LAN | Độ trễ thấp, băng thông ổn định 1 Gbps – 10 Gbps, ít nhiễu hơn Wi-Fi |
| **PCIe / M.2 NVMe** | Cổng mở rộng tốc độ cao bên trong máy | Kết nối trực tiếp card đồ họa (GPU) và ổ SSD NVMe với CPU |

### Máy tính giao tiếp với thiết bị chậm hơn CPU như thế nào?

- **Thăm dò (Polling):** CPU phải liên tục hỏi "bàn phím đã có phím nào được nhấn chưa?" → gây lãng phí chu kỳ CPU.
- **Ngắt (Interrupt):** Thiết bị ngoại vi tự phát một tín hiệu **ngắt phần cứng (IRQ)** khi có sự kiện (ví dụ bạn vừa nhấn phím hoặc gói tin mạng vừa tới). CPU tạm lưu trạng thái công việc hiện tại, chạy trình xử lý ngắt (ISR) rồi quay lại việc cũ — hiệu quả hơn Polling rất nhiều.
- **Truy cập bộ nhớ trực tiếp (DMA — Direct Memory Access):** Cho phép ổ đĩa hoặc card mạng truyền khối dữ liệu lớn thẳng vào RAM mà **không cần đi qua từng bước của CPU**, giải phóng CPU cho các tác vụ tính toán khác.

## 2. Trình điều khiển (Driver) và Quy trình khởi động máy tính

### Trình điều khiển thiết bị (Device Driver)

Hệ điều hành không thể tự biết trước cách giao tiếp với hàng trăm nghìn mẫu máy in, card màn hình hay card Wi-Fi của mọi hãng sản xuất. **Driver** là phần mềm trung gian đóng vai trò "người phiên dịch" chuyển đổi lệnh chuẩn hóa của OS thành tín hiệu điều khiển riêng cho từng linh kiện phần cứng.

Nhờ cơ chế **Plug and Play (PnP)**, khi bạn cắm chuột hoặc USB mới, hệ điều hành tự đọc mã định danh phần cứng (Hardware ID) và nạp Driver phù hợp trong vài giây. Bạn có thể kiểm tra tình trạng phần cứng và Driver trên Windows bằng **Device Manager** (`Win + X → Device Manager`) — biểu tượng dấu chấm than màu vàng báo hiệu thiết bị thiếu hoặc xung đột Driver.

### Chuỗi khởi động máy tính (Boot Sequence)

Từ lúc bạn bấm nút nguồn cho đến khi thấy màn hình đăng nhập, hệ thống trải qua 5 bước tuần tự:

```text
[1. Power On] Cấp nguồn điện ổn định cho bo mạch chủ và CPU
      ↓
[2. POST]     Power-On Self-Test kiểm tra nhanh CPU, RAM, card đồ họa, bàn phím
      ↓
[3. UEFI/BIOS] Firmware trong ROM tìm thiết bị khởi động (Boot Order) và phân vùng khởi động
      ↓
[4. Bootloader] Nạp trình khởi động (Windows Boot Manager / GRUB) để tải Nhân OS vào RAM
      ↓
[5. OS Kernel] Nhân hệ điều hành khởi tạo Driver, dịch vụ nền và mở màn hình đăng nhập
```

So với **BIOS** truyền thống (chỉ hỗ trợ ổ đĩa MBR tối đa 2 TB, giao diện văn bản cũ), **UEFI** hiện đại hỗ trợ ổ đĩa chuẩn **GPT** dung lượng vượt xa 2 TB, khởi động nhanh hơn, có giao diện chuột và tính năng **Secure Boot** ngăn mã độc chen vào quá trình khởi động.

## 3. Bảo trì và Tối ưu hiệu năng hệ thống an toàn

Giữ máy tính học tập ổn định không cần cài đặt các phần mềm "tăng tốc 1 click" không rõ nguồn gốc. Hãy áp dụng 5 nguyên tắc chuẩn kỹ thuật:

1. **Tối ưu ứng dụng khởi động (Startup Apps):** Mở `Task Manager → Startup apps` và chọn **Disable** các ứng dụng không cần thiết chạy ngay lúc mở máy (trình chat, trình tải game, công cụ cập nhật phụ) để rút ngắn thời gian khởi động.
2. **Bảo trì đúng loại ổ đĩa — TRIM cho SSD, Defrag cho HDD:**
   - **HDD (đĩa từ cơ học):** Dữ liệu bị chia mảnh làm đầu đọc phải di chuyển nhiều → nên chạy **Chống phân mảnh (Defragment)** định kỳ.
   - **SSD (chip nhớ flash):** Không có đầu đọc cơ học nên tốc độ truy cập mọi ô nhớ là như nhau; chạy chống phân mảnh kiểu cũ trên SSD chỉ gây **hao mòn số chu kỳ ghi/xóa** vô ích. Windows tự động chạy lệnh **TRIM (Optimize)** cho SSD để giải phóng khối nhớ đã xóa.
3. **Dọn dẹp tệp tạm an toàn:** Dùng công cụ tích hợp **Storage Sense** hoặc **Disk Cleanup** (`cleanmgr`) để xóa tệp tạm, bộ nhớ đệm Windows Update cũ và thùng rác.
4. **Cập nhật OS và Driver từ nguồn chính hãng:** Chỉ tải Driver từ **Windows Update** hoặc trang chủ nhà sản xuất (Intel, AMD, NVIDIA, Dell, HP, Lenovo, Asus).
5. **Giám sát sức khỏe phần cứng:** Giữ trống ít nhất 15–20% dung lượng phân vùng `C:\`, vệ sinh khe tản nhiệt tránh quá nhiệt (Thermal Throttling) và kiểm tra chỉ số **S.M.A.R.T.** của ổ đĩa để sao lưu sớm trước khi ổ hỏng.

## Lỗi thường gặp & Cách khắc phục

- **Cài phần mềm "dọn rác/tăng tốc RAM" trôi nổi trên mạng:** Đa số các công cụ này tự chạy ngầm chiếm thêm RAM, chèn quảng cáo hoặc xóa nhầm khóa Registry gây lỗi Windows. Hãy dùng công cụ có sẵn của hệ điều hành (`Task Manager`, `Storage Sense`, `Windows Security`).
- **Tải Driver từ trang web tổng hợp không rõ nguồn gốc:** Rất dễ nhiễm phần mềm quảng cáo (Adware) hoặc cài sai phiên bản gây màn hình xanh (**BSOD — Blue Screen of Death**). Nếu mới cập nhật Driver mà máy bị lỗi, vào `Device Manager → Properties → Driver → Roll Back Driver` để quay về bản ổn định trước đó.
- **Tắt máy bằng cách nhấn giữ nút nguồn khi hệ thống đang cập nhật hoặc ghi đĩa:** Có thể gây hỏng cấu trúc hệ thống tệp hoặc lỗi khởi động Windows. Chỉ dùng tắt nóng khi máy treo cứng hoàn toàn không phản hồi `Ctrl + Alt + Del`.

## Tự kiểm tra nhanh

1. So sánh sự khác nhau giữa cơ chế **Polling**, **Interrupt** và **DMA** trong giao tiếp thiết bị ngoại vi.
2. Trong chuỗi khởi động máy tính, bước **POST** diễn ra trước hay sau khi nhân hệ điều hành (OS Kernel) được nạp vào RAM?
3. Vì sao không nên chạy chống phân mảnh kiểu HDD (Defragment) lên ổ cứng thể rắn **SSD**, mà thay vào đó hệ điều hành sử dụng lệnh **TRIM**?
4. Khi máy tính kết nối máy in mới nhưng không in được và Device Manager hiện biểu tượng tam giác vàng, nguyên nhân nhiều khả năng nhất là gì và bạn xử lý thế nào?
