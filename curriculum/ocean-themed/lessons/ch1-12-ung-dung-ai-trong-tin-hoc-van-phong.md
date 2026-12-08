---
id: ch1-12
chapterId: ch1
order: 12
title: "Ứng dụng AI tạo sinh trong Tin học văn phòng"
shortTitle: "AI trong Tin học văn phòng"
summary: "Làm chủ khung câu lệnh CGSE (Context - Goal - Source - Expectations) để ứng dụng AI hiệu quả trong Word, Excel, PowerPoint và biên bản họp; áp dụng quy trình kiểm chứng Human-in-the-Loop chống ảo giác số liệu và ẩn danh dữ liệu nhạy cảm (PII Redaction)."
status: published
badge: "Bài học"
badgeVariant: info
tags: ["AI Văn phòng", "CGSE Prompting", "Human-in-the-Loop", "An toàn dữ liệu AI"]
videoUrl: ""
videoCaption: "Video • Bài 12: Khung CGSE, Quy trình kiểm chứng Human-in-the-Loop và Ứng dụng AI trong Office"
videoDuration: "15:00"
practiceId: "TH-AI01"
rememberTitle: "Ghi nhớ"
rememberText: "Mọi kết quả từ AI chỉ là bản nháp đầu tiên — viết lệnh theo khung CGSE, luôn ẩn danh dữ liệu cá nhân/nội bộ (PII Redaction) trước khi dán vào AI công cộng, và kiểm chứng 100% công thức, con số, trích dẫn bằng nguồn gốc trước khi phát hành."
readingTime: "15 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 1 • MẶT TRỜI"
depth: "200m"
---

# Bài 12: Ứng dụng AI tạo sinh trong Tin học văn phòng

**Thời gian đọc:** 15 phút | **Độ sâu trạm học:** 200m | **Công cụ:** Word, Excel, PowerPoint & Trợ lý AI | **Điều kiện hoàn thành:** Đọc tối thiểu 15 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

- **Cách học hiệu quả:** Trí tuệ nhân tạo tạo sinh (*Generative AI*) như ChatGPT, Microsoft Copilot hay Google Gemini đã trở thành công cụ thường trực tại công sở hiện đại. Nhưng sự khác biệt giữa người dùng AI hiệu quả và người bị AI "dẫn sai" không nằm ở việc thuộc nhiều câu lệnh bí mật, mà ở **nền tảng Tin học văn phòng vững chắc** và **kỷ luật kiểm chứng kết quả**. Hãy đọc kỹ từng tình huống so sánh giữa câu lệnh mờ nhạt và câu lệnh chuẩn **CGSE**, đồng thời thực hành kiểm tra một công thức Excel và một bản tóm tắt do AI tạo ra.
- **Minh chứng hoàn thành trên TinHocPortal:** Đọc tối thiểu **15 phút**, cuộn đọc tối thiểu **90% trang** và hoàn thành 3 câu hỏi tự kiểm tra cuối bài trước khi thực hiện [Thực hành TH-AI01](../practices/TH-AI01.md).

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:

1. Giải thích đúng bản chất hoạt động của mô hình ngôn ngữ lớn (*LLM*) trong công việc văn phòng và nguyên nhân gốc rễ dẫn tới hiện tượng **ảo giác (*Hallucination*)** về con số, trích dẫn và công thức.
2. Viết câu lệnh công sở chuẩn xác theo **khung 4 phần CGSE** (*Context – Goal – Source – Expectations*), kết hợp kỹ thuật ví dụ mẫu (*Few-Shot*) và tinh chỉnh nhiều vòng (*Iterative Refinement*).
3. Triển khai thành thạo 4 quy trình ứng dụng AI năng suất cao trong **Word** (biên bản họp & *Action Items*), **Excel** (sinh và gỡ lỗi công thức), **PowerPoint** (chuyển báo cáo thành dàn ý *Action Title*) và tổng hợp tài liệu.
4. Thực hiện đầy đủ **quy trình kiểm chứng 5 bước (Human-in-the-Loop)** và lập **Nhật ký kiểm chứng (*Verification Log*)** để chịu trách nhiệm về độ chính xác của sản phẩm cuối cùng.
5. Áp dụng nguyên tắc **ẩn danh dữ liệu nhạy cảm (*PII Redaction*)**, phân biệt công cụ AI công cộng miễn phí với AI bảo vệ dữ liệu doanh nghiệp và giữ chuẩn mực liêm chính học thuật – nghề nghiệp.

---

## Liên tưởng đại dương

Chạm cột mốc **200m** khép lại **Tầng Mặt Trời**, các đoàn khảo sát đại dương ngày nay không chỉ có hoa tiêu con người mà còn trang bị **hệ thống lái tự động hỗ trợ định vị (Autopilot Co-pilot)**. Hệ thống này có thể phác thảo nhanh tuyến hải trình tối ưu trong vài giây, nhưng không vị thuyền trưởng nào giao toàn quyền cầm lái mà nhắm mắt ngủ: khi gặp đá ngầm chưa cập nhật trên hải đồ hay dòng chảy bất thường, cảm biến có thể báo tín hiệu ảo (*False Signal*). Người chỉ huy bắt buộc phải đọc lại hải đồ gốc, đối chiếu đồng hồ đo thực tế và giữ tay trên bánh lái. Trong Tin học văn phòng, **AI tạo sinh** chính là trợ lái tự động ấy — tốc độ vượt trội nhưng chỉ thật sự an toàn và giá trị khi đặt dưới kỷ luật **CGSE**, **ẩn danh dữ liệu** và **kiểm chứng Human-in-the-Loop** của chính bạn.

```mermaid
flowchart LR
    A["1. Phân loại & Ẩn danh dữ liệu (PII Redaction)"] --> B["2. Soạn lệnh chuẩn CGSE (Context-Goal-Source-Expectations)"]
    B --> C["3. Nhận bản nháp từ AI (Draft v1)"]
    C --> D["4. Kiểm chứng Human-in-the-Loop (Số liệu, Công thức, Nguồn gốc)"]
    D --> E["5. Hoàn thiện trong Office & Lưu Nhật ký kiểm chứng"]
```

---

## 12.1. Hiểu đúng bản chất AI tạo sinh và 4 dạng "ảo giác" nguy hiểm nơi công sở

Các trợ lý AI phổ biến hiện nay dựa trên **Mô hình Ngôn ngữ Lớn (*Large Language Model – LLM*)**. Về bản chất, LLM không "tính toán trên bảng tính" như bộ máy Excel và không "tra cứu luật trong kho dữ liệu pháp lý đóng dấu" như một luật sư; nó dự đoán chuỗi từ ngữ có xác suất hợp lý nhất dựa trên ngữ cảnh bạn đưa vào.

Chính cơ chế dự đoán xác suất này tạo ra **4 dạng ảo giác (*Hallucination*) cực kỳ nguy hiểm** nếu bạn tin tưởng mù quáng:

| Dạng ảo giác công sở | Biểu hiện thực tế thường gặp | Hậu quả nếu không kiểm chứng |
| :--- | :--- | :--- |
| **1. Bịa con số & Sai phép tính tổng hợp** | Dán bảng 15 dòng số liệu vào khung chat, AI viết đoạn phân tích rất mượt nhưng cộng tổng sai hoặc tự làm tròn lệch 10% con số kinh phí/doanh thu. | Trình báo cáo sai số liệu trước ban lãnh đạo hoặc hội đồng, mất uy tín nghề nghiệp ngay lập tức. |
| **2. Công thức Excel "trông rất thật" nhưng sai logic ngầm** | AI viết `VLOOKUP` quên khóa `$` ở bảng tra cứu, dùng `FALSE` cho bảng xếp loại theo khoảng điểm liên tục, hoặc trộn cú pháp Excel 365 vào máy đang chạy Excel 2019. | Kéo công thức xuống dưới ra `#N/A` hàng loạt hoặc trả kết quả sai âm thầm không báo lỗi! |
| **3. Bịa điều luật, số văn bản hoặc trích dẫn tài liệu** | Yêu cầu viết công văn trích Nghị định hoặc tài liệu khoa học, AI tự ghép một số hiệu Nghị định hoặc tên bài báo nghe cực kỳ học thuật nhưng không tồn tại. | Vi phạm liêm chính học thuật trong khóa luận, hoặc gây sai sót pháp lý nghiêm trọng trong hợp đồng. |
| **4. Suy diễn thông tin ngoài biên bản họp** | Tóm tắt ghi chú cuộc họp ngắn, AI tự "điền thêm" hạn chót hoặc gán nhầm người phụ trách cho một đầu việc mà cuộc họp chưa chốt. | Gây hiểu lầm trách nhiệm giữa các nhóm khi gửi email biên bản họp. |

> [!IMPORTANT]
> **Nguyên tắc vàng của nhân sự hiện đại:** AI có thể viết bản nháp, nhưng **con người là chủ thể duy nhất chịu trách nhiệm pháp lý và nghề nghiệp** cho mọi tệp Word, bảng tính Excel, trang Slide và email mang tên bạn. Không bao giờ lấy lý do *"AI viết như vậy"* để giải thích cho một sai sót trong công việc.

---

## 12.2. Khung viết câu lệnh công sở chuẩn CGSE

Sự khác biệt lớn nhất giữa một kết quả AI chung chung vô dụng và một bản nháp dùng được ngay nằm ở **chất lượng đầu vào**. Hãy áp dụng **khung 4 thành phần CGSE** (được Microsoft và các chương trình đào tạo AI công sở khuyên dùng rộng rãi):

| Thành phần | Ý nghĩa cốt lõi | Câu hỏi tự kiểm tra trước khi bấm gửi |
| :--- | :--- | :--- |
| **C — Context (Bối cảnh)** | Bạn là ai, đang làm cho đối tượng nào, trong tình huống cụ thể gì? | *Người đọc bản tài liệu này là sinh viên, đối tác hay ban điều hành?* |
| **G — Goal (Mục tiêu)** | Kết quả cụ thể bạn muốn AI thực hiện (phân tích, viết công thức, tóm tắt, chuyển đổi định dạng). | *Mình cần AI làm đúng 1 việc rõ ràng nào?* |
| **S — Source (Nguồn dữ liệu)** | Dữ liệu, dàn ý, cấu trúc cột hoặc quy tắc gốc AI **chỉ được phép bám theo** (đã ẩn danh PII!). | *Đã đưa đủ cấu trúc bảng / văn bản gốc và cấm AI tự bịa thêm ngoài nguồn chưa?* |
| **E — Expectations (Kỳ vọng đầu ra)** | Định dạng trình bày (bảng Markdown, 3 gạch đầu dòng, công thức dùng dấu phẩy), độ dài, giọng điệu và yêu cầu tự chỉ ra điểm còn thiếu. | *Đầu ra có dán thẳng vào Word/Excel/Slide được không?* |

### So sánh trực tiếp: Câu lệnh mơ hồ vs Câu lệnh chuẩn CGSE

- **Câu lệnh yếu (dễ ra rác):** *"Viết giúp tôi công thức Excel tính phụ cấp cho đội khảo sát."* → AI không biết cột nào chứa số ngày thực địa, điều kiện hưởng là gì, dùng Excel phiên bản nào.
- **Câu lệnh chuẩn CGSE:**
  ```text
  [Context]: Tôi đang lập bảng thưởng hiệu suất quý cho 20 kỹ thuật viên quan trắc trên Microsoft Excel 2021.
  [Goal]: Viết 1 công thức đặt tại ô F2 (kéo xuống F21) để tính mức thưởng theo doanh số dịch vụ (cột D) và tỷ lệ hoàn thành KPI (cột E).
  [Source]: Quy tắc thưởng: nếu Doanh số >= 200.000.000 VÀ KPI >= 100% thì thưởng 5.000.000; nếu Doanh số >= 120.000.000 VÀ KPI >= 90% thì thưởng 2.500.000; còn lại 0. Cột D là số tiền VNĐ, cột E là số thập phân định dạng % (ví dụ 0.95 là 95%).
  [Expectations]: Trả về đúng 1 công thức Excel kiểu Số (không đặt số tiền trong dấu ngoặc kép để hàm SUM cộng được), giải thích ngắn từng nhánh và liệt kê 2 bộ dữ liệu biên (ví dụ KPI = 90% đúng mốc) để tôi tự kiểm thử.
  ```

**Hai kỹ thuật nâng cao đi kèm CGSE:**
1. **Few-Shot Prompting (Cho 1–2 ví dụ mẫu):** Khi cần AI định dạng 50 dòng ghi chú theo một mẫu cố định, hãy đưa sẵn 1 ví dụ `Đầu vào → Đầu ra mong muốn` ngay trong phần *Expectations*. Độ chuẩn xác định dạng tăng vọt ngay lập tức.
2. **Iterative Refinement (Tinh chỉnh theo vòng):** Đừng kỳ vọng lần hỏi đầu tiên đã hoàn hảo. Hãy coi phiên chat là cuộc trao đổi công việc: Vòng 1 dựng khung → Vòng 2 phản hồi *"Rút gọn cột 3 xuống dưới 12 từ, bỏ câu sáo rỗng, giữ nguyên số liệu gốc"* → Vòng 3 yêu cầu AI tự rà soát điểm mâu thuẫn.

---

## 12.3. Bốn quy trình ứng dụng AI thực chiến trong bộ Office

### 12.3.1. Trong Word: Rút trích Biên bản họp (*Minutes of Meeting*) và *Action Items*

Sau một cuộc họp điều phối dự án kéo dài 45 phút với những dòng ghi chép rời rạc (hoặc bản chép lời *Transcript* từ Microsoft Teams/Zoom), dùng AI theo khung CGSE để chuẩn hóa ngay thành biên bản họp hành động:
- Yêu cầu AI tách đúng 3 phần: **(1) Các quyết định đã thống nhất**, **(2) Bảng Action Items gồm 4 cột: STT | Đầu việc cụ thể | Người phụ trách | Hạn chót**, **(3) Các vấn đề còn mở chưa chốt (ghi rõ "Chưa xác định" nếu ghi chú không nhắc tới — tuyệt đối không tự đoán!)**.
- Dán bảng kết quả vào Word, chuyển đổi định dạng theo bộ *Styles* chuẩn và rà soát từng người phụ trách cùng hạn chót trước khi gửi toàn nhóm.

### 12.3.2. Trong Excel: Sinh công thức, Giải thích và Gỡ lỗi công thức kế thừa

Đây là một trong những ứng dụng tiết kiệm thời gian lớn nhất cho nhân sự mới khi phải tiếp quản tệp Excel chằng chịt công thức lồng nhau từ người đi trước:
- **Giải thích công thức khó (*Explain this formula*):** Dán công thức dài (không kèm dữ liệu mật) và hỏi *"Giải thích từng lớp từ trong ra ngoài của công thức này bằng tiếng Việt dễ hiểu, kèm ví dụ 1 dòng dữ liệu minh họa"*.
- **Gỡ lỗi công thức (*Debug Formula*):** Nêu rõ **công thức hiện tại**, **giá trị mẫu tại các ô đầu vào**, **kết quả Excel đang trả về (ví dụ `#N/A`, `#VALUE!`, `#SPILL!` hoặc ra sai số)** và **kết quả đúng mong đợi**.
- **Nhắc lại nguyên tắc sống còn:** Không bao giờ dùng AI để cộng tổng tay thay cho công thức Excel! Hãy để AI **viết công thức**, còn **bộ máy tính toán của Excel** mới là nơi thực thi phép tính trên dữ liệu thật.

### 12.3.3. Trong PowerPoint: Chuyển báo cáo dài thành dàn ý Slide chuẩn *Action Title*

Thay vì sao chép nguyên đoạn văn Word lên Slide, hãy tận dụng cấu trúc **Heading Styles** của báo cáo Word để AI hỗ trợ dựng khung Slide theo nguyên lý Kim tự tháp **SCQA** và **Action Title** (tiêu đề slide là một câu kết luận ngắn chứa thông điệp chính, không phải tiêu đề chung chung kiểu *"Kết quả khảo sát"*):
- Giao cho AI dàn ý và bảng số liệu tóm tắt đã ẩn danh → yêu cầu thiết kế cấu trúc 6–8 slide gồm: **Action Title (tối đa 12 từ)**, **Tối đa 3–4 gạch đầu dòng từ khóa (quy tắc 1-6-6)**, **Gợi ý trực quan hóa (Big Number / Column Chart / Process Diagram)** và **Speaker Notes 2–3 câu cho diễn giả**.
- Sau đó tự tay đối chiếu **100% từng con số phần trăm và đơn vị đo** trên bản dàn ý với bảng Excel gốc trước khi dàn trang bằng *Slide Master*.

### 12.3.4. Soạn thảo và chuẩn hóa văn bản/bảng so sánh

Khi cần so sánh 3 phương án mua sắm thiết bị hoặc viết lại đoạn mô tả kỹ thuật quá dài thành bảng tiêu chí rõ ràng, hãy yêu cầu AI chuyển văn bản thành bảng so sánh có tiêu chí đánh giá đồng nhất, sau đó tự kiểm tra lại từng ô thông số từ báo giá gốc của nhà cung cấp.

---

## 12.4. Quy trình kiểm chứng 5 bước (Human-in-the-Loop) và Nhật ký kiểm chứng

Để biến việc dùng AI từ "rủi ro tiềm ẩn" thành "năng lực chuyên nghiệp có thể kiểm chứng", mọi sản phẩm công sở có sự hỗ trợ của AI phải đi qua **Cổng kiểm duyệt 5 bước**:

1. **Bước 1 — Kiểm tra nguồn & Số liệu (*Fact & Number Audit*):** Đối chiếu 100% con số, phần trăm, ngày tháng và tên riêng trong bản nháp AI với tài liệu gốc (*Primary Source*). Phát hiện và gạch bỏ mọi con số không xuất hiện trong nguồn.
2. **Bước 2 — Kiểm thử thực thi (*Execution & Edge-Case Test*):** Với công thức Excel hoặc cấu trúc bảng, chạy thử trực tiếp trong Excel trên ít nhất **3 bộ test**: trường hợp chuẩn, trường hợp đúng mốc biên (ví dụ đúng `= 8.0`, đúng `= 0`), và trường hợp ngoại lệ/rỗng.
3. **Bước 3 — Kiểm tra tính nhất quán & Ngữ cảnh nội bộ (*Consistency Check*):** Kiểm tra thuật ngữ, đơn vị tiền tệ (`VNĐ` hay `triệu đồng`), xưng hô và quy định riêng của đơn vị.
4. **Bước 4 — Loại bỏ dấu vết máy móc (*Human Polish*):** Xóa các câu mở đầu sáo rỗng đặc trưng của AI (*"Trong bối cảnh chuyển đổi số mạnh mẽ hiện nay..."*), chỉnh văn phong tự nhiên, súc tích và đi thẳng vào vấn đề.
5. **Bước 5 — Ghi nhận Nhật ký kiểm chứng (*Verification Log*):** Trong các bài tập học thuật hoặc dự án nhóm minh bạch, lưu lại bảng nhật ký ngắn gồm: *Công cụ AI sử dụng | Nhiệm vụ hỗ trợ | Lỗi/Điểm AI làm chưa chuẩn đã phát hiện | Hành động chỉnh sửa của con người*.

---

## 12.5. An toàn dữ liệu, Ẩn danh PII và Đạo đức sử dụng AI

Một sự cố rò rỉ dữ liệu công sở phổ biến nhất hiện nay đến từ việc nhân viên sao chép nguyên bảng lương, danh sách thành viên có số điện thoại/CCCD, hoặc hợp đồng chưa công bố dán thẳng vào tài khoản AI miễn phí công cộng.

### 12.5.1. Quy tắc Đèn giao thông khi đưa dữ liệu vào AI công cộng

| Mức độ dữ liệu | Ví dụ cụ thể nơi công sở | Có được dán lên AI miễn phí công cộng? | Cách xử lý an toàn bắt buộc |
| :--- | :--- | :--- | :--- |
| **Xanh — Công khai (*Public*)** | Cấu trúc cột trống, câu hỏi kỹ thuật Excel chung, văn bản pháp luật công khai, dữ liệu giả lập học tập. | **Được phép.** | Vẫn cần kiểm chứng kết quả đầu ra. |
| **Vàng — Nội bộ (*Internal*)** | Bản nháp quy trình làm việc, ghi chú cuộc họp nội bộ không chứa định danh cá nhân hay số tài chính mật. | **Chỉ sau khi ẩn danh.** | Thay tên phòng ban, tên trạm/dự án và con số thực tế bằng ký hiệu giả định (`Trạm A`, `X triệu`). |
| **Đỏ — Mật & Dữ liệu cá nhân (*Confidential / PII*)** | Họ tên kèm CCCD, SĐT, email cá nhân, bảng lương, thông tin sức khỏe, mã nguồn mật, mật khẩu, giá vốn hợp đồng. | **TUYỆT ĐỐI CẤM.** | Thực hiện **PII Redaction / Data Masking** (xóa hoặc thay bằng mã giả `NV_001`) hoặc chỉ xử lý bằng công cụ **AI doanh nghiệp có cam kết Zero Data Retention** do tổ chức cấp phép. |

> [!CAUTION]
> **Phân biệt AI cá nhân miễn phí và AI doanh nghiệp:** Trên các gói AI miễn phí cá nhân, nội dung bạn nhập vào mặc định có thể được lưu trữ và sử dụng để huấn luyện phiên bản mô hình tiếp theo (trừ khi tắt tùy chọn lưu lịch sử/huấn luyện, nhưng vẫn không đáp ứng tiêu chuẩn bảo mật doanh nghiệp). Trong khi đó, các gói **Enterprise Data Protection** (như Copilot for Microsoft 365, ChatGPT Enterprise, Gemini for Workspace bản doanh nghiệp) có cam kết hợp đồng **không dùng dữ liệu của tổ chức để huấn luyện mô hình chung** (*Zero Data Retention* / cách ly tenant). Khi đi làm, hãy luôn hỏi rõ chính sách AI của tổ chức trước khi nạp bất kỳ tài liệu nội bộ nào!

### 12.5.2. Liêm chính học thuật và Đạo đức nghề nghiệp

- **Trong học tập đại học:** Sử dụng AI để giải thích khái niệm khó, gỡ lỗi công thức, gợi ý dàn ý hoặc tự kiểm tra bài làm là cách học chủ động thông minh. Ngược lại, sao chép nguyên văn bài làm do AI tạo ra mà không hiểu, không kiểm chứng và nộp như sản phẩm tự viết là vi phạm liêm chính học thuật và làm triệt tiêu năng lực thực tế của chính bạn khi bước vào phỏng vấn tuyển dụng.
- **Minh bạch và tôn trọng bản quyền:** Khi sử dụng hình ảnh, số liệu hoặc đoạn tổng hợp có hỗ trợ AI cho báo cáo chính thức, luôn kiểm tra nguồn trích dẫn gốc và tuân thủ quy định công khai mức độ sử dụng AI của giảng viên hoặc cơ quan.

---

## Tóm tắt nhanh tại trạm lặn

- **Tư duy đúng về AI:** AI là trợ lái tạo bản nháp nhanh, không phải bộ máy tính toán hay nguồn chân lý tuyệt đối; luôn cảnh giác với **4 dạng ảo giác** (sai số liệu, công thức sai logic ngầm, bịa trích dẫn, suy diễn ngoài nguồn).
- **Khung câu lệnh CGSE:** Cung cấp đủ **Context (Bối cảnh) – Goal (Mục tiêu) – Source (Nguồn dữ liệu đã ẩn danh) – Expectations (Kỳ vọng định dạng)** kết hợp ví dụ mẫu (*Few-Shot*) và tinh chỉnh nhiều vòng.
- **Ứng dụng đúng trọng tâm Office:** Dùng AI để rút trích *Action Items* trong Word, sinh/gỡ lỗi công thức trong Excel (nhưng luôn để Excel tính thật!), và dựng dàn ý *Action Title* trong PowerPoint.
- **Kiểm chứng & Bảo mật bắt buộc:** Thực hiện đầy đủ **5 bước Human-in-the-Loop** kèm *Verification Log*, và tuân thủ tuyệt đối nguyên tắc **PII Redaction** — không bao giờ dán dữ liệu cá nhân, bảng lương hay bí mật kinh doanh lên công cụ AI miễn phí công cộng.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Bạn cần phân tích dữ liệu của 300 thành viên/khách hàng (gồm cột `Ho_Ten`, `So_Dien_Thoai`, `CCCD`, `Dia_Chi`, `Nhom_Dich_Vu`, `Kinh_Phi`) và muốn nhờ một công cụ AI công cộng viết công thức Excel tính tổng kinh phí theo nhóm dịch vụ. Cách thao tác nào vừa an toàn dữ liệu vừa cho kết quả chính xác nhất?
- A. Tải nguyên tệp Excel chứa đầy đủ thông tin 300 người lên AI và yêu cầu AI tự cộng tổng giúp.
- B. Chỉ gửi mô tả cấu trúc tên cột (`Nhom_Dich_Vu` ở cột E, `Kinh_Phi` ở cột F) kèm 2 dòng dữ liệu giả lập (đã bỏ hoàn toàn cột thông tin cá nhân) theo khung CGSE, nhờ AI viết công thức `SUMIFS` rồi tự chạy và đối chiếu lại trong Excel.
- C. Chụp ảnh màn hình bảng danh sách có cả SĐT và CCCD rồi gửi vào khung chat AI.
- D. Gõ câu lệnh ngắn: *"Tính kinh phí giúp tôi"* mà không cần nêu cấu trúc cột.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B.**

- Phương án B tuân thủ đồng thời hai nguyên tắc cốt lõi: **An toàn dữ liệu (PII Redaction)** khi không để lộ bất kỳ thông tin cá nhân nào lên AI công cộng, và **Tính chính xác** khi để AI viết công thức theo đúng cấu trúc cột rồi thực thi và kiểm chứng trực tiếp bằng bộ máy tính toán của Excel.
</details>

### Câu 2: Trong khung viết câu lệnh công sở **CGSE**, thành phần **`S` (Source)** đóng vai trò quan trọng nhất trong việc gì?
- A. Quy định màu sắc và phông chữ của giao diện AI.
- B. Cung cấp tài liệu, dữ liệu gốc hoặc quy tắc nghiệp vụ mà AI bắt buộc phải bám sát, giúp khoanh vùng ngữ cảnh và giảm mạnh nguy cơ AI tự bịa thông tin (*Hallucination*).
- C. Đặt mật khẩu cho tài khoản AI.
- D. Chọn tốc độ trả lời nhanh hay chậm.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B.**

- Khi có phần **Source (Nguồn)** rõ ràng (kèm ràng buộc *"chỉ dựa trên dữ liệu nguồn, nếu thiếu hãy ghi Chưa xác định"*), mô hình AI bị neo chặt vào dữ kiện thật thay vì tự suy đoán theo xác suất ngôn ngữ.
</details>

### Câu 3: Sau khi dùng AI để chuyển một báo cáo dự án Word thành dàn ý 6 slide PowerPoint theo chuẩn *Action Title*, bước kiểm chứng nào sau đây là **bắt buộc** trước khi bạn thiết kế slide và đem đi trình bày?
- A. Chỉ cần đọc lướt xem câu chữ có hay và trôi chảy hay không là đủ.
- B. Giữ nguyên toàn bộ đoạn văn AI viết, chỉ đổi màu nền slide cho đẹp.
- C. Đối chiếu 100% mọi con số, tỷ lệ %, mốc thời gian và kết luận trên bản dàn ý với bảng dữ liệu gốc trong Word/Excel, cắt bỏ chữ thừa theo quy tắc 1-6-6 và ghi nhận các điểm đã sửa vào Nhật ký kiểm chứng.
- D. Nhờ chính AI tự xác nhận *"Bạn có chắc số liệu trên đúng không?"* rồi tin ngay câu trả lời của nó.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C.**

- Hỏi ngược lại AI có chắc đúng không không giải quyết được ảo giác vì AI có thể khẳng định sai rất tự tin. Bước kiểm chứng bắt buộc trong quy trình **Human-in-the-Loop** là đối chiếu trực tiếp với nguồn sơ cấp (*Primary Source*) trước khi phát hành.
</details>
