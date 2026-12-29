/* ============================================================
   TinHocPortal — review-games.js
   Gắn toàn cục vào window.ReviewGames.
   Nhịp 1: hoàn thiện đầy đủ 2 mini-game tương tác:
     - match (Nối cặp 2 cột: bấm chọn 2 lần + thẻ bẫy + combo + rung nhẹ khi sai)
     - cloze (Điền chỗ trống + Gợi ý 1 + Gợi ý 2 word bank + hệ số 100% / 70% / 40%)
   ============================================================ */
(function (global) {
  "use strict";

  var SUPPORTED_MODES = ["match", "cloze"];
  var MODE_LABELS = {
    match: "Nối cặp",
    cloze: "Điền chỗ trống"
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
    if (!card || !card.modes) return [];
    return SUPPORTED_MODES.filter(function (m) {
      return Boolean(card.modes[m]);
    });
  }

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
    var matchedLeft = {};
    var matchedRightText = {};
    var wrongCount = 0;
    var combo = 0;
    var locked = false;
    var feedbackMsg = "";
    var feedbackTone = "info";
    var wrongLeftFlash = null;
    var wrongRightFlash = null;

    function notify() {
      var doneCount = Object.keys(matchedLeft).length;
      var complete = pairs.length > 0 && doneCount === pairs.length;
      var hintLevel = wrongCount === 0 ? 0 : 1;
      var hintFactor = wrongCount === 0 ? 1.0 : 0.7;
      if (callbacks && typeof callbacks.onStateChange === "function") {
        callbacks.onStateChange({
          mode: "match",
          canGrade: complete,
          doneCount: doneCount,
          totalCount: pairs.length,
          wrongCount: wrongCount,
          hintLevel: hintLevel,
          hintFactor: hintFactor
        });
      }
    }

    function renderMatch() {
      var doneCount = Object.keys(matchedLeft).length;
      var complete = pairs.length > 0 && doneCount === pairs.length;
      var factorPct = wrongCount === 0 ? 100 : 70;

      var leftHtml = leftOrder.map(function (item) {
        var isMatched = Boolean(matchedLeft[item.id]);
        var isSelected = selectedLeft === item.id;
        var isWrong = wrongLeftFlash === item.id;
        var cls = "rg-match-btn";
        if (isMatched) cls += " is-matched";
        else if (isWrong) cls += " is-wrong";
        else if (isSelected) cls += " is-selected";
        return (
          '<button type="button" class="' + cls + '" data-rg-left="' + item.id + '"' +
          (isMatched || locked ? " disabled" : "") +
          ' aria-pressed="' + (isSelected ? "true" : "false") + '">' +
            "<span>" + esc(item.text) + "</span>" +
            (isMatched ? '<span class="rg-match-tag" aria-label="Đã nối đúng">✓</span>' : "") +
          "</button>"
        );
      }).join("");

      var rightHtml = rightOrder.map(function (item) {
        var isMatched = Boolean(matchedRightText[item.text]);
        var isSelected = selectedRight === item.text;
        var isWrong = wrongRightFlash === item.text;
        var isLeftoverTrap = complete && !isMatched;
        var cls = "rg-match-btn";
        if (isMatched) cls += " is-matched";
        else if (isWrong) cls += " is-wrong";
        else if (isSelected) cls += " is-selected";
        if (isLeftoverTrap) cls += " is-distractor-leftover";
        return (
          '<button type="button" class="' + cls + '" data-rg-right="' + esc(item.text) + '"' +
          (isMatched || locked ? " disabled" : "") +
          ' aria-pressed="' + (isSelected ? "true" : "false") + '">' +
            "<span>" + esc(item.text) + "</span>" +
            (isMatched
              ? '<span class="rg-match-tag" aria-label="Đã ghép đúng">✓</span>'
              : (isLeftoverTrap ? '<span class="rg-match-tag">Bẫy</span>' : "")) +
          "</button>"
        );
      }).join("");

      var hintCls = "rg-inline-hint";
      if (feedbackTone === "warning") hintCls += " rg-inline-hint--warning";
      else if (feedbackTone === "error") hintCls += " rg-inline-hint--error";
      else if (feedbackTone === "success") hintCls += " rg-inline-hint--success";

      container.innerHTML =
        '<div class="rg-stage">' +
          '<div class="rg-stage-head">' +
            '<p class="rg-instruction">Bấm chọn 1 tình huống bên trái rồi chọn công cụ đúng bên phải (có 1 thẻ bẫy).</p>' +
            '<div class="rg-match-status">' +
              '<span class="rg-pill rg-pill--accent">Đã nối ' + doneCount + "/" + pairs.length + "</span>" +
              (combo >= 2 ? '<span class="rg-pill rg-pill--teal">Combo ×' + combo + "</span>" : "") +
              '<span class="rg-pill ' + (factorPct === 100 ? "rg-pill--success" : "rg-pill--warning") + '">Hệ số ' + factorPct + "%</span>" +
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
          (feedbackMsg
            ? '<p class="' + hintCls + '" role="status" aria-live="polite">' + esc(feedbackMsg) + "</p>"
            : "") +
          (!locked && (doneCount > 0 || wrongCount > 0)
            ? '<div class="rg-match-status"><span class="rg-feedback-meta">Nhầm: ' + wrongCount + ' lần</span><button type="button" class="rg-reset-btn" data-rg-reset>Làm lại cặp</button></div>'
            : "") +
        "</div>";

      container.querySelectorAll("[data-rg-left]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (locked) return;
          var id = Number(btn.getAttribute("data-rg-left"));
          if (matchedLeft[id]) return;
          selectedLeft = selectedLeft === id ? null : id;
          wrongLeftFlash = null;
          wrongRightFlash = null;
          tryPair();
        });
      });

      container.querySelectorAll("[data-rg-right]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (locked) return;
          var val = btn.getAttribute("data-rg-right");
          if (matchedRightText[val]) return;
          selectedRight = selectedRight === val ? null : val;
          wrongLeftFlash = null;
          wrongRightFlash = null;
          tryPair();
        });
      });

      var resetBtn = container.querySelector("[data-rg-reset]");
      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          if (locked) return;
          selectedLeft = null;
          selectedRight = null;
          matchedLeft = {};
          matchedRightText = {};
          wrongCount = 0;
          combo = 0;
          feedbackMsg = "";
          feedbackTone = "info";
          wrongLeftFlash = null;
          wrongRightFlash = null;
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
      var target = pairs[selectedLeft];
      if (target && target.right === selectedRight) {
        matchedLeft[selectedLeft] = true;
        matchedRightText[selectedRight] = true;
        selectedLeft = null;
        selectedRight = null;
        combo += 1;
        var doneCount = Object.keys(matchedLeft).length;
        if (doneCount === pairs.length) {
          feedbackMsg = "✓ Đã nối đủ " + pairs.length + " cặp! Chọn mức tự tin (1–5) rồi bấm kiểm tra.";
          feedbackTone = "success";
        } else {
          feedbackMsg = "✓ Chính xác! " + (combo >= 2 ? ("Giữ chuỗi Combo ×" + combo + ".") : "Chọn cặp tiếp theo.");
          feedbackTone = "success";
        }
      } else {
        wrongCount += 1;
        combo = 0;
        wrongLeftFlash = selectedLeft;
        wrongRightFlash = selectedRight;
        selectedLeft = null;
        selectedRight = null;
        feedbackMsg = "✕ Chưa khớp. Gợi ý: " + (data.hint || "Đọc kỹ vai trò từng công cụ và thử lại.");
        feedbackTone = wrongCount >= 2 ? "error" : "warning";
      }
      renderMatch();
      notify();
    }

    renderMatch();
    notify();

    return {
      mode: "match",
      evaluate: function () {
        var doneCount = Object.keys(matchedLeft).length;
        if (doneCount < pairs.length) {
          return {
            ready: false,
            isCorrect: false,
            hintLevel: 0,
            hintFactor: 1.0,
            detail: "Hãy nối đủ cả " + pairs.length + " cặp trước khi kiểm tra."
          };
        }
        // 0 lần nhầm -> Đúng 100%; 1 lần nhầm -> Đúng 70%; >= 2 lần nhầm -> Tính là sai để phản ánh đúng mức nhớ & kích hoạt Hypercorrection khi tự tin 4–5
        var isCorrect = wrongCount <= 1;
        var hintLevel = wrongCount === 0 ? 0 : 1;
        var hintFactor = wrongCount === 0 ? 1.0 : 0.7;
        return {
          ready: true,
          isCorrect: isCorrect,
          hintLevel: hintLevel,
          hintFactor: hintFactor,
          wrongCount: wrongCount,
          detail: wrongCount === 0
            ? "Nối đúng cả 4 cặp ngay lượt đầu."
            : (wrongCount === 1
              ? "Hoàn thành nhưng có 1 lần nối nhầm trước đó (hệ số 70%)."
              : "Có " + wrongCount + " lần nối nhầm nên thẻ này cần củng cố lại.")
        };
      },
      revealResult: function () {
        locked = true;
        renderMatch();
      }
    };
  }

  function createClozeSession(container, card, callbacks) {
    var data = card.modes.cloze;
    var answers = Array.isArray(data.answers) ? data.answers : [];
    var values = answers.map(function () { return ""; });
    var activeBlank = 0;
    var hintLevel = 0;
    var locked = false;
    var gradedStates = null; // array of booleans
    var wordBank = shuffle(Array.isArray(data.wordBank) ? data.wordBank : []);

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
      if (hintLevel >= 2 && wordBank.length) {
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
            '<p class="rg-instruction">Tự gõ từ khóa vào ô trống (ít gợi ý = điểm nhớ cao hơn).</p>' +
            '<span class="rg-pill ' + factorCls + '">Hệ số ' + factorPct + "%</span>" +
          "</div>" +
          '<p class="rg-cloze-sentence">' + buildSentenceHtml() + "</p>" +
          '<div class="rg-hint-actions">' +
            '<button type="button" class="rg-hint-btn' + (hintLevel >= 1 ? " is-used" : "") + '" data-rg-hint="1"' +
              (locked || hintLevel >= 1 ? " disabled" : "") + ">" +
              (hintLevel >= 1 ? "✓ Đã mở Gợi ý 1 (70%)" : "Gợi ý 1 (hệ số 70%)") +
            "</button>" +
            '<button type="button" class="rg-hint-btn' + (hintLevel >= 2 ? " is-used" : "") + '" data-rg-hint="2"' +
              (locked || hintLevel >= 2 ? " disabled" : "") + ">" +
              (hintLevel >= 2 ? "✓ Đã mở Gợi ý 2 (40%)" : "Gợi ý 2: Thẻ từ (40%)") +
            "</button>" +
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
          // Tự chuyển tiêu điểm sang ô trống kế tiếp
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
            : ("Chưa khớp đáp án chuẩn — xem lại phần tô đỏ.")
        };
      },
      revealResult: function () {
        locked = true;
        renderCloze();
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

  function mount(container, card, mode, callbacks) {
    if (!container || !card) return null;
    var activeMode = SUPPORTED_MODES.indexOf(mode) !== -1 && card.modes && card.modes[mode]
      ? mode
      : (getSupportedModesForCard(card)[0] || "match");

    if (activeMode === "cloze") {
      return createClozeSession(container, card, callbacks);
    }
    return createMatchSession(container, card, callbacks);
  }

  global.ReviewGames = {
    SUPPORTED_MODES: SUPPORTED_MODES,
    MODE_LABELS: MODE_LABELS,
    isTypingTarget: isTypingTarget,
    getSupportedModesForCard: getSupportedModesForCard,
    mount: mount,
    renderFeedbackHtml: renderFeedbackHtml
  };
})(window);
