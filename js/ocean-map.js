/* ============================================================
   TinHocPortal — ocean-map.js
   Hải đồ Trắc địa Đại dương 2D (Bathymetric Cartography Atlas — Hướng 1)
   - Mặt cắt địa hình đáy biển SVG đa lớp (Thềm lục địa → Rãnh Mariana)
   - 5 Vùng Biển (R1..R5) × 4 Tầng Độ Sâu (Z1..Z4: 0–11.000m) + 16 trạm đo sâu
   - 3 Phao Tự Kiểm Tra mốc 200m, 1.000m, 4.000m vẽ nổi trên lớp cạnh nối
   - Bảng Hồ sơ Trạm (Station Dossier) cập nhật tức thì + chế độ Mở rộng toàn màn hình
   - Tương thích đầy đủ Light / Dark mode, chế độ Học thông thường / Biển sâu,
     và 100% API/callbacks THPDeepCS & THPOceanMap
   ============================================================ */
(function (global) {
  "use strict";

  var _activeInstances = new WeakMap();

  var SHORT_TITLE_MAP = {
    "R1-Z1": "Văn bản & Mail Merge",
    "R1-Z2": "Excel & XLOOKUP",
    "R1-Z3a": "PDF & Slide Master",
    "R1-Z3b": "Pivot & Dashboard",
    "R1-Z4": "AI Văn phòng CGSE",
    "R2-Z1": "Von Neumann & Bit",
    "R2-Z2": "Tiến trình & Tệp tin",
    "R2-Z3": "Dòng lệnh CLI & VM",
    "R3-Z1": "Gói tin & TCP/IP",
    "R3-Z2": "DNS, HTTP & Sonar",
    "R3-Z3": "Cloud & Công sở Số",
    "R4-Z1": "CIA & Bẫy Phishing",
    "R4-Z2": "MFA, SHA & 3-2-1",
    "R4-Z3": "An toàn AI & NĐ 13",
    "R5-Z1": "Tư duy & Lưu đồ IPO",
    "R5-Z2": "Vòng lặp & Trace",
    "R5-Z3": "Binary & Big-O"
  };

  var SHORT_REGION_MAP = {
    R1: { short: "Văn phòng & AI", ocean: "Mặt Trời", x: 205 },
    R2: { short: "Phần cứng & HĐH", ocean: "Ánh Sáng Yếu", x: 410 },
    R3: { short: "Mạng & Công sở", ocean: "Vực Tối", x: 590 },
    R4: { short: "Bảo mật & AI", ocean: "Vực Sâu", x: 770 },
    R5: { short: "Thuật toán", ocean: "Rãnh Mariana", x: 955 }
  };

  var ZONE_Y_BASE = { Z1: 108, Z2: 268, Z3: 438, Z4: 604 };
  var REGION_Y_SLOPE = { R1: 0, R2: 5, R3: 11, R4: 17, R5: 23 };
  var BUOY_Y_MAP = { Z1: 204, Z2: 374, Z3: 544 };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function compactDepth(raw) {
    return String(raw || "")
      .replace(/1\.000–2\.000m/g, "1–2km")
      .replace(/2\.500–3\.500m/g, "2.5–3.5km")
      .replace(/4\.000–4\.800m/g, "4–4.8km")
      .replace(/5\.200–5\.600m/g, "5.2–5.6km")
      .replace(/6\.000–7\.600m/g, "6–7.6km")
      .replace(/8\.400–9\.200m/g, "8.4–9.2km")
      .replace(/10\.100–11\.000m/g, "10.1–11km");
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
        shortLabel: isOcean ? "Phao 200m" : "Ôn Mức 1",
        label: isOcean ? "Phao tự kiểm tra mốc 200m" : "Ôn nhanh Mức 1 (Nền tảng)",
        subLabel: isOcean ? "Ranh giới Tầng Mặt Trời / Ánh Sáng Yếu" : "Kiểm tra nhanh kiến thức nền tảng"
      },
      {
        id: "buoy-1000m",
        afterZone: "Z2",
        zones: ["Z2"],
        depthBoundary: "1.000m",
        shortLabel: isOcean ? "Phao 1.000m" : "Ôn Mức 2",
        label: isOcean ? "Phao tự kiểm tra mốc 1.000m" : "Ôn nhanh Mức 2 (Phân tích)",
        subLabel: isOcean ? "Ranh giới Tầng Ánh Sáng Yếu / Vực Tối" : "Củng cố kỹ năng phân tích & xử lý"
      },
      {
        id: "buoy-4000m",
        afterZone: "Z3",
        zones: ["Z3", "Z4"],
        depthBoundary: "4.000m",
        shortLabel: isOcean ? "Phao 4.000m" : "Ôn Mức 3–4",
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
        shortLabel: spec.shortLabel,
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

  function curvePath(a, b) {
    var dx = b.x - a.x;
    var dy = b.y - a.y;
    if (Math.abs(dy) >= Math.abs(dx) * 0.7) {
      var my = (a.y + b.y) / 2;
      var y1 = dy >= 0 ? a.y + 18 : a.y - 18;
      var y2 = dy >= 0 ? b.y - 18 : b.y + 18;
      return "M " + a.x + " " + y1 + " C " + a.x + " " + my + ", " + b.x + " " + my + ", " + b.x + " " + y2;
    }
    var mx = (a.x + b.x) / 2;
    var x1 = a.x + (dx > 0 ? 18 : -18);
    var x2 = b.x + (dx > 0 ? -18 : 18);
    return "M " + x1 + " " + a.y + " C " + mx + " " + a.y + ", " + mx + " " + b.y + ", " + x2 + " " + b.y;
  }

  function computeLayout(sDag, stations) {
    var regions = (sDag.regions || []).map(function (r, idx) {
      var preset = SHORT_REGION_MAP[r.id] || {};
      var fallbackX = 205 + idx * 188;
      return {
        id: r.id,
        short: preset.short || r.titleStandard || r.id,
        ocean: preset.ocean || r.titleOcean || r.id,
        x: preset.x || fallbackX
      };
    });

    var regX = {};
    regions.forEach(function (r) { regX[r.id] = r.x; });

    // Group stations by cell (region + zone) to place split stations (e.g. R1-Z3a / R1-Z3b) cleanly side-by-side
    var cellGroups = {};
    stations.forEach(function (st) {
      var key = st.region + "::" + st.zone;
      if (!cellGroups[key]) cellGroups[key] = [];
      cellGroups[key].push(st);
    });

    var posById = {};
    stations.forEach(function (st) {
      var key = st.region + "::" + st.zone;
      var grp = cellGroups[key] || [st];
      var baseX = regX[st.region] || 205;
      var baseY = (ZONE_Y_BASE[st.zone] || 110) + (REGION_Y_SLOPE[st.region] || 0);
      var isSplit = grp.length > 1;
      var x = baseX;
      if (isSplit) {
        var idx = grp.indexOf(st);
        var spread = 61;
        x = baseX + (idx === 0 ? -spread : spread);
      }
      posById[st.id] = { x: x, y: baseY, split: isSplit };
    });

    return { regions: regions, posById: posById };
  }

  function pickDefaultStation(stations) {
    if (!stations.length) return null;
    var hazeHit = stations.find(function (s) { return s.haze && s.haze.hasHaze; });
    if (hazeHit) return hazeHit.id;
    var readyHit = stations.find(function (s) { return s.status === "ready"; });
    if (readyHit) return readyHit.id;
    return stations[0].id;
  }

  function shortStationLabel(st) {
    if (SHORT_TITLE_MAP[st.id]) return SHORT_TITLE_MAP[st.id];
    var t = String(st.title || st.id).replace(/^[^:]+:\s*/, "");
    return t.length > 22 ? t.slice(0, 21).trim() + "…" : t;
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
      selectedStationId: null,
      expanded: false,
      destroyed: false
    };

    function getStationDagConfig() {
      return options.curriculum && options.curriculum.deepCs && options.curriculum.deepCs.stationDag
        ? options.curriculum.deepCs.stationDag
        : null;
    }

    function openStationLesson(station, explicitLessonId) {
      if (!station) return;
      var targetLesson = explicitLessonId || pickStationFirstLesson(station);
      if (explicitLessonId && typeof options.onOpenLesson === "function") {
        options.onOpenLesson(explicitLessonId, station);
        return;
      }
      if (typeof options.onOpenStation === "function" && !explicitLessonId) {
        options.onOpenStation(station);
        return;
      }
      if (typeof options.onOpenLesson === "function" && targetLesson) {
        options.onOpenLesson(targetLesson, station);
        return;
      }
      if (targetLesson && global.location) {
        global.location.href = "student-lesson-view.html?lesson=" + encodeURIComponent(targetLesson);
      }
    }

    function toggleStationRoute(station) {
      if (!station || !deepCs) return;
      var existing = typeof deepCs.getStationRoute === "function" ? deepCs.getStationRoute() : null;
      var targets = (existing && Array.isArray(existing.targets)) ? existing.targets.slice() : [];
      var idx = targets.indexOf(station.id);

      if (idx === -1) {
        if (typeof options.onAddToRoute === "function") {
          options.onAddToRoute(station.id, station);
          render();
          return;
        }
        targets.push(station.id);
        if (typeof deepCs.saveStationRoute === "function") deepCs.saveStationRoute(targets);
      } else {
        targets.splice(idx, 1);
        if (typeof deepCs.saveStationRoute === "function") {
          if (targets.length) deepCs.saveStationRoute(targets);
          else if (typeof deepCs.clearStationRoute === "function") deepCs.clearStationRoute();
          else deepCs.saveStationRoute([]);
        }
        if (global.THPStore && typeof global.THPStore.toast === "function") {
          global.THPStore.toast("Đã gỡ khỏi lộ trình", station.id + " đã được bỏ khỏi lộ trình cá nhân.", "info");
        }
      }
      render();
    }

    function buildBathymetrySvg(sDag, stations, stationById, buoys, routeOrder, focusActive, isOcean) {
      var layout = computeLayout(sDag, stations);
      var regions = layout.regions;
      var posById = layout.posById;
      var routeSet = {};
      routeOrder.forEach(function (id, idx) { routeSet[id] = idx + 1; });

      var parts = [];
      parts.push(
        '<defs>' +
          '<marker id="oma-arr-hard" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5 L9 5 L0 8.5 z" class="oma-arr-hard"/></marker>' +
          '<marker id="oma-arr-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5 L9 5 L0 8.5 z" class="oma-arr-ok"/></marker>' +
          '<marker id="oma-arr-route" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5 L9 5 L0 8.5 z" class="oma-arr-route"/></marker>' +
          '<linearGradient id="oma-seabed-grad" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" class="oma-seabed-stop-a"/>' +
            '<stop offset="100%" class="oma-seabed-stop-b"/>' +
          '</linearGradient>' +
        '</defs>'
      );

      // Engraved Bathymetric Seabed Relief Contour (Continental Shelf -> Slope -> Abyss -> Mariana Trench)
      parts.push(
        '<path d="M 86 720 L 86 635 C 210 632, 300 622, 385 578 C 480 532, 550 562, 650 605 C 745 645, 830 612, 910 672 C 958 706, 1015 702, 1060 682 L 1060 720 Z" fill="url(#oma-seabed-grad)"/>' +
        '<path d="M 86 618 C 225 616, 325 576, 435 546 C 550 512, 665 582, 790 578 C 890 574, 960 644, 1060 638" fill="none" class="oma-contour oma-contour--1"/>' +
        '<path d="M 86 658 C 220 654, 345 612, 465 596 C 605 574, 715 636, 845 628 C 935 622, 990 688, 1060 676" fill="none" class="oma-contour oma-contour--2"/>'
      );

      // Vertical Region Meridians + Column Headers
      regions.forEach(function (r, idx) {
        parts.push('<line x1="' + r.x + '" y1="58" x2="' + r.x + '" y2="695" class="oma-meridian"/>');
        parts.push(
          '<g>' +
            '<text x="' + r.x + '" y="24" text-anchor="middle" class="oma-reg-code">' + esc(r.id + " · " + (isOcean ? r.ocean : "Chương " + (idx + 1))) + "</text>" +
            '<text x="' + r.x + '" y="43" text-anchor="middle" class="oma-reg-title">' + esc(r.short) + "</text>" +
          "</g>"
        );
        if (idx > 0) {
          var midX = idx === 1 ? 336 : (regions[idx - 1].x + r.x) / 2;
          parts.push('<line x1="' + midX + '" y1="12" x2="' + midX + '" y2="54" class="oma-head-sep"/>');
        }
      });
      parts.push('<line x1="0" y1="58" x2="1060" y2="58" class="oma-head-rule"/>');

      // Left Depth Ruler Axis (0m -> 11.000m)
      parts.push('<rect x="0" y="58" width="84" height="662" class="oma-axis-bg"/>');
      parts.push('<line x1="84" y1="58" x2="84" y2="720" class="oma-axis-rule"/>');
      var zoneLabels = [
        { y: 120, code: "Z1", depth: isOcean ? "0–200m" : "Mức 1", name: isOcean ? "Mặt Trời" : "Nền tảng" },
        { y: 280, code: "Z2", depth: isOcean ? "200–1km" : "Mức 2", name: isOcean ? "Sáng Yếu" : "Cấu trúc" },
        { y: 452, code: "Z3", depth: isOcean ? "1–4km" : "Mức 3", name: isOcean ? "Vực Tối" : "Phân tích" },
        { y: 616, code: "Z4", depth: isOcean ? "4–11km" : "Mức 4", name: isOcean ? "Rãnh Sâu" : "Tổng hợp" }
      ];
      zoneLabels.forEach(function (z) {
        parts.push(
          '<text x="42" y="' + (z.y - 10) + '" text-anchor="middle" class="oma-z-code">' + esc(z.code) + "</text>" +
          '<text x="42" y="' + (z.y + 6) + '" text-anchor="middle" class="oma-z-depth">' + esc(z.depth) + "</text>" +
          '<text x="42" y="' + (z.y + 21) + '" text-anchor="middle" class="oma-z-name">' + esc(z.name) + "</text>"
        );
      });

      // 3 Horizontal Thermocline Dashed Rules (pills painted AFTER edges!)
      buoys.forEach(function (b) {
        var by = BUOY_Y_MAP[b.afterZone];
        if (!by) return;
        parts.push('<line x1="84" y1="' + by + '" x2="1060" y2="' + by + '" class="oma-thermo-rule"/>');
      });

      // 1. Solid hard prerequisite currents
      stations.forEach(function (st) {
        var toP = posById[st.id];
        if (!toP) return;
        (st.prereqs || []).forEach(function (pid) {
          var fromP = posById[pid];
          if (!fromP) return;
          var pSt = stationById[pid];
          var isOk = pSt && (pSt.status === "completed" || pSt.status === "exempted");
          var dim = focusActive && (!routeSet[pid] || !routeSet[st.id]);
          parts.push(
            '<path class="oma-edge-hard' + (isOk ? " is-ok" : "") + (dim ? " is-dimmed" : "") + '" d="' + curvePath(fromP, toP) + '" marker-end="url(#' + (isOk ? "oma-arr-ok" : "oma-arr-hard") + ')"/>'
          );
        });
      });

      // 2. Toggleable dashed soft cross-region currents
      if (localState.showSoftLinks && Array.isArray(sDag.softLinks)) {
        sDag.softLinks.forEach(function (pair) {
          var a = posById[pair[0]], b = posById[pair[1]];
          if (!a || !b) return;
          var dim = focusActive && (!routeSet[pair[0]] || !routeSet[pair[1]]);
          parts.push('<path class="oma-edge-soft' + (dim ? " is-dimmed" : "") + '" d="' + curvePath(a, b) + '"/>');
        });
      }

      // 3. Glowing custom-route line
      if (routeOrder.length >= 2) {
        for (var r = 0; r < routeOrder.length - 1; r++) {
          var rA = posById[routeOrder[r]], rB = posById[routeOrder[r + 1]];
          if (rA && rB) {
            parts.push('<path class="oma-edge-route" d="' + curvePath(rA, rB) + '" marker-end="url(#oma-arr-route)"/>');
          }
        }
      }

      // 4. Paint 3 Buoy Pills ON TOP of edges so vertical lines never cross buoy text
      buoys.forEach(function (b) {
        var by = BUOY_Y_MAP[b.afterZone];
        if (!by) return;
        var hasDue = b.dueCount > 0;
        var pillText = b.shortLabel + (hasDue ? " · " + b.dueCount + " ôn ngay" : " · Ổn định");
        parts.push(
          '<g class="oma-buoy' + (hasDue ? " is-due" : "") + '" data-omap-buoy="' + esc(b.buoyId) + '" tabindex="0" role="button" aria-label="' + esc(b.label) + '">' +
            '<rect x="94" y="' + (by - 11) + '" width="174" height="22" rx="11" class="oma-buoy__bg"/>' +
            '<text x="181" y="' + (by + 4) + '" text-anchor="middle" class="oma-buoy__txt">' + esc(pillText) + "</text>" +
          "</g>"
        );
      });

      // 5. 16 Plotted Sounding Station Nodes
      stations.forEach(function (st) {
        var pos = posById[st.id];
        if (!pos) return;
        var isSel = st.id === localState.selectedStationId;
        var hasHaze = !!(st.haze && st.haze.hasHaze);
        var rStep = routeSet[st.id];
        var dim = focusActive && !rStep;
        var boxW = pos.split ? 114 : 144;
        var shortTitle = shortStationLabel(st);
        var metaSub = (isOcean && st.depthRange ? compactDepth(st.depthRange) : (st.estimatedMinutes + "p")) + " · " + st.completedLessonsCount + "/" + st.totalLessonsCount + " bài";

        var nodeCls = [
          "oma-node",
          "is-" + st.status,
          hasHaze ? "is-haze" : "",
          isSel ? "is-selected" : "",
          dim ? "is-dimmed" : ""
        ].filter(Boolean).join(" ");

        parts.push(
          '<g class="' + nodeCls + '" data-omap-node="' + esc(st.id) + '" tabindex="0" role="button" aria-label="' + esc(st.id + " " + st.title) + '">' +
            '<circle class="oma-node__halo" cx="' + pos.x + '" cy="' + pos.y + '" r="28"/>' +
            (st.status === "ready" ? '<circle class="oma-node__pulse" cx="' + pos.x + '" cy="' + pos.y + '" r="18"/>' : "") +
            '<circle class="oma-node__dot" cx="' + pos.x + '" cy="' + pos.y + '" r="18"/>' +
            '<text x="' + pos.x + '" y="' + (pos.y + 4) + '" text-anchor="middle" class="oma-node__code">' + esc(st.id.replace("R", "")) + "</text>" +
            (rStep ? '<circle class="oma-node__rbadge" cx="' + (pos.x + 15) + '" cy="' + (pos.y - 14) + '" r="9"/><text x="' + (pos.x + 15) + '" y="' + (pos.y - 10.5) + '" text-anchor="middle" class="oma-node__rnum">' + rStep + "</text>" : "") +
            '<rect class="oma-node__plate" x="' + (pos.x - boxW / 2) + '" y="' + (pos.y + 22) + '" width="' + boxW + '" height="34" rx="3"/>' +
            '<text x="' + pos.x + '" y="' + (pos.y + 36) + '" text-anchor="middle" class="oma-node__title">' + esc(shortTitle) + "</text>" +
            '<text x="' + pos.x + '" y="' + (pos.y + 50) + '" text-anchor="middle" class="oma-node__sub">' + esc(metaSub) + "</text>" +
          "</g>"
        );
      });

      return (
        '<svg class="oma-svg" viewBox="0 0 1060 720" role="img" aria-label="Hải đồ Trắc địa Đại dương 2D gồm ' + stations.length + ' trạm học">' +
          parts.join("") +
        "</svg>"
      );
    }

    function buildDossierHtml(sDag, station, stationById, lessonTitleMap, doneLessonSet, routeOrder, isOcean) {
      if (!station) return "";
      var regObj = (sDag.regions || []).find(function (r) { return r.id === station.region; });
      var regLabel = regObj ? (isOcean ? regObj.titleOcean : regObj.titleStandard) : station.region;
      var hasHaze = !!(station.haze && station.haze.hasHaze);
      var inRoute = routeOrder.indexOf(station.id) !== -1;

      var statusLabel = station.status === "completed"
        ? "Đã hoàn thành"
        : station.status === "exempted"
          ? "Miễn trừ"
          : station.status === "ready"
            ? (isOcean ? "Sẵn sàng lặn" : "Sẵn sàng học")
            : "Đang khóa";

      var lessonsHtml = (station.lessonIds || []).map(function (lid) {
        var isDone = !!doneLessonSet[lid];
        var title = lessonTitleMap[lid] || lid;
        return (
          '<li>' +
            '<button type="button" class="oma-lesson-link" data-omap-lesson="' + esc(lid) + '" data-omap-station="' + esc(station.id) + '">' +
              '<span>' + esc(title) + "</span>" +
              '<span class="mono ' + (isDone ? "is-ok" : "is-wait") + '">' + (isDone ? "Xong ✓" : (station.unlocked ? "Mở" : "Khóa")) + "</span>" +
            "</button>" +
          "</li>"
        );
      }).join("");

      var prereqHtml = (station.prereqs && station.prereqs.length)
        ? station.prereqs.map(function (pid) {
            var pSt = stationById[pid];
            var pDone = pSt && (pSt.status === "completed" || pSt.status === "exempted");
            return (
              '<li class="oma-prereq-row">' +
                '<span>' + esc(pSt ? shortStationLabel(pSt) : pid) + "</span>" +
                '<span class="mono ' + (pDone ? "is-ok" : "is-wait") + '">' + (pDone ? "Đạt ✓" : "Chưa xong") + "</span>" +
              "</li>"
            );
          }).join("")
        : '<li class="oma-prereq-row"><span>Cửa vào mở tự do (không yêu cầu trạm trước)</span><span class="mono is-ok">Mở</span></li>';

      var primaryActionHtml = station.unlocked
        ? '<button type="button" class="oma-btn oma-btn--primary" data-omap-open="' + esc(station.id) + '">' + (isOcean ? "Vào học trạm " + esc(station.id) : "Mở bài học trạm " + esc(station.id)) + "</button>"
        : '<button type="button" class="oma-btn oma-btn--primary" data-omap-unlock="' + esc(station.id) + '">Kiểm tra nhanh 3 phút để mở khóa</button>';

      return (
        '<aside class="oma-dossier" aria-live="polite" aria-label="Hồ sơ trạm ' + esc(station.title) + '">' +
          '<div class="oma-dossier__col oma-dossier__col--main">' +
            '<div class="oma-dossier__head">' +
              '<span class="oma-dossier__coords mono">' + esc(station.id) + (station.depthRange ? " · " + esc(station.depthRange) : "") + "</span>" +
              '<span class="oma-status oma-status--' + esc(station.status) + '">' + esc(statusLabel) + "</span>" +
            "</div>" +
            '<h4 class="oma-dossier__title">' + esc(station.title) + "</h4>" +
            '<p class="oma-dossier__region">' + esc(regLabel) + " · ~" + station.estimatedMinutes + " phút</p>" +
            (station.curiosityHook ? '<p class="oma-dossier__hook">' + esc(station.curiosityHook) + "</p>" : "") +
            (hasHaze
              ? '<div class="oma-dossier__haze">' +
                  '<p>Sương mù phù sa · Độ nhớ còn ' + station.haze.minRetentionPct + "%</p>" +
                  '<button type="button" class="oma-btn oma-btn--coral" data-omap-haze="' + esc(station.id) + '">Ôn nhanh 60 giây để làm trong trạm</button>' +
                "</div>"
              : "") +
            '<div class="oma-dossier__prog">' +
              '<div class="oma-dossier__prog-head"><span>Tiến độ trạm</span><span class="mono">' + station.completedLessonsCount + "/" + station.totalLessonsCount + " bài (" + station.progressPct + "%)</span></div>" +
              '<div class="oma-dossier__prog-bar"><span style="width:' + station.progressPct + '%;"></span></div>' +
            "</div>" +
          "</div>" +
          '<div class="oma-dossier__col oma-dossier__col--detail">' +
            '<div class="oma-dossier__block">' +
              '<p class="oma-dossier__label mono">BÀI HỌC TRONG TRẠM</p>' +
              '<ul class="oma-dossier__list">' + lessonsHtml + "</ul>" +
            "</div>" +
            '<div class="oma-dossier__block">' +
              '<p class="oma-dossier__label mono">ĐIỀU KIỆN TIÊN QUYẾT</p>' +
              '<ul class="oma-dossier__list">' + prereqHtml + "</ul>" +
            "</div>" +
            '<div class="oma-dossier__actions">' +
              primaryActionHtml +
              '<button type="button" class="oma-btn oma-btn--ghost" data-omap-route-toggle="' + esc(station.id) + '">' + (inRoute ? "Gỡ khỏi lộ trình cá nhân" : "Thêm vào lộ trình cá nhân") + "</button>" +
            "</div>" +
          "</div>" +
        "</aside>"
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
      if (!localState.selectedStationId || !stationById[localState.selectedStationId]) {
        localState.selectedStationId = pickDefaultStation(stations);
      }

      var lessonTitleMap = getLessonTitleMap(options.curriculum);
      var doneLessonSet = getCompletedLessonSet();
      var routeOrder = getActiveRouteOrder(deepCs, sDag);
      var hasCustomRoute = routeOrder.length > 0;
      if (!hasCustomRoute) localState.focusMode = false;
      var focusActive = hasCustomRoute && localState.focusMode;

      var completedCount = stations.filter(function (s) { return s.status === "completed" || s.status === "exempted"; }).length;
      var readyCount = stations.filter(function (s) { return s.status === "ready"; }).length;
      var hazeCount = stations.filter(function (s) { return s.haze && s.haze.hasHaze; }).length;
      var lockedCount = stations.filter(function (s) { return !s.unlocked; }).length;
      var buoys = getBuoys(options.curriculum, mode);

      var focusBtnHtml = hasCustomRoute
        ? '<button type="button" class="oma-toggle' + (focusActive ? " is-on" : "") + '" data-omap-focus="1" aria-pressed="' + (focusActive ? "true" : "false") + '">' +
            (focusActive ? "Đang tập trung lộ trình" : "Chế độ tập trung") +
          "</button>"
        : "";

      var viewToggleHtml = typeof options.onToggleViewMode === "function"
        ? '<button type="button" class="oma-toggle" data-omap-view="cards">Xem dạng thẻ</button>'
        : "";

      var shellCls = "oma-shell oma-shell--" + esc(mode) + (localState.expanded ? " is-expanded" : "");

      root.innerHTML =
        (localState.expanded ? '<div class="oma-backdrop" data-omap-expand="0" aria-hidden="true"></div>' : "") +
        '<section class="' + shellCls + '" aria-label="Hải đồ Trắc địa Đại dương 2D">' +
          '<header class="oma-head">' +
            '<div class="oma-head__copy">' +
              '<span class="oma-plate-code mono">' + (isOcean ? "BẢN ĐỒ TRẮC ĐỊA CSE122 · ĐỘ SÂU 0 — 11.000 MÉT" : "BẢN ĐỒ LỘ TRÌNH HỌC PHẦN CSE122") + "</span>" +
              '<h3 class="oma-head__title">' + (isOcean ? "Hải đồ Trắc địa Đại dương 2D" : "Bản đồ Lộ trình Kiến thức 2D") + "</h3>" +
              '<p class="oma-head__sub">Nhấp vào bất kỳ trạm đo sâu nào để xem hồ sơ chi tiết, hoặc bấm phao 200m / 1.000m / 4.000m để ôn củng cố.</p>' +
            "</div>" +
            '<div class="oma-controls">' +
              '<button type="button" class="oma-toggle' + (localState.showSoftLinks ? " is-on" : "") + '" data-omap-soft="1" aria-pressed="' + (localState.showSoftLinks ? "true" : "false") + '">' +
                (isOcean ? "Hải lưu liên vùng" : "Liên kết liên vùng") +
              "</button>" +
              focusBtnHtml +
              '<button type="button" class="oma-toggle' + (localState.expanded ? " is-on" : "") + '" data-omap-expand="' + (localState.expanded ? "0" : "1") + '" aria-pressed="' + (localState.expanded ? "true" : "false") + '">' +
                (localState.expanded ? "Thu gọn" : "Mở rộng") +
              "</button>" +
              viewToggleHtml +
            "</div>" +
          "</header>" +

          '<div class="oma-workspace">' +
            '<div class="oma-plate">' +
              '<div class="oma-plate__bar">' +
                '<div class="oma-legend" aria-label="Chú giải trạng thái trạm">' +
                  '<span class="oma-leg oma-leg--done"><i></i>Đã xong (' + completedCount + ")</span>" +
                  '<span class="oma-leg oma-leg--ready"><i></i>Sẵn sàng (' + readyCount + ")</span>" +
                  (hazeCount ? '<span class="oma-leg oma-leg--haze"><i></i>Sương mù (' + hazeCount + ")</span>" : "") +
                  '<span class="oma-leg oma-leg--locked"><i></i>Đang khóa (' + lockedCount + ")</span>" +
                  (hasCustomRoute ? '<span class="oma-leg oma-leg--route"><i></i>Lộ trình (' + routeOrder.length + ")</span>" : "") +
                "</div>" +
                '<span class="oma-plate__stat mono">' + completedCount + " / " + stations.length + " TRẠM</span>" +
              "</div>" +
              '<div class="oma-stage">' +
                buildBathymetrySvg(sDag, stations, stationById, buoys, routeOrder, focusActive, isOcean) +
              "</div>" +
            "</div>" +
            buildDossierHtml(sDag, stationById[localState.selectedStationId], stationById, lessonTitleMap, doneLessonSet, routeOrder, isOcean) +
          "</div>" +
        "</section>";

      bindDomEvents(stationById, buoys);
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

      root.querySelectorAll("[data-omap-expand]").forEach(function (el) {
        el.addEventListener("click", function () {
          localState.expanded = el.getAttribute("data-omap-expand") === "1";
          render();
        });
      });

      var viewBtn = root.querySelector("[data-omap-view]");
      if (viewBtn) {
        viewBtn.addEventListener("click", function () {
          localState.expanded = false;
          if (typeof options.onToggleViewMode === "function") {
            options.onToggleViewMode("cards");
          }
        });
      }

      root.querySelectorAll("[data-omap-node]").forEach(function (nodeEl) {
        nodeEl.addEventListener("click", function () {
          var sid = nodeEl.getAttribute("data-omap-node");
          if (!sid || !stationById[sid]) return;
          localState.selectedStationId = sid;
          render();
        });
        nodeEl.addEventListener("dblclick", function () {
          var sid = nodeEl.getAttribute("data-omap-node");
          var st = stationById[sid];
          if (st && st.unlocked) openStationLesson(st);
        });
        nodeEl.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            var sid = nodeEl.getAttribute("data-omap-node");
            if (sid && stationById[sid]) {
              localState.selectedStationId = sid;
              render();
            }
          }
        });
      });

      root.querySelectorAll("[data-omap-buoy]").forEach(function (buoyEl) {
        function triggerBuoy() {
          var bid = buoyEl.getAttribute("data-omap-buoy");
          var buoy = buoys.find(function (b) { return b.buoyId === bid; });
          if (!buoy) return;
          if (typeof options.onQuickReview === "function") {
            options.onQuickReview(Object.assign({ source: "buoy" }, buoy));
          } else if (global.location) {
            global.location.href = "student-learning-results.html#recall";
          }
        }
        buoyEl.addEventListener("click", triggerBuoy);
        buoyEl.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            triggerBuoy();
          }
        });
      });

      var hazeBtn = root.querySelector("[data-omap-haze]");
      if (hazeBtn) {
        hazeBtn.addEventListener("click", function () {
          var sid = hazeBtn.getAttribute("data-omap-haze");
          var st = stationById[sid];
          if (!st) return;
          if (typeof options.onQuickReview === "function") {
            options.onQuickReview({
              source: "station-haze",
              stationId: st.id,
              chapterId: st.chapterId,
              lessonIds: (st.lessonIds || []).slice(),
              items: (st.haze && st.haze.hazeItems) ? st.haze.hazeItems.slice() : []
            });
          } else if (global.location) {
            global.location.href = "student-learning-results.html#recall";
          }
        });
      }

      var openBtn = root.querySelector("[data-omap-open]");
      if (openBtn) {
        openBtn.addEventListener("click", function () {
          var sid = openBtn.getAttribute("data-omap-open");
          openStationLesson(stationById[sid]);
        });
      }

      var unlockBtn = root.querySelector("[data-omap-unlock]");
      if (unlockBtn) {
        unlockBtn.addEventListener("click", function () {
          var sid = unlockBtn.getAttribute("data-omap-unlock");
          var st = stationById[sid];
          localState.expanded = false;
          render();
          if (st && typeof options.onUnlockTarget === "function") {
            options.onUnlockTarget(st.id, st);
          }
        });
      }

      var routeBtn = root.querySelector("[data-omap-route-toggle]");
      if (routeBtn) {
        routeBtn.addEventListener("click", function () {
          var sid = routeBtn.getAttribute("data-omap-route-toggle");
          toggleStationRoute(stationById[sid]);
        });
      }

      root.querySelectorAll("[data-omap-lesson]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var sid = btn.getAttribute("data-omap-station");
          var lid = btn.getAttribute("data-omap-lesson");
          var st = stationById[sid];
          if (!st) return;
          if (!st.unlocked) {
            if (typeof options.onUnlockTarget === "function") {
              localState.expanded = false;
              render();
              options.onUnlockTarget(st.id, st);
            }
            return;
          }
          openStationLesson(st, lid);
        });
      });
    }

    function onDeepCsChange() {
      if (!localState.destroyed) render();
    }

    function onKeyDown(e) {
      if (e.key === "Escape" && localState.expanded) {
        localState.expanded = false;
        render();
      }
    }

    if (typeof global.addEventListener === "function") {
      global.addEventListener("thp:deepcschange", onDeepCsChange);
      global.addEventListener("keydown", onKeyDown);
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
        if (stationId) localState.selectedStationId = stationId;
        render();
      },
      closePreview: function () {
        localState.expanded = false;
        render();
      },
      getState: function () {
        return {
          showSoftLinks: localState.showSoftLinks,
          focusMode: localState.focusMode,
          previewStationId: localState.selectedStationId,
          expanded: localState.expanded
        };
      },
      unmount: function () {
        if (localState.destroyed) return;
        localState.destroyed = true;
        if (typeof global.removeEventListener === "function") {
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
