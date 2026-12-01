const ZONES = {
  1: { name: "Tầng 1: Mặt Trời (0m–200m)", color: "#0ea5e9", soft: "rgba(14,165,233,0.16)", bgDark: "linear-gradient(180deg, #0b3c5d 0%, #071426 55%, #020817 100%)", bgLight: "linear-gradient(180deg, #bae6fd 0%, #f0f9ff 50%, #f8fafc 100%)" },
  2: { name: "Tầng 2: Chạng Vạng (200m–1.000m)", color: "#3b82f6", soft: "rgba(59,130,246,0.16)", bgDark: "linear-gradient(180deg, #0c2d5e 0%, #061224 55%, #020817 100%)", bgLight: "linear-gradient(180deg, #bfdbfe 0%, #eff6ff 50%, #f8fafc 100%)" },
  3: { name: "Tầng 3: Nửa Đêm (1.000m–4.000m)", color: "#06b6d4", soft: "rgba(6,182,212,0.16)", bgDark: "linear-gradient(180deg, #083344 0%, #030b17 60%, #020617 100%)", bgLight: "linear-gradient(180deg, #a5f3fc 0%, #ecfeff 50%, #f8fafc 100%)" },
  4: { name: "Tầng 4: Vực Thẳm (4.000m–6.000m)", color: "#14b8a6", soft: "rgba(20,184,166,0.16)", bgDark: "linear-gradient(180deg, #042f2e 0%, #020817 60%, #01040c 100%)", bgLight: "linear-gradient(180deg, #99f6e4 0%, #f0fdfa 50%, #f8fafc 100%)" },
  5: { name: "Tầng 5: Rãnh Mariana (>6.000m)", color: "#8b5cf6", soft: "rgba(139,92,246,0.18)", bgDark: "linear-gradient(180deg, #1e1b4b 0%, #020617 60%, #01030b 100%)", bgLight: "linear-gradient(180deg, #ddd6fe 0%, #f5f3ff 50%, #f8fafc 100%)" }
};

// Dữ liệu Bảng 1: Tiến độ đang học theo 5 tầng đại dương (đồng bộ docs/curriculum-content.md)
const PROGRESS_DATA = [
  { id: 1, chapter: "Chương 1 • Tin văn phòng & Ứng dụng phổ thông", zone: "Tầng Mặt Trời (0–200m)", lessons: "7 / 8 bài", percent: 88, boss: "🦈 Cá Mập Trắng Lớn", status: "doing", statusLabel: "Sẵn sàng Đấu Trùm", color: "#0ea5e9" },
  { id: 2, chapter: "Chương 2 • Hệ điều hành & Máy tính cơ bản", zone: "Tầng Chạng Vạng (200–1.000m)", lessons: "3 / 5 bài", percent: 60, boss: "🦑 Mực Khổng Lồ", status: "doing", statusLabel: "Đang học", color: "#3b82f6" },
  { id: 3, chapter: "Chương 3 • Mạng máy tính & Internet", zone: "Tầng Nửa Đêm (1.000–4.000m)", lessons: "1 / 5 bài", percent: 20, boss: "🐡 Cá Cần Câu Vực Sâu", status: "doing", statusLabel: "Đang học", color: "#06b6d4" },
  { id: 4, chapter: "Chương 4 • An toàn & Bảo mật thông tin", zone: "Tầng Vực Thẳm (4.000–6.000m)", lessons: "0 / 5 bài", percent: 0, boss: "🐟 Cá Răng Nanh", status: "locked", statusLabel: "Chưa mở khóa", color: "#14b8a6" },
  { id: 5, chapter: "Chương 5 • Tư duy thuật toán", zone: "Rãnh Mariana (>6.000m)", lessons: "0 / 5 bài", percent: 0, boss: "🐉 Cá Ốc Mariana", status: "locked", statusLabel: "Chưa mở khóa", color: "#8b5cf6" }
];

// Dữ liệu Bảng 2: Việc đang làm dở (In Progress)
const DEFAULT_INPROGRESS = [
  { id: "ip-1", code: "TH-W02", title: "Thực hành Word: Tạo thư mời hàng loạt (Mail Merge)", zone: "Tầng 2 • Chạng Vạng", stepText: "Đang dừng ở Bước 2 / 4 (Select Recipients)", percent: 50, color: "#3b82f6", updated: "Hôm nay, 08:30" },
  { id: "ip-2", code: "BOSS-02", title: "Đấu Trùm Chương 2: Mực Khổng Lồ (Luyện tập)", zone: "Tầng 2 • Chạng Vạng", stepText: "Đã trả lời 4 / 10 câu • Còn 2/3 bình Oxy", percent: 40, color: "#f43f5e", updated: "Hôm qua, 21:15" },
  { id: "ip-3", code: "BG-M02", title: "Bài giảng: Địa chỉ IP, DNS và giao thức HTTPS", zone: "Tầng 3 • Nửa Đêm", stepText: "Đã xem 75% nội dung & hoạt ảnh Sonar", percent: 75, color: "#06b6d4", updated: "2 ngày trước" }
];

// Dữ liệu Bảng 3: Việc cần làm (To-do)
const DEFAULT_TODOS = [
  { id: "td-1", title: "Hoàn thành bài thực hành Excel TH-E03 (Biểu đồ doanh số)", due: "Hạn: 28/11", priority: "Cao", tag: "Thực hành", done: false },
  { id: "td-2", title: "Sửa và nộp lại bài TH-E01 (Cố định vùng $A$2:$D$10)", due: "Bị từ chối • Nộp lại trước 29/11", priority: "Gấp", tag: "Nộp lại", done: false },
  { id: "td-3", title: "Khiêu chiến Trùm cuối Tầng 2 (Mực Khổng Lồ) để mở khóa Tầng 3", due: "Mục tiêu tuần này", priority: "Trung bình", tag: "Đấu Trùm", done: false },
  { id: "td-4", title: "Ôn lại 10 phím tắt Windows cơ bản ở Tầng 1", due: "Đã hoàn thành", priority: "Thấp", tag: "Ôn tập", done: true }
];

const STORAGE_KEY_TODOS = "thp_student_todos_v1";
const STORAGE_KEY_INPROG = "thp_student_inprog_v1";

let currentZone = 2;
let todoFilter = "all";
let progressFilter = "all";

let inProgressItems = JSON.parse(localStorage.getItem(STORAGE_KEY_INPROG) || "null") || [...DEFAULT_INPROGRESS];
let todoItems = JSON.parse(localStorage.getItem(STORAGE_KEY_TODOS) || "null") || [...DEFAULT_TODOS];

function saveState() {
  localStorage.setItem(STORAGE_KEY_TODOS, JSON.stringify(todoItems));
  localStorage.setItem(STORAGE_KEY_INPROG, JSON.stringify(inProgressItems));
}

// ==================== THEME & ZONE SWITCHER ====================
function applyZone(zoneId) {
  currentZone = zoneId;
  const z = ZONES[zoneId];
  const isLight = document.body.classList.contains("light-mode");
  document.documentElement.style.setProperty("--accent", z.color);
  document.documentElement.style.setProperty("--accent-soft", z.soft);
  document.documentElement.style.setProperty("--bg-main", isLight ? z.bgLight : z.bgDark);
  document.getElementById("topZoneLabel").textContent = z.name;

  document.querySelectorAll(".zone-pill").forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.zone) === zoneId);
  });
}

// ==================== RENDER BẢNG 1: TIẾN ĐỘ ĐANG HỌC ====================
function renderProgressTable() {
  const tbody = document.getElementById("progressTableBody");
  const filtered = PROGRESS_DATA.filter(item => progressFilter === "all" || item.status === progressFilter);

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6"><div class="empty-state">Không có chương học nào thuộc trạng thái này.</div></td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(item => {
    const badgeClass = item.status === "done" ? "badge-done" : item.status === "doing" ? "badge-doing" : "badge-locked";
    const btnLabel = item.status === "done" ? "Ôn lại" : item.status === "doing" ? "Học tiếp →" : "Chưa mở";
    return `
      <tr style="--row-col:${item.color}">
        <td>
          <div class="zone-cell">
            <span class="zone-bar-indicator"></span>
            <div>
              <div style="font-weight:600;">${item.chapter}</div>
              <div style="font-size:0.78rem; color:var(--text-secondary);">${item.zone}</div>
            </div>
          </div>
        </td>
        <td class="mono">${item.lessons}</td>
        <td>
          <div class="progress-inline">
            <div class="progress-track"><div class="progress-fill" style="width:${item.percent}%"></div></div>
            <span class="mono" style="font-size:0.8rem; font-weight:700;">${item.percent}%</span>
          </div>
        </td>
        <td>${item.boss}</td>
        <td><span class="badge ${badgeClass}">${item.statusLabel}</span></td>
        <td>
          <a class="btn btn-outline btn-sm" href="student-lesson-view.html" ${item.status === "locked" ? 'style="pointer-events:none; opacity:0.45;"' : ""}>${btnLabel}</a>
        </td>
      </tr>
    `;
  }).join("");
}

// ==================== RENDER BẢNG 2: VIỆC ĐANG LÀM DỞ ====================
function renderInProgress() {
  const list = document.getElementById("inProgressList");
  document.getElementById("kpiInProgress").textContent = String(inProgressItems.length).padStart(2, "0");

  if (inProgressItems.length === 0) {
    list.innerHTML = `<div class="empty-state">Tuyệt vời! Bạn không còn bài học hay bài thực hành nào đang làm dở.</div>`;
    return;
  }

  list.innerHTML = inProgressItems.map(item => `
    <article class="inprogress-item" style="--item-col:${item.color}">
      <div class="item-top">
        <div>
          <div class="mono" style="font-size:0.72rem; font-weight:700; color:${item.color};">${item.code} • ${item.zone}</div>
          <div class="item-title">${item.title}</div>
          <div class="item-meta">${item.stepText}</div>
        </div>
        <span class="badge badge-warn mono">${item.percent}%</span>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${item.percent}%; background:${item.color};"></div></div>
      <div class="item-bottom">
        <span style="font-size:0.76rem; color:var(--text-muted);">Cập nhật: ${item.updated}</span>
        <button class="btn btn-primary btn-sm" type="button" onclick="continueWork('${item.id}')">Tiếp tục (+25%)</button>
      </div>
    </article>
  `).join("");
}

function continueWork(id) {
  const target = inProgressItems.find(x => x.id === id);
  if (!target) return;
  target.percent = Math.min(100, target.percent + 25);
  target.updated = "Vừa xong";
  if (target.percent >= 100) {
    inProgressItems = inProgressItems.filter(x => x.id !== id);
  }
  saveState();
  renderInProgress();
}

// ==================== RENDER BẢNG 3: VIỆC CẦN LÀM ====================
function renderTodos() {
  const list = document.getElementById("todoList");
  const pendingCount = todoItems.filter(t => !t.done).length;
  document.getElementById("kpiTodoCount").textContent = String(pendingCount).padStart(2, "0");

  const filtered = todoItems.filter(t => {
    if (todoFilter === "pending") return !t.done;
    if (todoFilter === "done") return t.done;
    return true;
  });

  if (filtered.length === 0) {
    list.innerHTML = `<div class="empty-state">Không có việc cần làm nào trong mục này. Hãy thêm mục tiêu mới ở trên!</div>`;
    return;
  }

  list.innerHTML = filtered.map(item => {
    const prioClass = item.priority === "Gấp" ? "badge-danger" : item.priority === "Cao" ? "badge-warn" : "badge-doing";
    return `
      <div class="todo-item ${item.done ? "completed" : ""}">
        <div class="todo-left">
          <input type="checkbox" ${item.done ? "checked" : ""} onchange="toggleTodo('${item.id}')" aria-label="Đánh dấu hoàn thành" />
          <div>
            <div class="todo-title">${item.title}</div>
            <div class="todo-due">${item.due} • <span class="badge ${prioClass}" style="padding:2px 7px; font-size:0.68rem;">${item.tag}</span></div>
          </div>
        </div>
        <button class="icon-del" type="button" onclick="deleteTodo('${item.id}')" title="Xóa khỏi danh sách">&times;</button>
      </div>
    `;
  }).join("");
}

function toggleTodo(id) {
  const item = todoItems.find(t => t.id === id);
  if (item) {
    item.done = !item.done;
    saveState();
    renderTodos();
  }
}

function deleteTodo(id) {
  todoItems = todoItems.filter(t => t.id !== id);
  saveState();
  renderTodos();
}

// ==================== EVENT LISTENERS ====================
document.querySelectorAll(".zone-pill").forEach(btn => {
  btn.addEventListener("click", () => applyZone(Number(btn.dataset.zone)));
});

document.getElementById("themeToggleBtn").addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  applyZone(currentZone);
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

document.querySelectorAll("[data-progress-filter]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-progress-filter]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    progressFilter = btn.dataset.progressFilter;
    renderProgressTable();
  });
});

document.querySelectorAll("[data-todo-filter]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-todo-filter]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    todoFilter = btn.dataset.todoFilter;
    renderTodos();
  });
});

document.getElementById("todoForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("todoInput");
  const err = document.getElementById("todoError");
  const text = input.value.trim();

  if (text.length < 3) {
    err.classList.add("show");
    return;
  }
  err.classList.remove("show");

  todoItems.unshift({
    id: `td-${Date.now()}`,
    title: text,
    due: "Tự thêm hôm nay",
    priority: "Cao",
    tag: "Cá nhân",
    done: false
  });
  input.value = "";
  saveState();
  renderTodos();
});

// Init
applyZone(2);
renderProgressTable();
renderInProgress();
renderTodos();
