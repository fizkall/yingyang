/* Panel mail kutusu — Vercel sunucu fonksiyonu (/api/mail)
 *
 * info@yvycal.online kutusunu (Hostinger IMAP/SMTP) panelde okumak ve yanıtlamak için.
 * Şifre yalnızca Vercel ortam değişkeninde durur; tarayıcıya hiç gitmez.
 *
 * Vercel → Settings → Environment Variables:
 *   MAIL_USER    info@yvycal.online
 *   MAIL_PASS    kutunun şifresi
 *   MAIL_ADMINS  (isteğe bağlı) erişebilecek ek e-postalar, virgülle. Süper yetkili, GK ve Organizasyon departmanı her zaman erişir.
 *   MAIL_IMAP_HOST / MAIL_SMTP_HOST (isteğe bağlı; varsayılan imap.hostinger.com / smtp.hostinger.com)
 *
 * Erişim: tarayıcı Firebase kimlik jetonunu gönderir; e-posta jetondan doğrulanır,
 * rol Firestore'dan o kişinin kendi jetonuyla okunur (kurallar geçerli).
 */
const { ImapFlow } = require("imapflow");
const { simpleParser } = require("mailparser");
const nodemailer = require("nodemailer");

const API_KEY = "AIzaSyBGtSXgvQ-k8zWPA3tUlpXtmFdnTe7-rew"; // Firebase web anahtarı (zaten herkese açık)
const PROJECT = "yingyang-eb49b";
const SUPERS = ["fizkall34en@gmail.com"];

async function whoIs(token) {
  const r = await fetch("https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + API_KEY, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ idToken: token })
  });
  if (!r.ok) return null;
  const d = await r.json(); const u = d.users && d.users[0];
  return u && u.email ? String(u.email).toLowerCase() : null;
}
async function allowed(email, token) {
  const extra = String(process.env.MAIL_ADMINS || "").toLowerCase().split(",").map((s) => s.trim()).filter(Boolean);
  if (SUPERS.includes(email) || extra.includes(email)) return true;
  const r = await fetch("https://firestore.googleapis.com/v1/projects/" + PROJECT + "/databases/(default)/documents/roles/" + encodeURIComponent(email),
    { headers: { Authorization: "Bearer " + token } });
  if (!r.ok) return false;
  const d = await r.json();
  const f = d.fields || {}, role = f.role && f.role.stringValue, dept = f.dept && f.dept.stringValue;
  // GK + Organizasyon departmanındaki herkes (başkan ve üyeler)
  return role === "GK" || (dept === "Organizasyon" && (role === "KAPTAN" || role === "YETKILI"));
}

function imapClient() {
  return new ImapFlow({
    host: process.env.MAIL_IMAP_HOST || "imap.hostinger.com", port: 993, secure: true,
    auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS }, logger: false
  });
}
async function boxPath(client, which) {
  if (which !== "sent") return "INBOX";
  const list = await client.list();
  const s = list.find((b) => b.specialUse === "\\Sent") || list.find((b) => /sent|gönderil/i.test(b.name));
  return s ? s.path : "INBOX.Sent";
}
const addr = (a) => (a && a.value ? a.value.map((x) => (x.name ? x.name + " <" + x.address + ">" : x.address)).join(", ") : "");

async function listMail(which, page) {
  const client = imapClient(); await client.connect();
  try {
    const path = await boxPath(client, which);
    const lock = await client.getMailboxLock(path);
    try {
      const total = client.mailbox.exists || 0, per = 30;
      const end = Math.max(0, total - page * per), start = Math.max(1, end - per + 1);
      const out = [];
      if (end >= 1) {
        for await (const m of client.fetch(start + ":" + end, { uid: true, envelope: true, flags: true, internalDate: true, size: true })) {
          const e = m.envelope || {};
          const who = which === "sent" ? (e.to || []) : (e.from || []);
          out.push({
            uid: m.uid, subject: e.subject || "(konu yok)", date: (e.date || m.internalDate || new Date()).toISOString(),
            who: who.map((x) => x.name || x.address).join(", "), whoAddr: (who[0] && who[0].address) || "",
            seen: m.flags ? m.flags.has("\\Seen") : true, size: m.size || 0
          });
        }
      }
      out.reverse();
      return { box: which, total, page, more: start > 1, items: out };
    } finally { lock.release(); }
  } finally { await client.logout().catch(() => {}); }
}

async function readMail(which, uid) {
  const client = imapClient(); await client.connect();
  try {
    const path = await boxPath(client, which);
    const lock = await client.getMailboxLock(path);
    try {
      const m = await client.fetchOne(String(uid), { source: true, flags: true }, { uid: true });
      if (!m || !m.source) return null;
      if (which !== "sent") await client.messageFlagsAdd(String(uid), ["\\Seen"], { uid: true }).catch(() => {});
      const p = await simpleParser(m.source);
      return {
        uid, subject: p.subject || "(konu yok)", date: (p.date || new Date()).toISOString(),
        from: addr(p.from), to: addr(p.to), cc: addr(p.cc), replyTo: addr(p.replyTo) || addr(p.from),
        messageId: p.messageId || "", references: [].concat(p.references || []).join(" "),
        text: (p.text || "").slice(0, 200000), html: p.html ? String(p.html).slice(0, 400000) : "",
        attachments: (p.attachments || []).map((a) => ({ name: a.filename || "ek", size: a.size || 0, type: a.contentType || "" }))
      };
    } finally { lock.release(); }
  } finally { await client.logout().catch(() => {}); }
}

/* Panelden seçilebilen sabit ekler: yalnızca bu liste, sitenin kendi dosyalarından çekilir */
const ATTACH = {
  tanitim: { path: "/assets/docs/yvycal-tanitim-dosyasi.pdf", filename: "Yin_ve_Yang_Calistayi_Tanitim_Dosyasi.pdf", contentType: "application/pdf" }
};
async function sendMail(b, sender, origin) {
  const to = String(b.to || "").trim(), subject = String(b.subject || "").slice(0, 300), text = String(b.text || "");
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+(\s*,\s*[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+){0,9}$/.test(to)) { const e = new Error("BAD_TO"); e.http = 400; throw e; }
  if (!text.trim() || text.length > 50000) { const e = new Error("BAD_TEXT"); e.http = 400; throw e; }
  const from = { name: "Yin ve Yang Çalıştayı", address: process.env.MAIL_USER };
  const msg = { from, to, subject, text };
  if (b.inReplyTo) { msg.inReplyTo = String(b.inReplyTo).slice(0, 500); msg.references = (String(b.references || "") + " " + msg.inReplyTo).trim().slice(0, 2000); }
  msg.headers = { "X-YVYCAL-Sender": sender };
  const want = Array.isArray(b.attach) ? b.attach.filter((k) => ATTACH[k]).slice(0, 3) : [];
  if (want.length) {
    msg.attachments = [];
    for (const k of want) {
      const a = ATTACH[k], r = await fetch(origin + a.path);
      if (!r.ok) { const e = new Error("ATTACH_FAILED"); e.http = 502; throw e; }
      msg.attachments.push({ filename: a.filename, content: Buffer.from(await r.arrayBuffer()), contentType: a.contentType });
    }
  }
  const tx = nodemailer.createTransport({
    host: process.env.MAIL_SMTP_HOST || "smtp.hostinger.com", port: 465, secure: true,
    auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS }
  });
  const info = await tx.sendMail(msg);
  // Hostinger gönderilenleri kendiliğinden kaydetmez: "Gönderilenler" klasörüne ekle
  try {
    const raw = await new Promise((res, rej) => {
      nodemailer.createTransport({ streamTransport: true, buffer: true }).sendMail(Object.assign({}, msg, { messageId: info.messageId }), (err, i) => err ? rej(err) : res(i.message));
    });
    const client = imapClient(); await client.connect();
    try { await client.append(await boxPath(client, "sent"), raw, ["\\Seen"]); } finally { await client.logout().catch(() => {}); }
  } catch (e) { /* kopya kaydedilemese de mail gitti */ }
  return { ok: true, id: info.messageId };
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  try {
    if (req.method !== "POST") { res.status(405).json({ code: "METHOD" }); return; }
    if (!process.env.MAIL_USER || !process.env.MAIL_PASS) { res.status(503).json({ code: "NOT_CONFIGURED" }); return; }
    const token = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "");
    if (!token || token.length > 4096) { res.status(401).json({ code: "AUTH_REQUIRED" }); return; }
    const email = await whoIs(token);
    if (!email || !(await allowed(email, token))) { res.status(403).json({ code: "FORBIDDEN" }); return; }
    const b = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
    const which = b.box === "sent" ? "sent" : "inbox";
    if (b.action === "list") { res.status(200).json(await listMail(which, Math.max(0, Math.min(200, parseInt(b.page, 10) || 0)))); return; }
    if (b.action === "read") {
      const uid = parseInt(b.uid, 10); if (!(uid > 0)) { res.status(400).json({ code: "BAD_UID" }); return; }
      const m = await readMail(which, uid); if (!m) { res.status(404).json({ code: "NOT_FOUND" }); return; }
      res.status(200).json(m); return;
    }
    if (b.action === "send") {
      const host = String(req.headers["x-forwarded-host"] || req.headers.host || "www.yvycal.online");
      const origin = /^(www\.)?yvycal\.online$|\.vercel\.app$/.test(host) ? "https://" + host : "https://www.yvycal.online";
      res.status(200).json(await sendMail(b, email, origin)); return;
    }
    res.status(400).json({ code: "BAD_ACTION" });
  } catch (e) {
    const code = e.authenticationFailed ? "MAIL_LOGIN_FAILED" : (e.message || "ERROR");
    res.status(e.http || (e.authenticationFailed ? 502 : 500)).json({ code: code });
  }
};
