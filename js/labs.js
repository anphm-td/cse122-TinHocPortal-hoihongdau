/* ============================================================
   TinHocPortal — labs.js
   Hệ thống Phòng Thí Nghiệm Tương Tác Chạy 100% Client-Side (Pure Vanilla JS)
   - Lớp giàn giáo tương tác dùng chung:
     * createPredictGate: khóa mềm nút Chạy cho tới khi dự đoán (không trừ điểm)
     * createAdaptiveParsons2D: kéo/nút sắp thứ tự + thụt lề 2D + 3 khối nhiễu + hỗ trợ thích ứng
     * createSocraticHintWidget: gợi ý 3 mức tiến triển (1/3 -> 2/3 -> 3/3)
     * createBreakpointBox: đối chiếu Cách hiểu quen thuộc -> Điểm dễ hiểu nhầm -> Bản chất thật
   - Chương 1: PowerPoint Slide Lab (ch1-08; đã gỡ 3 tab thực hành chung Excel / Mail Merge / Văn phòng & AI)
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
    var lid = String(ctx.lessonId || "").toLowerCase().trim();
    if (lid === "ch1-08" || lid === "ch1-13") {
      return mountPowerPointSlideLab(container, ctx, isOcean);
    }
    if (container) container.innerHTML = "";
    return null;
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
    var lid = String(ctx.lessonId || "").toLowerCase().trim();

    var copy = isOcean ? {
      quishContext: 'Email khẩn từ "trungtam-khao-sat@marine-verify-vn.xyz" đính kèm mã QR: "Quét ngay trong 15 phút và nhập mã OTP để giữ quyền truy cập nhật ký trạm".',
      hashA: "TramKhaoSat 2026",
      hashB: "TramKhaoSat 2027"
    } : {
      quishContext: 'Email khẩn từ "phong-daotao@uni-support-vn.xyz" đính kèm mã QR: "Quét mã ngay trong 15 phút và nhập mã OTP ngân hàng để nhận hoàn học phí".',
      hashA: "TinHocPortal 2026",
      hashB: "TinHocPortal 2027"
    };

    var lessonMeta = {
      "ch4-01": {
        eyebrow: isOcean ? "Thực hành tương tác ngay • Chặng 4 · Bài 4.1" : "Thực hành tương tác ngay • Chương 4 · Bài 4.1",
        title: isOcean
          ? "Phòng Tác Chiến CIA & Khoanh Vùng Mối Đe Dọa Số"
          : "Phân Tích Sự Cố Theo Tam Giác CIA & Nhận Diện Mã Độc",
        subtitle: "Chẩn đoán trụ cột CIA bị vi phạm (Bảo mật – Toàn vẹn – Sẵn sàng) và khoanh vùng nhanh các loại mã độc phổ biến.",
        defaultTab: "cia-triage",
        tabs: [
          { id: "cia-triage", label: "Phân tích sự cố CIA" },
          { id: "malware-lab", label: "Nhận diện & Khoanh vùng Mã độc" }
        ]
      },
      "ch4-02": {
        eyebrow: isOcean ? "Thực hành tương tác ngay • Chặng 4 · Bài 4.2" : "Thực hành tương tác ngay • Chương 4 · Bài 4.2",
        title: isOcean
          ? "Trạm Bóc Trần Phishing & Kỹ Nghệ Xã Hội"
          : "Phòng Thí Nghiệm Soi Phishing & Phản Xạ Kỹ Nghệ Xã Hội",
        subtitle: "Luyện phản xạ đọc tên miền gốc thật từ phải sang trái, phát hiện Quishing và hóa giải 4 kịch bản kỹ nghệ xã hội.",
        defaultTab: "phishing",
        tabs: [
          { id: "phishing", label: "Soi URL & Email Lừa Đảo" },
          { id: "social-eng", label: "Phản xạ Kỹ nghệ Xã hội" }
        ]
      },
      "ch4-03": {
        eyebrow: isOcean ? "Thực hành tương tác ngay • Chặng 4 · Bài 4.3" : "Thực hành tương tác ngay • Chương 4 · Bài 4.3",
        title: isOcean
          ? "Xưởng Chế Tạo Passphrase & Thiết Kế Khiên MFA"
          : "Máy Đo Entropy Mật Khẩu & Thiết Kế Xác Thực Đa Yếu Tố (MFA)",
        subtitle: "So sánh tốc độ bẻ khóa giữa mật khẩu ngắn và Passphrase dài, sau đó kết hợp các yếu tố MFA để chống chiếm đoạt tài khoản.",
        defaultTab: "password-lab",
        tabs: [
          { id: "password-lab", label: "Đo Mật khẩu & Tạo Passphrase" },
          { id: "mfa-lab", label: "Thiết kế Chuỗi MFA" }
        ]
      },
      "ch4-04": {
        eyebrow: isOcean ? "Thực hành tương tác ngay • Chặng 4 · Bài 4.4" : "Thực hành tương tác ngay • Chương 4 · Bài 4.4",
        title: isOcean
          ? "Hầm Mã Hóa SHA-256, Tường Lửa & Đường Hầm VPN"
          : "Phòng Lab Hàm Băm SHA-256, Tường Lửa & Mạng Riêng Ảo (VPN)",
        subtitle: "Kiểm chứng hiệu ứng tuyết lở SHA-256, quan sát gói tin trên Wi-Fi công cộng khi bật HTTPS/VPN và cấu hình luật Tường lửa.",
        defaultTab: "sha256",
        tabs: [
          { id: "sha256", label: "Hiệu ứng Tuyết lở SHA-256" },
          { id: "vpn-firewall", label: "Mô phỏng VPN & Tường lửa" }
        ]
      },
      "ch4-05": {
        eyebrow: isOcean ? "Thực hành tương tác ngay • Chặng 4 · Bài 4.5" : "Thực hành tương tác ngay • Chương 4 · Bài 4.5",
        title: isOcean
          ? "Kiểm Định Kho Sao Lưu 3-2-1 & Quyền Riêng Tư"
          : "Kiểm Định Kế Hoạch Sao Lưu 3-2-1 & Kiểm Toán Quyền Riêng Tư",
        subtitle: "Thiết kế chiến lược sao lưu 3-2-1, mô phỏng thảm họa để kiểm tra khả năng sống sót của dữ liệu và đánh giá tình huống đạo đức số.",
        defaultTab: "backup-321",
        tabs: [
          { id: "backup-321", label: "Kiểm định Sao lưu 3-2-1" },
          { id: "privacy-ethics", label: "Quyền riêng tư & Đạo đức số" }
        ]
      },
      "ch4-06": {
        eyebrow: isOcean ? "Thực hành tương tác ngay • Chặng 4 · Bài 4.6" : "Thực hành tương tác ngay • Chương 4 · Bài 4.6",
        title: isOcean
          ? "Phòng Lab Kiểm Toán AI (ROV) & Ẩn Danh Hóa Dữ Liệu PII"
          : "Phòng Lab An Toàn Dữ Liệu AI & Ẩn Danh Hóa PII",
        subtitle: "Thực hành ẩn danh hóa dữ liệu định danh (PII) trước khi gửi cho AI công cộng và kiểm toán thiên kiến + chốt an toàn OOD.",
        defaultTab: "pii-redactor",
        tabs: [
          { id: "pii-redactor", label: "Ẩn danh hóa PII trước khi gửi AI" },
          { id: "rov-ai", label: "Phòng Lab Dữ liệu & AI" }
        ]
      }
    };

    var fallbackMeta = {
      eyebrow: isOcean ? "Thực hành tương tác ngay • Chặng 4" : "Thực hành tương tác ngay • Chương 4",
      title: isOcean
        ? "Phòng Thí Nghiệm An Toàn Số, Hàm Băm SHA-256 & Dữ Liệu AI (ROV)"
        : "Phòng Thí Nghiệm Phishing, Hàm Băm SHA-256 & Kiểm Toán AI",
      subtitle: isOcean
        ? "Phân tích tình huống giả mạo, kiểm chứng hiệu ứng tuyết lở SHA-256 và kiểm toán thiên kiến AI trên ROV AURA-05."
        : "Luyện phản xạ đọc tên miền gốc thật, kiểm chứng hiệu ứng tuyết lở SHA-256, đo Passphrase và kiểm toán an toàn AI.",
      defaultTab: lid.indexOf("rov-ai") !== -1 ? "rov-ai" : "phishing",
      tabs: [
        { id: "phishing", label: "Soi URL & Email Lừa Đảo" },
        { id: "crypto", label: "Hàm Băm SHA-256 & Mật khẩu" },
        { id: "rov-ai", label: "Phòng Lab Dữ liệu & AI" }
      ]
    };

    var activeMeta = lessonMeta[lid] || fallbackMeta;

    /* ---- BÀI 4.1: CIA TRIAD & MALWARE LAB ---- */
    var ciaCases = [
      {
        id: "leak",
        title: "Sự cố 1: Rò rỉ danh sách điểm & CCCD sinh viên",
        desc: "Một tệp Excel chứa họ tên, số điện thoại và số CCCD của 2.000 sinh viên bị chia sẻ công khai sai phân quyền trên Google Drive.",
        pillar: "C",
        action: "revoke",
        actions: [
          { id: "revoke", text: "Thu hồi ngay quyền truy cập công khai, đổi phân quyền theo nguyên tắc tối thiểu và thông báo sự cố." },
          { id: "reboot", text: "Khởi động lại máy chủ để xóa bộ nhớ đệm." },
          { id: "zip", text: "Nén tệp Excel thành file .zip nhưng vẫn để link công khai." }
        ],
        explain: "Dữ liệu nhạy cảm bị người không có thẩm quyền xem được là vi phạm tính Bảo mật (Confidentiality - C). Cần thu hồi quyền truy cập ngay lập tức."
      },
      {
        id: "tamper",
        title: "Sự cố 2: Sửa đổi số tiền trong giao dịch chuyển khoản",
        desc: "Kẻ tấn công xen giữa (MITM) trên Wi-Fi công cộng không mã hóa đã thay đổi số tiền chuyển khoản từ 500.000đ thành 5.000.000đ trên đường truyền.",
        pillar: "I",
        action: "verify",
        actions: [
          { id: "verify", text: "Sử dụng kênh mã hóa đầu cuối (HTTPS/TLS), kiểm tra chữ ký số / mã băm và xác thực giao dịch qua ứng dụng ngân hàng." },
          { id: "backup", text: "Chỉ cần tăng tốc độ đường truyền mạng Wi-Fi." },
          { id: "ignore", text: "Xóa lịch sử trình duyệt là giao dịch sẽ tự quay về 500.000đ." }
        ],
        explain: "Dữ liệu bị chỉnh sửa trái phép trên đường truyền là vi phạm tính Toàn vẹn (Integrity - I)."
      },
      {
        id: "ddos",
        title: "Sự cố 3: Cổng đăng ký tín chỉ bị đánh sập giờ cao điểm",
        desc: "Hàng trăm nghìn yêu cầu ảo từ mạng botnet (DDoS) dồn dập đổ vào máy chủ khiến sinh viên không thể truy cập cổng đăng ký học phần trong 3 giờ.",
        pillar: "A",
        action: "mitigate",
        actions: [
          { id: "mitigate", text: "Kích hoạt lọc lưu lượng DDoS (WAF/CDN), giới hạn tốc độ truy cập (Rate Limiting) và mở rộng băng thông dự phòng." },
          { id: "encrypt", text: "Đổi mật khẩu tất cả tài khoản sinh viên." },
          { id: "rename", text: "Đổi tên miền trang web sang một địa chỉ bí mật." }
        ],
        explain: "Hệ thống bị tê liệt khiến người dùng hợp lệ không thể truy cập đúng lúc là vi phạm tính Sẵn sàng (Availability - A)."
      },
      {
        id: "ransom",
        title: "Sự cố 4: Ransomware khóa toàn bộ dữ liệu phòng thí nghiệm",
        desc: "Nhân viên mở tệp đính kèm giả mạo hóa đơn, mã độc lập tức mã hóa toàn bộ tài liệu trong máy và ổ đĩa dùng chung, đòi tiền chuộc Bitcoin.",
        pillar: "A",
        action: "isolate",
        actions: [
          { id: "isolate", text: "Ngắt kết nối mạng ngay lập tức để chặn lây lan, không trả tiền chuộc, và khôi phục từ bản sao lưu ngoại tuyến sạch." },
          { id: "pay", text: "Chuyển ngay tiền chuộc cho kẻ tấn công để nhận khóa giải mã." },
          { id: "copy", text: "Cắm thêm USB vào máy nhiễm mã độc để sao chép các file còn lại." }
        ],
        explain: "Ransomware tước quyền truy cập dữ liệu của chủ sở hữu (vi phạm nghiêm trọng tính Sẵn sàng - A). Cách ly mạng ngay và khôi phục từ backup sạch là quy trình chuẩn."
      }
    ];
    var ciaState = { idx: 0, pillar: "", action: "", checked: false, solved: {} };

    function renderCiaTriageTab(panel) {
      var c = ciaCases[ciaState.idx];
      var solvedCount = Object.keys(ciaState.solved).length;
      var navBtns = ciaCases.map(function (item, idx) {
        return '<button type="button" class="lab-btn lab-btn--sm' + (idx === ciaState.idx ? " is-active" : "") + '" data-cia-idx="' + idx + '">Sự cố ' + (idx + 1) + (ciaState.solved[item.id] ? " (Đạt)" : "") + "</button>";
      }).join("");
      var actHtml = c.actions.map(function (a) {
        return '<button type="button" class="lab-choice' + (ciaState.action === a.id ? " is-selected" : "") + '" data-cia-act="' + a.id + '">' + escHtml(a.text) + "</button>";
      }).join("");

      var fbClass = "is-info";
      var fbText = "Bước 1: Xác định trụ cột CIA bị vi phạm chính. Bước 2: Chọn biện pháp ứng phó phù hợp. Bước 3: Bấm Kiểm tra.";
      if (ciaState.checked) {
        if (!ciaState.pillar || !ciaState.action) {
          fbClass = "is-warn";
          fbText = "Hãy chọn đủ cả trụ cột CIA và biện pháp ứng phó trước khi kiểm tra.";
        } else if (ciaState.pillar === c.pillar && ciaState.action === c.action) {
          ciaState.solved[c.id] = true;
          fbClass = "is-ok";
          fbText = "Chính xác! " + c.explain;
          notifyComplete(ctx, "ch4-01-cia-" + c.id, "cia-triage");
        } else if (ciaState.pillar !== c.pillar) {
          fbClass = "is-error";
          fbText = "Trụ cột CIA chưa chính xác. Gợi ý: C (Bảo mật = lộ lọt), I (Toàn vẹn = bị sửa sai lệch), A (Sẵn sàng = không truy cập được).";
        } else {
          fbClass = "is-warn";
          fbText = "Bạn đã xác định đúng trụ cột CIA, nhưng biện pháp xử lý chưa an toàn/hiệu quả nhất. Hãy chọn lại!";
        }
      }

      panel.innerHTML =
        '<div class="lab-controls">' + navBtns + "</div>" +
        '<div class="lab-case-card">' +
          '<div class="lab-label">' + escHtml(c.title) + " (" + solvedCount + "/" + ciaCases.length + " hoàn thành)</div>" +
          "<p>" + escHtml(c.desc) + "</p>" +
        "</div>" +
        '<div class="lab-section">' +
          '<div class="lab-label">1. Trụ cột CIA nào bị vi phạm trực tiếp nhất?</div>' +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn' + (ciaState.pillar === "C" ? " is-active" : " lab-btn--ghost") + '" data-cia-p="C">C — Bảo mật (Confidentiality)</button>' +
            '<button type="button" class="lab-btn' + (ciaState.pillar === "I" ? " is-active" : " lab-btn--ghost") + '" data-cia-p="I">I — Toàn vẹn (Integrity)</button>' +
            '<button type="button" class="lab-btn' + (ciaState.pillar === "A" ? " is-active" : " lab-btn--ghost") + '" data-cia-p="A">A — Sẵn sàng (Availability)</button>' +
          "</div>" +
          '<div class="lab-label">2. Chọn biện pháp ứng phó đúng chuẩn:</div>' +
          '<div class="lab-choice-list">' + actHtml + "</div>" +
          '<div class="lab-actions">' +
            '<button type="button" class="lab-btn lab-btn--primary" id="lab-cia-check">Kiểm tra</button>' +
            '<button type="button" class="lab-btn lab-btn--secondary" id="lab-cia-next">Sự cố tiếp theo</button>' +
          "</div>" +
        "</div>" +
        '<div class="lab-feedback ' + fbClass + '" aria-live="polite">' + escHtml(fbText) + "</div>";

      panel.querySelectorAll("[data-cia-idx]").forEach(function (b) {
        b.addEventListener("click", function () {
          ciaState.idx = parseInt(this.getAttribute("data-cia-idx"), 10);
          ciaState.pillar = ""; ciaState.action = ""; ciaState.checked = false;
          renderCiaTriageTab(panel);
        });
      });
      panel.querySelectorAll("[data-cia-p]").forEach(function (b) {
        b.addEventListener("click", function () {
          ciaState.pillar = this.getAttribute("data-cia-p"); ciaState.checked = false;
          renderCiaTriageTab(panel);
        });
      });
      panel.querySelectorAll("[data-cia-act]").forEach(function (b) {
        b.addEventListener("click", function () {
          ciaState.action = this.getAttribute("data-cia-act"); ciaState.checked = false;
          renderCiaTriageTab(panel);
        });
      });
      panel.querySelector("#lab-cia-check").addEventListener("click", function () {
        ciaState.checked = true; renderCiaTriageTab(panel);
      });
      panel.querySelector("#lab-cia-next").addEventListener("click", function () {
        ciaState.idx = (ciaState.idx + 1) % ciaCases.length;
        ciaState.pillar = ""; ciaState.action = ""; ciaState.checked = false;
        renderCiaTriageTab(panel);
      });
    }

    var malwareCases = [
      {
        id: "trojan",
        title: "Mẫu 1: Phần mềm 'Crack Office 2026 Miễn Phí'",
        symptom: "Người dùng tải bộ cài bẻ khóa từ trang web lạ. Sau khi cài, máy vẫn chạy bình thường nhưng âm thầm mở cổng hậu (backdoor) gửi dữ liệu ra ngoài.",
        type: "trojan",
        explain: "Trojan (Ngựa thành Troy) ngụy trang dưới vỏ bọc phần mềm hữu ích/miễn phí để lừa người dùng tự tay cài đặt, không tự nhân bản như Worm."
      },
      {
        id: "worm",
        title: "Mẫu 2: Lây lan hàng loạt trong mạng LAN phòng máy",
        symptom: "Không cần ai bấm vào tệp đính kèm, mã độc tự động khai thác lỗ hổng dịch vụ mạng SMB chưa vá để lây sang 40 máy tính cùng mạng LAN trong 5 phút.",
        type: "worm",
        explain: "Worm (Sâu máy tính) có khả năng tự nhân bản và tự phát tán qua mạng nhờ lỗ hổng hệ điều hành mà không cần thao tác của người dùng."
      },
      {
        id: "spyware",
        title: "Mẫu 3: Tiện ích mở rộng trình duyệt ghi lại phím gõ",
        symptom: "Sau khi cài tiện ích 'Tải video siêu tốc', mọi mật khẩu và số thẻ nhập trên trình duyệt đều bị ghi nhận (Keylogger) và gửi về máy chủ lạ.",
        type: "spyware",
        explain: "Spyware / Keylogger âm thầm theo dõi hành vi, ghi lại phím bấm và đánh cắp thông tin đăng nhập mà nạn nhân không hay biết."
      },
      {
        id: "ransomware",
        title: "Mẫu 4: Đổi đuôi toàn bộ tệp sang .locked",
        symptom: "Màn hình hiện thông báo đếm ngược 48 giờ, toàn bộ ảnh và bài tiểu luận bị đổi đuôi .locked không mở được nếu không trả tiền chuộc.",
        type: "ransomware",
        explain: "Ransomware (Mã độc tống tiền) mã hóa dữ liệu nạn nhân và đòi tiền chuộc để lấy khóa giải mã."
      }
    ];
    var mwState = { idx: 0, guess: "", checked: false, solved: {} };

    function renderMalwareLabTab(panel) {
      var c = malwareCases[mwState.idx];
      var solvedCount = Object.keys(mwState.solved).length;
      var navBtns = malwareCases.map(function (item, idx) {
        return '<button type="button" class="lab-btn lab-btn--sm' + (idx === mwState.idx ? " is-active" : "") + '" data-mw-idx="' + idx + '">Mẫu ' + (idx + 1) + (mwState.solved[item.id] ? " (Đạt)" : "") + "</button>";
      }).join("");

      var fbClass = "is-info";
      var fbText = "Đọc kỹ hành vi lây nhiễm và chọn đúng họ mã độc tương ứng.";
      if (mwState.checked) {
        if (!mwState.guess) {
          fbClass = "is-warn"; fbText = "Hãy chọn một loại mã độc trước khi kiểm tra.";
        } else if (mwState.guess === c.type) {
          mwState.solved[c.id] = true;
          fbClass = "is-ok"; fbText = "Chính xác! " + c.explain;
          notifyComplete(ctx, "ch4-01-mw-" + c.id, "malware-lab");
        } else {
          fbClass = "is-error"; fbText = "Chưa đúng! Hãy chú ý cách mã độc xâm nhập (ngụy trang, tự lây qua mạng, nghe lén hay mã hóa tống tiền).";
        }
      }

      panel.innerHTML =
        '<div class="lab-controls">' + navBtns + "</div>" +
        '<div class="lab-case-card">' +
          '<div class="lab-label">' + escHtml(c.title) + " (" + solvedCount + "/" + malwareCases.length + " hoàn thành)</div>" +
          "<p>" + escHtml(c.symptom) + "</p>" +
        "</div>" +
        '<div class="lab-section">' +
          '<div class="lab-label">Phân loại họ mã độc:</div>' +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn' + (mwState.guess === "trojan" ? " is-active" : " lab-btn--ghost") + '" data-mw-g="trojan">Trojan (Ngựa thành Troy)</button>' +
            '<button type="button" class="lab-btn' + (mwState.guess === "worm" ? " is-active" : " lab-btn--ghost") + '" data-mw-g="worm">Worm (Sâu máy tính)</button>' +
            '<button type="button" class="lab-btn' + (mwState.guess === "spyware" ? " is-active" : " lab-btn--ghost") + '" data-mw-g="spyware">Spyware / Keylogger</button>' +
            '<button type="button" class="lab-btn' + (mwState.guess === "ransomware" ? " is-active" : " lab-btn--ghost") + '" data-mw-g="ransomware">Ransomware (Tống tiền)</button>' +
          "</div>" +
          '<div class="lab-actions">' +
            '<button type="button" class="lab-btn lab-btn--primary" id="lab-mw-check">Kiểm tra</button>' +
            '<button type="button" class="lab-btn lab-btn--secondary" id="lab-mw-next">Mẫu tiếp theo</button>' +
          "</div>" +
        "</div>" +
        '<div class="lab-feedback ' + fbClass + '" aria-live="polite">' + escHtml(fbText) + "</div>";

      panel.querySelectorAll("[data-mw-idx]").forEach(function (b) {
        b.addEventListener("click", function () {
          mwState.idx = parseInt(this.getAttribute("data-mw-idx"), 10);
          mwState.guess = ""; mwState.checked = false;
          renderMalwareLabTab(panel);
        });
      });
      panel.querySelectorAll("[data-mw-g]").forEach(function (b) {
        b.addEventListener("click", function () {
          mwState.guess = this.getAttribute("data-mw-g"); mwState.checked = false;
          renderMalwareLabTab(panel);
        });
      });
      panel.querySelector("#lab-mw-check").addEventListener("click", function () {
        mwState.checked = true; renderMalwareLabTab(panel);
      });
      panel.querySelector("#lab-mw-next").addEventListener("click", function () {
        mwState.idx = (mwState.idx + 1) % malwareCases.length;
        mwState.guess = ""; mwState.checked = false;
        renderMalwareLabTab(panel);
      });
    }

    /* ---- BÀI 4.2: PHISHING & SOCIAL ENGINEERING ---- */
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

    var seCases = [
      {
        id: "pretext",
        title: "Kịch bản 1: Cuộc gọi giả danh bộ phận IT",
        desc: "Một người tự xưng kỹ thuật viên IT gọi điện báo tài khoản email của bạn đang bị tấn công, yêu cầu đọc ngay mã OTP 6 số vừa gửi về điện thoại để 'khóa kẻ gian'.",
        tech: "pretexting",
        correctAction: "a",
        actions: [
          { id: "a", text: "Từ chối cung cấp OTP, cúp máy và gọi lại số hotline chính thức của phòng IT để xác minh." },
          { id: "b", text: "Đọc ngay mã OTP vì người gọi biết rõ họ tên và lớp của mình." }
        ],
        explain: "Đây là Pretexting (dựng kịch bản giả danh). Bộ phận IT thật không bao giờ yêu cầu mật khẩu hay mã OTP của người dùng."
      },
      {
        id: "baiting",
        title: "Kịch bản 2: Chiếc USB rơi ở hành lang",
        desc: "Bạn nhặt được một chiếc USB có dán nhãn 'Đề thi cuối kỳ & Đáp án 2026' ngay trước cửa phòng thực hành.",
        tech: "baiting",
        correctAction: "a",
        actions: [
          { id: "a", text: "Tuyệt đối không cắm vào máy tính cá nhân hay máy trường; bàn giao cho bộ phận quản lý/IT." },
          { id: "b", text: "Cắm vào máy tính để xem bên trong là gì rồi mới trả lại." }
        ],
        explain: "Đây là Baiting (đặt mồi nhử đánh vào sự tò mò). USB lạ có thể chứa mã độc tự thực thi (BadUSB) ngay khi vừa cắm."
      },
      {
        id: "tailgating",
        title: "Kịch bản 3: Nhờ giữ cửa phòng máy chủ",
        desc: "Khi bạn quẹt thẻ vào khu vực hạn chế, một người lạ mặc áo khoác giao hàng ôm thùng giấy nặng chạy theo nhờ bạn giữ cửa giúp vì 'quên thẻ ở xe'.",
        tech: "tailgating",
        correctAction: "a",
        actions: [
          { id: "a", text: "Lịch sự từ chối và hướng dẫn họ liên hệ lễ tân/bảo vệ để xác minh và cấp thẻ khách." },
          { id: "b", text: "Giữ cửa cho họ vào vì thấy họ đang mang vác nặng." }
        ],
        explain: "Đây là Tailgating (bám đuôi vật lý) — lợi dụng phép lịch sự để vượt qua lớp kiểm soát ra vào."
      },
      {
        id: "vishing",
        title: "Kịch bản 4: Cuộc gọi video giả giọng người thân (Deepfake/Vishing)",
        desc: "Tài khoản mạng xã hội của người thân gọi video chớp nhoáng 3 giây bị mờ, rồi nhắn tin gấp nhờ chuyển 5 triệu đồng vào một số tài khoản lạ.",
        tech: "vishing",
        correctAction: "a",
        actions: [
          { id: "a", text: "Gọi điện thoại trực tiếp (số di động thông thường) hoặc đặt câu hỏi riêng tư chỉ hai người biết để xác minh." },
          { id: "b", text: "Chuyển khoản ngay vì vừa thấy mặt trên video call." }
        ],
        explain: "Kẻ gian dùng Vishing/Deepfake kết hợp tạo áp lực khẩn cấp. Luôn xác minh qua kênh liên lạc độc lập trước khi chuyển tiền."
      }
    ];
    var seState = { idx: 0, tech: "", act: "", checked: false, solved: {} };

    function renderSocialEngTab(panel) {
      var c = seCases[seState.idx];
      var solvedCount = Object.keys(seState.solved).length;
      var navBtns = seCases.map(function (item, idx) {
        return '<button type="button" class="lab-btn lab-btn--sm' + (idx === seState.idx ? " is-active" : "") + '" data-se-idx="' + idx + '">Kịch bản ' + (idx + 1) + (seState.solved[item.id] ? " (Đạt)" : "") + "</button>";
      }).join("");
      var actHtml = c.actions.map(function (a) {
        return '<button type="button" class="lab-choice' + (seState.act === a.id ? " is-selected" : "") + '" data-se-act="' + a.id + '">' + escHtml(a.text) + "</button>";
      }).join("");

      var fbClass = "is-info";
      var fbText = "Chọn đúng kỹ thuật xã hội đang được sử dụng và cách phản xạ an toàn.";
      if (seState.checked) {
        if (!seState.tech || !seState.act) {
          fbClass = "is-warn"; fbText = "Hãy chọn đủ cả kỹ thuật tấn công và cách xử lý.";
        } else if (seState.tech === c.tech && seState.act === c.correctAction) {
          seState.solved[c.id] = true;
          fbClass = "is-ok"; fbText = "Chính xác! " + c.explain;
          notifyComplete(ctx, "ch4-02-se-" + c.id, "social-eng");
        } else {
          fbClass = "is-error"; fbText = "Chưa chính xác! Hãy xem lại đặc trưng của Pretexting (giả danh), Baiting (mồi nhử), Tailgating (bám đuôi), Vishing (gọi điện lừa đảo).";
        }
      }

      panel.innerHTML =
        '<div class="lab-controls">' + navBtns + "</div>" +
        '<div class="lab-case-card">' +
          '<div class="lab-label">' + escHtml(c.title) + " (" + solvedCount + "/" + seCases.length + " hoàn thành)</div>" +
          "<p>" + escHtml(c.desc) + "</p>" +
        "</div>" +
        '<div class="lab-section">' +
          '<div class="lab-label">1. Đây là kỹ thuật tấn công nào?</div>' +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn' + (seState.tech === "pretexting" ? " is-active" : " lab-btn--ghost") + '" data-se-t="pretexting">Pretexting</button>' +
            '<button type="button" class="lab-btn' + (seState.tech === "baiting" ? " is-active" : " lab-btn--ghost") + '" data-se-t="baiting">Baiting</button>' +
            '<button type="button" class="lab-btn' + (seState.tech === "tailgating" ? " is-active" : " lab-btn--ghost") + '" data-se-t="tailgating">Tailgating</button>' +
            '<button type="button" class="lab-btn' + (seState.tech === "vishing" ? " is-active" : " lab-btn--ghost") + '" data-se-t="vishing">Vishing / Deepfake</button>' +
          "</div>" +
          '<div class="lab-label">2. Cách xử lý an toàn:</div>' +
          '<div class="lab-choice-list">' + actHtml + "</div>" +
          '<div class="lab-actions">' +
            '<button type="button" class="lab-btn lab-btn--primary" id="lab-se-check">Kiểm tra</button>' +
            '<button type="button" class="lab-btn lab-btn--secondary" id="lab-se-next">Kịch bản tiếp theo</button>' +
          "</div>" +
        "</div>" +
        '<div class="lab-feedback ' + fbClass + '" aria-live="polite">' + escHtml(fbText) + "</div>";

      panel.querySelectorAll("[data-se-idx]").forEach(function (b) {
        b.addEventListener("click", function () {
          seState.idx = parseInt(this.getAttribute("data-se-idx"), 10);
          seState.tech = ""; seState.act = ""; seState.checked = false;
          renderSocialEngTab(panel);
        });
      });
      panel.querySelectorAll("[data-se-t]").forEach(function (b) {
        b.addEventListener("click", function () {
          seState.tech = this.getAttribute("data-se-t"); seState.checked = false;
          renderSocialEngTab(panel);
        });
      });
      panel.querySelectorAll("[data-se-act]").forEach(function (b) {
        b.addEventListener("click", function () {
          seState.act = this.getAttribute("data-se-act"); seState.checked = false;
          renderSocialEngTab(panel);
        });
      });
      panel.querySelector("#lab-se-check").addEventListener("click", function () {
        seState.checked = true; renderSocialEngTab(panel);
      });
      panel.querySelector("#lab-se-next").addEventListener("click", function () {
        seState.idx = (seState.idx + 1) % seCases.length;
        seState.tech = ""; seState.act = ""; seState.checked = false;
        renderSocialEngTab(panel);
      });
    }

    /* ---- BÀI 4.3: PASSWORD ENTROPY & MFA BUILDER ---- */
    function evaluatePassword(pw) {
      var len = pw.length;
      if (!len) return { score: 0, pct: 0, level: "Chưa nhập", cls: "is-weak", bits: 0, crack: "0 giây", advice: "Hãy thử nhập một mật khẩu hoặc tạo Passphrase bên dưới để so sánh." };
      var pool = 0;
      if (/[a-z]/.test(pw)) pool += 26;
      if (/[A-Z]/.test(pw)) pool += 26;
      if (/[0-9]/.test(pw)) pool += 10;
      if (/[^a-zA-Z0-9]/.test(pw)) pool += 32;
      if (pool === 0) pool = 26;
      var bits = len * (Math.log(pool) / Math.LN2);
      if (/^(123456|password|qwerty|111111|admin|p@ssw0rd!?|abc123)$/i.test(pw)) bits = Math.min(bits, 18);
      var pct = Math.min(100, Math.round((bits / 96) * 100));
      var crack = bits < 28 ? "Dưới 1 giây" : (bits < 44 ? "Vài phút – vài giờ" : (bits < 60 ? "Vài tháng – vài năm" : (bits < 76 ? "Hàng trăm năm" : "Hàng triệu năm+")));
      if (bits < 32) return { score: 1, pct: Math.max(12, pct), level: "Rất yếu", cls: "is-weak", bits: bits, crack: crack, advice: "Có thể bị dò ra trong tích tắc. Tránh mật khẩu phổ biến hoặc quá ngắn." };
      if (bits < 50) return { score: 2, pct: pct, level: "Trung bình thấp", cls: "is-weak", bits: bits, crack: crack, advice: "Tên + năm sinh hoặc dưới 12 ký tự vẫn dễ bị tấn công từ điển. Hãy tăng độ dài!" };
      if (bits < 72) return { score: 3, pct: pct, level: "Khá", cls: "is-mid", bits: bits, crack: crack, advice: "Tạm ổn, nhưng ghép 3-4 từ ngẫu nhiên (Passphrase >= 16 ký tự) sẽ mạnh hơn rất nhiều." };
      return { score: 4, pct: pct, level: "Rất mạnh (Passphrase chuẩn)", cls: "is-strong", bits: bits, crack: crack, advice: "Tuyệt vời! Độ dài lớn giúp tăng không gian tìm kiếm theo hàm mũ — vừa khó bẻ khóa vừa dễ nhớ." };
    }

    var pwWordBank = ["SanHo", "HaiAu", "DenBien", "CaVoi", "SongXanh", "TauNgam", "TraSua", "MeoMuop", "SaoBang", "MayTrang", "CamNang", "LaBan"];
    function generatePassphrase() {
      var picked = [];
      while (picked.length < 3) {
        var w = pwWordBank[Math.floor(Math.random() * pwWordBank.length)];
        if (picked.indexOf(w) === -1) picked.push(w);
      }
      var num = 10 + Math.floor(Math.random() * 89);
      return picked.join("-") + "-" + num + "!";
    }

    function renderPasswordLabTab(panel) {
      panel.innerHTML =
        '<div class="lab-section">' +
          '<div class="lab-label">Thử nghiệm độ mạnh Mật khẩu vs Passphrase (mô phỏng cục bộ, không nhập mật khẩu thật)</div>' +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-pw="123456">123456</button>' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-pw="P@ssw0rd!">P@ssw0rd!</button>' +
            '<button type="button" class="lab-btn lab-btn--ghost lab-btn--sm" data-pw="NguyenAn2006">NguyenAn2006</button>' +
            '<button type="button" class="lab-btn lab-btn--primary lab-btn--sm" id="lab-pw-gen">Tạo Passphrase ngẫu nhiên</button>' +
          "</div>" +
          '<input id="lab-pw-input" type="text" class="lab-input" value="' + escHtml(cryptoState.password) + '" autocomplete="off" spellcheck="false">' +
          '<div class="lab-bar-track"><div class="lab-bar-fill" id="lab-pw-bar"></div></div>' +
          '<div class="lab-feedback is-info" id="lab-pw-fb" aria-live="polite"></div>' +
        "</div>";

      var pwIn = panel.querySelector("#lab-pw-input");
      var pwBar = panel.querySelector("#lab-pw-bar");
      var pwFb = panel.querySelector("#lab-pw-fb");

      function updatePw() {
        var res = evaluatePassword(cryptoState.password);
        pwBar.style.width = res.pct + "%";
        pwBar.className = "lab-bar-fill " + res.cls;
        pwFb.className = "lab-feedback " + (res.score >= 4 ? "is-ok" : (res.score >= 3 ? "is-info" : "is-warn"));
        pwFb.textContent = "Đánh giá: " + res.level + " (~" + Math.round(res.bits) + " bit entropy, dài " + cryptoState.password.length + " ký tự · Ước tính bẻ khóa: " + res.crack + "). " + res.advice;
        if (res.score >= 4) notifyComplete(ctx, "ch4-03-passphrase", "password-lab");
      }

      pwIn.addEventListener("input", function () { cryptoState.password = this.value; updatePw(); });
      panel.querySelectorAll("[data-pw]").forEach(function (b) {
        b.addEventListener("click", function () {
          cryptoState.password = this.getAttribute("data-pw");
          pwIn.value = cryptoState.password;
          updatePw();
        });
      });
      panel.querySelector("#lab-pw-gen").addEventListener("click", function () {
        cryptoState.password = generatePassphrase();
        pwIn.value = cryptoState.password;
        updatePw();
      });
      updatePw();
    }

    var mfaState = { f1: "password", f2: "none", attack: "phish" };
    function renderMfaLabTab(panel) {
      var factors1 = [
        { id: "password", label: "Mật khẩu (Biết)", cat: "know" },
        { id: "pin", label: "Mã PIN 4 số (Biết)", cat: "know" }
      ];
      var factors2 = [
        { id: "none", label: "Không dùng lớp 2", cat: "none" },
        { id: "secq", label: "Câu hỏi bí mật (Biết)", cat: "know" },
        { id: "sms", label: "SMS OTP (Có)", cat: "have" },
        { id: "totp", label: "Ứng dụng Authenticator (Có)", cat: "have" },
        { id: "fido2", label: "Khóa cứng FIDO2 / Passkey (Có + Là)", cat: "fido" }
      ];
      var attacks = [
        { id: "phish", label: "Tấn công Phishing lấy mật khẩu" },
        { id: "simswap", label: "Chiếm quyền SIM (SIM Swapping)" },
        { id: "replay", label: "Trang giả mạo đánh cắp cả Mật khẩu + OTP" }
      ];

      var fbClass = "is-warn";
      var fbText = "";
      if (mfaState.f2 === "none") {
        fbClass = "is-error";
        fbText = "RỦI RO CAO (Chỉ 1 yếu tố): Kẻ tấn công chỉ cần lấy được mật khẩu/PIN là chiếm trọn tài khoản!";
      } else if (mfaState.f2 === "secq") {
        fbClass = "is-warn";
        fbText = "KHÔNG PHẢI MFA THỰC THỤ: Cả mật khẩu và câu hỏi bí mật đều thuộc cùng nhóm 'Thứ bạn biết' (Knowledge). Cần kết hợp ít nhất 2 nhóm khác nhau!";
      } else if (mfaState.f2 === "sms") {
        if (mfaState.attack === "simswap" || mfaState.attack === "replay") {
          fbClass = "is-warn";
          fbText = "BỊ VƯỢT QUA: SMS OTP chặn được kẻ chỉ có mật khẩu, nhưng vẫn dễ tổn thương trước SIM Swapping hoặc trang Phishing chuyển tiếp mã OTP theo thời gian thực.";
        } else {
          fbClass = "is-ok";
          fbText = "CHẶN THÀNH CÔNG (Mức cơ bản): Đã kết hợp 2 yếu tố khác nhóm (Biết + Có). Tuy nhiên nên nâng cấp lên Authenticator App hoặc Passkey/FIDO2.";
        }
      } else if (mfaState.f2 === "totp") {
        if (mfaState.attack === "replay") {
          fbClass = "is-warn";
          fbText = "CẢNH BÁO PHISHING REALTIME: Authenticator App miễn nhiễm với SIM Swapping, nhưng nếu người dùng nhập mã 6 số vào trang giả mạo, kẻ gian vẫn có thể dùng ngay.";
        } else {
          fbClass = "is-ok";
          fbText = "AN TOÀN CAO: Kết hợp Biết + Có (TOTP ngoại tuyến trên máy), chặn đứng cả lộ mật khẩu lẫn SIM Swapping!";
          notifyComplete(ctx, "ch4-03-mfa-totp", "mfa-lab");
        }
      } else if (mfaState.f2 === "fido2") {
        fbClass = "is-ok";
        fbText = "MỨC BẢO VỆ TỐI ĐA (Phishing-Resistant MFA): Passkey / Khóa cứng FIDO2 xác thực mật mã gắn chặt với tên miền gốc thật — chặn đứng cả Phishing, SIM Swapping lẫn trang giả mạo!";
        notifyComplete(ctx, "ch4-03-mfa-fido2", "mfa-lab");
      }

      panel.innerHTML =
        '<div class="lab-section">' +
          '<div class="lab-label">1. Chọn yếu tố thứ nhất:</div>' +
          '<div class="lab-controls">' +
            factors1.map(function (f) {
              return '<button type="button" class="lab-btn' + (mfaState.f1 === f.id ? " is-active" : " lab-btn--ghost") + '" data-mfa-f1="' + f.id + '">' + escHtml(f.label) + "</button>";
            }).join("") +
          "</div>" +
          '<div class="lab-label">2. Chọn yếu tố thứ hai:</div>' +
          '<div class="lab-controls">' +
            factors2.map(function (f) {
              return '<button type="button" class="lab-btn' + (mfaState.f2 === f.id ? " is-active" : " lab-btn--ghost") + '" data-mfa-f2="' + f.id + '">' + escHtml(f.label) + "</button>";
            }).join("") +
          "</div>" +
          '<div class="lab-label">3. Thử nghiệm dưới kịch bản tấn công:</div>' +
          '<div class="lab-controls">' +
            attacks.map(function (a) {
              return '<button type="button" class="lab-btn lab-btn--sm' + (mfaState.attack === a.id ? " is-active" : " lab-btn--ghost") + '" data-mfa-atk="' + a.id + '">' + escHtml(a.label) + "</button>";
            }).join("") +
          "</div>" +
        "</div>" +
        '<div class="lab-feedback ' + fbClass + '" aria-live="polite">' + escHtml(fbText) + "</div>";

      panel.querySelectorAll("[data-mfa-f1]").forEach(function (b) {
        b.addEventListener("click", function () { mfaState.f1 = this.getAttribute("data-mfa-f1"); renderMfaLabTab(panel); });
      });
      panel.querySelectorAll("[data-mfa-f2]").forEach(function (b) {
        b.addEventListener("click", function () { mfaState.f2 = this.getAttribute("data-mfa-f2"); renderMfaLabTab(panel); });
      });
      panel.querySelectorAll("[data-mfa-atk]").forEach(function (b) {
        b.addEventListener("click", function () { mfaState.attack = this.getAttribute("data-mfa-atk"); renderMfaLabTab(panel); });
      });
    }

    /* ---- BÀI 4.4: SHA-256 & VPN / FIREWALL ---- */
    function renderDigestWithDiff(hexA, hexB) {
      var out = "";
      for (var i = 0; i < hexB.length; i++) {
        var ch = hexB.charAt(i);
        out += hexA.charAt(i) !== ch ? '<span class="lab-hash-diff">' + ch + "</span>" : ch;
      }
      return out;
    }

    function renderSha256OnlyTab(panel) {
      panel.innerHTML =
        '<div class="lab-section">' +
          '<div class="lab-label">Hiệu ứng Tuyết lở SHA-256 (chỉ đổi 1 ký tự, ~50% bit đầu ra đảo lộn)</div>' +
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
        "</div>";

      var inA = panel.querySelector("#lab-sha-a");
      var inB = panel.querySelector("#lab-sha-b");
      var outA = panel.querySelector("#lab-sha-out-a");
      var outB = panel.querySelector("#lab-sha-out-b");
      var statEl = panel.querySelector("#lab-sha-stat");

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

      inA.addEventListener("input", function () { cryptoState.textA = this.value; updateHashes(); });
      inB.addEventListener("input", function () { cryptoState.textB = this.value; updateHashes(); });
      panel.querySelectorAll("[data-hp]").forEach(function (b) {
        b.addEventListener("click", function () {
          var kind = this.getAttribute("data-hp");
          cryptoState.textA = copy.hashA;
          if (kind === "char") cryptoState.textB = copy.hashB;
          else if (kind === "case") cryptoState.textB = copy.hashA.charAt(0).toLowerCase() + copy.hashA.slice(1);
          else if (kind === "space") cryptoState.textB = copy.hashA + " ";
          else cryptoState.textB = copy.hashA;
          inA.value = cryptoState.textA;
          inB.value = cryptoState.textB;
          updateHashes();
          notifyComplete(ctx, "ch4-04-sha256", "sha256");
        });
      });
      updateHashes();
    }

    var netSecState = { https: false, vpn: false, fwIdx: 0, fwGuess: "", fwChecked: false, fwSolved: {} };
    var fwRules = [
      { id: "https", title: "Gói tin 1: Truy cập web cổng đào tạo", detail: "Chiều: Ra ngoài (Outbound) · Giao thức: TCP · Cổng đích: 443 (HTTPS)", verdict: "allow", explain: "Cổng 443 là lưu lượng web mã hóa HTTPS hợp lệ, cần cho phép (ALLOW)." },
      { id: "ssh", title: "Gói tin 2: Kết nối điều khiển từ xa từ IP lạ", detail: "Chiều: Đi vào (Inbound) · Giao thức: TCP · Cổng đích: 22 (SSH) · Nguồn: 185.x.x.x (nước ngoài)", verdict: "deny", explain: "Kết nối SSH (cổng 22) đi vào từ IP lạ không nằm trong danh sách cho phép là nguy cơ dò mật khẩu — cần chặn (DENY)." },
      { id: "rdp", title: "Gói tin 3: Quét cổng Remote Desktop hàng loạt", detail: "Chiều: Đi vào (Inbound) · Giao thức: TCP · Cổng đích: 3389 (RDP) · Tần suất: 120 lần/phút", verdict: "deny", explain: "Cổng 3389 (RDP) bị quét liên tục là dấu hiệu tấn công Brute-force — Tường lửa phải chặn ngay (DENY)." }
    ];

    function renderVpnFirewallTab(panel) {
      var sniffView = !netSecState.https && !netSecState.vpn
        ? 'GET /login?user=sv01&pass=123456 HTTP/1.1 → LỘ HOÀN TOÀN (Cả nội dung lẫn trang đích!)'
        : (netSecState.https && !netSecState.vpn
          ? 'TLS Encrypted Payload [a8f3...9c1e] → Nội dung ĐÃ MÃ HÓA, nhưng Wi-Fi/ISP vẫn thấy tên miền đích (portal.edu.vn).'
          : 'VPN Tunnel [IPSec/WireGuard → Máy chủ VPN] → Cả nội dung lẫn trang web đích đều ĐƯỢC ẨN trước Wi-Fi công cộng!');
      var sniffCls = (!netSecState.https && !netSecState.vpn) ? "is-error" : (netSecState.vpn ? "is-ok" : "is-info");

      var r = fwRules[netSecState.fwIdx];
      var fwFbCls = "is-info";
      var fwFbTxt = "Quan sát chiều kết nối và số cổng (Port), sau đó chọn luật ALLOW hoặc DENY.";
      if (netSecState.fwChecked) {
        if (!netSecState.fwGuess) { fwFbCls = "is-warn"; fwFbTxt = "Hãy chọn ALLOW hoặc DENY trước khi kiểm tra."; }
        else if (netSecState.fwGuess === r.verdict) {
          netSecState.fwSolved[r.id] = true;
          fwFbCls = "is-ok"; fwFbTxt = "Chính xác! " + r.explain;
          notifyComplete(ctx, "ch4-04-fw-" + r.id, "vpn-firewall");
        } else {
          fwFbCls = "is-error"; fwFbTxt = "Chưa đúng! Hãy xem kỹ chiều đi vào (Inbound) từ IP lạ hay chiều ra ngoài hợp lệ.";
        }
      }

      panel.innerHTML =
        '<div class="lab-section">' +
          '<div class="lab-label">Phần 1: Kẻ nghe lén trên Wi-Fi công cộng nhìn thấy gì?</div>' +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn' + (netSecState.https ? " is-active" : " lab-btn--ghost") + '" id="lab-toggle-https">HTTPS (TLS): ' + (netSecState.https ? "BẬT" : "TẮT") + "</button>" +
            '<button type="button" class="lab-btn' + (netSecState.vpn ? " is-active" : " lab-btn--ghost") + '" id="lab-toggle-vpn">Đường hầm VPN: ' + (netSecState.vpn ? "BẬT" : "TẮT") + "</button>" +
          "</div>" +
          '<div class="lab-feedback ' + sniffCls + '" aria-live="polite">' + escHtml(sniffView) + "</div>" +
        "</div>" +
        '<div class="lab-section">' +
          '<div class="lab-label">Phần 2: Cấu hình Luật Tường lửa (' + Object.keys(netSecState.fwSolved).length + "/" + fwRules.length + " hoàn thành)</div>" +
          '<div class="lab-controls">' +
            fwRules.map(function (item, idx) {
              return '<button type="button" class="lab-btn lab-btn--sm' + (idx === netSecState.fwIdx ? " is-active" : "") + '" data-fw-idx="' + idx + '">Gói tin ' + (idx + 1) + (netSecState.fwSolved[item.id] ? " (Đạt)" : "") + "</button>";
            }).join("") +
          "</div>" +
          '<div class="lab-case-card">' +
            '<div class="lab-label">' + escHtml(r.title) + "</div>" +
            '<p><code class="lab-code">' + escHtml(r.detail) + "</code></p>" +
          "</div>" +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn' + (netSecState.fwGuess === "allow" ? " is-active" : " lab-btn--ghost") + '" data-fw-g="allow">ALLOW (Cho phép)</button>' +
            '<button type="button" class="lab-btn' + (netSecState.fwGuess === "deny" ? " is-active" : " lab-btn--ghost") + '" data-fw-g="deny">DENY (Chặn)</button>' +
            '<button type="button" class="lab-btn lab-btn--primary" id="lab-fw-check">Áp dụng luật</button>' +
          "</div>" +
          '<div class="lab-feedback ' + fwFbCls + '" aria-live="polite">' + escHtml(fwFbTxt) + "</div>" +
        "</div>";

      panel.querySelector("#lab-toggle-https").addEventListener("click", function () { netSecState.https = !netSecState.https; renderVpnFirewallTab(panel); });
      panel.querySelector("#lab-toggle-vpn").addEventListener("click", function () { netSecState.vpn = !netSecState.vpn; renderVpnFirewallTab(panel); });
      panel.querySelectorAll("[data-fw-idx]").forEach(function (b) {
        b.addEventListener("click", function () {
          netSecState.fwIdx = parseInt(this.getAttribute("data-fw-idx"), 10);
          netSecState.fwGuess = ""; netSecState.fwChecked = false;
          renderVpnFirewallTab(panel);
        });
      });
      panel.querySelectorAll("[data-fw-g]").forEach(function (b) {
        b.addEventListener("click", function () { netSecState.fwGuess = this.getAttribute("data-fw-g"); netSecState.fwChecked = false; renderVpnFirewallTab(panel); });
      });
      panel.querySelector("#lab-fw-check").addEventListener("click", function () { netSecState.fwChecked = true; renderVpnFirewallTab(panel); });
    }

    /* ---- BÀI 4.5: BACKUP 3-2-1 & PRIVACY/ETHICS ---- */
    var bkState = { copies: { ssd: true, hdd: false, cloud: false, usbOffsite: false }, disaster: "none" };
    function renderBackup321Tab(panel) {
      var c = bkState.copies;
      var count = (c.ssd ? 1 : 0) + (c.hdd ? 1 : 0) + (c.cloud ? 1 : 0) + (c.usbOffsite ? 1 : 0);
      var mediaTypes = (c.ssd ? 1 : 0) + (c.hdd || c.usbOffsite ? 1 : 0) + (c.cloud ? 1 : 0);
      var hasOffsite = c.cloud || c.usbOffsite;
      var pass321 = count >= 3 && mediaTypes >= 2 && hasOffsite;

      var statusCls = pass321 ? "is-ok" : "is-warn";
      var statusTxt = pass321
        ? "ĐẠT CHUẨN 3-2-1! Bạn có " + count + " bản sao trên " + mediaTypes + " loại phương tiện và có bản lưu ngoại vị (Offsite)."
        : "CHƯA ĐẠT 3-2-1: Hiện có " + count + "/3 bản sao, " + mediaTypes + "/2 loại phương tiện, Ngoại vị: " + (hasOffsite ? "Có" : "Chưa có") + ".";
      if (pass321) notifyComplete(ctx, "ch4-05-backup321", "backup-321");

      var disTxt = "";
      var disCls = "is-info";
      if (bkState.disaster === "ssd") {
        disCls = (c.hdd || c.cloud || c.usbOffsite) ? "is-ok" : "is-error";
        disTxt = (c.hdd || c.cloud || c.usbOffsite)
          ? "Thảm họa Hỏng SSD: Dữ liệu SỐNG SÓT nhờ bản sao dự phòng bên ngoài!"
          : "Thảm họa Hỏng SSD: MẤT TRẮNG DỮ LIỆU vì chỉ lưu 1 bản trên laptop!";
      } else if (bkState.disaster === "fire") {
        disCls = hasOffsite ? "is-ok" : "is-error";
        disTxt = hasOffsite
          ? "Thảm họa Cháy/Mất trộm tại nhà: Dữ liệu SỐNG SÓT nhờ bản lưu ngoại vị (Cloud / USB gửi nơi khác)!"
          : "Thảm họa Cháy/Mất trộm tại nhà: MẤT HẾT cả laptop lẫn ổ cứng để cùng phòng vì thiếu bản Offsite!";
      } else if (bkState.disaster === "ransom") {
        disCls = (c.usbOffsite || c.cloud) ? "is-ok" : "is-error";
        disTxt = (c.usbOffsite || c.cloud)
          ? "Thảm họa Ransomware: Khôi phục an toàn từ bản lưu ngoại tuyến (USB ngắt kết nối) hoặc Cloud có lịch sử phiên bản!"
          : "Thảm họa Ransomware: Ổ cứng gắn thường trực vào máy cũng bị mã hóa theo!";
      }

      panel.innerHTML =
        '<div class="lab-section">' +
          '<div class="lab-label">1. Chọn các nơi lưu trữ trong kế hoạch sao lưu của bạn:</div>' +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn' + (c.ssd ? " is-active" : " lab-btn--ghost") + '" data-bk="ssd">Ổ cứng Laptop (Bản gốc)</button>' +
            '<button type="button" class="lab-btn' + (c.hdd ? " is-active" : " lab-btn--ghost") + '" data-bk="hdd">Ổ cứng ngoài (Tại nhà)</button>' +
            '<button type="button" class="lab-btn' + (c.cloud ? " is-active" : " lab-btn--ghost") + '" data-bk="cloud">Đám mây Cloud (Ngoại vị + Versioning)</button>' +
            '<button type="button" class="lab-btn' + (c.usbOffsite ? " is-active" : " lab-btn--ghost") + '" data-bk="usbOffsite">USB ngoại tuyến (Cất ở nơi khác)</button>' +
          "</div>" +
          '<div class="lab-feedback ' + statusCls + '" aria-live="polite">' + escHtml(statusTxt) + "</div>" +
        "</div>" +
        '<div class="lab-section">' +
          '<div class="lab-label">2. Giả lập thảm họa để kiểm chứng khả năng sống sót:</div>' +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn lab-btn--sm' + (bkState.disaster === "ssd" ? " is-active" : " lab-btn--ghost") + '" data-dis="ssd">Hỏng ổ cứng Laptop</button>' +
            '<button type="button" class="lab-btn lab-btn--sm' + (bkState.disaster === "fire" ? " is-active" : " lab-btn--ghost") + '" data-dis="fire">Cháy / Mất trộm tại nhà</button>' +
            '<button type="button" class="lab-btn lab-btn--sm' + (bkState.disaster === "ransom" ? " is-active" : " lab-btn--ghost") + '" data-dis="ransom">Nhiễm Ransomware</button>' +
          "</div>" +
          (disTxt ? '<div class="lab-feedback ' + disCls + '" aria-live="polite">' + escHtml(disTxt) + "</div>" : "") +
        "</div>";

      panel.querySelectorAll("[data-bk]").forEach(function (b) {
        b.addEventListener("click", function () {
          var k = this.getAttribute("data-bk");
          bkState.copies[k] = !bkState.copies[k];
          renderBackup321Tab(panel);
        });
      });
      panel.querySelectorAll("[data-dis]").forEach(function (b) {
        b.addEventListener("click", function () {
          bkState.disaster = this.getAttribute("data-dis");
          renderBackup321Tab(panel);
        });
      });
    }

    var privCases = [
      {
        id: "app-perm",
        title: "Tình huống 1: Ứng dụng Đèn pin đòi quyền Danh bạ & Vị trí",
        desc: "Một ứng dụng bật đèn pin miễn phí yêu cầu cấp quyền truy cập Danh bạ, Micro và Vị trí GPS liên tục mới cho sử dụng.",
        verdict: "risk",
        explain: "Vi phạm nguyên tắc tối thiểu quyền (Least Privilege). Ứng dụng đèn pin không cần Danh bạ hay GPS — nên từ chối và gỡ cài đặt."
      },
      {
        id: "social-id",
        title: "Tình huống 2: Đăng ảnh thẻ sinh viên / vé máy bay lên mạng",
        desc: "Sinh viên chụp rõ mã vạch vé máy bay và thẻ căn cước đăng công khai trên mạng xã hội để check-in.",
        verdict: "risk",
        explain: "Thông tin định danh (PII) và mã vạch chứa mã đặt chỗ có thể bị kẻ xấu lợi dụng để đánh cắp danh tính hoặc hủy vé."
      },
      {
        id: "cite",
        title: "Tình huống 3: Trích dẫn nguồn ảnh Creative Commons (CC-BY)",
        desc: "Khi làm slide thuyết trình, bạn tải ảnh giấy phép CC-BY từ kho mở và ghi rõ tên tác giả + đường dẫn nguồn ở góc slide.",
        verdict: "safe",
        explain: "Tuân thủ đúng bản quyền và đạo đức số: sử dụng tài nguyên có giấy phép mở và ghi nhận công sức tác giả đầy đủ."
      }
    ];
    var privState = { idx: 0, guess: "", checked: false, solved: {} };

    function renderPrivacyEthicsTab(panel) {
      var c = privCases[privState.idx];
      var fbCls = "is-info", fbTxt = "Đánh giá tình huống trên là An toàn hay Rủi ro quyền riêng tư / đạo đức số.";
      if (privState.checked) {
        if (!privState.guess) { fbCls = "is-warn"; fbTxt = "Hãy chọn An toàn hoặc Rủi ro trước khi kiểm tra."; }
        else if (privState.guess === c.verdict) {
          privState.solved[c.id] = true;
          fbCls = "is-ok"; fbTxt = "Chính xác! " + c.explain;
          notifyComplete(ctx, "ch4-05-priv-" + c.id, "privacy-ethics");
        } else {
          fbCls = "is-error"; fbTxt = "Chưa đúng! Hãy cân nhắc mức độ lộ lọt dữ liệu cá nhân và nguyên tắc tối thiểu quyền.";
        }
      }
      panel.innerHTML =
        '<div class="lab-controls">' +
          privCases.map(function (item, idx) {
            return '<button type="button" class="lab-btn lab-btn--sm' + (idx === privState.idx ? " is-active" : "") + '" data-pr-idx="' + idx + '">Tình huống ' + (idx + 1) + (privState.solved[item.id] ? " (Đạt)" : "") + "</button>";
          }).join("") +
        "</div>" +
        '<div class="lab-case-card">' +
          '<div class="lab-label">' + escHtml(c.title) + " (" + Object.keys(privState.solved).length + "/" + privCases.length + " hoàn thành)</div>" +
          "<p>" + escHtml(c.desc) + "</p>" +
        "</div>" +
        '<div class="lab-controls">' +
          '<button type="button" class="lab-btn' + (privState.guess === "safe" ? " is-active" : " lab-btn--ghost") + '" data-pr-g="safe">An toàn / Hợp lệ</button>' +
          '<button type="button" class="lab-btn' + (privState.guess === "risk" ? " is-active" : " lab-btn--ghost") + '" data-pr-g="risk">Rủi ro / Vi phạm</button>' +
          '<button type="button" class="lab-btn lab-btn--primary" id="lab-pr-check">Kiểm tra</button>' +
        "</div>" +
        '<div class="lab-feedback ' + fbCls + '" aria-live="polite">' + escHtml(fbTxt) + "</div>";

      panel.querySelectorAll("[data-pr-idx]").forEach(function (b) {
        b.addEventListener("click", function () { privState.idx = parseInt(this.getAttribute("data-pr-idx"), 10); privState.guess = ""; privState.checked = false; renderPrivacyEthicsTab(panel); });
      });
      panel.querySelectorAll("[data-pr-g]").forEach(function (b) {
        b.addEventListener("click", function () { privState.guess = this.getAttribute("data-pr-g"); privState.checked = false; renderPrivacyEthicsTab(panel); });
      });
      panel.querySelector("#lab-pr-check").addEventListener("click", function () { privState.checked = true; renderPrivacyEthicsTab(panel); });
    }

    /* ---- BÀI 4.6: PII REDACTOR BEFORE AI ---- */
    var piiItems = [
      { id: "name", label: "Họ tên: Nguyễn Văn An", redacted: "[NHÂN_VIÊN_01]", sensitive: true },
      { id: "cccd", label: "CCCD: 079204001234", redacted: "[ĐÃ_ẨN_CCCD]", sensitive: true },
      { id: "phone", label: "SĐT: 0912-345-678", redacted: "[ĐÃ_ẨN_SĐT]", sensitive: true },
      { id: "apikey", label: "API Key: sk-live-98a7f2...", redacted: "[ĐÃ_XÓA_SECRET]", sensitive: true },
      { id: "dept", label: "Phòng ban: Kỹ thuật dữ liệu", redacted: "Phòng ban: Kỹ thuật dữ liệu", sensitive: false },
      { id: "task", label: "Yêu cầu: Viết email mời họp dự án", redacted: "Yêu cầu: Viết email mời họp dự án", sensitive: false }
    ];
    var piiState = { hidden: {}, checked: false };

    function renderPiiRedactorTab(panel) {
      var preview = piiItems.map(function (it) {
        return piiState.hidden[it.id] ? it.redacted : it.label;
      }).join(" | ");

      var missed = piiItems.filter(function (it) { return it.sensitive && !piiState.hidden[it.id]; });
      var overHidden = piiItems.filter(function (it) { return !it.sensitive && piiState.hidden[it.id]; });

      var fbCls = "is-info";
      var fbTxt = "Bấm vào các trường chứa dữ liệu nhạy cảm (PII / Bí mật) để ẩn danh hóa trước khi gửi câu lệnh (Prompt) cho AI công cộng.";
      if (piiState.checked) {
        if (missed.length === 0 && overHidden.length === 0) {
          fbCls = "is-ok";
          fbTxt = "XUẤT SẮC! Bạn đã ẩn danh 100% thông tin định danh (PII) và khóa bí mật, đồng thời giữ lại đủ ngữ cảnh công việc để AI hỗ trợ hiệu quả!";
          notifyComplete(ctx, "ch4-06-pii-redact", "pii-redactor");
        } else if (missed.length > 0) {
          fbCls = "is-error";
          fbTxt = "CÒN RÒ RỈ DỮ LIỆU! Vẫn còn " + missed.length + " trường nhạy cảm chưa được ẩn (Họ tên, CCCD, SĐT, API Key).";
        } else {
          fbCls = "is-warn";
          fbTxt = "Đã chặn được rò rỉ, nhưng bạn ẩn nhầm thông tin ngữ cảnh không nhạy cảm (Phòng ban / Yêu cầu công việc) khiến AI khó hiểu nhiệm vụ.";
        }
      }

      panel.innerHTML =
        '<div class="lab-section">' +
          '<div class="lab-label">1. Chọn các thành phần cần Ẩn danh hóa (Redact) trong Prompt:</div>' +
          '<div class="lab-controls">' +
            piiItems.map(function (it) {
              var isH = !!piiState.hidden[it.id];
              return '<button type="button" class="lab-btn lab-btn--sm' + (isH ? " is-active" : " lab-btn--ghost") + '" data-pii="' + it.id + '">' + (isH ? "Đã ẩn: " : "") + escHtml(it.label) + "</button>";
            }).join("") +
          "</div>" +
          '<div class="lab-case-card">' +
            '<div class="lab-label">Prompt sẽ gửi tới AI công cộng:</div>' +
            '<p><code class="lab-code">' + escHtml(preview) + "</code></p>" +
          "</div>" +
          '<div class="lab-actions">' +
            '<button type="button" class="lab-btn lab-btn--primary" id="lab-pii-check">Kiểm tra An toàn Prompt</button>' +
            '<button type="button" class="lab-btn lab-btn--secondary" id="lab-pii-reset">Đặt lại</button>' +
          "</div>" +
        "</div>" +
        '<div class="lab-feedback ' + fbCls + '" aria-live="polite">' + escHtml(fbTxt) + "</div>";

      panel.querySelectorAll("[data-pii]").forEach(function (b) {
        b.addEventListener("click", function () {
          var id = this.getAttribute("data-pii");
          piiState.hidden[id] = !piiState.hidden[id];
          piiState.checked = false;
          renderPiiRedactorTab(panel);
        });
      });
      panel.querySelector("#lab-pii-check").addEventListener("click", function () { piiState.checked = true; renderPiiRedactorTab(panel); });
      panel.querySelector("#lab-pii-reset").addEventListener("click", function () { piiState.hidden = {}; piiState.checked = false; renderPiiRedactorTab(panel); });
    }

    /* ---- COMBINED CRYPTO TAB (FOR CHAPTER-LEVEL FALLBACK) ---- */
    function renderCryptoTab(panel) {
      panel.innerHTML = '<div id="lab-ch4-sha-slot"></div><div id="lab-ch4-pw-slot"></div>';
      renderSha256OnlyTab(panel.querySelector("#lab-ch4-sha-slot"));
      renderPasswordLabTab(panel.querySelector("#lab-ch4-pw-slot"));
    }

    return createLabShell(container, {
      chapterId: "ch4",
      mode: ctx.mode,
      eyebrow: activeMeta.eyebrow,
      title: activeMeta.title,
      subtitle: activeMeta.subtitle,
      activeTabId: activeMeta.defaultTab,
      tabs: activeMeta.tabs,
      onTabChange: function (tabId, panel) {
        if (tabId === "cia-triage") renderCiaTriageTab(panel);
        else if (tabId === "malware-lab") renderMalwareLabTab(panel);
        else if (tabId === "phishing") renderPhishingTab(panel);
        else if (tabId === "social-eng") renderSocialEngTab(panel);
        else if (tabId === "password-lab") renderPasswordLabTab(panel);
        else if (tabId === "mfa-lab") renderMfaLabTab(panel);
        else if (tabId === "sha256") renderSha256OnlyTab(panel);
        else if (tabId === "vpn-firewall") renderVpnFirewallTab(panel);
        else if (tabId === "backup-321") renderBackup321Tab(panel);
        else if (tabId === "privacy-ethics") renderPrivacyEthicsTab(panel);
        else if (tabId === "pii-redactor") renderPiiRedactorTab(panel);
        else if (tabId === "crypto") renderCryptoTab(panel);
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
    var lid = String(ctx.lessonId || "").toLowerCase().trim();

    var lessonMeta5 = {
      "ch5-01": {
        eyebrow: isOcean ? "Thực hành tương tác ngay • Chặng 5 · Bài 5.1" : "Thực hành tương tác ngay • Chương 5 · Bài 5.1",
        title: isOcean
          ? "Trạm Phân Rã Bài Toán IPO & 4 Trụ Cột Tư Duy Máy Tính"
          : "Phân Rã Bài Toán IPO & 4 Trụ Cột Tư Duy Máy Tính",
        subtitle: "Xác định đúng Đầu vào – Xử lý – Đầu ra (IPO) và nhận diện 4 trụ cột tư duy máy tính trong các bài toán thực tế.",
        defaultTab: "ipo-decomp",
        tabs: [
          { id: "ipo-decomp", label: "Phân rã IPO (Input–Process–Output)" },
          { id: "ct-pillars", label: "4 Trụ cột Tư duy Máy tính" }
        ]
      },
      "ch5-02": {
        eyebrow: isOcean ? "Thực hành tương tác ngay • Chặng 5 · Bài 5.2" : "Thực hành tương tác ngay • Chương 5 · Bài 5.2",
        title: isOcean
          ? "Bản Đồ Lưu Đồ Thuật Toán & Đọc Hiểu Giả Mã"
          : "Nhận Diện Ký Hiệu Lưu Đồ & Dự Đoán Kết Quả Giả Mã",
        subtitle: "Luyện ghép đúng 4 khối hình chuẩn của lưu đồ (Flowchart) và chạy tay dự đoán đầu ra của các đoạn giả mã kinh điển.",
        defaultTab: "flowchart-sym",
        tabs: [
          { id: "flowchart-sym", label: "Ký hiệu Lưu đồ (Flowchart)" },
          { id: "pseudo-trace", label: "Dự đoán Giả mã (Pseudocode)" }
        ]
      },
      "ch5-03": {
        eyebrow: isOcean ? "Thực hành tương tác ngay • Chặng 5 · Bài 5.3" : "Thực hành tương tác ngay • Chương 5 · Bài 5.3",
        title: isOcean
          ? "Xưởng Kiểu Dữ Liệu & Bộ Điều Phối Rẽ Nhánh if/elif/else"
          : "Kiểu Dữ Liệu, Biểu Thức Logic & Mô Phỏng Rẽ Nhánh",
        subtitle: "Phân biệt int, float, str, bool (đặc biệt phép chia / và //) và kéo thanh trượt quan sát luồng thực thi if / elif / else.",
        defaultTab: "datatype-lab",
        tabs: [
          { id: "datatype-lab", label: "Kiểu dữ liệu & Logic" },
          { id: "branch-sim", label: "Mô phỏng if / elif / else" }
        ]
      },
      "ch5-04": {
        eyebrow: isOcean ? "Thực hành tương tác ngay • Chặng 5 · Bài 5.4" : "Thực hành tương tác ngay • Chương 5 · Bài 5.4",
        title: isOcean
          ? "Bảng Theo Dõi Vòng Lặp & Ghép Khối Thuật Toán 2D"
          : "Bảng Trace Table Vòng Lặp & Ghép Khối 2D (Thứ Tự – Thụt Lề)",
        subtitle: "Chạy từng bước vòng lặp for/while với bảng theo dõi biến và tự tay lắp ghép cấu trúc vòng lặp 2D đúng thụt lề.",
        defaultTab: "loop-trace",
        tabs: [
          { id: "loop-trace", label: "Bảng theo dõi Vòng lặp (Trace)" },
          { id: "parsons", label: "Ghép Khối 2D (Thứ tự & Thụt lề)" }
        ]
      },
      "ch5-05": {
        eyebrow: isOcean ? "Thực hành tương tác ngay • Chặng 5 · Bài 5.5" : "Thực hành tương tác ngay • Chương 5 · Bài 5.5",
        title: isOcean
          ? "Quét Sonar Tìm Kiếm Nhị Phân & Sắp Xếp Nổi Bọt"
          : "Phòng Lab Tìm Kiếm Nhị Phân & Sắp Xếp Nổi Bọt (Bubble Sort)",
        subtitle: "Trải nghiệm chia đôi O(log n) với ngân sách 5/7 lượt quét và quan sát từng bước hoán đổi của thuật toán Bubble Sort.",
        defaultTab: "binary-search",
        tabs: [
          { id: "binary-search", label: "Quét Sonar & Tìm Kiếm Nhị Phân" },
          { id: "sort-sim", label: "Mô phỏng Sắp xếp Nổi bọt" }
        ]
      },
      "ch5-06": {
        eyebrow: isOcean ? "Thực hành tương tác ngay • Chặng 5 · Bài 5.6" : "Thực hành tương tác ngay • Chương 5 · Bài 5.6",
        title: isOcean
          ? "Buồng Kiểm Thử Biên, Tràn Số int32 & Phân Loại Lỗi"
          : "Buồng Kiểm Thử Biên, Độ Phức Tạp & Gỡ Lỗi Thuật Toán",
        subtitle: "Phá vỡ các bẫy biên (mảng lệch, tràn int32, đánh đổi O(n) vs O(log n)) và chẩn đoán nhanh lỗi Syntax, Runtime, Logic.",
        defaultTab: "edge-chamber",
        tabs: [
          { id: "edge-chamber", label: "Buồng kiểm thử biên" },
          { id: "bug-triage", label: "Phân loại Lỗi (Syntax / Runtime / Logic)" }
        ]
      }
    };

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

    var fallbackMeta5 = {
      eyebrow: copy.eyebrow,
      title: copy.title,
      subtitle: copy.subtitle,
      defaultTab: (lid === "ch5-07" || lid.indexOf("rov-ai") !== -1) ? "rov-ai" : "binary-search",
      tabs: [
        { id: "binary-search", label: "Quét Sonar & Tìm Kiếm Nhị Phân" },
        { id: "parsons", label: "Ghép Khối 2D (Thứ tự & Thụt lề)" },
        { id: "edge-chamber", label: "Buồng kiểm thử biên" },
        { id: "rov-ai", label: "Phòng Lab Dữ liệu & AI" }
      ]
    };
    var activeMeta5 = lessonMeta5[lid] || fallbackMeta5;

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

    /* ---- BÀI 5.1: IPO DECOMPOSITION & 4 CT PILLARS ---- */
    var ipoCases = [
      { id: "gpa", title: "Bài toán 1: Xếp loại học lực sinh viên", item: "Điểm chuyên cần, giữa kỳ, cuối kỳ của sinh viên", ans: "I", explain: "Các điểm thành phần ban đầu là Đầu vào (Input) cần cung cấp cho chương trình." },
      { id: "calc", title: "Bài toán 2: Tính tiền điện bậc thang", item: "Áp dụng công thức nhân số kWh theo từng mức giá bậc 1 → bậc 6 rồi cộng tổng", ans: "P", explain: "Các phép tính và quy tắc biến đổi dữ liệu thuộc bước Xử lý (Process)." },
      { id: "out", title: "Bài toán 3: Hệ thống cảnh báo thời tiết", item: "Hiển thị thông báo 'Cảnh báo mưa lớn' kèm biểu đồ lượng mưa trên màn hình", ans: "O", explain: "Kết quả cuối cùng trả ra cho người dùng là Đầu ra (Output)." }
    ];
    var ipoState = { idx: 0, guess: "", checked: false, solved: {} };
    function renderIpoDecompTab(panel) {
      var c = ipoCases[ipoState.idx];
      var fbCls = "is-info", fbTxt = "Phân loại thành phần dưới đây thuộc Input (Đầu vào), Process (Xử lý) hay Output (Đầu ra).";
      if (ipoState.checked) {
        if (!ipoState.guess) { fbCls = "is-warn"; fbTxt = "Hãy chọn I, P hoặc O trước khi kiểm tra."; }
        else if (ipoState.guess === c.ans) {
          ipoState.solved[c.id] = true; fbCls = "is-ok"; fbTxt = "Chính xác! " + c.explain;
          notifyComplete(ctx, "ch5-01-ipo-" + c.id, "ipo-decomp");
        } else { fbCls = "is-error"; fbTxt = "Chưa đúng! Gợi ý: Input = dữ liệu ban đầu, Process = tính toán/biến đổi, Output = kết quả hiển thị."; }
      }
      panel.innerHTML =
        '<div class="lab-controls">' +
          ipoCases.map(function (it, idx) {
            return '<button type="button" class="lab-btn lab-btn--sm' + (idx === ipoState.idx ? " is-active" : "") + '" data-ipo-i="' + idx + '">Bài toán ' + (idx + 1) + (ipoState.solved[it.id] ? " (Đạt)" : "") + "</button>";
          }).join("") +
        "</div>" +
        '<div class="lab-case-card"><div class="lab-label">' + escHtml(c.title) + " (" + Object.keys(ipoState.solved).length + "/" + ipoCases.length + " hoàn thành)</div><p><strong>Thành phần:</strong> " + escHtml(c.item) + "</p></div>" +
        '<div class="lab-controls">' +
          '<button type="button" class="lab-btn' + (ipoState.guess === "I" ? " is-active" : " lab-btn--ghost") + '" data-ipo-g="I">Input (Đầu vào)</button>' +
          '<button type="button" class="lab-btn' + (ipoState.guess === "P" ? " is-active" : " lab-btn--ghost") + '" data-ipo-g="P">Process (Xử lý)</button>' +
          '<button type="button" class="lab-btn' + (ipoState.guess === "O" ? " is-active" : " lab-btn--ghost") + '" data-ipo-g="O">Output (Đầu ra)</button>' +
          '<button type="button" class="lab-btn lab-btn--primary" id="lab-ipo-check">Kiểm tra</button>' +
        "</div>" +
        '<div class="lab-feedback ' + fbCls + '" aria-live="polite">' + escHtml(fbTxt) + "</div>";
      panel.querySelectorAll("[data-ipo-i]").forEach(function (b) { b.addEventListener("click", function () { ipoState.idx = parseInt(this.getAttribute("data-ipo-i"), 10); ipoState.guess = ""; ipoState.checked = false; renderIpoDecompTab(panel); }); });
      panel.querySelectorAll("[data-ipo-g]").forEach(function (b) { b.addEventListener("click", function () { ipoState.guess = this.getAttribute("data-ipo-g"); ipoState.checked = false; renderIpoDecompTab(panel); }); });
      panel.querySelector("#lab-ipo-check").addEventListener("click", function () { ipoState.checked = true; renderIpoDecompTab(panel); });
    }

    var ctCases = [
      { id: "decomp", desc: "Chia dự án 'Xây dựng web quản lý thư viện' thành 4 mô-đun nhỏ: Đăng nhập, Tra cứu sách, Mượn/Trả, Thống kê.", ans: "decomp", explain: "Phân rã (Decomposition): chia bài toán lớn thành các bài toán con độc lập dễ giải quyết." },
      { id: "pattern", desc: "Nhận thấy cả hóa đơn tiền điện, tiền nước và cước vận chuyển đều tính theo cùng quy luật 'bậc thang lũy tiến'.", ans: "pattern", explain: "Nhận dạng mẫu (Pattern Recognition): phát hiện điểm chung/quy luật lặp lại để tái sử dụng lời giải." },
      { id: "abstract", desc: "Khi vẽ bản đồ tuyến xe buýt, chỉ giữ lại tên trạm và đường nối, bỏ qua hình dáng tòa nhà và màu sắc cây cối.", ans: "abstract", explain: "Trừu tượng hóa (Abstraction): lọc bỏ chi tiết thừa, chỉ giữ lại thông tin cốt lõi của bài toán." },
      { id: "algo", desc: "Viết ra từng bước tuần tự, hữu hạn và rõ ràng để pha một tách trà hoặc tìm điểm cao nhất trong danh sách.", ans: "algo", explain: "Thiết kế thuật toán (Algorithm Design): xây dựng chuỗi bước thực thi chính xác để máy tính chạy được." }
    ];
    var ctState = { idx: 0, guess: "", checked: false, solved: {} };
    function renderCtPillarsTab(panel) {
      var c = ctCases[ctState.idx];
      var fbCls = "is-info", fbTxt = "Chọn đúng trụ cột Tư duy Máy tính đang được áp dụng trong tình huống.";
      if (ctState.checked) {
        if (!ctState.guess) { fbCls = "is-warn"; fbTxt = "Hãy chọn một trụ cột trước khi kiểm tra."; }
        else if (ctState.guess === c.ans) {
          ctState.solved[c.id] = true; fbCls = "is-ok"; fbTxt = "Chính xác! " + c.explain;
          notifyComplete(ctx, "ch5-01-ct-" + c.id, "ct-pillars");
        } else { fbCls = "is-error"; fbTxt = "Chưa chính xác! Hãy đọc kỹ từ khóa: chia nhỏ (Phân rã), điểm chung (Mẫu), lọc bỏ thừa (Trừu tượng), chuỗi bước (Thuật toán)."; }
      }
      panel.innerHTML =
        '<div class="lab-controls">' +
          ctCases.map(function (it, idx) {
            return '<button type="button" class="lab-btn lab-btn--sm' + (idx === ctState.idx ? " is-active" : "") + '" data-ct-i="' + idx + '">Tình huống ' + (idx + 1) + (ctState.solved[it.id] ? " (Đạt)" : "") + "</button>";
          }).join("") +
        "</div>" +
        '<div class="lab-case-card"><div class="lab-label">Tình huống ' + (ctState.idx + 1) + " (" + Object.keys(ctState.solved).length + "/" + ctCases.length + " hoàn thành)</div><p>" + escHtml(c.desc) + "</p></div>" +
        '<div class="lab-controls">' +
          '<button type="button" class="lab-btn' + (ctState.guess === "decomp" ? " is-active" : " lab-btn--ghost") + '" data-ct-g="decomp">Phân rã</button>' +
          '<button type="button" class="lab-btn' + (ctState.guess === "pattern" ? " is-active" : " lab-btn--ghost") + '" data-ct-g="pattern">Nhận dạng mẫu</button>' +
          '<button type="button" class="lab-btn' + (ctState.guess === "abstract" ? " is-active" : " lab-btn--ghost") + '" data-ct-g="abstract">Trừu tượng hóa</button>' +
          '<button type="button" class="lab-btn' + (ctState.guess === "algo" ? " is-active" : " lab-btn--ghost") + '" data-ct-g="algo">Thiết kế thuật toán</button>' +
          '<button type="button" class="lab-btn lab-btn--primary" id="lab-ct-check">Kiểm tra</button>' +
        "</div>" +
        '<div class="lab-feedback ' + fbCls + '" aria-live="polite">' + escHtml(fbTxt) + "</div>";
      panel.querySelectorAll("[data-ct-i]").forEach(function (b) { b.addEventListener("click", function () { ctState.idx = parseInt(this.getAttribute("data-ct-i"), 10); ctState.guess = ""; ctState.checked = false; renderCtPillarsTab(panel); }); });
      panel.querySelectorAll("[data-ct-g]").forEach(function (b) { b.addEventListener("click", function () { ctState.guess = this.getAttribute("data-ct-g"); ctState.checked = false; renderCtPillarsTab(panel); }); });
      panel.querySelector("#lab-ct-check").addEventListener("click", function () { ctState.checked = true; renderCtPillarsTab(panel); });
    }

    /* ---- BÀI 5.2: FLOWCHART SYMBOLS & PSEUDOCODE TRACE ---- */
    var fcCases = [
      { id: "oval", step: "BẮT ĐẦU / KẾT THÚC thuật toán", ans: "oval", explain: "Hình Oval (Elip) dùng để đánh dấu điểm Bắt đầu (Start) và Kết thúc (End) của lưu đồ." },
      { id: "para", step: "NHẬP điểm số n từ bàn phím / IN kết quả ra màn hình", ans: "para", explain: "Hình Bình hành (Parallelogram) biểu diễn thao tác Nhập / Xuất dữ liệu (Input / Output)." },
      { id: "rect", step: "Gán giá trị: tong = tong + i", ans: "rect", explain: "Hình Chữ nhật (Rectangle) biểu diễn thao tác xử lý, tính toán hoặc gán giá trị biến." },
      { id: "diam", step: "Kiểm tra điều kiện: diem >= 5.0 ? (Đúng / Sai)", ans: "diam", explain: "Hình Thoi (Diamond) biểu diễn điểm quyết định / rẽ nhánh có 2 nhánh Đúng (Yes) và Sai (No)." }
    ];
    var fcState = { idx: 0, guess: "", checked: false, solved: {} };
    function renderFlowchartSymTab(panel) {
      var c = fcCases[fcState.idx];
      var fbCls = "is-info", fbTxt = "Chọn đúng ký hiệu hình học chuẩn của lưu đồ (Flowchart) cho bước thao tác dưới đây.";
      if (fcState.checked) {
        if (!fcState.guess) { fbCls = "is-warn"; fbTxt = "Hãy chọn một hình khối trước khi kiểm tra."; }
        else if (fcState.guess === c.ans) {
          fcState.solved[c.id] = true; fbCls = "is-ok"; fbTxt = "Chính xác! " + c.explain;
          notifyComplete(ctx, "ch5-02-fc-" + c.id, "flowchart-sym");
        } else { fbCls = "is-error"; fbTxt = "Chưa đúng! Hãy nhớ: Oval = Bắt đầu/Kết thúc, Bình hành = Nhập/Xuất, Chữ nhật = Xử lý, Hình thoi = Điều kiện."; }
      }
      panel.innerHTML =
        '<div class="lab-controls">' +
          fcCases.map(function (it, idx) {
            return '<button type="button" class="lab-btn lab-btn--sm' + (idx === fcState.idx ? " is-active" : "") + '" data-fc-i="' + idx + '">Bước ' + (idx + 1) + (fcState.solved[it.id] ? " (Đạt)" : "") + "</button>";
          }).join("") +
        "</div>" +
        '<div class="lab-case-card"><div class="lab-label">Thao tác cần vẽ (' + Object.keys(fcState.solved).length + "/" + fcCases.length + " hoàn thành)</div><p><code class=\"lab-code\">" + escHtml(c.step) + "</code></p></div>" +
        '<div class="lab-controls">' +
          '<button type="button" class="lab-btn' + (fcState.guess === "oval" ? " is-active" : " lab-btn--ghost") + '" data-fc-g="oval">Hình Oval (Elip)</button>' +
          '<button type="button" class="lab-btn' + (fcState.guess === "para" ? " is-active" : " lab-btn--ghost") + '" data-fc-g="para">Hình Bình hành</button>' +
          '<button type="button" class="lab-btn' + (fcState.guess === "rect" ? " is-active" : " lab-btn--ghost") + '" data-fc-g="rect">Hình Chữ nhật</button>' +
          '<button type="button" class="lab-btn' + (fcState.guess === "diam" ? " is-active" : " lab-btn--ghost") + '" data-fc-g="diam">Hình Thoi</button>' +
          '<button type="button" class="lab-btn lab-btn--primary" id="lab-fc-check">Kiểm tra</button>' +
        "</div>" +
        '<div class="lab-feedback ' + fbCls + '" aria-live="polite">' + escHtml(fbTxt) + "</div>";
      panel.querySelectorAll("[data-fc-i]").forEach(function (b) { b.addEventListener("click", function () { fcState.idx = parseInt(this.getAttribute("data-fc-i"), 10); fcState.guess = ""; fcState.checked = false; renderFlowchartSymTab(panel); }); });
      panel.querySelectorAll("[data-fc-g]").forEach(function (b) { b.addEventListener("click", function () { fcState.guess = this.getAttribute("data-fc-g"); fcState.checked = false; renderFlowchartSymTab(panel); }); });
      panel.querySelector("#lab-fc-check").addEventListener("click", function () { fcState.checked = true; renderFlowchartSymTab(panel); });
    }

    var psCases = [
      { id: "swap", code: "a ← 5; b ← 9; temp ← a; a ← b; b ← temp; XUẤT (a, b)", choices: ["(9, 5)", "(5, 9)", "(5, 5)"], ans: "(9, 5)", explain: "Biến trung gian temp giữ giá trị 5 của a trước khi a bị ghi đè thành 9, sau đó gán 5 vào b → (9, 5)." },
      { id: "even", code: "n ← 14; NẾU n mod 2 == 0 THÌ XUẤT 'Chẵn' NGƯỢC LẠI XUẤT 'Lẻ'", choices: ["Chẵn", "Lẻ", "0"], ans: "Chẵn", explain: "14 chia lấy dư (mod) cho 2 bằng 0 → điều kiện Đúng → xuất 'Chẵn'." },
      { id: "max2", code: "x ← 7; y ← 12; m ← x; NẾU y > m THÌ m ← y; XUẤT m", choices: ["12", "7", "19"], ans: "12", explain: "Ban đầu m = 7, vì 12 > 7 nên m được cập nhật thành 12." }
    ];
    var psState = { idx: 0, guess: "", checked: false, solved: {} };
    function renderPseudoTraceTab(panel) {
      var c = psCases[psState.idx];
      var fbCls = "is-info", fbTxt = "Chạy tay đoạn giả mã và chọn kết quả xuất ra chính xác.";
      if (psState.checked) {
        if (!psState.guess) { fbCls = "is-warn"; fbTxt = "Hãy chọn một kết quả trước khi kiểm tra."; }
        else if (psState.guess === c.ans) {
          psState.solved[c.id] = true; fbCls = "is-ok"; fbTxt = "Chính xác! " + c.explain;
          notifyComplete(ctx, "ch5-02-ps-" + c.id, "pseudo-trace");
        } else { fbCls = "is-error"; fbTxt = "Chưa đúng! Hãy theo dõi giá trị từng biến sau mỗi lệnh gán (←)."; }
      }
      panel.innerHTML =
        '<div class="lab-controls">' +
          psCases.map(function (it, idx) {
            return '<button type="button" class="lab-btn lab-btn--sm' + (idx === psState.idx ? " is-active" : "") + '" data-ps-i="' + idx + '">Đoạn ' + (idx + 1) + (psState.solved[it.id] ? " (Đạt)" : "") + "</button>";
          }).join("") +
        "</div>" +
        '<div class="lab-case-card"><div class="lab-label">Giả mã (' + Object.keys(psState.solved).length + "/" + psCases.length + " hoàn thành)</div><p><code class=\"lab-code\">" + escHtml(c.code) + "</code></p></div>" +
        '<div class="lab-controls">' +
          c.choices.map(function (ch) {
            return '<button type="button" class="lab-btn' + (psState.guess === ch ? " is-active" : " lab-btn--ghost") + '" data-ps-g="' + escHtml(ch) + '">' + escHtml(ch) + "</button>";
          }).join("") +
          '<button type="button" class="lab-btn lab-btn--primary" id="lab-ps-check">Kiểm tra</button>' +
        "</div>" +
        '<div class="lab-feedback ' + fbCls + '" aria-live="polite">' + escHtml(fbTxt) + "</div>";
      panel.querySelectorAll("[data-ps-i]").forEach(function (b) { b.addEventListener("click", function () { psState.idx = parseInt(this.getAttribute("data-ps-i"), 10); psState.guess = ""; psState.checked = false; renderPseudoTraceTab(panel); }); });
      panel.querySelectorAll("[data-ps-g]").forEach(function (b) { b.addEventListener("click", function () { psState.guess = this.getAttribute("data-ps-g"); psState.checked = false; renderPseudoTraceTab(panel); }); });
      panel.querySelector("#lab-ps-check").addEventListener("click", function () { psState.checked = true; renderPseudoTraceTab(panel); });
    }

    /* ---- BÀI 5.3: DATA TYPES & BRANCH SIMULATOR ---- */
    var dtCases = [
      { id: "str", expr: '"2026"', ans: "str", explain: 'Mọi ký tự đặt trong dấu ngoặc kép "..." hoặc nháy đơn đều thuộc kiểu chuỗi (str), không thể cộng trực tiếp với số nguyên.' },
      { id: "floordiv", expr: "15 // 4", ans: "int", explain: "Phép chia lấy phần nguyên (//) trả về 3 thuộc kiểu số nguyên (int)." },
      { id: "truediv", expr: "15 / 4", ans: "float", explain: "Trong Python, phép chia thường (/) luôn trả về số thực (float) là 3.75." },
      { id: "bool", expr: "(8 >= 5) and (3 > 10)", ans: "bool", explain: "Biểu thức so sánh kết hợp toán tử logic 'and' trả về False — thuộc kiểu luận lý (bool)." }
    ];
    var dtState = { idx: 0, guess: "", checked: false, solved: {} };
    function renderDatatypeLabTab(panel) {
      var c = dtCases[dtState.idx];
      var fbCls = "is-info", fbTxt = "Xác định kiểu dữ liệu kết quả của biểu thức Python dưới đây.";
      if (dtState.checked) {
        if (!dtState.guess) { fbCls = "is-warn"; fbTxt = "Hãy chọn một kiểu dữ liệu trước khi kiểm tra."; }
        else if (dtState.guess === c.ans) {
          dtState.solved[c.id] = true; fbCls = "is-ok"; fbTxt = "Chính xác! " + c.explain;
          notifyComplete(ctx, "ch5-03-dt-" + c.id, "datatype-lab");
        } else { fbCls = "is-error"; fbTxt = "Chưa đúng! Chú ý sự khác biệt giữa dấu ngoặc kép (str), // (int), / (float) và phép so sánh (bool)."; }
      }
      panel.innerHTML =
        '<div class="lab-controls">' +
          dtCases.map(function (it, idx) {
            return '<button type="button" class="lab-btn lab-btn--sm' + (idx === dtState.idx ? " is-active" : "") + '" data-dt-i="' + idx + '">Biểu thức ' + (idx + 1) + (dtState.solved[it.id] ? " (Đạt)" : "") + "</button>";
          }).join("") +
        "</div>" +
        '<div class="lab-case-card"><div class="lab-label">Biểu thức (' + Object.keys(dtState.solved).length + "/" + dtCases.length + " hoàn thành)</div><p><code class=\"lab-code\">" + escHtml(c.expr) + "</code></p></div>" +
        '<div class="lab-controls">' +
          ["int", "float", "str", "bool"].map(function (t) {
            return '<button type="button" class="lab-btn' + (dtState.guess === t ? " is-active" : " lab-btn--ghost") + '" data-dt-g="' + t + '">' + t + "</button>";
          }).join("") +
          '<button type="button" class="lab-btn lab-btn--primary" id="lab-dt-check">Kiểm tra</button>' +
        "</div>" +
        '<div class="lab-feedback ' + fbCls + '" aria-live="polite">' + escHtml(fbTxt) + "</div>";
      panel.querySelectorAll("[data-dt-i]").forEach(function (b) { b.addEventListener("click", function () { dtState.idx = parseInt(this.getAttribute("data-dt-i"), 10); dtState.guess = ""; dtState.checked = false; renderDatatypeLabTab(panel); }); });
      panel.querySelectorAll("[data-dt-g]").forEach(function (b) { b.addEventListener("click", function () { dtState.guess = this.getAttribute("data-dt-g"); dtState.checked = false; renderDatatypeLabTab(panel); }); });
      panel.querySelector("#lab-dt-check").addEventListener("click", function () { dtState.checked = true; renderDatatypeLabTab(panel); });
    }

    var brState = { score: 7.5 };
    function renderBranchSimTab(panel) {
      var s = brState.score;
      var branch = s >= 8.5 ? "Giỏi (nhánh if diem >= 8.5)" : (s >= 7.0 ? "Khá (nhánh elif diem >= 7.0)" : (s >= 5.0 ? "Trung bình (nhánh elif diem >= 5.0)" : "Cần cải thiện (nhánh else)"));
      var cls = s >= 7.0 ? "is-ok" : (s >= 5.0 ? "is-info" : "is-warn");
      panel.innerHTML =
        '<div class="lab-section">' +
          '<div class="lab-label">Kéo thanh trượt điểm số để xem nhánh if / elif / else nào được kích hoạt:</div>' +
          '<div class="lab-slider-row"><label for="lab-br-s">diem =</label><input id="lab-br-s" type="range" min="0" max="10" step="0.5" value="' + s + '"><span class="lab-code">' + s.toFixed(1) + "</span></div>" +
          '<div class="lab-case-card"><pre style="margin:0;font-size:13px;line-height:1.6">' +
            (s >= 8.5 ? "▶ " : "  ") + "if diem >= 8.5:    xep_loai = 'Giỏi'\n" +
            (s < 8.5 && s >= 7.0 ? "▶ " : "  ") + "elif diem >= 7.0:  xep_loai = 'Khá'\n" +
            (s < 7.0 && s >= 5.0 ? "▶ " : "  ") + "elif diem >= 5.0:  xep_loai = 'Trung bình'\n" +
            (s < 5.0 ? "▶ " : "  ") + "else:              xep_loai = 'Cần cải thiện'" +
          "</pre></div>" +
          '<div class="lab-feedback ' + cls + '" aria-live="polite">Với diem = ' + s.toFixed(1) + " → Máy tính dừng ở nhánh đầu tiên thỏa mãn: <strong>" + escHtml(branch) + "</strong> (bỏ qua toàn bộ các nhánh bên dưới).</div>" +
        "</div>";
      panel.querySelector("#lab-br-s").addEventListener("input", function () {
        brState.score = parseFloat(this.value);
        notifyComplete(ctx, "ch5-03-branch", "branch-sim");
        renderBranchSimTab(panel);
      });
    }

    /* ---- BÀI 5.4: LOOP TRACE TABLE ---- */
    var ltState = { mode: "for", step: 0, maxSteps: 5 };
    function renderLoopTraceTab(panel) {
      var isWhile = ltState.mode === "while";
      var maxS = isWhile ? 3 : 5;
      var rows = [];
      var tong = 0;
      var curI = 0;
      if (!isWhile) {
        for (var k = 1; k <= ltState.step; k++) {
          curI = k;
          tong += k;
          rows.push("Vòng " + k + ": i = " + k + " | tong = tong + " + k + " → " + tong);
        }
      } else {
        for (var w = 1; w <= ltState.step; w++) {
          curI = w * 2;
          if (curI === 6) {
            rows.push("Vòng " + w + ": n = 6 → gặp lệnh break, thoát vòng lặp ngay lập tức!");
          } else {
            tong += curI;
            rows.push("Vòng " + w + ": n = " + curI + " (< 10) | tong = tong + " + curI + " → " + tong);
          }
        }
      }
      var done = ltState.step >= maxS;
      if (done) notifyComplete(ctx, "ch5-04-loop-trace-" + ltState.mode, "loop-trace");
      var codeTxt = isWhile
        ? "n = 0; tong = 0; while n < 10: n += 2; if n == 6: break; tong += n"
        : "tong = 0; for i in range(1, 6): tong = tong + i";
      var doneMsg = isWhile
        ? "Đã thoát vòng while bằng break khi n = 6! Tổng chỉ cộng 2 + 4 = 6 (không cộng 6, 8, 10)."
        : "Hoàn tất vòng lặp! range(1, 6) chạy từ 1 đến 5 (không bao gồm 6), tổng cuối cùng = 15.";

      panel.innerHTML =
        '<div class="lab-section">' +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn lab-btn--sm' + (!isWhile ? " is-active" : " lab-btn--ghost") + '" data-lt-m="for">Vòng lặp for (range)</button>' +
            '<button type="button" class="lab-btn lab-btn--sm' + (isWhile ? " is-active" : " lab-btn--ghost") + '" data-lt-m="while">Vòng lặp while + break</button>' +
          "</div>" +
          '<div class="lab-case-card"><div class="lab-label">Đoạn mã đang theo dõi:</div><p><code class="lab-code">' + escHtml(codeTxt) + "</code></p></div>" +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn lab-btn--primary" id="lab-lt-step"' + (done ? " disabled" : "") + ">Chạy 1 vòng lặp (Step)</button>" +
            '<button type="button" class="lab-btn lab-btn--secondary" id="lab-lt-reset">Đặt lại</button>' +
          "</div>" +
          '<div class="lab-stats-row">' +
            '<div class="lab-stat"><span>Số vòng đã chạy</span><strong>' + ltState.step + " / " + maxS + "</strong></div>" +
            '<div class="lab-stat"><span>Giá trị biến ' + (isWhile ? "n" : "i") + "</span><strong>" + (ltState.step === 0 ? "Chưa vào vòng" : curI) + "</strong></div>" +
            '<div class="lab-stat"><span>Giá trị biến tong</span><strong>' + tong + "</strong></div>" +
          "</div>" +
          '<div class="lab-feedback ' + (done ? "is-ok" : "is-info") + '" aria-live="polite">' +
            (done ? doneMsg : (rows.length ? rows[rows.length - 1] : "Bấm 'Chạy 1 vòng lặp' để quan sát biến thay đổi qua từng lượt.")) +
          "</div>" +
          (rows.length ? '<ol class="lab-log">' + rows.map(function (r) { return "<li>" + escHtml(r) + "</li>"; }).join("") + "</ol>" : "") +
        "</div>";
      panel.querySelectorAll("[data-lt-m]").forEach(function (b) {
        b.addEventListener("click", function () { ltState.mode = this.getAttribute("data-lt-m"); ltState.step = 0; renderLoopTraceTab(panel); });
      });
      panel.querySelector("#lab-lt-step").addEventListener("click", function () { if (ltState.step < maxS) ltState.step++; renderLoopTraceTab(panel); });
      panel.querySelector("#lab-lt-reset").addEventListener("click", function () { ltState.step = 0; renderLoopTraceTab(panel); });
    }

    /* ---- BÀI 5.5: BUBBLE SORT SIMULATOR ---- */
    var sortInit = [42, 17, 65, 23, 9, 51];
    var sortState = { arr: sortInit.slice(), i: 0, j: 0, swaps: 0, comps: 0, done: false, lastMsg: "Bấm 'So sánh & Hoán đổi 1 bước' để xem phần tử lớn nhất nổi dần về cuối mảng." };
    function resetSort() {
      sortState.arr = sortInit.slice(); sortState.i = 0; sortState.j = 0; sortState.swaps = 0; sortState.comps = 0; sortState.done = false;
      sortState.lastMsg = "Đã đặt lại mảng ban đầu [42, 17, 65, 23, 9, 51].";
    }
    function stepSort() {
      if (sortState.done) return;
      var n = sortState.arr.length;
      var a = sortState.arr[sortState.j];
      var b = sortState.arr[sortState.j + 1];
      sortState.comps++;
      if (a > b) {
        sortState.arr[sortState.j] = b;
        sortState.arr[sortState.j + 1] = a;
        sortState.swaps++;
        sortState.lastMsg = "So sánh " + a + " > " + b + " → HOÁN ĐỔI vị trí #" + sortState.j + " và #" + (sortState.j + 1) + ".";
      } else {
        sortState.lastMsg = "So sánh " + a + " <= " + b + " → Giữ nguyên vị trí.";
      }
      sortState.j++;
      if (sortState.j >= n - 1 - sortState.i) {
        sortState.j = 0;
        sortState.i++;
        if (sortState.i >= n - 1) {
          sortState.done = true;
          sortState.lastMsg = "Sắp xếp hoàn tất! Mảng đã tăng dần sau " + sortState.comps + " lần so sánh và " + sortState.swaps + " lần hoán đổi.";
          notifyComplete(ctx, "ch5-05-bubble-sort", "sort-sim");
        }
      }
    }
    function renderSortSimTab(panel) {
      var n = sortState.arr.length;
      var cells = sortState.arr.map(function (v, idx) {
        var cls = "lab-arr-cell";
        if (sortState.done || idx >= n - sortState.i) cls += " is-found";
        else if (idx === sortState.j || idx === sortState.j + 1) cls += " is-mid";
        return '<div class="' + cls + '"><span class="lab-arr-idx">#' + idx + '</span><strong class="lab-arr-val">' + v + "</strong></div>";
      }).join("");
      panel.innerHTML =
        '<div class="lab-controls">' +
          '<button type="button" class="lab-btn lab-btn--primary" id="lab-sort-step"' + (sortState.done ? " disabled" : "") + ">So sánh & Hoán đổi 1 bước</button>" +
          '<button type="button" class="lab-btn lab-btn--secondary" id="lab-sort-reset">Đặt lại</button>' +
        "</div>" +
        '<div class="lab-stats-row">' +
          '<div class="lab-stat"><span>Lượt duyệt (Pass)</span><strong>' + (sortState.i + 1) + " / " + (n - 1) + "</strong></div>" +
          '<div class="lab-stat"><span>Số lần so sánh</span><strong>' + sortState.comps + "</strong></div>" +
          '<div class="lab-stat"><span>Số lần hoán đổi</span><strong>' + sortState.swaps + "</strong></div>" +
        "</div>" +
        '<div class="lab-arr-strip">' + cells + "</div>" +
        '<div class="lab-feedback ' + (sortState.done ? "is-ok" : "is-info") + '" aria-live="polite">' + escHtml(sortState.lastMsg) + "</div>";
      panel.querySelector("#lab-sort-step").addEventListener("click", function () { stepSort(); renderSortSimTab(panel); });
      panel.querySelector("#lab-sort-reset").addEventListener("click", function () { resetSort(); renderSortSimTab(panel); });
    }

    /* ---- BÀI 5.6: BUG TRIAGE (SYNTAX / RUNTIME / LOGIC) ---- */
    var bugCases = [
      { id: "syn", code: "if diem = 10:\n    print('Tuyệt đối')", ans: "syntax", explain: "Syntax Error (Lỗi cú pháp): Dùng dấu '=' (gán) thay vì '==' (so sánh) trong câu lệnh if nên trình thông dịch báo lỗi ngay trước khi chạy." },
      { id: "run", code: "tb = tong_diem / so_mon  # khi so_mon = 0", ans: "runtime", explain: "Runtime Error (Lỗi thực thi): Cú pháp hợp lệ nhưng khi chạy gặp phép chia cho 0 (ZeroDivisionError) làm dừng chương trình đột ngột." },
      { id: "log", code: "tb = a + b / 2  # muốn tính trung bình cộng của a và b", ans: "logic", explain: "Logic Error (Lỗi lô-gic): Chương trình chạy không báo lỗi nhưng ra sai kết quả vì thiếu ngoặc (a + b) / 2." }
    ];
    var bugState = { idx: 0, guess: "", checked: false, solved: {} };
    function renderBugTriageTab(panel) {
      var c = bugCases[bugState.idx];
      var fbCls = "is-info", fbTxt = "Đọc đoạn mã Python dưới đây và phân loại đúng nhóm lỗi (Syntax / Runtime / Logic).";
      if (bugState.checked) {
        if (!bugState.guess) { fbCls = "is-warn"; fbTxt = "Hãy chọn một nhóm lỗi trước khi kiểm tra."; }
        else if (bugState.guess === c.ans) {
          bugState.solved[c.id] = true; fbCls = "is-ok"; fbTxt = "Chính xác! " + c.explain;
          notifyComplete(ctx, "ch5-06-bug-" + c.id, "bug-triage");
        } else { fbCls = "is-error"; fbTxt = "Chưa đúng! Gợi ý: Syntax = sai chính tả/quy tắc viết; Runtime = sập khi chạy; Logic = chạy trơn tru nhưng sai đáp án."; }
      }
      panel.innerHTML =
        '<div class="lab-controls">' +
          bugCases.map(function (it, idx) {
            return '<button type="button" class="lab-btn lab-btn--sm' + (idx === bugState.idx ? " is-active" : "") + '" data-bg-i="' + idx + '">Lỗi ' + (idx + 1) + (bugState.solved[it.id] ? " (Đạt)" : "") + "</button>";
          }).join("") +
        "</div>" +
        '<div class="lab-case-card"><div class="lab-label">Đoạn mã có lỗi (' + Object.keys(bugState.solved).length + "/" + bugCases.length + " hoàn thành)</div><pre style=\"margin:0;font-size:13px\">" + escHtml(c.code) + "</pre></div>" +
        '<div class="lab-controls">' +
          '<button type="button" class="lab-btn' + (bugState.guess === "syntax" ? " is-active" : " lab-btn--ghost") + '" data-bg-g="syntax">Syntax Error (Cú pháp)</button>' +
          '<button type="button" class="lab-btn' + (bugState.guess === "runtime" ? " is-active" : " lab-btn--ghost") + '" data-bg-g="runtime">Runtime Error (Thực thi)</button>' +
          '<button type="button" class="lab-btn' + (bugState.guess === "logic" ? " is-active" : " lab-btn--ghost") + '" data-bg-g="logic">Logic Error (Lô-gic)</button>' +
          '<button type="button" class="lab-btn lab-btn--primary" id="lab-bg-check">Kiểm tra</button>' +
        "</div>" +
        '<div class="lab-feedback ' + fbCls + '" aria-live="polite">' + escHtml(fbTxt) + "</div>";
      panel.querySelectorAll("[data-bg-i]").forEach(function (b) { b.addEventListener("click", function () { bugState.idx = parseInt(this.getAttribute("data-bg-i"), 10); bugState.guess = ""; bugState.checked = false; renderBugTriageTab(panel); }); });
      panel.querySelectorAll("[data-bg-g]").forEach(function (b) { b.addEventListener("click", function () { bugState.guess = this.getAttribute("data-bg-g"); bugState.checked = false; renderBugTriageTab(panel); }); });
      panel.querySelector("#lab-bg-check").addEventListener("click", function () { bugState.checked = true; renderBugTriageTab(panel); });
    }

    return createLabShell(container, {
      chapterId: "ch5",
      mode: ctx.mode,
      eyebrow: activeMeta5.eyebrow,
      title: activeMeta5.title,
      subtitle: activeMeta5.subtitle,
      activeTabId: activeMeta5.defaultTab,
      tabs: activeMeta5.tabs,
      onTabChange: function (tabId, panel) {
        if (tabId === "ipo-decomp") renderIpoDecompTab(panel);
        else if (tabId === "ct-pillars") renderCtPillarsTab(panel);
        else if (tabId === "flowchart-sym") renderFlowchartSymTab(panel);
        else if (tabId === "pseudo-trace") renderPseudoTraceTab(panel);
        else if (tabId === "datatype-lab") renderDatatypeLabTab(panel);
        else if (tabId === "branch-sim") renderBranchSimTab(panel);
        else if (tabId === "loop-trace") renderLoopTraceTab(panel);
        else if (tabId === "sort-sim") renderSortSimTab(panel);
        else if (tabId === "bug-triage") renderBugTriageTab(panel);
        else if (tabId === "parsons") renderParsonsTab(panel);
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
    if (!ch || !MOUNTERS[ch]) return false;
    if (ch === "ch1") {
      return String(lessonId || "").toLowerCase().trim() === "ch1-08";
    }
    return true;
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
