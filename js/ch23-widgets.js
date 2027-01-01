/* ============================================================
   TinHocPortal — ch23-widgets.js (THPCh23Widgets)
   Bộ widget trực quan hóa & tương tác trực tiếp cho:
   - Chương 2: Hệ điều hành & Máy tính (ch2-01 -> ch2-06)
   - Chương 3: Mạng máy tính & Internet (ch3-01 -> ch3-07)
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
      var r = e.target.closest("[data-sort-idx]");
      if (!r) return;
      dragIdx = Number(r.getAttribute("data-sort-idx"));
      r.classList.add("is-dragging");
      if (e.dataTransfer) { e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", String(dragIdx)); }
    });
    box.addEventListener("dragend", function () {
      dragIdx = null;
      box.querySelectorAll(".l1-sort-item").forEach(function (x) { x.classList.remove("is-dragging", "is-over"); });
    });
    box.addEventListener("dragover", function (e) {
      var r = e.target.closest("[data-sort-idx]");
      if (!r) return;
      e.preventDefault();
      r.classList.add("is-over");
    });
    box.addEventListener("dragleave", function (e) {
      var r = e.target.closest("[data-sort-idx]");
      if (r) r.classList.remove("is-over");
    });
    box.addEventListener("drop", function (e) {
      var r = e.target.closest("[data-sort-idx]");
      if (!r || dragIdx === null) return;
      e.preventDefault();
      var to = Number(r.getAttribute("data-sort-idx"));
      if (to !== dragIdx) {
        var moved = order.splice(dragIdx, 1)[0];
        order.splice(to, 0, moved);
        checked = false;
        render();
      }
    });
    box.addEventListener("click", function (e) {
      var up = e.target.closest("[data-up]");
      if (up) {
        var i = Number(up.getAttribute("data-up"));
        if (i > 0) { var t = order[i - 1]; order[i - 1] = order[i]; order[i] = t; checked = false; render(); }
        return;
      }
      var dn = e.target.closest("[data-dn]");
      if (dn) {
        var j = Number(dn.getAttribute("data-dn"));
        if (j < order.length - 1) { var t2 = order[j + 1]; order[j + 1] = order[j]; order[j] = t2; checked = false; render(); }
        return;
      }
      if (e.target.closest("[data-s-check]")) {
        checked = true;
        render();
        if (order.every(function (id, idx) { return id === idx + 1; })) toast("Chính xác!", cfg.title);
        return;
      }
      if (e.target.closest("[data-s-reset]")) {
        order = cfg.initialOrder.slice();
        checked = false;
        render();
      }
    });

    render();
    return box;
  }

  /* ============================================================
     CHƯƠNG 2 — BÀI 01: Kiến trúc Von Neumann & CPU (ch2-01)
     ============================================================ */
  function mountCh2_01(container) {
    var h14 = findHeading(container, /^1\.4\./);
    var hSum = findHeading(container, /^Tóm tắt/i);

    if (h14) {
      var phases = [
        { name: "FETCH (Tìm nạp)", active: "ram", pc: "0x01", ir: "ADD R1, 5", acc: "10", desc: "Thanh ghi PC trỏ tới địa chỉ 0x01 trên RAM → kéo lệnh ADD R1, 5 về thanh ghi lệnh IR." },
        { name: "DECODE (Giải mã)", active: "cu", pc: "0x02", ir: "ADD R1, 5", acc: "10", desc: "Khối điều khiển CU giải mã lệnh ADD, tăng PC sang lệnh kế tiếp và gửi tín hiệu kích hoạt ALU." },
        { name: "EXECUTE (Thực thi)", active: "alu", pc: "0x02", ir: "ADD R1, 5", acc: "15", desc: "Khối ALU thực hiện phép cộng 10 + 5 = 15 và ghi kết quả mới vào thanh ghi tích lũy ACC." },
        { name: "STORE (Lưu kết quả)", active: "ram", pc: "0x02", ir: "STORE 0x09", acc: "15", desc: "Ghi kết quả 15 từ thanh ghi ngược xuống ô nhớ RAM 0x09 để dùng cho bước tiếp theo." }
      ];
      var step = 0;
      var w = document.createElement("section");
      w.className = "l1-widget";
      w.innerHTML =
        '<div class="l1-widget__head">' +
          '<div>' +
            '<p class="l1-widget__eyebrow">Trực quan hóa • Mục 1.2 &amp; 1.3</p>' +
            '<h4 class="l1-widget__title">Mô phỏng chu trình CPU: Fetch → Decode → Execute → Store</h4>' +
            '<p class="l1-widget__sub">Bấm <b>Bước tiếp theo</b> để quan sát dữ liệu di chuyển giữa RAM, CU, ALU và Thanh ghi.</p>' +
          '</div>' +
          '<div class="l1-widget__head-right">' +
            '<button type="button" class="btn btn--primary btn--sm" data-c21-next>Bước tiếp theo ▶</button>' +
            '<button type="button" class="btn btn--secondary btn--sm" data-c21-reset>Đặt lại</button>' +
          '</div>' +
        '</div>' +
        '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif;" data-c21-stage></div>';

      function render21() {
        var p = phases[step];
        function boxCls(k) { return "vz-node" + (p.active === k ? " is-active" : ""); }
        var busLabel = step === 0 ? "Address Bus + Data Bus (RAM → CU)" : step === 1 ? "Control Bus (CU giải mã → kích hoạt ALU)" : step === 2 ? "Internal Bus (ALU xử lý 10 + 5 = 15)" : "Data Bus (ACC → ghi ngược xuống RAM)";
        var arr1 = step === 0 ? "━━▶" : step === 3 ? "◀━━" : "⇄";
        var arr2 = step === 1 || step === 2 ? "━━▶" : "→";
        w.querySelector("[data-c21-stage]").innerHTML =
          '<div style="font-size:11.5px; font-weight:700; color:#0284c7; margin-bottom:8px;">Luồng Bus đang hoạt động: <code>' + busLabel + '</code></div>' +
          '<div class="vz-flow-row">' +
            '<div class="' + boxCls("ram") + '"><span>RAM (Bộ nhớ chính)</span><b>Lệnh: ADD R1, 5</b><small>Dữ liệu = ' + (step === 3 ? "15 ✓" : "10") + '</small></div>' +
            '<span class="vz-arrow" style="' + (step === 0 || step === 3 ? "color:#0284c7; font-weight:900;" : "") + '">' + arr1 + '</span>' +
            '<div class="' + boxCls("cu") + '"><span>CU (Điều khiển)</span><b>PC = ' + p.pc + '</b><small>IR: ' + p.ir + '</small></div>' +
            '<span class="vz-arrow" style="' + (step === 1 || step === 2 ? "color:#0284c7; font-weight:900;" : "") + '">' + arr2 + '</span>' +
            '<div class="' + boxCls("alu") + '"><span>ALU (Số học &amp; Logic)</span><b>ACC = ' + p.acc + '</b><small>' + (step === 2 ? "10 + 5 = 15" : "Chờ tín hiệu") + '</small></div>' +
          '</div>' +
          '<p class="vz-caption"><b>Pha ' + (step + 1) + '/4 — ' + p.name + ':</b> ' + p.desc + '</p>';
      }
      w.addEventListener("click", function (e) {
        if (e.target.closest("[data-c21-next]")) { step = (step + 1) % phases.length; render21(); return; }
        if (e.target.closest("[data-c21-reset]")) { step = 0; render21(); }
      });
      insertBeforeHeading(h14, w);
      render21();
    }

    if (hSum) {
      var tiers = [
        { id: "reg", name: "Thanh ghi CPU", speed: 100, lat: "~0.3 ns", cap: "Vài trăm Byte", vol: true, note: "Nhanh nhất, nằm trực tiếp bên trong lõi CPU." },
        { id: "cache", name: "Bộ nhớ đệm Cache (L1–L3)", speed: 86, lat: "1–15 ns", cap: "Vài MB", vol: true, note: "Đệm giữa CPU và RAM để giảm thời gian chờ." },
        { id: "ram", name: "RAM (Bộ nhớ chính)", speed: 62, lat: "~60 ns", cap: "8–64 GB", vol: true, note: "Chứa hệ điều hành & tài liệu đang mở; mất dữ liệu ngay khi cúp điện!" },
        { id: "ssd", name: "Ổ thể rắn SSD NVMe", speed: 34, lat: "~50 µs", cap: "256 GB – 4 TB", vol: false, note: "Chip nhớ bán dẫn không khả biến — lưu lâu dài, nhanh gấp nhiều lần HDD." },
        { id: "hdd", name: "Ổ đĩa cứng từ HDD", speed: 14, lat: "~5–10 ms", cap: "1 TB – 20 TB", vol: false, note: "Đĩa từ quay cơ học, rẻ theo dung lượng nhưng chậm nhất." }
      ];
      var sel = "ram", powerOff = false;
      var w2 = document.createElement("section");
      w2.className = "l1-widget";
      w2.innerHTML =
        '<div class="l1-widget__head">' +
          '<div>' +
            '<p class="l1-widget__eyebrow">Trực quan hóa • Mục 1.4</p>' +
            '<h4 class="l1-widget__title">Tháp phân cấp bộ nhớ &amp; Thí nghiệm cúp điện đột ngột</h4>' +
          '</div>' +
          '<button type="button" class="btn btn--secondary btn--sm" data-c21-pwr>⚡ Thử cúp điện đột ngột</button>' +
        '</div>' +
        '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif;" data-c21-mem></div>';

      function renderMem() {
        var btn = w2.querySelector("[data-c21-pwr]");
        btn.textContent = powerOff ? "🔌 Bật điện lại" : "⚡ Thử cúp điện đột ngột";
        var cur = tiers.find(function (t) { return t.id === sel; }) || tiers[2];
        w2.querySelector("[data-c21-mem]").innerHTML =
          tiers.map(function (t) {
            var lost = powerOff && t.vol;
            return (
              '<div class="l1-bar-row vz-click-row' + (t.id === sel ? " is-sel" : "") + '" data-tier="' + t.id + '">' +
                '<span style="min-width:175px; font-weight:600;">' + t.name + '</span>' +
                '<div class="l1-bar-track"><span class="l1-bar-fill" style="width:' + t.speed + '%;' + (lost ? "background:#ef4444;" : "") + '"></span></div>' +
                '<span class="mono" style="min-width:105px; text-align:right; font-size:11.5px; color:' + (lost ? "#dc2626" : "#0f172a") + ';">' + (lost ? "MẤT DỮ LIỆU!" : t.lat) + '</span>' +
              '</div>'
            );
          }).join("") +
          '<p class="vz-caption"><b>' + cur.name + '</b> • Dung lượng: <code>' + cur.cap + '</code> • Độ trễ: <code>' + cur.lat + '</code> • ' + (cur.vol ? "Khả biến (mất khi tắt nguồn)" : "Không khả biến (giữ nguyên khi tắt nguồn)") + '. ' + cur.note + '</p>';
      }
      w2.addEventListener("click", function (e) {
        if (e.target.closest("[data-c21-pwr]")) { powerOff = !powerOff; renderMem(); return; }
        var row = e.target.closest("[data-tier]");
        if (row) { sel = row.getAttribute("data-tier"); renderMem(); }
      });
      insertBeforeHeading(hSum, w2);
      renderMem();
    }
  }

  /* ============================================================
     CHƯƠNG 2 — BÀI 02: Nhị phân, GB/GiB & Màu RGB (ch2-02)
     ============================================================ */
  function mountCh2_02(container) {
    var h23 = findHeading(container, /^2\.3\./);
    var hSum = findHeading(container, /^Tóm tắt/i);

    if (h23) {
      var bits = [0, 1, 0, 0, 0, 0, 0, 1]; // 65 = 'A'
      var gb = 1000;
      var w = document.createElement("section");
      w.className = "l1-widget";
      w.innerHTML =
        '<div class="l1-widget__head">' +
          '<div>' +
            '<p class="l1-widget__eyebrow">Trực quan hóa • Mục 2.1 &amp; 2.2</p>' +
            '<h4 class="l1-widget__title">Bảng công tắc 8-Bit (DEC / HEX / ASCII) &amp; Quy đổi ổ cứng GB ↔ GiB</h4>' +
            '<p class="l1-widget__sub">Bấm bật/tắt từng bit bên dưới để thấy giá trị thập phân, thập lục phân và ký tự ASCII biến đổi tức thì.</p>' +
          '</div>' +
          '<button type="button" class="btn btn--secondary btn--sm" data-b-zero>Đặt về 0</button>' +
        '</div>' +
        '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif;">' +
          '<div class="vz-bits-grid" data-b-grid></div>' +
          '<div class="vz-kpi-4" style="margin-top:10px;" data-b-kpis></div>' +
          '<div style="margin-top:12px; padding-top:10px; border-top:1px dashed #cbd5e1;">' +
            '<div class="l1-ctrl__head"><span>Dung lượng ghi trên vỏ hộp SSD (hệ cơ số 10 — GB)</span><span class="l1-ctrl__val" data-gb-v>1000 GB (1 TB)</span></div>' +
            '<input type="range" min="128" max="2048" step="128" value="1000" style="width:100%;" data-gb-in>' +
            '<p class="vz-caption" style="margin-top:6px;" data-gb-out></p>' +
          '</div>' +
        '</div>';

      function render22() {
        var weights = [128, 64, 32, 16, 8, 4, 2, 1];
        var dec = bits.reduce(function (acc, b, i) { return acc + b * weights[i]; }, 0);
        var hex = dec.toString(16).toUpperCase().padStart(2, "0");
        var ch = (dec >= 32 && dec <= 126) ? ('"' + String.fromCharCode(dec) + '"') : "Ký tự điều khiển";
        w.querySelector("[data-b-grid]").innerHTML = bits.map(function (b, i) {
          return '<button type="button" class="vz-bit-btn' + (b ? " is-on" : "") + '" data-bi="' + i + '"><small>' + weights[i] + '</small><b>' + b + '</b></button>';
        }).join("");
        w.querySelector("[data-b-kpis]").innerHTML =
          '<div class="l1-kpi"><span>Nhị phân (BIN)</span><b class="mono">' + bits.join("") + '</b></div>' +
          '<div class="l1-kpi"><span>Thập phân (DEC)</span><b class="mono">' + dec + '</b></div>' +
          '<div class="l1-kpi"><span>Thập lục phân (HEX)</span><b class="mono">0x' + hex + '</b></div>' +
          '<div class="l1-kpi"><span>Ký tự ASCII</span><b class="mono">' + esc(ch) + '</b></div>';
        var gib = (gb * 1e9) / Math.pow(1024, 3);
        w.querySelector("[data-gb-v]").textContent = gb + " GB";
        w.querySelector("[data-gb-out]").innerHTML =
          'Hãng sản xuất tính <code>' + gb + ' × 10⁹ byte</code>, nhưng Windows chia cho <code>1024³ (2³⁰)</code> → máy chỉ hiển thị <b>' + gib.toFixed(1) + ' GiB</b> (hụt ' + (gb - gib).toFixed(1) + ' đơn vị do quy ước hệ 10 vs hệ 2).';
      }
      w.addEventListener("click", function (e) {
        var b = e.target.closest("[data-bi]");
        if (b) { var i = Number(b.getAttribute("data-bi")); bits[i] = bits[i] ? 0 : 1; render22(); return; }
        if (e.target.closest("[data-b-zero]")) { bits = [0,0,0,0,0,0,0,0]; render22(); }
      });
      w.addEventListener("input", function (e) {
        if (e.target.matches("[data-gb-in]")) { gb = Number(e.target.value); render22(); }
      });
      insertBeforeHeading(h23, w);
      render22();
    }

    if (hSum) {
      var rgb = { r: 37, g: 99, b: 235 };
      var w2 = document.createElement("section");
      w2.className = "l1-widget";
      w2.innerHTML =
        '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 2.4</p><h4 class="l1-widget__title">Bộ pha màu Pixel RGB 24-bit trực tiếp</h4></div></div>' +
        '<div class="l1-controls-grid">' +
          '<div class="l1-ctrl"><div class="l1-ctrl__head"><span>Đỏ (Red — 8 bit)</span><span class="l1-ctrl__val" data-rv>37</span></div><input type="range" min="0" max="255" value="37" data-ri="r"></div>' +
          '<div class="l1-ctrl"><div class="l1-ctrl__head"><span>Lục (Green — 8 bit)</span><span class="l1-ctrl__val" data-gv>99</span></div><input type="range" min="0" max="255" value="99" data-ri="g"></div>' +
          '<div class="l1-ctrl"><div class="l1-ctrl__head"><span>Lam (Blue — 8 bit)</span><span class="l1-ctrl__val" data-bv>235</span></div><input type="range" min="0" max="255" value="235" data-ri="b"></div>' +
        '</div>' +
        '<div class="l1-paper" style="display:flex; align-items:center; gap:14px; flex-wrap:wrap; font-family:\'Segoe UI\',sans-serif;" data-rgb-out></div>';

      function renderRgb() {
        var hex = "#" + [rgb.r, rgb.g, rgb.b].map(function (v) { return v.toString(16).toUpperCase().padStart(2, "0"); }).join("");
        var bin = [rgb.r, rgb.g, rgb.b].map(function (v) { return v.toString(2).padStart(8, "0"); }).join(" ");
        w2.querySelector("[data-rv]").textContent = rgb.r;
        w2.querySelector("[data-gv]").textContent = rgb.g;
        w2.querySelector("[data-bv]").textContent = rgb.b;
        w2.querySelector("[data-rgb-out]").innerHTML =
          '<div style="width:68px; height:68px; border-radius:12px; border:2px solid #cbd5e1; background:' + hex + '; flex:none;"></div>' +
          '<div style="font-size:13px; line-height:1.6;">' +
            '<div>Mã màu HEX: <code>' + hex + '</code> • RGB: <code>rgb(' + rgb.r + ', ' + rgb.g + ', ' + rgb.b + ')</code></div>' +
            '<div>Chuỗi 24-bit (3 Bytes/pixel): <code>' + bin + '</code></div>' +
          '</div>';
      }
      w2.addEventListener("input", function (e) {
        var inp = e.target.closest("[data-ri]"); if (!inp) return;
        rgb[inp.getAttribute("data-ri")] = Number(inp.value);
        renderRgb();
      });
      insertBeforeHeading(hSum, w2);
      renderRgb();
    }
  }

  /* ============================================================
     CHƯƠNG 2 — BÀI 03: Hệ điều hành & Task Manager (ch2-03)
     ============================================================ */
  function mountCh2_03(container) {
    var hSum = findHeading(container, /^Tóm tắt/i);
    if (!hSum) return;
    var procs = [
      { id: "os", name: "System Kernel (Windows/macOS)", cpu: 6, ram: 22, disk: 5, on: true, locked: true },
      { id: "chr", name: "Google Chrome (40 tab mở)", cpu: 18, ram: 52, disk: 8, on: true },
      { id: "ren", name: "Premiere Render Video 4K", cpu: 68, ram: 20, disk: 18, on: false },
      { id: "av", name: "Quét virus toàn ổ cứng HDD", cpu: 14, ram: 8, disk: 82, on: false }
    ];
    var w = document.createElement("section");
    w.className = "l1-widget";
    w.innerHTML =
      '<div class="l1-widget__head">' +
        '<div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 3.3 &amp; 3.4</p><h4 class="l1-widget__title">Mini Task Manager — Bật/tắt tiến trình để chẩn đoán nghẽn CPU / RAM / Disk</h4></div>' +
      '</div>' +
      '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif;" data-tm-body></div>';

    function render23() {
      var cpu = Math.min(100, procs.reduce(function (s, p) { return s + (p.on ? p.cpu : 0); }, 0));
      var ram = Math.min(100, procs.reduce(function (s, p) { return s + (p.on ? p.ram : 0); }, 0));
      var dsk = Math.min(100, procs.reduce(function (s, p) { return s + (p.on ? p.disk : 0); }, 0));
      var diag = cpu >= 85 ? "⚠ Nghẽn CPU (Quạt quay mạnh, thao tác khựng) — nên đóng ứng dụng Render nặng!"
        : ram >= 85 ? "⚠ Đầy RAM (Hệ thống buộc dùng Swap ổ cứng gây đơ máy) — hãy tắt bớt tab trình duyệt!"
        : dsk >= 85 ? "⚠ Nghẽn Disk 100% — tạm hoãn tác vụ quét ổ cứng hoặc nâng cấp SSD!"
        : "✓ Hệ thống hoạt động mượt mà, không có điểm nghẽn tài nguyên.";
      function bar(lbl, val) {
        var col = val >= 85 ? "#ef4444" : val >= 65 ? "#f59e0b" : "#0284c7";
        return '<div class="l1-bar-row"><span style="min-width:56px; font-weight:700;">' + lbl + '</span><div class="l1-bar-track"><span class="l1-bar-fill" style="width:' + val + '%; background:' + col + ';"></span></div><b class="mono" style="min-width:44px; text-align:right;">' + val + '%</b></div>';
      }
      w.querySelector("[data-tm-body]").innerHTML =
        bar("CPU", cpu) + bar("RAM", ram) + bar("Disk", dsk) +
        '<p class="vz-caption" style="margin-bottom:10px;">' + diag + '</p>' +
        '<table class="l1-demo-tbl is-bd-all is-shaded"><thead><tr><th>Tiến trình (Process)</th><th>CPU</th><th>RAM</th><th>Disk</th><th>Điều khiển</th></tr></thead><tbody>' +
          procs.map(function (p) {
            return '<tr><td><b>' + p.name + '</b></td><td>' + (p.on ? p.cpu + "%" : "0%") + '</td><td>' + (p.on ? p.ram + "%" : "0%") + '</td><td>' + (p.on ? p.disk + "%" : "0%") + '</td><td>' +
              (p.locked ? '<span style="color:#64748b; font-size:12px;">Nhân HĐH</span>' : '<button type="button" class="l1-tool-btn' + (p.on ? " is-on" : "") + '" data-proc="' + p.id + '">' + (p.on ? "End Task (Tắt)" : "Chạy tiến trình") + '</button>') +
            '</td></tr>';
          }).join("") +
        '</tbody></table>';
    }
    w.addEventListener("click", function (e) {
      var b = e.target.closest("[data-proc]"); if (!b) return;
      var p = procs.find(function (x) { return x.id === b.getAttribute("data-proc"); });
      if (p && !p.locked) { p.on = !p.on; render23(); }
    });
    insertBeforeHeading(hSum, w);
    render23();
  }

  /* ============================================================
     CHƯƠNG 2 — BÀI 04: Đường dẫn, Đuôi tệp & File System (ch2-04)
     ============================================================ */
  function mountCh2_04(container) {
    var h43 = findHeading(container, /^4\.3\./);
    var h44 = findHeading(container, /^4\.4\./);
    var hSum = findHeading(container, /^Tóm tắt/i);

    if (h43) {
      var targets = {
        same: { label: "Tệp cùng thư mục (bieudo.png)", abs: "D:\\CSE122\\BaoCao\\Thang12\\bieudo.png", rel: ".\\bieudo.png" },
        parent: { label: "Tệp ở thư mục cha (du_lieu.xlsx)", abs: "D:\\CSE122\\BaoCao\\du_lieu.xlsx", rel: "..\\du_lieu.xlsx" },
        sibling: { label: "Tệp ở nhánh khác (slide.pptx)", abs: "D:\\CSE122\\Slide\\slide.pptx", rel: "..\\..\\Slide\\slide.pptx" }
      };
      var cur = "parent", showExt = false;
      var w = document.createElement("section");
      w.className = "l1-widget";
      w.innerHTML =
        '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 4.1 &amp; 4.2</p><h4 class="l1-widget__title">So sánh Đường dẫn Tuyệt đối vs Tương đối &amp; Bật/tắt đuôi tệp ẩn</h4></div></div>' +
        '<div class="l1-live-bar">' +
          '<button type="button" class="l1-tool-btn" data-pt="same">Cùng thư mục</button>' +
          '<button type="button" class="l1-tool-btn is-on" data-pt="parent">Lùi 1 cấp (..)</button>' +
          '<button type="button" class="l1-tool-btn" data-pt="sibling">Lùi 2 cấp sang nhánh khác</button>' +
          '<button type="button" class="l1-tool-btn" data-ext>👁 Hiện File name extensions</button>' +
        '</div>' +
        '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif; font-size:13px;" data-pt-out></div>';

      function render24() {
        var t = targets[cur];
        w.querySelectorAll("[data-pt]").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-pt") === cur); });
        w.querySelector("[data-ext]").classList.toggle("is-on", showExt);
        w.querySelector("[data-pt-out]").innerHTML =
          '<p>Thư mục hiện hành (<code>pwd</code>): <code>D:\\CSE122\\BaoCao\\Thang12</code></p>' +
          '<p style="margin-top:6px;">Đích: <b>' + t.label + '</b></p>' +
          '<p style="margin-top:6px;">• Đường dẫn <b>Tuyệt đối</b>: <code>' + t.abs + '</code></p>' +
          '<p style="margin-top:4px;">• Đường dẫn <b>Tương đối</b>: <code>' + t.rel + '</code></p>' +
          '<div style="margin-top:10px; padding:8px 10px; border-radius:8px; background:' + (showExt ? "#fee2e2; color:#991b1b" : "#f1f5f9; color:#334155") + ';">' +
            'Tệp đính kèm tải từ email hiển thị tên: <b>' + (showExt ? "HoaDon_Thang12.pdf.exe ⚠ (MÃ ĐỘC THỰC THI!)" : "HoaDon_Thang12.pdf (Đang bị ẩn đuôi .exe thật!)") + '</b>' +
          '</div>';
      }
      w.addEventListener("click", function (e) {
        var p = e.target.closest("[data-pt]"); if (p) { cur = p.getAttribute("data-pt"); render24(); return; }
        if (e.target.closest("[data-ext]")) { showExt = !showExt; render24(); }
      });
      insertBeforeHeading(h43, w);
      render24();
    }

    if (hSum) {
      var fileGb = 6, os = "both";
      var w2 = document.createElement("section");
      w2.className = "l1-widget";
      w2.innerHTML =
        '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 4.3</p><h4 class="l1-widget__title">Kiểm tra tương thích Hệ thống tệp (FAT32 / exFAT / NTFS / APFS)</h4></div></div>' +
        '<div class="l1-controls-grid">' +
          '<div class="l1-ctrl"><div class="l1-ctrl__head"><span>Kích thước tệp video cần chép vào USB</span><span class="l1-ctrl__val" data-fgv>6 GB</span></div><input type="range" min="1" max="12" step="1" value="6" data-fgi></div>' +
          '<div class="l1-ctrl"><div class="l1-ctrl__head"><span>Máy tính cần đọc/ghi USB</span><span class="l1-ctrl__val" data-osv>Win + Mac</span></div><select data-osi><option value="both">Cả Windows &amp; macOS</option><option value="win">Chỉ Windows</option><option value="mac">Chỉ macOS</option></select></div>' +
        '</div>' +
        '<div class="l1-paper" style="overflow-x:auto;" data-fs-out></div>';

      function renderFs() {
        w2.querySelector("[data-fgv]").textContent = fileGb + " GB";
        w2.querySelector("[data-osv]").textContent = os === "both" ? "Win + Mac" : (os === "win" ? "Windows" : "macOS");
        var rows = [
          { fs: "FAT32", ok: fileGb <= 4, note: fileGb <= 4 ? "✓ Chép được (≤ 4 GB)" : "✕ LỖI! Vượt giới hạn 4 GB/tệp của FAT32" },
          { fs: "exFAT", ok: true, note: "✓ Tối ưu cho USB: không giới hạn 4 GB & đọc/ghi cả Win + Mac" },
          { fs: "NTFS", ok: os === "win", note: os === "win" ? "✓ Chuẩn ổ cài Windows, bảo mật tốt" : "⚠ macOS mặc định chỉ ĐỌC (Read-only), không ghi được!" },
          { fs: "APFS", ok: os === "mac", note: os === "mac" ? "✓ Chuẩn tối ưu cho SSD máy Mac" : "✕ Windows mặc định không đọc được APFS" }
        ];
        w2.querySelector("[data-fs-out]").innerHTML =
          '<table class="l1-demo-tbl is-bd-all is-shaded"><thead><tr><th>Định dạng</th><th>Đánh giá với tệp ' + fileGb + ' GB</th></tr></thead><tbody>' +
            rows.map(function (r) {
              return '<tr><td><b>' + r.fs + '</b></td><td style="font-weight:600; color:' + (r.ok ? "#065f46; background:#ecfdf5" : "#b91c1c; background:#fee2e2") + ';">' + r.note + '</td></tr>';
            }).join("") +
          '</tbody></table>';
      }
      w2.addEventListener("input", function (e) {
        if (e.target.matches("[data-fgi]")) { fileGb = Number(e.target.value); renderFs(); }
        else if (e.target.matches("[data-osi]")) { os = e.target.value; renderFs(); }
      });
      insertBeforeHeading(h44 || hSum, w2);
      renderFs();
    }
  }

  /* ============================================================
     CHƯƠNG 2 — BÀI 05: Mini Terminal CLI (ch2-05)
     ============================================================ */
  function mountCh2_05(container) {
    var hSum = findHeading(container, /^Tóm tắt/i);
    if (!hSum) return;
    var cwd = "/CSE122";
    var fsTree = {
      "/CSE122": ["BaoCao/", "anh/", "baitap.pdf", "slide.pptx", "logo.png", "chart.png"],
      "/CSE122/BaoCao": ["chuong1.docx", "tongket.pdf"],
      "/CSE122/anh": []
    };
    var shellMode = "ps"; // "ps" (Windows PowerShell) | "bash" (Linux/macOS Bash)
    var logs = ['> Chào mừng tới Mini Terminal! Chọn môi trường PowerShell (Windows) hoặc Bash (Linux/macOS), rồi bấm thử các lệnh.'];

    var w = document.createElement("section");
    w.className = "l1-widget";
    w.innerHTML =
      '<div class="l1-widget__head">' +
        '<div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 5.2 – 5.4</p><h4 class="l1-widget__title">Mini Terminal chuẩn cú pháp (PowerShell vs. Bash)</h4></div>' +
        '<div class="l1-widget__head-right">' +
          '<button type="button" class="l1-tool-btn is-on" data-shell="ps">Windows PowerShell</button>' +
          '<button type="button" class="l1-tool-btn" data-shell="bash">Linux / Bash</button>' +
          '<button type="button" class="btn btn--secondary btn--sm" data-cli-reset>Xóa màn hình</button>' +
        '</div>' +
      '</div>' +
      '<div class="l1-live-bar">' +
        '<button type="button" class="l1-tool-btn" data-cmd="pwd">pwd</button>' +
        '<button type="button" class="l1-tool-btn" data-cmd="ls">ls</button>' +
        '<button type="button" class="l1-tool-btn" data-cmd="cd BaoCao">cd BaoCao</button>' +
        '<button type="button" class="l1-tool-btn" data-cmd="cd ..">cd ..</button>' +
        '<button type="button" class="l1-tool-btn" data-cmd="mkdir Lab05">mkdir Lab05</button>' +
        '<button type="button" class="l1-tool-btn" data-cmd="cp *.png anh/">cp *.png anh/</button>' +
        '<button type="button" class="l1-tool-btn" data-cmd="pipe" data-pipe-btn>ls | Select-String pdf</button>' +
      '</div>' +
      '<div class="vz-terminal" data-cli-out></div>';

    function runCmd(cmd) {
      var out = "";
      var displayCmd = cmd;
      if (cmd === "pwd") out = shellMode === "ps" ? ("C:" + cwd.replace(/\//g, "\\")) : cwd;
      else if (cmd === "ls") out = (fsTree[cwd] || []).join("   ") || "(thư mục trống)";
      else if (cmd === "cd BaoCao") {
        if (cwd === "/CSE122") { cwd = "/CSE122/BaoCao"; out = "Đã chuyển tới " + cwd; }
        else out = "Đã đang ở trong " + cwd;
      } else if (cmd === "cd ..") {
        cwd = "/CSE122"; out = "Đã lùi về thư mục cha /CSE122";
      } else if (cmd === "mkdir Lab05") {
        if (fsTree[cwd].indexOf("Lab05/") === -1) { fsTree[cwd].push("Lab05/"); fsTree[cwd + "/Lab05"] = []; out = "Đã tạo thư mục mới Lab05/"; }
        else out = "Thư mục Lab05/ đã tồn tại.";
      } else if (cmd === "cp *.png anh/") {
        if (cwd !== "/CSE122") out = "Hãy cd .. về /CSE122 trước để sao chép *.png vào anh/.";
        else {
          var pngs = fsTree["/CSE122"].filter(function (f) { return f.endsWith(".png"); });
          pngs.forEach(function (f) { if (fsTree["/CSE122/anh"].indexOf(f) === -1) fsTree["/CSE122/anh"].push(f); });
          out = "Đã sao chép " + pngs.length + " tệp (" + pngs.join(", ") + ") vào thư mục anh/!";
        }
      } else if (cmd === "pipe") {
        displayCmd = shellMode === "ps" ? "ls | Select-String pdf" : "ls | grep pdf";
        var pdfs = (fsTree[cwd] || []).filter(function (f) { return f.indexOf("pdf") !== -1; });
        out = pdfs.length ? pdfs.join("\n") : "(không tìm thấy tệp chứa 'pdf')";
      }
      var promptPrefix = shellMode === "ps" ? ("PS C:" + cwd.replace(/\//g, "\\") + "> ") : ("student@linux:" + cwd + "$ ");
      logs.push(promptPrefix + displayCmd + "\n" + out);
      if (logs.length > 7) logs = logs.slice(-7);
      render25();
    }
    function render25() {
      w.querySelectorAll("[data-shell]").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-shell") === shellMode); });
      var pb = w.querySelector("[data-pipe-btn]");
      if (pb) pb.textContent = shellMode === "ps" ? "ls | Select-String pdf" : "ls | grep pdf";
      w.querySelector("[data-cli-out]").textContent = logs.join("\n\n");
    }
    w.addEventListener("click", function (e) {
      var sh = e.target.closest("[data-shell]");
      if (sh) {
        shellMode = sh.getAttribute("data-shell");
        logs.push("> Đã chuyển sang " + (shellMode === "ps" ? "Windows PowerShell (dùng Select-String)" : "Linux / Bash (dùng grep)"));
        render25();
        return;
      }
      var b = e.target.closest("[data-cmd]"); if (b) { runCmd(b.getAttribute("data-cmd")); return; }
      if (e.target.closest("[data-cli-reset]")) { logs = ["> Màn hình đã làm sạch. Hiện tại: " + cwd]; render25(); }
    });
    insertBeforeHeading(hSum, w);
    render25();
  }

  /* ============================================================
     CHƯƠNG 2 — BÀI 06: Biến PATH & VM vs Container (ch2-06)
     ============================================================ */
  function mountCh2_06(container) {
    var hSum = findHeading(container, /^Tóm tắt/i);
    if (!hSum) return;
    var pathHasPy = false, arch = "vm";
    var w = document.createElement("section");
    w.className = "l1-widget";
    w.innerHTML =
      '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 6.3 &amp; 6.4</p><h4 class="l1-widget__title">Thử thêm Python vào biến môi trường PATH &amp; So sánh kiến trúc VM vs Container</h4></div></div>' +
      '<div class="l1-live-bar">' +
        '<button type="button" class="l1-tool-btn" data-p26-toggle>Thêm C:\\Python312\\ vào PATH</button>' +
        '<button type="button" class="l1-tool-btn is-on" data-a26="vm">Kiến trúc Máy ảo (VM)</button>' +
        '<button type="button" class="l1-tool-btn" data-a26="ct">Kiến trúc Container (Docker)</button>' +
      '</div>' +
      '<div class="l1-split-2" data-c26-out></div>';

    function render26() {
      w.querySelector("[data-p26-toggle]").classList.toggle("is-on", pathHasPy);
      w.querySelectorAll("[data-a26]").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-a26") === arch); });
      var pathBox =
        '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif; font-size:12.5px;">' +
          '<b>1. Biến môi trường PATH hiện tại:</b><br>' +
          '<code>C:\\Windows\\System32;' + (pathHasPy ? '<b>C:\\Python312\\;</b>' : '') + '</code>' +
          '<div style="margin-top:8px; padding:8px; border-radius:6px; font-family:Consolas,monospace; background:#0f172a; color:' + (pathHasPy ? "#4ade80" : "#f87171") + ';">' +
            'PS D:\\&gt; python --version<br>' +
            (pathHasPy ? 'Python 3.12.4 ✓ (HĐH tìm thấy ngay trong PATH!)' : "'python' is not recognized as an internal or external command! ✕") +
          '</div>' +
        '</div>';
      var layers = arch === "vm"
        ? ['App A + App B', 'Guest OS đầy đủ (Windows/Linux — nặng vài GB)', 'Hypervisor (VMware / VirtualBox)', 'Host OS + Phần cứng thật']
        : ['App A + Thư viện gọn nhẹ (vài chục MB)', 'Container Engine (Docker)', 'Chia sẻ chung nhân Host OS Kernel (khởi động < 1 giây!)', 'Phần cứng thật'];
      var archBox =
        '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif; font-size:12.5px;">' +
          '<b>2. Sơ đồ tầng ' + (arch === "vm" ? "Máy ảo (VM)" : "Container") + ':</b>' +
          '<div style="display:flex; flex-direction:column; gap:6px; margin-top:8px;">' +
            layers.map(function (lv, idx) {
              var bg = idx === 0 ? "#dbeafe" : idx === 1 ? (arch === "vm" ? "#fee2e2" : "#dcfce7") : "#f1f5f9";
              return '<div style="padding:7px 10px; border-radius:6px; background:' + bg + '; font-weight:600; text-align:center;">' + lv + '</div>';
            }).join("") +
          '</div>' +
        '</div>';
      w.querySelector("[data-c26-out]").innerHTML = pathBox + archBox;
    }
    w.addEventListener("click", function (e) {
      if (e.target.closest("[data-p26-toggle]")) { pathHasPy = !pathHasPy; render26(); return; }
      var a = e.target.closest("[data-a26]"); if (a) { arch = a.getAttribute("data-a26"); render26(); }
    });
    insertBeforeHeading(hSum, w);
    render26();
  }

  /* ============================================================
     CHƯƠNG 3 — BÀI 01: Mạng LAN/WAN & Môi trường truyền dẫn (ch3-01)
     ============================================================ */
  function mountCh3_01(container) {
    var hSum = findHeading(container, /^Tóm tắt/i);
    if (!hSum) return;
    var media = {
      wifi: { name: "Sóng Wi-Fi (Không dây)", spd: 55, lat: "5–25 ms", dist: "10–50 m", anti: "Dễ suy hao qua tường bê tông & nhiễu sóng" },
      eth: { name: "Cáp đồng xoắn đôi Ethernet (Cat6)", spd: 78, lat: "< 1 ms", dist: "Tối đa 100 m", anti: "Ổn định cao, lý tưởng cho phòng máy / chơi game / họp trực tuyến" },
      fiber: { name: "Cáp quang (Sợi thủy tinh laser)", spd: 100, lat: "Cực thấp (ánh sáng)", dist: "Hàng nghìn km (xuyên đại dương)", anti: "Miễn nhiễm nhiễu điện từ, gánh >99% lưu lượng Internet quốc tế" }
    };
    var cur = "fiber";
    var w = document.createElement("section");
    w.className = "l1-widget";
    w.innerHTML =
      '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 1.3 &amp; 1.4</p><h4 class="l1-widget__title">So sánh 3 môi trường truyền dẫn &amp; Vai trò chuỗi thiết bị mạng</h4></div></div>' +
      '<div class="l1-live-bar">' +
        '<button type="button" class="l1-tool-btn" data-m31="wifi">Wi-Fi</button>' +
        '<button type="button" class="l1-tool-btn" data-m31="eth">Cáp Ethernet</button>' +
        '<button type="button" class="l1-tool-btn is-on" data-m31="fiber">Cáp quang biển</button>' +
      '</div>' +
      '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif;" data-m31-out></div>';

    function render31() {
      var m = media[cur];
      w.querySelectorAll("[data-m31]").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-m31") === cur); });
      w.querySelector("[data-m31-out]").innerHTML =
        '<div class="vz-flow-row" style="margin-bottom:10px;">' +
          '<div class="vz-node"><span>Thiết bị cuối</span><b>Laptop / ĐT</b></div><span class="vz-arrow">→</span>' +
          '<div class="vz-node"><span>Mạng nội bộ LAN</span><b>Switch / AP</b></div><span class="vz-arrow">→</span>' +
          '<div class="vz-node is-active"><span>Định tuyến</span><b>Router</b></div><span class="vz-arrow">→</span>' +
          '<div class="vz-node"><span>Giải điều chế</span><b>Modem → ISP</b></div>' +
        '</div>' +
        '<div class="l1-bar-row"><span style="min-width:110px; font-weight:700;">Băng thông</span><div class="l1-bar-track"><span class="l1-bar-fill" style="width:' + m.spd + '%;"></span></div><b style="min-width:90px; text-align:right;">' + m.spd + '/100</b></div>' +
        '<p class="vz-caption"><b>' + m.name + '</b> • Độ trễ: <code>' + m.lat + '</code> • Khoảng cách: <code>' + m.dist + '</code> • ' + m.anti + '.</p>';
    }
    w.addEventListener("click", function (e) {
      var b = e.target.closest("[data-m31]"); if (b) { cur = b.getAttribute("data-m31"); render31(); }
    });
    insertBeforeHeading(hSum, w);
    render31();
  }

  /* ============================================================
     CHƯƠNG 3 — BÀI 02: TCP vs UDP & Kiểm tra IPv4/NAT (ch3-02)
     ============================================================ */
  function mountCh3_02(container) {
    var h23 = findHeading(container, /^2\.3\./);
    var hSum = findHeading(container, /^Tóm tắt/i);

    if (h23) {
      var proto = "tcp", dropPkt = true;
      var w = document.createElement("section");
      w.className = "l1-widget";
      w.innerHTML =
        '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 2.2</p><h4 class="l1-widget__title">Mô phỏng truyền 4 gói tin: TCP (tin cậy) vs UDP (tốc độ cao)</h4></div></div>' +
        '<div class="l1-live-bar">' +
          '<button type="button" class="l1-tool-btn is-on" data-pr="tcp">Giao thức TCP (Tải file / Web)</button>' +
          '<button type="button" class="l1-tool-btn" data-pr="udp">Giao thức UDP (Livestream / Game)</button>' +
          '<button type="button" class="l1-tool-btn is-on" data-drop>⚡ Giả lập rớt Gói #2</button>' +
        '</div>' +
        '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif;" data-pr-out></div>';

      function render32a() {
        w.querySelectorAll("[data-pr]").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-pr") === proto); });
        w.querySelector("[data-drop]").classList.toggle("is-on", dropPkt);
        var pkts = [1, 2, 3, 4].map(function (n) {
          var lost = dropPkt && n === 2;
          var cls = !lost ? "is-ok" : (proto === "tcp" ? "is-retry" : "is-lost");
          var txt = !lost ? "Gói #" + n + " ✓" : (proto === "tcp" ? "Gói #2 Rớt → Gửi lại ✓" : "Gói #2 Mất (Bỏ qua!)");
          return '<span class="vz-pkt ' + cls + '">' + txt + '</span>';
        }).join("");
        w.querySelector("[data-pr-out]").innerHTML =
          '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:8px;">' + pkts + '</div>' +
          '<p class="vz-caption">' +
            (proto === "tcp"
              ? (dropPkt ? "<b>TCP:</b> Thiếu xác nhận ACK cho Gói #2 → tự động truyền lại, file nhận về <b>đủ 100% không hỏng</b> nhưng tăng độ trễ nhẹ." : "<b>TCP:</b> Bắt tay 3 bước và xác nhận ACK đầy đủ cho cả 4 gói.")
              : (dropPkt ? "<b>UDP:</b> Không chờ gửi lại Gói #2 → video có thể nhòe 0.1 giây nhưng <b>không bị khựng hình trễ nhịp</b>!" : "<b>UDP:</b> Gửi thẳng không cần bắt tay, độ trễ thấp nhất.")) +
          '</p>';
      }
      w.addEventListener("click", function (e) {
        var b = e.target.closest("[data-pr]"); if (b) { proto = b.getAttribute("data-pr"); render32a(); return; }
        if (e.target.closest("[data-drop]")) { dropPkt = !dropPkt; render32a(); }
      });
      insertBeforeHeading(h23, w);
      render32a();
    }

    if (hSum) {
      var octs = [192, 168, 1, 15];
      var w2 = document.createElement("section");
      w2.className = "l1-widget";
      w2.innerHTML =
        '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 2.3 &amp; 2.4</p><h4 class="l1-widget__title">Kiểm định địa chỉ IPv4 hợp lệ &amp; Phân loại IP Private vs Public (NAT)</h4></div></div>' +
        '<div class="l1-controls-grid">' +
          octs.map(function (v, i) {
            return '<div class="l1-ctrl"><div class="l1-ctrl__head"><span>Octet ' + (i + 1) + '</span><span class="l1-ctrl__val" data-ov="' + i + '">' + v + '</span></div><input type="range" min="0" max="300" step="1" value="' + v + '" data-oi="' + i + '"></div>';
          }).join("") +
        '</div>' +
        '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif; font-size:13px;" data-ip-out></div>';

      function renderIp() {
        octs.forEach(function (v, i) { w2.querySelector('[data-ov="' + i + '"]').textContent = v; });
        var ipStr = octs.join(".");
        var invalid = octs.some(function (v) { return v > 255; });
        var isPriv = !invalid && (octs[0] === 10 || (octs[0] === 192 && octs[1] === 168) || (octs[0] === 172 && octs[1] >= 16 && octs[1] <= 31));
        var msg = invalid
          ? '<span style="color:#b91c1c; font-weight:700;">✕ IPv4 KHÔNG HỢP LỆ!</span> Mỗi octet chỉ có 8 bit (tối đa <code>255</code>).'
          : isPriv
            ? '<span style="color:#0369a1; font-weight:700;">✓ IPv4 Private (Mạng nội bộ LAN)</span> — Khi ra Internet, Router dùng <b>NAT</b> dịch sang 1 IP Public chung (vd <code>113.190.42.88</code>).'
            : '<span style="color:#065f46; font-weight:700;">✓ IPv4 Public (Định danh toàn cầu)</span> — Có thể định tuyến trực tiếp trên Internet.';
        w2.querySelector("[data-ip-out]").innerHTML = '<p>Địa chỉ hiện tại: <code style="font-size:15px; font-weight:700;">' + ipStr + '</code></p><p style="margin-top:6px;">' + msg + '</p>';
      }
      w2.addEventListener("input", function (e) {
        var inp = e.target.closest("[data-oi]"); if (!inp) return;
        octs[Number(inp.getAttribute("data-oi"))] = Number(inp.value);
        renderIp();
      });
      insertBeforeHeading(hSum, w2);
      renderIp();
    }
  }

  /* ============================================================
     CHƯƠNG 3 — BÀI 03: Giải phẫu URL & Phát hiện Phishing (ch3-03)
     ============================================================ */
  function mountCh3_03(container) {
    var hSum = findHeading(container, /^Tóm tắt/i);
    if (!hSum) return;
    var samples = [
      { label: "URL chính chủ", url: "https://lms.tlu.edu.vn/courses/cse122?tab=quiz" },
      { label: "Bẫy Subdomain giả mạo", url: "https://tlu.edu.vn.verify-account.xyz/login?ref=urgent" },
      { label: "Bẫy sai chính tả (Typosquatting)", url: "http://vcb-digibank-vn.net/xac-nhan-otp" }
    ];
    var curUrl = samples[0].url;
    var w = document.createElement("section");
    w.className = "l1-widget";
    w.innerHTML =
      '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 3.3 &amp; 3.4</p><h4 class="l1-widget__title">Máy giải phẫu URL trực tiếp — Bóc tách Tên miền gốc (Root Domain) chống Phishing</h4></div></div>' +
      '<div class="l1-live-bar">' +
        samples.map(function (s, idx) {
          return '<button type="button" class="l1-tool-btn' + (idx === 0 ? " is-on" : "") + '" data-u-idx="' + idx + '">' + s.label + '</button>';
        }).join("") +
      '</div>' +
      '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif;" data-u-out></div>';

    function render33() {
      var u;
      try { u = new URL(curUrl); } catch (e) { return; }
      var parts = u.hostname.split(".");
      var isVnEdu = u.hostname.endsWith(".edu.vn") || u.hostname.endsWith(".gov.vn") || u.hostname.endsWith(".com.vn");
      var rootLen = isVnEdu && parts.length >= 3 ? 3 : 2;
      var rootDom = parts.slice(-rootLen).join(".");
      var subDom = parts.slice(0, -rootLen).join(".") || "(không có)";
      var suspicious = rootDom !== "tlu.edu.vn" || u.protocol !== "https:";
      w.querySelector("[data-u-out]").innerHTML =
        '<p style="word-break:break-all; margin-bottom:10px;"><code>' + esc(curUrl) + '</code></p>' +
        '<div class="vz-kpi-4">' +
          '<div class="l1-kpi"><span>Giao thức</span><b class="mono" style="color:' + (u.protocol === "https:" ? "#059669" : "#dc2626") + ';">' + esc(u.protocol.replace(":", "").toUpperCase()) + '</b></div>' +
          '<div class="l1-kpi"><span>Subdomain (dễ bị giả)</span><b class="mono">' + esc(subDom) + '</b></div>' +
          '<div class="l1-kpi" style="border-color:' + (suspicious ? "#ef4444; background:#fef2f2" : "#10b981; background:#ecfdf5") + ';"><span>ROOT DOMAIN THẬT</span><b class="mono" style="color:' + (suspicious ? "#b91c1c" : "#065f46") + ';">' + esc(rootDom) + '</b></div>' +
          '<div class="l1-kpi"><span>Path + Query</span><b class="mono" style="font-size:12px;">' + esc(u.pathname + u.search) + '</b></div>' +
        '</div>' +
        '<p class="vz-caption" style="margin-top:8px;">' +
          (suspicious
            ? '⚠ <b>CẢNH BÁO PHISHING!</b> Hãy đọc từ dấu <code>/</code> ngược sang trái: chủ sở hữu thật là <code>' + esc(rootDom) + '</code> chứ không phải trường học/ngân hàng!'
            : '✓ <b>An toàn:</b> Kết nối <code>HTTPS</code> mã hóa và tên miền gốc chính xác là <code>tlu.edu.vn</code>.') +
        '</p>';
    }
    w.addEventListener("click", function (e) {
      var b = e.target.closest("[data-u-idx]"); if (!b) return;
      curUrl = samples[Number(b.getAttribute("data-u-idx"))].url;
      w.querySelectorAll("[data-u-idx]").forEach(function (x) { x.classList.toggle("is-on", x === b); });
      render33();
    });
    insertBeforeHeading(hSum, w);
    render33();
  }

  /* ============================================================
     CHƯƠNG 3 — BÀI 04: HTTP Status Codes & HTTPS/TLS (ch3-04)
     ============================================================ */
  function mountCh3_04(container) {
    var hSum = findHeading(container, /^Tóm tắt/i);
    if (!hSum) return;
    var codes = [
      { code: "200 OK", cls: "ok", req: "GET /bai-hoc/ch3-04", desc: "Thành công! Máy chủ trả về trang bài giảng bình thường." },
      { code: "301 Moved", cls: "info", req: "GET /cu-ky -> /moi", desc: "Chuyển hướng vĩnh viễn sang địa chỉ URL mới." },
      { code: "403 Forbidden", cls: "warn", req: "GET /admin-panel", desc: "Từ chối quyền truy cập — tài khoản sinh viên không đủ quyền mở trang Quản trị." },
      { code: "404 Not Found", cls: "warn", req: "GET /trang-khong-ton-tai", desc: "Không tìm thấy tài nguyên trên máy chủ (sai đường dẫn URL)." },
      { code: "500 Server Error", cls: "err", req: "POST /nop-bai", desc: "Lỗi nội bộ phía máy chủ (Server) — không phải do mạng của người dùng." }
    ];
    var idx = 0, httpsOn = false;
    var w = document.createElement("section");
    w.className = "l1-widget";
    w.innerHTML =
      '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 4.3 &amp; 4.4</p><h4 class="l1-widget__title">Mô phỏng mã trạng thái HTTP &amp; Soi dữ liệu đường truyền HTTP vs HTTPS</h4></div></div>' +
      '<div class="l1-live-bar">' +
        codes.map(function (c, i) { return '<button type="button" class="l1-tool-btn' + (i === 0 ? " is-on" : "") + '" data-hc="' + i + '">' + c.code + '</button>'; }).join("") +
        '<button type="button" class="l1-tool-btn" data-tls>🔒 Bật HTTPS (TLS)</button>' +
      '</div>' +
      '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif; font-size:13px;" data-hc-out></div>';

    function render34() {
      var c = codes[idx];
      w.querySelectorAll("[data-hc]").forEach(function (b, i) { b.classList.toggle("is-on", i === idx); });
      w.querySelector("[data-tls]").classList.toggle("is-on", httpsOn);
      w.querySelector("[data-hc-out]").innerHTML =
        '<p><b>Request:</b> <code>' + c.req + '</code> → <b>Response:</b> <code>' + c.code + '</code></p>' +
        '<p style="margin-top:4px;">' + c.desc + '</p>' +
        '<div style="margin-top:10px; padding:9px 11px; border-radius:8px; background:' + (httpsOn ? "#ecfdf5; border:1px solid #6ee7b7; color:#065f46" : "#fee2e2; border:1px solid #fca5a5; color:#991b1b") + ';">' +
          '<b>Gói tin khi tin tặc nghe lén trên Wi-Fi:</b><br>' +
          (httpsOn
            ? '<code>TLS 1.3 Encrypted: 9f8a4c1e7b2d0a... (Không thể đọc trộm!)</code> ✓'
            : '<code>user=minhan&amp;pass=MatKhau123</code> ⚠ (Lộ sạch dạng văn bản thuần vì dùng HTTP!)') +
        '</div>';
    }
    w.addEventListener("click", function (e) {
      var b = e.target.closest("[data-hc]"); if (b) { idx = Number(b.getAttribute("data-hc")); render34(); return; }
      if (e.target.closest("[data-tls]")) { httpsOn = !httpsOn; render34(); }
    });
    insertBeforeHeading(hSum, w);
    render34();
  }

  /* ============================================================
     CHƯƠNG 3 — BÀI 05: Chẩn đoán mạng & 4 bước khoanh vùng (ch3-05)
     ============================================================ */
  function mountCh3_05(container) {
    var h53 = findHeading(container, /^5\.3\./);
    var hSum = findHeading(container, /^Tóm tắt/i);

    if (h53) {
      var scenarios = {
        ok: { label: "Mạng ổn định", ip: "192.168.1.15 (Gateway 192.168.1.1)", pingGw: "Reply 1ms (0% loss)", pingIp: "Reply from 8.8.8.8: time=14ms", ns: "tlu.edu.vn → 113.160.x.x ✓", tip: "✓ Tất cả 4 tầng kết nối đều thông suốt." },
        dns: { label: "Lỗi DNS (Ping IP được, vào Web lỗi)", ip: "192.168.1.15 (Gateway 192.168.1.1)", pingGw: "Reply 1ms (0% loss)", pingIp: "Reply from 8.8.8.8: time=15ms ✓", ns: "DNS request timed out! ✕", tip: "⚠ Đường truyền Internet bình thường nhưng DNS hỏng → đổi DNS sang 8.8.8.8 hoặc 1.1.1.1!" },
        lan: { label: "Mất kết nối Router nội bộ", ip: "169.254.12.4 (APIPA — không nhận DHCP)", pingGw: "Request timed out! ✕", pingIp: "Destination host unreachable ✕", ns: "Failed ✕", tip: "⚠ Chưa nhận được IP từ Router → kiểm tra cáp mạng / mật khẩu Wi-Fi / khởi động lại Router." }
      };
      var sc = "dns";
      var w = document.createElement("section");
      w.className = "l1-widget";
      w.innerHTML =
        '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 5.2</p><h4 class="l1-widget__title">Phòng giả lập chẩn đoán mạng (ipconfig • ping • nslookup)</h4></div></div>' +
        '<div class="l1-live-bar">' +
          '<button type="button" class="l1-tool-btn" data-sc="ok">Mạng bình thường</button>' +
          '<button type="button" class="l1-tool-btn is-on" data-sc="dns">Kịch bản: Lỗi DNS</button>' +
          '<button type="button" class="l1-tool-btn" data-sc="lan">Kịch bản: Lỗi Router/LAN</button>' +
        '</div>' +
        '<div class="vz-terminal" data-sc-out></div>';

      function render35() {
        var d = scenarios[sc];
        w.querySelectorAll("[data-sc]").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-sc") === sc); });
        w.querySelector("[data-sc-out]").textContent =
          "PS> ipconfig        -> IPv4: " + d.ip + "\n" +
          "PS> ping 192.168.1.1 -> " + d.pingGw + "\n" +
          "PS> ping 8.8.8.8     -> " + d.pingIp + "\n" +
          "PS> nslookup tlu.edu.vn -> " + d.ns + "\n\n" +
          "KẾT LUẬN: " + d.tip;
      }
      w.addEventListener("click", function (e) {
        var b = e.target.closest("[data-sc]"); if (b) { sc = b.getAttribute("data-sc"); render35(); }
      });
      insertBeforeHeading(h53, w);
      render35();
    }

    if (hSum) {
      insertBeforeHeading(hSum, createSortWidget({
        eyebrow: "Trực quan hóa • Mục 5.3",
        title: "Kéo – thả sắp xếp Quy trình 4 bước khoanh vùng sự cố mất mạng",
        initialOrder: [3, 1, 4, 2],
        steps: [
          { id: 1, text: "Kiểm tra tầng vật lý & IP nội bộ (ipconfig, dây mạng, sóng Wi-Fi)" },
          { id: 2, text: "Ping Default Gateway (Router nội bộ 192.168.1.1) kiểm tra mạng LAN" },
          { id: 3, text: "Ping IP công cộng (8.8.8.8) để kiểm tra đường truyền ra Internet từ ISP" },
          { id: 4, text: "Kiểm tra phân giải tên miền DNS (nslookup) nếu ping IP được nhưng không mở được web" }
        ],
        okMsg: "Chuẩn xác! Khoanh vùng từ gần đến xa (Thiết bị → LAN → Internet → DNS) giúp tìm đúng nguyên nhân trong vài chục giây."
      }));
    }
  }

  /* ============================================================
     CHƯƠNG 3 — BÀI 06: Search Operators & Phân quyền Cloud (ch3-06)
     ============================================================ */
  function mountCh3_06(container) {
    var h64 = findHeading(container, /^6\.4\./);
    var hSum = findHeading(container, /^Tóm tắt/i);
    var anchor = h64 || hSum;
    if (!anchor) return;
    var ops = { exact: true, site: true, pdf: true, minus: false };
    var perm = "viewer";
    var w = document.createElement("section");
    w.className = "l1-widget";
    w.innerHTML =
      '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 6.2 &amp; 6.3</p><h4 class="l1-widget__title">Bộ lắp ghép Search Operators học thuật &amp; Mô phỏng phân quyền Cloud</h4></div></div>' +
      '<div class="l1-live-bar">' +
        '<button type="button" class="l1-tool-btn is-on" data-op="exact">"cụm chính xác"</button>' +
        '<button type="button" class="l1-tool-btn is-on" data-op="site">site:edu.vn</button>' +
        '<button type="button" class="l1-tool-btn is-on" data-op="pdf">filetype:pdf</button>' +
        '<button type="button" class="l1-tool-btn" data-op="minus">-quangcao</button>' +
        '<button type="button" class="l1-tool-btn is-on" data-pm="viewer">Quyền: Viewer</button>' +
        '<button type="button" class="l1-tool-btn" data-pm="commenter">Commenter</button>' +
        '<button type="button" class="l1-tool-btn" data-pm="editor">Editor</button>' +
      '</div>' +
      '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif; font-size:13px;" data-c36-out></div>';

    function render36() {
      w.querySelectorAll("[data-op]").forEach(function (b) { b.classList.toggle("is-on", !!ops[b.getAttribute("data-op")]); });
      w.querySelectorAll("[data-pm]").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-pm") === perm); });
      var q = [
        ops.exact ? '"an toàn thông tin"' : 'an toàn thông tin',
        ops.site ? "site:edu.vn" : "",
        ops.pdf ? "filetype:pdf" : "",
        ops.minus ? "-quangcao" : ""
      ].filter(Boolean).join(" ");
      var pDesc = perm === "viewer"
        ? "Chỉ xem & đọc (an toàn nhất khi gửi tài liệu công bố / nộp giảng viên)."
        : perm === "commenter"
          ? "Được xem & ghi nhận xét lề, KHÔNG sửa trực tiếp nội dung gốc (tốt cho phản biện nhóm)."
          : "Toàn quyền chỉnh sửa & xóa nội dung (chỉ cấp cho thành viên cùng soạn thảo).";
      w.querySelector("[data-c36-out]").innerHTML =
        '<p><b>Câu truy vấn Google học thuật:</b> <code>' + esc(q) + '</code></p>' +
        '<p style="margin-top:8px;"><b>Quyền chia sẻ Cloud đang chọn (' + perm.toUpperCase() + '):</b> ' + pDesc + '</p>';
    }
    w.addEventListener("click", function (e) {
      var o = e.target.closest("[data-op]"); if (o) { var k = o.getAttribute("data-op"); ops[k] = !ops[k]; render36(); return; }
      var p = e.target.closest("[data-pm]"); if (p) { perm = p.getAttribute("data-pm"); render36(); }
    });
    insertBeforeHeading(anchor, w);
    render36();
  }

  /* ============================================================
     CHƯƠNG 3 — BÀI 07: Chuẩn hóa Email công sở số (ch3-07)
     ============================================================ */
  function mountCh3_07(container) {
    var h72 = findHeading(container, /^7\.2\./);
    var hSum = findHeading(container, /^Tóm tắt/i);
    var anchor = h72 || hSum;
    if (!anchor) return;
    var st = { subj: false, bcc: false, greet: false, attach: false, sign: false };
    var w = document.createElement("section");
    w.className = "l1-widget";
    w.innerHTML =
      '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Trực quan hóa • Mục 7.1</p><h4 class="l1-widget__title">Chỉnh trực tiếp bức Email học thuật đạt chuẩn 5/5</h4></div><span class="badge badge--info" data-e37-b>0/5 chuẩn</span></div>' +
      '<div class="l1-live-bar">' +
        '<button type="button" class="l1-tool-btn" data-e37="subj">Tiêu đề [CSE122.01] rõ ràng</button>' +
        '<button type="button" class="l1-tool-btn" data-e37="bcc">Dùng BCC ẩn danh sách 40 SV</button>' +
        '<button type="button" class="l1-tool-btn" data-e37="greet">Lời chào trang trọng</button>' +
        '<button type="button" class="l1-tool-btn" data-e37="attach">Đặt tên tệp chuẩn &amp; đính kèm</button>' +
        '<button type="button" class="l1-tool-btn" data-e37="sign">Chữ ký đầy đủ MSSV</button>' +
      '</div>' +
      '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif; font-size:13px; line-height:1.6;" data-e37-out></div>';

    function render37() {
      var sc = Object.keys(st).filter(function (k) { return st[k]; }).length;
      var b = w.querySelector("[data-e37-b]");
      b.textContent = sc + "/5 chuẩn";
      b.className = "badge " + (sc === 5 ? "badge--success" : "badge--info");
      w.querySelectorAll("[data-e37]").forEach(function (btn) { btn.classList.toggle("is-on", !!st[btn.getAttribute("data-e37")]); });
      w.querySelector("[data-e37-out]").innerHTML =
        '<div><b>' + (st.bcc ? "BCC" : "CC (Lộ 40 email!)") + ':</b> danh-sach-40-sv@example.com</div>' +
        '<div><b>Subject:</b> ' + (st.subj ? "[CSE122.01] Nộp báo cáo thực hành Chương 3 — Nguyễn Minh An" : "<i style='color:#b91c1c;'>(Không có tiêu đề / gui bai ạ)</i>") + '</div>' +
        '<hr style="margin:8px 0; border:0; border-top:1px dashed #cbd5e1;">' +
        '<p>' + (st.greet ? "Kính gửi cô Trần Thu Hà," : "<i style='color:#b91c1c;'>Cô ơi em gửi bài nhé</i>") + '</p>' +
        '<p style="margin-top:4px;">Em xin gửi báo cáo thực hành đúng hạn theo yêu cầu học phần.</p>' +
        '<p style="margin-top:6px;"><b>Đính kèm:</b> ' + (st.attach ? "<code>CSE12201_NguyenMinhAn_BaoCaoCh3.pdf</code> ✓" : "<i style='color:#b91c1c;'>(Quên đính kèm tệp hoặc đặt tên final_v2_ok.docx)</i>") + '</p>' +
        (st.sign ? '<p style="margin-top:6px; color:#334155;">Trân trọng,<br><b>Nguyễn Minh An</b> • MSSV: CSE12201 • Lớp: CSE122.01</p>' : '<p style="margin-top:6px; color:#b91c1c;"><i>(Thiếu chữ ký định danh người gửi)</i></p>');
    }
    w.addEventListener("click", function (e) {
      var b = e.target.closest("[data-e37]"); if (b) { var k = b.getAttribute("data-e37"); st[k] = !st[k]; render37(); }
    });
    insertBeforeHeading(anchor, w);
    render37();
  }

  function mount(container, lesson) {
    if (!container || !lesson) return;
    var id = String(lesson.id || "");
    if (id === "ch2-01") mountCh2_01(container);
    else if (id === "ch2-02") mountCh2_02(container);
    else if (id === "ch2-03") mountCh2_03(container);
    else if (id === "ch2-04") mountCh2_04(container);
    else if (id === "ch2-05") mountCh2_05(container);
    else if (id === "ch2-06") mountCh2_06(container);
    else if (id === "ch3-01") mountCh3_01(container);
    else if (id === "ch3-02") mountCh3_02(container);
    else if (id === "ch3-03") mountCh3_03(container);
    else if (id === "ch3-04") mountCh3_04(container);
    else if (id === "ch3-05") mountCh3_05(container);
    else if (id === "ch3-06") mountCh3_06(container);
    else if (id === "ch3-07") mountCh3_07(container);
  }

  global.THPCh23Widgets = { mount: mount };
})(window);
