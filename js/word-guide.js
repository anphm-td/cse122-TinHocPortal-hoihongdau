(function () {
  "use strict";

  function compare(root) {
    root.innerHTML = `
      <div class="wg-row"><h2>Chỉnh thông báo câu lạc bộ</h2>
        <div class="wg-switch"><button type="button" aria-pressed="false">Bản nháp</button>
        <button type="button" aria-pressed="true">Bản mẫu</button></div>
      </div>
      <div class="wg-image">
        <img hidden src="../assets/lessons/word01-draft.png?v=2" alt="Bản nháp căn trái, các đoạn sát nhau, chưa có dòng chấm.">
        <img src="../assets/lessons/word01-sample.png" alt="Tiêu đề đậm căn giữa, hai đoạn căn đều và lùi dòng đầu, hai dòng chấm kết thúc thẳng hàng.">
      </div>
      <div class="wg-row wg-files"><span>Xuất từ Microsoft Word</span>
        <a download href="../assets/lessons/word01-draft.docx">Tải bản nháp .docx</a>
        <a download href="../assets/lessons/word01-sample.docx">Tải bản mẫu .docx</a>
      </div>`;
    const buttons = root.querySelectorAll("button");
    const images = root.querySelectorAll("img");
    buttons.forEach((button, i) => {
      button.onclick = () => buttons.forEach((item, j) => {
        item.setAttribute("aria-pressed", String(i === j));
        images[j].hidden = i !== j;
      });
    });
  }

  // Each task has independent controls. Changes remain visible when revisiting it.
  const tasks = [
    {
      name: "Khổ giấy", path: "Layout → Size",
      goal: "Chọn A4 để in thông báo.",
      fields: [["size", "Size", ["Letter", "A4"]]],
      hint: "A4 rộng 21 cm, cao 29,7 cm. Bản mẫu dùng lề trái 3 cm, các lề còn lại 2 cm (Layout → Margins → Custom Margins).",
      test: s => s.size === "A4"
    },
    {
      name: "Tách đoạn", path: "Home → Paragraph → ¶",
      goal: "Bật ¶ rồi tách “Buổi học…” thành đoạn mới.",
      fields: [["marks", "Show/Hide", ["Ẩn", "¶"]], ["break", "Trước “Buổi học…”", ["Shift + Enter", "Enter"]]],
      hint: "¶ kết thúc một đoạn. ↵ chỉ xuống dòng trong cùng đoạn. Các dấu này không in ra giấy.",
      test: s => s.marks === "¶" && s.break === "Enter"
    },
    {
      name: "Căn chữ", path: "Home → Font và Paragraph",
      goal: "In đậm, căn giữa tiêu đề. Căn đều hai bên phần nội dung.",
      fields: [["bold", "Tiêu đề", ["Thường", "B"]], ["title", "Căn tiêu đề", ["Left", "Center", "Right"]],
        ["body", "Căn nội dung", ["Left", "Center", "Right", "Justify"]]],
      hint: "Chọn đoạn rồi nhấn Ctrl + L / E / R / J để căn trái / giữa / phải / đều. Ctrl + B để in đậm. Mẫu dùng Times New Roman 14 pt.",
      test: s => s.bold === "B" && s.title === "Center" && s.body === "Justify"
    },
    {
      name: "Thụt lề", path: "Home → Paragraph ↘ → Indents and Spacing",
      goal: "Thử Hanging, rồi lùi riêng dòng đầu 1 cm.",
      fields: [["indent", "Special", ["(none)", "Hanging", "First line"]], ["by", "By", ["0.5 cm", "1 cm", "1.27 cm"]]],
      hint: "First line lùi dòng đầu. Hanging lùi các dòng sau, hợp với tài liệu tham khảo. Left và Right thu cả khối đoạn. Tránh gõ nhiều dấu cách.",
      test: s => s.indent === "First line" && s.by === "1 cm"
    },
    {
      name: "Giãn dòng", path: "Home → Paragraph ↘ → Spacing",
      goal: "Giãn dòng 1,5 và để cách 6 pt sau mỗi đoạn.",
      fields: [["line", "Line spacing", ["Single", "1.5 lines", "Double"]], ["after", "After", ["0 pt", "6 pt", "12 pt"]]],
      hint: "Line spacing thay đổi khoảng cách giữa các dòng. Before và After thêm khoảng trống trước và sau đoạn.",
      test: s => s.line === "1.5 lines" && s.after === "6 pt"
    },
    {
      name: "Dòng chấm", path: "Home → Paragraph ↘ → Tabs…",
      goal: "Chọn mốc 16 cm, căn phải và chấm dẫn. Nhấn Tab sau nhãn.",
      fields: [["stop", "Tab stop position", ["12 cm", "16 cm"]], ["align", "Alignment", ["Left", "Right"]],
        ["leader", "Leader", ["1 None", "2 ……", "3 ----"]], ["tab", "Sau nhãn", ["Space", "Tab"]]],
      hint: "Trong Word, chọn Right và Leader 2, bấm Set → OK. Gõ nhãn rồi nhấn Tab. Mốc 16 cm bằng chiều rộng A4 trừ lề trái và phải của mẫu.",
      test: s => s.stop === "16 cm" && s.align === "Right" && s.leader === "2 ……" && s.tab === "Tab"
    }
  ];

  function preview(i, s) {
    if (i === 0) {
      const a4 = s.size === "A4";
      return `<div class="wg-size" style="aspect-ratio:${a4 ? '210/297' : '216/279'}">
        <div><b>${s.size}</b><br>${a4 ? "21 × 29,7" : "21,59 × 27,94"} cm</div></div>`;
    }
    if (i === 5) {
      const right = s.align === "Right";
      const leader = s.leader[0] === "2" ? "dotted" : s.leader[0] === "3" ? "dashed" : "none";
      const pos = parseInt(s.stop, 10) / 16 * 100;
      return `<div class="wg-ruler"><span style="width:${pos}%;text-align:right">${s.stop} ${right ? "┘" : "└"}</span></div>` +
        ["Họ và tên", "Lớp"].map(label => `<div class="wg-line" style="width:${pos}%">${label}
          ${s.tab === "Tab" ? '<span style="border-bottom-style:' + leader + '"></span>' : ""}
        </div>`).join("");
    }
    const mark = i === 1 && s.marks === "¶";
    const split = i !== 1 || s.break === "Enter";
    const indent = i === 3 ? parseFloat(s.by) * 1.8 : 1.8;
    const hanging = i === 3 && s.indent === "Hanging";
    const distance = i === 3 && s.indent === "(none)" ? 0 : indent;
    const spacing = i === 4 ? parseInt(s.after, 10) / 14 : 6 / 14;
    const line = i === 4 ? {Single:1.15,"1.5 lines":1.72,Double:2.3}[s.line] : 1.35;
    const title = i === 3 || i === 4 ? "" : `<div style="text-align:${s.title.toLowerCase()};font-weight:${s.bold === "B" ? 700 : 400}">THÔNG BÁO SINH HOẠT CÂU LẠC BỘ${mark ? "¶" : ""}</div>`;
    const first = "Câu lạc bộ Tin học tổ chức buổi thực hành soạn thảo văn bản dành cho sinh viên năm nhất. Các bạn mang theo máy tính để cùng hoàn thành phiếu đăng ký.";
    const next = "Buổi học bắt đầu lúc 8 giờ sáng thứ Bảy tại phòng máy A2. Sinh viên vui lòng có mặt trước giờ học 10 phút.";
    return title + `<div style="text-align:${i === 2 ? s.body.toLowerCase() : 'justify'};line-height:${line}">
      ${(split ? [first,next] : [first + (mark ? "↵" : "") + "<br>" + next]).map(t =>
        `<div style="margin-top:${spacing}em;padding-left:${hanging ? distance : 0}em;text-indent:${hanging ? -distance : distance}em">${t}${mark ? "¶" : ""}</div>`).join("")}</div>`;
  }

  function mount(root, complete) {
    const state = {};
    tasks.forEach(t => t.fields.forEach(([key,,values]) => { state[key] = values[0]; }));
    const guide = document.createElement("section");
    guide.className = "wg";
    root.append(guide);
    guide.innerHTML = `
      <div class="wg-nav">${tasks.map((t,i) => `<button type="button">${i+1}. ${t.name}</button>`).join("")}</div>
      <h3 tabindex="-1"></h3>
      <div class="wg-window">
        <div class="wg-path"></div>
        <div class="wg-tools"></div>
        <div class="wg-canvas"><div class="wg-paper"></div></div>
      </div>
      <div class="wg-row"><span role="status"></span><button type="button" class="btn btn--primary btn--sm">Tiếp theo →</button></div>
      <details class="ch1-optional"><summary>Cách làm trong Word</summary><p></p></details>
      <details class="ch1-optional"><summary>Tự làm trên bản nháp và kiểm tra với AI</summary>
        <p>Mở bản nháp, đổi Letter sang A4. Bật ¶ và thay ↵ trước “Buổi học…” bằng Enter. Định dạng tiêu đề, hai đoạn và dòng chấm theo mẫu. Đổi tên câu lạc bộ. Bật ¶ để tìm dấu cách thừa và so với bản mẫu.</p>
        <p>Nếu dùng AI, hãy ẩn dữ liệu cá nhân và nêu bối cảnh, mục tiêu, nguồn, yêu cầu (CGSE). Ví dụ “Tôi soạn thông báo CLB. Hãy rà lỗi và đề xuất cách chia đoạn cho bản nháp dưới đây. Giữ nguyên giờ, địa điểm và chỉ trả văn bản thuần.”</p>
        <p>Dán bằng Keep Text Only. Đối chiếu lại thông tin và định dạng trong Word.</p>
      </details>`;
    const tabs = guide.querySelectorAll(".wg-nav button");
    const next = guide.querySelector(".wg-row button");
    const tools = guide.querySelector(".wg-tools");
    const heading = guide.querySelector("h3");
    let current = 0;
    const tried = new Set();
    function update() {
      const task = tasks[current];
      const remaining = tasks.filter(t => !t.test(state));
      tabs.forEach((tab,i) => {
        tab.textContent = (tasks[i].test(state) ? "✓ " : (i+1) + ". ") + tasks[i].name;
        tab.setAttribute("aria-current", i === current ? "step" : "false");
      });
      const paper = guide.querySelector(".wg-paper");
      paper.classList.toggle("wg-plain", current === 0);
      paper.innerHTML = preview(current, state);
      guide.querySelector("[role=status]").textContent = !remaining.length ? "Đã làm đúng cả 6 bước." :
        (task.test(state) ? "Đúng rồi! " : tried.has(current) ? "Chưa khớp mẫu. " : "Đã làm đúng ") + (tasks.length - remaining.length) + "/6 bước";
      next.hidden = !remaining.length;
      next.textContent = current === tasks.length - 1 ? "Xem bước còn thiếu" : "Tiếp theo →";
      if (!remaining.length) complete();
    }
    function open(i, focus) {
      current = i;
      const task = tasks[i];
      heading.textContent = task.goal;
      guide.querySelector(".wg-path").textContent = task.path;
      guide.querySelector("details p").textContent = task.hint;
      tools.innerHTML = task.fields.map(([key,label,values]) =>
        `<label>${label}<select name="${key}">${values.map(value =>
          `<option${state[key] === value ? " selected" : ""}>${value}</option>`).join("")}</select></label>`).join("");
      update();
      if (focus) {
        heading.focus({preventScroll:true});
        heading.scrollIntoView({block:"nearest"});
      }
    }
    tools.onchange = e => { tried.add(current); state[e.target.name] = e.target.value; update(); };
    tabs.forEach((tab,i) => { tab.onclick = () => open(i, false); });
    next.onclick = () => open(current < tasks.length - 1 ? current + 1 : tasks.findIndex(t => !t.test(state)), true);
    open(0, false);
  }
  window.THPWordGuide = {compare, mount};
})();
