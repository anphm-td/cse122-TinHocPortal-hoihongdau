---
id: ch3-06
chapterId: ch3
order: 6
title: "Dịch vụ đám mây và cộng tác trực tuyến"
shortTitle: "Dịch vụ đám mây & Cộng tác trực tuyến"
summary: "Hiểu bản chất Điện toán đám mây (IaaS, PaaS, SaaS), phân quyền chia sẻ an toàn (Viewer, Commenter, Editor), Version History, toán tử tìm kiếm học thuật nâng cao và nguyên tắc cộng tác trực tuyến."
status: published
badge: Bài học
badgeVariant: info
tags: ["Cloud Computing", "IaaS", "PaaS", "SaaS", "Google Drive", "Search Operators", "Netiquette"]
videoUrl: ""
videoCaption: "Video bài giảng • Dịch vụ đám mây và cộng tác trực tuyến"
videoDuration: "10:00"
practiceId: TH-NET03
rememberTitle: Ghi nhớ
rememberText: "Cloud gồm IaaS (hạ tầng), PaaS (nền tảng) và SaaS (phần mềm dùng ngay); áp dụng phân quyền tối thiểu Viewer/Commenter/Editor; toán tử site: và filetype: viết liền không dấu cách."
readingTime: "10 phút"
scrollTarget: "90%"
---

# Bài 06: Dịch vụ đám mây và cộng tác trực tuyến

**Thời gian đọc:** 10 phút | **Chủ đề:** Mạng máy tính & Internet | **Điều kiện hoàn thành:** Đọc tối thiểu 10 phút & cuộn 90% bài học

---

## Hướng dẫn học và minh chứng hoàn thành

Nhờ hạ tầng mạng và các giao thức truyền thông đã tìm hiểu từ Bài 01 đến Bài 05, người học ngày nay không còn phụ thuộc vào một ổ cứng đơn lẻ mà có thể lưu trữ dữ liệu, tìm kiếm học liệu và làm việc nhóm trực tuyến từ mọi thiết bị. Để hoàn thành bài học cuối của Chương 3:

- **Nắm vững bản chất Điện toán đám mây (`Cloud Computing`)** và 3 mô hình dịch vụ `IaaS`, `PaaS`, `SaaS`.
- **Thực hành tư duy phân quyền an toàn** khi chia sẻ dữ liệu trên Google Drive / Microsoft OneDrive.
- **Thành thạo bộ toán tử tìm kiếm học thuật nâng cao** (`site:`, `filetype:`, `"..."`, `-`) để lọc tài liệu chính xác.
- **Hoàn thành 3 câu hỏi tự kiểm tra** và cuộn đọc đạt tối thiểu **90%** bài học.

---

## Mục tiêu bài học

Sau khi học xong bài này, người học có thể:

1. Giải thích được khái niệm **Điện toán đám mây (Cloud Computing)** và phân biệt 3 mô hình dịch vụ cốt lõi: **IaaS, PaaS và SaaS** qua các ví dụ quen thuộc.
2. Tổ chức đồng bộ dữ liệu và áp dụng đúng **3 cấp độ phân quyền chia sẻ (`Viewer`, `Commenter`, `Editor`)** trên nền tảng lưu trữ đám mây (Google Drive / OneDrive).
3. Kết hợp linh hoạt các **toán tử tìm kiếm nâng cao** (`"..."`, `site:`, `filetype:`, `-`, `OR`) để truy xuất tài liệu học thuật uy tín nhanh gấp nhiều lần cách gõ từ khóa thông thường.
4. Phối hợp hiệu quả giữa hai phương thức **cộng tác trực tuyến đồng bộ (`Synchronous`)** và **bất đồng bộ (`Asynchronous`)** trong làm việc nhóm đại học.

---

## Bối cảnh ứng dụng thực tế

Khi thực hiện đồ án học phần hoặc nghiên cứu khoa học sinh viên, một nhóm gồm 5 thành viên thường gặp hàng loạt vấn đề nếu làm việc theo cách truyền thống: gửi qua lại hàng chục phiên bản tệp `BaoCao_Final_SuaLan3.docx`, mất dữ liệu khi laptop hỏng ổ cứng, hoặc tốn hàng giờ lọc tài liệu học thuật giữa hàng nghìn trang quảng cáo. Nhờ các **Trung tâm dữ liệu (`Data Centers`)** kết nối tốc độ cao, **Điện toán đám mây và Cộng tác trực tuyến** cho phép nhiều thành viên ở các địa điểm khác nhau cùng biên tập một tài liệu theo thời gian thực, kiểm soát lịch sử chỉnh sửa và quản trị quyền truy cập chặt chẽ chỉ qua trình duyệt web.

---

## 6.1. Điện toán đám mây (`Cloud Computing`) và 3 mô hình dịch vụ cốt lõi

**Điện toán đám mây (`Cloud Computing`)** là mô hình cung cấp tài nguyên máy tính theo nhu cầu qua mạng Internet — bao gồm máy chủ ảo, không gian lưu trữ, cơ sở dữ liệu, mạng và phần mềm ứng dụng — thay vì người dùng phải tự mua sắm máy chủ vật lý hay cài đặt cục bộ nặng nề trên máy cá nhân.

Thực chất, dữ liệu trên "đám mây" được lưu trữ kèm nhiều bản sao dự phòng tại các **Trung tâm dữ liệu (`Data Centers`)** quy mô lớn của Google Cloud, Amazon Web Services (AWS), Microsoft Azure... kết nối với thiết bị người dùng thông qua hạ tầng mạng Internet tốc độ cao.

### Ba mô hình dịch vụ đám mây cốt lõi: `IaaS`, `PaaS` và `SaaS`
Có thể liên tưởng việc sử dụng tài nguyên tính toán với nhu cầu **di chuyển bằng ô tô**: tự mua xe riêng (*On-Premises*) đòi hỏi tự lo gara, bảo dưỡng và cầm lái; còn sử dụng dịch vụ Đám mây có 3 mức độ thuê trọn gói tăng dần:

| Mô hình | Tên đầy đủ | Phần nhà cung cấp lo sẵn | Phần người dùng quản lý | Đối tượng sử dụng chính & Ví dụ điển hình |
| :--- | :--- | :--- | :--- | :--- |
| **`IaaS`** | *Infrastructure as a Service* (Hạ tầng như một dịch vụ) | Máy chủ vật lý, ổ cứng, mạng, điện dự phòng, ảo hóa (*tương tự thuê xe tự lái*). | Tự cài hệ điều hành (Linux/Windows Server), cấu hình bảo mật và cài phần mềm. | Kỹ sư hệ thống, quản trị mạng (`AWS EC2`, `Google Compute Engine`, `Azure Virtual Machines`). |
| **`PaaS`** | *Platform as a Service* (Nền tảng như một dịch vụ) | Lo sẵn từ phần cứng, hệ điều hành đến môi trường chạy mã nguồn & cơ sở dữ liệu (*tương tự gọi xe công nghệ chọn điểm đến*). | Chỉ cần viết mã nguồn ứng dụng và quản lý dữ liệu nghiệp vụ của mình. | Lập trình viên phát triển Web/App (`Google Firebase`, `Render`, `Vercel`, `Heroku`, `Azure App Service`). |
| **`SaaS`** | *Software as a Service* (Phần mềm như một dịch vụ) | **Lo trọn gói 100% từ A–Z.** Phần mềm chạy sẵn ngay trên trình duyệt web hoặc ứng dụng (*tương tự sử dụng tàu điện công cộng*). | Chỉ cần đăng nhập tài khoản và sử dụng trực tiếp cho học tập, công việc. | **Mọi người dùng cuối & sinh viên**: `Google Docs`, `Gmail`, `Microsoft 365 Online`, `Canva`, `Figma`, `Zoom`. |

```mermaid
flowchart LR
    IAAS["IaaS (Thuê hạ tầng máy ảo): AWS EC2, Azure VM"] -->|"Đóng gói thêm Hệ điều hành & Runtime"| PAAS["PaaS (Thuê nền tảng chạy ứng dụng): Firebase, Vercel"]
    PAAS -->|"Hoàn thiện thành phần mềm dùng ngay"| SAAS["SaaS (Phần mềm trực tuyến cho mọi người): Google Drive, Canva, Figma, Office 365"]
```

> [!NOTE]
> Nhờ mô hình **SaaS**, khi nhóm sinh viên cùng thiết kế slide thuyết trình trên **Canva** hoặc soạn báo cáo trên **Google Docs**, mọi thay đổi đều tự động lưu liên tục lên đám mây — ngay cả khi máy tính đột ngột sập nguồn, bạn đăng nhập trên thiết bị khác vẫn giữ nguyên toàn bộ nội dung vừa chỉnh sửa.

---

## 6.2. Lưu trữ đồng bộ và nguyên tắc phân quyền chia sẻ trên Đám mây

Khi sử dụng **Google Drive** hoặc **Microsoft OneDrive (kèm tài khoản `.edu.vn` của sinh viên)**, việc chia sẻ liên kết công khai ở chế độ *"Bất kỳ ai có đường liên kết đều có thể chỉnh sửa"* là nguyên nhân phổ biến khiến bài tập nhóm bị xóa nhầm hoặc hỏng định dạng trước hạn nộp bài.

Hãy tuân thủ **Nguyên tắc đặc quyền tối thiểu (`Principle of Least Privilege`)** qua 3 vai trò phân quyền chuẩn mực:

| Cấp quyền chia sẻ | Tên trên Google Drive / OneDrive | Quyền hạn cụ thể | Khi nào nên cấp quyền này? |
| :--- | :--- | :--- | :--- |
| **1. Người xem (`Viewer`)** | *Người xem / Can view* | Chỉ được đọc nội dung; có thể tải về/in (trừ khi chủ sở hữu khóa tính năng tải xuống). Không thể sửa hay xóa bản gốc. | Khi gửi **bài nộp cuối cùng cho giảng viên**, chia sẻ tài liệu tham khảo cho cả lớp hoặc công bố biểu mẫu đọc thông tin. |
| **2. Người nhận xét (`Commenter`)** | *Người nhận xét / Can comment* | Đọc nội dung, gắn ghi chú góp ý bên lề (`Comment`) hoặc đề xuất chỉnh sửa (`Suggesting`) mà không ghi đè trực tiếp lên văn bản gốc. | Khi nhờ **nhóm trưởng, cố vấn học tập hoặc bạn phản biện** đọc duyệt bản thảo và góp ý sửa bài. |
| **3. Người chỉnh sửa (`Editor`)** | *Người chỉnh sửa / Can edit* | Toàn quyền thêm, sửa, xóa nội dung văn bản; trong thư mục dùng chung còn có thể thêm/di chuyển tệp tin. | **Chỉ cấp riêng theo địa chỉ email cụ thể** cho đúng các thành viên trực tiếp cùng biên soạn trong nhóm. |

### Quy tắc tổ chức thư mục và lịch sử phiên bản (`Version History`)
- **Quy tắc sao lưu `3-2-1`**: Với khóa luận hay đồ án quan trọng, duy trì ít nhất **3 bản dữ liệu**, lưu ở **2 loại phương tiện khác nhau** (ổ cứng máy tính + đám mây hoặc ổ cứng ngoài), trong đó có **1 bản lưu tách biệt ngoài địa điểm làm việc (offsite)** trên Cloud (Google Drive / OneDrive) để phòng hỏng ổ cứng hoặc mã độc tống tiền.
- **Khôi phục bằng Lịch sử phiên bản (`Version History`)**: Trên Google Docs/Sheets/Slides và Word Online, nếu thành viên vô tình xóa mất nhiều trang báo cáo, hãy mở menu **`Tệp (File) → Lịch sử phiên bản (Version history)`** để xem rõ thời điểm và người chỉnh sửa, đồng thời khôi phục lại phiên bản hoàn chỉnh trước đó chỉ bằng một thao tác.

---

## 6.3. Kỹ thuật tìm kiếm học thuật nâng cao với Search Operators

Thay vì nhập câu tìm kiếm dài và chung chung như *"tìm giáo trình mạng máy tính pdf của các trường đại học"* dễ trả về nhiều trang quảng cáo, bạn nên sử dụng **Toán tử tìm kiếm nâng cao (`Google Search Operators`)** để lọc chính xác theo định dạng tệp và tên miền học thuật uy tín:

| Toán tử cú pháp | Chức năng lọc thông tin | Ví dụ câu lệnh tìm kiếm thực tế | Giải thích kết quả thu được |
| :--- | :--- | :--- | :--- |
| **`"cụm từ chính xác"`** | Bắt buộc xuất hiện đúng nguyên văn cụm từ theo đúng thứ tự trong dấu ngoặc kép. | `"chuyển mạch gói" giao thức TCP` | Loại bỏ mọi trang chỉ có từ rời rạc *"chuyển"*, *"mạch"*, *"gói"*; chỉ giữ trang có đúng thuật ngữ chuyên ngành `"chuyển mạch gói"`. |
| **`site:<tên_miền>`** | Giới hạn kết quả chỉ nằm trong một website hoặc một đuôi tên miền tổ chức uy tín (`.edu.vn`, `.edu`, `.gov.vn`, `.org`). | `"mạng máy tính" site:edu.vn` hoặc `"computer networks" site:.edu` | Chỉ lấy nguồn tài liệu từ hệ thống các trường đại học `.edu.vn` hoặc `.edu` (viết liền sau dấu `:`, không có dấu cách). |
| **`filetype:<đuôi_file>`** | Chỉ tìm các tệp tài liệu tải được có định dạng chỉ định (`pdf`, `pptx`, `docx`, `xlsx`, `csv`). | `"mạng máy tính" giáo trình filetype:pdf` | Trả về trực tiếp các đường dẫn tệp `.pdf` giáo trình thay vì các trang bài viết HTML thông thường. |
| **`-từ_khóa`** (Dấu trừ) | **Loại trừ** mọi kết quả có chứa từ khóa không mong muốn đứng ngay sau dấu `-`. | `python cơ bản -trăn -rắn -quảng_cáo` | Lọc sạch các trang sinh học hoặc bài viết quảng cáo khi tìm tài liệu ngôn ngữ lập trình Python. |
| **`OR`** (Viết IN HOA) | Tìm các trang chứa một trong hai khái niệm tương đương nhau. | `"điện toán đám mây" OR "cloud computing" site:.edu.vn filetype:pdf` | Tổng hợp cả giáo trình tiếng Việt lẫn bài giảng tiếng Anh dạng PDF từ các trường đại học tại Việt Nam. |

> [!TIP]
> **Quy tắc cú pháp quan trọng khi gõ toán tử tìm kiếm:** Tuyệt đối **không đặt khoảng trắng** ngay sau dấu hai chấm `:` hoặc dấu trừ `-`. Viết chuẩn là `site:.edu.vn filetype:pdf -baitap` (nếu gõ thừa dấu cách thành `site: .edu.vn`, công cụ tìm kiếm sẽ coi đó là từ khóa thông thường và mất tác dụng lọc). Bên cạnh Google Search, hãy kết hợp **[Google Scholar](https://scholar.google.com)** để tra cứu bài báo khoa học có trích dẫn chuẩn APA/IEEE.

---

## 6.4. Quy tắc cộng tác trực tuyến chuyên nghiệp: Đồng bộ và Bất đồng bộ

Làm việc nhóm hiệu quả trong môi trường đại học và doanh nghiệp dựa trên sự phối hợp nhịp nhàng giữa hai phương thức giao tiếp trực tuyến:

```mermaid
flowchart TD
    COLLAB["Cộng tác nhóm trực tuyến hiệu quả"] --> SYNC["1. Cộng tác Đồng bộ (Synchronous - Cùng thời điểm)"]
    COLLAB --> ASYNC["2. Cộng tác Bất đồng bộ (Asynchronous - Lệch thời điểm)"]

    SYNC --> S1["Công cụ: Họp Google Meet, Zoom, Microsoft Teams, cùng chỉnh sửa trực tiếp"]
    SYNC --> S2["Phù hợp khi: Chốt đề tài nhanh, giải quyết bất đồng, tổng duyệt thuyết trình"]

    ASYNC --> A1["Công cụ: Bình luận trên Google Docs, bảng việc Trello/Notion, Email, Git"]
    ASYNC --> A2["Phù hợp khi: Nghiên cứu sâu, viết báo cáo dài, đọc phản biện kỹ không làm ngắt mạch tập trung"]
```

### 4 quy tắc ứng xử số (`Netiquette`) nâng cao hiệu suất làm việc nhóm:
1. **Chuẩn bị chương trình họp rõ ràng**: Trước buổi họp đồng bộ (`Meet/Zoom`), gửi trước nội dung trọng tâm (`Agenda`) và kết thúc cuộc họp bằng biên bản phân công rõ `Ai làm gì – Hạn chót ngày giờ nào`.
2. **Đặt tên tệp và thư mục nhất quán**: Thay vì đặt tên `Bao cao cuoi cung sua lan 3 that su cuoi.docx`, hãy chuẩn hóa theo quy ước `CSE122_Nhom04_BaoCaoMangMayTinh_v1.2_20261204.pdf`.
3. **Sử dụng chế độ Đề xuất (`Suggesting`) và Bình luận gắn thẻ (`@email`)**: Khi góp ý vào phần biên soạn của thành viên khác trên Google Docs, bật chế độ *Suggesting* thay vì xóa trực tiếp nội dung gốc.
4. **Kiểm tra quyền truy cập trước khi nộp liên kết**: Trước khi dán đường dẫn Google Drive/OneDrive lên hệ thống LMS nộp cho giảng viên, hãy mở thử liên kết đó trong **Cửa sổ ẩn danh (`Ctrl + Shift + N`)** để chắc chắn không xuất hiện lỗi *"Bạn cần quyền truy cập (Access Denied)"*.

> [!IMPORTANT]
> Nhiều sinh viên bị mất điểm đáng tiếc khi nộp bài qua liên kết Google Drive nhưng quên cấp quyền **Viewer (Người xem)** cho giảng viên. Thao tác kiểm tra liên kết bằng cửa sổ ẩn danh (`Incognito`) mất chưa đến `10 giây` nhưng giúp loại bỏ hoàn toàn sự cố này.

---

## Tóm tắt trọng tâm bài học

- **Điện toán đám mây (`Cloud Computing`)** cung cấp hạ tầng, nền tảng và phần mềm qua Internet theo 3 mô hình: **`IaaS`** (thuê máy ảo/hạ tầng), **`PaaS`** (thuê nền tảng triển khai ứng dụng) và **`SaaS`** (sử dụng ngay phần mềm trực tuyến như Google Docs, Canva, Microsoft 365).
- Khi chia sẻ dữ liệu đám mây, luôn áp dụng nguyên tắc đặc quyền tối thiểu: **`Viewer`** (chỉ xem), **`Commenter`** (nhận xét/đề xuất) và **`Editor`** (chỉnh sửa trực tiếp), kết hợp **Lịch sử phiên bản (`Version History`)** để bảo vệ tài liệu nhóm.
- Bộ toán tử tìm kiếm **`"cụm từ"`**, **`site:`**, **`filetype:`**, **`-từ_loại_trừ`** và **`OR`** giúp truy xuất chính xác giáo trình, báo cáo PDF từ các trường đại học và cơ quan uy tín.
- Kết hợp hài hòa **cộng tác đồng bộ** (họp trực tiếp chốt quyết định nhanh) và **cộng tác bất đồng bộ** (viết chung tài liệu, gắn thẻ nhận xét có cấu trúc) là kỹ năng làm việc nhóm thiết yếu trong môi trường số.

---

## Tự kiểm tra & Minh chứng hoàn thành

### Câu 1: Hàng ngày bạn mở trình duyệt truy cập trực tiếp vào Google Docs để soạn tiểu luận và dùng Canva để thiết kế slide thuyết trình mà không cần tự thuê máy chủ hay tự cài đặt cơ sở dữ liệu. Google Docs và Canva thuộc mô hình dịch vụ đám mây nào?
- A. `IaaS` (Infrastructure as a Service)
- B. `PaaS` (Platform as a Service)
- C. `SaaS` (Software as a Service – Phần mềm như một dịch vụ)
- D. Mạng cục bộ `PAN` không cần Internet

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: C. `SaaS` (Software as a Service – Phần mềm như một dịch vụ)**

**Giải thích:** Các ứng dụng hoàn chỉnh phục vụ trực tiếp người dùng cuối qua trình duyệt/ứng dụng như Google Docs, Gmail, Canva, Figma, Microsoft 365 Online đều là đại diện tiêu biểu của mô hình **`SaaS`** — nhà cung cấp quản trị toàn bộ hạ tầng, nền tảng và phần mềm phía sau.
</details>

### Câu 2: Bạn muốn tìm các tài liệu định dạng tệp `PDF` có chứa chính xác cụm từ `"an toàn mạng"` nhưng CHỈ lấy từ các trang web giáo dục tại Việt Nam có đuôi `.edu.vn`. Cú pháp tìm kiếm nào dưới đây viết ĐÚNG chuẩn nhất?
- A. `an toàn mạng site: .edu.vn file: pdf`
- B. `"an toàn mạng" site:.edu.vn filetype:pdf`
- C. `"an toàn mạng" -site:.edu.vn -filetype:pdf`
- D. `site=edu.vn & pdf="an toàn mạng"`

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B. `"an toàn mạng" site:.edu.vn filetype:pdf`**

**Giải thích:** Dấu ngoặc kép `"an toàn mạng"` giữ nguyên cụm từ chính xác; `site:.edu.vn` giới hạn trong các tên miền giáo dục Việt Nam và `filetype:pdf` lọc riêng tệp PDF (cả hai toán tử đều viết liền ngay sau dấu hai chấm `:`, không có khoảng trắng). Phương án C có dấu `-` sẽ loại bỏ hoàn toàn `.edu.vn` và `.pdf`.
</details>

### Câu 3: Nhóm bạn hoàn thành bản thảo báo cáo trên Google Docs và muốn gửi liên kết nhờ sinh viên khóa trên đọc góp ý nhận xét bên lề nhưng đảm bảo không làm thay đổi nội dung gốc của nhóm. Bạn nên cấp quyền nào?
- A. `Editor` (Người chỉnh sửa) cho bất kỳ ai trên Internet.
- B. `Commenter` (Người nhận xét).
- C. Chuyển quyền Chủ sở hữu (`Transfer ownership`).
- D. Khóa hoàn toàn không cho mở xem tài liệu.

<details>
<summary>Xem đáp án & giải thích</summary>

**Đáp án đúng: B. `Commenter` (Người nhận xét).**

**Giải thích:** Quyền **`Commenter` (Người nhận xét)** được thiết kế đúng cho kịch bản đọc duyệt và phản biện: người được chia sẻ có thể đọc toàn văn, gắn khung bình luận (`Comment`) hoặc đề xuất sửa (`Suggestion`) để nhóm xem xét chấp nhận hay từ chối, trong khi nội dung gốc được bảo vệ an toàn.
</details>

---

**Điều hướng Chương 3:** [⬅️ Bài 05: Công cụ chẩn đoán mạng](./ch3-05-cong-cu-chan-doan-mang-va-kiem-tra-ket-noi.md) | [Thực hành TH-NET03: Tìm kiếm học thuật & Không gian đám mây ➡️](../practices/TH-NET03.md)
