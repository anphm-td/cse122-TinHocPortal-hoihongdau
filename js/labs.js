/* ============================================================
   TinHocPortal — labs.js
   5 Bộ Mô Phỏng Tương Tác Chạy Thật Trên Trình Duyệt (Vanilla JS)
   - Chương 1: Sandbox Công thức Excel ($A$1, IF, VLOOKUP) & Mail Merge Alt+F9
   - Chương 2: Bảng Công Tắc 8-Bit Nhị Phân & Quy Đổi GB <-> GiB
   - Chương 3: Lưới Kiểm Lỗi Parity 2D & Giải Phẫu URL Tương Tác
   - Chương 4: Soi URL/Email Phishing & Hàm Băm SHA-256 / Độ mạnh Mật khẩu
   - Chương 5: Tìm Kiếm Nhị Phân Từng Bước & Ghép Khối Thuật Toán
   Hỗ trợ 2 chế độ: mode === "standard" | "ocean"
   ============================================================ */
(function (global) {
  "use strict";

  /* ---------- Utilities ---------- */

  function escHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function resolveChapterId(lessonId, chapterId) {
    var cid = String(chapterId || "").toLowerCase().trim();
    if (/^ch[1-5]$/.test(cid)) return cid;
    var lid = String(lessonId || "").toLowerCase().trim();
    var m = lid.match(/^(ch[1-5])(?:[-_].*)?$/);
    return m ? m[1] : "";
  }

  function resolveMode(mode) {
    if (mode === "ocean" || mode === "standard") return mode;
    try {
      if (global.THPTheme && typeof global.THPTheme.getLearningMode === "function") {
        var m = global.THPTheme.getLearningMode();
        if (m === "ocean" || m === "standard") return m;
      }
      var doc = global.document;
      if (doc && doc.documentElement) {
        var attr = doc.documentElement.getAttribute("data-learning-mode");
        if (attr === "ocean" || attr === "standard") return attr;
      }
    } catch (e) {}
    return "standard";
  }

  function resolveContainer(containerEl) {
    if (!containerEl) return null;
    if (typeof containerEl === "string" && global.document) {
      return global.document.querySelector(containerEl);
    }
    return containerEl;
  }

  function formatInt(n) {
    var s = String(Math.round(Number(n) || 0));
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  function formatDec(n, digits) {
    var d = typeof digits === "number" ? digits : 2;
    return Number(n).toFixed(d);
  }

  function notifyComplete(ctx, labId, tabId) {
    if (ctx && typeof ctx.onComplete === "function") {
      try {
        ctx.onComplete({
          chapterId: ctx.chapterId,
          lessonId: ctx.lessonId,
          mode: ctx.mode,
          labId: labId,
          tabId: tabId
        });
      } catch (e) {}
    }
  }

  /* ---------- Pure-JS SHA-256 (FIPS 180-4, UTF-8 safe) ---------- */

  function utf8ToBytes(str) {
    var s = String(str == null ? "" : str);
    if (typeof TextEncoder !== "undefined") {
      return Array.prototype.slice.call(new TextEncoder().encode(s));
    }
    var bytes = [];
    for (var i = 0; i < s.length; i++) {
      var code = s.charCodeAt(i);
      if (code < 0x80) {
        bytes.push(code);
      } else if (code < 0x800) {
        bytes.push(0xc0 | (code >> 6), 0x80 | (code & 0x3f));
      } else if (code >= 0xd800 && code <= 0xdbff && i + 1 < s.length) {
        var next = s.charCodeAt(++i);
        var cp = 0x10000 + (((code - 0xd800) << 10) | (next - 0xdc00));
        bytes.push(
          0xf0 | (cp >> 18),
          0x80 | ((cp >> 12) & 0x3f),
          0x80 | ((cp >> 6) & 0x3f),
          0x80 | (cp & 0x3f)
        );
      } else {
        bytes.push(
          0xe0 | (code >> 12),
          0x80 | ((code >> 6) & 0x3f),
          0x80 | (code & 0x3f)
        );
      }
    }
    return bytes;
  }

  var SHA256_K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];

  function rotr(x, n) {
    return (x >>> n) | (x << (32 - n));
  }

  function sha256HexSync(message) {
    var bytes = utf8ToBytes(message);
    var bitLen = bytes.length * 8;
    bytes.push(0x80);
    while ((bytes.length % 64) !== 56) {
      bytes.push(0x00);
    }
    var hiBits = Math.floor(bitLen / 0x100000000);
    var loBits = bitLen >>> 0;
    bytes.push(
      (hiBits >>> 24) & 0xff, (hiBits >>> 16) & 0xff, (hiBits >>> 8) & 0xff, hiBits & 0xff,
      (loBits >>> 24) & 0xff, (loBits >>> 16) & 0xff, (loBits >>> 8) & 0xff, loBits & 0xff
    );

    var H = [
      0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
      0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
    ];
    var W = new Array(64);

    for (var offset = 0; offset < bytes.length; offset += 64) {
      var i;
      for (i = 0; i < 16; i++) {
        var j = offset + i * 4;
        W[i] = ((bytes[j] << 24) | (bytes[j + 1] << 16) | (bytes[j + 2] << 8) | bytes[j + 3]) >>> 0;
      }
      for (i = 16; i < 64; i++) {
        var s0 = rotr(W[i - 15], 7) ^ rotr(W[i - 15], 18) ^ (W[i - 15] >>> 3);
        var s1 = rotr(W[i - 2], 17) ^ rotr(W[i - 2], 19) ^ (W[i - 2] >>> 10);
        W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
      }

      var a = H[0], b = H[1], c = H[2], d = H[3];
      var e = H[4], f = H[5], g = H[6], h = H[7];

      for (i = 0; i < 64; i++) {
        var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        var ch = (e & f) ^ ((~e) & g);
        var temp1 = (h + S1 + ch + SHA256_K[i] + W[i]) >>> 0;
        var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var temp2 = (S0 + maj) >>> 0;

        h = g; g = f; f = e;
        e = (d + temp1) >>> 0;
        d = c; c = b; b = a;
        a = (temp1 + temp2) >>> 0;
      }

      H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0;
      H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0;
      H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }

    var hex = "";
    for (var k = 0; k < 8; k++) {
      var part = H[k].toString(16);
      while (part.length < 8) part = "0" + part;
      hex += part;
    }
    return hex;
  }

  function sha256HexAsync(message, cb) {
    var fallback = function () {
      cb(sha256HexSync(message));
    };
    try {
      if (global.crypto && global.crypto.subtle && typeof global.crypto.subtle.digest === "function" && typeof TextEncoder !== "undefined") {
        var data = new TextEncoder().encode(String(message == null ? "" : message));
        global.crypto.subtle.digest("SHA-256", data).then(function (buf) {
          var arr = new Uint8Array(buf);
          var out = "";
          for (var i = 0; i < arr.length; i++) {
            var h = arr[i].toString(16);
            out += h.length < 2 ? "0" + h : h;
          }
          cb(out);
        }).catch(fallback);
        return;
      }
    } catch (e) {}
    fallback();
  }

  function countDifferentBits(hexA, hexB) {
    var diff = 0;
    var len = Math.min(hexA.length, hexB.length);
    for (var i = 0; i < len; i++) {
      var x = parseInt(hexA.charAt(i), 16) ^ parseInt(hexB.charAt(i), 16);
      while (x > 0) {
        diff += x & 1;
        x >>= 1;
      }
    }
    return diff;
  }

  /* ---------- Shared Shell Builder ---------- */

  function createLabShell(container, cfg) {
    var box = global.document.createElement("section");
    box.className = "lab-box";
    box.setAttribute("data-lab-chapter", cfg.chapterId);
    box.setAttribute("data-lab-mode", cfg.mode);
    box.setAttribute("aria-label", cfg.title);

    var tabsHtml = cfg.tabs.map(function (t, idx) {
      var active = t.id === cfg.activeTabId;
      return (
        '<button type="button" class="lab-tab' + (active ? " is-active" : "") + '"' +
        ' role="tab" aria-selected="' + (active ? "true" : "false") + '"' +
        ' data-tab-id="' + escHtml(t.id) + '" id="lab-tab-' + escHtml(cfg.chapterId + "-" + t.id) + '">' +
        escHtml(t.label) +
        "</button>"
      );
    }).join("");

    box.innerHTML =
      '<div class="lab-head">' +
        '<div class="lab-head__text">' +
          '<span class="lab-eyebrow">' + escHtml(cfg.eyebrow) + "</span>" +
          '<h3 class="lab-title">' + escHtml(cfg.title) + "</h3>" +
          '<p class="lab-subtitle">' + escHtml(cfg.subtitle) + "</p>" +
        "</div>" +
      "</div>" +
      '<div class="lab-tabs" role="tablist" aria-label="Chọn mô phỏng thực hành">' + tabsHtml + "</div>" +
      '<div class="lab-panel" role="tabpanel"></div>';

    container.innerHTML = "";
    container.appendChild(box);

    var panel = box.querySelector(".lab-panel");
    var tabButtons = box.querySelectorAll(".lab-tab");

    function activateTab(tabId) {
      for (var i = 0; i < tabButtons.length; i++) {
        var btn = tabButtons[i];
        var isAct = btn.getAttribute("data-tab-id") === tabId;
        btn.classList.toggle("is-active", isAct);
        btn.setAttribute("aria-selected", isAct ? "true" : "false");
      }
      panel.setAttribute("data-active-tab", tabId);
      cfg.onTabChange(tabId, panel);
    }

    for (var i = 0; i < tabButtons.length; i++) {
      tabButtons[i].addEventListener("click", function () {
        activateTab(this.getAttribute("data-tab-id"));
      });
    }

    activateTab(cfg.activeTabId);

    return {
      box: box,
      panel: panel,
      activateTab: activateTab
    };
  }

  /* ============================================================
     LAB 1 (CHƯƠNG 1): EXCEL FORMULAS & MAIL MERGE SWITCHES
     ============================================================ */

  function mountChapter1Lab(container, ctx) {
    var isOcean = ctx.mode === "ocean";
    var defaultTab = ctx.lessonId === "ch1-04" ? "mailmerge" : "excel";

    var copy = isOcean ? {
      eyebrow: "Thực hành tương tác ngay • Chặng 1",
      title: "Phòng Thí Nghiệm Bảng Tính Khảo Sát & Trộn Thư",
      subtitle: "Kiểm chứng địa chỉ ô $A$1, hàm điều kiện IF/VLOOKUP và mã định dạng Mail Merge trước khi xuất hồ sơ khảo sát.",
      personCol: "Học viên khảo sát",
      people: ["Nguyễn Minh An", "Trần Bảo Châu", "Lê Quốc Dũng", "Phạm Thu Hà"],
      batchLabels: ["Chuyến 1", "Chuyến 1", "Chuyến 2", "Chuyến 2"],
      letterTitle: "CHỨNG NHẬN HOÀN THÀNH KHẢO SÁT VÙNG NƯỚC NÔNG",
      letterOrg: "Trung tâm Nghiên cứu & Khảo sát Hải dương Học",
      letterLine: "Kính gửi học viên",
      dateLabel: "Ngày cấp chứng nhận",
      fundLabel: "Kinh phí hỗ trợ khảo sát"
    } : {
      eyebrow: "Thực hành tương tác ngay • Chương 1",
      title: "Sandbox Công Thức Excel & Mail Merge Switches",
      subtitle: "Kéo công thức trực tiếp trên bảng điểm sinh viên để phát hiện lỗi quên khóa $ và chỉnh mã trường Alt+F9 tức thì.",
      personCol: "Họ và tên sinh viên",
      people: ["Nguyễn Minh An", "Trần Bảo Châu", "Lê Quốc Dũng", "Phạm Thu Hà"],
      batchLabels: ["Đợt 1", "Đợt 1", "Đợt 2", "Đợt 2"],
      letterTitle: "GIẤY XÁC NHẬN HỌC BỔNG KHUYẾN KHÍCH HỌC TẬP",
      letterOrg: "Phòng Đào tạo Đại học • Khoa Công nghệ Thông tin",
      letterLine: "Kính gửi sinh viên",
      dateLabel: "Ngày ký quyết định",
      fundLabel: "Mức học bổng được duyệt"
    };

    var excelState = {
      scenario: "abs", // "abs" | "if"
      formulaAbs: "=B2*C1",
      formulaIf: '=IF(D2>=5,"Đạt","Chưa đạt")'
    };

    var mailState = {
      dateCode: "{ MERGEFIELD Ngay_Cap }",
      moneyCode: "{ MERGEFIELD Kinh_Phi }",
      checked: false
    };

    /* Drag row-relative cell references down by `dr` rows */
    function dragFormula(formula, dr) {
      return formula.replace(/(\$?)([A-Z]+)(\$?)(\d+)/gi, function (_, cLock, col, rLock, rowStr) {
        var rNum = parseInt(rowStr, 10);
        var nextRow = rLock === "$" ? rNum : (rNum + dr);
        return cLock + col.toUpperCase() + rLock + nextRow;
      });
    }

    function evalAbsRow(formula, rowIdx) {
      // Data table:
      // Row 1: B1="Điểm gốc", C1=1.2
      // Row 2..5: B2..B5 = [7.0, 8.0, 6.5, 7.5], C2..C5 = copy.batchLabels (strings!)
      var bVals = [7.0, 8.0, 6.5, 7.5];
      var cells = {
        B1: "Điểm gốc", C1: 1.2
      };
      for (var i = 0; i < 4; i++) {
        cells["B" + (i + 2)] = bVals[i];
        cells["C" + (i + 2)] = copy.batchLabels[i];
      }
      var dragged = dragFormula(formula.trim(), rowIdx);
      var clean = dragged.replace(/\s+/g, "").toUpperCase();
      var m = clean.match(/^=\$?([A-Z]+)\$?(\d+)\*\$?([A-Z]+)\$?(\d+)$/);
      if (!m) {
        return { dragged: dragged, value: "#NAME?", isError: true, reason: "Cú pháp chưa khớp dạng =Ô1*Ô2 (ví dụ: =B2*$C$1)." };
      }
      var ref1 = m[1] + m[2];
      var ref2 = m[3] + m[4];
      var v1 = cells[ref1];
      var v2 = cells[ref2];
      if (v1 === undefined || v2 === undefined) {
        return { dragged: dragged, value: "0", isError: true, reason: "Tham chiếu ra ngoài vùng có dữ liệu (" + (v1 === undefined ? ref1 : ref2) + " trống)." };
      }
      if (typeof v1 !== "number" || typeof v2 !== "number") {
        return { dragged: dragged, value: "#VALUE!", isError: true, reason: "Ô " + (typeof v1 !== "number" ? ref1 : ref2) + ' chứa chuỗi văn bản "' + (typeof v1 !== "number" ? v1 : v2) + '" nên không thể nhân!' };
      }
      var res = Math.round(v1 * v2 * 100) / 100;
      return { dragged: dragged, value: formatDec(res, 1), isError: false, reason: "" };
    }

    function evalIfRow(formula, rowIdx) {
      // Row 2..5: B=GK, C=CK, D=TB
      var rows = [
        { b: 7.5, c: 8.5, d: 8.0 },
        { b: 3.5, c: 7.5, d: 5.5 }, // Trap row! TB >= 5, but B < 4
        { b: 5.0, c: 5.0, d: 5.0 },
        { b: 6.0, c: 3.0, d: 4.5 }
      ];
      var lookupTable = [
        { min: 0, label: "Yếu" },
        { min: 5.0, label: "Trung bình" },
        { min: 6.5, label: "Khá" },
        { min: 8.0, label: "Giỏi" }
      ];
      var r = rows[rowIdx];
      var dragged = dragFormula(formula.trim(), rowIdx);
      var compact = dragged.replace(/\s+/g, "");
      var upper = compact.toUpperCase();

      // Pattern 1: =IF(AND(D2>=5,MIN(B2:C2)>=4),"Đạt","Chưa đạt")
      if (/^=IF\(AND\(D\d+>=5,MIN\(B\d+:C\d+\)>=4\),".+",".+?"\)$/.test(upper)) {
        var okBoth = r.d >= 5 && Math.min(r.b, r.c) >= 4;
        return { dragged: dragged, value: okBoth ? "Đạt" : "Chưa đạt", isError: false, mode: "if_and" };
      }
      // Pattern 2: =IF(D2>=5,"Đạt","Chưa đạt")
      if (/^=IF\(D\d+>=5,".+",".+?"\)$/.test(upper)) {
        var okSimple = r.d >= 5;
        return { dragged: dragged, value: okSimple ? "Đạt" : "Chưa đạt", isError: rowIdx === 1, mode: "if_simple" };
      }
      // Pattern 3: =VLOOKUP(D2,$G$2:$H$5,2,TRUE/FALSE)
      var vm = upper.match(/^=VLOOKUP\(D\d+,(\$?)G(\$?)(\d+):(\$?)H(\$?)(\d+),2,(TRUE|FALSE|1|0)\)$/);
      if (vm) {
        var startRow = parseInt(vm[3], 10);
        var endRow = parseInt(vm[6], 10);
        var approx = vm[7] === "TRUE" || vm[7] === "1";
        var sliceStart = startRow - 2;
        var sliceEnd = endRow - 2;
        var sub = [];
        for (var k = sliceStart; k <= sliceEnd; k++) {
          if (k >= 0 && k < lookupTable.length) sub.push(lookupTable[k]);
        }
        if (!approx) {
          for (var j = 0; j < sub.length; j++) {
            if (sub[j].min === r.d) {
              return { dragged: dragged, value: sub[j].label, isError: false, mode: "vlookup_exact" };
            }
          }
          return { dragged: dragged, value: "#N/A", isError: true, mode: "vlookup_exact" };
        }
        var found = null;
        for (var t = 0; t < sub.length; t++) {
          if (r.d >= sub[t].min) found = sub[t].label;
        }
        if (!found) {
          return { dragged: dragged, value: "#N/A", isError: true, mode: "vlookup_shift" };
        }
        return { dragged: dragged, value: found, isError: false, mode: startRow > 2 ? "vlookup_shift" : "vlookup_approx" };
      }
      return { dragged: dragged, value: "#NAME?", isError: true, mode: "unknown" };
    }

    function renderExcelTab(panel) {
      var isAbs = excelState.scenario === "abs";
      var curFormula = isAbs ? excelState.formulaAbs : excelState.formulaIf;

      var subSwitchHtml =
        '<div class="lab-controls">' +
          '<button type="button" class="lab-btn lab-btn--sm' + (isAbs ? " is-active" : "") + '" data-sc="abs">Bài 1: Khóa địa chỉ $C$1</button>' +
          '<button type="button" class="lab-btn lab-btn--sm' + (!isAbs ? " is-active" : "") + '" data-sc="if">Bài 2: Hàm IF / AND / VLOOKUP</button>' +
        "</div>";

      var presetHtml = isAbs ? (
        '<div class="lab-controls">' +
          '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-preset="=B2*C1">Thử chưa khóa: =B2*C1</button>' +
          '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-preset="=B2*$C$1">Khóa tuyệt đối: =B2*$C$1</button>' +
        "</div>"
      ) : (
        '<div class="lab-controls">' +
          '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-preset=\'=IF(D2>=5,"Đạt","Chưa đạt")\'>Chỉ xét TB: IF(D2&gt;=5)</button>' +
          '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-preset=\'=IF(AND(D2>=5,MIN(B2:C2)>=4),"Đạt","Chưa đạt")\'>Chuẩn điều kiện kép: IF(AND(...))</button>' +
          '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-preset="=VLOOKUP(D2,$G$2:$H$5,2,TRUE)">Tra dải điểm: VLOOKUP(...,TRUE)</button>' +
          '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-preset="=VLOOKUP(D2,$G$2:$H$5,2,FALSE)">Bẫy khớp tuyệt đối: VLOOKUP(...,FALSE)</button>' +
        "</div>"
      );

      var tableHtml = "";
      var fbClass = "is-info";
      var fbText = "";

      if (isAbs) {
        var bVals = [7.0, 8.0, 6.5, 7.5];
        var results = [];
        var errCount = 0;
        for (var i = 0; i < 4; i++) {
          var ev = evalAbsRow(curFormula, i);
          results.push(ev);
          if (ev.isError) errCount++;
        }
        var rowsHtml =
          '<tr>' +
            '<th class="is-header">1</th>' +
            '<td>' + escHtml(copy.personCol) + '</td>' +
            '<td>Điểm thô</td>' +
            '<td class="is-highlight"><strong>1.2</strong> <span class="lab-hint">(Ô C1: Hệ số)</span></td>' +
            '<td>Công thức kéo xuống</td>' +
            '<td>Kết quả cột D</td>' +
          "</tr>";
        for (var r = 0; r < 4; r++) {
          var res = results[r];
          rowsHtml +=
            "<tr>" +
              '<th class="is-header">' + (r + 2) + "</th>" +
              "<td>" + escHtml(copy.people[r]) + "</td>" +
              "<td>" + formatDec(bVals[r], 1) + "</td>" +
              "<td>" + escHtml(copy.batchLabels[r]) + "</td>" +
              '<td><code class="lab-code">' + escHtml(res.dragged) + "</code></td>" +
              '<td class="' + (res.isError ? "is-error" : "is-ok") + '"><strong>' + escHtml(res.value) + "</strong></td>" +
            "</tr>";
        }
        tableHtml =
          '<div class="lab-table-wrap"><table class="lab-table">' +
            '<thead><tr><th>Hàng</th><th>Cột A</th><th>Cột B</th><th>Cột C</th><th>Công thức ô D</th><th>Giá trị ô D</th></tr></thead>' +
            "<tbody>" + rowsHtml + "</tbody>" +
          "</table></div>";

        if (errCount === 0 && /\$C\$1|C\$1/i.test(curFormula)) {
          fbClass = "is-ok";
          fbText = "Chính xác! Nhờ ký hiệu $ cố định hàng 1 ($C$1), cả 4 dòng sau khi kéo xuống đều nhân đúng với hệ số 1.2 ở ô C1 mà không bị trượt sang ô chữ.";
          notifyComplete(ctx, "ch1-excel", "excel");
        } else if (errCount > 0) {
          fbClass = "is-error";
          fbText = "Phát hiện lỗi khi kéo công thức! Dòng 2 vẫn tính được 8.4 (dễ đánh lừa), nhưng từ dòng 3 trở đi ô C1 tự trượt thành C2, C3, C4 chứa văn bản nên báo #VALUE!. Hãy thêm dấu $ để khóa ô hệ số thành $C$1.";
        } else {
          fbClass = "is-warn";
          fbText = "Hãy thử so sánh công thức =B2*C1 (không khóa $) và =B2*$C$1 (khóa tuyệt đối ô C1) để thấy sự khác biệt khi kéo công thức.";
        }
      } else {
        var scoreRows = [
          { b: 7.5, c: 8.5, d: 8.0 },
          { b: 3.5, c: 7.5, d: 5.5 },
          { b: 5.0, c: 5.0, d: 5.0 },
          { b: 6.0, c: 3.0, d: 4.5 }
        ];
        var ifRes = [];
        for (var j = 0; j < 4; j++) {
          ifRes.push(evalIfRow(curFormula, j));
        }
        var rHtml = "";
        for (var k = 0; k < 4; k++) {
          var ir = ifRes[k];
          rHtml +=
            "<tr>" +
              '<th class="is-header">' + (k + 2) + "</th>" +
              "<td>" + escHtml(copy.people[k]) + "</td>" +
              '<td' + (scoreRows[k].b < 4 ? ' class="is-highlight"' : "") + ">" + formatDec(scoreRows[k].b, 1) + "</td>" +
              '<td' + (scoreRows[k].c < 4 ? ' class="is-highlight"' : "") + ">" + formatDec(scoreRows[k].c, 1) + "</td>" +
              "<td><strong>" + formatDec(scoreRows[k].d, 1) + "</strong></td>" +
              '<td><code class="lab-code">' + escHtml(ir.dragged) + "</code></td>" +
              '<td class="' + (ir.isError ? "is-error" : "is-ok") + '"><strong>' + escHtml(ir.value) + "</strong></td>" +
            "</tr>";
        }
        tableHtml =
          '<div class="lab-table-wrap"><table class="lab-table">' +
            '<thead><tr><th>Hàng</th><th>A: ' + escHtml(copy.personCol) + '</th><th>B: Giữa kỳ</th><th>C: Cuối kỳ</th><th>D: Trung bình</th><th>Công thức ô E</th><th>Kết quả ô E</th></tr></thead>' +
            "<tbody>" + rHtml + "</tbody>" +
          "</table></div>" +
          '<p class="lab-hint">Bảng tra xếp loại tham chiếu tại G2:H5 — 0: Yếu | 5.0: Trung bình | 6.5: Khá | 8.0: Giỏi.</p>';

        var mode0 = ifRes[0].mode;
        if (mode0 === "if_and") {
          fbClass = "is-ok";
          fbText = 'Chính xác! Hàm AND kết hợp MIN(B2:C2)>=4 đã bắt đúng trường hợp dòng 3 (TB = 5.5 nhưng điểm Giữa kỳ = 3.5 < 4 bị xếp "Chưa đạt").';
          notifyComplete(ctx, "ch1-excel-if", "excel");
        } else if (mode0 === "if_simple") {
          fbClass = "is-warn";
          fbText = 'Điểm dễ hiểu nhầm: Nếu chỉ kiểm tra D2>=5, dòng 3 (Giữa kỳ 3.5, Cuối kỳ 7.5, TB 5.5) vẫn bị xếp "Đạt" dù dính điểm liệt dưới 4.0! Hãy kết hợp AND(D2>=5, MIN(B2:C2)>=4).';
        } else if (mode0 === "vlookup_approx") {
          fbClass = "is-ok";
          fbText = "Chính xác! Với bảng mốc điểm tăng dần (G2:H5), tham số TRUE tìm mốc nhỏ hơn hoặc bằng gần nhất nên điểm lẻ như 5.5 hay 4.5 vẫn tra đúng xếp loại.";
          notifyComplete(ctx, "ch1-excel-vlookup", "excel");
        } else if (mode0 === "vlookup_exact") {
          fbClass = "is-error";
          fbText = "Lỗi #N/A! Tham số FALSE yêu cầu khớp tuyệt đối nên điểm 5.5 hay 4.5 không có trong cột mốc [0, 5.0, 6.5, 8.0] sẽ báo lỗi. Tra dải điểm liên tục phải dùng TRUE.";
        } else if (mode0 === "vlookup_shift") {
          fbClass = "is-error";
          fbText = "Lỗi quên khóa vùng bảng tra $G$2:$H$5! Khi kéo xuống, vùng tra bị trượt khỏi dòng 2 khiến các mốc điểm thấp bị mất và trả về #N/A.";
        } else {
          fbClass = "is-error";
          fbText = "Công thức chưa đúng mẫu hỗ trợ. Hãy chọn 1 trong các nút công thức mẫu phía trên hoặc sửa trực tiếp công thức.";
        }
      }

      panel.innerHTML =
        subSwitchHtml +
        '<div class="lab-section">' +
          '<label class="lab-label" for="lab-excel-input">Thanh công thức ô đầu tiên (sẽ tự kéo xuống 4 dòng):</label>' +
          '<div class="lab-row">' +
            '<input id="lab-excel-input" type="text" class="lab-input" value="' + escHtml(curFormula) + '" autocomplete="off" spellcheck="false">' +
            '<button type="button" class="lab-btn lab-btn--primary" id="lab-excel-apply">Áp dụng công thức</button>' +
          "</div>" +
          presetHtml +
        "</div>" +
        tableHtml +
        '<div class="lab-feedback ' + fbClass + '" aria-live="polite">' + escHtml(fbText) + "</div>";

      var scBtns = panel.querySelectorAll("[data-sc]");
      for (var s = 0; s < scBtns.length; s++) {
        scBtns[s].addEventListener("click", function () {
          excelState.scenario = this.getAttribute("data-sc");
          renderExcelTab(panel);
        });
      }
      var presetBtns = panel.querySelectorAll("[data-preset]");
      for (var p = 0; p < presetBtns.length; p++) {
        presetBtns[p].addEventListener("click", function () {
          var val = this.getAttribute("data-preset");
          if (isAbs) excelState.formulaAbs = val;
          else excelState.formulaIf = val;
          renderExcelTab(panel);
        });
      }
      var applyBtn = panel.querySelector("#lab-excel-apply");
      var inputEl = panel.querySelector("#lab-excel-input");
      function applyFormula() {
        var v = inputEl.value.trim();
        if (!v) return;
        if (isAbs) excelState.formulaAbs = v;
        else excelState.formulaIf = v;
        renderExcelTab(panel);
      }
      applyBtn.addEventListener("click", applyFormula);
      inputEl.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          applyFormula();
        }
      });
    }

    function evalDateSwitch(code) {
      // Source date: 2026-10-18 00:00
      var m = code.match(/\\@\s*"([^"]+)"/);
      if (!m) {
        return { text: "10/18/2026", status: "raw", msg: "Chưa có switch định dạng ngày nên Word tự hiển thị kiểu Mỹ (Tháng/Ngày/Năm)." };
      }
      var fmt = m[1];
      var hasLowerM = /(^|[^M])m{1,2}([^M]|$)/.test(fmt);
      var out = fmt
        .replace(/yyyy/gi, "2026")
        .replace(/yy/gi, "26")
        .replace(/dd/gi, "18")
        .replace(/MM/g, "10")
        .replace(/M/g, "10")
        .replace(/mm/g, "00")
        .replace(/m/g, "0");
      if (hasLowerM) {
        return {
          text: out,
          status: "err",
          msg: 'Bắt gặp lỗi kinh điển! Trong Mail Merge, "mm" viết thường là PHÚT (00), không phải THÁNG. Hãy đổi thành "MM" viết hoa!'
        };
      }
      if (/MM/.test(fmt) && /dd/i.test(fmt) && /yyyy/i.test(fmt)) {
        return {
          text: out,
          status: "ok",
          msg: 'Chuẩn định dạng ngày Việt Nam với "MM" viết hoa cho tháng!'
        };
      }
      return { text: out, status: "warn", msg: 'Đã áp dụng switch ngày. Gợi ý chuẩn: \\@ "dd/MM/yyyy".' };
    }

    function evalMoneySwitch(code) {
      // Source number: 3500000
      var m = code.match(/\\#\s*"([^"]+)"/);
      if (!m) {
        return { text: "3500000", status: "raw", msg: "Chưa có switch định dạng số nên 3500000 dính liền khó đọc." };
      }
      var fmt = m[1];
      if (/#,##0/.test(fmt)) {
        var suffix = fmt.replace(/^.*#,##0/, "");
        return { text: "3,500,000" + suffix, status: "ok", msg: "Chuẩn định dạng tách hàng nghìn!" };
      }
      if (/#\.##0/.test(fmt)) {
        var suffix2 = fmt.replace(/^.*#\.##0/, "");
        return { text: "3.500.000" + suffix2, status: "ok", msg: "Chuẩn định dạng tách hàng nghìn!" };
      }
      return { text: "3500000", status: "warn", msg: 'Switch số chưa có mẫu phân tách hàng nghìn (ví dụ: \\# "#,##0").' };
    }

    function renderMailMergeTab(panel) {
      var dRes = evalDateSwitch(mailState.dateCode);
      var mRes = evalMoneySwitch(mailState.moneyCode);
      var bothOk = dRes.status === "ok" && mRes.status === "ok";

      var fbClass = "is-info";
      var fbText = "Hãy nhấn các nút mẫu hoặc sửa trực tiếp mã trường (Alt+F9 trong Word) để xem văn bản trộn thư cập nhật tức thì.";
      if (dRes.status === "err") {
        fbClass = "is-error";
        fbText = dRes.msg;
      } else if (bothOk) {
        fbClass = "is-ok";
        fbText = "Hoàn hảo! Cả trường Ngày cấp (MM viết hoa) và trường Kinh phí (#,##0) đều hiển thị chuẩn xác khi trộn thư hàng loạt.";
        if (mailState.checked) notifyComplete(ctx, "ch1-mailmerge", "mailmerge");
      } else if (mailState.checked) {
        fbClass = "is-warn";
        fbText = (dRes.status !== "ok" ? dRes.msg + " " : "") + (mRes.status !== "ok" ? mRes.msg : "");
      }

      panel.innerHTML =
        '<div class="lab-section">' +
          '<p class="lab-hint">Dữ liệu thô từ tệp Excel nguồn: <code class="lab-code">Ho_Ten = "' + escHtml(copy.people[0]) + '"</code> | <code class="lab-code">Ngay_Cap = 2026-10-18</code> | <code class="lab-code">Kinh_Phi = 3500000</code></p>' +
          '<div class="lab-grid">' +
            '<div>' +
              '<label class="lab-label" for="lab-mm-date">Mã trường Ngày (Alt+F9):</label>' +
              '<input id="lab-mm-date" type="text" class="lab-input" value="' + escHtml(mailState.dateCode) + '" spellcheck="false">' +
              '<div class="lab-controls">' +
                '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-mm-date="{ MERGEFIELD Ngay_Cap }">Mặc định (Chưa switch)</button>' +
                '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-mm-date=\'{ MERGEFIELD Ngay_Cap \\@ "dd/mm/yyyy" }\'>Bẫy mm thường</button>' +
                '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-mm-date=\'{ MERGEFIELD Ngay_Cap \\@ "dd/MM/yyyy" }\'>Chuẩn dd/MM/yyyy</button>' +
              "</div>" +
            "</div>" +
            '<div>' +
              '<label class="lab-label" for="lab-mm-money">Mã trường Số tiền (Alt+F9):</label>' +
              '<input id="lab-mm-money" type="text" class="lab-input" value="' + escHtml(mailState.moneyCode) + '" spellcheck="false">' +
              '<div class="lab-controls">' +
                '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-mm-money="{ MERGEFIELD Kinh_Phi }">Mặc định (3500000)</button>' +
                '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-mm-money=\'{ MERGEFIELD Kinh_Phi \\# "#,##0" }\'>Chuẩn #,##0</button>' +
                '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-mm-money=\'{ MERGEFIELD Kinh_Phi \\# "#,##0 VNĐ" }\'>Kèm đơn vị VNĐ</button>' +
              "</div>" +
            "</div>" +
          "</div>" +
          '<div class="lab-actions">' +
            '<button type="button" class="lab-btn lab-btn--primary" id="lab-mm-check">Kiểm tra mã trường</button>' +
            '<button type="button" class="lab-btn lab-btn--secondary" id="lab-mm-reset">Đặt lại</button>' +
          "</div>" +
        "</div>" +
        '<div class="lab-preview">' +
          '<div class="lab-preview__org">' + escHtml(copy.letterOrg) + "</div>" +
          '<div class="lab-preview__title">' + escHtml(copy.letterTitle) + "</div>" +
          '<p>' + escHtml(copy.letterLine) + ': <strong>' + escHtml(copy.people[0]) + "</strong></p>" +
          '<p>' + escHtml(copy.dateLabel) + ': <span class="lab-code ' + (dRes.status === "ok" ? "is-ok" : (dRes.status === "err" ? "is-error" : "is-warn")) + '">' + escHtml(dRes.text) + "</span></p>" +
          '<p>' + escHtml(copy.fundLabel) + ': <span class="lab-code ' + (mRes.status === "ok" ? "is-ok" : "is-warn") + '">' + escHtml(mRes.text) + "</span></p>" +
        "</div>" +
        '<div class="lab-feedback ' + fbClass + '" aria-live="polite">' + escHtml(fbText) + "</div>";

      var dateIn = panel.querySelector("#lab-mm-date");
      var moneyIn = panel.querySelector("#lab-mm-money");

      dateIn.addEventListener("input", function () {
        mailState.dateCode = this.value;
        mailState.checked = false;
        updateMailPreviewOnly(panel);
      });
      moneyIn.addEventListener("input", function () {
        mailState.moneyCode = this.value;
        mailState.checked = false;
        updateMailPreviewOnly(panel);
      });

      var dBtns = panel.querySelectorAll("[data-mm-date]");
      for (var i = 0; i < dBtns.length; i++) {
        dBtns[i].addEventListener("click", function () {
          mailState.dateCode = this.getAttribute("data-mm-date");
          mailState.checked = true;
          renderMailMergeTab(panel);
        });
      }
      var mBtns = panel.querySelectorAll("[data-mm-money]");
      for (var j = 0; j < mBtns.length; j++) {
        mBtns[j].addEventListener("click", function () {
          mailState.moneyCode = this.getAttribute("data-mm-money");
          mailState.checked = true;
          renderMailMergeTab(panel);
        });
      }
      panel.querySelector("#lab-mm-check").addEventListener("click", function () {
        mailState.dateCode = dateIn.value;
        mailState.moneyCode = moneyIn.value;
        mailState.checked = true;
        renderMailMergeTab(panel);
      });
      panel.querySelector("#lab-mm-reset").addEventListener("click", function () {
        mailState.dateCode = "{ MERGEFIELD Ngay_Cap }";
        mailState.moneyCode = "{ MERGEFIELD Kinh_Phi }";
        mailState.checked = false;
        renderMailMergeTab(panel);
      });
    }

    function updateMailPreviewOnly(panel) {
      var dRes = evalDateSwitch(mailState.dateCode);
      var mRes = evalMoneySwitch(mailState.moneyCode);
      var codes = panel.querySelectorAll(".lab-preview .lab-code");
      if (codes[0]) {
        codes[0].textContent = dRes.text;
        codes[0].className = "lab-code " + (dRes.status === "ok" ? "is-ok" : (dRes.status === "err" ? "is-error" : "is-warn"));
      }
      if (codes[1]) {
        codes[1].textContent = mRes.text;
        codes[1].className = "lab-code " + (mRes.status === "ok" ? "is-ok" : "is-warn");
      }
      var fb = panel.querySelector(".lab-feedback");
      if (fb) {
        if (dRes.status === "err") {
          fb.className = "lab-feedback is-error";
          fb.textContent = dRes.msg;
        } else if (dRes.status === "ok" && mRes.status === "ok") {
          fb.className = "lab-feedback is-ok";
          fb.textContent = "Hoàn hảo! Cả hai mã trường đều đúng định dạng. Bấm Kiểm tra mã trường để xác nhận hoàn thành.";
        } else {
          fb.className = "lab-feedback is-info";
          fb.textContent = dRes.msg + " " + mRes.msg;
        }
      }
    }

    createLabShell(container, {
      chapterId: "ch1",
      mode: ctx.mode,
      eyebrow: copy.eyebrow,
      title: copy.title,
      subtitle: copy.subtitle,
      activeTabId: defaultTab,
      tabs: [
        { id: "excel", label: "Địa chỉ $A$1 & Hàm IF / VLOOKUP" },
        { id: "mailmerge", label: "Mail Merge Alt+F9 Switches" }
      ],
      onTabChange: function (tabId, panel) {
        if (tabId === "mailmerge") renderMailMergeTab(panel);
        else renderExcelTab(panel);
      }
    });
  }

  /* ============================================================
     LAB 2 (CHƯƠNG 2): 8-BIT BINARY SWITCHES & GB vs GiB
     ============================================================ */

  function mountChapter2Lab(container, ctx) {
    var isOcean = ctx.mode === "ocean";
    var defaultTab = ctx.lessonId === "ch2-04" ? "storage" : "binary";

    var copy = isOcean ? {
      eyebrow: "Thực hành tương tác ngay • Chặng 2",
      title: "Bảng Công Tắc Tín Hiệu 8-Bit & Quy Đổi Bộ Nhớ Thiết Bị",
      subtitle: "Bật/tắt 8 kênh bit để giải mã số thập phân, hệ Hex, ký tự ASCII và lý giải dung lượng ổ lưu trữ khảo sát."
    } : {
      eyebrow: "Thực hành tương tác ngay • Chương 2",
      title: "Bảng Công Tắc 8-Bit Nhị Phân & Quy Đổi GB ↔ GiB",
      subtitle: "Trực tiếp bật/tắt 8 bit nhị phân xem giá trị Thập phân, Hex, ASCII thay đổi tức thì và giải mã chênh lệch dung lượng ổ SSD."
    };

    var weights = [128, 64, 32, 16, 8, 4, 2, 1];
    var binState = {
      bits: [0, 0, 0, 0, 0, 0, 0, 0],
      activeChallenge: 0,
      solved: { 0: false, 1: false, 2: false }
    };
    var challenges = [
      { id: 0, label: "Tạo số 45", target: 45, hint: "45 = 32 + 8 + 4 + 1" },
      { id: 1, label: "Tạo số 90", target: 90, hint: "90 = 64 + 16 + 8 + 2 (cũng là mã ASCII của ký tự 'Z')" },
      { id: 2, label: "Tạo ký tự 'A' = 65", target: 65, hint: "65 = 64 + 1" }
    ];

    var storageState = {
      gb: 512,
      quizAnswer: null
    };

    function getDecimalValue() {
      var sum = 0;
      for (var i = 0; i < 8; i++) {
        if (binState.bits[i]) sum += weights[i];
      }
      return sum;
    }

    function renderBinaryTab(panel) {
      var dec = getDecimalValue();
      var hex = "0x" + (dec < 16 ? "0" : "") + dec.toString(16).toUpperCase();
      var binStr = binState.bits.slice(0, 4).join("") + " " + binState.bits.slice(4).join("");
      var asciiStr = (dec >= 32 && dec <= 126)
        ? "'" + String.fromCharCode(dec) + "'"
        : "Ngoài vùng in được (32-126)";

      var parts = [];
      for (var i = 0; i < 8; i++) {
        if (binState.bits[i]) parts.push(String(weights[i]));
      }
      var sumFormula = parts.length ? parts.join(" + ") + " = " + dec : "0";

      var curCh = challenges[binState.activeChallenge];
      if (dec === curCh.target && !binState.solved[curCh.id]) {
        binState.solved[curCh.id] = true;
        notifyComplete(ctx, "ch2-binary-" + curCh.target, "binary");
      }

      var solvedCount = (binState.solved[0] ? 1 : 0) + (binState.solved[1] ? 1 : 0) + (binState.solved[2] ? 1 : 0);

      var chHtml = challenges.map(function (c) {
        var cls = "lab-challenge";
        if (c.id === binState.activeChallenge) cls += " is-active";
        if (binState.solved[c.id]) cls += " is-done";
        return (
          '<button type="button" class="' + cls + '" data-ch-id="' + c.id + '">' +
            escHtml(c.label) + (binState.solved[c.id] ? " (Đạt)" : "") +
          "</button>"
        );
      }).join("");

      var bitsHtml = weights.map(function (w, idx) {
        var on = binState.bits[idx] === 1;
        return (
          '<button type="button" class="lab-bit' + (on ? " is-on" : "") + '"' +
          ' data-bit-idx="' + idx + '" aria-pressed="' + (on ? "true" : "false") + '"' +
          ' aria-label="Bit trọng số ' + w + ', giá trị ' + (on ? "1" : "0") + '">' +
            '<span class="lab-bit__pow">2^' + (7 - idx) + "</span>" +
            '<span class="lab-bit__weight">' + w + "</span>" +
            '<span class="lab-bit__val">' + (on ? "1" : "0") + "</span>" +
          "</button>"
        );
      }).join("");

      var fbClass = "is-info";
      var fbText = "Mục tiêu hiện tại: " + curCh.label + ". Đang chọn tổng: " + sumFormula + ".";
      if (dec === curCh.target) {
        fbClass = "is-ok";
        fbText = "Chính xác! " + curCh.label + " có biểu diễn 8-bit là " + binStr + " (" + hex + "). " +
          (solvedCount < 3 ? "Hãy chọn thử thách tiếp theo!" : "Bạn đã hoàn thành cả 3/3 thử thách nhị phân!");
      } else if (dec > curCh.target) {
        fbClass = "is-warn";
        fbText = "Giá trị hiện tại (" + dec + ") đang lớn hơn mục tiêu (" + curCh.target + ") là " + (dec - curCh.target) + " đơn vị. Hãy tắt bớt bit lớn.";
      }

      panel.innerHTML =
        '<div class="lab-section">' +
          '<div class="lab-label">Chọn thử thách mục tiêu (' + solvedCount + '/3 hoàn thành):</div>' +
          '<div class="lab-challenges">' + chHtml + "</div>" +
        "</div>" +
        '<div class="lab-bits-row" role="group" aria-label="8 công tắc bit nhị phân">' + bitsHtml + "</div>" +
        '<div class="lab-readout-grid">' +
          '<div class="lab-readout"><span class="lab-readout__label">Nhị phân (8-bit)</span><strong class="lab-readout__val">' + escHtml(binStr) + "</strong></div>" +
          '<div class="lab-readout"><span class="lab-readout__label">Thập phân (Base 10)</span><strong class="lab-readout__val">' + dec + "</strong></div>" +
          '<div class="lab-readout"><span class="lab-readout__label">Thập lục phân (Hex)</span><strong class="lab-readout__val">' + escHtml(hex) + "</strong></div>" +
          '<div class="lab-readout"><span class="lab-readout__label">Ký tự ASCII</span><strong class="lab-readout__val">' + escHtml(asciiStr) + "</strong></div>" +
        "</div>" +
        '<div class="lab-actions">' +
          '<button type="button" class="lab-btn lab-btn--secondary" id="lab-bin-reset">Đặt lại về 0</button>' +
          '<button type="button" class="lab-btn lab-btn--ghost" id="lab-bin-invert">Đảo bit (NOT)</button>' +
          '<button type="button" class="lab-btn lab-btn--ghost" id="lab-bin-hint">Xem gợi ý</button>' +
        "</div>" +
        '<div class="lab-feedback ' + fbClass + '" aria-live="polite">' + escHtml(fbText) + "</div>";

      var bitBtns = panel.querySelectorAll(".lab-bit");
      for (var b = 0; b < bitBtns.length; b++) {
        bitBtns[b].addEventListener("click", function () {
          var idx = parseInt(this.getAttribute("data-bit-idx"), 10);
          binState.bits[idx] = binState.bits[idx] ? 0 : 1;
          renderBinaryTab(panel);
        });
      }
      var chBtns = panel.querySelectorAll("[data-ch-id]");
      for (var c = 0; c < chBtns.length; c++) {
        chBtns[c].addEventListener("click", function () {
          binState.activeChallenge = parseInt(this.getAttribute("data-ch-id"), 10);
          binState.bits = [0, 0, 0, 0, 0, 0, 0, 0];
          renderBinaryTab(panel);
        });
      }
      panel.querySelector("#lab-bin-reset").addEventListener("click", function () {
        binState.bits = [0, 0, 0, 0, 0, 0, 0, 0];
        renderBinaryTab(panel);
      });
      panel.querySelector("#lab-bin-invert").addEventListener("click", function () {
        for (var k = 0; k < 8; k++) binState.bits[k] = binState.bits[k] ? 0 : 1;
        renderBinaryTab(panel);
      });
      panel.querySelector("#lab-bin-hint").addEventListener("click", function () {
        var fb = panel.querySelector(".lab-feedback");
        if (fb) {
          fb.className = "lab-feedback is-info";
          fb.textContent = "Gợi ý tách nhị phân: " + curCh.hint + ".";
        }
      });
    }

    function renderStorageTab(panel) {
      var gb = storageState.gb;
      var bytes = gb * 1000000000;
      var gib = bytes / 1073741824; // 2^30
      var diff = gb - gib;
      var pctShown = (gib / gb) * 100;

      var presets = [128, 256, 512, 1000];
      var presetBtns = presets.map(function (val) {
        return (
          '<button type="button" class="lab-btn lab-btn--sm' + (gb === val ? " is-active" : "") + '" data-gb="' + val + '">' +
            (val === 1000 ? "1000 GB (1 TB)" : val + " GB") +
          "</button>"
        );
      }).join("");

      var quizFbClass = "is-info";
      var quizFb = "Thử kéo thanh trượt hoặc bấm chọn dung lượng SSD để quan sát cách Windows tính theo cơ số 2 (2^30 = 1,073,741,824 byte).";
      if (storageState.quizAnswer === "931") {
        quizFbClass = "is-ok";
        quizFb = "Chính xác! 1,000 x 10^9 / 2^30 = 931.32 GiB. Ổ cứng không hề bị thiếu dung lượng mà chỉ khác hệ đơn vị đo (hệ 10 vs hệ 2).";
        notifyComplete(ctx, "ch2-storage", "storage");
      } else if (storageState.quizAnswer !== null) {
        quizFbClass = "is-warn";
        quizFb = "Chưa đúng. Hãy bấm nút 1000 GB (1 TB) ở trên để xem kết quả chia cho 2^30 = 1,073,741,824 byte nhé!";
      }

      panel.innerHTML =
        '<div class="lab-section">' +
          '<div class="lab-label">Chọn dung lượng ổ SSD ghi trên vỏ hộp:</div>' +
          '<div class="lab-controls">' + presetBtns + "</div>" +
          '<div class="lab-row">' +
            '<input id="lab-gb-range" type="range" class="lab-range" min="64" max="2000" step="8" value="' + gb + '" aria-label="Dung lượng GB">' +
            '<span class="lab-code">' + gb + " GB</span>" +
          "</div>" +
        "</div>" +
        '<div class="lab-readout-grid">' +
          '<div class="lab-readout"><span class="lab-readout__label">Nhãn nhà sản xuất (Hệ 10)</span><strong class="lab-readout__val">' + gb + " GB</strong></div>" +
          '<div class="lab-readout"><span class="lab-readout__label">Tổng số Byte thực tế</span><strong class="lab-readout__val">' + escHtml(formatInt(bytes)) + " B</strong></div>" +
          '<div class="lab-readout"><span class="lab-readout__label">Hiển thị Windows (Hệ 2)</span><strong class="lab-readout__val">' + formatDec(gib, 2) + " GiB</strong></div>" +
          '<div class="lab-readout"><span class="lab-readout__label">Chênh lệch con số</span><strong class="lab-readout__val">-' + formatDec(diff, 2) + " (" + formatDec(100 - pctShown, 2) + "%)</strong></div>" +
        "</div>" +
        '<div class="lab-section">' +
          '<div class="lab-label">So sánh tỷ lệ hiển thị: ' + formatDec(gib, 1) + ' GiB / ' + gb + ' GB (' + formatDec(pctShown, 1) + '%)</div>' +
          '<div class="lab-bar-track"><div class="lab-bar-fill is-strong" style="width:' + formatDec(pctShown, 1) + '%"></div></div>' +
          '<p class="lab-hint">Công thức: ' + gb + ' × 10^9 / 2^30 = ' + escHtml(formatInt(bytes)) + ' / 1,073,741,824 = <strong>' + formatDec(gib, 2) + ' GiB</strong>.</p>' +
        "</div>" +
        '<div class="lab-section">' +
          '<div class="lab-label">Thử dự đoán nhanh: Ổ SSD 1000 GB (1 TB) trên Windows hiển thị xấp xỉ bao nhiêu?</div>' +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-sq="1000">Đúng 1000 GiB</button>' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-sq="931">Xấp xỉ 931 GiB</button>' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-sq="850">Khoảng 850 GiB</button>' +
          "</div>" +
        "</div>" +
        '<div class="lab-feedback ' + quizFbClass + '" aria-live="polite">' + escHtml(quizFb) + "</div>";

      var gbBtns = panel.querySelectorAll("[data-gb]");
      for (var i = 0; i < gbBtns.length; i++) {
        gbBtns[i].addEventListener("click", function () {
          storageState.gb = parseInt(this.getAttribute("data-gb"), 10);
          renderStorageTab(panel);
        });
      }
      var range = panel.querySelector("#lab-gb-range");
      range.addEventListener("input", function () {
        storageState.gb = parseInt(this.value, 10);
        renderStorageTab(panel);
      });
      var sqBtns = panel.querySelectorAll("[data-sq]");
      for (var j = 0; j < sqBtns.length; j++) {
        sqBtns[j].addEventListener("click", function () {
          storageState.quizAnswer = this.getAttribute("data-sq");
          renderStorageTab(panel);
        });
      }
    }

    createLabShell(container, {
      chapterId: "ch2",
      mode: ctx.mode,
      eyebrow: copy.eyebrow,
      title: copy.title,
      subtitle: copy.subtitle,
      activeTabId: defaultTab,
      tabs: [
        { id: "binary", label: "Công tắc 8-Bit Nhị Phân" },
        { id: "storage", label: "Giải mã chênh lệch GB vs GiB" }
      ],
      onTabChange: function (tabId, panel) {
        if (tabId === "storage") renderStorageTab(panel);
        else renderBinaryTab(panel);
      }
    });
  }

  /* ============================================================
     LAB 3 (CHƯƠNG 3): 2D PARITY GRID & URL ANATOMY
     ============================================================ */

  function mountChapter3Lab(container, ctx) {
    var isOcean = ctx.mode === "ocean";
    var defaultTab = (ctx.lessonId === "ch3-03" || ctx.lessonId === "ch3-04") ? "url" : "parity";

    var copy = isOcean ? {
      eyebrow: "Thực hành tương tác ngay • Chặng 3",
      title: "Lưới Kiểm Lỗi Cáp Quang Đáy Biển (Parity 2D) & Giải Phẫu URL",
      subtitle: "Tự tìm và sửa bit bị nhiễu trên tuyến cáp quang ngầm nhờ quy tắc chẵn lẻ 2 chiều, sau đó giải phẫu cấu trúc URL trạm bờ.",
      parityIntro: "Khung ảnh cảm biến 4×4 bit kèm bit chẵn lẻ hàng & cột (tổng 25 ô). Quy ước: tổng số bit 1 trên mỗi hàng và mỗi cột phải là số CHẴN."
    } : {
      eyebrow: "Thực hành tương tác ngay • Chương 3",
      title: "Lưới Kiểm Lỗi Gói Tin Parity 2D & Giải Phẫu URL",
      subtitle: "Phát hiện và tự sửa 1 bit bị nhiễu trên đường truyền mạng bằng ma trận chẵn lẻ 2 chiều, sau đó nhận diện 6 thành phần URL.",
      parityIntro: "Ma trận gói tin 4×4 bit dữ liệu kèm 4 bit chẵn lẻ hàng, 4 bit chẵn lẻ cột và 1 bit góc (25 ô). Quy ước Even Parity: tổng bit 1 mỗi hàng/cột phải CHẴN."
    };

    var INITIAL_GRID = [
      [0, 1, 1, 0],
      [1, 1, 1, 1],
      [0, 1, 0, 0],
      [1, 0, 1, 1]
    ];

    function cloneGrid(g) {
      return g.map(function (r) { return r.slice(); });
    }

    function computeParity(data) {
      var rowP = [0, 0, 0, 0];
      var colP = [0, 0, 0, 0];
      for (var r = 0; r < 4; r++) {
        var rs = 0;
        for (var c = 0; c < 4; c++) {
          rs += data[r][c];
          colP[c] += data[r][c];
        }
        rowP[r] = rs % 2;
      }
      var corner = 0;
      for (var j = 0; j < 4; j++) {
        colP[j] = colP[j] % 2;
        corner += rowP[j];
      }
      return { rowP: rowP, colP: colP, corner: corner % 2 };
    }

    var p0 = computeParity(INITIAL_GRID);
    var parityState = {
      data: cloneGrid(INITIAL_GRID),
      rowP: p0.rowP,
      colP: p0.colP,
      corner: p0.corner,
      injected: null, // { r, c } or { doubleRow: r }
      fixedCount: 0,
      lastMsg: "Lưới dữ liệu đang sạch (mọi hàng và cột đều chẵn). Bấm Gây nhiễu 1 bit để bắt đầu thử thách!",
      lastStatus: "is-info"
    };

    var urlSegments = [
      {
        id: "scheme",
        text: "https",
        sepAfter: "://",
        name: "Scheme (Giao thức)",
        explain: "Xác định giao thức truyền tải giữa trình duyệt và máy chủ. HTTPS bổ sung lớp mã hóa TLS bảo vệ dữ liệu trên đường truyền."
      },
      {
        id: "host",
        text: "lms.tinhocportal.edu.vn",
        sepAfter: "",
        name: "Hostname (Tên miền)",
        explain: "Địa chỉ máy chủ đích được hệ thống DNS phân giải sang địa chỉ IP (tên miền gốc là tinhocportal.edu.vn, lms là tên miền phụ)."
      },
      {
        id: "port",
        text: ":8443",
        sepAfter: "",
        name: "Port (Cổng dịch vụ)",
        explain: "Số hiệu cổng ứng dụng trên máy chủ. Nếu ẩn đi, HTTPS mặc định dùng cổng 443 và HTTP mặc định dùng cổng 80."
      },
      {
        id: "path",
        text: "/courses/cse122",
        sepAfter: "",
        name: "Path (Đường dẫn)",
        explain: "Chỉ định vị trí tài nguyên cụ thể (trang khóa học, tệp tin hoặc điểm cuối API) bên trong máy chủ."
      },
      {
        id: "query",
        text: "?view=lab",
        sepAfter: "",
        name: "Query (Tham số truy vấn)",
        explain: "Bắt đầu bằng dấu ?, truyền các cặp khóa=giá trị (nhiều cặp nối bằng &) để lọc hoặc tùy biến nội dung gửi lên máy chủ."
      },
      {
        id: "fragment",
        text: "#bai03",
        sepAfter: "",
        name: "Fragment (Neo vị trí)",
        explain: "Bắt đầu bằng dấu #, chỉ dẫn trình duyệt cuộn tới đúng mục bên trong trang. Phần này không được gửi lên máy chủ."
      }
    ];

    var urlState = {
      selectedSeg: 0,
      solved: {},
      feedback: "Bấm vào một mảnh của URL phía trên, rồi chọn đúng tên thành phần kỹ thuật tương ứng bên dưới.",
      fbClass: "is-info"
    };

    function getParityErrors() {
      var rowErr = [false, false, false, false];
      var colErr = [false, false, false, false];
      for (var r = 0; r < 4; r++) {
        var s = parityState.rowP[r];
        for (var c = 0; c < 4; c++) s += parityState.data[r][c];
        rowErr[r] = (s % 2) !== 0;
      }
      for (var c2 = 0; c2 < 4; c2++) {
        var cs = parityState.colP[c2];
        for (var r2 = 0; r2 < 4; r2++) cs += parityState.data[r2][c2];
        colErr[c2] = (cs % 2) !== 0;
      }
      return { rowErr: rowErr, colErr: colErr };
    }

    function renderParityTab(panel) {
      var errs = getParityErrors();
      var cellsHtml = "";

      for (var r = 0; r < 4; r++) {
        for (var c = 0; c < 4; c++) {
          var v = parityState.data[r][c];
          var cls = "lab-cell lab-cell--data " + (v ? "is-one" : "is-zero");
          if (errs.rowErr[r]) cls += " is-row-err";
          if (errs.colErr[c]) cls += " is-col-err";
          cellsHtml +=
            '<button type="button" class="' + cls + '" data-r="' + r + '" data-c="' + c + '"' +
            ' aria-label="Ô dữ liệu hàng ' + (r + 1) + ' cột ' + (c + 1) + ', bit ' + v + '">' +
              v +
            "</button>";
        }
        // Row parity cell
        cellsHtml +=
          '<div class="lab-cell lab-cell--parity ' + (errs.rowErr[r] ? "is-error" : "is-ok") + '"' +
          ' aria-label="Bit chẵn lẻ hàng ' + (r + 1) + '">' +
            '<span>' + parityState.rowP[r] + "</span>" +
            '<small>' + (errs.rowErr[r] ? "Lẻ" : "Chẵn") + "</small>" +
          "</div>";
      }

      // Bottom col parity row
      for (var c2 = 0; c2 < 4; c2++) {
        cellsHtml +=
          '<div class="lab-cell lab-cell--parity ' + (errs.colErr[c2] ? "is-error" : "is-ok") + '"' +
          ' aria-label="Bit chẵn lẻ cột ' + (c2 + 1) + '">' +
            '<span>' + parityState.colP[c2] + "</span>" +
            '<small>' + (errs.colErr[c2] ? "Lẻ" : "Chẵn") + "</small>" +
          "</div>";
      }
      // Corner cell
      cellsHtml +=
        '<div class="lab-cell lab-cell--corner" aria-label="Bit chẵn lẻ góc">' +
          '<span>' + parityState.corner + "</span>" +
          "<small>Góc</small>" +
        "</div>";

      panel.innerHTML =
        '<p class="lab-hint">' + escHtml(copy.parityIntro) + "</p>" +
        '<div class="lab-controls">' +
          '<button type="button" class="lab-btn lab-btn--primary" id="lab-p-inject">Gây nhiễu 1 bit</button>' +
          '<button type="button" class="lab-btn lab-btn--ghost" id="lab-p-double">Thử điểm mù (2 bit cùng hàng)</button>' +
          '<button type="button" class="lab-btn lab-btn--secondary" id="lab-p-reset">Đặt lại lưới sạch</button>' +
        "</div>" +
        '<div class="lab-parity-wrap">' +
          '<div class="lab-parity-grid" role="grid" aria-label="Ma trận kiểm lỗi Parity 2D 5x5">' + cellsHtml + "</div>" +
        "</div>" +
        '<div class="lab-feedback ' + parityState.lastStatus + '" aria-live="polite">' + escHtml(parityState.lastMsg) + "</div>";

      panel.querySelector("#lab-p-inject").addEventListener("click", function () {
        // Reset clean first then flip 1 random bit
        parityState.data = cloneGrid(INITIAL_GRID);
        var p = computeParity(parityState.data);
        parityState.rowP = p.rowP;
        parityState.colP = p.colP;
        parityState.corner = p.corner;
        var rr = Math.floor(Math.random() * 4);
        var cc = Math.floor(Math.random() * 4);
        parityState.data[rr][cc] = parityState.data[rr][cc] ? 0 : 1;
        parityState.injected = { r: rr, c: cc };
        parityState.lastStatus = "is-warn";
        parityState.lastMsg = "Tín hiệu vừa bị nhiễu 1 bit! Hãy quan sát hàng báo Lẻ và cột báo Lẻ, rồi nhấp đúng vào ô giao nhau để lật sửa bit sai.";
        renderParityTab(panel);
      });

      panel.querySelector("#lab-p-double").addEventListener("click", function () {
        parityState.data = cloneGrid(INITIAL_GRID);
        var p = computeParity(parityState.data);
        parityState.rowP = p.rowP;
        parityState.colP = p.colP;
        parityState.corner = p.corner;
        parityState.data[1][0] = parityState.data[1][0] ? 0 : 1;
        parityState.data[1][2] = parityState.data[1][2] ? 0 : 1;
        parityState.injected = { doubleRow: 1 };
        parityState.lastStatus = "is-warn";
        parityState.lastMsg = "Điểm mù kinh điển của Parity 1 chiều: 2 bit trên Hàng 2 vừa bị đảo cùng lúc nên tổng hàng 2 vẫn CHẴN (bị đánh lừa!), nhưng 2 cột 1 và 3 vẫn phát hiện được lỗi Lẻ! Đó là lý do mạng thực dùng thêm Checksum/CRC.";
        renderParityTab(panel);
      });

      panel.querySelector("#lab-p-reset").addEventListener("click", function () {
        parityState.data = cloneGrid(INITIAL_GRID);
        var p = computeParity(parityState.data);
        parityState.rowP = p.rowP;
        parityState.colP = p.colP;
        parityState.corner = p.corner;
        parityState.injected = null;
        parityState.lastStatus = "is-info";
        parityState.lastMsg = "Đã khôi phục lưới sạch 4×4. Bấm Gây nhiễu 1 bit để tiếp tục luyện tập.";
        renderParityTab(panel);
      });

      var dataCells = panel.querySelectorAll(".lab-cell--data");
      for (var i = 0; i < dataCells.length; i++) {
        dataCells[i].addEventListener("click", function () {
          var r = parseInt(this.getAttribute("data-r"), 10);
          var c = parseInt(this.getAttribute("data-c"), 10);
          parityState.data[r][c] = parityState.data[r][c] ? 0 : 1;
          var e2 = getParityErrors();
          var anyErr = e2.rowErr.some(Boolean) || e2.colErr.some(Boolean);
          if (!anyErr && parityState.injected) {
            parityState.fixedCount++;
            parityState.injected = null;
            parityState.lastStatus = "is-ok";
            parityState.lastMsg = "Chính xác! Bạn vừa tự định vị và sửa đúng bit nhiễu tại (Hàng " + (r + 1) + ", Cột " + (c + 1) + ") nhờ giao điểm chẵn lẻ 2 chiều mà không cần xem bản gốc!";
            notifyComplete(ctx, "ch3-parity", "parity");
          } else if (anyErr) {
            var badRows = [];
            var badCols = [];
            for (var k = 0; k < 4; k++) {
              if (e2.rowErr[k]) badRows.push("Hàng " + (k + 1));
              if (e2.colErr[k]) badCols.push("Cột " + (k + 1));
            }
            parityState.lastStatus = "is-warn";
            parityState.lastMsg = "Vẫn còn lỗi chẵn lẻ ở " + (badRows.length ? badRows.join(", ") : "không có hàng nào") + " và " + (badCols.length ? badCols.join(", ") : "không có cột nào") + ". Hãy đối chiếu lại giao điểm hàng Lẻ và cột Lẻ.";
          } else {
            parityState.lastStatus = "is-info";
            parityState.lastMsg = "Tất cả các hàng và cột đều đã trở lại trạng thái Chẵn hợp lệ.";
          }
          renderParityTab(panel);
        });
      }
    }

    function renderUrlTab(panel) {
      var solvedCount = Object.keys(urlState.solved).length;
      var activeSeg = urlSegments[urlState.selectedSeg];

      var segsHtml = urlSegments.map(function (seg, idx) {
        var isAct = idx === urlState.selectedSeg;
        var isDone = !!urlState.solved[seg.id];
        return (
          '<button type="button" class="lab-url-seg' + (isAct ? " is-active" : "") + (isDone ? " is-ok" : "") + '"' +
          ' data-seg-idx="' + idx + '">' + escHtml(seg.text) + "</button>" +
          (seg.sepAfter ? '<span class="lab-url-sep">' + escHtml(seg.sepAfter) + "</span>" : "")
        );
      }).join("");

      var roleButtons = urlSegments.map(function (seg) {
        var isUsed = !!urlState.solved[seg.id];
        return (
          '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm' + (isUsed ? " is-active" : "") + '"' +
          ' data-role-id="' + escHtml(seg.id) + '">' + escHtml(seg.name) + "</button>"
        );
      }).join("");

      panel.innerHTML =
        '<div class="lab-section">' +
          '<div class="lab-label">Đã giải phẫu: ' + solvedCount + ' / ' + urlSegments.length + ' thành phần — Bấm chọn từng mảnh URL:</div>' +
          '<div class="lab-url-bar" role="group" aria-label="URL tương tác">' + segsHtml + "</div>" +
          '<p class="lab-hint">Mảnh đang chọn: <strong class="lab-code">' + escHtml(activeSeg.text) + "</strong> — Hãy chọn đúng tên thành phần bên dưới:</p>" +
          '<div class="lab-controls">' + roleButtons + "</div>" +
          '<div class="lab-actions">' +
            '<button type="button" class="lab-btn lab-btn--secondary lab-btn--sm" id="lab-url-reset">Đặt lại</button>' +
          "</div>" +
        "</div>" +
        '<div class="lab-feedback ' + urlState.fbClass + '" aria-live="polite">' + escHtml(urlState.feedback) + "</div>";

      var sBtns = panel.querySelectorAll("[data-seg-idx]");
      for (var i = 0; i < sBtns.length; i++) {
        sBtns[i].addEventListener("click", function () {
          urlState.selectedSeg = parseInt(this.getAttribute("data-seg-idx"), 10);
          var s = urlSegments[urlState.selectedSeg];
          if (urlState.solved[s.id]) {
            urlState.fbClass = "is-ok";
            urlState.feedback = s.text + " là " + s.name + ": " + s.explain;
          } else {
            urlState.fbClass = "is-info";
            urlState.feedback = 'Hãy chọn đúng tên thành phần cho mảnh "' + s.text + '".';
          }
          renderUrlTab(panel);
        });
      }

      var rBtns = panel.querySelectorAll("[data-role-id]");
      for (var j = 0; j < rBtns.length; j++) {
        rBtns[j].addEventListener("click", function () {
          var picked = this.getAttribute("data-role-id");
          var target = urlSegments[urlState.selectedSeg];
          if (picked === target.id) {
            urlState.solved[target.id] = true;
            urlState.fbClass = "is-ok";
            urlState.feedback = "Chính xác! " + target.text + " là " + target.name + ". " + target.explain;
            // Advance to next unsolved segment
            for (var n = 0; n < urlSegments.length; n++) {
              if (!urlState.solved[urlSegments[n].id]) {
                urlState.selectedSeg = n;
                break;
              }
            }
            if (Object.keys(urlState.solved).length === urlSegments.length) {
              urlState.feedback = "Xuất sắc! Bạn đã giải phẫu chính xác cả 6/6 thành phần của URL (" + target.name + ": " + target.explain + ").";
              notifyComplete(ctx, "ch3-url", "url");
            }
          } else {
            urlState.fbClass = "is-warn";
            urlState.feedback = 'Chưa khớp! Mảnh "' + target.text + '" không phải thành phần đó. Gợi ý: chú ý dấu phân tách đứng ngay trước mảnh (://, :, /, ?, #).';
          }
          renderUrlTab(panel);
        });
      }

      panel.querySelector("#lab-url-reset").addEventListener("click", function () {
        urlState.selectedSeg = 0;
        urlState.solved = {};
        urlState.fbClass = "is-info";
        urlState.feedback = "Đã đặt lại. Bấm vào từng mảnh URL và chọn đúng tên thành phần.";
        renderUrlTab(panel);
      });
    }

    createLabShell(container, {
      chapterId: "ch3",
      mode: ctx.mode,
      eyebrow: copy.eyebrow,
      title: copy.title,
      subtitle: copy.subtitle,
      activeTabId: defaultTab,
      tabs: [
        { id: "parity", label: "Lưới Kiểm Lỗi Parity 2D" },
        { id: "url", label: "Giải phẫu URL tương tác" }
      ],
      onTabChange: function (tabId, panel) {
        if (tabId === "url") renderUrlTab(panel);
        else renderParityTab(panel);
      }
    });
  }

  /* ============================================================
     LAB 4 (CHƯƠNG 4): PHISHING INSPECTOR & SHA-256 / PASSWORD
     ============================================================ */

  function mountChapter4Lab(container, ctx) {
    var isOcean = ctx.mode === "ocean";
    var defaultTab = (ctx.lessonId === "ch4-03" || ctx.lessonId === "ch4-04") ? "crypto" : "phishing";

    var copy = isOcean ? {
      eyebrow: "Thực hành tương tác ngay • Chặng 4",
      title: "Phòng Thí Nghiệm Soi Giả Mạo & Hàm Băm SHA-256",
      subtitle: "Phân tích 4 tình huống liên kết/thư đáng ngờ tại trạm khảo sát, kiểm chứng hiệu ứng tuyết lở SHA-256 và đo độ mạnh mật khẩu.",
      quishContext: 'Email khẩn từ "trungtam-khao-sat@marine-verify-vn.xyz" đính kèm mã QR: "Quét ngay trong 15 phút và nhập mã OTP để giữ quyền truy cập nhật ký trạm".',
      hashA: "TramKhaoSat 2026",
      hashB: "TramKhaoSat 2027"
    } : {
      eyebrow: "Thực hành tương tác ngay • Chương 4",
      title: "Phòng Thí Nghiệm Soi Phishing & Hàm Băm SHA-256",
      subtitle: "Luyện phản xạ đọc tên miền gốc thật trên 4 tình huống thực tế, kiểm chứng hiệu ứng tuyết lở SHA-256 và so sánh Passphrase.",
      quishContext: 'Email khẩn từ "phong-daotao@uni-support-vn.xyz" đính kèm mã QR: "Quét mã ngay trong 15 phút và nhập mã OTP ngân hàng để nhận hoàn học phí".',
      hashA: "TinHocPortal 2026",
      hashB: "TinHocPortal 2027"
    };

    var phishingCases = [
      {
        id: "subdomain",
        title: "Tình huống 1: Giả mạo tên miền phụ (Subdomain Spoofing)",
        sender: "thongbao@xacminh-baomat.info",
        url: "https://vietcombank.com.vn.xacminh-baomat.info/dang-nhap",
        context: "Tin nhắn báo tài khoản sắp bị tạm khóa và yêu cầu bấm vào liên kết trên để xác thực ngay.",
        verdict: "phishing",
        correctReason: "a",
        reasons: [
          { id: "a", text: "Tên miền gốc thực sự là xacminh-baomat.info; phần vietcombank.com.vn chỉ là tên miền phụ đặt trước để đánh lừa." },
          { id: "b", text: "Liên kết này không có giao thức mã hóa HTTPS." },
          { id: "c", text: "Đường dẫn có chứa chữ /dang-nhap ở cuối." }
        ],
        explain: "Luôn đọc tên miền từ phải sang trái ngay trước dấu / đầu tiên: tên miền gốc là xacminh-baomat.info (không thuộc ngân hàng). Biểu tượng ổ khóa HTTPS chỉ chứng minh kết nối được mã hóa, KHÔNG chứng minh trang web là chính chủ!"
      },
      {
        id: "typosquat",
        title: "Tình huống 2: Giả mạo ký tự gần giống (Typosquatting)",
        sender: "security@micros0ft-support.com",
        url: "https://micros0ft-support.com/cap-nhat-tai-khoan",
        context: "Email thông báo hòm thư trường học đầy dung lượng, yêu cầu đăng nhập lại để tránh mất dữ liệu.",
        verdict: "phishing",
        correctReason: "a",
        reasons: [
          { id: "a", text: "Thay chữ 'o' thành số '0' trong micros0ft-support.com — kỹ thuật giả mạo ký tự gần giống." },
          { id: "b", text: "Tên miền dùng đuôi .com thay vì .vn." },
          { id: "c", text: "Địa chỉ quá ngắn nên không an toàn." }
        ],
        explain: "Kẻ tấn công đăng ký tên miền chỉ sai lệch 1 ký tự (số 0 thay cho chữ o) để người đọc lướt nhanh không nhận ra."
      },
      {
        id: "quishing",
        title: "Tình huống 3: Mã QR kết hợp ép thời gian & đòi OTP",
        sender: isOcean ? "trungtam-khao-sat@marine-verify-vn.xyz" : "phong-daotao@uni-support-vn.xyz",
        url: "Mã QR ẩn liên kết + yêu cầu nhập OTP trong 15 phút",
        context: copy.quishContext,
        verdict: "phishing",
        correctReason: "a",
        reasons: [
          { id: "a", text: "Kết hợp 3 dấu hiệu đỏ: ép thời gian gấp (15 phút), dùng mã QR che URL đích, đòi mã OTP qua miền lạ .xyz." },
          { id: "b", text: "Bất kỳ email nào có mã QR đều tự động chứa virus." },
          { id: "c", text: "Email có nhắc tới thông tin tài chính." }
        ],
        explain: "Quishing (QR Phishing) lợi dụng thói quen quét QR bằng điện thoại để lách bộ lọc email. Tổ chức uy tín không bao giờ yêu cầu cung cấp mã OTP qua email hay mã QR gấp gáp."
      },
      {
        id: "legit",
        title: "Tình huống 4: Cổng thông tin chính thức",
        sender: "daotao@portal.edu.vn",
        url: "https://portal.edu.vn/sinh-vien/lich-thi?hk=20261",
        context: "Thông báo công bố lịch thi học kỳ trên cổng thông tin chính thức, chỉ xem lịch và không đòi OTP hay mật khẩu ngoài hệ thống.",
        verdict: "safe",
        correctReason: "a",
        reasons: [
          { id: "a", text: "Tên miền gốc chính thống portal.edu.vn, kết nối HTTPS, đường dẫn nhất quán và không đòi thông tin nhạy cảm." },
          { id: "b", text: "An toàn chỉ vì đường dẫn có tham số ?hk=20261." },
          { id: "c", text: "An toàn chỉ vì có chữ https:// ở đầu." }
        ],
        explain: "Cả tên miền gốc (portal.edu.vn), người gửi và ngữ cảnh yêu cầu đều minh bạch, không tạo áp lực tâm lý hay đánh cắp OTP."
      }
    ];

    var phishState = {
      idx: 0,
      verdict: "",
      reason: "",
      checked: false,
      solved: {}
    };

    var cryptoState = {
      textA: copy.hashA,
      textB: copy.hashB,
      password: "NguyenAn2006"
    };

    function renderPhishingTab(panel) {
      var c = phishingCases[phishState.idx];
      var solvedCount = Object.keys(phishState.solved).length;

      var navBtns = phishingCases.map(function (item, idx) {
        var cls = "lab-btn lab-btn--sm";
        if (idx === phishState.idx) cls += " is-active";
        return (
          '<button type="button" class="' + cls + '" data-case-idx="' + idx + '">' +
            "Tình huống " + (idx + 1) + (phishState.solved[item.id] ? " (Đạt)" : "") +
          "</button>"
        );
      }).join("");

      var reasonHtml = c.reasons.map(function (r) {
        var sel = phishState.reason === r.id;
        return (
          '<button type="button" class="lab-choice' + (sel ? " is-selected" : "") + '" data-reason="' + r.id + '">' +
            escHtml(r.text) +
          "</button>"
        );
      }).join("");

      var fbClass = "is-info";
      var fbText = "Bước 1: Phán đoán An toàn hay Lừa đảo. Bước 2: Chọn dấu hiệu kỹ thuật cốt lõi. Bước 3: Bấm Kiểm tra.";

      if (phishState.checked) {
        if (!phishState.verdict || !phishState.reason) {
          fbClass = "is-warn";
          fbText = "Bạn hãy chọn đủ cả Phán đoán (An toàn / Lừa đảo) và Dấu hiệu kỹ thuật trước khi kiểm tra.";
        } else if (phishState.verdict === c.verdict && phishState.reason === c.correctReason) {
          phishState.solved[c.id] = true;
          fbClass = "is-ok";
          fbText = "Chính xác! " + c.explain;
          notifyComplete(ctx, "ch4-phishing-" + c.id, "phishing");
        } else if (phishState.verdict !== c.verdict) {
          fbClass = "is-error";
          fbText = "Phán đoán An toàn / Lừa đảo chưa đúng! Hãy kiểm tra kỹ tên miền gốc ngay trước dấu / đầu tiên và yêu cầu của thông điệp.";
        } else {
          fbClass = "is-warn";
          fbText = "Bạn đã nhận định đúng mức độ rủi ro, nhưng dấu hiệu kỹ thuật chọn chưa trúng bản chất. Hãy thử chọn lại lý do kỹ thuật chính xác hơn!";
        }
      }

      panel.innerHTML =
        '<div class="lab-controls">' + navBtns + "</div>" +
        '<div class="lab-case-card">' +
          '<div class="lab-label">' + escHtml(c.title) + " (" + solvedCount + "/" + phishingCases.length + " hoàn thành)</div>" +
          '<p class="lab-hint"><strong>Người gửi:</strong> <code class="lab-code">' + escHtml(c.sender) + "</code></p>" +
          '<p class="lab-hint"><strong>Liên kết / Đích:</strong> <code class="lab-code">' + escHtml(c.url) + "</code></p>" +
          '<p>' + escHtml(c.context) + "</p>" +
        "</div>" +
        '<div class="lab-section">' +
          '<div class="lab-label">1. Phán đoán của bạn:</div>' +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn' + (phishState.verdict === "safe" ? " is-active" : " lab-btn--ghost") + '" data-verdict="safe">An toàn</button>' +
            '<button type="button" class="lab-btn' + (phishState.verdict === "phishing" ? " is-active" : " lab-btn--ghost") + '" data-verdict="phishing">Lừa đảo</button>' +
          "</div>" +
          '<div class="lab-label">2. Chọn dấu hiệu kỹ thuật quyết định:</div>' +
          '<div class="lab-choice-list">' + reasonHtml + "</div>" +
          '<div class="lab-actions">' +
            '<button type="button" class="lab-btn lab-btn--primary" id="lab-phish-check">Kiểm tra</button>' +
            '<button type="button" class="lab-btn lab-btn--secondary" id="lab-phish-next">Thử tình huống khác</button>' +
          "</div>" +
        "</div>" +
        '<div class="lab-feedback ' + fbClass + '" aria-live="polite">' + escHtml(fbText) + "</div>";

      var cBtns = panel.querySelectorAll("[data-case-idx]");
      for (var i = 0; i < cBtns.length; i++) {
        cBtns[i].addEventListener("click", function () {
          phishState.idx = parseInt(this.getAttribute("data-case-idx"), 10);
          phishState.verdict = "";
          phishState.reason = "";
          phishState.checked = false;
          renderPhishingTab(panel);
        });
      }
      var vBtns = panel.querySelectorAll("[data-verdict]");
      for (var v = 0; v < vBtns.length; v++) {
        vBtns[v].addEventListener("click", function () {
          phishState.verdict = this.getAttribute("data-verdict");
          phishState.checked = false;
          renderPhishingTab(panel);
        });
      }
      var rBtns = panel.querySelectorAll("[data-reason]");
      for (var r = 0; r < rBtns.length; r++) {
        rBtns[r].addEventListener("click", function () {
          phishState.reason = this.getAttribute("data-reason");
          phishState.checked = false;
          renderPhishingTab(panel);
        });
      }
      panel.querySelector("#lab-phish-check").addEventListener("click", function () {
        phishState.checked = true;
        renderPhishingTab(panel);
      });
      panel.querySelector("#lab-phish-next").addEventListener("click", function () {
        phishState.idx = (phishState.idx + 1) % phishingCases.length;
        phishState.verdict = "";
        phishState.reason = "";
        phishState.checked = false;
        renderPhishingTab(panel);
      });
    }

    function evaluatePassword(pw) {
      var len = pw.length;
      if (!len) {
        return { score: 0, pct: 0, level: "Chưa nhập", cls: "is-weak", bits: 0, advice: "Hãy thử nhập một mật khẩu hoặc chọn mẫu bên trên để so sánh." };
      }
      var pool = 0;
      if (/[a-z]/.test(pw)) pool += 26;
      if (/[A-Z]/.test(pw)) pool += 26;
      if (/[0-9]/.test(pw)) pool += 10;
      if (/[^a-zA-Z0-9]/.test(pw)) pool += 32;
      if (pool === 0) pool = 26;

      var bits = len * (Math.log(pool) / Math.LN2);
      var commonWeak = /^(123456|password|qwerty|111111|admin|p@ssw0rd!?|abc123)$/i.test(pw);
      if (commonWeak) bits = Math.min(bits, 18);

      var pct = Math.min(100, Math.round((bits / 96) * 100));
      if (bits < 32) {
        return { score: 1, pct: Math.max(12, pct), level: "Rất yếu", cls: "is-weak", bits: bits, advice: "Có thể bị dò ra trong vài giây. Tránh mật khẩu phổ biến hoặc quá ngắn." };
      }
      if (bits < 50) {
        return { score: 2, pct: pct, level: "Trung bình thấp", cls: "is-weak", bits: bits, advice: "Tên + năm sinh hoặc dưới 12 ký tự vẫn dễ bị tấn công từ điển. Hãy tăng độ dài!" };
      }
      if (bits < 72) {
        return { score: 3, pct: pct, level: "Khá", cls: "is-mid", bits: bits, advice: "Tạm ổn, nhưng ghép 3-4 từ ngẫu nhiên (Passphrase >= 16 ký tự) sẽ mạnh hơn rất nhiều." };
      }
      return { score: 4, pct: pct, level: "Rất mạnh (Passphrase chuẩn)", cls: "is-strong", bits: bits, advice: "Tuyệt vời! Độ dài lớn giúp tăng không gian tìm kiếm theo hàm mũ — vừa khó bẻ khóa vừa dễ nhớ hơn chuỗi ký tự rối ngắn." };
    }

    function renderDigestWithDiff(hexA, hexB) {
      var out = "";
      for (var i = 0; i < hexB.length; i++) {
        var ch = hexB.charAt(i);
        if (hexA.charAt(i) !== ch) {
          out += '<span class="lab-hash-diff">' + ch + "</span>";
        } else {
          out += ch;
        }
      }
      return out;
    }

    function renderCryptoTab(panel) {
      panel.innerHTML =
        '<div class="lab-section">' +
          '<div class="lab-label">Phần 1: Hiệu ứng Tuyết lở SHA-256 (chỉ đổi 1 ký tự, ~50% bit đầu ra đảo lộn)</div>' +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-hp="char">Khác 1 ký tự cuối</button>' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-hp="case">Đổi 1 chữ hoa/thường</button>' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-hp="space">Thêm 1 dấu cách</button>' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-hp="same">Giống hệt nhau (0%)</button>' +
          "</div>" +
          '<div class="lab-hash-grid">' +
            '<div class="lab-hash-box">' +
              '<label class="lab-label" for="lab-sha-a">Chuỗi gốc A:</label>' +
              '<input id="lab-sha-a" type="text" class="lab-input" value="' + escHtml(cryptoState.textA) + '" spellcheck="false">' +
              '<div class="lab-hash-digest" id="lab-sha-out-a"></div>' +
            "</div>" +
            '<div class="lab-hash-box">' +
              '<label class="lab-label" for="lab-sha-b">Chuỗi so sánh B:</label>' +
              '<input id="lab-sha-b" type="text" class="lab-input" value="' + escHtml(cryptoState.textB) + '" spellcheck="false">' +
              '<div class="lab-hash-digest" id="lab-sha-out-b"></div>' +
            "</div>" +
          "</div>" +
          '<div class="lab-feedback is-info" id="lab-sha-stat" aria-live="polite"></div>' +
        "</div>" +
        '<div class="lab-section">' +
          '<div class="lab-label">Phần 2: Đo độ mạnh Mật khẩu vs Passphrase (chỉ mô phỏng cục bộ, không nhập mật khẩu thật)</div>' +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-pw="123456">123456</button>' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-pw="P@ssw0rd!">P@ssw0rd!</button>' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-pw="NguyenAn2006">NguyenAn2006</button>' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-pw="ConMeo-UongTra-ThuBay-84!">Passphrase 4 từ</button>' +
          "</div>" +
          '<input id="lab-pw-input" type="text" class="lab-input" value="' + escHtml(cryptoState.password) + '" autocomplete="off" spellcheck="false">' +
          '<div class="lab-bar-track"><div class="lab-bar-fill" id="lab-pw-bar"></div></div>' +
          '<div class="lab-feedback is-info" id="lab-pw-fb" aria-live="polite"></div>' +
        "</div>";

      var inA = panel.querySelector("#lab-sha-a");
      var inB = panel.querySelector("#lab-sha-b");
      var outA = panel.querySelector("#lab-sha-out-a");
      var outB = panel.querySelector("#lab-sha-out-b");
      var statEl = panel.querySelector("#lab-sha-stat");
      var pwIn = panel.querySelector("#lab-pw-input");
      var pwBar = panel.querySelector("#lab-pw-bar");
      var pwFb = panel.querySelector("#lab-pw-fb");

      function updateHashes() {
        var a = cryptoState.textA;
        var b = cryptoState.textB;
        // Immediate sync render for zero flicker, confirmed by Web Crypto async
        function paint(hA, hB) {
          var diffBits = countDifferentBits(hA, hB);
          var pct = (diffBits / 256) * 100;
          outA.textContent = hA;
          outB.innerHTML = renderDigestWithDiff(hA, hB);
          statEl.className = "lab-feedback " + (diffBits === 0 ? "is-ok" : "is-info");
          statEl.textContent = diffBits === 0
            ? "Hai chuỗi giống hệt nhau: 0 / 256 bit khác biệt (0.0%). Chỉ cần dữ liệu nguyên vẹn, mã SHA-256 luôn khớp tuyệt đối."
            : "Hiệu ứng Tuyết lở: " + diffBits + " / 256 bit thay đổi (" + formatDec(pct, 1) + "%). Không thể đoán ngược văn bản gốc từ mã băm!";
        }
        paint(sha256HexSync(a), sha256HexSync(b));
        sha256HexAsync(a, function (hA) {
          sha256HexAsync(b, function (hB) {
            if (cryptoState.textA === a && cryptoState.textB === b) paint(hA, hB);
          });
        });
      }

      function updatePw() {
        var res = evaluatePassword(cryptoState.password);
        pwBar.style.width = res.pct + "%";
        pwBar.className = "lab-bar-fill " + res.cls;
        pwFb.className = "lab-feedback " + (res.score >= 4 ? "is-ok" : (res.score >= 3 ? "is-info" : "is-warn"));
        pwFb.textContent = "Đánh giá: " + res.level + " (~" + Math.round(res.bits) + " bit entropy, dài " + cryptoState.password.length + " ký tự). " + res.advice;
        if (res.score >= 4) {
          notifyComplete(ctx, "ch4-crypto", "crypto");
        }
      }

      inA.addEventListener("input", function () {
        cryptoState.textA = this.value;
        updateHashes();
      });
      inB.addEventListener("input", function () {
        cryptoState.textB = this.value;
        updateHashes();
      });
      pwIn.addEventListener("input", function () {
        cryptoState.password = this.value;
        updatePw();
      });

      var hpBtns = panel.querySelectorAll("[data-hp]");
      for (var i = 0; i < hpBtns.length; i++) {
        hpBtns[i].addEventListener("click", function () {
          var kind = this.getAttribute("data-hp");
          cryptoState.textA = copy.hashA;
          if (kind === "char") cryptoState.textB = copy.hashB;
          else if (kind === "case") cryptoState.textB = copy.hashA.charAt(0).toLowerCase() + copy.hashA.slice(1);
          else if (kind === "space") cryptoState.textB = copy.hashA + " ";
          else cryptoState.textB = copy.hashA;
          inA.value = cryptoState.textA;
          inB.value = cryptoState.textB;
          updateHashes();
          notifyComplete(ctx, "ch4-sha256", "crypto");
        });
      }

      var pwBtns = panel.querySelectorAll("[data-pw]");
      for (var j = 0; j < pwBtns.length; j++) {
        pwBtns[j].addEventListener("click", function () {
          cryptoState.password = this.getAttribute("data-pw");
          pwIn.value = cryptoState.password;
          updatePw();
        });
      }

      updateHashes();
      updatePw();
    }

    createLabShell(container, {
      chapterId: "ch4",
      mode: ctx.mode,
      eyebrow: copy.eyebrow,
      title: copy.title,
      subtitle: copy.subtitle,
      activeTabId: defaultTab,
      tabs: [
        { id: "phishing", label: "Soi URL & Email Lừa Đảo" },
        { id: "crypto", label: "Hàm Băm SHA-256 & Mật khẩu" }
      ],
      onTabChange: function (tabId, panel) {
        if (tabId === "crypto") renderCryptoTab(panel);
        else renderPhishingTab(panel);
      }
    });
  }

  /* ============================================================
     LAB 5 (CHƯƠNG 5): BINARY SEARCH VISUALIZER & PARSONS BLOCKS
     ============================================================ */

  function mountChapter5Lab(container, ctx) {
    var isOcean = ctx.mode === "ocean";
    var defaultTab = (ctx.lessonId === "ch5-04" || ctx.lessonId === "ch5-06") ? "parsons" : "binary-search";

    var copy = isOcean ? {
      eyebrow: "Thực hành tương tác ngay • Chặng 5",
      title: "Mô Phỏng Quét Chia Đôi Độ Sâu & Lắp Ghép Thuật Toán",
      subtitle: "Theo dõi con trỏ left, mid, right thu hẹp vùng độ sâu rạn ngầm sau mỗi bước chia đôi, rồi tự lắp ghép thuật toán tìm kiếm chuẩn.",
      sortedArr: [80, 120, 165, 210, 260, 315, 390, 460, 510, 575, 630, 690, 742, 810, 895],
      unsortedArr: [460, 120, 630, 895, 260, 80, 510, 315, 742, 165, 810, 210, 575, 390, 690],
      defaultTarget: 630,
      notFoundTarget: 600,
      unit: "m",
      itemNoun: "tọa độ độ sâu",
      fnHeader: "def tim_kiem_do_sau(depths, target):",
      arrVar: "depths"
    } : {
      eyebrow: "Thực hành tương tác ngay • Chương 5",
      title: "Trực Quan Tìm Kiếm Nhị Phân & Ghép Khối Thuật Toán",
      subtitle: "Quan sát con trỏ left, mid, right loại bỏ nửa danh sách mỗi bước (tối đa 4 bước cho 15 phần tử), sau đó tự lắp ghép khối lệnh thuật toán.",
      sortedArr: [104, 118, 132, 145, 160, 178, 195, 210, 228, 245, 260, 279, 294, 312, 330],
      unsortedArr: [210, 118, 279, 330, 160, 104, 228, 178, 294, 132, 312, 145, 245, 195, 260],
      defaultTarget: 279,
      notFoundTarget: 250,
      unit: "",
      itemNoun: "mã sách",
      fnHeader: "def tim_kiem_nhi_phan(arr, target):",
      arrVar: "arr"
    };

    var bsState = {
      unsorted: false,
      target: copy.defaultTarget,
      left: 0,
      right: 14,
      mid: null,
      steps: 0,
      status: "ready", // "ready" | "running" | "found" | "not_found"
      logs: []
    };

    function currentArr() {
      return bsState.unsorted ? copy.unsortedArr : copy.sortedArr;
    }

    function linearStepsFor(arr, target) {
      for (var i = 0; i < arr.length; i++) {
        if (arr[i] === target) return i + 1;
      }
      return arr.length;
    }

    function resetBs(keepMode) {
      if (!keepMode) bsState.unsorted = false;
      bsState.left = 0;
      bsState.right = 14;
      bsState.mid = null;
      bsState.steps = 0;
      bsState.status = "ready";
      bsState.logs = [];
    }

    function stepBs() {
      if (bsState.status === "found" || bsState.status === "not_found") return;
      var arr = currentArr();
      if (bsState.left > bsState.right) {
        bsState.status = "not_found";
        return;
      }
      var mid = Math.floor((bsState.left + bsState.right) / 2);
      var val = arr[mid];
      bsState.mid = mid;
      bsState.steps++;

      if (val === bsState.target) {
        bsState.status = "found";
        bsState.logs.push("Bước " + bsState.steps + ": left=" + bsState.left + ", right=" + bsState.right + " -> mid=" + mid + ", giá trị " + val + copy.unit + " == " + bsState.target + copy.unit + " (Tìm thấy!).");
        notifyComplete(ctx, "ch5-binary-search", "binary-search");
      } else if (val < bsState.target) {
        bsState.logs.push("Bước " + bsState.steps + ": left=" + bsState.left + ", right=" + bsState.right + " -> mid=" + mid + ", giá trị " + val + copy.unit + " < " + bsState.target + copy.unit + " => bỏ nửa trái, đặt left = " + (mid + 1) + ".");
        bsState.left = mid + 1;
        bsState.status = bsState.left > bsState.right ? "not_found" : "running";
      } else {
        bsState.logs.push("Bước " + bsState.steps + ": left=" + bsState.left + ", right=" + bsState.right + " -> mid=" + mid + ", giá trị " + val + copy.unit + " > " + bsState.target + copy.unit + " => bỏ nửa phải, đặt right = " + (mid - 1) + ".");
        bsState.right = mid - 1;
        bsState.status = bsState.left > bsState.right ? "not_found" : "running";
      }

      if (bsState.status === "not_found") {
        bsState.logs.push("Dừng vòng lặp vì left (" + bsState.left + ") > right (" + bsState.right + "). Trả về -1.");
        notifyComplete(ctx, "ch5-binary-search-done", "binary-search");
      }
    }

    function renderBsTab(panel) {
      var arr = currentArr();
      var linSteps = linearStepsFor(arr, bsState.target);
      var realIdx = arr.indexOf(bsState.target);
      var targetOptions = [
        copy.sortedArr[0],
        copy.sortedArr[5],
        copy.sortedArr[7],
        copy.defaultTarget,
        copy.sortedArr[14],
        copy.notFoundTarget
      ];

      var optsHtml = targetOptions.map(function (t) {
        var note = t === copy.notFoundTarget ? " (không có trong mảng)" : "";
        return '<option value="' + t + '"' + (t === bsState.target ? " selected" : "") + ">" + t + copy.unit + note + "</option>";
      }).join("");

      var cellsHtml = arr.map(function (val, idx) {
        var cls = "lab-arr-cell";
        var ptrs = [];
        var isElim = false;
        if (bsState.status === "found") {
          if (idx === bsState.mid) cls += " is-found";
          else isElim = true;
        } else if (bsState.status === "not_found") {
          isElim = true;
          if (bsState.unsorted && idx === realIdx) {
            cls += " is-missed";
            isElim = false;
            ptrs.push("Bị bỏ sót");
          }
        } else {
          if (idx < bsState.left || idx > bsState.right) isElim = true;
          if (idx === bsState.left) { cls += " is-left"; ptrs.push("L"); }
          if (idx === bsState.right) { cls += " is-right"; ptrs.push("R"); }
          if (idx === bsState.mid) { cls += " is-mid"; ptrs.push("mid"); }
        }
        if (isElim) cls += " is-eliminated";
        return (
          '<div class="' + cls + '" data-idx="' + idx + '">' +
            '<span class="lab-arr-idx">' + idx + "</span>" +
            '<strong class="lab-arr-val">' + val + copy.unit + "</strong>" +
            '<span class="lab-arr-ptr">' + (ptrs.length ? ptrs.join("/") : "&nbsp;") + "</span>" +
          "</div>"
        );
      }).join("");

      var fbClass = "is-info";
      var fbText = "Chọn mục tiêu cần tìm rồi bấm So sánh phần tử giữa (mid) từng bước để xem không gian tìm kiếm thu hẹp một nửa sau mỗi phép so sánh.";
      if (bsState.status === "found") {
        fbClass = "is-ok";
        fbText = "Tìm thấy " + bsState.target + copy.unit + " tại chỉ số " + bsState.mid + " chỉ sau " + bsState.steps + " bước (Tìm kiếm tuần tự phải duyệt " + linSteps + " bước)!";
      } else if (bsState.status === "not_found") {
        if (bsState.unsorted && realIdx !== -1) {
          fbClass = "is-error";
          fbText = "Chứng kiến sai lầm do mảng chưa sắp xếp! Thuật toán kết luận KHÔNG TÌM THẤY dù " + bsState.target + copy.unit + " nằm ngay tại chỉ số " + realIdx + " (ô đánh dấu đỏ). Tiền điều kiện bắt buộc của Tìm kiếm nhị phân là mảng đã sắp xếp!";
        } else {
          fbClass = "is-warn";
          fbText = "Không tìm thấy " + bsState.target + copy.unit + " trong danh sách sau " + bsState.steps + " bước (left=" + bsState.left + " > right=" + bsState.right + "). Tìm kiếm tuần tự phải duyệt đủ 15 bước mới kết luận được!";
        }
      } else if (bsState.steps > 0) {
        fbClass = "is-info";
        fbText = bsState.logs[bsState.logs.length - 1];
      }

      var logHtml = bsState.logs.length
        ? '<ol class="lab-log">' + bsState.logs.map(function (l) { return "<li>" + escHtml(l) + "</li>"; }).join("") + "</ol>"
        : "";

      panel.innerHTML =
        '<div class="lab-controls">' +
          '<label class="lab-label" for="lab-bs-target">Mục tiêu (' + escHtml(copy.itemNoun) + '):</label>' +
          '<select id="lab-bs-target" class="lab-select">' + optsHtml + "</select>" +
          '<button type="button" class="lab-btn lab-btn--primary" id="lab-bs-step"' + (bsState.status === "found" || bsState.status === "not_found" ? " disabled" : "") + ">So sánh phần tử giữa (mid)</button>" +
          '<button type="button" class="lab-btn lab-btn--secondary" id="lab-bs-reset">Đặt lại</button>' +
          '<button type="button" class="lab-btn' + (bsState.unsorted ? " is-active" : " lab-btn--ghost") + '" id="lab-bs-unsorted">' +
            (bsState.unsorted ? "Đang bật: Mảng chưa sắp xếp" : "Thử mảng chưa sắp xếp") +
          "</button>" +
        "</div>" +
        '<div class="lab-stats-row">' +
          '<div class="lab-stat"><span>Tìm kiếm nhị phân</span><strong>' + bsState.steps + " bước (tối đa 4)</strong></div>" +
          '<div class="lab-stat"><span>Tìm kiếm tuần tự</span><strong>' + linSteps + " bước (tối đa 15)</strong></div>" +
          '<div class="lab-stat"><span>Khoảng [left..right]</span><strong>' + (bsState.left <= bsState.right ? "[" + bsState.left + " .. " + bsState.right + "]" : "Rỗng") + "</strong></div>" +
        "</div>" +
        '<div class="lab-arr-strip" role="group" aria-label="Mảng 15 phần tử tìm kiếm nhị phân">' + cellsHtml + "</div>" +
        '<div class="lab-feedback ' + fbClass + '" aria-live="polite">' + escHtml(fbText) + "</div>" +
        logHtml;

      panel.querySelector("#lab-bs-target").addEventListener("change", function () {
        bsState.target = parseInt(this.value, 10);
        resetBs(true);
        renderBsTab(panel);
      });
      panel.querySelector("#lab-bs-step").addEventListener("click", function () {
        stepBs();
        renderBsTab(panel);
      });
      panel.querySelector("#lab-bs-reset").addEventListener("click", function () {
        resetBs(true);
        renderBsTab(panel);
      });
      panel.querySelector("#lab-bs-unsorted").addEventListener("click", function () {
        bsState.unsorted = !bsState.unsorted;
        if (bsState.unsorted) {
          bsState.target = copy.defaultTarget; // guaranteed at index 2 in unsortedArr, missed by BS!
        }
        resetBs(true);
        renderBsTab(panel);
      });
    }

    /* --- Tab 2: Parsons Algorithm Blocks --- */
    var v = copy.arrVar;
    var allBlocks = {
      b1: { id: "b1", code: "while left <= right:", distractor: false },
      b2: { id: "b2", code: "    mid = (left + right) // 2", distractor: false },
      b3: { id: "b3", code: "    if " + v + "[mid] == target: return mid", distractor: false },
      b4: { id: "b4", code: "    elif " + v + "[mid] < target: left = mid + 1", distractor: false },
      b5: { id: "b5", code: "    else: right = mid - 1", distractor: false },
      d1: { id: "d1", code: "while left < right:", distractor: true }
    };
    var SOLUTION_IDS = ["b1", "b2", "b3", "b4", "b5"];
    var INITIAL_ORDER = ["b3", "d1", "b2", "b5", "b1", "b4"];

    var parsonsState = {
      activeIds: INITIAL_ORDER.slice(),
      trashIds: [],
      checked: false,
      itemStates: {},
      fbClass: "is-info",
      fbText: "Sắp xếp 5 khối lệnh theo đúng thứ tự thực thi của Tìm kiếm nhị phân và dùng nút Loại bỏ để bỏ 1 khối nhiễu có lỗi biên."
    };

    function checkParsons() {
      parsonsState.checked = true;
      parsonsState.itemStates = {};
      var act = parsonsState.activeIds;

      if (act.indexOf("d1") !== -1) {
        parsonsState.itemStates.d1 = "is-error";
        parsonsState.fbClass = "is-error";
        parsonsState.fbText = "Cẩn thận khối nhiễu while left < right:! Khi khoảng tìm kiếm thu hẹp còn đúng 1 phần tử (left == right), điều kiện < sẽ thoát vòng lặp sớm và bỏ sót đáp án. Hãy bấm Loại bỏ khối đó!";
        return;
      }
      if (act.length < SOLUTION_IDS.length) {
        parsonsState.fbClass = "is-warn";
        parsonsState.fbText = "Thuật toán đang thiếu khối lệnh cần thiết (hiện có " + act.length + "/5 khối). Hãy kiểm tra mục Khối đã loại bỏ bên dưới và bấm Khôi phục.";
        return;
      }

      var firstBad = -1;
      for (var i = 0; i < SOLUTION_IDS.length; i++) {
        if (act[i] === SOLUTION_IDS[i]) {
          parsonsState.itemStates[act[i]] = "is-ok";
        } else {
          parsonsState.itemStates[act[i]] = "is-warn";
          if (firstBad === -1) firstBad = i;
        }
      }

      if (firstBad === -1) {
        parsonsState.fbClass = "is-ok";
        parsonsState.fbText = "Hoàn hảo! Bạn đã loại bỏ đúng khối lỗi biên và lắp ghép chính xác 5/5 bước của thuật toán Tìm kiếm nhị phân O(log n)!";
        notifyComplete(ctx, "ch5-parsons", "parsons");
        return;
      }

      var hints = [
        "Gợi ý bước 1: Khối mở đầu vòng lặp phải đặt trên cùng (while left <= right:) để bao bọc các bước tính mid và so sánh.",
        "Gợi ý bước 2: Ngay đầu mỗi vòng lặp, chương trình cần tính chỉ số giữa mid = (left + right) // 2 trước khi đọc phần tử.",
        "Gợi ý bước 3: Sau khi có mid, cần kiểm tra nhánh if đầu tiên xem phần tử giữa có bằng target hay không.",
        "Gợi ý bước 4: Nhánh elif phải đứng ngay sau if và trước else.",
        "Gợi ý bước 5: Nhánh else xử lý trường hợp cuối cùng phải nằm sau if và elif."
      ];
      parsonsState.fbClass = "is-warn";
      parsonsState.fbText = "Chưa khớp ở vị trí số " + (firstBad + 1) + " (không trừ điểm). " + hints[firstBad];
    }

    function renderParsonsTab(panel) {
      var listHtml = parsonsState.activeIds.map(function (id, idx) {
        var b = allBlocks[id];
        var st = parsonsState.itemStates[id] || "";
        return (
          '<div class="lab-parsons-item ' + st + '" data-block-id="' + id + '">' +
            '<span class="lab-parsons-num">' + (idx + 1) + "</span>" +
            '<code class="lab-parsons-code">' + escHtml(b.code) + "</code>" +
            '<div class="lab-parsons-btns">' +
              '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-act="up" data-idx="' + idx + '"' + (idx === 0 ? " disabled" : "") + ">Lên</button>" +
              '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-act="down" data-idx="' + idx + '"' + (idx === parsonsState.activeIds.length - 1 ? " disabled" : "") + ">Xuống</button>" +
              '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-act="remove" data-idx="' + idx + '">Loại bỏ</button>' +
            "</div>" +
          "</div>"
        );
      }).join("");

      var trashHtml = parsonsState.trashIds.length
        ? '<div class="lab-parsons-trash">' +
            '<div class="lab-label">Khối đã loại bỏ:</div>' +
            parsonsState.trashIds.map(function (id, idx) {
              return (
                '<div class="lab-parsons-item is-removed">' +
                  '<code class="lab-parsons-code">' + escHtml(allBlocks[id].code) + "</code>" +
                  '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-restore="' + idx + '">Khôi phục</button>' +
                "</div>"
              );
            }).join("") +
          "</div>"
        : "";

      panel.innerHTML =
        '<div class="lab-parsons-wrap">' +
          '<pre class="lab-parsons-fixed">' + escHtml(copy.fnHeader + "\n    left = 0\n    right = len(" + copy.arrVar + ") - 1") + "</pre>" +
          '<div class="lab-parsons-list" aria-label="Danh sách khối lệnh thuật toán">' + listHtml + "</div>" +
          '<pre class="lab-parsons-fixed">    return -1</pre>' +
          trashHtml +
        "</div>" +
        '<div class="lab-actions">' +
          '<button type="button" class="lab-btn lab-btn--primary" id="lab-parsons-check">Kiểm tra thuật toán</button>' +
          '<button type="button" class="lab-btn lab-btn--secondary" id="lab-parsons-reset">Đặt lại</button>' +
        "</div>" +
        '<div class="lab-feedback ' + parsonsState.fbClass + '" aria-live="polite">' + escHtml(parsonsState.fbText) + "</div>";

      var actBtns = panel.querySelectorAll("[data-act]");
      for (var i = 0; i < actBtns.length; i++) {
        actBtns[i].addEventListener("click", function () {
          var action = this.getAttribute("data-act");
          var idx = parseInt(this.getAttribute("data-idx"), 10);
          var arr = parsonsState.activeIds;
          if (action === "up" && idx > 0) {
            var tmp = arr[idx - 1]; arr[idx - 1] = arr[idx]; arr[idx] = tmp;
          } else if (action === "down" && idx < arr.length - 1) {
            var tmp2 = arr[idx + 1]; arr[idx + 1] = arr[idx]; arr[idx] = tmp2;
          } else if (action === "remove") {
            var removed = arr.splice(idx, 1)[0];
            parsonsState.trashIds.push(removed);
          }
          parsonsState.checked = false;
          parsonsState.itemStates = {};
          renderParsonsTab(panel);
        });
      }

      var restBtns = panel.querySelectorAll("[data-restore]");
      for (var j = 0; j < restBtns.length; j++) {
        restBtns[j].addEventListener("click", function () {
          var idx = parseInt(this.getAttribute("data-restore"), 10);
          var id = parsonsState.trashIds.splice(idx, 1)[0];
          parsonsState.activeIds.push(id);
          parsonsState.checked = false;
          parsonsState.itemStates = {};
          renderParsonsTab(panel);
        });
      }

      panel.querySelector("#lab-parsons-check").addEventListener("click", function () {
        checkParsons();
        renderParsonsTab(panel);
      });

      panel.querySelector("#lab-parsons-reset").addEventListener("click", function () {
        parsonsState.activeIds = INITIAL_ORDER.slice();
        parsonsState.trashIds = [];
        parsonsState.checked = false;
        parsonsState.itemStates = {};
        parsonsState.fbClass = "is-info";
        parsonsState.fbText = "Đã đặt lại thứ tự khối lệnh. Hãy sắp xếp 5 khối đúng và loại bỏ khối nhiễu.";
        renderParsonsTab(panel);
      });
    }

    createLabShell(container, {
      chapterId: "ch5",
      mode: ctx.mode,
      eyebrow: copy.eyebrow,
      title: copy.title,
      subtitle: copy.subtitle,
      activeTabId: defaultTab,
      tabs: [
        { id: "binary-search", label: "Tìm Kiếm Nhị Phân Từng Bước" },
        { id: "parsons", label: "Ghép Khối Thuật Toán" }
      ],
      onTabChange: function (tabId, panel) {
        if (tabId === "parsons") renderParsonsTab(panel);
        else renderBsTab(panel);
      }
    });
  }

  /* ============================================================
     PUBLIC API: window.THPLabs
     ============================================================ */

  var MOUNTERS = {
    ch1: mountChapter1Lab,
    ch2: mountChapter2Lab,
    ch3: mountChapter3Lab,
    ch4: mountChapter4Lab,
    ch5: mountChapter5Lab
  };

  function hasLabForLesson(lessonId, chapterId) {
    var ch = resolveChapterId(lessonId, chapterId);
    return Boolean(ch && MOUNTERS[ch]);
  }

  function mount(containerEl, options) {
    var el = resolveContainer(containerEl);
    if (!el) return null;
    var opts = options || {};
    var chapterId = resolveChapterId(opts.lessonId, opts.chapterId);
    var mounter = MOUNTERS[chapterId];
    if (!mounter) {
      el.innerHTML = "";
      return null;
    }
    var ctx = {
      lessonId: String(opts.lessonId || ""),
      chapterId: chapterId,
      mode: resolveMode(opts.mode),
      onComplete: typeof opts.onComplete === "function" ? opts.onComplete : null
    };
    mounter(el, ctx);
    return {
      chapterId: chapterId,
      lessonId: ctx.lessonId,
      mode: ctx.mode,
      unmount: function () {
        el.innerHTML = "";
      }
    };
  }

  global.THPLabs = {
    hasLabForLesson: hasLabForLesson,
    mount: mount,
    sha256HexSync: sha256HexSync
  };
})(typeof window !== "undefined" ? window : globalThis);
