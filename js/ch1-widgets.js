/* ============================================================
   TinHocPortal — ch1-widgets.js (THPCh1Widgets)
   Bộ widget tương tác trực tiếp (sắp xếp, nhập thông số, bấm thử)
   cho trọn bộ 12 bài học Chương 1 (ch1-01 -> ch1-12)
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

  /* Helper dùng chung: Tạo khối kéo-thả sắp xếp bước */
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
        if (order.every(function (id, idx) { return id === idx + 1; })) {
          toast("Chính xác!", cfg.title);
        }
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
     BÀI 02: Làm việc với bảng biểu (ch1-02)
     ============================================================ */
  function mountCh1_02(container) {
    var h24 = findHeading(container, /^2\.4\./);
    var h25 = findHeading(container, /^2\.5\./);
    if (h24) {
      var st = { autofit: "window", alignH: "left", alignV: "middle", padPx: 6, border: "all", shade: false, repeatHdr: false };
      var w = document.createElement("section");
      w.className = "l1-widget";
      w.innerHTML =
        '<div class="l1-widget__head">' +
          '<div>' +
            '<p class="l1-widget__eyebrow">Thực hành tương tác • Mục 2.2 &amp; 2.3</p>' +
            '<h4 class="l1-widget__title">Chỉnh trực tiếp Bảng biểu: AutoFit, Căn 9 hướng, Cell Margins, Viền &amp; Màu nền</h4>' +
            '<p class="l1-widget__sub">Thay đổi từng thông số bên dưới để quan sát bảng biểu thay đổi ngay lập tức (kể cả chế độ Bảng ẩn viền).</p>' +
          '</div>' +
          '<div class="l1-widget__head-right">' +
            '<button type="button" class="btn btn--secondary btn--sm" data-t-reset>Đặt lại</button>' +
          '</div>' +
        '</div>' +
        '<div class="l1-live-bar">' +
          '<button type="button" class="l1-tool-btn is-on" data-t-af="window">AutoFit Window (100%)</button>' +
          '<button type="button" class="l1-tool-btn" data-t-af="contents">AutoFit Contents</button>' +
          '<button type="button" class="l1-tool-btn is-on" data-t-bd="all">All Borders</button>' +
          '<button type="button" class="l1-tool-btn" data-t-bd="horiz">Viền ngang (APA)</button>' +
          '<button type="button" class="l1-tool-btn" data-t-bd="none">Ẩn viền (No Border)</button>' +
          '<button type="button" class="l1-tool-btn" data-t-toggle="shade">Tô Shading tiêu đề</button>' +
          '<button type="button" class="l1-tool-btn" data-t-toggle="repeatHdr">Repeat Header Rows</button>' +
        '</div>' +
        '<div class="l1-controls-grid">' +
          '<div class="l1-ctrl">' +
            '<div class="l1-ctrl__head"><span>Căn ngang ô</span><span class="l1-ctrl__val" data-tv="alignH">Left</span></div>' +
            '<select data-t-in="alignH" aria-label="Căn ngang ô"><option value="left">Trái (Left)</option><option value="center">Giữa (Center)</option><option value="right">Phải (Right)</option></select>' +
          '</div>' +
          '<div class="l1-ctrl">' +
            '<div class="l1-ctrl__head"><span>Căn dọc ô</span><span class="l1-ctrl__val" data-tv="alignV">Middle</span></div>' +
            '<select data-t-in="alignV" aria-label="Căn dọc ô"><option value="top">Trên (Top)</option><option value="middle" selected>Giữa (Middle)</option><option value="bottom">Dưới (Bottom)</option></select>' +
          '</div>' +
          '<div class="l1-ctrl">' +
            '<div class="l1-ctrl__head"><span>Khoảng đệm ô (Cell Margins)</span><span class="l1-ctrl__val" data-tv="padPx">6 px</span></div>' +
            '<input type="number" required min="2" max="18" step="2" value="6" data-t-in="padPx" aria-label="Khoảng đệm ô">' +
          '</div>' +
        '</div>' +
        '<div class="l1-paper" style="overflow-x:auto;">' +
          '<p style="font-size:11px; color:#64748b; margin:0 0 6px; font-weight:700;">Trang 1</p>' +
          '<table class="l1-demo-tbl" data-t-tbl>' +
            '<thead><tr><th>Mã môn</th><th>Tên học phần</th><th>Tín chỉ</th><th>Điểm TB</th></tr></thead>' +
            '<tbody>' +
              '<tr><td>CSE122</td><td>Tin học đại cương</td><td>3</td><td>8.8</td></tr>' +
              '<tr><td>MAT101</td><td>Giải tích 1</td><td>3</td><td>8.2</td></tr>' +
            '</tbody>' +
          '</table>' +
          '<div style="border-top:2px dashed #94a3b8; margin:10px 0 6px; padding-top:6px; font-size:11px; color:#64748b; font-weight:700;">— Ngắt sang Trang 2 (bảng dài nhiều trang) —</div>' +
          '<table class="l1-demo-tbl" data-t-tbl2>' +
            '<thead data-t-repeat-hdr hidden><tr><th>Mã môn</th><th>Tên học phần</th><th>Tín chỉ</th><th>Điểm TB</th></tr></thead>' +
            '<tbody>' +
              '<tr><td>ENG102</td><td>Tiếng Anh học thuật</td><td>4</td><td>9.0</td></tr>' +
              '<tr><td>PHY101</td><td>Vật lý đại cương</td><td>3</td><td>8.5</td></tr>' +
            '</tbody>' +
          '</table>' +
          '<p data-t-repeat-note style="font-family:\'Segoe UI\',sans-serif; font-size:12px; color:#0369a1; margin-top:8px;" hidden>✓ Repeat Header Rows đang bật: hàng tiêu đề tự động lặp lại ở đầu Trang 2!</p>' +
        '</div>';

      function sync() {
        var tbls = w.querySelectorAll("[data-t-tbl], [data-t-tbl2]");
        tbls.forEach(function (tbl) {
          tbl.style.width = st.autofit === "window" ? "100%" : "auto";
          tbl.className = "l1-demo-tbl is-bd-" + st.border + (st.shade ? " is-shaded" : "");
          tbl.querySelectorAll("th, td").forEach(function (c) {
            c.style.padding = st.padPx + "px " + Math.round(st.padPx * 1.4) + "px";
            c.style.textAlign = st.alignH;
            c.style.verticalAlign = st.alignV;
            c.style.height = "38px";
          });
        });
        var repHdr = w.querySelector("[data-t-repeat-hdr]");
        if (repHdr) repHdr.hidden = !st.repeatHdr;
        w.querySelector('[data-tv="alignH"]').textContent = st.alignH;
        w.querySelector('[data-tv="alignV"]').textContent = st.alignV;
        w.querySelector('[data-tv="padPx"]').textContent = st.padPx + " px";
        w.querySelector('[data-t-in="alignH"]').value = st.alignH;
        w.querySelector('[data-t-in="alignV"]').value = st.alignV;
        w.querySelector('[data-t-in="padPx"]').value = String(st.padPx);
        w.querySelectorAll("[data-t-af]").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-t-af") === st.autofit); });
        w.querySelectorAll("[data-t-bd]").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-t-bd") === st.border); });
        w.querySelectorAll("[data-t-toggle]").forEach(function (b) { b.classList.toggle("is-on", !!st[b.getAttribute("data-t-toggle")]); });
        w.querySelector("[data-t-repeat-note]").hidden = !st.repeatHdr;
      }

      w.addEventListener("click", function (e) {
        if (e.target.closest("[data-t-reset]")) { st = { autofit: "window", alignH: "left", alignV: "middle", padPx: 6, border: "all", shade: false, repeatHdr: false }; sync(); return; }
        var af = e.target.closest("[data-t-af]"); if (af) { st.autofit = af.getAttribute("data-t-af"); sync(); return; }
        var bd = e.target.closest("[data-t-bd]"); if (bd) { st.border = bd.getAttribute("data-t-bd"); sync(); return; }
        var tg = e.target.closest("[data-t-toggle]"); if (tg) { var k = tg.getAttribute("data-t-toggle"); st[k] = !st[k]; sync(); }
      });
      w.addEventListener("input", function (e) {
        var inp = e.target.closest("[data-t-in]"); if (!inp) return;
        var k = inp.getAttribute("data-t-in");
        if (!inp.validity.valid) return;
        st[k] = k === "padPx" ? inp.valueAsNumber : inp.value;
        sync();
      });
      insertBeforeHeading(h24, w);
      sync();
    }

    if (h25) {
      insertBeforeHeading(h25, createSortWidget({
        eyebrow: "Thực hành tương tác • Mục 2.4",
        title: "Kéo – thả sắp xếp 4 bước xử lý bảng dài chuyên nghiệp",
        initialOrder: [4, 2, 1, 3],
        steps: [
          { id: 1, text: "Bôi đen dòng tiêu đề đầu tiên của bảng dài" },
          { id: 2, text: "Vào Table Layout → bật Repeat Header Rows để tự lặp tiêu đề sang trang mới" },
          { id: 3, text: "Bôi đen toàn bộ bảng → mở Table Properties → thẻ Row" },
          { id: 4, text: "Bỏ tích \"Allow row to break across pages\" để không bị xé đôi một hàng qua 2 trang" }
        ],
        okMsg: "Chuẩn xác! Kết hợp Repeat Header Rows và bỏ tích Allow row to break giúp bảng dài nhiều trang luôn gọn gàng."
      }));
    }
  }

  /* ============================================================
     BÀI 03: Tạo mục lục tự động (ch1-03)
     ============================================================ */
  function mountCh1_03(container) {
    var h35 = findHeading(container, /^3\.5\./);
    if (!h35) return;

    var lines = [
      { id: 0, text: "Chương 1: Tổng quan đề tài", style: "normal" },
      { id: 1, text: "Bối cảnh thực tế và lý do chọn đề tài", style: "normal" },
      { id: 2, text: "Mục tiêu và phạm vi nghiên cứu", style: "normal" },
      { id: 3, text: "Chương 2: Giải pháp và kết quả thực nghiệm", style: "normal" },
      { id: 4, text: "Phân tích kết quả thu được", style: "normal" }
    ];
    var multiOn = false;
    var secBreakOn = false;

    var w = document.createElement("section");
    w.className = "l1-widget";
    w.innerHTML =
      '<div class="l1-widget__head">' +
        '<div>' +
          '<p class="l1-widget__eyebrow">Thực hành tương tác • Mục 3.1 – 3.4</p>' +
          '<h4 class="l1-widget__title">Gán Heading Styles, bật Multilevel List &amp; xem Mục lục tự động sinh ra tức thì</h4>' +
          '<p class="l1-widget__sub">Chọn cấp độ Heading 1 / Heading 2 cho từng dòng bên trái, bật đánh số đa cấp và Section Break để quan sát Mục lục bên phải tự cập nhật.</p>' +
        '</div>' +
        '<div class="l1-widget__head-right">' +
          '<button type="button" class="btn btn--secondary btn--sm" data-c3-auto>Gán chuẩn mẫu</button>' +
          '<button type="button" class="btn btn--secondary btn--sm" data-c3-reset>Đặt lại</button>' +
        '</div>' +
      '</div>' +
      '<div class="l1-live-bar">' +
        '<button type="button" class="l1-tool-btn" data-c3-multi>Đánh số đa cấp (1. / 1.1.)</button>' +
        '<button type="button" class="l1-tool-btn" data-c3-sec>Section Break (La Mã i → Ả Rập 1)</button>' +
      '</div>' +
      '<div class="l1-split-2">' +
        '<div class="l1-paper" data-c3-doc></div>' +
        '<div class="l1-paper" style="background:#f8fafc;" data-c3-toc></div>' +
      '</div>';

    function render() {
      var docEl = w.querySelector("[data-c3-doc]");
      var tocEl = w.querySelector("[data-c3-toc]");
      w.querySelector("[data-c3-multi]").classList.toggle("is-on", multiOn);
      w.querySelector("[data-c3-sec]").classList.toggle("is-on", secBreakOn);

      var c1 = 0, c2 = 0;
      var computed = lines.map(function (ln, idx) {
        var prefix = "";
        if (multiOn && ln.style === "h1") { c1++; c2 = 0; prefix = c1 + ". "; }
        else if (multiOn && ln.style === "h2") { if (!c1) c1 = 1; c2++; prefix = c1 + "." + c2 + ". "; }
        return { idx: idx, text: prefix + ln.text, style: ln.style, page: idx < 3 ? 1 : 2 };
      });

      docEl.innerHTML =
        '<div style="font-family:\'Segoe UI\',sans-serif; font-size:11.5px; color:#64748b; margin-bottom:8px;"><b>1. Gán Style cho các đề mục trong tài liệu:</b></div>' +
        computed.map(function (it) {
          var stCss = it.style === "h1" ? "font-weight:700; color:#1e3a8a; font-size:15.5px;" : it.style === "h2" ? "font-weight:700; color:#0369a1; padding-left:12px;" : "color:#475569;";
          return (
            '<div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 0; border-bottom:1px dashed #e2e8f0;">' +
              '<span style="' + stCss + '">' + esc(it.text) + '</span>' +
              '<select data-c3-st="' + it.idx + '" style="font-family:\'Segoe UI\',sans-serif; font-size:11.5px; height:26px; border:1px solid #cbd5e1; border-radius:5px; padding:0 5px;">' +
                '<option value="normal"' + (it.style === "normal" ? " selected" : "") + '>Normal</option>' +
                '<option value="h1"' + (it.style === "h1" ? " selected" : "") + '>Heading 1</option>' +
                '<option value="h2"' + (it.style === "h2" ? " selected" : "") + '>Heading 2</option>' +
              '</select>' +
            '</div>'
          );
        }).join("");

      var hs = computed.filter(function (x) { return x.style !== "normal"; });
      tocEl.innerHTML =
        '<div style="font-family:\'Segoe UI\',sans-serif; font-size:11.5px; color:#0369a1; font-weight:700; margin-bottom:8px;">2. MỤC LỤC TỰ ĐỘNG (' + (secBreakOn ? "Trang i — Section 1" : "Chưa tách Section") + ')</div>' +
        (hs.length
          ? hs.map(function (h) {
              var pad = h.style === "h2" ? "padding-left:18px;" : "font-weight:700;";
              var pg = secBreakOn ? String(h.page) : String(h.page + 1);
              return '<div style="display:flex; align-items:baseline; gap:6px; padding:3px 0;' + pad + '"><span>' + esc(h.text) + '</span><span style="flex:1; border-bottom:1px dotted #94a3b8;"></span><span>' + pg + '</span></div>';
            }).join("")
          : '<p style="font-family:\'Segoe UI\',sans-serif; font-size:12.5px; color:#64748b;">Chưa có mục nào! Hãy đổi ít nhất 1 dòng bên trái từ <b>Normal</b> sang <b>Heading 1 / Heading 2</b>.</p>');
    }

    w.addEventListener("change", function (e) {
      var s = e.target.closest("[data-c3-st]"); if (!s) return;
      lines[Number(s.getAttribute("data-c3-st"))].style = s.value;
      render();
    });
    w.addEventListener("click", function (e) {
      if (e.target.closest("[data-c3-multi]")) { multiOn = !multiOn; render(); return; }
      if (e.target.closest("[data-c3-sec]")) { secBreakOn = !secBreakOn; render(); return; }
      if (e.target.closest("[data-c3-auto]")) {
        lines[0].style = "h1"; lines[1].style = "h2"; lines[2].style = "h2"; lines[3].style = "h1"; lines[4].style = "h2";
        multiOn = true; secBreakOn = true; render();
        toast("Đã sinh Mục lục chuẩn!", "Heading 1/2 + Multilevel List + Section Break.");
        return;
      }
      if (e.target.closest("[data-c3-reset]")) {
        lines.forEach(function (l) { l.style = "normal"; }); multiOn = false; secBreakOn = false; render();
      }
    });
    insertBeforeHeading(h35, w);
    render();
  }

  /* ============================================================
     BÀI 04: Mail Merge thư mời hàng loạt (ch1-04)
     ============================================================ */
  function mountCh1_04(container) {
    var h43 = findHeading(container, /^4\.3\./);
    var h44 = findHeading(container, /^4\.4\./);

    if (h43) {
      insertBeforeHeading(h43, createSortWidget({
        eyebrow: "Thực hành tương tác • Mục 4.2",
        title: "Kéo – thả sắp xếp đúng 6 bước trộn thư Mail Merge",
        initialOrder: [2, 5, 1, 4, 6, 3],
        steps: [
          { id: 1, text: "Start Mail Merge → chọn Letters (tạo khung thư mẫu)" },
          { id: 2, text: "Select Recipients → Use an Existing List... (kết nối file Excel chuẩn)" },
          { id: 3, text: "Insert Merge Field (chèn các trường «HoTen», «MSSV», «Lop»...)" },
          { id: 4, text: "Bổ sung Formatting Switches (\\@ \"dd/MM/yyyy\", \\# \"#,##0\") nếu có ngày/số" },
          { id: 5, text: "Preview Results (duyệt kiểm tra từng bản ghi trước khi xuất)" },
          { id: 6, text: "Finish & Merge → Edit Individual Documents / Print Documents" }
        ],
        okMsg: "Tuyệt vời! Bạn đã nắm vững trọn vẹn quy trình 6 bước Mail Merge trên thẻ Mailings."
      }));
    }

    if (h44) {
      var recs = [
        { HoTen: "Nguyễn Minh An", MSSV: "2451060101", Lop: "CSE122.01", NgaySinh: "2006-05-14", HocBong: 3500000 },
        { HoTen: "Trần Bảo Ngọc",  MSSV: "2451060118", Lop: "CSE122.01", NgaySinh: "2006-09-22", HocBong: 4200000 },
        { HoTen: "Lê Hoàng Nam",   MSSV: "2451060205", Lop: "CSE122.02", NgaySinh: "2006-01-08", HocBong: 2800000 }
      ];
      var preview = false, idx = 0, swDate = false, swNum = false;
      var w = document.createElement("section");
      w.className = "l1-widget";
      w.innerHTML =
        '<div class="l1-widget__head">' +
          '<div>' +
            '<p class="l1-widget__eyebrow">Thực hành tương tác • Mục 4.3</p>' +
            '<h4 class="l1-widget__title">Thử Preview Results &amp; Formatting Switches (Ngày tháng và Số tiền)</h4>' +
            '<p class="l1-widget__sub">Bật Preview Results để xem dữ liệu thô từ Excel, sau đó bật 2 công tắc Switch để sửa lỗi ngược ngày tháng &amp; dính chữ số.</p>' +
          '</div>' +
          '<div class="l1-widget__head-right">' +
            '<button type="button" class="btn btn--secondary btn--sm" data-m-prev>◀</button>' +
            '<span class="badge badge--info" data-m-idx>1 / 3</span>' +
            '<button type="button" class="btn btn--secondary btn--sm" data-m-next>▶</button>' +
          '</div>' +
        '</div>' +
        '<div class="l1-live-bar">' +
          '<button type="button" class="l1-tool-btn" data-m-toggle="preview">👁 Preview Results</button>' +
          '<button type="button" class="l1-tool-btn" data-m-toggle="swDate">Switch \\@ "dd/MM/yyyy"</button>' +
          '<button type="button" class="l1-tool-btn" data-m-toggle="swNum">Switch \\# "#,##0"</button>' +
        '</div>' +
        '<div class="l1-paper" data-m-letter></div>';

      function render() {
        var r = recs[idx];
        var dVal = swDate ? r.NgaySinh.split("-").reverse().join("/") : r.NgaySinh;
        var nVal = swNum ? (r.HocBong.toLocaleString("en-US") + " VNĐ") : String(r.HocBong);
        function pill(name, val, warn) {
          var bg = !preview ? "#e0f2fe; color:#0369a1" : (warn ? "#fee2e2; color:#b91c1c" : "#dcfce7; color:#166534");
          return '<span style="background:' + bg + '; padding:1px 6px; border-radius:4px; font-weight:700;">' + esc(preview ? val : ("«" + name + "»")) + '</span>';
        }
        w.querySelector("[data-m-idx]").textContent = (idx + 1) + " / " + recs.length;
        w.querySelector('[data-m-toggle="preview"]').classList.toggle("is-on", preview);
        w.querySelector('[data-m-toggle="swDate"]').classList.toggle("is-on", swDate);
        w.querySelector('[data-m-toggle="swNum"]').classList.toggle("is-on", swNum);
        w.querySelector("[data-m-letter]").innerHTML =
          '<p style="text-align:center; font-weight:700; margin-bottom:8px;">THƯ MỜI NHẬN HỌC BỔNG HỌC KỲ</p>' +
          '<p>Kính gửi sinh viên: ' + pill("HoTen", r.HoTen, false) + ' (MSSV: ' + pill("MSSV", r.MSSV, false) + ' • Lớp: ' + pill("Lop", r.Lop, false) + ')</p>' +
          '<p style="margin-top:6px;">Ngày sinh: ' + pill(swDate ? 'NgaySinh \\@ "dd/MM/yyyy"' : "NgaySinh", dVal, !swDate) + ' — Mức học bổng: ' + pill(swNum ? 'HocBong \\# "#,##0"' : "HocBong", nVal, !swNum) + '</p>';
      }

      w.addEventListener("click", function (e) {
        if (e.target.closest("[data-m-prev]")) { idx = (idx - 1 + recs.length) % recs.length; preview = true; render(); return; }
        if (e.target.closest("[data-m-next]")) { idx = (idx + 1) % recs.length; preview = true; render(); return; }
        var tg = e.target.closest("[data-m-toggle]");
        if (tg) {
          var k = tg.getAttribute("data-m-toggle");
          if (k === "preview") preview = !preview;
          else if (k === "swDate") swDate = !swDate;
          else if (k === "swNum") swNum = !swNum;
          render();
        }
      });
      insertBeforeHeading(h44, w);
      render();
    }
  }

  /* ============================================================
     BÀI 05: Địa chỉ ô và hàm tính toán cơ bản (ch1-05)
     ============================================================ */
  function mountCh1_05(container) {
    var h53 = findHeading(container, /^5\.3\./);
    var h54 = findHeading(container, /^5\.4\./);

    if (h53) {
      var f4Modes = ["C2", "$C$2", "C$2", "$C2"];
      var f4Idx = 0;
      var w = document.createElement("section");
      w.className = "l1-widget";
      w.innerHTML =
        '<div class="l1-widget__head">' +
          '<div>' +
            '<p class="l1-widget__eyebrow">Thực hành tương tác • Mục 5.2</p>' +
            '<h4 class="l1-widget__title">Mô phỏng phím F4 — Thấy rõ lỗi sai khi quên cố định địa chỉ ($) lúc kéo công thức</h4>' +
            '<p class="l1-widget__sub">Tỷ giá USD nằm cố định tại ô <code>C2 = 25,000</code>. Bấm <b>Nhấn F4</b> để đổi loại địa chỉ rồi xem kết quả khi sao chép công thức xuống dòng 3, 4, 5!</p>' +
          '</div>' +
          '<button type="button" class="btn btn--primary btn--sm" data-f4-btn>Nhấn phím F4 (Đổi $)</button>' +
        '</div>' +
        '<div class="l1-paper" style="overflow-x:auto;" data-f4-tbl></div>';

      function render() {
        var ref = f4Modes[f4Idx];
        var fixedRow = ref.indexOf("$2") !== -1;
        var rows = [
          { row: 2, item: "USB 64GB", usd: 10, cVal: 25000 },
          { row: 3, item: "Chuột không dây", usd: 20, cVal: 0 },
          { row: 4, item: "Bàn phím cơ", usd: 50, cVal: 0 }
        ];
        w.querySelector("[data-f4-btn]").textContent = "Nhấn F4 → Đang là: " + ref;
        w.querySelector("[data-f4-tbl]").innerHTML =
          '<p style="font-family:\'Segoe UI\',sans-serif; font-size:12.5px; margin-bottom:8px;">Công thức tại <b>D2</b>: <code>=B2*' + ref + '</code> → Kéo Fill Handle xuống D3, D4:</p>' +
          '<table class="l1-demo-tbl is-bd-all is-shaded">' +
            '<thead><tr><th>Dòng</th><th>A (Sản phẩm)</th><th>B (Giá USD)</th><th>C (Tỷ giá ở C2)</th><th>D (Thành tiền VNĐ)</th></tr></thead>' +
            '<tbody>' +
              rows.map(function (r) {
                var usedRef = fixedRow ? ref : ref.replace("2", String(r.row));
                var mult = fixedRow ? 25000 : r.cVal;
                var val = r.usd * mult;
                var bad = !fixedRow && r.row > 2;
                return '<tr><td><b>' + r.row + '</b></td><td>' + r.item + '</td><td>' + r.usd + '</td><td>' + (r.row === 2 ? "<b>25,000</b>" : "<i>(ô trống = 0)</i>") + '</td><td style="' + (bad ? "background:#fee2e2; color:#b91c1c; font-weight:700;" : "background:#ecfdf5; color:#065f46; font-weight:700;") + '"><code>=B' + r.row + '*' + usedRef + '</code> → ' + val.toLocaleString("en-US") + (bad ? " (SAI!)" : " ✓") + '</td></tr>';
              }).join("") +
            '</tbody>' +
          '</table>';
      }
      w.querySelector("[data-f4-btn]").addEventListener("click", function () { f4Idx = (f4Idx + 1) % f4Modes.length; render(); });
      insertBeforeHeading(h53, w);
      render();
    }

    if (h54) {
      var scores = [8.5, 7.2, 9.4, 6.8];
      var roundDigits = 1;
      var w2 = document.createElement("section");
      w2.className = "l1-widget";
      w2.innerHTML =
        '<div class="l1-widget__head">' +
          '<div>' +
            '<p class="l1-widget__eyebrow">Thực hành tương tác • Mục 5.3</p>' +
            '<h4 class="l1-widget__title">Thử thay đổi số liệu → xem SUM, AVERAGE, MAX, MIN, ROUND tính tức thì</h4>' +
          '</div>' +
        '</div>' +
        '<div class="l1-controls-grid">' +
          scores.map(function (v, i) {
            return '<div class="l1-ctrl"><div class="l1-ctrl__head"><span>Điểm B' + (i + 2) + '</span><span class="l1-ctrl__val" data-s5v="' + i + '">' + v.toFixed(1) + '</span></div><input type="number" required min="0" max="10" step="0.1" aria-label="Điểm B' + (i + 2) + '" value="' + v + '" data-s5i="' + i + '"></div>';
          }).join("") +
          '<div class="l1-ctrl"><div class="l1-ctrl__head"><span>ROUND chữ số</span><span class="l1-ctrl__val" data-s5r>1</span></div><input type="number" required min="0" max="2" step="1" value="1" aria-label="Số chữ số làm tròn" data-s5ri></div>' +
        '</div>' +
        '<div class="l1-goals" data-s5-out></div>';

      function sync5() {
        var sum = scores.reduce(function (a, b) { return a + b; }, 0);
        var avg = sum / scores.length;
        var mx = Math.max.apply(null, scores);
        var mn = Math.min.apply(null, scores);
        var factor = Math.pow(10, roundDigits);
        var rnd = Math.round(avg * factor) / factor;
        scores.forEach(function (v, i) { w2.querySelector('[data-s5v="' + i + '"]').textContent = v.toFixed(1); });
        w2.querySelector("[data-s5r]").textContent = String(roundDigits);
        w2.querySelector("[data-s5-out]").innerHTML =
          '<span class="l1-goal is-done">SUM = ' + sum.toFixed(1) + '</span>' +
          '<span class="l1-goal is-done">AVERAGE = ' + avg.toFixed(3) + '</span>' +
          '<span class="l1-goal is-done">ROUND(AVG, ' + roundDigits + ') = ' + rnd.toFixed(roundDigits) + '</span>' +
          '<span class="l1-goal is-done">MAX = ' + mx.toFixed(1) + '</span>' +
          '<span class="l1-goal is-done">MIN = ' + mn.toFixed(1) + '</span>';
      }
      w2.addEventListener("input", function (e) {
        if (!e.target.validity.valid) return;
        if (e.target.matches("[data-s5i]")) { scores[Number(e.target.getAttribute("data-s5i"))] = parseFloat(e.target.value); sync5(); }
        else if (e.target.matches("[data-s5ri]")) { roundDigits = Number(e.target.value); sync5(); }
      });
      insertBeforeHeading(h54, w2);
      sync5();
    }
  }

  /* ============================================================
     BÀI 06: Hàm điều kiện & Tra cứu (ch1-06)
     ============================================================ */
  function mountCh1_06(container) {
    var h63 = findHeading(container, /^6\.3\./);
    var h65 = findHeading(container, /^6\.5\./);

    if (h63) {
      var diem = 7.5, nghi = 1;
      var w = document.createElement("section");
      w.className = "l1-widget";
      w.innerHTML =
        '<div class="l1-widget__head">' +
          '<div>' +
            '<p class="l1-widget__eyebrow">Thực hành tương tác • Mục 6.1</p>' +
            '<h4 class="l1-widget__title">Đổi điểm và số buổi nghỉ → xem hàm IF + AND phân nhánh tức thì</h4>' +
          '</div>' +
        '</div>' +
        '<div class="l1-controls-grid">' +
          '<div class="l1-ctrl"><div class="l1-ctrl__head"><span>Điểm TB (B2)</span><span class="l1-ctrl__val" data-c6d>7.5</span></div><input type="number" required min="0" max="10" step="0.1" value="7.5" data-c6di aria-label="Điểm trung bình B2"></div>' +
          '<div class="l1-ctrl"><div class="l1-ctrl__head"><span>Số buổi nghỉ (C2)</span><span class="l1-ctrl__val" data-c6n>1 buổi</span></div><input type="number" required min="0" max="6" step="1" value="1" data-c6ni aria-label="Số buổi nghỉ C2"></div>' +
        '</div>' +
        '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif; font-size:13.5px;" data-c6-out></div>';

      function sync6() {
        var pass = diem >= 5 && nghi <= 3;
        var rank = !pass ? "Học lại (Không đạt điều kiện)" : diem >= 8.5 ? "Giỏi / Xuất sắc" : diem >= 7.0 ? "Khá" : "Trung bình (Đạt)";
        w.querySelector("[data-c6d]").textContent = diem.toFixed(1);
        w.querySelector("[data-c6n]").textContent = nghi + " buổi";
        w.querySelector("[data-c6-out]").innerHTML =
          '<p><code>=IF(AND(B2>=5, C2<=3), IF(B2>=8.5,"Giỏi", IF(B2>=7,"Khá","Đạt")), "Học lại")</code></p>' +
          '<p style="margin-top:8px;">Điều kiện <code>AND(' + diem.toFixed(1) + '>=5, ' + nghi + '<=3)</code> = <b style="color:' + (pass ? "#059669" : "#dc2626") + ';">' + (pass ? "TRUE" : "FALSE") + '</b> → Kết quả: <b>' + rank + '</b></p>';
      }
      w.addEventListener("input", function (e) {
        if (!e.target.validity.valid) return;
        if (e.target.matches("[data-c6di]")) { diem = parseFloat(e.target.value); sync6(); }
        else if (e.target.matches("[data-c6ni]")) { nghi = Number(e.target.value); sync6(); }
      });
      insertBeforeHeading(h63, w);
      sync6();
    }

    if (h65) {
      var catalog = { SP01: { ten: "Laptop văn phòng", gia: "15,500,000 đ" }, SP02: { ten: "Chuột không dây", gia: "350,000 đ" }, SP03: { ten: "Màn hình 24 inch", gia: "3,200,000 đ" } };
      var code = "SP01", useIfError = false;
      var w2 = document.createElement("section");
      w2.className = "l1-widget";
      w2.innerHTML =
        '<div class="l1-widget__head">' +
          '<div>' +
            '<p class="l1-widget__eyebrow">Thực hành tương tác • Mục 6.3 &amp; 6.4</p>' +
            '<h4 class="l1-widget__title">Thử tra cứu VLOOKUP &amp; bẫy lỗi #N/A bằng IFERROR</h4>' +
            '<p class="l1-widget__sub">Chọn thử mã không tồn tại <code>SP99</code> để thấy lỗi <code>#N/A</code> rồi bật <b>Bọc IFERROR</b> để xử lý thẩm mỹ.</p>' +
          '</div>' +
        '</div>' +
        '<div class="l1-live-bar">' +
          '<button type="button" class="l1-tool-btn is-on" data-v-code="SP01">Mã: SP01</button>' +
          '<button type="button" class="l1-tool-btn" data-v-code="SP02">Mã: SP02</button>' +
          '<button type="button" class="l1-tool-btn" data-v-code="SP03">Mã: SP03</button>' +
          '<button type="button" class="l1-tool-btn" data-v-code="SP99">Mã sai: SP99 (Gây #N/A)</button>' +
          '<button type="button" class="l1-tool-btn" data-v-err>Bọc IFERROR(...)</button>' +
        '</div>' +
        '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif; font-size:13.5px;" data-v-out></div>';

      function syncV() {
        var hit = catalog[code];
        var formula = useIfError
          ? '=IFERROR(VLOOKUP("' + code + '", $A$2:$C$4, 2, FALSE), "Không tìm thấy mã")'
          : '=VLOOKUP("' + code + '", $A$2:$C$4, 2, FALSE)';
        var resText = hit ? (hit.ten + " — " + hit.gia) : (useIfError ? "Không tìm thấy mã" : "#N/A");
        var isErr = !hit && !useIfError;
        w2.querySelectorAll("[data-v-code]").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-v-code") === code); });
        w2.querySelector("[data-v-err]").classList.toggle("is-on", useIfError);
        var tableRows = Object.keys(catalog).map(function (k, idx) {
          var rowHit = k === code;
          return '<tr style="' + (rowHit ? "background:#dbeafe; font-weight:700;" : "") + '"><td>A' + (idx + 2) + ': <code>' + k + '</code></td><td>' + catalog[k].ten + '</td><td>' + catalog[k].gia + '</td></tr>';
        }).join("");
        w2.querySelector("[data-v-out]").innerHTML =
          '<p style="font-size:12px; color:#475569; margin:0 0 6px;"><b>Bảng tra cứu nguồn <code>$A$2:$C$4</code>:</b></p>' +
          '<table class="l1-demo-tbl is-bd-all is-shaded" style="margin-bottom:10px; font-size:12.5px;"><thead><tr><th>Cột 1 (A • Mã SP)</th><th>Cột 2 (B • Tên hàng)</th><th>Cột 3 (C • Đơn giá)</th></tr></thead><tbody>' + tableRows + '</tbody></table>' +
          '<p><code>' + esc(formula) + '</code></p>' +
          '<p style="margin-top:8px;">Kết quả trả về (cột số 2): <span style="padding:2px 8px; border-radius:5px; font-weight:700; background:' + (isErr ? "#fee2e2; color:#b91c1c" : "#dcfce7; color:#166534") + ';">' + esc(resText) + '</span></p>';
      }
      w2.addEventListener("click", function (e) {
        var c = e.target.closest("[data-v-code]"); if (c) { code = c.getAttribute("data-v-code"); syncV(); return; }
        if (e.target.closest("[data-v-err]")) { useIfError = !useIfError; syncV(); }
      });
      insertBeforeHeading(h65, w2);
      syncV();
    }
  }

  /* ============================================================
     BÀI 07: Biểu đồ & Pivot Table (ch1-07)
     ============================================================ */
  function mountCh1_07(container) {
    var h73 = findHeading(container, /^7\.3\./);
    var h75 = findHeading(container, /^7\.5\./);
    var rawSales = [
      { nv: "Minh An", kv: "Bắc", sp: "Laptop", ds: 120 },
      { nv: "Bảo Ngọc", kv: "Nam", sp: "Laptop", ds: 185 },
      { nv: "Hoàng Nam", kv: "Bắc", sp: "Phụ kiện", ds: 65 },
      { nv: "Khánh Linh", kv: "Trung", sp: "Màn hình", ds: 140 },
      { nv: "Đức Anh", kv: "Nam", sp: "Phụ kiện", ds: 90 }
    ];

    if (h73) {
      var region = "ALL", sortDir = "desc", kpi = 100;
      var w = document.createElement("section");
      w.className = "l1-widget";
      w.innerHTML =
        '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Thực hành tương tác • Mục 7.1 &amp; 7.2</p><h4 class="l1-widget__title">Thử Sort, Filter &amp; đổi ngưỡng Conditional Formatting theo KPI</h4></div></div>' +
        '<div class="l1-live-bar">' +
          '<button type="button" class="l1-tool-btn is-on" data-c7r="ALL">Tất cả khu vực</button>' +
          '<button type="button" class="l1-tool-btn" data-c7r="Bắc">Lọc: Bắc</button>' +
          '<button type="button" class="l1-tool-btn" data-c7r="Nam">Lọc: Nam</button>' +
          '<button type="button" class="l1-tool-btn" data-c7s>Sắp xếp: Cao → Thấp</button>' +
        '</div>' +
        '<div class="l1-ctrl"><div class="l1-ctrl__head"><span>Ngưỡng Conditional Formatting (Xanh ≥ KPI / Đỏ &lt; KPI)</span><span class="l1-ctrl__val" data-c7kv>100 tr</span></div><input type="number" required min="60" max="170" step="10" value="100" aria-label="Ngưỡng KPI, triệu đồng" data-c7ki></div>' +
        '<div class="l1-paper" style="overflow-x:auto;" data-c7-tbl></div>';

      function render7() {
        var list = rawSales.filter(function (x) { return region === "ALL" || x.kv === region; }).slice();
        list.sort(function (a, b) { return sortDir === "desc" ? (b.ds - a.ds) : (a.ds - b.ds); });
        w.querySelectorAll("[data-c7r]").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-c7r") === region); });
        w.querySelector("[data-c7s]").textContent = sortDir === "desc" ? "Sắp xếp: Cao → Thấp" : "Sắp xếp: Thấp → Cao";
        w.querySelector("[data-c7kv]").textContent = kpi + " triệu";
        w.querySelector("[data-c7-tbl]").innerHTML =
          '<table class="l1-demo-tbl is-bd-all is-shaded"><thead><tr><th>Nhân viên</th><th>Khu vực</th><th>Nhóm SP</th><th>Doanh số (triệu)</th></tr></thead><tbody>' +
            list.map(function (r) {
              var ok = r.ds >= kpi;
              return '<tr><td>' + r.nv + '</td><td>' + r.kv + '</td><td>' + r.sp + '</td><td style="font-weight:700; background:' + (ok ? "#dcfce7; color:#166534" : "#fee2e2; color:#b91c1c") + ';">' + r.ds + (ok ? " ✓ Đạt" : " ↓ Dưới KPI") + '</td></tr>';
            }).join("") +
          '</tbody></table>';
      }
      w.addEventListener("click", function (e) {
        var rb = e.target.closest("[data-c7r]"); if (rb) { region = rb.getAttribute("data-c7r"); render7(); return; }
        if (e.target.closest("[data-c7s]")) { sortDir = sortDir === "desc" ? "asc" : "desc"; render7(); }
      });
      w.addEventListener("input", function (e) { if (e.target.matches("[data-c7ki]") && e.target.validity.valid) { kpi = Number(e.target.value); render7(); } });
      insertBeforeHeading(h73, w);
      render7();
    }

    if (h75) {
      var groupBy = "kv";
      var w2 = document.createElement("section");
      w2.className = "l1-widget";
      w2.innerHTML =
        '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Thực hành tương tác • Mục 7.4</p><h4 class="l1-widget__title">Pivot Table tức thì — Đổi trục Rows để tổng hợp doanh số &amp; vẽ biểu đồ cột</h4></div></div>' +
        '<div class="l1-live-bar">' +
          '<button type="button" class="l1-tool-btn is-on" data-pv="kv">Rows: Khu vực</button>' +
          '<button type="button" class="l1-tool-btn" data-pv="sp">Rows: Nhóm sản phẩm</button>' +
        '</div>' +
        '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif;" data-pv-out></div>';

      function renderPv() {
        var map = {};
        rawSales.forEach(function (r) { var k = r[groupBy]; map[k] = (map[k] || 0) + r.ds; });
        var keys = Object.keys(map);
        var maxV = Math.max.apply(null, keys.map(function (k) { return map[k]; }));
        w2.querySelectorAll("[data-pv]").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-pv") === groupBy); });
        w2.querySelector("[data-pv-out]").innerHTML = keys.map(function (k) {
          var pct = Math.round((map[k] / maxV) * 100);
          return '<div class="l1-bar-row"><span style="min-width:85px; font-weight:600;">' + k + '</span><div class="l1-bar-track"><span class="l1-bar-fill" style="width:' + pct + '%;"></span></div><b style="min-width:64px; text-align:right;">' + map[k] + ' tr</b></div>';
        }).join("");
      }
      w2.addEventListener("click", function (e) { var b = e.target.closest("[data-pv]"); if (b) { groupBy = b.getAttribute("data-pv"); renderPv(); } });
      insertBeforeHeading(h75, w2);
      renderPv();
    }
  }

  /* ============================================================
     BÀI 08: Thiết kế Slide (ch1-08)
     ============================================================ */
  function mountCh1_08(container) {
    var anchor = findHeading(container, /^8\.6\./) || findHeading(container, /^Tóm tắt/i);
    if (!anchor) return;

    var st = { master: false, rule66: false, contrast: "low", fontSize: 13, highlight: false };
    var w = document.createElement("section");
    w.className = "l1-widget";
    w.innerHTML =
      '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Thực hành tương tác • Slide Master &amp; Quy tắc 1–6–6</p><h4 class="l1-widget__title">Cải tạo Slide "tường chữ" &amp; Đồng bộ bằng Slide Master</h4><p class="l1-widget__sub">Bật Slide Master để đồng bộ Logo + Tiêu đề cho cả 2 slide, rút gọn theo quy tắc 1–6–6, chỉnh cỡ chữ ≥ 18 pt và nâng tương phản.</p></div>' +
      '<span class="badge badge--info" data-s8-badge>0/5 tối ưu</span></div>' +
      '<div class="l1-live-bar">' +
        '<button type="button" class="l1-tool-btn" data-s8t="master">Bật Slide Master (Logo + Font)</button>' +
        '<button type="button" class="l1-tool-btn" data-s8t="rule66">Rút gọn quy tắc 1–6–6</button>' +
        '<button type="button" class="l1-tool-btn" data-s8c>Tương phản cao (≥ 4.5:1)</button>' +
        '<button type="button" class="l1-tool-btn" data-s8t="highlight">Highlight số liệu lớn</button>' +
      '</div>' +
      '<div class="l1-ctrl"><div class="l1-ctrl__head"><span>Cỡ chữ nội dung Slide (khuyên dùng ≥ 18 pt)</span><span class="l1-ctrl__val" data-s8fv>13 pt</span></div><input type="number" required min="12" max="26" step="1" value="13" data-s8fi aria-label="Cỡ chữ nội dung Slide theo đơn vị pt"></div>' +
      '<div class="l1-slide-stage" data-s8-stage></div>';

    function render8() {
      var okContrast = st.contrast === "high";
      var okFont = st.fontSize >= 18;
      var sc = (st.master ? 1 : 0) + (st.rule66 ? 1 : 0) + (okContrast ? 1 : 0) + (okFont ? 1 : 0) + (st.highlight ? 1 : 0);
      var b = w.querySelector("[data-s8-badge]");
      b.textContent = sc + "/5 tối ưu";
      b.className = "badge " + (sc === 5 ? "badge--success" : "badge--info");
      w.querySelector('[data-s8t="master"]').classList.toggle("is-on", st.master);
      w.querySelector('[data-s8t="rule66"]').classList.toggle("is-on", st.rule66);
      w.querySelector('[data-s8t="highlight"]').classList.toggle("is-on", st.highlight);
      w.querySelector("[data-s8c]").classList.toggle("is-on", okContrast);
      w.querySelector("[data-s8fv]").textContent = st.fontSize + " pt";

      var stage = w.querySelector("[data-s8-stage]");
      var bodyPt = Math.round(st.fontSize * 0.88) + "pt";
      var titlePt = Math.round(Math.max(18, st.fontSize + 4) * 0.88) + "pt";
      stage.style.background = okContrast ? "#0f172a" : "#dbeafe";
      stage.style.color = okContrast ? "#f8fafc" : "#60a5fa";
      var masterHdr = st.master
        ? '<div style="display:flex; justify-content:space-between; align-items:center; font-size:11px; padding-bottom:6px; margin-bottom:8px; border-bottom:1px solid rgba(56,189,248,0.35); color:#38bdf8; font-weight:700;"><span>[SLIDE MASTER] KHOA CNTT • CSE122</span><span>Trang 02 / 10</span></div>'
        : '<div style="font-size:11px; opacity:0.6; margin-bottom:6px;">(Chưa bật Slide Master — mỗi slide lệch logo &amp; số trang)</div>';
      var content = st.rule66
        ? '<ul style="margin:8px 0 0; padding-left:20px; font-size:' + bodyPt + '; line-height:1.45;">' +
            '<li>Hoàn thành đúng hạn đạt <b style="' + (st.highlight ? "color:#38bdf8; font-size:1.3em;" : "") + '">92%</b></li>' +
            '<li>Thời gian chấm giảm <b style="' + (st.highlight ? "color:#34d399; font-size:1.3em;" : "") + '">3 lần</b></li>' +
            '<li>Áp dụng đồng bộ toàn khóa CSE122</li>' +
          '</ul>'
        : '<p style="margin:8px 0 0; font-size:' + bodyPt + '; line-height:1.4;">Trong học kỳ vừa qua toàn bộ sinh viên các lớp học phần Tin học đại cương đã tham gia nộp bài thực hành trên hệ thống và tỷ lệ hoàn thành đúng hạn đạt 92% nhờ quy trình nhắc hạn sớm đồng thời giúp giảng viên rút ngắn thời gian tổng hợp điểm xuống 3 lần so với cách thu file rời rạc qua email...</p>';

      var miniSlide2 = '<div style="margin-top:10px; padding:8px 10px; border-radius:6px; border:1px dashed ' + (okContrast ? "rgba(148,163,184,0.45)" : "rgba(59,130,246,0.45)") + '; font-size:11.5px; display:flex; justify-content:space-between; align-items:center;">' +
        '<span><b>Slide 03 (Kế thừa):</b> ' + (st.master ? "Tự động đồng bộ Logo + Font + Số trang 03/10 ✓" : "Logo bị lệch vị trí & thiếu số trang") + '</span>' +
      '</div>';

      stage.innerHTML =
        masterHdr +
        '<div style="font-size:' + titlePt + '; font-weight:800;">Chuyển đổi số CSE122 tăng tỷ lệ nộp đúng hạn lên 92%</div>' +
        content + miniSlide2;
    }
    w.addEventListener("click", function (e) {
      var t = e.target.closest("[data-s8t]"); if (t) { var k = t.getAttribute("data-s8t"); st[k] = !st[k]; render8(); return; }
      if (e.target.closest("[data-s8c]")) { st.contrast = st.contrast === "high" ? "low" : "high"; render8(); }
    });
    w.addEventListener("input", function (e) { if (e.target.matches("[data-s8fi]") && e.target.validity.valid) { st.fontSize = Number(e.target.value); render8(); } });
    insertBeforeHeading(anchor, w);
    render8();
  }

  /* ============================================================
     BÀI 13: PowerPoint 2 — Highlight & De-emphasize + Bảo mật dán Biểu đồ (ch1-13)
     ============================================================ */
  function mountCh1_13(container) {
    var anchor = findHeading(container, /^Tóm tắt/i);
    if (!anchor) return;
    var hl = false, pasteMode = "embed";
    var w = document.createElement("section");
    w.className = "l1-widget";
    w.innerHTML =
      '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Thực hành tương tác • Kể chuyện dữ liệu &amp; An toàn Biểu đồ</p><h4 class="l1-widget__title">Highlight &amp; De-emphasize biểu đồ + Kiểm tra rủi ro khi dán từ Excel</h4></div></div>' +
      '<div class="l1-live-bar">' +
        '<button type="button" class="l1-tool-btn" data-p13-hl>Bật Highlight &amp; De-emphasize</button>' +
        '<button type="button" class="l1-tool-btn is-on" data-p13-m="embed">Dán: Embed Workbook</button>' +
        '<button type="button" class="l1-tool-btn" data-p13-m="link">Dán: Link Data</button>' +
        '<button type="button" class="l1-tool-btn" data-p13-m="picture">Dán: Picture (An toàn)</button>' +
      '</div>' +
      '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif;" data-p13-out></div>';

    function render13() {
      w.querySelector("[data-p13-hl]").classList.toggle("is-on", hl);
      w.querySelectorAll("[data-p13-m]").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-p13-m") === pasteMode); });
      var bars = [
        { k: "Q1", v: 62, c: hl ? "#cbd5e1" : "#6366f1" },
        { k: "Q2", v: 70, c: hl ? "#cbd5e1" : "#10b981" },
        { k: "Q3", v: 92, c: hl ? "#0284c7" : "#f59e0b" },
        { k: "Q4", v: 76, c: hl ? "#cbd5e1" : "#ec4899" }
      ];
      var chartHtml = '<div style="display:flex; align-items:flex-end; gap:14px; height:96px; padding:10px 12px 4px; background:#f8fafc; border-radius:8px; margin-bottom:10px;">' +
        bars.map(function (b) {
          return '<div style="flex:1; display:flex; flex-direction:column; align-items:center; gap:4px;">' +
            '<span style="font-size:11px; font-weight:' + (hl && b.k === "Q3" ? "800; color:#0284c7" : "600; color:#64748b") + ';">' + b.v + '%</span>' +
            '<div style="width:100%; max-width:48px; height:' + Math.round(b.v * 0.65) + 'px; background:' + b.c + '; border-radius:6px 6px 0 0; transition:all .2s;"></div>' +
            '<span style="font-size:11px; font-weight:700;">' + b.k + '</span>' +
          '</div>';
        }).join("") + '</div>';
      var secNote = pasteMode === "embed"
        ? '<div style="padding:8px 10px; border-radius:8px; background:#fee2e2; color:#991b1b; font-size:12.5px;"><b>⚠ RỦI RO CAO (Embed Workbook):</b> Đóng gói cả file .xlsx gốc và các Sheet ẩn vào trong .pptx. Đối tác chuột phải → Edit Data sẽ xem được toàn bộ bảng lương/chi phí nội bộ!</div>'
        : pasteMode === "link"
        ? '<div style="padding:8px 10px; border-radius:8px; background:#fffbeb; color:#92400e; font-size:12.5px;"><b>ℹ Link Data:</b> Tiện cho báo cáo nội bộ cùng thư mục chia sẻ, nhưng sẽ vỡ liên kết nếu gửi file .pptx độc lập ra bên ngoài.</div>'
        : '<div style="padding:8px 10px; border-radius:8px; background:#ecfdf5; color:#065f46; font-size:12.5px;"><b>✓ AN TOÀN 100% (Picture PNG/SVG):</b> Tách hoàn toàn khỏi file Excel gốc, không rò rỉ Sheet ẩn và không lệch phông chữ khi trình chiếu.</div>';
      w.querySelector("[data-p13-out]").innerHTML = chartHtml + secNote;
    }
    w.addEventListener("click", function (e) {
      if (e.target.closest("[data-p13-hl]")) { hl = !hl; render13(); return; }
      var m = e.target.closest("[data-p13-m]"); if (m) { pasteMode = m.getAttribute("data-p13-m"); render13(); }
    });
    insertBeforeHeading(anchor, w);
    render13();
  }

  /* ============================================================
     BÀI 09: Cộng tác, Biểu mẫu & Document Inspector (ch1-09)
     ============================================================ */
  function mountCh1_09(container) {
    var h94 = findHeading(container, /^9\.4\./);
    if (!h94) return;

    var tcState = "pending"; // pending | accepted | rejected
    var showMarkup = true;
    var locked = false;
    var cleanedMeta = false;
    var w = document.createElement("section");
    w.className = "l1-widget";
    w.innerHTML =
      '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Thực hành tương tác • Mục 9.1 – 9.3</p><h4 class="l1-widget__title">Thử Track Changes (Accept/Reject), Khóa Biểu mẫu &amp; Document Inspector</h4></div>' +
      '<button type="button" class="btn btn--secondary btn--sm" data-c9-reset>Đặt lại</button></div>' +
      '<div class="l1-live-bar">' +
        '<button type="button" class="l1-tool-btn" data-c9-view aria-pressed="false">No Markup</button>' +
        '<button type="button" class="l1-tool-btn" data-c9-tc="accepted">✓ Accept All</button>' +
        '<button type="button" class="l1-tool-btn" data-c9-tc="rejected">✕ Reject All</button>' +
        '<button type="button" class="l1-tool-btn" data-c9-lock>🔒 Restrict Editing</button>' +
        '<button type="button" class="l1-tool-btn" data-c9-clean>🧹 Document Inspector (Xóa Metadata)</button>' +
      '</div>' +
      '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif; font-size:13.5px;" data-c9-body></div>';

    function render9() {
      var viewToggle = w.querySelector("[data-c9-view]");
      viewToggle.textContent = showMarkup ? "No Markup" : "All Markup";
      viewToggle.setAttribute("aria-pressed", String(!showMarkup));
      w.querySelector('[data-c9-tc="accepted"]').classList.toggle("is-on", tcState === "accepted");
      w.querySelector('[data-c9-tc="rejected"]').classList.toggle("is-on", tcState === "rejected");
      w.querySelector("[data-c9-lock]").classList.toggle("is-on", locked);
      w.querySelector("[data-c9-clean]").classList.toggle("is-on", cleanedMeta);

      var revHtml = tcState === "pending"
        ? (showMarkup ? 'Hạn nộp báo cáo là <del style="color:#dc2626; background:#fee2e2; padding:0 3px;">15/12/2026</del> <ins style="color:#059669; background:#dcfce7; padding:0 3px;">20/12/2026</ins>.' : 'Hạn nộp báo cáo là <b>20/12/2026</b>.')
        : tcState === "accepted"
        ? 'Hạn nộp báo cáo là <b>20/12/2026</b>. <span style="color:#059669;">(Đã Accept)</span>'
        : 'Hạn nộp báo cáo là <b>15/12/2026</b>. <span style="color:#b45309;">(Đã Reject, giữ bản gốc)</span>';

      var body = w.querySelector("[data-c9-body]");
      var name = body.querySelector("input");
      var cls = body.querySelector("select");
      var nameValue = name ? name.value : "";
      var classValue = cls ? cls.value : "";
      body.innerHTML =
        '<p contenteditable="' + (locked ? "false" : "true") + '" style="padding:6px 8px; border-radius:6px; border:1px dashed ' + (locked ? "#cbd5e1; background:#f1f5f9; color:#475569; cursor:not-allowed" : "#38bdf8; background:#ffffff") + ';" title="' + (locked ? "Đã khóa chỉnh sửa nội dung nền" : "Thử bấm vào đây gõ chỉnh sửa văn bản nền") + '">' + revHtml + ' <small style="color:#64748b;">(' + (locked ? "Chữ nền đã khóa — không gõ sửa được" : "Đang mở — thử bấm gõ vào dòng này") + ')</small></p>' +
        '<p style="margin-top:10px; padding:8px; border-radius:8px; background:' + (locked ? "#fffbeb; border:1px solid #fcd34d" : "#f8fafc; border:1px solid #e2e8f0") + ';">' +
          '<b>Biểu mẫu Content Controls ' + (locked ? "(ĐÃ KHÓA chữ xung quanh — chỉ điền ô)" : "(Đang mở tự do)") + ':</b> ' +
          '<input type="text" aria-label="Nhập họ tên sinh viên" placeholder="Nhập họ tên..." style="border:1px solid #93c5fd; border-radius:4px; padding:2px 6px; font-size:12.5px; margin:0 6px;">' +
          '<select aria-label="Chọn lớp học phần" style="border:1px solid #93c5fd; border-radius:4px; padding:2px 6px; font-size:12.5px;"><option>CSE122.01</option><option>CSE122.02</option></select>' +
        '</p>' +
        '<p style="margin-top:8px; font-size:12px; color:' + (cleanedMeta ? "#059669" : "#b91c1c") + ';">' +
          (cleanedMeta ? "✓ Document Inspector: Đã xóa tác giả ẩn và bình luận trong mô phỏng. Kiểm tra vết sửa riêng trước khi chia sẻ." : "⚠ Metadata ẩn đang tồn tại: Author = Laptop_SinhVien_Personal • 2 bình luận ẩn chưa xóa.") +
        '</p>';
      body.querySelector("input").value = nameValue;
      if (classValue) body.querySelector("select").value = classValue;
    }
    w.addEventListener("click", function (e) {
      if (e.target.closest("[data-c9-reset]")) {
        tcState = "pending";
        showMarkup = true;
        locked = false;
        cleanedMeta = false;
        w.querySelector("[data-c9-body]").replaceChildren();
        render9();
        return;
      }
      if (e.target.closest("[data-c9-view]")) { showMarkup = !showMarkup; render9(); return; }
      var tc = e.target.closest("[data-c9-tc]"); if (tc) { tcState = tc.getAttribute("data-c9-tc"); render9(); return; }
      if (e.target.closest("[data-c9-lock]")) { locked = !locked; render9(); return; }
      if (e.target.closest("[data-c9-clean]")) { cleanedMeta = true; render9(); toast("Đã làm sạch thông tin ẩn", "Kiểm tra riêng các vết sửa trước khi chia sẻ."); }
    });
    insertBeforeHeading(h94, w);
    render9();
  }

  /* ============================================================
     BÀI 10: Làm sạch dữ liệu, Data Validation & Mảng động (ch1-10)
     ============================================================ */
  function mountCh1_10(container) {
    var h105 = findHeading(container, /^10\.5\./);
    if (!h105) return;

    var rawNames = ["  nguyễn   minh  an ", "TRẦN BẢO NGỌC", "  nguyễn   minh  an ", "lê   hoàng nam"];
    var st = { trim: false, proper: false, unique: false, sort: false, spillBlock: false };
    var w = document.createElement("section");
    w.className = "l1-widget";
    w.innerHTML =
      '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Thực hành tương tác • Mục 10.1 – 10.4</p><h4 class="l1-widget__title">Bấm xử lý chuỗi bẩn bằng TRIM / PROPER &amp; Mảng động UNIQUE / SORT / #SPILL!</h4></div></div>' +
      '<div class="l1-live-bar">' +
        '<button type="button" class="l1-tool-btn" data-c10="trim">TRIM() (Xóa cách thừa)</button>' +
        '<button type="button" class="l1-tool-btn" data-c10="proper">PROPER() (Chuẩn hoa/thường)</button>' +
        '<button type="button" class="l1-tool-btn" data-c10="unique">UNIQUE() (Lọc trùng)</button>' +
        '<button type="button" class="l1-tool-btn" data-c10="sort">SORT() (Sắp A→Z)</button>' +
        '<button type="button" class="l1-tool-btn" data-c10="spillBlock">Chặn ô dưới (Mô phỏng #SPILL!)</button>' +
      '</div>' +
      '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif; font-size:13px;" data-c10-out></div>';

    function properCase(str) {
      return str.toLowerCase().replace(/(^|\s)\S/g, function (c) { return c.toUpperCase(); });
    }
    function render10() {
      w.querySelectorAll("[data-c10]").forEach(function (b) { b.classList.toggle("is-on", !!st[b.getAttribute("data-c10")]); });
      var list = rawNames.map(function (s) {
        var r = st.trim ? s.trim().replace(/\s+/g, " ") : s;
        if (st.proper) r = properCase(r);
        return r;
      });
      if (st.unique) {
        var seen = {};
        list = list.filter(function (x) { var k = x.toLowerCase(); if (seen[k]) return false; seen[k] = true; return true; });
      }
      if (st.sort) list.sort(function (a, b) { return a.localeCompare(b, "vi"); });

      w.querySelector("[data-c10-out]").innerHTML = st.spillBlock
        ? '<p style="color:#b91c1c; font-weight:700; background:#fee2e2; padding:8px 10px; border-radius:6px;">#SPILL! — Ô bên dưới vùng tràn kết quả đang chứa dữ liệu cũ chặn đường. Hãy tắt "Chặn ô dưới" (xóa ô chắn) để mảng động tự bung ra!</p>'
        : '<table class="l1-demo-tbl is-bd-all is-shaded"><thead><tr><th>Dòng</th><th>Kết quả mảng động (' + list.length + ' dòng)</th></tr></thead><tbody>' +
            list.map(function (v, i) { return '<tr><td>' + (i + 1) + '</td><td><code>' + esc(v.replace(/ /g, st.trim ? " " : "·")) + '</code></td></tr>'; }).join("") +
          '</tbody></table>';
    }
    w.addEventListener("click", function (e) { var b = e.target.closest("[data-c10]"); if (b) { var k = b.getAttribute("data-c10"); st[k] = !st[k]; render10(); } });
    insertBeforeHeading(h105, w);
    render10();
  }

  /* ============================================================
     BÀI 11: Power Query, Dashboard KPI & In ấn PDF (ch1-11)
     ============================================================ */
  function mountCh1_11(container) {
    var h114 = findHeading(container, /^11\.4\./);
    if (!h114) return;

    var qData = {
      ALL: { dt: "4.82 tỷ", ln: "28.4%", kh: "1,240", kpi: "108%", cols: [72, 85, 92, 100] },
      Q1:  { dt: "0.98 tỷ", ln: "24.1%", kh: "260",   kpi: "96%",  cols: [90, 55, 40, 35] },
      Q2:  { dt: "1.18 tỷ", ln: "27.5%", kh: "310",   kpi: "104%", cols: [50, 95, 60, 45] },
      Q3:  { dt: "1.26 tỷ", ln: "29.2%", kh: "325",   kpi: "110%", cols: [45, 60, 96, 70] },
      Q4:  { dt: "1.40 tỷ", ln: "31.8%", kh: "345",   kpi: "118%", cols: [40, 55, 75, 100] }
    };
    var curQ = "ALL", fitOnePage = false;
    var w = document.createElement("section");
    w.className = "l1-widget";
    w.innerHTML =
      '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Thực hành tương tác • Mục 11.2 &amp; 11.3</p><h4 class="l1-widget__title">Mini Dashboard KPI (Slicer theo Quý) &amp; Mô phỏng in Fit All Columns on One Page</h4></div></div>' +
      '<div class="l1-live-bar">' +
        '<button type="button" class="l1-tool-btn is-on" data-q="ALL">Cả năm</button>' +
        '<button type="button" class="l1-tool-btn" data-q="Q1">Quý 1</button>' +
        '<button type="button" class="l1-tool-btn" data-q="Q2">Quý 2</button>' +
        '<button type="button" class="l1-tool-btn" data-q="Q3">Quý 3</button>' +
        '<button type="button" class="l1-tool-btn" data-q="Q4">Quý 4</button>' +
        '<button type="button" class="l1-tool-btn" data-fit>In: Fit All Columns on One Page</button>' +
      '</div>' +
      '<div class="l1-paper" style="font-family:\'Segoe UI\',sans-serif;" data-c11-out></div>';

    function render11() {
      var d = qData[curQ];
      w.querySelectorAll("[data-q]").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-q") === curQ); });
      w.querySelector("[data-fit]").classList.toggle("is-on", fitOnePage);
      var colLabels = ["Q1", "Q2", "Q3", "Q4"];
      var chartBars = '<div style="display:flex; align-items:flex-end; gap:12px; height:84px; padding:10px 12px 4px; background:#f8fafc; border-radius:8px; margin-bottom:10px;">' +
        d.cols.map(function (val, idx) {
          var isAct = curQ === colLabels[idx] || curQ === "ALL";
          return '<div style="flex:1; display:flex; flex-direction:column; align-items:center; gap:3px;">' +
            '<span style="font-size:10.5px; font-weight:700; color:' + (isAct ? "#0284c7" : "#94a3b8") + ';">' + val + '%</span>' +
            '<div style="width:100%; max-width:44px; height:' + Math.round(val * 0.56) + 'px; border-radius:5px 5px 0 0; background:' + (isAct ? "#0284c7" : "#cbd5e1") + '; transition:all .2s;"></div>' +
            '<span style="font-size:11px; font-weight:600; color:#334155;">' + colLabels[idx] + '</span>' +
          '</div>';
        }).join("") + '</div>';
      w.querySelector("[data-c11-out]").innerHTML =
        '<div style="display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:8px; margin-bottom:10px;">' +
          '<div class="l1-kpi"><span>Doanh thu</span><b>' + d.dt + '</b></div>' +
          '<div class="l1-kpi"><span>Biên lợi nhuận</span><b>' + d.ln + '</b></div>' +
          '<div class="l1-kpi"><span>Khách hàng</span><b>' + d.kh + '</b></div>' +
          '<div class="l1-kpi"><span>Đạt KPI</span><b style="color:#059669;">' + d.kpi + '</b></div>' +
        '</div>' +
        chartBars +
        '<div style="padding:8px 10px; border-radius:8px; font-size:12.5px; background:' + (fitOnePage ? "#ecfdf5; border:1px solid #6ee7b7; color:#065f46" : "#fffbeb; border:1px solid #fcd34d; color:#92400e") + ';">' +
          (fitOnePage
            ? "✓ Chế độ In Landscape + Fit All Columns on One Page: Toàn bộ 4 thẻ KPI & cột báo cáo nằm gọn trên 1 trang A4 khi xuất PDF!"
            : "⚠ Chế độ No Scaling (mặc định): Cột cuối đang bị cắt rơi sang trang 2! Bấm nút \"Fit All Columns on One Page\" phía trên để khắc phục.") +
        '</div>';
    }
    w.addEventListener("click", function (e) {
      var q = e.target.closest("[data-q]"); if (q) { curQ = q.getAttribute("data-q"); render11(); return; }
      if (e.target.closest("[data-fit]")) { fitOnePage = !fitOnePage; render11(); }
    });
    insertBeforeHeading(h114, w);
    render11();
  }

  /* ============================================================
     BÀI 12: Ứng dụng AI tạo sinh & An toàn PII (ch1-12)
     ============================================================ */
  function mountCh1_12(container) {
    var h123 = findHeading(container, /^12\.3\./);
    var h125 = findHeading(container, /^12\.5\./);

    if (h123) {
      var cgse = { C: true, G: false, S: false, E: false };
      var maskPii = false;
      var w = document.createElement("section");
      w.className = "l1-widget";
      w.innerHTML =
        '<div class="l1-widget__head"><div><p class="l1-widget__eyebrow">Thực hành tương tác • Mục 12.2 &amp; 12.5</p><h4 class="l1-widget__title">Lắp ghép Prompt chuẩn 4 thành phần CGSE &amp; Ẩn danh dữ liệu nhạy cảm (PII)</h4></div><span class="badge badge--info" data-c12-b>1/4 CGSE</span></div>' +
        '<div class="l1-live-bar">' +
          '<button type="button" class="l1-tool-btn is-on" data-cgse="C">C — Context</button>' +
          '<button type="button" class="l1-tool-btn" data-cgse="G">G — Goal</button>' +
          '<button type="button" class="l1-tool-btn" data-cgse="S">S — Source</button>' +
          '<button type="button" class="l1-tool-btn" data-cgse="E">E — Expectations</button>' +
          '<button type="button" class="l1-tool-btn" data-pii>🛡 Ẩn danh PII (CCCD/SĐT)</button>' +
        '</div>' +
        '<div class="l1-paper" style="font-family:Consolas, monospace; font-size:12.5px; line-height:1.6;" data-c12-out></div>';

      function render12() {
        var cnt = (cgse.C ? 1 : 0) + (cgse.G ? 1 : 0) + (cgse.S ? 1 : 0) + (cgse.E ? 1 : 0);
        var b = w.querySelector("[data-c12-b]");
        b.textContent = cnt + "/4 CGSE" + (maskPii ? " • An toàn PII ✓" : "");
        b.className = "badge " + (cnt === 4 && maskPii ? "badge--success" : "badge--info");
        w.querySelectorAll("[data-cgse]").forEach(function (btn) { btn.classList.toggle("is-on", !!cgse[btn.getAttribute("data-cgse")]); });
        w.querySelector("[data-pii]").classList.toggle("is-on", maskPii);

        var srcTxt = maskPii
          ? "[Source] Khách hàng: [KH_01], SĐT: [ĐÃ_ẨN_SĐT], CCCD: [ĐÃ_ẨN_CCCD], Giá trị đơn: 120 triệu."
          : '[Source] Khách hàng: <span style="background:#fee2e2; color:#b91c1c; font-weight:700;">Nguyễn Văn A, SĐT: 0912345678, CCCD: 001206012345</span>, Giá trị đơn: 120 triệu.';
        var lines = [];
        if (cgse.C) lines.push("<b>[Context]</b> Tôi là chuyên viên tổng hợp báo cáo kinh doanh đang soạn công văn bằng Word.");
        if (cgse.G) lines.push("<b>[Goal]</b> Tóm tắt tình hình đơn hàng thành 3 gạch đầu dòng ngắn gọn và bảng KPI.");
        if (cgse.S) lines.push(srcTxt);
        if (cgse.E) lines.push("<b>[Expectations]</b> Xuất dạng văn bản thuần, không tự bịa số liệu ngoài nguồn.");
        w.querySelector("[data-c12-out]").innerHTML = lines.join("<br>");
      }
      w.addEventListener("click", function (e) {
        var g = e.target.closest("[data-cgse]"); if (g) { var k = g.getAttribute("data-cgse"); cgse[k] = !cgse[k]; render12(); return; }
        if (e.target.closest("[data-pii]")) { maskPii = !maskPii; render12(); }
      });
      insertBeforeHeading(h123, w);
      render12();
    }

    if (h125) {
      insertBeforeHeading(h125, createSortWidget({
        eyebrow: "Thực hành tương tác • Mục 12.4",
        title: "Kéo – thả sắp xếp 5 bước dùng AI an toàn & kiểm chứng (PII trước → Kiểm chứng sau)",
        initialOrder: [3, 1, 5, 2, 4],
        steps: [
          { id: 1, text: "Rà soát & ẩn danh toàn bộ dữ liệu nhạy cảm (PII: Họ tên, CCCD, SĐT) TRƯỚC KHI đưa vào AI" },
          { id: 2, text: "Đọc rà soát toàn bộ câu trả lời AI như một bản nháp chưa tin cậy" },
          { id: 3, text: "Đối chiếu từng số liệu, trích dẫn văn bản pháp luật với nguồn gốc sơ cấp" },
          { id: 4, text: "Kiểm tra công thức Excel / định dạng Word trên dữ liệu mẫu thật" },
          { id: 5, text: "Chịu trách nhiệm cuối cùng và lưu Nhật ký kiểm chứng trước khi phát hành" }
        ],
        okMsg: "Chuẩn xác! Bắt buộc ẩn danh PII ngay từ Bước 1 trước khi gửi prompt, sau đó kiểm chứng toàn bộ đầu ra AI."
      }));
    }
  }

  function mount(container, lesson) {
    if (!container || !lesson) return;
    var id = String(lesson.id || "");
    if (id === "ch1-02") mountCh1_02(container);
    else if (id === "ch1-03") mountCh1_03(container);
    else if (id === "ch1-04") mountCh1_04(container);
    else if (id === "ch1-05") mountCh1_05(container);
    else if (id === "ch1-06") mountCh1_06(container);
    else if (id === "ch1-07") mountCh1_07(container);
    else if (id === "ch1-08") mountCh1_08(container);
    else if (id === "ch1-09") mountCh1_09(container);
    else if (id === "ch1-10") mountCh1_10(container);
    else if (id === "ch1-11") mountCh1_11(container);
    else if (id === "ch1-12") mountCh1_12(container);
    else if (id === "ch1-13") mountCh1_13(container);
  }

  global.THPCh1Widgets = { mount: mount };
})(window);
