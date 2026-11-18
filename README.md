# Yin ve Yang Çalıştayı 2027 · Akademi Başvuru Sistemi

Statik site (HTML/CSS/JS) + Google Sheets'e yazan ücretsiz bir arka uç (Google Apps Script). Sunucu, veritabanı ya da ücretli bir servis gerekmiyor.

## Dosyalar
| Dosya | Ne işe yarar |
|---|---|
| `index.html` | Ana sayfa: hero, tema, 7 komite, başvuru yolları, süreç, SSS, iletişim |
| `moderator.html` | 4 adımlı moderatör formu. 3. adımdaki sorular seçilen komiteye göre değişir |
| `akas.html` | 4 adımlı AKAS formu: iletişim, motivasyon mektubu, deneyim (deneyimliyse rapor örneği zorunlu) |
| `tesekkurler.html` | Başvurudan sonraki teşekkür sayfası (başvuru numarasıyla) |
| `404.html` | Özel 404 sayfası |
| `gizlilik.html` | KVKK aydınlatma metni ve çerez politikası |
| `kosullar.html` | Kullanım ve başvuru koşulları |
| `assets/js/config.js` | **Tek ayar dosyası.** Komiteler, sorular, iletişim, tarihler, endpoint, analytics |
| `apps-script/Code.gs` | Başvuruları Google Sheets'e yazan kod |
| `robots.txt`, `sitemap.xml`, `site.webmanifest`, favicon dosyaları, `og-image.jpg` | SEO / paylaşım |

## 1) Ayarları doldurun (`assets/js/config.js`)
`DÜZENLE` yazan her satırı doldurun: alan adı, e-posta, Instagram, **açık adres**, son başvuru tarihi, GA4 kimliği.
Komite adlarını, ikiliklerini, vaka metinlerini ve sorularını da aynı dosyadan değiştirebilirsiniz. Komite eklemek ya da silmek için `committees` listesine bir blok eklemeniz/silmeniz yeterli.

## 2) Başvuruları Google Sheets'e bağlayın
1. Yeni bir Google E-Tablo oluşturun (ör. "YVYÇAL'27 Akademi Başvuruları").
2. **Uzantılar → Apps Script**'i açın, `Code.gs` içeriğini silip `apps-script/Code.gs` dosyasını yapıştırın.
3. İsterseniz en üstteki `ADMIN_EMAIL` satırına bildirim adresini yazın.
4. **Dağıt → Yeni dağıtım → Tür: Web uygulaması**
   - Şu kullanıcı olarak çalıştır: **Ben**
   - Erişimi olanlar: **Herkes**
5. İzinleri onaylayın. Size verilen `https://script.google.com/macros/s/…/exec` bağlantısını kopyalayıp `config.js` içindeki `endpoint` alanına yapıştırın.

Başvurular şu sayfalara düşer: `Moderatör · Kriminoloji`, `Moderatör · Psikoloji` … (her komite ayrı sütunlarla), `AKAS` ve hepsinin özeti için `Tüm Başvurular` (Durum sütunuyla).
Adaylara otomatik onay e-postası gider (`SEND_CONFIRMATION`).

> Kodu güncellerseniz: **Dağıt → Dağıtımları yönet → Düzenle → Yeni sürüm**. URL değişmez.

## 2a) Firebase ile giriş (başvurudan önce zorunlu)
Adaylar formu görmeden önce **Google** ya da **e-posta/şifre** ile giriş yapar. Form e-postası hesaptan gelir ve kilitlenir; taslaklar hesaba göre ayrı tutulur. Sunucu her başvuruda oturumu doğrular ve **her hesap her tür için (Moderatör / AKAS) bir kez** başvurabilir.

1. [Firebase Console](https://console.firebase.google.com) → **Proje ekle** (Analytics şart değil).
2. **Build → Authentication → Başlayın → Sign-in method**:
   - **E-posta/Şifre** → Etkinleştir
   - **Google** → Etkinleştir, proje destek e-postası olarak `yycal27@gmail.com` seçin
3. **Authentication → Settings → Authorized domains**: sitenizin alan adını ekleyin (ör. `yinyangcalistayi.com`; Vercel kullanıyorsanız `*.vercel.app` adresini de).
4. **Proje ayarları (⚙) → Genel → Uygulamalarınız → Web (</>)** → uygulama ekleyin → çıkan `firebaseConfig` içindeki `apiKey`, `authDomain`, `projectId`, `appId` değerlerini `assets/js/config.js` → `auth.firebase` alanına yapıştırın.
5. Aynı `apiKey` değerini `apps-script/Code.gs` → `FIREBASE_API_KEY` satırına yazın ve Apps Script'i **yeni sürüm** olarak dağıtın.
6. (İsteğe bağlı) **Authentication → Templates** bölümünden doğrulama ve şifre sıfırlama e-postalarının dilini Türkçe yapıp gönderen adını "Yin ve Yang Çalıştayı" olarak düzenleyin.

> `apiKey` gizli bir şifre değildir; Firebase web uygulamalarında herkese açık olması normaldir. Güvenlik, alan adı yetkilendirmesi ve sunucu tarafı doğrulamayla sağlanır.
> Instagram'ın uygulama içi tarayıcısı Google girişini engelleyebilir; site bunu algılayıp adaya "Tarayıcıda aç" ya da e-posta ile devam etmesini söyler.
> E-posta doğrulamasını istemiyorsanız `config.js` → `requireEmailVerification` ve `Code.gs` → `REQUIRE_EMAIL_VERIFIED` değerlerini `false` yapın.

## 2b) Admin paneli (`/admin.html`)
Altbilgideki **🔒 Admin** bağlantısıyla açılır. Başvurular **Genel bakış**ta komite komite ve AKAS olarak ayrı kartlarda görünür; bir karta tıklayınca o bölümün başvuruları listelenir.
- Durum filtreleri: Yeni · İnceleniyor · Kısa liste · Kabul · Ret
- Her başvuruda: özet, etiketler, "Form yanıtları" (tüm cevaplar), durum değiştirme, 1–10 puan, kurul notu, e-posta / telefon / WhatsApp
- Arama, sıralama (en yeni / en eski / puan), CSV indirme, E-Tablo'ya hızlı bağlantı

**Şifre:** `apps-script/Code.gs` içindeki `ADMIN_PASSWORD` sabitinde tanımlı. Şifre yalnızca Google sunucusunda kontrol edilir; sitenin kodunda yer almaz. Değiştirmek için ya bu satırı düzenleyip **yeni sürüm** olarak dağıtın ya da **Proje Ayarları (⚙) → Komut dosyası özellikleri**'ne `ADMIN_PASSWORD` özelliği ekleyin (özellik varsa o geçerli olur).
Durum, puan ve notlar `Tüm Başvurular` sayfasındaki sütunlara yazılır; E-Tablo'dan da düzenlenebilir.

## 3) Yayına alın (HTTPS + kendi alan adınız)
- **Vercel / Netlify / Cloudflare Pages:** klasörü sürükleyip bırakın, ardından alan adınızı bağlayın. HTTPS otomatik açılır, `404.html` otomatik kullanılır.
- **cPanel / Apache hosting:** dosyaları `public_html`'e yükleyin. `.htaccess` dosyası HTTP'den HTTPS'e yönlendirir ve 404 sayfasını tanıtır. Hosting panelinizden ücretsiz SSL'i (Let's Encrypt) açın.
- Alan adınız `yinyangcalistayi.com` değilse: `config.js`, `sitemap.xml`, `robots.txt` ve HTML'lerdeki `<link rel="canonical">` ile `og:` etiketlerinde adresi değiştirin. Hepsini bir kerede değiştirmek için düzenleyicinizde "Tümünde bul/değiştir" kullanın.

## 4) Yayından sonra kontrol
- [Google Search Console](https://search.google.com/search-console)'a siteyi ekleyip `sitemap.xml`'i gönderin.
- Paylaşım görselini test edin: bağlantıyı WhatsApp/Instagram DM'ye yapıştırın.
- Bir deneme başvurusu yapın ve E-Tablo'ya düştüğünü görün.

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
| 14 | Teşekkürler sayfası | `tesekkurler.html` + başvuru numarası + onay e-postası |
| 15 | Gizlilik politikası | `gizlilik.html` (KVKK) |
| 16 | Kullanım koşulları | `kosullar.html` |
| 17 | Çerez bildirimi | Onay verilmeden analytics yüklenmez; altbilgide "Çerez tercihleri" |
| 18 | Analytics | GA4: `config.js` → `analytics.ga4`; form adımları ve gönderim olay olarak izlenir |
| 19 | Gerçek iletişim adresi | `config.js` → `contact.venue` (mekân + adres → harita otomatik), `contact.people` (telefon + WhatsApp), `eventDate` |
| 20 | HTTPS + kendi domain | Bkz. 3. adım, `.htaccess` |

## Ek özellikler
- Form taslağı otomatik kaydedilir; aday sayfayı kapatsa da kaldığı yerden devam eder.
- `moderator.html?komite=psikoloji` gibi bir bağlantı komiteyi hazır seçili açar (komite hesaplarında paylaşmak için).
- Bot koruması (gizli alan), formül enjeksiyonuna karşı koruma, eş zamanlı başvurular için kilit.

## Geliştirici notu
HTML sayfaları `tools/build.py` ile ortak şablondan üretilir (`python3 tools/build.py`). Üst menü, altbilgi, meta etiketleri veya sayfa metinlerini değiştirirken bu dosyayı düzenleyip tekrar çalıştırın; yoksa HTML'leri doğrudan da düzenleyebilirsiniz.
