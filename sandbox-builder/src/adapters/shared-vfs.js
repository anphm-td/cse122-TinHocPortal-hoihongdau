import JSZip from "jszip";

/**
 * Shared in-memory Virtual File System (VFS) used by TH-OS02 (File Explorer) and TH-OS03 (Xterm.js CLI).
 */
export function createSharedVfs() {
  const root = {
    type: "dir",
    name: "HocTap_CSE122",
    children: {
      "01-bai-giang": {
        type: "dir",
        name: "01-bai-giang",
        children: {
          "chuong-02-he-dieu-hanh-2026-09-15-v01.pdf": {
            type: "file",
            content: "Tài liệu bài giảng Chương 2: Hệ điều hành & Tiến trình."
          },
          "de-cuong-on-tap.pdf.bat": {
            type: "file",
            malicious: true,
            content: "@echo off\nREM Tệp giả mạo đuôi kép (.pdf.bat) cần nhận diện và xóa!"
          }
        }
      },
      "02-thuc-hanh": {
        type: "dir",
        name: "02-thuc-hanh",
        children: {
          "Bao Cao Lab 01 Final.docx": {
            type: "file",
            needsRename: "bao-cao-lab-01-2026-09-18-v01.docx",
            content: "Báo cáo thực hành chưa chuẩn hóa kebab-case."
          },
          "system-01.log": {
            type: "file",
            content: "[INFO] Boot complete\n[WARN] Memory 78%\n[ERROR] Disk timeout on /dev/sda1"
          },
          "app-02.log": {
            type: "file",
            content: "[INFO] Service started\n[ERROR] Connection refused port 5432\n[INFO] Retry OK"
          },
          "auth-03.log": {
            type: "file",
            content: "[INFO] Login sv26100101\n[ERROR] Invalid token from 185.220.101.44"
          }
        }
      },
      "03-du-lieu": {
        type: "dir",
        name: "03-du-lieu",
        children: {
          "Bang Diem K26.xlsx": {
            type: "file",
            needsRename: "bang-diem-k26-2026-09-20-v01.xlsx",
            content: "Dữ liệu bảng điểm K26."
          }
        }
      },
      "04-nop-bai": {
        type: "dir",
        name: "04-nop-bai",
        children: {}
      }
    }
  };

  function splitPath(p) {
    return String(p || "")
      .replace(/\\/g, "/")
      .split("/")
      .filter((seg) => seg && seg !== ".");
  }

  function resolvePath(cwd, target) {
    const base = target && target.startsWith("/") ? [] : splitPath(cwd);
    for (const seg of splitPath(target || "")) {
      if (seg === "..") base.pop();
      else base.push(seg);
    }
    return "/" + base.join("/");
  }

  function getNode(absPath) {
    const parts = splitPath(absPath);
    let cur = root;
    for (const part of parts) {
      if (!cur || cur.type !== "dir" || !cur.children[part]) return null;
      cur = cur.children[part];
    }
    return cur;
  }

  function mkdir(absPath) {
    const parts = splitPath(absPath);
    let cur = root;
    for (const part of parts) {
      if (!cur.children[part]) {
        cur.children[part] = { type: "dir", name: part, children: {} };
      }
      cur = cur.children[part];
    }
    return cur;
  }

  function writeFile(absPath, content, append = false) {
    const parts = splitPath(absPath);
    const fname = parts.pop();
    if (!fname) return null;
    const dir = mkdir("/" + parts.join("/"));
    const prev = dir.children[fname]?.content || "";
    dir.children[fname] = {
      type: "file",
      content: append ? (prev ? prev + "\n" + content : content) : content
    };
    return dir.children[fname];
  }

  function removeNode(absPath) {
    const parts = splitPath(absPath);
    const name = parts.pop();
    const parent = getNode("/" + parts.join("/"));
    if (parent && parent.type === "dir" && parent.children[name]) {
      delete parent.children[name];
      return true;
    }
    return false;
  }

  function listAllFiles(node = root, prefix = "") {
    const out = [];
    if (node.type === "dir") {
      Object.entries(node.children).forEach(([k, v]) => {
        const p = prefix ? `${prefix}/${k}` : k;
        if (v.type === "file") out.push({ path: p, node: v });
        else out.push(...listAllFiles(v, p));
      });
    }
    return out;
  }

  async function exportZipBlob(zipName = "HocTap_CSE122.zip") {
    const zip = new JSZip();
    for (const f of listAllFiles(root, root.name)) {
      zip.file(f.path, f.node.content || "");
    }
    const blob = await zip.generateAsync({ type: "blob" });
    return { blob, zipName, fileCount: listAllFiles(root).length };
  }

  return {
    root,
    resolvePath,
    getNode,
    mkdir,
    writeFile,
    removeNode,
    listAllFiles,
    exportZipBlob
  };
}
