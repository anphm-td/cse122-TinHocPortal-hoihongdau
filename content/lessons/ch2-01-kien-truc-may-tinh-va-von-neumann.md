---
id: ch2-01
chapterId: ch2
order: 1
title: "Kiến trúc máy tính & Mô hình Von Neumann"
shortTitle: "Kiến trúc máy tính & Von Neumann"
summary: "Khám phá cấu trúc phần cứng – phần mềm, mô hình Von Neumann gồm 5 thành phần cốt lõi và chu kỳ thực thi lệnh Fetch–Decode–Execute."
status: published
badge: Bài học
badgeVariant: info
tags: [Kiến trúc máy tính, Von Neumann, Phần cứng, Chu kỳ lệnh]
videoUrl: ""
videoCaption: "Video • Kiến trúc máy tính & Mô hình Von Neumann"
videoDuration: "14:20"
practiceId: ""
rememberTitle: Ghi nhớ
rememberText: "Mọi máy tính hiện đại đều vận hành theo nguyên lý chương trình lưu trữ (Stored-Program) của Von Neumann và lặp liên tục chu kỳ Fetch → Decode → Execute."
---

# Kiến trúc máy tính & Mô hình Von Neumann

## Mục tiêu bài học

Rời khỏi Tầng Mặt Trời (0–200m) nơi người dùng tương tác trực tiếp với Word, Excel, PowerPoint, bạn bắt đầu lặn xuống **Tầng Ánh Sáng Yếu (200–1.000m)** — tầng Phần cứng và Hệ điều hành. Sau bài học này, sinh viên có thể:

- Phân biệt rõ cấu trúc phân lớp giữa phần cứng, phần mềm hệ thống và phần mềm ứng dụng.
- Trình bày 5 khối chức năng cốt lõi và hệ thống Bus trong **kiến trúc Von Neumann**.
- Mô tả chính xác các bước của **chu kỳ lệnh Fetch – Decode – Execute** và vai trò của thanh ghi `PC`, `IR`, `ALU`.
- Giải thích được hiện tượng "nút cổ chai Von Neumann" (Von Neumann Bottleneck) trong thực tế sử dụng máy tính.

## 1. Cấu trúc phân lớp của hệ thống máy tính

Một hệ thống máy tính hoàn chỉnh không chỉ là thùng máy hay màn hình, mà là sự phối hợp chặt chẽ giữa **4 tầng thành phần** từ dưới lên trên:

1. **Phần cứng (Hardware):** Các linh kiện vật lý hữu hình như CPU, bo mạch chủ, RAM, ổ đĩa SSD/HDD, màn hình, bàn phím.
2. **Phần mềm hệ thống (System Software):** Hệ điều hành (Windows, Linux, macOS), trình điều khiển thiết bị (Driver), Firmware (BIOS/UEFI) đóng vai trò trung gian điều phối phần cứng.
3. **Phần mềm ứng dụng (Application Software):** Các chương trình phục vụ nhu cầu cụ thể như trình duyệt web, bộ Office, IDE lập trình, phần mềm đồ họa.
4. **Người dùng & Dữ liệu (Users & Data):** Con người gửi yêu cầu và dữ liệu đầu vào để hệ thống xử lý thành thông tin có ích.

Khi bạn bấm phím `Ctrl + S` trong Word ở tầng ứng dụng, yêu cầu đó lập tức đi xuyên xuống hệ điều hành, trình điều khiển ổ đĩa rồi mới biến thành tín hiệu điện ghi xuống chip nhớ của ổ SSD ở tầng phần cứng.

## 2. Kiến trúc Von Neumann và 5 thành phần cốt lõi

Năm 1945, nhà toán học **John von Neumann** đề xuất mô hình máy tính có **chương trình lưu trữ (Stored-Program Concept)**: cả **dữ liệu** và **lệnh chương trình** đều được mã hóa dưới dạng nhị phân và lưu chung trong cùng một bộ nhớ chính. Nhờ nguyên lý này, máy tính có thể chạy hàng nghìn phần mềm khác nhau mà không cần đấu nối lại dây mạch vật lý.

| Thành phần | Tên tiếng Anh | Vai trò cốt lõi | Ví dụ thực tế |
| --- | --- | --- | --- |
| **Khối điều khiển** | Control Unit (CU) | Đọc lệnh từ bộ nhớ, giải mã và phát tín hiệu điều phối toàn bộ hệ thống | Mạch điều khiển bên trong chip Intel Core / AMD Ryzen |
| **Khối số học & Logic** | Arithmetic Logic Unit (ALU) | Thực hiện phép tính số học (`+`, `-`, `×`, `/`) và logic (`AND`, `OR`, `NOT`, so sánh) | Nhân xử lý tính toán trong CPU |
| **Bộ nhớ chính** | Main Memory | Lưu trữ tạm thời lệnh và dữ liệu đang được CPU xử lý | Thanh RAM DDR4 / DDR5 |
| **Thiết bị nhập** | Input Devices | Chuyển thông tin từ thế giới ngoài thành tín hiệu nhị phân đưa vào máy | Bàn phím, chuột, micro, máy quét |
| **Thiết bị xuất** | Output Devices | Chuyển kết quả xử lý nhị phân thành dạng con người hiểu được | Màn hình, loa, máy in |

Để 5 khối trên trao đổi dữ liệu với nhau, bo mạch chủ sử dụng **Hệ thống Bus (System Bus)** gồm 3 đường truyền chính:

- **Bus dữ liệu (Data Bus):** Truyền dữ liệu và mã lệnh theo hai chiều giữa CPU, RAM và thiết bị ngoại vi.
- **Bus địa chỉ (Address Bus):** Truyền địa chỉ ô nhớ cần đọc/ghi theo một chiều từ CPU đến bộ nhớ.
- **Bus điều khiển (Control Bus):** Truyền tín hiệu đồng bộ hóa như lệnh đọc (`READ`), ghi (`WRITE`), xung nhịp (`CLOCK`) và ngắt (`INTERRUPT`).

> **Khái niệm mở rộng — Nút cổ chai Von Neumann (Von Neumann Bottleneck):** Vì lệnh và dữ liệu dùng chung một bộ nhớ và cùng một tuyến Bus, tốc độ của CPU thường bị giới hạn bởi băng thông truyền tải từ RAM. Để giảm nghẽn cổ chai này, máy tính hiện đại bổ sung bộ nhớ đệm **Cache (L1, L2, L3)** siêu nhanh đặt ngay trong CPU.

## 3. Chu kỳ thực thi lệnh Fetch – Decode – Execute

Mỗi khi một chương trình chạy, CPU thực hiện hàng tỷ lần lặp liên tiếp của **chu kỳ lệnh (Instruction Cycle)** gồm 4 bước:

```text
[1. FETCH]  Nạp lệnh từ RAM theo địa chỉ của thanh ghi PC → lưu vào IR, tăng PC
     ↓
[2. DECODE] Khối CU giải mã lệnh trong IR để xác định phép toán và toán hạng
     ↓
[3. EXECUTE] Khối ALU thực thi phép toán (hoặc truy xuất dữ liệu theo yêu cầu)
     ↓
[4. STORE]  Ghi kết quả vào thanh ghi hoặc trả về ô nhớ RAM → quay lại bước 1
```

**Ví dụ minh họa lệnh cộng `ADD R1, R2`:**

1. **Fetch (Nạp lệnh):** Bộ đếm chương trình **PC (Program Counter)** trỏ tới ô nhớ `0x0100`. CPU đọc mã lệnh `ADD R1, R2` qua Data Bus nạp vào thanh ghi lệnh **IR (Instruction Register)**, đồng thời tăng `PC` lên `0x0104` để chuẩn bị cho lệnh kế tiếp.
2. **Decode (Giải mã):** Khối **CU** phân tích mã lệnh trong `IR` và nhận biết cần thực hiện phép cộng giữa giá trị đang chứa trong thanh ghi `R1` và `R2`.
3. **Execute (Thực thi):** Khối **ALU** nhận hai giá trị từ `R1` và `R2`, thực hiện mạch cộng nhị phân.
4. **Store (Lưu kết quả):** Tổng thu được được ghi đè lại vào thanh ghi đích `R1` (hoặc ghi ra RAM nếu là lệnh lưu trữ).

## Lỗi thường gặp & Cách khắc phục

- **Nhầm lẫn giữa bộ nhớ chính (RAM) và bộ nhớ ngoài (SSD/HDD):** Nhiều sinh viên cho rằng tệp tài liệu đang lưu trên ổ D là "bộ nhớ chính" trong mô hình Von Neumann. Thực tế, CPU chỉ nạp lệnh trực tiếp từ **bộ nhớ chính (RAM)**; ổ đĩa thuộc nhóm **bộ nhớ phụ (Secondary Storage)**, dữ liệu phải được tải lên RAM trước khi xử lý.
- **Nhầm vai trò giữa CU và ALU:** Hãy nhớ quy tắc ngắn gọn — **CU** giống "nhạc trưởng" ra hiệu lệnh và giải mã, còn **ALU** là "nhà toán học" trực tiếp bấm máy tính và so sánh đúng/sai.
- **Quên thứ tự chu kỳ lệnh:** Thứ tự đúng luôn là **Fetch → Decode → Execute** (không thể giải mã hay thực thi khi chưa nạp lệnh từ bộ nhớ).

## Tự kiểm tra nhanh

1. Điểm đột phá cốt lõi của nguyên lý **Stored-Program** trong kiến trúc Von Neumann là gì?
2. Nếu thanh ghi `PC` (Program Counter) bị lỗi không tự tăng sau bước Fetch, điều gì sẽ xảy ra với chương trình đang chạy?
3. Trong 3 loại Bus hệ thống (Data, Address, Control), Bus nào chỉ truyền tín hiệu một chiều từ CPU đến bộ nhớ?
4. Vì sao việc bổ sung bộ nhớ đệm Cache trong CPU giúp giảm thiểu hiện tượng nút cổ chai Von Neumann?
