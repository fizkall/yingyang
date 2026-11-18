#!/usr/bin/env python3
"""Sayfaları ortak şablondan üretir: site/*.html, sitemap.xml, robots.txt, manifest."""
import json, datetime, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://yingyang-pi.vercel.app"   # config.js'teki siteUrl ile aynı olmalı
NAME = "Yin ve Yang Çalıştayı 2027"
TODAY = datetime.date.today().isoformat()
FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
         '<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=IBM+Plex+Sans:wght@400;500&display=swap" rel="stylesheet">')

def head(path, title, desc, root="", noindex=False, extra=""):
    url = SITE + "/" + (path if path != "index.html" else "")
    return f"""<!DOCTYPE html>
<html lang="tr" data-root="{root}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
{'<meta name="robots" content="noindex, follow">' if noindex else '<meta name="robots" content="index, follow">'}
<link rel="canonical" href="{url}">
<meta name="theme-color" content="#000000">
<meta property="og:type" content="website">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="{NAME}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Yin ve Yang Çalıştayı 2027 logosu ve mürekkep girdabı">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{title}">
<meta name="twitter:description" content="{desc}">
<meta name="twitter:image" content="{SITE}/og-image.jpg">
<link rel="icon" href="{root}favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" sizes="32x32" href="{root}favicon-32.png">
<link rel="icon" type="image/png" sizes="16x16" href="{root}favicon-16.png">
<link rel="apple-touch-icon" href="{root}apple-touch-icon.png">
<link rel="manifest" href="{root}site.webmanifest">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="YVYÇAL'27">
<meta name="application-name" content="YVYÇAL'27">
{FONTS}
<link rel="stylesheet" href="{root}assets/css/style.css">
{extra}
</head>"""

def header(root="", active=""):
    def a(href, label, key):
        cur = ' aria-current="page"' if key == active else ""
        return f'<a href="{root}{href}"{cur}>{label}</a>'
    return f"""<a class="skip" href="#main">İçeriğe geç</a>
<div class="loader" aria-hidden="true"><div><div class="loader-mark"></div><p>yükleniyor</p></div></div>
<header class="top">
  <a class="brand" href="{root}index.html" aria-label="{NAME} ana sayfa"><img src="{root}assets/img/logo-400.webp" alt="" width="34" height="34">yvyçal'27</a>
  <button class="nav-toggle" aria-expanded="false" aria-controls="site-nav">Menü</button>
  <nav class="nav" id="site-nav" aria-label="Ana menü">
    {a("index.html#tema", "Tema", "tema")}
    {a("index.html#komiteler", "Komiteler", "komiteler")}
    {a("index.html#basvuru", "Akademi", "akademi")}
    {a("index.html#sss", "SSS", "sss")}
    {a("index.html#iletisim", "İletişim", "iletisim")}
    <button type="button" class="nav-install install-open" hidden>📲 Uygulamayı yükle</button>
    <a class="btn sm" href="{root}moderator.html" data-track="nav_moderator">Başvur</a>
  </nav>
</header>"""

def footer(root=""):
    return f"""<footer class="foot">
  <div class="wrap foot-grid">
    <div class="foot-brand">
      <a class="brand" href="{root}index.html"><img src="{root}assets/img/logo-400.webp" alt="" width="46" height="46" loading="lazy"><span>Yin ve Yang<br><em>Çalıştayı'27</em></span></a>
      <p>Her karanlıkta bir nokta ışık, her ışıkta bir nokta karanlık.</p>
    </div>
    <nav aria-label="Keşfet"><h3>Keşfet</h3>
      <a href="{root}index.html#tema">Tema</a><a href="{root}index.html#komiteler">Komiteler</a><a href="{root}index.html#surec">Süreç</a><a href="{root}index.html#sss">SSS</a><a href="{root}index.html#iletisim">İletişim</a>
    </nav>
    <nav aria-label="Başvurular"><h3>Akademi</h3>
      <a href="{root}moderator.html">Moderatör Başvurusu</a><a href="{root}akas.html">AKAS Başvurusu</a>
    </nav>
    <nav aria-label="Yasal"><h3>Yasal</h3>
      <a href="{root}gizlilik.html">Gizlilik Politikası & KVKK</a><a href="{root}kosullar.html">Kullanım Koşulları</a><a href="#" onclick="YYresetCookies();return false;">Çerez Ayarları</a>
    </nav>
  </div>
  <div class="wrap foot-bar">
    <span>© <span data-yy-year></span> Yin ve Yang Çalıştayı</span><span aria-hidden="true">·</span><span>#yinveyang</span><span aria-hidden="true">·</span><a data-yy-box data-yy-href="instagram" href="#" target="_blank" rel="noopener"><span data-yy="instagram"></span></a><span aria-hidden="true">·</span><a data-yy-box data-yy-href="email" href="#"><span data-yy="email"></span></a>
    <span aria-hidden="true">·</span><span class="foot-partner">Dijital çözüm ortağı <a href="https://www.bumperapi.online/" target="_blank" rel="noopener"><img src="{root}assets/img/bumpermedia.png" alt="" width="18" height="18">BumperMedia ↗</a></span>
    <button type="button" class="foot-admin install-open" hidden>📲 Uygulamayı yükle</button>
    <a class="foot-admin" href="{root}admin.html" rel="nofollow">🔒 Admin</a>
  </div>
</footer>"""

SCRIPTS = lambda root="", extra="": f'<script src="{root}assets/js/config.js"></script>\n<script src="{root}assets/js/main.js"></script>{extra}'

def page(path, title, desc, body, cls="", root="", noindex=False, active="", scripts_extra="", head_extra=""):
    html = head(path, title, desc, root, noindex, head_extra) + f'\n<body class="{cls}">\n' + header(root, active) + "\n" + body + "\n" + footer(root) + "\n" + SCRIPTS(root, scripts_extra) + "\n</body>\n</html>\n"
    (ROOT / path).write_text(html, encoding="utf-8")

# ---------------- index ----------------
JSONLD = {
  "@context": "https://schema.org", "@type": "Event", "name": NAME,
  "description": "Yin ve Yang temalı akademik çalıştay. Akademi kadrosu için moderatör ve AKAS başvuruları.",
  "eventStatus": "https://schema.org/EventScheduled", "image": [SITE + "/og-image.jpg"],
  "organizer": {"@type": "Organization", "name": "Yin ve Yang Çalıştayı", "url": SITE},
  "startDate": "2027"
}
index_body = f"""<main id="main">
<section class="hero" aria-labelledby="hero-title">
  <div>
    <div class="hero-art"><picture><source media="(max-width:700px)" srcset="assets/img/hero-swirl-sm.webp"><img src="assets/img/hero-swirl.webp" alt="Işık huzmesi altında siyah ve beyaz mürekkebin iç içe döndüğü yin-yang girdabı" width="1400" height="925" fetchpriority="high"></picture></div>
    <div class="status-pill"><i></i> Akademi başvuruları açık</div>
    <p class="eyebrow">Akademi · 2027</p>
    <h1 id="hero-title">Yin ve Yang <em>Çalıştayı</em></h1>
    <p class="lead">Karşıtların birbirini tamamladığı yerde düşünmeye davetlisin. Komiteleri yönetecek moderatörlerimizi ve akademik asistanlarımızı arıyoruz.</p>
    <div class="cta-row">
      <a class="btn" href="moderator.html" data-track="hero_moderator">Moderatör ol <span class="arrow">→</span></a>
      <a class="btn ghost" href="akas.html" data-track="hero_akas">AKAS başvurusu</a>
    </div>
    <div class="countdown" id="countdown" aria-live="polite"></div>
  </div>
</section>

<section class="section dark" id="tema" aria-labelledby="tema-title">
  <div class="wrap split">
    <div class="reveal">
      <p class="eyebrow">Tema</p>
      <h2 id="tema-title">Her karanlıkta bir nokta ışık, her ışıkta bir nokta karanlık.</h2>
      <p class="intro">Yin ve Yang; birbirine karşıt görünen iki gücün aslında birbirini var ettiği, dengenin durağan değil sürekli hareket hâlinde olduğu fikridir. Çalıştayımızda her komite kendi alanındaki büyük ikiliğe bakıyor: suç ile adalet, iman ile akıl, hafıza ile unutuş… Kriz komitelerinde ise Odysseus'un dönüşü ve Hannibal'in Roma'ya yürüyüşü canlı olarak yeniden yazılıyor.</p>
      <div class="duo"><div><b>Yin</b><span>sorgulayan, içe dönen, gölgeye bakan</span></div><div><b>Yang</b><span>savunan, harekete geçen, ışığa çıkan</span></div></div>
    </div>
    <div class="reveal"><img class="logo-disc" src="assets/img/logo-400.webp" alt="Yin ve Yang Çalıştayı 2027 logosu: mürekkep dairesi içinde birbirine dolanan siyah ve beyaz iki balık, altında YVYÇAL'27 yazısı" width="400" height="400" loading="lazy"></div>
  </div>
</section>

<section class="section dark" id="komiteler" aria-labelledby="kom-title">
  <div class="wrap">
    <p class="eyebrow reveal">Komiteler</p>
    <h2 id="kom-title" class="reveal"><span data-committee-count>7</span> komite, <span data-committee-count>7</span> ikilik</h2>
    <p class="intro reveal">5 genel komite ve 2 kriz komitesi. Moderatör başvurusunda seçtiğin komiteye göre sorular değişir: kriminolojide bir dava yorumlarsın, tarihte iki çelişkili kaynağı karşılaştırırsın, kriz komitesinde ilk güncellemelerini yazarsın.</p>
    <div class="grid" id="committee-grid"></div>
  </div>
</section>

<section class="section dark" id="basvuru" aria-labelledby="bas-title">
  <div class="wrap">
    <p class="eyebrow reveal">Akademi</p>
    <h2 id="bas-title" class="reveal">İki yol, tek ekip</h2>
    <div class="tracks">
      <article class="track light reveal">
        <p class="eyebrow" style="color:#555">Komiteyi yöneten</p>
        <h3>Moderatör</h3>
        <p class="muted">Komitenin gündemini kurar, oturumları yönetir, delegeler arasında dengeyi sağlar.</p>
        <ul><li>İletişim bilgileri</li><li>Komite tercihi ve deneyim</li><li>Seçtiğin komiteye özel 3 soru (vaka / dava yorumu)</li><li>Temayla bağlantılı gündem önerisi</li></ul>
        <a class="btn" href="moderator.html" data-track="track_moderator">Moderatör başvurusu <span class="arrow">→</span></a>
      </article>
      <article class="track reveal">
        <p class="eyebrow">Akademik asistan</p>
        <h3>AKAS</h3>
        <p class="muted">Moderatörlerin yanında araştırma yapar, oturum raporlarını ve tutanakları hazırlar.</p>
        <ul><li>İletişim bilgileri</li><li>Motivasyon mektubu</li><li>Komite tercihleri</li><li>Deneyimliysen bir rapor örneği</li></ul>
        <a class="btn ghost" href="akas.html" data-track="track_akas">AKAS başvurusu <span class="arrow">→</span></a>
      </article>
    </div>
  </div>
</section>

<section class="section dark" id="surec" aria-labelledby="sur-title">
  <div class="wrap">
    <p class="eyebrow reveal">Süreç</p>
    <h2 id="sur-title" class="reveal">Başvurudan sonra ne olur?</h2>
    <ol class="timeline" id="timeline"></ol>
  </div>
</section>

<section class="section dark" id="sss" aria-labelledby="sss-title">
  <div class="wrap">
    <p class="eyebrow reveal">SSS</p>
    <h2 id="sss-title" class="reveal">Sık sorulanlar</h2>
    <div class="faq reveal">
      <details><summary>Hem moderatör hem AKAS başvurusu yapabilir miyim?</summary><p>Evet. İki formu da doldurabilirsin; değerlendirme ayrı yapılır. Moderatör olarak seçilmezsen AKAS başvurun yine değerlendirilir.</p></details>
      <details><summary>Daha önce hiç çalıştaya katılmadım, başvurabilir miyim?</summary><p>AKAS için deneyim şartı yok; motivasyon mektubun belirleyici. Moderatörlükte deneyim avantajdır ama komite sorularına verdiğin yanıtlar daha çok önem taşır.</p></details>
      <details><summary>Komite sorularında kaynak kullanabilir miyim?</summary><p>Kullanabilirsin, hatta kaynak göstermen artı puandır. Ancak yanıtların kendi cümlelerin olmalı; kopyala-yapıştır ya da tamamen yapay zekâ ile üretilmiş metinler değerlendirme dışı kalır.</p></details>
      <details><summary>Formu yarıda bırakırsam ne olur?</summary><p>Yazdıkların aynı cihaz ve tarayıcıda otomatik olarak taslak olarak saklanır. Sayfaya geri döndüğünde kaldığın yerden devam edebilirsin.</p></details>
      <details><summary>Sonuçlar nasıl açıklanacak?</summary><p>Tüm adaylara başvuruda verdikleri e-posta adresinden dönüş yapılır. Gerekli görülen adaylarla kısa bir mülakat gerçekleştirilir.</p></details>
    </div>
  </div>
</section>

<section class="section dark" id="iletisim" aria-labelledby="ilt-title">
  <div class="wrap">
    <p class="eyebrow reveal">İletişim</p>
    <h2 id="ilt-title" class="reveal">Sisin içinde <em style="font-weight:400">buluşalım</em></h2>
    <div class="contact-rich reveal">
      <ul class="c-list" id="contact-list" aria-label="İletişim bilgileri"></ul>
      <div class="c-map" id="contact-map"></div>
    </div>
  </div>
</section>
</main>
<div class="mobile-cta hide"><a class="btn" href="moderator.html" data-track="sticky_moderator">Moderatör</a><a class="btn ghost" href="akas.html" data-track="sticky_akas">AKAS</a></div>"""
index_extra_js = ""
page("index.html", f"{NAME} · Akademi Başvuruları",
     "Yin ve Yang Çalıştayı 2027 Akademi başvuruları açık: 7 komite için moderatör ve akademik asistan (AKAS) alımı. Komiteye özel sorularla hemen başvur.",
     index_body, cls="page-home", scripts_extra=index_extra_js,
     head_extra=f'<script type="application/ld+json">{json.dumps(JSONLD, ensure_ascii=False)}</script>')

# ---------------- formlar ----------------
def form_page(path, kind, title, h1, lead, desc):
    body = f"""<main id="main" class="form-shell">
  <div class="form-head">
    <p class="eyebrow">Akademi Başvurusu · 2027</p>
    <h1>{h1}</h1>
    <p>{lead}</p>
  </div>
  <div id="auth-gate" aria-live="polite"></div>
  <form id="app-form" data-form="{kind}" novalidate aria-label="{title}">
    <div class="panel" style="text-align:center;padding:50px"><div class="loader-mark" style="margin:0 auto 16px"></div><p class="muted">Form yükleniyor…</p><noscript><p>Formu kullanmak için JavaScript gerekiyor.</p></noscript></div>
  </form>
</main>
<div class="sending" role="status" aria-live="assertive"><div><div class="loader-mark"></div><p style="margin-top:20px;letter-spacing:.2em;text-transform:uppercase;font-size:.78rem;color:var(--mist)">Başvurun gönderiliyor…</p><p class="muted" style="font-size:.85rem">Lütfen sayfayı kapatma.</p></div></div>"""
    page(path, title, desc, body, cls="page-form", active="akademi", scripts_extra='\n<script src="assets/js/fb.js"></script>\n<script src="assets/js/auth.js"></script>\n<script src="assets/js/form.js"></script>')

form_page("moderator.html", "moderator", f"Moderatör Başvurusu · {NAME}", "Moderatör <em style='font-weight:400'>Başvurusu</em>",
          "Dört adım, yaklaşık 30–45 dakika. Seçtiğin komiteye özel soruları yanıtlayacaksın; yazdıkların otomatik olarak taslak kaydedilir.",
          "Yin ve Yang Çalıştayı 2027 moderatör başvuru formu: komite seçimi, deneyim ve seçtiğin komiteye özel vaka soruları.")
form_page("akas.html", "akas", f"AKAS Başvurusu · {NAME}", "AKAS <em style='font-weight:400'>Başvurusu</em>",
          "Akademik asistan olmak için motivasyonun yeterli. Deneyimin varsa bir rapor örneğini de görmek isteriz. Yaklaşık 15 dakika.",
          "Yin ve Yang Çalıştayı 2027 akademik asistan (AKAS) başvuru formu: iletişim bilgileri, motivasyon mektubu ve rapor örneği.")

# ---------------- teşekkürler ----------------
thanks = """<main id="main" class="center-page">
  <div>
    <img src="assets/img/logo-400.webp" alt="" width="120" height="120" style="margin:0 auto 10px;border-radius:50%;width:120px">
    <p class="eyebrow">Başvurun alındı</p>
    <h1>Teşekkürler.</h1>
    <p id="thanks-text">Başvurunu aldık. Akademi kurulu tüm başvuruları dikkatle okuyacak; sonuçları e-posta adresine göndereceğiz.</p>
    <div class="ref" id="ref" hidden></div>
    <p class="muted" id="demo-note" hidden style="font-size:.85rem">Not: Site önizleme modunda olduğu için bu başvuru yalnızca bu tarayıcıda saklandı.</p>
    <div class="cta-row"><a class="btn" href="index.html">Ana sayfaya dön</a><a class="btn ghost" id="other" href="akas.html">AKAS'a da başvur</a></div>
  </div>
</main>
<script>
(function(){var p=new URLSearchParams(location.search),t=p.get("tur"),r=p.get("ref");
 if(r){var e=document.getElementById("ref");e.hidden=false;e.textContent="Başvuru numaran: "+r;}
 if(p.get("demo"))document.getElementById("demo-note").hidden=false;
 var o=document.getElementById("other"); if(t==="akas"){o.href="moderator.html";o.textContent="Moderatörlüğe de başvur";}
 if(t==="moderator")document.getElementById("thanks-text").textContent="Moderatör başvurunu aldık. Komite sorularına verdiğin yanıtlar kurulumuz tarafından okunacak; sonuçları e-posta adresine göndereceğiz.";
})();
</script>"""
page("tesekkurler.html", f"Teşekkürler · {NAME}", "Başvurun başarıyla alındı.", thanks, noindex=True)

# ---------------- 404 (kök göreli yollar) ----------------
nf = """<main id="main" class="center-page">
  <div>
    <div class="big-code" aria-hidden="true">404</div>
    <h1>Bu yol sisin içinde kayboldu.</h1>
    <p>Aradığın sayfa taşınmış, silinmiş ya da hiç var olmamış olabilir. Ama karanlığın içinde her zaman bir nokta ışık vardır.</p>
    <div class="cta-row"><a class="btn" href="/">Ana sayfaya dön</a><a class="btn ghost" href="/moderator.html">Başvuru formları</a></div>
  </div>
</main>"""
page("404.html", f"Sayfa bulunamadı · {NAME}", "Aradığın sayfa bulunamadı.", nf, root="/", noindex=True)

# ---------------- gizlilik / KVKK / çerez ----------------
priv = """<main id="main" class="prose"><div class="panel">
<p class="eyebrow">Yasal</p>
<h1>Gizlilik Politikası & KVKK Aydınlatma Metni</h1>
<p class="muted">Son güncelleme: """ + TODAY + """</p>
<p>Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca, <b data-yy="organizer"></b> (“Düzenleme Kurulu”) tarafından Yin ve Yang Çalıştayı 2027 Akademi başvuruları kapsamında işlenen kişisel verilere ilişkin olarak seni bilgilendirmek amacıyla hazırlanmıştır.</p>
<h2>1. Veri sorumlusu</h2>
<p><span data-yy="organizer"></span><span data-yy-box> · <span data-yy="address"></span></span><br>E-posta: <a data-yy="email" href="#"></a></p>
<h2>2. İşlenen kişisel veriler</h2>
<ul><li><b>Kimlik ve iletişim:</b> ad soyad, doğum tarihi, e-posta, telefon, şehir, Instagram kullanıcı adı (isteğe bağlı).</li>
<li><b>Eğitim:</b> okul / üniversite ve sınıf bilgisi.</li>
<li><b>Başvuru içeriği:</b> komite tercihleri, deneyimler, motivasyon mektubu, komite sorularına verdiğin yanıtlar, paylaştığın rapor / yazı bağlantıları.</li>
<li><b>İşlem güvenliği:</b> başvuru zamanı ve başvuru numarası.</li></ul>
<h2>3. İşleme amaçları</h2>
<p>Başvurunun değerlendirilmesi, mülakat ve sonuç süreçlerinin yürütülmesi, seninle iletişime geçilmesi ve seçilmen hâlinde çalıştay görevlendirmelerinin planlanması.</p>
<h2>4. Hukuki sebep</h2>
<p>KVKK m.5/2-c (bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması) ve m.5/2-f (meşru menfaat) ile, gerekli hâllerde başvuru formunda verdiğin açık rıza.</p>
<h2>5. Aktarım</h2>
<p>Verilerin yalnızca Akademi kurulu üyeleriyle paylaşılır; reklam ya da pazarlama amacıyla üçüncü kişilere aktarılmaz. Başvurular ve giriş bilgileri Google Firebase (Firestore ve Authentication) altyapısında saklanır; bu nedenle verilerin, hizmet sağlayıcının yurt dışındaki sunucularında barındırılabilir (KVKK m.9).</p>
<h2>6. Saklama süresi</h2>
<p>Başvuru verileri çalıştayın tamamlanmasından itibaren en geç 6 ay içinde silinir veya anonim hâle getirilir; seçilen ekip üyelerinin iletişim bilgileri görev süresi boyunca saklanır.</p>
<h2>7. Haklarınız</h2>
<p>KVKK m.11 kapsamında verilerinin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini isteme, işlemeye itiraz etme gibi haklara sahipsin. Taleplerini <a data-yy="email" href="#"></a> adresine iletebilirsin; en geç 30 gün içinde yanıtlanır.</p>
<h2>18 yaş altı başvurular</h2>
<p>18 yaşından küçük başvuru sahiplerinin, formu velisinin bilgisi dahilinde doldurduğu kabul edilir.</p>
<h2 id="cerezler">Çerez Politikası</h2>
<p><b>Zorunlu yerel depolama:</b> Form taslağını ve çerez tercihini yalnızca senin tarayıcında saklarız (localStorage). Bu veriler sunucularımıza gönderilmez.</p>
<p><b>Analitik çerezler (izne bağlı):</b> İzin verirsen, site trafiğini anonim olarak ölçmek için Google Analytics çerezleri kullanılır. İzin vermezsen bu çerezler hiç yüklenmez.</p>
<p><b>Üçüncü taraf içerik:</b> Yazı tipleri Google Fonts üzerinden yüklenir.</p>
<p><a href="#" onclick="YYresetCookies();return false;">Çerez tercihlerini değiştir</a></p>
</div></main>"""
page("gizlilik.html", f"Gizlilik Politikası & KVKK · {NAME}", "Yin ve Yang Çalıştayı 2027 Akademi başvurularında kişisel verilerin nasıl işlendiğine dair KVKK aydınlatma metni ve çerez politikası.", priv)

terms = """<main id="main" class="prose"><div class="panel">
<p class="eyebrow">Yasal</p>
<h1>Kullanım ve Başvuru Koşulları</h1>
<p class="muted">Son güncelleme: """ + TODAY + """</p>
<h2>1. Kapsam</h2>
<p>Bu koşullar, Yin ve Yang Çalıştayı 2027 web sitesinin ve Akademi (Moderatör / AKAS) başvuru formlarının kullanımına ilişkindir. Siteyi kullanan ve başvuru yapan herkes bu koşulları kabul etmiş sayılır.</p>
<h2>2. Başvuru kuralları</h2>
<ul><li>Formda verilen bilgilerin doğru ve güncel olması başvuru sahibinin sorumluluğundadır.</li>
<li>Komite sorularına verilen yanıtların başvuru sahibine ait olması gerekir. İntihal, kopyala-yapıştır ya da tamamen yapay zekâ tarafından üretilmiş yanıtlar başvurunun geçersiz sayılmasına yol açabilir.</li>
<li>Paylaşılan rapor ve yazı örneklerinin başvuru sahibine ait olması veya ortak çalışma ise bunun belirtilmesi gerekir.</li>
<li>Her kişi her başvuru türü için bir kez başvurabilir; birden fazla başvuruda en son gönderilen dikkate alınır.</li></ul>
<h2>3. Değerlendirme</h2>
<p>Başvurular Akademi kurulu tarafından değerlendirilir. Kurul, değerlendirme ölçütlerini ve kontenjanları belirleme hakkını saklı tutar; sonuçlar e-posta ile bildirilir.</p>
<h2>4. Taahhüt</h2>
<p>Seçilen ekip üyeleri, hazırlık süreci ve çalıştay günlerinde üstlendikleri görevi yerine getirmeyi taahhüt eder.</p>
<h2>5. Fikri haklar</h2>
<p>Sitedeki logo, görseller ve metinler Yin ve Yang Çalıştayı'na aittir; izinsiz kullanılamaz. Başvuru sahibinin önerdiği gündem metinleri, seçilmesi hâlinde çalıştay materyallerinde isim belirtilerek kullanılabilir.</p>
<h2>6. İletişim</h2>
<p>Sorular için: <a data-yy="email" href="#"></a></p>
</div></main>"""
page("kosullar.html", f"Kullanım Koşulları · {NAME}", "Yin ve Yang Çalıştayı 2027 web sitesi ve Akademi başvuruları kullanım koşulları.", terms)

# ---------------- admin ----------------
admin_html = head("admin.html", f"Admin · {NAME}", "Akademi başvuru yönetim paneli.", "", True) + """
<body class="page-admin">
<a class="skip" href="#admin">İçeriğe geç</a>
<main id="admin" class="admin" aria-live="polite"></main>
<script src="assets/js/config.js"></script>
<script src="assets/js/main.js"></script>
<script src="assets/js/fb.js"></script>
<script src="assets/js/admin.js"></script>
</body>
</html>
"""
(ROOT / "admin.html").write_text(admin_html, encoding="utf-8")

# ---------------- robots, sitemap, manifest ----------------
(ROOT / "robots.txt").write_text(f"User-agent: *\nAllow: /\nDisallow: /tesekkurler.html\nDisallow: /404.html\nDisallow: /admin.html\n\nSitemap: {SITE}/sitemap.xml\n", encoding="utf-8")
urls = [("", "1.0", "weekly"), ("moderator.html", "0.9", "weekly"), ("akas.html", "0.9", "weekly"), ("gizlilik.html", "0.3", "yearly"), ("kosullar.html", "0.3", "yearly")]
sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(
    f"  <url><loc>{SITE}/{u}</loc><lastmod>{TODAY}</lastmod><changefreq>{f}</changefreq><priority>{p}</priority></url>\n" for u, p, f in urls) + "</urlset>\n"
(ROOT / "sitemap.xml").write_text(sm, encoding="utf-8")
(ROOT / "site.webmanifest").write_text(json.dumps({
  "id": "/", "name": NAME, "short_name": "YVYÇAL'27",
  "description": "Yin ve Yang Çalıştayı 2027 Akademi: moderatör ve AKAS başvuruları.",
  "start_url": "/?source=app", "scope": "/", "display": "standalone", "display_override": ["standalone", "minimal-ui"],
  "background_color": "#000000", "theme_color": "#000000", "lang": "tr", "dir": "ltr", "categories": ["education", "events"],
  "icons": [
    {"src": "/assets/img/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"},
    {"src": "/assets/img/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"},
    {"src": "/assets/img/icon-maskable-192.png", "sizes": "192x192", "type": "image/png", "purpose": "maskable"},
    {"src": "/assets/img/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}],
  "shortcuts": [
    {"name": "Moderatör Başvurusu", "short_name": "Moderatör", "url": "/moderator.html?source=app", "icons": [{"src": "/assets/img/icon-192.png", "sizes": "192x192"}]},
    {"name": "AKAS Başvurusu", "short_name": "AKAS", "url": "/akas.html?source=app", "icons": [{"src": "/assets/img/icon-192.png", "sizes": "192x192"}]},
    {"name": "Admin Paneli", "short_name": "Admin", "url": "/admin.html", "icons": [{"src": "/assets/img/icon-192.png", "sizes": "192x192"}]}]
}, ensure_ascii=False, indent=2), encoding="utf-8")
print("built")
