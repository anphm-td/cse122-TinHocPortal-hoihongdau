---
id: TH-AI01
chapterId: ch1
lessonId: ch1-12
title: "Ứng dụng AI trong Word, Excel, PowerPoint kèm Nhật ký kiểm chứng"
software: "AI Văn phòng (Word · Excel · PowerPoint)"
skillGroup: "ai"
sandboxType: "ai-pii"
status: published
estimatedMinutes: 50
difficulty: "Trung bình – Khá"
relatedLessons: ["ch1-08", "ch1-10", "ch1-12"]
type: practice
oceanLayer: "TẦNG 1 • MẶT TRỜI"
depth: "200m"
---

# Thực hành TH-AI01: Ứng dụng AI trong Word, Excel, PowerPoint kèm Nhật ký kiểm chứng

**Thời lượng:** 50 phút | **Độ sâu nhiệm vụ:** 200m | **Công cụ:** AI Văn phòng (Word · Excel · PowerPoint) | **Bài học liên quan:** Bài 08, Bài 10, Bài 12

---

## Bối cảnh nhiệm vụ đại dương

Tại trạm chốt cuối cùng ở độ sâu **200m** khép lại **Tầng Mặt Trời**, bạn là Trợ lý Điều phối số của **Trung tâm Khảo sát Đại dương TinHocPortal**. Sáng thứ Hai, Trưởng ban điều hành giao bạn hoàn thành gấp **3 phần công cụ tách bạch** có sự hỗ trợ của trợ lái AI — nhưng phải tuân thủ nghiêm ngặt kỷ luật **bước 1 bắt buộc ẩn danh PII** và kiểm chứng của hoa tiêu con người:
1. **Phần A — Excel + Ẩn danh PII:** Ẩn danh triệt để dữ liệu cá nhân (`Ho_Ten`, `CCCD`, `So_DT`) trước khi hỏi AI, gỡ lỗi 2 công thức bảng thưởng hiệu suất bị sai logic ngầm và kiểm thử bằng 5 dòng dữ liệu biên trên Excel thật.
2. **Phần B — Word MoM:** Chuyển 10 dòng ghi chép cuộc họp điều phối hỗn độn thành **Biên bản họp (*Minutes of Meeting*)** kèm bảng **Action Items** 4 cột chuẩn, phát hiện và loại bỏ mọi mốc thời gian AI tự suy đoán ngoài ghi chú.
3. **Phần C — PowerPoint Action Titles:** Chuyển báo cáo tóm tắt Quý 1 kèm bảng số liệu gốc thành dàn ý **6 trang Slide theo chuẩn Action Title (quy tắc 1-6-6)** và lập **Nhật ký kiểm chứng (*Human Verification Log*)** đối chiếu từng con số.

---

## Mục tiêu thực hành

1. Thực hành thành thạo **PII Redaction** (ẩn danh CCCD, SĐT, họ tên thật) và viết câu lệnh chuẩn **CGSE** (*Context – Goal – Source – Expectations*) cho cả 3 tình huống công sở.
2. Kiểm thử và gỡ lỗi công thức Excel do AI tạo ra bằng dữ liệu biên thực tế trên bảng tính thay vì sao chép mù quáng.
3. Rút trích chính xác **Minutes of Meeting & Action Items** trong Word mà không để lọt thông tin ảo giác (*Hallucination*).
4. Thiết kế dàn ý **6 slide chuẩn Action Title** và hoàn thiện **Nhật ký kiểm chứng Human-in-the-Loop** minh bạch, có trách nhiệm nghề nghiệp.

---

## Dữ liệu & Chuẩn bị đầu vào

### Đầu vào Phần A — Excel + Ẩn danh PII (Bảng thưởng có dữ liệu cá nhân cần ẩn danh & 2 công thức lỗi)

| `Ma_NV` *(A)* | `Ho_Ten` *(B)* | `CCCD` *(C)* | `So_DT` *(D)* | `Doanh_So_Tr` *(E)* | `KPI_%` *(F)* | `Thuong_Tr` *(G)* |
| :---: | :--- | :---: | :---: | ---: | ---: | :---: |
| `NV01` | Nguyễn Văn Bình | `079098001234` | `0912345678` | 220 | 105% | *(Công thức)* |
| `NV02` | Trần Thị Lan | `001199004567` | `0987654321` | 150 | 90% | *(Công thức)* |
| `NV03` | Lê Quốc Hưng | `048097008899` | `0905112233` | 200 | 100% | *(Công thức)* |
| `NV04` | Phạm Thu Hà | `079196005544` | `0938998877` | 110 | 95% | *(Công thức)* |
| `NV05` | Đỗ Minh Quang | `031095002211` | `0977445566` | 180 | 85% | *(Công thức)* |

- **Quy tắc thưởng chính thức:** Nếu `Doanh_So_Tr >= 200` VÀ `KPI_% >= 100%` → thưởng **`12`** triệu; nếu `Doanh_So_Tr >= 150` VÀ `KPI_% >= 90%` → thưởng **`6`** triệu; còn lại **`0`** triệu.
- **Hai công thức sai kế thừa cần gỡ lỗi:**
  - *Công thức lỗi 1 (đặt tại `G2` kéo xuống `G6`):* `=IF(AND(E2>200, F2>1), "12", IF(AND(E2>150, F2>0.9), "6", "0"))`
  - *Công thức lỗi 2 (tra mức xếp hạng từ bảng phụ `J2:K4` ở cột `H2` kéo xuống):* `=VLOOKUP(F2, J2:K4, 2, FALSE)` *(với bảng phụ `J2:K4` là mốc liên tục `0% -> Chưa đạt`, `90% -> Đạt`, `100% -> Vượt mức`)*

### Đầu vào Phần B — Word MoM (Ghi chú cuộc họp thô cần rút trích thành Biên bản họp)
```text
Họp giao ban dự án Cổng Dữ liệu Hải dương - Sáng 18/05/2026 (Tham dự: Anh Tuấn - PM, Chị Mai - BA, Minh - Dev, Hà - QA).
- Anh Tuấn chốt dời ngày ra mắt bản thử nghiệm sang 05/06/2026 để đủ thời gian kiểm thử bảo mật.
- Chị Mai báo biểu mẫu nhập dữ liệu trạm còn thiếu mục chọn Vùng biển, chị Mai sẽ cập nhật bản đặc tả trước 17h ngày 20/05.
- Minh nhận xử lý lỗi xuất PDF tiếng Việt trên Chrome và gửi bản vá cho Hà kiểm thử trong ngày 25/05.
- Hà đề xuất làm thêm video hướng dẫn 3 phút nhưng nhóm chưa chốt ai phụ trách và chưa ấn định ngày hoàn thành.
- Chi phí thuê máy chủ lưu trữ dự phòng: anh Tuấn nói sẽ trao đổi thêm với Phòng Kế toán trong tuần này, chưa có con số duyệt cuối cùng.
```

### Đầu vào Phần C — PowerPoint Action Titles (Số liệu nguồn sơ cấp cho dàn ý 6 Slide Quý 1/2026)
- Tổng số phiếu yêu cầu hỗ trợ kỹ thuật trạm Quý 1/2026: **`1,250` phiếu** (tăng **`18%`** so với Quý 4/2025).
- Tỷ lệ giải quyết đúng hạn SLA trong 24 giờ: **`89.6%`** (mục tiêu đề ra là **`90.0%`** — còn thiếu `0.4` điểm phần trăm).
- 3 nhóm sự cố lớn nhất: Quên mật khẩu/MFA (**`48%`** — 600 phiếu), Mất tín hiệu mạng truyền dữ liệu (**`28%`** — 350 phiếu), Lỗi tải báo cáo lên cổng (**`16%`** — 200 phiếu), Khác (**`8%`** — 100 phiếu).
- Thời gian xử lý trung bình giảm từ **`9.4 giờ`** xuống **`6.2 giờ`** nhờ triển khai danh mục câu hỏi thường gặp (*FAQ*).

---

## Hướng dẫn thực hiện từng bước

### Phần A: Excel + Ẩn danh PII (Bước 1 Bắt buộc ẩn danh PII → Bước 2 Gỡ lỗi & Kiểm thử)

> [!CAUTION]
> **Bước 1 BẮT BUỘC — Ẩn danh PII (*PII Redaction*) trước khi gửi bất kỳ prompt nào cho AI:** Tuyệt đối không dán cột `Ho_Ten`, `CCCD`, `So_DT` vào ChatGPT, Gemini hay Copilot công cộng. Trước tiên hãy tạo bản bảng tính hoặc mô tả cấu trúc đã xóa sạch/che mờ 3 cột PII (chỉ giữ `Ma_NV`, `E = Doanh_So_Tr`, `F = KPI_%`, `G = Thuong_Tr`) và lưu bằng chứng vào Nhật ký ẩn danh.

1. **Bước 1 (Ẩn danh PII bắt buộc):** Mở bảng nhân sự mẫu (`TH-AI01_NhanSu_CoPII.csv`), xóa hoặc thay thế hoàn toàn `Ho_Ten`, `CCCD`, `So_DT` bằng mã định danh ẩn danh (`NV01..NV05`) trước khi viết bất kỳ câu lệnh AI nào.
2. **Bước 2 (Gỡ lỗi CGSE & Kiểm thử Excel):** Soạn câu lệnh theo đúng **khung CGSE** yêu cầu AI: (a) chỉ ra đủ các lỗi trong *Công thức lỗi 1* (sai dấu `>` thay vì `>=` làm mất thưởng `NV02` và `NV03`, đặt `"12"` trong ngoặc kép thành chuỗi Text làm `SUM` ra `0`) và *Công thức lỗi 2* (chưa khóa `$J$2:$K$4` và dùng `FALSE` sai cho khoảng liên tục thay vì `TRUE` hoặc `XLOOKUP(..., -1)`); (b) viết lại công thức đúng.
3. Tạo tệp Excel **`TH-AI01_KiemChung_Excel.xlsx`** nhập đủ 5 nhân viên ở trên, chạy công thức đã sửa và kiểm chứng thủ công từng dòng biên:
   - `NV01` (`220`, `105%`) → **`12`**;
   - `NV02` (`150`, `90%` — đúng mốc biên!) → **`6`**;
   - `NV03` (`200`, `100%` — đúng mốc biên!) → **`12`**;
   - `NV04` (`110`, `95%`) → **`0`**;
   - `NV05` (`180`, `85%`) → **`0`**;
   - Tổng quỹ thưởng `=SUM(G2:G6)` phải đúng bằng **`30`** triệu VNĐ (chứng minh kết quả kiểu Số thật!).

### Phần B: Word — Rút trích Biên bản họp (MoM) & Action Items không ảo giác (Bước 3)
1. Viết câu lệnh **CGSE** đưa đoạn ghi chú cuộc họp vào phần `Source`, đặt ràng buộc cứng ở `Expectations`: *"Chỉ trích xuất thông tin có thật trong ghi chú; nếu đầu việc chưa chốt người phụ trách hoặc hạn chót thì bắt buộc ghi rõ 'Chưa xác định', tuyệt đối không tự bịa ngày"*.
2. Mở tệp Word mới **`TH-AI01_HoSo_AI_Va_KiemChung.docx`**, định dạng phần **Mục 1: Biên bản họp (MoM)** bằng `Heading Styles` chuẩn gồm:
   - Quyết định đã thống nhất (dời ngày ra mắt sang `05/06/2026`);
   - Bảng **Action Items** 4 cột (`STT | Đầu việc cụ thể | Người phụ trách | Hạn chót`): đảm bảo 2 đầu việc có đủ người & hạn (`Chị Mai – 17h 20/05`, `Minh – 25/05`) và 2 mục mở (`Video hướng dẫn 3 phút`, `Chi phí máy chủ dự phòng`) được ghi đúng trạng thái **`Chưa xác định`** / **`Trong tuần (chưa chốt số)`**!

### Phần C: PowerPoint — Dựng dàn ý 6 Slide chuẩn *Action Title* và kiểm số liệu (Bước 4)
1. Viết câu lệnh **CGSE** dựa trên số liệu Quý 1/2026 ở Đầu vào Phần C, yêu cầu AI dựng dàn ý đúng **6 slide** gồm: `Số Slide`, `Action Title (câu kết luận <= 12 từ)`, `3–4 ý từ khóa (quy tắc 1-6-6)`, `Gợi ý biểu đồ / Big Number` và `Speaker Notes (2 câu)`.
2. Dán kết quả vào **Mục 2** của tệp Word `TH-AI01_HoSo_AI_Va_KiemChung.docx` (hoặc trình bày trực tiếp thành bộ 6 slide nháp trong PowerPoint nếu chọn Thử thách nâng cao) và **tự tay đối chiếu 100% từng con số**: `1,250 phiếu`, `+18%`, `89.6%` vs mục tiêu `90.0%`, `48% + 28% + 16% + 8% = 100%`, `9.4 giờ → 6.2 giờ`. Xóa toàn bộ các câu mở đầu máy móc sáo rỗng do AI sinh ra.

### Phần tổng hợp: Hoàn thiện Nhật ký kiểm chứng con người (*Human Verification Log*) (Bước 5)
Ở **Mục 3** của tệp `TH-AI01_HoSo_AI_Va_KiemChung.docx`, lập đầy đủ **Bảng Nhật ký kiểm chứng AI** gồm 5 cột:

| Nhiệm vụ | Câu lệnh CGSE & Bước ẩn danh PII đã làm | Công cụ AI sử dụng | Điểm sai / Điểm yếu phát hiện được khi kiểm chứng | Chỉnh sửa cuối cùng của con người |
| :--- | :--- | :--- | :--- | :--- |
| **1. Gỡ lỗi Excel** | Đã xóa cột `Ho_Ten`, `CCCD`, `So_DT` trước khi gửi | *(Ghi tên AI)* | *(Ghi rõ lỗi biên/dấu `;` hay `,`/dạng chữ đã bắt được)* | Đã chạy thử 5 dòng biên trên Excel thật, `SUM = 30` |
| **2. Biên bản họp Word** | Đã đặt luật cấm tự bịa ngày/người phụ trách | *(Ghi tên AI)* | *(Ghi rõ chỗ AI diễn đạt dài hoặc suýt đoán hạn chót)* | Đã đối chiếu ghi chú gốc, khóa trạng thái `Chưa xác định` |
| **3. Dàn ý 6 Slide** | Đã chỉ định Action Title + quy tắc 1-6-6 + nguồn số liệu | *(Ghi tên AI)* | *(Ghi rõ câu sáo rỗng hoặc số liệu làm tròn lệch đã sửa)* | Khớp 100% 7 chỉ số gốc Quý 1/2026 |

---

## Tiêu chí nghiệm thu & Minh chứng hoàn thành

- **Gói nộp bài nén `.zip`:** `CSE122_C1_TH-AI01_MSSV_HoTen.zip` gồm 2 tệp:
  1. `TH-AI01_KiemChung_Excel.xlsx` (chứa bảng 5 nhân viên, công thức đúng đã sửa, bảng kiểm thử mốc biên và `SUM = 30`)
  2. `TH-AI01_HoSo_AI_Va_KiemChung.docx` (chứa đầy đủ 3 câu lệnh CGSE đã ẩn danh PII, Biên bản họp MoM + Action Items, Dàn ý 6 Slide Action Title và Bảng Nhật ký kiểm chứng 5 cột)

| STT | Hạng mục đánh giá nghiệm thu | Yêu cầu kỹ thuật kiểm tra | Điểm tối đa |
| :---: | :--- | :--- | :---: |
| **1** | Ẩn danh PII & Chất lượng câu lệnh CGSE | Không để lọt `Ho_Ten`/`CCCD`/`So_DT` vào prompt; cả 3 prompt thể hiện rõ đủ 4 phần Context – Goal – Source – Expectations | **2.5 điểm** |
| **2** | Nhiệm vụ Excel & Kiểm thử biên | Chỉ đúng đủ lỗi ở 2 công thức gốc; tệp Excel sửa đúng `>=`, trả kiểu Số, khóa `$J$2:$K$4`, kiểm đúng mốc biên `NV02`, `NV03` và `SUM = 30` | **2.5 điểm** |
| **3** | Nhiệm vụ Word (MoM) & Dàn ý Slide *Action Title* | Biên bản họp chuẩn bảng Action Items 4 cột không bịa hạn chót; đủ 6 slide có Action Title sắc gọn, đúng quy tắc 1-6-6 và khớp 100% số liệu nguồn | **2.5 điểm** |
| **4** | Nhật ký kiểm chứng (*Human Verification Log*) | Bảng nhật ký đủ 5 cột, nêu trung thực và cụ thể các lỗi/điểm cần biên tập lại thay vì chép nguyên văn AI | **2.5 điểm** |
| **Tổng** | **Điểm hoàn thành nhiệm vụ TH-AI01** | **Đạt yêu cầu qua trạm từ 8.0/10 điểm** | **10.0 điểm** |

---

## Thử thách lặn sâu hơn (Nâng cao)

1. **Biến dàn ý 6 Slide thành tệp PowerPoint thật:** Dùng *Slide Master* dựng nhanh 6 trang chiếu từ dàn ý đã kiểm chứng, trình bày `89.6%` bằng thẻ **Big Number** và vẽ biểu đồ cột ngang cho 4 nhóm sự cố kèm màu nhấn nổi bật nhóm `48%`.
2. **Thiết kế 1 câu lệnh kiểm thử ngược (*Red-Team Prompt*):** Yêu cầu AI đóng vai *"Trưởng ban điều hành khó tính"* rà soát lại chính Biên bản họp và Dàn ý Slide của bạn để tìm ra 2 câu hỏi chất vấn có thể gặp trong cuộc họp thực tế.
