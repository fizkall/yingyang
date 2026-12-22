/* API sunucusu: site GitHub Pages'te, sunucu fonksiyonları Vercel'de (api.yvycal.online) */
window.YY_API = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? "" : "https://api.yvycal.online";
/* =========================================================================
   YİN VE YANG ÇALIŞTAYI 2027 — AKADEMİ BAŞVURU SİSTEMİ
   TEK AYAR DOSYASI: Komiteler, sorular, iletişim, tarihler hep burada.
   "DÜZENLE" yazan satırları yayına almadan önce mutlaka doldurun.
   ========================================================================= */
window.YY = {
  /* ---- Site ---- */
  siteName: "Yin ve Yang Çalıştayı 2027",
  shortName: "YVYÇAL'27",
  siteUrl: "https://yvycal.online", // Kendi alan adını bağlarsan değiştir (tools/build.py → SITE ile aynı olmalı)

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
    /* Yetkili paneli (panel.html) yalnızca Google ile açılır.
       superAdmins: her zaman Genel Koordinasyon (GK) yetkisine sahip hesaplar.
       Diğer yetkilileri GK, panelden "Yetkiler" sekmesinde e-postayla atar.
       Bu listeyi değiştirirsen firestore.rules → isSuper() içini de güncelle. */
    superAdmins: ["fizkall34en@gmail.com"]
  },

  /* ---- Analytics (yalnızca çerez onayı verilirse yüklenir) ---- */
  analytics: {
    ga4: "G-6SW3XQZGFG" // Firebase/Google Analytics ölçüm kimliği
  },

  /* ---- İletişim (site altbilgisi, iletişim bölümü, gizlilik metni) ---- */
  contact: {
    email: "info@yvycal.online",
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

  /* ---- Yetki yapısı ---- */
  roles: {
    GK: "Genel Koordinasyon",
    KAPTAN: "Departman Başkanı",
    GUVENLIK: "Güvenlik",
    IKRAM: "İkram Personeli",
    YETKILI: "Ekip Üyesi"
  },
  /* Departman yetkilisinin açabileceği paneller ve departmana göre varsayılanlar.
     Kaptan, kendi departmanına yalnızca kendi departmanının varsayılanları + "katilimci" iznini verebilir.
     (firestore.rules içindeki deptPerms() ile aynı tutun.) */
  permissions: { basvuru: "Başvurular", katilimci: "Katılımcı listesi", giris: "Giriş / kod okutma", telsiz: "Telsiz", ikram: "Su & yemek", foto: "Fotoğraflar" },
  deptPerms: {
    "Akademi": ["basvuru"], "Delegasyon": ["basvuru"], "Organizasyon": ["basvuru"], "Halkla İlişkiler (PR)": ["basvuru"],
    "Finans": ["basvuru"], "İnsan Kaynakları": ["basvuru"], "IT": ["basvuru"],
    "Saha & Güvenlik": ["basvuru", "giris", "telsiz"], "İkram": ["ikram"], "Press": ["basvuru", "foto"]
  },
  departments: ["Genel Koordinasyon", "Akademi", "Delegasyon", "Organizasyon", "Saha & Güvenlik", "İkram", "Halkla İlişkiler (PR)", "Press", "Finans", "İnsan Kaynakları", "IT"],

  /* ---- EKİP ALIMI: başvurulabilen departmanlar ----
     Aday ekip-basvuru.html'de departman seçer; o departmana özel sorular açılır.
     Başvurular ilgili departmanın kaptanına (KAPTAN · aynı departman) ve GK'ya düşer.
     İsim değiştirirsen firestore.rules → applications → ekip departman listesini de güncelle. */
  teamDepartments: [
    {
      id: "organizasyon", name: "Organizasyon", tag: "Mekân · program · lojistik",
      desc: "Mekân, program akışı, lojistik ve etkinlik günü koordinasyonu.",
      questions: [
        { id: "exp", type: "radio", label: "Daha önce bir çalıştay, MUN ya da konferansın organizasyon / ekip kadrosunda görev aldın mı?", options: ["Evet", "Hayır, ilk deneyimim olacak"] },
        { id: "expN", type: "radio", label: "Kaç etkinlikte görev aldın?", options: ["1", "2–3", "4–6", "7+"], showIf: ["exp", "Evet"] },
        { id: "expD", type: "textarea", min: 30, max: 1500, small: true, label: "Görev aldığın etkinlikleri ve görevlerini yaz", help: "Her satıra bir etkinlik: etkinlik adı · yıl · görevin (ör. XMUN'26 · 2026 · Organizasyon üyesi).", showIf: ["exp", "Evet"] },
        { id: "part", type: "radio", label: "Delege ya da katılımcı olarak kaç etkinliğe katıldın?", options: ["Hiç", "1", "2–3", "4–6", "7+"] },
        { id: "q1", type: "textarea", min: 100, max: 1500, label: "Etkinlik günü program 30 dakika gecikti ve bir salon kullanılamaz hâle geldi. Akışı nasıl yeniden düzenlersin, kimlere nasıl haber verirsin?" }
      ]
    },
    {
      id: "saha-guvenlik", name: "Saha & Güvenlik", tag: "Giriş · alan düzeni · güvenlik",
      desc: "Etkinlik günü giriş kontrolü, alan düzeni, katılımcı güvenliği ve saha iletişimi.",
      questions: [
        { id: "q1", type: "textarea", min: 100, max: 1500, label: "Girişte kodu okunmayan ve listede adı görünmeyen bir katılımcı içeri girmek için ısrar ediyor. Nasıl davranırsın?" }
      ]
    },
    {
      id: "pr", name: "Halkla İlişkiler (PR)", tag: "Sponsor · kurum · iletişim",
      desc: "Sponsorlar, okullar ve kurumlarla iletişim; çalıştayın dışarıya dönük yüzü.",
      questions: [
        { id: "q1", type: "textarea", min: 100, max: 1500, label: "Çalıştaya sponsor ya da iş birliği için bir kuruma ilk mesajını nasıl yazarsın? Kısa bir örnek yaz." }
      ]
    },
    {
      id: "press", name: "Press", tag: "Kamera · fotoğraf · video çekimi",
      desc: "Çalıştay boyunca fotoğraf ve video çekimi; oturumların, anların ve ekibin kayda alınması.",
      questions: [
        { id: "q1", type: "textarea", min: 100, max: 1500, label: "Hangi kamera / ekipmanla çekim yapıyorsun? Kalabalık ve loş bir salonda konuşmacıyı ve salonu çekerken nelere dikkat edersin?" },
        { id: "q2", type: "url", required: false, label: "Çektiğin fotoğraf / videolardan örnekler (portfolyo, Instagram, Drive linki)", help: "İsteğe bağlı ama çok faydalı." }
      ]
    },
    {
      id: "finans", name: "Finans", tag: "Bütçe · sponsorluk · harcama",
      desc: "Bütçe planlama, sponsorluk gelirleri ve harcama takibi.",
      questions: [
        { id: "q1", type: "textarea", min: 100, max: 1500, label: "Sınırlı bir bütçeyle ikram, basılı materyal ve dekor arasında nasıl önceliklendirme yaparsın? Harcamaları nasıl takip edersin?" }
      ]
    },
    {
      id: "ik", name: "İnsan Kaynakları", tag: "Ekip · görev · motivasyon",
      desc: "Ekip alımları, görev dağılımı, ekip içi iletişim ve motivasyon.",
      questions: [
        { id: "q1", type: "textarea", min: 100, max: 1500, label: "Ekipte görevini aksatan ve diğer üyelerle sürtüşme yaşayan bir arkadaşla nasıl bir görüşme yaparsın?" }
      ]
    },
    {
      id: "it", name: "IT", tag: "Site · yazılım · tasarım",
      desc: "Web sitesi, başvuru sistemi ve teknik destek ya da afiş, sosyal medya görselleri ve tasarım.",
      questions: [],
      /* IT içinde alan seçimi: seçilen alana göre sorular değişir */
      trackLabel: "IT'de hangi alanda yer almak istiyorsun?",
      tracks: [
        {
          id: "site", name: "Site / Yazılım", desc: "Web sitesi, başvuru sistemi, saha uygulaması ve etkinlik günü teknik destek.",
          questions: [
            { id: "q1", type: "textarea", min: 100, max: 1500, label: "Hangi web teknolojilerini biliyorsun (HTML/CSS/JS, bir framework, Firebase vb.)? Daha önce yaptığın bir site ya da projeyi kısaca anlat." },
            { id: "q2", type: "url", required: false, label: "Projelerinden örnek (GitHub, yayındaki site vb.)", help: "İsteğe bağlı ama çok faydalı." }
          ]
        },
        {
          id: "tasarim", name: "Tasarım", desc: "Afiş, sosyal medya görselleri, hikâye şablonları ve çalıştayın görsel kimliği.",
          questions: [
            { id: "q1", type: "textarea", min: 100, max: 1500, label: "Hangi tasarım araçlarını kullanıyorsun (Figma, Canva, Photoshop, Illustrator vb.)? Bir duyuru afişi hazırlarken nasıl bir süreç izlersin?" },
            { id: "q2", type: "url", required: false, label: "Tasarımlarından örnekler (portfolyo, Behance, Instagram, Drive linki)", help: "İsteğe bağlı ama çok faydalı." }
          ]
        }
      ]
    }
  ],

  /* ---- Varsayılan etkinlik ayarları ----
     Canlıdaki değerler Firestore'da settings/event belgesindedir ve GK tarafından
     panelden (Ayarlar sekmesi) değiştirilir. Belge yoksa bu değerler kullanılır. */
  closedForms: ["moderator", "akas", "ekip", "delege"],   // panelden açılsa bile kapalı kalan başvuru türleri
  defaults: {
    apps: { moderator: false, akas: false, ekip: false, delege: false },   // başvuru türlerini aç / kapat
    showCommittees: true,                                    // komite bölümü (delege açıkken her zaman görünür)
    quota: { su: 3, yemek: 2 },                              // kişi başı kota
    stock: { su: 0, yemek: 0 },                              // toplam stok (0 = takip etme)
    sessions: [{ id: "a1", name: "1. Oturum" }, { id: "a2", name: "2. Oturum" }, { id: "a3", name: "3. Oturum" }],
    kitItems: [{ id: "zarf", name: "Zarf" }, { id: "materyal", name: "Materyal" }, { id: "yaka", name: "Yaka kartı" }],
    photoDays: ["1. Gün", "2. Gün"],
    specialDays: []                                         // [{ date: "03-14", title: "Pi Günü" }]
  },

  /* ---- Başvuru tarihleri ---- */
  applicationsOpen: true,
  deadline: "", // DÜZENLE: "2027-01-15T23:59:00+03:00" — boşsa geri sayım gösterilmez

  timeline: [
    { title: "Başvurular", text: "Ekip ve Akademi başvuruları kapandı. Sonuçlar e-posta ile bildirilecek.", date: "Şimdi" },
    { title: "Değerlendirme", text: "Her departman kendi başvurularını okur ve değerlendirir.", date: "Başvuru kapanışından sonra" },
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
      id: "teoloji",
      name: "Teoloji ve Felsefe",
      duality: ["İman", "Akıl"],
      desc: "İnanç ile aklın, vahiy ile sorgulamanın birbirini nasıl sınadığını ve tamamladığını tartışan komite.",
      case: {
        title: "Tartışma — “Tehâfüt”",
        text: "11. yüzyılda Gazâlî, “Filozofların Tutarsızlığı” adlı eserinde bazı felsefi görüşlerin dinle bağdaşmadığını savundu. Bir asır sonra İbn Rüşd, “Tutarsızlığın Tutarsızlığı” ile cevap vererek doğru akıl yürütmenin dinle çelişmeyeceğini ileri sürdü. Bu tartışma, iman ile akıl ilişkisine dair en bilinen düşünce karşılaşmalarından biri olarak bugün de okunuyor."
      },
      questions: [
        { id: "t1", type: "textarea", min: 400, max: 2500, label: "İman ile akıl birbiriyle çatışır mı, yoksa birbirini tamamlar mı? Bu tartışmadan ya da farklı bir gelenekten örnekle açıkla.", help: "Tek bir dini geleneğe bağlı kalmak zorunda değilsin; karşılaştırmalı örnekler artı puandır." },
        { id: "t2", type: "textarea", min: 300, max: 2000, label: "“Kötülük problemi”ni (teodise) kendi cümlelerinle açıkla ve en az iki farklı yaklaşımın bu soruya verdiği cevabı karşılaştır." },
        { id: "t3", type: "textarea", min: 200, max: 1500, label: "Farklı inanç ve görüşlerden delegelerin bulunduğu bir oturumda tartışmayı saygılı ve verimli tutmak için neler yapardın?", help: "Dil, kurallar, hassas anlara müdahale…" }
      ]
    },
    {
      id: "sanat-edebiyat",
      name: "Sanat ve Edebiyat",
      duality: ["Biçim", "Öz"],
      desc: "Sanatın neyi, kimin için ve nasıl anlattığını; güzelliğin ve anlamın dengesini sorgulayan komite.",
      questions: [
        { id: "se1", type: "textarea", min: 400, max: 2500, label: "“Sanat sanat için mi, toplum için mi?” Bu tartışmayı edebiyat tarihimizden örneklerle değerlendir ve kendi pozisyonunu savun.", help: "Ör. Servet-i Fünûn, Fecr-i Âtî, Garip, toplumcu gerçekçilik, İkinci Yeni… Dünya edebiyatından örnekler de kullanabilirsin." },
        { id: "se2", type: "textarea", min: 300, max: 2000, label: "Işık–karanlık ya da başka bir zıtlığın merkezde olduğu bir eser (roman, şiir, resim, film) seç ve bu zıtlığın eserde nasıl kurulduğunu çözümle." },
        { id: "se3", type: "textarea", min: 200, max: 1500, label: "Komitende tartışmanın yanında yaratıcı bir üretim (kısa metin, eleştiri, sergi önerisi…) yapılsaydı oturumu nasıl tasarlardın?" }
      ]
    },
    {
      id: "tarih",
      name: "Tarih",
      duality: ["Hafıza", "Unutuş"],
      desc: "Geçmişin nasıl hatırlandığını, kimin anlattığını ve neyin unutulduğunu masaya yatıran komite.",
      case: {
        title: "Kaynak — “İki Kronik”",
        text: "Aynı savaşı anlatan iki çağdaş kronik birbirini tutmuyor. Birincisi galip hükümdarın sarayında yazılmış; düşman ordusunu çok kalabalık, zaferi de mucizevi olarak anlatıyor. İkincisi yenik tarafın bir keşişi tarafından, savaştan yirmi yıl sonra kaleme alınmış; yenilgiyi ihanetle ve kötü havayla açıklıyor."
      },
      questions: [
        { id: "ta1", type: "textarea", min: 400, max: 2500, label: "Bu iki kaynağı bir tarihçi olarak nasıl değerlendirirsin? Hangi bilgilere güvenir, hangilerini sorgularsın?", help: "Kaynak eleştirisi: yazarın konumu, yazım zamanı, amaç, diğer kaynaklarla karşılaştırma…" },
        { id: "ta2", type: "textarea", min: 300, max: 2000, label: "“Tarihi kazananlar yazar” sözüne katılıyor musun? Somut bir tarihsel örnek üzerinden tartış." },
        { id: "ta3", type: "textarea", min: 200, max: 1500, label: "Tarih komitesinde delegelerin güncel bakışla geçmişi yargılaması (anakronizm) ile tarihsel bağlamı anlaması arasındaki dengeyi nasıl kurardın?" }
      ]
    },
    {
      id: "odyssey",
      name: "Odyssey",
      crisis: true,
      duality: ["Yolculuk", "Dönüş"],
      desc: "Kriz komitesi. Troya düştü; Odysseus ve tayfası İthaka'ya dönmeye çalışırken tanrılar bölünmüş, sarayı talipler sarmış durumda.",
      case: {
        title: "Kriz senaryosu — “On Yıllık Dönüş”",
        text: "Troya Savaşı bitti. Odysseus'un gemileri eve dönmek üzere yola çıktı, ama Poseidon'un öfkesi denizleri kapatıyor; Athena ise Odysseus'u korumak için Olympos'ta destek arıyor. İthaka'da Penelope, sarayı işgal eden talipleri oyalamaya çalışıyor; genç Telemakhos babasının izini sürmek istiyor. Komitede delegeler tanrıları, tayfayı, talipleri ve İthaka halkını temsil ediyor."
      },
      questions: [
        { id: "o1", type: "textarea", min: 400, max: 2500, label: "Bu kriz komitesinin ilk oturumunu nasıl açardın? Delegelere vereceğin ilk üç kriz güncellemesini sırayla yaz.", help: "Her güncellemede ne olur, hangi tarafları zorlar, delegelerden nasıl bir karar bekler?" },
        { id: "o2", type: "textarea", min: 300, max: 2000, label: "Odysseia'dan bir bölüm seç (Kyklops, Sirenler, Kirke, Skylla ve Kharybdis, Hades…) ve bunu komitede bir kriz anına nasıl dönüştüreceğini anlat.", help: "Yin ve Yang teması: keşfetme isteği ile eve dönme özlemi arasındaki gerilimi kullanabilirsin." },
        { id: "o3", type: "textarea", min: 200, max: 1500, label: "Kriz komitelerinde direktifleri (gizli notları), arka oda (backroom) ekibini ve zaman akışını nasıl yönetirsin? Varsa deneyimini anlat." }
      ]
    },
    {
      id: "hannibal",
      name: "Hannibal",
      crisis: true,
      duality: ["Avcı", "Av"],
      desc: "Kriz komitesi. Hannibal dizisi ve Thomas Harris romanlarının dünyası: FBI, Chesapeake Karındeşeni'nin peşinde; ama avcı ile av arasındaki çizgi her oturumda biraz daha bulanıklaşıyor.",
      case: {
        title: "Kriz senaryosu — “Karındeşeni Dönüyor”",
        text: "Baltimore. Uzun süredir sessiz olan Chesapeake Karındeşeni yeniden iz bıraktı; sahneler giderek daha törensel ve bir mesaj gibi. FBI Davranış Bilimleri Birimi baskı altında, basın kulağında, kurbanlar birbirine bağlanmıyor. Ekibin danışmanlarından biri, Dr. Hannibal Lecter, her zamanki sakinliğiyle yardım teklif ediyor. Komitede delegeler soruşturma kabinesinde görev alıyor; aldıkları her karar avcı ile av arasındaki dengeyi değiştiriyor."
      },
      questions: [
        { id: "hn1", type: "textarea", min: 400, max: 2500, label: "Karındeşeni'nin yeni bir iz bıraktığı bir kriz anı kurgula: soruşturma kabinesine vereceğin ilk güncellemeleri ve delegelerden beklediğin kararları yaz." },
        { id: "hn2", type: "textarea", min: 300, max: 2000, label: "Will Graham ile Hannibal Lecter arasındaki ilişkiyi Yin ve Yang üzerinden yorumla: birbirlerini nasıl tamamlıyor, nasıl dönüştürüyorlar?", help: "Empati ve manipülasyon, avcı ve av, ışık ve gölge…" },
        { id: "hn3", type: "textarea", min: 200, max: 1500, label: "Kurgusal bir evrende geçen bu komitede kaynak eserle (dizi ve romanlar) tutarlılık ile delegelerin hikâyeyi değiştirme serbestliği arasındaki dengeyi nasıl kurarsın?" }
      ]
    }
  ],

  /* Her moderatör adayına, seçtiği komiteden bağımsız olarak sorulan ortak soru
     (temayla bağlantılı komite metni / gündem önerisi). */
  committeeCommonQuestion: {
    id: "tema", type: "textarea", min: 300, max: 2000,
    label: "Temamız Yin ve Yang. Seçtiğin komite için bu temayla bağlantılı bir gündem maddesi (kriz komitelerinde bir kriz başlığı) öner ve kısa bir tanıtım metni yaz.",
    help: "Gündem başlığı + 1–2 paragraf tanıtım. Bu metin komite rehberinin girişi olabilecek nitelikte olmalı."
  },

  grades: ["9. sınıf", "10. sınıf", "11. sınıf", "12. sınıf", "Mezun / Hazırlık", "Üniversite 1", "Üniversite 2", "Üniversite 3", "Üniversite 4+", "Diğer"],
  heardFrom: ["Instagram", "Okulum / kulübüm", "Arkadaş tavsiyesi", "Daha önceki çalıştaylar", "Diğer"]
};
