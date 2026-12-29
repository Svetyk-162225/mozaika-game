(function (global) {
  "use strict";

  // Обёртка для Яндекс Игр SDK с безопасной заглушкой для GitHub Pages и локального запуска.
  var SAVE_PREFIX = "mozaika-v4-gem:";
  var ysdk = null;
  var player = null;

  function localStore(key, val) {
    try {
      if (val === undefined) return localStorage.getItem(SAVE_PREFIX + key);
      if (val === null) localStorage.removeItem(SAVE_PREFIX + key);
      else localStorage.setItem(SAVE_PREFIX + key, val);
    } catch (e) { /* хранилище недоступно */ }
    return null;
  }

  var SDK = {
    init: function () {
      if (typeof global.YaGames === "undefined") {
        return Promise.resolve({ platform: "web", lang: (navigator.language || "ru").slice(0, 2) });
      }
      return global.YaGames.init().then(function (sdk) {
        ysdk = sdk;
        var lang = (sdk.environment && sdk.environment.i18n && sdk.environment.i18n.lang) || "ru";
        return sdk.getPlayer({ scopes: false }).then(function (p) {
          player = p;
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

    store: localStore,

    showRewarded: function (onReward) {
      if (ysdk && ysdk.adv && ysdk.adv.showRewardedVideo) {
        ysdk.adv.showRewardedVideo({
          callbacks: {
            onRewarded: function () { if (onReward) onReward(); }
          }
        });
        return;
      }
      // Заглушка для тестов вне Яндекс Игр
      if (onReward) onReward();
    },

    showInterstitial: function (onClose) {
      if (ysdk && ysdk.adv && ysdk.adv.showFullscreenAdv) {
        ysdk.adv.showFullscreenAdv({
          callbacks: {
            onClose: function () { if (onClose) onClose(); },
            onError: function () { if (onClose) onClose(); }
          }
        });
        return;
      }
      if (onClose) onClose();
    }
  };

  global.MOZAIKA_SDK = SDK;
})(window);
