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

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const d = JSON.parse(e.postData.contents);
    if (d.website) return out({ ok: true }); // bot
    if (!d.formType || !d.name || !d.email || !Array.isArray(d.rows)) return out({ ok: false, error: "Eksik veri gönderildi." });

    const ss = SpreadsheetApp.getActiveSpreadsheet();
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
    const all = getSheet(ss, "Tüm Başvurular");
    ensureHeader(all, ["Zaman", "Başvuru No", "Tür", "Komite", "Ad Soyad", "E-posta", "Telefon", "Durum"]);
    all.appendRow([when, d.ref, d.formType === "moderator" ? "Moderatör" : "AKAS", d.committee || "", d.name, d.email, d.phone, "Yeni"].map(safe));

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
function safe(v) { v = v == null ? "" : String(v); return /^[=+\-@]/.test(v) ? "'" + v : v; } // formül enjeksiyonu engeli
function esc(s) { return String(s || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
