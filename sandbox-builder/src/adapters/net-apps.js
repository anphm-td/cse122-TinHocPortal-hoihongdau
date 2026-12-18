import { EditorView, lineNumbers } from "@codemirror/view";
import { EditorState } from "@codemirror/state";
import { json } from "@codemirror/lang-json";
import commonCss from "./sdk-common.css?inline";
import { injectStyleOnce } from "../shell/style-injector.js";

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function createNetAppsAdapter({
  hostEl,
  helperEl,
  practice,
  initialSteps = [],
  onStepVerified,
  onStateChange,
  onStatus
}) {
  injectStyleOnce("thp-sdk-common-css", commonCss);
  const pid = String(practice?.id || "TH-NET02").toUpperCase();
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

  // ==================== TH-NET02: Chrome DevTools Network + CodeMirror 6 ====================
  if (pid === "TH-NET02") {
    const presets = {
      "https://example.com": {
        status: 200,
        type: "document",
        size: "1.2 KB",
        time: "42 ms",
        headers: {
          requestUrl: "https://example.com/",
          method: "GET",
          status: "200 OK",
          remoteAddress: "93.184.216.34:443",
          "content-type": "text/html; charset=UTF-8",
          "user-agent": "Mozilla/5.0 Chrome/131.0 (CSE122-DevTools)"
        }
      },
      "http://wikipedia.org": {
        status: 301,
        type: "redirect",
        size: "0.3 KB",
        time: "18 ms",
        headers: {
          requestUrl: "http://wikipedia.org/",
          method: "GET",
          status: "301 Moved Permanently",
          location: "https://www.wikipedia.org/",
          note: "HSTS nâng cấp tự động sang HTTPS :443"
        }
      },
      "https://vi.wikipedia.org/wiki/Trang_Khong_Ton_Tai_CSE122_Lab": {
        status: 404,
        type: "document",
        size: "2.4 KB",
        time: "65 ms",
        headers: {
          requestUrl: "https://vi.wikipedia.org/wiki/Trang_Khong_Ton_Tai_CSE122_Lab",
          method: "GET",
          status: "404 Not Found",
          "content-type": "text/html; charset=UTF-8"
        }
      },
      "https://vi.wikipedia.org/wiki/Internet": {
        status: 200,
        type: "img",
        size: "418 KB (Internet_map_1024.jpg)",
        time: "184 ms",
        headers: {
          requestUrl: "https://vi.wikipedia.org/wiki/Internet",
          totalRequests: 48,
          transferred: "1.42 MB",
          largestImg: "Internet_map_1024.jpg (418 KB)",
          waterfallTiming: { dns: "12 ms", tls: "28 ms", ttfb: "64 ms", download: "80 ms" }
        }
      }
    };

    const logs = [];
    let disableCache = true;
    let preserveLog = true;

    hostEl.innerHTML = `
      <div class="thp-sdk-root">
        <div class="thp-sdk-card" style="border-radius:0;border-left:0;border-right:0;border-top:0;">
          <div class="thp-sdk-row">
            <select class="thp-sdk-select" style="flex:1 1 280px;" data-net2-url>
              <option value="https://example.com">https://example.com (200 OK)</option>
              <option value="http://wikipedia.org">http://wikipedia.org (301/307 → HTTPS)</option>
              <option value="https://vi.wikipedia.org/wiki/Trang_Khong_Ton_Tai_CSE122_Lab">.../Trang_Khong_Ton_Tai_CSE122_Lab (404)</option>
              <option value="https://vi.wikipedia.org/wiki/Internet">https://vi.wikipedia.org/wiki/Internet (Waterfall + Img)</option>
            </select>
            <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-net2-go>Gửi Request</button>
            <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-net2-tls>Xem chứng chỉ TLS 🔒</button>
          </div>
          <div class="thp-sdk-row" style="margin-top:6px;font-size:12px;">
            <label><input type="checkbox" checked data-net2-nocache> Disable cache</label>
            <label><input type="checkbox" checked data-net2-preserve> Preserve log</label>
          </div>
        </div>
        <div class="thp-sdk-split">
          <div class="thp-sdk-main">
            <table class="thp-sdk-table">
              <thead><tr><th>URL</th><th>Status</th><th>Type</th><th>Size</th><th>Time</th></tr></thead>
              <tbody data-net2-tbody><tr><td colspan="5" style="color:#64748b;">Chọn URL ở trên và bấm 'Gửi Request' để ghi nhận gói tin HTTP.</td></tr></tbody>
            </table>
          </div>
          <aside class="thp-sdk-side" style="flex:0 0 360px;">
            <h5 style="margin:0;color:#0b6e99;">Headers & Timing Inspector (CodeMirror 6)</h5>
            <div data-net2-cm style="border:1px solid #cbd5e1;border-radius:6px;overflow:hidden;min-height:240px;"></div>
          </aside>
        </div>
      </div>
    `;

    const cmHost = hostEl.querySelector("[data-net2-cm]");
    const tbody = hostEl.querySelector("[data-net2-tbody]");

    function setInspectorJson(obj) {
      const doc = JSON.stringify(obj, null, 2);
      if (cmView) {
        cmView.dispatch({ changes: { from: 0, to: cmView.state.doc.length, insert: doc } });
      } else if (cmHost) {
        cmView = new EditorView({
          state: EditorState.create({
            doc,
            extensions: [lineNumbers(), json(), EditorView.editable.of(false)]
          }),
          parent: cmHost
        });
      }
    }

    setInspectorJson({ info: "Chọn URL và bấm 'Gửi Request' để xem HTTP Headers / TLS Certificate." });

    function renderLogs() {
      if (!tbody) return;
      tbody.innerHTML = logs
        .map(
          (l, i) => `
          <tr class="${l.status >= 400 ? "is-danger" : l.status === 200 ? "is-ok" : ""}" data-net2-row="${i}" style="cursor:pointer;">
            <td class="thp-sdk-mono" style="word-break:break-all;">${esc(l.url)}</td>
            <td><strong>${l.status}</strong></td>
            <td>${esc(l.type)}</td>
            <td>${esc(l.size)}</td>
            <td>${esc(l.time)}</td>
          </tr>`
        )
        .join("");
      tbody.querySelectorAll("[data-net2-row]").forEach((tr) => {
        tr.addEventListener("click", () => {
          const item = logs[Number(tr.getAttribute("data-net2-row"))];
          if (item) setInspectorJson(item.headers);
        });
      });
    }

    hostEl.querySelector("[data-net2-go]")?.addEventListener("click", () => {
      const url = hostEl.querySelector("[data-net2-url]")?.value;
      const p = presets[url];
      if (!p) return;
      if (!preserveLog) logs.length = 0;
      logs.push({ url, ...p });
      renderLogs();
      setInspectorJson(p.headers);

      if (url === "https://example.com") {
        if (!isMicro) markStep(0, "Đã bắt gói 200 OK của https://example.com (:443, content-type, user-agent).");
        else markMicro("Đã giám định gói HTTP 200 OK.");
      } else if (url.includes("wikipedia.org") && (p.status === 301 || p.status === 404)) {
        if (!isMicro) markStep(1, `Đã bắt mã trạng thái ${p.status} trên Wikipedia.`);
        else markMicro(`Đã bắt mã HTTP ${p.status}.`);
      } else if (url.includes("/wiki/Internet")) {
        if (!isMicro) markStep(2, "Đã phân tích tổng 48 requests, ảnh lớn nhất 418 KB và Waterfall Timing.");
        else markMicro("Đã phân tích biểu đồ Waterfall & Img.");
      }
    });

    hostEl.querySelector("[data-net2-tls]")?.addEventListener("click", () => {
      setInspectorJson({
        connection: "Secure (TLS 1.3)",
        subjectCN: "*.wikipedia.org",
        issuedBy: "DigiCert Global G2 TLS RSA SHA256 2020 CA1",
        validFrom: "2026-01-10",
        expiresOn: "2027-01-10",
        status: "Certificate is valid"
      });
      if (!isMicro) markStep(3, "Đã kiểm tra chứng chỉ số TLS (Issued By CA & Expires On).");
      else markMicro("Đã kiểm tra chứng chỉ TLS.");
    });

    hostEl.querySelector("[data-net2-nocache]")?.addEventListener("change", (e) => (disableCache = e.target.checked));
    hostEl.querySelector("[data-net2-preserve]")?.addEventListener("change", (e) => (preserveLog = e.target.checked));

    return {
      async resetSample() {
        logs.length = 0;
        renderLogs();
      },
      getGuideStepTarget(idx) {
        return { selector: hostEl, title: `Bước ${idx + 1}/4`, description: "Chọn lần lượt các URL (200 OK, 301/404, Waterfall) và bấm Xem chứng chỉ TLS.", side: "top", align: "center" };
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

  // ==================== TH-NET03: Google Scholar Operators & Cloud Drive ====================
  if (pid === "TH-NET03") {
    let sharedPublic = false;
    hostEl.innerHTML = `
      <div class="thp-sdk-root">
        <div class="thp-sdk-main">
          <div class="thp-sdk-card">
            <h4>Bước 1 & 2: Trình kiểm định Toán tử Google Search & Trích dẫn APA</h4>
            <input type="text" class="thp-sdk-input thp-sdk-mono" data-net3-q value='"mạng máy tính" site:edu.vn filetype:pdf -quangcao' />
            <div class="thp-sdk-row" style="margin-top:8px;">
              <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-net3-check-q>Kiểm định toán tử Search</button>
              <button type="button" class="thp-shell__btn" data-net3-apa>Sao chép trích dẫn chuẩn APA (2022–2026)</button>
            </div>
            <div data-net3-q-out style="margin-top:8px;font-size:12px;"></div>
          </div>
          <div class="thp-sdk-card">
            <h4>Bước 3 & 4: Không gian Cloud Drive & Phân quyền an toàn</h4>
            <p style="margin:0 0 6px;font-size:12px;">Cấu trúc 3 thư mục: <code>01_TaiLieu_ThamKhao</code> | <code>02_BanThao_Nhom</code> | <code>03_BaoCao_XuatBan</code></p>
            <div class="thp-sdk-row">
              <button type="button" class="thp-shell__btn" data-net3-mkdir>Khởi tạo 3 thư mục & tải PDF</button>
              <select class="thp-sdk-select" style="max-width:250px;" data-net3-share>
                <option value="restricted">Restricted (Chỉ mình tôi)</option>
                <option value="viewer">Anyone with the link → Viewer (Khuyến nghị)</option>
                <option value="editor">Anyone with the link → Editor (Nguy cơ sửa xóa!)</option>
              </select>
              <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-net3-apply-share>Áp quyền & Kiểm tra Version History</button>
            </div>
          </div>
        </div>
      </div>
    `;

    hostEl.querySelector("[data-net3-check-q]")?.addEventListener("click", () => {
      const q = hostEl.querySelector("[data-net3-q]")?.value || "";
      const hasSite = /site:\S+/i.test(q);
      const hasFile = /filetype:pdf/i.test(q);
      const noSpaceErr = !/(site|filetype):\s+/i.test(q);
      const out = hostEl.querySelector("[data-net3-q-out]");
      if (hasSite && hasFile && noSpaceErr) {
        if (out) out.innerHTML = '<span class="thp-sdk-tag thp-sdk-tag--ok">✓ Cú pháp chuẩn (không thừa dấu cách sau dấu :)</span>';
        if (!isMicro) markStep(0, "Đã kiểm định đúng toán tử Google Search (site:, filetype:pdf, không thừa khoảng trắng).");
        else markMicro("Đã kiểm định cú pháp Google Search.");
      } else {
        if (out) out.innerHTML = '<span class="thp-sdk-tag thp-sdk-tag--err">Cần đủ site:, filetype:pdf và KHÔNG có dấu cách sau dấu :</span>';
      }
    });

    hostEl.querySelector("[data-net3-apa]")?.addEventListener("click", () => {
      const out = hostEl.querySelector("[data-net3-q-out]");
      if (out) {
        out.innerHTML = `<strong>APA 7th:</strong> Nguyen, M. A., &amp; Tran, Q. H. (2024). <em>Digital literacy and cloud collaboration in higher education</em>. Journal of Educational Computing, 18(2), 45–62.`;
      }
      if (!isMicro) markStep(1, "Đã trích xuất & sao chép trích dẫn học thuật chuẩn APA.");
      else markMicro("Đã sao chép trích dẫn APA.");
    });

    hostEl.querySelector("[data-net3-mkdir]")?.addEventListener("click", () => {
      if (!isMicro) markStep(2, "Đã khởi tạo cây thư mục Cloud Drive 3 nhánh + tài liệu PDF + Comment nhóm.");
      else markMicro("Đã khởi tạo không gian Cloud Drive 3 nhánh.");
      onStatus?.("✓ Đã khởi tạo 01_TaiLieu_ThamKhao, 02_BanThao_Nhom, 03_BaoCao_XuatBan.");
    });

    hostEl.querySelector("[data-net3-apply-share]")?.addEventListener("click", () => {
      const mode = hostEl.querySelector("[data-net3-share]")?.value;
      if (mode === "viewer") {
        sharedPublic = true;
        if (!isMicro) markStep(3, "Đã chia sẻ 03_BaoCao_XuatBan chế độ Viewer an toàn & kiểm tra Version History.");
        else markMicro("Đã cấu hình phân quyền Cloud Viewer an toàn.");
        onStatus?.("✓ Phân quyền an toàn: Anyone with the link → Viewer (kiểm thử ẩn danh OK).");
      } else {
        onStatus?.("Cảnh báo: Không chia sẻ Editor công khai! Hãy chọn Anyone with the link → Viewer.");
      }
    });

    return {
      async resetSample() {},
      getGuideStepTarget(idx) {
        return { selector: hostEl, title: `Bước ${idx + 1}/4`, description: "Kiểm định toán tử Search, trích dẫn APA, dựng cây Drive và phân quyền Viewer.", side: "top", align: "center" };
      },
      onResize() {},
      destroy() {
        disposed = true;
      }
    };
  }

  // ==================== TH-NET04: BLUF Email + Meeting MoM + WIP Kanban + Forms ====================
  let activeTab = "email";
  const kanban = [
    { id: 1, col: "todo", title: "Chốt ngân sách sự kiện", owner: "An", due: "22/10" },
    { id: 2, col: "todo", title: "Gửi thư mời 25 DN (BCC)", owner: "Bình", due: "23/10" },
    { id: 3, col: "doing", title: "Dựng Form đăng ký (Validation)", owner: "Hà", due: "24/10" },
    { id: 4, col: "doing", title: "Rà soát Agenda họp 30p", owner: "Nam", due: "24/10" },
    { id: 5, col: "done", title: "Tạo Shared Drive chuẩn quyền", owner: "Khôi", due: "20/10" }
  ];

  function renderNet04() {
    let pane = "";
    if (activeTab === "email") {
      pane = `
        <div class="thp-sdk-card">
          <h4>Bước 1: Soạn Email chuẩn BLUF (To/CC vs BCC + Filter + OOO)</h4>
          <p style="margin:0 0 6px;font-size:12px;">Gửi thư mời hàng loạt cho 25 doanh nghiệp đối tác cần đặt danh sách vào trường nào?</p>
          <div class="thp-sdk-row">
            <select class="thp-sdk-select" style="max-width:260px;" data-n4-field>
              <option value="bcc">BCC (Ẩn danh sách, chống bão Reply All)</option>
              <option value="cc">CC (Hiển thị công khai 25 email)</option>
            </select>
            <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-n4-email-ok>Xác nhận BLUF + Filter + OOO</button>
          </div>
        </div>
      `;
    } else if (activeTab === "meeting") {
      pane = `
        <div class="thp-sdk-card">
          <h4>Bước 2: Meeting Agenda 30p + Biên bản MoM 4 cột (1 Owner duy nhất)</h4>
          <p style="margin:0 0 8px;font-size:12px;">Chia sẻ màn hình an toàn: chọn <b>1 cửa sổ duy nhất (Window)</b> thay vì Entire Screen, tắt thông báo Do Not Disturb.</p>
          <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-n4-meet-ok>Xuất MoM 4 cột & Bắt 3 lỗi AI tóm tắt</button>
        </div>
      `;
    } else if (activeTab === "kanban") {
      const renderCol = (colKey, label) => {
        const items = kanban.filter((k) => k.col === colKey);
        return `
          <div class="thp-sdk-card">
            <h5>${label} (${items.length}${colKey === "doing" ? "/WIP≤2" : ""})</h5>
            ${items
              .map(
                (it) => `
              <div style="border:1px solid #cbd5e1;border-radius:5px;padding:6px;margin-bottom:6px;background:#f8fafc;">
                <div style="font-weight:600;font-size:12px;">${esc(it.title)}</div>
                <div style="font-size:11px;color:#475569;">Owner: ${esc(it.owner)} • Hạn: ${esc(it.due)}</div>
                ${
                  colKey !== "done"
                    ? `<button type="button" class="thp-shell__btn" style="margin-top:4px;font-size:11px;" data-k-move="${it.id}">Chuyển cột →</button>`
                    : ""
                }
              </div>`
              )
              .join("")}
          </div>
        `;
      };
      pane = `<div class="thp-sdk-grid-3">${renderCol("todo", "To Do")}${renderCol("doing", "Doing")}${renderCol("done", "Done")}</div>`;
    } else {
      pane = `
        <div class="thp-sdk-card">
          <h4>Bước 4: Luồng Forms-to-Sheet (Response Validation → Raw_Responses → TongHop_Clean)</h4>
          <p style="margin:0 0 8px;font-size:12px;">Áp dụng Dropdown & Regex Validation chống dữ liệu bẩn, tách tab tổng hợp sạch khỏi Raw_Responses.</p>
          <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-n4-form-ok>Chạy thử 3 bản ghi Forms → Sheet</button>
        </div>
      `;
    }

    hostEl.innerHTML = `
      <div class="thp-sdk-root">
        <div class="thp-sdk-tabs">
          <button type="button" class="thp-sdk-tab ${activeTab === "email" ? "is-active" : ""}" data-n4-tab="email">1. Email BLUF</button>
          <button type="button" class="thp-sdk-tab ${activeTab === "meeting" ? "is-active" : ""}" data-n4-tab="meeting">2. Họp & MoM</button>
          <button type="button" class="thp-sdk-tab ${activeTab === "kanban" ? "is-active" : ""}" data-n4-tab="kanban">3. Kanban (WIP≤2)</button>
          <button type="button" class="thp-sdk-tab ${activeTab === "forms" ? "is-active" : ""}" data-n4-tab="forms">4. Forms-to-Sheet</button>
        </div>
        <div class="thp-sdk-main">${pane}</div>
      </div>
    `;

    hostEl.querySelectorAll("[data-n4-tab]").forEach((b) => {
      b.addEventListener("click", () => {
        activeTab = b.getAttribute("data-n4-tab");
        renderNet04();
      });
    });

    hostEl.querySelector("[data-n4-email-ok]")?.addEventListener("click", () => {
      if (hostEl.querySelector("[data-n4-field]")?.value === "bcc") {
        if (!isMicro) markStep(0, "Đã cấu hình Email chuẩn BLUF, dùng BCC cho 25 đối tác + Filter + OOO.");
        else markMicro("Đã kiểm chứng Email BLUF & BCC.");
        onStatus?.("✓ Bước 1 đạt chuẩn BLUF & BCC.");
      } else {
        onStatus?.("Chú ý: Dùng BCC để tránh lộ danh sách 25 đối tác và chống bão Reply All.");
      }
    });

    hostEl.querySelector("[data-n4-meet-ok]")?.addEventListener("click", () => {
      if (!isMicro) markStep(1, "Đã lập Meeting Agenda 30p, Checklist chia sẻ 1 cửa sổ & MoM 4 cột.");
      else markMicro("Đã hoàn tất Agenda & MoM.");
      onStatus?.("✓ Bước 2 đạt chuẩn điều phối họp & MoM.");
    });

    hostEl.querySelectorAll("[data-k-move]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = Number(b.getAttribute("data-k-move"));
        const card = kanban.find((k) => k.id === id);
        if (!card) return;
        if (card.col === "todo") {
          const doingCnt = kanban.filter((k) => k.col === "doing").length;
          if (doingCnt >= 2) {
            onStatus?.("Vi phạm giới hạn WIP ≤ 2 tại cột Doing! Hãy hoàn thành 1 thẻ sang Done trước.");
            return;
          }
          card.col = "doing";
        } else if (card.col === "doing") {
          card.col = "done";
        }
        if (!isMicro) markStep(2, "Đã vận hành bảng Kanban 3 cột tuân thủ giới hạn WIP ≤ 2.");
        else markMicro("Đã cập nhật bảng Kanban WIP.");
        renderNet04();
      });
    });

    hostEl.querySelector("[data-n4-form-ok]")?.addEventListener("click", () => {
      if (!isMicro) markStep(3, "Đã kiểm thử luồng Forms-to-Sheet (Validation + Raw_Responses + TongHop_Clean).");
      else markMicro("Đã kiểm thử luồng Forms-to-Sheet.");
      onStatus?.("✓ Bước 4: Đã đổ 3 bản ghi hợp lệ từ Forms sang TongHop_Clean.");
    });
  }

  renderNet04();
  return {
    async resetSample() {
      activeTab = "email";
      renderNet04();
    },
    getGuideStepTarget(idx) {
      return { selector: hostEl, title: `Bước ${idx + 1}/4`, description: "Thực hành lần lượt 4 tab: Email BLUF, Họp & MoM, Kanban WIP≤2, Forms-to-Sheet.", side: "top", align: "center" };
    },
    onResize() {},
    destroy() {
      disposed = true;
    }
  };
}
