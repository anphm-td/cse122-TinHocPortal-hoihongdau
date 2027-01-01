/* ============================================================
   TinHocPortal — lesson-visuals.js (THPLessonVisuals)
   Hệ thống trực quan hóa bài giảng Web (Chặng 1):
   - Manifest 42 ảnh người dùng tự render (assets/lessons/*.jpg | .webp)
     + Lightbox phóng to + Chế độ tác giả (?previewSlots=1)
   - Vẽ toàn bộ ~47 sơ đồ Mermaid (<pre class="mermaid">) sang SVG theo Sáng/Tối
   - Trình đọc 3 tầng (Thẻ Tổng quan 60s + Stepper chia mục H3 + Xem toàn bộ)
   - Bọc bảng chống tràn mobile, Callout trực quan & Vá link nội bộ
   ============================================================ */
(function (global) {
  "use strict";

  var STEPPER_MODE_KEY = "thp-lesson-reader-mode-v1"; // "stepper" | "full"
  var mermaidUid = 0;
  var lightboxEl = null;

  var SKILL_LABELS = {
    word: { label: "Microsoft Word", cls: "is-word" },
    excel: { label: "Microsoft Excel", cls: "is-excel" },
    powerpoint: { label: "Microsoft PowerPoint", cls: "is-ppt" },
    ai: { label: "AI Văn phòng", cls: "is-ai" },
    os: { label: "Hệ điều hành & Máy tính", cls: "is-os" },
    network: { label: "Mạng & Internet", cls: "is-net" },
    security: { label: "An toàn & Bảo mật", cls: "is-sec" },
    algorithm: { label: "Tư duy thuật toán", cls: "is-algo" }
  };

  /* Danh sách khớp 100% với docs/list-anh-bai-giang.txt (42 ảnh) */
  var IMAGE_MANIFEST = [
    /* ĐỢT 1 — CHƯƠNG 1 (18 ẢNH) */
    { no: "01", lessonId: "ch1-01", file: "ch1-01-before-after-formatting.jpg", type: "Before / After", section: /^1\.1|^1\.2/i, caption: "Đối chiếu văn bản gõ Space/Enter thủ công bật ¶ (trái) và văn bản chuẩn A4 lề 2–2–3–2cm dùng Styles & Spacing (phải)." },
    { no: "02", lessonId: "ch1-01", file: "ch1-01-ruler-tabs-callout.jpg", type: "UI Callout ①②③", section: /^1\.3|^1\.4/i, caption: "Thanh thước Ruler Word: ① First Line Indent, ② Hanging Indent, ③ Right Tab kèm đường chấm (Leader)." },
    { no: "03", lessonId: "ch1-02", file: "ch1-02-table-anatomy.jpg", type: "UI Callout ①②③", section: /^2\.1|^2\.2|^2\.3/i, caption: "Giải phẫu bảng biểu Word: ① Merge/Split Cells, ② Căn lề 9 hướng, ③ Repeat Header Rows lặp dòng tiêu đề sang trang 2." },
    { no: "04", lessonId: "ch1-03", file: "ch1-03-heading-navigation-toc.jpg", type: "UI Callout ①②③", section: /^3\.1|^3\.2/i, caption: "Cửa sổ Word mở đồng thời ① Styles Heading 1–3, ② Navigation Pane bên trái và ③ Mục lục tự động (TOC)." },
    { no: "05", lessonId: "ch1-03", file: "ch1-03-section-break-pagenum.jpg", type: "Sơ đồ trực quan", section: /^3\.3|^3\.4/i, caption: "Chia 3 Section đánh số trang độc lập: Trang bìa (không số) → Mục lục (số i, tắt Link to Previous) → Nội dung (số 1)." },
    { no: "06", lessonId: "ch1-04", file: "ch1-04-mail-merge-flow.jpg", type: "Sơ đồ 3 thành phần", section: /^4\.1|^4\.2|^4\.3/i, caption: "Luồng Mail Merge: Bảng Excel nguồn + Mẫu thư Word có <<HoTen>> → Preview Results → 30 thư cá nhân hóa." },
    { no: "07", lessonId: "ch1-09", file: "ch1-09-track-changes-forms.jpg", type: "UI Callout ①②③", section: /^9\.1|^9\.2|^9\.3/i, caption: "Cộng tác & bảo vệ tài liệu: ① Track Changes, ② Developer / Content Controls, ③ Inspect Document trước khi xuất PDF." },

    { no: "08", lessonId: "ch1-05", file: "ch1-05-relative-vs-absolute.jpg", type: "Before / After", section: /^5\.2|^5\.3/i, caption: "Kéo công thức Fill Handle: quên khóa $ khiến tham chiếu trượt sai (trái) vs. nhấn F4 khóa $C$2 tính đúng cả cột (phải)." },
    { no: "09", lessonId: "ch1-05", file: "ch1-05-data-types-alignment.jpg", type: "Minh họa trực quan", section: /^5\.1/i, caption: "Nhận diện kiểu dữ liệu Excel qua căn lề mặc định (Chữ căn trái, Số/Ngày căn phải) và các mã lỗi #NAME?, #DIV/0!, ####." },
    { no: "10", lessonId: "ch1-06", file: "ch1-06-vlookup-vs-xlookup.jpg", type: "Sơ đồ bảng tra", section: /^6\.2|^6\.3/i, caption: "So sánh VLOOKUP (chỉ tra trái → phải, đếm cột, khóa $J$2:$K$4) với XLOOKUP (tra 2 chiều trực tiếp)." },
    { no: "11", lessonId: "ch1-07", file: "ch1-07-chart-selection-guide.jpg", type: "Infographic 4 ô", section: /^7\.1|^7\.2/i, caption: "Hướng dẫn chọn đúng biểu đồ: Cột (so sánh), Đường (xu hướng), Tròn (tỉ trọng ≤ 5 phần), Combo 2 trục." },
    { no: "12", lessonId: "ch1-07", file: "ch1-07-pivottable-fields.jpg", type: "UI Callout ①②③", section: /^7\.3|^7\.4/i, caption: "Khung PivotTable Fields kéo thả Rows / Columns / Values / Filters và bảng tổng hợp tự sinh bên cạnh." },
    { no: "13", lessonId: "ch1-10", file: "ch1-10-dirty-data-validation.jpg", type: "Before / After", section: /^10\.1|^10\.2|^10\.3/i, caption: "Làm sạch CSV bẩn bằng TRIM / Text to Columns / Remove Duplicates kết hợp danh sách thả xuống Data Validation." },
    { no: "14", lessonId: "ch1-11", file: "ch1-11-powerquery-dashboard.jpg", type: "Minh họa 2 phần", section: /^11\.1|^11\.2|^11\.3/i, caption: "Power Query Editor (Applied Steps tự động hóa) kết nối với Dashboard KPI 1 trang có thẻ KPI, biểu đồ và Slicer lọc." },

    { no: "15", lessonId: "ch1-08", file: "ch1-08-wall-of-text-vs-visual.jpg", type: "Before / After", section: /^8\.1/i, caption: "Đối chiếu Slide 'tường chữ' 12 dòng bullet (trái) và Slide chuẩn Action Title + Big Number 84% thoáng mắt (phải)." },
    { no: "16", lessonId: "ch1-08", file: "ch1-08-slide-master-hierarchy.jpg", type: "Sơ đồ phân cấp", section: /^8\.2/i, caption: "Cấu trúc kế thừa Slide Master: 1 Bản cái tổng (logo, font, bảng màu) đồng bộ xuống toàn bộ các Layout con." },
    { no: "17", lessonId: "ch1-12", file: "ch1-12-cgse-prompt-anatomy.jpg", type: "Infographic 4 khối", section: /^12\.1|^12\.2/i, caption: "Giải phẫu câu lệnh AI văn phòng chuẩn khung CGSE (Context – Goal – Source – Expectations) so với prompt sơ sài 1 dòng." },
    { no: "18", lessonId: "ch1-12", file: "ch1-12-pii-redaction-before-ai.jpg", type: "Before / After", section: /^12\.3|^12\.4/i, caption: "Bắt buộc ẩn danh dữ liệu nhạy cảm PII (Ho_Ten, CCCD, So_DT → NV_01) trước khi đưa vào AI và bước kiểm chứng." },

    /* ĐỢT 2 — CHƯƠNG 2–5 (24 ẢNH) */
    { no: "19", lessonId: "ch2-01", file: "ch2-01-von-neumann-cpu-ram.jpg", type: "Minh họa 3D / Vector", section: /^1\.1|^1\.2/i, caption: "Kiến trúc Von Neumann: CPU (CU + ALU + Registers) ↔ RAM ↔ SSD ↔ Thiết bị vào/ra kết nối qua Bus hệ thống." },
    { no: "20", lessonId: "ch2-02", file: "ch2-02-binary-8bit-utf8.jpg", type: "Infographic trực quan", section: /^2\.1|^2\.2|^2\.3/i, caption: "Dãy 8 bit (128–1) biểu diễn số & ký tự 'A' (65 → 01000001) và so sánh 1 GB (1000³) với 1 GiB (1024³)." },
    { no: "21", lessonId: "ch2-03", file: "ch2-03-os-kernel-taskmgr.jpg", type: "UI Callout ①②③", section: /^3\.1|^3\.2|^3\.3/i, caption: "Mô hình đồng tâm Hardware → Kernel → Shell → Apps kèm Task Manager khoanh rõ ① CPU %, ② Memory %, ③ Process." },
    { no: "22", lessonId: "ch2-04", file: "ch2-04-folder-tree-hidden-ext.jpg", type: "Minh họa + Cảnh báo", section: /^4\.1|^4\.2|^4\.3/i, caption: "Cây thư mục đối chiếu đường dẫn tuyệt đối vs. tương đối và cảnh báo bẫy tệp hai đuôi HoaDon.pdf.exe." },
    { no: "23", lessonId: "ch2-05", file: "ch2-05-gui-vs-cli-commands.jpg", type: "Before / After", section: /^5\.1|^5\.2/i, caption: "So sánh thao tác chuột GUI tạo nhiều thư mục với 1 dòng lệnh CLI + bảng tra nhanh 6 lệnh lõi pwd, ls, cd, mkdir, cp, rm." },
    { no: "24", lessonId: "ch2-06", file: "ch2-06-driver-path-vm.jpg", type: "Infographic 3 cụm", section: /^6\.1|^6\.2|^6\.3/i, caption: "Vai trò của Driver (phiên dịch OS ↔ phần cứng), biến môi trường PATH và Máy ảo (VM) chạy OS trong OS." },

    { no: "25", lessonId: "ch3-01", file: "ch3-01-lan-wan-devices.jpg", type: "Minh họa không gian", section: /^1\.1|^1\.2/i, caption: "Mạng nội bộ LAN (Laptop, Wi-Fi, Switch, Router) đi qua Modem/ONT cáp quang kết nối ra Internet toàn cầu (WAN)." },
    { no: "26", lessonId: "ch3-02", file: "ch3-02-packet-tcp-vs-udp.jpg", type: "Minh họa so sánh", section: /^2\.1|^2\.2/i, caption: "Chuyển mạch gói (cắt dữ liệu thành gói 1/4..4/4) và so sánh TCP (bắt tay 3 bước, tin cậy) với UDP (nhanh, thời gian thực)." },
    { no: "27", lessonId: "ch3-03", file: "ch3-03-url-dns-anatomy.jpg", type: "Infographic giải phẫu", section: /^3\.1|^3\.2/i, caption: "Giải phẫu cấu trúc URL (Scheme | Host | Path | Query) và hành trình phân giải tên miền DNS ra địa chỉ IP." },
    { no: "28", lessonId: "ch3-04", file: "ch3-04-http-devtools-status.jpg", type: "UI Callout ①②③", section: /^4\.1|^4\.2|^4\.3/i, caption: "Chrome DevTools (F12 → Network): ① Disable cache, ② Method GET/POST, ③ Mã trạng thái 200 / 301 / 404 / 500." },
    { no: "29", lessonId: "ch3-05", file: "ch3-05-cmd-ipconfig-ping.jpg", type: "UI Callout ①②③", section: /^5\.1|^5\.2/i, caption: "Cửa sổ CMD/PowerShell: đọc 3 thông số cốt lõi ipconfig /all (IPv4, Subnet Mask, Default Gateway) và ping (time, TTL)." },
    { no: "30", lessonId: "ch3-06", file: "ch3-06-cloud-permissions-bluf.jpg", type: "Infographic 2 phần", section: /^6\.1|^6\.2/i, caption: "Phân quyền Cloud an toàn (Viewer / Commenter / Editor, cảnh báo Anyone with link) và cấu trúc Email chuẩn BLUF." },
    { no: "30b", lessonId: "ch3-07", file: "ch3-06-cloud-permissions-bluf.jpg", type: "Infographic 2 phần", section: /^7\.1|^7\.2/i, caption: "Cấu trúc Email công sở chuẩn BLUF (kết luận lên đầu, tiêu đề rõ) kết hợp nguyên tắc chia sẻ tài liệu Cloud an toàn." },

    { no: "31", lessonId: "ch4-01", file: "ch4-01-cia-triad-malware.jpg", type: "Infographic", section: /^1\.1|^1\.2/i, caption: "Tam giác bảo mật CIA (Confidentiality · Integrity · Availability) và nhận diện 4 loại mã độc Virus, Trojan, Ransomware, Spyware." },
    { no: "32", lessonId: "ch4-02", file: "ch4-02-phishing-email-redflags.jpg", type: "UI Callout ①②③④⑤", section: /^2\.1|^2\.2/i, caption: "5 dấu hiệu nhận diện Email lừa đảo Phishing: ① Domain giả, ② Đe dọa gấp gáp, ③ Link thật khi di chuột, ④ Tệp lạ, ⑤ Lỗi xưng hô." },
    { no: "33", lessonId: "ch4-03", file: "ch4-03-password-2fa-shield.jpg", type: "Minh họa trực quan", section: /^3\.1|^3\.2/i, caption: "So sánh tốc độ bẻ khóa mật khẩu yếu với Passphrase 4 từ và luồng bảo vệ xác thực 2 yếu tố (2FA / Passkey)." },
    { no: "34", lessonId: "ch4-04", file: "ch4-04-encryption-hash-mitm.jpg", type: "Sơ đồ trực quan", section: /^4\.1|^4\.2|^4\.3/i, caption: "Đối chiếu Mã hóa đối xứng, Bất đối xứng, Hàm băm SHA-256 một chiều và rủi ro nghe lén MitM trên Wi-Fi công cộng." },
    { no: "35", lessonId: "ch4-05", file: "ch4-05-backup-3-2-1-rule.jpg", type: "Infographic 3 khối", section: /^5\.1|^5\.2|^5\.3/i, caption: "Quy tắc sao lưu 3–2–1: 3 bản sao · 2 loại thiết bị lưu trữ khác nhau · 1 bản ngoại vi tách biệt chống Ransomware." },
    { no: "36", lessonId: "ch4-06", file: "ch4-06-data-classification-4tier.jpg", type: "Infographic 4 tầng", section: /^6\.1|^6\.2/i, caption: "Phân loại dữ liệu 4 cấp (Công khai · Nội bộ · Bảo mật · Tối mật) và ranh giới được phép đưa vào AI theo NĐ 13/2023." },

    { no: "37", lessonId: "ch5-01", file: "ch5-01-computational-thinking-ipo.jpg", type: "Infographic", section: /^1\.1|^1\.2/i, caption: "4 trụ cột Tư duy máy tính (Phân rã · Nhận diện mẫu · Trừu tượng hóa · Thuật toán) kết nối mô hình Input → Process → Output." },
    { no: "38", lessonId: "ch5-02", file: "ch5-02-flowchart-symbols-guide.jpg", type: "Bảng ký hiệu trực quan", section: /^2\.1|^2\.2/i, caption: "5 hình khối chuẩn Lưu đồ (Oval · Bình hành · Chữ nhật · Hình thoi · Mũi tên) đặt song song cùng Giả mã tương ứng." },
    { no: "39", lessonId: "ch5-03", file: "ch5-03-variables-ram-branching.jpg", type: "Minh họa trực quan", section: /^3\.1|^3\.2/i, caption: "Mô hình ô nhớ biến (int, float, str, bool), cấu trúc rẽ nhánh if / elif / else và bảng chân trị AND / OR / NOT." },
    { no: "40", lessonId: "ch5-04", file: "ch5-04-loop-trace-table.jpg", type: "Minh họa từng bước", section: /^4\.1|^4\.2/i, caption: "Phân biệt vòng lặp FOR và WHILE kết hợp ví dụ Bảng dò vết (Trace Table) theo dõi biến thay đổi từng vòng." },
    { no: "41", lessonId: "ch5-05", file: "ch5-05-linear-vs-binary-sort.jpg", type: "Minh họa so sánh", section: /^5\.1|^5\.2/i, caption: "So sánh trực quan Tìm kiếm tuần tự vs. Tìm kiếm nhị phân (chia đôi mảng) và các bước hoán đổi của Sắp xếp." },
    { no: "42", lessonId: "ch5-06", file: "ch5-06-bug-types-debugging.jpg", type: "Infographic 3 cột", section: /^6\.1|^6\.2/i, caption: "Phân biệt 3 loại lỗi (Syntax · Runtime · Logic) và quy trình 4 bước gỡ lỗi Dry Run / kiểm thử mốc biên." }
  ];

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInlineCode(text) {
    var safe = esc(text);
    return safe.replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function isPreviewSlotsMode() {
    try {
      var p = new URLSearchParams(global.location.search);
      return p.get("previewSlots") === "1" || p.get("previewSlots") === "true";
    } catch (e) {
      return false;
    }
  }

  function getReaderMode() {
    try {
      var v = global.localStorage.getItem(STEPPER_MODE_KEY);
      return v === "full" ? "full" : "stepper";
    } catch (e) {
      return "stepper";
    }
  }

  function setReaderMode(mode) {
    try {
      global.localStorage.setItem(STEPPER_MODE_KEY, mode === "full" ? "full" : "stepper");
    } catch (e) {}
  }

  /* ---------- Lightbox phóng to ảnh & sơ đồ Mermaid ---------- */
  function ensureLightbox() {
    if (lightboxEl) return lightboxEl;
    lightboxEl = document.createElement("div");
    lightboxEl.className = "lesson-lightbox";
    lightboxEl.setAttribute("role", "dialog");
    lightboxEl.setAttribute("aria-modal", "true");
    lightboxEl.setAttribute("aria-label", "Xem phóng to hình minh họa");
    lightboxEl.hidden = true;
    lightboxEl.innerHTML =
      '<div class="lesson-lightbox__backdrop" data-lb-close></div>' +
      '<div class="lesson-lightbox__dialog">' +
        '<div class="lesson-lightbox__bar">' +
          '<span class="lesson-lightbox__caption" data-lb-caption></span>' +
          '<button type="button" class="btn btn--secondary btn--sm" data-lb-close aria-label="Đóng xem phóng to">Đóng (Esc)</button>' +
        '</div>' +
        '<div class="lesson-lightbox__body" data-lb-body></div>' +
      '</div>';
    document.body.appendChild(lightboxEl);

    lightboxEl.addEventListener("click", function (e) {
      if (e.target.closest("[data-lb-close]")) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightboxEl && !lightboxEl.hidden) closeLightbox();
    });
    return lightboxEl;
  }

  function openLightbox(contentHtml, caption) {
    var lb = ensureLightbox();
    var capEl = lb.querySelector("[data-lb-caption]");
    var bodyEl = lb.querySelector("[data-lb-body]");
    if (capEl) capEl.textContent = caption || "Hình minh họa bài giảng";
    if (bodyEl) bodyEl.innerHTML = contentHtml;
    lb.hidden = false;
    document.body.classList.add("is-lightbox-open");
  }

  function closeLightbox() {
    if (!lightboxEl) return;
    lightboxEl.hidden = true;
    document.body.classList.remove("is-lightbox-open");
  }

  /* ---------- 1. Nhúng 42 slot ảnh thông minh (đọc manifest.json -> 0 lỗi 404 console) ---------- */
  var manifestFilesPromise = null;
  function loadAvailableLessonFiles() {
    if (manifestFilesPromise) return manifestFilesPromise;
    manifestFilesPromise = fetch("../assets/lessons/manifest.json", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (data && Array.isArray(data.files)) return data.files;
        return IMAGE_MANIFEST.map(function (it) { return it.file; });
      })
      .catch(function () {
        return IMAGE_MANIFEST.map(function (it) { return it.file; });
      });
    return manifestFilesPromise;
  }

  function findInManifest(availableFiles, expectedFile) {
    if (!Array.isArray(availableFiles)) return null;
    var stem = expectedFile.replace(/\.[^.]+$/, "").toLowerCase();
    return availableFiles.find(function (fn) {
      return fn.toLowerCase() === expectedFile.toLowerCase() ||
        fn.replace(/\.[^.]+$/, "").toLowerCase() === stem;
    }) || null;
  }

  function probeImageCandidates(basePath, onFound, onMissing) {
    var candidates = [basePath];
    if (/\.jpg$/i.test(basePath)) {
      candidates.push(basePath.replace(/\.jpg$/i, ".webp"));
      candidates.push(basePath.replace(/\.jpg$/i, ".png"));
    }
    var idx = 0;
    function next() {
      if (idx >= candidates.length) {
        onMissing();
        return;
      }
      var url = candidates[idx++];
      var img = new Image();
      img.onload = function () { onFound(url); };
      img.onerror = next;
      img.src = url;
    }
    next();
  }

  function mountFigureImage(slot, item, foundUrl) {
    slot.hidden = false;
    slot.classList.remove("lesson-figure--preview");
    slot.innerHTML =
      '<div class="lesson-figure__head">' +
        '<span class="lesson-figure__type">' + esc(item.type) + "</span>" +
        '<button type="button" class="lesson-figure__zoom" data-zoom-img aria-label="Phóng to hình minh họa">Phóng to</button>' +
      "</div>" +
      '<button type="button" class="lesson-figure__frame" data-zoom-img aria-label="Nhấn để phóng to hình minh họa">' +
        '<img src="' + esc(foundUrl) + '" alt="' + esc(item.caption) + '" decoding="async">' +
      "</button>" +
      '<figcaption class="lesson-figure__cap">' + esc(item.caption) + "</figcaption>";

    slot.addEventListener("click", function (e) {
      if (!e.target.closest("[data-zoom-img]")) return;
      openLightbox(
        '<img class="lesson-lightbox__img" src="' + esc(foundUrl) + '" alt="' + esc(item.caption) + '">',
        "Hình " + item.no + " (" + item.type + ") — " + item.caption
      );
    });
  }

  function injectImageSlots(container, lesson) {
    if (!container || !lesson) return;
    var items = IMAGE_MANIFEST.filter(function (it) { return it.lessonId === lesson.id; });
    if (!items.length) return;

    var previewMode = isPreviewSlotsMode();
    var h3s = Array.prototype.slice.call(container.querySelectorAll("h3"));
    var slots = [];

    items.forEach(function (item, idx) {
      var targetH3 = h3s.find(function (h) {
        return item.section && item.section.test((h.textContent || "").trim());
      }) || h3s[Math.min(idx + 1, Math.max(0, h3s.length - 1))] || null;

      var slot = document.createElement("figure");
      slot.className = "lesson-figure";
      slot.setAttribute("data-slot-no", item.no);
      slot.hidden = !previewMode;

      if (previewMode) {
        slot.classList.add("lesson-figure--preview");
        slot.innerHTML =
          '<div class="lesson-figure__placeholder">' +
            '<span class="badge badge--info">Slot #' + esc(item.no) + " • " + esc(item.type) + "</span>" +
            '<code class="lesson-figure__path">assets/lessons/' + esc(item.file) + "</code>" +
            '<p class="lesson-figure__desc">' + esc(item.caption) + "</p>" +
          "</div>";
      }

      if (targetH3) {
        var afterEl = targetH3.nextElementSibling;
        if (afterEl && (afterEl.tagName === "P" || afterEl.tagName === "UL")) {
          afterEl.insertAdjacentElement("afterend", slot);
        } else {
          targetH3.insertAdjacentElement("afterend", slot);
        }
      } else {
        container.insertAdjacentElement("afterbegin", slot);
      }
      slots.push({ slot: slot, item: item });
    });

    loadAvailableLessonFiles().then(function (availableFiles) {
      slots.forEach(function (entry) {
        var matched = findInManifest(availableFiles, entry.item.file);
        if (matched) {
          mountFigureImage(entry.slot, entry.item, "../assets/lessons/" + matched);
        } else if (!previewMode) {
          entry.slot.remove();
        }
      });
    });
  }

  /* ---------- 2. Vẽ toàn bộ sơ đồ Mermaid (<pre class="mermaid">) sang SVG ---------- */
  function isDarkTheme() {
    var attr = document.documentElement.getAttribute("data-theme");
    return attr !== "light";
  }

  function renderMermaid(container) {
    if (!container) return Promise.resolve();
    var mmd = global.mermaid;
    if (!mmd || typeof mmd.render !== "function") return Promise.resolve();

    var blocks = Array.prototype.slice.call(
      container.querySelectorAll("pre.mermaid, pre > code.language-mermaid, .mermaid-card[data-mermaid-src]")
    );
    if (!blocks.length) return Promise.resolve();

    var dark = isDarkTheme();
    try {
      mmd.initialize({
        startOnLoad: false,
        securityLevel: "loose",
        theme: dark ? "dark" : "default",
        fontFamily: "Inter, 'Segoe UI', system-ui, sans-serif",
        flowchart: { useMaxWidth: true, htmlLabels: true, curve: "basis" }
      });
    } catch (e) {}

    var tasks = blocks.map(function (node) {
      var card;
      var src;
      if (node.classList && node.classList.contains("mermaid-card")) {
        card = node;
        src = card.getAttribute("data-mermaid-src") || "";
      } else {
        var pre = node.tagName === "CODE" ? node.parentElement : node;
        src = (node.textContent || "").trim();
        card = document.createElement("figure");
        card.className = "mermaid-card";
        card.setAttribute("data-mermaid-src", src);
        card.innerHTML =
          '<div class="mermaid-card__head">' +
            '<span class="mermaid-card__badge">Sơ đồ trực quan</span>' +
            '<button type="button" class="lesson-figure__zoom" data-mmd-zoom aria-label="Phóng to sơ đồ">Phóng to</button>' +
          "</div>" +
          '<div class="mermaid-card__canvas" data-mmd-canvas>Đang vẽ sơ đồ...</div>';
        if (pre && pre.parentNode) pre.parentNode.replaceChild(card, pre);
      }

      if (!src) return Promise.resolve();
      var id = "thp-mmd-" + (++mermaidUid);
      var canvas = card.querySelector("[data-mmd-canvas]");
      return Promise.resolve()
        .then(function () { return mmd.render(id, src); })
        .then(function (res) {
          var svg = typeof res === "string" ? res : (res && res.svg) || "";
          if (canvas && svg) {
            canvas.innerHTML = svg;
            var svgEl = canvas.querySelector("svg");
            if (svgEl) {
              var vb = (svgEl.getAttribute("viewBox") || "").trim().split(/[\s,]+/);
              var vbW = vb.length === 4 ? parseFloat(vb[2]) : 0;
              svgEl.removeAttribute("width");
              svgEl.removeAttribute("height");
              svgEl.setAttribute("preserveAspectRatio", "xMidYMid meet");
              svgEl.style.display = "block";
              svgEl.style.margin = "0 auto";
              svgEl.style.width = "100%";
              svgEl.style.maxWidth = vbW > 0 ? Math.min(vbW, 960) + "px" : "100%";
              svgEl.style.height = "auto";
            }
          }
          var zoomBtn = card.querySelector("[data-mmd-zoom]");
          if (zoomBtn && !zoomBtn._thpBound) {
            zoomBtn._thpBound = true;
            zoomBtn.addEventListener("click", function () {
              var curSvg = canvas ? canvas.innerHTML : "";
              if (curSvg) openLightbox('<div class="lesson-lightbox__svg">' + curSvg + "</div>", "Sơ đồ minh họa bài giảng");
            });
          }
        })
        .catch(function () {
          if (canvas) {
            canvas.innerHTML = '<pre class="mermaid-fallback">' + esc(src) + "</pre>";
          }
        });
    });

    return Promise.all(tasks);
  }

  /* ---------- 3. Vá 274 link chết (runtime safety net), bọc bảng & Callout ---------- */
  function rewriteLinksAndFormat(container, opts) {
    if (!container) return;
    opts = opts || {};

    container.querySelectorAll("a[href]").forEach(function (a) {
      var href = (a.getAttribute("href") || "").trim();
      var mPr = href.match(/^(?:\.\.\/|\.\/)?(?:practices\/)?(TH-[A-Z0-9_-]+)\.md(?:#.*)?$/i);
      if (mPr) {
        var pid = mPr[1].toUpperCase();
        a.setAttribute("href", "student-practice-detail.html?id=" + encodeURIComponent(pid));
        a.classList.add("lesson-inline-link--practice");
        return;
      }
      var mLs = href.match(/^(?:\.\.\/|\.\/)?(?:lessons\/)?(ch\d+-\d+[a-z]?)(?:-[^/#]+)?\.md(?:#.*)?$/i);
      if (mLs) {
        var lid = mLs[1].toLowerCase();
        a.setAttribute("href", "student-lesson-view.html?lesson=" + encodeURIComponent(lid));
        a.setAttribute("data-internal-lesson", lid);
        return;
      }
      var mCurLs = href.match(/^student-lesson-view\.html\?lesson=([a-z0-9-]+)$/i);
      if (mCurLs) {
        a.setAttribute("data-internal-lesson", mCurLs[1].toLowerCase());
      }
    });

    if (typeof opts.onSelectLesson === "function" && !container._thpLessonLinkBound) {
      container._thpLessonLinkBound = true;
      container.addEventListener("click", function (e) {
        var link = e.target.closest("a[data-internal-lesson]");
        if (!link) return;
        e.preventDefault();
        opts.onSelectLesson(link.getAttribute("data-internal-lesson"));
      });
    }

    /* Bọc bảng vào .table-scroll chống tràn ngang mobile */
    Array.prototype.slice.call(container.querySelectorAll("table")).forEach(function (tbl) {
      if (tbl.parentElement && tbl.parentElement.classList.contains("table-scroll")) return;
      var wrap = document.createElement("div");
      wrap.className = "table-scroll";
      tbl.parentNode.insertBefore(wrap, tbl);
      wrap.appendChild(tbl);
    });

    /* Nâng cấp blockquote thông thường thành Callout trực quan */
    Array.prototype.slice.call(container.querySelectorAll("blockquote")).forEach(function (bq) {
      if (bq.classList.contains("lesson-callout")) return;
      var txt = (bq.textContent || "").trim();
      var tone = "info";
      if (/^(Cảnh báo|Lưu ý quan trọng|Nguy hiểm|Rủi ro)/i.test(txt)) tone = "warn";
      else if (/^(Mẹo|Gợi ý|Kinh nghiệm)/i.test(txt)) tone = "tip";
      bq.classList.add("lesson-callout", "lesson-callout--" + tone);
    });
  }

  /* ---------- 4. Thẻ Tổng quan 60 giây (thay Video giả) ---------- */
  function extractObjectives(readingCard, lesson) {
    var list = [];
    if (readingCard) {
      var h3s = Array.prototype.slice.call(readingCard.querySelectorAll("h3"));
      var objH = h3s.find(function (h) { return /Mục tiêu bài học/i.test(h.textContent || ""); });
      if (objH) {
        var cur = objH.nextElementSibling;
        while (cur && cur.tagName !== "H3") {
          if (cur.tagName === "OL" || cur.tagName === "UL") {
            Array.prototype.slice.call(cur.querySelectorAll(":scope > li")).slice(0, 3).forEach(function (li) {
              var t = (li.textContent || "").replace(/\s+/g, " ").trim();
              if (t) list.push(t.length > 125 ? t.slice(0, 122) + "…" : t);
            });
            break;
          }
          cur = cur.nextElementSibling;
        }
      }
    }
    if (!list.length && lesson && lesson.summary) {
      list.push(lesson.summary);
    }
    return list;
  }

  function renderOverviewCard(hostEl, lesson, readingCard, opts) {
    if (!hostEl || !lesson) return;
    opts = opts || {};
    var sk = SKILL_LABELS[lesson.skillGroup] || { label: "Tin học đại cương", cls: "is-core" };
    var isAdv = lesson.level === "advanced";
    var quickTime = lesson.quickReadTime || "5 phút";
    var deepTime = lesson.deepReadTime || lesson.readingTime || "12 phút";
    var objs = extractObjectives(readingCard, lesson);

    hostEl.hidden = false;
    hostEl.innerHTML =
      '<div class="lesson-overview__top">' +
        '<div class="lesson-overview__badges">' +
          '<span class="skill-pill ' + sk.cls + '">' + esc(sk.label) + "</span>" +
          '<span class="level-pill ' + (isAdv ? "is-advanced" : "is-core") + '">' +
            (isAdv ? "Nâng cao • Đọc thêm" : "Kiến thức cốt lõi") +
          "</span>" +
          '<span class="lesson-overview__time">Đọc nhanh ' + esc(quickTime) + " · Đọc sâu " + esc(deepTime) + "</span>" +
        "</div>" +
        '<button type="button" class="btn btn--secondary btn--sm lesson-overview__try-btn" data-focus-sandbox>' +
          "Thực hành bên phải →" +
        "</button>" +
      "</div>" +
      (objs.length
        ? '<div class="lesson-overview__objs">' +
            '<p class="lesson-overview__label">Tóm tắt 60 giây — Sau bài này bạn làm được:</p>' +
            "<ul>" + objs.map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("") + "</ul>" +
          "</div>"
        : "");

    var tryBtn = hostEl.querySelector("[data-focus-sandbox]");
    if (tryBtn && typeof opts.onFocusSandbox === "function") {
      tryBtn.addEventListener("click", function () { opts.onFocusSandbox(); });
    }
  }

  /* ---------- 5. Trình đọc Chia bước H3 (Section Stepper chống tường chữ) ---------- */
  function shortStepLabel(rawTitle, idx) {
    var clean = String(rawTitle || "").replace(/\s+/g, " ").trim();
    if (/^Tự kiểm tra/i.test(clean)) return "Tự kiểm tra";
    if (/Tóm tắt/i.test(clean)) return "Tóm tắt";
    if (/Mục tiêu/i.test(clean)) return "Mục tiêu";
    if (/Hướng dẫn/i.test(clean)) return "Hướng dẫn";
    if (/Liên tưởng|Bối cảnh/i.test(clean)) return "Bối cảnh";
    var mNum = clean.match(/^(\d+\.\d+)\.?\s*(.*)$/);
    if (mNum) {
      var rest = mNum[2];
      return mNum[1] + " " + (rest.length > 22 ? rest.slice(0, 21) + "…" : rest);
    }
    return clean.length > 24 ? clean.slice(0, 23) + "…" : (clean || ("Mục " + (idx + 1)));
  }

  function buildStepper(readingCard, lesson, opts) {
    if (!readingCard || !lesson) return null;
    opts = opts || {};

    var rawChildren = Array.prototype.slice.call(readingCard.children);
    var h3Count = rawChildren.filter(function (el) { return el.tagName === "H3"; }).length;
    if (h3Count < 2) return null;

    var sections = [];
    var current = null;

    rawChildren.forEach(function (node) {
      if (node.tagName === "H3") {
        // Bỏ qua các mục meta thừa đã đưa lên Thẻ Tổng quan 60 giây nếu trùng
        var titleText = (node.textContent || "").trim();
        current = {
          title: titleText,
          shortLabel: shortStepLabel(titleText, sections.length),
          nodes: [node]
        };
        sections.push(current);
      } else {
        if (!current) {
          // Nội dung mở đầu trước H3 đầu tiên
          if (node.tagName === "HR") return;
          current = {
            title: "Khởi động bài học",
            shortLabel: "Khởi động",
            nodes: []
          };
          sections.push(current);
        }
        current.nodes.push(node);
      }
    });

    // Gom "Hướng dẫn học" + "Mục tiêu" + "Liên tưởng/Bối cảnh" đầu bài thành 1 bước "Tổng quan & Bối cảnh" gọn gàng
    var introBucket = [];
    var contentSections = [];
    sections.forEach(function (sec) {
      if (
        !contentSections.length &&
        /^(Khởi động|Hướng dẫn học|Mục tiêu bài học|Liên tưởng đại dương|Bối cảnh ứng dụng)/i.test(sec.title)
      ) {
        introBucket.push(sec);
      } else {
        contentSections.push(sec);
      }
    });

    if (introBucket.length > 1) {
      var mergedNodes = [];
      introBucket.forEach(function (s) { mergedNodes = mergedNodes.concat(s.nodes); });
      sections = [{
        title: "Mở đầu & Mục tiêu bài học",
        shortLabel: "Mở đầu",
        nodes: mergedNodes
      }].concat(contentSections);
    }

    if (sections.length < 2) return null;

    readingCard.innerHTML = "";
    var mode = getReaderMode();
    var activeIdx = sections.length > 1 && sections[0].shortLabel === "Mở đầu" ? 1 : 0;
    var visited = {};
    visited[0] = true;
    visited[activeIdx] = true;

    var bar = document.createElement("div");
    bar.className = "lesson-stepper-bar";
    bar.innerHTML =
      '<div class="lesson-stepper-bar__top">' +
        '<span class="lesson-stepper-bar__counter" data-step-counter></span>' +
        '<div class="lesson-stepper-bar__mode" role="group" aria-label="Chế độ đọc bài giảng">' +
          '<button type="button" class="lesson-mode-pill" data-read-mode="stepper">Đọc từng bước</button>' +
          '<button type="button" class="lesson-mode-pill" data-read-mode="full">Xem toàn bộ</button>' +
        "</div>" +
      "</div>" +
      '<div class="lesson-stepper-pills" data-step-pills role="tablist" aria-label="Các phần trong bài học"></div>';

    var bodyWrap = document.createElement("div");
    bodyWrap.className = "lesson-stepper-body";

    var sectionEls = sections.map(function (sec, idx) {
      var panel = document.createElement("section");
      panel.className = "lesson-step-panel";
      panel.setAttribute("data-step-idx", String(idx));
      panel.setAttribute("aria-label", sec.title);
      sec.nodes.forEach(function (n) { panel.appendChild(n); });

      // Thêm nút đồng bộ "Thử ngay bên phải →" ở các mục kiến thức chính (không chèn vào Tự kiểm tra)
      if (idx > 0 && !/Tự kiểm tra|Tóm tắt/i.test(sec.title)) {
        var ctaRow = document.createElement("div");
        ctaRow.className = "lesson-step-try";
        ctaRow.innerHTML =
          '<span class="lesson-step-try__hint">Vừa đọc xong mục này? Thao tác ngay để nhớ lâu gấp 3 lần.</span>' +
          '<button type="button" class="btn btn--secondary btn--sm" data-step-try="' + idx + '">Thử ngay bên phải →</button>';
        panel.appendChild(ctaRow);
      }
      bodyWrap.appendChild(panel);
      return panel;
    });

    var navFoot = document.createElement("div");
    navFoot.className = "lesson-stepper-nav";
    navFoot.innerHTML =
      '<button type="button" class="btn btn--secondary btn--sm" data-step-prev>← Phần trước</button>' +
      '<span class="lesson-stepper-nav__status" data-step-foot-label></span>' +
      '<button type="button" class="btn btn--primary btn--sm" data-step-next>Phần tiếp theo →</button>';

    readingCard.appendChild(bar);
    readingCard.appendChild(bodyWrap);
    readingCard.appendChild(navFoot);

    function notifyProgress() {
      var vCount = Object.keys(visited).length;
      if (typeof opts.onStepProgress === "function") {
        opts.onStepProgress(vCount, sections.length, activeIdx);
      }
    }

    function syncUI(scrollToTopOfCard) {
      var isFull = mode === "full";
      readingCard.classList.toggle("is-stepper-mode", !isFull);
      readingCard.classList.toggle("is-full-mode", isFull);

      bar.querySelectorAll("[data-read-mode]").forEach(function (btn) {
        btn.classList.toggle("is-active", btn.getAttribute("data-read-mode") === mode);
      });

      var counter = bar.querySelector("[data-step-counter]");
      if (counter) {
        counter.textContent = isFull
          ? ("Đang xem toàn bộ " + sections.length + " phần của bài học")
          : ("Phần " + (activeIdx + 1) + " / " + sections.length + " • " + sections[activeIdx].title);
      }

      var pillsEl = bar.querySelector("[data-step-pills]");
      if (pillsEl) {
        pillsEl.innerHTML = sections.map(function (s, idx) {
          var cls = "lesson-step-pill";
          if (!isFull && idx === activeIdx) cls += " is-active";
          else if (visited[idx]) cls += " is-visited";
          return '<button type="button" class="' + cls + '" role="tab" aria-selected="' + (!isFull && idx === activeIdx ? "true" : "false") + '" data-jump-step="' + idx + '">' +
            '<span class="lesson-step-pill__num">' + (idx + 1) + "</span>" +
            '<span>' + esc(s.shortLabel) + "</span>" +
          "</button>";
        }).join("");
      }

      sectionEls.forEach(function (panel, idx) {
        panel.hidden = !isFull && idx !== activeIdx;
      });

      navFoot.hidden = isFull;
      if (!isFull) {
        var prevBtn = navFoot.querySelector("[data-step-prev]");
        var nextBtn = navFoot.querySelector("[data-step-next]");
        var footLbl = navFoot.querySelector("[data-step-foot-label]");
        if (prevBtn) prevBtn.disabled = activeIdx <= 0;
        if (nextBtn) {
          nextBtn.disabled = activeIdx >= sections.length - 1;
          nextBtn.textContent = activeIdx >= sections.length - 1 ? "Đã tới phần cuối ✓" : "Phần tiếp theo →";
        }
        if (footLbl) footLbl.textContent = (activeIdx + 1) + " / " + sections.length;
      }

      if (scrollToTopOfCard && !isFull) {
        var rect = readingCard.getBoundingClientRect();
        if (rect.top < 56 || rect.top > 240) {
          readingCard.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
      notifyProgress();
    }

    bar.addEventListener("click", function (e) {
      var modeBtn = e.target.closest("[data-read-mode]");
      if (modeBtn) {
        mode = modeBtn.getAttribute("data-read-mode") === "full" ? "full" : "stepper";
        setReaderMode(mode);
        if (mode === "full") {
          sections.forEach(function (_, i) { visited[i] = true; });
        }
        syncUI(false);
        return;
      }
      var jumpBtn = e.target.closest("[data-jump-step]");
      if (jumpBtn) {
        var idx = Number(jumpBtn.getAttribute("data-jump-step"));
        if (!isNaN(idx) && idx >= 0 && idx < sections.length) {
          activeIdx = idx;
          visited[idx] = true;
          if (mode === "full") {
            syncUI(false);
            sectionEls[idx].scrollIntoView({ behavior: "smooth", block: "start" });
          } else {
            syncUI(true);
          }
        }
      }
    });

    navFoot.addEventListener("click", function (e) {
      if (e.target.closest("[data-step-prev]") && activeIdx > 0) {
        activeIdx--;
        visited[activeIdx] = true;
        syncUI(true);
        return;
      }
      if (e.target.closest("[data-step-next]") && activeIdx < sections.length - 1) {
        activeIdx++;
        visited[activeIdx] = true;
        syncUI(true);
      }
    });

    bodyWrap.addEventListener("click", function (e) {
      var tryBtn = e.target.closest("[data-step-try]");
      if (tryBtn && typeof opts.onFocusSandbox === "function") {
        opts.onFocusSandbox({ sectionTitle: sections[activeIdx] ? sections[activeIdx].title : "" });
      }
    });

    syncUI(false);

    return {
      getTotalSteps: function () { return sections.length; },
      jumpToStep: function (idx) {
        if (idx >= 0 && idx < sections.length) {
          activeIdx = idx;
          visited[idx] = true;
          syncUI(true);
        }
      }
    };
  }

  /* Tự động vẽ lại sơ đồ Mermaid khi đổi theme Sáng / Tối */
  var themeObserverBound = false;
  function bindThemeReRender() {
    if (themeObserverBound) return;
    themeObserverBound = true;
    try {
      var obs = new MutationObserver(function (mutations) {
        var changed = mutations.some(function (m) { return m.attributeName === "data-theme"; });
        if (!changed) return;
        var rc = document.getElementById("lesson-reading-card");
        if (rc) renderMermaid(rc);
      });
      obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    } catch (e) {}
  }

  global.THPLessonVisuals = {
    IMAGE_MANIFEST: IMAGE_MANIFEST,
    SKILL_LABELS: SKILL_LABELS,
    formatInlineCode: formatInlineCode,
    injectImageSlots: injectImageSlots,
    renderMermaid: renderMermaid,
    rewriteLinksAndFormat: rewriteLinksAndFormat,
    renderOverviewCard: renderOverviewCard,
    buildStepper: buildStepper,
    enhanceLesson: function (readingCard, overviewHost, lesson, opts) {
      bindThemeReRender();
      rewriteLinksAndFormat(readingCard, opts);
      renderOverviewCard(overviewHost, lesson, readingCard, opts);
      injectImageSlots(readingCard, lesson);
      renderMermaid(readingCard);
      return buildStepper(readingCard, lesson, opts);
    }
  };
})(window);
