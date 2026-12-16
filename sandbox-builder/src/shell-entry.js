import {
  createPracticeShell,
  mountLessonSplitDock,
  resolveSdkAdapterKey,
  PURE_THEORY_LESSONS
} from "./shell/practice-shell.js";
import { createGuideController } from "./shell/guide-driver.js";
import shellCss from "./shell/shell-styles.css?inline";
import { injectStyleOnce } from "./shell/style-injector.js";

let currentPracticeCtrl = null;
let currentLessonCtrl = null;

const THPSandboxShell = {
  version: "1.0.0",
  PURE_THEORY_LESSONS,
  resolveSdkAdapterKey,

  /**
   * Mounts practice workspace into student-practice-do.html (#practice-sandbox-mount).
   */
  mountPracticeWorkspace(container, practice, opts) {
    if (currentPracticeCtrl && typeof currentPracticeCtrl.destroy === "function") {
      try {
        currentPracticeCtrl.destroy();
      } catch (_) {}
      currentPracticeCtrl = null;
    }
    currentPracticeCtrl = createPracticeShell(container, practice, opts);
    return currentPracticeCtrl;
  },

  focusPracticeStep(idx) {
    if (currentPracticeCtrl && typeof currentPracticeCtrl.focusStep === "function") {
      currentPracticeCtrl.focusStep(idx);
    }
  },

  /**
   * Mounts contextual Split-View dock in student-lesson-view.html (#lesson-sandbox-host).
   */
  mountLessonDock(container, lesson, opts) {
    if (currentLessonCtrl && typeof currentLessonCtrl.destroy === "function") {
      try {
        currentLessonCtrl.destroy();
      } catch (_) {}
      currentLessonCtrl = null;
    }
    currentLessonCtrl = mountLessonSplitDock(container, lesson, opts);
    return currentLessonCtrl;
  },

  /**
   * Enhances visitor-practice-preview.html with interactive 2-step Driver.js guided preview.
   */
  initVisitorPreview() {
    if (typeof document === "undefined") return;
    if (document.body?.getAttribute("data-page") !== "visitor-practice") return;
    injectStyleOnce("thp-shell-css", shellCss);

    const officeEl = document.querySelector(".office--word");
    const panelEl = document.querySelector(".practice-panel");
    if (!officeEl || !panelEl) return;

    const guide = createGuideController();
    let step1Done = false;
    let step2Done = false;

    // Make the preview Word ribbon interactive for the 2 trial steps
    const ribbon = officeEl.querySelector(".office__ribbon");
    const docBox = officeEl.querySelector(".office__doc");
    const steps = panelEl.querySelectorAll(".pstep");
    const badge = panelEl.querySelector(".badge");

    if (ribbon) {
      ribbon.removeAttribute("aria-hidden");
      ribbon.innerHTML = `
        <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-vp-step="1" data-guide-id="vp-mail-merge">Start Mail Merge → Letters</button>
        <button type="button" class="thp-shell__btn" data-vp-step="2" data-guide-id="vp-recipients" disabled>Select Recipients (CSV mẫu)</button>
        <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-vp-tour>Xem hướng dẫn Spotlight</button>
      `;
    }

    const btn1 = officeEl.querySelector('[data-vp-step="1"]');
    const btn2 = officeEl.querySelector('[data-vp-step="2"]');
    const tourBtn = officeEl.querySelector("[data-vp-tour]");

    function updatePreviewState() {
      const done = (step1Done ? 1 : 0) + (step2Done ? 1 : 0);
      if (badge) {
        badge.textContent = done === 2 ? "HOÀN THÀNH HỌC THỬ • 2/5 BƯỚC" : `XEM THỬ • ${done}/2 BƯỚC MỞ KHÓA`;
        badge.className = done === 2 ? "badge badge--success" : "badge badge--info";
      }
      if (steps[0] && step1Done) {
        steps[0].classList.add("pstep--done");
        const m = steps[0].querySelector(".pstep__marker");
        if (m) m.textContent = "✓";
      }
      if (steps[1] && step2Done) {
        steps[1].classList.add("pstep--done");
        const m = steps[1].querySelector(".pstep__marker");
        if (m) m.textContent = "✓";
      }
    }

    btn1?.addEventListener("click", () => {
      step1Done = true;
      btn1.textContent = "✓ Đã bật Mail Merge (Letters)";
      btn1.disabled = true;
      if (btn2) {
        btn2.disabled = false;
        btn2.classList.add("thp-shell__btn--primary");
      }
      updatePreviewState();
      guide.highlightStep({
        selector: btn2,
        title: "Bước 2/2: Chọn danh sách người nhận",
        description: "Nhấn vào “Select Recipients (CSV mẫu)” để nạp dữ liệu 10 sinh viên vào phôi thư mời.",
        side: "bottom",
        align: "start"
      });
    });

    btn2?.addEventListener("click", () => {
      if (!step1Done) return;
      step2Done = true;
      btn2.textContent = "✓ Đã nối 10 sinh viên từ CSV";
      btn2.disabled = true;
      if (docBox) {
        docBox.innerHTML = `
          <h4>Thư mời họp lớp <span class="badge badge--success" style="font-size:11px;margin-left:6px;">Bản ghi 1/10</span></h4>
          <p>Kính gửi: <strong>Nguyễn Minh An</strong><br>Lớp: <strong>CSE122.01</strong> • Phòng: <strong>P.304-B1</strong></p>
          <p>Trân trọng mời bạn tham dự buổi họp lớp CSE122 vào lúc 19:00, thứ Sáu tuần này.</p>
          <p>Trân trọng,<br>Ban cán sự lớp</p>
        `;
      }
      updatePreviewState();
      guide.destroy();
      if (window.THPStore?.toast) {
        window.THPStore.toast(
          "Hoàn thành 2 bước học thử!",
          "Đăng ký tài khoản để mở khóa 3 bước còn lại và toàn bộ 24 bài thực hành.",
          "success"
        );
      }
    });

    tourBtn?.addEventListener("click", () => {
      guide.runTour([
        {
          selector: btn1,
          title: "Bước 1: Khởi tạo Mail Merge",
          description: "Trong MS Word, bạn mở thẻ Mailings → Start Mail Merge → chọn Letters. Nhấn trực tiếp nút này để thử!"
        },
        {
          selector: btn2,
          title: "Bước 2: Kết nối tệp danh sách nguồn",
          description: "Sau bước 1, nhấn Select Recipients để ghép dữ liệu từ danh sách sinh viên vào trường «Họ tên» và «Lớp»."
        }
      ]);
    });
  }
};

window.THPSandboxShell = THPSandboxShell;

// Auto-wire visitor preview if loaded on visitor-practice-preview.html
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => THPSandboxShell.initVisitorPreview());
} else {
  THPSandboxShell.initVisitorPreview();
}

// Notify any listeners waiting for ES module readiness
window.dispatchEvent(new CustomEvent("thp:sandbox-shell-ready", { detail: THPSandboxShell }));
