/* ============================================================
   TinHocPortal — deep-cs.js
   Động cơ phương pháp học tập DEEP-CS v2.0 (Pure Vanilla JS)
   - Gated DAG & Custom Route Builder (Topological Sort + Reorder)
   - 3-Minute Exemption Check (Miễn trừ có xác thực ≥ 80%)
   - Dual-Axis Metacognitive Calibration (4 trạng thái chống ảo giác hiểu bài)
   - Dive Log / Learning Journal & Spaced Recall (1–3–7–21 ngày, R(t) = e^(-t/S))
   - 4-Beat Lesson Progress (touch, predict, do, anchor)
   ============================================================ */
(function (global) {
  "use strict";

  var STORAGE_KEY = "thp-deepcs-state-v2";
  var RECALL_INTERVALS = [1, 3, 7, 21];
  var EXTENDED_INTERVALS = [1, 3, 7, 21, 45];
  var HAZE_THRESHOLD = 0.75;
  var VALID_BEATS = ["touch", "predict", "do", "anchor"];
  var EXEMPTION_BADGE = "Miễn trừ có xác thực";
  var MS_PER_DAY = 86400000;

  var DEFAULT_DAG = {
    ch1: {
      id: "ch1",
      order: 1,
      title: "Chương 1 • Tin học văn phòng",
      mins: 90,
      hard: [],
      soft: []
    },
    ch2: {
      id: "ch2",
      order: 2,
      title: "Chương 2 • Hệ điều hành & Máy tính",
      mins: 75,
      hard: ["ch1"],
      soft: []
    },
    ch3: {
      id: "ch3",
      order: 3,
      title: "Chương 3 • Mạng máy tính & Internet",
      mins: 75,
      hard: ["ch2"],
      soft: ["ch1"]
    },
    ch4: {
      id: "ch4",
      order: 4,
      title: "Chương 4 • An toàn & Bảo mật",
      mins: 65,
      hard: ["ch3"],
      soft: ["ch2"]
    },
    ch5: {
      id: "ch5",
      order: 5,
      title: "Chương 5 • Tư duy thuật toán",
      mins: 80,
      hard: ["ch4"],
      soft: ["ch2"]
    }
  };

  var DEFAULT_REGIONS = [
    {
      id: "R1",
      order: 1,
      chapterId: "ch1",
      titleStandard: "Tin học văn phòng & AI",
      titleOcean: "Vịnh Văn Phòng & Dữ Liệu",
      subtitleStandard: "Word, Excel, PowerPoint & AI công sở",
      subtitleOcean: "0 – 200m • Tầng ứng dụng bề mặt"
    },
    {
      id: "R2",
      order: 2,
      chapterId: "ch2",
      titleStandard: "Hệ điều hành & Máy tính",
      titleOcean: "Eo Biển Hệ Thống",
      subtitleStandard: "CPU, RAM, nhị phân, tệp tin & CLI",
      subtitleOcean: "200 – 1.000m • Kiến trúc & điều phối"
    },
    {
      id: "R3",
      order: 3,
      chapterId: "ch3",
      titleStandard: "Mạng & Công sở số",
      titleOcean: "Hành Lang Cáp Ngầm",
      subtitleStandard: "TCP/IP, DNS, HTTP, Cloud & giao tiếp số",
      subtitleOcean: "1.000 – 4.000m • Đường truyền đại dương"
    },
    {
      id: "R4",
      order: 4,
      chapterId: "ch4",
      titleStandard: "An toàn thông tin & Đạo đức AI",
      titleOcean: "Rạn Lá Chắn Bảo Mật",
      subtitleStandard: "Phishing, MFA, mã hóa, sao lưu & AI an toàn",
      subtitleOcean: "4.000 – 6.000m • Phòng thủ vực sâu"
    },
    {
      id: "R5",
      order: 5,
      chapterId: "ch5",
      titleStandard: "Tư duy thuật toán",
      titleOcean: "Rãnh Thuật Toán",
      subtitleStandard: "Lưu đồ, vòng lặp, tìm kiếm & kiểm thử",
      subtitleOcean: "6.000 – 11.000m • Lõi giải quyết vấn đề"
    }
  ];

  var DEFAULT_ZONES = [
    {
      id: "Z1",
      order: 1,
      depthMin: 0,
      depthMax: 200,
      depthLabel: "0 – 200m",
      titleStandard: "Mức 1 • Nền tảng trực quan",
      titleOcean: "Tầng Mặt Trời"
    },
    {
      id: "Z2",
      order: 2,
      depthMin: 200,
      depthMax: 1000,
      depthLabel: "200 – 1.000m",
      titleStandard: "Mức 2 • Phân tích & Xử lý",
      titleOcean: "Tầng Ánh Sáng Yếu"
    },
    {
      id: "Z3",
      order: 3,
      depthMin: 1000,
      depthMax: 4000,
      depthLabel: "1.000 – 4.000m",
      titleStandard: "Mức 3 • Tổng hợp & Ứng dụng",
      titleOcean: "Tầng Vực Tối"
    },
    {
      id: "Z4",
      order: 4,
      depthMin: 4000,
      depthMax: 11000,
      depthLabel: "4.000 – 11.000m",
      titleStandard: "Mức 4 • Làm chủ & Chuyển giao",
      titleOcean: "Tầng Đáy Sâu"
    }
  ];

  var DEFAULT_STATION_DAG = {
    entryStations: ["R1-Z1", "R2-Z1", "R5-Z1"],
    maxFanIn: 2,
    regions: DEFAULT_REGIONS,
    zones: DEFAULT_ZONES,
    softLinks: [
      ["R1-Z1", "R3-Z3"],
      ["R1-Z4", "R4-Z3"],
      ["R1-Z2", "R5-Z2"],
      ["R2-Z1", "R4-Z2"]
    ],
    stations: [
      {
        id: "R1-Z1",
        order: 1,
        chapterId: "ch1",
        region: "R1",
        zone: "Z1",
        depthRange: "0–90m",
        titleStandard: "Soạn thảo văn bản chuẩn & Trộn thư",
        titleOcean: "Bến Tài Liệu & Trộn Thư Bề Mặt",
        curiosityHookStandard: "Vì sao gõ tay từng tiêu đề khiến mục lục tự động báo trống và làm vỡ định dạng báo cáo dài?",
        curiosityHookOcean: "Làm sao tạo 200 giấy mời thám hiểm cá nhân hóa trong 1 phút mà không gõ lại từng tên?",
        lessonIds: ["ch1-01", "ch1-02", "ch1-03", "ch1-04"],
        estimatedMinutes: 75,
        prereqs: []
      },
      {
        id: "R1-Z2",
        order: 2,
        chapterId: "ch1",
        region: "R1",
        zone: "Z2",
        depthRange: "115–165m",
        titleStandard: "Công thức Excel, Tra cứu & Làm sạch dữ liệu",
        titleOcean: "Trạm Hàm Excel & Lọc Dữ Liệu Sạch",
        curiosityHookStandard: "Chỉ thiếu 1 dấu $ hoặc khoảng trắng thừa cũng đủ làm hỏng toàn bộ bảng lương hàng trăm dòng.",
        curiosityHookOcean: "Bắt lỗi công thức trượt ô và biến bảng số liệu cảm biến lộn xộn thành dữ liệu chuẩn xác.",
        lessonIds: ["ch1-05", "ch1-06", "ch1-10"],
        estimatedMinutes: 65,
        prereqs: ["R1-Z1"]
      },
      {
        id: "R1-Z3a",
        order: 3,
        chapterId: "ch1",
        region: "R1",
        zone: "Z3",
        depthRange: "150–200m",
        titleStandard: "Trình chiếu thuyết phục & Cộng tác PDF",
        titleOcean: "Đài Báo Cáo Slide & Ký Duyệt Biểu Mẫu",
        curiosityHookStandard: "Làm sao biến bảng số liệu dày đặc thành 1 slide thuyết phục sếp trong 10 giây mà không lộ dữ liệu nguồn?",
        curiosityHookOcean: "Thiết kế bản tin đại dương sắc nét, rà soát thay đổi tài liệu và khóa biểu mẫu trước khi xuất bản.",
        lessonIds: ["ch1-08", "ch1-09"],
        estimatedMinutes: 50,
        prereqs: ["R1-Z1"]
      },
      {
        id: "R1-Z3b",
        order: 4,
        chapterId: "ch1",
        region: "R1",
        zone: "Z3",
        depthRange: "170–185m",
        titleStandard: "Phân tích PivotTable, Power Query & Dashboard",
        titleOcean: "Buồng Lái KPI & Dòng Chảy Power Query",
        curiosityHookStandard: "Gộp 12 tệp báo cáo tháng và cập nhật toàn bộ Dashboard KPI chỉ bằng 1 cú nhấp Refresh.",
        curiosityHookOcean: "Tự động hóa luồng dữ liệu nhiều trạm đo thành bảng điều khiển trực quan cập nhật tức thì.",
        lessonIds: ["ch1-07", "ch1-11"],
        estimatedMinutes: 55,
        prereqs: ["R1-Z2"]
      },
      {
        id: "R1-Z4",
        order: 5,
        chapterId: "ch1",
        region: "R1",
        zone: "Z4",
        depthRange: "200m",
        titleStandard: "Ứng dụng AI trong tin học văn phòng",
        titleOcean: "Trạm Trợ Lý AI Văn Phòng Biển Nông",
        curiosityHookStandard: "Dùng AI viết công thức Excel, tóm tắt biên bản và dựng dàn ý Slide nhưng luôn kiểm chứng số liệu gốc.",
        curiosityHookOcean: "Phối hợp AI xử lý tài liệu công sở theo khung 4 bước và phát hiện kịp thời số liệu AI tự bịa.",
        lessonIds: ["ch1-12"],
        estimatedMinutes: 40,
        prereqs: ["R1-Z3a", "R1-Z3b"]
      },
      {
        id: "R2-Z1",
        order: 6,
        chapterId: "ch2",
        region: "R2",
        zone: "Z1",
        depthRange: "200–440m",
        titleStandard: "Kiến trúc máy tính & Biểu diễn nhị phân",
        titleOcean: "Đèn Hiệu Nhị Phân & Khoang CPU–RAM",
        curiosityHookStandard: "Vì sao ổ cứng 512 GB cắm vào Windows chỉ hiện 476 GiB và 8 bit 0/1 biểu diễn được cả số lẫn chữ?",
        curiosityHookOcean: "Giải mã cách tàu lặn chỉ dùng 2 mức tín hiệu bật/tắt để truyền số đo, hình ảnh và văn bản.",
        lessonIds: ["ch2-01", "ch2-02"],
        estimatedMinutes: 45,
        prereqs: []
      },
      {
        id: "R2-Z2",
        order: 7,
        chapterId: "ch2",
        region: "R2",
        zone: "Z2",
        depthRange: "580–720m",
        titleStandard: "Hệ điều hành & Quản lý tiến trình",
        titleOcean: "Trung Tâm Điều Phối Tiến Trình",
        curiosityHookStandard: "Điều gì diễn ra phía sau khi máy chạy hàng chục ứng dụng cùng lúc và 1 chương trình bất ngờ bị treo?",
        curiosityHookOcean: "Quan sát bộ điều phối phân chia CPU, RAM và cách ngắt an toàn một tiến trình quá tải.",
        lessonIds: ["ch2-03", "ch2-04"],
        estimatedMinutes: 45,
        prereqs: ["R2-Z1"]
      },
      {
        id: "R2-Z3",
        order: 8,
        chapterId: "ch2",
        region: "R2",
        zone: "Z3",
        depthRange: "860–1.000m",
        titleStandard: "Hệ thống tệp tin, Dòng lệnh CLI & Ảo hóa",
        titleOcean: "Trạm Dòng Lệnh & Khoang Ảo Hóa",
        curiosityHookStandard: "Đổi tên, lọc tệp và kiểm tra hệ thống chỉ bằng vài lệnh ngắn thay vì bấm chuột hàng trăm lần.",
        curiosityHookOcean: "Điều khiển cây thư mục bằng dòng lệnh và tạo khoang máy ảo độc lập để thử nghiệm an toàn.",
        lessonIds: ["ch2-05", "ch2-06"],
        estimatedMinutes: 50,
        prereqs: ["R2-Z2"]
      },
      {
        id: "R3-Z1",
        order: 9,
        chapterId: "ch3",
        region: "R3",
        zone: "Z1",
        depthRange: "1.000–2.000m",
        titleStandard: "Cơ bản về mạng & Mô hình TCP/IP",
        titleOcean: "Phao Đóng Gói & Cáp Quang Đáy Biển",
        curiosityHookStandard: "Khi 1 tuyến cáp quang bị đứt giữa biển, gói tin vẫn tự tìm đường vòng đến đích bằng cách nào?",
        curiosityHookOcean: "Cắt thử 1 tuyến cáp ngầm để xem các gói tin đánh số tự định tuyến lại và phát hiện bit lỗi.",
        lessonIds: ["ch3-01", "ch3-02"],
        estimatedMinutes: 45,
        prereqs: ["R2-Z1"]
      },
      {
        id: "R3-Z2",
        order: 10,
        chapterId: "ch3",
        region: "R3",
        zone: "Z2",
        depthRange: "2.500–3.500m",
        titleStandard: "DNS, HTTP/HTTPS & Chẩn đoán sự cố mạng",
        titleOcean: "Trạm Định Danh DNS & Chẩn Đoán Luồng Web",
        curiosityHookStandard: "Tại sao máy vẫn ping được 8.8.8.8 nhưng không mở nổi bất kỳ trang web nào?",
        curiosityHookOcean: "Dò đường đi từ tên miền đến máy chủ web và dùng công cụ chẩn đoán để khoanh vùng điểm nghẽn.",
        lessonIds: ["ch3-03", "ch3-04", "ch3-05"],
        estimatedMinutes: 65,
        prereqs: ["R3-Z1"]
      },
      {
        id: "R3-Z3",
        order: 11,
        chapterId: "ch3",
        region: "R3",
        zone: "Z3",
        depthRange: "4.000m",
        titleStandard: "Đám mây, Email chuyên nghiệp & Vận hành công sở số",
        titleOcean: "Trạm Liên Lạc Đám Mây & Điều Phối Công Sở",
        curiosityHookStandard: "Một lần nhầm CC thay vì BCC có thể làm lộ danh sách khách hàng — đâu là chuẩn giao tiếp số chuyên nghiệp?",
        curiosityHookOcean: "Thiết lập email rõ trọng tâm, lịch họp hiệu quả và không gian làm việc nhóm đồng bộ trên đám mây.",
        lessonIds: ["ch3-06", "ch3-07"],
        estimatedMinutes: 50,
        prereqs: ["R3-Z2"]
      },
      {
        id: "R4-Z1",
        order: 12,
        chapterId: "ch4",
        region: "R4",
        zone: "Z1",
        depthRange: "4.000–4.800m",
        titleStandard: "Tam giác CIA & Phòng chống lừa đảo Phishing",
        titleOcean: "Lá Chắn CIA & Radar Bắt Liên Kết Giả Mạo",
        curiosityHookStandard: "Trong đường dẫn vietcombank.com.vn.xacminh-baomat.info, tên miền thật sự đứng ở đoạn nào?",
        curiosityHookOcean: "Soi từng mảnh URL và email giả mạo để nhận ra bẫy đánh cắp tài khoản trước khi bấm nhấp.",
        lessonIds: ["ch4-01", "ch4-02"],
        estimatedMinutes: 45,
        prereqs: ["R3-Z1"]
      },
      {
        id: "R4-Z2",
        order: 13,
        chapterId: "ch4",
        region: "R4",
        zone: "Z2",
        depthRange: "5.200–5.600m",
        titleStandard: "Mật khẩu mạnh, MFA, Mã hóa & Sao lưu 3-2-1",
        titleOcean: "Hầm Khóa MFA, Hàm Băm & Phao Sao Lưu 3-2-1",
        curiosityHookStandard: "Chỉ đổi 1 ký tự cũng làm mã băm SHA-256 biến đổi hơn 50% số bit — vì sao sao lưu 3 bản cùng 1 ổ vẫn mất trắng?",
        curiosityHookOcean: "Gia cố tài khoản bằng xác thực hai lớp, kiểm chứng toàn vẹn dữ liệu và dựng phao dự phòng chống mất dữ liệu.",
        lessonIds: ["ch4-03", "ch4-04", "ch4-05"],
        estimatedMinutes: 60,
        prereqs: ["R4-Z1"]
      },
      {
        id: "R4-Z3",
        order: 14,
        chapterId: "ch4",
        region: "R4",
        zone: "Z3",
        depthRange: "6.000m",
        titleStandard: "An toàn dữ liệu AI & Đạo đức số doanh nghiệp",
        titleOcean: "Cổng Kiểm Toán Dữ Liệu AI & Bảo Mật Vực Sâu",
        curiosityHookStandard: "Dán bảng lương hay số CCCD vào công cụ AI miễn phí gây rủi ro gì và vì sao AI dễ thiên lệch ngoài vùng dữ liệu?",
        curiosityHookOcean: "Ẩn danh dữ liệu nhạy cảm trước khi hỏi AI và kiểm thử chốt an toàn cho bộ phân loại sinh vật biển sâu.",
        lessonIds: ["ch4-06"],
        estimatedMinutes: 40,
        prereqs: ["R4-Z2"]
      },
      {
        id: "R5-Z1",
        order: 15,
        chapterId: "ch5",
        region: "R5",
        zone: "Z1",
        depthRange: "6.000–7.600m",
        titleStandard: "Tư duy máy tính, IPO & Lưu đồ thuật toán",
        titleOcean: "La Bàn Phân Rã Bài Toán & Hải Đồ Luồng Xử Lý",
        curiosityHookStandard: "Trước khi viết 1 dòng lệnh, làm sao chia nhỏ bài toán phức tạp thành đầu vào, xử lý và đầu ra rõ ràng?",
        curiosityHookOcean: "Lập sơ đồ điều hướng rõ từng nhánh quyết định để tàu tự hành xử lý chính xác mọi tình huống.",
        lessonIds: ["ch5-01", "ch5-02"],
        estimatedMinutes: 45,
        prereqs: []
      },
      {
        id: "R5-Z2",
        order: 16,
        chapterId: "ch5",
        region: "R5",
        zone: "Z2",
        depthRange: "8.400–9.200m",
        titleStandard: "Cấu trúc rẽ nhánh, Vòng lặp & Bảng vết",
        titleOcean: "Buồng Dò Vết Vòng Lặp & Rẽ Nhánh",
        curiosityHookStandard: "Một lỗi sai nhỏ ở điều kiện dừng (< thay vì <=) có thể khiến chương trình chạy mãi không dừng.",
        curiosityHookOcean: "Theo dõi từng biến thay đổi qua bảng vết để bắt gọn lỗi lặp trước khi đưa vào vận hành.",
        lessonIds: ["ch5-03", "ch5-04"],
        estimatedMinutes: 50,
        prereqs: ["R5-Z1"]
      },
      {
        id: "R5-Z3",
        order: 17,
        chapterId: "ch5",
        region: "R5",
        zone: "Z3",
        depthRange: "10.100–11.000m",
        titleStandard: "Tìm kiếm nhị phân, Sắp xếp & Kiểm thử biên",
        titleOcean: "Sonar Chia Đôi Đáy Rãnh & Kiểm Thử Biên",
        curiosityHookStandard: "Vì sao tìm 1 mục trong 1.000.000 phần tử đã sắp xếp chỉ cần tối đa 20 bước thay vì 1.000.000 bước?",
        curiosityHookOcean: "Thử thách săn mục tiêu với ngân sách xung giới hạn và kiểm chứng giới hạn biên dưới đáy rãnh sâu.",
        lessonIds: ["ch5-05", "ch5-06"],
        estimatedMinutes: 55,
        prereqs: ["R5-Z2"]
      }
    ]
  };

  var FALLBACK_EXEMPTION_CHECKS = {
    ch2: {
      chapterId: "ch2",
      timeLimitMinutes: 3,
      passPercent: 80,
      questions: [
        {
          id: "ex-ch2-1",
          type: "predict",
          lessonId: "ch1-02",
          schulteLevel: "atoms",
          topic: "Styles & Mục lục tự động",
          question: "Trong Word, bạn sửa cỡ chữ trực tiếp cho từng tiêu đề bằng tay thay vì dùng Heading Styles. Khi bấm Insert -> Table of Contents, điều gì xảy ra?",
          options: {
            A: "Word tự nhận diện các dòng in đậm để tạo mục lục",
            B: "Mục lục báo trống (No table of contents entries found)",
            C: "Tài liệu tự động chuyển sang PDF",
            D: "Các tiêu đề bị xóa khỏi tài liệu"
          },
          correct: "B",
          explanation: "Table of Contents chỉ thu thập các đoạn được gán Outline Level thông qua Heading Styles."
        },
        {
          id: "ex-ch2-2",
          type: "predict",
          lessonId: "ch1-05",
          schulteLevel: "blocks",
          topic: "Địa chỉ tuyệt đối trong Excel",
          question: "Ô D2 chứa công thức =B2*$C$1. Khi sao chép công thức này xuống ô D5, công thức tại D5 là gì?",
          options: {
            A: "=B5*$C$4",
            B: "=B2*$C$1",
            C: "=B5*$C$1",
            D: "=B5*C4"
          },
          correct: "C",
          explanation: "Tham chiếu tương đối B2 đổi thành B5 theo hàng, còn địa chỉ tuyệt đối $C$1 giữ nguyên cố định."
        },
        {
          id: "ex-ch2-3",
          type: "quick-fix",
          lessonId: "ch1-04",
          schulteLevel: "relations",
          topic: "Sửa lỗi Mail Merge",
          question: "Khi trộn thư Mail Merge, mọi thư đều in chữ <<Ho_Ten>> thay vì tên từng sinh viên. Cách sửa nhanh đúng nhất là gì?",
          options: {
            A: "Gõ lại từng tên sinh viên bằng tay",
            B: "Bật Preview Results rồi hoàn tất bằng Finish & Merge",
            C: "Xóa toàn bộ tệp Excel nguồn",
            D: "Đổi font chữ sang Times New Roman"
          },
          correct: "B",
          explanation: "<<Ho_Ten>> là mã trường trộn; cần bật Preview Results và Finish & Merge để xuất dữ liệu thật."
        }
      ]
    },
    ch3: {
      chapterId: "ch3",
      timeLimitMinutes: 3,
      passPercent: 80,
      questions: [
        {
          id: "ex-ch3-1",
          type: "predict",
          lessonId: "ch2-01",
          schulteLevel: "atoms",
          topic: "RAM vs Ổ cứng SSD",
          question: "Bạn đang mở tài liệu chưa kịp lưu (Ctrl+S) thì máy tính bị mất điện đột ngột. Dữ liệu vừa gõ mất đi vì lý do nào?",
          options: {
            A: "Ổ cứng SSD tự xóa dữ liệu khi mất điện",
            B: "Dữ liệu chưa lưu chỉ nằm trên RAM (bộ nhớ khả biến)",
            C: "CPU bị hỏng vĩnh viễn",
            D: "Hệ điều hành khóa quyền ghi đĩa"
          },
          correct: "B",
          explanation: "RAM là bộ nhớ khả biến tốc độ cao; chỉ khi lưu xuống ổ cứng/SSD dữ liệu mới tồn tại sau khi tắt nguồn."
        },
        {
          id: "ex-ch3-2",
          type: "predict",
          lessonId: "ch2-02",
          schulteLevel: "relations",
          topic: "Biểu diễn nhị phân & UTF-8",
          question: "Cùng một chuỗi 8 bit 01000001 trong bộ nhớ có thể vừa là số nguyên 65 vừa là ký tự 'A'. Máy tính phân biệt bằng cách nào?",
          options: {
            A: "Dựa vào quy ước kiểu dữ liệu / định dạng do chương trình diễn giải",
            B: "Bit số và bit chữ có điện áp khác nhau",
            C: "Hệ điều hành tự đoán ngẫu nhiên",
            D: "Ổ cứng lưu riêng số và chữ ở hai đĩa khác nhau"
          },
          correct: "A",
          explanation: "Mọi dữ liệu trong máy đều là chuỗi bit; ý nghĩa phụ thuộc vào quy ước mã hóa và kiểu dữ liệu."
        },
        {
          id: "ex-ch3-3",
          type: "quick-fix",
          lessonId: "ch2-04",
          schulteLevel: "macro",
          topic: "Xử lý ứng dụng treo",
          question: "Một tiến trình ứng dụng bị treo chiếm 99% CPU làm máy đứng im. Thao tác chuẩn để chấm dứt riêng tiến trình đó là gì?",
          options: {
            A: "Rút nguồn điện ngay lập tức",
            B: "Mở Task Manager (Ctrl+Shift+Esc) chọn tiến trình treo -> End Task",
            C: "Xóa thư mục Windows",
            D: "Rút dây màn hình"
          },
          correct: "B",
          explanation: "Task Manager cho phép hệ điều hành thu hồi tài nguyên riêng tiến trình bị treo an toàn."
        }
      ]
    },
    ch4: {
      chapterId: "ch4",
      timeLimitMinutes: 3,
      passPercent: 80,
      questions: [
        {
          id: "ex-ch4-1",
          type: "predict",
          lessonId: "ch3-03",
          schulteLevel: "relations",
          topic: "Phân giải tên miền DNS",
          question: "Khi máy tính vẫn ping được địa chỉ IP 8.8.8.8 nhưng không truy cập được bất kỳ tên miền nào, thành phần nào đang gặp sự cố?",
          options: {
            A: "Card màn hình GPU",
            B: "Hệ thống phân giải tên miền DNS",
            C: "Ổ cứng lưu trữ cục bộ",
            D: "Bàn phím và chuột"
          },
          correct: "B",
          explanation: "Ping IP thành công chứng tỏ kết nối mạng IP thông suốt; lỗi nằm ở khâu dịch tên miền sang IP (DNS)."
        },
        {
          id: "ex-ch4-2",
          type: "predict",
          lessonId: "ch3-04",
          schulteLevel: "blocks",
          topic: "HTTPS và HTTP",
          question: "Trên mạng Wi-Fi công cộng, sự khác biệt trực tiếp khi đăng nhập qua trang HTTPS so với HTTP là gì?",
          options: {
            A: "HTTPS truyền mật khẩu dưới dạng văn bản rõ",
            B: "HTTPS mã hóa dữ liệu trên đường truyền bằng TLS/SSL và xác thực máy chủ",
            C: "HTTPS không cần địa chỉ IP",
            D: "HTTP nhanh gấp 100 lần HTTPS"
          },
          correct: "B",
          explanation: "HTTPS dùng lớp mã hóa TLS bảo vệ dữ liệu khỏi bị nghe lén trên đường truyền công cộng."
        },
        {
          id: "ex-ch4-3",
          type: "quick-fix",
          lessonId: "ch3-03",
          schulteLevel: "macro",
          topic: "Giải phẫu URL",
          question: "Trong URL https://login.portal.example.com.fake-site.net/auth, tên miền gốc thực sự sở hữu trang web là phần nào?",
          options: {
            A: "login.portal",
            B: "example.com",
            C: "fake-site.net",
            D: "/auth"
          },
          correct: "C",
          explanation: "Tên miền gốc nằm ngay trước dấu '/' đầu tiên của đường dẫn (fake-site.net); phần trước đó chỉ là subdomain đánh lừa."
        }
      ]
    },
    ch5: {
      chapterId: "ch5",
      timeLimitMinutes: 3,
      passPercent: 80,
      questions: [
        {
          id: "ex-ch5-1",
          type: "predict",
          lessonId: "ch4-01",
          schulteLevel: "atoms",
          topic: "Tam giác CIA & Rủi ro",
          question: "Mã độc tống tiền (Ransomware) mã hóa toàn bộ tệp bài tập làm bạn không thể mở được. Thuộc tính nào trong Tam giác CIA bị tấn công trực tiếp nhất?",
          options: {
            A: "Tính sẵn sàng (Availability)",
            B: "Tốc độ xung nhịp CPU",
            C: "Độ phân giải màn hình",
            D: "Kích thước phông chữ"
          },
          correct: "A",
          explanation: "Ransomware tước quyền truy cập dữ liệu hợp pháp của chủ sở hữu — đánh thẳng vào Availability."
        },
        {
          id: "ex-ch5-2",
          type: "predict",
          lessonId: "ch4-03",
          schulteLevel: "blocks",
          topic: "Xác thực đa yếu tố MFA",
          question: "Nếu kẻ gian đánh cắp được mật khẩu nhưng tài khoản đã bật MFA (ứng dụng Authenticator), kết quả đăng nhập của kẻ gian sẽ ra sao?",
          options: {
            A: "Đăng nhập thành công ngay",
            B: "Bị chặn vì thiếu yếu tố xác thực thứ hai (mã OTP động)",
            C: "Hệ thống tự gửi mật khẩu mới cho kẻ gian",
            D: "Tài khoản tự động xóa toàn bộ dữ liệu"
          },
          correct: "B",
          explanation: "MFA yêu cầu ít nhất 2 yếu tố độc lập nên mật khẩu bị lộ đơn lẻ chưa đủ để đăng nhập."
        },
        {
          id: "ex-ch5-3",
          type: "quick-fix",
          lessonId: "ch4-05",
          schulteLevel: "macro",
          topic: "Quy tắc sao lưu 3-2-1",
          question: "Sinh viên lưu 3 bản sao đồ án cùng nằm trong 1 ổ cứng máy tính. Để đạt chuẩn sao lưu 3-2-1, cần khắc phục thế nào?",
          options: {
            A: "Đổi tên 3 tệp thành màu khác nhau",
            B: "Lưu trên ít nhất 2 loại phương tiện khác nhau và có 1 bản ngoại vi/đám mây",
            C: "Nén cả 3 tệp thành file .zip trong cùng thư mục",
            D: "Tắt tường lửa Windows"
          },
          correct: "B",
          explanation: "Quy tắc 3-2-1 yêu cầu 3 bản sao, 2 phương tiện lưu trữ khác nhau và ít nhất 1 bản ở vị trí tách biệt."
        }
      ]
    }
  };

  var _curriculumDeepCs = null;
  var _curriculumChapters = null;
  var _curriculumLessons = null;

  function nowIso() {
    return new Date().toISOString();
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getCurrentMode() {
    if (global.THPTheme && typeof global.THPTheme.getLearningMode === "function") {
      return global.THPTheme.getLearningMode();
    }
    try {
      var attr = global.document && global.document.documentElement
        ? global.document.documentElement.getAttribute("data-learning-mode")
        : null;
      if (attr === "ocean" || attr === "standard") return attr;
    } catch (e) {}
    return "standard";
  }

  function emitChange(type, detail) {
    if (typeof global.dispatchEvent !== "function" || typeof global.CustomEvent !== "function") {
      return;
    }
    try {
      global.dispatchEvent(
        new global.CustomEvent("thp:deepcschange", {
          detail: Object.assign({ type: type }, detail || {})
        })
      );
    } catch (e) {}
  }

  function createEmptyState() {
    return {
      version: 2,
      completedChapters: [],
      exemptedChapters: {},
      completedStations: [],
      exemptedStations: {},
      customRoute: {
        targets: [],
        order: [],
        updatedAt: null
      },
      stationRoute: {
        targets: [],
        order: [],
        minutesPerSession: 45,
        sessionsPerWeek: 3,
        focusMode: false,
        updatedAt: null
      },
      lessonBeats: {},
      calibrations: [],
      mismatches: [],
      unlockedBreakpoints: {},
      recallQueue: {},
      exemptionHistory: []
    };
  }

  function normalizeState(raw) {
    var base = createEmptyState();
    if (!raw || typeof raw !== "object") return base;
    base.completedChapters = Array.isArray(raw.completedChapters) ? raw.completedChapters.slice() : [];
    base.exemptedChapters = raw.exemptedChapters && typeof raw.exemptedChapters === "object"
      ? Object.assign({}, raw.exemptedChapters)
      : {};
    base.completedStations = Array.isArray(raw.completedStations) ? raw.completedStations.slice() : [];
    base.exemptedStations = raw.exemptedStations && typeof raw.exemptedStations === "object"
      ? Object.assign({}, raw.exemptedStations)
      : {};
    if (raw.customRoute && typeof raw.customRoute === "object") {
      base.customRoute = {
        targets: Array.isArray(raw.customRoute.targets) ? raw.customRoute.targets.slice() : [],
        order: Array.isArray(raw.customRoute.order) ? raw.customRoute.order.slice() : [],
        updatedAt: raw.customRoute.updatedAt || null
      };
    }
    if (raw.stationRoute && typeof raw.stationRoute === "object") {
      base.stationRoute = {
        targets: Array.isArray(raw.stationRoute.targets) ? raw.stationRoute.targets.slice() : [],
        order: Array.isArray(raw.stationRoute.order) ? raw.stationRoute.order.slice() : [],
        minutesPerSession: Math.max(15, Math.min(240, Number(raw.stationRoute.minutesPerSession) || 45)),
        sessionsPerWeek: Math.max(1, Math.min(7, Number(raw.stationRoute.sessionsPerWeek) || 3)),
        focusMode: !!raw.stationRoute.focusMode,
        updatedAt: raw.stationRoute.updatedAt || null
      };
    }
    base.lessonBeats = raw.lessonBeats && typeof raw.lessonBeats === "object" ? Object.assign({}, raw.lessonBeats) : {};
    base.calibrations = Array.isArray(raw.calibrations) ? raw.calibrations.slice(0, 200) : [];
    base.mismatches = Array.isArray(raw.mismatches) ? raw.mismatches.slice(0, 120) : [];
    base.unlockedBreakpoints = raw.unlockedBreakpoints && typeof raw.unlockedBreakpoints === "object"
      ? Object.assign({}, raw.unlockedBreakpoints)
      : {};
    base.recallQueue = raw.recallQueue && typeof raw.recallQueue === "object"
      ? Object.assign({}, raw.recallQueue)
      : {};
    base.exemptionHistory = Array.isArray(raw.exemptionHistory) ? raw.exemptionHistory.slice(0, 60) : [];
    return base;
  }

  function getActiveStorageKey() {
    try {
      var session = (global.THPAuth && typeof global.THPAuth.getSession === "function")
        ? global.THPAuth.getSession()
        : null;
      if (!session) {
        var raw = (global.sessionStorage && global.sessionStorage.getItem("thp_session_v2")) ||
                  (global.localStorage && global.localStorage.getItem("thp_session_v2"));
        if (raw) session = JSON.parse(raw);
      }
      if (session && session.role === "student" && session.id && session.id !== "sv-01") {
        return STORAGE_KEY + "__" + String(session.id);
      }
    } catch (e) {}
    return STORAGE_KEY;
  }

  function getState() {
    try {
      if (global.localStorage) {
        var raw = global.localStorage.getItem(getActiveStorageKey());
        if (raw) return normalizeState(JSON.parse(raw));
      }
    } catch (e) {}
    return createEmptyState();
  }

  function saveState(state) {
    var normalized = normalizeState(state);
    try {
      if (global.localStorage) {
        global.localStorage.setItem(getActiveStorageKey(), JSON.stringify(normalized));
      }
    } catch (e) {}
    return normalized;
  }

  function resetState() {
    var fresh = createEmptyState();
    saveState(fresh);
    emitChange("reset", {});
    return fresh;
  }

  function toIdSet(input) {
    var set = {};
    if (!input) return set;
    if (typeof Set !== "undefined" && input instanceof Set) {
      input.forEach(function (v) { if (v) set[String(v)] = true; });
      return set;
    }
    if (Array.isArray(input)) {
      input.forEach(function (v) {
        if (typeof v === "string" && v) set[v] = true;
        else if (v && v.id) set[String(v.id)] = true;
      });
      return set;
    }
    if (typeof input === "object") {
      Object.keys(input).forEach(function (k) {
        if (input[k]) set[k] = true;
      });
    }
    return set;
  }

  /* ---------- 1. Curriculum & DAG Normalization ---------- */

  function setCurriculumData(payload) {
    if (!payload || typeof payload !== "object") return;
    if (payload.deepCs) {
      _curriculumDeepCs = payload.deepCs;
    } else if (payload.dag || payload.stationDag || payload.exemptionChecks || payload.methodology) {
      _curriculumDeepCs = payload;
    }
    if (Array.isArray(payload.chapters)) {
      _curriculumChapters = payload.chapters;
    }
    if (Array.isArray(payload.lessons)) {
      _curriculumLessons = payload.lessons;
    }
  }

  function normalizeDag(dagConfig) {
    var dag = {};
    // Bắt đầu từ bản đồ mặc định nếu không truyền dagConfig tùy chỉnh hoàn toàn
    var source = dagConfig || (_curriculumDeepCs && _curriculumDeepCs.dag) || null;

    if (!source) {
      Object.keys(DEFAULT_DAG).forEach(function (k) {
        dag[k] = clone(DEFAULT_DAG[k]);
      });
    } else if (Array.isArray(source.nodes)) {
      source.nodes.forEach(function (node, idx) {
        var id = node.id || node.chapterId;
        if (!id) return;
        dag[id] = {
          id: id,
          order: typeof node.order === "number" ? node.order : idx + 1,
          title: node.title || (DEFAULT_DAG[id] ? DEFAULT_DAG[id].title : id),
          mins: Number(node.estimatedMinutes || node.mins) || (DEFAULT_DAG[id] ? DEFAULT_DAG[id].mins : 60),
          hard: Array.isArray(node.hardGates)
            ? node.hardGates.slice()
            : Array.isArray(node.hard)
              ? node.hard.slice()
              : Array.isArray(node.prerequisites)
                ? node.prerequisites.slice()
                : [],
          soft: Array.isArray(node.softLinks)
            ? node.softLinks.slice()
            : Array.isArray(node.soft)
              ? node.soft.slice()
              : []
        };
      });
    } else if (source.hardGates && typeof source.hardGates === "object") {
      var ids = Object.keys(DEFAULT_DAG);
      Object.keys(source.hardGates).forEach(function (k) {
        if (ids.indexOf(k) === -1) ids.push(k);
      });
      ids.forEach(function (id, idx) {
        var def = DEFAULT_DAG[id] || { id: id, order: idx + 1, title: id, mins: 60, hard: [], soft: [] };
        var hardVal = source.hardGates[id];
        var softVal = source.softLinks && source.softLinks[id];
        dag[id] = {
          id: id,
          order: def.order,
          title: def.title,
          mins: def.mins,
          hard: Array.isArray(hardVal) ? hardVal.slice() : def.hard.slice(),
          soft: Array.isArray(softVal) ? softVal.slice() : def.soft.slice()
        };
      });
    } else if (typeof source === "object") {
      // Bản đồ trực tiếp { ch1: { hard: [], mins: ... }, ... }
      var keys = Object.keys(source);
      var idxCount = 0;
      keys.forEach(function (id) {
        var item = source[id];
        if (!item || typeof item !== "object") return;
        if (id === "recommendedRoutes" || id === "methodology" || id === "maxFanIn") return;
        idxCount += 1;
        var def = DEFAULT_DAG[id] || {};
        dag[id] = {
          id: item.id || id,
          order: typeof item.order === "number" ? item.order : (def.order || idxCount),
          title: item.title || def.title || id,
          mins: Number(item.estimatedMinutes || item.mins) || def.mins || 60,
          hard: Array.isArray(item.hardGates)
            ? item.hardGates.slice()
            : Array.isArray(item.hard)
              ? item.hard.slice()
              : Array.isArray(item.prerequisites)
                ? item.prerequisites.slice()
                : (def.hard ? def.hard.slice() : []),
          soft: Array.isArray(item.softLinks)
            ? item.softLinks.slice()
            : Array.isArray(item.soft)
              ? item.soft.slice()
              : (def.soft ? def.soft.slice() : [])
        };
      });
    }

    if (Object.keys(dag).length === 0) {
      Object.keys(DEFAULT_DAG).forEach(function (k) {
        dag[k] = clone(DEFAULT_DAG[k]);
      });
    }

    // Bổ sung tiêu đề từ danh sách chapters đã tải nếu có
    if (Array.isArray(_curriculumChapters)) {
      _curriculumChapters.forEach(function (ch) {
        if (ch && ch.id && dag[ch.id]) {
          if (ch.title) dag[ch.id].title = ch.title;
          if (typeof ch.order === "number") dag[ch.id].order = ch.order;
        }
      });
    }

    return dag;
  }

  function getCompletedChapterSet(explicitCompleted) {
    if (explicitCompleted !== undefined && explicitCompleted !== null) {
      return toIdSet(explicitCompleted);
    }
    var state = getState();
    var set = toIdSet(state.completedChapters);
    // Đồng bộ tự động với bài kiểm tra đã đạt trong THPStore
    try {
      if (global.THPStore && typeof global.THPStore.load === "function") {
        var attempts = global.THPStore.load("quizAttempts") || [];
        attempts.forEach(function (a) {
          if (a && a.chapterId && a.passed) {
            set[a.chapterId] = true;
          }
        });
      }
    } catch (e) {}
    return set;
  }

  function getExemptedChapterSet(explicitExempted) {
    if (explicitExempted !== undefined && explicitExempted !== null) {
      return toIdSet(explicitExempted);
    }
    var state = getState();
    return toIdSet(state.exemptedChapters);
  }

  function getCompletedChapters() {
    return Object.keys(getCompletedChapterSet());
  }

  function getExemptedChapters() {
    return getState().exemptedChapters;
  }

  function markChapterCompleted(chapterId) {
    if (!chapterId) return false;
    var state = getState();
    if (state.completedChapters.indexOf(chapterId) === -1) {
      state.completedChapters.push(chapterId);
      saveState(state);
      emitChange("chapter-completed", { chapterId: chapterId });
    }
    return true;
  }

  function markChapterExempted(chapterId, detail) {
    if (!chapterId) return false;
    var state = getState();
    state.exemptedChapters[chapterId] = Object.assign(
      {
        chapterId: chapterId,
        exemptedAt: nowIso(),
        passedByExemption: true,
        label: EXEMPTION_BADGE
      },
      detail || {}
    );
    saveState(state);
    emitChange("chapter-exempted", { chapterId: chapterId, detail: state.exemptedChapters[chapterId] });
    return state.exemptedChapters[chapterId];
  }

  function hickHymanBits(choiceCount) {
    var n = Math.max(0, Number(choiceCount) || 0);
    return Number((Math.log(n + 1) / Math.LN2).toFixed(2));
  }

  function hasFullLessonAccess() {
    try {
      if (global.THPAuth && typeof global.THPAuth.getSession === "function") {
        var s = global.THPAuth.getSession();
        if (s && s.fullAccess) return true;
      }
      var raw = (global.sessionStorage && global.sessionStorage.getItem("thp_session_v2")) ||
                (global.localStorage && global.localStorage.getItem("thp_session_v2"));
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.fullAccess) return true;
      }
    } catch (e) {}
    return false;
  }

  function getChapterStatus(chapterId, dagConfig, completedSetInput, exemptedSetInput) {
    var dag = normalizeDag(dagConfig);
    var node = dag[chapterId];
    var completed = getCompletedChapterSet(completedSetInput);
    var exempted = getExemptedChapterSet(exemptedSetInput);

    if (!node) {
      return {
        chapterId: chapterId,
        status: "locked",
        unlocked: false,
        missingPrereqs: [],
        label: "Chưa xác định"
      };
    }

    if (completed[chapterId]) {
      return {
        chapterId: chapterId,
        status: "completed",
        unlocked: true,
        missingPrereqs: [],
        label: "Đã hoàn thành"
      };
    }

    if (exempted[chapterId]) {
      return {
        chapterId: chapterId,
        status: "exempted",
        unlocked: true,
        missingPrereqs: [],
        label: EXEMPTION_BADGE
      };
    }

    if (hasFullLessonAccess()) {
      return {
        chapterId: chapterId,
        status: "ready",
        unlocked: true,
        missingPrereqs: [],
        label: "Đã mở toàn bộ"
      };
    }

    var missing = (node.hard || []).filter(function (prereqId) {
      return !completed[prereqId] && !exempted[prereqId];
    });

    if (missing.length === 0) {
      return {
        chapterId: chapterId,
        status: "ready",
        unlocked: true,
        missingPrereqs: [],
        label: "Sẵn sàng học"
      };
    }

    return {
      chapterId: chapterId,
      status: "locked",
      unlocked: false,
      missingPrereqs: missing,
      label: "Đang khóa (cần " + missing.join(", ") + ")"
    };
  }

  function isChapterUnlocked(chapterId, dagConfig) {
    return getChapterStatus(chapterId, dagConfig).unlocked;
  }

  function getActiveFrontier(completedSetInput, exemptedSetInput, dagConfig) {
    var dag = normalizeDag(dagConfig);
    var completed = getCompletedChapterSet(completedSetInput);
    var exempted = getExemptedChapterSet(exemptedSetInput);

    var fullAccess = hasFullLessonAccess();
    var ready = Object.keys(dag)
      .filter(function (id) {
        if (completed[id] || exempted[id]) return false;
        if (fullAccess) return true;
        return (dag[id].hard || []).every(function (p) {
          return !!completed[p] || !!exempted[p];
        });
      })
      .sort(function (a, b) {
        return (dag[a].order - dag[b].order) || a.localeCompare(b);
      });

    return {
      frontier: ready,
      choiceCount: ready.length,
      hickHymanBits: hickHymanBits(ready.length)
    };
  }

  /* ---------- 2. Gated DAG & Custom Route Builder ---------- */

  function buildCustomRoute(targetChapterIds, completedSetInput, exemptedSetInput, dagConfig) {
    var dag = normalizeDag(dagConfig);
    var targets = Array.isArray(targetChapterIds)
      ? targetChapterIds.slice()
      : (targetChapterIds ? [String(targetChapterIds)] : []);
    targets = targets.filter(function (id, idx, arr) {
      return !!dag[id] && arr.indexOf(id) === idx;
    });

    var completed = getCompletedChapterSet(completedSetInput);
    var exempted = getExemptedChapterSet(exemptedSetInput);
    var satisfied = {};
    Object.keys(completed).forEach(function (k) { satisfied[k] = "completed"; });
    Object.keys(exempted).forEach(function (k) {
      if (!satisfied[k]) satisfied[k] = "exempted";
    });

    var targetSet = toIdSet(targets);
    var needed = {};
    var satisfiedPrereqs = [];

    // Truy ngược toàn bộ tiền đề cứng (Minimum Prerequisite Closure)
    function collect(nodeId, visiting) {
      if (!dag[nodeId] || needed[nodeId]) return;
      if (visiting[nodeId]) return; // chống vòng lặp nếu cấu hình DAG có chu trình
      // Nếu node đã hoàn thành hoặc miễn trừ và không phải đích được chọn lại thì bỏ qua
      if (satisfied[nodeId] && !targetSet[nodeId]) {
        if (satisfiedPrereqs.indexOf(nodeId) === -1) satisfiedPrereqs.push(nodeId);
        return;
      }
      // Nếu node là đích nhưng chính nó đã đạt/miễn trừ, vẫn giữ trong satisfiedPrereqs nhưng không ép học lại tiền đề
      if (satisfied[nodeId] && targetSet[nodeId]) {
        if (satisfiedPrereqs.indexOf(nodeId) === -1) satisfiedPrereqs.push(nodeId);
        return;
      }
      visiting[nodeId] = true;
      needed[nodeId] = true;
      (dag[nodeId].hard || []).forEach(function (prereq) {
        collect(prereq, visiting);
      });
      visiting[nodeId] = false;
    }

    targets.forEach(function (t) {
      collect(t, {});
    });

    // Kahn's Topological Sort bảo đảm thứ tự tiên quyết 100% hợp lệ
    var neededIds = Object.keys(needed);
    var inDegree = {};
    var adj = {};
    neededIds.forEach(function (id) {
      inDegree[id] = 0;
      adj[id] = [];
    });

    neededIds.forEach(function (id) {
      (dag[id].hard || []).forEach(function (prereq) {
        if (needed[prereq]) {
          adj[prereq].push(id);
          inDegree[id] += 1;
        }
      });
    });

    function sortByOrder(a, b) {
      return (dag[a].order - dag[b].order) || a.localeCompare(b);
    }

    var queue = neededIds.filter(function (id) { return inDegree[id] === 0; }).sort(sortByOrder);
    var route = [];

    while (queue.length > 0) {
      var curr = queue.shift();
      route.push(curr);
      adj[curr].forEach(function (next) {
        inDegree[next] -= 1;
        if (inDegree[next] === 0) {
          queue.push(next);
          queue.sort(sortByOrder);
        }
      });
    }

    var valid = route.length === neededIds.length;
    var estimatedMinutes = route.reduce(function (sum, id) {
      return sum + (dag[id] ? dag[id].mins : 0);
    }, 0);

    var missingPrereqs = route.filter(function (id) { return !targetSet[id]; });
    var steps = route.map(function (id, index) {
      var st = getChapterStatus(id, dag, completed, exempted);
      return {
        index: index + 1,
        chapterId: id,
        title: dag[id].title,
        mins: dag[id].mins,
        isTarget: !!targetSet[id],
        hardGates: (dag[id].hard || []).slice(),
        softLinks: (dag[id].soft || []).slice(),
        status: st.status,
        unlocked: st.unlocked,
        missingPrereqs: st.missingPrereqs
      };
    });

    var frontierInfo = getActiveFrontier(completed, exempted, dag);

    return {
      targets: targets,
      route: route,
      steps: steps,
      missingPrereqs: missingPrereqs,
      satisfiedPrereqs: satisfiedPrereqs,
      estimatedMinutes: estimatedMinutes,
      hickHymanBits: frontierInfo.hickHymanBits,
      activeFrontier: frontierInfo.frontier,
      valid: valid,
      error: valid ? null : "Đồ thị phụ thuộc chứa chu trình không hợp lệ."
    };
  }

  function validateRouteOrder(proposedOrder, completedSetInput, exemptedSetInput, dagConfig) {
    var dag = normalizeDag(dagConfig);
    var order = Array.isArray(proposedOrder) ? proposedOrder.slice() : [];
    var seen = {};
    var completed = getCompletedChapterSet(completedSetInput);
    var exempted = getExemptedChapterSet(exemptedSetInput);

    Object.keys(completed).forEach(function (k) { seen[k] = true; });
    Object.keys(exempted).forEach(function (k) { seen[k] = true; });

    for (var i = 0; i < order.length; i++) {
      var id = order[i];
      var node = dag[id];
      if (!node) continue;
      var hard = node.hard || [];
      for (var j = 0; j < hard.length; j++) {
        var prereq = hard[j];
        if (!seen[prereq]) {
          var prereqTitle = dag[prereq] ? dag[prereq].title : prereq;
          return {
            valid: false,
            order: order,
            violation: {
              chapterId: id,
              missingPrereq: prereq,
              message: "Cần hoàn thành " + prereqTitle + " trước khi mở " + node.title + " — hoặc làm Kiểm tra Miễn trừ 3 phút."
            }
          };
        }
      }
      seen[id] = true;
    }

    return {
      valid: true,
      order: order,
      violation: null
    };
  }

  function saveCustomRoute(targetChapterIds, orderInput, dagConfig) {
    var targets = Array.isArray(targetChapterIds) ? targetChapterIds.slice() : [];
    var built = buildCustomRoute(targets, undefined, undefined, dagConfig);
    var finalOrder = Array.isArray(orderInput) && orderInput.length ? orderInput.slice() : built.route;

    var check = validateRouteOrder(finalOrder, undefined, undefined, dagConfig);
    if (!check.valid) {
      return {
        saved: false,
        valid: false,
        violation: check.violation,
        route: built.route
      };
    }

    var state = getState();
    state.customRoute = {
      targets: targets,
      order: finalOrder,
      updatedAt: nowIso()
    };
    saveState(state);
    emitChange("custom-route", { customRoute: state.customRoute });

    return {
      saved: true,
      valid: true,
      customRoute: state.customRoute,
      built: built
    };
  }

  function reorderCustomRoute(fromIndex, toIndex, dagConfig) {
    var state = getState();
    var current = (state.customRoute && state.customRoute.order) ? state.customRoute.order.slice() : [];
    if (
      fromIndex < 0 || fromIndex >= current.length ||
      toIndex < 0 || toIndex >= current.length ||
      fromIndex === toIndex
    ) {
      return { valid: true, saved: false, order: current, violation: null };
    }

    var moved = current.splice(fromIndex, 1)[0];
    current.splice(toIndex, 0, moved);

    var check = validateRouteOrder(current, undefined, undefined, dagConfig);
    if (!check.valid) {
      return {
        valid: false,
        saved: false,
        order: state.customRoute.order.slice(),
        violation: check.violation
      };
    }

    state.customRoute.order = current;
    state.customRoute.updatedAt = nowIso();
    saveState(state);
    emitChange("custom-route-reordered", { order: current });

    return {
      valid: true,
      saved: true,
      order: current,
      violation: null
    };
  }

  function getCustomRoute() {
    var state = getState();
    return clone(state.customRoute);
  }

  /* ---------- 2B. 17-Station 2D Branching DAG & Study Schedule ---------- */

  function getCompletedLessonSet() {
    var set = {};
    try {
      if (global.THPStore && typeof global.THPStore.load === "function") {
        var list = global.THPStore.load("completedLessons") || [];
        if (Array.isArray(list)) {
          list.forEach(function (id) {
            if (id) set[String(id)] = true;
          });
        }
      }
    } catch (e) {}
    return set;
  }

  function normalizeStationDag(stationDagConfig) {
    var source = stationDagConfig || (_curriculumDeepCs && _curriculumDeepCs.stationDag) || null;
    var defaultMap = {};
    DEFAULT_STATION_DAG.stations.forEach(function (st) {
      defaultMap[st.id] = st;
    });

    var rawStations = [];
    if (source && Array.isArray(source.stations) && source.stations.length) {
      rawStations = source.stations;
    } else if (source && source.stations && typeof source.stations === "object") {
      rawStations = Object.keys(source.stations).map(function (k) {
        return Object.assign({ id: k }, source.stations[k]);
      });
    } else if (source && Array.isArray(source.nodes) && source.nodes.length) {
      rawStations = source.nodes;
    } else {
      rawStations = DEFAULT_STATION_DAG.stations;
    }

    var stations = [];
    var stationMap = {};

    rawStations.forEach(function (item, idx) {
      if (!item || typeof item !== "object") return;
      var id = item.id || item.stationId;
      if (!id) return;
      var def = defaultMap[id] || {};
      var titleStd = item.titleStandard || (item.title && item.title.standard) || (typeof item.title === "string" ? item.title : "") || def.titleStandard || id;
      var titleOcn = item.titleOcean || (item.title && item.title.ocean) || def.titleOcean || titleStd;
      var hookStd = item.curiosityHookStandard || (item.curiosityHook && item.curiosityHook.standard) || (typeof item.curiosityHook === "string" ? item.curiosityHook : "") || def.curiosityHookStandard || "";
      var hookOcn = item.curiosityHookOcean || (item.curiosityHook && item.curiosityHook.ocean) || def.curiosityHookOcean || hookStd;
      var prereqs = Array.isArray(item.prereqs)
        ? item.prereqs.slice()
        : Array.isArray(item.hardGates)
          ? item.hardGates.slice()
          : Array.isArray(item.hard)
            ? item.hard.slice()
            : (Array.isArray(def.prereqs) ? def.prereqs.slice() : []);
      var lessonIds = Array.isArray(item.lessonIds)
        ? item.lessonIds.slice()
        : (Array.isArray(def.lessonIds) ? def.lessonIds.slice() : []);

      var normalized = {
        id: id,
        order: typeof item.order === "number" ? item.order : (typeof def.order === "number" ? def.order : idx + 1),
        chapterId: item.chapterId || def.chapterId || ("ch" + String(id).replace(/^R(\d+).*/, "$1")),
        region: item.region || def.region || String(id).split("-")[0] || "R1",
        zone: item.zone || def.zone || (String(id).split("-")[1] || "Z1").replace(/[a-z]+$/i, ""),
        depthRange: item.depthRange || def.depthRange || "",
        titleStandard: titleStd,
        titleOcean: titleOcn,
        curiosityHookStandard: hookStd,
        curiosityHookOcean: hookOcn,
        lessonIds: lessonIds,
        estimatedMinutes: Number(item.estimatedMinutes || item.mins) || def.estimatedMinutes || 45,
        prereqs: prereqs
      };
      stations.push(normalized);
      stationMap[id] = normalized;
    });

    if (!stations.length) {
      DEFAULT_STATION_DAG.stations.forEach(function (st) {
        var c = clone(st);
        stations.push(c);
        stationMap[c.id] = c;
      });
    }

    stations.sort(function (a, b) {
      return (a.order - b.order) || a.id.localeCompare(b.id);
    });

    var entryStations = (source && Array.isArray(source.entryStations) && source.entryStations.length)
      ? source.entryStations.filter(function (id) { return !!stationMap[id]; })
      : stations.filter(function (st) { return !st.prereqs || st.prereqs.length === 0; }).map(function (st) { return st.id; });

    var rawSoft = (source && Array.isArray(source.softLinks)) ? source.softLinks : DEFAULT_STATION_DAG.softLinks;
    var softLinks = [];
    rawSoft.forEach(function (link) {
      if (Array.isArray(link) && link.length >= 2 && stationMap[link[0]] && stationMap[link[1]]) {
        softLinks.push([link[0], link[1]]);
      } else if (link && typeof link === "object" && link.from && link.to && stationMap[link.from] && stationMap[link.to]) {
        softLinks.push([link.from, link.to]);
      }
    });

    var regions = (source && Array.isArray(source.regions) && source.regions.length)
      ? source.regions.map(function (r, idx) {
          var defR = DEFAULT_REGIONS[idx] || {};
          return Object.assign({}, defR, r, {
            titleStandard: r.titleStandard || (r.title && r.title.standard) || defR.titleStandard || r.id,
            titleOcean: r.titleOcean || (r.title && r.title.ocean) || defR.titleOcean || r.id,
            subtitleStandard: r.subtitleStandard || (r.subtitle && r.subtitle.standard) || defR.subtitleStandard || "",
            subtitleOcean: r.subtitleOcean || (r.subtitle && r.subtitle.ocean) || defR.subtitleOcean || ""
          });
        })
      : clone(DEFAULT_REGIONS);

    var zones = (source && Array.isArray(source.zones) && source.zones.length)
      ? source.zones.map(function (z, idx) {
          var defZ = DEFAULT_ZONES[idx] || {};
          return Object.assign({}, defZ, z, {
            depthLabel: z.depthLabel || z.depthBand || defZ.depthLabel || "",
            titleStandard: z.titleStandard || (z.label && z.label.standard) || (z.title && z.title.standard) || defZ.titleStandard || z.id,
            titleOcean: z.titleOcean || (z.label && z.label.ocean) || (z.title && z.title.ocean) || defZ.titleOcean || z.id
          });
        })
      : clone(DEFAULT_ZONES);

    return {
      stations: stations,
      stationMap: stationMap,
      entryStations: entryStations,
      softLinks: softLinks,
      regions: regions,
      zones: zones,
      maxFanIn: (source && Number(source.maxFanIn)) || 2
    };
  }

  function isStationId(id, stationDagConfig) {
    if (!id) return false;
    var sDag = normalizeStationDag(stationDagConfig);
    return !!sDag.stationMap[id];
  }

  function getStationTitleForMode(station, mode) {
    if (!station) return "";
    var m = mode || getCurrentMode();
    return m === "ocean" ? (station.titleOcean || station.titleStandard || station.id) : (station.titleStandard || station.titleOcean || station.id);
  }

  function getStationHookForMode(station, mode) {
    if (!station) return "";
    var m = mode || getCurrentMode();
    return m === "ocean" ? (station.curiosityHookOcean || station.curiosityHookStandard || "") : (station.curiosityHookStandard || station.curiosityHookOcean || "");
  }

  function getCompletedStationSet(explicitCompleted, stationDagConfig) {
    if (explicitCompleted !== undefined && explicitCompleted !== null) {
      return toIdSet(explicitCompleted);
    }
    var state = getState();
    var set = toIdSet(state.completedStations);
    var completedChapters = getCompletedChapterSet();
    var completedLessons = getCompletedLessonSet();
    var sDag = normalizeStationDag(stationDagConfig);

    sDag.stations.forEach(function (st) {
      if (completedChapters[st.chapterId]) {
        set[st.id] = true;
        return;
      }
      if (st.lessonIds.length > 0 && st.lessonIds.every(function (lid) { return !!completedLessons[lid]; })) {
        set[st.id] = true;
      }
    });
    return set;
  }

  function getExemptedStationSet(explicitExempted, stationDagConfig) {
    if (explicitExempted !== undefined && explicitExempted !== null) {
      return toIdSet(explicitExempted);
    }
    var state = getState();
    var set = toIdSet(state.exemptedStations);
    var exemptedChapters = getExemptedChapterSet();
    var sDag = normalizeStationDag(stationDagConfig);
    sDag.stations.forEach(function (st) {
      if (exemptedChapters[st.chapterId]) {
        set[st.id] = true;
      }
    });
    return set;
  }

  function markStationCompleted(stationId) {
    if (!stationId) return false;
    var state = getState();
    if (state.completedStations.indexOf(stationId) === -1) {
      state.completedStations.push(stationId);
      saveState(state);
      emitChange("station-completed", { stationId: stationId });
    }
    return true;
  }

  function markStationExempted(stationId, detail) {
    if (!stationId) return false;
    var state = getState();
    state.exemptedStations[stationId] = Object.assign(
      {
        stationId: stationId,
        exemptedAt: nowIso(),
        passedByExemption: true,
        label: EXEMPTION_BADGE
      },
      detail || {}
    );
    saveState(state);
    emitChange("station-exempted", { stationId: stationId, detail: state.exemptedStations[stationId] });
    return state.exemptedStations[stationId];
  }

  function getStationHaze(stationId, nowMs, stationDagConfig) {
    var sDag = normalizeStationDag(stationDagConfig);
    var st = sDag.stationMap[stationId];
    if (!st) {
      return { stationId: stationId, hasHaze: false, hazeCount: 0, trackedCount: 0, minRetention: 1, minRetentionPct: 100, hazeItems: [] };
    }
    var lessonSet = toIdSet(st.lessonIds);
    var queue = getRecallQueue({ nowMs: nowMs });
    var items = queue.filter(function (item) {
      return !!lessonSet[item.lessonId];
    });
    var hazeItems = items.filter(function (i) { return i.hazeActive; });
    var minRetention = items.length
      ? Math.min.apply(null, items.map(function (i) { return i.retention; }))
      : 1;
    return {
      stationId: stationId,
      chapterId: st.chapterId,
      hasHaze: hazeItems.length > 0,
      hazeCount: hazeItems.length,
      trackedCount: items.length,
      minRetention: minRetention,
      minRetentionPct: Math.round(minRetention * 100),
      hazeItems: hazeItems
    };
  }

  function getStationStatus(stationId, stationDagConfig, completedSetInput, exemptedSetInput) {
    var sDag = normalizeStationDag(stationDagConfig);
    var st = sDag.stationMap[stationId];
    var completed = getCompletedStationSet(completedSetInput, sDag);
    var exempted = getExemptedStationSet(exemptedSetInput, sDag);
    var completedLessons = getCompletedLessonSet();
    var mode = getCurrentMode();

    if (!st) {
      return {
        stationId: stationId,
        chapterId: "",
        region: "",
        zone: "",
        status: "locked",
        unlocked: false,
        missingPrereqs: [],
        completedLessonsCount: 0,
        totalLessonsCount: 0,
        progressPct: 0,
        haze: { hasHaze: false, hazeCount: 0, minRetention: 1, minRetentionPct: 100, hazeItems: [] },
        label: "Chưa xác định"
      };
    }

    var totalLessons = st.lessonIds.length;
    var doneLessons = st.lessonIds.filter(function (lid) { return !!completedLessons[lid]; }).length;
    if (completed[stationId] && doneLessons < totalLessons) {
      doneLessons = totalLessons;
    }
    var progressPct = totalLessons > 0 ? Math.round((doneLessons / totalLessons) * 100) : (completed[stationId] ? 100 : 0);
    var haze = getStationHaze(stationId, undefined, sDag);

    var base = {
      stationId: st.id,
      chapterId: st.chapterId,
      region: st.region,
      zone: st.zone,
      depthRange: st.depthRange,
      title: getStationTitleForMode(st, mode),
      completedLessonsCount: doneLessons,
      totalLessonsCount: totalLessons,
      progressPct: progressPct,
      haze: haze
    };

    if (completed[stationId]) {
      return Object.assign(base, {
        status: "completed",
        unlocked: true,
        missingPrereqs: [],
        label: "Đã hoàn thành"
      });
    }

    if (exempted[stationId]) {
      return Object.assign(base, {
        status: "exempted",
        unlocked: true,
        missingPrereqs: [],
        label: EXEMPTION_BADGE
      });
    }

    if (hasFullLessonAccess()) {
      return Object.assign(base, {
        status: "ready",
        unlocked: true,
        missingPrereqs: [],
        label: "Đã mở toàn bộ"
      });
    }

    var missing = (st.prereqs || []).filter(function (pid) {
      return !completed[pid] && !exempted[pid];
    });

    if (missing.length === 0) {
      return Object.assign(base, {
        status: "ready",
        unlocked: true,
        missingPrereqs: [],
        label: "Sẵn sàng học"
      });
    }

    return Object.assign(base, {
      status: "locked",
      unlocked: false,
      missingPrereqs: missing,
      label: "Chưa mở (cần " + missing.join(", ") + ")"
    });
  }

  function getStations(stationDagConfig, completedSetInput, exemptedSetInput) {
    var sDag = normalizeStationDag(stationDagConfig);
    var mode = getCurrentMode();
    return sDag.stations.map(function (st) {
      var statusObj = getStationStatus(st.id, sDag, completedSetInput, exemptedSetInput);
      return Object.assign({}, st, {
        title: getStationTitleForMode(st, mode),
        curiosityHook: getStationHookForMode(st, mode),
        status: statusObj.status,
        unlocked: statusObj.unlocked,
        missingPrereqs: statusObj.missingPrereqs,
        completedLessonsCount: statusObj.completedLessonsCount,
        totalLessonsCount: statusObj.totalLessonsCount,
        progressPct: statusObj.progressPct,
        haze: statusObj.haze,
        statusLabel: statusObj.label
      });
    });
  }

  function getActiveStationFrontier(completedSetInput, exemptedSetInput, stationDagConfig) {
    var sDag = normalizeStationDag(stationDagConfig);
    var completed = getCompletedStationSet(completedSetInput, sDag);
    var exempted = getExemptedStationSet(exemptedSetInput, sDag);
    var fullAccess = hasFullLessonAccess();

    var readyStations = sDag.stations.filter(function (st) {
      if (completed[st.id] || exempted[st.id]) return false;
      if (fullAccess) return true;
      return (st.prereqs || []).every(function (p) {
        return !!completed[p] || !!exempted[p];
      });
    });

    var zoneOrder = { Z1: 1, Z2: 2, Z3: 3, Z4: 4 };
    readyStations.sort(function (a, b) {
      var za = zoneOrder[a.zone] || 9;
      var zb = zoneOrder[b.zone] || 9;
      if (za !== zb) return za - zb;
      return (a.order - b.order) || a.id.localeCompare(b.id);
    });

    var frontierIds = readyStations.map(function (st) { return st.id; });
    return {
      frontier: frontierIds,
      stations: readyStations.map(function (st) {
        return Object.assign({}, st, { title: getStationTitleForMode(st) });
      }),
      choiceCount: frontierIds.length,
      hickHymanBits: hickHymanBits(frontierIds.length)
    };
  }

  function collectMissingPrereqClosure(targetId, isStation, completedSet, exemptedSet, config) {
    var missingMap = {};
    var orderList = [];

    if (isStation) {
      var sDag = normalizeStationDag(config);
      var targetNode = sDag.stationMap[targetId];
      if (!targetNode) return [];

      var visitStation = function (nodeId, visiting) {
        var node = sDag.stationMap[nodeId];
        if (!node || visiting[nodeId]) return;
        visiting[nodeId] = true;
        (node.prereqs || []).forEach(function (pid) {
          if (!completedSet[pid] && !exemptedSet[pid]) {
            visitStation(pid, visiting);
            if (!missingMap[pid]) {
              missingMap[pid] = true;
              orderList.push(pid);
            }
          }
        });
        visiting[nodeId] = false;
      };
      visitStation(targetId, {});
      return orderList;
    }

    var dag = normalizeDag(config);
    var chNode = dag[targetId];
    if (!chNode) return [];

    var visitChapter = function (nodeId, visiting) {
      var node = dag[nodeId];
      if (!node || visiting[nodeId]) return;
      visiting[nodeId] = true;
      (node.hard || []).forEach(function (pid) {
        if (!completedSet[pid] && !exemptedSet[pid]) {
          visitChapter(pid, visiting);
          if (!missingMap[pid]) {
            missingMap[pid] = true;
            orderList.push(pid);
          }
        }
      });
      visiting[nodeId] = false;
    };
    visitChapter(targetId, {});
    return orderList;
  }

  function buildStationRoute(targetIds, completedSetInput, exemptedSetInput, stationDagConfig) {
    var sDag = normalizeStationDag(stationDagConfig);
    var targets = Array.isArray(targetIds)
      ? targetIds.slice()
      : (targetIds ? [String(targetIds)] : []);
    targets = targets.filter(function (id, idx, arr) {
      return !!sDag.stationMap[id] && arr.indexOf(id) === idx;
    });

    var completed = getCompletedStationSet(completedSetInput, sDag);
    var exempted = getExemptedStationSet(exemptedSetInput, sDag);
    var satisfied = {};
    Object.keys(completed).forEach(function (k) { satisfied[k] = "completed"; });
    Object.keys(exempted).forEach(function (k) {
      if (!satisfied[k]) satisfied[k] = "exempted";
    });

    var targetSet = toIdSet(targets);
    var needed = {};
    var satisfiedPrereqs = [];

    function collect(nodeId, visiting) {
      var node = sDag.stationMap[nodeId];
      if (!node || needed[nodeId] || visiting[nodeId]) return;
      if (satisfied[nodeId]) {
        if (satisfiedPrereqs.indexOf(nodeId) === -1) satisfiedPrereqs.push(nodeId);
        return;
      }
      visiting[nodeId] = true;
      needed[nodeId] = true;
      (node.prereqs || []).forEach(function (pid) {
        collect(pid, visiting);
      });
      visiting[nodeId] = false;
    }

    targets.forEach(function (t) {
      collect(t, {});
    });

    var neededIds = Object.keys(needed);
    var inDegree = {};
    var adj = {};
    neededIds.forEach(function (id) {
      inDegree[id] = 0;
      adj[id] = [];
    });

    neededIds.forEach(function (id) {
      (sDag.stationMap[id].prereqs || []).forEach(function (pid) {
        if (needed[pid]) {
          adj[pid].push(id);
          inDegree[id] += 1;
        }
      });
    });

    var zoneRank = { Z1: 1, Z2: 2, Z3: 3, Z4: 4 };
    function sortStation(a, b) {
      var na = sDag.stationMap[a];
      var nb = sDag.stationMap[b];
      var za = zoneRank[na.zone] || 9;
      var zb = zoneRank[nb.zone] || 9;
      if (za !== zb) return za - zb;
      return (na.order - nb.order) || a.localeCompare(b);
    }

    var queue = neededIds.filter(function (id) { return inDegree[id] === 0; }).sort(sortStation);
    var route = [];
    while (queue.length > 0) {
      var curr = queue.shift();
      route.push(curr);
      adj[curr].forEach(function (next) {
        inDegree[next] -= 1;
        if (inDegree[next] === 0) {
          queue.push(next);
          queue.sort(sortStation);
        }
      });
    }

    var valid = route.length === neededIds.length;
    var estimatedMinutes = route.reduce(function (sum, id) {
      return sum + (sDag.stationMap[id] ? sDag.stationMap[id].estimatedMinutes : 0);
    }, 0);
    var mode = getCurrentMode();

    var missingPrereqs = route.filter(function (id) { return !targetSet[id]; });
    var steps = route.map(function (id, index) {
      var node = sDag.stationMap[id];
      var st = getStationStatus(id, sDag, completed, exempted);
      return {
        index: index + 1,
        stationId: id,
        chapterId: node.chapterId,
        region: node.region,
        zone: node.zone,
        depthRange: node.depthRange,
        title: getStationTitleForMode(node, mode),
        estimatedMinutes: node.estimatedMinutes,
        mins: node.estimatedMinutes,
        lessonIds: node.lessonIds.slice(),
        isTarget: !!targetSet[id],
        prereqs: (node.prereqs || []).slice(),
        status: st.status,
        unlocked: st.unlocked,
        missingPrereqs: st.missingPrereqs,
        progressPct: st.progressPct
      };
    });

    var frontierInfo = getActiveStationFrontier(completed, exempted, sDag);

    return {
      targets: targets,
      route: route,
      steps: steps,
      missingPrereqs: missingPrereqs,
      satisfiedPrereqs: satisfiedPrereqs,
      estimatedMinutes: estimatedMinutes,
      hickHymanBits: frontierInfo.hickHymanBits,
      activeFrontier: frontierInfo.frontier,
      valid: valid,
      error: valid ? null : "Thứ tự trạm chứa vòng phụ thuộc không hợp lệ."
    };
  }

  function validateStationOrder(proposedOrder, completedSetInput, exemptedSetInput, stationDagConfig) {
    var sDag = normalizeStationDag(stationDagConfig);
    var order = Array.isArray(proposedOrder) ? proposedOrder.slice() : [];
    var seen = {};
    var completed = getCompletedStationSet(completedSetInput, sDag);
    var exempted = getExemptedStationSet(exemptedSetInput, sDag);
    var mode = getCurrentMode();

    Object.keys(completed).forEach(function (k) { seen[k] = true; });
    Object.keys(exempted).forEach(function (k) { seen[k] = true; });

    for (var i = 0; i < order.length; i++) {
      var id = order[i];
      var node = sDag.stationMap[id];
      if (!node) continue;
      var prereqs = node.prereqs || [];
      for (var j = 0; j < prereqs.length; j++) {
        var pid = prereqs[j];
        if (!seen[pid]) {
          var pNode = sDag.stationMap[pid];
          var nodeTitle = getStationTitleForMode(node, mode);
          var prereqTitle = pNode ? getStationTitleForMode(pNode, mode) : pid;
          return {
            ok: false,
            valid: false,
            order: order,
            blockedBy: {
              stationId: id,
              missingPrereq: pid,
              stationTitle: nodeTitle,
              prereqTitle: prereqTitle
            },
            reason: "Cần hoàn thành \"" + prereqTitle + "\" (" + pid + ") trước khi học \"" + nodeTitle + "\" (" + id + ") — hoặc làm Kiểm tra nhanh 3 phút để mở sớm."
          };
        }
      }
      seen[id] = true;
    }

    return {
      ok: true,
      valid: true,
      order: order,
      blockedBy: null,
      reason: null
    };
  }

  function reorderStationRoute(order, fromIdx, toIdx, completedSetInput, exemptedSetInput, stationDagConfig) {
    var baseOrder = Array.isArray(order)
      ? order.slice()
      : ((getState().stationRoute && Array.isArray(getState().stationRoute.order)) ? getState().stationRoute.order.slice() : []);

    var from = Number(fromIdx);
    var to = Number(toIdx);
    if (
      isNaN(from) || isNaN(to) ||
      from < 0 || from >= baseOrder.length ||
      to < 0 || to >= baseOrder.length ||
      from === to
    ) {
      return {
        ok: true,
        order: baseOrder,
        blockedBy: null,
        reason: null
      };
    }

    var candidate = baseOrder.slice();
    var moved = candidate.splice(from, 1)[0];
    candidate.splice(to, 0, moved);

    var check = validateStationOrder(candidate, completedSetInput, exemptedSetInput, stationDagConfig);
    if (!check.ok) {
      return {
        ok: false,
        order: baseOrder,
        blockedBy: check.blockedBy,
        reason: check.reason
      };
    }

    return {
      ok: true,
      order: candidate,
      blockedBy: null,
      reason: null
    };
  }

  function saveStationRoute(targetIds, orderInput, scheduleOpts, stationDagConfig) {
    var targets = Array.isArray(targetIds) ? targetIds.slice() : [];
    var built = buildStationRoute(targets, undefined, undefined, stationDagConfig);
    var finalOrder = Array.isArray(orderInput) && orderInput.length ? orderInput.slice() : built.route;
    var check = validateStationOrder(finalOrder, undefined, undefined, stationDagConfig);
    if (!check.ok) {
      return {
        saved: false,
        ok: false,
        blockedBy: check.blockedBy,
        reason: check.reason,
        route: built.route
      };
    }

    var opts = scheduleOpts || {};
    var state = getState();
    var minsPerSession = Math.max(15, Math.min(240, Number(opts.minutesPerSession) || state.stationRoute.minutesPerSession || 45));
    var sessionsPerWeek = Math.max(1, Math.min(7, Number(opts.sessionsPerWeek) || state.stationRoute.sessionsPerWeek || 3));
    var focusMode = opts.focusMode !== undefined ? !!opts.focusMode : !!state.stationRoute.focusMode;

    state.stationRoute = {
      targets: targets,
      order: finalOrder,
      minutesPerSession: minsPerSession,
      sessionsPerWeek: sessionsPerWeek,
      focusMode: focusMode,
      updatedAt: nowIso()
    };
    saveState(state);
    emitChange("station-route", { stationRoute: state.stationRoute });

    return {
      saved: true,
      ok: true,
      stationRoute: clone(state.stationRoute),
      built: built,
      schedule: buildStudySchedule(finalOrder, minsPerSession, sessionsPerWeek, { stationDagConfig: stationDagConfig })
    };
  }

  function getStationRoute() {
    var state = getState();
    return clone(state.stationRoute);
  }

  function setStationFocusMode(enabled) {
    var state = getState();
    state.stationRoute.focusMode = !!enabled;
    state.stationRoute.updatedAt = nowIso();
    saveState(state);
    emitChange("station-focus-mode", { focusMode: state.stationRoute.focusMode });
    return state.stationRoute.focusMode;
  }

  function clearStationRoute() {
    var state = getState();
    state.stationRoute = {
      targets: [],
      order: [],
      minutesPerSession: state.stationRoute.minutesPerSession || 45,
      sessionsPerWeek: state.stationRoute.sessionsPerWeek || 3,
      focusMode: false,
      updatedAt: nowIso()
    };
    saveState(state);
    emitChange("station-route-cleared", {});
    return clone(state.stationRoute);
  }

  function formatDateYmd(dateObj) {
    var y = dateObj.getFullYear();
    var m = String(dateObj.getMonth() + 1).padStart(2, "0");
    var d = String(dateObj.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function formatDateVn(dateObj) {
    var y = dateObj.getFullYear();
    var m = String(dateObj.getMonth() + 1).padStart(2, "0");
    var d = String(dateObj.getDate()).padStart(2, "0");
    return d + "/" + m + "/" + y;
  }

  function buildStudySchedule(order, minutesPerSession, sessionsPerWeek, options) {
    var opts = options || {};
    var minsCap = Math.max(15, Math.min(240, Math.round(Number(minutesPerSession) || 45)));
    var sessPerWk = Math.max(1, Math.min(7, Math.round(Number(sessionsPerWeek) || 3)));
    var list = Array.isArray(order) ? order.slice() : [];
    var sDag = normalizeStationDag(opts.stationDagConfig);
    var chDag = normalizeDag(opts.dagConfig);
    var mode = getCurrentMode();
    var startDate = opts.startDate ? new Date(opts.startDate) : new Date();
    if (isNaN(startDate.getTime())) startDate = new Date();

    var resolvedItems = list.map(function (entry) {
      var id = typeof entry === "string" ? entry : (entry && (entry.stationId || entry.chapterId || entry.id));
      if (!id) return null;
      if (sDag.stationMap[id]) {
        var st = sDag.stationMap[id];
        return {
          id: st.id,
          kind: "station",
          chapterId: st.chapterId,
          title: getStationTitleForMode(st, mode),
          minutes: Number((entry && (entry.estimatedMinutes || entry.mins)) || st.estimatedMinutes) || 45
        };
      }
      if (chDag[id]) {
        var ch = chDag[id];
        return {
          id: ch.id,
          kind: "chapter",
          chapterId: ch.id,
          title: ch.title || ch.id,
          minutes: Number((entry && (entry.estimatedMinutes || entry.mins)) || ch.mins) || 60
        };
      }
      return {
        id: id,
        kind: "item",
        chapterId: "",
        title: (entry && entry.title) || id,
        minutes: Number(entry && (entry.estimatedMinutes || entry.mins)) || 45
      };
    }).filter(Boolean);

    var sessions = [];
    var currentSession = null;

    function openNewSession() {
      var num = sessions.length + 1;
      var wk = Math.ceil(num / sessPerWk);
      currentSession = {
        sessionNumber: num,
        week: wk,
        items: [],
        totalMinutes: 0
      };
      sessions.push(currentSession);
    }

    resolvedItems.forEach(function (item) {
      var remaining = Math.max(5, item.minutes);
      var totalParts = Math.ceil(remaining / minsCap);
      var partIndex = 0;

      while (remaining > 0) {
        if (!currentSession) openNewSession();
        var spaceLeft = minsCap - currentSession.totalMinutes;
        // Nếu còn chỗ quá nhỏ (< 15 phút) và mục này dài hơn chỗ còn lại, sang buổi mới cho gọn
        if (spaceLeft < Math.min(15, remaining) && currentSession.items.length > 0) {
          openNewSession();
          spaceLeft = minsCap;
        }
        var alloc = Math.min(remaining, spaceLeft);
        partIndex += 1;
        var isSplit = alloc < item.minutes;
        currentSession.items.push({
          id: item.id,
          kind: item.kind,
          chapterId: item.chapterId,
          title: item.title,
          minutes: item.minutes,
          chunkMinutes: alloc,
          isPartial: isSplit,
          partLabel: isSplit ? ("Phần " + partIndex + "/" + Math.max(totalParts, partIndex)) : ""
        });
        currentSession.totalMinutes += alloc;
        remaining -= alloc;
      }
    });

    var weeksMap = {};
    var weeks = [];
    sessions.forEach(function (s) {
      if (!weeksMap[s.week]) {
        weeksMap[s.week] = {
          week: s.week,
          sessions: [],
          totalMinutes: 0,
          itemIds: []
        };
        weeks.push(weeksMap[s.week]);
      }
      weeksMap[s.week].sessions.push(s);
      weeksMap[s.week].totalMinutes += s.totalMinutes;
      s.items.forEach(function (it) {
        if (weeksMap[s.week].itemIds.indexOf(it.id) === -1) {
          weeksMap[s.week].itemIds.push(it.id);
        }
      });
    });

    var totalMinutes = resolvedItems.reduce(function (sum, it) { return sum + it.minutes; }, 0);
    var totalSessions = sessions.length;
    var totalWeeks = weeks.length;
    var totalDaysSpan = totalSessions === 0
      ? 0
      : Math.max(1, Math.ceil((totalSessions / sessPerWk) * 7));
    var endDate = new Date(startDate.getTime() + totalDaysSpan * MS_PER_DAY);

    return {
      order: resolvedItems.map(function (it) { return it.id; }),
      minutesPerSession: minsCap,
      sessionsPerWeek: sessPerWk,
      totalMinutes: totalMinutes,
      totalHours: Number((totalMinutes / 60).toFixed(1)),
      totalSessions: totalSessions,
      totalWeeks: totalWeeks,
      sessions: sessions,
      weeks: weeks,
      startDate: formatDateYmd(startDate),
      estimatedCompletionDate: formatDateYmd(endDate),
      estimatedCompletionLabel: formatDateVn(endDate),
      summaryText: totalSessions === 0
        ? "Bạn đã hoàn thành toàn bộ mục tiêu trong lộ trình này."
        : (totalSessions + " buổi học (" + minsCap + " phút/buổi, khoảng " + totalWeeks + " tuần) — dự kiến hoàn thành ngày " + formatDateVn(endDate))
    };
  }

  /* Bug #2 fix: luôn tìm tiền đề ĐẦU TIÊN đang mở sẵn trong chuỗi phụ thuộc */
  function getFirstReadyPrereq(targetId, config) {
    if (!targetId) return null;
    if (isStationId(targetId, config)) {
      var stStatus = getStationStatus(targetId, config);
      if (stStatus.unlocked) return targetId;
      var sBuilt = buildStationRoute([targetId], undefined, undefined, config);
      if (sBuilt && Array.isArray(sBuilt.steps) && sBuilt.steps.length) {
        for (var i = 0; i < sBuilt.steps.length; i++) {
          if (sBuilt.steps[i].status === "ready" && sBuilt.steps[i].unlocked) {
            return sBuilt.steps[i].stationId;
          }
        }
        for (var j = 0; j < sBuilt.steps.length; j++) {
          if (sBuilt.steps[j].unlocked) return sBuilt.steps[j].stationId;
        }
        return sBuilt.steps[0].stationId;
      }
      var sFrontier = getActiveStationFrontier(undefined, undefined, config);
      return sFrontier.frontier[0] || "R1-Z1";
    }

    var chStatus = getChapterStatus(targetId, config);
    if (chStatus.unlocked) return targetId;
    var cBuilt = buildCustomRoute([targetId], undefined, undefined, config);
    if (cBuilt && Array.isArray(cBuilt.steps) && cBuilt.steps.length) {
      for (var k = 0; k < cBuilt.steps.length; k++) {
        if (cBuilt.steps[k].status === "ready" && cBuilt.steps[k].unlocked) {
          return cBuilt.steps[k].chapterId;
        }
      }
      for (var m = 0; m < cBuilt.steps.length; m++) {
        if (cBuilt.steps[m].unlocked) return cBuilt.steps[m].chapterId;
      }
      return cBuilt.steps[0].chapterId;
    }
    var cFrontier = getActiveFrontier(undefined, undefined, config);
    return cFrontier.frontier[0] || "ch1";
  }

  /* ---------- 3. 3-Minute Exemption Check ---------- */

  function getExemptionCheck(chapterIdOrStationId) {
    var lookupId = chapterIdOrStationId;
    var fallbackChapterId = chapterIdOrStationId;

    if (isStationId(chapterIdOrStationId)) {
      var sDag = normalizeStationDag();
      var st = sDag.stationMap[chapterIdOrStationId];
      if (st) {
        fallbackChapterId = st.chapterId;
        if (st.prereqs && st.prereqs.length) {
          var pSt = sDag.stationMap[st.prereqs[0]];
          if (pSt && pSt.chapterId && pSt.chapterId !== st.chapterId) {
            fallbackChapterId = st.chapterId;
          }
        }
      }
    }

    if (_curriculumDeepCs && _curriculumDeepCs.exemptionChecks) {
      var checks = _curriculumDeepCs.exemptionChecks;
      if (Array.isArray(checks)) {
        for (var i = 0; i < checks.length; i++) {
          if (checks[i] && (checks[i].stationId === lookupId || checks[i].chapterId === lookupId)) return checks[i];
        }
        for (var j = 0; j < checks.length; j++) {
          if (checks[j] && checks[j].chapterId === fallbackChapterId) return checks[j];
        }
      } else {
        if (checks[lookupId]) return checks[lookupId];
        if (checks[fallbackChapterId]) return checks[fallbackChapterId];
      }
    }

    return FALLBACK_EXEMPTION_CHECKS[lookupId] ||
      FALLBACK_EXEMPTION_CHECKS[fallbackChapterId] ||
      FALLBACK_EXEMPTION_CHECKS.ch2 ||
      null;
  }

  function inferLessonSchulteLevel(lessonId, fallbackType) {
    if (lessonId && _curriculumDeepCs && _curriculumDeepCs.lessons && _curriculumDeepCs.lessons[lessonId]) {
      var meta = _curriculumDeepCs.lessons[lessonId];
      if (meta && meta.schulteLevel) return String(meta.schulteLevel);
    }
    if (fallbackType === "quick-fix") return "relations";
    if (fallbackType === "predict") return "blocks";
    return "atoms";
  }

  function evaluateExemption(chapterIdOrStationId, answers, examData) {
    var targetId = chapterIdOrStationId;
    var targetIsStation = isStationId(targetId);
    var source = examData || getExemptionCheck(targetId);
    var questions = [];
    var passPercent = 80;
    var explicitPassCount = null;

    if (Array.isArray(source)) {
      questions = source;
    } else if (source && typeof source === "object") {
      questions = Array.isArray(source.questions) ? source.questions : [];
      if (typeof source.passPercent === "number" && source.passPercent > 0) {
        passPercent = source.passPercent;
      }
      if (typeof source.passCount === "number" && source.passCount > 0) {
        explicitPassCount = source.passCount;
      }
    }

    var total = questions.length;
    if (total === 0) {
      return {
        targetId: targetId,
        chapterId: targetId,
        isStation: targetIsStation,
        passed: false,
        score: 0,
        total: 0,
        percent: 0,
        passPercent: passPercent,
        requiredScore: 0,
        badgeLabel: EXEMPTION_BADGE,
        gaps: [],
        details: [],
        exemptedPrereqs: [],
        unlockedChapters: [],
        unlockedStations: [],
        error: "Không tìm thấy bộ câu hỏi kiểm tra nhanh cho mục " + targetId
      };
    }

    var answerMap = {};
    if (Array.isArray(answers)) {
      answers.forEach(function (val, idx) {
        if (val && typeof val === "object" && (val.questionId || val.id)) {
          answerMap[val.questionId || val.id] = val.answer || val.selected || "";
        } else {
          answerMap[String(idx)] = val;
        }
      });
    } else if (answers && typeof answers === "object") {
      Object.keys(answers).forEach(function (k) {
        answerMap[k] = answers[k];
      });
    }

    var score = 0;
    var gaps = [];
    var details = [];

    questions.forEach(function (q, idx) {
      var qId = q.id || ("q-" + (idx + 1));
      var rawUser = answerMap[qId] !== undefined ? answerMap[qId] : answerMap[String(idx)];
      var userAns = String(rawUser || "").trim().toUpperCase();
      var correctAns = String(q.correct || q.answer || "").trim().toUpperCase();
      var isCorrect = userAns !== "" && userAns === correctAns;

      if (isCorrect) score += 1;

      var detailItem = {
        index: idx + 1,
        questionId: qId,
        type: q.type || (idx < 2 ? "predict" : "quick-fix"),
        topic: q.topic || q.concept || "",
        lessonId: q.lessonId || "",
        schulteLevel: q.schulteLevel || inferLessonSchulteLevel(q.lessonId, q.type),
        question: q.question || "",
        userAnswer: userAns || null,
        correctAnswer: correctAns,
        isCorrect: isCorrect,
        explanation: q.explanation || q.explain || ""
      };
      details.push(detailItem);

      if (!isCorrect) {
        gaps.push({
          index: idx + 1,
          questionId: qId,
          type: detailItem.type,
          topic: detailItem.topic || ("Câu " + (idx + 1)),
          lessonId: detailItem.lessonId,
          schulteLevel: detailItem.schulteLevel,
          userAnswer: detailItem.userAnswer,
          correctAnswer: detailItem.correctAnswer,
          explanation: detailItem.explanation,
          recommendation: detailItem.lessonId
            ? "Ôn nhanh bài " + detailItem.lessonId + " rồi thử lại — không phạt điểm."
            : "Xem lại phần kiến thức nền tương ứng rồi thử lại — không phạt điểm."
        });
      }
    });

    var percent = Math.round((score / total) * 100);
    var requiredScore = explicitPassCount !== null
      ? Math.min(total, explicitPassCount)
      : Math.ceil((total * passPercent) / 100);
    var passed = explicitPassCount !== null
      ? score >= requiredScore
      : (percent >= passPercent && score >= requiredScore);

    var state = getState();
    var ts = nowIso();
    var exemptedPrereqs = [];
    var unlockedChapters = [];
    var unlockedStations = [];

    // Ghi mọi câu trả lời sai vào calibrations + mismatches + recallQueue để theo dõi lỗ hổng
    details.forEach(function (d) {
      if (d.isCorrect) return;
      var qLessonId = d.lessonId || (targetIsStation
        ? ((normalizeStationDag().stationMap[targetId] && normalizeStationDag().stationMap[targetId].lessonIds[0]) || targetId)
        : targetId);
      var qChapterId = (d.lessonId && String(d.lessonId).split("-")[0]) ||
        (targetIsStation ? ((normalizeStationDag().stationMap[targetId] && normalizeStationDag().stationMap[targetId].chapterId) || "") : targetId);
      var conf = 4;
      var calState = classifyCalibration(conf, false);
      var spec = CALIBRATION_CATALOG[calState];

      var calEntry = {
        id: "cal-" + Date.now() + "-" + Math.floor(Math.random() * 10000),
        lessonId: qLessonId,
        chapterId: qChapterId,
        lessonTitle: d.topic || qLessonId,
        confidence: conf,
        isCorrect: false,
        state: calState,
        label: spec.label,
        predicted: d.userAnswer || "(chưa chọn)",
        actual: d.correctAnswer,
        prompt: d.question,
        explain: d.explanation,
        schulteLevel: d.schulteLevel,
        source: "exemption-check",
        timestamp: ts
      };
      state.calibrations.unshift(calEntry);

      var mismatchEntry = {
        id: "mis-" + Date.now() + "-" + Math.floor(Math.random() * 10000),
        lessonId: qLessonId,
        chapterId: qChapterId,
        lessonTitle: d.topic || qLessonId,
        confidence: conf,
        isHighConfidenceError: true,
        calibrationState: calState,
        predicted: d.userAnswer || "(chưa chọn)",
        actual: d.correctAnswer,
        prompt: d.question,
        explain: d.explanation,
        schulteLevel: d.schulteLevel,
        selfExplanation: "",
        resolved: false,
        source: "exemption-check",
        timestamp: ts
      };
      state.mismatches.unshift(mismatchEntry);

      if (qLessonId) {
        updateRecallEntryInState(state, qLessonId, calState, {
          chapterId: qChapterId,
          lessonTitle: d.topic || qLessonId
        });
      }
    });
    state.calibrations = state.calibrations.slice(0, 200);
    state.mismatches = state.mismatches.slice(0, 120);

    // Bug #1 FIX: Khi đạt, gắn miễn trừ cho các TIỀN ĐỀ CÒN THIẾU (không đánh dấu xong chính mục tiêu)
    // để mục tiêu chuyển sang trạng thái 'ready' (Sẵn sàng học)!
    if (passed) {
      if (targetIsStation) {
        var sDag = normalizeStationDag();
        var compSt = getCompletedStationSet(undefined, sDag);
        var exSt = getExemptedStationSet(undefined, sDag);
        exemptedPrereqs = collectMissingPrereqClosure(targetId, true, compSt, exSt, sDag);
        exemptedPrereqs.forEach(function (pid) {
          state.exemptedStations[pid] = {
            stationId: pid,
            exemptedAt: ts,
            unlockedTarget: targetId,
            score: score,
            total: total,
            percent: percent,
            passPercent: passPercent,
            passedByExemption: true,
            label: EXEMPTION_BADGE
          };
        });
        unlockedStations.push(targetId);
      } else {
        var dag = normalizeDag();
        var compCh = getCompletedChapterSet();
        var exCh = getExemptedChapterSet();
        exemptedPrereqs = collectMissingPrereqClosure(targetId, false, compCh, exCh, dag);
        exemptedPrereqs.forEach(function (pid) {
          state.exemptedChapters[pid] = {
            chapterId: pid,
            exemptedAt: ts,
            unlockedTarget: targetId,
            score: score,
            total: total,
            percent: percent,
            passPercent: passPercent,
            passedByExemption: true,
            label: EXEMPTION_BADGE
          };
        });
        unlockedChapters.push(targetId);
      }
    }

    state.exemptionHistory.unshift({
      id: "ex-" + Date.now(),
      targetId: targetId,
      chapterId: targetId,
      isStation: targetIsStation,
      score: score,
      total: total,
      percent: percent,
      passed: passed,
      exemptedPrereqs: exemptedPrereqs.slice(),
      gapsCount: gaps.length,
      timestamp: ts
    });
    state.exemptionHistory = state.exemptionHistory.slice(0, 60);
    saveState(state);

    var updatedStatus = targetIsStation
      ? getStationStatus(targetId)
      : getChapterStatus(targetId);

    emitChange("exemption-evaluated", {
      targetId: targetId,
      chapterId: targetId,
      isStation: targetIsStation,
      passed: passed,
      score: score,
      total: total,
      percent: percent,
      exemptedPrereqs: exemptedPrereqs,
      targetStatus: updatedStatus.status
    });

    return {
      targetId: targetId,
      chapterId: targetId,
      isStation: targetIsStation,
      passed: passed,
      score: score,
      total: total,
      percent: percent,
      passPercent: passPercent,
      requiredScore: requiredScore,
      badgeLabel: EXEMPTION_BADGE,
      status: passed ? updatedStatus.status : "not-passed",
      targetStatus: updatedStatus.status,
      penalty: false,
      message: passed
        ? (exemptedPrereqs.length
          ? "Đạt " + score + "/" + total + " (" + percent + "%)! Đã xác nhận miễn trừ phần nền (" + exemptedPrereqs.join(", ") + ") và mở khóa ngay mục tiêu để bạn vào học."
          : "Đạt " + score + "/" + total + " (" + percent + "%)! Mục tiêu đã sẵn sàng để bạn vào học ngay.")
        : "Đạt " + score + "/" + total + " (" + percent + "%, cần tối thiểu " + requiredScore + "/" + total + "). Không phạt điểm — xem " + gaps.length + " điểm cần ôn lại bên dưới.",
      gaps: gaps,
      details: details,
      exemptedPrereqs: exemptedPrereqs,
      unlockedChapters: unlockedChapters,
      unlockedStations: unlockedStations
    };
  }

  /* ---------- 4. Spaced Recall (1–3–7–21 ngày) & Retention R(t) = e^(-t/S) ---------- */

  function computeRetention(itemOrLastReviewedAt, stabilityS, nowMs) {
    var now = typeof nowMs === "number" ? nowMs : Date.now();
    var lastIso = null;
    var nextIso = null;
    var S = Number(stabilityS) || 1;

    if (itemOrLastReviewedAt && typeof itemOrLastReviewedAt === "object") {
      lastIso = itemOrLastReviewedAt.lastReviewedAt || itemOrLastReviewedAt.createdAt || null;
      nextIso = itemOrLastReviewedAt.nextReviewAt || null;
      S = Number(itemOrLastReviewedAt.stabilityS || itemOrLastReviewedAt.intervalDays) || 1;
    } else {
      lastIso = itemOrLastReviewedAt;
    }

    S = Math.max(0.5, S);
    var lastMs = lastIso ? Date.parse(lastIso) : now;
    if (isNaN(lastMs)) lastMs = now;

    var elapsedDays = Math.max(0, (now - lastMs) / MS_PER_DAY);
    var retention = Math.exp(-elapsedDays / S);
    var retentionRounded = Number(retention.toFixed(3));
    var nextMs = nextIso ? Date.parse(nextIso) : (lastMs + S * MS_PER_DAY);
    var hazeActive = retention < HAZE_THRESHOLD;
    var isDue = hazeActive || (!isNaN(nextMs) && now >= nextMs);

    return {
      retention: retentionRounded,
      retentionPct: Math.round(retention * 100),
      elapsedDays: Number(elapsedDays.toFixed(2)),
      stabilityS: Number(S.toFixed(2)),
      hazeActive: hazeActive,
      isDue: isDue,
      hazeLabel: hazeActive
        ? (getCurrentMode() === "ocean" ? "Sương Mù Phù Sa • Cần ôn nhanh" : "Đến hạn ôn tập")
        : "Trí nhớ ổn định"
    };
  }

  function updateRecallEntryInState(state, lessonId, calibrationState, meta) {
    var info = meta || {};
    var nowMs = Date.now();
    var existing = state.recallQueue[lessonId] || {
      lessonId: lessonId,
      chapterId: info.chapterId || (String(lessonId).split("-")[0] || ""),
      lessonTitle: info.lessonTitle || lessonId,
      stageIndex: 0,
      intervalDays: RECALL_INTERVALS[0],
      stabilityS: RECALL_INTERVALS[0],
      lastReviewedAt: new Date(nowMs).toISOString(),
      nextReviewAt: new Date(nowMs + RECALL_INTERVALS[0] * MS_PER_DAY).toISOString(),
      reviewCount: 0,
      priority: "normal",
      transferPrompt: info.transferPrompt || ""
    };

    if (info.chapterId) existing.chapterId = info.chapterId;
    if (info.lessonTitle) existing.lessonTitle = info.lessonTitle;
    if (info.transferPrompt) existing.transferPrompt = info.transferPrompt;

    var nextStage = existing.stageIndex || 0;
    var nextS = Number(existing.stabilityS) || 1;
    var priority = existing.priority || "normal";

    if (calibrationState === "illusion-of-competence") {
      // Ảo giác hiểu bài: ưu tiên cao nhất & reset ôn tập về mốc T+1d
      nextStage = 0;
      nextS = 1;
      priority = "high";
    } else if (calibrationState === "calibrated-mastery") {
      nextStage = Math.min(EXTENDED_INTERVALS.length - 1, (existing.reviewCount > 0 ? nextStage + 1 : 0));
      nextS = EXTENDED_INTERVALS[nextStage];
      priority = "normal";
    } else if (calibrationState === "fragile-competence") {
      nextS = Number((Math.max(1, nextS) * 1.2).toFixed(2));
      priority = "normal";
    } else if (calibrationState === "calibrated-gap") {
      nextStage = Math.max(0, nextStage - 1);
      nextS = EXTENDED_INTERVALS[nextStage];
      priority = "normal";
    }

    var intervalDays = EXTENDED_INTERVALS[nextStage] || Math.max(1, Math.round(nextS));
    existing.stageIndex = nextStage;
    existing.intervalDays = intervalDays;
    existing.stabilityS = nextS;
    existing.lastReviewedAt = new Date(nowMs).toISOString();
    existing.nextReviewAt = new Date(nowMs + intervalDays * MS_PER_DAY).toISOString();
    existing.reviewCount = (existing.reviewCount || 0) + 1;
    existing.priority = priority;
    existing.lastCalibrationState = calibrationState;

    state.recallQueue[lessonId] = existing;
    return existing;
  }

  function scheduleRecall(lessonId, meta) {
    if (!lessonId) return null;
    var state = getState();
    var info = meta || {};
    var nowMs = Date.now();
    var intervalDays = Number(info.intervalDays) || RECALL_INTERVALS[0];
    var existing = state.recallQueue[lessonId];

    if (!existing) {
      existing = {
        lessonId: lessonId,
        chapterId: info.chapterId || (String(lessonId).split("-")[0] || ""),
        lessonTitle: info.lessonTitle || lessonId,
        stageIndex: 0,
        intervalDays: intervalDays,
        stabilityS: intervalDays,
        lastReviewedAt: info.lastReviewedAt || new Date(nowMs).toISOString(),
        nextReviewAt: new Date(nowMs + intervalDays * MS_PER_DAY).toISOString(),
        reviewCount: 0,
        priority: info.priority || "normal",
        transferPrompt: info.transferPrompt || ""
      };
      state.recallQueue[lessonId] = existing;
    } else {
      if (info.lessonTitle) existing.lessonTitle = info.lessonTitle;
      if (info.chapterId) existing.chapterId = info.chapterId;
      if (info.transferPrompt) existing.transferPrompt = info.transferPrompt;
      if (info.priority) existing.priority = info.priority;
    }

    saveState(state);
    emitChange("recall-scheduled", { lessonId: lessonId, item: existing });
    return Object.assign({}, existing, computeRetention(existing));
  }

  /* ---------- 5. Dual-Axis Metacognitive Calibration ---------- */

  var CALIBRATION_CATALOG = {
    "calibrated-mastery": {
      label: "Thành thạo đã hiệu chuẩn",
      shortLabel: "Hiểu chắc",
      badgeVariant: "success",
      standardMessage: "Bạn dự đoán chính xác với độ tự tin cao — mô hình tư duy đã khớp cơ chế thực thi.",
      oceanMessage: "Ánh sáng hiệu chuẩn rực rõ! Bạn dự đoán chính xác với độ tự tin cao và sẵn sàng lặn sâu hơn.",
      actionSuggestion: "Chuyển sang bài tiếp theo hoặc tăng khoảng ôn tập."
    },
    "illusion-of-competence": {
      label: "Ảo giác hiểu bài",
      shortLabel: "Ảo giác hiểu bài",
      badgeVariant: "error",
      standardMessage: "Cảnh báo Ảo giác hiểu bài (Tự tin cao nhưng dự đoán sai)! Đã lưu vào Nhật ký học tập và đặt lịch ôn lại mốc T+1 ngày.",
      oceanMessage: "Tín hiệu Hiệu chuẩn Vàng — Ảo giác hiểu bài! Đã ghim vào Nhật ký Lặn và kích hoạt phao ôn tập T+1 ngày.",
      actionSuggestion: "Đọc kỹ giải thích & đối chiếu thẻ Điểm gãy Ẩn dụ → Notional Machine để sửa mô hình tâm trí."
    },
    "fragile-competence": {
      label: "Thành thạo còn mong manh",
      shortLabel: "Đúng nhưng chưa chắc",
      badgeVariant: "info",
      standardMessage: "Bạn trả lời đúng dù còn phân vân — hãy xem nhanh giải thích để củng cố sự tự tin.",
      oceanMessage: "Bạn đã bắt trúng tín hiệu nhưng còn do dự — củng cố nhanh điểm chốt để vững tay lái trước khi lặn tiếp.",
      actionSuggestion: "Củng cố bằng 1 ví dụ chuyển giao gần để biến đoán đúng thành hiểu chắc."
    },
    "calibrated-gap": {
      label: "Khoảng trống đã nhận diện",
      shortLabel: "Cần ôn thêm",
      badgeVariant: "warning",
      standardMessage: "Bạn nhận thức đúng phần mình chưa vững — hãy bật Gợi ý Socratic hoặc xem lại phần lý thuyết cốt lõi.",
      oceanMessage: "La bàn nhận diện chuẩn xác khoảng trống! Hãy bật Phao Hỗ trợ Socratic hoặc lướt lại dòng hải lưu nền.",
      actionSuggestion: "Mở Phao Hỗ trợ Socratic và thử lại không bị trừ điểm."
    }
  };

  function classifyCalibration(confidence1to5, isCorrect) {
    var conf = Math.max(1, Math.min(5, Math.round(Number(confidence1to5) || 3)));
    var correct = !!isCorrect;
    if (conf >= 4 && correct) return "calibrated-mastery";
    if (conf >= 4 && !correct) return "illusion-of-competence";
    if (conf <= 3 && correct) return "fragile-competence";
    return "calibrated-gap";
  }

  function recordCalibration(lessonId, confidence1to5, isCorrect, meta) {
    var conf = Math.max(1, Math.min(5, Math.round(Number(confidence1to5) || 3)));
    var correct = !!isCorrect;
    var calState = classifyCalibration(conf, correct);
    var spec = CALIBRATION_CATALOG[calState];
    var info = meta || {};
    var ts = nowIso();
    var chapterId = info.chapterId || (String(lessonId || "").split("-")[0] || "");
    var mode = getCurrentMode();

    var state = getState();
    var entry = {
      id: "cal-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
      lessonId: lessonId || "general",
      chapterId: chapterId,
      lessonTitle: info.lessonTitle || lessonId || "",
      confidence: conf,
      isCorrect: correct,
      state: calState,
      label: spec.label,
      predicted: info.predicted !== undefined ? info.predicted : null,
      actual: info.actual !== undefined ? info.actual : null,
      prompt: info.prompt || "",
      explain: info.explain || info.explanation || "",
      schulteLevel: info.schulteLevel || "",
      source: info.source || "lesson-predict",
      timestamp: ts
    };

    state.calibrations.unshift(entry);
    state.calibrations = state.calibrations.slice(0, 200);

    // Lưu mọi dự đoán sai vào Nhật ký (ưu tiên nổi bật Ảo giác hiểu bài)
    var mismatchRecord = null;
    if (!correct) {
      mismatchRecord = {
        id: "mis-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
        lessonId: entry.lessonId,
        chapterId: chapterId,
        lessonTitle: entry.lessonTitle,
        confidence: conf,
        isHighConfidenceError: calState === "illusion-of-competence",
        calibrationState: calState,
        predicted: entry.predicted,
        actual: entry.actual,
        prompt: entry.prompt,
        explain: entry.explain,
        schulteLevel: entry.schulteLevel,
        selfExplanation: info.selfExplanation || "",
        resolved: false,
        timestamp: ts
      };
      state.mismatches.unshift(mismatchRecord);
      state.mismatches = state.mismatches.slice(0, 120);
    }

    // Cập nhật hàng đợi ôn tập 1–3–7–21 ngày (illusion-of-competence reset T+1d!)
    var recallEntry = lessonId
      ? updateRecallEntryInState(state, lessonId, calState, info)
      : null;

    saveState(state);
    emitChange("calibration", {
      lessonId: entry.lessonId,
      calibrationState: calState,
      entry: entry
    });

    return {
      id: entry.id,
      lessonId: entry.lessonId,
      confidence: conf,
      isCorrect: correct,
      state: calState,
      label: spec.label,
      shortLabel: spec.shortLabel,
      badgeVariant: spec.badgeVariant,
      isIllusion: calState === "illusion-of-competence",
      message: mode === "ocean" ? spec.oceanMessage : spec.standardMessage,
      standardMessage: spec.standardMessage,
      oceanMessage: spec.oceanMessage,
      actionSuggestion: spec.actionSuggestion,
      mismatch: mismatchRecord,
      recall: recallEntry ? Object.assign({}, recallEntry, computeRetention(recallEntry)) : null
    };
  }

  function getCalibrationStats() {
    var state = getState();
    var list = state.calibrations || [];
    var counts = {
      "calibrated-mastery": 0,
      "illusion-of-competence": 0,
      "fragile-competence": 0,
      "calibrated-gap": 0
    };
    var correctCount = 0;
    var confSum = 0;

    list.forEach(function (c) {
      if (counts[c.state] !== undefined) counts[c.state] += 1;
      if (c.isCorrect) correctCount += 1;
      confSum += Number(c.confidence) || 3;
    });

    var total = list.length;
    var wellCalibrated = counts["calibrated-mastery"] + counts["calibrated-gap"];

    return {
      total: total,
      counts: counts,
      accuracyPct: total ? Math.round((correctCount / total) * 100) : 0,
      illusionCount: counts["illusion-of-competence"],
      illusionRatePct: total ? Math.round((counts["illusion-of-competence"] / total) * 100) : 0,
      avgConfidence: total ? Number((confSum / total).toFixed(1)) : 0,
      calibrationScorePct: total ? Math.round((wellCalibrated / total) * 100) : 0
    };
  }

  /* Chẩn đoán hậu trường (Brier Score & phân tầng kỹ năng) — trả lời tiếng Việt dễ hiểu, không phơi bày thuật ngữ học thuật */
  function mapSkillBucket(rawLevel) {
    var s = String(rawLevel || "").toLowerCase();
    if (!s) return "tracing";
    if (s.indexOf("macro") !== -1 || s.indexOf("purpose") !== -1 || s.indexOf("function") !== -1 || s.indexOf("transfer") !== -1 || s.indexOf("make") !== -1) {
      return "transfer";
    }
    if (s.indexOf("relation") !== -1 || s.indexOf("connect") !== -1 || s.indexOf("modify") !== -1) {
      return "relations";
    }
    if (s.indexOf("atom") !== -1 || s.indexOf("surface") !== -1 || s.indexOf("recall") !== -1) {
      return "basics";
    }
    return "tracing";
  }

  var SKILL_BUCKET_META = {
    basics: {
      key: "basics",
      label: "Nắm chắc khái niệm cơ bản",
      advice: "Cần ôn lại các khái niệm và quy ước nền tảng trước khi làm bài tổng hợp."
    },
    tracing: {
      key: "tracing",
      label: "Đọc hiểu và dò từng bước xử lý",
      advice: "Cần luyện thêm cách đọc kỹ từng bước và tự đoán kết quả trước khi chạy thử."
    },
    relations: {
      key: "relations",
      label: "Kết nối kiến thức liên quan",
      advice: "Cần luyện thêm phần liên kết giữa dữ liệu, công thức và các bước xử lý."
    },
    transfer: {
      key: "transfer",
      label: "Vận dụng tình huống mới",
      advice: "Cần luyện thêm phần vận dụng tình huống mới."
    }
  };

  function getLearnerDiagnostics(nowMs) {
    var state = getState();
    var list = state.calibrations || [];
    var total = list.length;
    var confToProb = { 1: 0.15, 2: 0.35, 3: 0.55, 4: 0.8, 5: 0.95 };

    var brierSum = 0;
    var probSum = 0;
    var correctSum = 0;

    var buckets = {
      basics: { total: 0, correct: 0 },
      tracing: { total: 0, correct: 0 },
      relations: { total: 0, correct: 0 },
      transfer: { total: 0, correct: 0 }
    };

    list.forEach(function (c) {
      var conf = Math.max(1, Math.min(5, Math.round(Number(c.confidence) || 3)));
      var p = confToProb[conf] || 0.55;
      var y = c.isCorrect ? 1 : 0;
      brierSum += Math.pow(p - y, 2);
      probSum += p;
      correctSum += y;

      var level = c.schulteLevel || inferLessonSchulteLevel(c.lessonId, c.source);
      var bKey = mapSkillBucket(level);
      buckets[bKey].total += 1;
      if (c.isCorrect) buckets[bKey].correct += 1;
    });

    var brierScore = total > 0 ? Number((brierSum / total).toFixed(3)) : null;
    var selfAwarenessPct = total > 0 ? Math.max(0, Math.min(100, Math.round((1 - brierScore) * 100))) : null;
    var avgProb = total > 0 ? (probSum / total) : 0;
    var actualRate = total > 0 ? (correctSum / total) : 0;

    var calibrationBias = "insufficient";
    var calibrationAdvice = "Hãy thử trả lời vài câu kiểm tra nhanh kèm mức tự tin để hệ thống đánh giá độ chính xác của bạn.";
    if (total > 0) {
      if (avgProb - actualRate > 0.12) {
        calibrationBias = "overconfident";
        calibrationAdvice = "Bạn đôi khi tự tin cao hơn kết quả thực tế — hãy thử chậm lại 1 nhịp để kiểm tra ví dụ trước khi chốt đáp án.";
      } else if (actualRate - avgProb > 0.12) {
        calibrationBias = "underconfident";
        calibrationAdvice = "Bạn làm đúng nhiều hơn mức mình nghĩ — hãy tự tin hơn khi chuyển sang phần thực hành tiếp theo.";
      } else {
        calibrationBias = "balanced";
        calibrationAdvice = "Bạn đánh giá mức hiểu bài của bản thân khá sát với kết quả thực tế.";
      }
    }

    var skillBreakdown = ["basics", "tracing", "relations", "transfer"].map(function (k) {
      var b = buckets[k];
      var meta = SKILL_BUCKET_META[k];
      var acc = b.total > 0 ? Math.round((b.correct / b.total) * 100) : null;
      return {
        key: k,
        label: meta.label,
        total: b.total,
        correct: b.correct,
        accuracyPct: acc,
        needsPractice: b.total > 0 && acc < 75,
        advice: meta.advice
      };
    });

    var weakestSkill = null;
    skillBreakdown.forEach(function (sk) {
      if (sk.total === 0) return;
      if (!weakestSkill || sk.accuracyPct < weakestSkill.accuracyPct) {
        weakestSkill = sk;
      }
    });
    if (weakestSkill && weakestSkill.accuracyPct >= 85) {
      weakestSkill = null;
    }

    var recallQueue = getRecallQueue({ nowMs: nowMs });
    var dueRecallCount = recallQueue.filter(function (i) { return i.isDue; }).length;
    var hazeCount = recallQueue.filter(function (i) { return i.hazeActive; }).length;
    var selfAwarenessLabel = total > 0
      ? ("Độ hiểu đúng bản thân: " + selfAwarenessPct + "%")
      : "Độ hiểu đúng bản thân: Chưa có dữ liệu";

    var adviceList = [];
    if (total > 0) {
      adviceList.push(selfAwarenessLabel);
      adviceList.push(calibrationAdvice);
    } else {
      adviceList.push(calibrationAdvice);
    }
    if (weakestSkill) {
      adviceList.push(weakestSkill.advice);
    }
    if (hazeCount > 0) {
      adviceList.push("Có " + hazeCount + " bài cũ đã giảm độ nhớ — nên ôn nhanh 60 giây để củng cố.");
    } else if (dueRecallCount > 0) {
      adviceList.push("Có " + dueRecallCount + " mục đã đến lịch ôn tập nhẹ.");
    }

    return {
      totalSamples: total,
      brierScore: brierScore,
      selfAwarenessPct: selfAwarenessPct,
      selfAwarenessLabel: selfAwarenessLabel,
      calibrationBias: calibrationBias,
      calibrationAdvice: calibrationAdvice,
      weakestSkill: weakestSkill,
      skillBreakdown: skillBreakdown,
      adviceList: adviceList,
      dueRecallCount: dueRecallCount,
      hazeCount: hazeCount
    };
  }

  /* ---------- 6. Dive Log / Learning Journal Subsystems ---------- */

  function completeRecallReview(lessonId, confidence1to5, isCorrect, meta) {
    var res = recordCalibration(
      lessonId,
      confidence1to5,
      isCorrect,
      Object.assign({ source: "spaced-recall" }, meta || {})
    );
    emitChange("recall-reviewed", { lessonId: lessonId, result: res });
    return res;
  }

  function getRecallQueue(options) {
    var opts = options || {};
    var nowMs = typeof opts.nowMs === "number" ? opts.nowMs : Date.now();
    var state = getState();
    var items = Object.keys(state.recallQueue).map(function (lessonId) {
      var raw = state.recallQueue[lessonId];
      var ret = computeRetention(raw, raw.stabilityS, nowMs);
      return Object.assign({}, raw, ret);
    });

    if (opts.chapterId) {
      items = items.filter(function (i) { return i.chapterId === opts.chapterId; });
    }
    if (opts.onlyDue) {
      items = items.filter(function (i) { return i.isDue || i.hazeActive; });
    }

    // Sắp xếp: ưu tiên cao (ảo giác hiểu bài) -> đang đến hạn/sương mù -> độ tươi mới thấp nhất
    items.sort(function (a, b) {
      var pA = a.priority === "high" ? 0 : 1;
      var pB = b.priority === "high" ? 0 : 1;
      if (pA !== pB) return pA - pB;
      if (a.isDue !== b.isDue) return a.isDue ? -1 : 1;
      return a.retention - b.retention;
    });

    return items;
  }

  function getHazeLessons(nowMs) {
    return getRecallQueue({ nowMs: nowMs }).filter(function (item) {
      return item.hazeActive;
    });
  }

  function getChapterHaze(chapterId, nowMs) {
    var items = getRecallQueue({ chapterId: chapterId, nowMs: nowMs });
    var hazeItems = items.filter(function (i) { return i.hazeActive; });
    var minRetention = items.length
      ? Math.min.apply(null, items.map(function (i) { return i.retention; }))
      : 1;
    return {
      chapterId: chapterId,
      hasHaze: hazeItems.length > 0,
      hazeCount: hazeItems.length,
      trackedCount: items.length,
      minRetention: minRetention,
      minRetentionPct: Math.round(minRetention * 100),
      hazeItems: hazeItems
    };
  }

  function getMismatches() {
    var state = getState();
    return state.mismatches.slice().sort(function (a, b) {
      if (a.isHighConfidenceError !== b.isHighConfidenceError) {
        return a.isHighConfidenceError ? -1 : 1;
      }
      return String(b.timestamp || "").localeCompare(String(a.timestamp || ""));
    });
  }

  function updateMismatchReflection(mismatchId, selfExplanation) {
    var state = getState();
    for (var i = 0; i < state.mismatches.length; i++) {
      if (state.mismatches[i].id === mismatchId) {
        state.mismatches[i].selfExplanation = String(selfExplanation || "").trim();
        state.mismatches[i].updatedAt = nowIso();
        saveState(state);
        emitChange("mismatch-updated", { mismatchId: mismatchId });
        return state.mismatches[i];
      }
    }
    return null;
  }

  function resolveMismatch(mismatchId, resolved) {
    var state = getState();
    for (var i = 0; i < state.mismatches.length; i++) {
      if (state.mismatches[i].id === mismatchId) {
        state.mismatches[i].resolved = resolved !== false;
        state.mismatches[i].updatedAt = nowIso();
        saveState(state);
        emitChange("mismatch-resolved", { mismatchId: mismatchId });
        return state.mismatches[i];
      }
    }
    return null;
  }

  function unlockBreakpoint(lessonId, breakpointData) {
    if (!lessonId) return null;
    var state = getState();
    var data = breakpointData || {};
    var existing = state.unlockedBreakpoints[lessonId];
    var ts = nowIso();

    var record = {
      lessonId: lessonId,
      chapterId: data.chapterId || (existing && existing.chapterId) || (String(lessonId).split("-")[0] || ""),
      lessonTitle: data.lessonTitle || (existing && existing.lessonTitle) || lessonId,
      surfaceMetaphor: data.surfaceMetaphor || (existing && existing.surfaceMetaphor) || "",
      breakpointScenario: data.breakpointScenario || (existing && existing.breakpointScenario) || "",
      notionalMachine: data.notionalMachine || (existing && existing.notionalMachine) || "",
      status: data.status || (existing && existing.status === "mastered" ? "mastered" : "exposed"),
      unlockedAt: (existing && existing.unlockedAt) || ts,
      updatedAt: ts
    };

    state.unlockedBreakpoints[lessonId] = record;
    saveState(state);
    emitChange("breakpoint-unlocked", { lessonId: lessonId, record: record });
    return record;
  }

  function masterBreakpoint(lessonId) {
    var state = getState();
    if (!state.unlockedBreakpoints[lessonId]) return null;
    state.unlockedBreakpoints[lessonId].status = "mastered";
    state.unlockedBreakpoints[lessonId].updatedAt = nowIso();
    saveState(state);
    emitChange("breakpoint-mastered", { lessonId: lessonId });
    return state.unlockedBreakpoints[lessonId];
  }

  function getUnlockedBreakpoints() {
    var state = getState();
    return Object.keys(state.unlockedBreakpoints)
      .map(function (k) { return state.unlockedBreakpoints[k]; })
      .sort(function (a, b) {
        return String(b.updatedAt || b.unlockedAt || "").localeCompare(String(a.updatedAt || a.unlockedAt || ""));
      });
  }

  /* ---------- 7. 4-Beat Lesson Progress (touch, predict, do, anchor) ---------- */

  function formatBeats(lessonId, entry) {
    var raw = entry || {};
    var beats = {
      touch: !!raw.touch,
      predict: !!raw.predict,
      do: !!raw.do,
      anchor: !!raw.anchor
    };
    var count = VALID_BEATS.filter(function (k) { return beats[k]; }).length;
    return {
      lessonId: lessonId,
      beats: beats,
      touch: beats.touch,
      predict: beats.predict,
      do: beats.do,
      anchor: beats.anchor,
      completedCount: count,
      totalBeats: 4,
      pct: Math.round((count / 4) * 100),
      isComplete: count === 4,
      updatedAt: raw.updatedAt || null
    };
  }

  function markBeat(lessonId, beatKey, value, meta) {
    if (!lessonId || VALID_BEATS.indexOf(beatKey) === -1) {
      return getLessonBeats(lessonId);
    }
    var state = getState();
    if (!state.lessonBeats[lessonId]) {
      state.lessonBeats[lessonId] = { touch: false, predict: false, do: false, anchor: false };
    }
    var flag = value !== false;
    state.lessonBeats[lessonId][beatKey] = flag;
    state.lessonBeats[lessonId].updatedAt = nowIso();

    // Khi hoàn thành nhịp ④ Neo (anchor), tự động lên lịch ôn tập 1–3–7–21 ngày nếu chưa có
    if (beatKey === "anchor" && flag && !state.recallQueue[lessonId]) {
      var info = meta || {};
      var nowMs = Date.now();
      state.recallQueue[lessonId] = {
        lessonId: lessonId,
        chapterId: info.chapterId || (String(lessonId).split("-")[0] || ""),
        lessonTitle: info.lessonTitle || lessonId,
        stageIndex: 0,
        intervalDays: RECALL_INTERVALS[0],
        stabilityS: RECALL_INTERVALS[0],
        lastReviewedAt: new Date(nowMs).toISOString(),
        nextReviewAt: new Date(nowMs + RECALL_INTERVALS[0] * MS_PER_DAY).toISOString(),
        reviewCount: 0,
        priority: "normal",
        transferPrompt: info.transferPrompt || ""
      };
    }

    saveState(state);
    var formatted = formatBeats(lessonId, state.lessonBeats[lessonId]);
    emitChange("beat-updated", { lessonId: lessonId, beatKey: beatKey, progress: formatted });
    return formatted;
  }

  function getLessonBeats(lessonId) {
    var state = getState();
    return formatBeats(lessonId, state.lessonBeats[lessonId]);
  }

  function getAllLessonBeats() {
    var state = getState();
    var out = {};
    Object.keys(state.lessonBeats).forEach(function (id) {
      out[id] = formatBeats(id, state.lessonBeats[id]);
    });
    return out;
  }

  function getDiveLogSummary(nowMs) {
    var calibrationStats = getCalibrationStats();
    var mismatches = getMismatches();
    var breakpoints = getUnlockedBreakpoints();
    var recallQueue = getRecallQueue({ nowMs: nowMs });
    var dueItems = recallQueue.filter(function (i) { return i.isDue; });
    var hazeItems = recallQueue.filter(function (i) { return i.hazeActive; });
    var beatsMap = getAllLessonBeats();
    var beatKeys = Object.keys(beatsMap);
    var completedBeatsLessons = beatKeys.filter(function (k) { return beatsMap[k].isComplete; }).length;

    return {
      calibrationStats: calibrationStats,
      mismatches: mismatches,
      highConfidenceErrors: mismatches.filter(function (m) { return m.isHighConfidenceError; }),
      breakpoints: breakpoints,
      recallQueue: recallQueue,
      dueCount: dueItems.length,
      hazeCount: hazeItems.length,
      beatsSummary: {
        startedLessons: beatKeys.length,
        completedLessons: completedBeatsLessons
      },
      completedChapters: getCompletedChapters(),
      exemptedChapters: getExemptedChapters()
    };
  }

  var api = {
    STORAGE_KEY: STORAGE_KEY,
    RECALL_INTERVALS: RECALL_INTERVALS,
    HAZE_THRESHOLD: HAZE_THRESHOLD,
    VALID_BEATS: VALID_BEATS,
    EXEMPTION_BADGE: EXEMPTION_BADGE,
    DEFAULT_DAG: DEFAULT_DAG,
    DEFAULT_STATION_DAG: DEFAULT_STATION_DAG,

    // State & Curriculum
    getState: getState,
    saveState: saveState,
    resetState: resetState,
    setCurriculumData: setCurriculumData,
    normalizeDag: normalizeDag,
    normalizeStationDag: normalizeStationDag,

    // Chapters & DAG (backward compatible 5-chapter APIs)
    getCompletedChapters: getCompletedChapters,
    getExemptedChapters: getExemptedChapters,
    markChapterCompleted: markChapterCompleted,
    markChapterExempted: markChapterExempted,
    getChapterStatus: getChapterStatus,
    isChapterUnlocked: isChapterUnlocked,
    getActiveFrontier: getActiveFrontier,
    hickHymanBits: hickHymanBits,
    getFirstReadyPrereq: getFirstReadyPrereq,

    // 17-Station 2D Branching DAG & Schedule
    getStations: getStations,
    getStationStatus: getStationStatus,
    getStationHaze: getStationHaze,
    markStationCompleted: markStationCompleted,
    markStationExempted: markStationExempted,
    getActiveStationFrontier: getActiveStationFrontier,
    buildStationRoute: buildStationRoute,
    validateStationOrder: validateStationOrder,
    reorderStationRoute: reorderStationRoute,
    saveStationRoute: saveStationRoute,
    getStationRoute: getStationRoute,
    setStationFocusMode: setStationFocusMode,
    clearStationRoute: clearStationRoute,
    buildStudySchedule: buildStudySchedule,

    // Custom Route Builder (5-chapter)
    buildCustomRoute: buildCustomRoute,
    validateRouteOrder: validateRouteOrder,
    saveCustomRoute: saveCustomRoute,
    reorderCustomRoute: reorderCustomRoute,
    getCustomRoute: getCustomRoute,

    // 3-Minute Exemption Check
    getExemptionCheck: getExemptionCheck,
    evaluateExemption: evaluateExemption,

    // Dual-Axis Metacognitive Calibration & Learner Diagnostics
    classifyCalibration: classifyCalibration,
    recordCalibration: recordCalibration,
    getCalibrationStats: getCalibrationStats,
    getLearnerDiagnostics: getLearnerDiagnostics,

    // Dive Log & Spaced Recall (1–3–7–21 ngày)
    computeRetention: computeRetention,
    scheduleRecall: scheduleRecall,
    completeRecallReview: completeRecallReview,
    getRecallQueue: getRecallQueue,
    getHazeLessons: getHazeLessons,
    getChapterHaze: getChapterHaze,
    getMismatches: getMismatches,
    updateMismatchReflection: updateMismatchReflection,
    resolveMismatch: resolveMismatch,
    unlockBreakpoint: unlockBreakpoint,
    masterBreakpoint: masterBreakpoint,
    getUnlockedBreakpoints: getUnlockedBreakpoints,
    getDiveLogSummary: getDiveLogSummary,

    // 4-Beat Lesson Progress
    markBeat: markBeat,
    getLessonBeats: getLessonBeats,
    getAllLessonBeats: getAllLessonBeats
  };

  global.THPDeepCS = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
