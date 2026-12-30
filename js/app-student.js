/* ============================================================
   TinHocPortal — app-student.js
   Luồng học tập Sinh viên:
   - Tổng quan sinh viên (Thẻ 3 cột kiểu Udacity + Modal lộ trình & miễn trừ 3 phút)
   - Phòng học Udacity Classroom (Không sidebar chính, ngăn mục lục accordion 5 chương)
   - Bài giảng 38 bài + Mô phỏng tương tác THPLabs + Kiểm tra nhanh inline
   - Thực hành, Bài tập của tôi & Kiểm tra 5 chương + Cuối kỳ
   ============================================================ */
(function () {
  "use strict";

  var OCEAN_META = {
    ch1: {
      badge: "TẦNG 1 • 0–200M",
      tier: "Tầng 1 • Mặt Trời",
      zone: "Tầng Mặt Trời",
      range: "0–200m",
      depthMin: 0,
      depthMax: 200,
      challenge: "Thử thách Cá Mập Trắng Lớn",
      nextTier: "Tầng 2 • Ánh Sáng Yếu (200–1.000m)"
    },
    ch2: {
      badge: "TẦNG 2 • 200–1.000M",
      tier: "Tầng 2 • Ánh Sáng Yếu",
      zone: "Tầng Ánh Sáng Yếu",
      range: "200–1.000m",
      depthMin: 200,
      depthMax: 1000,
      challenge: "Thử thách Mực Ma Cà Rồng",
      nextTier: "Tầng 3 • Vực Tối (1.000–4.000m)"
    },
    ch3: {
      badge: "TẦNG 3 • 1.000–4.000M",
      tier: "Tầng 3 • Vực Tối",
      zone: "Tầng Vực Tối",
      range: "1.000–4.000m",
      depthMin: 1000,
      depthMax: 4000,
      challenge: "Thử thách Cá Cần Câu Vực Sâu",
      nextTier: "Tầng 4 • Vực Sâu (4.000–6.000m)"
    },
    ch4: {
      badge: "TẦNG 4 • 4.000–6.000M",
      tier: "Tầng 4 • Vực Sâu",
      zone: "Tầng Vực Sâu",
      range: "4.000–6.000m",
      depthMin: 4000,
      depthMax: 6000,
      challenge: "Thử thách Bạch Tuộc Dumbo",
      nextTier: "Tầng 5 • Rãnh Mariana (6.000–11.000m)"
    },
    ch5: {
      badge: "TẦNG 5 • 6.000–11.000M",
      tier: "Tầng 5 • Rãnh Mariana",
      zone: "Rãnh Mariana",
      range: "6.000–11.000m",
      depthMin: 6000,
      depthMax: 11000,
      challenge: "Thử thách Cá Ốc Rãnh Mariana",
      nextTier: "Hoàn thành toàn bộ hành trình 11.000m"
    }
  };

  var CHAPTER_NAMES = {
    ch1: "Chương 1 • Tin học văn phòng",
    ch2: "Chương 2 • Hệ điều hành & Máy tính",
    ch3: "Chương 3 • Mạng máy tính & Internet",
    ch4: "Chương 4 • An toàn & Bảo mật",
    ch5: "Chương 5 • Tư duy thuật toán"
  };

  var CHAPTER_FALLBACK_DESC = {
    ch1: "Soạn thảo văn bản chuẩn, trộn thư Mail Merge, hàm Excel và trình chiếu chuyên nghiệp.",
    ch2: "Kiến trúc CPU–RAM, biểu diễn nhị phân, quản lý tiến trình, tệp tin và dòng lệnh cơ bản.",
    ch3: "Mô hình TCP/IP, địa chỉ IP, tên miền DNS, giao thức HTTP/HTTPS và điện toán đám mây.",
    ch4: "Nhận diện lừa đảo Phishing, xác thực đa yếu tố, mã hóa dữ liệu và sao lưu an toàn.",
    ch5: "Tư duy máy tính, lưu đồ thuật toán, rẽ nhánh, vòng lặp và tìm kiếm nhị phân."
  };

  var NEXT_CHAPTER = {
    ch1: "ch2",
    ch2: "ch3",
    ch3: "ch4",
    ch4: "ch5",
    ch5: null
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
          topic: "Styles & Mục lục tự động",
          question: "Trong Word, bạn sửa cỡ chữ trực tiếp cho từng tiêu đề bằng tay thay vì dùng Heading Styles. Khi bấm Insert → Table of Contents, điều gì sẽ xảy ra?",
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
          topic: "Địa chỉ tuyệt đối trong Excel",
          question: "Ô D2 chứa công thức =B2*$C$1. Khi sao chép công thức này xuống ô D5, công thức tại D5 sẽ là gì?",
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
          topic: "Sửa lỗi Mail Merge",
          question: "Khi trộn thư Mail Merge, mọi thư đều in chữ <<Ho_Ten>> thay vì tên từng sinh viên. Cách sửa nhanh đúng nhất là gì?",
          options: {
            A: "Gõ lại từng tên sinh viên bằng tay",
            B: "Bật Preview Results rồi hoàn tất bằng Finish & Merge",
            C: "Xóa toàn bộ tệp Excel nguồn",
            D: "Đổi font chữ sang Times New Roman"
          },
          correct: "B",
          explanation: "<<Ho_Ten>> là mã trường trộn (Merge Field); cần bật Preview Results và Finish & Merge để xuất dữ liệu thật."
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
          topic: "RAM vs Ổ cứng SSD",
          question: "Bạn đang mở tài liệu chưa kịp lưu (Ctrl+S) thì máy tính bị mất điện đột ngột. Dữ liệu vừa gõ mất đi vì lý do nào?",
          options: {
            A: "Ổ cứng SSD tự xóa dữ liệu khi mất điện",
            B: "Dữ liệu chưa lưu chỉ nằm trên RAM (bộ nhớ khả biến)",
            C: "CPU bị hỏng vĩnh viễn",
            D: "Hệ điều hành khóa quyền ghi đĩa"
          },
          correct: "B",
          explanation: "RAM là bộ nhớ khả biến (volatile) tốc độ cao; chỉ khi lưu xuống ổ cứng/SSD dữ liệu mới tồn tại sau khi tắt nguồn."
        },
        {
          id: "ex-ch3-2",
          type: "predict",
          lessonId: "ch2-02",
          topic: "Biểu diễn nhị phân & UTF-8",
          question: "Cùng một chuỗi 8 bit 01000001 trong bộ nhớ có thể vừa là số nguyên 65 vừa là ký tự 'A'. Máy tính phân biệt bằng cách nào?",
          options: {
            A: "Dựa vào quy ước kiểu dữ liệu / định dạng do chương trình diễn giải",
            B: "Bit số và bit chữ có điện áp khác nhau",
            C: "Hệ điều hành tự đoán ngẫu nhiên",
            D: "Ổ cứng lưu riêng số và chữ ở hai đĩa khác nhau"
          },
          correct: "A",
          explanation: "Mọi dữ liệu trong máy đều là chuỗi bit; ý nghĩa của chuỗi bit phụ thuộc vào quy ước mã hóa và kiểu dữ liệu."
        },
        {
          id: "ex-ch3-3",
          type: "quick-fix",
          lessonId: "ch2-04",
          topic: "Xử lý ứng dụng treo",
          question: "Một tiến trình ứng dụng bị treo chiếm 99% CPU làm máy đứng im. Thao tác chuẩn để chấm dứt riêng tiến trình đó mà không mất tiến trình khác là gì?",
          options: {
            A: "Rút nguồn điện ngay lập tức",
            B: "Mở Task Manager (Ctrl+Shift+Esc) chọn tiến trình treo → End Task",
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
          topic: "Phân giải tên miền DNS",
          question: "Khi máy tính vẫn ping được địa chỉ IP 8.8.8.8 nhưng không truy cập được bất kỳ tên miền nào (như tlu.edu.vn), thành phần nào đang gặp sự cố?",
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
          topic: "Xác thực đa yếu tố MFA",
          question: "Nếu kẻ gian đánh cắp được mật khẩu nhưng tài khoản đã bật MFA (ứng dụng Authenticator), kết quả đăng nhập của kẻ gian sẽ ra sao?",
          options: {
            A: "Đăng nhập thành công ngay",
            B: "Bị chặn vì thiếu yếu tố xác thực thứ hai (mã OTP động)",
            C: "Hệ thống tự gửi mật khẩu mới cho kẻ gian",
            D: "Tài khoản tự động xóa toàn bộ dữ liệu"
          },
          correct: "B",
          explanation: "MFA yêu cầu ít nhất 2 yếu tố độc lập (thứ bạn biết + thứ bạn sở hữu) nên mật khẩu bị lộ đơn lẻ chưa đủ."
        },
        {
          id: "ex-ch5-3",
          type: "quick-fix",
          lessonId: "ch4-05",
          topic: "Quy tắc sao lưu 3-2-1",
          question: "Sinh viên lưu 3 bản sao đồ án cùng nằm trong 1 ổ cứng máy tính. Để đạt chuẩn sao lưu 3-2-1, cần khắc phục thế nào?",
          options: {
            A: "Đổi tên 3 tệp thành màu khác nhau",
            B: "Lưu trên ít nhất 2 loại phương tiện khác nhau và có 1 bản ngoại vi/đám mây (offsite)",
            C: "Nén cả 3 tệp thành file .zip trong cùng thư mục",
            D: "Tắt tường lửa Windows"
          },
          correct: "B",
          explanation: "Quy tắc 3-2-1 yêu cầu 3 bản sao, 2 phương tiện lưu trữ khác nhau, và ít nhất 1 bản ở vị trí tách biệt (cloud/offsite)."
        }
      ]
    }
  };

  function fileName() {
    var p = window.location.pathname.replace(/\\/g, "/");
    if (p.length > 1 && p.charAt(p.length - 1) === "/") {
      var trimmed = p.replace(/\/+$/, "");
      var seg = trimmed.split("/").pop() || "";
      if (/\/pages\/[^/]+$/i.test(trimmed) && seg.indexOf(".") === -1) {
        return seg + ".html";
      }
      return "index.html";
    }
    var name = p.split("/").pop() || "index.html";
    if (name.indexOf(".") === -1) name += ".html";
    return name;
  }

  function getMode() {
    if (window.THPTheme && typeof window.THPTheme.getLearningMode === "function") {
      return window.THPTheme.getLearningMode();
    }
    return document.documentElement.getAttribute("data-learning-mode") === "ocean" ? "ocean" : "standard";
  }

  function esc(str) {
    if (window.THPStore && typeof window.THPStore.esc === "function") {
      return window.THPStore.esc(str);
    }
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripEmoji(str) {
    return String(str || "")
      .replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, "")
      .replace(/[\u25B6\u2600-\u27BF\uFE0F]/g, "")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function cleanLearnerText(str) {
    return stripEmoji(str)
      .replace(/\[(?:Predict|Quick-Fix|Trace|Make)\]\s*/gi, "")
      .replace(/\bDEEP-CS\s*v?2\.0\b/gi, "hệ thống học tập")
      .replace(/\bNotional\s+Machine\b/gi, "cơ chế hoạt động thật")
      .replace(/\bHick-Hyman\b/gi, "tải lựa chọn")
      .replace(/\bBrier\s+Score\b/gi, "độ chính xác tự đánh giá")
      .replace(/\bSchulte\b/gi, "mức hiểu bài")
      .replace(/\bPRIMM\b/gi, "4 bước học")
      .replace(/\bSocratic\b/gi, "từng bước")
      .replace(/\bDAG\b/g, "lộ trình")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function pickModeText(val, mode) {
    if (val === null || val === undefined) return "";
    if (typeof val === "string") return val;
    if (typeof val === "object") {
      var m = mode || getMode();
      return val[m] || val.standard || val.ocean || "";
    }
    return String(val);
  }

  function cleanChapterTitle(title) {
    return cleanLearnerText(String(title || "").replace(/^Chương\s*\d+\s*[•:\-–—]\s*/i, "").trim() || String(title || ""));
  }

  function getRouteGoalStorageKey() {
    return "thp_station_route_goal_v1";
  }

  function saveRouteGoalLabel(label) {
    try {
      if (label) localStorage.setItem(getRouteGoalStorageKey(), String(label));
      else localStorage.removeItem(getRouteGoalStorageKey());
    } catch (e) {}
  }

  function loadRouteGoalLabel() {
    try {
      return localStorage.getItem(getRouteGoalStorageKey()) || "";
    } catch (e) {
      return "";
    }
  }

  function getRecommendedRoutesList(curriculum, mode) {
    var m = mode || getMode();
    var raw = null;
    if (curriculum && curriculum.deepCs) {
      if (curriculum.deepCs.dag && Array.isArray(curriculum.deepCs.dag.recommendedRoutes) && curriculum.deepCs.dag.recommendedRoutes.length) {
        raw = curriculum.deepCs.dag.recommendedRoutes;
      } else if (Array.isArray(curriculum.deepCs.recommendedRoutes) && curriculum.deepCs.recommendedRoutes.length) {
        raw = curriculum.deepCs.recommendedRoutes;
      }
    }
    var defaults = [
      {
        id: "route-workplace-ready",
        stationTargets: ["R1-Z4", "R3-Z3", "R4-Z3"],
        badge: m === "ocean" ? "Hải lưu Công sở Số & AI" : "Thực chiến Doanh nghiệp & AI",
        title: "Sẵn sàng đi làm: Văn phòng, Công sở Số & AI An toàn",
        description: "Tập trung bộ năng lực đi làm: Word/PDF, Excel dữ liệu & Dashboard, vận hành công sở số và bảo mật dữ liệu AI.",
        estimatedMinutes: 875
      },
      {
        id: "route-complete",
        stationTargets: ["R1-Z4", "R2-Z3", "R3-Z3", "R4-Z3", "R5-Z3"],
        badge: m === "ocean" ? "Toàn hành trình 0–11.000m" : "Đầy đủ 5 chương",
        title: m === "ocean" ? "Toàn hành trình 5 tầng biển sâu" : "Lộ trình Toàn khóa CSE122",
        description: "Hoàn thành trọn vẹn cả 5 chương (38 bài giảng, 17 trạm kiến thức) từ ứng dụng văn phòng đến tư duy thuật toán.",
        estimatedMinutes: 1175
      },
      {
        id: "route-office-os",
        stationTargets: ["R1-Z4", "R2-Z3"],
        badge: m === "ocean" ? "Khởi động 0–1.000m" : "Nhanh • Nền tảng máy tính",
        title: m === "ocean" ? "Văn phòng, AI & Hệ thống (0–1.000m)" : "Ứng dụng Văn phòng & Hệ điều hành",
        description: "Làm chủ Word/Excel/PowerPoint hiện đại cùng AI văn phòng, kết hợp hiểu sâu phần cứng, hệ điều hành và dòng lệnh.",
        estimatedMinutes: 580
      },
      {
        id: "route-net-security",
        stationTargets: ["R3-Z3", "R4-Z3"],
        badge: m === "ocean" ? "Cáp ngầm & Lá chắn" : "Trọng tâm Mạng & Bảo mật",
        title: m === "ocean" ? "Mạng Cáp ngầm & Bảo mật Vực sâu" : "Mạng Internet & An toàn Thông tin",
        description: "Chẩn đoán mạng TCP/IP, HTTP/HTTPS, công sở số và bảo vệ tài khoản, dữ liệu AI an toàn.",
        estimatedMinutes: 475
      }
    ];
    if (!raw) return defaults;
    return raw.map(function (r) {
      var stTargets = Array.isArray(r.stationTargets) && r.stationTargets.length
        ? r.stationTargets.slice()
        : (Array.isArray(r.stations) && r.stations.length ? [r.stations[r.stations.length - 1]] : ["R1-Z4"]);
      return {
        id: r.id || "route-custom",
        stationTargets: stTargets,
        badge: cleanLearnerText(pickModeText(r.badge, m)),
        title: cleanLearnerText(pickModeText(r.title, m)),
        description: cleanLearnerText(pickModeText(r.description, m)),
        estimatedMinutes: Number(r.estimatedMinutes) || 0
      };
    });
  }

  function getActiveStationRouteSafe() {
    if (window.THPDeepCS && typeof window.THPDeepCS.getStationRoute === "function") {
      var sr = window.THPDeepCS.getStationRoute();
      if (sr && Array.isArray(sr.order) && sr.order.length) return sr;
    }
    return null;
  }

  function getStationsListSafe(curriculum) {
    if (window.THPDeepCS && typeof window.THPDeepCS.getStations === "function") {
      var sDagCfg = curriculum && curriculum.deepCs && curriculum.deepCs.stationDag ? curriculum.deepCs.stationDag : undefined;
      return window.THPDeepCS.getStations(sDagCfg);
    }
    return [];
  }

  function getStationByIdSafe(stationId, curriculum) {
    if (!stationId) return null;
    var list = getStationsListSafe(curriculum);
    return list.find(function (s) { return s.id === stationId; }) || null;
  }

  function getRouteOrderedLessons(curriculum) {
    var sr = getActiveStationRouteSafe();
    if (!sr || !curriculum || !Array.isArray(curriculum.lessons)) return [];
    var stations = getStationsListSafe(curriculum);
    var stMap = {};
    stations.forEach(function (st) { stMap[st.id] = st; });
    var lessonMap = {};
    curriculum.lessons.forEach(function (l) { lessonMap[l.id] = l; });
    var seen = {};
    var ordered = [];
    sr.order.forEach(function (sid) {
      var st = stMap[sid];
      if (!st || !Array.isArray(st.lessonIds)) return;
      st.lessonIds.forEach(function (lid) {
        if (!seen[lid] && lessonMap[lid]) {
          seen[lid] = true;
          ordered.push({ lesson: lessonMap[lid], station: st });
        }
      });
    });
    return ordered;
  }

  function getNextPrioritizedLesson(curriculum, doneIds) {
    var lessons = (curriculum && Array.isArray(curriculum.lessons)) ? curriculum.lessons : [];
    if (!lessons.length) return null;
    var done = Array.isArray(doneIds) ? doneIds : [];
    var routeEntries = getRouteOrderedLessons(curriculum);
    if (routeEntries.length) {
      var unlockedNext = routeEntries.find(function (entry) {
        return done.indexOf(entry.lesson.id) === -1 && (entry.station.unlocked || getChapterStatusSafe(entry.lesson.chapterId).unlocked);
      });
      if (unlockedNext) return unlockedNext.lesson;
      var anyRouteNext = routeEntries.find(function (entry) {
        return done.indexOf(entry.lesson.id) === -1;
      });
      if (anyRouteNext) return anyRouteNext.lesson;
    }
    return lessons.find(function (l) {
      return done.indexOf(l.id) === -1 && getChapterStatusSafe(l.chapterId).unlocked;
    }) || lessons[Math.min(lessons.length - 1, Math.max(0, done.length - 1))];
  }

  function getLessonSchulteLevel(lessonId, curriculum) {
    if (!lessonId) return "";
    if (curriculum && Array.isArray(curriculum.lessons)) {
      var found = curriculum.lessons.find(function (l) { return l && l.id === lessonId; });
      if (found && found.deepCs && found.deepCs.schulteLevel) return String(found.deepCs.schulteLevel);
    }
    if (curriculum && curriculum.deepCs && curriculum.deepCs.lessons && curriculum.deepCs.lessons[lessonId]) {
      var meta = curriculum.deepCs.lessons[lessonId];
      if (meta && meta.schulteLevel) return String(meta.schulteLevel);
    }
    return "";
  }

  function currentStudent() {
    if (!window.THPAuth) return null;
    if (typeof window.THPAuth.getCurrentUser === "function") {
      var u = window.THPAuth.getCurrentUser();
      if (u) return u;
    }
    return typeof window.THPAuth.getSession === "function" ? window.THPAuth.getSession() : null;
  }

  function normStr(val) {
    return String(val || "").trim().toLowerCase();
  }

  function isValidScore(val) {
    if (val === null || val === undefined || val === "") return false;
    var n = Number(val);
    return typeof n === "number" && !isNaN(n) && isFinite(n);
  }

  function isDemoSv01(user) {
    if (!user) return false;
    return normStr(user.id) === "sv-01" || normStr(user.email) === "minhan@example.com";
  }

  function matchesStudentSubmission(sub, user) {
    if (!sub || !user) return false;
    var uId = normStr(user.id);
    var uEmail = normStr(user.email);
    var uName = normStr(user.name);
    var sId = normStr(sub.studentId);
    var sEmail = normStr(sub.studentEmail || sub.email);
    var sName = normStr(sub.studentName);

    if (sId && uId) return sId === uId;
    if (sEmail && uEmail) return sEmail === uEmail;
    if (!sId && !sEmail && sName && uName) return sName === uName;
    return false;
  }

  function matchesStudentQuizRecord(rec, user) {
    if (!rec || !user) return false;
    var uId = normStr(user.id);
    var uEmail = normStr(user.email);
    var uName = normStr(user.name);
    var rId = normStr(rec.studentId || rec.userId);
    var rEmail = normStr(rec.studentEmail || rec.email);
    var rName = normStr(rec.studentName || rec.userName);

    if (rId || rEmail || rName) {
      if (rId && uId) return rId === uId;
      if (rEmail && uEmail) return rEmail === uEmail;
      if (!rId && !rEmail && rName && uName) return rName === uName;
      return false;
    }

    // Bản ghi mẫu mặc định att-1 không gắn studentId chỉ thuộc tài khoản demo sv-01,
    // KHÔNG bao giờ gán cho sv-full hay tài khoản mới.
    if (normStr(rec.id) === "att-1") {
      return isDemoSv01(user);
    }
    return true;
  }

  function collectStudentQuizAttempts(user) {
    var S = window.THPStore;
    if (!S || !user) return [];
    var collected = [];
    var seen = {};

    function absorb(rec) {
      if (!rec || typeof rec !== "object") return;
      if (!matchesStudentQuizRecord(rec, user)) return;
      if (!isValidScore(rec.score)) return;
      var qid = rec.quizId
        ? String(rec.quizId).trim()
        : (rec.chapterId === "final" ? "quiz-final" : ("quiz-" + String(rec.chapterId || "ch1").replace(/^quiz-/i, "")));
      var chId = rec.chapterId || qid.replace(/^quiz-/i, "") || "ch1";
      var isFinal = chId === "final" || qid === "quiz-final";
      var total = Number(rec.total || rec.maxScore) || (isFinal ? 25 : 10);
      var score = Number(rec.score);
      var key = rec.id
        ? ("id:" + String(rec.id))
        : ("q:" + qid + "|a:" + (rec.attemptNo || 1) + "|s:" + score + "|t:" + total + "|d:" + (rec.date || rec.completedAt || ""));
      if (seen[key]) return;
      seen[key] = true;
      collected.push({
        id: rec.id || key,
        quizId: qid,
        chapterId: chId,
        isFinal: isFinal,
        score: score,
        total: total,
        passed: typeof rec.passed === "boolean" ? rec.passed : (score >= (isFinal ? 18 : 7)),
        norm10: total > 0 ? (score / total) * 10 : score,
        date: rec.date || rec.completedAt || ""
      });
    }

    var rawAttempts = S.load("quizAttempts") || [];
    if (Array.isArray(rawAttempts)) rawAttempts.forEach(absorb);
    try {
      var rawResults = typeof S.load === "function" ? S.load("quizResults") : null;
      if (Array.isArray(rawResults)) rawResults.forEach(absorb);
    } catch (e) {}
    return collected;
  }

  function loadStudentCurriculum(mode) {
    var m = mode || getMode();
    if (window.THPStore && typeof window.THPStore.loadCurriculumForMode === "function") {
      return window.THPStore.loadCurriculumForMode(m);
    }
    return Promise.resolve({
      mode: m,
      chapters: window.THPStore ? window.THPStore.load("chapters") : [],
      lessons: window.THPStore ? window.THPStore.load("lessons") : [],
      practices: window.THPStore ? window.THPStore.load("practices") : [],
      quizzes: [],
      finalExam: null,
      deepCs: null
    });
  }

  function computeStudentMetrics(curriculum) {
    var S = window.THPStore;
    var doneRaw = S.load("completedLessons") || [];
    var doneUnique = [];
    var doneSeen = {};
    doneRaw.forEach(function (lid) {
      if (lid && !doneSeen[String(lid)]) {
        doneSeen[String(lid)] = true;
        doneUnique.push(String(lid));
      }
    });
    var totalLessons = (curriculum && Array.isArray(curriculum.lessons) && curriculum.lessons.length)
      ? curriculum.lessons.length
      : 38;
    var doneCount = Math.min(totalLessons, doneUnique.length);
    var pct = totalLessons > 0 ? Math.min(100, Math.round((doneCount / totalLessons) * 100)) : 0;
    var passedCh1 = S.hasPassedChapter1();

    var session = currentStudent();
    var subs = S.load("submissions") || [];
    var mySubs = session
      ? subs.filter(function (s) { return matchesStudentSubmission(s, session); })
      : [];

    // Lấy điểm thực hành đã chấm theo từng mã bài (không trộn lẫn tài khoản khác)
    var gradedByPractice = {};
    mySubs.forEach(function (s) {
      if (s && s.status === "graded" && isValidScore(s.score)) {
        var pid = normStr(s.practiceId || s.id);
        if (gradedByPractice[pid] === undefined) {
          gradedByPractice[pid] = Number(s.score);
        }
      }
    });
    var scores = Object.keys(gradedByPractice).map(function (k) { return gradedByPractice[k]; });

    // Thu thập điểm trắc nghiệm tốt nhất theo từng quiz của đúng tài khoản hiện tại
    var myAttempts = collectStudentQuizAttempts(session);
    var bestQuizById = {};
    myAttempts.forEach(function (a) {
      var qKey = normStr(a.quizId);
      if (bestQuizById[qKey] === undefined || a.norm10 > bestQuizById[qKey]) {
        bestQuizById[qKey] = a.norm10;
      }
    });
    Object.keys(bestQuizById).forEach(function (qKey) {
      scores.push(bestQuizById[qKey]);
    });

    var avg = scores.length
      ? (scores.reduce(function (a, b) { return a + b; }, 0) / scores.length).toFixed(1)
      : "—";

    var depthMeters = Math.min(11000, Math.round((pct / 100) * 11000));
    if (doneCount <= 8) {
      depthMeters = Math.round((doneCount / 8) * 200);
    }

    return {
      doneIds: doneUnique,
      doneCount: doneCount,
      totalLessons: totalLessons,
      pct: pct,
      depthMeters: depthMeters,
      passedCh1: passedCh1,
      avgGpa: avg,
      mySubs: mySubs,
      myAttempts: myAttempts
    };
  }

  function formatMeters(m) {
    var n = Math.max(0, Math.round(Number(m) || 0));
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "m";
  }

  function syncTopbarProgress(curriculum) {
    var m = computeStudentMetrics(curriculum);
    var rail = document.querySelector(".topbar__rail");
    if (!rail) return;
    var spans = rail.querySelectorAll("span");
    var last = spans[spans.length - 1];
    if (last && !last.hasAttribute("data-only-mode")) {
      last.innerHTML = '<b class="mono-sky">' + m.pct + "%</b> • " + m.doneCount + "/" + m.totalLessons + " bài";
    }
    var oceanSpan = rail.querySelector('[data-only-mode="ocean"]');
    if (oceanSpan && fileName() === "student-dashboard.html") {
      var unlockedCount = 1;
      if (window.THPDeepCS) {
        ["ch2", "ch3", "ch4", "ch5"].forEach(function (cid) {
          if (window.THPDeepCS.isChapterUnlocked(cid)) unlockedCount++;
        });
      }
      oceanSpan.textContent = "TẦNG " + unlockedCount + "/5 • " + formatMeters(m.depthMeters).toUpperCase() + " / 11.000M";
    }
  }

  function getChapterStatusSafe(chId) {
    if (window.THPDeepCS && typeof window.THPDeepCS.getChapterStatus === "function") {
      return window.THPDeepCS.getChapterStatus(chId);
    }
    if (window.THPAuth && typeof window.THPAuth.hasFullAccess === "function" && window.THPAuth.hasFullAccess()) {
      return { chapterId: chId, status: "ready", unlocked: true, missingPrereqs: [], label: "Đã mở toàn bộ" };
    }
    if (chId === "ch1") {
      return { chapterId: "ch1", status: "ready", unlocked: true, missingPrereqs: [], label: "Đang học" };
    }
    var passed1 = window.THPStore && window.THPStore.hasPassedChapter1();
    if (chId === "ch2" && passed1) {
      return { chapterId: "ch2", status: "ready", unlocked: true, missingPrereqs: [], label: "Đang học" };
    }
    return { chapterId: chId, status: "locked", unlocked: false, missingPrereqs: ["ch1"], label: "Chưa mở" };
  }

  function getExemptionExamData(chapterId, curriculum) {
    var mode = getMode();
    var raw = null;
    if (window.THPDeepCS && typeof window.THPDeepCS.getExemptionCheck === "function") {
      raw = window.THPDeepCS.getExemptionCheck(chapterId);
    }
    if (!raw && curriculum && curriculum.deepCs && curriculum.deepCs.exemptionChecks) {
      var checks = curriculum.deepCs.exemptionChecks;
      if (Array.isArray(checks)) {
        raw = checks.find(function (c) { return c && c.chapterId === chapterId; }) || null;
      } else {
        raw = checks[chapterId] || null;
      }
    }
    if (raw) {
      var branched = raw[mode] || raw;
      var qs = Array.isArray(branched.questions) ? branched.questions : (Array.isArray(raw.questions) ? raw.questions : []);
      if (qs.length) {
        return {
          chapterId: chapterId,
          title: "Thi miễn trừ 3 phút • " + (CHAPTER_NAMES[chapterId] || chapterId),
          timeLimitMinutes: branched.timeLimitMinutes || raw.timeLimitMinutes || 3,
          passPercent: branched.passPercent || raw.passPercent || 80,
          passCount: branched.passCount || raw.passCount || null,
          questions: qs.map(function (q, idx) {
            var qBranch = (q[mode] && typeof q[mode] === "object") ? Object.assign({}, q, q[mode]) : q;
            return {
              id: qBranch.id || ("ex-" + chapterId + "-" + (idx + 1)),
              type: qBranch.type || (idx < 2 ? "predict" : "quick-fix"),
              lessonId: qBranch.lessonId || "",
              topic: stripEmoji(qBranch.topic || ""),
              question: stripEmoji(qBranch.question || ""),
              options: qBranch.options || {},
              correct: qBranch.correct || "A",
              explanation: stripEmoji(qBranch.explanation || qBranch.explain || "")
            };
          })
        };
      }
    }
    return FALLBACK_EXEMPTION_CHECKS[chapterId] || FALLBACK_EXEMPTION_CHECKS.ch2;
  }

  function getModalHost() {
    return document.getElementById("deepcs-modal-host") || document.body;
  }

  /* ---------- Modal Dùng Chung 1: Mở khóa chương & Thi miễn trừ 3 phút ---------- */
  var activeExemptionTimer = null;

  function closeStudentModals() {
    if (activeExemptionTimer) {
      clearInterval(activeExemptionTimer);
      activeExemptionTimer = null;
    }
    var ex = document.getElementById("thp-student-modal-overlay");
    if (ex) ex.remove();
  }

  function createModalShell(ariaLabel, modalClass) {
    closeStudentModals();
    var overlay = document.createElement("div");
    overlay.id = "thp-student-modal-overlay";
    overlay.className = "thp-modal-overlay";
    var modal = document.createElement("div");
    modal.className = modalClass || "exemption-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", ariaLabel);
    overlay.appendChild(modal);
    getModalHost().appendChild(overlay);

    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeStudentModals();
    });
    return { overlay: overlay, modal: modal };
  }

  function hasUnlockedStationInChapter(chId, curriculum) {
    if (!chId) return false;
    var stations = getStationsListSafe(curriculum);
    return stations.some(function (st) {
      return st && st.chapterId === chId && !!st.unlocked;
    });
  }

  function isChapterAccessibleInContext(chId, curriculum, activeChapterId) {
    if (!chId) return false;
    if (getChapterStatusSafe(chId).unlocked) return true;
    if (activeChapterId && activeChapterId === chId) return true;
    if (getMode() === "ocean" && hasUnlockedStationInChapter(chId, curriculum)) return true;
    return false;
  }

  function resolveChapterOrStationLessonId(targetId, lessons, curriculum) {
    var list = Array.isArray(lessons) ? lessons : ((curriculum && Array.isArray(curriculum.lessons)) ? curriculum.lessons : []);
    if (!list.length || !targetId) return null;
    var raw = String(targetId).trim();
    var doneIds = window.THPStore ? (window.THPStore.load("completedLessons") || []) : [];

    // 1. Khớp trực tiếp lessonId (không phân biệt hoa/thường)
    var directLesson = list.find(function (l) {
      return l && l.id && l.id.toLowerCase() === raw.toLowerCase();
    });
    if (directLesson) return directLesson.id;

    // 2. Khớp stationId (ví dụ: R2-Z1, R2-Z2, R2-Z3)
    var st = getStationByIdSafe(raw, curriculum) || getStationByIdSafe(raw.toUpperCase(), curriculum);
    if (st && Array.isArray(st.lessonIds) && st.lessonIds.length) {
      var stLessons = st.lessonIds.map(function (lid) {
        return list.find(function (l) { return l && l.id === lid; });
      }).filter(Boolean);
      if (stLessons.length) {
        var stTodo = stLessons.find(function (l) { return doneIds.indexOf(l.id) === -1; });
        return (stTodo || stLessons[0]).id;
      }
    }

    // 3. Khớp chapterId (ví dụ: ch2, CH2, 2, R2)
    var normCh = raw.toLowerCase();
    if (/^[1-5]$/.test(normCh)) normCh = "ch" + normCh;
    else if (/^r([1-5])(?:-.*)?$/i.test(normCh)) normCh = "ch" + normCh.replace(/^r([1-5]).*/i, "$1");

    var chLessons = list.filter(function (l) {
      return l && l.chapterId && l.chapterId.toLowerCase() === normCh;
    });
    if (chLessons.length) {
      var chTodo = chLessons.find(function (l) { return doneIds.indexOf(l.id) === -1; });
      return (chTodo || chLessons[0]).id;
    }
    return null;
  }

  function resolveTargetHref(targetId, curriculum) {
    var st = getStationByIdSafe(targetId, curriculum);
    if (st && Array.isArray(st.lessonIds) && st.lessonIds.length) {
      var doneIds = window.THPStore ? (window.THPStore.load("completedLessons") || []) : [];
      var firstTodo = st.lessonIds.find(function (lid) { return doneIds.indexOf(lid) === -1; }) || st.lessonIds[0];
      return "student-lesson-view.html?lesson=" + encodeURIComponent(firstTodo);
    }
    var resolvedLessonId = resolveChapterOrStationLessonId(targetId, null, curriculum);
    if (resolvedLessonId) {
      return "student-lesson-view.html?lesson=" + encodeURIComponent(resolvedLessonId);
    }
    return "student-lesson-view.html?chapter=" + encodeURIComponent(targetId || "ch1");
  }

  function resolveTargetLabel(targetId, curriculum) {
    var st = getStationByIdSafe(targetId, curriculum);
    if (st) return st.id + " • " + cleanLearnerText(st.title);
    return CHAPTER_NAMES[targetId] || targetId;
  }

  function openLockedChapterModal(targetId, curriculum, onStateChanged, modalOpts) {
    var opts = modalOpts || {};
    var mode = getMode();
    var isOcean = mode === "ocean";
    var targetStation = getStationByIdSafe(targetId, curriculum);
    var isStation = !!targetStation;
    var chapterId = isStation ? targetStation.chapterId : targetId;
    var targetTitle = isStation
      ? (targetStation.id + " • " + cleanLearnerText(targetStation.title))
      : (CHAPTER_NAMES[chapterId] || chapterId);
    var ocean = OCEAN_META[chapterId] || OCEAN_META.ch2;
    var st = isStation
      ? targetStation
      : getChapterStatusSafe(chapterId);
    var prereqIds = (st && st.missingPrereqs && st.missingPrereqs.length) ? st.missingPrereqs : (isStation ? ["R1-Z1"] : ["ch1"]);
    var firstReadyPrereq = (window.THPDeepCS && typeof window.THPDeepCS.getFirstReadyPrereq === "function")
      ? window.THPDeepCS.getFirstReadyPrereq(targetId)
      : prereqIds[0];
    if (!firstReadyPrereq) firstReadyPrereq = prereqIds[0];
    var prereqNames = prereqIds.map(function (pid) { return resolveTargetLabel(pid, curriculum); }).join(", ");
    var readyPrereqLabel = resolveTargetLabel(firstReadyPrereq, curriculum);
    var exam = getExemptionExamData(targetId, curriculum);
    var shell = createModalShell("Mở khóa " + targetTitle);
    var modal = shell.modal;

    function renderChoiceView() {
      var subCopy = isOcean
        ? ((isStation && targetStation.depthRange ? targetStation.depthRange + " • " : "") + ocean.tier + " — Chọn cách mở phần học này")
        : ("Phần này cần kiến thức nền từ " + prereqNames + ".");

      modal.innerHTML =
        '<div class="exemption-modal__head">' +
          '<div class="stack" style="gap:4px;">' +
            '<span class="badge badge--warning">' + (isStation ? "TRẠM CHƯA MỞ" : "CHƯƠNG CHƯA MỞ") + "</span>" +
            '<h2 style="font-size:var(--fs-lg); margin-top:4px;">' + esc(targetTitle) + "</h2>" +
            '<p class="text-secondary" style="font-size:var(--fs-xs);">' + esc(subCopy) + "</p>" +
          "</div>" +
          '<button type="button" class="btn btn--secondary btn--sm" data-modal-close>Đóng</button>' +
        "</div>" +
        '<div class="grid grid--2" style="gap:var(--sp-3);">' +
          '<article class="card stack" style="gap:var(--sp-3);">' +
            '<span class="badge badge--info">LỰA CHỌN 1</span>' +
            '<h3 style="font-size:var(--fs-base);">Bắt đầu từ phần nền sẵn sàng</h3>' +
            '<p class="text-secondary" style="font-size:var(--fs-xs); line-height:1.55;">Bắt đầu ngay từ <strong>' + esc(readyPrereqLabel) + "</strong> để xây nền vững theo đúng trình tự.</p>" +
            '<button type="button" class="btn btn--secondary w-full" data-action="start-foundation">Học từ phần nền</button>' +
          "</article>" +
          '<article class="card stack" style="gap:var(--sp-3);">' +
            '<span class="badge badge--teal">LỰA CHỌN 2</span>' +
            '<h3 style="font-size:var(--fs-base);">Kiểm tra nhanh 3 phút</h3>' +
            '<p class="text-secondary" style="font-size:var(--fs-xs); line-height:1.55;">Nếu bạn đã có kiến thức nền, trả lời nhanh ' + exam.questions.length + " câu trong 3 phút để mở khóa ngay — không phạt điểm khi làm sai.</p>" +
            '<button type="button" class="btn btn--primary w-full" data-action="start-exemption">Làm kiểm tra 3 phút</button>' +
          "</article>" +
        "</div>";

      modal.querySelector("[data-modal-close]").addEventListener("click", closeStudentModals);
      modal.querySelector('[data-action="start-foundation"]').addEventListener("click", function () {
        if (window.THPDeepCS) {
          if (isStation && typeof window.THPDeepCS.saveStationRoute === "function") {
            window.THPDeepCS.saveStationRoute([targetId]);
          } else if (typeof window.THPDeepCS.saveCustomRoute === "function") {
            window.THPDeepCS.saveCustomRoute([chapterId]);
          }
        }
        closeStudentModals();
        window.location.href = resolveTargetHref(firstReadyPrereq, curriculum);
      });
      modal.querySelector('[data-action="start-exemption"]').addEventListener("click", renderExamView);
    }

    function renderExamView() {
      var answers = {};
      var secsLeft = (exam.timeLimitMinutes || 3) * 60;

      function fmt(s) {
        return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
      }

      function renderQuestionsHtml() {
        return exam.questions.map(function (q, idx) {
          var qTypeLabel = q.type === "quick-fix" ? "Xử lý tình huống" : "Dự đoán kết quả";
          var picked = answers[q.id] || "";
          var optsHtml = ["A", "B", "C", "D"].map(function (letter) {
            if (!q.options || !q.options[letter]) return "";
            var sel = picked === letter ? " is-selected" : "";
            return (
              '<button type="button" class="exemption-opt' + sel + '" data-ex-q="' + esc(q.id) + '" data-ex-opt="' + letter + '">' +
                '<strong class="mono">' + letter + ".</strong> " +
                "<span>" + esc(cleanLearnerText(q.options[letter])) + "</span>" +
              "</button>"
            );
          }).join("");

          return (
            '<div class="exemption-q">' +
              '<div class="row" style="justify-content:space-between; gap:8px;">' +
                '<span class="badge badge--info">CÂU ' + (idx + 1) + "/" + exam.questions.length + " • " + qTypeLabel + "</span>" +
                (q.topic ? '<span class="mono text-muted">' + esc(cleanLearnerText(q.topic)) + "</span>" : "") +
              "</div>" +
              '<p style="font-weight:600; font-size:var(--fs-sm); line-height:1.55;">' + esc(cleanLearnerText(q.question)) + "</p>" +
              '<div class="exemption-opts">' + optsHtml + "</div>" +
            "</div>"
          );
        }).join("");
      }

      function draw() {
        var answeredCount = Object.keys(answers).length;
        modal.innerHTML =
          '<div class="exemption-modal__head">' +
            '<div class="stack" style="gap:4px;">' +
              '<span class="badge badge--teal">KIỂM TRA NHANH 3 PHÚT</span>' +
              '<h2 style="font-size:var(--fs-lg);">' + esc(targetTitle) + "</h2>" +
              '<p class="text-secondary" style="font-size:var(--fs-xs);">Đạt yêu cầu để mở khóa ngay • Không phạt điểm khi sai</p>' +
            "</div>" +
            '<div class="row" style="gap:8px; align-items:center;">' +
              '<span id="ex-timer-pill" class="exemption-timer">' + fmt(secsLeft) + "</span>" +
              '<button type="button" class="btn btn--secondary btn--sm" data-modal-close>Đóng</button>' +
            "</div>" +
          "</div>" +
          '<div class="stack" style="gap:var(--sp-3);">' + renderQuestionsHtml() + "</div>" +
          '<div class="row" style="justify-content:space-between; align-items:center; gap:var(--sp-3); flex-wrap:wrap;">' +
            '<span class="text-secondary" style="font-size:var(--fs-xs);">Đã chọn ' + answeredCount + "/" + exam.questions.length + " câu</span>" +
            '<div class="row" style="gap:var(--sp-2);">' +
              '<button type="button" class="btn btn--secondary btn--sm" data-action="back-choice">Quay lại</button>' +
              '<button type="button" class="btn btn--primary btn--sm" data-action="submit-exemption">Chấm điểm ngay</button>' +
            "</div>" +
          "</div>";

        modal.querySelector("[data-modal-close]").addEventListener("click", closeStudentModals);
        modal.querySelector('[data-action="back-choice"]').addEventListener("click", function () {
          if (activeExemptionTimer) clearInterval(activeExemptionTimer);
          renderChoiceView();
        });
        modal.querySelectorAll("[data-ex-q]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            answers[btn.getAttribute("data-ex-q")] = btn.getAttribute("data-ex-opt");
            draw();
          });
        });
        modal.querySelector('[data-action="submit-exemption"]').addEventListener("click", submitExam);
      }

      function submitExam() {
        if (activeExemptionTimer) {
          clearInterval(activeExemptionTimer);
          activeExemptionTimer = null;
        }
        var result;
        if (window.THPDeepCS && typeof window.THPDeepCS.evaluateExemption === "function") {
          result = window.THPDeepCS.evaluateExemption(targetId, answers, exam);
        } else {
          var score = exam.questions.filter(function (q) { return answers[q.id] === q.correct; }).length;
          var pct = Math.round((score / exam.questions.length) * 100);
          result = {
            passed: score === exam.questions.length || pct >= (exam.passPercent || 80),
            score: score,
            total: exam.questions.length,
            percent: pct,
            message: pct >= 80 ? "Bạn đã vượt qua kiểm tra nhanh và mở khóa thành công." : "Chưa đạt mức mở khóa — không phạt điểm.",
            gaps: []
          };
        }

        if (result.passed && window.THPStore) {
          window.THPStore.toast(
            "Đã mở khóa " + targetTitle,
            "Đạt kiểm tra nhanh (" + result.score + "/" + result.total + " câu).",
            "success"
          );
          if (typeof onStateChanged === "function") onStateChanged(result);
        }

        var gapsHtml = (result.gaps || []).length
          ? '<div class="exemption-gap-list">' +
              result.gaps.map(function (g) {
                return (
                  '<div class="exemption-gap-item">' +
                    "<strong>Câu " + g.index + " • " + esc(cleanLearnerText(g.topic || "Kiến thức cần xem lại")) + "</strong>" +
                    '<p style="margin-top:4px;">Đáp án đúng: <strong>' + esc(g.correctAnswer) + "</strong> — " + esc(cleanLearnerText(g.explanation)) + "</p>" +
                  "</div>"
                );
              }).join("") +
            "</div>"
          : "";

        modal.innerHTML =
          '<div class="exemption-modal__head">' +
            '<div class="stack" style="gap:4px;">' +
              '<span class="badge ' + (result.passed ? "badge--success" : "badge--warning") + '">' +
                (result.passed ? "ĐÃ MỞ KHÓA" : "CHƯA ĐẠT • KHÔNG PHẠT ĐIỂM") +
              "</span>" +
              '<h2 style="font-size:var(--fs-lg); margin-top:4px;">Kết quả: ' + result.score + "/" + result.total + " (" + result.percent + "%)</h2>" +
            "</div>" +
            '<button type="button" class="btn btn--secondary btn--sm" data-modal-close>Đóng</button>' +
          "</div>" +
          '<div class="alert ' + (result.passed ? "alert--success" : "alert--info") + '">' +
            '<p class="alert__title">' + (result.passed ? "Phần học đã được mở khóa ngay!" : "Bạn có thể ôn nhanh phần nền hoặc thử lại") + "</p>" +
            '<p class="alert__desc">' + esc(cleanLearnerText(result.message)) + "</p>" +
          "</div>" +
          gapsHtml +
          '<div class="row" style="justify-content:flex-end; gap:var(--sp-2); flex-wrap:wrap;">' +
            (result.passed
              ? (typeof opts.onPassReturn === "function"
                  ? '<button type="button" class="btn btn--primary" data-action="return-after-pass">Quay lại sắp xếp lộ trình</button>'
                  : '<a class="btn btn--primary" href="' + resolveTargetHref(targetId, curriculum) + '">Vào học ngay</a>')
              : '<button type="button" class="btn btn--secondary" data-action="retry-exemption">Thử lại ngay</button>' +
                '<a class="btn btn--primary" href="' + resolveTargetHref(firstReadyPrereq, curriculum) + '">Học phần nền</a>') +
          "</div>";

        modal.querySelector("[data-modal-close]").addEventListener("click", closeStudentModals);
        var retryBtn = modal.querySelector('[data-action="retry-exemption"]');
        if (retryBtn) retryBtn.addEventListener("click", renderExamView);
        var retBtn = modal.querySelector('[data-action="return-after-pass"]');
        if (retBtn && typeof opts.onPassReturn === "function") {
          retBtn.addEventListener("click", function () {
            closeStudentModals();
            opts.onPassReturn(result);
          });
        }
      }

      draw();
      activeExemptionTimer = setInterval(function () {
        secsLeft = Math.max(0, secsLeft - 1);
        var pill = document.getElementById("ex-timer-pill");
        if (pill) pill.textContent = fmt(secsLeft);
        if (secsLeft === 0) submitExam();
      }, 1000);
    }

    if (opts.startInExam) renderExamView();
    else renderChoiceView();
  }

  /* ---------- Modal Dùng Chung 1B: Ôn nhanh 60 giây (Kiểm tra vận dụng tương tác) ---------- */
  function buildTransferQuestionForRecallItem(item, curriculum, mode) {
    var m = mode || getMode();
    var lessonId = item.lessonId || "";
    var chapterId = item.chapterId || (lessonId.split("-")[0] || "ch1");
    var lessons = (curriculum && Array.isArray(curriculum.lessons)) ? curriculum.lessons : [];
    var quizzes = (curriculum && Array.isArray(curriculum.quizzes)) ? curriculum.quizzes : [];
    var lessonObj = lessons.find(function (l) { return l && l.id === lessonId; }) || null;
    var schulteLevel = getLessonSchulteLevel(lessonId, curriculum);
    var transferContext = cleanLearnerText(pickModeText(item.transferPrompt, m));

    // 1. Ưu tiên câu hỏi khớp bài học từ ngân hàng trắc nghiệm
    var matchedQuizQ = null;
    for (var qi = 0; qi < quizzes.length; qi++) {
      var qs = quizzes[qi] && Array.isArray(quizzes[qi].questions) ? quizzes[qi].questions : [];
      var hit = qs.find(function (q) { return q && q.lessonId === lessonId && q.options && Object.keys(q.options).length >= 2; });
      if (hit) { matchedQuizQ = hit; break; }
    }
    if (matchedQuizQ) {
      return {
        lessonId: lessonId,
        chapterId: chapterId,
        lessonTitle: cleanLearnerText(item.lessonTitle || (lessonObj ? lessonObj.title : lessonId)),
        transferPrompt: transferContext,
        question: cleanLearnerText(matchedQuizQ.question),
        options: matchedQuizQ.options,
        correct: String(matchedQuizQ.correct || "A").trim().toUpperCase(),
        explain: cleanLearnerText(matchedQuizQ.explanation || matchedQuizQ.explain || ""),
        schulteLevel: schulteLevel
      };
    }

    // 2. Lấy tình huống dự đoán từ chính bài học
    if (lessonObj) {
      var checkData = resolveLessonCheckData(lessonObj, m);
      return {
        lessonId: lessonObj.id,
        chapterId: lessonObj.chapterId || chapterId,
        lessonTitle: cleanLearnerText(item.lessonTitle || lessonObj.title),
        transferPrompt: transferContext || checkData.transferPrompt,
        question: checkData.predictPrompt,
        options: checkData.predictOptions,
        correct: String(checkData.predictCorrect || "B").trim().toUpperCase(),
        explain: checkData.predictExplain,
        schulteLevel: schulteLevel
      };
    }

    // 3. Fallback từ câu hỏi cùng chương
    for (var qj = 0; qj < quizzes.length; qj++) {
      var qList = quizzes[qj] && Array.isArray(quizzes[qj].questions) ? quizzes[qj].questions : [];
      if (quizzes[qj].chapterId === chapterId && qList.length) {
        var q0 = qList[0];
        return {
          lessonId: lessonId || q0.lessonId || (chapterId + "-01"),
          chapterId: chapterId,
          lessonTitle: cleanLearnerText(item.lessonTitle || CHAPTER_NAMES[chapterId] || chapterId),
          transferPrompt: transferContext,
          question: cleanLearnerText(q0.question),
          options: q0.options || {},
          correct: String(q0.correct || "A").trim().toUpperCase(),
          explain: cleanLearnerText(q0.explanation || q0.explain || ""),
          schulteLevel: schulteLevel
        };
      }
    }

    var fallbackExam = FALLBACK_EXEMPTION_CHECKS[chapterId] || FALLBACK_EXEMPTION_CHECKS.ch2;
    var fq = fallbackExam.questions[0];
    return {
      lessonId: lessonId || fq.lessonId || "ch1-01",
      chapterId: chapterId,
      lessonTitle: cleanLearnerText(item.lessonTitle || fq.topic),
      transferPrompt: transferContext,
      question: cleanLearnerText(fq.question),
      options: fq.options,
      correct: fq.correct,
      explain: cleanLearnerText(fq.explanation),
      schulteLevel: schulteLevel
    };
  }

  function openQuickRecallModal(payload, curriculum, onComplete) {
    var mode = getMode();
    var D = window.THPDeepCS;
    var rawItems = (payload && Array.isArray(payload.items) && payload.items.length)
      ? payload.items.slice()
      : (D && typeof D.getHazeLessons === "function" ? D.getHazeLessons() : []);

    if (!rawItems.length && D && typeof D.getRecallQueue === "function") {
      rawItems = D.getRecallQueue({ onlyDue: true }).slice(0, 3);
    }
    if (!rawItems.length && payload && Array.isArray(payload.chapterIds) && payload.chapterIds.length) {
      var lessons = (curriculum && Array.isArray(curriculum.lessons)) ? curriculum.lessons : [];
      var sample = lessons.filter(function (l) { return payload.chapterIds.indexOf(l.chapterId) !== -1; }).slice(0, 2);
      rawItems = sample.map(function (l) {
        return { lessonId: l.id, chapterId: l.chapterId, lessonTitle: l.title, transferPrompt: "" };
      });
    }
    if (!rawItems.length) {
      rawItems = [{ lessonId: "ch1-04", chapterId: "ch1", lessonTitle: "Ôn nhanh kiến thức nền", transferPrompt: "" }];
    }

    var queue = rawItems.slice(0, 3).map(function (it) {
      return buildTransferQuestionForRecallItem(it, curriculum, mode);
    });

    var shell = createModalShell("Ôn nhanh 60 giây");
    var modal = shell.modal;
    var idx = 0;
    var picked = null;
    var conf = null;
    var graded = null;
    var passedCount = 0;

    function render() {
      var cur = queue[idx];
      if (!cur) {
        modal.innerHTML =
          '<div class="exemption-modal__head">' +
            '<div class="stack" style="gap:4px;">' +
              '<span class="badge badge--success">HOÀN TẤT ÔN NHANH</span>' +
              '<h2 style="font-size:var(--fs-lg);">Đã củng cố ' + queue.length + " kiến thức trọng tâm</h2>" +
            "</div>" +
            '<button type="button" class="btn btn--secondary btn--sm" data-modal-close>Đóng</button>' +
          "</div>" +
          '<div class="alert alert--success">' +
            '<p class="alert__title">Trả lời đúng ' + passedCount + "/" + queue.length + " tình huống</p>" +
            '<p class="alert__desc">Lịch ôn tập và trạng thái ghi nhớ đã được cập nhật tự động.</p>' +
          "</div>" +
          '<div class="row" style="justify-content:flex-end;">' +
            '<button type="button" class="btn btn--primary btn--sm" data-modal-close>Quay lại tổng quan</button>' +
          "</div>";
        modal.querySelectorAll("[data-modal-close]").forEach(function (b) {
          b.addEventListener("click", function () {
            closeStudentModals();
            if (typeof onComplete === "function") onComplete();
          });
        });
        return;
      }

      var optsHtml = ["A", "B", "C", "D"].map(function (letter) {
        if (!cur.options || !cur.options[letter]) return "";
        var cls = "exemption-opt";
        if (graded) {
          if (letter === cur.correct) cls += " is-selected";
        } else if (picked === letter) {
          cls += " is-selected";
        }
        return (
          '<button type="button" class="' + cls + '" data-qr-opt="' + letter + '"' + (graded ? " disabled" : "") + ">" +
            '<strong class="mono">' + letter + ".</strong> " +
            "<span>" + esc(cleanLearnerText(cur.options[letter])) + "</span>" +
          "</button>"
        );
      }).join("");

      var confHtml = [1, 2, 3, 4, 5].map(function (c) {
        return '<button type="button" class="cr-conf-btn' + (conf === c ? " is-selected" : "") + '" data-qr-conf="' + c + '"' + (graded ? " disabled" : "") + ">" + c + "</button>";
      }).join("");

      var feedbackHtml = "";
      if (graded) {
        feedbackHtml =
          '<div class="alert ' + (graded.isRight ? "alert--success" : "alert--error") + '">' +
            '<p class="alert__title">' + (graded.isRight ? "Chính xác — Trí nhớ đã được làm mới!" : "Chưa chính xác — Đáp án đúng là " + cur.correct) + "</p>" +
            '<p class="alert__desc">' + esc(cur.explain || "Hãy xem lại nguyên lý cốt lõi của bài học này.") + "</p>" +
          "</div>";
      }

      modal.innerHTML =
        '<div class="exemption-modal__head">' +
          '<div class="stack" style="gap:4px;">' +
            '<span class="badge badge--warning">ÔN NHANH 60 GIÂY • CÂU ' + (idx + 1) + "/" + queue.length + "</span>" +
            '<h2 style="font-size:var(--fs-lg);">' + esc(cur.lessonTitle) + "</h2>" +
            (cur.transferPrompt ? '<p class="text-secondary" style="font-size:var(--fs-xs);">Gợi nhớ: ' + esc(cur.transferPrompt) + "</p>" : "") +
          "</div>" +
          '<button type="button" class="btn btn--secondary btn--sm" data-modal-close>Đóng</button>' +
        "</div>" +
        '<div class="exemption-q">' +
          '<p style="font-weight:600; font-size:var(--fs-sm); line-height:1.55;">' + esc(cur.question) + "</p>" +
          '<div class="exemption-opts">' + optsHtml + "</div>" +
        "</div>" +
        '<div class="cr-check-bar">' +
          '<div class="cr-conf-group">' +
            '<span class="cr-conf-group__label">Mức tự tin của bạn (1–5):</span>' +
            '<div class="cr-conf-pills">' + confHtml + "</div>" +
          "</div>" +
          (!graded
            ? '<button type="button" class="btn btn--primary btn--sm" data-qr-submit="1"' + (!picked || !conf ? " disabled" : "") + ">Kiểm tra câu trả lời</button>"
            : '<button type="button" class="btn btn--primary btn--sm" data-qr-next="1">' + (idx + 1 < queue.length ? "Câu tiếp theo" : "Hoàn tất ôn nhanh") + "</button>") +
        "</div>" +
        feedbackHtml;

      modal.querySelector("[data-modal-close]").addEventListener("click", function () {
        closeStudentModals();
        if (typeof onComplete === "function") onComplete();
      });
      modal.querySelectorAll("[data-qr-opt]").forEach(function (b) {
        b.addEventListener("click", function () {
          if (graded) return;
          picked = b.getAttribute("data-qr-opt");
          render();
        });
      });
      modal.querySelectorAll("[data-qr-conf]").forEach(function (b) {
        b.addEventListener("click", function () {
          if (graded) return;
          conf = Number(b.getAttribute("data-qr-conf"));
          render();
        });
      });
      var subBtn = modal.querySelector("[data-qr-submit]");
      if (subBtn) {
        subBtn.addEventListener("click", function () {
          if (!picked || !conf) return;
          var isRight = picked === cur.correct;
          if (isRight) passedCount++;
          graded = { isRight: isRight };
          if (D && typeof D.completeRecallReview === "function") {
            D.completeRecallReview(cur.lessonId, conf, isRight, {
              chapterId: cur.chapterId,
              lessonTitle: cur.lessonTitle,
              transferPrompt: cur.transferPrompt,
              predicted: picked + ". " + cleanLearnerText(cur.options[picked] || ""),
              actual: cur.correct + ". " + cleanLearnerText(cur.options[cur.correct] || ""),
              prompt: cur.question,
              explain: cur.explain,
              schulteLevel: cur.schulteLevel
            });
          }
          if (isRight && D && typeof D.masterBreakpoint === "function") {
            D.masterBreakpoint(cur.lessonId);
          }
          render();
        });
      }
      var nextBtn = modal.querySelector("[data-qr-next]");
      if (nextBtn) {
        nextBtn.addEventListener("click", function () {
          idx++;
          picked = null;
          conf = null;
          graded = null;
          render();
        });
      }
    }

    render();
  }

  /* ---------- Modal Dùng Chung 2: 4-Step Custom Course Studio ---------- */
  function openRouteBuilderModal(curriculum, onSaved, studioOpts) {
    var opts = studioOpts || {};
    var mode = getMode();
    var isOcean = mode === "ocean";
    var D = window.THPDeepCS;
    var shell = createModalShell("Tạo lộ trình cá nhân", "studio-modal");
    var modal = shell.modal;
    var sDagCfg = curriculum && curriculum.deepCs && curriculum.deepCs.stationDag ? curriculum.deepCs.stationDag : undefined;

    var savedRoute = getActiveStationRouteSafe();
    var recommended = getRecommendedRoutesList(curriculum, mode);

    var currentStep = opts.initialStep || 1;
    var selectedTargets = Array.isArray(opts.selectedTargets) && opts.selectedTargets.length
      ? opts.selectedTargets.slice()
      : (savedRoute && Array.isArray(savedRoute.targets) && savedRoute.targets.length
          ? savedRoute.targets.slice()
          : (recommended[0] ? recommended[0].stationTargets.slice() : ["R1-Z4", "R3-Z3", "R4-Z3"]));
    var customOrder = Array.isArray(opts.customOrder) && opts.customOrder.length
      ? opts.customOrder.slice()
      : (savedRoute && Array.isArray(savedRoute.order) && savedRoute.order.length ? savedRoute.order.slice() : null);
    var minutesPerSession = Number(opts.minutesPerSession || (savedRoute && savedRoute.minutesPerSession)) || 45;
    var sessionsPerWeek = Number(opts.sessionsPerWeek || (savedRoute && savedRoute.sessionsPerWeek)) || 3;
    var focusMode = opts.focusMode !== undefined ? !!opts.focusMode : !!(savedRoute && savedRoute.focusMode);
    var goalTitle = opts.goalTitle || loadRouteGoalLabel() || (recommended[0] ? recommended[0].title : "Lộ trình cá nhân");

    // Step 2 inline skill-exemption state
    var knownStationIds = [];
    var step2ExamActive = false;
    var step2ExamData = null;
    var step2Answers = {};
    var step2Result = null;

    // Step 4 reorder alert state
    var reorderAlert = null;

    function getAllStations() {
      return getStationsListSafe(curriculum);
    }

    function getBuiltRoute() {
      if (!selectedTargets.length) selectedTargets = ["R1-Z4"];
      if (D && typeof D.buildStationRoute === "function") {
        return D.buildStationRoute(selectedTargets, undefined, undefined, sDagCfg);
      }
      return { targets: selectedTargets, route: [], steps: [], missingPrereqs: [], estimatedMinutes: 0, valid: true };
    }

    function getResolvedOrder(built) {
      var baseOrder = built && Array.isArray(built.route) ? built.route.slice() : [];
      if (customOrder && customOrder.length === baseOrder.length) {
        var baseSet = {};
        baseOrder.forEach(function (id) { baseSet[id] = true; });
        var filtered = customOrder.filter(function (id) { return !!baseSet[id]; });
        if (filtered.length === baseOrder.length) {
          if (!D || typeof D.validateStationOrder !== "function" || D.validateStationOrder(filtered, undefined, undefined, sDagCfg).ok) {
            return filtered;
          }
        }
      }
      customOrder = baseOrder.slice();
      return baseOrder;
    }

    function buildDynamicStep2Exam(checkedIds) {
      var stations = getAllStations();
      var stMap = {};
      stations.forEach(function (s) { stMap[s.id] = s; });
      var pool = [];
      var seenIds = {};
      checkedIds.forEach(function (sid) {
        var st = stMap[sid];
        if (!st) return;
        var ex = getExemptionExamData(st.chapterId === "ch1" ? "ch2" : st.chapterId, curriculum);
        (ex.questions || []).forEach(function (q) {
          if (!seenIds[q.id]) {
            seenIds[q.id] = true;
            pool.push(Object.assign({}, q, { sourceStationId: sid }));
          }
        });
      });
      var selectedQs = pool.slice(0, 3);
      if (!selectedQs.length) {
        selectedQs = (FALLBACK_EXEMPTION_CHECKS.ch2.questions || []).slice(0, 3);
      }
      return {
        timeLimitMinutes: 3,
        passPercent: 80,
        passCount: Math.max(1, Math.ceil(selectedQs.length * 0.8)),
        questions: selectedQs
      };
    }

    function renderStepper() {
      var stepMeta = [
        { num: 1, title: "Chọn mục tiêu" },
        { num: 2, title: "Kiến thức có sẵn" },
        { num: 3, title: "Lịch học" },
        { num: 4, title: "Thứ tự học" }
      ];
      return (
        '<div class="studio-stepper" role="tablist" aria-label="4 bước thiết lập lộ trình">' +
          stepMeta.map(function (st) {
            var cls = "studio-step-pill" + (currentStep === st.num ? " is-active" : (currentStep > st.num ? " is-done" : ""));
            return (
              '<button type="button" class="' + cls + '" data-studio-step="' + st.num + '" aria-selected="' + (currentStep === st.num ? "true" : "false") + '">' +
                '<span class="studio-step-pill__num">' + st.num + "</span>" +
                "<span>" + esc(st.title) + "</span>" +
              "</button>"
            );
          }).join("") +
        "</div>"
      );
    }

    function renderStep1(built, stations) {
      var presetsHtml = recommended.map(function (pr, idx) {
        var isMatch = pr.stationTargets.slice().sort().join(",") === selectedTargets.slice().sort().join(",");
        return (
          '<button type="button" class="studio-preset-card' + (isMatch ? " is-active" : "") + '" data-studio-preset="' + idx + '">' +
            (pr.badge ? '<span class="mono text-muted" style="font-size:10.5px;">' + esc(pr.badge) + "</span>" : "") +
            '<span class="studio-preset-card__title">' + esc(pr.title) + "</span>" +
            '<span class="studio-preset-card__desc">' + esc(pr.description) + "</span>" +
          "</button>"
        );
      }).join("");

      var chipsHtml = stations.map(function (st) {
        var sel = selectedTargets.indexOf(st.id) !== -1;
        var isDone = st.status === "completed" || st.status === "exempted";
        return (
          '<button type="button" class="studio-station-chip' + (sel ? " is-selected" : "") + (isDone ? " is-done" : "") + '" data-studio-station="' + esc(st.id) + '">' +
            '<span class="studio-station-chip__code">' + esc(st.id) + (isDone ? " • Xong" : " • ~" + st.estimatedMinutes + "p") + "</span>" +
            '<span class="studio-station-chip__title">' + esc(cleanLearnerText(st.title)) + "</span>" +
          "</button>"
        );
      }).join("");

      return (
        '<div class="studio-step-body">' +
          '<div class="stack" style="gap:8px;">' +
            '<span class="mono text-muted">MỤC TIÊU GỢI Ý</span>' +
            '<div class="studio-preset-grid">' + presetsHtml + "</div>" +
          "</div>" +
          '<div class="stack" style="gap:8px;">' +
            '<span class="mono text-muted">HOẶC CHỌN TRỰC TIẾP TRONG 17 TRẠM KIẾN THỨC</span>' +
            '<div class="studio-station-grid">' + chipsHtml + "</div>" +
          "</div>" +
          '<div class="studio-schedule-summary">Đã chọn ' + selectedTargets.length + " trạm đích • Cần học " + built.route.length + " trạm (bao gồm phần nền) • Ước tính ~" + built.estimatedMinutes + " phút.</div>" +
        "</div>"
      );
    }

    function renderStep2(built, stations) {
      var stMap = {};
      stations.forEach(function (s) { stMap[s.id] = s; });
      var candidateIds = (built.missingPrereqs && built.missingPrereqs.length)
        ? built.missingPrereqs.slice()
        : built.route.filter(function (id) {
            var s = stMap[id];
            return s && s.status !== "completed" && s.status !== "exempted";
          }).slice(0, 6);

      if (step2ExamActive && step2ExamData) {
        var qsHtml = step2ExamData.questions.map(function (q, i) {
          var picked = step2Answers[q.id] || "";
          return (
            '<div class="exemption-q">' +
              '<span class="badge badge--info">CÂU ' + (i + 1) + "/" + step2ExamData.questions.length + "</span>" +
              '<p style="font-weight:600; font-size:var(--fs-sm); line-height:1.5;">' + esc(cleanLearnerText(q.question)) + "</p>" +
              '<div class="exemption-opts">' +
                ["A", "B", "C", "D"].map(function (letter) {
                  if (!q.options || !q.options[letter]) return "";
                  return (
                    '<button type="button" class="exemption-opt' + (picked === letter ? " is-selected" : "") + '" data-s2-q="' + esc(q.id) + '" data-s2-opt="' + letter + '">' +
                      '<strong class="mono">' + letter + ".</strong> <span>" + esc(cleanLearnerText(q.options[letter])) + "</span>" +
                    "</button>"
                  );
                }).join("") +
              "</div>" +
            "</div>"
          );
        }).join("");

        return (
          '<div class="studio-step-body">' +
            '<div class="alert alert--info"><p class="alert__title">Kiểm tra nhanh kiến thức có sẵn (3 phút)</p><p class="alert__desc">Hoàn thành các câu dưới đây để xác nhận miễn trừ phần bạn đã biết — không phạt điểm nếu chưa đạt.</p></div>' +
            '<div class="stack" style="gap:10px;">' + qsHtml + "</div>" +
            '<div class="row" style="justify-content:flex-end; gap:8px;">' +
              '<button type="button" class="btn btn--secondary btn--sm" data-s2-cancel="1">Quay lại danh sách</button>' +
              '<button type="button" class="btn btn--primary btn--sm" data-s2-submit="1">Chấm điểm miễn trừ</button>' +
            "</div>" +
          "</div>"
        );
      }

      var resultBanner = "";
      if (step2Result) {
        resultBanner =
          '<div class="alert ' + (step2Result.passed ? "alert--success" : "alert--info") + '">' +
            '<p class="alert__title">' + (step2Result.passed ? ("Đạt " + step2Result.score + "/" + step2Result.total + " — Đã xác nhận miễn trừ!") : ("Đạt " + step2Result.score + "/" + step2Result.total + " — Giữ nguyên trạm nền để ôn lại")) + "</p>" +
            '<p class="alert__desc">' + esc(cleanLearnerText(step2Result.message || "")) + "</p>" +
          "</div>";
      }

      if (!candidateIds.length) {
        return (
          '<div class="studio-step-body">' +
            resultBanner +
            '<div class="alert alert--success"><p class="alert__title">Không có phần nền nào bị thiếu</p><p class="alert__desc">Bạn có thể chuyển thẳng sang Bước 3 để chọn lịch học phù hợp.</p></div>' +
          "</div>"
        );
      }

      var checklistHtml = candidateIds.map(function (sid) {
        var st = stMap[sid];
        if (!st) return "";
        var checked = knownStationIds.indexOf(sid) !== -1;
        return (
          '<button type="button" class="studio-station-chip' + (checked ? " is-selected" : "") + '" data-s2-known="' + esc(sid) + '">' +
            '<span class="studio-station-chip__code">' + esc(sid) + (checked ? " • Đã đánh dấu biết" : " • Chưa đánh dấu") + "</span>" +
            '<span class="studio-station-chip__title">' + esc(cleanLearnerText(st.title)) + "</span>" +
          "</button>"
        );
      }).join("");

      return (
        '<div class="studio-step-body">' +
          resultBanner +
          '<p class="text-secondary" style="font-size:var(--fs-sm); line-height:1.55;">Bước này hoàn toàn tùy chọn. Nếu bạn đã nắm vững phần kiến thức nền nào bên dưới, hãy đánh dấu để làm bài kiểm tra nhanh 3 phút và bỏ qua học lại:</p>' +
          '<div class="studio-station-grid">' + checklistHtml + "</div>" +
          (knownStationIds.length
            ? '<div class="row" style="justify-content:flex-end;"><button type="button" class="btn btn--primary btn--sm" data-s2-start="1">Làm kiểm tra nhanh 3 phút (' + knownStationIds.length + " phần đã chọn)</button></div>"
            : '<p class="text-muted" style="font-size:var(--fs-xs);">Chưa đánh dấu phần nào — bấm Tiếp tục để giữ đầy đủ các phần nền.</p>') +
        "</div>"
      );
    }

    function renderStep3(order) {
      var schedule = (D && typeof D.buildStudySchedule === "function")
        ? D.buildStudySchedule(order, minutesPerSession, sessionsPerWeek, { stationDagConfig: sDagCfg })
        : { summaryText: "Chưa có lịch học.", weeks: [] };

      var minsChoices = [15, 30, 45, 60].map(function (mVal) {
        return '<button type="button" class="btn btn--sm ' + (minutesPerSession === mVal ? "btn--primary" : "btn--secondary") + '" data-s3-mins="' + mVal + '">' + mVal + " phút</button>";
      }).join("");

      var sessChoices = [2, 3, 4, 5, 6, 7].map(function (sVal) {
        return '<button type="button" class="btn btn--sm ' + (sessionsPerWeek === sVal ? "btn--primary" : "btn--secondary") + '" data-s3-sess="' + sVal + '">' + sVal + " buổi</button>";
      }).join("");

      var weeksHtml = (schedule.weeks || []).slice(0, 6).map(function (wk) {
        var rowsHtml = (wk.sessions || []).map(function (sess) {
          var itemNames = (sess.items || []).map(function (it) {
            return cleanLearnerText(it.title) + (it.partLabel ? " (" + it.partLabel + ")" : "");
          }).join(" + ");
          return (
            '<div class="studio-session-row">' +
              "<strong>Buổi " + sess.sessionNumber + "</strong> (" + sess.totalMinutes + "p): " + esc(itemNames) +
            "</div>"
          );
        }).join("");
        return (
          '<article class="studio-week-card">' +
            '<div class="studio-week-card__head">' +
              "<span>Tuần " + wk.week + "</span>" +
              '<span class="mono">~' + wk.totalMinutes + " phút</span>" +
            "</div>" +
            rowsHtml +
          "</article>"
        );
      }).join("");

      return (
        '<div class="studio-step-body">' +
          '<div class="studio-schedule-controls">' +
            '<div class="stack" style="gap:6px;">' +
              '<span class="mono text-muted">THỜI LƯỢNG MỖI BUỔI</span>' +
              '<div class="row" style="gap:6px; flex-wrap:wrap;">' + minsChoices + "</div>" +
            "</div>" +
            '<div class="stack" style="gap:6px;">' +
              '<span class="mono text-muted">SỐ BUỔI MỖI TUẦN</span>' +
              '<div class="row" style="gap:6px; flex-wrap:wrap;">' + sessChoices + "</div>" +
            "</div>" +
          "</div>" +
          '<div class="studio-schedule-summary">' + esc(cleanLearnerText(schedule.summaryText)) + "</div>" +
          (weeksHtml ? '<div class="studio-schedule-weeks">' + weeksHtml + "</div>" : "") +
        "</div>"
      );
    }

    function renderStep4(order, stations) {
      var stMap = {};
      stations.forEach(function (s) { stMap[s.id] = s; });

      var alertHtml = "";
      if (reorderAlert) {
        var blockedStationId = reorderAlert.blockedBy ? reorderAlert.blockedBy.stationId : "";
        alertHtml =
          '<div class="studio-route-alert stack" style="gap:8px;">' +
            "<p>" + esc(cleanLearnerText(reorderAlert.reason)) + "</p>" +
            (blockedStationId
              ? '<div class="row" style="justify-content:flex-end;">' +
                  '<button type="button" class="btn btn--primary btn--sm" data-s4-unlock="' + esc(blockedStationId) + '">Kiểm tra nhanh 3 phút để mở sớm</button>' +
                "</div>"
              : "") +
          "</div>";
      }

      var listHtml = order.length
        ? order.map(function (sid, i) {
            var st = stMap[sid];
            if (!st) return "";
            var isBlockedRow = reorderAlert && reorderAlert.blockedBy && (reorderAlert.blockedBy.stationId === sid || reorderAlert.blockedBy.missingPrereq === sid);
            var statusLbl = st.status === "completed"
              ? "Đã xong"
              : st.status === "exempted"
                ? "Miễn trừ"
                : st.unlocked
                  ? "Sẵn sàng"
                  : "Chưa mở";
            return (
              '<div class="studio-route-item' + (isBlockedRow ? " is-blocked" : "") + '">' +
                '<div class="studio-route-item__info">' +
                  '<span class="route-node__step">' + (i + 1) + "</span>" +
                  '<div class="stack" style="gap:2px;">' +
                    '<strong style="font-size:var(--fs-sm);">' + esc(cleanLearnerText(st.title)) + "</strong>" +
                    '<span class="text-secondary" style="font-size:11px;">' + esc(st.id) + " • ~" + st.estimatedMinutes + " phút" + (isOcean && st.depthRange ? " • " + esc(st.depthRange) : "") + " • " + statusLbl + "</span>" +
                  "</div>" +
                "</div>" +
                '<div class="studio-route-item__btns">' +
                  '<button type="button" class="btn btn--secondary btn--sm" data-s4-move="' + i + '" data-dir="-1"' + (i === 0 ? " disabled" : "") + ">Lên</button>" +
                  '<button type="button" class="btn btn--secondary btn--sm" data-s4-move="' + i + '" data-dir="1"' + (i === order.length - 1 ? " disabled" : "") + ">Xuống</button>" +
                "</div>" +
              "</div>"
            );
          }).join("")
        : '<div class="alert alert--success"><p class="alert__title">Bạn đã hoàn thành toàn bộ các trạm mục tiêu!</p></div>';

      return (
        '<div class="studio-step-body">' +
          '<p class="text-secondary" style="font-size:var(--fs-xs);">Bạn có thể đổi vị trí các nhánh học song song bằng nút Lên / Xuống. Hệ thống tự động bảo vệ các điều kiện tiên quyết cần học trước.</p>' +
          alertHtml +
          '<div class="studio-route-list">' + listHtml + "</div>" +
        "</div>"
      );
    }

    function render() {
      var stations = getAllStations();
      var built = getBuiltRoute();
      var order = getResolvedOrder(built);

      var stepContentHtml = "";
      if (currentStep === 1) stepContentHtml = renderStep1(built, stations);
      else if (currentStep === 2) stepContentHtml = renderStep2(built, stations);
      else if (currentStep === 3) stepContentHtml = renderStep3(order);
      else stepContentHtml = renderStep4(order, stations);

      modal.innerHTML =
        '<div class="exemption-modal__head">' +
          '<div class="stack" style="gap:4px;">' +
            '<span class="badge badge--info">THIẾT KẾ LỘ TRÌNH CÁ NHÂN</span>' +
            '<h2 style="font-size:var(--fs-lg);">' + (isOcean ? "Thiết lập hành trình riêng của bạn" : "Thiết lập lộ trình học cá nhân") + "</h2>" +
            '<p class="text-secondary" style="font-size:var(--fs-xs);">4 bước ngắn gọn: Chọn mục tiêu, xác nhận kiến thức có sẵn, chia lịch học và tùy chỉnh thứ tự.</p>' +
          "</div>" +
          '<button type="button" class="btn btn--secondary btn--sm" data-modal-close>Đóng</button>' +
        "</div>" +
        renderStepper() +
        stepContentHtml +
        '<div class="studio-footer">' +
          '<div class="row" style="gap:8px;">' +
            (currentStep > 1 ? '<button type="button" class="btn btn--secondary btn--sm" data-studio-prev="1">Quay lại</button>' : '<button type="button" class="btn btn--secondary btn--sm" data-modal-close>Hủy</button>') +
          "</div>" +
          '<div class="row" style="gap:8px;">' +
            (currentStep < 4
              ? '<button type="button" class="btn btn--primary btn--sm" data-studio-next="1">Tiếp tục</button>'
              : '<button type="button" class="btn btn--primary btn--sm" data-studio-save="1">Lưu lộ trình cá nhân</button>') +
          "</div>" +
        "</div>";

      modal.querySelectorAll("[data-modal-close]").forEach(function (btn) {
        btn.addEventListener("click", closeStudentModals);
      });
      modal.querySelectorAll("[data-studio-step]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          currentStep = Number(btn.getAttribute("data-studio-step")) || 1;
          step2ExamActive = false;
          render();
        });
      });
      var prevStepBtn = modal.querySelector("[data-studio-prev]");
      if (prevStepBtn) {
        prevStepBtn.addEventListener("click", function () {
          currentStep = Math.max(1, currentStep - 1);
          step2ExamActive = false;
          render();
        });
      }
      var nextStepBtn = modal.querySelector("[data-studio-next]");
      if (nextStepBtn) {
        nextStepBtn.addEventListener("click", function () {
          currentStep = Math.min(4, currentStep + 1);
          step2ExamActive = false;
          render();
        });
      }

      // Step 1 bindings
      modal.querySelectorAll("[data-studio-preset]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var pr = recommended[Number(btn.getAttribute("data-studio-preset"))];
          if (!pr) return;
          selectedTargets = pr.stationTargets.slice();
          goalTitle = pr.title;
          customOrder = null;
          reorderAlert = null;
          knownStationIds = [];
          render();
        });
      });
      modal.querySelectorAll("[data-studio-station]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var sid = btn.getAttribute("data-studio-station");
          var idx = selectedTargets.indexOf(sid);
          if (idx === -1) selectedTargets.push(sid);
          else if (selectedTargets.length > 1) selectedTargets.splice(idx, 1);
          goalTitle = "Lộ trình tùy chỉnh (" + selectedTargets.length + " trạm mục tiêu)";
          customOrder = null;
          reorderAlert = null;
          render();
        });
      });

      // Step 2 bindings
      modal.querySelectorAll("[data-s2-known]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var sid = btn.getAttribute("data-s2-known");
          var idx = knownStationIds.indexOf(sid);
          if (idx === -1) knownStationIds.push(sid);
          else knownStationIds.splice(idx, 1);
          render();
        });
      });
      var s2Start = modal.querySelector("[data-s2-start]");
      if (s2Start) {
        s2Start.addEventListener("click", function () {
          step2ExamData = buildDynamicStep2Exam(knownStationIds);
          step2Answers = {};
          step2ExamActive = true;
          render();
        });
      }
      modal.querySelectorAll("[data-s2-q]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          step2Answers[btn.getAttribute("data-s2-q")] = btn.getAttribute("data-s2-opt");
          render();
        });
      });
      var s2Cancel = modal.querySelector("[data-s2-cancel]");
      if (s2Cancel) {
        s2Cancel.addEventListener("click", function () {
          step2ExamActive = false;
          render();
        });
      }
      var s2Submit = modal.querySelector("[data-s2-submit]");
      if (s2Submit) {
        s2Submit.addEventListener("click", function () {
          var evalTarget = selectedTargets[0] || knownStationIds[0];
          // Chọn trạm đích phụ thuộc vào các phần nền đã tích để evaluateExemption miễn trừ đúng chuỗi nền
          var allSt = getAllStations();
          var depMatch = allSt.find(function (st) {
            return (st.prereqs || []).some(function (p) { return knownStationIds.indexOf(p) !== -1; });
          });
          if (depMatch) evalTarget = depMatch.id;

          var res = (D && typeof D.evaluateExemption === "function")
            ? D.evaluateExemption(evalTarget, step2Answers, step2ExamData)
            : { passed: false, score: 0, total: step2ExamData.questions.length, message: "" };

          if (res.passed && D && typeof D.markStationExempted === "function") {
            knownStationIds.forEach(function (sid) {
              D.markStationExempted(sid, { score: res.score, total: res.total, percent: res.percent });
            });
            knownStationIds = [];
            customOrder = null;
          }
          step2Result = res;
          step2ExamActive = false;
          render();
        });
      }

      // Step 3 bindings
      modal.querySelectorAll("[data-s3-mins]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          minutesPerSession = Number(btn.getAttribute("data-s3-mins")) || 45;
          render();
        });
      });
      modal.querySelectorAll("[data-s3-sess]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          sessionsPerWeek = Number(btn.getAttribute("data-s3-sess")) || 3;
          render();
        });
      });

      // Step 4 bindings
      modal.querySelectorAll("[data-s4-move]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var fromIdx = Number(btn.getAttribute("data-s4-move"));
          var dir = Number(btn.getAttribute("data-dir"));
          var toIdx = fromIdx + dir;
          if (toIdx < 0 || toIdx >= order.length) return;
          if (D && typeof D.reorderStationRoute === "function") {
            var res = D.reorderStationRoute(order, fromIdx, toIdx, undefined, undefined, sDagCfg);
            if (res.ok) {
              customOrder = res.order;
              reorderAlert = null;
            } else {
              reorderAlert = res;
            }
          } else {
            var copy = order.slice();
            var t = copy[fromIdx]; copy[fromIdx] = copy[toIdx]; copy[toIdx] = t;
            customOrder = copy;
          }
          render();
        });
      });
      var s4Unlock = modal.querySelector("[data-s4-unlock]");
      if (s4Unlock) {
        s4Unlock.addEventListener("click", function () {
          var targetSid = s4Unlock.getAttribute("data-s4-unlock");
          openLockedChapterModal(targetSid, curriculum, onSaved, {
            startInExam: true,
            onPassReturn: function () {
              openRouteBuilderModal(curriculum, onSaved, {
                initialStep: 4,
                selectedTargets: selectedTargets,
                customOrder: null,
                minutesPerSession: minutesPerSession,
                sessionsPerWeek: sessionsPerWeek,
                focusMode: focusMode,
                goalTitle: goalTitle
              });
            }
          });
        });
      }

      // Save route
      var saveBtn = modal.querySelector("[data-studio-save]");
      if (saveBtn) {
        saveBtn.addEventListener("click", function () {
          if (D && typeof D.saveStationRoute === "function") {
            var saveRes = D.saveStationRoute(selectedTargets, order, {
              minutesPerSession: minutesPerSession,
              sessionsPerWeek: sessionsPerWeek,
              focusMode: focusMode
            }, sDagCfg);
            if (saveRes && saveRes.saved) {
              saveRouteGoalLabel(goalTitle);
              if (window.THPStore) {
                window.THPStore.toast(
                  "Đã lưu lộ trình cá nhân",
                  goalTitle + " (" + saveRes.stationRoute.order.length + " trạm • " + minutesPerSession + "p/buổi).",
                  "success"
                );
              }
            }
          }
          closeStudentModals();
          if (typeof onSaved === "function") onSaved();
        });
      }
    }

    render();
  }

  /* ---------- Udacity Classroom Shared Drawer (Lesson / Practice / Quiz) ---------- */
  function createClassroomDrawerController(options) {
    var opts = options || {};
    var drawer = document.getElementById("cr-drawer");
    var toggleBtn = document.getElementById("cr-drawer-toggle");
    var headEl = document.getElementById("cr-drawer-head");
    var accEl = document.getElementById("cr-curriculum-accordion");
    var openChapters = {};
    var boundToggle = false;

    function isMobileViewport() {
      return window.matchMedia && window.matchMedia("(max-width: 960px)").matches;
    }

    function bindToggleOnce() {
      if (boundToggle || !toggleBtn || !drawer) return;
      boundToggle = true;

      if (isMobileViewport()) {
        toggleBtn.setAttribute("aria-expanded", "false");
      } else {
        toggleBtn.setAttribute("aria-expanded", "true");
      }

      toggleBtn.addEventListener("click", function () {
        if (isMobileViewport()) {
          var willOpen = !document.body.classList.contains("cr-drawer-open");
          document.body.classList.toggle("cr-drawer-open", willOpen);
          toggleBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
        } else {
          var willCollapse = !document.body.classList.contains("cr-drawer-collapsed");
          document.body.classList.toggle("cr-drawer-collapsed", willCollapse);
          toggleBtn.setAttribute("aria-expanded", willCollapse ? "false" : "true");
        }
      });

      document.addEventListener("click", function (e) {
        if (!document.body.classList.contains("cr-drawer-open")) return;
        if (e.target.closest("#cr-drawer") || e.target.closest("#cr-drawer-toggle")) return;
        document.body.classList.remove("cr-drawer-open");
        toggleBtn.setAttribute("aria-expanded", "false");
      });
    }

    function svgCheck(done) {
      if (window.THPIcons && typeof window.THPIcons.svg === "function") {
        return window.THPIcons.svg(done ? "check-circle" : "circle", {
          size: 18,
          strokeWidth: 1.5,
          className: done ? "cr-lesson-icon cr-lesson-icon--done" : "cr-lesson-icon"
        });
      }
      if (done) {
        return (
          '<svg class="cr-lesson-icon cr-lesson-icon--done" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<circle cx="12" cy="12" r="9"/><path d="M8.2 12.2l2.6 2.6 5-5.2"/>' +
          "</svg>"
        );
      }
      return (
        '<svg class="cr-lesson-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">' +
          '<circle cx="12" cy="12" r="9"/>' +
        "</svg>"
      );
    }

    function svgChevron() {
      if (window.THPIcons && typeof window.THPIcons.svg === "function") {
        return window.THPIcons.svg("chevron-down", { size: 16, strokeWidth: 1.5, className: "cr-acc-chev" });
      }
      return (
        '<svg class="cr-acc-chev" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M6 9l6 6 6-6"/>' +
        "</svg>"
      );
    }

    function render(curriculum, activeState) {
      bindToggleOnce();
      if (!drawer || !accEl || !curriculum) return;

      var S = window.THPStore;
      var mode = getMode();
      var isOcean = mode === "ocean";
      var chapters = (curriculum.chapters && curriculum.chapters.length) ? curriculum.chapters : (S ? S.load("chapters") : []);
      var lessons = (curriculum.lessons && curriculum.lessons.length) ? curriculum.lessons : (S ? S.load("lessons") : []);
      var doneIds = S ? (S.load("completedLessons") || []) : [];
      var m = computeStudentMetrics(curriculum);

      var activeChapterId = (activeState && activeState.chapterId) || "ch1";
      var activeLessonId = (activeState && activeState.lessonId) || "";
      var activePage = (activeState && activeState.page) || "lesson"; // lesson | practice | quiz

      var stationRoute = getActiveStationRouteSafe();
      var routeLessonSet = {};
      var routeChapterSet = {};
      var focusActive = !!(stationRoute && stationRoute.focusMode && stationRoute.order && stationRoute.order.length);
      if (stationRoute && stationRoute.order.length) {
        var routeEntries = getRouteOrderedLessons(curriculum);
        routeEntries.forEach(function (entry) {
          routeLessonSet[entry.lesson.id] = true;
          routeChapterSet[entry.lesson.chapterId] = true;
        });
      }

      if (openChapters[activeChapterId] === undefined) {
        openChapters[activeChapterId] = true;
      }

      if (headEl) {
        var totalLessonCount = (curriculum && Array.isArray(curriculum.lessons) && curriculum.lessons.length)
          ? curriculum.lessons.length
          : (m.totalLessons || 38);
        var drawerDoneCount = m.doneCount;
        var drawerPct = totalLessonCount ? Math.min(100, Math.round((drawerDoneCount / totalLessonCount) * 100)) : 0;
        var routeNoteHtml = stationRoute
          ? '<p class="text-secondary" style="font-size:11px; margin-top:4px;">Lộ trình cá nhân: ' + stationRoute.order.length + " trạm" + (focusActive ? " • Tập trung" : "") + "</p>"
          : "";
        headEl.innerHTML =
          '<p class="cr-drawer__eyebrow">' + (isOcean ? "HÀNH TRÌNH BIỂN SÂU • CSE122" : "TIN HỌC ĐẠI CƯƠNG • CSE122") + "</p>" +
          '<h2 class="cr-drawer__course">' + (isOcean ? "Khám phá 5 tầng đại dương" : "Lộ trình 5 chương học") + "</h2>" +
          '<div class="cr-drawer__prog">' +
            '<div class="cr-drawer__prog-track"><span class="cr-drawer__prog-fill" id="cr-drawer-prog-fill" style="width:' + drawerPct + '%;"></span></div>' +
            '<span class="mono cr-drawer__prog-meta" id="cr-drawer-prog-label">' + drawerDoneCount + "/" + totalLessonCount + " bài (" + drawerPct + "%)</span>" +
          "</div>" +
          routeNoteHtml;
      }

      accEl.innerHTML = chapters.map(function (ch, idx) {
        var chId = ch.id || ("ch" + (idx + 1));
        var num = idx + 1;
        var st = getChapterStatusSafe(chId);
        var isAccessible = isChapterAccessibleInContext(chId, curriculum, activeChapterId);
        var chLessons = lessons.filter(function (l) { return l.chapterId === chId; });
        var chDone = chLessons.filter(function (l) { return doneIds.indexOf(l.id) !== -1; }).length;
        var isOpen = isAccessible && !!openChapters[chId];
        var ocean = OCEAN_META[chId] || OCEAN_META.ch1;
        var chInRoute = !!routeChapterSet[chId];
        var chDimmed = focusActive && !chInRoute;

        var metaRight = isAccessible
          ? (chDone + "/" + chLessons.length + (chInRoute ? " • Trong lộ trình" : ""))
          : "Chưa mở";

        var lessonsHtml = "";
        if (st.unlocked && isOpen) {
          function renderDrawerLessonLink(l, lIdx) {
            var isDone = doneIds.indexOf(l.id) !== -1;
            var isCurrent = activePage === "lesson" && l.id === activeLessonId;
            var isInRoute = !!routeLessonSet[l.id];
            var lDimmed = focusActive && !isInRoute;
            var lNum = String(l.order || (lIdx + 1)).padStart(2, "0");
            var href = opts.onSelectLesson ? ("#lesson-" + encodeURIComponent(l.id)) : ("student-lesson-view.html?lesson=" + encodeURIComponent(l.id));
            var checkTip = isDone ? "Đã hoàn thành bài học" : "Đọc bài và thực hành ngay ở khung bên cạnh";
            var styleAttr = lDimmed ? ' style="opacity:0.45;"' : (isInRoute && !isCurrent ? ' style="border-left:2px solid var(--c-teal-hover);"' : "");
            var advTag = l.level === "advanced" ? ' <span class="cr-adv-tag">Nâng cao</span>' : "";
            return (
              '<a class="cr-acc-lesson' + (isCurrent ? " is-current" : "") + (isDone ? " is-done" : "") + '" href="' + href + '" data-cr-lesson="' + esc(l.id) + '"' + styleAttr + (isCurrent ? ' aria-current="page"' : "") + ">" +
                '<span class="cr-acc-lesson__num">' + esc(lNum) + "</span>" +
                '<span class="cr-acc-lesson__title">' + esc(l.title) + advTag + "</span>" +
                '<span class="cr-acc-lesson__check" title="' + esc(checkTip) + '">' + svgCheck(isDone) + "</span>" +
              "</a>"
            );
          }

          var innerLessonsMarkup = "";
          if (chId === "ch1") {
            var ch1Groups = [
              { key: "word", label: "Microsoft Word", cls: "is-word" },
              { key: "excel", label: "Microsoft Excel", cls: "is-excel" },
              { key: "powerpoint", label: "Microsoft PowerPoint", cls: "is-ppt" },
              { key: "ai", label: "AI Văn phòng", cls: "is-ai" }
            ];
            innerLessonsMarkup = ch1Groups.map(function (grp) {
              var grpLessons = chLessons.filter(function (l) {
                var sg = l.skillGroup || (
                  /^ch1-0[1-4]|^ch1-09/.test(l.id) ? "word" :
                  /^ch1-0[5-7]|^ch1-1[01]/.test(l.id) ? "excel" :
                  (l.id === "ch1-08" || l.id === "ch1-13") ? "powerpoint" : "ai"
                );
                return sg === grp.key;
              });
              if (!grpLessons.length) return "";
              var grpDone = grpLessons.filter(function (l) { return doneIds.indexOf(l.id) !== -1; }).length;
              return (
                '<div class="cr-skill-group">' +
                  '<div class="cr-skill-group__head ' + grp.cls + '">' +
                    '<span class="cr-skill-group__name">' + esc(grp.label) + "</span>" +
                    '<span class="cr-skill-group__count">' + grpDone + "/" + grpLessons.length + "</span>" +
                  "</div>" +
                  grpLessons.map(renderDrawerLessonLink).join("") +
                "</div>"
              );
            }).join("");
          } else {
            innerLessonsMarkup = chLessons.map(renderDrawerLessonLink).join("");
          }

          lessonsHtml =
            '<div class="cr-acc-panel">' +
              innerLessonsMarkup +
              '<div class="cr-acc-extras">' +
                '<a class="cr-acc-extra' + (activePage === "practice" && activeChapterId === chId ? " is-current" : "") + '" href="student-practice-detail.html?chapter=' + encodeURIComponent(chId) + '">Thực hành chương ' + num + "</a>" +
                '<a class="cr-acc-extra' + (activePage === "quiz" && activeChapterId === chId ? " is-current" : "") + '" href="student-quiz.html?quiz=quiz-' + encodeURIComponent(chId) + '">' + (isOcean ? "Thử thách tầng " + num : "Kiểm tra chương " + num) + "</a>" +
              "</div>" +
            "</div>";
        }

        return (
          '<section class="cr-acc-item' + (isOpen ? " is-open" : "") + (isAccessible ? "" : " is-locked") + '"' + (chDimmed ? ' style="opacity:0.48;"' : "") + ">" +
            '<button type="button" class="cr-acc-trigger" data-cr-ch="' + esc(chId) + '" aria-expanded="' + (isOpen ? "true" : "false") + '">' +
              '<span class="cr-acc-num">' + num + "</span>" +
              '<span class="cr-acc-copy">' +
                '<span class="cr-acc-title">' + esc(cleanChapterTitle(ch.shortTitle || ch.title)) + "</span>" +
                '<span class="cr-acc-sub">' + esc(isOcean ? (ocean.range + " • " + metaRight) : metaRight) + "</span>" +
              "</span>" +
              svgChevron() +
            "</button>" +
            lessonsHtml +
          "</section>"
        );
      }).join("");

      accEl.querySelectorAll("[data-cr-ch]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var cid = btn.getAttribute("data-cr-ch");
          var canOpen = isChapterAccessibleInContext(cid, curriculum, activeChapterId);
          if (!canOpen) {
            openLockedChapterModal(cid, curriculum, function () {
              openChapters[cid] = true;
              render(curriculum, activeState);
              if (typeof opts.onUnlock === "function") opts.onUnlock(cid);
            });
            return;
          }
          openChapters[cid] = !openChapters[cid];
          render(curriculum, activeState);
        });
      });

      if (typeof opts.onSelectLesson === "function") {
        accEl.querySelectorAll("[data-cr-lesson]").forEach(function (link) {
          link.addEventListener("click", function (e) {
            e.preventDefault();
            var lid = link.getAttribute("data-cr-lesson");
            if (isMobileViewport()) {
              document.body.classList.remove("cr-drawer-open");
              if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
            }
            opts.onSelectLesson(lid);
          });
        });
      }
    }

    return { render: render };
  }

  /* ---------- 1. Tổng quan sinh viên (student-dashboard.html) ---------- */
  function initStudentDashboard() {
    var S = window.THPStore;
    var currentCurriculum = null;
    var oceanViewMode = "map"; // "map" | "cards" (chỉ áp dụng ở chế độ ocean)
    var oceanMapCtrl = null;

    function initJoinClassCard() {
      var form = document.getElementById("sdash-join-class-form");
      var input = document.getElementById("sdash-join-class-input");
      var badge = document.getElementById("sdash-current-class-badge");
      var meta = document.getElementById("sdash-current-class-meta");
      var fb = document.getElementById("sdash-join-class-feedback");
      var hints = document.getElementById("sdash-join-class-hints");
      if (!form || !input) return;

      function refreshClassUi() {
        var stu = currentStudent() || { id: "sv-01", name: "Nguyễn Minh An", unit: "CSE122.01" };
        var classes = S.load("classes") || [];
        var curUnit = String(stu.unit || "CSE122.01").trim();
        var curCls = classes.find(function (c) {
          return c && String(c.code || "").trim().toUpperCase() === curUnit.toUpperCase();
        });
        if (badge) badge.textContent = curUnit;
        if (meta) {
          meta.textContent = curCls
            ? ("Đang học " + curCls.code + " • " + (curCls.schedule || "") + " • " + (curCls.room || "") + " (Mã lớp: " + S.getClassJoinCode(curCls) + ")")
            : ("Đang học lớp " + curUnit + " • Nhập mã lớp do giảng viên cấp để tham gia hoặc chuyển lớp.");
        }
        var accMeta = document.querySelector(".account-menu__meta");
        if (accMeta && /Sinh viên/i.test(accMeta.textContent || "")) {
          accMeta.textContent = "Sinh viên • " + curUnit;
        }
        if (hints) {
          var activeList = classes.filter(function (c) { return c && c.status !== "archived"; });
          hints.innerHTML =
            '<span>Mã lớp đang mở:</span>' +
            activeList.map(function (c) {
              var jc = S.getClassJoinCode(c);
              var isCur = String(c.code || "").toUpperCase() === curUnit.toUpperCase();
              return '<button type="button" class="badge ' + (isCur ? "badge-success" : "badge-neutral") + ' mono" data-fill-jcode="' + esc(jc) + '" style="cursor:pointer;border:0;" title="' + esc(c.code + " • " + (c.schedule || "")) + '">' + esc(jc) + " (" + esc(c.code) + ")</button>";
            }).join("");
        }
      }

      if (hints) {
        hints.addEventListener("click", function (e) {
          var btn = e.target.closest("[data-fill-jcode]");
          if (!btn) return;
          input.value = btn.getAttribute("data-fill-jcode") || "";
          input.focus();
        });
      }

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var stu = currentStudent() || { id: "sv-01", name: "Nguyễn Minh An", unit: "CSE122.01" };
        var res = S.joinClassByCode ? S.joinClassByCode(stu, input.value) : { ok: false, message: "Chức năng chưa sẵn sàng." };
        if (fb) {
          fb.hidden = false;
          fb.style.color = res.ok ? "#10b981" : "#ef4444";
          fb.textContent = (res.ok ? "✓ " : "⚠ ") + res.message;
        }
        if (res.ok) {
          input.value = "";
          refreshClassUi();
          S.toast("Tham gia lớp thành công", res.message, "success");
        } else {
          S.toast("Không thể vào lớp", res.message, res.reason === "already_in" ? "info" : "warning");
        }
      });

      refreshClassUi();
    }
    initJoinClassCard();

    function updateMetricsAndContinue(curriculum) {
      var m = computeStudentMetrics(curriculum);
      syncTopbarProgress(curriculum);

      var allLessonsLink = document.getElementById("sdash-all-lessons-link") || document.querySelector(".sdash-sec-link");
      if (allLessonsLink) {
        allLessonsLink.textContent = "Tất cả bài giảng (" + m.totalLessons + ")";
      }

      var fill = document.getElementById("sdash-continue-fill");
      var pctEl = document.getElementById("sdash-continue-pct");
      if (fill) fill.style.width = m.pct + "%";
      if (pctEl) pctEl.textContent = m.pct + "%";

      if (curriculum && Array.isArray(curriculum.lessons) && curriculum.lessons.length) {
        var nextLesson = getNextPrioritizedLesson(curriculum, m.doneIds);

        if (nextLesson) {
          var cTitle = document.querySelector(".sdash-continue__title");
          var cMeta = document.querySelector(".sdash-continue__meta");
          var cThumb = document.querySelector(".sdash-thumb");
          var cBtn = document.querySelector(".sdash-resume-btn");
          var chObj = (curriculum.chapters || []).find(function (c) { return c.id === nextLesson.chapterId; });
          var isOcean = getMode() === "ocean";
          var ocean = OCEAN_META[nextLesson.chapterId] || OCEAN_META.ch1;
          var hasRoute = !!getActiveStationRouteSafe();

          if (cTitle) cTitle.textContent = nextLesson.title;
          if (cThumb) cThumb.textContent = (nextLesson.chapterId || "ch1").toUpperCase();
          if (cMeta) {
            var routeTag = hasRoute ? " • THEO LỘ TRÌNH CÁ NHÂN" : "";
            cMeta.textContent = isOcean
              ? (ocean.tier.toUpperCase() + (nextLesson.depth ? " • " + nextLesson.depth.toUpperCase() : "") + " • " + (nextLesson.readingTime || "10 PHÚT").toUpperCase() + routeTag)
              : ((chObj ? chObj.title : nextLesson.chapterId).toUpperCase() + " • " + (nextLesson.readingTime || "10 PHÚT").toUpperCase() + routeTag);
          }
          if (cBtn) {
            cBtn.setAttribute("href", "student-lesson-view.html?lesson=" + encodeURIComponent(nextLesson.id));
            cBtn.textContent = "Tiếp tục học";
          }
        }
      }

      var mPct = document.getElementById("sdash-m-pct");
      var mGpa = document.getElementById("sdash-m-gpa");
      var mLessons = document.getElementById("sdash-m-lessons");
      var mDue = document.getElementById("sdash-m-due");
      var mPractices = document.getElementById("sdash-yp-practices");
      var ypFill = document.getElementById("sdash-yp-fill");
      var ypScope = document.getElementById("yp-scope-badge");
      var ypLabel = document.getElementById("yp-overall-label");
      var ypSub = document.getElementById("yp-overall-sub");
      var ypFourthLbl = document.getElementById("sdash-yp-fourth-lbl");
      var isOceanMode = getMode() === "ocean";

      var unlockedChCount = 1;
      if (window.THPDeepCS && typeof window.THPDeepCS.isChapterUnlocked === "function") {
        ["ch2", "ch3", "ch4", "ch5"].forEach(function (cid) {
          if (window.THPDeepCS.isChapterUnlocked(cid)) unlockedChCount++;
        });
      }

      if (mPct) mPct.textContent = m.pct + "%";
      if (ypFill) ypFill.style.width = m.pct + "%";
      if (mLessons) mLessons.textContent = m.doneCount + "/" + m.totalLessons;

      if (ypScope) {
        ypScope.textContent = isOceanMode
          ? ("TẦNG " + unlockedChCount + "/5")
          : ("CHƯƠNG " + unlockedChCount + "/5");
      }
      if (ypLabel) {
        ypLabel.textContent = isOceanMode ? "Tiến độ hải trình" : "Hoàn thành học phần";
      }
      if (ypSub) {
        ypSub.textContent = isOceanMode
          ? (m.doneCount + "/" + m.totalLessons + " bài · " + formatMeters(m.depthMeters) + " / 11.000m")
          : (m.doneCount + "/" + m.totalLessons + " bài giảng · " + unlockedChCount + "/5 chương đã mở");
      }

      if (mGpa) {
        if (isOceanMode) {
          mGpa.textContent = formatMeters(m.depthMeters);
          if (ypFourthLbl) ypFourthLbl.textContent = "Độ sâu hiện tại";
        } else {
          mGpa.textContent = m.avgGpa;
          if (ypFourthLbl) ypFourthLbl.textContent = "Điểm trung bình";
        }
      }

      if (S) {
        var curriculumPractices = (curriculum && Array.isArray(curriculum.practices) && curriculum.practices.length)
          ? curriculum.practices
          : S.load("practices");
        var openPractices = curriculumPractices.filter(function (p) { return p.status !== "archived"; });
        var submittedIds = {};
        m.mySubs.forEach(function (sub) {
          if (sub && sub.practiceId && sub.status !== "rejected") submittedIds[sub.practiceId] = true;
        });
        var submittedCount = Object.keys(submittedIds).length;
        var todoCount = openPractices.filter(function (p) {
          return !m.mySubs.some(function (sub) { return sub.practiceId === p.id && (sub.status === "graded" || sub.status === "waiting"); });
        }).length;
        if (mPractices) mPractices.textContent = submittedCount + "/" + openPractices.length;
        if (mDue) mDue.textContent = String(todoCount).padStart(2, "0");
      }

      renderTodoCarousel(curriculum, m);
    }

    function renderTodoCarousel(curriculum, metrics) {
      var track = document.getElementById("sdash-todo-track");
      var countBadge = document.getElementById("sdash-todo-count");
      if (!track || !S) return;

      var items = [];
      var mySubs = (metrics && metrics.mySubs) || [];
      var myPracticeIds = {};
      mySubs.forEach(function (sub) {
        if (sub && sub.practiceId) myPracticeIds[String(sub.practiceId).toUpperCase()] = true;
      });
      var hasOwnSubmission = mySubs.length > 0;
      var notifs = (S.load("notifications") || []).filter(function (n) {
        if (!n || n.read) return false;
        var text = String((n.title || "") + " " + (n.meta || ""));
        // Không hiển thị nhãn điểm mẫu cứng (vd: TH-W02 • 9.0/10) khi mySubs của tài khoản hiện tại không có bài đó
        var practiceMatch = text.match(/\bTH-[A-Z0-9-]+\b/i);
        if (practiceMatch && !myPracticeIds[practiceMatch[0].toUpperCase()]) {
          return false;
        }
        if ((n.id === "n-1" || n.id === "n-2") && !myPracticeIds["TH-W02"]) {
          return false;
        }
        if (String(n.href || "").indexOf("student-submission-result.html") !== -1 && !hasOwnSubmission) {
          return false;
        }
        return true;
      });
      notifs.slice(0, 3).forEach(function (n) {
        items.push({
          tag: "Thông báo mới",
          tagCls: "badge--info",
          title: n.title || "Cập nhật mới từ lớp CSE122",
          meta: n.meta || "Chưa đọc",
          href: n.href || "notifications.html",
          cta: "Xem ngay →"
        });
      });

      mySubs.filter(function (s) { return s.status === "rejected"; }).forEach(function (s) {
        items.push({
          tag: "Cần sửa lại",
          tagCls: "badge--error",
          title: s.practiceTitle || ("Bài thực hành " + s.practiceId),
          meta: (s.practiceId || "") + " · Giảng viên yêu cầu chỉnh sửa",
          href: "student-practice-do.html?id=" + encodeURIComponent(s.practiceId),
          cta: "Sửa bài →"
        });
      });

      var practices = (curriculum && Array.isArray(curriculum.practices) && curriculum.practices.length)
        ? curriculum.practices
        : (S.load("practices") || []);
      var donePracticeIds = {};
      mySubs.forEach(function (s) {
        if (s && s.practiceId && (s.status === "graded" || s.status === "waiting")) {
          donePracticeIds[s.practiceId] = true;
        }
      });
      practices.filter(function (p) {
        return p && p.status !== "archived" && !donePracticeIds[p.id];
      }).slice(0, 6).forEach(function (p) {
        items.push({
          tag: "Bài tập cần làm",
          tagCls: "badge--warning",
          title: stripEmoji(p.title || p.id),
          meta: p.id + (p.due ? (" · Hạn " + p.due) : ""),
          href: "student-practice-do.html?id=" + encodeURIComponent(p.id),
          cta: "Làm bài →"
        });
      });

      if (!S.hasPassedChapter1()) {
        items.push({
          tag: "Kiểm tra chương",
          tagCls: "badge--teal",
          title: "Kiểm tra cuối Chương 1: Tin học văn phòng",
          meta: "Đạt ≥ 70% để mở khóa chương tiếp theo",
          href: "student-quiz.html?quiz=quiz-ch1",
          cta: "Vào làm bài →"
        });
      }

      if (countBadge) {
        countBadge.textContent = items.length + " mục";
      }

      if (!items.length) {
        track.innerHTML =
          '<div class="yp-todo-empty">' +
            '<span class="badge badge--success">Hoàn thành tốt</span>' +
            '<p class="yp-todo-item__meta">Bạn đã xử lý xong tất cả thông báo và bài tập mở hiện tại.</p>' +
          "</div>";
        return;
      }

      track.innerHTML = items.map(function (it) {
        return (
          '<a class="yp-todo-item" href="' + esc(it.href) + '">' +
            '<div class="yp-todo-item__top">' +
              '<span class="badge ' + it.tagCls + '">' + esc(it.tag) + "</span>" +
              '<span class="yp-todo-item__cta">' + esc(it.cta) + "</span>" +
            "</div>" +
            '<p class="yp-todo-item__title">' + esc(it.title) + "</p>" +
            '<p class="yp-todo-item__meta">' + esc(it.meta) + "</p>" +
          "</a>"
        );
      }).join("");
    }

    function renderCustomRouteBanner(curriculum) {
      var banner = document.getElementById("custom-route-banner");
      if (!banner) return;
      var D = window.THPDeepCS;
      var sr = getActiveStationRouteSafe();
      if (!sr || !sr.order || !sr.order.length) {
        banner.hidden = true;
        banner.innerHTML = "";
        return;
      }

      var stations = getStationsListSafe(curriculum);
      var stMap = {};
      stations.forEach(function (st) { stMap[st.id] = st; });
      var doneStations = sr.order.filter(function (sid) {
        var st = stMap[sid];
        return st && (st.status === "completed" || st.status === "exempted");
      }).length;
      var remainingOrder = sr.order.filter(function (sid) {
        var st = stMap[sid];
        return !st || (st.status !== "completed" && st.status !== "exempted");
      });

      var sDagCfg = curriculum && curriculum.deepCs && curriculum.deepCs.stationDag ? curriculum.deepCs.stationDag : undefined;
      var sched = (D && typeof D.buildStudySchedule === "function")
        ? D.buildStudySchedule(remainingOrder.length ? remainingOrder : sr.order, sr.minutesPerSession || 45, sr.sessionsPerWeek || 3, { stationDagConfig: sDagCfg })
        : null;

      var nextSessionText = "";
      if (sched && sched.sessions && sched.sessions.length) {
        var firstSess = sched.sessions[0];
        var sessTitles = (firstSess.items || []).map(function (it) { return cleanLearnerText(it.title); }).join(", ");
        nextSessionText = "Buổi học hôm nay (~" + firstSess.totalMinutes + " phút): " + sessTitles + " • Dự kiến hoàn thành " + sched.estimatedCompletionLabel;
      } else {
        nextSessionText = "Bạn đã hoàn thành toàn bộ các trạm trong lộ trình này.";
      }

      var goalLabel = loadRouteGoalLabel();
      if (!goalLabel) {
        var recs = getRecommendedRoutesList(curriculum, getMode());
        var targetSig = (sr.targets || []).slice().sort().join(",");
        var matchRec = recs.find(function (r) { return r.stationTargets.slice().sort().join(",") === targetSig; });
        goalLabel = matchRec ? matchRec.title : ("Lộ trình cá nhân (" + sr.order.length + " trạm)");
      }

      var focusOn = !!sr.focusMode;
      banner.hidden = false;
      banner.innerHTML =
        '<article class="card stack" style="gap: var(--sp-3); border-color: var(--c-border-sky);">' +
          '<div class="d-flex justify-content-between align-items-start flex-wrap" style="gap:var(--sp-3);">' +
            '<div class="stack" style="gap:4px; flex:1 1 260px; min-width:min(260px, 100%);">' +
              '<div class="d-flex align-items-center flex-wrap" style="gap:8px;">' +
                '<span class="badge badge--teal">LỘ TRÌNH CÁ NHÂN ĐANG ÁP DỤNG</span>' +
                '<span class="mono text-secondary" style="font-size:var(--fs-xs);">Tiến độ: ' + doneStations + "/" + sr.order.length + " trạm</span>" +
              "</div>" +
              '<h3 style="font-size:var(--fs-base);">' + esc(goalLabel) + "</h3>" +
              '<p class="text-secondary" style="font-size:var(--fs-xs); line-height:1.5;">' + esc(nextSessionText) + "</p>" +
            "</div>" +
            '<div class="d-flex flex-wrap" style="gap:var(--sp-2);">' +
              '<button type="button" class="btn btn--sm ' + (focusOn ? "btn--primary" : "btn--secondary") + '" data-crb-focus="1" aria-pressed="' + (focusOn ? "true" : "false") + '">' +
                (focusOn ? "Chế độ tập trung: Bật" : "Bật chế độ tập trung") +
              "</button>" +
              '<button type="button" class="btn btn--secondary btn--sm" data-crb-edit="1">Chỉnh sửa</button>' +
              '<button type="button" class="btn btn--secondary btn--sm" data-crb-clear="1">Xóa lộ trình</button>' +
            "</div>" +
          "</div>" +
        "</article>";

      var focusBtn = banner.querySelector("[data-crb-focus]");
      if (focusBtn) {
        focusBtn.addEventListener("click", function () {
          var nextFocus = !focusOn;
          if (D && typeof D.setStationFocusMode === "function") {
            D.setStationFocusMode(nextFocus);
            if (oceanMapCtrl && typeof oceanMapCtrl.setFocusMode === "function") {
              oceanMapCtrl.setFocusMode(nextFocus);
            }
          }
          if (S) {
            S.toast(
              nextFocus ? "Đã bật chế độ tập trung" : "Đã tắt chế độ tập trung",
              nextFocus
                ? "Chỉ làm nổi bật các trạm thuộc lộ trình cá nhân của bạn."
                : "Hiển thị đầy đủ toàn bộ các trạm trên bản đồ.",
              "info"
            );
          }
          renderDashboardViews(currentCurriculum);
        });
      }
      var editBtn = banner.querySelector("[data-crb-edit]");
      if (editBtn) {
        editBtn.addEventListener("click", function () {
          openRouteBuilderModal(currentCurriculum, refreshAll);
        });
      }
      var clearBtn = banner.querySelector("[data-crb-clear]");
      if (clearBtn) {
        clearBtn.addEventListener("click", function () {
          if (D && typeof D.clearStationRoute === "function") {
            D.clearStationRoute();
          }
          saveRouteGoalLabel("");
          if (S) S.toast("Đã xóa lộ trình cá nhân", "Hiển thị lại toàn bộ chương trình học chuẩn.", "info");
          renderDashboardViews(currentCurriculum);
        });
      }
    }

    function renderHazeBanner(curriculum) {
      var banner = document.getElementById("sdash-haze-banner");
      if (!banner) return;
      var D = window.THPDeepCS;
      var hazeItems = (D && typeof D.getHazeLessons === "function") ? D.getHazeLessons() : [];
      if (!hazeItems.length) {
        banner.hidden = true;
        banner.innerHTML = "";
        return;
      }

      var isOcean = getMode() === "ocean";
      var firstTitle = cleanLearnerText(hazeItems[0].lessonTitle || hazeItems[0].lessonId);
      banner.hidden = false;
      banner.innerHTML =
        '<article class="card d-flex flex-row justify-content-between align-items-center flex-wrap p-3" style="gap:var(--sp-3); border-color: rgba(245, 158, 11, 0.45);">' +
          '<div class="stack" style="gap:3px; min-width:0; flex:1;">' +
            '<span class="badge badge--warning">' + (isOcean ? "SƯƠNG MÙ PHÙ SA • ĐẾN HẠN ÔN TẬP" : "KIẾN THỨC CẦN CỦNG CỐ") + "</span>" +
            '<p style="font-size:var(--fs-sm); font-weight:600; margin-top:2px;">Có ' + hazeItems.length + " bài học đã giảm độ ghi nhớ (ưu tiên: " + esc(firstTitle) + ")</p>" +
            '<p class="text-secondary" style="font-size:var(--fs-xs);">Trả lời nhanh 1 câu tình huống thực tế để làm mới trí nhớ ngay tại đây.</p>' +
          "</div>" +
          '<button type="button" class="btn btn--primary btn--sm" data-dash-quick-recall="1">Ôn nhanh 60 giây</button>' +
        "</article>";

      var btn = banner.querySelector("[data-dash-quick-recall]");
      if (btn) {
        btn.addEventListener("click", function () {
          openQuickRecallModal({ source: "dashboard-haze", items: hazeItems }, curriculum, function () {
            renderDashboardViews(currentCurriculum);
          });
        });
      }
    }

    function renderChapterCards(curriculum) {
      var grid = document.getElementById("chapter-cards-grid");
      var titleHeading = document.getElementById("chapters-grid-title");
      var isOcean = getMode() === "ocean";

      if (titleHeading) {
        titleHeading.textContent = isOcean ? "Hành trình 5 tầng biển sâu" : "Lộ trình 5 chương học";
      }

      if (!grid) return;

      var chapters = (curriculum && Array.isArray(curriculum.chapters) && curriculum.chapters.length)
        ? curriculum.chapters
        : S.load("chapters");
      var lessons = (curriculum && Array.isArray(curriculum.lessons)) ? curriculum.lessons : [];
      var doneIds = S.load("completedLessons") || [];

      var sr = getActiveStationRouteSafe();
      var focusActive = !!(sr && sr.focusMode && sr.order && sr.order.length);
      var routeChapterSet = {};
      if (sr && sr.order.length) {
        getStationsListSafe(curriculum).forEach(function (st) {
          if (sr.order.indexOf(st.id) !== -1) routeChapterSet[st.chapterId] = true;
        });
      }

      grid.className = "udacity-grid";
      grid.innerHTML = chapters.map(function (ch, idx) {
        var chId = ch.id || ("ch" + (idx + 1));
        var num = idx + 1;
        var st = getChapterStatusSafe(chId);
        var ocean = OCEAN_META[chId] || OCEAN_META.ch1;
        var chLessons = lessons.filter(function (l) { return l.chapterId === chId; });
        var chDone = chLessons.filter(function (l) { return doneIds.indexOf(l.id) !== -1; }).length;
        var chTotal = chLessons.length || ch.lessonCount || 6;
        var practiceCount = ch.practiceCount || (idx === 0 ? 7 : 3);
        var inRoute = !!routeChapterSet[chId];
        var dimmedByFocus = focusActive && !inRoute;

        var coverCls = isOcean ? ("udacity-card__cover--ocean-" + num) : ("udacity-card__cover--std-" + num);
        var badgeText = isOcean ? ocean.badge : ("CHƯƠNG 0" + num);
        var titleText = cleanChapterTitle(ch.shortTitle || ch.title);
        var descText = cleanLearnerText(
          isOcean
            ? (ch.pedagogicalBridge || ch.pedagogicalGoal || CHAPTER_FALLBACK_DESC[chId] || "")
            : (ch.pedagogicalGoal || CHAPTER_FALLBACK_DESC[chId] || "")
        );

        var statusLabel = st.status === "completed"
          ? "Đã hoàn thành"
          : st.status === "exempted"
            ? "Miễn trừ"
            : st.unlocked
              ? ("Đang học • " + chDone + "/" + chTotal + " bài")
              : "Chưa mở";
        if (inRoute) statusLabel += " • Trong lộ trình";

        var dotCls = st.status === "completed"
          ? "udacity-card__dot--done"
          : st.status === "exempted"
            ? "udacity-card__dot--exempt"
            : st.unlocked
              ? "udacity-card__dot--active"
              : "udacity-card__dot--muted";

        var footAction = st.unlocked ? "Vào học" : "Mở khóa 3 phút";
        var chIconMap = { ch1: "file-text", ch2: "cpu", ch3: "globe", ch4: "shield-check", ch5: "git-branch" };
        var coverIconName = st.unlocked ? (chIconMap[chId] || "book-open") : "lock";
        var coverIconHtml = (window.THPIcons && typeof window.THPIcons.svg === "function")
          ? '<span class="udacity-card__icon" aria-hidden="true">' + window.THPIcons.svg(coverIconName, { size: 20, strokeWidth: 1.5, className: "thp-icon--cover" }) + "</span>"
          : "";

        var previewTopics = chLessons.slice(0, 3).map(function (l) {
          var isLessonDone = doneIds.indexOf(l.id) !== -1;
          return '<li class="' + (isLessonDone ? "is-done" : "") + '">' + esc(cleanChapterTitle(l.shortTitle || l.title || "")) + "</li>";
        }).join("");
        var topicsHtml = previewTopics
          ? '<ul class="udacity-card__topics" aria-label="Bài học tiêu biểu">' + previewTopics + "</ul>"
          : "";

        return (
          '<article class="udacity-card' + (st.unlocked ? "" : " udacity-card--locked") + '"' + (dimmedByFocus ? ' style="opacity:0.42; filter:saturate(0.45);"' : "") + ' tabindex="0" role="button" data-chapter-card="' + esc(chId) + '">' +
            '<div class="udacity-card__cover ' + coverCls + '">' +
              '<span class="udacity-card__badge">' + esc(badgeText) + "</span>" +
              coverIconHtml +
            "</div>" +
            '<div class="udacity-card__body">' +
              '<h3 class="udacity-card__title">' + esc(titleText) + "</h3>" +
              '<p class="udacity-card__desc">' + esc(descText) + "</p>" +
              topicsHtml +
              '<p class="udacity-card__status">' +
                '<span class="udacity-card__dot ' + dotCls + '" aria-hidden="true"></span>' +
                "<span>" + esc(statusLabel) + "</span>" +
              "</p>" +
            "</div>" +
            '<div class="udacity-card__foot">' +
              "<span>" + chTotal + " bài • " + practiceCount + " thực hành</span>" +
              '<span class="udacity-card__action">' + esc(footAction) + "</span>" +
            "</div>" +
          "</article>"
        );
      }).join("");

      grid.querySelectorAll("[data-chapter-card]").forEach(function (card) {
        function handleActivate() {
          var cid = card.getAttribute("data-chapter-card");
          var st = getChapterStatusSafe(cid);
          if (st.unlocked) {
            window.location.href = "student-lesson-view.html?chapter=" + encodeURIComponent(cid);
          } else {
            openLockedChapterModal(cid, currentCurriculum, refreshAll);
          }
        }
        card.addEventListener("click", handleActivate);
        card.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleActivate();
          }
        });
      });
    }

    function renderOceanMapOrCards(curriculum) {
      var mapHost = document.getElementById("ocean-map-host");
      var grid = document.getElementById("chapter-cards-grid");
      var toggleBtn = document.getElementById("toggle-ocean-view-btn");
      var isOcean = getMode() === "ocean";

      // Standard mode: LUÔN giữ lưới thẻ 3 cột Udacity gọn gàng, ẩn hoàn toàn Ocean Map
      if (!isOcean) {
        if (oceanMapCtrl && typeof oceanMapCtrl.unmount === "function") {
          oceanMapCtrl.unmount();
          oceanMapCtrl = null;
        }
        if (mapHost) mapHost.hidden = true;
        if (grid) grid.hidden = false;
        if (toggleBtn) toggleBtn.hidden = true;
        renderChapterCards(curriculum);
        return;
      }

      // Ocean mode: mặc định hiển thị Hải đồ 2D (THPOceanMap), cho phép chuyển sang thẻ
      var canMountMap = !!(mapHost && window.THPOceanMap && typeof window.THPOceanMap.mount === "function");
      if (oceanViewMode === "map" && canMountMap) {
        mapHost.hidden = false;
        if (grid) grid.hidden = true;
        if (toggleBtn) toggleBtn.hidden = true;

        var sr = getActiveStationRouteSafe();
        var mapOpts = {
          curriculum: curriculum,
          mode: "ocean",
          focusMode: !!(sr && sr.focusMode),
          onOpenLesson: function (lessonId) {
            window.location.href = "student-lesson-view.html?lesson=" + encodeURIComponent(lessonId);
          },
          onOpenStation: function (station) {
            window.location.href = resolveTargetHref(station.id, currentCurriculum);
          },
          onUnlockTarget: function (stationId) {
            openLockedChapterModal(stationId, currentCurriculum, refreshAll);
          },
          onQuickReview: function (payload) {
            openQuickRecallModal(payload, currentCurriculum, function () {
              renderDashboardViews(currentCurriculum);
            });
          },
          onAddToRoute: function (stationId, station) {
            var D = window.THPDeepCS;
            if (D && typeof D.saveStationRoute === "function") {
              var existing = D.getStationRoute();
              var targets = (existing && Array.isArray(existing.targets)) ? existing.targets.slice() : [];
              if (targets.indexOf(stationId) === -1) targets.push(stationId);
              D.saveStationRoute(targets);
              if (S) S.toast("Đã thêm vào lộ trình", cleanLearnerText(station ? station.title : stationId) + " đã được thêm vào lộ trình cá nhân.", "success");
              renderDashboardViews(currentCurriculum);
            }
          },
          onToggleViewMode: function (nextView) {
            oceanViewMode = nextView === "cards" ? "cards" : "map";
            renderOceanMapOrCards(currentCurriculum);
          }
        };

        if (oceanMapCtrl && typeof oceanMapCtrl.refresh === "function") {
          oceanMapCtrl.refresh(mapOpts);
        } else {
          oceanMapCtrl = window.THPOceanMap.mount(mapHost, mapOpts);
        }
      } else {
        if (oceanMapCtrl && typeof oceanMapCtrl.unmount === "function") {
          oceanMapCtrl.unmount();
          oceanMapCtrl = null;
        }
        if (mapHost) mapHost.hidden = true;
        if (grid) grid.hidden = false;
        if (toggleBtn) {
          toggleBtn.hidden = !canMountMap;
          toggleBtn.textContent = "Xem hải đồ 2D";
        }
        renderChapterCards(curriculum);
      }
    }

    function renderDashboardViews(curriculum) {
      if (!curriculum) return;
      updateMetricsAndContinue(curriculum);
      renderCustomRouteBanner(curriculum);
      renderHazeBanner(curriculum);
      renderOceanMapOrCards(curriculum);
    }

    var toggleOceanBtn = document.getElementById("toggle-ocean-view-btn");
    if (toggleOceanBtn) {
      toggleOceanBtn.addEventListener("click", function () {
        oceanViewMode = "map";
        if (currentCurriculum) renderOceanMapOrCards(currentCurriculum);
      });
    }

    var routeBtn = document.getElementById("open-route-builder-btn");
    if (routeBtn) {
      routeBtn.addEventListener("click", function () {
        openRouteBuilderModal(currentCurriculum, refreshAll);
      });
    }

    function refreshAll() {
      loadStudentCurriculum(getMode()).then(function (curriculum) {
        currentCurriculum = curriculum;
        renderDashboardViews(curriculum);
      });
    }

    refreshAll();
    window.addEventListener("thp:modechange", function () {
      oceanViewMode = "map";
      refreshAll();
    });
    window.addEventListener("thp:deepcschange", function () {
      if (currentCurriculum) {
        updateMetricsAndContinue(currentCurriculum);
        renderCustomRouteBanner(currentCurriculum);
        renderHazeBanner(currentCurriculum);
        if (getMode() !== "ocean" || oceanViewMode === "cards") {
          renderChapterCards(currentCurriculum);
        }
      }
    });
  }

  function buildSocraticSteps(rawHint, lessonTitle) {
    if (Array.isArray(rawHint) && rawHint.length) {
      var arrParts = rawHint
        .map(function (item) { return cleanLearnerText(typeof item === "string" ? item : (item && (item.text || item.hint)) || ""); })
        .filter(Boolean);
      if (arrParts.length) {
        return [
          { title: "Gợi ý 1 • Quan sát điểm khởi đầu", text: arrParts[0] },
          { title: "Gợi ý 2 • Khoanh vùng thao tác", text: arrParts[1] || "Tách thao tác thành từng bước nhỏ rồi thử thay đổi 1 thông số duy nhất để quan sát kết quả." },
          { title: "Gợi ý 3 • Tự kiểm chứng kết quả", text: arrParts[2] || "Đối chiếu kết quả với tình huống mở đầu và kiểm tra xem có trường hợp ngoại lệ nào bị sót không." }
        ];
      }
    }
    var clean = cleanLearnerText(rawHint || "");
    var parts = clean
      .split(/[;.\n]+/)
      .map(function (s) { return s.trim(); })
      .filter(function (s) { return s.length >= 12; });

    var step1 = parts[0]
      ? (parts[0] + (/[?.!]$/.test(parts[0]) ? "" : "."))
      : ("Bước đầu: đọc kỹ dữ liệu đầu vào và xác định công cụ chính trong bài “" + cleanLearnerText(lessonTitle) + "”.");
    var step2 = parts[1]
      ? (parts[1] + (/[?.!]$/.test(parts[1]) ? "" : "."))
      : "Tách thao tác thành từng bước nhỏ rồi thử thay đổi 1 thông số duy nhất để quan sát kết quả thay đổi ra sao.";
    var step3 = parts[2]
      ? (parts[2] + (/[?.!]$/.test(parts[2]) ? "" : "."))
      : "Đối chiếu lại kết quả bạn vừa làm với tình huống mở đầu và kiểm tra xem có trường hợp ngoại lệ nào bị sót không.";

    return [
      { title: "Gợi ý 1 • Quan sát điểm khởi đầu", text: step1 },
      { title: "Gợi ý 2 • Khoanh vùng thao tác", text: step2 },
      { title: "Gợi ý 3 • Tự kiểm chứng kết quả", text: step3 }
    ];
  }

  /* ---------- Helper lấy dữ liệu kiểm tra nhanh & điểm dễ hiểu nhầm ---------- */
  function resolveLessonCheckData(lesson, mode) {
    var isOcean = mode === "ocean";
    var raw = lesson && lesson.deepCs ? lesson.deepCs : null;
    if (raw && raw[mode] && typeof raw[mode] === "object") {
      raw = Object.assign({}, raw, raw[mode]);
    }
    var rawBeats = (raw && raw.beats) ? (raw.beats[mode] || raw.beats) : null;
    var rawBp = (raw && raw.metaphorBreakpoint) ? (raw.metaphorBreakpoint[mode] || raw.metaphorBreakpoint) : null;
    var rawRecall = (raw && raw.spacedRecall) ? raw.spacedRecall : null;

    var chId = lesson.chapterId || "ch1";
    var ocean = OCEAN_META[chId] || OCEAN_META.ch1;
    var remember = cleanLearnerText((lesson.rememberNote && lesson.rememberNote.text) || lesson.note || "Thực hành cẩn thận và kiểm chứng kết quả ở mỗi bước.");

    var defaultPredictPrompt = "Trước khi chuyển sang bài tiếp theo, đâu là nguyên tắc cốt lõi của “" + lesson.title + "”?";
    var defaultPredictOptions = {
      A: "Bỏ qua cấu trúc chuẩn ban đầu và chỉnh sửa thủ công từng phần rời rạc",
      B: remember.length > 110 ? (remember.slice(0, 108) + "…") : remember,
      C: "Chỉ sao chép kết quả mẫu mà không kiểm tra dữ liệu đầu vào",
      D: "Bỏ qua bước kiểm thử và sử dụng ngay kết quả đầu tiên"
    };

    var touchRaw = pickModeText(rawBeats && rawBeats.touch, mode) || lesson.summary || ("Tình huống thực tế mở đầu cho bài “" + lesson.title + "”.");
    var rawSocratic = rawBeats && rawBeats.doHintSocratic;
    var doHintInput = Array.isArray(rawSocratic)
      ? rawSocratic
      : (rawSocratic && typeof rawSocratic === "object" && Array.isArray(rawSocratic[mode])
          ? rawSocratic[mode]
          : (pickModeText(rawSocratic, mode) || remember));
    var doHintText = Array.isArray(doHintInput) ? doHintInput.join(" ") : doHintInput;
    var transferRaw = pickModeText(rawRecall && rawRecall.transferPrompt, mode) || ("Áp dụng lại nguyên lý của “" + lesson.title + "” vào một tình huống mới mà không nhìn lại ghi chú.");

    return {
      schulteLevel: (raw && raw.schulteLevel) ? String(raw.schulteLevel) : "",
      touch: cleanLearnerText(touchRaw),
      predictPrompt: cleanLearnerText(pickModeText(rawBeats && rawBeats.predictPrompt, mode) || defaultPredictPrompt),
      predictOptions: (rawBeats && rawBeats.predictOptions && Object.keys(rawBeats.predictOptions).length)
        ? rawBeats.predictOptions
        : defaultPredictOptions,
      predictCorrect: (rawBeats && rawBeats.predictCorrect) || "B",
      predictExplain: cleanLearnerText(pickModeText(rawBeats && rawBeats.predictExplain, mode) || remember),
      doHintSocratic: cleanLearnerText(doHintText),
      socraticSteps: buildSocraticSteps(doHintInput, lesson.title),
      anchorSummary: cleanLearnerText(pickModeText(rawBeats && rawBeats.anchorSummary, mode) || remember),
      surfaceMetaphor: cleanLearnerText(pickModeText(rawBp && rawBp.surfaceMetaphor, mode) || (isOcean
        ? ("Hình dung ban đầu ở " + ocean.tier + ": tiếp cận “" + lesson.title + "” qua cách quan sát trực quan bên ngoài.")
        : ("Cách hiểu phổ biến cho “" + lesson.title + "”: dựa vào thao tác bề mặt quen thuộc hằng ngày."))),
      breakpointScenario: cleanLearnerText(pickModeText(rawBp && rawBp.breakpointScenario, mode) || "Khi dữ liệu lớn hơn hoặc gặp ngoại lệ, thao tác theo thói quen bề mặt sẽ dẫn tới sai lệch nếu không nắm cơ chế hoạt động."),
      realMechanism: cleanLearnerText(pickModeText(rawBp && rawBp.notionalMachine, mode) || remember).replace(/^cơ chế hoạt động thật[^:]*:\s*/i, ""),
      transferPrompt: cleanLearnerText(transferRaw)
    };
  }

  /* ---------- 2. Phòng học Bài giảng (student-lesson-view.html) ---------- */
  function initStudentLessonView() {
    var stage = document.querySelector(".page-default .lesson-stage") || document.querySelector(".lesson-stage") || document.querySelector(".page-default .cr-stage");
    if (!stage) return;

    var S = window.THPStore;
    var curriculum = null;
    var allChapters = [];
    var allLessons = [];
    var currentLessonId = null;

    var predictPick = null;
    var predictConf = null;
    var predictResult = null;
    var lastMismatchId = null;
    var reflectionText = "";
    var reflectionSaved = false;
    var socraticStepCount = 0;
    var bpOpened = false;

    var params = new URLSearchParams(window.location.search);
    var reqLessonId = params.get("lesson");
    var reqChapterId = params.get("chapter");

    var beatStripEl = document.getElementById("lesson-beat-strip");
    var touchCardEl = document.getElementById("lesson-touch-card");
    var overviewCardEl = document.getElementById("lesson-overview-card");
    var socraticDrawerEl = document.getElementById("lesson-socratic-drawer");
    var anchorCardEl = document.getElementById("lesson-anchor-card");
    var studioEl = document.getElementById("lesson-studio");
    var sandboxDockEl = document.getElementById("lesson-sandbox-dock");
    var sandboxHostEl = document.getElementById("lesson-sandbox-host");
    var widgetsDockEl = document.getElementById("lesson-widgets-dock");
    var dockLabCountEl = document.getElementById("dock-lab-count");
    var studioBadgeEl = document.getElementById("studio-practice-badge");
    var breadcrumb = stage.querySelector(".lesson-breadcrumb");
    var titleEl = stage.querySelector(".page-title");
    var badgeEl = stage.querySelector(".lesson-title-row .badge");
    var videoBox = stage.querySelector(".video-player");
    var videoCaption = stage.querySelector(".video-player__caption");
    var videoTime = stage.querySelector(".video-player__time");
    var readingCard = document.getElementById("lesson-reading-card") || stage.querySelector(".reading-card");
    var readReqEl = document.getElementById("lesson-read-req");
    var noteTitle = stage.querySelector(".alert--info .alert__title");
    var noteText = stage.querySelector(".alert--info .alert__text");
    var labMount = document.getElementById("lesson-interactive-lab");
    var inlineCheckMount = document.getElementById("lesson-inline-check");
    var prevBtn = document.getElementById("cr-prev-btn");
    var nextBtn = document.getElementById("cr-next-btn");
    var footerMeta = document.getElementById("cr-footer-meta");

    var activeActionState = { stepsVisited: 1, stepsTotal: 1, sandboxDone: 0, sandboxTotal: 0 };

    /* Điều khiển bố cục Split-View (Song song / Chỉ đọc / Thực hành rộng) & 2 Tab Mobile/Dock */
    var STUDIO_LAYOUT_KEY = "thp-studio-layout-v1";
    function setStudioLayout(layout) {
      if (!studioEl) return;
      var next = (layout === "reader" || layout === "practice") ? layout : "split";
      studioEl.setAttribute("data-studio-layout", next);
      try { localStorage.setItem(STUDIO_LAYOUT_KEY, next); } catch (e) {}
      studioEl.querySelectorAll("[data-studio-view]").forEach(function (b) {
        b.classList.toggle("is-active", b.getAttribute("data-studio-view") === next);
      });
    }
    var subbarLeftToggle = document.getElementById("cr-subbar-left-toggle");
    var subbarTitleEl = document.getElementById("cr-subbar-title");
    var centerScrollEl = document.querySelector(".cr-center__scroll");
    var sandboxToggleBtn = document.getElementById("lesson-sandbox-toggle");
    var sandboxCloseBtn = document.getElementById("lesson-sandbox-close");
    var noteNewBtn = document.getElementById("cr-note-new-btn");
    var railNotesBadge = document.getElementById("cr-rail-notes-badge");
    var resourcesHostEl = document.getElementById("lesson-resources-host");
    var dockHeadingEl = document.getElementById("lesson-dock-heading");
    var dockFullPracticeLink = document.getElementById("lesson-dock-full-practice");
    var simInlineEl = document.getElementById("lesson-sim-inline");
    var currentLessonObj = null;
    var sandboxMountedLessonId = null;
    var activeRightTool = "sandbox"; // "sandbox" | "notes" | "resources"

    function syncLeftToggleAria() {
      var collapsed = document.body.classList.contains("cr-drawer-collapsed");
      if (subbarLeftToggle) {
        subbarLeftToggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
        subbarLeftToggle.classList.toggle("is-open", !collapsed);
      }
    }

    if (subbarLeftToggle) {
      syncLeftToggleAria();
      subbarLeftToggle.addEventListener("click", function () {
        var topToggle = document.getElementById("cr-drawer-toggle");
        if (topToggle) {
          topToggle.click();
        } else {
          document.body.classList.toggle("cr-drawer-collapsed");
        }
        syncLeftToggleAria();
        window.dispatchEvent(new Event("resize"));
      });
    }
    var topLogoToggle = document.getElementById("cr-drawer-toggle");
    if (topLogoToggle) {
      topLogoToggle.addEventListener("click", function () {
        setTimeout(function () {
          syncLeftToggleAria();
          window.dispatchEvent(new Event("resize"));
        }, 20);
      });
    }

    function mountActiveLessonSandboxIfNeeded() {
      if (!currentLessonObj || !sandboxHostEl) return;
      if (sandboxMountedLessonId === currentLessonObj.id) return;
      sandboxMountedLessonId = currentLessonObj.id;
      if (window.THPPracticeSandboxes && typeof window.THPPracticeSandboxes.mount === "function") {
        window.THPPracticeSandboxes.mount(sandboxHostEl, currentLessonObj, {
          onProgress: function (done, total) {
            activeActionState.sandboxDone = done;
            activeActionState.sandboxTotal = total;
            if (studioBadgeEl) {
              studioBadgeEl.textContent = total > 0 ? (done + "/" + total) : "Đang mở";
            }
            renderReadReqBar(currentLessonObj);
            evaluateReadingCompletion(currentLessonObj);
          }
        });
      }
    }

    function getSandboxHeadingForLesson(lesson) {
      if (!lesson) return "Sandbox Thực hành";
      var sg = String(lesson.skillGroup || "").toLowerCase();
      if (sg === "excel") return "Sandbox Excel";
      if (sg === "word") return "Sandbox Word";
      if (sg === "powerpoint") return "Sandbox PowerPoint";
      if (sg === "ai") return "Sandbox AI Văn phòng";
      return "Sandbox Thực hành";
    }

    function syncRightPaneUi(isOpen) {
      if (!studioEl) return;
      studioEl.setAttribute("data-right-tool", activeRightTool);
      if (sandboxToggleBtn) {
        sandboxToggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        sandboxToggleBtn.classList.toggle("is-open", isOpen);
      }
      studioEl.querySelectorAll("[data-rail-tool]").forEach(function (btn) {
        var match = isOpen && btn.getAttribute("data-rail-tool") === activeRightTool;
        btn.classList.toggle("is-active", match);
        btn.setAttribute("aria-pressed", match ? "true" : "false");
      });
      studioEl.querySelectorAll("[data-right-panel]").forEach(function (panel) {
        panel.hidden = panel.getAttribute("data-right-panel") !== activeRightTool;
      });
      if (dockHeadingEl) {
        if (activeRightTool === "notes") dockHeadingEl.textContent = "Ghi chú bài học";
        else if (activeRightTool === "resources") dockHeadingEl.textContent = "Tệp mẫu & Tài nguyên";
        else dockHeadingEl.textContent = getSandboxHeadingForLesson(currentLessonObj);
      }
      if (noteNewBtn) {
        noteNewBtn.hidden = activeRightTool !== "notes";
      }
      if (dockFullPracticeLink) {
        var hasPrac = !!(currentLessonObj && currentLessonObj.practiceId);
        dockFullPracticeLink.hidden = !(activeRightTool === "sandbox" && hasPrac);
      }
    }

    function openRightPane(toolName) {
      if (!studioEl || !currentLessonObj) return;
      var lidLower = String(currentLessonObj.id || "").toLowerCase().trim();
      var isPure = !currentLessonObj.practiceId && (lidLower === "ch2-01" || lidLower === "ch3-01" || lidLower === "ch4-01");
      var requested = toolName || activeRightTool || "sandbox";
      if (isPure && requested === "sandbox") requested = "notes";
      activeRightTool = requested;

      setStudioLayout("split");
      syncRightPaneUi(true);
      if (activeRightTool === "sandbox") {
        mountActiveLessonSandboxIfNeeded();
      } else if (activeRightTool === "notes" && window.THPCh1Notes && typeof window.THPCh1Notes.renderPane === "function") {
        window.THPCh1Notes.renderPane();
      }
      window.dispatchEvent(new Event("resize"));
    }

    function closeRightPane() {
      if (!studioEl) return;
      setStudioLayout("reader");
      syncRightPaneUi(false);
      window.dispatchEvent(new Event("resize"));
    }

    function openLessonSandbox() {
      openRightPane("sandbox");
    }

    function closeLessonSandbox() {
      closeRightPane();
    }

    function setMobileStudioTab(tab) {
      if (tab === "practice") openRightPane("sandbox");
      else closeRightPane();
    }
    function setDockTab() {}
    function focusPracticeDock() {
      openRightPane("sandbox");
      if (sandboxDockEl && window.innerWidth <= 1024) {
        sandboxDockEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    if (sandboxToggleBtn) {
      sandboxToggleBtn.addEventListener("click", function () {
        var isOpen = studioEl && studioEl.getAttribute("data-studio-layout") === "split";
        if (isOpen) closeRightPane();
        else openRightPane(activeRightTool);
      });
    }
    if (sandboxCloseBtn) {
      sandboxCloseBtn.addEventListener("click", function () {
        closeRightPane();
      });
    }
    if (noteNewBtn) {
      noteNewBtn.addEventListener("click", function () {
        if (window.THPCh1Notes && typeof window.THPCh1Notes.addNote === "function") {
          window.THPCh1Notes.addNote();
        }
      });
    }

    if (studioEl) {
      studioEl.addEventListener("click", function (e) {
        var railBtn = e.target.closest("[data-rail-tool]");
        if (railBtn) {
          var tool = railBtn.getAttribute("data-rail-tool");
          var isOpen = studioEl.getAttribute("data-studio-layout") === "split";
          if (isOpen && activeRightTool === tool) {
            closeRightPane();
          } else {
            openRightPane(tool);
          }
          return;
        }
        var tryBtn = e.target.closest("[data-open-sandbox-inline]");
        if (tryBtn) { openRightPane("sandbox"); }
      });
    }

    function renderLessonResources(lesson) {
      if (!resourcesHostEl || !lesson) return;
      var pid = String(lesson.practiceId || "").toUpperCase();
      var chId = lesson.chapterId || "ch1";
      var quizHref = "student-quiz.html?quiz=quiz-" + encodeURIComponent(chId);
      var pracHtml = pid
        ? '<div class="cr-res-box">' +
            '<h4>Phòng thực hành chấm điểm (' + esc(pid) + ")</h4>" +
            '<p>Hoàn thành bài thực hành đầy đủ có kiểm tra từng bước, xuất tệp thật và nộp bài lấy điểm.</p>' +
            '<div><a class="btn btn--primary btn--sm" href="student-practice-do.html?id=' + encodeURIComponent(pid) + '">Mở bài thực hành ' + esc(pid) + " →</a></div>" +
          "</div>"
        : "";
      var quizHtml =
        '<div class="cr-res-box">' +
          "<h4>Kiểm tra trắc nghiệm cuối chương</h4>" +
          "<p>Ôn tập và tự đánh giá mức độ nắm vững kiến thức của chương học hiện tại.</p>" +
          '<div><a class="btn btn--secondary btn--sm" href="' + quizHref + '">Mở bài kiểm tra chương →</a></div>' +
        "</div>";

      resourcesHostEl.innerHTML =
        pracHtml +
        '<div class="cr-res-box" data-res-samples-slot>' +
          "<h4>Tệp dữ liệu mẫu đính kèm</h4>" +
          "<p>Đang kiểm tra tệp mẫu của bài học...</p>" +
        "</div>" +
        quizHtml;

      var slot = resourcesHostEl.querySelector("[data-res-samples-slot]");
      if (!pid) {
        if (slot) slot.innerHTML = "<h4>Tệp dữ liệu mẫu</h4><p>Bài học lý thuyết này không yêu cầu tệp dữ liệu đính kèm.</p>";
        return;
      }
      loadSamplesManifest().then(function (manifest) {
        if (!slot || !currentLessonObj || currentLessonObj.id !== lesson.id) return;
        var items = (manifest && Array.isArray(manifest[pid])) ? manifest[pid] : [];
        if (!items.length) {
          slot.innerHTML = "<h4>Tệp dữ liệu mẫu</h4><p>Dữ liệu mẫu đã được tích hợp trực tiếp sẵn trong Sandbox.</p>";
          return;
        }
        slot.innerHTML =
          "<h4>Tệp dữ liệu mẫu (" + items.length + ")</h4>" +
          renderSampleLinksHtml(items);
      });
    }

    function syncPureTheorySandboxButtons(isPureTheory) {
      if (!isPureTheory) return;
      if (readingCard) {
        readingCard.querySelectorAll(".lesson-step-try, [data-focus-sandbox]").forEach(function (el) {
          el.hidden = true;
        });
      }
      if (overviewCardEl) {
        overviewCardEl.querySelectorAll("[data-focus-sandbox], .lesson-overview__cta").forEach(function (el) {
          el.hidden = true;
        });
      }
    }

    var playTimer = null;
    var isPlaying = false;
    var elapsedSec = 0;

    /* ---------- Theo dõi yêu cầu đọc bài (thời gian đọc + độ cuộn) ---------- */
    var READ_PROG_KEY = "thp_lesson_read_progress_v1";
    var readTimer = null;
    var readSaveCounter = 0;

    function loadReadProgressMap() {
      try {
        var raw = localStorage.getItem(READ_PROG_KEY);
        var parsed = raw ? JSON.parse(raw) : {};
        return (parsed && typeof parsed === "object") ? parsed : {};
      } catch (e) {
        return {};
      }
    }

    var readProgressMap = loadReadProgressMap();

    function saveReadProgressMap() {
      try {
        localStorage.setItem(READ_PROG_KEY, JSON.stringify(readProgressMap));
      } catch (e) {}
    }

    function getLessonReadingReq(lesson) {
      var rt = String((lesson && lesson.readingTime) || "10 phút");
      var mMatch = rt.match(/(\d+)/);
      var reqMin = mMatch ? Math.max(1, parseInt(mMatch[1], 10)) : 10;
      var st = String((lesson && lesson.scrollTarget) || "90%");
      var sMatch = st.match(/(\d+)/);
      var reqScrollPct = sMatch ? Math.min(100, Math.max(50, parseInt(sMatch[1], 10))) : 90;
      return {
        requiredMin: reqMin,
        requiredSec: reqMin * 60,
        requiredScrollPct: reqScrollPct
      };
    }

    function getLessonReadProg(lessonId) {
      if (!readProgressMap[lessonId]) {
        readProgressMap[lessonId] = { seconds: 0, maxScrollPct: 0 };
      }
      return readProgressMap[lessonId];
    }

    function formatMinSec(sec) {
      var s = Math.max(0, Math.floor(Number(sec) || 0));
      var mm = String(Math.floor(s / 60)).padStart(2, "0");
      var ss = String(s % 60).padStart(2, "0");
      return mm + ":" + ss;
    }

    function isLessonCompleted(lessonId) {
      var done = S.load("completedLessons") || [];
      return done.indexOf(lessonId) !== -1;
    }

    function meetsReadingReq(lesson) {
      if (!lesson) return false;
      var readDone = activeActionState.stepsTotal > 0 && activeActionState.stepsVisited >= Math.max(2, Math.ceil(activeActionState.stepsTotal * 0.6));
      var sandboxDone = activeActionState.sandboxDone >= 1;
      if (readDone && sandboxDone) return true;
      var req = getLessonReadingReq(lesson);
      var prog = getLessonReadProg(lesson.id);
      return prog.seconds >= Math.min(90, req.requiredSec) && prog.maxScrollPct >= req.requiredScrollPct;
    }

    function stopReadTracker() {
      if (readTimer) {
        clearInterval(readTimer);
        readTimer = null;
      }
      saveReadProgressMap();
    }

    function computeCurrentScrollPct() {
      var target = readingCard || stage;
      if (!target) return 0;
      var rect = target.getBoundingClientRect();
      var targetTop = rect.top + window.scrollY;
      var targetHeight = Math.max(1, target.offsetHeight);
      var viewportBottom = window.scrollY + window.innerHeight;
      var seen = viewportBottom - targetTop;
      return Math.max(0, Math.min(100, Math.round((seen / targetHeight) * 100)));
    }

    function renderReadReqBar(lesson) {
      if (!readReqEl || !lesson) return;
      var alreadyDone = isLessonCompleted(lesson.id);
      if (alreadyDone) {
        readReqEl.hidden = false;
        readReqEl.innerHTML = '<span class="badge badge--success">✓ Đã hoàn thành bài học</span>';
        return;
      }

      var stepPct = activeActionState.stepsTotal > 0
        ? Math.min(100, Math.round((activeActionState.stepsVisited / activeActionState.stepsTotal) * 100))
        : 0;
      var sbLabel = activeActionState.sandboxTotal > 0
        ? ("Sandbox: " + activeActionState.sandboxDone + "/" + activeActionState.sandboxTotal)
        : "Thực hành bên phải";

      readReqEl.hidden = false;
      readReqEl.innerHTML =
        '<div class="cr-action-prog" role="status">' +
          '<span class="cr-action-prog__pill' + (stepPct >= 60 ? " is-met" : "") + '">Đã xem ' + activeActionState.stepsVisited + "/" + activeActionState.stepsTotal + " phần</span>" +
          '<span class="cr-action-prog__pill' + (activeActionState.sandboxDone > 0 ? " is-met" : "") + '">' + esc(sbLabel) + "</span>" +
        "</div>";
    }

    function evaluateReadingCompletion(lesson) {
      if (!lesson || isLessonCompleted(lesson.id)) return false;
      if (!meetsReadingReq(lesson)) return false;

      markCompleted(lesson.id);
      saveReadProgressMap();
      if (window.THPDeepCS) {
        var checkData = resolveLessonCheckData(lesson, getMode());
        if (typeof window.THPDeepCS.markBeat === "function") {
          window.THPDeepCS.markBeat(lesson.id, "anchor", true, {
            chapterId: lesson.chapterId,
            lessonTitle: lesson.title,
            transferPrompt: checkData.transferPrompt
          });
        }
        if (typeof window.THPDeepCS.scheduleRecall === "function") {
          window.THPDeepCS.scheduleRecall(lesson.id, {
            chapterId: lesson.chapterId,
            lessonTitle: lesson.title,
            transferPrompt: checkData.transferPrompt
          });
        }
      }
      S.toast("Đã hoàn thành bài học", "Bạn đã đọc đủ yêu cầu của bài “" + lesson.title + "” và nhận dấu tích hoàn thành.", "success");
      renderReadReqBar(lesson);
      drawerCtrl.render(curriculum, { page: "lesson", chapterId: lesson.chapterId, lessonId: lesson.id });
      renderInlineCheck(lesson);
      renderChapterListState();
      return true;
    }

    function updateScrollProgressForCurrent() {
      var lesson = allLessons.find(function (l) { return l.id === currentLessonId; });
      if (!lesson) return;
      var prog = getLessonReadProg(lesson.id);
      var pct = computeCurrentScrollPct();
      if (pct > prog.maxScrollPct) {
        prog.maxScrollPct = pct;
        saveReadProgressMap();
        renderReadReqBar(lesson);
        evaluateReadingCompletion(lesson);
      }
    }

    function startReadTracker(lesson) {
      stopReadTracker();
      if (!lesson) return;
      renderReadReqBar(lesson);
      if (isLessonCompleted(lesson.id)) return;

      readSaveCounter = 0;
      setTimeout(updateScrollProgressForCurrent, 120);

      readTimer = setInterval(function () {
        if (document.hidden) return;
        if (currentLessonId !== lesson.id) return;
        if (isLessonCompleted(lesson.id)) {
          stopReadTracker();
          return;
        }
        var prog = getLessonReadProg(lesson.id);
        prog.seconds += 1;
        readSaveCounter += 1;
        if (readSaveCounter >= 5) {
          readSaveCounter = 0;
          saveReadProgressMap();
        }
        renderReadReqBar(lesson);
        evaluateReadingCompletion(lesson);
      }, 1000);
    }

    if (centerScrollEl) {
      centerScrollEl.addEventListener("scroll", updateScrollProgressForCurrent, { passive: true });
    }
    window.addEventListener("scroll", updateScrollProgressForCurrent, { passive: true });
    window.addEventListener("resize", updateScrollProgressForCurrent, { passive: true });
    window.addEventListener("beforeunload", saveReadProgressMap);
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) saveReadProgressMap();
    });

    function stopVideo() {
      if (playTimer) clearInterval(playTimer);
      playTimer = null;
      isPlaying = false;
      var playBtn = videoBox ? videoBox.querySelector(".video-player__play") : null;
      if (playBtn) {
        playBtn.innerHTML = (window.THPIcons && typeof window.THPIcons.svg === "function")
          ? window.THPIcons.svg("play", { size: 22, strokeWidth: 1.5, className: "thp-icon--video" })
          : '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 5.2l11 6.8-11 6.8V5.2z"/></svg>';
      }
    }

    var drawerCtrl = createClassroomDrawerController({
      onSelectLesson: function (lid) {
        renderLesson(lid, false);
        window.scrollTo({ top: 0, behavior: "smooth" });
      },
      onUnlock: function () {
        renderChapterListState();
      }
    });

    function markCompleted(lessonId) {
      var done = S.load("completedLessons") || [];
      if (done.indexOf(lessonId) === -1) {
        done.push(lessonId);
        S.save("completedLessons", done);
      }
      syncTopbarProgress(curriculum);
    }

    function completeLessonWithAnchor(lesson, silentToast) {
      if (!lesson) return;
      var data = resolveLessonCheckData(lesson, getMode());
      markCompleted(lesson.id);
      if (window.THPDeepCS) {
        if (typeof window.THPDeepCS.unlockBreakpoint === "function") {
          window.THPDeepCS.unlockBreakpoint(lesson.id, {
            chapterId: lesson.chapterId,
            lessonTitle: lesson.title,
            surfaceMetaphor: data.surfaceMetaphor,
            breakpointScenario: data.breakpointScenario,
            notionalMachine: data.realMechanism
          });
        }
        if (typeof window.THPDeepCS.markBeat === "function") {
          window.THPDeepCS.markBeat(lesson.id, "anchor", true, {
            chapterId: lesson.chapterId,
            lessonTitle: lesson.title,
            transferPrompt: data.transferPrompt
          });
        }
        if (typeof window.THPDeepCS.scheduleRecall === "function") {
          window.THPDeepCS.scheduleRecall(lesson.id, {
            chapterId: lesson.chapterId,
            lessonTitle: lesson.title,
            transferPrompt: data.transferPrompt
          });
        }
      }
      if (!silentToast && S) {
        S.toast("Đã hoàn thành bài học", "Bài “" + lesson.title + "” đã được lưu vào tiến độ và lịch ôn tập.", "success");
      }
      renderBeatStrip(lesson);
      renderReadReqBar(lesson);
      renderAnchorCard(lesson);
      renderInlineCheck(lesson);
      drawerCtrl.render(curriculum, { page: "lesson", chapterId: lesson.chapterId, lessonId: lesson.id });
      renderChapterListState();
    }

    function isCh1Lesson(lesson) {
      if (!lesson) return false;
      var ch = String(lesson.chapterId || "").toLowerCase();
      var lid = String(lesson.id || "").toLowerCase();
      return ch === "ch1" || lid.indexOf("ch1-") === 0;
    }

    function renderBeatStrip(lesson) {
      if (!beatStripEl || !lesson) return;
      var D = window.THPDeepCS;
      var beatsObj = (D && typeof D.getLessonBeats === "function")
        ? D.getLessonBeats(lesson.id)
        : { touch: true, predict: false, do: false, anchor: isLessonCompleted(lesson.id), completedCount: 1, pct: 50 };

      var items = [
        { key: "touch", num: 1, label: "1. Tình huống", target: "#lesson-touch-card" },
        { key: "anchor", num: 2, label: "2. Chốt ý chính", target: "#lesson-anchor-card" }
      ];
      var doneCount = items.filter(function (it) { return !!beatsObj[it.key]; }).length;
      var stripPct = Math.round((doneCount / items.length) * 100);
      var firstPending = items.find(function (it) { return !beatsObj[it.key]; });
      var activeKey = firstPending ? firstPending.key : "anchor";

      beatStripEl.innerHTML =
        '<div class="beat-strip__head">' +
          '<span class="beat-strip__title">Tiến trình bài học</span>' +
          '<span class="beat-strip__meta">' + doneCount + "/" + items.length + " bước • " + stripPct + "%</span>" +
        "</div>" +
        '<div class="beat-strip__track">' +
          items.map(function (it) {
            var isDone = !!beatsObj[it.key];
            var isAct = !isDone && activeKey === it.key;
            return (
              '<button type="button" class="beat-strip__step' + (isDone ? " is-done" : isAct ? " is-active" : "") + '" data-beat-jump="' + it.target + '">' +
                '<span class="beat-strip__num">' + it.num + "</span>" +
                '<span class="beat-strip__label">' + esc(it.label) + "</span>" +
              "</button>"
            );
          }).join("") +
        "</div>" +
        '<div class="beat-strip__bar"><span class="beat-strip__fill" style="width:' + stripPct + '%;"></span></div>';

      beatStripEl.querySelectorAll("[data-beat-jump]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var sel = btn.getAttribute("data-beat-jump");
          var targetEl = document.querySelector(sel);
          if (targetEl && typeof targetEl.scrollIntoView === "function") {
            targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      });
    }

    function renderTouchCard(lesson) {
      if (!touchCardEl || !lesson) return;
      var data = resolveLessonCheckData(lesson, getMode());
      if (!data.touch) {
        touchCardEl.hidden = true;
        return;
      }
      touchCardEl.hidden = false;
      var touchHtml = (window.THPLessonVisuals && typeof window.THPLessonVisuals.formatInlineCode === "function")
        ? window.THPLessonVisuals.formatInlineCode(data.touch)
        : esc(data.touch);
      touchCardEl.innerHTML =
        '<div class="d-flex justify-content-between align-items-center flex-wrap" style="gap:8px;">' +
          '<span class="badge badge--info">1. TÌNH HUỐNG MỞ ĐẦU</span>' +
          '<span class="text-muted" style="font-size:var(--fs-2xs);">Đọc nhanh tình huống trước khi vào nội dung chính</span>' +
        "</div>" +
        '<p style="font-size:var(--fs-sm); line-height:1.65; margin:0;">' + touchHtml + "</p>";

      if (window.THPDeepCS && typeof window.THPDeepCS.markBeat === "function") {
        window.THPDeepCS.markBeat(lesson.id, "touch", true, {
          chapterId: lesson.chapterId,
          lessonTitle: lesson.title
        });
      }
    }

    function renderSocraticDrawer(lesson) {
      if (!socraticDrawerEl) return;
      socraticDrawerEl.hidden = true;
      socraticDrawerEl.innerHTML = "";
    }

    function renderAnchorCard(lesson) {
      if (!anchorCardEl || !lesson) return;
      var data = resolveLessonCheckData(lesson, getMode());
      var isDone = isLessonCompleted(lesson.id);
      var readyNote = isDone
        ? "Đã hoàn thành bài học và thêm vào lịch ôn tập 1–3–7–21 ngày."
        : "Đọc kỹ phần Chốt ý chính và bấm hoàn thành khi đã nắm vững bài học.";

      anchorCardEl.className = "alert alert--info stack";
      anchorCardEl.style.gap = "var(--sp-3)";
      anchorCardEl.innerHTML =
        '<div class="stack" style="gap:4px;">' +
          '<p class="alert__title">Chốt ý chính</p>' +
          '<p class="alert__text">' + esc(data.anchorSummary) + "</p>" +
        "</div>" +
        '<div class="d-flex justify-content-between align-items-center flex-wrap" style="gap:var(--sp-3);">' +
          '<span class="text-secondary" style="font-size:var(--fs-xs);">' + esc(readyNote) + "</span>" +
          '<button type="button" class="btn btn--sm ' + (isDone ? "btn--secondary" : "btn--primary") + '" data-anchor-complete="1"' + (isDone ? " disabled" : "") + ">" +
            (isDone ? "Đã hoàn thành bài học" : "Chốt ý chính & Hoàn thành bài") +
          "</button>" +
        "</div>";

      var btn = anchorCardEl.querySelector("[data-anchor-complete]");
      if (btn) {
        btn.addEventListener("click", function () {
          completeLessonWithAnchor(lesson, false);
        });
      }
    }

    function openShallowReviewModal(shallowLesson, shallowStation) {
      if (!shallowLesson) return;
      var mode = getMode();
      var data = resolveLessonCheckData(shallowLesson, mode);
      var shell = createModalShell("Ôn nhanh kiến thức tầng nông hơn");
      var modal = shell.modal;
      modal.innerHTML =
        '<div class="exemption-modal__head">' +
          '<div class="stack" style="gap:4px;">' +
            '<span class="badge badge--info">NỔI LÊN TẦNG NÔNG HƠN' + (shallowStation ? (" • " + esc(shallowStation.id)) : "") + "</span>" +
            '<h2 style="font-size:var(--fs-lg);">' + esc(shallowLesson.title) + "</h2>" +
          "</div>" +
          '<button type="button" class="btn btn--secondary btn--sm" data-modal-close>Đóng</button>' +
        "</div>" +
        '<div class="card stack" style="gap:8px;">' +
          '<span class="mono text-muted">Ý CHÍNH CẦN NHỚ</span>' +
          '<p style="font-size:var(--fs-sm); line-height:1.6;">' + esc(data.anchorSummary) + "</p>" +
        "</div>" +
        '<div class="card stack" style="gap:8px;">' +
          '<span class="mono text-muted">BẢN CHẤT THẬT</span>' +
          '<p style="font-size:var(--fs-sm); line-height:1.6;">' + esc(data.realMechanism) + "</p>" +
        "</div>" +
        '<div class="row" style="justify-content:flex-end; gap:8px; flex-wrap:wrap;">' +
          '<button type="button" class="btn btn--secondary btn--sm" data-modal-close>Quay lại bài đang học</button>' +
          '<button type="button" class="btn btn--primary btn--sm" data-open-shallow-lesson="1">Chuyển hẳn sang bài này</button>' +
        "</div>";

      modal.querySelectorAll("[data-modal-close]").forEach(function (b) {
        b.addEventListener("click", closeStudentModals);
      });
      var openBtn = modal.querySelector("[data-open-shallow-lesson]");
      if (openBtn) {
        openBtn.addEventListener("click", function () {
          closeStudentModals();
          renderLesson(shallowLesson.id, false);
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      }
    }

    function renderDepthTicker(lesson) {
      var ticker = document.getElementById("deepcs-depth-ticker");
      if (!ticker || !lesson) return;
      var chId = lesson.chapterId || "ch1";
      var ocean = OCEAN_META[chId] || OCEAN_META.ch1;
      var chLessons = allLessons.filter(function (l) { return l.chapterId === chId; });
      var pos = Math.max(0, chLessons.findIndex(function (l) { return l.id === lesson.id; }));
      var depthVal = parseInt(String(lesson.depth || "").replace(/[^\d]/g, ""), 10);
      if (isNaN(depthVal)) {
        var ratio = chLessons.length > 1 ? (pos / (chLessons.length - 1)) : 0.5;
        depthVal = Math.round(ocean.depthMin + ratio * (ocean.depthMax - ocean.depthMin));
      }
      var pct = Math.min(100, Math.max(3, Math.round((depthVal / 11000) * 100)));
      var shortTier = String(ocean.tier || "Tầng 1").split("•")[0].trim();

      // Tìm bài nông hơn (tiền đề cùng vùng) & trạm/bài sâu hơn
      var stations = getStationsListSafe(curriculum);
      var currentStation = stations.find(function (st) {
        return Array.isArray(st.lessonIds) && st.lessonIds.indexOf(lesson.id) !== -1;
      }) || null;

      var shallowStation = null;
      var shallowLesson = null;
      if (currentStation && Array.isArray(currentStation.prereqs) && currentStation.prereqs.length) {
        shallowStation = stations.find(function (st) {
          return currentStation.prereqs.indexOf(st.id) !== -1 && st.region === currentStation.region;
        }) || stations.find(function (st) { return st.id === currentStation.prereqs[0]; }) || null;
        if (shallowStation && shallowStation.lessonIds && shallowStation.lessonIds.length) {
          var sidLid = shallowStation.lessonIds[shallowStation.lessonIds.length - 1];
          shallowLesson = allLessons.find(function (l) { return l.id === sidLid; }) || null;
        }
      }
      if (!shallowLesson && pos > 0) {
        shallowLesson = chLessons[pos - 1];
      }

      var deeperStation = null;
      var deeperLesson = null;
      if (currentStation) {
        deeperStation = stations.find(function (st) {
          return Array.isArray(st.prereqs) && st.prereqs.indexOf(currentStation.id) !== -1 && st.region === currentStation.region;
        }) || stations.find(function (st) {
          return Array.isArray(st.prereqs) && st.prereqs.indexOf(currentStation.id) !== -1;
        }) || null;
        if (deeperStation && deeperStation.lessonIds && deeperStation.lessonIds.length) {
          deeperLesson = allLessons.find(function (l) { return l.id === deeperStation.lessonIds[0]; }) || null;
        }
      }
      if (!deeperLesson && pos < chLessons.length - 1) {
        deeperLesson = chLessons[pos + 1];
      }

      ticker.className = "cr-drawer-depth cr-topbar-depth--interactive";
      ticker.title = ocean.tier + " (" + ocean.range + ") — Độ sâu: " + formatMeters(depthVal) + " / 11.000m";
      ticker.innerHTML =
        '<div class="cr-topbar-depth__gauge">' +
          '<div class="cr-topbar-depth__row">' +
            '<span class="cr-topbar-depth__tier">' + esc(shortTier) + "</span>" +
            '<span class="cr-topbar-depth__meter">' + formatMeters(depthVal) + " / 11.000m</span>" +
          "</div>" +
          '<div class="cr-topbar-depth__track"><span class="cr-topbar-depth__fill" style="width:' + pct + '%;"></span></div>' +
        "</div>" +
        '<div class="cr-topbar-depth__controls">' +
          '<button type="button" class="cr-depth-btn" data-depth-up="1"' + (!shallowLesson ? " disabled" : "") + '>Nổi lên tầng nông hơn</button>' +
          '<button type="button" class="cr-depth-btn" data-depth-down="1">Lặn sâu hơn</button>' +
        "</div>";

      var upBtn = ticker.querySelector("[data-depth-up]");
      if (upBtn && shallowLesson) {
        upBtn.addEventListener("click", function () {
          openShallowReviewModal(shallowLesson, shallowStation);
        });
      }
      var downBtn = ticker.querySelector("[data-depth-down]");
      if (downBtn) {
        downBtn.addEventListener("click", function () {
          if (deeperStation && !deeperStation.unlocked) {
            openLockedChapterModal(deeperStation.id, curriculum, function () {
              renderDepthTicker(lesson);
              drawerCtrl.render(curriculum, { page: "lesson", chapterId: lesson.chapterId, lessonId: lesson.id });
            });
            return;
          }
          if (deeperLesson) {
            renderLesson(deeperLesson.id, false);
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
          }
          window.location.href = "student-quiz.html?quiz=quiz-" + encodeURIComponent(chId);
        });
      }
    }

    function mountInteractiveLab(lesson) {
      if (!labMount) return;
      labMount.innerHTML = "";
      if (!lesson || !window.THPLabs || typeof window.THPLabs.mount !== "function") {
        labMount.hidden = true;
        return;
      }
      try {
        window.THPLabs.mount(labMount, {
          chapterId: lesson.chapterId || "ch1",
          lessonId: lesson.id,
          mode: getMode()
        });
        labMount.hidden = !labMount.innerHTML.trim();
      } catch (e) {
        labMount.hidden = true;
      }
    }

    function renderInlineCheck(lesson) {
      if (!inlineCheckMount) return;
      inlineCheckMount.hidden = true;
      inlineCheckMount.innerHTML = "";
    }

    function updateFooterButtons(lesson) {
      if (!lesson) return;
      var chId = lesson.chapterId || "ch1";
      var chLessons = allLessons.filter(function (l) { return l.chapterId === chId; });
      var idxInCh = chLessons.findIndex(function (l) { return l.id === lesson.id; });
      var idxGlobal = allLessons.findIndex(function (l) { return l.id === lesson.id; });
      var chNum = chId.replace(/\D/g, "") || "1";
      var isOcean = getMode() === "ocean";
      var doneIds = S.load("completedLessons") || [];

      var routeEntries = getRouteOrderedLessons(curriculum);
      var routeIdx = routeEntries.findIndex(function (e) { return e.lesson.id === lesson.id; });

      if (footerMeta) {
        if (routeIdx !== -1 && routeEntries.length) {
          footerMeta.textContent = "Lộ trình cá nhân • Bài " + (routeIdx + 1) + " / " + routeEntries.length;
        } else {
          footerMeta.textContent = (isOcean ? ("Tầng " + chNum) : ("Chương " + chNum)) + " • Bài " + (idxInCh + 1) + " / " + chLessons.length;
        }
      }

      if (prevBtn) {
        if (routeIdx > 0) {
          var prevRouteL = routeEntries[routeIdx - 1].lesson;
          prevBtn.textContent = "Bài trước";
          prevBtn.setAttribute("data-nav-lesson", prevRouteL.id);
          prevBtn.removeAttribute("data-nav-href");
          prevBtn.title = prevRouteL.title;
        } else if (idxGlobal > 0) {
          var prevL = allLessons[idxGlobal - 1];
          prevBtn.textContent = "Bài trước";
          prevBtn.setAttribute("data-nav-lesson", prevL.id);
          prevBtn.removeAttribute("data-nav-href");
          prevBtn.title = prevL.title;
        } else {
          prevBtn.textContent = "Về tổng quan";
          prevBtn.removeAttribute("data-nav-lesson");
          prevBtn.setAttribute("data-nav-href", "student-dashboard.html");
          prevBtn.title = "Tổng quan chương trình";
        }
      }

      if (nextBtn) {
        // Ưu tiên bài chưa hoàn thành tiếp theo trong lộ trình cá nhân (nếu có)
        var routeNextEntry = null;
        if (routeEntries.length) {
          for (var r = (routeIdx >= 0 ? routeIdx + 1 : 0); r < routeEntries.length; r++) {
            if (routeEntries[r].lesson.id !== lesson.id && doneIds.indexOf(routeEntries[r].lesson.id) === -1) {
              routeNextEntry = routeEntries[r];
              break;
            }
          }
          if (!routeNextEntry && routeIdx >= 0 && routeIdx < routeEntries.length - 1) {
            routeNextEntry = routeEntries[routeIdx + 1];
          }
        }

        if (routeNextEntry) {
          nextBtn.textContent = "Bài tiếp theo";
          nextBtn.setAttribute("data-nav-lesson", routeNextEntry.lesson.id);
          nextBtn.removeAttribute("data-nav-href");
          nextBtn.title = routeNextEntry.lesson.title;
        } else if (idxInCh < chLessons.length - 1) {
          var nextL = chLessons[idxInCh + 1];
          nextBtn.textContent = "Bài tiếp theo";
          nextBtn.setAttribute("data-nav-lesson", nextL.id);
          nextBtn.removeAttribute("data-nav-href");
          nextBtn.title = nextL.title;
        } else {
          nextBtn.textContent = isOcean ? ("Thử thách tầng " + chNum) : ("Kiểm tra chương " + chNum);
          nextBtn.removeAttribute("data-nav-lesson");
          nextBtn.setAttribute("data-nav-href", "student-quiz.html?quiz=quiz-" + encodeURIComponent(chId));
          nextBtn.title = nextBtn.textContent;
        }
      }
    }

    function enhanceLessonSelfCheckQuiz(container, lesson) {
      if (!container || !lesson) return;
      var headings = Array.prototype.slice.call(container.querySelectorAll("h3"));
      var targetH3 = null;
      var removeNodes = [];
      var questions = [];

      function isMcqList(el) {
        if (!el || (el.tagName !== "UL" && el.tagName !== "OL")) return false;
        var lis = Array.prototype.slice.call(el.querySelectorAll(":scope > li"));
        if (lis.length < 2) return false;
        var matched = lis.filter(function (li) {
          return /^(?:<(?:b|strong)>)?[A-D](?:<\/(?:b|strong)>)?\s*[\.\)]/i.test(li.innerHTML.trim());
        });
        return matched.length >= 2;
      }

      function stripExplainPrefix(html) {
        return String(html || "")
          .trim()
          .replace(/^<p>([\s\S]*)<\/p>$/i, "$1")
          .replace(/^\s*(?:<(?:b|strong|i|em)>)?\s*Đáp án(?:\s*đúng)?\s*[:\-]\s*[A-D]\b[^<]*(?:<\/(?:b|strong|i|em)>)?\s*/i, "")
          .replace(/^\s*(?:<(?:b|strong|i|em)>)?\s*Giải thích\s*[:\-]?\s*(?:<\/(?:b|strong|i|em)>)?\s*/i, "")
          .trim();
      }

      function normalizePromptTitle(html) {
        return String(html || "")
          .trim()
          .replace(/^<(?:b|strong)>(Câu\s*\d+\s*[:\.]?)<\/(?:b|strong)>\s*/i, "$1 ");
      }

      function extractExplanation(det) {
        var result = { correct: "A", explainHtml: "" };
        if (!det) return result;
        var detClone = det.cloneNode(true);
        var sum = detClone.querySelector("summary");
        if (sum) sum.remove();

        var fullText = detClone.textContent || "";
        var ansMatch = fullText.match(/Đáp án(?:\s*đúng)?\s*[:\-]\s*([A-D])/i);
        if (ansMatch) result.correct = ansMatch[1].toUpperCase();

        var explainLis = detClone.querySelectorAll("li");
        if (explainLis.length) {
          result.explainHtml = Array.prototype.slice.call(explainLis).map(function (li, idx) {
            var h = li.innerHTML.trim();
            return idx === 0 ? stripExplainPrefix(h) : h;
          }).join(" ");
          return result;
        }

        var ps = Array.prototype.slice.call(detClone.querySelectorAll("p"));
        if (ps.length > 1) {
          var restPs = ps.filter(function (p, idx) {
            if (idx === 0 && /^\s*Đáp án(?:\s*đúng)?\s*[:\-]/i.test((p.textContent || "").trim())) {
              return false;
            }
            return true;
          });
          if (restPs.length) {
            result.explainHtml = restPs.map(function (p, idx) {
              var h = p.innerHTML.trim();
              return idx === 0 ? stripExplainPrefix(h) : h;
            }).join("<br>");
            return result;
          }
        }

        result.explainHtml = stripExplainPrefix(detClone.innerHTML);
        return result;
      }

      for (var hi = 0; hi < headings.length; hi++) {
        var hText = (headings[hi].textContent || "").trim();
        if (!/^Tự kiểm tra/i.test(hText) && !/Tự kiểm tra\s*&/i.test(hText)) continue;

        var candNodes = [];
        var cur = headings[hi].nextElementSibling;
        while (cur && cur.tagName !== "H3") {
          candNodes.push(cur);
          cur = cur.nextElementSibling;
        }

        var candQuestions = [];
        var pendingPrompt = [];
        var lastConsumedIdx = -1;

        for (var i = 0; i < candNodes.length; i++) {
          var el = candNodes[i];
          if (isMcqList(el)) {
            var det = candNodes[i + 1] && candNodes[i + 1].tagName === "DETAILS" ? candNodes[i + 1] : null;
            var promptEls = pendingPrompt.filter(function (n) { return n.tagName !== "HR"; });
            // Nếu mở đầu có câu dẫn chung (trước H4 câu 1) thì bỏ câu dẫn thừa ra khỏi prompt
            if (promptEls.length > 1 && promptEls[0].tagName === "P" && promptEls[1].tagName === "H4") {
              promptEls = promptEls.slice(1);
            }
            var titleHtml = "";
            var bodyHtml = "";
            if (promptEls.length) {
              titleHtml = normalizePromptTitle(promptEls[0].innerHTML);
              if (promptEls.length > 1) {
                bodyHtml = promptEls.slice(1).map(function (n) { return n.outerHTML; }).join("");
              }
            } else {
              titleHtml = "Câu " + (candQuestions.length + 1);
            }

            var opts = Array.prototype.slice.call(el.querySelectorAll(":scope > li")).map(function (li, idx) {
              var rawHtml = li.innerHTML.trim();
              var m = rawHtml.match(/^(?:<(?:b|strong)>)?([A-D])\.?(?:<\/(?:b|strong)>)?\s*[\.\)]?\s*([\s\S]*)$/i);
              var key = m ? m[1].toUpperCase() : String.fromCharCode(65 + idx);
              var textHtml = m ? m[2].trim() : rawHtml;
              return { key: key, html: textHtml };
            });

            var parsedAns = extractExplanation(det);
            candQuestions.push({
              titleHtml: titleHtml,
              bodyHtml: bodyHtml,
              options: opts,
              correct: parsedAns.correct,
              explainHtml: parsedAns.explainHtml
            });

            pendingPrompt = [];
            lastConsumedIdx = det ? (i + 1) : i;
            if (det) i++;
          } else {
            pendingPrompt.push(el);
          }
        }

        if (candQuestions.length && lastConsumedIdx >= 0) {
          targetH3 = headings[hi];
          removeNodes = candNodes.slice(0, lastConsumedIdx + 1);
          questions = candQuestions;
          break;
        }
      }

      if (!targetH3 || !questions.length) return;

      var wrap = document.createElement("div");
      wrap.className = "lesson-selfcheck stack";
      wrap.style.gap = "var(--sp-4)";
      wrap.style.marginTop = "var(--sp-3)";

      var picks = {};
      var celebrated = false;
      var lessonLabel = lesson.title ? ("bài \"" + lesson.title + "\"") : "bài học này";

      function renderQuiz() {
        var answeredCount = Object.keys(picks).length;
        var correctCount = 0;
        questions.forEach(function (q, idx) {
          if (picks[idx] && picks[idx] === q.correct) correctCount++;
        });

        var allAnswered = answeredCount === questions.length;
        var allRight = allAnswered && correctCount === questions.length;

        var badgeClass = !answeredCount
          ? "badge--info"
          : (allRight ? "badge--success" : "badge--warning");
        var badgeText = !answeredCount
          ? ("0/" + questions.length + " câu đã làm")
          : ("Đúng " + correctCount + "/" + questions.length + " câu");

        var summaryBanner = allRight
          ? '<div class="cr-check-feedback is-correct" role="status">' +
              '<p class="cr-check-feedback__title">Hoàn thành xuất sắc ' + questions.length + "/" + questions.length + ' câu tự kiểm tra!</p>' +
              '<p class="cr-check-feedback__body">Bạn đã nắm vững kiến thức trọng tâm của ' + esc(lessonLabel) + '.</p>' +
            '</div>'
          : "";

        wrap.innerHTML =
          '<div class="row" style="justify-content: space-between; align-items: center; gap: var(--sp-3); flex-wrap: wrap;">' +
            '<span class="text-secondary" style="font-size: 0.92rem;">Bấm chọn đáp án <strong>A / B / C / D</strong> từng câu để chấm đúng/sai và xem giải thích ngay.</span>' +
            '<div class="row" style="gap: var(--sp-2); align-items: center;">' +
              '<span class="badge ' + badgeClass + '">' + badgeText + '</span>' +
              (answeredCount > 0
                ? '<button type="button" class="btn btn--secondary btn--sm" data-sc-reset-all>Làm lại tất cả</button>'
                : "") +
            '</div>' +
          '</div>' +
          summaryBanner +
          questions.map(function (q, qIdx) {
            var picked = picks[qIdx] || "";
            var answered = !!picked;
            var isRight = answered && picked === q.correct;

            var optsHtml = q.options.map(function (opt) {
              var cls = "cr-check-opt";
              if (answered) {
                if (opt.key === q.correct) cls += " is-correct";
                else if (picked === opt.key && opt.key !== q.correct) cls += " is-wrong";
              }
              return (
                '<button type="button" class="' + cls + '" data-sc-q="' + qIdx + '" data-sc-opt="' + opt.key + '"' + (answered ? ' disabled' : '') + ' style="cursor:' + (answered ? 'default' : 'pointer') + ';">' +
                  '<span class="cr-check-opt__key">' + opt.key + '</span>' +
                  '<span>' + opt.html + '</span>' +
                '</button>'
              );
            }).join("");

            var feedbackBox = answered
              ? '<div class="cr-check-feedback ' + (isRight ? "is-correct" : "is-wrong") + '" role="status">' +
                  '<div class="row" style="justify-content: space-between; align-items: center; gap: var(--sp-2); flex-wrap: wrap;">' +
                    '<p class="cr-check-feedback__title">' + (isRight ? "Chính xác! Đáp án đúng: " + q.correct : "Chưa chính xác — Đáp án đúng là " + q.correct) + '</p>' +
                    '<button type="button" class="btn btn--secondary btn--sm" data-sc-retry="' + qIdx + '">Thử lại câu này</button>' +
                  '</div>' +
                  (q.explainHtml ? '<div class="cr-check-feedback__body">' + q.explainHtml + '</div>' : "") +
                '</div>'
              : "";

            return (
              '<section class="cr-check-card" aria-label="Câu hỏi tự kiểm tra ' + (qIdx + 1) + '">' +
                '<p class="cr-check-card__prompt" style="margin: 0;">' + q.titleHtml + '</p>' +
                (q.bodyHtml ? '<div class="text-secondary" style="font-size: 0.94rem; line-height: 1.6;">' + q.bodyHtml + '</div>' : "") +
                '<div class="cr-check-opts">' + optsHtml + '</div>' +
                feedbackBox +
              '</section>'
            );
          }).join("");
      }

      wrap.addEventListener("click", function (e) {
        var optBtn = e.target.closest("[data-sc-opt]");
        if (optBtn) {
          var qIdx = Number(optBtn.getAttribute("data-sc-q"));
          if (picks[qIdx]) return;
          picks[qIdx] = optBtn.getAttribute("data-sc-opt");
          renderQuiz();
          var rightCount = questions.filter(function (q, idx) { return picks[idx] === q.correct; }).length;
          if (rightCount === questions.length && !celebrated) {
            celebrated = true;
            if (S && typeof S.toast === "function") {
              S.toast("Chính xác " + questions.length + "/" + questions.length + "!", "Bạn đã hoàn thành phần tự kiểm tra " + lessonLabel + ".");
            }
          }
          return;
        }
        var retryBtn = e.target.closest("[data-sc-retry]");
        if (retryBtn) {
          var rIdx = Number(retryBtn.getAttribute("data-sc-retry"));
          delete picks[rIdx];
          celebrated = false;
          renderQuiz();
          return;
        }
        if (e.target.closest("[data-sc-reset-all]")) {
          picks = {};
          celebrated = false;
          renderQuiz();
        }
      });

      removeNodes.forEach(function (n) { n.remove(); });
      targetH3.insertAdjacentElement("afterend", wrap);
      renderQuiz();
    }

    function enhanceCh1InteractiveWidgets(container, lesson) {
      if (!container || !lesson || lesson.id !== "ch1-01") return;
      var h3s = Array.prototype.slice.call(container.querySelectorAll("h3"));
      var h3_14 = h3s.find(function (h) { return /^1\.4\./.test((h.textContent || "").trim()); });
      var h3_15 = h3s.find(function (h) { return /^1\.5\./.test((h.textContent || "").trim()); });

      /* --- WIDGET 2: Bấm & chỉnh giá trị trực tiếp đoạn văn mẫu (cuối mục 1.2 – 1.3) --- */
      if (h3_14) {
        var st = {
          marks: true,
          cleanSpaces: false,
          align: "left",
          special: "none",
          indentCm: 0,
          lineSpacing: 1.0,
          beforePt: 0,
          afterPt: 0
        };
        var celebrated2 = false;

        var w2 = document.createElement("section");
        w2.className = "l1-widget";
        w2.setAttribute("aria-label", "Thực hành chỉnh thông số đoạn văn trực tiếp mục 1.2 - 1.3");

        w2.innerHTML =
          '<div class="l1-widget__head">' +
            '<div>' +
              '<p class="l1-widget__eyebrow">Thực hành tương tác • Mục 1.2 &amp; 1.3</p>' +
              '<h4 class="l1-widget__title">Chỉnh trực tiếp thông số đoạn văn để thấy sự khác biệt</h4>' +
              '<p class="l1-widget__sub">Thay đổi căn lề, kiểu thụt lề (First line / Hanging), độ thụt (cm), giãn dòng và Spacing Before/After — tờ văn bản thay đổi ngay lập tức.</p>' +
            '</div>' +
            '<div class="l1-widget__head-right">' +
              '<span class="badge badge--info" data-w2-badge>0/4 tiêu chuẩn</span>' +
              '<button type="button" class="btn btn--secondary btn--sm" data-w2-nd30>Áp chuẩn NĐ 30</button>' +
              '<button type="button" class="btn btn--secondary btn--sm" data-w2-reset>Đặt lại</button>' +
            '</div>' +
          '</div>' +
          '<div class="l1-live-bar">' +
            '<button type="button" class="l1-tool-btn is-on" data-w2-toggle="marks">¶ Show/Hide ¶</button>' +
            '<button type="button" class="l1-tool-btn" data-w2-toggle="cleanSpaces">Xóa 5 dấu Space thừa</button>' +
            '<button type="button" class="l1-tool-btn is-on" data-w2-align="left">Trái (Ctrl+L)</button>' +
            '<button type="button" class="l1-tool-btn" data-w2-align="center">Giữa (Ctrl+E)</button>' +
            '<button type="button" class="l1-tool-btn" data-w2-align="right">Phải (Ctrl+R)</button>' +
            '<button type="button" class="l1-tool-btn" data-w2-align="justify">Đều (Ctrl+J)</button>' +
          '</div>' +
          '<div class="l1-controls-grid">' +
            '<div class="l1-ctrl">' +
              '<div class="l1-ctrl__head"><span>Kiểu thụt lề (Special)</span><span class="l1-ctrl__val" data-val="special">None</span></div>' +
              '<select data-w2-input="special" aria-label="Kiểu thụt lề đoạn văn">' +
                '<option value="none">(none) Không thụt</option>' +
                '<option value="first-line">First line (Dòng đầu)</option>' +
                '<option value="hanging">Hanging (Lề treo APA)</option>' +
              '</select>' +
            '</div>' +
            '<div class="l1-ctrl">' +
              '<div class="l1-ctrl__head"><span>Độ thụt (By)</span><span class="l1-ctrl__val" data-val="indentCm">0.00 cm</span></div>' +
              '<input type="range" min="0" max="3" step="0.05" value="0" data-w2-input="indentCm" aria-label="Độ thụt lề cm">' +
            '</div>' +
            '<div class="l1-ctrl">' +
              '<div class="l1-ctrl__head"><span>Giãn dòng (Line Spacing)</span><span class="l1-ctrl__val" data-val="lineSpacing">1.00</span></div>' +
              '<input type="range" min="1" max="2.2" step="0.05" value="1" data-w2-input="lineSpacing" aria-label="Giãn dòng">' +
            '</div>' +
            '<div class="l1-ctrl">' +
              '<div class="l1-ctrl__head"><span>Spacing Before</span><span class="l1-ctrl__val" data-val="beforePt">0 pt</span></div>' +
              '<input type="range" min="0" max="24" step="1" value="0" data-w2-input="beforePt" aria-label="Khoảng cách trước đoạn">' +
            '</div>' +
            '<div class="l1-ctrl">' +
              '<div class="l1-ctrl__head"><span>Spacing After</span><span class="l1-ctrl__val" data-val="afterPt">0 pt</span></div>' +
              '<input type="range" min="0" max="24" step="1" value="0" data-w2-input="afterPt" aria-label="Khoảng cách sau đoạn">' +
            '</div>' +
          '</div>' +
          '<div class="l1-paper is-marks" data-w2-paper>' +
            '<p><span class="l1-bad-sp">·····</span>Trong môi trường đại học và doanh nghiệp, văn bản điện tử là kênh giao tiếp chính thức phản ánh tính chuyên nghiệp của người soạn thảo. Hãy thử kéo thanh trượt First line / Hanging, Giãn dòng và Spacing After để quan sát đoạn văn thay đổi ngay lập tức.<span class="l1-mark"> ¶</span></p>' +
            '<p>Thay vì gõ phím cách thủ công hay nhấn Enter hai lần liên tiếp để tạo dòng trống, bạn hãy kiểm soát toàn bộ độ thoáng và lùi đầu dòng ngay trong hộp thoại Paragraph để văn bản luôn đồng nhất trên mọi máy tính.<span class="l1-mark"> ¶</span></p>' +
          '</div>' +
          '<div class="l1-goals" data-w2-goals></div>' +
          '<p class="l1-dd-hint l1-dd-hint--ok" data-w2-ok role="status" hidden>Hoàn hảo! Các thông số bạn vừa chỉnh đã đạt chuẩn trình bày báo cáo &amp; công văn NĐ 30/2020/NĐ-CP.</p>';

        function syncW2() {
          var paper = w2.querySelector("[data-w2-paper]");
          if (paper) {
            paper.classList.toggle("is-marks", st.marks);
            paper.classList.toggle("is-clean-sp", st.cleanSpaces);
            var pxPerCm = 28;
            var indentPx = Math.round(st.indentCm * pxPerCm);
            var beforePx = Math.round(st.beforePt * 1.33);
            var afterPx = Math.round(st.afterPt * 1.33);
            paper.querySelectorAll("p").forEach(function (p, idx) {
              p.style.textAlign = st.align;
              p.style.lineHeight = String(st.lineSpacing);
              p.style.marginTop = beforePx + "px";
              p.style.marginBottom = (idx === 0 ? afterPx : 0) + "px";
              if (st.special === "first-line") {
                p.style.paddingLeft = "0px";
                p.style.textIndent = indentPx + "px";
              } else if (st.special === "hanging") {
                p.style.paddingLeft = indentPx + "px";
                p.style.textIndent = (-indentPx) + "px";
              } else {
                p.style.paddingLeft = "0px";
                p.style.textIndent = "0px";
              }
            });
          }

          var spLabel = st.special === "first-line" ? "First line" : st.special === "hanging" ? "Hanging" : "None";
          var vSp = w2.querySelector('[data-val="special"]'); if (vSp) vSp.textContent = spLabel;
          var vIn = w2.querySelector('[data-val="indentCm"]'); if (vIn) vIn.textContent = st.indentCm.toFixed(2) + " cm";
          var vLs = w2.querySelector('[data-val="lineSpacing"]'); if (vLs) vLs.textContent = st.lineSpacing.toFixed(2) + " lines";
          var vBf = w2.querySelector('[data-val="beforePt"]'); if (vBf) vBf.textContent = st.beforePt + " pt";
          var vAf = w2.querySelector('[data-val="afterPt"]'); if (vAf) vAf.textContent = st.afterPt + " pt";

          var inpSp = w2.querySelector('[data-w2-input="special"]'); if (inpSp) inpSp.value = st.special;
          var inpIn = w2.querySelector('[data-w2-input="indentCm"]'); if (inpIn) inpIn.value = String(st.indentCm);
          var inpLs = w2.querySelector('[data-w2-input="lineSpacing"]'); if (inpLs) inpLs.value = String(st.lineSpacing);
          var inpBf = w2.querySelector('[data-w2-input="beforePt"]'); if (inpBf) inpBf.value = String(st.beforePt);
          var inpAf = w2.querySelector('[data-w2-input="afterPt"]'); if (inpAf) inpAf.value = String(st.afterPt);

          w2.querySelectorAll("[data-w2-toggle]").forEach(function (b) {
            b.classList.toggle("is-on", !!st[b.getAttribute("data-w2-toggle")]);
          });
          w2.querySelectorAll("[data-w2-align]").forEach(function (b) {
            b.classList.toggle("is-on", b.getAttribute("data-w2-align") === st.align);
          });

          var okSp = st.cleanSpaces;
          var okJustify = st.align === "justify";
          var okIndent = st.special === "first-line" && st.indentCm >= 0.95 && st.indentCm <= 1.5;
          var okSpacing = st.lineSpacing >= 1.15 && st.lineSpacing <= 1.55 && st.afterPt >= 6;
          var score = (okSp ? 1 : 0) + (okJustify ? 1 : 0) + (okIndent ? 1 : 0) + (okSpacing ? 1 : 0);
          var allOk = score === 4;

          var badge = w2.querySelector("[data-w2-badge]");
          if (badge) {
            badge.textContent = score + "/4 tiêu chuẩn";
            badge.className = "badge " + (allOk ? "badge--success" : "badge--info");
          }
          var goalsEl = w2.querySelector("[data-w2-goals]");
          if (goalsEl) {
            goalsEl.innerHTML =
              '<span class="l1-goal' + (okSp ? " is-done" : "") + '">' + (okSp ? "✓" : "○") + ' Xóa Space thừa</span>' +
              '<span class="l1-goal' + (okJustify ? " is-done" : "") + '">' + (okJustify ? "✓" : "○") + ' Căn đều (Justify)</span>' +
              '<span class="l1-goal' + (okIndent ? " is-done" : "") + '">' + (okIndent ? "✓" : "○") + ' First line (1.0–1.5 cm)</span>' +
              '<span class="l1-goal' + (okSpacing ? " is-done" : "") + '">' + (okSpacing ? "✓" : "○") + ' Giãn 1.15–1.5 &amp; After ≥ 6pt</span>';
          }
          var okBanner = w2.querySelector("[data-w2-ok]");
          if (okBanner) okBanner.hidden = !allOk;

          if (allOk && !celebrated2) {
            celebrated2 = true;
            if (S && typeof S.toast === "function") S.toast("Đạt chuẩn 4/4!", "Đoạn văn mẫu đã được định dạng chuẩn NĐ 30/2020.");
          }
        }

        w2.addEventListener("click", function (e) {
          if (e.target.closest("[data-w2-reset]")) {
            st = { marks: true, cleanSpaces: false, align: "left", special: "none", indentCm: 0, lineSpacing: 1.0, beforePt: 0, afterPt: 0 };
            celebrated2 = false;
            syncW2();
            return;
          }
          if (e.target.closest("[data-w2-nd30]")) {
            st = { marks: st.marks, cleanSpaces: true, align: "justify", special: "first-line", indentCm: 1.27, lineSpacing: 1.3, beforePt: 0, afterPt: 6 };
            syncW2();
            return;
          }
          var tg = e.target.closest("[data-w2-toggle]");
          if (tg) {
            var k = tg.getAttribute("data-w2-toggle");
            st[k] = !st[k];
            syncW2();
            return;
          }
          var al = e.target.closest("[data-w2-align]");
          if (al) {
            st.align = al.getAttribute("data-w2-align");
            syncW2();
          }
        });

        w2.addEventListener("input", function (e) {
          var inp = e.target.closest("[data-w2-input]");
          if (!inp) return;
          var key = inp.getAttribute("data-w2-input");
          if (key === "special") {
            st.special = inp.value;
            if (st.special !== "none" && st.indentCm === 0) st.indentCm = 1.27;
          } else {
            st[key] = parseFloat(inp.value) || 0;
            if (key === "indentCm" && st.indentCm > 0 && st.special === "none") {
              st.special = "first-line";
            }
          }
          syncW2();
        });

        var prevHr2 = h3_14.previousElementSibling && h3_14.previousElementSibling.tagName === "HR" ? h3_14.previousElementSibling : h3_14;
        prevHr2.insertAdjacentElement("beforebegin", w2);
        syncW2();
      }

      /* --- WIDGET 3: Kéo – thả sắp xếp 4 bước Tab Stops + Kéo mốc Right Tab trên thước mini (cuối mục 1.4) --- */
      if (h3_15) {
        var correctSteps = [
          { id: 1, text: "Bôi đen tất cả các dòng biểu mẫu cần tạo đường dẫn dấu chấm" },
          { id: 2, text: "Mở hộp thoại Paragraph → nhấn nút Tabs... ở góc dưới bên trái" },
          { id: 3, text: "Nhập vị trí dừng (VD: 16 cm), chọn Alignment: Right và Leader: 2 (......)" },
          { id: 4, text: "Nhấn Set → OK, sau đó đặt con trỏ cuối mỗi nhãn và nhấn phím Tab 1 lần" }
        ];
        var order = [3, 1, 4, 2];
        var checkedOrder = false;
        var dragIdx = null;
        var tabCm = 14.0; // 8.0 -> 16.0 cm
        var tabLeader = "dots";
        var tabMarks = false;

        var w3 = document.createElement("section");
        w3.className = "l1-widget";
        w3.setAttribute("aria-label", "Thực hành sắp xếp 4 bước Tab Stops và kéo mốc Right Tab trên thước mini");

        w3.innerHTML =
          '<div class="l1-widget__head">' +
            '<div>' +
              '<p class="l1-widget__eyebrow">Thực hành tương tác • Mục 1.4</p>' +
              '<h4 class="l1-widget__title">Kéo – thả sắp xếp 4 bước Tab Stops &amp; kéo mốc Right Tab trên thước</h4>' +
              '<p class="l1-widget__sub">Kéo thả các thẻ bước (hoặc bấm ↑ / ↓) vào đúng thứ tự 1 → 4, sau đó thử kéo mốc <strong>┘</strong> trên thanh thước bên dưới.</p>' +
            '</div>' +
            '<div class="l1-widget__head-right">' +
              '<span class="badge badge--info" data-w3-badge>Chưa kiểm tra</span>' +
              '<button type="button" class="btn btn--primary btn--sm" data-w3-check>Kiểm tra thứ tự</button>' +
              '<button type="button" class="btn btn--secondary btn--sm" data-w3-shuffle>Trộn lại</button>' +
            '</div>' +
          '</div>' +
          '<div class="l1-sort-list" data-w3-sort></div>' +
          '<p class="l1-dd-hint" data-w3-msg role="status" hidden></p>' +
          '<div class="l1-tab-lab">' +
            '<div class="l1-live-bar" style="align-items:center; justify-content:space-between;">' +
              '<div class="l1-live-bar">' +
                '<button type="button" class="l1-tool-btn is-on" data-w3-leader="dots">Leader 2 (......)</button>' +
                '<button type="button" class="l1-tool-btn" data-w3-leader="dashes">Leader 3 (------)</button>' +
                '<button type="button" class="l1-tool-btn" data-w3-leader="underline">Leader 4 (______)</button>' +
                '<button type="button" class="l1-tool-btn" data-w3-leader="none">None</button>' +
                '<button type="button" class="l1-tool-btn" data-w3-marks>¶ Hiện dấu Tab (→)</button>' +
              '</div>' +
              '<span class="l1-ctrl__val" data-w3-cm>Right Tab: 14.0 cm</span>' +
            '</div>' +
            '<div class="l1-ruler-box">' +
              '<div class="l1-mini-ruler" data-w3-ruler title="Nhấn giữ và kéo mốc Right Tab ┘ sang trái hoặc phải">' +
                '<div class="l1-mini-ruler__nums"><span>0</span><span>2</span><span>4</span><span>6</span><span>8</span><span>10</span><span>12</span><span>14</span><span>16 cm</span></div>' +
                '<div class="l1-mini-ruler__stop" data-w3-stop title="Kéo mốc Right Tab (┘)">┘</div>' +
              '</div>' +
              '<div class="l1-tab-sheet" data-w3-sheet>' +
                '<div class="l1-tab-guide-line" data-w3-guide></div>' +
                '<div class="l1-tab-row"><div class="l1-tab-row__inner" data-w3-inner><span class="l1-tab-row__label">Họ và tên sinh viên:</span><span class="l1-tab-row__leader" data-leader="dots"></span></div></div>' +
                '<div class="l1-tab-row"><div class="l1-tab-row__inner" data-w3-inner><span class="l1-tab-row__label">Địa chỉ thường trú:</span><span class="l1-tab-row__leader" data-leader="dots"></span></div></div>' +
                '<div class="l1-tab-row"><div class="l1-tab-row__inner" data-w3-inner><span class="l1-tab-row__label">Email liên hệ:</span><span class="l1-tab-row__leader" data-leader="dots"></span></div></div>' +
              '</div>' +
            '</div>' +
            '<div class="l1-ctrl">' +
              '<div class="l1-ctrl__head"><span>Vị trí mốc Right Tab trên thước (8.0 → 16.0 cm)</span><span class="l1-ctrl__val" data-w3-cm2>14.0 cm</span></div>' +
              '<input type="range" min="8" max="16" step="0.2" value="14" data-w3-range aria-label="Vị trí mốc Right Tab trên thước cm">' +
            '</div>' +
          '</div>';

        function renderSortList() {
          var listEl = w3.querySelector("[data-w3-sort]");
          if (!listEl) return;
          listEl.innerHTML = order.map(function (stepId, idx) {
            var item = correctSteps.find(function (s) { return s.id === stepId; });
            var stateCls = "";
            if (checkedOrder) stateCls = (stepId === idx + 1) ? " is-right" : " is-wrong";
            return (
              '<div class="l1-sort-item' + stateCls + '" draggable="true" data-sort-idx="' + idx + '">' +
                '<span class="l1-sort-num">' + (idx + 1) + '</span>' +
                '<span class="l1-sort-text">' + esc(item ? item.text : "") + '</span>' +
                '<span class="l1-sort-arrows">' +
                  '<button type="button" class="l1-sort-arrow" data-move-up="' + idx + '"' + (idx === 0 ? " disabled" : "") + ' aria-label="Đưa lên">↑</button>' +
                  '<button type="button" class="l1-sort-arrow" data-move-dn="' + idx + '"' + (idx === order.length - 1 ? " disabled" : "") + ' aria-label="Đưa xuống">↓</button>' +
                '</span>' +
              '</div>'
            );
          }).join("");

          var badge = w3.querySelector("[data-w3-badge]");
          var msg = w3.querySelector("[data-w3-msg]");
          if (!checkedOrder) {
            if (badge) { badge.textContent = "Chưa kiểm tra"; badge.className = "badge badge--info"; }
            if (msg) msg.hidden = true;
          } else {
            var rightCount = order.filter(function (id, idx) { return id === idx + 1; }).length;
            var allRight = rightCount === order.length;
            if (badge) {
              badge.textContent = allRight ? "Chính xác 4/4!" : ("Đúng " + rightCount + "/4 bước");
              badge.className = "badge " + (allRight ? "badge--success" : "badge--warning");
            }
            if (msg) {
              msg.hidden = false;
              msg.className = "l1-dd-hint " + (allRight ? "l1-dd-hint--ok" : "l1-dd-hint--err");
              msg.textContent = allRight
                ? "Chuẩn xác! Luôn nhớ bôi đen đủ các dòng trước rồi mới mở Paragraph → Tabs... → Set → OK và bấm Tab."
                : "Một số bước đang bị đảo vị trí (tô đỏ). Hãy kéo sắp xếp lại rồi bấm Kiểm tra thứ tự nhé!";
            }
          }
        }

        function syncRulerTab() {
          var pct = Math.max(50, Math.min(100, (tabCm / 16) * 100));
          var stopEl = w3.querySelector("[data-w3-stop]");
          var guideEl = w3.querySelector("[data-w3-guide]");
          var sheet = w3.querySelector("[data-w3-sheet]");
          if (stopEl) stopEl.style.left = pct + "%";
          if (guideEl) guideEl.style.left = pct + "%";
          w3.querySelectorAll("[data-w3-inner]").forEach(function (el) { el.style.width = pct + "%"; });
          w3.querySelectorAll(".l1-tab-row__leader").forEach(function (el) { el.setAttribute("data-leader", tabLeader); });
          if (sheet) sheet.classList.toggle("is-marks", tabMarks);

          var cmTxt = tabCm.toFixed(1) + " cm";
          var c1 = w3.querySelector("[data-w3-cm]"); if (c1) c1.textContent = "Right Tab: " + cmTxt;
          var c2 = w3.querySelector("[data-w3-cm2]"); if (c2) c2.textContent = cmTxt;
          var rng = w3.querySelector("[data-w3-range]"); if (rng) rng.value = String(tabCm);

          w3.querySelectorAll("[data-w3-leader]").forEach(function (b) {
            b.classList.toggle("is-on", b.getAttribute("data-w3-leader") === tabLeader);
          });
          var mkBtn = w3.querySelector("[data-w3-marks]");
          if (mkBtn) mkBtn.classList.toggle("is-on", tabMarks);
        }

        // Drag-and-drop reorder
        w3.addEventListener("dragstart", function (e) {
          var row = e.target.closest("[data-sort-idx]");
          if (!row) return;
          dragIdx = Number(row.getAttribute("data-sort-idx"));
          row.classList.add("is-dragging");
          if (e.dataTransfer) { e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", String(dragIdx)); }
        });
        w3.addEventListener("dragend", function () {
          dragIdx = null;
          w3.querySelectorAll(".l1-sort-item").forEach(function (el) { el.classList.remove("is-dragging", "is-over"); });
        });
        w3.addEventListener("dragover", function (e) {
          var row = e.target.closest("[data-sort-idx]");
          if (!row) return;
          e.preventDefault();
          row.classList.add("is-over");
        });
        w3.addEventListener("dragleave", function (e) {
          var row = e.target.closest("[data-sort-idx]");
          if (row) row.classList.remove("is-over");
        });
        w3.addEventListener("drop", function (e) {
          var row = e.target.closest("[data-sort-idx]");
          if (!row || dragIdx === null) return;
          e.preventDefault();
          var targetIdx = Number(row.getAttribute("data-sort-idx"));
          if (targetIdx !== dragIdx) {
            var moved = order.splice(dragIdx, 1)[0];
            order.splice(targetIdx, 0, moved);
            checkedOrder = false;
            renderSortList();
          }
        });

        // Pointer drag on mini ruler Tab Stop marker
        var rulerEl3 = w3.querySelector("[data-w3-ruler]");
        var draggingTab = false;
        function updateTabFromClientX(clientX) {
          if (!rulerEl3) return;
          var rect = rulerEl3.getBoundingClientRect();
          var ratio = Math.max(0.5, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
          tabCm = Math.round(ratio * 16 * 5) / 5; // bước 0.2 cm
          syncRulerTab();
        }
        if (rulerEl3) {
          rulerEl3.addEventListener("pointerdown", function (e) {
            draggingTab = true;
            updateTabFromClientX(e.clientX);
          });
          window.addEventListener("pointermove", function (e) {
            if (!draggingTab) return;
            updateTabFromClientX(e.clientX);
          });
          window.addEventListener("pointerup", function () { draggingTab = false; });
        }

        w3.addEventListener("input", function (e) {
          if (e.target.matches("[data-w3-range]")) {
            tabCm = parseFloat(e.target.value) || 14;
            syncRulerTab();
          }
        });

        w3.addEventListener("click", function (e) {
          var up = e.target.closest("[data-move-up]");
          if (up) {
            var i = Number(up.getAttribute("data-move-up"));
            if (i > 0) { var t = order[i - 1]; order[i - 1] = order[i]; order[i] = t; checkedOrder = false; renderSortList(); }
            return;
          }
          var dn = e.target.closest("[data-move-dn]");
          if (dn) {
            var j = Number(dn.getAttribute("data-move-dn"));
            if (j < order.length - 1) { var t2 = order[j + 1]; order[j + 1] = order[j]; order[j] = t2; checkedOrder = false; renderSortList(); }
            return;
          }
          if (e.target.closest("[data-w3-check]")) {
            checkedOrder = true;
            renderSortList();
            if (order.every(function (id, idx) { return id === idx + 1; }) && S && typeof S.toast === "function") {
              S.toast("Chính xác 4/4 bước!", "Bạn đã nắm vững quy trình tạo Tab Stops + Leader.");
            }
            return;
          }
          if (e.target.closest("[data-w3-shuffle]")) {
            order = [3, 1, 4, 2];
            checkedOrder = false;
            renderSortList();
            return;
          }
          var ld = e.target.closest("[data-w3-leader]");
          if (ld) {
            tabLeader = ld.getAttribute("data-w3-leader");
            syncRulerTab();
            return;
          }
          if (e.target.closest("[data-w3-marks]")) {
            tabMarks = !tabMarks;
            syncRulerTab();
          }
        });

        var prevHr3 = h3_15.previousElementSibling && h3_15.previousElementSibling.tagName === "HR" ? h3_15.previousElementSibling : h3_15;
        prevHr3.insertAdjacentElement("beforebegin", w3);
        renderSortList();
        syncRulerTab();
      }
    }

    function renderLesson(lessonId, keepCheckState, preserveHash) {
      stopVideo();
      elapsedSec = 0;
      var lesson = allLessons.find(function (l) { return l.id === lessonId; }) || allLessons[0];
      if (!lesson) return;

      if (!preserveHash && window.location.hash && window.location.hash !== "#") {
        try { window.location.hash = ""; } catch (e) {}
      }

      var changedLesson = currentLessonId !== lesson.id;
      currentLessonId = lesson.id;
      if (changedLesson && !keepCheckState) {
        predictPick = null;
        predictConf = null;
        predictResult = null;
        lastMismatchId = null;
        reflectionText = "";
        reflectionSaved = false;
        socraticStepCount = 0;
        bpOpened = false;
      }

      try {
        var curParams = new URLSearchParams(window.location.search);
        var nextParams = new URLSearchParams();
        nextParams.set("lesson", lesson.id);
        ["previewSlots", "mode", "theme"].forEach(function (k) {
          if (curParams.has(k)) nextParams.set(k, curParams.get(k));
        });
        var hashPart = preserveHash ? (window.location.hash || "") : "";
        var nextUrl = window.location.pathname + "?" + nextParams.toString() + hashPart;
        if (window.history && typeof window.history.replaceState === "function") {
          window.history.replaceState(null, "", nextUrl);
        }
      } catch (e) {}

      syncTopbarProgress(curriculum);

      var mode = getMode();
      var isOcean = mode === "ocean";
      var chId = lesson.chapterId || "ch1";
      var chObj = allChapters.find(function (c) { return c.id === chId; });
      var chLessons = allLessons.filter(function (l) { return l.chapterId === chId; });
      var idxInCh = chLessons.findIndex(function (l) { return l.id === lesson.id; });
      var lessonNo = lesson.order || (idxInCh + 1);
      var ocean = OCEAN_META[chId] || OCEAN_META.ch1;

      if (breadcrumb) {
        breadcrumb.textContent = isOcean
          ? (ocean.tier + (lesson.depth ? " (" + lesson.depth + ")" : "") + " / Bài " + lessonNo + " / " + chLessons.length)
          : ((chObj ? chObj.title : CHAPTER_NAMES[chId] || chId) + " / Bài " + lessonNo + " / " + chLessons.length);
      }
      if (titleEl) titleEl.textContent = "Bài " + lessonNo + ". " + lesson.title;
      document.title = "Bài " + lessonNo + " • " + lesson.title + " • TinHocPortal";
      if (badgeEl) {
        badgeEl.hidden = true;
      }

      var videoObj = lesson.video || {};
      var hasRealVideo = !!(videoObj.url && String(videoObj.url).trim());
      if (videoBox) videoBox.hidden = !hasRealVideo;
      if (videoCaption) videoCaption.textContent = videoObj.caption || ("Video • " + lesson.title);
      if (videoTime) videoTime.textContent = "00:00 / " + (videoObj.duration || lesson.duration || "10:00");

      activeActionState = { stepsVisited: 1, stepsTotal: 1, sandboxDone: 0, sandboxTotal: 0 };
      if (widgetsDockEl) widgetsDockEl.innerHTML = "";

      if (readingCard) {
        if (lesson.contentHtml) {
          readingCard.innerHTML = lesson.contentHtml;
          Array.prototype.slice.call(readingCard.querySelectorAll("p")).forEach(function (p) {
            if (/^\s*Điều hướng\s+Chương\s*4\s*:/i.test(p.textContent || "")) {
              var prev = p.previousElementSibling;
              if (prev && prev.tagName === "HR") prev.remove();
              p.remove();
            }
          });
          enhanceLessonSelfCheckQuiz(readingCard, lesson);
          enhanceCh1InteractiveWidgets(readingCard, lesson);
          if (window.THPCh1Widgets && typeof window.THPCh1Widgets.mount === "function") {
            window.THPCh1Widgets.mount(readingCard, lesson);
          }
          if (window.THPCh23Widgets && typeof window.THPCh23Widgets.mount === "function") {
            window.THPCh23Widgets.mount(readingCard, lesson);
          }
          if (window.THPCh45Widgets && typeof window.THPCh45Widgets.mount === "function") {
            window.THPCh45Widgets.mount(readingCard, lesson);
          }

          /* Gom toàn bộ widget mô phỏng sang Cột Phải (Live Practice Dock) để cột đọc thoáng và sạch tường chữ */
          if (widgetsDockEl) {
            Array.prototype.slice.call(readingCard.querySelectorAll(".l1-widget")).forEach(function (wEl) {
              widgetsDockEl.appendChild(wEl);
            });
          }

          if (window.THPLessonVisuals && typeof window.THPLessonVisuals.enhanceLesson === "function") {
            var stepCtrl = window.THPLessonVisuals.enhanceLesson(readingCard, overviewCardEl, lesson, {
              onSelectLesson: function (targetLid) {
                renderLesson(targetLid, false);
                if (centerScrollEl) centerScrollEl.scrollTo({ top: 0, behavior: "smooth" });
                window.scrollTo({ top: 0, behavior: "smooth" });
              },
              onFocusSandbox: function () {
                focusPracticeDock();
              },
              onStepProgress: function (visited, total) {
                activeActionState.stepsVisited = visited;
                activeActionState.stepsTotal = total;
                renderReadReqBar(lesson);
                evaluateReadingCompletion(lesson);
              }
            });
            if (stepCtrl && typeof stepCtrl.getTotalSteps === "function") {
              activeActionState.stepsTotal = stepCtrl.getTotalSteps();
            }
          }
        } else {
          readingCard.innerHTML =
            "<h3>" + esc(lesson.heading || lesson.title) + "</h3>" +
            "<p>" + esc(lesson.summary || lesson.intro || lesson.shortDesc || "") + "</p>" +
            (Array.isArray(lesson.bullets) && lesson.bullets.length
              ? "<ul>" + lesson.bullets.map(function (b) { return "<li>" + b + "</li>"; }).join("") + "</ul>"
              : "");
        }
      }

      currentLessonObj = lesson;
      sandboxMountedLessonId = null;
      if (sandboxHostEl) sandboxHostEl.innerHTML = "";
      if (centerScrollEl) centerScrollEl.scrollTop = 0;

      var lidLower = String(lesson.id || "").toLowerCase().trim();
      var isPureTheory = !lesson.practiceId && (lidLower === "ch2-01" || lidLower === "ch3-01" || lidLower === "ch4-01");
      if (subbarTitleEl) {
        subbarTitleEl.textContent = lesson.title || "Bài giảng";
      }
      var sandboxRailBtn = studioEl ? studioEl.querySelector('[data-rail-tool="sandbox"]') : null;
      if (sandboxRailBtn) sandboxRailBtn.hidden = isPureTheory;
      if (isPureTheory && activeRightTool === "sandbox") {
        activeRightTool = "notes";
      } else if (!isPureTheory && activeRightTool !== "notes" && activeRightTool !== "resources") {
        activeRightTool = "sandbox";
      }

      if (dockFullPracticeLink) {
        if (lesson.practiceId) {
          dockFullPracticeLink.href = "student-practice-do.html?id=" + encodeURIComponent(lesson.practiceId);
          dockFullPracticeLink.textContent = "Bài thực hành " + lesson.practiceId + " →";
        }
      }
      closeRightPane();
      syncPureTheorySandboxButtons(isPureTheory);
      renderLessonResources(lesson);

      var chListSub = document.getElementById("chapter-list-sub");
      if (chListSub) {
        chListSub.textContent = allChapters.length + " chương • " + allLessons.length + " bài giảng • Chọn một bài để học tiếp hoặc ôn lại.";
      }

      renderTouchCard(lesson);
      if (window.THPCh1Notes && typeof window.THPCh1Notes.sync === "function") {
        window.THPCh1Notes.sync(lesson, {
          readingCard: readingCard,
          onCountChange: function (cnt) {
            if (railNotesBadge) {
              railNotesBadge.hidden = !(cnt > 0);
              railNotesBadge.textContent = String(cnt);
            }
          }
        });
      }
      renderBeatStrip(lesson);
      renderDepthTicker(lesson);
      mountInteractiveLab(lesson);

      /* Hiện Mô phỏng & Trực quan hóa ngay bên dưới bài đọc (trước Chốt ý chính) */
      var widgetCnt = widgetsDockEl ? widgetsDockEl.children.length : 0;
      var hasLab = !!(labMount && !labMount.hidden);
      var totalSim = widgetCnt + (hasLab ? 1 : 0);
      if (dockLabCountEl) dockLabCountEl.textContent = totalSim + " mô phỏng";
      if (simInlineEl) simInlineEl.hidden = totalSim === 0;

      renderSocraticDrawer(lesson);
      renderInlineCheck(lesson);
      renderAnchorCard(lesson);
      updateFooterButtons(lesson);
      drawerCtrl.render(curriculum, { page: "lesson", chapterId: chId, lessonId: lesson.id });
      renderChapterListState();
      startReadTracker(lesson);
    }

    if (videoBox) {
      videoBox.style.cursor = "pointer";
      videoBox.addEventListener("click", function () {
        var l = allLessons.find(function (x) { return x.id === currentLessonId; }) || allLessons[0];
        if (!l) return;
        var playBtn = videoBox.querySelector(".video-player__play");
        if (isPlaying) {
          stopVideo();
          return;
        }
        isPlaying = true;
        if (playBtn) {
          playBtn.innerHTML = (window.THPIcons && typeof window.THPIcons.svg === "function")
            ? window.THPIcons.svg("pause", { size: 22, strokeWidth: 1.5, className: "thp-icon--video" })
            : '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></svg>';
        }
        var dur = (l.video && l.video.duration) || l.duration || "10:00";
        playTimer = setInterval(function () {
          elapsedSec++;
          var mm = String(Math.floor(elapsedSec / 60)).padStart(2, "0");
          var ss = String(elapsedSec % 60).padStart(2, "0");
          if (videoTime) videoTime.textContent = mm + ":" + ss + " / " + dur + " • Đang phát";
        }, 1000);
      });
    }

    [prevBtn, nextBtn].forEach(function (btn) {
      if (!btn) return;
      btn.addEventListener("click", function (e) {
        var targetId = btn.getAttribute("data-nav-lesson");
        var targetHref = btn.getAttribute("data-nav-href");
        if (targetId) {
          e.preventDefault();
          renderLesson(targetId, false);
          if (centerScrollEl) centerScrollEl.scrollTo({ top: 0, behavior: "smooth" });
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (targetHref) {
          e.preventDefault();
          window.location.href = targetHref;
        }
      });
    });

    /* Trạng thái #state-chapter-list — danh sách toàn bộ 5 chương & 38 bài học */
    var chapterState = document.getElementById("state-chapter-list");
    var chSearch = document.getElementById("lesson-search");
    var chFilterBtns = chapterState ? chapterState.querySelectorAll(".filter-row a, .filter-row button") : [];
    var chFilter = "all";

    var dynamicChaptersWrap = document.getElementById("deepcs-all-chapters-list");
    if (chapterState && !dynamicChaptersWrap) {
      var innerStack = chapterState.querySelector(".stack");
      if (innerStack) {
        var oldCards = innerStack.querySelectorAll(".chapter-card");
        dynamicChaptersWrap = document.createElement("div");
        dynamicChaptersWrap.id = "deepcs-all-chapters-list";
        dynamicChaptersWrap.className = "stack";
        dynamicChaptersWrap.style.gap = "var(--sp-4)";
        if (oldCards.length) {
          innerStack.insertBefore(dynamicChaptersWrap, oldCards[0]);
          oldCards.forEach(function (c) { c.remove(); });
        } else {
          innerStack.appendChild(dynamicChaptersWrap);
        }
      }
    }

    function renderChapterListState() {
      if (!dynamicChaptersWrap) return;
      var done = S.load("completedLessons") || [];
      var q = (chSearch ? chSearch.value : "").trim().toLowerCase();
      var isOcean = getMode() === "ocean";

      var activeLessonObj = allLessons.find(function (l) { return l.id === currentLessonId; });
      var activeChId = activeLessonObj ? activeLessonObj.chapterId : "";

      dynamicChaptersWrap.innerHTML = allChapters.map(function (ch, idx) {
        var chId = ch.id || ("ch" + (idx + 1));
        var st = getChapterStatusSafe(chId);
        var isAccessible = isChapterAccessibleInContext(chId, curriculum, activeChId);
        var ocean = OCEAN_META[chId] || OCEAN_META.ch1;
        var chLessons = allLessons.filter(function (l) { return l.chapterId === chId; });
        var chDone = chLessons.filter(function (l) { return done.indexOf(l.id) !== -1; }).length;

        var filtered = chLessons.filter(function (l) {
          var isDone = done.indexOf(l.id) !== -1;
          if (chFilter === "done" && !isDone) return false;
          if (chFilter === "todo" && isDone) return false;
          if (q && (l.title + " " + (l.summary || "") + " " + ch.title).toLowerCase().indexOf(q) === -1) return false;
          return true;
        });

        if (q && !filtered.length) return "";

        var heading = isOcean
          ? (ch.title + " • " + ocean.range)
          : ch.title;

        if (!isAccessible) {
          return (
            '<section class="chapter-card chapter-card--locked">' +
              '<div class="d-flex justify-content-between align-items-center flex-wrap" style="gap:var(--sp-3);">' +
                '<div class="stack" style="gap:4px;">' +
                  '<h2 class="chapter-card__title">' + esc(heading) + "</h2>" +
                  '<p class="chapter-card__desc">Chưa mở • Hoàn thành chương trước hoặc làm bài miễn trừ 3 phút (' + chLessons.length + " bài giảng).</p>" +
                "</div>" +
                '<button type="button" class="btn btn--secondary btn--sm" data-unlock-ch="' + esc(chId) + '">Mở khóa 3 phút</button>' +
              "</div>" +
            "</section>"
          );
        }

        var rowsHtml = filtered.length
          ? filtered.map(function (l, i) {
              var isDone = done.indexOf(l.id) !== -1;
              var num = String(l.order || (i + 1)).padStart(2, "0");
              var depthTag = isOcean && l.depth ? ' <span class="mono text-muted">' + esc(l.depth) + "</span>" : "";
              return (
                '<div class="lesson-row">' +
                  '<span class="lesson-row__num">' + esc(num) + "</span>" +
                  '<span class="lesson-row__title">' + esc(l.title) + depthTag + "</span>" +
                  '<span class="badge ' + (isDone ? "badge--info" : "badge--warning") + '">' + (isDone ? "Đã học" : "Chưa học") + "</span>" +
                  '<a class="btn ' + (l.id === currentLessonId ? "btn--primary" : "btn--secondary") + ' btn--sm" href="#" data-open-lesson-id="' + esc(l.id) + '">' + (isDone ? "Ôn lại" : "Học ngay") + "</a>" +
                "</div>"
              );
            }).join("")
          : '<p class="text-secondary" style="padding:8px 0;">Không có bài giảng khớp bộ lọc trong chương này.</p>';

        return (
          '<section class="chapter-card">' +
            '<div class="d-flex justify-content-between align-items-center flex-wrap" style="gap:var(--sp-2);">' +
              '<h2 class="chapter-card__title">' + esc(heading) + "</h2>" +
              (st.status === "exempted" ? '<span class="badge badge--teal">Miễn trừ</span>' : "") +
            "</div>" +
            '<p class="chapter-card__desc">' + chDone + "/" + chLessons.length + " bài giảng hoàn thành" +
              (isOcean ? (" • " + ocean.zone) : "") +
            "</p>" +
            '<div class="stack" style="gap:var(--sp-1);">' + rowsHtml + "</div>" +
            '<a class="btn btn--primary btn--sm chapter-card__cta" href="student-quiz.html?quiz=quiz-' + encodeURIComponent(chId) + '">' +
              (isOcean ? ("Thử thách cuối tầng " + (idx + 1)) : ("Làm kiểm tra cuối chương " + (idx + 1))) +
            "</a>" +
          "</section>"
        );
      }).join("");
    }

    if (chSearch) chSearch.addEventListener("input", renderChapterListState);
    chFilterBtns.forEach(function (btn, i) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        chFilter = i === 1 ? "todo" : i === 2 ? "done" : "all";
        chFilterBtns.forEach(function (b, bi) {
          b.classList.toggle("is-on", bi === i);
          b.setAttribute("aria-pressed", bi === i ? "true" : "false");
        });
        renderChapterListState();
      });
    });

    if (dynamicChaptersWrap) {
      dynamicChaptersWrap.addEventListener("click", function (e) {
        var openBtn = e.target.closest("[data-open-lesson-id]");
        if (openBtn) {
          e.preventDefault();
          window.location.hash = "";
          renderLesson(openBtn.getAttribute("data-open-lesson-id"), false);
          return;
        }
        var unlockBtn = e.target.closest("[data-unlock-ch]");
        if (unlockBtn) {
          e.preventDefault();
          openLockedChapterModal(unlockBtn.getAttribute("data-unlock-ch"), curriculum, function () {
            renderChapterListState();
            drawerCtrl.render(curriculum, { page: "lesson", chapterId: (allLessons.find(function (l) { return l.id === currentLessonId; }) || {}).chapterId || "ch1", lessonId: currentLessonId });
          });
        }
      });
    }

    function loadAndInit(mode, isSwitch) {
      loadStudentCurriculum(mode).then(function (data) {
        curriculum = data;
        allChapters = (data.chapters && data.chapters.length) ? data.chapters : S.load("chapters");
        allLessons = (data.lessons && data.lessons.length) ? data.lessons : S.load("lessons");

        if (!isSwitch) {
          var resolvedByLesson = reqLessonId ? resolveChapterOrStationLessonId(reqLessonId, allLessons, curriculum) : null;
          var resolvedByChapter = (!resolvedByLesson && reqChapterId) ? resolveChapterOrStationLessonId(reqChapterId, allLessons, curriculum) : null;
          if (resolvedByLesson) {
            currentLessonId = resolvedByLesson;
          } else if (resolvedByChapter) {
            currentLessonId = resolvedByChapter;
          } else {
            var ch1Lessons = allLessons.filter(function (l) { return l.chapterId === "ch1"; });
            currentLessonId = ch1Lessons.length ? ch1Lessons[ch1Lessons.length - 1].id : (allLessons[0] ? allLessons[0].id : null);
          }
        }
        renderLesson(currentLessonId, isSwitch, true);
      });
    }

    loadAndInit(getMode(), false);
    window.addEventListener("thp:modechange", function (e) {
      loadAndInit((e && e.detail && e.detail.mode) || getMode(), true);
    });
  }

  function shortSoftwareLabel(raw) {
    var s = String(raw || "Office").trim();
    var low = s.toLowerCase();
    if (low.indexOf("ai văn phòng") !== -1 || /\bai\b/.test(low) || low.indexOf("chatgpt") !== -1 || low.indexOf("copilot") !== -1) {
      return "AI Văn phòng";
    }
    if (low.indexOf("nghị định 13") !== -1 || low.indexOf("bảo mật") !== -1 || low.indexOf("an toàn") !== -1) {
      return "An toàn dữ liệu";
    }
    if (low.indexOf("word") !== -1 && low.indexOf("excel") !== -1 && low.indexOf("powerpoint") !== -1) return "Office 365";
    if (low.indexOf("word") !== -1 && low.indexOf("excel") !== -1) return "Word & Excel";
    if (low.indexOf("word") !== -1 && low.indexOf("pdf") !== -1) return "Word & PDF";
    if (low.indexOf("word") !== -1) return "Word";
    if (low.indexOf("excel") !== -1) return "Excel";
    if (low.indexOf("powerpoint") !== -1) return "PowerPoint";
    if (low.indexOf("devtools") !== -1) return "DevTools";
    if (low.indexOf("task manager") !== -1 || low.indexOf("windows settings") !== -1) return "Hệ điều hành";
    if (low.indexOf("file explorer") !== -1 || low.indexOf("7-zip") !== -1) return "Quản lý tệp";
    if (low.indexOf("ipconfig") !== -1 || low.indexOf("nslookup") !== -1) return "Mạng / CLI";
    if (low.indexOf("powershell") !== -1 || low.indexOf("terminal") !== -1 || low.indexOf("bash") !== -1) return "Terminal";
    if (low.indexOf("gmail") !== -1 || low.indexOf("outlook") !== -1 || low.indexOf("trello") !== -1) return "Công sở số";
    if (low.indexOf("trình duyệt") !== -1 || low.indexOf("bảng tính") !== -1) return "An toàn dữ liệu";
    if (low.indexOf("google search") !== -1 || low.indexOf("onedrive") !== -1) return "Cloud & Tìm kiếm";
    if (low.indexOf("bitwarden") !== -1 || low.indexOf("authenticator") !== -1) return "Bảo mật / 2FA";
    if (low.indexOf("draw.io") !== -1 || low.indexOf("mermaid") !== -1 || low.indexOf("python") !== -1) return "Lưu đồ / Python";
    return s.length > 22 ? s.slice(0, 20).trim() + "…" : s;
  }

  var PRACTICE_LESSON_MAP = {
    "TH-W01": "ch1-01",
    "TH-W02": "ch1-02",
    "TH-W03": "ch1-03",
    "TH-W04": "ch1-04",
    "TH-W05": "ch1-09",
    "TH-E01": "ch1-05",
    "TH-E02": "ch1-07",
    "TH-E03": "ch1-10",
    "TH-E04": "ch1-11",
    "TH-P01": "ch1-08",
    "TH-AI01": "ch1-12",
    "TH-OS01": "ch2-03",
    "TH-OS02": "ch2-04",
    "TH-OS03": "ch2-05",
    "TH-NET01": "ch3-05",
    "TH-NET02": "ch3-04",
    "TH-NET03": "ch3-06",
    "TH-NET04": "ch3-07",
    "TH-SEC01": "ch4-03",
    "TH-SEC02": "ch4-05",
    "TH-SEC03": "ch4-06",
    "TH-ALG01": "ch5-02",
    "TH-ALG02": "ch5-04",
    "TH-ALG03": "ch5-06"
  };

  function resolvePracticeLessonId(p) {
    if (!p) return "ch1-01";
    if (p.lessonId) return String(p.lessonId).trim();
    var pid = String(p.id || "").trim().toUpperCase();
    if (PRACTICE_LESSON_MAP[pid]) return PRACTICE_LESSON_MAP[pid];
    return (p.chapterId || "ch1") + "-01";
  }

  var FALLBACK_SAMPLES_MANIFEST = {
    "TH-W04": [
      {
        name: "Danh sách 10 sinh viên nguồn Mail Merge (.csv)",
        file: "TH-W04_DanhSach_SinhVien.csv",
        desc: "Bảng nguồn UTF-8 gồm 10 sinh viên sẵn sàng trộn thư Word."
      }
    ],
    "TH-W05": [
      {
        name: "Văn bản thỏa thuận phiên bản gốc v1 (.txt)",
        file: "TH-W05_BaoCao_v1.txt",
        desc: "Bản dự thảo gốc gửi đối tác để đối chiếu Compare & Track Changes."
      },
      {
        name: "Văn bản thỏa thuận phiên bản đối tác sửa v2 (.txt)",
        file: "TH-W05_BaoCao_v2.txt",
        desc: "Bản đối tác chỉnh sửa ngầm 3 điều khoản không bật Track Changes."
      }
    ],
    "TH-E01": [
      {
        name: "Bảng điểm mẫu 10 sinh viên (.csv)",
        file: "TH-E01_BangDiem_Mau.csv",
        desc: "Dữ liệu 10 sinh viên với cột QT, GK, CK để thực hành ROUND, IF và COUNTIF."
      }
    ],
    "TH-E02": [
      {
        name: "Dữ liệu doanh thu 16 chuyến / khu vực (.csv)",
        file: "TH-E02_DoanhThu_Mau.csv",
        desc: "16 bản ghi theo quý dùng mã chuẩn 2 ký tự (NT, CD, PQ, CL, LY)."
      }
    ],
    "TH-E03": [
      {
        name: "Bảng đơn hàng bẩn & danh mục mã sản phẩm (.csv)",
        file: "TH-E03_DonHang_Mau.csv",
        desc: "14 dòng đơn hàng bẩn kèm bảng tra 5 mã sản phẩm chuẩn."
      }
    ],
    "TH-E04": [
      {
        name: "Dữ liệu chi nhánh Quý 1 — bản bẩn (.csv)",
        file: "TH-E04_ChiNhanh_Q1.csv",
        desc: "Tệp CSV Quý 1/2026 để thực hành làm sạch và gộp Power Query."
      },
      {
        name: "Dữ liệu chi nhánh Quý 2 — kiểm thử Refresh All (.csv)",
        file: "TH-E04_ChiNhanh_Q2.csv",
        desc: "Tệp CSV Quý 2/2026 để kiểm chứng Refresh All trên Dashboard."
      }
    ],
    "TH-AI01": [
      {
        name: "Bảng 5 nhân sự chứa PII cần ẩn danh (.csv)",
        file: "TH-AI01_NhanSu_CoPII.csv",
        desc: "Bảng 5 nhân sự giả lập có Ho_Ten, CCCD, So_DT để thực hành ẩn danh PII."
      }
    ],
    "TH-SEC02": [
      {
        name: "Mẫu email Phishing kèm Header SMTP đối chứng (.txt)",
        file: "TH-SEC02_Email_Mau.txt",
        desc: "Email #01 Phishing (SPF/DMARC fail) và Email #02 chính thống để giám định."
      }
    ],
    "TH-SEC03": [
      {
        name: "Dữ liệu nhân sự & phân loại bảo mật 4 cấp (.csv)",
        file: "TH-SEC03_NhanSu_AnDanh.csv",
        desc: "Dữ liệu giả lập đủ 4 cấp bảo mật để lập Redaction Log và ẩn danh PII."
      }
    ]
  };

  var samplesManifestPromise = null;
  function loadSamplesManifest() {
    if (samplesManifestPromise) return samplesManifestPromise;
    samplesManifestPromise = fetch("../assets/samples/manifest.json", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : FALLBACK_SAMPLES_MANIFEST; })
      .then(function (data) {
        return (data && typeof data === "object") ? data : FALLBACK_SAMPLES_MANIFEST;
      })
      .catch(function () { return FALLBACK_SAMPLES_MANIFEST; });
    return samplesManifestPromise;
  }

  function formatAttachmentSize(bytes) {
    var n = Number(bytes);
    if (!n || isNaN(n) || n < 0) return "";
    if (n < 1024) return n + " B";
    if (n < 1024 * 1024) return (n / 1024).toFixed(1).replace(/\.0$/, "") + " KB";
    return (n / (1024 * 1024)).toFixed(2).replace(/\.?0+$/, "") + " MB";
  }

  function renderSampleLinksHtml(items) {
    return items.map(function (it) {
      var file = String(it.file || "").trim();
      var href = "../assets/samples/" + encodeURIComponent(file);
      return (
        '<a class="practice-sample-item" href="' + href + '" download="' + esc(file) + '">' +
          '<span class="practice-sample-item__main">' +
            '<strong class="practice-sample-item__name">' + esc(it.name || file) + "</strong>" +
            (it.desc ? '<span class="practice-sample-item__desc">' + esc(it.desc) + "</span>" : "") +
          "</span>" +
          '<span class="practice-sample-item__cta">Tải về</span>' +
        "</a>"
      );
    }).join("");
  }

  function normalizePracticeRecord(p) {
    var steps = (Array.isArray(p.steps) ? p.steps : []).map(function (st, i) {
      return {
        type: st.actionType || st.type || ("Bước " + (i + 1)),
        text: stripEmoji(st.instruction || st.text || "")
      };
    });
    return {
      id: p.id,
      chapterId: p.chapterId || "ch1",
      lessonId: p.lessonId || "",
      skillGroup: p.skillGroup || "",
      sandboxType: p.sandboxType || "",
      chapter: p.chapter || CHAPTER_NAMES[p.chapterId || "ch1"] || "Chương 1 • Tin học văn phòng",
      software: p.software || "Office",
      shortSoftware: shortSoftwareLabel(p.software || "Office"),
      title: stripEmoji(p.title || p.id),
      desc: stripEmoji(p.description || p.desc || ""),
      due: p.due || "30/11/2026",
      status: p.status || "open",
      estimatedMinutes: p.estimatedMinutes || 30,
      steps: steps.length ? steps : [{ type: "Thực hiện", text: "Hoàn thành các thao tác theo yêu cầu của đề bài." }],
      deliverable: p.deliverable || "",
      rubric: Array.isArray(p.rubric) ? p.rubric : [],
      contentHtml: p.contentHtml || ""
    };
  }

  /* ---------- 3. Phòng học Thực hành (student-practice-do.html) ---------- */
  function initStudentPracticeDo() {
    var panel = document.querySelector(".practice-panel");
    var work = document.querySelector(".practice-work");
    if (!panel || !work) return;

    var S = window.THPStore;
    var params = new URLSearchParams(window.location.search);
    var reqPid = params.get("id") || "";
    var reqCh = String(params.get("chapter") || "").toLowerCase().trim();
    if (/^[1-5]$/.test(reqCh)) reqCh = "ch" + reqCh;
    var activePracticeId = reqPid;
    var mergedPractices = [];
    var stepChecks = [];
    var stepNotes = [];
    var attachedFile = { name: "", size: 0 };
    var sandboxSummary = "";
    var focusedStepIdx = null;
    var practice = null;
    var curriculumData = null;

    var drawerCtrl = createClassroomDrawerController({});

    var eyebrow = document.getElementById("practice-eyebrow") || document.querySelector(".page-default .page-head__eyebrow");
    var titleEl = document.getElementById("practice-title") || document.querySelector(".page-default .page-title");
    var subEl = document.getElementById("practice-sub") || document.querySelector(".page-default .page-sub");
    var briefLink = document.getElementById("practice-view-brief-link");
    var progHead = document.getElementById("practice-prog-label") || document.querySelector(".page-default .cr-stage > .prog-row .prog-row__head span:first-child");
    var progVal = document.getElementById("practice-prog-val") || document.querySelector(".page-default .cr-stage > .prog-row .prog-row__value");
    var progFill = document.getElementById("practice-prog-fill") || document.querySelector(".page-default .cr-stage > .prog-row .prog-row__fill");
    var curBadge = document.getElementById("practice-cur-badge") || work.querySelector(".step-current .badge");
    var curTitle = document.getElementById("practice-cur-title") || work.querySelector(".step-current__title");
    var curDesc = document.getElementById("practice-cur-desc") || work.querySelector(".step-current__desc");
    var sandboxMount = document.getElementById("practice-sandbox-mount");
    var doneAlert = document.getElementById("practice-done-alert") || work.querySelector(".alert--success");

    var panelDesc = document.getElementById("practice-panel-desc");
    var stepsWrap = document.getElementById("practice-steps-list");
    var samplesBox = document.getElementById("practice-samples-box");
    var samplesList = document.getElementById("practice-samples-list");
    var fileInput = document.getElementById("practice-file-input");
    var fileNameEl = document.getElementById("practice-file-name");
    var savedAlert = document.getElementById("practice-saved-alert");
    var saveBtn = document.getElementById("practice-save-btn") || panel.querySelector(".practice-actions a.btn--secondary, .practice-actions button.btn--secondary");
    var submitOpenBtn = document.getElementById("practice-submit-open-btn");

    var confirmEyebrow = document.getElementById("confirm-eyebrow") || document.querySelector("[data-confirm-eyebrow]");
    var confirmSub = document.getElementById("confirm-sub") || document.querySelector("[data-confirm-sub]");
    var confirmTitle = document.getElementById("confirm-title") || document.querySelector("[data-confirm-title]");
    var confirmList = document.getElementById("confirm-list") || document.querySelector("[data-confirm-list]") || document.querySelector(".confirm-summary__list");
    var confirmAttach = document.getElementById("confirm-attachment") || document.querySelector("[data-confirm-attachment]");
    var submitConfirmLink = document.getElementById("confirm-submit-btn") || document.querySelector("[data-confirm-submit]") || document.querySelector('#state-confirm a[href*="student-submission-result"]');

    var failSub = document.getElementById("fail-sub");
    var failTitle = document.getElementById("fail-title");
    var failRetryBtn = document.getElementById("fail-retry-btn");

    var prevBtn = document.getElementById("cr-prev-btn");
    var nextBtn = document.getElementById("cr-next-btn");
    var footerMeta = document.getElementById("cr-footer-meta");
    var practiceLabMount = document.getElementById("lesson-interactive-lab");

    if (!stepsWrap) {
      stepsWrap = document.createElement("div");
      stepsWrap.id = "practice-steps-list";
      stepsWrap.className = "stack";
      stepsWrap.style.gap = "var(--sp-3)";
      var oldSteps = panel.querySelectorAll(".pstep");
      if (oldSteps.length) {
        oldSteps[0].parentNode.insertBefore(stepsWrap, oldSteps[0]);
        oldSteps.forEach(function (el) { el.remove(); });
      } else {
        panel.appendChild(stepsWrap);
      }
    }

    var EMPTY_BLOCK_MSG = "Hãy hoàn thành ít nhất 1 bước thao tác trên Sandbox bên trái trước khi nộp bài";

    function persistSteps() {
      if (!practice) return;
      var map = S.load("practiceSteps") || {};
      map[practice.id] = stepChecks.slice();
      S.save("practiceSteps", map);
    }

    function updateFooterButtons() {
      if (!practice || !mergedPractices.length) return;
      var chPractices = mergedPractices.filter(function (p) { return p.chapterId === practice.chapterId; });
      if (!chPractices.length) chPractices = mergedPractices;
      var idx = chPractices.findIndex(function (p) { return p.id === practice.id; });
      if (footerMeta) footerMeta.textContent = "Thực hành • " + practice.id + " (" + (idx + 1) + "/" + chPractices.length + " trong chương)";
      if (prevBtn) {
        if (idx > 0) {
          prevBtn.textContent = "Bài trước";
          prevBtn.setAttribute("data-nav-practice", chPractices[idx - 1].id);
          prevBtn.setAttribute("href", "student-practice-do.html?id=" + encodeURIComponent(chPractices[idx - 1].id));
        } else {
          prevBtn.textContent = "Về đề bài";
          prevBtn.removeAttribute("data-nav-practice");
          prevBtn.setAttribute("href", "student-practice-detail.html?id=" + encodeURIComponent(practice.id));
        }
      }
      if (nextBtn) {
        if (idx >= 0 && idx < chPractices.length - 1) {
          nextBtn.textContent = "Bài tiếp theo";
          nextBtn.setAttribute("data-nav-practice", chPractices[idx + 1].id);
          nextBtn.setAttribute("href", "student-practice-do.html?id=" + encodeURIComponent(chPractices[idx + 1].id));
        } else {
          nextBtn.textContent = "Làm kiểm tra";
          nextBtn.removeAttribute("data-nav-practice");
          nextBtn.setAttribute("href", "student-quiz.html?quiz=quiz-" + encodeURIComponent(practice.chapterId));
        }
      }
    }

    [prevBtn, nextBtn].forEach(function (btn) {
      if (!btn) return;
      btn.addEventListener("click", function (e) {
        var pid = btn.getAttribute("data-nav-practice");
        if (pid) {
          e.preventDefault();
          selectPractice(pid);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    });

    function mountSamplesForPractice() {
      if (!samplesBox || !samplesList || !practice) return;
      var pid = String(practice.id || "").toUpperCase();
      loadSamplesManifest().then(function (manifest) {
        if (!practice || String(practice.id || "").toUpperCase() !== pid) return;
        var items = Array.isArray(manifest[pid]) ? manifest[pid] : [];
        if (!items.length) {
          samplesBox.hidden = true;
          samplesList.innerHTML = "";
          return;
        }
        samplesBox.hidden = false;
        samplesList.innerHTML = renderSampleLinksHtml(items);
      });
    }

    function mountWorkspaceForPractice() {
      if (!sandboxMount || !practice) return;
      if (window.THPPracticeSandboxes && typeof window.THPPracticeSandboxes.mountPracticeWorkspace === "function") {
        window.THPPracticeSandboxes.mountPracticeWorkspace(sandboxMount, practice, {
          initialSteps: stepChecks.slice(),
          onStepVerified: function (idx, note) {
            if (!practice || idx < 0 || idx >= practice.steps.length) return;
            var wasDone = !!stepChecks[idx];
            stepChecks[idx] = true;
            if (note) stepNotes[idx] = String(note);
            persistSteps();
            renderProgressAndPanels();
            if (!wasDone) {
              S.toast(
                "Đã xác nhận bước " + (idx + 1) + "/" + practice.steps.length,
                stepNotes[idx] || practice.steps[idx].text,
                "success"
              );
            }
          },
          onStateChange: function (summaryText) {
            sandboxSummary = String(summaryText || "");
            if (confirmList && practice) updateConfirmAndFailStates();
          },
          onResetSteps: function () {
            if (!practice) return;
            stepChecks = practice.steps.map(function () { return false; });
            stepNotes = practice.steps.map(function () { return ""; });
            focusedStepIdx = null;
            sandboxSummary = "";
            persistSteps();
            renderProgressAndPanels();
            S.toast("Đã làm mới toàn bộ bài thực hành", "Tiến độ Sandbox đã được đặt lại về 0/" + practice.steps.length + " mốc.", "info");
          }
        });
      } else {
        sandboxMount.innerHTML =
          '<div class="alert alert--info">' +
            '<p class="alert__title">Không gian thực hành đang khởi tạo</p>' +
            '<p class="alert__text">Vui lòng tải lại trang nếu khung thực hành chưa hiển thị.</p>' +
          "</div>";
      }
    }

    function mountInteractiveLabForPractice() {
      if (!practiceLabMount || !practice) return;
      var existingToggle = document.getElementById("practice-lab-toggle-bar");
      if (existingToggle) existingToggle.remove();
      if (!window.THPLabs || typeof window.THPLabs.mount !== "function") {
        practiceLabMount.hidden = true;
        practiceLabMount.innerHTML = "";
        return;
      }
      var pracLid = resolvePracticeLessonId(practice);
      var hasPracLab = typeof window.THPLabs.hasLabForLesson === "function"
        ? window.THPLabs.hasLabForLesson(pracLid, practice.chapterId)
        : false;
      if (!hasPracLab) {
        practiceLabMount.hidden = true;
        practiceLabMount.innerHTML = "";
        return;
      }
      practiceLabMount.hidden = true;
      practiceLabMount.innerHTML = "";

      var toggleBar = document.createElement("div");
      toggleBar.id = "practice-lab-toggle-bar";
      toggleBar.className = "thp-lab-collapse-bar";
      toggleBar.innerHTML =
        '<div class="thp-lab-collapse-bar__meta">' +
          '<span class="thp-lab-collapse-bar__title">Mô phỏng lý thuyết bổ trợ</span>' +
          '<span class="thp-lab-collapse-bar__sub">Mở lại mô phỏng khái niệm của bài giảng liên quan nếu bạn muốn ôn nhanh.</span>' +
        "</div>" +
        '<button type="button" class="btn btn--secondary btn--sm" data-toggle-extra-lab aria-expanded="false">Xem mô phỏng</button>';
      practiceLabMount.parentNode.insertBefore(toggleBar, practiceLabMount);

      var mountedOnce = false;
      var tBtn = toggleBar.querySelector("[data-toggle-extra-lab]");
      if (tBtn) {
        tBtn.addEventListener("click", function () {
          var isOpen = !practiceLabMount.hidden;
          if (!isOpen && !mountedOnce) {
            mountedOnce = true;
            try {
              window.THPLabs.mount(practiceLabMount, {
                lessonId: pracLid,
                chapterId: practice.chapterId,
                mode: getMode()
              });
            } catch (err) {
              practiceLabMount.hidden = true;
              return;
            }
          }
          practiceLabMount.hidden = isOpen;
          tBtn.setAttribute("aria-expanded", isOpen ? "false" : "true");
          tBtn.textContent = isOpen ? "Xem mô phỏng" : "Ẩn mô phỏng";
        });
      }
    }

    function updateConfirmAndFailStates() {
      if (!practice) return;
      var total = practice.steps.length;
      var doneCount = stepChecks.filter(Boolean).length;
      var pct = total ? Math.round((doneCount / total) * 100) : 0;
      var canSubmit = doneCount >= 1 && !!attachedFile.name;
      var sandboxScore5 = total ? Math.round((doneCount / total) * 50) / 10 : 0;
      var sizeStr = formatAttachmentSize(attachedFile.size);

      if (confirmEyebrow) {
        confirmEyebrow.textContent = "Kiểm tra trước khi gửi • " + practice.id;
      }
      if (confirmSub) {
        confirmSub.textContent = canSubmit
          ? (practice.id + " • " + practice.title + " • Hệ số 50/50 (Sandbox " + sandboxScore5.toFixed(1) + "/5.0đ + Tệp nộp GV chấm /5.0đ)")
          : (doneCount < 1 ? EMPTY_BLOCK_MSG + "." : "Vui lòng đính kèm tệp bài làm để tính 50% điểm bài nộp.");
      }
      if (confirmTitle) {
        confirmTitle.textContent = canSubmit
          ? ("Thực hành Sandbox: " + sandboxScore5.toFixed(1) + "/5.0đ (" + doneCount + "/" + total + " mốc) + Tệp nộp chờ GV chấm (/5.0đ)")
          : (doneCount < 1
              ? ("Chưa có bước thực hành nào được xác nhận (0/" + total + " bước)")
              : "Chưa đính kèm tệp bài làm (bắt buộc 50% điểm)");
      }
      if (confirmList) {
        var lines = practice.steps.map(function (st, i) {
          var mark = stepChecks[i] ? "[✓] " : "[ ] ";
          var extra = stepChecks[i] && stepNotes[i] ? (" — " + stepNotes[i]) : "";
          return mark + "Bước " + (i + 1) + ": " + st.text + extra;
        });
        if (sandboxSummary) {
          lines.push("\nNhật ký thao tác Sandbox: " + sandboxSummary);
        }
        confirmList.textContent = lines.join("\n");
      }
      if (confirmAttach) {
        if (attachedFile.name) {
          confirmAttach.hidden = false;
          confirmAttach.textContent = "Tệp đính kèm: " + attachedFile.name + (sizeStr ? (" (" + sizeStr + ")") : "");
        } else {
          confirmAttach.hidden = true;
          confirmAttach.textContent = "";
        }
      }
      if (submitConfirmLink) {
        submitConfirmLink.classList.toggle("is-locked", !canSubmit);
        submitConfirmLink.setAttribute("aria-disabled", canSubmit ? "false" : "true");
        submitConfirmLink.setAttribute("href", "student-submission-result.html?id=" + encodeURIComponent(practice.id) + "#state-waiting");
      }

      if (failSub) {
        failSub.textContent = practice.id + " • " + practice.title + " • " + doneCount + "/" + total + " bước đã lưu";
      }
      if (failTitle) {
        failTitle.textContent = "Đã giữ an toàn " + doneCount + "/" + total + " bước của bài " + practice.id;
      }
      if (failRetryBtn) {
        failRetryBtn.classList.toggle("is-locked", !canSubmit);
        failRetryBtn.setAttribute("aria-disabled", canSubmit ? "false" : "true");
        failRetryBtn.setAttribute("href", "student-submission-result.html?id=" + encodeURIComponent(practice.id) + "#state-waiting");
      }
    }

    function renderProgressAndPanels() {
      if (!practice) return;
      var total = practice.steps.length;
      var doneCount = stepChecks.filter(Boolean).length;
      var pct = total ? Math.round((doneCount / total) * 100) : 0;
      var nextIdx = stepChecks.indexOf(false);
      var activeIdx = (focusedStepIdx !== null && focusedStepIdx >= 0 && focusedStepIdx < total)
        ? focusedStepIdx
        : (nextIdx === -1 ? total - 1 : nextIdx);
      var sandboxScore5 = total ? Math.round((doneCount / total) * 50) / 10 : 0;
      var hasFile = !!attachedFile.name;
      var canSubmit = doneCount >= 1 && hasFile;

      document.title = practice.id + " • " + practice.title + " • TinHocPortal";

      if (eyebrow) eyebrow.textContent = practice.id + " • " + practice.shortSoftware + " • " + practice.estimatedMinutes + " phút • Hệ số 50/50";
      if (titleEl) titleEl.textContent = practice.title;
      if (subEl) subEl.textContent = practice.chapter + " • Sandbox: " + sandboxScore5.toFixed(1) + "/5.0đ (" + doneCount + "/" + total + " mốc) + Tệp nộp: chờ chấm (/5.0đ)";
      if (briefLink) briefLink.setAttribute("href", "student-practice-detail.html?id=" + encodeURIComponent(practice.id));
      if (progHead) progHead.textContent = "Thực hành Sandbox: " + doneCount + "/" + total + " mốc (" + sandboxScore5.toFixed(1) + "/5.0 điểm)";
      if (progVal) progVal.textContent = pct + "%";
      if (progFill) progFill.style.width = pct + "%";

      var sbScoreEl = document.getElementById("practice-sb-score");
      var fileScoreNoteEl = document.getElementById("practice-file-score-note");
      if (sbScoreEl) sbScoreEl.textContent = sandboxScore5.toFixed(1) + " / 5.0đ";
      if (fileScoreNoteEl) {
        fileScoreNoteEl.textContent = hasFile ? "Đã đính kèm (GV chấm /5.0đ)" : "Chưa đính kèm tệp";
        fileScoreNoteEl.className = "mono " + (hasFile ? "value--sky" : "text-secondary");
      }

      if (curBadge) {
        if (nextIdx === -1 && focusedStepIdx === null) {
          curBadge.textContent = "ĐÃ HOÀN THÀNH " + total + "/" + total + " BƯỚC";
          curBadge.className = "badge badge--success";
        } else if (stepChecks[activeIdx]) {
          curBadge.textContent = "BƯỚC " + (activeIdx + 1) + " • ĐÃ XÁC NHẬN";
          curBadge.className = "badge badge--success";
        } else {
          curBadge.textContent = "BƯỚC " + (activeIdx + 1) + "/" + total + " • CẦN THỰC HIỆN";
          curBadge.className = "badge badge--info";
        }
      }
      if (curTitle) curTitle.textContent = practice.steps[activeIdx].text;
      if (curDesc) {
        if (nextIdx === -1) {
          curDesc.textContent = "Bạn đã hoàn tất toàn bộ thao tác chuẩn trên Sandbox. Nhấn “Kiểm tra & nộp bài” ở bảng bên phải để gửi bài.";
        } else if (stepChecks[activeIdx]) {
          curDesc.textContent = "Bước này đã được xác nhận" + (stepNotes[activeIdx] ? (": " + stepNotes[activeIdx]) : ".") + " Tiếp tục hoàn thiện các bước còn lại trên Sandbox.";
        } else {
          curDesc.textContent = "Thực hiện trực tiếp thao tác tương ứng trên Sandbox " + practice.shortSoftware + " bên dưới để hệ thống tự động mở khóa bước này.";
        }
      }
      if (doneAlert) doneAlert.hidden = nextIdx !== -1;

      if (panelDesc) {
        panelDesc.textContent = "Hoàn thành thao tác thật trên Sandbox bên trái để hệ thống tự động xác nhận từng bước (nhấn vào bước để xem gợi ý).";
      }

      stepsWrap.innerHTML = practice.steps.map(function (st, i) {
        var isDone = !!stepChecks[i];
        var isCur = i === (nextIdx === -1 ? -1 : nextIdx);
        var cls = "pstep pstep--interactive" + (isDone ? " pstep--done pstep--verified" : isCur ? " pstep--current pstep--locked" : " pstep--locked");
        var statusTxt = isDone ? "Đã xác nhận" : (isCur ? "Đang chờ thao tác" : "Chưa mở khóa");
        var markerTxt = isDone ? "✓" : String(i + 1);
        return (
          '<button type="button" class="' + cls + '" data-step-focus="' + i + '" aria-label="Bước ' + (i + 1) + " — " + statusTxt + '">' +
            '<span class="pstep__marker" aria-hidden="true">' + markerTxt + "</span>" +
            '<span class="pstep__body">' +
              '<span class="pstep__text">' + esc(st.text) + "</span>" +
              '<span class="pstep__meta">' +
                '<span class="pstep__status">' + statusTxt + "</span>" +
                (isDone && stepNotes[i] ? '<span class="pstep__note"> • ' + esc(stepNotes[i]) + "</span>" : "") +
              "</span>" +
            "</span>" +
          "</button>"
        );
      }).join("");

      if (fileNameEl) {
        if (attachedFile.error) {
          fileNameEl.textContent = "⚠ " + attachedFile.error;
          fileNameEl.classList.remove("is-attached");
          fileNameEl.style.color = "#dc2626";
        } else if (attachedFile.name) {
          var fSize = formatAttachmentSize(attachedFile.size);
          fileNameEl.textContent = "✓ Đã đính kèm: " + attachedFile.name + (fSize ? (" (" + fSize + ")") : "");
          fileNameEl.classList.add("is-attached");
          fileNameEl.style.color = "";
        } else {
          var reqSpec = S.getPracticeFileSpec ? S.getPracticeFileSpec(practice) : null;
          fileNameEl.textContent = reqSpec ? ("Chưa chọn tệp • Yêu cầu: " + reqSpec.label) : "Chưa chọn tệp đính kèm.";
          fileNameEl.classList.remove("is-attached");
          fileNameEl.style.color = "";
        }
      }

      if (savedAlert) {
        if (doneCount < 1) {
          savedAlert.className = "alert alert--warning practice-lock-hint";
          savedAlert.innerHTML =
            '<p class="alert__title">Chưa hoàn thành thực hành Sandbox</p>' +
            '<p class="alert__text">' + EMPTY_BLOCK_MSG + " (chiếm 50% điểm — tối đa 5.0đ).</p>";
        } else if (!hasFile) {
          savedAlert.className = "alert alert--warning practice-lock-hint";
          savedAlert.innerHTML =
            '<p class="alert__title">Thiếu tệp bài làm (50% điểm còn lại)</p>' +
            '<p class="alert__text">Đã ghi nhận ' + sandboxScore5.toFixed(1) + '/5.0đ từ Sandbox. Vui lòng đính kèm tệp bài làm ở trên để nộp bài và tính đủ thang 10.</p>';
        } else {
          savedAlert.className = "alert alert--success";
          savedAlert.innerHTML =
            '<p class="alert__title">Sẵn sàng nộp bài (Hệ số 50/50)</p>' +
            '<p class="alert__text">Sandbox: ' + sandboxScore5.toFixed(1) + '/5.0đ • Tệp bài làm đã đính kèm (GV chấm tối đa 5.0đ).</p>';
        }
      }

      if (submitOpenBtn) {
        submitOpenBtn.classList.toggle("is-locked", !canSubmit);
        submitOpenBtn.setAttribute("aria-disabled", canSubmit ? "false" : "true");
        submitOpenBtn.setAttribute("title", canSubmit ? "Xem lại và nộp bài thực hành" : (doneCount < 1 ? EMPTY_BLOCK_MSG : "Vui lòng đính kèm tệp bài làm để nộp bài."));
      }

      updateConfirmAndFailStates();
      updateFooterButtons();

      if (curriculumData) {
        drawerCtrl.render(curriculumData, { page: "practice", chapterId: practice.chapterId });
      }
    }

    function selectPractice(pid) {
      var found = (pid ? mergedPractices.find(function (p) { return p.id === pid; }) : null);
      if (!found && reqCh) {
        var chList = mergedPractices.filter(function (p) { return p.chapterId === reqCh; });
        if (chList.length) {
          var s = currentStudent();
          var subs = S.load("submissions") || [];
          var firstTodo = chList.find(function (p) {
            return !subs.some(function (sub) {
              return sub.practiceId === p.id && (!s || sub.studentId === s.id || sub.studentName === s.name) && (sub.status === "graded" || sub.status === "waiting");
            });
          });
          found = firstTodo || chList[0];
        }
      }
      if (!found) {
        found = mergedPractices.find(function (p) { return p.id === "TH-W01"; }) || mergedPractices[0];
      }
      if (!found) return;
      practice = found;
      activePracticeId = found.id;
      focusedStepIdx = null;
      sandboxSummary = "";
      attachedFile = { name: "", size: 0, type: "", dataUrl: "", error: "" };
      if (fileInput) {
        fileInput.value = "";
        if (S.getPracticeFileSpec) {
          var fSpec = S.getPracticeFileSpec(practice);
          fileInput.setAttribute("accept", fSpec.accept);
          var upDesc = document.querySelector("#practice-upload-box .practice-box__desc");
          if (upDesc) {
            upDesc.innerHTML =
              "Bắt buộc đúng định dạng cho <b>" + esc(practice.id) + "</b>: " +
              fSpec.exts.map(function (x) { return "<code>" + esc(x) + "</code>"; }).join(" ") +
              " — " + esc(fSpec.desc) + " (giảng viên xem trực tiếp trên web để chấm 50% điểm).";
          }
        }
      }

      try {
        var nextUrl = window.location.pathname + "?id=" + encodeURIComponent(found.id) + (window.location.hash || "");
        if (window.history && typeof window.history.replaceState === "function") {
          window.history.replaceState(null, "", nextUrl);
        }
      } catch (e) {}

      var allStepsState = S.load("practiceSteps") || {};
      var savedSteps = allStepsState[practice.id];
      if (Array.isArray(savedSteps) && savedSteps.length === practice.steps.length) {
        stepChecks = savedSteps.map(Boolean);
      } else {
        stepChecks = practice.steps.map(function () { return false; });
      }
      stepNotes = practice.steps.map(function (_, i) {
        return stepChecks[i] ? "Đã hoàn thành trước đó" : "";
      });

      mountWorkspaceForPractice();
      mountSamplesForPractice();
      mountInteractiveLabForPractice();
      renderProgressAndPanels();
    }

    stepsWrap.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-step-focus]");
      if (!btn || !practice) return;
      var i = Number(btn.getAttribute("data-step-focus"));
      if (isNaN(i) || i < 0 || i >= practice.steps.length) return;
      focusedStepIdx = i;
      renderProgressAndPanels();

      if (sandboxMount) {
        var msBtn = sandboxMount.querySelector('[data-ws-ms="' + i + '"]');
        if (msBtn) msBtn.click();
        sandboxMount.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      if (window.THPSandboxShell && typeof window.THPSandboxShell.focusPracticeStep === "function") {
        window.THPSandboxShell.focusPracticeStep(i);
      }
      if (!stepChecks[i]) {
        S.toast("Hướng dẫn bước " + (i + 1), "Hãy thực hiện thao tác trên Sandbox bên trái để mở khóa bước này.", "info");
      }
    });

    if (fileInput) {
      fileInput.addEventListener("change", function () {
        var f = fileInput.files && fileInput.files[0];
        if (!f) {
          attachedFile = { name: "", size: 0, type: "", dataUrl: "", error: "" };
          renderProgressAndPanels();
          return;
        }
        if (S.validateSubmissionFile && practice) {
          var check = S.validateSubmissionFile(practice, f.name);
          if (!check.ok) {
            fileInput.value = "";
            attachedFile = { name: "", size: 0, type: "", dataUrl: "", error: check.message };
            S.toast("Sai định dạng tệp bài làm", check.message, "error");
            renderProgressAndPanels();
            return;
          }
        }
        attachedFile = { name: f.name, size: Number(f.size) || 0, type: f.type || "", dataUrl: "", error: "" };
        if (typeof FileReader !== "undefined") {
          var reader = new FileReader();
          reader.onload = function (ev) {
            if (attachedFile.name === f.name) {
              attachedFile.dataUrl = String(ev.target && ev.target.result || "");
            }
          };
          reader.readAsDataURL(f);
        }
        S.toast("Đã đính kèm đúng định dạng", f.name + " • Giảng viên sẽ xem được trực tiếp trên web.", "success");
        renderProgressAndPanels();
      });
    }

    if (saveBtn) {
      saveBtn.addEventListener("click", function (e) {
        e.preventDefault();
        persistSteps();
        var doneCount = stepChecks.filter(Boolean).length;
        S.toast(
          "Đã lưu tiến độ bài làm",
          practice ? (practice.id + " • " + doneCount + "/" + practice.steps.length + " bước đã được lưu lại.") : "Bạn có thể quay lại làm tiếp bất cứ lúc nào."
        );
      });
    }

    if (submitOpenBtn) {
      submitOpenBtn.addEventListener("click", function (e) {
        if (!practice) {
          e.preventDefault();
          return;
        }
        var doneCount = stepChecks.filter(Boolean).length;
        if (doneCount < 1) {
          e.preventDefault();
          S.toast("Chưa thể nộp bài trống", EMPTY_BLOCK_MSG, "warning");
          if (sandboxMount) sandboxMount.scrollIntoView({ behavior: "smooth", block: "center" });
          return;
        }
        if (!attachedFile.name) {
          e.preventDefault();
          S.toast("Thiếu tệp bài làm (50%)", "Vui lòng đính kèm tệp bài làm thật trước khi nộp để tính đủ hệ số 50/50.", "warning");
          if (fileInput) fileInput.scrollIntoView({ behavior: "smooth", block: "center" });
          return;
        }
        updateConfirmAndFailStates();
      });
    }

    function handleSubmitSubmission(e) {
      if (e) e.preventDefault();
      if (!practice) return;
      var doneCount = stepChecks.filter(Boolean).length;
      if (doneCount < 1) {
        S.toast("Chưa thể nộp bài trống", EMPTY_BLOCK_MSG, "warning");
        try { window.location.hash = ""; } catch (err) {}
        if (sandboxMount) sandboxMount.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      if (!attachedFile.name) {
        S.toast("Thiếu tệp bài làm (50%)", "Vui lòng đính kèm tệp bài làm đúng định dạng trước khi nộp để tính đủ hệ số 50/50.", "warning");
        try { window.location.hash = ""; } catch (err) {}
        if (fileInput) fileInput.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      if (S.validateSubmissionFile) {
        var subCheck = S.validateSubmissionFile(practice, attachedFile.name);
        if (!subCheck.ok) {
          S.toast("Sai định dạng tệp bài làm", subCheck.message, "error");
          try { window.location.hash = ""; } catch (err) {}
          return;
        }
      }

      persistSteps();
      var totalSteps = practice.steps.length || 1;
      var sandboxScore5 = Math.round((doneCount / totalSteps) * 50) / 10;
      var s = currentStudent() || { id: "sv-01", name: "Nguyễn Minh An", unit: "CSE122.01" };
      var subs = S.load("submissions") || [];
      var existingIdx = subs.findIndex(function (sub) {
        return sub && sub.practiceId === practice.id && (sub.studentId === s.id || sub.studentName === s.name);
      });
      var newId = "SUB-" + String(Date.now()).slice(-6);
      var reqSpecSub = S.getPracticeFileSpec ? S.getPracticeFileSpec(practice) : { label: "" };
      var inlineDataUrl = (attachedFile.dataUrl && attachedFile.dataUrl.length <= 1800000) ? attachedFile.dataUrl : "";
      var newRecord = {
        id: newId,
        studentId: s.id,
        studentName: s.name,
        classCode: s.unit || "CSE122.01",
        practiceId: practice.id,
        practiceTitle: practice.title,
        software: practice.software,
        requiredFormat: reqSpecSub.label || "",
        submittedAt: S.nowDateTime(),
        submittedAtIso: new Date().toISOString(),
        gradedAt: "",
        grader: "",
        stepsDone: doneCount,
        stepsTotal: practice.steps.length,
        doneSteps: doneCount,
        totalSteps: practice.steps.length,
        attachmentName: attachedFile.name || "",
        attachmentSize: attachedFile.size || 0,
        attachmentType: attachedFile.type || "",
        attachmentDataUrl: inlineDataUrl,
        hasStoredFile: !!attachedFile.dataUrl,
        sandboxSummary: sandboxSummary || "",
        scoringModel: "50-50",
        sandboxScore: sandboxScore5,
        fileScore: null,
        status: "waiting",
        score: null,
        feedback: ""
      };
      if (existingIdx !== -1) subs.splice(existingIdx, 1);
      subs.unshift(newRecord);
      S.save("submissions", subs);

      var targetUrl = "student-submission-result.html?sub=" + encodeURIComponent(newRecord.id) + "&id=" + encodeURIComponent(practice.id) + "#state-waiting";
      S.pushNotification("Đã nộp bài " + practice.id, practice.title + " • Sandbox: " + sandboxScore5.toFixed(1) + "/5.0đ + Tệp nộp chờ GV chấm (/5.0đ)", targetUrl);
      S.pushActivity(s.name + " đã nộp bài " + practice.id + " (Sandbox " + sandboxScore5.toFixed(1) + "/5.0đ + tệp " + attachedFile.name + ")");

      if (attachedFile.dataUrl && typeof S.saveSubmissionFile === "function") {
        S.saveSubmissionFile(newId, {
          name: attachedFile.name,
          size: attachedFile.size,
          type: attachedFile.type,
          dataUrl: attachedFile.dataUrl
        }).then(function () {
          window.location.href = targetUrl;
        });
      } else {
        window.location.href = targetUrl;
      }
    }

    if (submitConfirmLink) {
      submitConfirmLink.addEventListener("click", handleSubmitSubmission);
    }
    if (failRetryBtn) {
      failRetryBtn.addEventListener("click", handleSubmitSubmission);
    }

    function loadPractices(mode) {
      loadStudentCurriculum(mode).then(function (data) {
        curriculumData = data;
        var map = {};
        var list = [];
        var jsonPractices = Array.isArray(data.practices) ? data.practices : [];
        var storePractices = S.load("practices") || [];

        jsonPractices.forEach(function (p) {
          var norm = normalizePracticeRecord(p);
          map[norm.id] = norm;
          list.push(norm);
        });
        storePractices.forEach(function (p) {
          if (!map[p.id]) {
            var norm = normalizePracticeRecord(p);
            map[norm.id] = norm;
            list.push(norm);
          }
        });

        mergedPractices = list;
        selectPractice(activePracticeId);
      });
    }

    loadPractices(getMode());
    window.addEventListener("thp:modechange", function (e) {
      loadPractices((e && e.detail && e.detail.mode) || getMode());
    });
  }

  /* ---------- 3b. Trang Đề bài thực hành & Thẻ trượt theo chương (student-practice-detail.html) ---------- */
  function initStudentPracticeDetail() {
    var contentEl = document.getElementById("pdetail-content");
    if (!contentEl) return;
    var track = document.getElementById("pdetail-track");

    var S = window.THPStore;
    var s = currentStudent();
    var params = new URLSearchParams(window.location.search);
    var reqPid = params.get("id") || "";
    var reqCh = params.get("chapter") || "";

    var shelfTitle = document.getElementById("pdetail-shelf-title");
    var modeBadge = document.getElementById("pdetail-mode-badge");
    var chTabs = document.getElementById("pdetail-chapter-tabs");
    var prevScroll = document.getElementById("pdetail-scroll-prev");
    var nextScroll = document.getElementById("pdetail-scroll-next");
    var eyebrowEl = document.getElementById("pdetail-eyebrow");
    var titleEl = document.getElementById("pdetail-title");
    var subEl = document.getElementById("pdetail-sub");
    var stepsPreview = document.getElementById("pdetail-steps-preview");
    var statusBadge = document.getElementById("pdetail-status-badge");
    var metaList = document.getElementById("pdetail-meta-list");
    var progLabel = document.getElementById("pdetail-prog-label");
    var progVal = document.getElementById("pdetail-prog-val");
    var progFill = document.getElementById("pdetail-prog-fill");
    var startBtn = document.getElementById("pdetail-start-btn");
    var samplesCard = document.getElementById("practice-detail-samples");
    var rubricEl = document.getElementById("pdetail-rubric");

    var mergedPractices = [];
    var loadedCurriculumData = null;
    var activeChapterId = String(reqCh || "ch1").toLowerCase().trim();
    if (/^[1-5]$/.test(activeChapterId)) activeChapterId = "ch" + activeChapterId;
    var activePracticeId = reqPid || "";

    try {
      var themeObs = new MutationObserver(function (mutations) {
        var changed = mutations.some(function (m) { return m.attributeName === "data-theme"; });
        if (changed && contentEl && window.THPLessonVisuals && typeof window.THPLessonVisuals.renderMermaid === "function") {
          window.THPLessonVisuals.renderMermaid(contentEl);
        }
      });
      themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    } catch (e) {}

    function renderDetailSamples(practiceId) {
      if (!samplesCard) return;
      var pid = String(practiceId || "").toUpperCase();
      loadSamplesManifest().then(function (manifest) {
        if (String(activePracticeId || "").toUpperCase() !== pid) return;
        var items = Array.isArray(manifest[pid]) ? manifest[pid] : [];
        if (!items.length) {
          samplesCard.hidden = true;
          samplesCard.innerHTML = "";
          return;
        }
        samplesCard.hidden = false;
        samplesCard.innerHTML =
          '<div class="pdetail-action-card__head">' +
            '<h2 class="pdetail-action-card__title">Tệp mẫu thực hành</h2>' +
            '<span class="badge badge--info">' + items.length + " tệp</span>" +
          "</div>" +
          '<p class="practice-box__desc">Tải dữ liệu mẫu 1-nhấp để thực hành trực tiếp trên máy hoặc đối chiếu kết quả.</p>' +
          '<div class="practice-samples-list">' + renderSampleLinksHtml(items) + "</div>";
      });
    }

    function getPracticeProgress(p) {
      var stepsMap = S.load("practiceSteps") || {};
      var subs = S.load("submissions") || [];
      var mySub = s ? subs.find(function (sub) {
        return sub && sub.practiceId === p.id && matchesStudentSubmission(sub, s);
      }) : null;
      var saved = Array.isArray(stepsMap[p.id]) ? stepsMap[p.id] : [];
      var doneSteps = saved.filter(Boolean).length;
      var totalSteps = p.steps.length;
      var pct = totalSteps ? Math.round((doneSteps / totalSteps) * 100) : 0;
      var badgeText = "Chưa bắt đầu";
      var badgeCls = "badge--neutral";
      var ctaLabel = "Bắt đầu làm bài";
      var isDone = false;

      if (mySub) {
        if (mySub.status === "graded") {
          badgeText = "Đạt " + Number(mySub.score).toFixed(1) + "/10";
          badgeCls = "badge--success";
          ctaLabel = "Xem & luyện lại";
          isDone = true;
          pct = 100;
        } else if (mySub.status === "rejected") {
          badgeText = "Cần sửa";
          badgeCls = "badge--error";
          ctaLabel = "Mở bài để sửa";
        } else {
          badgeText = "Chờ chấm";
          badgeCls = "badge--warning";
          ctaLabel = "Xem bài đã làm";
          isDone = true;
          pct = 100;
        }
      } else if (doneSteps > 0) {
        badgeText = doneSteps >= totalSteps ? "Sẵn sàng nộp" : ("Đang làm • " + doneSteps + "/" + totalSteps);
        badgeCls = doneSteps >= totalSteps ? "badge--success" : "badge--info";
        ctaLabel = "Làm tiếp (" + doneSteps + "/" + totalSteps + " bước)";
        isDone = doneSteps >= totalSteps;
      }

      return {
        saved: saved,
        doneSteps: doneSteps,
        totalSteps: totalSteps,
        pct: pct,
        sub: mySub,
        badgeText: badgeText,
        badgeCls: badgeCls,
        ctaLabel: ctaLabel,
        isDone: isDone
      };
    }

    function getUnlockedChapters() {
      return ["ch1", "ch2", "ch3", "ch4", "ch5"].filter(function (cid) {
        var hasItems = mergedPractices.some(function (p) { return p.chapterId === cid; });
        return hasItems && isChapterAccessibleInContext(cid, loadedCurriculumData, "");
      });
    }

    function renderChapterTabs() {
      if (!chTabs) return;
      var unlocked = getUnlockedChapters();
      if (unlocked.length <= 1) {
        chTabs.innerHTML = "";
        chTabs.hidden = true;
        return;
      }
      chTabs.hidden = false;
      chTabs.innerHTML = unlocked.map(function (cid) {
        var cnt = mergedPractices.filter(function (p) { return p.chapterId === cid; }).length;
        var num = cid.replace(/\D/g, "") || "1";
        var active = cid === activeChapterId;
        return (
          '<button type="button" class="pdetail-ch-tab' + (active ? " is-active" : "") + '" role="tab" aria-selected="' + (active ? "true" : "false") + '" data-pdetail-ch="' + esc(cid) + '">' +
            "Chương " + num + " (" + cnt + " bài)" +
          "</button>"
        );
      }).join("");
    }

    function renderDetail() {
      var chPractices = mergedPractices.filter(function (p) { return p.chapterId === activeChapterId; });
      if (!chPractices.length) {
        var unlocked = getUnlockedChapters();
        activeChapterId = unlocked[0] || "ch1";
        chPractices = mergedPractices.filter(function (p) { return p.chapterId === activeChapterId; });
      }
      var current = chPractices.find(function (p) { return p.id === activePracticeId; }) || chPractices[0];
      if (!current) return;
      activePracticeId = current.id;

      document.title = current.id + " • " + current.title + " • TinHocPortal";

      try {
        var nextUrl = window.location.pathname + "?id=" + encodeURIComponent(current.id);
        if (window.history && typeof window.history.replaceState === "function") {
          window.history.replaceState(null, "", nextUrl);
        }
      } catch (e) {}

      if (modeBadge) {
        modeBadge.textContent = getMode() === "ocean" ? "Chủ đề Biển sâu" : "Học thông thường";
      }
      if (shelfTitle) {
        shelfTitle.textContent = (CHAPTER_NAMES[activeChapterId] || activeChapterId) + " (" + chPractices.length + " bài thực hành)";
      }

      renderChapterTabs();

      if (track) {
        track.innerHTML = chPractices.map(function (p) {
          var st = getPracticeProgress(p);
          var active = p.id === current.id;
          return (
            '<button type="button" class="pdetail-card' + (active ? " is-active" : "") + (st.isDone ? " is-done" : "") + '" data-pdetail-id="' + esc(p.id) + '" aria-pressed="' + (active ? "true" : "false") + '">' +
              '<div class="pdetail-card__top">' +
                '<span class="pdetail-card__code">' + esc(p.id) + "</span>" +
                '<span class="pdetail-card__sw">' + esc(p.shortSoftware) + "</span>" +
              "</div>" +
              '<span class="pdetail-card__title">' + esc(p.title) + "</span>" +
              '<div class="pdetail-card__foot">' +
                '<div class="pdetail-card__meta">' +
                  "<span>" + esc(st.badgeText) + "</span>" +
                  '<span class="mono">' + p.estimatedMinutes + "p</span>" +
                "</div>" +
                '<span class="pdetail-card__bar"><span class="pdetail-card__fill" style="width:' + st.pct + '%;"></span></span>' +
              "</div>" +
            "</button>"
          );
        }).join("");

        var activeCard = track.querySelector(".pdetail-card.is-active");
        if (activeCard && typeof activeCard.scrollIntoView === "function") {
          activeCard.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
        }
      }

      var curState = getPracticeProgress(current);
      if (eyebrowEl) eyebrowEl.textContent = current.id + " • " + current.shortSoftware + " • " + current.estimatedMinutes + " phút";
      if (titleEl) titleEl.textContent = current.title;
      if (subEl) subEl.textContent = current.chapter + " • Công cụ: " + current.software;

      if (stepsPreview) {
        stepsPreview.innerHTML =
          '<p class="pdetail-steps__title">Các bước thực hiện (' + current.steps.length + " bước)</p>" +
          '<div class="pdetail-steps__list">' +
            current.steps.map(function (st, idx) {
              var done = !!curState.saved[idx];
              return (
                '<div class="pdetail-steps__item' + (done ? " is-done" : "") + '">' +
                  '<span class="pdetail-steps__num">' + (done ? "✓" : (idx + 1)) + "</span>" +
                  "<span>" + esc(st.text) + "</span>" +
                "</div>"
              );
            }).join("") +
          "</div>";
      }

      if (contentEl) {
        contentEl.innerHTML = current.contentHtml
          ? current.contentHtml
          : ("<h3>Mô tả yêu cầu bài " + esc(current.id) + "</h3><p>" + esc(current.desc || "Thực hiện đầy đủ các bước theo danh sách phía trên và kiểm tra tiêu chí chấm điểm trước khi nộp.") + "</p>");

        if (window.THPLessonVisuals) {
          if (typeof window.THPLessonVisuals.rewriteLinksAndFormat === "function") {
            window.THPLessonVisuals.rewriteLinksAndFormat(contentEl);
          }
          if (typeof window.THPLessonVisuals.renderMermaid === "function") {
            window.THPLessonVisuals.renderMermaid(contentEl);
          }
        }
      }

      if (statusBadge) {
        statusBadge.textContent = curState.badgeText;
        statusBadge.className = "badge " + curState.badgeCls;
      }

      if (metaList) {
        metaList.innerHTML =
          '<div class="pdetail-meta-row"><dt>Chương học</dt><dd>' + esc(CHAPTER_NAMES[current.chapterId] || current.chapter) + "</dd></div>" +
          '<div class="pdetail-meta-row"><dt>Công cụ</dt><dd>' + esc(current.shortSoftware) + "</dd></div>" +
          '<div class="pdetail-meta-row"><dt>Thời lượng</dt><dd>' + current.estimatedMinutes + " phút</dd></div>" +
          '<div class="pdetail-meta-row"><dt>Số bước</dt><dd>' + current.steps.length + " bước</dd></div>" +
          (current.deliverable ? '<div class="pdetail-meta-row' + (current.deliverable.length > 40 ? " pdetail-meta-row--stack" : "") + '"><dt>Tệp nộp</dt><dd>' + esc(current.deliverable) + "</dd></div>" : "");
      }

      if (progLabel) progLabel.textContent = "Tiến độ " + curState.doneSteps + "/" + curState.totalSteps + " bước";
      if (progVal) progVal.textContent = curState.pct + "%";
      if (progFill) progFill.style.width = curState.pct + "%";

      if (startBtn) {
        startBtn.textContent = curState.ctaLabel;
        startBtn.setAttribute("href", "student-practice-do.html?id=" + encodeURIComponent(current.id));
      }

      renderDetailSamples(current.id);

      if (rubricEl) {
        if (current.rubric.length) {
          rubricEl.hidden = false;
          rubricEl.innerHTML =
            '<h2 id="pdetail-rubric-title" class="pdetail-action-card__title">Tiêu chí chấm điểm (Thang 10)</h2>' +
            '<table class="pdetail-rubric-table"><thead><tr><th>Tiêu chí</th><th style="text-align:right;">Điểm</th></tr></thead><tbody>' +
            current.rubric.map(function (r) {
              return (
                '<tr><td data-label="Tiêu chí">' + esc(r.criterion) + '</td><td class="pdetail-rubric-pts" data-label="Điểm">' + esc(r.points) + "đ</td></tr>"
              );
            }).join("") +
            "</tbody></table>";
        } else {
          rubricEl.hidden = true;
          rubricEl.innerHTML = "";
        }
      }
    }

    if (chTabs) {
      chTabs.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-pdetail-ch]");
        if (!btn) return;
        activeChapterId = btn.getAttribute("data-pdetail-ch") || "ch1";
        var firstInCh = mergedPractices.find(function (p) { return p.chapterId === activeChapterId; });
        activePracticeId = firstInCh ? firstInCh.id : "";
        renderDetail();
      });
    }

    if (track) {
      track.addEventListener("click", function (e) {
        var card = e.target.closest("[data-pdetail-id]");
        if (!card) return;
        activePracticeId = card.getAttribute("data-pdetail-id") || "";
        renderDetail();
      });
    }

    if (prevScroll && track) {
      prevScroll.addEventListener("click", function () {
        track.scrollBy({ left: -300, behavior: "smooth" });
      });
    }
    if (nextScroll && track) {
      nextScroll.addEventListener("click", function () {
        track.scrollBy({ left: 300, behavior: "smooth" });
      });
    }

    function loadAll(mode) {
      loadStudentCurriculum(mode).then(function (data) {
        var map = {};
        var list = [];
        var jsonPractices = Array.isArray(data.practices) ? data.practices : [];
        var storePractices = S.load("practices") || [];

        jsonPractices.forEach(function (p) {
          var norm = normalizePracticeRecord(p);
          map[norm.id] = norm;
          list.push(norm);
        });
        storePractices.forEach(function (p) {
          if (!map[p.id]) {
            var norm = normalizePracticeRecord(p);
            map[norm.id] = norm;
            list.push(norm);
          }
        });

        loadedCurriculumData = data;
        mergedPractices = list;
        if (activePracticeId) {
          var matched = mergedPractices.find(function (p) { return p.id === activePracticeId; });
          if (matched && isChapterAccessibleInContext(matched.chapterId, loadedCurriculumData, "")) {
            activeChapterId = matched.chapterId;
          }
        }
        if (!isChapterAccessibleInContext(activeChapterId, loadedCurriculumData, "")) {
          var unlocked = getUnlockedChapters();
          activeChapterId = unlocked[0] || "ch1";
        }
        renderDetail();
      });
    }

    loadAll(getMode());
    window.addEventListener("thp:modechange", function (e) {
      loadAll((e && e.detail && e.detail.mode) || getMode());
    });
  }

  /* ---------- 4. Bài tập của tôi dạng danh sách hộp chương (student-my-assignments.html) ---------- */
  function initStudentAssignments() {
    var listEl = document.getElementById("assign-chapter-list");
    if (!listEl) return;

    var S = window.THPStore;
    var s = currentStudent();
    var overviewEl = document.getElementById("assign-overview-pills");
    var eyebrowEl = document.getElementById("assign-page-eyebrow");
    var titleEl = document.getElementById("assign-page-title");
    var subEl = document.getElementById("assign-page-sub");

    var params = new URLSearchParams(window.location.search);
    var reqCh = String(params.get("chapter") || "").toLowerCase().trim();
    if (/^[1-5]$/.test(reqCh)) reqCh = "ch" + reqCh;
    var openChapters = {};
    if (/^ch[1-5]$/.test(reqCh)) openChapters[reqCh] = true;
    var currentCurriculum = null;
    var mergedPractices = [];

    var CH_IDS = ["ch1", "ch2", "ch3", "ch4", "ch5"];
    var CH_ICONS = {
      ch1: "file-text",
      ch2: "cpu",
      ch3: "globe",
      ch4: "shield-check",
      ch5: "git-branch"
    };

    function iconSvg(name, size, extraCls) {
      if (window.THPIcons && typeof window.THPIcons.svg === "function") {
        return window.THPIcons.svg(name, { size: size || 20, strokeWidth: 1.6, className: extraCls || "thp-icon--inherit" });
      }
      return "";
    }

    function buildItemsForAllChapters() {
      var subs = S.load("submissions") || [];
      var stepsMap = S.load("practiceSteps") || {};
      var activePractices = mergedPractices.filter(function (p) { return p.status !== "archived"; });

      return activePractices.map(function (p) {
        var chId = /^ch[1-5]$/.test(p.chapterId) ? p.chapterId : "ch1";
        var mySub = s ? subs.find(function (sub) {
          return sub && sub.practiceId === p.id && matchesStudentSubmission(sub, s);
        }) : null;
        var savedSteps = Array.isArray(stepsMap[p.id]) ? stepsMap[p.id].filter(Boolean).length : 0;
        var status = "todo";
        if (mySub) {
          if (mySub.status === "graded") status = "graded";
          else if (mySub.status === "rejected") status = "rejected";
          else status = "waiting";
        }
        return {
          chapterId: chId,
          practice: p,
          sub: mySub,
          savedSteps: savedSteps,
          status: status
        };
      });
    }

    function buildChapterSummaries(allItems) {
      var isOcean = getMode() === "ocean";
      var chapters = (currentCurriculum && Array.isArray(currentCurriculum.chapters) && currentCurriculum.chapters.length)
        ? currentCurriculum.chapters
        : (S.load("chapters") || []);

      return CH_IDS.map(function (chId, idx) {
        var num = idx + 1;
        var chObj = chapters.find(function (c) { return c.id === chId; }) || {};
        var ocean = OCEAN_META[chId] || OCEAN_META.ch1;
        var items = allItems.filter(function (x) { return x.chapterId === chId; });
        var counts = {
          all: items.length,
          todo: items.filter(function (x) { return x.status === "todo"; }).length,
          waiting: items.filter(function (x) { return x.status === "waiting"; }).length,
          rejected: items.filter(function (x) { return x.status === "rejected"; }).length,
          graded: items.filter(function (x) { return x.status === "graded"; }).length
        };
        var doneCount = counts.waiting + counts.graded;
        var pct = counts.all > 0 ? Math.round((doneCount / counts.all) * 100) : 0;
        var cleanTitle = cleanChapterTitle(chObj.shortTitle || chObj.title || CHAPTER_NAMES[chId]);
        var descText = cleanLearnerText(
          isOcean
            ? (chObj.pedagogicalBridge || chObj.pedagogicalGoal || CHAPTER_FALLBACK_DESC[chId] || "")
            : (chObj.pedagogicalGoal || CHAPTER_FALLBACK_DESC[chId] || "")
        );

        var softSet = [];
        items.forEach(function (it) {
          var label = it.practice.shortSoftware;
          if (label && softSet.indexOf(label) === -1) softSet.push(label);
        });

        return {
          id: chId,
          num: num,
          codeText: isOcean ? ocean.badge : ("CHƯƠNG 0" + num),
          iconName: CH_ICONS[chId] || "clipboard-list",
          title: cleanTitle,
          topicsMeta: softSet.join(" • "),
          desc: descText,
          items: items,
          counts: counts,
          doneCount: doneCount,
          pct: pct
        };
      });
    }

    function renderAssignmentRow(item) {
      var p = item.practice;
      var detailHref = "student-practice-detail.html?id=" + encodeURIComponent(p.id);
      var doHref = "student-practice-do.html?id=" + encodeURIComponent(p.id);
      var actionsHtml = "";
      var pillCls = "assign-status-pill--todo";
      var pillLabel = "Cần làm";

      if (item.status === "todo") {
        pillCls = "assign-status-pill--todo";
        pillLabel = item.savedSteps > 0 ? ("Đang làm • " + item.savedSteps + "/" + p.steps.length + " bước") : "Cần làm";
        actionsHtml =
          '<a class="btn btn--secondary btn--sm" href="' + detailHref + '">Xem đề bài</a>' +
          '<a class="btn btn--primary btn--sm" href="' + doHref + '">' + (item.savedSteps > 0 ? "Làm tiếp" : "Bắt đầu làm") + "</a>";
      } else if (item.status === "waiting") {
        pillCls = "assign-status-pill--waiting";
        pillLabel = "Chờ chấm";
        actionsHtml =
          '<a class="btn btn--secondary btn--sm" href="' + detailHref + '">Xem đề bài</a>' +
          '<a class="btn btn--primary btn--sm" href="student-submission-result.html#state-waiting">Xem trạng thái</a>';
      } else if (item.status === "rejected") {
        pillCls = "assign-status-pill--rejected";
        pillLabel = "Cần sửa";
        actionsHtml =
          '<a class="btn btn--secondary btn--sm" href="' + detailHref + '">Xem đề bài</a>' +
          '<a class="btn btn--primary btn--sm" href="' + doHref + '">Sửa &amp; nộp lại</a>';
      } else {
        pillCls = "assign-status-pill--graded";
        pillLabel = "Đã chấm điểm";
        var scoreVal = Number(item.sub.score).toFixed(1);
        var scoreToneCls = Number(item.sub.score) >= 8
          ? " assign-score-chip--high"
          : (Number(item.sub.score) >= 6 ? " assign-score-chip--mid" : " assign-score-chip--low");
        actionsHtml =
          '<a class="assign-score-chip' + scoreToneCls + '" href="student-submission-result.html" title="Xem nhận xét bài làm" aria-label="Điểm ' + scoreVal + ' trên 10 — Xem nhận xét">' +
            '<span class="assign-score-chip__label">Điểm</span>' +
            '<span class="assign-score-chip__val">' + scoreVal + '</span>' +
            '<span class="assign-score-chip__max">/10</span>' +
          "</a>";
      }

      return (
        '<div class="assign-row">' +
          '<div class="assign-row__copy">' +
            '<div class="assign-row__top">' +
              '<span class="assign-row__id">' + S.esc(p.id) + "</span>" +
              '<span class="assign-row__soft">• ' + S.esc(p.shortSoftware) + "</span>" +
              '<span class="assign-status-pill ' + pillCls + '">' + S.esc(pillLabel) + "</span>" +
            "</div>" +
            '<h3 class="assign-row__title">' + S.esc(p.title) + "</h3>" +
          "</div>" +
          '<div class="assign-row__actions">' + actionsHtml + "</div>" +
        "</div>"
      );
    }

    function renderChapterBody(ch) {
      var rowsHtml = ch.items.length
        ? '<div class="assign-row-list">' + ch.items.map(renderAssignmentRow).join("") + "</div>"
        : '<div class="empty-state"><p class="empty-state__title">Chưa có bài tập nào trong chương này</p></div>';

      return (
        '<div class="assign-ch-box__body" id="assign-body-' + S.esc(ch.id) + '">' +
          rowsHtml +
        "</div>"
      );
    }

    function render() {
      var isOcean = getMode() === "ocean";
      if (eyebrowEl) eyebrowEl.textContent = isOcean ? "Thực hành theo tầng biển sâu" : "Thực hành và bài nộp";
      if (titleEl) titleEl.textContent = "Bài tập của tôi";
      if (subEl) {
        subEl.textContent = isOcean
          ? "Bấm vào từng hộp tầng bên dưới để mở danh sách bài tập thực hành của tầng đó."
          : "Bấm vào từng hộp chương bên dưới để mở danh sách bài tập thực hành của chương đó.";
      }

      var allItems = buildItemsForAllChapters();
      var summaries = buildChapterSummaries(allItems);

      if (overviewEl) {
        var totalAll = allItems.length;
        var totalDone = allItems.filter(function (x) { return x.status === "waiting" || x.status === "graded"; }).length;
        var totalTodo = allItems.filter(function (x) { return x.status === "todo" || x.status === "rejected"; }).length;
        overviewEl.innerHTML =
          '<span class="assign-overview-pill"><strong>' + summaries.length + "</strong> chương</span>" +
          '<span class="assign-overview-pill"><strong>' + totalAll + "</strong> bài tập</span>" +
          '<span class="assign-overview-pill assign-overview-pill--accent"><strong>' + totalTodo + "</strong> cần làm</span>" +
          '<span class="assign-overview-pill assign-overview-pill--success"><strong>' + totalDone + "</strong> đã nộp</span>";
      }

      listEl.innerHTML = summaries.map(function (ch) {
        var isOpen = !!openChapters[ch.id];
        var boxCls = "assign-ch-box assign-ch-box--" + ch.num + (isOpen ? " is-open" : "");
        var stateText = "Đã nộp " + ch.doneCount + "/" + ch.counts.all + " • " + ch.pct + "%";

        return (
          '<article class="' + boxCls + '" data-chapter-item="' + S.esc(ch.id) + '">' +
            '<button type="button" class="assign-ch-box__head" data-assign-toggle="' + S.esc(ch.id) + '" aria-expanded="' + (isOpen ? "true" : "false") + '" aria-controls="assign-body-' + S.esc(ch.id) + '">' +
              '<div class="assign-ch-box__left">' +
                '<span class="assign-ch-box__icon" aria-hidden="true">' + iconSvg(ch.iconName, 20) + "</span>" +
                '<div class="assign-ch-box__copy">' +
                  '<div class="assign-ch-box__meta-line">' +
                    '<span class="assign-ch-box__code">' + S.esc(ch.codeText) + "</span>" +
                    (ch.topicsMeta ? "<span>• " + S.esc(ch.topicsMeta) + "</span>" : "") +
                  "</div>" +
                  '<h2 class="assign-ch-box__title">' + S.esc(ch.title) + "</h2>" +
                  '<p class="assign-ch-box__sub">' + S.esc(ch.desc) + "</p>" +
                "</div>" +
              "</div>" +
              '<div class="assign-ch-box__right">' +
                '<div class="assign-ch-box__stat">' +
                  '<span class="assign-ch-box__count">' + ch.counts.all + " bài tập</span>" +
                  '<div class="assign-ch-box__mini-bar"><span class="assign-ch-box__mini-fill' + (ch.pct === 100 && ch.counts.all > 0 ? " assign-ch-box__mini-fill--done" : "") + '" style="width:' + ch.pct + '%;"></span></div>' +
                  '<span class="assign-ch-box__state-text">' + S.esc(stateText) + "</span>" +
                "</div>" +
                '<span class="assign-ch-box__chevron" aria-hidden="true">' + iconSvg("chevron-down", 18) + "</span>" +
              "</div>" +
            "</button>" +
            (isOpen ? renderChapterBody(ch) : "") +
          "</article>"
        );
      }).join("");
    }

    listEl.addEventListener("click", function (e) {
      var toggleBtn = e.target.closest("[data-assign-toggle]");
      if (toggleBtn) {
        var cid = toggleBtn.getAttribute("data-assign-toggle");
        openChapters[cid] = !openChapters[cid];
        render();
      }
    });

    function loadAssignments(mode) {
      loadStudentCurriculum(mode).then(function (data) {
        currentCurriculum = data;
        var map = {};
        var list = [];
        (Array.isArray(data.practices) ? data.practices : []).forEach(function (p) {
          var norm = normalizePracticeRecord(p);
          map[norm.id] = norm;
          list.push(norm);
        });
        (S.load("practices") || []).forEach(function (p) {
          if (!map[p.id]) {
            var norm = normalizePracticeRecord(p);
            map[norm.id] = norm;
            list.push(norm);
          }
        });
        mergedPractices = list;
        render();
      });
    }

    loadAssignments(getMode());
    window.addEventListener("thp:modechange", function (e) {
      loadAssignments((e && e.detail && e.detail.mode) || getMode());
    });
    window.addEventListener("thp:deepcschange", function () {
      render();
    });
  }

  /* ---------- 5. Phòng học Kiểm tra (student-quiz.html) ---------- */
  function initStudentQuiz() {
    var quizCard = document.querySelector(".quiz-card");
    var qGrid = document.querySelector(".qnum-grid");
    if (!quizCard || !qGrid) return;

    /* --- Cơ chế bắt buộc Fullscreen khi làm Kiểm tra cuối chương --- */
    (function initQuizFullscreenGuard() {
      var gate = document.getElementById("quiz-fullscreen-gate");
      var badge = document.getElementById("qfs-badge");
      var title = document.getElementById("qfs-title");
      var desc = document.getElementById("qfs-desc");
      var countEl = document.getElementById("qfs-count");
      var enterBtn = document.getElementById("qfs-enter-btn");
      if (!gate || !enterBtn) return;

      var hasEntered = false;
      var exitCount = 0;

      function isFsActive() {
        return !!(document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement);
      }

      function isQuizEnded() {
        var h = window.location.hash || "";
        return h === "#state-result" || h === "#state-timeup";
      }

      function requestFs() {
        var el = document.documentElement;
        var fn = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
        if (typeof fn === "function") {
          try {
            var p = fn.call(el);
            if (p && typeof p.catch === "function") {
              p.catch(function () {});
            }
          } catch (e) {}
        }
      }

      function syncGate(fromFsChange) {
        if (isQuizEnded()) {
          gate.style.display = "none";
          return;
        }
        if (isFsActive()) {
          hasEntered = true;
          gate.style.display = "none";
          return;
        }
        if (fromFsChange && hasEntered) {
          exitCount += 1;
        }
        gate.style.display = "flex";
        if (hasEntered) {
          if (badge) {
            badge.textContent = "CẢNH BÁO THOÁT TOÀN MÀN HÌNH";
            badge.className = "badge badge--error";
          }
          if (title) title.textContent = "Bạn vừa thoát chế độ toàn màn hình!";
          if (desc) desc.textContent = "Bài làm đang tạm khóa. Vui lòng quay lại chế độ toàn màn hình (Fullscreen) để tiếp tục làm bài.";
          if (countEl) {
            countEl.textContent = "Số lần thoát toàn màn hình: " + exitCount;
            countEl.style.display = "block";
          }
          enterBtn.textContent = "Quay lại toàn màn hình để làm tiếp";
        } else {
          if (badge) {
            badge.textContent = "CHẾ ĐỘ THI TOÀN MÀN HÌNH";
            badge.className = "badge badge--info";
          }
          if (title) title.textContent = "Bật toàn màn hình để làm bài kiểm tra";
          if (desc) desc.textContent = "Để đảm bảo tính nghiêm túc cho bài Kiểm tra cuối chương, vui lòng bật chế độ toàn màn hình (Fullscreen) để bắt đầu làm bài.";
          if (countEl) countEl.style.display = "none";
          enterBtn.textContent = "Vào toàn màn hình & Làm bài";
        }
      }

      enterBtn.addEventListener("click", function () {
        requestFs();
      });

      document.addEventListener("fullscreenchange", function () { syncGate(true); });
      document.addEventListener("webkitfullscreenchange", function () { syncGate(true); });
      window.addEventListener("hashchange", function () { syncGate(false); });

      syncGate(false);
    })();

    var S = window.THPStore;
    var params = new URLSearchParams(window.location.search);
    var initQuizId = params.get("quiz") || params.get("id") || (params.get("chapter") ? ("quiz-" + params.get("chapter")) : "quiz-ch1");
    if (initQuizId === "final") initQuizId = "quiz-final";

    var curriculum = null;
    var activeQuizId = initQuizId;
    var activeQuizMeta = null;
    var questions = [];
    var answers = {};
    var pendingAnswers = {};
    var confidences = {};
    var pendingConfidences = {};
    var confirmedQuestions = {};
    var recordedCal = {};
    var currentIdx = 0;
    var secondsLeft = 15 * 60;
    var timerId = null;
    var capstoneCtrl = null;
    var latestFinalTheoryScore10 = null;

    var drawerCtrl = createClassroomDrawerController({});

    var pageSub = document.querySelector(".page-default .page-sub");
    var progVal = document.querySelector(".page-default .cr-stage > .prog-row .prog-row__value, .page-default > .prog-row .prog-row__value");
    var progFill = document.querySelector(".page-default .cr-stage > .prog-row .prog-row__fill, .page-default > .prog-row .prog-row__fill");
    var qBadge = quizCard.querySelector(".badge");
    var qHeading = quizCard.querySelector(".quiz-card__question");
    var ansList = quizCard.querySelector(".answer-list");
    var explainBox = quizCard.querySelector(".alert");
    var actionsWrap = quizCard.querySelector(".quiz-actions");
    var attemptNote = document.querySelector(".attempt-note");
    var selectorWrap = document.getElementById("quiz-selector");
    var calWrap = document.getElementById("deepcs-quiz-calibration");
    var confirmBar = document.getElementById("quiz-confirm-bar");
    var bossSection = document.querySelector(".boss");
    var stdGateSection = document.getElementById("standard-quiz-gate");
    var capstoneSection = document.getElementById("quiz-capstone-section");
    var prevBtn = document.getElementById("cr-prev-btn");
    var nextBtn = document.getElementById("cr-next-btn");
    var footerMeta = document.getElementById("cr-footer-meta");

    function getUserQuizAttempts(quizId, chId) {
      var u = currentStudent();
      var all = collectStudentQuizAttempts(u);
      return all.filter(function (a) {
        if (quizId === "quiz-final" || chId === "final") {
          return a.isFinal || a.quizId === "quiz-final" || a.chapterId === "final";
        }
        return a.quizId === quizId || a.chapterId === chId;
      });
    }

    function getBestFinalTheoryScore10() {
      if (typeof latestFinalTheoryScore10 === "number" && !isNaN(latestFinalTheoryScore10)) {
        return latestFinalTheoryScore10;
      }
      var finalAttempts = getUserQuizAttempts("quiz-final", "final");
      var best = null;
      finalAttempts.forEach(function (a) {
        if (typeof a.norm10 === "number" && !isNaN(a.norm10)) {
          if (best === null || a.norm10 > best) best = Number(a.norm10.toFixed(2));
        }
      });
      return best;
    }

    function updateFinalCombinedSummary(state, combined) {
      if (!activeQuizMeta || !activeQuizMeta.isFinal) return;
      var noteEl = document.getElementById("quiz-final-combined-note");
      if (noteEl && combined) {
        noteEl.textContent = "Điểm tổng kết hợp: " + combined.formulaText;
      }
      var resState = document.getElementById("state-result");
      if (resState && combined) {
        var cards = resState.querySelectorAll(".grid--3 .card");
        if (cards[2]) {
          var h2 = cards[2].querySelector("h2");
          var p = cards[2].querySelector("p");
          if (h2) {
            h2.textContent = (combined.hasTheory || combined.hasCapstone)
              ? ("Tổng kết hợp: " + combined.combined10.toFixed(2) + "/10")
              : "Phần 2 Capstone (40%)";
          }
          if (p) {
            p.textContent = combined.formulaText + (state && state.submitted ? " • Đã nộp Capstone" : " • Chưa nộp Capstone");
          }
        }
      }
    }

    function mountOrHideCapstone(forceRemount) {
      if (!capstoneSection) return;
      var hasFinalCapstone = !!(
        activeQuizMeta &&
        activeQuizMeta.isFinal &&
        curriculum &&
        curriculum.finalExam &&
        curriculum.finalExam.practicalCapstone
      );

      if (!hasFinalCapstone) {
        if (capstoneCtrl && typeof capstoneCtrl.unmount === "function") {
          capstoneCtrl.unmount();
          capstoneCtrl = null;
        }
        capstoneSection.hidden = true;
        capstoneSection.innerHTML = "";
        return;
      }

      var theoryScore10 = getBestFinalTheoryScore10();
      if (!forceRemount && capstoneCtrl && typeof capstoneCtrl.updateTheoryScore === "function") {
        var updatedCombined = capstoneCtrl.updateTheoryScore(theoryScore10);
        updateFinalCombinedSummary(capstoneCtrl.getState ? capstoneCtrl.getState() : null, updatedCombined);
        return;
      }

      if (window.THPQuizCapstone && typeof window.THPQuizCapstone.mount === "function") {
        capstoneCtrl = window.THPQuizCapstone.mount(capstoneSection, curriculum.finalExam, {
          theoryScore10: theoryScore10,
          user: currentStudent(),
          mode: getMode(),
          onCapstoneChange: function (state, combined) {
            updateFinalCombinedSummary(state, combined);
          }
        });
        if (capstoneCtrl && typeof capstoneCtrl.getCombined === "function") {
          updateFinalCombinedSummary(capstoneCtrl.getState ? capstoneCtrl.getState() : null, capstoneCtrl.getCombined());
        }
      } else {
        capstoneSection.hidden = true;
      }
    }

    function shuffleCopy(arr) {
      var a = arr.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = a[i];
        a[i] = a[j];
        a[j] = t;
      }
      return a;
    }

    function normalizeQuestion(q, idx, fallbackChapter) {
      return {
        id: q.id || ("q-" + (idx + 1)),
        chapter: q.chapterId || q.chapter || fallbackChapter || "ch1",
        lessonId: q.lessonId || q.topic || (fallbackChapter + "-01"),
        question: stripEmoji(q.question || ""),
        options: q.options || {},
        correct: q.correct || "A",
        explain: stripEmoji(q.explanation || q.explain || ""),
        inDefaultExam: q.inDefaultExam !== false
      };
    }

    function buildQuizPackage(quizId, isRetry) {
      var isFinal = quizId === "quiz-final";
      if (isFinal && curriculum && curriculum.finalExam && Array.isArray(curriculum.finalExam.theoryQuestions) && curriculum.finalExam.theoryQuestions.length) {
        var fe = curriculum.finalExam;
        var rules = fe.rules || {};
        var qs = fe.theoryQuestions.map(function (q, i) { return normalizeQuestion(q, i, q.chapterId || "final"); });
        return {
          quizId: "quiz-final",
          chapterId: "final",
          isFinal: true,
          titleStandard: fe.title || "Bài thi Tổng kết Cuối kỳ CSE122 (25 câu)",
          titleOcean: "Thử thách Tổng kết Rãnh Mariana • 5 tầng (25 câu)",
          passScore: rules.passScore || 18,
          timeLimitMinutes: rules.timeLimitMinutes || 40,
          theoryWeightPercent: rules.theoryWeightPercent || 60,
          practicalWeightPercent: rules.practicalWeightPercent || 40,
          finalExam: fe,
          ocean: {
            challenge: "Thử thách Tổng kết Rãnh Mariana",
            tier: "Tổng kết 5 tầng • 0–11.000m",
            range: "0–11.000m",
            nextTier: "Hoàn thành toàn học phần CSE122"
          },
          questions: isRetry ? shuffleCopy(qs) : qs
        };
      }

      var chId = isFinal ? "ch1" : quizId.replace(/^quiz-/, "");
      if (!OCEAN_META[chId]) chId = "ch1";
      var ocean = OCEAN_META[chId];
      var foundQuiz = (curriculum && Array.isArray(curriculum.quizzes))
        ? curriculum.quizzes.find(function (qz) { return qz.id === ("quiz-" + chId) || qz.chapterId === chId; })
        : null;

      var bank = [];
      if (foundQuiz && Array.isArray(foundQuiz.questions) && foundQuiz.questions.length) {
        bank = foundQuiz.questions.map(function (q, i) { return normalizeQuestion(q, i, chId); });
      } else {
        var storeQ = S.load("questions") || [];
        var chStore = storeQ.filter(function (q) { return (q.chapter || q.chapterId) === chId; });
        bank = (chStore.length ? chStore : storeQ).map(function (q, i) { return normalizeQuestion(q, i, chId); });
      }

      var rules2 = (foundQuiz && foundQuiz.rules) || {};
      var isLessonUnlock = (params.get("scope") === "lesson") || /^quiz-lesson/i.test(quizId);
      var targetCount = isLessonUnlock ? 10 : 30;

      // Bổ sung đủ số câu từ toàn bộ ngân hàng câu hỏi nếu ngân hàng chương chưa đủ 30 câu
      if (bank.length < targetCount) {
        var seenIds = {};
        bank.forEach(function (q) { seenIds[q.id] = true; });
        var extraPool = [];
        if (curriculum && Array.isArray(curriculum.quizzes)) {
          curriculum.quizzes.forEach(function (qz) {
            if (qz && Array.isArray(qz.questions)) {
              qz.questions.forEach(function (q, i) {
                var norm = normalizeQuestion(q, i, qz.chapterId || chId);
                if (!seenIds[norm.id]) {
                  seenIds[norm.id] = true;
                  extraPool.push(norm);
                }
              });
            }
          });
        }
        (S.load("questions") || []).forEach(function (q, i) {
          var norm = normalizeQuestion(q, i, q.chapter || chId);
          if (!seenIds[norm.id]) {
            seenIds[norm.id] = true;
            extraPool.push(norm);
          }
        });
        bank = bank.concat(shuffleCopy(extraPool));
      }

      var selected = [];
      if (bank.length >= targetCount) {
        selected = (isRetry ? shuffleCopy(bank) : bank).slice(0, targetCount);
      } else if (bank.length > 0) {
        var idxLoop = 0;
        while (selected.length < targetCount) {
          var base = bank[idxLoop % bank.length];
          selected.push(Object.assign({}, base, { id: base.id + "-r" + selected.length }));
          idxLoop += 1;
        }
      }

      var chNum = chId.replace(/\D/g, "") || "1";
      var passTarget = isLessonUnlock ? 7 : Math.ceil(selected.length * 0.7);

      return {
        quizId: "quiz-" + chId,
        chapterId: chId,
        isFinal: false,
        titleStandard: isLessonUnlock ? ("Kiểm tra mở bài • Chương " + chNum) : ("Kiểm tra cuối chương " + chNum + " (30 câu)"),
        titleOcean: "Thử thách Tầng " + chNum + " • " + ocean.zone,
        passScore: passTarget,
        timeLimitMinutes: isLessonUnlock ? 15 : Math.max(30, rules2.timeLimitMinutes || 30),
        ocean: ocean,
        questions: selected
      };
    }

    function startTimer() {
      if (timerId) clearInterval(timerId);
      timerId = setInterval(function () {
        if (/^#state-/i.test(window.location.hash || "")) return;
        secondsLeft = Math.max(0, secondsLeft - 1);
        updateSidebarMeta();
        if (secondsLeft === 0) {
          clearInterval(timerId);
          finishQuiz(true);
        }
      }, 1000);
    }

    function formatTime(sec) {
      var m = String(Math.floor(sec / 60)).padStart(2, "0");
      var s = String(sec % 60).padStart(2, "0");
      return m + ":" + s;
    }

    function updateModeHeadersAndPanels() {
      if (!activeQuizMeta) return;
      var chId = activeQuizMeta.chapterId;
      var chNum = chId.replace(/\D/g, "") || "1";
      var chName = activeQuizMeta.isFinal ? "Tổng kết 5 chương • CSE122" : (CHAPTER_NAMES[chId] || chId);
      var ocean = activeQuizMeta.ocean || OCEAN_META.ch1;

      var eyeStd = document.querySelector('.page-default .page-head__eyebrow[data-only-mode="standard"]');
      var eyeOcean = document.querySelector('.page-default .page-head__eyebrow[data-only-mode="ocean"]');
      var h1Std = document.querySelector('.page-default .page-title[data-only-mode="standard"]');
      var h1Ocean = document.querySelector('.page-default .page-title[data-only-mode="ocean"]');

      if (eyeStd) eyeStd.textContent = chName;
      if (eyeOcean) eyeOcean.textContent = ocean.tier + " (" + (ocean.range || "0–11.000m") + ")";
      if (h1Std) h1Std.textContent = activeQuizMeta.titleStandard;
      if (h1Ocean) h1Ocean.textContent = activeQuizMeta.titleOcean;

      var quizTitle = getMode() === "ocean" ? activeQuizMeta.titleOcean : activeQuizMeta.titleStandard;
      document.title = (quizTitle || activeQuizId) + " • TinHocPortal";

      if (selectorWrap) {
        selectorWrap.querySelectorAll("[data-quiz-id]").forEach(function (btn) {
          var active = btn.getAttribute("data-quiz-id") === activeQuizId;
          btn.classList.toggle("is-on", active);
          btn.setAttribute("aria-pressed", active ? "true" : "false");
        });
      }

      if (stdGateSection) {
        var nextCh = NEXT_CHAPTER[chId];
        var tPct = activeQuizMeta.theoryWeightPercent || 60;
        var pPct = activeQuizMeta.practicalWeightPercent || 40;
        var hasCapstone = !!(activeQuizMeta.isFinal && curriculum && curriculum.finalExam && curriculum.finalExam.practicalCapstone);
        stdGateSection.innerHTML =
          '<p class="page-head__eyebrow">' + (activeQuizMeta.isFinal ? "TIÊU CHUẨN ĐẠT CUỐI KỲ" : ("TIÊU CHUẨN ĐẠT CHƯƠNG " + chNum)) + "</p>" +
          '<p style="font-weight:600;">' +
            (hasCapstone
              ? ("Trọng số: " + tPct + "% Trắc nghiệm + " + pPct + "% Capstone")
              : ("Mức đạt: " + activeQuizMeta.passScore + " / " + questions.length + " điểm")) +
          "</p>" +
          '<p class="text-secondary" style="font-size:var(--fs-sm);">' +
            (activeQuizMeta.isFinal
              ? ("Phần 1 Trắc nghiệm (" + tPct + "%): đạt tối thiểu " + activeQuizMeta.passScore + "/" + questions.length + " câu (" + Math.round((activeQuizMeta.passScore / Math.max(1, questions.length)) * 100) + "%)." +
                  (hasCapstone ? (" Phần 2 Thực hành Capstone (" + pPct + "%) nằm ngay bên dưới bảng câu hỏi.") : ""))
              : ("Hoàn thành tối thiểu " + activeQuizMeta.passScore + "/" + questions.length + " điểm để " +
                  (nextCh ? ("mở khóa " + CHAPTER_NAMES[nextCh]) : "hoàn thành toàn bộ 5 chương CSE122") +
                  ". Không giới hạn số lần làm lại.")) +
          "</p>" +
          (hasCapstone
            ? '<p id="quiz-final-combined-note" class="mono text-secondary" style="font-size:var(--fs-xs);"></p>' +
              '<button type="button" class="btn btn--secondary btn--sm" data-scroll-capstone="1">Xuống Phần 2: Thực hành Capstone (40%)</button>'
            : "");
        var scrollCapBtn = stdGateSection.querySelector("[data-scroll-capstone]");
        if (scrollCapBtn && capstoneSection) {
          scrollCapBtn.addEventListener("click", function () {
            capstoneSection.scrollIntoView({ behavior: "smooth", block: "start" });
          });
        }
      }

      var reviewHref = activeQuizMeta.isFinal
        ? "student-lesson-view.html#state-chapter-list"
        : ("student-lesson-view.html?chapter=" + encodeURIComponent(chId));
      document.querySelectorAll('#state-before a[href*="student-lesson-view"], #state-result a[href*="student-lesson-view"], .quiz-actions a[href*="student-lesson-view"]').forEach(function (lnk) {
        lnk.setAttribute("href", reviewHref);
        if (!activeQuizMeta.isFinal && lnk.closest("#state-result")) {
          lnk.textContent = "Ôn lại bài Chương " + chNum;
        }
      });

      if (curriculum) {
        drawerCtrl.render(curriculum, { page: "quiz", chapterId: activeQuizMeta.isFinal ? "ch5" : chId });
      }
    }

    function updateSidebarMeta() {
      if (!activeQuizMeta || !questions.length) return;
      var answeredKeys = Object.keys(answers);
      var answeredCount = answeredKeys.length;
      var correctCount = 0;
      answeredKeys.forEach(function (k) {
        var idx = Number(k);
        if (questions[idx] && answers[idx] === questions[idx].correct) correctCount++;
      });

      var total = questions.length;
      var pct = Math.round((answeredCount / total) * 100);
      var myQuizAttempts = getUserQuizAttempts(activeQuizMeta.quizId, activeQuizMeta.chapterId);
      var nextNo = String(myQuizAttempts.length + 1).padStart(2, "0");

      if (pageSub) pageSub.textContent = "Câu " + (currentIdx + 1) + "/" + total + " • Đã trả lời " + answeredCount + "/" + total + " câu";
      if (progVal) progVal.textContent = pct + "%";
      if (progFill) progFill.style.width = pct + "%";

      if (bossSection) {
        var ocean = activeQuizMeta.ocean || OCEAN_META.ch1;
        var passPct = Math.min(100, Math.round((correctCount / Math.max(1, activeQuizMeta.passScore)) * 100));
        var bEyebrow = bossSection.querySelector(".boss__eyebrow");
        var bName = bossSection.querySelector(".boss__name");
        var bTier = bossSection.querySelector(".boss__tier");
        var bHpLabel = bossSection.querySelector(".boss__hp-label");
        var bFill = bossSection.querySelector(".prog-row__fill");
        var bNote = bossSection.querySelector(".boss__note");

        if (bEyebrow) bEyebrow.textContent = "THỬ THÁCH " + (ocean.tier || "").toUpperCase();
        if (bName) bName.textContent = ocean.challenge || "Thử thách cuối tầng";
        if (bTier) bTier.textContent = "Đạt từ " + activeQuizMeta.passScore + "/" + total + " câu đúng để mở " + (ocean.nextTier || "tầng tiếp theo");
        if (bHpLabel) bHpLabel.innerHTML = "<span>TIẾN ĐỘ VƯỢT TẦNG</span><span><b>" + correctCount + "</b> / " + activeQuizMeta.passScore + "</span>";
        if (bFill) bFill.style.width = passPct + "%";
        if (bNote) bNote.textContent = "Trả lời sai không ảnh hưởng tiến độ các bài đã hoàn thành.";
      }

      if (attemptNote) {
        attemptNote.innerHTML =
          "<b>Lần làm: " + nextNo + "</b>" +
          "<span>Đã trả lời: " + answeredCount + "/" + total + " câu</span>" +
          '<span>Thời gian còn lại: <span class="mono-sky">' + formatTime(secondsLeft) + "</span></span>" +
          '<a href="#state-before">Xem quy định kiểm tra</a>';
      }
    }

    function maybeRecordQuestionCalibration(idx) {
      var q = questions[idx];
      var picked = answers[idx];
      var conf = confidences[idx];
      if (!q || !picked || !conf || recordedCal[idx]) return null;
      recordedCal[idx] = true;
      var schulteLevel = getLessonSchulteLevel(q.lessonId, curriculum);
      if (window.THPDeepCS && typeof window.THPDeepCS.recordCalibration === "function") {
        return window.THPDeepCS.recordCalibration(q.lessonId || q.chapter, conf, picked === q.correct, {
          chapterId: q.chapter,
          lessonTitle: activeQuizMeta.titleStandard + " • Câu " + (idx + 1),
          predicted: picked + ". " + cleanLearnerText(q.options[picked] || ""),
          actual: q.correct + ". " + cleanLearnerText(q.options[q.correct] || ""),
          prompt: cleanLearnerText(q.question),
          explain: cleanLearnerText(q.explain),
          schulteLevel: schulteLevel,
          source: "quiz"
        });
      }
      return null;
    }

    function confirmCurrentQuestion() {
      if (confirmedQuestions[currentIdx]) return;
      var pendPick = pendingAnswers[currentIdx];
      if (!pendPick) return;
      confirmedQuestions[currentIdx] = true;
      answers[currentIdx] = pendPick;
      confidences[currentIdx] = pendingConfidences[currentIdx] || 3;
      maybeRecordQuestionCalibration(currentIdx);
      renderQuestion();
    }

    function renderCalibrationBar() {
      if (!questions[currentIdx]) return;
      var isConfirmed = !!confirmedQuestions[currentIdx];
      if (calWrap) {
        calWrap.innerHTML = "";
        calWrap.hidden = true;
      }
      if (confirmBar) {
        confirmBar.innerHTML = "";
        confirmBar.hidden = true;
      }
    }

    function renderGrid() {
      qGrid.innerHTML = questions.map(function (q, idx) {
        var picked = pendingAnswers[idx] || answers[idx] || null;
        var cls = "qnum";
        if (picked) {
          cls += " qnum--done";
        }
        if (idx === currentIdx) cls += " qnum--current";
        return '<button type="button" class="' + cls + '" data-q-jump="' + idx + '">' + (idx + 1) + "</button>";
      }).join("");
    }

    function syncClassroomFooter() {
      if (footerMeta && activeQuizMeta) {
        footerMeta.textContent = (getMode() === "ocean" ? activeQuizMeta.titleOcean : activeQuizMeta.titleStandard) + " • Câu " + (currentIdx + 1) + "/" + questions.length;
      }
      if (prevBtn) {
        prevBtn.textContent = "Câu trước";
        prevBtn.classList.toggle("is-disabled", currentIdx === 0);
        prevBtn.setAttribute("aria-disabled", currentIdx === 0 ? "true" : "false");
      }
      if (nextBtn) {
        var isLast = currentIdx >= questions.length - 1;
        nextBtn.textContent = isLast ? "Nộp & xem điểm" : "Câu tiếp theo";
      }
    }

    function renderQuestion() {
      if (!questions.length) return;
      var q = questions[currentIdx];
      var isConfirmed = !!confirmedQuestions[currentIdx];
      var picked = isConfirmed ? answers[currentIdx] : pendingAnswers[currentIdx];
      if (qBadge) qBadge.textContent = "CÂU " + (currentIdx + 1) + " / " + questions.length + " • MỘT ĐÁP ÁN";
      if (qHeading) qHeading.textContent = cleanLearnerText(q.question);

      ansList.innerHTML = ["A", "B", "C", "D"].map(function (letter) {
        var cls = "answer answer--btn";
        var inlineSel = "";
        if (letter === picked) {
          cls += " is-selected";
          inlineSel = ' style="border-color: var(--c-primary); background: var(--tint-sky);"';
        }
        return (
          '<button type="button" class="' + cls + '"' + inlineSel + ' data-pick="' + letter + '">' +
            '<span class="answer__letter">' + letter + ".</span> " + esc(cleanLearnerText(q.options[letter] || "")) +
          "</button>"
        );
      }).join("");

      renderCalibrationBar();

      if (explainBox) {
        explainBox.hidden = true;
        explainBox.innerHTML = "";
      }

      if (actionsWrap) {
        var answeredTotal = questions.reduce(function (acc, _, i) {
          return acc + ((pendingAnswers[i] || answers[i]) ? 1 : 0);
        }, 0);
        var remaining = Math.max(0, questions.length - answeredTotal);
        var allAnswered = remaining === 0 && questions.length > 0;
        var isLast = currentIdx === questions.length - 1;
        var submitLabel = allAnswered
          ? "Nộp bài &amp; xem điểm"
          : ("Nộp bài (còn " + remaining + " câu chưa chọn)");
        actionsWrap.innerHTML =
          '<button type="button" class="btn btn--secondary btn--sm" data-q-nav="prev"' + (currentIdx === 0 ? " disabled" : "") + ">Câu trước</button>" +
          (!isLast ? '<button type="button" class="btn btn--primary btn--sm" data-q-nav="next">Câu tiếp theo</button>' : "") +
          '<button type="button" class="btn ' + (allAnswered ? "btn--primary" : "btn--outline") + ' btn--sm" data-q-submit="1"' + (!allAnswered ? " disabled" : "") + ">" + submitLabel + "</button>";
      }

      renderGrid();
      updateSidebarMeta();
      syncClassroomFooter();
    }

    function finishQuiz(timedOut) {
      var answeredTotal = questions.reduce(function (acc, _, i) {
        return acc + ((pendingAnswers[i] || answers[i]) ? 1 : 0);
      }, 0);
      if (!timedOut && answeredTotal < questions.length) {
        var missing = questions.length - answeredTotal;
        if (S && typeof S.toast === "function") {
          S.toast("Chưa thể nộp bài", "Bạn còn " + missing + " câu chưa chọn đáp án. Vui lòng hoàn thành tất cả các câu trước khi nộp bài.", "warning");
        }
        return;
      }
      if (timerId) clearInterval(timerId);
      questions.forEach(function (q, idx) {
        if (!confirmedQuestions[idx] && pendingAnswers[idx]) {
          confirmedQuestions[idx] = true;
          answers[idx] = pendingAnswers[idx];
          if (pendingConfidences[idx]) {
            confidences[idx] = pendingConfidences[idx];
            maybeRecordQuestionCalibration(idx);
          }
        }
      });
      var correctCount = 0;
      var wrongs = [];
      questions.forEach(function (q, idx) {
        var picked = answers[idx] || null;
        if (picked === q.correct) correctCount++;
        else wrongs.push({ num: idx + 1, q: q, picked: picked });
      });

      var passScore = activeQuizMeta.passScore || 7;
      var passed = correctCount >= passScore;
      var chId = activeQuizMeta.chapterId;
      var nextChId = NEXT_CHAPTER[chId];
      var isOcean = getMode() === "ocean";

      var s = currentStudent();
      var attempts = S.load("quizAttempts") || [];
      var myPriorAttempts = getUserQuizAttempts(activeQuizMeta.quizId, chId);
      var attemptNo = myPriorAttempts.length + 1;
      attempts.unshift({
        id: "att-" + Date.now(),
        studentId: s ? (s.id || "") : "",
        studentEmail: s ? (s.email || "") : "",
        studentName: s ? (s.name || "") : "",
        quizId: activeQuizMeta.quizId,
        chapterId: chId,
        title: activeQuizMeta.titleStandard,
        attemptNo: attemptNo,
        score: correctCount,
        total: questions.length,
        passed: passed,
        date: S.nowDateTime(),
        wrongQuestions: wrongs.map(function (w) { return w.num; })
      });
      S.save("quizAttempts", attempts);

      var finalCombined = null;
      var finalCapstoneState = null;
      if (activeQuizMeta.isFinal) {
        var theoryScore10 = questions.length ? Number(((correctCount / questions.length) * 10).toFixed(2)) : 0;
        latestFinalTheoryScore10 = theoryScore10;
        if (capstoneCtrl && typeof capstoneCtrl.updateTheoryScore === "function") {
          finalCombined = capstoneCtrl.updateTheoryScore(theoryScore10);
          finalCapstoneState = capstoneCtrl.getState ? capstoneCtrl.getState() : null;
        } else if (window.THPQuizCapstone && typeof window.THPQuizCapstone.computeCombinedScore === "function") {
          finalCapstoneState = window.THPQuizCapstone.getSavedScore ? window.THPQuizCapstone.getSavedScore(s) : null;
          finalCombined = window.THPQuizCapstone.computeCombinedScore(theoryScore10, finalCapstoneState, {
            theoryWeightPercent: activeQuizMeta.theoryWeightPercent || 60,
            practicalWeightPercent: activeQuizMeta.practicalWeightPercent || 40,
            user: s
          });
        }
        updateFinalCombinedSummary(finalCapstoneState, finalCombined);
      }

      if (passed && !activeQuizMeta.isFinal && window.THPDeepCS && typeof window.THPDeepCS.markChapterCompleted === "function") {
        window.THPDeepCS.markChapterCompleted(chId);
      }

      S.pushNotification(
        passed
          ? ("Đạt " + activeQuizMeta.titleStandard + " (" + correctCount + "/" + questions.length + ")")
          : ("Kết quả " + activeQuizMeta.titleStandard + ": " + correctCount + "/" + questions.length),
        passed && nextChId
          ? (CHAPTER_NAMES[nextChId] + " đã được mở khóa tự động.")
          : (passed ? "Bạn đã vượt qua mức đạt yêu cầu." : "Ôn lại các câu chưa đúng và thử lại."),
        "student-learning-results.html"
      );
      if (s) S.pushActivity(s.name + " hoàn thành " + activeQuizMeta.titleStandard + " (" + correctCount + "/" + questions.length + ")");

      var resState = document.getElementById("state-result");
      if (resState) {
        var eyebrow = resState.querySelector(".page-head__eyebrow");
        var h1 = resState.querySelector(".page-title");
        var sub = resState.querySelector(".page-sub");
        var cards = resState.querySelectorAll(".quiz-result-grid .card, .grid--3 .card");
        var reviewPanel = resState.querySelector(".state-panel");

        if (eyebrow) eyebrow.textContent = "Kết quả kiểm tra • Lần " + String(attemptNo).padStart(2, "0");
        if (h1) {
          h1.textContent = passed
            ? (isOcean ? ("Hoàn thành " + activeQuizMeta.ocean.challenge) : ("Xuất sắc! Bạn đã vượt qua " + activeQuizMeta.titleStandard))
            : "Bạn cần thêm một chút ôn tập";
        }
        if (sub) {
          sub.textContent = activeQuizMeta.titleStandard + " • " +
            (passed ? ("Đạt yêu cầu (" + correctCount + "/" + questions.length + ")" + (nextChId ? " — Đã mở khóa " + CHAPTER_NAMES[nextChId] : "")) : ("Chưa đạt mức " + passScore + "/" + questions.length));
        }

        if (cards[0]) {
          cards[0].querySelector("h2").textContent = correctCount + "/" + questions.length + " điểm";
          cards[0].querySelector("p").textContent = correctCount + " câu đúng • " + (questions.length - correctCount) + " câu chưa đúng";
        }
        if (cards[1]) {
          cards[1].querySelector("h2").textContent = "Mức đạt: " + passScore + "/" + questions.length;
          cards[1].querySelector("p").textContent = passed
            ? ("Vượt mức đạt +" + (correctCount - passScore) + " điểm")
            : ("Còn thiếu " + (passScore - correctCount) + " câu đúng để đạt");
        }
        if (cards[2]) {
          if (activeQuizMeta.isFinal && finalCombined) {
            cards[2].querySelector("h2").textContent = "Tổng kết hợp: " + finalCombined.combined10.toFixed(2) + "/10";
            cards[2].querySelector("p").textContent = finalCombined.formulaText + (finalCapstoneState && finalCapstoneState.submitted ? " • Đã nộp Capstone" : " • Tiếp tục nộp Phần 2 Capstone (40%)");
          } else {
            cards[2].querySelector("h2").textContent = nextChId
              ? (CHAPTER_NAMES[nextChId].split("•")[0].trim() + (passed ? ": Đã mở khóa" : ": Chưa mở"))
              : (passed ? "Hoàn thành xuất sắc" : "Cần thử lại");
            cards[2].querySelector("p").textContent = nextChId
              ? (passed ? ("Bạn có thể chuyển sang " + CHAPTER_NAMES[nextChId]) : "Ôn lại rồi thử sức thêm lần nữa")
              : (passed ? "Chúc mừng bạn đã hoàn thành đánh giá CSE122!" : "Xem lại giải thích và thử lại nhé");
          }
        }

        if (reviewPanel) {
          reviewPanel.querySelector(".state-panel__title").textContent = passed
            ? "Đạt yêu cầu bài kiểm tra"
            : "Bài kiểm tra chưa đạt yêu cầu — Cần làm lại";
          reviewPanel.querySelector(".state-panel__body").textContent = passed
            ? ("Bạn đã đạt " + correctCount + "/" + questions.length + " câu đúng (yêu cầu tối thiểu " + passScore + "/" + questions.length + " câu)." + (nextChId ? " " + CHAPTER_NAMES[nextChId] + " đã được mở khóa." : ""))
            : ("Bạn đạt " + correctCount + "/" + questions.length + " câu đúng, chưa đạt mức yêu cầu tối thiểu " + passScore + "/" + questions.length + " câu. Vui lòng bấm \"Làm lại bài kiểm tra\" để thực hiện lại.");
          var noteEl = reviewPanel.querySelector(".state-panel__note");
          if (noteEl) {
            noteEl.textContent = passed
              ? "Kết quả đã được lưu tự động vào mục Kết quả học tập."
              : "Hệ thống không hiển thị đáp án/giải thích từng câu sau khi nộp bài. Hãy ôn tập thêm và làm lại để đạt yêu cầu.";
          }

          var existingCapBtn = reviewPanel.querySelector("[data-goto-capstone]");
          if (activeQuizMeta.isFinal && capstoneSection && curriculum && curriculum.finalExam && curriculum.finalExam.practicalCapstone) {
            if (!existingCapBtn) {
              var actionsBox = reviewPanel.querySelector(".state-panel__actions");
              if (actionsBox) {
                existingCapBtn = document.createElement("button");
                existingCapBtn.type = "button";
                existingCapBtn.className = "btn btn--secondary";
                existingCapBtn.setAttribute("data-goto-capstone", "1");
                existingCapBtn.textContent = "Mở Phần 2: Thực hành Capstone (40%)";
                existingCapBtn.addEventListener("click", function () {
                  window.location.hash = "";
                  setTimeout(function () {
                    if (capstoneSection && !capstoneSection.hidden) {
                      capstoneSection.scrollIntoView({ behavior: "smooth", block: "start" });
                    }
                  }, 60);
                });
                actionsBox.appendChild(existingCapBtn);
              }
            }
          } else if (existingCapBtn) {
            existingCapBtn.remove();
          }
        }
      }

      window.location.hash = timedOut ? "state-timeup" : "state-result";
    }

    function startQuiz(quizId, isRetry) {
      activeQuizId = quizId;
      activeQuizMeta = buildQuizPackage(quizId, isRetry);
      questions = activeQuizMeta.questions;
      answers = {};
      pendingAnswers = {};
      confidences = {};
      pendingConfidences = {};
      confirmedQuestions = {};
      recordedCal = {};
      currentIdx = 0;
      secondsLeft = (activeQuizMeta.timeLimitMinutes || 15) * 60;
      window.location.hash = "";
      updateModeHeadersAndPanels();
      mountOrHideCapstone(true);
      renderQuestion();
      startTimer();
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function (e) {
        e.preventDefault();
        if (currentIdx > 0) {
          currentIdx--;
          renderQuestion();
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function (e) {
        e.preventDefault();
        if (currentIdx < questions.length - 1) {
          currentIdx++;
          renderQuestion();
        } else {
          finishQuiz(false);
        }
      });
    }

    if (selectorWrap) {
      selectorWrap.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-quiz-id]");
        if (!btn) return;
        startQuiz(btn.getAttribute("data-quiz-id"), false);
      });
    }

    if (calWrap) {
      calWrap.addEventListener("click", function (e) {
        if (confirmedQuestions[currentIdx]) return;
        var btn = e.target.closest("[data-quiz-conf]");
        if (!btn) return;
        pendingConfidences[currentIdx] = Number(btn.getAttribute("data-quiz-conf"));
        renderCalibrationBar();
      });
    }

    if (confirmBar) {
      confirmBar.addEventListener("click", function (e) {
        if (e.target.closest("[data-quiz-confirm]")) {
          confirmCurrentQuestion();
        }
      });
    }

    ansList.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-pick]");
      if (!btn) return;
      pendingAnswers[currentIdx] = btn.getAttribute("data-pick");
      renderQuestion();
    });

    qGrid.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-q-jump]");
      if (!btn) return;
      currentIdx = Number(btn.getAttribute("data-q-jump"));
      renderQuestion();
    });

    actionsWrap.addEventListener("click", function (e) {
      var nav = e.target.closest("[data-q-nav]");
      if (nav) {
        if (nav.getAttribute("data-q-nav") === "prev" && currentIdx > 0) currentIdx--;
        if (nav.getAttribute("data-q-nav") === "next" && currentIdx < questions.length - 1) currentIdx++;
        renderQuestion();
        return;
      }
      if (e.target.closest("[data-q-submit]")) {
        finishQuiz(false);
      }
    });

    var retryBtn = document.querySelector('#state-result a.btn-primary[href="#"], #state-result a.btn--primary[href="#"]');
    if (retryBtn) {
      retryBtn.addEventListener("click", function (e) {
        e.preventDefault();
        startQuiz(activeQuizId, true);
      });
    }

    function loadQuizData(mode, preserveSession) {
      loadStudentCurriculum(mode).then(function (data) {
        curriculum = data;
        if (!preserveSession || !questions.length) {
          startQuiz(activeQuizId, false);
        } else {
          var freshPkg = buildQuizPackage(activeQuizId, false);
          activeQuizMeta.titleStandard = freshPkg.titleStandard;
          activeQuizMeta.titleOcean = freshPkg.titleOcean;
          activeQuizMeta.ocean = freshPkg.ocean;
          activeQuizMeta.finalExam = freshPkg.finalExam || activeQuizMeta.finalExam;
          updateModeHeadersAndPanels();
          mountOrHideCapstone(true);
          renderQuestion();
        }
      });
    }

    loadQuizData(getMode(), false);
    window.addEventListener("thp:modechange", function (e) {
      loadQuizData((e && e.detail && e.detail.mode) || getMode(), true);
    });
  }

  /* ---------- 5b. Sảnh Trung tâm Kiểm tra (student-quiz-list.html) ---------- */
  function initStudentQuizList() {
    var grid = document.getElementById("quiz-hub-grid");
    if (!grid) return;

    var S = window.THPStore;
    var eyebrowEl = document.getElementById("quiz-hub-eyebrow");
    var titleEl = document.getElementById("quiz-hub-title");
    var subEl = document.getElementById("quiz-hub-sub");
    var filterWrap = document.getElementById("quiz-hub-filters");
    var activeFilter = "all";
    var currentCurriculum = null;

    function isFullAccessStudent() {
      var s = currentStudent();
      return !!(s && s.fullAccess);
    }

    function getAttemptsForQuiz(quizId, chId) {
      var u = currentStudent();
      var all = collectStudentQuizAttempts(u);
      return all.filter(function (a) {
        if (quizId === "quiz-final" || chId === "final") {
          return a.isFinal || a.quizId === "quiz-final" || a.chapterId === "final";
        }
        return a.quizId === quizId || a.chapterId === chId;
      });
    }

    function buildQuizItems(curriculum) {
      var isOcean = getMode() === "ocean";
      var fullAccess = isFullAccessStudent();
      var chapters = (curriculum && Array.isArray(curriculum.chapters) && curriculum.chapters.length)
        ? curriculum.chapters
        : S.load("chapters");
      var quizzes = (curriculum && Array.isArray(curriculum.quizzes)) ? curriculum.quizzes : [];
      var fe = (curriculum && curriculum.finalExam) ? curriculum.finalExam : null;

      var passedChapterCount = 0;
      var items = ["ch1", "ch2", "ch3", "ch4", "ch5"].map(function (chId, idx) {
        var num = idx + 1;
        var quizId = "quiz-" + chId;
        var chObj = chapters.find(function (c) { return c.id === chId; }) || {};
        var qObj = quizzes.find(function (q) { return q.id === quizId || q.chapterId === chId; }) || {};
        var rules = qObj.rules || {};
        var ocean = OCEAN_META[chId] || OCEAN_META.ch1;
        var st = getChapterStatusSafe(chId);
        var attempts = getAttemptsForQuiz(quizId, chId);

        var totalQ = 30;
        var passScore = 21;
        var timeMin = 30;
        var best = null;
        var hasPassedAttempt = false;
        attempts.forEach(function (a) {
          var sc = Number(a.score) || 0;
          var tot = Number(a.total) || totalQ;
          if (!best || sc > best.score) best = { score: sc, total: tot };
          if (a.passed || sc >= passScore) hasPassedAttempt = true;
        });

        var isPassed = hasPassedAttempt || st.status === "completed" || st.status === "exempted";
        if (isPassed) passedChapterCount++;

        var unlocked = fullAccess || st.unlocked;
        var cleanChName = cleanChapterTitle(chObj.shortTitle || chObj.title || CHAPTER_NAMES[chId]);

        return {
          quizId: quizId,
          chapterId: chId,
          isFinal: false,
          unlocked: unlocked,
          passed: isPassed,
          exempted: st.status === "exempted" && !hasPassedAttempt,
          attemptsCount: attempts.length,
          best: best,
          coverCls: isOcean ? ("udacity-card__cover--ocean-" + num) : ("udacity-card__cover--std-" + num),
          badgeText: isOcean ? ocean.badge : ("CHƯƠNG 0" + num),
          title: isOcean
            ? ("Tầng " + num + " • " + ocean.challenge)
            : ("Kiểm tra cuối chương " + num + " • " + cleanChName),
          desc: isOcean
            ? (ocean.tier + " (" + ocean.range + ") — " + cleanChName + ".")
            : (stripEmoji(qObj.description || chObj.pedagogicalGoal || ("Đánh giá kiến thức trọng tâm " + cleanChName + " để mở khóa chương tiếp theo."))),
          metaLine: totalQ + " câu • " + timeMin + " phút • Đạt ≥ " + passScore + "/" + totalQ,
          lockReason: "Hoàn thành và đạt kiểm tra chương " + (num - 1) + " để mở."
        };
      });

      var feRules = (fe && fe.rules) ? fe.rules : {};
      var feTotalQ = feRules.examQuestionCount || (fe && Array.isArray(fe.theoryQuestions) ? fe.theoryQuestions.length : 25) || 25;
      var fePass = feRules.passScore || 18;
      var feTime = feRules.timeLimitMinutes || 40;
      var feAttempts = getAttemptsForQuiz("quiz-final", "final");
      var feBest = null;
      var fePassed = false;
      feAttempts.forEach(function (a) {
        var sc = Number(a.score) || 0;
        var tot = Number(a.total) || feTotalQ;
        if (!feBest || sc > feBest.score) feBest = { score: sc, total: tot };
        if (a.passed || sc >= fePass) fePassed = true;
      });
      var feUnlocked = fullAccess || passedChapterCount >= 5;

      items.push({
        quizId: "quiz-final",
        chapterId: "final",
        isFinal: true,
        unlocked: feUnlocked,
        passed: fePassed,
        exempted: false,
        attemptsCount: feAttempts.length,
        best: feBest,
        coverCls: isOcean ? "udacity-card__cover--ocean-final" : "udacity-card__cover--std-final",
        badgeText: isOcean ? "TỔNG KẾT • 11.000M" : "THI CUỐI KỲ",
        title: isOcean
          ? "Thử thách Tổng kết Rãnh Mariana"
          : "Bài thi Tổng kết Cuối kỳ CSE122",
        desc: isOcean
          ? "Chinh phục toàn bộ 5 tầng biển sâu (0–11.000m) với 25 câu tổng hợp kiến thức cốt lõi."
          : "Tổng hợp kiến thức trọng tâm cả 5 chương học CSE122 trong một bài đánh giá hoàn chỉnh.",
        metaLine: (fe && fe.practicalCapstone)
          ? (feTotalQ + " câu (60%) + Capstone (40%) • " + feTime + " phút")
          : (feTotalQ + " câu • " + feTime + " phút • Đạt ≥ " + fePass + "/" + feTotalQ),
        lockReason: "Hoàn thành và đạt đủ 5/5 chương (" + passedChapterCount + "/5) để mở bài thi cuối kỳ."
      });

      return items;
    }

    function renderHub(curriculum) {
      var isOcean = getMode() === "ocean";
      if (eyebrowEl) {
        eyebrowEl.textContent = isOcean ? "Thử thách qua tầng" : "Đánh giá qua chương";
      }
      if (titleEl) {
        titleEl.textContent = isOcean ? "Hải đồ thử thách cuối tầng" : "Trung tâm kiểm tra";
      }
      if (subEl) {
        subEl.textContent = isOcean
          ? "Chọn thử thách ở từng tầng biển để mở độ sâu tiếp theo, hoặc chinh phục Rãnh Mariana khi đã vượt qua đủ 5 tầng."
          : "Chọn bài kiểm tra cuối chương để mở khóa chương tiếp theo, hoặc làm bài thi tổng kết cuối kỳ khi đã hoàn thành đủ 5 chương.";
      }

      var items = buildQuizItems(curriculum);
      var counts = {
        all: items.length,
        open: items.filter(function (x) { return x.unlocked; }).length,
        passed: items.filter(function (x) { return x.passed; }).length,
        locked: items.filter(function (x) { return !x.unlocked; }).length
      };

      if (filterWrap) {
        filterWrap.querySelectorAll("[data-qhub-filter]").forEach(function (btn) {
          var key = btn.getAttribute("data-qhub-filter");
          var labels = {
            all: "Tất cả (" + counts.all + ")",
            open: "Có thể làm (" + counts.open + ")",
            passed: "Đã đạt (" + counts.passed + ")",
            locked: "Chưa mở (" + counts.locked + ")"
          };
          if (labels[key]) btn.textContent = labels[key];
          var isOn = key === activeFilter;
          btn.classList.toggle("is-on", isOn);
          btn.setAttribute("aria-pressed", isOn ? "true" : "false");
        });
      }

      var filtered = items.filter(function (item) {
        if (activeFilter === "open") return item.unlocked;
        if (activeFilter === "passed") return item.passed;
        if (activeFilter === "locked") return !item.unlocked;
        return true;
      });

      if (!filtered.length) {
        grid.innerHTML =
          '<section class="card" style="grid-column: 1 / -1;">' +
            '<p class="text-secondary" style="margin:0;">Không có bài kiểm tra nào thuộc nhóm bộ lọc này.</p>' +
          "</section>";
        return;
      }

      grid.innerHTML = filtered.map(function (item) {
        var dotCls = item.passed
          ? (item.exempted ? "udacity-card__dot--exempt" : "udacity-card__dot--done")
          : item.unlocked
            ? "udacity-card__dot--active"
            : "udacity-card__dot--muted";

        var statusText = item.passed
          ? (item.best
              ? ("Đã đạt • Cao nhất " + item.best.score + "/" + item.best.total + " (" + item.attemptsCount + " lần)")
              : (item.exempted ? "Đã miễn trừ chương" : "Đã đạt yêu cầu"))
          : item.unlocked
            ? (item.best
                ? ("Chưa đạt • Cao nhất " + item.best.score + "/" + item.best.total + " (" + item.attemptsCount + " lần)")
                : "Sẵn sàng làm bài")
            : item.lockReason;

        var actionLabel = item.unlocked
          ? (item.attemptsCount > 0 ? "Làm lại" : "Bắt đầu làm")
          : (item.isFinal ? "Chưa mở" : "Mở khóa 3 phút");

        var isInteractive = item.unlocked || !item.isFinal;

        return (
          '<article class="udacity-card' + (item.unlocked ? "" : " udacity-card--locked") + '"' +
            (isInteractive ? ' tabindex="0" role="button"' : ' aria-disabled="true"') +
            ' data-qhub-quiz="' + esc(item.quizId) + '"' +
            ' data-qhub-ch="' + esc(item.chapterId) + '"' +
            ' data-qhub-unlocked="' + (item.unlocked ? "1" : "0") + '"' +
            ' data-qhub-final="' + (item.isFinal ? "1" : "0") + '">' +
            '<div class="udacity-card__cover ' + item.coverCls + '">' +
              '<span class="udacity-card__badge">' + esc(item.badgeText) + "</span>" +
            "</div>" +
            '<div class="udacity-card__body">' +
              '<h2 class="udacity-card__title">' + esc(item.title) + "</h2>" +
              '<p class="udacity-card__desc">' + esc(item.desc) + "</p>" +
              '<p class="udacity-card__status">' +
                '<span class="udacity-card__dot ' + dotCls + '" aria-hidden="true"></span>' +
                "<span>" + esc(statusText) + "</span>" +
              "</p>" +
            "</div>" +
            '<div class="udacity-card__foot">' +
              "<span>" + esc(item.metaLine) + "</span>" +
              '<span class="udacity-card__action">' + esc(actionLabel) + "</span>" +
            "</div>" +
          "</article>"
        );
      }).join("");

      grid.querySelectorAll("[data-qhub-quiz]").forEach(function (card) {
        function activate() {
          var qid = card.getAttribute("data-qhub-quiz");
          var chId = card.getAttribute("data-qhub-ch");
          var unlocked = card.getAttribute("data-qhub-unlocked") === "1";
          var isFinal = card.getAttribute("data-qhub-final") === "1";

          if (unlocked) {
            window.location.href = "student-quiz.html?quiz=" + encodeURIComponent(qid);
          } else if (!isFinal) {
            openLockedChapterModal(chId, currentCurriculum, refreshHub);
          } else {
            S.toast("Chưa mở bài thi cuối kỳ", "Hãy hoàn thành và đạt kiểm tra đủ 5/5 chương trước khi làm bài thi tổng kết.", "info");
          }
        }
        card.addEventListener("click", activate);
        card.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            activate();
          }
        });
      });
    }

    if (filterWrap) {
      filterWrap.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-qhub-filter]");
        if (!btn) return;
        activeFilter = btn.getAttribute("data-qhub-filter") || "all";
        if (currentCurriculum) renderHub(currentCurriculum);
      });
    }

    function refreshHub() {
      loadStudentCurriculum(getMode()).then(function (curriculum) {
        currentCurriculum = curriculum;
        syncTopbarProgress(curriculum);
        renderHub(curriculum);
      });
    }

    refreshHub();
    window.addEventListener("thp:modechange", refreshHub);
    window.addEventListener("thp:deepcschange", function () {
      if (currentCurriculum) renderHub(currentCurriculum);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!window.THPStore) return;
    var f = fileName();
    if (f.indexOf("student-") === 0) {
      loadStudentCurriculum(getMode()).then(syncTopbarProgress);
    }
    if (f === "student-dashboard.html") initStudentDashboard();
    else if (f === "student-lesson-view.html") initStudentLessonView();
    else if (f === "student-practice-detail.html") initStudentPracticeDetail();
    else if (f === "student-practice-do.html") initStudentPracticeDo();
    else if (f === "student-my-assignments.html") initStudentAssignments();
    else if (f === "student-quiz-list.html") initStudentQuizList();
    else if (f === "student-quiz.html") initStudentQuiz();
  });
})();
