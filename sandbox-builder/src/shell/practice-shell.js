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
 * Resolves which SDK adapter handles a practice.
 * Returns null if the practice currently falls back to legacy practice-sandboxes.js.
 */
export function resolveSdkAdapterKey(practice) {
  if (!practice) return null;
  const id = String(practice.id || "").trim().toUpperCase();
  if (/^TH-E0[1-4]$/.test(id)) return "excel-univer";
  if (/^TH-W0[1-5]$/.test(id)) return "word-superdoc";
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
  const pillClass = isExcel
    ? ""
    : isWord || /^TH-W/i.test(practice?.id || "")
    ? " thp-shell__app-pill--word"
    : /^TH-P/i.test(practice?.id || "")
    ? " thp-shell__app-pill--ppt"
    : "";
  const appLabel = isExcel
    ? "Microsoft Excel (Univer)"
    : isWord
    ? "Microsoft Word (SuperDoc)"
    : practice?.shortSoftware || "Sandbox Thực hành";

  container.innerHTML = `
    <div class="thp-shell${opts.compact ? " is-compact" : ""}" data-thp-shell>
      <div class="thp-shell__bar" role="toolbar" aria-label="Điều khiển không gian thực hành">
        <div class="thp-shell__brand">
          <span class="thp-shell__app-pill${pillClass}">${esc(appLabel)}</span>
          <p class="thp-shell__title" title="${esc(practice?.title || "")}">${esc(practice?.id ? `${practice.id} • ${practice.title}` : practice?.title || "")}</p>
        </div>
        <div class="thp-shell__controls">
          <div class="thp-mode-switch" role="group" aria-label="Chọn chế độ thực hành" data-guide-id="mode-switch">
            <button type="button" class="thp-mode-btn is-active" data-shell-mode="learn" aria-pressed="true">Chế độ Học</button>
            <button type="button" class="thp-mode-btn" data-shell-mode="self" aria-pressed="false">Tự làm</button>
          </div>
          <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-shell-guide title="Bật chỉ dẫn spotlight cho bước hiện tại">Chỉ dẫn bước</button>
          ${
            isExcel
              ? `
            <input type="file" accept=".xlsx,.xls,.csv" hidden data-shell-import-input />
            <button type="button" class="thp-shell__btn" data-shell-import data-guide-id="import-file" title="Mở tệp Excel/CSV từ máy">Nhập tệp</button>
            <button type="button" class="thp-shell__btn" data-shell-export data-guide-id="export-file" title="Tải xuống tệp Excel .xlsx thật">Xuất .xlsx</button>
            <button type="button" class="thp-shell__btn" data-shell-reset title="Khôi phục dữ liệu mẫu ban đầu">Đặt lại</button>
          `
              : isWord
              ? `
            <input type="file" accept=".docx" hidden data-shell-import-input />
            <button type="button" class="thp-shell__btn" data-shell-import data-guide-id="import-file" title="Mở tệp Word .docx từ máy">Nhập .docx</button>
            <button type="button" class="thp-shell__btn" data-shell-export data-guide-id="export-file" title="Tải xuống tệp Word .docx thật">Xuất .docx</button>
            <button type="button" class="thp-shell__btn" data-shell-export-pdf data-guide-id="export-pdf" title="In hoặc lưu thành tệp PDF">In / PDF</button>
            <button type="button" class="thp-shell__btn" data-shell-reset title="Khôi phục văn bản mẫu ban đầu">Đặt lại</button>
          `
              : ""
          }
          <button type="button" class="thp-shell__btn" data-shell-fullscreen data-guide-id="fullscreen-btn" aria-pressed="false" title="Mở rộng toàn màn hình (Esc để thoát)">Toàn màn hình</button>
        </div>
      </div>

      <div class="thp-shell__fs-step" data-shell-fs-banner>
        <div class="thp-shell__fs-step-text">
          <span class="thp-shell__fs-badge" data-fs-badge>Bước 1/${steps.length || 1}</span>
          <span data-fs-text>${esc(getStepLabel(steps[activeStepIdx], activeStepIdx))}</span>
        </div>
        <div style="display:flex;gap:6px;flex-shrink:0;">
          <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-fs-guide>Chỉ dẫn</button>
          <button type="button" class="thp-shell__btn" data-fs-exit>Thoát toàn màn hình (Esc)</button>
        </div>
      </div>

      <div class="thp-shell__helper" data-shell-helper hidden></div>

      <div class="thp-sandbox-host" data-shell-host>
        <div class="thp-shell__loading" data-shell-loading>
          <div class="thp-shell__spinner" aria-hidden="true"></div>
          <p style="margin:0;font-weight:600;font-size:14px;">Đang khởi động môi trường ${esc(appLabel)}...</p>
          <p style="margin:0;font-size:12.5px;color:var(--c-text-muted,#64748b);">Nạp cục bộ theo yêu cầu (lazy-load) và chuẩn bị dữ liệu mẫu.</p>
        </div>
      </div>

      <div class="thp-shell__status" data-shell-status>
        <span data-status-left>Chế độ Học: Bấm “Chỉ dẫn bước” để spotlight đúng vị trí cần thao tác.</span>
        <span data-status-right>Đã xác nhận: ${stepChecks.filter(Boolean).length}/${steps.length} bước</span>
      </div>
    </div>
  `;

  const shellEl = container.querySelector("[data-thp-shell]");
  const hostEl = container.querySelector("[data-shell-host]");
  const helperEl = container.querySelector("[data-shell-helper]");
  const loadingEl = container.querySelector("[data-shell-loading]");
  const statusLeftEl = container.querySelector("[data-status-left]");
  const statusRightEl = container.querySelector("[data-status-right]");
  const fsBadgeEl = container.querySelector("[data-fs-badge]");
  const fsTextEl = container.querySelector("[data-fs-text]");
  const fsBtn = container.querySelector("[data-shell-fullscreen]");
  const importInput = container.querySelector("[data-shell-import-input]");

  function updateStatusUi() {
    const doneCnt = stepChecks.filter(Boolean).length;
    const nextUnfinished = stepChecks.indexOf(false);
    if (nextUnfinished !== -1) {
      activeStepIdx = nextUnfinished;
    }
    if (statusRightEl) {
      statusRightEl.textContent = `Đã xác nhận: ${doneCnt}/${steps.length} bước`;
    }
    if (fsBadgeEl && fsTextEl) {
      if (nextUnfinished === -1 && steps.length > 0) {
        fsBadgeEl.textContent = `Hoàn thành ${steps.length}/${steps.length}`;
        fsTextEl.textContent = "Tất cả bước đã đạt chuẩn! Thoát toàn màn hình để kiểm tra & nộp bài.";
      } else {
        fsBadgeEl.textContent = `Bước ${activeStepIdx + 1}/${steps.length || 1}`;
        fsTextEl.textContent = getStepLabel(steps[activeStepIdx], activeStepIdx);
      }
    }
  }

  function setStatusMessage(msg) {
    if (statusLeftEl && msg) statusLeftEl.textContent = msg;
  }

  function spotlightStep(stepIndex) {
    if (guide.getMode() !== "learn") {
      setStatusMessage("Bạn đang ở Chế độ Tự làm (tắt gợi ý). Chuyển sang Chế độ Học để bật spotlight.");
      return;
    }
    const idx = typeof stepIndex === "number" ? stepIndex : activeStepIdx;
    if (currentAdapter && typeof currentAdapter.getGuideStepTarget === "function") {
      const target = currentAdapter.getGuideStepTarget(idx, shellEl);
      if (target) {
        guide.highlightStep(target);
        return;
      }
    }
    // Generic fallback target for legacy sandboxes
    const fallbackEl =
      hostEl.querySelector("[data-guide-step='" + (idx + 1) + "']") ||
      hostEl.querySelector(".sb-toolbar, .sb-cli-form, .sb-card") ||
      hostEl;
    guide.highlightStep({
      selector: fallbackEl,
      title: `Bước ${idx + 1}/${steps.length || 1}`,
      description: getStepLabel(steps[idx], idx),
      side: "top",
      align: "center"
    });
  }

  function setFullscreen(next) {
    isFullscreen = !!next;
    shellEl.classList.toggle("is-fullscreen", isFullscreen);
    if (fsBtn) {
      fsBtn.setAttribute("aria-pressed", isFullscreen ? "true" : "false");
      fsBtn.textContent = isFullscreen ? "Thu nhỏ" : "Toàn màn hình";
    }
    document.body.style.overflow = isFullscreen ? "hidden" : "";
    window.dispatchEvent(new Event("resize"));
    if (currentAdapter && typeof currentAdapter.onResize === "function") {
      setTimeout(() => currentAdapter.onResize(), 80);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Escape" && isFullscreen) {
      e.preventDefault();
      setFullscreen(false);
    }
  }
  document.addEventListener("keydown", handleKeyDown);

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
      if (nextMode === "learn") {
        setStatusMessage("Chế độ Học: Đã bật hướng dẫn spotlight từng bước.");
      } else {
        setStatusMessage("Chế độ Tự làm: Đã tắt gợi ý spotlight, hệ thống vẫn tự động chấm điểm thao tác.");
      }
    });
  });

  // Guide buttons
  shellEl.querySelector("[data-shell-guide]")?.addEventListener("click", () => spotlightStep(activeStepIdx));
  shellEl.querySelector("[data-fs-guide]")?.addEventListener("click", () => spotlightStep(activeStepIdx));
  shellEl.querySelector("[data-fs-exit]")?.addEventListener("click", () => setFullscreen(false));
  fsBtn?.addEventListener("click", () => setFullscreen(!isFullscreen));

  // Import / Export / Reset (for SDKs that support real files)
  shellEl.querySelector("[data-shell-import]")?.addEventListener("click", () => {
    if (importInput) importInput.click();
  });
  importInput?.addEventListener("change", async () => {
    const file = importInput.files && importInput.files[0];
    importInput.value = "";
    if (!file || !currentAdapter || typeof currentAdapter.importFile !== "function") return;
    try {
      setStatusMessage(`Đang nạp tệp ${file.name}...`);
      await currentAdapter.importFile(file);
      setStatusMessage(`Đã nạp thành công tệp ${file.name}.`);
      if (window.THPStore?.toast) {
        window.THPStore.toast("Đã nhập tệp vào Sandbox", file.name, "success");
      }
    } catch (err) {
      setStatusMessage(`Lỗi nhập tệp: ${err.message || err}`);
      if (window.THPStore?.toast) {
        window.THPStore.toast("Không đọc được tệp", String(err.message || err), "error");
      }
    }
  });

  shellEl.querySelector("[data-shell-export]")?.addEventListener("click", async () => {
    if (!currentAdapter || typeof currentAdapter.exportFile !== "function") return;
    const fmt = isWord ? "docx" : "xlsx";
    const label = isWord ? "Word (.docx)" : "Excel (.xlsx)";
    try {
      const fileName = await currentAdapter.exportFile(fmt);
      setStatusMessage(`Đã xuất tệp thật: ${fileName}`);
      if (window.THPStore?.toast) {
        window.THPStore.toast(`Đã xuất tệp ${label}`, fileName, "success");
      }
    } catch (err) {
      setStatusMessage(`Lỗi xuất tệp: ${err.message || err}`);
    }
  });

  shellEl.querySelector("[data-shell-export-pdf]")?.addEventListener("click", async () => {
    if (!currentAdapter || typeof currentAdapter.exportFile !== "function") return;
    try {
      const fileName = await currentAdapter.exportFile("pdf");
      setStatusMessage(`Đã mở hộp thoại In / Lưu PDF: ${fileName}`);
    } catch (err) {
      setStatusMessage(`Lỗi xuất PDF: ${err.message || err}`);
    }
  });

  shellEl.querySelector("[data-shell-reset]")?.addEventListener("click", async () => {
    if (!currentAdapter || typeof currentAdapter.resetSample !== "function") return;
    setStatusMessage("Đang khôi phục dữ liệu mẫu gốc...");
    await currentAdapter.resetSample();
    setStatusMessage("Đã khôi phục dữ liệu mẫu ban đầu.");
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
    if (!wasDone) {
      setStatusMessage(`✓ Đã xác nhận Bước ${idx + 1}: ${note || getStepLabel(steps[idx], idx)}`);
      // Auto-advance spotlight in Learning mode if a spotlight was active
      if (guide.getMode() === "learn") {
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
        // Legacy fallback wrapped inside THPPracticeShell (gives Driver.js 2-mode + Fullscreen immediately!)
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
      document.removeEventListener("keydown", handleKeyDown);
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
  if (PURE_THEORY_LESSONS.has(lid) || (!lesson?.practiceId && !LESSON_EXCEL_MICRO[lid] && !LESSON_WORD_MICRO[lid])) {
    container.innerHTML = "";
    return { pureTheory: true, destroy() {} };
  }

  let activeShell = null;
  const excelMeta = LESSON_EXCEL_MICRO[lid];
  const wordMeta = LESSON_WORD_MICRO[lid];

  if (excelMeta || wordMeta) {
    const meta = excelMeta || wordMeta;
    const isWordMicro = Boolean(wordMeta);
    const microPractice = {
      id: meta.practiceId,
      title: meta.title,
      shortSoftware: isWordMicro ? "Word" : "Excel",
      steps: isWordMicro
        ? [
            { order: 1, text: "Thao tác trực tiếp trên văn bản Word (.docx) hoặc bấm công cụ hỗ trợ trên thanh trên." },
            { order: 2, text: "Kiểm tra kết quả hoặc xuất tệp .docx thật về máy." }
          ]
        : [
            { order: 1, text: "Thử nhập công thức trực tiếp trên lưới ô (nhấn Enter để tính)." },
            { order: 2, text: "Kiểm chứng kết quả hoặc xuất tệp .xlsx mẫu." }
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
