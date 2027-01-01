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
      status: "active", fullAccess: true, gpa: 9.5, progress: 100, completedLessons: 38,
      tracking: "Mở toàn bộ 5 chương (38 bài)", trackingType: "done", actionLabel: "Xem bài nộp", actionHref: "teacher-grading.html"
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

  var CANONICAL_DEMO_ROLES = {
    "minhan@example.com": { role: "student", id: "sv-01" },
    "fullaccess@example.com": { role: "student", id: "sv-full", fullAccess: true },
    "ha.tran@example.com": { role: "teacher", id: "gv-01" },
    "hoangan@example.com": { role: "admin", id: "adm-01" }
  };

  function enforceDemoRoles(list) {
    if (!Array.isArray(list)) return false;
    var changed = false;
    list.forEach(function (u) {
      if (!u || !u.email) return;
      var canon = CANONICAL_DEMO_ROLES[String(u.email).trim().toLowerCase()];
      if (!canon) return;
      if (u.role !== canon.role) {
        u.role = canon.role;
        changed = true;
      }
      if (canon.fullAccess && !u.fullAccess) {
        u.fullAccess = true;
        changed = true;
      }
    });
    return changed;
  }

  function getAccounts() {
    try {
      var raw = localStorage.getItem(ACCOUNTS_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          var changed = enforceDemoRoles(parsed);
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

  // Tài khoản dùng thử có sẵn (nút điền nhanh ở trang đăng nhập): getAccounts() luôn bảo đảm tồn tại
  function isBuiltInDemoAccount(user) {
    if (!user) return false;
    return DEFAULT_ACCOUNTS.some(function (def) {
      return !!def.fullAccess && (def.id === user.id || String(def.email || "").toLowerCase() === String(user.email || "").toLowerCase());
    });
  }

  function saveAccounts(list) {
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(list));
      return true;
    } catch (e) { return false; }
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
        fullAccess: !!latest.fullAccess,
        mustChangePassword: !!latest.mustChangePassword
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
    var nowTs = Date.now();
    var loggedRes = updateAccount(user.id, {
      lastLoginAt: nowTs,
      lastActiveAt: nowTs,
      loginCount: (Number(user.loginCount) || 0) + 1
    });
    var finalUser = (loggedRes && loggedRes.ok && loggedRes.user) ? loggedRes.user : user;
    saveSession(finalUser, !!remember);
    if (window.THPStore && typeof window.THPStore.pushActivity === "function") {
      window.THPStore.pushActivity("Đăng nhập hệ thống (" + finalUser.email + ")", {
        module: "Đăng nhập",
        event: "[" + finalUser.role + "] Đăng nhập",
        note: "Tài khoản: " + finalUser.email + (finalUser.unit ? " • " + finalUser.unit : ""),
        actor: finalUser.name,
        role: finalUser.role
      });
    }
    return { ok: true, user: finalUser };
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

  function classError(accounts, unit) {
    if (unit === "Chưa phân lớp") return "";
    var cls = window.THPStore.load("classes").find(function (c) { return c.code === unit; });
    if (!cls || cls.status === "archived") return "Lớp không tồn tại hoặc đã lưu trữ.";
    var count = accounts.filter(function (a) { return a.role === "student" && a.unit === unit; }).length;
    return count >= (cls.maxStudents || 35) ? "Lớp đã đủ sĩ số." : "";
  }

  function addAccount(data, batch) {
    var name = String(data.name || "").trim();
    var email = String(data.email || "").trim().toLowerCase();
    var role = data.role || "student";
    var unit = String(data.unit || (role === "teacher" ? "Bộ môn Tin" : role === "admin" ? "Toàn hệ thống" : "CSE122.01")).trim();
    var status = data.status === "disabled" ? "disabled" : "active";
    var password = String(data.password || "12345678");
    var code = String(data.code || "").trim().toUpperCase();

    if (name.length < 2 || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { ok: false, message: "Vui lòng nhập đầy đủ họ tên và email hợp lệ." };
    }
    if (data.password !== undefined && (password.length < 8 || !/[a-zA-Z]/.test(password) || !/\d/.test(password))) {
      return { ok: false, message: "Mật khẩu phải có tối thiểu 8 ký tự, gồm cả chữ cái và chữ số." };
    }
    var accounts = batch || getAccounts();
    var issue = role === "student" && classError(accounts, unit);
    if (issue) return { ok: false, message: issue };
    if (accounts.some(function (u) { return u.email.toLowerCase() === email; })) {
      return { ok: false, message: "Email đã tồn tại trong hệ thống." };
    }
    if (code && accounts.some(function (u) { return u.code && u.code.toUpperCase() === code; })) {
      return { ok: false, message: "Mã số " + code + " đã tồn tại trong hệ thống." };
    }

    function codeTaken(candidate) {
      return accounts.some(function (u) { return u.code && u.code.toUpperCase() === candidate; });
    }
    if (!code) {
      var prefix = role === "teacher" ? "GV-" : role === "admin" ? "ADM-" : "CSE122";
      var seq = accounts.length + 1;
      while (codeTaken(prefix + String(seq).padStart(2, "0"))) seq += 1;
      code = prefix + String(seq).padStart(2, "0");
    }

    var id = role.slice(0, 2) + "-" + Date.now();
    var idSeq = 1;
    while (accounts.some(function (u) { return u.id === id; })) {
      idSeq += 1;
      id = role.slice(0, 2) + "-" + Date.now() + "-" + idSeq;
    }
    var usedDefaultPassword = data.password === undefined;

    var created = {
      id: id,
      code: code,
      name: name,
      email: email,
      password: password,
      mustChangePassword: usedDefaultPassword,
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
    if (batch) return { ok: true, user: created };
    if (!saveAccounts(accounts)) return { ok: false, message: "Không đủ bộ nhớ để lưu tài khoản." };
    if (window.THPMockApi && typeof window.THPMockApi.upsertUser === "function") {
      window.THPMockApi.upsertUser(created);
    }
    return { ok: true, user: created };
  }

  function updateAccount(id, patch) {
    var accounts = getAccounts();
    var idx = accounts.findIndex(function (u) { return u.id === id; });
    if (idx === -1) return { ok: false, message: "Không tìm thấy tài khoản." };
    var target = accounts[idx];
    patch = Object.assign({}, patch);
    if (target.role === "student" && patch.unit !== undefined && patch.unit !== target.unit) {
      var issue = classError(accounts, patch.unit);
      if (issue) return { ok: false, message: issue };
    }

    // Chỉ kiểm tra các trường có trong patch; email rỗng/không hợp lệ bị từ chối
    if (patch.name !== undefined) {
      patch.name = String(patch.name || "").trim();
      if (patch.name.length < 2) return { ok: false, message: "Vui lòng nhập họ và tên đầy đủ (tối thiểu 2 ký tự)." };
    }
    if (patch.email !== undefined) {
      var nextEmail = String(patch.email || "").trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextEmail)) {
        return { ok: false, message: "Email chưa đúng định dạng (vd: ten@example.com)." };
      }
      var duplicate = accounts.some(function (u, i) {
        return i !== idx && u.email.toLowerCase() === nextEmail;
      });
      if (duplicate) return { ok: false, message: "Email đã được sử dụng bởi tài khoản khác." };
      patch.email = nextEmail;
    }
    if (patch.code !== undefined) {
      patch.code = String(patch.code || "").trim().toUpperCase();
      var codeTaken = patch.code && accounts.some(function (u, i) {
        return i !== idx && u.code && u.code.toUpperCase() === patch.code;
      });
      if (codeTaken) return { ok: false, message: "Mã số " + patch.code + " đã tồn tại trong hệ thống." };
    }
    if (patch.role !== undefined && ["student", "teacher", "admin"].indexOf(patch.role) === -1) {
      return { ok: false, message: "Vai trò không hợp lệ." };
    }
    if (patch.status !== undefined && ["active", "disabled"].indexOf(patch.status) === -1) {
      return { ok: false, message: "Trạng thái không hợp lệ." };
    }

    // Không cho tài khoản đang đăng nhập tự đổi vai trò / tự vô hiệu hóa
    var current = getSession();
    if (current && current.id === id) {
      if (patch.role !== undefined && patch.role !== target.role) {
        return { ok: false, message: "Không thể thay đổi vai trò của chính tài khoản đang đăng nhập." };
      }
      if (patch.status === "disabled") {
        return { ok: false, message: "Không thể tự vô hiệu hóa tài khoản đang đăng nhập." };
      }
    }

    // Chặn chuyển đổi vai trò trái quy tắc nghiệp vụ (Option 1)
    if (target.role === "student" && patch.role !== undefined && patch.role !== "student") {
      return { ok: false, message: "Không thể chuyển tài khoản Sinh viên lên Giảng viên hoặc Quản trị viên. Vui lòng tạo tài khoản mới." };
    }
    if ((target.role === "teacher" || target.role === "admin") && patch.role === "student") {
      return { ok: false, message: "Không thể hạ tài khoản Giảng viên hoặc Quản trị viên xuống Sinh viên." };
    }

    // Luôn giữ ít nhất một quản trị viên đang hoạt động
    var nextRole = patch.role !== undefined ? patch.role : target.role;
    var nextStatus = patch.status !== undefined ? patch.status : target.status;
    if (target.role === "admin" && (nextRole !== "admin" || nextStatus === "disabled")) {
      var otherActiveAdmins = accounts.filter(function (u) {
        return u.id !== id && u.role === "admin" && u.status !== "disabled";
      }).length;
      if (!otherActiveAdmins) {
        return { ok: false, message: "Hệ thống phải giữ lại ít nhất một quản trị viên đang hoạt động." };
      }
    }

    // Khi nâng Giảng viên lên Quản trị viên: gỡ phân công lớp và chuẩn hóa đơn vị nếu cần
    if (target.role === "teacher" && nextRole === "admin") {
      var storeApi = window.THPStore;
      if (storeApi && typeof storeApi.load === "function" && typeof storeApi.save === "function") {
        var classMap = storeApi.load("classTeacherMap") || {};
        var oldEmailLow = String(target.email || "").toLowerCase();
        var nextEmailLow = patch.email ? String(patch.email).toLowerCase() : "";
        var oldNameLow = String(target.name || "").trim().toLowerCase();
        var mapChanged = false;
        Object.keys(classMap).forEach(function (k) {
          var entry = classMap[k];
          if (!entry) return;
          var entryEmailLow = entry.teacherEmail ? String(entry.teacherEmail).toLowerCase() : "";
          var hitId = entry.teacherId && entry.teacherId === target.id;
          var hitEmail = entryEmailLow && ((oldEmailLow && entryEmailLow === oldEmailLow) || (nextEmailLow && entryEmailLow === nextEmailLow));
          var hitName = !entry.teacherId && !entryEmailLow && entry.teacherName && oldNameLow && String(entry.teacherName).trim().toLowerCase() === oldNameLow;
          if (hitId || hitEmail || hitName) {
            entry.teacherId = "";
            entry.teacherEmail = "";
            entry.teacherName = "";
            mapChanged = true;
          }
        });
        if (mapChanged) storeApi.save("classTeacherMap", classMap);
      }

      var effectiveUnit = String(patch.unit !== undefined ? patch.unit : (target.unit || "")).trim();
      var looksLikeClassCode = /^CSE\d/i.test(effectiveUnit);
      if (!looksLikeClassCode && effectiveUnit && storeApi && typeof storeApi.load === "function") {
        var knownClasses = storeApi.load("classes") || [];
        looksLikeClassCode = knownClasses.some(function (c) {
          return c && c.code && String(c.code).trim().toLowerCase() === effectiveUnit.toLowerCase();
        });
      }
      if (!effectiveUnit || looksLikeClassCode) {
        patch.unit = "Toàn hệ thống";
      }
    }

    accounts[idx] = Object.assign({}, accounts[idx], patch);
    if (!saveAccounts(accounts)) return { ok: false, message: "Không đủ bộ nhớ để lưu tài khoản." };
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

  /* Dọn dấu vết của tài khoản bị xóa trong các bộ dữ liệu liên quan */
  function purgeAccountTraces(user) {
    var S = window.THPStore;
    if (!S || typeof S.load !== "function" || typeof S.save !== "function") return;
    var emailLow = String(user.email || "").toLowerCase();

    var subs = S.load("submissions") || [];
    var keptSubs = subs.filter(function (s) { return s.studentId !== user.id; });
    if (keptSubs.length !== subs.length) S.save("submissions", keptSubs);

    var notifs = S.load("notifications") || [];
    var keptNotifs = notifs.filter(function (n) {
      var t = n && n.target;
      if (!t || t.type !== "user") return true;
      var hitId = t.value && String(t.value) === String(user.id);
      var hitEmail = t.email && emailLow && String(t.email).toLowerCase() === emailLow;
      return !(hitId || hitEmail);
    });
    if (keptNotifs.length !== notifs.length) S.save("notifications", keptNotifs);

    var map = S.load("classTeacherMap") || {};
    var mapChanged = false;
    Object.keys(map).forEach(function (k) {
      var entry = map[k];
      if (!entry) return;
      var hitId = entry.teacherId && entry.teacherId === user.id;
      var hitEmail = entry.teacherEmail && emailLow && String(entry.teacherEmail).toLowerCase() === emailLow;
      if (hitId || hitEmail) {
        entry.teacherId = "";
        entry.teacherEmail = "";
        entry.teacherName = "";
        mapChanged = true;
      }
    });
    if (mapChanged) S.save("classTeacherMap", map);
  }

  function parseGradedAt(value, fallback) {
    var m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})\s*\D?\s*(\d{1,2}):(\d{2})/.exec(String(value || ""));
    if (!m) return fallback;
    var ts = new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]), Number(m[4]), Number(m[5])).getTime();
    return isNaN(ts) ? fallback : ts;
  }

  /* Điểm trung bình & tiến độ của sinh viên, tính từ bài nộp đã chấm (mọi trang đọc
     `gpa` với ý nghĩa "điểm trung bình"): mỗi bài thực hành lấy điểm lần chấm gần
     nhất rồi lấy trung bình; tiến độ = số bài đang mở đã có bài nộp / tổng bài đang mở. */
  function computeLearningMetrics(studentId) {
    var result = { gpa: 0, progress: 0, gradedCount: 0, submittedCount: 0 };
    var S = window.THPStore;
    if (!studentId || !S || typeof S.load !== "function") return result;
    var subs = S.load("submissions") || [];
    var openTotal = (S.load("practices") || []).filter(function (p) { return p.status !== "archived"; }).length;
    var latest = {};
    var practices = {};
    (Array.isArray(subs) ? subs : []).forEach(function (s, i) {
      if (!s || s.studentId !== studentId) return;
      var pid = s.practiceId || "#" + (s.id || i);
      practices[pid] = true;
      if (s.status === "graded" && typeof s.score === "number" && isFinite(s.score)) {
        var at = parseGradedAt(s.gradedAt, i);
        if (!latest[pid] || at >= latest[pid].at) latest[pid] = { score: s.score, at: at };
      }
    });
    var scores = Object.keys(latest).map(function (k) { return latest[k].score; });
    result.submittedCount = Object.keys(practices).length;
    result.gradedCount = scores.length;
    result.gpa = scores.length
      ? Math.round((scores.reduce(function (a, b) { return a + b; }, 0) / scores.length) * 100) / 100
      : 0;
    result.progress = openTotal ? Math.min(100, Math.round((result.submittedCount / openTotal) * 100)) : 0;
    return result;
  }

  // Ghi lại gpa/progress (và tracking nếu có) cho tài khoản sinh viên sau khi chấm bài
  function refreshStudentMetrics(studentId, extraPatch) {
    var acc = findById(studentId);
    if (!acc || acc.role !== "student") return null;
    var metrics = computeLearningMetrics(studentId);
    var res = updateAccount(studentId, Object.assign({ gpa: metrics.gpa, progress: metrics.progress }, extraPatch || {}));
    return res.ok ? metrics : null;
  }

  function deleteAccount(id) {
    var accounts = getAccounts();
    var target = accounts.find(function (u) { return u.id === id; });
    if (!target) return { ok: false, message: "Không tìm thấy tài khoản." };
    var current = getSession();
    if (current && current.id === id) {
      return { ok: false, message: "Không thể tự xóa tài khoản đang đăng nhập." };
    }
    if (isBuiltInDemoAccount(target)) {
      return { ok: false, code: "builtin_demo", message: "“" + target.name + "” là tài khoản dùng thử có sẵn của hệ thống nên không thể xóa. Bạn có thể vô hiệu hóa tạm thời nếu cần." };
    }
    if (target.role === "admin" && target.status !== "disabled") {
      var otherActiveAdmins = accounts.filter(function (u) {
        return u.id !== id && u.role === "admin" && u.status !== "disabled";
      }).length;
      if (!otherActiveAdmins) {
        return { ok: false, message: "Không thể xóa quản trị viên đang hoạt động cuối cùng của hệ thống." };
      }
    }
    var next = accounts.filter(function (u) { return u.id !== id; });
    saveAccounts(next);
    purgeAccountTraces(target);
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
    return updateAccount(user.id, { password: newPw, mustChangePassword: false });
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
          { href: "admin-curriculum-config.html", label: "Lớp học" },
          { href: "admin-communications.html", label: "Thông báo & Góp ý" },
          { href: "admin-system.html", label: "Dữ liệu & Hệ thống" }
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

    // Ẩn thanh tiến độ học của Sinh viên trên topbar ở các trang dùng chung khi đăng nhập bằng Admin / Giảng viên
    if (user.role === "admin" || user.role === "teacher") {
      document.querySelectorAll(".topbar__rail").forEach(function (rail) {
        rail.remove();
      });
    }
    if (window.THPStore && typeof window.THPStore.syncUnreadBadges === "function") {
      window.THPStore.syncUnreadBadges();
    }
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

      // Cảnh báo khi tài khoản còn mật khẩu mặc định do quản trị đặt lại
      var pwNotice = document.getElementById("pw-change-notice");
      if (!pwNotice) {
        pwNotice = document.createElement("div");
        pwNotice.id = "pw-change-notice";
        pwNotice.className = "alert alert--warning";
        pwNotice.setAttribute("role", "alert");
        pwNotice.innerHTML = '<p class="alert__title">Cần đổi mật khẩu trước khi tiếp tục</p><p class="alert__desc">Tài khoản đang dùng mật khẩu mặc định do Quản trị viên đặt lại. Hãy đặt mật khẩu mới của riêng bạn (mật khẩu hiện tại là mật khẩu mặc định trong thông báo bạn nhận được).</p>';
        pwForm.parentNode.insertBefore(pwNotice, pwForm);
      }
      if (user.mustChangePassword) {
        pwNotice.hidden = false;
        if (curInput && typeof curInput.focus === "function") curInput.focus();
      } else {
        pwNotice.hidden = true;
      }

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
        if (pwNotice) pwNotice.hidden = true;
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

      if (result.user.mustChangePassword) {
        window.location.href = pageUrl("profile.html") + "#password-heading";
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
      updateAccount(user.id, { password: pw, mustChangePassword: false });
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
    var roleHint = document.getElementById("account-role-hint");
    var unitInput = document.getElementById("account-unit");
    var classSelect = document.getElementById("account-class-select");
    var unitLabel = document.getElementById("account-unit-label");
    var codeLabel = document.getElementById("account-code-label");
    var statusInput = document.getElementById("account-status");
    var submitBtn = document.getElementById("account-submit-btn");
    var formError = document.getElementById("admin-form-error");
    var editorDesc = document.getElementById("account-editor-desc");
    var pwField = document.getElementById("account-password-field");
    var pwInput = document.getElementById("account-password");

    var EDIT_DESC = "Sửa thông tin, vai trò hoặc trạng thái. Thay đổi được ghi vào nhật ký và thông báo tới người dùng.";
    var CREATE_DESC = "Nhập thông tin cho tài khoản mới.";

    function populateStudentClassSelect(selectedCode) {
      if (!classSelect) return;
      var classes = (window.THPStore && typeof window.THPStore.load === "function")
        ? (window.THPStore.load("classes") || [])
        : [];
      var opts = classes.filter(function (c) { return c.status !== "archived"; }).map(function (c) {
        return { code: c.code, label: c.code };
      });
      opts.push({ code: "Chưa phân lớp", label: "Chưa phân lớp" });
      if (selectedCode && !opts.some(function (o) { return o.code === selectedCode; })) {
        opts.unshift({ code: selectedCode, label: selectedCode + " (hiện tại)" });
      }
      classSelect.innerHTML = opts.map(function (o) {
        return '<option value="' + escapeHtml(o.code) + '">' + escapeHtml(o.label) + '</option>';
      }).join("");
      classSelect.value = selectedCode || opts[0].code;
    }

    function syncRoleFieldForMode(user, editingSelf) {
      if (!roleInput) return;
      Array.prototype.forEach.call(roleInput.options || [], function (opt) {
        opt.disabled = false;
      });
      if (!user) {
        roleInput.disabled = false;
        if (roleHint) {
          roleHint.textContent = "";
          roleHint.hidden = true;
        }
        return;
      }
      var studentOpt = roleInput.querySelector('option[value="student"]');
      if (editingSelf) {
        roleInput.disabled = true;
        if (roleHint) {
          roleHint.textContent = "Bạn không thể tự thay đổi vai trò của tài khoản đang đăng nhập.";
          roleHint.hidden = false;
        }
      } else if (user.role === "student") {
        roleInput.disabled = true;
        if (roleHint) {
          roleHint.textContent = "Vai trò Sinh viên cố định theo hồ sơ học tập; muốn cấp quyền Giảng viên/Quản trị viên vui lòng tạo tài khoản mới.";
          roleHint.hidden = false;
        }
      } else {
        roleInput.disabled = false;
        if (studentOpt) studentOpt.disabled = true;
        if (roleHint) {
          roleHint.textContent = "Chỉ cho phép chuyển đổi giữa Giảng viên và Quản trị viên (không thể hạ xuống Sinh viên).";
          roleHint.hidden = false;
        }
      }
    }

    function syncUnitFieldByRole(role, currentUnit) {
      var isStudent = role === "student";
      if (classSelect) classSelect.hidden = !isStudent;
      if (unitInput) unitInput.hidden = isStudent;
      if (unitLabel) {
        unitLabel.textContent = isStudent ? "Lớp học" : "Đơn vị";
        unitLabel.setAttribute("for", isStudent ? "account-class-select" : "account-unit");
      }
      if (codeLabel) {
        codeLabel.textContent = isStudent ? "Mã sinh viên (MSSV)" : role === "teacher" ? "Mã giảng viên" : "Mã quản trị viên";
      }
      if (isStudent) {
        populateStudentClassSelect(currentUnit || "");
      } else if (unitInput) {
        unitInput.value = currentUnit || (role === "teacher" ? "Bộ môn Tin" : "Toàn hệ thống");
      }
    }

    function roleBadgeHtml(r) {
      if (r === "teacher") return '<span class="thp-role-tag thp-role-tag--teacher">Giảng viên</span>';
      if (r === "admin") return '<span class="thp-role-tag thp-role-tag--admin">Quản trị viên</span>';
      return '<span class="thp-role-tag thp-role-tag--student">Sinh viên</span>';
    }

    function roleLabel(r) {
      if (r === "teacher") return "Giảng viên";
      if (r === "admin") return "Quản trị viên";
      return "Sinh viên";
    }

    function getUserInitials(name) {
      var parts = String(name || "?").trim().split(/\s+/).filter(Boolean);
      if (!parts.length) return "?";
      if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }

    function escapeHtml(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function normSearch(str) {
      return String(str || "").toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }

    var sortKey = "";
    var sortDir = 1;
    var pageSize = 20;
    var currentPage = 1;
    var selectedIds = {};
    var selectAllCb = document.getElementById("admin-select-all");
    var bulkBarEl = document.getElementById("admin-bulk-bar");
    var bulkCountEl = document.getElementById("admin-bulk-count");
    var bulkClearBtn = document.getElementById("admin-bulk-clear");
    var pageSizeSelect = document.getElementById("admin-page-size");
    var pageSummaryEl = document.getElementById("admin-page-summary");
    var pageButtonsEl = document.getElementById("admin-page-buttons");

    function updateBulkBar() {
      var ids = Object.keys(selectedIds).filter(function (k) { return selectedIds[k]; });
      if (bulkBarEl) bulkBarEl.hidden = ids.length === 0;
      if (bulkCountEl) bulkCountEl.textContent = "Đã chọn " + ids.length + " tài khoản";
    }

    function render() {
      var q = normSearch(searchInput ? searchInput.value : "").trim();
      var rf = roleFilter ? roleFilter.value : "all";
      var sf = statusFilter ? statusFilter.value : "all";

      var list = getAccounts().filter(function (u) {
        if (rf !== "all" && u.role !== rf) return false;
        if (sf !== "all" && u.status !== sf) return false;
        if (q) {
          var hay = normSearch(u.name + " " + u.email + " " + (u.code || "") + " " + (u.unit || ""));
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      if (sortKey) {
        list.sort(function (a, b) {
          if (sortKey === "lastActiveAt" || sortKey === "activeMinutes") {
            var na = Number(a[sortKey] || a.lastLoginAt || 0);
            var nb = Number(b[sortKey] || b.lastLoginAt || 0);
            return (na - nb) * sortDir;
          }
          var va = normSearch(a[sortKey] || "");
          var vb = normSearch(b[sortKey] || "");
          if (va < vb) return -1 * sortDir;
          if (va > vb) return 1 * sortDir;
          return 0;
        });
      }

      if (countBadge) countBadge.textContent = list.length + " tài khoản";

      var totalItems = list.length;
      var effectiveSize = pageSize === "all" ? Math.max(1, totalItems) : Number(pageSize) || 20;
      var totalPages = Math.max(1, Math.ceil(totalItems / effectiveSize));
      if (currentPage > totalPages) currentPage = totalPages;
      if (currentPage < 1) currentPage = 1;
      var startIdx = (currentPage - 1) * effectiveSize;
      var pageSlice = pageSize === "all" ? list : list.slice(startIdx, startIdx + effectiveSize);

      if (pageSummaryEl) {
        if (!totalItems) {
          pageSummaryEl.textContent = "0 tài khoản";
        } else {
          pageSummaryEl.textContent = (startIdx + 1) + "–" + Math.min(startIdx + pageSlice.length, totalItems) + " trên " + totalItems + " tài khoản";
        }
      }

      if (pageButtonsEl) {
        if (totalPages <= 1) {
          pageButtonsEl.innerHTML = "";
        } else {
          var btns = [];
          btns.push('<button type="button" class="thp-page-btn" data-page="' + (currentPage - 1) + '"' + (currentPage <= 1 ? " disabled" : "") + ' aria-label="Trang trước">‹</button>');
          for (var p = 1; p <= totalPages; p++) {
            if (totalPages <= 7 || p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1) {
              btns.push('<button type="button" class="thp-page-btn' + (p === currentPage ? " is-active" : "") + '" data-page="' + p + '"' + (p === currentPage ? ' aria-current="page"' : "") + '>' + p + '</button>');
            } else if (btns[btns.length - 1] !== '<span class="thp-page-dots">…</span>') {
              btns.push('<span class="thp-page-dots">…</span>');
            }
          }
          btns.push('<button type="button" class="thp-page-btn" data-page="' + (currentPage + 1) + '"' + (currentPage >= totalPages ? " disabled" : "") + ' aria-label="Trang sau">›</button>');
          pageButtonsEl.innerHTML = btns.join("");
        }
      }

      if (list.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding: 24px; color: var(--c-text-muted);">Không tìm thấy tài khoản phù hợp.</td></tr>';
        if (selectAllCb) selectAllCb.checked = false;
        updateBulkBar();
        return;
      }

      var curSession = getSession();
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

      function formatActivityCell(u) {
        var ts = Number(u.lastActiveAt || u.lastLoginAt || 0);
        var mins = Number(u.activeMinutes || 0);
        var logins = Number(u.loginCount || 0);
        if (!ts) {
          return '<div class="user-cell"><span style="font-size:12.5px;color:var(--c-text-muted,#64748b);">Chưa đăng nhập</span><span style="font-size:11.5px;color:var(--c-text-muted,#64748b);">0 phút</span></div>';
        }
        var diffMin = Math.max(0, Math.floor((Date.now() - ts) / 60000));
        var rel = diffMin < 2
          ? "Vừa xong"
          : diffMin < 60
          ? diffMin + " phút trước"
          : diffMin < 1440
          ? Math.floor(diffMin / 60) + " giờ trước"
          : Math.floor(diffMin / 1440) + " ngày trước";
        var hrs = Math.floor(mins / 60);
        var rem = mins % 60;
        var dur = mins > 0 ? (hrs > 0 ? hrs + "g " + rem + "p" : rem + " phút") : "0 phút";
        var exact = new Date(ts).toLocaleString("vi-VN");
        var metaText = "Tổng: " + dur + (logins > 0 ? " • " + logins + " lượt" : "");
        return '<div class="user-cell" title="Hoạt động lúc: ' + escapeHtml(exact) + '"><span style="font-size:12.5px;font-weight:500;">' + escapeHtml(rel) + '</span><span style="font-size:11.5px;color:var(--c-text-muted,#64748b);">' + escapeHtml(metaText) + '</span></div>';
      }

      var rowMenuSeq = 0;
      tableBody.innerHTML = pageSlice.map(function (u) {
        var isSelf = curSession && curSession.id === u.id;
        var isDemo = isBuiltInDemoAccount(u);
        var isChecked = !isSelf && !!selectedIds[u.id];
        var isActive = u.status !== "disabled";
        var rowMenuId = "thp-row-menu-" + (rowMenuSeq += 1);
        var statusHtml = isActive
          ? '<span class="badge badge--success">Hoạt động</span>'
          : '<span class="badge badge--error">Vô hiệu hóa</span>';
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
          '<tr' + (isChecked ? ' class="is-selected"' : '') + '>' +
            '<td class="thp-um-col-check">' +
              '<input type="checkbox" data-select-user="' + escapeHtml(u.id) + '"' + (isChecked ? " checked" : "") + (isSelf ? " disabled title=\"Tài khoản đang đăng nhập\"" : "") + ' aria-label="Chọn ' + escapeHtml(u.name) + '">' +
            '</td>' +
            '<td data-label="Tài khoản"><div class="thp-um-user">' +
              '<span class="thp-um-avatar thp-um-avatar--' + escapeHtml(u.role || "student") + '" aria-hidden="true">' + escapeHtml(getUserInitials(u.name)) + '</span>' +
              '<div class="user-cell">' +
                '<span class="user-cell__name">' + escapeHtml(u.name) + '</span>' +
                '<span class="user-cell__email">' + escapeHtml(u.email) + '</span>' +
              '</div>' +
            '</div></td>' +
            '<td data-label="Mã số"><span class="mono" style="font-size:12.5px;color:var(--c-text-secondary,#64748b);">' + escapeHtml(u.code || "—") + '</span></td>' +
            '<td data-label="Vai trò">' + roleBadgeHtml(u.role) + '</td>' +
            '<td data-label="Lớp / Đơn vị">' + unitHtml + '</td>' +
            '<td data-label="Hoạt động gần nhất">' + formatActivityCell(u) + '</td>' +
            '<td data-label="Trạng thái">' + statusHtml + '</td>' +
            '<td data-label="Thao tác" style="text-align:right;">' +
              '<div class="thp-row-menu" data-row-menu>' +
                '<button type="button" class="thp-row-menu__trigger" data-row-menu-trigger aria-haspopup="menu" aria-expanded="false" aria-controls="' + rowMenuId + '" aria-label="Chức năng cho ' + escapeHtml(u.name) + '" title="Chức năng"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></button>' +
                '<div class="thp-row-menu__dropdown" role="menu" id="' + rowMenuId + '" data-row-menu-dropdown hidden>' +
                  '<button type="button" role="menuitem" class="thp-row-menu__item" data-edit-user="' + escapeHtml(u.id) + '">Sửa thông tin</button>' +
                  '<button type="button" role="menuitem" class="thp-row-menu__item" data-guard-manual="true"' + (isSelf ? ' disabled aria-disabled="true" title="Không thể tự vô hiệu hóa tài khoản đang đăng nhập"' : "") + ' data-toggle-user="' + escapeHtml(u.id) + '">' + toggleText + '</button>' +
                  '<button type="button" role="menuitem" class="thp-row-menu__item" data-guard-manual="true" data-reset-pw="' + escapeHtml(u.id) + '">Đặt lại mật khẩu</button>' +
                  '<div class="thp-row-menu__sep" role="separator"></div>' +
                  '<button type="button" role="menuitem" class="thp-row-menu__item thp-row-menu__item--danger" data-guard-manual="true"' + (isSelf ? ' disabled aria-disabled="true" title="Không thể tự xóa tài khoản đang đăng nhập"' : isDemo ? ' disabled aria-disabled="true" title="Tài khoản dùng thử có sẵn của hệ thống — không thể xóa"' : "") + ' data-delete-user="' + escapeHtml(u.id) + '">Xóa tài khoản</button>' +
                '</div>' +
              '</div>' +
            '</td>' +
          '</tr>'
        );
      }).join("");

      if (selectAllCb) {
        var selectable = pageSlice.filter(function (u) { return !(curSession && curSession.id === u.id); });
        selectAllCb.checked = selectable.length > 0 && selectable.every(function (u) { return !!selectedIds[u.id]; });
      }
      updateBulkBar();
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

    // Xác nhận dùng chung qua window.THPGuard
    function askConfirm(opts) {
      opts = opts || {};
      if (window.THPGuard && typeof window.THPGuard.confirm === "function") {
        return window.THPGuard.confirm(opts);
      }
      return Promise.resolve(window.confirm((opts.title ? opts.title + "\n\n" : "") + (opts.message || "")));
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
    var EDITOR_FOCUSABLE = 'a[href]:not([tabindex="-1"]), button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    var lastEditorTrigger = null;
    var scrollLocks = [];

    // Khóa cuộn nền khi hộp thoại mở (trang có thể cuộn theo html/body hoặc .main-area)
    function lockPageScroll() {
      [document.documentElement, document.body, document.querySelector(".main-area")].forEach(function (el) {
        if (!el) return;
        scrollLocks.push({ el: el, prev: el.style.overflow });
        el.style.overflow = "hidden";
      });
    }

    function unlockPageScroll() {
      scrollLocks.forEach(function (it) { it.el.style.overflow = it.prev; });
      scrollLocks = [];
    }

    function openEditorModal(trigger) {
      if (!editorModal) return;
      if (!editorModal.classList.contains("is-open")) {
        lastEditorTrigger = trigger || document.activeElement;
        lockPageScroll();
      }
      editorModal.classList.add("is-open");
      editorModal.style.display = "flex";
      editorModal.setAttribute("aria-hidden", "false");
      if (nameInput) nameInput.focus();
    }

    function resetForm() {
      var wasOpen = !!(editorModal && editorModal.classList.contains("is-open"));
      if (editorModal) {
        editorModal.classList.remove("is-open");
        editorModal.style.display = "none";
        editorModal.setAttribute("aria-hidden", "true");
      }
      if (wasOpen) {
        unlockPageScroll();
        var back = lastEditorTrigger;
        lastEditorTrigger = null;
        if (back && document.contains(back) && typeof back.focus === "function") back.focus();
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
      if (editorDesc) editorDesc.textContent = EDIT_DESC;
      if (submitBtn) submitBtn.textContent = "Lưu thay đổi";
      syncRoleFieldForMode(null, false);
      if (statusInput) statusInput.disabled = false;
      if (pwField) pwField.hidden = true;
      if (pwInput) pwInput.value = "";
      if (nameInput) nameInput.value = "";
      if (codeInput) codeInput.value = "";
      if (emailInput) emailInput.value = "";
      if (roleInput) roleInput.value = "student";
      if (unitInput) unitInput.value = "CSE122.01";
      if (statusInput) statusInput.value = "active";
      if (formError) formError.hidden = true;
    }

    function closeAllRowMenus() {
      if (window.THPGuard && typeof window.THPGuard.closeAllRowMenus === "function") {
        window.THPGuard.closeAllRowMenus();
        return;
      }
      tableBody.querySelectorAll("[data-row-menu-dropdown]").forEach(function (dd) {
        dd.hidden = true;
      });
      tableBody.querySelectorAll("[data-row-menu-trigger]").forEach(function (tr) {
        tr.setAttribute("aria-expanded", "false");
      });
    }

    tableBody.addEventListener("click", function (e) {
      if (e.target.closest("[data-row-menu-trigger]")) return;

      var editBtn = e.target.closest("[data-edit-user]");
      if (editBtn) {
        var u = findById(editBtn.getAttribute("data-edit-user"));
        if (!u) return;
        var editSession = getSession();
        var editingSelf = !!(editSession && editSession.id === u.id);
        if (editIdInput) editIdInput.value = u.id;
        if (editorTitle) editorTitle.textContent = "Chỉnh sửa tài khoản: " + u.name;
        if (editorDesc) {
          editorDesc.textContent = editingSelf
            ? "Cập nhật thông tin của tài khoản đang đăng nhập. Bạn không thể tự đổi vai trò hoặc tự vô hiệu hóa tài khoản."
            : EDIT_DESC;
        }
        if (submitBtn) submitBtn.textContent = "Lưu thay đổi";
        if (nameInput) nameInput.value = u.name;
        if (codeInput) codeInput.value = u.code || "";
        if (emailInput) emailInput.value = u.email;
        if (roleInput) {
          roleInput.value = u.role;
        }
        syncRoleFieldForMode(u, editingSelf);
        syncUnitFieldByRole(u.role, u.unit || "");
        if (statusInput) {
          statusInput.value = u.status || "active";
          statusInput.disabled = editingSelf;
        }
        if (formError) formError.hidden = true;
        openEditorModal(editBtn);
        return;
      }

      var toggleBtn = e.target.closest("[data-toggle-user]");
      if (toggleBtn) {
        var target = findById(toggleBtn.getAttribute("data-toggle-user"));
        if (!target) return;
        var current = getSession();
        if (current && current.id === target.id) {
          showToast("Không thể thực hiện", "Không thể tự vô hiệu hóa tài khoản quản trị đang đăng nhập.", "warning");
          return;
        }
        var nextStatus = target.status === "disabled" ? "active" : "disabled";
        var toggleConfirmOpts = {
          title: nextStatus === "active" ? "Xác nhận kích hoạt tài khoản" : "Xác nhận vô hiệu hóa tài khoản",
          message: (nextStatus === "active" ? "Mở lại quyền đăng nhập cho " : "Tạm khóa quyền đăng nhập của ") + '"' + target.name + '" (' + target.email + ')?',
          confirmLabel: nextStatus === "active" ? "Kích hoạt" : "Vô hiệu hóa",
          danger: nextStatus === "disabled"
        };
        if (nextStatus === "disabled") {
          toggleConfirmOpts.rule = "account-impact";
          toggleConfirmOpts.context = { user: target, action: "disable", nextStatus: "disabled" };
        }
        askConfirm(toggleConfirmOpts).then(function (ok) {
          if (!ok) return;
          var toggleRes = updateAccount(target.id, { status: nextStatus });
          if (!toggleRes.ok) {
            showToast("Không thể thực hiện", toggleRes.message, "warning");
            return;
          }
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
        });
        return;
      }

      var resetBtn = e.target.closest("[data-reset-pw]");
      if (resetBtn) {
        var resetTarget = findById(resetBtn.getAttribute("data-reset-pw"));
        if (!resetTarget) return;
        askConfirm({
          title: "Xác nhận đặt lại mật khẩu",
          message: 'Đặt lại mật khẩu của "' + resetTarget.name + '" (' + resetTarget.email + ') về mặc định 12345678?\nNgười dùng sẽ phải đổi mật khẩu ở lần đăng nhập đầu tiên.',
          confirmLabel: "Đặt lại mật khẩu",
          danger: false
        }).then(function (ok) {
          if (!ok) return;
          var resetRes = updateAccount(resetTarget.id, { password: "12345678", mustChangePassword: true });
          if (!resetRes.ok) {
            showToast("Không thể đặt lại mật khẩu", resetRes.message, "error");
            return;
          }
          logAdminAction("Admin đặt lại mật khẩu cho " + (resetTarget.code || resetTarget.name));
          notifyUser(
            resetTarget,
            "Quản trị viên đã đặt lại mật khẩu tài khoản của bạn",
            "Mật khẩu mới mặc định là 12345678. Bạn sẽ phải đổi mật khẩu ở lần đăng nhập đầu tiên."
          );
          showToast("Đã đặt lại mật khẩu", resetTarget.name + " • MK mới: 12345678 (bắt buộc đổi ở lần đăng nhập đầu)");
        });
        return;
      }

      var delBtn = e.target.closest("[data-delete-user]");
      if (delBtn) {
        var delTarget = findById(delBtn.getAttribute("data-delete-user"));
        if (!delTarget) return;
        var curUser = getSession();
        if (curUser && curUser.id === delTarget.id) {
          showToast("Không thể thực hiện", "Không thể tự xóa tài khoản quản trị đang đăng nhập.", "warning");
          return;
        }
        askConfirm({
          title: "Xác nhận xóa vĩnh viễn tài khoản",
          message: 'Xóa vĩnh viễn tài khoản "' + delTarget.name + '" (' + delTarget.email + ') cùng bài nộp và thông báo riêng?\nThao tác này không thể hoàn tác.',
          confirmLabel: "Xóa vĩnh viễn",
          danger: true,
          rule: "account-impact",
          context: { user: delTarget, action: "delete" }
        }).then(function (ok) {
          if (!ok) return;
          var delRes = deleteAccount(delTarget.id);
          if (!delRes.ok) {
            showToast("Không thể xóa tài khoản", delRes.message || "Không thể xóa tài khoản.", "warning");
            return;
          }
          if (editIdInput && editIdInput.value === delTarget.id) resetForm();
          logAdminAction("Admin xóa tài khoản " + (delTarget.code || delTarget.name));
          showToast("Đã xóa tài khoản", delTarget.name + " đã được xóa khỏi hệ thống.", "warning");
          render();
        });
      }
    });

    // Nút "+ Thêm tài khoản" mở modal tạo mới
    var addUserBtn = document.getElementById("admin-add-user-btn");
    if (addUserBtn) {
      addUserBtn.addEventListener("click", function () {
        resetForm();
        if (editorTitle) editorTitle.textContent = "Thêm tài khoản mới";
        if (editorDesc) editorDesc.textContent = CREATE_DESC;
        if (pwField) pwField.hidden = false;
        if (submitBtn) submitBtn.textContent = "Tạo tài khoản";
        syncUnitFieldByRole("student", "CSE122.01");
        openEditorModal(addUserBtn);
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
            // GPA/tiến độ lấy từ bài nộp đã chấm (trường gpa trên tài khoản có thể là hằng số mẫu)
            var metrics = u.role === "student" ? computeLearningMetrics(u.id) : null;
            return [
              u.code || "",
              u.name || "",
              u.email || "",
              u.role || "student",
              u.unit || "",
              u.phone || "",
              u.status || "active",
              metrics ? (metrics.gradedCount ? metrics.gpa : "") : "",
              metrics ? metrics.progress : ""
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
    // CSV kiểu RFC 4180: ô bọc trong "..." có thể chứa dấu phân cách, xuống dòng và "" cho dấu ngoặc kép
    function parseCsv(text, delim) {
      var rows = [];
      var row = [];
      var cell = "";
      var inQuotes = false;
      var line = 1;
      var rowStart = 1;
      var i = 0;
      var n = text.length;
      while (i < n) {
        var ch = text.charAt(i);
        if (inQuotes) {
          if (ch === '"') {
            if (text.charAt(i + 1) === '"') { cell += '"'; i += 2; continue; }
            inQuotes = false; i += 1; continue;
          }
          if (ch === "\n") line += 1;
          cell += ch; i += 1; continue;
        }
        if (ch === '"') { inQuotes = true; i += 1; continue; }
        if (ch === delim) { row.push(cell); cell = ""; i += 1; continue; }
        if (ch === "\r") { i += 1; continue; }
        if (ch === "\n") {
          row.push(cell);
          rows.push({ line: rowStart, columns: row });
          line += 1;
          rowStart = line;
          row = [];
          cell = "";
          i += 1;
          continue;
        }
        cell += ch;
        i += 1;
      }
      if (inQuotes) throw new Error("Dòng " + rowStart + " có dấu ngoặc kép chưa đóng.");
      if (cell !== "" || row.length) {
        row.push(cell);
        rows.push({ line: rowStart, columns: row });
      }
      return rows.map(function (entry) {
        return { line: entry.line, columns: entry.columns.map(function (cell) { return cell.trim(); }) };
      });
    }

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
          var firstLine = raw.split(/\r?\n/)[0] || "";
          var delim = firstLine.indexOf(";") !== -1 && firstLine.indexOf(",") === -1 ? ";" : ",";
          var rows;
          try {
            rows = parseCsv(raw, delim).filter(function (entry) {
              return entry.columns.some(function (cell) { return cell !== ""; });
            });
          } catch (error) {
            return showToast("Tệp CSV không hợp lệ", error.message, "error");
          }
          if (!rows.length) {
            showToast("Tệp CSV trống", "Không có dòng dữ liệu nào để nhập.", "error");
            return;
          }
          var startIdx = (rows[0].columns[2] || "").toLowerCase() === "email" ? 1 : 0;
          var dataCount = Math.max(0, rows.length - startIdx);
          if (!dataCount) {
            showToast("Tệp CSV trống", "Không có dòng dữ liệu nào sau dòng tiêu đề.", "error");
            return;
          }
          var accounts = getAccounts();
          var snapshot = JSON.stringify(accounts);
          var added = [];
          var preview = rows.slice(startIdx).map(function (entry) {
            var cols = entry.columns;
            var rawRole = normSearch(cols[3] || "student").trim();
            var roles = { student: "student", "sinh vien": "student", sv: "student",
              teacher: "teacher", "giang vien": "teacher", gv: "teacher", admin: "admin", "quan tri vien": "admin" };
            var role = Object.prototype.hasOwnProperty.call(roles, rawRole) && roles[rawRole];
            var status = (cols[6] || "active").toLowerCase();
            var result;
            if (!role || !["active", "disabled"].includes(status)) {
              result = { message: "Vai trò hoặc trạng thái không hợp lệ." };
            } else {
              result = addAccount({ code: cols[0], name: cols[1], email: cols[2], role: role,
                unit: cols[4], phone: cols[5], status: status }, accounts);
            }
            if (result.ok) added.push(result.user);
            return "Dòng " + entry.line + " · " + (cols[2] || cols[1] || "Trống") +
              " · " + (result.ok ? result.user.name + " · " + role + " · " + result.user.unit : result.message);
          });
          askConfirm({
            title: "Xem trước CSV · " + added.length + "/" + dataCount + " hợp lệ",
            message: "Chỉ nhập các dòng hợp lệ. Mật khẩu mẫu 12345678 cần đổi khi đăng nhập.",
            warnings: preview,
            confirmLabel: added.length ? "Nhập " + added.length + " tài khoản" : "Đóng"
          }).then(function (ok) {
            if (!ok || !added.length) return;
            var actor = getSession();
            if (!actor || actor.role !== "admin" || JSON.stringify(getAccounts()) !== snapshot) {
              return showToast("Dữ liệu đã thay đổi", "Vui lòng xem trước lại.", "warning");
            }
            if (!saveAccounts(accounts)) return showToast("Không thể nhập CSV", "Kiểm tra dung lượng lưu trữ.", "error");
            if (window.THPMockApi) added.forEach(function (user) { window.THPMockApi.upsertUser(user); });
            logAdminAction("Nhập " + added.length + " tài khoản từ " + file.name);
            render();
            showToast("Đã nhập CSV", added.length + " tài khoản mới, bỏ qua " + (dataCount - added.length) + " dòng.");
          });
        };
        reader.readAsText(file, "utf-8");
      });
    }

    // Đổi bộ lọc/tìm kiếm → quay về trang 1 và bỏ chọn để không thao tác lên tài khoản đang không hiển thị
    function resetListView() {
      currentPage = 1;
      selectedIds = {};
      render();
    }
    if (searchInput) searchInput.addEventListener("input", resetListView);
    if (roleFilter) roleFilter.addEventListener("change", resetListView);
    if (statusFilter) statusFilter.addEventListener("change", resetListView);

    // Sắp xếp cột (Sort)
    function syncSortAria() {
      document.querySelectorAll(".thp-sort-btn[data-sort-key]").forEach(function (btn) {
        var key = btn.getAttribute("data-sort-key");
        var th = btn.closest("th");
        var icon = btn.querySelector(".thp-sort-icon");
        var isActive = sortKey === key;
        if (icon) icon.textContent = !isActive ? "↕" : (sortDir === 1 ? "↑" : "↓");
        if (!th) return;
        if (isActive) th.setAttribute("aria-sort", sortDir === 1 ? "ascending" : "descending");
        else th.removeAttribute("aria-sort");
      });
    }
    document.querySelectorAll(".thp-sort-btn[data-sort-key]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-sort-key");
        if (sortKey === key) sortDir = -sortDir;
        else { sortKey = key; sortDir = 1; }
        syncSortAria();
        render();
      });
    });
    syncSortAria();

    // Phân trang (Rows per page & Page buttons)
    if (pageSizeSelect) {
      pageSizeSelect.addEventListener("change", function () {
        pageSize = pageSizeSelect.value === "all" ? "all" : Number(pageSizeSelect.value) || 20;
        currentPage = 1;
        render();
      });
    }
    if (pageButtonsEl) {
      pageButtonsEl.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-page]");
        if (!btn || btn.disabled) return;
        currentPage = Number(btn.getAttribute("data-page")) || 1;
        render();
      });
    }

    // Chọn dòng & Thao tác hàng loạt (Bulk Actions)
    tableBody.addEventListener("change", function (e) {
      var cb = e.target.closest("[data-select-user]");
      if (!cb) return;
      var uid = cb.getAttribute("data-select-user");
      if (cb.checked) selectedIds[uid] = true;
      else delete selectedIds[uid];
      var tr = cb.closest("tr");
      if (tr) tr.classList.toggle("is-selected", cb.checked);
      updateBulkBar();
    });

    if (selectAllCb) {
      selectAllCb.addEventListener("change", function () {
        var checked = selectAllCb.checked;
        tableBody.querySelectorAll("[data-select-user]:not(:disabled)").forEach(function (cb) {
          cb.checked = checked;
          var uid = cb.getAttribute("data-select-user");
          if (checked) selectedIds[uid] = true;
          else delete selectedIds[uid];
          var tr = cb.closest("tr");
          if (tr) tr.classList.toggle("is-selected", checked);
        });
        updateBulkBar();
      });
    }

    if (bulkClearBtn) {
      bulkClearBtn.addEventListener("click", function () {
        selectedIds = {};
        render();
      });
    }

    if (bulkBarEl) {
      bulkBarEl.addEventListener("click", function (e) {
        var actBtn = e.target.closest("[data-bulk-action]");
        if (!actBtn) return;
        var bulkAction = actBtn.getAttribute("data-bulk-action");
        var ids = Object.keys(selectedIds).filter(function (k) { return selectedIds[k]; });
        if (!ids.length) return;
        var matchedUsers = ids.map(function (id) { return findById(id); }).filter(Boolean);
        if (bulkAction === "delete") {
          askConfirm({
            title: "Xác nhận xóa hàng loạt",
            message: "Xóa vĩnh viễn " + ids.length + " tài khoản đã chọn khỏi hệ thống?\nThao tác này không thể hoàn tác.",
            confirmLabel: "Xóa " + ids.length + " tài khoản",
            danger: true,
            rule: "account-impact",
            context: { users: matchedUsers, action: bulkAction, nextStatus: undefined }
          }).then(function (ok) {
            if (!ok) return;
            var delCnt = 0;
            var delSkipped = 0;
            ids.forEach(function (id) {
              var r = deleteAccount(id);
              if (r && r.ok) delCnt += 1;
              else delSkipped += 1;
            });
            selectedIds = {};
            logAdminAction("Admin xóa hàng loạt " + delCnt + " tài khoản");
            showToast(
              delCnt ? "Đã xóa hàng loạt" : "Không xóa được tài khoản nào",
              "Đã xóa " + delCnt + " tài khoản khỏi hệ thống." + (delSkipped ? (" " + delSkipped + " tài khoản bị giữ lại (tài khoản đang đăng nhập, quản trị viên cuối cùng hoặc tài khoản dùng thử có sẵn).") : ""),
              "warning"
            );
            render();
          });
          return;
        }
        var nextSt = bulkAction === "disabled" ? "disabled" : "active";
        var bulkConfirmOpts = {
          title: nextSt === "active" ? "Xác nhận kích hoạt hàng loạt" : "Xác nhận vô hiệu hóa hàng loạt",
          message: "Chuyển " + ids.length + " tài khoản đã chọn sang trạng thái " + (nextSt === "active" ? "Hoạt động" : "Vô hiệu hóa") + "?",
          confirmLabel: nextSt === "active" ? "Kích hoạt" : "Vô hiệu hóa",
          danger: nextSt === "disabled"
        };
        if (bulkAction === "disabled") {
          bulkConfirmOpts.rule = "account-impact";
          bulkConfirmOpts.context = { users: matchedUsers, action: bulkAction, nextStatus: "disabled" };
        }
        askConfirm(bulkConfirmOpts).then(function (ok) {
          if (!ok) return;
          var doneCnt = 0;
          var keptCnt = 0;
          ids.forEach(function (id) {
            var r = updateAccount(id, { status: nextSt });
            if (r && r.ok) doneCnt += 1;
            else keptCnt += 1;
          });
          selectedIds = {};
          logAdminAction("Admin chuyển " + doneCnt + " tài khoản sang trạng thái " + (nextSt === "active" ? "Hoạt động" : "Vô hiệu hóa"));
          showToast(
            "Đã cập nhật hàng loạt",
            doneCnt + " tài khoản → " + (nextSt === "active" ? "Hoạt động" : "Vô hiệu hóa") + (keptCnt ? (" • " + keptCnt + " tài khoản được giữ nguyên (quản trị viên cuối cùng hoặc tài khoản đang đăng nhập)") : "")
          );
          render();
        });
      });
    }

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
      if (!editorModal || !editorModal.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        e.preventDefault();
        resetForm();
        return;
      }
      // Focus trap: Tab/Shift+Tab chỉ xoay trong hộp thoại
      if (e.key === "Tab") {
        var dialog = editorModal.querySelector('[role="dialog"]') || editorModal;
        var items = Array.prototype.slice.call(dialog.querySelectorAll(EDITOR_FOCUSABLE)).filter(function (el) {
          return !el.disabled && !el.hidden && el.offsetParent !== null;
        });
        if (!items.length) return;
        var first = items[0];
        var last = items[items.length - 1];
        var outside = !dialog.contains(document.activeElement);
        if (e.shiftKey && (document.activeElement === first || outside)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (document.activeElement === last || outside)) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    // Điều hướng bàn phím cho [data-row-menu] được xử lý dùng chung trong js/admin-guard.js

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
        if (!editId && pwInput && pwInput.value) payload.password = pwInput.value;

        function commitSave() {
          var res = editId ? updateAccount(editId, payload) : addAccount(payload);
          if (!res.ok) {
            if (formError) {
              var errDesc = formError.querySelector(".alert__desc") || formError.querySelector(".alert-message");
              if (errDesc) errDesc.textContent = res.message;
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
            editId ? "Quản trị viên đã cập nhật thông tin tài khoản của bạn" : "Quản trị viên đã tạo tài khoản cho bạn",
            "Vai trò: " + roleLabel(res.user.role) + (res.user.unit ? " • Lớp/Đơn vị: " + res.user.unit : "")
          );
          showToast(
            editId ? "Đã cập nhật tài khoản" : "Đã tạo tài khoản mới",
            res.user.name + " (" + res.user.email + ")" + (
              editId
                ? " • Đã gửi thông báo"
                : (res.user.mustChangePassword ? " • MK mặc định 12345678, phải đổi ở lần đăng nhập đầu" : "")
            )
          );
          resetForm();
          render();
        }

        if (editId) {
          var prevUser = findById(editId);
          var diffs = [];
          if (prevUser) {
            if (payload.name !== (prevUser.name || "")) diffs.push("• Họ tên: " + prevUser.name + " → " + payload.name);
            if (payload.code !== (prevUser.code || "")) diffs.push("• Mã số: " + (prevUser.code || "—") + " → " + (payload.code || "—"));
            if (payload.email.toLowerCase() !== String(prevUser.email || "").toLowerCase()) diffs.push("• Email: " + prevUser.email + " → " + payload.email);
            if (payload.role !== prevUser.role) diffs.push("• Vai trò: " + roleLabel(prevUser.role) + " → " + roleLabel(payload.role));
            if (payload.unit !== (prevUser.unit || "")) diffs.push("• Lớp/Đơn vị: " + (prevUser.unit || "—") + " → " + (payload.unit || "—"));
            if (payload.status !== (prevUser.status || "active")) {
              diffs.push("• Trạng thái: " + (prevUser.status === "disabled" ? "Vô hiệu hóa" : "Hoạt động") + " → " + (payload.status === "disabled" ? "Vô hiệu hóa" : "Hoạt động"));
            }
          }
          if (!diffs.length) {
            showToast("Chưa có thay đổi nào", "Bạn chưa chỉnh sửa thông tin nào của tài khoản này.", "info");
            return;
          }
          askConfirm({
            title: "Xác nhận lưu thay đổi tài khoản",
            message: 'Áp dụng các thay đổi sau cho "' + (prevUser ? prevUser.name : payload.name) + '":\n' + diffs.join("\n"),
            confirmLabel: "Xác nhận lưu",
            danger: !!(prevUser && (payload.role !== prevUser.role || (payload.status === "disabled" && prevUser.status !== "disabled"))),
            rule: "account-impact",
            context: { user: prevUser, action: "edit", nextRole: payload.role, nextStatus: payload.status }
          }).then(function (ok) {
            if (ok) commitSave();
          });
        } else {
          commitSave();
        }
      });
    }

    // Liên kết "Thêm tài khoản" từ Tổng quan (#account-editor) → mở hộp thoại tạo mới
    // (resetForm() ở dưới sẽ xoá hash nên phải đọc trước)
    var openCreateOnArrival = window.location.hash === "#account-editor";

    resetForm();
    render();

    if (openCreateOnArrival && addUserBtn) addUserBtn.click();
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

    // Tài khoản còn mật khẩu mặc định phải đổi mật khẩu trước khi làm việc
    if (session.mustChangePassword) {
      window.location.replace(pageUrl("profile.html") + "#password-heading");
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
    enforceDemoRoles(remoteList);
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
    addAccount: function (data) { return addAccount(data); },
    updateAccount: updateAccount,
    deleteAccount: deleteAccount,
    changePassword: changePassword,
    computeLearningMetrics: computeLearningMetrics,
    refreshStudentMetrics: refreshStudentMetrics,
    getDashboardUrl: getDashboardUrl,
    getStudentsByClass: function (classCode) {
      var session = getSession();
      return getAccounts().filter(function (u) {
        if (session && session.role === "teacher" && !window.THPStore.teacherManagesClass(session, u.unit)) return false;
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
