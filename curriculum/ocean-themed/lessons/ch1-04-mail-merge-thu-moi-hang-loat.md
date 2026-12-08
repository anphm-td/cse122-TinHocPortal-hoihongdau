---
id: ch1-04
chapterId: ch1
order: 4
title: "Mail Merge thư mời hàng loạt"
shortTitle: "Mail Merge"
summary: "Nắm vững nguyên lý 3 thành phần của Mail Merge, 5 nguyên tắc chuẩn hóa bảng nguồn Excel, quy trình 6 bước trên thẻ Mailings (Preview Results, If...Then...Else) và công tắc định dạng Alt+F9."
status: published
badge: "Bài học"
badgeVariant: info
tags: ["Word", "Mail Merge", "Preview Results", "Formatting Switches"]
videoUrl: ""
videoCaption: "Video • Bài 04: Tự động hóa trộn thư mời và giấy chứng nhận với Mail Merge"
videoDuration: "12:00"
practiceId: "TH-W04"
rememberTitle: "Ghi nhớ"
rememberText: "Dòng 1 Excel bắt buộc là tên cột không gộp ô; luôn kiểm tra từng bản ghi bằng Preview Results trước khi Finish & Merge và dùng Alt+F9 kèm công tắc \\@ \"dd/MM/yyyy\" hoặc \\# \"#,##0\" để chuẩn hóa ngày tháng và tiền tệ."
readingTime: "12 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 1 • MẶT TRỜI"
depth: "90m"
---

# Bài 04: Mail Merge thư mời hàng loạt

 **Thời gian đọc:** 12 phút | **Độ sâu trạm học:** 90m | **Công cụ:** Word | **Điều kiện hoàn thành:** Đọc tối thiểu 12 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

- **Cách học hiệu quả:** Bài học này kết nối sức mạnh giữa bảng tính **Excel** (lưu danh sách người nhận) và **Word** (thiết kế phôi thư mời / giấy chứng nhận). Hãy chuẩn bị thử một bảng Excel nhỏ gồm 3 dòng dữ liệu và thực hành tuần tự các nút trên thẻ **Mailings** của Word.
- **Minh chứng hoàn thành trên TinHocPortal:** Đọc tối thiểu **12 phút**, cuộn đọc đạt **90% trang** và trả lời 3 câu hỏi tự kiểm tra cuối bài trước khi thực hiện [Thực hành TH-W04](../practices/TH-W04.md).

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:

1. Giải thích đúng nguyên lý hoạt động 3 thành phần của kỹ thuật trộn thư (**Mail Merge**) và các kịch bản ứng dụng thực tế tại trường học, doanh nghiệp.
2. Chuẩn hóa bảng dữ liệu nguồn trên **Excel** để tránh 100% lỗi lệch cột, mất tiêu đề trường hoặc hiển thị dòng trống khi kết nối với Word.
3. Thực hiện trọn vẹn quy trình 6 bước trên thẻ **Mailings**: kết nối danh sách (**Select Recipients**), lọc đối tượng, chèn trường động (**Insert Merge Field**), dùng quy tắc điều kiện (**Rules: If...Then...Else**) và xem trước kết quả (**Preview Results**).
4. Xử lý triệt để lỗi sai định dạng ngày tháng / con số sau khi trộn bằng **Formatting Switches** (`Alt + F9`) và xuất ra file tổng hợp hoặc PDF in ấn hàng loạt.

---

## Liên tưởng đại dương

Ở độ sâu **90m** nơi tầng nước ấm giao thoa, bạn sẽ bắt gặp những đàn cá thu và cá trích hàng nghìn con bơi thành đội hình đồng điệu tuyệt đẹp: mỗi cá thể mang kích thước và vệt vảy riêng biệt, nhưng tất cả cùng chuyển động theo một nhịp hải lưu chung duy nhất. Kỹ thuật **Mail Merge (Trộn thư hàng loạt)** vận hành theo đúng quy luật tự nhiên ấy: thay vì gõ tay, sao chép và sửa từng tên người cho 500 giấy mời hội thảo hay 1.000 chứng chỉ tốt nghiệp (vừa mất cả buổi chiều vừa dễ sót tên, nhầm chức danh), bạn chỉ cần tạo **1 khuôn mẫu chuẩn trên Word** kết hợp với **1 danh sách Excel**, máy tính sẽ tự động cá nhân hóa hàng nghìn bản văn bản chuẩn xác chỉ trong vài giây!

---

## 4.1. Nguyên lý 3 thành phần và Chuẩn hóa dữ liệu nguồn Excel

Mọi quy trình **Mail Merge** (trộn thư mời, phiếu lương, hợp đồng lao động, thẻ sinh viên, tem nhãn mẫu vật) đều được ghép từ **3 mảnh ghép cốt lõi**:

```text
[1. Văn bản mẫu cố định (Word)]  +  [2. Nguồn dữ liệu biến đổi (Excel)]  ===>  [3. Bộ tài liệu cá nhân hóa (Word/PDF)]
    (Khung thư mời, quốc hiệu,         (Họ tên, Chức vụ, Mã thẻ,              (500 lá thư riêng biệt cho từng
     nội dung chung, chữ ký)            Ngày cấp, Số ghế, Học bổng...)         người nhận, sẵn sàng in hoặc gửi)
```

Tuy nhiên, **80% lỗi phát sinh khi trộn thư đều bắt nguồn từ file Excel chưa chuẩn**. Trước khi mở Word, hãy kiểm tra bảng Excel của bạn theo 5 nguyên tắc vàng sau:

| Nguyên tắc chuẩn hóa file Excel | Cách làm ĐÚNG | Lỗi thường gặp (SAI) cần tránh |
| :--- | :--- | :--- |
| **1. Dòng tiêu đề nằm ở Dòng số 1** | Dòng `1` (`A1, B1, C1...`) chứa ngay tên các cột: `MaThe`, `HoTen`, `GioiTinh`, `NgayCap`, `KinhPhi`. | Đặt Quốc hiệu, tên bảng to đùng ở dòng `1–4` có gộp ô (`Merge & Center`), khiến Word đọc ra toàn trường `F2, F3, F4` vô nghĩa! |
| **2. Không gộp ô (No Merged Cells)** | Mỗi cột là một thuộc tính đơn lẻ, liên tục từ trái sang phải, không để cột trống xen giữa. | Gộp 2 dòng tiêu đề hoặc chèn dòng tổng cộng (`SUM`) ngay sát cuối bảng làm xuất hiện thêm 1 thư mời rỗng mang tên... "Tổng cộng". |
| **3. Tên cột ngắn gọn, rõ nghĩa** | Dùng tiếng Việt không dấu hoặc có dấu gọn gàng (`Ho_Ten`, `Don_Vi`), không chứa ký tự đặc biệt `/ \ * ?`. | Đặt tên cột quá dài 2 dòng hoặc trùng tên 2 cột giống hệt nhau. |
| **4. Đặt tên rõ ràng cho Sheet** | Đổi tên Sheet chứa dữ liệu thành `DanhSachMoi` và xóa các Sheet nháp không dùng tới. | Để 5 Sheet tên `Sheet1`...`Sheet5` dẫn đến chọn nhầm vùng dữ liệu rỗng khi kết nối. |
| **5. Lưu và ĐÓNG file Excel trước khi nối** | Nhấn `Ctrl + S` rồi đóng cửa sổ Excel lại trước khi vào Word bấm *Select Recipients*. | Vừa mở file Excel đang chỉnh sửa vừa mở Word kết nối dễ gây thông báo lỗi khóa file (*File is locked for editing*). |

> [!IMPORTANT]
> Nếu bảng Excel thực tế của phòng hành chính bắt buộc phải có tiêu đề lớn ở 4 dòng đầu tiên, hãy sao chép vùng bảng dữ liệu sạch (từ dòng tiêu đề cột trở xuống) sang một Sheet mới tên `Data_Merge` sao cho tiêu đề cột nằm đúng ở **dòng số 1**, rồi kết nối Word vào Sheet `Data_Merge` đó!

---

## 4.2. Quy trình 6 bước trộn thư chuẩn trên thẻ Mailings

Mở file phôi văn bản đã dàn trang đẹp mắt trên **Microsoft Word**, chuyển sang thẻ **Mailings** và thực hiện tuần tự từ trái sang phải:

1. **Bước 1 – Chọn loại ấn phẩm (`Start Mail Merge`):**
   - Chọn **Letters** cho thư mời, giấy chứng nhận, quyết định, phiếu báo điểm (mỗi người nhận tự động chiếm 1 trang độc lập).
   - Chọn **Labels** nếu in tem nhãn dán ống nghiệm/tài liệu (nhiều người trên cùng 1 trang giấy đề-can), hoặc **E-mail Messages** nếu gửi thẳng qua Outlook.
2. **Bước 2 – Kết nối nguồn dữ liệu (`Select Recipients`):**
   - Chọn **Use an Existing List...** → tìm đến file `.xlsx` đã lưu → chọn đúng Sheet dữ liệu → đảm bảo ô **`First row of data contains column headers`** được đánh dấu tích → nhấn **OK**.
3. **Bước 3 – Lọc và kiểm tra danh sách (`Edit Recipient List`):**
   - Mở hộp thoại kiểm tra danh sách người nhận: bạn có thể bỏ dấu tích trước những người vắng mặt, dùng **Filter...** để chỉ lọc những thành viên có cột `TrangThai = Đạt`, hoặc dùng **Sort...** sắp xếp theo phòng ban trước khi in.
4. **Bước 4 – Chèn trường dữ liệu động (`Insert Merge Field`):**
   - Đặt con trỏ vào đúng vị trí cần điền thông tin (xóa bỏ các dấu chấm `......` giữ chỗ nếu có, vì độ dài họ tên mỗi người khác nhau) → nhấn nửa dưới nút **Insert Merge Field** → chọn trường tương ứng.
   - Trên màn hình sẽ xuất hiện cặp ngoặc kép dạng `«Ho_Ten»`, `«Don_Vi»`, `«Cap_Do_Lan»`. Bạn có thể bôi đen nguyên cụm `«Ho_Ten»` để chỉnh chữ **In Đậm**, màu xanh `#0EA5E9` hoặc tăng cỡ chữ — mọi tên người sau khi trộn sẽ mang đúng định dạng đó!
5. **Bước 5 – Xem trước kết quả (`Preview Results`):**
   - Bật nút kính lúp **Preview Results** trên thẻ `Mailings`, dùng nút mũi tên Trước / Sau để duyệt thử người thứ 1, thứ 2, thứ 10 xem có dòng nào bị tràn lề hay thiếu khoảng trắng giữa hai trường hay không.
6. **Bước 6 – Xuất bản thành phẩm (`Finish & Merge`):**
   - **Edit Individual Documents...** → chọn `All` → **OK**: Word sẽ sinh ra một **file Word mới hoàn toàn** chứa toàn bộ `N` trang thư mời riêng lẻ (ngăn cách nhau bởi *Section Break*). Bạn có thể kiểm tra lần cuối, sửa riêng cho một cá nhân đặc biệt nếu cần, hoặc nhấn `F12` chọn **Save as PDF** để lưu trữ và đem in!
   - **Print Documents...**: Đẩy thẳng ra máy in (chỉ dùng khi đã kiểm tra kỹ ở chế độ Preview).

> [!TIP]
> Bạn muốn tự động xưng hô **"Kính gửi Anh..."** nếu cột `GioiTinh` là `"Nam"` và **"Kính gửi Chị..."** nếu là `"Nữ"`? Hãy đặt con trỏ trước `«Ho_Ten»`, trên thẻ `Mailings` chọn **Rules** → **If...Then...Else...**: đặt *Field name* = `GioiTinh`, *Comparison* = `Equal to`, *Compare to* = `Nam`, ô *Insert this text* gõ `Anh`, ô *Otherwise insert this text* gõ `Chị` → nhấn **OK**!

---

## 4.3. Xử lý lỗi định dạng Ngày tháng & Con số bằng Formatting Switches

Đây là tình huống thực tế khiến rất nhiều sinh viên bối rối: trong Excel bạn đã định dạng cột Ngày sinh là `25/11/2006` và cột Học bổng là `2.500.000`, nhưng khi đưa sang Word Mail Merge lại bị biến dạng thành kiểu Mỹ **`11/25/2006`** và con số lẻ dài lê thê **`2500000.00000001`**!

**Nguyên nhân:** Mail Merge chỉ lấy **giá trị thô (Raw Value)** bên dưới ô Excel chứ không lấy lớp áo hiển thị của Excel.
**Cách khắc phục triệt để trong 15 giây bằng mã trường (`Field Codes`):**

1. Trên file Word mẫu (tắt *Preview Results* nếu cần), nhấn tổ hợp phím **`Alt + F9`** (trên laptop nhấn `Alt + Fn + F9`) hoặc nhấp chuột phải vào trường bị lỗi chọn **Toggle Field Codes**. Khi đó `«Ngay_Sinh»` sẽ mở ra dạng `{ MERGEFIELD Ngay_Sinh }`.
2. Gõ thêm công tắc định dạng (**Switch**) vào ngay trước dấu ngoặc nhọn đóng `}` theo bảng tra cứu sau:
3. Nhấn lại **`Alt + F9`** để đóng mã trường, rồi nhấn **`F9`** (hoặc tắt/bật lại nút *Preview Results*) để thấy định dạng mới chuẩn đẹp tức thì!

| Loại dữ liệu cần chuẩn hóa | Mã trường gốc khi bấm `Alt + F9` | Mã trường sau khi thêm Switch chuẩn | Kết quả hiển thị trên Word |
| :--- | :--- | :--- | :--- |
| **Ngày/Tháng/Năm chuẩn VN** | `{ MERGEFIELD Ngay_Cap }` | `{ MERGEFIELD Ngay_Cap \@ "dd/MM/yyyy" }` | `15/08/2026` *(chú ý chữ `MM` viết HOA là tháng, `mm` thường là phút!)* |
| **Ngày diễn giải trang trọng** | `{ MERGEFIELD Ngay_Ky }` | `{ MERGEFIELD Ngay_Ky \@ "'Ngày' dd 'tháng' MM 'năm' yyyy" }` | `Ngày 15 tháng 08 năm 2026` |
| **Số nguyên có dấu phân cách nghìn** | `{ MERGEFIELD Kinh_Phi }` | `{ MERGEFIELD Kinh_Phi \# "#,##0" }` | `2,500,000` (hoặc `2.500.000` tùy Region máy) |
| **Số thập phân lấy đúng 1 chữ số lẻ** | `{ MERGEFIELD Diem_TB }` | `{ MERGEFIELD Diem_TB \# "0.0" }` | `8.5` (khắc phục dứt điểm lỗi `8.5000000001`) |
| **Tự động viết IN HOA toàn bộ** | `{ MERGEFIELD Ho_Ten }` | `{ MERGEFIELD Ho_Ten \* Upper }` | `NGUYỄN HẢI ĐĂNG` |

---

## 4.4. Lưu ý quản lý File mẫu và Tách file PDF riêng lẻ

Sau khi hoàn thành trộn thư, bạn sẽ có **2 file Word khác nhau** cần phân biệt rõ để không lưu nhầm:

1. **File Phôi gốc (Main Document):** Chỉ dài **1 trang**, chứa các trường `«Ho_Ten»` và vẫn giữ kết nối với Excel. Hãy lưu file này với tên có hậu tố `_PhoiGoc.docx`. Lần sau có thêm 50 thành viên mới trong Excel, chỉ cần mở file Phôi gốc lên là trộn tiếp được ngay.
2. **File Kết quả xuất ra (`Letters1` sau khi bấm *Edit Individual Documents*):** Dài `N` trang văn bản tĩnh (không còn trường động). Hãy lưu thành `_KetQuaTron.docx` hoặc xuất sang `.pdf`.

> [!WARNING]
> Nếu bạn gửi cả thư mục bài tập cho giảng viên hoặc đồng nghiệp trên máy tính khác, khi họ mở file `_PhoiGoc.docx`, Word sẽ hiện hộp thoại cảnh báo SQL hỏi tìm đường dẫn file Excel (`Opening this document will run the following SQL command...`). Hãy dặn người nhận chọn **Yes** rồi trỏ lại đường dẫn tới file Excel đi kèm (hoặc khi nộp bài trên LMS, hãy nộp **file kết quả đã thực hiện `Finish & Merge → Edit Individual Documents`** theo đúng yêu cầu đề bài để người chấm mở lên đọc được toàn bộ các trang ngay mà không cần file Excel đi kèm).

---

## 4.5. Ứng dụng AI hỗ trợ nhanh và cách tự kiểm tra

Tại trạm lặn độ sâu **90m**, ngoài việc kết nối thành thạo phôi Word với bảng Excel, bạn có thể dùng trợ lý AI để tinh chỉnh **văn phong phôi thư mời / thông báo hàng loạt** (*Mail Merge tone* — trang trọng khi gửi viện nghiên cứu, đối tác; gần gũi và rõ ràng khi gửi học viên khảo sát) cũng như kiểm tra nhanh cú pháp công tắc `Alt + F9`. Tuy nhiên, vì danh sách Mail Merge luôn chứa **dữ liệu định danh cá nhân (PII)**, bạn bắt buộc phải ẩn danh dữ liệu trước khi đặt lệnh theo **khung CGSE**.

> [!CAUTION]
> **Cảnh báo bảo mật dữ liệu cá nhân (PII Redaction):** **TUYỆT ĐỐI KHÔNG** tải tệp Excel danh sách người nhận thật (chứa Họ tên, MSSV, số CCCD, SĐT, email, địa chỉ hay mức kinh phí/học bổng) lên các công cụ AI công cộng! Khi cần AI hỗ trợ soạn phôi thư hoặc viết quy tắc `If...Then...Else`, chỉ gửi **tên các cột tiêu đề** và **1–2 dòng dữ liệu giả lập** (ví dụ `Nguyễn Văn A`, `Trạm X`).

**Ví dụ Prompt mẫu theo khung CGSE (tinh chỉnh văn phong phôi Mail Merge an toàn dữ liệu):**

```text
[Context] Tôi là điều phối viên đoàn khảo sát Tầng Mặt Trời (0-200m) cần soạn 2 phiên bản phôi thư mời trên Microsoft Word để chạy Mail Merge từ Excel: (1) gửi chuyên gia/đối tác và (2) gửi thành viên tham gia tập huấn.
[Goal] Hãy viết phôi thư mời ngắn gọn (tối đa 180 từ) có văn phong phù hợp từng nhóm người nhận, chèn đúng vị trí giữ chỗ theo tên cột Excel và gợi ý quy tắc xưng hô If...Then...Else dựa trên cột GioiTinh.
[Source] Danh sách tên cột Excel (không gửi dữ liệu cá nhân thật): Ho_Ten, GioiTinh, Don_Vi, Cap_Do_Lan, Ngay_Tap_Huan, Dia_Diem. Thông tin sự kiện: Tập huấn an toàn khảo sát tầng 0-200m, 08:30 ngày 15/10/2026 tại Trung tâm Khảo sát Biển.
[Expectations] Đánh dấu vị trí trường động bằng cặp ngoặc «Ten_Cot» để tôi thay bằng Insert Merge Field trong Word; ghi kèm cú pháp công tắc Alt + F9 cho Ngay_Tap_Huan theo chuẩn dd/MM/yyyy; không tự bịa thêm tên diễn giả hay lịch trình ngoài nguồn.
```

**Quy trình tự kiểm tra bắt buộc (mọi đầu ra AI chỉ là bản nháp):**

1. **Thay mọi giữ chỗ chữ bằng trường trộn thật:** Ký tự `«Ho_Ten»` do AI tạo ra chỉ là **văn bản tĩnh**, Word sẽ không tự trộn! Bạn phải xóa chuỗi chữ đó và chèn lại trực tiếp bằng nút **`Mailings → Insert Merge Field`**.
2. **Kiểm tra công tắc `Alt + F9`:** Xác nhận kỹ mã công tắc ngày tháng dùng chữ `MM` viết HOA cho Tháng (`\@ "dd/MM/yyyy"`), tránh lỗi `mm` viết thường (Phút).
3. **Duyệt `Preview Results` và đối chiếu nguồn gốc sơ cấp:** Luôn bật `Preview Results` kiểm tra tối thiểu 3 bản ghi (đầu, giữa và người có họ tên/đơn vị dài nhất), đối chiếu lại từng mốc thời gian, địa điểm, chức danh và kinh phí với văn bản gốc trước khi chạy `Finish & Merge → Edit Individual Documents...`.

---

## Tóm tắt nhanh tại trạm lặn

- **Chuẩn bị Excel sạch là 80% thành công:** Tiêu đề cột phải nằm ngay ở **dòng 1**, không gộp ô, không có dòng tổng cộng thừa và nhớ lưu/đóng file Excel trước khi kết nối.
- **Quy trình chuẩn trên thẻ `Mailings`:** `Start Mail Merge` → `Select Recipients` → `Insert Merge Field` → `Preview Results` → `Finish & Merge (Edit Individual Documents)`.
- **Làm chủ công tắc `Alt + F9`:** Dùng `\@ "dd/MM/yyyy"` cho ngày tháng (nhớ `MM` hoa), `\# "#,##0"` cho tiền tệ và `\# "0.0"` cho điểm trung bình bị lẻ số thập phân.
- **Phân biệt Phôi gốc và Bản xuất:** Luôn giữ lại file phôi 1 trang chứa `«MergeField»` để tái sử dụng, và xuất bản thành phẩm qua `Edit Individual Documents` sang file mới hoặc PDF.
- **Dùng AI tinh chỉnh văn phong phôi thư an toàn theo khung CGSE:** Tuyệt đối ẩn danh PII (chỉ đưa tên cột, không tải danh sách thật lên AI), thay giữ chỗ bằng `Insert Merge Field` thật và kiểm chứng bằng `Preview Results`.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Khi nhấn `Insert Merge Field` trên Word, bạn không thấy tên các cột `HoTen`, `MSSV`, `Lop` đâu cả mà chỉ thấy danh sách `AutoMergeField1`, `F2`, `F3`, `F4`. Nguyên nhân chính xác là gì?
- A. Phiên bản Word không tương thích với file Excel `.xlsx`.
- B. Trong bảng Excel nguồn, dòng số 1 đang để trống hoặc đang chứa tiêu đề lớn gộp ô của cả bảng thay vì chứa trực tiếp tên các cột dữ liệu.
- C. Bạn quên bật nút `Preview Results`.
- D. Máy tính chưa cài phông chữ Times New Roman.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B.**

- Word mặc định đọc **dòng đầu tiên (Row 1)** của Sheet Excel làm tên các trường trộn (*Column Headers*). Nếu dòng 1 là tên báo cáo được Merge từ `A1:G1`, ô `A1` lấy tên báo cáo còn `B1` đến `G1` trống rỗng nên Word tự đặt tên tạm là `F2, F3...`. Cách sửa: xóa các dòng tiêu đề thừa phía trên để tên cột nằm đúng ở dòng 1 của Sheet.
</details>

### Câu 2: Sau khi chèn trường ngày cấp chứng chỉ, kết quả hiển thị trên Word bị ngược thành `12/05/2026` thay vì `05/12/2026` (ngày 5 tháng 12). Khi bấm `Alt + F9`, bạn cần sửa mã trường thành cú pháp nào sau đây?
- A. `{ MERGEFIELD Ngay_Cap \@ "dd/mm/yyyy" }`
- B. `{ MERGEFIELD Ngay_Cap \@ "dd/MM/yyyy" }`
- C. `{ MERGEFIELD Ngay_Cap \# "dd/MM/yyyy" }`
- D. `{ MERGEFIELD Ngay_Cap \* "dd/MM/yyyy" }`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B (`{ MERGEFIELD Ngay_Cap \@ "dd/MM/yyyy" }`).**

- Công tắc định dạng ngày giờ bắt đầu bằng `\@`. Đặc biệt trong Word, chữ **`MM` viết HOA** đại diện cho **Tháng (Month)**, còn chữ `mm` viết thường đại diện cho **Phút (Minute)** (nếu gõ `dd/mm/yyyy` máy sẽ in ra `05/00/2026` vì giờ mặc định là 00 phút!).
</details>

### Câu 3: Lệnh nào trong menu `Finish & Merge` giúp tạo ra một file Word mới chứa đầy đủ 120 giấy chứng nhận trên 120 trang để bạn kiểm tra lại lần cuối và xuất ra PDF?
- A. `Print Documents...`
- B. `Send E-mail Messages...`
- C. `Edit Individual Documents...`
- D. `Select Recipients...`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C (`Edit Individual Documents...`).**

- `Edit Individual Documents...` kết xuất toàn bộ các bản ghi đã trộn ra một tài liệu Word độc lập (tách biệt với file phôi gốc), cho phép rà soát từng trang, tinh chỉnh riêng từng trường hợp đặc biệt và lưu sang PDF cực kỳ an toàn trước khi in hàng loạt.
</details>
