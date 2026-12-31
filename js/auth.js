/* ============================================================
   TinHocPortal — auth.js
   Hệ thống đăng nhập thật, phân quyền theo vai trò, lưu trữ tài khoản
   và đồng bộ sinh viên giữa Đăng ký / Giảng viên / Quản trị viên.
   ============================================================ */
(function () {
  "use strict";

  var ACCOUNTS_KEY = "thp_accounts_v2";
  var SESSION_KEY = "thp_session_v2";
  var RESET_KEY = "thp_reset_email_v1";

  var ROLE_META = {
    student: {
      label: "Sinh viên",
      badge: "SINH VIÊN",
      home: "student-dashboard.html",
      helpPage: "student-account.html",
      logoutNote: "Hãy lưu bài đang làm trước khi đăng xuất."
    },
    teacher: {
      label: "Giảng viên",
      badge: "GIẢNG VIÊN",
      home: "teacher-dashboard.html",
      helpPage: "teacher-account.html",
      logoutNote: "Hãy kiểm tra hàng chờ chấm bài trước khi đăng xuất."
    },
    admin: {
      label: "Quản trị viên",
      badge: "QUẢN TRỊ",
      home: "admin-dashboard.html",
      helpPage: "admin-account.html",
      logoutNote: "Các thay đổi chưa lưu sẽ bị hủy."
    }
  };

  var DEFAULT_ACCOUNTS = [
    /* --- Sinh viên lớp CSE122.01 (12 sinh viên) --- */
    {
      id: "sv-01", code: "CSE12201", name: "Nguyễn Minh An", email: "minhan@example.com",
      password: "12345678", role: "student", unit: "CSE122.01", phone: "0901 234 567",
      status: "active", gpa: 8.6, progress: 26, completedLessons: 8,
      tracking: "TH-W02 đã nộp", trackingType: "done", actionLabel: "Xem bài nộp", actionHref: "teacher-grading.html"
    },
    {
      id: "sv-full", code: "CSE12299", name: "Nguyễn Toàn Khóa", email: "fullaccess@example.com",
      password: "12345678", role: "student", unit: "CSE122.01", phone: "0900 999 888",
      status: "active", fullAccess: true, gpa: 9.5, progress: 100, completedLessons: 31,
      tracking: "Mở toàn bộ 5 chương (31 bài)", trackingType: "done", actionLabel: "Xem bài nộp", actionHref: "teacher-grading.html"
    },
    {
      id: "sv-02", code: "CSE12202", name: "Lê Gia Bảo", email: "bao.le@example.com",
      password: "12345678", role: "student", unit: "CSE122.01", phone: "0902 345 678",
      status: "active", gpa: 8.1, progress: 23, completedLessons: 7,
      tracking: "TH-E03 chờ chấm", trackingType: "pending", actionLabel: "Chấm bài", actionHref: "teacher-grading.html"
    },
    {
      id: "sv-03", code: "CSE12203", name: "Phạm Khánh Linh", email: "linh.pham@example.com",
      password: "12345678", role: "student", unit: "CSE122.01", phone: "0903 456 789",
      status: "disabled", gpa: 7.4, progress: 19, completedLessons: 6,
      tracking: "TH-W02 chờ chấm", trackingType: "pending", actionLabel: "Chấm bài", actionHref: "teacher-grading.html"
    },
    {
      id: "sv-04", code: "CSE12204", name: "Trần Đức Nam", email: "nam.tran@example.com",
      password: "12345678", role: "student", unit: "CSE122.01", phone: "0904 567 890",
      status: "active", gpa: 5.2, progress: 16, completedLessons: 5,
      tracking: "Cần hỗ trợ Excel", trackingType: "support", actionLabel: "Xem phân tích", actionHref: "teacher-analysis.html"
    },
    {
      id: "sv-05", code: "CSE12205", name: "Vũ Ngọc Mai", email: "mai.vu@example.com",
      password: "12345678", role: "student", unit: "CSE122.01", phone: "0905 678 901",
      status: "active", gpa: 5.5, progress: 19, completedLessons: 6,
      tracking: "Cần hỗ trợ Excel • Biểu đồ", trackingType: "support", actionLabel: "Xem phân tích", actionHref: "teacher-analysis.html"
    },
    {
      id: "sv-06", code: "CSE12206", name: "Đỗ Minh Quân", email: "quan.do@example.com",
      password: "12345678", role: "student", unit: "CSE122.01", phone: "0906 789 012",
      status: "active", gpa: 5.8, progress: 16, completedLessons: 5,
      tracking: "Cần hỗ trợ Word • Styles", trackingType: "support", actionLabel: "Xem phân tích", actionHref: "teacher-analysis.html"
    },
    {
      id: "sv-07", code: "CSE12207", name: "Lê Thu Trang", email: "trang.le@example.com",
      password: "12345678", role: "student", unit: "CSE122.01", phone: "0907 890 123",
      status: "active", gpa: 5.9, progress: 23, completedLessons: 7,
      tracking: "Cần hỗ trợ PowerPoint", trackingType: "support", actionLabel: "Xem phân tích", actionHref: "teacher-analysis.html"
    },
    {
      id: "sv-08", code: "CSE12208", name: "Hoàng Anh Tuấn", email: "tuan.hoang@example.com",
      password: "12345678", role: "student", unit: "CSE122.01", phone: "0908 112 233",
      status: "active", gpa: 9.0, progress: 32, completedLessons: 10,
      tracking: "Hoàn thành kiểm tra Ch.1", trackingType: "done", actionLabel: "Xem bài nộp", actionHref: "teacher-grading.html"
    },
    {
      id: "sv-09", code: "CSE12209", name: "Nguyễn Thảo Vy", email: "vy.nguyen@example.com",
      password: "12345678", role: "student", unit: "CSE122.01", phone: "0909 223 344",
      status: "active", gpa: 8.4, progress: 26, completedLessons: 8,
      tracking: "TH-W02 đã nộp", trackingType: "done", actionLabel: "Xem bài nộp", actionHref: "teacher-grading.html"
    },
    {
      id: "sv-10", code: "CSE12210", name: "Phạm Quốc Khánh", email: "khanh.pham@example.com",
      password: "12345678", role: "student", unit: "CSE122.01", phone: "0910 334 455",
      status: "active", gpa: 7.8, progress: 23, completedLessons: 7,
      tracking: "TH-E03 chờ chấm", trackingType: "pending", actionLabel: "Chấm bài", actionHref: "teacher-grading.html"
    },
    {
      id: "sv-11", code: "CSE12211", name: "Bùi Hải Yến", email: "yen.bui@example.com",
      password: "12345678", role: "student", unit: "CSE122.01", phone: "0911 445 566",
      status: "active", gpa: 8.9, progress: 29, completedLessons: 9,
      tracking: "Hoàn thành Ch.1 • 9.0", trackingType: "done", actionLabel: "Xem bài nộp", actionHref: "teacher-grading.html"
    },
    {
      id: "sv-12", code: "CSE12212", name: "Trịnh Văn Khoa", email: "khoa.trinh@example.com",
      password: "12345678", role: "student", unit: "CSE122.01", phone: "0912 556 677",
      status: "active", gpa: 7.2, progress: 19, completedLessons: 6,
      tracking: "Đang làm TH-E03", trackingType: "normal", actionLabel: "Xem tiến độ", actionHref: "teacher-analysis.html"
    },

    /* --- Sinh viên lớp CSE122.02 (8 sinh viên) --- */
    {
      id: "sv-13", code: "CSE12237", name: "Đặng Quang Huy", email: "huy.dang@example.com",
      password: "12345678", role: "student", unit: "CSE122.02", phone: "0913 111 222",
      status: "active", gpa: 8.5, progress: 26, completedLessons: 8,
      tracking: "TH-W02 đã nộp", trackingType: "done", actionLabel: "Xem bài nộp", actionHref: "teacher-grading.html"
    },
    {
      id: "sv-14", code: "CSE12238", name: "Vũ Thảo My", email: "my.vu@example.com",
      password: "12345678", role: "student", unit: "CSE122.02", phone: "0914 222 333",
      status: "active", gpa: 7.9, progress: 23, completedLessons: 7,
      tracking: "TH-E03 chờ chấm", trackingType: "pending", actionLabel: "Chấm bài", actionHref: "teacher-grading.html"
    },
    {
      id: "sv-15", code: "CSE12239", name: "Bùi Minh Quân", email: "quan.bui@example.com",
      password: "12345678", role: "student", unit: "CSE122.02", phone: "0915 333 444",
      status: "active", gpa: 5.6, progress: 16, completedLessons: 5,
      tracking: "Cần hỗ trợ PowerPoint", trackingType: "support", actionLabel: "Xem phân tích", actionHref: "teacher-analysis.html"
    },
    {
      id: "sv-16", code: "CSE12240", name: "Ngô Phương Anh", email: "anh.ngo@example.com",
      password: "12345678", role: "student", unit: "CSE122.02", phone: "0916 444 555",
      status: "active", gpa: 8.8, progress: 29, completedLessons: 9,
      tracking: "Hoàn thành kiểm tra Ch.1", trackingType: "done", actionLabel: "Xem bài nộp", actionHref: "teacher-grading.html"
    },
    {
      id: "sv-17", code: "CSE12241", name: "Lý Hoàng Long", email: "long.ly@example.com",
      password: "12345678", role: "student", unit: "CSE122.02", phone: "0917 555 666",
      status: "active", gpa: 7.5, progress: 23, completedLessons: 7,
      tracking: "TH-W02 chờ chấm", trackingType: "pending", actionLabel: "Chấm bài", actionHref: "teacher-grading.html"
    },
    {
      id: "sv-18", code: "CSE12242", name: "Đinh Bảo Ngọc", email: "ngoc.dinh@example.com",
      password: "12345678", role: "student", unit: "CSE122.02", phone: "0918 666 777",
      status: "active", gpa: 8.2, progress: 26, completedLessons: 8,
      tracking: "TH-W02 đã nộp", trackingType: "done", actionLabel: "Xem bài nộp", actionHref: "teacher-grading.html"
    },
    {
      id: "sv-19", code: "CSE12243", name: "Phan Thành Đạt", email: "dat.phan@example.com",
      password: "12345678", role: "student", unit: "CSE122.02", phone: "0919 777 888",
      status: "active", gpa: 5.4, progress: 13, completedLessons: 4,
      tracking: "Cần hỗ trợ Mail Merge", trackingType: "support", actionLabel: "Xem phân tích", actionHref: "teacher-analysis.html"
    },
    {
      id: "sv-20", code: "CSE12244", name: "Cao Minh Thư", email: "thu.cao@example.com",
      password: "12345678", role: "student", unit: "CSE122.02", phone: "0920 888 999",
      status: "active", gpa: 9.1, progress: 32, completedLessons: 10,
      tracking: "Hoàn thành Ch.1 • 9.1", trackingType: "done", actionLabel: "Xem bài nộp", actionHref: "teacher-grading.html"
    },

    /* --- Giảng viên --- */
    {
      id: "gv-01", code: "GV-004", name: "Trần Thu Hà", email: "ha.tran@example.com",
      password: "12345678", role: "teacher", unit: "Bộ môn Tin", phone: "0912 889 456",
      status: "active"
    },
    {
      id: "gv-02", code: "GV-008", name: "Vũ Quốc Bảo", email: "bao.vu@example.com",
      password: "12345678", role: "teacher", unit: "Bộ môn Tin", phone: "0913 778 234",
      status: "active"
    },
    {
      id: "gv-03", code: "GV-011", name: "Lê Minh Đức", email: "duc.le@example.com",
      password: "12345678", role: "teacher", unit: "Bộ môn Tin", phone: "0914 667 123",
      status: "active"
    },

    /* --- Quản trị viên --- */
    {
      id: "adm-01", code: "ADM-01", name: "Phạm Hoàng An", email: "hoangan@example.com",
      password: "12345678", role: "admin", unit: "Toàn hệ thống", phone: "0988 112 233",
      status: "active"
    }
  ];

  function isInPagesDir() {
    var path = window.location.pathname.replace(/\\/g, "/");
    return path.indexOf("/pages/") !== -1;
  }

  function pageUrl(filename) {
    return isInPagesDir() ? filename : "pages/" + filename;
  }

  function currentFilename() {
    var path = window.location.pathname.replace(/\\/g, "/");
    if (path.length > 1 && path.charAt(path.length - 1) === "/") {
      var trimmed = path.replace(/\/+$/, "");
      var seg = trimmed.split("/").pop() || "";
      if (/\/pages\/[^/]+$/i.test(trimmed) && seg.indexOf(".") === -1) {
        return seg + ".html";
      }
      return "index.html";
    }
    var parts = path.split("/");
    var name = parts[parts.length - 1] || "index.html";
    if (name.indexOf(".") === -1) name += ".html";
    return name;
  }

  function getInitial(name) {
    if (!name) return "U";
    var parts = String(name).trim().split(/\s+/);
    var last = parts[parts.length - 1] || "U";
    return last.charAt(0).toUpperCase();
  }

  function getFirstName(name) {
    if (!name) return "";
    var parts = String(name).trim().split(/\s+/);
    if (parts.length >= 2) {
      return parts.slice(-2).join(" ");
    }
    return parts[0];
  }

  function getAccounts() {
    try {
      var raw = localStorage.getItem(ACCOUNTS_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          var changed = false;
          DEFAULT_ACCOUNTS.forEach(function (def) {
            if (!def.fullAccess) return;
            var found = parsed.find(function (u) {
              return u && (u.id === def.id || (u.email && u.email.toLowerCase() === def.email.toLowerCase()));
            });
            if (!found) {
              parsed.splice(1, 0, Object.assign({}, def));
              changed = true;
            } else if (!found.fullAccess) {
              found.fullAccess = true;
              changed = true;
            }
          });
          if (changed) saveAccounts(parsed);
          return parsed;
        }
      }
    } catch (e) {}
    var cloned = DEFAULT_ACCOUNTS.map(function (a) {
      return Object.assign({}, a);
    });
    saveAccounts(cloned);
    return cloned;
  }

  function saveAccounts(list) {
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function findByEmail(email) {
    var normalized = String(email || "").trim().toLowerCase();
    return getAccounts().find(function (u) {
      return u.email.toLowerCase() === normalized;
    }) || null;
  }

  function findById(id) {
    return getAccounts().find(function (u) {
      return u.id === id;
    }) || null;
  }

  function getSession() {
    var raw = null;
    try {
      raw = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY);
    } catch (e) {}
    if (!raw) return null;
    try {
      var session = JSON.parse(raw);
      if (!session || !session.id) return null;
      var latest = findById(session.id) || findByEmail(session.email);
      if (!latest || latest.status === "disabled") {
        clearSession();
        return null;
      }
      return {
        id: latest.id,
        code: latest.code,
        name: latest.name,
        email: latest.email,
        role: latest.role,
        unit: latest.unit,
        phone: latest.phone || "",
        status: latest.status,
        fullAccess: !!latest.fullAccess
      };
    } catch (e) {
      return null;
    }
  }

  function saveSession(user, remember) {
    var payload = JSON.stringify({
      id: user.id,
      code: user.code,
      name: user.name,
      email: user.email,
      role: user.role,
      unit: user.unit,
      phone: user.phone || "",
      fullAccess: !!user.fullAccess,
      loggedInAt: new Date().toISOString()
    });
    try {
      localStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(SESSION_KEY);
      if (remember) {
        localStorage.setItem(SESSION_KEY, payload);
      } else {
        sessionStorage.setItem(SESSION_KEY, payload);
      }
    } catch (e) {}
  }

  function clearSession() {
    try {
      localStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(SESSION_KEY);
    } catch (e) {}
  }

  function login(email, password, remember) {
    var normalized = String(email || "").trim().toLowerCase();
    var pw = String(password || "");
    if (!normalized || normalized.indexOf("@") === -1) {
      return { ok: false, code: "invalid_email", message: "Vui lòng nhập địa chỉ email hợp lệ." };
    }
    if (!pw) {
      return { ok: false, code: "empty_password", message: "Vui lòng nhập mật khẩu." };
    }
    var user = findByEmail(normalized);
    if (!user || user.password !== pw) {
      return { ok: false, code: "invalid_credentials", message: "Email hoặc mật khẩu không chính xác. Vui lòng kiểm tra lại." };
    }
    if (user.status === "disabled") {
      return { ok: false, code: "disabled", message: "Tài khoản tạm bị vô hiệu hóa. Vui lòng liên hệ quản trị viên." };
    }
    saveSession(user, !!remember);
    return { ok: true, user: user };
  }

  function register(payload) {
    var name = String(payload.name || "").trim();
    var code = String(payload.code || "").trim().toUpperCase();
    var email = String(payload.email || "").trim().toLowerCase();
    var password = String(payload.password || "");
    var confirmPassword = String(payload.confirmPassword || "");
    var unit = String(payload.unit || "CSE122.01").trim() || "CSE122.01";

    if (name.length < 2) {
      return { ok: false, message: "Vui lòng nhập họ và tên đầy đủ." };
    }
    if (!code) {
      return { ok: false, message: "Vui lòng nhập mã sinh viên." };
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { ok: false, message: "Email sinh viên chưa đúng định dạng." };
    }
    if (password.length < 8 || !/[a-zA-Z]/.test(password) || !/\d/.test(password)) {
      return { ok: false, message: "Mật khẩu phải có tối thiểu 8 ký tự, gồm cả chữ cái và chữ số." };
    }
    if (password !== confirmPassword) {
      return { ok: false, message: "Mật khẩu xác nhận chưa trùng khớp." };
    }

    var accounts = getAccounts();
    if (accounts.some(function (u) { return u.email.toLowerCase() === email; })) {
      return { ok: false, message: "Email này đã được đăng ký. Vui lòng đăng nhập hoặc dùng email khác." };
    }
    if (accounts.some(function (u) { return u.code && u.code.toUpperCase() === code; })) {
      return { ok: false, message: "Mã sinh viên này đã tồn tại trong hệ thống." };
    }

    var newUser = {
      id: "sv-" + Date.now(),
      code: code,
      name: name,
      email: email,
      password: password,
      role: "student",
      unit: unit,
      phone: "",
      status: "active",
      gpa: 0,
      progress: 0,
      completedLessons: 0,
      tracking: "Mới đăng ký • Chưa nộp bài",
      trackingType: "normal",
      actionLabel: "Xem tiến độ",
      actionHref: "teacher-analysis.html"
    };
    accounts.unshift(newUser);
    saveAccounts(accounts);
    if (window.THPMockApi && typeof window.THPMockApi.upsertUser === "function") {
      window.THPMockApi.upsertUser(newUser);
    }
    saveSession(newUser, true);
    return { ok: true, user: newUser };
  }

  function addAccount(data) {
    var name = String(data.name || "").trim();
    var email = String(data.email || "").trim().toLowerCase();
    var role = data.role || "student";
    var unit = String(data.unit || (role === "teacher" ? "Bộ môn Tin" : role === "admin" ? "Toàn hệ thống" : "CSE122.01")).trim();
    var status = data.status === "disabled" ? "disabled" : "active";
    var password = String(data.password || "12345678");
    var code = String(data.code || "").trim().toUpperCase();

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { ok: false, message: "Vui lòng nhập đầy đủ họ tên và email hợp lệ." };
    }
    var accounts = getAccounts();
    if (accounts.some(function (u) { return u.email.toLowerCase() === email; })) {
      return { ok: false, message: "Email đã tồn tại trong hệ thống." };
    }

    if (!code) {
      var prefix = role === "teacher" ? "GV-" : role === "admin" ? "ADM-" : "CSE122";
      code = prefix + String(accounts.length + 1).padStart(2, "0");
    }

    var created = {
      id: role.slice(0, 2) + "-" + Date.now(),
      code: code,
      name: name,
      email: email,
      password: password,
      role: role,
      unit: unit,
      phone: String(data.phone || "").trim(),
      status: status,
      gpa: typeof data.gpa === "number" ? data.gpa : 0,
      progress: typeof data.progress === "number" ? data.progress : 0,
      completedLessons: typeof data.completedLessons === "number" ? data.completedLessons : 0,
      tracking: data.tracking || "Mới thêm vào lớp",
      trackingType: data.trackingType || "normal",
      actionLabel: data.actionLabel || "Xem tiến độ",
      actionHref: data.actionHref || "teacher-analysis.html"
    };
    accounts.unshift(created);
    saveAccounts(accounts);
    if (window.THPMockApi && typeof window.THPMockApi.upsertUser === "function") {
      window.THPMockApi.upsertUser(created);
    }
    return { ok: true, user: created };
  }

  function updateAccount(id, patch) {
    var accounts = getAccounts();
    var idx = accounts.findIndex(function (u) { return u.id === id; });
    if (idx === -1) return { ok: false, message: "Không tìm thấy tài khoản." };

    if (patch.email) {
      var nextEmail = String(patch.email).trim().toLowerCase();
      var duplicate = accounts.some(function (u, i) {
        return i !== idx && u.email.toLowerCase() === nextEmail;
      });
      if (duplicate) return { ok: false, message: "Email đã được sử dụng bởi tài khoản khác." };
      patch.email = nextEmail;
    }

    accounts[idx] = Object.assign({}, accounts[idx], patch);
    saveAccounts(accounts);
    if (window.THPMockApi && typeof window.THPMockApi.upsertUser === "function") {
      window.THPMockApi.upsertUser(accounts[idx]);
    }

    var current = getSession();
    if (current && current.id === id) {
      var isRemembered = !!localStorage.getItem(SESSION_KEY);
      if (accounts[idx].status === "disabled") {
        clearSession();
      } else {
        saveSession(accounts[idx], isRemembered);
      }
    }
    return { ok: true, user: accounts[idx] };
  }

  function deleteAccount(id) {
    var accounts = getAccounts();
    var target = accounts.find(function (u) { return u.id === id; });
    if (!target) return { ok: false, message: "Không tìm thấy tài khoản." };
    var current = getSession();
    if (current && current.id === id) {
      return { ok: false, message: "Không thể tự xóa tài khoản đang đăng nhập." };
    }
    var next = accounts.filter(function (u) { return u.id !== id; });
    saveAccounts(next);
    if (window.THPMockApi && typeof window.THPMockApi.deleteUserByAppId === "function") {
      window.THPMockApi.deleteUserByAppId(id);
    }
    return { ok: true, user: target };
  }

  function changePassword(currentPw, newPw, confirmPw) {
    var session = getSession();
    if (!session) return { ok: false, message: "Phiên đăng nhập đã hết hạn." };
    var user = findById(session.id);
    if (!user) return { ok: false, message: "Không tìm thấy tài khoản." };
    if (user.password !== String(currentPw || "")) {
      return { ok: false, message: "Mật khẩu hiện tại không chính xác." };
    }
    if (String(newPw || "").length < 8 || !/[a-zA-Z]/.test(newPw) || !/\d/.test(newPw)) {
      return { ok: false, message: "Mật khẩu mới phải có tối thiểu 8 ký tự, gồm chữ và số." };
    }
    if (newPw !== confirmPw) {
      return { ok: false, message: "Xác nhận mật khẩu mới chưa trùng khớp." };
    }
    if (newPw === user.password) {
      return { ok: false, message: "Mật khẩu mới phải khác mật khẩu hiện tại." };
    }
    return updateAccount(user.id, { password: newPw });
  }

  function getDashboardUrl(role) {
    var meta = ROLE_META[role] || ROLE_META.student;
    return pageUrl(meta.home);
  }

  function logout(redirect) {
    clearSession();
    if (redirect !== false) {
      window.location.href = pageUrl("login.html") + "?loggedout=1";
    }
  }

  /* ---------- Chuyển đổi Shell cho trang dùng chung (profile, settings, notifications) ---------- */
  function adaptSharedShell(user) {
    var meta = ROLE_META[user.role] || ROLE_META.student;
    document.body.setAttribute("data-role", user.role);

    var roleBadge = document.querySelector(".sidebar__brand .badge");
    if (roleBadge) {
      if (user.role === "teacher" || user.role === "student") {
        roleBadge.remove();
      } else {
        roleBadge.textContent = meta.badge;
      }
    }

    var nav = document.querySelector(".sidebar__nav");
    if (nav) {
      var items = [];
      if (user.role === "teacher") {
        items = [
          { href: "teacher-dashboard.html", label: "Tổng quan" },
          { href: "teacher-my-classes.html", label: "Sinh viên" },
          { href: "teacher-practice-manage.html", label: "Bài thực hành" },
          { href: "teacher-lesson-manage.html", label: "Bài giảng" },
          { href: "teacher-grading.html", label: "Chấm bài" },
          { href: "teacher-analysis.html", label: "Phân tích" }
        ];
      } else if (user.role === "admin") {
        items = [
          { href: "admin-dashboard.html", label: "Tổng quan" },
          { href: "admin-user-management.html", label: "Tài khoản" },
          { href: "admin-curriculum-config.html", label: "Chương trình" }
        ];
      } else {
        items = [
          { href: "student-dashboard.html", label: "Tổng quan" },
          { href: "student-lesson-view.html#state-chapter-list", label: "Bài giảng" },
          { href: "student-my-assignments.html", label: "Bài tập" },
          { href: "student-quiz-list.html", label: "Kiểm tra" },
          { href: "student-learning-results.html", label: "Kết quả" }
        ];
      }
      nav.setAttribute("aria-label", "Điều hướng " + meta.label.toLowerCase());
      nav.innerHTML = items.map(function (it) {
        return '<a class="nav-item" href="' + it.href + '"><span class="nav-item__dot"></span><span class="nav-item__label">' + it.label + "</span></a>";
      }).join("");
      if (window.THPIcons && typeof window.THPIcons.applyShellIcons === "function") {
        window.THPIcons.applyShellIcons(nav.parentElement || document);
      }
    }

    var helpLink = document.querySelector('.account-menu a[href$="-account.html"]');
    if (helpLink) helpLink.setAttribute("href", meta.helpPage);
  }

  /* ---------- Đồng bộ thông tin người dùng thật lên giao diện ---------- */
  function hydrateUserUI(user) {
    var meta = ROLE_META[user.role] || ROLE_META.student;
    var initial = getInitial(user.name);

    document.querySelectorAll(".topbar__name").forEach(function (el) {
      el.textContent = user.name;
    });
    document.querySelectorAll(".topbar__user .avatar").forEach(function (el) {
      el.textContent = initial;
    });

    var accMenu = document.querySelector("#account-menu .account-menu");
    if (accMenu) {
      accMenu.setAttribute("aria-label", "Menu tài khoản " + user.name);
      var nameEl = accMenu.querySelector(".account-menu__name");
      if (nameEl) nameEl.textContent = user.name;
      var metas = accMenu.querySelectorAll(".account-menu__meta");
      if (metas[0]) metas[0].textContent = meta.label + " • " + (user.unit || "CSE122");
      if (metas[1]) metas[1].textContent = user.email;

      if (!accMenu.querySelector('a[href="notifications.html"]')) {
        var notifLink = document.createElement("a");
        notifLink.className = "account-menu__item";
        notifLink.href = "notifications.html";
        if (window.THPIcons && typeof window.THPIcons.svg === "function") {
          var iconSpan = document.createElement("span");
          iconSpan.className = "account-menu__icon";
          iconSpan.setAttribute("aria-hidden", "true");
          iconSpan.innerHTML = window.THPIcons.svg("bell", { size: 18, strokeWidth: 1.5, className: "thp-icon--menu" });
          notifLink.appendChild(iconSpan);
        }
        var labelSpan = document.createElement("span");
        labelSpan.className = "account-menu__label";
        labelSpan.textContent = "Thông báo";
        notifLink.appendChild(labelSpan);

        var settingsAnchor = accMenu.querySelector('a[href="settings.html"]');
        if (settingsAnchor && settingsAnchor.nextSibling) {
          accMenu.insertBefore(notifLink, settingsAnchor.nextSibling);
        } else {
          var helpAnchor = accMenu.querySelector('a[href$="-account.html"]');
          if (helpAnchor) {
            accMenu.insertBefore(notifLink, helpAnchor);
          } else {
            accMenu.appendChild(notifLink);
          }
        }
      }
      if (window.THPStore && typeof window.THPStore.syncUnreadBadges === "function") {
        window.THPStore.syncUnreadBadges();
      }
    }

    var logoutModal = document.querySelector("#logout-confirm");
    if (logoutModal) {
      var mName = logoutModal.querySelector(".modal__name");
      if (mName) mName.textContent = user.name + " • " + meta.label;
      var mText = logoutModal.querySelector(".modal__text");
      if (mText) mText.textContent = meta.logoutNote;

      var logoutBtn = logoutModal.querySelector('a[href="login.html"]');
      if (logoutBtn) {
        logoutBtn.addEventListener("click", function (e) {
          e.preventDefault();
          logout(true);
        });
      }
    }

    // Lời chào trang Tổng quan
    var greet = document.querySelector(".greet");
    if (greet && user.role === "student") {
      greet.textContent = "Chào " + getFirstName(user.name);
    }
    var teacherHead = document.querySelector('body[data-role="teacher"] .page-head__title');
    if (teacherHead && currentFilename() === "teacher-dashboard.html") {
      teacherHead.textContent = "Chào " + user.name;
    }

    // Hồ sơ cá nhân (profile.html)
    if (currentFilename() === "profile.html") {
      hydrateProfilePage(user, meta);
    }
  }

  function hydrateProfilePage(user, meta) {
    var avatar = document.querySelector(".profile-avatar");
    if (avatar) avatar.textContent = getInitial(user.name);
    var pName = document.querySelector(".profile-identity__name");
    if (pName) pName.textContent = user.name;
    var pBadge = document.querySelector(".profile-identity .badge");
    if (pBadge) pBadge.textContent = meta.label + " • " + (user.unit || "CSE122");

    var fName = document.getElementById("profile-fullname");
    var fCode = document.getElementById("profile-student-id");
    var fEmail = document.getElementById("profile-email");
    var fPhone = document.getElementById("profile-phone");
    if (fName) fName.value = user.name;
    if (fCode) fCode.value = user.code || "";
    if (fEmail) fEmail.value = user.email;
    if (fPhone) fPhone.value = user.phone || "";

    var infoForm = document.querySelector('form[aria-labelledby="personal-heading"]');
    if (infoForm) {
      infoForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var nextName = fName ? fName.value.trim() : user.name;
        var nextPhone = fPhone ? fPhone.value.trim() : "";
        if (nextName.length < 2) {
          if (window.THPStore) {
            window.THPStore.toast("Họ tên chưa hợp lệ", "Vui lòng nhập họ và tên từ 2 ký tự trở lên.", "error");
          }
          if (fName) fName.focus();
          return;
        }
        var res = updateAccount(user.id, { name: nextName, phone: nextPhone });
        if (res.ok) {
          hydrateUserUI(res.user);
          if (window.THPStore) {
            window.THPStore.toast("Đã lưu thay đổi hồ sơ", "Thông tin cá nhân của " + res.user.name + " đã được cập nhật.");
          } else {
            window.location.hash = "toast-profile-saved";
          }
        }
      });
    }

    var pwForm = document.querySelector('form[aria-labelledby="password-heading"]');
    if (pwForm) {
      var curInput = document.getElementById("pw-current");
      var newInput = document.getElementById("pw-new");
      var cfmInput = document.getElementById("pw-confirm");
      if (curInput) curInput.value = "";
      if (newInput) newInput.value = "";
      if (cfmInput) cfmInput.value = "";

      var errBox = document.getElementById("pw-error-alert");
      if (!errBox) {
        errBox = document.createElement("div");
        errBox.id = "pw-error-alert";
        errBox.className = "alert alert--error";
        errBox.setAttribute("role", "alert");
        errBox.setAttribute("aria-live", "assertive");
        errBox.setAttribute("aria-atomic", "true");
        errBox.hidden = true;
        errBox.innerHTML = '<p class="alert__title">Không thể đổi mật khẩu</p><p class="alert__desc"></p>';
        pwForm.insertBefore(errBox, pwForm.children[1]);
      }

      pwForm.addEventListener("submit", function (e) {
        e.preventDefault();
        errBox.hidden = true;
        var res = changePassword(curInput.value, newInput.value, cfmInput.value);
        if (!res.ok) {
          errBox.querySelector(".alert__desc").textContent = res.message;
          errBox.hidden = false;
          return;
        }
        curInput.value = "";
        newInput.value = "";
        cfmInput.value = "";
        if (window.THPStore) {
          window.THPStore.toast("Đã cập nhật mật khẩu", "Mật khẩu mới đã được áp dụng cho tài khoản của bạn.");
        } else {
          window.location.hash = "toast-password-saved";
        }
      });
    }
  }

  /* ---------- Header công khai khi đã đăng nhập ---------- */
  function hydrateGuestHeader(session) {
    if (!session) return;
    var actions = document.querySelector(".site-header__actions");
    if (!actions) return;
    var meta = ROLE_META[session.role] || ROLE_META.student;
    var dashHref = getDashboardUrl(session.role);
    actions.innerHTML =
      '<a class="btn btn--primary" href="' + dashHref + '">Vào trang ' + meta.label.toLowerCase() + '</a>' +
      '<button class="btn btn--outline" type="button" id="thp-guest-logout">Đăng xuất</button>';
    var btn = document.getElementById("thp-guest-logout");
    if (btn) {
      btn.addEventListener("click", function () {
        logout(true);
      });
    }
  }

  /* ---------- Trang Đăng nhập (login.html) ---------- */
  function initLoginPage() {
    var form = document.querySelector("form.auth-card");
    if (!form) return;

    var emailInput = document.getElementById("login-email");
    var pwInput = document.getElementById("login-password");
    var rememberInput = form.querySelector('input[name="remember"]');
    var toggleBtn = form.querySelector(".field__toggle");
    var disabledAlert = document.getElementById("account-disabled");

    var statusAlert = document.getElementById("login-status-alert");
    if (!statusAlert) {
      statusAlert = document.createElement("div");
      statusAlert.id = "login-status-alert";
      statusAlert.className = "alert alert--error";
      statusAlert.setAttribute("role", "alert");
      statusAlert.setAttribute("aria-live", "assertive");
      statusAlert.setAttribute("aria-atomic", "true");
      statusAlert.hidden = true;
      statusAlert.innerHTML = '<p class="alert__title"></p><p class="alert__desc"></p>';
      form.insertBefore(statusAlert, form.firstChild);
    }

    function showStatus(type, title, desc) {
      statusAlert.className = "alert alert--" + type;
      statusAlert.querySelector(".alert__title").textContent = title;
      statusAlert.querySelector(".alert__desc").textContent = desc;
      statusAlert.hidden = false;
    }

    function hideAlerts() {
      statusAlert.hidden = true;
      if (disabledAlert) disabledAlert.hidden = true;
    }

    // Xử lý query params (loggedout / reset / next)
    var params = new URLSearchParams(window.location.search);
    if (params.get("loggedout") === "1") {
      showStatus("info", "Đã đăng xuất", "Phiên làm việc của bạn đã được đóng an toàn.");
    } else if (params.get("reset") === "1") {
      showStatus("success", "Đổi mật khẩu thành công", "Bạn có thể đăng nhập bằng mật khẩu mới.");
    } else if (params.get("next")) {
      showStatus("warning", "Cần đăng nhập để tiếp tục", "Vui lòng đăng nhập đúng vai trò để truy cập trang vừa yêu cầu.");
    }

    // Nếu đã đăng nhập sẵn, hiện banner chuyển nhanh về dashboard
    var existing = getSession();
    if (existing && !params.get("loggedout")) {
      var existingMeta = ROLE_META[existing.role] || ROLE_META.student;
      var quickWrap = document.createElement("div");
      quickWrap.className = "alert alert--info";
      quickWrap.innerHTML =
        '<p class="alert__title">Bạn đang đăng nhập với ' + existing.name + ' (' + existingMeta.label + ')</p>' +
        '<p class="alert__desc"><a href="' + getDashboardUrl(existing.role) + '" style="color: var(--c-primary-hover); font-weight: 600; text-decoration: underline;">Tiếp tục vào bảng điều khiển →</a></p>';
      form.insertBefore(quickWrap, form.firstChild);
    }

    // Hiện / Ẩn mật khẩu
    if (toggleBtn && pwInput) {
      toggleBtn.setAttribute("aria-pressed", "false");
      toggleBtn.setAttribute("aria-label", "Hiện mật khẩu");
      toggleBtn.addEventListener("click", function () {
        var isHidden = pwInput.type === "password";
        pwInput.type = isHidden ? "text" : "password";
        toggleBtn.textContent = isHidden ? "Ẩn" : "Hiện";
        toggleBtn.setAttribute("aria-pressed", isHidden ? "true" : "false");
        toggleBtn.setAttribute("aria-label", isHidden ? "Ẩn mật khẩu" : "Hiện mật khẩu");
      });
    }

    // Nút điền nhanh tài khoản dùng thử (chỉ điền ô nhập, vẫn kiểm tra xác thực thật)
    document.querySelectorAll("[data-fill-email]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        hideAlerts();
        if (emailInput) emailInput.value = btn.getAttribute("data-fill-email") || "";
        if (pwInput) pwInput.value = btn.getAttribute("data-fill-password") || "12345678";
        if (emailInput) emailInput.focus();
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      hideAlerts();

      var email = emailInput ? emailInput.value.trim() : "";
      var password = pwInput ? pwInput.value : "";
      var remember = rememberInput ? rememberInput.checked : false;

      var result = login(email, password, remember);
      if (!result.ok) {
        if (result.code === "disabled" && disabledAlert) {
          disabledAlert.hidden = false;
        } else {
          showStatus("error", "Đăng nhập không thành công", result.message);
        }
        return;
      }

      var nextPage = params.get("next");
      var target = getDashboardUrl(result.user.role);
      if (nextPage) {
        var trimmedNext = String(nextPage).trim();
        var hasUnsafeNext =
          /(?:https?:\/\/|\/\/|javascript:|data:|vbscript:)/i.test(trimmedNext) ||
          /[\r\n\t\\<>]/.test(trimmedNext);
        var matchNext = !hasUnsafeNext && /^(?:\.\/|pages\/)?([a-z0-9\-]+\.html)((?:\?[^#]*)?(?:#.*)?)$/i.exec(trimmedNext);
        if (matchNext) {
          var nextFile = matchNext[1];
          var nextSuffix = matchNext[2] || "";
          var lowerFile = nextFile.toLowerCase();
          var isAllowed =
            (result.user.role === "student" && lowerFile.indexOf("student-") === 0) ||
            (result.user.role === "teacher" && lowerFile.indexOf("teacher-") === 0) ||
            (result.user.role === "admin" && lowerFile.indexOf("admin-") === 0) ||
            lowerFile === "profile.html" ||
            lowerFile === "settings.html" ||
            lowerFile === "notifications.html";
          if (isAllowed) target = pageUrl(nextFile) + nextSuffix;
        }
      }

      window.location.href = target;
    });
  }

  /* ---------- Trang Đăng ký (register.html) ---------- */
  function initRegisterPage() {
    var form = document.querySelector("form.auth-card");
    if (!form) return;

    var alertBox = document.getElementById("register-status-alert");
    if (!alertBox) {
      alertBox = document.createElement("div");
      alertBox.id = "register-status-alert";
      alertBox.className = "alert alert--error";
      alertBox.setAttribute("role", "alert");
      alertBox.setAttribute("aria-live", "assertive");
      alertBox.setAttribute("aria-atomic", "true");
      alertBox.hidden = true;
      alertBox.innerHTML = '<p class="alert__title"></p><p class="alert__desc"></p>';
      form.insertBefore(alertBox, form.firstChild);
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      alertBox.hidden = true;

      var agree = form.querySelector('input[name="agree"]');
      if (agree && !agree.checked) {
        alertBox.className = "alert alert--error";
        alertBox.querySelector(".alert__title").textContent = "Thiếu xác nhận điều khoản";
        alertBox.querySelector(".alert__desc").textContent = "Vui lòng đọc và đánh dấu đồng ý với Điều khoản sử dụng & Chính sách bảo mật trước khi đăng ký.";
        alertBox.hidden = false;
        agree.focus();
        return;
      }

      var classSelect = document.getElementById("reg-class");
      var res = register({
        name: (document.getElementById("reg-name") || {}).value,
        code: (document.getElementById("reg-id") || {}).value,
        email: (document.getElementById("reg-email") || {}).value,
        password: (document.getElementById("reg-password") || {}).value,
        confirmPassword: (document.getElementById("reg-confirm") || {}).value,
        unit: classSelect ? classSelect.value : "CSE122.01"
      });

      if (!res.ok) {
        alertBox.className = "alert alert--error";
        alertBox.querySelector(".alert__title").textContent = "Đăng ký không thành công";
        alertBox.querySelector(".alert__desc").textContent = res.message;
        alertBox.hidden = false;
        return;
      }

      alertBox.className = "alert alert--success";
      alertBox.querySelector(".alert__title").textContent = "Đăng ký tài khoản thành công";
      alertBox.querySelector(".alert__desc").textContent = "Đang chuyển vào trang học tập của bạn...";
      alertBox.hidden = false;

      setTimeout(function () {
        window.location.href = getDashboardUrl("student");
      }, 650);
    });
  }

  /* ---------- Quên mật khẩu & Đặt lại mật khẩu ---------- */
  function initForgotPasswordPage() {
    var form = document.querySelector("form.auth-card");
    if (!form) return;
    var sentAlert = form.querySelector('[data-state="email-sent"]');
    var notFoundAlert = form.querySelector('[data-state="email-not-found"]');
    var emailInput = document.getElementById("forgot-email");
    if (sentAlert) sentAlert.hidden = true;
    if (notFoundAlert) notFoundAlert.hidden = true;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (sentAlert) sentAlert.hidden = true;
      if (notFoundAlert) notFoundAlert.hidden = true;
      var email = emailInput ? emailInput.value.trim().toLowerCase() : "";
      var user = findByEmail(email);
      if (!user) {
        if (notFoundAlert) notFoundAlert.hidden = false;
        return;
      }
      try { sessionStorage.setItem(RESET_KEY, user.email); } catch (err) {}
      if (sentAlert) {
        var desc = sentAlert.querySelector(".alert__desc");
        if (desc) {
          desc.innerHTML = 'Đã gửi hướng dẫn tới <strong>' + user.email + '</strong>. <a href="reset-password.html" style="color: var(--c-success); font-weight: 600; text-decoration: underline;">Mở liên kết đặt lại mật khẩu →</a>';
        }
        sentAlert.hidden = false;
      }
    });
  }

  function initResetPasswordPage() {
    var form = document.querySelector("form.auth-card");
    if (!form) return;
    var targetEmail = "";
    try { targetEmail = sessionStorage.getItem(RESET_KEY) || "minhan@example.com"; } catch (e) { targetEmail = "minhan@example.com"; }

    var subStrong = form.querySelector(".auth-card__sub strong");
    if (subStrong) subStrong.textContent = targetEmail;

    var pwInput = document.getElementById("reset-password");
    var cfmInput = document.getElementById("reset-confirm");
    if (pwInput) pwInput.value = "";
    if (cfmInput) cfmInput.value = "";

    var errBox = document.createElement("div");
    errBox.className = "alert alert--error";
    errBox.setAttribute("role", "alert");
    errBox.hidden = true;
    errBox.innerHTML = '<p class="alert__title">Không thể đặt lại mật khẩu</p><p class="alert__desc"></p>';
    form.insertBefore(errBox, form.children[2]);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      errBox.hidden = true;
      var pw = pwInput ? pwInput.value : "";
      var cfm = cfmInput ? cfmInput.value : "";
      if (pw.length < 8 || !/[a-zA-Z]/.test(pw) || !/\d/.test(pw)) {
        errBox.querySelector(".alert__desc").textContent = "Mật khẩu mới phải có tối thiểu 8 ký tự, gồm chữ và số.";
        errBox.hidden = false;
        return;
      }
      if (pw !== cfm) {
        errBox.querySelector(".alert__desc").textContent = "Mật khẩu nhập lại chưa khớp.";
        errBox.hidden = false;
        return;
      }
      var user = findByEmail(targetEmail);
      if (!user) {
        window.location.href = "reset-password-expired.html";
        return;
      }
      updateAccount(user.id, { password: pw });
      try { sessionStorage.removeItem(RESET_KEY); } catch (err) {}
      window.location.href = "reset-password-success.html";
    });
  }

  /* ---------- Quản lý tài khoản Admin (admin-user-management.html) ---------- */
  function initAdminUserManagement() {
    var tableBody = document.querySelector("#admin-users-tbody");
    if (!tableBody) return;

    var searchInput = document.getElementById("admin-user-search");
    var roleFilter = document.getElementById("admin-role-filter");
    var statusFilter = document.getElementById("admin-status-filter");
    var countBadge = document.getElementById("admin-users-count");
    var editorForm = document.getElementById("admin-account-form");
    var editorTitle = document.getElementById("account-editor-title");
    var editIdInput = document.getElementById("account-edit-id");
    var nameInput = document.getElementById("account-fullname");
    var codeInput = document.getElementById("account-code");
    var emailInput = document.getElementById("account-email");
    var roleInput = document.getElementById("account-role");
    var unitInput = document.getElementById("account-unit");
    var classSelect = document.getElementById("account-class-select");
    var unitLabel = document.getElementById("account-unit-label");
    var statusInput = document.getElementById("account-status");
    var submitBtn = document.getElementById("account-submit-btn");
    var formError = document.getElementById("admin-form-error");

    function populateStudentClassSelect(selectedCode) {
      if (!classSelect) return;
      var classes = (window.THPStore && typeof window.THPStore.load === "function")
        ? (window.THPStore.load("classes") || [])
        : [];
      var opts = classes.map(function (c) {
        return { code: c.code, label: c.code };
      });
      if (!opts.length) {
        opts.push({ code: "CSE122.01", label: "CSE122.01" });
      }
      if (selectedCode && !opts.some(function (o) { return o.code === selectedCode; })) {
        opts.unshift({ code: selectedCode, label: selectedCode + " (hiện tại)" });
      }
      classSelect.innerHTML = opts.map(function (o) {
        return '<option value="' + escapeHtml(o.code) + '">' + escapeHtml(o.label) + '</option>';
      }).join("");
      classSelect.value = selectedCode || opts[0].code;
    }

    function syncUnitFieldByRole(role, currentUnit) {
      var isStudent = role === "student";
      if (classSelect) classSelect.hidden = !isStudent;
      if (unitInput) unitInput.hidden = isStudent;
      if (unitLabel) {
        unitLabel.textContent = isStudent ? "Lớp học" : "Đơn vị";
        unitLabel.setAttribute("for", isStudent ? "account-class-select" : "account-unit");
      }
      if (isStudent) {
        populateStudentClassSelect(currentUnit || "");
      } else if (unitInput) {
        unitInput.value = currentUnit || (role === "teacher" ? "Bộ môn Tin" : "Toàn hệ thống");
      }
    }

    function roleLabel(r) {
      return r === "teacher" ? "Giảng viên" : r === "admin" ? "Quản trị viên" : "Sinh viên";
    }

    function escapeHtml(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function render() {
      var q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      var rf = roleFilter ? roleFilter.value : "all";
      var sf = statusFilter ? statusFilter.value : "all";

      var list = getAccounts().filter(function (u) {
        if (rf !== "all" && u.role !== rf) return false;
        if (sf !== "all" && u.status !== sf) return false;
        if (q) {
          var hay = (u.name + " " + u.email + " " + (u.code || "") + " " + (u.unit || "")).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      if (countBadge) countBadge.textContent = list.length + " tài khoản";

      if (list.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" class="text-center text-body-tertiary py-4">Không tìm thấy tài khoản phù hợp.</td></tr>';
        return;
      }

      var classMap = (window.THPStore && typeof window.THPStore.load === "function")
        ? (window.THPStore.load("classTeacherMap") || {})
        : {};

      function getTeacherManagedClasses(u) {
        if (u.role !== "teacher") return [];
        var emailLow = String(u.email || "").toLowerCase();
        var nameLow = String(u.name || "").toLowerCase();
        return Object.keys(classMap).reduce(function (acc, key) {
          var entry = classMap[key];
          if (!entry) return acc;
          var matchId = entry.teacherId && entry.teacherId === u.id;
          var matchEmail = entry.teacherEmail && String(entry.teacherEmail).toLowerCase() === emailLow;
          var matchName = entry.teacherName && String(entry.teacherName).toLowerCase() === nameLow;
          if (matchId || matchEmail || matchName) {
            acc.push(entry.className || key.toUpperCase());
          }
          return acc;
        }, []);
      }

      tableBody.innerHTML = list.map(function (u) {
        var isActive = u.status !== "disabled";
        var statusHtml = isActive
          ? '<span class="badge badge-success">Hoạt động</span>'
          : '<span class="badge badge-danger">Vô hiệu hóa</span>';
        var toggleText = isActive ? "Vô hiệu hóa" : "Kích hoạt";
        var managed = getTeacherManagedClasses(u);
        var unitHtml = escapeHtml(u.unit || "—");
        if (u.role === "teacher") {
          unitHtml += managed.length
            ? '<div style="margin-top:4px; display:flex; gap:4px; flex-wrap:wrap;">' +
                managed.map(function (c) { return '<span class="badge badge--info">' + escapeHtml(c) + '</span>'; }).join("") +
              '</div>'
            : '<div style="margin-top:4px;"><span class="badge badge--neutral">Chưa phân lớp</span></div>';
        }
        return (
          '<tr>' +
            '<td data-label="Tài khoản"><div class="user-cell">' +
              '<span class="user-cell__name">' + escapeHtml(u.name) + (u.code ? ' <span class="mono" style="color:#64748b;">(' + escapeHtml(u.code) + ')</span>' : "") + '</span>' +
              '<span class="user-cell__email">' + escapeHtml(u.email) + '</span>' +
            '</div></td>' +
            '<td data-label="Vai trò">' + roleLabel(u.role) + '</td>' +
            '<td data-label="Lớp/Đơn vị">' + unitHtml + '</td>' +
            '<td data-label="Trạng thái">' + statusHtml + '</td>' +
            '<td data-label="Thao tác"><span class="table-actions">' +
              '<button type="button" class="table-action-link" data-edit-user="' + escapeHtml(u.id) + '">Sửa</button>' +
              '<span aria-hidden="true">•</span>' +
              '<button type="button" class="table-action-link" data-toggle-user="' + escapeHtml(u.id) + '">' + toggleText + '</button>' +
              '<span aria-hidden="true">•</span>' +
              '<button type="button" class="table-action-link" data-reset-pw="' + escapeHtml(u.id) + '">Đặt lại MK</button>' +
              '<span aria-hidden="true">•</span>' +
              '<button type="button" class="table-action-link" style="color: var(--danger, #ef4444);" data-delete-user="' + escapeHtml(u.id) + '">Xóa</button>' +
            '</span></td>' +
          '</tr>'
        );
      }).join("");
    }

    function logAdminAction(text) {
      if (window.THPStore && typeof window.THPStore.pushActivity === "function") {
        window.THPStore.pushActivity(text);
      }
    }

    function showToast(title, msg, type) {
      if (window.THPStore && typeof window.THPStore.toast === "function") {
        window.THPStore.toast(title, msg, type || "success");
      }
    }

    function notifyUser(user, title, detail) {
      if (!user || !window.THPStore || typeof window.THPStore.pushNotification !== "function") return;
      var stamp = typeof window.THPStore.nowDateTime === "function" ? window.THPStore.nowDateTime() : "";
      var meta = detail ? (detail + (stamp ? " • " + stamp : "")) : stamp;
      window.THPStore.pushNotification(
        title,
        meta,
        "notifications.html",
        { type: "user", value: user.id, email: user.email || "", label: "Cá nhân: " + (user.name || user.email) },
        "admin-action"
      );
    }

    var editorModal = document.getElementById("account-editor-modal") || document.getElementById("account-editor");
    var editorBackdrop = document.getElementById("account-editor-backdrop");
    var editorCloseBtn = document.getElementById("account-close-btn");

    function openEditorModal() {
      if (!editorModal) return;
      editorModal.classList.add("is-open");
      editorModal.style.display = "flex";
      editorModal.setAttribute("aria-hidden", "false");
      if (nameInput) nameInput.focus();
    }

    function resetForm() {
      if (editorModal) {
        editorModal.classList.remove("is-open");
        editorModal.style.display = "none";
        editorModal.setAttribute("aria-hidden", "true");
      }
      if (window.location.hash === "#account-editor" || window.location.hash === "#account-editor-modal") {
        try {
          window.history.replaceState(null, "", window.location.pathname + window.location.search);
        } catch (err) {
          window.location.hash = "";
        }
      }
      if (editIdInput) editIdInput.value = "";
      if (editorTitle) editorTitle.textContent = "Chỉnh sửa tài khoản";
      if (submitBtn) submitBtn.textContent = "Lưu thay đổi";
      if (nameInput) nameInput.value = "";
      if (codeInput) codeInput.value = "";
      if (emailInput) emailInput.value = "";
      if (roleInput) roleInput.value = "student";
      if (unitInput) unitInput.value = "CSE122.01";
      if (statusInput) statusInput.value = "active";
      if (formError) formError.hidden = true;
    }

    tableBody.addEventListener("click", function (e) {
      var editBtn = e.target.closest("[data-edit-user]");
      if (editBtn) {
        var u = findById(editBtn.getAttribute("data-edit-user"));
        if (!u) return;
        if (editIdInput) editIdInput.value = u.id;
        if (editorTitle) editorTitle.textContent = "Chỉnh sửa tài khoản: " + u.name;
        if (submitBtn) submitBtn.textContent = "Lưu thay đổi";
        if (nameInput) nameInput.value = u.name;
        if (codeInput) codeInput.value = u.code || "";
        if (emailInput) emailInput.value = u.email;
        if (roleInput) roleInput.value = u.role;
        syncUnitFieldByRole(u.role, u.unit || "");
        if (statusInput) statusInput.value = u.status || "active";
        if (formError) formError.hidden = true;
        openEditorModal();
        return;
      }

      var toggleBtn = e.target.closest("[data-toggle-user]");
      if (toggleBtn) {
        var target = findById(toggleBtn.getAttribute("data-toggle-user"));
        if (!target) return;
        var current = getSession();
        if (current && current.id === target.id) {
          if (window.THPStore) {
            window.THPStore.toast("Không thể thực hiện", "Không thể tự vô hiệu hóa tài khoản quản trị đang đăng nhập.", "warning");
          }
          return;
        }
        var nextStatus = target.status === "disabled" ? "active" : "disabled";
        updateAccount(target.id, { status: nextStatus });
        logAdminAction("Admin " + (nextStatus === "active" ? "kích hoạt" : "vô hiệu hóa") + " tài khoản " + (target.code || target.name));
        notifyUser(
          target,
          nextStatus === "active" ? "Tài khoản của bạn đã được kích hoạt" : "Tài khoản của bạn tạm bị vô hiệu hóa",
          nextStatus === "active"
            ? "Quản trị viên đã kích hoạt lại quyền truy cập hệ thống cho tài khoản của bạn."
            : "Quản trị viên đã tạm khóa tài khoản của bạn. Vui lòng liên hệ quản trị nếu cần hỗ trợ."
        );
        showToast(
          nextStatus === "active" ? "Đã kích hoạt tài khoản" : "Đã vô hiệu hóa tài khoản",
          target.name + " (" + target.email + ") • Đã gửi thông báo"
        );
        render();
        return;
      }

      var resetBtn = e.target.closest("[data-reset-pw]");
      if (resetBtn) {
        var resetTarget = findById(resetBtn.getAttribute("data-reset-pw"));
        if (!resetTarget) return;
        if (!window.confirm('Đặt lại mật khẩu của "' + resetTarget.name + '" về mặc định 12345678?')) return;
        updateAccount(resetTarget.id, { password: "12345678" });
        logAdminAction("Admin đặt lại mật khẩu cho " + (resetTarget.code || resetTarget.name));
        notifyUser(
          resetTarget,
          "Quản trị viên đã đặt lại mật khẩu tài khoản của bạn",
          "Mật khẩu mới mặc định là 12345678. Vui lòng đổi lại mật khẩu sau khi đăng nhập."
        );
        showToast("Đã đặt lại mật khẩu", resetTarget.name + " • MK mới: 12345678 (Đã gửi thông báo)");
        return;
      }

      var delBtn = e.target.closest("[data-delete-user]");
      if (delBtn) {
        var delTarget = findById(delBtn.getAttribute("data-delete-user"));
        if (!delTarget) return;
        var curUser = getSession();
        if (curUser && curUser.id === delTarget.id) {
          alert("Không thể tự xóa tài khoản quản trị đang đăng nhập.");
          return;
        }
        if (!window.confirm('Xóa vĩnh viễn tài khoản "' + delTarget.name + '" (' + delTarget.email + ')?')) return;
        var delRes = deleteAccount(delTarget.id);
        if (!delRes.ok) {
          alert(delRes.message || "Không thể xóa tài khoản.");
          return;
        }
        if (editIdInput && editIdInput.value === delTarget.id) resetForm();
        logAdminAction("Admin xóa tài khoản " + (delTarget.code || delTarget.name));
        showToast("Đã xóa tài khoản", delTarget.name + " đã được xóa khỏi hệ thống.", "warning");
        render();
      }
    });

    // Nút "+ Thêm tài khoản" mở modal tạo mới
    var addUserBtn = document.getElementById("admin-add-user-btn");
    if (addUserBtn) {
      addUserBtn.addEventListener("click", function () {
        resetForm();
        if (editorTitle) editorTitle.textContent = "Thêm tài khoản mới";
        if (submitBtn) submitBtn.textContent = "Tạo tài khoản";
        syncUnitFieldByRole("student", "CSE122.01");
        openEditorModal();
      });
    }

    // Xuất danh sách tài khoản (.csv UTF-8 BOM mở chuẩn tiếng Việt trong Excel)
    var exportCsvBtn = document.getElementById("admin-export-csv-btn");
    if (exportCsvBtn) {
      exportCsvBtn.addEventListener("click", function () {
        var accs = getAccounts();
        function csvCell(v) {
          var s = String(v == null ? "" : v).replace(/"/g, '""');
          return /[",\r\n]/.test(s) ? '"' + s + '"' : s;
        }
        var header = ["MaSo", "HoTen", "Email", "VaiTro", "LopDonVi", "DienThoai", "TrangThai", "GPA", "TienDo(%)"];
        var lines = [header.join(",")].concat(
          accs.map(function (u) {
            return [
              u.code || "",
              u.name || "",
              u.email || "",
              u.role || "student",
              u.unit || "",
              u.phone || "",
              u.status || "active",
              u.gpa != null ? u.gpa : 0,
              u.progress != null ? u.progress : 0
            ].map(csvCell).join(",");
          })
        );
        var blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "tinhocportal-tai-khoan-" + new Date().toISOString().slice(0, 10) + ".csv";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        logAdminAction("Admin xuất danh sách " + accs.length + " tài khoản (.csv)");
        showToast("Đã xuất tệp CSV", "Đã tải về danh sách " + accs.length + " tài khoản (chuẩn UTF-8 Excel).");
      });
    }

    // Nhập danh sách tài khoản hàng loạt (.csv)
    var importCsvBtn = document.getElementById("admin-import-csv-btn");
    var importCsvInput = document.getElementById("admin-import-csv-input");
    if (importCsvBtn && importCsvInput) {
      importCsvBtn.addEventListener("click", function () {
        importCsvInput.value = "";
        importCsvInput.click();
      });
      importCsvInput.addEventListener("change", function () {
        var file = importCsvInput.files && importCsvInput.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          var raw = String(reader.result || "").replace(/^\uFEFF/, "");
          var rows = raw.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
          if (!rows.length) {
            showToast("Tệp CSV trống", "Không có dòng dữ liệu nào để nhập.", "error");
            return;
          }
          var delim = rows[0].indexOf(";") !== -1 && rows[0].indexOf(",") === -1 ? ";" : ",";
          var startIdx = /email|hoten|maso/i.test(rows[0]) ? 1 : 0;
          var added = 0;
          var skipped = 0;
          for (var i = startIdx; i < rows.length; i++) {
            var cols = rows[i].split(delim).map(function (c) {
              return c.trim().replace(/^"|"$/g, "").replace(/""/g, '"');
            });
            var code = cols[0] || "";
            var name = cols[1] || "";
            var email = cols[2] || "";
            var roleRaw = (cols[3] || "student").toLowerCase();
            var role = roleRaw === "teacher" || roleRaw === "giang vien" ? "teacher" : roleRaw === "admin" ? "admin" : "student";
            var unit = cols[4] || (role === "teacher" ? "Bộ môn Tin" : "CSE122.01");
            var phone = cols[5] || "";
            var status = (cols[6] || "active").toLowerCase() === "disabled" ? "disabled" : "active";
            if (!name || !email) {
              skipped += 1;
              continue;
            }
            var res = addAccount({ code: code, name: name, email: email, role: role, unit: unit, phone: phone, status: status });
            if (res.ok) added += 1;
            else skipped += 1;
          }
          if (added > 0) {
            logAdminAction("Admin nhập hàng loạt " + added + " tài khoản từ tệp " + file.name);
            render();
            showToast("Nhập CSV thành công", "Đã thêm " + added + " tài khoản mới" + (skipped ? (" (bỏ qua " + skipped + " dòng trùng/lỗi)") : "") + ".");
          } else {
            showToast("Không thêm được tài khoản nào", "Tất cả " + skipped + " dòng đều bị trùng email hoặc thiếu Họ tên/Email (định dạng: MaSo,HoTen,Email,VaiTro,LopDonVi).", "warning");
          }
        };
        reader.readAsText(file, "utf-8");
      });
    }

    if (searchInput) searchInput.addEventListener("input", render);
    if (roleFilter) roleFilter.addEventListener("change", render);
    if (statusFilter) statusFilter.addEventListener("change", render);

    if (roleInput) {
      roleInput.addEventListener("change", function () {
        var nextRole = roleInput.value;
        var currentVal = nextRole === "student"
          ? (classSelect ? classSelect.value : "")
          : (unitInput ? unitInput.value.trim() : "");
        syncUnitFieldByRole(nextRole, currentVal);
      });
    }

    var cancelBtn = document.getElementById("account-cancel-btn");
    if (cancelBtn) {
      cancelBtn.addEventListener("click", function (e) {
        e.preventDefault();
        resetForm();
      });
    }
    if (editorCloseBtn) {
      editorCloseBtn.addEventListener("click", function (e) {
        e.preventDefault();
        resetForm();
      });
    }
    if (editorBackdrop) {
      editorBackdrop.addEventListener("click", function () {
        resetForm();
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && editorModal && editorModal.classList.contains("is-open")) {
        resetForm();
      }
    });

    if (editorForm) {
      editorForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (formError) formError.hidden = true;
        var editId = editIdInput ? editIdInput.value : "";
        var selectedRole = roleInput ? roleInput.value : "student";
        var unitValue = selectedRole === "student"
          ? (classSelect ? classSelect.value : "")
          : (unitInput ? unitInput.value.trim() : "");
        var payload = {
          name: nameInput ? nameInput.value.trim() : "",
          code: codeInput ? codeInput.value.trim() : "",
          email: emailInput ? emailInput.value.trim() : "",
          role: selectedRole,
          unit: unitValue,
          status: statusInput ? statusInput.value : "active"
        };
        var res = editId ? updateAccount(editId, payload) : addAccount(payload);
        if (!res.ok) {
          if (formError) {
            formError.querySelector(".alert-message").textContent = res.message;
            formError.hidden = false;
          }
          return;
        }
        logAdminAction(
          editId
            ? "Admin cập nhật tài khoản " + (res.user.code || res.user.name)
            : "Admin tạo tài khoản mới " + (res.user.code || res.user.name) + " (" + roleLabel(res.user.role) + ")"
        );
        notifyUser(
          res.user,
          "Quản trị viên đã cập nhật thông tin tài khoản của bạn",
          "Vai trò: " + roleLabel(res.user.role) + (res.user.unit ? " • Lớp/Đơn vị: " + res.user.unit : "")
        );
        showToast(
          editId ? "Đã cập nhật tài khoản" : "Đã tạo tài khoản mới",
          res.user.name + " (" + res.user.email + ") • Đã gửi thông báo"
        );
        resetForm();
        render();
        if (window.THPStore) {
          window.THPStore.toast(
            editId ? "Đã cập nhật tài khoản" : "Đã tạo tài khoản mới",
            payload.name + " (" + payload.email + ") đã được lưu vào hệ thống."
          );
        } else {
          window.location.hash = "toast-account-created";
        }
      });
    }

    resetForm();
    render();
  }

  /* ---------- Tiếp cận bàn phím (Esc + Focus Trap) cho #account-menu & #logout-confirm ---------- */
  function initOverlayA11y() {
    var OVERLAY_IDS = ["account-menu", "logout-confirm"];
    var FOCUSABLE_SEL = 'a[href]:not([tabindex="-1"]), button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    var lastTrigger = null;

    function getActiveOverlay() {
      var id = (window.location.hash || "").replace(/^#/, "");
      if (OVERLAY_IDS.indexOf(id) === -1) return null;
      return document.getElementById(id);
    }

    function getDialogFocusable(overlay) {
      var dialog = overlay.querySelector('[role="dialog"]') || overlay;
      return Array.prototype.slice.call(dialog.querySelectorAll(FOCUSABLE_SEL)).filter(function (el) {
        return !el.hidden && el.offsetParent !== null;
      });
    }

    function syncTriggerExpanded(isOpen) {
      document.querySelectorAll('a[href="#account-menu"]').forEach(function (el) {
        el.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    }
    syncTriggerExpanded(window.location.hash === "#account-menu");

    function closeActiveOverlay() {
      var active = getActiveOverlay();
      if (!active) return;
      var scrollY = window.scrollY;
      window.location.hash = "";
      if (window.history && typeof window.history.replaceState === "function") {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
      window.scrollTo(0, scrollY);
      syncTriggerExpanded(false);
      var targetBtn = (lastTrigger && document.contains(lastTrigger))
        ? lastTrigger
        : document.querySelector(".topbar__user");
      if (targetBtn && typeof targetBtn.focus === "function") {
        targetBtn.focus();
      }
    }

    document.addEventListener("click", function (e) {
      var trigger = e.target.closest('a[href="#account-menu"], a[href="#logout-confirm"]');
      if (trigger) {
        lastTrigger = trigger;
        syncTriggerExpanded(trigger.getAttribute("href") === "#account-menu");
        setTimeout(function () {
          var active = getActiveOverlay();
          if (!active) return;
          var items = getDialogFocusable(active);
          if (items.length) items[0].focus();
        }, 30);
        return;
      }
      var closeLink = e.target.closest('#account-menu a[href="#"], #logout-confirm a[href="#"]');
      if (closeLink) {
        e.preventDefault();
        closeActiveOverlay();
      }
    });

    window.addEventListener("hashchange", function () {
      var active = getActiveOverlay();
      syncTriggerExpanded(!!(active && active.id === "account-menu"));
      if (!active) return;
      var items = getDialogFocusable(active);
      if (items.length) items[0].focus();
    });

    document.addEventListener("keydown", function (e) {
      var active = getActiveOverlay();
      if (!active) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeActiveOverlay();
        return;
      }
      if (e.key === "Tab") {
        var items = getDialogFocusable(active);
        if (!items.length) return;
        var first = items[0];
        var last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ---------- Khởi tạo bảo vệ phiên & đồng bộ giao diện ---------- */
  function bootstrap() {
    var body = document.body;
    if (!body) return;
    initOverlayA11y();

    var file = currentFilename();
    var pageRole = body.getAttribute("data-role") || "guest";
    var pageName = body.getAttribute("data-page") || "";
    var isSharedAuthPage =
      file === "profile.html" ||
      file === "settings.html" ||
      file === "notifications.html";

    // Các trang Auth công khai
    if (pageName === "login" || file === "login.html") {
      initLoginPage();
      return;
    }
    if (pageName === "register" || file === "register.html") {
      initRegisterPage();
      return;
    }
    if (pageName === "forgot-password" || file === "forgot-password.html") {
      initForgotPasswordPage();
      return;
    }
    if (pageName === "reset-password" || file === "reset-password.html") {
      initResetPasswordPage();
      return;
    }

    var session = getSession();

    // Các trang công khai (index, visitor-*, 403, 404, reset-password-*)
    if (pageRole === "guest") {
      hydrateGuestHeader(session);
      return;
    }

    // Các trang yêu cầu đăng nhập thật
    if (!session) {
      var nextTarget = file + (window.location.search || "") + (window.location.hash || "");
      window.location.replace(pageUrl("login.html") + "?next=" + encodeURIComponent(nextTarget));
      return;
    }

    if (isSharedAuthPage) {
      adaptSharedShell(session);
      hydrateUserUI(session);
      return;
    }

    // Kiểm tra phân quyền vai trò
    if (session.role !== pageRole) {
      window.location.replace(pageUrl("403.html"));
      return;
    }

    hydrateUserUI(session);

    if (file === "admin-user-management.html") {
      initAdminUserManagement();
    }
  }

  function applyCloudAccounts(remoteList) {
    if (!Array.isArray(remoteList) || !remoteList.length) return;
    saveAccounts(remoteList);
    var current = getSession();
    if (current) {
      var updated = remoteList.find(function (u) { return u.id === current.id; });
      if (updated) {
        var isRemembered = !!localStorage.getItem(SESSION_KEY);
        if (updated.status === "disabled") {
          clearSession();
        } else {
          saveSession(updated, isRemembered);
        }
      }
    }
  }

  window.THPAuth = {
    getAccounts: getAccounts,
    saveAccounts: saveAccounts,
    applyCloudAccounts: applyCloudAccounts,
    findByEmail: findByEmail,
    findById: findById,
    getSession: getSession,
    hasFullAccess: function () {
      var s = getSession();
      return !!(s && s.fullAccess);
    },
    login: login,
    register: register,
    logout: logout,
    addAccount: addAccount,
    updateAccount: updateAccount,
    deleteAccount: deleteAccount,
    changePassword: changePassword,
    getDashboardUrl: getDashboardUrl,
    getStudentsByClass: function (classCode) {
      return getAccounts().filter(function (u) {
        return u.role === "student" && (!classCode || classCode === "all" || u.unit === classCode);
      });
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();
