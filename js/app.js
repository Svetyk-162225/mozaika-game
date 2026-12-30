(function () {
  "use strict";

  var DATA = window.MOZAIKA_DATA;
  var SDK = window.MOZAIKA_SDK;
  var SOUND = window.MOZAIKA_SOUND || {
    init: function () {}, unlock: function () {}, isMuted: function () { return true; },
    toggle: function () { return false; }, tile: function () {}, cross: function () {},
    erase: function () {}, lineDone: function () {}, hint: function () {},
    win: function () {}, panelWin: function () {}
  };
  var COLORS = DATA.COLORS;
  var PANELS = DATA.PANELS || [
    {
      id: "default",
      title: DATA.PANEL_TITLE || "Картина",
      art: DATA.PANEL_ART,
      puzzles: DATA.PUZZLES
    }
  ];

  var EDGE = 2;
  var AD_COOLDOWN_MS = 180000; // не чаще раза в 3 минуты
  var $ = function (id) { return document.getElementById(id); };
  var area = $("area"), board = $("board"), gridwin = $("gridwin"), grid = $("grid");
  var colstrip = $("colstrip"), rowstrip = $("rowstrip"), statusEl = $("status");
  var mFill = $("mFill"), mCross = $("mCross"), undoBtn = $("undoBtn"), hintBtn = $("hintBtn");
  var zoomIn = $("zoomIn"), zoomOut = $("zoomOut"), autoChk = $("autoChk"), resetBtn = $("resetBtn");
  var mPan = $("mPan"), mini = $("mini"), miniV = $("miniV"), panelBtn = $("panelBtn");
  var soundBtn = $("soundBtn"), saveCardBtn = $("saveCardBtn");
  var panelNav = $("panelNav"), panelSelect = $("panelSelect");
  var prevPanelBtn = $("prevPanelBtn"), nextPanelBtn = $("nextPanelBtn");
  var menu = $("menu"), menuBody = $("menuBody"), panel = $("panel"), helpDlg = $("help");
  var bandR = -1, bandC = -1, shown = [], winRect = null, live = 1, pan = null;

  var panelIndex = 0, viewPanelIndex = 0, pIndex = 0;
  var P, N, sol, rowCl, colCl, cells, cellEls, rcEls, ccEls, baseCls;
  var prevRowOk = [], prevColOk = [];
  var undo = [], mode = "fill", solved = false;
  var baseCell = 24, zoom = 1, maxZoom = 1, cell = 24, tx = 0, ty = 0, visW = 0, visH = 0;
  var rowBand, colBand;
  var pointers = new Map(), stroke = null, pinch = null, waitAllUp = false;
  var resetArmed = 0, resetTimer = null, panelResetArmed = 0, panelResetTimer = null;
  var justOpenedPanel = -1, justOpenedIndex = -1, panelAutoTimer = null;
  var lastAdTime = 0, adBusy = false, hintFlashTimer = null;

  // Блокируем контекстное меню по всей странице (требование Яндекс Игр)
  document.addEventListener("contextmenu", function (e) { e.preventDefault(); });

  // Разблокировка Web Audio по первому действию игрока
  function unlockAudioOnce() {
    SOUND.unlock();
    document.removeEventListener("pointerdown", unlockAudioOnce, true);
    document.removeEventListener("keydown", unlockAudioOnce, true);
  }
  document.addEventListener("pointerdown", unlockAudioOnce, true);
  document.addEventListener("keydown", unlockAudioOnce, true);

  function curPanel() { return PANELS[panelIndex]; }
  function curPuzzles() { return PANELS[panelIndex].puzzles; }

  function store(key, val) {
    return SDK.store(key, val);
  }

  function updateSoundBtn() {
    if (!soundBtn) return;
    var off = SOUND.isMuted();
    soundBtn.textContent = off ? "🔇" : "🔊";
    soundBtn.classList.toggle("muted", off);
    soundBtn.setAttribute("aria-pressed", String(!off));
    soundBtn.setAttribute("aria-label", off ? "Включить звук" : "Выключить звук");
  }

  function isDone(p) { return store("done_" + p.id) === "1"; }
  function doneCountOf(pan) {
    var c = 0, list = pan.puzzles;
    for (var i = 0; i < list.length; i++) if (isDone(list[i])) c++;
    return c;
  }
  function totalDoneCount() {
    var c = 0;
    for (var i = 0; i < PANELS.length; i++) c += doneCountOf(PANELS[i]);
    return c;
  }
  function nextPanelWithUnsolved() {
    for (var step = 1; step < PANELS.length; step++) {
      var idx = (panelIndex + step) % PANELS.length;
      if (doneCountOf(PANELS[idx]) < PANELS[idx].puzzles.length) return idx;
    }
    return -1;
  }
  function firstUnsolvedIn(pIdx) {
    var list = PANELS[pIdx].puzzles;
    for (var i = 0; i < list.length; i++) if (!isDone(list[i])) return i;
    return 0;
  }

  function updatePanelBtn() {
    var panObj = curPanel();
    var c = doneCountOf(panObj);
    var total = panObj.puzzles.length;
    panelBtn.textContent = "Картина " + c + "/" + total;
    panelBtn.classList.toggle("ready", c === total);
  }
  function hasFreeHint() {
    return P && store("hint_used_" + P.id) !== "1";
  }
  function updateHintBtn() {
    if (!hintBtn) return;
    hintBtn.disabled = solved || adBusy;
    hintBtn.textContent = hasFreeHint() ? "Подсказка (1)" : "Подсказка · видео";
  }

  function syncGameplay() {
    var modalOpen = (menu && menu.open) || (panel && panel.open) || (helpDlg && helpDlg.open);
    if (!solved && !modalOpen && !document.hidden) SDK.gameplayStart();
    else SDK.gameplayStop();
  }

  function lineClue(get, n) {
    var out = [], run = 0;
    for (var i = 0; i < n; i++) {
      if (get(i)) run++;
      else if (run) { out.push(run); run = 0; }
    }
    if (run) out.push(run);
    return out.length ? out : [0];
  }
  function same(a, b) {
    if (a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }
  function hasLineError(getVal, n, clue, isOk) {
    if (isOk) return false;
    var clueSum = 0, maxClue = 0, i;
    for (i = 0; i < clue.length; i++) {
      clueSum += clue[i];
      if (clue[i] > maxClue) maxClue = clue[i];
    }
    var filled = 0, empty = 0, run = 0, maxRun = 0;
    for (i = 0; i < n; i++) {
      var v = getVal(i);
      if (v === 1) {
        filled++;
        run++;
        if (run > maxRun) maxRun = run;
      } else {
        run = 0;
        if (v === 0) empty++;
      }
    }
    if (filled > clueSum) return true;
    if (maxRun > maxClue) return true;
    if (empty === 0 && !isOk) return true;
    return false;
  }
  function norm(v) { return v === 3 ? 0 : v; }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  /* ---------- загрузка головоломки ---------- */
  function load(panIdx, index) {
    if (index === undefined) {
      index = panIdx;
      panIdx = panelIndex;
    }
    clearTimeout(panelAutoTimer);
    clearTimeout(hintFlashTimer);
    panelIndex = clamp(panIdx, 0, PANELS.length - 1);
    var list = curPuzzles();
    pIndex = clamp(index, 0, list.length - 1);
    P = list[pIndex];
    N = P.rows.length;
    sol = P.rows.map(function (r) { return r.split(""); });
    rowCl = sol.map(function (r) { return lineClue(function (i) { return r[i] !== "."; }, N); });
    colCl = [];
    for (var c = 0; c < N; c++) {
      colCl.push(lineClue((function (c) { return function (i) { return sol[i][c] !== "."; }; })(c), N));
    }
    cells = new Uint8Array(N * N);
    var saved = store(P.id);
    if (saved && saved.length === N * N) {
      for (var i = 0; i < saved.length; i++) cells[i] = saved.charCodeAt(i) - 48 & 3;
    }
    prevRowOk = [];
    prevColOk = [];
    undo = [];
    solved = false;
    zoom = 1; tx = 0; ty = 0;
    store("last_panel", String(panelIndex));
    store("last_" + curPanel().id, String(pIndex));
    document.title = "Мозаика — " + curPanel().title;
    build();
    layout();
    refresh(false);
    $("lvBtn").textContent = P.name;
    updatePanelBtn();
    updateHintBtn();
    syncGameplay();
  }

  function build() {
    grid.className = "grid";
    grid.style.gridTemplateColumns = "repeat(" + N + ", var(--cell))";
    grid.style.setProperty("--pic-bg", P.bg);
    grid.textContent = "";
    colstrip.textContent = "";
    rowstrip.textContent = "";
    cellEls = []; rcEls = []; ccEls = []; baseCls = []; shown = []; bandR = -1; bandC = -1;
    var frag = document.createDocumentFragment();
    for (var r = 0; r < N; r++) {
      for (var c = 0; c < N; c++) {
        var el = document.createElement("div");
        var cls = "c";
        if ((c + 1) % 5 === 0 && c < N - 1) cls += " br";
        if ((r + 1) % 5 === 0 && r < N - 1) cls += " bb";
        baseCls.push(cls); shown.push(cls);
        el.className = cls;
        var ch = sol[r][c];
        if (ch !== ".") el.style.setProperty("--col", P.pal ? P.pal[ch.charCodeAt(0) - 97] : COLORS[ch]);
        el.style.setProperty("--d", (r + c) * 28 + "ms");
        cellEls.push(el);
        frag.appendChild(el);
      }
    }
    grid.appendChild(frag);
    rowBand = document.createElement("div"); rowBand.className = "band";
    colBand = document.createElement("div"); colBand.className = "band";
    grid.appendChild(rowBand); grid.appendChild(colBand);

    for (var c2 = 0; c2 < N; c2++) {
      var cc = document.createElement("div");
      cc.className = "cc" + ((c2 + 1) % 5 === 0 && c2 < N - 1 ? " sep" : "");
      if ((c2 + 1) % 5 === 0) cc.setAttribute("data-n", c2 + 1);
      colCl[c2].forEach(function (n) { var s = document.createElement("span"); s.textContent = n; cc.appendChild(s); });
      ccEls.push(cc); colstrip.appendChild(cc);
    }
    for (var r2 = 0; r2 < N; r2++) {
      var rc = document.createElement("div");
      rc.className = "rc" + ((r2 + 1) % 5 === 0 && r2 < N - 1 ? " sep" : "");
      if ((r2 + 1) % 5 === 0) rc.setAttribute("data-n", r2 + 1);
      rowCl[r2].forEach(function (n) { var s = document.createElement("span"); s.textContent = n; rc.appendChild(s); });
      rcEls.push(rc); rowstrip.appendChild(rc);
    }
  }

  /* ---------- размеры, масштаб и сдвиг ---------- */
  function dims(cellPx) {
    var maxR = 0, maxC = 0, i;
    for (i = 0; i < N; i++) { maxR = Math.max(maxR, rowCl[i].length); maxC = Math.max(maxC, colCl[i].length); }
    var compact = window.matchMedia("(orientation: landscape) and (max-height: 600px)").matches;
    var unit = compact ? clamp(Math.round(cellPx * 0.62), 11, 18) : clamp(Math.round(cellPx * 0.62), 14, 24);
    return compact
      ? { unit: unit, rw: maxR * unit + 28, ch: maxC * unit + 20 }
      : { unit: unit, rw: maxR * unit + 32, ch: maxC * unit + 22 };
  }
  function layout() {
    var W = Math.max(1, area.clientWidth - 16), H = Math.max(1, area.clientHeight - 8);
    var c = 24, d;
    for (var i = 0; i < 3; i++) {
      d = dims(c);
      c = Math.floor(Math.min((W - d.rw - EDGE) / N, (H - d.ch - EDGE) / N));
      c = clamp(c, 10, 52);
    }
    baseCell = c;
    maxZoom = clamp(46 / baseCell, 1, 4);
    if (maxZoom < 1.15) maxZoom = 1;
    zoom = clamp(zoom, 1, maxZoom);
    apply();
  }
  function apply() {
    var W = Math.max(1, area.clientWidth - 16), H = Math.max(1, area.clientHeight - 8);
    bands(null, null);
    winRect = null;
    cell = Math.round(baseCell * zoom);
    var d = dims(baseCell);
    var content = N * cell + EDGE;
    visW = Math.max(1, Math.min(W - d.rw, content));
    visH = Math.max(1, Math.min(H - d.ch, content));
    colstrip.style.removeProperty("--cell");
    rowstrip.style.removeProperty("--cell");
    board.style.setProperty("--cell", cell + "px");
    board.style.setProperty("--unit", d.unit + "px");
    board.style.setProperty("--rw", d.rw + "px");
    board.style.setProperty("--ch", d.ch + "px");
    board.style.width = d.rw + visW + "px";
    board.style.height = d.ch + visH + "px";
    grid.style.width = content + "px";
    var ms = Math.max(16, Math.min(d.rw, d.ch) - 12);
    mini.style.width = ms + "px"; mini.style.height = ms + "px";
    place();
    zoomIn.disabled = zoom >= maxZoom - 0.001;
    zoomOut.disabled = zoom <= 1.001;
  }
  function place() {
    var content = N * cell + EDGE;
    tx = clamp(tx, Math.min(0, visW - content), 0);
    ty = clamp(ty, Math.min(0, visH - content), 0);
    grid.style.transform = "translate(" + tx + "px," + ty + "px)";
    colstrip.style.transform = "translateX(" + tx + "px)";
    rowstrip.style.transform = "translateY(" + ty + "px)";
    var zoomed = content > visW + 1 || content > visH + 1;
    mini.classList.toggle("on", zoomed);
    if (zoomed) {
      miniV.style.left = (-tx / content * 100) + "%";
      miniV.style.top = (-ty / content * 100) + "%";
      miniV.style.width = (visW / content * 100) + "%";
      miniV.style.height = (visH / content * 100) + "%";
    }
  }
  function setZoom(z, ax, ay) {
    z = clamp(z, 1, maxZoom);
    var oldCell = cell;
    if (ax === undefined) { ax = visW / 2; ay = visH / 2; }
    var ux = (ax - tx) / oldCell, uy = (ay - ty) / oldCell;
    zoom = z;
    var newCell = Math.round(baseCell * zoom);
    tx = ax - ux * newCell;
    ty = ay - uy * newCell;
    apply();
  }
  function ensureCellVisible(r, c) {
    var cx = EDGE + (c + 0.5) * cell;
    var cy = EDGE + (r + 0.5) * cell;
    var inX = cx + tx >= cell * 0.5 && cx + tx <= visW - cell * 0.5;
    var inY = cy + ty >= cell * 0.5 && cy + ty <= visH - cell * 0.5;
    if (!inX || !inY) {
      tx = visW / 2 - cx;
      ty = visH / 2 - cy;
      place();
    }
  }

  /* ---------- отрисовка состояния ---------- */
  function paint(i) {
    var v = cells[i];
    var cls = baseCls[i] + (v === 1 ? " f" : v === 2 ? " x" : v === 3 ? " a" : "");
    if (shown[i] !== cls) { shown[i] = cls; cellEls[i].className = cls; }
  }
  function markNums(el, clue, get, lineDone) {
    var n = N, k = clue.length, done = [], i, j, ci, v, q;
    for (q = 0; q < k; q++) done.push(lineDone);
    if (!lineDone && !(k === 1 && clue[0] === 0)) {
      i = 0; ci = 0;
      while (i < n && ci < k) {
        v = get(i);
        if (v === 0) break;
        if (v === 1) {
          j = i; while (j < n && get(j) === 1) j++;
          if ((j === n || get(j) !== 0) && j - i === clue[ci]) { done[ci] = true; ci++; i = j; } else break;
        } else i++;
      }
      i = n - 1; ci = k - 1;
      while (i >= 0 && ci >= 0) {
        v = get(i);
        if (v === 0) break;
        if (v === 1) {
          j = i; while (j >= 0 && get(j) === 1) j--;
          if ((j < 0 || get(j) !== 0) && i - j === clue[ci]) { done[ci] = true; ci--; i = j; } else break;
        } else i--;
      }
    }
    var sp = el.children;
    for (q = 0; q < k; q++) sp[q].classList.toggle("dn", done[q]);
  }
  function refresh(fromMove) {
    var wasSolved = solved;
    var i, r, c, ok = true, newlyDoneLine = false;
    for (i = 0; i < cells.length; i++) if (cells[i] === 3) cells[i] = 0;
    var rowOk = [], colOk = [];
    for (r = 0; r < N; r++) {
      rowOk[r] = same(lineClue((function (r) { return function (k) { return cells[r * N + k] === 1; }; })(r), N), rowCl[r]);
      if (fromMove && rowOk[r] && !prevRowOk[r]) newlyDoneLine = true;
      if (!rowOk[r]) ok = false;
    }
    for (c = 0; c < N; c++) {
      colOk[c] = same(lineClue((function (c) { return function (k) { return cells[k * N + c] === 1; }; })(c), N), colCl[c]);
      if (fromMove && colOk[c] && !prevColOk[c]) newlyDoneLine = true;
      if (!colOk[c]) ok = false;
    }
    prevRowOk = rowOk;
    prevColOk = colOk;

    if (autoChk.checked) {
      for (r = 0; r < N; r++) for (c = 0; c < N; c++) {
        if (cells[r * N + c] === 0 && (rowOk[r] || colOk[c])) cells[r * N + c] = 3;
      }
    }
    for (r = 0; r < N; r++) {
      rcEls[r].classList.toggle("done", rowOk[r]);
      rcEls[r].classList.toggle("err", !ok && hasLineError(function (k) { return cells[r * N + k]; }, N, rowCl[r], rowOk[r]));
    }
    for (c = 0; c < N; c++) {
      ccEls[c].classList.toggle("done", colOk[c]);
      ccEls[c].classList.toggle("err", !ok && hasLineError(function (k) { return cells[k * N + c]; }, N, colCl[c], colOk[c]));
    }
    for (r = 0; r < N; r++) markNums(rcEls[r], rowCl[r], function (k) { return cells[r * N + k]; }, rowOk[r]);
    for (c = 0; c < N; c++) markNums(ccEls[c], colCl[c], function (k) { return cells[k * N + c]; }, colOk[c]);
    for (i = 0; i < cells.length; i++) paint(i);
    solved = ok;
    if (ok) {
      for (i = 0; i < cells.length; i++) cells[i] = sol[Math.floor(i / N)][i % N] === "." ? 0 : 1;
      for (i = 0; i < cells.length; i++) paint(i);
      store("done_" + P.id, "1");
    }
    grid.classList.toggle("rev", solved);
    if (solved) bands(null, null);
    undoBtn.disabled = solved || undo.length === 0;
    updateHintBtn();
    updatePanelBtn();
    showStatus();
    if (solved !== wasSolved) syncGameplay();

    if (fromMove && ok && !wasSolved) {
      justOpenedPanel = panelIndex;
      justOpenedIndex = pIndex;
      if (doneCountOf(curPanel()) === curPuzzles().length) {
        SOUND.panelWin();
        panelAutoTimer = setTimeout(function () { openPanel(panelIndex); }, 950);
      } else {
        SOUND.win();
      }
    } else if (fromMove && newlyDoneLine && !ok) {
      SOUND.lineDone();
    }
  }
  function save() {
    var s = "";
    for (var i = 0; i < cells.length; i++) s += norm(cells[i]);
    store(P.id, s);
  }
  function transitionWithAd(panIdx, lvIdx) {
    var now = Date.now();
    if (totalDoneCount() >= 2 && now - lastAdTime >= AD_COOLDOWN_MS && !adBusy) {
      adBusy = true;
      updateHintBtn();
      SDK.showInterstitial(function () {
        adBusy = false;
        lastAdTime = Date.now();
        load(panIdx, lvIdx);
      });
      return;
    }
    load(panIdx, lvIdx);
  }
  function goToNextLevel() {
    transitionWithAd(panelIndex, nextInPath());
  }
  function showStatus(text) {
    statusEl.textContent = "";
    if (solved) {
      var st = document.createElement("strong");
      st.textContent = "Собрано: " + P.name;
      statusEl.appendChild(st);

      var list = curPuzzles();
      var cnt = doneCountOf(curPanel());
      var bp = document.createElement("button");
      bp.type = "button";
      bp.className = cnt === list.length ? "" : "sec";
      bp.textContent = cnt === list.length ? "Смотреть картину" : "К картине (" + cnt + "/" + list.length + ")";
      bp.addEventListener("click", function () {
        justOpenedPanel = panelIndex;
        justOpenedIndex = pIndex;
        openPanel(panelIndex);
      });
      statusEl.appendChild(bp);

      if (cnt < list.length) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = "Следующий";
        b.addEventListener("click", goToNextLevel);
        statusEl.appendChild(b);
      } else {
        var nextPan = nextPanelWithUnsolved();
        if (nextPan >= 0) {
          var bn = document.createElement("button");
          bn.type = "button";
          bn.textContent = "Следующая картина";
          bn.addEventListener("click", function () {
            transitionWithAd(nextPan, firstUnsolvedIn(nextPan));
          });
          statusEl.appendChild(bn);
        }
      }
      return;
    }
    if (text) { if (statusEl.textContent !== text) statusEl.textContent = text; return; }
    var touch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    statusEl.textContent = touch
      ? "Один палец рисует. Двигать поле: кнопка «Двигать» или два пальца."
      : "Левая кнопка закрашивает, правая ставит крестик.";
  }
  function bands(r, c) {
    if (r === null) { r = -1; c = -1; }
    if (r === bandR && c === bandC) return;
    if (bandR >= 0) { rcEls[bandR].classList.remove("hl"); ccEls[bandC].classList.remove("hl"); }
    bandR = r; bandC = c;
    var on = r >= 0;
    rowBand.classList.toggle("on", on);
    colBand.classList.toggle("on", on);
    if (!on) return;
    rcEls[r].classList.add("hl"); ccEls[c].classList.add("hl");
    rowBand.style.cssText = "left:0;top:" + r * cell + "px;width:" + N * cell + "px;height:" + cell + "px";
    colBand.style.cssText = "top:0;left:" + c * cell + "px;height:" + N * cell + "px;width:" + cell + "px";
  }

  /* ---------- подсказки ---------- */
  function flashCell(r, c) {
    var idx = r * N + c;
    var el = cellEls[idx];
    if (!el) return;
    ensureCellVisible(r, c);
    bands(r, c);
    el.classList.remove("hint-flash");
    void el.offsetWidth;
    el.classList.add("hint-flash");
    clearTimeout(hintFlashTimer);
    hintFlashTimer = setTimeout(function () {
      el.classList.remove("hint-flash");
    }, 1450);
  }
  function applyHint() {
    if (solved) return false;
    var r, c, i, want, cur;
    var target = null;

    for (r = 0; r < N && !target; r++) {
      for (c = 0; c < N; c++) {
        i = r * N + c;
        want = sol[r][c] === "." ? 0 : 1;
        cur = norm(cells[i]);
        if (want === 0 && cur === 1) {
          target = { r: r, c: c, val: 2, msg: "Исправлена ошибка: строка " + (r + 1) + ", столбец " + (c + 1) };
          break;
        }
        if (want === 1 && cur === 2) {
          target = { r: r, c: c, val: 1, msg: "Исправлена ошибка: строка " + (r + 1) + ", столбец " + (c + 1) };
          break;
        }
      }
    }

    if (!target) {
      var candidates = [];
      for (r = 0; r < N; r++) {
        for (c = 0; c < N; c++) {
          i = r * N + c;
          if (sol[r][c] !== "." && cells[i] !== 1) candidates.push({ r: r, c: c });
        }
      }
      if (!candidates.length) return false;
      var pick = candidates[Math.floor(Math.random() * candidates.length)];
      target = { r: pick.r, c: pick.c, val: 1, msg: "Подсказка: строка " + (pick.r + 1) + ", столбец " + (pick.c + 1) };
    }

    undo.push(cells.slice());
    if (undo.length > 200) undo.shift();
    cells[target.r * N + target.c] = target.val;
    refresh(true);
    save();
    if (!solved) {
      SOUND.hint();
      flashCell(target.r, target.c);
      showStatus(target.msg);
    }
    return true;
  }

  /* ---------- сохранение открытки (PNG) ---------- */
  function savePostcard(panObj) {
    var img = new Image();
    img.onload = function () {
      var W = 900, H = 990, pad = 40;
      var cv = document.createElement("canvas");
      cv.width = W;
      cv.height = H;
      var ctx = cv.getContext("2d");

      ctx.fillStyle = "#FAF6EB";
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "#DFD3BE";
      ctx.lineWidth = 4;
      ctx.strokeRect(14, 14, W - 28, H - 28);

      var artSize = W - pad * 2;
      ctx.drawImage(img, pad, pad, artSize, artSize);
      ctx.strokeStyle = "rgba(42, 35, 28, 0.18)";
      ctx.lineWidth = 3;
      ctx.strokeRect(pad, pad, artSize, artSize);

      ctx.fillStyle = "#2A231C";
      ctx.textAlign = "center";
      ctx.font = '700 38px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
      ctx.fillText(panObj.title, W / 2, pad + artSize + 64);
      ctx.fillStyle = "#7D6F61";
      ctx.font = '500 22px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
      ctx.fillText("Мозаика", W / 2, pad + artSize + 98);

      var filename = "mozaika-" + panObj.id + ".png";
      var doneFeedback = function () {
        if (!saveCardBtn) return;
        var orig = saveCardBtn.textContent;
        saveCardBtn.textContent = "Открытка сохранена!";
        setTimeout(function () { saveCardBtn.textContent = orig; }, 2200);
      };

      if (cv.toBlob) {
        cv.toBlob(function (blob) {
          if (!blob) return;
          var url = URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = url;
          a.download = filename;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
          doneFeedback();
        }, "image/png");
      } else {
        var a2 = document.createElement("a");
        a2.href = cv.toDataURL("image/png");
        a2.download = filename;
        document.body.appendChild(a2);
        a2.click();
        document.body.removeChild(a2);
        doneFeedback();
      }
    };
    img.src = panObj.art;
  }

  /* ---------- указатель: рисование и жесты ---------- */
  function local(e) {
    var rect = winRect || gridwin.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }
  function hit(e, clampToGrid) {
    var p = local(e);
    var c = Math.floor((p.x - tx - EDGE) / cell), r = Math.floor((p.y - ty - EDGE) / cell);
    if (clampToGrid) return { r: clamp(r, 0, N - 1), c: clamp(c, 0, N - 1) };
    if (r < 0 || c < 0 || r >= N || c >= N) return null;
    return { r: r, c: c };
  }
  function touchCell(r, c) {
    var i = r * N + c;
    if (stroke.seen[i]) return;
    stroke.seen[i] = 1;
    if (norm(cells[i]) !== stroke.from) return;
    cells[i] = stroke.target;
    stroke.count++;
    paint(i);
    if (stroke.target === 1) SOUND.tile();
    else if (stroke.target === 2) SOUND.cross();
    else SOUND.erase();
  }
  var lens = $("lens"), lctx = lens.getContext("2d"), lensCol = null, lensShown = false;
  function lensOn(e, r, c) {
    if (e.pointerType === "mouse" || N < 15) return;
    var cs = getComputedStyle(document.documentElement);
    lensCol = {};
    ["--tile", "--cross", "--surface", "--grout", "--accent"].forEach(function (k) { lensCol[k] = cs.getPropertyValue(k).trim(); });
    var right = e.clientX <= window.innerWidth / 2;
    lens.style.left = right ? "auto" : "8px";
    lens.style.right = right ? "8px" : "auto";
    lens.style.display = "block";
    lensShown = true;
    lensDraw(r, c);
  }
  function lensOff() { if (lensShown) { lens.style.display = "none"; lensShown = false; } }
  function lensDraw(r, c) {
    if (!lensShown) return;
    var K = 3, S = 18, W = (2 * K + 1) * S, i, j;
    lens.width = lens.height = W;
    lctx.fillStyle = lensCol["--surface"]; lctx.fillRect(0, 0, W, W);
    for (i = -K; i <= K; i++) for (j = -K; j <= K; j++) {
      var rr = r + i, cc = c + j, x = (j + K) * S, y = (i + K) * S;
      if (rr < 0 || cc < 0 || rr >= N || cc >= N) { lctx.fillStyle = lensCol["--grout"]; lctx.fillRect(x, y, S, S); continue; }
      var v = cells[rr * N + cc];
      if (v === 1) { lctx.fillStyle = lensCol["--tile"]; lctx.fillRect(x + 1, y + 1, S - 2, S - 2); }
      else if (v === 2 || v === 3) {
        lctx.strokeStyle = lensCol["--cross"]; lctx.lineWidth = 2; lctx.beginPath();
        lctx.moveTo(x + 5, y + 5); lctx.lineTo(x + S - 5, y + S - 5); lctx.moveTo(x + S - 5, y + 5); lctx.lineTo(x + 5, y + S - 5); lctx.stroke();
      }
      lctx.strokeStyle = lensCol["--grout"]; lctx.lineWidth = 1; lctx.strokeRect(x + .5, y + .5, S - 1, S - 1);
    }
    lctx.strokeStyle = lensCol["--accent"]; lctx.lineWidth = 3;
    lctx.strokeRect(K * S + 1.5, K * S + 1.5, S - 3, S - 3);
  }
  function startStroke(e) {
    if (solved) return;
    if (e.pointerType === "mouse" && e.button !== 0 && e.button !== 2) return;
    var h = hit(e, false);
    if (!h) return;
    var tool = mode;
    if (e.pointerType === "mouse" && e.button === 2) tool = mode === "fill" ? "cross" : "fill";
    var val = tool === "fill" ? 1 : 2;
    var from = norm(cells[h.r * N + h.c]);
    stroke = {
      id: e.pointerId, r0: h.r, c0: h.c, lr: h.r, lc: h.c, axis: null,
      x0: e.clientX, y0: e.clientY, touch: e.pointerType !== "mouse",
      from: from, target: from === val ? 0 : val,
      snap: cells.slice(), seen: new Uint8Array(N * N), count: 0
    };
    touchCell(h.r, h.c);
    bands(h.r, h.c);
    showStatus("Строка " + (h.r + 1) + ", столбец " + (h.c + 1));
    lensOn(e, h.r, h.c);
    if (e.pointerType !== "mouse" && navigator.vibrate) { try { navigator.vibrate(8); } catch (err) {} }
  }
  function moveStroke(e) {
    var h = hit(e, true);
    if (!stroke.axis) {
      if (h.r === stroke.r0 && h.c === stroke.c0) return;
      stroke.axis = Math.abs(e.clientX - stroke.x0) >= Math.abs(e.clientY - stroke.y0) ? "row" : "col";
    }
    var r = stroke.axis === "row" ? stroke.r0 : h.r;
    var c = stroke.axis === "col" ? stroke.c0 : h.c;
    var a, b, k;
    if (stroke.axis === "row") {
      a = Math.min(stroke.lc, c); b = Math.max(stroke.lc, c);
      for (k = a; k <= b; k++) touchCell(r, k);
    } else {
      a = Math.min(stroke.lr, r); b = Math.max(stroke.lr, r);
      for (k = a; k <= b; k++) touchCell(k, c);
    }
    stroke.lr = r; stroke.lc = c;
    bands(r, c);
    lensDraw(r, c);
    var len = Math.abs(r - stroke.r0) + Math.abs(c - stroke.c0) + 1;
    showStatus("Строка " + (r + 1) + ", столбец " + (c + 1) + " · длина " + len);
  }
  function endStroke() {
    var s = stroke;
    stroke = null;
    lensOff();
    if (s && s.touch) bands(s.lr, s.lc); else bands(null, null);
    if (!s) return;
    if (s.count > 0) {
      undo.push(s.snap);
      if (undo.length > 200) undo.shift();
      refresh(true);
      save();
    } else {
      showStatus();
    }
  }
  function cancelStroke() {
    if (!stroke) return;
    cells = stroke.snap;
    stroke = null;
    lensOff();
    bands(null, null);
    refresh(false);
  }
  function pinchState() {
    var pts = Array.from(pointers.values());
    var rect = winRect || gridwin.getBoundingClientRect();
    var dx = pts[0].x - pts[1].x, dy = pts[0].y - pts[1].y;
    return {
      dist: Math.max(10, Math.sqrt(dx * dx + dy * dy)),
      mx: (pts[0].x + pts[1].x) / 2 - rect.left,
      my: (pts[0].y + pts[1].y) / 2 - rect.top
    };
  }

  gridwin.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "mouse") e.preventDefault();
    try { gridwin.setPointerCapture(e.pointerId); } catch (err) {}
    winRect = gridwin.getBoundingClientRect();
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1 && !waitAllUp) {
      if (mode === "pan") pan = { id: e.pointerId, x: e.clientX, y: e.clientY };
      else startStroke(e);
    } else if (pointers.size === 2) {
      cancelStroke();
      pan = null;
      var ps = pinchState();
      pinch = { dist: ps.dist, zoom: zoom, base: cell, ux: (ps.mx - tx) / cell, uy: (ps.my - ty) / cell };
      live = zoom;
      waitAllUp = true;
    }
  });
  gridwin.addEventListener("pointermove", function (e) {
    if (pointers.has(e.pointerId)) pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && pointers.size >= 2) {
      var ps = pinchState();
      live = clamp(pinch.zoom * ps.dist / pinch.dist, 1, maxZoom);
      var nc = baseCell * live, sc = nc / pinch.base, cw = N * nc + EDGE;
      tx = clamp(ps.mx - pinch.ux * nc, Math.min(0, visW - cw), 0);
      ty = clamp(ps.my - pinch.uy * nc, Math.min(0, visH - cw), 0);
      grid.style.transform = "translate(" + tx + "px," + ty + "px) scale(" + sc + ")";
      colstrip.style.setProperty("--cell", nc + "px");
      rowstrip.style.setProperty("--cell", nc + "px");
      colstrip.style.transform = "translateX(" + tx + "px)";
      rowstrip.style.transform = "translateY(" + ty + "px)";
      return;
    }
    if (pan && e.pointerId === pan.id) {
      tx += e.clientX - pan.x; ty += e.clientY - pan.y;
      pan.x = e.clientX; pan.y = e.clientY;
      place();
      return;
    }
    if (stroke && e.pointerId === stroke.id) { moveStroke(e); return; }
    if (e.pointerType === "mouse" && !solved && pointers.size === 0 && mode !== "pan") {
      var h = hit(e, false);
      if (h) bands(h.r, h.c); else bands(null, null);
    }
  });
  function up(e) {
    pointers.delete(e.pointerId);
    if (stroke && e.pointerId === stroke.id) {
      if (e.type === "pointercancel") cancelStroke(); else endStroke();
    }
    if (pan && e.pointerId === pan.id) pan = null;
    if (pointers.size < 2 && pinch) { pinch = null; zoom = live; apply(); }
    if (pointers.size === 0) waitAllUp = false;
  }
  gridwin.addEventListener("pointerup", up);
  gridwin.addEventListener("pointercancel", up);
  gridwin.addEventListener("pointerleave", function (e) {
    if (e.pointerType === "mouse" && !stroke) bands(null, null);
  });
  gridwin.addEventListener("wheel", function (e) {
    if (maxZoom <= 1) return;
    e.preventDefault();
    var p = local(e);
    setZoom(zoom * (e.deltaY < 0 ? 1.15 : 1 / 1.15), p.x, p.y);
  }, { passive: false });

  /* ---------- кнопки ---------- */
  function setMode(m) {
    mode = m;
    mFill.setAttribute("aria-pressed", String(m === "fill"));
    mCross.setAttribute("aria-pressed", String(m === "cross"));
    mPan.setAttribute("aria-pressed", String(m === "pan"));
    gridwin.style.cursor = m === "pan" ? "grab" : "";
    bands(null, null);
  }
  mFill.addEventListener("click", function () { setMode("fill"); });
  mCross.addEventListener("click", function () { setMode("cross"); });
  mPan.addEventListener("click", function () { setMode("pan"); });
  if (soundBtn) {
    soundBtn.addEventListener("click", function () {
      SOUND.unlock();
      SOUND.toggle();
      updateSoundBtn();
    });
  }
  if (hintBtn) {
    hintBtn.addEventListener("click", function () {
      if (solved || adBusy) return;
      if (hasFreeHint()) {
        store("hint_used_" + P.id, "1");
        updateHintBtn();
        applyHint();
        return;
      }
      adBusy = true;
      updateHintBtn();
      SDK.showRewarded(
        function () { applyHint(); },
        function () {
          adBusy = false;
          updateHintBtn();
        }
      );
    });
  }
  undoBtn.addEventListener("click", function () {
    if (solved || !undo.length) return;
    cells = undo.pop();
    refresh(false);
    save();
  });
  zoomIn.addEventListener("click", function () { setZoom(zoom * 1.35); });
  zoomOut.addEventListener("click", function () { setZoom(zoom / 1.35); });
  autoChk.addEventListener("change", function () {
    store("auto", autoChk.checked ? "1" : "0");
    refresh(false);
  });
  resetBtn.addEventListener("click", function () {
    var now = Date.now();
    clearTimeout(resetTimer);
    if (now - resetArmed > 3000) {
      resetArmed = now;
      resetBtn.textContent = "Точно стереть?";
      resetTimer = setTimeout(function () {
        resetArmed = 0;
        resetBtn.textContent = "Начать заново";
      }, 3000);
      return;
    }
    resetArmed = 0;
    resetBtn.textContent = "Начать заново";
    store(P.id, null);
    store("done_" + P.id, null);
    store("hint_used_" + P.id, null);
    load(panelIndex, pIndex);
  });
  $("helpBtn").addEventListener("click", function () {
    if (helpDlg.showModal) helpDlg.showModal(); else helpDlg.setAttribute("open", "");
    syncGameplay();
  });

  function nextInPath() {
    var list = curPuzzles(), n = list.length;
    for (var q = 1; q <= n; q++) {
      var i = (pIndex + q) % n;
      if (!isDone(list[i])) return i;
    }
    return (pIndex + 1) % n;
  }

  /* ---------- компактный переключатель и окно картины ---------- */
  function switchViewPanel(idx) {
    var target = (idx + PANELS.length) % PANELS.length;
    if (viewPanelIndex === target) return;
    viewPanelIndex = target;
    panelResetArmed = 0;
    clearTimeout(panelResetTimer);
    $("resetPanelBtn").textContent = "Сбросить картину";
    buildPanel();
  }
  function buildPanelNav() {
    if (!panelNav || !panelSelect) return;
    panelNav.style.display = PANELS.length > 1 ? "" : "none";
    panelSelect.textContent = "";
    PANELS.forEach(function (panObj, idx) {
      var cnt = doneCountOf(panObj), total = panObj.puzzles.length;
      var opt = document.createElement("option");
      opt.value = String(idx);
      opt.textContent = (idx + 1) + "/" + PANELS.length + " · " + panObj.title + (cnt === total ? " ✓" : " (" + cnt + "/" + total + ")");
      if (idx === viewPanelIndex) opt.selected = true;
      panelSelect.appendChild(opt);
    });
    panelSelect.value = String(viewPanelIndex);
  }
  if (prevPanelBtn) {
    prevPanelBtn.addEventListener("click", function () { switchViewPanel(viewPanelIndex - 1); });
  }
  if (nextPanelBtn) {
    nextPanelBtn.addEventListener("click", function () { switchViewPanel(viewPanelIndex + 1); });
  }
  if (panelSelect) {
    panelSelect.addEventListener("change", function () {
      var idx = parseInt(panelSelect.value, 10);
      if (!isNaN(idx)) switchViewPanel(idx);
    });
  }

  function buildPanel() {
    buildPanelNav();
    var panObj = PANELS[viewPanelIndex];
    var list = panObj.puzzles;
    var host = $("panelArt"), count = 0;
    host.textContent = "";
    $("panelTitle").textContent = panObj.title;
    $("panelBanner").textContent = "Картина «" + panObj.title + "» собрана целиком!";
    list.forEach(function (p, i) {
      var done = isDone(p), b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", panObj.title + ", фрагмент " + (i + 1) + (done ? ", собран" : ", не собран"));
      if (done) {
        count++;
        b.style.backgroundImage = 'url("' + panObj.art + '")';
        b.style.backgroundPosition = ((i % 3) * 50) + "% " + (Math.floor(i / 3) * 50) + "%";
        b.title = p.name + " — собран";
        if (viewPanelIndex === justOpenedPanel && i === justOpenedIndex) b.className = "just-opened";
      } else {
        b.className = "locked";
        b.textContent = String(i + 1);
      }
      b.addEventListener("click", function () {
        if (panel.close) panel.close(); else panel.removeAttribute("open");
        load(viewPanelIndex, i);
      });
      host.appendChild(b);
    });
    var complete = count === list.length;
    host.classList.toggle("complete", complete);
    $("panelBanner").classList.toggle("on", complete);
    if (saveCardBtn) saveCardBtn.classList.toggle("on", complete);
    $("panelProgress").textContent = complete
      ? "Открыты все " + list.length + " фрагментов"
      : "Собрано фрагментов: " + count + " из " + list.length;
    $("panelHint").textContent = complete
      ? "Нажмите на любой фрагмент, чтобы переиграть его, или сохраните картину на память."
      : "Нажмите на фрагмент, чтобы открыть его уровень. После решения всех девяти уровней картина соберётся целиком.";
    if (viewPanelIndex === justOpenedPanel) {
      justOpenedPanel = -1;
      justOpenedIndex = -1;
    }
  }
  function openPanel(idx) {
    viewPanelIndex = idx !== undefined ? idx : panelIndex;
    buildPanel();
    if (!panel.open) {
      if (panel.showModal) panel.showModal(); else panel.setAttribute("open", "");
    }
    syncGameplay();
  }
  panelBtn.addEventListener("click", function () { openPanel(panelIndex); });
  if (saveCardBtn) {
    saveCardBtn.addEventListener("click", function () {
      savePostcard(PANELS[viewPanelIndex]);
    });
  }

  var resetPanelBtn = $("resetPanelBtn");
  resetPanelBtn.addEventListener("click", function () {
    var now = Date.now();
    clearTimeout(panelResetTimer);
    if (now - panelResetArmed > 3000) {
      panelResetArmed = now;
      resetPanelBtn.textContent = "Точно сбросить всё?";
      panelResetTimer = setTimeout(function () {
        panelResetArmed = 0;
        resetPanelBtn.textContent = "Сбросить картину";
      }, 3000);
      return;
    }
    panelResetArmed = 0;
    resetPanelBtn.textContent = "Сбросить картину";
    var panObj = PANELS[viewPanelIndex];
    panObj.puzzles.forEach(function (p) {
      store(p.id, null);
      store("done_" + p.id, null);
      store("hint_used_" + p.id, null);
    });
    if (viewPanelIndex === panelIndex) {
      if (panel.close) panel.close(); else panel.removeAttribute("open");
      load(panelIndex, 0);
    } else {
      buildPanel();
    }
  });

  /* ---------- меню уровней текущей картины ---------- */
  function colOf(p, ch) { return p.pal ? p.pal[ch.charCodeAt(0) - 97] : COLORS[ch]; }
  function thumb(p, done, idx) {
    if (!done) {
      var stub = document.createElement("div");
      stub.className = "lv-stub";
      stub.textContent = String(idx + 1);
      return stub;
    }
    var n = p.rows.length, S = Math.max(2, Math.floor(40 / n)), cv = document.createElement("canvas");
    cv.width = cv.height = n * S;
    var x = cv.getContext("2d");
    x.fillStyle = p.bg || "#dce5e9";
    x.fillRect(0, 0, cv.width, cv.height);
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) {
      var ch = p.rows[r][c];
      if (ch !== ".") { x.fillStyle = colOf(p, ch); x.fillRect(c * S, r * S, S, S); }
    }
    return cv;
  }
  function buildMenu() {
    var panObj = curPanel(), list = panObj.puzzles;
    $("menuTitle").textContent = "Уровни · " + panObj.title;
    menuBody.textContent = "";
    var groups = {};
    list.forEach(function (p, i) { (groups[p.rows.length] = groups[p.rows.length] || []).push(i); });
    Object.keys(groups).map(Number).sort(function (a, b) { return a - b; }).forEach(function (n) {
      var done = groups[n].filter(function (i) { return isDone(list[i]); }).length;
      var h = document.createElement("h3");
      h.textContent = n + "×" + n + ": собрано " + done + " из " + groups[n].length;
      menuBody.appendChild(h);
      var g = document.createElement("div");
      g.className = "lvgrid";
      groups[n].forEach(function (i) {
        var p = list[i], d = isDone(p), b = document.createElement("button");
        b.type = "button";
        b.className = "lv" + (i === pIndex ? " cur" : "");
        b.appendChild(thumb(p, d, i));
        var sp = document.createElement("span");
        sp.textContent = (d ? "✓ " : "") + p.name;
        b.appendChild(sp);
        var dl = p.d || 0, dd = document.createElement("span");
        dd.className = "dots";
        dd.textContent = "●".repeat(dl + 1) + "○".repeat(2 - dl);
        dd.title = ["Лёгкий", "Средний", "Сложный"][dl];
        b.appendChild(dd);
        b.addEventListener("click", function () { if (menu.close) menu.close(); else menu.removeAttribute("open"); load(panelIndex, i); });
        g.appendChild(b);
      });
      menuBody.appendChild(g);
    });
  }
  $("lvBtn").addEventListener("click", function () {
    buildMenu();
    if (menu.showModal) menu.showModal(); else menu.setAttribute("open", "");
    syncGameplay();
  });
  var openGalleryBtn = $("openGalleryBtn");
  if (openGalleryBtn) {
    openGalleryBtn.addEventListener("click", function () {
      if (menu.close) menu.close(); else menu.removeAttribute("open");
      openPanel(panelIndex);
    });
  }

  [menu, panel, helpDlg].forEach(function (d) {
    if (d) d.addEventListener("close", syncGameplay);
  });
  document.addEventListener("visibilitychange", syncGameplay);

  var rz;
  function scheduleLayout() {
    clearTimeout(rz);
    rz = setTimeout(layout, 80);
  }
  window.addEventListener("resize", scheduleLayout);
  window.addEventListener("orientationchange", scheduleLayout);
  if (window.visualViewport) window.visualViewport.addEventListener("resize", scheduleLayout);
  if (window.ResizeObserver) {
    var areaObserver = new ResizeObserver(scheduleLayout);
    areaObserver.observe(area);
  }

  SDK.init().then(function () {
    SOUND.init(SDK);
    updateSoundBtn();
    if (store("auto") === "0") autoChk.checked = false;
    var lp = parseInt(store("last_panel"), 10);
    var startPan = lp >= 0 && lp < PANELS.length ? lp : 0;
    var savedLv = store("last_" + PANELS[startPan].id);
    if (savedLv === null && startPan === 0) savedLv = store("last");
    var lv = parseInt(savedLv, 10);
    var maxLv = PANELS[startPan].puzzles.length;
    load(startPan, lv >= 0 && lv < maxLv ? lv : 0);
    SDK.ready();
  });
})();
