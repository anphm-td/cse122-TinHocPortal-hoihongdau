# Third-Party Open Source Licenses — TinHocPortal

TinHocPortal tích hợp các thư viện mã nguồn mở sau để vận hành phòng thí nghiệm và mô phỏng ứng dụng thực tế phía trình duyệt (100% static bundle, không lệ thuộc CDN ngoài):

| Thư viện / Gói | Mục đích sử dụng | Giấy phép | Trạng thái | Nguồn |
| :--- | :--- | :--- | :--- | :--- |
| **Driver.js (`driver.js`)** | Hướng dẫn spotlight từng bước (Chế độ Học / Tự làm) | MIT | Đang tích hợp (Đợt 0) | https://github.com/kamranahmedse/driver.js |
| **Univer Sheets (`@univerjs/presets`, `@univerjs/preset-sheets-core`)** | Trình bảng tính Excel thực tế (Ribbon, Formula Bar, 400+ hàm) | Apache-2.0 | Đang tích hợp (Đợt 1A) | https://github.com/dream-num/univer |
| **SheetJS CE (`xlsx`)** | Đọc/ghi tệp `.xlsx` và `.csv` phía trình duyệt | Apache-2.0 | Đang tích hợp (Đợt 1A) | https://git.sheetjs.com/sheetjs/sheetjs |
| **Mermaid (`mermaid`)** | Dựng biểu đồ kỹ thuật và lưu đồ trong bài giảng | MIT | Đang sử dụng (`js/vendor/mermaid.min.js`) | https://github.com/mermaid-js/mermaid |
| **SuperDoc (`superdoc`)** | Trình soạn thảo `.docx` gốc OOXML (Track Changes, Comments, Export) | AGPL-3.0 | Đang tích hợp (Đợt 1B) | https://github.com/Harbour-Enterprises/superdoc |
| **Konva (`konva`)** | Canvas thiết kế Slide kéo-thả & Slide Master tương tác | MIT | Đang tích hợp (Đợt 1C) | https://github.com/konvajs/konva |
| **PptxGenJS (`pptxgenjs`)** | Xuất tệp `.pptx` phía trình duyệt | MIT | Đang tích hợp (Đợt 1C) | https://github.com/gitbrent/PptxGenJS |
| **Xterm.js (`@xterm/xterm`, `@xterm/addon-fit`)** | Trình giả lập dòng lệnh Terminal/PowerShell/CLI mạng | MIT | Đang tích hợp (Đợt 2) | https://github.com/xtermjs/xterm.js |
| **CodeMirror 6 (`@codemirror/*`)** | Trình soạn thảo mã, HTTP Headers, giả mã & Python | MIT | Đang tích hợp (Đợt 2–3) | https://github.com/codemirror/dev |
| **JSZip (`jszip`)** | Nén và kiểm thử tệp `.zip` phía trình duyệt | MIT | Đang tích hợp (Đợt 2) | https://github.com/Stuk/jszip |
| **OTPAuth (`otpauth`) & `qrcode` & `zxcvbn-ts`** | Xác thực 2FA TOTP thực tế và kiểm định độ mạnh mật khẩu | MIT | Đang tích hợp (Đợt 3) | https://github.com/hectorm/otpauth |
| **LogicFlow (`@logicflow/core`, `@logicflow/extension`)** | Trình vẽ lưu đồ khối kéo-thả chuẩn Draw.io | Apache-2.0 | Đang tích hợp (Đợt 3) | https://github.com/didi/LogicFlow |
| **Skulpt (`skulpt`)** | Trình thông dịch Python nhập môn chạy trên trình duyệt | MIT | Đang tích hợp (Đợt 3) | https://github.com/skulpt/skulpt |

> **Lưu ý tuân thủ giấy phép:** Dự án TinHocPortal được phát hành công khai mã nguồn mở trên GitHub; khi tích hợp các thư viện mang giấy phép **AGPL-3.0** (`SuperDoc`, `PPTist`), toàn bộ mã nguồn tương ứng và các chỉnh sửa liên quan đều được công khai đầy đủ theo điều khoản AGPL-3.0.
