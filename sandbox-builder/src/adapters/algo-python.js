import { EditorView, lineNumbers } from "@codemirror/view";
import { EditorState } from "@codemirror/state";
import { python } from "@codemirror/lang-python";
import "skulpt/dist/skulpt.min.js";
import "skulpt/dist/skulpt-stdlib.js";
import commonCss from "./sdk-common.css?inline";
import { injectStyleOnce } from "../shell/style-injector.js";

function runPythonSkulpt(code) {
  return new Promise((resolve, reject) => {
    const Sk = window.Sk;
    if (!Sk) {
      reject(new Error("Skulpt runtime chưa sẵn sàng."));
      return;
    }
    let out = "";
    Sk.configure({
      output: (txt) => {
        out += txt;
      },
      read: (x) => {
        if (Sk.builtinFiles === undefined || Sk.builtinFiles["files"][x] === undefined) {
          throw new Error("File not found: '" + x + "'");
        }
        return Sk.builtinFiles["files"][x];
      }
    });
    Sk.misceval
      .asyncToPromise(() => Sk.importMainWithBody("<stdin>", false, code, true))
      .then(() => resolve(out.trim()))
      .catch((err) => reject(err));
  });
}

const STARTER_ALG02 = `# TH-ALG02 — Thống kê 10 máy chủ (lọc giá trị lỗi < 0, chống chia cho 0)
metrics = [45.0, 62.5, -99.0, 78.0, 91.2, 84.5, -1.0, 91.2, 71.0, 88.0]

valid = 0
max_val = -1.0
max_idx = -1
cam = 0
do = 0

for i in range(len(metrics)):
    x = metrics[i]
    if x >= 0:
        valid += 1
        if x > max_val:
            max_val = x
            max_idx = i
        if x >= 85:
            do += 1
        elif x >= 75:
            cam += 1

print("Hop le:", valid, "/", len(metrics))
print("Cuc dai:", max_val, "tai chi so", max_idx)
print("May Cam:", cam, "| May Do:", do)
`;

const STARTER_ALG03 = `# TH-ALG03 — Sửa lỗi Binary Search (while left < right -> while left <= right)
def tim_ma_sach(arr, x):
    left = 0
    right = len(arr) - 1
    while left < right:  # <-- Sửa '<' thành '<=' để pass 6/6 Test Cases!
        mid = (left + right) // 2
        if arr[mid] == x:
            return mid
        elif arr[mid] < x:
            left = mid + 1
        else:
            right = mid - 1
    return -1

A = [10100, 10200, 10500, 10800, 11200, 11900]
tests = [
    ("TC01 Normal", A, 10200, 1),
    ("TC02 Boundary Left", A, 10100, 0),
    ("TC03 Boundary Right", A, 11900, 5),
    ("TC04 Edge Single", [5000], 5000, 0),
    ("TC05 Not Found", A, 8500, -1),
    ("TC06 Empty", [], 10200, -1),
]
passed = 0
for name, arr, target, expected in tests:
    got = tim_ma_sach(arr, target)
    ok = (got == expected)
    if ok:
        passed += 1
    print(name, "->", "PASS" if ok else "FAIL (got " + str(got) + ", exp " + str(expected) + ")")
print("TONG KET:", passed, "/ 6 PASS")
`;

export async function createAlgoPythonAdapter({
  hostEl,
  helperEl,
  practice,
  initialSteps = [],
  onStepVerified,
  onStateChange,
  onStatus
}) {
  injectStyleOnce("thp-sdk-common-css", commonCss);
  const pid = String(practice?.id || "TH-ALG02").toUpperCase();
  const isAlg03 = pid === "TH-ALG03";
  const isMicro = Boolean(practice?._microLessonId);
  const verified = initialSteps.slice();
  let disposed = false;
  let cmView = null;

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

  const starterCode = isAlg03 ? STARTER_ALG03 : STARTER_ALG02;

  hostEl.innerHTML = `
    <div class="thp-sdk-root">
      <div class="thp-sdk-split">
        <div class="thp-sdk-main">
          <div class="thp-sdk-card" style="padding:0;overflow:hidden;">
            <div style="padding:8px 12px;background:#f1f5f9;border-bottom:1px solid #cbd5e1;display:flex;justify-content:space-between;align-items:center;">
              <strong>CodeMirror 6 • Python 3 (Skulpt Client-Side Runner)</strong>
              <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-py-run>▶ Chạy Python (Skulpt)</button>
            </div>
            <div data-py-editor style="min-height:260px;max-height:340px;overflow:auto;"></div>
          </div>
          <div class="thp-sdk-console" data-py-out>Bấm "▶ Chạy Python (Skulpt)" để thực thi trực tiếp trên trình duyệt (0 backend).</div>
        </div>

        <aside class="thp-sdk-side" style="flex:0 0 320px;">
          ${
            isAlg03
              ? `
            <div class="thp-sdk-card">
              <h5>Bước 1 & 2: Selection Sort & Binary Search Trace</h5>
              <p style="margin:0 0 6px;font-size:12px;">Selection Sort (i=0..5) chọn min mỗi lượt và hoán đổi; Binary Search tìm <code>10200</code> trong 2 bước, dừng <code>8500</code> khi <code>left &gt; right</code>.</p>
              <button type="button" class="thp-shell__btn" data-alg3-trace>Xác nhận bảng vết Sort & Search</button>
            </div>
            <div class="thp-sdk-card">
              <h5>Bước 3 & 4: Sửa lỗi Off-by-One</h5>
              <p style="margin:0 0 6px;font-size:12px;">Chạy bản lỗi để thấy TC02/TC03/TC04 FAIL, sau đó sửa <code>while left &lt; right:</code> thành <code>while left &lt;= right:</code> và chạy lại để đạt <b>6/6 PASS</b>.</p>
              <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-alg3-autofix>Áp bản sửa while left &lt;= right</button>
            </div>
          `
              : `
            <div class="thp-sdk-card">
              <h5>Bước 1: Trace Table (METRIC-FILTER v1.0)</h5>
              <p style="margin:0 0 6px;font-size:12px;">7 vòng lặp + dòng kiểm tra dừng <code>i = 7</code>, bỏ qua giá trị lỗi âm <code>-99</code>.</p>
              <button type="button" class="thp-shell__btn" data-alg2-trace>Xác nhận Trace Table</button>
            </div>
            <div class="thp-sdk-card">
              <h5>Bước 2: Phân tích lỗi lặp vô hạn</h5>
              <p style="margin:0 0 6px;font-size:12px;">Nếu đặt <code>i = i + 1</code> bên trong <code>IF x &gt;= 0</code>, điều gì xảy ra tại <code>i = 2 (x = -99)</code>?</p>
              <select class="thp-sdk-select" data-alg2-inf>
                <option value="">-- Chọn giải thích đúng --</option>
                <option value="loop">i mãi bằng 2 nên vòng lặp chạy vô hạn (Infinite Loop)</option>
                <option value="skip">Chương trình tự nhảy sang i = 3</option>
              </select>
              <button type="button" class="thp-shell__btn thp-shell__btn--accent" style="margin-top:6px;" data-alg2-inf-ok>Xác nhận phân tích lỗi</button>
            </div>
          `
          }
        </aside>
      </div>
    </div>
  `;

  const edHost = hostEl.querySelector("[data-py-editor]");
  const outEl = hostEl.querySelector("[data-py-out]");

  cmView = new EditorView({
    state: EditorState.create({
      doc: starterCode,
      extensions: [lineNumbers(), python()]
    }),
    parent: edHost
  });

  async function executePython() {
    const code = cmView.state.doc.toString();
    if (outEl) outEl.textContent = "Đang thực thi Python bằng Skulpt...";
    try {
      const output = await runPythonSkulpt(code);
      if (outEl) outEl.textContent = output || "(Chương trình chạy xong, không có stdout)";

      if (isAlg03) {
        if (output.includes("FAIL")) {
          if (!isMicro) markStep(2, "Đã chạy 6 Test Cases lên hàm lỗi và phát hiện các ca FAIL (TC03/TC04).");
          else markMicro("Đã chạy bộ 6 Test Cases trên Skulpt.");
        }
        if (output.includes("6 / 6 PASS")) {
          if (!isMicro) {
            markStep(2, "Đã kiểm thử đủ 6 Test Cases (Normal, Boundary, Edge).");
            markStep(3, "Đã sửa while left <= right và kiểm thử hồi quy PASS 6/6 trên Skulpt!");
          } else {
            markMicro("Đã sửa lỗi Binary Search đạt 6/6 PASS.");
          }
          onStatus?.("✓ Xuất sắc! Kiểm thử hồi quy Binary Search đạt 6/6 PASS trên Skulpt Python.");
        }
      } else {
        if (output.includes("8 / 10") && output.includes("91.2") && output.includes("4")) {
          if (!isMicro) {
            markStep(2, "Đã cài đặt thuật toán Phần B dùng dấu > chặt giữ chỉ số cực đại đầu tiên.");
            markStep(3, "Đã chạy Skulpt Python khớp 8/10 hợp lệ, cực đại 91.2 tại chỉ số 4, 2 Cam, 2 Đỏ.");
          } else {
            markMicro("Đã chạy Skulpt Python khớp 100% kết quả chuẩn.");
          }
          onStatus?.("✓ Kết quả Python khớp 100%: 8/10 hợp lệ, cực đại 91.2 tại chỉ số 4.");
        }
      }
    } catch (err) {
      if (outEl) outEl.textContent = `Lỗi Python: ${err?.toString?.() || err}`;
    }
  }

  hostEl.querySelector("[data-py-run]")?.addEventListener("click", executePython);

  hostEl.querySelector("[data-alg2-trace]")?.addEventListener("click", () => {
    if (!isMicro) markStep(0, "Đã lập đầy đủ Trace Table 7 vòng lặp + dòng dừng i = 7.");
    else markMicro("Đã xác nhận Trace Table.");
  });

  hostEl.querySelector("[data-alg2-inf-ok]")?.addEventListener("click", () => {
    if (hostEl.querySelector("[data-alg2-inf]")?.value === "loop") {
      if (!isMicro) markStep(1, "Đã giải thích chính xác lỗi lặp vô hạn tại i = 2 khi x = -99.");
      else markMicro("Đã phân tích lỗi lặp vô hạn.");
      onStatus?.("✓ Chính xác! Vì i không tăng khi x < 0 nên chương trình lặp vô hạn tại i = 2.");
    } else {
      onStatus?.("Chưa đúng — hãy xem biến i có tăng khi x = -99 không.");
    }
  });

  hostEl.querySelector("[data-alg3-trace]")?.addEventListener("click", () => {
    if (!isMicro) {
      markStep(0, "Đã mô phỏng bảng Selection Sort qua các lượt i = 0..5.");
      markStep(1, "Đã lập vết Binary Search cho x1 = 10200 (2 bước) và x2 = 8500 (left > right).");
    } else {
      markMicro("Đã lập vết Selection Sort & Binary Search.");
    }
  });

  hostEl.querySelector("[data-alg3-autofix]")?.addEventListener("click", () => {
    const fixed = cmView.state.doc.toString().replace("while left < right:", "while left <= right:");
    cmView.dispatch({ changes: { from: 0, to: cmView.state.doc.length, insert: fixed } });
    executePython();
  });

  onStatus?.(`Đã khởi động CodeMirror 6 + Skulpt Python Runner (${pid}).`);

  return {
    async resetSample() {
      cmView.dispatch({ changes: { from: 0, to: cmView.state.doc.length, insert: starterCode } });
    },
    getGuideStepTarget(idx) {
      return { selector: hostEl, title: `Bước ${idx + 1}/4`, description: "Chạy mã Python trực tiếp bằng Skulpt và hoàn tất các bước kiểm chứng thuật toán.", side: "top", align: "center" };
    },
    onResize() {},
    destroy() {
      disposed = true;
      try {
        cmView?.destroy();
      } catch (_) {}
    }
  };
}
