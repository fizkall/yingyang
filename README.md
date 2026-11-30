# Yin ve Yang Çalıştayı 2027 · yvycal.online

Başvuru ve tanıtım sitesi, katılımcı dijital kimliği, 8 haneli Yin-Yang kod sistemi ve saha/yetkili paneli. Statik site + Firebase (Authentication, Firestore). Ücretsiz Spark planında çalışır; Vercel'de yayında.

## Sayfalar
| Sayfa | Kim için | Ne yapar |
|---|---|---|
| `index.html` | Herkes | Tanıtım, tema, komiteler (5 genel + 2 kriz), başvuru kartları, SSS, iletişim/harita |
| `moderator.html` · `akas.html` · `delege.html` | Aday | Girişten sonra adım adım başvuru. Başvuru bitince **8 haneli Yin-Yang kod** atanır |
| `kimlik.html` | Katılımcı | Dijital kimlik: kod (indir / tam ekran), başvuru durumu, alan girişi, su-yemek hakkı, zarf-materyal teslimi, oturum yoklaması, ödüller/e-pin, görev |
| `fotograflar.html` | Katılımcı | Gün/oturum/komite/etiket filtresi + **cihazda yüz eşleştirme** (selfie hiçbir yere gitmez) |
| `ekip.html` | Herkes | Başkanlar, departman kadroları, yaklaşan doğum günleri ve özel günler |
| `panel.html` | Yetkili | Rol bazlı saha ve yönetim paneli (aşağıda) |
| `oyun/index.html` | Herkes | **Taiji** — tek dosyalık HTML5 Canvas oyunu (Bölüm 1 demo + Bölüm 2 açılışı); menüdeki **Oyun** bağlantısı buraya gider |

## Yetki yapısı (yalnızca Google ile giriş)
| Rol | Görür / yapar |
|---|---|
| **GK – Genel Koordinasyon** | Her şey: özet, tüm başvurular, katılımcılar, giriş, su/yemek, telsiz, tüm bildirimler, çekiliş/ödüller/e-pin, ekip, fotoğraf, **yetki atama**, ayarlar |
| **KAPTAN – Departman Kaptanı** | Özet, katılımcılar, ekip, kendi departmanının bildirimleri. *Akademi* kaptanı moderatör+AKAS, *Delegasyon* kaptanı delege başvurularını görür; *Güvenlik* kaptanı giriş+telsiz, *İkram* kaptanı su/yemek, *Medya* kaptanı fotoğraf yükleme |
| **GÜVENLİK** | Giriş ekranı, telsiz, bildirim açma |
| **İKRAM PERSONELİ** | Su & yemek ekranı, bildirim açma |

- İlk GK: **fizkall34en@gmail.com** (sabit; `firestore.rules` → `isSuper()` ve `config.js` → `auth.superAdmins`).
- Diğer herkese GK, panelde **Yetkiler** sekmesinden e-postayla rol + departman + görev notu atar.
- Eski şifreli admin girişi kaldırıldı; Firebase'deki `admin@yvycal27.com` kullanıcısını silebilirsin. `admin.html` artık panele yönlendirir.

## 8 haneli Yin-Yang kod
QR yerine çalıştaya özel görsel kod: ortada yin-yang, çevresinde beyaz çizgilerle ayrılmış **8 siyah dilim** (her biri bir hane). Her dilimde 4 bit + 1 eşlik hücresi var. En dıştaki krem işaret okuma yönünü gösterir. 8. hane kontrol hanesidir.
- Okuyucu (panelde **Kodu okut**) kamerayla çalışır; döndürme, mesafe, bulanıklık ve kötü ışıkta da okur.
- Yanlış okumaya karşı eşlik + kontrol hanesi + yön işareti + çoklu oy doğrulaması var; testlerde 0 yanlış okuma.
- Kod okunmazsa 8 haneli numara ya da isim/e-posta/telefonla elle aranır.
- Kod üretimi ve çözümü: `assets/js/yycode.js`.

## Saha işlemleri
- **Giriş:** Kod okutulunca giriş kaydedilir. Kişi zaten içerideyse **kırmızı MÜKERRER GİRİŞ** uyarısı çıkar ve deneme kayda geçer. Çıkış kaydı da var; içerideki ve gelen sayısı canlı güncellenir.
- **Su & yemek:** Kişi başı kota Ayarlar'dan girilir. Her "Su ver / Yemek ver" 1 düşer; kota bitince buton kilitlenir, Firestore kuralları da kotanın aşılmasını engeller. Toplam stok girilirse içerideki kişilerin kalan hakkına göre "stok yetmeyebilir" uyarısı çıkar.
- **Gelen sayısına göre kurallar:** Ayarlar'da `100 | 100. gelene hediye` gibi kurallar tanımlanır. Sayı dolunca panelde tetiklenir ve N. gelen kişiye tek tıkla ödül atanır.
- **Çekiliş / malzeme / e-pin:** Çekiliş yalnızca alana giriş yapmışlar arasından yapılır. Kişiye özel malzeme/e-pin atanabilir, e-pinler toplu dağıtılabilir. Katılımcı ödülünü ve e-pin kodunu kimliğinde görür.
- **Telsiz:** Güvenlik ekibinin kendi arasındaki anlık mesajlar; hazır kısa mesajlar ve "Acil" işareti.
- **Saha bildirimleri:** Başlık, konum, önem (Düşük/Orta/Yüksek/Acil), departman ve açıklamayla açılır. İlgili kaptana ve GK'ya düşer; Açık → İnceleniyor → Çözüldü geçmişi tutulur.
- **Çevrimdışı:** Firestore'un cihaz önbelleği sayesinde bağlantı koptuğunda giriş, su/yemek ve mesajlar cihazda kuyruğa alınır, bağlantı gelince otomatik gönderilir. Panelin üstünde "Çevrimdışı · N işlem bekliyor" görünür. Panel ve kimlik sayfası PWA önbelleğiyle internetsiz de açılır.

## Kurulum / güncelleme
1. **Firestore kuralları:** `firestore.rules` dosyasının **tamamını** Firebase Console → Firestore → Rules'a yapıştırıp **Publish** et ya da `firebase deploy --only firestore:rules` çalıştır. Yeni roller ve koleksiyonlar bu kurallar olmadan çalışmaz.
2. **Authorized domains:** `yvycal.online`, `www.yvycal.online` ve `yingyang-pi.vercel.app` ekli olmalı.
3. Paneli ilk kez **fizkall34en@gmail.com** ile aç; `settings/event` belgesi varsayılan değerlerle otomatik oluşur.
4. **Ayarlar** sekmesinden şunları gir:
   - Başvuru türlerini aç/kapat (delege varsayılan olarak kapalı).
   - Kotalar ve stok.
   - Oturumlar, zarf/materyal kalemleri ve fotoğraf günleri.
   - Özel günler ve gelen sayısı kuralları.
5. **Yetkiler** sekmesinden ekibe rol ver; **Ekip & Takvim**'den kadroyu ve doğum günlerini ekle.

## Önizleme modu
`config.js` → `auth.firebase.apiKey` boşsa site Firebase'siz çalışır. Formlar, kimlik ve panel örnek verilerle (40 katılımcı) denenebilir; veriler yalnızca o tarayıcıda tutulur.

## Dosyalar
| Dosya | Ne işe yarar |
|---|---|
| `assets/js/config.js` | **Tek ayar dosyası:** komiteler ve soruları, iletişim, mekân, roller, departmanlar, varsayılan ayarlar, Firebase |
| `assets/js/yycode.js` | Yin-Yang kod üretici / çözücü / kamera okuyucu |
| `assets/js/fb.js` | Firebase yükleyici, çevrimdışı önbellek, ayarlar (REST), katılımcı + kod ataması |
| `assets/js/auth.js` · `form.js` | Giriş ekranı · başvuru formları |
| `assets/js/panel.js` · `paneldb.js` · `apps.js` · `panelseed.js` | Yetkili paneli · veri katmanı · başvuru modülü · önizleme verisi |
| `assets/js/kimlik.js` · `photos.js` · `ekip.js` | Dijital kimlik · fotoğraflar · ekip & takvim |
| `assets/vendor/face-api/` | Yüz eşleştirme kütüphanesi ve modelleri (MIT lisanslı, siteye gömülü) |
| `assets/fonts/` · `assets/css/fonts.css` | Siteye gömülü yazı tipleri (OFL). Google Fonts kullanılmadığı için ziyaretçi IP'si üçüncü tarafa gitmez |
| `firestore.rules` | Tüm yetki ve doğrulama kuralları |
| `tools/build.py` | HTML sayfalarını ortak şablondan üretir (`python3 tools/build.py`) |

## Veri modeli (Firestore)
`settings/event` · `roles/{e-posta}` · `applications/{tür}_{uid}` · `participants/{uid}` · `codes/{kod}` · `presence/{uid}` · `entries` · `usage/{uid}` · `dist` · `stats/dist` · `checks/{uid}` · `messages` · `incidents` · `prizes` · `team` · `photos` + `photoFull`

## Uygulama olarak ana ekrana ekleme
Site bir PWA (`site.webmanifest` + `sw.js`). Menüde ve altbilgide "📲 Uygulamayı yükle" butonu var; iPhone'da Safari → Paylaş → Ana Ekrana Ekle. Kısayollar: Moderatör, Kimliğim, Yetkili Paneli.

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
| 15 | Gizlilik politikası | `gizlilik.html` (KVKK, yüz eşleştirme için ayrı açık rıza) |
| 16 | Kullanım koşulları | `kosullar.html` |
| 17 | Çerez bildirimi | Onay verilmeden analytics yüklenmez; altbilgide "Çerez tercihleri" |
| 18 | Analytics | GA4 `G-6SW3XQZGFG` (çerez onayıyla); form adımları ve gönderim olay olarak izlenir |
| 19 | Gerçek iletişim adresi | `config.js` → `contact.venue` (mekân + adres → harita otomatik), `contact.people` (telefon + WhatsApp), `eventDate` |
| 20 | HTTPS + kendi domain | Vercel + `yvycal.online` (otomatik HTTPS) |


## Ekip alımı ve komiteler (Kasım 2026)
- **Departmanlar:** Genel Koordinasyon, Akademi, Delegasyon, Organizasyon, Saha & Güvenlik, İkram, Halkla İlişkiler (PR), Press, Finans, İnsan Kaynakları, IT (`config.js → departments`).
- **Ekip başvurusu:** `ekip-basvuru.html` — alım yapılan departmanlar `config.js → teamDepartments` içinde. Tüm departmanlarda ortak iki soru (departmana ait deneyimler, motivasyon: "Seni neden ekibimize alalım?") + her departmanın `questions` dizisindeki kendine özel 1 sorusu sorulur. İkinci departman tercihi yok. `?departman=it` gibi bir parametre ilgili departmanı seçili açar. Panelde *Ayarlar → Başvurular → Ekip* ile açılıp kapatılır.
- **Panel:** Ekip başvuruları her departman için ayrı bölümde görünür; departman kaptanları sadece kendi departmanlarının başvurularını görür.
- **Komiteler:** artık ayrı bir sayfada (`komiteler.html`); her kartın bir bağlantısı var (`komiteler.html#hannibal`). Formlarda komite seçerken çıkan "Detaylar ↗" linki ilgili karta götürür.
- **BumperMedia bildirimi:** Sitede 7. saniyede gelir, 10 saniye görünür; oturum başına bir kez gösterilir (panelde gösterilmez).
- **Departman yetkilisi (YETKILI):** Yetkiler sekmesinde rol olarak "Departman Yetkilisi" seçilir; departman + görebileceği bölümler (Başvurular, Katılımcı listesi, Giriş, Telsiz, Su & yemek, Fotoğraflar) işaretlenir. Departman kaptanları da Yetkiler sekmesini görür ve **yalnızca kendi departmanlarına**, kendi departmanlarının izinleriyle yetkili ekleyip çıkarabilir (kurallarda zorunlu). Önizlemede `panel.html?as=kapi2@ornek.com` ile başka bir rol gibi bakılabilir.
- **Uygulama olarak ekle:** Sitenin en altında her sayfada sabit bir "Uygulama olarak ekle" çubuğu durur; site uygulama olarak açılmışsa ve panelde gösterilmez. Logo/ikon dosyaları önbellek yüzünden eski logo görünmesin diye `-v2` adıyla tutuluyor.

- **Ekip başvuruları (Kasım 2026):** Ana sayfadaki "Ekip başvurularımız açıldı" bölümü tüm başvuruları tek yerde toplar; Akademi (Moderatör + AKAS) de bir departman kartı olarak burada. Kartlar `config.js → teamDepartments`'tan çizilir (`main.js → deptGrid`). Siteye ilk girişte (oturum başına bir kez) "Ekip başvurularımız açıldı!" duyurusu gelir (`main.js → announce`), ardından 7. saniyede BumperMedia bildirimi.
- **Instagram linki:** `https://yvycal.online/basvur/` — Instagram/TikTok gibi uygulama içi tarayıcılardan geleni Chrome (Android, `intent://`) ya da Safari'ye (iOS, `x-safari-https://`) aktarır, normal tarayıcıda doğrudan `ekip-basvuru.html`'e gider. `?departman=it` gibi parametreleri taşır.
- **Noel Ağacı (`agac.html`):** Google ile giren herkes kendi ağacını (isim, renk, tepe süsü) oluşturur ve `agac.html?t=<uid>` linkini paylaşır. Ziyaretçiler giriş yapmadan süs seçip mesaj bırakır. Süsler (`trees/{uid}/ornaments`) herkese açık, mesaj metinleri (`trees/{uid}/notes`) yalnızca ağacın sahibi tarafından ve **1 Ocak 2027 00:00 (TR)**'den sonra okunabilir (kurallarda zorunlu). Sahip istemediği mesajı silebilir. Görseller özgün SVG.
