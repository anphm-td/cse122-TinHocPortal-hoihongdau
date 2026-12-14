THƯ MỤC CHỨA 42 ẢNH MINH HỌA BÀI GIẢNG TINHOCPORTAL (CSE122)
============================================================
1. Thả các file ảnh bạn tự render (định dạng .jpg, .webp hoặc .png) vào thư mục này
   theo đúng tên file trong docs/list-anh-bai-giang.txt.
2. Chạy 1 lệnh đồng bộ nhanh sau khi thả ảnh mới:
      python scripts/sync_lesson_images.py
   (để cập nhật assets/lessons/manifest.json -> tải ảnh tức thì và 0 lỗi 404 console).
3. Ảnh chưa render sẽ tự ẩn sạch sẽ trên giao diện học viên.
   Để xem trước vị trí cả 42 khung đặt ảnh trên trình duyệt, thêm ?previewSlots=1
   vào cuối địa chỉ URL (ví dụ: student-lesson-view.html?lesson=ch1-01&previewSlots=1).
