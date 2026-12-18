/**
 * Sample file loader for TinHocPortal (assets/samples/).
 * Works seamlessly from both root (index.html) and /pages/*.html, locally or on GitHub Pages.
 */

export function resolveSamplesBase() {
  if (typeof window === "undefined") return "../assets/samples/";
  const path = window.location.pathname || "";
  return /\/pages\/[^/]*$/.test(path) ? "../assets/samples/" : "assets/samples/";
}

export async function fetchSampleText(fileName) {
  const url = resolveSamplesBase() + encodeURIComponent(fileName);
  const res = await fetch(url, { cache: "no-cache" });
  if (!res.ok) {
    throw new Error(`Không tải được tệp mẫu ${fileName} (HTTP ${res.status})`);
  }
  const text = await res.text();
  return text.replace(/^\uFEFF/, "");
}

export async function fetchSampleBlob(fileName, mimeType) {
  const url = resolveSamplesBase() + encodeURIComponent(fileName);
  const res = await fetch(url, { cache: "no-cache" });
  if (!res.ok) {
    throw new Error(`Không tải được tệp mẫu ${fileName} (HTTP ${res.status})`);
  }
  const buf = await res.arrayBuffer();
  const type =
    mimeType ||
    (fileName.endsWith(".docx")
      ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      : "application/octet-stream");
  return new File([buf], fileName, { type });
}

/**
 * RFC-4180 compliant CSV parser (preserves quoted fields, Vietnamese UTF-8, and embedded commas).
 */
export function parseCsv(csvText) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  const text = String(csvText || "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  // Drop trailing purely empty row
  while (rows.length && rows[rows.length - 1].every((c) => c === "")) {
    rows.pop();
  }
  return rows;
}
