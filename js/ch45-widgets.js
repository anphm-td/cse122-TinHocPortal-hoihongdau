/* ============================================================
   TinHocPortal — ch45-widgets.js (THPCh45Widgets)
   Bộ widget trực quan hóa & tương tác trực tiếp cho:
   - Chương 4: An toàn & Bảo mật (ch4-01 -> ch4-06)
   - Chương 5: Tư duy thuật toán (ch5-01 -> ch5-06)
   ============================================================ */
(function (global) {
  "use strict";

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function toast(title, desc, type) {
    if (global.THPStore && typeof global.THPStore.toast === "function") {
      global.THPStore.toast(title, desc, type);
    }
  }

  function findHeading(container, regex) {
    var h3s = Array.prototype.slice.call(container.querySelectorAll("h3"));
    return h3s.find(function (h) { return regex.test((h.textContent || "").trim()); }) || null;
  }

  function insertBeforeHeading(heading, el) {
    if (!heading || !el) return;
    var anchor = heading.previousElementSibling && heading.previousElementSibling.tagName === "HR"
      ? heading.previousElementSibling
      : heading;
    anchor.insertAdjacentElement("beforebegin", el);
  }

  function createSortWidget(cfg) {
    var order = cfg.initialOrder.slice();
    var checked = false;
    var dragIdx = null;
    var box = document.createElement("section");
    box.className = "l1-widget";
    box.setAttribute("aria-label", cfg.title);

    box.innerHTML =
      '<div class="l1-widget__head">' +
        '<div>' +
          '<p class="l1-widget__eyebrow">' + esc(cfg.eyebrow) + '</p>' +
          '<h4 class="l1-widget__title">' + esc(cfg.title) + '</h4>' +
          '<p class="l1-widget__sub">' + esc(cfg.sub || "Kéo thả các thẻ (hoặc bấm ↑ / ↓) vào đúng thứ tự rồi bấm Kiểm tra.") + '</p>' +
        '</div>' +
        '<div class="l1-widget__head-right">' +
          '<span class="badge badge--info" data-s-badge>Chưa kiểm tra</span>' +
          '<button type="button" class="btn btn--primary btn--sm" data-s-check>Kiểm tra thứ tự</button>' +
          '<button type="button" class="btn btn--secondary btn--sm" data-s-reset>Trộn lại</button>' +
        '</div>' +
      '</div>' +
      '<div class="l1-sort-list" data-s-list></div>' +
      '<p class="l1-dd-hint" data-s-msg role="status" hidden></p>';

    function render() {
      var listEl = box.querySelector("[data-s-list]");
      listEl.innerHTML = order.map(function (id, idx) {
        var step = cfg.steps.find(function (s) { return s.id === id; });
        var cls = checked ? (id === idx + 1 ? " is-right" : " is-wrong") : "";
        return (
          '<div class="l1-sort-item' + cls + '" draggable="true" data-sort-idx="' + idx + '">' +
            '<span class="l1-sort-num">' + (idx + 1) + '</span>' +
            '<span class="l1-sort-text">' + esc(step ? step.text : "") + '</span>' +
            '<span class="l1-sort-arrows">' +
              '<button type="button" class="l1-sort-arrow" data-up="' + idx + '"' + (idx === 0 ? " disabled" : "") + ' aria-label="Đưa lên">↑</button>' +
              '<button type="button" class="l1-sort-arrow" data-dn="' + idx + '"' + (idx === order.length - 1 ? " disabled" : "") + ' aria-label="Đưa xuống">↓</button>' +
            '</span>' +
          '</div>'
        );
      }).join("");

      var badge = box.querySelector("[data-s-badge]");
      var msg = box.querySelector("[data-s-msg]");
      if (!checked) {
        badge.textContent = "Chưa kiểm tra";
        badge.className = "badge badge--info";
        msg.hidden = true;
      } else {
        var right = order.filter(function (id, idx) { return id === idx + 1; }).length;
        var ok = right === order.length;
        badge.textContent = ok ? ("Chính xác " + right + "/" + order.length + "!") : ("Đúng " + right + "/" + order.length + " bước");
        badge.className = "badge " + (ok ? "badge--success" : "badge--warning");
        msg.hidden = false;
        msg.className = "l1-dd-hint " + (ok ? "l1-dd-hint--ok" : "l1-dd-hint--err");
        msg.textContent = ok ? cfg.okMsg : "Một số bước đang bị đảo vị trí (tô đỏ). Hãy kéo sắp xếp lại nhé!";
      }
    }

    box.addEventListener("dragstart", function (e) {
      var r = e.target.closest("[data-sort-idx]"); if (!r) return;
      dragIdx = Number(r.getAttribute("data-sort-idx"));
      r.classList.add("is-dragging");
      if (e.dataTransfer) { e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", String(dragIdx)); }
    });
    box.addEventListener("dragend", function () {
      dragIdx = null;
      box.querySelectorAll(".l1-sort-item").forEach(function (x) { x.classList.remove("is-dragging", "is-over"); });
    });
    box.addEventListener("dragover", function (e) {
      var r = e.target.closest("[data-sort-idx]"); if (!r) return;
      e.preventDefault(); r.classList.add("is-over");
    });
    box.addEventListener("dragleave", function (e) {
      var r = e.target.closest("[data-sort-idx]"); if (r) r.classList.remove("is-over");
    });
    box.addEventListener("drop", function (e) {
      var r = e.target.closest("[data-sort-idx]"); if (!r || dragIdx === null) return;
      e.preventDefault();
      var to = Number(r.getAttribute("data-sort-idx"));
      if (to !== dragIdx) { var m = order.splice(dragIdx, 1)[0]; order.splice(to, 0, m); checked = false; render(); }
    });
    box.addEventListener("click", function (e) {
      var up = e.target.closest("[data-up]");
      if (up) { var i = Number(up.getAttribute("data-up")); if (i > 0) { var t = order[i - 1]; order[i - 1] = order[i]; order[i] = t; checked = false; render(); } return; }
      var dn = e.target.closest("[data-dn]");
      if (dn) { var j = Number(dn.getAttribute("data-dn")); if (j < order.length - 1) { var t2 = order[j + 1]; order[j + 1] = order[j]; order[j] = t2; checked = false; render(); } return; }
      if (e.target.closest("[data-s-check]")) {
        checked = true; render();
        if (order.every(function (id, idx) { return id === idx + 1; })) toast("Chính xác!", cfg.title);
        return;
      }
      if (e.target.closest("[data-s-reset]")) { order = cfg.initialOrder.slice(); checked = false; render(); }
    });
    render();
    return box;
  }

  /* Standard FIPS 180-4 SHA-256 (synchronous, UTF-8 safe, matches WebCrypto/OpenSSL 100%) */
  function sha256Hex(asciiStr) {
    function utf8Bytes(str) {
      if (typeof TextEncoder !== "undefined") return Array.prototype.slice.call(new TextEncoder().encode(str));
      var out = [], enc = unescape(encodeURIComponent(str));
      for (var i = 0; i < enc.length; i++) out.push(enc.charCodeAt(i));
      return out;
    }
    function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }
    var K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    var H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    var bytes = utf8Bytes(String(asciiStr || ""));
    var bitLen = bytes.length * 8;
    bytes.push(0x80);
    while ((bytes.length % 64) !== 56) bytes.push(0);
    var hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
    bytes.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255);
    bytes.push((lo >>> 24) & 255, (lo >>> 16) & 255, (lo >>> 8) & 255, lo & 255);
    var W = new Array(64);
    for (var o = 0; o < bytes.length; o += 64) {
      for (var t = 0; t < 16; t++) {
        W[t] = ((bytes[o + t * 4] << 24) | (bytes[o + t * 4 + 1] << 16) | (bytes[o + t * 4 + 2] << 8) | bytes[o + t * 4 + 3]) >>> 0;
      }
      for (var t2 = 16; t2 < 64; t2++) {
        var s0 = rotr(W[t2 - 15], 7) ^ rotr(W[t2 - 15], 18) ^ (W[t2 - 15] >>> 3);
        var s1 = rotr(W[t2 - 2], 17) ^ rotr(W[t2 - 2], 19) ^ (W[t2 - 2] >>> 10);
        W[t2] = (W[t2 - 16] + s0 + W[t2 - 7] + s1) >>> 0;
      }
      var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (var j = 0; j < 64; j++) {
        var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        var ch = (e & f) ^ ((~e) & g);
        var temp1 = (h + S1 + ch + K[j] + W[j]) >>> 0;
        var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var temp2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + temp1) >>> 0;
        d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
      }
      H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }
    return H.map(function (v) { return (v >>> 0).toString(16).padStart(8, "0"); }).join("");
  }

  /* ============================================================
     CHƯƠNG 4 — BÀI 01: Tam giác CIA & Phòng tuyến nhiều lớp (ch4-01)
     ============================================================ */
  function mountCh4_01(container) {
    var hSum = findHeading(container, /^Tóm tắt/i);
    if (!hSum) return;
    var attacks = [
      { id: "leak", label: "Rò rỉ bảng điểm & CCCD", hit: "C", defense: "Mã hóa dữ liệu (At Rest & In Transit) + Phân quyền tối thiểu (Least Privilege)." },
      { id: "tamper", label: "Sửa điểm thi trái phép", hit: "I", defense: "Hàm băm kiểm tra toàn vẹn (Hash), chữ ký số & nhật ký kiểm toán (Audit Log)." },
      { id: "ddos", label: "DDoS đánh sập cổng đăng ký tín chỉ", hit: "A", defense: "Tường lửa chống DDoS, cân bằng tải (Load Balancer) & máy chủ dự phòng." },
      { id: "ransom", label: "Ransomware mã hóa toàn bộ ổ đĩa", hit: "A", defense: "Sao lưu bất biến 3-2-1, không cài phần mềm Crack & cập nhật bản vá HĐH." }
    ];
    var cur = attacks[0];
    var w = document.createElement("section");
    w.className = "l1-widget";
    w.innerHTML =
      '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 1.1 &amp; 1.4</p><h4 class="l1-widget__title">Mô phỏng Tam giác bảo mật CIA — Xem trụ cột nào bị đánh sập trước từng cuộc tấn công</h4></div></div>' +
      '<div class="l1-live-bar">' +
        attacks.map(function (a, i) { return '<button type="button" class="l1-tool-btn' + (i === 0 ? " is-on" : "") + '" data-cia="' + a.id + '">' + a.label + '</button>'; }).join("") +
      '</div>' +
      '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif;" data-cia-out></div>';

    function render41() {
      w.querySelectorAll("[data-cia]").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-cia") === cur.id); });
      function pillar(code, title, sub) {
        var broken = cur.hit === code;
        return '<div class="vz-node' + (broken ? " is-danger" : " is-safe") + '"><span>' + code + '</span><b>' + title + '</b><small>' + (broken ? "⚠ BỊ TẤN CÔNG!" : sub) + '</small></div>';
      }
      w.querySelector("[data-cia-out]").innerHTML =
        '<div class="vz-flow-row">' +
          pillar("C", "Confidentiality (Bí mật)", "Bảo vệ khỏi đọc trộm") +
          pillar("I", "Integrity (Toàn vẹn)", "Chống sửa đổi trái phép") +
          pillar("A", "Availability (Sẵn sàng)", "Luôn truy cập được") +
        '</div>' +
        '<p class="vz-caption"><b>Sự cố:</b> ' + cur.label + ' → Đánh trực diện vào trụ cột <code>' + cur.hit + '</code>.<br><b>Phòng tuyến nhiều lớp (Defense in Depth):</b> ' + cur.defense + '</p>';
    }
    w.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cia]"); if (!b) return;
      cur = attacks.find(function (a) { return a.id === b.getAttribute("data-cia"); }) || attacks[0];
      render41();
    });
    insertBeforeHeading(hSum, w);
    render41();
  }

  /* ============================================================
     CHƯƠNG 4 — BÀI 02: Soi Email Phishing 4 dấu hiệu (ch4-02)
     ============================================================ */
  function mountCh4_02(container) {
    var hSum = findHeading(container, /^Tóm tắt/i);
    if (!hSum) return;
    var found = { sender: false, urgent: false, link: false, attach: false };
    var tips = {
      sender: "Tên miền người gửi là tlu-edu-vn.xyz (giả mạo tên miền chính thức tlu.edu.vn).",
      urgent: "Tạo áp lực tâm lý khẩn cấp ('khóa trong 15 phút') để nạn nhân bấm vội không kịp kiểm tra.",
      link: "Liên kết thật trỏ sang trang thu thập mật khẩu giả (Subdomain Spoofing).",
      attach: "Tệp đính kèm đuôi .xlsm (chứa Macro độc hại) giả danh bảng học phí."
    };
    var w = document.createElement("section");
    w.className = "l1-widget";
    w.innerHTML =
      '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 2.3 &amp; 2.4</p><h4 class="l1-widget__title">Bấm vào 4 chi tiết đáng ngờ trong Email để vạch trần bẫy Phishing</h4><p class="l1-widget__sub">Đối chiếu với tên miền chính thức của nhà trường là <code>tlu.edu.vn</code> (cổng chuẩn <code>https://lms.tlu.edu.vn</code>).</p></div><span class="badge badge--info" data-ph-b>0/4 dấu hiệu</span></div>' +
      '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif; font-size:13px; line-height:1.7;">' +
        '<div><b>From:</b> Phòng Đào Tạo &lt;<button type="button" class="vz-clue" data-ph="sender">admin@tlu-edu-vn.xyz</button>&gt;</div>' +
        '<div><b>Subject:</b> <button type="button" class="vz-clue" data-ph="urgent">[KHẨN CẤP] Tài khoản sinh viên sẽ bị KHÓA VĨNH VIỄN sau 15 phút!</button></div>' +
        '<p style="margin-top:6px;">Vui lòng xác minh mật khẩu ngay tại: <button type="button" class="vz-clue" data-ph="link">https://tlu.edu.vn.xacminh-nhanh.tk/login</button></p>' +
        '<p style="margin-top:6px;">Đính kèm: <button type="button" class="vz-clue" data-ph="attach">DanhSach_HocBong_EnableMacro.xlsm</button></p>' +
        '<div data-ph-list style="margin-top:10px;"></div>' +
      '</div>';

    function render42() {
      var keys = Object.keys(found);
      var cnt = keys.filter(function (k) { return found[k]; }).length;
      var b = w.querySelector("[data-ph-b]");
      b.textContent = cnt + "/4 dấu hiệu";
      b.className = "badge " + (cnt === 4 ? "badge--success" : "badge--info");
      w.querySelectorAll("[data-ph]").forEach(function (el) { el.classList.toggle("is-found", !!found[el.getAttribute("data-ph")]); });
      var list = keys.filter(function (k) { return found[k]; }).map(function (k) { return '<div style="color:#065f46; font-size:12.5px; margin-top:4px;">✓ ' + tips[k] + '</div>'; }).join("");
      w.querySelector("[data-ph-list]").innerHTML = list || '<p style="color:#64748b; font-size:12.5px;">Bấm trực tiếp vào các vùng chữ nổi bật trong bức thư phía trên để kiểm tra!</p>';
    }
    w.addEventListener("click", function (e) {
      var c = e.target.closest("[data-ph]"); if (!c) return;
      var k = c.getAttribute("data-ph");
      if (!found[k]) {
        found[k] = true; render42();
        if (Object.keys(found).every(function (x) { return found[x]; })) toast("Bắt trọn 4/4 bẫy Phishing!", "Bạn đã nắm chắc kỹ năng kiểm tra email an toàn.");
      }
    });
    insertBeforeHeading(hSum, w);
    render42();
  }

  /* ============================================================
     CHƯƠNG 4 — BÀI 03: Máy đo Entropy mật khẩu & MFA (ch4-03)
     ============================================================ */
  function mountCh4_03(container) {
    var h34 = findHeading(container, /^3\.4\./);
    var hSum = findHeading(container, /^Tóm tắt/i);
    var anchor = h34 || hSum;
    if (!anchor) return;
    var pw = "MinhAn2006", mfa = false;
    var w = document.createElement("section");
    w.className = "l1-widget";
    w.innerHTML =
      '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 3.1 – 3.3</p><h4 class="l1-widget__title">Máy đo độ mạnh Mật khẩu / Passphrase (Entropy) &amp; Lá chắn MFA</h4></div></div>' +
      '<div class="l1-live-bar">' +
        '<button type="button" class="l1-tool-btn" data-pw-p="123456">Thử: 123456</button>' +
        '<button type="button" class="l1-tool-btn" data-pw-p="MinhAn2006">Thử: MinhAn2006</button>' +
        '<button type="button" class="l1-tool-btn" data-pw-p="CaPhe-SuaDa-MuaThu-2026!">Thử Passphrase dài</button>' +
        '<button type="button" class="l1-tool-btn" data-mfa>🛡 Bật MFA (Authenticator / Passkey)</button>' +
      '</div>' +
      '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif;">' +
        '<input type="text" data-pw-in value="MinhAn2006" aria-label="Nhập mật khẩu hoặc passphrase để đo độ mạnh" placeholder="Gõ mật khẩu thử nghiệm..." style="width:100%; padding:8px 10px; border:1px solid #cbd5e1; border-radius:8px; font-family:Consolas,monospace; font-size:14px; margin-bottom:10px;">' +
        '<div data-pw-out></div>' +
      '</div>';

    function render43() {
      w.querySelector("[data-mfa]").classList.toggle("is-on", mfa);
      var pool = 0;
      if (/[a-z]/.test(pw)) pool += 26;
      if (/[A-Z]/.test(pw)) pool += 26;
      if (/[0-9]/.test(pw)) pool += 10;
      if (/[^a-zA-Z0-9]/.test(pw)) pool += 32;
      var rawEnt = pw.length && pool ? Math.round(pw.length * Math.log2(pool)) : 0;
      var dictReasons = [];
      var lower = pw.toLowerCase();
      if (/^(1234|123456|password|qwerty|admin|iloveyou)/.test(lower)) dictReasons.push("chuỗi phổ biến đứng top từ điển rò rỉ");
      if (/(19[89]\d|20[0-2]\d)$/.test(pw) && pw.length <= 14) dictReasons.push("kết hợp Tên + Năm sinh (dễ đoán bằng tấn công từ điển)");
      if (/^[A-Z][a-z]+[A-Z][a-z]+\d{2,4}$/.test(pw)) dictReasons.push("mẫu HọTên+Số quen thuộc");
      var ent = dictReasons.length ? Math.min(rawEnt, 28) : rawEnt;
      var pct = Math.min(100, Math.round((ent / 100) * 100));
      var col = ent < 40 ? "#ef4444" : ent < 70 ? "#f59e0b" : "#10b981";
      var crack = ent < 35 ? "Chưa tới 1 giây!" : ent < 55 ? "Vài phút – vài giờ" : ent < 75 ? "Vài năm" : "Hàng triệu thế kỷ ✓";
      var passNote = pw.length >= 16 && !dictReasons.length
        ? '<span style="color:#059669; font-weight:700;">Đạt chuẩn Passphrase ≥ 16 ký tự!</span>'
        : '<span style="color:#b45309;">Khuyến nghị Passphrase tối thiểu ≥ 16 ký tự (4 từ ngẫu nhiên).</span>';
      w.querySelector("[data-pw-out]").innerHTML =
        '<div class="l1-bar-row"><span style="min-width:105px; font-weight:700;">Entropy: ' + ent + ' bit</span><div class="l1-bar-track"><span class="l1-bar-fill" style="width:' + pct + '%; background:' + col + ';"></span></div><b style="min-width:130px; text-align:right; color:' + col + ';">' + crack + '</b></div>' +
        (dictReasons.length ? '<p style="font-size:12px; color:#b91c1c; background:#fee2e2; padding:6px 8px; border-radius:6px; margin:6px 0;">⚠ Bị trừ điểm từ điển: ' + dictReasons.join("; ") + ' (Entropy lý thuyết ' + rawEnt + ' bit tụt còn ' + ent + ' bit thực tế!).</p>' : "") +
        '<p class="vz-caption">Độ dài: <code>' + pw.length + ' ký tự</code> • ' + passNote + '<br>Trạng thái khi lộ mật khẩu: ' +
          (mfa ? '<b style="color:#059669;">✓ AN TOÀN — Tin tặc vẫn bị chặn đứng ở bước xác thực thứ 2 (MFA)!</b>' : '<b style="color:#dc2626;">⚠ NGUY HIỂM — Chỉ có 1 lớp mật khẩu, kẻ gian đăng nhập được ngay!</b>') +
        '</p>';
    }
    w.addEventListener("click", function (e) {
      var p = e.target.closest("[data-pw-p]"); if (p) { pw = p.getAttribute("data-pw-p"); w.querySelector("[data-pw-in]").value = pw; render43(); return; }
      if (e.target.closest("[data-mfa]")) { mfa = !mfa; render43(); }
    });
    w.addEventListener("input", function (e) { if (e.target.matches("[data-pw-in]")) { pw = e.target.value; render43(); } });
    insertBeforeHeading(anchor, w);
    render43();
  }

  /* ============================================================
     CHƯƠNG 4 — BÀI 04: Hiệu ứng Tuyết lở Hàm băm & VPN (ch4-04)
     ============================================================ */
  function mountCh4_04(container) {
    var hSum = findHeading(container, /^Tóm tắt/i);
    if (!hSum) return;
    var baseTxt = "TinHocPortal CSE122";
    var curTxt = "TinHocPortal CSE122";
    var vpnOn = false;
    var w = document.createElement("section");
    w.className = "l1-widget";
    w.innerHTML =
      '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 4.1 &amp; 4.4</p><h4 class="l1-widget__title">Thí nghiệm Hiệu ứng Tuyết lở (Avalanche Effect) của Hàm băm &amp; Đường hầm VPN</h4></div></div>' +
      '<div class="l1-live-bar">' +
        '<button type="button" class="l1-tool-btn" data-h44="TinHocPortal CSE122">Bản gốc</button>' +
        '<button type="button" class="l1-tool-btn" data-h44="TinHocPortal CSE122.">Thêm đúng 1 dấu chấm "."</button>' +
        '<button type="button" class="l1-tool-btn" data-vpn>🔒 Bật VPN trên Wi-Fi quán cà phê</button>' +
      '</div>' +
      '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif; font-size:13px;">' +
        '<input type="text" data-h44-in value="TinHocPortal CSE122" aria-label="Nhập văn bản để băm SHA-256 chuẩn" style="width:100%; padding:7px 10px; border:1px solid #cbd5e1; border-radius:8px; font-family:Consolas,monospace; margin-bottom:8px;">' +
        '<div data-h44-out></div>' +
      '</div>';

    function render44() {
      w.querySelector("[data-vpn]").classList.toggle("is-on", vpnOn);
      var hBase = sha256Hex(baseTxt);
      var hCur = sha256Hex(curTxt);
      var diff = 0;
      for (var i = 0; i < hBase.length; i++) if (hBase[i] !== hCur[i]) diff++;
      var diffPct = Math.round((diff / hBase.length) * 100);
      w.querySelector("[data-h44-out]").innerHTML =
        '<div>SHA-256 bản gốc (chuẩn FIPS 180-4): <code style="word-break:break-all;">' + hBase + '</code></div>' +
        '<div style="margin-top:4px;">SHA-256 hiện tại: <code style="word-break:break-all; color:' + (diff ? "#b91c1c" : "#065f46") + ';">' + hCur + '</code></div>' +
        '<p class="vz-caption" style="margin-top:6px;">Khác biệt: <b>' + diff + '/64 ký tự Hex (' + diffPct + '%)</b> — ' + (diff ? "Chỉ sửa 1 chi tiết nhỏ làm mã băm đảo lộn hoàn toàn (không thể suy ngược lại bản gốc)!" : "Trùng khớp 100% — dữ liệu còn nguyên vẹn.") + '</p>' +
        '<div style="margin-top:8px; padding:8px 10px; border-radius:8px; background:' + (vpnOn ? "#ecfdf5; color:#065f46" : "#fffbeb; color:#92400e") + ';">' +
          '<b>Đường truyền qua Wi-Fi công cộng:</b> ' + (vpnOn ? "Laptop ══[ĐƯỜNG HẦM VPN MÃ HÓA]══▶ Máy chủ VPN → Internet ✓ (Chặn nghe lén MitM!)" : "Laptop ──(Wi-Fi quán cà phê mở)──▶ Tin tặc Evil Twin có thể theo dõi lưu lượng chưa mã hóa!") +
        '</div>';
    }
    w.addEventListener("click", function (e) {
      var b = e.target.closest("[data-h44]"); if (b) { curTxt = b.getAttribute("data-h44"); w.querySelector("[data-h44-in]").value = curTxt; render44(); return; }
      if (e.target.closest("[data-vpn]")) { vpnOn = !vpnOn; render44(); }
    });
    w.addEventListener("input", function (e) { if (e.target.matches("[data-h44-in]")) { curTxt = e.target.value; render44(); } });
    insertBeforeHeading(hSum, w);
    render44();
  }

  /* ============================================================
     CHƯƠNG 4 — BÀI 05: Kiểm định kế hoạch Sao lưu 3-2-1 (ch4-05)
     ============================================================ */
  function mountCh4_05(container) {
    var h53 = findHeading(container, /^5\.3\./);
    var hSum = findHeading(container, /^Tóm tắt/i);
    var anchor = h53 || hSum;
    if (!anchor) return;
    var copies = { laptop: true, usb: false, cloud: false };
    var w = document.createElement("section");
    w.className = "l1-widget";
    w.innerHTML =
      '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 5.2</p><h4 class="l1-widget__title">Kiểm định kế hoạch Sao lưu 3-2-1 &amp; Sống sót trước Ransomware</h4></div><span class="badge badge--warning" data-b321>Chưa đạt 3-2-1</span></div>' +
      '<div class="l1-live-bar">' +
        '<button type="button" class="l1-tool-btn is-on" data-cp="laptop">1. Bản gốc trên Laptop (SSD)</button>' +
        '<button type="button" class="l1-tool-btn" data-cp="usb">2. Ổ cứng rời (ngắt kết nối sau backup)</button>' +
        '<button type="button" class="l1-tool-btn" data-cp="cloud">3. Cloud (OneDrive/Drive có Version History)</button>' +
      '</div>' +
      '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif;" data-b321-out></div>';

    function render45() {
      w.querySelectorAll("[data-cp]").forEach(function (b) { b.classList.toggle("is-on", !!copies[b.getAttribute("data-cp")]); });
      var total = (copies.laptop ? 1 : 0) + (copies.usb ? 1 : 0) + (copies.cloud ? 1 : 0);
      var mediaTypes = (copies.laptop ? 1 : 0) + (copies.usb ? 1 : 0) + (copies.cloud ? 1 : 0);
      var offsite = copies.cloud ? 1 : 0;
      var ok = total >= 3 && mediaTypes >= 2 && offsite >= 1;
      var badge = w.querySelector("[data-b321]");
      badge.textContent = ok ? "Đạt chuẩn 3-2-1 ✓" : "Chưa đạt 3-2-1";
      badge.className = "badge " + (ok ? "badge--success" : "badge--warning");
      w.querySelector("[data-b321-out]").innerHTML =
        '<div class="vz-kpi-3">' +
          '<div class="l1-kpi"><span>Số bản sao (cần ≥ 3)</span><b style="color:' + (total >= 3 ? "#059669" : "#dc2626") + ';">' + total + ' / 3</b></div>' +
          '<div class="l1-kpi"><span>Loại phương tiện (cần ≥ 2)</span><b style="color:' + (mediaTypes >= 2 ? "#059669" : "#dc2626") + ';">' + mediaTypes + ' / 2</b></div>' +
          '<div class="l1-kpi"><span>Bản ngoài địa điểm (cần ≥ 1)</span><b style="color:' + (offsite >= 1 ? "#059669" : "#dc2626") + ';">' + offsite + ' / 1</b></div>' +
        '</div>' +
        '<p class="vz-caption" style="margin-top:8px;">' +
          (ok ? "✓ <b>An toàn tối đa!</b> Dù Laptop bị Ransomware mã hóa hay hỏa hoạn mất ổ rời tại nhà, bạn vẫn khôi phục nguyên vẹn khóa luận từ bản Cloud ngoại vi!"
              : "⚠ Nếu Laptop hỏng ổ cứng hoặc dính Ransomware ngay lúc này, dữ liệu của bạn có nguy cơ mất trắng. Hãy bật đủ 3 lớp sao lưu!") +
        '</p>';
    }
    w.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cp]"); if (b) { var k = b.getAttribute("data-cp"); copies[k] = !copies[k]; render45(); }
    });
    insertBeforeHeading(anchor, w);
    render45();
  }

  /* ============================================================
     CHƯƠNG 4 — BÀI 06: Phân loại 4 cấp & Chốt an toàn OOD (ch4-06)
     ============================================================ */
  function mountCh4_06(container) {
    var h63 = findHeading(container, /^6\.3\./);
    var hSum = findHeading(container, /^Tóm tắt/i);
    if (!hSum) return;
    var depth = 2500, margin = 0.25;
    var w = document.createElement("section");
    w.className = "l1-widget";
    w.innerHTML =
      '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 6.5</p><h4 class="l1-widget__title">Mô phỏng chốt chặn an toàn AI Ngoài phân phối (OOD) &amp; Human-in-the-Loop</h4><p class="l1-widget__sub">Kéo độ sâu vượt quá <code>4.000 m</code> (ngoài miền huấn luyện) hoặc hạ độ chênh ngưỡng xuống dưới <code>0.15</code> để thấy lớp bảo vệ <code>classify_v3_safe</code> kích hoạt!</p></div></div>' +
      '<div class="l1-controls-grid">' +
        '<div class="l1-ctrl"><div class="l1-ctrl__head"><span>Độ sâu mẫu đo (depth_m)</span><span class="l1-ctrl__val" data-d46v>2500 m</span></div><input type="range" min="500" max="6000" step="100" value="2500" data-d46i aria-label="Độ sâu mẫu đo"></div>' +
        '<div class="l1-ctrl"><div class="l1-ctrl__head"><span>Độ cách biên quyết định |score - th|</span><span class="l1-ctrl__val" data-m46v>0.25</span></div><input type="range" min="0.02" max="0.50" step="0.02" value="0.25" data-m46i aria-label="Độ cách biên quyết định"></div>' +
      '</div>' +
      '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif; font-size:13px;" data-c46-out></div>';

    var piiMask = { name: false, cccd: false, phone: false, salary: false };
    var wPii = document.createElement("section");
    wPii.className = "l1-widget";
    wPii.innerHTML =
      '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 6.2 &amp; NĐ 13/2023</p><h4 class="l1-widget__title">Ẩn danh 4 trường dữ liệu nhạy cảm (PII Cấp 4) trước khi đưa vào AI</h4></div><span class="badge badge--warning" data-p46-b>0/4 đã ẩn danh</span></div>' +
      '<div class="l1-live-bar">' +
        '<button type="button" class="l1-tool-btn" data-p46="name">Ẩn Họ tên → NV_001</button>' +
        '<button type="button" class="l1-tool-btn" data-p46="cccd">Xóa CCCD</button>' +
        '<button type="button" class="l1-tool-btn" data-p46="phone">Xóa SĐT &amp; STK</button>' +
        '<button type="button" class="l1-tool-btn" data-p46="salary">Quy đổi Lương &amp; xóa bệnh nền</button>' +
      '</div>' +
      '<div class="l1-paper" style="font-family:Consolas,monospace; font-size:12.5px;" data-p46-out></div>';

    function renderPii46() {
      var cnt = (piiMask.name ? 1 : 0) + (piiMask.cccd ? 1 : 0) + (piiMask.phone ? 1 : 0) + (piiMask.salary ? 1 : 0);
      var b = wPii.querySelector("[data-p46-b]");
      b.textContent = cnt === 4 ? "An toàn gửi AI ✓" : (cnt + "/4 đã ẩn danh");
      b.className = "badge " + (cnt === 4 ? "badge--success" : "badge--warning");
      wPii.querySelectorAll("[data-p46]").forEach(function (btn) { btn.classList.toggle("is-on", !!piiMask[btn.getAttribute("data-p46")]); });
      var fName = piiMask.name ? '<span style="color:#059669; font-weight:700;">NV_001</span>' : '<span style="background:#fee2e2; color:#b91c1c;">Nguyễn Văn Hùng</span>';
      var fCccd = piiMask.cccd ? '<span style="color:#059669;">[ĐÃ_XÓA_CCCD]</span>' : '<span style="background:#fee2e2; color:#b91c1c;">CCCD: 079098012345</span>';
      var fPhone = piiMask.phone ? '<span style="color:#059669;">[ĐÃ_XÓA_ĐT_STK]</span>' : '<span style="background:#fee2e2; color:#b91c1c;">ĐT: 0912345678 | STK: 1029384756</span>';
      var fSal = piiMask.salary ? '<span style="color:#059669;">Hệ số lương: 1.42 | Nghỉ phép: 3 ngày</span>' : '<span style="background:#fee2e2; color:#b91c1c;">Lương: 28.500.000 | Bệnh nền: Tiểu đường</span>';
      wPii.querySelector("[data-p46-out]").innerHTML =
        '<div>' + fName + ' | ' + fCccd + ' | ' + fPhone + ' | ' + fSal + '</div>' +
        '<p class="vz-caption" style="margin-top:8px; font-family:\'Segoe UI\',sans-serif;">' +
          (cnt === 4 ? "✓ Đạt chuẩn Cấp 2 (Nội bộ đã ẩn danh) — có thể nhờ AI hỗ trợ thống kê mà không vi phạm NĐ 13/2023!" : "⚠ Vẫn còn dữ liệu định danh trực tiếp / dữ liệu nhạy cảm Cấp 4 (tô đỏ) — CẤM dán vào AI công cộng!") +
        '</p>';
    }
    wPii.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-p46]");
      if (btn) { var k = btn.getAttribute("data-p46"); piiMask[k] = !piiMask[k]; renderPii46(); }
    });
    insertBeforeHeading(h63 || hSum, wPii);
    renderPii46();

    function render46() {
      var ood = depth > 4000;
      var nearEdge = margin < 0.15;
      var flagged = ood || nearEdge;
      w.querySelector("[data-d46v]").textContent = depth + " m";
      w.querySelector("[data-m46v]").textContent = margin.toFixed(2);
      w.querySelector("[data-c46-out]").innerHTML =
        '<div style="padding:10px 12px; border-radius:8px; background:' + (flagged ? "#fffbeb; border:1px solid #f59e0b; color:#92400e" : "#ecfdf5; border:1px solid #10b981; color:#065f46") + ';">' +
          '<b>Quyết định của <code>classify_v3_safe</code>:</b> ' + (flagged ? '<code>review_required</code> (DỪNG TỰ ĐỘNG — CHUYỂN CON NGƯỜI KIỂM DUYỆT!)' : '<code>auto_accept</code> (Trong miền huấn luyện & độ chắc chắn cao ✓)') +
          '<br><span style="font-size:12px;">' +
            (ood ? "• Chốt OOD kích hoạt: Độ sâu " + depth + "m > 4.000m (vượt miền huấn luyện, tránh tự tin sai lầm!). " : "") +
            (nearEdge ? "• Chốt biên bất định kích hoạt: |score - threshold| = " + margin.toFixed(2) + " < 0.15." : (!ood ? "• Cả hai chốt an toàn đều hợp lệ." : "")) +
          '</span>' +
        '</div>';
    }
    w.addEventListener("input", function (e) {
      if (e.target.matches("[data-d46i]")) { depth = Number(e.target.value); render46(); }
      else if (e.target.matches("[data-m46i]")) { margin = parseFloat(e.target.value); render46(); }
    });
    insertBeforeHeading(hSum, w);
    render46();
  }

  /* ============================================================
     CHƯƠNG 5 — BÀI 01: 5 bước giải bài toán & Mô hình IPO (ch5-01)
     ============================================================ */
  function mountCh5_01(container) {
    var h14 = findHeading(container, /^1\.4\./);
    var hSum = findHeading(container, /^Tóm tắt/i);

    if (h14) {
      var cc = 9, gk = 8, ck = 7.5;
      var w = document.createElement("section");
      w.className = "l1-widget";
      w.innerHTML =
        '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 1.3</p><h4 class="l1-widget__title">Mô phỏng mô hình Input – Process – Output (IPO) tính điểm học phần</h4></div></div>' +
        '<div class="l1-controls-grid">' +
          '<div class="l1-ctrl"><div class="l1-ctrl__head"><span>Chuyên cần (10%)</span><span class="l1-ctrl__val" data-i1v>9.0</span></div><input type="range" min="0" max="10" step="0.5" value="9" data-i1></div>' +
          '<div class="l1-ctrl"><div class="l1-ctrl__head"><span>Giữa kỳ (30%)</span><span class="l1-ctrl__val" data-i2v>8.0</span></div><input type="range" min="0" max="10" step="0.5" value="8" data-i2></div>' +
          '<div class="l1-ctrl"><div class="l1-ctrl__head"><span>Cuối kỳ (60%)</span><span class="l1-ctrl__val" data-i3v>7.5</span></div><input type="range" min="0" max="10" step="0.5" value="7.5" data-i3></div>' +
        '</div>' +
        '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif;" data-ipo-out></div>';

      function render51() {
        var total = cc * 0.1 + gk * 0.3 + ck * 0.6;
        var grade = total >= 8.5 ? "A" : total >= 7.0 ? "B" : total >= 5.5 ? "C" : total >= 4.0 ? "D" : "F (Học lại)";
        w.querySelector("[data-i1v]").textContent = cc.toFixed(1);
        w.querySelector("[data-i2v]").textContent = gk.toFixed(1);
        w.querySelector("[data-i3v]").textContent = ck.toFixed(1);
        w.querySelector("[data-ipo-out]").innerHTML =
          '<div class="vz-flow-row">' +
            '<div class="vz-node"><span>INPUT (Đầu vào)</span><b>CC=' + cc + ', GK=' + gk + ', CK=' + ck + '</b></div>' +
            '<span class="vz-arrow">→</span>' +
            '<div class="vz-node is-active"><span>PROCESS (Xử lý)</span><b>0.1×CC + 0.3×GK + 0.6×CK</b></div>' +
            '<span class="vz-arrow">→</span>' +
            '<div class="vz-node is-safe"><span>OUTPUT (Đầu ra)</span><b>' + total.toFixed(2) + ' → Điểm ' + grade + '</b></div>' +
          '</div>';
      }
      w.addEventListener("input", function (e) {
        if (e.target.matches("[data-i1]")) { cc = parseFloat(e.target.value); render51(); }
        else if (e.target.matches("[data-i2]")) { gk = parseFloat(e.target.value); render51(); }
        else if (e.target.matches("[data-i3]")) { ck = parseFloat(e.target.value); render51(); }
      });
      insertBeforeHeading(h14, w);
      render51();
    }

    if (hSum) {
      insertBeforeHeading(hSum, createSortWidget({
        eyebrow: "Trực quan hóa • Mục 1.4",
        title: "Kéo – thả sắp xếp đúng Quy trình 5 bước giải quyết bài toán trên máy tính",
        initialOrder: [4, 2, 1, 5, 3],
        steps: [
          { id: 1, text: "Xác định bài toán rõ ràng theo mô hình Input – Output và điều kiện ràng buộc" },
          { id: 2, text: "Thiết kế thuật toán (Lưu đồ khối / Giả mã) chia nhỏ bài toán thành các bước hữu hạn" },
          { id: 3, text: "Cài đặt chương trình (Viết mã nguồn bằng ngôn ngữ lập trình phù hợp)" },
          { id: 4, text: "Kiểm thử & Gỡ lỗi (Chạy bộ ca kiểm thử thường, biên và ngoại lệ để sửa Bug)" },
          { id: 5, text: "Tối ưu hóa, viết tài liệu hướng dẫn và bảo trì chương trình" }
        ],
        okMsg: "Chuẩn xác! Luôn xác định bài toán và thiết kế thuật toán trước khi bắt tay vào viết code."
      }));
    }
  }

  /* ============================================================
     CHƯƠNG 5 — BÀI 02: Lưu đồ & Giả mã giải ax + b = 0 (ch5-02)
     ============================================================ */
  function mountCh5_02(container) {
    var hSum = findHeading(container, /^Tóm tắt/i);
    if (!hSum) return;
    var a = 2, b = -6;
    var w = document.createElement("section");
    w.className = "l1-widget";
    w.innerHTML =
      '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 2.2 – 2.4</p><h4 class="l1-widget__title">Mô phỏng Lưu đồ rẽ nhánh &amp; Giả mã giải phương trình ax + b = 0</h4><p class="l1-widget__sub">Thử kéo <code>a = 0</code> với <code>b = 0</code> và <code>b ≠ 0</code> để xem nhánh rẽ tương ứng sáng lên!</p></div></div>' +
      '<div class="l1-controls-grid">' +
        '<div class="l1-ctrl"><div class="l1-ctrl__head"><span>Hệ số a</span><span class="l1-ctrl__val" data-av>2</span></div><input type="range" min="-5" max="5" step="1" value="2" data-ai></div>' +
        '<div class="l1-ctrl"><div class="l1-ctrl__head"><span>Hệ số b</span><span class="l1-ctrl__val" data-bv>-6</span></div><input type="range" min="-6" max="6" step="1" value="-6" data-bi></div>' +
      '</div>' +
      '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif;" data-eq-out></div>';

    function render52() {
      w.querySelector("[data-av]").textContent = a;
      w.querySelector("[data-bv]").textContent = b;
      var branch = a === 0 ? (b === 0 ? "inf" : "none") : "one";
      var res = branch === "inf" ? "Vô số nghiệm (0x + 0 = 0 đúng với mọi x)"
        : branch === "none" ? "Vô nghiệm (0x + " + b + " = 0 vô lý)"
        : ("Nghiệm duy nhất x = " + (-b / a).toFixed(2).replace(/\.00$/, ""));
      w.querySelector("[data-eq-out]").innerHTML =
        '<p style="margin-bottom:8px;">Phương trình hiện tại: <code>' + a + 'x + (' + b + ') = 0</code></p>' +
        '<div class="vz-kpi-3">' +
          '<div class="vz-node' + (branch === "inf" ? " is-active" : "") + '"><span>IF a == 0 AND b == 0</span><b>Vô số nghiệm</b></div>' +
          '<div class="vz-node' + (branch === "none" ? " is-danger" : "") + '"><span>ELSE IF a == 0 AND b ≠ 0</span><b>Vô nghiệm</b></div>' +
          '<div class="vz-node' + (branch === "one" ? " is-safe" : "") + '"><span>ELSE (a ≠ 0)</span><b>x = -b / a</b></div>' +
        '</div>' +
        '<p class="vz-caption" style="margin-top:8px;"><b>Kết quả đầu ra:</b> ' + res + '</p>';
    }
    w.addEventListener("input", function (e) {
      if (e.target.matches("[data-ai]")) { a = Number(e.target.value); render52(); }
      else if (e.target.matches("[data-bi]")) { b = Number(e.target.value); render52(); }
    });
    insertBeforeHeading(hSum, w);
    render52();
  }

  /* ============================================================
     CHƯƠNG 5 — BÀI 03: Bảng chân trị Logic & IF-ELSE (ch5-03)
     ============================================================ */
  function mountCh5_03(container) {
    var hSum = findHeading(container, /^Tóm tắt/i);
    if (!hSum) return;
    var A = true, B = false;
    var w = document.createElement("section");
    w.className = "l1-widget";
    w.innerHTML =
      '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 3.3 &amp; 3.4</p><h4 class="l1-widget__title">Bảng thử Toán tử Logic (AND / OR / NOT) trực tiếp</h4></div></div>' +
      '<div class="l1-live-bar">' +
        '<button type="button" class="l1-tool-btn is-on" data-lg="A">A (Đạt điểm ≥ 5): TRUE</button>' +
        '<button type="button" class="l1-tool-btn" data-lg="B">B (Nghỉ ≤ 3 buổi): FALSE</button>' +
      '</div>' +
      '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif;" data-lg-out></div>';

    function render53() {
      var bA = w.querySelector('[data-lg="A"]');
      var bB = w.querySelector('[data-lg="B"]');
      bA.classList.toggle("is-on", A); bA.textContent = "A (Đạt điểm ≥ 5): " + (A ? "TRUE" : "FALSE");
      bB.classList.toggle("is-on", B); bB.textContent = "B (Nghỉ ≤ 3 buổi): " + (B ? "TRUE" : "FALSE");
      function pill(val) { return '<b style="color:' + (val ? "#059669" : "#dc2626") + ';">' + (val ? "TRUE" : "FALSE") + '</b>'; }
      w.querySelector("[data-lg-out]").innerHTML =
        '<div class="vz-kpi-4">' +
          '<div class="l1-kpi"><span>A AND B</span>' + pill(A && B) + '</div>' +
          '<div class="l1-kpi"><span>A OR B</span>' + pill(A || B) + '</div>' +
          '<div class="l1-kpi"><span>NOT A</span>' + pill(!A) + '</div>' +
          '<div class="l1-kpi"><span>NOT B</span>' + pill(!B) + '</div>' +
        '</div>' +
        '<p class="vz-caption" style="margin-top:8px;"><code>IF (A AND B)</code> → ' + ((A && B) ? "<b>ĐƯỢC THI CUỐI KỲ ✓</b> (Cả 2 điều kiện đều đúng)" : "<b>CẤM THI / HỌC LẠI ✕</b> (Phép AND chỉ đúng khi cả A và B cùng TRUE)") + '</p>';
    }
    w.addEventListener("click", function (e) {
      var b = e.target.closest("[data-lg]"); if (!b) return;
      if (b.getAttribute("data-lg") === "A") A = !A; else B = !B;
      render53();
    });
    insertBeforeHeading(hSum, w);
    render53();
  }

  /* ============================================================
     CHƯƠNG 5 — BÀI 04: Bảng vết (Trace Table) từng bước (ch5-04)
     ============================================================ */
  function mountCh5_04(container) {
    var hSum = findHeading(container, /^Tóm tắt/i);
    if (!hSum) return;
    var n = 5, mode = "normal", shown = 1;
    var w = document.createElement("section");
    w.className = "l1-widget";
    w.innerHTML =
      '<div class="l1-widget__head">' +
        '<div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 4.3 – 4.5</p><h4 class="l1-widget__title">Chạy từng bước Bảng vết (Trace Table) tính tổng S = 1 + 2 + ... + N</h4></div>' +
        '<div class="l1-widget__head-right">' +
          '<button type="button" class="btn btn--primary btn--sm" data-tr-step>Bước tiếp ▶</button>' +
          '<button type="button" class="btn btn--secondary btn--sm" data-tr-all>Chạy hết</button>' +
          '<button type="button" class="btn btn--secondary btn--sm" data-tr-rst>Đặt lại</button>' +
        '</div>' +
      '</div>' +
      '<div class="l1-live-bar">' +
        '<button type="button" class="l1-tool-btn is-on" data-tm="normal">Bình thường</button>' +
        '<button type="button" class="l1-tool-btn" data-tm="continue">CONTINUE (bỏ số chẵn)</button>' +
        '<button type="button" class="l1-tool-btn" data-tm="break">BREAK (dừng khi i == 3)</button>' +
      '</div>' +
      '<div class="l1-paper" style="overflow-x:auto;" data-tr-out></div>';

    function buildRows() {
      var rows = [], sum = 0;
      for (var i = 1; i <= n; i++) {
        if (mode === "break" && i === 3) {
          rows.push({ i: i, cond: "i == 3 → BREAK!", sum: sum, note: "Thoát hẳn khỏi vòng lặp ngay lập tức" });
          break;
        }
        if (mode === "continue" && i % 2 === 0) {
          rows.push({ i: i, cond: "i chẵn → CONTINUE", sum: sum, note: "Bỏ qua lượt này, nhảy sang i = " + (i + 1) });
          continue;
        }
        sum += i;
        rows.push({ i: i, cond: "i ≤ " + n + " (TRUE)", sum: sum, note: "sum = sum + " + i + " → " + sum });
      }
      return rows;
    }

    function render54() {
      var all = buildRows();
      if (shown > all.length) shown = all.length;
      w.querySelectorAll("[data-tm]").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-tm") === mode); });
      var slice = all.slice(0, shown);
      w.querySelector("[data-tr-out]").innerHTML =
        '<table class="l1-demo-tbl is-bd-all is-shaded"><thead><tr><th>Bước</th><th>Biến i</th><th>Kiểm tra / Điều khiển</th><th>Biến tích lũy sum</th><th>Ghi chú</th></tr></thead><tbody>' +
          slice.map(function (r, idx) {
            var hi = idx === slice.length - 1 ? "background:#eff6ff; font-weight:700;" : "";
            return '<tr style="' + hi + '"><td>' + (idx + 1) + '</td><td><code>' + r.i + '</code></td><td>' + r.cond + '</td><td><b>' + r.sum + '</b></td><td>' + r.note + '</td></tr>';
          }).join("") +
        '</tbody></table>';
    }
    w.addEventListener("click", function (e) {
      var m = e.target.closest("[data-tm]"); if (m) { mode = m.getAttribute("data-tm"); shown = 1; render54(); return; }
      if (e.target.closest("[data-tr-step]")) { var max = buildRows().length; shown = shown < max ? shown + 1 : max; render54(); return; }
      if (e.target.closest("[data-tr-all]")) { shown = buildRows().length; render54(); return; }
      if (e.target.closest("[data-tr-rst]")) { shown = 1; render54(); }
    });
    insertBeforeHeading(hSum, w);
    render54();
  }

  /* ============================================================
     CHƯƠNG 5 — BÀI 05: Tìm kiếm Nhị phân vs Tuần tự & Big-O (ch5-05)
     ============================================================ */
  function mountCh5_05(container) {
    var h53 = findHeading(container, /^5\.3\./);
    var hSum = findHeading(container, /^Tóm tắt/i);

    if (h53) {
      var arr = [4, 11, 18, 25, 33, 42, 57, 68, 89];
      var target = 68;
      var w = document.createElement("section");
      w.className = "l1-widget";
      w.innerHTML =
        '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 5.2</p><h4 class="l1-widget__title">So kè trực tiếp: Tìm kiếm Tuần tự (Linear) vs Tìm kiếm Nhị phân (Binary)</h4><p class="l1-widget__sub">Bấm vào bất kỳ phần tử nào trong mảng đã sắp xếp để xem số bước dò tìm của hai thuật toán!</p></div></div>' +
        '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif;" data-sr-out></div>';

      function render55a() {
        var linSteps = [];
        for (var i = 0; i < arr.length; i++) { linSteps.push(i); if (arr[i] === target) break; }
        var binSteps = [], lo = 0, hi = arr.length - 1;
        while (lo <= hi) {
          var mid = Math.floor((lo + hi) / 2);
          binSteps.push(mid);
          if (arr[mid] === target) break;
          if (arr[mid] < target) lo = mid + 1; else hi = mid - 1;
        }
        w.querySelector("[data-sr-out]").innerHTML =
          '<div class="vz-arr-row">' +
            arr.map(function (v, idx) {
              var isT = v === target;
              var inBin = binSteps.indexOf(idx) !== -1;
              return '<button type="button" class="vz-arr-cell' + (isT ? " is-target" : inBin ? " is-bin" : "") + '" data-tv="' + v + '"><small>[' + idx + ']</small><b>' + v + '</b></button>';
            }).join("") +
          '</div>' +
          '<div class="l1-split-2" style="margin-top:10px;">' +
            '<div class="l1-kpi"><span>Linear Search (duyệt từ đầu)</span><b style="color:#b45309;">' + linSteps.length + ' bước</b><span style="font-size:11px;">Chỉ số đã xem: ' + linSteps.join(" → ") + '</span></div>' +
            '<div class="l1-kpi"><span>Binary Search (chia đôi mảng)</span><b style="color:#059669;">' + binSteps.length + ' bước</b><span style="font-size:11px;">Chỉ số mid đã xem: ' + binSteps.join(" → ") + '</span></div>' +
          '</div>';
      }
      w.addEventListener("click", function (e) {
        var b = e.target.closest("[data-tv]"); if (b) { target = Number(b.getAttribute("data-tv")); render55a(); }
      });
      insertBeforeHeading(h53, w);
      render55a();
    }

    if (hSum) {
      var n = 200;
      var w2 = document.createElement("section");
      w2.className = "l1-widget";
      w2.innerHTML =
        '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 5.4</p><h4 class="l1-widget__title">Biểu đồ bùng nổ chi phí Big-O: O(1) vs O(log n) vs O(n) vs O(n²)</h4></div></div>' +
        '<div class="l1-ctrl"><div class="l1-ctrl__head"><span>Kích thước dữ liệu đầu vào (n)</span><span class="l1-ctrl__val" data-nv>200 phần tử</span></div><input type="range" min="10" max="1000" step="10" value="200" data-ni></div>' +
        '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif;" data-bigo-out></div>';

      function renderBigO() {
        var o1 = 1;
        var olog = Math.max(1, Math.ceil(Math.log2(n)));
        var on = n;
        var on2 = n * n;
        var maxLog = Math.log10(on2);
        function row(lbl, ops, col) {
          var pct = Math.max(4, Math.round((Math.log10(ops + 1) / Math.max(1, maxLog)) * 100));
          return '<div class="l1-bar-row"><span style="min-width:90px; font-weight:700;">' + lbl + '</span><div class="l1-bar-track"><span class="l1-bar-fill" style="width:' + pct + '%; background:' + col + ';"></span></div><b class="mono" style="min-width:96px; text-align:right;">' + ops.toLocaleString("en-US") + ' bước</b></div>';
        }
        w2.querySelector("[data-nv]").textContent = n + " phần tử";
        w2.querySelector("[data-bigo-out]").innerHTML =
          row("O(1)", o1, "#10b981") +
          row("O(log n)", olog, "#0284c7") +
          row("O(n)", on, "#f59e0b") +
          row("O(n²)", on2, "#ef4444") +
          '<p class="vz-caption">Với <code>n = ' + n + '</code>, thuật toán <code>O(n²)</code> chậm gấp <b>' + Math.round(on2 / olog).toLocaleString("en-US") + ' lần</b> so với <code>O(log n)</code>!</p>';
      }
      w2.addEventListener("input", function (e) { if (e.target.matches("[data-ni]")) { n = Number(e.target.value); renderBigO(); } });
      insertBeforeHeading(hSum, w2);
      renderBigO();
    }
  }

  /* ============================================================
     CHƯƠNG 5 — BÀI 06: Thiết kế Test Cases & Tối ưu Gauss O(1) (ch5-06)
     ============================================================ */
  function mountCh5_06(container) {
    var hSum = findHeading(container, /^Tóm tắt/i);
    if (!hSum) return;
    var n = 10000;
    var cases = [
      { id: "norm", label: "Ca bình thường (diem = 7.5)", input: "7.5", buggy: "Đạt", fixed: "Đạt", hitBug: false },
      { id: "edge", label: "Ca biên (diem = 5.0)", input: "5.0", buggy: "Trượt (vì viết > 5 thay vì >= 5!)", fixed: "Đạt ✓", hitBug: true },
      { id: "abn", label: "Ca ngoại lệ (diem = -2)", input: "-2", buggy: "Trượt (không báo lỗi dữ liệu!)", fixed: "Báo lỗi: điểm phải trong [0..10] ✓", hitBug: true }
    ];
    var cur = cases[1];
    var w = document.createElement("section");
    w.className = "l1-widget";
    w.innerHTML =
      '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 6.2 &amp; 6.4</p><h4 class="l1-widget__title">Bắt Bug bằng Ca kiểm thử biên (Boundary Test) &amp; Tối ưu vòng lặp O(n) → O(1)</h4></div></div>' +
      '<div class="l1-live-bar">' +
        cases.map(function (c, i) { return '<button type="button" class="l1-tool-btn' + (i === 1 ? " is-on" : "") + '" data-tc="' + c.id + '">' + c.label + '</button>'; }).join("") +
      '</div>' +
      '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif; font-size:13px;">' +
        '<div data-tc-out></div>' +
        '<div style="margin-top:10px; padding-top:10px; border-top:1px dashed #cbd5e1;">' +
          '<div class="l1-ctrl__head"><span>Tính tổng 1 + 2 + ... + N với N =</span><span class="l1-ctrl__val" data-g56v>10,000</span></div>' +
          '<input type="range" min="100" max="100000" step="100" value="10000" style="width:100%;" data-g56i>' +
          '<p class="vz-caption" style="margin-top:6px;" data-g56-out></p>' +
        '</div>' +
      '</div>';

    function render56() {
      w.querySelectorAll("[data-tc]").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-tc") === cur.id); });
      w.querySelector("[data-tc-out]").innerHTML =
        '<p>Đầu vào: <code>diem = ' + cur.input + '</code></p>' +
        '<p style="margin-top:4px; color:' + (cur.hitBug ? "#b91c1c" : "#065f46") + ';">• Hàm chưa sửa lỗi: <b>' + cur.buggy + '</b></p>' +
        '<p style="margin-top:4px; color:#065f46;">• Hàm đã sửa chuẩn: <b>' + cur.fixed + '</b></p>';
      var sum = (n * (n + 1)) / 2;
      w.querySelector("[data-g56v]").textContent = n.toLocaleString("en-US");
      w.querySelector("[data-g56-out]").innerHTML =
        'Tổng = <b>' + sum.toLocaleString("en-US") + '</b> • Vòng lặp <code>FOR</code> cần <code>' + n.toLocaleString("en-US") + ' phép cộng (O(n))</code>, còn công thức Gauss <code>n×(n+1)/2</code> chỉ cần đúng <b>1 phép tính (O(1))</b>!';
    }
    w.addEventListener("click", function (e) {
      var b = e.target.closest("[data-tc]"); if (!b) return;
      cur = cases.find(function (c) { return c.id === b.getAttribute("data-tc"); }) || cases[1];
      render56();
    });
    w.addEventListener("input", function (e) { if (e.target.matches("[data-g56i]")) { n = Number(e.target.value); render56(); } });
    insertBeforeHeading(hSum, w);
    render56();
  }

  function mount(container, lesson) {
    if (!container || !lesson) return;
    var id = String(lesson.id || "");
    if (id === "ch4-01") mountCh4_01(container);
    else if (id === "ch4-02") mountCh4_02(container);
    else if (id === "ch4-03") mountCh4_03(container);
    else if (id === "ch4-04") mountCh4_04(container);
    else if (id === "ch4-05") mountCh4_05(container);
    else if (id === "ch4-06") mountCh4_06(container);
    else if (id === "ch5-01") mountCh5_01(container);
    else if (id === "ch5-02") mountCh5_02(container);
    else if (id === "ch5-03") mountCh5_03(container);
    else if (id === "ch5-04") mountCh5_04(container);
    else if (id === "ch5-05") mountCh5_05(container);
    else if (id === "ch5-06") mountCh5_06(container);
  }

  global.THPCh45Widgets = { mount: mount };
})(window);
