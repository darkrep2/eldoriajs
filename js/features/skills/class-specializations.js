/* Eldoria — Class Paths & Combat Pass 1.0
   Shared specialization system for every class, no subclass or awakening gates.
   Existing talent node IDs are preserved when legacy specialization skills move. */
(function(){
 if(typeof T9==='undefined'||typeof CTALN==='undefined'||typeof SKX==='undefined'||typeof CLS==='undefined')return;
 const CLASSES=['mage','ranger','rogue','cleric','lancer','druid','monk','bloodknight','shaman'];
 const LEVELS=[3,8,13,18,25,33,43,56,70];
 const REQS=[0,1,2,4,6,8,11,14,17];
 const PASSIVE_FX=[
  {atkP:.012},{crit:.7},{critd:2.5},{hpP:.018},{defP:.012},
  {mpT:.008},{stCh:.018},{pierce:.012},{eva:.8}
 ];
 const PASSIVE_KEYS=['skillPower','resourceFlow','duration','statusChance','signature','crossCombo','healing','control','elemental'];
 const PASSIVE_NAMES=['Keskin Ustalık','Bitmeyen Akış','Uzayan İz','İrade Kıvılcımı','Yolun Sırrı','Çapraz Eğitim','Can Bağı','Soğukkanlılık','Element Uyumu'];
 const PHASE_NAMES={
  mark:['İz Sürüşü','Nişan Çizgisi','Çifte İz','Mühür Bozumu','Avcı Nefesi','Takım İşareti','Zayıf Nokta','Keskin Tuzak','Son Hüküm'],
  rune:['Kıvılcım Yazımı','Rün Döngüsü','Çift Mühür','Rün Patlatma','Odak Çemberi','Uyum Bağı','Element Yarığı','Zincir Mührü','Kadim Formül'],
  burn:['İlk Kor','Köz Kalkanı','Alev Yelpazesi','Kül Patlaması','Yanık Duruşu','Alev Paylaşımı','Kor İnfazı','Ateş Hattı','Cehennem Çemberi'],
  frost:['Kırağı Dokunuşu','Buz Örgüsü','Don Dalgası','Kristal Kırımı','Kış Nefesi','Buzul Bağı','Çatlak Avı','Sıfır Noktası','Sonsuz Kış'],
  storm:['Statik Yük','Fırtına Duruşu','Yıldırım Zinciri','Aşırı Yük','Gök Gürleyişi','Fırtına Bağı','İletken Açık','Şimşek Halkası','Gök Yarığı'],
  poison:['Zehir Damlası','Panzehir Karşıtı','Toksin Yayılımı','Doz Patlaması','Zehir Derisi','Avcı Karışımı','Ölümcül Doz','Veba Bulutu','Son Damla'],
  bleed:['İlk Kesik','Kan Ritmi','Yara Yelpazesi','Kan Hasadı','Kızıl Duruş','Kan Payı','Açık Atardamar','Kasap Çemberi','Son Kesik'],
  trap:['İz Kapanı','Tetik Düzeneği','Kapan Alanı','Tuzak Tetikleme','Sessiz Hazırlık','Av Sahası','Hamle Kesici','Dar Koridor','Ölüm Kapanı'],
  shadow:['Gölge İzi','Perde Adımı','Karanlık Yayılım','Gölge Kopuşu','Sis Duruşu','Gece Bağı','Kör Nokta','Hiçlik Yarığı','Gece Hükmü'],
  ward:['Ön Saf Yemini','Kalkan Bağı','Siper Çemberi','Darbe Karşılama','Demir Nefes','Koruyucu Hat','Karşılık Penceresi','Son Savunma','Sarsılmaz Kale'],
  heal:['Şifa Dokunuşu','Yaşam Örgüsü','Arınma Dalgası','Fazla Can Kalkanı','Huzur Nefesi','Birlikte İyileş','Yara Kapatma','Direnç Duası','Yaşam Mührü'],
  totem:['Totem Dikimi','Atalar Nöbeti','Ruh Halkası','Totem Boşalımı','Ruh Akışı','Paylaşılan Öz','Toprak Bağı','Ata Çağrısı','Kadim Totem'],
  echo:['İlk Yankı','Odak Biriktir','Çift Büyü','Yankı Patlaması','Zihin Açıklığı','Ortak Rezonans','Gecikmiş Darbe','Yankı Zinciri','Son Rezonans'],
  combo:['Ritim Kur','Akış Değiştir','Üçlü Seri','Kombo Boşalt','Denge Değişimi','Eş Zamanlılık','Açık Avı','Fırtına Serisi','Kusursuz Akış'],
  drain:['Öz Çekiş','Kan Alma','Ruh Süzüşü','Öz Boşaltımı','Açlık Duruşu','Paylaşılan Öz','Tükeniş','Ruh Hasadı','Son Nefes'],
  stance:['Duruş Al','Ağırlık Değiştir','Karşı Hamle','Duruş Boşalt','İç Denge','Saf Düzeni','Kırılma Noktası','Akıcı Savunma','Usta Duruş'],
  companion:['Yoldaş Çağrısı','İzci Komutu','Çift Saldırı','Sürü Hücumu','Birlikte Av','Yoldaş Koruması','Avı Sıkıştır','Sürü Çemberi','Alfa Buyruğu'],
  sacrifice:['Kan Bedeli','Acıdan Güç','Kızıl Dalga','Bedel Tahsili','Son Direnç','Kan Yemini','Kurban Vuruşu','Kızıl Çöküş','Yaşamın Sonu'],
  execute:['Hüküm İşareti','Açık Yara','Avı Daralt','İnfaz Hazırlığı','Keskin Nefes','Takım Hedefi','Eşik Darbesi','Cellat Çemberi','Son Hüküm'],
  curse:['Kara Mühür','Ruh Baskısı','Lanet Dalgası','Mührü Kopar','Karanlık Duruş','Günah Payı','Çöküş Noktası','Mezar Çemberi','Son Lanet']
 };
 const MODE_STATUS={burn:'burn',frost:'slow',storm:'slow',poison:'poison',bleed:'bleed',trap:'slow',shadow:'blind',curse:'atkdn',mark:'defdn',rune:'slow',ward:'defup',heal:'regen',totem:'regen',echo:'focus',combo:'bleed',drain:'atkdn',stance:'defup',companion:'mark',sacrifice:'bleed',execute:'defdn'};
 const MODE_ICON={burn:'S_Fire01',frost:'S_Ice01',storm:'S_Thunder01',poison:'S_Poison01',bleed:'S_Dagger02',trap:'S_Earth01',shadow:'S_Shadow01',curse:'S_Shadow02',mark:'S_Bow01',rune:'S_Magic01',ward:'S_Buff01',heal:'S_Holy01',totem:'S_Earth02',echo:'S_Magic02',combo:'S_Sword15',drain:'S_Shadow03',stance:'S_Buff02',companion:'S_Bow02',sacrifice:'S_Fire02',execute:'S_Dagger03'};
 const ICON_EL={fire:'S_Fire01',ice:'S_Ice01',thun:'S_Thunder01',earth:'S_Earth01',wind:'S_Wind01',holy:'S_Holy01',dark:'S_Shadow01',water:'S_Water01',phys:'S_Sword01'};
 const PATHS={
 mage:[
  ['pyre','Kor Dokuyucu','#e9784c','Yanmayı kur, köz yükünü biriktir ve doğru anda patlat.','burn','fire'],
  ['glacier','Buz Mimarisi','#83cde8','Yavaşlat, kristal yükleri oluştur ve kırılma anında alanı parçala.','frost','ice'],
  ['tempest','Fırtına Dokuyucusu','#e4d16c','Statik yükü biriktir, zincirle ve aşırı yükü boşalt.','storm','thun'],
  ['arcanist','Arkanist','#a98be8','Mana ritmini yönet; yankı ve odak pencereleriyle büyüleri üst üste bindir.','echo','holy'],
  ['chronist','Zaman Eğirici','#9bc2d5','Gecikmeli yankılar, hız pencereleri ve sıra ekonomisi kur.','combo','wind'],
  ['void','Hiçlik Çağıran','#9c7bbf','Lanet ve ruh sömürüsüyle hedefi zayıflatıp gücünü kendine aktar.','drain','dark'],
  ['spellblade','Büyü Kılıcı','#dca86a','Yakın dövüş büyülerini kalkan ve element geçişleriyle birleştir.','stance','fire'],
  ['runecaster','Rün Yazarı','#69c7c8','Element rünlerini diz, farklı elementleri peş peşe kullan ve patlat.','rune','ice'],
  ['conjurer','Çağırıcı','#a5b984','Yardımcı ruhları ve takım rezonansını sürdürerek uzun savaşta üstünlük kur.','companion','earth']
 ],
 ranger:[
  ['deadeye','Keskin Nişancı','#d7c17b','Tek hedefi işaretle, zayıf noktaları aç ve birikmiş nişanı tüket.','mark','phys'],
  ['trapper','Tuzak Ustası','#9abf78','Alanı hazırla, düşmanın hamlesini kes ve tetik zincirleri kur.','trap','earth'],
  ['beastmaster','Yırtıcı Efendi','#b78c61','Yoldaşınla birlikte saldır, hedefi sıkıştır ve sürü bonusunu koru.','companion','wind'],
  ['pathfinder','İz Sürücü','#8ec9a1','Hız ve konum üstünlüğü kur; çeviklik pencerelerini saldırıya çevir.','stance','wind'],
  ['venom','Zehir Oymacısı','#76b86b','Toksin dozu biriktir, yay ve doğru anda hedefin içinde patlat.','poison','dark'],
  ['warden','Orman Nöbetçisi','#73a987','Kapan ve koruma düzeni kurarak takımın hasarını azalt.','ward','earth'],
  ['skirmisher','Akıncı','#d4a16f','Hareketli çoklu atışlarla ritim kur ve farklı dalları zincirle.','combo','phys'],
  ['stormshot','Fırtına Oku','#81b9d9','Element oklarını yükle; şimşek ve rüzgâr zinciriyle alanı kontrol et.','storm','thun'],
  ['huntmaster','Av Üstadı','#c6a36f','İşaretli ve yaralı hedefleri takip edip bitirici atışa hazırlan.','execute','phys']
 ],
 rogue:[
  ['assassin','Sessiz Hüküm','#a78bc8','Tek hedefte işaret ve infaz penceresi yarat.','mark','dark'],
  ['shadow','Gölge Dansçısı','#8275b6','Kaçınma, körlük ve yankı ile saldırıdan önce kaybolup sonra vur.','shadow','dark'],
  ['venom','Zehir Simyacısı','#7baa68','Zehir katmanlarını biriktirip tüketerek yüksek tek hedef baskısı kur.','poison','dark'],
  ['duelist','Bıçak Düellocusu','#d6a1b5','Farklı saldırı dizilerini birleştir; aynı hamleyi tekrarlamak yerine ritim değiştir.','combo','phys'],
  ['saboteur','Sabotajcı','#9d9a79','Tuzak, bozma ve savunma kırma ile düşmanın turunu verimsizleştir.','trap','earth'],
  ['cutthroat','Boğaz Kesen','#c85b65','Kanama aç, yarayı derinleştir ve kanı hasada çevir.','bleed','phys'],
  ['gambler','Kumarbaz','#d3b16e','Kritik ve kaynak pencerelerini yönet; riskli seri saldırılar kur.','echo','wind'],
  ['phantom','Hayalet','#8784bb','Gölge izleri ve kaçınma ile düşmanın hedef seçimini boşa çıkar.','stance','dark'],
  ['executioner','Cellat','#b65f58','Savunmayı aç, eşik altına indir ve infazı doğru sırada kullan.','execute','phys']
 ],
 cleric:[
  ['inquisitor','Engizitör','#d6bb76','Kutsal işaretler koy, düşman savunmasını aç ve hüküm indir.','mark','holy'],
  ['oracle','Kâhin','#8bbad4','Önsezi ve yankı ile gelecek darbeyi takım lehine çevir.','echo','holy'],
  ['lifebinder','Yaşam Bağlayıcı','#83bd91','Şifa, yenilenme ve fazla canı bariyere dönüştür.','heal','holy'],
  ['exorcist','Ruh Kovucu','#a18bc5','Lanetleri sök, karanlığı mühürle ve zayıflamış ruhları tüket.','curse','dark'],
  ['templar','Kutsal Muhafız','#d6c18a','Siper kur, darbeyi karşıla ve korumayı karşı saldırıya dönüştür.','ward','holy'],
  ['dawnpriest','Şafak Rahibi','#e9c978','Kutsal rünleri sırala; arınma ve ışık patlamasıyla alanı temizle.','rune','holy'],
  ['martyr','Adanmış','#c77b78','Canını ve kaynağını kontrollü harcayarak takımını ayakta tut.','sacrifice','holy'],
  ['arbiter','Hüküm Veren','#d0a66b','Zayıflatılmış hedefleri işaretle ve doğru eşikte cezalandır.','execute','holy'],
  ['apothecary','Kutsal Eczacı','#8bb69c','İksir, arınma ve uzun süreli destek etkileriyle savaşın temposunu yönet.','totem','water']
 ],
 lancer:[
  ['dragoon','Ejder Süvarisi','#ce8b5b','Hücum ve ejder aleviyle hedefe dalıp geri çekil.','burn','fire'],
  ['spearwall','Mızrak Duvarı','#8eb8d1','Ön hattı sabitle, saldırıyı karşıla ve müttefiki koru.','ward','phys'],
  ['impaler','Kazıkçı','#b86c68','Hedefi sabitle, zırhını del ve kanamayı tüket.','bleed','phys'],
  ['skirmisher','Mızrak Akıncısı','#d4b66e','Arka hatta uzan, hat boyunca del ve zincir saldırı kur.','combo','wind'],
  ['tempest','Gök Mızrağı','#88b9d2','Şimşek yüklerini hedefler arasında sıçrat.','storm','thun'],
  ['forgeguard','Ocak Muhafızı','#9f9e91','Ağır zırh ve kalkanı kaynak döngüsüyle birleştir.','stance','earth'],
  ['cavalry','Atlı Hücum','#bf8d62','Momentum biriktir, tek hedefe yüksek hareket hasarı uygula.','mark','wind'],
  ['bannerman','Sancaktar','#d7c58a','Takımın saldırı ve savunmasını sancak süresiyle senkronize et.','totem','holy'],
  ['dragonheart','Ejder Yüreği','#bc6b57','Alev ve kan bağıyla risk al, büyük darbeleri hazırlayıp boşalt.','sacrifice','fire']
 ],
 druid:[
  ['rootwarden','Kök Muhafızı','#8da96b','Kök yükleriyle hareketi kes, hedefleri doğanın içine sabitle.','trap','earth'],
  ['stormcaller','Fırtına Çağıran','#8cbad1','Şimşek ve rüzgârı zincirleyerek alanı kontrol et.','storm','thun'],
  ['lifegrower','Yaşam Filizi','#8ebc8c','Şifa ve yenilenmeyi fazla can kalkanına dönüştür.','heal','water'],
  ['wildshaper','Yaban Biçimci','#b39c68','Biçim ve duruş değiştirerek her tur farklı avantaj kazan.','stance','phys'],
  ['thornkeeper','Diken Bekçisi','#87a86d','Diken ve zehir bırak; gelen hasarı doğanın karşılığına çevir.','bleed','earth'],
  ['grovekeeper','Koru Bekçisi','#79a994','Totem ve kök aurasıyla takımın savaş alanını değiştir.','totem','earth'],
  ['mooncaller','Ay Çağıran','#9c91c6','Ay döngüsü ve büyü yankısıyla gecikmeli patlamalar kur.','echo','holy'],
  ['plaguebloom','Veba Çiçeği','#9bad66','Zehirli sporları yay, dozları tüket ve düşmanı çökert.','poison','dark'],
  ['primalist','İlkel Güç','#c28a59','Elementler arasında geçiş yap; her element sonraki hamleyi hazırlar.','rune','fire']
 ],
 monk:[
  ['flow','Akış Ustası','#d1b27b','Ki ve kombo ritmini yönet; aynı hamleyi tekrarlamadan seri kur.','combo','wind'],
  ['ironfist','Demir Yumruk','#b98068','Denge kır, sersemletme penceresi aç ve ağır darbeyle bitir.','trap','phys'],
  ['windwalker','Rüzgâr Gezgini','#8cc6d0','Kaçınma ve çoklu vuruşları hız kaynağına dönüştür.','stance','wind'],
  ['breathkeeper','Nefes Muhafızı','#9bb88a','Nefes döngüsüyle Ki üret, doğru anda tüm gücü boşalt.','echo','holy'],
  ['spiritfist','Ruh Yumruğu','#b29acf','Ruh rünleriyle işaretle, tüket ve element geçişi yap.','rune','holy'],
  ['countermaster','Karşılık Ustası','#d0b47d','Parry ve karşı vuruşlarla düşman saldırılarını fırsata çevir.','ward','phys'],
  ['palmweaver','Avuç Dokuyucu','#d8a36d','Basınç noktalarıyla işaret ve savunma açığı oluştur.','mark','phys'],
  ['serenity','Sükûnet Yolu','#8fb6b5','Kendini ve takımı iyileştir; fazla Ki’yi korumaya aktar.','heal','water'],
  ['dragonstyle','Ejder Stili','#c87b60','Alevli seri ve riskli kaynak boşaltımıyla patlayıcı döngü kur.','sacrifice','fire']
 ],
 bloodknight:[
  ['reaver','Kızıl Biçici','#ba5967','Kanama ve infaz pencerelerini kullan; her kesik sonraki hasadı besler.','bleed','dark'],
  ['bloodguard','Kan Muhafızı','#9d6268','Canını kalkan gibi kullan; aldığın darbeyi karşı saldırıya dönüştür.','ward','dark'],
  ['leech','Yaşam Sülüğü','#a65068','Hasarı cana ve kaynağa çevir; uzun savaşta kendi kendine yet.','drain','dark'],
  ['hemomancer','Kan Büyücüsü','#c35e77','Kan rünlerini yaz, biriktir ve kontrollü patlat.','rune','dark'],
  ['gravebrand','Mezar Damgası','#82718f','Lanet ve savunma açığıyla rakibin gücünü söndür.','curse','dark'],
  ['crimsonduelist','Kızıl Düellocu','#c16b71','Tek hedefi işaretle ve kan bedelini bitirişe dönüştür.','mark','phys'],
  ['predator','Kan Avcısı','#9c5a68','Yaralı hedefi takip et; can eşiğine göre daha sert vur.','execute','dark'],
  ['covenant','Kan Yemini','#a67d84','Kendini feda et, takımına güç aktar ve bedeli geri kazan.','sacrifice','holy'],
  ['deathspiral','Ölüm Sarmalı','#b64c5b','Kan zinciri ve çok vuruşlu akışlarla hasadı sürekli yenile.','combo','dark']
 ],
 shaman:[
  ['totemist','Totem Bilgesi','#81bfae','Totem dik, takım aurasını sürdür ve alanı ruhlarla tut.','totem','earth'],
  ['spiritwalker','Ruh Gezgini','#98b6ce','Ataların yankısını biriktir; sonraki büyüye ek darbe hazırla.','echo','holy'],
  ['stormcaller','Gök Ayinci','#81b9d1','Şimşek yükü kur ve düşmanlar arasında zincirle.','storm','thun'],
  ['frostcaller','Buz Ayinci','#8cc9d9','Kırağı ve donma ile düşmanın hareket penceresini daralt.','frost','ice'],
  ['earthspeaker','Toprak Sözcüsü','#a78a67','Kök ve taşla kapan kur, ağır darbeleri siperle karşıla.','trap','earth'],
  ['flamekeeper','Alev Koruyucu','#d37d5c','Alev yüklerini biriktir, takımını yakmadan köz patlaması yap.','burn','fire'],
  ['lifesinger','Yaşam Ezgicisi','#90bd92','Şifa ve korumayı ritimle; takım yaralarını tek döngüde sar.','heal','water'],
  ['hexweaver','Lanet Dokuyucu','#9c7ab8','Lanetleri katmanla, savunmayı aç ve ruh yükünü tüket.','curse','dark'],
  ['soulbinder','Ruh Bağlayıcı','#9aa1c7','Ruh bağlarını işaretle; hasarı, kaynağı ve desteği senkronize et.','mark','holy']
 ]};
 const PASS_SUFFIX=['Ustalık','İçgüdü','Akış','Derinleşme','Sağlamlık','Sezgi','İrade','Uyum','Miras'];
 const VERBS={
 burn:['Kıvılcım','Köz','Alev Yelpazesi','Kül Patlaması','Kor Duruşu','Alev Bağı','Yanık Avı','Ateş Hattı','Cehennem'],
 frost:['Kırağı','Buz Örgüsü','Don Dalgası','Kristal Kırımı','Kış Nefesi','Buzul Bağı','Çatlak Avı','Sıfır Noktası','Sonsuz Kış'],
 storm:['Statik Yük','Fırtına Duruşu','Yıldırım Zinciri','Aşırı Yük','Gök Gürleyişi','Fırtına Bağı','İletken Açık','Şimşek Halkası','Gök Yarığı'],
 poison:['Zehir Damlasi','Toksin Örgüsü','Spor Yayılımı','Doz Patlaması','Zehir Derisi','Karışım','Ölümcül Doz','Veba Bulutu','Son Damla'],
 bleed:['İlk Kesik','Kan Ritmi','Yara Yelpazesi','Kan Hasadı','Kızıl Duruş','Kan Payı','Açık Atardamar','Kasap Çemberi','Son Kesik'],
 trap:['İz Kapanı','Tetik Düzeneği','Kapan Alanı','Tuzak Tetikleme','Sessiz Hazırlık','Av Sahası','Hamle Kesici','Dar Koridor','Ölüm Kapanı'],
 shadow:['Gölge İzi','Perde Adımı','Karanlık Yayılım','Gölge Kopuşu','Sis Duruşu','Gece Bağı','Kör Nokta','Hiçlik Yarığı','Gece Hükmü'],
 ward:['Ön Saf Yemini','Kalkan Bağı','Siper Çemberi','Darbe Karşılama','Demir Nefes','Koruyucu Hat','Karşılık Penceresi','Son Savunma','Sarsılmaz Kale'],
 heal:['Şifa Dokunuşu','Yaşam Örgüsü','Arınma Dalgası','Fazla Can Kalkanı','Huzur Nefesi','Birlikte İyileş','Yara Kapatma','Direnç Duası','Yaşam Mührü'],
 totem:['Totem Dikimi','Atalar Nöbeti','Ruh Halkası','Totem Boşalımı','Ruh Akışı','Paylaşılan Öz','Toprak Bağı','Ata Çağrısı','Kadim Totem'],
 echo:['İlk Yankı','Odak Biriktir','Çift Büyü','Yankı Patlaması','Zihin Açıklığı','Ortak Rezonans','Gecikmiş Darbe','Yankı Zinciri','Son Rezonans'],
 combo:['Ritim Kur','Akış Değiştir','Üçlü Seri','Kombo Boşalt','Denge Değişimi','Eş Zamanlılık','Açık Avı','Fırtına Serisi','Kusursuz Akış'],
 drain:['Öz Çekiş','Kan Alma','Ruh Süzüşü','Öz Boşaltımı','Açlık Duruşu','Paylaşılan Öz','Tükeniş','Ruh Hasadı','Son Nefes'],
 stance:['Duruş Al','Ağırlık Değiştir','Karşı Hamle','Duruş Boşalt','İç Denge','Saf Düzeni','Kırılma Noktası','Akıcı Savunma','Usta Duruş'],
 companion:['Yoldaş Çağrısı','İzci Komutu','Çift Saldırı','Sürü Hücumu','Birlikte Av','Yoldaş Koruması','Avı Sıkıştır','Sürü Çemberi','Alfa Buyruğu'],
 sacrifice:['Kan Bedeli','Acıdan Güç','Kızıl Dalga','Bedel Tahsili','Son Direnç','Kan Yemini','Kurban Vuruşu','Kızıl Çöküş','Yaşamın Sonu'],
 execute:['Hüküm İşareti','Açık Yara','Avı Daralt','İnfaz Hazırlığı','Keskin Nefes','Takım Hedefi','Eşik Darbesi','Cellat Çemberi','Son Hüküm'],
 mark:['İz Sürüşü','Nişan Çizgisi','Çifte İz','Mühür Bozumu','Avcı Nefesi','Takım İşareti','Zayıf Nokta','Keskin Tuzak','Son Hüküm'],
 curse:['Kara İşaret','Ruh Baskısı','Lanet Dalgası','Mührü Kopar','Karanlık Duruş','Günah Payı','Çöküş Noktası','Mezar Çemberi','Son Lanet']
 };
 function descFor(mode,phase,el){
  const elName=({fire:'ateş',ice:'buz',thun:'şimşek',earth:'toprak',wind:'rüzgâr',holy:'kutsal',dark:'karanlık',water:'su',phys:'fiziksel'}[el]||'element');
  const D={
   burn:['Hedefte köz yükü biriktirir. Yanma süresi dolmadan tekrar kullanırsan hasar penceresini uzatırsın.','Kendini korla sarar; bir sonraki alev hamlesi güçlenir.','Alevi yaşayan düşmanlara yayar.','Yanma yüklerini tüketerek ek patlama hasarı verir.','Saldırı duruşuna geçer; ateş gücünü kısa süre artırır.','Takıma saldırı ve hız desteği sağlar.','Yanmakta olan hedefe yoğun tek hedef darbesi indirir.','Hedefin kaçışını yavaşlatır ve kontrol şansı yaratır.','Alana yüksek ateş hasarı verir; hayatta kalanlara yanma bırakır.'],
   frost:['Hedefe kırağı yükler ve hareketini yavaşlatır.','Kendi savunmanı buz zırhıyla güçlendirir.','Yavaşlamayı çevredeki düşmanlara yayar.','Birikmiş kırağıyı kırarak hedefe ek hasar verir.','Kaçınma ve savunma penceresi açar.','Takımı yavaşlatma etkilerine karşı korur.','Yavaş veya donmuş hedefe daha sert vurur.','Düşman grubunu geniş ölçekte yavaşlatır.','Buz patlamasıyla alanı vurur ve kırağı yükü bırakır.'],
   storm:['Hedefe statik yük işler.','Odaklanıp sonraki şimşek darbene güç toplarsın.','Şimşek yükünü yaşayan hedeflere sıçratır.','Birikmiş statik yükü tüketip ek hasar çıkarır.','Hız ve kritik penceresi açar.','Takımın hızını artırır.','Yüklü hedefin savunmasını deler.','Alanı şimşekle vurur ve sersemletme şansı yaratır.','Bütün yükleri patlatan yüksek maliyetli fırtına.'],
   poison:['Hedefe zehir dozu bırakır.','Bir sonraki zehir uygulamasını güçlendirecek karışım hazırlar.','Zehri birden fazla düşmana yayar.','Zehir dozlarını tüketerek patlama hasarı çıkarır.','Zehirli saldırılara karşı direnç kazanırsın.','Takımın kaynak ve direnç akışını iyileştirir.','Çok zehirli hedefe infaz darbesi vurur.','Düşman grubuna zehir sisi yayar.','Bütün zehir yüklerini tüketen veba patlaması.'],
   bleed:['Hedefin üzerinde kanama başlatır.','Kanama sürerken kendi saldırı ritmini güçlendirir.','Yarayı yakındaki düşmanlara taşır.','Kanama yükünü tüketerek hasarı ve küçük iyileşmeyi tetikler.','Canını riske edip saldırı gücü kazanırsın.','Takıma sınırlı can yenileme verir.','Kanayan hedefe ağır tek darbe indirir.','Ön saftaki hedefleri yaralar.','Kanama birikimini toplu hasada çevirir.'],
   trap:['Hedefi tuzağa işaretler ve yavaşlatır.','Bir sonraki tuzağın tetik gücünü yükseltir.','Kapanı bütün düşman grubuna yayar.','Tuzak yükünü tüketerek ek hasar ve kısa kontrol uygular.','Kaçınma ve hız kazanırsın.','Takımın önüne koruyucu av alanı kurarsın.','Güç toplayan düşmanın hamlesini iptal eder.','Dar bir hatta alan hasarı verir.','Bütün tuzakları tetikleyen kapan zinciri.'],
   shadow:['Hedefin üzerine karanlık iz bırakır.','Kaçınma kazanıp gölgeye çekilirsin.','Körlük ve karanlık baskısını gruba yayarsın.','Karanlık yükünü tüketip ek hasar verirsin.','Kritik ve kaçınma penceresi açarsın.','Takımı karanlık etkilere karşı güçlendirirsin.','Kör veya işaretli hedefi cezalandırırsın.','Karanlık alan hasarı verir.','Yükleri tüketen gölge patlaması.'],
   ward:['Kendine savunma yükü kazandırır.','Takımın üzerine küçük kalkanlar dağıtır.','Takım genelinde savunma hattı kurar.','Gelen darbeyi karşılık fırsatına çevirir.','Kendi savunmanı ve yenilenmeni artırır.','Takımın saldırı ve savunmasını dengeler.','Saldırana karşı otomatik karşılık penceresi açar.','Düşmanın saldırı gücünü düşürür.','Takımın tamamına güçlü ama kısa ömürlü koruma verir.'],
   heal:['Bir müttefiki iyileştirir ve yenilenme başlatır.','Kendine şifa akışı kurarsın.','Bir müttefiki arındırıp küçük miktarda iyileştirir.','Fazla canı sınırlı kalkan değerine dönüştürür.','Şifa gücünü kısa süre artırır.','Takımın tamamını iyileştirir.','Düşük canlı dostu daha güçlü iyileştirir.','Olumsuz etkileri temizler ve direnç sağlar.','Güçlü grup şifası; diriltme içermez ve kaynak tüketir.'],
   totem:['Savaş alanına geçici totem bırakır.','Totem aurasının süresini uzatır.','Totem etkisini bütün takıma yayar.','Totem yükünü boşaltıp hedeflere element hasarı verir.','Ruh ve kaynak yenilenmesi kazanırsın.','Takımın savunmasını ve iyileştirmesini desteklersin.','Totem alanındaki hedefe ek hasar verir.','Ataların gücüyle alan hasarı uygular.','Totem süresini tüketip güçlü bir alan etkisi oluşturur.'],
   echo:['Sonraki yetenek için yankı yükü biriktirir.','Kaynak ve odak kazanırsın.','Bir önceki büyünün zayıf yankısını ek vuruşa çevirir.','Biriken yankıyı hasara dönüştürür.','Kritik ve kaynak akışı kazanırsın.','Takımın kaynak yenilenmesini artırırsın.','Önceki yeteneğin gecikmeli darbesini tetikler.','Hedefler arasında yankı sıçratır.','Yankı yüklerini tüketen güçlü büyü.'],
   combo:['Bir kombo ritmi başlatır.','Farklı dala geçtiğinde kombo gücünü artırır.','Arka arkaya vuruş yapar.','Biriken kombo yükünü tüketir.','Saldırı ve kaçınma arasında geçiş yaparsın.','Takım saldırısını senin ritmine bağlar.','Önceki hamleden farklıysa ek hasar verir.','Alan kombosu kurar.','Üç farklı dalı bağlayınca en yüksek değeri alır.'],
   drain:['Düşmandan kaynak çalar.','Can emen saldırı yaparsın.','Birden çok hedeften küçük kaynak çekersin.','Birikmiş öz yükünü tüketerek hasar verir.','Can çalma gücünü yükseltirsin.','Takımın küçük bir kaynak kazanır.','Yüksek canı olan hedeften daha fazla kaynak çekersin.','Alan sömürüsü yaparsın.','Tüm yükleri boşaltıp kaynak ve hasarı dengeler.'],
   stance:['Dövüş duruşunu değiştirirsin.','Duruş değiştirerek savunma alırsın.','Düşman saldırısını karşılık fırsatına çevirirsin.','Duruş yükünü tüketerek saldırırsın.','Kısa süreli dayanıklılık kazanırsın.','Takımın pozisyonunu güçlendirirsin.','Savunması açık hedefe karşılık verirsin.','Saldırı ve savunma ritmini birleştirirsin.','Usta duruşuyla hem saldırı hem savunma kazanırsın.'],
   companion:['Yoldaş saldırısını çağırırsın.','Yoldaşın bir sonraki vuruşunu güçlendirirsin.','Yoldaş ve sen aynı hedefe vurursunuz.','Sürü saldırısını tüm düşmanlara yayarsın.','Yoldaş saldırdıkça küçük kaynak kazanırsın.','Yoldaşa koruma verirsin.','Yaralı hedefi birlikte sıkıştırırsınız.','Sürü alan hasarı verir.','Yoldaş döngüsünü bitirici saldırıya çevirirsin.'],
   sacrifice:['Az miktarda can ödeyerek güç kazanırsın.','Kaybettiğin cana göre saldırı artışı alırsın.','Kan bedelini alana yayarsın.','Ödenmiş bedeli hasar ve can emmeye çevirirsin.','Kendine yenilenme ve savunma sağlarsın.','Takıma sınırlı saldırı desteği verirsin.','Düşük canlı hedefe riskli darbe indirirsin.','Canını daha fazla ödeyerek alanı vurursun.','Canını 1 HP altına düşürmeden son bedeli tahsil edersin.'],
   execute:['Hedefi hüküm işaretiyle belirler.','Savunmasını açar.','İşareti yakın hedeflere taşır.','İnfaz yükünü tüketip hasar verir.','Kritik penceresi açarsın.','Takımın aynı hedefe odaklanmasını sağlar.','Canı düşük hedefe ek hasar verir.','Alanı vurup zayıf hedefleri işaretler.','Can eşiğinin altındaki hedefe yüksek maliyetli infaz uygular.'],
   curse:['Hedefe lanet yükü bırakır.','Saldırı gücünü ve savunmasını düşürür.','Lanet dalgasını yayar.','Lanet yükünü tüketip karanlık hasar verir.','Lanetlere karşı koruma kazanırsın.','Takıma ruh koruması sağlarsın.','Lanetli hedefe ek hasar verirsin.','Bütün grubu zayıflatırsın.','Lanet yüklerini tüketen son hüküm.']
  };
  return (D[mode]||D.combo)[phase]+' Element: '+elName+'.';
 }
 function baseSpec(cls,path,i,lv){
  const mode=path[4],el=path[5],phase=i;
  const pow=[.78,.92,.86,1.25,0,.72,1.48,.92,1.85][i];
  const tgt=i===2||i===7||i===8?'all':i===4?'self':i===5?'allies':'one';
  const cost=Math.max(4,Math.round((mpRef(cls,lv)||80)*(.055+i*.003)+lv*.22));
  const st=MODE_STATUS[mode],out={lv,cost,tgt,el,pow,d:descFor(mode,i,el),cx:{mode,phase,path:path[0],el},_pic:MODE_ICON[mode]||ICON_EL[el]||'S_Magic01'};
  if(mode==='ward'&&i===0){delete out.pow;out.tgt='self';out.buff=[['defup',2],['shield',1]]}
  if(mode==='stance'&&i===0){delete out.pow;out.tgt='self';out.buff=[['defup',1],['haste',1]]}
  if(mode==='heal'&&i===6){delete out.pow;out.heal=1.35;out.tgt='ally'}
  if(mode==='heal'&&i===7){delete out.pow;out.heal=.38;out.tgt='allies';out.buff=[['defup',2],['regen',3]];out.cure=1}
  if(mode==='burn')out.st=[['burn',i===7?.55:.72,3]];
  if(mode==='frost')out.st=[['slow',.75,3],['freeze',i===7?.22:.1,1]];
  if(mode==='storm')out.st=[['stun',i===7?.22:.12,1]];
  if(mode==='poison')out.st=[['poison',.82,4]];
  if(mode==='bleed')out.st=[['bleed',.78,3]];
  if(mode==='trap')out.st=[['slow',.8,2],['stun',i===7?.22:.1,1]];
  if(mode==='shadow')out.st=[['blind',.65,2]];
  if(mode==='curse')out.st=[['atkdn',.72,3],['defdn',.5,3]];
  if(mode==='mark'||mode==='execute')out.critB=i===6?28:12;
  if(mode==='combo')out.hits=i===2?3:i===8?4:i===3?2:1;
  if(mode==='drain')out.drain=1;
  if(mode==='heal'){if(i===0||i===3||i===5||i===8){out.heal=i===8?1.0:i===5?.38:.8;delete out.pow;out.tgt=i===0?'ally':i===5||i===8?'allies':'one';if(i===8)out.buff=[['regen',3]]}}
  if(mode==='ward'||mode==='stance'){
   if(i===1||i===4) {delete out.pow;out.tgt='self';out.buff=[['defup',3],['shield',2]]}
   if(i===5||i===8){delete out.pow;out.tgt='allies';out.buff=[['defup',i===8?4:2],['shield',i===8?3:1]]}
  }
  if(mode==='totem'&&i===0){delete out.pow;out.tgt='self';out.buff=[['regen',3]]}
  if(mode==='echo'&&i===1){delete out.pow;out.tgt='self';out.mpgain=.12;out.buff=[['focus',3]]}
  if(mode==='sacrifice'&&i===4){delete out.pow;out.tgt='self';out.buff=[['atkup',3],['regen',2]]}
  if(mode==='companion'&&i===5){delete out.pow;out.tgt='allies';out.buff=[['atkup',2],['haste',2]]}
  if(i===6)out.bonus=[st||'slow',1.2];
  if(i===8){out.cd=3;out.cost=Math.round(cost*1.35)}
  if((i===2||i===7||i===8)&&!(mode==='heal'&&(i===6||i===7||i===8))&&!(mode==='ward'&&i===8)&&!(mode==='stance'&&i===8))out.pow=pow*(i===8?.95:1);
  if(i===5&&!out.heal){out.tgt='allies';out.buff=out.buff||[['atkup',2]];delete out.pow}
  return out;
 }
 function mkBranch(cls,p){
  const B={k:p[0],n:p[1],c:p[2],d:p[3],nodes:[],tiers:[0,1,2,3,4,5,6,7,8],_cp:1};
  const mode=p[4];
  for(let i=0;i<9;i++){
   const lv=LEVELS[i],id='cp_'+cls+'_'+p[0]+'_'+i,spec=baseSpec(cls,p,i,lv);
   const skill=Object.assign({id,n:p[1]+' · '+(PHASE_NAMES[mode]||VERBS[mode]||VERBS.combo)[i],cls,group:'base',tgt:'one'},spec);skill._eldoriaOriginal=JSON.parse(JSON.stringify(skill));
   SKX[id]=skill;(SK[cls]=SK[cls]||[]).push(skill);
   const N={id:'n_'+id,kind:'act',act:id,n:skill.n,lv,max:1,tier:i,pos:i,req:REQS[i],b:B.k,cls,d:skill.d,big:i===8,cp:1};
   B.nodes.push(N);CTALN[N.id]=N;
  }
  for(let i=0;i<9;i++){
   const id='cp_'+cls+'_'+p[0]+'_p'+i;
   const N={id,kind:'pas',n:p[1]+' · '+PASSIVE_NAMES[i],lv:LEVELS[i],max:3,tier:i,pos:i,req:REQS[i],b:B.k,cls,
    d:PASSIVE_NAMES[i]+' kademesi: '+(i===0?'yetenek hasarına küçük katkı':i===1?'kaynak akışına katkı':i===2?'durum sürelerine katkı':i===3?'durum uygulama şansına katkı':i===4?'bu yolun imza mekaniğine katkı':i===5?'farklı dalları art arda kullandığında kombo gücüne katkı':i===6?'iyileştirme gücüne katkı':i===7?'kontrol etkilerine katkı':'element hasarına katkı')+'.',
    fx:Object.assign({},PASSIVE_FX[i]),cpass:{key:PASSIVE_KEYS[i],value:[.012,.012,.25,.015,.025,.018,.02,.015,.012][i]},rune:mode};
   B.nodes.push(N);CTALN[id]=N;
  }
  return B;
 }
 function moveLegacySubclasses(cls,created){
  const old=T9[cls]||[],subs=old.filter(b=>b.sub),keep=old.filter(b=>!b.sub);
  const map={
   mage:{elemental:'pyre',necro:'void'},ranger:{sniper:'deadeye',beastm:'beastmaster'},
   rogue:{shadowd:'shadow',venom:'venom'},cleric:{saint:'lifebinder',inquis:'inquisitor'},
   lancer:{dragoon:'dragoon',stormlance:'tempest'},druid:{warden:'rootwarden',stormcall:'stormcaller'},
   monk:{ironfist:'ironfist',windsage:'windwalker'},bloodknight:{reaper:'gravebrand',vampire:'leech'},
   shaman:{totemist:'totemist',skycaller:'stormcaller'}
  };
  for(const sb of subs){
   const destKey=(map[cls]||{})[sb.sub]||created[0].k,dest=created.find(x=>x.k===destKey)||created[0];
   for(const N of sb.nodes||[]){
    N.b=dest.k;N.cls=cls;N.sub=undefined;N.awk=false;N.req=Math.min(N.req||0,17);
    if(N.act&&SKX[N.act]){SKX[N.act].group='base';SKX[N.act].cls=cls}
    dest.nodes.push(N);CTALN[N.id]=N;
   }
  }
  return keep;
 }
 function migrateWarriorBranches(){
  const tree=T9.warrior;if(!tree)return;
  const old=tree.filter(b=>['paladin','berserker'].includes(b.sub||String(b.k||'').replace(/^sub_/,'')));
  if(!old.length)return;
  const targets={banner:['pa1','pa3','pa4','pa6','aw_paladin0'],bulwark:['pa2','pa5','aw_paladin1'],blood:['be1','be2','be4','be5','aw_berserker1'],gladiator:['be3','be6','aw_berserker0']};
  for(const B of old)for(const N of B.nodes||[]){
   const legacy=B.sub||String(B.k||'').replace(/^sub_/,'');
   let destKey=legacy==='paladin'?'banner':'blood';
   if(N.act){for(const k in targets)if(targets[k].includes(N.act)){destKey=k;break}}
   const dest=tree.find(x=>x.k===destKey);if(!dest)continue;
   N.b=dest.k;N.cls='warrior';N.sub=undefined;N.awk=false;N.req=Math.min(N.req||0,20);
   if(N.act&&SKX[N.act]){SKX[N.act].group='base';SKX[N.act].lv=Math.max(LEVELS[0],Math.min(LEVELS[8],SKX[N.act].lv||30))}
   dest.nodes.push(N);CTALN[N.id]=N;
  }
  for(let i=tree.length-1;i>=0;i--)if(['paladin','berserker'].includes(tree[i].sub||String(tree[i].k||'').replace(/^sub_/,'')))tree.splice(i,1);
  for(const B of tree){B.tiers=[...new Set(B.nodes.map(n=>n.tier||0))].sort((a,b)=>a-b);B.nodes.sort((a,b)=>(a.tier||0)-(b.tier||0)||a.lv-b.lv)}
 }
 migrateWarriorBranches();
 const BUILT={};
 for(const cls of CLASSES){
  const created=(PATHS[cls]||[]).map(p=>mkBranch(cls,p));
  const keep=moveLegacySubclasses(cls,created);
  const full=keep.concat(created);
  for(const B of full){
   B.nodes.forEach(n=>{n.cls=cls;n.b=B.k;if(n.awk){n.awk=false}if(n.sub)n.sub=undefined});
   const tiers=[...new Set(B.nodes.map(n=>Math.min(8,Math.max(0,n.tier||0))))].sort((a,b)=>a-b);
   B.tiers=tiers.length?tiers:[0];
   for(const N of B.nodes){N.tier=Math.min(8,Math.max(0,N.tier||0));N.pos=B.tiers.indexOf(N.tier);N.req=Number.isFinite(N.req)?N.req:REQS[N.pos]||0;CTALN[N.id]=N}
  }
  T9[cls]=full;BUILT[cls]=created;
  SK[cls]=SK[cls]||[];
  SK[cls].sort((a,b)=>a.lv-b.lv);
 }
 /* Remove old subclass/awakening state from active characters without touching talent ranks. */
 const _ensure=t9Ensure;
 t9Ensure=function(p){const r=_ensure.apply(this,arguments);if(p){p.sub=null;p.awk=false;p.cq=null}return r};
 if(G&&G.p){t9Ensure(G.p);if(G.p.cls==='warrior'){G.p.sub=null;G.p.awk=false;G.p.cq=null}}
 /* Keep class quest/awakening encounters from creating new gates. */
 if(typeof endBattle==='function'&&!endBattle._cpNoClassQuest){const _endBattle=endBattle;endBattle=function(result){if(G.p){G.p.sub=null;G.p.awk=false;G.p.cq=null}return _endBattle.apply(this,arguments)};endBattle._cpNoClassQuest=true}
 /* Class passive extras: all are additive, rank-capped and deliberately small. */
 function cpPassive(p,key){if(!p||!p.tal)return 0;let n=0;for(const B of (T9[p.cls]||[]))for(const N of B.nodes||[])if(N.cpass&&N.cpass.key===key)n+=Math.min(N.max,p.tal[N.id]||0)*N.cpass.value;const caps={skillPower:.22,resourceFlow:.16,duration:2,statusChance:.24,signature:.2,crossCombo:.22,healing:.24,control:.2,elemental:.2};return Math.min(caps[key]??.3,n)}
 function cpState(t,mode){t.cpState=t.cpState||{};return t.cpState[mode]}
 function cpAddState(t,mode,el,stacks,duration){
  t.cpState=t.cpState||{};const cur=t.cpState[mode]||{stacks:0,turns:0,el};
  cur.stacks=Math.min(5,(cur.stacks||0)+stacks);cur.turns=Math.max(cur.turns||0,duration);cur.el=el||cur.el;t.cpState[mode]=cur;
 }
 function cpTargets(u,spec,picked){try{return targetsOf(u,spec,picked).filter(t=>t&&t.alive)}catch(e){return[]}}
 const MODE_BEHAVIOR={
  burn:{status:'burn',fx:'fire'},frost:{status:'slow',fx:'ice'},storm:{status:'slow',fx:'thun'},
  poison:{status:'poison',fx:'poison'},bleed:{status:'bleed',fx:'blood'},trap:{status:'slow',fx:'earth'},
  shadow:{status:'blind',fx:'dark'},curse:{status:'atkdn',fx:'dark'},mark:{status:'defdn',fx:'holy'},
  rune:{status:'slow',fx:'holy'},ward:{status:'defup',fx:'shield'},heal:{status:'regen',fx:'heal'},
  totem:{status:'regen',fx:'earth'},echo:{status:'focus',fx:'magic'},combo:{status:'bleed',fx:'wind'},
  drain:{status:'atkdn',fx:'dark'},stance:{status:'defup',fx:'shield'},companion:{status:'slow',fx:'wind'},
  sacrifice:{status:'bleed',fx:'fire'},execute:{status:'defdn',fx:'blood'}
 };
 async function cpProc(u,spec,picked){
  const cx=spec&&spec.cx;if(!cx||spec._cpNoProc||!u||!u.alive)return;
  const mode=cx.mode,phase=cx.phase,profile=MODE_BEHAVIOR[mode]||MODE_BEHAVIOR.combo;
  const targets=cpTargets(u,spec,picked),foes=targets.filter(t=>t.side!==u.side),friends=targets.filter(t=>t.side===u.side);
  const duration=cl(3+Math.floor(cpPassive(u,'duration')),2,5),sig=1+Math.min(.24,cpPassive(u,'signature'));
  if(phase===0||phase===1||phase===2||phase===7){
   for(const t of foes){
    cpAddState(t,mode,cx.el||spec.el||'phys',phase===2?1:1,duration);
    if(profile.status&&['burn','poison','bleed','slow','blind','atkdn','defdn'].includes(profile.status)&&mode!=='mark'&&mode!=='execute')applySt(t,{st:[[profile.status,cl(.35+cpPassive(u,'statusChance'),.2,.88),duration]]},u);
   }
  }
  if(phase===3||phase===8){
   const consume=phase===8?G.bt.foes.filter(t=>t.alive):foes;
   for(const t of consume){
    const state=cpState(t,mode);if(!state||!state.stacks)continue;
    const stacks=state.stacks;delete t.cpState[mode];
    const factor=(phase===8?.18:.22)*stacks*sig;
    const bonus=Math.max(1,Math.round(u.atk*factor));
    fxAt(t,profile.fx==='blood'?'dark':profile.fx,.95);
    await awaitDamage(t,bonus);
   }
  }
  if(phase===4){
   const selfBuff=mode==='ward'?['defup',3]:mode==='heal'?['regen',3]:mode==='shadow'?['evade',3]:mode==='sacrifice'?['atkup',3]:mode==='storm'?['haste',3]:['focus',3];
   addBuff(u,selfBuff[0],selfBuff[1]);
   if(mode==='sacrifice'){const pay=Math.min(Math.max(1,u.hp-1),Math.round(u.maxHp*.055));u.hp-=pay;u.mp=Math.min(u.maxMp,u.mp+Math.round(pay*.45));}
   if(mode==='echo')u.cpEchoT=Math.max(u.cpEchoT||0,2);
  }
  if(phase===5){
   for(const a of (G.bt&&G.bt.heroes||[]).filter(x=>x.alive)){
    if(mode==='heal'){await healUnit(a,a.maxHp*(.08+cpPassive(u,'healing')));addBuff(a,'regen',2)}
    else if(mode==='ward'||mode==='totem'){addBuff(a,'shield',2);addBuff(a,'defup',2)}
    else if(mode==='sacrifice'){addBuff(a,'atkup',2);addBuff(a,'regen',2)}
    else if(mode==='echo'||mode==='storm'){addBuff(a,'haste',2)}
    else addBuff(a,'atkup',2);
   }
   if(mode==='totem'){u.cpTotemT=Math.max(u.cpTotemT||0,3);u.cpTotemMode=mode;fxAt(u,'earth',1.2)}
  }
  if(phase===6){
   for(const t of foes){const st=cpState(t,mode);if(st&&st.stacks>0){const b=Math.max(1,Math.round(u.atk*(.16+cpPassive(u,'execute'))*st.stacks));await awaitDamage(t,b)}}
  }
  if(phase===7&&mode==='trap')for(const t of foes)if(t.charging)t.charging=null;
  if(phase===7&&mode==='mark')for(const t of foes)applySt(t,{st:[['defdn',.7,duration]]},u);
  if(phase===7&&mode==='ward')for(const t of foes)applySt(t,{st:[['atkdn',.65,duration]]},u);
  if(phase===8&&mode==='totem'&&u.cpTotemT>0){u.cpTotemT=0;u.cpTotemMode=null}
 }
 async function awaitDamage(t,d){if(t&&t.alive)await dealRaw(t,d,'#c9d7ed',null)}
 const _calc=calcHit;
 calcHit=function(a,t,spec,el){
  const r=_calc.apply(this,arguments);if(!r||r.miss||!spec||!spec.cx||!a||!a.isP)return r;
  let mult=1+cpPassive(a,'skillPower')+(spec.el&&spec.el!=='phys'?cpPassive(a,'elemental'):0);
  if(spec._cpCombo)mult+=Math.min(.3,cpPassive(a,'crossCombo')+.08);
  const mode=spec.cx.mode,state=cpState(t,mode);
  if(state&&state.stacks&&[3,6,8].includes(spec.cx.phase))mult+=Math.min(.28,state.stacks*(.035+cpPassive(a,'signature')));
  if(mult!==1)r.d=Math.max(1,Math.round(r.d*mult));return r;
 };
 const _do=doSpec;
 doSpec=async function(u,spec,label,picked){
  if(spec&&spec.cx&&u&&u.isP&&!spec._cpNoProc){
   const p=spec.cx.path,last=u.cpLastPath;
   const combo=!!last&&last!==p&&(u.cpComboT||0)>0;
   spec._cpCombo=combo;
   if(combo){u.cpCombo=Math.min(3,(u.cpCombo||0)+1);u.mp=Math.min(u.maxMp,u.mp+Math.round((spec.cost||0)*(.08+cpPassive(u,'resourceFlow'))))}
   else if(last&&last===p)u.cpCombo=0;
   u.cpLastPath=p;u.cpComboT=3;
   if(u.cpEchoT>0){spec._cpEcho=1;u.cpEchoT=0}
  }
  await _do.apply(this,arguments);
  if(spec&&spec.cx&&!spec._cpNoProc){
   await cpProc(u,spec,picked);
   if(spec._cpCombo&&spec.pow>0){const t=cpTargets(u,spec,picked)[0];if(t)fxAt(t,'holy',.65)}
   if(spec._cpEcho&&spec.pow>0){const t=cpTargets(u,spec,picked)[0];if(t)await awaitDamage(t,Math.max(1,Math.round(u.atk*spec.pow*.22)))}
  }
 };
 /* Multi-action units: conditions, cooldowns and resources tick once per complete unit turn. */
 const _end=endTurn;
 endTurn=function(u){
  const bt=G.bt,controlled=!!(u&&u.st&&(u.st.freeze||u.st.stun||u.st.sleep));
  if(bt&&bt.order&&bt.order.includes(u)){
   if(controlled)bt.order=bt.order.filter(x=>x!==u);
   else return;
  }
  _end.apply(this,arguments);
  if(u){
   if(u.cpComboT>0)u.cpComboT--;
   if(u.cpEchoT>0)u.cpEchoT--;
   if(u.cpTotemT>0){u.cpTotemT--;if(u.cpTotemT===0)u.cpTotemMode=null}
   if(u.cpState)for(const k of Object.keys(u.cpState)){const s=u.cpState[k];s.turns--;if(s.turns<=0)delete u.cpState[k]}
   if(u._ccDR>0){u._ccDecay=(u._ccDecay||0)+1;if(u._ccDecay>=3){u._ccDecay=0;u._ccDR--}}
  }
 };
 /* Avoid repeated cooldown reduction and resource regeneration on extra actions. */
 const _cd=cdTick;cdTick=function(u){if(G.bt&&u&&u._cpCdRound===G.bt.round)return; if(u&&G.bt)u._cpCdRound=G.bt.round;return _cd.apply(this,arguments)};
 const _apply=applySt;
 applySt=function(t,spec,src){
  if(!spec||!spec.st||!t||!t.alive)return;
  for(const x of spec.st){
   const k=x[0],dr=k==='stun'||k==='freeze'||k==='sleep',st=x[1],raw=Math.max(0,st*(1+((src&&src.pv&&src.pv.stCh)||0)+cpPassive(src,'statusChance')+(dr?cpPassive(src,'control'):0)));
   const extra=dr?0:Math.floor(cpPassive(src,'duration'));const baseDur=x[2]||((ST[k]||{}).d)||1;const dur=k==='defdn'?Math.max(3,baseDur+extra):Math.max(1,baseDur+extra);
   let chance=Math.min(.9,raw);
   if(t.boss&&BADST.includes(k))chance*=dr?.42:.7;
   if(dr){const stage=Math.min(3,t._ccDR||0),scale=[1,.58,.32,.18][stage];chance*=scale}
   if(Math.random()<chance){
    if(dr){t._ccDR=Math.min(3,(t._ccDR||0)+1);t._ccDecay=0}
    t.st[k]=Math.max(t.st[k]||0,dur);
    const key=k==='burn'?'fire':k==='freeze'||k==='slow'?'ice':k==='stun'?'thun':k==='poison'?'poison':k==='bleed'?'dark':k==='defdn'?'earth':k==='blind'||k==='sleep'?'dark':k==='atkdn'?'shadow':'holy';
    fxAt(t,key,.55);
   }
  }
 };
 /* One MP/HP regeneration tick per real unit turn, not per action slot. */
 
 /* Fixed status icons over units; no floating text labels for debuffs or runes. */
 const STATUS_META={
  burn:['Yanma','S_Fire01','Her tur sonunda yanma hasarı alır.'],freeze:['Donma','S_Ice01','Hareket edemez; tam turu iptal olur.'],stun:['Sersemletme','S_Thunder01','Sonraki tam turunu kaybeder.'],sleep:['Uyku','S_Shadow01','Uyanana kadar eylem yapamaz.'],
  poison:['Zehir','S_Poison01','Her tur zehir hasarı alır.'],bleed:['Kanama','S_Dagger02','Her tur kanama hasarı alır.'],slow:['Yavaşlama','S_Ice02','Hız ve sıra önceliği düşer.'],blind:['Körlük','S_Shadow03','Saldırıların isabeti düşer.'],
  atkdn:['Saldırı zayıflığı','S_Shadow02','Saldırı gücü azalır.'],defdn:['Savunma açığı','E_Metal05','Savunması düşer; üç tam tur sürer.'],defup:['Savunma artışı','S_Buff01','Gelen hasarı azaltır.'],atkup:['Saldırı artışı','S_Buff02','Verilen hasarı artırır.'],
  shield:['Kalkan','S_Buff03','Gelen hasarı emer.'],regen:['Yenilenme','S_Holy02','Tur sonunda can yeniler.'],haste:['Hız','S_Wind01','Sıra önceliğini artırır.'],evade:['Kaçınma','S_Wind02','Bazı saldırılardan sıyrılır.'],
  focus:['Odak','S_Magic02','Bir sonraki saldırı için güç biriktirir.'],critup:['Kritik','S_Sword16','Kritik şansı artar.'],taunt:['Kışkırtma','S_Buff04','Düşman saldırılarını üzerine çeker.'],
  mark:['İşaret','S_Bow01','Sonraki saldırılar işaret yükünü kullanabilir.'],rune:['Element rünü','S_Magic01','Element yükü birikir; patlatılabilir.'],
  trap:['Tuzak','S_Earth02','Hedef sabitlenir ve kontrol etkilerine açık olur.'],expose:['Açık','S_Dagger03','Hedef daha fazla hasar alır.'],ward:['Siper','S_Buff01','Koruma yükü gelen darbeyi azaltır.'],
  burnRune:['Ateş rünü','S_Fire01','Ateş yükü patlatılabilir.']
 };
 const stateIcons=()=>{
  const R=[];
  for(const B of T9.warrior||[])if(B&&B.nodes)for(const N of B.nodes)if(N.act&&SKX[N.act])SKX[N.act].group='base';
  for(const cls of CLASSES)for(const B of T9[cls]||[])for(const N of B.nodes||[])if(N.act&&SKX[N.act]){SKX[N.act].group='base';N.awk=false}
 };
 stateIcons();
 /* Use the correct elemental atlas glyph for the new passive nodes. */
 const _treeIcon=t9Ico;
 t9Ico=function(N,sz){
  if(N&&N.cpass){const key=MODE_ICON[N.rune]||ICON_EL[N.rune]||'S_Magic01';return icoHTML('7:'+key,sz)}
  return _treeIcon.apply(this,arguments)
 };
 const _treeDetail=t9Detail;
 t9Detail=function(p,N,B){
  let h=_treeDetail.apply(this,arguments);
  if(!N||!N.cpass||!p)return h;
  const key=N.cpass.key,rank=(p.tal||{})[N.id]||0,next=Math.min(N.max,rank+1),v=N.cpass.value;
  const labels={skillPower:'Yetenek hasarı',resourceFlow:'Kaynak iadesi',duration:'Durum süresi',statusChance:'Durum uygulama şansı',signature:'Uzmanlık imza etkisi',crossCombo:'Dal değişimli kombo',healing:'İyileştirme gücü',control:'Sersemletme / dondurma şansı',elemental:'Element hasarı'};
  const current=key==='duration'?(v*rank).toFixed(2)+' tur':(v*rank*100).toFixed(1)+'%';
  const nextVal=key==='duration'?(v*next).toFixed(2)+' tur':(v*next*100).toFixed(1)+'%';
  const note='<p class="mt"><b>'+labels[key]+'</b><br>Şu an: '+current+'<br>Sonraki kademe: '+nextVal+'</p>';
  const at=h.lastIndexOf('</div>');
  return at>=0?h.slice(0,at)+note+h.slice(at):h+note;
 };
 const _drawBattle=drawBattle;
 function iconFor(key,obj){
  if(key==='cpRune'||key==='wrRune')return ICON_EL[(obj&&obj.el)||'fire']||'S_Magic01';
  return (STATUS_META[key]||[])[1]||'S_Magic01';
 }
 function fieldStatusInfo(u,key,field){
  const labels={
   fracture:'Zırh çatlağı',rage_brand:'Kızıl öfke izi',bastion:'Siper mührü',duel_mark:'Düello mührü',war_banner:'Savaş sancağı',sentence_mark:'Hüküm damgası',
   ember_brand:'Köz mührü',rime_lattice:'Kırağı örgüsü',static_circuit:'Statik çentik',arcane_rune:'Arkan rünü',time_echo:'Zaman yankısı',void_brand:'Hiçlik izi',
   deadeye_mark:'Avcı nişanı',hunter_snare:'Av kapanı',pack_mark:'Sürü işareti',trail_mark:'İz sürüşü',toxin_batch:'Toksin karışımı',prey_mark:'Av damgası',
   assassin_open:'Suikast açığı',umbra_trace:'Gölge izi',rogue_toxin:'Simya dozu',rogue_rhythm:'Bıçak ritmi',rogue_sabotage:'Gecikmeli fitil',phantom_echo:'Hayalet yankısı',
   sin_brand:'Günah mührü',oracle_omen:'Kötü alamet',life_thread:'Yaşam ipi',exorcist_seal:'Ruh mührü',templar_aegis:'Aegis halkası',martyr_vow:'Adanmışlık yemini',
   dragon_brand:'Ejder damgası',spear_line:'Mızrak hattı',impaler_pin:'Kazık izi',lance_static:'Statik uç',cavalry_mark:'Hücum izi',line_fracture:'Saf çatlağı',
   druid_root:'Kök izi',druid_tempest:'Fırtına tohumu',druid_lifebloom:'Yaşam filizi',druid_form:'Yaban biçimi',druid_thorn:'Diken tacı',druid_moon:'Ay damgası',
   monk_flow:'Akış yükü',monk_stagger:'Denge kırığı',monk_wind:'Rüzgâr izi',monk_breath:'Nefes döngüsü',monk_counter:'Karşılık yükü',monk_pressure:'Basınç noktası',
   blood_wound:'Kan yarası',blood_guard:'Kan kalkanı',leech_mark:'Yaşam işareti',blood_rune:'Kan rünü',grave_mark:'Mezar damgası',blood_oath:'Kan yemini',
   shaman_totem:'Totem izi',ancestor_echo:'Ata yankısı',shaman_static:'Gök çentiği',shaman_rime:'Kırağı izi',shaman_earth:'Taş mührü',shaman_cinder:'Köz çanağı'
  };
  const sourceOwner=field.owner||u;
  const catalog=typeof ELDORIA_SKILL_CATALOG!=='undefined'&&ELDORIA_SKILL_CATALOG[sourceOwner.cls];
  const branches=catalog&&catalog.branches||[];
  const owns=x=>(x.extra&&x.extra.mark===key)||(x.kind==='field'&&branches.some(b=>b.skills.includes(x)&&b.field===key));
  const sourceBranch=branches.find(b=>b.skills.some(owns)),source=sourceBranch&&sourceBranch.skills.find(owns);
  const consumers=branches.flatMap(b=>b.skills.filter(x=>x.extra&&x.extra.consume===key).map(x=>x.n));
  const label=labels[key]||key.replace(/_/g,' ');
  let desc=field.personal?'Kendi üzerinde biriktirdiğin bir yüktür. ':'Hedef üzerinde duran bir izdir. ';
  if(source)desc+=source.n+(field.personal?' ile kazanılır. ':' ile uygulanır. ');
  if(consumers.length)desc+=consumers.join(', ')+' yeteneği bu etkiyi tüketir.';
  else desc+='Uzmanlık mekaniği bu yükü kullanır.';
  const icons={blood:'S_Fire02',steel:'E_Metal05',ward:'S_Buff03',shadow:'S_Shadow02',spirit:'S_Magic02',fire:'S_Fire01',frost:'S_Ice01',storm:'S_Thunder01',rune:'S_Magic01',root:'S_Earth02',venom:'S_Poison01',wind:'S_Wind01',water:'S_Water01',earth:'S_Earth01',holy:'S_Holy01',drain:'S_Shadow03',echo:'S_Magic02',sacrifice:'S_Fire02'};
  return{label,desc,icon:icons[field.family]||MODE_ICON[field.family]||'S_Magic01'};
 }
 function listStatus(u){
  const list=[];
  // Give visible setup marks priority over ordinary status icons.
  for(const [key,field] of Object.entries(u._edFields||{})){
   if(!field||field.turns<=0)continue;
   const info=fieldStatusInfo(u,key,field),stacks=(field.stacks||1)>1?' ×'+field.stacks:'';
   list.push({key:'field:'+key,icon:info.icon,turns:field.turns,label:info.label+stacks,desc:info.desc});
  }
  for(const k in u.st||[])if(u.st[k]>0&&STATUS_META[k])list.push({key:k,icon:iconFor(k),turns:u.st[k],label:STATUS_META[k][0],desc:STATUS_META[k][2]});
  if(u._edStance&&u._edStance.turns>0){
   const names={rebound:'Karşılık duruşu',bulwark:'Siper duruşu',counter_palm:'Açık Avuç duruşu',hold_breath:'Nefes tutuşu',ice_shell:'Buz kabuğu',deadeye:'Nişan duruşu',dragoon_air:'Hava hücumu'};
   const descs={rebound:'Sana gelen ilk saldırıya karşılık verir.',bulwark:'Siperin sürerken gelen darbeleri karşılamaya hazırlanırsın.',counter_palm:'Fiziksel bir darbeyi karşıladığında karşı saldırı yükü oluşur.',hold_breath:'Gelen ilk darbe bu duruşu bozar.',ice_shell:'Kabuğun kırıldığında yakındaki düşmanları yavaşlatır.',deadeye:'Nişanlı tek hedef saldırılarını güçlendirir.',dragoon_air:'Havadaki hücum hamleni hazırlar.'};
   list.push({key:'stance:'+u._edStance.name,icon:'S_Buff02',turns:u._edStance.turns,label:names[u._edStance.name]||'Özel duruş',desc:descs[u._edStance.name]||'Uzmanlık duruşu etkin.'});
  }
  if(u._edFeint>0)list.push({key:'feint',icon:'S_Sword15',turns:1,label:'Kılıç aralığı',desc:'Sonraki fiziksel vuruşun %20 daha güçlü olur.'});
  if(u._edExecuteReady)list.push({key:'execute',icon:'S_Dagger03',turns:1,label:'İnfaz penceresi',desc:'Canı %50’nin altındaki hedefe sonraki vuruşun %20 daha güçlü olur.'});
  if(u._edCounter&&u._edCounter.turns>0)list.push({key:'counter',icon:'S_Sword15',turns:1,label:'Karşılık hazır',desc:'Sana gelen ilk saldırıdan sonra karşı vuruş gerçekleştirirsin.'});
  if(u._edProtectedBy&&u._edProtectedBy.turns>0)list.push({key:'protected',icon:'S_Buff03',turns:u._edProtectedBy.turns,label:'Koruma bağı',desc:(u._edProtectedBy.guard&&u._edProtectedBy.guard.name||'Bir müttefik')+' gelen hasarın %'+Math.round((u._edProtectedBy.ratio||0)*100)+' kadarını senin yerine üstlenir.'});
  if(u.wrMarkT>0&&u.wrMark>0)list.push({key:'mark',icon:'S_Bow01',turns:u.wrMarkT,label:'İşaret ×'+u.wrMark,desc:'Yük biriktikçe bitiriş saldırısı güçlenir.'});
  if(u.wrExposeT>0)list.push({key:'expose',icon:'S_Dagger03',turns:u.wrExposeT,label:'Savunma açığı',desc:'Sonraki saldırılar bu açığı kullanır.'});
  if(u.wrRune&&u.wrRuneT>0)list.push({key:'wrRune',icon:iconFor('wrRune',u.wrRune),turns:u.wrRuneT,label:(EL[u.wrRune.el]&&EL[u.wrRune.el].n||'Element')+' rünü',desc:'Rün yükleri biriktirilip patlatılabilir.'});
  if(u.wrTrapT>0)list.push({key:'trap',icon:'S_Earth02',turns:u.wrTrapT,label:'Tuzak',desc:'Sabitleme ve avcı kombinasyonlarına açıktır.'});
  if(u.wrStanceT>0)list.push({key:'ward',icon:'S_Buff02',turns:u.wrStanceT,label:u.wrStance==='guard'?'Siper duruşu':u.wrStance==='blood'?'Kan duruşu':'Akış duruşu',desc:'Duruşun özel pasif ve komboları etkin.'});
  if(u.wrGuardCharges>0)list.push({key:'ward',icon:'S_Buff03',turns:u.wrGuardT||1,label:'Blok yükü ×'+u.wrGuardCharges,desc:'Gelen darbeler sınırlı sayıda azaltılır.'});
  if(u.wrDuelT>0)list.push({key:'mark',icon:'S_Bow02',turns:u.wrDuelT,label:'Düello odağı',desc:'Odak hedefe karşı güç kazanırsın.'});
  if(u.cpState)for(const m in u.cpState){const s=u.cpState[m],p=MODE_BEHAVIOR[m]||{};list.push({key:'cp:'+m,icon:m==='rune'?(ICON_EL[s.el]||'S_Magic01'):(MODE_ICON[m]||'S_Magic01'),turns:s.turns,label:(m==='rune'?(EL[s.el]&&EL[s.el].n||'Element')+' rünü':m==='mark'?'İşaret ×'+s.stacks:m+' yükü ×'+s.stacks),desc:'Yükler farklı aşama yetenekleriyle tüketilebilir.'})}
  if(u.cpTotemT>0)list.push({key:'totem',icon:'S_Earth02',turns:u.cpTotemT,label:'Totem alanı',desc:'Totem süresince takım desteği sürer.'});
  return list.slice(0,12);
 }
 drawBattle=function(c){
  if(G.bt)G.bt.statusRects=[];
  _drawBattle.apply(this,arguments);
  const bt=G.bt;if(!bt)return;
  // Icons are painted in the same world pass as units; overlay here follows existing canvas scale.
  for(const u of bt.all){
   if(!u.alive)continue;
   const x=unitX(u)+(u.kb||0),y=unitY(u),h=unitH(u),items=listStatus(u);
   if(!items.length)continue;
   const size=18,gap=3,per=7,rows=Math.ceil(items.length/per),w=Math.min(per,items.length)*(size+gap)-gap;
   for(let i=0;i<items.length;i++){
    const row=Math.floor(i/per),col=i%per,xx=x-w/2+col*(size+gap)+size/2,yy=y-h-(u.side==='e'?52:32)-row*21;
    // translated/shaken canvas coordinates match G.mouse's logical canvas coordinates
    const item=items[i];
    try{drawIcoAt(c,'7:'+item.icon,xx,yy,size,1)}catch(e){}
    c.save();c.strokeStyle='rgba(6,10,16,.9)';c.lineWidth=1.2;c.strokeRect(xx-size/2,yy-size/2,size,size);c.restore();
    bt.statusRects.push({x:xx-size/2,y:yy-size/2,w:size,h:size,u,key:item.key,label:item.label,desc:item.desc,turns:item.turns,icon:item.icon});
   }
  }
 };
 function htmlSafe(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
 function tipFor(hit){
  const tip=$('btStatusTip');if(!tip)return;
  if(!hit){tip.hidden=true;return}
  tip.innerHTML='<b>'+htmlSafe(hit.label)+'</b><span>'+htmlSafe(hit.desc)+'</span><small>'+(hit.turns>0?'Kalan: '+hit.turns+' tur':'Süreli etki')+' · '+htmlSafe(hit.u.name)+'</small>';tip.hidden=false;
 }
 const _hover=hover;
 hover=function(){_hover.apply(this,arguments);if(G.scene!=='battle'||!G.bt){tipFor(null);return}
  const m=G.mouse,hit=(G.bt.statusRects||[]).find(r=>m.x>=r.x&&m.x<=r.x+r.w&&m.y>=r.y&&m.y<=r.y+r.h);G.bt.statusHover=hit||null;tipFor(hit||null)};
 if(typeof cv!=='undefined')cv.addEventListener('pointerleave',()=>tipFor(null));
 console.info('[Class Paths] 9 extra branches for '+CLASSES.length+' classes; 81 active + 81 passive per class. Shared CC, status icon and combo systems enabled.');
})();