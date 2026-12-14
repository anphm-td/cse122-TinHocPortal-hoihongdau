---
id: ch5-02
chapterId: ch5
order: 2
title: "Biểu diễn thuật toán bằng giả mã và lưu đồ"
shortTitle: "Giả mã & Lưu đồ khối"
summary: "Nắm vững 5 đặc trưng sống còn của thuật toán, bộ ký hiệu lưu đồ khối chuẩn quốc tế ISO 5807 và quy tắc viết giả mã mạch lạc song song Python tại độ sâu 7.600m."
status: published
badge: Bài học
badgeVariant: info
tags: [Lưu đồ thuật toán, Giả mã, Pseudocode, ISO 5807, Đặc trưng thuật toán]
videoUrl: ""
videoCaption: "Video • Biểu diễn thuật toán bằng giả mã và lưu đồ"
videoDuration: "12:00"
practiceId: TH-ALG01
rememberTitle: Ghi nhớ
rememberText: "Thuật toán hợp lệ phải đạt đủ 5 đặc trưng (Đầu vào/Đầu ra, Xác định, Hữu hạn, Đúng đắn, Hiệu quả); lưu đồ chuẩn ISO 5807 dùng Oval (Bắt đầu/Kết thúc), Hình bình hành (Nhập/Xuất), Hình chữ nhật (Xử lý) và Hình thoi (Quyết định có đủ nhãn Đúng/Sai)."
readingTime: "12 phút"
scrollTarget: "90%"
oceanLayer: "TẦNG 5 • RÃNH ĐẠI DƯƠNG"
depth: "7.600m"
---

# Bài 02: Biểu diễn thuật toán bằng giả mã và lưu đồ

 **TẦNG 5 • RÃNH ĐẠI DƯƠNG (6.000–11.000m)** | Chương 5 • Tư duy thuật toán

 **Thời gian đọc:** 12 phút | **Độ sâu trạm học:** `7.600m` | **Chủ đề:** Tư duy thuật toán | **Điều kiện hoàn thành:** Đọc tối thiểu 12 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

1. **Cách học hiệu quả tại trạm `7.600m`:** Tập trung ghi nhớ hình dáng và chức năng chuẩn quốc tế của **4 khối cơ bản trong Lưu đồ (Flowchart)** — tuyệt đối không dùng lẫn hình chữ nhật (tính toán) với hình bình hành (nhập/xuất) hay hình thoi (kiểm tra điều kiện).
2. **Thực hành đối chiếu song song:** Ở mục `2.3` và `2.4`, hãy đặt ngón tay dò theo mũi tên trên lưu đồ đồng thời đối chiếu sang từng dòng giả mã để hiểu cách hai ngôn ngữ thiết kế này ánh xạ 1–1 với nhau.
3. **Minh chứng hoàn thành trên TinHocPortal:** Đọc tích lũy tối thiểu **12 phút**, cuộn đạt tối thiểu **90% trang** và hoàn thành **3 câu hỏi tự kiểm tra** cuối bài trước khi bước vào **Thực hành `TH-ALG01` (`7.800m`)**.

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:

1. Phát biểu chính xác khái niệm **Thuật toán (Algorithm)** và kiểm tra được một quy trình bất kỳ có thỏa mãn **5 đặc trưng sống còn** của thuật toán hay không.
2. Nhận biết và sử dụng đúng chuẩn quốc tế các khối ký hiệu của **Lưu đồ (Flowchart)**: *Khối giới hạn (Oval)*, *Khối nhập/xuất (Hình bình hành)*, *Khối xử lý (Hình chữ nhật)*, *Khối quyết định (Hình thoi)* và *Mũi tên luồng thực thi*.
3. Viết được **Giả mã (Pseudocode)** mạch lạc, thụt lề rõ ràng, độc lập với ngôn ngữ lập trình để mô tả lời giải bài toán.
4. Chuyển đổi qua lại nhuần nhuyễn giữa mô tả ngôn ngữ tự nhiên, lưu đồ khối, giả mã và đoạn chương trình Python đơn giản.

---

## Liên tưởng đại dương

Con tàu của chúng ta đã hạ độ sâu xuống **`7.600m`**, tiến sâu vào lòng hẻm vực tối thẳm. Trong phòng thiết kế tàu lặn quốc tế trên mặt biển, nhóm dự án gồm nhà hải dương học người Pháp, kỹ sư cơ khí vỏ chịu áp người Nhật và lập trình viên nhúng người Việt cùng hợp tác xây dựng **hệ thống xả dằn nổi khẩn cấp** khi áp suất vượt ngưỡng an toàn. Nhà hải dương học không biết đọc code C++, còn lập trình viên lại khó nắm bắt một bản mô tả văn xuôi dài hàng chục trang dễ gây hiểu lầm.

Để không xảy ra bất kỳ sai sót chết người nào ở độ sâu `7.600m`, cả đội sử dụng hai "bản hải đồ chung" mang tính toàn cầu của ngành Khoa học máy tính: **Lưu đồ khối (Flowchart)** để nhìn thấu toàn bộ nhánh rẽ quyết định bằng hình ảnh trực quan, và **Giả mã (Pseudocode)** để diễn đạt từng bước tính toán gãy gọn như kịch bản điều hành. Nắm vững hai công cụ này, bạn có thể trình bày ý tưởng thuật toán với bất kỳ kỹ sư hay hệ thống nào trên thế giới!

---

## 2.1. Thuật toán là gì và 5 đặc trưng sống còn

**Thuật toán (Algorithm — hay Giải thuật)** là một **dãy hữu hạn các bước chỉ dẫn rõ ràng, xác định và có trình tự**, sao cho khi thực hiện theo đúng các bước đó trên bộ dữ liệu đầu vào (`Input`), ta thu được kết quả đầu ra mong muốn (`Output`) sau một khoảng thời gian hữu hạn.

Không phải cứ viết ra một danh sách các gạch đầu dòng thì đều được gọi là thuật toán! Một quy trình chỉ thực sự là **thuật toán hợp lệ** khi thỏa mãn trọn vẹn **5 đặc trưng sống còn** sau đây:

| STT | Đặc trưng cốt lõi | Ý nghĩa bản chất | Ví dụ VI PHẠM (Không phải thuật toán) | Ví dụ ĐẠT CHUẨN (Thuật toán chuẩn) |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Đầu vào & Đầu ra** *(Input / Output)* | Có `0` hoặc nhiều dữ liệu đầu vào xác định, và **bắt buộc phải tạo ra ít nhất `1` kết quả đầu ra** trả lời cho bài toán. | Tính toán ngầm trong bộ nhớ xong rồi tắt máy mà không xuất ra bất kỳ kết quả hay tín hiệu điều khiển nào. | Nhập độ sâu `h` → Xuất ra màn hình giá trị áp suất `P` (đơn vị `atm`). |
| **2** | **Tính xác định** *(Definiteness)* | Mỗi bước phải đơn nghĩa, tường minh tuyệt đối; hai người (hoặc hai máy) đọc cùng một bước phải thực hiện giống hệt nhau. | *"Nêm một chút muối vừa ăn"* hoặc *"Nếu gần chạm đáy thì giảm tốc độ kha khá"*. | *"Nếu khoảng cách tới đáy `< 50m` thì giảm vận tốc xuống đúng `5 m/phút`"*. |
| **3** | **Tính hữu hạn / dừng** *(Finiteness)* | Thuật toán bắt buộc phải **dừng lại sau một số hữu hạn bước**, không được rơi vào vòng lặp vô tận không lối thoát. | *"Lặp lại: Cộng thêm `1` vào `x` cho đến khi `x` lớn nhất có thể"* (tập số nguyên không có số lớn nhất!). | *"Tăng độ sâu thêm `100m` mỗi bước, dừng ngay khi độ sâu đạt `7.600m`"*. |
| **4** | **Tính đúng đắn** *(Correctness)* | Với **mọi** bộ dữ liệu đầu vào hợp lệ theo đặc tả, thuật toán luôn cho kết quả đầu ra đúng với yêu cầu bài toán. | Công thức tính trung bình cộng hai số viết nhầm thành `a + b / 2` (thiếu ngoặc đơn nên chia `b` cho `2` trước). | Viết đúng thứ tự ưu tiên toán học: `trung_binh = (a + b) / 2`. |
| **5** | **Tính hiệu quả** *(Effectiveness)* | Mỗi thao tác phải khả thi bằng năng lực tính toán thực tế, đồng thời tốn ít thời gian chạy và bộ nhớ nhất có thể. | Tìm một trang từ điển dày `1.000` trang bằng cách lật từng trang từ trang `1` đến cuối. | Mở ngay chính giữa cuốn từ điển để loại bỏ một nửa số trang ở mỗi bước. |

> [!IMPORTANT]
> **Ghi nhớ nhanh 5 tiêu chuẩn vàng:** Một thuật toán chuẩn mực phải trả lời trọn vẹn 5 chữ: **Rõ đầu – ra đích** (*Input/Output*), **Không mơ hồ** (*Tính xác định*), **Biết điểm dừng** (*Tính hữu hạn*), **Luôn cho đáp số chuẩn** (*Tính đúng đắn*) và **Tiết kiệm nguồn lực** (*Tính hiệu quả*).

---

## 2.2. Biểu diễn trực quan bằng Lưu đồ khối (Flowchart)

**Lưu đồ (Flowchart — hay Sơ đồ khối)** là phương pháp dùng các hình học tiêu chuẩn quốc tế (ISO 5807) nối với nhau bằng các mũi tên định hướng để biểu diễn luồng đi của dữ liệu và quyết định từ lúc bắt đầu đến khi kết thúc thuật toán.

### Bộ 5 ký hiệu Lưu đồ chuẩn quốc tế cần thuộc lòng

| Tên khối chức năng | Hình dạng chuẩn quốc tế | Cú pháp Mermaid minh họa | Quy tắc sử dụng bắt buộc |
| :--- | :--- | :--- | :--- |
| **1. Khối Giới hạn** *(Terminal)* | **Hình Oval / Elip bo tròn** | `A(["Bắt đầu"])` | Chỉ dùng để đánh dấu điểm **Bắt đầu** (có 1 mũi tên đi ra) và **Kết thúc** (có mũi tên đi vào, không có mũi tên đi ra). |
| **2. Khối Nhập / Xuất** *(Input / Output)* | **Hình Bình hành** | `B[/"Nhập độ sâu h"/]` | Dùng khi **nhận dữ liệu từ bên ngoài** (bàn phím, cảm biến) hoặc **hiển thị/xuất kết quả** ra màn hình, loa cảnh báo. |
| **3. Khối Xử lý** *(Process)* | **Hình Chữ nhật** | `C["Tính P = 1 + h / 10"]` | Dùng cho mọi phép **gán giá trị, tính toán công thức số học** hoặc thay đổi trạng thái biến nội bộ. |
| **4. Khối Quyết định** *(Decision)* | **Hình Thoi** | `D{"P > 800 ?"}` | Chứa một **biểu thức điều kiện đúng/sai**. Bắt buộc phải có ít nhất **2 mũi tên đi ra** ghi rõ nhãn `Đúng` (`True`/`Yes`) và `Sai` (`False`/`No`). |
| **5. Đường luồng** *(Flowline)* | **Mũi tên có hướng** (`→`) | `A --> B` | Chỉ rõ thứ tự thực hiện từ bước này sang bước kế tiếp; không để đường nối thiếu đầu mũi tên. |

### Ví dụ Lưu đồ thực tế: Hệ thống kiểm soát áp suất vỏ tàu ở độ sâu `7.600m`
> **Bài toán:** Cảm biến gửi về độ sâu hiện tại `h` (mét). Hệ thống tính áp suất tác dụng lên vỏ tàu theo công thức gần đúng `P = 1 + h / 10` (atm). Biết giới hạn chịu đựng an toàn thường trực của buồng quan sát là `800 atm`:
> * Nếu `P > 800`, hệ thống phát lệnh `"CẢNH BÁO ĐỎ: Xả dằn nổi khẩn cấp!"`.
> * Ngược lại (`P <= 800`), hệ thống hiển thị `"Áp suất an toàn: Tiếp tục hành trình"` và xuất kèm giá trị `P`.

```mermaid
flowchart TD
    Start(["Bắt đầu"]) --> InputH[/"Nhập độ sâu h (mét)"/]
    InputH --> CalcP["Tính áp suất: P = 1 + h / 10"]
    CalcP --> CheckP{"P > 800 ?"}
    CheckP -- "Đúng (True)" --> Alert[/"Xuất: CẢNH BÁO ĐỎ - Xả dằn nổi khẩn cấp!"/]
    CheckP -- "Sai (False)" --> Safe[/"Xuất: Áp suất an toàn & giá trị P"/]
    Alert --> Stop(["Kết thúc"])
    Safe --> Stop
```

> [!WARNING]
> **Ba lỗi vẽ Lưu đồ thường bị trừ điểm nhiều nhất trong bài thi & thực hành:**
> 1. Quên ghi nhãn **`Đúng` / `Sai`** trên hai nhánh đi ra từ khối Hình thoi (`Decision`), khiến người đọc không biết nhánh nào chạy khi điều kiện thỏa mãn.
> 2. Viết phép tính `P = 1 + h / 10` vào nhầm khối Hình bình hành (vốn chỉ dành cho Nhập/Xuất).
> 3. Để "nhánh treo lơ lửng" — tức là có một nhánh xuất kết quả xong nhưng quên nối mũi tên về khối `Kết thúc`.

---

## 2.3. Biểu diễn mạch lạc bằng Giả mã (Pseudocode)

Khi thuật toán dài tới vài chục bước, việc vẽ lưu đồ trên giấy có thể tốn nhiều diện tích. Lúc này, các kỹ sư ưa chuộng **Giả mã (Pseudocode)** — cách viết thuật toán bằng ngôn ngữ gần gũi với tiếng Việt/tiếng Anh đời thường nhưng tuân theo cấu trúc từ khóa và quy tắc thụt lề chặt chẽ như mã lập trình thật.

### 4 quy tắc viết Giả mã sạch và chuẩn mực
1. **Viết IN HOA các từ khóa điều khiển** để nổi bật cấu trúc thuật toán: `BEGIN`, `END`, `INPUT`, `OUTPUT`, `SET` (hoặc ký hiệu gán `<-`), `IF ... THEN ... ELSE ... ENDIF`, `WHILE ... DO ... ENDWHILE`, `FOR ... ENDFOR`.
2. **Mỗi dòng chỉ viết duy nhất một thao tác rõ ràng** (không nhồi nhét cả nhập, tính toán và xuất lên cùng một dòng).
3. **Thụt đầu dòng (Indentation) đồng nhất 4 dấu cách** cho các câu lệnh nằm bên trong khối `BEGIN...END` hoặc bên trong nhánh `IF`/`ELSE`/`WHILE` để nhìn ngay được phạm vi khối lệnh.
4. **Không sa đà vào cú pháp lặt vặt của một ngôn ngữ cụ thể** (không cần dấu chấm phẩy `;` cuối dòng như C++, không cần khai báo thư viện phức tạp).

### Bảng đối chiếu 3 góc nhìn: Tự nhiên – Giả mã – Python
Cùng xét bài toán kiểm soát áp suất ở mục `2.2`, hãy xem sự chuyển hóa mượt mà giữa ba cách diễn đạt:

| Mô tả ngôn ngữ tự nhiên | Bản thiết kế Giả mã (Pseudocode) | Mã thực thi Python |
| :--- | :--- | :--- |
| **Bước 1:** Đọc độ sâu `h` từ cảm biến.<br>**Bước 2:** Tính áp suất `P` bằng `1` cộng với `h` chia `10`.<br>**Bước 3:** Kiểm tra xem `P` có vượt quá `800` không.<br>• Nếu có: Phát thông báo xả dằn khẩn cấp.<br>• Nếu không: Báo an toàn kèm giá trị `P`.<br>**Bước 4:** Kết thúc quy trình. | `BEGIN`<br>&nbsp;&nbsp;&nbsp;&nbsp;`INPUT h`<br>&nbsp;&nbsp;&nbsp;&nbsp;`SET P = 1 + h / 10`<br>&nbsp;&nbsp;&nbsp;&nbsp;`IF P > 800 THEN`<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`OUTPUT "CẢNH BÁO ĐỎ: Xả dằn nổi khẩn cấp!"`<br>&nbsp;&nbsp;&nbsp;&nbsp;`ELSE`<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`OUTPUT "Áp suất an toàn:", P`<br>&nbsp;&nbsp;&nbsp;&nbsp;`ENDIF`<br>`END` | `h = float(input("Nhập độ sâu h: "))`<br>`P = 1 + h / 10`<br>`if P > 800:`<br>&nbsp;&nbsp;&nbsp;&nbsp;`print("CẢNH BÁO ĐỎ: Xả dằn nổi khẩn cấp!")`<br>`else:`<br>&nbsp;&nbsp;&nbsp;&nbsp;`print("Áp suất an toàn:", P)` |

---

## 2.4. Ví dụ tổng hợp toàn diện: Giải bài toán cân bằng van điều áp (`a * x + b = 0`)

Để thấy rõ sức mạnh của Lưu đồ và Giả mã trong việc **không bỏ sót trường hợp đặc biệt**, ta xét bài toán kinh điển: Giải phương trình bậc nhất một ẩn `a * x + b = 0` (ứng dụng tìm thời gian mở van `x` sao cho độ chênh áp `a * x + b` bằng `0`).

Nhiều người vội vàng viết ngay `x = -b / a` mà quên mất: **Nếu `a = 0` thì phép chia cho `0` sẽ làm treo hệ thống!** Thuật toán thỏa mãn *Tính đúng đắn* bắt buộc phải xét đủ các kịch bản của `a` và `b`:

### Lưu đồ khối đầy đủ mọi trường hợp

```mermaid
flowchart TD
    Start(["Bắt đầu"]) --> InAB[/"Nhập hai hệ số a, b"/]
    InAB --> CheckA{"a == 0 ?"}
    CheckA -- "Sai (a khác 0)" --> CalcX["Tính nghiệm duy nhất: x = -b / a"]
    CalcX --> OutX[/"Xuất nghiệm x"/]
    CheckA -- "Đúng (a bằng 0)" --> CheckB{"b == 0 ?"}
    CheckB -- "Đúng (b bằng 0)" --> OutInf[/"Xuất: Phương trình vô số nghiệm"/]
    CheckB -- "Sai (b khác 0)" --> OutNone[/"Xuất: Phương trình vô nghiệm"/]
    OutX --> EndNode(["Kết thúc"])
    OutInf --> EndNode
    OutNone --> EndNode
```

### Giả mã chuẩn và Code Python tương ứng

```text
BEGIN
    INPUT a, b
    IF a == 0 THEN
        IF b == 0 THEN
            OUTPUT "Phương trình có vô số nghiệm"
        ELSE
            OUTPUT "Phương trình vô nghiệm"
        ENDIF
    ELSE
        SET x = -b / a
        OUTPUT "Phương trình có nghiệm duy nhất x =", x
    ENDIF
END
```

> [!NOTE]
> **Giải thích nhanh ký hiệu cho người mới:** Với phương trình bậc nhất `ax + b = 0`, ký hiệu `==` dùng để **so sánh bằng** (khác với `=` là gán giá trị), `if / else` là rẽ nhánh **Nếu / Ngược lại**, và `round(x, 4)` là làm tròn nghiệm `x` đến 4 chữ số thập phân.

```python
# Minh họa Python giải phương trình bậc nhất a * x + b = 0 an toàn tuyệt đối
a = 0.0
b = 15.0

if a == 0:
    if b == 0:
        print("Phương trình có vô số nghiệm")
    else:
        print("Phương trình vô nghiệm")
else:
    x = -b / a
    print("Nghiệm duy nhất x =", round(x, 4))
```

### Bảng vết kiểm chứng cả 3 nhánh của Lưu đồ

| Ca kiểm chứng | Input `a` | Input `b` | Kết quả tại `a == 0 ?` | Kết quả tại `b == 0 ?` | Đường đi trên Lưu đồ | Output xuất ra |
| :--- | :---: | :---: | :---: | :---: | :--- | :--- |
| **Ca 1: Chuẩn** | `2` | `-10` | `Sai` | *(Không xét)* | Nhánh trái → Tính `x = 10 / 2` | `Nghiệm duy nhất x = 5.0` |
| **Ca 2: Suy biến 1** | `0` | `0` | `Đúng` | `Đúng` | Nhánh phải → Nhánh Đúng | `Phương trình có vô số nghiệm` |
| **Ca 3: Suy biến 2** | `0` | `15` | `Đúng` | `Sai` | Nhánh phải → Nhánh Sai | `Phương trình vô nghiệm` |

> [!TIP]
> **Khi nào nên chọn Lưu đồ, khi nào nên chọn Giả mã?**
> * Dùng **Lưu đồ (Flowchart)** khi bạn muốn thuyết trình quy trình cho cả nhóm hoặc kiểm tra trực quan các nhánh rẽ điều kiện để đảm bảo không nhánh nào bị bỏ quên.
> * Dùng **Giả mã (Pseudocode)** khi thuật toán có nhiều bước tính toán liên tiếp và bạn muốn chuyển thẳng sang mã nguồn Python/C++ nhanh nhất (gần như mỗi dòng giả mã tương ứng 1 dòng code!).

---

## Tóm tắt nhanh tại trạm lặn

* **Thuật toán** là dãy hữu hạn các bước rõ ràng biến `Input` thành `Output`, bắt buộc hội tụ đủ **5 đặc trưng**: *Đầu vào/Đầu ra*, *Tính xác định*, *Tính hữu hạn (dừng)*, *Tính đúng đắn* và *Tính hiệu quả*.
* **Lưu đồ khối (Flowchart)** sử dụng 4 hình cơ bản chuẩn ISO: **Oval** (Bắt đầu/Kết thúc), **Hình bình hành** (Nhập/Xuất), **Hình chữ nhật** (Xử lý/Tính toán) và **Hình thoi** (Rẽ nhánh điều kiện có đủ nhánh `Đúng` và `Sai`).
* **Giả mã (Pseudocode)** biểu diễn thuật toán bằng từ khóa điều khiển in hoa (`BEGIN`, `INPUT`, `SET`, `IF...THEN...ELSE...ENDIF`, `OUTPUT`, `END`) và thụt lề phân cấp rõ ràng, không lệ thuộc vào cú pháp riêng của bất kỳ ngôn ngữ lập trình nào.
* Một thiết kế thuật toán tốt phải lường trước các trường hợp suy biến (như hệ số chia bằng `0`) ngay trên bản vẽ lưu đồ/giả mã.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Một sinh viên viết quy trình hướng dẫn robot lấy mẫu trầm tích đáy biển như sau: *"Bước 1: Hạ cánh tay robot xuống gần mặt bùn. Bước 2: Kẹp với lực vừa đủ mạnh để không làm vỡ mẫu đá mềm. Bước 3: Thu cánh tay về khoang chứa"*. Quy trình này vi phạm đặc trưng sống còn nào của thuật toán?

- A. Tính hữu hạn / dừng (Finiteness)
- B. Tính xác định (Definiteness)
- C. Không có đầu ra (Output)
- D. Có quá nhiều bước xử lý

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B. Tính xác định (Definiteness)**

* **Giải thích:** Các cụm từ *"gần mặt bùn"* và *"lực vừa đủ mạnh"* hoàn toàn mơ hồ, cảm tính và đa nghĩa đối với bộ vi xử lý của robot. Để đảm bảo **Tính xác định**, chỉ dẫn phải quy ra con số đo lường cụ thể (ví dụ: *"Hạ cánh tay cách đáy `5 cm`, kẹp với lực tối đa `12 Newton`"*).
</details>

---

### Câu 2: Trong chuẩn Lưu đồ khối quốc tế (Flowchart), nếu bạn cần kiểm tra điều kiện `"Dung lượng pin < 20% ?"` để quyết định cho tàu lặn nổi lên hay tiếp tục khảo sát, bạn BẮT BUỘC phải đặt biểu thức điều kiện đó vào khối hình nào?

- A. Hình Chữ nhật (Rectangle)
- B. Hình Bình hành (Parallelogram)
- C. Hình Thoi (Diamond) với hai mũi tên đi ra ghi rõ nhãn `Đúng` và `Sai`
- D. Hình Oval bo tròn (Terminal)

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C. Hình Thoi (Diamond) với hai mũi tên đi ra ghi rõ nhãn `Đúng` và `Sai`**

* **Giải thích:** Theo chuẩn ISO 5807, mọi phép kiểm tra điều kiện rẽ nhánh đều đặt trong **Hình thoi (Decision)** và phải chỉ rõ hướng rẽ cho cả hai kết quả logic `Đúng` (`True`) và `Sai` (`False`). Hình chữ nhật chỉ dùng để tính toán/gán giá trị, còn hình bình hành dùng để nhập/xuất dữ liệu.
</details>

---

### Câu 3: Đọc đoạn Giả mã sau và cho biết kết quả `OUTPUT` xuất ra màn hình khi người dùng nhập `so_gio_oxy = 6` và `so_thuy_thu = 3`:
```text
BEGIN
    INPUT so_gio_oxy, so_thuy_thu
    SET dinh_muc = so_gio_oxy / so_thuy_thu
    IF dinh_muc >= 3 THEN
        OUTPUT "Đủ oxy dự phòng"
    ELSE
        OUTPUT "Thiếu oxy - Cần nổi sớm"
    ENDIF
END
```

- A. `Đủ oxy dự phòng`
- B. `Thiếu oxy - Cần nổi sớm`
- C. Xuất cả hai dòng thông báo
- D. Báo lỗi phép chia cho `0`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B. `Thiếu oxy - Cần nổi sớm`**

* **Giải thích:** Với `so_gio_oxy = 6` và `so_thuy_thu = 3`, bước xử lý tính được `dinh_muc = 6 / 3 = 2`. Tại khối kiểm tra `dinh_muc >= 3`, biểu thức `2 >= 3` mang giá trị **Sai (`False`)**, do đó luồng thực thi bỏ qua nhánh `THEN` và rẽ vào nhánh `ELSE`, xuất ra `"Thiếu oxy - Cần nổi sớm"`.
</details>
