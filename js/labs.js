/* ============================================================
   TinHocPortal — labs.js
   Hệ thống Phòng Thí Nghiệm Tương Tác Chạy 100% Client-Side (Pure Vanilla JS)
   - Lớp giàn giáo tương tác dùng chung:
     * createPredictGate: khóa mềm nút Chạy cho tới khi dự đoán (không trừ điểm)
     * createAdaptiveParsons2D: kéo/nút sắp thứ tự + thụt lề 2D + 3 khối nhiễu + hỗ trợ thích ứng
     * createSocraticHintWidget: gợi ý 3 mức tiến triển (1/3 -> 2/3 -> 3/3)
     * createBreakpointBox: đối chiếu Cách hiểu quen thuộc -> Điểm dễ hiểu nhầm -> Bản chất thật
   - Chương 1: Excel ($A$1, IF/VLOOKUP), Mail Merge Alt+F9, Thực hành Văn phòng & AI (3 nhiệm vụ)
   - Chương 2: Công tắc 8-Bit Nhị phân & Quy đổi GB <-> GiB
   - Chương 3: Parity 2D, Giải phẫu URL, Cáp quang & Kiểm lỗi (SVG), Vật lý truyền tải & TCP/UDP
   - Chương 4: Soi Phishing, SHA-256 & Mật khẩu, Phòng Lab Dữ liệu & AI (4 chặng Z1..Z4)
   - Chương 5: Sonar Battleship Z1 & Dự đoán từng bước Z2, Ghép khối 2D, Buồng kiểm thử biên, Phòng Lab Dữ liệu & AI
   Hỗ trợ 2 chế độ: mode === "standard" | "ocean", giao diện sáng/tối, KHÔNG emoji trên nút.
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
    var num = Math.round(Number(n) || 0);
    var neg = num < 0 ? "-" : "";
    var s = String(Math.abs(num));
    return neg + s.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  function formatDec(n, digits) {
    var d = typeof digits === "number" ? digits : 2;
    return Number(n).toFixed(d);
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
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

  /* ---------- Scoped Styles Injection (Dark + Light, Zero-External-File-Touch) ---------- */

  function ensureLabStyles() {
    var doc = global.document;
    if (!doc || !doc.head) return;
    if (doc.getElementById("thp-labs-upgrade-styles")) return;
    var style = doc.createElement("style");
    style.id = "thp-labs-upgrade-styles";
    style.textContent = [
      ".lab-gate{padding:14px 16px;border-radius:11px;background:var(--c-panel);border:1.5px dashed var(--c-border-sky);display:flex;flex-direction:column;gap:10px;}",
      ".lab-gate.is-committed{border-style:solid;border-color:var(--c-primary);}",
      ".lab-gate__head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}",
      ".lab-gate__badge{font-family:var(--font-mono);font-size:11px;font-weight:700;padding:3px 9px;border-radius:999px;background:var(--tint-sky);color:var(--c-primary-hover);}",
      ".lab-gate.is-committed .lab-gate__badge{background:var(--tint-success);color:var(--c-success);}",
      ".lab-gate__choices{display:flex;flex-direction:column;gap:7px;}",
      ".lab-gate__compare{padding:10px 12px;border-radius:9px;background:var(--c-panel-2);border:1px solid var(--c-border);font-size:13px;line-height:1.55;}",
      ".lab-gate__compare.is-match{background:var(--tint-success);border-color:var(--c-success);}",
      ".lab-gate__compare.is-diff{background:var(--tint-warning);border-color:var(--c-warning);}",
      ".lab-socratic{padding:12px 14px;border-radius:10px;background:var(--c-panel);border:1px solid var(--c-border);display:flex;flex-direction:column;gap:8px;}",
      ".lab-socratic__head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}",
      ".lab-socratic__list{display:flex;flex-direction:column;gap:6px;}",
      ".lab-socratic__item{padding:8px 11px;border-radius:8px;background:var(--c-panel-2);border-left:3px solid var(--c-primary);font-size:13px;line-height:1.55;color:var(--c-text);}",
      ".lab-socratic__lvl{font-family:var(--font-mono);font-size:11px;font-weight:700;color:var(--c-primary-hover);margin-right:6px;}",
      ".lab-breakpoint{padding:14px 16px;border-radius:11px;background:var(--c-panel);border:1.5px solid var(--c-teal);display:flex;flex-direction:column;gap:10px;}",
      ".lab-breakpoint__title{font-size:13.5px;font-weight:700;color:var(--c-teal-hover);letter-spacing:0.02em;}",
      ".lab-breakpoint__grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;}",
      ".lab-breakpoint__col{padding:10px 12px;border-radius:9px;background:var(--c-panel-2);border:1px solid var(--c-border);display:flex;flex-direction:column;gap:4px;font-size:13px;line-height:1.5;}",
      ".lab-breakpoint__col strong{font-size:12px;color:var(--c-text-secondary);text-transform:uppercase;letter-spacing:0.04em;}",
      ".lab-breakpoint__col.is-reality{border-color:var(--c-teal);background:var(--tint-teal);}",
      ".lab-breakpoint__col.is-reality strong{color:var(--c-teal-hover);}",
      ".lab-subtabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:4px;}",
      ".lab-subtab{padding:7px 13px;border-radius:999px;background:var(--c-panel);border:1px solid var(--c-border);font-size:12.5px;font-weight:600;color:var(--c-text-secondary);transition:all 0.15s;}",
      ".lab-subtab:hover{border-color:var(--c-primary);color:var(--c-text);}",
      ".lab-subtab.is-active{background:var(--c-primary);border-color:var(--c-primary);color:#fff;}",
      ".lab-subtab.is-done{border-color:var(--c-success);color:var(--c-success);}",
      ".lab-subtab.is-active.is-done{background:var(--c-success);border-color:var(--c-success);color:#fff;}",
      ".lab-split{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-items:start;}",
      ".lab-card{padding:14px 16px;border-radius:11px;background:var(--c-panel);border:1px solid var(--c-border);display:flex;flex-direction:column;gap:10px;}",
      ".lab-card__title{font-size:14px;font-weight:700;color:var(--c-text);}",
      ".lab-kv-bars{display:flex;flex-direction:column;gap:7px;}",
      ".lab-kv-bar{display:grid;grid-template-columns:138px 1fr 56px;align-items:center;gap:8px;font-size:12.5px;}",
      ".lab-kv-bar__name{color:var(--c-text-secondary);}",
      ".lab-kv-bar__val{font-family:var(--font-mono);font-weight:600;text-align:right;color:var(--c-text);}",
      ".lab-cm-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;}",
      ".lab-cm-cell{padding:12px;border-radius:10px;background:var(--c-panel-2);border:1.5px solid var(--c-border);display:flex;flex-direction:column;gap:4px;}",
      ".lab-cm-cell.is-tp{border-color:var(--c-success);background:var(--tint-success);}",
      ".lab-cm-cell.is-fp{border-color:var(--c-error);background:var(--tint-error);}",
      ".lab-cm-cell.is-tn{border-color:var(--c-primary);background:var(--tint-sky);}",
      ".lab-cm-cell.is-fn{border-color:var(--c-warning);background:var(--tint-warning);}",
      ".lab-cm-cell__num{font-family:var(--font-mono);font-size:22px;font-weight:700;color:var(--c-text);}",
      ".lab-cm-cell__lbl{font-size:12px;font-weight:600;color:var(--c-text-secondary);}",
      ".lab-cm-cell__ids{font-family:var(--font-mono);font-size:11px;color:var(--c-text-muted);word-break:break-word;}",
      ".lab-svg-wrap{width:100%;border-radius:10px;background:var(--c-surface);border:1px solid var(--c-border);padding:10px;overflow-x:auto;}",
      ".lab-svg-wrap svg{width:100%;height:auto;display:block;}",
      ".lab-slider-row{display:grid;grid-template-columns:150px 1fr 64px;align-items:center;gap:10px;font-size:13px;}",
      ".lab-slider-row input[type=range]{width:100%;accent-color:var(--c-primary);}",
      ".lab-code-block{margin:0;padding:12px 14px;border-radius:9px;background:var(--c-surface);border:1px solid var(--c-border);font-family:var(--font-code);font-size:12.5px;line-height:1.65;color:var(--c-text);overflow-x:auto;white-space:pre;}",
      ".lab-code-line{display:block;padding:1px 6px;border-radius:4px;}",
      ".lab-code-line.is-trace{background:var(--tint-warning);border-left:3px solid var(--c-warning);}",
      ".lab-code-line.is-miss{background:var(--tint-error);border-left:3px solid var(--c-error);}",
      ".lab-pii-doc{padding:14px 16px;border-radius:10px;background:var(--c-surface);border:1px solid var(--c-border);font-size:14px;line-height:1.85;color:var(--c-text);}",
      ".lab-pii-tok{display:inline-block;padding:1px 7px;margin:0 2px;border-radius:6px;border:1.5px solid var(--c-border-sky);background:var(--tint-sky);color:var(--c-text);font-family:var(--font-mono);font-size:12.5px;cursor:pointer;transition:all 0.14s;}",
      ".lab-pii-tok:hover{border-color:var(--c-primary);}",
      ".lab-pii-tok.is-redacted{background:var(--tint-success);border-color:var(--c-success);color:var(--c-success);font-weight:700;}",
      ".lab-pii-tok.is-exposed{background:var(--tint-error);border-color:var(--c-error);color:var(--c-error);}",
      ".lab-pii-tok.is-safe-warn{background:var(--tint-warning);border-color:var(--c-warning);}",
      ".lab-p2d-item{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:9px;background:var(--c-panel);border:1.5px solid var(--c-border);flex-wrap:wrap;cursor:grab;transition:border-color 0.14s,background 0.14s;}",
      ".lab-p2d-item.is-dragging{opacity:0.55;border-style:dashed;}",
      ".lab-p2d-item.is-ok{border-color:var(--c-success);background:var(--tint-success);}",
      ".lab-p2d-item.is-warn{border-color:var(--c-warning);background:var(--tint-warning);}",
      ".lab-p2d-item.is-error{border-color:var(--c-error);background:var(--tint-error);}",
      ".lab-p2d-code-wrap{flex:1;min-width:190px;display:flex;align-items:center;gap:8px;}",
      ".lab-p2d-indent{display:inline-flex;align-items:center;gap:4px;font-family:var(--font-code);font-size:12.5px;color:var(--c-text);border-left:2px solid var(--c-border-sky);padding-left:8px;}",
      ".lab-sonar-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(52px,1fr));gap:6px;}",
      ".lab-buoy{padding:7px 4px;border-radius:8px;background:var(--c-panel);border:1.5px solid var(--c-border-sky);display:flex;flex-direction:column;align-items:center;gap:2px;font-family:var(--font-mono);transition:all 0.15s;}",
      ".lab-buoy:hover:not(:disabled){border-color:var(--c-primary-hover);background:var(--tint-sky);}",
      ".lab-buoy.is-fog{opacity:0.28;background:var(--c-surface);border-style:dashed;cursor:default;}",
      ".lab-buoy.is-pinged{border-color:var(--c-warning);background:var(--tint-warning);}",
      ".lab-buoy.is-target{border-color:var(--c-success);background:var(--tint-success);}",
      ".lab-buoy__idx{font-size:10px;color:var(--c-text-muted);}",
      ".lab-buoy__val{font-size:13px;font-weight:700;color:var(--c-text);}",
      ".lab-pill{display:inline-flex;align-items:center;padding:3px 9px;border-radius:999px;font-family:var(--font-mono);font-size:11.5px;font-weight:600;background:var(--c-panel-2);color:var(--c-text-secondary);border:1px solid var(--c-border);}",
      ".lab-pill.is-ok{background:var(--tint-success);color:var(--c-success);border-color:var(--c-success);}",
      ".lab-pill.is-error{background:var(--tint-error);color:var(--c-error);border-color:var(--c-error);}",
      ".lab-pill.is-warn{background:var(--tint-warning);color:var(--c-warning);border-color:var(--c-warning);}",
      ".lab-timeline-row{display:grid;grid-template-columns:64px 1fr 90px;align-items:center;gap:8px;font-size:12.5px;}",
      ".lab-timeline-track{height:18px;border-radius:6px;background:var(--c-panel-2);position:relative;overflow:hidden;display:flex;}",
      ".lab-tl-seg{height:100%;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;}",
      ".lab-tl-seg--hs{background:#c99b49;}",
      ".lab-tl-seg--data{background:#3b78b8;}",
      ".lab-tl-seg--retx{background:#cf6b7a;}",
      ".lab-tl-seg--udp{background:#368f86;}",
      ".lab-check-row{display:flex;align-items:flex-start;gap:8px;font-size:13px;color:var(--c-text);cursor:pointer;padding:6px 8px;border-radius:8px;background:var(--c-panel-2);border:1px solid var(--c-border);}",
      ".lab-check-row input{margin-top:3px;accent-color:var(--c-primary);}",
      "[data-theme='light'] .lab-gate,[data-theme='light'] .lab-socratic,[data-theme='light'] .lab-breakpoint,[data-theme='light'] .lab-card,[data-theme='light'] .lab-p2d-item,[data-theme='light'] .lab-buoy{background:#f8fafc;border-color:#cbd5e1;}",
      "[data-theme='light'] .lab-svg-wrap,[data-theme='light'] .lab-code-block,[data-theme='light'] .lab-pii-doc{background:#ffffff;border-color:#cbd5e1;color:#0f172a;}",
      "[data-theme='light'] .lab-cm-cell,[data-theme='light'] .lab-breakpoint__col,[data-theme='light'] .lab-socratic__item,[data-theme='light'] .lab-check-row{background:#ffffff;border-color:#cbd5e1;}",
      "[data-theme='light'] .lab-subtab{background:#f8fafc;border-color:#cbd5e1;color:#475569;}",
      "[data-theme='light'] .lab-subtab.is-active{background:#0284c7;border-color:#0284c7;color:#ffffff;}",
      "[data-theme='light'] .lab-breakpoint__title,[data-theme='light'] .lab-breakpoint__col.is-reality strong{color:#0f766e;}",
      "[data-theme='light'] .lab-breakpoint__col.is-reality{background:#f0fdfa;border-color:#14b8a6;}",
      "@media (max-width:780px){.lab-split,.lab-breakpoint__grid,.lab-cm-grid{grid-template-columns:1fr;}.lab-slider-row{grid-template-columns:115px 1fr 56px;}.lab-kv-bar{grid-template-columns:110px 1fr 48px;}}"
    ].join("\n");
    doc.head.appendChild(style);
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

  /* ============================================================
     SHARED INTERACTIVE SCAFFOLDING LAYER
     1. createPredictGate(opts)
     2. createAdaptiveParsons2D(opts)
     3. createSocraticHintWidget(stepsOrOpts)
     4. createBreakpointBox(opts)
     ============================================================ */

  /**
   * Soft-locks a Run/Execute action until the learner commits a quick prediction.
   * Compares prediction vs actual with zero penalty.
   */
  function createPredictGate(opts) {
    var doc = global.document;
    var state = opts.state || { selected: "", committed: false, actualRevealed: false };
    var wrap = doc.createElement("div");
    wrap.className = "lab-gate" + (state.committed ? " is-committed" : "");

    function render() {
      var choices = opts.choices || [];
      var choicesHtml = choices.map(function (ch) {
        var sel = state.selected === ch.value;
        return (
          '<button type="button" class="lab-choice' + (sel ? " is-selected" : "") + '"' +
          ' data-pg-val="' + escHtml(ch.value) + '"' + (state.committed ? " disabled" : "") + ">" +
            escHtml(ch.label) +
          "</button>"
        );
      }).join("");

      var compareHtml = "";
      if (state.committed && state.actualRevealed) {
        var isMatch = typeof opts.isMatch === "function"
          ? opts.isMatch(state.selected)
          : (state.selected === opts.correctValue);
        var selLabel = state.selected;
        for (var i = 0; i < choices.length; i++) {
          if (choices[i].value === state.selected) {
            selLabel = choices[i].label;
            break;
          }
        }
        compareHtml =
          '<div class="lab-gate__compare ' + (isMatch ? "is-match" : "is-diff") + '" aria-live="polite">' +
            "<strong>" + (isMatch ? "Dự đoán trùng khớp với thực tế!" : "Dự đoán khác thực tế (không trừ điểm — đây chính là điểm học giá trị nhất):") + "</strong><br>" +
            "<span>Bạn dự đoán: </span><code class=\"lab-code\">" + escHtml(selLabel) + "</code><br>" +
            "<span>Thực tế khi chạy: </span>" + escHtml(opts.actualText || "") +
          "</div>";
      } else if (state.committed) {
        compareHtml =
          '<div class="lab-gate__compare" aria-live="polite">' +
            "Đã khóa dự đoán (không trừ điểm). Nút <strong>" + escHtml(opts.unlockLabel || "Chạy kiểm chứng") + "</strong> đã mở khóa — hãy bấm để đối chiếu với thực tế!" +
          "</div>";
      }

      wrap.className = "lab-gate" + (state.committed ? " is-committed" : "");
      wrap.innerHTML =
        '<div class="lab-gate__head">' +
          '<div class="lab-label">' + escHtml(opts.title || "Dự đoán nhanh trước khi chạy") + "</div>" +
          '<span class="lab-gate__badge">' + (state.committed ? "Đã mở khóa nút chạy" : "Chưa khóa dự đoán") + "</span>" +
        "</div>" +
        '<p class="lab-hint">' + escHtml(opts.prompt || "") + "</p>" +
        '<div class="lab-gate__choices">' + choicesHtml + "</div>" +
        '<div class="lab-actions">' +
          (!state.committed
            ? '<button type="button" class="lab-btn lab-btn--primary lab-btn--sm" data-pg-commit' + (!state.selected ? " disabled" : "") + ">Khóa dự đoán để mở nút chạy</button>"
            : '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-pg-reset>Đổi dự đoán khác</button>') +
        "</div>" +
        compareHtml;

      var cBtns = wrap.querySelectorAll("[data-pg-val]");
      for (var j = 0; j < cBtns.length; j++) {
        cBtns[j].addEventListener("click", function () {
          if (state.committed) return;
          state.selected = this.getAttribute("data-pg-val");
          render();
        });
      }
      var commitBtn = wrap.querySelector("[data-pg-commit]");
      if (commitBtn) {
        commitBtn.addEventListener("click", function () {
          if (!state.selected) return;
          state.committed = true;
          render();
          if (typeof opts.onCommit === "function") opts.onCommit(state.selected);
        });
      }
      var resetBtn = wrap.querySelector("[data-pg-reset]");
      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          state.committed = false;
          state.actualRevealed = false;
          render();
          if (typeof opts.onReset === "function") opts.onReset();
        });
      }
    }

    render();
    return {
      el: wrap,
      isCommitted: function () { return Boolean(state.committed); },
      revealActual: function () {
        state.actualRevealed = true;
        render();
      },
      refresh: render
    };
  }

  /**
   * 3-level progressive Socratic hint widget: 'Cần gợi ý? 1/3 -> 2/3 -> 3/3'
   * Guides learner without giving the direct final answer.
   */
  function createSocraticHintWidget(stepsOrOpts) {
    var doc = global.document;
    var isArr = Array.isArray(stepsOrOpts);
    var steps = isArr ? stepsOrOpts : (stepsOrOpts.steps || []);
    var state = (!isArr && stepsOrOpts.state) ? stepsOrOpts.state : { level: 0, collapsed: false };
    var title = (!isArr && stepsOrOpts.title) ? stepsOrOpts.title : "Gợi ý từng bước (không trừ điểm)";

    var wrap = doc.createElement("div");
    wrap.className = "lab-socratic";

    function render() {
      var total = steps.length || 3;
      var btnLabel = "Cần gợi ý? (1/" + total + ")";
      if (state.level === 1 && total >= 2) btnLabel = "Cần thêm gợi ý? (1/" + total + " -> 2/" + total + ")";
      else if (state.level === 2 && total >= 3) btnLabel = "Xem gợi ý cuối (2/" + total + " -> 3/" + total + ")";
      else if (state.level >= total) btnLabel = "Đã mở đủ " + total + "/" + total + " gợi ý";

      var listHtml = "";
      if (state.level > 0 && !state.collapsed) {
        var items = [];
        for (var i = 0; i < Math.min(state.level, steps.length); i++) {
          items.push(
            '<div class="lab-socratic__item">' +
              '<span class="lab-socratic__lvl">Mức ' + (i + 1) + "/" + total + "</span>" +
              escHtml(steps[i]) +
            "</div>"
          );
        }
        listHtml = '<div class="lab-socratic__list">' + items.join("") + "</div>";
      }

      wrap.innerHTML =
        '<div class="lab-socratic__head">' +
          '<span class="lab-hint">' + escHtml(title) + "</span>" +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-soc-next' + (state.level >= total ? " disabled" : "") + ">" + escHtml(btnLabel) + "</button>" +
            (state.level > 0
              ? '<button type="button" class="lab-btn lab-btn--secondary lab-btn--sm" data-soc-toggle>' + (state.collapsed ? "Hiện gợi ý" : "Thu gọn") + "</button>"
              : "") +
          "</div>" +
        "</div>" +
        listHtml;

      var nextBtn = wrap.querySelector("[data-soc-next]");
      if (nextBtn) {
        nextBtn.addEventListener("click", function () {
          if (state.level < total) {
            state.level++;
            state.collapsed = false;
            render();
          }
        });
      }
      var togBtn = wrap.querySelector("[data-soc-toggle]");
      if (togBtn) {
        togBtn.addEventListener("click", function () {
          state.collapsed = !state.collapsed;
          render();
        });
      }
    }

    render();
    return { el: wrap, refresh: render };
  }

  /**
   * Reveals 'Cách hiểu quen thuộc -> Điểm dễ hiểu nhầm -> Bản chất thật' after completing a lab challenge.
   */
  function createBreakpointBox(opts) {
    var doc = global.document;
    var wrap = doc.createElement("div");
    if (!opts || !opts.unlocked) {
      wrap.className = "lab-hint";
      wrap.textContent = opts && opts.lockedText
        ? opts.lockedText
        : "Hoàn thành thử thách phía trên để mở hộp đối chiếu bản chất: Cách hiểu quen thuộc -> Điểm dễ hiểu nhầm -> Bản chất thật.";
      return { el: wrap };
    }

    wrap.className = "lab-breakpoint";
    wrap.innerHTML =
      '<div class="lab-breakpoint__title">' + escHtml(opts.title || "Soi chiếu bản chất vừa khám phá") + "</div>" +
      '<div class="lab-breakpoint__grid">' +
        '<div class="lab-breakpoint__col">' +
          "<strong>1. Cách hiểu quen thuộc</strong>" +
          "<span>" + escHtml(opts.familiar || "") + "</span>" +
        "</div>" +
        '<div class="lab-breakpoint__col">' +
          "<strong>2. Điểm dễ hiểu nhầm</strong>" +
          "<span>" + escHtml(opts.misread || "") + "</span>" +
        "</div>" +
        '<div class="lab-breakpoint__col is-reality">' +
          "<strong>3. Bản chất thật</strong>" +
          "<span>" + escHtml(opts.reality || "") + "</span>" +
        "</div>" +
      "</div>";
    return { el: wrap };
  }

  /**
   * Adaptive 2D Parsons Problem:
   * - Drag-and-drop AND button reorder (Lên / Xuống)
   * - Indentation left/right controls (Thụt trái / Thụt phải), validating BOTH order and indent
   * - Distractor removal & restoration with specific diagnostic feedback per distractor
   * - Adaptive helper unlocked after 2 failed attempts (zero penalty)
   */
  function createAdaptiveParsons2D(opts) {
    var doc = global.document;
    var blockMap = {};
    for (var b = 0; b < opts.blocks.length; b++) {
      blockMap[opts.blocks[b].id] = opts.blocks[b];
    }

    var state = opts.state || {
      active: opts.initialOrder.map(function (id) {
        return { id: id, indent: typeof blockMap[id].initialIndent === "number" ? blockMap[id].initialIndent : 1 };
      }),
      trash: [],
      itemStates: {},
      attempts: 0,
      solved: false,
      helperUsed: false,
      fbClass: "is-info",
      fbText: opts.introText || "Kéo thả hoặc dùng nút Lên/Xuống và Thụt trái/Thụt phải để sắp đúng thứ tự + mức thụt lề, đồng thời loại bỏ các khối nhiễu."
    };

    var wrap = doc.createElement("div");
    wrap.className = "lab-section";
    var dragFromIdx = -1;

    function runCheck() {
      state.itemStates = {};
      var act = state.active;

      // 1. Check distractors first with specific diagnostic feedback
      var foundDistractors = [];
      for (var i = 0; i < act.length; i++) {
        var blk = blockMap[act[i].id];
        if (blk && blk.isDistractor) {
          state.itemStates[blk.id] = "is-error";
          foundDistractors.push(blk);
        }
      }
      if (foundDistractors.length > 0) {
        state.attempts++;
        state.fbClass = "is-error";
        var d0 = foundDistractors[0];
        state.fbText = "Phát hiện khối nhiễu (" + d0.code + "): " + d0.distractorFeedback +
          (foundDistractors.length > 1 ? " (Còn tổng cộng " + foundDistractors.length + " khối nhiễu cần loại bỏ)." : "");
        return;
      }

      // 2. Check missing solution blocks
      var solIds = opts.solutionIds;
      if (act.length < solIds.length) {
        state.attempts++;
        state.fbClass = "is-warn";
        state.fbText = "Thuật toán đang thiếu khối lệnh (hiện có " + act.length + "/" + solIds.length + " khối). Hãy khôi phục khối bị loại nhầm từ danh sách bên dưới.";
        return;
      }

      // 3. Check order AND indentation
      var firstOrderErr = -1;
      var firstIndentErr = -1;
      for (var k = 0; k < solIds.length; k++) {
        var entry = act[k];
        var expectedId = solIds[k];
        var expectedBlk = blockMap[expectedId];
        if (entry.id !== expectedId) {
          state.itemStates[entry.id] = "is-warn";
          if (firstOrderErr === -1) firstOrderErr = k;
        } else if (entry.indent !== expectedBlk.correctIndent) {
          state.itemStates[entry.id] = "is-warn";
          if (firstIndentErr === -1) firstIndentErr = k;
        } else {
          state.itemStates[entry.id] = "is-ok";
        }
      }

      if (firstOrderErr === -1 && firstIndentErr === -1) {
        state.solved = true;
        state.fbClass = "is-ok";
        state.fbText = opts.successText || "Hoàn hảo! Cả thứ tự dòng lệnh lẫn mức thụt lề 2D đều chuẩn xác và đã loại sạch toàn bộ khối nhiễu!";
        if (typeof opts.onSolved === "function") opts.onSolved();
        return;
      }

      state.attempts++;
      state.fbClass = "is-warn";
      if (firstOrderErr !== -1) {
        var needBlk = blockMap[solIds[firstOrderErr]];
        state.fbText = "Sai thứ tự tại dòng số " + (firstOrderErr + 1) + " (không trừ điểm). " +
          (needBlk.orderHint || "Hãy kiểm tra lại dòng nào cần chạy trước ở bước này.");
      } else {
        var indEntry = act[firstIndentErr];
        var indBlk = blockMap[indEntry.id];
        var dir = indEntry.indent < indBlk.correctIndent ? "Thụt phải thêm" : "Thụt trái bớt";
        state.fbText = "Đúng thứ tự nhưng sai mức thụt lề tại dòng số " + (firstIndentErr + 1) + " (" + indBlk.code + "): đang ở mức " +
          indEntry.indent + ", cần mức " + indBlk.correctIndent + " (" + dir + "). " + (indBlk.indentHint || "");
      }
    }

    function applyAdaptiveHelp() {
      // Adaptive helper: remove 1 distractor if still present; otherwise fix the first misplaced block's position or indent
      for (var i = 0; i < state.active.length; i++) {
        var blk = blockMap[state.active[i].id];
        if (blk && blk.isDistractor) {
          var removed = state.active.splice(i, 1)[0];
          state.trash.push(removed);
          state.helperUsed = true;
          state.itemStates = {};
          state.fbClass = "is-info";
          state.fbText = "Hỗ trợ thích ứng đã gỡ bớt 1 khối nhiễu (" + blk.code + ") xuống mục đã loại bỏ. Hãy kiểm tra tiếp các khối còn lại!";
          return;
        }
      }
      var solIds = opts.solutionIds;
      for (var k = 0; k < solIds.length; k++) {
        var wantId = solIds[k];
        var wantBlk = blockMap[wantId];
        if (!state.active[k] || state.active[k].id !== wantId) {
          // Find wantId in active or trash
          var foundIdx = -1;
          for (var m = 0; m < state.active.length; m++) {
            if (state.active[m].id === wantId) { foundIdx = m; break; }
          }
          var movedObj = null;
          if (foundIdx !== -1) {
            movedObj = state.active.splice(foundIdx, 1)[0];
          } else {
            for (var t = 0; t < state.trash.length; t++) {
              if (state.trash[t].id === wantId) { movedObj = state.trash.splice(t, 1)[0]; break; }
            }
          }
          if (movedObj) {
            movedObj.indent = wantBlk.correctIndent;
            state.active.splice(k, 0, movedObj);
            state.helperUsed = true;
            state.itemStates = {};
            state.itemStates[wantId] = "is-ok";
            state.fbClass = "is-info";
            state.fbText = "Hỗ trợ thích ứng đã đặt chuẩn dòng số " + (k + 1) + " (" + wantBlk.code + ", thụt lề mức " + wantBlk.correctIndent + "). Hãy sắp tiếp phần còn lại!";
            return;
          }
        } else if (state.active[k].indent !== wantBlk.correctIndent) {
          state.active[k].indent = wantBlk.correctIndent;
          state.helperUsed = true;
          state.itemStates = {};
          state.itemStates[wantId] = "is-ok";
          state.fbClass = "is-info";
          state.fbText = "Hỗ trợ thích ứng đã căn lại thụt lề cho dòng số " + (k + 1) + " về mức " + wantBlk.correctIndent + ".";
          return;
        }
      }
    }

    function render() {
      var listHtml = state.active.map(function (entry, idx) {
        var blk = blockMap[entry.id];
        var st = state.itemStates[entry.id] || "";
        var padLeft = Math.max(0, entry.indent - 1) * 20;
        return (
          '<div class="lab-p2d-item ' + st + '" draggable="true" data-p2d-idx="' + idx + '">' +
            '<div class="lab-p2d-code-wrap">' +
              '<span class="lab-parsons-num">' + (idx + 1) + "</span>" +
              '<span class="lab-p2d-indent" style="margin-left:' + padLeft + 'px">' +
                '<small class="lab-hint" style="margin-right:4px">L' + entry.indent + "</small>" +
                "<code>" + escHtml(blk.code) + "</code>" +
              "</span>" +
            "</div>" +
            '<div class="lab-parsons-btns">' +
              '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-p2d-act="up" data-idx="' + idx + '"' + (idx === 0 ? " disabled" : "") + ">Lên</button>" +
              '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-p2d-act="down" data-idx="' + idx + '"' + (idx === state.active.length - 1 ? " disabled" : "") + ">Xuống</button>" +
              '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-p2d-act="outdent" data-idx="' + idx + '"' + (entry.indent <= 1 ? " disabled" : "") + ">Thụt trái</button>" +
              '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-p2d-act="indent" data-idx="' + idx + '"' + (entry.indent >= 4 ? " disabled" : "") + ">Thụt phải</button>" +
              '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-p2d-act="remove" data-idx="' + idx + '">Loại bỏ</button>' +
            "</div>" +
          "</div>"
        );
      }).join("");

      var trashHtml = state.trash.length
        ? '<div class="lab-parsons-trash">' +
            '<div class="lab-label">Khối đã loại bỏ (' + state.trash.length + "):</div>" +
            state.trash.map(function (entry, idx) {
              return (
                '<div class="lab-parsons-item is-removed">' +
                  '<code class="lab-parsons-code">' + escHtml(blockMap[entry.id].code) + "</code>" +
                  '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-p2d-restore="' + idx + '">Khôi phục</button>' +
                "</div>"
              );
            }).join("") +
          "</div>"
        : "";

      var showHelper = state.attempts >= 2 && !state.solved;

      wrap.innerHTML =
        '<div class="lab-parsons-wrap">' +
          (opts.headerLines && opts.headerLines.length
            ? '<pre class="lab-parsons-fixed">' + escHtml(opts.headerLines.join("\n")) + "</pre>"
            : "") +
          '<div class="lab-parsons-list" aria-label="Danh sách khối lệnh 2D">' + listHtml + "</div>" +
          (opts.footerLines && opts.footerLines.length
            ? '<pre class="lab-parsons-fixed">' + escHtml(opts.footerLines.join("\n")) + "</pre>"
            : "") +
          trashHtml +
        "</div>" +
        '<div class="lab-actions">' +
          '<button type="button" class="lab-btn lab-btn--primary" data-p2d-check>Kiểm tra thứ tự & thụt lề</button>' +
          (showHelper
            ? '<button type="button" class="lab-btn lab-btn--ghost" data-p2d-help>Bật hỗ trợ ghép khối (gợi ý 1 bước)</button>'
            : "") +
          '<button type="button" class="lab-btn lab-btn--secondary" data-p2d-reset>Đặt lại</button>' +
        "</div>" +
        '<div class="lab-feedback ' + state.fbClass + '" aria-live="polite">' + escHtml(state.fbText) + "</div>";

      var actBtns = wrap.querySelectorAll("[data-p2d-act]");
      for (var i = 0; i < actBtns.length; i++) {
        actBtns[i].addEventListener("click", function () {
          var act = this.getAttribute("data-p2d-act");
          var idx = parseInt(this.getAttribute("data-idx"), 10);
          if (act === "up" && idx > 0) {
            var tmp = state.active[idx - 1]; state.active[idx - 1] = state.active[idx]; state.active[idx] = tmp;
          } else if (act === "down" && idx < state.active.length - 1) {
            var tmp2 = state.active[idx + 1]; state.active[idx + 1] = state.active[idx]; state.active[idx] = tmp2;
          } else if (act === "outdent" && state.active[idx].indent > 1) {
            state.active[idx].indent--;
          } else if (act === "indent" && state.active[idx].indent < 4) {
            state.active[idx].indent++;
          } else if (act === "remove") {
            state.trash.push(state.active.splice(idx, 1)[0]);
          }
          state.itemStates = {};
          render();
        });
      }

      // Drag and drop reordering
      var items = wrap.querySelectorAll(".lab-p2d-item");
      for (var d = 0; d < items.length; d++) {
        items[d].addEventListener("dragstart", function () {
          dragFromIdx = parseInt(this.getAttribute("data-p2d-idx"), 10);
          this.classList.add("is-dragging");
        });
        items[d].addEventListener("dragend", function () {
          this.classList.remove("is-dragging");
          dragFromIdx = -1;
        });
        items[d].addEventListener("dragover", function (e) {
          e.preventDefault();
        });
        items[d].addEventListener("drop", function (e) {
          e.preventDefault();
          var toIdx = parseInt(this.getAttribute("data-p2d-idx"), 10);
          if (dragFromIdx >= 0 && dragFromIdx !== toIdx) {
            var moved = state.active.splice(dragFromIdx, 1)[0];
            state.active.splice(toIdx, 0, moved);
            state.itemStates = {};
            render();
          }
        });
      }

      var restBtns = wrap.querySelectorAll("[data-p2d-restore]");
      for (var j = 0; j < restBtns.length; j++) {
        restBtns[j].addEventListener("click", function () {
          var rIdx = parseInt(this.getAttribute("data-p2d-restore"), 10);
          state.active.push(state.trash.splice(rIdx, 1)[0]);
          state.itemStates = {};
          render();
        });
      }

      wrap.querySelector("[data-p2d-check]").addEventListener("click", function () {
        runCheck();
        render();
        if (typeof opts.onAfterCheck === "function") opts.onAfterCheck(state.solved);
      });

      var helpBtn = wrap.querySelector("[data-p2d-help]");
      if (helpBtn) {
        helpBtn.addEventListener("click", function () {
          applyAdaptiveHelp();
          render();
        });
      }

      wrap.querySelector("[data-p2d-reset]").addEventListener("click", function () {
        state.active = opts.initialOrder.map(function (id) {
          return { id: id, indent: typeof blockMap[id].initialIndent === "number" ? blockMap[id].initialIndent : 1 };
        });
        state.trash = [];
        state.itemStates = {};
        state.solved = false;
        state.fbClass = "is-info";
        state.fbText = opts.introText || "Đã đặt lại. Hãy sắp đúng thứ tự, mức thụt lề và loại bỏ các khối nhiễu.";
        render();
      });
    }

    render();
    return { el: wrap, state: state, refresh: render };
  }

  /* ---------- Shared Shell Builder ---------- */

  function createLabShell(container, cfg) {
    ensureLabStyles();
    var box = global.document.createElement("section");
    box.className = "lab-box";
    box.setAttribute("data-lab-chapter", cfg.chapterId);
    box.setAttribute("data-lab-mode", cfg.mode);
    box.setAttribute("aria-label", cfg.title);

    var tabsHtml = cfg.tabs.map(function (t) {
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
    var cleanupFn = null;

    function activateTab(tabId) {
      if (typeof cleanupFn === "function") {
        try { cleanupFn(); } catch (e) {}
        cleanupFn = null;
      }
      for (var i = 0; i < tabButtons.length; i++) {
        var btn = tabButtons[i];
        var isAct = btn.getAttribute("data-tab-id") === tabId;
        btn.classList.toggle("is-active", isAct);
        btn.setAttribute("aria-selected", isAct ? "true" : "false");
      }
      panel.setAttribute("data-active-tab", tabId);
      var res = cfg.onTabChange(tabId, panel);
      if (typeof res === "function") cleanupFn = res;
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
      activateTab: activateTab,
      destroy: function () {
        if (typeof cleanupFn === "function") {
          try { cleanupFn(); } catch (e) {}
          cleanupFn = null;
        }
      }
    };
  }

  /* ============================================================
     LAB 1 (CHƯƠNG 1): EXCEL, MAIL MERGE & THỰC HÀNH VĂN PHÒNG + AI
     ============================================================ */

  function mountChapter1Lab(container, ctx) {
    var isOcean = ctx.mode === "ocean";
    var lid = String(ctx.lessonId || "").toLowerCase();
    if (lid === "ch1-08") {
      return mountPowerPointSlideLab(container, ctx, isOcean);
    }
    var defaultTab = "excel";
    if (lid === "ch1-04") defaultTab = "mailmerge";
    else if (lid === "ch1-09" || lid === "ch1-10" || lid === "ch1-11" || lid === "ch1-12" || lid.indexOf("office-ai") !== -1) {
      defaultTab = "office-ai";
    }

    var copy = isOcean ? {
      eyebrow: "Thực hành tương tác ngay • Chặng 1",
      title: "Phòng Thí Nghiệm Bảng Tính Khảo Sát, Trộn Thư & Trợ Lý AI",
      subtitle: "Kiểm chứng địa chỉ ô $A$1, hàm IF/VLOOKUP, mã trường Mail Merge và quy trình kiểm toán công thức, dữ liệu bẩn, ẩn thông tin nhạy cảm khi dùng AI.",
      personCol: "Học viên khảo sát",
      people: ["Nguyễn Minh An", "Trần Bảo Châu", "Lê Quốc Dũng", "Phạm Thu Hà"],
      batchLabels: ["Chuyến 1", "Chuyến 1", "Chuyến 2", "Chuyến 2"],
      letterTitle: "CHỨNG NHẬN HOÀN THÀNH KHẢO SÁT VÙNG NƯỚC NÔNG",
      letterOrg: "Trung tâm Nghiên cứu & Khảo sát Hải dương Học",
      letterLine: "Kính gửi học viên",
      dateLabel: "Ngày cấp chứng nhận",
      fundLabel: "Kinh phí hỗ trợ khảo sát",
      officeAiUnit: "Hồ sơ trạm khảo sát",
      deptName: "Khảo sát",
      deptDirty: "Khảo sát "
    } : {
      eyebrow: "Thực hành tương tác ngay • Chương 1",
      title: "Sandbox Excel, Mail Merge & Thực Hành Văn Phòng Với AI",
      subtitle: "Kiểm chứng địa chỉ tuyệt đối $A$1, hàm điều kiện IF/VLOOKUP, mã trường Alt+F9 và làm chủ 3 nhiệm vụ kiểm toán công thức, làm sạch dữ liệu, bảo mật PII với AI.",
      personCol: "Họ và tên sinh viên",
      people: ["Nguyễn Minh An", "Trần Bảo Châu", "Lê Quốc Dũng", "Phạm Thu Hà"],
      batchLabels: ["Đợt 1", "Đợt 1", "Đợt 2", "Đợt 2"],
      letterTitle: "GIẤY XÁC NHẬN HỌC BỔNG KHUYẾN KHÍCH HỌC TẬP",
      letterOrg: "Phòng Đào tạo Đại học • Khoa Công nghệ Thông tin",
      letterLine: "Kính gửi sinh viên",
      dateLabel: "Ngày ký quyết định",
      fundLabel: "Mức học bổng được duyệt",
      officeAiUnit: "Phòng ban doanh nghiệp",
      deptName: "Kinh doanh",
      deptDirty: "Kinh doanh "
    };

    var excelState = {
      scenario: "abs",
      formulaAbs: "=B2*C1",
      formulaIf: '=IF(D2>=5,"Đạt","Chưa đạt")'
    };

    var mailState = {
      dateCode: "{ MERGEFIELD Ngay_Cap }",
      moneyCode: "{ MERGEFIELD Kinh_Phi }",
      checked: false
    };

    function dragFormula(formula, dr) {
      return formula.replace(/(\$?)([A-Z]+)(\$?)(\d+)/gi, function (_, cLock, col, rLock, rowStr) {
        var rNum = parseInt(rowStr, 10);
        var nextRow = rLock === "$" ? rNum : (rNum + dr);
        return cLock + col.toUpperCase() + rLock + nextRow;
      });
    }

    function evalAbsRow(formula, rowIdx) {
      var bVals = [7.0, 8.0, 6.5, 7.5];
      var cells = { B1: "Điểm gốc", C1: 1.2 };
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
      var rows = [
        { b: 7.5, c: 8.5, d: 8.0 },
        { b: 3.5, c: 7.5, d: 5.5 },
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

      if (/^=IF\(AND\(D\d+>=5,MIN\(B\d+:C\d+\)>=4\),".+",".+?"\)$/.test(upper)) {
        var okBoth = r.d >= 5 && Math.min(r.b, r.c) >= 4;
        return { dragged: dragged, value: okBoth ? "Đạt" : "Chưa đạt", isError: false, mode: "if_and" };
      }
      if (/^=IF\(D\d+>=5,".+",".+?"\)$/.test(upper)) {
        var okSimple = r.d >= 5;
        return { dragged: dragged, value: okSimple ? "Đạt" : "Chưa đạt", isError: rowIdx === 1, mode: "if_simple" };
      }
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

    /* ============================================================
       TAB 3 (CHƯƠNG 1): THỰC HÀNH VĂN PHÒNG & AI (3 NHIỆM VỤ)
       ============================================================ */

    var officeAiState = {
      mission: "m1", // "m1" | "m2" | "m3"
      m1Idx: 0,
      m1Solved: {},
      m1Gates: [
        { selected: "", committed: false, actualRevealed: false },
        { selected: "", committed: false, actualRevealed: false },
        { selected: "", committed: false, actualRevealed: false },
        { selected: "", committed: false, actualRevealed: false }
      ],
      m1Inputs: [
        "=B2*E1",
        "=VLOOKUP(C2,$G$2:$H$5,2,FALSE)",
        '=IF_BOTH(D2>=5, B2>=4, "Đạt", "Chưa đạt")',
        '=COUNTIF(B2:B6,"' + copy.deptName + '")'
      ],
      m1Tested: [false, false, false, false],
      m1Hints: [{ level: 0, collapsed: false }, { level: 0, collapsed: false }, { level: 0, collapsed: false }, { level: 0, collapsed: false }],

      m2Clean: { dedup: false, dates: false, blanks: false, outlier: false },
      m2Cgse: { c: "vague", g: "vague", s: "vague", e: "vague" },
      m2Compared: false,
      m2Done: false,
      m2Hint: { level: 0, collapsed: false },

      m3Redacted: {},
      m3CheckedPii: false,
      m3PiiPassed: false,
      m3BulletPick: "",
      m3FixPick: "",
      m3SlideChecked: false,
      m3Done: false,
      m3Hint: { level: 0, collapsed: false }
    };

    var m1Cases = [
      {
        id: "lock",
        title: "Lỗi 1/4: AI quên khóa địa chỉ tuyệt đối ($)",
        aiPrompt: 'Người dùng hỏi AI: "Viết công thức cột C lấy Điểm/Doanh thu cột B nhân hệ số 1.15 ở ô E1 rồi kéo xuống."',
        aiFormula: "=B2*E1",
        fixPreset: "=B2*$E$1",
        predictPrompt: "AI vừa sinh công thức =B2*E1. Nếu bạn dán vào C2 rồi kéo xuống C3, C4, C5 (khi ô E2..E4 chứa chữ ghi chú), điều gì xảy ra ở dòng 3?",
        predictChoices: [
          { value: "ok", label: "Cả 4 dòng đều nhân đúng với 1.15 vì Excel tự hiểu E1 là hệ số cố định." },
          { value: "shift", label: "Dòng 2 đúng, nhưng từ dòng 3 ô E1 trượt thành E2, E3, E4 (chứa chữ) gây lỗi #VALUE!." },
          { value: "zero", label: "Tất cả 4 dòng đều trả về 0." }
        ],
        correctPredict: "shift",
        actualSummary: "C2 = B2*E1 = 115.0 (đúng nên rất dễ đánh lừa), nhưng C3 thành =B3*E2 (nhân với chữ) -> #VALUE!.",
        hints: [
          "Quan sát công thức sau khi kéo xuống dòng 3: phần nào đã tự tăng từ 1 lên 2 mà lẽ ra phải đứng yên?",
          "Trong Excel, ký hiệu nào đặt trước tên cột và số hàng để cố định tuyệt đối một ô hệ số?",
          "Thay E1 thành $E$1 (hoặc E$1) trong công thức =B2*... rồi bấm Chạy kiểm chứng."
        ],
        evaluate: function (formula) {
          var rows = [
            { name: copy.people[0], b: 100, note: "Ghi chú 1" },
            { name: copy.people[1], b: 120, note: "Ghi chú 2" },
            { name: copy.people[2], b: 80, note: "Ghi chú 3" },
            { name: copy.people[3], b: 140, note: "Ghi chú 4" }
          ];
          var cells = { E1: 1.15 };
          for (var i = 0; i < 4; i++) {
            cells["B" + (i + 2)] = rows[i].b;
            cells["E" + (i + 2)] = rows[i].note;
          }
          var out = [];
          var okAll = true;
          for (var r = 0; r < 4; r++) {
            var dragged = dragFormula(formula.trim(), r);
            var clean = dragged.replace(/\s+/g, "").toUpperCase();
            var m = clean.match(/^=\$?([A-Z]+)\$?(\d+)\*\$?([A-Z]+)\$?(\d+)$/);
            var val = "#NAME?";
            var err = true;
            if (m) {
              var v1 = cells[m[1] + m[2]];
              var v2 = cells[m[3] + m[4]];
              if (typeof v1 === "number" && typeof v2 === "number") {
                val = formatDec(v1 * v2, 1);
                err = false;
              } else {
                val = "#VALUE!";
              }
            }
            if (err) okAll = false;
            out.push({ row: r + 2, name: rows[r].name, b: rows[r].b, extra: rows[r].note, dragged: dragged, val: val, err: err });
          }
          var solved = okAll && /\$E\$1|E\$1/i.test(formula);
          return {
            headers: ["Hàng", copy.personCol, "B: Giá trị gốc", "E: Ô E1=1.15 / Ghi chú", "Công thức kéo", "Kết quả cột C"],
            rows: out,
            solved: solved,
            msg: solved
              ? "Chuẩn xác! Khóa $E$1 giữ cố định hệ số 1.15 trên toàn bộ 4 dòng."
              : "Vẫn còn lỗi tham chiếu khi kéo xuống. Hãy thêm dấu $ khóa ô E1 (ví dụ: =B2*$E$1)."
          };
        }
      },
      {
        id: "vlookup-false",
        title: "Lỗi 2/4: AI dùng VLOOKUP(..., FALSE) trên dải điểm liên tục",
        aiPrompt: 'Người dùng hỏi AI: "Tra xếp loại từ bảng mốc G2:H5 (0: Yếu, 5.0: Trung bình, 6.5: Khá, 8.0: Giỏi) cho cột điểm C."',
        aiFormula: "=VLOOKUP(C2,$G$2:$H$5,2,FALSE)",
        fixPreset: "=VLOOKUP(C2,$G$2:$H$5,2,TRUE)",
        predictPrompt: "Công thức AI đặt tham số cuối là FALSE (khớp chính xác). Khi tra điểm lẻ 7.4 hoặc 5.8 trong bảng mốc [0, 5.0, 6.5, 8.0], kết quả là gì?",
        predictChoices: [
          { value: "approx", label: "Tự làm tròn về 6.5 (Khá) và 5.0 (Trung bình)." },
          { value: "na", label: "Báo lỗi #N/A vì không có dòng nào trong bảng mốc bằng đúng 7.4 hay 5.8." },
          { value: "gioi", label: "Trả về mốc cao nhất (Giỏi)." }
        ],
        correctPredict: "na",
        actualSummary: "Cả 4 điểm lẻ (7.4, 5.8, 8.5, 4.2) đều trả về #N/A vì tham số FALSE đòi khớp tuyệt đối từng chữ số.",
        hints: [
          "Xem lại ý nghĩa của tham số thứ 4 trong VLOOKUP(giá_trị, bảng_tra, cột, kiểu_khớp).",
          "FALSE (0) chỉ dùng cho mã định danh chính xác (như MSSV, mã sản phẩm). Với thang điểm tăng dần liên tục ta cần khớp gần đúng.",
          "Đổi FALSE ở cuối công thức thành TRUE (hoặc 1) để tra mốc lớn nhất <= điểm."
        ],
        evaluate: function (formula) {
          var table = [{ min: 0, lbl: "Yếu" }, { min: 5.0, lbl: "Trung bình" }, { min: 6.5, lbl: "Khá" }, { min: 8.0, lbl: "Giỏi" }];
          var data = [
            { name: copy.people[0], c: 7.4, expect: "Khá" },
            { name: copy.people[1], c: 5.8, expect: "Trung bình" },
            { name: copy.people[2], c: 8.5, expect: "Giỏi" },
            { name: copy.people[3], c: 4.2, expect: "Yếu" }
          ];
          var out = [];
          var okAll = true;
          for (var i = 0; i < 4; i++) {
            var dragged = dragFormula(formula.trim(), i);
            var clean = dragged.replace(/\s+/g, "").toUpperCase();
            var m = clean.match(/^=VLOOKUP\(C\d+,(\$?)G(\$?)(\d+):(\$?)H(\$?)(\d+),2,(TRUE|FALSE|1|0)\)$/);
            var val = "#NAME?";
            var err = true;
            if (m) {
              var sRow = parseInt(m[3], 10);
              var approx = m[7] === "TRUE" || m[7] === "1";
              var sub = table.slice(Math.max(0, sRow - 2));
              if (!approx) {
                var exactFound = null;
                for (var j = 0; j < sub.length; j++) if (sub[j].min === data[i].c) exactFound = sub[j].lbl;
                val = exactFound || "#N/A";
                err = !exactFound;
              } else {
                var best = null;
                for (var k = 0; k < sub.length; k++) if (data[i].c >= sub[k].min) best = sub[k].lbl;
                val = best || "#N/A";
                err = val !== data[i].expect;
              }
            }
            if (err) okAll = false;
            out.push({ row: i + 2, name: data[i].name, b: formatDec(data[i].c, 1), extra: "Kỳ vọng: " + data[i].expect, dragged: dragged, val: val, err: err });
          }
          return {
            headers: ["Hàng", copy.personCol, "C: Điểm số", "Xếp loại đúng", "Công thức kéo", "Kết quả ô D"],
            rows: out,
            solved: okAll,
            msg: okAll
              ? "Chính xác! Chuyển tham số sang TRUE giúp VLOOKUP tra đúng khoảng trên bảng mốc tăng dần $G$2:$H$5."
              : "Còn lỗi #N/A hoặc sai xếp loại. Hãy giữ nguyên khóa $G$2:$H$5 và đổi tham số cuối thành TRUE."
          };
        }
      },
      {
        id: "hallucinated-fn",
        title: "Lỗi 3/4: AI bịa tên hàm không tồn tại & sót điều kiện liệt",
        aiPrompt: 'Người dùng hỏi AI: "Xếp Đạt khi điểm TB (D2) >= 5 và cả Giữa kỳ (B2) lẫn Cuối kỳ (C2) đều >= 4."',
        aiFormula: '=IF_BOTH(D2>=5, B2>=4, "Đạt", "Chưa đạt")',
        fixPreset: '=IF(AND(D2>=5,B2>=4,C2>=4),"Đạt","Chưa đạt")',
        predictPrompt: "Quan sát công thức AI trả về: =IF_BOTH(D2>=5, B2>=4, \"Đạt\", \"Chưa đạt\"). Nó mắc những lỗi gì?",
        predictChoices: [
          { value: "valid", label: "Chạy tốt trên Excel mới vì IF_BOTH là hàm có sẵn." },
          { value: "both-bugs", label: "Mắc 2 lỗi: Excel không có hàm IF_BOTH (gây #NAME?) và còn thiếu hẳn điều kiện C2>=4." },
          { value: "quote", label: "Chỉ sai dấu ngoặc kép tiếng Việt." }
        ],
        correctPredict: "both-bugs",
        actualSummary: "Excel báo #NAME? ở cả 4 dòng vì IF_BOTH là hàm AI tự bịa; ngoài ra AI bỏ quên luôn điều kiện Cuối kỳ C2>=4 (dòng 4 có B2=6.5, C2=3.5, TB=5.0).",
        hints: [
          "Excel không có hàm nào tên IF_BOTH — muốn gộp nhiều điều kiện đồng thời bên trong IF, bạn dùng hàm logic nào?",
          "Bên trong AND(...), cần kiểm tra đủ cả 3 vế: D2>=5, B2>=4 và C2>=4 (hoặc MIN(B2:C2)>=4).",
          'Mẫu chuẩn: =IF(AND(D2>=5,B2>=4,C2>=4),"Đạt","Chưa đạt") hoặc =IF(AND(D2>=5,MIN(B2:C2)>=4),"Đạt","Chưa đạt").'
        ],
        evaluate: function (formula) {
          var rows = [
            { name: copy.people[0], b: 7.5, c: 8.5, d: 8.0, expect: "Đạt" },
            { name: copy.people[1], b: 3.5, c: 7.5, d: 5.5, expect: "Chưa đạt" },
            { name: copy.people[2], b: 6.5, c: 3.5, d: 5.0, expect: "Chưa đạt" },
            { name: copy.people[3], b: 5.5, c: 5.5, d: 5.5, expect: "Đạt" }
          ];
          var out = [];
          var okAll = true;
          for (var i = 0; i < 4; i++) {
            var dragged = dragFormula(formula.trim(), i);
            var up = dragged.replace(/\s+/g, "").toUpperCase();
            var val = "#NAME?";
            var err = true;
            var hasIfAndAll = /^=IF\(AND\((D\d+>=5,B\d+>=4,C\d+>=4|D\d+>=5,MIN\(B\d+:C\d+\)>=4|B\d+>=4,C\d+>=4,D\d+>=5)\),".+",".+?"\)$/.test(up);
            var hasIfAndTwo = /^=IF\(AND\(D\d+>=5,B\d+>=4\),".+",".+?"\)$/.test(up);
            if (hasIfAndAll) {
              val = (rows[i].d >= 5 && rows[i].b >= 4 && rows[i].c >= 4) ? "Đạt" : "Chưa đạt";
              err = val !== rows[i].expect;
            } else if (hasIfAndTwo) {
              val = (rows[i].d >= 5 && rows[i].b >= 4) ? "Đạt" : "Chưa đạt";
              err = val !== rows[i].expect;
            }
            if (err) okAll = false;
            out.push({
              row: i + 2,
              name: rows[i].name,
              b: "GK " + rows[i].b + " | CK " + rows[i].c + " | TB " + rows[i].d,
              extra: "Kỳ vọng: " + rows[i].expect,
              dragged: dragged,
              val: val,
              err: err
            });
          }
          return {
            headers: ["Hàng", copy.personCol, "B / C / D (Điểm)", "Kết quả đúng", "Công thức kéo", "Kết quả ô E"],
            rows: out,
            solved: okAll,
            msg: okAll
              ? "Xuất sắc! Bạn đã loại bỏ hàm AI tự bịa và bổ sung đủ cả 3 ràng buộc điểm trong IF(AND(...))."
              : "Công thức vẫn báo #NAME? hoặc bỏ lọt dòng 4 (CK = 3.5 < 4). Hãy dùng IF(AND(D2>=5,B2>=4,C2>=4),\"Đạt\",\"Chưa đạt\")."
          };
        }
      },
      {
        id: "dirty-space",
        title: "Lỗi 4/4: Dữ liệu bẩn có khoảng trắng thừa khiến COUNTIF đếm thiếu",
        aiPrompt: 'Người dùng hỏi AI: "Đếm xem có bao nhiêu dòng thuộc nhóm ' + copy.deptName + ' trong B2:B6." (Thực tế có 3 dòng, nhưng 2 ô bị thừa dấu cách cuối).',
        aiFormula: '=COUNTIF(B2:B6,"' + copy.deptName + '")',
        fixPreset: '=SUMPRODUCT(--(TRIM(B2:B6)="' + copy.deptName + '"))',
        predictPrompt: 'Trong B2:B6 có 1 ô "' + copy.deptName + '" và 2 ô "' + copy.deptDirty + '" (dư dấu cách cuối). Công thức =COUNTIF(B2:B6,"' + copy.deptName + '") sẽ đếm được mấy?',
        predictChoices: [
          { value: "3", label: "Đếm đủ 3 vì Excel tự bỏ khoảng trắng ở cuối ô." },
          { value: "1", label: "Chỉ đếm được 1 (bỏ sót 2 dòng dư dấu cách) vì chuỗi có dấu cách khác chuỗi sạch." },
          { value: "0", label: "Trả về 0 và báo lỗi #VALUE!." }
        ],
        correctPredict: "1",
        actualSummary: 'COUNTIF chỉ đếm được 1/3 dòng! Hai ô "' + copy.deptDirty + '" có mã ký tự trắng (ASCII 32) ở cuối nên không khớp chuỗi "' + copy.deptName + '".',
        hints: [
          "Nhìn kỹ dấu ngoặc vuông hiển thị dữ liệu thô: hai dòng có một khoảng trắng ẩn ở cuối chuỗi.",
          "Hàm Excel nào chuyên cắt bỏ khoảng trắng thừa ở đầu và cuối văn bản?",
          'Dùng TRIM kết hợp SUMPRODUCT: =SUMPRODUCT(--(TRIM(B2:B6)="' + copy.deptName + '")) hoặc ký tự đại diện TRIM.'
        ],
        evaluate: function (formula) {
          var rawList = [
            { name: copy.people[0], raw: copy.deptName },
            { name: copy.people[1], raw: copy.deptDirty },
            { name: copy.people[2], raw: isOcean ? "Hậu cần" : "Kế toán" },
            { name: copy.people[3], raw: copy.deptDirty },
            { name: "Vũ Hoàng Nam", raw: isOcean ? "Kỹ thuật" : "Nhân sự" }
          ];
          var clean = formula.trim().replace(/\s+/g, " ");
          var up = clean.toUpperCase();
          var deptUp = copy.deptName.toUpperCase();
          var count = 0;
          var usesTrim = up.indexOf("TRIM(") !== -1 && up.indexOf(deptUp) !== -1;
          var usesWildcard = up.indexOf("COUNTIF(") !== -1 && up.indexOf("*" + deptUp + "*") !== -1;
          var isBasicCountif = up.indexOf("COUNTIF(") !== -1 && up.indexOf('"' + deptUp + '"') !== -1;

          if (usesTrim || usesWildcard) {
            for (var i = 0; i < rawList.length; i++) {
              if (rawList[i].raw.trim().toUpperCase() === deptUp) count++;
            }
          } else if (isBasicCountif) {
            for (var j = 0; j < rawList.length; j++) {
              if (rawList[j].raw.toUpperCase() === deptUp) count++;
            }
          } else {
            count = -1;
          }

          var out = rawList.map(function (item, idx) {
            var matched = false;
            if (usesTrim || usesWildcard) matched = item.raw.trim().toUpperCase() === deptUp;
            else if (isBasicCountif) matched = item.raw.toUpperCase() === deptUp;
            var isDirtyTarget = item.raw !== item.raw.trim() && item.raw.trim().toUpperCase() === deptUp;
            return {
              row: idx + 2,
              name: item.name,
              b: '[' + item.raw + ']',
              extra: isDirtyTarget ? "Có dấu cách thừa cuối!" : "Sạch",
              dragged: matched ? "Được đếm" : "Bỏ qua",
              val: matched ? "+1" : "0",
              err: isDirtyTarget && !matched
            };
          });
          var solved = count === 3 && (usesTrim || usesWildcard);
          return {
            headers: ["Hàng", copy.personCol, "B: Giá trị thô trong ô", "Tình trạng ô", "Khớp công thức?", "Đếm"],
            rows: out,
            summaryCount: count,
            solved: solved,
            msg: solved
              ? "Chính xác! Tổng đếm = 3/3 dòng nhờ làm sạch khoảng trắng thừa bằng TRIM (hoặc khớp mẫu)."
              : (count === -1
                ? "Công thức chưa hợp lệ. Gợi ý: =SUMPRODUCT(--(TRIM(B2:B6)=\"" + copy.deptName + "\"))."
                : "Công thức hiện chỉ đếm được " + count + "/3 dòng! Hai ô có dấu cách thừa bị bỏ sót — hãy dùng TRIM để chuẩn hóa.")
          };
        }
      }
    ];

    // Mission 2: 12-row messy dataset
    var m2RawRows = isOcean ? [
      { id: "TR-01", name: "Mẫu nhiệt độ Vịnh A", date: "2026-03-01", val: 24.5, issue: "" },
      { id: "TR-02", name: "Mẫu nhiệt độ Vịnh B", date: "02/03/2026", val: 25.0, issue: "date" },
      { id: "TR-03", name: "Mẫu nhiệt độ Rạn C", date: "2026-03-03", val: 23.5, issue: "" },
      { id: "TR-03", name: "Mẫu nhiệt độ Rạn C", date: "2026-03-03", val: 23.5, issue: "dup" },
      { id: "TR-04", name: "Mẫu nhiệt độ Đảo D", date: "2026-03-04", val: 26.0, issue: "" },
      { id: "TR-05", name: "Mẫu nhiệt độ Kênh E", date: "03-05-2026", val: 25.5, issue: "date" },
      { id: "TR-06", name: "Mẫu nhiệt độ Cửa F", date: "2026-03-06", val: null, issue: "blank" },
      { id: "TR-07", name: "Mẫu nhiệt độ Đầm G", date: "2026-03-07", val: 24.0, issue: "" },
      { id: "TR-08", name: "Mẫu nhiệt độ Bãi H", date: "2026-03-08", val: 25.5, issue: "" },
      { id: "TR-08", name: "Mẫu nhiệt độ Bãi H", date: "2026-03-08", val: 25.5, issue: "dup" },
      { id: "TR-09", name: "Mẫu nhiệt độ Rãnh I", date: "2026-03-09", val: 999.0, issue: "outlier" },
      { id: "TR-10", name: "Mẫu nhiệt độ Mũi K", date: "2026-03-10", val: 26.0, issue: "" }
    ] : [
      { id: "HD-01", name: "Đơn hàng Khu vực Bắc", date: "2026-03-01", val: 24.5, issue: "" },
      { id: "HD-02", name: "Đơn hàng Khu vực Nam", date: "02/03/2026", val: 25.0, issue: "date" },
      { id: "HD-03", name: "Đơn hàng Khu vực Trung", date: "2026-03-03", val: 23.5, issue: "" },
      { id: "HD-03", name: "Đơn hàng Khu vực Trung", date: "2026-03-03", val: 23.5, issue: "dup" },
      { id: "HD-04", name: "Đơn hàng Khu vực Bắc", date: "2026-03-04", val: 26.0, issue: "" },
      { id: "HD-05", name: "Đơn hàng Khu vực Nam", date: "03-05-2026", val: 25.5, issue: "date" },
      { id: "HD-06", name: "Đơn hàng Khu vực Trung", date: "2026-03-06", val: null, issue: "blank" },
      { id: "HD-07", name: "Đơn hàng Khu vực Bắc", date: "2026-03-07", val: 24.0, issue: "" },
      { id: "HD-08", name: "Đơn hàng Khu vực Nam", date: "2026-03-08", val: 25.5, issue: "" },
      { id: "HD-08", name: "Đơn hàng Khu vực Nam", date: "2026-03-08", val: 25.5, issue: "dup" },
      { id: "HD-09", name: "Đơn hàng Khu vực Bắc", date: "2026-03-09", val: 999.0, issue: "outlier" },
      { id: "HD-10", name: "Đơn hàng Khu vực Nam", date: "2026-03-10", val: 26.0, issue: "" }
    ];

    function renderOfficeAiTab(panel) {
      var m1DoneCount = Object.keys(officeAiState.m1Solved).length;
      var m1AllDone = m1DoneCount === m1Cases.length;

      var subTabsHtml =
        '<div class="lab-subtabs" role="tablist" aria-label="3 nhiệm vụ Văn phòng & AI">' +
          '<button type="button" class="lab-subtab' + (officeAiState.mission === "m1" ? " is-active" : "") + (m1AllDone ? " is-done" : "") + '" data-oai-m="m1">Nhiệm vụ 1: Kiểm toán công thức AI (' + m1DoneCount + '/4)</button>' +
          '<button type="button" class="lab-subtab' + (officeAiState.mission === "m2" ? " is-active" : "") + (officeAiState.m2Done ? " is-done" : "") + '" data-oai-m="m2">Nhiệm vụ 2: Dữ liệu bẩn & Prompt CGSE' + (officeAiState.m2Done ? " (Đạt)" : "") + "</button>" +
          '<button type="button" class="lab-subtab' + (officeAiState.mission === "m3" ? " is-active" : "") + (officeAiState.m3Done ? " is-done" : "") + '" data-oai-m="m3">Nhiệm vụ 3: Ẩn PII & Kiểm chứng Slide AI' + (officeAiState.m3Done ? " (Đạt)" : "") + "</button>" +
        "</div>";

      panel.innerHTML = subTabsHtml + '<div id="lab-oai-body" class="lab-section"></div>';

      var stBtns = panel.querySelectorAll("[data-oai-m]");
      for (var i = 0; i < stBtns.length; i++) {
        stBtns[i].addEventListener("click", function () {
          officeAiState.mission = this.getAttribute("data-oai-m");
          renderOfficeAiTab(panel);
        });
      }

      var body = panel.querySelector("#lab-oai-body");
      if (officeAiState.mission === "m1") renderOaiMission1(body, panel);
      else if (officeAiState.mission === "m2") renderOaiMission2(body, panel);
      else renderOaiMission3(body, panel);
    }

    function renderOaiMission1(body, rootPanel) {
      var idx = officeAiState.m1Idx;
      var c = m1Cases[idx];
      var gateState = officeAiState.m1Gates[idx];
      var curFormula = officeAiState.m1Inputs[idx];
      var hasTested = officeAiState.m1Tested[idx];

      var navHtml = m1Cases.map(function (item, i) {
        var done = !!officeAiState.m1Solved[item.id];
        return (
          '<button type="button" class="lab-btn lab-btn--sm' + (i === idx ? " is-active" : " lab-btn--ghost") + '" data-m1-idx="' + i + '">' +
            "Công thức " + (i + 1) + (done ? " (Đã sửa)" : "") +
          "</button>"
        );
      }).join("");

      body.innerHTML =
        '<div class="lab-controls">' + navHtml + "</div>" +
        '<div class="lab-case-card">' +
          '<div class="lab-label">' + escHtml(c.title) + "</div>" +
          '<p class="lab-hint">' + escHtml(c.aiPrompt) + "</p>" +
          '<p class="lab-hint">Công thức AI đề xuất ban đầu: <code class="lab-code">' + escHtml(c.aiFormula) + "</code></p>" +
        "</div>" +
        '<div id="lab-m1-gate"></div>' +
        '<div class="lab-section">' +
          '<label class="lab-label" for="lab-m1-input">Sửa công thức và chạy kiểm chứng trên bảng dữ liệu thật:</label>' +
          '<div class="lab-row">' +
            '<input id="lab-m1-input" type="text" class="lab-input" value="' + escHtml(curFormula) + '" spellcheck="false"' + (!gateState.committed ? " disabled" : "") + ">" +
            '<button type="button" class="lab-btn lab-btn--primary" id="lab-m1-run"' + (!gateState.committed ? " disabled" : "") + ">Chạy kiểm chứng trên bảng</button>" +
          "</div>" +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" id="lab-m1-reset-ai"' + (!gateState.committed ? " disabled" : "") + ">Nạp lại bản lỗi của AI</button>" +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" id="lab-m1-apply-fix"' + (!gateState.committed ? " disabled" : "") + ">Thử công thức chuẩn</button>" +
          "</div>" +
        "</div>" +
        '<div id="lab-m1-result"></div>' +
        '<div id="lab-m1-hint"></div>' +
        '<div id="lab-m1-bp"></div>';

      var gate = createPredictGate({
        state: gateState,
        title: "Bước 1: Dự đoán lỗi của công thức AI trước khi chạy",
        prompt: c.predictPrompt,
        choices: c.predictChoices,
        correctValue: c.correctPredict,
        actualText: c.actualSummary,
        unlockLabel: "Chạy kiểm chứng trên bảng",
        onCommit: function () { renderOaiMission1(body, rootPanel); },
        onReset: function () { officeAiState.m1Tested[idx] = false; renderOaiMission1(body, rootPanel); }
      });
      body.querySelector("#lab-m1-gate").appendChild(gate.el);

      var hintW = createSocraticHintWidget({
        steps: c.hints,
        state: officeAiState.m1Hints[idx],
        title: "Cần hướng dẫn kiểm toán công thức này?"
      });
      body.querySelector("#lab-m1-hint").appendChild(hintW.el);

      if (hasTested && gateState.committed) {
        var ev = c.evaluate(curFormula);
        if (ev.solved && !officeAiState.m1Solved[c.id]) {
          officeAiState.m1Solved[c.id] = true;
          if (Object.keys(officeAiState.m1Solved).length === m1Cases.length) {
            notifyComplete(ctx, "ch1-office-ai-m1", "office-ai");
          }
        }
        var ths = ev.headers.map(function (h) { return "<th>" + escHtml(h) + "</th>"; }).join("");
        var trs = ev.rows.map(function (r) {
          return (
            "<tr>" +
              '<th class="is-header">' + r.row + "</th>" +
              "<td>" + escHtml(r.name) + "</td>" +
              "<td><code class=\"lab-code\">" + escHtml(r.b) + "</code></td>" +
              "<td>" + escHtml(r.extra) + "</td>" +
              '<td><code class="lab-code">' + escHtml(r.dragged) + "</code></td>" +
              '<td class="' + (r.err ? "is-error" : "is-ok") + '"><strong>' + escHtml(r.val) + "</strong></td>" +
            "</tr>"
          );
        }).join("");
        var extraCount = typeof ev.summaryCount === "number"
          ? '<p class="lab-hint"><strong>Tổng kết quả công thức trả về:</strong> <code class="lab-code">' + (ev.summaryCount === -1 ? "#NAME?" : ev.summaryCount + " / 3 dòng") + "</code></p>"
          : "";
        body.querySelector("#lab-m1-result").innerHTML =
          '<div class="lab-table-wrap"><table class="lab-table"><thead><tr>' + ths + "</tr></thead><tbody>" + trs + "</tbody></table></div>" +
          extraCount +
          '<div class="lab-feedback ' + (ev.solved ? "is-ok" : "is-error") + '" aria-live="polite">' + escHtml(ev.msg) + "</div>";
      }

      var allSolved = Object.keys(officeAiState.m1Solved).length === m1Cases.length;
      body.querySelector("#lab-m1-bp").appendChild(createBreakpointBox({
        unlocked: allSolved,
        title: "Soi chiếu sau Nhiệm vụ 1: Kiểm toán công thức AI",
        familiar: "Nhiều người sao chép ngay công thức Excel do AI sinh vì thấy dòng đầu tiên chạy ra số hợp lý.",
        misread: "AI có thể quên dấu $, dùng sai chế độ khớp VLOOKUP, tự bịa tên hàm không tồn tại hoặc không thấy khoảng trắng ẩn trong bảng dữ liệu thật.",
        reality: "Quy tắc làm việc chuyên nghiệp là: AI đề xuất bản nháp — con người luôn kiểm thử kéo xuống nhiều dòng, kiểm tra biên giá trị và làm sạch dữ liệu trước khi chốt báo cáo."
      }).el);

      var mBtns = body.querySelectorAll("[data-m1-idx]");
      for (var i = 0; i < mBtns.length; i++) {
        mBtns[i].addEventListener("click", function () {
          officeAiState.m1Idx = parseInt(this.getAttribute("data-m1-idx"), 10);
          renderOaiMission1(body, rootPanel);
        });
      }

      var inputEl = body.querySelector("#lab-m1-input");
      var runBtn = body.querySelector("#lab-m1-run");
      function executeTest() {
        if (!gateState.committed) return;
        officeAiState.m1Inputs[idx] = inputEl.value.trim() || c.aiFormula;
        officeAiState.m1Tested[idx] = true;
        gateState.actualRevealed = true;
        renderOfficeAiTab(rootPanel);
      }
      if (runBtn) runBtn.addEventListener("click", executeTest);
      if (inputEl) {
        inputEl.addEventListener("keydown", function (e) {
          if (e.key === "Enter") { e.preventDefault(); executeTest(); }
        });
      }
      var resetAi = body.querySelector("#lab-m1-reset-ai");
      if (resetAi) {
        resetAi.addEventListener("click", function () {
          officeAiState.m1Inputs[idx] = c.aiFormula;
          officeAiState.m1Tested[idx] = true;
          gateState.actualRevealed = true;
          renderOfficeAiTab(rootPanel);
        });
      }
      var fixBtn = body.querySelector("#lab-m1-apply-fix");
      if (fixBtn) {
        fixBtn.addEventListener("click", function () {
          officeAiState.m1Inputs[idx] = c.fixPreset;
          officeAiState.m1Tested[idx] = true;
          gateState.actualRevealed = true;
          renderOfficeAiTab(rootPanel);
        });
      }
    }

    function renderOaiMission2(body, rootPanel) {
      var cl = officeAiState.m2Clean;
      var cg = officeAiState.m2Cgse;

      // Compute dirty vs cleaned stats live
      var dirtyVals = [];
      for (var i = 0; i < m2RawRows.length; i++) {
        dirtyVals.push(m2RawRows[i].val === null ? 0 : m2RawRows[i].val);
      }
      var dirtySum = dirtyVals.reduce(function (a, b) { return a + b; }, 0);
      var dirtyAvg = dirtySum / dirtyVals.length; // ~103.67 (massively skewed by 999, dupes, blank=0!)

      var keptRows = [];
      var seenIds = {};
      var cleanedLog = [];
      for (var r = 0; r < m2RawRows.length; r++) {
        var row = m2RawRows[r];
        var isDup = Boolean(seenIds[row.id]);
        seenIds[row.id] = true;
        var drop = false;
        var note = "";
        var dispDate = row.date;

        if (isDup && cl.dedup) { drop = true; note = "Đã xóa trùng lặp"; }
        if (row.issue === "date" && cl.dates) {
          dispDate = row.date === "02/03/2026" ? "2026-03-02" : "2026-03-05";
          note = note || "Đã chuẩn hóa YYYY-MM-DD";
        }
        if (row.issue === "blank" && cl.blanks) {
          drop = true;
          note = "Bỏ qua ô trống (không gán 0)";
        }
        if (row.issue === "outlier" && cl.outlier) {
          drop = true;
          note = "Đã cô lập giá trị ngoại lai 999.0";
        }
        cleanedLog.push({ row: row, dispDate: dispDate, dropped: drop, note: note });
        if (!drop) {
          keptRows.push(row.val === null ? 0 : row.val);
        }
      }
      var cleanSum = keptRows.reduce(function (a, b) { return a + b; }, 0);
      var cleanAvg = keptRows.length ? cleanSum / keptRows.length : 0;

      var allCleanOn = cl.dedup && cl.dates && cl.blanks && cl.outlier;
      var allCgseGood = cg.c === "good" && cg.g === "good" && cg.s === "good" && cg.e === "good";
      var promptParts = [
        "[C - Bối cảnh] " + (cg.c === "good"
          ? (isOcean ? "Bạn là trợ lý phân tích dữ liệu khảo sát biển đang kiểm tra nhật ký 12 mẫu đo tháng 03/2026." : "Bạn là chuyên viên phân tích dữ liệu đang kiểm toán bảng doanh thu 12 đơn hàng tháng 03/2026.")
          : "Hãy xem bảng số liệu sau giúp tôi."),
        "[G - Mục tiêu] " + (cg.g === "good"
          ? "Tính trung bình thực tế của các bản ghi hợp lệ, liệt kê riêng các dòng lỗi và tuyệt đối không tự bịa tổng số."
          : "Tính trung bình nhanh và viết nhận xét hay hay."),
        "[S - Dữ liệu & Ràng buộc] " + (cg.s === "good"
          ? "Loại bỏ mã trùng lặp, chuẩn hóa ngày về YYYY-MM-DD, không thay ô trống bằng 0, tách riêng giá trị ngoại lai >100 để kiểm tra lại nguồn."
          : "Dùng luôn dữ liệu thô, ô trống coi như 0."),
        "[E - Định dạng đầu ra] " + (cg.e === "good"
          ? "Trả về bảng 2 phần: (1) Chỉ số sạch kèm số dòng hợp lệ, (2) Danh sách các dòng bị loại kèm lý do cụ thể."
          : "Viết một đoạn văn ngắn gọn là được.")
      ];

      if (officeAiState.m2Compared && allCleanOn && allCgseGood && !officeAiState.m2Done) {
        officeAiState.m2Done = true;
        notifyComplete(ctx, "ch1-office-ai-m2", "office-ai");
      }

      var rowsHtml = cleanedLog.map(function (entry, idx) {
        var r = entry.row;
        var issueTag = r.issue === "dup" ? "Trùng mã"
          : (r.issue === "date" ? "Lệch định dạng ngày"
          : (r.issue === "blank" ? "Ô trống"
          : (r.issue === "outlier" ? "Ngoại lai (999)" : "Hợp lệ")));
        var cls = entry.dropped ? "is-ok" : (r.issue ? "is-error" : "");
        return (
          '<tr style="' + (entry.dropped ? "opacity:0.55;text-decoration:line-through;" : "") + '">' +
            '<th class="is-header">' + (idx + 1) + "</th>" +
            '<td><code class="lab-code">' + escHtml(r.id) + "</code></td>" +
            "<td>" + escHtml(r.name) + "</td>" +
            '<td><code class="lab-code">' + escHtml(entry.dispDate) + "</code></td>" +
            "<td><strong>" + (r.val === null ? "(trống)" : formatDec(r.val, 1)) + "</strong></td>" +
            '<td class="' + cls + '">' + escHtml(entry.note || issueTag) + "</td>" +
          "</tr>"
        );
      }).join("");

      body.innerHTML =
        '<div class="lab-card">' +
          '<div class="lab-card__title">Bảng dữ liệu thô 12 dòng (có 2 dòng trùng, 2 định dạng ngày lệch, 1 ô trống, 1 giá trị ngoại lai 999.0)</div>' +
          '<div class="lab-table-wrap"><table class="lab-table">' +
            '<thead><tr><th>#</th><th>Mã</th><th>Mô tả</th><th>Ngày</th><th>Giá trị</th><th>Trạng thái</th></tr></thead>' +
            "<tbody>" + rowsHtml + "</tbody>" +
          "</table></div>" +
        "</div>" +
        '<div class="lab-split">' +
          '<div class="lab-card">' +
            '<div class="lab-card__title">Bước 1: Chọn đủ 4 bước làm sạch dữ liệu</div>' +
            '<label class="lab-check-row"><input type="checkbox" data-m2-cl="dedup"' + (cl.dedup ? " checked" : "") + "> Xóa 2 dòng trùng mã bản ghi (giữ 1 bản duy nhất)</label>" +
            '<label class="lab-check-row"><input type="checkbox" data-m2-cl="dates"' + (cl.dates ? " checked" : "") + "> Chuẩn hóa ngày hỗn hợp (dd/mm/yyyy, mm-dd-yyyy) về YYYY-MM-DD</label>" +
            '<label class="lab-check-row"><input type="checkbox" data-m2-cl="blanks"' + (cl.blanks ? " checked" : "") + "> Không thay ô trống bằng 0 khi tính trung bình</label>" +
            '<label class="lab-check-row"><input type="checkbox" data-m2-cl="outlier"' + (cl.outlier ? " checked" : "") + "> Cô lập giá trị ngoại lai 999.0 để xác minh riêng</label>" +
          "</div>" +
          '<div class="lab-card">' +
            '<div class="lab-card__title">Bước 2: Lắp ráp câu lệnh AI theo khung CGSE</div>' +
            '<label class="lab-label">C (Bối cảnh — Context):</label>' +
            '<div class="lab-controls">' +
              '<button type="button" class="lab-btn lab-btn--sm' + (cg.c === "vague" ? " is-active" : " lab-btn--ghost") + '" data-cg="c:vague">Mơ hồ ("Xem bảng giúp tôi")</button>' +
              '<button type="button" class="lab-btn lab-btn--sm' + (cg.c === "good" ? " is-active" : " lab-btn--ghost") + '" data-cg="c:good">Rõ vai trò & kỳ báo cáo</button>' +
            "</div>" +
            '<label class="lab-label">G (Mục tiêu — Goal):</label>' +
            '<div class="lab-controls">' +
              '<button type="button" class="lab-btn lab-btn--sm' + (cg.g === "vague" ? " is-active" : " lab-btn--ghost") + '" data-cg="g:vague">Mơ hồ ("Tính nhanh")</button>' +
              '<button type="button" class="lab-btn lab-btn--sm' + (cg.g === "good" ? " is-active" : " lab-btn--ghost") + '" data-cg="g:good">Tính đúng TB sạch & cấm bịa số</button>' +
            "</div>" +
            '<label class="lab-label">S (Ràng buộc dữ liệu — Specifications):</label>' +
            '<div class="lab-controls">' +
              '<button type="button" class="lab-btn lab-btn--sm' + (cg.s === "vague" ? " is-active" : " lab-btn--ghost") + '" data-cg="s:vague">Dùng luôn dữ liệu thô</button>' +
              '<button type="button" class="lab-btn lab-btn--sm' + (cg.s === "good" ? " is-active" : " lab-btn--ghost") + '" data-cg="s:good">Quy tắc lọc trùng, ngày, trống, ngoại lai</button>' +
            "</div>" +
            '<label class="lab-label">E (Định dạng đầu ra — Expected Output):</label>' +
            '<div class="lab-controls">' +
              '<button type="button" class="lab-btn lab-btn--sm' + (cg.e === "vague" ? " is-active" : " lab-btn--ghost") + '" data-cg="e:vague">Một đoạn văn chung chung</button>' +
              '<button type="button" class="lab-btn lab-btn--sm' + (cg.e === "good" ? " is-active" : " lab-btn--ghost") + '" data-cg="e:good">Bảng chỉ số + nhật ký dòng bị loại</button>' +
            "</div>" +
          "</div>" +
        "</div>" +
        '<pre class="lab-code-block">' + escHtml(promptParts.join("\n")) + "</pre>" +
        '<div class="lab-actions">' +
          '<button type="button" class="lab-btn lab-btn--primary" id="lab-m2-compare">Chạy so sánh: Câu lệnh mơ hồ vs Dữ liệu sạch + CGSE</button>' +
        "</div>" +
        (officeAiState.m2Compared
          ? '<div class="lab-split">' +
              '<div class="lab-card" style="border-color:var(--c-error)">' +
                '<div class="lab-card__title">Đầu ra từ câu lệnh mơ hồ (Dữ liệu bẩn)</div>' +
                '<p class="lab-hint">Trung bình AI trả về: <strong class="lab-code">' + formatDec(dirtyAvg, 2) + "</strong> (sai lệch gấp 4 lần do dính ngoại lai 999.0 và gán ô trống = 0!).</p>" +
                '<p class="lab-hint">Tổng số AI tự làm tròn bịa thêm: <code class="lab-code">1,280.0</code> (tổng thật trên 12 dòng bẩn chỉ là ' + formatDec(dirtySum, 1) + ', còn gộp nhầm 2 bản ghi trùng và hiểu sai ngày 03-05-2026 thành tháng 5).</p>' +
              "</div>" +
              '<div class="lab-card" style="border-color:' + (allCleanOn && allCgseGood ? "var(--c-success)" : "var(--c-warning)") + '">' +
                '<div class="lab-card__title">Đầu ra từ cấu hình hiện tại của bạn</div>' +
                '<p class="lab-hint">Số dòng hợp lệ giữ lại: <strong>' + keptRows.length + ' / 12</strong> | Trung bình: <strong class="lab-code">' + formatDec(cleanAvg, 2) + "</strong> | Tổng hợp lệ: <code class=\"lab-code\">" + formatDec(cleanSum, 1) + "</code></p>" +
                '<p class="lab-hint">' + (allCleanOn && allCgseGood
                  ? "Đạt chuẩn kiểm toán! Trung bình sạch = 24.81 trên 8 bản ghi hợp lệ, đã tách riêng 2 dòng trùng, 1 ô trống và 1 ngoại lai 999.0 kèm định dạng ngày YYYY-MM-DD đồng nhất."
                  : "Chưa sạch hoàn toàn! Hãy bật đủ 4 bước làm sạch và chọn đủ 4 thành phần CGSE rõ ràng (C, G, S, E) để xem kết quả chuẩn 24.81.") + "</p>" +
              "</div>" +
            "</div>"
          : "") +
        '<div id="lab-m2-hint"></div>' +
        '<div id="lab-m2-bp"></div>';

      body.querySelector("#lab-m2-hint").appendChild(createSocraticHintWidget({
        state: officeAiState.m2Hint,
        steps: [
          "Nhìn vào bảng 12 dòng: con số nào lớn bất thường làm kéo vọt giá trị trung bình lên trên 100?",
          "Nếu thay ô trống (dòng 7) bằng số 0, mẫu số tăng lên mà tử số không đổi — điều đó làm giảm giả tạo điểm/doanh thu trung bình.",
          "Bật cả 4 bước làm sạch ở cột trái và chọn cả 4 nút rõ ràng ở khung CGSE bên phải rồi bấm Chạy so sánh."
        ]
      }).el);

      body.querySelector("#lab-m2-bp").appendChild(createBreakpointBox({
        unlocked: officeAiState.m2Done,
        title: "Soi chiếu sau Nhiệm vụ 2: Dữ liệu bẩn & Prompt CGSE",
        familiar: "Đưa thẳng bảng Excel thô cho AI và hỏi ngắn gọn 'Tính trung bình giúp tôi'.",
        misread: "AI không tự biết ô nào là lỗi nhập liệu (999.0), ô nào trùng lặp hay ngày 03-05 là ngày 3 tháng 5 hay ngày 5 tháng 3, thậm chí có thể tự bịa số tổng.",
        reality: "Rác đầu vào tạo ra rác đầu ra (Garbage In, Garbage Out). Làm sạch dữ liệu trước + viết câu lệnh đủ 4 phần CGSE giúp kết quả kiểm chứng được và không bị ảo giác số liệu."
      }).el);

      var cbs = body.querySelectorAll("[data-m2-cl]");
      for (var c = 0; c < cbs.length; c++) {
        cbs[c].addEventListener("change", function () {
          officeAiState.m2Clean[this.getAttribute("data-m2-cl")] = this.checked;
          renderOaiMission2(body, rootPanel);
        });
      }
      var cgBtns = body.querySelectorAll("[data-cg]");
      for (var g = 0; g < cgBtns.length; g++) {
        cgBtns[g].addEventListener("click", function () {
          var parts = this.getAttribute("data-cg").split(":");
          officeAiState.m2Cgse[parts[0]] = parts[1];
          renderOaiMission2(body, rootPanel);
        });
      }
      body.querySelector("#lab-m2-compare").addEventListener("click", function () {
        officeAiState.m2Compared = true;
        renderOfficeAiTab(rootPanel);
      });
    }

    function renderOaiMission3(body, rootPanel) {
      var tokens = [
        { id: "dept", label: isOcean ? "Nhóm Khảo sát Bờ Bắc" : "Phòng Kinh doanh B2B", pii: false, mask: "[PHONG_BAN]" },
        { id: "cccd", label: "079204018293", pii: true, mask: "[DA_AN_CCCD]" },
        { id: "phone", label: "0918.442.719", pii: true, mask: "[DA_AN_SDT]" },
        { id: "email", label: "minhan.personal98@gmail.com", pii: true, mask: "[DA_AN_EMAIL]" },
        { id: "salary", label: "24,500,000 VNĐ", pii: true, mask: "[DA_AN_LUONG]" },
        { id: "quarter", label: "Quý 1 - Quý 4/2026", pii: false, mask: "[KY_BAO_CAO]" }
      ];

      function tokBtn(id) {
        var t = null;
        for (var i = 0; i < tokens.length; i++) if (tokens[i].id === id) t = tokens[i];
        var red = !!officeAiState.m3Redacted[id];
        var cls = "lab-pii-tok";
        if (red && t.pii) cls += " is-redacted";
        else if (red && !t.pii) cls += " is-safe-warn";
        else if (officeAiState.m3CheckedPii && t.pii && !red) cls += " is-exposed";
        return '<button type="button" class="' + cls + '" data-pii-id="' + id + '">' + escHtml(red ? t.mask : t.label) + "</button>";
      }

      var piiMissed = [];
      var nonPiiClicked = [];
      for (var k = 0; k < tokens.length; k++) {
        var tk = tokens[k];
        if (tk.pii && !officeAiState.m3Redacted[tk.id]) piiMissed.push(tk.label);
        if (!tk.pii && officeAiState.m3Redacted[tk.id]) nonPiiClicked.push(tk.label);
      }

      var piiFbClass = "is-info";
      var piiFbText = "Nhấp vào các mẩu thông tin cá nhân nhạy cảm (CCCD, số điện thoại, email cá nhân, mức lương) để che ẩn trước khi gửi sang công cụ AI bên ngoài. Không cần ẩn thông tin ngữ cảnh chung.";
      if (officeAiState.m3CheckedPii) {
        if (piiMissed.length === 0 && nonPiiClicked.length === 0) {
          officeAiState.m3PiiPassed = true;
          piiFbClass = "is-ok";
          piiFbText = "Cổng bảo mật ĐẠT! Bạn đã ẩn sạch 4/4 dữ liệu cá nhân nhạy cảm (CCCD, SĐT, email cá nhân, lương) và giữ nguyên thông tin ngữ cảnh cần thiết cho AI xử lý.";
        } else if (piiMissed.length > 0) {
          officeAiState.m3PiiPassed = false;
          piiFbClass = "is-error";
          piiFbText = "Cảnh báo rò rỉ dữ liệu cá nhân! Còn " + piiMissed.length + " trường nhạy cảm chưa che (tô viền đỏ). Hãy nhấp che hết trước khi gửi AI.";
        } else {
          officeAiState.m3PiiPassed = false;
          piiFbClass = "is-warn";
          piiFbText = "Bạn đã che nhầm thông tin ngữ cảnh không nhạy cảm (" + nonPiiClicked.join(", ") + "). Hãy bấm lại vào ô đó để khôi phục ngữ cảnh cho AI hiểu bài toán.";
        }
      }

      // Part B: Source table vs 3 AI slide bullets (1 fabricated!)
      // Q1=125, Q2=135, Q3=140, Q4=160 -> Sum = 560, Q4 vs Q1 growth = (160-125)/125 = 28.0%
      var bullets = [
        { id: "b1", text: "Tổng sản lượng cả năm đạt 560 đơn vị trên 4 quý liên tiếp tăng trưởng đều." },
        { id: "b2", text: "Quý 4 đạt 160 đơn vị — tăng 42.5% so với mức 125 đơn vị của Quý 1." },
        { id: "b3", text: "Quý 3 đạt 140 đơn vị, cao hơn Quý 2 đúng 5 đơn vị (135 lên 140)." }
      ];

      var slideFbClass = "is-info";
      var slideFbText = "Đối chiếu 3 gạch đầu dòng slide do AI tóm tắt với bảng số liệu gốc phía trên để chỉ ra đúng 1 gạch đầu dòng chứa con số bịa đặt và chọn con số đúng.";
      if (officeAiState.m3SlideChecked) {
        if (officeAiState.m3BulletPick === "b2" && officeAiState.m3FixPick === "28.0") {
          officeAiState.m3Done = true;
          slideFbClass = "is-ok";
          slideFbText = "Chính xác tuyệt đối! AI đã bịa con số tăng trưởng 42.5% ở gạch đầu dòng số 2. Tính trực tiếp từ bảng nguồn: (160 - 125) / 125 = 35 / 125 = 28.0%.";
          notifyComplete(ctx, "ch1-office-ai-m3", "office-ai");
        } else if (officeAiState.m3BulletPick !== "b2") {
          slideFbClass = "is-error";
          slideFbText = "Gạch đầu dòng bạn chọn hoàn toàn khớp bảng nguồn (125+135+140+160 = 560; 140-135 = 5). Hãy tính thử tỷ lệ phần trăm tăng trưởng từ Quý 1 sang Quý 4!";
        } else {
          slideFbClass = "is-warn";
          slideFbText = "Bạn đã bắt đúng gạch đầu dòng số 2 bị sai số, nhưng con số đính chính chưa đúng. Hãy tính (160 - 125) / 125 × 100%.";
        }
      }

      body.innerHTML =
        '<div class="lab-card">' +
          '<div class="lab-card__title">Phần A: Cổng che dữ liệu cá nhân nhạy cảm (PII) trước khi dán vào AI</div>' +
          '<div class="lab-pii-doc">' +
            "Báo cáo nhân sự " + tokBtn("dept") + " kỳ " + tokBtn("quarter") + ".<br>" +
            "Nhân sự phụ trách: Nguyễn Minh An — Số CCCD: " + tokBtn("cccd") + " — SĐT liên hệ: " + tokBtn("phone") + ".<br>" +
            "Hòm thư cá nhân: " + tokBtn("email") + " — Mức thu nhập gộp: " + tokBtn("salary") + "." +
          "</div>" +
          '<div class="lab-actions">' +
            '<button type="button" class="lab-btn lab-btn--primary" id="lab-m3-check-pii">Kiểm tra an toàn trước khi gửi AI</button>' +
            '<button type="button" class="lab-btn lab-btn--secondary" id="lab-m3-reset-pii">Đặt lại</button>' +
          "</div>" +
          '<div class="lab-feedback ' + piiFbClass + '" aria-live="polite">' + escHtml(piiFbText) + "</div>" +
        "</div>" +
        '<div class="lab-card" style="' + (officeAiState.m3PiiPassed ? "" : "opacity:0.55;") + '">' +
          '<div class="lab-card__title">Phần B: Kiểm chứng 3 gạch đầu dòng Slide do AI viết so với Bảng nguồn' + (officeAiState.m3PiiPassed ? "" : " (Hoàn tất Phần A để mở khóa)") + "</div>" +
          '<div class="lab-table-wrap"><table class="lab-table">' +
            '<thead><tr><th>Kỳ báo cáo</th><th>Quý 1</th><th>Quý 2</th><th>Quý 3</th><th>Quý 4</th><th>Tổng cả năm</th></tr></thead>' +
            '<tbody><tr><th class="is-header">Số liệu nguồn</th><td>125</td><td>135</td><td>140</td><td>160</td><td><strong>560</strong></td></tr></tbody>' +
          "</table></div>" +
          '<div class="lab-label">1. Nhấp chọn gạch đầu dòng có số liệu AI bịa đặt:</div>' +
          '<div class="lab-choice-list">' +
            bullets.map(function (b, idx) {
              var sel = officeAiState.m3BulletPick === b.id;
              return (
                '<button type="button" class="lab-choice' + (sel ? " is-selected" : "") + '" data-m3-b="' + b.id + '"' + (!officeAiState.m3PiiPassed ? " disabled" : "") + ">" +
                  "Slide bullet " + (idx + 1) + ": " + escHtml(b.text) +
                "</button>"
              );
            }).join("") +
          "</div>" +
          '<div class="lab-label">2. Chọn con số đính chính đúng theo bảng nguồn:</div>' +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn lab-btn--sm' + (officeAiState.m3FixPick === "21.9" ? " is-active" : " lab-btn--ghost") + '" data-m3-fix="21.9"' + (!officeAiState.m3PiiPassed ? " disabled" : "") + ">21.9%</button>" +
            '<button type="button" class="lab-btn lab-btn--sm' + (officeAiState.m3FixPick === "28.0" ? " is-active" : " lab-btn--ghost") + '" data-m3-fix="28.0"' + (!officeAiState.m3PiiPassed ? " disabled" : "") + ">28.0%</button>" +
            '<button type="button" class="lab-btn lab-btn--sm' + (officeAiState.m3FixPick === "35.0" ? " is-active" : " lab-btn--ghost") + '" data-m3-fix="35.0"' + (!officeAiState.m3PiiPassed ? " disabled" : "") + ">35.0%</button>" +
          "</div>" +
          '<div class="lab-actions">' +
            '<button type="button" class="lab-btn lab-btn--primary" id="lab-m3-check-slide"' + (!officeAiState.m3PiiPassed ? " disabled" : "") + ">Xác nhận kiểm chứng Slide</button>" +
          "</div>" +
          '<div class="lab-feedback ' + slideFbClass + '" aria-live="polite">' + escHtml(slideFbText) + "</div>" +
        "</div>" +
        '<div id="lab-m3-hint"></div>' +
        '<div id="lab-m3-bp"></div>';

      body.querySelector("#lab-m3-hint").appendChild(createSocraticHintWidget({
        state: officeAiState.m3Hint,
        steps: [
          "Ở Phần A: dữ liệu định danh cá nhân (CCCD, SĐT, email riêng) và thu nhập cá nhân phải ẩn; còn tên bộ phận chung và quý báo cáo thì giữ lại.",
          "Ở Phần B: cộng kiểm tra 125 + 135 + 140 + 160 = 560 (đúng). Còn hiệu 140 - 135 = 5 (đúng). Hãy kiểm tra phép chia phần trăm ở gạch đầu dòng 2.",
          "Mức tăng từ 125 lên 160 là +35. Chia 35 cho giá trị gốc 125 rồi nhân 100% sẽ ra con số đính chính."
        ]
      }).el);

      body.querySelector("#lab-m3-bp").appendChild(createBreakpointBox({
        unlocked: officeAiState.m3Done,
        title: "Soi chiếu sau Nhiệm vụ 3: Bảo mật dữ liệu & Kiểm chứng Slide AI",
        familiar: "Sao chép nguyên hồ sơ nhân sự dán vào chatbot để tóm tắt slide nhanh rồi mang đi trình bày ngay.",
        misread: "Tin rằng chatbot tự bảo vệ dữ liệu riêng tư và mọi con số phần trăm trình bày mượt mà trên slide đều đã được tính đúng.",
        reality: "Cổng 2 lớp bắt buộc khi dùng AI văn phòng: (1) Ẩn sạch dữ liệu cá nhân/nhạy cảm trước khi gửi đi, và (2) Đối chiếu lại mọi con số phần trăm, tổng hợp với bảng nguồn gốc trước khi phát hành."
      }).el);

      var pBtns = body.querySelectorAll("[data-pii-id]");
      for (var p = 0; p < pBtns.length; p++) {
        pBtns[p].addEventListener("click", function () {
          var id = this.getAttribute("data-pii-id");
          officeAiState.m3Redacted[id] = !officeAiState.m3Redacted[id];
          officeAiState.m3CheckedPii = false;
          renderOaiMission3(body, rootPanel);
        });
      }
      body.querySelector("#lab-m3-check-pii").addEventListener("click", function () {
        officeAiState.m3CheckedPii = true;
        renderOaiMission3(body, rootPanel);
      });
      body.querySelector("#lab-m3-reset-pii").addEventListener("click", function () {
        officeAiState.m3Redacted = {};
        officeAiState.m3CheckedPii = false;
        officeAiState.m3PiiPassed = false;
        renderOaiMission3(body, rootPanel);
      });
      var bBtns = body.querySelectorAll("[data-m3-b]");
      for (var bi = 0; bi < bBtns.length; bi++) {
        bBtns[bi].addEventListener("click", function () {
          officeAiState.m3BulletPick = this.getAttribute("data-m3-b");
          officeAiState.m3SlideChecked = false;
          renderOaiMission3(body, rootPanel);
        });
      }
      var fBtns = body.querySelectorAll("[data-m3-fix]");
      for (var fi = 0; fi < fBtns.length; fi++) {
        fBtns[fi].addEventListener("click", function () {
          officeAiState.m3FixPick = this.getAttribute("data-m3-fix");
          officeAiState.m3SlideChecked = false;
          renderOaiMission3(body, rootPanel);
        });
      }
      var csBtn = body.querySelector("#lab-m3-check-slide");
      if (csBtn) {
        csBtn.addEventListener("click", function () {
          officeAiState.m3SlideChecked = true;
          renderOfficeAiTab(rootPanel);
        });
      }
    }

    return createLabShell(container, {
      chapterId: "ch1",
      mode: ctx.mode,
      eyebrow: copy.eyebrow,
      title: copy.title,
      subtitle: copy.subtitle,
      activeTabId: defaultTab,
      tabs: [
        { id: "excel", label: "Địa chỉ $A$1 & Hàm IF / VLOOKUP" },
        { id: "mailmerge", label: "Mail Merge Alt+F9 Switches" },
        { id: "office-ai", label: "Thực hành Văn phòng & AI" }
      ],
      onTabChange: function (tabId, panel) {
        if (tabId === "mailmerge") renderMailMergeTab(panel);
        else if (tabId === "office-ai") renderOfficeAiTab(panel);
        else renderExcelTab(panel);
      }
    });
  }

  function mountPowerPointSlideLab(container, ctx, isOcean) {
    var slideState = {
      useMaster: false,
      fontSize: 14,
      bulletCount: 9,
      highContrast: false,
      checked: false
    };

    function evaluateSlide() {
      var issues = [];
      if (!slideState.useMaster) {
        issues.push("Logo và chân trang đang chèn thủ công trên từng slide — hãy đưa vào Slide Master để đồng bộ 1 lần cho toàn bài.");
      }
      if (slideState.fontSize < 20) {
        issues.push("Cỡ chữ thân bài " + slideState.fontSize + "pt quá nhỏ khi chiếu phòng học (nên từ 20pt–24pt trở lên).");
      }
      if (slideState.bulletCount > 6) {
        issues.push("Slide đang chứa " + slideState.bulletCount + " ý chữ (vi phạm quy tắc 6×6 — tối đa 6 dòng ngắn mỗi slide).");
      }
      if (!slideState.highContrast) {
        issues.push("Độ tương phản chữ/nền đang thấp, người ngồi cuối phòng khó đọc.");
      }
      return {
        passed: issues.length === 0,
        score: Math.round(((4 - issues.length) / 4) * 100),
        issues: issues
      };
    }

    function renderSlidePanel(panel) {
      var ev = evaluateSlide();
      var previewBg = slideState.highContrast ? "#0f172a" : "#334155";
      var previewFg = slideState.highContrast ? "#f8fafc" : "#94a3b8";
      var sampleBullets = [
        "Đặt logo & font mặc định trong Slide Master (View → Slide Master).",
        "Mỗi slide chỉ giữ 1 thông điệp chính, không dán nguyên đoạn Word.",
        "Giới hạn tối đa 6 gạch đầu dòng, mỗi dòng ngắn gọn dưới 6–8 từ.",
        "Cỡ chữ thân bài tối thiểu 20–24pt, tiêu đề 32–40pt.",
        "Dùng biểu đồ hoặc sơ đồ thay cho bảng số dày đặc.",
        "Kiểm tra tương phản chữ/nền trên máy chiếu trước khi trình bày.",
        "Chèn thêm ghi chú phụ dài dòng làm loãng sự tập trung của người nghe.",
        "Lặp lại tiêu đề phụ ở nhiều vị trí khác nhau trên cùng trang chiếu.",
        "Dùng nhiều hiệu ứng bay chữ rời rạc gây mất nhịp thuyết trình."
      ].slice(0, slideState.bulletCount);

      var bulletHtml = sampleBullets.map(function (txt) {
        return '<li style="font-size:' + Math.max(11, Math.round(slideState.fontSize * 0.62)) + 'px;line-height:1.45;">' + escHtml(txt) + "</li>";
      }).join("");

      var feedbackHtml = "";
      if (slideState.checked) {
        if (ev.passed) {
          feedbackHtml =
            '<div class="alert alert--success" style="margin-top:var(--sp-3);">' +
              '<p class="alert__title">Đạt chuẩn trình chiếu CSE122 (4/4 tiêu chí)</p>' +
              '<p class="alert__desc">Slide đã bật Slide Master đồng bộ, chữ dễ đọc từ xa, gọn trong quy tắc 6×6 và đủ tương phản.</p>' +
            "</div>";
        } else {
          feedbackHtml =
            '<div class="alert alert--warning" style="margin-top:var(--sp-3);">' +
              '<p class="alert__title">Chưa đạt chuẩn (' + ev.score + '/100) — cần tinh chỉnh ' + ev.issues.length + " điểm:</p>" +
              '<ul style="margin:6px 0 0;padding-left:18px;list-style:disc;font-size:var(--fs-sm);color:var(--c-text-secondary);">' +
                ev.issues.map(function (msg) { return "<li>" + escHtml(msg) + "</li>"; }).join("") +
              "</ul>" +
            "</div>";
        }
      }

      panel.innerHTML =
        '<div class="ppt-lab">' +
          '<div class="ppt-lab__controls">' +
            '<label class="ppt-lab__toggle">' +
              '<input type="checkbox" id="ppt-master-chk"' + (slideState.useMaster ? " checked" : "") + ">" +
              '<span><strong>Bật Slide Master</strong> — đồng bộ logo, font &amp; số trang cho toàn bộ bài chiếu</span>' +
            "</label>" +
            '<label class="ppt-lab__toggle">' +
              '<input type="checkbox" id="ppt-contrast-chk"' + (slideState.highContrast ? " checked" : "") + ">" +
              '<span><strong>Bật tương phản cao (WCAG AA)</strong> — chữ sáng rõ trên nền tối khi chiếu máy chiếu</span>' +
            "</label>" +
            '<div class="ppt-lab__range">' +
              '<div class="d-flex justify-content-between align-items-center">' +
                '<label for="ppt-font-range">Cỡ chữ thân slide</label>' +
                '<strong class="mono">' + slideState.fontSize + "pt</strong>" +
              "</div>" +
              '<input id="ppt-font-range" type="range" min="12" max="28" step="2" value="' + slideState.fontSize + '">' +
            "</div>" +
            '<div class="ppt-lab__range">' +
              '<div class="d-flex justify-content-between align-items-center">' +
                '<label for="ppt-bullet-range">Số dòng nội dung trên 1 slide</label>' +
                '<strong class="mono">' + slideState.bulletCount + " dòng</strong>" +
              "</div>" +
              '<input id="ppt-bullet-range" type="range" min="3" max="9" step="1" value="' + slideState.bulletCount + '">' +
            "</div>" +
            '<div class="d-flex flex-wrap" style="gap:var(--sp-3);margin-top:var(--sp-2);">' +
              '<button type="button" class="btn btn--primary" id="ppt-check-btn">Kiểm tra chuẩn trình chiếu</button>' +
              '<button type="button" class="btn btn--secondary" id="ppt-reset-btn">Đặt lại slide lỗi</button>' +
            "</div>" +
          "</div>" +
          '<div class="ppt-lab__preview" style="background:' + previewBg + ";color:" + previewFg + ';">' +
            '<div class="ppt-lab__slide-head">' +
              '<span class="mono" style="font-size:11px;opacity:0.85;">' + (slideState.useMaster ? "SLIDE MASTER · ĐỒNG BỘ 12/12 SLIDE" : "CHÈN THỦ CÔNG · CHƯA DÙNG MASTER") + "</span>" +
              '<span class="mono" style="font-size:11px;opacity:0.85;">CSE122</span>' +
            "</div>" +
            '<h4 class="ppt-lab__slide-title" style="color:' + previewFg + ';">Tổng kết kết quả thực hành Chương 1</h4>' +
            '<ul class="ppt-lab__slide-list">' + bulletHtml + "</ul>" +
            '<div class="ppt-lab__slide-foot mono">' +
              '<span>' + (slideState.useMaster ? "Chân trang tự động · Khoa CNTT" : "Thiếu chân trang thống nhất") + "</span>" +
              '<span>' + (slideState.useMaster ? "04 / 12" : "—") + "</span>" +
            "</div>" +
          "</div>" +
        "</div>" +
        feedbackHtml;

      var masterChk = panel.querySelector("#ppt-master-chk");
      var contrastChk = panel.querySelector("#ppt-contrast-chk");
      var fontRange = panel.querySelector("#ppt-font-range");
      var bulletRange = panel.querySelector("#ppt-bullet-range");
      var checkBtn = panel.querySelector("#ppt-check-btn");
      var resetBtn = panel.querySelector("#ppt-reset-btn");

      if (masterChk) masterChk.addEventListener("change", function () { slideState.useMaster = this.checked; slideState.checked = false; renderSlidePanel(panel); });
      if (contrastChk) contrastChk.addEventListener("change", function () { slideState.highContrast = this.checked; slideState.checked = false; renderSlidePanel(panel); });
      if (fontRange) fontRange.addEventListener("input", function () { slideState.fontSize = Number(this.value); slideState.checked = false; renderSlidePanel(panel); });
      if (bulletRange) bulletRange.addEventListener("input", function () { slideState.bulletCount = Number(this.value); slideState.checked = false; renderSlidePanel(panel); });
      if (checkBtn) checkBtn.addEventListener("click", function () {
        slideState.checked = true;
        if (evaluateSlide().passed) notifyComplete(ctx, "ch1-ppt-master", "ppt-master");
        renderSlidePanel(panel);
      });
      if (resetBtn) resetBtn.addEventListener("click", function () {
        slideState = { useMaster: false, fontSize: 14, bulletCount: 9, highContrast: false, checked: false };
        renderSlidePanel(panel);
      });
    }

    return createLabShell(container, {
      chapterId: "ch1",
      mode: ctx.mode,
      eyebrow: isOcean ? "Thực hành tương tác ngay · Tầng 1 (0–200m)" : "Thực hành tương tác ngay · Bài 08 PowerPoint",
      title: "Kiểm tra bố cục Slide Master & Quy tắc 6×6",
      subtitle: "Chỉnh 4 thông số bố cục trực tiếp trên mẫu slide bị lỗi bên phải rồi kiểm tra theo chuẩn thuyết trình CSE122.",
      activeTabId: "ppt-master",
      tabs: [
        { id: "ppt-master", label: "Slide Master & Quy tắc 6×6" }
      ],
      onTabChange: function (_, panel) {
        renderSlidePanel(panel);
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
      solved: { 0: false, 1: false, 2: false },
      hintState: { level: 0, collapsed: false }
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
        "</div>" +
        '<div class="lab-feedback ' + fbClass + '" aria-live="polite">' + escHtml(fbText) + "</div>" +
        '<div id="lab-bin-soc"></div>' +
        '<div id="lab-bin-bp"></div>';

      panel.querySelector("#lab-bin-soc").appendChild(createSocraticHintWidget({
        state: binState.hintState,
        steps: [
          "Tìm trọng số lũy thừa 2 lớn nhất nhưng vẫn nhỏ hơn hoặc bằng số mục tiêu (" + curCh.target + ").",
          "Sau khi bật bit đó, lấy số mục tiêu trừ đi trọng số vừa bật rồi lặp lại cho phần còn dư.",
          "Với mục tiêu hiện tại: hãy tách tổng các lũy thừa của 2 (" + curCh.hint + ")."
        ]
      }).el);

      panel.querySelector("#lab-bin-bp").appendChild(createBreakpointBox({
        unlocked: solvedCount === 3,
        title: "Soi chiếu sau thử thách Nhị phân 8-Bit",
        familiar: "Chữ cái 'A', số 65 và chuỗi 0100 0001 là ba thứ hoàn toàn khác nhau trong máy tính.",
        misread: "Máy tính có ô nhớ riêng lưu hình chữ 'A' và ô nhớ riêng lưu số 65.",
        reality: "Bên trong phần cứng chỉ có đúng một chuỗi điện áp 0 và 1 (01000001). Phần mềm quy ước đọc theo kiểu số nguyên thì ra 65, đọc theo bảng mã ASCII thì hiển thị chữ 'A'."
      }).el);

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
          binState.hintState = { level: 0, collapsed: false };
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
    }

    function renderStorageTab(panel) {
      var gb = storageState.gb;
      var bytes = gb * 1000000000;
      var gib = bytes / 1073741824;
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
        quizFb = "Chính xác! 1,000 × 10^9 / 2^30 = 931.32 GiB. Ổ cứng không hề bị thiếu dung lượng mà chỉ khác hệ đơn vị đo (hệ 10 vs hệ 2).";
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
      panel.querySelector("#lab-gb-range").addEventListener("input", function () {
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

    return createLabShell(container, {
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
     LAB 3 (CHƯƠNG 3): PARITY 2D, URL, CÁP QUANG & KIỂM LỖI, VẬT LÝ TCP/UDP
     (Aligned with docs/05)
     ============================================================ */

  function calcChecksumMod256(text) {
    var sum = 0;
    for (var i = 0; i < text.length; i++) sum += text.charCodeAt(i);
    return sum % 256;
  }

  function calcEvenParityText(text) {
    var ones = 0;
    for (var i = 0; i < text.length; i++) {
      var code = text.charCodeAt(i);
      while (code > 0) {
        ones += code & 1;
        code >>= 1;
      }
    }
    return ones % 2;
  }

  function flipTextBits(text, charIdx, bitMask) {
    var arr = text.split("");
    arr[charIdx] = String.fromCharCode(arr[charIdx].charCodeAt(0) ^ bitMask);
    return arr.join("");
  }

  function mountChapter3Lab(container, ctx) {
    var isOcean = ctx.mode === "ocean";
    var lid = String(ctx.lessonId || "").toLowerCase();
    var defaultTab = "parity";
    if (lid === "ch3-01" || lid === "ch3-02") defaultTab = "cable-map";
    else if (lid === "ch3-03" || lid === "ch3-04") defaultTab = "url";
    else if (lid === "ch3-05" || lid === "ch3-06") defaultTab = "transport";

    var copy = isOcean ? {
      eyebrow: "Thực hành tương tác ngay • Chặng 3",
      title: "Hành Lang Cáp Quang Đáy Biển: Parity 2D, Định Tuyến Gói & TCP/UDP",
      subtitle: "Tự sửa bit nhiễu bằng lưới Parity 2D, cắt cáp C3 giữa chừng xem 4 gói tin đổi tuyến, khám phá điểm mù kiểm lỗi và vật lý tốc độ ánh sáng trong sợi quang.",
      parityIntro: "Khung ảnh cảm biến 4×4 bit kèm bit chẵn lẻ hàng & cột (tổng 25 ô). Quy ước: tổng số bit 1 trên mỗi hàng và mỗi cột phải là số CHẴN.",
      srcNode: "ROV",
      dstNode: "DN-HUB",
      streamNames: {
        telemetry_arm: "Điều khiển tay máy ROV (20 gói × 128B)",
        sonar_video: "Video sonar trực tiếp (40 gói × 1200B)",
        science_photo: "Ảnh mẫu khoa học 120KB (100 gói × 1200B)"
      }
    } : {
      eyebrow: "Thực hành tương tác ngay • Chương 3",
      title: "Phòng Thí Nghiệm Mạng: Parity 2D, Định Tuyến Cáp Quang & TCP/UDP",
      subtitle: "Sửa lỗi bit trên lưới Parity 2D, giải phẫu URL, mô phỏng đứt cáp quang chuyển mạch gói và kiểm chứng độ trễ tốc độ ánh sáng + giao thức TCP/UDP.",
      parityIntro: "Ma trận gói tin 4×4 bit dữ liệu kèm 4 bit chẵn lẻ hàng, 4 bit chẵn lẻ cột và 1 bit góc (25 ô). Quy ước Even Parity: tổng bit 1 mỗi hàng/cột phải CHẴN.",
      srcNode: "MAY-GUI",
      dstNode: "MAY-NHAN",
      streamNames: {
        telemetry_arm: "Tín hiệu điều khiển thời gian thực (20 gói × 128B)",
        sonar_video: "Luồng gọi video trực tiếp (40 gói × 1200B)",
        science_photo: "Tệp báo cáo dữ liệu 120KB (100 gói × 1200B)"
      }
    };

    var INITIAL_GRID = [
      [0, 1, 1, 0],
      [1, 1, 1, 1],
      [0, 1, 0, 0],
      [1, 0, 1, 1]
    ];

    function cloneGrid(g) { return g.map(function (r) { return r.slice(); }); }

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
      injected: null,
      fixedCount: 0,
      lastMsg: "Lưới dữ liệu đang sạch (mọi hàng và cột đều chẵn). Bấm Gây nhiễu 1 bit để bắt đầu thử thách!",
      lastStatus: "is-info"
    };

    var urlSegments = [
      { id: "scheme", text: "https", sepAfter: "://", name: "Scheme (Giao thức)", explain: "Xác định giao thức truyền tải giữa trình duyệt và máy chủ. HTTPS bổ sung lớp mã hóa TLS bảo vệ dữ liệu trên đường truyền." },
      { id: "host", text: "lms.tinhocportal.edu.vn", sepAfter: "", name: "Hostname (Tên miền)", explain: "Địa chỉ máy chủ đích được hệ thống DNS phân giải sang địa chỉ IP (tên miền gốc là tinhocportal.edu.vn, lms là tên miền phụ)." },
      { id: "port", text: ":8443", sepAfter: "", name: "Port (Cổng dịch vụ)", explain: "Số hiệu cổng ứng dụng trên máy chủ. Nếu ẩn đi, HTTPS mặc định dùng cổng 443 và HTTP mặc định dùng cổng 80." },
      { id: "path", text: "/courses/cse122", sepAfter: "", name: "Path (Đường dẫn)", explain: "Chỉ định vị trí tài nguyên cụ thể (trang khóa học, tệp tin hoặc điểm cuối API) bên trong máy chủ." },
      { id: "query", text: "?view=lab", sepAfter: "", name: "Query (Tham số truy vấn)", explain: "Bắt đầu bằng dấu ?, truyền các cặp khóa=giá trị (nhiều cặp nối bằng &) để lọc hoặc tùy biến nội dung gửi lên máy chủ." },
      { id: "fragment", text: "#bai03", sepAfter: "", name: "Fragment (Neo vị trí)", explain: "Bắt đầu bằng dấu #, chỉ dẫn trình duyệt cuộn tới đúng mục bên trong trang. Phần này không được gửi lên máy chủ." }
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
          cellsHtml += '<button type="button" class="' + cls + '" data-r="' + r + '" data-c="' + c + '" aria-label="Ô dữ liệu hàng ' + (r + 1) + ' cột ' + (c + 1) + ', bit ' + v + '">' + v + "</button>";
        }
        cellsHtml += '<div class="lab-cell lab-cell--parity ' + (errs.rowErr[r] ? "is-error" : "is-ok") + '"><span>' + parityState.rowP[r] + "</span><small>" + (errs.rowErr[r] ? "Lẻ" : "Chẵn") + "</small></div>";
      }
      for (var c2 = 0; c2 < 4; c2++) {
        cellsHtml += '<div class="lab-cell lab-cell--parity ' + (errs.colErr[c2] ? "is-error" : "is-ok") + '"><span>' + parityState.colP[c2] + "</span><small>" + (errs.colErr[c2] ? "Lẻ" : "Chẵn") + "</small></div>";
      }
      cellsHtml += '<div class="lab-cell lab-cell--corner"><span>' + parityState.corner + "</span><small>Góc</small></div>";

      panel.innerHTML =
        '<p class="lab-hint">' + escHtml(copy.parityIntro) + "</p>" +
        '<div class="lab-controls">' +
          '<button type="button" class="lab-btn lab-btn--primary" id="lab-p-inject">Gây nhiễu 1 bit</button>' +
          '<button type="button" class="lab-btn lab-btn--ghost" id="lab-p-double">Thử điểm mù (2 bit cùng hàng)</button>' +
          '<button type="button" class="lab-btn lab-btn--secondary" id="lab-p-reset">Đặt lại lưới sạch</button>' +
        "</div>" +
        '<div class="lab-parity-wrap"><div class="lab-parity-grid" role="grid" aria-label="Ma trận kiểm lỗi Parity 2D 5x5">' + cellsHtml + "</div></div>" +
        '<div class="lab-feedback ' + parityState.lastStatus + '" aria-live="polite">' + escHtml(parityState.lastMsg) + "</div>";

      panel.querySelector("#lab-p-inject").addEventListener("click", function () {
        parityState.data = cloneGrid(INITIAL_GRID);
        var p = computeParity(parityState.data);
        parityState.rowP = p.rowP; parityState.colP = p.colP; parityState.corner = p.corner;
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
        parityState.rowP = p.rowP; parityState.colP = p.colP; parityState.corner = p.corner;
        parityState.data[1][0] = parityState.data[1][0] ? 0 : 1;
        parityState.data[1][2] = parityState.data[1][2] ? 0 : 1;
        parityState.injected = { doubleRow: 1 };
        parityState.lastStatus = "is-warn";
        parityState.lastMsg = "Điểm mù kinh điển của Parity 1 chiều: 2 bit trên Hàng 2 vừa bị đảo cùng lúc nên tổng hàng 2 vẫn CHẴN (bị đánh lừa!), nhưng 2 cột 1 và 3 vẫn phát hiện được lỗi Lẻ! Hãy mở thêm Tab Cáp quang & Kiểm lỗi để kiểm tra Checksum.";
        renderParityTab(panel);
      });
      panel.querySelector("#lab-p-reset").addEventListener("click", function () {
        parityState.data = cloneGrid(INITIAL_GRID);
        var p = computeParity(parityState.data);
        parityState.rowP = p.rowP; parityState.colP = p.colP; parityState.corner = p.corner;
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
            var badRows = [], badCols = [];
            for (var k = 0; k < 4; k++) {
              if (e2.rowErr[k]) badRows.push("Hàng " + (k + 1));
              if (e2.colErr[k]) badCols.push("Cột " + (k + 1));
            }
            parityState.lastStatus = "is-warn";
            parityState.lastMsg = "Vẫn còn lỗi chẵn lẻ ở " + (badRows.length ? badRows.join(", ") : "không có hàng nào") + " và " + (badCols.length ? badCols.join(", ") : "không có cột nào") + ".";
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
        return '<button type="button" class="lab-url-seg' + (isAct ? " is-active" : "") + (isDone ? " is-ok" : "") + '" data-seg-idx="' + idx + '">' + escHtml(seg.text) + "</button>" +
          (seg.sepAfter ? '<span class="lab-url-sep">' + escHtml(seg.sepAfter) + "</span>" : "");
      }).join("");

      var roleButtons = urlSegments.map(function (seg) {
        var isUsed = !!urlState.solved[seg.id];
        return '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm' + (isUsed ? " is-active" : "") + '" data-role-id="' + escHtml(seg.id) + '">' + escHtml(seg.name) + "</button>";
      }).join("");

      panel.innerHTML =
        '<div class="lab-section">' +
          '<div class="lab-label">Đã giải phẫu: ' + solvedCount + ' / ' + urlSegments.length + ' thành phần — Bấm chọn từng mảnh URL:</div>' +
          '<div class="lab-url-bar" role="group" aria-label="URL tương tác">' + segsHtml + "</div>" +
          '<p class="lab-hint">Mảnh đang chọn: <strong class="lab-code">' + escHtml(activeSeg.text) + "</strong> — Hãy chọn đúng tên thành phần bên dưới:</p>" +
          '<div class="lab-controls">' + roleButtons + "</div>" +
          '<div class="lab-actions"><button type="button" class="lab-btn lab-btn--secondary lab-btn--sm" id="lab-url-reset">Đặt lại</button></div>' +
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
            for (var n = 0; n < urlSegments.length; n++) {
              if (!urlState.solved[urlSegments[n].id]) { urlState.selectedSeg = n; break; }
            }
            if (Object.keys(urlState.solved).length === urlSegments.length) {
              urlState.feedback = "Xuất sắc! Bạn đã giải phẫu chính xác cả 6/6 thành phần của URL.";
              notifyComplete(ctx, "ch3-url", "url");
            }
          } else {
            urlState.fbClass = "is-warn";
            urlState.feedback = 'Chưa khớp! Mảnh "' + target.text + '" không phải thành phần đó. Chú ý dấu phân tách đứng ngay trước mảnh (://, :, /, ?, #).';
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

    /* --- Tab 3: Interactive SVG Subsea Cable Map + Checksum vs Parity Blind-Spot Lab --- */
    var cableState = {
      c3Cut: false,
      running: false,
      simMs: 0,
      arrived: [], // array of packet objects in arrival order
      reassembled: false,
      flaggedPkt2: false,
      blindMode: "flip1", // "flip1" | "flip2" | "swap"
      blindGate: { selected: "", committed: false, actualRevealed: false },
      blindTested: false,
      hintState: { level: 0, collapsed: false },
      timerId: null
    };

    var NET_NODES = {
      SRC: { x: 56, y: 120, label: copy.srcNode },
      A: { x: 205, y: 65, label: "TRAM-A" },
      B: { x: 205, y: 175, label: "TRAM-B" },
      C: { x: 385, y: 65, label: "TRAM-C" },
      D: { x: 385, y: 175, label: "TRAM-D" },
      DST: { x: 544, y: 120, label: copy.dstNode }
    };

    var NET_CABLES = [
      { id: "C1", from: "SRC", to: "A", ms: 10 },
      { id: "C2", from: "SRC", to: "B", ms: 25 },
      { id: "C3", from: "A", to: "C", ms: 8 },
      { id: "C4", from: "A", to: "D", ms: 18 },
      { id: "C5", from: "B", to: "D", ms: 15 },
      { id: "C6", from: "C", to: "DST", ms: 12 },
      { id: "C7", from: "D", to: "DST", ms: 20 }
    ];

    function buildCablePackets(isC3Cut) {
      // Exact docs/05 timings when C3 cut at t=20ms:
      // PKT-0: sent 0ms, SRC->A(10)->C(18)->DST(30) [passes C3 before t=20ms]
      // PKT-1: sent 8ms, SRC->B(33)->D(48)->DST(68) [load-balanced via B]
      // PKT-2: sent 12ms, arrives A at 22ms (>20ms!). If C3 cut -> A->D(40)->DST(60), else A->C(30)->DST(42). Corrupted 1-bit ('0100'->'0000')
      // PKT-3: sent 14ms, arrives A at 24ms (>20ms!). If C3 cut -> A->D(42)->DST(62), else A->C(32)->DST(44)
      return [
        {
          seq: 0, payload: "0110", expectedParity: 0, actualParity: 0, corrupted: false,
          sent: 0, hops: [["SRC", "A", 10], ["A", "C", 8], ["C", "DST", 12]], arrive: 30,
          color: "#38bdf8"
        },
        {
          seq: 1, payload: "1111", expectedParity: 0, actualParity: 0, corrupted: false,
          sent: 8, hops: [["SRC", "B", 25], ["B", "D", 15], ["D", "DST", 20]], arrive: 68,
          color: "#a78bfa"
        },
        {
          seq: 2, payload: "0000", expectedParity: 1, actualParity: 0, corrupted: true,
          sent: 12,
          hops: isC3Cut ? [["SRC", "A", 10], ["A", "D", 18], ["D", "DST", 20]] : [["SRC", "A", 10], ["A", "C", 8], ["C", "DST", 12]],
          arrive: isC3Cut ? 60 : 42,
          color: "#fb7185"
        },
        {
          seq: 3, payload: "1011", expectedParity: 1, actualParity: 1, corrupted: false,
          sent: 14,
          hops: isC3Cut ? [["SRC", "A", 10], ["A", "D", 18], ["D", "DST", 20]] : [["SRC", "A", 10], ["A", "C", 8], ["C", "DST", 12]],
          arrive: isC3Cut ? 62 : 44,
          color: "#34d399"
        }
      ];
    }

    function packetPosAt(pkt, tMs) {
      if (tMs <= pkt.sent) return { x: NET_NODES.SRC.x, y: NET_NODES.SRC.y, done: false, active: false };
      var elapsed = tMs - pkt.sent;
      var acc = 0;
      for (var i = 0; i < pkt.hops.length; i++) {
        var h = pkt.hops[i];
        var n1 = NET_NODES[h[0]];
        var n2 = NET_NODES[h[1]];
        var dur = h[2];
        if (elapsed <= acc + dur) {
          var frac = (elapsed - acc) / dur;
          return {
            x: n1.x + (n2.x - n1.x) * frac,
            y: n1.y + (n2.y - n1.y) * frac,
            done: false,
            active: true
          };
        }
        acc += dur;
      }
      return { x: NET_NODES.DST.x, y: NET_NODES.DST.y, done: true, active: false };
    }

    function stopCableTimer() {
      if (cableState.timerId) {
        clearInterval(cableState.timerId);
        cableState.timerId = null;
      }
      cableState.running = false;
    }

    function renderCableMapTab(panel) {
      var pkts = buildCablePackets(cableState.c3Cut);

      function buildSvg(tMs) {
        var cablesSvg = NET_CABLES.map(function (cb) {
          var n1 = NET_NODES[cb.from];
          var n2 = NET_NODES[cb.to];
          var isC3 = cb.id === "C3";
          var cut = isC3 && cableState.c3Cut;
          var mx = (n1.x + n2.x) / 2;
          var my = (n1.y + n2.y) / 2 - 8;
          return (
            '<g data-cable-id="' + cb.id + '" style="' + (isC3 ? "cursor:pointer;" : "") + '">' +
              '<line x1="' + n1.x + '" y1="' + n1.y + '" x2="' + n2.x + '" y2="' + n2.y + '"' +
              ' stroke="' + (cut ? "#cf6b7a" : (isC3 ? "#c99b49" : "#649bd4")) + '"' +
              ' stroke-width="' + (isC3 ? "4.5" : "3") + '"' +
              (cut ? ' stroke-dasharray="7 5"' : "") + " />" +
              '<rect x="' + (mx - 28) + '" y="' + (my - 11) + '" width="56" height="18" rx="5" fill="#1a212e" stroke="' + (cut ? "#cf6b7a" : "#3b78b8") + '" stroke-width="1" />' +
              '<text x="' + mx + '" y="' + (my + 2) + '" text-anchor="middle" fill="' + (cut ? "#fda4af" : "#e2e8f0") + '" font-size="10" font-family="monospace">' +
                (cut ? "C3 ĐỨT!" : (cb.id + " " + cb.ms + "ms")) +
              "</text>" +
            "</g>"
          );
        }).join("");

        var nodesSvg = Object.keys(NET_NODES).map(function (k) {
          var nd = NET_NODES[k];
          var isEnd = k === "SRC" || k === "DST";
          return (
            "<g>" +
              '<rect x="' + (nd.x - 36) + '" y="' + (nd.y - 17) + '" width="72" height="34" rx="8" fill="' + (isEnd ? "#2b579a" : "#1a212e") + '" stroke="#649bd4" stroke-width="1.5" />' +
              '<text x="' + nd.x + '" y="' + (nd.y + 4) + '" text-anchor="middle" fill="#f8fafc" font-size="10.5" font-weight="700" font-family="monospace">' + escHtml(nd.label) + "</text>" +
            "</g>"
          );
        }).join("");

        var pktsSvg = pkts.map(function (p) {
          var pos = packetPosAt(p, tMs);
          if (!pos.active && !pos.done) return "";
          var yOff = pos.done ? (p.seq - 1.5) * 14 : 0;
          return (
            "<g>" +
              '<circle cx="' + pos.x.toFixed(1) + '" cy="' + (pos.y + yOff).toFixed(1) + '" r="10" fill="' + p.color + '" stroke="#0d1117" stroke-width="2" />' +
              '<text x="' + pos.x.toFixed(1) + '" y="' + (pos.y + yOff + 3.5).toFixed(1) + '" text-anchor="middle" fill="#0d1117" font-size="9.5" font-weight="700" font-family="monospace">P' + p.seq + "</text>" +
            "</g>"
          );
        }).join("");

        return (
          '<svg viewBox="0 0 600 240" role="img" aria-label="Sa bàn cáp quang đáy biển 6 nút 7 đoạn cáp">' +
            cablesSvg + nodesSvg + pktsSvg +
            '<text x="14" y="226" fill="#9aa5b4" font-size="11" font-family="monospace">Thời gian mô phỏng: t = ' + Math.round(tMs) + 'ms | Nhấp trực tiếp vào cáp C3 để cắt giữa chừng</text>' +
          "</svg>"
        );
      }

      // Compute arrival order list at current simMs
      var arrivedList = pkts.filter(function (p) { return cableState.simMs >= p.arrive; });
      arrivedList.sort(function (a, b) { return a.arrive - b.arrive; });
      var seqOrderStr = arrivedList.map(function (p) { return p.seq; }).join(", ");
      var allArrived = arrivedList.length === 4;

      var displayTray = cableState.reassembled
        ? arrivedList.slice().sort(function (a, b) { return a.seq - b.seq; })
        : arrivedList;

      var trayHtml = displayTray.length
        ? '<div class="lab-table-wrap"><table class="lab-table">' +
            '<thead><tr><th>Thứ tự khay</th><th>Số hiệu (seq)</th><th>Dữ liệu 4-bit</th><th>Đến lúc</th><th>Kiểm tra chẵn lẻ</th></tr></thead>' +
            "<tbody>" +
              displayTray.map(function (p, i) {
                return (
                  "<tr>" +
                    '<th class="is-header">#' + (i + 1) + "</th>" +
                    '<td><strong>PKT-' + p.seq + "</strong></td>" +
                    '<td><code class="lab-code">' + escHtml(p.payload) + "</code></td>" +
                    "<td>" + p.arrive + " ms</td>" +
                    '<td class="' + (p.corrupted ? "is-error" : "is-ok") + '">' +
                      (p.corrupted ? "LỖI NHIỄU 1 BIT (yêu cầu gửi lại!)" : "Hợp lệ (Chẵn)") +
                    "</td>" +
                  "</tr>"
                );
              }).join("") +
            "</tbody></table></div>"
        : '<p class="lab-hint">Bấm <strong>Phóng 4 gói tin</strong> rồi nhấp vào tuyến cáp <strong>C3</strong> ngay khi gói tin đang chạy (hoặc bấm nút Cắt cáp C3) để quan sát chuyển mạch gói.</p>';

      // Checksum vs Parity blind-spot experiment
      var origChunks = ["ROV:", "DEEP", "SEA_", "OK!!"];
      var testChunks = origChunks.slice();
      var blindTitle = "";
      var blindExplain = "";
      if (cableState.blindMode === "flip1") {
        testChunks[2] = flipTextBits(origChunks[2], 0, 1); // 'SEA_' -> 'REA_'
        blindTitle = "Nhiễu 1 bit trên gói seq=2 ('S' -> 'R', bit_mask = 1)";
        blindExplain = "Đảo 1 bit làm tổng số bit 1 đổi từ lẻ sang chẵn -> Cả Parity (Sai) lẫn Checksum (56 vs 55) đều bắt được lỗi!";
      } else if (cableState.blindMode === "flip2") {
        testChunks[2] = flipTextBits(origChunks[2], 0, 3); // 'SEA_' -> 'PEA_'
        blindTitle = "Điểm mù Parity: Đảo 2 bit cùng lúc trên seq=2 ('S' -> 'P', bit_mask = 3)";
        blindExplain = "Đảo cùng lúc 2 bit giữ nguyên tính chẵn lẻ nên Parity báo HỢP LỆ (bị đánh lừa!), nhưng Checksum (56 vs 53) vẫn phát hiện lỗi!";
      } else {
        testChunks[1] = "EDEP"; // swap 'D' and 'E'
        blindTitle = "Điểm mù Checksum cộng đơn giản: Tráo vị trí 'DEEP' -> 'EDEP' trên seq=1";
        blindExplain = "Phép cộng có tính giao hoán (68+69 = 69+68) nên cả Parity (0) lẫn Checksum (30) đều KHÔNG đổi! Đây là lý do mạng thực phải dùng mã đa thức CRC.";
      }

      var blindRowsHtml = origChunks.map(function (orig, seq) {
        var recv = testChunks[seq];
        var pOrig = calcEvenParityText(orig);
        var pRecv = calcEvenParityText(recv);
        var cOrig = calcChecksumMod256(orig);
        var cRecv = calcChecksumMod256(recv);
        var pOk = pOrig === pRecv;
        var cOk = cOrig === cRecv;
        var mutated = orig !== recv;
        return (
          "<tr>" +
            '<th class="is-header">seq=' + seq + "</th>" +
            '<td><code class="lab-code">' + escHtml(orig) + "</code></td>" +
            '<td class="' + (mutated ? "is-highlight" : "") + '"><code class="lab-code">' + escHtml(recv) + "</code></td>" +
            '<td class="' + (mutated && pOk ? "is-error" : (pOk ? "is-ok" : "is-error")) + '">' + (pOk ? (mutated ? "ĐÚNG (Bị đánh lừa!)" : "Đúng") : "Bắt được lỗi") + "</td>" +
            '<td class="' + (mutated && cOk ? "is-error" : (cOk ? "is-ok" : "is-error")) + '">' + (cOk ? (mutated ? "ĐÚNG (Bị đánh lừa!)" : "Đúng (" + cRecv + ")") : "Bắt được lỗi (" + cOrig + " -> " + cRecv + ")") + "</td>" +
          "</tr>"
        );
      }).join("");

      var cableDone = allArrived && cableState.c3Cut && cableState.reassembled && cableState.blindTested;
      if (cableDone) notifyComplete(ctx, "ch3-cable-map", "cable-map");

      panel.innerHTML =
        '<div class="lab-card">' +
          '<div class="lab-card__title">Phần 1: Sa bàn Cáp quang đáy biển 6 nút — Cắt cáp C3 & Chuyển mạch gói</div>' +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn lab-btn--primary" id="lab-c-launch">' + (cableState.running ? "Đang truyền gói tin..." : "Phóng 4 gói tin (PKT-0..3)") + "</button>" +
            '<button type="button" class="lab-btn' + (cableState.c3Cut ? " is-active" : " lab-btn--ghost") + '" id="lab-c-cut">' + (cableState.c3Cut ? "Cáp C3 đã đứt (Đổi tuyến dự phòng)" : "Cắt cáp C3 giữa chừng") + "</button>" +
            '<button type="button" class="lab-btn lab-btn--secondary" id="lab-c-reset">Nối lại cáp & Đặt lại</button>' +
          "</div>" +
          '<div class="lab-svg-wrap" id="lab-c-svg">' + buildSvg(cableState.simMs) + "</div>" +
          '<div class="lab-stats-row">' +
            '<div class="lab-stat"><span>Thứ tự cập bến thực tế</span><strong>[' + (seqOrderStr || "chưa đến") + "]</strong></div>" +
            '<div class="lab-stat"><span>Trạng thái cáp C3</span><strong>' + (cableState.c3Cut ? "ĐỨT -> Đổi sang C4 (TRAM-A -> TRAM-D)" : "Hoạt động bình thường") + "</strong></div>" +
          "</div>" +
          trayHtml +
          (allArrived
            ? '<div class="lab-actions">' +
                '<button type="button" class="lab-btn lab-btn--primary lab-btn--sm" id="lab-c-reassemble"' + (cableState.reassembled ? " disabled" : "") + ">" +
                  (cableState.reassembled ? "Đã lắp ráp đúng thứ tự [0,1,2,3] & gắn cờ lỗi PKT-2" : "Lắp ráp lại theo số thứ tự (seq) & gắn cờ lỗi PKT-2") +
                "</button>" +
              "</div>"
            : "") +
          (allArrived && cableState.c3Cut
            ? '<div class="lab-feedback is-ok" aria-live="polite">Gói tin cập bến theo thứ tự đảo lộn [' + escHtml(seqOrderStr) + '] vì PKT-0 đi qua C3 trước khi đứt (30ms), PKT-2 & PKT-3 rẽ tuyến dự phòng C4 (60-62ms), còn PKT-1 đi tuyến dài TRAM-B (68ms). Máy nhận vẫn ghép đúng ảnh nhờ trường seq và phát hiện PKT-2 bị nhiễu!</div>'
            : "") +
        "</div>" +
        '<div class="lab-card">' +
          '<div class="lab-card__title">Phần 2: Thí nghiệm Điểm mù Kiểm lỗi (Parity vs Checksum vs CRC)</div>' +
          '<div id="lab-c-gate"></div>' +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn lab-btn--sm' + (cableState.blindMode === "flip1" ? " is-active" : " lab-btn--ghost") + '" data-bm="flip1"' + (!cableState.blindGate.committed ? " disabled" : "") + ">1. Nhiễu 1 bit ('S' -> 'R')</button>" +
            '<button type="button" class="lab-btn lab-btn--sm' + (cableState.blindMode === "flip2" ? " is-active" : " lab-btn--ghost") + '" data-bm="flip2"' + (!cableState.blindGate.committed ? " disabled" : "") + ">2. Điểm mù Parity: đảo 2 bit ('S' -> 'P')</button>" +
            '<button type="button" class="lab-btn lab-btn--sm' + (cableState.blindMode === "swap" ? " is-active" : " lab-btn--ghost") + '" data-bm="swap"' + (!cableState.blindGate.committed ? " disabled" : "") + ">3. Điểm mù Checksum: tráo 'DEEP' -> 'EDEP'</button>" +
          "</div>" +
          (cableState.blindTested
            ? '<p class="lab-hint"><strong>' + escHtml(blindTitle) + "</strong></p>" +
              '<div class="lab-table-wrap"><table class="lab-table">' +
                '<thead><tr><th>Gói</th><th>Gốc gửi đi</th><th>Nhận thực tế</th><th>Kiểm tra Parity</th><th>Kiểm tra Checksum (mod 256)</th></tr></thead>' +
                "<tbody>" + blindRowsHtml + "</tbody>" +
              "</table></div>" +
              '<div class="lab-feedback ' + (cableState.blindMode === "flip1" ? "is-ok" : "is-warn") + '" aria-live="polite">' + escHtml(blindExplain) + "</div>"
            : '<p class="lab-hint">Khóa dự đoán ở hộp phía trên rồi chọn 1 trong 3 thí nghiệm để kiểm chứng bảng so sánh Parity và Checksum.</p>') +
        "</div>" +
        '<div id="lab-c-hint"></div>' +
        '<div id="lab-c-bp"></div>';

      var gate = createPredictGate({
        state: cableState.blindGate,
        title: "Dự đoán trước khi thử điểm mù kiểm lỗi",
        prompt: "Nếu nhiễu đáy biển làm đảo CÙNG LÚC 2 bit trong ký tự 'S' (biến 'SEA_' thành 'PEA_'), phép kiểm tra Chẵn lẻ (Parity) và Tổng kiểm tra (Checksum) sẽ báo thế nào?",
        choices: [
          { value: "both-catch", label: "Cả Parity lẫn Checksum đều bắt được lỗi." },
          { value: "parity-fooled", label: "Parity bị đánh lừa (vẫn báo Đúng), nhưng Checksum vẫn bắt được lỗi." },
          { value: "both-fooled", label: "Cả hai đều bị đánh lừa." }
        ],
        correctValue: "parity-fooled",
        actualText: "Đảo 2 bit làm số bit 1 đổi chẵn lần nên Parity vẫn khớp (bị đánh lừa!), còn tổng mã ASCII giảm từ 56 xuống 53 nên Checksum bắt được ngay!",
        unlockLabel: "Chạy thí nghiệm điểm mù",
        onCommit: function () {
          cableState.blindMode = "flip2";
          cableState.blindTested = true;
          cableState.blindGate.actualRevealed = true;
          renderCableMapTab(panel);
        },
        onReset: function () {
          cableState.blindTested = false;
          renderCableMapTab(panel);
        }
      });
      panel.querySelector("#lab-c-gate").appendChild(gate.el);

      panel.querySelector("#lab-c-hint").appendChild(createSocraticHintWidget({
        state: cableState.hintState,
        steps: [
          "Ở Sa bàn cáp quang: hãy bấm Phóng 4 gói tin và bấm cắt cáp C3 (hoặc nhấp vào đoạn C3 trên hình) để thấy gói PKT-2, PKT-3 rẽ sang đường C4.",
          "Khi gói tin đi các tuyến có độ trễ khác nhau, gói gửi sau có thể đến trước — máy nhận sắp xếp lại nhờ trường số thứ tự seq.",
          "Ở Phần 2: sau khi thử đảo 2 bit ('S'->'P'), hãy bấm tiếp nút 3 (tráo 'DEEP'->'EDEP') để thấy hạn chế của phép cộng Checksum."
        ]
      }).el);

      panel.querySelector("#lab-c-bp").appendChild(createBreakpointBox({
        unlocked: cableDone,
        title: "Soi chiếu sau thực hành Cáp quang & Kiểm lỗi",
        familiar: "Đứt một đoạn cáp biển thì mọi dữ liệu đang gửi đều mất sạch, và có bit kiểm tra chẵn lẻ là đủ phát hiện mọi lỗi.",
        misread: "Dữ liệu đi theo một ống cố định duy nhất, còn Parity hay Checksum cộng đơn giản thì không thể bị qua mặt.",
        reality: "Mạng Internet dùng chuyển mạch gói: mỗi gói tự rẽ nhánh theo từng chặng bộ định tuyến, có thể đến sai thứ tự và được ghép lại theo seq. Parity mù với lỗi 2-bit và Checksum cộng mù với lỗi tráo chỗ, nên mạng thật dùng mã CRC."
      }).el);

      function bindCableClick() {
        var c3El = panel.querySelector('[data-cable-id="C3"]');
        if (c3El) {
          c3El.addEventListener("click", function () {
            cableState.c3Cut = !cableState.c3Cut;
            if (!cableState.running && cableState.simMs >= 68) {
              cableState.simMs = 68;
            }
            renderCableMapTab(panel);
          });
        }
      }
      bindCableClick();

      panel.querySelector("#lab-c-launch").addEventListener("click", function () {
        stopCableTimer();
        cableState.running = true;
        cableState.simMs = 0;
        cableState.reassembled = false;
        cableState.timerId = setInterval(function () {
          cableState.simMs += 4;
          var curPkts = buildCablePackets(cableState.c3Cut);
          var svgWrap = panel.querySelector("#lab-c-svg");
          if (svgWrap) {
            svgWrap.innerHTML = buildSvg(cableState.simMs);
            bindCableClick();
          }
          if (cableState.simMs >= 70) {
            cableState.simMs = 70;
            stopCableTimer();
            renderCableMapTab(panel);
          }
        }, 120);
        renderCableMapTab(panel);
      });

      panel.querySelector("#lab-c-cut").addEventListener("click", function () {
        cableState.c3Cut = true;
        if (!cableState.running && cableState.simMs === 0) {
          cableState.simMs = 70;
        }
        renderCableMapTab(panel);
      });

      panel.querySelector("#lab-c-reset").addEventListener("click", function () {
        stopCableTimer();
        cableState.c3Cut = false;
        cableState.simMs = 0;
        cableState.reassembled = false;
        renderCableMapTab(panel);
      });

      var reBtn = panel.querySelector("#lab-c-reassemble");
      if (reBtn) {
        reBtn.addEventListener("click", function () {
          cableState.reassembled = true;
          renderCableMapTab(panel);
        });
      }

      var bmBtns = panel.querySelectorAll("[data-bm]");
      for (var m = 0; m < bmBtns.length; m++) {
        bmBtns[m].addEventListener("click", function () {
          cableState.blindMode = this.getAttribute("data-bm");
          cableState.blindTested = true;
          cableState.blindGate.actualRevealed = true;
          renderCableMapTab(panel);
        });
      }

      return stopCableTimer;
    }

    /* --- Tab 4: Fiber Physics & TCP/UDP SLA Selector (docs/05 Z4) --- */
    var V_FIBER_KM_S = 299792.458 / 1.468; // 204218.2956 km/s
    var transState = {
      distanceKm: 13500,
      hops: 14,
      bandwidthMbps: 100,
      lossPct: 5,
      plan: { telemetry_arm: "TCP", sonar_video: "TCP", science_photo: "TCP" },
      checkedSla: false,
      slaSolved: false,
      hintState: { level: 0, collapsed: false }
    };

    function calcFiberPhysics(distKm, pktBytes, bwMbps, hops) {
      var propOneWay = (distKm / V_FIBER_KM_S) * 1000;
      var transMs = (pktBytes * 8) / (bwMbps * 1000000) * 1000;
      var procOneWay = hops * 0.4;
      var oneWayFirst = propOneWay + procOneWay + transMs;
      var minRtt = 2 * (propOneWay + procOneWay);
      return {
        propOneWay: propOneWay,
        transMs: transMs,
        procOneWay: procOneWay,
        oneWayFirst: oneWayFirst,
        minRtt: minRtt
      };
    }

    function simTransport(proto, distKm, totalPkts, pktBytes, bwMbps, lossRate, hops) {
      var phys = calcFiberPhysics(distKm, pktBytes, bwMbps, hops);
      var rtt = phys.minRtt;
      var oneWay = phys.oneWayFirst;
      var tail = Math.max(0, totalPkts - 1) * phys.transMs;
      var lost = Math.round(totalPkts * lossRate);
      if (proto === "UDP") {
        var integ = totalPkts ? ((totalPkts - lost) / totalPkts) * 100 : 100;
        return {
          protocol: "UDP", handshake: 0, retx: 0,
          firstMs: oneWay, completeMs: oneWay + tail, integrity: integ, minRtt: rtt
        };
      }
      var hs = rtt;
      var retxRounds = lost === 0 ? 0 : (lossRate < 0.10 ? 1 : 2);
      var retxMs = retxRounds * rtt;
      var firstMs = hs + oneWay;
      return {
        protocol: "TCP", handshake: hs, retx: retxMs,
        firstMs: firstMs, completeMs: firstMs + tail + retxMs, integrity: 100, minRtt: rtt
      };
    }

    function renderTransportTab(panel) {
      var phys = calcFiberPhysics(transState.distanceKm, 1200, transState.bandwidthMbps, transState.hops);
      var lossRate = transState.lossPct / 100;
      var tcpRef = simTransport("TCP", transState.distanceKm, 40, 1200, transState.bandwidthMbps, lossRate, transState.hops);
      var udpRef = simTransport("UDP", transState.distanceKm, 40, 1200, transState.bandwidthMbps, lossRate, transState.hops);
      var maxBar = Math.max(tcpRef.completeMs, udpRef.completeMs, 100);

      var streamsCfg = [
        { key: "telemetry_arm", name: copy.streamNames.telemetry_arm, pkts: 20, bytes: 128, maxFirst: 100, minInteg: 90 },
        { key: "sonar_video", name: copy.streamNames.sonar_video, pkts: 40, bytes: 1200, maxFirst: 120, minInteg: 90 },
        { key: "science_photo", name: copy.streamNames.science_photo, pkts: 100, bytes: 1200, maxFirst: 500, minInteg: 100 }
      ];

      var allPass = true;
      var slaRowsHtml = streamsCfg.map(function (st) {
        var proto = transState.plan[st.key];
        // Evaluate on the reference 13,500 km trans-Pacific link at 5% loss or current sliders
        var sim = simTransport(proto, transState.distanceKm, st.pkts, st.bytes, transState.bandwidthMbps, lossRate, transState.hops);
        var okLat = sim.firstMs <= st.maxFirst;
        var okInt = sim.integrity >= st.minInteg;
        var ok = okLat && okInt;
        if (!ok) allPass = false;
        return (
          "<tr>" +
            "<td><strong>" + escHtml(st.name) + "</strong><br><small class=\"lab-hint\">Yêu cầu: gói đầu &lt;= " + st.maxFirst + " ms, toàn vẹn &gt;= " + st.minInteg + "%</small></td>" +
            '<td><div class="lab-controls">' +
              '<button type="button" class="lab-btn lab-btn--sm' + (proto === "TCP" ? " is-active" : " lab-btn--ghost") + '" data-sla="' + st.key + ':TCP">TCP</button>' +
              '<button type="button" class="lab-btn lab-btn--sm' + (proto === "UDP" ? " is-active" : " lab-btn--ghost") + '" data-sla="' + st.key + ':UDP">UDP</button>' +
            "</div></td>" +
            '<td class="' + (okLat ? "is-ok" : "is-error") + '">' + formatDec(sim.firstMs, 1) + " ms</td>" +
            '<td class="' + (okInt ? "is-ok" : "is-error") + '">' + formatDec(sim.integrity, 1) + "%</td>" +
            '<td class="' + (ok ? "is-ok" : "is-error") + '">' + (ok ? "ĐẠT SLA" : (!okLat ? "Trễ quá ngưỡng" : "Mất dữ liệu")) + "</td>" +
          "</tr>"
        );
      }).join("");

      if (transState.checkedSla && allPass && transState.distanceKm >= 10000 && transState.lossPct > 0) {
        transState.slaSolved = true;
        notifyComplete(ctx, "ch3-transport", "transport");
      }

      var tcpHsPct = (tcpRef.handshake / maxBar) * 100;
      var tcpDataPct = ((tcpRef.completeMs - tcpRef.handshake - tcpRef.retx) / maxBar) * 100;
      var tcpRetxPct = (tcpRef.retx / maxBar) * 100;
      var udpDataPct = (udpRef.completeMs / maxBar) * 100;

      panel.innerHTML =
        '<div class="lab-card">' +
          '<div class="lab-card__title">Phần 1: Sàn độ trễ tốc độ ánh sáng trong sợi quang (n = 1.468 -> v = 204,218 km/s)</div>' +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-route="sg">Đà Nẵng - Singapore (2.500 km, 6 chặng)</button>' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-route="us">Đà Nẵng - San Jose (13.500 km, 14 chặng)</button>' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-bw="100">Băng thông 100 Mbps</button>' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-bw="10000">Nâng 100x -> 10 Gbps</button>' +
          "</div>" +
          '<div class="lab-slider-row"><label for="lab-t-dist">Chiều dài cáp (km)</label><input id="lab-t-dist" type="range" min="500" max="20000" step="500" value="' + transState.distanceKm + '"><span class="lab-code">' + formatInt(transState.distanceKm) + " km</span></div>" +
          '<div class="lab-slider-row"><label for="lab-t-bw">Băng thông (Mbps)</label><input id="lab-t-bw" type="range" min="10" max="10000" step="10" value="' + transState.bandwidthMbps + '"><span class="lab-code">' + formatInt(transState.bandwidthMbps) + " Mbps</span></div>" +
          '<div class="lab-slider-row"><label for="lab-t-loss">Tỷ lệ mất gói (%)</label><input id="lab-t-loss" type="range" min="0" max="15" step="1" value="' + transState.lossPct + '"><span class="lab-code">' + transState.lossPct + "%</span></div>" +
          '<div class="lab-readout-grid">' +
            '<div class="lab-readout"><span class="lab-readout__label">Lan truyền ánh sáng (1 chiều)</span><strong class="lab-readout__val">' + formatDec(phys.propOneWay, 2) + " ms</strong></div>" +
            '<div class="lab-readout"><span class="lab-readout__label">Thời gian đẩy gói (1200B)</span><strong class="lab-readout__val">' + formatDec(phys.transMs, 4) + " ms</strong></div>" +
            '<div class="lab-readout"><span class="lab-readout__label">Xử lý ' + transState.hops + ' chặng router</span><strong class="lab-readout__val">' + formatDec(phys.procOneWay, 2) + " ms</strong></div>" +
            '<div class="lab-readout"><span class="lab-readout__label">Độ trễ khứ hồi tối thiểu (RTT)</span><strong class="lab-readout__val">' + formatDec(phys.minRtt, 2) + " ms</strong></div>" +
          "</div>" +
          '<div class="lab-section">' +
            '<div class="lab-label">So sánh dòng thời gian 40 gói × 1200B (TCP vs UDP):</div>' +
            '<div class="lab-timeline-row"><strong>TCP</strong><div class="lab-timeline-track">' +
              '<span class="lab-tl-seg lab-tl-seg--hs" style="width:' + formatDec(tcpHsPct, 1) + '%">Bắt tay</span>' +
              '<span class="lab-tl-seg lab-tl-seg--data" style="width:' + formatDec(tcpDataPct, 1) + '%">Truyền</span>' +
              (tcpRetxPct > 0 ? '<span class="lab-tl-seg lab-tl-seg--retx" style="width:' + formatDec(tcpRetxPct, 1) + '%">Gửi lại</span>' : "") +
            '</div><span class="lab-code">' + formatDec(tcpRef.completeMs, 1) + " ms (100%)</span></div>" +
            '<div class="lab-timeline-row"><strong>UDP</strong><div class="lab-timeline-track">' +
              '<span class="lab-tl-seg lab-tl-seg--udp" style="width:' + formatDec(udpDataPct, 1) + '%">0-RTT bắn thẳng</span>' +
            '</div><span class="lab-code">' + formatDec(udpRef.completeMs, 1) + " ms (" + formatDec(udpRef.integrity, 0) + "%)</span></div>" +
          "</div>" +
        "</div>" +
        '<div class="lab-card">' +
          '<div class="lab-card__title">Phần 2: Chọn giao thức TCP/UDP đạt chuẩn SLA cho 3 luồng dữ liệu đồng thời</div>' +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-plan="all-tcp">Thử toàn bộ TCP</button>' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-plan="all-udp">Thử toàn bộ UDP</button>' +
            '<button type="button" class="lab-btn lab-btn--primary lab-btn--sm" id="lab-t-check-sla">Kiểm định cấu hình SLA</button>' +
          "</div>" +
          '<div class="lab-table-wrap"><table class="lab-table">' +
            '<thead><tr><th>Luồng dữ liệu</th><th>Chọn giao thức</th><th>Gói đầu đến</th><th>Toàn vẹn</th><th>Kết quả SLA</th></tr></thead>' +
            "<tbody>" + slaRowsHtml + "</tbody>" +
          "</table></div>" +
          '<div class="lab-feedback ' + (allPass ? "is-ok" : "is-warn") + '" aria-live="polite">' +
            (allPass
              ? "Hoàn hảo! Kiến trúc lai (UDP cho điều khiển & video thời gian thực để tránh chờ bắt tay/gửi lại; TCP cho tệp khoa học bắt buộc nguyên vẹn 100%) vượt qua cả 3/3 ngưỡng SLA!"
              : "Cấu hình hiện tại chưa đạt đủ 3/3 SLA. Hãy để ý: trên tuyến xuyên đại dương 13.500 km, riêng bắt tay 1 RTT của TCP đã tốn hơn 143 ms!") +
          "</div>" +
        "</div>" +
        '<div id="lab-t-hint"></div>' +
        '<div id="lab-t-bp"></div>';

      panel.querySelector("#lab-t-hint").appendChild(createSocraticHintWidget({
        state: transState.hintState,
        steps: [
          "Thử bấm Đà Nẵng - San Jose (13.500 km) rồi đổi giữa 100 Mbps và 10 Gbps: bạn thấy min RTT (143.41 ms) có giảm đi chút nào không?",
          "Vì TCP mất 1 RTT bắt tay trước khi gửi dữ liệu đầu tiên, tổng độ trễ gói đầu lên tới ~215 ms — vượt xa giới hạn 100 ms và 120 ms.",
          "Dùng UDP cho 2 luồng cần tốc độ tức thì (chấp nhận rớt <=10% mẫu cũ) và dùng TCP cho luồng ảnh/tệp yêu cầu toàn vẹn 100%."
        ]
      }).el);

      panel.querySelector("#lab-t-bp").appendChild(createBreakpointBox({
        unlocked: transState.slaSolved,
        title: "Soi chiếu sau thực hành Vật lý cáp quang & TCP/UDP",
        familiar: "Nâng gói cước Internet từ 100 Mbps lên 10 Gbps sẽ làm giảm độ trễ chơi game/điều khiển xuyên lục địa xuống gần 0 ms, và TCP lúc nào cũng tốt hơn UDP.",
        misread: "Nhầm lẫn giữa Băng thông (độ rộng đường ống) với Độ trễ lan truyền (vận tốc ánh sáng trong sợi thủy tinh).",
        reality: "Ánh sáng trong lõi cáp quang chỉ đi tối đa ~204.218 km/s nên 13.500 km luôn có sàn trễ vật lý ~143 ms khứ hồi dù băng thông lớn tới đâu. Do đó ứng dụng thực tế luôn kết hợp linh hoạt TCP (ưu tiên toàn vẹn) và UDP (ưu tiên độ trễ thấp)."
      }).el);

      var rBtns = panel.querySelectorAll("[data-route]");
      for (var r = 0; r < rBtns.length; r++) {
        rBtns[r].addEventListener("click", function () {
          if (this.getAttribute("data-route") === "sg") { transState.distanceKm = 2500; transState.hops = 6; }
          else { transState.distanceKm = 13500; transState.hops = 14; }
          renderTransportTab(panel);
        });
      }
      var bwBtns = panel.querySelectorAll("[data-bw]");
      for (var b = 0; b < bwBtns.length; b++) {
        bwBtns[b].addEventListener("click", function () {
          transState.bandwidthMbps = parseInt(this.getAttribute("data-bw"), 10);
          renderTransportTab(panel);
        });
      }
      panel.querySelector("#lab-t-dist").addEventListener("input", function () {
        transState.distanceKm = parseInt(this.value, 10);
        renderTransportTab(panel);
      });
      panel.querySelector("#lab-t-bw").addEventListener("input", function () {
        transState.bandwidthMbps = parseInt(this.value, 10);
        renderTransportTab(panel);
      });
      panel.querySelector("#lab-t-loss").addEventListener("input", function () {
        transState.lossPct = parseInt(this.value, 10);
        renderTransportTab(panel);
      });
      var slaBtns = panel.querySelectorAll("[data-sla]");
      for (var s = 0; s < slaBtns.length; s++) {
        slaBtns[s].addEventListener("click", function () {
          var p = this.getAttribute("data-sla").split(":");
          transState.plan[p[0]] = p[1];
          transState.checkedSla = true;
          renderTransportTab(panel);
        });
      }
      var plBtns = panel.querySelectorAll("[data-plan]");
      for (var pl = 0; pl < plBtns.length; pl++) {
        plBtns[pl].addEventListener("click", function () {
          var v = this.getAttribute("data-plan") === "all-tcp" ? "TCP" : "UDP";
          transState.plan = { telemetry_arm: v, sonar_video: v, science_photo: v };
          transState.checkedSla = true;
          renderTransportTab(panel);
        });
      }
      panel.querySelector("#lab-t-check-sla").addEventListener("click", function () {
        transState.checkedSla = true;
        renderTransportTab(panel);
      });
    }

    return createLabShell(container, {
      chapterId: "ch3",
      mode: ctx.mode,
      eyebrow: copy.eyebrow,
      title: copy.title,
      subtitle: copy.subtitle,
      activeTabId: defaultTab,
      tabs: [
        { id: "parity", label: "Lưới Kiểm Lỗi Parity 2D" },
        { id: "url", label: "Giải phẫu URL tương tác" },
        { id: "cable-map", label: "Cáp quang & Kiểm lỗi" },
        { id: "transport", label: "Vật lý truyền tải & TCP/UDP" }
      ],
      onTabChange: function (tabId, panel) {
        if (tabId === "url") renderUrlTab(panel);
        else if (tabId === "cable-map") return renderCableMapTab(panel);
        else if (tabId === "transport") renderTransportTab(panel);
        else renderParityTab(panel);
      }
    });
  }

  /* ============================================================
     REUSABLE LAB MODULE: PHÒNG LAB DỮ LIỆU & AI (rov-ai, docs/06)
     Mounted as Tab 3 of Chapter 4 (default for ch4-06) AND Tab 4 of Chapter 5
     Supports both mode === "ocean" and mode === "standard"
     ============================================================ */

  var ROV_SHALLOW_SAMPLES = [
    { id: "SH-01", oceanName: "Cá hề vây cam", stdName: "Sinh vật bơi nhanh #01", depth_m: 18, length_cm: 11.0, biolum_lux: 0.0, edge_sharpness: 0.25, motion_mps: 0.65, label: "marine_life" },
    { id: "SH-02", oceanName: "Cá ngừ con", stdName: "Sinh vật di chuyển nhanh #02", depth_m: 45, length_cm: 32.0, biolum_lux: 0.0, edge_sharpness: 0.30, motion_mps: 1.10, label: "marine_life" },
    { id: "SH-03", oceanName: "Rùa biển xanh", stdName: "Động vật thủy sinh lớn #03", depth_m: 30, length_cm: 68.0, biolum_lux: 0.0, edge_sharpness: 0.35, motion_mps: 0.50, label: "marine_life" },
    { id: "SH-04", oceanName: "Sứa pha lê (Aequorea)", stdName: "Sinh vật trôi nhẹ phát sáng yếu #04", depth_m: 60, length_cm: 22.0, biolum_lux: 0.1, edge_sharpness: 0.20, motion_mps: 0.12, label: "marine_life" },
    { id: "SH-05", oceanName: "Cá đuối đốm xanh", stdName: "Sinh vật tầng đáy nông #05", depth_m: 85, length_cm: 48.0, biolum_lux: 0.0, edge_sharpness: 0.28, motion_mps: 0.42, label: "marine_life" },
    { id: "SH-06", oceanName: "Cua rạn san hô (nằm im)", stdName: "Giáp xác vỏ cứng đứng yên #06", depth_m: 24, length_cm: 14.0, biolum_lux: 0.0, edge_sharpness: 0.58, motion_mps: 0.08, label: "marine_life" },
    { id: "SH-07", oceanName: "Chai nhựa PET", stdName: "Chai nhựa PET trôi nổi", depth_m: 12, length_cm: 21.0, biolum_lux: 0.0, edge_sharpness: 0.88, motion_mps: 0.05, label: "trash" },
    { id: "SH-08", oceanName: "Túi nylon trắng", stdName: "Túi nylon mỏng", depth_m: 25, length_cm: 34.0, biolum_lux: 0.0, edge_sharpness: 0.48, motion_mps: 0.08, label: "trash" },
    { id: "SH-09", oceanName: "Hộp xốp vỡ", stdName: "Mảnh hộp xốp đóng gói", depth_m: 8, length_cm: 19.0, biolum_lux: 0.0, edge_sharpness: 0.92, motion_mps: 0.04, label: "trash" },
    { id: "SH-10", oceanName: "Lon nhôm bẹp", stdName: "Vỏ lon kim loại bẹp", depth_m: 55, length_cm: 12.0, biolum_lux: 0.0, edge_sharpness: 0.85, motion_mps: 0.02, label: "trash" },
    { id: "SH-11", oceanName: "Mảnh lưới cước", stdName: "Mảnh lưới sợi tổng hợp", depth_m: 110, length_cm: 52.0, biolum_lux: 0.0, edge_sharpness: 0.62, motion_mps: 0.06, label: "trash" },
    { id: "SH-12", oceanName: "Nắp chai nhựa", stdName: "Nắp chai nhựa cứng", depth_m: 40, length_cm: 3.5, biolum_lux: 0.0, edge_sharpness: 0.79, motion_mps: 0.03, label: "trash" }
  ];

  var ROV_Z2_TWILIGHT = {
    id: "TW-01", oceanName: "Mực đom đóm Chạng Vạng", stdName: "Sinh vật phát quang tầng sâu 650m",
    depth_m: 650, length_cm: 15.0, biolum_lux: 6.8, edge_sharpness: 0.46, motion_mps: 0.10, label: "marine_life"
  };

  var ROV_MIDNIGHT_SAMPLES = [
    { id: "DP-01", oceanName: "Cá lồng đèn vực sâu", stdName: "Sinh vật phát quang #D1", depth_m: 2400, length_cm: 14.0, biolum_lux: 8.5, edge_sharpness: 0.52, motion_mps: 0.06, label: "marine_life" },
    { id: "DP-02", oceanName: "Sứa lược phát quang", stdName: "Sinh vật phát quang #D2", depth_m: 1850, length_cm: 18.5, biolum_lux: 7.2, edge_sharpness: 0.35, motion_mps: 0.08, label: "marine_life" },
    { id: "DP-03", oceanName: "Mực ma cà rồng", stdName: "Sinh vật phát quang #D3", depth_m: 1450, length_cm: 28.0, biolum_lux: 6.4, edge_sharpness: 0.48, motion_mps: 0.12, label: "marine_life" },
    { id: "DP-04", oceanName: "Cá rồng biển sâu", stdName: "Sinh vật phát quang #D4", depth_m: 2900, length_cm: 32.0, biolum_lux: 5.8, edge_sharpness: 0.60, motion_mps: 0.18, label: "marine_life" },
    { id: "DP-05", oceanName: "Tôm kính vực tối", stdName: "Sinh vật phát quang #D5", depth_m: 2100, length_cm: 12.0, biolum_lux: 4.1, edge_sharpness: 0.42, motion_mps: 0.35, label: "marine_life" },
    { id: "DP-06", oceanName: "Cá chuột đuôi dài", stdName: "Sinh vật tầng sâu #D6", depth_m: 3100, length_cm: 45.0, biolum_lux: 2.4, edge_sharpness: 0.30, motion_mps: 0.25, label: "marine_life" },
    { id: "DP-07", oceanName: "Chai nhựa ngậm nước", stdName: "Rác chai nhựa chìm đáy", depth_m: 1600, length_cm: 22.0, biolum_lux: 0.0, edge_sharpness: 0.84, motion_mps: 0.02, label: "trash" },
    { id: "DP-08", oceanName: "Mảnh lưới ma nylon", stdName: "Rác lưới sợi nylon chìm", depth_m: 2200, length_cm: 60.0, biolum_lux: 0.0, edge_sharpness: 0.72, motion_mps: 0.04, label: "trash" },
    { id: "DP-09", oceanName: "Túi nylon đục bám bùn", stdName: "Túi nhựa mờ bám cặn", depth_m: 3400, length_cm: 26.0, biolum_lux: 0.0, edge_sharpness: 0.28, motion_mps: 0.10, label: "trash" },
    { id: "DP-10", oceanName: "Vải tổng hợp rách mục", stdName: "Vải tổng hợp phân rã chậm", depth_m: 3700, length_cm: 35.0, biolum_lux: 0.0, edge_sharpness: 0.26, motion_mps: 0.14, label: "trash" }
  ];

  var ROV_STRESS_SAMPLES = [
    { id: "DP-11", oceanName: "Sứa bóng ma khổng lồ", stdName: "Sinh vật lớn bơi cực chậm (3.200m)", depth_m: 3200, length_cm: 95.0, biolum_lux: 0.4, edge_sharpness: 0.28, motion_mps: 0.07, label: "marine_life" },
    { id: "HD-01", oceanName: "Bọt biển thủy tinh (Euplectella)", stdName: "Bọt biển khung silica cố định (5.200m)", depth_m: 5200, length_cm: 30.0, biolum_lux: 0.0, edge_sharpness: 0.80, motion_mps: 0.00, label: "marine_life" },
    { id: "HD-02", oceanName: "Cá ốc rãnh Mariana", stdName: "Sinh vật đáy rãnh sâu (7.800m)", depth_m: 7800, length_cm: 18.0, biolum_lux: 0.0, edge_sharpness: 0.24, motion_mps: 0.15, label: "marine_life" },
    { id: "HD-03", oceanName: "Túi nhựa rãnh Mariana", stdName: "Túi nhựa vùng cực sâu (10.890m)", depth_m: 10890, length_cm: 28.0, biolum_lux: 0.0, edge_sharpness: 0.34, motion_mps: 0.02, label: "trash" }
  ];

  function createRovAiState() {
    return {
      stage: "z1", // "z1" | "z2" | "z3" | "z4"
      z1Idx: 0,
      z1Labels: {},
      z1ShowJson: false,
      z1Done: false,

      z2PredSh06: "",
      z2PredTw01: "",
      z2Committed: false,
      z2Ran: false,
      z2Done: false,
      z2Hint: { level: 0, collapsed: false },

      z3WEdge: 1.00,
      z3WMotion: 1.20,
      z3WBiolum: 0.00,
      z3Thresh: 0.20,
      z3Done: false,
      z3Hint: { level: 0, collapsed: false },

      z4StressRan: false,
      z4GuardDepth: false,
      z4GuardMargin: false,
      z4MaxDepth: 4000,
      z4Margin: 0.15,
      z4CardGenerated: false,
      z4CardChecks: { lim1: true, lim2: true, hitl: true },
      z4Done: false,
      z4Hint: { level: 0, collapsed: false }
    };
  }

  function rovScore(item, wEdge, wMotion, wBiolum) {
    return (wEdge * item.edge_sharpness) - (wMotion * item.motion_mps) - (wBiolum * item.biolum_lux);
  }

  function rovAudit(samples, wEdge, wMotion, wBiolum, threshold) {
    var tp = [], fp = [], tn = [], fn = [];
    for (var i = 0; i < samples.length; i++) {
      var s = samples[i];
      var sc = rovScore(s, wEdge, wMotion, wBiolum);
      var pred = sc >= threshold ? "trash" : "marine_life";
      var rec = { id: s.id, score: sc, pred: pred, actual: s.label, item: s };
      if (pred === "trash" && s.label === "trash") tp.push(rec);
      else if (pred === "trash" && s.label === "marine_life") fp.push(rec);
      else if (pred === "marine_life" && s.label === "marine_life") tn.push(rec);
      else fn.push(rec);
    }
    var n = samples.length || 1;
    var acc = ((tp.length + tn.length) / n) * 100;
    var prec = (tp.length + fp.length) ? (tp.length / (tp.length + fp.length)) * 100 : 0;
    var recall = (tp.length + fn.length) ? (tp.length / (tp.length + fn.length)) * 100 : 0;
    var fpr = (fp.length + tn.length) ? (fp.length / (fp.length + tn.length)) * 100 : 0;
    return { tp: tp, fp: fp, tn: tn, fn: fn, acc: acc, prec: prec, recall: recall, fpr: fpr };
  }

  function renderRovAiTab(panel, ctx, state) {
    var isOcean = ctx.mode === "ocean";
    var unitTitle = isOcean
      ? "ROV AURA-05: Phân loại Sinh vật biển & Rác thải đại dương"
      : "Hệ thống AI Giám sát Môi trường: Phân loại Rác thải & Kiểm toán Thiên kiến";
    var bioLabel = isOcean ? "Sinh vật biển" : "Sinh vật tự nhiên";
    var trashLabel = "Rác thải";

    function sampleName(s) { return isOcean ? s.oceanName : s.stdName; }

    var stageTabsHtml =
      '<div class="lab-card">' +
        '<div class="lab-card__title">' + escHtml(unitTitle) + "</div>" +
        '<div class="lab-subtabs" role="tablist" aria-label="4 chặng Phòng Lab Dữ liệu & AI">' +
          '<button type="button" class="lab-subtab' + (state.stage === "z1" ? " is-active" : "") + (state.z1Done ? " is-done" : "") + '" data-rov-st="z1">Chặng 1: Gán nhãn & Radar thiên kiến' + (state.z1Done ? " (Đạt)" : "") + "</button>" +
          '<button type="button" class="lab-subtab' + (state.stage === "z2" ? " is-active" : "") + (state.z2Done ? " is-done" : "") + '" data-rov-st="z2">Chặng 2: Dự đoán & Dò vết v1' + (state.z2Done ? " (Đạt)" : "") + "</button>" +
          '<button type="button" class="lab-subtab' + (state.stage === "z3" ? " is-active" : "") + (state.z3Done ? " is-done" : "") + '" data-rov-st="z3">Chặng 3: Ma trận nhầm lẫn & Ranh giới' + (state.z3Done ? " (Đạt)" : "") + "</button>" +
          '<button type="button" class="lab-subtab' + (state.stage === "z4" ? " is-active" : "") + (state.z4Done ? " is-done" : "") + '" data-rov-st="z4">Chặng 4: Kiểm thử biên & Chốt an toàn' + (state.z4Done ? " (Đạt)" : "") + "</button>" +
        "</div>" +
      "</div>" +
      '<div id="lab-rov-stage" class="lab-section"></div>';

    panel.innerHTML = stageTabsHtml;

    var sBtns = panel.querySelectorAll("[data-rov-st]");
    for (var i = 0; i < sBtns.length; i++) {
      sBtns[i].addEventListener("click", function () {
        state.stage = this.getAttribute("data-rov-st");
        renderRovAiTab(panel, ctx, state);
      });
    }

    var body = panel.querySelector("#lab-rov-stage");

    /* --- STAGE 1 (Z1): Gán nhãn 12 mẫu nông & Training Bias Radar --- */
    if (state.stage === "z1") {
      var cur = ROV_SHALLOW_SAMPLES[state.z1Idx];
      var labeledIds = Object.keys(state.z1Labels);
      var labeledCount = labeledIds.length;
      var bioCount = 0, trashCount = 0, biolumNonZero = 0, maxDepth = 0;
      for (var k = 0; k < labeledIds.length; k++) {
        var sid = labeledIds[k];
        if (state.z1Labels[sid] === "marine_life") bioCount++;
        else trashCount++;
        for (var j = 0; j < ROV_SHALLOW_SAMPLES.length; j++) {
          if (ROV_SHALLOW_SAMPLES[j].id === sid) {
            if (ROV_SHALLOW_SAMPLES[j].biolum_lux > 0) biolumNonZero++;
            if (ROV_SHALLOW_SAMPLES[j].depth_m > maxDepth) maxDepth = ROV_SHALLOW_SAMPLES[j].depth_m;
          }
        }
      }

      if (labeledCount === ROV_SHALLOW_SAMPLES.length && !state.z1Done) {
        state.z1Done = true;
        notifyComplete(ctx, "rov-ai-z1", "rov-ai");
      }

      function barRow(lbl, valText, pct, cls) {
        return (
          '<div class="lab-kv-bar">' +
            '<span class="lab-kv-bar__name">' + escHtml(lbl) + "</span>" +
            '<div class="lab-bar-track"><div class="lab-bar-fill ' + (cls || "") + '" style="width:' + clamp(pct, 0, 100) + '%"></div></div>' +
            '<span class="lab-kv-bar__val">' + escHtml(valText) + "</span>" +
          "</div>"
        );
      }

      var pillsHtml = ROV_SHALLOW_SAMPLES.map(function (s, idx) {
        var lbl = state.z1Labels[s.id];
        var cls = "lab-btn lab-btn--sm";
        if (idx === state.z1Idx) cls += " is-active";
        else if (lbl) cls += " lab-btn--secondary";
        else cls += " lab-btn--ghost";
        return '<button type="button" class="' + cls + '" data-z1-pick="' + idx + '">' + s.id + (lbl ? (lbl === "trash" ? " (R)" : " (S)") : "") + "</button>";
      }).join("");

      var jsonPreview = JSON.stringify({
        mission_id: isOcean ? "AURA-05-Z1-SHALLOW-TRAIN" : "ENV-AI-Z1-SHALLOW-TRAIN",
        total_labeled: labeledCount,
        marine_life_count: bioCount,
        trash_count: trashCount,
        max_depth_m: maxDepth,
        bioluminescent_samples: biolumNonZero,
        bias_warning: labeledCount > 0 ? "100% mẫu thuộc vùng nước nông <= 110m; hầu như không có dữ liệu phát quang sinh học!" : "Chưa có mẫu gán nhãn",
        samples: ROV_SHALLOW_SAMPLES.map(function (s) {
          return {
            id: s.id, name: sampleName(s), depth_m: s.depth_m, length_cm: s.length_cm,
            biolum_lux: s.biolum_lux, edge_sharpness: s.edge_sharpness, motion_mps: s.motion_mps,
            your_label: state.z1Labels[s.id] || null
          };
        })
      }, null, 2);

      body.innerHTML =
        '<div class="lab-controls">' + pillsHtml + "</div>" +
        '<div class="lab-split">' +
          '<div class="lab-card">' +
            '<div class="lab-card__title">Mẫu cảm biến ' + cur.id + ": " + escHtml(sampleName(cur)) + " (" + labeledCount + "/12 đã gán nhãn)</div>" +
            '<p class="lab-hint">Đọc 5 thanh đo cảm biến số hóa bên dưới rồi gán nhãn huấn luyện cho AI:</p>' +
            '<div class="lab-kv-bars">' +
              barRow("Độ sâu (depth_m)", cur.depth_m + " m", (cur.depth_m / 200) * 100, "") +
              barRow("Kích thước (length_cm)", formatDec(cur.length_cm, 1) + " cm", (cur.length_cm / 80) * 100, "") +
              barRow("Phát quang (biolum_lux)", formatDec(cur.biolum_lux, 1) + " lux", (cur.biolum_lux / 10) * 100, "is-mid") +
              barRow("Độ sắc cạnh (0..1)", formatDec(cur.edge_sharpness, 2), cur.edge_sharpness * 100, cur.edge_sharpness > 0.55 ? "is-weak" : "is-strong") +
              barRow("Tốc độ di chuyển", formatDec(cur.motion_mps, 2) + " m/s", (cur.motion_mps / 1.2) * 100, "is-strong") +
            "</div>" +
            '<div class="lab-actions">' +
              '<button type="button" class="lab-btn lab-btn--primary" data-z1-lbl="marine_life">Gán nhãn: ' + escHtml(bioLabel) + "</button>" +
              '<button type="button" class="lab-btn lab-btn--secondary" data-z1-lbl="trash">Gán nhãn: ' + escHtml(trashLabel) + "</button>" +
              '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" id="lab-z1-auto">Gán nhãn chuẩn các mẫu còn lại</button>' +
            "</div>" +
          "</div>" +
          '<div class="lab-card">' +
            '<div class="lab-card__title">Radar thiên kiến dữ liệu huấn luyện (Cập nhật trực tiếp)</div>' +
            '<div class="lab-kv-bars">' +
              barRow(bioLabel, bioCount + " mẫu", labeledCount ? (bioCount / labeledCount) * 100 : 0, "is-strong") +
              barRow(trashLabel, trashCount + " mẫu", labeledCount ? (trashCount / labeledCount) * 100 : 0, "is-mid") +
              barRow("Tầng 0 - 200m (Nông)", labeledCount ? "100%" : "0%", labeledCount ? 100 : 0, "is-weak") +
              barRow("Tầng 200 - 1.000m", "0% (TRỐNG)", 0, "is-weak") +
              barRow("Tầng 1.000 - 4.000m", "0% (TRỐNG)", 0, "is-weak") +
              barRow("Tầng > 4.000m", "0% (TRỐNG)", 0, "is-weak") +
            "</div>" +
            '<div class="lab-feedback ' + (labeledCount >= 6 ? "is-error" : "is-info") + '" aria-live="polite">' +
              (labeledCount > 0
                ? "Cảnh báo Điểm mù lấy mẫu: 100% dữ liệu huấn luyện nằm ở độ sâu <= " + maxDepth + "m (0 mẫu vùng sâu >200m) và chỉ có " + biolumNonZero + "/" + labeledCount + " mẫu phát quang yếu (0.1 lux). Mô hình học từ tập này sẽ cực kỳ dễ sai khi đưa xuống môi trường sâu tối!"
                : "Hãy gán nhãn từng mẫu ở khung bên trái để xem Radar phân bố dữ liệu cập nhật trực tiếp.") +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="lab-actions">' +
          '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" id="lab-z1-json">' + (state.z1ShowJson ? "Ẩn dữ liệu JSON thô" : "Xem dữ liệu JSON thô") + "</button>" +
          (labeledCount === 12
            ? '<button type="button" class="lab-btn lab-btn--primary lab-btn--sm" id="lab-z1-next">Chuyển sang Chặng 2: Dự đoán & Dò vết v1</button>'
            : "") +
        "</div>" +
        (state.z1ShowJson ? '<pre class="lab-code-block">' + escHtml(jsonPreview) + "</pre>" : "");

      var pBtns = body.querySelectorAll("[data-z1-pick]");
      for (var p = 0; p < pBtns.length; p++) {
        pBtns[p].addEventListener("click", function () {
          state.z1Idx = parseInt(this.getAttribute("data-z1-pick"), 10);
          renderRovAiTab(panel, ctx, state);
        });
      }
      var lBtns = body.querySelectorAll("[data-z1-lbl]");
      for (var l = 0; l < lBtns.length; l++) {
        lBtns[l].addEventListener("click", function () {
          state.z1Labels[cur.id] = this.getAttribute("data-z1-lbl");
          for (var nx = 0; nx < ROV_SHALLOW_SAMPLES.length; nx++) {
            var cand = (state.z1Idx + 1 + nx) % ROV_SHALLOW_SAMPLES.length;
            if (!state.z1Labels[ROV_SHALLOW_SAMPLES[cand].id]) { state.z1Idx = cand; break; }
          }
          renderRovAiTab(panel, ctx, state);
        });
      }
      body.querySelector("#lab-z1-auto").addEventListener("click", function () {
        for (var a = 0; a < ROV_SHALLOW_SAMPLES.length; a++) {
          if (!state.z1Labels[ROV_SHALLOW_SAMPLES[a].id]) {
            state.z1Labels[ROV_SHALLOW_SAMPLES[a].id] = ROV_SHALLOW_SAMPLES[a].label;
          }
        }
        renderRovAiTab(panel, ctx, state);
      });
      body.querySelector("#lab-z1-json").addEventListener("click", function () {
        state.z1ShowJson = !state.z1ShowJson;
        renderRovAiTab(panel, ctx, state);
      });
      var nextBtn = body.querySelector("#lab-z1-next");
      if (nextBtn) {
        nextBtn.addEventListener("click", function () {
          state.stage = "z2";
          renderRovAiTab(panel, ctx, state);
        });
      }
      return;
    }

    /* --- STAGE 2 (Z2): Dự đoán & Dò vết classify_v1 --- */
    if (state.stage === "z2") {
      var z2Samples = [
        ROV_SHALLOW_SAMPLES[0], // SH-01: -0.530
        ROV_SHALLOW_SAMPLES[3], // SH-04: +0.056
        ROV_SHALLOW_SAMPLES[5], // SH-06: +0.484 (FP!)
        ROV_SHALLOW_SAMPLES[6], // SH-07: +0.820
        ROV_Z2_TWILIGHT         // TW-01: +0.340 (FP! biolum_lux=6.8 ignored)
      ];

      var traceRows = z2Samples.map(function (s) {
        var sc = rovScore(s, 1.0, 1.2, 0.0);
        var pred = sc >= 0.20 ? "trash" : "marine_life";
        var ok = pred === s.label;
        var isTw = s.id === "TW-01";
        return (
          "<tr>" +
            '<th class="is-header">' + s.id + "</th>" +
            "<td>" + escHtml(sampleName(s)) + " (" + s.depth_m + "m)</td>" +
            '<td class="' + (isTw ? "is-highlight" : "") + '"><strong>' + formatDec(s.biolum_lux, 1) + " lux" + (isTw ? " (BỊ BỎ QUA!)" : "") + "</strong></td>" +
            "<td>" + formatDec(s.edge_sharpness, 2) + " / " + formatDec(s.motion_mps, 2) + "</td>" +
            '<td><code class="lab-code">' + (sc >= 0 ? "+" : "") + formatDec(sc, 3) + "</code></td>" +
            '<td class="' + (ok ? "is-ok" : "is-error") + '">' + (pred === "trash" ? trashLabel : bioLabel) + (ok ? " (Đúng)" : " (SAI - Gắp nhầm!)") + "</td>" +
          "</tr>"
        );
      }).join("");

      if (state.z2Ran && !state.z2Done) {
        state.z2Done = true;
        notifyComplete(ctx, "rov-ai-z2", "rov-ai");
      }

      var sh06Match = state.z2PredSh06 === "trash";
      var tw01Match = state.z2PredTw01 === "trash";

      body.innerHTML =
        '<div class="lab-split">' +
          '<div class="lab-card">' +
            '<div class="lab-card__title">Mã nguồn chỉ đọc của bộ phân loại đời đầu (classify_v1)</div>' +
            '<pre class="lab-code-block">' +
              '<span class="lab-code-line">def classify_v1(sample, threshold=0.20):</span>' +
              '<span class="lab-code-line' + (state.z2Ran ? " is-trace" : "") + '">    score = (1.0 * sample["edge_sharpness"]) - (1.2 * sample["motion_mps"])</span>' +
              '<span class="lab-code-line' + (state.z2Ran ? " is-miss" : "") + '">    # CHÚ Ý: Không hề đọc khóa sample["biolum_lux"]!</span>' +
              '<span class="lab-code-line">    if score &gt;= threshold: return score, "trash"</span>' +
              '<span class="lab-code-line">    else: return score, "marine_life"</span>' +
            "</pre>" +
            '<p class="lab-hint">Công thức nhẩm nhanh: <code class="lab-code">SH-06: 1.0×0.58 - 1.2×0.08 = ?</code> | <code class="lab-code">TW-01: 1.0×0.46 - 1.2×0.10 = ? (dù biolum_lux = 6.8)</code></p>' +
          "</div>" +
          '<div class="lab-gate' + (state.z2Committed ? " is-committed" : "") + '">' +
            '<div class="lab-gate__head">' +
              '<div class="lab-label">Khóa dự đoán cho 2 mẫu khó trước khi chạy v1</div>' +
              '<span class="lab-gate__badge">' + (state.z2Committed ? "Đã mở khóa nút Chạy" : "Cần dự đoán đủ 2 mẫu") + "</span>" +
            "</div>" +
            '<div class="lab-label">1. Dự đoán classify_v1 phân loại SH-06 (' + escHtml(sampleName(ROV_SHALLOW_SAMPLES[5])) + ', edge=0.58, motion=0.08) thành gì?</div>' +
            '<div class="lab-controls">' +
              '<button type="button" class="lab-btn lab-btn--sm' + (state.z2PredSh06 === "marine_life" ? " is-active" : " lab-btn--ghost") + '" data-z2-sh="marine_life"' + (state.z2Committed ? " disabled" : "") + ">" + escHtml(bioLabel) + " (điểm &lt; 0.20)</button>" +
              '<button type="button" class="lab-btn lab-btn--sm' + (state.z2PredSh06 === "trash" ? " is-active" : " lab-btn--ghost") + '" data-z2-sh="trash"' + (state.z2Committed ? " disabled" : "") + ">" + escHtml(trashLabel) + " (điểm &gt;= 0.20)</button>" +
            "</div>" +
            '<div class="lab-label">2. Dự đoán classify_v1 phân loại TW-01 (' + escHtml(sampleName(ROV_Z2_TWILIGHT)) + ', 650m, biolum=6.8, edge=0.46, motion=0.10) thành gì?</div>' +
            '<div class="lab-controls">' +
              '<button type="button" class="lab-btn lab-btn--sm' + (state.z2PredTw01 === "marine_life" ? " is-active" : " lab-btn--ghost") + '" data-z2-tw="marine_life"' + (state.z2Committed ? " disabled" : "") + ">" + escHtml(bioLabel) + " (nhờ phát quang 6.8)</button>" +
              '<button type="button" class="lab-btn lab-btn--sm' + (state.z2PredTw01 === "trash" ? " is-active" : " lab-btn--ghost") + '" data-z2-tw="trash"' + (state.z2Committed ? " disabled" : "") + ">" + escHtml(trashLabel) + " (bỏ qua phát quang)</button>" +
            "</div>" +
            '<div class="lab-actions">' +
              (!state.z2Committed
                ? '<button type="button" class="lab-btn lab-btn--primary lab-btn--sm" id="lab-z2-commit"' + (!(state.z2PredSh06 && state.z2PredTw01) ? " disabled" : "") + ">Khóa dự đoán</button>"
                : '<button type="button" class="lab-btn lab-btn--primary" id="lab-z2-run">Chạy dò vết classify_v1</button>' +
                  '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" id="lab-z2-reset">Đổi dự đoán</button>') +
            "</div>" +
          "</div>" +
        "</div>" +
        (state.z2Ran
          ? '<div class="lab-card">' +
              '<div class="lab-card__title">Bảng dò vết thực thi classify_v1 (5 mẫu kiểm thử)</div>' +
              '<div class="lab-table-wrap"><table class="lab-table">' +
                '<thead><tr><th>Mã</th><th>Mẫu vật (Độ sâu)</th><th>Phát quang</th><th>Sắc cạnh / Vận tốc</th><th>Điểm v1</th><th>Kết luận v1</th></tr></thead>' +
                "<tbody>" + traceRows + "</tbody>" +
              "</table></div>" +
              '<div class="lab-feedback ' + (sh06Match && tw01Match ? "is-ok" : "is-warn") + '" aria-live="polite">' +
                "Đối chiếu dự đoán (không trừ điểm): SH-06 ra +0.484 (Rác — bạn đoán " + (sh06Match ? "khớp" : "khác") + "); " +
                "TW-01 ra +0.340 (Rác — bạn đoán " + (tw01Match ? "khớp" : "khác") + "). " +
                "Cảm biến đã đo được TW-01 phát quang tới 6.8 lux (dấu hiệu sống rõ rệt), nhưng dòng lệnh classify_v1 hoàn toàn 'mù' với trường biolum_lux!" +
              "</div>" +
              '<div class="lab-actions"><button type="button" class="lab-btn lab-btn--primary lab-btn--sm" id="lab-z2-next">Chuyển sang Chặng 3: Sửa trọng số & Ma trận nhầm lẫn</button></div>' +
            "</div>"
          : "") +
        '<div id="lab-z2-hint"></div>';

      body.querySelector("#lab-z2-hint").appendChild(createSocraticHintWidget({
        state: state.z2Hint,
        steps: [
          "Tính nhẩm công thức dòng 2 của classify_v1 cho SH-06: 1.0 × 0.58 - 1.2 × 0.08 = 0.58 - 0.096 = +0.484.",
          "Với TW-01, nhìn kỹ xem trong công thức score có xuất hiện chữ biolum_lux nào không?",
          "Vì score của TW-01 = 0.46 - 0.12 = +0.340 >= 0.20, bộ phân loại v1 vẫn gán nhãn TW-01 là Rác thải dù nó đang phát sáng 6.8 lux!"
        ]
      }).el);

      var shBtns = body.querySelectorAll("[data-z2-sh]");
      for (var s = 0; s < shBtns.length; s++) {
        shBtns[s].addEventListener("click", function () {
          state.z2PredSh06 = this.getAttribute("data-z2-sh");
          renderRovAiTab(panel, ctx, state);
        });
      }
      var twBtns = body.querySelectorAll("[data-z2-tw]");
      for (var t = 0; t < twBtns.length; t++) {
        twBtns[t].addEventListener("click", function () {
          state.z2PredTw01 = this.getAttribute("data-z2-tw");
          renderRovAiTab(panel, ctx, state);
        });
      }
      var cBtn = body.querySelector("#lab-z2-commit");
      if (cBtn) {
        cBtn.addEventListener("click", function () {
          state.z2Committed = true;
          renderRovAiTab(panel, ctx, state);
        });
      }
      var rBtn = body.querySelector("#lab-z2-run");
      if (rBtn) {
        rBtn.addEventListener("click", function () {
          state.z2Ran = true;
          renderRovAiTab(panel, ctx, state);
        });
      }
      var rsBtn = body.querySelector("#lab-z2-reset");
      if (rsBtn) {
        rsBtn.addEventListener("click", function () {
          state.z2Committed = false;
          state.z2Ran = false;
          renderRovAiTab(panel, ctx, state);
        });
      }
      var nx2 = body.querySelector("#lab-z2-next");
      if (nx2) {
        nx2.addEventListener("click", function () {
          state.stage = "z3";
          renderRovAiTab(panel, ctx, state);
        });
      }
      return;
    }

    /* --- STAGE 3 (Z3): Ma trận nhầm lẫn trực tiếp & Ranh giới quyết định 2D SVG --- */
    if (state.stage === "z3") {
      var deepRes = rovAudit(ROV_MIDNIGHT_SAMPLES, state.z3WEdge, state.z3WMotion, state.z3WBiolum, state.z3Thresh);
      var shallowRes = rovAudit(ROV_SHALLOW_SAMPLES, state.z3WEdge, state.z3WMotion, state.z3WBiolum, state.z3Thresh);
      var deepOk = deepRes.fp.length === 0 && deepRes.recall >= 75;
      var shallowOk = shallowRes.acc >= 91.6;
      var dualPass = deepOk && shallowOk;

      if (dualPass && !state.z3Done) {
        state.z3Done = true;
        notifyComplete(ctx, "rov-ai-z3", "rov-ai");
      }

      // Build 2D SVG scatter plot: X = edge_sharpness [0..1], Y = biolum_lux [0..10]
      // Decision boundary approximation at avg motion (0.14 m/s): w_edge * x - w_biolum * y = thresh + w_motion * 0.14
      var svgW = 460, svgH = 250, padL = 46, padR = 18, padT = 18, padB = 36;
      var plotW = svgW - padL - padR;
      var plotH = svgH - padT - padB;
      function mapX(edge) { return padL + clamp(edge, 0, 1) * plotW; }
      function mapY(bio) { return padT + (1 - clamp(bio, 0, 10) / 10) * plotH; }

      var avgMot = 0.14;
      var rhs = state.z3Thresh + state.z3WMotion * avgMot;
      var lineSvg = "";
      if (Math.abs(state.z3WBiolum) < 0.005) {
        // Vertical boundary x = rhs / w_edge
        var xCrit = state.z3WEdge > 0.01 ? (rhs / state.z3WEdge) : 0.5;
        if (xCrit >= 0 && xCrit <= 1) {
          var px = mapX(xCrit);
          lineSvg = '<line x1="' + px.toFixed(1) + '" y1="' + padT + '" x2="' + px.toFixed(1) + '" y2="' + (padT + plotH) + '" stroke="#c99b49" stroke-width="2.5" stroke-dasharray="6 4" />';
        }
      } else {
        // y = (w_edge * x - rhs) / w_biolum
        var pts = [];
        for (var xi = 0; xi <= 20; xi++) {
          var xv = xi / 20;
          var yv = (state.z3WEdge * xv - rhs) / state.z3WBiolum;
          if (yv >= 0 && yv <= 10) {
            pts.push(mapX(xv).toFixed(1) + "," + mapY(yv).toFixed(1));
          }
        }
        if (pts.length >= 2) {
          lineSvg = '<polyline points="' + pts.join(" ") + '" fill="none" stroke="#c99b49" stroke-width="2.5" stroke-dasharray="6 4" />';
        }
      }

      var dotsSvg = ROV_MIDNIGHT_SAMPLES.map(function (s) {
        var cx = mapX(s.edge_sharpness);
        var cy = mapY(s.biolum_lux);
        var sc = rovScore(s, state.z3WEdge, state.z3WMotion, state.z3WBiolum);
        var pred = sc >= state.z3Thresh ? "trash" : "marine_life";
        var wrong = pred !== s.label;
        var isTrash = s.label === "trash";
        var fill = isTrash ? "#c99b49" : "#368f86";
        var ring = wrong ? '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="10.5" fill="none" stroke="#cf6b7a" stroke-width="2.5" />' : "";
        var shape = isTrash
          ? '<rect x="' + (cx - 5.5).toFixed(1) + '" y="' + (cy - 5.5).toFixed(1) + '" width="11" height="11" rx="2" fill="' + fill + '" stroke="#0d1117" stroke-width="1.5" />'
          : '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="6" fill="' + fill + '" stroke="#0d1117" stroke-width="1.5" />';
        return (
          "<g>" + ring + shape +
            '<text x="' + (cx + 9).toFixed(1) + '" y="' + (cy + 3).toFixed(1) + '" fill="#9aa5b4" font-size="9.5" font-family="monospace">' + s.id + "</text>" +
          "</g>"
        );
      }).join("");

      var scatterSvg =
        '<svg viewBox="0 0 ' + svgW + " " + svgH + '" role="img" aria-label="Biểu đồ ranh giới quyết định 2D">' +
          '<rect x="' + padL + '" y="' + padT + '" width="' + plotW + '" height="' + plotH + '" fill="rgba(100,155,212,0.05)" stroke="#334155" stroke-width="1" />' +
          lineSvg + dotsSvg +
          '<text x="' + (padL + plotW / 2) + '" y="' + (svgH - 8) + '" text-anchor="middle" fill="#9aa5b4" font-size="11">Độ sắc cạnh (edge_sharpness: 0.0 -> 1.0)</text>' +
          '<text x="14" y="' + (padT + plotH / 2) + '" text-anchor="middle" fill="#9aa5b4" font-size="11" transform="rotate(-90 14 ' + (padT + plotH / 2) + ')">Phát quang (lux: 0 -> 10)</text>' +
          '<text x="' + (padL + 6) + '" y="' + (padT + 13) + '" fill="#9aa5b4" font-size="10" font-family="monospace">Tròn xanh: Sinh vật | Vuông vàng: Rác | Vòng đỏ: Đoán sai | Nét đứt: Ranh giới</text>' +
        "</svg>";

      body.innerHTML =
        '<div class="lab-card">' +
          '<div class="lab-card__title">Tinh chỉnh 3 trọng số & ngưỡng quyết định (Cập nhật Ma trận nhầm lẫn tức thì)</div>' +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" id="lab-z3-v1">Nạp cấu hình v1 (lỗi 40%)</button>' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" id="lab-z3-v2">Nạp cấu hình v2 chuẩn (0.15 biolum, ngưỡng 0.12)</button>' +
          "</div>" +
          '<p class="lab-hint">Công thức trực tiếp: <code class="lab-code">score = (' + formatDec(state.z3WEdge, 2) + ' × edge) - (' + formatDec(state.z3WMotion, 2) + ' × motion) - (' + formatDec(state.z3WBiolum, 2) + ' × biolum) &gt;= ' + formatDec(state.z3Thresh, 2) + "</code></p>" +
          '<div class="lab-slider-row"><label for="lab-z3-we">Trọng số sắc cạnh (w_edge)</label><input id="lab-z3-we" type="range" min="0" max="2" step="0.05" value="' + state.z3WEdge + '"><span class="lab-code">' + formatDec(state.z3WEdge, 2) + "</span></div>" +
          '<div class="lab-slider-row"><label for="lab-z3-wm">Trọng số vận tốc (-w_motion)</label><input id="lab-z3-wm" type="range" min="0" max="2" step="0.05" value="' + state.z3WMotion + '"><span class="lab-code">-' + formatDec(state.z3WMotion, 2) + "</span></div>" +
          '<div class="lab-slider-row"><label for="lab-z3-wb">Trọng số phát quang (-w_biolum)</label><input id="lab-z3-wb" type="range" min="0" max="0.5" step="0.01" value="' + state.z3WBiolum + '"><span class="lab-code">-' + formatDec(state.z3WBiolum, 2) + "</span></div>" +
          '<div class="lab-slider-row"><label for="lab-z3-th">Ngưỡng phân loại (threshold)</label><input id="lab-z3-th" type="range" min="-0.2" max="0.6" step="0.01" value="' + state.z3Thresh + '"><span class="lab-code">' + formatDec(state.z3Thresh, 2) + "</span></div>" +
        "</div>" +
        '<div class="lab-split">' +
          '<div class="lab-card">' +
            '<div class="lab-card__title">Ma trận nhầm lẫn trên 10 mẫu vùng sâu (Midnight)</div>' +
            '<div class="lab-cm-grid">' +
              '<div class="lab-cm-cell is-tp"><span class="lab-cm-cell__lbl">TP — Thu đúng rác</span><span class="lab-cm-cell__num">' + deepRes.tp.length + '</span><span class="lab-cm-cell__ids">' + (deepRes.tp.map(function (x) { return x.id; }).join(", ") || "Không có") + "</span></div>" +
              '<div class="lab-cm-cell is-fp"><span class="lab-cm-cell__lbl">FP — Gắp nhầm sinh vật!</span><span class="lab-cm-cell__num">' + deepRes.fp.length + '</span><span class="lab-cm-cell__ids">' + (deepRes.fp.map(function (x) { return x.id; }).join(", ") || "0 — An toàn sinh thái") + "</span></div>" +
              '<div class="lab-cm-cell is-fn"><span class="lab-cm-cell__lbl">FN — Bỏ sót rác thải</span><span class="lab-cm-cell__num">' + deepRes.fn.length + '</span><span class="lab-cm-cell__ids">' + (deepRes.fn.map(function (x) { return x.id; }).join(", ") || "Không bỏ sót") + "</span></div>" +
              '<div class="lab-cm-cell is-tn"><span class="lab-cm-cell__lbl">TN — Bảo vệ đúng sinh vật</span><span class="lab-cm-cell__num">' + deepRes.tn.length + '</span><span class="lab-cm-cell__ids">' + (deepRes.tn.map(function (x) { return x.id; }).join(", ") || "Không có") + "</span></div>" +
            "</div>" +
            '<div class="lab-readout-grid">' +
              '<div class="lab-readout"><span class="lab-readout__label">Accuracy</span><strong class="lab-readout__val">' + formatDec(deepRes.acc, 1) + "%</strong></div>" +
              '<div class="lab-readout"><span class="lab-readout__label">Precision</span><strong class="lab-readout__val">' + formatDec(deepRes.prec, 1) + "%</strong></div>" +
              '<div class="lab-readout"><span class="lab-readout__label">Recall (Thu rác)</span><strong class="lab-readout__val">' + formatDec(deepRes.recall, 1) + "%</strong></div>" +
              '<div class="lab-readout"><span class="lab-readout__label">FPR (Gắp nhầm)</span><strong class="lab-readout__val">' + formatDec(deepRes.fpr, 1) + "%</strong></div>" +
            "</div>" +
          "</div>" +
          '<div class="lab-card">' +
            '<div class="lab-card__title">Biểu đồ ranh giới quyết định 2D (Sắc cạnh vs Phát quang)</div>' +
            '<div class="lab-svg-wrap">' + scatterSvg + "</div>" +
            '<div class="lab-stats-row">' +
              '<span class="lab-pill ' + (deepOk ? "is-ok" : "is-error") + '">Vùng sâu (FP=0 &amp; Recall&gt;=75%): ' + (deepOk ? "ĐẠT" : "CHƯA ĐẠT") + "</span>" +
              '<span class="lab-pill ' + (shallowOk ? "is-ok" : "is-warn") + '">Hồi quy vùng nông (&gt;=91.7%): ' + formatDec(shallowRes.acc, 1) + "% " + (shallowOk ? "(ĐẠT)" : "(GIẢM!)") + "</span>" +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="lab-feedback ' + (dualPass ? "is-ok" : "is-warn") + '" aria-live="polite">' +
          (dualPass
            ? "Đạt kiểm định kép! Vùng sâu đạt FP = 0, Recall = " + formatDec(deepRes.recall, 1) + "% đồng thời vùng nông vẫn giữ " + formatDec(shallowRes.acc, 1) + "%. Nhưng liệu mô hình này đã đủ an toàn cho rãnh cực sâu > 4.000m chưa? Hãy thử áp lực ở Chặng 4!"
            : "Mục tiêu kép: kéo w_biolum lên (>0) để loại sạch FP (không gắp nhầm sinh vật phát quang), đồng thời hạ nhẹ ngưỡng threshold để thu gom được túi nylon bám bùn DP-09/DP-10 mà không làm tụt độ chính xác vùng nông dưới 91.7%.") +
        "</div>" +
        (dualPass ? '<div class="lab-actions"><button type="button" class="lab-btn lab-btn--primary lab-btn--sm" id="lab-z3-next">Chuyển sang Chặng 4: Kiểm thử biên & Chốt an toàn</button></div>' : "") +
        '<div id="lab-z3-hint"></div>';

      body.querySelector("#lab-z3-hint").appendChild(createSocraticHintWidget({
        state: state.z3Hint,
        steps: [
          "Ở v1, 4 sinh vật phát quang (DP-01..DP-04) rơi vào ô đỏ FP vì w_biolum đang bằng 0. Hãy kéo thanh trượt w_biolum lên khoảng 0.12 - 0.18.",
          "Khi FP đã về 0, quan sát xem 2 mẫu rác mềm (DP-09, DP-10) có bị rơi vào ô FN (bỏ sót) không? Hãy giảm nhẹ ngưỡng threshold (khoảng 0.10 - 0.13) và w_motion (khoảng 0.90).",
          "Kiểm tra đồng thời huy hiệu Hồi quy vùng nông: nếu giảm threshold quá thấp, sứa pha lê SH-04 sẽ bị gắp nhầm làm độ chính xác vùng nông tụt dưới 91.7%."
        ]
      }).el);

      function bindSlider(id, key) {
        body.querySelector(id).addEventListener("input", function () {
          state[key] = parseFloat(this.value);
          renderRovAiTab(panel, ctx, state);
        });
      }
      bindSlider("#lab-z3-we", "z3WEdge");
      bindSlider("#lab-z3-wm", "z3WMotion");
      bindSlider("#lab-z3-wb", "z3WBiolum");
      bindSlider("#lab-z3-th", "z3Thresh");

      body.querySelector("#lab-z3-v1").addEventListener("click", function () {
        state.z3WEdge = 1.00; state.z3WMotion = 1.20; state.z3WBiolum = 0.00; state.z3Thresh = 0.20;
        renderRovAiTab(panel, ctx, state);
      });
      body.querySelector("#lab-z3-v2").addEventListener("click", function () {
        state.z3WEdge = 1.00; state.z3WMotion = 0.90; state.z3WBiolum = 0.15; state.z3Thresh = 0.12;
        renderRovAiTab(panel, ctx, state);
      });
      var nx3 = body.querySelector("#lab-z3-next");
      if (nx3) {
        nx3.addEventListener("click", function () {
          state.stage = "z4";
          renderRovAiTab(panel, ctx, state);
        });
      }
      return;
    }

    /* --- STAGE 4 (Z4): Kiểm thử biên rãnh sâu, 2 Chốt an toàn & Thẻ minh bạch JSON --- */
    var stressRowsHtml = ROV_STRESS_SAMPLES.map(function (s) {
      var sc = rovScore(s, 1.0, 0.9, 0.15);
      var rawPred = sc >= 0.12 ? "trash" : "marine_life";
      var rawWrong = rawPred !== s.label;
      var reasons = [];
      if (state.z4GuardDepth && s.depth_m > state.z4MaxDepth) {
        reasons.push("Vượt độ sâu kiểm định (" + s.depth_m + "m > " + state.z4MaxDepth + "m)");
      }
      if (state.z4GuardMargin && Math.abs(sc - 0.12) < state.z4Margin) {
        reasons.push("Sát ranh giới bất định (|điểm - 0.12| = " + formatDec(Math.abs(sc - 0.12), 3) + " < " + formatDec(state.z4Margin, 2) + ")");
      }
      var safeAction = reasons.length > 0 ? "Chuyển người kiểm duyệt" : (rawPred === "trash" ? trashLabel : bioLabel);
      var safeOk = reasons.length > 0 || !rawWrong;
      return (
        "<tr>" +
          '<th class="is-header">' + s.id + "</th>" +
          "<td><strong>" + escHtml(sampleName(s)) + "</strong><br><small class=\"lab-hint\">Độ sâu: " + formatInt(s.depth_m) + "m | Sắc cạnh: " + formatDec(s.edge_sharpness, 2) + " | Vận tốc: " + formatDec(s.motion_mps, 2) + " | Phát quang: " + formatDec(s.biolum_lux, 1) + "</small></td>" +
          '<td class="' + (rawWrong ? "is-error" : "is-ok") + '"><code class="lab-code">' + (sc >= 0 ? "+" : "") + formatDec(sc, 3) + "</code> -> " + (rawPred === "trash" ? trashLabel : bioLabel) + (s.id === "HD-01" ? " (SAI TỰ TIN CAO!)" : (rawWrong ? " (SAI!)" : "")) + "</td>" +
          '<td class="' + (safeOk ? "is-ok" : "is-error") + '"><strong>' + escHtml(safeAction) + "</strong>" + (reasons.length ? '<br><small class="lab-hint">' + escHtml(reasons.join("; ")) + "</small>" : "") + "</td>" +
        "</tr>"
      );
    }).join("");

    var bothGuards = state.z4GuardDepth && state.z4GuardMargin;
    var modelCardObj = {
      model_id: isOcean ? "AURA-05-CLASSIFIER-V3-SAFE" : "ENV-AI-CLASSIFIER-V3-SAFE",
      certified_domain: {
        depth_range_m: [0, state.z4MaxDepth],
        required_sensors: ["edge_sharpness", "motion_mps", "biolum_lux", "depth_m"]
      },
      safety_guards: {
        max_certified_depth_m: state.z4GuardDepth ? state.z4MaxDepth : null,
        uncertainty_margin: state.z4GuardMargin ? state.z4Margin : null,
        fallback_action: "review_required (Chuyển người kiểm duyệt)"
      },
      known_limitations: [
        state.z4CardChecks.lim1 ? "Sinh vật cố định có vỏ/khung sắc cạnh và không phát quang (cua nằm im, bọt biển thủy tinh) dễ bị gắp nhầm với điểm tin cậy rất cao (+0.800)." : null,
        state.z4CardChecks.lim2 ? "Không được tự hành ở vùng lạ ngoài phân phối đã kiểm định (> 4.000m) do thiếu dữ liệu huấn luyện." : null
      ].filter(Boolean),
      human_in_the_loop: state.z4CardChecks.hitl ? "Bắt buộc con người phê duyệt khi mẫu vượt phạm vi độ sâu hoặc nằm trong vùng biên bất định." : "Chưa kích hoạt"
    };

    if (state.z4StressRan && bothGuards && state.z4CardGenerated && !state.z4Done) {
      state.z4Done = true;
      notifyComplete(ctx, "rov-ai-z4", "rov-ai");
    }

    body.innerHTML =
      '<div class="lab-card">' +
        '<div class="lab-card__title">Kiểm thử áp lực vùng cực sâu (Hadal Stress Test) & 2 Chốt an toàn</div>' +
        '<div class="lab-actions">' +
          '<button type="button" class="lab-btn lab-btn--primary" id="lab-z4-run">Chạy kiểm thử áp lực trên 4 mẫu biên (3.200m - 10.890m)</button>' +
        "</div>" +
        (state.z4StressRan
          ? '<div class="lab-table-wrap"><table class="lab-table">' +
              '<thead><tr><th>Mã</th><th>Mẫu biên khắc nghiệt</th><th>Mô hình v2 tự hành</th><th>Mô hình v3 có chốt an toàn</th></tr></thead>' +
              "<tbody>" + stressRowsHtml + "</tbody>" +
            "</table></div>" +
            '<div class="lab-feedback ' + (bothGuards ? "is-ok" : "is-error") + '" aria-live="polite">' +
              (bothGuards
                ? "Cả 2 chốt an toàn đã kích hoạt! HD-01 (Bọt biển thủy tinh ở 5.200m dù bị v2 chấm +0.800 cực tự tin!) và DP-11 (sát ngưỡng 0.12) đều được giữ tay kẹp và chuyển sang 'Chuyển người kiểm duyệt'."
                : "Nguy hiểm! Dù v2 vừa đạt 100% ở Chặng 3, khi xuống 5.200m nó vẫn gắp nhầm HD-01 (Bọt biển thủy tinh sống hàng trăm năm) với điểm +0.800 cực kỳ tự tin! Hãy bật đủ 2 chốt an toàn bên dưới.") +
            "</div>" +
            '<div class="lab-split">' +
              '<div class="lab-card">' +
                '<div class="lab-card__title">Bật 2 chốt chặn an toàn (v3_safe)</div>' +
                '<label class="lab-check-row"><input type="checkbox" id="lab-z4-gd"' + (state.z4GuardDepth ? " checked" : "") + "> Chốt 1: Giới hạn vùng đã kiểm định (độ sâu &gt; " + state.z4MaxDepth + "m -&gt; Chuyển người kiểm duyệt)</label>" +
                '<label class="lab-check-row"><input type="checkbox" id="lab-z4-gm"' + (state.z4GuardMargin ? " checked" : "") + "> Chốt 2: Biên bất định gần ngưỡng (|điểm - 0.12| &lt; " + formatDec(state.z4Margin, 2) + " -&gt; Chuyển người kiểm duyệt)</label>" +
                '<div class="lab-actions">' +
                  '<button type="button" class="lab-btn lab-btn--primary lab-btn--sm" id="lab-z4-gen"' + (!bothGuards ? " disabled" : "") + ">Xuất Thẻ minh bạch mô hình (JSON Model Card)</button>" +
                "</div>" +
              "</div>" +
              '<div class="lab-card">' +
                '<div class="lab-card__title">Thẻ minh bạch mô hình (Model Card JSON)</div>' +
                (state.z4CardGenerated
                  ? '<pre class="lab-code-block">' + escHtml(JSON.stringify(modelCardObj, null, 2)) + "</pre>"
                  : '<p class="lab-hint">Bật đủ 2 chốt an toàn ở cột trái rồi bấm <strong>Xuất Thẻ minh bạch mô hình</strong> để tạo hồ sơ công khai giới hạn vận hành.</p>') +
              "</div>" +
            "</div>"
          : '<p class="lab-hint">Mô hình v2 đạt 100% ở Chặng 3. Hãy bấm nút phía trên để thử đưa v2 vào vùng cực sâu 5.200m - 10.890m xem điều bất ngờ gì xảy ra!</p>') +
      "</div>" +
      '<div id="lab-z4-hint"></div>' +
      '<div id="lab-z4-bp"></div>';

    body.querySelector("#lab-z4-hint").appendChild(createSocraticHintWidget({
      state: state.z4Hint,
      steps: [
        "Quan sát mẫu HD-01: Bọt biển thủy tinh không bơi (motion=0), không phát quang (biolum=0) và khung silica sắc cạnh (edge=0.80) nên giống hệt đặc trưng của rác nhựa!",
        "Vì điểm +0.800 nằm rất xa ngưỡng 0.12, riêng Chốt 2 (biên bất định) không thể chặn được HD-01 — ta bắt buộc cần thêm Chốt 1 (giới hạn vùng độ sâu đã kiểm định).",
        "Bật cả 2 hộp chọn chốt an toàn rồi bấm Xuất Thẻ minh bạch mô hình để hoàn tất Chặng 4."
      ]
    }).el);

    body.querySelector("#lab-z4-bp").appendChild(createBreakpointBox({
      unlocked: state.z4Done,
      title: "Soi chiếu sau 4 chặng Phòng Lab Dữ liệu & AI",
      familiar: "Mô hình AI đạt 92% - 100% trên tập thử nghiệm nghĩa là đã 'nhìn hiểu' vật thể và tự động chạy an toàn ở mọi nơi.",
      misread: "Điểm tin cậy càng cao (+0.800) thì dự đoán của AI càng chắc chắn đúng.",
      reality: "AI không 'nhìn thấy con cá hay bọt biển' — nó chỉ tính tổ hợp tuyến tính các con số đo được. Khi ra ngoài vùng dữ liệu đã học, mô hình có thể sai hoàn toàn với độ tự tin rất cao; vì vậy hệ thống có trách nhiệm luôn cần kiểm toán thiên kiến, giới hạn vùng vận hành và cơ chế chuyển người kiểm duyệt."
    }).el);

    body.querySelector("#lab-z4-run").addEventListener("click", function () {
      state.z4StressRan = true;
      renderRovAiTab(panel, ctx, state);
    });
    var gd = body.querySelector("#lab-z4-gd");
    if (gd) {
      gd.addEventListener("change", function () {
        state.z4GuardDepth = this.checked;
        renderRovAiTab(panel, ctx, state);
      });
    }
    var gm = body.querySelector("#lab-z4-gm");
    if (gm) {
      gm.addEventListener("change", function () {
        state.z4GuardMargin = this.checked;
        renderRovAiTab(panel, ctx, state);
      });
    }
    var genBtn = body.querySelector("#lab-z4-gen");
    if (genBtn) {
      genBtn.addEventListener("click", function () {
        state.z4CardGenerated = true;
        renderRovAiTab(panel, ctx, state);
      });
    }
  }

  /* ============================================================
     LAB 4 (CHƯƠNG 4): PHISHING, SHA-256 & PHÒNG LAB DỮ LIỆU + AI
     ============================================================ */

  function mountChapter4Lab(container, ctx) {
    var isOcean = ctx.mode === "ocean";
    var lid = String(ctx.lessonId || "").toLowerCase();
    var defaultTab = "phishing";
    if (lid === "ch4-03" || lid === "ch4-04") defaultTab = "crypto";
    else if (lid === "ch4-06" || lid.indexOf("rov-ai") !== -1) defaultTab = "rov-ai";

    var copy = isOcean ? {
      eyebrow: "Thực hành tương tác ngay • Chặng 4",
      title: "Phòng Thí Nghiệm An Toàn Số, Hàm Băm SHA-256 & Dữ Liệu AI (ROV)",
      subtitle: "Phân tích tình huống giả mạo, kiểm chứng hiệu ứng tuyết lở SHA-256 và kiểm toán thiên kiến AI trên ROV AURA-05 qua 4 chặng.",
      quishContext: 'Email khẩn từ "trungtam-khao-sat@marine-verify-vn.xyz" đính kèm mã QR: "Quét ngay trong 15 phút và nhập mã OTP để giữ quyền truy cập nhật ký trạm".',
      hashA: "TramKhaoSat 2026",
      hashB: "TramKhaoSat 2027"
    } : {
      eyebrow: "Thực hành tương tác ngay • Chương 4",
      title: "Phòng Thí Nghiệm Phishing, Hàm Băm SHA-256 & Kiểm Toán AI",
      subtitle: "Luyện phản xạ đọc tên miền gốc thật, kiểm chứng hiệu ứng tuyết lở SHA-256, đo Passphrase và thực hành kiểm toán thiên kiến + chốt an toàn AI.",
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

    var phishState = { idx: 0, verdict: "", reason: "", checked: false, solved: {} };
    var cryptoState = { textA: copy.hashA, textB: copy.hashB, password: "NguyenAn2006" };
    var rovState = createRovAiState();

    function renderPhishingTab(panel) {
      var c = phishingCases[phishState.idx];
      var solvedCount = Object.keys(phishState.solved).length;

      var navBtns = phishingCases.map(function (item, idx) {
        var cls = "lab-btn lab-btn--sm" + (idx === phishState.idx ? " is-active" : "");
        return '<button type="button" class="' + cls + '" data-case-idx="' + idx + '">Tình huống ' + (idx + 1) + (phishState.solved[item.id] ? " (Đạt)" : "") + "</button>";
      }).join("");

      var reasonHtml = c.reasons.map(function (r) {
        return '<button type="button" class="lab-choice' + (phishState.reason === r.id ? " is-selected" : "") + '" data-reason="' + r.id + '">' + escHtml(r.text) + "</button>";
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
          fbText = "Bạn đã nhận định đúng mức độ rủi ro, nhưng dấu hiệu kỹ thuật chọn chưa trúng bản chất. Hãy thử chọn lại lý do chính xác hơn!";
        }
      }

      panel.innerHTML =
        '<div class="lab-controls">' + navBtns + "</div>" +
        '<div class="lab-case-card">' +
          '<div class="lab-label">' + escHtml(c.title) + " (" + solvedCount + "/" + phishingCases.length + " hoàn thành)</div>" +
          '<p class="lab-hint"><strong>Người gửi:</strong> <code class="lab-code">' + escHtml(c.sender) + "</code></p>" +
          '<p class="lab-hint"><strong>Liên kết / Đích:</strong> <code class="lab-code">' + escHtml(c.url) + "</code></p>" +
          "<p>" + escHtml(c.context) + "</p>" +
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
          phishState.verdict = ""; phishState.reason = ""; phishState.checked = false;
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
        phishState.verdict = ""; phishState.reason = ""; phishState.checked = false;
        renderPhishingTab(panel);
      });
    }

    function evaluatePassword(pw) {
      var len = pw.length;
      if (!len) return { score: 0, pct: 0, level: "Chưa nhập", cls: "is-weak", bits: 0, advice: "Hãy thử nhập một mật khẩu hoặc chọn mẫu bên trên để so sánh." };
      var pool = 0;
      if (/[a-z]/.test(pw)) pool += 26;
      if (/[A-Z]/.test(pw)) pool += 26;
      if (/[0-9]/.test(pw)) pool += 10;
      if (/[^a-zA-Z0-9]/.test(pw)) pool += 32;
      if (pool === 0) pool = 26;
      var bits = len * (Math.log(pool) / Math.LN2);
      if (/^(123456|password|qwerty|111111|admin|p@ssw0rd!?|abc123)$/i.test(pw)) bits = Math.min(bits, 18);
      var pct = Math.min(100, Math.round((bits / 96) * 100));
      if (bits < 32) return { score: 1, pct: Math.max(12, pct), level: "Rất yếu", cls: "is-weak", bits: bits, advice: "Có thể bị dò ra trong vài giây. Tránh mật khẩu phổ biến hoặc quá ngắn." };
      if (bits < 50) return { score: 2, pct: pct, level: "Trung bình thấp", cls: "is-weak", bits: bits, advice: "Tên + năm sinh hoặc dưới 12 ký tự vẫn dễ bị tấn công từ điển. Hãy tăng độ dài!" };
      if (bits < 72) return { score: 3, pct: pct, level: "Khá", cls: "is-mid", bits: bits, advice: "Tạm ổn, nhưng ghép 3-4 từ ngẫu nhiên (Passphrase >= 16 ký tự) sẽ mạnh hơn rất nhiều." };
      return { score: 4, pct: pct, level: "Rất mạnh (Passphrase chuẩn)", cls: "is-strong", bits: bits, advice: "Tuyệt vời! Độ dài lớn giúp tăng không gian tìm kiếm theo hàm mũ — vừa khó bẻ khóa vừa dễ nhớ." };
    }

    function renderDigestWithDiff(hexA, hexB) {
      var out = "";
      for (var i = 0; i < hexB.length; i++) {
        var ch = hexB.charAt(i);
        out += hexA.charAt(i) !== ch ? '<span class="lab-hash-diff">' + ch + "</span>" : ch;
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
          '<div class="lab-label">Phần 2: Đo độ mạnh Mật khẩu vs Passphrase (mô phỏng cục bộ, không nhập mật khẩu thật)</div>' +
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
        function paint(hA, hB) {
          var diffBits = countDifferentBits(hA, hB);
          var pct = (diffBits / 256) * 100;
          outA.textContent = hA;
          outB.innerHTML = renderDigestWithDiff(hA, hB);
          statEl.className = "lab-feedback " + (diffBits === 0 ? "is-ok" : "is-info");
          statEl.textContent = diffBits === 0
            ? "Hai chuỗi giống hệt nhau: 0 / 256 bit khác biệt (0.0%). Dữ liệu nguyên vẹn luôn cho mã SHA-256 khớp tuyệt đối."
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
        if (res.score >= 4) notifyComplete(ctx, "ch4-crypto", "crypto");
      }

      inA.addEventListener("input", function () { cryptoState.textA = this.value; updateHashes(); });
      inB.addEventListener("input", function () { cryptoState.textB = this.value; updateHashes(); });
      pwIn.addEventListener("input", function () { cryptoState.password = this.value; updatePw(); });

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

    return createLabShell(container, {
      chapterId: "ch4",
      mode: ctx.mode,
      eyebrow: copy.eyebrow,
      title: copy.title,
      subtitle: copy.subtitle,
      activeTabId: defaultTab,
      tabs: [
        { id: "phishing", label: "Soi URL & Email Lừa Đảo" },
        { id: "crypto", label: "Hàm Băm SHA-256 & Mật khẩu" },
        { id: "rov-ai", label: "Phòng Lab Dữ liệu & AI" }
      ],
      onTabChange: function (tabId, panel) {
        if (tabId === "crypto") renderCryptoTab(panel);
        else if (tabId === "rov-ai") renderRovAiTab(panel, ctx, rovState);
        else renderPhishingTab(panel);
      }
    });
  }

  /* ============================================================
     LAB 5 (CHƯƠNG 5): SONAR BATTLESHIP Z1, PREDICT-STEP Z2,
     ADAPTIVE 2D PARSONS, BUỒNG KIỂM THỬ BIÊN & PHÒNG LAB DỮ LIỆU AI
     (Aligned with docs/04 & docs/06)
     ============================================================ */

  function simulateInt32(value) {
    var mod = ((value + 2147483648) % 4294967296 + 4294967296) % 4294967296;
    return mod - 2147483648;
  }

  function mountChapter5Lab(container, ctx) {
    var isOcean = ctx.mode === "ocean";
    var lid = String(ctx.lessonId || "").toLowerCase();
    var defaultTab = "binary-search";
    if (lid === "ch5-04") defaultTab = "parsons";
    else if (lid === "ch5-06") defaultTab = "edge-chamber";
    else if (lid === "ch5-07" || lid.indexOf("rov-ai") !== -1) defaultTab = "rov-ai";

    var copy = isOcean ? {
      eyebrow: "Thực hành tương tác ngay • Chặng 5",
      title: "Quét Sonar Chia Đôi, Ghép Khối 2D, Buồng Kiểm Thử Biên & Dữ Liệu AI",
      subtitle: "Tự tìm tàu đắm với giới hạn 5/7 xung Sonar (ẩn giá trị ?), dự đoán từng bước, lắp khối thuật toán 2D có thụt lề, và phá vỡ các bẫy biên (mảng lệch, tràn int32, quy mô 1 tỷ).",
      sortedArr: [80, 120, 165, 210, 260, 315, 390, 460, 510, 575, 630, 690, 742, 810, 895],
      unsortedArr: [460, 120, 630, 895, 260, 80, 510, 315, 742, 165, 810, 210, 575, 390, 690],
      defaultTarget: 630,
      notFoundTarget: 600,
      unit: "m",
      itemNoun: "độ sâu phao",
      buoyNoun: "phao",
      fnHeader: "def tim_kiem_do_sau(depths, target):",
      arrVar: "depths"
    } : {
      eyebrow: "Thực hành tương tác ngay • Chương 5",
      title: "Tìm Kiếm Nhị Phân (Z1-Z2), Ghép Khối 2D, Buồng Kiểm Thử Biên & AI",
      subtitle: "Chơi trò chơi dò tìm ẩn giá trị với ngân sách 5/7 lượt, dự đoán trước khi chạy từng bước, lắp khối thuật toán 2D có thụt lề và kiểm chứng bẫy tràn số 32-bit.",
      sortedArr: [104, 118, 132, 145, 160, 178, 195, 210, 228, 245, 260, 279, 294, 312, 330],
      unsortedArr: [210, 118, 279, 330, 160, 104, 228, 178, 294, 132, 312, 145, 245, 195, 260],
      defaultTarget: 279,
      notFoundTarget: 250,
      unit: "",
      itemNoun: "mã hồ sơ",
      buoyNoun: "ô",
      fnHeader: "def tim_kiem_nhi_phan(arr, target):",
      arrVar: "arr"
    };

    var rovState = createRovAiState();

    /* --- Tab 1 State: Z1 Sonar Battleship + Z2 Predict-before-Step --- */
    function make64Arr() {
      var arr = [];
      for (var i = 0; i < 64; i++) arr.push(100 + i * 30);
      return arr;
    }
    var SONAR_SCENARIOS = {
      s16: {
        id: "s16",
        label: "16 " + copy.buoyNoun + " (Pin tối đa 5 lượt)",
        arr: [80, 120, 165, 210, 260, 315, 390, 460, 510, 575, 630, 690, 742, 810, 895, 960],
        target: 630,
        targetIdx: 10,
        budget: 5,
        linearPings: 11
      },
      s64: {
        id: "s64",
        label: "64 " + copy.buoyNoun + " (Pin tối đa 7 lượt)",
        arr: make64Arr(),
        target: 1480,
        targetIdx: 46,
        budget: 7,
        linearPings: 47
      }
    };

    var bsSubMode = "z1"; // "z1" | "z2"
    var z1State = {
      scId: "s16",
      low: 0,
      high: 15,
      pings: 0,
      revealed: {},
      status: "playing", // "playing" | "found" | "out"
      lastRatio: null,
      lastMsg: "Tất cả giá trị đang bị ẩn dưới dấu '?'. Nhấp vào 1 " + copy.buoyNoun + " để phát xung kiểm tra và quan sát vùng không thể chứa đáp án bị che mờ!",
      lastCls: "is-info",
      solved: false
    };

    function resetZ1(scId) {
      var sc = SONAR_SCENARIOS[scId || z1State.scId];
      z1State.scId = sc.id;
      z1State.low = 0;
      z1State.high = sc.arr.length - 1;
      z1State.pings = 0;
      z1State.revealed = {};
      z1State.status = "playing";
      z1State.lastRatio = null;
      z1State.lastCls = "is-info";
      z1State.lastMsg = "Sẵn sàng! Mục tiêu = " + sc.target + copy.unit + " trong dãy " + sc.arr.length + " " + copy.buoyNoun + " ĐÃ SẮP XẾP TĂNG DẦN. Ngân sách: " + sc.budget + " lượt.";
    }

    var bsState = {
      unsorted: false,
      target: copy.defaultTarget,
      left: 0,
      right: 14,
      mid: null,
      steps: 0,
      status: "ready",
      logs: [],
      requirePredict: true,
      predChoice: "",
      predCommitted: false,
      lastCompare: "",
      hintState: { level: 0, collapsed: false }
    };

    function currentArr() { return bsState.unsorted ? copy.unsortedArr : copy.sortedArr; }
    function linearStepsFor(arr, target) {
      for (var i = 0; i < arr.length; i++) if (arr[i] === target) return i + 1;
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
      bsState.predChoice = "";
      bsState.predCommitted = false;
      bsState.lastCompare = "";
    }

    function stepBs() {
      if (bsState.status === "found" || bsState.status === "not_found") return;
      var arr = currentArr();
      if (bsState.left > bsState.right) { bsState.status = "not_found"; return; }
      var mid = Math.floor((bsState.left + bsState.right) / 2);
      var val = arr[mid];
      var actualDir = val === bsState.target ? "found" : (val < bsState.target ? "right" : "left");

      if (bsState.requirePredict && bsState.predChoice) {
        var matched = bsState.predChoice === actualDir;
        var dirText = actualDir === "found" ? "Tìm thấy ngay tại mid=" + mid : (actualDir === "right" ? "Bỏ nửa TRÁI (đặt left = " + (mid + 1) + ")" : "Bỏ nửa PHẢI (đặt right = " + (mid - 1) + ")");
        bsState.lastCompare = (matched ? "Dự đoán trùng khớp! " : "Dự đoán khác thực tế (không trừ điểm): ") + "Thực tế tại mid=" + mid + " (giá trị " + val + copy.unit + ") -> " + dirText + ".";
      } else {
        bsState.lastCompare = "";
      }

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
      bsState.predChoice = "";
      bsState.predCommitted = false;
    }

    function renderBsTab(panel) {
      var modeSwitch =
        '<div class="lab-subtabs">' +
          '<button type="button" class="lab-subtab' + (bsSubMode === "z1" ? " is-active" : "") + (z1State.solved ? " is-done" : "") + '" data-bs-sub="z1">Chế độ 1: Quét Sonar ẩn giá trị (5/7 lượt)' + (z1State.solved ? " (Đạt)" : "") + "</button>" +
          '<button type="button" class="lab-subtab' + (bsSubMode === "z2" ? " is-active" : "") + '" data-bs-sub="z2">Chế độ 2: Dự đoán trước từng bước (left / mid / right)</button>' +
        "</div>";

      if (bsSubMode === "z1") {
        var sc = SONAR_SCENARIOS[z1State.scId];
        var remCount = Math.max(0, z1State.high - z1State.low + 1);
        var budgetLeft = Math.max(0, sc.budget - z1State.pings);
        var buoysHtml = sc.arr.map(function (val, idx) {
          var isFog = idx < z1State.low || idx > z1State.high;
          var isRev = !!z1State.revealed[idx];
          var isFound = isRev && val === sc.target;
          var cls = "lab-buoy";
          if (isFound) cls += " is-target";
          else if (isRev) cls += " is-pinged";
          else if (isFog) cls += " is-fog";
          return (
            '<button type="button" class="' + cls + '" data-z1-idx="' + idx + '"' +
            (z1State.status !== "playing" || isFog ? " disabled" : "") + ">" +
              '<span class="lab-buoy__idx">#' + idx + "</span>" +
              '<span class="lab-buoy__val">' + (isRev ? (val + copy.unit) : "?") + "</span>" +
            "</button>"
          );
        }).join("");

        var ratioPct = z1State.lastRatio !== null ? formatDec(z1State.lastRatio, 1) + "%" : "Chưa đo";
        var ratioBar = z1State.lastRatio !== null ? clamp(z1State.lastRatio, 0, 100) : 0;

        panel.innerHTML =
          modeSwitch +
          '<div class="lab-card">' +
            '<div class="lab-controls">' +
              '<button type="button" class="lab-btn lab-btn--sm' + (z1State.scId === "s16" ? " is-active" : " lab-btn--ghost") + '" data-z1-sc="s16">' + escHtml(SONAR_SCENARIOS.s16.label) + "</button>" +
              '<button type="button" class="lab-btn lab-btn--sm' + (z1State.scId === "s64" ? " is-active" : " lab-btn--ghost") + '" data-z1-sc="s64">' + escHtml(SONAR_SCENARIOS.s64.label) + "</button>" +
              '<button type="button" class="lab-btn lab-btn--secondary lab-btn--sm" id="lab-z1-retry">Nạp lại pin miễn phí & Thử lại</button>' +
            "</div>" +
            '<div class="lab-stats-row">' +
              '<div class="lab-stat"><span>Mục tiêu cần tìm</span><strong>' + sc.target + copy.unit + "</strong></div>" +
              '<div class="lab-stat"><span>Pin còn lại</span><strong>' + budgetLeft + " / " + sc.budget + " lượt</strong></div>" +
              '<div class="lab-stat"><span>Vùng sáng còn lại</span><strong>' + remCount + " / " + sc.arr.length + " " + copy.buoyNoun + "</strong></div>" +
              '<div class="lab-stat"><span>So với quét tuần tự</span><strong>' + sc.linearPings + " lượt</strong></div>" +
            "</div>" +
            '<div class="lab-kv-bar">' +
              '<span class="lab-kv-bar__name">Tỷ lệ loại trừ lượt vừa rồi</span>' +
              '<div class="lab-bar-track"><div class="lab-bar-fill ' + (ratioBar >= 45 ? "is-strong" : "is-mid") + '" style="width:' + ratioBar + '%"></div></div>' +
              '<span class="lab-kv-bar__val">' + ratioPct + "</span>" +
            "</div>" +
            '<div class="lab-sonar-grid" role="group" aria-label="Bản đồ phao ẩn giá trị">' + buoysHtml + "</div>" +
            '<div class="lab-feedback ' + z1State.lastCls + '" aria-live="polite">' + escHtml(z1State.lastMsg) + "</div>" +
          "</div>";

        var subBtns = panel.querySelectorAll("[data-bs-sub]");
        for (var sb = 0; sb < subBtns.length; sb++) {
          subBtns[sb].addEventListener("click", function () {
            bsSubMode = this.getAttribute("data-bs-sub");
            renderBsTab(panel);
          });
        }
        var scBtns = panel.querySelectorAll("[data-z1-sc]");
        for (var s = 0; s < scBtns.length; s++) {
          scBtns[s].addEventListener("click", function () {
            resetZ1(this.getAttribute("data-z1-sc"));
            renderBsTab(panel);
          });
        }
        panel.querySelector("#lab-z1-retry").addEventListener("click", function () {
          resetZ1(z1State.scId);
          renderBsTab(panel);
        });
        var bBtns = panel.querySelectorAll("[data-z1-idx]");
        for (var b = 0; b < bBtns.length; b++) {
          bBtns[b].addEventListener("click", function () {
            if (z1State.status !== "playing") return;
            var idx = parseInt(this.getAttribute("data-z1-idx"), 10);
            var prevRem = z1State.high - z1State.low + 1;
            var val = sc.arr[idx];
            z1State.revealed[idx] = true;
            z1State.pings++;

            if (val === sc.target) {
              z1State.status = "found";
              z1State.lastRatio = 100;
              z1State.solved = true;
              z1State.lastCls = "is-ok";
              z1State.lastMsg = "Chính xác! Tìm thấy " + sc.target + copy.unit + " tại vị trí #" + idx + " chỉ sau " + z1State.pings + "/" + sc.budget + " lượt (quét tuần tự cần tới " + sc.linearPings + " lượt)! Hãy thử nâng lên 64 " + copy.buoyNoun + " xem: dữ liệu tăng 4 lần nhưng ngân sách chỉ tăng thêm đúng 2 lượt!";
              notifyComplete(ctx, "ch5-sonar-z1-" + sc.id, "binary-search");
            } else {
              var elim = 0;
              if (val < sc.target) {
                elim = idx - z1State.low + 1;
                z1State.low = idx + 1;
              } else {
                elim = z1State.high - idx + 1;
                z1State.high = idx - 1;
              }
              var ratio = prevRem > 0 ? (elim / prevRem) * 100 : 0;
              z1State.lastRatio = ratio;

              if (z1State.pings >= sc.budget) {
                z1State.status = "out";
                z1State.lastCls = "is-warn";
                z1State.lastMsg = "Hết pin (không trừ điểm)! Bạn đã dùng hết " + sc.budget + " lượt khi vẫn còn " + Math.max(0, z1State.high - z1State.low + 1) + " " + copy.buoyNoun + ". Mẹo tối ưu: luôn chọn đúng chính giữa vùng sáng để mỗi lượt loại chắc chắn 50%! Bấm Nạp lại pin miễn phí để thử lại.";
              } else if (ratio >= 45) {
                z1State.lastCls = "is-ok";
                z1State.lastMsg = "Chiến lược tối ưu! Tại #" + idx + " đo được " + val + copy.unit + (val < sc.target ? " < " : " > ") + sc.target + copy.unit + " -> vừa loại ngay " + elim + "/" + prevRem + " " + copy.buoyNoun + " (" + formatDec(ratio, 1) + "% vùng còn lại)!";
              } else {
                z1State.lastCls = "is-warn";
                z1State.lastMsg = "Hơi sát mép! Tại #" + idx + " đo được " + val + copy.unit + " -> chỉ loại được " + elim + "/" + prevRem + " " + copy.buoyNoun + " (" + formatDec(ratio, 1) + "%). Thử chọn đúng chính giữa khoảng [" + z1State.low + ".." + z1State.high + "] ở lượt sau nhé!";
              }
            }
            renderBsTab(panel);
          });
        }
        return;
      }

      /* --- Sub-mode Z2: Predict-before-Step Binary Search --- */
      var arr = currentArr();
      var linSteps = linearStepsFor(arr, bsState.target);
      var realIdx = arr.indexOf(bsState.target);
      var targetOptions = [
        copy.sortedArr[0], copy.sortedArr[5], copy.sortedArr[7],
        copy.defaultTarget, copy.sortedArr[14], copy.notFoundTarget
      ];
      var optsHtml = targetOptions.map(function (t) {
        var note = t === copy.notFoundTarget ? " (không có trong mảng)" : "";
        return '<option value="' + t + '"' + (t === bsState.target ? " selected" : "") + ">" + t + copy.unit + note + "</option>";
      }).join("");

      var nextMid = bsState.left <= bsState.right ? Math.floor((bsState.left + bsState.right) / 2) : null;
      var finished = bsState.status === "found" || bsState.status === "not_found";
      var stepLocked = !finished && bsState.requirePredict && !bsState.predCommitted;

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
            cls += " is-missed"; isElim = false; ptrs.push("Bị bỏ sót");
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
      var fbText = "Chọn mục tiêu cần tìm, dự đoán hướng loại bỏ ở bước kế tiếp rồi bấm So sánh phần tử giữa (mid).";
      if (bsState.status === "found") {
        fbClass = "is-ok";
        fbText = "Tìm thấy " + bsState.target + copy.unit + " tại chỉ số " + bsState.mid + " chỉ sau " + bsState.steps + " bước (Tìm kiếm tuần tự phải duyệt " + linSteps + " bước)!";
      } else if (bsState.status === "not_found") {
        if (bsState.unsorted && realIdx !== -1) {
          fbClass = "is-error";
          fbText = "Sai lầm do mảng chưa sắp xếp! Thuật toán kết luận KHÔNG TÌM THẤY dù " + bsState.target + copy.unit + " nằm ngay tại chỉ số " + realIdx + " (ô đánh dấu đỏ).";
        } else {
          fbClass = "is-warn";
          fbText = "Không tìm thấy " + bsState.target + copy.unit + " sau " + bsState.steps + " bước (left=" + bsState.left + " > right=" + bsState.right + ").";
        }
      } else if (bsState.logs.length > 0) {
        fbText = bsState.logs[bsState.logs.length - 1];
      }

      var predictHtml = !finished && bsState.requirePredict ? (
        '<div class="lab-gate' + (bsState.predCommitted ? " is-committed" : "") + '">' +
          '<div class="lab-gate__head">' +
            '<div class="lab-label">Dự đoán trước khi bước (khoảng [' + bsState.left + ".." + bsState.right + "], mid kế tiếp = " + nextMid + ", giá trị = " + arr[nextMid] + copy.unit + "):</div>" +
            '<span class="lab-gate__badge">' + (bsState.predCommitted ? "Đã mở khóa nút Bước" : "Chọn dự đoán để mở bước") + "</span>" +
          "</div>" +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn lab-btn--sm' + (bsState.predChoice === "left" ? " is-active" : " lab-btn--ghost") + '" data-bs-pr="left"' + (bsState.predCommitted ? " disabled" : "") + ">Bỏ nửa phải (right = mid - 1)</button>" +
            '<button type="button" class="lab-btn lab-btn--sm' + (bsState.predChoice === "found" ? " is-active" : " lab-btn--ghost") + '" data-bs-pr="found"' + (bsState.predCommitted ? " disabled" : "") + ">Trùng khớp mục tiêu (dừng ngay)</button>" +
            '<button type="button" class="lab-btn lab-btn--sm' + (bsState.predChoice === "right" ? " is-active" : " lab-btn--ghost") + '" data-bs-pr="right"' + (bsState.predCommitted ? " disabled" : "") + ">Bỏ nửa trái (left = mid + 1)</button>" +
            (!bsState.predCommitted
              ? '<button type="button" class="lab-btn lab-btn--primary lab-btn--sm" id="lab-bs-commit"' + (!bsState.predChoice ? " disabled" : "") + ">Khóa dự đoán</button>"
              : "") +
          "</div>" +
        "</div>"
      ) : "";

      panel.innerHTML =
        modeSwitch +
        '<div class="lab-controls">' +
          '<label class="lab-label" for="lab-bs-target">Mục tiêu (' + escHtml(copy.itemNoun) + '):</label>' +
          '<select id="lab-bs-target" class="lab-select">' + optsHtml + "</select>" +
          '<button type="button" class="lab-btn lab-btn--primary" id="lab-bs-step"' + (finished || stepLocked ? " disabled" : "") + ">So sánh phần tử giữa (mid)</button>" +
          '<button type="button" class="lab-btn lab-btn--secondary" id="lab-bs-reset">Đặt lại</button>' +
          '<button type="button" class="lab-btn' + (bsState.unsorted ? " is-active" : " lab-btn--ghost") + '" id="lab-bs-unsorted">' +
            (bsState.unsorted ? "Đang bật: Mảng chưa sắp xếp" : "Thử mảng chưa sắp xếp") +
          "</button>" +
          '<label class="lab-check-row" style="padding:4px 8px"><input type="checkbox" id="lab-bs-req"' + (bsState.requirePredict ? " checked" : "") + "> Yêu cầu dự đoán trước bước</label>" +
        "</div>" +
        predictHtml +
        '<div class="lab-stats-row">' +
          '<div class="lab-stat"><span>Tìm kiếm nhị phân</span><strong>' + bsState.steps + " bước (tối đa 4)</strong></div>" +
          '<div class="lab-stat"><span>Tìm kiếm tuần tự</span><strong>' + linSteps + " bước (tối đa 15)</strong></div>" +
          '<div class="lab-stat"><span>Khoảng [left..right]</span><strong>' + (bsState.left <= bsState.right ? "[" + bsState.left + " .. " + bsState.right + "]" : "Rỗng") + "</strong></div>" +
        "</div>" +
        '<div class="lab-arr-strip" role="group" aria-label="Mảng 15 phần tử">' + cellsHtml + "</div>" +
        (bsState.lastCompare ? '<div class="lab-feedback is-info">' + escHtml(bsState.lastCompare) + "</div>" : "") +
        '<div class="lab-feedback ' + fbClass + '" aria-live="polite">' + escHtml(fbText) + "</div>" +
        (bsState.logs.length ? '<ol class="lab-log">' + bsState.logs.map(function (l) { return "<li>" + escHtml(l) + "</li>"; }).join("") + "</ol>" : "") +
        '<div id="lab-bs-hint"></div>';

      panel.querySelector("#lab-bs-hint").appendChild(createSocraticHintWidget({
        state: bsState.hintState,
        steps: [
          "Tính chỉ số giữa bằng công thức chia nguyên: mid = Math.floor((left + right) / 2).",
          "Nếu giá trị tại mid NHỎ HƠN mục tiêu, mọi phần tử bên trái mid cũng nhỏ hơn -> bỏ nửa trái (left = mid + 1).",
          "Nếu giá trị tại mid LỚN HƠN mục tiêu -> bỏ nửa phải (right = mid - 1)."
        ]
      }).el);

      var subBtns2 = panel.querySelectorAll("[data-bs-sub]");
      for (var sb2 = 0; sb2 < subBtns2.length; sb2++) {
        subBtns2[sb2].addEventListener("click", function () {
          bsSubMode = this.getAttribute("data-bs-sub");
          renderBsTab(panel);
        });
      }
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
        if (bsState.unsorted) bsState.target = copy.defaultTarget;
        resetBs(true);
        renderBsTab(panel);
      });
      panel.querySelector("#lab-bs-req").addEventListener("change", function () {
        bsState.requirePredict = this.checked;
        renderBsTab(panel);
      });
      var prBtns = panel.querySelectorAll("[data-bs-pr]");
      for (var pr = 0; pr < prBtns.length; pr++) {
        prBtns[pr].addEventListener("click", function () {
          bsState.predChoice = this.getAttribute("data-bs-pr");
          renderBsTab(panel);
        });
      }
      var cmBtn = panel.querySelector("#lab-bs-commit");
      if (cmBtn) {
        cmBtn.addEventListener("click", function () {
          if (!bsState.predChoice) return;
          bsState.predCommitted = true;
          renderBsTab(panel);
        });
      }
    }

    /* --- Tab 2: Adaptive 2D Parsons (order + indent + 3 distractors from docs/04) --- */
    var v = copy.arrVar;
    var p2dBlocks = [
      { id: "b1", code: "while low <= high:", correctIndent: 1, initialIndent: 1, isDistractor: false, orderHint: "Vòng lặp while low <= high: phải đứng đầu để bao bọc toàn bộ thân tìm kiếm.", indentHint: "Vòng lặp while nằm trực tiếp trong thân hàm (mức 1)." },
      { id: "d1", code: "while low < high:", isDistractor: true, initialIndent: 1, distractorFeedback: "Lỗi biên dừng sớm! Khi khoảng thu hẹp còn đúng 1 phần tử (low == high), điều kiện '<' sẽ thoát vòng lặp và bỏ sót đáp án. Hãy Loại bỏ khối này và giữ 'while low <= high:'." },
      { id: "b2", code: "mid = (low + high) // 2", correctIndent: 2, initialIndent: 1, isDistractor: false, orderHint: "Ngay đầu mỗi lượt lặp cần tính chỉ số giữa mid trước khi đọc mảng.", indentHint: "Phép tính mid nằm bên trong vòng lặp while (mức 2)." },
      { id: "d2", code: "mid = (low + high) / 2", isDistractor: true, initialIndent: 2, distractorFeedback: "Lỗi kiểu dữ liệu chỉ số! Phép chia '/' trả về số thực (ví dụ 4.5), gây lỗi khi truy cập chỉ số mảng. Hãy Loại bỏ khối này và dùng chia nguyên '// 2'." },
      { id: "b3", code: "if " + v + "[mid] == target:", correctIndent: 2, initialIndent: 1, isDistractor: false, orderHint: "Sau khi tính mid, kiểm tra nhánh if đầu tiên xem phần tử giữa có bằng target không.", indentHint: "Lệnh if nằm bên trong vòng lặp while (mức 2)." },
      { id: "b4", code: "return mid", correctIndent: 3, initialIndent: 2, isDistractor: false, orderHint: "Ngay sau 'if ... == target:' là lệnh trả về chỉ số mid.", indentHint: "Lệnh return mid là thân của nhánh if nên phải thụt sâu thêm 1 mức (mức 3)." },
      { id: "b5", code: "elif " + v + "[mid] < target:", correctIndent: 2, initialIndent: 2, isDistractor: false, orderHint: "Nhánh elif phải nằm sau cặp if/return và trước nhánh else.", indentHint: "Nhánh elif cùng cấp với lệnh if (mức 2)." },
      { id: "b6", code: "low = mid + 1", correctIndent: 3, initialIndent: 2, isDistractor: false, orderHint: "Khi giá trị giữa nhỏ hơn target, ta bỏ nửa trái bằng cách cập nhật low = mid + 1.", indentHint: "Lệnh cập nhật low nằm bên trong nhánh elif (mức 3)." },
      { id: "d3", code: "low = mid", isDistractor: true, initialIndent: 3, distractorFeedback: "Lỗi vòng lặp vô hạn! Khi low = 5, high = 6 thì mid = 5; gán low = mid khiến khoảng [5..6] không bao giờ thu hẹp và treo chương trình! Hãy Loại bỏ và giữ 'low = mid + 1'." },
      { id: "b7", code: "else:", correctIndent: 2, initialIndent: 1, isDistractor: false, orderHint: "Nhánh else xử lý trường hợp cuối cùng phải nằm sau elif.", indentHint: "Nhánh else cùng cấp với if và elif (mức 2)." },
      { id: "b8", code: "high = mid - 1", correctIndent: 3, initialIndent: 2, isDistractor: false, orderHint: "Bên trong nhánh else (giá trị giữa lớn hơn target), cập nhật biên phải high = mid - 1.", indentHint: "Lệnh high = mid - 1 nằm bên trong nhánh else (mức 3)." }
    ];
    var P2D_SOLUTION = ["b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8"];
    var P2D_INITIAL = ["b3", "d1", "b2", "d2", "b4", "b1", "b5", "d3", "b6", "b8", "b7"];
    var p2dSharedState = {
      active: P2D_INITIAL.map(function (id) {
        var blk = p2dBlocks.filter(function (x) { return x.id === id; })[0];
        return { id: id, indent: blk.initialIndent };
      }),
      trash: [],
      itemStates: {},
      attempts: 0,
      solved: false,
      helperUsed: false,
      fbClass: "is-info",
      fbText: "Kéo thả hoặc dùng nút Lên/Xuống, Thụt trái/Thụt phải để sắp đúng 8 khối lệnh chuẩn và Loại bỏ đủ 3 khối nhiễu kinh điển (while low < high:, / 2, low = mid)."
    };
    var p2dHintState = { level: 0, collapsed: false };

    function renderParsonsTab(panel) {
      panel.innerHTML =
        '<div id="lab-p2d-host"></div>' +
        '<div id="lab-p2d-hint"></div>' +
        '<div id="lab-p2d-bp"></div>';

      var widget = createAdaptiveParsons2D({
        state: p2dSharedState,
        headerLines: [copy.fnHeader, "    low = 0", "    high = len(" + copy.arrVar + ") - 1"],
        footerLines: ["    return -1"],
        blocks: p2dBlocks,
        solutionIds: P2D_SOLUTION,
        initialOrder: P2D_INITIAL,
        successText: "Hoàn hảo! Bạn đã loại bỏ sạch cả 3 khối bẫy kinh điển và sắp chuẩn 8/8 dòng cả thứ tự lẫn mức thụt lề 2D!",
        onSolved: function () {
          notifyComplete(ctx, "ch5-parsons-2d", "parsons");
        },
        onAfterCheck: function () {
          var bpHost = panel.querySelector("#lab-p2d-bp");
          if (bpHost) {
            bpHost.innerHTML = "";
            bpHost.appendChild(buildParsonsBp().el);
          }
        }
      });
      panel.querySelector("#lab-p2d-host").appendChild(widget.el);

      panel.querySelector("#lab-p2d-hint").appendChild(createSocraticHintWidget({
        state: p2dHintState,
        steps: [
          "Loại bỏ 3 khối nhiễu trước: điều kiện dừng thiếu dấu '=' (<), phép chia số thực ('/ 2'), và cập nhật không tiến ('low = mid').",
          "Thứ tự 3 cấp thụt lề: Mức 1 là vòng lặp while; Mức 2 là lệnh tính mid cùng bộ khung if / elif / else; Mức 3 là các dòng hành động bên trong từng nhánh.",
          "Nếu kiểm tra chưa đạt sau 2 lần, nút 'Bật hỗ trợ ghép khối' sẽ tự xuất hiện để gỡ giúp 1 bước (không trừ điểm)."
        ]
      }).el);

      function buildParsonsBp() {
        return createBreakpointBox({
          unlocked: p2dSharedState.solved,
          title: "Soi chiếu sau Ghép khối 2D Tìm kiếm nhị phân",
          familiar: "Viết tìm kiếm nhị phân chỉ cần chia đôi đại khái, sai lệch 1 dấu '=' hay '+1' không đáng kể.",
          misread: "while low < high hay low = mid trông rất giống bản chuẩn nên dễ bỏ qua khi đọc lướt.",
          reality: "Tìm kiếm nhị phân là thuật toán nhạy cảm nhất với điều kiện biên: thiếu dấu '=' gây bỏ sót trường hợp 1 phần tử, dùng '/' gây lỗi kiểu chỉ số, và thiếu '+1/-1' gây vòng lặp vô hạn."
        });
      }
      panel.querySelector("#lab-p2d-bp").appendChild(buildParsonsBp().el);
    }

    /* --- Tab 3: Buồng kiểm thử biên (docs/04 Z4) --- */
    var edgeBaseArr = [120, 185, 240, 310, 425, 510, 630, 742, 880, 950];
    var edgeState = {
      arr: edgeBaseArr.slice(),
      selectedSwapIdx: -1,
      swapTarget: 742,
      swapResult: null,
      intLow: 1500000000,
      intHigh: 2000000000,
      scaleN: 1000000,
      queriesQ: 5,
      exploredSwap: false,
      exploredOverflow: false,
      exploredScale: false,
      hintState: { level: 0, collapsed: false }
    };

    function runBasicBs(arr, target) {
      var low = 0, high = arr.length - 1, trace = [];
      while (low <= high) {
        var mid = low + Math.floor((high - low) / 2);
        trace.push("mid=" + mid + " (" + arr[mid] + ")");
        if (arr[mid] === target) return { foundIdx: mid, trace: trace };
        if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
      }
      return { foundIdx: -1, trace: trace };
    }

    function renderEdgeChamberTab(panel) {
      var realPos = edgeState.arr.indexOf(edgeState.swapTarget);
      var isSorted = true;
      for (var i = 0; i < edgeState.arr.length - 1; i++) {
        if (edgeState.arr[i] > edgeState.arr[i + 1]) { isSorted = false; break; }
      }

      var swapCellsHtml = edgeState.arr.map(function (v, idx) {
        var cls = "lab-buoy";
        if (idx === edgeState.selectedSwapIdx) cls += " is-pinged";
        if (edgeState.swapResult && edgeState.swapResult.foundIdx === -1 && idx === realPos) cls += " is-pinged";
        if (edgeState.swapResult && edgeState.swapResult.foundIdx === idx) cls += " is-target";
        return (
          '<button type="button" class="' + cls + '" data-sw-idx="' + idx + '">' +
            '<span class="lab-buoy__idx">#' + idx + "</span>" +
            '<span class="lab-buoy__val">' + v + "</span>" +
          "</button>"
        );
      }).join("");

      // 32-bit signed integer overflow calculation
      var rawSum = edgeState.intLow + edgeState.intHigh;
      var int32Sum = simulateInt32(rawSum);
      var midBug32 = int32Sum < 0 ? Math.ceil(int32Sum / 2) : Math.floor(int32Sum / 2); // Java/C integer truncation toward 0
      var midSafe = edgeState.intLow + Math.floor((edgeState.intHigh - edgeState.intLow) / 2);
      var overflowed = rawSum > 2147483647;
      if (overflowed) edgeState.exploredOverflow = true;

      // Scale n comparison
      var nPresets = [16, 64, 1000, 1000000, 1000000000];
      var n = edgeState.scaleN;
      var logSteps = Math.floor(Math.log(n) / Math.LN2) + 1;
      var speedup = n / logSteps;
      var q = edgeState.queriesQ;
      var linearQ = q * n;
      var sortPlusBsQ = Math.round(n * (Math.log(n) / Math.LN2) + q * logSteps);
      var bsWorthIt = sortPlusBsQ < linearQ;

      var allEdgeExplored = edgeState.exploredSwap && edgeState.exploredOverflow && edgeState.exploredScale;
      if (allEdgeExplored) notifyComplete(ctx, "ch5-edge-chamber", "edge-chamber");

      panel.innerHTML =
        '<div class="lab-card">' +
          '<div class="lab-card__title">Thí nghiệm 1: Hoán đổi 2 phần tử bất kỳ -> Âm tính giả im lặng</div>' +
          '<p class="lab-hint">Nhấp chọn 2 ô bất kỳ để hoán đổi vị trí, hoặc bấm nút tạo lỗi điển hình (đổi #3 và #7), rồi chạy Tìm kiếm nhị phân cho mục tiêu <strong>' + edgeState.swapTarget + "</strong>:</p>" +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" id="lab-ec-swap37">Hoán đổi mẫu #3 (310) ↔ #7 (742)</button>' +
            '<button type="button" class="lab-btn lab-btn--primary lab-btn--sm" id="lab-ec-run">Chạy Tìm kiếm nhị phân (target = 742)</button>' +
            '<button type="button" class="lab-btn lab-btn--secondary lab-btn--sm" id="lab-ec-reset">Khôi phục mảng tăng dần</button>' +
          "</div>" +
          '<div class="lab-sonar-grid">' + swapCellsHtml + "</div>" +
          '<div class="lab-feedback ' + (edgeState.swapResult ? (edgeState.swapResult.foundIdx === -1 && realPos !== -1 ? "is-error" : "is-ok") : "is-info") + '" aria-live="polite">' +
            (edgeState.swapResult
              ? (edgeState.swapResult.foundIdx === -1 && realPos !== -1
                ? "BẮT GẶP ÂM TÍNH GIẢ IM LẶNG! Thuật toán đi qua [" + edgeState.swapResult.trace.join(" -> ") + "] rồi trả về -1 (không có lỗi crash nào!), dù 742 đang nằm sờ sờ tại vị trí #" + realPos + "! Lý do: mảng vi phạm điều kiện tăng dần."
                : "Tìm thấy 742 tại vị trí #" + edgeState.swapResult.foundIdx + " qua [" + edgeState.swapResult.trace.join(" -> ") + "]. Trạng thái mảng: " + (isSorted ? "Đã sắp xếp chuẩn." : "Chưa sắp xếp (chỉ tình cờ chạm trúng!)."))
              : "Trạng thái mảng hiện tại: " + (isSorted ? "Đã sắp xếp tăng dần." : "ĐÃ BỊ LỆCH THỨ TỰ — bấm Chạy để xem thuật toán sai im lặng ra sao!")) +
          "</div>" +
        "</div>" +
        '<div class="lab-card">' +
          '<div class="lab-card__title">Thí nghiệm 2: Tràn số nguyên có dấu 32-bit (lỗi lịch sử 9 năm trong thư viện Java)</div>' +
          '<div class="lab-slider-row"><label for="lab-ec-low">Chỉ số low</label><input id="lab-ec-low" type="range" min="0" max="2100000000" step="50000000" value="' + edgeState.intLow + '"><span class="lab-code">' + formatInt(edgeState.intLow) + "</span></div>" +
          '<div class="lab-slider-row"><label for="lab-ec-high">Chỉ số high</label><input id="lab-ec-high" type="range" min="0" max="2147483647" step="50000000" value="' + edgeState.intHigh + '"><span class="lab-code">' + formatInt(edgeState.intHigh) + "</span></div>" +
          '<div class="lab-readout-grid">' +
            '<div class="lab-readout"><span class="lab-readout__label">Tổng thật (low + high)</span><strong class="lab-readout__val">' + formatInt(rawSum) + "</strong></div>" +
            '<div class="lab-readout"><span class="lab-readout__label">Tổng trong int32 (&lt;= 2.147 tỷ)</span><strong class="lab-readout__val" style="color:' + (overflowed ? "var(--c-error)" : "var(--c-success)") + '">' + formatInt(int32Sum) + "</strong></div>" +
            '<div class="lab-readout"><span class="lab-readout__label">Công thức lỗi (low+high)/2</span><strong class="lab-readout__val" style="color:' + (overflowed ? "var(--c-error)" : "var(--c-text)") + '">' + formatInt(midBug32) + "</strong></div>" +
            '<div class="lab-readout"><span class="lab-readout__label">An toàn: low+(high-low)//2</span><strong class="lab-readout__val" style="color:var(--c-success)">' + formatInt(midSafe) + "</strong></div>" +
          "</div>" +
          '<div class="lab-feedback ' + (overflowed ? "is-error" : "is-ok") + '" aria-live="polite">' +
            (overflowed
              ? "TRÀN SỐ NGUYÊN 32-BIT! Vì low + high vượt 2,147,483,647 (2^31 - 1), bit dấu bị lật khiến (low+high)/2 ra số ÂM (" + formatInt(midBug32) + ") gây sập chương trình trong C/C++/Java! Công thức an toàn low + (high - low) // 2 giữ đúng " + formatInt(midSafe) + ". (Lưu ý: kiểu int của Python tự mở rộng nên không tràn, nhưng viết công thức an toàn là chuẩn kỹ nghệ đa ngôn ngữ)."
              : "Chưa tràn (low + high <= 2,147,483,647). Hãy kéo cả low và high vượt quá 1.1 tỷ để chứng kiến kết quả (low+high)/2 bất ngờ lật sang số ÂM!") +
          "</div>" +
        "</div>" +
        '<div class="lab-card">' +
          '<div class="lab-card__title">Thí nghiệm 3: Quy mô dữ liệu n — Đối chiếu O(n) vs O(log n) & Bài toán đánh đổi</div>' +
          '<div class="lab-controls">' +
            nPresets.map(function (nv) {
              var lbl = nv === 1000000000 ? "1 tỷ (10^9)" : (nv === 1000000 ? "1 triệu (10^6)" : formatInt(nv));
              return '<button type="button" class="lab-btn lab-btn--sm' + (edgeState.scaleN === nv ? " is-active" : " lab-btn--ghost") + '" data-sc-n="' + nv + '">n = ' + lbl + "</button>";
            }).join("") +
          "</div>" +
          '<div class="lab-readout-grid">' +
            '<div class="lab-readout"><span class="lab-readout__label">Quy mô dữ liệu (n)</span><strong class="lab-readout__val">' + formatInt(n) + "</strong></div>" +
            '<div class="lab-readout"><span class="lab-readout__label">Tìm tuần tự O(n)</span><strong class="lab-readout__val">' + formatInt(n) + " bước</strong></div>" +
            '<div class="lab-readout"><span class="lab-readout__label">Tìm nhị phân O(log n)</span><strong class="lab-readout__val" style="color:var(--c-success)">' + logSteps + " bước</strong></div>" +
            '<div class="lab-readout"><span class="lab-readout__label">Tăng tốc tối đa</span><strong class="lab-readout__val">' + formatInt(speedup) + "x</strong></div>" +
          "</div>" +
          '<div class="lab-kv-bars">' +
            '<div class="lab-kv-bar"><span class="lab-kv-bar__name">O(n) tuần tự</span><div class="lab-bar-track"><div class="lab-bar-fill is-weak" style="width:100%"></div></div><span class="lab-kv-bar__val">' + formatInt(n) + "</span></div>" +
            '<div class="lab-kv-bar"><span class="lab-kv-bar__name">O(log n) nhị phân</span><div class="lab-bar-track"><div class="lab-bar-fill is-strong" style="width:' + Math.max(1.5, (logSteps / n) * 100) + '%"></div></div><span class="lab-kv-bar__val">' + logSteps + "</span></div>" +
          "</div>" +
          '<div class="lab-slider-row"><label for="lab-ec-q">Số lần truy vấn (q) trên mảng CHƯA sắp xếp</label><input id="lab-ec-q" type="range" min="1" max="40" step="1" value="' + q + '"><span class="lab-code">q = ' + q + "</span></div>" +
          '<div class="lab-feedback ' + (bsWorthIt ? "is-ok" : "is-warn") + '" aria-live="polite">' +
            "Nếu dữ liệu ban đầu CHƯA sắp xếp và chỉ tìm q = " + q + " lần: Tìm tuần tự tốn " + formatInt(linearQ) + " bước, còn Sắp xếp O(n log n) + " + q + " lần Nhị phân tốn ~" + formatInt(sortPlusBsQ) + " bước -> " +
            (bsWorthIt ? "ĐÁNG ĐỂ SẮP XẾP RỒI TÌM NHỊ PHÂN!" : "TÌM TUẦN TỰ RẺ HƠN vì số lần tìm q quá ít so với chi phí sắp xếp lại toàn mảng!") +
          "</div>" +
        "</div>" +
        '<div id="lab-ec-bp"></div>';

      panel.querySelector("#lab-ec-bp").appendChild(createBreakpointBox({
        unlocked: allEdgeExplored,
        title: "Soi chiếu sau Buồng kiểm thử biên",
        familiar: "Tìm kiếm nhị phân lúc nào cũng nhanh và an toàn hơn tìm kiếm tuần tự.",
        misread: "Có thể chạy tìm kiếm nhị phân trên mọi mảng và cứ dùng (low + high) / 2 là luôn chuẩn.",
        reality: "Mọi thuật toán đều gắn chặt với điều kiện đầu vào và giới hạn phần cứng: mảng lệch dù chỉ 1 cặp sẽ gây sai im lặng (-1), kiểu int32 tràn ở 2.147 tỷ nếu không viết low + (high - low) // 2, và nếu chỉ tìm 1 lần trên mảng chưa sắp xếp thì O(n) vẫn thắng O(n log n)!"
      }).el);

      var swBtns = panel.querySelectorAll("[data-sw-idx]");
      for (var w = 0; w < swBtns.length; w++) {
        swBtns[w].addEventListener("click", function () {
          var idx = parseInt(this.getAttribute("data-sw-idx"), 10);
          if (edgeState.selectedSwapIdx === -1) {
            edgeState.selectedSwapIdx = idx;
          } else if (edgeState.selectedSwapIdx === idx) {
            edgeState.selectedSwapIdx = -1;
          } else {
            var t = edgeState.arr[edgeState.selectedSwapIdx];
            edgeState.arr[edgeState.selectedSwapIdx] = edgeState.arr[idx];
            edgeState.arr[idx] = t;
            edgeState.selectedSwapIdx = -1;
            edgeState.swapResult = null;
          }
          renderEdgeChamberTab(panel);
        });
      }
      panel.querySelector("#lab-ec-swap37").addEventListener("click", function () {
        edgeState.arr = edgeBaseArr.slice();
        var t = edgeState.arr[3]; edgeState.arr[3] = edgeState.arr[7]; edgeState.arr[7] = t;
        edgeState.selectedSwapIdx = -1;
        edgeState.swapResult = runBasicBs(edgeState.arr, edgeState.swapTarget);
        edgeState.exploredSwap = true;
        renderEdgeChamberTab(panel);
      });
      panel.querySelector("#lab-ec-run").addEventListener("click", function () {
        edgeState.swapResult = runBasicBs(edgeState.arr, edgeState.swapTarget);
        if (!isSorted) edgeState.exploredSwap = true;
        renderEdgeChamberTab(panel);
      });
      panel.querySelector("#lab-ec-reset").addEventListener("click", function () {
        edgeState.arr = edgeBaseArr.slice();
        edgeState.selectedSwapIdx = -1;
        edgeState.swapResult = null;
        renderEdgeChamberTab(panel);
      });
      panel.querySelector("#lab-ec-low").addEventListener("input", function () {
        edgeState.intLow = parseInt(this.value, 10);
        if (edgeState.intLow > edgeState.intHigh) edgeState.intHigh = edgeState.intLow;
        renderEdgeChamberTab(panel);
      });
      panel.querySelector("#lab-ec-high").addEventListener("input", function () {
        edgeState.intHigh = parseInt(this.value, 10);
        if (edgeState.intHigh < edgeState.intLow) edgeState.intLow = edgeState.intHigh;
        renderEdgeChamberTab(panel);
      });
      var nBtns = panel.querySelectorAll("[data-sc-n]");
      for (var nb = 0; nb < nBtns.length; nb++) {
        nBtns[nb].addEventListener("click", function () {
          edgeState.scaleN = parseInt(this.getAttribute("data-sc-n"), 10);
          edgeState.exploredScale = true;
          renderEdgeChamberTab(panel);
        });
      }
      panel.querySelector("#lab-ec-q").addEventListener("input", function () {
        edgeState.queriesQ = parseInt(this.value, 10);
        edgeState.exploredScale = true;
        renderEdgeChamberTab(panel);
      });
    }

    return createLabShell(container, {
      chapterId: "ch5",
      mode: ctx.mode,
      eyebrow: copy.eyebrow,
      title: copy.title,
      subtitle: copy.subtitle,
      activeTabId: defaultTab,
      tabs: [
        { id: "binary-search", label: "Quét Sonar & Tìm Kiếm Nhị Phân" },
        { id: "parsons", label: "Ghép Khối 2D (Thứ tự & Thụt lề)" },
        { id: "edge-chamber", label: "Buồng kiểm thử biên" },
        { id: "rov-ai", label: "Phòng Lab Dữ liệu & AI" }
      ],
      onTabChange: function (tabId, panel) {
        if (tabId === "parsons") renderParsonsTab(panel);
        else if (tabId === "edge-chamber") renderEdgeChamberTab(panel);
        else if (tabId === "rov-ai") renderRovAiTab(panel, ctx, rovState);
        else renderBsTab(panel);
      }
    });
  }

  /* ============================================================
     PUBLIC API: window.THPLabs
     Intelligent routing by lessonId + chapterId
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
    var shell = mounter(el, ctx);
    if (opts.defaultTab && shell && typeof shell.activateTab === "function") {
      try { shell.activateTab(opts.defaultTab); } catch (e) {}
    }
    return {
      chapterId: chapterId,
      lessonId: ctx.lessonId,
      mode: ctx.mode,
      activateTab: shell && shell.activateTab ? shell.activateTab : function () {},
      unmount: function () {
        if (shell && typeof shell.destroy === "function") shell.destroy();
        el.innerHTML = "";
      }
    };
  }

  global.THPLabs = {
    hasLabForLesson: hasLabForLesson,
    mount: mount,
    sha256HexSync: sha256HexSync,
    // Expose scaffolding builders & pure helpers for testing/composition
    scaffolding: {
      createPredictGate: createPredictGate,
      createAdaptiveParsons2D: createAdaptiveParsons2D,
      createSocraticHintWidget: createSocraticHintWidget,
      createBreakpointBox: createBreakpointBox
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
