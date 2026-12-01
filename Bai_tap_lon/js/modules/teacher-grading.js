/* ==========================================================================
   D21 • teacher_grading — Interactive Grading Queue, Scoring & Reject Flow
   ========================================================================== */

let submissions = [];
let selectedSubId = null;
let statusFilter = "queue";
let classFilter = "CSE122.01";
let softwareFilter = "all";

function showGradingBanner(type, html) {
  const el = document.getElementById("gradingBanner");
  el.className = `status-banner show ${type}`;
  el.innerHTML = html;
}

function clearGradingBanner() {
  const el = document.getElementById("gradingBanner");
  el.className = "status-banner";
}

function isPendingStatus(st) {
  return st === "pending" || st === "in_review" || st === "resubmitted";
}

function renderStatusBadge(st, isSelected = false) {
  if (isSelected && isPendingStatus(st)) return `<span class="badge b-info">Đang chọn</span>`;
  if (st === "in_review") return `<span class="badge b-info">Đang chấm</span>`;
  if (st === "pending") return `<span class="badge b-warn">Chờ chấm</span>`;
  if (st === "resubmitted") return `<span class="badge b-info">Đã nộp lại</span>`;
  if (st === "completed") return `<span class="badge b-ok">Hoàn thành</span>`;
  if (st === "rejected") return `<span class="badge b-err">Từ chối</span>`;
  return `<span class="badge b-muted">${escapeHtml(st)}</span>`;
}

function getFilteredSubmissions() {
  return submissions.filter(s => {
    if (classFilter !== "all" && s.className !== classFilter) return false;
    if (softwareFilter !== "all" && s.software !== softwareFilter) return false;
    if (statusFilter === "queue" && !isPendingStatus(s.status)) return false;
    if (statusFilter === "completed" && s.status !== "completed") return false;
    if (statusFilter === "rejected" && s.status !== "rejected") return false;
    return true;
  });
}

function updateGradingHeaderCounts() {
  const pendingCount = submissions.filter(s => isPendingStatus(s.status)).length;
  const sub = document.getElementById("gradingSubtitle");
  const clsText = classFilter === "all" ? "Tất cả các lớp" : classFilter;
  if (sub) {
    sub.textContent = `${pendingCount} bài chờ chấm • ${clsText} • Phản hồi và trả điểm trực tiếp cho sinh viên.`;
  }
  const pill = document.getElementById("navGradingCount");
  if (pill) pill.textContent = String(pendingCount);
}

function renderSubmissionQueue() {
  const col = document.getElementById("submissionQueueCol");
  const list = getFilteredSubmissions();
  updateGradingHeaderCounts();

  if (!list.length) {
    col.innerHTML = `<div class="empty-state">Không có bài nộp nào trong bộ lọc hiện tại.<br><button class="btn btn-outline btn-sm" style="margin-top:10px;" type="button" onclick="resetGradingFilters()">Xem tất cả bài nộp</button></div>`;
    renderGradingDetail(null);
    return;
  }

  if (!list.some(x => x.id === selectedSubId)) {
    selectedSubId = list[0].id;
  }

  col.innerHTML = list.map(s => {
    const isAct = s.id === selectedSubId;
    return `
      <button type="button" class="sub-queue-card ${isAct ? "active" : ""}" onclick="selectSubmission('${escapeHtml(s.id)}')">
        <div class="sub-card-badges">
          <span class="badge b-code">${escapeHtml(s.practiceId)}</span>
          ${renderStatusBadge(s.status, isAct)}
          ${s.status === "completed" && s.score !== "" ? `<span class="badge b-ok mono">${s.score}/10</span>` : ""}
        </div>
        <div class="sub-card-student">${escapeHtml(s.studentName)}</div>
        <div class="sub-card-meta">${escapeHtml(s.submittedDate)} • ${s.stepsDone}/${s.stepsTotal} bước • ${escapeHtml(s.className)}</div>
      </button>
    `;
  }).join("");

  const activeObj = submissions.find(x => x.id === selectedSubId) || null;
  renderGradingDetail(activeObj);
}

function renderGradingDetail(sub) {
  const wrap = document.getElementById("gradingDetailContent");
  if (!sub) {
    wrap.innerHTML = `<div class="empty-state">Chọn một bài nộp bên danh sách trái để xem chi tiết thao tác và chấm điểm.</div>`;
    return;
  }

  const defaultScore = sub.score !== "" ? sub.score : Math.round((sub.stepsDone / sub.stepsTotal) * 10 * 2) / 2;
  const selectStatusVal = sub.status === "rejected" ? "rejected" : sub.status === "completed" ? "completed" : "completed";

  wrap.innerHTML = `
    <div class="sub-detail-head">
      <div>
        <span class="badge b-code">${escapeHtml(sub.id)}</span>
        <h2 class="sub-detail-name">${escapeHtml(sub.studentName)}</h2>
        <div class="sub-detail-meta">${escapeHtml(sub.practiceId)} (${escapeHtml(sub.software)}) • MSSV ${escapeHtml(sub.studentCode)} • Nộp ${escapeHtml(sub.submittedDate)} • ${escapeHtml(sub.submittedTime)}</div>
      </div>
      <div>${renderStatusBadge(sub.status, false)}</div>
    </div>

    <div class="submission-preview-box">
      <div class="preview-box-title">Bài làm của sinh viên • ${sub.stepsDone}/${sub.stepsTotal} bước đã hoàn thành</div>
      <div class="step-check-list">
        ${sub.stepLog.map(row => `
          <div class="step-check-row">
            <span class="step-check-icon ${row.ok ? "ok" : "miss"}">${row.ok ? "✓" : "✕"}</span>
            <span>${escapeHtml(row.text)}</span>
          </div>
        `).join("")}
      </div>
    </div>

    <form id="gradingForm" novalidate>
      <div class="field-row-2">
        <div class="field">
          <label for="scoreInput">Điểm (0–10) *</label>
          <input id="scoreInput" type="number" min="0" max="10" step="0.5" value="${defaultScore}" required />
          <div class="field-hint">Điểm hợp lệ từ 0 đến 10 (cho phép bước 0.5).</div>
        </div>

        <div class="field">
          <label for="gradeStatusSelect">Trạng thái kết quả</label>
          <select id="gradeStatusSelect">
            <option value="completed" ${selectStatusVal === "completed" ? "selected" : ""}>Hoàn thành</option>
            <option value="pending" ${sub.status === "pending" ? "selected" : ""}>Chờ chấm</option>
            <option value="rejected" ${selectStatusVal === "rejected" ? "selected" : ""}>Từ chối – Yêu cầu nộp lại</option>
          </select>
        </div>
      </div>

      <div class="field">
        <label for="feedbackInput">Nhận xét cho sinh viên</label>
        <textarea id="feedbackInput" rows="4" placeholder="Nhập nhận xét chi tiết điểm tốt và nội dung cần cải thiện...">${escapeHtml(sub.feedback || "")}</textarea>
        <div class="field-hint">Nêu rõ điểm tốt và nội dung cần cải thiện (bắt buộc nhập lý do nếu Từ chối bài).</div>
        <div class="quick-feedback-chips">
          <button type="button" class="qf-chip" onclick="appendQuickFeedback('Thao tác đúng quy trình, trình bày sạch sẽ và chính xác.')">+ Đúng quy trình</button>
          <button type="button" class="qf-chip" onclick="appendQuickFeedback('Cần nhấn F4 cố định vùng bảng tra cứu ($F$2:$G$6) khi kéo công thức.')">+ Nhắc F4 VLOOKUP</button>
          <button type="button" class="qf-chip" onclick="appendQuickFeedback('Slide còn hơi nhiều chữ, cần rút gọn theo quy tắc 6x6 rồi nộp lại.')">+ Nhắc quy tắc 6x6</button>
        </div>
      </div>

      <div class="grading-actions-bar">
        <button class="btn btn-danger-outline" type="button" onclick="rejectSubmission()">Từ chối &amp; yêu cầu nộp lại</button>
        <button class="btn btn-primary" type="submit">Lưu điểm &amp; hoàn thành</button>
      </div>
    </form>
  `;

  document.getElementById("gradingForm").addEventListener("submit", e => {
    e.preventDefault();
    completeSubmission();
  });
}

function appendQuickFeedback(text) {
  const el = document.getElementById("feedbackInput");
  if (!el) return;
  el.value = el.value.trim() ? `${el.value.trim()} ${text}` : text;
  el.focus();
}

function selectSubmission(id) {
  selectedSubId = id;
  clearGradingBanner();
  renderSubmissionQueue();
}

function completeSubmission() {
  const sub = submissions.find(s => s.id === selectedSubId);
  if (!sub) return;
  const scoreRaw = document.getElementById("scoreInput").value;
  const score = Number(scoreRaw);
  const chosenStatus = document.getElementById("gradeStatusSelect").value;
  const feedback = document.getElementById("feedbackInput").value.trim();

  if (scoreRaw === "" || Number.isNaN(score) || score < 0 || score > 10) {
    showGradingBanner("err", "Điểm phải nằm trong khoảng từ 0 đến 10.");
    return;
  }

  if (chosenStatus === "rejected") {
    rejectSubmission();
    return;
  }

  sub.score = score;
  sub.status = chosenStatus === "pending" ? "pending" : "completed";
  sub.feedback = feedback || "Hoàn thành tốt các bước thực hành theo yêu cầu.";
  saveTeacherSubmissions(submissions);
  showGradingBanner("ok", `✓ Đã lưu điểm <strong>${score}/10</strong> và hoàn thành chấm bài <strong>${sub.id} (${escapeHtml(sub.studentName)})</strong>!`);
  renderSubmissionQueue();
}

function rejectSubmission() {
  const sub = submissions.find(s => s.id === selectedSubId);
  if (!sub) return;
  const feedback = document.getElementById("feedbackInput").value.trim();
  if (feedback.length < 8) {
    showGradingBanner("err", "Vui lòng nhập nhận xét lý do cụ thể (ít nhất 8 ký tự) trước khi từ chối & yêu cầu nộp lại.");
    document.getElementById("feedbackInput").focus();
    return;
  }

  sub.status = "rejected";
  sub.score = 0;
  sub.feedback = feedback;
  saveTeacherSubmissions(submissions);
  showGradingBanner("warn", `Đã từ chối bài <strong>${sub.id} (${escapeHtml(sub.studentName)})</strong> và gửi yêu cầu nộp lại kèm nhận xét.`);
  renderSubmissionQueue();
}

function resetGradingFilters() {
  classFilter = "all";
  softwareFilter = "all";
  statusFilter = "all";
  document.getElementById("filterClass").value = "all";
  document.getElementById("filterSoftware").value = "all";
  document.querySelectorAll("#statusFilterChips .chip").forEach(c => {
    c.classList.toggle("active", c.dataset.status === "all");
  });
  renderSubmissionQueue();
}

document.addEventListener("DOMContentLoaded", () => {
  initTeacherShell();
  submissions = getTeacherSubmissions();

  document.getElementById("filterClass").addEventListener("change", e => {
    classFilter = e.target.value;
    clearGradingBanner();
    renderSubmissionQueue();
  });

  document.getElementById("filterSoftware").addEventListener("change", e => {
    softwareFilter = e.target.value;
    clearGradingBanner();
    renderSubmissionQueue();
  });

  document.querySelectorAll("#statusFilterChips .chip").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#statusFilterChips .chip").forEach(c => c.classList.remove("active"));
      btn.classList.add("active");
      statusFilter = btn.dataset.status;
      clearGradingBanner();
      renderSubmissionQueue();
    });
  });

  // Check URL query (?sub=SUB-023)
  const params = new URLSearchParams(window.location.search);
  const reqSub = params.get("sub");
  if (reqSub && submissions.some(s => s.id === reqSub)) {
    selectedSubId = reqSub;
    const found = submissions.find(s => s.id === reqSub);
    if (found && found.className !== classFilter) {
      classFilter = "all";
      document.getElementById("filterClass").value = "all";
    }
  }

  renderSubmissionQueue();
});
