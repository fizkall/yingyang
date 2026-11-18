/**
 * Yin ve Yang Çalıştayı 2027 — Akademi başvuru alıcısı (Google Apps Script)
 * Kurulum: README.md → "Başvuruları Google Sheets'e bağlama"
 *
 * Her moderatör başvurusu kendi komitesinin sayfasına düşer
 * ("Moderatör · Kriminoloji" gibi). AKAS başvuruları "AKAS" sayfasına,
 * hepsinin özeti "Tüm Başvurular" sayfasına yazılır.
 */
const ADMIN_EMAIL = "";          // Yeni başvuru bildirimi gidecek adres (boşsa gönderilmez)
const SEND_CONFIRMATION = true;  // Başvuru sahibine otomatik onay e-postası
const EVENT_NAME = "Yin ve Yang Çalıştayı 2027";
// ADMIN ŞİFRESİ. Bu kod yalnızca Google sunucusunda çalışır, ziyaretçiler göremez.
// İsterseniz Proje Ayarları (⚙) → Komut dosyası özellikleri → "ADMIN_PASSWORD" ile
// buradakini ezebilirsiniz (özellik tanımlıysa o kullanılır).
const ADMIN_PASSWORD = "y1i2yang34";
// FIREBASE GİRİŞ DOĞRULAMASI: config.js'deki auth.firebase.apiKey ile aynı değeri yazın.
// Doluysa her başvuruda Firebase oturumu Google sunucusunda doğrulanır ve
// her hesap her başvuru türü (Moderatör / AKAS) için yalnızca bir kez başvurabilir.
const FIREBASE_API_KEY = "";
const REQUIRE_EMAIL_VERIFIED = true; // config.js → requireEmailVerification ile aynı olmalı

const STATUSES = ["Yeni", "İnceleniyor", "Kısa liste", "Kabul", "Ret"];
const SUMMARY = "Tüm Başvurular";
const SUMMARY_HEADER = ["Zaman", "Başvuru No", "Tür", "Komite", "Ad Soyad", "E-posta", "Telefon", "Durum", "Puan", "Admin Notu", "Hesap UID", "Giriş yöntemi"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const d = JSON.parse(e.postData.contents);
    if (d.action) return handleAdmin(d);
    if (d.website) return out({ ok: true }); // bot
    if (!d.formType || !d.name || !d.email || !Array.isArray(d.rows)) return out({ ok: false, error: "Eksik veri gönderildi." });

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let account = null;
    if (FIREBASE_API_KEY) {
      account = verifyFirebase(d.idToken);
      if (!account) return out({ ok: false, error: "Oturumun doğrulanamadı. Çıkış yapıp tekrar giriş yap." });
      const isPw = (account.providerUserInfo || []).every(p => p.providerId === "password");
      if (REQUIRE_EMAIL_VERIFIED && isPw && !account.emailVerified) return out({ ok: false, error: "Başvurmadan önce e-posta adresini doğrulamalısın." });
      d.email = account.email; // e-posta, doğrulanmış hesaptan alınır
      d.rows.forEach(r => { if (r[0] === "E-posta") r[1] = account.email; });
      if (alreadyApplied(ss, account.localId, d.formType)) {
        return out({ ok: false, error: "Bu hesapla zaten bir " + (d.formType === "moderator" ? "moderatör" : "AKAS") + " başvurusu yapılmış. Değişiklik için " + "bize e-posta ile ulaş." });
      }
    }
    const tz = ss.getSpreadsheetTimeZone() || "Europe/Istanbul";
    const when = Utilities.formatDate(new Date(), tz, "dd.MM.yyyy HH:mm:ss");
    const sheetName = d.formType === "moderator" ? ("Moderatör · " + (d.committee || "Komitesiz")) : "AKAS";

    // Başvuru detay sayfası (dinamik sütunlar)
    const sh = getSheet(ss, sheetName);
    const labels = ["Zaman", "Başvuru No"].concat(d.rows.map(r => String(r[0])));
    const header = ensureHeader(sh, labels);
    const map = {}; d.rows.forEach(r => map[String(r[0])] = r[1]);
    map["Zaman"] = when; map["Başvuru No"] = d.ref;
    sh.appendRow(header.map(h => safe(map[h] !== undefined ? map[h] : "")));

    // Özet sayfası
    const all = getSheet(ss, SUMMARY);
    ensureHeader(all, SUMMARY_HEADER);
    all.appendRow([when, d.ref, d.formType === "moderator" ? "Moderatör" : "AKAS", d.committee || "", d.name, d.email, d.phone, "Yeni", "", "",
      account ? account.localId : "", account ? ((account.providerUserInfo || []).map(p => p.providerId).join(", ") || "password") : ""].map(safe));

    if (SEND_CONFIRMATION) {
      try {
        MailApp.sendEmail({
          to: d.email,
          subject: EVENT_NAME + " · Başvurun alındı (" + d.ref + ")",
          htmlBody: "<p>Merhaba " + esc(d.name) + ",</p><p><b>" + esc(d.formTitle || "Akademi") + "</b> başvurunu aldık." +
            (d.committee ? " Komite tercihin: <b>" + esc(d.committee) + "</b>." : "") +
            "</p><p>Başvuru numaran: <b>" + esc(d.ref) + "</b></p><p>Akademi kurulumuz başvuruları değerlendirdikten sonra seninle bu adres üzerinden iletişime geçecek.</p><p>Sevgiler,<br>" + EVENT_NAME + " Akademi</p>"
        });
      } catch (err) { console.warn(err); }
    }
    if (ADMIN_EMAIL) {
      try { MailApp.sendEmail(ADMIN_EMAIL, "Yeni başvuru: " + sheetName + " · " + d.name, d.name + " (" + d.email + ") — " + d.ref + "\n" + ss.getUrl()); } catch (err) { console.warn(err); }
    }
    return out({ ok: true, ref: d.ref });
  } catch (err) {
    console.error(err);
    return out({ ok: false, error: "Sunucu hatası, lütfen tekrar dene." });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

/* ---------------- Firebase ---------------- */
function verifyFirebase(idToken) {
  if (!idToken) return null;
  try {
    const r = UrlFetchApp.fetch("https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + encodeURIComponent(FIREBASE_API_KEY),
      { method: "post", contentType: "application/json", payload: JSON.stringify({ idToken: idToken }), muteHttpExceptions: true });
    if (r.getResponseCode() !== 200) return null;
    const users = JSON.parse(r.getContentText()).users;
    return users && users[0] ? users[0] : null;
  } catch (e) { console.warn(e); return null; }
}
function alreadyApplied(ss, uid, formType) {
  const sh = ss.getSheetByName(SUMMARY); if (!sh || sh.getLastRow() < 2) return false;
  const header = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(String);
  const iu = header.indexOf("Hesap UID"), it = header.indexOf("Tür"); if (iu < 0) return false;
  const want = formType === "moderator" ? "Moderatör" : "AKAS";
  return sh.getRange(2, 1, sh.getLastRow() - 1, header.length).getValues().some(r => String(r[iu]) === uid && String(r[it]) === want);
}

/* ---------------- Admin paneli API ---------------- */
function handleAdmin(d) {
  const pw = PropertiesService.getScriptProperties().getProperty("ADMIN_PASSWORD") || ADMIN_PASSWORD;
  if (!pw) return out({ ok: false, error: "Sunucuda admin şifresi tanımlı değil." });
  if (String(d.password || "") !== pw) { Utilities.sleep(1200); return out({ ok: false, auth: false, error: "Şifre hatalı." }); }
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (d.action === "login") return out({ ok: true });
  if (d.action === "list") return out({ ok: true, sheetUrl: ss.getUrl(), items: listAll(ss) });
  if (d.action === "update") return out(updateItem(ss, d));
  return out({ ok: false, error: "Bilinmeyen işlem." });
}
function summaryMap(ss) {
  const sh = getSheet(ss, SUMMARY); const header = ensureHeader(sh, SUMMARY_HEADER);
  const vals = sh.getDataRange().getDisplayValues(); const ix = n => header.indexOf(n); const map = {};
  for (let r = 1; r < vals.length; r++) {
    const ref = vals[r][ix("Başvuru No")]; if (!ref) continue;
    map[ref] = { row: r + 1, status: vals[r][ix("Durum")] || "Yeni", score: vals[r][ix("Puan")] || "", note: vals[r][ix("Admin Notu")] || "" };
  }
  return { sh: sh, header: header, map: map };
}
function listAll(ss) {
  const sm = summaryMap(ss).map, items = [];
  ss.getSheets().forEach(sh => {
    const name = sh.getName(); const isMod = name.indexOf("Moderatör · ") === 0;
    if (!isMod && name !== "AKAS") return;
    const vals = sh.getDataRange().getDisplayValues(); if (vals.length < 2) return;
    const h = vals[0];
    for (let r = 1; r < vals.length; r++) {
      const row = vals[r], ref = row[h.indexOf("Başvuru No")]; if (!ref) continue;
      const fields = []; h.forEach((lab, i) => { if (lab !== "Zaman" && lab !== "Başvuru No" && row[i] !== "") fields.push([lab, row[i]]); });
      const s = sm[ref] || {};
      items.push({ ref: ref, type: isMod ? "moderator" : "akas", committee: isMod ? name.replace("Moderatör · ", "") : "", when: row[h.indexOf("Zaman")],
        status: s.status || "Yeni", score: s.score || "", note: s.note || "", fields: fields });
    }
  });
  return items;
}
function updateItem(ss, d) {
  const lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    const s = summaryMap(ss), it = s.map[d.ref]; if (!it) return { ok: false, error: "Başvuru bulunamadı." };
    const set = (col, v) => s.sh.getRange(it.row, s.header.indexOf(col) + 1).setValue(safe(v));
    if (d.status !== undefined) { if (STATUSES.indexOf(d.status) === -1) return { ok: false, error: "Geçersiz durum." }; set("Durum", d.status); }
    if (d.score !== undefined) set("Puan", d.score);
    if (d.note !== undefined) set("Admin Notu", String(d.note).slice(0, 2000));
    return { ok: true };
  } finally { lock.releaseLock(); }
}

function doGet() { return out({ ok: true, service: EVENT_NAME + " başvuru alıcısı çalışıyor." }); }

function getSheet(ss, name) {
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); }
  return sh;
}
/** Başlık satırını oluşturur, eksik sütunları sona ekler, güncel başlığı döndürür. */
function ensureHeader(sh, labels) {
  const last = sh.getLastColumn();
  let header = last ? sh.getRange(1, 1, 1, last).getValues()[0].map(String).filter(Boolean) : [];
  const missing = labels.filter(l => header.indexOf(l) === -1);
  if (missing.length) {
    sh.getRange(1, header.length + 1, 1, missing.length).setValues([missing]);
    header = header.concat(missing);
    sh.getRange(1, 1, 1, header.length).setFontWeight("bold").setBackground("#111111").setFontColor("#ffffff").setWrap(true);
    sh.setFrozenRows(1);
  }
  return header;
}
// formül enjeksiyonu engeli + telefon/numaraların sayıya dönüşüp baştaki 0'ı kaybetmesini önler
function safe(v) { v = v == null ? "" : String(v); return (/^[=+\-@]/.test(v) || /^0\d/.test(v) || /^\d[\d\s]{6,}$/.test(v)) ? "'" + v : v; }
function esc(s) { return String(s || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
