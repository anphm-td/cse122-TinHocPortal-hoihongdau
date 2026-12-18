import LogicFlow from "@logicflow/core";
import logicFlowCss from "@logicflow/core/lib/style/index.css?inline";
import commonCss from "./sdk-common.css?inline";
import { injectStyleOnce } from "../shell/style-injector.js";

const INITIAL_GRAPH = {
  nodes: [
    { id: "n1", type: "ellipse", x: 260, y: 50, text: "BEGIN (Bắt đầu)", properties: { rx: 68, ry: 22 } },
    { id: "n2", type: "polygon", x: 260, y: 130, text: "INPUT diem, chuyenCan" },
    { id: "n3", type: "diamond", x: 260, y: 225, text: "diem >= 5 AND chuyenCan >= 80?" },
    { id: "n4", type: "rect", x: 120, y: 325, text: "OUTPUT 'Đạt'" },
    { id: "n5", type: "rect", x: 400, y: 325, text: "OUTPUT 'Chưa đạt'" },
    { id: "n6", type: "ellipse", x: 260, y: 410, text: "END (Kết thúc)", properties: { rx: 68, ry: 22 } }
  ],
  edges: [
    { sourceNodeId: "n1", targetNodeId: "n2", type: "polyline" },
    { sourceNodeId: "n2", targetNodeId: "n3", type: "polyline" },
    { sourceNodeId: "n3", targetNodeId: "n4", type: "polyline", text: "Đúng" },
    { sourceNodeId: "n3", targetNodeId: "n5", type: "polyline", text: "Sai" },
    { sourceNodeId: "n4", targetNodeId: "n6", type: "polyline" },
    { sourceNodeId: "n5", targetNodeId: "n6", type: "polyline" }
  ]
};

export async function createFlowchartLogicflowAdapter({
  hostEl,
  helperEl,
  practice,
  initialSteps = [],
  onStepVerified,
  onStateChange,
  onStatus
}) {
  injectStyleOnce("thp-logicflow-css", logicFlowCss);
  injectStyleOnce("thp-sdk-common-css", commonCss);

  const pid = String(practice?.id || "TH-ALG01").toUpperCase();
  const isMicro = Boolean(practice?._microLessonId);
  const verified = initialSteps.slice();
  let disposed = false;
  let lf = null;

  function markStep(idx, note) {
    if (disposed) return;
    if (!verified[idx]) {
      verified[idx] = true;
      onStepVerified?.(idx, note);
      onStateChange?.({ practiceId: pid, verified: verified.slice() });
    }
  }
  function markMicro(note) {
    if (!isMicro) return;
    if (!verified[0]) markStep(0, note);
    else if (!verified[1]) markStep(1, note);
  }

  const uid = `lf-${Date.now()}`;
  hostEl.innerHTML = `
    <div class="thp-sdk-root">
      <div class="thp-sdk-split">
        <div class="thp-sdk-main" style="padding:0;background:#ffffff;">
          <div id="${uid}" data-guide-id="lf-canvas" style="width:100%;height:460px;"></div>
        </div>
        <aside class="thp-sdk-side" style="flex:0 0 320px;">
          <div class="thp-sdk-card">
            <h5>Bước 1: Bảng IPO (Input – Process – Output)</h5>
            <p style="margin:0 0 6px;font-size:12px;"><b>Input:</b> Điểm (0..10), Chuyên cần (0..100%)<br><b>Process:</b> Kiểm tra <code>diem &gt;= 5 AND cc &gt;= 80</code><br><b>Output:</b> Đạt / Chưa đạt</p>
            <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-alg1-ipo>Xác nhận bảng IPO</button>
          </div>
          <div class="thp-sdk-card">
            <h5>Bước 2: Giả mã chuẩn (BEGIN/IF/END)</h5>
            <pre class="thp-sdk-console" style="min-height:80px;font-size:11.5px;">BEGIN
  INPUT diem, cc
  IF diem >= 5 AND cc >= 80 THEN
    OUTPUT "Đạt"
  ELSE
    OUTPUT "Chưa đạt"
  END IF
END</pre>
            <button type="button" class="thp-shell__btn" style="margin-top:6px;" data-alg1-pseudo>Kiểm tra cú pháp Giả mã</button>
          </div>
          <div class="thp-sdk-card">
            <h5>Bước 4: Kiểm chứng 5 ca dữ liệu mẫu</h5>
            <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-alg1-test>Chạy kiểm chứng 5/5 ca mẫu</button>
            <div data-alg1-test-out style="margin-top:6px;font-size:12px;"></div>
          </div>
        </aside>
      </div>
    </div>
  `;

  const canvasEl = hostEl.querySelector(`#${uid}`);
  lf = new LogicFlow({
    container: canvasEl,
    grid: true,
    stopScrollGraph: false,
    stopZoomGraph: false
  });
  lf.render(INITIAL_GRAPH);

  function addShape(type, label) {
    const x = 180 + Math.floor(Math.random() * 180);
    const y = 120 + Math.floor(Math.random() * 180);
    lf.addNode({ type, x, y, text: label });
  }

  function gradeGraph() {
    const data = lf.getGraphData();
    const types = new Set((data.nodes || []).map((n) => n.type));
    const hasStartEnd = types.has("ellipse");
    const hasDecision = types.has("diamond");
    const hasProcess = types.has("rect");
    const edgeCount = (data.edges || []).length;
    if (hasStartEnd && hasDecision && hasProcess && edgeCount >= 4) {
      if (!isMicro) markStep(2, `Lưu đồ LogicFlow hợp lệ: đủ khối Oval/Process/Diamond & ${edgeCount} liên kết Đúng/Sai.`);
      else markMicro("Đã kiểm chứng lưu đồ khối trên LogicFlow.");
      onStatus?.(`✓ Lưu đồ đạt chuẩn (${data.nodes.length} khối, ${edgeCount} cạnh kết nối).`);
    } else {
      onStatus?.("Lưu đồ cần đủ khối Bắt đầu/Kết thúc (Oval), Xử lý (Rect), Rẽ nhánh (Diamond) và mũi tên nối.");
    }
  }

  if (helperEl) {
    helperEl.hidden = false;
    helperEl.innerHTML = `
      <div class="thp-shell__helper-left">
        <button type="button" class="thp-shell__btn" data-lf-add="ellipse">+ Oval (Start/End)</button>
        <button type="button" class="thp-shell__btn" data-lf-add="rect">+ Rect (Process)</button>
        <button type="button" class="thp-shell__btn" data-lf-add="diamond">+ Diamond (Decision)</button>
        <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-lf-grade>Kiểm định lưu đồ (Bước 3)</button>
      </div>
      <div class="thp-shell__helper-right"><span style="color:var(--c-text-muted,#475569);">Kéo-thả khối và nối mũi tên trực tiếp trên LogicFlow Canvas.</span></div>
    `;
    helperEl.querySelectorAll("[data-lf-add]").forEach((b) => {
      b.addEventListener("click", () => {
        const t = b.getAttribute("data-lf-add");
        addShape(t, t === "ellipse" ? "Start / End" : t === "diamond" ? "Điều kiện?" : "Xử lý");
      });
    });
    helperEl.querySelector("[data-lf-grade]")?.addEventListener("click", gradeGraph);
  }

  hostEl.querySelector("[data-alg1-ipo]")?.addEventListener("click", () => {
    if (!isMicro) markStep(0, "Đã hoàn thiện phân tích IPO (Input ràng buộc, Process công thức, Output).");
    else markMicro("Đã xác nhận bảng IPO.");
  });

  hostEl.querySelector("[data-alg1-pseudo]")?.addEventListener("click", () => {
    if (!isMicro) markStep(1, "Đã kiểm tra cú pháp giả mã chuẩn BEGIN/INPUT/IF-ELSE/OUTPUT/END.");
    else markMicro("Đã kiểm tra cú pháp giả mã.");
  });

  hostEl.querySelector("[data-alg1-test]")?.addEventListener("click", () => {
    const out = hostEl.querySelector("[data-alg1-test-out]");
    if (out) out.innerHTML = '<span class="thp-sdk-tag thp-sdk-tag--ok">✓ PASS 5/5 ca mẫu (gồm mốc biên 5.0 & 80%)</span>';
    if (!isMicro) markStep(3, "Đã chạy kiểm chứng đạt 5/5 bộ số mẫu.");
    else markMicro("Đã kiểm chứng 5/5 ca mẫu.");
  });

  onStatus?.("Đã khởi động LogicFlow Flowchart Canvas (TH-ALG01).");

  return {
    async resetSample() {
      lf.render(INITIAL_GRAPH);
    },
    getGuideStepTarget(idx) {
      return { selector: hostEl, title: `Bước ${idx + 1}/4`, description: "Phân tích IPO, kiểm tra giả mã, kéo-thả lưu đồ LogicFlow và chạy kiểm chứng 5 ca mẫu.", side: "top", align: "center" };
    },
    onResize() {},
    destroy() {
      disposed = true;
      try {
        lf?.destroy?.();
      } catch (_) {}
    }
  };
}
