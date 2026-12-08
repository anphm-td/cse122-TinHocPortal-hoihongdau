---
id: TH-SEC03
course: CSE122
chapterId: ch4
lessonId: ch4-06
chapter_title: "An toàn & Bảo mật"
oceanLayer: "TẦNG 4 • VỰC SÂU"
depth: "6.000m"
title: "Phân loại dữ liệu doanh nghiệp, Ẩn danh PII trước khi dùng AI và Kiểm tra an toàn Shadow AI / Macro"
duration: "45 phút"
difficulty: "Trung bình – Phân tích chuyên sâu"
related_lessons: ["ch4-05", "ch4-06"]
type: "bai-thuc-hanh"
---

# Thực hành TH-SEC03: Phân loại dữ liệu doanh nghiệp, Ẩn danh PII trước khi dùng AI và Kiểm tra an toàn Shadow AI / Macro

**NHIỆM VỤ THÁM HIỂM • TẦNG 4: VỰC SÂU (4.000–6.000m) • Bạch Tuộc Dumbo** | Chương 4 • An toàn & Bảo mật
**Thời lượng:** 45 phút | **Độ sâu nhiệm vụ:** 6.000m | **Công cụ:** Bảng tính (Excel / Google Sheets), Trình soạn thảo Markdown/Word, Khung phân loại dữ liệu 4 cấp & Nghị định 13/2023/NĐ-CP | **Bài học liên quan:** `ch4-05`, `ch4-06`

---

## Bối cảnh nhiệm vụ đại dương

Tại trạm kiểm soát áp suất cao cuối cùng ở mốc **`6.000m`** — rìa đáy **Tầng Vực Sâu** trước khi đối đầu **Bạch Tuộc Dumbo** — bạn nhận nhiệm vụ **Chuyên viên Kiểm toán An toàn Dữ liệu AI** cho một tổ chức công nghệ – tài chính quy mô 200 nhân sự. Trong đợt rà soát an ninh quý II, khoang dữ liệu của tổ chức xuất hiện ba vết rò áp suất nguy hiểm: các phòng ban chia sẻ tài liệu lẫn lộn không phân cấp, nhiều nhân sự dán thẳng bảng lương và hồ sơ khách hàng lên chatbot AI miễn phí bên ngoài, đồng thời hộp thư phòng Kế toán vừa nhận một tệp báo cáo đuôi `.xlsm` từ đối tác lạ.

Trong 45 phút thực hành, bạn cần hoàn thiện **Hồ sơ Kiểm toán An toàn Dữ liệu AI** với 3 sứ mệnh cốt lõi:
1. **Phân loại 10 tài liệu doanh nghiệp** vào đúng **4 cấp độ nhạy cảm** (`Public`, `Internal`, `Confidential`, `Restricted / PII`) kèm căn cứ pháp lý theo **Nghị định 13/2023/NĐ-CP** và quy tắc được phép/cấm nạp vào AI.
2. **Ẩn danh & Che mờ PII (`Data Masking / Redaction`)** trên một tập dữ liệu nhân sự – phúc lợi giả lập trước khi viết prompt **CGSE** nhờ AI phân tích xu hướng, kèm Nhật ký che mờ (`Redaction Log`).
3. **Thiết kế Bộ Checklist Phòng vệ Shadow AI, Prompt Injection, Macro `.xlsm` & Kiểm toán Thiên kiến / OOD** (kết nối trực tiếp kịch bản **ROV AURA-05**).

---

## Mục tiêu thực hành

Sau khi hoàn thành nhiệm vụ thực hành này, người học có năng lực:
1. Phân loại chính xác **10 tài liệu công sở thực tế** vào 4 cấp độ bảo mật và nhận diện đúng dữ liệu cá nhân cơ bản / nhạy cảm theo **Nghị định 13/2023/NĐ-CP**.
2. Áp dụng thành thạo 3 kỹ thuật **Redaction (che mờ)**, **Pseudonymization (giả danh)** và **Generalization (khái quát hóa)** để làm sạch hoàn toàn PII trước khi dùng AI hỗ trợ phân tích bảng tính.
3. Xây dựng được quy trình phòng vệ thực chiến trước **Shadow AI**, **Prompt Injection gián tiếp** và mã độc **Macro `.xlsm`** (`Mark of the Web`).
4. Vận dụng phương pháp kiểm toán **Ma trận nhầm lẫn (`FP/FPR`)** và **chốt chặn ngoài phân phối OOD (`Human-in-the-Loop`)** của **ROV AURA-05** vào đánh giá độ an toàn hệ thống AI doanh nghiệp.

---

## Dữ liệu & Chuẩn bị đầu vào

### 1. Danh mục 10 tài liệu doanh nghiệp cần phân loại (dùng cho Bước 1)

| Mã | Tên tài liệu / Tập dữ liệu | Mô tả nội dung |
| :---: | :--- | :--- |
| **TL-01** | `Brochure_GioiThieuDichVu_2026.pdf` | Tài liệu quảng bá sản phẩm đăng công khai trên trang chủ website công ty. |
| **TL-02** | `SoTay_QuyTrinhNghiPhep_NoiBo.docx` | Hướng dẫn xin nghỉ phép và thanh toán công tác phí chỉ dành cho nhân viên công ty. |
| **TL-03** | `BangLuong_Thang04_2026_Full.xlsx` | Chứa Họ tên, số `CCCD`, số tài khoản ngân hàng, mức lương thực nhận và phụ cấp của 200 nhân viên. |
| **TL-04** | `BaoCaoTaiChinh_Q1_2026_ChuaCongBo.xlsx` | Doanh thu, biên lợi nhuận và dòng tiền quý I chưa phát hành ra thị trường. |
| **TL-05** | `ThongBao_TuyenDung_ThucTapSinh.pdf` | Tin tuyển dụng thực tập sinh đăng trên fanpage và cổng việc làm sinh viên. |
| **TL-06** | `HoSo_KhamSucKhoe_DinhKy_2026.xlsx` | Kết quả khám tổng quát, nhóm máu và ghi chú bệnh nền của nhân sự toàn công ty. |
| **TL-07** | `BangGiaChietKhau_DoiTacChienLuoc.pdf` | Biểu giá ưu đãi đặc biệt dành riêng cho 5 khách hàng lớn kèm điều khoản phạt hợp đồng. |
| **TL-08** | `LichTruc_PhongHop_Tuan18.xlsx` | Bảng phân bổ khung giờ sử dụng 4 phòng họp nội bộ tầng 5 trong tuần. |
| **TL-09** | `Production_API_Keys_Va_MatKhauDB.txt` | Tệp cấu hình chứa khóa API kết nối cổng thanh toán và chuỗi kết nối cơ sở dữ liệu sản xuất. |
| **TL-10** | `DanhSach_KhachHang_VIP_TieuDung.csv` | Họ tên, số điện thoại, địa chỉ nhà riêng, ngày sinh và lịch sử giao dịch thẻ tín dụng của 1.200 khách hàng. |

### 2. Tập dữ liệu nhân sự – phúc lợi giả lập cần ẩn danh trước khi Prompt AI (dùng cho Bước 2)
*(Lưu ý: Toàn bộ thông tin dưới đây là dữ liệu giả lập phục vụ thực hành, không phải thông tin cá nhân có thật).*

```csv
HoTen,CCCD,NgaySinh,SDT,Email,SoTaiKhoan,PhongBan,LuongVND,GioLamThem,GhiChuSucKhoe
Nguyen Minh Tuan,079095001122,12/03/1995,0901234561,tuan.nm@fin-demo.vn,190300112233,KyThuat,32000000,18,Binh thuong
Tran Thi Mai,079098002233,25/07/1998,0912345672,mai.tt@fin-demo.vn,190300223344,KinhDoanh,24500000,12,Nghi thai san 2025
Le Hoang Nam,079091003344,04/11/1991,0987654323,nam.lh@fin-demo.vn,190300334455,KyThuat,41000000,26,Dieu tri cao huyet ap
Pham Ngoc Linh,079200004455,19/01/2000,0934567894,linh.pn@fin-demo.vn,190300445566,VanHanh,16500000,6,Binh thuong
Vo Quoc Khanh,079096005566,30/09/1996,0976543215,khanh.vq@fin-demo.vn,190300556677,KinhDoanh,27000000,22,Di ung khang sinh
Do Thanh Huyen,079099006677,08/05/1999,0945678906,huyen.dt@fin-demo.vn,190300667788,VanHanh,18000000,15,Binh thuong
Bui Anh Duc,079093007788,21/12/1993,0965432107,duc.ba@fin-demo.vn,190300778899,KyThuat,35500000,31,Thoat vi dia dem
Hoang Kim Anh,079201008899,14/06/2001,0923456788,anh.hk@fin-demo.vn,190300889900,KinhDoanh,19000000,9,Binh thuong
```

---

## Hướng dẫn thực hiện từng bước

```mermaid
flowchart LR
    B1["Bước 1 (15 phút): Phân loại 10 tài liệu\n4 cấp + Nghị định 13/2023/NĐ-CP"] --> B2["Bước 2 (15 phút): Ẩn danh tập dữ liệu\n+ Redaction Log + Prompt CGSE"]
    B2 --> B3["Bước 3 (15 phút): Checklist Shadow AI,\nPrompt Injection, .xlsm & OOD ROV"]
```

### Bước 1: Phân loại 10 tài liệu doanh nghiệp vào 4 cấp độ bảo mật (15 phút)

1. Lập **Bảng Ma trận Phân loại 10 tài liệu (`TL-01` đến `TL-10`)** gồm 5 cột:
   - `Mã tài liệu`
   - `Cấp độ bảo mật` (`Public` / `Internal` / `Confidential` / `Restricted - PII`)
   - `Nhóm dữ liệu theo Nghị định 13/2023/NĐ-CP` (Ghi rõ: Không chứa PII / Dữ liệu cá nhân cơ bản / **Dữ liệu cá nhân nhạy cảm** — đặc biệt chú ý hồ sơ sức khỏe, số tài khoản ngân hàng, giao dịch thẻ tín dụng)
   - `Quy định đưa vào Consumer Free AI vs Enterprise AI` (`Được phép` / `Chỉ Enterprise AI được phê duyệt` / `Cấm tuyệt đối nguyên bản`)
   - `Giải thích ngắn gọn căn cứ kỹ thuật & hậu quả nếu lộ lọt`
2. Giải đáp **1 tình huống pháp lý ngắn (4–5 dòng):** Nếu công ty muốn gửi `TL-10` cho đối tác bên ngoài phục vụ tiếp thị, việc đánh dấu sẵn (*pre-ticked checkbox*) ô *"Tôi đồng ý chia sẻ dữ liệu"* trên biểu mẫu khách hàng có hợp lệ theo **Nghị định 13/2023/NĐ-CP** không? Nêu căn cứ ngắn gọn.

---

### Bước 2: Ẩn danh & Che mờ PII trước khi Prompt AI phân tích (15 phút)

Mục tiêu nghiệp vụ: Bạn cần nhờ một công cụ AI tiêu dùng gợi ý công thức Excel để tìm ra **phòng ban nào đang có số giờ làm thêm (`GioLamThem`) vượt mức trung bình và tương quan giữa mức lương với giờ làm thêm**.

1. **Tạo Bảng Nhật ký Che mờ (`PII Redaction Log`)** cho cả 10 cột dữ liệu CSV đầu vào:
   - Cột nào **Xóa bỏ hoàn toàn (`Suppress / Redact`)**? (`CCCD`, `SDT`, `Email`, `SoTaiKhoan`, `GhiChuSucKhoe`).
   - Cột nào **Giả danh (`Tokenize / Pseudonymize`)**? (`HoTen` -> `NV_001`..`NV_008`, giữ bảng ánh xạ ngoại tuyến trong kho nội bộ).
   - Cột nào **Khái quát hóa (`Generalize`)**? (`NgaySinh` -> `NhomTuoi` như `25-29`, `30-34`; `LuongVND` -> quy đổi thành `HeSoLuong` tương đối hoặc làm tròn theo dải).
   - Cột nào **Giữ nguyên** để phục vụ tính toán (`PhongBan`, `GioLamThem`)?
2. **Xuất bảng dữ liệu đã ẩn danh 100% (`Sanitized Dataset`)** gồm 8 dòng (`NV_001` đến `NV_008`) không còn bất kỳ định danh cá nhân hay ghi chú sức khỏe nào.
3. **Soạn 01 Prompt chuẩn CGSE** gửi kèm bảng đã ẩn danh (hoặc chỉ gửi Schema + 3 dòng mẫu) yêu cầu AI viết công thức Excel (`AVERAGEIFS`, `COUNTIFS`, `XLOOKUP` hoặc `Conditional Formatting`) để tự động đánh dấu nhân sự làm thêm `> 20 giờ/tháng` ngay trên tệp thật chạy cục bộ.

> [!CAUTION]
> **Kiểm tra kín khí khoang dữ liệu:** Trước khi chốt Bước 2, rà lại từng ô của bảng ẩn danh và toàn bộ Prompt để đảm bảo sạch 100% họ tên thật, CCCD, số điện thoại, email, số tài khoản ngân hàng và thông tin bệnh lý.

---

### Bước 3: Xây dựng Checklist Phòng vệ Shadow AI, Prompt Injection, Macro `.xlsm` & Kiểm toán OOD (15 phút)

Lập **Bảng Checklist An toàn AI & Văn phòng (12 tiêu chí hành động)** chia thành 4 nhóm rõ ràng, mỗi tiêu chí nêu rõ **Dấu hiệu rủi ro**, **Hành động chuẩn** và **Cơ chế kỹ thuật bảo vệ**:

1. **Nhóm A — Chống Shadow AI & Lựa chọn môi trường AI (3 tiêu chí):**
   - Chỉ sử dụng nền tảng AI đã được IT cấp phép có cam kết **Enterprise Data Protection (`Zero Data Retention`)**.
   - Rà soát quyền truy cập của tiện ích mở rộng trình duyệt (*Browser Extensions*) không rõ nguồn gốc.
   - Nghiêm cấm dán mã nguồn, khóa `API Key` hay dữ liệu Cấp 3–4 vào tài khoản AI cá nhân miễn phí.
2. **Nhóm B — Phòng vệ Prompt Injection trực tiếp & gián tiếp (3 tiêu chí):**
   - Coi mọi tài liệu, CV, email từ bên ngoài là dữ liệu không tin cậy (`Untrusted Data`).
   - Rà soát văn bản ẩn (chữ trắng, cỡ 1pt, metadata bất thường) trước khi nạp hồ sơ vào trợ lý AI sàng lọc.
   - Không cấp quyền tự động gửi email, xóa tệp hay phê duyệt tài chính cho AI khi thiếu bước con người xác nhận.
3. **Nhóm C — Xử lý an toàn tệp Macro `.xlsm` (3 tiêu chí):**
   - Phân biệt đuôi `.xlsm`, `.docm`, `.xls` chứa mã VBA với `.xlsx`, `.docx` thuần dữ liệu.
   - Tuyệt đối không bấm **`Enable Content / Enable Macros`** khi thấy thanh cảnh báo `Mark of the Web (MOTW)` trên tệp tải từ email/Internet.
   - Xác minh nguồn gửi qua kênh độc lập và ưu tiên dùng Power Query / hàm Excel chuẩn trên `.xlsx`.
4. **Nhóm D — Kiểm toán Thiên kiến Dữ liệu AI & Chốt an toàn OOD ROV AURA-05 (3 tiêu chí):**
   - Phát hiện **Điểm mù lấy mẫu (`Sampling Blind Spot`)** trong tập huấn luyện thay vì chỉ nhìn con số `Accuracy` tổng thể.
   - Theo dõi **Ma trận nhầm lẫn (`TP/FP/TN/FN`)** và kiểm soát **`FPR`** riêng theo từng phân tầng dữ liệu.
   - Áp dụng **2 chốt chặn *Human-in-the-Loop*** (chốt miền kiểm định **OOD** như `depth_m > 4.000m` + chốt **biên bất định** chuyển `review_required`) và lập **Model Card** minh bạch giới hạn vận hành.

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

Nộp **01 tệp báo cáo hoàn chỉnh** đặt tên `CSE122_TH-SEC03_<MSSV>_<HoTenKhongDau>.pdf` (hoặc `.md` xuất `.pdf`) lên hệ thống TinHocPortal. Thang điểm đánh giá **10.0 điểm**:

| Hạng mục đánh giá | Yêu cầu minh chứng cụ thể trong báo cáo | Điểm tối đa |
| :--- | :--- | :---: |
| **1. Phân loại 10 tài liệu doanh nghiệp & Nghị định 13 (Bước 1)** | Phân loại đúng tối thiểu 9/10 tài liệu vào 4 cấp (`Public`, `Internal`, `Confidential`, `Restricted/PII`); chỉ đúng dữ liệu cá nhân nhạy cảm (`TL-03`, `TL-06`, `TL-10`) và giải thích đúng nguyên tắc không mặc định đồng ý (*pre-ticked checkbox*) theo Nghị định 13/2023/NĐ-CP. | **3.5 điểm** |
| **2. Ẩn danh PII, Redaction Log & Prompt CGSE (Bước 2)** | Có bảng `Redaction Log` đầy đủ cho 10 cột; bảng dữ liệu sau ẩn danh sạch 100% PII và ghi chú bệnh lý; Prompt CGSE rõ ràng lấy công thức về chạy ngoại tuyến. | **3.5 điểm** |
| **3. Checklist Shadow AI, Prompt Injection, Macro `.xlsm` & OOD (Bước 3)** | Đủ 12 tiêu chí trải đều 4 nhóm (Shadow AI/Zero Data Retention, Indirect Prompt Injection, Macro `.xlsm`/MOTW, AI Bias/FPR/OOD Human-in-the-Loop) cụ thể và áp dụng được ngay tại công sở. | **3.0 điểm** |
| **TỔNG CỘNG** | **Hoàn thành xuất sắc Hồ sơ Kiểm toán An toàn Dữ liệu AI 6.000m** | **10.0 điểm** |

---

## Thử thách lặn sâu hơn (Nâng cao)

1. **Thực chiến trên Phòng Lab Dữ liệu & AI (ROV AURA-05):** Mở tab *Phòng Lab Dữ liệu & AI* trong Chương 4 của cổng học tập, hoàn thành 4 chặng từ Z1 (gán nhãn 12 mẫu vùng nông) đến Z4 (kiểm thử áp lực Bọt biển thủy tinh `HD-01` ở 5.200m) và xuất **Model Card JSON** đính kèm vào phụ lục báo cáo.
2. **Soạn Chính sách 1 trang (*One-Page AI Acceptable Use Policy*):** Cô đọng toàn bộ quy tắc của Bước 1–3 thành bảng hướng dẫn 1 trang dành cho thực tập sinh mới để bất kỳ ai cũng đọc hiểu và tuân thủ trong 3 phút đầu tiên nhận việc.
