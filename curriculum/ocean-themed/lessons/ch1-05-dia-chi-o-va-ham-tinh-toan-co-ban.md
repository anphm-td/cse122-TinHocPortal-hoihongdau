---
id: ch1-05
chapterId: ch1
order: 5
title: "Địa chỉ ô và hàm tính toán cơ bản"
shortTitle: "Địa chỉ ô & Hàm Excel"
summary: "Nhận diện 4 kiểu dữ liệu Excel qua quy tắc căn lề, làm chủ địa chỉ tương đối/tuyệt đối/hỗn hợp với phím F4, sử dụng SUM, AVERAGE, MIN, MAX, COUNT, COUNTA, ROUND và xử lý 5 mã lỗi bảng tính."
status: published
badge: "Bài học"
badgeVariant: info
tags: ["Excel", "Địa chỉ tuyệt đối", "Hàm tính toán", "Mã lỗi Excel"]
videoUrl: ""
videoCaption: "Video • Bài 05: Địa chỉ ô và nhóm hàm thống kê cơ bản trong Excel"
videoDuration: "12:00"
practiceId: "TH-E01"
rememberTitle: "Ghi nhớ"
rememberText: "Số và Ngày mặc định căn phải, Văn bản căn trái; nhấn F4 (hoặc Fn+F4) để khóa địa chỉ tuyệt đối $A$1 cho ô hệ số; dùng COUNT cho ô số, COUNTA cho ô không rỗng và luôn bọc ROUND khi làm tròn điểm/tiền."
readingTime: "12 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 1 • MẶT TRỜI"
depth: "115m"
---

# Bài 05: Địa chỉ ô và hàm tính toán cơ bản

 **Thời gian đọc:** 12 phút | **Độ sâu trạm học:** 115m | **Công cụ:** Excel | **Điều kiện hoàn thành:** Đọc tối thiểu 12 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

- **Cách học hiệu quả:** Mở **Microsoft Excel**, tạo một bảng tính nháp có 5 dòng số liệu và gõ trực tiếp từng công thức có dấu `=` ở đầu. Đặc biệt, hãy nhấn thử phím **`F4`** nhiều lần liên tiếp khi con trỏ đang đặt tại một địa chỉ ô (như `B2`) để quan sát ký hiệu neo cố định thay đổi vòng tròn.
- **Minh chứng hoàn thành trên TinHocPortal:** Đọc tối thiểu **12 phút**, cuộn đọc đạt **90% trang** và hoàn thành 3 câu hỏi tự kiểm tra cuối bài trước khi thực hiện [Thực hành TH-E01](../practices/TH-E01.md).

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:

1. Nhận diện chính xác 4 kiểu dữ liệu nền tảng trong Excel (**Text**, **Number**, **Date/Time**, **Boolean/Formula**) thông qua quy tắc căn lề mặc định của ô.
2. Phân biệt và sử dụng linh hoạt 3 loại địa chỉ ô: **Tương đối** (`A1`), **Tuyệt đối** (`$A$1`) và **Hỗn hợp** (`$A1`, `A$1`) bằng phím tắt `F4` khi sao chép công thức hàng loạt.
3. Vận dụng thành thạo nhóm hàm thống kê & làm tròn cơ bản (`SUM`, `AVERAGE`, `MIN`, `MAX`, `COUNT`, `COUNTA`, `COUNTBLANK`, `ROUND`).
4. Chẩn đoán đúng nguyên nhân và xử lý nhanh các thông báo lỗi phổ biến trong bảng tính (`#####`, `#VALUE!`, `#DIV/0!`, `#NAME?`, `#REF!`).

---

## Liên tưởng đại dương

Lặn xuống độ sâu **115m** — nửa dưới của **Tầng Mặt Trời**, áp suất nước bắt đầu tăng rõ rệt và dòng hải lưu chảy xiết hơn. Khi thả các thiết bị đo đạc dưới biển, những phao trôi tự do sẽ dịch chuyển theo từng con sóng để ghi nhận tốc độ dòng chảy tại mỗi tọa độ mới, trong khi trạm neo dưới đáy san hô phải được ghim chặt cố định tại một điểm chuẩn duy nhất. Trong **Excel**, khi bạn kéo sao chép công thức cho hàng nghìn dòng dữ liệu cũng hệt như vậy: **địa chỉ tương đối** (`A2`) là chiếc phao trôi tự động tịnh tiến theo từng dòng học viên hay mẫu vật, còn **địa chỉ tuyệt đối** (`$B$1`) là chiếc mỏ neo ghim cứng vào ô hệ số hoặc tỷ giá chuẩn để công thức không bao giờ trôi lệch!

---

## 5.1. Quy tắc nhận diện Kiểu dữ liệu trong ô Excel

Một sai lầm kinh điển khiến hàm `SUM` cộng cả cột số mà kết quả vẫn bằng `0` là do các con số đó đang bị Excel hiểu nhầm là **Chuỗi văn bản (Text)**! Trước khi đặt bất kỳ công thức nào, hãy quan sát vị trí tự động nhảy của dữ liệu ngay khi bạn nhấn `Enter` (khi chưa bấm các nút căn lề thủ công):

| Kiểu dữ liệu | Quy tắc căn lề mặc định | Dấu hiệu & Lưu ý kỹ thuật quan trọng | Ví dụ minh họa |
| :--- | :---: | :--- | :--- |
| **Chuỗi văn bản (`Text`)** | **Căn TRÁI** | Không thể cộng trừ nhân chia trực tiếp. Với mã số có số `0` ở đầu (SĐT `0912...`, mã trạm `005`), gõ dấu nháy đơn `'` ở đầu (`'0912...`) để giữ số `0`. | `Trạm Cù Lao Chàm`, `'0987654321` |
| **Số (`Number`)** | **Căn PHẢI** | Lưu ý dấu thập phân trên máy bạn là dấu chấm `.` (chuẩn Anh/Mỹ: `8.5`) hay dấu phẩy `,` (chuẩn Việt/Pháp: `8,5`). Gõ sai dấu thập phân sẽ biến số thành `Text` căn trái! | `145`, `36.5`, `2500000` |
| **Ngày & Giờ (`Date / Time`)** | **Căn PHẢI** | Bản chất bên dưới của Ngày trong Excel là một **con số nguyên** tính từ mốc `01/01/1900 = 1`, nên bạn hoàn toàn có thể lấy `Ngày kết thúc - Ngày bắt đầu` để tính số ngày! | `20/11/2026`, `08:30` |
| **Logic (`Boolean`)** | **Căn GIỮA** | Tự động in hoa toàn bộ và nằm chính giữa ô. | `TRUE`, `FALSE` |

> [!TIP]
> Để biết ngay máy tính hiện tại dùng dấu chấm hay dấu phẩy để ngăn cách phần thập phân và ngăn cách đối số trong hàm, hãy gõ thử `=ROUND(` vào một ô bất kỳ: nhìn hộp gợi ý nhỏ hiện ngay dưới con trỏ — nếu Excel hiện `ROUND(number, num_digits)` thì các đối số ngăn cách bằng **dấu phẩy `,`** (dấu thập phân là dấu chấm `.`); nếu hiện `ROUND(number; num_digits)` thì ngăn cách đối số bằng **dấu chấm phẩy `;`**!

---

## 5.2. Ba loại Địa chỉ ô: Tương đối, Tuyệt đối và Hỗn hợp (Phím `F4`)

Mọi công thức trong Excel đều bắt đầu bằng dấu **`=`**. Khi bạn viết công thức ở dòng đầu tiên rồi nắm dấu cộng đen nhỏ ở góc dưới bên phải ô (**Fill Handle**) kéo xuống các dòng dưới hoặc kéo ngang sang phải, hành vi của địa chỉ ô phụ thuộc vào vị trí đặt ký hiệu khóa neo:

| Loại địa chỉ | Cú pháp ví dụ | Số lần nhấn `F4` | Hành vi khi kéo sao chép công thức | Ứng dụng thực tế điển hình |
| :--- | :---: | :---: | :--- | :--- |
| **Địa chỉ tương đối** (*Relative*) | `B5` | Mặc định (hoặc lần 4) | Tự động thay đổi **cả cột lẫn dòng** tương ứng với hướng kéo (kéo xuống 1 dòng thành `B6`, kéo sang phải 1 cột thành `C5`). | Nhân `Số lượng * Đơn giá` trên cùng một dòng (`=C5*D5`). |
| **Địa chỉ tuyệt đối** (*Absolute*) | `$B$2` | Nhấn `F4` **1 lần** | Cố định cứng **cả cột `B` lẫn dòng `2`**. Dù kéo đi bất kỳ đâu trong bảng tính, địa chỉ vẫn giữ nguyên là `$B$2`. | Nhân với ô Hệ số, Thuế suất VAT, Tỷ giá ngoại tệ hoặc khóa vùng bảng tra cứu `$E$2:$G$20`. |
| **Hỗn hợp khóa Dòng** (*Mixed Row*) | `B$2` | Nhấn `F4` **2 lần** | Cột `B` tự do thay đổi khi kéo ngang, nhưng **dòng `2` luôn bị ghim chặt** khi kéo dọc xuống dưới. | Nhân điểm từng môn với dòng Trọng số hệ số đặt ngang ở dòng `2`. |
| **Hỗn hợp khóa Cột** (*Mixed Column*) | `$B5` | Nhấn `F4` **3 lần** | **Cột `B` luôn bị ghim chặt** khi kéo ngang sang phải, nhưng dòng `5` tự do chạy thành `6, 7, 8...` khi kéo dọc. | Lập bảng cửu chương hoặc ma trận quy đổi chi phí 2 chiều (Cột × Dòng). |

**Ví dụ trực quan tại Trạm Hải dương học:**
Giả sử ô `E1` lưu đơn giá nhiên liệu tàu khảo sát (`24,500` đồng/lít). Cột `C` (từ `C4` đến `C20`) lưu số lít tiêu thụ của từng chuyến lặn.
- Nếu tại `D4` bạn gõ `=C4*E1` rồi kéo xuống `D5`, công thức ở `D5` sẽ bị trôi thành `=C5*E2` (mà `E2` trống rỗng hoặc chứa chữ tiêu đề!), gây kết quả `0` hoặc lỗi `#VALUE!`.
- Công thức đúng tại `D4` phải là: `=C4*$E$1`. Khi kéo xuống `D5, D6...`, `C4` tự động tịnh tiến thành `C5, C6`, còn `$E$1` đứng vững như mỏ neo!

---

## 5.3. Nhóm hàm Tính toán, Thống kê và Làm tròn cơ bản

Cấu trúc chuẩn của một hàm Excel là `=TÊN_HÀM(đối_số_1, đối_số_2, ...)`, trong đó vùng ô liên tiếp viết bằng dấu hai chấm `:` (ví dụ `C2:C50` là toàn bộ các ô từ `C2` đến `C50`), còn các ô rời rạc ngăn cách bằng dấu `,` (hoặc `;`).

| Tên hàm | Cú pháp chuẩn | Chức năng & Điểm khác biệt cần nhớ | Ví dụ áp dụng |
| :--- | :--- | :--- | :--- |
| **`SUM`** | `=SUM(vùng_số)` | Tính tổng toàn bộ các giá trị số trong vùng chọn (tự động bỏ qua ô chữ và ô trống). Phím tắt nhanh: **`Alt + =`**. | `=SUM(D4:D25)` |
| **`AVERAGE`** | `=AVERAGE(vùng_số)` | Tính trung bình cộng của các ô chứa số (ô trống không bị tính vào mẫu số, nhưng ô chứa số `0` vẫn được tính!). | `=AVERAGE(E4:E25)` |
| **`MAX` / `MIN`** | `=MAX(vùng_số)` / `=MIN(vùng_số)` | Tìm giá trị lớn nhất / nhỏ nhất trong tập số liệu (như độ sâu lặn cực đại, nhiệt độ nước thấp nhất). | `=MAX(C4:C25)` |
| **`COUNT`** | `=COUNT(vùng_ô)` | Đếm số lượng ô **chỉ chứa kiểu SỐ (hoặc Ngày tháng)** trong vùng. Nếu ô chứa chữ `"Vắng"`, `COUNT` sẽ bỏ qua không đếm! | `=COUNT(E4:E25)` *(đếm số thí sinh có điểm thi)* |
| **`COUNTA`** | `=COUNTA(vùng_ô)` | Đếm tất cả các ô **không rỗng** (*Count All* — đếm cả số, cả chữ, cả công thức). | `=COUNTA(B4:B25)` *(đếm tổng danh sách họ tên)* |
| **`COUNTBLANK`** | `=COUNTBLANK(vùng_ô)` | Đếm số lượng ô đang bỏ trống hoàn toàn trong vùng dữ liệu. | `=COUNTBLANK(E4:E25)` *(đếm số người chưa nộp bài)* |
| **`ROUND`** | `=ROUND(số, n)` | Làm tròn thực sự giá trị số đến `n` chữ số thập phân (`n = 1` lấy 1 số lẻ; `n = 0` làm tròn số nguyên; `n = -3` làm tròn đến hàng nghìn). | `=ROUND(AVERAGE(C4:E4), 1)` |

> [!IMPORTANT]
> Cần phân biệt rõ **nút giảm chữ số lẻ (`Decrease Decimal`)** trên thanh công cụ với hàm **`ROUND`**: nút `Decrease Decimal` chỉ ẩn phần lẻ trên màn hình còn bên trong Excel vẫn giữ nguyên số lẻ (ví dụ `7.46` hiển thị thành `7.5`, hai ô `7.46 + 7.46 = 14.92` hiển thị thành `14.9`, làm người đọc thấy vô lý vì trên giấy `7.5 + 7.5` phải bằng `15.0`!). Khi lập bảng điểm hoặc báo cáo tài chính, hãy luôn bọc công thức trong hàm `=ROUND(..., 1)` hoặc `=ROUND(..., 0)` để giá trị thực khớp 100% với giá trị hiển thị.

---

## 5.4. Chẩn đoán và Khắc phục 5 mã lỗi thường gặp trong Excel

Khi công thức gặp sự cố, Excel không trả kết quả sai âm thầm mà phát tín hiệu cảnh báo rõ ràng qua các mã bắt đầu bằng dấu `#`. Hãy nắm vững bảng "cấp cứu bảng tính" dưới đây:

| Mã thông báo | Nguyên nhân gốc rễ | Cách xử lý triệt để trong 5 giây |
| :--- | :--- | :--- |
| **`#####`** | Cột quá hẹp không đủ chỗ hiển thị con số dài hoặc ngày tháng (hoặc ngày giờ mang giá trị âm). | Đưa chuột lên vách ngăn bên phải tiêu đề cột (ví dụ giữa cột `D` và `E`) rồi **nhấp đúp chuột trái** để tự giãn vừa khít! |
| **`#VALUE!`** | Sai kiểu dữ liệu trong phép toán số học (ví dụ lấy `=C4*D4` nhưng ô `D4` chứa chữ `"Miễn phí"` hoặc số gõ sai dấu thập phân thành chuỗi). | Kiểm tra lại kiểu dữ liệu các ô tham gia phép cộng/trừ/nhân/chia; dùng hàm `SUM` thay cho dấu `+` nếu vùng có lẫn chữ. |
| **`#DIV/0!`** | Phép chia có mẫu số bằng `0` hoặc chia cho một ô đang để trống. | Kiểm tra lại mẫu số (ví dụ quên khóa `$` làm mẫu số trôi xuống ô trống) hoặc bọc bằng `=IFERROR(phép_chia, 0)`. |
| **`#NAME?`** | Gõ sai chính tả tên hàm (như `=AVARAGE(...)`, `=SUMM(...)`), quên dấu ngoặc kép `" "` quanh chuỗi chữ, hoặc dùng địa chỉ vùng thiếu dấu `:`. | Kiểm tra lại chính tả tên hàm và đặt mọi chuỗi văn bản trong công thức vào cặp ngoặc kép `"Đạt"`. |
| **`#REF!`** | Vùng ô mà công thức đang tham chiếu tới vừa bị bạn **xóa hẳn dòng hoặc cột** (`Delete Row/Column`). | Nhấn `Ctrl + Z` hoàn tác ngay lập tức hoặc cập nhật lại tọa độ ô hợp lệ cho công thức. |

> [!WARNING]
> Trên laptop hiện đại, dãy phím `F1–F12` thường mặc định ưu tiên chỉnh độ sáng màn hình và âm lượng. Nếu bạn nhấn `F4` khi đang gõ địa chỉ ô mà không thấy xuất hiện ký hiệu khóa địa chỉ như `$A$1` (thay vào đó màn hình lại tắt tiếng hoặc mở chế độ chiếu máy chiếu!), hãy nhấn tổ hợp **`Fn + F4`**!

---

## 5.5. Ứng dụng AI hỗ trợ nhanh và cách tự kiểm tra

Ở độ sâu **115m**, khi tiếp quản một bảng tính kinh phí khảo sát từ đội trước hoặc gặp các mã lỗi `#VALUE!`, `#DIV/0!`, `#NAME?`, kỹ thuật **`Explain this formula`** (nhờ AI giải phẫu từng mảnh công thức) theo **khung 4 phần CGSE** (*Context – Goal – Source – Expectations*) sẽ giúp bạn khoanh vùng lỗi nhanh chóng mà không phải đoán mò.

**Ví dụ Prompt mẫu theo khung CGSE (`Explain this formula` & sửa lỗi trôi mỏ neo địa chỉ):**

```text
[Context] Tôi đang lập bảng tổng hợp chi phí nhiên liệu và điểm thực hành khảo sát tầng 0-200m trên Microsoft Excel (máy tôi ngăn cách đối số bằng dấu phẩy ","). Khi kéo công thức xuống dưới thì xuất hiện lỗi #VALUE! và #DIV/0!.
[Goal] Hãy thực hiện "Explain this formula": giải thích từng thành phần của công thức hiện tại, chỉ rõ nguyên nhân lỗi khi kéo Fill Handle và đề xuất công thức đúng kèm hàm ROUND làm tròn 1 chữ số thập phân.
[Source] Cấu trúc bảng (không gửi tên cá nhân thật): Ô C2=0.2, D2=0.3, E2=0.5 (hệ số đánh giá); từ dòng 5 trở đi là các chuyến khảo sát với C5=Điểm lý thuyết, D5=Điểm thiết bị, E5=Điểm thực địa (một vài ô ghi "Hoãn"). Công thức lỗi tại F5: =(C5*C2+D5*D2+E5*E2)/COUNT(C5:E5).
[Expectations] Trình bày theo 3 phần: (1) Giải thích từng phần công thức, (2) Lỗi khóa địa chỉ và kiểu dữ liệu, (3) Công thức hoàn chỉnh tại F5 để kéo xuống F35 an toàn. Dùng dấu phẩy "," ngăn cách đối số.
```

**Quy trình tự kiểm tra bắt buộc (mọi đầu ra AI chỉ là bản nháp):**

1. **Kiểm tra dấu ngăn cách đối số theo máy tính của bạn:** AI thường mặc định trả công thức dùng dấu phẩy `,`; nếu Excel trên máy bạn dùng dấu chấm phẩy `;`, hãy chuyển đổi lại trước khi nhấn `Enter`.
2. **Kiểm tra mỏ neo địa chỉ `$` trên thanh công thức:** Nhấp vào *Formula Bar* để quan sát khung màu Excel khoanh đúng ô hệ số (`$C$2`, `$D$2`, `$E$2`), sau đó kéo thử xuống 3 dòng để xác nhận địa chỉ tuyệt đối không bị trôi.
3. **Tính tay đối chiếu nguồn gốc sơ cấp:** Luôn kiểm tra thủ công ít nhất 2 dòng (1 dòng chuẩn và 1 dòng biên chứa số `0`, ô trống hoặc chữ `"Hoãn"`) so với biểu phí/quy chế khảo sát gốc — tuyệt đối không tin nguyên văn công thức AI khi chưa chạy thử trong Excel.

---

## Tóm tắt nhanh tại trạm lặn

- **Quan sát căn lề tự động trước khi tính:** Số và Ngày tháng mặc định căn phải; Văn bản mặc định căn trái.
- **Khóa neo địa chỉ bằng phím `F4` (hoặc `Fn + F4`):** Dùng tương đối (`A2`) cho dữ liệu chạy theo dòng, tuyệt đối (`$E$1`) cho ô hằng số/vùng bảng cố định, và hỗn hợp (`$A2`, `B$1`) cho bảng tính ma trận 2 chiều.
- **Chọn đúng hàm đếm và làm tròn:** `COUNT` chỉ đếm ô số, `COUNTA` đếm mọi ô có nội dung, và luôn dùng `ROUND(biểu_thức, n)` khi cần làm tròn giá trị thực cho điểm số và tiền tệ.
- **Đọc vị nhanh mã lỗi:** `#####` là hẹp cột, `#VALUE!` là lẫn chữ vào phép tính, `#DIV/0!` là chia cho 0, còn `#NAME?` là sai tên hàm hoặc quên ngoặc kép.
- **Giải mã công thức nhanh với AI (`Explain this formula` theo CGSE):** Coi công thức AI gợi ý là bản nháp, kiểm tra dấu `,`/`;`, soi khung màu địa chỉ trên *Formula Bar* và tính tay đối chiếu nguồn gốc trên ít nhất 2 dòng mẫu.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Trong danh sách 30 học viên khóa lặn (từ dòng `5` đến dòng `34`), cột `B` lưu Họ tên và cột `F` lưu Điểm kiểm tra thực hành (trong đó có 3 bạn nghỉ phép nên cột `F` được ghi chữ `"Hoãn thi"`). Để đếm chính xác có bao nhiêu học viên ĐÃ CÓ ĐIỂM SỐ thực hành, bạn dùng công thức nào?
- A. `=COUNTA(F5:F34)`
- B. `=COUNT(F5:F34)`
- C. `=SUM(F5:F34)`
- D. `=COUNTBLANK(F5:F34)`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B (`=COUNT(F5:F34)`).**

- Hàm `COUNT` chỉ đếm những ô mang giá trị **Số**, tự động bỏ qua 3 ô chứa chuỗi văn bản `"Hoãn thi"`, trả về đúng `27` học viên đã có điểm. Nếu dùng `COUNTA(F5:F34)`, Excel sẽ đếm luôn cả 3 chữ `"Hoãn thi"` và trả về `30` (sai yêu cầu).
</details>

### Câu 2: Tại ô `F5`, bạn lập công thức tính Điểm tổng kết theo trọng số: Điểm Quá trình (`C5`) nhân hệ số ở ô `C2`, cộng Điểm Thực hành (`D5`) nhân hệ số ở ô `D2`, cộng Điểm Cuối kỳ (`E5`) nhân hệ số ở ô `E2`. Khi kéo công thức từ `F5` xuống `F35`, công thức nào dưới đây viết tại `F5` là ĐÚNG?
- A. `=C5*C2 + D5*D2 + E5*E2`
- B. `=$C$5*C2 + $D$5*D2 + $E$5*E2`
- C. `=C5*$C$2 + D5*$D$2 + E5*$E$2`
- D. `=SUM(C5:E5)*C2:E2`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C (`=C5*$C$2 + D5*$D$2 + E5*$E$2`).**

- Điểm của từng sinh viên (`C5, D5, E5`) cần để địa chỉ tương đối để khi kéo xuống dòng `6` sẽ tự nhảy sang `C6, D6, E6`. Ngược lại, 3 ô lưu hệ số môn học (`$C$2, $D$2, $E$2`) nằm cố định ở dòng `2` nên bắt buộc phải khóa tuyệt đối bằng `F4` (hoặc khóa dòng `C$2`).
</details>

### Câu 3: Sau khi gõ công thức `=AVERAGE(C5:E5)` nhưng gõ nhầm thành `=AVARAGE(C5:E5)`, Excel sẽ hiển thị thông báo lỗi nào trong ô?
- A. `#VALUE!`
- B. `#DIV/0!`
- C. `#####`
- D. `#NAME?`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: D (`#NAME?`).**

- Khi Excel không nhận diện được tên hàm trong từ điển hàm của nó (`AVARAGE` bị viết sai chữ `E` thành `A`) hoặc gặp một định danh không đặt trong ngoặc kép, Excel luôn báo lỗi `#NAME?`.
</details>
