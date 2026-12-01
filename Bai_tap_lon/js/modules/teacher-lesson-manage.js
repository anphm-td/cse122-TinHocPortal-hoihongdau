const CUSTOM_LESSONS_KEY = "thp_custom_lessons_v1";
const CHAPTERS_CONFIG_KEY = "thp_chapters_config_v1";
const HIDDEN_LESSONS_KEY = "thp_hidden_lessons_v1";

const DEFAULT_CHAPTERS = [
  { id: 1, zoneLabel: "TẦNG 1 · MẶT TRỜI", title: "Chương 1 • Tin văn phòng & Ứng dụng phổ thông", depthRange: "0m – 200m", depthMax: 200, color: "#0ea5e9", boss: "Cá Mập Trắng Lớn" },
  { id: 2, zoneLabel: "TẦNG 2 · CHẠNG VẠNG", title: "Chương 2 • Hệ điều hành & Máy tính cơ bản", depthRange: "200m – 1.000m", depthMax: 1000, color: "#3b82f6", boss: "Mực Khổng Lồ" },
  { id: 3, zoneLabel: "TẦNG 3 · NỬA ĐÊM", title: "Chương 3 • Mạng máy tính & Internet", depthRange: "1.000m – 4.000m", depthMax: 4000, color: "#06b6d4", boss: "Cá Cần Câu Vực Sâu" },
  { id: 4, zoneLabel: "TẦNG 4 · VỰC THẲM", title: "Chương 4 • An toàn & Bảo mật thông tin", depthRange: "4.000m – 6.000m", depthMax: 6000, color: "#14b8a6", boss: "Cá Răng Nanh Vực Thẳm" },
  { id: 5, zoneLabel: "TẦNG 5 · RÃNH MARIANA", title: "Chương 5 • Tư duy thuật toán", depthRange: "6.000m – 11.000m", depthMax: 11000, color: "#8b5cf6", boss: "Cá Ốc Rãnh Mariana" }
];

const BUILTIN_LESSONS = [
  { id: "c1-b1", chapterId: 1, title: "Word: Định dạng báo cáo chuẩn & Styles", duration: "15 phút" },
  { id: "c1-b2", chapterId: 1, title: "Word: Bảng biểu, Header/Footer & Đánh số trang", duration: "12 phút" },
  { id: "c1-b3", chapterId: 1, title: "Word: Trộn thư hàng loạt (Mail Merge)", duration: "15 phút" },
  { id: "c1-b4", chapterId: 1, title: "Excel: Địa chỉ ô & 5 hàm thống kê nền tảng", duration: "15 phút" },
  { id: "c1-b5", chapterId: 1, title: "Excel: Hàm IF, VLOOKUP & Lọc dữ liệu", duration: "15 phút" },
  { id: "c1-b6", chapterId: 1, title: "Excel: Trực quan hóa dữ liệu bằng Biểu đồ", duration: "12 phút" },
  { id: "c1-b7", chapterId: 1, title: "PowerPoint: Thiết kế Slide chuẩn & Trình chiếu", duration: "12 phút" },
  { id: "c1-b8", chapterId: 1, title: "Ứng dụng phổ thông thiết yếu cho sinh viên", duration: "12 phút" },
  { id: "c2-b1", chapterId: 2, title: "Phần cứng, Phần mềm & Đơn vị dữ liệu", duration: "10 phút" },
  { id: "c2-b2", chapterId: 2, title: "Hệ điều hành: Windows, macOS & Linux", duration: "12 phút" },
  { id: "c2-b3", chapterId: 2, title: "Quản lý Đa cửa sổ & Snap Windows", duration: "10 phút" },
  { id: "c2-b4", chapterId: 2, title: "Quản lý Tệp tin, Thư mục & 9 ký tự cấm", duration: "15 phút" },
  { id: "c2-b5", chapterId: 2, title: "Task Manager & Bộ phím tắt vàng hệ thống", duration: "10 phút" },
  { id: "c3-b1", chapterId: 3, title: "Phân loại mạng LAN, MAN, WAN & Thiết bị", duration: "12 phút" },
  { id: "c3-b2", chapterId: 3, title: "Địa chỉ IP, Tên miền & Hệ thống DNS", duration: "12 phút" },
  { id: "c3-b3", chapterId: 3, title: "Web, URL & Giao thức HTTP, HTTPS, FTP, SMTP", duration: "12 phút" },
  { id: "c3-b4", chapterId: 3, title: "Tìm kiếm học thuật & Kiểm chứng nguồn tin", duration: "12 phút" },
  { id: "c3-b5", chapterId: 3, title: "Email chuyên nghiệp & Phân quyền Đám mây", duration: "12 phút" },
  { id: "c4-b1", chapterId: 4, title: "Bộ ba CIA & Bảo vệ dữ liệu cá nhân", duration: "10 phút" },
  { id: "c4-b2", chapterId: 4, title: "Mật khẩu mạnh & Xác thực 2 yếu tố (2FA)", duration: "12 phút" },
  { id: "c4-b3", chapterId: 4, title: "Nhận diện Lừa đảo trực tuyến (Phishing)", duration: "12 phút" },
  { id: "c4-b4", chapterId: 4, title: "Mã độc (Malware) & Tường lửa (Firewall)", duration: "12 phút" },
  { id: "c4-b5", chapterId: 4, title: "An toàn Wi-Fi công cộng, Backup & Bản quyền số", duration: "10 phút" },
  { id: "c5-b1", chapterId: 5, title: "Tư duy tính toán & Xác định Input / Output", duration: "12 phút" },
  { id: "c5-b2", chapterId: 5, title: "Thuật toán & 5 tính chất bắt buộc", duration: "12 phút" },
  { id: "c5-b3", chapterId: 5, title: "Lưu đồ thuật toán (Flowchart – 5 hình khối)", duration: "15 phút" },
  { id: "c5-b4", chapterId: 5, title: "Cấu trúc Tuần tự & Rẽ nhánh (IF – ELSE)", duration: "12 phút" },
  { id: "c5-b5", chapterId: 5, title: "Cấu trúc Lặp (FOR/WHILE) & Tìm kiếm cơ bản", duration: "15 phút" }
];

let chaptersConfig = JSON.parse(localStorage.getItem(CHAPTERS_CONFIG_KEY) || "null") || DEFAULT_CHAPTERS.map(c => ({ ...c }));
let savedLessons = JSON.parse(localStorage.getItem(CUSTOM_LESSONS_KEY) || "[]");
let hiddenLessonIds = new Set(JSON.parse(localStorage.getItem(HIDDEN_LESSONS_KEY) || "[]"));
let editingId = null;
let currentSourceFile = "Thiết kế Block thủ công";

function persistHiddenLessons() {
  localStorage.setItem(HIDDEN_LESSONS_KEY, JSON.stringify([...hiddenLessonIds]));
}

function saveChaptersConfig() {
  localStorage.setItem(CHAPTERS_CONFIG_KEY, JSON.stringify(chaptersConfig));
}

function showChapterBanner(type, html) {
  const el = document.getElementById("chapterBanner");
  if (!el) return;
  el.className = `status-banner show ${type}`;
  el.innerHTML = html;
}

function renderChapterManager() {
  const list = document.getElementById("chapterMgrList");
  const select = document.getElementById("chapterInput");
  const prevVal = select.value;

  if (!chaptersConfig.length) {
    list.innerHTML = `<div class="empty-state">Chưa có chương học nào. Hãy thêm chương mới bên dưới hoặc bấm <strong>Khôi phục 5 chương mặc định</strong>!</div>`;
    select.innerHTML = `<option value="">-- Chưa có chương nào --</option>`;
    return;
  }

  list.innerHTML = chaptersConfig.map((ch, idx) => `
    <div class="chapter-mgr-row">
      <span class="chapter-color-dot" style="background:${ch.color};"></span>
      <input
        type="text"
        value="${escapeHtml(ch.title)}"
        aria-label="Tên chương"
        placeholder="Đặt tên chương..."
        onchange="renameChapter(${idx}, 'title', this.value)"
      />
      <input
        type="text"
        class="mono"
        value="${escapeHtml(ch.depthRange)}"
        aria-label="Độ sâu tầng"
        placeholder="Độ sâu (VD: 0m – 200m)"
        onchange="renameChapter(${idx}, 'depthRange', this.value)"
      />
      <input
        type="text"
        value="${escapeHtml(ch.boss)}"
        aria-label="Tên Trùm cuối"
        placeholder="Tên Trùm cuối..."
        onchange="renameChapter(${idx}, 'boss', this.value)"
      />
      <button type="button" class="btn btn-danger-outline btn-sm" onclick="deleteChapter(${ch.id})">🗑️ Xóa</button>
    </div>
  `).join("");

  select.innerHTML = chaptersConfig.map(ch =>
    `<option value="${ch.id}">${escapeHtml(ch.title)} (${escapeHtml(ch.depthRange)})</option>`
  ).join("");

  if (chaptersConfig.some(c => String(c.id) === prevVal)) {
    select.value = prevVal;
  }

  const builtinChSelect = document.getElementById("filterBuiltinChapter");
  if (builtinChSelect) {
    const prevBuiltinCh = builtinChSelect.value;
    builtinChSelect.innerHTML = `<option value="all">Tất cả các chương</option>` + chaptersConfig.map(ch =>
      `<option value="${ch.id}">${escapeHtml(ch.title)}</option>`
    ).join("");
    if (prevBuiltinCh === "all" || chaptersConfig.some(c => String(c.id) === prevBuiltinCh)) {
      builtinChSelect.value = prevBuiltinCh;
    }
  }
}

function renameChapter(idx, field, value) {
  const val = value.trim();
  if (!chaptersConfig[idx]) return;
  if (field === "title" && val.length < 3) {
    showChapterBanner("err", "Tên chương phải có ít nhất 3 ký tự.");
    renderChapterManager();
    return;
  }
  chaptersConfig[idx][field] = val || chaptersConfig[idx][field];
  saveChaptersConfig();
  renderChapterManager();
  renderLessonsTable();
  renderBuiltinLessonsTable();
  showChapterBanner("ok", `✓ Đã cập nhật chương <strong>"${escapeHtml(chaptersConfig[idx].title)}"</strong> và đồng bộ sang trang Sinh viên!`);
}

function deleteChapter(chapterId) {
  const target = chaptersConfig.find(c => c.id === chapterId);
  if (!target) return;
  if (!confirm(`Bạn có chắc muốn xóa "${target.title}"? Các bài giảng tự tạo thuộc chương này sẽ được chuyển sang Lưu trữ.`)) {
    return;
  }
  chaptersConfig = chaptersConfig.filter(c => c.id !== chapterId);
  savedLessons.forEach(l => {
    if (Number(l.chapterId) === Number(chapterId)) {
      l.status = "archived";
    }
  });
  saveChaptersConfig();
  persistLessons();
  renderChapterManager();
  renderLessonsTable();
  renderBuiltinLessonsTable();
  showChapterBanner("warn", `🗑️ Đã xóa chương <strong>"${escapeHtml(target.title)}"</strong> khỏi hệ thống.`);
}

document.getElementById("addChapterBtn").addEventListener("click", () => {
  const titleEl = document.getElementById("newChapterTitle");
  const depthEl = document.getElementById("newChapterDepth");
  const bossEl = document.getElementById("newChapterBoss");
  const colorEl = document.getElementById("newChapterColor");

  const title = titleEl.value.trim();
  if (title.length < 3) {
    showChapterBanner("err", "Vui lòng nhập tên chương mới (ít nhất 3 ký tự).");
    return;
  }
  const nextId = chaptersConfig.reduce((m, c) => Math.max(m, Number(c.id)), 0) + 1;
  const newCh = {
    id: nextId,
    zoneLabel: `TẦNG ${chaptersConfig.length + 1} · MỚI`,
    title,
    depthRange: depthEl.value.trim() || "Tùy chỉnh",
    depthMax: 11000,
    color: colorEl.value,
    boss: bossEl.value.trim() || "Trùm Đại Dương"
  };
  chaptersConfig.push(newCh);
  saveChaptersConfig();
  titleEl.value = "";
  depthEl.value = "";
  bossEl.value = "";
  renderChapterManager();
  document.getElementById("chapterInput").value = String(nextId);
  showChapterBanner("ok", `✓ Đã thêm chương mới <strong>"${escapeHtml(title)}"</strong>!`);
});

document.getElementById("resetChaptersBtn").addEventListener("click", () => {
  if (!confirm("Khôi phục lại 5 chương mặc định của TinHocPortal?")) return;
  chaptersConfig = DEFAULT_CHAPTERS.map(c => ({ ...c }));
  saveChaptersConfig();
  renderChapterManager();
  renderLessonsTable();
  renderBuiltinLessonsTable();
  showChapterBanner("info", "↺ Đã khôi phục 5 chương mặc định.");
});

// 2 dạng block cốt lõi: 'heading' (Tiêu đề) và 'content' (Nội dung + tùy chọn Ảnh/Video minh họa + Bảng + Cỡ chữ)
let blocks = [
  { id: "blk-1", type: "heading", level: "h2", fontSize: 20, align: "left", color: "#38bdf8", text: "1. Giới thiệu bài học" },
  {
    id: "blk-2", type: "content", style: "paragraph", fontSize: 14,
    html: "Nhập nội dung lý thuyết tại đây. Bạn có thể định dạng <strong>in đậm</strong>, <em>in nghiêng</em>, chèn bảng biểu hoặc đính kèm ảnh/video minh họa.",
    mediaType: "none", mediaUrl: "", mediaCaption: ""
  }
];

let sonarStepsDraft = [
  { text: "Mở tab Mailings → Start Mail Merge.", keys: "ALT + M" },
  { text: "Xem trước kết quả từng thư bằng Preview Results.", keys: "ALT + SHIFT + K" }
];

const importBanner = document.getElementById("importBanner");

function showBanner(type, htmlMsg) {
  importBanner.className = `status-banner show ${type}`;
  importBanner.innerHTML = htmlMsg;
}

function escapeHtml(str = "") {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function toYoutubeEmbed(url) {
  const m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/);
  return m ? `https://www.youtube.com/embed/${m[1]}` : null;
}

// ==================== 1. RENDER 2 DẠNG BLOCK (TIÊU ĐỀ & NỘI DUNG + ẢNH/VIDEO) ====================
function renderBlocks() {
  const list = document.getElementById("blocksList");
  document.getElementById("blockCountLabel").textContent = blocks.length;

  if (blocks.length === 0) {
    list.innerHTML = `<div class="empty-state">Chưa có Block nào. Hãy bấm <strong>+ Block Tiêu đề</strong> hoặc <strong>+ Block Nội dung</strong> ở thanh trên!</div>`;
    return;
  }

  list.innerHTML = blocks.map((b, idx) => {
    if (b.type === "heading") {
      const fSize = b.fontSize || (b.level === "h1" ? 26 : b.level === "h3" ? 16 : 20);
      return `
        <article class="lesson-block-item type-heading" data-idx="${idx}">
          <div class="block-head">
            <span class="block-tag tag-heading">BLOCK TIÊU ĐỀ #${idx + 1}</span>
            <div class="block-controls">
              <select class="mini-select" onchange="changeHeadingLevel(${idx}, this.value)" title="Cấp độ tiêu đề">
                <option value="h1" ${b.level === "h1" ? "selected" : ""}>H1 Lớn</option>
                <option value="h2" ${b.level === "h2" ? "selected" : ""}>H2 Mục</option>
                <option value="h3" ${b.level === "h3" ? "selected" : ""}>H3 Nhỏ</option>
              </select>
              <div class="size-ctrl" title="Tăng / giảm cỡ chữ tiêu đề">
                <button type="button" onclick="adjustBlockFontSize(${idx}, -2)">A-</button>
                <span class="mono">${fSize}px</span>
                <button type="button" onclick="adjustBlockFontSize(${idx}, 2)">A+</button>
              </div>
              <select class="mini-select" onchange="updateBlockField(${idx}, 'align', this.value)" title="Căn lề">
                <option value="left" ${b.align === "left" ? "selected" : ""}>Căn trái</option>
                <option value="center" ${b.align === "center" ? "selected" : ""}>Căn giữa</option>
              </select>
              <select class="mini-select" onchange="updateBlockField(${idx}, 'color', this.value)" title="Màu nhấn">
                <option value="#f0f9ff" ${b.color === "#f0f9ff" ? "selected" : ""}>Trắng sáng</option>
                <option value="#38bdf8" ${b.color === "#38bdf8" ? "selected" : ""}>Xanh Cyan</option>
                <option value="#2dd4bf" ${b.color === "#2dd4bf" ? "selected" : ""}>Xanh Ngọc</option>
                <option value="#fbbf24" ${b.color === "#fbbf24" ? "selected" : ""}>Vàng Hổ Phách</option>
              </select>
              <button type="button" class="mini-icon-btn" onclick="moveBlock(${idx}, -1)" title="Lên">↑</button>
              <button type="button" class="mini-icon-btn" onclick="moveBlock(${idx}, 1)" title="Xuống">↓</button>
              <button type="button" class="mini-icon-btn del" onclick="removeBlock(${idx})" title="Xóa block">&times;</button>
            </div>
          </div>
          <input
            type="text"
            class="heading-input"
            style="font-size:${fSize}px; text-align:${b.align}; color:${b.color};"
            value="${escapeHtml(b.text)}"
            placeholder="Nhập tiêu đề mục bài giảng..."
            oninput="blocks[${idx}].text = this.value"
          />
        </article>
      `;
    }

    // Block Nội dung (có định dạng + tăng giảm cỡ chữ + tạo bảng + đính kèm Ảnh/Video minh họa)
    const cSize = b.fontSize || 14;
    const ytEmbed = b.mediaType === "video" ? toYoutubeEmbed(b.mediaUrl || "") : null;
    let mediaPreviewHtml = "";
    if (b.mediaType === "image" && b.mediaUrl) {
      mediaPreviewHtml = `
        <div class="media-preview">
          <img src="${escapeHtml(b.mediaUrl)}" alt="${escapeHtml(b.mediaCaption || 'Ảnh minh họa')}" />
        </div>`;
    } else if (b.mediaType === "video" && b.mediaUrl) {
      mediaPreviewHtml = ytEmbed
        ? `<div class="media-preview"><iframe src="${ytEmbed}" allowfullscreen title="Video minh họa"></iframe></div>`
        : `<div class="media-preview"><video src="${escapeHtml(b.mediaUrl)}" controls></video></div>`;
    }

    return `
      <article class="lesson-block-item type-content" data-idx="${idx}">
        <div class="block-head">
          <span class="block-tag tag-content">BLOCK NỘI DUNG #${idx + 1}</span>
          <div class="block-controls">
            <select class="mini-select" onchange="updateBlockField(${idx}, 'style', this.value)" title="Kiểu hiển thị">
              <option value="paragraph" ${b.style === "paragraph" ? "selected" : ""}>Đoạn văn</option>
              <option value="callout" ${b.style === "callout" ? "selected" : ""}>Hộp nhấn mạnh</option>
              <option value="bullet" ${b.style === "bullet" ? "selected" : ""}>Danh sách ý</option>
            </select>
            <div class="size-ctrl" title="Tăng / giảm cỡ chữ nội dung">
              <button type="button" onclick="adjustBlockFontSize(${idx}, -1)">A-</button>
              <span class="mono">${cSize}px</span>
              <button type="button" onclick="adjustBlockFontSize(${idx}, 1)">A+</button>
            </div>
            <select class="mini-select" onchange="updateBlockField(${idx}, 'mediaType', this.value)" title="Đính kèm minh họa">
              <option value="none" ${b.mediaType === "none" ? "selected" : ""}>Không media</option>
              <option value="image" ${b.mediaType === "image" ? "selected" : ""}>🖼️ Kèm Ảnh</option>
              <option value="video" ${b.mediaType === "video" ? "selected" : ""}>🎬 Kèm Video</option>
            </select>
            <button type="button" class="mini-icon-btn" onclick="moveBlock(${idx}, -1)" title="Lên">↑</button>
            <button type="button" class="mini-icon-btn" onclick="moveBlock(${idx}, 1)" title="Xuống">↓</button>
            <button type="button" class="mini-icon-btn del" onclick="removeBlock(${idx})" title="Xóa block">&times;</button>
          </div>
        </div>

        <div class="format-bar" id="fmt-bar-${idx}">
          <button type="button" class="fmt-btn" data-cmd="bold" aria-pressed="false" onmousedown="event.preventDefault()" onclick="formatEditable(${idx}, 'bold')" title="In đậm (Ctrl+B)">B</button>
          <button type="button" class="fmt-btn" data-cmd="italic" aria-pressed="false" style="font-style:italic;" onmousedown="event.preventDefault()" onclick="formatEditable(${idx}, 'italic')" title="In nghiêng (Ctrl+I)">I</button>
          <button type="button" class="fmt-btn" data-cmd="underline" aria-pressed="false" style="text-decoration:underline;" onmousedown="event.preventDefault()" onclick="formatEditable(${idx}, 'underline')" title="Gạch chân (Ctrl+U)">U</button>
          <button type="button" class="fmt-btn" data-cmd="insertUnorderedList" aria-pressed="false" onmousedown="event.preventDefault()" onclick="formatEditable(${idx}, 'insertUnorderedList')" title="Danh sách gạch đầu dòng">• Danh sách</button>
          <button type="button" class="fmt-btn" onmousedown="event.preventDefault()" onclick="formatEditable(${idx}, 'removeFormat')" title="Xóa định dạng đang chọn">Xóa định dạng</button>

          <div class="table-mini-picker" title="Chọn số hàng × số cột rồi bấm Chèn bảng">
            <input type="number" id="tbl-rows-${idx}" min="2" max="10" value="3" aria-label="Số hàng" />
            <span style="font-size:11px; color:var(--text-muted);">×</span>
            <input type="number" id="tbl-cols-${idx}" min="2" max="8" value="3" aria-label="Số cột" />
            <button type="button" class="fmt-btn" onclick="insertBlockTable(${idx})">📊 Chèn bảng</button>
            <button type="button" class="fmt-btn" onclick="addTableRow(${idx})" title="Thêm 1 hàng vào bảng cuối">+ Hàng</button>
            <button type="button" class="fmt-btn" onclick="addTableCol(${idx})" title="Thêm 1 cột vào bảng cuối">+ Cột</button>
            <button type="button" class="fmt-btn danger" onclick="removeBlockTable(${idx})" title="Xóa bảng cuối trong block này">Xóa bảng</button>
          </div>
        </div>

        <div
          class="content-editable-dark style-${b.style}"
          id="editable-${idx}"
          data-block-idx="${idx}"
          style="font-size:${cSize}px;"
          contenteditable="true"
          oninput="blocks[${idx}].html = this.innerHTML; updateFormatToolbarState(${idx});"
          onkeyup="updateFormatToolbarState(${idx})"
          onmouseup="updateFormatToolbarState(${idx})"
          onfocus="updateFormatToolbarState(${idx})"
        >${b.html || ""}</div>

        ${b.mediaType !== "none" ? `
          <div class="media-attach-box">
            <div class="media-row">
              <input
                type="text"
                value="${escapeHtml(b.mediaUrl || "")}"
                placeholder="${b.mediaType === "image" ? "Dán URL ảnh hoặc chọn ảnh từ máy..." : "Dán link YouTube (https://youtu.be/...) hoặc URL .mp4..."}"
                onchange="updateBlockField(${idx}, 'mediaUrl', this.value.trim())"
              />
              ${b.mediaType === "image" ? `
                <label class="btn btn-outline btn-sm" style="margin:0;">
                  📂 Tải ảnh
                  <input type="file" accept="image/*" hidden onchange="uploadBlockImage(${idx}, this.files[0])" />
                </label>
                <button type="button" class="btn btn-outline btn-sm" onclick="updateBlockField(${idx}, 'mediaUrl', '../assets/image-3.png')">Ảnh biển mẫu</button>
              ` : `
                <label class="btn btn-outline btn-sm" style="margin:0;">
                  🎬 Tải MP4
                  <input type="file" accept="video/mp4,video/webm" hidden onchange="uploadBlockVideo(${idx}, this.files[0])" />
                </label>
              `}
            </div>
            <div class="media-row" style="margin-bottom:0;">
              <input
                type="text"
                value="${escapeHtml(b.mediaCaption || "")}"
                placeholder="Chú thích ngắn cho ảnh / video minh họa..."
                oninput="blocks[${idx}].mediaCaption = this.value"
              />
            </div>
            ${mediaPreviewHtml}
          </div>
        ` : ""}
      </article>
    `;
  }).join("");
}

function updateBlockField(idx, field, value) {
  if (!blocks[idx]) return;
  blocks[idx][field] = value;
  renderBlocks();
}

function changeHeadingLevel(idx, level) {
  if (!blocks[idx]) return;
  blocks[idx].level = level;
  blocks[idx].fontSize = level === "h1" ? 26 : level === "h3" ? 16 : 20;
  renderBlocks();
}

function adjustBlockFontSize(idx, delta) {
  const b = blocks[idx];
  if (!b) return;
  const min = b.type === "heading" ? 14 : 12;
  const max = b.type === "heading" ? 42 : 28;
  const cur = b.fontSize || (b.type === "heading" ? 20 : 14);
  b.fontSize = Math.min(max, Math.max(min, cur + delta));
  renderBlocks();
}

function insertBlockTable(idx) {
  const el = document.getElementById(`editable-${idx}`);
  if (!el) return;
  const rows = Math.min(10, Math.max(2, Number(document.getElementById(`tbl-rows-${idx}`)?.value) || 3));
  const cols = Math.min(8, Math.max(2, Number(document.getElementById(`tbl-cols-${idx}`)?.value) || 3));

  let headCells = "";
  for (let c = 1; c <= cols; c++) headCells += `<th>Cột ${c}</th>`;
  let bodyRows = "";
  for (let r = 1; r < rows; r++) {
    let tds = "";
    for (let c = 1; c <= cols; c++) tds += `<td>Dữ liệu ${r}.${c}</td>`;
    bodyRows += `<tr>${tds}</tr>`;
  }
  const tableHtml = `<table><thead><tr>${headCells}</tr></thead><tbody>${bodyRows}</tbody></table><p></p>`;
  el.innerHTML += tableHtml;
  blocks[idx].html = el.innerHTML;
}

function addTableRow(idx) {
  const el = document.getElementById(`editable-${idx}`);
  if (!el) return;
  const tables = el.querySelectorAll("table");
  const tbl = tables[tables.length - 1];
  if (!tbl) {
    insertBlockTable(idx);
    return;
  }
  const colCount = tbl.rows[0]?.cells.length || 3;
  const tbody = tbl.tBodies[0] || tbl;
  const tr = document.createElement("tr");
  for (let c = 0; c < colCount; c++) {
    const td = document.createElement("td");
    td.textContent = "Nội dung mới";
    tr.appendChild(td);
  }
  tbody.appendChild(tr);
  blocks[idx].html = el.innerHTML;
}

function addTableCol(idx) {
  const el = document.getElementById(`editable-${idx}`);
  if (!el) return;
  const tables = el.querySelectorAll("table");
  const tbl = tables[tables.length - 1];
  if (!tbl) {
    insertBlockTable(idx);
    return;
  }
  Array.from(tbl.rows).forEach((row, rIdx) => {
    const cell = document.createElement(rIdx === 0 && row.parentElement.tagName === "THEAD" ? "th" : "td");
    cell.textContent = rIdx === 0 ? `Cột ${row.cells.length + 1}` : "Dữ liệu";
    row.appendChild(cell);
  });
  blocks[idx].html = el.innerHTML;
}

function removeBlockTable(idx) {
  const el = document.getElementById(`editable-${idx}`);
  if (!el) return;
  const tables = el.querySelectorAll("table");
  const tbl = tables[tables.length - 1];
  if (!tbl) return;
  tbl.remove();
  blocks[idx].html = el.innerHTML;
}

function updateFormatToolbarState(idx) {
  const bar = document.getElementById(`fmt-bar-${idx}`);
  const el = document.getElementById(`editable-${idx}`);
  if (!bar || !el) return;

  const sel = window.getSelection();
  const isInside = document.activeElement === el || (sel && sel.anchorNode && el.contains(sel.anchorNode));
  const toggleBtns = bar.querySelectorAll(".fmt-btn[data-cmd]");

  toggleBtns.forEach(btn => {
    const cmd = btn.getAttribute("data-cmd");
    let active = false;
    if (isInside && cmd) {
      try {
        active = Boolean(document.queryCommandState(cmd));
      } catch (e) {
        active = false;
      }
    }
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

function formatEditable(idx, cmd) {
  const el = document.getElementById(`editable-${idx}`);
  if (!el) return;
  if (document.activeElement !== el) {
    el.focus();
  }
  document.execCommand(cmd, false, null);
  blocks[idx].html = el.innerHTML;
  updateFormatToolbarState(idx);
}

document.addEventListener("selectionchange", () => {
  const sel = window.getSelection();
  if (!sel || !sel.anchorNode) return;
  const host = sel.anchorNode.nodeType === 1
    ? sel.anchorNode.closest(".content-editable-dark")
    : sel.anchorNode.parentElement?.closest(".content-editable-dark");
  if (!host) return;
  const idx = Number(host.getAttribute("data-block-idx"));
  if (!Number.isNaN(idx)) updateFormatToolbarState(idx);
});

function uploadBlockImage(idx, file) {
  if (!file) return;
  if (file.size > 2 * 1024 * 1024) {
    showBanner("warn", "Ảnh nên dưới 2MB để lưu mượt vào LocalStorage.");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    blocks[idx].mediaUrl = reader.result;
    if (!blocks[idx].mediaCaption) blocks[idx].mediaCaption = file.name;
    renderBlocks();
  };
  reader.readAsDataURL(file);
}

function uploadBlockVideo(idx, file) {
  if (!file) return;
  blocks[idx].mediaUrl = URL.createObjectURL(file);
  if (!blocks[idx].mediaCaption) blocks[idx].mediaCaption = `${file.name} (xem thử trong phiên hiện tại)`;
  renderBlocks();
}

function moveBlock(idx, delta) {
  const target = idx + delta;
  if (target < 0 || target >= blocks.length) return;
  [blocks[idx], blocks[target]] = [blocks[target], blocks[idx]];
  renderBlocks();
}

function removeBlock(idx) {
  blocks.splice(idx, 1);
  renderBlocks();
}

document.getElementById("addHeadingBlockBtn").addEventListener("click", () => {
  blocks.push({ id: `blk-${Date.now()}`, type: "heading", level: "h2", align: "left", color: "#38bdf8", text: "Tiêu đề mục mới" });
  renderBlocks();
});

document.getElementById("addContentBlockBtn").addEventListener("click", () => {
  blocks.push({ id: `blk-${Date.now()}`, type: "content", style: "paragraph", html: "Nhập nội dung chi tiết cho mục này...", mediaType: "none", mediaUrl: "", mediaCaption: "" });
  renderBlocks();
});

// ==================== 2. FALLBACK HTML → BLOCKS & BÀI MẪU ====================
function htmlToBlocks(htmlString) {
  const temp = document.createElement("div");
  temp.innerHTML = htmlString;
  const parsed = [];
  temp.childNodes.forEach(node => {
    if (node.nodeType !== 1) return;
    const tag = node.tagName.toLowerCase();
    const text = (node.textContent || "").trim();
    if (!text) return;
    if (tag === "h1" || tag === "h2" || tag === "h3") {
      parsed.push({ id: `blk-${Date.now()}-${parsed.length}`, type: "heading", level: tag, align: "left", color: "#38bdf8", text });
    } else {
      parsed.push({
        id: `blk-${Date.now()}-${parsed.length}`,
        type: "content",
        style: tag === "ul" || tag === "ol" ? "bullet" : "paragraph",
        html: node.outerHTML,
        mediaType: "none",
        mediaUrl: "",
        mediaCaption: ""
      });
    }
  });
  return parsed.length ? parsed : [{ id: `blk-${Date.now()}`, type: "content", style: "paragraph", html: htmlString, mediaType: "none", mediaUrl: "", mediaCaption: "" }];
}

// Nạp mẫu bài Block có sẵn Ảnh & Video minh họa
document.getElementById("loadSampleBtn").addEventListener("click", () => {
  currentSourceFile = "Bài mẫu Block Builder";
  document.getElementById("chapterInput").value = "1";
  document.getElementById("lessonTitleInput").value = "Excel: Tra cứu dữ liệu với VLOOKUP (Kèm minh họa)";
  document.getElementById("durationInput").value = "15 phút";
  document.getElementById("statusInput").value = "published";
  document.getElementById("rememberInput").value = "Luôn nhấn F4 để cố định vùng bảng tra cứu ($F$2:$G$6) và nhập số 0 ở cuối để tìm chính xác.";
  blocks = [
    { id: "s1", type: "heading", level: "h2", align: "left", color: "#38bdf8", text: "1. Khi nào cần dùng hàm VLOOKUP?" },
    {
      id: "s2", type: "content", style: "paragraph",
      html: "Hàm <strong>VLOOKUP</strong> giúp bạn tự động tra cứu tên môn học, đơn giá hoặc mức xếp loại từ một bảng phụ theo mã định danh — tiết kiệm hàng giờ nhập tay.",
      mediaType: "image", mediaUrl: "../assets/image-3.png", mediaCaption: "Minh họa hành trình lặn dữ liệu Tầng Mặt Trời – TinHocPortal"
    },
    { id: "s3", type: "heading", level: "h3", align: "left", color: "#2dd4bf", text: "2. Cú pháp chuẩn cần ghi nhớ" },
    {
      id: "s4", type: "content", style: "callout",
      html: "<code>=VLOOKUP(Giá_trị_tìm, $F$2:$G$6, Số_cột, 0)</code><br><ul><li>Nhấn <strong>F4</strong> để khóa cố định bảng tra cứu.</li><li>Tham số cuối là <strong>0 (FALSE)</strong> để tìm chính xác tuyệt đối.</li></ul>",
      mediaType: "none", mediaUrl: "", mediaCaption: ""
    }
  ];
  sonarStepsDraft = [
    { text: "Nhập =VLOOKUP( và chọn ô mã cần tìm.", keys: "=VLOOKUP(" },
    { text: "Bôi đen bảng phụ và nhấn F4 để cố định $F$2:$G$6.", keys: "F4" }
  ];
  renderBlocks();
  renderSonarBuilder();
  showBanner("ok", "✓ Đã nạp bài mẫu gồm 4 Block (Tiêu đề + Nội dung kèm ảnh minh họa). Bấm <strong>Lưu &amp; Xuất bản</strong> để xem ngay bên Sinh viên!");
});

// ==================== 3. SONAR BUILDER & CRUD SAVE ====================
function renderSonarBuilder() {
  document.getElementById("sonarBuilderList").innerHTML = sonarStepsDraft.map((st, idx) => `
    <div class="sonar-builder-row">
      <input type="text" value="${escapeHtml(st.text)}" placeholder="Mô tả bước..." oninput="sonarStepsDraft[${idx}].text = this.value" />
      <input type="text" class="mono" value="${escapeHtml(st.keys)}" placeholder="Phím tắt" oninput="sonarStepsDraft[${idx}].keys = this.value" />
      <button type="button" class="del-mini" onclick="sonarStepsDraft.splice(${idx},1); renderSonarBuilder();">&times;</button>
    </div>
  `).join("");
}

document.getElementById("addSonarStepBtn").addEventListener("click", () => {
  sonarStepsDraft.push({ text: "", keys: "" });
  renderSonarBuilder();
});

function persistLessons() {
  localStorage.setItem(CUSTOM_LESSONS_KEY, JSON.stringify(savedLessons));
}

document.getElementById("lessonForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const chapterId = Number(document.getElementById("chapterInput").value);
  const title = document.getElementById("lessonTitleInput").value.trim();
  const duration = document.getElementById("durationInput").value.trim() || "12 phút";
  const status = document.getElementById("statusInput").value;
  const remember = document.getElementById("rememberInput").value.trim() || "Thực hành lại các phím tắt Sonar Ping để nhớ lâu hơn.";

  if (!chaptersConfig.length || !chapterId) {
    showBanner("err", "Vui lòng tạo ít nhất 1 chương học trước khi lưu bài giảng.");
    return;
  }
  if (title.length < 4) {
    showBanner("err", "Vui lòng nhập tên bài giảng (ít nhất 4 ký tự).");
    return;
  }
  if (blocks.length === 0) {
    showBanner("err", "Bài giảng cần có ít nhất 1 Block Tiêu đề hoặc Block Nội dung.");
    return;
  }

  const cleanSteps = sonarStepsDraft
    .filter(s => s.text.trim())
    .map(s => ({ text: s.text.trim(), keys: (s.keys || "MENU").trim().toUpperCase() }));

  const record = {
    id: editingId || `custom-${Date.now()}`,
    chapterId,
    title,
    duration,
    status,
    sourceFile: currentSourceFile,
    blocks: blocks.map(b => ({ ...b })),
    sonarSteps: cleanSteps,
    remember,
    updatedAt: new Date().toLocaleString("vi-VN")
  };

  if (editingId) {
    const i = savedLessons.findIndex(x => x.id === editingId);
    if (i !== -1) savedLessons[i] = record;
    editingId = null;
    document.getElementById("submitLessonBtn").textContent = "💾 Lưu & Xuất bản bài giảng";
  } else {
    savedLessons.unshift(record);
  }

  persistLessons();
  renderLessonsTable();
  showBanner("ok", `✓ Đã lưu bài giảng dạng Block <strong>"${escapeHtml(title)}"</strong> (${blocks.length} block) — sang trang Sinh viên xem ngay!`);
});

document.getElementById("resetEditorBtn").addEventListener("click", () => {
  editingId = null;
  currentSourceFile = "Thiết kế Block thủ công";
  document.getElementById("lessonTitleInput").value = "";
  document.getElementById("rememberInput").value = "";
  blocks = [
    { id: `blk-${Date.now()}`, type: "heading", level: "h2", align: "left", color: "#38bdf8", text: "1. Tiêu đề mở đầu" },
    { id: `blk-${Date.now()+1}`, type: "content", style: "paragraph", html: "Nhập nội dung bài giảng...", mediaType: "none", mediaUrl: "", mediaCaption: "" }
  ];
  renderBlocks();
  document.getElementById("submitLessonBtn").textContent = "💾 Lưu & Xuất bản bài giảng";
  importBanner.className = "status-banner";
});

function editLesson(id) {
  const item = savedLessons.find(x => x.id === id);
  if (!item) return;
  editingId = id;
  currentSourceFile = item.sourceFile || "Soạn thủ công";
  document.getElementById("chapterInput").value = String(item.chapterId);
  document.getElementById("lessonTitleInput").value = item.title;
  document.getElementById("durationInput").value = item.duration;
  document.getElementById("statusInput").value = item.status;
  document.getElementById("rememberInput").value = item.remember || "";
  blocks = Array.isArray(item.blocks) ? item.blocks.map(b => ({ ...b })) : htmlToBlocks(item.bodyHtml || "");
  sonarStepsDraft = (item.sonarSteps || []).map(s => ({ ...s }));
  renderBlocks();
  renderSonarBuilder();
  document.getElementById("submitLessonBtn").textContent = "✓ Cập nhật bài giảng";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showSavedLessonsBanner(type, html) {
  const el = document.getElementById("savedLessonsBanner");
  if (!el) return;
  el.className = `status-banner show ${type}`;
  el.innerHTML = html;
}

function showBuiltinBanner(type, html) {
  const el = document.getElementById("builtinBanner");
  if (!el) return;
  el.className = `status-banner show ${type}`;
  el.innerHTML = html;
}

function toggleHideCustomLesson(id) {
  const item = savedLessons.find(x => x.id === id);
  if (!item) return;
  const willHide = item.status === "published";
  item.status = willHide ? "hidden" : "published";
  item.updatedAt = new Date().toLocaleString("vi-VN");
  persistLessons();
  renderLessonsTable();
  showSavedLessonsBanner(
    willHide ? "warn" : "ok",
    willHide
      ? `🙈 Đã ẩn bài giảng <strong>"${escapeHtml(item.title)}"</strong> khỏi trang Sinh viên.`
      : `👁️ Đã mở hiển thị lại bài giảng <strong>"${escapeHtml(item.title)}"</strong> trên trang Sinh viên.`
  );
}

function deleteCustomLesson(id) {
  const item = savedLessons.find(x => x.id === id);
  if (!item) return;
  if (!confirm(`Bạn có chắc muốn xóa vĩnh viễn bài giảng đã thiết kế "${item.title}"? Thao tác này không thể hoàn tác.`)) {
    return;
  }
  savedLessons = savedLessons.filter(x => x.id !== id);
  if (editingId === id) {
    editingId = null;
    document.getElementById("submitLessonBtn").textContent = "💾 Lưu & Xuất bản bài giảng";
  }
  hiddenLessonIds.delete(id);
  persistHiddenLessons();
  persistLessons();
  renderLessonsTable();
  showSavedLessonsBanner("warn", `🗑️ Đã xóa vĩnh viễn bài giảng <strong>"${escapeHtml(item.title)}"</strong>.`);
}

function renderLessonsTable() {
  const tbody = document.getElementById("lessonsTableBody");
  const st = document.getElementById("filterStatus").value;
  const kw = document.getElementById("searchSaved").value.trim().toLowerCase();

  const list = savedLessons.filter(item =>
    (st === "all" || item.status === st) &&
    (!kw || item.title.toLowerCase().includes(kw))
  );

  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="6"><div class="empty-state">Chưa có bài giảng dạng Block nào phù hợp. Hãy thêm Block mới hoặc bấm <strong>Nạp bài mẫu</strong> ở trên!</div></td></tr>`;
    return;
  }

  tbody.innerHTML = list.map(item => {
    const chObj = chaptersConfig.find(c => Number(c.id) === Number(item.chapterId));
    const chLabel = chObj ? chObj.title : `Chương ${item.chapterId} (đã xóa)`;
    const bCount = Array.isArray(item.blocks) ? item.blocks.length : 1;
    const isHidden = item.status === "hidden" || item.status === "archived";
    const badge = item.status === "published"
      ? `<span class="badge b-pub">Đã xuất bản</span>`
      : item.status === "hidden"
        ? `<span class="badge b-hide">Đang ẩn</span>`
        : item.status === "pending"
          ? `<span class="badge b-wait">Đang chờ</span>`
          : `<span class="badge b-arch">Lưu trữ</span>`;
    return `
      <tr class="${isHidden ? "row-hidden" : ""}">
        <td><strong>${escapeHtml(item.title)}</strong><div style="font-size:11px; color:var(--text-muted);">${escapeHtml(item.sourceFile || "Block Builder")}</div></td>
        <td>${escapeHtml(chLabel)}</td>
        <td class="mono">${bCount} block</td>
        <td>${badge}</td>
        <td class="mono" style="font-size:11px;">${item.updatedAt || ""}</td>
        <td>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" type="button" onclick="editLesson('${item.id}')">Sửa</button>
            <button class="btn btn-outline btn-sm" type="button" onclick="toggleHideCustomLesson('${item.id}')">${item.status === "published" ? "🙈 Ẩn" : "👁️ Hiện"}</button>
            <button class="btn btn-danger-outline btn-sm" type="button" onclick="deleteCustomLesson('${item.id}')">🗑️ Xóa</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

// ==================== 4. EXISTING BUILT-IN LESSONS HIDE / SHOW ====================
function toggleHideBuiltinLesson(id) {
  const item = BUILTIN_LESSONS.find(l => l.id === id);
  if (!item) return;
  const willHide = !hiddenLessonIds.has(id);
  if (willHide) hiddenLessonIds.add(id);
  else hiddenLessonIds.delete(id);
  persistHiddenLessons();
  renderBuiltinLessonsTable();
  showBuiltinBanner(
    willHide ? "warn" : "ok",
    willHide
      ? `🙈 Đã ẩn bài giảng <strong>"${escapeHtml(item.title)}"</strong> khỏi trang Sinh viên.`
      : `👁️ Đã mở hiển thị lại bài giảng <strong>"${escapeHtml(item.title)}"</strong> cho Sinh viên.`
  );
}

function renderBuiltinLessonsTable() {
  const tbody = document.getElementById("builtinTableBody");
  const countEl = document.getElementById("builtinHiddenCount");
  if (!tbody) return;

  const chFilter = document.getElementById("filterBuiltinChapter")?.value || "all";
  const visFilter = document.getElementById("filterBuiltinVis")?.value || "all";
  const kw = (document.getElementById("searchBuiltin")?.value || "").trim().toLowerCase();

  const activeChapterIds = new Set(chaptersConfig.map(c => Number(c.id)));
  const available = BUILTIN_LESSONS.filter(l => activeChapterIds.has(l.chapterId));
  const hiddenCount = available.filter(l => hiddenLessonIds.has(l.id)).length;
  if (countEl) countEl.textContent = String(hiddenCount);

  const list = available.filter(l => {
    const isHidden = hiddenLessonIds.has(l.id);
    if (chFilter !== "all" && String(l.chapterId) !== chFilter) return false;
    if (visFilter === "visible" && isHidden) return false;
    if (visFilter === "hidden" && !isHidden) return false;
    if (kw && !l.title.toLowerCase().includes(kw) && !l.id.toLowerCase().includes(kw)) return false;
    return true;
  });

  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="6"><div class="empty-state">Không tìm thấy bài giảng đang có phù hợp với bộ lọc.</div></td></tr>`;
    return;
  }

  tbody.innerHTML = list.map(l => {
    const isHidden = hiddenLessonIds.has(l.id);
    const chObj = chaptersConfig.find(c => Number(c.id) === l.chapterId);
    const chLabel = chObj ? chObj.title : `Chương ${l.chapterId}`;
    return `
      <tr class="${isHidden ? "row-hidden" : ""}">
        <td class="mono" style="font-size:12px; color:#7dd3fc;">${l.id.toUpperCase()}</td>
        <td><strong>${escapeHtml(l.title)}</strong></td>
        <td>${escapeHtml(chLabel)}</td>
        <td class="mono" style="font-size:12px;">${l.duration}</td>
        <td>${isHidden ? `<span class="badge b-hide">Đang ẩn</span>` : `<span class="badge b-pub">Đang hiện</span>`}</td>
        <td>
          <button class="btn ${isHidden ? "btn-primary" : "btn-outline"} btn-sm" type="button" onclick="toggleHideBuiltinLesson('${l.id}')">
            ${isHidden ? "👁️ Hiện lại" : "🙈 Ẩn bài"}
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

document.getElementById("filterStatus").addEventListener("change", renderLessonsTable);
document.getElementById("searchSaved").addEventListener("input", renderLessonsTable);
document.getElementById("filterBuiltinChapter")?.addEventListener("change", renderBuiltinLessonsTable);
document.getElementById("filterBuiltinVis")?.addEventListener("change", renderBuiltinLessonsTable);
document.getElementById("searchBuiltin")?.addEventListener("input", renderBuiltinLessonsTable);
document.getElementById("unhideAllBtn")?.addEventListener("click", () => {
  if (!hiddenLessonIds.size) {
    showBuiltinBanner("info", "Tất cả bài giảng đang có đều đang hiển thị.");
    return;
  }
  hiddenLessonIds.clear();
  persistHiddenLessons();
  renderBuiltinLessonsTable();
  showBuiltinBanner("ok", "👁️ Đã mở hiển thị lại toàn bộ các bài giảng mặc định!");
});
if (typeof initTeacherShell === "function") {
  initTeacherShell();
}

renderChapterManager();
renderBlocks();
renderSonarBuilder();
renderLessonsTable();
renderBuiltinLessonsTable();
