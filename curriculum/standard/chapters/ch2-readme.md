---
course: CSE122
chapter: 2
chapterId: ch2
chapter_title: "Hệ điều hành & Máy tính"
quiz_id: "quiz-ch2"
lessons_count: 6
practices_count: 3
type: "chuong-readme"
---

# Chương 2 • Hệ điều hành & Máy tính

**Học phần:** CSE122 — Tin học đại cương  
**Phạm vi học thuật:** Tầng Hệ thống & Phần cứng (*OS & Hardware Layer*)  
**Đánh giá cuối chương:** Bài kiểm tra `quiz-ch2` (10 câu / 15 phút — đạt ≥ 7/10 để chuyển tiếp sang Chương 3)

---

## 1. Giới thiệu tổng quan Chương 2

Chương 2 cung cấp nền tảng lý thuyết và kỹ năng thực hành cốt lõi về **Kiến trúc máy tính** và **Hệ điều hành (Operating System)**. Sau khi làm quen với tầng ứng dụng văn phòng ở Chương 1, sinh viên sẽ đi sâu tìm hiểu cấu tạo vật lý của máy tính hiện đại theo nguyên lý Von Neumann, cách dữ liệu (số, văn bản, hình ảnh, âm thanh) được biểu diễn dưới dạng nhị phân `0–1`, và cơ chế Hệ điều hành điều phối tài nguyên CPU, bộ nhớ RAM, tiến trình cũng như hệ thống lưu trữ.

Ở nửa sau của chương, sinh viên được rèn luyện các năng lực thực hành thiết yếu của người học công nghệ thông tin và khoa học ứng dụng: tổ chức cây thư mục khoa học, phòng tránh rủi ro giả mạo phần mở rộng tệp, sử dụng giao diện dòng lệnh (**PowerShell / Bash Terminal**) để tự động hóa xử lý tệp tin hàng loạt, quản trị phần mềm an toàn, cấu hình biến môi trường `PATH` và phân biệt các mô hình ảo hóa hiện đại (**Virtual Machine** và **Container**).

---

## 2. Chuẩn đầu ra Chương 2 (CLO Mapping)

Hoàn thành đầy đủ 6 bài học, 3 bài thực hành và bài kiểm tra đánh giá cuối Chương 2, sinh viên đạt được chuẩn đầu ra **CLO2** gồm 4 năng lực cụ thể:

1. **Giải thích kiến trúc và đọc hiểu thông số phần cứng:** Trình bày được mô hình Von Neumann, chu trình lệnh Fetch–Decode–Execute, tháp phân cấp bộ nhớ; đọc chính xác cấu hình CPU, Cache, RAM, SSD/HDD và giải thích được chênh lệch dung lượng giữa chuẩn thập phân SI (`GB`) với chuẩn nhị phân IEC (`GiB`).
2. **Giám sát và chẩn đoán hệ thống:** Phân biệt được Nhân (`Kernel`) và Vỏ (`Shell`), phân biệt Chương trình – Tiến trình – Luồng; sử dụng thành thạo Task Manager / Activity Monitor để phát hiện điểm nghẽn tài nguyên (`CPU`, `RAM`, `Disk`) và xử lý ứng dụng không phản hồi một cách an toàn.
3. **Quản trị hệ thống tệp và lưu trữ khoa học:** Thiết kế cây thư mục phân cấp chuẩn hóa không dấu theo định dạng ngày ISO-8601, vận dụng chính xác đường dẫn tuyệt đối/tương đối, lựa chọn đúng hệ thống tệp (`NTFS`, `exFAT`, `FAT32`, `APFS`, `ext4`) và phòng tránh mã độc giả mạo đuôi tệp kép.
4. **Thành thạo dòng lệnh và quản trị môi trường phần mềm:** Thực thi các lệnh điều hướng, lọc và tổng hợp tệp tin trên PowerShell/Terminal bằng ký tự đại diện `*`, chuyển hướng `>`/`>>` và đường ống `|`; hiểu vai trò của Driver, biến môi trường `PATH` và phân biệt kiến trúc Máy ảo (VM) với Container.

---

## 3. Lộ trình học tập Chương 2

```mermaid
flowchart TD
    Start["Bắt đầu Chương 2: Hệ điều hành & Máy tính"] --> B01["ch2-01: Kiến trúc máy tính & Nguyên lý Von Neumann"]
    B01 --> B02["ch2-02: Hệ đếm nhị phân & Biểu diễn thông tin"]
    B02 --> TH01["TH-OS01: Khảo sát phần cứng & Giám sát tiến trình"]
    B02 --> B03["ch2-03: Tổng quan Hệ điều hành & Quản lý tiến trình"]
    B03 --> TH01
    B03 --> B04["ch2-04: Hệ thống tệp tin & Quản lý lưu trữ"]
    B04 --> TH02["TH-OS02: Tổ chức cây thư mục & Tệp tin khoa học"]
    B04 --> B05["ch2-05: Giao diện dòng lệnh (CLI) cơ bản"]
    B05 --> B06["ch2-06: Cấu hình hệ thống, Phần mềm & Ảo hóa"]
    B06 --> TH02
    B05 --> TH03["TH-OS03: Tự động hóa thao tác tệp tin bằng CLI"]
    TH01 --> Exam["Kiểm tra cuối Chương 2 (quiz-ch2)"]
    TH02 --> Exam
    TH03 --> Exam
    Exam -->|"Đạt >= 7/10 điểm"| Next["Chuyển tiếp sang Chương 3: Mạng máy tính & Internet"]
```

---

## 4. Danh mục đầy đủ Bài học & Bài thực hành

### Danh sách 6 Bài học lý thuyết

| Mã bài | Tên bài học | Thời lượng đọc | Thực hành gắn kết | Trọng tâm kiến thức | Liên kết file |
| :---: | :--- | :---: | :---: | :--- | :--- |
| **`ch2-01`** | Kiến trúc máy tính và nguyên lý Von Neumann | 12 phút | — | CPU (ALU, CU, Thanh ghi), phân cấp bộ nhớ Cache/RAM/SSD, thiết bị I/O, chu trình Fetch–Decode–Execute | [Xem Bài 01](../lessons/ch2-01-kien-truc-may-tinh-va-nguyen-ly-von-neumann.md) |
| **`ch2-02`** | Hệ đếm nhị phân và biểu diễn thông tin | 15 phút | `TH-OS01` | Bit/Byte, hệ thập phân `KB/GB` vs nhị phân `KiB/GiB`, đổi cơ số 2–10–16, mã hóa UTF-8, ảnh và âm thanh số | [Xem Bài 02](../lessons/ch2-02-he-dem-nhi-phan-va-bieu-dien-thong-tin.md) |
| **`ch2-03`** | Tổng quan hệ điều hành và quản lý tiến trình | 12 phút | `TH-OS01` | Kernel vs Shell, so sánh Windows/macOS/Linux/Mobile OS, Program vs Process vs Thread, đọc Task Manager | [Xem Bài 03](../lessons/ch2-03-tong-quan-he-dieu-hanh-va-quan-ly-tien-trinh.md) |
| **`ch2-04`** | Hệ thống tệp tin và quản lý lưu trữ | 10 phút | `TH-OS02` | Cây thư mục, đường dẫn tuyệt đối/tương đối (`.` và `..`), File Extensions, NTFS/exFAT/FAT32/APFS, nén `.zip`/`.7z` | [Xem Bài 04](../lessons/ch2-04-he-thong-tep-tin-va-quan-ly-luu-tru.md) |
| **`ch2-05`** | Giao diện dòng lệnh (CLI) cơ bản | 15 phút | `TH-OS03` | GUI vs CLI, PowerShell & Terminal, lệnh điều hướng và thao tác file, ký tự đại diện `*`, chuyển hướng `>` và `\|` | [Xem Bài 05](../lessons/ch2-05-giao-dien-dong-lenh-cli-co-ban.md) |
| **`ch2-06`** | Cấu hình hệ thống, phần mềm và ảo hóa | 10 phút | `TH-OS02` | Phần mềm hệ thống vs ứng dụng, OSS vs thương mại, cài/gỡ sạch, Driver, biến môi trường `PATH`, VM & Container | [Xem Bài 06](../lessons/ch2-06-cau-hinh-he-thong-phan-mem-va-ao-hoa.md) |

### Danh sách 3 Bài thực hành phòng máy

| Mã TH | Tên bài thực hành | Thời lượng | Bài học liên quan | Trọng tâm sản phẩm nộp | Liên kết file |
| :---: | :--- | :---: | :---: | :--- | :--- |
| **`TH-OS01`** | Khảo sát cấu hình phần cứng và giám sát tiến trình | 35 phút | `ch2-01`, `ch2-02`, `ch2-03` | Phiếu khảo sát phần cứng, bài tính đổi cơ số & bảng Top 3 tiến trình kèm ảnh chụp minh chứng | [Mở TH-OS01](../practices/TH-OS01.md) |
| **`TH-OS02`** | Tổ chức cây thư mục và quản lý tệp tin khoa học | 35 phút | `ch2-04`, `ch2-06` | Cây thư mục học tập `HocTap_CSE122_<MSSV>` chuẩn ISO-8601, danh mục đường dẫn & gói nén `.zip` | [Mở TH-OS02](../practices/TH-OS02.md) |
| **`TH-OS03`** | Tự động hóa thao tác tệp tin bằng dòng lệnh (CLI) | 45 phút | `ch2-04`, `ch2-05` | Bộ báo cáo tổng hợp sự cố phòng thí nghiệm lọc bằng Pipe `\|`, chuyển hướng `>`/`>>` & lịch sử lệnh | [Mở TH-OS03](../practices/TH-OS03.md) |

---

## 5. Quy định Kiểm tra cuối Chương 2

Để xác nhận đạt chuẩn kiến thức Chương 2 trước khi chuyển sang Chương 3, sinh viên cần hoàn thành bài **Kiểm tra cuối Chương 2**:

- **Mã bài kiểm tra:** `quiz-ch2` ([quizzes/ch2-quiz.json](../quizzes/ch2-quiz.json))
- **Cấu trúc đề thi:**
  - Ngân hàng gồm **15 câu hỏi trắc nghiệm** (`Q-CH2-01..15`) phủ đều toàn bộ 6 bài học (`ch2-01..ch2-06`) theo các mức độ nhận thức Bloom (Nhớ, Hiểu, Vận dụng, Phân tích).
  - Mỗi lượt làm bài mặc định gồm **10 câu hỏi** (`inDefaultExam: true`), thời gian làm bài **15 phút**, thang điểm **10**.
- **Điều kiện đạt:** Điểm số tối thiểu **7/10** để hoàn thành Chương 2 và mở quyền truy cập **Chương 3 (`ch3`) • Mạng máy tính & Internet**. Sinh viên được phép làm lại không giới hạn số lần để củng cố kiến thức.
