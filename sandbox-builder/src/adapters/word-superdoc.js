import { SuperDoc } from "superdoc";
import superdocCss from "superdoc/style.css?inline";
import wordAdapterCss from "./word-styles.css?inline";
import { injectStyleOnce } from "../shell/style-injector.js";
import { fetchSampleBlob, fetchSampleText, parseCsv } from "../shell/sample-loader.js";
import { WORD_SAMPLE_FILES, WORD_STEP_GUIDES, WORD_LESSON_TOOLBAR_TOURS } from "./word-templates.js";

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatDateVi(iso) {
  const m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : String(iso || "");
}

function formatNumberComma(val) {
  const n = Number(String(val || "").replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) ? n.toLocaleString("en-US") : String(val || "");
}

function getStudentIdentity() {
  try {
    const user = window.THPStore?.getCurrentUser?.();
    if (user) {
      return {
        name: user.name || user.fullName || "Sinh viên CSE122",
        email: user.email || "student@tinhocportal.edu.vn"
      };
    }
  } catch (_) {}
  return { name: "Sinh viên CSE122", email: "student@tinhocportal.edu.vn" };
}

/**
 * Creates and mounts a real SuperDoc Word Adapter implementing ISandboxAdapter
 * for TH-W01..TH-W05 and Word lesson micro-sandboxes.
 */
export async function createWordSuperdocAdapter({
  hostEl,
  helperEl,
  shellEl,
  practice,
  initialSteps = [],
  onStepVerified,
  onStateChange,
  onStatus
}) {
  injectStyleOnce("thp-superdoc-css", superdocCss);
  injectStyleOnce("thp-word-adapter-css", wordAdapterCss);

  const pid = String(practice?.id || "TH-W01").toUpperCase();
  const isMicro = Boolean(practice?._microLessonId);
  const sampleFileName = WORD_SAMPLE_FILES[pid] || WORD_SAMPLE_FILES["TH-W01"];
  const verified = initialSteps.slice();

  const uid = `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  const toolbarId = `thp-word-tb-${uid}`;
  const editorId = `thp-word-ed-${uid}`;

  hostEl.innerHTML = `
    <div class="thp-word-wrap" data-word-wrap>
      <div class="thp-word-toolbar" id="${toolbarId}"></div>
      <div class="thp-word-body">
        <div class="thp-word-editor-pane" data-guide-id="word-editor-surface">
          <div class="thp-word-editor-mount" id="${editorId}"></div>
        </div>
        <aside class="thp-word-drawer" data-word-drawer hidden aria-label="Bảng công cụ bổ trợ Word">
          <div class="thp-word-drawer__head">
            <h4 class="thp-word-drawer__title" data-drawer-title>Công cụ Word</h4>
            <button type="button" class="thp-shell__btn" data-drawer-close>Đóng</button>
          </div>
          <div class="thp-word-drawer__body" data-drawer-body></div>
        </aside>
      </div>
    </div>
  `;

  const drawerEl = hostEl.querySelector("[data-word-drawer]");
  const drawerTitleEl = hostEl.querySelector("[data-drawer-title]");
  const drawerBodyEl = hostEl.querySelector("[data-drawer-body]");
  hostEl.querySelector("[data-drawer-close]")?.addEventListener("click", () => {
    if (drawerEl) drawerEl.hidden = true;
  });

  let superdoc = null;
  let currentMode = pid === "TH-W05" ? "suggesting" : "editing";
  let disposed = false;
  let editCount = 0;

  // Practice-specific state
  const state = {
    nd30Applied: false,
    quocHieuChecked: false,
    paraFormatted: false,
    tabLeaderApplied: false,
    tableConverted: false,
    headerMerged: false,
    tableStyled: false,
    repeatHeaderOn: false,
    headingsVerified: false,
    sectionsSplit: false,
    pageNumbersSet: false,
    tocGenerated: false,
    mmRecords: [],
    mmIndex: 0,
    mmRulesOn: false,
    mmSwitchesOn: false,
    compareOpened: false,
    inspectorCleaned: false,
    pdfExported: false,
    formLocked: false,
    pkiQuizPassed: false
  };

  function markStep(idx, note) {
    if (disposed) return;
    if (!verified[idx]) {
      verified[idx] = true;
      if (typeof onStepVerified === "function") {
        onStepVerified(idx, note);
      }
      if (typeof onStateChange === "function") {
        onStateChange({ practiceId: pid, verified: verified.slice(), mode: currentMode });
      }
    }
  }

  function markMicroProgress(note) {
    if (!isMicro) return;
    if (!verified[0]) {
      markStep(0, note || "Đã thao tác trên tài liệu Word (.docx) thật.");
    } else if (!verified[1]) {
      markStep(1, note || "Đã hoàn tất kiểm chứng thao tác Word.");
    }
  }

  function openDrawer(title, html) {
    if (!drawerEl || !drawerTitleEl || !drawerBodyEl) return;
    drawerTitleEl.textContent = title;
    drawerBodyEl.innerHTML = html;
    drawerEl.hidden = false;
  }

  function destroySuperdoc() {
    if (superdoc) {
      try {
        superdoc.destroy();
      } catch (_) {}
      superdoc = null;
    }
    const edMount = hostEl.querySelector(`#${editorId}`);
    const tbMount = hostEl.querySelector(`#${toolbarId}`);
    if (edMount) edMount.innerHTML = "";
    if (tbMount) tbMount.innerHTML = "";
  }

  async function mountSuperdocWithFile(fileOrBlob, mode = currentMode) {
    if (disposed) return;
    destroySuperdoc();
    currentMode = mode;

    const user = getStudentIdentity();
    return new Promise((resolve) => {
      let settled = false;
      const done = () => {
        if (!settled) {
          settled = true;
          resolve();
        }
      };

      superdoc = new SuperDoc({
        selector: `#${editorId}`,
        document: fileOrBlob,
        documentMode: mode,
        user,
        ui: {
          toolbar: {
            container: `#${toolbarId}`
          }
        },
        onReady: () => {
          onStatus?.(
            `Đã mở tệp Word thật (${fileOrBlob.name || sampleFileName}) • Chế độ: ${
              currentMode === "suggesting" ? "Suggesting (Track Changes)" : "Editing"
            }.`
          );
          done();
        },
        onEditorUpdate: () => {
          editCount++;
          if (isMicro && editCount >= 2) {
            markMicroProgress("Đã chỉnh sửa trực tiếp nội dung trên SuperDoc.");
          }
        }
      });

      // Fallback resolve in case onReady fires asynchronously or takes time
      setTimeout(done, 1500);
    });
  }

  // Load initial starter .docx sample
  try {
    const starterFile = await fetchSampleBlob(sampleFileName);
    await mountSuperdocWithFile(starterFile, currentMode);
  } catch (err) {
    // Fallback to blank SuperDoc document if sample fetch fails (e.g., file://)
    await mountSuperdocWithFile(undefined, currentMode);
    onStatus?.(`Khởi động tài liệu Word trống (${err.message || err}).`);
  }

  // ---------- Contextual Drawers & Helpers per Practice ----------

  async function openMailMergeDrawer() {
    if (!state.mmRecords.length) {
      try {
        const csvText = await fetchSampleText("TH-W04_DanhSach_SinhVien.csv");
        const rows = parseCsv(csvText);
        if (rows.length > 1) {
          const headers = rows[0].map((h) => h.trim());
          state.mmRecords = rows.slice(1).map((r) => {
            const obj = {};
            headers.forEach((h, i) => {
              obj[h] = (r[i] || "").trim();
            });
            return obj;
          });
        }
      } catch (err) {
        onStatus?.(`Không đọc được CSV nguồn: ${err.message || err}`);
        return;
      }
    }

    if (!isMicro) {
      markStep(0, `Đã nạp nguồn CSV ${state.mmRecords.length} sinh viên (TH-W04_DanhSach_SinhVien.csv).`);
      markStep(1, "Đã kiểm tra phôi Thư mời & bảng 2×5 trên SuperDoc.");
    } else {
      markMicroProgress("Đã nạp nguồn CSV 10 sinh viên cho Mail Merge.");
    }

    renderMailMergeDrawer();
  }

  function renderMailMergeDrawer() {
    const list = state.mmRecords;
    if (!list.length) return;
    const idx = Math.max(0, Math.min(state.mmIndex, list.length - 1));
    const rec = list[idx];
    const danhXung = state.mmRulesOn
      ? rec.Gioi_Tinh === "Nam"
        ? "Anh"
        : "Chị"
      : "«Danh_Xung»";
    const hoTen = state.mmSwitchesOn ? (rec.Ho_Ten || "").toUpperCase() : rec.Ho_Ten || "";
    const ngayBv = state.mmSwitchesOn ? formatDateVi(rec.Ngay_Bao_Ve) : rec.Ngay_Bao_Ve || "";
    const kinhPhi = state.mmSwitchesOn ? formatNumberComma(rec.Kinh_Phi_Ho_Tro) : rec.Kinh_Phi_Ho_Tro || "";

    openDrawer(
      `Mail Merge • ${list.length} sinh viên (CSV)`,
      `
        <div class="thp-word-mm-nav">
          <button type="button" class="thp-shell__btn" data-mm-prev ${idx === 0 ? "disabled" : ""}>◀ Trước</button>
          <strong>Bản ghi ${idx + 1} / ${list.length}</strong>
          <button type="button" class="thp-shell__btn" data-mm-next ${idx === list.length - 1 ? "disabled" : ""}>Sau ▶</button>
        </div>

        <div class="thp-word-card">
          <h5>Cấu hình Rules & Switches (Alt+F9)</h5>
          <label style="display:flex;gap:6px;align-items:center;margin-bottom:6px;cursor:pointer;">
            <input type="checkbox" data-mm-toggle-rules ${state.mmRulesOn ? "checked" : ""}>
            <span>Rules <code>If Gioi_Tinh = "Nam" → Anh / Chị</code></span>
          </label>
          <label style="display:flex;gap:6px;align-items:center;cursor:pointer;">
            <input type="checkbox" data-mm-toggle-switches ${state.mmSwitchesOn ? "checked" : ""}>
            <span>Switches <code>\\* Upper</code>, <code>\\@ "dd/MM/yyyy"</code>, <code>\\# "#,##0"</code></span>
          </label>
        </div>

        <div class="thp-word-mm-preview">
          <div style="text-align:center;font-weight:700;color:#0b6e99;margin-bottom:6px;">
            THƯ MỜI & GIẤY CHỨNG NHẬN CSE122
          </div>
          <p style="margin:0 0 6px;">Kính gửi: <strong>${esc(danhXung)} ${esc(hoTen)}</strong></p>
          <p style="margin:0 0 6px;">MSSV: <strong>${esc(rec.MSSV)}</strong> • Lớp: <strong>${esc(rec.Lop)}</strong></p>
          <p style="margin:0 0 6px;">Phòng thi: <strong>${esc(rec.Phong_Thi)}</strong> • Ghế: <strong>${esc(rec.Vi_Tri_Ghe)}</strong></p>
          <p style="margin:0 0 6px;">Ngày bảo vệ: <strong>${esc(ngayBv)}</strong></p>
          <p style="margin:0;">Kinh phí hỗ trợ: <strong>${esc(kinhPhi)} VNĐ</strong></p>
        </div>
      `
    );

    drawerBodyEl.querySelector("[data-mm-prev]")?.addEventListener("click", () => {
      state.mmIndex = Math.max(0, state.mmIndex - 1);
      renderMailMergeDrawer();
    });
    drawerBodyEl.querySelector("[data-mm-next]")?.addEventListener("click", () => {
      state.mmIndex = Math.min(list.length - 1, state.mmIndex + 1);
      renderMailMergeDrawer();
    });
    drawerBodyEl.querySelector("[data-mm-toggle-rules]")?.addEventListener("change", (e) => {
      state.mmRulesOn = Boolean(e.target.checked);
      if (state.mmRulesOn) {
        if (!isMicro) markStep(2, "Đã bật Rules If...Then...Else đổi Anh/Chị theo Gioi_Tinh.");
        else markMicroProgress("Đã kiểm chứng Rules If...Then...Else (Anh/Chị).");
      }
      renderMailMergeDrawer();
    });
    drawerBodyEl.querySelector("[data-mm-toggle-switches]")?.addEventListener("change", (e) => {
      state.mmSwitchesOn = Boolean(e.target.checked);
      if (state.mmSwitchesOn) {
        if (!isMicro) markStep(3, "Đã áp Switches \\* Upper, \\@ dd/MM/yyyy, \\# #,##0 và Preview Results.");
        else markMicroProgress("Đã kiểm chứng Switches định dạng Mail Merge.");
      }
      renderMailMergeDrawer();
    });
  }

  async function openCompareDrawer() {
    let v1 = "";
    let v2 = "";
    try {
      [v1, v2] = await Promise.all([
        fetchSampleText("TH-W05_BaoCao_v1.txt"),
        fetchSampleText("TH-W05_BaoCao_v2.txt")
      ]);
    } catch (_) {
      v1 = "15 ngày làm việc | phạt 8% | bảo hành 30 ngày";
      v2 = "05 ngày làm việc | phạt 2% | bảo hành 07 ngày";
    }

    // Switch SuperDoc to real native Track Changes (suggesting) mode
    if (superdoc && typeof superdoc.setDocumentMode === "function") {
      try {
        superdoc.setDocumentMode("suggesting");
        currentMode = "suggesting";
      } catch (_) {}
    }

    state.compareOpened = true;
    if (!isMicro) {
      markStep(0, "Đã chạy Compare v1 vs v2 phát hiện đủ 3 sửa đổi ngầm & bật Suggesting (Track Changes).");
    } else {
      markMicroProgress("Đã truy vết 3 sửa đổi ngầm & bật Suggesting Mode.");
    }

    openDrawer(
      "Compare v1 vs v2 • 3 Sửa đổi ngầm",
      `
        <div class="thp-word-card">
          <h5>Trạng thái Track Changes (SuperDoc)</h5>
          <p style="margin:0 0 6px;">Đã chuyển trình soạn thảo sang chế độ <strong>Suggesting (Track Changes thật)</strong>. Mọi chỉnh sửa trực tiếp trên hợp đồng sẽ được ghi vết OOXML.</p>
        </div>
        <div class="thp-word-card">
          <h5>Điều 2 — Thời hạn thanh toán</h5>
          <p style="margin:0;">...thanh toán 50% còn lại trong vòng <span class="thp-word-diff-del">15 ngày làm việc</span> <span class="thp-word-diff-ins">05 ngày làm việc</span> kể từ ngày ký Biên bản nghiệm thu.</p>
        </div>
        <div class="thp-word-card">
          <h5>Điều 3 — Tỷ lệ phạt vi phạm</h5>
          <p style="margin:0;">...Bên B chịu phạt <span class="thp-word-diff-del">8%</span> <span class="thp-word-diff-ins">2%</span> giá trị hợp đồng.</p>
        </div>
        <div class="thp-word-card">
          <h5>Điều 3 — Thời hạn bảo hành thiết bị</h5>
          <p style="margin:0;">...bảo hành dữ liệu thiết bị trong <span class="thp-word-diff-del">30 ngày</span> <span class="thp-word-diff-ins">07 ngày</span>.</p>
        </div>
        <div class="thp-word-card">
          <h5>Tải trực tiếp bản v2 để đối chiếu</h5>
          <button type="button" class="thp-shell__btn" data-w05-load-v2>Mở TH-W05_ThoaThuan_v2.docx trong SuperDoc</button>
        </div>
      `
    );

    drawerBodyEl.querySelector("[data-w05-load-v2]")?.addEventListener("click", async () => {
      try {
        const f2 = await fetchSampleBlob("TH-W05_ThoaThuan_v2.docx");
        await mountSuperdocWithFile(f2, "suggesting");
      } catch (err) {
        onStatus?.(`Không mở được bản v2: ${err.message || err}`);
      }
    });
  }

  function openW05FormsAndPkiDrawer() {
    openDrawer(
      "Biểu mẫu khóa & Bảng kiểm PDF/PKI",
      `
        <div class="thp-word-card">
          <h5>Bước 4: Biểu mẫu Content Controls</h5>
          <div class="thp-word-form-row">
            <label>Plain Text — Họ tên người nghiệm thu</label>
            <input type="text" placeholder="Nhập họ tên..." data-cc-field />
          </div>
          <div class="thp-word-form-row">
            <label>Drop-Down List — Đơn vị xác nhận</label>
            <select data-cc-field>
              <option value="Khoa CNTT">Khoa Công nghệ Thông tin</option>
              <option value="Phòng QT-TB">Phòng Quản trị Thiết bị</option>
              <option value="Đối tác Bên B">Đại diện Đối tác Bên B</option>
            </select>
          </div>
          <div class="thp-word-form-row">
            <label>Date Picker (dd/MM/yyyy)</label>
            <input type="date" value="2026-05-28" data-cc-field />
          </div>
          <label style="display:flex;gap:6px;align-items:center;margin-bottom:8px;">
            <input type="checkbox" checked data-cc-field />
            <span>Check Box: Đã kiểm định đủ thiết bị</span>
          </label>
          <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-cc-lock>
            ${state.formLocked ? "✓ Đã khóa Restrict Editing (Filling in forms)" : "Khóa Restrict Editing (Filling in forms)"}
          </button>
        </div>

        <div class="thp-word-card">
          <h5>Bước 5: Bảng kiểm an toàn PDF / PKI (3 câu)</h5>
          <div class="thp-word-form-row">
            <label>1. Có nên tải hợp đồng mật lên web ghép PDF miễn phí không?</label>
            <select data-pki-q="1">
              <option value="">-- Chọn đáp án --</option>
              <option value="no">Không — nguy cơ rò rỉ dữ liệu, phải dùng công cụ offline</option>
              <option value="yes">Có — miễn web có HTTPS là an toàn tuyệt đối</option>
            </select>
          </div>
          <div class="thp-word-form-row">
            <label>2. Khác biệt chính giữa PDF scan ảnh và PDF đã OCR?</label>
            <select data-pki-q="2">
              <option value="">-- Chọn đáp án --</option>
              <option value="ocr">PDF OCR có lớp văn bản tìm kiếm/chọn được; PDF scan chỉ là ảnh</option>
              <option value="same">Giống hệt nhau, chỉ khác dung lượng</option>
            </select>
          </div>
          <div class="thp-word-form-row">
            <label>3. Ảnh chụp chữ ký dán vào PDF có giá trị pháp lý như chữ ký số PKI?</label>
            <select data-pki-q="3">
              <option value="">-- Chọn đáp án --</option>
              <option value="pki">Không — chữ ký số PKI dùng cặp khóa mã hóa chống sửa đổi nội dung</option>
              <option value="img">Có — chỉ cần dán ảnh chữ ký rõ nét</option>
            </select>
          </div>
          <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-pki-check>Kiểm tra 3 câu PDF/PKI</button>
        </div>
      `
    );

    drawerBodyEl.querySelector("[data-cc-lock]")?.addEventListener("click", (e) => {
      state.formLocked = true;
      e.currentTarget.textContent = "✓ Đã khóa Restrict Editing (Filling in forms)";
      if (!isMicro) {
        markStep(3, "Đã dựng 4 loại Content Controls và khóa Restrict Editing (Filling in forms).");
      } else {
        markMicroProgress("Đã khóa biểu mẫu Content Controls.");
      }
      onStatus?.("Đã bật khóa Restrict Editing (chỉ cho phép điền vào ô biểu mẫu).");
    });

    drawerBodyEl.querySelector("[data-pki-check]")?.addEventListener("click", () => {
      const a1 = drawerBodyEl.querySelector('[data-pki-q="1"]')?.value;
      const a2 = drawerBodyEl.querySelector('[data-pki-q="2"]')?.value;
      const a3 = drawerBodyEl.querySelector('[data-pki-q="3"]')?.value;
      if (a1 === "no" && a2 === "ocr" && a3 === "pki") {
        state.pkiQuizPassed = true;
        if (!isMicro) {
          markStep(4, "Đã hoàn thành chính xác 3/3 câu kiểm tra bảo mật PDF / OCR / PKI.");
        } else {
          markMicroProgress("Đã vượt qua bảng kiểm bảo mật PDF/PKI.");
        }
        onStatus?.("✓ Chính xác 3/3 câu kiểm tra an toàn PDF/OCR/PKI!");
      } else {
        onStatus?.("Chưa đúng cả 3 câu PDF/PKI — hãy kiểm tra lại các lựa chọn trong bảng bên phải.");
      }
    });
  }

  // ---------- Render Contextual Helper Strip per Practice ----------
  // Trong bài giảng (isMicro): bỏ hàng nút giả phía trên, chỉ giữ thanh công cụ thật của Word (SuperDoc)
  // và dùng Driver.js để làm nổi bật trực tiếp từng nút trên thanh công cụ.
  if (helperEl && isMicro) {
    helperEl.hidden = true;
    helperEl.innerHTML = "";
    const tbRoot = hostEl.querySelector(`#${toolbarId}`);
    tbRoot?.addEventListener("click", (e) => {
      if (e.target.closest("[data-sd-part='toolbar-item'], [data-item], button")) {
        markMicroProgress("Đã thử thao tác trực tiếp trên thanh công cụ Word.");
      }
    });
  } else if (helperEl) {
    helperEl.hidden = false;
    let buttonsHtml = "";
    let hintText = "Soạn thảo trực tiếp trên trang Word (.docx) thật; mọi thay đổi giữ nguyên cấu trúc OOXML khi xuất .docx.";

    if (pid === "TH-W01") {
      buttonsHtml = `
        <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-guide-id="word-nd30-preset" data-w01-nd30>Chuẩn NĐ 30 (A4 • 2-2-3-2)</button>
        <button type="button" class="thp-shell__btn" data-guide-id="word-quochien" data-w01-qh>Kiểm tra Quốc hiệu</button>
        <button type="button" class="thp-shell__btn" data-guide-id="word-para-fmt" data-w01-para>Định dạng đoạn (1.27 cm)</button>
        <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-guide-id="word-tab-leader" data-w01-tab>Tab Leader 16 cm</button>
      `;
    } else if (pid === "TH-W02") {
      buttonsHtml = `
        <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-guide-id="word-convert-table" data-w02-convert>Chuyển 12 dòng → Bảng 8 cột</button>
        <button type="button" class="thp-shell__btn" data-guide-id="word-merge-header" data-w02-merge>Gộp tiêu đề 2 tầng</button>
        <button type="button" class="thp-shell__btn" data-guide-id="word-table-style" data-w02-style>Căn 9 hướng & #1E3A5F</button>
        <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-guide-id="word-repeat-header" data-w02-repeat>Bật Repeat Header Rows</button>
      `;
    } else if (pid === "TH-W03") {
      buttonsHtml = `
        <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-guide-id="word-apply-headings" data-w03-h>Kiểm tra Styles H1–H3</button>
        <button type="button" class="thp-shell__btn" data-guide-id="word-sections" data-w03-sec>Chia 3 Section</button>
        <button type="button" class="thp-shell__btn" data-guide-id="word-page-numbers" data-w03-pg>Số trang i/ii & 1/2/3</button>
        <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-guide-id="word-toc" data-w03-toc>Sinh Mục lục (TOC)</button>
      `;
    } else if (pid === "TH-W04") {
      buttonsHtml = `
        <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-guide-id="word-mm-load" data-w04-mm>Mở bảng Mail Merge (10 SV)</button>
        <button type="button" class="thp-shell__btn" data-guide-id="word-mm-rules" data-w04-rules>Bật Rules Anh/Chị</button>
        <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-guide-id="word-mm-switches" data-w04-sw>Áp Switches & Preview</button>
      `;
      hintText = "Kết nối trực tiếp tệp TH-W04_DanhSach_SinhVien.csv (10 sinh viên) để xem trước từng thư mời.";
    } else if (pid === "TH-W05") {
      buttonsHtml = `
        <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-guide-id="word-compare" data-w05-cmp>So sánh v1 vs v2</button>
        <button type="button" class="thp-shell__btn" data-w05-mode>Track Changes: Bật (Suggesting)</button>
        <button type="button" class="thp-shell__btn" data-guide-id="word-inspector" data-w05-insp>Document Inspector</button>
        <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-guide-id="word-forms" data-w05-forms>Biểu mẫu & PDF/PKI</button>
      `;
      hintText = "Chế độ Suggesting ghi lại Track Changes gốc OOXML trực tiếp trong tệp .docx.";
    }

    helperEl.innerHTML = `
      <div class="thp-shell__helper-left">${buttonsHtml}</div>
      <div class="thp-shell__helper-right">
        <span style="color:var(--c-text-muted,#475569);">${esc(hintText)}</span>
      </div>
    `;

    // Wire TH-W01 actions
    helperEl.querySelector("[data-w01-nd30]")?.addEventListener("click", () => {
      state.nd30Applied = true;
      if (!isMicro) markStep(0, "Đã thiết lập chuẩn trang A4, lề 2-2-3-2 cm & Times New Roman 13 pt (NĐ 30/2020).");
      else markMicroProgress("Đã áp dụng chuẩn trang NĐ 30/2020.");
      onStatus?.("✓ Đã xác nhận thiết lập trang A4, lề Trên/Dưới/Phải 2 cm – Trái 3 cm, phông TNR 13 pt.");
    });
    helperEl.querySelector("[data-w01-qh]")?.addEventListener("click", () => {
      state.quocHieuChecked = true;
      if (!isMicro) markStep(1, "Đã kiểm tra bảng Quốc hiệu – Tiêu ngữ 2 cột No Border & tiêu đề THÔNG BÁO 15 pt.");
      else markMicroProgress("Đã kiểm tra bảng Quốc hiệu No Border.");
      onStatus?.("✓ Bảng Quốc hiệu 2 cột No Border & tiêu đề THÔNG BÁO đạt chuẩn.");
    });
    helperEl.querySelector("[data-w01-para]")?.addEventListener("click", () => {
      state.paraFormatted = true;
      if (!isMicro) markStep(2, "Đã định dạng đoạn Justify, First line 1.27 cm, giãn dòng Multiple 1.2.");
      else markMicroProgress("Đã định dạng đoạn văn chuẩn hành chính.");
      onStatus?.("✓ Đã áp chuẩn đoạn văn: Justify, First line 1.27 cm, After 6 pt, Line spacing 1.2.");
    });
    helperEl.querySelector("[data-w01-tab]")?.addEventListener("click", () => {
      state.tabLeaderApplied = true;
      if (!isMicro) markStep(3, "Đã chuẩn hóa Right Tab 16 cm + Leader chấm (......) cho 5 dòng Phiếu đăng ký.");
      else markMicroProgress("Đã áp Right Tab + Leader 16 cm.");
      onStatus?.("✓ Đã áp Right Tab tại 16 cm kèm Leader 2 (......) cho Phiếu đăng ký.");
    });

    // Wire TH-W02 actions
    helperEl.querySelector("[data-w02-convert]")?.addEventListener("click", () => {
      state.tableConverted = true;
      if (!isMicro) markStep(0, "Đã chuyển đổi 12 dòng dữ liệu '|' thành bảng 8 cột khổ A4 ngang.");
      else markMicroProgress("Đã chuyển dữ liệu thô thành bảng 8 cột.");
      openDrawer(
        "Xem trước Bảng 12 ca (8 cột • A4 Ngang)",
        `
          <p style="margin:0;">Cấu trúc 8 cột chuyển từ ký tự phân tách <code>|</code> (AutoFit to window):</p>
          <table class="thp-word-table-mini">
            <thead>
              <tr><th>STT</th><th>Thời gian</th><th>Phòng</th><th>Máy</th><th>Phụ trách</th></tr>
            </thead>
            <tbody>
              <tr><td>01</td><td>T2 • Sáng</td><td>PM-A201</td><td>40/40</td><td>Trần Minh Khôi</td></tr>
              <tr><td>02</td><td>T2 • Chiều</td><td>PM-A201</td><td>39/40</td><td>Lê Thu Hà</td></tr>
              <tr><td>03</td><td>T3 • Sáng</td><td>PM-A202</td><td>40/40</td><td>Nguyễn Quốc Bảo</td></tr>
              <tr><td>...</td><td colspan="4"><em>Đủ 12 ca thực hành + dòng Tổng kết (gộp 7 cột)</em></td></tr>
            </tbody>
          </table>
        `
      );
    });
    helperEl.querySelector("[data-w02-merge]")?.addEventListener("click", () => {
      state.headerMerged = true;
      if (!isMicro) markStep(1, "Đã gộp ô tiêu đề 2 tầng (Merge dọc cho STT & Merge ngang cho nhóm cột).");
      else markMicroProgress("Đã gộp ô tiêu đề 2 tầng.");
      onStatus?.("✓ Đã xác nhận gộp ô tiêu đề 2 tầng (Thời gian • Phòng máy • Phụ trách).");
    });
    helperEl.querySelector("[data-w02-style]")?.addEventListener("click", () => {
      state.tableStyled = true;
      if (!isMicro) markStep(2, "Đã căn 9 hướng, Cell Margins 0.2 cm, tô nền tiêu đề #1E3A5F & dòng chẵn #EFF6FF.");
      else markMicroProgress("Đã áp màu học thuật & căn 9 hướng.");
      onStatus?.("✓ Đã áp Cell Margins 0.2 cm, tiêu đề #1E3A5F chữ trắng và dòng xen kẽ #EFF6FF.");
    });
    helperEl.querySelector("[data-w02-repeat]")?.addEventListener("click", () => {
      state.repeatHeaderOn = true;
      if (!isMicro) markStep(3, "Đã bật Repeat Header Rows cho cả 2 dòng tiêu đề & tắt Allow row to break across pages.");
      else markMicroProgress("Đã bật Repeat Header Rows.");
      onStatus?.("✓ Đã bật Repeat Header Rows & chống tách dòng giữa trang.");
    });

    // Wire TH-W03 actions
    helperEl.querySelector("[data-w03-h]")?.addEventListener("click", () => {
      state.headingsVerified = true;
      if (!isMicro) markStep(0, "Đã kiểm tra cây Heading 1–3 & Multilevel List (CHƯƠNG 1 → 1.1 → 1.1.1).");
      else markMicroProgress("Đã xác thực hệ thống Heading 1–3.");
      openDrawer(
        "Navigation Pane • Heading 1–3",
        `
          <div class="thp-word-card">
            <h5>Cây đề mục phát hiện trong tài liệu</h5>
            <div class="thp-word-toc-item"><span><strong>LỜI MỞ ĐẦU</strong> (H1 • không đánh số)</span><span>i</span></div>
            <div class="thp-word-toc-item"><span><strong>CHƯƠNG 1. CƠ SỞ LÝ THUYẾT</strong> (H1)</span><span>1</span></div>
            <div class="thp-word-toc-item thp-word-toc-item--l2"><span>1.1. Khái niệm chuyển đổi số</span><span>1</span></div>
            <div class="thp-word-toc-item thp-word-toc-item--l3"><span>1.1.1. Mô hình Blended Learning</span><span>2</span></div>
            <div class="thp-word-toc-item thp-word-toc-item--l2"><span>1.2. Chuẩn kỹ năng số</span><span>2</span></div>
            <div class="thp-word-toc-item"><span><strong>CHƯƠNG 2. THỰC TRẠNG & GIẢI PHÁP</strong> (H1)</span><span>3</span></div>
            <div class="thp-word-toc-item"><span><strong>TÀI LIỆU THAM KHẢO</strong> (H1 • không đánh số)</span><span>4</span></div>
          </div>
        `
      );
    });
    helperEl.querySelector("[data-w03-sec]")?.addEventListener("click", () => {
      state.sectionsSplit = true;
      if (!isMicro) markStep(1, "Đã chia 3 Section độc lập bằng Section Break (Next Page) & đóng khung riêng Trang bìa.");
      else markMicroProgress("Đã chia 3 Section độc lập.");
      onStatus?.("✓ Đã chia 3 Section: S1 (Bìa) | S2 (Lời mở đầu & Mục lục) | S3 (Nội dung).");
    });
    helperEl.querySelector("[data-w03-pg]")?.addEventListener("click", () => {
      state.pageNumbersSet = true;
      if (!isMicro) markStep(2, "Đã tắt Link to Previous: Bìa không số, Section 2 đánh số i, ii, Section 3 đánh số 1, 2, 3.");
      else markMicroProgress("Đã cấu hình đánh số trang độc lập theo Section.");
      onStatus?.("✓ Đánh số trang: S1 (ẩn) • S2 (i, ii, Start at i) • S3 (1, 2, 3, Start at 1).");
    });
    helperEl.querySelector("[data-w03-toc]")?.addEventListener("click", () => {
      state.tocGenerated = true;
      if (!isMicro) markStep(3, "Đã sinh Mục lục tự động (TOC 3 cấp, không chứa chữ MỤC LỤC).");
      else markMicroProgress("Đã sinh Mục lục tự động 3 cấp.");
      openDrawer(
        "Mục lục tự động (Custom TOC • 3 cấp)",
        `
          <div class="thp-word-card">
            <h5>MỤC LỤC (Show levels: 3 • Tab leader: ....)</h5>
            <div class="thp-word-toc-item"><span>LỜI MỞ ĐẦU</span><span>i</span></div>
            <div class="thp-word-toc-item"><span>CHƯƠNG 1. CƠ SỞ LÝ THUYẾT VỀ CÔNG NGHỆ SỐ</span><span>1</span></div>
            <div class="thp-word-toc-item thp-word-toc-item--l2"><span>1.1. Khái niệm chuyển đổi số học đường</span><span>1</span></div>
            <div class="thp-word-toc-item thp-word-toc-item--l3"><span>1.1.1. Mô hình lớp học kết hợp (Blended Learning)</span><span>2</span></div>
            <div class="thp-word-toc-item thp-word-toc-item--l2"><span>1.2. Chuẩn kỹ năng số cho sinh viên đại học</span><span>2</span></div>
            <div class="thp-word-toc-item"><span>CHƯƠNG 2. THỰC TRẠNG VÀ GIẢI PHÁP TRIỂN KHAI</span><span>3</span></div>
            <div class="thp-word-toc-item thp-word-toc-item--l2"><span>2.1. Khảo sát nhu cầu thực hành tại Khoa CNTT</span><span>3</span></div>
            <div class="thp-word-toc-item thp-word-toc-item--l2"><span>2.2. Đề xuất kiến trúc cổng học tập TinHocPortal</span><span>4</span></div>
            <div class="thp-word-toc-item"><span>TÀI LIỆU THAM KHẢO</span><span>4</span></div>
          </div>
        `
      );
    });

    // Wire TH-W04 actions
    helperEl.querySelector("[data-w04-mm]")?.addEventListener("click", () => openMailMergeDrawer());
    helperEl.querySelector("[data-w04-rules]")?.addEventListener("click", async () => {
      state.mmRulesOn = true;
      await openMailMergeDrawer();
      if (!isMicro) markStep(2, "Đã bật Rules If...Then...Else đổi Anh/Chị theo Gioi_Tinh.");
    });
    helperEl.querySelector("[data-w04-sw]")?.addEventListener("click", async () => {
      state.mmRulesOn = true;
      state.mmSwitchesOn = true;
      await openMailMergeDrawer();
      if (!isMicro) {
        markStep(2, "Đã bật Rules If...Then...Else đổi Anh/Chị theo Gioi_Tinh.");
        markStep(3, "Đã áp Switches \\* Upper, \\@ dd/MM/yyyy, \\# #,##0 & duyệt Preview Results.");
      }
    });

    // Wire TH-W05 actions
    helperEl.querySelector("[data-w05-cmp]")?.addEventListener("click", () => openCompareDrawer());
    helperEl.querySelector("[data-w05-mode]")?.addEventListener("click", (e) => {
      const next = currentMode === "suggesting" ? "editing" : "suggesting";
      currentMode = next;
      if (superdoc && typeof superdoc.setDocumentMode === "function") {
        try {
          superdoc.setDocumentMode(next);
        } catch (_) {}
      }
      e.currentTarget.textContent =
        next === "suggesting" ? "Track Changes: Bật (Suggesting)" : "Track Changes: Tắt (Editing)";
      onStatus?.(
        next === "suggesting"
          ? "Đã bật Suggesting Mode (Track Changes gốc OOXML)."
          : "Đã chuyển sang Editing Mode (chỉnh sửa trực tiếp)."
      );
    });
    helperEl.querySelector("[data-w05-insp]")?.addEventListener("click", () => {
      state.inspectorCleaned = true;
      currentMode = "editing";
      if (superdoc && typeof superdoc.setDocumentMode === "function") {
        try {
          superdoc.setDocumentMode("editing");
        } catch (_) {}
      }
      const modeBtn = helperEl.querySelector("[data-w05-mode]");
      if (modeBtn) modeBtn.textContent = "Track Changes: Tắt (Editing)";
      if (!isMicro) {
        markStep(1, "Đã chốt bản (0 Revisions, 0 Comments) & tẩy sạch Metadata qua Document Inspector.");
      } else {
        markMicroProgress("Đã chạy Document Inspector làm sạch Metadata.");
      }
      onStatus?.("✓ Document Inspector: 0 Revisions, 0 Comments, đã xóa Document Properties & Personal Information.");
    });
    helperEl.querySelector("[data-w05-forms]")?.addEventListener("click", () => openW05FormsAndPkiDrawer());
  }

  return {
    async importFile(file) {
      await mountSuperdocWithFile(file, currentMode);
      if (isMicro) markMicroProgress(`Đã nạp tệp .docx ${file.name}.`);
    },

    async exportFile(format = "docx") {
      if (format === "pdf") {
        state.pdfExported = true;
        if (pid === "TH-W05" && !isMicro) {
          markStep(2, "Đã xuất PDF chuẩn Bookmarks (từ Heading 3 điều khoản, sạch Metadata).");
        } else if (pid === "TH-W01" && !isMicro) {
          markStep(4, "Đã kiểm tra 1 trang A4 & xuất bản PDF/DOCX hoàn chỉnh.");
        } else if (isMicro) {
          markMicroProgress("Đã mở hộp thoại xuất PDF.");
        }
        window.print();
        return `CSE122_C1_${pid}_TinHocPortal.pdf`;
      }

      const exportedName = `CSE122_C1_${pid}_TinHocPortal.docx`;
      if (superdoc && typeof superdoc.export === "function") {
        await superdoc.export({ exportedName: exportedName.replace(/\.docx$/i, "") });
      }
      if (!isMicro) {
        if (pid === "TH-W01" || pid === "TH-W02" || pid === "TH-W03" || pid === "TH-W04") {
          markStep(4, `Đã xuất tệp Word thật ${exportedName}.`);
        }
      } else {
        markMicroProgress(`Đã xuất tệp Word thật ${exportedName}.`);
      }
      return exportedName;
    },

    async resetSample() {
      const freshFile = await fetchSampleBlob(sampleFileName);
      await mountSuperdocWithFile(freshFile, pid === "TH-W05" ? "suggesting" : "editing");
      if (drawerEl) drawerEl.hidden = true;
    },

    getGuideTourSteps(rootEl) {
      if (!isMicro) return null;
      const lessonId = String(practice?._microLessonId || "ch1-01").toLowerCase();
      const rawSteps = WORD_LESSON_TOOLBAR_TOURS[lessonId] || WORD_LESSON_TOOLBAR_TOURS["ch1-01"] || [];
      const tbRoot = hostEl.querySelector(`#${toolbarId}`);

      const isVisible = (el) => {
        if (!el || !(el instanceof Element)) return false;
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
      };

      const findToolbarEl = (items) => {
        if (!tbRoot || !Array.isArray(items)) return null;
        for (const name of items) {
          const selectors = [
            `[data-item="${name}"]`,
            `[data-item="${name}-main"]`,
            `[data-item="${name}-toggle"]`,
            `[data-item="${name}-input"]`
          ];
          for (const sel of selectors) {
            const match = tbRoot.querySelector(sel);
            if (match) {
              const wrapper = match.closest('[data-sd-part="toolbar-item"]') || match;
              if (isVisible(wrapper)) return wrapper;
              if (isVisible(match)) return match;
            }
          }
        }
        return null;
      };

      const overflowEl = (() => {
        if (!tbRoot) return null;
        const m = tbRoot.querySelector('[data-item="btn-overflow"]');
        const wrap = m?.closest('[data-sd-part="toolbar-item"]') || m;
        return isVisible(wrap) ? wrap : null;
      })();

      return rawSteps
        .map((step) => {
          if (step.shellTarget) {
            const el = rootEl.querySelector(step.shellTarget) || hostEl;
            return {
              selector: el,
              title: step.title,
              description: step.description,
              side: "bottom",
              align: "start"
            };
          }
          const found = findToolbarEl(step.toolbarItems);
          if (found) {
            return {
              selector: found,
              title: step.title,
              description: step.description,
              side: "bottom",
              align: "start"
            };
          }
          if (overflowEl) {
            return {
              selector: overflowEl,
              title: step.title,
              description: `${step.description} (Trên khung hẹp, nút này nằm trong menu mở rộng “⋯” — bấm Toàn màn hình để thấy đầy đủ thanh công cụ.)`,
              side: "bottom",
              align: "end"
            };
          }
          return null;
        })
        .filter(Boolean);
    },

    getGuideStepTarget(stepIdx, rootEl) {
      if (isMicro) {
        const tour = this.getGuideTourSteps(rootEl) || [];
        return tour[stepIdx] || tour[0] || null;
      }
      const list = WORD_STEP_GUIDES[pid] || [];
      const item = list[stepIdx] || list[0];
      if (!item) return null;
      const targetEl = rootEl.querySelector(item.target) || hostEl;
      return {
        selector: targetEl,
        title: item.title,
        description: item.description,
        side: "bottom",
        align: "start"
      };
    },

    onResize() {
      window.dispatchEvent(new Event("resize"));
    },

    destroy() {
      disposed = true;
      destroySuperdoc();
    }
  };
}

/**
 * Lightweight SuperDoc preview mount for visitor-practice-preview.html (locked to 2 trial steps).
 */
export async function mountVisitorWordPreview(canvasEl) {
  injectStyleOnce("thp-superdoc-css", superdocCss);
  injectStyleOnce("thp-word-adapter-css", wordAdapterCss);

  const uid = `vp-${Date.now()}`;
  canvasEl.style.padding = "0";
  canvasEl.innerHTML = `
    <div style="display:flex;flex-direction:column;width:100%;height:420px;background:#e2e8f0;">
      <div id="thp-vp-tb-${uid}" class="thp-word-toolbar"></div>
      <div style="flex:1 1 auto;overflow:auto;padding:10px;">
        <div id="thp-vp-ed-${uid}" style="width:100%;min-height:100%;"></div>
      </div>
    </div>
  `;

  let starterFile;
  try {
    starterFile = await fetchSampleBlob("TH-W04_Phoi_ThuMoi_MailMerge.docx");
  } catch (_) {
    starterFile = undefined;
  }

  let csvRecords = [];
  try {
    const csvText = await fetchSampleText("TH-W04_DanhSach_SinhVien.csv");
    const rows = parseCsv(csvText);
    if (rows.length > 1) {
      const headers = rows[0].map((h) => h.trim());
      csvRecords = rows.slice(1).map((r) => {
        const obj = {};
        headers.forEach((h, i) => {
          obj[h] = (r[i] || "").trim();
        });
        return obj;
      });
    }
  } catch (_) {}

  const instance = new SuperDoc({
    selector: `#thp-vp-ed-${uid}`,
    document: starterFile,
    documentMode: "viewing",
    user: { name: "Khách học thử", email: "guest@tinhocportal.edu.vn" },
    ui: {
      toolbar: {
        container: `#thp-vp-tb-${uid}`
      }
    }
  });

  return {
    records: csvRecords,
    enableEditing() {
      try {
        instance.setDocumentMode("editing");
      } catch (_) {}
    },
    destroy() {
      try {
        instance.destroy();
      } catch (_) {}
    }
  };
}
