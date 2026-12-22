/* Render web servisi: api/*.js (Vercel tarzı) fonksiyonlarını tek bir Node sunucusunda çalıştırır.
 * Adres: https://api.yvycal.online/api/<ad>  (mail, tahmin, hit, ortammix)
 * Ortam değişkenleri Render panelinden girilir: MAIL_USER, MAIL_PASS, VISIT_KEY, GROQ_API_KEY */
const http = require("http");
const path = require("path");
const ROUTES = {};
["hit", "mail", "ortammix", "tahmin"].forEach(function (n) { ROUTES[n] = require(path.join(__dirname, "..", "api", n + ".js")); });

function wrapRes(raw) {
  let code = 200;
  const res = {
    setHeader: function (k, v) { raw.setHeader(k, v); return res; },
    getHeader: function (k) { return raw.getHeader(k); },
    status: function (c) { code = c; return res; },
    json: function (o) { if (!raw.headersSent) { raw.statusCode = code; raw.setHeader("Content-Type", "application/json; charset=utf-8"); } raw.end(JSON.stringify(o)); return res; },
    send: function (b) { if (!raw.headersSent) raw.statusCode = code; raw.end(typeof b === "string" ? b : JSON.stringify(b)); return res; },
    end: function (b) { if (!raw.headersSent) raw.statusCode = code; raw.end(b); return res; }
  };
  return res;
}

http.createServer(function (req, raw) {
  const url = new URL(req.url, "http://x");
  if (url.pathname === "/" || url.pathname === "/health") { raw.setHeader("Content-Type", "text/plain"); raw.end("YVYCAL API ok"); return; }
  const m = /^\/api\/([a-z]+)\/?$/.exec(url.pathname);
  const fn = m && ROUTES[m[1]];
  if (!fn) { raw.statusCode = 404; raw.end("not found"); return; }
  const chunks = [];
  req.on("data", function (c) { chunks.push(c); if (chunks.length > 2000) req.destroy(); });
  req.on("end", async function () {
    const body = Buffer.concat(chunks).toString("utf8");
    let parsed = body;
    if (/json/i.test(req.headers["content-type"] || "")) { try { parsed = JSON.parse(body || "{}"); } catch (e) { parsed = body; } }
    // Render, Cloudflare arkasında: ülke bilgisini ziyaret sayacının okuduğu başlığa taşı
    if (req.headers["cf-ipcountry"] && !req.headers["x-vercel-ip-country"]) req.headers["x-vercel-ip-country"] = req.headers["cf-ipcountry"];
    req.headers["x-forwarded-host"] = "yvycal.online";
    const r = { method: req.method, headers: req.headers, body: parsed, query: Object.fromEntries(url.searchParams), url: req.url };
    const res = wrapRes(raw);
    try { await fn(r, res); if (!raw.writableEnded) raw.end(); }
    catch (e) { console.error(m[1], e); if (!raw.headersSent) { raw.statusCode = 500; raw.setHeader("Content-Type", "application/json"); } if (!raw.writableEnded) raw.end(JSON.stringify({ code: "SERVER" })); }
  });
}).listen(process.env.PORT || 10000, function () { console.log("YVYCAL API hazır"); });
