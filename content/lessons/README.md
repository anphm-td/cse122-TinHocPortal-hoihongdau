# Hướng dẫn biên soạn nội dung giáo trình CSE122 & Đồng bộ `db.json`

Thư mục `content/` là nguồn chân lý (*single source of truth*) cho toàn bộ giáo trình **CSE122 • Tin học đại cương (TinHocPortal)**. Script `scripts/import_lessons.py` (thuần Python stdlib, tương thích Windows UTF-8) tự động tổng hợp bài giảng `.md`, bài thực hành `.json`, bài kiểm tra Đấu Trùm cuối chương và Bài thi Tổng kết Cuối kỳ vào `db.json`.

---

## 1. Cấu trúc thư mục `content/`

```text
content/
├── CURRICULUM.md                  # Đề cương chi tiết 5 chương, CLO1–CLO5, 45 tiết, quy chế mở khóa
├── lessons/                       # 31 bài giảng Markdown (ch1-01..ch5-06)
│   ├── _template.md               # Mẫu chuẩn bài giảng có YAML frontmatter
│   ├── README.md                  # Tài liệu hướng dẫn này
│   └── ch<1..5>-<01..08>-<slug>.md
├── practices/                     # 18 bài thực hành JSON (ch1..ch5)
│   ├── ch1-practices.json         # 7 bài: TH-W01..TH-W03, TH-E01..TH-E03, TH-P01
│   ├── ch2-practices.json         # 3 bài: TH-OS01..TH-OS03
│   ├── ch3-practices.json         # 3 bài: TH-NET01..TH-NET03
│   ├── ch4-practices.json         # 2 bài: TH-SEC01..TH-SEC02
│   └── ch5-practices.json         # 3 bài: TH-ALG01..TH-ALG03
└── quizzes/                       # 5 bài Đấu Trùm cuối chương + 1 Bài thi Tổng kết Cuối kỳ
    ├── ch1-quiz.json              # quiz-ch1 (15 câu bank, 10 câu đề chuẩn, mở khóa ch2)
    ├── ch2-quiz.json              # quiz-ch2 (15 câu bank, 10 câu đề chuẩn, mở khóa ch3)
    ├── ch3-quiz.json              # quiz-ch3 (15 câu bank, 10 câu đề chuẩn, mở khóa ch4)
    ├── ch4-quiz.json              # quiz-ch4 (15 câu bank, 10 câu đề chuẩn, mở khóa ch5)
    ├── ch5-quiz.json              # quiz-ch5 (15 câu bank, 10 câu đề chuẩn, mở khóa final-exam)
    └── final-exam.json            # quiz-final (25 câu trắc nghiệm + Capstone liên chương)
```

> Xem tổng quan đề cương, chuẩn đầu ra CLO1–CLO5, bản đồ 5 tầng đại dương `0–11.000m` và ma trận đánh giá tại `content/CURRICULUM.md`.

---

## 2. Quy ước bài giảng Markdown (`content/lessons/`)

### 2.1. Đặt tên file

```text
ch<số-chương>-<thứ-tự-2-chữ-số>-<slug>.md
```

Ví dụ:
- `ch1-01-gioi-thieu-bo-office.md`
- `ch1-04-word-mail-merge-thu-moi.md`
- `ch2-01-kien-truc-may-tinh-va-von-neumann.md`

Các file bắt đầu bằng dấu `_` (như `_template.md`) và `README.md` sẽ tự động bị bỏ qua khi quét thư mục.

### 2.2. Cấu trúc file Markdown

- **Cách chuẩn:** copy `_template.md` và điền thông tin trong phần `--- ... ---`. Nếu giá trị chứa dấu hai chấm `:`, hãy bọc trong dấu ngoặc kép `"..."`.
- **Cách nhanh (không cần frontmatter):** chỉ cần file `.md` có tiêu đề `# Tên bài học`, các mục `## ...`, danh sách `- ...` hoặc `1. ...`, bảng Markdown và tùy chọn khối `> **Ghi nhớ:** ...`. Script tự suy luận `chapterId`, `order`, `id`, `slug`, `summary` và `rememberNote`.

---

## 3. Cấu trúc bài thực hành (`content/practices/*.json`)

Mỗi tệp `ch<1..5>-practices.json` chứa một **mảng JSON** các bài thực hành của chương đó. Mỗi phần tử gồm các khóa bắt buộc:

- `id` (vd: `"TH-W01"`, `"TH-OS01"`, `"TH-NET01"`, `"TH-SEC01"`, `"TH-ALG01"`)
- `chapterId` (`"ch1"`..`"ch5"`) và `lessonId` (phải tồn tại trong chương tương ứng)
- `title`, `software`, `status` (`"published"`), `estimatedMinutes` (số nguyên dương), `description`
- `steps`: mảng 4–5 bước `{ "order": 1, "actionType": "...", "instruction": "..." }`
- `deliverable`: mô tả tệp/sản phẩm sinh viên nộp
- `rubric`: mảng tiêu chí `{ "criterion": "...", "points": ... }` với **tổng điểm đúng bằng `10`**

Khi chạy đồng bộ, `scripts/import_lessons.py` nạp toàn bộ vào khóa `practices` trong `db.json` (sắp xếp theo thứ tự chương và mã `id`) và tự cập nhật `practiceCount` chính xác cho từng chương.

---

## 4. Cấu trúc đề kiểm tra (`content/quizzes/`)

### 4.1. Đấu Trùm cuối chương (`ch1-quiz.json` .. `ch5-quiz.json`)

Mỗi tệp là một **object JSON** được nạp vào mảng `quizzes` trong `db.json`:

- `id` (`"quiz-ch1"`..`"quiz-ch5"`), `chapterId`, `type: "chapter-gate"`, `title`
- `boss`: `{ name, icon, tierLabel, maxHp: 100, damagePerCorrect: 10, oxygenTanks: 3 }`
- `rules`: `{ questionCount: 10, bankSize: 15, timeLimitMinutes: 15, passScore: 7, maxScore: 10, unlocksChapterId, unlimitedRetries: true }`
- `questions`: mảng đúng **15 câu hỏi**, trong đó đúng **10 câu** có `"inDefaultExam": true`. Mỗi câu gồm: `id`, `chapterId`, `lessonId` (khớp bài học trong chương), `topic`, `difficulty`, `bloomLevel`, `inDefaultExam`, `question`, `options: { A, B, C, D }`, `correct` (`"A"|"B"|"C"|"D"`), `explanation`.

### 4.2. Bài thi Tổng kết Cuối kỳ (`final-exam.json`)

Được nạp vào khóa `finalExam` trong `db.json`:

- `id: "quiz-final"`, `type: "final-exam"`, `title`, `requiresChapters: ["ch1","ch2","ch3","ch4","ch5"]`
- `rules`: `{ questionCount: 25, timeLimitMinutes: 40, passScore: 18, maxScore: 25, passPercent: 72, practicalWeightPercent: 40, theoryWeightPercent: 60 }`
- `theoryQuestions`: đúng **25 câu trắc nghiệm tổng hợp** (`5` câu cho mỗi chương `ch1`..`ch5`, `lessonId` khớp đúng bài giảng).
- `practicalCapstone`: đề thực hành liên chương gồm 3 nhiệm vụ (`tasks`), danh sách sản phẩm nộp (`deliverables`) và thang điểm `rubric` tổng đúng **`10` điểm**.

---

## 5. Các lệnh sử dụng `scripts/import_lessons.py`

Chạy từ thư mục gốc dự án (`cse122-TinHocPortal-hoihongdau`):

```bash
# 1. Đồng bộ toàn bộ bài giảng (.md), bài thực hành (practices/*.json),
#    5 đề Đấu Trùm (quizzes/ch*-quiz.json) và đề Tổng kết (final-exam.json) vào db.json
python scripts/import_lessons.py

# 2. Kiểm tra toàn vẹn schema và tham chiếu chéo trong db.json
python scripts/import_lessons.py --validate

# 3. Nhập lẻ 1 hoặc nhiều file .md từ bên ngoài (tự copy vào content/lessons/)
python scripts/import_lessons.py duong-dan/bai-giang.md --chapter ch1 --order 2 --copy

# 4. Xem trước kết quả parse bài giảng mà không ghi vào db.json
python scripts/import_lessons.py duong-dan/bai-giang.md --dry-run
```

### Các kiểm tra tự động của `--validate`

1. Đủ đúng 5 chương (`ch1`..`ch5`), không trùng ID, khớp `lessonCount`, `publishedCount`, `practiceCount`.
2. Toàn vẹn `lessons`: đủ trường bắt buộc, `chapterId` hợp lệ, `practiceId` (nếu có) tồn tại trong `practices`.
3. Toàn vẹn `practices`: `chapterId` và `lessonId` tồn tại & khớp nhau, đủ bước `steps`, tổng điểm `rubric == 10`.
4. Toàn vẹn `quizzes`: đủ 5 chương, mỗi chương đúng 15 câu ngân hàng, đúng 10 câu `inDefaultExam == true`, đủ lựa chọn `A/B/C/D`, `correct` hợp lệ, mọi `lessonId` tồn tại trong đúng chương.
5. Toàn vẹn `finalExam`: đúng 25 câu trắc nghiệm phủ đều 5 câu/chương, `lessonId` tồn tại, `practicalCapstone` đủ 3 nhiệm vụ và `rubric` tổng đúng 10 điểm.
