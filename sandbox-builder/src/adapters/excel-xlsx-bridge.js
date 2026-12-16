import * as XLSX from "xlsx";

/**
 * Converts a 2D array of values/formulas into Univer's cellData map.
 * Cells starting with "=" are stored as real Univer formulas (`f`).
 */
export function aoaToUniverCellData(aoa, headerStyleId = "thp_hdr") {
  const cellData = {};
  for (let r = 0; r < aoa.length; r++) {
    const row = aoa[r];
    if (!row) continue;
    const rowObj = {};
    for (let c = 0; c < row.length; c++) {
      const raw = row[c];
      if (raw === undefined || raw === null || raw === "") continue;
      const cell = {};
      if (typeof raw === "object" && raw !== null && ("v" in raw || "f" in raw || "s" in raw)) {
        Object.assign(cell, raw);
      } else if (typeof raw === "string" && raw.startsWith("=")) {
        cell.f = raw;
      } else if (typeof raw === "number" && !Number.isNaN(raw)) {
        cell.v = raw;
      } else {
        const trimmed = String(raw);
        // Only coerce clean numeric strings (preserve IDs/codes/leading zeros/dirty text)
        if (/^-?\d+(\.\d+)?$/.test(trimmed) && !/^0\d+/.test(trimmed)) {
          cell.v = Number(trimmed);
        } else {
          cell.v = trimmed;
        }
      }
      if (r === 0 && headerStyleId && !cell.s) {
        cell.s = headerStyleId;
      }
      rowObj[c] = cell;
    }
    if (Object.keys(rowObj).length) {
      cellData[r] = rowObj;
    }
  }
  return cellData;
}

/**
 * Default visual style dictionary for clean Excel-like workbook headers and highlights.
 */
export function getDefaultUniverStyles() {
  return {
    thp_title: {
      bl: 1,
      fs: 13,
      cl: { rgb: "#0B6E99" }
    },
    thp_hdr: {
      bl: 1,
      fs: 11,
      bg: { rgb: "#E8F4FA" },
      cl: { rgb: "#0F172A" }
    },
    thp_param: {
      bl: 1,
      fs: 11,
      bg: { rgb: "#FEF3C7" },
      cl: { rgb: "#92400E" }
    },
    thp_total: {
      bl: 1,
      fs: 11,
      bg: { rgb: "#DCFCE7" },
      cl: { rgb: "#14532D" }
    }
  };
}

/**
 * Parses an uploaded .xlsx / .xls / .csv File into a Univer workbook snapshot.
 */
export async function importFileToUniverSnapshot(file) {
  const buf = await file.arrayBuffer();
  const wb = XLSX.read(buf, { type: "array", cellFormula: true });
  const sheetOrder = [];
  const sheets = {};

  wb.SheetNames.forEach((name, idx) => {
    const ws = wb.Sheets[name];
    const sheetId = `sheet_imp_${idx}`;
    sheetOrder.push(sheetId);

    const ref = ws["!ref"];
    const cellData = {};
    let maxR = 25;
    let maxC = 14;

    if (ref) {
      const range = XLSX.utils.decode_range(ref);
      maxR = Math.max(range.e.r + 15, 35);
      maxC = Math.max(range.e.c + 6, 16);
      for (let r = range.s.r; r <= range.e.r; r++) {
        for (let c = range.s.c; c <= range.e.c; c++) {
          const addr = XLSX.utils.encode_cell({ r, c });
          const cellObj = ws[addr];
          if (!cellObj) continue;
          if (!cellData[r]) cellData[r] = {};
          const uCell = {};
          if (cellObj.f) {
            uCell.f = cellObj.f.startsWith("=") ? cellObj.f : `=${cellObj.f}`;
          }
          if (cellObj.v !== undefined) {
            uCell.v = cellObj.v;
          }
          if (r === 0) uCell.s = "thp_hdr";
          cellData[r][c] = uCell;
        }
      }
    }

    sheets[sheetId] = {
      id: sheetId,
      name: name || `Sheet${idx + 1}`,
      rowCount: maxR,
      columnCount: maxC,
      cellData
    };
  });

  return {
    id: `wb_imp_${Date.now()}`,
    name: file.name.replace(/\.[^.]+$/, ""),
    styles: getDefaultUniverStyles(),
    sheetOrder,
    sheets
  };
}

/**
 * Exports a Univer workbook snapshot (preserving both evaluated values AND formulas) to a real .xlsx file.
 */
export function exportUniverSnapshotToXlsx(snapshot, fileName = "TinHocPortal_Excel.xlsx") {
  const wb = XLSX.utils.book_new();
  const order = Array.isArray(snapshot?.sheetOrder)
    ? snapshot.sheetOrder
    : Object.keys(snapshot?.sheets || {});

  order.forEach((sid, idx) => {
    const sh = snapshot?.sheets?.[sid];
    if (!sh) return;
    const cellData = sh.cellData || {};
    const ws = {};
    let maxR = 0;
    let maxC = 0;
    let hasAny = false;

    Object.keys(cellData).forEach((rKey) => {
      const r = Number(rKey);
      const row = cellData[rKey];
      if (!row || Number.isNaN(r)) return;
      Object.keys(row).forEach((cKey) => {
        const c = Number(cKey);
        const cell = row[cKey];
        if (!cell || Number.isNaN(c)) return;
        const val = cell.v;
        const formula = cell.f;
        if (val === undefined && val !== 0 && !formula) return;

        hasAny = true;
        if (r > maxR) maxR = r;
        if (c > maxC) maxC = c;

        const addr = XLSX.utils.encode_cell({ r, c });
        const xCell = {};
        if (formula) {
          xCell.f = String(formula).replace(/^=/, "");
        }
        if (typeof val === "number") {
          xCell.t = "n";
          xCell.v = val;
        } else if (typeof val === "boolean") {
          xCell.t = "b";
          xCell.v = val;
        } else if (val !== undefined && val !== null) {
          xCell.t = "s";
          xCell.v = String(val);
        } else if (formula) {
          xCell.t = "n";
          xCell.v = 0;
        }
        ws[addr] = xCell;
      });
    });

    ws["!ref"] = hasAny
      ? XLSX.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: maxR, c: maxC } })
      : "A1:A1";

    const safeName = String(sh.name || `Sheet${idx + 1}`)
      .replace(/[\\/?*[\]:]/g, "_")
      .slice(0, 31);
    XLSX.utils.book_append_sheet(wb, ws, safeName);
  });

  const finalName = fileName.endsWith(".xlsx") ? fileName : `${fileName}.xlsx`;
  XLSX.writeFile(wb, finalName);
  return finalName;
}
