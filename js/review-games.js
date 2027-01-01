/* ============================================================
   TinHocPortal — review-games.js
   Gắn toàn cục vào window.ReviewGames.
   Đầy đủ 5 mini-game + khung Mini-Feynman:
     - match (Nối cặp 2 cột: bấm chọn 2 lần + thẻ bẫy + combo + rung nhẹ khi sai)
     - cloze (Điền chỗ trống + Gợi ý 1/2 + hệ số 100%/70%/40%; mốc 14+ ẩn wordBank mặc định)
     - pipeline (Lắp 4 bước 1→2→3→4: kéo-thả & bấm chọn, nút Chạy thử tô đúng/lệch)
     - spot_error (Bắt lỗi nhật ký 4 dòng: bấm chọn dòng lỗi + 1 dòng giải thích cốt lõi)
     - rapid_contrast (Phản xạ 3 tình huống giữa 2 lựa chọn: click, phím ←/→, gạt cảm ứng)
     - feynman (Mini-Feynman: tự diễn đạt 1 câu rồi mở câu chốt chuẩn tự đối chiếu)
   ============================================================ */
(function (global) {
  "use strict";

  var SUPPORTED_MODES = ["match", "cloze", "pipeline", "spot_error", "rapid_contrast", "feynman"];
  var MODE_LABELS = {
    match: "Nối cặp",
    cloze: "Điền chỗ trống",
    pipeline: "Lắp quy trình",
    spot_error: "Bắt lỗi",
    rapid_contrast: "Phản xạ nhanh",
    feynman: "Mini-Feynman"
  };
  var GRADE_LABELS = {
    match: "Chốt & kiểm tra",
    cloze: "Kiểm tra điền từ",
    pipeline: "Kiểm tra thứ tự",
    spot_error: "Kiểm tra dòng lỗi",
    rapid_contrast: "Chốt phản xạ",
    feynman: "Xác nhận đối chiếu"
  };

  function esc(str) {
    return String(str === undefined || str === null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeAnswer(str) {
    return String(str || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");
  }

  function shuffle(arr) {
    var out = arr.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function isTypingTarget(el) {
    if (!el) return false;
    var tag = String(el.tagName || "").toUpperCase();
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || Boolean(el.isContentEditable);
  }

  function getSupportedModesForCard(card) {
    if (!card) return [];
    var modesObj = card.modes || {};
    return SUPPORTED_MODES.filter(function (m) {
      if (m === "feynman") {
        return Boolean(card.feynmanPrompt && card.feynmanRef);
      }
      return Boolean(modesObj[m]);
    });
  }

  function getGradeLabel(mode) {
    return GRADE_LABELS[mode] || "Kiểm tra câu trả lời";
  }

  /* ---------- 1. Match (Nối cặp 2 cột — trung tính trước khi chốt & kiểm tra) ---------- */
  function createMatchSession(container, card, callbacks) {
    var data = card.modes.match;
    var pairs = Array.isArray(data.pairs) ? data.pairs : [];
    var leftOrder = shuffle(pairs.map(function (p, idx) {
      return { id: idx, text: p.left, expected: p.right };
    }));
    var rightItems = pairs.map(function (p, idx) {
      return { key: "ok-" + idx, text: p.right, isDistractor: false };
    });
    if (data.distractor) {
      rightItems.push({ key: "trap-0", text: data.distractor, isDistractor: true });
    }
    var rightOrder = shuffle(rightItems);

    var selectedLeft = null;
    var selectedRight = null;
    // userPairs: [{ num: 1..N, leftId, rightText }] — CHỈ lưu ghép trung tính, KHÔNG chấm sớm
    var userPairs = [];
    var locked = false;
    var pairResults = null; // { [leftId]: boolean } — chỉ điền khi evaluate() / revealResult()

    function getPairByLeft(leftId) {
      for (var i = 0; i < userPairs.length; i++) {
        if (userPairs[i].leftId === leftId) return userPairs[i];
      }
      return null;
    }

    function getPairByRight(rightText) {
      for (var i = 0; i < userPairs.length; i++) {
        if (userPairs[i].rightText === rightText) return userPairs[i];
      }
      return null;
    }

    function removePair(pairObj) {
      if (!pairObj) return;
      userPairs = userPairs.filter(function (p) { return p !== pairObj; });
      // Đánh lại số cặp liên tiếp 1..k cho gọn gàng
      userPairs.forEach(function (p, idx) { p.num = idx + 1; });
    }

    function nextPairNum() {
      return userPairs.length + 1;
    }

    function isComplete() {
      return pairs.length > 0 && userPairs.length === pairs.length;
    }

    function notify() {
      if (callbacks && typeof callbacks.onStateChange === "function") {
        callbacks.onStateChange({
          mode: "match",
          canGrade: isComplete(),
          doneCount: userPairs.length,
          totalCount: pairs.length,
          hintLevel: 0,
          hintFactor: 1.0
        });
      }
    }

    function renderMatch() {
      var doneCount = userPairs.length;
      var complete = isComplete();
      var correctCount = 0;
      if (locked && pairResults) {
        pairs.forEach(function (_, id) {
          if (pairResults[id]) correctCount += 1;
        });
      }

      var leftHtml = leftOrder.map(function (item) {
        var pair = getPairByLeft(item.id);
        var isSelected = !locked && selectedLeft === item.id;
        var cls = "rg-match-btn";
        var tagHtml = "";
        var ariaLabel = item.text;

        if (locked && pairResults && pair) {
          var isRight = Boolean(pairResults[item.id]);
          cls += isRight ? " is-matched" : " is-wrong";
          tagHtml = isRight
            ? '<span class="rg-match-tag rg-match-tag--ok">✓ Cặp ' + pair.num + "</span>"
            : '<span class="rg-match-tag rg-match-tag--err">✕ Cặp ' + pair.num + "</span>";
          ariaLabel += isRight ? (" — Đúng cặp " + pair.num) : (" — Chưa đúng cặp " + pair.num);
        } else if (pair) {
          cls += " is-paired";
          tagHtml = '<span class="rg-match-tag rg-match-tag--neutral">Cặp ' + pair.num + "</span>";
          ariaLabel += " — Đã ghép Cặp " + pair.num + ". Bấm để gỡ cặp";
        } else if (isSelected) {
          cls += " is-selected";
          tagHtml = '<span class="rg-match-tag rg-match-tag--neutral">Đang chọn</span>';
        }

        return (
          '<button type="button" class="' + cls + '" data-rg-left="' + item.id + '"' +
          (locked ? " disabled" : "") +
          ' aria-pressed="' + (isSelected || Boolean(pair) ? "true" : "false") + '"' +
          ' aria-label="' + esc(ariaLabel) + '">' +
            "<span>" + esc(item.text) + "</span>" +
            tagHtml +
          "</button>"
        );
      }).join("");

      var rightHtml = rightOrder.map(function (item) {
        var pair = getPairByRight(item.text);
        var isSelected = !locked && selectedRight === item.text;
        var cls = "rg-match-btn";
        var tagHtml = "";
        var ariaLabel = item.text;

        if (locked && pairResults) {
          if (pair) {
            var isRight = Boolean(pairResults[pair.leftId]);
            cls += isRight ? " is-matched" : " is-wrong";
            tagHtml = isRight
              ? '<span class="rg-match-tag rg-match-tag--ok">✓ Cặp ' + pair.num + "</span>"
              : '<span class="rg-match-tag rg-match-tag--err">✕ Cặp ' + pair.num + "</span>";
          } else if (item.isDistractor) {
            cls += " is-distractor-leftover";
            tagHtml = '<span class="rg-match-tag rg-match-tag--neutral">Bẫy</span>';
          } else {
            cls += " is-distractor-leftover";
          }
        } else if (pair) {
          cls += " is-paired";
          tagHtml = '<span class="rg-match-tag rg-match-tag--neutral">Cặp ' + pair.num + "</span>";
          ariaLabel += " — Đã ghép Cặp " + pair.num + ". Bấm để gỡ cặp";
        } else if (isSelected) {
          cls += " is-selected";
          tagHtml = '<span class="rg-match-tag rg-match-tag--neutral">Đang chọn</span>';
        }

        return (
          '<button type="button" class="' + cls + '" data-rg-right="' + esc(item.text) + '"' +
          (locked ? " disabled" : "") +
          ' aria-pressed="' + (isSelected || Boolean(pair) ? "true" : "false") + '"' +
          ' aria-label="' + esc(ariaLabel) + '">' +
            "<span>" + esc(item.text) + "</span>" +
            tagHtml +
          "</button>"
        );
      }).join("");

      var statusPillsHtml = locked && pairResults
        ? '<span class="rg-pill ' + (correctCount === pairs.length ? "rg-pill--success" : (correctCount >= pairs.length - 1 ? "rg-pill--warning" : "rg-pill--error")) + '">Đúng ' + correctCount + "/" + pairs.length + "</span>"
        : '<span class="rg-pill rg-pill--accent">Đã nối ' + doneCount + "/" + pairs.length + "</span>";

      var bottomHtml = "";
      if (locked && pairResults) {
        if (correctCount === pairs.length) {
          bottomHtml =
            '<p class="rg-inline-hint rg-inline-hint--success" role="status" aria-live="polite">' +
              "✓ Chính xác toàn bộ " + pairs.length + " cặp." +
            "</p>";
        } else {
          bottomHtml =
            '<p class="rg-inline-hint rg-inline-hint--warning" role="status" aria-live="polite">' +
              "✕ Có " + (pairs.length - correctCount) + " cặp chưa khớp. Gợi ý: " +
              esc(data.hint || "Kiểm tra lại công dụng từng công cụ ở các cặp tô đỏ.") +
            "</p>";
        }
      } else {
        bottomHtml =
          '<div class="rg-match-status">' +
            '<span class="rg-feedback-meta">' +
              (complete
                ? "Đã nối đủ " + pairs.length + " cặp. Hãy chọn Mức tự tin (1–5) rồi bấm Chốt & kiểm tra."
                : "Bấm lại một thẻ đã ghép để gỡ cặp nếu muốn đổi. Kết quả chỉ hiện sau khi chốt.") +
            "</span>" +
            (doneCount > 0 || selectedLeft !== null || selectedRight !== null
              ? '<button type="button" class="rg-reset-btn" data-rg-reset>Làm lại cặp</button>'
              : "") +
          "</div>";
      }

      container.innerHTML =
        '<div class="rg-stage">' +
          '<div class="rg-stage-head">' +
            '<p class="rg-instruction">Bấm chọn 1 tình huống bên trái và 1 công cụ bên phải để ghép cặp (có 1 thẻ bẫy không dùng đến).</p>' +
            '<div class="rg-match-status">' +
              statusPillsHtml +
            "</div>" +
          "</div>" +
          '<div class="rg-match-grid">' +
            '<div class="rg-match-col" role="group" aria-label="Cột tình huống">' +
              '<p class="rg-col-title">Tình huống</p>' +
              leftHtml +
            "</div>" +
            '<div class="rg-match-col" role="group" aria-label="Cột công cụ">' +
              '<p class="rg-col-title">Công cụ (gồm 1 bẫy)</p>' +
              rightHtml +
            "</div>" +
          "</div>" +
          bottomHtml +
        "</div>";

      container.querySelectorAll("[data-rg-left]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (locked) return;
          var id = Number(btn.getAttribute("data-rg-left"));
          var existing = getPairByLeft(id);
          if (existing) {
            removePair(existing);
            selectedLeft = null;
            selectedRight = null;
            renderMatch();
            notify();
            return;
          }
          selectedLeft = selectedLeft === id ? null : id;
          tryPair();
        });
      });

      container.querySelectorAll("[data-rg-right]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (locked) return;
          var val = btn.getAttribute("data-rg-right");
          var existing = getPairByRight(val);
          if (existing) {
            removePair(existing);
            selectedLeft = null;
            selectedRight = null;
            renderMatch();
            notify();
            return;
          }
          selectedRight = selectedRight === val ? null : val;
          tryPair();
        });
      });

      var resetBtn = container.querySelector("[data-rg-reset]");
      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          if (locked) return;
          selectedLeft = null;
          selectedRight = null;
          userPairs = [];
          pairResults = null;
          renderMatch();
          notify();
        });
      }
    }

    function tryPair() {
      if (selectedLeft === null || selectedRight === null) {
        renderMatch();
        return;
      }
      // CHỈ lưu cặp trung tính, tuyệt đối KHÔNG kiểm tra đúng/sai hay lộ gợi ý tại đây
      userPairs.push({
        num: nextPairNum(),
        leftId: selectedLeft,
        rightText: selectedRight
      });
      selectedLeft = null;
      selectedRight = null;
      pairResults = null;
      renderMatch();
      notify();
    }

    renderMatch();
    notify();

    return {
      mode: "match",
      evaluate: function () {
        if (!isComplete()) {
          return {
            ready: false,
            isCorrect: false,
            hintLevel: 0,
            hintFactor: 1.0,
            detail: "Hãy nối đủ cả " + pairs.length + " cặp trước khi kiểm tra."
          };
        }
        var results = {};
        var correctCount = 0;
        userPairs.forEach(function (up) {
          var target = pairs[up.leftId];
          var ok = Boolean(target && target.right === up.rightText);
          results[up.leftId] = ok;
          if (ok) correctCount += 1;
        });
        pairResults = results;
        var isCorrect = correctCount === pairs.length;
        return {
          ready: true,
          isCorrect: isCorrect,
          hintLevel: 0,
          hintFactor: 1.0,
          detail: isCorrect
            ? ("Nối đúng cả " + pairs.length + " cặp.")
            : ("Nối đúng " + correctCount + "/" + pairs.length + " cặp — xem lại các cặp tô đỏ.")
        };
      },
      revealResult: function () {
        locked = true;
        if (!pairResults && isComplete()) {
          var results = {};
          userPairs.forEach(function (up) {
            var target = pairs[up.leftId];
            results[up.leftId] = Boolean(target && target.right === up.rightText);
          });
          pairResults = results;
        }
        renderMatch();
      }
    };
  }

  /* ---------- 2. Cloze (Điền chỗ trống) ---------- */
  function createClozeSession(container, card, callbacks, options) {
    var data = card.modes.cloze;
    var answers = Array.isArray(data.answers) ? data.answers : [];
    var values = answers.map(function () { return ""; });
    var activeBlank = 0;
    var hintLevel = 0;
    var locked = false;
    var gradedStates = null;
    var wordBank = shuffle(Array.isArray(data.wordBank) ? data.wordBank : []);
    var intervalDays = (options && Number(options.intervalDays)) || 1;
    var hideWordBankDefault = intervalDays >= 14 || Boolean(options && options.hideWordBank);

    function getHintFactor() {
      if (hintLevel >= 2) return 0.4;
      if (hintLevel === 1) return 0.7;
      return 1.0;
    }

    function allFilled() {
      if (!answers.length) return false;
      for (var i = 0; i < answers.length; i++) {
        if (!String(values[i] || "").trim()) return false;
      }
      return true;
    }

    function notify() {
      if (callbacks && typeof callbacks.onStateChange === "function") {
        callbacks.onStateChange({
          mode: "cloze",
          canGrade: allFilled(),
          hintLevel: hintLevel,
          hintFactor: getHintFactor()
        });
      }
    }

    function buildSentenceHtml() {
      var tpl = String(data.template || "");
      var parts = tpl.split(/(\{\{\d+\}\})/g);
      return parts.map(function (part) {
        var match = /^\{\{(\d+)\}\}$/.exec(part);
        if (!match) return esc(part);
        var idx = Number(match[1]);
        var cls = "rg-cloze-input";
        if (!locked && activeBlank === idx) cls += " is-active";
        if (gradedStates) {
          cls += gradedStates[idx] ? " is-correct" : " is-wrong";
        }
        return (
          '<input type="text" class="' + cls + '" data-rg-blank="' + idx + '"' +
          ' value="' + esc(values[idx] || "") + '"' +
          ' placeholder="ô ' + (idx + 1) + '"' +
          ' autocomplete="off" spellcheck="false"' +
          ' aria-label="Chỗ trống số ' + (idx + 1) + '"' +
          (locked ? " disabled" : "") +
          ">"
        );
      }).join("");
    }

    function renderCloze() {
      var factorPct = Math.round(getHintFactor() * 100);
      var factorCls = factorPct === 100
        ? "rg-pill--success"
        : (factorPct === 70 ? "rg-pill--warning" : "rg-pill--error");

      var bankHtml = "";
      if (!hideWordBankDefault && hintLevel >= 2 && wordBank.length) {
        var usedLower = values.map(normalizeAnswer);
        bankHtml =
          '<div class="rg-wordbank" role="group" aria-label="Ngân hàng từ gợi ý">' +
            wordBank.map(function (word) {
              var isUsed = usedLower.indexOf(normalizeAnswer(word)) !== -1;
              return (
                '<button type="button" class="rg-word-chip' + (isUsed ? " is-used" : "") + '"' +
                ' data-rg-word="' + esc(word) + '"' +
                (locked ? " disabled" : "") + ">" +
                  esc(word) +
                "</button>"
              );
            }).join("") +
          "</div>";
      }

      var answerReveal = "";
      if (gradedStates && gradedStates.some(function (ok) { return !ok; })) {
        answerReveal =
          '<p class="rg-inline-hint rg-inline-hint--warning" role="status">' +
            "Đáp án chuẩn: " +
            answers.map(function (ans, i) {
              return "(" + (i + 1) + ") " + ans;
            }).join(" • ") +
          "</p>";
      }

      container.innerHTML =
        '<div class="rg-stage">' +
          '<div class="rg-stage-head">' +
            '<p class="rg-instruction">' +
              (hideWordBankDefault
                ? "Mốc 14+ ngày: tự truy xuất từ khóa (ẩn mặc định ngân hàng từ)."
                : "Tự gõ từ khóa vào ô trống (ít gợi ý = điểm nhớ cao hơn).") +
            "</p>" +
            '<span class="rg-pill ' + factorCls + '">Hệ số ' + factorPct + "%</span>" +
          "</div>" +
          '<p class="rg-cloze-sentence">' + buildSentenceHtml() + "</p>" +
          '<div class="rg-hint-actions">' +
            '<button type="button" class="rg-hint-btn' + (hintLevel >= 1 ? " is-used" : "") + '" data-rg-hint="1"' +
              (locked || hintLevel >= 1 ? " disabled" : "") + ">" +
              (hintLevel >= 1 ? "✓ Đã mở Gợi ý 1 (70%)" : "Gợi ý 1 (hệ số 70%)") +
            "</button>" +
            (!hideWordBankDefault
              ? '<button type="button" class="rg-hint-btn' + (hintLevel >= 2 ? " is-used" : "") + '" data-rg-hint="2"' +
                  (locked || hintLevel >= 2 ? " disabled" : "") + ">" +
                  (hintLevel >= 2 ? "✓ Đã mở Gợi ý 2 (40%)" : "Gợi ý 2: Thẻ từ (40%)") +
                "</button>"
              : "") +
          "</div>" +
          (hintLevel >= 1 && data.hint1
            ? '<p class="rg-inline-hint" role="status" aria-live="polite"><strong>Gợi ý 1:</strong> ' + esc(data.hint1) + "</p>"
            : "") +
          bankHtml +
          answerReveal +
        "</div>";

      container.querySelectorAll("[data-rg-blank]").forEach(function (inp) {
        var idx = Number(inp.getAttribute("data-rg-blank"));
        inp.addEventListener("focus", function () {
          activeBlank = idx;
          container.querySelectorAll("[data-rg-blank]").forEach(function (el) {
            el.classList.toggle("is-active", Number(el.getAttribute("data-rg-blank")) === activeBlank);
          });
        });
        inp.addEventListener("input", function () {
          values[idx] = inp.value;
          notify();
        });
        inp.addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" && !locked && allFilled()) {
            ev.preventDefault();
            if (callbacks && typeof callbacks.onSubmitShortcut === "function") {
              callbacks.onSubmitShortcut();
            }
          }
        });
      });

      container.querySelectorAll("[data-rg-hint]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (locked) return;
          var lvl = Number(btn.getAttribute("data-rg-hint"));
          if (lvl > hintLevel) {
            hintLevel = lvl;
            renderCloze();
            notify();
          }
        });
      });

      container.querySelectorAll("[data-rg-word]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (locked) return;
          var word = btn.getAttribute("data-rg-word");
          var targetIdx = activeBlank;
          if (targetIdx < 0 || targetIdx >= values.length || String(values[targetIdx] || "").trim() !== "") {
            var firstEmpty = -1;
            for (var i = 0; i < values.length; i++) {
              if (!String(values[i] || "").trim()) {
                firstEmpty = i;
                break;
              }
            }
            if (firstEmpty !== -1) targetIdx = firstEmpty;
          }
          values[targetIdx] = word;
          for (var k = 0; k < values.length; k++) {
            if (!String(values[k] || "").trim()) {
              activeBlank = k;
              break;
            }
          }
          renderCloze();
          notify();
        });
      });
    }

    renderCloze();
    notify();

    return {
      mode: "cloze",
      evaluate: function () {
        if (!allFilled()) {
          return {
            ready: false,
            isCorrect: false,
            hintLevel: hintLevel,
            hintFactor: getHintFactor(),
            detail: "Hãy điền đủ các ô trống trước khi kiểm tra."
          };
        }
        var states = answers.map(function (ans, idx) {
          return normalizeAnswer(values[idx]) === normalizeAnswer(ans);
        });
        var isCorrect = states.every(Boolean);
        var factor = getHintFactor();
        gradedStates = states;
        return {
          ready: true,
          isCorrect: isCorrect,
          hintLevel: hintLevel,
          hintFactor: factor,
          detail: isCorrect
            ? ("Điền chính xác (hệ số " + Math.round(factor * 100) + "%).")
            : "Chưa khớp đáp án chuẩn — xem lại phần tô đỏ."
        };
      },
      revealResult: function () {
        locked = true;
        renderCloze();
      }
    };
  }

  /* ---------- 3. Pipeline (Lắp ghép 4 bước 1 → 2 → 3 → 4) ---------- */
  function createPipelineSession(container, card, callbacks) {
    var data = card.modes.pipeline;
    var expectedSteps = Array.isArray(data.steps) ? data.steps : [];
    var poolItems = shuffle(expectedSteps.map(function (text, idx) {
      return { id: "st-" + idx, text: text };
    }));
    var slots = expectedSteps.map(function () { return null; });
    var slotChecks = null; // chỉ tính & tô màu sau khi bấm [data-rc-grade]
    var locked = false;
    var dragPayload = null;

    function isInSlot(itemId) {
      for (var i = 0; i < slots.length; i++) {
        if (slots[i] && slots[i].id === itemId) return true;
      }
      return false;
    }

    function allFilled() {
      return expectedSteps.length > 0 && slots.every(function (s) { return s !== null; });
    }

    function notify() {
      if (callbacks && typeof callbacks.onStateChange === "function") {
        callbacks.onStateChange({
          mode: "pipeline",
          canGrade: allFilled(),
          hintLevel: 0,
          hintFactor: 1.0
        });
      }
    }

    function placeItemInSlot(itemObj, targetIdx) {
      if (locked || !itemObj || targetIdx < 0 || targetIdx >= slots.length) return;
      var existingIdx = -1;
      for (var i = 0; i < slots.length; i++) {
        if (slots[i] && slots[i].id === itemObj.id) {
          existingIdx = i;
          break;
        }
      }
      var displaced = slots[targetIdx];
      if (existingIdx !== -1) {
        slots[existingIdx] = displaced || null;
      }
      slots[targetIdx] = itemObj;
      slotChecks = null;
      renderPipeline();
      notify();
    }

    function renderPipeline() {
      var filledCount = slots.filter(Boolean).length;
      var readyAll = allFilled();

      var slotsHtml = slots.map(function (item, idx) {
        var cls = "rg-slot";
        var statusTag = "";
        if (item) cls += " is-filled";
        // CHỈ hiện ✓ Đúng / ✕ Lệch sau khi locked (đã bấm nút kiểm tra chính [data-rc-grade])
        if (locked && slotChecks && item) {
          if (slotChecks[idx]) {
            cls += " is-correct";
            statusTag = '<span class="rg-slot-mark rg-slot-mark--ok">✓ Đúng</span>';
          } else {
            cls += " is-wrong";
            statusTag = '<span class="rg-slot-mark rg-slot-mark--err">✕ Lệch</span>';
          }
        }
        return (
          '<button type="button" class="' + cls + '" data-rg-slot="' + idx + '"' +
          (locked ? " disabled" : "") +
          (item && !locked ? ' draggable="true"' : "") +
          ' aria-label="Khe số ' + (idx + 1) + (item ? (": " + item.text + (locked ? "" : ". Bấm để hoàn tác")) : ": trống") + '">' +
            '<span class="rg-slot-num">Bước ' + (idx + 1) + "</span>" +
            '<span class="rg-slot-text">' + (item ? esc(item.text) : "Thả hoặc bấm thẻ bước...") + "</span>" +
            statusTag +
          "</button>"
        );
      }).join("");

      var trayHtml = poolItems.map(function (item) {
        var used = isInSlot(item.id);
        return (
          '<button type="button" class="rg-pipe-chip' + (used ? " is-used" : "") + '"' +
          ' data-rg-chip="' + item.id + '"' +
          (used || locked ? " disabled" : ' draggable="true"') + ">" +
            esc(item.text) +
          "</button>"
        );
      }).join("");

      var infoHtml = "";
      if (locked && slotChecks) {
        var okCount = slotChecks.filter(Boolean).length;
        if (okCount === expectedSteps.length) {
          infoHtml =
            '<p class="rg-inline-hint rg-inline-hint--success" role="status" aria-live="polite">' +
              "✓ Thứ tự chuẩn xác cả " + expectedSteps.length + " bước." +
            "</p>";
        } else {
          infoHtml =
            '<p class="rg-inline-hint rg-inline-hint--warning" role="status" aria-live="polite">' +
              "✕ Có " + (expectedSteps.length - okCount) + " bước chưa đúng vị trí. Gợi ý: " +
              esc(data.hint || "Kiểm tra lại logic phụ thuộc giữa các bước.") +
            "</p>";
        }
      } else {
        infoHtml =
          '<p class="rg-feedback-meta">' +
            (readyAll
              ? "Đã xếp đủ " + expectedSteps.length + " bước. Hãy chọn Mức tự tin (1–5) rồi bấm Kiểm tra thứ tự."
              : "Hãy xếp đủ " + expectedSteps.length + " bước và chọn Mức tự tin (1–5) trước khi kiểm tra.") +
          "</p>";
      }

      container.innerHTML =
        '<div class="rg-stage">' +
          '<div class="rg-stage-head">' +
            '<p class="rg-instruction">' + esc(data.prompt || "Kéo-thả hoặc bấm từng thẻ bước để xếp thứ tự 1 → 4. Bấm lại khe để hoàn tác.") + "</p>" +
            '<div class="rg-match-status">' +
              '<span class="rg-pill rg-pill--accent">Đã xếp ' + filledCount + "/" + expectedSteps.length + "</span>" +
              (locked && slotChecks
                ? '<span class="rg-pill ' + (slotChecks.every(Boolean) ? "rg-pill--success" : "rg-pill--error") + '">Đúng ' + slotChecks.filter(Boolean).length + "/" + expectedSteps.length + "</span>"
                : "") +
            "</div>" +
          "</div>" +
          '<div class="rg-pipeline-slots" role="list" aria-label="4 khe thứ tự quy trình">' +
            slotsHtml +
          "</div>" +
          '<div class="rg-pipeline-tray" role="group" aria-label="Các bước đã xáo trộn">' +
            trayHtml +
          "</div>" +
          '<div class="rg-match-status">' +
            infoHtml +
            (!locked && filledCount > 0
              ? '<button type="button" class="rg-reset-btn" data-rg-pipe-reset>Xếp lại</button>'
              : "") +
          "</div>" +
        "</div>";

      container.querySelectorAll("[data-rg-chip]").forEach(function (btn) {
        var itemId = btn.getAttribute("data-rg-chip");
        var itemObj = poolItems.find(function (x) { return x.id === itemId; });
        btn.addEventListener("click", function () {
          if (locked || !itemObj || isInSlot(itemId)) return;
          var emptyIdx = slots.indexOf(null);
          if (emptyIdx === -1) return;
          placeItemInSlot(itemObj, emptyIdx);
        });
        btn.addEventListener("dragstart", function (ev) {
          if (locked || !itemObj) return;
          dragPayload = { source: "pool", itemId: itemId, slotIdx: -1 };
          if (ev.dataTransfer) {
            ev.dataTransfer.effectAllowed = "move";
            try { ev.dataTransfer.setData("text/plain", itemId); } catch (e) {}
          }
        });
      });

      container.querySelectorAll("[data-rg-slot]").forEach(function (slotEl) {
        var idx = Number(slotEl.getAttribute("data-rg-slot"));
        slotEl.addEventListener("click", function () {
          if (locked || !slots[idx]) return;
          slots[idx] = null;
          slotChecks = null;
          renderPipeline();
          notify();
        });
        slotEl.addEventListener("dragstart", function (ev) {
          if (locked || !slots[idx]) return;
          dragPayload = { source: "slot", itemId: slots[idx].id, slotIdx: idx };
          if (ev.dataTransfer) {
            ev.dataTransfer.effectAllowed = "move";
            try { ev.dataTransfer.setData("text/plain", slots[idx].id); } catch (e) {}
          }
        });
        slotEl.addEventListener("dragover", function (ev) {
          if (locked) return;
          ev.preventDefault();
          slotEl.classList.add("is-dragover");
        });
        slotEl.addEventListener("dragleave", function () {
          slotEl.classList.remove("is-dragover");
        });
        slotEl.addEventListener("drop", function (ev) {
          if (locked) return;
          ev.preventDefault();
          slotEl.classList.remove("is-dragover");
          var itemId = dragPayload && dragPayload.itemId;
          if (!itemId && ev.dataTransfer) {
            try { itemId = ev.dataTransfer.getData("text/plain"); } catch (e) {}
          }
          var itemObj = poolItems.find(function (x) { return x.id === itemId; });
          dragPayload = null;
          if (itemObj) placeItemInSlot(itemObj, idx);
        });
      });

      var resetBtn = container.querySelector("[data-rg-pipe-reset]");
      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          if (locked) return;
          slots = expectedSteps.map(function () { return null; });
          slotChecks = null;
          renderPipeline();
          notify();
        });
      }
    }

    renderPipeline();
    notify();

    return {
      mode: "pipeline",
      evaluate: function () {
        if (!allFilled()) {
          return {
            ready: false,
            isCorrect: false,
            hintLevel: 0,
            hintFactor: 1.0,
            detail: "Hãy xếp đủ cả " + expectedSteps.length + " bước trước khi kiểm tra."
          };
        }
        slotChecks = slots.map(function (item, idx) {
          return Boolean(item && item.text === expectedSteps[idx]);
        });
        var isCorrect = slotChecks.every(Boolean);
        return {
          ready: true,
          isCorrect: isCorrect,
          hintLevel: 0,
          hintFactor: 1.0,
          detail: isCorrect
            ? "Lắp đúng toàn bộ thứ tự quy trình."
            : "Còn bước lệch vị trí — xem lại dấu ✓/✕ trên từng khe."
        };
      },
      revealResult: function () {
        locked = true;
        if (!slotChecks && allFilled()) {
          slotChecks = slots.map(function (item, idx) {
            return Boolean(item && item.text === expectedSteps[idx]);
          });
        }
        renderPipeline();
      }
    };
  }

  /* ---------- 4. Spot Error (Bắt lỗi thực chiến) ---------- */
  function createSpotErrorSession(container, card, callbacks) {
    var data = card.modes.spot_error;
    var lines = Array.isArray(data.lines) ? data.lines : [];
    var selectedIdx = null;
    var locked = false;

    function notify() {
      if (callbacks && typeof callbacks.onStateChange === "function") {
        callbacks.onStateChange({
          mode: "spot_error",
          canGrade: selectedIdx !== null,
          hintLevel: 0,
          hintFactor: 1.0
        });
      }
    }

    function renderSpot() {
      var linesHtml = lines.map(function (ln, idx) {
        var isSel = selectedIdx === idx;
        var cls = "rg-log-line";
        var badge = "";
        if (locked) {
          if (ln.isError && isSel) {
            cls += " is-correct";
            badge = '<span class="rg-slot-mark rg-slot-mark--ok">✓ Bắt trúng lỗi</span>';
          } else if (ln.isError && !isSel) {
            cls += " is-target-error";
            badge = '<span class="rg-slot-mark rg-slot-mark--err">⚠ Dòng lỗi thật</span>';
          } else if (!ln.isError && isSel) {
            cls += " is-wrong";
            badge = '<span class="rg-slot-mark rg-slot-mark--err">✕ Không phải lỗi</span>';
          }
        } else if (isSel) {
          cls += " is-selected";
          badge = '<span class="rg-match-tag">Đã chọn</span>';
        }
        return (
          '<button type="button" class="' + cls + '" data-rg-log="' + idx + '"' +
          (locked ? " disabled" : "") +
          ' aria-pressed="' + (isSel ? "true" : "false") + '">' +
            '<span class="rg-log-text">' + esc(ln.text) + "</span>" +
            badge +
          "</button>"
        );
      }).join("");

      var explainHtml = "";
      if (locked && data.errorExplain) {
        var pickedRight = selectedIdx !== null && lines[selectedIdx] && lines[selectedIdx].isError;
        explainHtml =
          '<p class="rg-inline-hint ' + (pickedRight ? "rg-inline-hint--success" : "rg-inline-hint--error") + '" role="status" aria-live="polite">' +
            (pickedRight ? "✓ " : "⚠ ") + esc(data.errorExplain) +
          "</p>";
      }

      container.innerHTML =
        '<div class="rg-stage">' +
          '<div class="rg-stage-head">' +
            '<p class="rg-instruction">' + esc(data.prompt || "Bấm trực tiếp vào dòng thao tác gây lỗi rồi bấm kiểm tra.") + "</p>" +
            '<span class="rg-pill rg-pill--accent">Nhật ký 4 bước</span>' +
          "</div>" +
          '<div class="rg-log-box">' +
            '<fieldset class="rg-fieldset">' +
              '<legend class="rg-legend">Chọn 1 dòng thao tác gây lỗi</legend>' +
              linesHtml +
            "</fieldset>" +
          "</div>" +
          explainHtml +
        "</div>";

      container.querySelectorAll("[data-rg-log]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (locked) return;
          selectedIdx = Number(btn.getAttribute("data-rg-log"));
          renderSpot();
          notify();
        });
      });
    }

    renderSpot();
    notify();

    return {
      mode: "spot_error",
      evaluate: function () {
        if (selectedIdx === null || !lines[selectedIdx]) {
          return {
            ready: false,
            isCorrect: false,
            hintLevel: 0,
            hintFactor: 1.0,
            detail: "Hãy chọn 1 dòng trong nhật ký trước khi kiểm tra."
          };
        }
        var isCorrect = Boolean(lines[selectedIdx].isError);
        return {
          ready: true,
          isCorrect: isCorrect,
          hintLevel: 0,
          hintFactor: 1.0,
          detail: isCorrect ? "Bắt đúng dòng gây lỗi." : "Chọn nhầm dòng an toàn — xem giải thích bên dưới."
        };
      },
      revealResult: function () {
        locked = true;
        renderSpot();
      }
    };
  }

  /* ---------- 5. Rapid Contrast (Phản xạ phân biệt nhanh) ---------- */
  function createRapidContrastSession(container, card, callbacks) {
    var items = Array.isArray(card.modes.rapid_contrast) ? card.modes.rapid_contrast : [];
    var responses = items.map(function () { return null; }); // { chosen } trước khi chấm; chỉ so đáp án khi evaluate/reveal
    var editingIdx = null;
    var locked = false;
    var touchStartX = null;
    var touchStartY = null;

    function answeredCount() {
      return responses.filter(Boolean).length;
    }

    function isDone() {
      return items.length > 0 && answeredCount() === items.length && editingIdx === null;
    }

    function getActiveIdx() {
      if (editingIdx !== null) return editingIdx;
      for (var i = 0; i < responses.length; i++) {
        if (!responses[i]) return i;
      }
      return -1;
    }

    function notify() {
      if (callbacks && typeof callbacks.onStateChange === "function") {
        callbacks.onStateChange({
          mode: "rapid_contrast",
          canGrade: isDone(),
          hintLevel: 0,
          hintFactor: 1.0
        });
      }
    }

    function chooseOption(optionIdx) {
      if (locked) return;
      var activeIdx = getActiveIdx();
      if (activeIdx < 0 || activeIdx >= items.length) return;
      var q = items[activeIdx];
      if (!q || !Array.isArray(q.options) || !q.options[optionIdx]) return;
      responses[activeIdx] = { chosen: q.options[optionIdx] };
      editingIdx = null;
      renderRapid();
      notify();
    }

    function renderRapid() {
      var doneCount = answeredCount();
      var activeIdx = getActiveIdx();
      var showSummary = locked || isDone();
      var correctCount = 0;
      if (locked) {
        items.forEach(function (q, idx) {
          if (responses[idx] && responses[idx].chosen === q.answer) correctCount += 1;
        });
      }

      // Chấm tiến độ: CHỈ trung tính trước khi bấm [data-rc-grade]
      var dotsHtml = items.map(function (q, idx) {
        var r = responses[idx];
        var cls = "rg-rapid-dot";
        if (locked) {
          cls += (r && r.chosen === q.answer) ? " is-ok" : " is-err";
        } else if (idx === activeIdx) {
          cls += " is-now";
        } else if (r) {
          cls += " is-answered";
        }
        return '<span class="' + cls + '" aria-label="Tình huống ' + (idx + 1) + '"></span>';
      }).join("");

      if (showSummary) {
        var summaryRows = items.map(function (q, idx) {
          var r = responses[idx] || { chosen: "" };
          if (locked) {
            var isRight = r.chosen === q.answer;
            return (
              '<div class="rg-rapid-row ' + (isRight ? "is-ok" : "is-err") + '">' +
                '<span class="rg-rapid-row__prompt">' + (idx + 1) + ". " + esc(q.prompt) + "</span>" +
                '<span class="rg-slot-mark ' + (isRight ? "rg-slot-mark--ok" : "rg-slot-mark--err") + '">' +
                  (isRight ? ("✓ " + esc(r.chosen)) : ("✕ " + esc(r.chosen) + " → " + esc(q.answer))) +
                "</span>" +
              "</div>"
            );
          }
          // Trước khi chốt kiểm tra: CHỈ hiện lựa chọn trung tính, cho bấm để đổi lại
          return (
            '<button type="button" class="rg-rapid-row rg-rapid-row--editable" data-rg-rapid-edit="' + idx + '"' +
              ' aria-label="Đổi lựa chọn cho tình huống ' + (idx + 1) + '">' +
              '<span class="rg-rapid-row__prompt">' + (idx + 1) + ". " + esc(q.prompt) + "</span>" +
              '<span class="rg-rapid-choice-pill">' + esc(r.chosen) + "</span>" +
            "</button>"
          );
        }).join("");

        container.innerHTML =
          '<div class="rg-stage">' +
            '<div class="rg-stage-head">' +
              '<p class="rg-instruction">' +
                (locked
                  ? ("Kết quả lượt phản xạ " + items.length + " tình huống.")
                  : "Đã ghi nhận đủ " + items.length + "/" + items.length + " lựa chọn. Bấm vào dòng bất kỳ nếu muốn đổi lại.") +
              "</p>" +
              '<div class="rg-match-status">' +
                '<div class="rg-rapid-dots">' + dotsHtml + "</div>" +
                (locked
                  ? '<span class="rg-pill ' + (correctCount === items.length ? "rg-pill--success" : (correctCount >= 2 ? "rg-pill--warning" : "rg-pill--error")) + '">Đúng ' + correctCount + "/" + items.length + "</span>"
                  : '<span class="rg-pill rg-pill--accent">Đã chọn ' + doneCount + "/" + items.length + "</span>") +
              "</div>" +
            "</div>" +
            '<div class="rg-rapid-summary">' + summaryRows + "</div>" +
            (!locked
              ? '<div class="rg-match-status"><span class="rg-feedback-meta">Hãy chọn Mức tự tin (1–5) rồi bấm Chốt phản xạ.</span><button type="button" class="rg-reset-btn" data-rg-rapid-reset>Chọn lại</button></div>'
              : "") +
          "</div>";

        if (!locked) {
          container.querySelectorAll("[data-rg-rapid-edit]").forEach(function (btn) {
            btn.addEventListener("click", function () {
              editingIdx = Number(btn.getAttribute("data-rg-rapid-edit"));
              renderRapid();
              notify();
            });
          });
          var resetBtn = container.querySelector("[data-rg-rapid-reset]");
          if (resetBtn) {
            resetBtn.addEventListener("click", function () {
              responses = items.map(function () { return null; });
              editingIdx = null;
              renderRapid();
              notify();
            });
          }
        }
        return;
      }

      var cur = items[activeIdx];
      var leftOpt = cur.options[0] || "";
      var rightOpt = cur.options[1] || "";
      var prevChosen = responses[activeIdx] ? responses[activeIdx].chosen : null;

      container.innerHTML =
        '<div class="rg-stage">' +
          '<div class="rg-stage-head">' +
            '<p class="rg-instruction">Bấm trái/phải, dùng phím ← / → hoặc gạt nhẹ để phân loại nhanh.</p>' +
            '<div class="rg-match-status">' +
              '<div class="rg-rapid-dots">' + dotsHtml + "</div>" +
              '<span class="rg-pill rg-pill--accent">Thẻ ' + (activeIdx + 1) + "/" + items.length + "</span>" +
            "</div>" +
          "</div>" +
          '<div class="rg-rapid-card" data-rg-swipe-area>' +
            '<p class="rg-rapid-prompt">' + esc(cur.prompt) + "</p>" +
            '<p class="rg-rapid-swipe-hint">← Gạt trái hoặc phải để chọn →</p>' +
          "</div>" +
          '<fieldset class="rg-fieldset">' +
            '<legend class="rg-legend">Chọn 1 trong 2 khái niệm phù hợp</legend>' +
            '<div class="rg-rapid-choices">' +
              '<button type="button" class="rg-rapid-btn' + (prevChosen === leftOpt ? " is-selected" : "") + '" data-rg-rapid="0">' +
                '<span class="rg-rapid-arrow" aria-hidden="true">←</span>' +
                "<span>" + esc(leftOpt) + "</span>" +
              "</button>" +
              '<button type="button" class="rg-rapid-btn' + (prevChosen === rightOpt ? " is-selected" : "") + '" data-rg-rapid="1">' +
                "<span>" + esc(rightOpt) + "</span>" +
                '<span class="rg-rapid-arrow" aria-hidden="true">→</span>' +
              "</button>" +
            "</div>" +
          "</fieldset>" +
          '<div class="rg-match-status">' +
            '<span class="rg-feedback-meta">Đã chọn ' + doneCount + "/" + items.length + " • Kết quả chỉ hiện sau khi chọn Mức tự tin và chốt.</span>" +
            (editingIdx !== null
              ? '<button type="button" class="rg-reset-btn" data-rg-rapid-cancel-edit>Quay lại tóm tắt</button>'
              : "") +
          "</div>" +
        "</div>";

      container.querySelectorAll("[data-rg-rapid]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          chooseOption(Number(btn.getAttribute("data-rg-rapid")));
        });
      });

      var cancelEdit = container.querySelector("[data-rg-rapid-cancel-edit]");
      if (cancelEdit) {
        cancelEdit.addEventListener("click", function () {
          editingIdx = null;
          renderRapid();
          notify();
        });
      }

      var swipeArea = container.querySelector("[data-rg-swipe-area]");
      if (swipeArea) {
        swipeArea.addEventListener("touchstart", function (ev) {
          if (!ev.touches || !ev.touches.length) return;
          touchStartX = ev.touches[0].clientX;
          touchStartY = ev.touches[0].clientY;
        }, { passive: true });
        swipeArea.addEventListener("touchend", function (ev) {
          if (touchStartX === null || !ev.changedTouches || !ev.changedTouches.length) return;
          var dx = ev.changedTouches[0].clientX - touchStartX;
          var dy = ev.changedTouches[0].clientY - touchStartY;
          touchStartX = null;
          touchStartY = null;
          if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
            chooseOption(dx < 0 ? 0 : 1);
          }
        }, { passive: true });
      }
    }

    renderRapid();
    notify();

    return {
      mode: "rapid_contrast",
      handleKeydown: function (ev) {
        if (locked || isDone() || isTypingTarget(ev.target)) return false;
        if (ev.key === "ArrowLeft") {
          ev.preventDefault();
          chooseOption(0);
          return true;
        }
        if (ev.key === "ArrowRight") {
          ev.preventDefault();
          chooseOption(1);
          return true;
        }
        return false;
      },
      evaluate: function () {
        if (!isDone()) {
          return {
            ready: false,
            isCorrect: false,
            hintLevel: 0,
            hintFactor: 1.0,
            detail: "Hãy trả lời hết " + items.length + " tình huống trước khi chốt."
          };
        }
        var correctCount = 0;
        items.forEach(function (q, idx) {
          if (responses[idx] && responses[idx].chosen === q.answer) correctCount += 1;
        });
        var isCorrect = correctCount >= Math.max(1, items.length - 1);
        var hintLevel = correctCount === items.length ? 0 : 1;
        var hintFactor = correctCount === items.length ? 1.0 : 0.7;
        return {
          ready: true,
          isCorrect: isCorrect,
          hintLevel: hintLevel,
          hintFactor: hintFactor,
          detail: "Đúng " + correctCount + "/" + items.length + " tình huống phản xạ nhanh."
        };
      },
      revealResult: function () {
        locked = true;
        editingIdx = null;
        renderRapid();
      }
    };
  }

  /* ---------- 6. Mini-Feynman (Tự diễn đạt 1 câu — mốc 14+ ngày) ---------- */
  function createFeynmanSession(container, card, callbacks) {
    var textValue = "";
    var revealed = false;
    var selfMatch = null; // true | false
    var locked = false;

    function notify() {
      if (callbacks && typeof callbacks.onStateChange === "function") {
        callbacks.onStateChange({
          mode: "feynman",
          canGrade: revealed && selfMatch !== null,
          hintLevel: 0,
          hintFactor: 1.0
        });
      }
    }

    function renderFeynman() {
      var enoughText = textValue.trim().length >= 8;

      container.innerHTML =
        '<div class="rg-stage">' +
          '<div class="rg-stage-head">' +
            '<p class="rg-instruction"><strong>Tự giải thích:</strong> ' + esc(card.feynmanPrompt || "Diễn đạt lại quy tắc này trong 1 câu ngắn.") + "</p>" +
            '<span class="rg-pill rg-pill--teal">Mini-Feynman</span>' +
          "</div>" +
          '<textarea class="rg-feynman-input" rows="3" data-rg-feynman-text' +
            ' placeholder="Viết 1 câu bằng lời của bạn (ít nhất 8 ký tự) rồi mở câu chốt chuẩn..."' +
            ' aria-label="Diễn đạt lại quy tắc trong 1 câu"' +
            (locked ? " disabled" : "") + ">" + esc(textValue) + "</textarea>" +
          (!revealed
            ? '<div class="rg-hint-actions">' +
                '<button type="button" class="rg-hint-btn" data-rg-feynman-reveal' + (enoughText && !locked ? "" : " disabled") + ">" +
                  "Hiện câu chốt chuẩn để đối chiếu" +
                "</button>" +
                '<span class="rg-feedback-meta" data-rg-feynman-count>' + textValue.trim().length + "/8 ký tự tối thiểu</span>" +
              "</div>"
            : '<div class="rg-feynman-ref" role="status" aria-live="polite">' +
                '<span class="rg-concept-label">Câu chốt chuẩn</span>' +
                '<p class="rg-feynman-ref__text">' + esc(card.feynmanRef || card.explanation || "") + "</p>" +
              "</div>" +
              '<fieldset class="rg-fieldset">' +
                '<legend class="rg-legend">Tự đánh giá mức khớp với câu chốt chuẩn</legend>' +
                '<div class="rg-feynman-self">' +
                  '<button type="button" class="rg-self-btn' + (selfMatch === true ? " is-ok" : "") + '" data-rg-feynman-self="1"' + (locked ? " disabled" : "") + ' aria-pressed="' + (selfMatch === true ? "true" : "false") + '">✓ Khớp ý lõi</button>' +
                  '<button type="button" class="rg-self-btn' + (selfMatch === false ? " is-err" : "") + '" data-rg-feynman-self="0"' + (locked ? " disabled" : "") + ' aria-pressed="' + (selfMatch === false ? "true" : "false") + '">✕ Còn thiếu ý</button>' +
                "</div>" +
              "</fieldset>") +
        "</div>";

      var ta = container.querySelector("[data-rg-feynman-text]");
      if (ta) {
        ta.addEventListener("input", function () {
          textValue = ta.value;
          var btn = container.querySelector("[data-rg-feynman-reveal]");
          var cnt = container.querySelector("[data-rg-feynman-count]");
          var len = textValue.trim().length;
          if (btn) btn.disabled = len < 8 || locked;
          if (cnt) cnt.textContent = len >= 8 ? "Sẵn sàng đối chiếu!" : (len + "/8 ký tự tối thiểu");
        });
      }

      var revBtn = container.querySelector("[data-rg-feynman-reveal]");
      if (revBtn) {
        revBtn.addEventListener("click", function () {
          if (locked || textValue.trim().length < 8) return;
          revealed = true;
          renderFeynman();
          notify();
        });
      }

      container.querySelectorAll("[data-rg-feynman-self]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (locked) return;
          selfMatch = btn.getAttribute("data-rg-feynman-self") === "1";
          renderFeynman();
          notify();
        });
      });
    }

    renderFeynman();
    notify();

    return {
      mode: "feynman",
      evaluate: function () {
        if (!revealed || selfMatch === null) {
          return {
            ready: false,
            isCorrect: false,
            hintLevel: 0,
            hintFactor: 1.0,
            detail: "Hãy mở câu chốt chuẩn và chọn mức tự đối chiếu trước."
          };
        }
        return {
          ready: true,
          isCorrect: Boolean(selfMatch),
          hintLevel: 0,
          hintFactor: 1.0,
          detail: selfMatch ? "Diễn đạt khớp ý lõi." : "Cần củng cố thêm ý cốt lõi."
        };
      },
      revealResult: function () {
        locked = true;
        renderFeynman();
      }
    };
  }

  function renderFeedbackHtml(result, card) {
    if (!result) return "";
    var cls = "rg-feedback";
    var icon = "✓";
    if (result.outcome === "hypercorrection") {
      cls += " rg-feedback--hypercorrection";
      icon = "⚠";
    } else if (result.outcome === "wrong") {
      cls += " rg-feedback--wrong";
      icon = "✕";
    } else {
      cls += " rg-feedback--correct";
      icon = "✓";
    }
    var deltaStr = result.masteryDelta >= 0 ? ("+" + result.masteryDelta + "%") : (result.masteryDelta + "%");
    return (
      '<div class="' + cls + '" role="status" aria-live="polite">' +
        '<div class="rg-feedback-head">' +
          '<span class="rg-pill ' +
            (result.outcome === "hypercorrection"
              ? "rg-pill--error"
              : (result.outcome === "wrong" ? "rg-pill--warning" : "rg-pill--success")) + '">' +
            icon + " " + esc(result.badgeLabel) +
          "</span>" +
          '<span class="rg-feedback-meta">Ghi nhớ ' + result.state.mastery + "% (" + deltaStr + ") • Chu kỳ mới: +" + result.state.intervalDays + " ngày</span>" +
        "</div>" +
        '<p class="rg-feedback-title">' + esc(result.headline) + "</p>" +
        (card && card.explanation
          ? '<p class="rg-feedback-body">' + esc(card.explanation) + "</p>"
          : "") +
      "</div>"
    );
  }

  function mount(container, card, mode, callbacks, options) {
    if (!container || !card) return null;
    var supported = getSupportedModesForCard(card);
    var requestedMode = mode === "cloze_free" || mode === "cloze_wordbank" ? "cloze" : mode;
    var activeMode = supported.indexOf(requestedMode) !== -1 ? requestedMode : (supported[0] || "match");
    if (mode === "cloze_free") options = Object.assign({}, options || {}, { hideWordBank: true });

    if (activeMode === "cloze") {
      return createClozeSession(container, card, callbacks, options);
    }
    if (activeMode === "pipeline") {
      return createPipelineSession(container, card, callbacks);
    }
    if (activeMode === "spot_error") {
      return createSpotErrorSession(container, card, callbacks);
    }
    if (activeMode === "rapid_contrast") {
      return createRapidContrastSession(container, card, callbacks);
    }
    if (activeMode === "feynman") {
      return createFeynmanSession(container, card, callbacks);
    }
    return createMatchSession(container, card, callbacks);
  }

  global.ReviewGames = {
    SUPPORTED_MODES: SUPPORTED_MODES,
    MODE_LABELS: MODE_LABELS,
    getGradeLabel: getGradeLabel,
    isTypingTarget: isTypingTarget,
    getSupportedModesForCard: getSupportedModesForCard,
    mount: mount,
    renderFeedbackHtml: renderFeedbackHtml
  };
})(window);
