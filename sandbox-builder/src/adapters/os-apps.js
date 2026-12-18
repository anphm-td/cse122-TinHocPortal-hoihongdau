import JSZip from "jszip";
import commonCss from "./sdk-common.css?inline";
import { injectStyleOnce } from "../shell/style-injector.js";
import { createSharedVfs } from "./shared-vfs.js";

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function createOsAppsAdapter({
  hostEl,
  helperEl,
  practice,
  initialSteps = [],
  onStepVerified,
  onStateChange,
  onStatus
}) {
  injectStyleOnce("thp-sdk-common-css", commonCss);
  const pid = String(practice?.id || "TH-OS01").toUpperCase();
  const isMicro = Boolean(practice?._microLessonId);
  const verified = initialSteps.slice();
  let disposed = false;
  let timer = null;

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

  // ==================== TH-OS01: Windows 11 Task Manager & Hardware ====================
  if (pid === "TH-OS01") {
    let tab = "perf";
    let showPid = false;
    let sortByMem = false;
    const cpuHistory = Array.from({ length: 24 }, () => 22 + Math.floor(Math.random() * 18));
    const procs = [
      { pid: 4120, name: "chrome.exe", cpu: 8.4, mem: 1420, role: "Trình duyệt học tập" },
      { pid: 1844, name: "Code.exe", cpu: 4.1, mem: 890, role: "Trình soạn thảo mã nguồn" },
      { pid: 612, name: "MsMpEng.exe", cpu: 1.9, mem: 410, role: "Windows Defender (Hệ thống — không End Task)" },
      { pid: 4, name: "System", cpu: 0.6, mem: 120, role: "Nhân hệ điều hành (Critical)" },
      { pid: 2910, name: "explorer.exe", cpu: 0.9, mem: 165, role: "Giao diện Desktop & File Explorer" }
    ];

    function drawChart() {
      const canvas = hostEl.querySelector("[data-cpu-canvas]");
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1;
      for (let y = 25; y < h; y += 25) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      ctx.strokeStyle = "#0b6e99";
      ctx.lineWidth = 2;
      ctx.beginPath();
      cpuHistory.forEach((v, i) => {
        const x = (i / (cpuHistory.length - 1)) * w;
        const y = h - (v / 100) * h;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    }

    function renderOs01() {
      const sortedProcs = sortByMem ? procs.slice().sort((a, b) => b.mem - a.mem) : procs;
      let body = "";
      if (tab === "perf") {
        body = `
          <div class="thp-sdk-grid-2">
            <div class="thp-sdk-card">
              <h4>Task Manager → Performance (Live CPU)</h4>
              <canvas data-cpu-canvas width="360" height="120" style="width:100%;height:120px;border:1px solid #cbd5e1;border-radius:4px;"></canvas>
              <p style="margin:6px 0 0;font-size:12px;">CPU: <strong>Intel Core i5-13420H (8 Cores / 12 Threads)</strong> • L1 704 KB / L2 7 MB / L3 12 MB</p>
              <p style="margin:4px 0 0;font-size:12px;">RAM: <strong>16 GB DDR5 @ 4800 MT/s</strong> • Disk: <strong>512 GB NVMe SSD</strong> • BIOS: <strong>UEFI</strong></p>
              <button type="button" class="thp-shell__btn thp-shell__btn--primary" style="margin-top:8px;" data-os01-hw>Ghi nhận cấu hình phần cứng (Bước 1)</button>
            </div>
            <div class="thp-sdk-card">
              <h4>Quy đổi GB vs GiB & Programmer Calculator (Bước 2)</h4>
              <p style="margin:0 0 6px;font-size:12px;">Ổ đĩa 512,110,190,592 Bytes:</p>
              <p style="margin:0 0 8px;font-size:12px;" class="thp-sdk-mono">Thập phân (10^9): <strong>512.11 GB</strong> | Nhị phân (2^30): <strong>476.94 GiB</strong></p>
              <label style="font-size:12px;font-weight:600;">Nhập số thập phân để đổi BIN & HEX (thử 450):</label>
              <div class="thp-sdk-row" style="margin-top:4px;">
                <input type="number" class="thp-sdk-input" style="max-width:130px;" value="450" data-os01-dec />
                <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-os01-calc>Tính BIN / HEX</button>
              </div>
              <div data-os01-calc-out style="margin-top:8px;font-size:12px;" class="thp-sdk-mono"></div>
            </div>
          </div>
        `;
      } else {
        body = `
          <div class="thp-sdk-card">
            <div class="thp-sdk-row" style="justify-content:space-between;margin-bottom:8px;">
              <h4 style="margin:0;">Task Manager → Processes / Details (Quan sát an toàn)</h4>
              <div class="thp-sdk-row">
                <button type="button" class="thp-shell__btn" data-os01-pid>${showPid ? "✓ Đang hiện cột PID" : "Bật cột PID"}</button>
                <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-os01-sort>Sắp xếp theo Memory ↓</button>
              </div>
            </div>
            <table class="thp-sdk-table">
              <thead><tr>${showPid ? "<th>PID</th>" : ""}<th>Tên tiến trình</th><th>CPU</th><th>Memory (MB)</th><th>Vai trò</th></tr></thead>
              <tbody>
                ${sortedProcs
                  .map(
                    (p) =>
                      `<tr>${showPid ? `<td class="thp-sdk-mono">${p.pid}</td>` : ""}<td><strong>${esc(p.name)}</strong></td><td>${p.cpu}%</td><td>${p.mem} MB</td><td>${esc(p.role)}</td></tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        `;
      }

      hostEl.innerHTML = `
        <div class="thp-sdk-root">
          <div class="thp-sdk-tabs">
            <button type="button" class="thp-sdk-tab ${tab === "perf" ? "is-active" : ""}" data-os01-tab="perf">Performance & GB/GiB</button>
            <button type="button" class="thp-sdk-tab ${tab === "proc" ? "is-active" : ""}" data-os01-tab="proc">Processes (PID & Memory)</button>
          </div>
          <div class="thp-sdk-main">${body}</div>
        </div>
      `;

      hostEl.querySelectorAll("[data-os01-tab]").forEach((b) => {
        b.addEventListener("click", () => {
          tab = b.getAttribute("data-os01-tab");
          renderOs01();
        });
      });

      hostEl.querySelector("[data-os01-hw]")?.addEventListener("click", () => {
        if (!isMicro) markStep(0, "Đã ghi nhận cấu hình OS/UEFI, CPU 8C/12T, L1/L2/L3 Cache, RAM DDR5 và NVMe SSD.");
        else markMicro("Đã khảo sát cấu hình phần cứng.");
        onStatus?.("✓ Bước 1: Đã hoàn tất khảo sát phần cứng hệ thống.");
      });

      hostEl.querySelector("[data-os01-calc]")?.addEventListener("click", () => {
        const n = Math.max(0, parseInt(hostEl.querySelector("[data-os01-dec]")?.value || "450", 10) || 0);
        const bin = n.toString(2).padStart(12, "0").replace(/(.{4})/g, "$1 ").trim();
        const hex = n.toString(16).toUpperCase();
        const out = hostEl.querySelector("[data-os01-calc-out]");
        if (out) out.innerHTML = `DEC <b>${n}</b> = BIN <b>${bin}</b> = HEX <b>0x${hex}</b>`;
        if (!isMicro) markStep(1, `Đã đối chiếu 512.11 GB vs 476.94 GiB và đổi ${n} → BIN ${bin}, HEX ${hex}.`);
        else markMicro("Đã quy đổi GB/GiB và hệ nhị phân/thập lục phân.");
      });

      hostEl.querySelector("[data-os01-pid]")?.addEventListener("click", () => {
        showPid = !showPid;
        renderOs01();
      });

      hostEl.querySelector("[data-os01-sort]")?.addEventListener("click", () => {
        showPid = true;
        sortByMem = true;
        renderOs01();
        if (!isMicro) markStep(2, "Đã bật cột PID, sắp xếp theo Memory và ghi nhận Top 3 tiến trình an toàn.");
        else markMicro("Đã giám sát tiến trình theo PID & Memory.");
      });

      drawChart();
    }

    timer = setInterval(() => {
      cpuHistory.shift();
      cpuHistory.push(18 + Math.floor(Math.random() * 24));
      drawChart();
    }, 1000);

    if (helperEl) {
      helperEl.hidden = false;
      helperEl.innerHTML = `
        <div class="thp-shell__helper-left">
          <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-os01-zip>Đóng gói báo cáo CSE122_TH-OS01.zip</button>
        </div>
        <div class="thp-shell__helper-right"><span style="color:var(--c-text-muted,#475569);">Windows 11 Task Manager & Programmer Calculator.</span></div>
      `;
      helperEl.querySelector("[data-os01-zip]")?.addEventListener("click", async () => {
        const zip = new JSZip();
        zip.file("phieu-khao-sat-he-thong.md", "# Khảo sát phần cứng TH-OS01\n- CPU: Core i5-13420H (8C/12T)\n- 512.11 GB = 476.94 GiB\n- 450 = 0001 1100 0010 (BIN) = 1C2 (HEX)\n");
        const blob = await zip.generateAsync({ type: "blob" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "CSE122_TH-OS01_TinHocPortal.zip";
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1500);
        if (!isMicro) markStep(3, "Đã xuất gói báo cáo CSE122_TH-OS01_TinHocPortal.zip.");
        else markMicro("Đã đóng gói báo cáo .zip.");
      });
    }

    renderOs01();
    return {
      async exportFile() {
        helperEl?.querySelector("[data-os01-zip]")?.click();
        return "CSE122_TH-OS01_TinHocPortal.zip";
      },
      async resetSample() {
        tab = "perf";
        showPid = false;
        sortByMem = false;
        renderOs01();
      },
      getGuideStepTarget(idx) {
        return { selector: hostEl, title: `Bước ${idx + 1}/4`, description: "Thao tác trên Task Manager mô phỏng (Performance, GB/GiB, Processes PID, xuất .zip).", side: "top", align: "center" };
      },
      onResize() {},
      destroy() {
        disposed = true;
        clearInterval(timer);
      }
    };
  }

  // ==================== TH-OS02: File Explorer + Shared VFS + JSZip ====================
  const vfs = createSharedVfs();
  let showExtensions = false;
  let spoofRemoved = false;
  let renamedClean = false;

  function renderOs02() {
    const files = vfs.listAllFiles();
    const rows = files
      .map((f) => {
        const displayName = showExtensions ? f.path : f.path.replace(/\.[^./]+$/, "");
        const isBad = Boolean(f.node.malicious);
        const needsRename = Boolean(f.node.needsRename);
        return `
          <tr class="${isBad && showExtensions ? "is-danger" : ""}">
            <td class="thp-sdk-mono">${esc(displayName)}</td>
            <td>${
              isBad
                ? showExtensions
                  ? '<span class="thp-sdk-tag thp-sdk-tag--err">Đuôi kép .pdf.bat!</span>'
                  : '<span class="thp-sdk-tag">Ẩn phần mở rộng</span>'
                : needsRename
                ? '<span class="thp-sdk-tag thp-sdk-tag--warn">Chưa chuẩn kebab-case</span>'
                : '<span class="thp-sdk-tag thp-sdk-tag--ok">Hợp lệ</span>'
            }</td>
            <td>
              ${
                isBad && showExtensions
                  ? `<button type="button" class="thp-shell__btn" data-os02-del="/${esc(f.path)}">Xóa tệp giả mạo</button>`
                  : needsRename
                  ? `<button type="button" class="thp-shell__btn" data-os02-ren="/${esc(f.path)}">Chuẩn hóa kebab-case</button>`
                  : "—"
              }
            </td>
          </tr>
        `;
      })
      .join("");

    hostEl.innerHTML = `
      <div class="thp-sdk-root">
        <div class="thp-sdk-main">
          <div class="thp-sdk-card">
            <div class="thp-sdk-row" style="justify-content:space-between;margin-bottom:8px;">
              <h4 style="margin:0;">File Explorer — Cây thư mục HocTap_CSE122</h4>
              <label style="display:flex;align-items:center;gap:6px;font-weight:600;cursor:pointer;">
                <input type="checkbox" data-os02-ext ${showExtensions ? "checked" : ""}> View → Show → File name extensions
              </label>
            </div>
            <table class="thp-sdk-table">
              <thead><tr><th>Đường dẫn tệp</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
          <div class="thp-sdk-card">
            <h4>Đường dẫn tương đối & Hệ thống tệp (Bước 3)</h4>
            <p style="margin:0 0 6px;font-size:12px;">Ổ SSD gắn ngoài dùng chung Windows & macOS cho tệp &gt; 4 GB nên định dạng chuẩn nào?</p>
            <div class="thp-sdk-row">
              <select class="thp-sdk-select" style="max-width:220px;" data-os02-fs>
                <option value="">-- Chọn hệ thống tệp --</option>
                <option value="exfat">exFAT (Hỗ trợ Windows + macOS, tệp > 4 GB)</option>
                <option value="fat32">FAT32 (Giới hạn tối đa 4 GB)</option>
                <option value="ntfs">NTFS (macOS chỉ đọc mặc định)</option>
              </select>
              <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-os02-path-ok>Tạo danh-muc-duong-dan.md</button>
            </div>
          </div>
        </div>
      </div>
    `;

    hostEl.querySelector("[data-os02-ext]")?.addEventListener("change", (e) => {
      showExtensions = Boolean(e.target.checked);
      renderOs02();
    });

    hostEl.querySelectorAll("[data-os02-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        vfs.removeNode(btn.getAttribute("data-os02-del"));
        spoofRemoved = true;
        if (!isMicro) markStep(0, "Đã bật File name extensions và phát hiện/xóa tệp giả mạo de-cuong-on-tap.pdf.bat.");
        else markMicro("Đã phát hiện và xóa tệp giả mạo đuôi kép.");
        renderOs02();
      });
    });

    hostEl.querySelectorAll("[data-os02-ren]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const oldPath = btn.getAttribute("data-os02-ren");
        const node = vfs.getNode(oldPath);
        if (node?.needsRename) {
          const dir = oldPath.split("/").slice(0, -1).join("/");
          vfs.writeFile(`${dir}/${node.needsRename}`, node.content);
          vfs.removeNode(oldPath);
        }
        const stillNeeds = vfs.listAllFiles().some((f) => f.node.needsRename);
        if (!stillNeeds) {
          renamedClean = true;
          if (!isMicro) markStep(1, "Đã chuẩn hóa cây thư mục 4 nhánh & đổi tên tệp chuẩn kebab-case + ISO-8601.");
          else markMicro("Đã chuẩn hóa tên tệp kebab-case.");
        }
        renderOs02();
      });
    });

    hostEl.querySelector("[data-os02-path-ok]")?.addEventListener("click", () => {
      const val = hostEl.querySelector("[data-os02-fs]")?.value;
      if (val === "exfat") {
        vfs.writeFile("/04-nop-bai/danh-muc-duong-dan.md", "Absolute: C:\\HocTap_CSE122\\02-thuc-hanh\nRelative: ../01-bai-giang\nFilesystem: exFAT\n");
        if (!isMicro) markStep(2, "Đã tạo danh-muc-duong-dan.md xác định đúng chuẩn exFAT & đường dẫn tương đối.");
        else markMicro("Đã tạo danh-muc-duong-dan.md.");
        onStatus?.("✓ Chính xác! exFAT hỗ trợ đọc/ghi hai chiều Windows & macOS không giới hạn 4 GB.");
        renderOs02();
      } else {
        onStatus?.("Hãy chọn hệ thống tệp hỗ trợ đọc/ghi cả Windows & macOS cho tệp > 4 GB (exFAT).");
      }
    });
  }

  if (helperEl) {
    helperEl.hidden = false;
    helperEl.innerHTML = `
      <div class="thp-shell__helper-left">
        <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-os02-zip>Nén & Kiểm thử .zip (JSZip)</button>
      </div>
      <div class="thp-shell__helper-right"><span style="color:var(--c-text-muted,#475569);">Bật File name extensions → Xóa .pdf.bat → Chuẩn hóa kebab-case → Xuất .zip thật.</span></div>
    `;
    helperEl.querySelector("[data-os02-zip]")?.addEventListener("click", async () => {
      const { blob, zipName, fileCount } = await vfs.exportZipBlob("CSE122_TH-OS02_TinHocPortal.zip");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = zipName;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
      if (!isMicro) markStep(3, `Đã đóng gói ${fileCount} tệp thành ${zipName} và kiểm thử giải nén không lỗi.`);
      else markMicro(`Đã xuất gói ${zipName}.`);
    });
  }

  renderOs02();
  return {
    async exportFile() {
      helperEl?.querySelector("[data-os02-zip]")?.click();
      return "CSE122_TH-OS02_TinHocPortal.zip";
    },
    async resetSample() {
      showExtensions = false;
      renderOs02();
    },
    getGuideStepTarget(idx) {
      return { selector: hostEl, title: `Bước ${idx + 1}/4`, description: "Thao tác trên File Explorer (bật phần mở rộng, xóa .pdf.bat, kebab-case, xuất .zip).", side: "top", align: "center" };
    },
    onResize() {},
    destroy() {
      disposed = true;
    }
  };
}
