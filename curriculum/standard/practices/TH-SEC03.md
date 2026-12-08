---
id: TH-SEC03
course: CSE122
chapterId: ch4
lessonId: ch4-06
chapter_title: "An toàn & Bảo mật"
title: "Phân loại dữ liệu doanh nghiệp, Ẩn danh PII trước khi dùng AI và Kiểm tra an toàn Shadow AI / Macro"
duration: "45 phút"
difficulty: "Trung bình – Phân tích chuyên sâu"
related_lessons: ["ch4-05", "ch4-06"]
type: "bai-thuc-hanh"
---

# Thực hành TH-SEC03: Phân loại dữ liệu doanh nghiệp, Ẩn danh PII trước khi dùng AI và Kiểm tra an toàn Shadow AI / Macro

**Chương 4 • An toàn & Bảo mật** | **Thời lượng:** 45 phút | **Công cụ:** Bảng tính (Excel / Google Sheets), Trình soạn thảo Markdown/Word, Khung phân loại dữ liệu 4 cấp & Nghị định 13/2023/NĐ-CP | **Bài học liên quan:** `ch4-05`, `ch4-06`

---

## Bối cảnh thực hành

Bạn là **Thực tập sinh Kiểm soát An toàn Dữ liệu** tại một công ty dịch vụ tài chính – công nghệ quy mô 200 nhân sự. Trong đợt rà soát quý II, Ban Giám đốc phát hiện nhiều phòng ban đang chia sẻ tài liệu không đồng nhất và tự ý dán bảng tính chứa thông tin khách hàng/nhân sự lên các công cụ AI miễn phí bên ngoài, đồng thời có nhân sự nhận được tệp báo cáo đuôi `.xlsm` từ nguồn lạ.

Trong 45 phút thực hành, bạn cần hoàn thiện **Hồ sơ Kiểm toán An toàn Dữ liệu AI** gồm 3 nhiệm vụ trọng tâm:
1. **Phân loại 10 tài liệu doanh nghiệp** vào đúng **4 cấp độ nhạy cảm** (`Public`, `Internal`, `Confidential`, `Restricted / PII`) kèm căn cứ pháp lý theo **Nghị định 13/2023/NĐ-CP** và quy tắc được phép/cấm đưa vào AI.
2. **Thực hành Ẩn danh & Che mờ PII (`Data Masking / Redaction`)** trên một tập dữ liệu nhân sự – khách hàng giả lập trước khi viết prompt **CGSE** nhờ AI phân tích xu hướng, kèm Nhật ký che mờ (`Redaction Log`).
3. **Xây dựng Bộ Checklist Phòng vệ Shadow AI, Prompt Injection, Macro `.xlsm` & Kiểm toán Thiên kiến / OOD** áp dụng thực tế cho nhân sự công sở mới đi làm.

---

## Mục tiêu thực hành

Sau khi hoàn thành bài thực hành này, sinh viên có thể:
1. Phân loại chính xác **10 loại tài liệu công sở điển hình** vào 4 cấp độ bảo mật và xác định đúng nhóm dữ liệu cá nhân cơ bản / nhạy cảm theo **Nghị định 13/2023/NĐ-CP**.
2. Áp dụng thành thạo 3 kỹ thuật **Redaction (che mờ)**, **Pseudonymization (giả danh)** và **Generalization (khái quát hóa)** để loại bỏ hoàn toàn PII trước khi dùng AI phân tích dữ liệu bảng tính.
3. Xây dựng được quy trình kiểm tra thực tiễn chống **Shadow AI**, **Prompt Injection gián tiếp** và mã độc **Macro `.xlsm`** (`Mark of the Web`).
4. Vận dụng nguyên tắc kiểm toán **Ma trận nhầm lẫn (`FP/FPR`)** và **chốt an toàn Out-of-Distribution (`Human-in-the-Loop`)** cho hệ thống AI doanh nghiệp.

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
*(Lưu ý: Toàn bộ thông tin dưới đây là dữ liệu giả lập phục vụ học tập, không phải dữ liệu thật của cá nhân nào).*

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
    B2 --> B3["Bước 3 (15 phút): Checklist Shadow AI,\nPrompt Injection, .xlsm & OOD Audit"]
```

### Bước 1: Phân loại 10 tài liệu doanh nghiệp vào 4 cấp độ bảo mật (15 phút)

1. Lập **Bảng Ma trận Phân loại 10 tài liệu (`TL-01` đến `TL-10`)** gồm 5 cột:
   - `Mã tài liệu`
   - `Cấp độ bảo mật` (`Public` / `Internal` / `Confidential` / `Restricted - PII`)
   - `Nhóm dữ liệu theo Nghị định 13/2023/NĐ-CP` (Ghi rõ: Không chứa PII / Dữ liệu cá nhân cơ bản / **Dữ liệu cá nhân nhạy cảm** — đặc biệt chú ý hồ sơ sức khỏe, tài khoản ngân hàng, giao dịch tài chính)
   - `Quy định đưa vào Consumer Free AI vs Enterprise AI` (`Được phép` / `Chỉ Enterprise AI được phê duyệt` / `Cấm tuyệt đối nguyên bản`)
   - `Giải thích ngắn gọn căn cứ kỹ thuật & rủi ro nếu rò rỉ`
2. Trả lời thêm **1 tình huống pháp lý ngắn (4–5 dòng):** Nếu công ty muốn gửi danh sách `TL-10` cho một đối tác phân tích dữ liệu bên ngoài để chạy chiến dịch quảng cáo, việc để sẵn ô đánh dấu chọn (*pre-ticked checkbox*) *"Tôi đồng ý chia sẻ dữ liệu"* trên biểu mẫu đăng ký có hợp lệ theo **Nghị định 13/2023/NĐ-CP** không? Vì sao?

---

### Bước 2: Ẩn danh & Che mờ PII trước khi Prompt AI phân tích (15 phút)

Mục tiêu nghiệp vụ: Bạn cần nhờ một công cụ AI (phiên bản tiêu dùng) gợi ý công thức Excel và nhận xét xem **phòng ban nào đang có số giờ làm thêm (`GioLamThem`) cao bất thường so với mặt bằng chung và mối tương quan giữa mức lương với giờ làm thêm**.

1. **Tạo Bảng Nhật ký Che mờ (`PII Redaction Log`)** cho toàn bộ 10 cột của tập dữ liệu CSV đầu vào:
   - Cột nào **Xóa bỏ hoàn toàn (`Suppress / Redact`)**? (Ví dụ: `CCCD`, `SDT`, `Email`, `SoTaiKhoan`, `GhiChuSucKhoe`).
   - Cột nào **Giả danh (`Tokenize / Pseudonymize`)**? (Ví dụ: `HoTen` -> `NV_001`..`NV_008`, lưu bảng ánh xạ ngoại tuyến).
   - Cột nào **Khái quát hóa (`Generalize`)**? (Ví dụ: `NgaySinh` -> `NhomTuoi` như `25-29`, `30-34`; `LuongVND` -> làm tròn/chuyển sang `HeSoLuong` tương đối so với mức chuẩn hoặc giữ ở dạng ẩn định danh kèm ghi chú rõ ràng).
   - Cột nào **Giữ nguyên** vì cần trực tiếp cho phân tích (`PhongBan`, `GioLamThem`)?
2. **Xuất bảng dữ liệu đã ẩn danh 100% (`Sanitized Dataset`)** gồm đủ 8 dòng (`NV_001` đến `NV_008`) sạch tuyệt đối mọi thông tin định danh cá nhân và bệnh lý.
3. **Soạn 01 Prompt chuẩn CGSE** sử dụng bảng dữ liệu đã ẩn danh (hoặc chỉ gửi Schema + 3 dòng mẫu) để yêu cầu AI viết công thức Excel (`AVERAGEIFS`, `COUNTIFS`, `XLOOKUP` hoặc `Conditional Formatting`) giúp tự động cảnh báo các nhân sự làm thêm `> 20 giờ/tháng` ngay trên tệp thật lưu ngoại tuyến.

> [!CAUTION]
> **Kiểm tra chéo độ sạch PII:** Trước khi hoàn tất Bước 2, rà soát lại toàn bộ bảng đã ẩn danh và nội dung Prompt để chắc chắn không còn sót bất kỳ họ tên thật, số CCCD, số điện thoại, email cá nhân, số tài khoản ngân hàng hay ghi chú bệnh lý nào (như tiểu đường, cao huyết áp, thoát vị đĩa đệm).

---

### Bước 3: Xây dựng Checklist Phòng vệ Shadow AI, Prompt Injection, Macro `.xlsm` & Kiểm toán OOD (15 phút)

Thiết kế **Bảng Checklist An toàn AI & Văn phòng (12 tiêu chí hành động)** chia làm 4 nhóm rõ ràng, mỗi tiêu chí phải có **Dấu hiệu rủi ro**, **Hành động chuẩn của nhân sự** và **Cơ chế kỹ thuật bảo vệ**:

1. **Nhóm A — Chống Shadow AI & Chọn đúng môi trường AI (3 tiêu chí):**
   - Kiểm tra danh sách công cụ AI đã được IT phê duyệt và cam kết **Enterprise Data Protection (`Zero Data Retention`)**.
   - Kiểm soát quyền truy cập của tiện ích mở rộng trình duyệt (*Browser Extensions*) không rõ nguồn gốc.
   - Quy tắc tuyệt đối không nhập mã nguồn nội bộ, khóa `API Key` hay dữ liệu Cấp 3–4 lên chatbot cá nhân miễn phí.
2. **Nhóm B — Phòng chống Prompt Injection trực tiếp & gián tiếp (3 tiêu chí):**
   - Tách biệt dữ liệu bên ngoài (CV, email, PDF tải về) khỏi quyền thực thi hành động tự động.
   - Kiểm tra văn bản ẩn (chữ màu trắng, cỡ chữ siêu nhỏ, metadata lạ) trong hồ sơ đầu vào trước khi nạp vào hệ thống sàng lọc AI.
   - Không cấp quyền cho trợ lý AI tự động gửi email, xóa tệp hay duyệt thanh toán khi chưa có bước xác nhận từ con người.
3. **Nhóm C — Xử lý an toàn tệp Macro `.xlsm` & Văn phòng (3 tiêu chí):**
   - Nhận diện đuôi tệp thực thi `.xlsm`, `.docm`, `.xls` khác với `.xlsx`, `.docx` sạch.
   - Tuyệt đối không bấm **`Enable Content / Enable Macros`** khi thanh cảnh báo `Mark of the Web (MOTW)` xuất hiện trên tệp từ email/Internet.
   - Quy trình xác minh qua kênh độc lập và ưu tiên dùng Power Query / công thức Excel chuẩn trên `.xlsx`.
4. **Nhóm D — Kiểm toán Thiên kiến Dữ liệu AI & Chốt an toàn OOD (3 tiêu chí — kết nối Phòng Lab Dữ liệu & AI):**
   - Kiểm tra **Điểm mù lấy mẫu (`Sampling Blind Spot`)** trong tập dữ liệu huấn luyện trước khi tin tưởng con số `Accuracy` gộp.
   - Đọc **Ma trận nhầm lẫn (`TP/FP/TN/FN`)** và kiểm soát tỷ lệ báo động giả **`FPR`** riêng theo từng phân nhóm dữ liệu.
   - Thiết lập **2 chốt chặn *Human-in-the-Loop*** (chốt miền kiểm định **OOD** + chốt **biên bất định** chuyển trạng thái `review_required`) và lập **Model Card** minh bạch giới hạn sử dụng.

---

## Tiêu chí đánh giá & Minh chứng hoàn thành

Nộp **01 tệp báo cáo hoàn chỉnh** đặt tên `CSE122_TH-SEC03_<MSSV>_<HoTenKhongDau>.pdf` (hoặc `.md` xuất `.pdf`). Thang điểm đánh giá **10.0 điểm**:

| Hạng mục đánh giá | Yêu cầu minh chứng cụ thể trong báo cáo | Điểm tối đa |
| :--- | :--- | :---: |
| **1. Phân loại 10 tài liệu doanh nghiệp & Nghị định 13 (Bước 1)** | Phân loại đúng tối thiểu 9/10 tài liệu vào 4 cấp (`Public`, `Internal`, `Confidential`, `Restricted/PII`); chỉ đúng dữ liệu cá nhân nhạy cảm (`TL-03`, `TL-06`, `TL-10`) và giải thích đúng nguyên tắc không mặc định đồng ý (*pre-ticked checkbox*) theo Nghị định 13/2023/NĐ-CP. | **3.5 điểm** |
| **2. Ẩn danh PII, Redaction Log & Prompt CGSE (Bước 2)** | Có bảng `Redaction Log` đầy đủ cho 10 cột; bảng dữ liệu sau ẩn danh sạch 100% PII và ghi chú bệnh lý; Prompt CGSE rõ ràng lấy công thức về chạy ngoại tuyến. | **3.5 điểm** |
| **3. Checklist Shadow AI, Prompt Injection, Macro `.xlsm` & OOD (Bước 3)** | Đủ 12 tiêu chí across 4 nhóm (Shadow AI/Zero Data Retention, Indirect Prompt Injection, Macro `.xlsm`/MOTW, AI Bias/FPR/OOD Human-in-the-Loop) có tính hành động cụ thể, dễ áp dụng tại công sở. | **3.0 điểm** |
| **TỔNG CỘNG** | **Hoàn thành Hồ sơ Kiểm toán An toàn Dữ liệu AI Doanh nghiệp** | **10.0 điểm** |

---

## Thử thách nâng cao

1. **Thực nghiệm kiểm toán trên Phòng Lab Dữ liệu & AI của Chương 4:** Mở tab *Phòng Lab Dữ liệu & AI* trong cổng học tập, chạy thử 4 giai đoạn từ gán nhãn 12 mẫu vùng chuẩn đến kiểm thử áp lực biên OOD và xuất bản **Model Card JSON** đính kèm vào phụ lục báo cáo của bạn.
2. **Thiết kế Chính sách 1 trang (*One-Page AI Acceptable Use Policy*):** Tóm gọn toàn bộ nội dung Bước 1–3 thành một bảng quy định 1 trang ngắn gọn mà bất kỳ thực tập sinh mới nào cũng có thể đọc hiểu trong 3 phút trong ngày đầu nhận việc.
