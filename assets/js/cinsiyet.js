/* İsimden tahmini cinsiyet (K = kız, E = erkek, "" = belirsiz).
 * Yalnızca yetkili panelinde, başvuruları ayırmaya yardım için kullanılır; bir tahmindir.
 * Yetkili, başvuru kartından elle düzeltebilir (düzeltme tahminin önüne geçer). */
(function () {
  "use strict";
  var K = "ayşe fatma zeynep elif emine hatice meryem merve büşra esra kübra tuğba sümeyye rabia esma şeyma özlem özge ezgi ece ecem ebru eda elçin elvan ela elanur elisa ilayda ilay ilgın ilke irem iclal ipek işıl ışıl ayla aylin aysel ayşegül ayşenur aysu ayten aynur azra aslı asena asya aleyna alara almila alya amine arzu aslıhan aybüke aycan aydan ayda aygül aysima ayşen başak belinay belgin belis berra beren berfin beril berna berrak betül beyza bihter burcu burçin buse büşranur cansu ceren cemre canan cansın damla defne dilara dilay dilek dilan dilşad dicle didem duru duygu dünya ebrar ecrin eflin ekinsu ela elçin elem elfin elif elifnur elis emel emine eslem esila esin esma eylül ezel feyza figen filiz fulya funda gamze gizem gonca gökçe gül gülay gülbahar gülçin gülden güler gülizar gülnur gülşen gülsüm günay gözde hacer hafsa hale halime hande hanife hatice havva hayal hazal helin hilal hira hümeyra ilknur inci irmak jale kader kamile kardelen kevser kezban kumsal lale lara latife leman leyla lina lal lavin mahinur maide mehtap melek melike melis melisa meltem meral merve meryem mihriban mina mine miray mukaddes müge münevver nalan naz nazan nazlı nehir nermin neslihan nesrin neşe nevin nida nihal nil nilay nilgün nilsu nisa nisanur nur nuray nurdan nurgül nurhan nursena nurşen nursel öykü özden özgenur pelin pembe pınar rabia rana reyhan rüya sabriye sare saadet seda sedef selen selin selma sema semra senem sena seray serap serpil sevda sevgi sevil sevim sevinç sıla simge songül su suna sude sudenaz sultan sümeyra şebnem şeyma şule şükran tülay tuana tuba tuğçe tülin türkan ülkü vildan yağmur yasemin yaren yeliz yeşim yıldız zehra zerrin zübeyde zümra zişan zeren mira ada asude defne lavinya lidya duygu nazenin ceylin ceyda cansel aysun beste bilge birsen buket cemile dila elvin eylem gülsen hülya ilkay ilkim jülide kamer mediha nesibe nevra pakize safiye seher sibel tijen yonca zuhal sena berivan rojda zelal zozan heval eftelya derya nihan".split(" ");
  var E = "ahmet mehmet mustafa ali hüseyin hasan ibrahim ismail osman yusuf murat ömer ramazan halil süleyman abdullah mahmut recep salih fatih kadir emre hakan adem kemal yaşar bayram serkan burak orhan uğur metin erkan mahmut cem can caner cengiz cihan coşkun doğan doğukan efe ege egemen ekrem emin emir emirhan enes engin enver eren erdem erdi ergin erhan erkan ersin ertan ertuğrul eyüp faruk ferhat fikret furkan gökhan gökay gökberk görkem güray gürkan haluk hamza harun hayati hikmet hilmi hüsnü ilhan ilker irfan ismet kaan kağan kamil kaya kenan kerem kutay kutlu levent mazlum mehdi melih mert mertcan metehan mithat muhammed muhammet muharrem muhsin musa mücahit nail necati nedim nejat nihat nuri oğuz oğuzhan okan oktay onur orçun ozan ömer önder özcan özkan polat rahmi rasim recai rıza rüstem sabri sadık sait samet sami sarp sedat selahattin selim selçuk semih serdar sezer sinan soner sungur şahin şakir şener şevket şükrü taha talha tamer taner tarık tayfun tayyip tekin teoman timur tolga tuna tuncay tunahan turan turgay tümer uğur ufuk umutcan yahya yakup yasin yavuz yiğit yılmaz yunus yusuf zafer zeki ziya alp alparslan alper altan anıl arda aras aslan atakan ata atahan atilla aydın ayhan aykut aytaç baran barış batu batuhan berk berkay berke bora buğra bulut burhan çağan çağatay çağrı çınar deniz efehan eymen kerim koray mirza miraç mirac miran poyraz rüzgar rüzgâr toprak tuğrul utku volkan yağız yağızhan yekta yiğitcan aren alperen arif abdulkadir abdurrahman adil ahmed alihan arman ayaz aytuğ baha bahadır bekir berat beratcan bilal birol bünyamin celal cemal cemil cevdet cihangir davut dursun ediz eray ercan erol esat ethem feyyaz fevzi fuat gazi göktuğ hakkı hamdi haydar hidayet hüsamettin kemalettin kubilay kurtuluş lütfü mesut necmi nurettin nurullah orkun ozancan rauf reşat rifat sefa serhat seyfi sezgin süha şaban şamil şahan tahir taylan tunç turgut ulaş ümit vedat veli yalçın yalın yasir yücel zekeriya zübeyir akif akın alican aşkın aziz ayberk batıkan bertuğ çetin demir egehan emirkan erencan halit hüdai ilyas kayra kuzey mirac nevzat onat oral özgür sertaç tan tarkan tuğra yaman yalım barkın atlas".split(" ");
  // Hem kız hem erkek adı olarak kullanılanlar: tahmin etmeyiz
  var U = "deniz umut ümit evren ekin derin özgür yücel sevgi çağıl ilkin ilkay aydın günay nur can ozan tan ege umay ayaz arı aren yağmur gökçe derya aytaç bilge"
    .split(" ");
  var MAP = {};
  K.forEach(function (n) { if (n) MAP[n] = "K"; });
  E.forEach(function (n) { if (n && MAP[n] !== "K") MAP[n] = "E"; else if (n && MAP[n] === "K") MAP[n] = ""; });
  U.forEach(function (n) { MAP[n] = ""; });
  // Bilinen istisnalar: yaygın kullanımı tek cinsiyet olanlar
  ["yağmur", "gökçe", "derya", "bilge", "nur"].forEach(function (n) { MAP[n] = "K"; });
  ["can", "ozan", "ege", "aytaç", "ayaz", "aydın"].forEach(function (n) { MAP[n] = "E"; });
  function norm(s) { return String(s || "").toLocaleLowerCase("tr-TR").replace(/[^a-zçğıöşüâîû\s-]/g, " ").trim(); }
  function guess(full) {
    var parts = norm(full).split(/[\s-]+/).filter(Boolean);
    if (parts.length > 1) parts = parts.slice(0, parts.length - 1); // soyadını at
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (p in MAP) { if (MAP[p]) return MAP[p]; continue; }
      // ek kalıpları: ...nur/...gül/...naz/...su kız; ...han/...can/...kan/...tuğ erkek (kaba)
      if (/(gül|nur|naz|su|nisa|sena|bike|bige)$/.test(p) && p.length > 3) return "K";
      if (/(han|tuğ|alp|bey|kaan|ahmet|mehmet)$/.test(p) && p.length > 3) return "E";
    }
    return "";
  }
  window.YYcinsiyet = guess;
})();
