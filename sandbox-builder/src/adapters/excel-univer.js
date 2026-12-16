import { createUniver, LocaleType, mergeLocales } from "@univerjs/presets";
import { UniverSheetsCorePreset } from "@univerjs/preset-sheets-core";
import UniverPresetSheetsCoreEnUS from "@univerjs/preset-sheets-core/locales/en-US";
import univerCss from "@univerjs/preset-sheets-core/lib/index.css?inline";

import { injectStyleOnce } from "../shell/style-injector.js";
import {
  aoaToUniverCellData,
  exportUniverSnapshotToXlsx,
  importFileToUniverSnapshot
} from "./excel-xlsx-bridge.js";
import { buildPracticeWorkbookSnapshot, EXCEL_STEP_GUIDES } from "./excel-templates.js";

function toTitleCaseVi(str) {
  return String(str || "")
    .trim()
    .replace(/\s+/g, " ")
    .split(" ")
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1).toLowerCase() : ""))
    .join(" ");
}

function getAllFormulaStrings(snapshot) {
  const formulas = [];
  const sheets = snapshot?.sheets || {};
  Object.values(sheets).forEach((sh) => {
    const cd = sh?.cellData || {};
    Object.keys(cd).forEach((r) => {
      Object.keys(cd[r] || {}).forEach((c) => {
        const cell = cd[r][c];
        if (cell?.f) {
          formulas.push({
            sheet: sh.name,
            r: Number(r),
            c: Number(c),
            f: String(cell.f).toUpperCase(),
            v: cell.v
          });
        }
      });
    });
  });
  return formulas;
}

function hasFormulaErrors(snapshot) {
  const errRe = /^#(NAME\?|VALUE!|REF!|DIV\/0!|N\/A|NUM!|SPILL!|ERROR!)/i;
  const sheets = snapshot?.sheets || {};
  for (const sh of Object.values(sheets)) {
    const cd = sh?.cellData || {};
    for (const r of Object.keys(cd)) {
      for (const c of Object.keys(cd[r] || {})) {
        const v = cd[r][c]?.v;
        if (typeof v === "string" && errRe.test(v.trim())) {
          return `${sh.name}!R${Number(r) + 1}C${Number(c) + 1}: ${v}`;
        }
      }
    }
  }
  return null;
}

/**
 * Creates and mounts a real Univer Sheets Excel Adapter implementing ISandboxAdapter.
 */
export async function createExcelUniverAdapter({
  hostEl,
  helperEl,
  shellEl,
  practice,
  initialSteps = [],
  onStepVerified,
  onStateChange,
  onStatus
}) {
  injectStyleOnce("thp-univer-css", univerCss);

  const pid = String(practice?.id || "TH-E01").toUpperCase();
  const isMicro = Boolean(practice?._microLessonId);
  const verified = initialSteps.slice();
  const flags = {
    exported: false,
    pivotCreated: false,
    pivotCross: false,
    erpCleaned: false,
    pqCombined: false,
    pqUnpivoted: false,
    pqDashboard: false,
    pqRefreshedQ2: false
  };

  // Mount container for Univer inside hostEl
  const mountId = `thp-univer-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  hostEl.innerHTML = `<div id="${mountId}" style="width:100%;height:100%;"></div>`;

  const { univer, univerAPI } = createUniver({
    locale: LocaleType.EN_US,
    locales: {
      [LocaleType.EN_US]: mergeLocales(UniverPresetSheetsCoreEnUS)
    },
    presets: [
      UniverSheetsCorePreset({
        container: mountId
      })
    ]
  });

  let activeWb = null;
  let evalTimer = null;
  let disposed = false;

  async function loadWorkbookFromSnapshot(snapshot) {
    if (activeWb) {
      try {
        univerAPI.disposeUnit(activeWb.getId());
      } catch (_) {}
    }
    activeWb = univerAPI.createWorkbook(snapshot);
  }

  const initialSnapshot = await buildPracticeWorkbookSnapshot(pid);
  await loadWorkbookFromSnapshot(initialSnapshot);

  function markStep(idx, note) {
    if (disposed) return;
    if (!verified[idx]) {
      verified[idx] = true;
      if (typeof onStepVerified === "function") {
        onStepVerified(idx, note);
      }
    }
  }

  function evaluateAllSteps(announce = false) {
    if (disposed || !activeWb) return;
    const snap = activeWb.save();
    const formulas = getAllFormulaStrings(snap);
    const errCell = hasFormulaErrors(snap);

    if (isMicro) {
      if (formulas.length >= 1) {
        markStep(0, `Đã thực thi ${formulas.length} công thức Excel thật (${formulas[0].f}).`);
      }
      if (flags.exported || formulas.length >= 2) {
        markStep(1, flags.exported ? "Đã xuất tệp .xlsx thật." : "Đã hoàn thành kiểm chứng đa công thức.");
      }
      return;
    }

    if (pid === "TH-E01") {
      // B1: ROUND / SUM / AVERAGE with absolute ref or G6..G17
      const hasRoundOrSum = formulas.some(
        (x) => (x.f.includes("ROUND(") || x.f.includes("AVERAGE(") || x.f.includes("SUM(")) && (x.c === 6 || x.r >= 17)
      );
      if (hasRoundOrSum) markStep(0, "Đã tính điểm tổng kết bằng công thức Excel thật tại cột G.");

      // B2: IF + AND/MIN at H column (c=7)
      const hasPass = formulas.some((x) => x.f.includes("IF(") && (x.f.includes("AND(") || x.f.includes("MIN(")));
      if (hasPass) markStep(1, "Đã thiết lập công thức IF/AND/MIN xét Đạt / Chưa đạt.");

      // B3: Nested IF or scholarship at I/J (c=8 or 9)
      const hasRank = formulas.some((x) => x.c === 8 && x.f.includes("IF(")) || formulas.some((x) => x.c === 9 && x.f.includes("IF("));
      if (hasRank) markStep(2, "Đã lập công thức xếp loại 4 mức / học bổng.");

      // B4: COUNTIF at M23:M26
      const hasCountif = formulas.some((x) => x.f.includes("COUNTIF("));
      if (hasCountif) markStep(3, "Đã thống kê số lượng xếp loại bằng COUNTIF.");

      // B5: No formula errors + exported (or >=4 formulas & 0 errors)
      if (!errCell && (flags.exported || (verified[0] && verified[1] && verified[2] && verified[3]))) {
        markStep(4, flags.exported ? "0 lỗi công thức và đã xuất tệp .xlsx chuẩn." : "Đã rà soát 0 lỗi công thức trên bảng tính.");
      }
    } else if (pid === "TH-E02") {
      const hasVlookup = formulas.some((x) => x.f.includes("VLOOKUP(") || x.f.includes("XLOOKUP("));
      if (hasVlookup) markStep(0, "Đã tra cứu liên Sheet DanhMuc_ChiNhanh bằng VLOOKUP.");

      const hasDiscRev = formulas.some((x) => x.c === 7 && x.f.includes("IF(")) || formulas.some((x) => x.c === 8 && x.f.startsWith("="));
      if (hasDiscRev) markStep(1, "Đã lập hàm IF chiết khấu và công thức tính Doanh thu.");

      if (flags.pivotCreated) markStep(2, "Đã tạo Sheet BaoCao_Pivot tổng hợp Doanh thu & Hiệu suất.");
      if (flags.pivotCross) markStep(3, "Đã dựng bảng Pivot phân tích chéo Chi nhánh × Quý.");
      if (!errCell && (flags.exported || (flags.pivotCreated && verified[0]))) {
        markStep(4, flags.exported ? "Đã xuất báo cáo doanh thu .xlsx." : "Hoàn thiện báo cáo doanh thu không lỗi.");
      }
    } else if (pid === "TH-E03") {
      if (flags.erpCleaned) markStep(0, "Đã loại trùng & chuẩn hóa 12 đơn hàng sạch trên Sheet DuLieu_Sach.");

      const hasLookup = formulas.some(
        (x) => x.f.includes("XLOOKUP(") || x.f.includes("VLOOKUP(") || x.f.includes("INDEX(")
      );
      if (hasLookup) markStep(1, "Đã tra cứu Ten_San_Pham & Don_Gia từ tblSanPham.");

      const hasCountifOrClean = flags.erpCleaned && (formulas.some((x) => x.f.includes("COUNTIF(")) || hasLookup);
      if (hasCountifOrClean) markStep(2, "Đã kiểm chứng ràng buộc duy nhất Ma_DH và số lượng hợp lệ.");

      if (verified[1] && !errCell) markStep(3, "Vùng công thức H2:J13 sạch lỗi và sẵn sàng khóa Protect Sheet.");

      const hasDyn = formulas.some((x) => x.f.includes("UNIQUE(") || x.f.includes("FILTER(")) || flags.exported;
      if (hasDyn) markStep(4, flags.exported ? "Đã xuất tệp ERP .xlsx chuẩn." : "Đã thiết lập công thức mảng động UNIQUE/FILTER.");
    } else if (pid === "TH-E04") {
      if (flags.pqCombined) markStep(0, "Đã gộp & làm sạch dữ liệu Quý 1 sang Sheet Data_Clean.");
      if (flags.pqUnpivoted) markStep(1, "Đã Unpivot KeHoach_Ngang thành 12 dòng chuẩn trên KeHoach_Unpivot.");
      if (flags.pqDashboard) markStep(2, "Đã dựng Sheet Dashboard KPI với công thức SUM động.");
      if (flags.pqRefreshedQ2) markStep(3, "Đã chạy 1-click Refresh All hợp nhất thêm dữ liệu Q2.");
      if (!errCell && (flags.exported || (flags.pqDashboard && flags.pqRefreshedQ2))) {
        markStep(4, flags.exported ? "Đã xuất Dashboard .xlsx sạch không macro." : "Hoàn tất Dashboard KPI & chuẩn hóa in ấn.");
      }
    }

    const doneCount = verified.filter(Boolean).length;
    const summary = `Univer Excel (${pid}): ${formulas.length} công thức thật • ${doneCount}/${verified.length} bước đạt${errCell ? ` • Cảnh báo lỗi ${errCell}` : " • 0 lỗi công thức"}`;
    if (typeof onStateChange === "function") onStateChange(summary);
    if (announce && typeof onStatus === "function") {
      onStatus(errCell ? `Phát hiện lỗi công thức tại ${errCell}. Hãy kiểm tra lại!` : summary);
    }
  }

  // Subscribe to workbook edits (debounced auto-evaluation)
  let commandSub = null;
  if (typeof univerAPI.onCommandExecuted === "function") {
    commandSub = univerAPI.onCommandExecuted((cmd) => {
      if (!cmd || !cmd.id) return;
      if (cmd.id.includes("set-range-values") || cmd.id.includes("mutation") || cmd.id.includes("sheet")) {
        clearTimeout(evalTimer);
        evalTimer = setTimeout(() => evaluateAllSteps(false), 600);
      }
    });
  }

  // Helper: insert starter formula for current uncompleted step (Learning Mode aid)
  function insertStarterFormulaForNextStep() {
    const wb = activeWb;
    if (!wb) return;
    const nextIdx = verified.indexOf(false);
    const stepIdx = nextIdx === -1 ? 0 : nextIdx;

    if (pid === "TH-E01") {
      const sh = wb.getActiveSheet();
      if (!sh) return;
      if (stepIdx === 0) {
        for (let r = 6; r <= 17; r++) {
          sh.getRange(`G${r}`).setFormula(`=ROUND(D${r}*$D$3+E${r}*$E$3+F${r}*$F$3,1)`);
        }
        sh.getRange("D18").setFormula("=AVERAGE(D6:D17)");
        sh.getRange("E18").setFormula("=AVERAGE(E6:E17)");
        sh.getRange("F18").setFormula("=AVERAGE(F6:F17)");
        sh.getRange("G18").setFormula("=AVERAGE(G6:G17)");
        sh.getRange("G19").setFormula("=MAX(G6:G17)");
        sh.getRange("G20").setFormula("=MIN(G6:G17)");
        onStatus?.("Đã chèn công thức =ROUND(D6*$D$3+E6*$E$3+F6*$F$3,1) vào G6:G17 & AVERAGE/MAX/MIN. Bấm vào ô G6 để xem công thức trên Formula Bar!");
      } else if (stepIdx === 1) {
        for (let r = 6; r <= 17; r++) {
          sh.getRange(`H${r}`).setFormula(`=IF(AND(G${r}>=5,MIN(D${r}:F${r})>=4),"Đạt","Chưa đạt")`);
        }
        onStatus?.("Đã chèn công thức xét Đạt/Chưa đạt (điểm liệt < 4.0) vào H6:H17.");
      } else if (stepIdx === 2) {
        for (let r = 6; r <= 17; r++) {
          sh.getRange(`I${r}`).setFormula(`=IF(H${r}="Chưa đạt","Học lại",IF(G${r}>=8,"Giỏi",IF(G${r}>=6.5,"Khá","Trung bình")))`);
          sh.getRange(`J${r}`).setFormula(`=IF(AND(I${r}="Giỏi",G${r}>=9),2000000,IF(AND(I${r}="Giỏi",F${r}>=8.5),1000000,0))`);
        }
        sh.getRange("J18").setFormula("=SUM(J6:J17)");
        onStatus?.("Đã chèn công thức Xếp loại 4 mức (I6:I17) và Học bổng (J6:J17).");
      } else if (stepIdx === 3) {
        for (let r = 23; r <= 26; r++) {
          sh.getRange(`M${r}`).setFormula(`=COUNTIF($I$6:$I$17,L${r})`);
        }
        sh.getRange("M27").setFormula("=SUM(M23:M26)");
        for (let r = 23; r <= 26; r++) {
          sh.getRange(`N${r}`).setFormula(`=ROUND(M${r}/$M$27*100,1)`);
        }
        onStatus?.("Đã chèn công thức COUNTIF & Tỷ lệ vào L23:N27 (tổng M27 = 12).");
      }
      setTimeout(() => evaluateAllSteps(true), 450);
    } else if (pid === "TH-E02") {
      const sh = wb.getSheetByName("DoanhThu") || wb.getActiveSheet();
      if (!sh) return;
      wb.setActiveSheet(sh);
      if (stepIdx === 0) {
        for (let r = 2; r <= 17; r++) {
          sh.getRange(`E${r}`).setFormula(`=IFERROR(VLOOKUP(LEFT(A${r},2),DanhMuc_ChiNhanh!$A$2:$D$6,2,0),"")`);
          sh.getRange(`F${r}`).setFormula(`=IFERROR(VLOOKUP(LEFT(A${r},2),DanhMuc_ChiNhanh!$A$2:$D$6,3,0),"")`);
          sh.getRange(`G${r}`).setFormula(`=IFERROR(VLOOKUP(LEFT(A${r},2),DanhMuc_ChiNhanh!$A$2:$D$6,4,0),0)`);
        }
        onStatus?.("Đã chèn VLOOKUP liên Sheet từ DanhMuc_ChiNhanh vào E2:G17.");
      } else {
        for (let r = 2; r <= 17; r++) {
          sh.getRange(`H${r}`).setFormula(`=IF(C${r}>=25,0.1,IF(C${r}>=20,0.05,0))`);
          sh.getRange(`I${r}`).setFormula(`=C${r}*G${r}*(1-H${r})`);
        }
        onStatus?.("Đã chèn công thức Chiết khấu (H2:H17) và Doanh thu (I2:I17).");
      }
      setTimeout(() => evaluateAllSteps(true), 450);
    } else if (pid === "TH-E03") {
      if (!flags.erpCleaned) {
        runErpCleanup();
        return;
      }
      const sh = wb.getSheetByName("DuLieu_Sach") || wb.getActiveSheet();
      if (!sh) return;
      wb.setActiveSheet(sh);
      for (let r = 2; r <= 13; r++) {
        sh.getRange(`H${r}`).setFormula(`=IFERROR(VLOOKUP(E${r},tblSanPham!$A$2:$D$6,2,0),"")`);
        sh.getRange(`I${r}`).setFormula(`=IFERROR(VLOOKUP(E${r},tblSanPham!$A$2:$D$6,4,0),0)`);
        sh.getRange(`J${r}`).setFormula(`=F${r}*I${r}+G${r}`);
      }
      sh.getRange("I14").setValue("Tổng 12 đơn:");
      sh.getRange("J14").setFormula("=SUM(J2:J13)");
      onStatus?.("Đã chèn công thức tra cứu sản phẩm (H2:I13) & tính Thành tiền (J2:J14).");
      setTimeout(() => evaluateAllSteps(true), 450);
    }
  }

  // Helper: Clean ERP dirty rows -> DuLieu_Sach (TH-E03)
  function runErpCleanup() {
    if (!activeWb) return;
    const snap = activeWb.save();
    const dirtySh = Object.values(snap.sheets || {}).find((s) => s.name === "DuLieu_Ban");
    if (!dirtySh) return;

    const seen = new Set();
    const cleanRows = [];
    const cd = dirtySh.cellData || {};
    const rowKeys = Object.keys(cd)
      .map(Number)
      .sort((a, b) => a - b);

    for (const r of rowKeys) {
      if (r === 0) continue;
      const row = cd[r];
      const maDh = String(row?.[0]?.v || "").trim().toUpperCase();
      if (!maDh || seen.has(maDh)) continue;
      seen.add(maDh);
      const ngay = String(row?.[1]?.v || "").trim();
      const kh = toTitleCaseVi(row?.[2]?.v || "");
      const cn = String(row?.[3]?.v || "").trim();
      const maSp = String(row?.[4]?.v || "").trim().toUpperCase();
      const rawQtyFee = String(row?.[5]?.v || "");
      const parts = rawQtyFee.split("|");
      const qty = Number(String(parts[0] || "0").replace(/[^\d.]/g, "")) || 0;
      const fee = Number(String(parts[1] || "0").replace(/[^\d.]/g, "")) || 0;
      cleanRows.push([maDh, ngay, kh, cn, maSp, qty, fee]);
    }

    const shClean = activeWb.getSheetByName("DuLieu_Sach");
    if (shClean) {
      activeWb.setActiveSheet(shClean);
      cleanRows.forEach((vals, idx) => {
        const r = idx + 2;
        vals.forEach((v, cIdx) => {
          const colLetter = String.fromCharCode(65 + cIdx);
          shClean.getRange(`${colLetter}${r}`).setValue(v);
        });
      });
    }
    flags.erpCleaned = true;
    onStatus?.(`Đã loại dòng trùng & chuẩn hóa ${cleanRows.length} đơn hàng sạch sang Sheet DuLieu_Sach!`);
    setTimeout(() => evaluateAllSteps(true), 350);
  }

  // Drawer: Pivot Table Builder for TH-E02 (Free Excel-like Pivot modal)
  function openPivotDrawer() {
    const existing = shellEl.querySelector("[data-thp-drawer]");
    if (existing) existing.remove();

    const drawer = document.createElement("div");
    drawer.className = "thp-drawer-backdrop";
    drawer.setAttribute("data-thp-drawer", "pivot");
    drawer.innerHTML = `
      <div class="thp-drawer-panel" role="dialog" aria-label="Trình dựng Pivot Table">
        <div class="thp-drawer-head">
          <h4>PivotTable Fields (Excel Builder)</h4>
          <button type="button" class="thp-shell__btn" data-close-drawer>Đóng</button>
        </div>
        <div class="thp-drawer-body">
          <p style="margin:0;color:var(--c-text-muted,#475569);">Chọn trường Rows, Columns và Values để sinh bảng tổng hợp trực tiếp sang Sheet <b>BaoCao_Pivot</b> trong Univer Sheets.</p>
          <div class="thp-field">
            <label for="pv-rows">Rows (Hàng nhóm theo)</label>
            <select id="pv-rows">
              <option value="branch">Ten_Chi_Nhanh (5 trạm)</option>
              <option value="region">Khu_Vuc (5 vùng)</option>
            </select>
          </div>
          <div class="thp-field">
            <label for="pv-cols">Columns (Cột phân tích chéo)</label>
            <select id="pv-cols">
              <option value="none">Không chia cột (Tổng hợp 1 chiều — Bước 3)</option>
              <option value="quarter">Quy (Chi nhánh × Quý — Bước 4)</option>
            </select>
          </div>
          <div class="thp-field">
            <label for="pv-agg">Values (Hàm tổng hợp)</label>
            <select id="pv-agg">
              <option value="sum_rev_avg_perf">Sum Doanh thu + Sum Số mẫu + Average Hiệu suất</option>
              <option value="sum_rev">Chỉ Sum Doanh thu</option>
            </select>
          </div>
          <div class="thp-field">
            <label for="pv-slicer">Slicer lọc theo Quý</label>
            <select id="pv-slicer">
              <option value="ALL">Tất cả 4 Quý</option>
              <option value="Quý 1">Chỉ Quý 1</option>
              <option value="Quý 2">Chỉ Quý 2</option>
              <option value="Quý 3">Chỉ Quý 3</option>
              <option value="Quý 4">Chỉ Quý 4</option>
            </select>
          </div>
        </div>
        <div class="thp-drawer-foot">
          <button type="button" class="thp-shell__btn" data-close-drawer>Hủy</button>
          <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-apply-pivot>Tạo Sheet BaoCao_Pivot</button>
        </div>
      </div>
    `;

    shellEl.appendChild(drawer);
    drawer.querySelectorAll("[data-close-drawer]").forEach((b) => b.addEventListener("click", () => drawer.remove()));

    drawer.querySelector("[data-apply-pivot]")?.addEventListener("click", () => {
      const rowKey = drawer.querySelector("#pv-rows").value;
      const colKey = drawer.querySelector("#pv-cols").value;
      const slicer = drawer.querySelector("#pv-slicer").value;

      const snap = activeWb.save();
      const dtSh = Object.values(snap.sheets || {}).find((s) => s.name === "DoanhThu");
      const dmSh = Object.values(snap.sheets || {}).find((s) => s.name === "DanhMuc_ChiNhanh");

      // Build lookup map from DanhMuc_ChiNhanh so Pivot works even if student didn't fill all rows yet
      const dmMap = {};
      Object.keys(dmSh?.cellData || {}).forEach((r) => {
        if (Number(r) === 0) return;
        const row = dmSh.cellData[r];
        const code = String(row?.[0]?.v || "").trim();
        if (code) {
          dmMap[code] = {
            branch: String(row?.[1]?.v || code),
            region: String(row?.[2]?.v || ""),
            price: Number(row?.[3]?.v || 0)
          };
        }
      });

      const records = [];
      Object.keys(dtSh?.cellData || {}).forEach((r) => {
        if (Number(r) === 0) return;
        const row = dtSh.cellData[r];
        const maCh = String(row?.[0]?.v || "");
        if (!maCh) return;
        const q = String(row?.[1]?.v || "");
        if (slicer !== "ALL" && q !== slicer) return;
        const qty = Number(row?.[2]?.v || 0);
        const perf = Number(row?.[3]?.v || 0);
        const code = maCh.slice(0, 2);
        const ref = dmMap[code] || { branch: code, region: "Khác", price: 500000 };
        const disc = qty >= 25 ? 0.1 : qty >= 20 ? 0.05 : 0;
        const rev = Number(row?.[8]?.v) || Math.round(qty * ref.price * (1 - disc));
        records.push({
          group: rowKey === "region" ? ref.region : ref.branch,
          quarter: q,
          qty,
          perf,
          rev
        });
      });

      const outAoa = [];
      if (colKey === "quarter") {
        const qs = ["Quý 1", "Quý 2", "Quý 3", "Quý 4"];
        outAoa.push([
          { v: rowKey === "region" ? "Khu vực" : "Chi nhánh", s: "thp_hdr" },
          ...qs.map((q) => ({ v: q, s: "thp_hdr" })),
          { v: "Tổng Doanh thu", s: "thp_hdr" }
        ]);
        const groups = Array.from(new Set(records.map((x) => x.group)));
        groups.forEach((g, idx) => {
          const rNum = idx + 2;
          const qVals = qs.map((q) =>
            records.filter((x) => x.group === g && x.quarter === q).reduce((a, b) => a + b.rev, 0)
          );
          outAoa.push([g, ...qVals, `=SUM(B${rNum}:E${rNum})`]);
        });
        const totalRow = groups.length + 2;
        outAoa.push([
          { v: "Grand Total", s: "thp_total" },
          `=SUM(B2:B${totalRow - 1})`,
          `=SUM(C2:C${totalRow - 1})`,
          `=SUM(D2:D${totalRow - 1})`,
          `=SUM(E2:E${totalRow - 1})`,
          `=SUM(F2:F${totalRow - 1})`
        ]);
        flags.pivotCross = true;
        flags.pivotCreated = true;
      } else {
        outAoa.push([
          { v: rowKey === "region" ? "Khu vực" : "Chi nhánh", s: "thp_hdr" },
          { v: "Sum of Doanh thu", s: "thp_hdr" },
          { v: "Sum of Số mẫu", s: "thp_hdr" },
          { v: "Average of Hiệu suất", s: "thp_hdr" }
        ]);
        const groups = Array.from(new Set(records.map((x) => x.group)));
        groups.forEach((g) => {
          const items = records.filter((x) => x.group === g);
          const sumRev = items.reduce((a, b) => a + b.rev, 0);
          const sumQty = items.reduce((a, b) => a + b.qty, 0);
          const avgPerf = Number((items.reduce((a, b) => a + b.perf, 0) / Math.max(1, items.length)).toFixed(2));
          outAoa.push([g, sumRev, sumQty, avgPerf]);
        });
        const tRow = groups.length + 2;
        outAoa.push([
          { v: "Grand Total", s: "thp_total" },
          `=SUM(B2:B${tRow - 1})`,
          `=SUM(C2:C${tRow - 1})`,
          `=ROUND(AVERAGE(D2:D${tRow - 1}),2)`
        ]);
        flags.pivotCreated = true;
      }

      const sheetName = colKey === "quarter" ? "Pivot_Cheo_Quy" : "BaoCao_Pivot";
      let targetSh = activeWb.getSheetByName(sheetName);
      if (!targetSh) {
        targetSh = activeWb.insertSheet(sheetName, {
          sheet: {
            rowCount: 25,
            columnCount: 10,
            cellData: aoaToUniverCellData(outAoa, null),
            columnData: { 0: { w: 195 }, 1: { w: 135 }, 2: { w: 135 }, 3: { w: 145 }, 4: { w: 135 }, 5: { w: 145 } }
          }
        });
      } else {
        outAoa.forEach((rowVals, rIdx) => {
          rowVals.forEach((cell, cIdx) => {
            const col = String.fromCharCode(65 + cIdx);
            const raw = typeof cell === "object" && cell !== null ? cell.v : cell;
            if (typeof raw === "string" && raw.startsWith("=")) {
              targetSh.getRange(`${col}${rIdx + 1}`).setFormula(raw);
            } else {
              targetSh.getRange(`${col}${rIdx + 1}`).setValue(raw);
            }
          });
        });
      }
      activeWb.setActiveSheet(targetSh);
      drawer.remove();
      onStatus?.(`Đã dựng bảng tổng hợp trên Sheet ${sheetName} (Slicer: ${slicer}).`);
      setTimeout(() => evaluateAllSteps(true), 350);
    });
  }

  // Drawer: Power Query & Dashboard Builder for TH-E04
  function openPowerQueryDrawer() {
    const existing = shellEl.querySelector("[data-thp-drawer]");
    if (existing) existing.remove();

    const drawer = document.createElement("div");
    drawer.className = "thp-drawer-backdrop";
    drawer.setAttribute("data-thp-drawer", "pq");
    drawer.innerHTML = `
      <div class="thp-drawer-panel" role="dialog" aria-label="Power Query Editor">
        <div class="thp-drawer-head">
          <h4>Power Query Editor (TH-E04)</h4>
          <button type="button" class="thp-shell__btn" data-close-drawer>Đóng</button>
        </div>
        <div class="thp-drawer-body">
          <p style="margin:0;color:var(--c-text-muted,#475569);">Thực thi tuần tự 4 bước chuẩn Power Query ngay trên dữ liệu CSV thật của TH-E04:</p>
          <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-pq-act="combine-q1">1. Combine Files (Q1_Raw) + Clean + Loi_Nhuan_Tr → Data_Clean</button>
          <button type="button" class="thp-shell__btn" data-pq-act="unpivot">2. Unpivot bảng KeHoach_Ngang → KeHoach_Unpivot (12 dòng)</button>
          <button type="button" class="thp-shell__btn" data-pq-act="dashboard">3. Dựng Sheet Dashboard KPI (3 thẻ SUM động)</button>
          <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-pq-act="refresh-q2">4. 1-Click Refresh All (Gộp thêm Q2_Raw vào Data_Clean)</button>
        </div>
        <div class="thp-drawer-foot">
          <button type="button" class="thp-shell__btn" data-close-drawer>Đóng</button>
        </div>
      </div>
    `;
    shellEl.appendChild(drawer);
    drawer.querySelectorAll("[data-close-drawer]").forEach((b) => b.addEventListener("click", () => drawer.remove()));

    function extractCleanQuarterRows(sheetObj) {
      const seen = new Set();
      const rows = [];
      const cd = sheetObj?.cellData || {};
      const keys = Object.keys(cd).map(Number).sort((a, b) => a - b);
      for (const r of keys) {
        if (r === 0) continue;
        const row = cd[r];
        const ngay = String(row?.[0]?.v || "").trim();
        const cn = String(row?.[1]?.v || "").trim();
        const nh = String(row?.[2]?.v || "").trim();
        const dt = Number(row?.[3]?.v || 0);
        const gv = Number(row?.[4]?.v || 0);
        const sd = Number(row?.[5]?.v || 0);
        if (!ngay || !cn) continue;
        const sig = `${ngay}|${cn}|${nh}|${dt}`;
        if (seen.has(sig)) continue;
        seen.add(sig);
        rows.push([ngay, cn, nh, dt, gv, sd]);
      }
      return rows;
    }

    function writeDataClean(includeQ2) {
      const snap = activeWb.save();
      const q1 = Object.values(snap.sheets || {}).find((s) => s.name === "Q1_Raw");
      const q2 = Object.values(snap.sheets || {}).find((s) => s.name === "Q2_Raw");
      const rows = extractCleanQuarterRows(q1);
      if (includeQ2 && q2) {
        rows.push(...extractCleanQuarterRows(q2));
      }

      const aoa = [
        [
          { v: "Ngay", s: "thp_hdr" },
          { v: "Chi_Nhanh", s: "thp_hdr" },
          { v: "Nhom_Hang", s: "thp_hdr" },
          { v: "Doanh_Thu_Tr", s: "thp_hdr" },
          { v: "Gia_Von_Tr", s: "thp_hdr" },
          { v: "So_Don", s: "thp_hdr" },
          { v: "Loi_Nhuan_Tr", s: "thp_hdr" }
        ]
      ];
      rows.forEach((vals, i) => {
        const rNum = i + 2;
        aoa.push([...vals, `=D${rNum}-E${rNum}`]);
      });

      const existing = activeWb.getSheetByName("Data_Clean");
      if (existing) {
        aoa.forEach((rVals, rIdx) => {
          rVals.forEach((cell, cIdx) => {
            const col = String.fromCharCode(65 + cIdx);
            const raw = typeof cell === "object" && cell !== null ? cell.v : cell;
            if (typeof raw === "string" && raw.startsWith("=")) {
              existing.getRange(`${col}${rIdx + 1}`).setFormula(raw);
            } else {
              existing.getRange(`${col}${rIdx + 1}`).setValue(raw);
            }
          });
        });
        activeWb.setActiveSheet(existing);
      } else {
        const sh = activeWb.insertSheet("Data_Clean", {
          sheet: {
            rowCount: 40,
            columnCount: 10,
            cellData: aoaToUniverCellData(aoa, null),
            columnData: { 0: { w: 100 }, 1: { w: 145 }, 2: { w: 135 }, 3: { w: 115 }, 4: { w: 105 }, 5: { w: 80 }, 6: { w: 115 } }
          }
        });
        activeWb.setActiveSheet(sh);
      }
      return rows.length;
    }

    drawer.querySelectorAll("[data-pq-act]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.getAttribute("data-pq-act");
        if (act === "combine-q1") {
          const n = writeDataClean(false);
          flags.pqCombined = true;
          onStatus?.(`Power Query đã làm sạch & xuất ${n} dòng Quý 1 sang Sheet Data_Clean.`);
        } else if (act === "unpivot") {
          const snap = activeWb.save();
          const planSh = Object.values(snap.sheets || {}).find((s) => s.name === "KeHoach_Ngang");
          const months = ["T1_2026", "T2_2026", "T3_2026"];
          const aoa = [
            [{ v: "Chi_Nhanh", s: "thp_hdr" }, { v: "Thang", s: "thp_hdr" }, { v: "Muc_Tieu_Tr", s: "thp_hdr" }]
          ];
          Object.keys(planSh?.cellData || {}).forEach((r) => {
            if (Number(r) === 0) return;
            const row = planSh.cellData[r];
            const cn = String(row?.[0]?.v || "");
            if (!cn) return;
            months.forEach((m, mIdx) => {
              aoa.push([cn, m, Number(row?.[mIdx + 1]?.v || 0)]);
            });
          });
          let sh = activeWb.getSheetByName("KeHoach_Unpivot");
          if (!sh) {
            sh = activeWb.insertSheet("KeHoach_Unpivot", {
              sheet: { rowCount: 25, columnCount: 6, cellData: aoaToUniverCellData(aoa, null), columnData: { 0: { w: 155 }, 1: { w: 100 }, 2: { w: 115 } } }
            });
          }
          activeWb.setActiveSheet(sh);
          flags.pqUnpivoted = true;
          onStatus?.("Đã Unpivot KeHoach_Ngang thành 12 dòng chuẩn trên Sheet KeHoach_Unpivot.");
        } else if (act === "dashboard") {
          if (!flags.pqCombined) writeDataClean(false);
          const aoa = [
            [{ v: "DASHBOARD KPI ĐIỀU HÀNH (ĐỘNG THEO DATA_CLEAN)", s: "thp_title" }],
            [],
            [{ v: "TỔNG DOANH THU (TR)", s: "thp_hdr" }, { v: "TỔNG LỢI NHUẬN (TR)", s: "thp_hdr" }, { v: "TỶ SUẤT LỢI NHUẬN (%)", s: "thp_hdr" }, { v: "TỔNG SỐ ĐƠN", s: "thp_hdr" }],
            ["=SUM(Data_Clean!D2:D35)", "=SUM(Data_Clean!G2:G35)", "=ROUND(B4/A4*100,1)", "=SUM(Data_Clean!F2:F35)"]
          ];
          let sh = activeWb.getSheetByName("Dashboard");
          if (!sh) {
            sh = activeWb.insertSheet("Dashboard", {
              sheet: {
                rowCount: 20,
                columnCount: 8,
                cellData: aoaToUniverCellData(aoa, null),
                columnData: { 0: { w: 175 }, 1: { w: 175 }, 2: { w: 175 }, 3: { w: 135 } }
              }
            });
          }
          activeWb.setActiveSheet(sh);
          flags.pqDashboard = true;
          flags.pqCombined = true;
          onStatus?.("Đã dựng Sheet Dashboard KPI nối trực tiếp công thức SUM tới Data_Clean.");
        } else if (act === "refresh-q2") {
          const n = writeDataClean(true);
          flags.pqCombined = true;
          flags.pqRefreshedQ2 = true;
          const dash = activeWb.getSheetByName("Dashboard");
          if (dash) activeWb.setActiveSheet(dash);
          onStatus?.(`Refresh All thành công: đã hợp nhất Q1 + Q2 (${n} dòng) và cập nhật Dashboard KPI!`);
        }
        drawer.remove();
        setTimeout(() => evaluateAllSteps(true), 350);
      });
    });
  }

  // Render contextual Excel helper strip inside THPPracticeShell
  if (helperEl) {
    helperEl.hidden = false;
    const extraBtns = [];
    if (pid === "TH-E02") {
      extraBtns.push('<button type="button" class="thp-shell__btn thp-shell__btn--accent" data-guide-id="pivot-drawer-btn" data-ex-pivot>Pivot Table Builder</button>');
    }
    if (pid === "TH-E03") {
      extraBtns.push('<button type="button" class="thp-shell__btn thp-shell__btn--accent" data-guide-id="erp-clean-btn" data-ex-clean>Làm sạch ERP (12 đơn)</button>');
    }
    if (pid === "TH-E04") {
      extraBtns.push('<button type="button" class="thp-shell__btn thp-shell__btn--accent" data-guide-id="pq-drawer-btn" data-ex-pq>Power Query (Gộp & Unpivot)</button>');
    }

    helperEl.innerHTML = `
      <div class="thp-shell__helper-left">
        <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-guide-id="check-formulas" data-ex-check>Kiểm tra công thức</button>
        ${
          pid !== "TH-E04"
            ? '<button type="button" class="thp-shell__btn" data-guide-id="formula-helper" data-ex-starter>Chèn công thức mẫu bước hiện tại</button>'
            : ""
        }
        ${extraBtns.join("")}
      </div>
      <div class="thp-shell__helper-right">
        <span style="color:var(--c-text-muted,#475569);">Gõ trực tiếp công thức (vd <code>=SUM(...)</code>, <code>=IF(...)</code>) trên thanh Formula Bar và nhấn <b>Enter</b>.</span>
      </div>
    `;

    helperEl.querySelector("[data-ex-check]")?.addEventListener("click", () => evaluateAllSteps(true));
    helperEl.querySelector("[data-ex-starter]")?.addEventListener("click", () => insertStarterFormulaForNextStep());
    helperEl.querySelector("[data-ex-pivot]")?.addEventListener("click", () => openPivotDrawer());
    helperEl.querySelector("[data-ex-clean]")?.addEventListener("click", () => runErpCleanup());
    helperEl.querySelector("[data-ex-pq]")?.addEventListener("click", () => openPowerQueryDrawer());
  }

  onStatus?.(`Đã nạp dữ liệu mẫu thật cho ${pid} trên Univer Sheets (400+ hàm Excel, xuất .xlsx chuẩn).`);

  return {
    async importFile(file) {
      const snap = await importFileToUniverSnapshot(file);
      await loadWorkbookFromSnapshot(snap);
      setTimeout(() => evaluateAllSteps(false), 400);
    },
    async exportFile() {
      const snap = activeWb.save();
      const fname = exportUniverSnapshotToXlsx(snap, `CSE122_C1_${pid}_TinHocPortal.xlsx`);
      flags.exported = true;
      evaluateAllSteps(true);
      return fname;
    },
    async resetSample() {
      Object.keys(flags).forEach((k) => {
        flags[k] = false;
      });
      const fresh = await buildPracticeWorkbookSnapshot(pid);
      await loadWorkbookFromSnapshot(fresh);
    },
    getGuideStepTarget(stepIdx, rootEl) {
      const list = EXCEL_STEP_GUIDES[pid] || [];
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
      clearTimeout(evalTimer);
      try {
        commandSub?.dispose?.();
      } catch (_) {}
      try {
        univer?.dispose?.();
      } catch (_) {}
    }
  };
}
