/* =========================================================================
   YİN VE YANG ÇALIŞTAYI 2027 — AKADEMİ BAŞVURU SİSTEMİ
   TEK AYAR DOSYASI: Komiteler, sorular, iletişim, tarihler hep burada.
   "DÜZENLE" yazan satırları yayına almadan önce mutlaka doldurun.
   ========================================================================= */
window.YY = {
  /* ---- Site ---- */
  siteName: "Yin ve Yang Çalıştayı 2027",
  shortName: "YVYÇAL'27",
  siteUrl: "https://yingyang-eb49b.web.app", // Kendi alan adını bağlarsan değiştir (tools/build.py → SITE ile aynı olmalı)

  /* Başvurular Firebase Firestore'a ("applications" koleksiyonu) kaydedilir.
     (Eski Google Apps Script desteği: endpoint doluysa ve Firebase yoksa kullanılır.) */
  endpoint: "",

  /* ---- Giriş (Firebase Authentication) ----
     Başvuru formları açılmadan önce Google ya da e-posta/şifre ile giriş istenir.
     Firebase Console → Proje ayarları → Genel → "Uygulamalarınız" → Web uygulaması
     → firebaseConfig nesnesini aşağıya yapıştırın. Boş bırakılırsa ÖNİZLEME modunda
     giriş simüle edilir. */
  auth: {
    required: true,
    requireEmailVerification: true, // e-posta/şifre ile kayıt olanlar e-postasını doğrulamadan başvuramaz
    firebase: {
      apiKey: "AIzaSyBGtSXgvQ-k8zWPA3tUlpXtmFdnTe7-rew",
      authDomain: "yingyang-eb49b.firebaseapp.com",
      projectId: "yingyang-eb49b",
      storageBucket: "yingyang-eb49b.firebasestorage.app",
      messagingSenderId: "612461116098",
      appId: "1:612461116098:web:a68375bec9602774ac595b",
      measurementId: "G-6SW3XQZGFG"
    },
    /* Admin paneli: şifreyle giriş bu hesapla yapılır (Firebase Console'da oluşturulmalı).
       adminGoogleEmails: Google ile admin paneline girebilecek hesaplar.
       Bu listeleri değiştirirsen firestore.rules dosyasını da aynı şekilde güncelle. */
    adminEmail: "admin@yvycal27.com",
    adminGoogleEmails: ["yycal27@gmail.com"]
  },

  /* ---- Analytics (yalnızca çerez onayı verilirse yüklenir) ---- */
  analytics: {
    ga4: "G-6SW3XQZGFG" // Firebase/Google Analytics ölçüm kimliği
  },

  /* ---- İletişim (site altbilgisi, iletişim bölümü, gizlilik metni) ---- */
  contact: {
    email: "yycal27@gmail.com",
    instagram: "yvycal",
    organizer: "Yin ve Yang Çalıştayı Düzenleme Kurulu", // KVKK veri sorumlusu adı

    /* Etkinlik yeri — doldurulunca adres ve harita otomatik görünür */
    venue: {
      name: "",     // DÜZENLE: ör. "X Lisesi Konferans Salonu"
      address: "",  // DÜZENLE: ör. "Göztepe Mah. Atatürk Cad. No:40, 34810 Beykoz / İstanbul"
      mapQuery: ""  // İsteğe bağlı: haritada farklı bir arama gerekiyorsa (boşsa ad + adres kullanılır)
    },

    /* Sorumlular — telefon + WhatsApp butonuyla listelenir. İstediğin kadar ekle. */
    people: [
      // { name: "Ad Soyad", role: "Genel Koordinatör", phone: "+90 5xx xxx xx xx", whatsapp: true },
      // { name: "Ad Soyad", role: "Akademi Sorumlusu", phone: "+90 5xx xxx xx xx", whatsapp: true }
    ]
  },

  /* Etkinlik tarihi (iletişim bölümünde görünür) */
  eventDate: "", // DÜZENLE: ör. "13–14 Mart 2027, Cumartesi–Pazar" — boşsa "Yakında açıklanacak"

  /* ---- Başvuru tarihleri ---- */
  applicationsOpen: true,
  deadline: "", // DÜZENLE: "2027-01-15T23:59:00+03:00" — boşsa geri sayım gösterilmez

  timeline: [
    { title: "Başvurular", text: "Moderatör ve AKAS başvuru formları açık.", date: "Şimdi" },
    { title: "Değerlendirme", text: "Akademi kurulu her başvuruyu komite bazında okur.", date: "Başvuru kapanışından sonra" },
    { title: "Mülakat", text: "Ön elemeyi geçen adaylarla kısa bir görüşme yapılır.", date: "Duyurulacak" },
    { title: "Sonuçlar", text: "Sonuçlar e-posta ile bildirilir.", date: "Duyurulacak" }
  ],

  /* ---- KOMİTELER ----
     Her komitenin kendi soruları var. Moderatör adayı hangi komiteyi seçerse
     o komitenin soruları açılır. "case" alanı soruların üstünde vaka metni gösterir.
     type: "textarea" | "text" | "url" | "select" | "radio"
     min/max: karakter sınırı  */
  committees: [
    {
      id: "kriminoloji",
      name: "Kriminoloji",
      duality: ["Suç", "Adalet"],
      desc: "Suçun nedenlerini, failin ve mağdurun hikâyesini ve adaletin iki kefesini tartan komite.",
      case: {
        title: "Vaka — “Gece Yarısı Telefonu”",
        text: "24 yaşındaki D., yıllardır kendisine ve annesine şiddet uygulayan üvey babasını bir tartışma sırasında ağır şekilde yaralar. Olaydan hemen sonra polisi kendisi arar ve teslim olur. Mahalle sakinleri D.'yi “annesini koruyan biri” olarak görürken savcılık “kasten yaralama” suçlamasıyla dava açar. Savunma meşru müdafaa ve haksız tahrik iddiasında bulunur."
      },
      questions: [
        { id: "k1", type: "textarea", min: 400, max: 2500, label: "Vakayı kriminolojik açıdan yorumla.", help: "Suçun ortaya çıkışında hangi bireysel ve toplumsal etkenler rol oynadı? Kullandığın kuram(lar)ı (ör. gerilim kuramı, sosyal öğrenme, mağduriyet bilimi) belirt." },
        { id: "k2", type: "textarea", min: 300, max: 2000, label: "D. aynı anda hem fail hem mağdur olabilir mi? Bu davada adaletin dengesi nerede kurulmalı?", help: "Ceza ile rehabilitasyon, toplumun vicdanı ile hukukun lafzı arasındaki gerilimi tartış." },
        { id: "k3", type: "textarea", min: 200, max: 1500, label: "Bu vakayı komitende tartıştırsaydın oturumu nasıl kurgulardın?", help: "Delegelere ilk hangi soruyu sorardın, tarafları nasıl dengelerdin?" }
      ]
    },
    {
      id: "psikoloji",
      name: "Psikoloji",
      duality: ["Bilinç", "Bilinçdışı"],
      desc: "İnsan zihninin aydınlık ve gölgede kalan yüzlerini birlikte inceleyen komite.",
      case: {
        title: "Vaka — “İki E.”",
        text: "Okulunda başarılı, öğretmenlerinin ve arkadaşlarının çok sevdiği 17 yaşındaki E., evde küçük şeylere aşırı öfkelendiğini, sonra da bundan büyük suçluluk duyduğunu anlatıyor. Kendini “dışarıda bir kişi, evde bambaşka biri” gibi hissettiğini söylüyor."
      },
      questions: [
        { id: "p1", type: "textarea", min: 400, max: 2500, label: "E.'nin durumunu en az iki farklı psikolojik yaklaşımla yorumla.", help: "Ör. psikodinamik, bilişsel-davranışçı, hümanistik, sistemik/aile yaklaşımı. Yaklaşımlar nerede birleşiyor, nerede ayrılıyor?" },
        { id: "p2", type: "textarea", min: 300, max: 2000, label: "Jung'un “gölge” kavramını kendi cümlelerinle açıkla. Gölgeyle yüzleşmek neden bir denge meselesidir?", help: "Temamız Yin ve Yang ile bağ kurmanı bekliyoruz." },
        { id: "p3", type: "textarea", min: 200, max: 1500, label: "Psikoloji komitesinde delegelerin hassas konuları güvenle tartışabilmesi için ne yapardın?", help: "Etik sınırlar, dil kullanımı, oturum kuralları…" }
      ]
    },
    {
      id: "hukuk",
      name: "Hukuk",
      duality: ["Hak", "Ödev"],
      desc: "Özgürlük ile sorumluluğun, bireyin hakkı ile toplumun düzeninin kesiştiği komite.",
      case: {
        title: "Vaka — “Kamu Yararı mı, Özel Hayat mı?”",
        text: "Bir gazeteci, tanınmış bir belediye başkanının ailesine ait şirketin belediye ihalelerini art arda kazandığını, başkanın özel mesajlarına dayanarak haberleştirir. Başkan, mesajların hukuka aykırı şekilde elde edildiğini ve özel hayatının ihlal edildiğini öne sürerek dava açar."
      },
      questions: [
        { id: "h1", type: "textarea", min: 400, max: 2500, label: "Bu uyuşmazlıkta ifade/basın özgürlüğü ile özel hayatın gizliliği arasındaki dengeyi nasıl kurarsın?", help: "Kamu yararı, ölçülülük, delilin hukuka uygunluğu gibi ölçütleri kullan." },
        { id: "h2", type: "textarea", min: 300, max: 2000, label: "“Kanuna uygun olan her şey adil midir?” Sorusunu tartış.", help: "Hukuki pozitivizm ve doğal hukuk yaklaşımlarına değinebilirsin." },
        { id: "h3", type: "textarea", min: 200, max: 1500, label: "Komitende bir “sahte dava” (moot court) oturumu yapsaydın rolleri ve akışı nasıl planlardın?" }
      ]
    },
    {
      id: "felsefe",
      name: "Felsefe",
      duality: ["Varlık", "Hiçlik"],
      desc: "Zıtlıkların birbirini doğurduğu düşünceden yola çıkıp sorularla ilerleyen komite.",
      case: {
        title: "Metin — Tao Te Ching'den bir düşünce (serbest aktarım)",
        text: "Herkes güzeli güzel diye bildiğinde, çirkin de ortaya çıkar. İyiyi iyi diye bildiğinde, kötü de belirir. Var ile yok birbirini doğurur; zor ile kolay birbirini tamamlar; uzun ile kısa birbirini ölçer."
      },
      questions: [
        { id: "f1", type: "textarea", min: 400, max: 2500, label: "Bu düşünceyi yorumla ve bugünün dünyasından bir örnekle ilişkilendir.", help: "Kavramlar karşıtları olmadan anlam taşıyabilir mi?" },
        { id: "f2", type: "textarea", min: 300, max: 2000, label: "Özgür irade mi, determinizm mi? Önce iki taraf için de birer güçlü argüman yaz, sonra kendi pozisyonunu savun." },
        { id: "f3", type: "textarea", min: 200, max: 1500, label: "Felsefe komitesinde tartışmanın “havada kalmaması” için oturumu nasıl yönetirdin?" }
      ]
    },
    {
      id: "sosyoloji",
      name: "Sosyoloji",
      duality: ["Birey", "Toplum"],
      desc: "Bireyin özgürlüğü ile toplumun beklentileri arasındaki çekim alanını inceleyen komite.",
      questions: [
        { id: "s1", type: "textarea", min: 400, max: 2500, label: "Sosyal medya bireyi özgürleştiriyor mu, yoksa toplumsal baskıyı mı artırıyor?", help: "Durkheim, Goffman, Bauman ya da başka bir düşünürün kavramlarından en az birini kullan." },
        { id: "s2", type: "textarea", min: 300, max: 2000, label: "Yaşadığın çevreden bir toplumsal ikilik örneği seç ve analiz et.", help: "Ör. kent–kır, gelenek–modernlik, merkez–çevre, kuşaklar arası farklar." },
        { id: "s3", type: "textarea", min: 200, max: 1500, label: "Komitende saha verisi (anket, gözlem, röportaj) kullanan bir oturum tasarlasaydın nasıl olurdu?" }
      ]
    },
    {
      id: "uluslararasi-iliskiler",
      name: "Uluslararası İlişkiler",
      duality: ["Güç", "Barış"],
      desc: "Devletler arasındaki güç dengesini, krizleri ve uzlaşının imkânını masaya yatıran komite.",
      case: {
        title: "Kriz — “Ortak Nehir”",
        text: "İki komşu ülkenin ortak kullandığı bir nehrin yukarı havzasındaki ülke büyük bir baraj projesine başlar. Aşağı havzadaki ülke tarım ve içme suyunun tehlikeye girdiğini, bunun bir “varoluş meselesi” olduğunu açıklar. Bölgesel güçler taraf tutmaya başlamıştır."
      },
      questions: [
        { id: "u1", type: "textarea", min: 400, max: 2500, label: "Krizi realizm ve liberalizm perspektiflerinden ayrı ayrı analiz et.", help: "Her yaklaşım krizin çözümü için ne önerirdi?" },
        { id: "u2", type: "textarea", min: 300, max: 2000, label: "“Güvenlik ikilemi” kavramını bu kriz ya da güncel bir örnek üzerinden açıkla." },
        { id: "u3", type: "textarea", min: 200, max: 1500, label: "Bu krizi komitende canlı bir kriz oturumu olarak kurgulasaydın hangi “güncelleme”leri (kriz notlarını) hangi sırayla verirdin?" }
      ]
    },
    {
      id: "ekonomi",
      name: "Ekonomi",
      duality: ["Kıtlık", "Bolluk"],
      desc: "Sınırlı kaynakları sınırsız isteklere bölüştürmenin adaletini ve verimliliğini sorgulayan komite.",
      questions: [
        { id: "e1", type: "textarea", min: 400, max: 2500, label: "Yüksek enflasyonun “kazananları” ve “kaybedenleri” kimlerdir? Açıkla.", help: "Farklı gelir grupları, borçlu–alacaklı, üretici–tüketici ayrımlarını düşünebilirsin." },
        { id: "e2", type: "textarea", min: 300, max: 2000, label: "Verimlilik mi, eşitlik mi? Bir kamu politikası örneği üzerinden iki hedef arasındaki dengeyi tartış." },
        { id: "e3", type: "textarea", min: 200, max: 1500, label: "Ekonomi komitesinde sayısal verileri delegeler için anlaşılır kılmak adına neler yapardın?" }
      ]
    }
  ],

  /* Her moderatör adayına, seçtiği komiteden bağımsız olarak sorulan ortak soru
     (temayla bağlantılı komite metni / gündem önerisi). */
  committeeCommonQuestion: {
    id: "tema", type: "textarea", min: 300, max: 2000,
    label: "Temamız Yin ve Yang. Seçtiğin komite için bu temayla bağlantılı bir gündem maddesi öner ve kısa bir tanıtım metni yaz.",
    help: "Gündem başlığı + 1–2 paragraf tanıtım. Bu metin komite rehberinin girişi olabilecek nitelikte olmalı."
  },

  grades: ["9. sınıf", "10. sınıf", "11. sınıf", "12. sınıf", "Mezun / Hazırlık", "Üniversite 1", "Üniversite 2", "Üniversite 3", "Üniversite 4+", "Diğer"],
  heardFrom: ["Instagram", "Okulum / kulübüm", "Arkadaş tavsiyesi", "Daha önceki çalıştaylar", "Diğer"]
};
