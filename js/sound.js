(function (global) {
  "use strict";

  var ctx = null;
  var muted = false;
  var adMuted = false;
  var hiddenMuted = Boolean(document.hidden);
  var sdkRef = null;
  var lastTickAt = 0;

  function ensureCtx() {
    if (ctx) return ctx;
    var AC = global.AudioContext || global.webkitAudioContext;
    if (!AC) return null;
    try {
      ctx = new AC();
    } catch (e) {
      ctx = null;
    }
    return ctx;
  }

  function canPlay() {
    return !muted && !adMuted && !hiddenMuted;
  }

  function syncSuspend() {
    if (!ctx) return;
    try {
      if (canPlay()) {
        if (ctx.state === "suspended") ctx.resume().catch(function () {});
      } else {
        if (ctx.state === "running") ctx.suspend().catch(function () {});
      }
    } catch (e) {}
  }

  function tone(freq, freqEnd, dur, vol, type, delay) {
    if (!canPlay()) return;
    var ac = ensureCtx();
    if (!ac) return;
    if (ac.state === "suspended") {
      try { ac.resume().catch(function () {}); } catch (e) {}
    }
    var now = ac.currentTime + (delay || 0);
    var osc = ac.createOscillator();
    var gain = ac.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd && freqEnd !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + dur);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + Math.min(0.008, dur * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function throttleTick() {
    var now = Date.now();
    if (now - lastTickAt < 45) return false;
    lastTickAt = now;
    return true;
  }

  document.addEventListener("visibilitychange", function () {
    hiddenMuted = Boolean(document.hidden);
    syncSuspend();
  });
  global.addEventListener("pagehide", function () {
    hiddenMuted = true;
    syncSuspend();
  });
  global.addEventListener("pageshow", function () {
    hiddenMuted = Boolean(document.hidden);
    syncSuspend();
  });

  var SOUND = {
    init: function (sdk) {
      sdkRef = sdk || null;
      if (sdkRef && sdkRef.store("sound") === "0") muted = true;
    },

    unlock: function () {
      var ac = ensureCtx();
      if (ac && ac.state === "suspended" && canPlay()) {
        try { ac.resume().catch(function () {}); } catch (e) {}
      }
    },

    isMuted: function () {
      return muted;
    },

    setMuted: function (flag) {
      muted = Boolean(flag);
      if (sdkRef) sdkRef.store("sound", muted ? "0" : "1");
      syncSuspend();
    },

    toggle: function () {
      this.setMuted(!muted);
      if (!muted) this.tile();
      return !muted;
    },

    setAdMuted: function (flag) {
      adMuted = Boolean(flag);
      syncSuspend();
    },

    // Мягкий «керамический» щелчок укладки плитки
    tile: function () {
      if (!throttleTick()) return;
      tone(540, 320, 0.048, 0.14, "triangle", 0);
      tone(1180, 820, 0.018, 0.05, "sine", 0);
    },

    // Тихий звук крестика
    cross: function () {
      if (!throttleTick()) return;
      tone(280, 195, 0.032, 0.08, "sine", 0);
    },

    // Очень мягкий звук стирания
    erase: function () {
      if (!throttleTick()) return;
      tone(340, 210, 0.028, 0.05, "sine", 0);
    },

    // Приятный двойной тон при закрытии ряда или столбца
    lineDone: function () {
      tone(523.25, 523.25, 0.11, 0.09, "sine", 0);
      tone(659.25, 659.25, 0.16, 0.1, "sine", 0.065);
    },

    // Мягкий отклик подсказки
    hint: function () {
      tone(587.33, 587.33, 0.1, 0.09, "sine", 0);
      tone(880, 880, 0.18, 0.1, "sine", 0.07);
    },

    // Тёплый аккорд при решении уровня
    win: function () {
      var notes = [523.25, 659.25, 783.99, 1046.5];
      for (var i = 0; i < notes.length; i++) {
        tone(notes[i], notes[i], 0.28, 0.11, "triangle", i * 0.085);
      }
    },

    // Торжественное звучание при сборке всей картины 3×3
    panelWin: function () {
      var seq = [
        [523.25, 0], [659.25, 0.07], [783.99, 0.14],
        [698.46, 0.24], [880.0, 0.31],
        [783.99, 0.42], [1046.5, 0.5]
      ];
      for (var i = 0; i < seq.length; i++) {
        tone(seq[i][0], seq[i][0], 0.36, 0.12, "triangle", seq[i][1]);
      }
    }
  };

  global.MOZAIKA_SOUND = SOUND;
})(window);
