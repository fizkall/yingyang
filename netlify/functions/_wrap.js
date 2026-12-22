/* Vercel tarzı (req, res) fonksiyonlarını Netlify Functions'ta çalıştıran küçük adaptör.
 * api/*.js dosyalarına dokunmadan aynı kod hem Vercel'de hem Netlify'da çalışır. */
module.exports = function wrap(handler) {
  return async function (event) {
    const h = {};
    Object.keys(event.headers || {}).forEach(function (k) { h[k.toLowerCase()] = event.headers[k]; });
    // Netlify konum başlığını (x-nf-geo) Vercel başlıklarına çevir: ziyaret sayacı bunları okur
    try {
      const g = h["x-nf-geo"] ? JSON.parse(Buffer.from(h["x-nf-geo"], "base64").toString("utf8")) : null;
      if (g) {
        if (g.country && g.country.code) h["x-vercel-ip-country"] = g.country.code;
        if (g.subdivision && g.subdivision.code) h["x-vercel-ip-country-region"] = g.subdivision.code;
        if (g.city) h["x-vercel-ip-city"] = encodeURIComponent(g.city);
        if (g.latitude != null) h["x-vercel-ip-latitude"] = String(g.latitude);
        if (g.longitude != null) h["x-vercel-ip-longitude"] = String(g.longitude);
      }
    } catch (e) {}
    h["x-forwarded-host"] = "yvycal.online"; // maillerdeki site bağlantıları API adresine değil siteye gitsin
    let body = event.body || "";
    if (event.isBase64Encoded) body = Buffer.from(body, "base64").toString("utf8");
    let parsed = body;
    if (/json/i.test(h["content-type"] || "")) { try { parsed = JSON.parse(body || "{}"); } catch (e) { parsed = body; } }
    const req = { method: event.httpMethod, headers: h, body: parsed, query: event.queryStringParameters || {}, url: event.rawUrl || event.path };
    const out = { statusCode: 200, headers: {}, body: "" };
    let done;
    const finished = new Promise(function (r) { done = r; });
    const res = {
      setHeader: function (k, v) { out.headers[k] = v; return res; },
      getHeader: function (k) { return out.headers[k]; },
      status: function (c) { out.statusCode = c; return res; },
      json: function (o) { out.headers["Content-Type"] = "application/json; charset=utf-8"; out.body = JSON.stringify(o); done(); return res; },
      send: function (b) { out.body = typeof b === "string" ? b : JSON.stringify(b); done(); return res; },
      end: function (b) { if (b) out.body = String(b); done(); return res; }
    };
    await Promise.race([Promise.resolve(handler(req, res)).then(function () { done(); }), finished]);
    await finished;
    return out;
  };
};
