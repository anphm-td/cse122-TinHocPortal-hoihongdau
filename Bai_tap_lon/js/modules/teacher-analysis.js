/* ==========================================================================
   D22 • teacher_analysis — Interactive Bar Chart, Support Table & CSV Export
   ========================================================================== */

const PERIOD_DATASETS = {
  semester: {
    avg: 7.8,
    trend: "+0.3 so với tuần trước",
    completionPct: 76,
    completionSub: "27/36 sinh viên",
    topics: [
      { key: "Word", label: "Word", score: 8.4, grad: "linear-gradient(180deg, #38bdf8 0%, #0284c7 100%)" },
      { key: "Excel", label: "Excel", score: 6.8, grad: "linear-gradient(180deg, #fbbf24 0%, #d97706 100%)" },
      { key: "PowerPoint", label: "PowerPoint", score: 7.6, grad: "linear-gradient(180deg, #2dd4bf 0%, #0d9488 100%)" },
      { key: "Nền tảng", label: "Nền tảng", score: 8.8, grad: "linear-gradient(180deg, #a78bfa 0%, #6d28d9 100%)" }
    ]
  },
  month: {
    avg: 7.6,
    trend: "+0.2 so với tháng trước",
    completionPct: 71,
    completionSub: "25/36 sinh viên",
    topics: [
      { key: "Word", label: "Word", score: 8.1, grad: "linear-gradient(180deg, #38bdf8 0%, #0284c7 100%)" },
      { key: "Excel", label: "Excel", score: 6.5, grad: "linear-gradient(180deg, #fbbf24 0%, #d97706 100%)" },
      { key: "PowerPoint", label: "PowerPoint", score: 7.4, grad: "linear-gradient(180deg, #2dd4bf 0%, #0d9488 100%)" },
      { key: "Nền tảng", label: "Nền tảng", score: 8.5, grad: "linear-gradient(180deg, #a78bfa 0%, #6d28d9 100%)" }
    ]
  },
  week: {
    avg: 8.1,
    trend: "+0.5 tuần này",
    completionPct: 83,
    completionSub: "30/36 sinh viên",
    topics: [
      { key: "Word", label: "Word", score: 8.6, grad: "linear-gradient(180deg, #38bdf8 0%, #0284c7 100%)" },
      { key: "Excel", label: "Excel", score: 7.1, grad: "linear-gradient(180deg, #fbbf24 0%, #d97706 100%)" },
      { key: "PowerPoint", label: "PowerPoint", score: 7.9, grad: "linear-gradient(180deg, #2dd4bf 0%, #0d9488 100%)" },
      { key: "Nền tảng", label: "Nền tảng", score: 8.9, grad: "linear-gradient(180deg, #a78bfa 0%, #6d28d9 100%)" }
    ]
  }
};

const SUPPORT_STUDENTS = [
  { id: "st-1", name: "Trần Đức Nam", topic: "Excel", weakDetail: "Excel • Hàm IF", avgScore: 5.2, missing: 2, suggestion: "Học lại bài 3" },
  { id: "st-2", name: "Vũ Ngọc Mai", topic: "Excel", weakDetail: "Excel • Biểu đồ", avgScore: 5.5, missing: 1, suggestion: "Giao bài bổ trợ" },
  { id: "st-3", name: "Hoàng Quốc Huy", topic: "Excel", weakDetail: "Excel • VLOOKUP", avgScore: 5.6, missing: 2, suggestion: "Ôn hàm tra cứu" },
  { id: "st-4", name: "Đỗ Minh Quân", topic: "Word", weakDetail: "Word • Styles", avgScore: 5.8, missing: 2, suggestion: "Nhắc tiến độ" },
  { id: "st-5", name: "Lê Thu Trang", topic: "PowerPoint", weakDetail: "PPT • Bố cục", avgScore: 5.9, missing: 1, suggestion: "Xem ví dụ mẫu" }
];

let activePeriod = "semester";
let activeTopic = "all";
let supportQuery = "";
let supportSort = "score_asc";
let remindedIds = new Set(JSON.parse(localStorage.getItem(THP_TEACHER_KEYS.reminders) || "[]"));

function showAnalysisBanner(type, html) {
  const el = document.getElementById("analysisBanner");
  el.className = `status-banner show ${type}`;
  el.innerHTML = html;
}

function renderStatsAndChart() {
  const ds = PERIOD_DATASETS[activePeriod] || PERIOD_DATASETS.semester;
  document.getElementById("statAvg").textContent = ds.avg.toFixed(1);
  document.getElementById("statAvgTrend").textContent = ds.trend;
  document.getElementById("statComp").textContent = `${ds.completionPct}%`;
  document.getElementById("statCompSub").textContent = ds.completionSub;
  document.getElementById("statSupport").textContent = String(SUPPORT_STUDENTS.length).padStart(2, "0");

  const stage = document.getElementById("barChartStage");
  stage.innerHTML = ds.topics.map(t => {
    const heightPx = Math.round((t.score / 10) * 196);
    const isSelected = activeTopic === t.key;
    const isDimmed = activeTopic !== "all" && activeTopic !== t.key;
    return `
      <button type="button" class="bar-col ${isSelected ? "selected" : ""} ${isDimmed ? "dimmed" : ""}" onclick="selectTopicFromChart('${t.key}')" title="Lọc theo chủ đề ${t.label}">
        <span class="bar-val mono">${t.score.toFixed(1)}</span>
        <div class="bar-pillar" style="height:${heightPx}px; background:${t.grad};"></div>
        <span class="bar-label">${t.label}</span>
      </button>
    `;
  }).join("");
}

function selectTopicFromChart(topicKey) {
  activeTopic = activeTopic === topicKey ? "all" : topicKey;
  document.querySelectorAll("#analysisFilters .chip").forEach(c => {
    c.classList.toggle("active", c.dataset.topic === activeTopic);
  });
  renderStatsAndChart();
  renderSupportTable();
}

function renderSupportTable() {
  const tbody = document.getElementById("supportTableBody");
  let list = SUPPORT_STUDENTS.filter(st => {
    if (activeTopic !== "all" && st.topic !== activeTopic) return false;
    if (supportQuery) {
      const hay = `${st.name} ${st.weakDetail} ${st.suggestion}`.toLowerCase();
      if (!hay.includes(supportQuery)) return false;
    }
    return true;
  });

  if (supportSort === "score_asc") {
    list.sort((a, b) => a.avgScore - b.avgScore);
  } else {
    list.sort((a, b) => b.missing - a.missing || a.avgScore - b.avgScore);
  }

  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="6"><div class="empty-state">Không có sinh viên nào cần hỗ trợ trong chủ đề <strong>${escapeHtml(activeTopic)}</strong>.</div></td></tr>`;
    return;
  }

  tbody.innerHTML = list.map(st => {
    const isSent = remindedIds.has(st.id);
    return `
      <tr>
        <td><strong>${escapeHtml(st.name)}</strong></td>
        <td><span class="badge ${st.topic === "Excel" ? "b-excel" : st.topic === "Word" ? "b-word" : "b-ppt"}">${escapeHtml(st.weakDetail)}</span></td>
        <td class="mono" style="color:#fda4af; font-weight:700;">${st.avgScore.toFixed(1)}</td>
        <td class="mono">${st.missing}</td>
        <td>${escapeHtml(st.suggestion)}</td>
        <td>
          <button type="button" class="btn ${isSent ? "btn-outline" : "btn-primary"} btn-sm" onclick="sendSupportReminder('${st.id}')">
            ${isSent ? "✓ Đã nhắc" : "Gửi nhắc nhở"}
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

function sendSupportReminder(studentId) {
  const st = SUPPORT_STUDENTS.find(s => s.id === studentId);
  if (!st) return;
  remindedIds.add(studentId);
  localStorage.setItem(THP_TEACHER_KEYS.reminders, JSON.stringify([...remindedIds]));
  renderSupportTable();
  showAnalysisBanner("ok", `✓ Đã gửi thông báo nhắc ôn tập (<strong>${escapeHtml(st.suggestion)}</strong>) tới sinh viên <strong>${escapeHtml(st.name)}</strong>!`);
}

function exportAnalysisCsv() {
  const ds = PERIOD_DATASETS[activePeriod] || PERIOD_DATASETS.semester;
  const rows = [
    ["Bao cao phan tich lop CSE122.01", `Ky: ${activePeriod}`, `Diem TB: ${ds.avg}`, `Hoan thanh: ${ds.completionPct}%`],
    [],
    ["Chu de", "Diem trung binh"],
    ...ds.topics.map(t => [t.label, t.score.toFixed(1)]),
    [],
    ["Sinh vien can ho tro", "Chu de yeu", "Diem TB", "Bai thieu", "De xuat"],
    ...SUPPORT_STUDENTS.map(s => [s.name, s.weakDetail, s.avgScore.toFixed(1), String(s.missing), s.suggestion])
  ];

  const csvContent = "\uFEFF" + rows.map(r => r.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `bao-cao-lop-CSE122-01-${activePeriod}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showAnalysisBanner("info", `📥 Đã xuất báo cáo <strong>bao-cao-lop-CSE122-01-${activePeriod}.csv</strong> thành công!`);
}

document.addEventListener("DOMContentLoaded", () => {
  initTeacherShell();

  document.getElementById("periodFilter").addEventListener("change", e => {
    activePeriod = e.target.value;
    renderStatsAndChart();
  });

  document.querySelectorAll("#analysisFilters .chip").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#analysisFilters .chip").forEach(c => c.classList.remove("active"));
      btn.classList.add("active");
      activeTopic = btn.dataset.topic;
      renderStatsAndChart();
      renderSupportTable();
    });
  });

  document.getElementById("supportSearch").addEventListener("input", e => {
    supportQuery = e.target.value.trim().toLowerCase();
    renderSupportTable();
  });

  document.getElementById("supportSort").addEventListener("change", e => {
    supportSort = e.target.value;
    renderSupportTable();
  });

  document.getElementById("exportCsvBtn").addEventListener("click", exportAnalysisCsv);

  renderStatsAndChart();
  renderSupportTable();
});
