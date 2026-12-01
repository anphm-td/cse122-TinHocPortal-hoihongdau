/* ==========================================================================
   D18 • teacher_dashboard — Dynamic Stats, Queue & Open Practices
   ========================================================================== */

function getSubmissionStatusBadge(status) {
  if (status === "in_review") return `<span class="badge b-info">Đang chấm</span>`;
  if (status === "pending") return `<span class="badge b-warn">Chờ chấm</span>`;
  if (status === "resubmitted") return `<span class="badge b-err">Cần xem / Từ chối</span>`;
  if (status === "completed") return `<span class="badge b-ok">Hoàn thành</span>`;
  if (status === "rejected") return `<span class="badge b-err">Đã từ chối</span>`;
  return `<span class="badge b-muted">${escapeHtml(status)}</span>`;
}

function renderDashboard() {
  const practices = getTeacherPractices();
  const submissions = getTeacherSubmissions();

  const openPractices = practices.filter(p => p.status === "open");
  const pendingSubs = submissions.filter(s => s.status === "pending" || s.status === "in_review" || s.status === "resubmitted");
  const gradedSubs = submissions.filter(s => s.status === "completed" && s.score !== "" && !Number.isNaN(Number(s.score)));

  // KPIs (reflect live store updates)
  document.getElementById("kpiOpenPractices").textContent = String(openPractices.length).padStart(2, "0");
  document.getElementById("kpiPending").textContent = String(pendingSubs.length).padStart(2, "0");
  document.getElementById("kpiPendingSub").textContent = `${Math.min(4, pendingSubs.length)} bài ưu tiên đến hạn hôm nay`;

  if (gradedSubs.length >= 2) {
    const avg = gradedSubs.reduce((sum, s) => sum + Number(s.score), 0) / gradedSubs.length;
    document.getElementById("kpiAvgScore").textContent = avg.toFixed(1);
  } else {
    document.getElementById("kpiAvgScore").textContent = "7.8";
  }

  // Grading Queue Table (top 4 priority items matching Figma)
  const queueBody = document.getElementById("dashboardQueueBody");
  const displayQueue = pendingSubs.slice(0, 5);
  if (!displayQueue.length) {
    queueBody.innerHTML = `<tr><td colspan="4"><div class="empty-state">Tuyệt vời! Hiện không còn bài nộp nào đang chờ chấm.</div></td></tr>`;
  } else {
    queueBody.innerHTML = displayQueue.map(sub => `
      <tr class="clickable" onclick="window.location.href='teacher-grading.html?sub=${encodeURIComponent(sub.id)}'">
        <td><strong>${escapeHtml(sub.studentName)}</strong></td>
        <td><span class="badge b-code">${escapeHtml(sub.practiceId)}</span></td>
        <td class="mono" style="color:var(--text-secondary);">${escapeHtml(sub.submittedTime)}</td>
        <td>${getSubmissionStatusBadge(sub.status)}</td>
      </tr>
    `).join("");
  }

  // Open Practices Progress List
  const openWrap = document.getElementById("openPracticesList");
  const featured = openPractices.slice(0, 5);
  if (!featured.length) {
    openWrap.innerHTML = `<div class="empty-state">Chưa có bài thực hành nào đang mở. Hãy tạo hoặc khôi phục bài tại trang Quản lý bài thực hành.</div>`;
  } else {
    openWrap.innerHTML = featured.map(p => `
      <a class="open-practice-row" href="teacher-practice-manage.html?id=${encodeURIComponent(p.id)}">
        <div><span class="badge b-code">${escapeHtml(p.id)}</span></div>
        <div>
          <div class="op-title">${escapeHtml(p.title)}</div>
          <div class="op-meta">${escapeHtml(p.software)} • ${p.steps.length} bước • ${escapeHtml(p.className)}</div>
        </div>
        <div>
          <div class="op-progress-head">
            <span>${p.completionPct}% hoàn thành</span>
            <strong class="mono">${p.completionPct}%</strong>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${p.completionPct}%;"></div>
          </div>
        </div>
      </a>
    `).join("");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initTeacherShell();
  renderDashboard();
});
