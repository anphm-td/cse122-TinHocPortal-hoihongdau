import JSZip from "jszip";
import commonCss from "./sdk-common.css?inline";
import { injectStyleOnce } from "../shell/style-injector.js";
import { fetchSampleText, parseCsv } from "../shell/sample-loader.js";

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const AI_STEP_GUIDES = [
  {
    target: '[data-guide-id="ai-redact-btn"]',
    title: "Bước 1/5: Ẩn danh PII bắt buộc trước khi hỏi AI",
    description: "Bấm 'Ẩn danh PII (Xóa Họ tên, CCCD, SĐT)' để mở khóa cổng AI Copilot an toàn."
  },
  {
    target: '[data-guide-id="ai-tab-excel"]',
    title: "Bước 2/5: Phần A — Gỡ lỗi công thức Excel (CGSE)",
    description: "Gửi prompt CGSE gỡ lỗi mốc biên >= và xác nhận NV02=6, NV03=12, SUM=30 triệu."
  },
  {
    target: '[data-guide-id="ai-tab-word"]',
    title: "Bước 3/5: Phần B — Rút trích Biên bản họp (MoM)",
    description: "Dùng prompt CGSE kèm luật cấm bịa hạn chót để giữ nguyên trạng thái 'Chưa xác định'."
  },
  {
    target: '[data-guide-id="ai-tab-ppt"]',
    title: "Bước 4/5: Phần C — Dàn ý 6 Slide 1-6-6 & Đối chiếu số liệu",
    description: "Kiểm chứng 100% số liệu Quý 1/2026 (1,250 phiếu, +18%, 89.6% vs 90.0%, 9.4h → 6.2h)."
  },
  {
    target: '[data-guide-id="ai-log-btn"]',
    title: "Bước 5/5: Hoàn thiện Nhật ký kiểm chứng 5 cột",
    description: "Xác nhận bảng Human-in-the-Loop 5 cột và xuất gói nộp .zip."
  }
];

export async function createOfficeAiAdapter({
  hostEl,
  helperEl,
  practice,
  initialSteps = [],
  onStepVerified,
  onStateChange,
  onStatus
}) {
  injectStyleOnce("thp-sdk-common-css", commonCss);

  const pid = String(practice?.id || "TH-AI01").toUpperCase();
  const isMicro = Boolean(practice?._microLessonId);
  const verified = initialSteps.slice();
  let disposed = false;

  let rawRows = [];
  try {
    const csvText = await fetchSampleText("TH-AI01_NhanSu_CoPII.csv");
    const parsed = parseCsv(csvText);
    const headers = parsed[0] || [];
    rawRows = parsed.slice(1).map((r) => {
      const obj = {};
      headers.forEach((h, i) => (obj[h.trim()] = (r[i] || "").trim()));
      return obj;
    });
  } catch (_) {
    rawRows = [
      { Ma_NV: "NV01", Ho_Ten: "Nguyễn Văn Bình", CCCD: "079098001234", So_DT: "0912345678", Doanh_So: "220", KPI_PhanTram: "105%" },
      { Ma_NV: "NV02", Ho_Ten: "Trần Thị Lan", CCCD: "001199004567", So_DT: "0987654321", Doanh_So: "150", KPI_PhanTram: "90%" },
      { Ma_NV: "NV03", Ho_Ten: "Lê Quốc Hưng", CCCD: "048097008899", So_DT: "0905112233", Doanh_So: "200", KPI_PhanTram: "100%" },
      { Ma_NV: "NV04", Ho_Ten: "Phạm Thu Hà", CCCD: "079196005544", So_DT: "0938998877", Doanh_So: "110", KPI_PhanTram: "95%" },
      { Ma_NV: "NV05", Ho_Ten: "Đỗ Minh Quang", CCCD: "031095002211", So_DT: "0977445566", Doanh_So: "180", KPI_PhanTram: "85%" }
    ];
  }

  let piiRedacted = false;
  let activeTab = "excel";
  const hitlLog = [];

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

  function calcBonus(ds, kpiStr) {
    const d = Number(ds) || 0;
    const k = Number(String(kpiStr).replace("%", "")) || 0;
    if (d >= 200 && k >= 100) return 12;
    if (d >= 150 && k >= 90) return 6;
    return 0;
  }

  function renderAll() {
    const tableRows = rawRows
      .map((r) => {
        const bonus = calcBonus(r.Doanh_So, r.KPI_PhanTram);
        return `
          <tr class="${piiRedacted ? "is-ok" : "is-danger"}">
            <td><strong>${esc(r.Ma_NV)}</strong></td>
            <td>${piiRedacted ? "<span class='thp-sdk-tag thp-sdk-tag--ok'>[ĐÃ ẨN DANH]</span>" : esc(r.Ho_Ten)}</td>
            <td class="thp-sdk-mono">${piiRedacted ? "REDACTED" : esc(r.CCCD)}</td>
            <td class="thp-sdk-mono">${piiRedacted ? "REDACTED" : esc(r.So_DT)}</td>
            <td>${esc(r.Doanh_So)} Tr</td>
            <td>${esc(r.KPI_PhanTram)}</td>
            <td><strong>${bonus} Tr</strong></td>
          </tr>
        `;
      })
      .join("");

    const totalBonus = rawRows.reduce((s, r) => s + calcBonus(r.Doanh_So, r.KPI_PhanTram), 0);

    let mainContent = "";
    if (activeTab === "excel") {
      mainContent = `
        <div class="thp-sdk-card">
          <h4>Dữ liệu nhân sự (TH-AI01_NhanSu_CoPII.csv) ${
            piiRedacted
              ? '<span class="thp-sdk-tag thp-sdk-tag--ok">PII SẠCH — AN TOÀN</span>'
              : '<span class="thp-sdk-tag thp-sdk-tag--err">CHỨA PII — CHẶN GỬI AI</span>'
          }</h4>
          <table class="thp-sdk-table">
            <thead><tr><th>Ma_NV</th><th>Ho_Ten</th><th>CCCD</th><th>So_DT</th><th>Doanh_So</th><th>KPI</th><th>Muc_Thuong (Mốc biên >=)</th></tr></thead>
            <tbody>${tableRows}</tbody>
            <tfoot><tr><td colspan="6" style="text-align:right;"><strong>SUM(G2:G6)</strong></td><td><strong>${totalBonus} Triệu</strong></td></tr></tfoot>
          </table>
          <p style="margin:8px 0 0;font-size:12px;color:#475569;">
            Công thức chuẩn đã sửa mốc biên: <code>=IF(AND(E2&gt;=200,F2&gt;=1),12,IF(AND(E2&gt;=150,F2&gt;=0.9),6,0))</code> → NV02=6, NV03=12, Tổng=30 triệu.
          </p>
        </div>
      `;
    } else if (activeTab === "word") {
      mainContent = `
        <div class="thp-sdk-card">
          <h4>Phần B — Biên bản họp (MoM) & Bảng Action Items 4 cột</h4>
          <table class="thp-sdk-table">
            <thead><tr><th>Đầu việc (Action Item)</th><th>Người phụ trách (Owner)</th><th>Hạn chót (Deadline)</th><th>Trạng thái</th></tr></thead>
            <tbody>
              <tr><td>Chốt danh sách thiết bị phòng máy Q2</td><td>Trưởng nhóm Kỹ thuật</td><td>25/04/2026</td><td>Đang thực hiện</td></tr>
              <tr><td>Khảo sát nhà cung cấp màn hình dự phòng</td><td>Ban Hậu cần</td><td><strong>Chưa xác định</strong> (không bịa)</td><td>Chờ chốt</td></tr>
              <tr><td>Hoàn thiện báo cáo tài chính tuần 3</td><td>Kế toán dự án</td><td>28/04/2026</td><td>Đang thực hiện</td></tr>
            </tbody>
          </table>
        </div>
      `;
    } else if (activeTab === "ppt") {
      mainContent = `
        <div class="thp-sdk-card">
          <h4>Phần C — Dàn ý 6 Slide Action Title (1-6-6) • Đối chiếu Quý 1/2026</h4>
          <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:4px;">
            <li><strong>Slide 1:</strong> Tổng kết Quý 1/2026 — Xử lý <b>1,250 phiếu</b> (+<b>18%</b> so với Quý trước).</li>
            <li><strong>Slide 2:</strong> Tỷ lệ đúng SLA đạt <b>89.6%</b> (thiếu 0.4% so với mục tiêu <b>90.0%</b>).</li>
            <li><strong>Slide 3:</strong> Thời gian xử lý trung bình giảm mạnh từ <b>9.4h → 6.2h</b>.</li>
            <li><strong>Slide 4:</strong> 3 nguyên nhân gốc gây trễ hạn ở nhóm yêu cầu phức tạp.</li>
            <li><strong>Slide 5:</strong> Kế hoạch hành động Quý 2 đạt SLA >= 92%.</li>
            <li><strong>Slide 6:</strong> Phân bổ nguồn lực & Mốc kiểm tra hàng tuần.</li>
          </ul>
        </div>
      `;
    } else {
      mainContent = `
        <div class="thp-sdk-card">
          <h4>Nhật ký kiểm chứng Human-in-the-Loop (5 cột)</h4>
          <table class="thp-sdk-table">
            <thead><tr><th>Hạng mục</th><th>Ẩn danh PII</th><th>Lỗi AI phát hiện</th><th>Chỉnh sửa của con người</th><th>Kết quả kiểm chứng</th></tr></thead>
            <tbody>
              ${
                hitlLog.length
                  ? hitlLog
                      .map(
                        (r) =>
                          `<tr><td>${esc(r.part)}</td><td>${esc(r.pii)}</td><td>${esc(r.bug)}</td><td>${esc(r.fix)}</td><td><span class="thp-sdk-tag thp-sdk-tag--ok">Đạt</span></td></tr>`
                      )
                      .join("")
                  : `<tr><td colspan="5" style="color:#64748b;">Chưa có mục kiểm chứng. Hãy ẩn danh PII và chạy kiểm thử ở Phần A, B, C.</td></tr>`
              }
            </tbody>
          </table>
        </div>
      `;
    }

    hostEl.innerHTML = `
      <div class="thp-sdk-root">
        <div class="thp-sdk-tabs">
          <button type="button" class="thp-sdk-tab ${activeTab === "excel" ? "is-active" : ""}" data-guide-id="ai-tab-excel" data-ai-tab="excel">Phần A: Excel</button>
          <button type="button" class="thp-sdk-tab ${activeTab === "word" ? "is-active" : ""}" data-guide-id="ai-tab-word" data-ai-tab="word">Phần B: Word MoM</button>
          <button type="button" class="thp-sdk-tab ${activeTab === "ppt" ? "is-active" : ""}" data-guide-id="ai-tab-ppt" data-ai-tab="ppt">Phần C: 6 Slide 1-6-6</button>
          <button type="button" class="thp-sdk-tab ${activeTab === "log" ? "is-active" : ""}" data-guide-id="ai-log-btn" data-ai-tab="log">Nhật ký HITL (${hitlLog.length})</button>
        </div>
        <div class="thp-sdk-split">
          <div class="thp-sdk-main">${mainContent}</div>
          <aside class="thp-sdk-side" aria-label="AI Copilot Drawer">
            <div class="thp-sdk-card">
              <h5>AI Copilot Drawer (Chuẩn CGSE)</h5>
              ${
                !piiRedacted
                  ? `<p style="margin:0 0 8px;color:#991b1b;font-weight:600;">Cổng AI đang KHÓA vì dữ liệu còn chứa Ho_Ten, CCCD, So_DT (PII).</p>
                     <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-guide-id="ai-redact-btn" data-ai-redact>Ẩn danh PII ngay (Bước 1 bắt buộc)</button>`
                  : `<p style="margin:0 0 6px;color:#166534;font-weight:600;">✓ Đã ẩn danh PII — Cổng Copilot đã mở khóa.</p>
                     <label style="font-size:12px;font-weight:600;">Nhập Prompt theo khung CGSE (Context, Goal, Structure, Edge-cases):</label>
                     <textarea class="thp-sdk-textarea" data-ai-prompt rows="4" placeholder="Ví dụ: Context: Bảng doanh số đã ẩn danh... Goal: Gỡ lỗi công thức >=... Structure: Bảng 4 cột... Edge-cases: Không bịa hạn chót, giữ Chưa xác định..."></textarea>
                     <div class="thp-sdk-row" style="margin-top:6px;">
                       <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-ai-send>Kiểm định & Gửi Copilot</button>
                       <button type="button" class="thp-shell__btn" data-ai-fill>Nạp mẫu CGSE</button>
                     </div>`
              }
            </div>
            <div class="thp-sdk-console" data-ai-output>${
              piiRedacted
                ? "Copilot sẵn sàng. Chọn tab Phần A / B / C rồi bấm 'Nạp mẫu CGSE' hoặc tự viết prompt để kiểm chứng."
                : "[BLOCKED] Yêu cầu ẩn danh PII trước khi gửi bất kỳ prompt nào."
            }</div>
          </aside>
        </div>
      </div>
    `;

    hostEl.querySelectorAll("[data-ai-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.getAttribute("data-ai-tab");
        renderAll();
      });
    });

    hostEl.querySelector("[data-ai-redact]")?.addEventListener("click", () => {
      piiRedacted = true;
      if (!hitlLog.some((x) => x.part === "Ẩn danh PII")) {
        hitlLog.push({
          part: "Ẩn danh PII",
          pii: "Xóa Ho_Ten, CCCD, So_DT",
          bug: "Nguy cơ lộ PII nếu dán thô",
          fix: "Chỉ giữ Ma_NV, Doanh_So, KPI"
        });
      }
      if (!isMicro) markStep(0, "Đã ẩn danh 100% PII (Ho_Ten, CCCD, So_DT) và mở khóa AI Copilot.");
      else markMicro("Đã ẩn danh PII trước khi dùng AI.");
      onStatus?.("✓ Bước 1: Đã ẩn danh PII sạch sẽ — Cổng AI Copilot đã mở khóa.");
      renderAll();
    });

    hostEl.querySelector("[data-ai-fill]")?.addEventListener("click", () => {
      const ta = hostEl.querySelector("[data-ai-prompt]");
      if (!ta) return;
      if (activeTab === "excel") {
        ta.value =
          "Context: Bảng thưởng nhân sự đã ẩn danh PII (Ma_NV, Doanh_So, KPI). Goal: Gỡ lỗi công thức mốc biên >= và khóa $J$2:$K$4. Structure: Trả về công thức Excel kiểu Số. Edge-cases: Kiểm tra NV02=6, NV03=12, SUM=30 triệu.";
      } else if (activeTab === "word") {
        ta.value =
          "Context: Ghi chú cuộc họp triển khai dự án. Goal: Rút trích Biên bản họp (MoM). Structure: Bảng Action Items 4 cột (Đầu việc, Owner, Hạn chót, Trạng thái). Edge-cases: Cấm bịa hạn chót, ghi rõ 'Chưa xác định' nếu chưa chốt.";
      } else {
        ta.value =
          "Context: Số liệu Quý 1/2026 (1,250 phiếu, +18%, 89.6% vs 90.0%, 9.4h -> 6.2h). Goal: Dựng dàn ý 6 Slide Action Title. Structure: Quy tắc 1-6-6 ngắn gọn. Edge-cases: Giữ chính xác 100% số liệu, bỏ câu sáo rỗng.";
      }
    });

    hostEl.querySelector("[data-ai-send]")?.addEventListener("click", () => {
      const prompt = (hostEl.querySelector("[data-ai-prompt]")?.value || "").trim();
      const outEl = hostEl.querySelector("[data-ai-output]");
      if (prompt.length < 25) {
        if (outEl) outEl.textContent = "[CGSE CẢNH BÁO] Prompt quá ngắn. Hãy nêu đủ Context, Goal, Structure, Edge-cases (hoặc bấm 'Nạp mẫu CGSE').";
        return;
      }
      if (/079098|001199|Nguyễn Văn Bình|0912345678/i.test(prompt)) {
        if (outEl) outEl.textContent = "[PII BLOCKED] Phát hiện dữ liệu cá nhân thật trong Prompt! Hãy xóa ngay.";
        return;
      }

      if (activeTab === "excel") {
        if (outEl) {
          outEl.textContent =
            "✓ CGSE Hợp lệ (Phần A — Excel)\nGợi ý công thức: =IF(AND(E2>=200,F2>=1),12,IF(AND(E2>=150,F2>=0.9),6,0))\nKiểm chứng mốc biên: NV02 = 6 Tr, NV03 = 12 Tr, SUM(G2:G6) = 30 Triệu.";
        }
        if (!hitlLog.some((x) => x.part === "Phần A: Excel")) {
          hitlLog.push({ part: "Phần A: Excel", pii: "Đạt", bug: "AI dùng > thay vì >= ở mốc biên", fix: "Sửa >= và xác nhận SUM=30 Tr" });
        }
        if (!isMicro) markStep(1, "Đã kiểm định CGSE Phần A (Excel) xác nhận NV02=6, NV03=12, SUM=30 triệu.");
        else markMicro("Đã kiểm chứng Prompt CGSE phần Excel.");
      } else if (activeTab === "word") {
        if (outEl) {
          outEl.textContent =
            "✓ CGSE Hợp lệ (Phần B — Word MoM)\nĐã xuất bảng Action Items 4 cột; các đầu việc chưa chốt giữ nguyên 'Chưa xác định' (0 lỗi bịa đặt).";
        }
        if (!hitlLog.some((x) => x.part === "Phần B: Word MoM")) {
          hitlLog.push({ part: "Phần B: Word MoM", pii: "Đạt", bug: "AI tự điền hạn chót giả", fix: "Thêm luật cấm bịa → Chưa xác định" });
        }
        if (!isMicro) markStep(2, "Đã kiểm định CGSE Phần B (Word MoM 4 cột, không bịa hạn chót).");
        else markMicro("Đã kiểm chứng Prompt CGSE phần Word MoM.");
      } else {
        if (outEl) {
          outEl.textContent =
            "✓ CGSE Hợp lệ (Phần C — 6 Slide 1-6-6)\nĐối chiếu số liệu: 1,250 phiếu (+18%) • SLA 89.6% vs 90.0% • Thời gian 9.4h → 6.2h (Khớp 100%).";
        }
        if (!hitlLog.some((x) => x.part === "Phần C: PowerPoint")) {
          hitlLog.push({ part: "Phần C: PowerPoint", pii: "Đạt", bug: "AI làm tròn 89.6% thành 90%", fix: "Khôi phục đúng 89.6% vs 90.0%" });
        }
        if (!isMicro) markStep(3, "Đã kiểm định CGSE Phần C (6 Slide 1-6-6 khớp 100% số liệu Q1/2026).");
        else markMicro("Đã kiểm chứng Prompt CGSE phần PowerPoint.");
      }

      if (hitlLog.length >= 4 && !isMicro) {
        markStep(4, "Đã hoàn thiện Nhật ký kiểm chứng Human-in-the-Loop 5 cột đủ cả 3 phần.");
      }
    });
  }

  if (helperEl) {
    helperEl.hidden = false;
    helperEl.innerHTML = `
      <div class="thp-shell__helper-left">
        <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-ai-quick-redact>Ẩn danh PII (Bước 1)</button>
        <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-ai-verify-hitl>Xác nhận Nhật ký HITL 5 cột</button>
      </div>
      <div class="thp-shell__helper-right">
        <span style="color:var(--c-text-muted,#475569);">Quy tắc bắt buộc: Ẩn danh PII trước → Soạn Prompt CGSE → Con người kiểm chứng (HITL).</span>
      </div>
    `;
    helperEl.querySelector("[data-ai-quick-redact]")?.addEventListener("click", () => {
      piiRedacted = true;
      if (!hitlLog.some((x) => x.part === "Ẩn danh PII")) {
        hitlLog.push({ part: "Ẩn danh PII", pii: "Xóa Ho_Ten, CCCD, So_DT", bug: "Lộ PII nếu gửi thô", fix: "Chỉ giữ Ma_NV, Doanh_So, KPI" });
      }
      if (!isMicro) markStep(0, "Đã ẩn danh 100% PII (Ho_Ten, CCCD, So_DT).");
      else markMicro("Đã ẩn danh PII.");
      renderAll();
    });
    helperEl.querySelector("[data-ai-verify-hitl]")?.addEventListener("click", () => {
      activeTab = "log";
      if (!isMicro) markStep(4, "Đã xác nhận Nhật ký kiểm chứng Human-in-the-Loop 5 cột.");
      else markMicro("Đã xác nhận Nhật ký HITL.");
      renderAll();
    });
  }

  renderAll();
  onStatus?.("Đã nạp TH-AI01_NhanSu_CoPII.csv — Thực hiện Bước 1 ẩn danh PII để mở khóa AI Copilot.");

  return {
    async exportFile() {
      const zip = new JSZip();
      const csvClean = ["Ma_NV,Doanh_So,KPI_PhanTram,Muc_Thuong"]
        .concat(rawRows.map((r) => `${r.Ma_NV},${r.Doanh_So},${r.KPI_PhanTram},${calcBonus(r.Doanh_So, r.KPI_PhanTram)}`))
        .join("\n");
      zip.file("TH-AI01_NhanSu_DaAnDanh.csv", csvClean);
      zip.file("TH-AI01_NhatKy_KiemChung_HITL.json", JSON.stringify(hitlLog, null, 2));
      const blob = await zip.generateAsync({ type: "blob" });
      const fname = `CSE122_C1_${pid}_TinHocPortal.zip`;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = fname;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
      if (!isMicro) markStep(4, `Đã xuất gói nộp ${fname} kèm Nhật ký HITL.`);
      return fname;
    },
    async resetSample() {
      piiRedacted = false;
      hitlLog.length = 0;
      activeTab = "excel";
      renderAll();
    },
    getGuideStepTarget(stepIdx, rootEl) {
      const item = AI_STEP_GUIDES[stepIdx] || AI_STEP_GUIDES[0];
      return {
        selector: rootEl.querySelector(item.target) || hostEl,
        title: item.title,
        description: item.description,
        side: "bottom",
        align: "start"
      };
    },
    onResize() {},
    destroy() {
      disposed = true;
    }
  };
}
