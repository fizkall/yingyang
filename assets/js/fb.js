/* Firebase yükleyici — Auth + Firestore (gstatic CDN, npm gerekmez). */
(function () {
  "use strict";
  var cfg = ((window.YY || {}).auth || {}).firebase || {};
  var SDK = "https://www.gstatic.com/firebasejs/10.12.2/";
  var p = null;
  window.YYfbReady = !!cfg.apiKey;
  window.YYfb = function () {
    if (!cfg.apiKey) return Promise.reject(new Error("firebase-config-missing"));
    if (p) return p;
    p = Promise.all([import(SDK + "firebase-app.js"), import(SDK + "firebase-auth.js"), import(SDK + "firebase-firestore.js")]).then(function (m) {
      var app = m[0].initializeApp(cfg), auth = m[1].getAuth(app);
      auth.languageCode = "tr";
      return { app: app, auth: auth, au: m[1], db: m[2].getFirestore(app), fs: m[2] };
    });
    return p;
  };
})();
