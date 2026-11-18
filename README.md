# Yin ve Yang Çalıştayı 2027 · Akademi Başvuru Sistemi

Statik site + Firebase (Hosting, Authentication, Firestore). Ücretsiz Spark planında çalışır.

## Mimari
- **Site:** statik HTML/CSS/JS → **Vercel** (`https://yvycal.online`) — istenirse Firebase Hosting da hazır (`firebase deploy`)
- **Giriş:** **Firebase Authentication** → Google ve e-posta/şifre (e-posta doğrulamalı)
- **Kayıtlar:** **Cloud Firestore** → `applications` koleksiyonu, belge kimliği `<tür>_<uid>` (hesap başına tür başına tek başvuru)
- **Güvenlik:** `firestore.rules` → aday yalnızca kendi başvurusunu oluşturur; listeleme ve değerlendirme yalnızca adminlere açık

## Dosyalar
| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Ana sayfa: hero, tema, 5 genel + 2 kriz komitesi, başvuru yolları, süreç, SSS, iletişim + harita |
| `moderator.html` / `akas.html` | Giriş → 4 adımlı başvuru formu (moderatörde 3. adım komiteye göre değişir) |
| `admin.html` | Admin paneli (altbilgideki 🔒 Admin) |
| `tesekkurler.html`, `404.html`, `gizlilik.html`, `kosullar.html` | Teşekkür, 404, KVKK, koşullar |
| `assets/js/config.js` | **Tek ayar dosyası:** komiteler, sorular, iletişim, mekân, tarih, Firebase, adminler |
| `assets/js/fb.js` · `auth.js` · `form.js` · `admin.js` · `main.js` | Firebase yükleyici · giriş ekranı · form motoru · admin · ortak |
| `firestore.rules` | Veritabanı güvenlik kuralları |
| `firebase.json`, `.firebaserc` | Hosting + Firestore dağıtım ayarları |
| `tools/build.py` | HTML sayfalarını ortak şablondan üretir (`python3 tools/build.py`) |

## Kurulum (bir kerelik)
1. **Authentication → Sign-in method:** Google ✅ ve E-posta/Şifre ✅
2. **Admin hesabı:** Authentication → **Users → Add user**
   - E-posta: `admin@yvycal27.com` · Şifre: `y1i2yang34`
   - Gerçek bir e-posta değil, sadece admin paneli girişi için. **Siteyi yayına almadan önce oluştur**, böylece başkası bu adresi kaydedemez.
3. **Firestore:** veritabanı açık olmalı. Kuralları Rules sekmesine yapıştır ya da `firebase deploy --only firestore:rules`.
3b. **Authentication → Settings → Authorized domains:** `yvycal.online`, `www.yvycal.online` ve `yingyang-pi.vercel.app` ekli olmalı, yoksa giriş "yetkilendirilmemiş alan adı" hatası verir.
4. **Yayına alma** (repo klasöründe):
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase deploy
   ```
   `firebase init` çalıştırmana **gerek yok**, ayar dosyaları hazır (çalıştırırsan dosyaların üzerine yazmasına izin verme).
   Sadece kuralları güncellemek için: `firebase deploy --only firestore:rules`
5. (İsteğe bağlı) **Authentication → Templates:** doğrulama ve şifre sıfırlama e-postalarının dilini Türkçe, gönderen adını "Yin ve Yang Çalıştayı" yap.
6. (İsteğe bağlı) Kendi alan adın: **Hosting → Add custom domain**. Sonra `config.js` → `siteUrl` ve `tools/build.py` → `SITE` değerlerini değiştirip `python3 tools/build.py` çalıştır; yeni alan adını **Authentication → Settings → Authorized domains**'e ekle.

## Admin paneli (`/admin.html`)
Yalnızca şifreyle (`y1i2yang34`) girilir. **Genel bakış**ta her komite ve AKAS ayrı kartta; karta tıklayınca o bölümün başvuruları açılır.
- Filtreler: Yeni · İnceleniyor · Kısa liste · Kabul · Ret
- Her başvuruda: özet, etiketler, "Form yanıtları", durum, 1–10 puan, kurul notu, e-posta / telefon / WhatsApp
- Arama, sıralama, CSV indirme, Firestore konsoluna bağlantı
- Şifreyi değiştirmek için: Authentication → Users → `admin@yvycal27.com` → Reset password / Şifreyi düzenle.

## Uygulama olarak ana ekrana ekleme
Site bir PWA: `site.webmanifest` + `sw.js` (servis çalışanı) + uygulama simgeleri.
- **Android / Chrome / masaüstü:** menüde ve altbilgide "📲 Uygulamayı yükle" butonu çıkar, tek dokunuşla yüklenir. Ana sayfada bir kez küçük bir yükleme önerisi gösterilir (kapatılınca bir daha çıkmaz).
- **iPhone / iPad:** aynı buton Safari'de "Paylaş → Ana Ekrana Ekle" adımlarını gösterir.
- **Instagram içi tarayıcı:** önce "Tarayıcıda aç" demesi söylenir.
- Uygulama tam ekran açılır; uzun basınca Moderatör / AKAS / Admin kısayolları çıkar.
- `sw.js` önce ağı kullanır, sadece çevrimdışıyken önbellekten açar; yani her güncelleme anında görünür. Firebase istekleri ve admin paneli hiç önbelleğe alınmaz.

## Notlar
- Firebase `apiKey` gizli bir şifre değildir; web uygulamalarında herkese açık olması normaldir. Güvenlik `firestore.rules` ve yetkili alan adlarıyla sağlanır.
- Instagram'ın uygulama içi tarayıcısı Google girişini engelleyebilir; site bunu algılayıp "Tarayıcıda aç" ya da e-posta ile devam önerir.
- Adaylara otomatik "başvurun alındı" e-postası şu an gönderilmiyor (teşekkür sayfası başvuru numarasını gösteriyor). İstenirse Firebase **Trigger Email** eklentisiyle eklenebilir (Blaze planı gerekir).
- Analytics: `G-6SW3XQZGFG`, yalnızca çerez onayı verilirse yüklenir.

## 20 maddelik liste
| # | Madde | Nerede |
|---|---|---|
| 01 | Özel 404 | `404.html` |
| 02 | İlk ekranda CTA | Hero: "Moderatör ol" / "AKAS başvurusu" |
| 03–04 | Her sayfaya meta title & description | Tüm HTML'ler |
| 05 | Open Graph görseli | `og-image.jpg` (1200×630) + Twitter kartı |
| 06 | Favicon seti | `favicon.ico`, 16/32 png, `apple-touch-icon.png`, 192/512 manifest ikonları |
| 07–08 | robots.txt, sitemap.xml | Kök klasör |
| 09 | Alt text | Tüm görseller (dekoratif olanlar `alt=""`) |
| 10 | Mobil breakpoint'ler | 560 / 620 / 760 / 820 / 860 px |
| 11 | Mobilde sabit CTA | Ana sayfada alttaki "Moderatör / AKAS" çubuğu |
| 12 | Yükleniyor ekranları | Sayfa açılışı, form yüklenişi, "Başvurun gönderiliyor…" katmanı |
| 13 | Form hata mesajları | Alan bazında Türkçe mesajlar, karakter sayaçları, telefon/e-posta/URL kontrolü |
| 14 | Teşekkürler sayfası | `tesekkurler.html` + başvuru numarası |
| 15 | Gizlilik politikası | `gizlilik.html` (KVKK) |
| 16 | Kullanım koşulları | `kosullar.html` |
| 17 | Çerez bildirimi | Onay verilmeden analytics yüklenmez; altbilgide "Çerez tercihleri" |
| 18 | Analytics | GA4 `G-6SW3XQZGFG` (çerez onayıyla); form adımları ve gönderim olay olarak izlenir |
| 19 | Gerçek iletişim adresi | `config.js` → `contact.venue` (mekân + adres → harita otomatik), `contact.people` (telefon + WhatsApp), `eventDate` |
| 20 | HTTPS + kendi domain | Firebase Hosting (otomatik HTTPS); özel alan adı: Kurulum 6 |

## Ek özellikler
- Form taslağı otomatik kaydedilir; aday sayfayı kapatsa da kaldığı yerden devam eder.
- `moderator.html?komite=psikoloji` gibi bir bağlantı komiteyi hazır seçili açar (komite hesaplarında paylaşmak için).
- Bot koruması (gizli alan), giriş zorunluluğu, hesap başına tek başvuru.

