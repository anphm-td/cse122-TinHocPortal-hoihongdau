/* ============================================================
   TinHocPortal — practice-sandboxes.js (THPPracticeSandboxes)
   Bộ 6 Mini-Sandbox tương tác thật (100% client-side Vanilla JS):
   1. word          (ch1-01..04, ch1-09)
   2. excel         (ch1-05..07, ch1-10..11)
   3. powerpoint    (ch1-08, ch1-13)
   4. ai-pii        (ch1-12, ch4-06)
   5. cli-network   (ch2-01..06, ch3-01..07)
   6. security-algo (ch4-01..05, ch5-01..06)
   Dùng trực tiếp ở Cột phải Split-View của student-lesson-view.html
   và tái sử dụng cho student-practice-do.html ở chặng tiếp theo.
   ============================================================ */
(function (global) {
  "use strict";

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function resolveSandboxType(lesson) {
    if (!lesson) return "word";
    var id = String(lesson.id || "").toLowerCase();
    var sg = String(lesson.skillGroup || "").toLowerCase();
    if (id === "ch1-12" || id === "ch4-06" || sg === "ai") return "ai-pii";
    if (sg === "word" || /^ch1-0[1-4]|^ch1-09/.test(id)) return "word";
    if (sg === "excel" || /^ch1-0[5-7]|^ch1-1[01]/.test(id)) return "excel";
    if (sg === "powerpoint" || id === "ch1-08" || id === "ch1-13") return "powerpoint";
    if (sg === "os" || sg === "network" || /^ch[23]-/.test(id)) return "cli-network";
    return "security-algo";
  }

  function renderGoalsHtml(goals) {
    return (
      '<div class="sb-goals">' +
        goals.map(function (g) {
          return '<span class="sb-goal' + (g.done ? " is-done" : "") + '">' + (g.done ? "✓ " : "○ ") + esc(g.label) + "</span>";
        }).join("") +
      "</div>"
    );
  }

  function notifyProgress(opts, goals) {
    if (!opts || typeof opts.onProgress !== "function") return;
    var done = goals.filter(function (g) { return g.done; }).length;
    opts.onProgress(done, goals.length);
  }

  /* ============================================================
     1. MINI WORD SANDBOX
     ============================================================ */
  function mountWordSandbox(host, lesson, opts) {
    var st = {
      marks: true,
      nd30: false,
      heading: false,
      toc: false,
      secBreak: false,
      mergePreview: false,
      mergeIdx: 0
    };
    var records = [
      { name: "Nguyễn Minh An", cls: "CSE122.01", room: "P.304-B1" },
      { name: "Trần Bảo Ngọc", cls: "CSE122.02", room: "P.305-B1" },
      { name: "Lê Hoàng Nam", cls: "CSE122.01", room: "P.304-B1" }
    ];

    host.innerHTML =
      '<div class="sb-card">' +
        '<div class="sb-card__head">' +
          '<div>' +
            '<span class="sb-eyebrow">MICROSOFT WORD SANDBOX</span>' +
            '<h3 class="sb-title">Phòng thực hành Soạn thảo, Styles &amp; Mail Merge</h3>' +
          '</div>' +
          '<button type="button" class="btn btn--secondary btn--sm" data-w-reset>Đặt lại</button>' +
        '</div>' +
        '<div class="sb-toolbar" role="toolbar" aria-label="Thanh công cụ Word mini">' +
          '<button type="button" class="sb-btn is-on" data-w-act="marks">¶ Show/Hide</button>' +
          '<button type="button" class="sb-btn" data-w-act="nd30">Chuẩn NĐ 30 (A4)</button>' +
          '<button type="button" class="sb-btn" data-w-act="heading">Áp Heading 1</button>' +
          '<button type="button" class="sb-btn" data-w-act="toc">Chèn Mục lục</button>' +
          '<button type="button" class="sb-btn" data-w-act="secBreak">Ngắt Section</button>' +
          '<button type="button" class="sb-btn" data-w-act="mergePreview">Preview Mail Merge</button>' +
        '</div>' +
        '<div class="sb-paper" data-w-paper></div>' +
        '<div data-w-goals></div>' +
      '</div>';

    function render() {
      host.querySelectorAll("[data-w-act]").forEach(function (b) {
        b.classList.toggle("is-on", !!st[b.getAttribute("data-w-act")]);
      });
      var rec = records[st.mergeIdx];
      var markSym = st.marks ? '<span class="sb-mark">¶</span>' : "";
      var spaceJunk = st.nd30 ? "" : '<span class="sb-bad-sp">' + (st.marks ? "·····" : "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;") + "</span>";
      var mergeName = st.mergePreview
        ? '<b class="sb-merge-live">' + esc(rec.name) + "</b>"
        : '<code class="sb-merge-field">«Ho_Ten»</code>';
      var mergeCls = st.mergePreview
        ? '<b class="sb-merge-live">' + esc(rec.cls) + "</b>"
        : '<code class="sb-merge-field">«Lop»</code>';

      var tocHtml = st.toc
        ? (st.heading
            ? '<div class="sb-toc-box"><b>MỤC LỤC TỰ ĐỘNG (TOC)</b><div class="sb-toc-row"><span>1. Giới thiệu báo cáo học phần</span><span>Trang 1</span></div><div class="sb-toc-row"><span>2. Thông tin thư mời thực hành</span><span>Trang 2</span></div></div>'
            : '<div class="sb-toc-box is-warn">⚠ Chưa áp dụng Style <b>Heading 1</b> nên Mục lục đang trống! Hãy bấm nút "Áp Heading 1" trước.</div>')
        : "";

      var secHtml = st.secBreak
        ? '<div class="sb-sec-break">════ Section Break (Next Page) • Tắt Link to Previous → Đánh số trang 1 độc lập ════</div>'
        : "";

      var mergeNav = st.mergePreview
        ? '<div class="sb-mini-pager"><span>Đang xem bản ghi <b>' + (st.mergeIdx + 1) + "/" + records.length + '</b> (' + esc(rec.name) + ')</span><button type="button" class="sb-btn" data-w-next-rec>Người tiếp theo →</button></div>'
        : "";

      var paper = host.querySelector("[data-w-paper]");
      paper.className = "sb-paper" + (st.nd30 ? " is-nd30" : "");
      paper.innerHTML =
        tocHtml +
        '<div class="' + (st.heading ? "sb-h1-styled" : "sb-h1-raw") + '">1. Giới thiệu báo cáo học phần CSE122' + markSym + "</div>" +
        '<p class="sb-para">' + spaceJunk + "Kính gửi sinh viên " + mergeName + " (lớp " + mergeCls + "), vui lòng hoàn thiện báo cáo theo khổ A4 chuẩn Nghị định 30/2020/NĐ-CP và xuất tệp PDF trước giờ bảo vệ." + markSym + "</p>" +
        secHtml +
        mergeNav +
        '<div class="sb-paper__foot">' + (st.secBreak ? "Section 2 • Trang 1" : "Trang 1 (Chưa tách Section)") + "</div>";

      var goals = [
        { label: "Chuẩn hóa lề & giãn dòng NĐ 30", done: st.nd30 },
        { label: "Áp Heading 1 + sinh Mục lục", done: st.heading && st.toc },
        { label: "Thử Ngắt Section hoặc Mail Merge", done: st.secBreak || st.mergePreview }
      ];
      host.querySelector("[data-w-goals]").innerHTML = renderGoalsHtml(goals);
      notifyProgress(opts, goals);
    }

    host.addEventListener("click", function (e) {
      if (e.target.closest("[data-w-reset]")) {
        st = { marks: true, nd30: false, heading: false, toc: false, secBreak: false, mergePreview: false, mergeIdx: 0 };
        render();
        return;
      }
      if (e.target.closest("[data-w-next-rec]")) {
        st.mergeIdx = (st.mergeIdx + 1) % records.length;
        render();
        return;
      }
      var act = e.target.closest("[data-w-act]");
      if (act) {
        var k = act.getAttribute("data-w-act");
        st[k] = !st[k];
        render();
      }
    });
    render();
  }

  /* ============================================================
     2. MINI EXCEL SANDBOX (Real Formula Evaluator + $ Lock Demo)
     ============================================================ */
  function mountExcelSandbox(host, lesson, opts) {
    var rows = [
      { name: "Minh An", score: 8.5, baseBonus: 2000 },
      { name: "Bảo Ngọc", score: 9.2, baseBonus: 2000 },
      { name: "Hoàng Nam", score: 6.4, baseBonus: 2000 }
    ];
    var rateVal = 1.5; // E2 = 1.5 (hệ số thưởng)
    var formulaText = "=C2*$E$2";
    var filledDown = false;
    var usedIf = false;
    var usedSum = false;
    var lockedOk = false;

    function evalFormulaForRow(rawFormula, rowIdx) {
      var f = String(rawFormula || "").trim();
      if (!f) return { val: "", err: false };
      if (f.charAt(0) !== "=") return { val: f, err: false };
      var up = f.toUpperCase().replace(/\s+/g, "");
      var r = rows[rowIdx];

      // SUM(B2:B4)
      if (/^=SUM\(B2:B4\)$/.test(up)) {
        var s = rows.reduce(function (acc, x) { return acc + x.score; }, 0);
        return { val: s.toFixed(1), err: false };
      }
      // AVERAGE(B2:B4)
      if (/^=AVERAGE\(B2:B4\)$/.test(up)) {
        var avg = rows.reduce(function (acc, x) { return acc + x.score; }, 0) / rows.length;
        return { val: avg.toFixed(2), err: false };
      }
      // IF(B2>=8,"Giỏi","Đạt")
      var mIf = up.match(/^=IF\(B2>=(\d+(?:\.\d+)?),"([^"]+)","([^"]+)"\)$/);
      if (mIf) {
        var th = parseFloat(mIf[1]);
        return { val: r.score >= th ? mIf[2] : mIf[3], err: false };
      }
      // Absolute vs Relative multiply: =C2*$E$2 vs =C2*E2
      if (/^=C2\*\$E\$2$/.test(up) || /^=\$E\$2\*C2$/.test(up)) {
        return { val: (r.baseBonus * rateVal).toLocaleString("vi-VN"), err: false };
      }
      if (/^=C2\*E2$/.test(up) || /^=E2\*C2$/.test(up)) {
        if (rowIdx === 0) return { val: (r.baseBonus * rateVal).toLocaleString("vi-VN"), err: false };
        return { val: "0 (Trượt sang E" + (rowIdx + 2) + " rỗng!)", err: true };
      }
      // XLOOKUP / VLOOKUP demo
      if (/VLOOKUP|XLOOKUP/.test(up)) {
        return { val: r.score >= 8.5 ? "Xuất sắc" : r.score >= 7 ? "Khá" : "Trung bình", err: false };
      }
      return { val: "#NAME? (Thử nút mẫu bên dưới)", err: true };
    }

    host.innerHTML =
      '<div class="sb-card">' +
        '<div class="sb-card__head">' +
          '<div>' +
            '<span class="sb-eyebrow">MICROSOFT EXCEL SANDBOX</span>' +
            '<h3 class="sb-title">Bảng tính trực tiếp: Gõ công thức fx &amp; Kéo Fill Handle</h3>' +
          '</div>' +
          '<button type="button" class="btn btn--primary btn--sm" data-x-fill>Kéo công thức xuống ↓</button>' +
        '</div>' +
        '<div class="sb-fx-bar">' +
          '<span class="sb-fx-tag">fx</span>' +
          '<input type="text" class="sb-fx-input" data-x-input value="=C2*$E$2" aria-label="Thanh công thức Excel cho ô D2">' +
          '<button type="button" class="btn btn--secondary btn--sm" data-x-run>Chạy</button>' +
        '</div>' +
        '<div class="sb-toolbar">' +
          '<button type="button" class="sb-btn" data-x-preset="=C2*E2">Thử lỗi quên $: =C2*E2</button>' +
          '<button type="button" class="sb-btn is-on" data-x-preset="=C2*$E$2">Khóa $ chuẩn: =C2*$E$2</button>' +
          '<button type="button" class="sb-btn" data-x-preset=\'==IF(B2>=8,"GIOI","DAT")\'>Hàm IF</button>' +
          '<button type="button" class="sb-btn" data-x-preset="=AVERAGE(B2:B4)">Hàm AVERAGE</button>' +
        '</div>' +
        '<div class="sb-sheet-wrap" data-x-grid></div>' +
        '<div data-x-note class="sb-note"></div>' +
        '<div data-x-goals></div>' +
      '</div>';

    // Fix preset double-equals typo cleanly
    var ifBtn = host.querySelector('[data-x-preset^="==IF"]');
    if (ifBtn) ifBtn.setAttribute("data-x-preset", '=IF(B2>=8,"Giỏi","Đạt")');

    function render() {
      var inp = host.querySelector("[data-x-input]");
      if (inp && inp.value !== formulaText) inp.value = formulaText;
      var up = formulaText.toUpperCase().replace(/\s+/g, "");
      if (/\$E\$2/.test(up) && filledDown) lockedOk = true;
      if (/^=IF\(/.test(up)) usedIf = true;
      if (/^=(SUM|AVERAGE)\(/.test(up)) usedSum = true;

      var bodyRows = rows.map(function (r, idx) {
        var showFormula = idx === 0 || filledDown;
        var res = showFormula ? evalFormulaForRow(formulaText, idx) : { val: "— (bấm Kéo xuống)", err: false };
        var eCell = idx === 0 ? '<td class="sb-cell-const"><b>' + rateVal + '</b> <small>($E$2)</small></td>' : '<td class="sb-cell-empty">(trống)</td>';
        return (
          "<tr>" +
            '<td class="sb-row-num">' + (idx + 2) + "</td>" +
            "<td>" + esc(r.name) + "</td>" +
            '<td class="sb-num">' + r.score.toFixed(1) + "</td>" +
            '<td class="sb-num">' + r.baseBonus.toLocaleString("vi-VN") + "</td>" +
            '<td class="sb-cell-res' + (res.err ? " is-err" : showFormula ? " is-ok" : "") + '">' + esc(res.val) + "</td>" +
            eCell +
          "</tr>"
        );
      }).join("");

      host.querySelector("[data-x-grid]").innerHTML =
        '<table class="sb-excel-tbl">' +
          "<thead><tr><th></th><th>A (Sinh viên)</th><th>B (Điểm)</th><th>C (Mức gốc)</th><th>D (Công thức)</th><th>E (Hệ số)</th></tr></thead>" +
          "<tbody>" + bodyRows + "</tbody>" +
        "</table>";

      var noteEl = host.querySelector("[data-x-note]");
      if (filledDown && /^=C2\*E2$/i.test(up)) {
        noteEl.className = "sb-note is-warn";
        noteEl.innerHTML = "⚠ <b>Phát hiện lỗi tham chiếu tương đối:</b> D3 và D4 tự trượt sang ô E3, E4 (trống) nên ra 0! Bấm <b>=C2*$E$2</b> rồi kéo lại để khóa ô hệ số.";
      } else if (filledDown && /\$E\$2/.test(up)) {
        noteEl.className = "sb-note is-ok";
        noteEl.innerHTML = "✓ <b>Chuẩn xác!</b> Ký hiệu <code>$E$2</code> (nhấn F4) giữ cố định ô hệ số 1.5 cho toàn bộ cột khi kéo Fill Handle.";
      } else {
        noteEl.className = "sb-note";
        noteEl.innerHTML = "Gõ công thức vào thanh <code>fx</code> hoặc chọn nút mẫu rồi nhấn <b>Kéo công thức xuống ↓</b> để quan sát kết quả từng dòng.";
      }

      var goals = [
        { label: "Kéo công thức có khóa $E$2", done: lockedOk },
        { label: "Thử hàm điều kiện IF()", done: usedIf },
        { label: "Thử hàm tổng hợp SUM/AVERAGE", done: usedSum }
      ];
      host.querySelector("[data-x-goals]").innerHTML = renderGoalsHtml(goals);
      notifyProgress(opts, goals);
    }

    host.addEventListener("click", function (e) {
      var pre = e.target.closest("[data-x-preset]");
      if (pre) {
        formulaText = pre.getAttribute("data-x-preset");
        host.querySelectorAll("[data-x-preset]").forEach(function (b) { b.classList.toggle("is-on", b === pre); });
        render();
        return;
      }
      if (e.target.closest("[data-x-run]")) {
        formulaText = host.querySelector("[data-x-input]").value;
        render();
        return;
      }
      if (e.target.closest("[data-x-fill]")) {
        formulaText = host.querySelector("[data-x-input]").value;
        filledDown = true;
        render();
      }
    });
    host.addEventListener("keydown", function (e) {
      if (e.target.matches("[data-x-input]") && e.key === "Enter") {
        e.preventDefault();
        formulaText = e.target.value;
        render();
      }
    });
    render();
  }

  /* ============================================================
     3. MINI POWERPOINT SANDBOX (Slide Master + 1-6-6 + Highlight)
     ============================================================ */
  function mountPowerPointSandbox(host, lesson, opts) {
    var st = { master: false, actionTitle: false, rule66: false, highlight: false, picPaste: false, pt: 14 };

    host.innerHTML =
      '<div class="sb-card">' +
        '<div class="sb-card__head">' +
          '<div>' +
            '<span class="sb-eyebrow">MICROSOFT POWERPOINT SANDBOX</span>' +
            '<h3 class="sb-title">Phòng thiết kế Slide Master, Quy tắc 1–6–6 &amp; Biểu đồ</h3>' +
          '</div>' +
          '<span class="badge badge--info" data-p-score>0/5 chuẩn</span>' +
        '</div>' +
        '<div class="sb-toolbar">' +
          '<button type="button" class="sb-btn" data-p-t="master">Slide Master</button>' +
          '<button type="button" class="sb-btn" data-p-t="actionTitle">Action Title</button>' +
          '<button type="button" class="sb-btn" data-p-t="rule66">Rút gọn 1–6–6</button>' +
          '<button type="button" class="sb-btn" data-p-t="highlight">Highlight biểu đồ</button>' +
          '<button type="button" class="sb-btn" data-p-t="picPaste">Dán dạng Picture</button>' +
        '</div>' +
        '<div class="sb-slider-row">' +
          '<span>Cỡ chữ nội dung (≥ 18 pt): <b data-p-pt-val>14 pt</b></span>' +
          '<input type="range" min="12" max="24" step="1" value="14" data-p-pt aria-label="Cỡ chữ nội dung Slide">' +
        '</div>' +
        '<div class="sb-ppt-canvas" data-p-stage></div>' +
        '<div data-p-goals></div>' +
      '</div>';

    function render() {
      host.querySelectorAll("[data-p-t]").forEach(function (b) { b.classList.toggle("is-on", !!st[b.getAttribute("data-p-t")]); });
      host.querySelector("[data-p-pt-val]").textContent = st.pt + " pt";
      var okFont = st.pt >= 18;
      var score = (st.master ? 1 : 0) + (st.actionTitle ? 1 : 0) + (st.rule66 ? 1 : 0) + (st.highlight ? 1 : 0) + (okFont ? 1 : 0);
      var bdg = host.querySelector("[data-p-score]");
      bdg.textContent = score + "/5 chuẩn";
      bdg.className = "badge " + (score === 5 ? "badge--success" : "badge--info");

      var titleTxt = st.actionTitle
        ? "Tỷ lệ nộp bài đúng hạn tăng 24% sau khi áp dụng Split-View"
        : "Báo cáo tình hình học tập học kỳ 1";

      var bodyHtml = st.rule66
        ? '<ul class="sb-ppt-list" style="font-size:' + Math.round(st.pt * 0.78) + 'pt;"><li>Tỷ lệ nộp đúng hạn: <b>92%</b></li><li>Điểm thực hành tăng <b>+1.4 điểm</b></li><li>100% đồng bộ từ Slide Master</li></ul>'
        : '<p style="font-size:' + Math.round(st.pt * 0.72) + 'pt; opacity:0.85; line-height:1.35;">Trong học kỳ vừa qua toàn bộ sinh viên đăng ký học phần đã thực hiện nộp bài qua hệ thống trực tuyến và ghi nhận tỷ lệ đúng hạn tăng đáng kể so với phương thức gửi tệp đính kèm qua email rời rạc trước đây...</p>';

      var bars = [54, 68, 92].map(function (v, idx) {
        var col = st.highlight ? (idx === 2 ? "#38bdf8" : "#475569") : ["#f59e0b", "#ec4899", "#22c55e"][idx];
        return '<div class="sb-ppt-bar"><div style="height:' + Math.round(v * 0.48) + 'px; background:' + col + ';"></div><span>K' + (idx + 1) + "</span></div>";
      }).join("");

      host.querySelector("[data-p-stage]").innerHTML =
        '<div class="sb-ppt-slide">' +
          '<div class="sb-ppt-master-bar">' +
            '<span>' + (st.master ? "★ LOGO KHOA CNTT • FONT ĐỒNG BỘ" : "(Chưa bật Slide Master)") + "</span>" +
            '<span>' + (st.master ? "Slide 02 / 08" : "") + "</span>" +
          "</div>" +
          '<div class="sb-ppt-title">' + esc(titleTxt) + "</div>" +
          '<div class="sb-ppt-grid">' +
            "<div>" + bodyHtml + "</div>" +
            '<div class="sb-ppt-chart">' +
              '<div class="sb-ppt-bars">' + bars + "</div>" +
              '<small>' + (st.picPaste ? "✓ Đã dán Picture (An toàn)" : "⚠ Đang Embed Workbook") + "</small>" +
            "</div>" +
          "</div>" +
        "</div>";

      var goals = [
        { label: "Bật Slide Master đồng bộ", done: st.master },
        { label: "Viết Action Title + rút gọn 1–6–6", done: st.actionTitle && st.rule66 },
        { label: "Cỡ chữ ≥ 18 pt & Highlight biểu đồ", done: okFont && st.highlight }
      ];
      host.querySelector("[data-p-goals]").innerHTML = renderGoalsHtml(goals);
      notifyProgress(opts, goals);
    }

    host.addEventListener("click", function (e) {
      var b = e.target.closest("[data-p-t]");
      if (b) { var k = b.getAttribute("data-p-t"); st[k] = !st[k]; render(); }
    });
    host.addEventListener("input", function (e) {
      if (e.target.matches("[data-p-pt]")) { st.pt = Number(e.target.value); render(); }
    });
    render();
  }

  /* ============================================================
     4. AI + PII GATE SANDBOX (ch1-12, ch4-06)
     ============================================================ */
  function mountAiPiiSandbox(host, lesson, opts) {
    var st = { piiDone: false, cgse: { C: true, G: true, S: false, E: false }, ranAi: false, flaggedSum: false, flaggedDate: false };

    host.innerHTML =
      '<div class="sb-card">' +
        '<div class="sb-card__head">' +
          '<div>' +
            '<span class="sb-eyebrow">AI AN TOÀN &amp; KIỂM CHỨNG SANDBOX</span>' +
            '<h3 class="sb-title">Quy trình 3 bước: Ẩn danh PII → CGSE → Bắt lỗi AI</h3>' +
          '</div>' +
        '</div>' +
        '<div data-ai-body></div>' +
        '<div data-ai-goals></div>' +
      '</div>';

    function render() {
      var cgseCount = (st.cgse.C ? 1 : 0) + (st.cgse.G ? 1 : 0) + (st.cgse.S ? 1 : 0) + (st.cgse.E ? 1 : 0);
      var step1 =
        '<div class="sb-ai-step">' +
          '<div class="sb-ai-step__head"><b>Bước 1 (Bắt buộc trước khi hỏi AI): Ẩn danh dữ liệu PII</b>' +
            '<button type="button" class="btn ' + (st.piiDone ? "btn--secondary" : "btn--primary") + ' btn--sm" data-ai-pii>' + (st.piiDone ? "✓ Đã ẩn danh PII" : "Xóa Họ tên, CCCD, SĐT") + "</button>" +
          "</div>" +
          '<div class="sb-ai-data">' +
            (st.piiDone
              ? '<span style="color:#059669; font-weight:700;">NV_01 | Doanh số: 18 tr | Thưởng: 12 tr</span><br><span style="color:#059669; font-weight:700;">NV_02 | Doanh số: 12 tr | Thưởng: 6 tr</span> <small>(An toàn NĐ 13/2023 ✓)</small>'
              : '<span class="sb-pii-red">Nguyễn Văn Hùng | CCCD: 079098012345 | SĐT: 0912345678</span> | Thưởng: 12 tr<br><span class="sb-pii-red">Trần Thị Mai | CCCD: 079099054321 | SĐT: 0987654321</span> | Thưởng: 6 tr') +
          "</div>" +
        "</div>";

      var step2 =
        '<div class="sb-ai-step' + (st.piiDone ? "" : " is-locked") + '">' +
          '<div class="sb-ai-step__head"><b>Bước 2: Lắp đủ 4 thành phần Prompt CGSE (' + cgseCount + '/4)</b>' +
            '<button type="button" class="btn btn--primary btn--sm" data-ai-run' + (!st.piiDone || cgseCount < 4 ? " disabled" : "") + ">Gửi AI mô phỏng ▶</button>" +
          "</div>" +
          '<div class="sb-toolbar">' +
            '<button type="button" class="sb-btn' + (st.cgse.C ? " is-on" : "") + '" data-ai-c="C"' + (st.piiDone ? "" : " disabled") + '>C: Bối cảnh</button>' +
            '<button type="button" class="sb-btn' + (st.cgse.G ? " is-on" : "") + '" data-ai-c="G"' + (st.piiDone ? "" : " disabled") + '>G: Mục tiêu</button>' +
            '<button type="button" class="sb-btn' + (st.cgse.S ? " is-on" : "") + '" data-ai-c="S"' + (st.piiDone ? "" : " disabled") + '>S: Nguồn đã ẩn danh</button>' +
            '<button type="button" class="sb-btn' + (st.cgse.E ? " is-on" : "") + '" data-ai-c="E"' + (st.piiDone ? "" : " disabled") + '>E: Luật cấm bịa số</button>' +
          "</div>" +
        "</div>";

      var step3 = st.ranAi
        ? '<div class="sb-ai-step">' +
            '<div class="sb-ai-step__head"><b>Bước 3: Bấm vào 2 chi tiết AI bịa đặt (Hallucination) để kiểm chứng</b></div>' +
            '<div class="sb-ai-out">' +
              'AI trả lời: "Tổng tiền thưởng 2 nhân sự là ' +
              '<button type="button" class="sb-ai-flag' + (st.flaggedSum ? " is-caught" : "") + '" data-ai-flag="sum">25 triệu đồng</button>' +
              ' (thực tế 12 + 6 = 18 tr). Hạn chi trả bắt buộc là ' +
              '<button type="button" class="sb-ai-flag' + (st.flaggedDate ? " is-caught" : "") + '" data-ai-flag="date">ngày 12/12/2026</button>' +
              ' (không có trong nguồn)."' +
            "</div>" +
          "</div>"
        : "";

      host.querySelector("[data-ai-body]").innerHTML = step1 + step2 + step3;
      var goals = [
        { label: "Ẩn danh PII trước khi hỏi AI", done: st.piiDone },
        { label: "Lắp đủ 4/4 thành phần CGSE & chạy", done: st.ranAi },
        { label: "Bắt đủ 2 lỗi ảo giác của AI", done: st.flaggedSum && st.flaggedDate }
      ];
      host.querySelector("[data-ai-goals]").innerHTML = renderGoalsHtml(goals);
      notifyProgress(opts, goals);
    }

    host.addEventListener("click", function (e) {
      if (e.target.closest("[data-ai-pii]")) { st.piiDone = !st.piiDone; if (!st.piiDone) st.ranAi = false; render(); return; }
      var cBtn = e.target.closest("[data-ai-c]");
      if (cBtn && st.piiDone) { var k = cBtn.getAttribute("data-ai-c"); st.cgse[k] = !st.cgse[k]; render(); return; }
      if (e.target.closest("[data-ai-run]") && st.piiDone) { st.ranAi = true; render(); return; }
      var fl = e.target.closest("[data-ai-flag]");
      if (fl) {
        if (fl.getAttribute("data-ai-flag") === "sum") st.flaggedSum = true;
        else st.flaggedDate = true;
        render();
      }
    });
    render();
  }

  /* ============================================================
     5. INTERACTIVE CLI & NETWORK TERMINAL SANDBOX (Ch2 & Ch3)
     ============================================================ */
  function mountCliNetworkSandbox(host, lesson, opts) {
    var isNet = String(lesson && lesson.chapterId || "") === "ch3";
    var shell = "ps";
    var cwd = "/CSE122";
    var fs = {
      "/CSE122": ["BaoCao/", "Data/", "notes.txt", "slide.pptx"],
      "/CSE122/BaoCao": ["ch2.docx", "tongket.pdf"],
      "/CSE122/Data": ["sensor.csv"]
    };
    var ranBasic = false, ranNetOrMkdir = false, ranPipeOrDns = false;
    var lines = [
      isNet
        ? "Mini Network Terminal sẵn sàng! Gõ hoặc bấm lệnh: ipconfig /all, ping tlu.edu.vn, nslookup tlu.edu.vn, tracert tlu.edu.vn"
        : "Mini CLI Terminal sẵn sàng! Gõ thật hoặc bấm lệnh: pwd, ls, cd BaoCao, mkdir Lab01, clear"
    ];

    host.innerHTML =
      '<div class="sb-card">' +
        '<div class="sb-card__head">' +
          '<div>' +
            '<span class="sb-eyebrow">' + (isNet ? "NETWORK DIAGNOSTICS TERMINAL" : "OS & CLI TERMINAL SANDBOX") + '</span>' +
            '<h3 class="sb-title">' + (isNet ? "Chẩn đoán mạng thật: ipconfig, ping, nslookup, HTTP" : "Gõ lệnh dòng lệnh thật (PowerShell / Bash)") + '</h3>' +
          '</div>' +
          '<div class="row" style="gap:4px;">' +
            '<button type="button" class="sb-btn is-on" data-sh="ps">PowerShell</button>' +
            '<button type="button" class="sb-btn" data-sh="bash">Bash</button>' +
          '</div>' +
        '</div>' +
        '<div class="sb-toolbar">' +
          (isNet
            ? '<button type="button" class="sb-btn" data-qcmd="ipconfig /all">ipconfig /all</button>' +
              '<button type="button" class="sb-btn" data-qcmd="ping tlu.edu.vn">ping tlu.edu.vn</button>' +
              '<button type="button" class="sb-btn" data-qcmd="nslookup tlu.edu.vn">nslookup tlu.edu.vn</button>' +
              '<button type="button" class="sb-btn" data-qcmd="curl -I https://lms.tlu.edu.vn">HTTP Header</button>'
            : '<button type="button" class="sb-btn" data-qcmd="pwd">pwd</button>' +
              '<button type="button" class="sb-btn" data-qcmd="ls">ls</button>' +
              '<button type="button" class="sb-btn" data-qcmd="cd BaoCao">cd BaoCao</button>' +
              '<button type="button" class="sb-btn" data-qcmd="cd ..">cd ..</button>' +
              '<button type="button" class="sb-btn" data-qcmd="mkdir ThucHanh">mkdir ThucHanh</button>') +
        '</div>' +
        '<div class="sb-term-out" data-term-out></div>' +
        '<form class="sb-term-form" data-term-form>' +
          '<span class="sb-term-prompt" data-term-prompt>PS C:\\CSE122&gt;</span>' +
          '<input type="text" class="sb-term-in" data-term-in placeholder="Gõ lệnh rồi nhấn Enter (vd: help)..." aria-label="Ô nhập câu lệnh Terminal">' +
          '<button type="submit" class="btn btn--primary btn--sm">Chạy</button>' +
        '</form>' +
        '<div data-term-goals></div>' +
      '</div>';

    function exec(rawCmd) {
      var cmd = String(rawCmd || "").trim();
      if (!cmd) return;
      var low = cmd.toLowerCase();
      var prefix = shell === "ps" ? ("PS C:" + cwd.replace(/\//g, "\\") + "> ") : ("student@cse122:" + cwd + "$ ");
      var out = "";

      if (low === "clear" || low === "cls") {
        lines = ["Màn hình đã được làm sạch."];
        render();
        return;
      } else if (low === "help") {
        out = "Lệnh hỗ trợ: pwd, ls/dir, cd <thư_mục>, cd .., mkdir <tên>, ipconfig /all, ping tlu.edu.vn, nslookup tlu.edu.vn, tracert tlu.edu.vn, curl -I https://lms.tlu.edu.vn, clear";
      } else if (low === "pwd") {
        ranBasic = true;
        out = shell === "ps" ? ("C:" + cwd.replace(/\//g, "\\")) : cwd;
      } else if (low === "ls" || low === "dir") {
        ranBasic = true;
        out = (fs[cwd] || []).join("   ") || "(trống)";
      } else if (low === "cd ..") {
        ranBasic = true;
        cwd = "/CSE122";
        out = "Đã chuyển lên thư mục cha: " + cwd;
      } else if (low.indexOf("cd ") === 0) {
        ranBasic = true;
        var target = cmd.slice(3).trim().replace(/\/$/, "");
        var nextPath = (cwd === "/" ? "" : cwd) + "/" + target;
        if (fs[nextPath]) { cwd = nextPath; out = "Đang ở trong: " + cwd; }
        else out = "Không tìm thấy thư mục '" + target + "'. Gõ 'ls' để xem danh sách.";
      } else if (low.indexOf("mkdir ") === 0) {
        ranNetOrMkdir = true;
        var folder = cmd.slice(6).trim().replace(/[\/\\]/g, "");
        if (!folder) out = "Hãy nhập tên thư mục (vd: mkdir Lab01)";
        else {
          if ((fs[cwd] || []).indexOf(folder + "/") === -1) fs[cwd].push(folder + "/");
          fs[cwd + "/" + folder] = [];
          out = "Đã tạo thư mục mới: " + folder + "/";
        }
      } else if (low.indexOf("ipconfig") === 0 || low === "ifconfig") {
        ranBasic = true;
        out = "IPv4 Address. . . . : 192.168.1.24\nSubnet Mask . . . . : 255.255.255.0\nDefault Gateway . . : 192.168.1.1\nDNS Servers . . . . : 8.8.8.8, 1.1.1.1";
      } else if (low.indexOf("ping ") === 0) {
        ranNetOrMkdir = true;
        var hostName = cmd.slice(5).trim() || "tlu.edu.vn";
        out = "Pinging " + hostName + " [118.70.128.45] with 32 bytes of data:\nReply from 118.70.128.45: bytes=32 time=14ms TTL=56\nReply from 118.70.128.45: bytes=32 time=13ms TTL=56\nPackets: Sent = 2, Received = 2, Lost = 0 (0% loss)";
      } else if (low.indexOf("nslookup") === 0) {
        ranPipeOrDns = true;
        out = "Server:  dns.google (8.8.8.8)\nName:    tlu.edu.vn\nAddress: 118.70.128.45";
      } else if (low.indexOf("tracert") === 0 || low.indexOf("traceroute") === 0) {
        ranPipeOrDns = true;
        out = "1    1 ms   192.168.1.1 (Router LAN)\n2    6 ms   10.20.0.1 (ISP Gateway)\n3   14 ms   118.70.128.45 (tlu.edu.vn)";
      } else if (low.indexOf("curl") === 0) {
        ranPipeOrDns = true;
        out = "HTTP/2 200 OK\ncontent-type: text/html; charset=utf-8\nstrict-transport-security: max-age=31536000";
      } else if (low.indexOf("|") !== -1) {
        ranPipeOrDns = true;
        var list = (fs[cwd] || []).filter(function (f) { return f.toLowerCase().indexOf("pdf") !== -1 || f.toLowerCase().indexOf("txt") !== -1; });
        out = list.length ? list.join("\n") : "(không khớp bộ lọc)";
      } else {
        out = "Lệnh '" + cmd + "' chưa có trong môi trường mô phỏng. Gõ 'help' để xem các lệnh hỗ trợ.";
      }

      lines.push(prefix + cmd + "\n" + out);
      if (lines.length > 6) lines = lines.slice(-6);
      render();
    }

    function render() {
      host.querySelectorAll("[data-sh]").forEach(function (b) { b.classList.toggle("is-on", b.getAttribute("data-sh") === shell); });
      var pr = host.querySelector("[data-term-prompt]");
      if (pr) pr.textContent = shell === "ps" ? ("PS C:" + cwd.replace(/\//g, "\\") + ">") : ("$ " + cwd + ":");
      var outEl = host.querySelector("[data-term-out]");
      outEl.textContent = lines.join("\n\n");
      outEl.scrollTop = outEl.scrollHeight;

      var goals = isNet
        ? [
            { label: "Kiểm tra IP bằng ipconfig", done: ranBasic },
            { label: "Kiểm tra kết nối bằng ping", done: ranNetOrMkdir },
            { label: "Tra DNS (nslookup) hoặc HTTP", done: ranPipeOrDns }
          ]
        : [
            { label: "Điều hướng với pwd / ls / cd", done: ranBasic },
            { label: "Tạo thư mục mới (mkdir)", done: ranNetOrMkdir }
          ];
      host.querySelector("[data-term-goals]").innerHTML = renderGoalsHtml(goals);
      notifyProgress(opts, goals);
    }

    host.addEventListener("click", function (e) {
      var sh = e.target.closest("[data-sh]");
      if (sh) { shell = sh.getAttribute("data-sh"); render(); return; }
      var q = e.target.closest("[data-qcmd]");
      if (q) { exec(q.getAttribute("data-qcmd")); }
    });
    host.querySelector("[data-term-form]").addEventListener("submit", function (e) {
      e.preventDefault();
      var inp = host.querySelector("[data-term-in]");
      exec(inp.value);
      inp.value = "";
    });
    render();
  }

  /* ============================================================
     6. SECURITY & ALGORITHM TRACE TABLE SANDBOX (Ch4 & Ch5)
     ============================================================ */
  function mountSecurityAlgoSandbox(host, lesson, opts) {
    var isAlgo = String(lesson && lesson.chapterId || "") === "ch5";

    if (!isAlgo) {
      /* Ch4 Security Quick Lab: URL Phishing + Passphrase Check */
      var urls = [
        { u: "https://lms.tlu.edu.vn/login", safe: true, reason: "HTTPS + tên miền gốc chuẩn tlu.edu.vn." },
        { u: "https://tlu.edu.vn.verify-acc.xyz/login", safe: false, reason: "Bẫy Subdomain! Tên miền gốc thực sự là verify-acc.xyz." },
        { u: "http://tlu-edu-vn.com/hocbong", safe: false, reason: "Không có HTTPS và giả mạo bằng dấu gạch ngang tlu-edu-vn.com." }
      ];
      var picked = {};
      host.innerHTML =
        '<div class="sb-card">' +
          '<div class="sb-card__head"><div><span class="sb-eyebrow">SECURITY CHECK SANDBOX</span><h3 class="sb-title">Phân loại nhanh 3 đường link: An toàn hay Phishing?</h3></div></div>' +
          '<div class="sb-sec-list" data-sec-list></div>' +
          '<div data-sec-goals></div>' +
        '</div>';

      function renderSec() {
        host.querySelector("[data-sec-list]").innerHTML = urls.map(function (item, idx) {
          var ans = picked[idx];
          var isRight = ans !== undefined && ans === item.safe;
          return (
            '<div class="sb-sec-item">' +
              '<code class="sb-sec-url">' + esc(item.u) + "</code>" +
              '<div class="row" style="gap:6px; margin-top:6px;">' +
                '<button type="button" class="sb-btn' + (ans === true ? " is-on" : "") + '" data-sec-i="' + idx + '" data-sec-v="1">An toàn</button>' +
                '<button type="button" class="sb-btn' + (ans === false ? " is-on" : "") + '" data-sec-i="' + idx + '" data-sec-v="0">Giả mạo (Phishing)</button>' +
              "</div>" +
              (ans !== undefined ? '<p class="sb-sec-fb ' + (isRight ? "is-ok" : "is-err") + '">' + (isRight ? "✓ Chính xác: " : "✕ Chưa đúng: ") + esc(item.reason) + "</p>" : "") +
            "</div>"
          );
        }).join("");
        var rightCnt = urls.filter(function (it, idx) { return picked[idx] === it.safe; }).length;
        var goals = [
          { label: "Kiểm định tối thiểu 1 đường link", done: Object.keys(picked).length >= 1 },
          { label: "Phân loại đúng cả 3/3 link", done: rightCnt === 3 }
        ];
        host.querySelector("[data-sec-goals]").innerHTML = renderGoalsHtml(goals);
        notifyProgress(opts, goals);
      }

      host.addEventListener("click", function (e) {
        var b = e.target.closest("[data-sec-i]");
        if (!b) return;
        picked[Number(b.getAttribute("data-sec-i"))] = b.getAttribute("data-sec-v") === "1";
        renderSec();
      });
      renderSec();
      return;
    }

    /* Ch5 Algorithm Live Step-by-Step Trace Table (Binary Search) */
    var arr = [12, 25, 38, 50, 64, 79, 91];
    var target = 79;
    var traceSteps = [
      { step: 1, left: 0, right: 6, mid: 3, val: 50, cmp: "50 < 79 → Bỏ nửa trái, left = 4" },
      { step: 2, left: 4, right: 6, mid: 5, val: 79, cmp: "79 == 79 → TÌM THẤY tại chỉ số mid = 5!" }
    ];
    var curStep = 0;

    host.innerHTML =
      '<div class="sb-card">' +
        '<div class="sb-card__head">' +
          '<div><span class="sb-eyebrow">TRACE TABLE SANDBOX</span><h3 class="sb-title">Chạy từng bước Tìm kiếm nhị phân (tìm x = 79)</h3></div>' +
          '<div class="row" style="gap:6px;">' +
            '<button type="button" class="btn btn--primary btn--sm" data-al-next>Bước kế ▶</button>' +
            '<button type="button" class="btn btn--secondary btn--sm" data-al-reset>Làm lại</button>' +
          '</div>' +
        '</div>' +
        '<div data-al-stage></div>' +
        '<div data-al-goals></div>' +
      '</div>';

    function renderAlgo() {
      var s = curStep > 0 ? traceSteps[curStep - 1] : null;
      var boxes = arr.map(function (v, idx) {
        var cls = "sb-arr-cell";
        if (s) {
          if (idx === s.mid) cls += s.val === target ? " is-hit" : " is-mid";
          else if (idx < s.left || idx > s.right) cls += " is-elim";
        }
        return '<div class="' + cls + '"><small>[' + idx + "]</small><b>" + v + "</b></div>";
      }).join("");

      var rowsHtml = traceSteps.slice(0, curStep).map(function (t) {
        return "<tr><td>Bước " + t.step + "</td><td>" + t.left + "</td><td>" + t.right + "</td><td><b>" + t.mid + "</b></td><td>" + t.val + "</td><td>" + esc(t.cmp) + "</td></tr>";
      }).join("");

      host.querySelector("[data-al-stage]").innerHTML =
        '<div class="sb-arr-row">' + boxes + "</div>" +
        (curStep > 0
          ? '<table class="sb-excel-tbl" style="margin-top:10px;"><thead><tr><th>Vòng</th><th>left</th><th>right</th><th>mid</th><th>A[mid]</th><th>Quyết định</th></tr></thead><tbody>' + rowsHtml + "</tbody></table>"
          : '<p class="sb-note">Bấm <b>Bước kế ▶</b> để theo dõi máy tính chia đôi mảng và điền từng dòng vào Bảng dò vết (Trace Table)!</p>');

      var goals = [
        { label: "Chạy bước 1 (so sánh A[mid])", done: curStep >= 1 },
        { label: "Hoàn tất tìm thấy x = 79 sau 2 bước", done: curStep >= 2 }
      ];
      host.querySelector("[data-al-goals]").innerHTML = renderGoalsHtml(goals);
      notifyProgress(opts, goals);
    }

    host.addEventListener("click", function (e) {
      if (e.target.closest("[data-al-next]") && curStep < traceSteps.length) { curStep++; renderAlgo(); return; }
      if (e.target.closest("[data-al-reset]")) { curStep = 0; renderAlgo(); }
    });
    renderAlgo();
  }

  function mount(container, lesson, opts) {
    if (!container) return;
    container.innerHTML = "";
    var type = resolveSandboxType(lesson);
    if (type === "word") mountWordSandbox(container, lesson, opts);
    else if (type === "excel") mountExcelSandbox(container, lesson, opts);
    else if (type === "powerpoint") mountPowerPointSandbox(container, lesson, opts);
    else if (type === "ai-pii") mountAiPiiSandbox(container, lesson, opts);
    else if (type === "cli-network") mountCliNetworkSandbox(container, lesson, opts);
    else mountSecurityAlgoSandbox(container, lesson, opts);
    return type;
  }

  global.THPPracticeSandboxes = {
    resolveSandboxType: resolveSandboxType,
    mount: mount
  };
})(window);
