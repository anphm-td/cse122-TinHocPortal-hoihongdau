# Hệ thống Giáo trình 2 Phiên bản • CSE122 Tin học đại cương (TinHocPortal)

Thư mục `curriculum/` lưu trữ trọn vẹn học liệu môn **CSE122 • Tin học đại cương** (`3` tín chỉ · `45` tiết · `5` chương · `38` bài giảng · `24` bài thực hành · `5` bài kiểm tra cuối chương · `1` bài thi tổng kết cuối kỳ + Capstone) dưới **2 phiên bản song song độc lập**, dùng chung 100% chuẩn đầu ra (`CLO1–CLO5`), khung kiến thức kỹ thuật và cấu trúc định danh bài học (`ch1-01`..`ch5-06`, `TH-W01`..`TH-ALG03`).

---

## 1. Kiến trúc 2 phiên bản (`ocean-themed` vs `standard`)

```text
curriculum/
├── README.md                          # Tài liệu kiến trúc & hướng dẫn build/kiểm định
├── deep-cs-metadata.json              # Siêu dữ liệu sư phạm DEEP-CS v2.0 song ngữ chế độ (5 chương · 38 bài · 4 bài Miễn trừ 3 phút)
├── ocean-themed/                      # Phiên bản 1: Có chủ đề Đại dương (0–11.000m)
│   ├── CURRICULUM.md                  # Đề cương + Bản đồ 5 tầng biển + Dữ liệu Card Figma
│   ├── chapters/ch1-readme.md..ch5-readme.md
│   ├── lessons/ch1-01-*.md..ch5-06-*.md          (38 bài giảng Markdown)
│   ├── practices/TH-*.md + ch*-practices.json    (24 bài thực hành chi tiết + metadata)
│   ├── quizzes/ch*-quiz.json + final-exam.json   (5 Đấu Trùm + 1 Thi cuối kỳ)
│   └── db.ocean-themed.json           # CSDL JSON biên dịch sẵn cho TinHocPortal Web
└── standard/                          # Phiên bản 2: Thuần học thuật Đại học (0% chủ đề biển)
    ├── CURRICULUM.md                  # Đề cương học phần chuẩn Đại học CSE122
    ├── chapters/ch1-readme.md..ch5-readme.md
    ├── lessons/ch1-01-*.md..ch5-06-*.md          (38 bài giảng thuần học thuật)
    ├── practices/TH-*.md + ch*-practices.json    (24 bài thực hành bối cảnh đại học/doanh nghiệp)
    ├── quizzes/ch*-quiz.json + final-exam.json   (5 Kiểm tra chương + 1 Thi cuối kỳ)
    └── db.standard.json               # CSDL JSON thuần học thuật cho LMS chuẩn
```

---

## 2. Bảng so sánh tính năng 2 phiên bản

| Tiêu chí | Phiên bản `ocean-themed` (Chủ đề Đại dương) | Phiên bản `standard` (Thuần học thuật) |
| :--- | :--- | :--- |
| **Mục đích sử dụng** | Giao diện game hóa TinHocPortal (Figma + Web LMS), tăng hứng thú tự học cho sinh viên năm nhất. | Đào tạo chính quy đại học, xuất bản/in ấn giáo trình, tích hợp LMS truyền thống không gamification. |
| **Khung sư phạm** | Hành trình lặn 5 tầng đại dương (`0–11.000m`), mỗi bài có mục *Liên tưởng đại dương*. | 5 tầng kiến trúc Khoa học Máy tính, mỗi bài có mục *Bối cảnh ứng dụng thực tế*. |
| **Nội dung chuyên môn** | 100% chuẩn CSE122: Word Styles/Mail Merge (`Alt+F9`), Excel `IF`/`VLOOKUP`/Pivot Table, PowerPoint, Von Neumann/CLI/VM-Container, TCP/IP/DNS-URL/DevTools/Cloud, CIA/Phishing/MFA/VPN/3-2-1/Đạo đức AI, Tư duy thuật toán/Lưu đồ/Python/Trace Table/Testing. | **Đồng nhất 100% độ sâu kỹ thuật**, công thức, sơ đồ Mermaid, mã nguồn và chuẩn đầu ra `CLO1–CLO5` với bản `ocean-themed`. |
| **Đánh giá cuối chương** | **Đấu Trùm cuối chương** (`100 HP`, `3` bình oxy, 5 sinh vật Trùm chuẩn), 10/15 câu, 15 phút, đạt ≥ `7/10`. | **Kiểm tra cuối chương** thuần học thuật (`boss: null`), 10/15 câu, 15 phút, đạt ≥ `7/10`. |
| **Dự án Capstone cuối kỳ** | `TH-FINAL-01`: *Báo cáo Chiến dịch Thám hiểm 11.000m TinHocPortal* (3 nhiệm vụ, rubric 10đ). | `TH-FINAL-01`: *Hệ thống Báo cáo & Phân tích Học vụ Khoa CNTT* (3 nhiệm vụ, rubric 10đ). |
| **Metadata chương trong DB** | Có `tierLabel`, `oceanZone`, `oceanZoneName`, `depthRange`, `creature`, `pedagogicalBridge` và `deepCs` (nhánh `ocean`). | Metadata thuần học thuật (`moduleLabel`, `csLayer`, `clo`, `pedagogicalGoal`) và `deepCs` (nhánh `standard`), **0 trường đại dương**. |
| **Phương pháp DEEP-CS v2.0** | Đầy đủ 4 nhịp (`① Chạm → ② Đoán → ③ Làm → ④ Neo`), Hiệu chuẩn 2 trục, Điểm gãy ẩn dụ đại dương → Notional Machine, DAG + Miễn trừ Sonar 3 phút + Tự tạo lộ trình, Nhật ký Lặn & Ôn tập `1–3–7–21` ngày. | Đồng nhất 100% cơ chế sư phạm DEEP-CS v2.0 (4 nhịp, Hiệu chuẩn 2 trục, Điểm gãy ví dụ → Notional Machine, DAG + Miễn trừ Tiền đề 3 phút + Lộ trình cá nhân, Nhật ký Học tập & Ôn tập `1–3–7–21` ngày) trong văn phong thuần học thuật. |
| **Kiểm định độ sạch chủ đề** | Kiểm định đầy đủ schema, liên kết `lessonId`/`practiceId`, không trùng câu hỏi, đủ `deepCs`. | Kiểm định đầy đủ schema + đủ `deepCs` nhánh `standard` + **Theme Purity Lint** tự động quét 100% file `.md`/`.json` (gồm cả `db.standard.json`) đảm bảo 0 từ khóa đại dương/gamification. |

---

## 2.5. Tích hợp Phương pháp Sư phạm DEEP-CS v2.0 (`curriculum/deep-cs-metadata.json`)

Cả hai phiên bản giáo trình CSE122 đều được tích hợp đồng bộ phương pháp **DEEP-CS v2.0** (tham chiếu `docs/02`, `docs/07`, `docs/08`) thông qua tệp nguồn chung `curriculum/deep-cs-metadata.json` — khi biên dịch bằng `scripts/import_lessons.py`, bản `standard` chỉ nhận nhánh văn bản thuần học thuật và bản `ocean-themed` nhận nhánh chủ đề biển sâu:

1. **Vòng lặp học tập 4 Nhịp tinh gọn (`① Chạm → ② Đoán → ③ Làm → ④ Neo`):** Ánh xạ trực tiếp lên cả `38` bài học (`ch1-01`..`ch5-06`) gắn tầng trừu tượng `depthZone` (`Z1`–`Z4`), mức `schulteLevel` (`Atoms` → `Macro Structure`) và pha `primmStage` (`Pre-code` → `System Transfer`).
2. **Hiệu chuẩn 2 trục chống Ảo giác hiểu bài:** Nhịp `② Đoán` kết hợp dự đoán kết quả trước khi đối chiếu với thang độ tự tin `1–5`, phân loại 4 trạng thái (*Thành thạo hiệu chuẩn*, *Ảo giác hiểu bài*, *Thành thạo còn mong manh*, *Khoảng trống đã nhận diện*) — các ca *Tự tin cao + Sai* được ưu tiên lưu vào Nhật ký và đặt lịch ôn nóng `T+1d`.
3. **Điểm gãy ẩn dụ → Notional Machine (`metaphorBreakpoint`):** Mỗi bài học chỉ rõ giới hạn nơi ẩn dụ bề mặt không còn đúng và chuyển sang cơ chế thực thi lõi chính xác của máy tính.
4. **Đồ thị ràng buộc DAG + Kiểm tra miễn trừ 3 phút + Tự tạo lộ trình cá nhân:** 5 chương nối theo tiền đề cứng `hardGates` (`max fan-in ≤ 2`, `ch1` mở mặc định) kèm nhánh gợi ý mềm `softLinks`, `3` tuyến học gợi ý (`recommendedRoutes`) và `4` bài **Kiểm tra miễn trừ 3 phút** (`ch2`..`ch5`, mỗi bài gồm `2` câu *Predict* + `1` câu *Quick-Fix*, đạt `≥ 80%` mở khóa ngay không phải học lại phần đã vững).
5. **Ôn tập ngắt quãng `1–3–7–21` ngày (`spacedRecall`):** Mỗi bài đi kèm bài tập chuyển giao mới (*Transfer Prompt*) kích hoạt theo hàm duy trì trí nhớ $R(t) = e^{-t/S}$ (ngưỡng nhắc ôn $R(t) < 0{,}75$).

---

## 3. Hướng dẫn biên dịch & kiểm định (`scripts/import_lessons.py`)

Công cụ `scripts/import_lessons.py` viết bằng **Python 3.8+ stdlib thuần** (không cần cài thư viện ngoài, an toàn UTF-8 trên Windows/macOS/Linux) và hỗ trợ render Markdown nâng cao (`mermaid`, GitHub Alerts `[!TIP]`/`[!NOTE]`/`[!IMPORTANT]`/`[!WARNING]`, thẻ `<details><summary>` tự kiểm tra, tự động nạp `contentMd`/`contentHtml` từ `practices/TH-*.md`).

### 3.1. Biên dịch cả 2 phiên bản & đồng bộ `db.json` gốc (Khuyên dùng)

```bash
python scripts/import_lessons.py --edition all
```

Lệnh trên sẽ:
1. Build `curriculum/ocean-themed/db.ocean-themed.json`.
2. Build `curriculum/standard/db.standard.json`.
3. Đồng bộ `db.json` ở thư mục gốc từ phiên bản mặc định `ocean-themed`.

### 3.2. Kiểm định toàn diện cả 2 phiên bản + Theme Purity Lint

```bash
python scripts/import_lessons.py --validate --edition all
```

Quá trình `--validate --edition all` kiểm tra:
- Cấu trúc chuẩn cho cả `db.ocean-themed.json`, `db.standard.json` và `db.json` gốc:
  - Đúng `5` chương (`ch1`..`ch5`), khớp `lessonCount`, `publishedCount`, `practiceCount`.
  - Đúng `38` bài giảng (`ch1`: 13, `ch2`: 6, `ch3`: 7, `ch4`: 6, `ch5`: 6) với đầy đủ trường bắt buộc và HTML hợp lệ.
  - Đúng `24` bài thực hành (`ch1`: 11, `ch2`: 3, `ch3`: 4, `ch4`: 3, `ch5`: 3), có `contentMd`/`contentHtml` và `rubric` tổng đúng `10` điểm.
  - Đúng `5` bài kiểm tra chương (`15` câu ngân hàng / `10` câu đề chuẩn / `15` phút / đạt `7/10`).
  - Đúng `1` bài thi cuối kỳ `quiz-final` (`25` câu = `5` câu/chương / `40` phút / đạt `18/25` = `72%` + `practicalCapstone` 3 nhiệm vụ, rubric tổng `10` điểm).
  - **0 câu hỏi trùng lặp** (cả mã ID lẫn nội dung câu hỏi) trên toàn bộ đề chương, thi cuối kỳ và 4 bài kiểm tra miễn trừ.
  - Đủ siêu dữ liệu **DEEP-CS v2.0** (`data["deepCs"]`, `ch["deepCs"]` trên 5 chương, `lesson["deepCs"]` trên 38 bài học, `4` bài `exemptionChecks` cho `ch2..ch5` mỗi bài đúng `2` Predict + `1` Quick-Fix đạt ngưỡng `80%`, `3` tuyến `recommendedRoutes` hợp lệ theo DAG).
- **Theme Purity Lint** trên toàn bộ thư mục `curriculum/standard/` (`.md` & `.json`) và `db.standard.json`: phát hiện và báo chính xác tệp + số dòng nếu sót bất kỳ thuật ngữ đại dương/gamification nào.

### 3.3. Chọn phiên bản cụ thể nạp vào `db.json` gốc

Mặc định web TinHocPortal đọc tệp `db.json` tại thư mục gốc repository. Bạn có thể chuyển đổi phiên bản đang chạy trên web chỉ bằng một lệnh:

- **Nạp phiên bản Có chủ đề Đại dương (`ocean-themed`) vào `db.json` gốc:**
  ```bash
  python scripts/import_lessons.py --edition ocean-themed --sync-root
  ```
- **Nạp phiên bản Thuần học thuật (`standard`) vào `db.json` gốc:**
  ```bash
  python scripts/import_lessons.py --edition standard --sync-root
  ```
- **Chỉ build riêng 1 phiên bản (không chạm `db.json` gốc):**
  ```bash
  python scripts/import_lessons.py --edition ocean-themed
  python scripts/import_lessons.py --edition standard
  ```
- **Kiểm định riêng 1 phiên bản:**
  ```bash
  python scripts/import_lessons.py --validate --edition ocean-themed
  python scripts/import_lessons.py --validate --edition standard
  ```
- **Tương thích ngược với thư mục `content/` cũ (Legacy):**
  ```bash
  python scripts/import_lessons.py --edition legacy
  python scripts/import_lessons.py --validate --edition legacy
  ```

---

## 4. Danh mục 2 Đề cương chi tiết

- **Phiên bản Đại dương:** [`curriculum/ocean-themed/CURRICULUM.md`](./ocean-themed/CURRICULUM.md)
- **Phiên bản Thuần học thuật:** [`curriculum/standard/CURRICULUM.md`](./standard/CURRICULUM.md)
