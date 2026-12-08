---
id: ch2-04
chapterId: ch2
order: 4
title: "Hệ thống tệp, thư mục & Đường dẫn"
shortTitle: "Hệ thống tệp & Đường dẫn"
summary: "Nắm vững cấu trúc tệp tin, so sánh các hệ thống tệp NTFS/FAT32/exFAT/ext4, phân biệt đường dẫn tuyệt đối–tương đối và thao tác quản lý thư mục, nén tệp chuẩn."
status: published
badge: Bài học
badgeVariant: info
tags: [Hệ thống tệp, Thư mục, Đường dẫn, NTFS, FAT32, Nén tệp]
videoUrl: ""
videoCaption: "Video • Hệ thống tệp, thư mục & Đường dẫn"
videoDuration: "14:55"
practiceId: TH-OS03
rememberTitle: Ghi nhớ
rememberText: "Đường dẫn tuyệt đối luôn bắt đầu từ gốc (như C:\\ trên Windows hoặc / trên Linux); đường dẫn tương đối tính từ thư mục hiện hành với '.' là thư mục hiện tại và '..' là thư mục cha."
---

# Hệ thống tệp, thư mục & Đường dẫn

## Mục tiêu bài học

Để hàng triệu byte nhị phân nằm trên ổ SSD không biến thành một mớ hỗn độn vô nghĩa, hệ điều hành xây dựng một "thư viện có đánh số" mang tên **Hệ thống tệp (File System)**. Sau bài học này, sinh viên có thể:

- Giải thích cấu trúc tệp tin (tên, phần mở rộng, siêu dữ liệu Metadata) và tầm quan trọng của việc hiển thị đuôi tệp.
- So sánh và lựa chọn đúng hệ thống tệp **NTFS, FAT32, exFAT, ext4** theo mục đích sử dụng thực tế.
- Đọc hiểu cây thư mục phân cấp và phân biệt chính xác **đường dẫn tuyệt đối** với **đường dẫn tương đối**.
- Thực hiện tổ chức thư mục khoa học, dùng lệnh cơ bản và nén/giải nén tệp đúng chuẩn khi nộp bài.

## 1. Tệp tin, phần mở rộng và các Hệ thống tệp phổ biến

**Tệp tin (File)** là đơn vị lưu trữ logic cơ bản chứa tập hợp dữ liệu liên quan, gồm hai phần: **nội dung dữ liệu** và **siêu dữ liệu (Metadata)** như tên tệp, kích thước, ngày tạo, ngày chỉnh sửa và quyền truy cập.

Tên tệp thường có dạng `<ten_tep>.<phan_mo_rong>`, trong đó **phần mở rộng (File Extension)** giúp hệ điều hành biết ứng dụng mặc định nào sẽ mở tệp:

- Tài liệu văn phòng: `.docx`, `.xlsx`, `.pptx`, `.pdf`
- Hình ảnh & đa phương tiện: `.png`, `.jpg`, `.svg`, `.mp4`, `.mp3`
- Tệp nén & lưu trữ: `.zip`, `.7z`, `.rar`, `.tar.gz`
- Tệp thực thi & kịch bản (cần cảnh giác bảo mật): `.exe`, `.msi`, `.bat`, `.ps1`, `.sh`

### So sánh các Hệ thống tệp (File System)

Hệ thống tệp quy định cách dữ liệu được chia khối, đánh chỉ mục và bảo vệ trên ổ đĩa hoặc USB:

| Hệ thống tệp | Hệ điều hành chính | Giới hạn 1 tệp | Phân quyền & Nhật ký (Journaling) | Tình huống khuyên dùng |
| --- | --- | --- | --- | --- |
| **NTFS** | Windows | Rất lớn (tới 16 EB lý thuyết) | Có (ACL phân quyền chi tiết, mã hóa EFS, chống lỗi khi mất điện) | Ổ đĩa cài đặt Windows và lưu trữ nội bộ trên PC |
| **FAT32** | Mọi hệ điều hành | **Tối đa 4 GB** | Không | Thiết bị đời cũ, phân vùng khởi động UEFI (EFI System Partition) |
| **exFAT** | Windows, macOS, Linux, Android | Rất lớn (> 16 EB lý thuyết) | Không | **USB, thẻ nhớ SD, ổ cứng di động** chia sẻ tệp lớn giữa Windows và macOS |
| **ext4** | Linux | 16 TB | Có (Journaling, phân quyền `rwx` theo Owner/Group/Other) | Phân vùng chính trên máy chủ và máy trạm Linux |

## 2. Cấu trúc cây thư mục và Đường dẫn (Path)

Hệ điều hành tổ chức các tệp tin thành **cấu trúc cây phân cấp (Hierarchical Directory Tree)** gồm thư mục gốc (Root), các thư mục con (Subdirectory) và tệp lá.

```text
C:\
└── CSE122\
    ├── Chuong1_Office\
    │   └── BaiTap_Word.docx
    └── Chuong2_OS\
        ├── LyThuyet\
        │   └── GhiChu.md
        └── ThucHanh\
            └── BaoCao_TH-OS03.pdf
```

- Trên **Windows**, mỗi phân vùng ổ đĩa có một gốc riêng kèm ký tự ổ đĩa (`C:\`, `D:\`) và dùng dấu gạch chéo ngược `\`. Tên tệp không phân biệt chữ hoa – chữ thường (`BaiTap.txt` và `baitap.txt` là một).
- Trên **Linux / macOS**, toàn bộ hệ thống bắt đầu từ một gốc duy nhất `/` và dùng dấu gạch chéo xuôi `/` (ví dụ `/home/sinhvien/cse122/ghichu.md`). Hệ thống tệp Linux **có phân biệt hoa – thường** (`Notes.md` khác `notes.md`).

### Phân biệt Đường dẫn tuyệt đối và Đường dẫn tương đối

Giả sử thư mục làm việc hiện tại của bạn đang là `C:\CSE122\Chuong2_OS\LyThuyet`:

| Tiêu chí | Đường dẫn tuyệt đối (Absolute Path) | Đường dẫn tương đối (Relative Path) |
| --- | --- | --- |
| **Điểm xuất phát** | Luôn bắt đầu từ thư mục gốc (`C:\` hoặc `/`) | Tính từ **thư mục làm việc hiện tại** |
| **Ký hiệu đặc biệt** | Không bắt buộc dùng `.` hay `..` | `.` = thư mục hiện tại; `..` = lùi lên 1 cấp thư mục cha |
| **Ví dụ trỏ tới `GhiChu.md`** | `C:\CSE122\Chuong2_OS\LyThuyet\GhiChu.md` | `.\GhiChu.md` hoặc `GhiChu.md` |
| **Ví dụ trỏ tới `BaoCao_TH-OS03.pdf`** | `C:\CSE122\Chuong2_OS\ThucHanh\BaoCao_TH-OS03.pdf` | `..\ThucHanh\BaoCao_TH-OS03.pdf` |
| **Tính di động** | Dễ bị lỗi khi chép dự án sang máy khác ổ đĩa | Rất linh hoạt, giữ nguyên liên kết khi di chuyển cả thư mục dự án |

## 3. Quản lý tệp bằng dòng lệnh, nén tệp và quy tắc đặt tên

Ngoài File Explorer (`Win + E`), sinh viên CNTT cần quen các lệnh điều hướng cơ bản trong **PowerShell / Command Prompt**:

```text
cd C:\CSE122\Chuong2_OS        # Chuyển đến thư mục Chuong2_OS
dir                            # Liệt kê tệp và thư mục con
mkdir ThucHanh                 # Tạo thư mục mới
cd ..                          # Lùi lên thư mục cha
Compress-Archive -Path .\Chuong2_OS -DestinationPath .\MSSV_Ch2.zip
```

**Nén và giải nén tệp:**
- **Nén không mất dữ liệu (Lossless Compression — `.zip`, `.7z`):** Gom nhiều tệp và thư mục thành một gói duy nhất, giữ nguyên 100% cấu trúc và nội dung khi giải nén — lý tưởng để nộp bài thực hành hoặc gửi email.
- **Quy tắc đặt tên tệp chuẩn đại học:** Không dùng dấu tiếng Việt có dấu hoặc khoảng trắng thừa trong tệp kỹ thuật (dùng gạch dưới `_` hoặc gạch nối `-`, ví dụ `23120045_NguyenVanA_TH-OS03.zip`); tuyệt đối tránh 9 ký tự cấm trên Windows: `\ / : * ? " < > |`.

## Lỗi thường gặp & Cách khắc phục

- **Lỗi "File is too large for the destination file system" khi chép tệp 5 GB vào USB 32 GB còn trống:** Nguyên nhân do USB đang định dạng **FAT32** (chỉ nhận tệp tối đa 4 GB). Khắc phục bằng cách sao lưu dữ liệu USB rồi định dạng lại sang **exFAT** (hoặc **NTFS** nếu chỉ dùng trên Windows).
- **Windows ẩn phần mở rộng khiến dính bẫy mã độc giả dạng (`BaiTap.pdf.exe`):** Nếu tắt hiển thị đuôi tệp, người dùng chỉ thấy `BaiTap.pdf` và nhấp nhầm tệp thực thi `.exe`. Hãy bật **View → Show → File name extensions** trong File Explorer.
- **Đổi tên đuôi tệp thủ công làm hỏng định dạng:** Đổi `BaoCao.docx` thành `BaoCao.pdf` bằng phím `F2` **không hề chuyển đổi nội dung** tệp sang PDF mà chỉ làm phần mềm không đọc được. Phải dùng chức năng **Export / Save As PDF** bên trong ứng dụng.

## Tự kiểm tra nhanh

1. Bạn muốn chép một tệp video bài giảng nặng `6,2 GB` từ máy Windows sang máy macOS qua USB 64 GB. Bạn nên định dạng USB theo chuẩn hệ thống tệp nào? Vì sao?
2. Nếu thư mục hiện tại là `C:\CSE122\Chuong2_OS\ThucHanh`, hãy viết **đường dẫn tương đối** để truy cập tệp `C:\CSE122\Chuong1_Office\BaiTap_Word.docx`.
3. Tại sao việc bật hiển thị phần mở rộng tệp (File name extensions) lại quan trọng cả về mặt kỹ thuật lẫn an toàn thông tin?
4. Trong Windows, tên tệp `BaoCao:Ch2?.docx` có hợp lệ không? Giải thích.
