/* Eldoria class-combat runtime.
   Classic global scripts concatenated in their original execution order.
   Do not reorder sections or add a top-level strict directive. */

/* =======================================================================
   MODULE: js/features/skills/warrior-combat-paths.js
   ======================================================================= */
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

/* =======================================================================
   MODULE: js/features/skills/class-specializations.js
   ======================================================================= */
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

/* =======================================================================
   MODULE: js/features/skills/class-specialization-combat-rework.js
   ======================================================================= */
/* Eldoria — Class Path Reforge
   Replaces the repetitive phase-template skills with mixed, role-specific kits.
   All talent IDs and old save ranks are preserved. */
(function(){
 if(!T9||!SKX||!CTALN||!G)return;
 const CLASSES=['mage','ranger','rogue','cleric','lancer','druid','monk','bloodknight','shaman'];
 const PREFIX={
  mage:{pyre:'Kor',glacier:'Buzul',tempest:'Kıvılcım',arcanist:'Arkan',chronist:'Zaman',void:'Hiçlik',spellblade:'Büyü',runecaster:'Rün',conjurer:'Çağrı'},
  ranger:{deadeye:'Kartal',trapper:'Kapan',beastmaster:'Sürü',pathfinder:'İzci',venom:'Engerek',warden:'Orman',skirmisher:'Gezgin',stormshot:'Şimşek',huntmaster:'Avcı'},
  rogue:{assassin:'Suikast',shadow:'Gölge',venom:'Zehir',duelist:'Düello',saboteur:'Sabotaj',cutthroat:'Atardamar',gambler:'Kumar',phantom:'Hayalet',executioner:'Cellat'},
  cleric:{inquisitor:'Güneş',oracle:'Kâhin',lifebinder:'Şifa',exorcist:'Ruhban',templar:'Kutsal',dawnpriest:'Şafak',martyr:'Adak',arbiter:'Hüküm',apothecary:'Eczacı'},
  lancer:{dragoon:'Ejder',spearwall:'Siper',impaler:'Kazık',skirmisher:'Mızrak',tempest:'Gök',forgeguard:'Ocak',cavalry:'Atlı',bannerman:'Sancak',dragonheart:'Kızıl'},
  druid:{rootwarden:'Kök',stormcaller:'Gök Gürültüsü',lifegrower:'Filiz',wildshaper:'Yaban',thornkeeper:'Diken',grovekeeper:'Koru',mooncaller:'Ay',plaguebloom:'Veba',primalist:'İlkel'},
  monk:{flow:'Akış',ironfist:'Demir',windwalker:'Rüzgâr',breathkeeper:'Nefes',spiritfist:'Ruh Yumruğu',countermaster:'Karşılık',palmweaver:'Basınç',serenity:'Huzur',dragonstyle:'Ejder Keşişi'},
  bloodknight:{reaver:'Kan Biçici',bloodguard:'Kan Muhafızı',leech:'Sülük',hemomancer:'Kan Büyücüsü',gravebrand:'Mezar Damgası',crimsonduelist:'Kızıl Düellocu',predator:'Yırtıcı',covenant:'Kan Yemini',deathspiral:'Ölüm Sarmalı'},
  shaman:{totemist:'Totem',spiritwalker:'Ata',stormcaller:'Ata Fırtınası',frostcaller:'Kırağı',earthspeaker:'Toprak',flamekeeper:'Alev',lifesinger:'Yaşam',hexweaver:'Lanet',soulbinder:'Ruh Bağı'}
 };
 const MODE_STATUS={burn:'burn',frost:'slow',storm:'slow',poison:'poison',bleed:'bleed',trap:'slow',shadow:'blind',curse:'atkdn',mark:'defdn',rune:'slow',ward:'atkdn',heal:'regen',totem:'regen',echo:'defdn',combo:'bleed',drain:'atkdn',stance:'defdn',companion:'slow',sacrifice:'bleed',execute:'defdn'};
 const STATUS_NAME={burn:'yanma',freeze:'donma',slow:'yavaşlama',stun:'sersemletme',poison:'zehir',bleed:'kanama',blind:'körlük',atkdn:'saldırı zayıflığı',defdn:'savunma açığı',regen:'yenilenme'};
 const ELEMENT_NAME={fire:'ateş',ice:'buz',thun:'şimşek',earth:'toprak',wind:'rüzgâr',holy:'kutsal',dark:'karanlık',water:'su',phys:'fiziksel'};
 const MODE_ICON={burn:'S_Fire01',frost:'S_Ice01',storm:'S_Thunder01',poison:'S_Poison01',bleed:'S_Dagger02',trap:'S_Earth02',shadow:'S_Shadow01',curse:'S_Shadow02',mark:'S_Bow01',rune:'S_Magic01',ward:'S_Buff01',heal:'S_Holy01',totem:'S_Earth02',echo:'S_Magic02',combo:'S_Sword15',drain:'S_Shadow03',stance:'S_Buff02',companion:'S_Bow02',sacrifice:'S_Fire02',execute:'S_Dagger03'};
 const ROLE_SEQ={
  burn:['dot','guard','spread','consume','resource','rally','execute','control','ultimate'],
  frost:['slowHit','dodge','aoeSlow','shatter','heal','ward','execute','freeze','ultimate'],
  storm:['shock','resource','chain','consume','haste','rally','break','control','ultimate'],
  poison:['poison','dodge','spreadPoison','consume','drain','rally','execute','trap','ultimate'],
  bleed:['bleed','stance','cleaveBleed','harvest','leech','rally','execute','break','ultimate'],
  trap:['trap','guard','aoeTrap','trigger','resource','rally','interrupt','line','ultimate'],
  shadow:['blind','dodge','spreadBlind','shadowBurst','focus','teamEvasion','execute','break','ultimate'],
  curse:['weaken','ward','plague','consume','resource','teamWard','execute','control','ultimate'],
  mark:['mark','focus','spreadMark','consumeMark','dodge','rally','execute','break','ultimate'],
  rune:['rune','resource','elementSwitch','detonate','guard','rally','chain','control','ultimate'],
  ward:['guard','shieldAlly','break','counter','healSelf','rally','taunt','interrupt','lastStand'],
  heal:['heal','selfRegen','cleanse','shieldHeal','resource','groupHeal','lowHeal','ward','bigHeal'],
  totem:['totem','strike','aoe','consumeTotem','resource','rally','control','interrupt','ultimate'],
  echo:['strike','resource','multi','echoBurst','focus','teamHaste','delayed','chain','ultimate'],
  combo:['strike','setup','multi','comboBurst','stance','rally','interrupt','execute','ultimate'],
  drain:['drain','weaken','aoeDrain','consume','selfBuff','teamRally','execute','debuff','ultimate'],
  stance:['stance','strike','multi','counter','guard','rally','interrupt','execute','ultimate'],
  companion:['petStrike','petBoost','pairStrike','packAttack','petGuard','rally','hunt','stun','ultimate'],
  sacrifice:['bloodPrice','selfAmp','aoeBleed','consumeHeal','regen','teamBuff','execute','bigRisk','ultimate'],
  execute:['mark','break','spreadMark','consume','focus','rally','execute','control','ultimate']
 };
 const ROLE_END={
  dot:'İğnesi',guard:'Siperi',spread:'Kasırgası',consume:'Hasadı',resource:'Nefesi',rally:'Yemini',execute:'Fermanı',control:'Kıskacı',ultimate:'Kıyameti',
  slowHit:'Ayazı',dodge:'Adımı',aoeSlow:'Don Dalgası',shatter:'Çatlağı',heal:'Şifası',ward:'Kalkanı',freeze:'Buz Mezarı',shock:'Şimşeği',chain:'Zinciri',haste:'Ritmi',
  break:'Yarası',poison:'Zehri',spreadPoison:'Vebası',drain:'Emişi',trap:'Kapanı',interrupt:'Kesintisi',line:'Delici Hattı',blind:'Kör Noktası',
  spreadBlind:'Sis Perdesi',shadowBurst:'Gölge Yarığı',focus:'Keskin Odağı',teamEvasion:'Kaçış Ağı',weaken:'Çöküşü',plague:'Lanet Dalgası',
  teamWard:'Muhafız Yemini',mark:'İşareti',spreadMark:'Av Damgası',consumeMark:'Son Damgası',rune:'Mührü',elementSwitch:'Element Geçişi',detonate:'Rün Patlaması',
  counter:'Karşılığı',shieldAlly:'Koruma Bağı',healSelf:'Can Desteği',taunt:'Meydan Okuması',lastStand:'Son Kalesi',selfRegen:'Yenilenmesi',
  cleanse:'Arınması',shieldHeal:'Şifalı Kalkanı',groupHeal:'Şifa Dalgası',lowHeal:'Hayat Dokunuşu',bigHeal:'Yaşam Mucizesi',totem:'Atalar Totemi',
  strike:'Darbe',aoe:'Alan Vuruşu',consumeTotem:'Totem Boşalımı',echoBurst:'Yankı Patlaması',teamHaste:'Hız Bağı',delayed:'Gecikmiş Yankı',
  multi:'Çifte Seri',setup:'Hazırlığı',comboBurst:'Kombo Boşalımı',stance:'Duruşu',selfBuff:'Savaş Nefesi',teamRally:'Ortak Hücum',
  debuff:'Zayıflatması',petStrike:'Yoldaş Pençesi',petBoost:'Sürü Emri',pairStrike:'İkili Vuruş',packAttack:'Sürü Saldırısı',
  petGuard:'Yoldaş Kalkanı',hunt:'Av Takibi',stun:'Sarsıntısı',teamBuff:'Kan Yemini',bloodPrice:'Kan Bedeli',selfAmp:'Kızıl Coşku',
  aoeBleed:'Kan Çemberi',consumeHeal:'Kan Hasadı',regen:'Kanın Direnci',bigRisk:'Kızıl Bedel',
  bleed:'Kan Kesisi',cleaveBleed:'Kan Kasırgası',harvest:'Kan Hasadı',leech:'Kan Isırığı',
  aoeTrap:'Kapan Alanı',trigger:'Tetikleme',delayed:'Gecikmiş Yankı',aoeDrain:'Alan Sömürüsü',
  slowHit:'Ayaz Darbesi',aoeSlow:'Don Dalgası',dodge:'Kaçış Adımı',shatter:'Kristal Kırımı',
  shock:'Şimşek Darbesi',chain:'Zincir Darbesi',haste:'Fırtına Ritmi',spreadPoison:'Veba Bulutu',
  spreadBlind:'Sis Perdesi',spreadMark:'Av Damgası',consumeMark:'Son Damga',elementSwitch:'Element Değişimi',
  detonate:'Mühür Patlaması',shieldAlly:'Koruma Bağı',healSelf:'Can Desteği',taunt:'Meydan Okuması',
  lastStand:'Son Kale',selfRegen:'Yaşam Döngüsü',cleanse:'Arındırma',shieldHeal:'Şifalı Kalkan',
  groupHeal:'Şifa Dalgası',lowHeal:'Hayat Dokunuşu',bigHeal:'Yaşam Mucizesi',consumeTotem:'Totem Boşalımı',
  echoBurst:'Yankı Patlaması',teamHaste:'Hız Bağı',multi:'Çifte Seri',setup:'Hazırlık Duruşu',
  comboBurst:'Kombo Boşalımı',selfBuff:'Savaş Nefesi',teamRally:'Ortak Hücum',debuff:'Zayıflatma Mührü',
  petStrike:'Yoldaş Pençesi',petBoost:'Sürü Emri',pairStrike:'İkili Vuruş',packAttack:'Sürü Saldırısı',
  petGuard:'Yoldaş Kalkanı',hunt:'Av Takibi',stun:'Sarsıntı Darbesi',teamBuff:'Kan Yemini',
  bloodPrice:'Kan Bedeli',selfAmp:'Kızıl Coşku',ultimate:'Son Yetenek',ultimateFire:'Cehennem Çağrısı',
  ultimateFrost:'Sonsuz Ayaz',ultimateStorm:'Gök Yarığı',ultimatePoison:'Veba Sonu' 
 };
 const MODE_SKILL_LABEL={
  burn:'yanma',frost:'buz',storm:'şimşek',poison:'zehir',bleed:'kanama',trap:'tuzak',shadow:'gölge',curse:'lanet',mark:'işaret',rune:'rün',
  ward:'siper',heal:'şifa',totem:'totem',echo:'yankı',combo:'kombo',drain:'öz',stance:'duruş',companion:'yoldaş',sacrifice:'kan',execute:'infaz'
 };
 const STAT_NAMES={atkP:'saldırı gücü',crit:'kritik şansı',critd:'kritik hasarı',dot:'yanma/zehir/kanama hasarı',stCh:'durum uygulama şansı',mpT:'tur başına kaynak yenilemesi',life:'can çalma',defP:'savunma',hpP:'maksimum can',mpP:'maksimum kaynak',pierce:'zırh delme',eva:'kaçınma',spd:'hız',boss:'boss hasarı',first:'ilk tur hasarı',low:'düşük can hasarı',regen:'can yenileme',heal:'iyileştirme gücü',thorns:'yansıtılan hasar',ctr:'karşı saldırı şansı',dbl:'çift vuruş şansı',kill:'öldürme sonrası iyileşme',pot:'iksir etkisi',exP:'infaz eşiği',rageP:'öfke kazanımı'};
 const FX_VAL={atkP:.012,crit:.7,critd:2.5,dot:.035,stCh:.018,mpT:.012,life:1.2,defP:.012,hpP:.018,mpP:.018,pierce:.012,eva:.8,spd:.6,boss:.025,first:.025,low:.025,regen:.008,heal:.025,thorns:.018,ctr:.018,dbl:.018,kill:.012,pot:.02,exP:.025,rageP:.02};
 const PASSIVE_ORDER={
  burn:['el','dot','stCh','critd','mpT','atkP','boss','defP','life'],
  frost:['el','eva','stCh','defP','hpP','mpT','crit','pierce','boss'],
  storm:['el','crit','spd','mpT','pierce','stCh','critd','first','boss'],
  poison:['dot','life','stCh','mpT','crit','atkP','low','first','boss'],
  bleed:['dot','life','crit','low','atkP','regen','stCh','pierce','hpP'],
  trap:['stCh','eva','defP','crit','atkP','mpT','hpP','boss','pierce'],
  shadow:['eva','crit','critd','first','stCh','life','atkP','pierce','boss'],
  curse:['dot','atkP','defP','low','stCh','mpT','critd','boss','life'],
  mark:['crit','pierce','critd','first','atkP','mpT','eva','boss','low'],
  rune:['el','stCh','mpT','atkP','crit','dot','pierce','critd','boss'],
  ward:['defP','hpP','ctr','thorns','regen','mpT','atkP','low','boss'],
  heal:['heal','mpT','hpP','defP','regen','pot','life','crit','boss'],
  totem:['mpT','regen','heal','defP','hpP','el','stCh','atkP','boss'],
  echo:['mpT','critd','crit','el','first','pierce','stCh','atkP','boss'],
  combo:['crit','dbl','spd','eva','atkP','mpT','critd','pierce','boss'],
  drain:['life','dot','low','regen','atkP','mpT','crit','exP','boss'],
  stance:['defP','thorns','ctr','hpP','regen','atkP','low','crit','boss'],
  companion:['dbl','crit','spd','atkP','eva','mpT','kill','first','boss'],
  sacrifice:['low','life','regen','atkP','dot','hpP','defP','crit','boss'],
  execute:['exP','crit','pierce','first','atkP','dot','stCh','critd','boss']
 };
 const PASSIVE_TRAITS={
  burn:[{key:'condDamage',state:'burn',value:.025,desc:'Yanmakta olan hedeflere verdiğin hasar artar.'},{key:'statusLeech',state:'burn',value:.012,desc:'Yanık hedefe vurduğunda hasarın bir kısmını canına çevirirsin.'},{key:'statusDuration',state:'burn',value:.25,desc:'Yanma etkilerin bir tur daha uzun sürer.'}],
  frost:[{key:'condDamage',state:'slow',value:.025,desc:'Yavaşlamış hedeflere daha fazla buz hasarı verirsin.'},{key:'statusLeech',state:'slow',value:.012,desc:'Yavaş hedefe vurduğunda küçük miktarda can kazanırsın.'},{key:'statusDuration',state:'freeze',value:.25,desc:'Donma etkilerin daha uzun sürer.'}],
  storm:[{key:'condDamage',state:'stun',value:.025,desc:'Sersemlemiş hedeflere şimşek hasarın artar.'},{key:'resourceOnStatus',state:'stun',value:.015,desc:'Sersemlettiğin hedef başına bir miktar kaynak kazanırsın.'},{key:'statusDuration',state:'slow',value:.25,desc:'Fırtına yavaşlatmaları daha uzun sürer.'}],
  poison:[{key:'condDamage',state:'poison',value:.025,desc:'Zehirli hedeflere verdiğin hasar artar.'},{key:'statusLeech',state:'poison',value:.012,desc:'Zehirli hedefe vurduğunda hasarının bir kısmını canına alırsın.'},{key:'statusDuration',state:'poison',value:.25,desc:'Zehir etkilerin daha uzun sürer.'}],
  bleed:[{key:'condDamage',state:'bleed',value:.025,desc:'Kanayan hedeflere verdiğin hasar artar.'},{key:'statusLeech',state:'bleed',value:.015,desc:'Kanayan hedefe vurdukça ek can kazanırsın.'},{key:'statusDuration',state:'bleed',value:.25,desc:'Kanama etkilerin daha uzun sürer.'}],
  trap:[{key:'condDamage',state:'slow',value:.025,desc:'Yavaşlamış hedefler tuzak saldırılarından daha çok hasar alır.'},{key:'resourceOnStatus',state:'slow',value:.015,desc:'Tuzakta kalan hedefe vurduğunda kaynak kazanırsın.'},{key:'statusDuration',state:'slow',value:.25,desc:'Yavaşlatma ve kapan izleri daha uzun sürer.'}],
  shadow:[{key:'condDamage',state:'blind',value:.025,desc:'Kör hedeflere gölge hasarın artar.'},{key:'statusLeech',state:'blind',value:.012,desc:'Kör hedefe vurduğunda az miktarda can kazanırsın.'},{key:'statusDuration',state:'blind',value:.25,desc:'Körlük etkilerin daha uzun sürer.'}],
  curse:[{key:'condDamage',state:'atkdn',value:.025,desc:'Lanetlenmiş ve zayıflamış hedeflere daha sert vurursun.'},{key:'statusLeech',state:'atkdn',value:.012,desc:'Zayıflamış hedefe vurduğunda can kazanırsın.'},{key:'statusDuration',state:'atkdn',value:.25,desc:'Lanet ve zayıflatmalar daha uzun sürer.'}],
  mark:[{key:'condDamage',state:'defdn',value:.025,desc:'Savunması açılmış hedeflere verdiğin hasar artar.'},{key:'statusLeech',state:'defdn',value:.012,desc:'Açık hedefe vurduğunda ek kaynak kazanırsın.'},{key:'statusDuration',state:'defdn',value:.25,desc:'İşaret ve savunma açıkları daha uzun sürer.'}],
  rune:[{key:'condDamage',state:'*',value:.025,desc:'Rün taşıyan hedeflere element hasarın artar.'},{key:'statusLeech',state:'*',value:.012,desc:'Rünlü hedefe vurduğunda can ve kaynak kazanırsın.'},{key:'statusDuration',state:'*',value:.25,desc:'Element mühürlerin daha uzun sürer.'}],
  ward:[{key:'damageReduction',value:.012,desc:'Aldığın doğrudan hasarı azaltırsın.'},{key:'counterDamage',value:.02,desc:'Savunma duruşundan sonra karşı vuruşun güçlenir.'},{key:'resourceOnBlock',value:.015,desc:'Kalkanla karşıladığın darbeler kaynak kazandırır.'}],
  heal:[{key:'healAmp',value:.02,desc:'Yaptığın tüm iyileştirmeler güçlenir.'},{key:'shieldOnHeal',value:.02,desc:'İyileştirdiğin müttefiğe küçük bir kalkan verirsin.'},{key:'resourceOnHeal',value:.015,desc:'Bir müttefiği iyileştirdiğinde kaynak kazanırsın.'}],
  totem:[{key:'regenAmp',value:.02,desc:'Yenilenme etkilerin daha fazla can kazandırır.'},{key:'resourcePerTurn',value:.012,desc:'Her tam turda ek ruh kaynağı yenilersin.'},{key:'totemDuration',value:.25,desc:'Totem alanların bir tur daha uzun kalır.'}],
  echo:[{key:'echoDamage',value:.025,desc:'Yankı ve tekrar vuruşların daha fazla hasar verir.'},{key:'resourceOnEcho',value:.015,desc:'Yankı tetiklendiğinde kaynak kazanırsın.'},{key:'critAfterEcho',value:.015,desc:'Yankıdan sonraki saldırının kritik şansı yükselir.'}],
  combo:[{key:'comboDamage',value:.025,desc:'Farklı dalları art arda kullandığında kombo hasarın artar.'},{key:'resourceOnCombo',value:.015,desc:'Dal değiştirerek kombo kurduğunda kaynak kazanırsın.'},{key:'multiHitDamage',value:.012,desc:'Çok vuruşlu yeteneklerin ek hasar kazanır.'}],
  drain:[{key:'drainAmp',value:.03,desc:'Can çalma yeteneklerin daha fazla can geri kazandırır.'},{key:'lowHealthDamage',value:.02,desc:'Canın azaldıkça saldırıların güçlenir.'},{key:'resourceOnKill',value:.015,desc:'Düşman öldürdüğünde kaynak ve can kazanırsın.'}],
  stance:[{key:'damageReduction',value:.012,desc:'Duruştayken aldığın hasar azalır.'},{key:'counterDamage',value:.02,desc:'Karşı saldırıların daha ağır vurur.'},{key:'lowHealthGuard',value:.02,desc:'Canın kritik seviyeye indiğinde savunman artar.'}],
  companion:[{key:'companionDamage',value:.03,desc:'Yoldaş ve birlikte saldırı hasarın artar.'},{key:'resourceOnPet',value:.015,desc:'Yoldaşın vurduğunda kaynak kazanırsın.'},{key:'petHeal',value:.015,desc:'Yoldaş saldırıları küçük miktarda canını yeniler.'}],
  sacrifice:[{key:'hpCostReduction',value:.025,desc:'Can bedeli isteyen yetenekler daha az can harcar.'},{key:'bloodDamage',value:.025,desc:'Canını feda ettiğinde sonraki kan saldırın güçlenir.'},{key:'lowHealthDamage',value:.02,desc:'Canın azaldıkça kan saldırıların güçlenir.'}],
  execute:[{key:'executeThreshold',value:.02,desc:'İnfaz yeteneklerin daha yüksek can eşiğinde çalışır.'},{key:'executeDamage',value:.025,desc:'İnfaz vuruşların daha fazla hasar verir.'},{key:'killHeal',value:.02,desc:'İnfazla düşman öldürdüğünde can yenilersin.'}]
 };
 const PASSIVE_END={
  burn:['Köz Hafızası','Kor İştahı','Alev Sezgisi','Kül Odağı','Yanık Döngüsü','Kor Çeliği','Avcı Köz','Kül Zırhı','Ateş Mirası'],
  frost:['Kırağı Adımı','Buz Gözü','Donma İradesi','Kristal Kabuk','Kış Bedeni','Buz Akışı','Keskin Ayaz','Buz Delgisi','Sonsuz Kış'],
  storm:['Statik Sezgi','Gök Gözü','Yıldırım Adımı','Fırtına Akışı','İletken Uç','Şok İradesi','Gök Kritik','İlk Yıldırım','Fırtına Mirası'],
  poison:['Toksin Ustalığı','Kan Emici','Zehir Sezgisi','Damıtılmış Öz','Engerek Gözü','Avcı Zehri','Zayıf Nokta','İlk Doz','Veba Mirası'],
  bleed:['Derin Kesik','Kan İştahı','Kızıl Göz','Avcı İçgüdüsü','Savaş Nabzı','Kanın Direnci','Açık Damar','Delici Uç','Kızıl Beden'],
  trap:['Tetik Hassasiyeti','Sessiz Adım','Kapan Zırhı','Avcı Gözü','Keskin Yay','Hazırlık Nefesi','Orman Bedeni','Büyük Av','Delici Tuzak'],
  shadow:['Gölge Adımı','Gece Gözü','Kritik Sessizlik','İlk Darbe','Karanlık İrade','Gece İştahı','Sinsi Güç','Zayıf Nokta','Hayalet Mirası'],
  curse:['Lanet Ustalığı','Kara Güç','Mezar Zırhı','Çöküş İştahı','Ruh Sezgisi','Karanlık Akış','Kefaret Gözü','Son Hüküm','Lanet Mirası'],
  mark:['Keskin Nişan','Delici Uç','Kartal Gözü','İlk Atış','Avcı Gücü','Odak Akışı','Çevik Göz','Büyük Av','Yaralı Takibi'],
  rune:['Rün Okuması','Mühür Hassasiyeti','Rün Akışı','Element Gücü','Kritik Formül','Köz Hasadı','Delici Çizgi','Arkan Odak','Kadim Miras'],
  ward:['Çelik Omuz','Taş Gövde','Karşılık Refleksi','Dikenli Kabuk','Nöbet Yenilenmesi','Muhafız Akışı','Sancak Gücü','Son Direnç','Kale Mirası'],
  heal:['Şifacı Eli','Ruh Akışı','Yaşam Bedeni','Koruyucu Dua','Yenilenme','Simya Bilgisi','Can Bağı','İnanç Gözü','Kutsal Miras'],
  totem:['Ruh Akışı','Toprak Yenilenmesi','Şifalı Totem','Kök Kalkanı','Kadim Beden','Element Totemi','Ruhsal İrade','Ata Gücü','Totem Mirası'],
  echo:['Zihin Akışı','Kuvvetli Yankı','Keskin Hafıza','Element Rezonansı','İlk Kıvılcım','Delici Yankı','Büyü İradesi','Arkan Güç','Yıldız Mirası'],
  combo:['Keskin Ritim','Çift El','Hızlı Ayak','Kaçış Refleksi','Saldırı Akışı','Nefes Kontrolü','Kritik Dansı','Delici Seri','Usta Mirası'],
  drain:['Can İştahı','Kanın Gücü','Son Direnç','Öz Yenilenmesi','Karanlık Saldırı','Ruh Akışı','Avcı Gözü','İnfaz Sezgisi','Ölüm Mirası'],
  stance:['Çelik Duruş','Dikenli Gövde','Karşılık Refleksi','Sağlam Beden','Nöbet Yenilenmesi','Saldırı Duruşu','Son Direnç','Keskin Göz','Usta Mirası'],
  companion:['Sürü Ritmi','Yoldaş Gözü','Hızlı Pençe','Birlikte Saldırı','Avcı Adımı','Paylaşılan Nefes','Son Vuruş','İlk Av','Sürü Mirası'],
  sacrifice:['Son Çare','Kan Bağı','Acıdan Güç','Kızıl Yenilenme','Yaralı Gücü','Kurban Bedeni','Kan Zırhı','Öfke Gözü','Kızıl Miras'],
  execute:['Cellat Eşiği','Keskin Göz','Delici Hüküm','İlk Kan','Hüküm Gücü','Yara Hasadı','İrade Kıvılcımı','Kritik Hüküm','Son Miras']
 };
 const ICON_BY_ROLE={dot:'S_Fire01',guard:'S_Buff01',spread:'S_Fire03',consume:'S_Dagger03',resource:'S_Magic02',rally:'S_Holy02',execute:'S_Sword16',control:'S_Thunder01',ultimate:'S_Magic09',slowHit:'S_Ice01',dodge:'S_Wind02',aoeSlow:'S_Ice04',shatter:'S_Earth03',heal:'S_Holy02',ward:'S_Buff03',freeze:'S_Ice07',shock:'S_Thunder01',chain:'S_Thunder04',haste:'S_Wind01',break:'E_Metal05',poison:'S_Poison01',spreadPoison:'S_Poison04',drain:'S_Shadow03',trap:'S_Earth02',interrupt:'S_Buff06',line:'S_Sword08',blind:'S_Shadow03',spreadBlind:'S_Shadow07',shadowBurst:'S_Shadow10',focus:'S_Magic02',teamEvasion:'S_Wind04',weaken:'S_Shadow02',plague:'S_Poison08',teamWard:'S_Buff04',mark:'S_Bow01',spreadMark:'S_Bow05',consumeMark:'S_Bow09',rune:'S_Magic01',elementSwitch:'S_Magic04',detonate:'S_Fire05',shieldAlly:'S_Buff03',counter:'S_Sword17',healSelf:'S_Holy03',taunt:'S_Buff05',lastStand:'S_Buff14',selfRegen:'S_Holy02',cleanse:'S_Holy04',shieldHeal:'S_Holy06',groupHeal:'S_Holy08',lowHeal:'S_Holy03',bigHeal:'S_Holy10',totem:'S_Earth02',strike:'S_Sword01',aoe:'S_Sword05',consumeTotem:'S_Earth07',echoBurst:'S_Magic05',teamHaste:'S_Wind03',delayed:'S_Magic07',multi:'S_Dagger04',setup:'S_Buff02',comboBurst:'S_Sword20',stance:'S_Buff07',selfBuff:'S_Buff02',teamRally:'S_Holy03',debuff:'S_Shadow02',petStrike:'S_Bow02',petBoost:'S_Buff08',pairStrike:'S_Bow05',packAttack:'S_Bow09',petGuard:'S_Buff03',hunt:'S_Bow03',stun:'S_Thunder03',teamBuff:'S_Holy05',bloodPrice:'S_Dagger02',selfAmp:'S_Fire02',aoeBleed:'S_Dagger06',consumeHeal:'S_Dagger06',regen:'S_Holy07',bigRisk:'S_Fire08'};
 const FX_DESC={
  atkP:v=>'Saldırı gücün +%'+(v*100).toFixed(1)+' artar.',crit:v=>'Kritik şansın +'+v.toFixed(1)+' puan artar.',critd:v=>'Kritik hasarın +%'+v.toFixed(1)+' artar.',
  dot:v=>'Yanma, zehir ve kanama hasarın +%'+(v*100).toFixed(1)+' artar.',stCh:v=>'Durum etkilerini uygulama şansın +%'+(v*100).toFixed(1)+' artar.',
  mpT:v=>'Her tam turda kaynağının +%'+(v*100).toFixed(1)+' kadarını yenilersin.',life:v=>'Verdiğin hasarın %'+v.toFixed(1)+' kadarını canına dönüştürürsün.',
  defP:v=>'Savunman +%'+(v*100).toFixed(1)+' artar.',hpP:v=>'Maksimum canın +%'+(v*100).toFixed(1)+' artar.',mpP:v=>'Maksimum kaynak kapasiten +%'+(v*100).toFixed(1)+' artar.',
  pierce:v=>'Saldırıların rakip savunmasının +%'+(v*100).toFixed(1)+' kısmını deler.',eva:v=>'Kaçınma şansın +'+v.toFixed(1)+' puan artar.',
  spd:v=>'Hızın +'+v.toFixed(1)+' artar.',boss:v=>'Bosslara verdiğin hasar +%'+(v*100).toFixed(1)+' artar.',first:v=>'Savaşın ilk turunda hasarın +%'+(v*100).toFixed(1)+' artar.',
  low:v=>'Canın %35 altındayken hasarın +%'+(v*100).toFixed(1)+' artar.',regen:v=>'Her tam turda maksimum canının %'+(v*100).toFixed(1)+' kadarını yenilersin.',
  heal:v=>'Yaptığın iyileştirmeler +%'+(v*100).toFixed(1)+' artar.',thorns:v=>'Aldığın hasarın %'+(v*100).toFixed(1)+' kadarını saldırana yansıtırsın.',
  ctr:v=>'Darbe aldığında %'+(v*100).toFixed(1)+' şansla karşılık verirsin.',dbl:v=>'Normal saldırında ek vuruş ihtimalin +%'+(v*100).toFixed(1)+' artar.',
  kill:v=>'Düşman öldürdüğünde maksimum canının %'+(v*100).toFixed(1)+' kadarını yenilersin.',pot:v=>'İksirlerin etkisi +%'+(v*100).toFixed(1)+' artar.',
  exP:v=>'İnfaz yeteneklerinin can eşiği +%'+(v*100).toFixed(1)+' yükselir.',rageP:v=>'Öfke kazanımın +%'+(v*100).toFixed(1)+' artar.'
 };
 function modeStatus(mode,el){
  if(mode==='rune'){return el==='fire'?'burn':el==='ice'?'slow':el==='thun'?'stun':el==='dark'?'blind':el==='earth'?'defdn':'slow'}
  if(mode==='ward'||mode==='heal'||mode==='totem'||mode==='echo'||mode==='companion')return 'slow';
  return MODE_STATUS[mode]||'slow';
 }
 function applyStatus(mode,el,chance=.68,turns=3){
  const st=modeStatus(mode,el);
  if(mode==='frost')return [['slow',chance,turns],['freeze',.14,1]];
  if(mode==='storm')return [[st,chance,turns],['stun',.12,1]];
  if(mode==='trap')return [['slow',chance,turns]];
  if(mode==='curse')return [['atkdn',chance,turns],['defdn',.42,turns]];
  if(mode==='ward'||mode==='heal'||mode==='totem'||mode==='echo'||mode==='companion')return [['slow',.32,2]];
  return [[st,chance,turns]];
 }
 function resetCombatFields(s){
  for(const k of ['pow','heal','revive','buff','st','hits','rand','drain','det','bonus','exec','pierce','mpgain','cure','call','charge','cd','critB','heal2','tgt'])
   if(k in s)delete s[k];
  s.tgt='one';s.pow=0;s.el=s.el||'phys';
 }
 function roleSuffix(role){return ROLE_END[role]||'Darbəsi'}
 function makeSpec(cls,path,mode,role,old){
  const el=old.el||'phys',s=Object.assign({},old);
  resetCombatFields(s);s.el=el;s._pic=ICON_BY_ROLE[role]||MODE_ICON[mode]||'S_Magic01';delete s.cx;s._pathMeta={cls,path,mode,role,el};
  const status=modeStatus(mode,el),label=STATUS_NAME[status]||MODE_SKILL_LABEL[mode]||'etki';
  const set=(t,p)=>{s.tgt=t;if(p!==undefined)s.pow=p};
  const st=(k,ch=.68,d=3)=>{s.st=[[k,ch,d]]};
  switch(role){
   case 'dot':case 'bleed':case 'poison':case 'trap':case 'blind':case 'shock':case 'strike':case 'slowHit':case 'cleaveBleed':case 'leech':
    set('one',role==='strike'?1.12:role==='slowHit'?1.0:.82);
    if(role==='dot'||role==='bleed'||role==='poison'||role==='cleaveBleed')st(role==='cleaveBleed'?'bleed':status,.72,4);
    if(role==='cleaveBleed'){s.tgt='all';s.pow=.48}
    if(role==='leech'){s.pow=.86;s.drain=1}
    if(role==='trap'){st('slow',.82,3);s._pathMeta.applyState='trap'}
    if(role==='blind')st('blind',.68,2);
    if(role==='shock')st('stun',.22,1);
    if(role==='slowHit')st('slow',.78,3);
    if(role==='strike'&&mode==='bleed')st('bleed',.36,2);
    if(role==='strike'&&mode==='echo')st('defdn',.32,2);
    if(role==='strike'&&mode==='combo')st('bleed',.3,2);
    if(role==='strike'&&mode==='stance')st('defdn',.32,2);
    if(role==='chain')st('slow',.38,2);
    break;
   case 'guard':set('self');s.buff=[['defup',3],['shield',2]];break;
   case 'spread':case 'spreadPoison':case 'spreadBlind':case 'spreadMark':case 'aoeSlow':case 'aoeTrap':case 'plague':case 'aoeBleed':case 'packAttack':
    set('all',.52);st(role==='spreadBlind'?'blind':role==='aoeTrap'||role==='aoeSlow'?'slow':role==='plague'?'poison':role==='aoeBleed'||role==='packAttack'?'bleed':status,.46,3);
    if(role==='spreadMark')st('defdn',.42,3);
    if(role==='aoeTrap')s._pathMeta.applyState='trap';
    break;
   case 'consume':case 'consumeMark':case 'consumeTotem':case 'detonate':case 'shatter':case 'trigger':case 'harvest':case 'consumeHeal':case 'shadowBurst':case 'echoBurst':case 'comboBurst':
    set('one',1.42);s.det=[role==='consumeMark'?'defdn':role==='consumeHeal'||role==='harvest'?'bleed':role==='shadowBurst'?'blind':role==='shatter'?'slow':role==='consumeTotem'?'slow':status,.28];
    if(role==='consumeHeal'||role==='harvest'||mode==='drain')s.drain=1;
    s._pathMeta.consumeState=mode;
    break;
   case 'resource':set('self');s.mpgain=.18;s.buff=[['focus',2]];break;
   case 'rally':case 'teamBuff':case 'teamRally':set('allies');s.buff=[['atkup',2],['defup',1]];break;
   case 'teamWard':set('allies');s.buff=[['shield',2],['defup',2]];break;
   case 'execute':set('one',1.55);s.exec=.30;s.critB=12;s.bonus=[status,1.22];break;
   case 'control':case 'freeze':case 'stun':set('one',.62);s.st=role==='freeze'?[['slow',.8,3],['freeze',.18,1]]:[['stun',.24,1],['slow',.4,2]];break;
   case 'slowHit':break;
   case 'dodge':set('self');s.buff=[['evade',3],['haste',1]];break;
   case 'aoe':case 'chain':case 'line':case 'ultimate':case 'ultimateFire':case 'ultimateFrost':case 'ultimateStorm':case 'ultimatePoison':
    set(role==='line'?'line':'all',role==='ultimate'||role.startsWith('ultimate')?1.65:role==='chain'?.48:role==='line'?.68:.62);
    if(role==='chain'){s.hits=2;s.rand=1;st('slow',.38,2)}
    if(role==='line')s.pierce=.28;
    if(role==='ultimate'||role.startsWith('ultimate')){st(status,.58,3);s.cd=3;s.cost=Math.round((s.cost||15)*1.3)}
    break;
   case 'heal':set('ally');s.heal=.82;s.buff=[['regen',2]];break;
   case 'selfRegen':case 'regen':set('self');s.buff=[['regen',4],['defup',1]];break;
   case 'ward':case 'teamWard':case 'shieldAlly':case 'petGuard':set('allies');s.buff=[['shield',2],['defup',2]];break;
   case 'haste':case 'teamHaste':case 'petBoost':set(role==='teamHaste'||role==='petBoost'?'allies':'self');s.buff=[['haste',2],['atkup',1]];break;
   case 'delayed':set('self');s.buff=[['focus',2]];s._pathMeta.echoNext=1;break;
   case 'cleanse':set('ally');s.heal=.48;s.cure=1;break;
   case 'shieldHeal':set('ally');s.heal=.55;s.buff=[['shield',2]];break;
   case 'groupHeal':set('allies');s.heal=.46;s.buff=[['regen',2]];break;
   case 'lowHeal':set('ally');s.heal=1.24;s.cure=1;break;
   case 'bigHeal':set('allies');s.heal=.82;s.cure=1;s.buff=[['regen',3],['defup',1]];s.cd=3;break;
   case 'slowHit':set('one',.88);st('slow',.78,3);break;
   case 'shock':set('one',1.0);st('stun',.2,1);break;
   case 'weaken':case 'debuff':set(role==='debuff'?'all':'one',role==='debuff'?.4:.62);s.st=[['atkdn',.68,3],['defdn',.38,3]];break;
   case 'break':set('one',1.02);s.pierce=.32;st('defdn',.68,3);break;
   case 'mark':set('one',.58);st('defdn',.48,3);s._pathMeta.applyState='mark';break;
   case 'rune':set('one',.78);st(status,.7,3);s._pathMeta.applyState='rune';break;
   case 'elementSwitch':set('self');s.buff=[['focus',2],['atkup',1]];s._pathMeta.elementSwitch=1;break;
   case 'delayed':set('self');s.buff=[['focus',2]];s._pathMeta.echoNext=1;break;
   case 'totem':set('allies');s.buff=[['regen',3],['defup',1]];s._pathMeta.applyState='totem';break;
   case 'interrupt':set('one',.72);st('slow',.5,2);s._pathMeta.interrupt=1;break;
   case 'counter':set('self');s.buff=[['shield',2],['defup',2]];s._pathMeta.counter=1;break;
   case 'healSelf':set('self');s.heal=.62;s.buff=[['regen',2]];break;
   case 'taunt':set('self');s.buff=[['taunt',3],['defup',2]];break;
   case 'lastStand':set('self');s.buff=[['taunt',3],['shield',3],['regen',3],['defup',2]];s.cd=4;break;
   case 'focus':set('self');s.buff=[['critup',2],['focus',2]];break;
   case 'teamEvasion':set('allies');s.buff=[['evade',2],['haste',1]];break;
   case 'selfBuff':case 'setup':case 'stance':set('self');s.buff=[['atkup',2],['defup',1]];break;
   case 'multi':set('one',.44);s.hits=3;break;
   case 'drain':set('one',.9);s.drain=1;break;
   case 'aoeDrain':set('all',.42);s.drain=1;break;
   case 'petStrike':case 'pairStrike':set('one',.88);s._pathMeta.petStrike=role;break;
   case 'harvest':set('one',1.35);s.det=['bleed',.3];s.drain=1;break;
   case 'leech':set('one',.86);s.drain=1;break;
   case 'petBoost':set('allies');s.buff=[['atkup',2],['haste',1]];break;
   case 'hunt':set('one',.7);st('defdn',.7,3);s._pathMeta.applyState='mark';break;
   case 'stun':set('one',.62);st('stun',.26,1);break;
   case 'bloodPrice':set('one',1.02);s.drain=1;s._pathMeta.hpCost=.035;break;
   case 'selfAmp':set('self');s.buff=[['atkup',3],['critup',2]];s._pathMeta.hpCost=.045;break;
   case 'bigRisk':set('all',1.05);s.drain=1;s._pathMeta.hpCost=.075;st('bleed',.35,2);break;
   case 'counter':set('self');s.buff=[['shield',2],['defup',2]];s._pathMeta.counter=1;break;
   case 'elementSwitch':set('self');s.buff=[['focus',2],['atkup',1]];s._pathMeta.elementSwitch=1;break;
   default:set('one',.95);break;
  }
  if((mode==='drain'||mode==='bleed'||mode==='sacrifice')&&['dot','bleed','strike','execute'].includes(role))s.drain=1;
  s._pathMeta.status=modeStatus(mode,el);
  return s;
 }
 function specDescription(mode,role,s,el){
  const e=ELEMENT_NAME[el]||'element',st=STATUS_NAME[(s.st&&s.st[0]&&s.st[0][0])||modeStatus(mode,el)]||MODE_SKILL_LABEL[mode]||'etki';
  const turns=(s.st&&s.st[0]&&s.st[0][2])||3,chance=Math.round(((s.st&&s.st[0]&&s.st[0][1])||.65)*100);
  const hit=s.tgt==='all'?'Tüm düşmanlara':s.tgt==='allies'?'Tüm müttefiklere':s.tgt==='self'?'Kendine':s.tgt==='ally'?'Bir müttefiğe':s.tgt==='line'?'Aynı hizada duran hedeflere':'Tek hedefe';
  const D={
   dot:hit+' '+e+' hasarı verir; %'+chance+' şansla '+turns+' tur '+st+' uygular.',
   bleed:'Tek hedefe kesik indirir; %'+chance+' şansla 4 tur kanama başlatır.',
   poison:'Tek hedefi zehirler; zehir her tur sonunda canını azaltır.',
   trap:'Hedefi yavaşlatır ve kapan işareti bırakır; sonraki tuzak hamlesi bu işareti tüketir.',
   blind:'Hedefe karanlık hasar verir; %68 şansla 2 tur kör eder.',
   shock:'Şimşek hasarı verir; düşük ihtimalle hedefin tam turunu iptal eder.',
   strike:hit+' '+e+' hasarı verir; ek durum etkisi olmadan doğrudan vuruş yapar.',
   slowHit:'Buz darbesi verir ve hedefin hızını 3 tur düşürür.',
   guard:'3 tur savunmanı yükseltir ve gelen hasarı azaltan kalkan kazandırır.',
   spread:'Tüm düşmanlara alan hasarı verir; her hedef için durum etkisi ayrı hesaplanır.',
   spreadPoison:'Tüm rakiplere zehir yayar; her düşman zehir hasarını kendi turunda alır.',
   spreadBlind:'Karanlık dalga tüm düşmanların isabetini düşürür.',
   spreadMark:'Tüm düşmanların savunmasını 3 tur zayıflatır.',
   aoeSlow:'Tüm düşmanların hızını düşürür; takip saldırıları için alan açar.',
   aoeTrap:'Düşman grubuna kapan kurar; yavaşlayan hedeflere tuzak kombosu uygulanabilir.',
   plague:'Tüm düşmanlara zehir yayar; zehirli hedefler sonraki vuruşlarda daha kolay düşer.',
   aoeBleed:'Tüm düşmanları kanatır; kanama sürerken hasat yetenekleri güçlenir.',
   packAttack:'Tüm düşmanlara sürü saldırısı yapar ve kanama bırakır.',
   consume:'Hedefteki '+st+' etkisini tüketir; kalan süre uzunsa patlama hasarı artar.',
   consumeMark:'İşaretli hedefin savunma açığını tüketir ve güçlü tek vuruş indirir.',
   consumeTotem:'Totem yükünü boşaltır; hedefteki yenilenme etkisini ek hasara çevirir.',
   detonate:'Hedefte biriken '+st+' etkisini patlatır; etki süresi hasarı büyütür.',
   shatter:'Yavaşlayan hedefin buz bağını kırar; donma/yavaşlama varsa ek hasar verir.',
   trigger:'Kurulu kapanı tetikler; hedefin hareketini kesip ek hasar uygular.',
   harvest:'Kanayan hedeften can çalar; kanama süresi hasat gücünü artırır.',
   consumeHeal:'Kanama etkisini hasada çevirir ve verdiği hasarın bir kısmını canına aktarır.',
   shadowBurst:'Kör hedefteki karanlık izi patlatır; işaret yoksa normal hasar verir.',
   echoBurst:'Önceden biriktirilen yankıyı patlatır; sonraki büyü için boşluk açar.',
   comboBurst:'Kombo yükünü tüketir; önceki hamle farklı daldansa vuruş daha güçlü olur.',
   resource:'Kaynağının %18 kadarını yeniler ve bir sonraki saldırı için odak hazırlar.',
   rally:'Takımın 2 tur saldırı gücü, 1 tur savunma kazanır.',
   teamBuff:'Takımın saldırı gücünü 2 tur artırır; can bedeli ödemeden destek verir.',
   teamRally:'Takımın saldırı gücünü 2 tur artırır ve bir sonraki kombo için kaynak akışı sağlar.',
   execute:'Hedefin canı %30 altındaysa hasar iki katına çıkar; kritik ihtimali de artar.',
   control:'Hedefi yavaşlatır ve sersemletme şansı yaratır; bosslarda kontrol direnci uygulanır.',
   freeze:'Hedefi yavaşlatır; düşük ihtimalle 1 tam tur dondurur.',
   stun:'Hedefe ağır darbe indirir; sersemletme ihtimali bosslarda düşer.',
   dodge:'3 tur kaçınma ve kısa süreli hız kazanırsın.',
   heal:'Bir müttefiği iyileştirir ve 2 tur yenilenme sağlar.',
   ward:'Takımın 2 tur kalkan ve savunma kazanır.',
   shieldAlly:'Tüm takım 2 tur kalkan kazanır; ön safta alınan hasarı hafifletir.',
   haste:'Saldırı ve hızını 2 tur artırırsın.',
   teamHaste:'Tüm takım 2 tur hız, 1 tur saldırı gücü kazanır.',
   cleanse:'Bir müttefiği iyileştirir ve sersemletme, zehir gibi kötü etkileri temizler.',
   shieldHeal:'Bir müttefiği iyileştirir ve 2 tur kalkanla korur.',
   groupHeal:'Takımın tamamını iyileştirir; 2 tur yenilenme başlatır.',
   lowHeal:'Bir müttefiğin canını güçlü biçimde doldurur ve kötü etkileri temizler.',
   bigHeal:'Tüm takımı iyileştirir, kötü etkileri temizler ve 3 tur yenilenme verir.',
   totem:'Takımın 3 tur yenilenme ve savunma kazanır; totem alanı destek döngüsünü sürdürür.',
   aoe:'Tüm düşmanlara alan hasarı verir.',
   chain:'Şimşek iki kez sıçrar; her vuruş yaşayan düşmanlara dağılır.',
   ultimate:'Tüm düşmanlara yüksek alan hasarı verir ve 3 tur '+st+' uygular.',
   ultimateFire:'Tüm düşmanlara alev hasarı verir; 3 tur yanma bırakır.',
   ultimateFrost:'Tüm düşmanları buzla vurur; yavaşlatır ve dondurma şansı taşır.',
   ultimateStorm:'Şimşek tüm hedeflere yayılır; sersemletme şansı düşük tutulur.',
   ultimatePoison:'Tüm düşmanlara zehir bulaştırır; uzun savaşta toplam hasarı büyür.',
   break:'Tek hedefe zırh delen darbe indirir; savunmasını 3 tur azaltır.',
   interrupt:'Güç toplayan düşmanın hazırlığını keser; diğer hedeflerde yavaşlatma uygular.',
   line:'Aynı hizada duran düşmanları delen bir mızrak hattı oluşturur.',
   weaken:'Hedefin saldırı ve savunmasını 3 tur düşürür.',
   mark:'Hedefi işaretler ve savunmasını 3 tur azaltır; takip saldırısı işareti kullanabilir.',
   rune:'Üç tur süren element mührü bırakır; Rün Patlaması bu mührü tüketip ek hasar verir.',
   elementSwitch:'Bir sonraki element saldırının gücünü hazırlar; kaynak kaybetmeden element değiştirirsin.',
   counter:'Kendine kalkan ve savunma verir; sıradaki darbeye karşılık hazırlarsın.',
   healSelf:'Kendini iyileştirir ve 2 tur yenilenme başlatırsın.',
   taunt:'Düşmanların hedefini kendine çekersin; savunman da güçlenir.',
   lastStand:'3 tur kışkırtma, kalkan ve yenilenme kazanırsın; tekrar kullanımı bekleme süresi ister.',
   selfRegen:'4 tur yenilenme kazanır ve savunmanı hafifçe yükseltirsin.',
   focus:'Kritik ve odak kazanırsın; sonraki saldırın odak yüklerini tüketir.',
   teamEvasion:'Takımın 2 tur kaçınma, 1 tur hız kazanır.',
   selfBuff:'Saldırı gücü ve savunmanı 2 tur artırırsın.',
   setup:'Saldırı ve savunma düzenini kurarsın; sonraki hamlelerin daha güvenli olur.',
   multi:'Tek hedefe üç hızlı vuruş yapar; her vuruş ayrı isabet kontrolünden geçer.',
   drain:'Tek hedefe karanlık darbe indirir; verdiğin hasarın %40 kadarını canına çevirirsin.',
   aoeDrain:'Tüm düşmanlardan düşük miktarda can emer; kalabalığa karşı verimlidir.',
   leech:'Tek hedefe karanlık darbe indirir; verdiğin hasarın %40 kadarını canına çevirirsin.',
   harvest:'Kanama etkisini tüketir; kalan süre uzunsa hasat hasarı artar ve can kazanırsın.',
   delayed:'Yankı hazırlar; sonraki saldırın hasarının %20 kadarını ikinci bir darbe olarak tekrarlar.',
   petStrike:'Yoldaşın aynı hedefe ek vuruş yapar; yoldaşın yoksa küçük bir ruh yankısı vurur.',
   pairStrike:'Sen ve en güçlü müttefikin aynı hedefe vurursunuz.',
   hunt:'Av işareti bırakır; takip saldırıları işaretli hedefin savunmasını daha kolay aşar.',
   bloodPrice:'Canının %3.5 kadarını ödeyerek kanlı darbe indirirsin; hasarın bir kısmı geri döner.',
   selfAmp:'Canının %4.5 kadarını harcayıp saldırı ve kritik gücünü yükseltirsin.',
   bigRisk:'Canının %7.5 kadarını feda ederek tüm düşmanlara ağır kan saldırısı yaparsın.',
   petBoost:'Yoldaşların ve müttefiklerin saldırı gücü ile hız kazanır.',
   petGuard:'Takım kalkan ve savunma kazanır; saldırı değil koruma hamlesidir.',
   pairStrike:'En güçlü müttefikin aynı hedefe ek hasar verir.',
   hunt:'Yaralı hedefin savunmasını açar; sonraki infaz hamlesi güçlenir.',
   stance:'Dövüş duruşuna geçersin; 2 tur saldırı gücü ve savunma kazanırsın.',
   cleaveBleed:'Tüm düşmanlara kanlı savuruş yapar ve 4 tur kanama bırakır.',
   leech:'Tek hedefe karanlık darbe indirir; verdiğin hasarın %40 kadarını canına çevirirsin.',
   aoeTrap:'Tüm düşmanların hızını düşürür ve 3 tur kapan izi bırakır.',
   trigger:'Kurulu kapanı tetikler; yavaşlayan hedefe ek hasar verir.',
   delayed:'Yankı hazırlar; sonraki saldırının hasarının %20 kadarını ikinci darbe olarak tekrarlar.',
   aoeDrain:'Tüm düşmanlara karanlık hasar verir; verdiğin hasarın %40 kadarını canına çevirirsin.',
   slowHit:'Buz darbesi verir ve hedefin hızını 3 tur düşürür.',
   aoeSlow:'Tüm düşmanların hızını 3 tur azaltır; sıradaki takım hamlelerine alan açar.',
   dodge:'3 tur kaçınma kazanır ve sıradaki saldırının isabetini kolaylaştıracak hız alırsın.',
   shatter:'Yavaşlayan hedefin buz bağını kırar; ek buz hasarı verir.',
   spreadPoison:'Tüm düşmanlara zehir bulaştırır; her hedef zehir hasarını kendi turunda alır.',
   spreadBlind:'Karanlık sis tüm düşmanların isabetini 2 tur düşürür.',
   spreadMark:'Tüm düşmanların savunmasını 3 tur azaltır; takımın ortak hedefini hazırlar.',
   consumeMark:'İşaretli hedefin savunma açığını tüketir ve güçlü tek vuruş indirir.',
   elementSwitch:'Bir sonraki element saldırın ateşten buza, buzdan şimşeğe geçer; 2 odak yükü kazanırsın.',
   detonate:'Hedefte biriken yavaşlama etkisini patlatır; kalan süre hasarı büyütür.',
   shieldAlly:'Tüm takım 2 tur kalkan ve savunma kazanır.',
   healSelf:'Kendini iyileştirir ve 2 tur yenilenme başlatırsın.',
   taunt:'Düşmanları üzerine çekersin; 3 tur savunman yükselir.',
   lastStand:'3 tur kışkırtma, güçlü kalkan ve yenilenme kazanırsın; yeniden kullanımı 4 tur bekler.',
   selfRegen:'4 tur yenilenme kazanırsın; her tam turun sonunda canın toparlanır.',
   cleanse:'Bir müttefiği iyileştirir ve zehir, yanma, sersemletme gibi kötü etkileri temizler.',
   shieldHeal:'Bir müttefiği iyileştirir ve 2 tur kalkanla korur.',
   groupHeal:'Takımın tamamını iyileştirir ve 2 tur yenilenme başlatır.',
   lowHeal:'Canı azalan müttefiği güçlü biçimde iyileştirir ve bir kötü etkiyi temizler.',
   bigHeal:'Tüm takımı iyileştirir, kötü etkileri temizler ve 3 tur yenilenme verir.',
   consumeTotem:'Totem desteğini boşaltır; hedefin yavaşlamasını ek hasara çevirir.',
   echoBurst:'Önceden hazırlanan yankıyı patlatır; tek hedefe ek büyü hasarı verir.',
   teamHaste:'Tüm takım 2 tur hız, 1 tur saldırı gücü kazanır.',
   multi:'Tek hedefe üç hızlı vuruş yapar; her vuruş ayrı isabet kontrolünden geçer.',
   setup:'Saldırı ve savunma düzeni kurarsın; 2 tur iki yönde de güçlenirsin.',
   comboBurst:'Kombo yükünü tüketir; farklı dallardan gelen hamlelerle daha güçlü vurur.',
   selfBuff:'Saldırı gücü ve savunmanı 2 tur artırırsın.',
   teamRally:'Takımın 2 tur saldırı gücü kazanır; ortak hücum için ritim kurarsın.',
   debuff:'Tüm düşmanların saldırı gücünü 3 tur azaltır.',
   petStrike:'Yoldaşın hedefe ek vuruş yapar; yoldaş yoksa küçük bir ruh yankısı vurur.',
   petBoost:'Tüm müttefiklerin saldırı gücü ve hızı artar.',
   pairStrike:'Sen ve en güçlü müttefikin aynı hedefe eş zamanlı vurursunuz.',
   packAttack:'Tüm düşmanlara sürü saldırısı yapar ve 3 tur kanama bırakır.',
   petGuard:'Yoldaşların ve takımın 2 tur kalkan ile savunma kazanır.',
   stun:'Hedefe ağır darbe indirir; sersemletme ihtimali bosslarda daha düşüktür.',
   bloodPrice:'Canının %3.5 kadarını ödeyerek kanlı darbe indirirsin; verdiğin hasarın %40 kadarını geri kazanırsın.',
   selfAmp:'Canının %4.5 kadarını harcayıp 3 tur saldırı gücü ve kritik şansı kazanırsın.',
   aoeBleed:'Tüm düşmanları kanatır; 3 tur süren yara sonraki hasat saldırılarını besler.',
   consumeHeal:'Kanama etkisini hasada çevirir; verdiğin hasarın %40 kadarını canına aktarır.',
   regen:'4 tur yenilenme kazanırsın; kan bedelini ödeyerek hayatta kalmanı sağlar.',
   bigRisk:'Canının %7.5 kadarını feda ederek tüm düşmanlara ağır kan saldırısı yaparsın.'
  };
  return D[role]||D.strike;
 }
 function roleIcon(mode,role){return ICON_BY_ROLE[role]||MODE_ICON[mode]||'S_Magic01'}
 function copyFx(fx){
  const o={};for(const k in fx){if(k==='el')o.el=Object.assign({},fx.el);else o[k]=fx[k]}return o;
 }
 function addFx(a,b){
  for(const k in b){if(k==='el'){a.el=a.el||{};for(const e in b.el)a.el[e]=(a.el[e]||0)+b.el[e]}else a[k]=(a[k]||0)+b[k]}return a;
 }
 function passiveFx(mode,index,el,cls){
  let k=PASSIVE_ORDER[mode]||PASSIVE_ORDER.combo;
  let stat=k[index]||'atkP',v=FX_VAL[stat]||.01,fx={};
  if(stat==='el'){fx.el={[el]:.025};}
  else fx[stat]=v;
  // Each class keeps a characteristic bias without turning every node into raw damage.
  const bias={
   mage:{el:.004,mpT:.004,critd:1.2},ranger:{crit:.35,pierce:.004,eva:.35},rogue:{life:.35,crit:.35,dot:.01},
   cleric:{heal:.008,mpT:.004,defP:.004},lancer:{pierce:.005,defP:.004,ctr:.006},druid:{regen:.003,heal:.008,el:.004},
   monk:{dbl:.006,spd:.25,eva:.25},bloodknight:{life:.45,dot:.012,regen:.003},shaman:{heal:.008,mpT:.004,defP:.004}
  }[cls]||{};
  if(index===0&&bias[stat]){
   if(stat==='el'){fx.el[el]+=bias[stat]}else fx[stat]=(fx[stat]||0)+bias[stat];
  }
  const ixMap={1:0,4:1,7:2},trait=PASSIVE_TRAITS[mode]&&PASSIVE_TRAITS[mode][ixMap[index]];
  return {stat,fx,trait:trait?Object.assign({},trait):null};
 }
 function passiveDesc(stat,fx){
  if(stat==='el'){const e=Object.keys(fx.el||{})[0]||'phys';return (ELEMENT_NAME[e]||'Element')+' hasarın +%'+((fx.el||{})[e]*100).toFixed(1)+' artar.'}
  return (FX_DESC[stat]||(()=> 'Bu dalın özel etkilerinin gücünü artırır.'))(fx[stat]||0);
 }
 function passiveCpass(mode,index){
  const keys={burn:'elemental',frost:'control',storm:'elemental',poison:'statusChance',bleed:'signature',trap:'statusChance',shadow:'crossCombo',curse:'duration',mark:'skillPower',rune:'elemental',ward:'control',heal:'healing',totem:'resourceFlow',echo:'crossCombo',combo:'crossCombo',drain:'signature',stance:'control',companion:'crossCombo',sacrifice:'healing',execute:'skillPower'};
  const k=keys[mode]||'skillPower';return {key:k,value:index%3===0?.012:index%3===1?.015:.018};
 }
 const _recalc=recalc;
 function pathStats(p){
  const out={};if(!p||!p.tal)return out;
  for(const B of T9[p.cls]||[])for(const N of B.nodes||[]){
   const rank=Math.min(N.max||1,p.tal[N.id]||0);if(rank<=0||!N._reforgeFx)continue;
   for(let i=0;i<rank;i++)addFx(out,N._reforgeFx);
  }
  return out;
 }
 function pathTraitTotal(u,key,state){
  if(!u)return 0;
  const p=u.ref||u,cls=p.cls||u.cls,tal=u.tal||p.tal||{};
  let total=0;
  for(const B of T9[cls]||[])for(const N of B.nodes||[]){
   const tr=N._reforgeTrait;if(!tr||tr.key!==key||(state&&tr.state!==state&&tr.state!=='*'))continue;
   total+=Math.min(N.max||1,tal[N.id]||0)*tr.value;
  }
  const cap=key==='statusDuration'||key==='totemDuration'?3:.45;return Math.min(cap,total);
 }
 function pathTraitEntries(u,key){
  if(!u)return [];
  const p=u.ref||u,cls=p.cls||u.cls,tal=u.tal||p.tal||{},out=[];
  for(const B of T9[cls]||[])for(const N of B.nodes||[]){
   const tr=N._reforgeTrait;if(!tr||tr.key!==key)continue;
   const rank=Math.min(N.max||1,tal[N.id]||0);if(rank>0)out.push({state:tr.state,value:tr.value*rank,node:N});
  }
  return out;
 }
 function mergePv(base,extra){
  const out=Object.assign({},base||{});
  for(const k in extra||{}){
   if(k==='el'){out.el=Object.assign({},out.el||{});for(const e in extra.el)out.el[e]=(out.el[e]||0)+extra.el[e]}
   else out[k]=(out[k]||0)+extra[k];
  }
  return out;
 }
 recalc=function(p){
  const r=_recalc.apply(this,arguments);if(!p||!p.cls)return r;
  const fx=pathStats(p);p.pv=mergePv(p.pv,fx);
  if(fx.atkP)p.atk=Math.round(p.atk*(1+fx.atkP));
  if(fx.defP)p.def=Math.round(p.def*(1+fx.defP));
  if(fx.hpP){const ratio=p.hp/(p.maxHp||1);p.maxHp=Math.round(p.maxHp*(1+fx.hpP));p.hp=Math.min(p.maxHp,Math.round(p.maxHp*ratio))}
  if(fx.mpP){const ratio=p.mp/(p.maxMp||1);p.maxMp=Math.round(p.maxMp*(1+fx.mpP));p.mp=Math.min(p.maxMp,Math.round(p.maxMp*ratio))}
  if(fx.crit)p.crit+=fx.crit;if(fx.critd)p.critd+=fx.critd;if(fx.spd)p.spd+=fx.spd;if(fx.eva)p.eva+=fx.eva;
  if(fx.life)p.life=(p.life||0)+fx.life;
  return r;
 };
 // The nine generated branches are rebuilt with mixed jobs, not a nine-step element-detonation ladder.
 for(const cls of CLASSES){
  const branches=T9[cls]||[];
  for(const B of branches){
   const path=B.k,modeNode=(B.nodes||[]).find(n=>n.act&&SKX[n.act]&&SKX[n.act]._pathMeta);
   const first=(B.nodes||[]).find(n=>n.act&&SKX[n.act]&&SKX[n.act].cx);
   const sample=(B.nodes||[]).find(n=>n.act&&SKX[n.act]&&SKX[n.act].cx);
   const mode=sample&&SKX[sample.act].cx&&SKX[sample.act].cx.mode;
   if(!PREFIX[cls]||!PREFIX[cls][path]||!mode||!ROLE_SEQ[mode])continue;
   const prefix=PREFIX[cls][path],roles=ROLE_SEQ[mode],nodes=(B.nodes||[]);
   B.d=(B.d||'')+' Her dalda saldırı, savunma, kaynak ve bitiriş seçenekleri bulunur.';
   for(const N of nodes){
    if(N.act&&SKX[N.act]){
     const s=SKX[N.act],m=N.tier!==undefined?N.tier:(Number(String(N.act).split('_').pop())||0),i=cl(m,0,8),role=roles[i]||'strike';
     const updated=makeSpec(cls,path,mode,role,s);
     updated.n=prefix+' '+roleSuffix(role);updated.lv=s.lv;updated.id=s.id;updated.cls=cls;updated.group='base';
     updated.d=specDescription(mode,role,updated,updated.el);
     updated._pathMeta.prefix=prefix;
     Object.assign(s,updated);N.n=s.n;N.d=s.d;N.lv=s.lv;N.big=i===8;
    }else if(N.kind==='pas'){
     const ix=N.tier!==undefined?cl(N.tier,0,8):0,profile=passiveFx(mode,ix,sample&&SKX[sample.act]?SKX[sample.act].el:'phys',cls);
     const suffix=(PASSIVE_END[mode]||PASSIVE_END.combo)[ix]||'Ustalığı';
     N.n=prefix+' '+suffix;N._reforgeFx=profile.fx;N.fx=copyFx(profile.fx);N._reforgeTrait=profile.trait;N.max=3;N.rune=mode;
     N.d=passiveDesc(profile.stat,profile.fx)+(profile.trait?' '+profile.trait.desc:'');
     N.cpass=null;
    }
   }
  }
 }
 // Rebuild all nine custom branches' passives after their per-rank traits are installed.
 // Add a concise live rank preview; do not make players read a paragraph to understand a node.
 const _detail=t9Detail;
 t9Detail=function(p,N,B){
  const savedCpass=N&&N.cpass;if(N&&N._reforgeFx)N.cpass=null;
  let h=_detail.apply(this,arguments);if(N&&N._reforgeFx)N.cpass=savedCpass;
  if(!N||!N._reforgeFx||!p)return h;
  const rank=(p.tal||{})[N.id]||0,next=Math.min(N.max,rank+1),stat=Object.keys(N._reforgeFx)[0];
  const show=(fx)=>{
   if(fx.el){const e=Object.keys(fx.el)[0];return (ELEMENT_NAME[e]||'Element')+' +%'+((fx.el[e]||0)*100).toFixed(1)}
   const v=fx[stat]||0;
   if(['crit','critd','spd','eva'].includes(stat))return '+'+v.toFixed(1)+(stat==='crit'||stat==='eva'?' puan':'');
   return '+'+(v*100).toFixed(1)+'%';
  };
  const scaled=(r)=>Object.fromEntries(Object.entries(N._reforgeFx).map(([k,v])=>[k,typeof v==='number'?v*r:v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([a,b])=>[a,b*r])):v]));
  const extra='<p class="mt">Şu an: '+(rank?show(scaled(rank)):'0')+'<br>Sonraki kademe: '+(rank>=N.max?'Maksimum kademede':show(scaled(next)))+'</p>';
  let traitNote='';
  if(N._reforgeTrait){
   const tr=N._reforgeTrait,fmt=r=>{
    const v=tr.value*r;
    return tr.key==='statusDuration'||tr.key==='totemDuration'?'+'+Math.floor(v+.5)+' tur':'+'+(v*100).toFixed(1)+'%';
   };
   traitNote='<p class="mt"><b>Özel pasif:</b> '+tr.desc+'<br>Şu an: '+fmt(rank)+' · Sonraki kademe: '+(rank>=N.max?'Maksimum':fmt(next))+'</p>';
  }
  const at=h.lastIndexOf('</div>');return at>=0?h.slice(0,at)+extra+traitNote+h.slice(at):h+extra+traitNote;
 };
 // Existing skills with placeholder-sized descriptions receive a concise, mechanic-aware explanation.
 function improveDescription(s){
  if(!s||!s.d)return;
  const original=String(s.d).trim();
  if(original.length>68)return;
  const element=ELEMENT_NAME[s.el]||'fiziksel';
  const target=s.tgt==='all'?'Tüm düşmanlara':s.tgt==='allies'?'Tüm takıma':s.tgt==='self'?'Kendine':s.tgt==='ally'?'Bir müttefiğe':s.tgt==='dead'?'Düşen bir müttefiğe':s.tgt==='line'?'Aynı hizada duran düşmanlara':'Tek hedefe';
  const parts=[];
  if(s.scan)parts.push('Düşmanın element zayıflıklarını açığa çıkarır; sonraki saldırıda doğru elementi seçmeni sağlar.');
  else {
   if(s.pow>0){
    if(s.hits)parts.push(target+' '+s.hits+' hızlı '+element+' vuruşu yapar.');
    else parts.push(target+' '+element+' hasarı verir.');
   }
   if(s.heal)parts.push(target+' kayıp canı yeniler.');
   if(s.revive)parts.push('Düşen müttefiği '+Math.round(s.revive*100)+'% canla diriltir.');
   if(s.mpgain)parts.push('Maksimum kaynağının %'+Math.round(s.mpgain*100)+' kadarını yeniler.');
   if(s.drain)parts.push('Verdiği hasarın %40 kadarını canına çevirir.');
   if(s.buff&&s.buff.length){
    const buffNames={atkup:'saldırı gücü',defup:'savunma',shield:'hasar kalkanı',regen:'can yenilenmesi',haste:'hız',evade:'kaçınma',critup:'kritik şansı',focus:'odak',taunt:'kışkırtma',pen:'zırh delme',aoeup:'alan hasarı'};
    const names=s.buff.map(x=>buffNames[x[0]]||x[0]),duration=Math.max(...s.buff.map(x=>Number(x[1])||1));
    const who=s.tgt==='self'?'Kendine':s.tgt==='allies'?'Tüm takıma':s.tgt==='ally'?'Bir müttefiğe':'Hedefe';
    parts.push(who+' '+duration+' tur boyunca '+names.join(', ')+' kazandırır.');
   }
   if(s.st&&s.st.length){
    const statusLines=s.st.map(x=>{
     const n=STATUS_NAME[x[0]]||x[0],chance=Math.round((x[1]||0)*100),duration=x[2]||1;
     return chance>=95?duration+' tur '+n: '%'+chance+' şansla '+duration+' tur '+n;
    });
    parts.push(statusLines.join(' ve ')+' uygular.');
   }
   if(s.cure)parts.push('Bir kötü etkiyi temizler.');
   if(s.exec)parts.push('Canı %'+Math.round(s.exec*100)+' altındaki hedefe ek hasar verir.');
   if(s.bonus)parts.push((STATUS_NAME[s.bonus[0]]||s.bonus[0])+' taşıyan hedefe daha sert vurur.');
   if(s.det)parts.push((STATUS_NAME[s.det[0]]||s.det[0])+' etkisini tüketerek ek hasar verir.');
   if(s.critB)parts.push('Kritik şansına +'+s.critB+' puan ekler.');
   if(s.call)parts.push('Savaş alanına yardımcı yaratık çağırır.');
   if(s.charge)parts.push('Güç toplar; sonraki turda ağır saldırı yapar.');
  }
  if(!parts.length)return;
  s.d=parts.join(' ').replace(/\s+/g,' ').trim();
  if(s.d.length>148)s.d=s.d.slice(0,145).replace(/\s+\S*$/,'')+'…';
 }
 for(const cls of Object.keys(CLS))for(const s of SK[cls]||[])improveDescription(s);
 if(SKX.l13)SKX.l13.d='Alevle sertleşmiş mızrağı tek hedefe saplar; doğrudan ateş hasarı verir.';
 if(SKX.k11)SKX.k11.d='Ejder tekmesiyle tek hedefe alevli darbe indirir; fiziksel savunmayı aşan ateş hasarı verir.';

 // Every class's first two abilities are available early and use a role-specific mechanic.
 const EARLY={
  warrior:{w2:{lv:2,n:'Yarma',d:'Hedefi keserek 3 tur kanatır; sonraki darbeler kanamadan faydalanır.'}},
  mage:{m2:{lv:1,n:'Büyü Çözümlemesi',d:'Hedefin element direncini ve zayıflığını açığa çıkarır; hasar yerine hazırlık sağlar.'}},
  ranger:{r14:{lv:2,n:'Çift Tüy',pow:.55,hits:2,d:'Aynı hedefe art arda iki hafif ok gönderir; her ok ayrı isabet kontrolü yapar.'}},
  rogue:{g1:{lv:1,n:'Kara İğne',pow:1.2,critB:5,st:[['poison',.58,3]],d:'Tek hedefe zehirli hançer saplar; 3 tur zehir uygular.'},g14:{lv:2,n:'Arkadan Bıçak',d:'Savunması açık hedefe hızlı bir kesik indirir; sersemlemiş rakibe daha ağır vurur.'}},
  lancer:{l1:{lv:1,n:'Menzil Delici',pow:1.35,pierce:.32,st:[['slow',.55,2]],d:'Mızrağı tek hedefe uzatır; zırhının %32’sini deler ve 2 tur yavaşlatır.'},l14:{lv:2,n:'Kancalı Geri Çekiş',pow:.8,st:[['slow',.82,2]],d:'Mızrak kancasıyla hedefin hızını 2 tur düşürür; kaçış hamlelerini zorlaştırır.'}},
  druid:{d2:{lv:2,n:'Filizlenen Şifa',buff:[['regen',3]],d:'Bir müttefiği az iyileştirir ve 3 tur boyunca can yenilenmesi sağlar.'}},
  monk:{k14:{lv:2,n:'Basınç Mührü',pow:.7,hits:1,st:[['defdn',.68,3],['slow',.5,2]],d:'Hedefin zayıf noktasına basar; savunmasını 3 tur düşürür ve yavaşlatır.'}},
  bloodknight:{bk_w1:{lv:1,n:'Kızıl Isırık',drain:1,d:'Kanlı bir darbe indirir; verdiğin hasarın %40 kadarını canına çevirirsin.'},bk_w15:{lv:2,n:'Damar Kesisi',drain:1,st:[['bleed',.68,3]],d:'Damarı açar ve 3 tur kanatır; vuruş hasarının %40 kadarını geri kazanırsın.'}},
  shaman:{sh_c2:{lv:1,n:'Ata Bağı',heal:.45,buff:[['shield',2],['regen',3]],cure:1,d:'Bir müttefiğe ruh kalkanı ve küçük bir şifa verir; 3 tur yenilenme başlatıp bir kötü etkiyi siler.'}}
 };
 for(const cls in EARLY)for(const id in EARLY[cls])if(SKX[id])Object.assign(SKX[id],EARLY[cls][id]);
 // First two starter skill ranks are not hidden behind the level-3 passive buffer.
 for(const cls of CLASSES.concat(['warrior'])){
  const by=Object.values(SKX).filter(s=>s.cls===cls&&s.group==='base').sort((a,b)=>a.lv-b.lv);
  if(by[0])by[0].lv=1;if(by[1])by[1].lv=Math.max(1,Math.min(2,by[1].lv));
 }
 // Re-apply starter skill node levels in the old three core paths without changing node IDs.
 for(const cls of Object.keys(EARLY).concat(['warrior'])){
  for(const B of T9[cls]||[])for(const N of B.nodes||[])if(N.act&&SKX[N.act])N.lv=SKX[N.act].lv;
 }
 // Cross-path combo and path-specific state mechanics.
 const _traitCalc=calcHit;
 calcHit=function(a,t,spec,el){
  let use=spec;
  if(a&&a.isP&&spec&&spec.exec){
   const add=pathTraitTotal(a,'executeThreshold');if(add)use=Object.assign({},spec,{exec:Math.min(.8,spec.exec+add)});
  }
  const r=_traitCalc.apply(this,[a,t,use,el]);
  if(!r||r.miss||!r.d)return r;
  if(a&&a.isP){
   let mult=1;
   for(const k of Object.keys(t.st||{}))if(t.st[k]>0)mult+=pathTraitTotal(a,'condDamage',k);
   if(t._pathStates)for(const k of Object.keys(t._pathStates)){const q=t._pathStates[k];if(q&&q.turns>0)mult+=pathTraitTotal(a,'condDamage',k)}
   if(spec&&spec._pathCrossCombo)mult+=pathTraitTotal(a,'comboDamage');
   if(spec&&spec.hits>1)mult+=pathTraitTotal(a,'multiHitDamage');
   if(spec&&spec._pathMeta&&spec._pathMeta.petStrike)mult+=pathTraitTotal(a,'companionDamage');
   if(a._pathEcho>0)mult+=pathTraitTotal(a,'echoDamage');
   if(a.hp<a.maxHp*.4)mult+=pathTraitTotal(a,'lowHealthDamage')+pathTraitTotal(a,'bloodDamage');
   if(spec&&spec.exec&&t.hp/t.maxHp<spec.exec)mult+=pathTraitTotal(a,'executeDamage');
   if(mult!==1)r.d=Math.max(1,Math.round(r.d*mult));
  }
  if(t&&t.isP){
   let reduction=pathTraitTotal(t,'damageReduction');
   if(t.hp<t.maxHp*.35)reduction+=pathTraitTotal(t,'lowHealthGuard');
   if(reduction>0)r.d=Math.max(1,Math.round(r.d*(1-Math.min(.35,reduction))));
   const counter=pathTraitTotal(t,'counterDamage');
   if(counter>0&&a&&a.side==='e')t._pathCounter={source:a,amount:Math.max(1,Math.round(r.d*counter)),resource:pathTraitTotal(t,'resourceOnBlock')};
  }
  return r;
 };
 const _traitApplySt=applySt;
 applySt=function(t,spec,src){
  if(!src||!src.isP||!spec||!spec.st)return _traitApplySt.apply(this,arguments);
  let changed=false;
  const st=spec.st.map(x=>{
   const extra=pathTraitTotal(src,'statusDuration',x[0]);
   if(extra<=0)return x;
   changed=true;return [x[0],x[1],(x[2]||1)+Math.floor(extra+.5)];
  });
  return _traitApplySt.apply(this,changed?[t,Object.assign({},spec,{st}),src]:arguments);
 };
 const _traitHeal=healUnit;
 healUnit=async function(t,h){
  const src=G.bt&&G.bt.active;
  if(src&&src.isP)h*=1+pathTraitTotal(src,'healAmp');
  if(t&&t.st&&t.st.regen)h*=1+pathTraitTotal(t,'regenAmp');
  return _traitHeal.apply(this,[t,h]);
 };
 const _do=doSpec;
 doSpec=async function(u,spec,label,picked){
  const bt=G.bt;
  let use=spec,meta=spec&&spec._pathMeta,cross=false;
  const before=bt?bt.foes.map(t=>({t,hp:t.hp,st:Object.assign({},t.st||{}),paths:Object.assign({},t._pathStates||{})})):[];
  const killsBefore=bt&&bt.kills?bt.kills.length:0;
  if(meta&&u&&u.isP){
   cross=!!u._classPathLast&&u._classPathLast!==meta.path&&(u._classPathTurns||0)>0;
   use=Object.assign({},spec);
   if(cross&&use.pow>0){use.pow*=1.1;use._pathCrossCombo=1;u.mp=Math.min(u.maxMp,u.mp+Math.max(1,Math.round(u.maxMp*(.035+pathTraitTotal(u,'resourceOnCombo')))))}
   u._classPathLast=meta.path;u._classPathTurns=3;
   if(u._pathElementNext&&use.pow>0&&meta.role!=='ultimate'){use.el=u._pathElementNext;u._pathElementNext=null}
   if(u._pathEcho>0&&use.pow>0)use.critB=(use.critB||0)+Math.round(pathTraitTotal(u,'critAfterEcho')*100);
   if(meta.hpCost){
    const reduction=pathTraitTotal(u,'hpCostReduction'),pay=Math.min(Math.max(0,u.hp-1),Math.round(u.maxHp*meta.hpCost*(1-reduction)));
    u.hp-=pay;u._pathBloodPaid=pay;popup(u,'-'+pay+' can','#c85a69',15);fxAt(u,'dark',.45)
   }
  }
  await _do.apply(this,[u,use,label,picked]);
  if(!G.bt||!u)return;
  // Karşılık pasifleri düşmanın hamlesinden hemen sonra tetiklenir.
  if(u.side==='e')for(const h of G.bt.heroes||[]){
   const q=h._pathCounter;
   if(q&&q.source===u&&u.alive){await dealRaw(u,q.amount,'#d7a16e','Karşılık');if(q.resource)h.mp=Math.min(h.maxMp,h.mp+Math.round(h.maxMp*q.resource));delete h._pathCounter}
  }
  const tg=targetsOf(u,use,picked).filter(t=>t&&t.side!==u.side&&t.alive);
  if(u.isP){
   let extraHeal=0,extraMp=0,totalDamage=0;
   for(const q of before){
    const damage=Math.max(0,q.hp-q.t.hp);if(!damage)continue;totalDamage+=damage;
    for(const trait of pathTraitEntries(u,'statusLeech'))if((q.st[trait.state]||0)>0||(q.paths[trait.state]&&q.paths[trait.state].turns>0))extraHeal+=damage*trait.value;
    for(const trait of pathTraitEntries(u,'resourceOnStatus'))if((q.st[trait.state]||0)>0||(q.paths[trait.state]&&q.paths[trait.state].turns>0))extraMp+=u.maxMp*trait.value;
   }
   if(use&&use.drain&&totalDamage>0)extraHeal+=totalDamage*pathTraitTotal(u,'drainAmp');
   if(bt.kills&&bt.kills.length>killsBefore){
    extraHeal+=u.maxHp*pathTraitTotal(u,'killHeal');extraMp+=u.maxMp*pathTraitTotal(u,'resourceOnKill');
   }
   if(meta&&meta.petStrike&&tg.length){
    const ally=(bt.heroes||[]).filter(a=>a.alive&&!a.isP).sort((a,b)=>b.atk-a.atk)[0],source=ally||u;
    const d=Math.max(1,Math.round(source.atk*(meta.petStrike==='pairStrike'?.42:ally?.3:.2)*(1+pathTraitTotal(u,'companionDamage'))));
    await dealRaw(tg[0],d,'#b6db9a',null);fxAt(tg[0],'wind',.45);
    extraHeal+=u.maxHp*pathTraitTotal(u,'petHeal');extraMp+=u.maxMp*pathTraitTotal(u,'resourceOnPet');
   }
   if(use&&use.heal){
    const healed=targetsOf(u,use,picked).filter(t=>t&&t.side===u.side&&t.alive);
    if(pathTraitTotal(u,'shieldOnHeal')>0)for(const t of healed)addBuff(t,'shield',1);
    extraMp+=u.maxMp*pathTraitTotal(u,'resourceOnHeal');
   }
   if(extraHeal>0)await healUnit(u,extraHeal);
   if(extraMp>0)u.mp=Math.min(u.maxMp,u.mp+Math.round(extraMp));
  }
  if(!meta)return;
  if(meta.elementSwitch)u._pathElementNext=meta.el==='fire'?'ice':meta.el==='ice'?'thun':meta.el==='thun'?'earth':'fire';
  if(meta.consumeState)for(const t of tg)if(t._pathStates)delete t._pathStates[meta.consumeState];
  if(meta.echoNext)u._pathEcho=2;
  if(u._pathEcho>0&&meta.role!=='delayed'&&use.pow>0){
   const echoDamage=Math.max(1,Math.round(u.atk*use.pow*.2*(1+pathTraitTotal(u,'echoDamage')))),echoTarget=tg[0];
   if(echoTarget){await dealRaw(echoTarget,echoDamage,'#a98be8',null);fxAt(echoTarget,'holy',.5)}
   u._pathEcho=0;
   const echoResource=pathTraitTotal(u,'resourceOnEcho');if(echoResource)u.mp=Math.min(u.maxMp,u.mp+Math.round(u.maxMp*echoResource));
  }
  if(meta.applyState==='totem'){
   u._pathStates=u._pathStates||{};
   u._pathStates.totem={stacks:1,turns:3+Math.floor(pathTraitTotal(u,'totemDuration')+.5),el:meta.el,icon:'S_Earth02',label:'Totem Alanı',desc:'Totem 3 tur sürer; bu süre içinde takımın yenilenme ve savunma kazanır.'}
  }
  if(meta.applyState&&meta.applyState!=='totem'){
   const key=meta.applyState,icon=MODE_ICON[meta.mode]||MODE_ICON.rune;
   for(const t of tg){
    t._pathStates=t._pathStates||{};const q=t._pathStates[key]||{stacks:0,turns:0};
    q.stacks=Math.min(4,q.stacks+1);q.turns=Math.max(q.turns,3);q.el=meta.el;q.icon=icon;
    q.label=key==='mark'?'Av İşareti':key==='trap'?'Kapan İzi':key==='rune'?(ELEMENT_NAME[meta.el]||'Element')+' Rünü':'Totem İzi';
    q.desc=key==='mark'?'İşaret 3 tur kalır; işaretli hedefe yapılan bitirici vuruş ek hasar kazanır.':key==='trap'?'Kapan 3 tur kalır; yavaşlayan hedefleri kontrol ve takip saldırılarına açık bırakır.':key==='rune'?'Üç tur süren element mührü bırakır; Rün Patlaması mührü tüketip ek hasar verir.':'Totem bağı 3 tur sürer; destek yetenekleri bu hedefin üzerinde güçlenir.';
    t._pathStates[key]=q
   }
  }
  if(meta.interrupt)for(const t of tg)if(t.charging){t.charging=null;popup(t,'HAZIRLIK BOZULDU','#e5c57a',14);fxAt(t,'earth',.55)}
  if(meta.role==='hunt'&&tg.length){
   const t=tg[0];t._pathStates=t._pathStates||{};
   t._pathStates.mark={stacks:1,turns:3,el:meta.el,icon:'S_Bow01',label:'Av İşareti',desc:'Avcı işareti 3 tur kalır; hedefe karşı takip ve infaz hasarı artar.'}
  }
 };
 const _end=endTurn;
 endTurn=function(u){
  _end.apply(this,arguments);
  if(!u)return;
  if(u._classPathTurns>0)u._classPathTurns--;
  if(u._pathStates)for(const k of Object.keys(u._pathStates)){const s=u._pathStates[k];s.turns--;if(s.turns<=0)delete u._pathStates[k]}
  const resource=pathTraitTotal(u,'resourcePerTurn');
  if(resource&&u.isP&&u.mp!==undefined)u.mp=Math.min(u.maxMp,u.mp+Math.max(1,Math.round(u.maxMp*resource)));
 };
 // Display custom class states as atlas icons with concise hover text.
 const _draw=drawBattle;
 drawBattle=function(c){
  _draw.apply(this,arguments);const bt=G.bt;if(!bt)return;
  for(const u of bt.all||[]){
   if(!u.alive||!u._pathStates)continue;
   const states=Object.values(u._pathStates).filter(s=>s.turns>0);if(!states.length)continue;
   const x=unitX(u),y=unitY(u),h=unitH(u),sz=18,gap=3,w=states.length*(sz+gap)-gap;
   states.forEach((s,i)=>{
    const xx=x-w/2+i*(sz+gap)+sz/2,yy=y-h-(u.side==='e'?74:52);
    try{drawIcoAt(c,'7:'+(s.icon||'S_Magic01'),xx,yy,sz,1)}catch(e){}
    c.save();c.strokeStyle='rgba(6,10,16,.9)';c.lineWidth=1.2;c.strokeRect(xx-sz/2,yy-sz/2,sz,sz);c.restore();
    bt.statusRects=bt.statusRects||[];bt.statusRects.push({x:xx-sz/2,y:yy-sz/2,w:sz,h:sz,u,key:'path:'+s.label,label:s.label,desc:s.desc,turns:s.turns,icon:s.icon});
   });
  }
 };
 // Read passives from bought talent ranks during every recalculation.
 if(G)G.classPathStats=pathStats;
 console.info('[Class Reforge] Mixed active/passive trees rebuilt; class signatures, early abilities, path combos and passive stats enabled.');
})();
