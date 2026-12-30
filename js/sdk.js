(function (global) {
  "use strict";

  // Обёртка для Яндекс Игр SDK с облачными сохранениями и заглушкой для GitHub Pages.
  var SAVE_PREFIX = "mozaika-v4-gem:";
  var ysdk = null;
  var player = null;
  var cloudCache = {};
  var syncTimer = null;
  var gameplayActive = false;

  function loadLocalCache() {
    cloudCache = {};
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(SAVE_PREFIX) === 0) {
          cloudCache[k.slice(SAVE_PREFIX.length)] = localStorage.getItem(k);
        }
      }
    } catch (e) { /* хранилище недоступно */ }
  }

  function flushCloud(immediate) {
    if (!player || !player.setData) return;
    clearTimeout(syncTimer);
    var send = function () {
      try {
        player.setData(cloudCache, Boolean(immediate)).catch(function () {});
      } catch (e) {}
    };
    if (immediate) send();
    else syncTimer = setTimeout(send, 1500);
  }

  function localStore(key, val) {
    try {
      if (val === undefined) return localStorage.getItem(SAVE_PREFIX + key);
      if (val === null) {
        localStorage.removeItem(SAVE_PREFIX + key);
        delete cloudCache[key];
      } else {
        var str = String(val);
        localStorage.setItem(SAVE_PREFIX + key, str);
        cloudCache[key] = str;
      }
      flushCloud(key.indexOf("done_") === 0);
    } catch (e) { /* хранилище недоступно */ }
    return null;
  }

  function mergeCloudData(remote) {
    if (!remote || typeof remote !== "object") return;
    var dirty = false;
    Object.keys(remote).forEach(function (k) {
      var rv = remote[k];
      if (rv === undefined || rv === null) return;
      var rs = String(rv);
      var lv = cloudCache[k];
      if (k.indexOf("done_") === 0) {
        if (rs === "1" && lv !== "1") {
          cloudCache[k] = "1";
          try { localStorage.setItem(SAVE_PREFIX + k, "1"); } catch (e) {}
        } else if (lv === "1" && rs !== "1") {
          dirty = true;
        }
      } else if (lv === undefined) {
        cloudCache[k] = rs;
        try { localStorage.setItem(SAVE_PREFIX + k, rs); } catch (e) {}
      }
    });
    if (dirty) flushCloud(true);
  }

  function callGameplay(method) {
    if (ysdk && ysdk.features && ysdk.features.GameplayAPI && ysdk.features.GameplayAPI[method]) {
      try { ysdk.features.GameplayAPI[method](); } catch (e) {}
    }
  }

  function setAdAudioMute(flag) {
    if (global.MOZAIKA_SOUND && global.MOZAIKA_SOUND.setAdMuted) {
      global.MOZAIKA_SOUND.setAdMuted(flag);
    }
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) flushCloud(true);
  });

  var SDK = {
    init: function () {
      loadLocalCache();
      if (typeof global.YaGames === "undefined") {
        return Promise.resolve({ platform: "web", lang: (navigator.language || "ru").slice(0, 2) });
      }
      return global.YaGames.init().then(function (sdk) {
        ysdk = sdk;
        var lang = (sdk.environment && sdk.environment.i18n && sdk.environment.i18n.lang) || "ru";
        return sdk.getPlayer({ scopes: false }).then(function (p) {
          player = p;
          if (player && player.getData) {
            return player.getData().then(function (data) {
              mergeCloudData(data);
              return { platform: "yandex", lang: lang };
            }).catch(function () {
              return { platform: "yandex", lang: lang };
            });
          }
          return { platform: "yandex", lang: lang };
        }).catch(function () {
          return { platform: "yandex", lang: lang };
        });
      }).catch(function () {
        return { platform: "web", lang: "ru" };
      });
    },

    ready: function () {
      if (ysdk && ysdk.features && ysdk.features.LoadingAPI) {
        try { ysdk.features.LoadingAPI.ready(); } catch (e) {}
      }
    },

    gameplayStart: function () {
      if (gameplayActive) return;
      gameplayActive = true;
      callGameplay("start");
    },

    gameplayStop: function () {
      if (!gameplayActive) return;
      gameplayActive = false;
      callGameplay("stop");
    },

    store: localStore,

    showRewarded: function (onReward, onClose) {
      if (ysdk && ysdk.adv && ysdk.adv.showRewardedVideo) {
        var rewarded = false;
        ysdk.adv.showRewardedVideo({
          callbacks: {
            onOpen: function () {
              setAdAudioMute(true);
              if (gameplayActive) callGameplay("stop");
            },
            onRewarded: function () {
              rewarded = true;
              if (onReward) onReward();
            },
            onClose: function () {
              setAdAudioMute(false);
              if (gameplayActive) callGameplay("start");
              if (onClose) onClose(rewarded);
            },
            onError: function () {
              setAdAudioMute(false);
              if (gameplayActive) callGameplay("start");
              if (onClose) onClose(false);
            }
          }
        });
        return;
      }
      // Заглушка для тестов вне Яндекс Игр
      if (onReward) onReward();
      if (onClose) onClose(true);
    },

    showInterstitial: function (onClose) {
      if (ysdk && ysdk.adv && ysdk.adv.showFullscreenAdv) {
        ysdk.adv.showFullscreenAdv({
          callbacks: {
            onOpen: function () {
              setAdAudioMute(true);
              if (gameplayActive) callGameplay("stop");
            },
            onClose: function () {
              setAdAudioMute(false);
              if (gameplayActive) callGameplay("start");
              if (onClose) onClose();
            },
            onError: function () {
              setAdAudioMute(false);
              if (gameplayActive) callGameplay("start");
              if (onClose) onClose();
            }
          }
        });
        return;
      }
      if (onClose) onClose();
    }
  };

  global.MOZAIKA_SDK = SDK;
})(window);
