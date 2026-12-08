/* ============================================================
   TinHocPortal — ocean-map.js
   Bản đồ Đại dương 2D (Interactive 2D Bathymetric Ocean Cross-Section)
   - 5 Vùng Biển (R1..R5) ngang × 4 Tầng Độ Sâu (Z1..Z4: 0–11.000m) dọc
   - Lớp phủ SVG vẽ hải lưu điều kiện cứng, hải lưu liên vùng nét đứt,
     và đường lộ trình cá nhân phát sáng
   - Trạng thái trực tiếp: Sẵn sàng (sonar pulse), Đã xong, Sương mù phù sa
     (R(t) < 0.75 + Ôn nhanh 60 giây), Đang khóa (Inline Dive Preview)
   - 3 Phao Tự Kiểm Tra tại mốc 200m, 1.000m, 4.000m
   ============================================================ */
(function (global) {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";
  var _activeInstances = new WeakMap();

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getMode(explicitMode) {
    if (explicitMode === "ocean" || explicitMode === "standard") return explicitMode;
    if (global.THPTheme && typeof global.THPTheme.getLearningMode === "function") {
      return global.THPTheme.getLearningMode();
    }
    try {
      var attr = global.document && global.document.documentElement
        ? global.document.documentElement.getAttribute("data-learning-mode")
        : null;
      if (attr === "ocean" || attr === "standard") return attr;
    } catch (e) {}
    return "ocean";
  }

  function getDeepCS() {
    return global.THPDeepCS || null;
  }

  function resolveContainer(containerEl) {
    if (!containerEl) return null;
    if (typeof containerEl === "string") {
      return global.document ? global.document.querySelector(containerEl) : null;
    }
    return containerEl;
  }

  function getLessonTitleMap(curriculum) {
    var map = {};
    var lessons = (curriculum && Array.isArray(curriculum.lessons)) ? curriculum.lessons : [];
    if (!lessons.length && global.THPStore && typeof global.THPStore.load === "function") {
      try {
        lessons = global.THPStore.load("lessons") || [];
      } catch (e) {}
    }
    lessons.forEach(function (l) {
      if (l && l.id) map[l.id] = l.title || l.id;
    });
    return map;
  }

  function getCompletedLessonSet() {
    var set = {};
    try {
      if (global.THPStore && typeof global.THPStore.load === "function") {
        var list = global.THPStore.load("completedLessons") || [];
        if (Array.isArray(list)) {
          list.forEach(function (id) { if (id) set[String(id)] = true; });
        }
      }
    } catch (e) {}
    return set;
  }

  function getActiveRouteOrder(deepCs, sDag) {
    if (!deepCs) return [];
    if (typeof deepCs.getStationRoute === "function") {
      var sr = deepCs.getStationRoute();
      if (sr && Array.isArray(sr.order) && sr.order.length) {
        return sr.order.filter(function (id) { return !!sDag.stationMap[id]; });
      }
    }
    if (typeof deepCs.getCustomRoute === "function") {
      var cr = deepCs.getCustomRoute();
      if (cr && Array.isArray(cr.order) && cr.order.length) {
        var chOrder = cr.order;
        var mapped = [];
        chOrder.forEach(function (chId) {
          sDag.stations.forEach(function (st) {
            if (st.chapterId === chId && mapped.indexOf(st.id) === -1) {
              mapped.push(st.id);
            }
          });
        });
        return mapped;
      }
    }
    return [];
  }

  function enrichStationHaze(stations, deepCs) {
    if (!deepCs) return;
    var allHaze = typeof deepCs.getHazeLessons === "function" ? deepCs.getHazeLessons() : [];
    var assignedLessonIds = {};
    stations.forEach(function (st) {
      (st.lessonIds || []).forEach(function (lid) { assignedLessonIds[lid] = st.id; });
    });

    // Bổ sung fallback từ getChapterHaze / getHazeLessons nếu có mục recall chưa khớp lessonId trực tiếp
    var chapterFallback = {};
    allHaze.forEach(function (item) {
      if (item && item.lessonId && !assignedLessonIds[item.lessonId] && item.chapterId) {
        if (!chapterFallback[item.chapterId]) chapterFallback[item.chapterId] = [];
        chapterFallback[item.chapterId].push(item);
      }
    });

    stations.forEach(function (st) {
      if (!st.haze) {
        st.haze = { hasHaze: false, hazeCount: 0, minRetention: 1, minRetentionPct: 100, hazeItems: [] };
      }
      if (!st.haze.hasHaze && chapterFallback[st.chapterId] && chapterFallback[st.chapterId].length) {
        var chHaze = typeof deepCs.getChapterHaze === "function" ? deepCs.getChapterHaze(st.chapterId) : null;
        if (chHaze && chHaze.hasHaze && st.zone === "Z1") {
          st.haze = {
            stationId: st.id,
            chapterId: st.chapterId,
            hasHaze: true,
            hazeCount: chHaze.hazeCount,
            minRetention: chHaze.minRetention,
            minRetentionPct: chHaze.minRetentionPct,
            hazeItems: chHaze.hazeItems.slice()
          };
        }
      }
    });
  }

  function getBuoys(curriculum, modeInput) {
    var deepCs = getDeepCS();
    var mode = getMode(modeInput);
    var isOcean = mode === "ocean";
    var stationDagCfg = curriculum && curriculum.deepCs && curriculum.deepCs.stationDag ? curriculum.deepCs.stationDag : null;
    var sDag = deepCs && typeof deepCs.normalizeStationDag === "function"
      ? deepCs.normalizeStationDag(stationDagCfg)
      : { stations: [] };
    var dueItems = deepCs && typeof deepCs.getRecallQueue === "function"
      ? deepCs.getRecallQueue({ onlyDue: true })
      : [];

    var specs = [
      {
        id: "buoy-200m",
        afterZone: "Z1",
        zones: ["Z1"],
        depthBoundary: "200m",
        label: isOcean ? "Phao tự kiểm tra mốc 200m" : "Ôn nhanh Mức 1 (Nền tảng)",
        subLabel: isOcean ? "Ranh giới Tầng Mặt Trời / Ánh Sáng Yếu" : "Kiểm tra nhanh kiến thức nền tảng"
      },
      {
        id: "buoy-1000m",
        afterZone: "Z2",
        zones: ["Z2"],
        depthBoundary: "1.000m",
        label: isOcean ? "Phao tự kiểm tra mốc 1.000m" : "Ôn nhanh Mức 2 (Phân tích)",
        subLabel: isOcean ? "Ranh giới Tầng Ánh Sáng Yếu / Vực Tối" : "Củng cố kỹ năng phân tích & xử lý"
      },
      {
        id: "buoy-4000m",
        afterZone: "Z3",
        zones: ["Z3", "Z4"],
        depthBoundary: "4.000m",
        label: isOcean ? "Phao tự kiểm tra mốc 4.000m" : "Ôn nhanh Mức 3–4 (Tổng hợp)",
        subLabel: isOcean ? "Ranh giới Tầng Vực Tối / Đáy Sâu" : "Ôn tập kiến thức chuyên sâu & vận dụng"
      }
    ];

    return specs.map(function (spec) {
      var lessonSet = {};
      var chapterSet = {};
      (sDag.stations || []).forEach(function (st) {
        if (spec.zones.indexOf(st.zone) !== -1) {
          chapterSet[st.chapterId] = true;
          (st.lessonIds || []).forEach(function (lid) { lessonSet[lid] = true; });
        }
      });

      var matched = dueItems.filter(function (item) {
        return !!lessonSet[item.lessonId];
      });
      var hazeCount = matched.filter(function (item) { return item.hazeActive; }).length;

      return {
        buoyId: spec.id,
        afterZone: spec.afterZone,
        depthBoundary: spec.depthBoundary,
        label: spec.label,
        subLabel: spec.subLabel,
        dueCount: matched.length,
        hazeCount: hazeCount,
        items: matched,
        chapterIds: Object.keys(chapterSet)
      };
    });
  }

  function pickStationFirstLesson(station) {
    if (!station || !Array.isArray(station.lessonIds) || !station.lessonIds.length) return "";
    var doneSet = getCompletedLessonSet();
    for (var i = 0; i < station.lessonIds.length; i++) {
      if (!doneSet[station.lessonIds[i]]) return station.lessonIds[i];
    }
    return station.lessonIds[0];
  }

  function createSvgEl(tag, attrs) {
    var el = global.document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        el.setAttribute(k, String(attrs[k]));
      });
    }
    return el;
  }

  function buildCurvePath(fromRect, toRect, wrapRect) {
    var x1 = (fromRect.left - wrapRect.left) + (fromRect.width / 2);
    var y1 = (fromRect.top - wrapRect.top) + (fromRect.height / 2);
    var x2 = (toRect.left - wrapRect.left) + (toRect.width / 2);
    var y2 = (toRect.top - wrapRect.top) + (toRect.height / 2);

    var dx = x2 - x1;
    var dy = y2 - y1;

    // Điểm neo thông minh theo hướng đi chính (dọc hay ngang)
    if (Math.abs(dy) >= Math.abs(dx) * 0.65) {
      if (dy >= 0) {
        y1 = (fromRect.bottom - wrapRect.top) - 2;
        y2 = (toRect.top - wrapRect.top) + 2;
      } else {
        y1 = (fromRect.top - wrapRect.top) + 2;
        y2 = (toRect.bottom - wrapRect.top) - 2;
      }
      var cy = (y1 + y2) / 2;
      return "M " + x1.toFixed(1) + " " + y1.toFixed(1) +
        " C " + x1.toFixed(1) + " " + cy.toFixed(1) +
        ", " + x2.toFixed(1) + " " + cy.toFixed(1) +
        ", " + x2.toFixed(1) + " " + y2.toFixed(1);
    }

    if (dx >= 0) {
      x1 = (fromRect.right - wrapRect.left) - 2;
      x2 = (toRect.left - wrapRect.left) + 2;
    } else {
      x1 = (fromRect.left - wrapRect.left) + 2;
      x2 = (toRect.right - wrapRect.left) - 2;
    }
    var cx = (x1 + x2) / 2;
    return "M " + x1.toFixed(1) + " " + y1.toFixed(1) +
      " C " + cx.toFixed(1) + " " + y1.toFixed(1) +
      ", " + cx.toFixed(1) + " " + y2.toFixed(1) +
      ", " + x2.toFixed(1) + " " + y2.toFixed(1);
  }

  function mount(containerEl, opts) {
    var root = resolveContainer(containerEl);
    if (!root) return null;

    var prev = _activeInstances.get(root);
    if (prev && typeof prev.unmount === "function") {
      prev.unmount();
    }

    var options = Object.assign({}, opts || {});
    var deepCs = getDeepCS();

    if (deepCs && options.curriculum && typeof deepCs.setCurriculumData === "function") {
      deepCs.setCurriculumData(options.curriculum);
    }

    var savedStationRoute = deepCs && typeof deepCs.getStationRoute === "function" ? deepCs.getStationRoute() : null;

    var localState = {
      showSoftLinks: !!options.showSoftLinks,
      focusMode: options.focusMode !== undefined ? !!options.focusMode : !!(savedStationRoute && savedStationRoute.focusMode),
      previewStationId: null,
      destroyed: false
    };

    var resizeObserver = null;
    var rafId = null;

    function getStationDagConfig() {
      return options.curriculum && options.curriculum.deepCs && options.curriculum.deepCs.stationDag
        ? options.curriculum.deepCs.stationDag
        : null;
    }

    function drawSvgOverlay() {
      if (localState.destroyed) return;
      var wrap = root.querySelector(".omap-zones-wrap");
      var svg = root.querySelector(".omap-svg");
      if (!wrap || !svg || !deepCs) return;

      var wrapRect = wrap.getBoundingClientRect();
      if (!wrapRect.width || !wrapRect.height) return;

      svg.setAttribute("width", String(Math.ceil(wrapRect.width)));
      svg.setAttribute("height", String(Math.ceil(wrapRect.height)));
      svg.setAttribute("viewBox", "0 0 " + Math.ceil(wrapRect.width) + " " + Math.ceil(wrapRect.height));

      while (svg.firstChild) svg.removeChild(svg.firstChild);

      var defs = createSvgEl("defs");
      function addMarker(id, cls) {
        var mk = createSvgEl("marker", {
          id: id,
          viewBox: "0 0 10 10",
          refX: "8",
          refY: "5",
          markerWidth: "6",
          markerHeight: "6",
          orient: "auto-start-reverse"
        });
        mk.appendChild(createSvgEl("path", { d: "M 0 1.5 L 9 5 L 0 8.5 z", class: cls }));
        defs.appendChild(mk);
      }
      addMarker("omap-arrow-hard", "omap-arrow--hard");
      addMarker("omap-arrow-unlocked", "omap-arrow--unlocked");
      addMarker("omap-arrow-soft", "omap-arrow--soft");
      addMarker("omap-arrow-route", "omap-arrow--route");
      svg.appendChild(defs);

      var sDag = deepCs.normalizeStationDag(getStationDagConfig());
      var stations = deepCs.getStations(sDag);
      var statusById = {};
      stations.forEach(function (st) { statusById[st.id] = st; });

      var routeOrder = getActiveRouteOrder(deepCs, sDag);
      var routeSet = {};
      routeOrder.forEach(function (id) { routeSet[id] = true; });
      var focusActive = localState.focusMode && routeOrder.length > 0;

      var nodeRects = {};
      wrap.querySelectorAll("[data-omap-node]").forEach(function (el) {
        var id = el.getAttribute("data-omap-node");
        if (id) nodeRects[id] = el.getBoundingClientRect();
      });

      var hardGroup = createSvgEl("g", { class: "omap-svg-hard" });
      var softGroup = createSvgEl("g", { class: "omap-svg-soft" });
      var routeGroup = createSvgEl("g", { class: "omap-svg-route" });

      // 1. Solid hard-gate currents
      sDag.stations.forEach(function (st) {
        var toRect = nodeRects[st.id];
        if (!toRect) return;
        (st.prereqs || []).forEach(function (pid) {
          var fromRect = nodeRects[pid];
          if (!fromRect) return;
          var pSt = statusById[pid];
          var isSatisfied = pSt && (pSt.status === "completed" || pSt.status === "exempted");
          var dimmed = focusActive && (!routeSet[pid] || !routeSet[st.id]);
          var d = buildCurvePath(fromRect, toRect, wrapRect);
          var cls = "omap-edge omap-edge--hard" +
            (isSatisfied ? " is-unlocked" : " is-locked") +
            (dimmed ? " is-dimmed" : "");
          hardGroup.appendChild(createSvgEl("path", {
            d: d,
            class: cls,
            "marker-end": isSatisfied ? "url(#omap-arrow-unlocked)" : "url(#omap-arrow-hard)"
          }));
        });
      });

      // 2. Toggleable dashed soft-links
      if (localState.showSoftLinks && Array.isArray(sDag.softLinks)) {
        sDag.softLinks.forEach(function (pair) {
          var fromRect = nodeRects[pair[0]];
          var toRect = nodeRects[pair[1]];
          if (!fromRect || !toRect) return;
          var dimmed = focusActive && (!routeSet[pair[0]] || !routeSet[pair[1]]);
          var d = buildCurvePath(fromRect, toRect, wrapRect);
          softGroup.appendChild(createSvgEl("path", {
            d: d,
            class: "omap-edge omap-edge--soft" + (dimmed ? " is-dimmed" : ""),
            "marker-end": "url(#omap-arrow-soft)"
          }));
        });
      }

      // 3. Glowing custom-route highlight path
      if (routeOrder.length >= 2) {
        for (var r = 0; r < routeOrder.length - 1; r++) {
          var rFrom = nodeRects[routeOrder[r]];
          var rTo = nodeRects[routeOrder[r + 1]];
          if (!rFrom || !rTo) continue;
          var rd = buildCurvePath(rFrom, rTo, wrapRect);
          routeGroup.appendChild(createSvgEl("path", {
            d: rd,
            class: "omap-edge omap-edge--route-glow"
          }));
          routeGroup.appendChild(createSvgEl("path", {
            d: rd,
            class: "omap-edge omap-edge--route",
            "marker-end": "url(#omap-arrow-route)"
          }));
        }
      }

      svg.appendChild(hardGroup);
      svg.appendChild(softGroup);
      svg.appendChild(routeGroup);
    }

    function scheduleSvgDraw() {
      if (rafId) global.cancelAnimationFrame(rafId);
      rafId = global.requestAnimationFrame(function () {
        rafId = null;
        drawSvgOverlay();
      });
    }

    function renderPreviewHtml(sDag, stationById, lessonTitleMap, isOcean) {
      if (!localState.previewStationId || !stationById[localState.previewStationId]) return "";
      var st = stationById[localState.previewStationId];
      var regionObj = (sDag.regions || []).find(function (r) { return r.id === st.region; }) || null;
      var zoneObj = (sDag.zones || []).find(function (z) { return z.id === st.zone; }) || null;
      var regionLabel = regionObj ? (isOcean ? regionObj.titleOcean : regionObj.titleStandard) : st.region;
      var zoneLabel = zoneObj ? (isOcean ? zoneObj.titleOcean : zoneObj.titleStandard) : st.zone;

      var missingListHtml = (st.missingPrereqs && st.missingPrereqs.length)
        ? '<ul class="omap-preview__prereq-list">' +
            st.missingPrereqs.map(function (pid) {
              var pSt = stationById[pid];
              var pTitle = pSt ? pSt.title : pid;
              return '<li><span class="mono omap-preview__code">' + esc(pid) + "</span> " + esc(pTitle) + "</li>";
            }).join("") +
          "</ul>"
        : '<p class="omap-preview__ok">Đã đủ điều kiện tiên quyết — sẵn sàng vào học.</p>';

      var lessonsHtml = (st.lessonIds && st.lessonIds.length)
        ? '<div class="omap-preview__lessons">' +
            '<span class="omap-preview__label">Bài học trong trạm (' + st.lessonIds.length + " bài • ~" + st.estimatedMinutes + " phút)</span>" +
            '<ul class="omap-preview__lesson-list">' +
              st.lessonIds.map(function (lid) {
                return "<li>" + esc(lessonTitleMap[lid] || lid) + "</li>";
              }).join("") +
            "</ul>" +
          "</div>"
        : "";

      var actionsHtml = st.unlocked
        ? '<button type="button" class="btn btn--primary btn--sm" data-omap-preview-open="' + esc(st.id) + '">Vào học trạm này</button>' +
          '<button type="button" class="btn btn--secondary btn--sm" data-omap-preview-add="' + esc(st.id) + '">Thêm vào lộ trình</button>'
        : '<button type="button" class="btn btn--secondary btn--sm" data-omap-preview-add="' + esc(st.id) + '">Thêm vào lộ trình</button>' +
          '<button type="button" class="btn btn--primary btn--sm" data-omap-preview-unlock="' + esc(st.id) + '">Kiểm tra nhanh 3 phút</button>';

      return (
        '<div class="omap-preview-backdrop" data-omap-preview-close="1">' +
          '<div class="omap-preview" role="dialog" aria-modal="true" aria-label="Xem trước trạm ' + esc(st.title) + '">' +
            '<div class="omap-preview__head">' +
              '<div class="omap-preview__meta">' +
                '<span class="omap-preview__chip mono">' + esc(st.id) + "</span>" +
                (st.depthRange ? '<span class="omap-preview__depth mono">' + esc(st.depthRange) + "</span>" : "") +
                '<span class="omap-preview__region">' + esc(regionLabel) + " • " + esc(zoneLabel) + "</span>" +
              "</div>" +
              '<button type="button" class="btn btn--secondary btn--sm" data-omap-preview-close="1">Đóng</button>' +
            "</div>" +
            '<h3 class="omap-preview__title">' + esc(st.title) + "</h3>" +
            (st.curiosityHook ? '<p class="omap-preview__hook">' + esc(st.curiosityHook) + "</p>" : "") +
            '<div class="omap-preview__prereqs">' +
              '<span class="omap-preview__label">' + (st.unlocked ? "Trạng thái mở khóa" : "Điều kiện cần hoàn thành trước") + "</span>" +
              missingListHtml +
            "</div>" +
            lessonsHtml +
            '<div class="omap-preview__actions">' + actionsHtml + "</div>" +
          "</div>" +
        "</div>"
      );
    }

    function renderNodeHtml(st, routeIndexMap, focusActive, isOcean) {
      var stepNum = routeIndexMap[st.id];
      var inRoute = typeof stepNum === "number";
      var dimmed = focusActive && !inRoute;
      var hasHaze = !!(st.haze && st.haze.hasHaze);

      var statusText = st.status === "completed"
        ? "Đã xong"
        : st.status === "exempted"
          ? "Miễn trừ"
          : st.status === "ready"
            ? (isOcean ? "Sẵn sàng lặn" : "Sẵn sàng học")
            : "Đang khóa";

      var classes = [
        "omap-node",
        "is-" + st.status,
        hasHaze ? "is-haze" : "",
        inRoute ? "is-in-route" : "",
        dimmed ? "is-dimmed" : ""
      ].filter(Boolean).join(" ");

      var progressBarHtml = st.totalLessonsCount > 0
        ? '<div class="omap-node__prog">' +
            '<span class="omap-node__prog-track"><span class="omap-node__prog-fill" style="width:' + st.progressPct + '%;"></span></span>' +
            '<span class="omap-node__prog-txt mono">' + st.completedLessonsCount + "/" + st.totalLessonsCount + "</span>" +
          "</div>"
        : "";

      var hazeHtml = hasHaze
        ? '<div class="omap-node__haze">' +
            '<span class="omap-node__haze-txt">Độ nhớ ' + st.haze.minRetentionPct + "% • Cần củng cố</span>" +
            '<button type="button" class="omap-haze-btn" data-omap-haze="' + esc(st.id) + '">Ôn nhanh 60 giây</button>' +
          "</div>"
        : "";

      return (
        '<article class="' + classes + '" data-omap-node="' + esc(st.id) + '" tabindex="0" role="button" aria-label="' + esc(st.id + " " + st.title + " - " + statusText) + '">' +
          (st.status === "ready" ? '<span class="omap-node__sonar" aria-hidden="true"></span>' : "") +
          '<div class="omap-node__top">' +
            '<span class="omap-node__code mono">' + esc(st.id) + "</span>" +
            (st.depthRange && isOcean ? '<span class="omap-node__depth mono">' + esc(st.depthRange) + "</span>" : '<span class="omap-node__depth mono">' + st.estimatedMinutes + "p</span>") +
          "</div>" +
          '<h4 class="omap-node__title">' + esc(st.title) + "</h4>" +
          progressBarHtml +
          '<div class="omap-node__foot">' +
            '<span class="omap-node__state">' + esc(statusText) + "</span>" +
            (inRoute ? '<span class="omap-node__route-step mono">Bước ' + stepNum + "</span>" : "") +
          "</div>" +
          hazeHtml +
        "</article>"
      );
    }

    function render() {
      if (localState.destroyed || !deepCs) return;
      var mode = getMode(options.mode);
      var isOcean = mode === "ocean";
      var sDag = deepCs.normalizeStationDag(getStationDagConfig());
      var stations = deepCs.getStations(sDag);
      enrichStationHaze(stations, deepCs);

      var stationById = {};
      stations.forEach(function (st) { stationById[st.id] = st; });
      var lessonTitleMap = getLessonTitleMap(options.curriculum);

      var routeOrder = getActiveRouteOrder(deepCs, sDag);
      var routeIndexMap = {};
      routeOrder.forEach(function (id, idx) { routeIndexMap[id] = idx + 1; });
      var hasCustomRoute = routeOrder.length > 0;
      if (!hasCustomRoute) localState.focusMode = false;
      var focusActive = hasCustomRoute && localState.focusMode;

      var completedCount = stations.filter(function (s) { return s.status === "completed" || s.status === "exempted"; }).length;
      var readyCount = stations.filter(function (s) { return s.status === "ready"; }).length;
      var buoys = getBuoys(options.curriculum, mode);
      var buoyAfterZone = {};
      buoys.forEach(function (b) { buoyAfterZone[b.afterZone] = b; });

      var regions = sDag.regions || [];
      var zones = sDag.zones || [];

      var regionsHeadHtml =
        '<div class="omap-regions-head">' +
          '<div class="omap-axis-head">' +
            '<span class="mono">' + (isOcean ? "ĐỘ SÂU" : "MỨC ĐỘ") + "</span>" +
          "</div>" +
          regions.map(function (r) {
            return (
              '<div class="omap-region-col">' +
                '<span class="omap-region-col__code mono">' + esc(r.id) + "</span>" +
                '<strong class="omap-region-col__title">' + esc(isOcean ? r.titleOcean : r.titleStandard) + "</strong>" +
                '<span class="omap-region-col__sub">' + esc(isOcean ? r.subtitleOcean : r.subtitleStandard) + "</span>" +
              "</div>"
            );
          }).join("") +
        "</div>";

      var zonesRowsHtml = zones.map(function (z) {
        var zoneKey = String(z.id || "Z1").toLowerCase();
        var cellsHtml = regions.map(function (r) {
          var cellStations = stations.filter(function (st) {
            return st.region === r.id && st.zone === z.id;
          });
          if (!cellStations.length) {
            return (
              '<div class="omap-cell omap-cell--empty">' +
                '<span class="omap-cell__trench-line" aria-hidden="true"></span>' +
              "</div>"
            );
          }
          var splitCls = cellStations.length > 1 ? " omap-cell--split" : "";
          return (
            '<div class="omap-cell' + splitCls + '">' +
              cellStations.map(function (st) {
                return renderNodeHtml(st, routeIndexMap, focusActive, isOcean);
              }).join("") +
            "</div>"
          );
        }).join("");

        var buoy = buoyAfterZone[z.id];
        var buoyHtml = "";
        if (buoy) {
          var hasDue = buoy.dueCount > 0;
          buoyHtml =
            '<div class="omap-buoy-line' + (hasDue ? " has-due" : "") + '">' +
              '<span class="omap-buoy-line__depth mono">' + esc(buoy.depthBoundary) + "</span>" +
              '<span class="omap-buoy-line__rule" aria-hidden="true"></span>' +
              '<button type="button" class="omap-buoy-btn' + (hasDue ? " is-due" : "") + '" data-omap-buoy="' + esc(buoy.buoyId) + '">' +
                '<span class="omap-buoy-btn__label">' + esc(buoy.label) + "</span>" +
                '<span class="omap-buoy-badge mono">' + (hasDue ? (buoy.dueCount + " mục cần ôn") : "Ổn định") + "</span>" +
              "</button>" +
              '<span class="omap-buoy-line__rule" aria-hidden="true"></span>' +
            "</div>";
        }

        return (
          '<div class="omap-zone-row omap-zone--' + esc(zoneKey) + '">' +
            '<div class="omap-zone-axis">' +
              '<span class="omap-zone-axis__id mono">' + esc(z.id) + "</span>" +
              '<strong class="omap-zone-axis__name">' + esc(isOcean ? z.titleOcean : z.titleStandard) + "</strong>" +
              '<span class="omap-zone-axis__range mono">' + esc(z.depthLabel) + "</span>" +
            "</div>" +
            '<div class="omap-zone-cells">' + cellsHtml + "</div>" +
          "</div>" +
          buoyHtml
        );
      }).join("");

      var softToggleLabel = isOcean ? "Hiện hải lưu liên vùng" : "Hiện liên kết liên vùng";
      var focusBtnHtml = hasCustomRoute
        ? '<button type="button" class="omap-ctrl-btn' + (focusActive ? " is-active" : "") + '" data-omap-focus="1" aria-pressed="' + (focusActive ? "true" : "false") + '">' +
            (focusActive ? "Đang bật chế độ tập trung" : "Chế độ tập trung") +
          "</button>"
        : "";

      var viewToggleHtml = typeof options.onToggleViewMode === "function"
        ? '<button type="button" class="omap-ctrl-btn" data-omap-view="cards">Xem dạng thẻ</button>'
        : "";

      var routeChipHtml = hasCustomRoute
        ? '<span class="omap-route-pill">Lộ trình cá nhân: ' + routeOrder.length + " trạm</span>"
        : "";

      root.innerHTML =
        '<section class="omap-shell omap-shell--' + esc(mode) + '" aria-label="Bản đồ học tập hai chiều">' +
          '<header class="omap-toolbar">' +
            '<div class="omap-toolbar__info">' +
              '<h3 class="omap-toolbar__title">' + (isOcean ? "Hải đồ Đại dương 2D" : "Bản đồ Lộ trình 2D") + "</h3>" +
              '<p class="omap-toolbar__sub">' +
                completedCount + "/" + stations.length + " trạm đã hoàn thành • " + readyCount + " trạm sẵn sàng" +
              "</p>" +
              routeChipHtml +
            "</div>" +
            '<div class="omap-toolbar__actions">' +
              '<button type="button" class="omap-ctrl-btn' + (localState.showSoftLinks ? " is-active" : "") + '" data-omap-soft="1" aria-pressed="' + (localState.showSoftLinks ? "true" : "false") + '">' +
                esc(softToggleLabel) +
              "</button>" +
              focusBtnHtml +
              viewToggleHtml +
            "</div>" +
          "</header>" +
          '<div class="omap-legend" aria-label="Chú giải trạng thái">' +
            '<span class="omap-legend__item"><span class="omap-dot omap-dot--ready"></span>Sẵn sàng</span>' +
            '<span class="omap-legend__item"><span class="omap-dot omap-dot--done"></span>Đã hoàn thành</span>' +
            '<span class="omap-legend__item"><span class="omap-dot omap-dot--haze"></span>Cần ôn nhanh</span>' +
            '<span class="omap-legend__item"><span class="omap-dot omap-dot--locked"></span>Đang khóa</span>' +
            (hasCustomRoute ? '<span class="omap-legend__item"><span class="omap-dot omap-dot--route"></span>Lộ trình của bạn</span>' : "") +
          "</div>" +
          '<div class="omap-scroll-wrap">' +
            '<div class="omap-canvas">' +
              regionsHeadHtml +
              '<div class="omap-zones-wrap">' +
                '<svg class="omap-svg" aria-hidden="true"></svg>' +
                zonesRowsHtml +
              "</div>" +
            "</div>" +
          "</div>" +
          renderPreviewHtml(sDag, stationById, lessonTitleMap, isOcean) +
        "</section>";

      bindDomEvents(stationById, buoys);
      scheduleSvgDraw();
    }

    function handleNodeActivate(station) {
      if (!station) return;
      if (!station.unlocked) {
        localState.previewStationId = station.id;
        render();
        return;
      }
      if (typeof options.onOpenStation === "function") {
        options.onOpenStation(station);
        return;
      }
      var targetLesson = pickStationFirstLesson(station);
      if (typeof options.onOpenLesson === "function" && targetLesson) {
        options.onOpenLesson(targetLesson, station);
        return;
      }
      if (targetLesson && global.location) {
        global.location.href = "student-lesson-view.html?lesson=" + encodeURIComponent(targetLesson);
      }
    }

    function handleAddToRoute(station) {
      if (!station) return;
      if (typeof options.onAddToRoute === "function") {
        localState.previewStationId = null;
        options.onAddToRoute(station.id, station);
        render();
        return;
      }
      if (deepCs && typeof deepCs.saveStationRoute === "function") {
        var existing = deepCs.getStationRoute();
        var targets = (existing && Array.isArray(existing.targets)) ? existing.targets.slice() : [];
        if (targets.indexOf(station.id) === -1) targets.push(station.id);
        deepCs.saveStationRoute(targets);
      }
      localState.previewStationId = null;
      render();
    }

    function bindDomEvents(stationById, buoys) {
      var softBtn = root.querySelector("[data-omap-soft]");
      if (softBtn) {
        softBtn.addEventListener("click", function () {
          localState.showSoftLinks = !localState.showSoftLinks;
          render();
        });
      }

      var focusBtn = root.querySelector("[data-omap-focus]");
      if (focusBtn) {
        focusBtn.addEventListener("click", function () {
          localState.focusMode = !localState.focusMode;
          if (deepCs && typeof deepCs.setStationFocusMode === "function") {
            deepCs.setStationFocusMode(localState.focusMode);
          }
          render();
        });
      }

      var viewBtn = root.querySelector("[data-omap-view]");
      if (viewBtn) {
        viewBtn.addEventListener("click", function () {
          if (typeof options.onToggleViewMode === "function") {
            options.onToggleViewMode("cards");
          }
        });
      }

      root.querySelectorAll("[data-omap-haze]").forEach(function (btn) {
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          var sid = btn.getAttribute("data-omap-haze");
          var st = stationById[sid];
          if (!st) return;
          if (typeof options.onQuickReview === "function") {
            options.onQuickReview({
              source: "station-haze",
              stationId: st.id,
              chapterId: st.chapterId,
              lessonIds: st.lessonIds.slice(),
              items: (st.haze && st.haze.hazeItems) ? st.haze.hazeItems.slice() : []
            });
          } else if (global.location) {
            global.location.href = "student-results.html#recall";
          }
        });
      });

      root.querySelectorAll("[data-omap-node]").forEach(function (nodeEl) {
        nodeEl.addEventListener("click", function (e) {
          if (e.target && e.target.closest("[data-omap-haze]")) return;
          var sid = nodeEl.getAttribute("data-omap-node");
          handleNodeActivate(stationById[sid]);
        });
        nodeEl.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            var sid = nodeEl.getAttribute("data-omap-node");
            handleNodeActivate(stationById[sid]);
          }
        });
      });

      root.querySelectorAll("[data-omap-buoy]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var bid = btn.getAttribute("data-omap-buoy");
          var buoy = buoys.find(function (b) { return b.buoyId === bid; });
          if (!buoy) return;
          if (typeof options.onQuickReview === "function") {
            options.onQuickReview(Object.assign({ source: "buoy" }, buoy));
          } else if (global.location) {
            global.location.href = "student-results.html#recall";
          }
        });
      });

      root.querySelectorAll("[data-omap-preview-close]").forEach(function (el) {
        el.addEventListener("click", function (e) {
          if (el.classList.contains("omap-preview-backdrop") && e.target !== el) return;
          localState.previewStationId = null;
          render();
        });
      });

      var addBtn = root.querySelector("[data-omap-preview-add]");
      if (addBtn) {
        addBtn.addEventListener("click", function () {
          var sid = addBtn.getAttribute("data-omap-preview-add");
          handleAddToRoute(stationById[sid]);
        });
      }

      var unlockBtn = root.querySelector("[data-omap-preview-unlock]");
      if (unlockBtn) {
        unlockBtn.addEventListener("click", function () {
          var sid = unlockBtn.getAttribute("data-omap-preview-unlock");
          var st = stationById[sid];
          localState.previewStationId = null;
          render();
          if (st && typeof options.onUnlockTarget === "function") {
            options.onUnlockTarget(st.id, st);
          }
        });
      }

      var openBtn = root.querySelector("[data-omap-preview-open]");
      if (openBtn) {
        openBtn.addEventListener("click", function () {
          var sid = openBtn.getAttribute("data-omap-preview-open");
          localState.previewStationId = null;
          handleNodeActivate(stationById[sid]);
        });
      }
    }

    function onWindowResize() {
      scheduleSvgDraw();
    }

    function onDeepCsChange() {
      if (!localState.destroyed) render();
    }

    function onKeyDown(e) {
      if (e.key === "Escape" && localState.previewStationId) {
        localState.previewStationId = null;
        render();
      }
    }

    if (typeof global.addEventListener === "function") {
      global.addEventListener("resize", onWindowResize);
      global.addEventListener("thp:deepcschange", onDeepCsChange);
      global.addEventListener("keydown", onKeyDown);
    }

    if (typeof global.ResizeObserver === "function") {
      resizeObserver = new global.ResizeObserver(function () {
        scheduleSvgDraw();
      });
      resizeObserver.observe(root);
    }

    render();

    var controller = {
      refresh: function (nextOpts) {
        if (nextOpts && typeof nextOpts === "object") {
          options = Object.assign({}, options, nextOpts);
          if (deepCs && options.curriculum && typeof deepCs.setCurriculumData === "function") {
            deepCs.setCurriculumData(options.curriculum);
          }
        }
        render();
      },
      setShowSoftLinks: function (flag) {
        localState.showSoftLinks = !!flag;
        render();
      },
      setFocusMode: function (flag) {
        localState.focusMode = !!flag;
        if (deepCs && typeof deepCs.setStationFocusMode === "function") {
          deepCs.setStationFocusMode(localState.focusMode);
        }
        render();
      },
      openPreview: function (stationId) {
        localState.previewStationId = stationId || null;
        render();
      },
      closePreview: function () {
        localState.previewStationId = null;
        render();
      },
      getState: function () {
        return {
          showSoftLinks: localState.showSoftLinks,
          focusMode: localState.focusMode,
          previewStationId: localState.previewStationId
        };
      },
      unmount: function () {
        if (localState.destroyed) return;
        localState.destroyed = true;
        if (rafId) global.cancelAnimationFrame(rafId);
        if (resizeObserver) {
          resizeObserver.disconnect();
          resizeObserver = null;
        }
        if (typeof global.removeEventListener === "function") {
          global.removeEventListener("resize", onWindowResize);
          global.removeEventListener("thp:deepcschange", onDeepCsChange);
          global.removeEventListener("keydown", onKeyDown);
        }
        root.innerHTML = "";
        _activeInstances.delete(root);
      }
    };

    _activeInstances.set(root, controller);
    return controller;
  }

  function unmount(containerEl) {
    var root = resolveContainer(containerEl);
    if (!root) return;
    var inst = _activeInstances.get(root);
    if (inst && typeof inst.unmount === "function") {
      inst.unmount();
    }
  }

  var api = {
    mount: mount,
    unmount: unmount,
    getBuoys: getBuoys
  };

  global.THPOceanMap = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
