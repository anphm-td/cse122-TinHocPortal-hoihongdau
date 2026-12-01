/* ==========================================================================
   D19 • teacher_practice_manage — Full Practice CRUD & Step Action Builder
   ========================================================================== */

const ACTION_OPTIONS = [
  "open_menu",
  "select_option",
  "open_file",
  "insert_field",
  "finish_merge",
  "enter_formula",
  "select_range",
  "insert_chart",
  "edit_title",
  "toggle_option",
  "apply_style",
  "page_setup",
  "insert_slide",
  "add_transition",
  "shortcut",
  "preview"
];

let practices = [];
let activeFilter = "all";
let searchQuery = "";
let selectedId = null;
let isCreatingNew = false;
let draftSteps = [];

function showPracticeBanner(type, html) {
  const el = document.getElementById("practiceBanner");
  el.className = `status-banner show ${type}`;
  el.innerHTML = html;
}

function clearPracticeBanner() {
  const el = document.getElementById("practiceBanner");
  el.className = "status-banner";
}

function getSoftwareBadgeClass(sw) {
  if (sw === "Word") return "b-word";
  if (sw === "Excel") return "b-excel";
  if (sw === "PowerPoint") return "b-ppt";
  return "b-info";
}

function populateChapterOptions() {
  const select = document.getElementById("pracChapterInput");
  const chapters = getTeacherChapters();
  select.innerHTML = chapters.map(ch =>
    `<option value="${ch.id}">${escapeHtml(ch.title)}</option>`
  ).join("");
}

function renderPracticeList() {
  const stack = document.getElementById("practiceCardsStack");
  const countTitle = document.getElementById("practiceCountTitle");

  const filtered = practices.filter(p => {
    if (activeFilter === "archived" && p.status !== "archived") return false;
    if (activeFilter !== "all" && activeFilter !== "archived" && p.software !== activeFilter) return false;
    if (searchQuery && !p.title.toLowerCase().includes(searchQuery) && !p.id.toLowerCase().includes(searchQuery)) {
      return false;
    }
    return true;
  });

  countTitle.textContent = `${filtered.length} bài thực hành`;

  if (!filtered.length) {
    stack.innerHTML = `<div class="empty-state">Không tìm thấy bài thực hành phù hợp. Hãy đổi bộ lọc hoặc bấm <strong>+ Thêm bài mới</strong>.</div>`;
    return;
  }

  stack.innerHTML = filtered.map(p => {
    const isAct = !isCreatingNew && p.id === selectedId;
    const isArch = p.status === "archived";
    const statusPill = isArch
      ? `<span class="badge b-muted">Lưu trữ</span>`
      : p.status === "draft"
        ? `<span class="badge b-warn">Nháp</span>`
        : `<span class="badge ${getSoftwareBadgeClass(p.software)}">${escapeHtml(p.software)}</span>`;
    const subText = isArch
      ? "Đã lưu trữ • Không hiển thị với sinh viên"
      : `${p.steps.length} bước • ${escapeHtml(p.className)}`;

    return `
      <button type="button" class="practice-item-card ${isAct ? "active" : ""} ${isArch ? "archived" : ""}" onclick="selectPractice('${escapeHtml(p.id)}')">
        <div class="prac-meta-badges">
          <span class="badge b-code">${escapeHtml(p.id)}</span>
          ${statusPill}
        </div>
        <div class="prac-item-title">${escapeHtml(p.title)}</div>
        <div class="prac-item-sub">${subText}</div>
      </button>
    `;
  }).join("");
}

function renderStepsEditor() {
  const wrap = document.getElementById("stepsEditorList");
  if (!draftSteps.length) {
    wrap.innerHTML = `<div class="empty-state">Chưa có bước thao tác nào. Bấm <strong>+ Thêm bước thao tác</strong> bên dưới.</div>`;
    return;
  }

  wrap.innerHTML = draftSteps.map((st, idx) => `
    <div class="step-editor-card">
      <div class="step-editor-top">
        <span class="badge b-code">BƯỚC ${idx + 1}</span>
        <label style="font-size:11px; color:var(--text-muted); margin:0;">action:</label>
        <select class="step-action-select" onchange="draftSteps[${idx}].action = this.value">
          ${ACTION_OPTIONS.map(opt => `<option value="${opt}" ${st.action === opt ? "selected" : ""}>${opt}</option>`).join("")}
        </select>
        <div class="step-order-controls">
          <button type="button" class="step-mini-btn" onclick="moveStep(${idx}, -1)" title="Đưa lên">↑</button>
          <button type="button" class="step-mini-btn" onclick="moveStep(${idx}, 1)" title="Đưa xuống">↓</button>
          <button type="button" class="step-mini-btn del" onclick="removeStep(${idx})" title="Xóa bước">&times;</button>
        </div>
      </div>
      <input
        type="text"
        class="step-text-input"
        value="${escapeHtml(st.text)}"
        placeholder="Nhập hướng dẫn thao tác cho bước ${idx + 1}..."
        oninput="draftSteps[${idx}].text = this.value"
      />
    </div>
  `).join("");
}

function moveStep(idx, delta) {
  const target = idx + delta;
  if (target < 0 || target >= draftSteps.length) return;
  [draftSteps[idx], draftSteps[target]] = [draftSteps[target], draftSteps[idx]];
  renderStepsEditor();
}

function removeStep(idx) {
  draftSteps.splice(idx, 1);
  renderStepsEditor();
}

function selectPractice(id) {
  const item = practices.find(p => p.id === id);
  if (!item) return;
  isCreatingNew = false;
  selectedId = id;
  clearPracticeBanner();

  document.getElementById("editorHeadingTitle").textContent = `Chỉnh sửa ${item.id}`;
  document.getElementById("editorStatusSub").textContent =
    item.status === "open"
      ? "Trạng thái: Đang mở cho sinh viên"
      : item.status === "draft"
        ? "Trạng thái: Bản nháp (chưa mở)"
        : "Trạng thái: Đã lưu trữ (ẩn khỏi sinh viên)";

  const badge = document.getElementById("editorSaveBadge");
  badge.textContent = item.status === "open" ? "Đã lưu" : item.status === "draft" ? "Nháp" : "Lưu trữ";
  badge.className = `badge ${item.status === "open" ? "b-ok" : item.status === "draft" ? "b-warn" : "b-muted"}`;

  document.getElementById("pracTitleInput").value = item.title;
  document.getElementById("pracSoftwareInput").value = item.software;
  document.getElementById("pracChapterInput").value = String(item.chapterId || 1);
  document.getElementById("pracClassInput").value = item.className || "CSE122.01";
  document.getElementById("pracDescInput").value = item.description || "";
  document.getElementById("archivePracticeBtn").textContent = item.status === "archived" ? "Khôi phục" : "Lưu trữ";
  document.getElementById("archivePracticeBtn").style.display = "inline-flex";
  document.getElementById("deletePracticeBtn").style.display = "inline-flex";

  draftSteps = item.steps.map(s => ({ ...s }));
  renderStepsEditor();
  renderPracticeList();
}

function startNewPractice() {
  isCreatingNew = true;
  selectedId = null;
  clearPracticeBanner();

  document.getElementById("editorHeadingTitle").textContent = "Tạo bài thực hành mới";
  document.getElementById("editorStatusSub").textContent = "Điền thông tin và thêm các bước thao tác chuẩn rồi bấm Lưu & mở bài.";
  const badge = document.getElementById("editorSaveBadge");
  badge.textContent = "Bài mới";
  badge.className = "badge b-info";

  document.getElementById("pracTitleInput").value = "";
  document.getElementById("pracSoftwareInput").value = "Word";
  document.getElementById("pracChapterInput").value = "1";
  document.getElementById("pracClassInput").value = "CSE122.01";
  document.getElementById("pracDescInput").value = "";
  document.getElementById("archivePracticeBtn").style.display = "none";
  document.getElementById("deletePracticeBtn").style.display = "none";

  draftSteps = [
    { action: "open_menu", text: "" },
    { action: "apply_style", text: "" }
  ];
  renderStepsEditor();
  renderPracticeList();
  document.getElementById("pracTitleInput").focus();
}

function generatePracticeCode(software) {
  const prefix = software === "Word" ? "TH-W" : software === "Excel" ? "TH-E" : "TH-P";
  let maxNum = 0;
  practices.forEach(p => {
    if (p.id.startsWith(prefix)) {
      const n = parseInt(p.id.slice(prefix.length), 10);
      if (!Number.isNaN(n)) maxNum = Math.max(maxNum, n);
    }
  });
  return `${prefix}${String(maxNum + 1).padStart(2, "0")}`;
}

function saveCurrentPractice(targetStatus) {
  const title = document.getElementById("pracTitleInput").value.trim();
  const software = document.getElementById("pracSoftwareInput").value;
  const chapterSelect = document.getElementById("pracChapterInput");
  const chapterId = Number(chapterSelect.value) || 1;
  const chapterLabel = chapterSelect.options[chapterSelect.selectedIndex]?.text || "Chương 1";
  const className = document.getElementById("pracClassInput").value.trim() || "CSE122.01";
  const description = document.getElementById("pracDescInput").value.trim();

  if (title.length < 4) {
    showPracticeBanner("err", "Vui lòng nhập Tên bài thực hành (ít nhất 4 ký tự).");
    return;
  }

  const cleanSteps = draftSteps
    .map(s => ({ action: s.action || "open_menu", text: (s.text || "").trim() }))
    .filter(s => s.text.length > 0);

  if (cleanSteps.length === 0) {
    showPracticeBanner("err", "Bài thực hành cần ít nhất 1 bước thao tác có nội dung.");
    return;
  }

  if (isCreatingNew) {
    const newId = generatePracticeCode(software);
    const created = {
      id: newId,
      software,
      title,
      chapterId,
      chapterLabel,
      className,
      status: targetStatus,
      completionPct: 0,
      description,
      steps: cleanSteps
    };
    practices.unshift(created);
    saveTeacherPractices(practices);
    selectPractice(newId);
    showPracticeBanner("ok", `✓ Đã tạo bài thực hành <strong>${newId} – ${escapeHtml(title)}</strong> (${cleanSteps.length} bước) và đồng bộ về Tổng quan!`);
  } else {
    const idx = practices.findIndex(p => p.id === selectedId);
    if (idx === -1) return;
    practices[idx] = {
      ...practices[idx],
      software,
      title,
      chapterId,
      chapterLabel,
      className,
      status: targetStatus,
      description,
      steps: cleanSteps
    };
    saveTeacherPractices(practices);
    selectPractice(selectedId);
    showPracticeBanner(
      "ok",
      targetStatus === "open"
        ? `✓ Đã lưu & mở bài <strong>${selectedId}</strong> cho sinh viên!`
        : `✓ Đã lưu bản nháp cho bài <strong>${selectedId}</strong>.`
    );
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initTeacherShell();
  populateChapterOptions();
  practices = getTeacherPractices();

  // Filter chips
  document.querySelectorAll("#softwareFilters .chip").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#softwareFilters .chip").forEach(c => c.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      renderPracticeList();
    });
  });

  document.getElementById("practiceSearchInput").addEventListener("input", e => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderPracticeList();
  });

  document.getElementById("newPracticeBtn").addEventListener("click", startNewPractice);
  document.getElementById("scrollToListBtn").addEventListener("click", () => {
    document.getElementById("practiceListCol").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.getElementById("addStepBtn").addEventListener("click", () => {
    draftSteps.push({ action: "open_menu", text: "" });
    renderStepsEditor();
  });

  document.getElementById("practiceEditorForm").addEventListener("submit", e => {
    e.preventDefault();
    saveCurrentPractice("open");
  });

  document.getElementById("saveDraftBtn").addEventListener("click", () => {
    saveCurrentPractice("draft");
  });

  document.getElementById("archivePracticeBtn").addEventListener("click", () => {
    const idx = practices.findIndex(p => p.id === selectedId);
    if (idx === -1) return;
    const willArchive = practices[idx].status !== "archived";
    practices[idx].status = willArchive ? "archived" : "open";
    saveTeacherPractices(practices);
    selectPractice(selectedId);
    showPracticeBanner(
      willArchive ? "warn" : "ok",
      willArchive
        ? `Đã lưu trữ bài <strong>${selectedId}</strong> (ẩn khỏi sinh viên).`
        : `Đã khôi phục và mở lại bài <strong>${selectedId}</strong>.`
    );
  });

  document.getElementById("deletePracticeBtn").addEventListener("click", () => {
    const target = practices.find(p => p.id === selectedId);
    if (!target) return;
    if (!confirm(`Bạn có chắc muốn xóa vĩnh viễn bài thực hành "${target.id} – ${target.title}"?`)) return;
    practices = practices.filter(p => p.id !== selectedId);
    saveTeacherPractices(practices);
    if (practices.length) {
      selectPractice(practices[0].id);
      showPracticeBanner("warn", `🗑️ Đã xóa bài thực hành <strong>${target.id}</strong>.`);
    } else {
      startNewPractice();
    }
  });

  // Check URL query params (?new=1 or ?id=TH-W02)
  const params = new URLSearchParams(window.location.search);
  if (params.get("new") === "1") {
    startNewPractice();
  } else {
    const requestedId = params.get("id");
    const initial = practices.find(p => p.id === requestedId) || practices[0];
    if (initial) selectPractice(initial.id);
    else startNewPractice();
  }
});
