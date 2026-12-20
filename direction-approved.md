# Direction Approved — Hải đồ Đại dương 2D (CSE122 TinHocPortal)

- **Ngày phê duyệt:** 2026-12-19
- **3 bản sơ thảo đã trình bày:**
  1. `design-demos/dir-1.html` — Hướng 1: Hải đồ Trắc địa Đại dương (*Bathymetric Cartography Atlas*, Marie Tharp × Edward Tufte)
  2. `design-demos/dir-2.html` — Hướng 2: Đài Quan sát Phát quang Biển Sâu (*Bioluminescent Abyssal Observatory*)
  3. `design-demos/dir-3.html` — Hướng 3: Hải đồ Tuyến lặn Topology Thụy Sĩ (*Swiss Marine Transit Topology*)
- **Nguyên văn lựa chọn của người dùng:**
  > "sử dụng demo 1 này vào thay thế vào trong web chính cảu tôi một cách hợp lí logic dễ nhìn dễ tiếp cận cho người dùng"
- **Hướng chốt triển khai:** **Hướng 1 (`design-demos/dir-1.html` — Hải đồ Trắc địa Đại dương)** tích hợp trực tiếp vào `js/ocean-map.js` và `css/style.css` trên `pages/student-dashboard.html`, hỗ trợ đầy đủ 2 giao diện Sáng (giấy hải đồ ấm `#F4F1EA` + mực xanh Phổ `#0E3A5D`) và Tối (hải đồ trắc địa đêm biển sâu tương phản cao), bố cục thích ứng (bản đồ toàn chiều ngang + bảng Hồ sơ Trạm ở dưới khi nhúng trong Dashboard, kèm nút **Mở rộng toàn màn hình** tách 2 cột Bản đồ 70% | Hồ sơ 30% giống nguyên bản Demo 1), và giữ nguyên 100% logic/callback `THPDeepCS` & `THPOceanMap`.
