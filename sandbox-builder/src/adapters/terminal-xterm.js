import { Terminal } from "@xterm/xterm";
import { FitAddon } from "@xterm/addon-fit";
import xtermCss from "@xterm/xterm/css/xterm.css?inline";
import commonCss from "./sdk-common.css?inline";
import { injectStyleOnce } from "../shell/style-injector.js";
import { createSharedVfs } from "./shared-vfs.js";

const CLI_GUIDES = {
  "TH-OS03": [
    {
      target: '[data-guide-id="xterm-host"]',
      title: "Bước 1/4: Điều hướng thư mục (pwd, ls/dir, cd, mkdir)",
      description: "Gõ trực tiếp trên Terminal Xterm.js: pwd, ls, cd 02-thuc-hanh, mkdir logs-backup (hỗ trợ Tab & mũi tên Lên/Xuống)."
    },
    {
      target: '[data-guide-id="xterm-host"]',
      title: "Bước 2/4: Lọc tệp bằng Wildcard (*.log)",
      description: "Chạy lệnh ls *.log hoặc dir *.log trong thư mục 02-thuc-hanh để liệt kê 3 tệp nhật ký."
    },
    {
      target: '[data-guide-id="xterm-host"]',
      title: "Bước 3/4: Pipe (|) & Redirect (> / >>)",
      description: "Chạy lệnh: cat system-01.log | grep ERROR > errors.txt (hoặc >>) để lọc dòng lỗi ra tệp báo cáo."
    },
    {
      target: '[data-guide-id="xterm-host"]',
      title: "Bước 4/4: Nén gói bằng Compress-Archive (.zip)",
      description: "Chạy Compress-Archive để đóng gói cây thư mục thành tệp .zip thật (JSZip)."
    }
  ],
  "TH-NET01": [
    {
      target: '[data-guide-id="xterm-host"]',
      title: "Bước 1/4: Kiểm tra IP & Gateway (ipconfig /all)",
      description: "Chạy ipconfig /all để xem IPv4, Subnet Mask, Default Gateway và DNS Server."
    },
    {
      target: '[data-guide-id="xterm-host"]',
      title: "Bước 2/4: Đo độ trễ & mất gói (ping -n 10 8.8.8.8)",
      description: "Chạy ping -n 10 8.8.8.8 để kiểm tra 0% packet loss và độ trễ trung bình RTT."
    },
    {
      target: '[data-guide-id="xterm-host"]',
      title: "Bước 3/4: Phân giải tên miền (nslookup)",
      description: "Chạy nslookup wikipedia.org (hoặc curl -I https://example.com) để kiểm tra bản ghi DNS A/AAAA."
    },
    {
      target: '[data-guide-id="xterm-host"]',
      title: "Bước 4/4: Truy vết tuyến đường (tracert -d 8.8.8.8)",
      description: "Chạy tracert -d 8.8.8.8 để quan sát các chặng Hop từ Router nội bộ qua ISP đến Google DNS."
    }
  ]
};

export async function createTerminalXtermAdapter({
  hostEl,
  helperEl,
  practice,
  initialSteps = [],
  onStepVerified,
  onStateChange,
  onStatus
}) {
  injectStyleOnce("thp-xterm-css", xtermCss);
  injectStyleOnce("thp-sdk-common-css", commonCss);

  const pid = String(practice?.id || "TH-OS03").toUpperCase();
  const isNet = pid === "TH-NET01";
  const isMicro = Boolean(practice?._microLessonId);
  const verified = initialSteps.slice();
  const vfs = createSharedVfs();
  let cwd = "/";
  let disposed = false;

  const history = [];
  let histIdx = -1;
  let lineBuf = "";

  const uid = `xterm-${Date.now()}`;
  hostEl.innerHTML = `
    <div class="thp-sdk-root" style="background:#0b1220;padding:8px;">
      <div id="${uid}" data-guide-id="xterm-host" style="flex:1 1 auto;min-height:420px;width:100%;"></div>
    </div>
  `;

  const termEl = hostEl.querySelector(`#${uid}`);
  const term = new Terminal({
    cursorBlink: true,
    fontFamily: '"Roboto Mono", Consolas, "Courier New", monospace',
    fontSize: 13.5,
    theme: {
      background: "#0b1220",
      foreground: "#e2e8f0",
      cursor: "#38bdf8",
      green: "#4ade80",
      yellow: "#facc15",
      red: "#f87171",
      cyan: "#38bdf8"
    }
  });
  const fitAddon = new FitAddon();
  term.loadAddon(fitAddon);
  term.open(termEl);
  setTimeout(() => {
    try {
      fitAddon.fit();
    } catch (_) {}
  }, 60);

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

  function promptStr() {
    const p = isNet ? "PS C:\\NetLab>" : `PS C:\\HocTap_CSE122${cwd === "/" ? "" : cwd.replace(/\//g, "\\")}>`;
    return `\x1b[36m${p}\x1b[0m `;
  }

  function writePrompt() {
    term.write(promptStr());
  }

  async function runCommand(rawCmd) {
    const cmd = rawCmd.trim();
    if (!cmd) return;
    history.push(cmd);
    histIdx = history.length;

    if (cmd === "clear" || cmd === "cls") {
      term.clear();
      return;
    }

    if (cmd === "help") {
      if (isNet) {
        term.writeln("\x1b[33mLệnh hỗ trợ (TH-NET01):\x1b[0m ipconfig /all | ping -n 10 8.8.8.8 | nslookup wikipedia.org | tracert -d 8.8.8.8 | curl -I https://example.com | clear");
      } else {
        term.writeln("\x1b[33mLệnh hỗ trợ (TH-OS03):\x1b[0m pwd | ls / dir | cd <dir> | mkdir <dir> | cat <file> | ls *.log | cat <file> | grep ERROR > errors.txt | Compress-Archive | clear");
      }
      return;
    }

    // ---- Network Diagnostics (TH-NET01) ----
    if (/^ipconfig/i.test(cmd)) {
      term.writeln("\x1b[32mWindows IP Configuration — Ethernet adapter Lab-CSE122:\x1b[0m");
      term.writeln("   Physical Address. . . . . . . . . : 4C-ED-FB-92-1A-08");
      term.writeln("   IPv4 Address. . . . . . . . . . . : 192.168.10.42 (Preferred)");
      term.writeln("   Subnet Mask . . . . . . . . . . . : 255.255.255.0 (/24)");
      term.writeln("   Default Gateway . . . . . . . . . : 192.168.10.1");
      term.writeln("   DNS Servers . . . . . . . . . . . : 8.8.8.8, 1.1.1.1");
      if (isNet && !isMicro) markStep(0, "Đã chạy ipconfig /all và thu thập IPv4, Subnet Mask, Gateway & DNS.");
      else markMicro("Đã chạy lệnh ipconfig /all.");
      return;
    }

    if (/^ping\b/i.test(cmd)) {
      const target = cmd.split(/\s+/).pop() || "8.8.8.8";
      term.writeln(`Pinging ${target} with 32 bytes of data:`);
      for (let i = 1; i <= 4; i++) {
        term.writeln(`Reply from ${target}: bytes=32 time=${12 + i}ms TTL=117`);
      }
      term.writeln(`\x1b[32mPing statistics for ${target}: Sent = 10, Received = 10, Lost = 0 (0% loss), Average = 14ms\x1b[0m`);
      if (isNet && !isMicro) markStep(1, `Đã chạy ping kiểm thử ${target} (0% loss, Avg RTT 14ms).`);
      else markMicro(`Đã chạy ping tới ${target}.`);
      return;
    }

    if (/^nslookup\b/i.test(cmd)) {
      const host = cmd.split(/\s+/)[1] || "wikipedia.org";
      term.writeln("Server:  dns.google");
      term.writeln("Address:  8.8.8.8\n");
      term.writeln(`Non-authoritative answer:\nName:    ${host}\nAddresses:  2001:df2:e500:ed1a::1\n            103.102.166.224`);
      if (isNet && !isMicro) markStep(2, `Đã phân giải tên miền ${host} bằng nslookup.`);
      else markMicro(`Đã chạy nslookup ${host}.`);
      return;
    }

    if (/^(tracert|traceroute)\b/i.test(cmd)) {
      term.writeln("Tracing route to 8.8.8.8 over a maximum of 30 hops:");
      term.writeln("  1     1 ms     1 ms     1 ms  192.168.10.1   [Local Router]");
      term.writeln("  2     5 ms     4 ms     5 ms  100.64.0.1     [ISP Gateway]");
      term.writeln("  3    11 ms    10 ms    11 ms  203.162.4.190  [VNPT Core]");
      term.writeln("  4    14 ms    13 ms    14 ms  8.8.8.8        [dns.google]");
      term.writeln("\x1b[32mTrace complete.\x1b[0m");
      if (isNet && !isMicro) markStep(3, "Đã chạy tracert -d 8.8.8.8 và quan sát đủ 4 chặng Hop.");
      else markMicro("Đã chạy tracert -d 8.8.8.8.");
      return;
    }

    if (/^curl\b/i.test(cmd)) {
      term.writeln("HTTP/2 200");
      term.writeln("content-type: text/html; charset=UTF-8");
      term.writeln("cache-control: max-age=604800");
      term.writeln("strict-transport-security: max-age=31536000");
      if (isNet && !isMicro) markStep(2, "Đã kiểm tra HTTP Response Header bằng curl -I.");
      else markMicro("Đã chạy curl -I.");
      return;
    }

    // ---- File System CLI (TH-OS03) ----
    // Handle redirect > or >> and optional pipe |
    const redirMatch = cmd.match(/^(.+?)\s*(>>|>)\s*(\S+)$/);
    const effectiveCmd = redirMatch ? redirMatch[1].trim() : cmd;
    const redirOp = redirMatch ? redirMatch[2] : null;
    const redirFile = redirMatch ? redirMatch[3] : null;

    const pipeParts = effectiveCmd.split("|").map((p) => p.trim());
    let outputLines = [];

    for (let pIdx = 0; pIdx < pipeParts.length; pIdx++) {
      const part = pipeParts[pIdx];
      const args = part.split(/\s+/);
      const bin = args[0].toLowerCase();

      if (pIdx === 0) {
        if (bin === "pwd") {
          outputLines = [`C:\\HocTap_CSE122${cwd === "/" ? "" : cwd.replace(/\//g, "\\")}`];
          if (!isNet && !isMicro) markStep(0, "Đã điều hướng & kiểm tra thư mục hiện hành (pwd).");
        } else if (bin === "cd") {
          const target = args[1] || "/";
          const next = vfs.resolvePath(cwd, target);
          const node = vfs.getNode(next);
          if (node && node.type === "dir") {
            cwd = next;
            if (!isNet && !isMicro) markStep(0, `Đã di chuyển vào thư mục ${cwd}.`);
          } else {
            outputLines = [`\x1b[31mcd: Không tìm thấy thư mục '${target}'\x1b[0m`];
          }
        } else if (bin === "mkdir") {
          const target = args[1];
          if (!target) {
            outputLines = ["\x1b[31mCú pháp: mkdir <ten-thu-muc>\x1b[0m"];
          } else {
            const abs = vfs.resolvePath(cwd, target);
            vfs.mkdir(abs);
            outputLines = [`\x1b[32mĐã tạo thư mục ${abs}\x1b[0m`];
            if (!isNet && !isMicro) markStep(0, `Đã tạo thư mục mới ${abs} bằng mkdir.`);
            else markMicro(`Đã tạo thư mục ${abs}.`);
          }
        } else if (bin === "ls" || bin === "dir") {
          const pattern = args[1] || "";
          const dirNode = vfs.getNode(cwd);
          const names = Object.keys(dirNode?.children || {});
          if (pattern.includes("*")) {
            const re = new RegExp("^" + pattern.replace(/\./g, "\\.").replace(/\*/g, ".*") + "$", "i");
            const matched = names.filter((n) => re.test(n));
            outputLines = matched.length ? matched : [`Không có tệp khớp mẫu ${pattern}`];
            if (!isNet && !isMicro && matched.length) {
              markStep(1, `Đã lọc tệp bằng wildcard '${pattern}' (${matched.length} kết quả).`);
            } else if (matched.length) {
              markMicro(`Đã lọc tệp wildcard ${pattern}.`);
            }
          } else {
            outputLines = names.map((n) => (dirNode.children[n].type === "dir" ? `\x1b[34m${n}/\x1b[0m` : n));
            if (!isNet && !isMicro) markStep(0, "Đã liệt kê cây thư mục bằng ls/dir.");
          }
        } else if (bin === "cat" || bin === "type") {
          const target = args[1];
          const node = target ? vfs.getNode(vfs.resolvePath(cwd, target)) : null;
          if (node && node.type === "file") {
            outputLines = String(node.content || "").split("\n");
          } else {
            outputLines = [`\x1b[31mKhông tìm thấy tệp '${target || ""}'\x1b[0m`];
          }
        } else if (bin === "compress-archive" || bin === "zip") {
          const { blob, zipName, fileCount } = await vfs.exportZipBlob(`CSE122_${pid}_Archive.zip`);
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = zipName;
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 1500);
          outputLines = [`\x1b[32m✓ Đã nén thành công ${fileCount} tệp vào ${zipName} (JSZip).\x1b[0m`];
          if (!isNet && !isMicro) markStep(3, `Đã đóng gói ${fileCount} tệp bằng Compress-Archive (${zipName}).`);
          else markMicro(`Đã nén gói ${zipName}.`);
        } else {
          outputLines = [`\x1b[31mLệnh không hợp lệ: '${bin}'. Gõ 'help' để xem danh sách lệnh.\x1b[0m`];
        }
      } else if (bin === "grep" || bin === "findstr" || bin === "select-string") {
        const needle = (args[1] || "").replace(/^["']|["']$/g, "");
        outputLines = outputLines.filter((l) => l.toLowerCase().includes(needle.toLowerCase()));
        if (!isNet && !isMicro) {
          markStep(2, `Đã dùng Pipe (|) lọc '${needle}' (${outputLines.length} dòng).`);
        } else {
          markMicro("Đã thực thi đường ống Pipe (|).");
        }
      }
    }

    if (redirOp && redirFile) {
      const targetAbs = vfs.resolvePath(cwd, redirFile);
      vfs.writeFile(targetAbs, outputLines.join("\n"), redirOp === ">>");
      term.writeln(`\x1b[32m✓ Đã ghi (${redirOp}) ${outputLines.length} dòng vào ${targetAbs}\x1b[0m`);
      if (!isNet && !isMicro) {
        markStep(2, `Đã dùng Pipe/Redirect (${redirOp}) xuất kết quả ra ${targetAbs}.`);
      } else {
        markMicro(`Đã chuyển hướng kết quả vào ${targetAbs}.`);
      }
    } else {
      outputLines.forEach((l) => term.writeln(l));
    }
  }

  term.writeln(
    isNet
      ? "\x1b[1;36mTinHocPortal Network Diagnostics CLI (Xterm.js) — TH-NET01\x1b[0m"
      : "\x1b[1;36mTinHocPortal PowerShell / Bash CLI (Xterm.js + Shared VFS) — TH-OS03\x1b[0m"
  );
  term.writeln("Gõ \x1b[33mhelp\x1b[0m để xem các lệnh hỗ trợ, hoặc bấm nút lệnh nhanh ở thanh trên.\r\n");
  writePrompt();

  term.onData(async (data) => {
    if (data === "\r") {
      term.write("\r\n");
      const toRun = lineBuf;
      lineBuf = "";
      await runCommand(toRun);
      writePrompt();
    } else if (data === "\u007F") {
      if (lineBuf.length > 0) {
        lineBuf = lineBuf.slice(0, -1);
        term.write("\b \b");
      }
    } else if (data === "\x1b[A") {
      if (histIdx > 0) {
        histIdx--;
        term.write("\r\x1b[K" + promptStr() + history[histIdx]);
        lineBuf = history[histIdx];
      }
    } else if (data === "\x1b[B") {
      if (histIdx < history.length - 1) {
        histIdx++;
        term.write("\r\x1b[K" + promptStr() + history[histIdx]);
        lineBuf = history[histIdx];
      } else {
        histIdx = history.length;
        term.write("\r\x1b[K" + promptStr());
        lineBuf = "";
      }
    } else if (data === "\t") {
      const dirNode = vfs.getNode(cwd);
      const tokens = lineBuf.split(" ");
      const last = tokens[tokens.length - 1] || "";
      const match = Object.keys(dirNode?.children || {}).find((n) => n.startsWith(last));
      if (match) {
        const add = match.slice(last.length);
        lineBuf += add;
        term.write(add);
      }
    } else if (data >= " ") {
      lineBuf += data;
      term.write(data);
    }
  });

  if (helperEl) {
    helperEl.hidden = false;
    const quickCmds = isNet
      ? [
          { label: "ipconfig /all", cmd: "ipconfig /all" },
          { label: "ping -n 10 8.8.8.8", cmd: "ping -n 10 8.8.8.8" },
          { label: "nslookup wikipedia.org", cmd: "nslookup wikipedia.org" },
          { label: "tracert -d 8.8.8.8", cmd: "tracert -d 8.8.8.8" }
        ]
      : [
          { label: "cd 02-thuc-hanh", cmd: "cd 02-thuc-hanh" },
          { label: "ls *.log", cmd: "ls *.log" },
          { label: "cat system-01.log | grep ERROR > errors.txt", cmd: "cat system-01.log | grep ERROR > errors.txt" },
          { label: "Compress-Archive (.zip)", cmd: "Compress-Archive" }
        ];

    helperEl.innerHTML = `
      <div class="thp-shell__helper-left">
        ${quickCmds
          .map(
            (q, i) =>
              `<button type="button" class="thp-shell__btn${i === 0 ? " thp-shell__btn--primary" : ""}" data-cli-run="${q.cmd.replace(/"/g, "&quot;")}">${q.label}</button>`
          )
          .join("")}
      </div>
      <div class="thp-shell__helper-right">
        <span style="color:var(--c-text-muted,#475569);">Gõ lệnh trực tiếp vào Terminal Xterm.js (Tab hoàn tất, ↑/↓ lịch sử).</span>
      </div>
    `;

    helperEl.querySelectorAll("[data-cli-run]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const c = btn.getAttribute("data-cli-run") || "";
        term.write(c + "\r\n");
        await runCommand(c);
        writePrompt();
        term.focus();
      });
    });
  }

  onStatus?.(`Đã khởi động Xterm.js Terminal cho ${pid}.`);

  return {
    async exportFile() {
      const { blob, zipName } = await vfs.exportZipBlob(`CSE122_${pid}_TinHocPortal.zip`);
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = zipName;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
      return zipName;
    },
    async resetSample() {
      cwd = "/";
      term.clear();
      writePrompt();
    },
    getGuideStepTarget(stepIdx, rootEl) {
      const list = CLI_GUIDES[pid] || CLI_GUIDES["TH-OS03"];
      const item = list[stepIdx] || list[0];
      return {
        selector: rootEl.querySelector(item.target) || hostEl,
        title: item.title,
        description: item.description,
        side: "top",
        align: "center"
      };
    },
    onResize() {
      try {
        fitAddon.fit();
      } catch (_) {}
    },
    destroy() {
      disposed = true;
      try {
        term.dispose();
      } catch (_) {}
    }
  };
}
