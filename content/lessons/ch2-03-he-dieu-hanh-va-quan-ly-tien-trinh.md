---
id: ch2-03
chapterId: ch2
order: 3
title: "Hệ điều hành & Quản lý tiến trình"
shortTitle: "Hệ điều hành & Tiến trình"
summary: "Tìm hiểu kiến trúc nhân–vỏ của hệ điều hành, vòng đời 5 trạng thái tiến trình, cơ chế bộ nhớ ảo và kỹ năng chẩn đoán tài nguyên bằng Task Manager."
status: published
badge: Bài học
badgeVariant: info
tags: [Hệ điều hành, Tiến trình, Luồng, Bộ nhớ ảo, Task Manager]
videoUrl: ""
videoCaption: "Video • Hệ điều hành & Quản lý tiến trình"
videoDuration: "15:40"
practiceId: TH-OS02
rememberTitle: Ghi nhớ
rememberText: "Hệ điều hành là lớp trung gian điều phối CPU, RAM và thiết bị; mỗi ứng dụng đang chạy là ít nhất một tiến trình (Process) luân chuyển qua 5 trạng thái và luôn có thể giám sát bằng Task Manager (Ctrl + Shift + Esc)."
---

# Hệ điều hành & Quản lý tiến trình

## Mục tiêu bài học

Ở độ sâu 400–600m của **Tầng Ánh Sáng Yếu**, các linh kiện phần cứng rời rạc không thể tự phối hợp với nhau nếu thiếu "vị nhạc trưởng" mang tên **Hệ điều hành (Operating System — OS)**. Sau bài học này, sinh viên có thể:

- Trình bày khái niệm, cấu trúc Nhân (Kernel) – Vỏ (Shell) và 5 chức năng cốt lõi của hệ điều hành.
- Phân biệt rõ **Chương trình (Program)**, **Tiến trình (Process)** và **Luồng (Thread)**.
- Vẽ và giải thích **vòng đời 5 trạng thái** của tiến trình cùng khái niệm đa nhiệm và bế tắc (Deadlock).
- Hiểu nguyên lý **Bộ nhớ ảo (Virtual Memory)** và sử dụng thành thạo **Task Manager** để phát hiện, xử lý ứng dụng treo.

## 1. Vai trò, kiến trúc và phân loại Hệ điều hành

**Hệ điều hành** là phần mềm hệ thống nền tảng nhất, nằm giữa phần cứng máy tính và các phần mềm ứng dụng. Kiến trúc OS gồm 2 lớp chính:

- **Nhân (Kernel):** Lõi quyền lực cao nhất, chạy trong chế độ hạt nhân (Kernel Mode), trực tiếp giao tiếp với CPU, RAM và phần cứng.
- **Vỏ (Shell) & Giao diện người dùng:** Lớp bọc bên ngoài nhận lệnh từ người dùng thông qua giao diện đồ họa **GUI** (như Windows Explorer, macOS Finder) hoặc dòng lệnh **CLI** (như PowerShell, Bash).

**Năm chức năng cốt lõi của Hệ điều hành:**
1. Quản lý tiến trình và điều phối CPU (Process & CPU Scheduling).
2. Quản lý bộ nhớ chính và bộ nhớ ảo (Memory Management).
3. Quản lý hệ thống tệp và lưu trữ (File System Management).
4. Quản lý thiết bị vào/ra thông qua Driver (I/O Device Management).
5. Bảo mật, phân quyền người dùng và giao tiếp mạng (Security & Protection).

| Hệ điều hành | Nhân (Kernel) | Mô hình phân phối | Thế mạnh phổ biến |
| --- | --- | --- | --- |
| **Windows 10/11** | Windows NT | Thương mại (mã nguồn đóng) | Máy tính cá nhân, văn phòng, doanh nghiệp, game |
| **macOS** | XNU (Unix-based) | Độc quyền trên phần cứng Apple | Thiết kế đồ họa, dựng phim, lập trình hệ sinh thái Apple |
| **Linux (Ubuntu, Fedora...)** | Linux Kernel | Mã nguồn mở (miễn phí) | Máy chủ (Server), điện toán đám mây, siêu máy tính, DevOps |
| **Android / iOS** | Linux / XNU | Di động | Điện thoại thông minh và máy tính bảng |

## 2. Tiến trình (Process), Luồng (Thread) và Vòng đời trạng thái

- **Chương trình (Program):** Thực thể **tĩnh** — chỉ là tệp thực thi nằm yên trên ổ đĩa (ví dụ `WINWORD.EXE`).
- **Tiến trình (Process):** Thực thể **động** — là một phiên bản của chương trình đã được nạp vào RAM, được cấp mã định danh **PID (Process ID)**, không gian nhớ riêng và tài nguyên hệ thống.
- **Luồng (Thread):** Đơn vị thực thi nhỏ nhất bên trong một tiến trình. Một tiến trình Word có thể có nhiều luồng chạy song song: một luồng nhận phím gõ, một luồng kiểm tra chính tả, một luồng tự động lưu tệp. Các luồng trong cùng tiến trình **dùng chung vùng nhớ RAM** nên trao đổi dữ liệu rất nhanh.

### Vòng đời 5 trạng thái của tiến trình

Hệ điều hành hiện đại hỗ trợ **đa nhiệm chiếm quyền (Preemptive Multitasking)**: CPU chỉ chạy một luồng tại mỗi thời điểm trên 1 nhân, nhưng OS liên tục chuyển đổi ngữ cảnh (**Context Switch**) cực nhanh (mỗi vài mili-giây) khiến người dùng cảm thấy hàng chục ứng dụng chạy cùng lúc.

```text
[New] ──(Nạp vào RAM)──▶ [Ready] ◀──(Hết lượt CPU / Bị chiếm quyền)──┐
                            │                                        │
                    (Bộ lập lịch chọn)                               │
                            ▼                                        │
                        [Running] ───────────────────────────────────┘
                          │    │
   (Chờ I/O: đọc đĩa,     │    └──(Hoàn thành / Bị kết thúc)──▶ [Terminated]
    chờ mạng, chờ phím)   ▼
                      [Waiting / Blocked] ──(I/O hoàn tất)──▶ [Ready]
```

- **New (Mới tạo):** Tiến trình vừa được khởi tạo khi người dùng mở ứng dụng.
- **Ready (Sẵn sàng):** Đã nạp đủ trong RAM, đang xếp hàng chờ đến lượt dùng CPU.
- **Running (Đang chạy):** Lệnh của tiến trình đang thực thi trực tiếp trên nhân CPU.
- **Waiting / Blocked (Đang chờ):** Tạm nhường CPU vì phải đợi sự kiện vào/ra chậm (đọc ổ đĩa, chờ phản hồi máy chủ web, chờ người dùng nhấn phím).
- **Terminated (Kết thúc):** Thực thi xong hoặc bị buộc dừng; hệ điều hành thu hồi toàn bộ RAM và tài nguyên.

> **Bế tắc (Deadlock):** Xảy ra khi hai hay nhiều tiến trình rơi vào vòng chờ vô hạn lẫn nhau — ví dụ tiến trình A đang giữ máy in và chờ tệp X, trong khi tiến trình B đang giữ tệp X và chờ máy in. Không bên nào tiến lên được nếu hệ điều hành hoặc người dùng không can thiệp.

## 3. Bộ nhớ ảo và Giám sát bằng Task Manager

Khi bạn mở 30 tab trình duyệt cùng Word và Excel vượt quá dung lượng RAM vật lý (ví dụ 8 GB), hệ điều hành không lập tức sập máy mà kích hoạt **Bộ nhớ ảo (Virtual Memory)**:

- OS trích một phần dung lượng ổ SSD/HDD làm tệp tráo đổi (**Pagefile `pagefile.sys`** trên Windows hoặc **Swap** trên Linux).
- Các trang bộ nhớ (Pages) của ứng dụng ít dùng tạm thời được đẩy xuống đĩa để nhường RAM cho cửa sổ đang làm việc.
- Nếu RAM quá thiếu khiến OS phải liên tục đọc/ghi tráo đổi giữa RAM và đĩa, máy sẽ rơi vào trạng thái **Thrashing** (đĩa hoạt động 100%, hệ thống giật lag nghiêm trọng).

**Giám sát nhanh trên Windows bằng Task Manager (`Ctrl + Shift + Esc`):**
- Tab **Processes:** Xem danh sách ứng dụng và tiến trình nền kèm mức tiêu thụ `CPU`, `Memory`, `Disk`, `Network`. Có thể chọn tiến trình đang báo `Not Responding` và bấm **End task** để giải phóng máy.
- Tab **Performance:** Theo dõi biểu đồ thời gian thực của CPU (số nhân, xung nhịp, số tiến trình/luồng), lượng RAM khả dụng (`Available`), tốc độ đọc/ghi SSD và mức dùng GPU.
- Tab **Startup apps:** Kiểm soát các chương trình tự chạy cùng Windows.

## Lỗi thường gặp & Cách khắc phục

- **Bấm `End task` nhầm tiến trình lõi của Windows (như `Windows Explorer` hoặc `System`):** Nếu lỡ tắt `Windows Explorer` khiến thanh Taskbar biến mất, vào `File → Run new task`, gõ `explorer.exe` và nhấn `Enter` để khôi phục giao diện ngay lập tức.
- **Nhầm lẫn "đóng cửa sổ" với "tắt hoàn toàn tiến trình":** Nhiều phần mềm chat hoặc đồng bộ đám mây vẫn chạy ngầm ở khay hệ thống (System Tray) và tiếp tục chiếm RAM dù bạn đã bấm nút `X`. Hãy kiểm tra trong Task Manager hoặc thoát hẳn từ biểu tượng khay hệ thống.
- **Để máy chạy nhiều tuần không khởi động lại (Restart):** Windows bật mặc định tính năng *Fast Startup* nên nút *Shut down* chỉ ngủ đông nhân hệ điều hành; hãy chọn **Restart** định kỳ để làm sạch hoàn toàn RAM và rò rỉ bộ nhớ (Memory Leak).

## Tự kiểm tra nhanh

1. Phân biệt sự khác nhau cơ bản giữa **Chương trình (Program)**, **Tiến trình (Process)** và **Luồng (Thread)**.
2. Khi một tiến trình đang ở trạng thái `Running` phải chờ đọc một tệp lớn từ ổ cứng, nó sẽ chuyển sang trạng thái nào? Sau khi đọc xong, nó chuyển thẳng về `Running` hay `Ready`?
3. Giải thích vì sao máy tính có RAM 8 GB vẫn mở được tổng dung lượng ứng dụng 11 GB, nhưng tốc độ lại chậm đi rõ rệt?
4. Phím tắt nào mở trực tiếp **Task Manager** trên Windows mà không cần qua menu phụ?
