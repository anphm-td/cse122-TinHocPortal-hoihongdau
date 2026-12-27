import shellCss from "./shell-styles.css?inline";
import { injectStyleOnce } from "./style-injector.js";
import { createGuideController } from "./guide-driver.js";

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getStepLabel(step, idx) {
  if (!step) return `Bước ${idx + 1}`;
  if (typeof step === "string") return step;
  return step.text || step.instruction || step.actionType || `Bước ${idx + 1}`;
}

/**
 * Pure-theory lessons that have no practiceId and should default to Tab 2 (Conceptual Simulations).
 */
export const PURE_THEORY_LESSONS = new Set(["ch2-01", "ch3-01", "ch4-01"]);

/**
 * Micro-sandbox contextual metadata for Excel lessons (Split-View Click-to-Launch).
 */
const LESSON_EXCEL_MICRO = {
  "ch1-05": {
    practiceId: "TH-E01",
    eyebrow: "MICRO-SANDBOX • EXCEL THẬT (UNIVER SHEETS)",
    title: "Thử tay Địa chỉ tuyệt đối ($) & Hàm ROUND / SUM / AVERAGE",
    desc: "Khởi động bảng tính Excel thật ngay trong bài giảng để thử gõ công thức =ROUND(D6*$D$3+E6*$E$3+F6*$F$3,1) và kéo Fill Handle.",
    chips: ["Gõ công thức thật", "Khóa ô $D$3", "Xuất .xlsx"]
  },
  "ch1-06": {
    practiceId: "TH-E01",
    eyebrow: "MICRO-SANDBOX • EXCEL THẬT (UNIVER SHEETS)",
    title: "Thử tay Hàm điều kiện IF, AND, MIN & COUNTIF",
    desc: "Thực hành trực tiếp câu lệnh xét Đạt/Chưa đạt có điều kiện điểm liệt (<4.0) và thống kê tỷ lệ đạt bằng COUNTIF.",
    chips: ["IF / AND / MIN", "COUNTIF", "Chấm tức thì"]
  },
  "ch1-07": {
    practiceId: "TH-E02",
    eyebrow: "MICRO-SANDBOX • EXCEL THẬT (UNIVER SHEETS)",
    title: "Thử tay VLOOKUP liên Sheet, Pivot Table & Combo Chart",
    desc: "Nạp sẵn bảng doanh thu 16 chuyến & danh mục chi nhánh để thực hành VLOOKUP/IFERROR và dựng bảng tổng hợp Pivot.",
    chips: ["VLOOKUP liên Sheet", "Pivot Builder", "Xuất .xlsx"]
  },
  "ch1-10": {
    practiceId: "TH-E03",
    eyebrow: "MICRO-SANDBOX • EXCEL THẬT (UNIVER SHEETS)",
    title: "Thử tay Làm sạch dữ liệu, XLOOKUP & FILTER động",
    desc: "Nạp sẵn dữ liệu đơn hàng ERP bẩn để thử tách cột, lọc trùng và tra cứu hiện đại bằng XLOOKUP / UNIQUE / FILTER.",
    chips: ["Làm sạch ERP", "XLOOKUP / FILTER", "Data Validation"]
  },
  "ch1-11": {
    practiceId: "TH-E04",
    eyebrow: "MICRO-SANDBOX • EXCEL THẬT (UNIVER SHEETS)",
    title: "Thử tay Power Query gộp Quý 1–2 & Dashboard KPI",
    desc: "Khởi động bảng tính mẫu để chạy mô phỏng Power Query gộp tệp CSV Q1 + Q2 và quan sát KPI cập nhật tự động.",
    chips: ["Gộp CSV Q1+Q2", "KPI Dashboard", "Xuất .xlsx"]
  }
};

/**
 * Micro-sandbox contextual metadata for Word lessons (Split-View Click-to-Launch).
 */
const LESSON_WORD_MICRO = {
  "ch1-01": {
    practiceId: "TH-W01",
    eyebrow: "MICRO-SANDBOX • WORD THẬT (SUPERDOC .DOCX)",
    title: "Thử tay chuẩn hóa văn bản hành chính NĐ 30/2020",
    desc: "Mở trực tiếp bản thảo Thông báo NCKH (.docx) ngay trong bài giảng để thử định dạng khổ A4, lề 2-2-3-2, Quốc hiệu và Phiếu đăng ký.",
    chips: ["SuperDoc .docx", "Chuẩn NĐ 30", "Xuất .docx"]
  },
  "ch1-02": {
    practiceId: "TH-W02",
    eyebrow: "MICRO-SANDBOX • WORD THẬT (SUPERDOC .DOCX)",
    title: "Thử tay bảng biểu 12 ca & Repeat Header Rows",
    desc: "Nạp sẵn 12 dòng dữ liệu lịch trực phòng máy để thực hành Convert Text to Table, gộp tiêu đề 2 tầng và lặp tiêu đề trang.",
    chips: ["Bảng biểu 2 tầng", "Repeat Header", "Xuất .docx"]
  },
  "ch1-03": {
    practiceId: "TH-W03",
    eyebrow: "MICRO-SANDBOX • WORD THẬT (SUPERDOC .DOCX)",
    title: "Thử tay Styles Heading 1–3, Section & Mục lục tự động",
    desc: "Mở bản thảo Báo cáo Khoa học Sinh viên để áp Heading 1–3, phân tách Section i/ii vs 1/2/3 và sinh Mục lục 3 cấp.",
    chips: ["Heading 1–3", "3 Section", "TOC tự động"]
  },
  "ch1-04": {
    practiceId: "TH-W04",
    eyebrow: "MICRO-SANDBOX • WORD THẬT (SUPERDOC .DOCX)",
    title: "Thử tay Trộn thư (Mail Merge) từ nguồn CSV 10 SV",
    desc: "Nạp sẵn phôi Thư mời (.docx) kết nối trực tiếp tệp TH-W04_DanhSach_SinhVien.csv để duyệt bản ghi và kiểm chứng Rules Anh/Chị.",
    chips: ["Mail Merge CSV", "Rules Anh/Chị", "Duyệt 10 SV"]
  },
  "ch1-09": {
    practiceId: "TH-W05",
    eyebrow: "MICRO-SANDBOX • WORD THẬT (SUPERDOC .DOCX)",
    title: "Thử tay So sánh v1/v2, Track Changes & Xuất PDF sạch",
    desc: "Mở hợp đồng dịch vụ với chế độ Suggesting (Track Changes gốc OOXML) để truy vết 3 sửa đổi ngầm và làm sạch Metadata.",
    chips: ["Compare v1/v2", "Track Changes", "PDF sạch"]
  }
};

/**
 * Unified Micro-sandbox mapping for Phase 1C (PPT/AI), Phase 2 (OS/Net), and Phase 3 (Security/Algo).
 */
const LESSON_EXTRA_MICRO = {
  "ch1-08": { practiceId: "TH-P01", title: "Thử tay Slide Master 16:9, Morph & Xuất .pptx", software: "PowerPoint" },
  "ch1-12": { practiceId: "TH-AI01", title: "Thử tay Ẩn danh PII & Prompt CGSE trên AI Copilot", software: "Office + AI" },
  "ch1-13": { practiceId: "TH-AI01", title: "Ôn tập Office + AI Copilot & Nhật ký kiểm chứng", software: "Office + AI" },
  "ch2-02": { practiceId: "TH-OS01", title: "Thử tay GB vs GiB & Hệ nhị phân/thập lục phân", software: "Task Manager" },
  "ch2-03": { practiceId: "TH-OS01", title: "Thử tay Windows 11 Task Manager (CPU/RAM/PID)", software: "Task Manager" },
  "ch2-04": { practiceId: "TH-OS02", title: "Thử tay File Explorer, đuôi kép .pdf.bat & JSZip", software: "File Explorer" },
  "ch2-05": { practiceId: "TH-OS03", title: "Thử tay PowerShell / Bash CLI (Xterm.js)", software: "Terminal CLI" },
  "ch2-06": { practiceId: "TH-OS03", title: "Ôn tập Hệ điều hành & Dòng lệnh Xterm.js", software: "Terminal CLI" },
  "ch3-02": { practiceId: "TH-NET01", title: "Thử tay ipconfig / ping trên Network CLI (Xterm.js)", software: "Network CLI" },
  "ch3-03": { practiceId: "TH-NET01", title: "Thử tay Subnet, Gateway & tracert trên Xterm.js", software: "Network CLI" },
  "ch3-04": { practiceId: "TH-NET02", title: "Thử tay Chrome DevTools Network & Chứng chỉ TLS", software: "DevTools" },
  "ch3-05": { practiceId: "TH-NET01", title: "Thử tay Chẩn đoán mạng (ping, nslookup, tracert)", software: "Network CLI" },
  "ch3-06": { practiceId: "TH-NET03", title: "Thử tay Toán tử Google Scholar & Phân quyền Cloud", software: "Scholar & Cloud" },
  "ch3-07": { practiceId: "TH-NET04", title: "Thử tay Email BLUF, MoM & Kanban WIP≤2", software: "Digital Workplace" },
  "ch4-02": { practiceId: "TH-SEC02", title: "Thử tay Giám định Phishing & Subdomain Spoofing", software: "Security Lab" },
  "ch4-03": { practiceId: "TH-SEC01", title: "Thử tay Passphrase zxcvbn-ts & 2FA TOTP QR thật", software: "Vault & 2FA" },
  "ch4-04": { practiceId: "TH-SEC01", title: "Thử tay Mã hóa & Bảo vệ tài khoản đa yếu tố", software: "Vault & 2FA" },
  "ch4-05": { practiceId: "TH-SEC02", title: "Thử tay Kế hoạch sao lưu 3-2-1 & Diễn tập RTO", software: "Security Lab" },
  "ch4-06": { practiceId: "TH-SEC03", title: "Thử tay Phân loại 4 cấp & Ẩn danh PII SHA-256", software: "AI Privacy" },
  "ch5-01": { practiceId: "TH-ALG01", title: "Thử tay Phân tích IPO & Lưu đồ LogicFlow", software: "LogicFlow" },
  "ch5-02": { practiceId: "TH-ALG01", title: "Thử tay Vẽ lưu đồ khối kéo-thả (LogicFlow)", software: "LogicFlow" },
  "ch5-03": { practiceId: "TH-ALG02", title: "Thử tay Rẽ nhánh & Chạy Python Skulpt", software: "Python (Skulpt)" },
  "ch5-04": { practiceId: "TH-ALG02", title: "Thử tay Trace Table & Vòng lặp trên Skulpt", software: "Python (Skulpt)" },
  "ch5-05": { practiceId: "TH-ALG03", title: "Thử tay Selection Sort & Binary Search (Skulpt)", software: "Python (Skulpt)" },
  "ch5-06": { practiceId: "TH-ALG03", title: "Thử tay Kiểm thử 6 Test Cases & Gỡ lỗi Off-by-One", software: "Python (Skulpt)" }
};

/**
 * Resolves which SDK adapter handles a practice.
 * Returns null if the practice currently falls back to legacy practice-sandboxes.js.
 */
export function resolveSdkAdapterKey(practice) {
  if (!practice) return null;
  const id = String(practice.id || "").trim().toUpperCase();
  if (/^TH-E0[1-4]$/.test(id)) return "excel-univer";
  if (/^TH-W0[1-5]$/.test(id)) return "word-superdoc";
  if (id === "TH-P01") return "slide-ppt";
  if (id === "TH-AI01") return "office-ai";
  if (id === "TH-OS01" || id === "TH-OS02") return "os-apps";
  if (id === "TH-OS03" || id === "TH-NET01") return "terminal-xterm";
  if (/^TH-NET0[2-4]$/.test(id)) return "net-apps";
  if (/^TH-SEC0[1-3]$/.test(id)) return "security-apps";
  if (id === "TH-ALG01") return "flowchart-logicflow";
  if (id === "TH-ALG02" || id === "TH-ALG03") return "algo-python";
  return null;
}

async function loadAdapterFactory(adapterKey) {
  if (adapterKey === "excel-univer") {
    const mod = await import("../adapters/excel-univer.js");
    return mod.createExcelUniverAdapter;
  }
  if (adapterKey === "word-superdoc") {
    const mod = await import("../adapters/word-superdoc.js");
    return mod.createWordSuperdocAdapter;
  }
  if (adapterKey === "slide-ppt") {
    const mod = await import("../adapters/slide-ppt.js");
    return mod.createSlidePptAdapter;
  }
  if (adapterKey === "office-ai") {
    const mod = await import("../adapters/office-ai.js");
    return mod.createOfficeAiAdapter;
  }
  if (adapterKey === "os-apps") {
    const mod = await import("../adapters/os-apps.js");
    return mod.createOsAppsAdapter;
  }
  if (adapterKey === "terminal-xterm") {
    const mod = await import("../adapters/terminal-xterm.js");
    return mod.createTerminalXtermAdapter;
  }
  if (adapterKey === "net-apps") {
    const mod = await import("../adapters/net-apps.js");
    return mod.createNetAppsAdapter;
  }
  if (adapterKey === "security-apps") {
    const mod = await import("../adapters/security-apps.js");
    return mod.createSecurityAppsAdapter;
  }
  if (adapterKey === "flowchart-logicflow") {
    const mod = await import("../adapters/flowchart-logicflow.js");
    return mod.createFlowchartLogicflowAdapter;
  }
  if (adapterKey === "algo-python") {
    const mod = await import("../adapters/algo-python.js");
    return mod.createAlgoPythonAdapter;
  }
  return null;
}

/**
 * Mounts a full practice workspace inside THPPracticeShell.
 */
export function createPracticeShell(container, practice, opts = {}) {
  injectStyleOnce("thp-shell-css", shellCss);

  const adapterKey = resolveSdkAdapterKey(practice);
  const guide = createGuideController();
  const steps = Array.isArray(practice?.steps) ? practice.steps : [];
  let stepChecks = Array.isArray(opts.initialSteps)
    ? opts.initialSteps.slice()
    : steps.map(() => false);
  let activeStepIdx = Math.max(0, stepChecks.indexOf(false));
  let isFullscreen = false;
  let currentAdapter = null;
  let destroyed = false;

  const isExcel = adapterKey === "excel-univer";
  const isWord = adapterKey === "word-superdoc";
  const isPpt = adapterKey === "slide-ppt";
  const isZipExport = adapterKey === "office-ai" || adapterKey === "os-apps" || adapterKey === "terminal-xterm";
  const pillClass = isExcel
    ? ""
    : isWord || /^TH-W/i.test(practice?.id || "")
    ? " thp-shell__app-pill--word"
    : isPpt || /^TH-P/i.test(practice?.id || "")
    ? " thp-shell__app-pill--ppt"
    : "";
  const APP_LABELS = {
    "excel-univer": "Microsoft Excel (Univer)",
    "word-superdoc": "Microsoft Word (SuperDoc)",
    "slide-ppt": "PowerPoint (Konva + PptxGenJS)",
    "office-ai": "Office + AI Copilot",
    "os-apps": "Windows OS Lab",
    "terminal-xterm": "Terminal CLI (Xterm.js)",
    "net-apps": "Network & Web Lab",
    "security-apps": "Cybersecurity Lab",
    "flowchart-logicflow": "Flowchart (LogicFlow)",
    "algo-python": "Python 3 (Skulpt + CM6)"
  };
  const appLabel = APP_LABELS[adapterKey] || practice?.shortSoftware || "Sandbox Thực hành";

  const hasFileActions = Boolean(adapterKey);
  const fileMenuItems = [];
  if (isExcel) {
    fileMenuItems.push(`<button type="button" class="thp-file-menu__item" data-shell-import data-guide-id="import-file">Nhập tệp (.xlsx/.csv)</button>`);
    fileMenuItems.push(`<button type="button" class="thp-file-menu__item" data-shell-export>Xuất tệp Excel (.xlsx)</button>`);
  } else if (isWord) {
    fileMenuItems.push(`<button type="button" class="thp-file-menu__item" data-shell-import data-guide-id="import-file">Nhập tệp (.docx)</button>`);
    fileMenuItems.push(`<button type="button" class="thp-file-menu__item" data-shell-export>Xuất tệp Word (.docx)</button>`);
    fileMenuItems.push(`<button type="button" class="thp-file-menu__item" data-shell-export-pdf data-guide-id="export-pdf">In / Lưu PDF</button>`);
  } else if (isPpt) {
    fileMenuItems.push(`<button type="button" class="thp-file-menu__item" data-shell-export>Xuất PowerPoint (.pptx)</button>`);
  } else if (isZipExport) {
    fileMenuItems.push(`<button type="button" class="thp-file-menu__item" data-shell-export>Xuất gói (.zip)</button>`);
  }
  if (hasFileActions) {
    if (fileMenuItems.length) {
      fileMenuItems.push(`<div class="thp-file-menu__sep" role="separator"></div>`);
    }
    fileMenuItems.push(`<button type="button" class="thp-file-menu__item" data-shell-reset>Đặt lại mẫu</button>`);
  }

  container.innerHTML = `
    <div class="thp-shell${opts.compact ? " is-compact" : ""}" data-thp-shell>
      <div class="thp-shell__bar" role="toolbar" aria-label="Điều khiển không gian thực hành">
        <div class="thp-shell__brand">
          <span class="thp-shell__app-pill${pillClass}">${esc(appLabel)}</span>
          ${opts.compact ? "" : `<p class="thp-shell__title" title="${esc(practice?.title || "")}">${esc(practice?.id ? `${practice.id} • ${practice.title}` : practice?.title || "")}</p>`}
        </div>
        <div class="thp-shell__controls">
          <div class="thp-mode-switch" role="group" aria-label="Chọn chế độ thực hành" data-guide-id="mode-switch">
            <button type="button" class="thp-mode-btn is-active" data-shell-mode="learn" aria-pressed="true">Chế độ Học</button>
            <button type="button" class="thp-mode-btn" data-shell-mode="self" aria-pressed="false">Tự làm</button>
          </div>
          ${
            hasFileActions
              ? `
          <div class="thp-file-menu" data-shell-file-menu>
            ${isExcel ? `<input type="file" accept=".xlsx,.xls,.csv" hidden data-shell-import-input />` : isWord ? `<input type="file" accept=".docx" hidden data-shell-import-input />` : ""}
            <button type="button" class="thp-shell__btn" data-shell-file-trigger data-guide-id="export-file" aria-haspopup="menu" aria-expanded="false">Tệp ▾</button>
            <div class="thp-file-menu__dropdown" role="menu" data-shell-file-dropdown hidden>
              ${fileMenuItems.join("")}
            </div>
          </div>`
              : ""
          }
          <button type="button" class="thp-shell__btn thp-shell__btn--icon" data-shell-fullscreen data-guide-id="fullscreen-btn" aria-pressed="false" aria-label="Toàn màn hình" title="Toàn màn hình (Esc để thoát)">⛶</button>
        </div>
      </div>

      <div class="thp-shell__fs-step" data-shell-fs-banner>
        <div class="thp-shell__fs-step-text">
          <span class="thp-shell__fs-badge" data-fs-badge>Bước 1/${steps.length || 1}</span>
          <span data-fs-text>${esc(getStepLabel(steps[activeStepIdx], activeStepIdx))}</span>
        </div>
        <button type="button" class="thp-shell__btn thp-shell__btn--icon" data-fs-exit aria-label="Thoát toàn màn hình" title="Thoát toàn màn hình (Esc)">✕</button>
      </div>

      <div class="thp-shell__helper" data-shell-helper hidden></div>

      <div class="thp-sandbox-host" data-shell-host>
        <div class="thp-shell__loading" data-shell-loading>
          <div class="thp-shell__spinner" aria-hidden="true"></div>
          <p style="margin:0;font-weight:600;font-size:13.5px;">Đang khởi động ${esc(appLabel)}...</p>
        </div>
      </div>
    </div>
  `;

  const shellEl = container.querySelector("[data-thp-shell]");
  const hostEl = container.querySelector("[data-shell-host]");
  const helperEl = container.querySelector("[data-shell-helper]");
  const loadingEl = container.querySelector("[data-shell-loading]");
  const fsBadgeEl = container.querySelector("[data-fs-badge]");
  const fsTextEl = container.querySelector("[data-fs-text]");
  const fsBtn = container.querySelector("[data-shell-fullscreen]");
  const importInput = container.querySelector("[data-shell-import-input]");
  const fileMenuEl = container.querySelector("[data-shell-file-menu]");
  const fileTrigger = container.querySelector("[data-shell-file-trigger]");
  const fileDropdown = container.querySelector("[data-shell-file-dropdown]");
  let autoGuideTimer = null;

  function closeFileMenu() {
    if (fileDropdown) fileDropdown.hidden = true;
    if (fileTrigger) fileTrigger.setAttribute("aria-expanded", "false");
  }

  function updateStatusUi() {
    const nextUnfinished = stepChecks.indexOf(false);
    if (nextUnfinished !== -1) {
      activeStepIdx = nextUnfinished;
    }
    if (fsBadgeEl && fsTextEl) {
      if (nextUnfinished === -1 && steps.length > 0) {
        fsBadgeEl.textContent = `Hoàn thành ${steps.length}/${steps.length}`;
        fsTextEl.textContent = "Đã đạt toàn bộ bước.";
      } else {
        fsBadgeEl.textContent = `Bước ${activeStepIdx + 1}/${steps.length || 1}`;
        fsTextEl.textContent = getStepLabel(steps[activeStepIdx], activeStepIdx);
      }
    }
  }

  function setStatusMessage() {
    // Intentionally silent: bottom status text strip removed per UX overhaul.
  }

  function spotlightStep(stepIndex) {
    if (destroyed || guide.getMode() !== "learn") return;
    if (!shellEl || shellEl.offsetParent === null) return;
    const idx = typeof stepIndex === "number" ? stepIndex : activeStepIdx;
    const isLast = idx >= steps.length - 1;
    const guideOpts = {
      isLast,
      onSkip: () => {
        const nextIdx = idx + 1;
        if (nextIdx < steps.length) {
          activeStepIdx = nextIdx;
          updateStatusUi();
          spotlightStep(nextIdx);
        }
      }
    };

    if (currentAdapter && typeof currentAdapter.getGuideStepTarget === "function") {
      const target = currentAdapter.getGuideStepTarget(idx, shellEl);
      if (target) {
        guide.highlightStep(target, guideOpts);
        return;
      }
    }
    const fallbackEl =
      hostEl.querySelector("[data-guide-step='" + (idx + 1) + "']") ||
      hostEl.querySelector(".sb-toolbar, .sb-cli-form, .sb-card") ||
      hostEl;
    guide.highlightStep(
      {
        selector: fallbackEl,
        title: `Bước ${idx + 1}/${steps.length || 1}`,
        description: getStepLabel(steps[idx], idx),
        side: "top",
        align: "center"
      },
      guideOpts
    );
  }

  function scheduleAutoSpotlight(idx, delayMs = 320) {
    if (autoGuideTimer) {
      clearTimeout(autoGuideTimer);
      autoGuideTimer = null;
    }
    if (destroyed || guide.getMode() !== "learn") return;
    autoGuideTimer = setTimeout(() => {
      autoGuideTimer = null;
      if (!destroyed && guide.getMode() === "learn" && stepChecks.indexOf(false) !== -1) {
        spotlightStep(typeof idx === "number" ? idx : activeStepIdx);
      }
    }, delayMs);
  }

  function setFullscreen(next) {
    isFullscreen = !!next;
    shellEl.classList.toggle("is-fullscreen", isFullscreen);
    if (fsBtn) {
      fsBtn.setAttribute("aria-pressed", isFullscreen ? "true" : "false");
      fsBtn.textContent = isFullscreen ? "⤡" : "⛶";
      fsBtn.title = isFullscreen ? "Thu nhỏ (Esc)" : "Toàn màn hình (Esc để thoát)";
    }
    document.body.style.overflow = isFullscreen ? "hidden" : "";
    window.dispatchEvent(new Event("resize"));
    if (currentAdapter && typeof currentAdapter.onResize === "function") {
      setTimeout(() => currentAdapter.onResize(), 80);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Escape") {
      if (fileDropdown && !fileDropdown.hidden) {
        closeFileMenu();
        return;
      }
      if (isFullscreen) {
        e.preventDefault();
        setFullscreen(false);
      }
    }
  }
  document.addEventListener("keydown", handleKeyDown);

  function handleDocClick(e) {
    if (fileMenuEl && fileDropdown && !fileDropdown.hidden && !fileMenuEl.contains(e.target)) {
      closeFileMenu();
    }
  }
  document.addEventListener("click", handleDocClick);

  fileTrigger?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!fileDropdown) return;
    const willOpen = fileDropdown.hidden;
    fileDropdown.hidden = !willOpen;
    fileTrigger.setAttribute("aria-expanded", willOpen ? "true" : "false");
  });

  // Mode toggle (Chế độ Học / Tự làm)
  shellEl.querySelectorAll("[data-shell-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextMode = btn.getAttribute("data-shell-mode");
      guide.setMode(nextMode);
      shellEl.querySelectorAll("[data-shell-mode]").forEach((b) => {
        const active = b.getAttribute("data-shell-mode") === nextMode;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      if (nextMode === "learn" && stepChecks.indexOf(false) !== -1) {
        spotlightStep(activeStepIdx);
      }
    });
  });

  shellEl.querySelector("[data-fs-exit]")?.addEventListener("click", () => setFullscreen(false));
  fsBtn?.addEventListener("click", () => setFullscreen(!isFullscreen));

  // File menu actions (Import / Export / PDF / Reset)
  shellEl.querySelector("[data-shell-import]")?.addEventListener("click", () => {
    closeFileMenu();
    if (importInput) importInput.click();
  });
  importInput?.addEventListener("change", async () => {
    const file = importInput.files && importInput.files[0];
    importInput.value = "";
    if (!file || !currentAdapter || typeof currentAdapter.importFile !== "function") return;
    try {
      await currentAdapter.importFile(file);
      if (window.THPStore?.toast) {
        window.THPStore.toast("Đã nhập tệp vào Sandbox", file.name, "success");
      }
    } catch (err) {
      if (window.THPStore?.toast) {
        window.THPStore.toast("Không đọc được tệp", String(err.message || err), "error");
      }
    }
  });

  shellEl.querySelector("[data-shell-export]")?.addEventListener("click", async () => {
    closeFileMenu();
    if (!currentAdapter || typeof currentAdapter.exportFile !== "function") return;
    const fmt = isWord ? "docx" : isPpt ? "pptx" : isZipExport ? "zip" : "xlsx";
    const label = isWord ? "Word (.docx)" : isPpt ? "PowerPoint (.pptx)" : isZipExport ? "Gói (.zip)" : "Excel (.xlsx)";
    try {
      const fileName = await currentAdapter.exportFile(fmt);
      if (window.THPStore?.toast) {
        window.THPStore.toast(`Đã xuất tệp ${label}`, fileName, "success");
      }
    } catch (err) {
      if (window.THPStore?.toast) {
        window.THPStore.toast("Lỗi xuất tệp", String(err.message || err), "error");
      }
    }
  });

  shellEl.querySelector("[data-shell-export-pdf]")?.addEventListener("click", async () => {
    closeFileMenu();
    if (!currentAdapter || typeof currentAdapter.exportFile !== "function") return;
    try {
      await currentAdapter.exportFile("pdf");
    } catch (err) {
      if (window.THPStore?.toast) {
        window.THPStore.toast("Lỗi xuất PDF", String(err.message || err), "error");
      }
    }
  });

  shellEl.querySelector("[data-shell-reset]")?.addEventListener("click", async () => {
    closeFileMenu();
    if (!currentAdapter || typeof currentAdapter.resetSample !== "function") return;
    await currentAdapter.resetSample();
    if (window.THPStore?.toast) {
      window.THPStore.toast("Đã đặt lại dữ liệu mẫu", practice?.id || "", "info");
    }
  });

  function handleStepVerified(idx, note) {
    if (destroyed) return;
    const wasDone = !!stepChecks[idx];
    stepChecks[idx] = true;
    updateStatusUi();
    if (typeof opts.onStepVerified === "function") {
      opts.onStepVerified(idx, note);
    }
    if (!wasDone && guide.getMode() === "learn") {
      const nextIdx = stepChecks.indexOf(false);
      if (nextIdx !== -1) {
        scheduleAutoSpotlight(nextIdx, 280);
      } else {
        guide.destroy();
      }
    }
  }

  // Mount actual SDK adapter or legacy fallback
  (async () => {
    try {
      if (adapterKey) {
        const factory = await loadAdapterFactory(adapterKey);
        if (destroyed) return;
        if (loadingEl) loadingEl.remove();
        currentAdapter = await factory({
          hostEl,
          helperEl,
          shellEl,
          practice,
          initialSteps: stepChecks.slice(),
          onStepVerified: handleStepVerified,
          onStateChange: (summary) => {
            if (!destroyed && typeof opts.onStateChange === "function") {
              opts.onStateChange(summary);
            }
          },
          onStatus: setStatusMessage,
          requestSpotlight: (idx) => spotlightStep(idx)
        });
      } else {
        if (loadingEl) loadingEl.remove();
        hostEl.style.height = "auto";
        hostEl.style.minHeight = "0";
        hostEl.style.background = "transparent";
        hostEl.style.padding = "12px";
        if (window.THPPracticeSandboxes && typeof window.THPPracticeSandboxes._legacyMountPracticeWorkspace === "function") {
          window.THPPracticeSandboxes._legacyMountPracticeWorkspace(hostEl, practice, {
            initialSteps: stepChecks.slice(),
            onStepVerified: handleStepVerified,
            onStateChange: opts.onStateChange
          });
        }
      }
      updateStatusUi();
      if (!opts.suppressAutoGuide && guide.getMode() === "learn" && stepChecks.indexOf(false) !== -1) {
        scheduleAutoSpotlight(activeStepIdx, 450);
      }
    } catch (err) {
      if (destroyed) return;
      hostEl.innerHTML = `
        <div class="thp-shell__loading">
          <p style="margin:0;font-weight:700;color:#b91c1c;">Không thể khởi động Sandbox SDK</p>
          <p style="margin:0;font-size:13px;max-width:440px;">${esc(err?.message || String(err))}</p>
        </div>
      `;
    }
  })();

  return {
    focusStep(idx) {
      if (typeof idx === "number" && idx >= 0 && idx < steps.length) {
        activeStepIdx = idx;
        updateStatusUi();
        if (guide.getMode() === "learn") {
          spotlightStep(idx);
        }
      }
    },
    destroy() {
      destroyed = true;
      if (autoGuideTimer) clearTimeout(autoGuideTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleDocClick);
      if (isFullscreen) {
        document.body.style.overflow = "";
      }
      guide.destroy();
      if (currentAdapter && typeof currentAdapter.destroy === "function") {
        try {
          currentAdapter.destroy();
        } catch (_) {}
      }
    }
  };
}

/**
 * Mounts Click-to-Launch Micro-Sandbox inside Split-View (student-lesson-view.html).
 * Returns { pureTheory: boolean, destroy: Function }
 */
export function mountLessonSplitDock(container, lesson, opts = {}) {
  injectStyleOnce("thp-shell-css", shellCss);
  const lid = String(lesson?.id || "").toLowerCase().trim();

  // Pure-theory lessons have no practiceId -> signal caller to open Tab 2 directly
  if (
    PURE_THEORY_LESSONS.has(lid) ||
    (!lesson?.practiceId && !LESSON_EXCEL_MICRO[lid] && !LESSON_WORD_MICRO[lid] && !LESSON_EXTRA_MICRO[lid])
  ) {
    container.innerHTML = "";
    return { pureTheory: true, destroy() {} };
  }

  let activeShell = null;
  const excelMeta = LESSON_EXCEL_MICRO[lid];
  const wordMeta = LESSON_WORD_MICRO[lid];
  const extraMeta = LESSON_EXTRA_MICRO[lid];

  if (excelMeta || wordMeta || extraMeta) {
    const meta = excelMeta || wordMeta || extraMeta;
    const isWordMicro = Boolean(wordMeta);
    const microPractice = {
      id: meta.practiceId,
      title: meta.title,
      shortSoftware: meta.software || (isWordMicro ? "Word" : "Excel"),
      steps: isWordMicro
        ? [
            { order: 1, text: "Thao tác trực tiếp trên văn bản Word (.docx) hoặc bấm công cụ hỗ trợ trên thanh trên." },
            { order: 2, text: "Kiểm tra kết quả hoặc xuất tệp .docx thật về máy." }
          ]
        : excelMeta
        ? [
            { order: 1, text: "Thử nhập công thức trực tiếp trên lưới ô (nhấn Enter để tính)." },
            { order: 2, text: "Kiểm chứng kết quả hoặc xuất tệp .xlsx mẫu." }
          ]
        : [
            { order: 1, text: "Thực hành trực tiếp thao tác chính trên Sandbox bên dưới." },
            { order: 2, text: "Kiểm chứng kết quả hoặc xuất tệp mẫu." }
          ],
      _microLessonId: lid
    };
    activeShell = createPracticeShell(container, microPractice, {
      compact: true,
      onStepVerified: (idx) => {
        if (typeof opts.onProgress === "function") {
          opts.onProgress(idx + 1, 2);
        }
      }
    });

    return {
      pureTheory: false,
      destroy() {
        if (activeShell) activeShell.destroy();
      }
    };
  }

  // Other lessons (Word, PowerPoint, CLI, Security, Algo) -> keep legacy mini-sandbox cleanly until Batch 1B/2/3
  if (window.THPPracticeSandboxes && typeof window.THPPracticeSandboxes._legacyMount === "function") {
    window.THPPracticeSandboxes._legacyMount(container, lesson, opts);
  }
  return {
    pureTheory: false,
    destroy() {
      if (activeShell) activeShell.destroy();
    }
  };
}
