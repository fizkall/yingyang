/* Noel Ağacı — herkes kendi ağacını açar, arkadaşları süs + mesaj bırakır, mesajlar 1 Ocak'ta açılır.
   trees/{uid}                     {owner, name, color, topper, createdAt}        herkese açık
   trees/{uid}/ornaments/{id}      {kind, from, at}                               herkese açık (ağaçta görünen süs)
   trees/{uid}/notes/{id}          {kind, from, text, at}                         yalnızca sahibi, 1 Ocak'tan sonra
   Süs ve not aynı kimlikle tek toplu yazmayla eklenir; kurallar ikisinin birlikte yazılmasını şart koşar. */
(function () {
  "use strict";
  var C = window.YY || {};
  var OPEN_AT = Date.UTC(2026, 11, 31, 21, 0, 0);      // 1 Ocak 2027 00:00 (Türkiye)
  var SLOTS_PER_PAGE = 31;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var root = $("#tree-app"); if (!root) return;
  var demo = !window.YYfbReady;
  var params = new URLSearchParams(location.search);
  var TID = params.get("t");

  /* ---------------- Görseller (özgün SVG) ---------------- */
  var COLORS = {
    yesil:  { name: "Klasik yeşil", a: "#1f6b3a", b: "#155230", c: "#0d3a22" },
    gece:   { name: "Gece (Yin)",   a: "#2b2b2b", b: "#1b1b1b", c: "#0d0d0d" },
    kar:    { name: "Kar (Yang)",   a: "#f3e6c8", b: "#e2d2ad", c: "#cbb88f" },
    kirmizi:{ name: "Kırmızı",      a: "#c8221b", b: "#a3170f", c: "#7d0f09" },
    altin:  { name: "Altın",        a: "#d9a93a", b: "#bb8a22", c: "#8f6512" },
    mavi:   { name: "Buz mavisi",   a: "#3f7fa6", b: "#2f6588", c: "#204b68" }
  };
  var TOPPERS = { yildiz: "Yıldız", yinyang: "Yin-Yang", kalp: "Kalp", fiyonk: "Fiyonk" };
  function yy(cx, cy, r) {
    return '<g><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#f3e6c8" stroke="#111" stroke-width="' + (r / 9) + '"/>' +
      '<path d="M' + cx + ' ' + (cy - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + cx + ' ' + (cy + r) + 'A' + (r / 2) + ' ' + (r / 2) + ' 0 0 1 ' + cx + ' ' + cy + 'A' + (r / 2) + ' ' + (r / 2) + ' 0 0 0 ' + cx + ' ' + (cy - r) + 'Z" fill="#111"/>' +
      '<circle cx="' + cx + '" cy="' + (cy - r / 2) + '" r="' + (r / 7) + '" fill="#f3e6c8"/><circle cx="' + cx + '" cy="' + (cy + r / 2) + '" r="' + (r / 7) + '" fill="#111"/></g>';
  }
  function topperSvg(kind, x, y) {
    if (kind === "yinyang") return yy(x, y, 26);
    if (kind === "kalp") return '<path d="M' + x + ' ' + (y + 24) + 'C' + (x - 40) + ' ' + (y - 4) + ' ' + (x - 22) + ' ' + (y - 34) + ' ' + x + ' ' + (y - 14) + 'C' + (x + 22) + ' ' + (y - 34) + ' ' + (x + 40) + ' ' + (y - 4) + ' ' + x + ' ' + (y + 24) + 'Z" fill="#d91b14" stroke="#7d0f09" stroke-width="2.5"/>';
    if (kind === "fiyonk") return '<g fill="#d91b14" stroke="#7d0f09" stroke-width="2.5"><path d="M' + x + ' ' + y + 'L' + (x - 34) + ' ' + (y - 20) + 'L' + (x - 34) + ' ' + (y + 18) + 'Z"/><path d="M' + x + ' ' + y + 'L' + (x + 34) + ' ' + (y - 20) + 'L' + (x + 34) + ' ' + (y + 18) + 'Z"/><path d="M' + (x - 4) + ' ' + (y + 4) + 'L' + (x - 16) + ' ' + (y + 34) + 'M' + (x + 4) + ' ' + (y + 4) + 'L' + (x + 16) + ' ' + (y + 34) + '" fill="none" stroke-width="6" stroke-linecap="round" stroke="#d91b14"/><circle cx="' + x + '" cy="' + y + '" r="8"/></g>';
    var pts = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 13 : 30; pts.push((x + r * Math.cos(a)).toFixed(1) + "," + (y + r * Math.sin(a)).toFixed(1)); }
    return '<polygon points="' + pts.join(" ") + '" fill="#f1c24b" stroke="#a87b12" stroke-width="2.5" stroke-linejoin="round"/>';
  }
  function treeSvg(color, topper, inner) {
    var c = COLORS[color] || COLORS.yesil, light = color === "kar";
    var tiers = [[200, 70, 70, 150], [200, 120, 105, 215], [200, 175, 140, 290], [200, 235, 175, 370]];
    var g = tiers.map(function (t, i) {
      var cx = t[0], top = t[1], hw = t[2], bot = t[3], w = 2 * hw / 7, scal = "";
      for (var k = 0; k < 7; k++) { var x0 = cx + hw - k * w, x1 = x0 - w; scal += "Q" + ((x0 + x1) / 2).toFixed(1) + " " + (bot + 14) + " " + x1.toFixed(1) + " " + bot + " "; }
      return '<path d="M' + cx + ' ' + top + 'L' + (cx + hw) + ' ' + bot + ' ' + scal + 'Z" fill="' + (i % 2 ? c.b : c.a) + '" stroke="' + c.c + '" stroke-width="3" stroke-linejoin="round"/>';
    }).join("");
    var garland = [[120, 190, 285, 168], [100, 262, 300, 238], [80, 338, 322, 312]].map(function (l) {
      return '<path d="M' + l[0] + ' ' + l[1] + 'Q200 ' + (l[1] + 26) + ' ' + l[2] + ' ' + l[3] + '" fill="none" stroke="' + (light ? "#d91b14" : "#f3e6c8") + '" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" opacity=".85"/>';
    }).join("");
    return '<svg class="tree-svg" viewBox="0 0 400 470" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Noel ağacı">' +
      '<ellipse cx="200" cy="420" rx="150" ry="20" fill="#d91b14" opacity=".85"/><rect x="182" y="380" width="36" height="42" rx="5" fill="#5a3a20"/>' +
      g + garland + topperSvg(topper, 200, 62) + (inner || "") + '</svg>';
  }
  var ORN = {
    top:     { n: "Kırmızı top", s: function () { return '<circle cx="32" cy="36" r="20" fill="#d91b14" stroke="#7d0f09" stroke-width="2.5"/><path d="M20 30q12-8 24 0" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>' + cap(); } },
    krem:    { n: "Krem top", s: function () { return '<circle cx="32" cy="36" r="20" fill="#f3e6c8" stroke="#b9a57c" stroke-width="2.5"/><path d="M14 38h36" stroke="#d91b14" stroke-width="4"/>' + cap(); } },
    yinyang: { n: "Yin-Yang", s: function () { return yy(32, 36, 20) + cap(); } },
    yildiz:  { n: "Yıldız", s: function () { var p = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 9 : 22; p.push((32 + r * Math.cos(a)).toFixed(1) + "," + (36 + r * Math.sin(a)).toFixed(1)); } return '<polygon points="' + p.join(" ") + '" fill="#f1c24b" stroke="#a87b12" stroke-width="2"/>'; } },
    can:     { n: "Çan", s: function () { return '<path d="M16 46c4-4 4-20 16-26 12 6 12 22 16 26z" fill="#f1c24b" stroke="#a87b12" stroke-width="2.5"/><circle cx="32" cy="50" r="4" fill="#a87b12"/><path d="M24 16q8-8 16 0" stroke="#d91b14" stroke-width="5" fill="none"/>'; } },
    baston:  { n: "Şeker baston", s: function () { return '<path d="M38 56V26a8 8 0 0 0-16 0" fill="none" stroke="#f3e6c8" stroke-width="8" stroke-linecap="round"/><path d="M38 56V26a8 8 0 0 0-16 0" fill="none" stroke="#d91b14" stroke-width="8" stroke-dasharray="5 6" stroke-linecap="round"/>'; } },
    hediye:  { n: "Hediye", s: function () { return '<rect x="14" y="26" width="36" height="28" rx="3" fill="#1f6b3a" stroke="#0d3a22" stroke-width="2"/><rect x="29" y="26" width="6" height="28" fill="#d91b14"/><rect x="14" y="36" width="36" height="5" fill="#d91b14"/><path d="M32 26c-6-10-14-4-8 0m8 0c6-10 14-4 8 0" stroke="#d91b14" stroke-width="3" fill="none"/>'; } },
    kar:     { n: "Kar tanesi", s: function () { var l = ""; for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; l += '<path d="M32 36L' + (32 + 20 * Math.cos(a)).toFixed(1) + ' ' + (36 + 20 * Math.sin(a)).toFixed(1) + '"/>'; } return '<g stroke="#bfe3f5" stroke-width="3.5" stroke-linecap="round">' + l + '</g><circle cx="32" cy="36" r="4" fill="#fff"/>'; } },
    kalp:    { n: "Kalp", s: function () { return '<path d="M32 54C8 38 14 18 32 30 50 18 56 38 32 54Z" fill="#d91b14" stroke="#7d0f09" stroke-width="2.5"/>'; } },
    ay:      { n: "Hilal", s: function () { return '<path d="M40 16a20 20 0 1 0 0 40 16 16 0 1 1 0-40Z" fill="#f1c24b" stroke="#a87b12" stroke-width="2"/>'; } },
    mektup:  { n: "Mektup", s: function () { return '<rect x="12" y="22" width="40" height="28" rx="3" fill="#f3e6c8" stroke="#b9a57c" stroke-width="2"/><path d="M12 24l20 14 20-14" fill="none" stroke="#b9a57c" stroke-width="2"/><path d="M32 44c-7-5-5-10 0-6 5-4 7 1 0 6z" fill="#d91b14"/>'; } },
    kardan:  { n: "Kardan adam", s: function () { return '<circle cx="32" cy="44" r="13" fill="#fff" stroke="#cfd8dc" stroke-width="2"/><circle cx="32" cy="24" r="9" fill="#fff" stroke="#cfd8dc" stroke-width="2"/><path d="M26 31h12" stroke="#d91b14" stroke-width="4"/><circle cx="29" cy="22" r="1.5"/><circle cx="35" cy="22" r="1.5"/><path d="M32 25l5 2-5 1z" fill="#f08a24"/><rect x="25" y="10" width="14" height="6" fill="#111"/><rect x="22" y="15" width="20" height="3" fill="#111"/>'; } }
  };
  function cap() { return '<rect x="27" y="12" width="10" height="6" rx="1.5" fill="#c9a94a"/><circle cx="32" cy="10" r="3" fill="none" stroke="#c9a94a" stroke-width="1.6"/>'; }
  function ornSvg(kind, size) { var o = ORN[kind] || ORN.top; return '<svg viewBox="0 0 64 64" width="' + (size || 56) + '" height="' + (size || 56) + '" aria-hidden="true">' + o.s() + '</svg>'; }

  // Ağaç üzerinde süs yerleri (tepe bölgesi hariç, üçgen içinde)
  var SLOTS = (function () {
    // Ağacın genişliğine göre satır satır yerleşim (yarı genişlik ≈ (y-70)*0.5)
    var s = [], rows = [[135, 1], [168, 2], [205, 3], [242, 4], [280, 5], [318, 6], [356, 6], [196, 1], [300, 1], [338, 1], [262, 1]];
    rows.forEach(function (r, ri) {
      var hw = Math.max(0, (r[0] - 70) * 0.5 - 18);
      for (var i = 0; i < r[1]; i++) { var t = r[1] === 1 ? 0.5 : i / (r[1] - 1); s.push([Math.round(200 - hw + t * 2 * hw + (ri > 6 ? (ri % 2 ? 34 : -34) : 0)), r[0]]); }
    });
    return s.slice(0, SLOTS_PER_PAGE);
  })();

  /* ---------------- Yardımcılar ---------------- */
  var F = null, me = null, tree = null, orns = [], page = 0, unsub = null;
  function opened() { return Date.now() >= OPEN_AT; }
  function daysLeft() { return Math.max(0, Math.ceil((OPEN_AT - Date.now()) / 864e5)); }
  function toast(msg) { var t = document.createElement("div"); t.className = "t-toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(function () { t.classList.add("on"); }, 10); setTimeout(function () { t.remove(); }, 3200); }
  function shareUrl(id) { return location.origin + location.pathname + "?t=" + encodeURIComponent(id); }
  function ms(t) { return !t ? 0 : t.toMillis ? t.toMillis() : t.seconds ? t.seconds * 1000 : +t || 0; }
  function inApp() { return /Instagram|FBAN|FBAV|FB_IAB|TikTok|Snapchat|Twitter/i.test(navigator.userAgent || ""); }

  // Önizleme (Firebase yokken) için yerel veri
  var DEMO = {
    load: function () { try { return JSON.parse(localStorage.getItem("yy-tree-demo") || "{}"); } catch (e) { return {}; } },
    save: function (d) { try { localStorage.setItem("yy-tree-demo", JSON.stringify(d)); } catch (e) {} }
  };

  /* ---------------- Veri ---------------- */
  function getTree(id) {
    if (demo) { var d = DEMO.load(); return Promise.resolve(d.trees && d.trees[id] ? Object.assign({ id: id }, d.trees[id]) : null); }
    return F.fs.getDoc(F.fs.doc(F.db, "trees", id)).then(function (s) { return s.exists() ? Object.assign({ id: id }, s.data()) : null; });
  }
  function watchOrns(id, cb) {
    if (unsub) unsub();
    if (demo) { var d = DEMO.load(); cb(((d.orns || {})[id] || []).slice()); unsub = null; return; }
    unsub = F.fs.onSnapshot(F.fs.query(F.fs.collection(F.db, "trees", id, "ornaments"), F.fs.orderBy("at", "asc")), function (snap) {
      var l = []; snap.forEach(function (x) { l.push(Object.assign({ id: x.id }, x.data())); }); cb(l);
    }, function () { cb([]); });
  }
  function saveTree(data) {
    if (demo) { var d = DEMO.load(); d.trees = d.trees || {}; d.trees[me.uid] = Object.assign(d.trees[me.uid] || {}, data, { owner: me.uid, createdAt: Date.now() }); DEMO.save(d); return Promise.resolve(); }
    var ref = F.fs.doc(F.db, "trees", me.uid);
    return getTree(me.uid).then(function (ex) {
      if (ex) return F.fs.updateDoc(ref, { name: data.name, color: data.color, topper: data.topper });
      return F.fs.setDoc(ref, { owner: me.uid, name: data.name, color: data.color, topper: data.topper, createdAt: F.fs.serverTimestamp() });
    });
  }
  function sendGift(id, kind, from, text) {
    if (demo) {
      var d = DEMO.load(); d.orns = d.orns || {}; d.notes = d.notes || {}; var oid = "o" + Date.now();
      (d.orns[id] = d.orns[id] || []).push({ id: oid, kind: kind, from: from, at: Date.now() });
      (d.notes[id] = d.notes[id] || {})[oid] = { kind: kind, from: from, text: text, at: Date.now() }; DEMO.save(d); return Promise.resolve();
    }
    var fs = F.fs, col = fs.collection(F.db, "trees", id, "ornaments"), oref = fs.doc(col), nref = fs.doc(F.db, "trees", id, "notes", oref.id);
    var b = fs.writeBatch(F.db);
    b.set(oref, { kind: kind, from: from, at: fs.serverTimestamp() });
    b.set(nref, { kind: kind, from: from, text: text, at: fs.serverTimestamp() });
    return b.commit();
  }
  function getNote(id, oid) {
    if (demo) { var d = DEMO.load(); return Promise.resolve(((d.notes || {})[id] || {})[oid] || null); }
    return F.fs.getDoc(F.fs.doc(F.db, "trees", id, "notes", oid)).then(function (s) { return s.exists() ? s.data() : null; });
  }
  function delGift(id, oid) {
    if (demo) { var d = DEMO.load(); d.orns[id] = (d.orns[id] || []).filter(function (o) { return o.id !== oid; }); if (d.notes && d.notes[id]) delete d.notes[id][oid]; DEMO.save(d); watchOrns(id, function (l) { orns = l; drawTree(); }); return Promise.resolve(); }
    var b = F.fs.writeBatch(F.db); b.delete(F.fs.doc(F.db, "trees", id, "ornaments", oid)); b.delete(F.fs.doc(F.db, "trees", id, "notes", oid)); return b.commit();
  }

  /* ---------------- Görünümler ---------------- */
  function isOwner() { return me && tree && tree.id === me.uid; }
  function drawTree() {
    var pages = Math.max(1, Math.ceil(orns.length / SLOTS_PER_PAGE)); if (page >= pages) page = pages - 1;
    var slice = orns.slice(page * SLOTS_PER_PAGE, page * SLOTS_PER_PAGE + SLOTS_PER_PAGE);
    var inner = slice.map(function (o, i) {
      var p = SLOTS[i];
      return '<g class="orn" data-oid="' + esc(o.id) + '" transform="translate(' + (p[0] - 20) + ' ' + (p[1] - 22) + ')" tabindex="0" role="button" aria-label="' + esc((ORN[o.kind] || ORN.top).n + (o.from ? " · " + o.from : "")) + '">' +
        '<svg viewBox="0 0 64 64" width="40" height="40">' + (ORN[o.kind] || ORN.top).s() + '</svg></g>';
    }).join("");
    var stage = $("#t-stage");
    stage.innerHTML = treeSvg(tree.color, tree.topper, inner) +
      slice.map(function (o, i) { var p = SLOTS[i]; return o.from && slice.length <= 14 ? '<span class="orn-name" style="left:' + (p[0] / 4) + '%;top:' + ((p[1] + 22) / 4.7) + '%">' + esc(o.from) + '</span>' : ""; }).join("") +
      (pages > 1 ? '<div class="t-pages"><button type="button" data-pg="-1" aria-label="Önceki">‹</button><span>' + (page + 1) + ' / ' + pages + '</span><button type="button" data-pg="1" aria-label="Sonraki">›</button></div>' : "");
    $("#t-count").textContent = orns.length;
    $$("[data-pg]", stage).forEach(function (b) { b.onclick = function () { page = Math.min(pages - 1, Math.max(0, page + +b.getAttribute("data-pg"))); drawTree(); }; });
    $$(".orn", stage).forEach(function (g) {
      var open = function () { openOrn(g.getAttribute("data-oid")); };
      g.addEventListener("click", open); g.addEventListener("keydown", function (e) { if (e.key === "Enter") open(); });
    });
  }
  function sheet(html) {
    closeSheet();
    var w = document.createElement("div"); w.className = "t-sheet-wrap"; w.innerHTML = '<div class="t-sheet" role="dialog" aria-modal="true"><button type="button" class="t-x" aria-label="Kapat">×</button>' + html + '</div>';
    document.body.appendChild(w); requestAnimationFrame(function () { w.classList.add("on"); });
    w.addEventListener("click", function (e) { if (e.target === w || e.target.classList.contains("t-x")) closeSheet(); });
    return $(".t-sheet", w);
  }
  function closeSheet() { var w = $(".t-sheet-wrap"); if (w) w.remove(); }
  function lockedCard(o) {
    return '<div class="t-card"><div class="t-card-orn">' + ornSvg(o.kind, 64) + '</div><p class="t-from">Kimden: <b>' + esc(o.from || "Gizli") + '</b></p>' +
      '<div class="t-lock"><p class="t-lock-t">🔒 1 Ocak\'ta açılacak</p><p class="t-left">Kalan gün: <b>' + daysLeft() + '</b></p></div></div>';
  }
  function openOrn(oid) {
    var o = orns.filter(function (x) { return x.id === oid; })[0]; if (!o) return;
    if (!isOwner() || !opened()) { sheet(lockedCard(o) + (isOwner() ? "" : '<p class="muted t-note">Mesajları yalnızca ağacın sahibi okuyabilir.</p>')); return; }
    var sh = sheet('<div class="t-card"><div class="t-card-orn">' + ornSvg(o.kind, 64) + '</div><p class="t-from">Kimden: <b>' + esc(o.from || "Gizli") + '</b></p><div class="t-msg">Yükleniyor…</div></div><button type="button" class="t-del">Bu mesajı sil</button>');
    getNote(tree.id, oid).then(function (n) { $(".t-msg", sh).textContent = n ? n.text : "Mesaj bulunamadı."; }).catch(function () { $(".t-msg", sh).textContent = "Mesaj açılamadı."; });
    $(".t-del", sh).onclick = function () { if (!confirm("Bu mesaj silinsin mi?")) return; delGift(tree.id, oid).then(function () { closeSheet(); toast("Silindi."); }); };
  }

  function viewTree(t) {
    tree = t; page = 0;
    var owner = isOwner();
    root.innerHTML =
      '<div class="t-head"><p class="eyebrow">Noel Ağacı · YVYÇAL\'27</p><h1 class="t-title">' + esc(t.name) + '</h1>' +
      '<p class="t-meta"><span>🎁 <b id="t-count">0</b> mesaj</span><span>' + (opened() ? "Mesajlar açıldı" : "🔒 1 Ocak'ta açılır · " + daysLeft() + " gün") + '</span></p></div>' +
      '<div class="t-stage" id="t-stage"></div>' +
      '<div class="t-actions">' + (owner
        ? '<button type="button" class="btn t-share">Ağacını paylaş <span class="arrow">↗</span></button><button type="button" class="btn ghost t-edit">Düzenle</button>'
        : '<button type="button" class="btn t-gift">Süs + mesaj bırak <span class="arrow">→</span></button><a class="btn ghost" href="agac.html">Kendi ağacını oluştur</a>') + '</div>' +
      (owner ? '<p class="muted t-hint">' + (opened() ? "Süslere dokunarak mesajları oku." : "Linkini paylaş; arkadaşların süs ve mesaj bıraksın. Mesajlar 1 Ocak 2027'de açılır.") + '</p>' : '<p class="muted t-hint">Mesajını yalnızca ağacın sahibi okuyabilir; 1 Ocak\'ta açılır.</p>');
    watchOrns(t.id, function (l) { orns = l; drawTree(); });
    var sh = $(".t-share"); if (sh) sh.onclick = function () { share(t); };
    var ed = $(".t-edit"); if (ed) ed.onclick = function () { wizard(t); };
    var gf = $(".t-gift"); if (gf) gf.onclick = function () { giftFlow(t); };
  }
  function share(t) {
    var url = shareUrl(t.id), txt = "Noel ağacımı süsle, bana bir mesaj bırak! 🎄 " + url;
    if (navigator.share) { navigator.share({ title: t.name, text: "Noel ağacımı süsle, bana bir mesaj bırak! 🎄", url: url }).catch(function () {}); return; }
    var s = sheet('<h2 class="t-h2">Ağacını paylaş</h2><input class="t-input" readonly value="' + esc(url) + '"><div class="t-share-row"><button type="button" class="btn sm t-copy">Linki kopyala</button><a class="btn sm ghost" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(txt) + '">WhatsApp</a></div><p class="muted t-note">Instagram için: linki kopyala, hikâyene "Bağlantı" çıkartmasıyla ekle.</p>');
    $(".t-copy", s).onclick = function () { (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { toast("Link kopyalandı."); }).catch(function () { $(".t-input", s).select(); document.execCommand("copy"); toast("Link kopyalandı."); }); };
  }
  function giftFlow(t) {
    var kinds = Object.keys(ORN), pick = null;
    var s = sheet('<h2 class="t-h2">Bir süs seç</h2><div class="t-orn-grid">' + kinds.map(function (k) { return '<button type="button" class="t-orn" data-k="' + k + '" aria-label="' + esc(ORN[k].n) + '">' + ornSvg(k, 52) + '</button>'; }).join("") + '</div><button type="button" class="btn t-next" disabled>İleri</button>');
    $$(".t-orn", s).forEach(function (b) { b.onclick = function () { $$(".t-orn", s).forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); pick = b.getAttribute("data-k"); $(".t-next", s).disabled = false; }; });
    $(".t-next", s).onclick = function () {
      var f = sheet('<h2 class="t-h2">Mesajını yaz</h2><div class="t-card-orn sm">' + ornSvg(pick, 56) + '</div>' +
        '<label class="t-lbl">Kimden<input class="t-input" id="t-from" maxlength="30" placeholder="Adını yaz…"></label>' +
        '<label class="t-chk"><input type="checkbox" id="t-anon"> Adımı gizle</label>' +
        '<label class="t-lbl">Mesajın<textarea class="t-input" id="t-text" maxlength="500" rows="6" placeholder="Yeni yıl dileklerini yaz…"></textarea></label><p class="muted t-count"><span id="t-len">0</span>/500</p>' +
        '<button type="button" class="btn t-send">Gönder 🎁</button><p class="muted t-note">Mesajını yalnızca ' + esc(t.name) + ' sahibi okuyabilir; 1 Ocak 2027\'de açılır.</p>');
      var tx = $("#t-text", f); tx.oninput = function () { $("#t-len", f).textContent = tx.value.length; };
      $("#t-anon", f).onchange = function (e) { $("#t-from", f).disabled = e.target.checked; };
      $(".t-send", f).onclick = function () {
        var text = tx.value.trim(), from = $("#t-anon", f).checked ? "" : $("#t-from", f).value.trim().slice(0, 30);
        if (text.length < 2) { toast("Bir mesaj yaz."); tx.focus(); return; }
        var b = this; b.disabled = true; b.textContent = "Gönderiliyor…";
        sendGift(t.id, pick, from, text.slice(0, 500)).then(function () {
          if (demo) watchOrns(t.id, function (l) { orns = l; drawTree(); });
          sheet('<div class="t-card"><div class="t-card-orn">' + ornSvg(pick, 72) + '</div><h2 class="t-h2">Süsün ağaçta! 🎄</h2><p class="muted">Mesajın 1 Ocak\'ta açılacak.</p></div><a class="btn" href="agac.html">Sen de kendi ağacını oluştur →</a>');
        }).catch(function (e) { b.disabled = false; b.textContent = "Gönder 🎁"; toast("Gönderilemedi (" + ((e && e.code) || "hata") + ")."); });
      };
    };
  }
  function wizard(existing) {
    var st = { name: existing ? existing.name : "", color: existing ? existing.color : "yesil", topper: existing ? existing.topper : "yildiz" };
    root.innerHTML = '<div class="t-head"><p class="eyebrow">Noel Ağacı · YVYÇAL\'27</p><h1 class="t-title">' + (existing ? "Ağacını düzenle" : "Ağacını oluştur") + '</h1><p class="muted">Arkadaşların ağacına süs ve mesaj bırakır; mesajlar <b>1 Ocak 2027</b>\'de açılır.</p></div>' +
      '<div class="t-wiz"><div class="t-preview" id="t-prev"></div><div class="t-opts">' +
      '<label class="t-lbl">Ağacının adı<input class="t-input" id="t-name" maxlength="30" placeholder="Ör. Ayşe\'nin Ağacı" value="' + esc(st.name) + '"></label>' +
      '<p class="t-lbl">Renk</p><div class="t-swatches">' + Object.keys(COLORS).map(function (k) { return '<button type="button" class="t-sw" data-c="' + k + '" style="--c:' + COLORS[k].a + '" aria-label="' + esc(COLORS[k].name) + '" title="' + esc(COLORS[k].name) + '"></button>'; }).join("") + '</div>' +
      '<p class="t-lbl">Tepe süsü</p><div class="t-toppers">' + Object.keys(TOPPERS).map(function (k) { return '<button type="button" class="t-tp" data-t="' + k + '"><svg viewBox="160 22 80 80" width="44" height="44">' + topperSvg(k, 200, 62) + '</svg><span>' + esc(TOPPERS[k]) + '</span></button>'; }).join("") + '</div>' +
      '<button type="button" class="btn t-save">' + (existing ? "Kaydet" : "Ağacımı oluştur 🎄") + '</button></div></div>';
    function prev() {
      $("#t-prev").innerHTML = treeSvg(st.color, st.topper, "");
      $$(".t-sw").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-c") === st.color); });
      $$(".t-tp").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-t") === st.topper); });
    }
    $$(".t-sw").forEach(function (b) { b.onclick = function () { st.color = b.getAttribute("data-c"); prev(); }; });
    $$(".t-tp").forEach(function (b) { b.onclick = function () { st.topper = b.getAttribute("data-t"); prev(); }; });
    prev();
    $(".t-save").onclick = function () {
      st.name = $("#t-name").value.trim().slice(0, 30);
      if (st.name.length < 2) { toast("Ağacına bir isim ver."); $("#t-name").focus(); return; }
      var b = this; b.disabled = true;
      saveTree(st).then(function () { return getTree(me.uid); }).then(function (t) { viewTree(t); if (!existing) share(t); })
        .catch(function (e) { b.disabled = false; toast("Kaydedilemedi (" + ((e && e.code) || "hata") + ")."); });
    };
  }
  function loginView() {
    root.innerHTML = '<div class="t-head"><p class="eyebrow">Noel Ağacı · YVYÇAL\'27</p><h1 class="t-title">Kendi Noel ağacını oluştur</h1>' +
      '<p class="muted">Ağacını aç, linkini paylaş; arkadaşların süs ve mesaj bıraksın. Mesajlar <b>1 Ocak 2027</b>\'de açılır.</p></div>' +
      '<div class="t-preview solo">' + treeSvg("yesil", "yinyang", "") + '</div>' +
      '<div class="t-actions"><button type="button" class="btn t-login">Google ile giriş yap ve oluştur</button></div>' +
      (inApp() ? '<p class="muted t-hint">Instagram içinden Google ile giriş çalışmaz: sağ üstteki <b>•••</b> menüsünden <b>“Tarayıcıda aç”</b> seç.</p>' : "");
    $(".t-login").onclick = function () {
      if (demo) { me = { uid: "demo-me", displayName: "Önizleme" }; start(); return; }
      var pr = new F.au.GoogleAuthProvider();
      F.au.signInWithPopup(F.auth, pr).catch(function (e) { if (e && /popup/.test(e.code || "")) return F.au.signInWithRedirect(F.auth, pr); toast("Giriş yapılamadı (" + ((e && e.code) || "hata") + ")."); });
    };
  }
  function notFound() {
    root.innerHTML = '<div class="t-head"><h1 class="t-title">Ağaç bulunamadı</h1><p class="muted">Link hatalı olabilir ya da ağaç silinmiş.</p></div><div class="t-actions"><a class="btn" href="agac.html">Kendi ağacını oluştur</a></div>';
  }

  function start() {
    if (TID) { getTree(TID).then(function (t) { if (t) viewTree(t); else notFound(); }).catch(notFound); return; }
    if (!me) { loginView(); return; }
    getTree(me.uid).then(function (t) { if (t) viewTree(t); else wizard(null); }).catch(function () { wizard(null); });
  }

  root.innerHTML = '<p class="muted" style="text-align:center;padding:60px 0">Yükleniyor…</p>';
  if (demo) { var dd = DEMO.load(); me = dd.me || null; if (!me && !TID) { /* önizlemede giriş butonuyla */ } start(); return; }
  YYfb().then(function (f) {
    F = f; var first = true;
    F.au.getRedirectResult(F.auth).catch(function () {});
    F.au.onAuthStateChanged(F.auth, function (u) { me = u; if (first || !TID) start(); first = false; });
  }).catch(function () { root.innerHTML = '<p class="muted">Bağlantı kurulamadı, sayfayı yenile.</p>'; });
})();
