---
id: TH-OS03
course: CSE122
chapterId: ch2
lessonId: ch2-05
chapter_title: "Hệ điều hành & Máy tính"
ocean_layer: "TẦNG 2 • ÁNH SÁNG YẾU"
depth_range: "200–1.000m"
depth: "1.000m"
title: "Tự động hóa thao tác tệp tin bằng dòng lệnh (CLI)"
duration: "45 phút"
difficulty: "Trung bình – Khá"
related_lessons: [ch2-04, ch2-05]
type: "bai-thuc-hanh"
---

# Thực hành TH-OS03: Tự động hóa thao tác tệp tin bằng dòng lệnh (CLI)

🤿 **NHIỆM VỤ THÁM HIỂM • TẦNG 2: ÁNH SÁNG YẾU (200–1.000m)** | Chương 2 • Hệ điều hành & Máy tính  
⏱️ **Thời lượng:** 45 phút | 🌊 **Độ sâu nhiệm vụ:** 1.000m | 🛠️ **Công cụ:** Windows PowerShell (Windows Terminal) hoặc Bash/Zsh Terminal (macOS/Linux) | 🔗 **Bài học liên quan:** `ch2-04`, `ch2-05`

---

## Bối cảnh nhiệm vụ đại dương

Tàu thám hiểm vừa chạm tới ranh giới **`1.000m`** — đáy sâu cuối cùng của Tầng Ánh Sáng Yếu, nơi áp suất nước lên tới 100 atmosphere và bóng tối vĩnh cửu bắt đầu xuất hiện! Đúng thời khắc chuyển giao, áp lực dòng hải lưu lạnh làm hệ thống hiển thị đồ họa phụ trợ chuyển sang chế độ tiết kiệm năng lượng tối đa: bạn không thể dùng chuột kéo thả từng thư mục chậm chạp được nữa, mà phải điều khiển trạm lưu trữ trực tiếp qua màn hình dòng lệnh **PowerShell / Terminal**.

Chỉ bằng bàn phím, bạn cần thực hiện trọn vẹn chuỗi tác vụ khẩn cấp: khởi tạo hàng loạt phân khu lưu trữ nhật ký hải trình chỉ trong một câu lệnh, phân loại tự động các tệp cảm biến `.log` và `.csv` bằng ký tự đại diện `*`, dùng đường ống `|` quét lọc các cảnh báo áp suất bất thường (`WARN` / `CRITICAL`), và dùng toán tử chuyển hướng `>`, `>>` để xuất bản báo cáo tổng hợp gửi thẳng về tàu mẹ trên mặt biển!

## Mục tiêu thực hành

Sau khi hoàn thành nhiệm vụ thực hành này, người học có thể:
1. Thao tác hoàn toàn bằng dòng lệnh (`pwd`, `cd`, `ls`, `mkdir`, `cp`, `mv`, `rm`, `cat`) mà không cần mở chuột trên File Explorer / Finder.
2. Tạo đồng thời nhiều thư mục phân cấp và phân loại hàng loạt tệp tin hỗn hợp bằng ký tự đại diện (`*.log`, `*.csv`, `sensor_*`).
3. Kết hợp đường ống lệnh (`|`) với công cụ lọc văn bản (`Select-String` trên PowerShell hoặc `grep` trên macOS/Linux) để trích xuất tức thời các dòng sự cố từ nhiều tệp nhật ký.
4. Vận dụng chính xác sự khác biệt giữa ghi đè (`>`) và ghi nối tiếp (`>>`) để tự động tổng hợp báo cáo chuẩn xác kèm lưu lại lịch sử lệnh thực hiện.

---

## Dữ liệu & Chuẩn bị đầu vào

Để giúp bạn có ngay bộ dữ liệu nhật ký cảm biến thực tế ở độ sâu `1.000m` mà không tốn công tạo tay từng tệp, hãy mở **Windows PowerShell** (nhấn phím `Win`, gõ `PowerShell` rồi nhấn `Enter`) hoặc **Terminal** (trên macOS/Linux), di chuyển về thư mục `Documents` và **sao chép – dán khối lệnh khởi tạo dữ liệu thô dưới đây** để tạo hộp cát bài tập `TramCLI_1000m`:

### Dành cho Windows (PowerShell):

```powershell
cd $HOME\Documents
mkdir TramCLI_1000m\inbox_cam_bien -Force | Out-Null
cd TramCLI_1000m

@"
2026-12-04 08:00:01 [INFO] Độ sâu 820m - Áp suất vỏ tàu ổn định 82 atm
2026-12-04 08:15:10 [WARN] Độ sâu 880m - Phát hiện dòng hải lưu lạnh đột ngột (4.2 C)
2026-12-04 08:30:00 [INFO] Độ sâu 910m - Hệ thống đèn phát quang hoạt động bình thường
"@ | Set-Content -Encoding UTF8 .\inbox_cam_bien\sensor_ca01.log

@"
2026-12-04 09:00:12 [INFO] Độ sâu 950m - Radar Sonar quét thấy đàn mực biển sâu
2026-12-04 09:20:45 [CRITICAL] Độ sâu 985m - Cảnh báo van cân bằng khoang số 2 dao động áp suất!
2026-12-04 09:45:00 [WARN] Độ sâu 995m - Mức tiêu thụ pin đèn pha vượt ngưỡng 85%
2026-12-04 10:00:00 [INFO] Độ sâu 1000m - Tàu chạm mốc đáy Tầng Ánh Sáng Yếu an toàn
"@ | Set-Content -Encoding UTF8 .\inbox_cam_bien\sensor_ca02.log

@"
thoi_gian,do_sau_m,nhiet_do_c,do_man_psu
08:00,820,6.5,34.5
09:00,950,4.8,34.6
10:00,1000,3.9,34.7
"@ | Set-Content -Encoding UTF8 .\inbox_cam_bien\thong_so_nuoc_01.csv

"thoi_gian,do_sau_m,cuong_do_phat_quang`n09:30,960,Cao`n10:00,1000,Trung_binh" | Set-Content -Encoding UTF8 .\inbox_cam_bien\thong_so_sinh_hoc_02.csv
"Tep nhap thu nghiem can don dep" | Set-Content -Encoding UTF8 .\inbox_cam_bien\temp_cache_01.tmp
"Tep nhap thu nghiem so 2 can don dep" | Set-Content -Encoding UTF8 .\inbox_cam_bien\temp_cache_02.tmp
```

### Dành cho macOS / Linux (Bash hoặc Zsh):

```bash
cd ~/Documents
mkdir -p TramCLI_1000m/inbox_cam_bien
cd TramCLI_1000m

cat << 'EOF' > ./inbox_cam_bien/sensor_ca01.log
2026-12-04 08:00:01 [INFO] Độ sâu 820m - Áp suất vỏ tàu ổn định 82 atm
2026-12-04 08:15:10 [WARN] Độ sâu 880m - Phát hiện dòng hải lưu lạnh đột ngột (4.2 C)
2026-12-04 08:30:00 [INFO] Độ sâu 910m - Hệ thống đèn phát quang hoạt động bình thường
EOF

cat << 'EOF' > ./inbox_cam_bien/sensor_ca02.log
2026-12-04 09:00:12 [INFO] Độ sâu 950m - Radar Sonar quét thấy đàn mực biển sâu
2026-12-04 09:20:45 [CRITICAL] Độ sâu 985m - Cảnh báo van cân bằng khoang số 2 dao động áp suất!
2026-12-04 09:45:00 [WARN] Độ sâu 995m - Mức tiêu thụ pin đèn pha vượt ngưỡng 85%
2026-12-04 10:00:00 [INFO] Độ sâu 1000m - Tàu chạm mốc đáy Tầng Ánh Sáng Yếu an toàn
EOF

cat << 'EOF' > ./inbox_cam_bien/thong_so_nuoc_01.csv
thoi_gian,do_sau_m,nhiet_do_c,do_man_psu
08:00,820,6.5,34.5
09:00,950,4.8,34.6
10:00,1000,3.9,34.7
EOF

printf "thoi_gian,do_sau_m,cuong_do_phat_quang\n09:30,960,Cao\n10:00,1000,Trung_binh\n" > ./inbox_cam_bien/thong_so_sinh_hoc_02.csv
echo "Tep nhap thu nghiem can don dep" > ./inbox_cam_bien/temp_cache_01.tmp
echo "Tep nhap thu nghiem so 2 can don dep" > ./inbox_cam_bien/temp_cache_02.tmp
```

Sau khi chạy xong khối khởi tạo trên, gõ `ls ./inbox_cam_bien` để kiểm tra: bạn sẽ thấy **6 tệp đầu vào** (`2` tệp `.log`, `2` tệp `.csv` và `2` tệp rác `.tmp`) đã sẵn sàng để bạn bắt đầu nhiệm vụ!

---

## Hướng dẫn thực hiện từng bước

```mermaid
flowchart LR
    S1["Bước 1: Định vị pwd & Tạo hàng loạt 4 thư mục đích"] --> S2["Bước 2: Lọc *.log, *.csv, *.tmp bằng Wildcards"]
    S2 --> S3["Bước 3: Quét cảnh báo WARN/CRITICAL bằng đường ống Pipe"]
    S3 --> S4["Bước 4: Xuất báo cáo tổng hợp bằng chuyển hướng tệp"]
```

### Bước 1: Định vị trạm và khởi tạo hàng loạt cây thư mục bằng CLI

1. Đảm bảo bạn đang đứng tại thư mục gốc `TramCLI_1000m` bằng lệnh kiểm tra vị trí:
   ```powershell
   pwd
   ls
   ```
2. Khởi tạo cùng lúc **4 thư mục phân khu** (`nhat-ky-log`, `du-lieu-csv`, `bao-cao-tong-hop`, `ban-sao-du-phong`) chỉ bằng một câu lệnh duy nhất:
   - **Trên PowerShell (Windows):**
     ```powershell
     mkdir nhat-ky-log, du-lieu-csv, bao-cao-tong-hop, ban-sao-du-phong
     ```
   - **Trên Bash / Zsh (macOS / Linux):**
     ```bash
     mkdir nhat-ky-log du-lieu-csv bao-cao-tong-hop ban-sao-du-phong
     ```
3. Gõ lại `ls` để xác nhận cả 4 thư mục mới đã xuất hiện ngay ngắn cạnh `inbox_cam_bien`.

### Bước 2: Phân loại tệp tự động và dọn rác bằng Ký tự đại diện (`*`)

Thay vì xử lý từng tệp lẻ, hãy dùng ký tự đại diện `*` để phân luồng toàn bộ kho dữ liệu trong `inbox_cam_bien`:

1. **Sao chép an toàn** toàn bộ các tệp nhật ký `.log` vào thư mục dự phòng trước khi thao tác:
   ```powershell
   cp ./inbox_cam_bien/*.log ./ban-sao-du-phong/
   ```
2. **Di chuyển** toàn bộ các tệp nhật ký `.log` sang phân khu `nhat-ky-log`:
   ```powershell
   mv ./inbox_cam_bien/*.log ./nhat-ky-log/
   ```
3. **Di chuyển** toàn bộ các tệp bảng số liệu `.csv` sang phân khu `du-lieu-csv`:
   ```powershell
   mv ./inbox_cam_bien/*.csv ./du-lieu-csv/
   ```
4. **Kiểm tra và dọn dẹp tệp tạm `.tmp`:**
   - Luôn giữ thói quen liệt kê kiểm tra trước khi xóa: `ls ./inbox_cam_bien/*.tmp`
   - Xác nhận đúng là 2 tệp tạm `temp_cache_01.tmp` và `temp_cache_02.tmp`, tiến hành xóa gọn bằng một lệnh:
     ```powershell
     rm ./inbox_cam_bien/*.tmp
     ```
   - Kiểm tra lại `ls ./inbox_cam_bien` — thư mục hộp thư đến lúc này đã sạch bóng 100%!

> [!CAUTION]
> Hãy chú ý thói quen an toàn vừa thực hiện: **Luôn chạy `ls <mẫu_wildcard>` để xem mắt danh sách tệp khớp mẫu trước, rồi mới thay `ls` bằng `rm`!** Nếu bạn gõ nhầm khoảng trắng thành `rm * .tmp`, lệnh sẽ hiểu là xóa **mọi tệp (`*`)** trong thư mục hiện tại!

### Bước 3: Nối đường ống (`|`) lọc sự cố khẩn cấp từ hàng loạt tệp Log

Bây giờ hãy đọc lướt nội dung các tệp nhật ký trong `nhat-ky-log` và trích xuất riêng các dòng mang nhãn cảnh báo `[WARN]` hoặc nguy cấp `[CRITICAL]`:

1. Xem toàn bộ nhật ký ghép nối từ tất cả tệp `.log` ra màn hình:
   ```powershell
   cat ./nhat-ky-log/sensor_*.log
   ```
2. Sử dụng đường ống `|` để lọc tự động mọi dòng có chứa cảnh báo hoặc sự cố nghiêm trọng và **ghi đè (`>`)** kết quả sang tệp `./bao-cao-tong-hop/su-co-phat-hien.txt`:
   - **Trên PowerShell (Windows):**
     ```powershell
     cat ./nhat-ky-log/sensor_*.log | Select-String -Pattern "WARN|CRITICAL" > ./bao-cao-tong-hop/su-co-phat-hien.txt
     ```
   - **Trên Bash / Zsh (macOS / Linux):**
     ```bash
     cat ./nhat-ky-log/sensor_*.log | grep -E "WARN|CRITICAL" > ./bao-cao-tong-hop/su-co-phat-hien.txt
     ```
3. Kiểm tra ngay kết quả vừa lọc bằng lệnh `cat ./bao-cao-tong-hop/su-co-phat-hien.txt` — bạn sẽ thấy đúng **3 dòng cảnh báo quan trọng** (ở độ sâu `880m`, `985m` và `995m`) đã được tách riêng chính xác mà không sót dòng nào!

### Bước 4: Xuất Báo cáo Hải trình tổng hợp bằng `>` và `>>` kèm lưu lịch sử lệnh

Hãy lắp ghép một bản báo cáo hoàn chỉnh `./bao-cao-tong-hop/bao-cao-tram-1000m.txt` từ nhiều nguồn dữ liệu bằng cách phối hợp nhuần nhuyễn **ghi đè `>` ở dòng mở đầu** và **ghi nối tiếp `>>` ở các phần sau**:

- **Trên PowerShell (Windows):**
  ```powershell
  echo "=== BAO CAO TONG HOP TRAM LAN 1.000M ===" > ./bao-cao-tong-hop/bao-cao-tram-1000m.txt
  echo "1. DANH SACH CAC SU CO CANH BAO:" >> ./bao-cao-tong-hop/bao-cao-tram-1000m.txt
  cat ./bao-cao-tong-hop/su-co-phat-hien.txt >> ./bao-cao-tong-hop/bao-cao-tram-1000m.txt
  echo "" >> ./bao-cao-tong-hop/bao-cao-tram-1000m.txt
  echo "2. DU LIEU NHIET DO VA DO MAN NUOC BIEN:" >> ./bao-cao-tong-hop/bao-cao-tram-1000m.txt
  cat ./du-lieu-csv/thong_so_nuoc_01.csv >> ./bao-cao-tong-hop/bao-cao-tram-1000m.txt
  echo "" >> ./bao-cao-tong-hop/bao-cao-tram-1000m.txt
  echo "3. KIEM KE TEP TRONG PHAN KHU LUU TRU:" >> ./bao-cao-tong-hop/bao-cao-tram-1000m.txt
  ls ./nhat-ky-log, ./du-lieu-csv >> ./bao-cao-tong-hop/bao-cao-tram-1000m.txt
  ```
- **Trên Bash / Zsh (macOS / Linux):** *(Thay dòng cuối bằng `ls -l ./nhat-ky-log ./du-lieu-csv >> ./bao-cao-tong-hop/bao-cao-tram-1000m.txt`, các dòng trên giữ nguyên y hệt!)*

Cuối cùng, xuất lại lịch sử các câu lệnh bạn vừa gõ trong phiên làm việc để làm minh chứng thực hành:
- **PowerShell:** `Get-History | Out-File -Encoding UTF8 ./bao-cao-tong-hop/lich-su-lenh-cli.txt`
- **Bash / Zsh:** `history | tail -n 30 > ./bao-cao-tong-hop/lich-su-lenh-cli.txt`

Đọc kiểm tra toàn bộ thành quả bằng lệnh `cat ./bao-cao-tong-hop/bao-cao-tram-1000m.txt`, chụp 01 ảnh màn hình cửa sổ Terminal hiển thị kết quả lệnh lưu vào `./bao-cao-tong-hop/minh-chung-terminal-1000m.png`.

> [!TIP]
> Trên Windows, bạn có thể đóng gói nén `.zip` toàn bộ thư mục bài làm ngay từ PowerShell mà không cần chạm vào chuột bằng lệnh:  
> `Compress-Archive -Path .\TramCLI_1000m -DestinationPath .\CSE122_TH-OS03_<MSSV>.zip -Force`  
> (Trên macOS/Linux dùng lệnh: `zip -r CSE122_TH-OS03_<MSSV>.zip TramCLI_1000m`).

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

### Thang điểm đánh giá (Rubric 10 điểm)

| Tiêu chí đánh giá | Trọng số | Yêu cầu đạt điểm tối đa |
| :--- | :---: | :--- |
| **1. Khởi tạo & Phân loại cây thư mục bằng CLI** | **3 điểm** | Đủ 4 thư mục đích; `inbox_cam_bien` đã được phân loại sạch (`.log` vào `nhat-ky-log` và `ban-sao-du-phong`, `.csv` vào `du-lieu-csv`, `.tmp` đã xóa sạch). |
| **2. Trích xuất sự cố bằng Pipe (`\|`) chính xác** | **2 điểm** | Tệp `su-co-phat-hien.txt` lọc đúng và đủ 3 dòng mang nhãn `[WARN]` và `[CRITICAL]` từ cả 2 tệp log cảm biến. |
| **3. Báo cáo tổng hợp vận dụng đúng `>` và `>>`** | **3 điểm** | Tệp `bao-cao-tram-1000m.txt` có đủ 3 phần nối tiếp nhau mạch lạc, không bị mất phần đầu do dùng nhầm `>` thay vì `>>`. |
| **4. Lịch sử lệnh & Ảnh chụp Terminal minh chứng** | **2 điểm** | Có tệp `lich-su-lenh-cli.txt` ghi nhận chuỗi lệnh thực thi thực tế, kèm ảnh chụp màn hình Terminal rõ nét và đóng gói `.zip` đúng chuẩn. |
| **TỔNG CỘNG** | **10 điểm** | Đạt tối thiểu **7/10 điểm** để hoàn tất toàn bộ hải trình thực hành Tầng Ánh Sáng Yếu (`1.000m`)! |

### Quy cách đặt tên minh chứng nộp bài
Nén toàn bộ thư mục `TramCLI_1000m` thành tệp duy nhất **`CSE122_TH-OS03_<MSSV>.zip`** và tải lên cổng nộp bài TinHocPortal.

---

## Thử thách lặn sâu hơn (Nâng cao)

Biến chuỗi thao tác thủ công thành **Kịch bản Tự động hóa 1 chạm (*Automation Script*)**:
1. Hãy tạo một tệp kịch bản tên `tu-dong-tong-hop.ps1` (trên Windows PowerShell) hoặc `tu-dong-tong-hop.sh` (trên macOS/Linux) đặt ở gốc `TramCLI_1000m`, gom toàn bộ các lệnh lọc log, đếm tổng số dòng cảnh báo (gợi ý dùng thêm `Measure-Object -Line` trên PowerShell hoặc `wc -l` trên macOS/Linux) và chèn tự động thời gian chạy báo cáo (`Get-Date` / `date`) vào dòng đầu tiên của báo cáo.
2. Nhờ vậy, mỗi ngày khi tàu lặn đổ về thêm 100 tệp `sensor_*.log` mới, kỹ sư chỉ cần chạy duy nhất tệp kịch bản đó là bản báo cáo mới được cập nhật hoàn tất trong chưa đầy 1 giây!
