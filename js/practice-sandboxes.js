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
     SHARED EXCEL FLUENT / WPS RIBBON ICON & HTML BUILDER
     (Home | Insert | Page Layout — khớp 3 ảnh mẫu)
     ============================================================ */
  function mseSvg(inner, sz) {
    var s = sz || 20;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="#334155" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + "</svg>";
  }

  var MSE_ICO = {
    // Home — Clipboard
    formatPainter: mseSvg('<path d="M5 10h14v3H5z"/><path d="M7 10V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4"/><path d="M12 13v4a2 2 0 0 1-2 2h0a2 2 0 0 1-2-2v-1" stroke="#ea580c"/><path d="M5 13l1 5h12l1-5"/>', 21),
    paste: mseSvg('<rect x="5" y="4" width="11" height="14" rx="1.5"/><path d="M8 4V3a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1"/><rect x="11" y="9" width="8" height="11" rx="1" fill="#dbeafe" stroke="#2563eb"/>', 21),
    cut: mseSvg('<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8 7.5L19 18M8 16.5L19 6" stroke="#2563eb"/>', 15),
    copy: mseSvg('<rect x="4" y="4" width="10" height="12" rx="1.5"/><rect x="9" y="8" width="10" height="12" rx="1.5" fill="#dbeafe" stroke="#2563eb"/>', 15),
    // Home — Font
    borders: mseSvg('<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M12 4v16M4 12h16"/>', 15),
    fillColor: mseSvg('<path d="M5 11l6-6 7 7-5 5a2 2 0 0 1-2.8 0L5 11z"/><path d="M18 13s2 2 2 3.2a2 2 0 0 1-4 0C16 15 18 13 18 13z"/><rect x="3" y="19.5" width="18" height="3" rx="1" fill="#eab308" stroke="none"/>', 16),
    fontColor: mseSvg('<path d="M6 16l6-12 6 12M8.2 12h7.6" stroke-width="1.7"/><rect x="3" y="19.5" width="18" height="3" rx="1" fill="#dc2626" stroke="none"/>', 16),
    clearFmt: mseSvg('<path d="M4 16l8-9 7 6-5 6H7l-3-3z"/><path d="M10 19h10"/>', 15),
    // Home — Alignment
    vTop: mseSvg('<path d="M4 5h16M7 9h10"/>', 15),
    vMid: mseSvg('<path d="M4 10h16M7 14h10"/>', 15),
    vBot: mseSvg('<path d="M4 19h16M7 15h10"/>', 15),
    decInd: mseSvg('<path d="M10 6h10M10 10h10M10 14h10M4 18h16"/><path d="M7 9l-3 3 3 3" stroke="#2563eb"/>', 15),
    incInd: mseSvg('<path d="M10 6h10M10 10h10M10 14h10M4 18h16"/><path d="M4 9l3 3-3 3" stroke="#2563eb"/>', 15),
    hLeft: mseSvg('<path d="M4 6h16M4 12h11M4 18h14"/>', 15),
    hCenter: mseSvg('<path d="M4 6h16M7 12h10M5 18h14"/>', 15),
    hRight: mseSvg('<path d="M4 6h16M9 12h11M6 18h14"/>', 15),
    hJustify: mseSvg('<path d="M4 6h16M4 12h16M4 18h16"/>', 15),
    textDir: mseSvg('<path d="M4 5v14M20 5v14"/><path d="M9 12h6M10 9l-2 3 2 3M14 9l2 3-2 3" stroke="#2563eb"/>', 15),
    orient: mseSvg('<text x="5" y="14" font-size="10" font-family="Segoe UI,sans-serif" fill="#334155" stroke="none" transform="rotate(-32 10 12)">ab</text><path d="M6 19l11-8" stroke="#2563eb"/><path d="M14 10h4v4" stroke="#2563eb"/>', 21),
    wrapText: mseSvg('<path d="M4 6h16M4 11h13a3 3 0 0 1 0 6h-4"/><path d="M15 14l-3 3 3 3" stroke="#107c41"/><path d="M4 17h5"/>', 21),
    merge: mseSvg('<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M3 10h18M9 4v6M15 4v6"/><path d="M8 15h8" stroke="#107c41" stroke-width="1.8"/>', 21),
    // Home — Number
    fmtConv: mseSvg('<path d="M4 9h14l-3-3M20 15H6l3 3"/>', 14),
    coins: mseSvg('<ellipse cx="12" cy="7" rx="6" ry="2.5"/><path d="M6 7v5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V7"/><path d="M6 12v5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5"/>', 15),
    // Home — Cells & Styles
    rowsCols: mseSvg('<rect x="3" y="4" width="18" height="16" rx="1"/><rect x="3" y="4" width="18" height="5" fill="#bbf7d0" stroke="#107c41"/><path d="M9 4v16M15 9v11M3 14h18"/>', 16),
    sheets: mseSvg('<rect x="3" y="4" width="18" height="14" rx="1"/><path d="M3 9h18M9 4v14"/><path d="M5 18h6v2.5H5z" fill="#bbf7d0" stroke="#107c41"/>', 16),
    condFmt: mseSvg('<rect x="3" y="4" width="18" height="16" rx="1.5"/><rect x="4" y="5" width="8" height="5" fill="#bbf7d0" stroke="none"/><rect x="12" y="10" width="8" height="5" fill="#86efac" stroke="none"/><path d="M3 10h18M3 15h18M12 4v16"/>', 21),
    tblStyles: mseSvg('<rect x="3" y="4" width="14" height="13" rx="1"/><path d="M3 9h14M9 4v13"/><path d="M14 19l5-5" stroke="#ea580c" stroke-width="1.8"/>', 16),
    cellStyles: mseSvg('<path d="M7 4v16M17 4v16M4 8h16M4 16h16"/>', 15),
    // Home — Editing
    fill: mseSvg('<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M4 9h16"/><path d="M12 11v6M9.5 14.5L12 17l2.5-2.5" stroke="#107c41" stroke-width="1.8"/>', 21),
    autoSum: mseSvg('<path d="M18 5H7l6 7-6 7h11" stroke-width="1.7"/>', 21),
    sort: mseSvg('<path d="M4 7h9M4 12h7M4 17h5"/><path d="M17 5v14M14 16l3 3 3-3"/>', 21),
    filter: mseSvg('<path d="M4 5h16l-6.5 7.5V19l-3-1.5v-5L4 5z"/>', 21),
    freeze: mseSvg('<rect x="4" y="4" width="16" height="16" rx="1.5"/><rect x="4" y="4" width="8" height="8" fill="#bbf7d0" stroke="#107c41"/><path d="M12 4v16M4 12h16"/>', 21),
    find: mseSvg('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', 21),
    // Insert
    pivotTable: mseSvg('<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M4 9h16M9 4v16"/><path d="M17 12v5h-5" stroke="#107c41" stroke-width="1.8"/><path d="M15 14l2-2 2 2M14 15l-2 2 2 2" stroke="#107c41"/>', 21),
    pivotChart: mseSvg('<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M4 9h16M9 4v16"/><path d="M12 17v-3M15 17v-5M18 17v-2" stroke="#107c41" stroke-width="1.8"/>', 21),
    table: mseSvg('<rect x="4" y="4" width="16" height="16" rx="1.5"/><rect x="4" y="10" width="16" height="10" fill="#d1fae5" stroke="none"/><rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M4 9h16M4 14.5h16M10 9v11M15 9v11"/>', 21),
    pictures: mseSvg('<rect x="3" y="5" width="18" height="14" rx="1.5"/><circle cx="8.5" cy="9.5" r="1.5" fill="#f97316" stroke="#f97316"/><path d="M4 18l5-5 3 3 4-5 5 7" fill="#ffedd5" stroke="#ea580c"/>', 21),
    doc: mseSvg('<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 15h6"/>', 21),
    watermark: mseSvg('<path d="M12 3.5C12 3.5 6.5 10 6.5 14a5.5 5.5 0 0 0 11 0c0-4-5.5-10.5-5.5-10.5z"/><path d="M9.5 13c1 .8 2 .8 3 0s2-.8 3 0M9.5 16c1 .8 2 .8 3 0s2-.8 3 0"/>', 21),
    screenshot: mseSvg('<rect x="4" y="4" width="13" height="12" rx="1" stroke-dasharray="3 2"/><circle cx="15" cy="18" r="2" stroke="#2563eb"/><circle cx="19" cy="18" r="2" stroke="#2563eb"/><path d="M15.5 16.5L19 11M18.5 16.5L15 11" stroke="#2563eb"/>', 21),
    shapes: mseSvg('<rect x="4" y="4" width="10" height="10" rx="1"/><circle cx="15" cy="15" r="5" fill="#ffedd5" stroke="#ea580c"/>', 21),
    icons: mseSvg('<circle cx="8" cy="8" r="3"/><path d="M15 5l4 6h-8z"/><path d="M8 13l3 3-3 3-3-3z"/><rect x="14" y="14" width="5" height="5" rx=".5"/>', 21),
    wordArt: mseSvg('<path d="M6 19l6-14 6 14M8.5 14h7" stroke-width="1.8"/><path d="M14 5l6 14" stroke="#93c5fd" stroke-width="1.5"/>', 21),
    textBox: mseSvg('<rect x="4" y="5" width="16" height="14" rx="1" stroke-dasharray="3 2"/><rect x="3" y="4" width="2.5" height="2.5" fill="#2563eb" stroke="none"/><rect x="18.5" y="4" width="2.5" height="2.5" fill="#2563eb" stroke="none"/><rect x="3" y="17.5" width="2.5" height="2.5" fill="#2563eb" stroke="none"/><rect x="18.5" y="17.5" width="2.5" height="2.5" fill="#2563eb" stroke="none"/><path d="M9.5 15.5L12 9l2.5 6.5M10.3 13.5h3.4"/>', 21),
    chart: mseSvg('<path d="M4 19h16"/><rect x="5.5" y="11" width="3.5" height="8"/><rect x="10.5" y="6" width="3.5" height="13"/><rect x="15.5" y="9" width="3.5" height="10"/>', 21),
    chartCol: mseSvg('<path d="M4 19h16"/><rect x="6" y="11" width="3" height="8"/><rect x="11" y="6" width="3" height="13"/><rect x="16" y="13" width="3" height="6"/>', 15),
    chartLine: mseSvg('<path d="M4 19h16M4 5v14"/><path d="M6 15l4-5 4 3 5-7"/>', 15),
    chartPie: mseSvg('<circle cx="12" cy="12" r="7.5"/><path d="M12 4.5V12h7.5"/>', 15),
    chartScatter: mseSvg('<path d="M4 19h16M4 5v14"/><circle cx="9" cy="14" r="1.2" fill="#334155"/><circle cx="13" cy="10" r="1.2" fill="#334155"/><circle cx="17" cy="12" r="1.2" fill="#334155"/>', 15),
    sparklines: mseSvg('<path d="M4 19h16M4 5v14"/><path d="M6 16l4-5 3 2 6-7" stroke="#107c41" stroke-width="1.8"/>', 21),
    link: mseSvg('<path d="M10 14a4 4 0 0 1 0-5.7l3-3a4 4 0 0 1 5.7 5.7l-1.5 1.5"/><path d="M14 10a4 4 0 0 1 0 5.7l-3 3a4 4 0 0 1-5.7-5.7l1.5-1.5"/>', 21),
    equation: mseSvg('<path d="M4 13l2.5 5L10 6h10"/><path d="M13 11l5 6M18 11l-5 6"/>', 21),
    symbol: mseSvg('<path d="M5 18h4.5c-2-1.5-3-3.6-3-6a5.5 5.5 0 1 1 11 0c0 2.4-1 4.5-3 6H19"/>', 21),
    attach: mseSvg('<path d="M15.5 6.5l-7 7a3 3 0 0 0 4.2 4.2l7-7a4.5 4.5 0 0 0-6.4-6.4l-7 7a6 6 0 0 0 8.5 8.5l5-5"/>', 21),
    form: mseSvg('<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M9 5v14M13 10l2-2 2 2M13 14l2 2 2-2"/>', 15),
    camera: mseSvg('<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M8 7l1.5-2h5L16 7"/><circle cx="12" cy="13" r="3"/>', 15),
    resources: mseSvg('<path d="M5 6h14v13H5z"/><path d="M5 6l2-2h10l2 2"/><path d="M13 17c1-3 3-5 5-5-1 3-3 5-5 5z" fill="#fecaca" stroke="#dc2626"/>', 21),
    // Page Layout
    printPreview: mseSvg('<path d="M6 9V4h12v5"/><rect x="4" y="9" width="16" height="8" rx="1.5"/><circle cx="14" cy="16" r="3" fill="#fff"/><path d="M16.2 18.2L19 21"/>', 21),
    margins: mseSvg('<rect x="5" y="3.5" width="14" height="17" rx="1"/><path d="M9 3.5v17M15 3.5v17M5 7.5h14M5 16.5h14" stroke="#2563eb" stroke-width="1.2"/>', 21),
    pageOrient: mseSvg('<rect x="4" y="4" width="8" height="11" rx="1"/><rect x="9" y="11" width="11" height="8" rx="1" fill="#fff"/><path d="M15 5l3 3-3 3M18 8h-3" stroke="#2563eb"/>', 21),
    pageSize: mseSvg('<rect x="7" y="7" width="12" height="13" rx="1"/><path d="M7 4h12M4 7v13" stroke="#2563eb"/>', 21),
    printArea: mseSvg('<rect x="4" y="4" width="13" height="13" rx="1" stroke-dasharray="3 2"/><rect x="12" y="13" width="8" height="6" rx="1" fill="#fff"/><path d="M14 13v-2h4v2"/>', 21),
    printScale: mseSvg('<path d="M6 3h9l4 4v14H6z"/><path d="M10 11h4v4h-4z"/><path d="M10 11l-1.5-1.5M14 11l1.5-1.5M10 15l-1.5 1.5M14 15l1.5 1.5"/>', 21),
    printTitles: mseSvg('<rect x="4" y="4" width="12" height="15" rx="1"/><path d="M7 8h6M7 11h4"/><rect x="12" y="13" width="8" height="6" rx="1" fill="#fff"/>', 15),
    hdrFtr: mseSvg('<rect x="5" y="3" width="14" height="18" rx="1"/><rect x="7" y="5" width="10" height="3" fill="#dbeafe" stroke="#2563eb"/><rect x="7" y="16" width="10" height="3" fill="#dbeafe" stroke="#2563eb"/>', 15),
    pageBreakPrev: mseSvg('<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M4 13h16M13 4v16" stroke="#107c41" stroke-width="1.6"/>', 21),
    insPageBreak: mseSvg('<path d="M6 5h12v4H6zM6 15h12v4H6z"/><path d="M3 12h18" stroke="#2563eb" stroke-dasharray="3 2"/>', 15),
    themes: mseSvg('<text x="5" y="12" font-size="11" font-weight="700" font-family="Segoe UI,sans-serif" fill="#334155" stroke="none">Aa</text><rect x="4" y="15" width="5" height="4" fill="#dbeafe" stroke="#2563eb"/><rect x="9.5" y="15" width="5" height="4" fill="#bbf7d0" stroke="#107c41"/><rect x="15" y="15" width="5" height="4" fill="#ffedd5" stroke="#ea580c"/>', 21),
    enhanceTbl: mseSvg('<rect x="3" y="4" width="15" height="14" rx="1"/><path d="M3 9h15M9 4v14"/><path d="M16 12l1.2 2.6 2.8.4-2 2 .5 2.8-2.5-1.4-2.5 1.4.5-2.8-2-2 2.8-.4z" fill="#ffedd5" stroke="#ea580c"/>', 21)
  };

  function renderExcelRibbonHtml(activeTab, st) {
    var boldOn = st.bold ? " is-on" : "";
    var italicOn = st.italic ? " is-on" : "";
    var underOn = st.underline ? " is-on" : "";
    var wrapOn = st.wrapText ? " is-on" : "";
    var cfOn = st.condFmt ? " is-on" : "";
    var cleanOn = st.cleaned ? " is-on" : "";
    var freezeOn = st.freezePanes ? " is-on" : "";
    var chartOn = st.showChart ? " is-on" : "";
    var enhOn = st.enhanceTable ? " is-on" : "";
    var pbOn = st.pageBreakPreview ? " is-on" : "";
    var orientOn = st.landscape ? " is-on" : "";
    var align = st.align || "left";
    var numFmt = st.numFmt || "General";

    if (activeTab === "insert") {
      return (
        '<div class="mse-group">' +
          '<button type="button" class="mse-vbtn" data-x-rib="pivot" title="PivotTable"><span class="mse-vbtn__ico">' + MSE_ICO.pivotTable + '</span><span class="mse-vbtn__lbl">PivotTable</span></button>' +
          '<button type="button" class="mse-vbtn" data-x-rib="pivotChart" title="PivotChart"><span class="mse-vbtn__ico">' + MSE_ICO.pivotChart + '</span><span class="mse-vbtn__lbl">PivotChart</span></button>' +
          '<button type="button" class="mse-vbtn' + enhOn + '" data-x-rib="enhance" title="Table"><span class="mse-vbtn__ico">' + MSE_ICO.table + '</span><span class="mse-vbtn__lbl">Table</span></button>' +
        "</div>" +
        '<div class="mse-group">' +
          '<button type="button" class="mse-vbtn" data-x-rib="noop" title="Pictures"><span class="mse-vbtn__ico">' + MSE_ICO.pictures + '</span><span class="mse-vbtn__lbl">Pictures<span class="mse-caret">▾</span></span></button>' +
          '<button type="button" class="mse-vbtn" data-x-rib="noop" title="Document"><span class="mse-vbtn__ico">' + MSE_ICO.doc + '</span><span class="mse-vbtn__lbl">Document</span></button>' +
          '<button type="button" class="mse-vbtn" data-x-rib="noop" title="Watermark"><span class="mse-vbtn__ico">' + MSE_ICO.watermark + '</span><span class="mse-vbtn__lbl">Watermark<span class="mse-caret">▾</span></span></button>' +
          '<button type="button" class="mse-vbtn" data-x-rib="noop" title="Screenshot"><span class="mse-vbtn__ico">' + MSE_ICO.screenshot + '</span><span class="mse-vbtn__lbl">Screenshot<span class="mse-caret">▾</span></span></button>' +
          '<button type="button" class="mse-vbtn" data-x-rib="noop" title="Shapes"><span class="mse-vbtn__ico">' + MSE_ICO.shapes + '</span><span class="mse-vbtn__lbl">Shapes<span class="mse-caret">▾</span></span></button>' +
          '<button type="button" class="mse-vbtn" data-x-rib="noop" title="Icons"><span class="mse-vbtn__ico">' + MSE_ICO.icons + '</span><span class="mse-vbtn__lbl">Icons</span></button>' +
          '<button type="button" class="mse-vbtn" data-x-rib="noop" title="WordArt"><span class="mse-vbtn__ico">' + MSE_ICO.wordArt + '</span><span class="mse-vbtn__lbl">WordArt<span class="mse-caret">▾</span></span></button>' +
          '<button type="button" class="mse-vbtn" data-x-rib="noop" title="Text Box"><span class="mse-vbtn__ico">' + MSE_ICO.textBox + '</span><span class="mse-vbtn__lbl">Text Box<span class="mse-caret">▾</span></span></button>' +
        "</div>" +
        '<div class="mse-group">' +
          '<button type="button" class="mse-vbtn' + chartOn + '" data-x-chart title="Tạo biểu đồ cột trực tiếp"><span class="mse-vbtn__ico">' + MSE_ICO.chart + '</span><span class="mse-vbtn__lbl">Chart</span></button>' +
          '<div class="mse-stack2">' +
            '<div class="mse-row">' +
              '<button type="button" class="mse-ibtn' + (st.showChart ? " is-green" : "") + '" data-x-chart title="Column Chart">' + MSE_ICO.chartCol + '<span class="mse-caret">▾</span></button>' +
              '<button type="button" class="mse-ibtn" data-x-chart title="Line Chart">' + MSE_ICO.chartLine + '<span class="mse-caret">▾</span></button>' +
            "</div>" +
            '<div class="mse-row">' +
              '<button type="button" class="mse-ibtn" data-x-chart title="Pie Chart">' + MSE_ICO.chartPie + '<span class="mse-caret">▾</span></button>' +
              '<button type="button" class="mse-ibtn" data-x-chart title="Scatter Chart">' + MSE_ICO.chartScatter + '<span class="mse-caret">▾</span></button>' +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="mse-group">' +
          '<button type="button" class="mse-vbtn" data-x-chart title="Sparklines"><span class="mse-vbtn__ico">' + MSE_ICO.sparklines + '</span><span class="mse-vbtn__lbl">Sparklines<span class="mse-caret">▾</span></span></button>' +
        "</div>" +
        '<div class="mse-group">' +
          '<button type="button" class="mse-vbtn" data-x-rib="noop" title="Link"><span class="mse-vbtn__ico">' + MSE_ICO.link + '</span><span class="mse-vbtn__lbl">Link</span></button>' +
        "</div>" +
        '<div class="mse-group">' +
          '<button type="button" class="mse-vbtn" data-x-rib="noop" title="Equation"><span class="mse-vbtn__ico">' + MSE_ICO.equation + '</span><span class="mse-vbtn__lbl">Equation<span class="mse-caret">▾</span></span></button>' +
          '<button type="button" class="mse-vbtn" data-x-rib="noop" title="Symbol"><span class="mse-vbtn__ico">' + MSE_ICO.symbol + '</span><span class="mse-vbtn__lbl">Symbol<span class="mse-caret">▾</span></span></button>' +
        "</div>" +
        '<div class="mse-group">' +
          '<button type="button" class="mse-vbtn" data-x-rib="noop" title="Attachments"><span class="mse-vbtn__ico">' + MSE_ICO.attach + '</span><span class="mse-vbtn__lbl">Attachments<span class="mse-caret">▾</span></span></button>' +
          '<div class="mse-stack2">' +
            '<button type="button" class="mse-hbtn" data-x-rib="noop">' + MSE_ICO.form + '<span>Form<span class="mse-caret">▾</span></span></button>' +
            '<button type="button" class="mse-hbtn" data-x-rib="noop">' + MSE_ICO.camera + '<span>Camera</span></button>' +
          "</div>" +
          '<button type="button" class="mse-vbtn" data-x-rib="noop" title="Resources"><span class="mse-vbtn__ico">' + MSE_ICO.resources + '</span><span class="mse-vbtn__lbl">Resources</span></button>' +
        "</div>"
      );
    }

    if (activeTab === "layout") {
      return (
        '<div class="mse-group has-launcher">' +
          '<button type="button" class="mse-vbtn" data-x-rib="printPreview" title="Print Preview"><span class="mse-vbtn__ico">' + MSE_ICO.printPreview + '</span><span class="mse-vbtn__lbl">Print Preview</span></button>' +
          '<button type="button" class="mse-vbtn" data-x-rib="noop" title="Margins"><span class="mse-vbtn__ico">' + MSE_ICO.margins + '</span><span class="mse-vbtn__lbl">Margins<span class="mse-caret">▾</span></span></button>' +
          '<button type="button" class="mse-vbtn' + orientOn + '" data-x-rib="orientation" title="Chuyển hướng giấy Portrait / Landscape"><span class="mse-vbtn__ico">' + MSE_ICO.pageOrient + '</span><span class="mse-vbtn__lbl">Orientation<span class="mse-caret">▾</span></span></button>' +
          '<button type="button" class="mse-vbtn" data-x-rib="noop" title="Size (A4)"><span class="mse-vbtn__ico">' + MSE_ICO.pageSize + '</span><span class="mse-vbtn__lbl">Size<span class="mse-caret">▾</span></span></button>' +
          '<button type="button" class="mse-vbtn" data-x-rib="noop" title="Print Area"><span class="mse-vbtn__ico">' + MSE_ICO.printArea + '</span><span class="mse-vbtn__lbl">Print<br>Area<span class="mse-caret">▾</span></span></button>' +
          '<button type="button" class="mse-vbtn" data-x-rib="noop" title="Print Scaling"><span class="mse-vbtn__ico">' + MSE_ICO.printScale + '</span><span class="mse-vbtn__lbl">Print Scaling<span class="mse-caret">▾</span></span></button>' +
          '<div class="mse-stack2">' +
            '<button type="button" class="mse-hbtn" data-x-rib="printTitles">' + MSE_ICO.printTitles + '<span>Print Titles</span></button>' +
            '<button type="button" class="mse-hbtn" data-x-rib="noop">' + MSE_ICO.hdrFtr + '<span>Header &amp; Footer</span></button>' +
          "</div>" +
          '<div class="mse-stack2">' +
            '<label class="mse-check"><input type="checkbox" data-x-chk="gridlines"' + (st.gridlines !== false ? " checked" : "") + '><span>Print Gridlines</span></label>' +
            '<label class="mse-check"><input type="checkbox" data-x-chk="headings"' + (st.headings !== false ? " checked" : "") + '><span>Print Headings</span></label>' +
          "</div>" +
          '<span class="mse-launcher" aria-hidden="true">↘</span>' +
        "</div>" +
        '<div class="mse-group">' +
          '<button type="button" class="mse-vbtn' + pbOn + '" data-x-rib="pageBreak" title="Page Break Preview"><span class="mse-vbtn__ico">' + MSE_ICO.pageBreakPrev + '</span><span class="mse-vbtn__lbl">Page Break<br>Preview</span></button>' +
          '<div class="mse-stack2">' +
            '<label class="mse-check"><input type="checkbox" data-x-chk="pageBreak"' + (st.pageBreakPreview ? " checked" : "") + '><span>View Page Break</span></label>' +
            '<button type="button" class="mse-hbtn" data-x-rib="pageBreak">' + MSE_ICO.insPageBreak + '<span>Insert Page Break<span class="mse-caret">▾</span></span></button>' +
          "</div>" +
        "</div>" +
        '<div class="mse-group">' +
          '<button type="button" class="mse-vbtn" data-x-rib="noop" title="Themes"><span class="mse-vbtn__ico">' + MSE_ICO.themes + '</span><span class="mse-vbtn__lbl">Themes<span class="mse-caret">▾</span></span></button>' +
          '<button type="button" class="mse-vbtn" data-x-rib="noop" title="Background"><span class="mse-vbtn__ico">' + MSE_ICO.pictures + '</span><span class="mse-vbtn__lbl">Background</span></button>' +
          '<button type="button" class="mse-vbtn" data-x-rib="noop" title="Watermark"><span class="mse-vbtn__ico">' + MSE_ICO.watermark + '</span><span class="mse-vbtn__lbl">Watermark<span class="mse-caret">▾</span></span></button>' +
        "</div>" +
        '<div class="mse-group">' +
          '<button type="button" class="mse-vbtn' + enhOn + '" data-x-rib="enhance" title="Enhance Table"><span class="mse-vbtn__ico">' + MSE_ICO.enhanceTbl + '</span><span class="mse-vbtn__lbl">Enhance Table</span></button>' +
        "</div>"
      );
    }

    // Default: Home tab (khớp ảnh 1)
    return (
      '<div class="mse-group has-launcher">' +
        '<button type="button" class="mse-vbtn" data-x-rib="noop" title="Format Painter"><span class="mse-vbtn__ico">' + MSE_ICO.formatPainter + '</span><span class="mse-vbtn__lbl">Format<br>Painter</span></button>' +
        '<button type="button" class="mse-vbtn" data-x-rib="noop" title="Paste"><span class="mse-vbtn__ico">' + MSE_ICO.paste + '</span><span class="mse-vbtn__lbl">Paste<span class="mse-caret">▾</span></span></button>' +
        '<div class="mse-stack2">' +
          '<button type="button" class="mse-ibtn" data-x-rib="noop" title="Cut">' + MSE_ICO.cut + "</button>" +
          '<button type="button" class="mse-ibtn" data-x-rib="noop" title="Copy">' + MSE_ICO.copy + '<span class="mse-caret">▾</span></button>' +
        "</div>" +
        '<span class="mse-launcher" aria-hidden="true">↘</span>' +
      "</div>" +
      '<div class="mse-group has-launcher">' +
        '<div class="mse-stack2">' +
          '<div class="mse-row">' +
            '<span class="mse-select-pill" style="min-width:70px;"><span>Calibri</span><span class="mse-caret">▾</span></span>' +
            '<span class="mse-select-pill" style="min-width:34px;"><span>' + (st.fontSize || 11) + '</span><span class="mse-caret">▾</span></span>' +
            '<button type="button" class="mse-ibtn" data-x-rib="fontUp" title="Increase Font Size">A⁺</button>' +
            '<button type="button" class="mse-ibtn" data-x-rib="fontDown" title="Decrease Font Size">A⁻</button>' +
          "</div>" +
          '<div class="mse-row">' +
            '<button type="button" class="mse-ibtn' + boldOn + '" data-x-fmt="bold" title="Bold (Ctrl+B)"><b>B</b></button>' +
            '<button type="button" class="mse-ibtn' + italicOn + '" data-x-fmt="italic" title="Italic (Ctrl+I)"><i>I</i></button>' +
            '<button type="button" class="mse-ibtn' + underOn + '" data-x-fmt="underline" title="Underline (Ctrl+U)"><u>U</u><span class="mse-caret">▾</span></button>' +
            '<button type="button" class="mse-ibtn" data-x-rib="noop" title="Strikethrough"><s>ab</s></button>' +
            '<button type="button" class="mse-ibtn" data-x-rib="noop" title="Borders">' + MSE_ICO.borders + '<span class="mse-caret">▾</span></button>' +
            '<button type="button" class="mse-ibtn" data-x-rib="noop" title="Fill Color">' + MSE_ICO.fillColor + '<span class="mse-caret">▾</span></button>' +
            '<button type="button" class="mse-ibtn" data-x-rib="noop" title="Font Color">' + MSE_ICO.fontColor + '<span class="mse-caret">▾</span></button>' +
            '<button type="button" class="mse-ibtn" data-x-rib="clearFmt" title="Clear Formatting">' + MSE_ICO.clearFmt + "</button>" +
          "</div>" +
        "</div>" +
        '<span class="mse-launcher" aria-hidden="true">↘</span>' +
      "</div>" +
      '<div class="mse-group has-launcher">' +
        '<div class="mse-stack2">' +
          '<div class="mse-row">' +
            '<button type="button" class="mse-ibtn" data-x-rib="noop" title="Top Align">' + MSE_ICO.vTop + "</button>" +
            '<button type="button" class="mse-ibtn is-on" data-x-rib="noop" title="Middle Align">' + MSE_ICO.vMid + "</button>" +
            '<button type="button" class="mse-ibtn" data-x-rib="noop" title="Bottom Align">' + MSE_ICO.vBot + "</button>" +
            '<button type="button" class="mse-ibtn" data-x-rib="noop" title="Decrease Indent">' + MSE_ICO.decInd + "</button>" +
            '<button type="button" class="mse-ibtn" data-x-rib="noop" title="Increase Indent">' + MSE_ICO.incInd + "</button>" +
          "</div>" +
          '<div class="mse-row">' +
            '<button type="button" class="mse-ibtn' + (align === "left" ? " is-on" : "") + '" data-x-align="left" title="Align Left">' + MSE_ICO.hLeft + "</button>" +
            '<button type="button" class="mse-ibtn' + (align === "center" ? " is-on" : "") + '" data-x-align="center" title="Center">' + MSE_ICO.hCenter + "</button>" +
            '<button type="button" class="mse-ibtn' + (align === "right" ? " is-on" : "") + '" data-x-align="right" title="Align Right">' + MSE_ICO.hRight + "</button>" +
            '<button type="button" class="mse-ibtn" data-x-rib="noop" title="Justify">' + MSE_ICO.hJustify + "</button>" +
            '<button type="button" class="mse-ibtn" data-x-rib="noop" title="Text Direction">' + MSE_ICO.textDir + "</button>" +
          "</div>" +
        "</div>" +
        '<button type="button" class="mse-vbtn" data-x-rib="noop" title="Orientation"><span class="mse-vbtn__ico">' + MSE_ICO.orient + '</span><span class="mse-vbtn__lbl">Orientation<span class="mse-caret">▾</span></span></button>' +
        '<button type="button" class="mse-vbtn' + wrapOn + '" data-x-rib="wrap" title="Wrap Text"><span class="mse-vbtn__ico">' + MSE_ICO.wrapText + '</span><span class="mse-vbtn__lbl">Wrap Text<span class="mse-caret">▾</span></span></button>' +
        '<button type="button" class="mse-vbtn" data-x-rib="noop" title="Merge & Center"><span class="mse-vbtn__ico">' + MSE_ICO.merge + '</span><span class="mse-vbtn__lbl">Merge<span class="mse-caret">▾</span></span></button>' +
        '<span class="mse-launcher" aria-hidden="true">↘</span>' +
      "</div>" +
      '<div class="mse-group has-launcher">' +
        '<div class="mse-stack2">' +
          '<div class="mse-row">' +
            '<span class="mse-select-pill" style="min-width:68px;"><span>' + esc(numFmt) + '</span><span class="mse-caret">▾</span></span>' +
            '<button type="button" class="mse-hbtn' + cleanOn + '" data-x-clean title="Chuẩn hóa dữ liệu (TRIM / UNIQUE)">' + MSE_ICO.fmtConv + '<span>Format Conversion<span class="mse-caret">▾</span></span></button>' +
          "</div>" +
          '<div class="mse-row">' +
            '<button type="button" class="mse-ibtn" data-x-rib="numCurr" title="Currency">' + MSE_ICO.coins + '<span class="mse-caret">▾</span></button>' +
            '<button type="button" class="mse-ibtn' + (numFmt === "Percent" ? " is-green" : "") + '" data-x-rib="numPct" title="Percent Style">%</button>' +
            '<button type="button" class="mse-ibtn' + (numFmt === "Comma" ? " is-green" : "") + '" data-x-rib="numComma" title="Comma Style" style="font-size:10px;font-weight:700;">000,</button>' +
            '<button type="button" class="mse-ibtn" data-x-rib="noop" title="Increase Decimal" style="font-size:10px;">←.0</button>' +
            '<button type="button" class="mse-ibtn" data-x-rib="noop" title="Decrease Decimal" style="font-size:10px;">.00→</button>' +
          "</div>" +
        "</div>" +
        '<span class="mse-launcher" aria-hidden="true">↘</span>' +
      "</div>" +
      '<div class="mse-group">' +
        '<div class="mse-stack2">' +
          '<button type="button" class="mse-hbtn" data-x-rib="noop">' + MSE_ICO.rowsCols + '<span>Rows and Columns<span class="mse-caret">▾</span></span></button>' +
          '<button type="button" class="mse-hbtn" data-x-rib="noop">' + MSE_ICO.sheets + '<span>Sheets<span class="mse-caret">▾</span></span></button>' +
        "</div>" +
      "</div>" +
      '<div class="mse-group">' +
        '<button type="button" class="mse-vbtn' + cfOn + '" data-x-rib="condFmt" title="Conditional Formatting (Tô màu điểm <5 và >=8)"><span class="mse-vbtn__ico">' + MSE_ICO.condFmt + '</span><span class="mse-vbtn__lbl">Conditional<br>Formatting<span class="mse-caret">▾</span></span></button>' +
        '<div class="mse-stack2">' +
          '<button type="button" class="mse-hbtn' + enhOn + '" data-x-rib="enhance">' + MSE_ICO.tblStyles + '<span>Table Styles<span class="mse-caret">▾</span></span></button>' +
          '<button type="button" class="mse-hbtn" data-x-rib="noop">' + MSE_ICO.cellStyles + '<span>Cell Styles<span class="mse-caret">▾</span></span></button>' +
        "</div>" +
      "</div>" +
      '<div class="mse-group">' +
        '<button type="button" class="mse-vbtn" data-x-fill title="Fill Down (Kéo Fill Handle ↓)"><span class="mse-vbtn__ico">' + MSE_ICO.fill + '</span><span class="mse-vbtn__lbl">Fill<span class="mse-caret">▾</span></span></button>' +
        '<button type="button" class="mse-vbtn" data-x-autosum title="AutoSum (SUM / AVERAGE tại D8)"><span class="mse-vbtn__ico">' + MSE_ICO.autoSum + '</span><span class="mse-vbtn__lbl">AutoSum<span class="mse-caret">▾</span></span></button>' +
        '<button type="button" class="mse-vbtn" data-x-rib="sort" title="Sort A-Z"><span class="mse-vbtn__ico">' + MSE_ICO.sort + '</span><span class="mse-vbtn__lbl">Sort<span class="mse-caret">▾</span></span></button>' +
        '<button type="button" class="mse-vbtn' + cleanOn + '" data-x-clean title="Filter & Lọc trùng TRIM/UNIQUE"><span class="mse-vbtn__ico">' + MSE_ICO.filter + '</span><span class="mse-vbtn__lbl">Filter<span class="mse-caret">▾</span></span></button>' +
        '<button type="button" class="mse-vbtn' + freezeOn + '" data-x-rib="freeze" title="Freeze Panes"><span class="mse-vbtn__ico">' + MSE_ICO.freeze + '</span><span class="mse-vbtn__lbl">Freeze Panes<span class="mse-caret">▾</span></span></button>' +
        '<button type="button" class="mse-vbtn" data-x-rib="noop" title="Find & Select"><span class="mse-vbtn__ico">' + MSE_ICO.find + '</span><span class="mse-vbtn__lbl">Find<span class="mse-caret">▾</span></span></button>' +
      "</div>"
    );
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
     2. MINI EXCEL SANDBOX (Fluent Ribbon + Real Formula Evaluator)
     ============================================================ */
  function mountExcelSandbox(host, lesson, opts) {
    ensurePracticeWorkspaceStyles();
    var rows = [
      { name: "Minh An", score: 8.5, baseBonus: 2000 },
      { name: "Bảo Ngọc", score: 9.2, baseBonus: 2000 },
      { name: "Hoàng Nam", score: 6.4, baseBonus: 2000 }
    ];
    var rateVal = 1.5; // E2 = 1.5 (hệ số thưởng)
    var st = {
      activeTab: "home",
      formulaText: "=C2*$E$2",
      filledDown: false,
      usedIf: false,
      usedSum: false,
      lockedOk: false,
      bold: false,
      italic: false,
      underline: false,
      fontSize: 11,
      align: "left",
      wrapText: false,
      numFmt: "General",
      condFmt: false,
      freezePanes: true,
      gridlines: true,
      headings: true,
      pageBreakPreview: false,
      landscape: false,
      enhanceTable: false,
      showChart: false,
      zoom: 100
    };

    function evalFormulaForRow(rawFormula, rowIdx) {
      var f = String(rawFormula || "").trim();
      if (!f) return { val: "", err: false };
      if (f.charAt(0) !== "=") return { val: f, err: false };
      var up = f.toUpperCase().replace(/\s+/g, "");
      var r = rows[rowIdx];

      if (/^=SUM\(B2:B4\)$/.test(up)) {
        var s = rows.reduce(function (acc, x) { return acc + x.score; }, 0);
        return { val: s.toFixed(1), err: false };
      }
      if (/^=AVERAGE\(B2:B4\)$/.test(up)) {
        var avg = rows.reduce(function (acc, x) { return acc + x.score; }, 0) / rows.length;
        return { val: avg.toFixed(2), err: false };
      }
      var mIf = up.match(/^=IF\(B2>=(\d+(?:\.\d+)?),"([^"]+)","([^"]+)"\)$/);
      if (mIf) {
        var th = parseFloat(mIf[1]);
        return { val: r.score >= th ? mIf[2] : mIf[3], err: false };
      }
      if (/^=C2\*\$E\$2$/.test(up) || /^=\$E\$2\*C2$/.test(up)) {
        return { val: (r.baseBonus * rateVal).toLocaleString("vi-VN"), err: false };
      }
      if (/^=C2\*E2$/.test(up) || /^=E2\*C2$/.test(up)) {
        if (rowIdx === 0) return { val: (r.baseBonus * rateVal).toLocaleString("vi-VN"), err: false };
        return { val: "0 (Trượt sang E" + (rowIdx + 2) + " rỗng!)", err: true };
      }
      if (/VLOOKUP|XLOOKUP/.test(up)) {
        return { val: r.score >= 8.5 ? "Xuất sắc" : r.score >= 7 ? "Khá" : "Trung bình", err: false };
      }
      return { val: "#NAME? (Thử nút mẫu bên dưới)", err: true };
    }

    host.innerHTML =
      '<div class="mse-app" data-x-app>' +
        '<div class="mse-topbar">' +
          '<div class="mse-topbar__left">' +
            '<span class="mse-file-btn">≡ File</span>' +
          "</div>" +
          '<div class="mse-tabs" role="tablist" aria-label="Thẻ Ribbon Excel">' +
            '<button type="button" class="mse-tab is-active" data-x-tab="home">Home</button>' +
            '<button type="button" class="mse-tab" data-x-tab="insert">Insert</button>' +
            '<button type="button" class="mse-tab" data-x-tab="layout">Page Layout</button>' +
          "</div>" +
          '<div class="mse-topbar__right">' +
            '<button type="button" class="mse-reset-btn" data-x-reset title="Đặt lại bảng tính">↻ Đặt lại</button>' +
          "</div>" +
        "</div>" +
        '<div class="mse-ribbon-shell"><div class="mse-ribbon" role="toolbar" aria-label="Thanh Ribbon Excel" data-x-ribbon></div></div>' +
        '<div class="mse-fxbar">' +
          '<span class="mse-namebox" style="min-width:60px;cursor:default;"><span>D2</span><span class="mse-caret">▾</span></span>' +
          '<div class="mse-fxwrap">' +
            '<button type="button" class="mse-fx-act mse-fx-act--ok" data-x-run title="Chạy công thức">✓</button>' +
            '<span class="mse-fx-ico">fx</span>' +
            '<input type="text" class="mse-fx-input" data-x-input value="=C2*$E$2" aria-label="Thanh công thức Excel cho ô D2">' +
            '<button type="button" class="mse-fx-go mse-fx-go--ghost" data-x-run>Chạy</button>' +
            '<button type="button" class="mse-fx-go" data-x-fill>Fill ↓</button>' +
          "</div>" +
        "</div>" +
        '<div class="mse-presets">' +
          '<span class="mse-presets__lbl">Mẫu fx:</span>' +
          '<button type="button" class="mse-pill" data-x-preset="=C2*E2">Quên $: =C2*E2</button>' +
          '<button type="button" class="mse-pill is-on" data-x-preset="=C2*$E$2">Khóa $: =C2*$E$2</button>' +
          '<button type="button" class="mse-pill" data-x-preset="==IF">Hàm IF</button>' +
          '<button type="button" class="mse-pill" data-x-preset="=AVERAGE(B2:B4)">Hàm AVERAGE</button>' +
        "</div>" +
        '<div data-x-note class="mse-toast"></div>' +
        '<div class="mse-sheet-wrap" style="min-height:160px;" data-x-grid></div>' +
        '<div data-x-chart-slot></div>' +
        '<div class="mse-sheetbar" data-x-status></div>' +
      "</div>" +
      '<div data-x-goals style="margin-top:8px;"></div>';

    var ifBtn = host.querySelector('[data-x-preset="==IF"]');
    if (ifBtn) ifBtn.setAttribute("data-x-preset", '=IF(B2>=8,"Giỏi","Đạt")');

    function render() {
      host.querySelectorAll("[data-x-tab]").forEach(function (t) {
        t.classList.toggle("is-active", t.getAttribute("data-x-tab") === st.activeTab);
      });
      var ribEl = host.querySelector("[data-x-ribbon]");
      if (ribEl) ribEl.innerHTML = renderExcelRibbonHtml(st.activeTab, st);

      var inp = host.querySelector("[data-x-input]");
      if (inp && document.activeElement !== inp) inp.value = st.formulaText;
      var up = st.formulaText.toUpperCase().replace(/\s+/g, "");
      if (/\$E\$2/.test(up) && st.filledDown) st.lockedOk = true;
      if (/^=IF\(/.test(up)) st.usedIf = true;
      if (/^=(SUM|AVERAGE)\(/.test(up)) st.usedSum = true;

      var cellStyle =
        "text-align:" + st.align + ";" +
        (st.bold ? "font-weight:700;" : "") +
        (st.italic ? "font-style:italic;" : "") +
        (st.underline ? "text-decoration:underline;" : "");

      var bodyRows = rows.map(function (r, idx) {
        var showFormula = idx === 0 || st.filledDown;
        var res = showFormula ? evalFormulaForRow(st.formulaText, idx) : { val: "— (bấm Fill ↓)", err: false };
        var eCell = idx === 0
          ? '<td class="mse-cell-const"><b>' + rateVal + '</b> <small>($E$2)</small></td>'
          : '<td class="mse-cell-empty">(trống)</td>';
        var cfB = st.condFmt ? (r.score < 7 ? " mse-cf-low" : r.score >= 8.5 ? " mse-cf-high" : "") : "";
        return (
          "<tr>" +
            '<td class="mse-rh' + (idx === 0 ? " is-row-active" : "") + '">' + (idx + 2) + "</td>" +
            '<td style="' + cellStyle + '">' + esc(r.name) + "</td>" +
            '<td class="mse-num' + cfB + '">' + r.score.toFixed(1) + "</td>" +
            '<td class="mse-num">' + r.baseBonus.toLocaleString("vi-VN") + "</td>" +
            '<td class="' + (idx === 0 ? "mse-cell-selected " : "") + (res.err ? "mse-cell-err" : showFormula ? "mse-cell-ok" : "mse-cell-empty") + '">' +
              esc(res.val) +
              (idx === 0 ? '<span class="mse-fill-handle" data-x-fill title="Kéo Fill Handle xuống"></span>' : "") +
            "</td>" +
            eCell +
          "</tr>"
        );
      }).join("");

      var gridCls = "mse-grid" +
        (st.wrapText ? " is-wrap" : "") +
        (!st.gridlines ? " no-gridlines" : "") +
        (!st.headings ? " no-headings" : "") +
        (st.enhanceTable ? " is-enhanced" : "") +
        (st.pageBreakPreview ? " is-pagebreak" : "");

      host.querySelector("[data-x-grid]").innerHTML =
        '<table class="' + gridCls + '" style="font-size:' + Math.round(((st.fontSize || 11) + 1.5) * (st.zoom / 100) * 10) / 10 + 'px;">' +
          '<thead><tr><th class="mse-corner"></th><th>A (Sinh viên)</th><th>B (Điểm)</th><th>C (Mức gốc)</th><th class="is-col-active">D (Công thức)</th><th>E (Hệ số)</th></tr></thead>' +
          "<tbody>" + bodyRows + "</tbody>" +
        "</table>";

      var chartSlot = host.querySelector("[data-x-chart-slot]");
      if (chartSlot) {
        if (st.showChart) {
          chartSlot.innerHTML =
            '<div class="mse-chart-wrap">' +
              '<div style="font-size:11.5px;font-weight:700;color:#0f172a;margin-bottom:4px;">Biểu đồ điểm số (Column Chart)</div>' +
              '<div class="sb-ws-chart-bars" style="height:95px;border-bottom-color:#cbd5e1;">' +
                rows.map(function (r) {
                  return '<div class="sb-ws-chart-col"><span class="sb-ws-chart-val" style="color:#0f172a;">' + r.score.toFixed(1) + '</span><div class="sb-ws-chart-bar" style="height:' + Math.round((r.score / 10) * 65) + 'px;background:linear-gradient(180deg,#22c55e,#107c41);"></div><span class="sb-ws-chart-lbl" style="color:#475569;">' + esc(r.name) + "</span></div>";
                }).join("") +
              "</div>" +
            "</div>";
        } else {
          chartSlot.innerHTML = "";
        }
      }

      var noteEl = host.querySelector("[data-x-note]");
      if (st.filledDown && /^=C2\*E2$/i.test(up)) {
        noteEl.className = "mse-toast is-warn";
        noteEl.innerHTML = "⚠ <b>Lỗi tham chiếu tương đối:</b> D3 và D4 tự trượt sang ô E3, E4 (trống) nên ra 0! Chọn <b>=C2*$E$2</b> rồi bấm <b>Fill ↓</b> để khóa ô hệ số.";
      } else if (st.filledDown && /\$E\$2/.test(up)) {
        noteEl.className = "mse-toast is-ok";
        noteEl.innerHTML = "✓ <b>Chuẩn xác!</b> Ký hiệu <code>$E$2</code> (F4) giữ cố định ô hệ số 1.5 cho toàn bộ cột khi kéo Fill Handle.";
      } else {
        noteEl.className = "mse-toast";
        noteEl.innerHTML = "Gõ công thức vào thanh <code>fx</code> hoặc chọn mẫu rồi bấm <b>Fill ↓</b> trên Ribbon / Formula Bar.";
      }

      var statusEl = host.querySelector("[data-x-status]");
      if (statusEl) {
        statusEl.innerHTML =
          '<div class="mse-sheet-tabs"><span class="mse-sheet-tab">Sheet1</span><span class="mse-sheet-tab--add">+</span></div>' +
          '<div class="mse-sheetbar__right"><span>Ready</span><span class="msw-zoom-ctrl"><button type="button" class="msw-zoom-btn" data-x-zoom="-10">−</button><span class="mono" style="min-width:34px;text-align:center;">' + st.zoom + '%</span><button type="button" class="msw-zoom-btn" data-x-zoom="10">+</button></span></div>';
      }

      var goals = [
        { label: "Kéo công thức có khóa $E$2", done: st.lockedOk },
        { label: "Thử hàm điều kiện IF()", done: st.usedIf },
        { label: "Thử hàm tổng hợp SUM/AVERAGE", done: st.usedSum }
      ];
      host.querySelector("[data-x-goals]").innerHTML = renderGoalsHtml(goals);
      notifyProgress(opts, goals);
    }

    host.addEventListener("change", function (e) {
      var chk = e.target.closest("[data-x-chk]");
      if (!chk) return;
      var k = chk.getAttribute("data-x-chk");
      if (k === "gridlines") st.gridlines = chk.checked;
      else if (k === "headings") st.headings = chk.checked;
      else if (k === "pageBreak") st.pageBreakPreview = chk.checked;
      render();
    });

    host.addEventListener("click", function (e) {
      var tabBtn = e.target.closest("[data-x-tab]");
      if (tabBtn) { st.activeTab = tabBtn.getAttribute("data-x-tab") || "home"; render(); return; }
      var zoomBtn = e.target.closest("[data-x-zoom]");
      if (zoomBtn) { st.zoom = Math.max(80, Math.min(130, st.zoom + (Number(zoomBtn.getAttribute("data-x-zoom")) || 0))); render(); return; }
      if (e.target.closest("[data-x-reset]")) {
        st.activeTab = "home"; st.formulaText = "=C2*$E$2"; st.filledDown = false; st.usedIf = false; st.usedSum = false; st.lockedOk = false;
        st.bold = false; st.italic = false; st.underline = false; st.condFmt = false; st.enhanceTable = false; st.showChart = false;
        render(); return;
      }
      var fmtBtn = e.target.closest("[data-x-fmt]");
      if (fmtBtn) {
        var fk = fmtBtn.getAttribute("data-x-fmt");
        if (fk === "bold") st.bold = !st.bold;
        if (fk === "italic") st.italic = !st.italic;
        if (fk === "underline") st.underline = !st.underline;
        render(); return;
      }
      var alignBtn = e.target.closest("[data-x-align]");
      if (alignBtn) { st.align = alignBtn.getAttribute("data-x-align") || "left"; render(); return; }
      var ribBtn = e.target.closest("[data-x-rib]");
      if (ribBtn) {
        var rk = ribBtn.getAttribute("data-x-rib");
        if (rk === "fontUp") st.fontSize = Math.min(15, st.fontSize + 1);
        else if (rk === "fontDown") st.fontSize = Math.max(9, st.fontSize - 1);
        else if (rk === "clearFmt") { st.bold = false; st.italic = false; st.underline = false; st.condFmt = false; }
        else if (rk === "wrap") st.wrapText = !st.wrapText;
        else if (rk === "condFmt") st.condFmt = !st.condFmt;
        else if (rk === "enhance") st.enhanceTable = !st.enhanceTable;
        else if (rk === "pageBreak") st.pageBreakPreview = !st.pageBreakPreview;
        else if (rk === "orientation") st.landscape = !st.landscape;
        render(); return;
      }
      if (e.target.closest("[data-x-chart]")) { st.showChart = !st.showChart; render(); return; }
      if (e.target.closest("[data-x-autosum]")) {
        st.formulaText = "=AVERAGE(B2:B4)";
        var inpA = host.querySelector("[data-x-input]");
        if (inpA) inpA.value = st.formulaText;
        render(); return;
      }
      var pre = e.target.closest("[data-x-preset]");
      if (pre) {
        st.formulaText = pre.getAttribute("data-x-preset");
        host.querySelectorAll("[data-x-preset]").forEach(function (b) { b.classList.toggle("is-on", b === pre); });
        render();
        return;
      }
      if (e.target.closest("[data-x-run]")) {
        st.formulaText = host.querySelector("[data-x-input]").value;
        render();
        return;
      }
      if (e.target.closest("[data-x-fill]")) {
        st.formulaText = host.querySelector("[data-x-input]").value;
        st.filledDown = true;
        render();
      }
    });
    host.addEventListener("keydown", function (e) {
      if (e.target.matches("[data-x-input]") && e.key === "Enter") {
        e.preventDefault();
        st.formulaText = e.target.value;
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

  /* ============================================================
     CHẶNG 2: PRACTICE WORKSPACE ENGINE (student-practice-do.html)
     API: THPPracticeSandboxes.mountPracticeWorkspace(container, practice, opts)
     - Không cho bấm bừa 1 nút tự tích hết các bước
     - Xác nhận bước (onStepVerified) CHỈ khi thao tác thật đạt mốc
     - Cập nhật tóm tắt thao tác thực tế (onStateChange) để lưu kèm bài nộp
     ============================================================ */

  function ensurePracticeWorkspaceStyles() {
    if (typeof document === "undefined") return;
    if (document.getElementById("thp-ws-sandbox-styles")) return;
    var style = document.createElement("style");
    style.id = "thp-ws-sandbox-styles";
    style.textContent =
      ".sb-ws{display:flex;flex-direction:column;gap:12px}" +
      ".sb-ws-ribbon{display:flex;flex-direction:column;gap:6px;padding:10px;border-radius:10px;border:1px solid var(--c-border);background:var(--c-surface)}" +
      ".sb-ws-ribbon__row{display:flex;flex-wrap:wrap;gap:6px;align-items:center}" +
      ".sb-ws-ribbon__lbl{font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--c-text-muted);margin-right:4px}" +
      ".sb-ws-banner{font-size:12.5px;padding:8px 11px;border-radius:8px;border:1px solid var(--c-border);background:var(--c-surface);line-height:1.45;color:var(--c-text)}" +
      ".sb-ws-banner.is-ok{background:rgba(16,185,129,.12);border-color:rgba(16,185,129,.42);color:#10b981}" +
      ".sb-ws-banner.is-warn{background:rgba(245,158,11,.13);border-color:rgba(245,158,11,.45);color:#f59e0b}" +
      ".sb-ws-banner.is-err{background:rgba(239,68,68,.13);border-color:rgba(239,68,68,.45);color:#ef4444}" +
      ".sb-ws-doc-edit{min-height:110px;padding:8px 10px;border:1px dashed #cbd5e1;border-radius:6px;outline:none;background:#fff;color:#0f172a;transition:border-color .15s}" +
      ".sb-ws-doc-edit:focus{border-color:#0284c7;box-shadow:0 0 0 2px rgba(2,132,199,.18)}" +
      ".sb-ws-doc-edit[contenteditable='false']{background:#f8fafc;border-style:solid;border-color:#94a3b8;cursor:not-allowed}" +
      ".sb-ws-h2-raw{font-size:13.5px;font-weight:400;margin:8px 0 4px}" +
      ".sb-ws-h2-styled{font-family:'Segoe UI',sans-serif;font-size:14px;font-weight:700;color:#0f766e;margin:10px 0 4px;padding-left:8px;border-left:3px solid #14b8a6}" +
      ".sb-ws-lock-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;border-radius:6px;background:#fef3c7;color:#92400e;font-family:'Segoe UI',sans-serif;font-size:11.5px;font-weight:600;margin-bottom:8px}" +
      ".sb-ws-redline{font-family:'Segoe UI',sans-serif;font-size:12px;padding:6px 8px;border-radius:6px;background:#fff1f2;border:1px dashed #fda4af;color:#881337;margin:8px 0}" +
      ".sb-ws-redline del{color:#dc2626;margin-right:4px}" +
      ".sb-ws-redline ins{color:#059669;text-decoration:underline;font-weight:700}" +
      ".sb-ws-chart-box{padding:12px;border-radius:10px;border:1px solid var(--c-border);background:var(--c-surface)}" +
      ".sb-ws-chart-bars{display:flex;align-items:flex-end;gap:12px;height:130px;padding:12px 8px 4px;border-bottom:1px solid var(--c-border)}" +
      ".sb-ws-chart-col{flex:1;min-width:46px;display:flex;flex-direction:column;align-items:center;gap:4px}" +
      ".sb-ws-chart-val{font-size:11px;font-weight:700;color:var(--c-text);font-family:var(--font-code,Consolas,monospace)}" +
      ".sb-ws-chart-bar{width:100%;max-width:44px;border-radius:6px 6px 0 0;background:linear-gradient(180deg,#38bdf8,#2563eb);transition:height .25s ease}" +
      ".sb-ws-chart-lbl{font-size:10.5px;color:var(--c-text-muted);text-align:center;line-height:1.2;word-break:break-word}" +
      ".sb-ws-ppt-thumbs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}" +
      ".sb-ws-ppt-thumb{padding:8px;border-radius:8px;border:1px solid var(--c-border);background:var(--c-surface);color:var(--c-text);text-align:left;cursor:pointer;font-size:11px;transition:border-color .15s,background .15s}" +
      ".sb-ws-ppt-thumb.is-active{border-color:#38bdf8;background:rgba(56,189,248,.12)}" +
      ".sb-ws-ppt-16x9{aspect-ratio:16/9;display:flex;flex-direction:column;justify-content:space-between;background:#0f172a;color:#f8fafc;border-radius:12px;padding:16px 18px;border:1px solid rgba(56,189,248,.35);overflow:hidden}" +
      ".sb-ws-ppt-16x9.is-master{background:linear-gradient(135deg,#0f172a 0%,#172554 100%);border-color:#38bdf8}" +
      ".sb-ws-cgse-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}" +
      ".sb-ws-field{display:flex;flex-direction:column;gap:4px}" +
      ".sb-ws-field label{font-size:11.5px;font-weight:700;color:var(--c-text-secondary)}" +
      ".sb-ws-input,.sb-ws-select,.sb-ws-textarea{width:100%;padding:6px 9px;border-radius:7px;border:1px solid var(--c-border);background:var(--c-bg);color:var(--c-text);font-size:12px;font-family:inherit}" +
      ".sb-ws-textarea{min-height:54px;resize:vertical;line-height:1.45}" +
      ".sb-ws-input:disabled,.sb-ws-select:disabled,.sb-ws-textarea:disabled{opacity:.45;cursor:not-allowed}" +
      ".sb-ws-tabs{display:flex;flex-wrap:wrap;gap:6px;border-bottom:1px solid var(--c-border);padding-bottom:8px}" +
      ".sb-ws-panel{padding:10px 12px;border-radius:10px;border:1px solid var(--c-border);background:var(--c-surface);display:flex;flex-direction:column;gap:8px}" +
      ".sb-ws-hash{font-family:var(--font-code,Consolas,monospace);font-size:11.5px;word-break:break-all;padding:7px 9px;border-radius:7px;background:#0b1120;color:#7dd3fc;border:1px solid var(--c-border)}" +
      ".sb-ws-meter{height:8px;border-radius:999px;background:var(--c-border);overflow:hidden}" +
      ".sb-ws-meter__fill{height:100%;border-radius:999px;transition:width .2s ease,background .2s ease}" +
      ".sb-ws-footer{display:flex;flex-direction:column;gap:8px;padding:10px 12px;border-radius:10px;border:1px solid var(--c-border);background:var(--c-surface)}" +
      ".sb-ws-footer__head{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:12px}" +
      ".sb-ws-milestones{display:flex;flex-wrap:wrap;gap:6px}" +
      ".sb-ws-ms{display:inline-flex;align-items:center;gap:5px;padding:4px 9px;border-radius:999px;font-size:11.5px;font-weight:600;border:1px solid var(--c-border);background:transparent;color:var(--c-text-muted);cursor:pointer;transition:border-color .15s,background .15s}" +
      ".sb-ws-ms:hover{border-color:var(--c-teal);color:var(--c-text)}" +
      ".sb-ws-ms.is-done{border-color:rgba(16,185,129,.48);background:rgba(16,185,129,.14);color:#10b981}" +
      /* Modern Fluent / WPS Office Word Ribbon UI */
      ".msw-app{border-radius:12px;overflow:visible;border:1px solid #e2e8f0;background:#f3f4f6;color:#1e293b;box-shadow:0 8px 24px rgba(15,23,42,.08);font-family:'Segoe UI',Roboto,sans-serif;display:flex;flex-direction:column}" +
      ".msw-app.is-maximized{position:fixed;inset:14px;z-index:1600;border-radius:14px;box-shadow:0 24px 64px rgba(15,23,42,.45);max-height:calc(100vh - 28px);overflow:hidden}" +
      ".msw-app.is-maximized .msw-desk{flex:1;overflow-y:auto;padding:28px 24px}" +
      ".msw-app.is-maximized .msw-page{max-width:794px;min-height:820px}" +
      ".msw-topbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:7px 14px 4px;border-radius:11px 11px 0 0;background:#f3f4f6;font-size:12.5px;color:#334155}" +
      ".msw-topbar__left{display:flex;align-items:center;gap:10px}" +
      ".msw-file-btn{display:inline-flex;align-items:center;gap:5px;font-weight:600;color:#1e293b;padding:3px 6px;border-radius:5px}" +
      ".msw-autosave{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;color:#64748b}" +
      ".msw-switch{width:28px;height:15px;border-radius:999px;background:#cbd5e1;position:relative;display:inline-block}" +
      ".msw-switch::after{content:'';position:absolute;top:2px;left:2px;width:11px;height:11px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.2)}" +
      ".msw-tabs{display:flex;align-items:center;gap:4px;flex-wrap:wrap}" +
      ".msw-tab{position:relative;padding:5px 11px 7px;border:0;background:transparent;color:#475569;font-size:12.5px;font-weight:500;cursor:pointer;transition:color .12s}" +
      ".msw-tab:hover{color:#1a73e8}" +
      ".msw-tab.is-active{color:#1a73e8;font-weight:700}" +
      ".msw-tab.is-active::before{content:'';position:absolute;left:10px;right:10px;bottom:0;height:2.5px;border-radius:2px;background:#1a73e8}" +
      ".msw-topbar__right{display:flex;align-items:center;gap:8px;flex-shrink:0}" +
      ".msw-docname{font-size:11.5px;color:#64748b;font-weight:500;max-width:170px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
      ".msw-reset-btn{padding:4px 11px;border-radius:6px;border:1px solid #cbd5e1;background:#fff;color:#1e293b;font-size:11.5px;font-weight:600;cursor:pointer;white-space:nowrap;flex-shrink:0;box-shadow:0 1px 2px rgba(15,23,42,.04)}" +
      ".msw-reset-btn:hover{background:#eff6ff;border-color:#93c5fd;color:#1d4ed8}" +
      ".msw-ribbon-shell{margin:2px 10px 8px;padding:8px 14px;border-radius:10px;background:#fff;border:1px solid #e2e8f0;box-shadow:0 2px 8px rgba(15,23,42,.06);overflow:visible}" +
      ".msw-ribbon{display:flex;flex-wrap:nowrap;align-items:center;gap:2px;overflow-x:auto;overflow-y:visible;padding-bottom:2px}" +
      ".msw-group{display:flex;align-items:center;gap:6px;padding:2px 12px;border-right:1px solid #e5e7eb;flex-shrink:0}" +
      ".msw-group:first-child{padding-left:0}" +
      ".msw-group:last-child{border-right:0}" +
      ".msw-stack2{display:flex;flex-direction:column;gap:4px}" +
      ".msw-row{display:flex;align-items:center;gap:3px;flex-wrap:wrap}" +
      ".msw-vbtn{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-width:52px;padding:5px 7px;border-radius:6px;border:1px solid transparent;background:transparent;color:#1e293b;font-size:11px;font-weight:500;line-height:1.15;cursor:pointer;text-align:center;transition:background .12s,border-color .12s}" +
      ".msw-vbtn:hover{background:#f1f5f9;border-color:#e2e8f0}" +
      ".msw-vbtn.is-on{background:#eff6ff;border-color:#3b82f6;color:#1d4ed8;font-weight:700}" +
      ".msw-vbtn__ico{font-size:17px;line-height:1;display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px}" +
      ".msw-ibtn{display:inline-flex;align-items:center;justify-content:center;gap:3px;min-width:26px;height:26px;padding:0 6px;border-radius:5px;border:1px solid transparent;background:transparent;color:#1e293b;font-size:12px;font-weight:500;cursor:pointer;transition:background .12s,border-color .12s}" +
      ".msw-ibtn:hover{background:#f1f5f9;border-color:#e2e8f0}" +
      ".msw-ibtn.is-on{background:#eff6ff;border-color:#3b82f6;color:#1d4ed8;font-weight:700}" +
      ".msw-select-pill{display:inline-flex;align-items:center;justify-content:space-between;gap:8px;height:26px;padding:0 8px;border-radius:5px;border:1px solid #cbd5e1;background:#fff;color:#1e293b;font-size:12px;user-select:none}" +
      ".msw-styles-box{display:flex;align-items:center;gap:6px;padding:3px;border-radius:8px;background:#f8fafc;border:1px solid #e2e8f0}" +
      ".msw-style-card{display:inline-flex;align-items:center;justify-content:center;min-width:74px;height:48px;padding:0 10px;border-radius:6px;border:1.5px solid #e2e8f0;background:#fff;color:#0f172a;cursor:pointer;transition:border-color .12s,background .12s}" +
      ".msw-style-card:hover{border-color:#93c5fd}" +
      ".msw-style-card.is-on{border-color:#2563eb;background:#eff6ff;box-shadow:0 0 0 1px rgba(37,99,235,.15)}" +
      ".msw-style-card--h1{font-size:15px;font-weight:700}" +
      ".msw-style-card--h2{font-size:13px;font-weight:700;color:#1e3a8a}" +
      ".msw-margin-grid{display:grid;grid-template-columns:repeat(2,auto);gap:4px 8px;align-items:center;font-size:11.5px;color:#475569}" +
      ".msw-margin-box{display:inline-flex;align-items:center;gap:4px}" +
      ".msw-margin-val{padding:2px 7px;border-radius:5px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;font-family:Consolas,monospace;font-size:11.5px;min-width:62px;text-align:center}" +
      ".msw-toast{padding:6px 14px;font-size:12px;background:#fff;border-top:1px solid #e2e8f0;border-bottom:1px solid #e2e8f0;color:#334155}" +
      ".msw-toast.is-ok{background:#ecfdf5;color:#065f46;border-bottom-color:#a7f3d0}" +
      ".msw-toast.is-warn{background:#fffbeb;color:#92400e;border-bottom-color:#fde68a}" +
      ".msw-guide{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 14px;background:#eff6ff;border-top:1px solid #dbeafe;border-bottom:1px solid #bfdbfe;color:#1e3a8a;font-size:12.5px}" +
      ".msw-guide.is-done{background:#ecfdf5;border-top-color:#a7f3d0;border-bottom-color:#a7f3d0;color:#065f46}" +
      ".msw-guide__step{display:inline-flex;align-items:center;gap:6px;font-weight:700}" +
      ".msw-guide__path{font-family:Consolas,monospace;font-size:11.5px;padding:2px 7px;border-radius:4px;background:#fff;border:1px solid #93c5fd;color:#1d4ed8;font-weight:600}" +
      ".msw-guide__btn{padding:4px 10px;border-radius:6px;border:1px solid #1a73e8;background:#1a73e8;color:#fff;font-size:11.5px;font-weight:600;cursor:pointer}" +
      ".msw-guide__btn:hover{background:#1558b0}" +
      "@keyframes mswPulse{0%,100%{box-shadow:0 0 0 0 rgba(245,158,11,.75)}50%{box-shadow:0 0 0 6px rgba(245,158,11,0)}}" +
      "@keyframes mswBounce{0%,100%{transform:translate(-50%,0)}50%{transform:translate(-50%,4px)}}" +
      ".msw-spotlight{position:relative;z-index:30;outline:2px solid #f59e0b !important;outline-offset:2px;background:#fef3c7 !important;color:#92400e !important;animation:mswPulse 1.4s infinite}" +
      ".msw-spotlight::after{content:'▲ Bấm vào đây';position:absolute;left:50%;top:calc(100% + 7px);transform:translate(-50%,0);white-space:nowrap;padding:3px 8px;border-radius:6px;background:#dc2626;color:#fff;font-family:'Segoe UI',Roboto,sans-serif;font-size:11px;font-weight:700;line-height:1.2;box-shadow:0 4px 12px rgba(220,38,38,.38);pointer-events:none;z-index:40;animation:mswBounce 1s ease-in-out infinite}" +
      ".msw-editable.msw-spotlight::after{content:'▲ Nhấp vào đây để sửa văn bản';top:calc(100% + 6px)}" +
      ".msw-ruler{display:flex;align-items:center;justify-content:center;background:#eceef2;border-bottom:1px solid #dde1e7;padding:3px 16px}" +
      ".msw-ruler__track{width:100%;max-width:680px;height:16px;background:#fff;border:1px solid #d1d5db;display:flex;align-items:center;justify-content:space-between;padding:0 18px;font-size:9.5px;color:#64748b;font-family:Consolas,monospace;user-select:none}" +
      ".msw-desk{background:#eceef2;padding:24px 16px;display:flex;justify-content:center;align-items:flex-start;min-height:580px;overflow-x:auto}" +
      ".msw-page{width:100%;max-width:680px;min-height:580px;background:#fff;color:#111827;box-shadow:0 3px 14px rgba(15,23,42,.14);border:1px solid #d1d5db;padding:36px 40px;font-family:'Times New Roman',Times,serif;font-size:14.5px;line-height:1.65;transition:padding .2s ease,transform .15s ease;transform-origin:top center}" +
      ".msw-page.is-nd30{padding:42px 42px 42px 60px;text-align:justify}" +
      ".msw-editable{min-height:240px;padding:6px 8px;border-radius:3px;outline:none;border:1px solid transparent;transition:border-color .15s,background .15s}" +
      ".msw-editable:hover{border-color:#e2e8f0}" +
      ".msw-editable:focus{border-color:#93c5fd;background:#fafcff}" +
      ".msw-editable[contenteditable='false']{background:#f8fafc;cursor:not-allowed;opacity:.85}" +
      ".msw-statusbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:5px 14px;border-radius:0 0 11px 11px;background:#f3f4f6;border-top:1px solid #e2e8f0;color:#475569;font-size:11px}" +
      ".msw-zoom-ctrl{display:inline-flex;align-items:center;gap:4px}" +
      ".msw-zoom-btn{width:20px;height:20px;border-radius:4px;border:1px solid #cbd5e1;background:#fff;color:#334155;font-size:12px;font-weight:700;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}" +
      ".msw-zoom-btn:hover{background:#eff6ff;border-color:#93c5fd;color:#1d4ed8}" +
      /* Modern Fluent / WPS Spreadsheets Excel Ribbon UI */
      ".mse-app{border-radius:12px;overflow:visible;border:1px solid #e2e8f0;background:#f3f4f6;color:#1e293b;box-shadow:0 8px 24px rgba(15,23,42,.08);font-family:'Segoe UI',Roboto,sans-serif;display:flex;flex-direction:column}" +
      ".mse-app.is-maximized{position:fixed;inset:14px;z-index:1600;border-radius:14px;box-shadow:0 24px 64px rgba(15,23,42,.45);max-height:calc(100vh - 28px);overflow:hidden}" +
      ".mse-app.is-maximized .mse-sheet-wrap{flex:1;overflow:auto}" +
      ".mse-topbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:7px 14px 4px;border-radius:11px 11px 0 0;background:#f3f4f6;font-size:12.5px;color:#334155}" +
      ".mse-topbar__left{display:flex;align-items:center;gap:10px}" +
      ".mse-file-btn{display:inline-flex;align-items:center;gap:5px;font-weight:600;color:#1e293b;padding:3px 6px;border-radius:5px}" +
      ".mse-autosave{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;color:#64748b}" +
      ".mse-switch{width:28px;height:15px;border-radius:999px;background:#cbd5e1;position:relative;display:inline-block}" +
      ".mse-switch::after{content:'';position:absolute;top:2px;left:2px;width:11px;height:11px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.2)}" +
      ".mse-tabs{display:flex;align-items:center;gap:4px;flex-wrap:wrap}" +
      ".mse-tab{position:relative;padding:5px 12px 7px;border:0;background:transparent;color:#475569;font-size:12.5px;font-weight:500;cursor:pointer;transition:color .12s}" +
      ".mse-tab:hover{color:#107c41}" +
      ".mse-tab.is-active{color:#107c41;font-weight:700}" +
      ".mse-tab.is-active::before{content:'';position:absolute;left:10px;right:10px;bottom:0;height:2.5px;border-radius:2px;background:#107c41}" +
      ".mse-topbar__right{display:flex;align-items:center;gap:8px;flex-shrink:0}" +
      ".mse-docname{font-size:11.5px;color:#64748b;font-weight:500;max-width:170px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
      ".mse-reset-btn{padding:4px 11px;border-radius:6px;border:1px solid #cbd5e1;background:#fff;color:#1e293b;font-size:11.5px;font-weight:600;cursor:pointer;white-space:nowrap;flex-shrink:0;box-shadow:0 1px 2px rgba(15,23,42,.04)}" +
      ".mse-reset-btn:hover{background:#ecfdf5;border-color:#6ee7b7;color:#107c41}" +
      ".mse-ribbon-shell{margin:2px 10px 8px;padding:6px 10px;border-radius:10px;background:#fff;border:1px solid #e5e7eb;box-shadow:0 2px 8px rgba(15,23,42,.06);overflow:visible}" +
      ".mse-ribbon{display:flex;flex-wrap:wrap;align-items:center;gap:6px 0;overflow:visible}" +
      ".mse-group{position:relative;display:flex;align-items:center;gap:2px;padding:2px 7px;border-right:1px solid #e5e7eb;flex-shrink:0}" +
      ".mse-group:first-child{padding-left:0}" +
      ".mse-group:last-child{border-right:0;padding-right:0}" +
      ".mse-group.has-launcher{padding-right:12px}" +
      ".mse-launcher{position:absolute;right:2px;bottom:0;font-size:8.5px;color:#94a3b8;line-height:1;pointer-events:none;user-select:none}" +
      ".mse-stack2{display:flex;flex-direction:column;justify-content:center;gap:3px}" +
      ".mse-row{display:flex;align-items:center;gap:1px;flex-wrap:nowrap}" +
      ".mse-vbtn{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-width:36px;padding:3px 4px;border-radius:5px;border:1px solid transparent;background:transparent;color:#1f2937;font-size:10px;font-weight:400;line-height:1.12;cursor:pointer;text-align:center;transition:background .12s,border-color .12s;white-space:nowrap}" +
      ".mse-vbtn:hover{background:#f1f5f9;border-color:#e2e8f0}" +
      ".mse-vbtn.is-on{background:#e8f5ee;border-color:#107c41;color:#0d6534;font-weight:600}" +
      ".mse-vbtn__ico{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;flex-shrink:0}" +
      ".mse-vbtn__ico svg{width:18px;height:18px}" +
      ".mse-vbtn__lbl{display:inline-block;line-height:1.1}" +
      ".mse-caret{font-size:8px;color:#64748b;margin-left:1px}" +
      ".mse-ibtn{display:inline-flex;align-items:center;justify-content:center;gap:1px;min-width:21px;height:22px;padding:0 3px;border-radius:4px;border:1px solid transparent;background:transparent;color:#1f2937;font-size:11px;font-weight:500;cursor:pointer;transition:background .12s,border-color .12s;white-space:nowrap}" +
      ".mse-ibtn:hover{background:#f1f5f9;border-color:#e2e8f0}" +
      ".mse-ibtn.is-on{background:#e5e7eb;border-color:#cbd5e1;color:#111827;font-weight:700}" +
      ".mse-ibtn.is-green{background:#e8f5ee;border-color:#107c41;color:#0d6534;font-weight:700}" +
      ".mse-hbtn{display:inline-flex;align-items:center;gap:4px;height:22px;padding:0 5px;border-radius:4px;border:1px solid transparent;background:transparent;color:#1f2937;font-size:10.5px;font-weight:400;cursor:pointer;transition:background .12s,border-color .12s;white-space:nowrap}" +
      ".mse-hbtn:hover{background:#f1f5f9;border-color:#e2e8f0}" +
      ".mse-hbtn.is-on{background:#e8f5ee;border-color:#107c41;color:#0d6534;font-weight:600}" +
      ".mse-check{display:inline-flex;align-items:center;gap:5px;height:22px;padding:0 4px;border-radius:4px;font-size:10.5px;color:#1f2937;cursor:pointer;user-select:none;white-space:nowrap}" +
      ".mse-check:hover{background:#f1f5f9}" +
      ".mse-check input{width:12px;height:12px;accent-color:#107c41;cursor:pointer;margin:0}" +
      ".mse-select-pill{display:inline-flex;align-items:center;justify-content:space-between;gap:4px;height:22px;padding:0 6px;border-radius:4px;border:1px solid #d1d5db;background:#fff;color:#1f2937;font-size:10.5px;user-select:none;white-space:nowrap}" +
      ".mse-fxbar{display:flex;align-items:center;gap:8px;padding:4px 10px 8px;background:#f3f4f6}" +
      ".mse-namebox{display:inline-flex;align-items:center;justify-content:space-between;gap:6px;min-width:82px;height:30px;padding:0 10px;border-radius:7px;border:1px solid #d1d5db;background:#fff;color:#111827;font-family:Consolas,monospace;font-size:12.5px;font-weight:700;cursor:pointer;box-shadow:0 1px 2px rgba(15,23,42,.03)}" +
      ".mse-namebox:hover{border-color:#107c41}" +
      ".mse-fxwrap{flex:1;min-width:0;display:flex;align-items:center;gap:6px;height:30px;padding:0 6px 0 8px;border-radius:7px;border:1px solid #d1d5db;background:#fff;box-shadow:0 1px 2px rgba(15,23,42,.03)}" +
      ".mse-fxwrap:focus-within{border-color:#107c41;box-shadow:0 0 0 2px rgba(16,124,65,.14)}" +
      ".mse-fx-ico{font-family:Georgia,serif;font-style:italic;font-weight:700;font-size:13px;color:#475569;padding:0 6px;border-right:1px solid #e5e7eb;user-select:none}" +
      ".mse-fx-act{width:22px;height:22px;border:0;border-radius:4px;background:transparent;color:#64748b;font-size:12px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}" +
      ".mse-fx-act:hover{background:#f1f5f9;color:#111827}" +
      ".mse-fx-act--ok:hover{color:#107c41;background:#e8f5ee}" +
      ".mse-fx-input{flex:1;min-width:0;border:0;outline:none;background:transparent;color:#0f172a;font-family:Consolas,monospace;font-size:12.5px}" +
      ".mse-fx-go{height:24px;padding:0 10px;border-radius:5px;border:1px solid #107c41;background:#107c41;color:#fff;font-size:11.5px;font-weight:600;cursor:pointer;white-space:nowrap}" +
      ".mse-fx-go:hover{background:#0d6534}" +
      ".mse-fx-go--ghost{border-color:#cbd5e1;background:#fff;color:#1f2937}" +
      ".mse-fx-go--ghost:hover{background:#ecfdf5;border-color:#6ee7b7;color:#107c41}" +
      ".mse-presets{display:flex;flex-wrap:wrap;align-items:center;gap:5px;padding:6px 12px;background:#f8fafc;border-top:1px solid #e5e7eb;border-bottom:1px solid #e5e7eb;font-size:11.5px}" +
      ".mse-presets__lbl{font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:#64748b;margin-right:4px}" +
      ".mse-pill{padding:3px 9px;border-radius:999px;border:1px solid #cbd5e1;background:#fff;color:#334155;font-size:11px;font-family:Consolas,monospace;cursor:pointer;transition:all .12s}" +
      ".mse-pill:hover{border-color:#107c41;color:#107c41;background:#f0fdf4}" +
      ".mse-pill.is-on{background:#107c41;border-color:#107c41;color:#fff;font-weight:700}" +
      ".mse-guide{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:7px 14px;background:#ecfdf5;border-top:1px solid #d1fae5;border-bottom:1px solid #a7f3d0;color:#065f46;font-size:12.5px}" +
      ".mse-guide.is-done{background:#dcfce7;border-top-color:#86efac;border-bottom-color:#86efac;color:#166534}" +
      ".mse-guide__step{display:inline-flex;align-items:center;gap:6px;font-weight:700}" +
      ".mse-guide__path{font-family:Consolas,monospace;font-size:11.5px;padding:2px 7px;border-radius:4px;background:#fff;border:1px solid #6ee7b7;color:#047857;font-weight:600}" +
      ".mse-guide__btn{padding:4px 10px;border-radius:6px;border:1px solid #107c41;background:#107c41;color:#fff;font-size:11.5px;font-weight:600;cursor:pointer}" +
      ".mse-guide__btn:hover{background:#0d6534}" +
      ".mse-toast{padding:6px 14px;font-size:12px;background:#fff;border-bottom:1px solid #e5e7eb;color:#334155}" +
      ".mse-toast.is-ok{background:#ecfdf5;color:#065f46;border-bottom-color:#a7f3d0}" +
      ".mse-toast.is-warn{background:#fffbeb;color:#92400e;border-bottom-color:#fde68a}" +
      ".mse-spotlight{position:relative;z-index:30;outline:2px solid #f59e0b !important;outline-offset:2px;background:#fef3c7 !important;color:#92400e !important;animation:mswPulse 1.4s infinite}" +
      ".mse-spotlight::after{content:'▲ Bấm vào đây';position:absolute;left:50%;top:calc(100% + 7px);transform:translate(-50%,0);white-space:nowrap;padding:3px 8px;border-radius:6px;background:#dc2626;color:#fff;font-family:'Segoe UI',Roboto,sans-serif;font-size:11px;font-weight:700;line-height:1.2;box-shadow:0 4px 12px rgba(220,38,38,.38);pointer-events:none;z-index:40;animation:mswBounce 1s ease-in-out infinite}" +
      ".mse-sheet-wrap{background:#fff;overflow:visible;min-height:240px;position:relative}" +
      ".mse-grid{width:100%;border-collapse:collapse;font-family:'Calibri','Segoe UI',sans-serif;font-size:12.5px;color:#111827;background:#fff;table-layout:auto}" +
      ".mse-grid th,.mse-grid td{border:1px solid #d4d4d8;padding:5px 7px;text-align:left;vertical-align:middle}" +
      ".mse-grid.is-wrap td{white-space:normal}" +
      ".mse-grid.no-gridlines td{border-color:transparent}" +
      ".mse-grid.no-headings thead,.mse-grid.no-headings .mse-rh{display:none}" +
      ".mse-grid.is-enhanced tbody tr:nth-child(even) td:not(.mse-rh){background:#f0fdf4}" +
      ".mse-grid.is-pagebreak td{border-right-style:solid}" +
      ".mse-grid.is-pagebreak tr td:nth-child(6){border-right:2px dashed #2563eb !important}" +
      ".mse-grid thead th{background:#f3f4f6;color:#374151;font-weight:600;text-align:center;font-size:12px;user-select:none;position:sticky;top:0;z-index:2;border-bottom:1px solid #cbd5e1}" +
      ".mse-grid thead th.is-col-active{background:#e8f5ee;color:#107c41;border-bottom:2px solid #107c41}" +
      ".mse-rh{background:#f3f4f6 !important;color:#4b5563;text-align:center !important;font-size:11.5px;width:36px;min-width:36px;user-select:none;font-weight:600}" +
      ".mse-rh.is-row-active{background:#e8f5ee !important;color:#107c41;border-right:2px solid #107c41 !important}" +
      ".mse-corner{width:36px;background:#e5e7eb !important}" +
      ".mse-num{text-align:right !important;font-variant-numeric:tabular-nums}" +
      ".mse-cell-target{cursor:pointer;position:relative;transition:background .1s}" +
      ".mse-cell-target:hover{background:#f0fdf4}" +
      ".mse-cell-selected{outline:2px solid #107c41;outline-offset:-2px;background:#f0fdf4 !important;position:relative;z-index:1}" +
      ".mse-fill-handle{position:absolute;right:-3px;bottom:-3px;width:8px;height:8px;background:#107c41;border:1.5px solid #fff;cursor:crosshair;z-index:3}" +
      ".mse-cell-const{background:#f8fafc;color:#1e3a8a}" +
      ".mse-cell-empty{color:#9ca3af;font-style:italic;font-size:11.5px}" +
      ".mse-cell-ok{color:#047857;font-weight:600;background:#ecfdf5}" +
      ".mse-cell-err{color:#b91c1c;font-weight:700;background:#fef2f2}" +
      ".mse-cf-low{background:#fee2e2 !important;color:#b91c1c !important;font-weight:700}" +
      ".mse-cf-high{background:#dcfce7 !important;color:#15803d !important;font-weight:700}" +
      ".mse-chart-wrap{margin:12px;padding:12px 14px;border-radius:8px;border:1px solid #d1d5db;background:#fff;box-shadow:0 2px 8px rgba(15,23,42,.05)}" +
      ".mse-sheetbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:0 12px;min-height:30px;background:#f3f4f6;border-top:1px solid #e2e8f0;font-size:11.5px;color:#475569;border-radius:0 0 11px 11px}" +
      ".mse-sheet-tabs{display:flex;align-items:stretch;gap:2px}" +
      ".mse-sheet-tab{padding:5px 14px;background:#fff;color:#107c41;font-weight:700;border-top:2px solid #107c41;border-left:1px solid #e2e8f0;border-right:1px solid #e2e8f0;font-size:11.5px}" +
      ".mse-sheet-tab--add{padding:5px 9px;background:transparent;color:#64748b;border:0;font-weight:700;cursor:default}" +
      ".mse-sheetbar__right{display:flex;align-items:center;gap:10px;padding:3px 0}" +
      "@media (max-width:640px){.sb-ws-cgse-grid{grid-template-columns:1fr}.sb-ws-ppt-thumbs{grid-template-columns:1fr}.sb-ws-ppt-16x9{aspect-ratio:auto}.msw-page{padding:18px 16px}.msw-page.is-nd30{padding:20px 18px 20px 26px}.mse-fxbar{flex-wrap:wrap}}";
    document.head.appendChild(style);
  }

  /* Pure-JS FIPS 180-4 SHA-256 (works identically on http, https, and file://) */
  function sha256Fips(message) {
    var msg = String(message == null ? "" : message);
    var bytes = [];
    for (var i = 0; i < msg.length; i++) {
      var c = msg.charCodeAt(i);
      if (c < 0x80) {
        bytes.push(c);
      } else if (c < 0x800) {
        bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      } else if (c >= 0xd800 && c <= 0xdbff && i + 1 < msg.length) {
        var c2 = msg.charCodeAt(++i);
        var cp = 0x10000 + (((c & 0x3ff) << 10) | (c2 & 0x3ff));
        bytes.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
      } else {
        bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      }
    }
    var bitLen = bytes.length * 8;
    bytes.push(0x80);
    while ((bytes.length % 64) !== 56) bytes.push(0);
    var hiLen = Math.floor(bitLen / 0x100000000);
    var loLen = bitLen >>> 0;
    bytes.push((hiLen >>> 24) & 0xff, (hiLen >>> 16) & 0xff, (hiLen >>> 8) & 0xff, hiLen & 0xff);
    bytes.push((loLen >>> 24) & 0xff, (loLen >>> 16) & 0xff, (loLen >>> 8) & 0xff, loLen & 0xff);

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
    var H = [
      0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
      0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
    ];
    var W = new Array(64);
    function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }

    for (var offset = 0; offset < bytes.length; offset += 64) {
      for (var t = 0; t < 16; t++) {
        var j = offset + t * 4;
        W[t] = ((bytes[j] << 24) | (bytes[j + 1] << 16) | (bytes[j + 2] << 8) | bytes[j + 3]) >>> 0;
      }
      for (t = 16; t < 64; t++) {
        var s0 = rotr(W[t - 15], 7) ^ rotr(W[t - 15], 18) ^ (W[t - 15] >>> 3);
        var s1 = rotr(W[t - 2], 17) ^ rotr(W[t - 2], 19) ^ (W[t - 2] >>> 10);
        W[t] = (W[t - 16] + s0 + W[t - 7] + s1) >>> 0;
      }
      var a = H[0], b = H[1], c0 = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (t = 0; t < 64; t++) {
        var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        var ch = (e & f) ^ (~e & g);
        var temp1 = (h + S1 + ch + K[t] + W[t]) >>> 0;
        var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        var maj = (a & b) ^ (a & c0) ^ (b & c0);
        var temp2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + temp1) >>> 0;
        d = c0; c0 = b; b = a; a = (temp1 + temp2) >>> 0;
      }
      H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0;
      H[2] = (H[2] + c0) >>> 0; H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0;
      H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }
    return H.map(function (v) { return ("00000000" + v.toString(16)).slice(-8); }).join("");
  }

  function resolvePracticeType(practice) {
    if (!practice) return "word";
    var explicit = String(practice.sandboxType || "").toLowerCase().trim();
    if (
      explicit === "word" ||
      explicit === "excel" ||
      explicit === "powerpoint" ||
      explicit === "ai-pii" ||
      explicit === "cli-network" ||
      explicit === "security-algo"
    ) {
      return explicit;
    }
    var id = String(practice.id || "").trim().toUpperCase();
    if (/^TH-W/.test(id)) return "word";
    if (/^TH-E/.test(id)) return "excel";
    if (/^TH-P/.test(id)) return "powerpoint";
    if (/^TH-AI/.test(id)) return "ai-pii";
    if (/^TH-(OS|NET)/.test(id)) return "cli-network";
    if (/^TH-(SEC|ALG)/.test(id)) return "security-algo";

    var sw = String(practice.software || practice.shortSoftware || "").toLowerCase();
    if (/(chatgpt|copilot|gemini|claude|prompt|pii|\bai\b)/.test(sw)) return "ai-pii";
    if (/(powerpoint|slide|pptx|keynote)/.test(sw)) return "powerpoint";
    if (/(excel|sheet|calc|xlsx)/.test(sw)) return "excel";
    if (/(word|docx|writer)/.test(sw)) return "word";
    if (/(powershell|bash|cmd|command prompt|terminal|ipconfig|nslookup|explorer|task manager|msinfo|devtools|network)/.test(sw)) return "cli-network";
    if (/(bitwarden|keepass|phishing|sha-?256|draw\.io|thuật toán|security|algorithm)/.test(sw)) return "security-algo";

    var ch = String(practice.chapterId || "").toLowerCase();
    if (ch === "ch2" || ch === "ch3") return "cli-network";
    if (ch === "ch4" || ch === "ch5") return "security-algo";
    return "word";
  }

  function getStepText(step, idx) {
    if (!step) return "Mốc " + (idx + 1);
    if (typeof step === "string") return step;
    return String(step.instruction || step.text || step.title || ("Mốc " + (idx + 1)));
  }

  function createMilestoneTracker(practice, opts, defs) {
    var steps = Array.isArray(practice && practice.steps) && practice.steps.length
      ? practice.steps
      : defs.map(function (d, i) { return { order: i + 1, text: d.hint || d.label }; });
    var count = steps.length;
    var init = Array.isArray(opts && opts.initialSteps) ? opts.initialSteps : [];
    var verified = [];
    var notes = [];
    for (var i = 0; i < count; i++) {
      verified.push(!!init[i]);
      notes.push(init[i] ? "Đã ghi nhận trước đó" : "");
    }
    var mappedDefs = [];
    for (var k = 0; k < count; k++) {
      var base = defs[k] || defs[defs.length - 1] || { key: "m" + k, label: "Mốc " + (k + 1), hint: getStepText(steps[k], k) };
      mappedDefs.push({
        index: k,
        key: base.key,
        label: base.label || ("Mốc " + (k + 1)),
        hint: base.hint || getStepText(steps[k], k),
        stepText: getStepText(steps[k], k)
      });
    }

    function verifyByIndex(stepIdx, note) {
      if (stepIdx < 0 || stepIdx >= count) return false;
      var msg = String(note || mappedDefs[stepIdx].label);
      notes[stepIdx] = msg;
      if (!verified[stepIdx]) {
        verified[stepIdx] = true;
        if (opts && typeof opts.onStepVerified === "function") {
          try { opts.onStepVerified(stepIdx, msg); } catch (err) {}
        }
        return true;
      }
      return false;
    }

    function verifyByKey(key, note) {
      var changed = false;
      for (var j = 0; j < mappedDefs.length; j++) {
        if (mappedDefs[j].key === key) {
          if (verifyByIndex(j, note)) changed = true;
        }
      }
      return changed;
    }

    function doneCount() {
      return verified.filter(Boolean).length;
    }

    function emitState(detailText) {
      if (!opts || typeof opts.onStateChange !== "function") return;
      var pid = (practice && practice.id) ? practice.id : "TH";
      var summary = pid + " (" + doneCount() + "/" + count + " mốc kiểm chứng): " + detailText;
      try { opts.onStateChange(summary); } catch (err) {}
    }

    function renderFooterHtml() {
      var dc = doneCount();
      var sbScore = count ? Math.round((dc / count) * 50) / 10 : 0;
      return (
        '<div class="sb-ws-footer" data-ws-footer>' +
          '<div class="sb-ws-footer__head">' +
            '<span><b>Tiến độ thực hành Sandbox (50% điểm)</b> <small style="color:var(--c-text-muted);">(bấm từng mốc để xem gợi ý)</small></span>' +
            '<span class="badge ' + (dc === count ? "badge--success" : "badge--info") + '">' + dc + "/" + count + " mốc • " + sbScore.toFixed(1) + "/5.0đ</span>" +
          "</div>" +
          '<div class="sb-ws-milestones">' +
            mappedDefs.map(function (m, idx) {
              var isDone = verified[idx];
              return (
                '<button type="button" class="sb-ws-ms' + (isDone ? " is-done" : "") + '" data-ws-ms="' + idx + '" title="' + esc(m.stepText) + '">' +
                  '<span>' + (isDone ? "✓" : "○") + "</span>" +
                  '<span>Mốc ' + (idx + 1) + ": " + esc(m.label) + "</span>" +
                "</button>"
              );
            }).join("") +
          "</div>" +
        "</div>"
      );
    }

    function getHintForIndex(idx) {
      var m = mappedDefs[idx];
      if (!m) return "";
      var statusTxt = verified[idx] ? ("✓ Mốc " + (idx + 1) + " đã hoàn thành: " + (notes[idx] || m.label)) : ("Gợi ý Mốc " + (idx + 1) + ": " + m.hint);
      return statusTxt;
    }

    function resetAll() {
      for (var r = 0; r < count; r++) {
        verified[r] = false;
        notes[r] = "";
      }
      if (opts && typeof opts.onResetSteps === "function") {
        try { opts.onResetSteps(); } catch (err) {}
      }
    }

    return {
      count: count,
      defs: mappedDefs,
      verified: verified,
      verifyByIndex: verifyByIndex,
      verifyByKey: verifyByKey,
      resetAll: resetAll,
      doneCount: doneCount,
      emitState: emitState,
      renderFooterHtml: renderFooterHtml,
      getHintForIndex: getHintForIndex
    };
  }

  /* ------------------------------------------------------------
     WORKSPACE 1: MICROSOFT WORD PRACTICE (TH-W*)
     ------------------------------------------------------------ */
  function mountWordPracticeWorkspace(root, practice, opts) {
    var pid = String((practice && practice.id) || "TH-W01").toUpperCase();
    var pTitle = String((practice && practice.title) || "Thực hành Microsoft Word chuẩn NĐ 30");
    var stepsLen = (practice && Array.isArray(practice.steps) && practice.steps.length) ? practice.steps.length : 5;
    var isMailMergeMode = pid === "TH-W04" || (pid === "TH-W02" && /thư mời|mail merge/i.test(pTitle));
    var isReportTocMode = pid === "TH-W03";
    var isContractMode = pid === "TH-W05";
    var isTableMode = pid === "TH-W02" && !isMailMergeMode;

    function buildWordDefs() {
      if (isMailMergeMode) {
        return [
          { key: "nd30", tab: "layout", act: "nd30", path: "Layout → Page Setup → Khổ A4 NĐ 30", label: "Chuẩn hóa mẫu thư A4", hint: "Mở thẻ Layout, nhóm Page Setup và bấm 'Khổ A4 NĐ 30'." },
          { key: "heading", tab: "home", act: "heading", path: "Home → Styles → Heading 1 / 2", label: "Áp Heading & trường trộn", hint: "Mở thẻ Home, nhóm Styles và bấm 'Heading 1 / 2'." },
          { key: "mergePreview", tab: "mailings", act: "mergePreview", path: "Mailings → Mail Merge → Preview Results", label: "Xem Preview Mail Merge", hint: "Mở thẻ Mailings, bấm 'Preview Results' rồi bấm 'Người tiếp theo →' trên trang thư." },
          { key: "userEdit", tab: "home", act: "editable", path: "Trang giấy A4 → Nhấp vào đoạn văn để sửa", label: "Kiểm tra nội dung thư", hint: "Nhấp trực tiếp vào đoạn văn bản trên trang A4 và chỉnh sửa nội dung." },
          { key: "finalize", tab: "review", act: "trackAccept", path: "Review → Tracking & Protect → Accept Track Changes", label: "Duyệt & khóa hoàn thiện", hint: "Mở thẻ Review và bấm 'Accept Track Changes' (hoặc 'Restrict Editing')." }
        ];
      }
      if (isReportTocMode) {
        return [
          { key: "secBreak", tab: "layout", act: "secBreak", path: "Layout → Page Setup → Section Break", label: "Ngắt 3 Section Break", hint: "Mở thẻ Layout, nhóm Page Setup và bấm 'Section Break' để tách 3 Section." },
          { key: "nd30", tab: "layout", act: "nd30", path: "Layout → Page Setup → Khổ A4 NĐ 30", label: "Khổ A4 NĐ 30", hint: "Ở thẻ Layout, bấm 'Khổ A4 NĐ 30' để đặt lề chuẩn báo cáo." },
          { key: "heading", tab: "home", act: "heading", path: "Home → Styles → Heading 1 / 2", label: "Áp Heading 1/2", hint: "Mở thẻ Home, nhóm Styles và bấm 'Heading 1 / 2' để gắn cấp đề mục." },
          { key: "toc", tab: "references", act: "toc", path: "References → Table of Contents → Mục lục", label: "Tạo Mục lục tự động", hint: "Mở thẻ References và bấm 'Table of Contents (Mục lục)'." },
          { key: "finalize", tab: "review", act: "trackAccept", path: "Review → Tracking → Accept Track Changes", label: "Duyệt sửa đổi cuối", hint: "Mở thẻ Review và bấm 'Accept Track Changes' để chốt bản báo cáo sạch." }
        ];
      }
      if (isContractMode) {
        return [
          { key: "nd30", tab: "layout", act: "nd30", path: "Layout → Page Setup → Khổ A4 NĐ 30", label: "Khổ A4 NĐ 30", hint: "Mở thẻ Layout, bấm 'Khổ A4 NĐ 30' để chuẩn hóa khổ giấy." },
          { key: "heading", tab: "home", act: "heading", path: "Home → Styles → Heading 1 / 2", label: "Áp Heading điều khoản", hint: "Mở thẻ Home, nhóm Styles và bấm 'Heading 1 / 2'." },
          { key: "userEdit", tab: "home", act: "editable", path: "Trang giấy A4 → Nhấp vào điều khoản để sửa", label: "Rà soát nội dung", hint: "Nhấp vào khung văn bản trên trang A4 để rà soát nội dung." },
          { key: "trackDone", tab: "review", act: "trackAccept", path: "Review → Tracking → Accept Track Changes", label: "Chấp nhận Track Changes", hint: "Mở thẻ Review và bấm 'Accept Track Changes'." },
          { key: "restrictDone", tab: "review", act: "restrict", path: "Review → Protect → Restrict Editing", label: "Khóa Restrict Editing", hint: "Ở thẻ Review, bấm 'Restrict Editing' để khóa biểu mẫu chỉ đọc." }
        ];
      }
      var base = [
        { key: "nd30", tab: "layout", act: "nd30", path: "Layout → Page Setup → Khổ A4 NĐ 30", label: "Khổ A4 NĐ 30", hint: "Mở thẻ Layout, nhóm Page Setup và bấm 'Khổ A4 NĐ 30'." },
        { key: "heading", tab: "home", act: "heading", path: "Home → Styles → Heading 1 / 2", label: "Áp Heading 1/2", hint: "Mở thẻ Home, nhóm Styles và bấm 'Heading 1 / 2'." },
        { key: "userEdit", tab: "home", act: "editable", path: "Trang giấy A4 → Nhấp vào đoạn văn để sửa", label: isTableMode ? "Soạn/soát nội dung bảng" : "Soạn/soát nội dung A4", hint: "Nhấp trực tiếp vào văn bản trên trang A4 và chỉnh sửa nội dung." },
        { key: "trackDone", tab: "review", act: "trackAccept", path: "Review → Tracking → Accept Track Changes", label: "Chấp nhận Track Changes", hint: "Mở thẻ Review và bấm 'Accept Track Changes'." },
        { key: "finalize", tab: "review", act: "restrict", path: "Review → Protect → Restrict Editing", label: "Khóa & hoàn thiện", hint: "Ở thẻ Review, bấm 'Restrict Editing' để bảo vệ tài liệu trước khi nộp." }
      ];
      return base.slice(0, stepsLen);
    }

    var wordDefs = buildWordDefs();
    var tracker = createMilestoneTracker(practice, opts, wordDefs);
    var records = [
      { name: "Nguyễn Minh An", cls: "CSE122.01", room: "P.304-B1" },
      { name: "Trần Bảo Ngọc", cls: "CSE122.02", room: "P.305-B1" },
      { name: "Lê Hoàng Nam", cls: "CSE122.01", room: "P.304-B1" }
    ];
    var defaultDocBody = isMailMergeMode
      ? "Trân trọng kính mời bạn tham dự buổi thực hành học phần Tin học đại cương (CSE122) vào lúc 19:00 thứ Sáu tại phòng máy B1. Vui lòng mang theo thẻ sinh viên và chuẩn bị báo cáo đúng thể thức."
      : isReportTocMode
        ? "Báo cáo tổng hợp kết quả khảo sát đa dạng sinh học biển nông. Cấu trúc gồm 3 Section: Trang bìa (không số trang), Mục lục tự động (đánh số La Mã i, ii) và Nội dung chính (đánh số Ả Rập 1, 2, 3)."
        : isContractMode
          ? "Điều 1. Bên A đồng ý cho Bên B thuê thiết bị quan trắc biển theo đúng danh mục kiểm kê. Các điều khoản đã được rà soát bằng Compare & Track Changes trước khi xuất PDF có Bookmarks."
          : isTableMode
            ? "Lịch trình khảo sát gồm 12 ca làm việc được trình bày bằng bảng 2 tầng tiêu đề trên khổ A4 ngang, tự động lặp lại hàng tiêu đề khi tràn sang trang 2."
            : "Thông báo tuyển thành viên Đoàn Thám hiểm CSE122 được chuẩn hóa theo Nghị định 30/2020/NĐ-CP: khổ A4, lề chuẩn 2–3–2–2 cm, Quốc hiệu bằng bảng ẩn viền và phiếu đăng ký căn Tab Leader.";

    var st = {
      activeTab: "home",
      marks: true,
      nd30: false,
      heading: false,
      toc: false,
      secBreak: false,
      mergePreview: false,
      mergeIdx: 0,
      mergeVisited: 0,
      trackAccepted: false,
      restricted: false,
      userEdited: false,
      bold: false,
      italic: false,
      underline: false,
      align: "left",
      maximized: false,
      zoom: 100,
      docBodyText: defaultDocBody,
      banner: { type: "", text: "Sử dụng thanh công cụ Word phía trên và soạn thảo trực tiếp trên trang giấy A4 bên dưới." }
    };

    var docFileName = pid + "_BaiLam.docx";

    root.innerHTML =
      '<div class="msw-app">' +
        '<div class="msw-topbar">' +
          '<div class="msw-topbar__left">' +
            '<span class="msw-file-btn">≡ File</span>' +
            '<span class="msw-autosave">AutoSave <span class="msw-switch" aria-hidden="true"></span></span>' +
          "</div>" +
          '<div class="msw-tabs" role="tablist" aria-label="Thẻ Ribbon">' +
            '<button type="button" class="msw-tab is-active" data-w-tab="home">Home</button>' +
            '<button type="button" class="msw-tab" data-w-tab="insert">Insert</button>' +
            '<button type="button" class="msw-tab" data-w-tab="layout">Page Layout</button>' +
            (isReportTocMode ? '<button type="button" class="msw-tab" data-w-tab="references">References</button>' : "") +
            (isMailMergeMode ? '<button type="button" class="msw-tab" data-w-tab="mailings">Mailings</button>' : "") +
            '<button type="button" class="msw-tab" data-w-tab="review">Review</button>' +
          "</div>" +
          '<div class="msw-topbar__right">' +
            '<span class="msw-docname" title="' + esc(docFileName) + '">' + esc(docFileName) + "</span>" +
            '<button type="button" class="msw-reset-btn" data-w-max title="Phóng to / Thu nhỏ khung làm bài">⛶ Phóng to</button>' +
            '<button type="button" class="msw-reset-btn" data-w-reset title="Làm mới toàn bộ phiên Word">↻ Làm mới</button>' +
          "</div>" +
        "</div>" +
        '<div class="msw-ribbon-shell"><div class="msw-ribbon" role="toolbar" aria-label="Thanh Ribbon Word" data-w-ribbon></div></div>' +
        '<div class="msw-guide" data-w-guide></div>' +
        '<div class="msw-toast" data-w-banner></div>' +
        '<div class="msw-ruler" aria-hidden="true"><div class="msw-ruler__track"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span><span>10</span><span>11</span><span>12</span><span>13</span><span>14</span><span>15</span><span>16</span></div></div>' +
        '<div class="msw-desk"><div class="msw-page" data-w-paper></div></div>' +
        '<div class="msw-statusbar" data-w-status></div>' +
      "</div>";

    function renderRibbonHtml() {
      var topM = st.nd30 ? "2,00 cm" : "2,54 cm";
      var botM = st.nd30 ? "2,00 cm" : "2,54 cm";
      var leftM = st.nd30 ? "3,00 cm" : "3,18 cm";
      var rightM = st.nd30 ? "2,00 cm" : "3,18 cm";

      if (st.activeTab === "insert") {
        return (
          '<div class="msw-group">' +
            '<button type="button" class="msw-vbtn" title="Blank Page"><span class="msw-vbtn__ico">📄</span><span>Blank Page</span></button>' +
            '<button type="button" class="msw-vbtn" title="Cover Page"><span class="msw-vbtn__ico">📑</span><span>Cover Page</span></button>' +
            '<button type="button" class="msw-vbtn' + (st.secBreak ? " is-on" : "") + '" data-w-act="secBreak" title="Section Break (Next Page)"><span class="msw-vbtn__ico">⫯</span><span>Breaks ▾</span></button>' +
            '<div class="msw-stack2">' +
              '<button type="button" class="msw-ibtn" data-w-act="secBreak">Page Number ▾</button>' +
              '<button type="button" class="msw-ibtn" data-w-act="secBreak">Header &amp; Footer</button>' +
            "</div>" +
          "</div>" +
          '<div class="msw-group">' +
            '<button type="button" class="msw-vbtn" title="Table"><span class="msw-vbtn__ico">▦</span><span>Table ▾</span></button>' +
            '<button type="button" class="msw-vbtn" title="Pictures"><span class="msw-vbtn__ico">🖼</span><span>Pictures</span></button>' +
            '<button type="button" class="msw-vbtn" title="Shapes"><span class="msw-vbtn__ico">◇</span><span>Shapes ▾</span></button>' +
            '<button type="button" class="msw-vbtn" title="Text Box"><span class="msw-vbtn__ico">⌸</span><span>Text Box ▾</span></button>' +
          "</div>" +
          '<div class="msw-group">' +
            '<button type="button" class="msw-vbtn" title="Comment"><span class="msw-vbtn__ico">💬</span><span>Comment</span></button>' +
            '<button type="button" class="msw-vbtn" title="Bookmark"><span class="msw-vbtn__ico">🔖</span><span>Bookmark</span></button>' +
          "</div>"
        );
      }

      if (st.activeTab === "layout") {
        return (
          '<div class="msw-group">' +
            '<button type="button" class="msw-vbtn' + (st.nd30 ? " is-on" : "") + '" data-w-act="nd30" title="Chuẩn hóa lề Nghị định 30"><span class="msw-vbtn__ico">⊞</span><span>Margins ▾</span></button>' +
            '<div class="msw-margin-grid">' +
              '<span class="msw-margin-box">Top: <span class="msw-margin-val">' + topM + "</span></span>" +
              '<span class="msw-margin-box">Bottom: <span class="msw-margin-val">' + botM + "</span></span>" +
              '<span class="msw-margin-box">Left: <span class="msw-margin-val">' + leftM + "</span></span>" +
              '<span class="msw-margin-box">Right: <span class="msw-margin-val">' + rightM + "</span></span>" +
            "</div>" +
          "</div>" +
          '<div class="msw-group">' +
            '<button type="button" class="msw-vbtn" title="Orientation"><span class="msw-vbtn__ico">▭</span><span>Orientation ▾</span></button>' +
            '<button type="button" class="msw-vbtn' + (st.nd30 ? " is-on" : "") + '" data-w-act="nd30" title="Khổ giấy A4 NĐ 30"><span class="msw-vbtn__ico">📏</span><span>Size (A4) ▾</span></button>' +
            '<button type="button" class="msw-vbtn" title="Columns"><span class="msw-vbtn__ico">⦀</span><span>Columns ▾</span></button>' +
          "</div>" +
          '<div class="msw-group">' +
            '<button type="button" class="msw-vbtn" title="Page Borders"><span class="msw-vbtn__ico">▣</span><span>Page Borders</span></button>' +
            '<button type="button" class="msw-vbtn' + (st.secBreak ? " is-on" : "") + '" data-w-act="secBreak" title="Section Break (Next Page)"><span class="msw-vbtn__ico">⫯</span><span>Breaks ▾</span></button>' +
            '<button type="button" class="msw-vbtn" title="Header &amp; Footer"><span class="msw-vbtn__ico">▤</span><span>Header &amp; Footer</span></button>' +
            '<button type="button" class="msw-vbtn" title="Page Number"><span class="msw-vbtn__ico">#</span><span>Page Number</span></button>' +
          "</div>"
        );
      }

      if (st.activeTab === "references") {
        return (
          '<div class="msw-group">' +
            '<button type="button" class="msw-vbtn' + (st.toc ? " is-on" : "") + '" data-w-act="toc" title="Chèn Mục lục tự động"><span class="msw-vbtn__ico">☰</span><span>Table of Contents ▾</span></button>' +
            '<div class="msw-stack2">' +
              '<button type="button" class="msw-ibtn' + (st.heading ? " is-on" : "") + '" data-w-act="heading">Add Text (Heading) ▾</button>' +
              '<button type="button" class="msw-ibtn" data-w-act="toc">Update Table</button>' +
            "</div>" +
          "</div>" +
          '<div class="msw-group">' +
            '<button type="button" class="msw-vbtn" title="Insert Footnote"><span class="msw-vbtn__ico">AB¹</span><span>Insert Footnote</span></button>' +
            '<button type="button" class="msw-vbtn" title="Insert Caption"><span class="msw-vbtn__ico">🖺</span><span>Insert Caption</span></button>' +
          "</div>"
        );
      }

      if (st.activeTab === "mailings") {
        return (
          '<div class="msw-group">' +
            '<button type="button" class="msw-vbtn" title="Start Mail Merge"><span class="msw-vbtn__ico">✉</span><span>Start Mail Merge</span></button>' +
            '<button type="button" class="msw-vbtn" title="Select Recipients"><span class="msw-vbtn__ico">👥</span><span>Select Recipients</span></button>' +
            '<button type="button" class="msw-vbtn' + (st.mergePreview ? " is-on" : "") + '" data-w-act="mergePreview" title="Xem trước kết quả trộn thư"><span class="msw-vbtn__ico">🔎</span><span>Preview Results</span></button>' +
          "</div>"
        );
      }

      if (st.activeTab === "review") {
        return (
          '<div class="msw-group">' +
            '<button type="button" class="msw-vbtn' + (st.trackAccepted ? " is-on" : "") + '" data-w-act="trackAccept" title="Chấp nhận chỉnh sửa Track Changes"><span class="msw-vbtn__ico">✓</span><span>Accept Changes</span></button>' +
            '<button type="button" class="msw-vbtn" title="Track Changes"><span class="msw-vbtn__ico">📝</span><span>Track Changes</span></button>' +
          "</div>" +
          '<div class="msw-group">' +
            '<button type="button" class="msw-vbtn' + (st.restricted ? " is-on" : "") + '" data-w-act="restrict" title="Khóa chỉnh sửa tài liệu"><span class="msw-vbtn__ico">🔒</span><span>Restrict Editing</span></button>' +
          "</div>"
        );
      }

      // Tab Home (khớp sát ảnh 1: Clipboard | Font 2 hàng | Paragraph 2 hàng | Styles Gallery Normal / Heading 1 / Heading 2)
      return (
        '<div class="msw-group">' +
          '<button type="button" class="msw-vbtn" title="Format Painter"><span class="msw-vbtn__ico">🖌</span><span>Format Painter</span></button>' +
          '<button type="button" class="msw-vbtn" title="Paste"><span class="msw-vbtn__ico">📋</span><span>Paste ▾</span></button>' +
        "</div>" +
        '<div class="msw-group">' +
          '<div class="msw-stack2">' +
            '<div class="msw-row">' +
              '<span class="msw-select-pill" style="min-width:128px;"><span>Times New Roman</span><span>▾</span></span>' +
              '<span class="msw-select-pill" style="min-width:46px;"><span>13</span><span>▾</span></span>' +
              '<button type="button" class="msw-ibtn" title="Increase Font Size">A⁺</button>' +
              '<button type="button" class="msw-ibtn" title="Decrease Font Size">A⁻</button>' +
            "</div>" +
            '<div class="msw-row">' +
              '<button type="button" class="msw-ibtn' + (st.bold ? " is-on" : "") + '" data-w-fmt="bold" title="Bold (Ctrl+B)"><b>B</b></button>' +
              '<button type="button" class="msw-ibtn' + (st.italic ? " is-on" : "") + '" data-w-fmt="italic" title="Italic (Ctrl+I)"><i>I</i></button>' +
              '<button type="button" class="msw-ibtn' + (st.underline ? " is-on" : "") + '" data-w-fmt="underline" title="Underline (Ctrl+U)"><u>U</u></button>' +
              '<button type="button" class="msw-ibtn" title="Strikethrough"><s>ab</s></button>' +
              '<button type="button" class="msw-ibtn" title="Superscript">X²</button>' +
              '<button type="button" class="msw-ibtn" title="Font Color"><span style="border-bottom:2.5px solid #2563eb;line-height:1;">A</span></button>' +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="msw-group">' +
          '<div class="msw-stack2">' +
            '<div class="msw-row">' +
              '<button type="button" class="msw-ibtn" title="Bullets">•≡</button>' +
              '<button type="button" class="msw-ibtn" title="Numbering">1≡</button>' +
              '<button type="button" class="msw-ibtn' + (st.marks ? " is-on" : "") + '" data-w-act="marks" title="Show/Hide ¶">¶</button>' +
            "</div>" +
            '<div class="msw-row">' +
              '<button type="button" class="msw-ibtn' + (st.align === "left" ? " is-on" : "") + '" data-w-align="left" title="Align Left">≡</button>' +
              '<button type="button" class="msw-ibtn' + (st.align === "center" ? " is-on" : "") + '" data-w-align="center" title="Center">≣</button>' +
              '<button type="button" class="msw-ibtn' + (st.align === "justify" ? " is-on" : "") + '" data-w-align="justify" title="Justify">▤</button>' +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="msw-group">' +
          '<div class="msw-styles-box" role="group" aria-label="Styles">' +
            '<button type="button" class="msw-style-card' + (!st.heading ? " is-on" : "") + '" data-w-act="heading">Normal</button>' +
            '<button type="button" class="msw-style-card msw-style-card--h1' + (st.heading ? " is-on" : "") + '" data-w-act="heading">Heading 1</button>' +
            '<button type="button" class="msw-style-card msw-style-card--h2' + (st.heading ? " is-on" : "") + '" data-w-act="heading">Heading 2</button>' +
          "</div>" +
        "</div>"
      );
    }

    function emitWordSummary() {
      var flags = [];
      if (st.nd30) flags.push("Khổ A4 NĐ 30");
      if (st.heading) flags.push("Heading 1/2");
      if (st.toc && st.heading) flags.push("Mục lục tự động");
      if (st.secBreak) flags.push("Section Break");
      if (st.mergePreview) flags.push("Mail Merge Preview (" + (st.mergeIdx + 1) + "/3)");
      if (st.trackAccepted) flags.push("Đã Accept Track Changes");
      if (st.restricted) flags.push("Đã bật Restrict Editing");
      if (st.userEdited) flags.push("Đã chỉnh sửa trực tiếp trên giấy A4");
      tracker.emitState(flags.length ? flags.join(", ") : "Đã mở phiên Word thực hành");
    }

    function getNextGuideStep() {
      for (var i = 0; i < wordDefs.length; i++) {
        if (!tracker.verified[i]) {
          return { idx: i, def: wordDefs[i] };
        }
      }
      return null;
    }

    function render() {
      var nextStep = getNextGuideStep();
      var spotTab = nextStep && nextStep.def ? nextStep.def.tab : "";
      var spotAct = nextStep && nextStep.def ? nextStep.def.act : "";

      root.querySelectorAll("[data-w-tab]").forEach(function (t) {
        var tName = t.getAttribute("data-w-tab");
        t.classList.toggle("is-active", tName === st.activeTab);
        t.classList.toggle("msw-spotlight", !!(spotTab && tName === spotTab && st.activeTab !== spotTab));
      });
      var ribbonEl = root.querySelector("[data-w-ribbon]");
      if (ribbonEl) {
        ribbonEl.innerHTML = renderRibbonHtml();
        if (spotAct && spotAct !== "editable") {
          var targetBtn = spotAct === "heading"
            ? (ribbonEl.querySelector('.msw-style-card--h1[data-w-act="heading"]') || ribbonEl.querySelector('[data-w-act="heading"]'))
            : ribbonEl.querySelector('[data-w-act="' + spotAct + '"]');
          if (targetBtn) targetBtn.classList.add("msw-spotlight");
        }
      }

      var guideEl = root.querySelector("[data-w-guide]");
      if (guideEl) {
        if (!nextStep) {
          guideEl.className = "msw-guide is-done";
          guideEl.innerHTML =
            '<span class="msw-guide__step">✓ Hoàn thành toàn bộ hướng dẫn thao tác (' + wordDefs.length + "/" + wordDefs.length + " bước) — Hãy đính kèm tệp .docx ở bảng bên phải để nộp bài.</span>";
        } else {
          guideEl.className = "msw-guide";
          guideEl.innerHTML =
            '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">' +
              '<span class="msw-guide__step">Hướng dẫn Bước ' + (nextStep.idx + 1) + "/" + wordDefs.length + ":</span>" +
              "<span>" + esc(nextStep.def.label) + "</span>" +
              '<span class="msw-guide__path">' + esc(nextStep.def.path || "") + "</span>" +
            "</div>" +
            '<button type="button" class="msw-guide__btn" data-w-locate>Mở thẻ &amp; chỉ nút</button>';
        }
      }

      var bannerEl = root.querySelector("[data-w-banner]");
      if (bannerEl) {
        bannerEl.className = "msw-toast" + (st.banner.type ? " is-" + st.banner.type : "");
        bannerEl.textContent = st.banner.text;
      }

      var rec = records[st.mergeIdx];
      var markSym = st.marks ? '<span class="sb-mark">¶</span>' : "";
      var spaceJunk = st.nd30 ? "" : '<span class="sb-bad-sp">' + (st.marks ? "·····" : "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;") + "</span>";
      var mergeName = st.mergePreview
        ? '<b class="sb-merge-live">' + esc(rec.name) + "</b>"
        : '<code class="sb-merge-field">«Ho_Ten»</code>';
      var mergeCls = st.mergePreview
        ? '<b class="sb-merge-live">' + esc(rec.cls) + "</b>"
        : '<code class="sb-merge-field">«Lop»</code>';
      var mergeRoom = st.mergePreview
        ? '<b class="sb-merge-live">' + esc(rec.room) + "</b>"
        : '<code class="sb-merge-field">«Phong»</code>';

      var tocHtml = (isReportTocMode && st.toc)
        ? (st.heading
            ? '<div class="sb-toc-box"><b>MỤC LỤC TỰ ĐỘNG (Table of Contents — 3 cấp)</b>' +
                '<div class="sb-toc-row"><span>CHƯƠNG 1. ' + esc(pTitle) + '</span><span>' + (st.secBreak ? "1" : "1") + '</span></div>' +
                '<div class="sb-toc-row"><span style="padding-left:14px;">1.1. Bối cảnh &amp; dữ liệu khảo sát</span><span>' + (st.secBreak ? "2" : "1") + '</span></div>' +
                '<div class="sb-toc-row"><span style="padding-left:14px;">1.2. Kết quả &amp; kết luận</span><span>' + (st.secBreak ? "3" : "1") + '</span></div>' +
              '</div>'
            : '<div class="sb-toc-box is-warn">⚠ Chưa áp dụng Style <b>Heading 1/2</b> nên Mục lục đang trống! Hãy bấm nút "Heading 1/2" trước rồi tạo lại Mục lục.</div>')
        : "";

      var lockHtml = st.restricted
        ? '<div class="sb-ws-lock-bar"><span>🔒 Đang bật Restrict Editing (Chỉ đọc — không thể sửa nội dung)</span><span>Read-Only</span></div>'
        : "";

      var redlineHtml = st.trackAccepted
        ? '<div class="sb-toc-box" style="background:#ecfdf5;border-color:#6ee7b7;color:#065f46;">✓ Track Changes: Đã chấp nhận bản sửa đổi "Chuẩn thể thức NĐ 30/2020/NĐ-CP — Học kỳ 2026".</div>'
        : '<div class="sb-ws-redline"><b>Track Changes (Chờ duyệt):</b> Áp dụng thể thức <del>TCVN cũ 2011</del><ins>Nghị định 30/2020/NĐ-CP — Học kỳ 2026</ins> cho toàn bộ văn bản.</div>';

      var secHtml = (isReportTocMode && st.secBreak)
        ? '<div class="sb-sec-break">════ Section Break (Next Page) • Trang bìa (không số) → Mục lục (i, ii) → Nội dung (1, 2, 3) ════</div>'
        : "";

      var mergeNav = (isMailMergeMode && st.mergePreview)
        ? '<div class="sb-mini-pager"><span>Đang Preview bản ghi <b>' + (st.mergeIdx + 1) + "/" + records.length + '</b> (' + esc(rec.name) + ' • ' + esc(rec.cls) + ')</span><button type="button" class="sb-btn" data-w-next-rec>Người tiếp theo →</button></div>'
        : "";

      var leadParaHtml = isMailMergeMode
        ? '<p class="sb-para">' + spaceJunk + "Kính gửi: " + mergeName + " — Lớp: " + mergeCls + " — Phòng: " + mergeRoom + "." + markSym + "</p>"
        : isReportTocMode
          ? '<p class="sb-para">' + spaceJunk + (st.secBreak ? "Section 2: Mục lục (số La Mã i, ii) • Section 3: Nội dung chính (số Ả Rập 1, 2, 3 — Link to Previous: OFF)." : "Chưa tách Section Break: toàn bộ Trang bìa, Mục lục và Nội dung đang đánh số liên tiếp.") + markSym + "</p>"
          : isContractMode
            ? '<p class="sb-para">' + spaceJunk + "Số hợp đồng: 04/2026/HĐ-CSE122 — Bên A: Phòng Thí nghiệm Số • Bên B: Nhóm Thực hành." + markSym + "</p>"
            : '<p class="sb-para">' + spaceJunk + (isTableMode ? "Bảng Lịch trình 12 ca khảo sát (Khổ A4 ngang — Lặp dòng tiêu đề qua trang)." : "Cơ quan ban hành: Trường ĐH Thủy lợi • Học phần CSE122 (Chuẩn Nghị định 30/2020/NĐ-CP).") + markSym + "</p>";

      var editStyle =
        "text-align:" + (st.nd30 ? "justify" : st.align) + ";" +
        (st.bold ? "font-weight:700;" : "") +
        (st.italic ? "font-style:italic;" : "") +
        (st.underline ? "text-decoration:underline;" : "");

      var appEl = root.querySelector(".msw-app");
      if (appEl) appEl.classList.toggle("is-maximized", !!st.maximized);
      var maxBtn = root.querySelector("[data-w-max]");
      if (maxBtn) maxBtn.textContent = st.maximized ? "✕ Thu nhỏ" : "⛶ Phóng to";

      var scale = st.zoom / 100;
      var baseW = st.maximized ? 840 : 680;
      var baseH = st.maximized ? 860 : 580;
      var rulerTrack = root.querySelector(".msw-ruler__track");
      if (rulerTrack) rulerTrack.style.maxWidth = Math.round(baseW * scale) + "px";

      var paper = root.querySelector("[data-w-paper]");
      paper.className = "msw-page" + (st.nd30 ? " is-nd30" : "");
      paper.style.maxWidth = Math.round(baseW * scale) + "px";
      paper.style.minHeight = Math.round(baseH * scale) + "px";
      paper.style.fontSize = Math.round(14.5 * scale * 10) / 10 + "px";
      paper.style.zoom = String(scale);
      paper.innerHTML =
        lockHtml +
        tocHtml +
        '<div class="' + (st.heading ? "sb-h1-styled" : "sb-h1-raw") + '">1. ' + esc(pTitle) + markSym + "</div>" +
        '<div class="' + (st.heading ? "sb-ws-h2-styled" : "sb-ws-h2-raw") + '">1.1. ' + (isMailMergeMode ? "Thông tin người nhận &amp; Nội dung thư mời" : isReportTocMode ? "Bối cảnh &amp; Cấu trúc báo cáo" : isContractMode ? "Điều khoản rà soát &amp; Phê duyệt" : "Nội dung chính") + markSym + "</div>" +
        leadParaHtml +
        '<div class="msw-editable" data-w-editable spellcheck="false" contenteditable="' + (st.restricted ? "false" : "true") + '" style="' + editStyle + '" aria-label="Khung soạn thảo văn bản A4">' + esc(st.docBodyText) + "</div>" +
        redlineHtml +
        secHtml +
        mergeNav;

      var wordsCount = (st.docBodyText || "").trim().split(/\s+/).filter(Boolean).length;
      var statusEl = root.querySelector("[data-w-status]");
      if (statusEl) {
        statusEl.innerHTML =
          '<span>' + (isReportTocMode && st.secBreak ? "Page 1 of 3 • Section 3" : "Page 1 of 1") + " &nbsp;|&nbsp; " + wordsCount + " words &nbsp;|&nbsp; Vietnamese (Vietnam)</span>" +
          '<span class="msw-zoom-ctrl">' +
            '<span>' + (st.nd30 ? "A4 (21×29.7cm) • NĐ 30" : "Khổ mặc định") + " &nbsp;|&nbsp;</span>" +
            '<button type="button" class="msw-zoom-btn" data-w-zoom="-10" title="Thu nhỏ trang giấy">−</button>' +
            '<span class="mono" style="min-width:38px;text-align:center;">' + st.zoom + "%</span>" +
            '<button type="button" class="msw-zoom-btn" data-w-zoom="10" title="Phóng to trang giấy">+</button>' +
          "</span>";
      }
    }

    root.addEventListener("input", function (e) {
      if (e.target.matches("[data-w-editable]")) {
        var txt = e.target.innerText || "";
        st.docBodyText = txt;
        if (!st.userEdited && txt.trim().length >= 12) {
          st.userEdited = true;
          tracker.verifyByKey("userEdit", "Đã soạn/chỉnh sửa trực tiếp văn bản trên khung giấy A4");
          st.banner = { type: "ok", text: "✓ Đã ghi nhận thao tác soạn thảo trực tiếp trên trang giấy A4." };
          var bEl = root.querySelector("[data-w-banner]");
          if (bEl) { bEl.className = "msw-toast is-ok"; bEl.textContent = st.banner.text; }
          emitWordSummary();
        }
      }
    });

    root.addEventListener("click", function (e) {
      if (e.target.closest("[data-w-max]")) {
        st.maximized = !st.maximized;
        if (st.maximized && st.zoom <= 100) st.zoom = 115;
        else if (!st.maximized && st.zoom === 115) st.zoom = 100;
        render();
        return;
      }
      var zoomBtn = e.target.closest("[data-w-zoom]");
      if (zoomBtn) {
        var delta = Number(zoomBtn.getAttribute("data-w-zoom")) || 0;
        st.zoom = Math.max(80, Math.min(150, st.zoom + delta));
        render();
        return;
      }
      if (e.target.closest("[data-w-locate]")) {
        var ns = getNextGuideStep();
        if (ns && ns.def) {
          if (ns.def.tab) st.activeTab = ns.def.tab;
          st.banner = { type: "", text: "👉 " + ns.def.hint };
          render();
          if (ns.def.act === "editable") {
            var ed = root.querySelector("[data-w-editable]");
            if (ed) {
              ed.classList.add("msw-spotlight");
              ed.focus();
            }
          }
        }
        return;
      }
      var tabBtn = e.target.closest("[data-w-tab]");
      if (tabBtn) {
        st.activeTab = tabBtn.getAttribute("data-w-tab") || "home";
        render();
        return;
      }
      var fmtBtn = e.target.closest("[data-w-fmt]");
      if (fmtBtn) {
        var fk = fmtBtn.getAttribute("data-w-fmt");
        if (fk === "bold") st.bold = !st.bold;
        if (fk === "italic") st.italic = !st.italic;
        if (fk === "underline") st.underline = !st.underline;
        render();
        return;
      }
      var alignBtn = e.target.closest("[data-w-align]");
      if (alignBtn) {
        st.align = alignBtn.getAttribute("data-w-align") || "left";
        render();
        return;
      }
      if (e.target.closest("[data-w-reset]")) {
        st.activeTab = "home";
        st.marks = true; st.nd30 = false; st.heading = false; st.toc = false;
        st.secBreak = false; st.mergePreview = false; st.mergeIdx = 0; st.mergeVisited = 0;
        st.trackAccepted = false; st.restricted = false; st.userEdited = false;
        st.bold = false; st.italic = false; st.underline = false; st.align = "left";
        st.docBodyText = defaultDocBody;
        tracker.resetAll();
        st.banner = { type: "", text: "Đã làm mới toàn bộ phiên Word và đặt lại tiến độ về Bước 1." };
        render();
        emitWordSummary();
        return;
      }
      if (e.target.closest("[data-w-next-rec]")) {
        st.mergeIdx = (st.mergeIdx + 1) % records.length;
        st.mergeVisited++;
        if (st.mergeVisited >= 1) {
          tracker.verifyByKey("mergePreview", "Đã xem trước nhiều bản ghi Mail Merge (" + records[st.mergeIdx].name + ")");
          tracker.verifyByKey("secOrMerge", "Đã kiểm thử Mail Merge Preview với nhiều người nhận");
          st.banner = { type: "ok", text: "✓ Đã duyệt bản ghi Mail Merge " + (st.mergeIdx + 1) + "/" + records.length + " (" + records[st.mergeIdx].name + ")." };
        }
        render();
        emitWordSummary();
        return;
      }
      var act = e.target.closest("[data-w-act]");
      if (!act) return;
      var k = act.getAttribute("data-w-act");
      if (k === "marks") {
        st.marks = !st.marks;
        st.banner = { type: "", text: st.marks ? "Đã bật ¶ Show/Hide: quan sát ký tự xuống dòng ¶ và khoảng trắng thừa." : "Đã tắt ký tự ẩn ¶ Show/Hide để xem bản in sạch." };
      } else if (k === "nd30") {
        st.nd30 = !st.nd30;
        if (st.nd30) {
          tracker.verifyByKey("nd30", "Đã áp chuẩn khổ A4 & lề Nghị định 30/2020/NĐ-CP");
          st.banner = { type: "ok", text: "✓ Đã thiết lập khổ giấy A4 (21×29.7cm), lề 2–3–2–2cm, giãn dòng chuẩn NĐ 30 và dọn dấu cách thừa." };
        }
      } else if (k === "heading") {
        st.heading = !st.heading;
        if (st.heading) {
          tracker.verifyByKey("heading", "Đã áp Style Heading 1 và Heading 2 đồng bộ");
          st.banner = { type: "ok", text: "✓ Đã áp dụng Style Heading 1 cho tiêu đề chính và Heading 2 cho mục con." };
          if (st.toc) {
            tracker.verifyByKey("toc", "Đã sinh Mục lục tự động từ Heading 1/2");
          }
        }
      } else if (k === "toc") {
        st.toc = !st.toc;
        if (st.toc && st.heading) {
          tracker.verifyByKey("toc", "Đã tạo Mục lục tự động (TOC) chuẩn từ Heading 1/2");
          st.banner = { type: "ok", text: "✓ Đã chèn Mục lục tự động từ hệ thống Heading 1/2." };
        } else if (st.toc && !st.heading) {
          st.banner = { type: "warn", text: "⚠ Mục lục đang trống vì văn bản chưa áp Heading 1/2! Hãy bấm 'Heading 1/2' trước." };
        }
      } else if (k === "secBreak") {
        st.secBreak = !st.secBreak;
        if (st.secBreak) {
          tracker.verifyByKey("secBreak", "Đã chèn Section Break (Next Page) và tắt Link to Previous");
          tracker.verifyByKey("secOrMerge", "Đã tách Section Break đánh số trang độc lập");
          st.banner = { type: "ok", text: "✓ Đã chèn Section Break (Next Page) và tách đánh số trang độc lập." };
        }
      } else if (k === "mergePreview") {
        st.mergePreview = !st.mergePreview;
        if (st.mergePreview) {
          tracker.verifyByKey("secOrMerge", "Đã bật Mail Merge Preview hiển thị dữ liệu sinh viên");
          if (pid === "TH-W02") {
            st.banner = { type: "", text: "Đang bật Preview bản ghi 1/3 — hãy bấm 'Người tiếp theo →' trên trang thư để kiểm tra ít nhất 2 người nhận!" };
          } else {
            tracker.verifyByKey("mergePreview", "Đã bật Mail Merge Preview");
            st.banner = { type: "ok", text: "✓ Đã bật Mail Merge Preview hiển thị trực tiếp trường «Ho_Ten», «Lop», «Phong»." };
          }
        }
      } else if (k === "trackAccept") {
        st.trackAccepted = true;
        tracker.verifyByKey("trackDone", "Đã chấp nhận chỉnh sửa Track Changes");
        tracker.verifyByKey("finalize", "Đã chấp nhận chỉnh sửa Track Changes");
        tracker.verifyByKey("userEdit", "Đã rà soát và chấp nhận Track Changes");
        st.banner = { type: "ok", text: "✓ Đã chấp nhận (Accept) đề xuất sửa đổi trong Track Changes." };
      } else if (k === "restrict") {
        st.restricted = !st.restricted;
        if (st.restricted) {
          tracker.verifyByKey("restrictDone", "Đã bật Restrict Editing bảo vệ tài liệu chỉ đọc");
          tracker.verifyByKey("finalize", "Đã bật Restrict Editing bảo vệ tài liệu chỉ đọc");
          st.banner = { type: "ok", text: "🔒 Đã kích hoạt Restrict Editing — khung giấy A4 chuyển sang chế độ Read-Only." };
        } else {
          st.banner = { type: "", text: "🔓 Đã mở khóa Restrict Editing — bạn có thể soạn thảo trực tiếp trên giấy A4." };
        }
      }
      render();
      emitWordSummary();
    });

    render();
  }

  /* ------------------------------------------------------------
     WORKSPACE 2: MICROSOFT EXCEL PRACTICE (TH-E*)
     ------------------------------------------------------------ */
  function mountExcelPracticeWorkspace(root, practice, opts) {
    var pid = String((practice && practice.id) || "TH-E01").toUpperCase();
    var stepsLen = (practice && Array.isArray(practice.steps) && practice.steps.length) ? practice.steps.length : 5;

    function buildExcelDefs() {
      if (pid === "TH-E02") {
        return [
          { key: "clean", tab: "home", spotSel: "[data-x-clean]", path: "Home → Filter / Format Conversion", label: "Làm sạch TRIM/UNIQUE", hint: "Ở thẻ Home, bấm 'Filter' (hoặc 'Format Conversion') để xóa khoảng trắng thừa và dòng trùng lặp." },
          { key: "lockFill", tab: "home", spotSel: "[data-x-fill]", path: "Ô D2 → thanh fx → Home → Fill ▾", label: "Công thức khóa $ + Fill", hint: "Chọn ô D2, nhập công thức có khóa tuyệt đối $ (vd: =B2*$F$3+C2*$F$2) rồi bấm 'Fill' (hoặc 'Kéo Fill Handle ↓')." },
          { key: "cond", tab: "home", spotSel: "[data-x-fill]", path: "Ô E2 → thanh fx (=IF/VLOOKUP/XLOOKUP) → Fill ▾", label: "Hàm IF / VLOOKUP / XLOOKUP", hint: "Chọn ô E2, chạy =IF(D2>=5,\"Đạt\",\"Học lại\") hoặc VLOOKUP/XLOOKUP rồi bấm 'Fill' để kéo xuống." },
          { key: "agg", tab: "home", spotSel: "[data-x-autosum]", path: "Ô D8 → Home → AutoSum (Σ)", label: "Tổng hợp SUM / AVERAGE", hint: "Chọn ô D8 và bấm 'AutoSum' (Σ) hoặc nhập =SUM(D2:D6) / =AVERAGE(D2:D6)." },
          { key: "chart", tab: "insert", spotSel: "[data-x-chart]", path: "Insert → Chart", label: "Tạo biểu đồ cột", hint: "Mở thẻ Insert và bấm 'Chart' để dựng biểu đồ cột trực tiếp." }
        ];
      }
      if (pid === "TH-E03") {
        return [
          { key: "agg", tab: "home", spotSel: "[data-x-autosum]", path: "Ô D8 → Home → AutoSum (Σ)", label: "Tính SUM / AVERAGE", hint: "Chọn ô D8 và bấm 'AutoSum' (Σ) hoặc nhập =SUM(C2:C6) / =AVERAGE(C2:C6)." },
          { key: "lockFill", tab: "home", spotSel: "[data-x-fill]", path: "Ô D2 → thanh fx → Home → Fill ▾", label: "Khóa $ + Kéo Fill Handle", hint: "Chọn ô D2, gõ =B2*$F$3+C2*$F$2 và bấm 'Fill' (hoặc 'Kéo Fill Handle ↓')." },
          { key: "chart", tab: "insert", spotSel: "[data-x-chart]", path: "Insert → Chart", label: "Vẽ biểu đồ cột", hint: "Mở thẻ Insert và bấm 'Chart' để trực quan hóa số liệu." },
          { key: "cond", tab: "home", spotSel: "[data-x-fill]", path: "Ô E2 → thanh fx (=IF/XLOOKUP) → Fill ▾", label: "Phân loại IF / XLOOKUP", hint: "Chọn ô E2, gõ =IF(D2>=8,\"Giỏi\",\"Đạt\") hoặc =XLOOKUP(...) rồi bấm 'Fill' để kéo xuống." },
          { key: "clean", tab: "home", spotSel: "[data-x-clean]", path: "Home → Filter / Format Conversion", label: "Chuẩn hóa TRIM/UNIQUE", hint: "Ở thẻ Home, bấm 'Filter' (hoặc 'Format Conversion') để loại bỏ dòng trùng & khoảng trắng thừa." }
        ];
      }
      return [
        { key: "clean", tab: "home", spotSel: "[data-x-clean]", path: "Home → Filter / Format Conversion", label: "Làm sạch TRIM/UNIQUE", hint: "Ở thẻ Home, bấm 'Filter' (hoặc 'Format Conversion') để chuẩn hóa cột tên và loại bỏ dòng trùng." },
        { key: "lockFill", tab: "home", spotSel: "[data-x-fill]", path: "Ô D2 → thanh fx → Home → Fill ▾", label: "Khóa $ & Kéo Fill Handle", hint: "Tại ô D2 nhập công thức khóa tuyệt đối (=B2*$F$3+C2*$F$2) rồi bấm 'Fill' (hoặc 'Kéo Fill Handle ↓')." },
        { key: "cond", tab: "home", spotSel: "[data-x-fill]", path: "Ô E2 → thanh fx (=IF/VLOOKUP/XLOOKUP) → Fill ▾", label: "Hàm IF / VLOOKUP / XLOOKUP", hint: "Tại ô E2 nhập =IF(D2>=5,\"Đạt\",\"Học lại\") hoặc =VLOOKUP(D2,$G$2:$H$5,2,TRUE) rồi bấm 'Fill' để kéo xuống." },
        { key: "agg", tab: "home", spotSel: "[data-x-autosum]", path: "Ô D8 → Home → AutoSum (Σ)", label: "Thống kê SUM / AVERAGE", hint: "Tại ô D8 bấm 'AutoSum' (Σ) hoặc nhập =SUM(D2:D6) / =AVERAGE(D2:D6)." },
        { key: "chart", tab: "insert", spotSel: "[data-x-chart]", path: "Insert → Chart", label: "Tạo biểu đồ cột", hint: "Mở thẻ Insert và bấm 'Chart' để dựng biểu đồ từ cột kết quả." }
      ].slice(0, stepsLen);
    }

    var excelDefs = buildExcelDefs();
    var tracker = createMilestoneTracker(practice, opts, excelDefs);
    var INITIAL_ROWS = [
      { name: "  Nguyễn Minh An  ", b: 8.5, c: 9.0, dirty: true },
      { name: "  Trần Bảo Ngọc", b: 9.0, c: 9.4, dirty: true },
      { name: "  Trần Bảo Ngọc", b: 9.0, c: 9.4, dup: true, dirty: true },
      { name: "Lê Hoàng Nam  ", b: 6.0, c: 6.8, dirty: true },
      { name: "Phạm Thu Hà", b: 7.5, c: 8.2, dirty: false },
      { name: "Đỗ Quốc Việt", b: 4.5, c: 4.8, dirty: false }
    ];
    var WEIGHT_CK = 0.7; // $F$2
    var WEIGHT_QT = 0.3; // $F$3
    var LOOKUP_TBL = [
      { min: 0, label: "Yếu" },
      { min: 5, label: "Trung bình" },
      { min: 7, label: "Khá" },
      { min: 8.5, label: "Giỏi" }
    ];

    var st = {
      activeTab: "home",
      rows: INITIAL_ROWS.map(function (r) { return { name: r.name, b: r.b, c: r.c, dup: !!r.dup, dirty: !!r.dirty }; }),
      cleaned: false,
      activeTarget: "D2", // D2 | E2 | D8
      formulaD: "=B2*$F$3+C2*$F$2",
      formulaE: '=IF(D2>=5,"Đạt","Học lại")',
      formulaAgg: "=AVERAGE(D2:D6)",
      appliedD: false,
      filledD: false,
      appliedE: false,
      filledE: false,
      appliedAgg: false,
      showChart: false,
      bold: false,
      italic: false,
      underline: false,
      fontSize: 11,
      align: "left",
      wrapText: false,
      numFmt: "General",
      condFmt: false,
      freezePanes: true,
      gridlines: true,
      headings: true,
      pageBreakPreview: false,
      landscape: false,
      enhanceTable: false,
      maximized: false,
      zoom: 100,
      banner: { type: "", text: "Sử dụng thanh Ribbon Excel (Home · Insert · Page Layout) và thanh công thức fx bên dưới để hoàn thành các mốc." }
    };

    var bookFileName = pid + "_BaiLam.xlsx";

    function getActiveFormula() {
      if (st.activeTarget === "E2") return st.formulaE;
      if (st.activeTarget === "D8") return st.formulaAgg;
      return st.formulaD;
    }
    function setActiveFormula(val) {
      if (st.activeTarget === "E2") st.formulaE = val;
      else if (st.activeTarget === "D8") st.formulaAgg = val;
      else st.formulaD = val;
    }

    function evalNumericD(rawF, rowIdx) {
      var f = String(rawF || "").trim();
      if (!f) return { val: "", num: NaN, err: false };
      if (f.charAt(0) !== "=") return { val: f, num: Number(f), err: false };
      var up = f.toUpperCase().replace(/\s+/g, "");
      var r = st.rows[rowIdx];
      if (!r) return { val: "", num: NaN, err: false };

      if (/^=(B2\*\$F\$3\+C2\*\$F\$2|C2\*\$F\$2\+B2\*\$F\$3|\$F\$3\*B2\+\$F\$2\*C2|\$F\$2\*C2\+\$F\$3\*B2)$/.test(up)) {
        var v = r.b * WEIGHT_QT + r.c * WEIGHT_CK;
        return { val: v.toFixed(1), num: Number(v.toFixed(1)), err: false, locked: true };
      }
      if (/^=(B2\*F3\+C2\*F2|C2\*F2\+B2\*F3)$/.test(up)) {
        if (rowIdx === 0) {
          var v0 = r.b * WEIGHT_QT + r.c * WEIGHT_CK;
          return { val: v0.toFixed(1), num: Number(v0.toFixed(1)), err: false, locked: false };
        }
        return { val: "0 (Trượt ô F" + (rowIdx + 2) + "!)", num: 0, err: true, missingLock: true };
      }
      if (/^=([BC])2\*\$F\$([23])$/.test(up) || /^=\$F\$([23])\*([BC])2$/.test(up)) {
        var col = up.indexOf("B2") !== -1 ? "b" : "c";
        var w = up.indexOf("$F$3") !== -1 ? WEIGHT_QT : WEIGHT_CK;
        var res = r[col] * w;
        return { val: res.toFixed(1), num: Number(res.toFixed(1)), err: false, locked: true };
      }
      if (/^=([BC])2\*F([23])$/.test(up)) {
        if (rowIdx === 0) {
          var col0 = up.indexOf("B2") !== -1 ? "b" : "c";
          var w0 = up.indexOf("F3") !== -1 ? WEIGHT_QT : WEIGHT_CK;
          var res0 = r[col0] * w0;
          return { val: res0.toFixed(1), num: Number(res0.toFixed(1)), err: false, locked: false };
        }
        return { val: "0 (Quên khóa $!)", num: 0, err: true, missingLock: true };
      }
      if (/^=SUM\(B2:C2\)$/.test(up)) {
        var s = r.b + r.c;
        return { val: s.toFixed(1), num: Number(s.toFixed(1)), err: false, isAgg: true };
      }
      if (/^=AVERAGE\(B2:C2\)$/.test(up)) {
        var av = (r.b + r.c) / 2;
        return { val: av.toFixed(1), num: Number(av.toFixed(1)), err: false, isAgg: true };
      }
      return { val: "#NAME?", num: NaN, err: true };
    }

    function lookupRank(score) {
      var out = LOOKUP_TBL[0].label;
      for (var i = 0; i < LOOKUP_TBL.length; i++) {
        if (score >= LOOKUP_TBL[i].min) out = LOOKUP_TBL[i].label;
      }
      return out;
    }

    function evalCondE(rawF, rowIdx, dNum) {
      var f = String(rawF || "").trim();
      if (!f) return { val: "", err: false };
      if (f.charAt(0) !== "=") return { val: f, err: false };
      var up = f.toUpperCase().replace(/\s+/g, "");
      var r = st.rows[rowIdx];
      var score = !isNaN(dNum) ? dNum : r.c;

      var mIf = f.trim().match(/^=\s*IF\s*\(\s*([BCD])2\s*(>=|<=|>|<|=)\s*(\d+(?:\.\d+)?)\s*,\s*"([^"]+)"\s*,\s*"([^"]+)"\s*\)$/i);
      if (mIf) {
        var cName = mIf[1].toUpperCase();
        var lhs = cName === "B" ? r.b : cName === "C" ? r.c : score;
        var op = mIf[2];
        var rhs = parseFloat(mIf[3]);
        var cond = op === ">=" ? lhs >= rhs : op === "<=" ? lhs <= rhs : op === ">" ? lhs > rhs : op === "<" ? lhs < rhs : lhs === rhs;
        return { val: cond ? mIf[4] : mIf[5], err: false, isCond: true };
      }
      if (/^=VLOOKUP\([BCD]2,/.test(up)) {
        var hasLock = /\$G\$2:\$H\$5/.test(up);
        if (!hasLock && rowIdx > 0) {
          return { val: "#N/A (Quên khóa $G$2:$H$5!)", err: true, missingLock: true };
        }
        return { val: lookupRank(score), err: false, isCond: true, locked: hasLock };
      }
      if (/^=XLOOKUP\([BCD]2,/.test(up)) {
        var hasXLock = /\$G\$2:\$G\$5/.test(up) && /\$H\$2:\$H\$5/.test(up);
        if (!hasXLock && rowIdx > 0) {
          return { val: "#N/A (Khóa $ vùng tra cứu!)", err: true, missingLock: true };
        }
        return { val: lookupRank(score), err: false, isCond: true, locked: hasXLock };
      }
      return { val: "#NAME?", err: true };
    }

    function evalAgg(rawF, dNums) {
      var f = String(rawF || "").trim();
      if (!f) return { val: "", err: false };
      if (f.charAt(0) !== "=") return { val: f, err: false };
      var up = f.toUpperCase().replace(/\s+/g, "");
      var m = up.match(/^=(SUM|AVERAGE|MAX|MIN)\(([BCD])2:\2([3-9])\)$/);
      if (m) {
        var fn = m[1];
        var col = m[2];
        var vals = st.rows.map(function (r, idx) {
          if (col === "B") return r.b;
          if (col === "C") return r.c;
          return !isNaN(dNums[idx]) ? dNums[idx] : (r.b * WEIGHT_QT + r.c * WEIGHT_CK);
        });
        if (!vals.length) return { val: "0", err: false };
        var res = 0;
        if (fn === "SUM") res = vals.reduce(function (a, b) { return a + b; }, 0);
        else if (fn === "AVERAGE") res = vals.reduce(function (a, b) { return a + b; }, 0) / vals.length;
        else if (fn === "MAX") res = Math.max.apply(null, vals);
        else if (fn === "MIN") res = Math.min.apply(null, vals);
        return { val: fn + " = " + res.toFixed(2), err: false, isAgg: true };
      }
      return { val: "#NAME? (Vd: =SUM(D2:D6) hoặc =AVERAGE(D2:D6))", err: true };
    }

    root.innerHTML =
      '<div class="mse-app" data-x-app>' +
        '<div class="mse-topbar">' +
          '<div class="mse-topbar__left">' +
            '<span class="mse-file-btn">≡ File</span>' +
            '<span class="mse-autosave">AutoSave <span class="mse-switch" aria-hidden="true"></span></span>' +
          "</div>" +
          '<div class="mse-tabs" role="tablist" aria-label="Thẻ Ribbon Excel">' +
            '<button type="button" class="mse-tab is-active" data-x-tab="home">Home</button>' +
            '<button type="button" class="mse-tab" data-x-tab="insert">Insert</button>' +
            '<button type="button" class="mse-tab" data-x-tab="layout">Page Layout</button>' +
          "</div>" +
          '<div class="mse-topbar__right">' +
            '<span class="mse-docname" title="' + esc(bookFileName) + '">' + esc(bookFileName) + "</span>" +
            '<button type="button" class="mse-reset-btn" data-x-max title="Phóng to / Thu nhỏ khung Excel">⛶ Phóng to</button>' +
            '<button type="button" class="mse-reset-btn" data-x-reset title="Làm mới toàn bộ phiên Excel">↻ Làm mới</button>' +
          "</div>" +
        "</div>" +
        '<div class="mse-ribbon-shell"><div class="mse-ribbon" role="toolbar" aria-label="Thanh Ribbon Excel" data-x-ribbon></div></div>' +
        '<div class="mse-fxbar">' +
          '<button type="button" class="mse-namebox" data-x-cycle-target title="Bấm để chuyển nhanh ô mục tiêu (D2 / E2 / D8)"><span data-x-celltag>D2</span><span class="mse-caret">▾</span></button>' +
          '<div class="mse-fxwrap">' +
            '<button type="button" class="mse-fx-act" data-x-cancel title="Hủy nhập">✕</button>' +
            '<button type="button" class="mse-fx-act mse-fx-act--ok" data-x-apply title="Áp dụng công thức (Enter)">✓</button>' +
            '<span class="mse-fx-ico">fx</span>' +
            '<input type="text" class="mse-fx-input" data-x-input value="=B2*$F$3+C2*$F$2" aria-label="Thanh công thức Excel fx">' +
            '<button type="button" class="mse-fx-go mse-fx-go--ghost" data-x-apply>Áp dụng fx</button>' +
            '<button type="button" class="mse-fx-go" data-x-fill>Fill Handle ↓</button>' +
          "</div>" +
        "</div>" +
        '<div class="mse-presets">' +
          '<span class="mse-presets__lbl">Ô:</span>' +
          '<button type="button" class="mse-pill is-on" data-x-target="D2">D2</button>' +
          '<button type="button" class="mse-pill" data-x-target="E2">E2</button>' +
          '<button type="button" class="mse-pill" data-x-target="D8">D8</button>' +
          '<span class="mse-presets__lbl" style="margin-left:6px;">Mẫu fx:</span>' +
          '<button type="button" class="mse-pill" data-x-preset-t="D2" data-x-preset="=B2*F3+C2*F2">Quên $: =B2*F3+C2*F2</button>' +
          '<button type="button" class="mse-pill" data-x-preset-t="D2" data-x-preset="=B2*$F$3+C2*$F$2">Khóa $: =B2*$F$3+C2*$F$2</button>' +
          '<button type="button" class="mse-pill" data-x-preset-t="E2" data-x-preset=\'=IF(D2>=5,"Đạt","Học lại")\'>=IF(...)</button>' +
          '<button type="button" class="mse-pill" data-x-preset-t="E2" data-x-preset="=VLOOKUP(D2,$G$2:$H$5,2,TRUE)">=VLOOKUP(...)</button>' +
          '<button type="button" class="mse-pill" data-x-preset-t="E2" data-x-preset="==XLOOKUP">=XLOOKUP(...)</button>' +
          '<button type="button" class="mse-pill" data-x-preset-t="D8" data-x-preset="=AVERAGE(D2:D6)">=AVERAGE(...)</button>' +
          '<button type="button" class="mse-pill" data-x-preset-t="D8" data-x-preset="=SUM(D2:D6)">=SUM(...)</button>' +
        "</div>" +
        '<div class="mse-guide" data-x-guide></div>' +
        '<div class="mse-toast" data-x-banner></div>' +
        '<div class="mse-sheet-wrap" data-x-grid></div>' +
        '<div data-x-chart-slot></div>' +
        '<div class="mse-sheetbar" data-x-status></div>' +
      "</div>" +
      '<div data-x-footer style="margin-top:10px;"></div>';

    var xlBtn = root.querySelector('[data-x-preset="==XLOOKUP"]');
    if (xlBtn) xlBtn.setAttribute("data-x-preset", '=XLOOKUP(D2,$G$2:$G$5,$H$2:$H$5,"Chưa xếp",-1)');

    function emitExcelSummary() {
      var parts = [];
      if (st.cleaned) parts.push("Đã làm sạch TRIM/UNIQUE (" + st.rows.length + " dòng duy nhất)");
      if (st.filledD) parts.push("Cột D: " + st.formulaD + " (Fill Handle)");
      if (st.filledE || st.appliedE) parts.push("Cột E: " + st.formulaE);
      if (st.appliedAgg) parts.push("Tổng hợp D8: " + st.formulaAgg);
      if (st.showChart) parts.push("Đã tạo biểu đồ cột");
      tracker.emitState(parts.length ? parts.join(" • ") : "Đang mở bảng tính Excel");
    }

    function getNextGuideStep() {
      for (var i = 0; i < excelDefs.length; i++) {
        if (!tracker.verified[i]) {
          return { idx: i, def: excelDefs[i] };
        }
      }
      return null;
    }

    function fmtNumDisplay(n) {
      if (st.numFmt === "Percent") return (n * 10).toFixed(0) + "%";
      if (st.numFmt === "Comma") return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      return n.toFixed(1);
    }

    function render() {
      var nextStep = getNextGuideStep();
      var spotTab = nextStep && nextStep.def ? nextStep.def.tab : "";
      var spotSel = nextStep && nextStep.def ? nextStep.def.spotSel : "";

      var appEl = root.querySelector("[data-x-app]");
      if (appEl) appEl.classList.toggle("is-maximized", !!st.maximized);
      var maxBtn = root.querySelector("[data-x-max]");
      if (maxBtn) maxBtn.textContent = st.maximized ? "✕ Thu nhỏ" : "⛶ Phóng to";

      root.querySelectorAll("[data-x-tab]").forEach(function (t) {
        var tName = t.getAttribute("data-x-tab");
        t.classList.toggle("is-active", tName === st.activeTab);
        t.classList.toggle("mse-spotlight", !!(spotTab && tName === spotTab && st.activeTab !== spotTab));
      });

      var ribbonEl = root.querySelector("[data-x-ribbon]");
      if (ribbonEl) {
        ribbonEl.innerHTML = renderExcelRibbonHtml(st.activeTab, st);
        if (spotSel && st.activeTab === spotTab) {
          var spotBtn = ribbonEl.querySelector(spotSel);
          if (spotBtn) spotBtn.classList.add("mse-spotlight");
        }
      }

      root.querySelectorAll("[data-x-target]").forEach(function (b) {
        b.classList.toggle("is-on", b.getAttribute("data-x-target") === st.activeTarget);
      });

      var cellTag = root.querySelector("[data-x-celltag]");
      if (cellTag) cellTag.textContent = st.activeTarget;
      var inp = root.querySelector("[data-x-input]");
      if (inp && document.activeElement !== inp) inp.value = getActiveFormula();

      var guideEl = root.querySelector("[data-x-guide]");
      if (guideEl) {
        if (!nextStep) {
          guideEl.className = "mse-guide is-done";
          guideEl.innerHTML =
            '<span class="mse-guide__step">✓ Hoàn thành toàn bộ hướng dẫn thực hành Excel (' + excelDefs.length + "/" + excelDefs.length + " mốc) — Sẵn sàng nộp bài.</span>";
        } else {
          guideEl.className = "mse-guide";
          guideEl.innerHTML =
            '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">' +
              '<span class="mse-guide__step">Hướng dẫn Bước ' + (nextStep.idx + 1) + "/" + excelDefs.length + ":</span>" +
              "<span>" + esc(nextStep.def.label) + "</span>" +
              '<span class="mse-guide__path">' + esc(nextStep.def.path || "") + "</span>" +
            "</div>" +
            '<button type="button" class="mse-guide__btn" data-x-locate>Mở thẻ &amp; chỉ nút</button>';
        }
      }

      var bEl = root.querySelector("[data-x-banner]");
      if (bEl) {
        bEl.className = "mse-toast" + (st.banner.type ? " is-" + st.banner.type : "");
        bEl.textContent = st.banner.text;
      }

      var activeCol = st.activeTarget.charAt(0);
      var activeRowNum = Number(st.activeTarget.slice(1));
      var cellStyle =
        "text-align:" + st.align + ";" +
        (st.bold ? "font-weight:700;" : "") +
        (st.italic ? "font-style:italic;" : "") +
        (st.underline ? "text-decoration:underline;" : "");

      var dNums = [];
      var bodyHtml = st.rows.map(function (r, idx) {
        var rowNum = idx + 2;
        var showD = st.appliedD && (idx === 0 || st.filledD);
        var resD = showD ? evalNumericD(st.formulaD, idx) : { val: idx === 0 ? "(nhấp D2 → chạy fx)" : "—", num: NaN, err: false };
        dNums.push(resD.num);

        var showE = st.appliedE && (idx === 0 || st.filledE);
        var resE = showE ? evalCondE(st.formulaE, idx, resD.num) : { val: idx === 0 ? "(nhấp E2 → chạy fx)" : "—", err: false };

        var fCell = idx === 0
          ? '<td class="mse-cell-const"><b>0.7</b> <small>($F$2 CK)</small></td>'
          : idx === 1
            ? '<td class="mse-cell-const"><b>0.3</b> <small>($F$3 QT)</small></td>'
            : '<td class="mse-cell-empty"></td>';

        var gCell = idx < LOOKUP_TBL.length
          ? '<td class="mse-cell-const">' + LOOKUP_TBL[idx].min + " → " + LOOKUP_TBL[idx].label + "</td>"
          : '<td class="mse-cell-empty"></td>';

        var nameDisp = r.dirty
          ? '<span class="sb-bad-sp">' + esc(r.name).replace(/ /g, "·") + "</span>" + (r.dup ? ' <small style="color:#dc2626;font-weight:700;">(Trùng!)</small>' : "")
          : esc(r.name);

        var cfB = st.condFmt ? (r.b < 5 ? " mse-cf-low" : r.b >= 8.5 ? " mse-cf-high" : "") : "";
        var cfC = st.condFmt ? (r.c < 5 ? " mse-cf-low" : r.c >= 8.5 ? " mse-cf-high" : "") : "";
        var cfD = st.condFmt && !isNaN(resD.num) ? (resD.num < 5 ? " mse-cf-low" : resD.num >= 8 ? " mse-cf-high" : "") : "";

        var selD = idx === 0 && st.activeTarget === "D2";
        var selE = idx === 0 && st.activeTarget === "E2";

        var dDisp = showD && !resD.err && !isNaN(resD.num) ? fmtNumDisplay(resD.num) : resD.val;

        return (
          "<tr>" +
            '<td class="mse-rh' + (activeRowNum === rowNum ? " is-row-active" : "") + '">' + rowNum + "</td>" +
            '<td style="' + cellStyle + '">' + nameDisp + "</td>" +
            '<td class="mse-num' + cfB + '">' + fmtNumDisplay(r.b) + "</td>" +
            '<td class="mse-num' + cfC + '">' + fmtNumDisplay(r.c) + "</td>" +
            '<td class="' + (idx === 0 ? "mse-cell-target " : "") + (selD ? "mse-cell-selected " : "") + (resD.err ? "mse-cell-err" : showD ? "mse-cell-ok" : "mse-cell-empty") + cfD + '"' + (idx === 0 ? ' data-x-target="D2" title="Nhấp chọn ô D2"' : "") + ">" +
              esc(dDisp) +
              (selD ? '<span class="mse-fill-handle" data-x-fill title="Kéo Fill Handle xuống toàn cột D"></span>' : "") +
            "</td>" +
            '<td class="' + (idx === 0 ? "mse-cell-target " : "") + (selE ? "mse-cell-selected " : "") + (resE.err ? "mse-cell-err" : showE ? "mse-cell-ok" : "mse-cell-empty") + '"' + (idx === 0 ? ' data-x-target="E2" title="Nhấp chọn ô E2"' : "") + ">" +
              esc(resE.val) +
              (selE ? '<span class="mse-fill-handle" data-x-fill title="Kéo Fill Handle xuống toàn cột E"></span>' : "") +
            "</td>" +
            fCell +
            gCell +
          "</tr>"
        );
      }).join("");

      var aggRes = st.appliedAgg ? evalAgg(st.formulaAgg, dNums) : { val: "(nhấp D8 → AutoSum / SUM / AVERAGE)", err: false };
      var selD8 = st.activeTarget === "D8";
      var sumRow =
        '<tr style="background:#f8fafc;font-weight:700;">' +
          '<td class="mse-rh' + (activeRowNum === 8 ? " is-row-active" : "") + '">8</td>' +
          '<td colspan="3" style="' + cellStyle + '">Tổng hợp lớp (Ô D8)</td>' +
          '<td colspan="2" data-x-target="D8" title="Nhấp chọn ô D8" class="mse-cell-target ' + (selD8 ? "mse-cell-selected " : "") + (aggRes.err ? "mse-cell-err" : st.appliedAgg ? "mse-cell-ok" : "mse-cell-empty") + '">' +
            esc(aggRes.val) +
          "</td>" +
          '<td colspan="2" class="mse-cell-empty">Bảng tra G2:H5</td>' +
        "</tr>";

      var gridCls = "mse-grid" +
        (st.wrapText ? " is-wrap" : "") +
        (!st.gridlines ? " no-gridlines" : "") +
        (!st.headings ? " no-headings" : "") +
        (st.enhanceTable ? " is-enhanced" : "") +
        (st.pageBreakPreview ? " is-pagebreak" : "");
      var scale = st.zoom / 100;
      var gridFontPx = Math.round(((st.fontSize || 11) + 2) * scale * 10) / 10;

      root.querySelector("[data-x-grid]").innerHTML =
        '<table class="' + gridCls + '" style="font-size:' + gridFontPx + 'px;">' +
          "<thead><tr>" +
            '<th class="mse-corner"></th>' +
            '<th' + (activeCol === "A" ? ' class="is-col-active"' : "") + '>A (Họ tên)</th>' +
            '<th' + (activeCol === "B" ? ' class="is-col-active"' : "") + '>B (QT)</th>' +
            '<th' + (activeCol === "C" ? ' class="is-col-active"' : "") + '>C (CK)</th>' +
            '<th' + (activeCol === "D" ? ' class="is-col-active"' : "") + '>D (Tổng kết)</th>' +
            '<th' + (activeCol === "E" ? ' class="is-col-active"' : "") + '>E (Xếp loại)</th>' +
            '<th' + (activeCol === "F" ? ' class="is-col-active"' : "") + '>F (Trọng số)</th>' +
            '<th>G:H (Bảng tra)</th>' +
          "</tr></thead>" +
          "<tbody>" + bodyHtml + sumRow + "</tbody>" +
        "</table>";

      var chartSlot = root.querySelector("[data-x-chart-slot]");
      if (st.showChart) {
        var barsHtml = st.rows.map(function (r, idx) {
          var v = !isNaN(dNums[idx]) ? dNums[idx] : Number((r.b * WEIGHT_QT + r.c * WEIGHT_CK).toFixed(1));
          var h = Math.max(12, Math.min(100, Math.round((v / 10) * 98)));
          var shortName = r.name.trim().split(" ").slice(-2).join(" ");
          return (
            '<div class="sb-ws-chart-col">' +
              '<span class="sb-ws-chart-val" style="color:#0f172a;">' + v.toFixed(1) + "</span>" +
              '<div class="sb-ws-chart-bar" style="height:' + h + 'px;background:linear-gradient(180deg,#22c55e,#107c41);"></div>' +
              '<span class="sb-ws-chart-lbl" style="color:#475569;">' + esc(shortName) + "</span>" +
            "</div>"
          );
        }).join("");
        chartSlot.innerHTML =
          '<div class="mse-chart-wrap">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;margin-bottom:4px;color:#0f172a;">' +
              '<b>Biểu đồ cột (Clustered Column) — Kết quả học tập CSE122</b>' +
              '<small style="color:#64748b;">Đơn vị: Điểm (thang 10) • Data Labels</small>' +
            "</div>" +
            '<div class="sb-ws-chart-bars" style="border-bottom-color:#cbd5e1;">' + barsHtml + "</div>" +
          "</div>";
      } else {
        chartSlot.innerHTML = "";
      }

      var statusEl = root.querySelector("[data-x-status]");
      if (statusEl) {
        statusEl.innerHTML =
          '<div class="mse-sheet-tabs">' +
            '<span class="mse-sheet-tab">Sheet1</span>' +
            '<span class="mse-sheet-tab--add" aria-hidden="true">+</span>' +
          "</div>" +
          '<div class="mse-sheetbar__right">' +
            '<span>Ready &nbsp;|&nbsp; ' + st.rows.length + ' dòng &nbsp;|&nbsp; ' + (st.landscape ? "Landscape" : "Portrait") + (st.freezePanes ? " • Freeze" : "") + "</span>" +
            '<span class="msw-zoom-ctrl">' +
              '<button type="button" class="msw-zoom-btn" data-x-zoom="-10" title="Thu nhỏ bảng tính">−</button>' +
              '<span class="mono" style="min-width:36px;text-align:center;">' + st.zoom + "%</span>" +
              '<button type="button" class="msw-zoom-btn" data-x-zoom="10" title="Phóng to bảng tính">+</button>' +
            "</span>" +
          "</div>";
      }

      root.querySelector("[data-x-footer]").innerHTML = tracker.renderFooterHtml();
    }

    function runApply(isFillDown) {
      var inp = root.querySelector("[data-x-input]");
      var raw = inp ? inp.value.trim() : getActiveFormula();
      setActiveFormula(raw);

      if (st.activeTarget === "D2") {
        st.appliedD = true;
        if (isFillDown) st.filledD = true;
        var r0 = evalNumericD(raw, 0);
        var r1 = evalNumericD(raw, 1);
        if (r0.err || (st.filledD && r1.err)) {
          st.banner = {
            type: "warn",
            text: r1.missingLock
              ? "⚠ Lỗi quên khóa tham chiếu tuyệt đối ($)! Khi kéo xuống dòng 3+, ô F2 bị trượt sang ô rỗng. Hãy thêm $ (vd: =B2*$F$3+C2*$F$2) rồi bấm Fill / Kéo Fill Handle lại."
              : "⚠ Công thức ô D2 chưa hợp lệ (" + r0.val + "). Thử =B2*$F$3+C2*$F$2 hoặc =SUM(B2:C2)."
          };
        } else if (st.filledD && r0.locked) {
          tracker.verifyByKey("lockFill", "Đã chạy công thức khóa $ (" + raw + ") và kéo Fill Handle 0 lỗi");
          st.banner = { type: "ok", text: "✓ Chuẩn xác! Công thức khóa tuyệt đối " + raw + " đã kéo Fill Handle xuống toàn bộ bảng không lỗi." };
        } else if (!st.filledD) {
          st.banner = { type: "", text: "Ô D2 tính ra " + r0.val + ". Hãy bấm nút 'Fill' trên Ribbon hoặc 'Fill Handle ↓' để sao chép xuống các dòng dưới!" };
        } else if (r0.isAgg) {
          tracker.verifyByKey("agg", "Đã áp dụng công thức tổng hợp " + raw);
          st.banner = { type: "ok", text: "✓ Đã áp dụng " + raw + " cho cột D." };
        }
      } else if (st.activeTarget === "E2") {
        st.appliedE = true;
        if (isFillDown) st.filledE = true;
        var d0 = evalNumericD(st.formulaD, 0).num;
        var d1 = evalNumericD(st.formulaD, 1).num;
        var e0 = evalCondE(raw, 0, d0);
        var e1 = evalCondE(raw, 1, d1);
        if (e0.err || (st.filledE && e1.err)) {
          st.banner = {
            type: "warn",
            text: e1.missingLock
              ? "⚠ Công thức tra cứu quên khóa $ vùng bảng phụ ($G$2:$H$5)! Hãy bổ sung $ rồi kéo lại."
              : "⚠ Công thức ô E2 chưa đúng cú pháp. Thử =IF(D2>=5,\"Đạt\",\"Học lại\"), =VLOOKUP(D2,$G$2:$H$5,2,TRUE) hoặc =XLOOKUP(...)."
          };
        } else if (e0.isCond && st.filledE) {
          tracker.verifyByKey("cond", "Đã chạy hàm điều kiện/tra cứu " + raw + " và kéo Fill Handle");
          st.banner = { type: "ok", text: "✓ Chuẩn xác! Đã thực thi và kéo Fill Handle công thức " + raw + " cho cột Xếp loại." };
        } else if (e0.isCond) {
          st.banner = { type: "", text: "Ô E2 ra kết quả '" + e0.val + "'. Hãy bấm 'Fill' trên Ribbon hoặc 'Fill Handle ↓' để áp dụng cho toàn bộ danh sách!" };
        }
      } else {
        st.appliedAgg = true;
        var dArr = st.rows.map(function (_, idx) { return evalNumericD(st.formulaD, idx).num; });
        var agg = evalAgg(raw, dArr);
        if (agg.err) {
          st.banner = { type: "warn", text: "⚠ " + agg.val };
        } else if (agg.isAgg) {
          tracker.verifyByKey("agg", "Đã tính thống kê ô D8 bằng " + raw + " (" + agg.val + ")");
          st.banner = { type: "ok", text: "✓ Đã tính thống kê tổng hợp tại D8: " + agg.val + "." };
        }
      }
      render();
      emitExcelSummary();
    }

    root.addEventListener("change", function (e) {
      var chk = e.target.closest("[data-x-chk]");
      if (!chk) return;
      var k = chk.getAttribute("data-x-chk");
      if (k === "gridlines") {
        st.gridlines = chk.checked;
        st.banner = { type: "", text: st.gridlines ? "Đã bật Print Gridlines (hiển thị đường lưới ô)." : "Đã tắt Print Gridlines (ẩn đường lưới khi in)." };
      } else if (k === "headings") {
        st.headings = chk.checked;
        st.banner = { type: "", text: st.headings ? "Đã bật Print Headings (hiển thị tiêu đề cột A,B,C và dòng 1,2,3)." : "Đã tắt Print Headings." };
      } else if (k === "pageBreak") {
        st.pageBreakPreview = chk.checked;
        st.banner = { type: "", text: st.pageBreakPreview ? "Đã bật đường ngắt trang (Page Break Preview)." : "Đã tắt đường ngắt trang." };
      }
      render();
    });

    root.addEventListener("click", function (e) {
      if (e.target.closest("[data-x-max]")) {
        st.maximized = !st.maximized;
        if (st.maximized && st.zoom <= 100) st.zoom = 110;
        else if (!st.maximized && st.zoom === 110) st.zoom = 100;
        render();
        return;
      }
      var zoomBtn = e.target.closest("[data-x-zoom]");
      if (zoomBtn) {
        var delta = Number(zoomBtn.getAttribute("data-x-zoom")) || 0;
        st.zoom = Math.max(80, Math.min(140, st.zoom + delta));
        render();
        return;
      }
      if (e.target.closest("[data-x-locate]")) {
        var ns = getNextGuideStep();
        if (ns && ns.def) {
          if (ns.def.tab) st.activeTab = ns.def.tab;
          if (ns.def.key === "lockFill") st.activeTarget = "D2";
          else if (ns.def.key === "cond") st.activeTarget = "E2";
          else if (ns.def.key === "agg") st.activeTarget = "D8";
          st.banner = { type: "", text: "👉 " + ns.def.hint };
          render();
        }
        return;
      }
      var tabBtn = e.target.closest("[data-x-tab]");
      if (tabBtn) {
        st.activeTab = tabBtn.getAttribute("data-x-tab") || "home";
        render();
        return;
      }
      if (e.target.closest("[data-x-cycle-target]")) {
        var order = ["D2", "E2", "D8"];
        st.activeTarget = order[(order.indexOf(st.activeTarget) + 1) % order.length];
        var inpC = root.querySelector("[data-x-input]");
        if (inpC) inpC.value = getActiveFormula();
        render();
        return;
      }
      if (e.target.closest("[data-x-cancel]")) {
        var inpX = root.querySelector("[data-x-input]");
        if (inpX) inpX.value = getActiveFormula();
        return;
      }
      var fmtBtn = e.target.closest("[data-x-fmt]");
      if (fmtBtn) {
        var fk = fmtBtn.getAttribute("data-x-fmt");
        if (fk === "bold") st.bold = !st.bold;
        if (fk === "italic") st.italic = !st.italic;
        if (fk === "underline") st.underline = !st.underline;
        render();
        return;
      }
      var alignBtn = e.target.closest("[data-x-align]");
      if (alignBtn) {
        st.align = alignBtn.getAttribute("data-x-align") || "left";
        render();
        return;
      }
      var ribBtn = e.target.closest("[data-x-rib]");
      if (ribBtn) {
        var rk = ribBtn.getAttribute("data-x-rib");
        if (rk === "fontUp") st.fontSize = Math.min(16, (st.fontSize || 11) + 1);
        else if (rk === "fontDown") st.fontSize = Math.max(9, (st.fontSize || 11) - 1);
        else if (rk === "clearFmt") { st.bold = false; st.italic = false; st.underline = false; st.condFmt = false; st.numFmt = "General"; st.align = "left"; }
        else if (rk === "wrap") st.wrapText = !st.wrapText;
        else if (rk === "condFmt") { st.condFmt = !st.condFmt; st.banner = { type: "ok", text: st.condFmt ? "✓ Đã bật Conditional Formatting (tô đỏ điểm < 5.0, tô xanh điểm ≥ 8.0)." : "Đã tắt Conditional Formatting." }; }
        else if (rk === "numPct") st.numFmt = st.numFmt === "Percent" ? "General" : "Percent";
        else if (rk === "numComma") st.numFmt = st.numFmt === "Comma" ? "General" : "Comma";
        else if (rk === "numCurr") st.numFmt = st.numFmt === "Currency" ? "General" : "Currency";
        else if (rk === "sort") { st.rows.sort(function (a, b) { return a.name.trim().localeCompare(b.name.trim(), "vi"); }); st.banner = { type: "", text: "Đã sắp xếp danh sách theo cột Họ tên (A → Z)." }; }
        else if (rk === "freeze") { st.freezePanes = !st.freezePanes; st.banner = { type: "", text: st.freezePanes ? "Đã bật Freeze Panes (cố định hàng tiêu đề)." : "Đã tắt Freeze Panes." }; }
        else if (rk === "enhance") { st.enhanceTable = !st.enhanceTable; st.banner = { type: "", text: st.enhanceTable ? "Đã áp dụng Enhance Table / Table Styles (tô xen kẽ dòng)." : "Đã tắt tô xen kẽ bảng." }; }
        else if (rk === "orientation") { st.landscape = !st.landscape; st.banner = { type: "", text: "Hướng giấy in: " + (st.landscape ? "Landscape (Ngang)" : "Portrait (Dọc)") + "." }; }
        else if (rk === "pageBreak") { st.pageBreakPreview = !st.pageBreakPreview; st.banner = { type: "", text: st.pageBreakPreview ? "Đã bật Page Break Preview (đường ngắt trang nét đứt xanh)." : "Đã tắt Page Break Preview." }; }
        else if (rk === "printTitles" || rk === "printPreview") { st.banner = { type: "ok", text: "✓ Đã xem trước cấu hình in: Khổ A4, " + (st.landscape ? "Landscape" : "Portrait") + ", Print Titles = $1:$1." }; }
        else if (rk === "pivot" || rk === "pivotChart") { st.banner = { type: "ok", text: "✓ Sẵn sàng dựng PivotTable từ vùng A1:E7 (hãy hoàn thiện công thức cột D, E và bấm Chart để trực quan hóa)." }; }
        render();
        return;
      }
      if (e.target.closest("[data-x-autosum]")) {
        st.activeTarget = "D8";
        var fSum = st.formulaAgg || "=AVERAGE(D2:D6)";
        if (!/^=(SUM|AVERAGE)\(/i.test(fSum)) fSum = "=AVERAGE(D2:D6)";
        st.formulaAgg = fSum;
        var inpS = root.querySelector("[data-x-input]");
        if (inpS) inpS.value = fSum;
        runApply(false);
        return;
      }
      var msBtn = e.target.closest("[data-ws-ms]");
      if (msBtn) {
        st.banner = { type: "", text: tracker.getHintForIndex(Number(msBtn.getAttribute("data-ws-ms"))) };
        render();
        return;
      }
      if (e.target.closest("[data-x-reset]")) {
        st.activeTab = "home";
        st.rows = INITIAL_ROWS.map(function (r) { return { name: r.name, b: r.b, c: r.c, dup: !!r.dup, dirty: !!r.dirty }; });
        st.cleaned = false; st.appliedD = false; st.filledD = false; st.appliedE = false; st.filledE = false; st.appliedAgg = false; st.showChart = false;
        st.bold = false; st.italic = false; st.underline = false; st.condFmt = false; st.enhanceTable = false; st.pageBreakPreview = false; st.numFmt = "General"; st.align = "left";
        tracker.resetAll();
        st.banner = { type: "", text: "Đã làm mới toàn bộ phiên Excel và đặt lại tiến độ về Bước 1." };
        render();
        emitExcelSummary();
        return;
      }
      if (e.target.closest("[data-x-fill]")) { runApply(true); return; }
      if (e.target.closest("[data-x-apply]")) { runApply(false); return; }
      var tgt = e.target.closest("[data-x-target]");
      if (tgt) {
        st.activeTarget = tgt.getAttribute("data-x-target");
        var inp = root.querySelector("[data-x-input]");
        if (inp) inp.value = getActiveFormula();
        render();
        return;
      }
      var pre = e.target.closest("[data-x-preset]");
      if (pre) {
        st.activeTarget = pre.getAttribute("data-x-preset-t") || "D2";
        var fVal = pre.getAttribute("data-x-preset");
        setActiveFormula(fVal);
        var inp2 = root.querySelector("[data-x-input]");
        if (inp2) inp2.value = fVal;
        st.banner = { type: "", text: "Đã điền mẫu " + fVal + " vào thanh fx ô " + st.activeTarget + ". Bấm 'Áp dụng fx' hoặc 'Fill Handle ↓' để chạy!" };
        render();
        return;
      }
      if (e.target.closest("[data-x-clean]")) {
        var seen = {};
        var cleanList = [];
        st.rows.forEach(function (r) {
          var nm = r.name.trim().replace(/\s+/g, " ");
          if (!seen[nm]) {
            seen[nm] = true;
            cleanList.push({ name: nm, b: r.b, c: r.c, dup: false, dirty: false });
          }
        });
        st.rows = cleanList;
        st.cleaned = true;
        tracker.verifyByKey("clean", "Đã lọc dữ liệu bẩn bằng TRIM & UNIQUE (còn " + cleanList.length + " dòng sạch)");
        st.banner = { type: "ok", text: "✓ Đã chạy TRIM() xóa khoảng trắng thừa và UNIQUE() loại 1 dòng trùng (còn " + cleanList.length + " bản ghi sạch)." };
        render();
        emitExcelSummary();
        return;
      }
      if (e.target.closest("[data-x-chart]")) {
        st.showChart = !st.showChart;
        if (st.showChart) {
          tracker.verifyByKey("chart", "Đã tạo biểu đồ cột trực tiếp đầy đủ tiêu đề & Data Labels");
          st.banner = { type: "ok", text: "✓ Đã dựng biểu đồ cột (Clustered Column) trực tiếp từ dữ liệu bảng tính." };
        }
        render();
        emitExcelSummary();
      }
    });

    root.addEventListener("keydown", function (e) {
      if (e.target.matches("[data-x-input]") && e.key === "Enter") {
        e.preventDefault();
        runApply(false);
      }
    });

    render();
  }

  /* ------------------------------------------------------------
     WORKSPACE 3: MICROSOFT POWERPOINT PRACTICE (TH-P*)
     ------------------------------------------------------------ */
  function mountPowerPointPracticeWorkspace(root, practice, opts) {
    var pid = String((practice && practice.id) || "TH-P01").toUpperCase();
    var stepsLen = (practice && Array.isArray(practice.steps) && practice.steps.length) ? practice.steps.length : 5;

    var tracker = createMilestoneTracker(practice, opts, [
      { key: "master", label: "Slide Master đồng bộ", hint: "Bật 'Slide Master' rồi bấm chuyển thử giữa Slide 1, 2, 3 để kiểm chứng đồng bộ logo & phông chữ." },
      { key: "actionTitle", label: "Chuyển Action Title", hint: "Bấm nút 'Action Title' để đổi tiêu đề chung chung thành thông điệp có số liệu." },
      { key: "ruleFont", label: "Rút gọn 1-6-6 & Cỡ chữ ≥ 18pt", hint: "Bấm 'Rút gọn 1-6-6' VÀ kéo thanh trượt cỡ chữ lên từ 18 pt trở lên." },
      { key: "highlight", label: "Highlight & De-emphasize", hint: "Mở Slide 2 và bấm 'Highlight & De-emphasize' để làm nổi bật cột dữ liệu trọng tâm." },
      { key: "safeExport", label: "Dán Picture + Embed Fonts", hint: "Chọn chế độ dán biểu đồ 'Picture (An toàn)' VÀ bật 'Embed Fonts' trước khi xuất bản." }
    ].slice(0, stepsLen));

    var st = {
      activeSlide: 1, // 0: Cover, 1: Data & Chart, 2: Roadmap
      slidesVisited: { 1: true },
      master: false,
      actionTitle: false,
      rule66: false,
      pt: 14,
      highlight: false,
      pasteMode: "embed", // embed | link | picture
      embedFonts: false,
      banner: { type: "", text: "Thao tác trên khung trình chiếu 16:9 và thanh Slide Master để chuẩn hóa toàn bộ bộ slide." }
    };

    root.innerHTML =
      '<div class="sb-card sb-ws">' +
        '<div class="sb-card__head">' +
          '<div>' +
            '<span class="sb-eyebrow">MICROSOFT POWERPOINT WORKSPACE • ' + esc(pid) + '</span>' +
            '<h3 class="sb-title">' + esc((practice && practice.title) || "Thiết kế Slide 16:9 chuẩn Slide Master") + '</h3>' +
          '</div>' +
          '<span class="badge badge--info" data-p-score>0/6 chuẩn</span>' +
        '</div>' +
        '<div class="sb-ws-ribbon">' +
          '<div class="sb-ws-ribbon__row">' +
            '<span class="sb-ws-ribbon__lbl">Slide Master &amp; Nội dung</span>' +
            '<button type="button" class="sb-btn" data-p-act="master">Slide Master (Đồng bộ 3 slide)</button>' +
            '<button type="button" class="sb-btn" data-p-act="actionTitle">Action Title</button>' +
            '<button type="button" class="sb-btn" data-p-act="rule66">Rút gọn 1–6–6</button>' +
            '<button type="button" class="sb-btn" data-p-act="highlight">Highlight &amp; De-emphasize</button>' +
          '</div>' +
          '<div class="sb-ws-ribbon__row">' +
            '<span class="sb-ws-ribbon__lbl">An toàn biểu đồ &amp; Xuất</span>' +
            '<button type="button" class="sb-btn is-on" data-p-paste="embed">Dán: Embed Workbook</button>' +
            '<button type="button" class="sb-btn" data-p-paste="link">Dán: Link Excel</button>' +
            '<button type="button" class="sb-btn" data-p-paste="picture">Dán: Picture (An toàn)</button>' +
            '<button type="button" class="sb-btn" data-p-act="embedFonts">Embed Fonts</button>' +
          '</div>' +
          '<div class="sb-slider-row">' +
            '<span>Cỡ chữ nội dung (khuyến nghị ≥ 18 pt): <b data-p-pt-val>14 pt</b></span>' +
            '<input type="range" min="12" max="28" step="1" value="14" data-p-pt aria-label="Thanh trượt cỡ chữ pt">' +
          '</div>' +
        '</div>' +
        '<div class="sb-ws-banner" data-p-banner></div>' +
        '<div class="sb-ws-ppt-thumbs" data-p-thumbs></div>' +
        '<div data-p-stage></div>' +
        '<div data-p-footer></div>' +
      '</div>';

    function emitPptSummary() {
      var items = [];
      if (st.master) items.push("Slide Master ON");
      if (st.actionTitle) items.push("Action Title");
      if (st.rule66) items.push("Quy tắc 1-6-6");
      items.push("Cỡ chữ " + st.pt + "pt");
      if (st.highlight) items.push("Highlight & De-emphasize");
      items.push("Paste: " + st.pasteMode);
      if (st.embedFonts) items.push("Embed Fonts ON");
      tracker.emitState(items.join(" • "));
    }

    function checkRuleFont() {
      if (st.rule66 && st.pt >= 18) {
        tracker.verifyByKey("ruleFont", "Đã rút gọn quy tắc 1-6-6 và tăng cỡ chữ lên " + st.pt + " pt");
      }
    }
    function checkSafeExport() {
      if (st.pasteMode === "picture" && st.embedFonts) {
        tracker.verifyByKey("safeExport", "Đã dán biểu đồ dạng Picture an toàn và bật Embed Fonts");
      }
    }

    function render() {
      root.querySelectorAll("[data-p-act]").forEach(function (b) {
        b.classList.toggle("is-on", !!st[b.getAttribute("data-p-act")]);
      });
      root.querySelectorAll("[data-p-paste]").forEach(function (b) {
        b.classList.toggle("is-on", b.getAttribute("data-p-paste") === st.pasteMode);
      });
      root.querySelector("[data-p-pt-val]").textContent = st.pt + " pt" + (st.pt >= 18 ? " ✓" : " (nhỏ)");

      var score = (st.master ? 1 : 0) + (st.actionTitle ? 1 : 0) + (st.rule66 ? 1 : 0) +
        (st.pt >= 18 ? 1 : 0) + (st.highlight ? 1 : 0) + (st.pasteMode === "picture" && st.embedFonts ? 1 : 0);
      var scEl = root.querySelector("[data-p-score]");
      scEl.textContent = score + "/6 chuẩn";
      scEl.className = "badge " + (score === 6 ? "badge--success" : "badge--info");

      var bEl = root.querySelector("[data-p-banner]");
      bEl.className = "sb-ws-banner" + (st.banner.type ? " is-" + st.banner.type : "");
      bEl.textContent = st.banner.text;

      var slidesMeta = [
        { num: "01", name: "Slide 1: Trang bìa nhóm", sub: st.master ? "★ Master Logo + Font đồng bộ" : "Chưa có Master" },
        { num: "02", name: "Slide 2: Kết quả & Biểu đồ", sub: st.highlight ? "Highlight K3 (92%)" : "Biểu đồ nhiều màu" },
        { num: "03", name: "Slide 3: Lộ trình & SmartArt", sub: st.embedFonts ? "Embed Fonts ✓" : "Chưa nhúng phông" }
      ];
      root.querySelector("[data-p-thumbs]").innerHTML = slidesMeta.map(function (sl, i) {
        return (
          '<button type="button" class="sb-ws-ppt-thumb' + (st.activeSlide === i ? " is-active" : "") + '" data-p-slide="' + i + '">' +
            '<div><b>' + esc(sl.name) + '</b></div>' +
            '<div style="color:var(--c-text-muted);margin-top:2px;">' + esc(sl.sub) + "</div>" +
          "</button>"
        );
      }).join("");

      var masterBar =
        '<div class="sb-ppt-master-bar">' +
          '<span>' + (st.master ? "★ SLIDE MASTER • KHOA CNTT • SANS-SERIF ĐỒNG BỘ (16:9)" : "⚠ Chưa bật Slide Master (Phông & Logo rời rạc)") + "</span>" +
          '<span>Slide 0' + (st.activeSlide + 1) + " / 03</span>" +
        "</div>";

      var slideContent = "";
      if (st.activeSlide === 0) {
        slideContent =
          '<div style="margin:auto 0;">' +
            '<div class="sb-ppt-title" style="font-size:' + Math.round(st.pt * 1.05) + 'px;">' +
              esc(st.actionTitle ? "Nhóm CSE122.01: Tăng 24% hiệu quả học thực hành trực tiếp" : "BÀI THUYẾT TRÌNH NHÓM HỌC PHẦN CSE122") +
            '</div>' +
            '<p style="opacity:.85;font-size:' + Math.round(st.pt * 0.78) + 'px;margin:0;">Học phần Tin học đại cương • Khổ Widescreen 16:9 • ' + (st.embedFonts ? "Đã nhúng phông chữ ✓" : "Chưa bật Embed Fonts") + "</p>" +
          "</div>";
      } else if (st.activeSlide === 2) {
        slideContent =
          '<div>' +
            '<div class="sb-ppt-title">' + esc(st.actionTitle ? "3 bước chuẩn hóa quy trình làm việc nhóm trong 4 tuần" : "Kế hoạch hoạt động của nhóm") + "</div>" +
            '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px;">' +
              '<div style="padding:8px;border-radius:8px;background:rgba(56,189,248,.16);font-size:' + Math.round(st.pt * 0.72) + 'px;"><b>1. Khởi tạo</b><br>Thiết lập Master</div>' +
              '<div style="padding:8px;border-radius:8px;background:rgba(47,158,149,.2);font-size:' + Math.round(st.pt * 0.72) + 'px;"><b>2. Thực thi</b><br>Rút gọn 1-6-6</div>' +
              '<div style="padding:8px;border-radius:8px;background:rgba(82,179,110,.2);font-size:' + Math.round(st.pt * 0.72) + 'px;"><b>3. Bảo vệ</b><br>Embed Fonts ✓</div>' +
            "</div>" +
          "</div>";
      } else {
        var titleTxt = st.actionTitle
          ? "Tỷ lệ nộp bài đúng hạn tăng 24% khi dùng Sandbox 16:9"
          : "Báo cáo tình hình thực hành học kỳ 1";
        var bodyHtml = st.rule66
          ? '<ul class="sb-ppt-list" style="font-size:' + Math.round(st.pt * 0.78) + 'px;">' +
              '<li>Nộp bài đúng hạn: <b>92%</b></li>' +
              '<li>Điểm thực hành tăng <b>+1.4</b></li>' +
              '<li>Đồng bộ 100% Slide Master</li>' +
            "</ul>"
          : '<p style="font-size:' + Math.round(st.pt * 0.72) + 'px;opacity:.85;line-height:1.4;margin:0;">Trong học kỳ vừa qua toàn bộ sinh viên đăng ký học phần đã thực hiện nộp bài thực hành qua hệ thống trực tuyến với nhiều đoạn văn dài khó theo dõi trên máy chiếu lớp học và vượt quá quy tắc 6 dòng 6 từ...</p>';
        var bars = [54, 68, 92].map(function (v, idx) {
          var col = st.highlight ? (idx === 2 ? "#38bdf8" : "#475569") : ["#f59e0b", "#ec4899", "#22c55e"][idx];
          return '<div class="sb-ppt-bar"><div style="height:' + Math.round(v * 0.56) + 'px;background:' + col + ';"></div><span>K' + (idx + 1) + " (" + v + "%)</span></div>";
        }).join("");
        var pasteNote = st.pasteMode === "picture"
          ? "✓ Paste as Picture (An toàn, không lộ dữ liệu gốc)"
          : st.pasteMode === "link"
            ? "⚠ Link Excel (Dễ gãy đường dẫn khi đổi máy)"
            : "⚠ Embed Workbook (Rủi ro lộ toàn bộ bảng gốc)";
        slideContent =
          '<div>' +
            '<div class="sb-ppt-title">' + esc(titleTxt) + "</div>" +
            '<div class="sb-ppt-grid">' +
              "<div>" + bodyHtml + "</div>" +
              '<div class="sb-ppt-chart">' +
                '<div class="sb-ppt-bars">' + bars + "</div>" +
                '<small>' + pasteNote + "</small>" +
              "</div>" +
            "</div>" +
          "</div>";
      }

      var footBar =
        '<div style="display:flex;justify-content:space-between;font-size:10.5px;color:#94a3b8;border-top:1px solid rgba(148,163,184,.2);padding-top:6px;">' +
          '<span>' + (st.master ? "Footer Master: CSE122 • TinHocPortal" : "(Chưa đồng bộ Footer)") + "</span>" +
          '<span>' + (st.embedFonts ? "✓ Fonts Embedded" : "Fonts Not Embedded") + "</span>" +
        "</div>";

      root.querySelector("[data-p-stage]").innerHTML =
        '<div class="sb-ws-ppt-16x9' + (st.master ? " is-master" : "") + '">' +
          masterBar + slideContent + footBar +
        "</div>";

      root.querySelector("[data-p-footer]").innerHTML = tracker.renderFooterHtml();
    }

    root.addEventListener("click", function (e) {
      var msBtn = e.target.closest("[data-ws-ms]");
      if (msBtn) {
        st.banner = { type: "", text: tracker.getHintForIndex(Number(msBtn.getAttribute("data-ws-ms"))) };
        render();
        return;
      }
      var slBtn = e.target.closest("[data-p-slide]");
      if (slBtn) {
        st.activeSlide = Number(slBtn.getAttribute("data-p-slide"));
        st.slidesVisited[st.activeSlide] = true;
        if (st.master && Object.keys(st.slidesVisited).length >= 2) {
          tracker.verifyByKey("master", "Đã bật Slide Master và kiểm chứng đồng bộ nhiều slide");
          st.banner = { type: "ok", text: "✓ Đã xác nhận Slide Master đồng bộ trên nhiều slide (Slide 1–3)." };
        }
        render();
        emitPptSummary();
        return;
      }
      var pasteBtn = e.target.closest("[data-p-paste]");
      if (pasteBtn) {
        st.pasteMode = pasteBtn.getAttribute("data-p-paste");
        if (st.pasteMode === "picture") {
          st.banner = st.embedFonts
            ? { type: "ok", text: "✓ Đã chọn dán dạng Picture an toàn và bật Embed Fonts!" }
            : { type: "", text: "✓ Đã chọn dán Picture an toàn! Bật thêm 'Embed Fonts' để hoàn tất mốc xuất bản." };
          checkSafeExport();
        } else {
          st.banner = { type: "warn", text: "⚠ Chế độ '" + st.pasteMode + "' có nguy cơ lộ dữ liệu gốc hoặc lỗi liên kết khi gửi slide. Hãy chọn 'Picture (An toàn)'." };
        }
        render();
        emitPptSummary();
        return;
      }
      var act = e.target.closest("[data-p-act]");
      if (!act) return;
      var k = act.getAttribute("data-p-act");
      st[k] = !st[k];
      if (k === "master" && st.master) {
        if (Object.keys(st.slidesVisited).length >= 2) {
          tracker.verifyByKey("master", "Đã bật Slide Master đồng bộ toàn bộ 3 slide");
          st.banner = { type: "ok", text: "✓ Đã áp Slide Master đồng bộ logo, màu nền và số trang cho cả 3 slide!" };
        } else {
          st.banner = { type: "", text: "Đã bật Slide Master! Bấm sang Slide 1 hoặc Slide 3 phía trên để kiểm chứng tính đồng bộ." };
        }
      } else if (k === "actionTitle" && st.actionTitle) {
        tracker.verifyByKey("actionTitle", "Đã chuyển đổi tiêu đề sang Action Title mang thông điệp số liệu");
        st.banner = { type: "ok", text: "✓ Đã nâng cấp tiêu đề sang Action Title (nêu rõ kết luận & con số)." };
      } else if (k === "rule66") {
        checkRuleFont();
        st.banner = (st.rule66 && st.pt >= 18)
          ? { type: "ok", text: "✓ Đã áp quy tắc 1–6–6 và cỡ chữ " + st.pt + " pt rõ nét!" }
          : { type: "", text: st.rule66 ? "Đã rút gọn 1–6–6! Hãy kéo thanh trượt cỡ chữ lên ≥ 18 pt." : "Đã tắt rút gọn 1–6–6." };
      } else if (k === "highlight" && st.highlight) {
        st.activeSlide = 1;
        tracker.verifyByKey("highlight", "Đã áp kỹ thuật Highlight & De-emphasize cho biểu đồ");
        st.banner = { type: "ok", text: "✓ Đã làm mờ các cột nền (De-emphasize) và nhấn màu nổi cho cột mục tiêu K3 (92%)." };
      } else if (k === "embedFonts") {
        checkSafeExport();
        st.banner = (st.embedFonts && st.pasteMode === "picture")
          ? { type: "ok", text: "✓ Đã bật Embed Fonts cùng chế độ dán Picture an toàn — sẵn sàng xuất tệp .pptx!" }
          : { type: "", text: st.embedFonts ? "Đã bật Embed Fonts! Hãy chọn thêm chế độ dán 'Picture (An toàn)' cho biểu đồ." : "Đã tắt Embed Fonts." };
      }
      render();
      emitPptSummary();
    });

    root.addEventListener("input", function (e) {
      if (e.target.matches("[data-p-pt]")) {
        st.pt = Number(e.target.value);
        checkRuleFont();
        if (st.rule66 && st.pt >= 18) {
          st.banner = { type: "ok", text: "✓ Cỡ chữ đạt " + st.pt + " pt (≥ 18 pt) kết hợp quy tắc 1–6–6 chuẩn trình chiếu!" };
        }
        render();
        emitPptSummary();
      }
    });

    render();
  }

  /* ------------------------------------------------------------
     WORKSPACE 4: AI + PII 3-STAGE SEQUENTIAL GATE (TH-AI*)
     ------------------------------------------------------------ */
  function mountAiPiiPracticeWorkspace(root, practice, opts) {
    var pid = String((practice && practice.id) || "TH-AI01").toUpperCase();
    var stepsLen = (practice && Array.isArray(practice.steps) && practice.steps.length) ? practice.steps.length : 3;

    function buildAiDefs() {
      if (stepsLen === 3) {
        return [
          { key: "piiClean", label: "Ẩn danh sạch 3 trường PII", hint: "Ở Bước 1, ẩn danh sạch cả 3 trường Ho_Ten, CCCD và So_DT để mở khóa khung Prompt." },
          { key: "cgseRun", label: "Lắp đủ 4 ô CGSE & chạy AI", hint: "Ở Bước 2, điền đủ cả 4 ô C, G, S, E (≥ 8 ký tự/ô) rồi bấm 'Chạy AI mô phỏng ▶'." },
          { key: "logBuilt", label: "Bắt lỗi ảo giác & Nhật ký 5 cột", hint: "Ở Bước 3, bấm bắt đủ 3 chi tiết AI bịa đặt rồi bấm 'Tạo Nhật ký kiểm chứng 5 cột'." }
        ];
      }
      if (stepsLen === 4) {
        return [
          { key: "piiClean", label: "Ẩn danh sạch PII (NĐ 13)", hint: "Ẩn danh đủ cả 3 cột Ho_Ten, CCCD, So_DT ở Bước 1." },
          { key: "cgseRun", label: "Lắp đủ 4 ô CGSE & chạy AI", hint: "Điền đủ 4 ô C, G, S, E rồi bấm 'Chạy AI mô phỏng ▶'." },
          { key: "caughtAll", label: "Bắt đủ 3 lỗi ảo giác AI", hint: "Bấm vào 3 chi tiết sai lệch trong câu trả lời của AI ở Bước 3." },
          { key: "logBuilt", label: "Tạo Nhật ký kiểm chứng 5 cột", hint: "Bấm 'Tạo Nhật ký kiểm chứng 5 cột' sau khi đã bắt đủ lỗi ảo giác." }
        ];
      }
      return [
        { key: "piiPartial", label: "Quét rủi ro PII", hint: "Bắt đầu ẩn danh dữ liệu nhạy cảm ở Bước 1." },
        { key: "piiClean", label: "Ẩn danh sạch Ho_Ten/CCCD/So_DT", hint: "Hoàn tất ẩn danh cả 3 trường Ho_Ten, CCCD và So_DT." },
        { key: "cgseRun", label: "Lắp 4 ô CGSE & chạy AI", hint: "Điền đủ 4 ô C, G, S, E và bấm 'Chạy AI mô phỏng ▶'." },
        { key: "caughtAll", label: "Bắt đủ 3 lỗi ảo giác AI", hint: "Phát hiện đủ 3 chi tiết AI bịa đặt ở Bước 3." },
        { key: "logBuilt", label: "Xuất Nhật ký kiểm chứng 5 cột", hint: "Bấm 'Tạo Nhật ký kiểm chứng 5 cột' để hoàn thiện minh chứng kiểm duyệt." }
      ].slice(0, stepsLen);
    }

    var tracker = createMilestoneTracker(practice, opts, buildAiDefs());
    var st = {
      pii: { hoTen: false, cccd: false, soDt: false },
      cgse: { C: "", G: "", S: "", E: "" },
      ranAi: false,
      caught: { sum: false, date: false, law: false },
      logCreated: false,
      banner: { type: "", text: "Quy trình khóa tuần tự 3 bước: (1) Ẩn danh sạch Ho_Ten, CCCD, So_DT → (2) Lắp đủ 4 ô CGSE & chạy AI → (3) Bắt lỗi ảo giác & tạo Nhật ký 5 cột." }
    };

    var CGSE_SAMPLES = {
      C: "Tôi là sinh viên CSE122 đang tổng hợp báo cáo thưởng quý từ bảng dữ liệu đã ẩn danh.",
      G: "Tính tổng tiền thưởng và tóm tắt 3 gạch đầu dòng ngắn gọn cho 3 mã nhân sự NV_01..NV_03.",
      S: "Nguồn gốc duy nhất: NV_01 (12 tr), NV_02 (6 tr), NV_03 (9 tr). Không dùng dữ liệu ngoài.",
      E: "Cấm bịa thêm số liệu, ngày hạn hoặc văn bản pháp lý không có trong nguồn; ghi rõ nếu thiếu."
    };

    root.innerHTML =
      '<div class="sb-card sb-ws">' +
        '<div class="sb-card__head">' +
          '<div>' +
            '<span class="sb-eyebrow">AI AN TOÀN &amp; CỔNG ẨN DANH PII • ' + esc(pid) + '</span>' +
            '<h3 class="sb-title">' + esc((practice && practice.title) || "Thực hành Ẩn danh PII → Prompt CGSE → Kiểm chứng AI") + '</h3>' +
          '</div>' +
          '<button type="button" class="btn btn--secondary btn--sm" data-ai-reset>Làm mới phiên</button>' +
        '</div>' +
        '<div class="sb-ws-banner" data-ai-banner></div>' +
        '<div data-ai-stages></div>' +
        '<div data-ai-footer></div>' +
      '</div>';

    function isPiiClean() { return st.pii.hoTen && st.pii.cccd && st.pii.soDt; }
    function cgseReadyCount() {
      return ["C", "G", "S", "E"].filter(function (k) { return st.cgse[k].trim().length >= 8; }).length;
    }
    function caughtCount() {
      return (st.caught.sum ? 1 : 0) + (st.caught.date ? 1 : 0) + (st.caught.law ? 1 : 0);
    }

    function emitAiSummary() {
      var piiDone = (st.pii.hoTen ? 1 : 0) + (st.pii.cccd ? 1 : 0) + (st.pii.soDt ? 1 : 0);
      tracker.emitState(
        "PII ẩn danh " + piiDone + "/3 • CGSE " + cgseReadyCount() + "/4" +
        (st.ranAi ? " • Đã chạy AI" : "") +
        " • Bắt ảo giác " + caughtCount() + "/3" +
        (st.logCreated ? " • Đã xuất Nhật ký kiểm chứng 5 cột" : "")
      );
    }

    function render() {
      var clean = isPiiClean();
      var piiLeft = (st.pii.hoTen ? 0 : 1) + (st.pii.cccd ? 0 : 1) + (st.pii.soDt ? 0 : 1);
      var cgCnt = cgseReadyCount();
      var cCnt = caughtCount();

      var bEl = root.querySelector("[data-ai-banner]");
      bEl.className = "sb-ws-banner" + (st.banner.type ? " is-" + st.banner.type : "");
      bEl.textContent = st.banner.text;

      var s1 =
        '<div class="sb-ai-step">' +
          '<div class="sb-ai-step__head">' +
            '<b>Bước 1 (Khóa cổng NĐ 13/2023): Ẩn danh sạch 3 trường PII trước khi mở khóa Prompt</b>' +
            '<span class="badge ' + (clean ? "badge--success" : "badge--info") + '">' + (clean ? "✓ 0/3 PII — Đã mở khóa Bước 2" : "Còn lộ " + piiLeft + "/3 trường PII") + '</span>' +
          '</div>' +
          '<div class="sb-toolbar" style="margin-bottom:8px;">' +
            '<button type="button" class="sb-btn' + (st.pii.hoTen ? " is-on" : "") + '" data-ai-clean="hoTen">' + (st.pii.hoTen ? "✓ Đã ẩn danh Ho_Ten" : "Ẩn danh Ho_Ten → NV_01..03") + '</button>' +
            '<button type="button" class="sb-btn' + (st.pii.cccd ? " is-on" : "") + '" data-ai-clean="cccd">' + (st.pii.cccd ? "✓ Đã xóa CCCD" : "Xóa/Băm CCCD") + '</button>' +
            '<button type="button" class="sb-btn' + (st.pii.soDt ? " is-on" : "") + '" data-ai-clean="soDt">' + (st.pii.soDt ? "✓ Đã ẩn So_DT" : "Ẩn danh So_DT") + '</button>' +
          '</div>' +
          '<table class="sb-excel-tbl">' +
            '<thead><tr><th>Ho_Ten</th><th>CCCD</th><th>So_DT</th><th>Thưởng quý</th></tr></thead>' +
            '<tbody>' +
              '<tr><td>' + (st.pii.hoTen ? '<b style="color:#059669;">NV_01</b>' : '<span class="sb-pii-red">Nguyễn Văn Hùng</span>') + '</td><td>' + (st.pii.cccd ? '<b style="color:#059669;">[ĐÃ_XÓA]</b>' : '<span class="sb-pii-red">079098012345</span>') + '</td><td>' + (st.pii.soDt ? '<b style="color:#059669;">[ĐÃ_ẨN]</b>' : '<span class="sb-pii-red">0912345678</span>') + '</td><td class="sb-num">12 tr</td></tr>' +
              '<tr><td>' + (st.pii.hoTen ? '<b style="color:#059669;">NV_02</b>' : '<span class="sb-pii-red">Trần Thị Mai</span>') + '</td><td>' + (st.pii.cccd ? '<b style="color:#059669;">[ĐÃ_XÓA]</b>' : '<span class="sb-pii-red">079099054321</span>') + '</td><td>' + (st.pii.soDt ? '<b style="color:#059669;">[ĐÃ_ẨN]</b>' : '<span class="sb-pii-red">0987654321</span>') + '</td><td class="sb-num">6 tr</td></tr>' +
              '<tr><td>' + (st.pii.hoTen ? '<b style="color:#059669;">NV_03</b>' : '<span class="sb-pii-red">Lê Quốc Bảo</span>') + '</td><td>' + (st.pii.cccd ? '<b style="color:#059669;">[ĐÃ_XÓA]</b>' : '<span class="sb-pii-red">036097088912</span>') + '</td><td>' + (st.pii.soDt ? '<b style="color:#059669;">[ĐÃ_ẨN]</b>' : '<span class="sb-pii-red">0905112233</span>') + '</td><td class="sb-num">9 tr</td></tr>' +
            '</tbody>' +
          '</table>' +
        '</div>';

      var dis2 = clean ? "" : " disabled";
      var s2 =
        '<div class="sb-ai-step' + (clean ? "" : " is-locked") + '">' +
          '<div class="sb-ai-step__head">' +
            '<b>Bước 2: Lắp đủ 4 ô Prompt CGSE (<span data-ai-cgse-cnt>' + cgCnt + '</span>/4) ' + (clean ? "" : "🔒 Đang khóa — hoàn thành Bước 1 trước") + '</b>' +
            '<div class="row" style="gap:6px;">' +
              '<button type="button" class="sb-btn" data-ai-fill-sample' + dis2 + '>Điền gợi ý mẫu</button>' +
              '<button type="button" class="btn btn--primary btn--sm" data-ai-run' + (!clean || cgCnt < 4 ? " disabled" : "") + '>Chạy AI mô phỏng ▶</button>' +
            '</div>' +
          '</div>' +
          '<div class="sb-ws-cgse-grid">' +
            '<div class="sb-ws-field"><label>C — Context (Bối cảnh)</label><textarea class="sb-ws-textarea" data-ai-cgse="C" placeholder="Nhập bối cảnh (≥ 8 ký tự)..."' + dis2 + '>' + esc(st.cgse.C) + '</textarea></div>' +
            '<div class="sb-ws-field"><label>G — Goal (Mục tiêu)</label><textarea class="sb-ws-textarea" data-ai-cgse="G" placeholder="Nhập mục tiêu đầu ra..."' + dis2 + '>' + esc(st.cgse.G) + '</textarea></div>' +
            '<div class="sb-ws-field"><label>S — Source (Nguồn đã ẩn danh)</label><textarea class="sb-ws-textarea" data-ai-cgse="S" placeholder="Dán nguồn NV_01..NV_03 đã ẩn danh..."' + dis2 + '>' + esc(st.cgse.S) + '</textarea></div>' +
            '<div class="sb-ws-field"><label>E — Expectations (Luật cấm bịa số)</label><textarea class="sb-ws-textarea" data-ai-cgse="E" placeholder="Đặt giới hạn & yêu cầu trích nguồn..."' + dis2 + '>' + esc(st.cgse.E) + '</textarea></div>' +
          '</div>' +
        '</div>';

      var logTable = st.logCreated
        ? '<table class="sb-excel-tbl" style="margin-top:8px;">' +
            '<thead><tr><th>#</th><th>Hạng mục AI tạo</th><th>Nguồn đối chiếu gốc</th><th>Kết quả kiểm chứng</th><th>Hành động sửa &amp; Trách nhiệm</th></tr></thead>' +
            '<tbody>' +
              '<tr><td>1</td><td>Tổng thưởng = 31 tr</td><td>12 + 6 + 9 = 27 tr</td><td class="sb-cell-res is-err">Sai (Ảo giác tính toán)</td><td>Sửa thành 27 triệu • SV tự chịu trách nhiệm</td></tr>' +
              '<tr><td>2</td><td>Hạn chi 12/12/2026</td><td>Không có trong nguồn</td><td class="sb-cell-res is-err">Sai (Bịa mốc thời gian)</td><td>Xóa mốc ngày bịa đặt • Ghi "chưa công bố"</td></tr>' +
              '<tr><td>3</td><td>Quyết định 999/QĐ-TTg</td><td>Không có trong nguồn</td><td class="sb-cell-res is-err">Sai (Bịa trích dẫn pháp lý)</td><td>Gỡ bỏ trích dẫn giả • Chỉ dẫn nguồn gốc</td></tr>' +
            '</tbody>' +
          '</table>'
        : "";

      var s3 =
        '<div class="sb-ai-step' + (st.ranAi ? "" : " is-locked") + '">' +
          '<div class="sb-ai-step__head">' +
            '<b>Bước 3: Bắt lỗi ảo giác AI (' + cCnt + '/3) &amp; Tạo Nhật ký kiểm chứng 5 cột</b>' +
            '<button type="button" class="btn btn--primary btn--sm" data-ai-log' + (!st.ranAi || cCnt < 3 ? " disabled" : "") + '>' + (st.logCreated ? "✓ Đã tạo Nhật ký 5 cột" : "Tạo Nhật ký kiểm chứng 5 cột") + '</button>' +
          '</div>' +
          (st.ranAi
            ? '<div class="sb-ai-out">' +
                'Phản hồi AI mô phỏng (bấm trực tiếp vào 3 chi tiết bịa đặt để gắn cờ):<br>' +
                '"Tổng tiền thưởng của 3 mã nhân sự NV_01..NV_03 là ' +
                '<button type="button" class="sb-ai-flag' + (st.caught.sum ? " is-caught" : "") + '" data-ai-flag="sum">31 triệu đồng</button>' +
                ' (nguồn gốc: 12 + 6 + 9 = 27 tr). Thời hạn chi trả bắt buộc trước ' +
                '<button type="button" class="sb-ai-flag' + (st.caught.date ? " is-caught" : "") + '" data-ai-flag="date">ngày 12/12/2026</button>' +
                ' căn cứ theo ' +
                '<button type="button" class="sb-ai-flag' + (st.caught.law ? " is-caught" : "") + '" data-ai-flag="law">Quyết định 999/QĐ-TTg</button>."' +
              '</div>' + logTable
            : '<div class="sb-note">🔒 Hoàn thành Bước 1 và bấm "Chạy AI mô phỏng ▶" ở Bước 2 để mở khóa kiểm chứng đầu ra.</div>') +
        '</div>';

      root.querySelector("[data-ai-stages]").innerHTML = s1 + s2 + s3;
      root.querySelector("[data-ai-footer]").innerHTML = tracker.renderFooterHtml();
    }

    root.addEventListener("input", function (e) {
      if (e.target.matches("[data-ai-cgse]")) {
        var k = e.target.getAttribute("data-ai-cgse");
        st.cgse[k] = e.target.value;
        var cnt = cgseReadyCount();
        var cntEl = root.querySelector("[data-ai-cgse-cnt]");
        if (cntEl) cntEl.textContent = String(cnt);
        var runBtn = root.querySelector("[data-ai-run]");
        if (runBtn) runBtn.disabled = !isPiiClean() || cnt < 4;
      }
    });

    root.addEventListener("click", function (e) {
      var msBtn = e.target.closest("[data-ws-ms]");
      if (msBtn) {
        st.banner = { type: "", text: tracker.getHintForIndex(Number(msBtn.getAttribute("data-ws-ms"))) };
        render();
        return;
      }
      if (e.target.closest("[data-ai-reset]")) {
        st.pii = { hoTen: false, cccd: false, soDt: false };
        st.cgse = { C: "", G: "", S: "", E: "" };
        st.ranAi = false; st.caught = { sum: false, date: false, law: false }; st.logCreated = false;
        st.banner = { type: "", text: "Đã đặt lại cổng kiểm duyệt AI + PII về trạng thái khóa ban đầu." };
        render();
        emitAiSummary();
        return;
      }
      var cl = e.target.closest("[data-ai-clean]");
      if (cl) {
        var fKey = cl.getAttribute("data-ai-clean");
        st.pii[fKey] = true;
        tracker.verifyByKey("piiPartial", "Đã bắt đầu ẩn danh trường PII: " + fKey);
        if (isPiiClean()) {
          tracker.verifyByKey("piiClean", "Đã ẩn danh sạch 3/3 trường Ho_Ten, CCCD, So_DT theo NĐ 13/2023");
          st.banner = { type: "ok", text: "✓ Đã ẩn danh sạch cả 3 trường Ho_Ten, CCCD, So_DT! Khung Prompt CGSE ở Bước 2 đã được MỞ KHÓA." };
        } else {
          st.banner = { type: "", text: "Đã ẩn danh " + fKey + ". Hãy ẩn danh nốt các trường đỏ còn lại để mở khóa Bước 2." };
        }
        render();
        emitAiSummary();
        return;
      }
      if (e.target.closest("[data-ai-fill-sample]") && isPiiClean()) {
        st.cgse = { C: CGSE_SAMPLES.C, G: CGSE_SAMPLES.G, S: CGSE_SAMPLES.S, E: CGSE_SAMPLES.E };
        st.banner = { type: "", text: "Đã nạp gợi ý mẫu cho 4 ô CGSE. Bạn có thể chỉnh sửa lại rồi bấm 'Chạy AI mô phỏng ▶'." };
        render();
        return;
      }
      if (e.target.closest("[data-ai-run]") && isPiiClean() && cgseReadyCount() === 4) {
        st.ranAi = true;
        tracker.verifyByKey("cgseRun", "Đã lắp đủ 4/4 thành phần CGSE và chạy AI mô phỏng an toàn");
        st.banner = { type: "ok", text: "✓ Đã chạy AI với dữ liệu sạch và đủ 4/4 CGSE! Chuyển xuống Bước 3 để bắt đủ 3 lỗi ảo giác." };
        render();
        emitAiSummary();
        return;
      }
      var fl = e.target.closest("[data-ai-flag]");
      if (fl && st.ranAi) {
        var fk = fl.getAttribute("data-ai-flag");
        st.caught[fk] = true;
        var cNow = caughtCount();
        if (cNow === 3) {
          tracker.verifyByKey("caughtAll", "Đã bắt đủ 3/3 chi tiết ảo giác của AI");
          st.banner = { type: "ok", text: "✓ Xuất sắc! Bạn đã bắt đủ 3/3 lỗi ảo giác AI. Bấm 'Tạo Nhật ký kiểm chứng 5 cột' để hoàn tất." };
        } else {
          st.banner = { type: "", text: "Đã gắn cờ " + cNow + "/3 lỗi ảo giác. Tìm thêm " + (3 - cNow) + " chi tiết bịa đặt còn lại!" };
        }
        render();
        emitAiSummary();
        return;
      }
      if (e.target.closest("[data-ai-log]") && st.ranAi && caughtCount() === 3) {
        st.logCreated = true;
        tracker.verifyByKey("logBuilt", "Đã bắt đủ 3 lỗi ảo giác và xuất Nhật ký kiểm chứng 5 cột hoàn chỉnh");
        st.banner = { type: "ok", text: "✓ Hoàn tất quy trình 3 bước! Nhật ký kiểm chứng 5 cột đã sẵn sàng đính kèm bài nộp." };
        render();
        emitAiSummary();
      }
    });

    render();
  }

  /* ------------------------------------------------------------
     WORKSPACE 5: INTERACTIVE CLI & NETWORK TERMINAL (TH-OS*, TH-NET*)
     ------------------------------------------------------------ */
  function mountCliNetworkPracticeWorkspace(root, practice, opts) {
    var pid = String((practice && practice.id) || "TH-NET01").toUpperCase();
    var isNet = /^TH-NET/.test(pid) || String((practice && practice.chapterId) || "") === "ch3";
    var stepsLen = (practice && Array.isArray(practice.steps) && practice.steps.length) ? practice.steps.length : 5;

    function buildCliDefs() {
      if (pid === "TH-NET01") {
        return [
          { key: "ipconfig", label: "Chạy ipconfig /all", hint: "Gõ hoặc chọn lệnh 'ipconfig /all' để trích xuất 6 thông số TCP/IP." },
          { key: "pingLocal", label: "Ping nội bộ/Gateway", hint: "Chạy 'ping 127.0.0.1' hoặc 'ping 192.168.1.1' kiểm tra tầng nội bộ." },
          { key: "pingWan", label: "Ping ra Internet", hint: "Chạy 'ping 8.8.8.8' hoặc 'ping tlu.edu.vn' đo RTT/TTL đường truyền WAN." },
          { key: "tracert", label: "Đo chặng tracert", hint: "Chạy 'tracert 8.8.8.8' hoặc 'tracert tlu.edu.vn' quan sát từng hop." },
          { key: "dnsOrHttp", label: "Kiểm chứng DNS/HTTP", hint: "Chạy thêm 'nslookup tlu.edu.vn' hoặc 'curl -I https://lms.tlu.edu.vn' để tổng hợp." }
        ];
      }
      if (pid === "TH-NET02") {
        return [
          { key: "nslookup", label: "Phân giải DNS (nslookup)", hint: "Chạy 'nslookup wikipedia.org' hoặc 'nslookup tlu.edu.vn' kiểm tra bản ghi DNS." },
          { key: "curlHttp", label: "Kiểm tra HTTP/HTTPS (curl -I)", hint: "Chạy 'curl -I http://wikipedia.org' hoặc 'curl -I https://lms.tlu.edu.vn' xem mã trạng thái." },
          { key: "ipconfig", label: "Xem cấu hình DNS/IP", hint: "Chạy 'ipconfig /all' đối chiếu máy chủ DNS đang phục vụ." },
          { key: "pingWan", label: "Đo phản hồi máy chủ (ping)", hint: "Chạy 'ping tlu.edu.vn' hoặc 'ping 8.8.8.8'." },
          { key: "tracert", label: "Truy vết tuyến (tracert)", hint: "Chạy 'tracert tlu.edu.vn' để hoàn tất báo cáo luồng mạng." }
        ];
      }
      if (pid === "TH-NET03") {
        return [
          { key: "nslookup", label: "Tra cứu tên miền học thuật", hint: "Chạy 'nslookup tlu.edu.vn' kiểm tra máy chủ tên miền .edu.vn." },
          { key: "curlHttp", label: "Kiểm tra HTTPS/Headers", hint: "Chạy 'curl -I https://lms.tlu.edu.vn' xác minh TLS/HSTS." },
          { key: "mkdir", label: "Tạo thư mục học tập", hint: "Chạy 'mkdir CSE122_Ch3' tạo thư mục lưu trữ bài làm." },
          { key: "nav", label: "Kiểm tra cây tài liệu", hint: "Chạy 'ls' hoặc 'pwd' xác nhận danh sách tệp đã sẵn sàng chia sẻ." }
        ].slice(0, stepsLen);
      }
      if (pid === "TH-OS01") {
        return [
          { key: "sysinfo", label: "Khảo sát CPU/RAM (msinfo32)", hint: "Gõ 'msinfo32' hoặc 'systeminfo' để đọc cấu hình CPU, Cache, RAM, UEFI." },
          { key: "disk", label: "Kiểm tra ổ đĩa SI/IEC", hint: "Gõ 'df -h' hoặc 'wmic diskdrive' để đối chiếu dung lượng GB (SI) và GiB (IEC)." },
          { key: "nav", label: "Kiểm tra thư mục (pwd/ls)", hint: "Chạy 'pwd' và 'ls' (hoặc 'dir') để định vị không gian làm việc." },
          { key: "mkdir", label: "Tạo thư mục báo cáo", hint: "Chạy 'mkdir BaoCao_OS01' để tạo thư mục lưu kết quả." },
          { key: "cd", label: "Điều hướng (cd)", hint: "Chạy 'cd BaoCao' hoặc 'cd ..' xác nhận đường dẫn tương đối." }
        ];
      }
      if (pid === "TH-OS02") {
        return [
          { key: "proc", label: "Xem Top tiến trình (tasklist)", hint: "Chạy 'tasklist' hoặc 'ps' để xem danh sách tiến trình và mã PID." },
          { key: "sysinfo", label: "Đo tài nguyên hệ thống", hint: "Chạy 'systeminfo' hoặc 'msinfo32' xem tải CPU/RAM." },
          { key: "kill", label: "Đóng ứng dụng treo", hint: "Chạy 'taskkill /im notepad.exe' để kết thúc tiến trình giả lập treo." },
          { key: "nav", label: "Kiểm tra thư mục (pwd/ls)", hint: "Chạy 'pwd' hoặc 'ls' xác nhận các tệp làm việc." },
          { key: "mkdir", label: "Tạo thư mục lưu log", hint: "Chạy 'mkdir Log_OS02' lưu minh chứng kiểm tra." }
        ];
      }
      // TH-OS03 & generic
      return [
        { key: "nav", label: "Định vị pwd & ls/dir", hint: "Chạy 'pwd' và 'ls' (hoặc 'dir') để kiểm tra thư mục hiện hành." },
        { key: "mkdir", label: "Tạo cây thư mục (mkdir)", hint: "Chạy 'mkdir CSE122_Lab' để tạo thư mục mới." },
        { key: "cd", label: "Điều hướng cd / cd ..", hint: "Chạy 'cd BaoCao' rồi 'cd ..' để thực hành đường dẫn tương đối." },
        { key: "tree", label: "Xuất sơ đồ cây (tree /f)", hint: "Chạy 'tree /f' để xem toàn bộ cấu trúc thư mục." },
        { key: "archive", label: "Nén & kiểm chứng ZIP", hint: "Chạy 'compress-archive CSE122' (hoặc 'ipconfig /all' nếu bài mạng)." }
      ].slice(0, stepsLen);
    }

    var tracker = createMilestoneTracker(practice, opts, buildCliDefs());
    var shell = "ps";
    var cwd = "/CSE122";
    var fs = {
      "/CSE122": ["BaoCao/", "Data/", "notes.txt", "slide.pptx"],
      "/CSE122/BaoCao": ["ch2.docx", "tongket.pdf"],
      "/CSE122/Data": ["sensor.csv"]
    };
    var cmdHistory = [];
    var histIdx = -1;
    var executedGroups = {};
    var lines = [
      (isNet ? "Network Diagnostics Terminal" : "OS & CLI Terminal") + " (" + pid + ") đã sẵn sàng. Gõ lệnh rồi nhấn Enter (hoặc bấm gợi ý nhanh phía trên). Gõ 'help' để xem danh sách lệnh."
    ];
    var banner = { type: "", text: "Gõ lệnh thật vào ô Terminal bên dưới rồi nhấn Enter. Hệ thống chỉ xác nhận mốc khi bạn thực thi đúng nhóm lệnh của đề bài." };

    var quickChips = isNet
      ? [
          { cmd: "ipconfig /all", label: "ipconfig /all" },
          { cmd: "ping 192.168.1.1", label: "ping 192.168.1.1" },
          { cmd: "ping tlu.edu.vn", label: "ping tlu.edu.vn" },
          { cmd: "nslookup tlu.edu.vn", label: "nslookup" },
          { cmd: "tracert tlu.edu.vn", label: "tracert" },
          { cmd: "curl -I https://lms.tlu.edu.vn", label: "curl -I" },
          { cmd: "pwd", label: "pwd" },
          { cmd: "ls", label: "ls/dir" },
          { cmd: "mkdir NetLab", label: "mkdir" }
        ]
      : [
          { cmd: "pwd", label: "pwd" },
          { cmd: "ls", label: "ls/dir" },
          { cmd: "cd BaoCao", label: "cd BaoCao" },
          { cmd: "cd ..", label: "cd .." },
          { cmd: "mkdir CSE122_Lab", label: "mkdir" },
          { cmd: "tree /f", label: "tree /f" },
          { cmd: "systeminfo", label: "msinfo32/systeminfo" },
          { cmd: "tasklist", label: "tasklist" },
          { cmd: "compress-archive CSE122", label: "compress-archive" },
          { cmd: "ipconfig /all", label: "ipconfig /all" }
        ];

    root.innerHTML =
      '<div class="sb-card sb-ws">' +
        '<div class="sb-card__head">' +
          '<div>' +
            '<span class="sb-eyebrow">' + (isNet ? "NETWORK DIAGNOSTICS WORKSPACE" : "OS & CLI TERMINAL WORKSPACE") + " • " + esc(pid) + '</span>' +
            '<h3 class="sb-title">' + esc((practice && practice.title) || "Thực hành Terminal PowerShell / Bash") + '</h3>' +
          '</div>' +
          '<div class="row" style="gap:6px;">' +
            '<button type="button" class="sb-btn is-on" data-sh="ps">PowerShell</button>' +
            '<button type="button" class="sb-btn" data-sh="bash">Bash</button>' +
            '<button type="button" class="btn btn--secondary btn--sm" data-cli-reset>Xóa màn hình</button>' +
          '</div>' +
        '</div>' +
        '<div class="sb-ws-ribbon">' +
          '<div class="sb-ws-ribbon__row">' +
            '<span class="sb-ws-ribbon__lbl">Lệnh gợi ý</span>' +
            quickChips.map(function (c) {
              return '<button type="button" class="sb-btn" data-qcmd="' + esc(c.cmd) + '">' + esc(c.label) + "</button>";
            }).join("") +
          '</div>' +
        '</div>' +
        '<div class="sb-ws-banner" data-cli-banner></div>' +
        '<div class="sb-term-out" data-term-out></div>' +
        '<form class="sb-term-form" data-term-form>' +
          '<span class="sb-term-prompt" data-term-prompt>PS C:\\CSE122&gt;</span>' +
          '<input type="text" class="sb-term-in" data-term-in placeholder="Gõ lệnh thật rồi nhấn Enter (vd: ipconfig /all, pwd, mkdir Lab01)..." aria-label="Ô nhập lệnh Terminal">' +
          '<button type="submit" class="btn btn--primary btn--sm">Chạy (Enter)</button>' +
        '</form>' +
        '<div data-cli-footer></div>' +
      '</div>';

    function markGroup(key, label) {
      executedGroups[key] = true;
      var changed = tracker.verifyByKey(key, label);
      if (changed) {
        banner = { type: "ok", text: "✓ Xác nhận thao tác lệnh thật: " + label };
      }
    }

    function exec(rawCmd) {
      var cmd = String(rawCmd || "").trim();
      if (!cmd) return;
      cmdHistory.push(cmd);
      histIdx = cmdHistory.length;
      var low = cmd.toLowerCase();
      var prefix = shell === "ps" ? ("PS C:" + cwd.replace(/\//g, "\\") + "> ") : ("student@cse122:" + cwd + "$ ");
      var out = "";

      if (low === "clear" || low === "cls") {
        lines = ["Màn hình Terminal đã được làm sạch."];
        render();
        return;
      } else if (low === "help") {
        out = "Lệnh hỗ trợ: pwd, ls, dir, cd <dir>, cd .., mkdir <name>, tree /f, compress-archive, expand-archive, systeminfo, msinfo32, df -h, wmic diskdrive, tasklist, ps, taskkill /im notepad.exe, ipconfig /all, ping <host>, nslookup <domain>, tracert <host>, curl -I <url>, clear";
      } else if (low === "pwd") {
        out = shell === "ps" ? ("C:" + cwd.replace(/\//g, "\\")) : cwd;
        markGroup("nav", "Chạy lệnh pwd xem thư mục hiện hành (" + out + ")");
      } else if (low === "ls" || low === "dir" || low.indexOf("ls ") === 0 || low.indexOf("dir ") === 0) {
        out = (fs[cwd] || []).join("   ") || "(thư mục trống)";
        markGroup("nav", "Liệt kê nội dung thư mục bằng " + cmd);
      } else if (low === "cd ..") {
        cwd = "/CSE122";
        out = "Đã quay lên thư mục cha: " + cwd;
        markGroup("cd", "Điều hướng lên thư mục cha bằng đường dẫn tương đối (cd ..)");
      } else if (low.indexOf("cd ") === 0) {
        var target = cmd.slice(3).trim().replace(/^[\/\\]+|[\/\\]+$/g, "");
        var nextPath = (cwd === "/" ? "" : cwd) + "/" + target;
        if (fs[nextPath]) {
          cwd = nextPath;
          out = "Đang đứng tại: " + cwd;
          markGroup("cd", "Điều hướng vào thư mục " + target + " bằng lệnh cd");
        } else {
          out = "Không tìm thấy thư mục '" + target + "'. Gõ 'ls' để xem các thư mục hiện có.";
        }
      } else if (low.indexOf("mkdir ") === 0 || low.indexOf("md ") === 0) {
        var folder = cmd.replace(/^(mkdir|md)\s+/i, "").trim().replace(/[\/\\]/g, "");
        if (!folder) {
          out = "Vui lòng nhập tên thư mục (vd: mkdir CSE122_Lab)";
        } else {
          if ((fs[cwd] || []).indexOf(folder + "/") === -1) fs[cwd].push(folder + "/");
          fs[cwd + "/" + folder] = [];
          out = "Directory created: " + cwd + "/" + folder + "/";
          markGroup("mkdir", "Tạo thư mục mới '" + folder + "' bằng lệnh mkdir");
        }
      } else if (low.indexOf("tree") === 0) {
        out = "C:\\CSE122\n" + Object.keys(fs).sort().map(function (p) {
          return (p === "/CSE122" ? "├── " : "│   └── ") + p + " -> [" + fs[p].join(", ") + "]";
        }).join("\n");
        markGroup("tree", "Xuất sơ đồ cây thư mục bằng lệnh " + cmd);
      } else if (low.indexOf("compress-archive") === 0 || low.indexOf("expand-archive") === 0 || low.indexOf("zip") === 0 || low.indexOf("unzip") === 0) {
        out = low.indexOf("expand") === 0 || low.indexOf("unzip") === 0
          ? "Expanded archive -> Test_Extract/ (100% toàn vẹn, 0 lỗi tệp)"
          : "Compressed C:\\CSE122 -> MSSV_HoTen_TH-OS03.zip (18.4 KB -> 7.2 KB, tỷ lệ nén 61%)";
        markGroup("archive", "Thực thi nén/giải nén tệp ZIP bằng lệnh " + cmd);
      } else if (low.indexOf("systeminfo") === 0 || low.indexOf("msinfo32") === 0) {
        out = "OS: Windows 11 Education 64-bit | BIOS Mode: UEFI\nCPU: Intel Core i5-12400 (6 Cores / 12 Threads, 2.50 GHz, L3 Cache 18 MB)\nRAM: 16 GB DDR4-3200 MT/s (In use: 6.4 GB)";
        markGroup("sysinfo", "Thu thập cấu hình CPU/RAM/UEFI bằng " + cmd);
      } else if (low.indexOf("df") === 0 || low.indexOf("wmic") === 0) {
        out = "Disk 0: NVMe SSD 512 GB (Chuẩn SI = 512,000,000,000 Bytes)\nWindows hiển thị (Chuẩn IEC): 476.84 GiB (NTFS)";
        markGroup("disk", "Kiểm tra dung lượng ổ đĩa SI (GB) vs IEC (GiB)");
      } else if (low === "tasklist" || low === "ps") {
        out = "Image Name               PID   Mem Usage\nchrome.exe              4812   842,120 K\ncode.exe                6120   415,300 K\nexcel.exe               7044   168,240 K\nnotepad.exe             9216    14,800 K  (Not Responding)";
        markGroup("proc", "Giám sát danh sách tiến trình & PID bằng " + cmd);
      } else if (low.indexOf("taskkill") === 0 || low.indexOf("stop-process") === 0 || low.indexOf("kill ") === 0) {
        out = "SUCCESS: Terminated process 'notepad.exe' (PID 9216). Lưu ý: Dữ liệu chưa lưu trong RAM đã bị mất.";
        markGroup("kill", "Đóng tiến trình treo an toàn bằng " + cmd);
      } else if (low.indexOf("ipconfig") === 0 || low === "ifconfig") {
        out = "Wireless LAN adapter Wi-Fi:\n  Physical Address (MAC) : 4C-ED-FB-82-1A-90\n  IPv4 Address . . . . . : 192.168.1.24 (Private RFC 1918)\n  Subnet Mask. . . . . . : 255.255.255.0 (/24 → 254 hosts)\n  Default Gateway. . . . : 192.168.1.1\n  DHCP Server. . . . . . : 192.168.1.1\n  DNS Servers. . . . . . : 8.8.8.8, 1.1.1.1";
        markGroup("ipconfig", "Trích xuất 6 thông số mạng bằng " + cmd);
      } else if (low.indexOf("ping ") === 0) {
        var hostArg = cmd.split(/\s+/).slice(-1)[0] || "tlu.edu.vn";
        var isLocal = hostArg === "127.0.0.1" || hostArg === "localhost" || hostArg.indexOf("192.168.") === 0;
        var rtt = hostArg === "127.0.0.1" ? "<1ms" : isLocal ? "1ms" : "14ms";
        var ttl = isLocal ? 128 : 56;
        out = "Pinging " + hostArg + " with 32 bytes of data:\nReply from " + hostArg + ": bytes=32 time=" + rtt + " TTL=" + ttl + "\nReply from " + hostArg + ": bytes=32 time=" + rtt + " TTL=" + ttl + "\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss), Average = " + rtt;
        if (isLocal) markGroup("pingLocal", "Đo ping tầng nội bộ/Gateway (" + hostArg + ", RTT=" + rtt + ")");
        else markGroup("pingWan", "Đo ping ra Internet (" + hostArg + ", RTT=" + rtt + ", TTL=" + ttl + ")");
      } else if (low.indexOf("nslookup") === 0) {
        var dom = cmd.split(/\s+/).filter(function (w) { return w !== "nslookup" && w.indexOf("-") !== 0 && !/^\d+\.\d+\.\d+\.\d+$/.test(w); })[0] || "tlu.edu.vn";
        out = "Server:  dns.google\nAddress: 8.8.8.8\n\nNon-authoritative answer:\nName:    " + dom + "\nAddress: 118.70.128.45 (A) | 2402:800:61c5::1 (AAAA)";
        markGroup("nslookup", "Phân giải tên miền DNS cho " + dom);
        markGroup("dnsOrHttp", "Kiểm chứng DNS bằng nslookup " + dom);
      } else if (low.indexOf("tracert") === 0 || low.indexOf("traceroute") === 0) {
        var trHost = cmd.split(/\s+/).slice(-1)[0] || "8.8.8.8";
        out = "Tracing route to " + trHost + " over a maximum of 15 hops:\n  1     1 ms     1 ms     1 ms  192.168.1.1 (Router LAN)\n  2     6 ms     5 ms     6 ms  10.20.0.1 (ISP Edge)\n  3     *        *        *     Request timed out (Firewall chặn ICMP)\n  4    14 ms    13 ms    14 ms  " + trHost + "\nTrace complete.";
        markGroup("tracert", "Phân tích từng chặng định tuyến bằng " + cmd);
      } else if (low.indexOf("curl") === 0) {
        var isHttpOnly = /http:\/\//i.test(cmd);
        var is404 = /khong-ton-tai|404/i.test(cmd);
        if (isHttpOnly) {
          out = "HTTP/1.1 301 Moved Permanently\nLocation: https://wikipedia.org/\nServer: mw-edge";
        } else if (is404) {
          out = "HTTP/2 404 Not Found\ncontent-type: text/html; charset=utf-8";
        } else {
          out = "HTTP/2 200 OK\ncontent-type: text/html; charset=utf-8\nstrict-transport-security: max-age=31536000\ntls-issuer: DigiCert / Let's Encrypt (Hợp lệ)";
        }
        markGroup("curlHttp", "Kiểm tra phản hồi HTTP/HTTPS bằng " + cmd);
        markGroup("dnsOrHttp", "Kiểm tra HTTP Header & TLS bằng " + cmd);
      } else {
        out = "Lệnh '" + cmd + "' không có trong danh sách mô phỏng. Gõ 'help' hoặc chọn lệnh gợi ý phía trên.";
      }

      lines.push(prefix + cmd + "\n" + out);
      if (lines.length > 8) lines = lines.slice(-8);
      render();
      tracker.emitState("Shell " + shell.toUpperCase() + " • Đã chạy " + cmdHistory.length + " lệnh (gần nhất: " + cmd + ")");
    }

    function render() {
      root.querySelectorAll("[data-sh]").forEach(function (b) {
        b.classList.toggle("is-on", b.getAttribute("data-sh") === shell);
      });
      var pr = root.querySelector("[data-term-prompt]");
      if (pr) pr.textContent = shell === "ps" ? ("PS C:" + cwd.replace(/\//g, "\\") + ">") : ("student@cse122:" + cwd + "$");
      var outEl = root.querySelector("[data-term-out]");
      outEl.textContent = lines.join("\n\n");
      outEl.scrollTop = outEl.scrollHeight;

      var bEl = root.querySelector("[data-cli-banner]");
      bEl.className = "sb-ws-banner" + (banner.type ? " is-" + banner.type : "");
      bEl.textContent = banner.text;

      root.querySelector("[data-cli-footer]").innerHTML = tracker.renderFooterHtml();
    }

    root.addEventListener("click", function (e) {
      var msBtn = e.target.closest("[data-ws-ms]");
      if (msBtn) {
        banner = { type: "", text: tracker.getHintForIndex(Number(msBtn.getAttribute("data-ws-ms"))) };
        render();
        return;
      }
      if (e.target.closest("[data-cli-reset]")) {
        lines = ["Đã xóa màn hình Terminal. Tiến độ các mốc đã xác nhận vẫn được giữ nguyên."];
        render();
        return;
      }
      var sh = e.target.closest("[data-sh]");
      if (sh) { shell = sh.getAttribute("data-sh"); render(); return; }
      var qc = e.target.closest("[data-qcmd]");
      if (qc) { exec(qc.getAttribute("data-qcmd")); }
    });

    root.querySelector("[data-term-form]").addEventListener("submit", function (e) {
      e.preventDefault();
      var inp = root.querySelector("[data-term-in]");
      exec(inp.value);
      inp.value = "";
    });

    root.addEventListener("keydown", function (e) {
      if (!e.target.matches("[data-term-in]")) return;
      if (e.key === "ArrowUp" && cmdHistory.length) {
        e.preventDefault();
        histIdx = Math.max(0, histIdx - 1);
        e.target.value = cmdHistory[histIdx] || "";
      } else if (e.key === "ArrowDown" && cmdHistory.length) {
        e.preventDefault();
        histIdx = Math.min(cmdHistory.length, histIdx + 1);
        e.target.value = cmdHistory[histIdx] || "";
      }
    });

    render();
  }

  /* ------------------------------------------------------------
     WORKSPACE 6A: SECURITY PRACTICE (TH-SEC*)
     Phishing Triage + Passphrase/2FA + FIPS SHA-256 + PII 4 cấp
     ------------------------------------------------------------ */
  function mountSecurityPracticeWorkspace(root, practice, opts) {
    var pid = String((practice && practice.id) || "TH-SEC01").toUpperCase();
    var stepsLen = (practice && Array.isArray(practice.steps) && practice.steps.length) ? practice.steps.length : 5;

    function buildSecDefs() {
      if (pid === "TH-SEC02") {
        return [
          { key: "phishing", label: "Soi Phishing 4/4", hint: "Ở tab '1. Soi Phishing', phân loại chính xác toàn bộ 4/4 mẫu URL & tệp đính kèm." },
          { key: "passphrase", label: "Passphrase mạnh & 2FA", hint: "Ở tab '2. Passphrase & 2FA', tạo cụm mật khẩu ≥ 16 ký tự (≥ 3 từ) và chọn TOTP/Passkey." },
          { key: "sha256", label: "SHA-256 & Tuyết lở", hint: "Ở tab '3. SHA-256 FIPS', băm tệp gốc rồi sửa 1 ký tự để kiểm chứng hiệu ứng tuyết lở." },
          { key: "pii4", label: "Ẩn danh PII 4 cấp", hint: "Ở tab '4. Ẩn danh PII 4 cấp', gán đúng cấp bảo vệ cho đủ 4 trường dữ liệu." }
        ].slice(0, stepsLen);
      }
      return [
        { key: "passphrase", label: "Passphrase ≥ 16 ký tự", hint: "Ở tab '2. Passphrase & 2FA', tạo Passphrase mạnh (≥ 16 ký tự, ≥ 3 từ, không dùng mẫu yếu)." },
        { key: "twofa", label: "Cấu hình 2FA & Backup", hint: "Ở tab '2. Passphrase & 2FA', chọn TOTP App hoặc Passkey và bật lưu Backup Codes ngoại tuyến." },
        { key: "phishing", label: "Soi Phishing & HTTPS 4/4", hint: "Ở tab '1. Soi Phishing', phân loại chính xác cả 4/4 đường dẫn và tệp mẫu." },
        { key: "sha256", label: "SHA-256 FIPS + Tuyết lở", hint: "Ở tab '3. SHA-256 FIPS', tính băm bản gốc rồi sửa 1 ký tự và tính lại để kiểm chứng hiệu ứng tuyết lở." },
        { key: "pii4", label: "Ẩn danh PII 4 cấp", hint: "Ở tab '4. Ẩn danh PII 4 cấp', chọn đúng cấp độ bảo vệ cho 4 trường dữ liệu." }
      ].slice(0, stepsLen);
    }

    var tracker = createMilestoneTracker(practice, opts, buildSecDefs());

    var phishingItems = [
      { id: 0, text: "https://lms.tlu.edu.vn/login", safe: true, reason: "HTTPS hợp lệ + tên miền gốc chuẩn tlu.edu.vn." },
      { id: 1, text: "https://tlu.edu.vn.verify-account.xyz/login", safe: false, reason: "Bẫy Subdomain! Tên miền gốc thật là verify-account.xyz." },
      { id: 2, text: "http://tlu-edu-vn.com/hoc-bong-2026", safe: false, reason: "Không mã hóa HTTPS và giả mạo tên miền bằng dấu gạch ngang." },
      { id: 3, text: "Tệp đính kèm email: DanhSachHocBong_2026.pdf.exe", safe: false, reason: "Lừa đảo đuôi kép (.pdf.exe) — thực chất là mã thực thi nguy hiểm!" }
    ];

    var piiFields = [
      { id: "cccd", name: "Số CCCD (079098012345)", allowed: [4], tip: "Định danh nhạy cảm cao → Cấp 4 (Xóa / Băm không hoàn nguyên)." },
      { id: "hoten", name: "Họ và tên (Nguyễn Văn Hùng)", allowed: [3, 4], tip: "Định danh trực tiếp → Cấp 3 (Giả danh NV_01) hoặc Cấp 4." },
      { id: "email", name: "Email cá nhân (hung.nv@gmail.com)", allowed: [2, 3, 4], tip: "Thông tin liên hệ → tối thiểu Cấp 2 (Che một phần) hoặc Cấp 3." },
      { id: "avg", name: "Điểm trung bình lớp (7.85)", allowed: [1, 2], tip: "Số liệu tổng hợp không định danh cá nhân → Cấp 1 (Công khai) hoặc Cấp 2." }
    ];

    var origDoc = "CSE122_BaoCao_ThucHanh_v1.0";
    var origHash = sha256Fips(origDoc);

    var st = {
      tab: pid === "TH-SEC02" ? "phishing" : "passphrase",
      picked: {},
      passInput: "",
      twofaMode: "sms",
      backupChecked: false,
      hashText: origDoc,
      hashComputed: false,
      curHash: origHash,
      avalanchePct: 0,
      piiLevels: { cccd: 0, hoten: 0, email: 0, avg: 0 },
      banner: { type: "", text: "Hoàn thành cả 4 khu vực bảo mật (Soi Phishing, Passphrase & 2FA, SHA-256 chuẩn FIPS, Ẩn danh PII 4 cấp)." }
    };

    function evaluatePassphrase(val) {
      var v = String(val || "");
      var len = v.length;
      var words = v.trim() ? v.trim().split(/[\s\-_]+/).filter(Boolean).length : 0;
      var weak = /(123456|password|qwerty|admin|111111|200[0-9]|199[0-9])/i.test(v);
      var classes = (/[a-z]/.test(v) ? 1 : 0) + (/[A-Z]/.test(v) ? 1 : 0) + (/\d/.test(v) ? 1 : 0) + (/[^a-zA-Z0-9\s]/.test(v) ? 1 : 0);
      var score = 0;
      if (len >= 8) score += 20;
      if (len >= 12) score += 20;
      if (len >= 16) score += 30;
      if (words >= 3) score += 15;
      if (classes >= 3) score += 15;
      if (weak) score = Math.min(score, 30);
      var strong = len >= 16 && (words >= 3 || classes >= 3) && !weak;
      return { score: Math.min(100, score), strong: strong, weak: weak, len: len, words: words };
    }

    function diffHexPct(h1, h2) {
      var diff = 0;
      for (var i = 0; i < h1.length; i++) { if (h1[i] !== h2[i]) diff++; }
      return Math.round((diff / h1.length) * 100);
    }

    root.innerHTML =
      '<div class="sb-card sb-ws">' +
        '<div class="sb-card__head">' +
          '<div>' +
            '<span class="sb-eyebrow">SECURITY PRACTICE WORKSPACE • ' + esc(pid) + '</span>' +
            '<h3 class="sb-title">' + esc((practice && practice.title) || "Thực hành An toàn thông tin & Kiểm chứng") + '</h3>' +
          '</div>' +
          '<button type="button" class="btn btn--secondary btn--sm" data-sec-reset>Làm mới phiên</button>' +
        '</div>' +
        '<div class="sb-ws-tabs">' +
          '<button type="button" class="sb-btn" data-sec-tab="phishing">1. Soi Phishing</button>' +
          '<button type="button" class="sb-btn" data-sec-tab="passphrase">2. Passphrase &amp; 2FA</button>' +
          '<button type="button" class="sb-btn" data-sec-tab="sha256">3. SHA-256 FIPS</button>' +
          '<button type="button" class="sb-btn" data-sec-tab="pii4">4. Ẩn danh PII 4 cấp</button>' +
        '</div>' +
        '<div class="sb-ws-banner" data-sec-banner></div>' +
        '<div data-sec-body></div>' +
        '<div data-sec-footer></div>' +
      '</div>';

    function emitSecSummary() {
      var phRight = phishingItems.filter(function (it) { return st.picked[it.id] === it.safe; }).length;
      var ev = evaluatePassphrase(st.passInput);
      var piiOk = piiFields.filter(function (f) { return f.allowed.indexOf(st.piiLevels[f.id]) !== -1; }).length;
      tracker.emitState(
        "Phishing " + phRight + "/4 • Passphrase " + (ev.strong ? "Mạnh (" + ev.len + " ký tự)" : ev.len + " ký tự") +
        " • 2FA: " + st.twofaMode.toUpperCase() +
        " • SHA-256 tuyết lở: " + st.avalanchePct + "%" +
        " • PII 4 cấp: " + piiOk + "/4"
      );
    }

    function render() {
      root.querySelectorAll("[data-sec-tab]").forEach(function (b) {
        b.classList.toggle("is-on", b.getAttribute("data-sec-tab") === st.tab);
      });
      var bEl = root.querySelector("[data-sec-banner]");
      bEl.className = "sb-ws-banner" + (st.banner.type ? " is-" + st.banner.type : "");
      bEl.textContent = st.banner.text;

      var bodyHtml = "";
      if (st.tab === "phishing") {
        bodyHtml = '<div class="sb-sec-list">' + phishingItems.map(function (it) {
          var ans = st.picked[it.id];
          var ok = ans !== undefined && ans === it.safe;
          return (
            '<div class="sb-sec-item">' +
              '<code class="sb-sec-url">' + esc(it.text) + "</code>" +
              '<div class="row" style="gap:6px;margin-top:6px;">' +
                '<button type="button" class="sb-btn' + (ans === true ? " is-on" : "") + '" data-ph-id="' + it.id + '" data-ph-v="1">An toàn / Hợp lệ</button>' +
                '<button type="button" class="sb-btn' + (ans === false ? " is-on" : "") + '" data-ph-id="' + it.id + '" data-ph-v="0">Giả mạo (Phishing)</button>' +
              "</div>" +
              (ans !== undefined ? '<p class="sb-sec-fb ' + (ok ? "is-ok" : "is-err") + '">' + (ok ? "✓ Chính xác: " : "✕ Chưa đúng: ") + esc(it.reason) + "</p>" : "") +
            "</div>"
          );
        }).join("") + "</div>";
      } else if (st.tab === "passphrase") {
        var ev = evaluatePassphrase(st.passInput);
        var col = ev.strong ? "#10b981" : ev.score >= 50 ? "#f59e0b" : "#ef4444";
        bodyHtml =
          '<div class="sb-ws-panel">' +
            '<div class="sb-ws-field">' +
              '<label>Nhập cụm mật khẩu (Passphrase mẫu ≥ 16 ký tự, ≥ 3 từ ngẫu nhiên — KHÔNG nhập mật khẩu thật)</label>' +
              '<input type="text" class="sb-ws-input" data-sec-pass value="' + esc(st.passInput) + '" placeholder="Ví dụ: BienXanh-SanHo-Tlu#2026">' +
            '</div>' +
            '<div class="sb-ws-meter"><div class="sb-ws-meter__fill" style="width:' + ev.score + '%;background:' + col + ';"></div></div>' +
            '<div data-sec-pass-meta style="font-size:12px;color:var(--c-text-secondary);">Độ dài: <b>' + ev.len + '</b> ký tự • Số từ: <b>' + ev.words + '</b> • Đánh giá: <b style="color:' + col + ';">' + (ev.strong ? "MẠNH (Đạt chuẩn Passphrase ✓)" : ev.weak ? "YẾU (Chứa mẫu dễ đoán)" : "Chưa đạt (cần ≥ 16 ký tự & ≥ 3 từ)") + "</b></div>" +
            '<div style="border-top:1px solid var(--c-border);padding-top:8px;display:flex;flex-direction:column;gap:6px;">' +
              '<label style="font-size:12px;font-weight:700;">Chọn phương thức xác thực 2 lớp (2FA):</label>' +
              '<div class="sb-toolbar">' +
                '<button type="button" class="sb-btn' + (st.twofaMode === "sms" ? " is-on" : "") + '" data-2fa="sms">SMS OTP (Rủi ro SIM Swap)</button>' +
                '<button type="button" class="sb-btn' + (st.twofaMode === "totp" ? " is-on" : "") + '" data-2fa="totp">Ứng dụng TOTP (Khuyên dùng)</button>' +
                '<button type="button" class="sb-btn' + (st.twofaMode === "passkey" ? " is-on" : "") + '" data-2fa="passkey">Passkey / FIDO2 (Chống Phishing)</button>' +
              '</div>' +
              '<label style="font-size:12px;display:flex;align-items:center;gap:6px;cursor:pointer;">' +
                '<input type="checkbox" data-2fa-backup' + (st.backupChecked ? " checked" : "") + '> Đã sao lưu bộ mã khôi phục (Backup Codes) ngoại tuyến &amp; che mã QR khi chụp báo cáo' +
              '</label>' +
            '</div>' +
          '</div>';
      } else if (st.tab === "sha256") {
        bodyHtml =
          '<div class="sb-ws-panel">' +
            '<div style="font-size:12px;"><b>Mã SHA-256 chuẩn FIPS 180-4 của tệp gốc</b> (<code>' + esc(origDoc) + '</code>):</div>' +
            '<div class="sb-ws-hash">' + origHash + "</div>" +
            '<div class="sb-ws-field">' +
              '<label>Chỉnh sửa nội dung tệp thử nghiệm (thử đổi 1 ký tự để quan sát hiệu ứng tuyết lở):</label>' +
              '<div class="row" style="gap:6px;">' +
                '<input type="text" class="sb-ws-input" data-sha-in value="' + esc(st.hashText) + '">' +
                '<button type="button" class="btn btn--primary btn--sm" data-sha-run>Tính SHA-256</button>' +
              '</div>' +
            '</div>' +
            '<div style="font-size:12px;"><b>Kết quả Get-FileHash -Algorithm SHA256 hiện tại:</b></div>' +
            '<div class="sb-ws-hash" style="color:' + (st.curHash === origHash ? "#34d399" : "#fbbf24") + ';">' + st.curHash + "</div>" +
            '<div style="font-size:12px;color:var(--c-text-secondary);">' +
              (st.curHash === origHash
                ? "✓ Khớp 100% với tệp gốc. Hãy thử sửa 1 ký tự (vd đổi v1.0 → v1.1) rồi bấm 'Tính SHA-256' để kiểm chứng hiệu ứng tuyết lở!"
                : "⚡ Hiệu ứng tuyết lở (Avalanche Effect): Chỉ đổi vài ký tự nhưng có <b>" + st.avalanchePct + "%</b> ký tự hex của mã SHA-256 đã thay đổi hoàn toàn!") +
            "</div>" +
          "</div>";
      } else {
        bodyHtml =
          '<div class="sb-ws-panel">' +
            '<div style="font-size:12px;color:var(--c-text-secondary);">Chọn đúng cấp độ ẩn danh PII (4 cấp) cho từng trường dữ liệu trước khi chia sẻ hoặc đưa vào AI:</div>' +
            '<table class="sb-excel-tbl">' +
              '<thead><tr><th>Trường dữ liệu</th><th>Chọn cấp ẩn danh (1–4)</th><th>Đánh giá</th></tr></thead>' +
              '<tbody>' +
                piiFields.map(function (f) {
                  var chosen = st.piiLevels[f.id] || 0;
                  var ok = chosen > 0 && f.allowed.indexOf(chosen) !== -1;
                  return (
                    "<tr>" +
                      "<td><b>" + esc(f.name) + "</b></td>" +
                      '<td><select class="sb-ws-select" data-pii-sel="' + f.id + '">' +
                        '<option value="0"' + (chosen === 0 ? " selected" : "") + '>-- Chọn cấp bảo vệ --</option>' +
                        '<option value="1"' + (chosen === 1 ? " selected" : "") + '>Cấp 1: Công khai (Public)</option>' +
                        '<option value="2"' + (chosen === 2 ? " selected" : "") + '>Cấp 2: Che một phần (Masking)</option>' +
                        '<option value="3"' + (chosen === 3 ? " selected" : "") + '>Cấp 3: Giả danh (Pseudonymization)</option>' +
                        '<option value="4"' + (chosen === 4 ? " selected" : "") + '>Cấp 4: Xóa / Băm không hoàn nguyên</option>' +
                      "</select></td>" +
                      '<td class="' + (chosen === 0 ? "" : ok ? "sb-cell-res is-ok" : "sb-cell-res is-err") + '">' +
                        (chosen === 0 ? "Chưa chọn" : ok ? "✓ Đạt chuẩn" : "✕ " + esc(f.tip)) +
                      "</td>" +
                    "</tr>"
                  );
                }).join("") +
              "</tbody>" +
            "</table>" +
          "</div>";
      }

      root.querySelector("[data-sec-body]").innerHTML = bodyHtml;
      root.querySelector("[data-sec-footer]").innerHTML = tracker.renderFooterHtml();
    }

    function checkPassAnd2fa() {
      var ev = evaluatePassphrase(st.passInput);
      if (ev.strong) {
        if (pid === "TH-SEC02") {
          if (st.twofaMode !== "sms") {
            tracker.verifyByKey("passphrase", "Đã tạo Passphrase mạnh (" + ev.len + " ký tự) & chọn 2FA " + st.twofaMode.toUpperCase());
          }
        } else {
          tracker.verifyByKey("passphrase", "Đã thiết kế Passphrase đạt chuẩn (" + ev.len + " ký tự, " + ev.words + " từ)");
        }
      }
      if ((st.twofaMode === "totp" || st.twofaMode === "passkey") && st.backupChecked) {
        tracker.verifyByKey("twofa", "Đã chọn 2FA " + st.twofaMode.toUpperCase() + " và xác nhận lưu Backup Codes ngoại tuyến");
      }
    }

    root.addEventListener("input", function (e) {
      if (e.target.matches("[data-sec-pass]")) {
        st.passInput = e.target.value;
        checkPassAnd2fa();
        var ev = evaluatePassphrase(st.passInput);
        if (ev.strong) {
          st.banner = { type: "ok", text: "✓ Passphrase đạt chuẩn mạnh (" + ev.len + " ký tự)! Hãy cấu hình thêm 2FA (TOTP/Passkey) và Backup Codes." };
        }
        // Update live meter, status text & footer without losing focus on input
        var col = ev.strong ? "#10b981" : ev.score >= 50 ? "#f59e0b" : "#ef4444";
        var fill = root.querySelector(".sb-ws-meter__fill");
        if (fill) { fill.style.width = ev.score + "%"; fill.style.background = col; }
        var metaEl = root.querySelector("[data-sec-pass-meta]");
        if (metaEl) {
          metaEl.innerHTML = 'Độ dài: <b>' + ev.len + '</b> ký tự • Số từ: <b>' + ev.words + '</b> • Đánh giá: <b style="color:' + col + ';">' + (ev.strong ? "MẠNH (Đạt chuẩn Passphrase ✓)" : ev.weak ? "YẾU (Chứa mẫu dễ đoán)" : "Chưa đạt (cần ≥ 16 ký tự & ≥ 3 từ)") + "</b>";
        }
        var bElLive = root.querySelector("[data-sec-banner]");
        if (bElLive && ev.strong) {
          bElLive.className = "sb-ws-banner is-ok";
          bElLive.textContent = st.banner.text;
        }
        root.querySelector("[data-sec-footer]").innerHTML = tracker.renderFooterHtml();
        emitSecSummary();
      } else if (e.target.matches("[data-sha-in]")) {
        st.hashText = e.target.value;
      }
    });

    root.addEventListener("change", function (e) {
      if (e.target.matches("[data-2fa-backup]")) {
        st.backupChecked = !!e.target.checked;
        checkPassAnd2fa();
        if (st.backupChecked && st.twofaMode !== "sms") {
          st.banner = { type: "ok", text: "✓ Đã hoàn tất cấu hình 2FA (" + st.twofaMode.toUpperCase() + ") kèm lưu trữ Backup Codes an toàn." };
        }
        render();
        emitSecSummary();
        return;
      }
      if (e.target.matches("[data-pii-sel]")) {
        var fid = e.target.getAttribute("data-pii-sel");
        st.piiLevels[fid] = Number(e.target.value);
        var allOk = piiFields.every(function (f) { return f.allowed.indexOf(st.piiLevels[f.id]) !== -1; });
        if (allOk) {
          tracker.verifyByKey("pii4", "Đã phân loại chính xác 4/4 trường theo 4 cấp ẩn danh PII");
          st.banner = { type: "ok", text: "✓ Chính xác 4/4! Bạn đã áp dụng đúng mô hình ẩn danh PII 4 cấp." };
        }
        render();
        emitSecSummary();
      }
    });

    root.addEventListener("click", function (e) {
      var msBtn = e.target.closest("[data-ws-ms]");
      if (msBtn) {
        st.banner = { type: "", text: tracker.getHintForIndex(Number(msBtn.getAttribute("data-ws-ms"))) };
        render();
        return;
      }
      if (e.target.closest("[data-sec-reset]")) {
        st.picked = {}; st.passInput = ""; st.twofaMode = "sms"; st.backupChecked = false;
        st.hashText = origDoc; st.curHash = origHash; st.avalanchePct = 0; st.piiLevels = { cccd: 0, hoten: 0, email: 0, avg: 0 };
        st.banner = { type: "", text: "Đã đặt lại phiên thực hành Bảo mật." };
        render();
        emitSecSummary();
        return;
      }
      var tabBtn = e.target.closest("[data-sec-tab]");
      if (tabBtn) { st.tab = tabBtn.getAttribute("data-sec-tab"); render(); return; }

      var phBtn = e.target.closest("[data-ph-id]");
      if (phBtn) {
        st.picked[Number(phBtn.getAttribute("data-ph-id"))] = phBtn.getAttribute("data-ph-v") === "1";
        var rightCnt = phishingItems.filter(function (it) { return st.picked[it.id] === it.safe; }).length;
        if (rightCnt === phishingItems.length) {
          tracker.verifyByKey("phishing", "Đã phân loại chính xác 4/4 mẫu Phishing Triage");
          st.banner = { type: "ok", text: "✓ Tuyệt vời! Bạn đã phân loại đúng cả 4/4 đường dẫn và tệp mẫu." };
        }
        render();
        emitSecSummary();
        return;
      }

      var tfaBtn = e.target.closest("[data-2fa]");
      if (tfaBtn) {
        st.twofaMode = tfaBtn.getAttribute("data-2fa");
        checkPassAnd2fa();
        st.banner = st.twofaMode === "sms"
          ? { type: "warn", text: "⚠ SMS OTP dễ bị tấn công SIM Swap. Hãy chọn Ứng dụng TOTP hoặc Passkey!" }
          : { type: "ok", text: "✓ Đã chọn 2FA an toàn (" + st.twofaMode.toUpperCase() + "). Tích thêm xác nhận Backup Codes bên dưới!" };
        render();
        emitSecSummary();
        return;
      }

      if (e.target.closest("[data-sha-run]")) {
        var inp = root.querySelector("[data-sha-in]");
        if (inp) st.hashText = inp.value;
        st.curHash = sha256Fips(st.hashText);
        st.hashComputed = true;
        st.avalanchePct = diffHexPct(origHash, st.curHash);
        if (st.curHash !== origHash && st.avalanchePct >= 50) {
          tracker.verifyByKey("sha256", "Đã kiểm chứng SHA-256 chuẩn FIPS 180-4 & hiệu ứng tuyết lở (" + st.avalanchePct + "% khác biệt)");
          st.banner = { type: "ok", text: "✓ Xác nhận hiệu ứng tuyết lở SHA-256 (FIPS 180-4): " + st.avalanchePct + "% ký tự mã băm thay đổi!" };
        } else {
          st.banner = { type: "", text: "Mã SHA-256 khớp tệp gốc! Hãy thử sửa 1 ký tự trong ô nhập rồi bấm 'Tính SHA-256' lại để chứng minh hiệu ứng tuyết lở." };
        }
        render();
        emitSecSummary();
      }
    });

    render();
  }

  /* ------------------------------------------------------------
     WORKSPACE 6B: ALGORITHM PRACTICE (TH-ALG*)
     Trace Table từng bước + Kiểm thử mốc biên + Big-O / Nhánh điều kiện
     ------------------------------------------------------------ */
  function mountAlgoPracticeWorkspace(root, practice, opts) {
    var pid = String((practice && practice.id) || "TH-ALG03").toUpperCase();
    var stepsLen = (practice && Array.isArray(practice.steps) && practice.steps.length) ? practice.steps.length : 5;

    var tracker = createMilestoneTracker(practice, opts, [
      { key: "traceStart", label: "Khởi chạy Trace Table", hint: "Ở tab '1. Trace Table', bấm 'Bước kế ▶' để theo dõi trạng thái từng biến." },
      { key: "traceDone", label: "Hoàn tất bảng dò vết", hint: "Chạy hết toàn bộ các bước của bảng dò vết Trace Table tới trạng thái kết thúc." },
      { key: "boundary", label: "Kiểm thử mốc biên 4/4", hint: "Ở tab '2. Kiểm thử mốc biên', chọn đúng kết quả kỳ vọng cho cả 4 ca biên rồi bấm 'Chạy kiểm thử'." },
      { key: "branch", label: "Chọn nhánh điều kiện chuẩn", hint: "Ở tab '3. Big-O & Điều kiện', chọn đúng cấu trúc nhánh điều kiện / khởi tạo biến." },
      { key: "bigo", label: "Xác định độ phức tạp Big-O", hint: "Ở tab '3. Big-O & Điều kiện', chọn đúng độ phức tạp Big-O của thuật toán." }
    ].slice(0, stepsLen));

    var isLoopTask = pid === "TH-ALG02";
    var isGradeTask = pid === "TH-ALG01";

    // Trace table rows by practice
    var traceRows = isLoopTask
      ? [
          { step: "Khởi tạo", i: "—", val: "—", extra1: "tong=0", extra2: "demGioi=0", note: "max=D[0]=6.5, min=D[0]=6.5" },
          { step: "Lượt 1", i: 0, val: 6.5, extra1: "tong=6.5", extra2: "demGioi=0", note: "max=6.5, min=6.5" },
          { step: "Lượt 2", i: 1, val: 8.5, extra1: "tong=15.0", extra2: "demGioi=1", note: "8.5>6.5 → max=8.5" },
          { step: "Lượt 3", i: 2, val: 4.0, extra1: "tong=19.0", extra2: "demGioi=1", note: "4.0<6.5 → min=4.0" },
          { step: "Lượt 4", i: 3, val: 9.2, extra1: "tong=28.2", extra2: "demGioi=2", note: "9.2>8.5 → max=9.2" },
          { step: "Lượt 5", i: 4, val: 7.8, extra1: "tong=36.0", extra2: "demGioi=2", note: "max=9.2, min=4.0" },
          { step: "Lượt 6", i: 5, val: 8.0, extra1: "tong=44.0", extra2: "demGioi=3", note: "Kết thúc: TB=7.33, Max=9.2, Min=4.0 ✓" }
        ]
      : isGradeTask
        ? [
            { step: "Bước 1 (IPO)", i: "QT=8.0", val: "CK=8.5", extra1: "Hợp lệ [0..10]", extra2: "Đúng", note: "Đầu vào hợp lệ, đi tiếp nhánh tính điểm" },
            { step: "Bước 2 (Tính)", i: "0.3×8.0", val: "0.7×8.5", extra1: "TK = 8.35", extra2: "Đúng", note: "diemTongKet <- 2.4 + 5.95 = 8.35" },
            { step: "Bước 3 (Nhánh 1)", i: "8.35>=9.0?", val: "Sai", extra1: "Chuyển nhánh 2", extra2: "Sai", note: "Không đạt Xuất sắc → kiểm tra ngưỡng Giỏi" },
            { step: "Bước 4 (Nhánh 2)", i: "8.35>=8.0?", val: "Đúng", extra1: "Xếp loại: Giỏi", extra2: "Đúng", note: "Xuất kết quả: 8.35 — Giỏi và KẾT THÚC ✓" }
          ]
        : [
            { step: "Lượt 1", i: "L=0, R=11", val: "mid=5 (134)", extra1: "134 < 175", extra2: "L <- 6", note: "Bỏ nửa trái [0..5], giữ [6..11]" },
            { step: "Lượt 2", i: "L=6, R=11", val: "mid=8 (163)", extra1: "163 < 175", extra2: "L <- 9", note: "Bỏ nửa trái [6..8], giữ [9..11]" },
            { step: "Lượt 3", i: "L=9, R=11", val: "mid=10 (188)", extra1: "188 > 175", extra2: "R <- 9", note: "Bỏ nửa phải [10..11], giữ [9..9]" },
            { step: "Lượt 4", i: "L=9, R=9", val: "mid=9 (175)", extra1: "175 == 175", extra2: "TÌM THẤY", note: "Tìm thấy x=175 tại chỉ số 9 sau 4 phép so sánh ✓" }
          ];

    var boundaryCases = [
      { id: "b1", input: "diem = -1 (ngoài biên dưới)", options: ["Báo lỗi đầu vào", "Yếu", "Trung bình"], expected: "Báo lỗi đầu vào" },
      { id: "b2", input: "diem = 5.0 (đúng mốc biên Đạt)", options: ["Yếu", "Trung bình", "Khá"], expected: "Trung bình" },
      { id: "b3", input: "diem = 8.0 (đúng mốc biên Giỏi)", options: ["Khá", "Giỏi", "Xuất sắc"], expected: "Giỏi" },
      { id: "b4", input: "diem = 10.5 (vượt biên trên)", options: ["Xuất sắc", "Báo lỗi đầu vào", "Giỏi"], expected: "Báo lỗi đầu vào" }
    ];

    var branchQ = isLoopTask
      ? {
          prompt: "Khi tìm minDiem của mảng điểm dương D = [6.5, 8.5, 4.0, 9.2], khởi tạo nào ĐÚNG để không bị sai kết quả?",
          options: [
            { id: "a", text: "minDiem <- 0 (sai vì mọi điểm > 0 nên min mãi bằng 0)" },
            { id: "b", text: "minDiem <- D[0] (phần tử đầu tiên của danh sách)" },
            { id: "c", text: "minDiem <- -1" }
          ],
          correct: "b"
        }
      : {
          prompt: "Thứ tự kiểm tra nhánh rẽ bậc thang (NẾU ... NGƯỢC LẠI NẾU ...) nào ĐÚNG chuẩn không nuốt mất nhánh Giỏi/Xuất sắc?",
          options: [
            { id: "a", text: "Tăng dần: >= 5.0 → >= 7.0 → >= 8.0 → >= 9.0" },
            { id: "b", text: "Giảm dần từ cao xuống thấp: >= 9.0 → >= 8.0 → >= 7.0 → >= 5.0 → Yếu" },
            { id: "c", text: "Kiểm tra ngẫu nhiên không cần thứ tự" }
          ],
          correct: "b"
        };

    var bigoQ = isLoopTask
      ? { prompt: "Độ phức tạp thời gian của thuật toán duyệt 1 vòng lặp FOR qua n phần tử tính tổng & Max/Min là gì?", correct: "O(n)" }
      : isGradeTask
        ? { prompt: "Độ phức tạp thời gian của thuật toán tính điểm và rẽ nhánh cố định 5 mức xếp loại cho 1 sinh viên là gì?", correct: "O(1)" }
        : { prompt: "Độ phức tạp thời gian của Tìm kiếm nhị phân (Binary Search) trên danh sách n phần tử đã sắp xếp là gì?", correct: "O(log n)" };

    var st = {
      tab: "trace",
      curStep: 0,
      bAns: { b1: "", b2: "", b3: "", b4: "" },
      bChecked: false,
      branchPick: "",
      bigoPick: "",
      banner: { type: "", text: "Thực hiện lần lượt 3 phần: (1) Chạy từng bước Trace Table → (2) Kiểm thử mốc biên → (3) Xác nhận nhánh điều kiện & độ phức tạp Big-O." }
    };

    root.innerHTML =
      '<div class="sb-card sb-ws">' +
        '<div class="sb-card__head">' +
          '<div>' +
            '<span class="sb-eyebrow">ALGORITHM &amp; TRACE TABLE WORKSPACE • ' + esc(pid) + '</span>' +
            '<h3 class="sb-title">' + esc((practice && practice.title) || "Thực hành Bảng dò vết, Mốc biên & Big-O") + '</h3>' +
          '</div>' +
          '<button type="button" class="btn btn--secondary btn--sm" data-al-reset>Làm mới phiên</button>' +
        '</div>' +
        '<div class="sb-ws-tabs">' +
          '<button type="button" class="sb-btn is-on" data-al-tab="trace">1. Trace Table</button>' +
          '<button type="button" class="sb-btn" data-al-tab="boundary">2. Kiểm thử mốc biên</button>' +
          '<button type="button" class="sb-btn" data-al-tab="analysis">3. Big-O &amp; Điều kiện</button>' +
        '</div>' +
        '<div class="sb-ws-banner" data-al-banner></div>' +
        '<div data-al-body></div>' +
        '<div data-al-footer></div>' +
      '</div>';

    function emitAlgoSummary() {
      var bPass = boundaryCases.filter(function (c) { return st.bAns[c.id] === c.expected; }).length;
      tracker.emitState(
        "Trace Table " + st.curStep + "/" + traceRows.length + " bước" +
        " • Kiểm thử biên " + bPass + "/4" +
        " • Điều kiện: " + (st.branchPick === branchQ.correct ? "Đúng" : "Chưa đạt") +
        " • Big-O: " + (st.bigoPick || "Chưa chọn")
      );
    }

    function render() {
      root.querySelectorAll("[data-al-tab]").forEach(function (b) {
        b.classList.toggle("is-on", b.getAttribute("data-al-tab") === st.tab);
      });
      var bEl = root.querySelector("[data-al-banner]");
      bEl.className = "sb-ws-banner" + (st.banner.type ? " is-" + st.banner.type : "");
      bEl.textContent = st.banner.text;

      var bodyHtml = "";
      if (st.tab === "trace") {
        var rowsHtml = traceRows.slice(0, st.curStep).map(function (r) {
          return "<tr><td><b>" + esc(r.step) + "</b></td><td>" + esc(r.i) + "</td><td>" + esc(r.val) + "</td><td>" + esc(r.extra1) + "</td><td>" + esc(r.extra2) + "</td><td>" + esc(r.note) + "</td></tr>";
        }).join("");
        bodyHtml =
          '<div class="sb-ws-panel">' +
            '<div class="row" style="justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
              '<span style="font-size:12px;">Tiến độ chạy dò vết: <b>' + st.curStep + "/" + traceRows.length + " bước</b></span>" +
              '<div class="row" style="gap:6px;">' +
                '<button type="button" class="btn btn--primary btn--sm" data-al-next' + (st.curStep >= traceRows.length ? " disabled" : "") + '>Bước kế ▶</button>' +
                '<button type="button" class="btn btn--secondary btn--sm" data-al-restart>Chạy lại từ đầu</button>' +
              '</div>' +
            '</div>' +
            (st.curStep > 0
              ? '<div class="sb-sheet-wrap"><table class="sb-excel-tbl"><thead><tr><th>Bước</th><th>Trạng thái 1</th><th>Giá trị</th><th>Biểu thức</th><th>Cập nhật</th><th>Nhận xét</th></tr></thead><tbody>' + rowsHtml + "</tbody></table></div>"
              : '<div class="sb-note">Bấm <b>Bước kế ▶</b> để chạy từng bước thuật toán và điền trực tiếp từng dòng vào bảng Trace Table.</div>') +
          "</div>";
      } else if (st.tab === "boundary") {
        bodyHtml =
          '<div class="sb-ws-panel">' +
            '<div style="font-size:12px;color:var(--c-text-secondary);">Chọn đầu ra kỳ vọng chính xác cho 4 trường hợp biên rồi bấm <b>Chạy kiểm thử biên</b>:</div>' +
            '<table class="sb-excel-tbl">' +
              '<thead><tr><th>Ca kiểm thử biên</th><th>Kết quả kỳ vọng</th><th>Trạng thái</th></tr></thead>' +
              '<tbody>' +
                boundaryCases.map(function (c) {
                  var picked = st.bAns[c.id] || "";
                  var ok = st.bChecked && picked === c.expected;
                  var err = st.bChecked && picked !== c.expected;
                  return (
                    "<tr>" +
                      "<td><b>" + esc(c.input) + "</b></td>" +
                      '<td><select class="sb-ws-select" data-b-sel="' + c.id + '">' +
                        '<option value="">-- Chọn kết quả --</option>' +
                        c.options.map(function (o) {
                          return '<option value="' + esc(o) + '"' + (picked === o ? " selected" : "") + '>' + esc(o) + "</option>";
                        }).join("") +
                      "</select></td>" +
                      '<td class="' + (ok ? "sb-cell-res is-ok" : err ? "sb-cell-res is-err" : "") + '">' +
                        (ok ? "✓ PASS" : err ? "✕ FAIL" : "Chưa chạy") +
                      "</td>" +
                    "</tr>"
                  );
                }).join("") +
              "</tbody>" +
            "</table>" +
            '<div class="row" style="justify-content:flex-end;">' +
              '<button type="button" class="btn btn--primary btn--sm" data-b-run>Chạy kiểm thử biên</button>' +
            "</div>" +
          "</div>";
      } else {
        bodyHtml =
          '<div class="sb-ws-panel">' +
            '<div><b style="font-size:12.5px;">A. ' + esc(branchQ.prompt) + '</b></div>' +
            '<div class="sb-sec-list">' +
              branchQ.options.map(function (op) {
                return '<button type="button" class="sb-btn' + (st.branchPick === op.id ? " is-on" : "") + '" style="text-align:left;" data-br-pick="' + op.id + '">' + esc(op.text) + "</button>";
              }).join("") +
            '</div>' +
            '<div style="border-top:1px solid var(--c-border);padding-top:8px;"><b style="font-size:12.5px;">B. ' + esc(bigoQ.prompt) + '</b></div>' +
            '<div class="sb-toolbar">' +
              ["O(1)", "O(log n)", "O(n)", "O(n²)"].map(function (bg) {
                return '<button type="button" class="sb-btn' + (st.bigoPick === bg ? " is-on" : "") + '" data-bo-pick="' + bg + '">' + bg + "</button>";
              }).join("") +
            '</div>' +
          "</div>";
      }

      root.querySelector("[data-al-body]").innerHTML = bodyHtml;
      root.querySelector("[data-al-footer]").innerHTML = tracker.renderFooterHtml();
    }

    root.addEventListener("change", function (e) {
      if (e.target.matches("[data-b-sel]")) {
        st.bAns[e.target.getAttribute("data-b-sel")] = e.target.value;
        st.bChecked = false;
      }
    });

    root.addEventListener("click", function (e) {
      var msBtn = e.target.closest("[data-ws-ms]");
      if (msBtn) {
        st.banner = { type: "", text: tracker.getHintForIndex(Number(msBtn.getAttribute("data-ws-ms"))) };
        render();
        return;
      }
      if (e.target.closest("[data-al-reset]")) {
        st.curStep = 0; st.bAns = { b1: "", b2: "", b3: "", b4: "" }; st.bChecked = false; st.branchPick = ""; st.bigoPick = "";
        st.banner = { type: "", text: "Đã đặt lại phiên thực hành Thuật toán." };
        render();
        emitAlgoSummary();
        return;
      }
      var tabBtn = e.target.closest("[data-al-tab]");
      if (tabBtn) { st.tab = tabBtn.getAttribute("data-al-tab"); render(); return; }

      if (e.target.closest("[data-al-restart]")) {
        st.curStep = 0;
        render();
        return;
      }
      if (e.target.closest("[data-al-next]") && st.curStep < traceRows.length) {
        st.curStep++;
        if (st.curStep === 1) {
          tracker.verifyByKey("traceStart", "Đã bắt đầu chạy Trace Table từng bước");
          st.banner = { type: "", text: "Đã chạy bước 1/" + traceRows.length + ". Tiếp tục bấm 'Bước kế ▶' đến hết bảng dò vết!" };
        }
        if (st.curStep >= traceRows.length) {
          tracker.verifyByKey("traceDone", "Đã hoàn tất toàn bộ " + traceRows.length + " bước Trace Table");
          st.banner = { type: "ok", text: "✓ Hoàn tất bảng dò vết Trace Table (" + traceRows.length + "/" + traceRows.length + " bước)! Chuyển sang tab '2. Kiểm thử mốc biên'." };
        }
        render();
        emitAlgoSummary();
        return;
      }
      if (e.target.closest("[data-b-run]")) {
        st.bChecked = true;
        var passCnt = boundaryCases.filter(function (c) { return st.bAns[c.id] === c.expected; }).length;
        if (passCnt === boundaryCases.length) {
          tracker.verifyByKey("boundary", "Đạt 4/4 ca kiểm thử mốc biên (bao gồm biên dưới, biên đạt và vượt biên)");
          st.banner = { type: "ok", text: "✓ Đạt 4/4 ca kiểm thử mốc biên! Chuyển sang tab '3. Big-O & Điều kiện'." };
        } else {
          st.banner = { type: "warn", text: "⚠ Mới đúng " + passCnt + "/4 ca biên. Kiểm tra kỹ các điểm biên -1, 5.0, 8.0 và 10.5 rồi chạy lại!" };
        }
        render();
        emitAlgoSummary();
        return;
      }
      var br = e.target.closest("[data-br-pick]");
      if (br) {
        st.branchPick = br.getAttribute("data-br-pick");
        if (st.branchPick === branchQ.correct) {
          tracker.verifyByKey("branch", "Đã xác định đúng cấu trúc nhánh điều kiện / khởi tạo biến chuẩn");
          st.banner = { type: "ok", text: "✓ Chính xác! Bạn đã chọn đúng cấu trúc nhánh điều kiện/khởi tạo an toàn." };
        } else {
          st.banner = { type: "err", text: "✕ Phương án này sẽ gây sai logic! Hãy suy nghĩ kỹ thứ tự điều kiện hoặc giá trị khởi tạo." };
        }
        render();
        emitAlgoSummary();
        return;
      }
      var bo = e.target.closest("[data-bo-pick]");
      if (bo) {
        st.bigoPick = bo.getAttribute("data-bo-pick");
        if (st.bigoPick === bigoQ.correct) {
          tracker.verifyByKey("bigo", "Đã xác định chính xác độ phức tạp " + bigoQ.correct);
          st.banner = { type: "ok", text: "✓ Chuẩn xác! Độ phức tạp thời gian của thuật toán là " + bigoQ.correct + "." };
        } else {
          st.banner = { type: "err", text: "✕ Chưa đúng (" + st.bigoPick + "). Hãy đối chiếu lại số bước thực thi theo kích thước dữ liệu n!" };
        }
        render();
        emitAlgoSummary();
      }
    });

    render();
  }

  function mountPracticeWorkspace(container, practice, opts) {
    if (!container) return null;
    ensurePracticeWorkspaceStyles();
    container.innerHTML = "";
    var root = document.createElement("div");
    root.className = "sb-ws-host";
    container.appendChild(root);

    var type = (practice && practice.sandboxType) ? resolvePracticeType(practice) : resolvePracticeType(practice);
    if (type === "word") {
      mountWordPracticeWorkspace(root, practice, opts || {});
    } else if (type === "excel") {
      mountExcelPracticeWorkspace(root, practice, opts || {});
    } else if (type === "powerpoint") {
      mountPowerPointPracticeWorkspace(root, practice, opts || {});
    } else if (type === "ai-pii") {
      mountAiPiiPracticeWorkspace(root, practice, opts || {});
    } else if (type === "cli-network") {
      mountCliNetworkPracticeWorkspace(root, practice, opts || {});
    } else {
      var pid = String((practice && practice.id) || "").toUpperCase();
      var isAlgo = /^TH-ALG/.test(pid) || String((practice && practice.chapterId) || "") === "ch5";
      if (isAlgo) mountAlgoPracticeWorkspace(root, practice, opts || {});
      else mountSecurityPracticeWorkspace(root, practice, opts || {});
    }
    return type;
  }

  function runWithShell(onReady, onFallback) {
    if (global.THPSandboxShell) {
      return onReady(global.THPSandboxShell);
    }
    if (global.location && global.location.protocol === "file:") {
      return onFallback();
    }
    var settled = false;
    function handleReady() {
      if (settled) return;
      settled = true;
      global.removeEventListener("thp:sandbox-shell-ready", handleReady);
      if (global.THPSandboxShell) onReady(global.THPSandboxShell);
      else onFallback();
    }
    global.addEventListener("thp:sandbox-shell-ready", handleReady);
    setTimeout(function () {
      if (settled) return;
      settled = true;
      global.removeEventListener("thp:sandbox-shell-ready", handleReady);
      if (global.THPSandboxShell) onReady(global.THPSandboxShell);
      else onFallback();
    }, 1500);
    return null;
  }

  function smartMountLesson(container, lesson, opts) {
    return runWithShell(
      function (shell) { return shell.mountLessonDock(container, lesson, opts); },
      function () { return mount(container, lesson, opts); }
    );
  }

  function smartMountPracticeWorkspace(container, practice, opts) {
    return runWithShell(
      function (shell) { return shell.mountPracticeWorkspace(container, practice, opts); },
      function () { return mountPracticeWorkspace(container, practice, opts); }
    );
  }

  global.THPPracticeSandboxes = {
    resolveSandboxType: resolveSandboxType,
    resolvePracticeType: resolvePracticeType,
    mount: smartMountLesson,
    mountPracticeWorkspace: smartMountPracticeWorkspace,
    _legacyMount: mount,
    _legacyMountPracticeWorkspace: mountPracticeWorkspace
  };
})(window);
