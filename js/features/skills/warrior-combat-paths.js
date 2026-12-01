/* Eldoria — Warrior Paths Expansion
   9 additional combat paths; every active skill has a distinct combat hook.
   Passive traits are rebuilt from talent picks, so they survive save/load without a migration. */
(function(){
 if(!T9||!T9.warrior||!SKX||!CTALN)return;

 const LEVELS=[2,9,16,23,31,42,55,70,86];
 const REQS =[0,1,2,4,6,8,10,12,15];
 const COLORS={
  duelist:'#d7a6ff',bulwark:'#91c9e8',lancer:'#e1c17b',tactician:'#93c9a6',
  blood:'#d85e68',gladiator:'#e7a26b',banner:'#e3d38a',rune:'#77cfe1',hunter:'#9bc57c'
 };
 const PATH_RUNES={duelist:'⚔',bulwark:'⛨',lancer:'➶',tactician:'♜',blood:'♥',gladiator:'✹',banner:'⚑',rune:'✧',hunter:'➴'};
 const PATH_SKILL_ICONS={
  duelist:['S_Sword15','S_Sword16','S_Sword17','S_Sword18','S_Sword19','S_Sword20','S_Sword21','W_Dagger001','W_Dagger002'],
  bulwark:['S_Buff07','S_Buff08','S_Buff09','S_Buff10','S_Buff11','S_Buff12','S_Buff13','S_Buff14','W_Mace001'],
  lancer:['W_Spear001','W_Spear002','W_Spear003','W_Spear004','W_Spear005','W_Spear006','W_Spear007','W_Spear008','W_Spear009'],
  tactician:['S_Magic01','S_Magic02','S_Magic03','S_Magic04','S_Magic05','S_Magic06','S_Magic07','S_Magic08','S_Magic09'],
  blood:['S_Poison01','S_Poison02','S_Poison03','S_Poison04','S_Poison05','S_Poison06','S_Poison07','S_Poison08','S_Poison09'],
  gladiator:['W_Axe001','W_Axe002','W_Axe003','W_Axe004','W_Axe005','W_Axe006','W_Axe007','W_Axe008','W_Axe009'],
  banner:['S_Holy01','S_Holy02','S_Holy03','S_Holy04','S_Holy05','S_Holy06','S_Holy07','S_Holy08','S_Holy09'],
  rune:['S_Fire01','S_Fire02','S_Fire03','S_Fire04','S_Fire05','S_Fire06','S_Fire07','S_Fire08','S_Light01'],
  hunter:['S_Bow01','S_Bow02','S_Bow03','S_Bow04','S_Bow05','S_Bow06','S_Bow07','S_Bow08','S_Bow09']
 };

 const PATHS=[
 {k:'duelist',n:'Düellocu',c:COLORS.duelist,d:'Tek hedefe odaklan. Rakibin hamlesini oku, açık yarat, karşılık ver ve işaretlediğin rakibi kusursuz bir bitirişle indir.',
  a:[
   {n:'Gölge Adım',d:'Rakibinin menzilinden sıyrılıp akıcı bir dövüş ritmine girersin. Sonraki hamlelerin daha rahat akar.',tgt:'self',cost:8,buff:[['haste',1]],wr:{type:'stance',stance:'flow',turns:3}},
   {n:'Sahte Açık',d:'Bilerek açık veriyormuş gibi yapar, rakibin savunmasını yanlış yöne çevirirsin. Hedef düellocu işareti taşır.',pow:.72,cost:14,wr:{type:'mark',stacks:2,turns:3}},
   {n:'Ayna Kırışı',d:'Gelen darbeyi kılıcının sırtıyla yön değiştirerek karşılamaya hazırlanırsın.',tgt:'self',cost:18,buff:[['shield',1]],wr:{type:'parry',charges:1,reduce:.72,counter:.85}},
   {n:'Nabız Kes',d:'Önceden işaretlediğin hedefin savunma ritmini bozup işareti tek darbede tüketirsin.',pow:1.05,cost:24,wr:{type:'burstMark',factor:.42}},
   {n:'İnce Denge',d:'Ayak oyunlarını değiştirerek saldırı ile savunma arasında anında geçiş yaparsın.',tgt:'self',cost:15,buff:[['evade',1]],wr:{type:'stance',stance:'flow',turns:4}},
   {n:'Çapraz Cevap',d:'Bir sonraki rakip hamlesini karşı saldırı fırsatına çevirirsin.',tgt:'self',cost:22,buff:[['defup',1]],wr:{type:'counter',charges:2,pow:.72}},
   {n:'İnce Çizgi',d:'Zırhın birleşim yerini keserek hedefi kısa süreliğine tüm saldırılara açık bırakırsın.',pow:.92,cost:26,wr:{type:'expose',turns:3,v:.18}},
   {n:'Kılıç Oyunu',d:'İlk kesik rakibin gardını yoklar, ikinci kesik açılan boşluğu arar. Önceki hamlen farklıysa kombo büyür.',pow:.54,hits:2,cost:30,wr:{type:'combo',tag:'duelist-flow',factor:.36}},
   {n:'Son Nokta',d:'İşaretli ve yaralı rakibin kaçış yolunu kapatıp düelloyu bitirmeye çalışırsın.',pow:1.38,cost:38,exec:.3,wr:{type:'finishMark',factor:.5}}
  ],
  p:[
   ['Rakip Okuma','İşaretli hedefin hareketlerini çözdüğünde açıklarını daha iyi yakalarsın.',{key:'markPower',value:.09}],
   ['Keskin Zamanlama','Yetenek kullandıktan sonra öfkenin bir kısmını geri kazanırsın.',{event:'onSkill',effect:'rage',value:3}],
   ['Ayna Refleksi','Bir darbeyi savuşturduğunda karşılık için güç biriktirirsin.',{event:'onBlock',effect:'next',value:.12}],
   ['Nabız Avcısı','Kanayan hedefin savunma ritmini okumak vuruşlarını keskinleştirir.',{key:'bleedPower',value:.07}],
   ['Düello Yemini','Seçtiğin rakibe karşı odaklandığında vuruşların ağırlaşır.',{key:'duelPower',value:.11}],
   ['İnce Bilek','Her turun başında küçük bir öfke akışı kazanırsın.',{event:'onTurn',effect:'rage',value:2}],
   ['Son Fırsat','Canın kritik seviyeye indiğinde bir defalık koruma kazanırsın.',{event:'onLow',effect:'guard',value:1}],
   ['Kusursuz Seri','Farklı türde art arda hamleler kurduğunda kombo hasarın artar.',{key:'comboPower',value:.08}],
   ['Düellocunun İradesi','Bir düşmanı bitirdiğinde sonraki rakibe karşı hazırlıklı olursun.',{event:'onKill',effect:'next',value:.18}]
  ]},
 {k:'bulwark',n:'Siper Ustası',c:COLORS.bulwark,d:'Kalkanı yalnızca hasar emmek için değil, savaşın şeklini değiştirmek için kullan. Takımı koru, darbeyi karşılığa dönüştür.',
  a:[
   {n:'Kalkan Nöbeti',d:'Kalkanını kilitleyip birkaç darbeyi göğüslemeye hazırlanırsın.',tgt:'self',cost:12,buff:[['shield',1]],wr:{type:'guard',charges:2,reduce:.58}},
   {n:'Siper Ol',d:'Bir müttefikin önüne geçer, gelen darbeyi kendi kalkanında karşılarsın.',tgt:'allies',cost:20,buff:[['shield',2]],wr:{type:'intercept',charges:1,reduce:.5}},
   {n:'Çınlayan Kenar',d:'Kalkanının kenarıyla düşmanın savunma büyülerini çatlatırsın.',pow:.88,cost:18,wr:{type:'shatter',bonus:.42}},
   {n:'Taş Duruş',d:'Ağırlığını yere vererek savunma duruşuna geçersin. Saldırı gücünden vazgeçip gelen darbeyi azaltırsın.',tgt:'self',cost:16,buff:[['defup',1]],wr:{type:'stance',stance:'guard',turns:4}},
   {n:'Kırılmaz Hat',d:'Takımın çevresinde geçici bir savunma hattı kurarsın.',tgt:'allies',cost:26,buff:[['defup',3],['shield',2]],wr:{type:'rally',turns:3}},
   {n:'Yankı Kalkanı',d:'Kalkanına çarpan ilk saldırı, saldırana geri dönecek bir darbe biriktirir.',tgt:'self',cost:24,buff:[['shield',1]],wr:{type:'parry',charges:2,reduce:.66,counter:.68}},
   {n:'Sancak Duvarı',d:'Siperin etrafında bir savunma alanı kurar, takımın cesaretini yükseltirsin.',tgt:'allies',cost:30,buff:[['shield',3]],wr:{type:'banner',turns:3}},
   {n:'Kale Cevabı',d:'Üzerine gelen düşmana kalkanını çarpar; kışkırtılan hedef seni görmezden gelemez.',pow:1.12,cost:32,st:[['stun',.28,1]],wr:{type:'tauntTarget',turns:2}},
   {n:'Son Siper',d:'Yıkılmak üzereyken bütün gücünü kalkanına verirsin. Kendini toparlar ve düşmanları üzerine çekersin.',tgt:'self',cost:42,cd:4,buff:[['regen',3],['defup',3],['taunt',3]],wr:{type:'lastStand',charges:3,reduce:.42}}
  ],
  p:[
   ['Çelik Kabuk','Kalkanınla korunduğun sırada gelen darbeler daha da hafifler.',{key:'guardPower',value:.08}],
   ['Siper Öfkesi','Kalkanın bir darbeyi durdurduğunda öfke kazanırsın.',{event:'onBlock',effect:'rage',value:4}],
   ['Geri Tepme','Savunman saldırganı sendeletir ve karşılık gücünü artırır.',{key:'counterPower',value:.12}],
   ['Ön Hat Bağı','Bir müttefikin darbe aldığında kendine kısa süreli koruma çekersin.',{event:'onAllyHit',effect:'guard',value:1}],
   ['Kalkanın Hafızası','Kalkanla savuşturduğun darbelerden sonra canını toparlarsın.',{event:'onBlock',effect:'heal',value:.025}],
   ['Sarsılmaz Adım','Savunma duruşundayken saldırıların daha kararlı olur.',{key:'stancePower',value:.07}],
   ['Muhafızın Yemini','Her savaşın ilk turunda takımına küçük bir kalkan sağlarsın.',{event:'onTurn',effect:'allyShield',value:1}],
   ['Dikenli Siper','Sana saldıran düşman karşılık darbesiyle cezalandırılır.',{event:'onTakeHit',effect:'counter',value:.38}],
   ['Son Nefes','Canın azaldığında savunma kabiliyetin belirgin biçimde artar.',{key:'lowHealthGuard',value:.14}]
  ]},
 {k:'lancer',n:'Mızrakçı',c:COLORS.lancer,d:'Menzil ve hat kontrolü kur. Düşmanın ön saflarını del, arkasındakileri sabitle ve saldırı hazırlıklarını boz.',
  a:[
   {n:'Uç Nokta',d:'Mızrağını hedefin tam merkezine yöneltip onu delici bir işaretle belirlersin.',pow:.92,cost:14,pierce:.2,wr:{type:'mark',stacks:1,turns:4}},
   {n:'Kancalı Uç',d:'Mızrağın kancasıyla rakibin adımını kendine doğru çekip hareketini boğarsın.',pow:.72,cost:16,st:[['slow',1,2]],wr:{type:'pin',turns:2}},
   {n:'Arka Hat',d:'Önündeki engeli aşan uzun bir dürtüşle düşman grubunun arkasındaki hedefe ulaşırsın.',pow:1.08,cost:22,tgt:'backline',wr:{type:'expose',turns:2,v:.2}},
   {n:'Çivilenen Adım',d:'Mızrağı yere sabitleyip hedefin kaçış yolunu kapatırsın.',pow:.82,cost:23,st:[['stun',.28,1]],wr:{type:'pin',turns:3}},
   {n:'Denge Boz',d:'Rakibin saldırı hazırlığını mızrağın sapıyla kesersin.',pow:.76,cost:24,wr:{type:'interrupt'}},
   {n:'Mızrak Çemberi',d:'Mızrağı geniş bir yayla savurur, ön saftaki herkesi geri çekilmeye zorlarsın.',pow:.66,hits:2,cost:30,tgt:'all',st:[['bleed',.35,2]],wr:{type:'sweep'}},
   {n:'Siper Yaran',d:'Kalkanları ve savunma büyülerini aşan sert bir deliş yaparsın.',pow:1.22,cost:32,pierce:.42,wr:{type:'shatter',bonus:.3}},
   {n:'Tek Hat',d:'Mızrağını tek doğrultuda sürerek aynı hatta duran iki düşmanı delersin.',pow:.94,cost:34,tgt:'line',pierce:.32,wr:{type:'linePierce'}},
   {n:'Yıldırım İleri',d:'Mızrağı düşmana saplayıp geri çekerek yarayı diğer hedefe taşırsın.',pow:1.28,cost:42,wr:{type:'chain',ratio:.52}}
  ],
  p:[
   ['Mızrak Mesafesi','İşaretli hedeflere karşı delici saldırıların daha etkili olur.',{key:'markPower',value:.07}],
   ['Kancalı Bilek','Sabitlediğin hedeflere karşı sonraki vuruşların güçlenir.',{key:'trapPower',value:.08}],
   ['Arka Hat Avcısı','Grubun arkasındaki hedeflere saldırırken daha fazla güç toplarsın.',{key:'backlinePower',value:.1}],
   ['Açık Veren Düşman','Sersemleyen veya yavaşlayan rakibin savunmasındaki boşlukları kullanırsın.',{key:'controlPower',value:.08}],
   ['Mızrakçı Refleksi','Rakibin hazırladığı saldırıyı bozduğunda öfke kazanırsın.',{event:'onInterrupt',effect:'rage',value:5}],
   ['Derin Saplama','Kanayan düşmana karşı mızrak darbelerin yarayı derinleştirir.',{key:'bleedPower',value:.1}],
   ['Uzun Hat','Birden fazla hedefe değen saldırıların kombo gücü üretir.',{event:'onMultiHit',effect:'next',value:.12}],
   ['Ejderha Ucu','Bosslara karşı delici darbelerin daha istikrarlı olur.',{key:'bossPower',value:.07}],
   ['Sökülmeyen Mızrak','Bir hedefi işaretlediğinde işaret daha uzun süre kalır.',{key:'markDuration',value:1}]
  ]},
 {k:'tactician',n:'Taktisyen',c:COLORS.tactician,d:'Düşmanı hamle yapmadan çöz. İşaret, emir, bozucu müdahale ve zamanlama ile küçük avantajları kesin zaferlere dönüştür.',
  a:[
   {n:'Açığı Oku',d:'Rakibin duruşunu analiz edip müttefiklerinin hedef alabileceği bir açık yaratırsın.',pow:.55,cost:12,wr:{type:'expose',turns:3,v:.16}},
   {n:'Hücum Emri',d:'Takıma tek bir hedefe yüklenme emri verirsin. Saldırı ritmi birlikte yükselir.',tgt:'allies',cost:18,buff:[['atkup',2],['haste',1]],wr:{type:'rally',turns:2}},
   {n:'Bozucu Emir',d:'Hedefin savunma düzenini bozup güçlendirmelerini dağıtırsın.',pow:.8,cost:20,wr:{type:'shatter',bonus:.24}},
   {n:'Saf Değiştir',d:'Müttefiklerinin yerini değiştirir gibi komut vererek tehlikeli darbeye karşı koruma sağlarsın.',tgt:'allies',cost:22,buff:[['defup',2]],wr:{type:'intercept',charges:1,reduce:.62}},
   {n:'Kesme Komutu',d:'Hedefin bir sonraki saldırısını başlamadan durdurmaya çalışırsın.',pow:.62,cost:23,wr:{type:'interrupt'}},
   {n:'Avcı İşareti',d:'Savaş alanındaki bütün düşmanların zayıf noktalarını işaretlersin.',pow:.3,cost:26,tgt:'all',wr:{type:'mark',stacks:1,turns:3}},
   {n:'Kuşatma Planı',d:'Savunması güçlü hedefe karşı takımın için ortak bir saldırı penceresi açarsın.',pow:.92,cost:30,wr:{type:'expose',turns:3,v:.24}},
   {n:'Çifte Hamle',d:'Bir saldırıyı başlatıp hemen ardından gelen ikinci hamleyi hazırlarsın.',pow:.72,hits:2,cost:34,wr:{type:'combo',tag:'tactician-command',factor:.32}},
   {n:'Savaşın Akışı',d:'Savaş alanının ritmini ele geçirirsin: takım güçlenirken düşmanların savunması çözülür.',tgt:'allies',cost:44,cd:4,buff:[['atkup',3],['haste',2],['defup',2]],wr:{type:'grandPlan',turns:3}}
  ],
  p:[
   ['Soğukkanlı Hesap','Açığa çıkarılmış hedeflere karşı takımın saldırı penceresini daha iyi kullanırsın.',{key:'exposePower',value:.08}],
   ['İlk Emir','Savaşın ilk hamlesinde fazladan öfke kazanırsın.',{event:'onTurn',effect:'rage',value:3}],
   ['Zayıf Halka','İşaretli hedefe yapılan ilk saldırı daha sert olur.',{key:'markPower',value:.08}],
   ['Yanıt Planı','Bir müttefik darbe aldığında takımın savunmasını toparlarsın.',{event:'onAllyHit',effect:'allyShield',value:1}],
   ['Kesintisiz Komuta','Düşman saldırısını bozduğunda sonraki yeteneğin güçlenir.',{event:'onInterrupt',effect:'next',value:.16}],
   ['Hızlı Karar','Farklı türde yetenekleri art arda kullandığında kombo avantajı kazanırsın.',{key:'comboPower',value:.09}],
   ['Saha Notları','Bir düşmanı bitirmek sonraki hedefe karşı işaret hazırlığı sağlar.',{event:'onKill',effect:'mark',value:1}],
   ['Düzenli Saf','Takımına verdiğin emirler daha uzun süreli olur.',{key:'rallyDuration',value:1}],
   ['Kesin Hüküm','Savunması kırılmış düşmanlara karşı bitirici vuruşların güçlenir.',{key:'shatterPower',value:.1}]
  ]},
 {k:'blood',n:'Kan Bağı',c:COLORS.blood,d:'Canını bir kaynak gibi kullan. Yarayı aç, kanı tüket, ölüm sınırında güçlen ve riskli hamleleri iyileşmeye çevir.',
  a:[
   {n:'Kan Bedeli',d:'Canının bir kısmını öfkeye çevirip saldırını beslersin. Bu bedel seni öldürmez.',pow:1.05,cost:8,wr:{type:'bloodPrice',life:.07,power:.42}},
   {n:'Damar Aç',d:'Rakibin zırh altındaki damarını bulup kalıcı kanama başlatırsın.',pow:.72,cost:15,st:[['bleed',.9,4]],wr:{type:'mark',stacks:1,turns:3}},
   {n:'Yara Boşaltımı',d:'Hedefin üzerindeki kanamayı tüketip yarayı aniden patlatırsın.',pow:.82,cost:22,wr:{type:'bleedHarvest',perStack:.3,heal:.025}},
   {n:'Kızıl Akış',d:'Kendini yaralayarak kanı bedenine geri döndüren vahşi bir döngü başlatırsın.',pow:.64,cost:24,drain:1,wr:{type:'bloodPrice',life:.05,power:.24}},
   {n:'Acıdan Güç',d:'Yaralarını bastırmak yerine onları saldırı yakıtına dönüştürürsün.',tgt:'self',cost:20,buff:[['atkup',1]],wr:{type:'bloodFury',turns:3,power:.22}},
   {n:'Yara Mührü',d:'Kanayan hedefe mühür vurur; sonraki hasat bütün yaraları aynı anda açar.',pow:.78,cost:27,st:[['bleed',.75,3]],wr:{type:'mark',stacks:2,turns:3}},
   {n:'Ölüm Paktı',d:'Canını tehlikeye atıp kısa süreliğine ölümcül bir saldırı duruşuna girersin.',tgt:'self',cost:28,buff:[['atkup',1]],wr:{type:'bloodStance',turns:3,power:.3}},
   {n:'Kızıl Yağmur',d:'Bütün düşmanlara kesik açarsın; kanayan hedefler daha fazla yara alır.',pow:.64,cost:34,tgt:'all',st:[['bleed',.6,3]],wr:{type:'bloodRain'}},
   {n:'Kalp Sök',d:'Kanayan ve zayıflamış hedefin yaralarını tek darbede tüketmeye çalışırsın.',pow:1.45,cost:44,exec:.28,wr:{type:'bleedHarvest',perStack:.42,heal:.05}}
  ],
  p:[
   ['Kan Kokusu','Kanayan hedeflere karşı darbelerin daha yıkıcı olur.',{key:'bleedPower',value:.1}],
   ['Bedel Bilinci','Can bedeli ödeyen yeteneklerden sonra küçük bir iyileşme kazanırsın.',{event:'onSkill',effect:'heal',value:.018}],
   ['Yara Kapanmaz','Kanama süresini uzatan bir savaş ritmi geliştirirsin.',{key:'bleedDuration',value:1}],
   ['Kızıl Nabız','Kanayan hedefe vurdukça öfke toplarsın.',{event:'onBleed',effect:'rage',value:3}],
   ['Acı Eşiği','Canın azaldıkça saldırı gücün artar.',{key:'lowHealthPower',value:.1}],
   ['Kanla Beslen','Kanayan hedefe verdiğin hasarın küçük kısmı sana döner.',{key:'bleedHeal',value:.025}],
   ['Ölümün Kıyısı','Kritik can seviyesinde ilk darbe için koruma kazanırsın.',{event:'onLow',effect:'guard',value:1}],
   ['Hasatçı','Kanamayı tüketen saldırılar öfkeni geri doldurur.',{event:'onBleedConsume',effect:'rage',value:6}],
   ['Son Damar','Bir düşmanı öldürdüğünde kanın seni ayakta tutar.',{event:'onKill',effect:'heal',value:.035}]
  ]},
 {k:'gladiator',n:'Gladyatör',c:COLORS.gladiator,d:'Seyircinin önünde savaşır gibi risk al. Seri kur, rakibi kışkırt, gösterişli bitirişlerle momentumunu canlı tut.',
  a:[
   {n:'Sahneye Çık',d:'Rakiplerin dikkatini üzerine çekip savaşın temposunu sen belirlersin.',tgt:'self',cost:10,buff:[['taunt',2],['atkup',1]],wr:{type:'duel',turns:2}},
   {n:'Üçlü Kesit',d:'Üç ayrı açıdan gelen kesiklerle rakibin savunmasını çözersin.',pow:.42,hits:3,cost:18,wr:{type:'combo',tag:'arena-triple',factor:.24}},
   {n:'Gösteri Darbesi',d:'Rakibi seyirci önünde aşağılayıp açıklarını belli edersin.',pow:.86,cost:20,wr:{type:'mark',stacks:2,turns:3}},
   {n:'Rakip Kışkırt',d:'Tek bir rakibi düelloya zorlar, geri kalan düşmanları ikinci plana atarsın.',pow:.5,cost:18,wr:{type:'duel',turns:4}},
   {n:'Minder Yere',d:'Rakibi dengesinden yakalayıp yere çalarsın.',pow:.9,cost:24,st:[['stun',.42,1]],wr:{type:'pin',turns:2}},
   {n:'Çifte Silah',d:'İki farklı silahla art arda saldırır, hedefin ritmini bozarsın.',pow:.46,hits:4,cost:31,wr:{type:'combo',tag:'arena-dual',factor:.3}},
   {n:'Zafer Çığlığı',d:'Savaş alanındaki takım arkadaşlarını ayağa kaldıran bir zafer narası atarsın.',tgt:'allies',cost:28,buff:[['atkup',2],['regen',2]],wr:{type:'rally',turns:3}},
   {n:'Kanlı Final',d:'Önceden işaretlediğin rakibi seyirciyi ayağa kaldıran bir bitirişle indirirsin.',pow:1.1,cost:38,wr:{type:'burstMark',factor:.48}},
   {n:'Arena Kapanı',d:'Rakipleri tek bir alana sıkıştırıp geniş bir saldırı dalgası indirirsin.',pow:.92,cost:46,tgt:'all',st:[['slow',.7,2]],wr:{type:'chain',ratio:.24}}
  ],
  p:[
   ['Seyirci Coşkusu','Birden fazla hedefe değen saldırılar momentumunu büyütür.',{event:'onMultiHit',effect:'next',value:.1}],
   ['Seyirciye Oyna','Düello hedefin üzerindeki baskı arttıkça vuruşların güçlenir.',{key:'duelPower',value:.09}],
   ['Gösterişli Kesik','Kritik vuruşlar öfke kazandırır.',{event:'onCrit',effect:'rage',value:4}],
   ['Rakibi Oku','Sersemlemiş hedeflere karşı saldırı fırsatını değerlendirirsin.',{key:'controlPower',value:.08}],
   ['Kanlı Alkış','Kanayan rakipleri vurduğunda can tazelersin.',{event:'onBleed',effect:'heal',value:.02}],
   ['Seri Bozulmaz','Kombo penceresi daha uzun sürer.',{key:'comboDuration',value:1}],
   ['Zafer Sarhoşluğu','Bir düşman düşünce sonraki saldırın güçlenir.',{event:'onKill',effect:'next',value:.16}],
   ['Arena Sezgisi','Kalabalık savaşlarda alan saldırıların güçlenir.',{key:'multiTargetPower',value:.07}],
   ['Son Gösteri','Düşman grubunda tek hedef kaldığında bitirici vuruşların keskinleşir.',{key:'lastEnemyPower',value:.12}]
  ]},
 {k:'banner',n:'Sancaktar',c:COLORS.banner,d:'Savaş alanını komut ve sancakla yönet. Müttefiklerin gücünü eşzamanla, savunma hattını kur ve takımın adına hücum başlat.',
  a:[
   {n:'Sancak Dik',d:'Savaş alanına bir sancak yerleştirip takımına cesaret verirsin.',tgt:'allies',cost:18,buff:[['atkup',2]],wr:{type:'banner',turns:4}},
   {n:'Saf Düzeni',d:'Takımın birbirini koruyacağı bir hat kurar.',tgt:'allies',cost:20,buff:[['defup',2],['shield',1]],wr:{type:'intercept',charges:1,reduce:.55}},
   {n:'Savaş Ezgisi',d:'Müttefiklerinin saldırı ritmini aynı tempoda toplarsın.',tgt:'allies',cost:24,buff:[['haste',2],['atkup',1]],wr:{type:'rally',turns:3}},
   {n:'Kalkan Çemberi',d:'Takımın çevresinde bir koruma çemberi oluşturursun.',tgt:'allies',cost:26,buff:[['shield',2]],wr:{type:'intercept',charges:2,reduce:.48}},
   {n:'İleri Yürü',d:'Sancağı kaldırıp takımını ileri taşır, ilk hücumu hızlandırırsın.',tgt:'allies',cost:28,buff:[['haste',3]],wr:{type:'rally',turns:2}},
   {n:'Halkın Gücü',d:'Takımın her üyesi cesaretinden pay alır; zayıf düşenler toparlanır.',tgt:'allies',cost:32,buff:[['regen',3],['atkup',2]],wr:{type:'banner',turns:3}},
   {n:'Geri Dönüş',d:'Çöken savaş hattını toparlar, müttefiklerinin yaralarını sararsın.',tgt:'allies',cost:34,buff:[['regen',3],['defup',2]],wr:{type:'rallyHeal',turns:3}},
   {n:'Son Hücum',d:'Sancak altında takımını tek hedefe yönlendirip düşman hattına vurursun.',pow:1.02,cost:38,wr:{type:'bannerStrike',turns:2}},
   {n:'Kralların Sancağı',d:'Bütün takımın etrafında büyük bir savaş yemini kurarsın.',tgt:'allies',cost:48,cd:4,buff:[['atkup',3],['defup',3],['haste',2],['shield',3]],wr:{type:'grandBanner',turns:4}}
  ],
  p:[
   ['Sancağın Gölgesi','Sancak etkisi altındayken verdiğin hasar yükselir.',{key:'bannerPower',value:.08}],
   ['Düzenli Saf','Müttefiklerin darbe aldığında öfke kazanırsın.',{event:'onAllyHit',effect:'rage',value:3}],
   ['Savaş Narası','Takıma güçlendirme verdikten sonra kendin de öfke toplarsın.',{event:'onRally',effect:'rage',value:4}],
   ['Birlikte Güçlü','Sancak süresi boyunca takımın savunması güçlenir.',{key:'bannerGuard',value:.07}],
   ['Yara Sarıcı','Takım arkadaşın saldırdığında küçük bir iyileşme kazanırsın.',{event:'onAllyHit',effect:'heal',value:.018}],
   ['Öncü Bayrak','Her savaşın ilk turunda takımına hız kazandırırsın.',{event:'onTurn',effect:'allyHaste',value:1}],
   ['Sancağı Koru','Sancak varken aldığın ilk darbeyi azaltırsın.',{event:'onTakeHit',effect:'guard',value:1}],
   ['Birlik Yemini','Sancak etkisi altındaki müttefikler daha dirençli olur.',{key:'interceptPower',value:.1}],
   ['Son Saf','Takımın canı azaldığında sancak etkisi daha güçlü çalışır.',{key:'lowHealthGuard',value:.1}]
  ]},
 {k:'rune',n:'Rün Kırıcı',c:COLORS.rune,d:'Silahına kadim işaretler işle. Element yükle, düşman üzerindeki rünü çatlat ve biriktirdiğin işaretleri zincirleme patlat.',
  a:[
   {n:'Kıvılcım Rünü',d:'Silahına ateş rünü işler; hedefe sonraki saldırıda patlayacak bir işaret bırakırsın.',pow:.62,cost:16,el:'fire',wr:{type:'rune',el:'fire',stacks:1,turns:3}},
   {n:'Donmuş Mühür',d:'Buz rünü hedefin hareketini ağırlaştırır ve üstünde kalıcı bir iz bırakır.',pow:.55,cost:18,el:'ice',st:[['slow',.8,2]],wr:{type:'rune',el:'ice',stacks:1,turns:3}},
   {n:'Çatlak Rün',d:'Hedefin üzerindeki koruma işaretlerini kırıp savunma büyülerini dağıtırsın.',pow:.84,cost:22,wr:{type:'shatter',bonus:.36}},
   {n:'Rün Patlat',d:'Hedefte biriken rünü tüketerek kendi elementinin gücüyle patlatırsın.',pow:1.02,cost:28,wr:{type:'detonateRune',factor:.5}},
   {n:'Gök Gürültüsü',d:'Şimşek işaretini yere bağlar; element tepkimesi gibi ani bir kırılma yaratır.',pow:.88,cost:29,el:'thun',st:[['stun',.24,1]],wr:{type:'rune',el:'thun',stacks:1,turns:3}},
   {n:'Element Değiştir',d:'Silahının özünü geçici olarak değiştirir; sonraki darbelerin seçtiğin elementle vurur.',tgt:'self',cost:20,buff:[['critup',1]],wr:{type:'elementShift',el:'earth',turns:3}},
   {n:'Mühür Zinciri',d:'Rünlü hedefe vurduğunda patlama yakındaki ikinci hedefe sıçrar.',pow:.78,cost:32,wr:{type:'runeChain',ratio:.46}},
   {n:'Kadim Yazıt',d:'Bütün düşmanlara farklı bir rün kazır; sonraki rün kırıcı hamleler hepsini etkiler.',pow:.34,cost:36,tgt:'all',wr:{type:'rune',el:'dark',stacks:1,turns:4}},
   {n:'Yok Edici Glyph',d:'Savaş alanındaki bütün rünleri aynı anda tüketip büyük bir patlama zinciri başlatırsın.',pow:.96,cost:48,tgt:'all',wr:{type:'detonateAll',factor:.42}}
  ],
  p:[
   ['Rün Uyumlanması','Rün taşıyan hedeflere karşı element darbelerin ağırlaşır.',{key:'runePower',value:.1}],
   ['Alev Yazısı','Ateş rünü taşıyan hedeflerde yanma etkisi daha uzun kalır.',{key:'runeBurn',value:1}],
   ['Buz Mührü','Buz rünü taşıyan hedefleri kontrol etmek kolaylaşır.',{key:'runeControl',value:.08}],
   ['Çatlak Doku','Savunması kırılmış düşmanlara karşı saldırın güçlenir.',{key:'shatterPower',value:.1}],
   ['Rün Yankısı','Rün patlattığında küçük bir öfke yankısı kazanırsın.',{event:'onRuneDetonate',effect:'rage',value:5}],
   ['Element Geçişi','Element değiştirmenin ardından gelen ilk saldırın güçlenir.',{event:'onElementShift',effect:'next',value:.18}],
   ['Kadim Dizi','Birden fazla rünlü hedef varsa zincir saldırıların güçlenir.',{key:'chainPower',value:.08}],
   ['Mühür Ustası','Rünlerin hedef üzerinde daha uzun süre kalır.',{key:'runeDuration',value:1}],
   ['Dengeleyici Çekirdek','Rün patlaması sonrası kendine küçük bir koruma alırsın.',{event:'onRuneDetonate',effect:'guard',value:1}]
  ]},
 {k:'hunter',n:'Avcı',c:COLORS.hunter,d:'Düşmanı istediğin yere çek, tuzakla sabitle ve avı izleyerek zayıf noktasından bitir. Kalabalık grupları hazırlıkla parçala.',
  a:[
   {n:'Avcı Tuzağı',d:'Hedefin ayağının altına gizli bir kapan yerleştirirsin. Birkaç tur boyunca hareketi tehlikeli hâle gelir.',pow:.4,cost:14,wr:{type:'trap',turns:3,slow:1}},
   {n:'Kemik Kancası',d:'Kancalı zincirle hedefi sabitler ve kaçışını zorlaştırırsın.',pow:.68,cost:18,st:[['slow',1,3]],wr:{type:'pin',turns:3}},
   {n:'Kan İzini Sür',d:'Hedefin kan izini işaretleyerek sonraki saldırılarını ona yöneltirsin.',pow:.62,cost:18,wr:{type:'mark',stacks:2,turns:4}},
   {n:'Sürü Kıran',d:'Düşman grubunun arasına girip çevrendeki herkesi geniş bir kesikle ayırırsın.',pow:.7,cost:24,tgt:'all',st:[['bleed',.35,2]],wr:{type:'sweep'}},
   {n:'Dizgin Kes',d:'Rakibin saldırı gücünü ve hazırladığı hamleyi bozarsın.',pow:.78,cost:24,st:[['atkdn',1,2]],wr:{type:'disarm'}},
   {n:'Düşen Av',d:'Tuzak veya kanama altında kalan hedefi yere bastırıp yarasını tüketirsin.',pow:.85,cost:28,wr:{type:'bleedHarvest',perStack:.22,heal:.02}},
   {n:'Pusu Kur',d:'Savaşın başında rakip farkına varmadan saldırı üstünlüğü kazanırsın.',pow:1.08,cost:30,wr:{type:'ambush',factor:.48}},
   {n:'Kapan Çenesi',d:'Bütün düşmanların ayağına kapan kurar, saldırı ritimlerini yavaşlatırsın.',pow:.3,cost:36,tgt:'all',wr:{type:'trap',turns:2,slow:1}},
   {n:'Son Av',d:'İşaretli ya da tuzağa düşmüş hedefi tek bir kararlı vuruşla bitirmeye çalışırsın.',pow:1.3,cost:42,tgt:'marked',exec:.25,wr:{type:'finishMark',factor:.38}}
  ],
  p:[
   ['İz Sürücü','İşaretli hedefleri vurduğunda avın izini daha iyi takip edersin.',{key:'markPower',value:.08}],
   ['Kapan Dişi','Tuzağa düşen hedeflere karşı saldırıların ağırlaşır.',{key:'trapPower',value:.1}],
   ['Sessiz Yaklaşım','Pusu saldırın savaşın ilk turunda daha ölümcül olur.',{key:'firstPower',value:.12}],
   ['Kanlı İz','Kanayan hedefi vurduğunda öfke kazanırsın.',{event:'onBleed',effect:'rage',value:3}],
   ['Avcı Sabri','Düşman hareket edemediğinde sonraki vuruşun güçlenir.',{key:'controlPower',value:.09}],
   ['Kapanı Yenile','Bir düşmanı bitirdiğinde yeni hedef üzerinde tuzak hazırlarsın.',{event:'onKill',effect:'mark',value:1}],
   ['Keskin Tuzak','Tuzak etkileri daha uzun sürer.',{key:'trapDuration',value:1}],
   ['Yırtıcı Sezgi','Canı azalan hedefe karşı bitirici saldırıların güçlenir.',{key:'lowTargetPower',value:.1}],
   ['Avın Sonu','İşaretli hedef öldüğünde kendine kısa süreli koruma kazanırsın.',{event:'onKill',effect:'guard',value:1}]
  ]}
 ];

 function setSkill(id,s){
  s.id=id;s.cls='warrior';
  SKX[id]=s;
  if(SK.warrior&&!SK.warrior.some(x=>x.id===id))SK.warrior.push(s);
 }
 for(const P of PATHS){
  const B={k:P.k,n:P.n,c:P.c,d:P.d,nodes:[],tiers:LEVELS.map((_,i)=>i)};
  for(let i=0;i<9;i++){
   const A=P.a[i],id='wp_'+P.k+'_'+i;
   const s={id,n:A.n,lv:LEVELS[i],cost:A.cost||16,tgt:A.tgt||'one',el:A.el||'phys',d:A.d,cls:'warrior',wr:A.wr,_pic:PATH_SKILL_ICONS[P.k][i]};
   for(const k of ['pow','hits','cd','critB','pierce','exec','drain','st','buff','heal','cure','revive','mpgain','rand','det','bonus','proj','limit','anim'])if(A[k]!==undefined)s[k]=A[k];
   setSkill(id,s);
   B.nodes.push({id:'wp_'+P.k+'_a'+i,kind:'act',act:id,n:A.n,lv:LEVELS[i],max:1,tier:i,req:REQS[i],b:P.k,cls:'warrior',pos:i,big:i===8,d:A.d});
   const V=P.p[i],N={id:'wp_'+P.k+'_p'+i,kind:'pas',n:V[0],lv:LEVELS[i],max:1,tier:i,req:REQS[i],b:P.k,cls:'warrior',pos:i,fx:{},wrp:V[2],d:V[1],rune:PATH_RUNES[P.k]||'✦'};
   B.nodes.push(N);
  }
  B.nodes.sort((a,b)=>a.tier-b.tier||(a.kind==='act'?0:1)-(b.kind==='act'?0:1));
  T9.warrior.push(B);
  for(const N of B.nodes)CTALN[N.id]=N;
 }
 if(SK.warrior)SK.warrior.sort((a,b)=>a.lv-b.lv);

 // Passive picks are reconstructed from talent ranks every time player stats are recalculated.
 const _talPv=talPv;
 talPv=function(p,pv){
  _talPv.apply(this,arguments);
  if(!p||p.cls!=='warrior')return;
  const list=[];
  for(const id in p.tal||[]){
   const N=CTALN[id],rank=Math.max(0,Math.floor(p.tal[id]||0));
   if(N&&N.cls==='warrior'&&N.wrp&&rank)for(let i=0;i<rank;i++)list.push(N.wrp);
  }
  p.wpassives=list;
 };

 function wpTraits(u){return u&&u.wpassives||[]}
 function wpValue(u,key){let v=0;for(const t of wpTraits(u))if(t.key===key)v+=t.value||0;return v}
 function wpPassiveChain(u,target,v){
  const L=G.bt&&G.bt.foes.filter(x=>x.alive&&x!==target);if(!L||!L.length)return;
  const t=L[Math.floor(Math.random()*L.length)];
  dealRaw(t,Math.max(1,Math.round(u.atk*v)),'#d5bd8d','Pasif zincir');
 }
 function wpEvent(u,event,ctx){
  if(!u||!u.isP||u.cls!=='warrior'||!G.bt)return;
  ctx=ctx||{};
  for(const t of wpTraits(u)){
   if(t.event!==event)continue;
   const v=t.value||0,target=ctx.target;
   switch(t.effect){
    case 'rage':gainWarriorRage(u,Math.max(1,Math.round(v)),'yetenek ustalığı');break;
    case 'heal':{const before=u.hp,n=Math.max(1,Math.round(u.maxHp*v));u.hp=Math.min(u.maxHp,u.hp+n);const gained=u.hp-before;if(gained>0)popup(u,'+'+gained,'#7be07b',14);break}
    case 'guard':u.wrGuardCharges=(u.wrGuardCharges||0)+Math.max(1,Math.round(v));u.wrGuardPct=Math.max(u.wrGuardPct||0,.35);u.wrGuardT=Math.max(u.wrGuardT||0,2);break;
    case 'counter':u.wrCounterCharges=(u.wrCounterCharges||0)+1;u.wrCounterPow=Math.max(u.wrCounterPow||0,.45+v);u.wrCounterT=Math.max(u.wrCounterT||0,2);break;
    case 'next':u.wrNextPow=(u.wrNextPow||0)+v;break;
    case 'haste':addBuff(u,'haste',2);break;
    case 'shield':addBuff(u,'shield',2);break;
    case 'allyShield':for(const h of G.bt.heroes.filter(x=>x.alive))addBuff(h,'shield',Math.max(1,Math.round(v)));break;
    case 'allyHaste':for(const h of G.bt.heroes.filter(x=>x.alive))addBuff(h,'haste',Math.max(1,Math.round(v)));break;
    case 'cleanse':for(const k of BADST)delete u.st[k];break;
    case 'mark':if(target&&target.alive){target.wrMark=(target.wrMark||0)+1;target.wrMarkT=Math.max(target.wrMarkT||0,3)}break;
    case 'expose':if(target&&target.alive)target.wrExposeT=Math.max(target.wrExposeT||0,2);break;
    case 'bleed':if(target&&target.alive)applySt(target,{st:[['bleed',.8,2]]},u);break;
    case 'taunt':addBuff(u,'taunt',2);break;
    case 'chain':wpPassiveChain(u,target,v);break;
   }
  }
 }
 const _makeHero=mkHeroUnit;
 mkHeroUnit=function(p){
  const u=_makeHero.apply(this,arguments);
  u.wpassives=(p&&p.wpassives||[]).slice();
  return u;
 };

 // Custom target patterns preserve the standard target picker for all existing skills.
 const _targets=targetsOf;
 targetsOf=function(u,spec,picked){
  const foe=u.side==='p'?G.bt.foes:G.bt.heroes;
  const alive=foe.filter(x=>x.alive);
  if(spec.tgt==='weakest')return alive.length?[alive.slice().sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0]]:[];
  if(spec.tgt==='backline')return alive.length?[alive[alive.length-1]]:[];
  if(spec.tgt==='front')return alive.length?[alive[0]]:[];
  if(spec.tgt==='line')return alive.slice(0,Math.min(2,alive.length));
  if(spec.tgt==='marked'){const m=alive.filter(x=>(x.wrMark||0)>0);return m.length?[m[0]]:(alive.length?[alive[0]]:[])}
  return _targets.apply(this,arguments);
 };

 // Damage overlays for the new combat states and passive synergies.
 const _calc=calcHit;
 calcHit=function(a,t,spec,el){
  const r=_calc.apply(this,arguments);
  if(!r||r.miss||!r.d||!a||!t)return r;
  let m=1;
  if(a.wrStanceT>0){
   if(a.wrStance==='assault')m*=1.12+wpValue(a,'stancePower');
   else if(a.wrStance==='flow'){m*=1.04+wpValue(a,'stancePower');if(Math.random()<.08){m*=1.5;r.crit=true}}
   else if(a.wrStance==='blood')m*=1.14+wpValue(a,'bloodPower');
  }
  if(a.wrDuelTarget===t&&a.wrDuelT>0)m*=1.18+wpValue(a,'duelPower');
  if((t.wrMark||0)>0&&t.wrMarkT>0)m*=1+wpValue(a,'markPower');
  if(t.wrExposeT>0)m*=1.15+wpValue(a,'exposePower');
  if(t.st&&t.st.bleed)m*=1+wpValue(a,'bleedPower');
  if(t.wrTrapT>0)m*=1+wpValue(a,'trapPower');
  if(t.wrRune&&t.wrRuneT>0){
   m*=1+wpValue(a,'runePower');
   if(t.wrRune.el==='fire'&&wpValue(a,'runeBurn')>0)applySt(t,{st:[['burn',Math.min(.95,.25+wpValue(a,'runeBurn')*.08),2]]},a);
   if(t.wrRune.el==='ice'&&wpValue(a,'runeControl')>0)t.st.slow=Math.max(t.st.slow||0,2);
  }
  if(spec&&spec.wr&&spec.wr.type==='shatter')m*=1+wpValue(a,'shatterPower');
  if(spec&&spec.tgt==='all')m*=1+wpValue(a,'multiTargetPower');
  if(G.bt&&G.bt.foes.filter(x=>x.alive).length===1)m*=1+wpValue(a,'lastEnemyPower');
  if(G.bt&&G.bt.foes.filter(x=>x.alive).slice(-1)[0]===t&&G.bt.foes.filter(x=>x.alive).length>1)m*=1+wpValue(a,'backlinePower');
  if(t.hp/t.maxHp<.4)m*=1+wpValue(a,'lowTargetPower');
  if(t.st&&(t.st.stun||t.st.slow||t.st.freeze))m*=1+wpValue(a,'controlPower');
  if(G.bt&&G.bt.round===1)m*=1+wpValue(a,'firstPower');
  if(r.crit)m*=1+wpValue(a,'critPower');
  if(a.wrBannerT>0)m*=1+wpValue(a,'bannerPower');
  if(a.wrBloodT>0)m*=1+wpValue(a,'bloodPower');
  if(a.wrComboT>0)m*=1+wpValue(a,'comboPower');
  if(a.hp<a.maxHp*.35)m*=1+wpValue(a,'lowHealthPower');
  if(t.isP&&t.cls==='warrior'&&t.hp/t.maxHp<.35)r.d=Math.max(1,Math.round(r.d*(1-wpValue(t,'lowHealthGuard'))));
  if(t.boss)m*=1+wpValue(a,'bossPower');
  if(t.wrMark&&t.wrMarkT>0&&spec&&spec.wr&&spec.wr.type==='burstMark')m*=1+(spec.wr.factor||.35)*t.wrMark;
  if(spec&&spec.wr&&['detonateRune','detonateAll'].includes(spec.wr.type)&&t.wrRune){
   m*=1+(spec.wr.factor||.35)*(t.wrRune.stacks||1)+wpValue(a,'runePower');
   t.wrRune=null;t.wrRuneT=0;
   wpEvent(a,'onRuneDetonate',{target:t});
  }
  if(a.wrNextPow>0){m*=1+a.wrNextPow;a.wrNextPow=0}
  if(t.wrGuardCharges>0){
   const owner=t.isP?t:G.bt.heroes.find(x=>x.isP&&x.cls==='warrior');
   const red=cl((t.wrGuardPct||.45)+wpValue(owner,'guardPower')+wpValue(owner,'interceptPower')+wpValue(owner,'bannerGuard'),.1,.9);
   r.d=Math.max(1,Math.round(r.d*(1-red)));
   t.wrGuardCharges--;if(t.isP&&t.cls==='warrior')wpEvent(t,'onBlock',{target:a});else if(owner)wpEvent(owner,'onAllyBlock',{target:a});
  }
  if(a.wrMark&&a.wrMarkT>0&&t===a.wrDuelTarget)m*=1+wpValue(a,'duelPower');
  r.d=Math.max(1,Math.round(r.d*m));
  if(r.crit)wpEvent(a,'onCrit',{target:t,damage:r.d});
  return r;
 };

 // Skill-specific pre/post hooks: this is where the paths become different playstyles.
 const _perform=perform;
 perform=async function(u,act){
  if(!act||act.kind!=='skill'||!act.skill||!act.skill.wr)return _perform.apply(this,arguments);
  const skill=Object.assign({},act.skill),wr=Object.assign({},skill.wr),nextAct=Object.assign({},act,{skill});
  const targets=targetsOf(u,skill,act.target||act.targets).filter(Boolean);
  const target=act.target&&act.target.alive?act.target:targets[0];
  switch(wr.type){
   case 'stance':
    u.wrStance=wr.stance||'flow';u.wrStanceT=wr.turns||3;
    break;
   case 'guard':
    u.wrGuardCharges=(u.wrGuardCharges||0)+(wr.charges||1);u.wrGuardPct=Math.max(u.wrGuardPct||0,wr.reduce||.45);u.wrGuardT=Math.max(u.wrGuardT||0,wr.turns||3);
    break;
   case 'parry':
    u.wrGuardCharges=(u.wrGuardCharges||0)+(wr.charges||1);u.wrGuardPct=Math.max(u.wrGuardPct||0,wr.reduce||.65);u.wrGuardT=3;
    u.wrCounterPow=Math.max(u.wrCounterPow||0,wr.counter||.65);u.wrCounterCharges=(u.wrCounterCharges||0)+1;u.wrCounterT=3;
    break;
   case 'counter':
    u.wrCounterPow=Math.max(u.wrCounterPow||0,wr.pow||.7);u.wrCounterCharges=(u.wrCounterCharges||0)+(wr.charges||1);u.wrCounterT=wr.turns||3;
    break;
   case 'intercept':
    for(const h of G.bt.heroes.filter(x=>x.alive)){h.wrGuardCharges=(h.wrGuardCharges||0)+(wr.charges||1);h.wrGuardPct=Math.max(h.wrGuardPct||0,wr.reduce||.5);h.wrGuardT=Math.max(h.wrGuardT||0,3)}
    break;
   case 'bloodPrice':{
    const pay=Math.max(1,Math.round(u.maxHp*(wr.life||.06)));
    u.hp=Math.max(1,u.hp-pay);popup(u,'-'+pay+' can','#df5965',16);
    skill.pow=(skill.pow||.6)*(1+(wr.power||.25)+wpValue(u,'bloodPricePower'));u.wrBloodT=wr.turns||2;
    break}
   case 'bloodFury':case 'bloodStance':
    u.wrStance='blood';u.wrStanceT=wr.turns||3;u.wrBloodT=wr.turns||3;u.wrNextPow=(u.wrNextPow||0)+(wr.power||.18);
    break;
   case 'bleedHarvest':
    if(target&&target.st&&target.st.bleed){
     const stacks=target.st.bleed;delete target.st.bleed;
     skill.pow=(skill.pow||.7)+stacks*((wr.perStack||.25)+wpValue(u,'bleedPower')*.35);
     u.wrHarvestHeal=wr.heal||.02;
     wpEvent(u,'onBleedConsume',{target});
    }
    break;
   case 'burstMark':case 'finishMark':
    if(target&&target.wrMark&&target.wrMarkT>0){skill.pow=(skill.pow||.8)+((wr.factor||.35)+wpValue(u,'markPower'))*target.wrMark;target.wrMark=0;target.wrMarkT=0}
    break;
   case 'shatter':
    if(target&&target.st){
     let broken=0;
     for(const k of ['shield','defup','atkup','regen','haste'])if(target.st[k]){delete target.st[k];broken++}
     if(broken)skill.pow=(skill.pow||.7)+(wr.bonus||.25)*broken;
     target.wrExposeT=Math.max(target.wrExposeT||0,1);
    }
    break;
   case 'ambush':
    if(G.bt.round<=1)skill.pow=(skill.pow||.8)+(wr.factor||.35);
    break;
   case 'combo':
    if(u.wrComboTag&&u.wrComboTag!==wr.tag&&u.wrComboT>0)skill.pow=(skill.pow||.6)+(wr.factor||.25)+wpValue(u,'comboPower');
    u.wrComboTag=wr.tag;u.wrComboT=3+wpValue(u,'comboDuration');
    break;
   case 'elementShift':
    u.wrOldElement=u.wrOldElement||u.attEl;u.attEl=wr.el||'earth';u.wrElementT=wr.turns||3;wpEvent(u,'onElementShift',{});
    break;
   case 'duel':{
    const duelTarget=target===u||!target||target.side==='p'?pick(G.bt.foes.filter(x=>x.alive)):target;
    if(duelTarget){u.wrDuelTarget=duelTarget;u.wrDuelT=wr.turns||3}
    break}
   case 'feint':
    u.wrNextPow=(u.wrNextPow||0)+(wr.power||.2);
    break;
  }
  await _perform.call(this,u,nextAct);

  switch(wr.type){
   case 'mark':
    for(const t of targets)if(t.alive){t.wrMark=(t.wrMark||0)+(wr.stacks||1);t.wrMarkT=Math.max(t.wrMarkT||0,(wr.turns||3)+wpValue(u,'markDuration'));wpEvent(u,'onMark',{target:t})}
    break;
   case 'expose':
    for(const t of targets)if(t.alive)t.wrExposeT=Math.max(t.wrExposeT||0,wr.turns||2);
    break;
   case 'pin':
    for(const t of targets)if(t.alive){t.wrTrapT=Math.max(t.wrTrapT||0,(wr.turns||2)+wpValue(u,'trapDuration'));t.st.slow=Math.max(t.st.slow||0,wr.turns||2)}
    break;
   case 'trap':
    for(const t of targets)if(t.alive){t.wrTrapT=Math.max(t.wrTrapT||0,(wr.turns||3)+wpValue(u,'trapDuration'));t.st.slow=Math.max(t.st.slow||0,wr.turns||2);if(wr.stun&&Math.random()<.3)t.st.stun=1}
    break;
   case 'interrupt':
    for(const t of targets)if(t.alive){if(t.charging){t.charging=null;t.fireNow=false;t.st.stun=Math.max(t.st.stun||0,1);wpEvent(u,'onInterrupt',{target:t})}else t.st.atkdn=Math.max(t.st.atkdn||0,2)}
    break;
   case 'disarm':
    for(const t of targets)if(t.alive){t.st.atkdn=Math.max(t.st.atkdn||0,wr.turns||2);if(t.charging)t.charging=null}
    break;
   case 'rally':case 'banner':case 'grandBanner':case 'rallyHeal':case 'grandPlan':
    u.wrBannerT=Math.max(u.wrBannerT||0,(wr.turns||3)+wpValue(u,'rallyDuration'));
    for(const h of G.bt.heroes.filter(x=>x.alive))for(const k of ['atkup','defup','haste','shield','regen'])if(h.st[k])h.st[k]+=wpValue(u,'rallyDuration');
    wpEvent(u,'onRally',{});
    if(wr.type==='rallyHeal')for(const h of G.bt.heroes.filter(x=>x.alive))h.hp=Math.min(h.maxHp,h.hp+Math.round(h.maxHp*.06));
    break;
   case 'tauntTarget':
    addBuff(u,'taunt',wr.turns||2);
    break;
   case 'lastStand':
    u.wrGuardCharges=(u.wrGuardCharges||0)+(wr.charges||2);u.wrGuardPct=Math.max(u.wrGuardPct||0,wr.reduce||.4);u.wrGuardT=3;
    u.hp=Math.min(u.maxHp,u.hp+Math.round(u.maxHp*.08));
    break;
   case 'bloodRain':
    for(const t of targets)if(t.alive)t.st.bleed=Math.max(t.st.bleed||0,3);
    break;
   case 'chain':case 'runeChain':{
    const list=G.bt.foes.filter(x=>x.alive&&x!==target);
    if(list.length){const t=list[Math.floor(Math.random()*list.length)],d=Math.max(1,Math.round(u.atk*(wr.ratio||.35)*(1+wpValue(u,'chainPower'))));await dealRaw(t,d,'#d6bd8d','Zincir darbesi')}
    break}
   case 'sweep':
    for(const t of targets)if(t.alive)t.wrExposeT=Math.max(t.wrExposeT||0,1);
    break;
   case 'rune':
    for(const t of targets)if(t.alive){t.wrRune={el:wr.el||'fire',stacks:(t.wrRune&&t.wrRune.stacks||0)+(wr.stacks||1)};t.wrRuneT=Math.max(t.wrRuneT||0,(wr.turns||3)+wpValue(u,'runeDuration'))}
    break;
   case 'bannerStrike':
    u.wrBannerT=2;for(const t of targets)if(t.alive)t.wrExposeT=Math.max(t.wrExposeT||0,2);
    break;
   case 'elementShift':
    break;
   case 'runeChain':
    break;
   case 'grandPlan':
    for(const t of G.bt.foes.filter(x=>x.alive))t.wrExposeT=Math.max(t.wrExposeT||0,2);
    break;
  }
  if(u.wrHarvestHeal){const h=Math.round(u.maxHp*u.wrHarvestHeal);u.hp=Math.min(u.maxHp,u.hp+h);u.wrHarvestHeal=0}
  wpEvent(u,'onSkill',{target});
 };

 // Combat event hooks: hit/kill reactions, passive triggers and automatic counters.
 const _doSpec=doSpec;
 doSpec=async function(u,spec,label,picked){
  const targets=targetsOf(u,spec,picked).filter(Boolean);
  const before=targets.map(t=>({t,hp:t.hp,bleed:!!(t.st&&t.st.bleed)}));
  await _doSpec.apply(this,arguments);
  for(const q of before){
   const t=q.t,damage=Math.max(0,q.hp-t.hp);
   if(damage>0){
    if(u.isP&&u.cls==='warrior'){
     wpEvent(u,'onHit',{target:t,damage,spec});
     if(q.bleed){wpEvent(u,'onBleed',{target:t,damage});const heal=Math.round(damage*wpValue(u,'bleedHeal'));if(heal>0)u.hp=Math.min(u.maxHp,u.hp+heal);if(t.st&&t.st.bleed)t.st.bleed+=wpValue(u,'bleedDuration');}
     if(t.hp<=0)wpEvent(u,'onKill',{target:t,damage});
     if(targets.length>1||(spec&&spec.hits||1)>1)wpEvent(u,'onMultiHit',{target:t,damage});
    }else if(u.side==='e'&&t.isP&&t.cls==='warrior'){
     wpEvent(t,'onTakeHit',{target:u,damage,spec});
     if(t.wrCounterCharges>0&&t.wrCounterT>0&&u.alive){
      const pow=(t.wrCounterPow||.55)*(1+wpValue(t,'counterPower'));t.wrCounterCharges--;
      const rr=calcHit(t,u,{pow,tgt:'one',pierce:.08},'phys');
      if(!rr.miss&&rr.d>0)await dealRaw(u,rr.d,'#d7c5a1','Karşılık');
      if(t.wrCounterCharges<=0)t.wrCounterT=0;
     }
    }else if(u.side==='e'&&t.side==='p'&&!t.isP){
     const owner=G.bt.heroes.find(h=>h.isP&&h.cls==='warrior');if(owner)wpEvent(owner,'onAllyHit',{target:t,damage,spec});
    }
   }
  }
 };

 const _turn=takeTurn;
 takeTurn=async function(u){
  if(u&&u.isP&&u.cls==='warrior'){
   if(G.bt.round===1&&!u._wrFirst){u._wrFirst=1;wpEvent(u,'onFirstTurn',{})}
   wpEvent(u,'onTurn',{});
   if(u.hp/u.maxHp<.3)wpEvent(u,'onLow',{});
  }
  return _turn.apply(this,arguments);
 };
 const _end=endTurn;
 endTurn=function(u){
  _end.apply(this,arguments);
  if(!u)return;
  for(const k of ['wrMarkT','wrExposeT','wrTrapT','wrRuneT','wrDuelT','wrStanceT','wrBannerT','wrBloodT','wrCounterT','wrGuardT','wrComboT','wrElementT']){
   if(u[k]>0)u[k]--;
  }
  if(u.wrMarkT<=0){u.wrMarkT=0;u.wrMark=0}
  if(u.wrExposeT<=0)u.wrExposeT=0;
  if(u.wrTrapT<=0)u.wrTrapT=0;
  if(u.wrRuneT<=0){u.wrRuneT=0;u.wrRune=null}
  if(u.wrDuelT<=0){u.wrDuelT=0;u.wrDuelTarget=null}
  if(u.wrStanceT<=0){u.wrStanceT=0;u.wrStance=null}
  if(u.wrBannerT<=0)u.wrBannerT=0;
  if(u.wrBloodT<=0)u.wrBloodT=0;
  if(u.wrCounterT<=0){u.wrCounterT=0;u.wrCounterCharges=0}
  if(u.wrGuardT<=0){u.wrGuardT=0;u.wrGuardCharges=0;u.wrGuardPct=0}
  if(u.wrComboT<=0){u.wrComboT=0;u.wrComboTag=null}
  if(u.wrElementT<=0&&u.wrOldElement){u.attEl=u.wrOldElement;u.wrOldElement=null;u.wrElementT=0}
 };

 // A few non-damage passive keys have direct, readable effects.
 const _detail=t9Detail;
 t9Detail=function(p,N,B){
  let h=_detail.apply(this,arguments);
  if(N&&N.wrp){
   const desc='<p class="mt">'+txa(N.d)+'</p>';
   h=h.replace('<div class="t9rk">',desc+'<div class="t9rk">');
  }
  if(N&&N.act&&SKX[N.act]&&SKX[N.act].wr){
   const hints={
    mark:'İşaret',burstMark:'İşareti tüketir',finishMark:'İşaret/bitiriş',guard:'Blok',parry:'Blok + karşılık',counter:'Karşılık',
    stance:'Duruş',expose:'Savunma açığı',shatter:'Güçlendirme kırma',bloodPrice:'Can bedeli',bleedHarvest:'Kanama tüketme',
    intercept:'Müttefik koruması',trap:'Tuzak',interrupt:'Hamle kesme',duel:'Düello odağı',rune:'Rün yerleştirme',
    detonateRune:'Rün patlatma',detonateAll:'Rün zinciri',combo:'Kombo',chain:'Zincir',rally:'Takım komutu'
   };
   const w=SKX[N.act].wr.type;
   if(hints[w])h=h.replace('<div class="t9st">','<div class="t9st"><span>'+hints[w]+'</span>');
  }
  return h;
 };

 // Make it explicit how many distinct choices now exist without changing the old panel layout.
 const WR_EXPLAIN={
  stance:'Duruş: Seçtiğin dövüş ritmi belirli turlar boyunca saldırı ve savunma davranışını değiştirir.',
  mark:'İşaret: Hedef üzerinde birikir. İşareti tüketen bitirişler biriken yüke göre güç kazanır.',
  burstMark:'İşaret tüketimi: Hedefteki bütün işaret yüklerini tek vuruşta ek güce dönüştürür.',
  finishMark:'Bitiriş: Önce işaretli hedefi seçer; mevcut işaret yükleri ve can eşiği vuruşa eklenir.',
  parry:'Parry: Gelen hasarı belirli sayıda kez azaltır ve saldırgana karşılık penceresi açar.',
  counter:'Karşılık: Sonraki düşman vuruşlarından sonra otomatik fiziksel karşı saldırı yaparsın.',
  expose:'Açık: Hedefin savunmasında süreli bir gedik açar; sonraki saldırılar bu gediği kullanır.',
  combo:'Kombo: Önceki yetenek farklı bir kombo etiketine sahipse bu hamle ek güç kazanır.',
  guard:'Blok: Sınırlı sayıda gelen darbeyi azaltır; süre bittiğinde kullanılmayan blok yükleri silinir.',
  intercept:'Araya girme: Yaşayan takım üyelerine sınırlı sayıda hasar azaltan koruma yükü verir.',
  shatter:'Parçalama: Hedefteki savunma ve güçlendirme etkilerini kırar; kırılan etki sayısı vuruşa eklenir.',
  rally:'Komuta: Takım güçlendirmelerini sancak süresiyle ilişkilendirir; sancaktar pasifleri tetiklenebilir.',
  banner:'Sancak: Takımın saldırı ve savunma ritmini süreli bir savaş alanı etkisine bağlar.',
  tauntTarget:'Meydan okuma: Düşmana meydan okuyup saldırı odağını savaşçıya çekersin.',
  lastStand:'Son siper: Canını toparlar ve birkaç darbeyi azaltan son savunma yükü oluşturur.',
  pin:'Sabitleme: Hedefi yavaşlatır ve tuzak etkisine sokar; avcı pasifleri bu durumu kullanır.',
  interrupt:'Kesme: Hedef güç topluyorsa hazırladığı hamleyi iptal eder; değilse saldırı gücünü düşürür.',
  sweep:'Süpürme: Birden çok hedefe ulaşır ve hedeflerde sonraki vuruşların kullanacağı açıklık bırakır.',
  linePierce:'Hat delişi: İlk iki düşmanı aynı doğrultuda hedefler; delme değeri zırhı aşmaya yardım eder.',
  chain:'Zincir: Ana hedefe ek olarak yaşayan başka bir düşmana oranlı fiziksel darbe sıçratır.',
  grandPlan:'Büyük plan: Takımı güçlendirirken yaşayan düşmanların tamamında saldırıya açık bir gedik oluşturur.',
  bloodPrice:'Kan bedeli: Canını 1 HP altına düşürmeden öder, bu bedeli saldırı gücüne çevirirsin.',
  bleedHarvest:'Kan hasadı: Hedefin kanamasını tüketir; biriken kanama süresi vuruş gücüne eklenir ve iyileşme sağlayabilir.',
  bloodFury:'Kan hiddeti: Yaralı bedenini kısa süreli saldırı duruşuna çevirir.',
  bloodStance:'Kan duruşu: Canı risk ederek geçici saldırı artışı ve sonraki vuruşa ek güç kazanırsın.',
  bloodRain:'Kan yağmuru: Alan saldırısından sağ çıkan hedeflere kanama bırakır.',
  duel:'Düello: Rastgele bir rakibi veya seçili hedefi odak hedefin yapar; o hedefe karşı vuruşların güçlenir.',
  rallyHeal:'Toparlanma: Takımın savunma ve yenilenme etkilerinin yanında anlık küçük iyileşme almasını sağlar.',
  bannerStrike:'Sancak darbesi: Saldırıyı takip eden kısa süre içinde takımın açık bırakılan hedefe yüklenebilir.',
  grandBanner:'Kralların sancağı: Geniş takım güçlendirmelerini tek bir uzun sancak penceresinde birleştirir.',
  rune:'Rün: Hedefe element kimliği ve yük biriktiren süreli bir işaret işler.',
  detonateRune:'Rün patlatma: Hedefteki rün yükünü tüketerek ek hasar oluşturur.',
  elementShift:'Element değiştirme: Silahının saldırı elementini süreliğine değiştirir; süre bitince eski element geri gelir.',
  runeChain:'Rün zinciri: Rünlü ana hedeften başka bir yaşayan düşmana ek darbe sıçratır.',
  detonateAll:'Toplu patlatma: Alan saldırısındaki her hedefin rün yükünü ayrı ayrı tüketerek ek hasar verir.',
  trap:'Tuzak: Hedefi süreli yavaşlatır ve tuzağa düşmüş kabul eder; avcı pasifleri bu durumu güçlendirir.',
  disarm:'Silahsız bırakma: Hedefin saldırı gücünü düşürür ve güç toplama hamlesini iptal eder.',
  ambush:'Pusu: Savaşın ilk turunda kullanılırsa hazırlıksız hedefe ek güçle vurur.'
 };
 const _talHTML=talHTML;
 talHTML=function(){
  let h=_talHTML.apply(this,arguments);
  if(G.p&&G.p.cls==='warrior'){
   const all=T9.warrior.flatMap(b=>b.nodes),a=all.filter(n=>n.kind==='act').length,p=all.filter(n=>n.kind==='pas').length;
   h=h.replace('<div class="t9top">','<div class="t9top"><div class="t9tx mt">Savaşçı arşivi: <b>'+a+' aktif</b> · <b>'+p+' pasif</b> · her yol farklı bir savaş döngüsü açar.</div>');
   const selected=CTALN[G.t9n];
   if(selected&&selected.wrp)h=h.replace('<div class="t9sum">','<div class="t9sum"><p class="mt">'+txa(selected.d)+'</p>');
   else if(selected&&selected.act&&SKX[selected.act]&&SKX[selected.act].wr){
    const mechanic=WR_EXPLAIN[SKX[selected.act].wr.type]||'Bu yetenek özel savaş mekaniği kullanır.';
    h=h.replace('<div class="t9sum">','<div class="t9sum"><p class="mt"><b>Özel mekanik:</b> '+txa(mechanic)+'</p>');
   }
  }
  return h;
 };

 const all=T9.warrior.flatMap(b=>b.nodes);
 const active=all.filter(n=>n.kind==='act').length,passive=all.filter(n=>n.kind==='pas').length;
 if(active<100||passive<100)throw new Error('Savaşçı yetenek sayısı hedefin altında: '+active+'/'+passive);
 console.info('[Warrior Paths] '+active+' unique active / '+passive+' passive nodes across '+T9.warrior.length+' paths.');
})();