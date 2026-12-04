---
id: TH-NET03
chapterId: ch3
lessonId: ch3-06
title: "Tìm kiếm học thuật nâng cao và tổ chức không gian đám mây"
software: "Google Search / Google Scholar & Google Drive / OneDrive"
status: published
estimatedMinutes: 35
difficulty: "Cơ bản – Trung bình"
relatedLessons: ["ch3-03", "ch3-06"]
type: practice
---

# Thực hành TH-NET03: Tìm kiếm học thuật nâng cao và tổ chức không gian đám mây

⏱️ **Thời lượng:** 35 phút | 🛠️ **Công cụ:** Google Search / Google Scholar + Google Drive hoặc OneDrive | 🔗 **Bài học liên quan:** [Bài 03](../lessons/ch3-03-he-thong-phan-giai-ten-mien-dns-va-giai-phau-url.md), [Bài 06](../lessons/ch3-06-dich-vu-dam-may-va-cong-tac-truc-tuyen.md)

---

## Bối cảnh ứng dụng thực tế

Khi làm tiểu luận hoặc đồ án học phần đại học, sinh viên thường gặp hai vấn đề lớn: tìm kiếm bằng từ khóa chung chung dễ ra nhiều trang quảng cáo, tài liệu thiếu độ tin cậy; và khi chia sẻ thư mục làm việc nhóm trên đám mây, cấu hình sai phân quyền dễ khiến giảng viên không mở được bài hoặc người lạ vô tình xóa nhầm dữ liệu. Bài thực hành này rèn luyện kỹ năng kết hợp **Toán tử tìm kiếm nâng cao (`Search Operators`)**, trích dẫn chuẩn trên **Google Scholar** và thiết lập **không gian cộng tác đám mây phân quyền an toàn**.

---

## Mục tiêu thực hành

1. Sử dụng kết hợp thành thạo các toán tử tìm kiếm nâng cao: `"..."`, `site:`, `filetype:`, `-` và `OR` để lọc tài liệu học thuật chính thống.
2. Khai thác **Google Scholar** để tìm bài báo khoa học cập nhật và trích xuất chuẩn trích dẫn **APA / IEEE**.
3. Xây dựng cấu trúc thư mục làm việc nhóm khoa học trên **Google Drive** hoặc **Microsoft OneDrive**.
4. Thiết lập chính xác 3 cấp độ phân quyền chia sẻ (**Viewer**, **Commenter**, **Editor**) và sử dụng **Version History** (Lịch sử phiên bản).

---

## Dữ liệu & Chuẩn bị đầu vào

### 1. Công cụ cần chuẩn bị
- Trình duyệt Web có kết nối Internet (`https://www.google.com` và `https://scholar.google.com`).
- Tài khoản **Google Drive** (`drive.google.com`) hoặc **Microsoft OneDrive** (`onedrive.live.com`).

### 2. Mẫu Báo cáo Truy vấn & Quản trị Đám mây
Tạo tệp `CSE122_TH-NET03_<MSSV>_DamMayVaTimKiem.md` (hoặc tài liệu trực tuyến) theo khung sau:

```markdown
# BÁO CÁO TRUY VẤN HỌC THUẬT & KHÔNG GIAN ĐÁM MÂY (TH-NET03)
- Họ và tên: ................................. | MSSV: ...................
- Nền tảng đám mây sử dụng: [ ] Google Drive   [ ] Microsoft OneDrive

## Phần 1: Bảng truy vấn với Toán tử tìm kiếm nâng cao (Search Operators)
| Yêu cầu tìm kiếm | Cú pháp truy vấn chính xác đã gõ | Tiêu đề 01 kết quả tiêu biểu | URL đích của tài liệu |
| :--- | :--- | :--- | :--- |
| 1. Tài liệu PDF từ tên miền giáo dục (`.edu` / `.edu.vn`) về mạng máy tính | `...................................` | ................................... | ...................... |
| 2. Văn bản/báo cáo từ cổng chính phủ (`.gov` / `.gov.vn`) về chuyển đổi số hoặc an toàn thông tin | `...................................` | ................................... | ...................... |
| 3. Bài giảng Slide (`pptx` hoặc `pdf`) về giao thức `TCP/IP`, loại trừ quảng cáo khóa học | `...................................` | ................................... | ...................... |

## Phần 2: Tra cứu học thuật & Trích dẫn chuẩn APA trên Google Scholar
- Từ khóa chuyên ngành tra cứu: ............................................
- Trích dẫn chuẩn **APA** (sao chép từ nút Cite):
  > ........................................................................

## Phần 3: Cấu trúc & Phân quyền Không gian Đám mây Nhóm học phần
- Liên kết chia sẻ (quyền **Viewer / Chỉ xem**) tới thư mục `03_BaoCao_XuatBan`:
  `https://.................................................................`
- Mô tả ngắn cách khôi phục phiên bản cũ trong **Version History**:
  ..........................................................................
```

---

## Hướng dẫn thực hiện từng bước

```mermaid
flowchart LR
    B1["Bước 1: Lọc tài liệu chuẩn bằng Search Operators"] --> B2["Bước 2: Lấy trích dẫn APA trên Google Scholar"]
    B2 --> B3["Bước 3: Dựng cây thư mục dự án trên Cloud"]
    B3 --> B4["Bước 4: Phân quyền chia sẻ & Kiểm tra Version History"]
```

### Bước 1: Lọc học liệu chính thống bằng Search Operators (10 phút)
1. **Yêu cầu 1 – Tệp PDF từ trường đại học:**
   ```text
   "mạng máy tính" filetype:pdf site:edu.vn
   ```
   *(Hoặc tìm tài liệu tiếng Anh quốc tế: `"computer networking" "TCP/IP" filetype:pdf site:edu`).*
2. **Yêu cầu 2 – Văn bản chính thống từ cơ quan nhà nước:**
   ```text
   "an toàn thông tin" filetype:pdf site:gov.vn
   ```
3. **Yêu cầu 3 – Kết hợp `"..."`, `OR` và loại trừ `-`:**
   ```text
   "mô hình TCP/IP" (filetype:pdf OR filetype:pptx) -tuyển-sinh -khóa-học
   ```

> [!TIP]
> **Không gõ khoảng trắng sau dấu hai chấm (`:`):** Viết liền `site:edu.vn` và `filetype:pdf`. Nếu gõ `filetype: pdf` (có dấu cách), bộ lọc sẽ không có tác dụng.

4. Ghi lại cú pháp, tiêu đề và URL cho cả 3 yêu cầu vào **Phần 1**, chụp ảnh **`TH-NET03_Buoc1_SearchOperators.png`**.

### Bước 2: Tra cứu bài báo và lấy trích dẫn chuẩn APA trên Google Scholar (5 phút)
1. Truy cập `https://scholar.google.com`.
2. Tra cứu một chủ đề chuyên ngành (ví dụ `"cloud computing in higher education"` hoặc `"network security fundamentals"`).
3. Dùng bộ lọc bên trái chọn **`Từ 2022` (Since 2022)** để ưu tiên nghiên cứu mới.
4. Nhấn biểu tượng **`”` (Trích dẫn / Cite)** dưới bài báo phù hợp và sao chép trích dẫn chuẩn **APA** vào **Phần 2**.

### Bước 3: Tổ chức cây thư mục Không gian Đám mây chuẩn nhóm học phần (10 phút)
1. Đăng nhập **Google Drive** hoặc **OneDrive**, tạo thư mục gốc:
   `CSE122_NhomHocPhan_<MSSV>_<HoTenKhongDau>`
2. Tạo đúng **03 thư mục con** theo quy trình làm việc nhóm:
   ```text
   CSE122_NhomHocPhan_<MSSV>_<HoTenKhongDau>/
   ├── 01_TaiLieu_ThamKhao/       (Lưu 1–2 tệp PDF học thuật tìm được ở Bước 1)
   ├── 02_BanThao_Nhom/           (Nơi các thành viên cùng soạn thảo chung)
   └── 03_BaoCao_XuatBan/         (Nơi chứa báo cáo hoàn chỉnh chỉ cho phép Xem)
   ```
3. Tải ít nhất **01 tệp PDF** ở Bước 1 vào `01_TaiLieu_ThamKhao/`.
4. Trong `02_BanThao_Nhom/`, tạo tệp **Google Docs** (hoặc **Word Online**) tên `TomTat_ChuyenDe_MangMayTinh`, viết 3–4 dòng tóm tắt về vai trò hạ tầng Internet và thêm ít nhất 1 nhận xét (**Add comment** / `Ctrl + Alt + M`).

### Bước 4: Thiết lập Phân quyền chia sẻ & Kiểm tra Lịch sử phiên bản (10 phút)

> [!WARNING]
> Tránh hai lỗi phổ biến: để mặc định **`Restricted`** (giảng viên không xem được liên kết nộp bài) hoặc cấp nhầm quyền **`Editor`** cho liên kết công khai (người khác có thể sửa/xóa dữ liệu).

1. Nhấp chuột phải vào thư mục `03_BaoCao_XuatBan` → **Share** → tại *General access* chọn **`Anyone with the link`** với vai trò **`Viewer` (Người xem)** → sao chép liên kết dán vào **Phần 3**.
2. Kiểm tra chéo bằng **Cửa sổ ẩn danh (`Ctrl + Shift + N`)**: dán liên kết để xác nhận xem được mà không có quyền xóa/sửa.
3. Mở tệp trong `02_BanThao_Nhom` → **`File → Version history → See version history`** (`Ctrl + Alt + Shift + H` trên Google Docs), chụp ảnh màn hình **`TH-NET03_Buoc4_CloudWorkspace.png`**.

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

| Hạng mục đánh giá | Yêu cầu chi tiết cần đạt | Điểm tối đa |
| :--- | :--- | :---: |
| **1. Truy vấn Search Operators (Bước 1)** | Viết đúng cú pháp không lỗi khoảng trắng cho cả 3 yêu cầu (`site:`, `filetype:`, `"..."`, `-`, `OR`), kèm kết quả thực tế và ảnh chụp | **3.0 điểm** |
| **2. Trích dẫn học thuật Google Scholar (Bước 2)** | Tìm đúng bài báo cập nhật (từ 2022 trở lại đây) và trích xuất chuẩn **APA** | **1.5 điểm** |
| **3. Tổ chức cây thư mục & Cộng tác (Bước 3)** | Đúng cấu trúc 3 thư mục con, có tệp PDF tham khảo và tạo được `Comment` trên tài liệu trực tuyến | **3.0 điểm** |
| **4. Phân quyền an toàn & Version History (Bước 4)** | Liên kết chia sẻ mở được ở chế độ ẩn danh với đúng quyền **`Viewer`**, kèm ảnh chụp **Version History** | **2.5 điểm** |
| **TỔNG CỘNG** | **Hoàn thành Báo cáo Truy vấn & Quản trị Đám mây** | **10.0 điểm** |

- **Quy cách nộp bài:** Lưu báo cáo hoàn chỉnh vào thư mục `03_BaoCao_XuatBan` trên đám mây và nộp bản PDF `CSE122_TH-NET03_<MSSV>_<HoTenKhongDau>.pdf`.

---

## Thử thách nâng cao

1. **Tìm kiếm theo tiêu đề với `intitle:`:** Thử truy vấn `intitle:"tin học đại cương" filetype:pdf` để chỉ lọc các tệp PDF có cụm từ nằm ngay trong tiêu đề tài liệu và so sánh độ chính xác với tìm kiếm thường.
2. **Thiết lập làm việc ngoại tuyến (`Offline Access`):** Tìm tùy chọn *Offline* trên Google Drive hoặc *Always keep on this device* trên OneDrive để đánh dấu tài liệu quan trọng vẫn chỉnh sửa được khi mất kết nối Internet và tự đồng bộ khi có mạng trở lại.
