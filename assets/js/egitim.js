/* =========================================================================
   EĞİTİM — Yetkili paneli içi kullanım rehberleri (yalnızca panelden açılır)
   4 rehber: Genel Koordinasyon · Departman Başkanı · Organizasyon (mail) · Finans (mail)
   ========================================================================= */
(function () {
  "use strict";

  /* Metin içinde **kalın** ve [Sekme] etiketleri desteklenir. */
  var GUIDES = [
    {
      id: "gk", title: "Genel Koordinasyon", short: "GK", tint: "blue",
      who: "Genel Koordinatörler",
      intro: "Panelin tamamını sen görürsün. Görevin sistemi kurmak, yetkileri dağıtmak, ayarları yapmak ve etkinlik günü tüm departmanları tek ekrandan izlemek.",
      sections: [
        { h: "İlk kurulum (etkinlikten önce, bir kez)", steps: [
          "[Yetkiler] sekmesinde her departman başkanını ekle: Google e-postası, ad soyad, departman ve rol **Departman Başkanı**. E-posta, kişinin siteye giriş yaptığı Google hesabıyla aynı olmalı.",
          "Güvenlik ve ikram personelini de aynı yerden ekle ya da bunu ilgili başkanlara bırak. Başkanlar kendi ekiplerine yalnızca kendi departmanlarının izinlerini verebilir.",
          "[Ayarlar] sekmesinde kişi başı **su ve yemek kotasını**, toplam stokları, **oturumları** (her satıra bir oturum), **zarf / materyal kalemlerini**, özel günleri ve fotoğraf günlerini gir. Kaydettiğin an tüm cihazlarda geçerli olur.",
          "Başvuruların açık mı kapalı mı olduğunu da [Ayarlar] sekmesinden kontrol et.",
          "[Ekip & Takvim] sekmesine ekip üyelerini, görevlerini ve doğum günlerini ekle; yaklaşan günler otomatik listelenir."
        ], tips: ["Bir kişiye yanlış yetki verdiysen [Yetkiler] sekmesinden düzenle; değişiklik anında geçerli olur.", "Panelin ana sayfası kişinin rolüne göre şekillenir. Bir başkan, yetkisi olmayan sekmeyi hiç görmez."] },
        { h: "Başvuru dönemi", steps: [
          "[Başvurular] sekmesinde tüm departmanların başvurularını görürsün. Her departman başkanı yalnızca kendi departmanınınkini görür.",
          "**Kabul** vermek için en az 10 karakterlik bir açıklama yazmak zorunlu; kartın üstünde kabul edenin adı ve gerekçesi görünür. Bu, kararların izlenebilir olması için.",
          "**Ret** verirken \"kibar bilgilendirme maili gönder\" kutusu işaretliyse adaya markalı bir ret maili otomatik gider.",
          "Listeyi CSV olarak indirebilirsin (Kabul Eden ve Kabul Açıklaması sütunları dahil).",
          "[Kayıtlılar] sekmesinde siteye kayıt olan herkesi görür, gerektiğinde **ban** verirsin. Banlanan kişi siteye girdiğinde engel ekranı görür."
        ] },
        { h: "Etkinlik günü: sabah", check: [
          "Tüm başkanlar panele girebiliyor mu? (Herkes kendi telefonunda bir kez giriş yapsın.)",
          "[Ayarlar] içindeki kota, stok ve oturumlar doğru mu?",
          "Güvenlik kapıda kod okutmayı denedi mi? ([Giriş] sekmesi)",
          "İkram ekibi bir test kodu okuttu mu? ([Su & Yemek] sekmesi)",
          "Press ekibi fotoğraf yükleyebiliyor mu?",
          "Telsiz kanalında herkes var mı?"
        ] },
        { h: "Etkinlik günü: gün boyunca", steps: [
          "[Özet] sekmesi canlı tablondur: içeride kaç kişi var, kaç kişi geldi, su/yemek stoğu, son hareketler.",
          "Ekranın üstünde kırmızı uyarı çıkarsa öncelik odur: **stok bitti**, **stok yetmeyebilir** ya da **acil/yüksek saha bildirimi açık**.",
          "[Saha Bildirimleri] sekmesinde açık olayları takip et; bir olayı İnceleniyor → Çözüldü olarak işaretleyen kişi kaydedilir.",
          "[Çekiliş & Ödüller] sekmesinde \"bugün gelen herkes\", \"içeride olanlar\" ya da \"içerideki delegeler\" havuzundan çekiliş yaparsın; e-pin ve malzeme ödüllerini kişiye atarsın."
        ], tips: ["İnternet koparsa panel çalışmaya devam eder: kod okutma ve kayıtlar cihazda sıraya alınır, bağlantı gelince kendiliğinden gönderilir. Sayfayı kapatma."] },
        { h: "Acil durum akışı", steps: [
          "Olayı gören kişi [Saha Bildirimleri] sekmesinden **Acil** önemle bildirim açar, konumu yazar.",
          "Güvenlik başkanı telsizden ekibi yönlendirir; GK ve tüm başkanların ekranında kırmızı uyarı çıkar.",
          "Sağlık gerekiyorsa önce 112 aranır, sonra bildirim güncellenir. Panel bir iletişim aracıdır, acil çağrının yerine geçmez.",
          "Olay bitince bildirim **Çözüldü** yapılır; gün sonu raporuna not düşülür."
        ] },
        { h: "Gün sonu", check: [
          "[Katılımcılar] listesini CSV olarak indir (giriş saatleri, su/yemek kullanımı dahil).",
          "Açık kalan saha bildirimlerini kapat ya da devret.",
          "Çekiliş kazananlarının ödüllerini teslim edildi olarak işaretle.",
          "Press'in fotoğrafları yüklediğini kontrol et.",
          "Başkanlardan kısa bir gün sonu notu iste."
        ] },
        { h: "Ziyaretçi istatistikleri", steps: [
          "[Ziyaretçiler] sekmesinde siteye kaç kişinin girdiğini, nereden geldiğini (Instagram, WhatsApp, Google…), hangi il ve ilçeden girdiğini görürsün.",
          "Konum IP'ye dayalı tahmindir; mobil hatlarda çoğu zaman İstanbul ya da Ankara görünür. Kişi bazlı bilgi tutulmaz."
        ] }
      ]
    },
    {
      id: "baskan", title: "Departman Başkanı", short: "Başkan", tint: "red",
      who: "Tüm departman başkanları",
      intro: "Panelde kendi departmanını yönetirsin: başvuruları değerlendirir, ekibine yetki verir, sahada bildirimleri takip edersin. Aşağıda önce panelin ortak kısmı, sonra her departmanın saha rehberi var.",
      sections: [
        { h: "Panele giriş", steps: [
          "yvycal.online/panel.html adresine gir, Google hesabınla oturum aç. Bu, GK'nın seni eklediği e-posta olmalı.",
          "Telefonuna ana ekrana ekle: tarayıcı menüsü → \"Ana ekrana ekle\". Etkinlik günü uygulama gibi açılır.",
          "Alt menüde en sık kullandığın sekmeler, \"Menü\" altında tamamı var. Görmediğin sekmeye yetkin yoktur; gerekiyorsa GK'ya yaz."
        ] },
        { h: "Başvuruları değerlendirme", steps: [
          "[Başvurular] sekmesinde yalnızca kendi departmanının başvurularını görürsün.",
          "Kartı aç, cevapları oku. **Kabul** için en az 10 karakterlik gerekçe yazmak zorunlu (ör. \"Tasarım portfolyosu güçlü, Figma deneyimi var\").",
          "**Ret** verirken bilgilendirme maili kutusunu açık bırakırsan adaya kibar, markalı bir mail gider. Kapatırsan mail gitmez.",
          "Emin değilsen karar vermeden bırak; diğer başkanlar ve GK da görebilir."
        ], tips: ["Ret mailinde kişisel not yoktur, standart ve naziktir. Ret mailleri İnsan Kaynakları adına gider; özel bir açıklama gerekiyorsa İK'dan mail atmasını iste."] },
        { h: "Ekibine yetki verme", steps: [
          "[Yetkiler] sekmesinde \"Yetki ver / güncelle\" formunu kullan: ekip üyesinin Google e-postası, adı, departmanı.",
          "Hangi bölümleri görebileceğini işaretle. Yalnızca kendi departmanının varsayılan izinlerini ve Katılımcı listesini verebilirsin.",
          "Görev notu yazarsan kişinin dijital kimlik kartında görünür (ör. \"Kapı 2 sorumlusu\")."
        ] },
        { h: "Saha bildirimleri (herkes için)", steps: [
          "[Saha Bildirimleri] sekmesinden olay ya da talep aç: başlık, açıklama, konum, önem (Düşük · Orta · Yüksek · Acil) ve ilgili departman.",
          "Kendi departmanına gelen bildirimleri takip et: üstlen → İnceleniyor → Çözüldü.",
          "Acil ve Yüksek bildirimler GK'nın ve tüm başkanların ekranında kırmızı uyarı olarak çıkar; gereksiz yere kullanma."
        ] }
      ],
      depts: [
        { d: "Akademi", tools: ["Başvurular", "Katılımcılar", "Saha Bildirimleri"],
          before: ["Moderatör ve AKAS listesini netleştir; her komiteye kimin gideceği belli olsun.", "Komite salonlarını ve oturum saatlerini GK ile [Ayarlar] içindeki oturumlara işlet.", "Kriz simülasyonlarının (Odyssey, Hannibal) zaman çizelgesini ekipte paylaş."],
          during: ["Her oturum başında [Katılımcılar] sekmesinde oturum yoklaması al: kişiyi bul, ilgili oturumu işaretle.", "Komitede eksik moderatör, salon ya da teknik sorun olursa Saha Bildirimi aç (ilgili departman: Organizasyon ya da IT).", "Kriz simülasyonunda süre aşımı olursa GK'ya telsiz/bildirimle haber ver."],
          after: ["Oturum yoklamalarını kontrol et, eksikleri tamamla.", "Komitelerden çıkan notları ve ödül adaylarını GK'ya ilet."] },
        { d: "Delegasyon", tools: ["Başvurular", "Katılımcılar", "Saha Bildirimleri"],
          before: ["Delegelerin komite dağılımını son kez kontrol et.", "Zarf, materyal ve yaka kartı sayısını katılımcı sayısıyla karşılaştır."],
          during: ["Karşılamada delegenin adını ya da kodunu [Katılımcılar] sekmesinde ara; zarf, materyal ve yaka kartını verdikçe işaretle. Böylece kimse iki kez almaz.", "Kaybolan delege, yanlış komite gibi durumlarda Saha Bildirimi aç.", "Delegelerin sorularını yanıtlayan bir \"danışma\" noktası belirle."],
          after: ["Materyal almayan delegeleri listeden filtrele, eksikleri tamamla.", "Delege geri bildirimlerini topla."] },
        { d: "Organizasyon", tools: ["Başvurular", "Mail", "Saha Bildirimleri"],
          before: ["Yer, salon ve kurum başvurularını (üniversite, okul, belediye) [Mail] sekmesindeki \"Üniversite iş birliği / yer talebi\" şablonuyla yap.", "Mekân, ses, ışık ve salon düzeni için kontrol listesini hazırla.", "Gelen mailleri günlük kontrol et (ayrıntısı Organizasyon rehberinde).", "Akış (program) ve oturum saatlerini tüm başkanlarla paylaş."],
          during: ["Program akışını yönet; gecikmeleri başkanlara bildir.", "Salon, mikrofon, projeksiyon gibi sorunlar için IT ve Saha ekibine bildirim aç.", "Misafir ve konuşmacıları PR ile birlikte karşıla."],
          after: ["Teşekkür maillerini [Mail] sekmesinden gönder.", "Mekânın teslimini kontrol et."] },
        { d: "Saha & Güvenlik", tools: ["Giriş", "Telsiz", "Saha Bildirimleri", "Katılımcılar"],
          before: ["Kapı ve görev dağılımını yap; her kapıya en az bir kişi telefonla kod okutacak.", "Ekibine [Giriş] ve [Telsiz] yetkisini ver.", "Bir test kodu okutup kamera iznini herkesin telefonunda dene."],
          during: ["Kapıda [Giriş] sekmesinde \"Kodu okut\": katılımcının dijital kimliğindeki Yin-Yang kodunu kameraya göster. Yeşil = giriş tamam.", "**Kırmızı uyarı** mükerrer giriş demektir: kişi zaten içeride görünüyor. Kimliğini kontrol et, gerekirse sorumluya haber ver.", "Kod okunmazsa isim, telefon ya da kodun rakamlarıyla ara.", "Dışarı çıkan kişi için \"Çıkış kaydet\"e bas; içerideki sayı böyle doğru kalır.", "Ekip içi iletişim [Telsiz] sekmesinden: hazır mesajlar (\"Kapı yoğun, destek lazım\", \"Durum normal\"…) tek dokunuşla gider.", "Olaylar için Saha Bildirimi aç; acil durumda önce 112."],
          after: ["İçeride görünen ama çıkmış kişileri kontrol et.", "Gün içindeki olayları kapat, kısa rapor yaz."] },
        { d: "İkram", tools: ["Su & Yemek", "Saha Bildirimleri"],
          before: ["GK ile kişi başı su/yemek kotasını ve toplam stoğu [Ayarlar] içine gir.", "Dağıtım noktasındaki herkesin telefonunda [Su & Yemek] sekmesinin açıldığını kontrol et."],
          during: ["Katılımcının kodunu okut, **su** ya da **yemek** seç. Sistem kalan hakkı gösterir; hakkı biten kişiye uyarı çıkar.", "Ekranın üstünde \"stok yetmeyebilir\" ya da \"stok bitti\" uyarısı çıkarsa GK'ya haber ver.", "Özel beslenme ihtiyaçları için ayrı bir not tut."],
          after: ["Kalan stoğu say, GK'ya ilet.", "Dağıtım sayısıyla stok farkını kontrol et."] },
        { d: "Halkla İlişkiler (PR)", tools: ["Başvurular", "Saha Bildirimleri"],
          before: ["Konuşmacı, misafir ve sponsor listesini hazırla.", "Paylaşım takvimini Press ile birlikte planla."],
          during: ["Misafirleri karşıla, gerekli salona yönlendir.", "Sosyal medyada anlık paylaşım yap; fotoğraf için Press'ten iste.", "Sponsor alanlarının görünürlüğünü kontrol et."],
          after: ["Teşekkür paylaşımlarını ve sponsor etiketlerini yap.", "Misafirlere teşekkür maili için Organizasyon'a liste ver."] },
        { d: "Press", tools: ["Başvurular", "Fotoğraflar", "Saha Bildirimleri"],
          before: ["Çekim planını yap: oturumlar, açılış, kriz simülasyonları, ödül töreni.", "Ekibine [Fotoğraflar] yetkisini ver."],
          during: ["Fotoğrafları [Fotoğraflar] sekmesinden yükle; sistem boyutu otomatik küçültür.", "Fotoğrafta görünmek istemediğini söyleyen katılımcılara saygı göster; o kareleri yükleme.", "Yükledikçe katılımcılar sitede filtreleyerek ya da yüz eşleştirmeyle kendi fotoğraflarını bulabilir."],
          after: ["En iyi kareleri PR'a ilet.", "Yanlış ya da bulanık kareleri sil."] },
        { d: "Finans", tools: ["Başvurular", "Mail", "Saha Bildirimleri"],
          before: ["Bütçe kalemlerini ve sponsor ödemelerini kendi tablonuzda takip edin; panel para bilgisi tutmaz.", "Sponsor ve tedarikçi yazışmalarını [Mail] sekmesinden yapın (ayrıntısı Finans rehberinde)."],
          during: ["Gün içi harcamaların fişini/faturasını hemen fotoğrafla ve kaydet.", "Acil satın alma gerekiyorsa GK onayı al, Saha Bildirimiyle kaydını düş."],
          after: ["Tüm fiş ve faturaları topla, gün sonu harcama özetini GK'ya ilet.", "Sponsorlara teşekkür ve fatura yazışmalarını tamamla."] },
        { d: "İnsan Kaynakları", tools: ["Başvurular", "Mail", "Ekip & Takvim", "Saha Bildirimleri"],
          before: ["Vardiya ve görev listesini hazırla; kim, nerede, hangi saatte.", "[Ekip & Takvim] sekmesinde ekip bilgilerinin güncel olduğunu kontrol et."],
          during: ["Sabah ekip yoklaması al; gelmeyenleri başkanına bildir.", "Reddedilen adaylara ret bilgilendirme maili İK gönderir: [Başvurular] sekmesinde Ret olan başvurunun altındaki \"Adaya gönder\" düğmesi. Adaydan gelen yanıtları [Mail] sekmesinden takip et.", "Yorulan, sorun yaşayan ekip üyeleri için değişim ayarla.", "Ekip içi anlaşmazlıklarda arabulucu ol, gerekirse GK'ya taşı."],
          after: ["Ekipten kısa geri bildirim topla.", "Öne çıkan üyeleri GK'ya bildir."] },
        { d: "IT", tools: ["Başvurular", "Saha Bildirimleri"],
          before: ["Kapı ve ikram telefonlarında paneli test et: giriş, kamera izni, ana ekrana ekleme.", "Mekânın internetini ve yedek hotspot'u kontrol et.", "Projeksiyon, ses ve sunum bilgisayarlarını hazırla."],
          during: ["Kod okunmuyorsa: tarayıcının kamera iznini aç, ekranı aydınlat, olmazsa elle arama yap.", "Panel donarsa sayfayı yenile; internet yoksa kayıtlar telefonda sırada bekler, sayfayı kapatma.", "Yetki hatası (\"İşlem kaydedilemedi\") alan kişiyi GK'ya yönlendir: yetkisi eksik olabilir.", "Salon tekniği için gelen bildirimleri üstlen."],
          after: ["Ödünç cihazları topla.", "Gün içinde yaşanan teknik sorunları not et."] }
      ]
    },
    {
      id: "org", title: "Organizasyon · Mail", short: "Organizasyon", tint: "teal",
      who: "Organizasyon başkanı ve ekibi",
      intro: "info@yvycal.online kutusu panelin içinde. Gelen mailleri okur, yanıtlar ve hazır şablonlarla yeni mail gönderirsin. Giden her mail sitenin siyah-kırmızı tasarımıyla gider.",
      sections: [
        { h: "Mail kutusunu açma", steps: [
          "Panelde alt menüdeki **Mail** ya da Menü → [Mail].",
          "Üstte **Gelen** ve **Gönderilen** sekmeleri var. Listede gönderen, konu ve tarih görünür; okunmamışlar kalın.",
          "Bir maile dokununca açılır. Tasarımlı (HTML) mailler güvenli bir çerçevede gösterilir, ekler indirilebilir.",
          "**Yenile** ile yeni mailleri çek. Kutuya GK, Organizasyon, Finans ve İnsan Kaynakları erişir. Görev dağılımı: **yer ve kurum başvuruları Organizasyon**, **sponsorluk Finans**, **ret mailleri İnsan Kaynakları**."
        ] },
        { h: "Yanıtlama", steps: [
          "Açık mailde **Yanıtla**'ya bas. Konu ve alıcı otomatik dolar, yanıt aynı konuşma zincirine eklenir.",
          "Kısa, net ve saygılı yaz. Hitapla başla, imzayla bitir: \"Yin ve Yang Çalıştayı Organizasyon Ekibi\".",
          "Gönderilen her mail otomatik olarak **Gönderilen** klasörüne kaydedilir."
        ], tips: ["Gelen maillere 24 saat içinde dönmeye çalış. Cevabı bilmiyorsan \"Konuyu ilgili ekibimize iletiyoruz\" diye kısa bir ara yanıt ver."] },
        { h: "Yeni mail ve şablonlar", steps: [
          "**Yeni mail** → alıcı, konu, metin.",
          "**Şablon** menüsünden hazır metin seç; konu ve metin otomatik dolar, sonra düzenleyebilirsin:",
          "• **Üniversite iş birliği / yer talebi:** salon, mekân ve kurum başvuruları için; tanıtım dosyası (PDF) otomatik eklenir.",
          "• **Taiji oyunu duyurusu:** maile \"Taiji'yi oyna\" düğmesi eklenir.",
          "• **Sponsorluk** ve **fatura** şablonları Finans'ındır; sponsor yazışmalarını Organizasyon yapmaz, Finans'a yönlendirir.",
          "Metinde satır başına \"• \" koyarsan maildeki şık bir liste olur; \"> \" ile başlayan satır alıntı kutusu olur; web adresleri otomatik link olur.",
          "Göndermeden önce alıcıyı iki kez kontrol et. Gönderilen mail geri alınamaz."
        ] },
        { h: "Otomatik giden mailler", steps: [
          "Başvurulara **Ret** verilirken bilgilendirme kutusu açıksa adaya kibar bir ret maili info@ adresinden, **İnsan Kaynakları Ekibi** imzasıyla otomatik gider. Ret yazışmaları İK'nın işidir; Organizasyon ayrıca yazmaz.",
          "Tüm kayıtlılara toplu mail yalnızca süper yetkiliden gönderilebilir. Toplu duyuru gerekiyorsa metni hazırlayıp Enes'e ilet."
        ] },
        { h: "Mail kuralları", check: [
          "Kişisel bilgileri (telefon, T.C., adres) mail metnine yazmıyorum.",
          "Birden fazla kişiye yazıyorsam alıcıları birbirine göstermiyorum; tek tek gönderiyorum.",
          "Resmî kurumlara (üniversite, belediye) şablondaki resmî dili koruyorum.",
          "Ek gönderiyorsam doğru dosya olduğunu kontrol ediyorum.",
          "Şüpheli maillerdeki linklere tıklamıyorum, şifre ya da kod paylaşmıyorum."
        ] },
        { h: "Sorun giderme", steps: [
          "\"Mail kutusu açılamadı\" hatası: sayfayı yenile; devam ederse GK ya da IT'ye haber ver (sunucu bağlantısı ya da şifre değişmiş olabilir).",
          "Mail gitmedi gibi görünüyorsa önce **Gönderilen** klasörüne bak.",
          "Çok sayıda mailin aynı anda gönderilmesi günlük gönderim sınırına takılabilir; toplu işleri birkaç güne yay."
        ] }
      ]
    },
    {
      id: "finans", title: "Finans · Mail", short: "Finans", tint: "amber",
      who: "Finans başkanı ve ekibi",
      intro: "Sponsorlar, tedarikçiler ve ödemelerle ilgili yazışmaları info@yvycal.online adresinden panel içinden yaparsın. Panel para ya da banka bilgisi tutmaz; hesaplar kendi tablonuzda kalır.",
      sections: [
        { h: "Mail sekmesine erişim", steps: [
          "Finans başkanı ve Finans yetkilileri artık panelde **Mail** sekmesini görür.",
          "Kutu ortaktır: GK, Organizasyon ve İnsan Kaynakları da aynı mailleri görür. Sponsorluk yazışmaları yalnızca Finans'ın işidir. Yanıt vermeden önce başkasının yanıtlayıp yanıtlamadığını **Gönderilen**'den kontrol et.",
          "Okuma, yanıtlama ve yeni mail gönderme adımları Organizasyon rehberindekiyle aynı."
        ] },
        { h: "Sponsor yazışması", steps: [
          "**Yeni mail** → Şablon: **Sponsorluk teklifi**. Tanıtım dosyası otomatik eklenir.",
          "Köşeli parantezli yerleri doldur: firma adı ve varsa görüşmek istediğiniz kişi.",
          "Sponsorluk paketlerinin ayrıntısını (tutar, görünürlük) ilk mailde değil, görüşme ya da dönüş geldikten sonra paylaş.",
          "Olumlu dönüş geldiğinde GK'yı bilgilendir; anlaşma şartları yazılı olarak mailde kalsın."
        ] },
        { h: "Tedarikçi ve ödemeler", steps: [
          "**Yeni mail** → Şablon: **Tedarikçi fatura / ödeme bilgisi**. Hizmet ya da ürünü ve tarihi yaz.",
          "Fatura bilgilerini (unvan, vergi no) GK'dan aldığın güncel bilgilerle doldur.",
          "Banka hesap bilgisi (IBAN) değişikliği bildiren maillere güvenme; değişikliği telefonla doğrulamadan ödeme yapma.",
          "Gelen fatura ve dekontları indirip kendi klasörünüze kaydedin."
        ], tips: ["Ödeme ve tutar bilgilerini yalnızca ilgili kişiyle yazış; toplu maillerde asla paylaşma."] },
        { h: "Finans kuralları", check: [
          "Her harcamanın fişi ya da faturası var.",
          "Sponsor anlaşmaları mailde yazılı.",
          "IBAN değişikliklerini telefonla doğruluyorum.",
          "Kişisel ve banka bilgilerini sohbet gruplarında paylaşmıyorum.",
          "Haftalık harcama özetini GK'ya gönderiyorum."
        ] },
        { h: "Etkinlik günü", steps: [
          "Gün içi harcamaların fişini hemen fotoğrafla; gün sonunda hepsini topla.",
          "Acil satın alma gerekiyorsa GK'dan onay al ve [Saha Bildirimleri] sekmesine kısa bir kayıt düş.",
          "Etkinlikten sonra sponsorlara teşekkür maili ve gerekiyorsa fatura yazışmasını tamamla."
        ] }
      ]
    }
  ];

  var esc = function (s) { return window.YYesc ? window.YYesc(s) : String(s); };
  function fmt(s) {
    return esc(s).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\[([^\]]{2,30})\]/g, '<span class="eg-tab">$1</span>');
  }
  function lsGet(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var KEY = "yy-egitim";

  function mine(ctx) {
    var r = ctx.role || {}, d = r.dept || "";
    if (!r.role) return "";
    if (r.role === "GK") return "gk";
    if (d === "Organizasyon") return "org";
    if (d === "Finans") return "finans";
    return "baskan";
  }
  function checkList(gid, si, items, done) {
    return '<ul class="eg-check">' + items.map(function (t, i) {
      var k = gid + ":" + si + ":" + i;
      return '<li><label><input type="checkbox" data-ck="' + k + '"' + (done[k] ? " checked" : "") + '><span>' + fmt(t) + '</span></label></li>';
    }).join("") + '</ul>';
  }
  function sectionHtml(g, s, si, done) {
    var h = '<section class="eg-sec" id="eg-' + g.id + '-' + si + '"><h2><span class="eg-n">' + (si + 1) + '</span>' + esc(s.h) + '</h2>';
    if (s.steps) h += '<ol class="eg-steps">' + s.steps.map(function (t) { return t.indexOf("• ") === 0 ? '<li class="sub">' + fmt(t.slice(2)) + '</li>' : '<li>' + fmt(t) + '</li>'; }).join("") + '</ol>';
    if (s.check) h += checkList(g.id, si, s.check, done);
    if (s.tips) h += s.tips.map(function (t) { return '<p class="eg-tip">' + fmt(t) + '</p>'; }).join("");
    return h + '</section>';
  }
  function deptHtml(g, done, myDept) {
    var hasMine = g.depts.some(function (x) { return x.d === myDept; });
    var list = g.depts.slice().sort(function (a, b) { return (b.d === myDept) - (a.d === myDept); });
    return '<section class="eg-sec" id="eg-saha"><h2><span class="eg-n">★</span>Departmanlara göre saha rehberi</h2>' +
      '<p class="muted">Kendi departmanın en üstte ve açık gelir. Diğerlerine de göz at: sahada kimin ne yaptığını bilmek işi hızlandırır.</p>' +
      list.map(function (x, i) {
        var key = "d" + x.d;
        return '<details class="eg-dept"' + (x.d === myDept || (!hasMine && i === 0) ? " open" : "") + '><summary><b>' + esc(x.d) + '</b>' + (x.d === myDept ? '<span class="tag in">Senin departmanın</span>' : '') +
          '<span class="eg-tools">' + x.tools.map(function (t) { return '<span class="eg-tab">' + esc(t) + '</span>'; }).join("") + '</span></summary>' +
          '<div class="eg-cols"><div><h3>Etkinlikten önce</h3>' + checkList(g.id, key + "b", x.before, done) + '</div>' +
          '<div><h3>Etkinlik günü</h3>' + checkList(g.id, key + "g", x.during, done) + '</div>' +
          '<div><h3>Gün sonu</h3>' + checkList(g.id, key + "a", x.after, done) + '</div></div></details>';
      }).join("") + '</section>';
  }
  function progress(g, done) {
    var all = 0, ok = 0;
    Object.keys(done).forEach(function (k) { if (k.indexOf(g.id + ":") === 0 && done[k]) ok++; });
    (g.sections || []).forEach(function (s) { if (s.check) all += s.check.length; });
    (g.depts || []).forEach(function (d) { all += d.before.length + d.during.length + d.after.length; });
    return { all: all, ok: Math.min(ok, all) };
  }

  var cur = null;
  var PUB = "https://www.yvycal.online/egitim.html", STANDALONE = false;
  function setHash() { try { history.replaceState(null, "", STANDALONE ? (cur ? "#" + cur : location.pathname) : "#egitim" + (cur ? "/" + cur : "")); } catch (e) {} }
  function copy(txt, btn) {
    var done = function () { var o = btn.textContent; btn.textContent = "Kopyalandı ✓"; setTimeout(function () { btn.textContent = o; }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, function () { prompt("Linki kopyala:", txt); });
    else prompt("Linki kopyala:", txt);
  }
  function render(el, ctx) {
    if (window.YYegitimStart) { var w = window.YYegitimStart; window.YYegitimStart = null; cur = GUIDES.some(function (x) { return x.id === w; }) ? w : null; }
    setHash();
    var done = lsGet(KEY), my = mine(ctx), myDept = (ctx.role || {}).dept || "";
    if (!cur) {
      el.innerHTML = '<div class="p-h"><h1>Eğitim</h1><p class="muted">Paneli ve sahayı nasıl kullanacağını anlatan rehberler.</p></div>' +
        '<div class="eg-grid">' + GUIDES.map(function (g) {
          var p = progress(g, done);
          return '<button class="eg-card eg-' + g.tint + (g.id === my ? " mine" : "") + '" data-g="' + g.id + '"><span class="eg-k">' + esc(g.short.charAt(0)) + '</span>' +
            '<b>' + esc(g.title) + '</b><small>' + esc(g.who) + '</small>' + (g.id === my ? '<span class="tag in">Senin rolün</span>' : '') +
            '<span class="eg-bar"><i style="width:' + (p.all ? Math.round(p.ok / p.all * 100) : 0) + '%"></i></span><em>' + p.ok + ' / ' + p.all + ' kontrol</em></button>';
        }).join("") + '</div>' +
        '<div class="eg-links"><h2 class="p-sub">Rehber linkleri</h2>' + GUIDES.map(function (g) { return '<div class="eg-link"><span><b>' + esc(g.title) + '</b><code>' + esc(PUB + "#" + g.id) + '</code></span><button class="btn sm ghost" data-copy="' + esc(PUB + "#" + g.id) + '">Kopyala</button></div>'; }).join("") + '</div>' +
        '<p class="eg-foot muted">Linkler herkese açıktır; giriş gerekmez. Kontrol listelerindeki işaretler bu cihazda saklanır; her etkinlik günü \"Sıfırla\" ile baştan başlayabilirsin.</p>';
      Array.prototype.forEach.call(el.querySelectorAll("[data-g]"), function (b) { b.onclick = function () { cur = b.getAttribute("data-g"); render(el, ctx); window.scrollTo(0, 0); }; });
      Array.prototype.forEach.call(el.querySelectorAll("[data-copy]"), function (b) { b.onclick = function () { copy(b.getAttribute("data-copy"), b); }; });
      return;
    }
    var g = GUIDES.filter(function (x) { return x.id === cur; })[0];
    var p = progress(g, done);
    var toc = (g.sections || []).map(function (s, i) { return '<a href="#eg-' + g.id + '-' + i + '" data-to="eg-' + g.id + '-' + i + '">' + esc(s.h) + '</a>'; });
    if (g.depts) toc.push('<a href="#eg-saha" data-to="eg-saha">Departmanlara göre saha rehberi</a>');
    el.innerHTML = '<div class="eg-top p-keep"><button class="btn sm ghost" id="eg-back">← Rehberler</button><span><button class="btn sm ghost" id="eg-link">Linki kopyala</button> <button class="btn sm ghost" id="eg-reset">Sıfırla</button></span></div>' +
      '<header class="eg-head eg-' + g.tint + '"><span class="eg-k">' + esc(g.short.charAt(0)) + '</span><div><p class="eyebrow">Eğitim · ' + esc(g.who) + '</p><h1>' + esc(g.title) + '</h1><p>' + esc(g.intro) + '</p>' +
      '<span class="eg-bar"><i style="width:' + (p.all ? Math.round(p.ok / p.all * 100) : 0) + '%"></i></span><small class="muted">' + p.ok + ' / ' + p.all + ' kontrol tamam</small></div></header>' +
      '<nav class="eg-toc">' + toc.join("") + '</nav>' +
      (g.sections || []).map(function (s, i) { return sectionHtml(g, s, i, done); }).join("") +
      (g.depts ? deptHtml(g, done, myDept) : "") +
      '<div class="eg-next">' + GUIDES.filter(function (x) { return x.id !== g.id; }).map(function (x) { return '<button class="btn sm ghost" data-g="' + x.id + '">' + esc(x.title) + ' →</button>'; }).join("") + '</div>';
    el.querySelector("#eg-back").onclick = function () { cur = null; render(el, ctx); window.scrollTo(0, 0); };
    el.querySelector("#eg-link").onclick = function () { copy(PUB + "#" + g.id, this); };
    el.querySelector("#eg-reset").onclick = function () {
      if (window.confirm && !confirm("Bu rehberdeki tüm işaretler silinsin mi?")) return;
      var d = lsGet(KEY); Object.keys(d).forEach(function (k) { if (k.indexOf(g.id + ":") === 0) delete d[k]; }); lsSet(KEY, d); render(el, ctx);
    };
    Array.prototype.forEach.call(el.querySelectorAll("[data-g]"), function (b) { b.onclick = function () { cur = b.getAttribute("data-g"); render(el, ctx); window.scrollTo(0, 0); }; });
    Array.prototype.forEach.call(el.querySelectorAll("[data-to]"), function (a) { a.onclick = function (e) { e.preventDefault(); var t = document.getElementById(a.getAttribute("data-to")); if (t) t.scrollIntoView({ behavior: "smooth", block: "start" }); }; });
    Array.prototype.forEach.call(el.querySelectorAll("[data-ck]"), function (c) {
      c.onchange = function () {
        var d = lsGet(KEY); if (c.checked) d[c.getAttribute("data-ck")] = 1; else delete d[c.getAttribute("data-ck")]; lsSet(KEY, d);
        var q = progress(g, d), bar = el.querySelector(".eg-head .eg-bar i"), sm = el.querySelector(".eg-head small");
        if (bar) bar.style.width = (q.all ? Math.round(q.ok / q.all * 100) : 0) + "%"; if (sm) sm.textContent = q.ok + " / " + q.all + " kontrol tamam";
      };
    });
  }
  function mount(el) {
    STANDALONE = true;
    var go = function () { var h = (location.hash || "").replace("#", ""); cur = GUIDES.some(function (x) { return x.id === h; }) ? h : null; render(el, {}); };
    window.addEventListener("hashchange", go); go();
  }
  window.YYegitim = { render: render, mount: mount, guides: GUIDES };
})();
