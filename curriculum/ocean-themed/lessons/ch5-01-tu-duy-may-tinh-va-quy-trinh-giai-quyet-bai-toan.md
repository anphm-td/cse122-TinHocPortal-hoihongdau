---
id: ch5-01
chapterId: ch5
order: 1
title: "Tư duy máy tính và quy trình giải quyết bài toán"
shortTitle: "Tư duy máy tính & Quy trình IPO"
summary: "Khám phá 4 trụ cột Tư duy máy tính (Phân rã, Nhận diện mẫu, Trừu tượng hóa, Thiết kế thuật toán), mô hình đặc tả IPO và quy trình 5 bước giải quyết bài toán tại độ sâu 6.800m."
status: published
badge: Bài học
badgeVariant: info
tags: [Tư duy máy tính, Phân rã bài toán, Mô hình IPO, Thuật toán]
videoUrl: ""
videoCaption: "Video • Tư duy máy tính và quy trình giải quyết bài toán"
videoDuration: "12:00"
practiceId: TH-ALG01
rememberTitle: Ghi nhớ
rememberText: "Mọi thuật toán chuẩn mực đều bắt đầu bằng 4 trụ cột Tư duy máy tính (Phân rã, Nhận diện mẫu, Trừu tượng hóa, Thiết kế thuật toán) và đặc tả tường minh theo mô hình Input – Process – Output (IPO) trước khi viết mã."
readingTime: "12 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 5 • RÃNH ĐẠI DƯƠNG"
depth: "6.800m"
---

# Bài 01: Tư duy máy tính và quy trình giải quyết bài toán

 **TẦNG 5 • RÃNH ĐẠI DƯƠNG (6.000–11.000m)** | Chương 5 • Tư duy thuật toán

 **Thời gian đọc:** 12 phút | **Độ sâu trạm học:** `6.800m` | **Chủ đề:** Tư duy thuật toán | **Điều kiện hoàn thành:** Đọc tối thiểu 12 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

1. **Cách học hiệu quả tại trạm `6.800m`:** Đọc tuần tự từng mục, đối chiếu ví dụ tàu lặn tự hành với các bài toán quen thuộc trong học tập đại học (tính điểm học phần, quản lý chi tiêu). Khi gặp sơ đồ và bảng vết dữ liệu, hãy tự nhẩm tính kết quả trước khi đọc dòng giải thích bên dưới.
2. **Ghi chép thực hành nhanh:** Chuẩn bị giấy nháp hoặc ứng dụng ghi chú để tập tách một bài toán đời thực thành 3 phần `Input – Process – Output`.
3. **Minh chứng hoàn thành trên TinHocPortal:** Đảm bảo thời gian đọc tích lũy tối thiểu **12 phút**, cuộn đọc hết **90% nội dung trang** và trả lời trọn vẹn **3 câu hỏi tự kiểm tra** ở cuối bài trước khi chuyển sang trạm `7.600m`.

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:

1. Giải thích đúng bản chất của **Tư duy máy tính (Computational Thinking)** và phân biệt được tư duy giải quyết vấn đề với việc học thuộc lòng cú pháp lập trình.
2. Vận dụng được **4 trụ cột cốt lõi** gồm *Phân rã (Decomposition)*, *Nhận diện mẫu (Pattern Recognition)*, *Trừu tượng hóa (Abstraction)* và *Thiết kế thuật toán (Algorithm Design)* để mổ xẻ một vấn đề phức tạp.
3. Xác định rõ ràng một bài toán tin học theo mô hình chuẩn **Input – Process – Output (IPO)** kèm theo các điều kiện ràng buộc dữ liệu.
4. Thực hiện đầy đủ quy trình 5 bước chuyển hóa bài toán thực tế thành lời giải máy tính và đọc hiểu được đoạn giả mã cùng minh họa Python cơ bản đầu tiên.

---

## Liên tưởng đại dương

Ở độ sâu **`6.800m`** — ranh giới mở đầu của **Tầng Rãnh Đại Dương (Hadal Trench)**, đáy biển đột ngột sụt xuống thành những hẻm vực chữ V sâu thẳm và hẹp. Sóng vô tuyến từ mặt biển không thể xuyên tới đây; nếu tàu lặn tự hành AUV gặp một rặng đá ngầm hay luồng thủy nhiệt bất ngờ, trung tâm chỉ huy trên tàu mẹ không thể cầm tay lái điều khiển từ xa theo thời gian thực.

Làm thế nào một cỗ máy vô tri bằng hợp kim titan có thể tự mình hoàn thành sứ mệnh *"Khảo sát địa hình rãnh biển sâu 6.800m và quay về tàu mẹ an toàn"*? Câu trả lời không nằm ở lớp vỏ dày bao nhiêu centimet, mà nằm ở cách các kỹ sư con người đã "dạy" cho tàu cách giải quyết vấn đề từ trước khi thả xuống nước: chia sứ mệnh khổng lồ thành từng chặng nhỏ, lọc bỏ các yếu tố gây nhiễu, nhận ra quy luật địa hình lặp lại và lập sẵn kịch bản hành động chi tiết cho mọi tình huống. Phương pháp tư duy sắc bén đó chính là **Tư duy máy tính** — chiếc la bàn mở đường cho toàn bộ Chương 5.

---

## 1.1. Tư duy máy tính (Computational Thinking) là gì?

Nhiều người mới học tin học thường lầm tưởng rằng *"Tư duy máy tính là ép con người phải suy nghĩ khô khan, cứng nhắc giống như một chiếc máy tính"*. Thực tế hoàn toàn ngược lại!

Nhà khoa học máy tính Jeannette Wing định nghĩa: **Tư duy máy tính (Computational Thinking)** là quá trình tư duy của **con người** nhằm định hình một vấn đề và biểu diễn lời giải của vấn đề đó sao cho một tác nhân xử lý thông tin (có thể là máy tính, robot hoặc chính một con người khác) có thể thực hiện được một cách hiệu quả và không nhầm lẫn.

* **Máy tính rất nhanh nhưng không tự hiểu ngữ cảnh mơ hồ:** Máy tính có thể thực hiện hàng tỷ phép cộng mỗi giây, nhưng nếu bạn ra lệnh *"Hãy lặn xuống sâu vừa phải rồi chụp vài tấm ảnh đẹp"*, máy tính sẽ hoàn toàn tê liệt vì không biết *"vừa phải"* là bao nhiêu mét và thế nào là *"đẹp"*.
* **Con người giàu sáng tạo nhưng dễ mệt mỏi với việc lặp lại:** Nhờ Tư duy máy tính, con người đóng vai trò **kiến trúc sư** biến yêu cầu mơ hồ thành đặc tả chuẩn xác, rồi giao phần tính toán nặng nhọc cho máy tính thực thi.

> [!NOTE]
> **Tư duy máy tính dành cho mọi ngành nghề, không chỉ dân lập trình!** Dù bạn học Kinh tế (xây dựng công thức tự động phân loại khách hàng trên Excel), Y sinh (quy trình sàng lọc mẫu xét nghiệm), hay Ngôn ngữ học (xử lý văn bản hàng loạt), Tư duy máy tính đều giúp bạn làm việc có hệ thống, tránh bỏ sót trường hợp và tận dụng tối đa sức mạnh công nghệ.

---

## 1.2. Bốn trụ cột của Tư duy máy tính

Để giải quyết bất kỳ bài toán lớn nào mà không bị choáng ngợp, Khoa học máy tính dựa trên **4 trụ cột nền tảng** kết nối chặt chẽ với nhau:

```mermaid
flowchart TD
    P["Bài toán phức tạp ban đầu"] --> C1["1. Phân rã (Decomposition): Chia bài toán lớn thành các phần nhỏ dễ quản lý"]
    C1 --> C2["2. Nhận diện mẫu (Pattern Recognition): Tìm điểm tương đồng và quy luật lặp lại"]
    C2 --> C3["3. Trừu tượng hóa (Abstraction): Giữ lại thông số cốt lõi, lược bỏ chi tiết thừa"]
    C3 --> C4["4. Thiết kế thuật toán (Algorithm Design): Lập chuỗi bước thực hiện rõ ràng từ đầu đến cuối"]
    C4 --> S(["Lời giải chuẩn xác cho máy tính thực thi"])
```

### 1. Phân rã (Decomposition) — "Chia để trị"
Khi đối mặt với một nhiệm vụ đồ sộ, ta tách nó thành các mô-đun (bài toán con) nhỏ hơn, độc lập hơn cho đến khi từng phần đều đủ đơn giản để giải quyết ngay.
* **Trên tàu lặn `6.800m`:** Sứ mệnh *"Thám hiểm rãnh biển"* được phân rã thành 4 mô-đun: (1) Kiểm tra an toàn pin & áp suất trước khi lặn → (2) Điều hướng hạ độ sâu theo lộ trình → (3) Quét sonar thu thập dữ liệu đáy vực → (4) Xả dằn nổi lên và gửi tín hiệu định vị.
* **Trong học tập đại học:** Nhiệm vụ *"Tổ chức đêm nhạc gây quỹ câu lạc bộ"* được chia thành: Ban nội dung tiết mục, Ban truyền thông bán vé, Ban hậu cần âm thanh – ánh sáng và Ban tài chính thu chi.

### 2. Nhận diện mẫu (Pattern Recognition) — Tìm quy luật chung
Sau khi chia nhỏ bài toán, ta quan sát xem giữa các phần nhỏ (hoặc với những bài toán từng giải trước đây) có quy luật nào lặp đi lặp lại hay không. Nhận ra mẫu giúp ta dùng **một công thức chung** để giải hàng trăm trường hợp tương tự thay vì làm thủ công từng cái.
* **Trên tàu lặn `6.800m`:** Kỹ sư nhận thấy cứ lặn sâu thêm `10m` thì áp suất nước biển lại tăng thêm xấp xỉ `1 atm`. Quy luật tuyến tính này lặp lại ổn định suốt hành trình từ mặt biển xuống đáy rãnh.
* **Trong học tập đại học:** Khi tính điểm tổng kết cho 60 sinh viên trong lớp CSE122, quy tắc `Điểm tổng kết = Chuyên cần * 0.1 + Thực hành * 0.4 + Cuối kỳ * 0.5` lặp lại y hệt cho mọi dòng sinh viên.

### 3. Trừu tượng hóa (Abstraction) — Giữ cốt lõi, bỏ rườm rà
Trừu tượng hóa là nghệ thuật **tập trung vào những thông tin quyết định trực tiếp đến kết quả bài toán** và mạnh dạn loại bỏ các chi tiết trang trí không liên quan. Bản đồ tàu điện ngầm là ví dụ kinh điển của trừu tượng hóa: nó lược bỏ hình dáng cây cối, tòa nhà uốn lượn trên mặt đất và chỉ giữ lại các trạm dừng cùng tuyến nối giữa chúng.
* **Bài toán cần tính:** *"Tàu lặn đang ở độ sâu `2.000m`, lặn thẳng đứng xuống mục tiêu `6.800m` với vận tốc `40 m/phút`. Hỏi sau bao nhiêu phút tàu tới nơi?"*
* **Chi tiết cần giữ lại:** Độ sâu ban đầu (`2.000m`), độ sâu đích (`6.800m`), vận tốc lặn (`40 m/phút`).
* **Chi tiết cần lọc bỏ:** Tàu sơn màu vàng hay màu tím, thuyền trưởng tên gì, vỏ tàu sản xuất năm nào, bên ngoài có bao nhiêu con cá phát sáng bơi ngang qua.

### 4. Thiết kế thuật toán (Algorithm Design) — Viết kịch bản từng bước
Khi đã có các phần nhỏ rõ ràng, quy luật chung và bộ thông số cốt lõi, bước cuối cùng là sắp xếp các thao tác theo trình tự logic chặt chẽ: bước nào làm trước, bước nào làm sau, gặp tình huống đặc biệt thì xử lý thế nào.

| Trụ cột tư duy | Câu hỏi dẫn đường khi gặp bài toán mới | Ví dụ áp dụng khi quản lý chi tiêu cá nhân hàng tháng |
| :--- | :--- | :--- |
| **1. Phân rã** | Vấn đề này có thể tách thành những phần nhỏ nào? | Tách chi tiêu thành 4 nhóm: Tiền trọ cố định, Ăn uống, Đi lại học tập, Dự phòng phát sinh. |
| **2. Nhận diện mẫu** | Có quy luật hay công thức nào lặp lại không? | Nhận ra tuần nào chi phí ăn ngoài quá 3 bữa thì tổng chi tuần đó luôn vượt trần ngân sách. |
| **3. Trừu tượng hóa** | Thông số nào thực sự cần cho phép tính? | Chỉ cần lưu `Số tiền` và `Nhóm chi tiêu`; bỏ qua màu sắc hóa đơn hay tên nhân viên thu ngân. |
| **4. Thiết kế thuật toán** | Các bước cụ thể từ đầu đến cuối là gì? | Nhập thu nhập → Trừ khoản cố định → Chia đều số dư cho 30 ngày → Cảnh báo nếu ngày nào tiêu lố hạn mức. |

---

## 1.3. Xác định bài toán theo mô hình Input – Process – Output (IPO)

Trước khi viết bất kỳ dòng lệnh hay công thức nào, nguyên tắc bất di bất dịch trong Khoa học máy tính là phải **đặc tả bài toán** bằng mô hình 3 thành phần **IPO**:

1. **Input (Đầu vào):** Những dữ liệu nào được cung cấp cho bài toán? Kiểu dữ liệu của chúng là gì và **điều kiện hợp lệ** ra sao (ví dụ: độ sâu phải là số không âm, lượng pin từ `0` đến `100%`)?
2. **Process (Xử lý):** Quy tắc toán học, công thức vật lý hoặc các bước kiểm tra logic nào được dùng để biến đổi `Input` thành `Output`?
3. **Output (Đầu ra):** Kết quả cuối cùng cần trả về cho người dùng hoặc hệ thống điều khiển là gì, đơn vị tính và định dạng hiển thị như thế nào?

### Ví dụ thực tế: Bài toán giám sát năng lượng hành trình lặn trạm `6.800m`
> **Đề bài:** Tàu lặn tự hành đang ở độ sâu hiện tại `d_hien_tai` (mét) và cần lặn thẳng đứng xuống độ sâu mục tiêu `d_muc_tieu` (mét, với `d_muc_tieu >= d_hien_tai >= 0`) theo vận tốc không đổi `v` (mét/phút, `v > 0`). Biết mỗi phút vận hành tàu tiêu thụ `p_phut` phần trăm pin (`p_phut > 0`). Hãy tính **thời gian di chuyển `t` (phút)** và **lượng pin tiêu hao `pin_tieu_hao` (%)** cho chặng lặn này.

Bảng phân tích **IPO** chuẩn mực của bài toán:

| Thành phần IPO | Nội dung chi tiết | Điều kiện ràng buộc / Công thức |
| :--- | :--- | :--- |
| **Input** | • Độ sâu hiện tại: `d_hien_tai` (mét)<br>• Độ sâu mục tiêu: `d_muc_tieu` (mét)<br>• Vận tốc lặn: `v` (mét/phút)<br>• Mức hao pin mỗi phút: `p_phut` (%/phút) | • `0 <= d_hien_tai <= d_muc_tieu <= 11000`<br>• `v > 0`<br>• `p_phut > 0` |
| **Process** | 1. Tính quãng đường cần lặn thêm: `quang_duong = d_muc_tieu - d_hien_tai`<br>2. Tính thời gian lặn: `t = quang_duong / v`<br>3. Tính tổng lượng pin tiêu hao: `pin_tieu_hao = t * p_phut` | Đảm bảo cùng hệ đơn vị (`mét` và `phút`) trước khi chia. |
| **Output** | • Thời gian lặn dự kiến `t` (phút)<br>• Phần trăm pin tiêu hao `pin_tieu_hao` (%) | Làm tròn đến 1 hoặc 2 chữ số thập phân để hiển thị trên màn hình buồng lái. |

> [!WARNING]
> **Sai lầm phổ biến nhất của người mới học:** Nhảy vào viết công thức hoặc viết code ngay khi chưa kiểm tra **đơn vị đo** và **ràng buộc của Input**! Chẳng hạn nếu `d_muc_tieu` tính bằng *kilômét* còn vận tốc `v` tính bằng *mét/phút*, hoặc nếu `v = 0` (tàu đang đứng yên) mà thực hiện phép chia `quang_duong / v` thì chương trình sẽ sập ngay lập tức do lỗi chia cho `0`.

---

## 1.4. Quy trình 5 bước giải quyết bài toán trên máy tính

Khi đã nắm vững tư duy 4 trụ cột và mô hình IPO, mọi bài toán tin học từ nhỏ đến lớn đều được triển khai tuần tự qua **5 bước chuẩn kỹ thuật**:

1. **Bước 1 — Xác định bài toán (Problem Specification):** Đọc kỹ yêu cầu, lọc bỏ thông tin nhiễu (trừu tượng hóa) và lập bảng `Input – Process – Output` kèm điều kiện biên.
2. **Bước 2 — Thiết kế thuật toán (Algorithm Design):** Lựa chọn phương pháp giải và biểu diễn trình tự các bước bằng *Giả mã (Pseudocode)* hoặc *Lưu đồ khối (Flowchart)*.
3. **Bước 3 — Viết chương trình (Coding / Implementation):** Chuyển đổi bản thiết kế thuật toán sang một ngôn ngữ lập trình cụ thể (như Python, C++, JavaScript) hoặc công thức bảng tính.
4. **Bước 4 — Kiểm thử và gỡ lỗi (Testing & Debugging):** Chạy thử với nhiều bộ dữ liệu mẫu (bộ chuẩn, bộ biên, bộ bất thường) để đối chiếu kết quả thực tế với kết quả tính tay dự kiến.
5. **Bước 5 — Đánh giá, tối ưu và viết tài liệu (Optimization & Documentation):** Cải tiến để thuật toán chạy nhanh hơn, tốn ít bộ nhớ hơn và ghi chú rõ ràng để dễ bảo trì về sau.

### Minh họa từ Giả mã đến Python và Bảng vết dữ liệu

Hãy quan sát cách bài toán giám sát năng lượng tàu lặn ở mục `1.3` đi từ **Giả mã** sang **Python** ngắn gọn, trực quan:

**Bản thiết kế Giả mã (Pseudocode):**
```text
BEGIN
    INPUT d_hien_tai, d_muc_tieu, v, p_phut
    SET quang_duong = d_muc_tieu - d_hien_tai
    SET t = quang_duong / v
    SET pin_tieu_hao = t * p_phut
    OUTPUT t, pin_tieu_hao
END
```

**Đoạn mã minh họa Python tương ứng:**
> [!NOTE]
> **Giải thích nhanh ký hiệu cho người mới:** Trong đoạn minh họa bên dưới, dấu `=` là phép **gán giá trị** vào tên biến (ô nhớ tạm), `print(...)` dùng để in kết quả ra màn hình, còn `round(t, 2)` nghĩa là **làm tròn số `t` tới 2 chữ số thập phân**.

```python
# Bước 1: Nhận dữ liệu đầu vào (Input)
d_hien_tai = 2000.0   # Độ sâu hiện tại (m)
d_muc_tieu = 6800.0   # Độ sâu trạm Rãnh Đại Dương (m)
v = 40.0              # Vận tốc lặn (m/phút)
p_phut = 0.35         # Mức tiêu hao pin mỗi phút (%/phút)

# Bước 2: Xử lý tính toán theo công thức (Process)
quang_duong = d_muc_tieu - d_hien_tai
t = quang_duong / v
pin_tieu_hao = t * p_phut

# Bước 3: Xuất kết quả đầu ra (Output)
print("Thời gian lặn (phút):", round(t, 2))
print("Lượng pin tiêu hao (%):", round(pin_tieu_hao, 2))
```

**Bảng vết kiểm chứng dữ liệu qua từng bước (Data Trace):**

| Kịch bản thử nghiệm | `d_hien_tai` | `d_muc_tieu` | `v` | `p_phut` | `quang_duong` | Output `t` (phút) | Output `pin_tieu_hao` (%) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Ca 1: Lặn từ Tầng Vực Tối xuống `6.800m`** | `2000` | `6800` | `40` | `0.35` | `4800` | **`120.0`** | **`42.0%`** |
| **Ca 2: Hạ độ sâu ngắn quanh miệng vực** | `6500` | `6800` | `25` | `0.40` | `300` | **`12.0`** | **`4.8%`** |
| **Ca 3: Đã ở sẵn đúng độ sâu mục tiêu** | `6800` | `6800` | `40` | `0.35` | `0` | **`0.0`** | **`0.0%`** |

> [!TIP]
> **Mẹo vàng từ kỹ sư phần mềm:** Hãy dành **60% thời gian** cho Bước 1 (Xác định IPO) và Bước 2 (Thiết kế thuật toán trên giấy), bạn sẽ chỉ mất **20% thời gian** để gõ code và tiết kiệm được hàng giờ đồng hồ sửa lỗi hỗn loạn ở Bước 4!

---

## Tóm tắt nhanh tại trạm lặn

* **Tư duy máy tính (Computational Thinking)** là phương pháp con người phân tích và cấu trúc hóa lời giải sao cho máy tính (hoặc con người) có thể thực thi chính xác, hiệu quả.
* **Bốn trụ cột cốt lõi** luôn đi cùng nhau: **Phân rã** (chia nhỏ vấn đề) → **Nhận diện mẫu** (tìm quy luật lặp) → **Trừu tượng hóa** (lọc bỏ chi tiết thừa, giữ cốt lõi) → **Thiết kế thuật toán** (sắp xếp chuỗi bước logic).
* Mọi bài toán trước khi lập trình đều phải được làm rõ qua mô hình **IPO**: `Input` (dữ liệu vào + điều kiện hợp lệ), `Process` (quy tắc biến đổi), `Output` (kết quả đầu ra).
* **Quy trình 5 bước giải quyết bài toán** giúp tách biệt hoàn toàn giai đoạn *tư duy thiết kế lời giải* với giai đoạn *viết mã bằng một ngôn ngữ lập trình cụ thể*.

---

## Tự kiểm tra & Minh chứng hoàn thành

Hãy chọn phương án chính xác nhất cho 3 câu hỏi tình huống dưới đây, sau đó nhấp mở phần giải thích để tự đối chiếu tư duy của bạn:

### Câu 1: Khi thiết kế phần mềm tính tiền điện sinh hoạt hàng tháng cho ký túc xá sinh viên, bạn quyết định chỉ lưu trữ `Chỉ số công tơ đầu kỳ`, `Chỉ số công tơ cuối kỳ` và `Bảng bậc thang giá điện`, đồng thời bỏ qua các thông tin như *hãng sản xuất bóng đèn, màu sơn tường phòng và họ tên người ghi điện*. Bạn vừa áp dụng trụ cột nào của Tư duy máy tính?

- A. Phân rã (Decomposition)
- B. Nhận diện mẫu (Pattern Recognition)
- C. Trừu tượng hóa (Abstraction)
- D. Gỡ lỗi chương trình (Debugging)

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C. Trừu tượng hóa (Abstraction)**

* **Giải thích:** Trừu tượng hóa là kỹ năng giữ lại những thuộc tính thiết yếu quyết định trực tiếp đến kết quả bài toán (số điện tiêu thụ và đơn giá) và lược bỏ các chi tiết thực tế không ảnh hưởng đến phép tính (màu sơn phòng, hãng bóng đèn).
</details>

---

### Câu 2: Cho bài toán: *"Tính áp suất nước biển `P` (đơn vị atm) tác dụng lên vỏ tàu lặn ở độ sâu `h` (đơn vị mét), biết áp suất mặt biển là `1 atm` và cứ xuống sâu thêm `10m` thì áp suất tăng thêm `1 atm`"*. Cách xác định mô hình **IPO** nào sau đây là đầy đủ và chuẩn xác nhất?

- A. `Input`: Áp suất `P` | `Process`: `h = (P - 1) * 10` | `Output`: Độ sâu `h`
- B. `Input`: Độ sâu `h` (`h >= 0`, đơn vị mét) | `Process`: `P = 1 + h / 10` | `Output`: Áp suất `P` (đơn vị atm)
- C. `Input`: Độ sâu `h` và tên tàu lặn | `Process`: `P = h / 10` | `Output`: Tàu có an toàn hay không
- D. `Input`: `1 atm` và `10m` | `Process`: Cộng dồn áp suất | `Output`: Độ sâu tối đa của rãnh biển

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B. `Input`: Độ sâu `h` (`h >= 0`, đơn vị mét) | `Process`: `P = 1 + h / 10` | `Output`: Áp suất `P` (đơn vị atm)**

* **Giải thích:** Đại lượng thay đổi được cung cấp từ cảm biến cho bài toán là độ sâu `h` kèm điều kiện vật lý hợp lệ `h >= 0` (`Input`). Các giá trị `1 atm` và `10m` là hằng số vật lý cố định nằm ngay trong công thức biến đổi `P = 1 + h / 10` (`Process`, chú ý không quên cộng `1 atm` áp suất khí quyển tại mặt biển như phương án C bị thiếu). Kết quả trả ra là áp suất `P` (`Output`).
</details>

---

### Câu 3: Vì sao trong quy trình 5 bước giải quyết bài toán trên máy tính, người ta luôn yêu cầu thực hiện bước **Thiết kế thuật toán** trước khi **Viết chương trình (Coding)**?

- A. Vì máy tính chỉ hiểu được lưu đồ vẽ trên giấy chứ không hiểu được ngôn ngữ Python.
- B. Vì thiết kế thuật toán giúp kiểm chứng tính đúng đắn về mặt logic và luồng xử lý độc lập với cú pháp ngôn ngữ lập trình, tránh việc vừa viết code vừa sửa đi sửa lại cấu trúc bài toán.
- C. Vì khi đã vẽ lưu đồ xong thì không bao giờ cần phải kiểm thử chương trình ở Bước 4 nữa.
- D. Vì giả mã chạy nhanh gấp đôi mã nguồn Python trên CPU.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B.**

* **Giải thích:** Giả mã và lưu đồ là công cụ dành cho con người tư duy và rà soát logic trước khi chạm vào cú pháp chi tiết của một ngôn ngữ lập trình. Tách bạch bước thiết kế giúp phát hiện sớm các lỗ hổng tư duy ngay từ trên bản vẽ, tương tự như kiến trúc sư phải chốt bản vẽ kết cấu tàu lặn trước khi thợ cơ khí bắt đầu cắt hàn thép.
</details>
