---
id: TH-OS03
course: CSE122
chapterId: ch2
lessonId: ch2-05
chapter_title: "Hệ điều hành & Máy tính"
title: "Tự động hóa thao tác tệp tin bằng dòng lệnh (CLI)"
duration: "45 phút"
difficulty: "Trung bình – Khá"
related_lessons: [ch2-04, ch2-05]
type: "bai-thuc-hanh"
---

# Thực hành TH-OS03: Tự động hóa thao tác tệp tin bằng dòng lệnh (CLI)

**Chương 2 • Hệ điều hành & Máy tính** | **Thời lượng:** 45 phút | **Công cụ:** Windows PowerShell (Windows Terminal) hoặc Bash/Zsh Terminal (macOS/Linux) | **Bài học liên quan:** `ch2-04`, `ch2-05`

---

## Bối cảnh bài thực hành

Tại phòng thí nghiệm thực hành Khoa Công nghệ Thông tin, hệ thống máy chủ giám sát tự động xuất ra hàng loạt tệp nhật ký vận hành (`.log`), bảng đo đạc hiệu năng (`.csv`) và các tệp bộ đệm tạm (`.tmp`) vào cùng một thư mục tiếp nhận. Khi quản trị từ xa qua Terminal hoặc xử lý số lượng tệp lớn, việc thao tác thủ công bằng chuột vừa chậm vừa dễ sai sót.

Trong bài thực hành này, bạn sẽ thao tác hoàn toàn trên **PowerShell / Terminal**: khởi tạo hàng loạt thư mục phân loại chỉ trong một câu lệnh, di chuyển và sao lưu tệp tự động bằng ký tự đại diện `*`, dùng đường ống `|` lọc các dòng cảnh báo hệ thống (`WARN` / `CRITICAL`), và dùng toán tử chuyển hướng `>`, `>>` để xuất báo cáo tổng hợp tình trạng phòng thí nghiệm.

## Mục tiêu thực hành

Sau khi hoàn thành bài thực hành này, sinh viên có thể:
1. Thao tác hoàn toàn bằng dòng lệnh (`pwd`, `cd`, `ls`, `mkdir`, `cp`, `mv`, `rm`, `cat`) mà không cần dùng chuột trên File Explorer / Finder.
2. Tạo đồng thời nhiều thư mục phân cấp và phân loại hàng loạt tệp tin hỗn hợp bằng ký tự đại diện (`*.log`, `*.csv`, `server_*`).
3. Kết hợp đường ống lệnh (`|`) với công cụ lọc văn bản (`Select-String` trên PowerShell hoặc `grep` trên macOS/Linux) để trích xuất tức thời các dòng sự cố từ nhiều tệp nhật ký.
4. Vận dụng chính xác sự khác biệt giữa ghi đè (`>`) và ghi nối tiếp (`>>`) để tự động tổng hợp báo cáo chuẩn xác kèm lưu lại lịch sử lệnh thực hiện.

---

## Dữ liệu & Chuẩn bị đầu vào

Để khởi tạo ngay bộ dữ liệu nhật ký phòng thí nghiệm thực tế mà không cần tạo tay từng tệp, hãy mở **Windows PowerShell** (nhấn phím `Win`, gõ `PowerShell` rồi nhấn `Enter`) hoặc **Terminal** (trên macOS/Linux), di chuyển về thư mục `Documents` và **sao chép – dán khối lệnh khởi tạo dữ liệu thô dưới đây** để tạo thư mục bài tập `LabCLI_CSE122`:

### Dành cho Windows (PowerShell):

```powershell
cd $HOME\Documents
mkdir LabCLI_CSE122\inbox_he_thong -Force | Out-Null
cd LabCLI_CSE122

@"
2026-12-04 08:00:01 [INFO] May chu Lab01 - Nhiet do CPU on dinh 52 C
2026-12-04 08:15:10 [WARN] May chu Lab01 - Muc su dung RAM vuot nguong 85%
2026-12-04 08:30:00 [INFO] May chu Lab01 - Dich vu LMS hoat dong binh thuong
"@ | Set-Content -Encoding UTF8 .\inbox_he_thong\server_ca01.log

@"
2026-12-04 09:00:12 [INFO] May chu Lab02 - Bat dau phien sao luu du lieu tu dong
2026-12-04 09:20:45 [CRITICAL] May chu Lab02 - Dung luong o dia sao luu chi con 3%!
2026-12-04 09:45:00 [WARN] May chu Lab02 - Thoi gian phan hoi o cung tang dot bien
2026-12-04 10:00:00 [INFO] May chu Lab02 - Hoan tat kiem tra dinh ky ca sang
"@ | Set-Content -Encoding UTF8 .\inbox_he_thong\server_ca02.log

@"
thoi_gian,may_chu,cpu_percent,ram_percent
08:00,Lab01,34,62
09:00,Lab02,58,79
10:00,Lab02,41,68
"@ | Set-Content -Encoding UTF8 .\inbox_he_thong\thong_so_may_chu_01.csv

"thoi_gian,phong_may,so_may_hoat_dong`n09:30,PM201,42`n10:00,PM202,38" | Set-Content -Encoding UTF8 .\inbox_he_thong\thong_so_phong_may_02.csv
"Tep nhap thu nghiem can don dep" | Set-Content -Encoding UTF8 .\inbox_he_thong\temp_cache_01.tmp
"Tep nhap thu nghiem so 2 can don dep" | Set-Content -Encoding UTF8 .\inbox_he_thong\temp_cache_02.tmp
```

### Dành cho macOS / Linux (Bash hoặc Zsh):

```bash
cd ~/Documents
mkdir -p LabCLI_CSE122/inbox_he_thong
cd LabCLI_CSE122

cat << 'EOF' > ./inbox_he_thong/server_ca01.log
2026-12-04 08:00:01 [INFO] May chu Lab01 - Nhiet do CPU on dinh 52 C
2026-12-04 08:15:10 [WARN] May chu Lab01 - Muc su dung RAM vuot nguong 85%
2026-12-04 08:30:00 [INFO] May chu Lab01 - Dich vu LMS hoat dong binh thuong
EOF

cat << 'EOF' > ./inbox_he_thong/server_ca02.log
2026-12-04 09:00:12 [INFO] May chu Lab02 - Bat dau phien sao luu du lieu tu dong
2026-12-04 09:20:45 [CRITICAL] May chu Lab02 - Dung luong o dia sao luu chi con 3%!
2026-12-04 09:45:00 [WARN] May chu Lab02 - Thoi gian phan hoi o cung tang dot bien
2026-12-04 10:00:00 [INFO] May chu Lab02 - Hoan tat kiem tra dinh ky ca sang
EOF

cat << 'EOF' > ./inbox_he_thong/thong_so_may_chu_01.csv
thoi_gian,may_chu,cpu_percent,ram_percent
08:00,Lab01,34,62
09:00,Lab02,58,79
10:00,Lab02,41,68
EOF

printf "thoi_gian,phong_may,so_may_hoat_dong\n09:30,PM201,42\n10:00,PM202,38\n" > ./inbox_he_thong/thong_so_phong_may_02.csv
echo "Tep nhap thu nghiem can don dep" > ./inbox_he_thong/temp_cache_01.tmp
echo "Tep nhap thu nghiem so 2 can don dep" > ./inbox_he_thong/temp_cache_02.tmp
```

Sau khi chạy xong khối khởi tạo trên, gõ `ls ./inbox_he_thong` để kiểm tra: bạn sẽ thấy **6 tệp đầu vào** (`2` tệp `.log`, `2` tệp `.csv` và `2` tệp tạm `.tmp`) đã sẵn sàng để bắt đầu thực hành.

---

## Hướng dẫn thực hiện từng bước

```mermaid
flowchart LR
    S1["Bước 1: Định vị pwd & Tạo hàng loạt 4 thư mục đích"] --> S2["Bước 2: Lọc *.log, *.csv, *.tmp bằng Wildcards"]
    S2 --> S3["Bước 3: Quét cảnh báo WARN/CRITICAL bằng đường ống Pipe"]
    S3 --> S4["Bước 4: Xuất báo cáo tổng hợp bằng chuyển hướng tệp"]
```

### Bước 1: Định vị thư mục và khởi tạo hàng loạt cây thư mục bằng CLI

1. Đảm bảo bạn đang đứng tại thư mục gốc `LabCLI_CSE122` bằng lệnh kiểm tra vị trí:
   ```powershell
   pwd
   ls
   ```
2. Khởi tạo cùng lúc **4 thư mục phân loại** (`nhat-ky-log`, `du-lieu-csv`, `bao-cao-tong-hop`, `ban-sao-du-phong`) chỉ bằng một câu lệnh duy nhất:
   - **Trên PowerShell (Windows):**
     ```powershell
     mkdir nhat-ky-log, du-lieu-csv, bao-cao-tong-hop, ban-sao-du-phong
     ```
   - **Trên Bash / Zsh (macOS / Linux):**
     ```bash
     mkdir nhat-ky-log du-lieu-csv bao-cao-tong-hop ban-sao-du-phong
     ```
3. Gõ lại `ls` để xác nhận cả 4 thư mục mới đã xuất hiện đầy đủ bên cạnh `inbox_he_thong`.

### Bước 2: Phân loại tệp tự động và dọn rác bằng Ký tự đại diện (`*`)

Thay vì xử lý từng tệp lẻ, hãy dùng ký tự đại diện `*` để phân luồng toàn bộ dữ liệu trong `inbox_he_thong`:

1. **Sao chép an toàn** toàn bộ các tệp nhật ký `.log` vào thư mục dự phòng trước khi thao tác:
   ```powershell
   cp ./inbox_he_thong/*.log ./ban-sao-du-phong/
   ```
2. **Di chuyển** toàn bộ các tệp nhật ký `.log` sang thư mục `nhat-ky-log`:
   ```powershell
   mv ./inbox_he_thong/*.log ./nhat-ky-log/
   ```
3. **Di chuyển** toàn bộ các tệp bảng số liệu `.csv` sang thư mục `du-lieu-csv`:
   ```powershell
   mv ./inbox_he_thong/*.csv ./du-lieu-csv/
   ```
4. **Kiểm tra và dọn dẹp tệp tạm `.tmp`:**
   - Luôn giữ thói quen liệt kê kiểm tra trước khi xóa: `ls ./inbox_he_thong/*.tmp`
   - Xác nhận đúng là 2 tệp tạm `temp_cache_01.tmp` và `temp_cache_02.tmp`, tiến hành xóa gọn bằng một lệnh:
     ```powershell
     rm ./inbox_he_thong/*.tmp
     ```
   - Kiểm tra lại `ls ./inbox_he_thong` — thư mục tiếp nhận lúc này đã trống sạch 100%.

> [!CAUTION]
> Hãy chú ý thói quen an toàn vừa thực hiện: **Luôn chạy `ls <mẫu_wildcard>` để kiểm tra trực quan danh sách tệp khớp mẫu trước, rồi mới thay `ls` bằng `rm`!** Nếu bạn gõ nhầm khoảng trắng thành `rm * .tmp`, lệnh sẽ hiểu là xóa **mọi tệp (`*`)** trong thư mục hiện tại.

### Bước 3: Nối đường ống (`|`) lọc sự cố từ hàng loạt tệp Log

Bây giờ hãy đọc lướt nội dung các tệp nhật ký trong `nhat-ky-log` và trích xuất riêng các dòng mang nhãn cảnh báo `[WARN]` hoặc nguy cấp `[CRITICAL]`:

1. Xem toàn bộ nhật ký ghép nối từ tất cả tệp `.log` ra màn hình:
   ```powershell
   cat ./nhat-ky-log/server_*.log
   ```
2. Sử dụng đường ống `|` để lọc tự động mọi dòng có chứa cảnh báo hoặc sự cố nghiêm trọng và **ghi đè (`>`)** kết quả sang tệp `./bao-cao-tong-hop/su-co-phat-hien.txt`:
   - **Trên PowerShell (Windows):**
     ```powershell
     cat ./nhat-ky-log/server_*.log | Select-String -Pattern "WARN|CRITICAL" > ./bao-cao-tong-hop/su-co-phat-hien.txt
     ```
   - **Trên Bash / Zsh (macOS / Linux):**
     ```bash
     cat ./nhat-ky-log/server_*.log | grep -E "WARN|CRITICAL" > ./bao-cao-tong-hop/su-co-phat-hien.txt
     ```
3. Kiểm tra ngay kết quả vừa lọc bằng lệnh `cat ./bao-cao-tong-hop/su-co-phat-hien.txt` — bạn sẽ thấy đúng **3 dòng cảnh báo quan trọng** (cảnh báo RAM trên Lab01, dung lượng đĩa nguy cấp trên Lab02 và độ trễ ổ đĩa trên Lab02) đã được tách riêng chính xác.

### Bước 4: Xuất Báo cáo tổng hợp bằng `>` và `>>` kèm lưu lịch sử lệnh

Hãy lắp ghép một bản báo cáo hoàn chỉnh `./bao-cao-tong-hop/bao-cao-he-thong-lab.txt` từ nhiều nguồn dữ liệu bằng cách phối hợp **ghi đè `>` ở dòng mở đầu** và **ghi nối tiếp `>>` ở các phần sau**:

- **Trên PowerShell (Windows):**
  ```powershell
  echo "=== BAO CAO TONG HOP HE THONG PHONG THI NGHIEM ===" > ./bao-cao-tong-hop/bao-cao-he-thong-lab.txt
  echo "1. DANH SACH CAC SU CO CANH BAO:" >> ./bao-cao-tong-hop/bao-cao-he-thong-lab.txt
  cat ./bao-cao-tong-hop/su-co-phat-hien.txt >> ./bao-cao-tong-hop/bao-cao-he-thong-lab.txt
  echo "" >> ./bao-cao-tong-hop/bao-cao-he-thong-lab.txt
  echo "2. DU LIEU HIEN TRANG MAY CHU:" >> ./bao-cao-tong-hop/bao-cao-he-thong-lab.txt
  cat ./du-lieu-csv/thong_so_may_chu_01.csv >> ./bao-cao-tong-hop/bao-cao-he-thong-lab.txt
  echo "" >> ./bao-cao-tong-hop/bao-cao-he-thong-lab.txt
  echo "3. KIEM KE TEP TRONG THU MUC LUU TRU:" >> ./bao-cao-tong-hop/bao-cao-he-thong-lab.txt
  ls ./nhat-ky-log, ./du-lieu-csv >> ./bao-cao-tong-hop/bao-cao-he-thong-lab.txt
  ```
- **Trên Bash / Zsh (macOS / Linux):** *(Thay dòng cuối bằng `ls -l ./nhat-ky-log ./du-lieu-csv >> ./bao-cao-tong-hop/bao-cao-he-thong-lab.txt`, các dòng trên giữ nguyên.)*

Cuối cùng, xuất lại lịch sử các câu lệnh bạn vừa gõ trong phiên làm việc để làm minh chứng thực hành:
- **PowerShell:** `Get-History | Out-File -Encoding UTF8 ./bao-cao-tong-hop/lich-su-lenh-cli.txt`
- **Bash / Zsh:** `history | tail -n 30 > ./bao-cao-tong-hop/lich-su-lenh-cli.txt`

Đọc kiểm tra toàn bộ thành quả bằng lệnh `cat ./bao-cao-tong-hop/bao-cao-he-thong-lab.txt`, chụp 01 ảnh màn hình cửa sổ Terminal hiển thị kết quả lệnh lưu vào `./bao-cao-tong-hop/minh-chung-terminal.png`.

> [!TIP]
> Trên Windows, bạn có thể đóng gói nén `.zip` toàn bộ thư mục bài làm ngay từ PowerShell mà không cần dùng chuột bằng lệnh:  
> `Compress-Archive -Path .\LabCLI_CSE122 -DestinationPath .\CSE122_TH-OS03_<MSSV>.zip -Force`  
> (Trên macOS/Linux dùng lệnh: `zip -r CSE122_TH-OS03_<MSSV>.zip LabCLI_CSE122`).

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

### Thang điểm đánh giá (Rubric 10 điểm)

| Tiêu chí đánh giá | Trọng số | Yêu cầu đạt điểm tối đa |
| :--- | :---: | :--- |
| **1. Khởi tạo & Phân loại cây thư mục bằng CLI** | **3 điểm** | Đủ 4 thư mục đích; `inbox_he_thong` đã được phân loại sạch (`.log` vào `nhat-ky-log` và `ban-sao-du-phong`, `.csv` vào `du-lieu-csv`, `.tmp` đã xóa sạch). |
| **2. Trích xuất sự cố bằng Pipe (`\|`) chính xác** | **2 điểm** | Tệp `su-co-phat-hien.txt` lọc đúng và đủ 3 dòng mang nhãn `[WARN]` và `[CRITICAL]` từ cả 2 tệp log máy chủ. |
| **3. Báo cáo tổng hợp vận dụng đúng `>` và `>>`** | **3 điểm** | Tệp `bao-cao-he-thong-lab.txt` có đủ 3 phần nối tiếp nhau mạch lạc, không bị mất phần đầu do dùng nhầm `>` thay vì `>>`. |
| **4. Lịch sử lệnh & Ảnh chụp Terminal minh chứng** | **2 điểm** | Có tệp `lich-su-lenh-cli.txt` ghi nhận chuỗi lệnh thực thi thực tế, kèm ảnh chụp màn hình Terminal rõ nét và đóng gói `.zip` đúng chuẩn. |
| **TỔNG CỘNG** | **10 điểm** | Đạt tối thiểu **7/10 điểm** để hoàn thành bài thực hành `TH-OS03`. |

### Quy cách đặt tên minh chứng nộp bài
Nén toàn bộ thư mục `LabCLI_CSE122` thành tệp duy nhất **`CSE122_TH-OS03_<MSSV>.zip`** và tải lên cổng nộp bài học phần.

---

## Bài tập mở rộng (Nâng cao)

Biến chuỗi thao tác thủ công thành **Kịch bản Tự động hóa 1 chạm (*Automation Script*)**:
1. Hãy tạo một tệp kịch bản tên `tu-dong-tong-hop.ps1` (trên Windows PowerShell) hoặc `tu-dong-tong-hop.sh` (trên macOS/Linux) đặt ở gốc `LabCLI_CSE122`, gom toàn bộ các lệnh lọc log, đếm tổng số dòng cảnh báo (gợi ý dùng thêm `Measure-Object -Line` trên PowerShell hoặc `wc -l` trên macOS/Linux) và chèn tự động thời gian chạy báo cáo (`Get-Date` / `date`) vào dòng đầu tiên của báo cáo.
2. Nhờ vậy, mỗi ngày khi hệ thống máy chủ phòng thí nghiệm sinh thêm 100 tệp `server_*.log` mới, quản trị viên chỉ cần chạy duy nhất tệp kịch bản đó là bản báo cáo mới được cập nhật hoàn tất trong chưa đầy 1 giây.
