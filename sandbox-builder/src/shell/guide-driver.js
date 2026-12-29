import { driver } from "driver.js";
import driverCss from "driver.js/dist/driver.css?inline";
import { injectStyleOnce } from "./style-injector.js";

/**
 * Driver.js v1 interactive guide controller.
 * Supports 2 modes:
 *  - "learn": spotlights the exact button/region for the current step and auto-advances when verified.
 *  - "self":  disables spotlight overlays while keeping automatic step evaluation active.
 */
export function createGuideController() {
  injectStyleOnce("thp-driver-css", driverCss);

  let activeDriver = null;
  let mode = "learn"; // "learn" | "self"

  function destroy() {
    if (activeDriver) {
      try {
        activeDriver.destroy();
      } catch (_) {}
      activeDriver = null;
    }
  }

  function setMode(nextMode) {
    mode = nextMode === "self" ? "self" : "learn";
    if (mode === "self") {
      destroy();
    }
  }

  function getMode() {
    return mode;
  }

  /**
   * Spotlights a single target for the current step in Learning Mode.
   * @param {{ selector?: string|Element, title: string, description: string, side?: string, align?: string }} stepTarget
   */
  function highlightStep(stepTarget) {
    destroy();
    if (mode !== "learn" || !stepTarget) return;

    let el = null;
    if (stepTarget.selector instanceof Element) {
      el = stepTarget.selector;
    } else if (typeof stepTarget.selector === "string" && stepTarget.selector) {
      el = document.querySelector(stepTarget.selector);
    }

    const d = driver({
      animate: true,
      allowClose: true,
      overlayOpacity: 0.42,
      stagePadding: 6,
      stageRadius: 8,
      popoverClass: "thp-driver-popover",
      doneBtnText: "Đã hiểu",
      nextBtnText: "Tiếp →",
      prevBtnText: "← Trước",
      showButtons: ["close"],
      onDestroyed: () => {
        if (activeDriver === d) activeDriver = null;
      }
    });

    activeDriver = d;
    if (el) {
      d.highlight({
        element: el,
        popover: {
          title: stepTarget.title || "Hướng dẫn thao tác",
          description: stepTarget.description || "",
          side: stepTarget.side || "bottom",
          align: stepTarget.align || "start"
        }
      });
    } else {
      d.highlight({
        popover: {
          title: stepTarget.title || "Hướng dẫn thao tác",
          description: stepTarget.description || ""
        }
      });
    }
  }

  /**
   * Runs a full multi-step guided walkthrough tour (e.g., for Visitor Preview or "Xem tour hướng dẫn").
   */
  function runTour(steps) {
    destroy();
    if (!Array.isArray(steps) || !steps.length) return;
    const validSteps = steps
      .map((s) => {
        const el =
          s.selector instanceof Element
            ? s.selector
            : typeof s.selector === "string"
            ? document.querySelector(s.selector)
            : null;
        if (s.selector && !el) return null;
        return {
          element: el || undefined,
          popover: {
            title: s.title,
            description: s.description,
            side: s.side || "bottom",
            align: s.align || "start"
          }
        };
      })
      .filter(Boolean);

    if (!validSteps.length) return;

    const d = driver({
      animate: true,
      smoothScroll: true,
      showProgress: true,
      allowClose: true,
      overlayOpacity: 0.48,
      stagePadding: 6,
      stageRadius: 8,
      popoverClass: "thp-driver-popover",
      progressText: "Nút {{current}} / {{total}}",
      nextBtnText: "Nút tiếp →",
      prevBtnText: "← Nút trước",
      doneBtnText: "Bắt đầu thao tác",
      steps: validSteps,
      onDestroyed: () => {
        if (activeDriver === d) activeDriver = null;
      }
    });

    activeDriver = d;
    d.drive();
  }

  return {
    setMode,
    getMode,
    highlightStep,
    runTour,
    destroy
  };
}
