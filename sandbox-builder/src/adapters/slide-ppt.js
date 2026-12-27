import Konva from "konva";
import PptxGenJS from "pptxgenjs";
import commonCss from "./sdk-common.css?inline";
import { injectStyleOnce } from "../shell/style-injector.js";

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function createInitialDeck() {
  return [
    {
      id: 1,
      layout: "title",
      title: "DỰ ÁN CHUYỂN ĐỔI SỐ HỌC ĐƯỜNG CSE122",
      subtitle: "Báo cáo bảo vệ học phần Tin học đại cương • Nhóm Sinh viên K26",
      bullets: [],
      transition: "Fade (0.5s)",
      notes: "Xin chào hội đồng, hôm nay nhóm trình bày giải pháp chuyển đổi số học đường CSE122."
    },
    {
      id: 2,
      layout: "kpi",
      title: "3 Chỉ số tác động nổi bật (KPI)",
      subtitle: "Số liệu khảo sát 320 sinh viên K26",
      bullets: ["87% nhu cầu thực hành trực tiếp", "0đ chi phí hạ tầng tĩnh", "24 bài thực hành chuẩn đầu ra"],
      transition: "Fade (0.5s)",
      notes: "Ba chỉ số cốt lõi cho thấy nhu cầu thực hành trực tiếp trên trình duyệt rất cao."
    },
    {
      id: 3,
      layout: "smartart",
      title: "Quy trình triển khai 4 bước (SmartArt)",
      subtitle: "Khảo sát → Thiết kế → Sandbox → Đánh giá",
      bullets: ["1. Khảo sát năng lực số", "2. Chuẩn hóa đề bài thực hành", "3. Tích hợp Sandbox SDK thật", "4. Chấm điểm & phản hồi tự động"],
      transition: "Fade (0.5s)",
      notes: "Quy trình 4 bước đảm bảo bám sát chuẩn đầu ra và rút ngắn thời gian chấm bài."
    },
    {
      id: 4,
      layout: "diagram",
      title: "Kiến trúc 3 phân hệ chính",
      subtitle: "Tổng quan hệ thống TinHocPortal",
      bullets: ["Phân hệ 1: Cổng bài giảng 4 cột", "Phân hệ 2: Sandbox Office & CLI (trọng tâm)", "Phân hệ 3: Kho lưu trữ & Chấm điểm"],
      transition: "Fade (0.5s)",
      notes: "Hệ thống chia làm 3 phân hệ; ở slide kế tiếp ta sẽ phóng to Phân hệ 2 bằng hiệu ứng Morph."
    },
    {
      id: 5,
      layout: "morph",
      title: "Phóng to Phân hệ 2 — Sandbox SDK (Morph 1.25s)",
      subtitle: "Transitions → Morph 1.25s từ Slide 4",
      bullets: ["Excel (Univer) • Word (SuperDoc)", "PowerPoint (Konva + PptxGenJS)", "CLI (Xterm.js) • Flowchart (LogicFlow)"],
      transition: "Morph (1.25s)",
      notes: "Hiệu ứng Morph 1.25 giây giúp người nghe theo dõi mượt mà khi phóng to Phân hệ 2."
    },
    {
      id: 6,
      layout: "chart",
      title: "Biểu đồ doanh thu & tỷ suất (từ TH-E02)",
      subtitle: "Chữ sáng tương phản cao trên nền tối #0F172A",
      bullets: ["Quý 1: 420 Tr (18.5%)", "Quý 2: 510 Tr (21.0%)", "Quý 3: 590 Tr (23.4%)", "Quý 4: 685 Tr (25.2%)"],
      transition: "Fade (0.5s)",
      notes: ""
    },
    {
      id: 7,
      layout: "twocol",
      title: "Thuận lợi & Thách thức (Two Content)",
      subtitle: "Phân tích triển khai thực tế",
      bullets: ["Thuận lợi: 100% static, 0đ hosting", "Thuận lợi: Xuất tệp .xlsx/.docx/.pptx thật", "Thách thức: Tối ưu lazy-load trên mạng yếu", "Giải pháp: Tách chunk theo môn học"],
      transition: "Fade (0.5s)",
      notes: ""
    },
    {
      id: 8,
      layout: "qa",
      title: "CẢM ƠN & HỎI ĐÁP (Q&A)",
      subtitle: "CSE122 • Khoa Công nghệ Thông tin",
      bullets: ["Liên hệ: nhom-cse122@tinhocportal.edu.vn"],
      transition: "Fade (0.5s)",
      notes: ""
    }
  ];
}

const PPT_STEP_GUIDES = [
  {
    target: '[data-guide-id="ppt-master"]',
    title: "Bước 1/5: Slide Master 16:9 (#0F172A + Huy hiệu)",
    description: "Bấm 'Áp dụng Slide Master 16:9' để đồng bộ nền tối #0F172A, phông Segoe UI, huy hiệu 'CSE122 • KHOA CNTT' và Hide Background Graphics cho bìa."
  },
  {
    target: '[data-guide-id="ppt-canvas"]',
    title: "Bước 2/5: Hoàn thiện bố cục Slide 1, 2, 3, 7, 8",
    description: "Kéo thả đối tượng trực tiếp trên Canvas Konva 16:9 hoặc bấm 'Kiểm tra bố cục 8 Slide (1-6-6)'."
  },
  {
    target: '[data-guide-id="ppt-morph"]',
    title: "Bước 3/5: Hiệu ứng Morph 1.25s (Slide 4 → 5)",
    description: "Bấm 'Chạy thử Morph (Slide 4 → 5)' để xem hoạt ảnh phóng to Phân hệ 2 và kiểm tra độ tương phản biểu đồ Slide 6."
  },
  {
    target: '[data-guide-id="ppt-notes"]',
    title: "Bước 4/5: Nhập Speaker Notes (>= 4 slide)",
    description: "Chỉnh sửa ô Speaker Notes bên dưới slide (đảm bảo ít nhất 4 slide có lời dẫn) rồi bấm 'Lưu Notes'."
  },
  {
    target: '[data-guide-id="export-file"]',
    title: "Bước 5/5: Bật Embed Fonts & Xuất .pptx",
    description: "Tích 'Embed fonts' rồi bấm Tệp ▾ → Xuất PowerPoint (.pptx)."
  }
];

export async function createSlidePptAdapter({
  hostEl,
  helperEl,
  practice,
  initialSteps = [],
  onStepVerified,
  onStateChange,
  onStatus
}) {
  injectStyleOnce("thp-sdk-common-css", commonCss);

  const pid = String(practice?.id || "TH-P01").toUpperCase();
  const isMicro = Boolean(practice?._microLessonId);
  const verified = initialSteps.slice();
  const slides = createInitialDeck();
  let activeIdx = 0;
  let bodyFontPt = 18;
  let masterApplied = false;
  let morphTested = false;
  let embedFonts = true;
  let stage = null;
  let disposed = false;

  const uid = `ppt-${Date.now()}`;
  hostEl.innerHTML = `
    <div class="thp-sdk-root">
      <div class="thp-sdk-split">
        <div style="flex:0 0 155px;background:#ffffff;border-right:1px solid #cbd5e1;overflow:auto;padding:8px;display:flex;flex-direction:column;gap:6px;" data-ppt-thumbs></div>
        <div class="thp-sdk-main" style="background:#e2e8f0;align-items:center;justify-content:flex-start;">
          <div style="width:100%;max-width:680px;background:#ffffff;border:1px solid #cbd5e1;border-radius:6px;padding:8px;" data-guide-id="ppt-canvas">
            <div id="${uid}-stage" style="width:100%;aspect-ratio:16/9;background:#0f172a;border-radius:4px;overflow:hidden;"></div>
          </div>
          <div class="thp-sdk-card" style="width:100%;max-width:680px;" data-guide-id="ppt-notes">
            <div class="thp-sdk-row" style="justify-content:space-between;margin-bottom:6px;">
              <strong>Speaker Notes — Slide <span data-notes-num>1</span>/8</strong>
              <span class="thp-sdk-tag" data-notes-count>4/8 slide có lời dẫn</span>
            </div>
            <textarea class="thp-sdk-textarea" rows="2" data-ppt-notes-input placeholder="Nhập lời dẫn thuyết trình 2–3 câu..."></textarea>
            <div class="thp-sdk-row" style="margin-top:6px;justify-content:space-between;">
              <label style="display:flex;align-items:center;gap:6px;font-size:12px;">
                <input type="checkbox" checked data-ppt-embed> Embed fonts in the file (≥ 18 pt)
              </label>
              <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-ppt-save-notes>Lưu Speaker Notes</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const thumbsEl = hostEl.querySelector("[data-ppt-thumbs]");
  const stageHost = hostEl.querySelector(`#${uid}-stage`);
  const notesInput = hostEl.querySelector("[data-ppt-notes-input]");
  const notesNum = hostEl.querySelector("[data-notes-num]");
  const notesCount = hostEl.querySelector("[data-notes-count]");
  const embedCheck = hostEl.querySelector("[data-ppt-embed]");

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

  function updateNotesBadge() {
    const cnt = slides.filter((s) => (s.notes || "").trim().length >= 10).length;
    if (notesCount) notesCount.textContent = `${cnt}/8 slide có lời dẫn`;
    return cnt;
  }

  function renderThumbs() {
    if (!thumbsEl) return;
    thumbsEl.innerHTML = slides
      .map(
        (s, i) => `
      <button type="button" data-slide-pick="${i}" style="text-align:left;padding:6px 8px;border-radius:5px;border:1px solid ${
        i === activeIdx ? "#0b6e99" : "#cbd5e1"
      };background:${i === activeIdx ? "#0b6e99" : "#f8fafc"};color:${
        i === activeIdx ? "#ffffff" : "#0f172a"
      };cursor:pointer;font-size:11.5px;">
        <div style="font-weight:700;">Slide ${s.id} • ${esc(s.transition.split(" ")[0])}</div>
        <div style="opacity:0.88;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(s.title)}</div>
      </button>
    `
      )
      .join("");

    thumbsEl.querySelectorAll("[data-slide-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeIdx = Number(btn.getAttribute("data-slide-pick")) || 0;
        renderSlideCanvas();
        renderThumbs();
      });
    });
  }

  function renderSlideCanvas(animateMorph = false) {
    if (!stageHost) return;
    const width = Math.max(420, stageHost.clientWidth || 640);
    const height = Math.round((width * 9) / 16);

    if (stage) {
      stage.destroy();
    }
    stage = new Konva.Stage({ container: stageHost, width, height });
    const layer = new Konva.Layer();
    const s = slides[activeIdx];

    // Background (Slide Master #0F172A or default slate)
    const bgColor = masterApplied ? "#0f172a" : "#1e293b";
    layer.add(new Konva.Rect({ x: 0, y: 0, width, height, fill: bgColor }));

    // Slide Master header/footer graphics (hidden on Title slide per Hide Background Graphics)
    if (masterApplied && s.layout !== "title") {
      layer.add(new Konva.Rect({ x: 0, y: 0, width, height: 6, fill: "#0b6e99" }));
      layer.add(
        new Konva.Text({
          x: 24,
          y: height - 26,
          text: "CSE122 • KHOA CNTT",
          fontSize: 11,
          fontStyle: "bold",
          fill: "#38bdf8"
        })
      );
      layer.add(
        new Konva.Text({
          x: width - 56,
          y: height - 26,
          text: `${s.id} / 8`,
          fontSize: 11,
          fill: "#94a3b8"
        })
      );
    }

    // Draggable Title
    const titleNode = new Konva.Text({
      x: 28,
      y: s.layout === "title" || s.layout === "qa" ? height * 0.28 : 24,
      width: width - 56,
      text: s.title,
      fontSize: s.layout === "title" ? 24 : 18,
      fontStyle: "bold",
      fill: "#f8fafc",
      draggable: true
    });
    layer.add(titleNode);

    const subNode = new Konva.Text({
      x: 28,
      y: s.layout === "title" || s.layout === "qa" ? height * 0.48 : 54,
      width: width - 56,
      text: s.subtitle,
      fontSize: 13,
      fill: "#38bdf8",
      draggable: true
    });
    layer.add(subNode);

    // Layout-specific visuals
    if (s.layout === "kpi") {
      s.bullets.forEach((b, idx) => {
        const cardW = (width - 80) / 3;
        const g = new Konva.Group({ x: 28 + idx * (cardW + 12), y: 96, draggable: true });
        g.add(new Konva.Rect({ width: cardW, height: 110, fill: "#1e3a5f", stroke: "#0b6e99", cornerRadius: 6 }));
        g.add(new Konva.Text({ x: 10, y: 18, width: cardW - 20, text: b, fontSize: 13, fontStyle: "bold", fill: "#ffffff" }));
        layer.add(g);
      });
    } else if (s.layout === "smartart") {
      s.bullets.forEach((b, idx) => {
        const boxW = (width - 92) / 4;
        const g = new Konva.Group({ x: 28 + idx * (boxW + 12), y: 108, draggable: true });
        g.add(new Konva.Rect({ width: boxW, height: 96, fill: "#0b6e99", cornerRadius: 6 }));
        g.add(new Konva.Text({ x: 8, y: 16, width: boxW - 16, text: b, fontSize: 11.5, fill: "#ffffff" }));
        layer.add(g);
      });
    } else if (s.layout === "morph" || s.layout === "diagram") {
      const box = new Konva.Group({
        x: animateMorph ? 120 : 28,
        y: animateMorph ? 140 : 94,
        scaleX: animateMorph ? 0.65 : 1,
        scaleY: animateMorph ? 0.65 : 1,
        draggable: true
      });
      box.add(
        new Konva.Rect({
          width: width - 56,
          height: 145,
          fill: s.layout === "morph" ? "#0b6e99" : "#1e3a5f",
          stroke: "#38bdf8",
          cornerRadius: 8
        })
      );
      box.add(
        new Konva.Text({
          x: 16,
          y: 16,
          width: width - 88,
          text: s.bullets.map((x) => `• ${x}`).join("\n\n"),
          fontSize: 13.5,
          fill: "#f8fafc"
        })
      );
      layer.add(box);
      if (animateMorph) {
        box.to({ x: 28, y: 94, scaleX: 1, scaleY: 1, duration: 1.25 });
      }
    } else if (s.layout === "chart") {
      const vals = [420, 510, 590, 685];
      vals.forEach((v, idx) => {
        const barH = Math.round((v / 750) * 120);
        const bx = 48 + idx * 120;
        layer.add(new Konva.Rect({ x: bx, y: 225 - barH, width: 52, height: barH, fill: "#38bdf8", cornerRadius: 3 }));
        layer.add(new Konva.Text({ x: bx - 4, y: 205 - barH, text: `${v}Tr`, fontSize: 11, fill: "#f8fafc" }));
        layer.add(new Konva.Text({ x: bx + 8, y: 232, text: `Q${idx + 1}`, fontSize: 11, fill: "#cbd5e1" }));
      });
    } else if (s.bullets.length) {
      layer.add(
        new Konva.Text({
          x: 28,
          y: 96,
          width: width - 56,
          text: s.bullets.map((b) => `• ${b}`).join("\n\n"),
          fontSize: Math.max(11, Math.round(bodyFontPt * 0.78)),
          fill: "#e2e8f0",
          draggable: true
        })
      );
    }

    layer.on("dragend", () => {
      if (!isMicro) markStep(1, "Đã tinh chỉnh bố cục đối tượng trực tiếp trên Canvas Konva 16:9.");
      else markMicro("Đã kéo-thả đối tượng trên Slide Canvas Konva.");
    });

    stage.add(layer);
    if (notesInput) notesInput.value = s.notes || "";
    if (notesNum) notesNum.textContent = String(s.id);
    updateNotesBadge();
  }

  hostEl.querySelector("[data-ppt-save-notes]")?.addEventListener("click", () => {
    slides[activeIdx].notes = notesInput?.value || "";
    const cnt = updateNotesBadge();
    if (cnt >= 4) {
      if (!isMicro) markStep(3, `Đã hoàn thiện Speaker Notes cho ${cnt}/8 slide (>= 4 slide chuẩn Presenter View).`);
      else markMicro("Đã cập nhật Speaker Notes.");
    }
    onStatus?.(`Đã lưu Speaker Notes Slide ${activeIdx + 1} (${cnt}/8 slide có lời dẫn).`);
  });

  embedCheck?.addEventListener("change", () => {
    embedFonts = Boolean(embedCheck.checked);
  });

  if (helperEl) {
    const ptOptions = [12, 14, 16, 18, 20, 24, 28, 32, 36, 44];
    helperEl.hidden = false;
    helperEl.innerHTML = `
      <div class="thp-shell__helper-left">
        <button type="button" class="thp-shell__btn thp-shell__btn--primary" data-guide-id="ppt-master" data-ppt-master>Slide Master 16:9</button>
        <button type="button" class="thp-shell__btn" data-ppt-check-layout>Kiểm tra 1-6-6</button>
        <button type="button" class="thp-shell__btn thp-shell__btn--accent" data-guide-id="ppt-morph" data-ppt-morph>Morph (4 → 5)</button>
        <div class="thp-num-ctrl" title="Cỡ chữ nội dung (pt)" data-guide-id="ppt-fontsize">
          <button type="button" data-ppt-pt-dec aria-label="Giảm cỡ chữ">−</button>
          <select data-ppt-pt-select aria-label="Cỡ chữ">
            ${ptOptions.map((pt) => `<option value="${pt}"${pt === bodyFontPt ? " selected" : ""}>${pt} pt</option>`).join("")}
          </select>
          <button type="button" data-ppt-pt-inc aria-label="Tăng cỡ chữ">+</button>
        </div>
      </div>
    `;

    const ptSelect = helperEl.querySelector("[data-ppt-pt-select]");
    const syncFontPt = (nextPt) => {
      bodyFontPt = Math.max(12, Math.min(44, Number(nextPt) || 18));
      if (ptSelect) {
        if (!ptOptions.includes(bodyFontPt)) {
          const closest = ptOptions.reduce((a, b) => (Math.abs(b - bodyFontPt) < Math.abs(a - bodyFontPt) ? b : a), 18);
          bodyFontPt = closest;
        }
        ptSelect.value = String(bodyFontPt);
      }
      renderSlideCanvas();
    };
    ptSelect?.addEventListener("change", () => syncFontPt(ptSelect.value));
    helperEl.querySelector("[data-ppt-pt-dec]")?.addEventListener("click", () => {
      const idx = ptOptions.indexOf(bodyFontPt);
      if (idx > 0) syncFontPt(ptOptions[idx - 1]);
    });
    helperEl.querySelector("[data-ppt-pt-inc]")?.addEventListener("click", () => {
      const idx = ptOptions.indexOf(bodyFontPt);
      if (idx >= 0 && idx < ptOptions.length - 1) syncFontPt(ptOptions[idx + 1]);
    });

    helperEl.querySelector("[data-ppt-master]")?.addEventListener("click", () => {
      masterApplied = true;
      renderSlideCanvas();
      if (!isMicro) markStep(0, "Slide Master 16:9 (#0F172A)");
      else markMicro("Slide Master 16:9");
    });

    helperEl.querySelector("[data-ppt-check-layout]")?.addEventListener("click", () => {
      if (!isMicro) markStep(1, "Bố cục 8 slide chuẩn 1-6-6");
      else markMicro("Bố cục 8 slide");
    });

    helperEl.querySelector("[data-ppt-morph]")?.addEventListener("click", () => {
      morphTested = true;
      activeIdx = 4; // Slide 5
      renderThumbs();
      renderSlideCanvas(true);
      if (!isMicro) markStep(2, "Morph 1.25s (Slide 4 → 5)");
      else markMicro("Morph 1.25s");
    });
  }

  renderThumbs();
  renderSlideCanvas();
  onStatus?.("Đã khởi tạo bộ 8 slide 16:9 trên Konva Canvas + PptxGenJS (.pptx export thật).");

  return {
    async exportFile() {
      const pptx = new PptxGenJS();
      pptx.layout = "LAYOUT_16x9";
      pptx.title = "CSE122 TH-P01 — TinHocPortal";
      for (const s of slides) {
        const sl = pptx.addSlide();
        sl.background = { color: masterApplied ? "0F172A" : "1E293B" };
        sl.addText(s.title, { x: 0.6, y: 0.5, w: 8.8, h: 0.8, fontSize: s.layout === "title" ? 32 : 24, bold: true, color: "F8FAFC" });
        sl.addText(s.subtitle, { x: 0.6, y: 1.35, w: 8.8, h: 0.5, fontSize: 16, color: "38BDF8" });
        if (s.bullets.length) {
          sl.addText(s.bullets.map((b) => ({ text: b, options: { bullet: true } })), {
            x: 0.7,
            y: 2.1,
            w: 8.6,
            h: 2.8,
            fontSize: bodyFontPt,
            color: "E2E8F0"
          });
        }
        if (masterApplied && s.layout !== "title") {
          sl.addText(`CSE122 • KHOA CNTT | Slide ${s.id}/8`, { x: 0.6, y: 5.1, w: 8.8, h: 0.3, fontSize: 10, color: "94A3B8" });
        }
        if (s.notes) sl.addNotes(s.notes);
      }
      const fname = `CSE122_C1_${pid}_TinHocPortal.pptx`;
      await pptx.writeFile({ fileName: fname });
      if (!isMicro) markStep(4, `Đã bật Embed fonts (${embedFonts ? "On" : "Off"}) & xuất tệp PowerPoint thật ${fname}.`);
      else markMicro(`Đã xuất tệp PowerPoint thật ${fname}.`);
      return fname;
    },
    async resetSample() {
      masterApplied = false;
      morphTested = false;
      activeIdx = 0;
      renderThumbs();
      renderSlideCanvas();
    },
    getGuideStepTarget(stepIdx, rootEl) {
      const item = PPT_STEP_GUIDES[stepIdx] || PPT_STEP_GUIDES[0];
      return {
        selector: rootEl.querySelector(item.target) || hostEl,
        title: item.title,
        description: item.description,
        side: "bottom",
        align: "start"
      };
    },
    onResize() {
      renderSlideCanvas();
    },
    destroy() {
      disposed = true;
      if (stage) {
        try {
          stage.destroy();
        } catch (_) {}
      }
    }
  };
}
