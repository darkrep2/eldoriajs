/* Eldoria bespoke skill catalogue.
   Every row is hand-authored; no name/description/stat-only talent generator. */
const ELDORIA_SKILL_CATALOG = (() => {
 const A=(n,d,tgt,el,pow,cost,kind,extra={})=>({n,d,tgt,el,pow,cost,kind,extra});
 const P=(n,d,trigger,effect,value=1)=>({n,d,trigger,effect,value});
 const B=(id,n,d,field,family,skills,passives)=>({id,n,d,field,family,skills,passives});
 return {
 warrior:{name:'Savaşçı',icon:'⚔',color:'#d58a62',desc:'Çelik disiplini, öfke yönetimi ve savaş alanına hükmeden karşı hamleler.',branches:[
  B('steel','Çelik Hattı','Zırh katmanlarını aç, darbeleri karşıla ve kırılan savunmayı fırsata çevir.','fracture','steel',[
   A('Perçin Sökümü','Hedefin zırhındaki bir bağlantıyı koparır. Kırık zırh üç tur boyunca fiziksel darbeleri daha tehlikeli kılar.','one','phys',1.05,9,'field',{mark:'fracture',st:[['defdn',.55,3]]}),
   A('Kalkanın Sesi','Kalkanını yere vurup kendine siper kurarsın. Siper sürerken sana saldıran ilk düşman sende bir karşılık işareti bırakır.','self','phys',0,12,'stance',{stance:'rebound',buff:[['defup',3],['shield',2]]}),
   A('Çatlak Üzerine Çatlak','Zırhı kırılmış hedefe ağır bir çekiç indirir. Çatlak işareti tüketilir; hedefin savunması yenilenene kadar baskı sürer.','one','phys',1.35,17,'finisher',{consume:'fracture',finisher:'impact',st:[['stun',.25,1]]}),
   A('Sur Yaran','Ön saftaki bütün düşmanların savunma düzenini bozar. Kalkan taşıyan hedeflerde darbe siperin arkasına da ulaşır.','all','phys',.82,24,'special',{op:'warrior_siege',pierce:.35,st:[['defdn',.35,3]]}),
   A('Kıran Dalga','Çatlayan zırhın sarsıntısını yakındaki düşmanlara yayar; savunmaları kısa süreli açar.','all','phys',.78,22,'special',{pierce:.12,st:[['defdn',.28,2]]}),
   A('Perde Yaran','Kırık zırhın açtığı boşluğu kullanarak hedefin savunmasını delen temiz bir darbe indirirsin.','one','phys',1.18,18,'special',{pierce:.28}),
   A('Çelik Yağmuru','Çekiç darbelerini art arda indirerek ön saftaki düşmanların dengesini bozarsın.','all','phys',.72,25,'special',{hits:2,st:[['defdn',.22,2]]}),
   A('Son Perçin','Zırhı parçalanmış hedefe ağır bir darbe indirir; savunma açığı yoksa bile kısa süreli baskı kurarsın.','one','phys',1.62,32,'special',{pierce:.42,st:[['stun',.18,1]]})
  ],[
   P('Perçin Hafızası','Kırık zırhlı hedefe ilk kez vurduğunda bir sonraki savunma hamlenin bedeli azalır.','on_fracture_hit','free_guard'),
   P('Siper Refleksi','Siperin bir darbeyi karşıladığında öfke kazanır ve sıradaki fiziksel yeteneğin sersemletme şansını yükseltir.','on_block','rage_stagger'),
   P('Çelik Yankı','Zırh kırma kombosu tamamlandığında takımın en düşük canlı üyesine küçük bir kalkan geçer.','on_combo','lowest_ally_shield'),
   P('Çelik Nabız','Savunma kırma kombosunu tamamladığında sonraki fiziksel vuruşun güçlenir.','on_combo','rage_stagger',1.15),
   P('Kırık Zırh Avcısı','Savunması düşmüş hedeflere karşı darbelerin daha istikrarlı hâle gelir.','on_fracture_hit','free_guard',1.2)
  ]),
  B('fury','Kızıl Ocak','Öfkeyi biriktir, sağlığını riske at ve biriken gücü kontrolsüz bir patlamaya dönüştür.','rage_brand','blood',[
   A('Kızıl Nabız','Öfke kaynağını yeniler ve üzerinde üç tur kalacak Kızıl öfke izi biriktirir. Kızıl Girdap bu izi tüketir.','self','phys',0,5,'resource',{resource:'rage',amount:14,mark:'rage_brand'}),
   A('Acıdan Kudret','Canının bir bölümünü harcayarak iki turluk yıkıcı bir duruşa girersin. Bu duruş iyileştirmeyi değil, doğrudan hasarı ödüllendirir.','self','dark',0,8,'sacrifice',{hpCost:.07,buff:[['atkup',2]]}),
   A('Kızıl Girdap','Üzerinde biriktirdiğin Kızıl öfke izini tüketerek tüm düşmanlara ek bir girdap darbesi indirir. Vuruşlar kanama bırakabilir.','all','phys',1.0,20,'finisher',{consume:'rage_brand',finisher:'whirl',extra:.28,st:[['bleed',.38,2]]}),
   A('Son Nefes Sözleşmesi','Kendine iki tur savunma artışı ve yenilenme kazandırır. Canın %30’un altındaysa ayrıca %18 can yeniler.','self','dark',0,28,'special',{op:'warrior_last_breath',buff:[['defup',2],['regen',2]]}),
   A('Kızıl Kasırga','Öfkeni iki hızlı dönüşe bölerek bütün düşmanlara kanayan darbeler indirirsin.','all','phys',.64,24,'special',{hits:2,st:[['bleed',.28,2]]}),
   A('Kanlı Sıçrayış','Öfkeni ileri atılarak tek hedefe indirir, yarayı kanatıp baskıyı sürdürürsün.','one','phys',1.22,18,'special',{st:[['bleed',.42,3]]}),
   A('Öfke Taşkını','Biriken öfkeyi tüketip savaş ritmini yükseltir, sonraki saldırılarına güç kazandırırsın.','self','phys',0,23,'resource',{resource:'rage',amount:22,buff:[['atkup',2]]}),
   A('Kızıl Kasırga: Son Tur','Bütün düşmanlara art arda iki kanlı darbe indirirsin.','all','phys',.82,34,'special',{hits:2,st:[['bleed',.32,3]]})
  ],[
   P('Acı Eşiği','Canın yarının altındayken öfke kazandıran her olay bir miktar kalkan da üretir.','on_low_health','rage_to_shield'),
   P('Kızıl Artçı','Öfke harcayan bir bitirişten sonra sıradaki ilk saldırın hedefin kanamasını uzatır.','on_rage_spend','extend_bleed'),
   P('Doymayan Ocak','Bir düşmanı öldürdüğünde öfke kaynağının bir kısmı korunur; boss savaşlarında bu kazanım azalır.','on_kill','rage_on_kill'),
   P('Kanın Çağrısı','Kanama taşıyan hedefe vurduğunda öfke kazanımın artar.','on_bleed_hit','rage_on_kill',1.15),
   P('Yıkım İştahı','Öfke harcayan bitirişlerden sonra saldırı gücün kısa süre yükselir.','on_rage_spend','extend_bleed',1.2)
  ]),
  B('bulwark','Kırılmaz Siper','Düşman hamlesini üstlen, müttefiki koru ve gelen darbeyi karşı saldırıya dönüştür.','bastion','ward',[
   A('Siper Duvarı','Kendine kalın bir koruma katmanı örersin. Koruma kırıldığında saldıran hedefin gücü düşer.','self','phys',0,13,'stance',{stance:'bulwark',buff:[['shield',3],['defup',3]]}),
   A('Zincirli Meydan','İki tur boyunca düşmanların hedef seçimini kendine çekersin. Meydan okuduğun düşmanların saldırı gücü de azalır.','all','phys',.35,11,'special',{op:'warrior_challenge',st:[['atkdn',.28,2]]}),
   A('Geri Tepme Kalkanı','Siper altındaki müttefike gelen ilk saldırıyı emip saldırgana geri yansıtır.','allies','phys',0,19,'special',{op:'warrior_interpose',buff:[['shield',2]]}),
   A('Demir Geçit','Tüm müttefiklere iki tur kalkan ve savunma artışı vererek ortak bir savunma hattı kurar.','allies','holy',0,29,'special',{op:'warrior_iron_gate',buff:[['defup',3],['shield',2]]}),
   A('Siper Karşılığı','Ön saftaki müttefiklere kalkan kurar; siper hattı saldırıyı karşılayacak şekilde güçlenir.','allies','phys',0,18,'special',{buff:[['shield',2],['defup',1]]}),
   A('Kalkan Sürüşü','Kalkanınla ileri atılıp hedefi sarsar, kendine kısa süreli koruma sağlarsın.','one','phys',.95,18,'special',{st:[['stun',.24,1]],buff:[['shield',1]]}),
   A('Sarsılmaz Hat','Tüm müttefiklerin çevresinde sağlam bir savunma katmanı oluşturursun.','allies','holy',0,25,'special',{buff:[['shield',2],['defup',2]]}),
   A('Demir Cevap','Sana yönelen darbeyi karşılayıp saldırgana güçlü bir karşılık verirsin.','one','phys',1.55,34,'special',{pierce:.2,st:[['atkdn',.25,2]]})
  ],[
   P('Kalkan Ustası','Siperin bir müttefikin hasarını emdiğinde sonraki iyileştirme ona fazladan can kazandırır.','on_intercept','shielded_heal'),
   P('Duvarın Arkası','Kalkanı kırılan düşman sana vurduğunda sersemletme direncin artar.','on_shield_break','stun_resist'),
   P('Son Nöbet','Takım arkadaşlarından biri düşmek üzereyken bir kez küçük bir koruma kalkanı kazanırsın.','on_ally_critical','guardian_shell'),
   P('Kalkan Yankısı','Kalkanın bir saldırıyı durdurduğunda sonraki karşılığın güçlenir.','on_block','rage_stagger',1.2),
   P('Siperin Kalbi','Bir müttefikin kritik hasar aldığında koruma refleksin güçlenir.','on_ally_critical','guardian_shell',1.2)
  ]),
  B('duelist','Meydan Okuyan','Tek bir rakibi seç, hareketlerini oku ve açtığı boşluğu düellonun lehine kullan.','duel_mark','shadow',[
   A('Meydan Mührü','Tek hedefi düelloya çağırır. Mühürlü rakip başka hedeflere yönelse bile senin saldırıların ona odaklanır.','one','phys',.7,8,'field',{mark:'duel_mark'}),
   A('Kılıç Aralığı','İki tur kaçınma ve bir tur hız kazanırsın. Hazırladığın açı, sonraki fiziksel vuruşunu %20 güçlendirir.','self','wind',0,10,'special',{op:'warrior_feint',buff:[['evade',2],['haste',1]]}),
   A('Tek Söz','Düello mührü taşıyan hedefin kalkanını yok sayıp onu sersemletmeye çalışır. Mühür tüketilir.','one','phys',1.7,19,'finisher',{consume:'duel_mark',finisher:'precision',pierce:.55,st:[['stun',.22,1]]}),
   A('Kazananın Hakkı','Bu vuruş düello hedefini öldürürse 8 Öfke kazanır ve en uzun beklemedeki yeteneğinin süresi bir tur kısalır.','one','phys',1.9,26,'special',{op:'warrior_duel_claim',exec:.24}),
   A('Açık Avı','Düello hedefinin hareketini okuyup savunmasındaki açığa hassas bir darbe indirirsin.','one','phys',1.22,20,'special',{pierce:.22,critB:8}),
   A('Keskin Cevap','Rakibinin açığını yakalayıp kritik vuruş ihtimali yüksek bir karşı saldırı yaparsın.','one','phys',1.3,18,'special',{critB:14,pierce:.12}),
   A('Gölge Kesit','Rakibin çevresinde hızla yer değiştirir, kaçınma kazanıp sonraki hamleye hazırlanırsın.','self','wind',0,24,'special',{buff:[['evade',2],['haste',1]]}),
   A('Son Dans','Düello hedefini iki hızlı kesikle baskı altına alırsın.','one','phys',.82,34,'special',{hits:2,critB:10,st:[['bleed',.2,2]]})
  ],[
   P('Rakip Okuma','Mühürlü hedefin ilk saldırısını gördükten sonra ona karşı kaçınman artar.','on_duel_attacked','read_opponent'),
   P('Düello Yemini','Aynı hedefe arka arkaya farklı yeteneklerle vurduğunda üçüncü vuruş savunmayı deler.','on_three_skills_same_target','duel_third_strike'),
   P('Zafer Payı','Düello mührü taşıyan hedef ölürse bir sonraki rakibe mühürden kalan güç aktarılır.','on_duel_kill','transfer_duel_mark'),
   P('Açık Kollayan','Düello hedefinin saldırısını atlattığında sonraki vuruşun güçlenir.','on_duel_attacked','read_opponent',1.2),
   P('Keskin Sezgi','Aynı hedefe farklı tekniklerle baskı kurduğunda kritik şansın yükselir.','on_three_skills_same_target','duel_third_strike',1.2)
  ]),
  B('warlord','Savaş Sancağı','Takımın ritmini yönet, savunma düzeni kur ve komutları zincirleme hücuma dönüştür.','war_banner','spirit',[
   A('Sancağı Dik','Savaş alanına üç tur kalan bir sancak kurar. Sancak altındaki müttefikler ilk saldırılarını daha güçlü yapar.','allies','holy',0,15,'field',{mark:'war_banner',buff:[['atkup',2]]}),
   A('Hücum Buyruğu','Tüm müttefiklere iki tur hız ve saldırı artışı vererek takımın hücum temposunu yükseltir.','allies','wind',0,17,'special',{op:'warrior_charge_order',buff:[['haste',2]]}),
   A('Sancağın Patlaması','Sancağın gücünü tüketerek takımın savunma ve saldırı desteğini tek bir hücum dalgasında birleştirir.','allies','holy',.35,22,'finisher',{consume:'war_banner',finisher:'blast',buff:[['atkup',2],['shield',1]]}),
   A('İkinci Saf','Takımın kaybettiği canı savaş disiplinine çevirir; düşük canlı müttefiklere koruma verir.','allies','holy',0,30,'special',{op:'warrior_second_line',buff:[['defup',3]]}),
   A('Cephe Buyruğu','Tüm müttefiklere kısa süreli saldırı ve savunma disiplini kazandırırsın.','allies','holy',0,23,'special',{buff:[['atkup',2],['defup',2]]}),
   A('Sancak Darbesi','Sancağın gücünü silahına aktararak tek hedefe ağır bir darbe indirirsin.','one','phys',1.32,18,'special',{st:[['defdn',.24,2]]}),
   A('Cepheyi Yar','Ön saflardaki düşmanların arasından geçerek hepsine fiziksel hasar verirsin.','all','phys',.88,25,'special',{pierce:.18}),
   A('Birlik Hücumu','Tüm müttefiklerin saldırı ritmini yükseltir ve kısa süreli hücum gücü kazandırırsın.','allies','holy',0,34,'special',{buff:[['atkup',3],['haste',1]]})
  ],[
   P('Sancak Hafızası','Sancak kurduktan sonra başka bir daldan yetenek kullanırsan sancak bir tur daha kalır.','on_cross_branch','banner_extend'),
   P('Komuta Zinciri','Takım desteği verdikten sonra bir saldırı yeteneği kullanırsan kaynak bedeli azalır.','on_team_support','command_discount'),
   P('İkinci Saf Disiplini','Bir müttefik iyileştirildiğinde onun üzerindeki savunma zayıflığı temizlenir.','on_ally_heal','cleanse_weakness'),
   P('Sancak Muhafızı','Takımına destek verdiğinde sonraki saldırın daha az kaynak tüketir.','on_team_support','command_discount',1.2),
   P('Birlik Ruhu','Farklı dallardan art arda teknik kullandığında takımın savaş ritmi güçlenir.','on_cross_branch','banner_extend',1.2)
  ]),
  B('executioner','Cellat Hükmü','Hedefin yaşam eşiğini izle, infaz penceresi aç ve karar anında tek vuruşla bitir.','sentence','steel',[
   A('Hüküm Damgası','Hedefi işaretler; canı azaldıkça işaret daha tehlikeli hâle gelir.','one','dark',.55,9,'field',{mark:'sentence_mark',st:[['defdn',.3,3]]}),
   A('Diz Çöktüren Kesit','Savunması açık düşmana vurur ve hücum hazırlığını keser. İşaretli hedefin hazırlığı tamamen bozulur.','one','phys',1.2,13,'special',{op:'warrior_break_cast',st:[['stun',.3,1]]}),
   A('Cellat Adımı','Hedef infaz eşiğine yaklaştıysa ona ek hasar verir; değilse bir sonraki infazın eşiğini hazırlar.','one','phys',1.3,19,'special',{op:'warrior_execution_window',exec:.2}),
   A('Son Hüküm','Hüküm damgasını tüketir. Hedef düşük canlıysa infaz; değilse savunma kıran ağır bir darbe uygular.','one','phys',2.1,31,'finisher',{consume:'sentence_mark',finisher:'execution',exec:.32,pierce:.4}),
   A('İşaretli Kesik','Hüküm damgası taşıyan hedefin can eşiğini zorlayıp infaz için yarasını derinleştirirsin.','one','phys',1.28,22,'special',{exec:.22,pierce:.22,st:[['bleed',.25,2]]}),
   A('Yara Derinliği','Hüküm damgası taşıyan hedefin yarasını derinleştirip kanamasını artırırsın.','one','phys',1.18,18,'special',{st:[['bleed',.38,3]],pierce:.16}),
   A('Hüküm Kesiti','Savunma açığı bulunan hedefe zırh delen kesin bir darbe indirirsin.','one','phys',1.48,25,'special',{pierce:.38,exec:.12}),
   A('Cellat Fırtınası','Düşman grubuna hızlı kesikler savurur; yaralı hedefler daha ağır darbe alır.','all','phys',.92,34,'special',{hits:2,exec:.1})
  ],[
   P('Cellat Sezgisi','Canı azalan hedefleri ilk işaretlediğinde kritik şansın artar.','on_low_target_mark','execution_crit'),
   P('Hüküm Erteleme','İnfaz eşiğinin altındaki hedef ölmezse işaret bir tur daha kalır.','on_failed_execute','sentence_extend'),
   P('Temiz Son','İnfazla bir düşmanı öldürdüğünde sınıfının en uzun bekleyen yeteneğinin süresi 1 tur kısalır. Beklemede yetenek yoksa sonraki vuruşun güç kazanır.','on_execute_kill','execution_surge'),
   P('Kanlı Hüküm','Kanayan hedefe karşı infaz darbelerin daha etkili hâle gelir.','on_bleed_hit','execution_crit',1.2),
   P('Son Karar','İnfazla hedef düşürdüğünde sonraki tek hedef saldırın güçlenir.','on_execute_kill','execution_surge',1.2)
  ])
 ]},
 mage:{name:'Büyücü',icon:'✧',color:'#9b8be8',desc:'Elementleri, rünleri ve zaman akışını birbirine bağlayan arkan ustası.',branches:[
  B('pyre','Kor Dokumacısı','Köz biriktir, alevi şekillendir ve yanmayı doğru anda patlat.','ember_brand','fire',[
   A('Kor Mührü','Hedefin üzerinde yaşayan bir köz bırakır. Köz kendi kendine patlamaz; sonraki ateş hamlesini bekler.','one','fire',.85,8,'field',{mark:'ember_brand',st:[['burn',.55,3]]}),
   A('Kül Perdesi','Yanan hedeflerin önüne kül sisi örer; düşman grubunun isabetini düşürür.','all','fire',.35,13,'special',{op:'mage_ash_screen',st:[['blind',.25,2]]}),
   A('Alev Dikişi','Köz mührü taşıyan hedefleri birbirine bağlar; ateş hasarı bir hedefte başlayıp diğerine sıçrar.','all','fire',.95,19,'finisher',{consume:'ember_brand',finisher:'chain',st:[['burn',.4,2]]}),
   A('Anka Külünden','Yanmakta olan hedeflerden köz toplar; her tüketilen köz bir müttefike küçük mana ve can verir.','allies','fire',0,28,'special',{op:'mage_phoenix_ash'})
  ],[
   P('Kor Arşivi','Yanmakta olan hedef öldüğünde köz yakındaki başka hedefe taşınır.','on_burn_kill','carry_ember'),
   P('Alev Uyumlaması','Ateş alanı ile başka element alanını art arda kullandığında sonraki büyün mana harcamaz.','on_field_switch','element_discount'),
   P('Külün Hafızası','Köz tüketen kombodan sonra ilk buz büyün yanmayı söndürmeden hasar ekler.','on_combo','preserve_burn')
  ]),
  B('glacier','Buz Mimarisi','Kırağı katmanları ör, hedefi kristale hapset ve doğru darbeyle parçala.','rime_lattice','frost',[
   A('Kırağı İpliği','Hedefin üzerine ince buz katmanları örer; her buz yeteneği katmanı sıkılaştırır.','one','ice',.7,8,'field',{mark:'rime_lattice',st:[['slow',.7,3]]}),
   A('Buz Sığınağı','Kendine buz kabuğu örersin. Kabuk kırıldığında yakın hedefleri yavaşlatan kıymıklar saçar.','self','ice',0,13,'stance',{stance:'ice_shell',buff:[['shield',2],['defup',2]]}),
   A('Kristal Kırımı','Kırağı katmanlarını tek hedefte kırar; donmuş hedef sersemler ve katman sayısı kadar ek darbe alır.','one','ice',1.35,19,'finisher',{consume:'rime_lattice',finisher:'shatter',st:[['stun',.28,1]]}),
   A('Sıfır Noktası','Bütün düşmanların kırağısını tek anda dondurur; kırılan kristaller sonraki şimşek büyüsüne iletken olur.','all','ice',.8,30,'special',{op:'mage_zero_point',st:[['freeze',.18,1]]})
  ],[
   P('Buz Geometriği','Kırağı veya yavaşlama altındaki hedefe vurduğunda beklemedeki bir buz yeteneğinin süresi 1 tur kısalır. Bütün buz yeteneklerin hazırsa 3 mana kazanırsın.','on_rime_hit','crystal_geometry'),
   P('Kristal Hafızası','Bir kristal kırıldığında kırılan parçaların biri başka hedefe kırağı taşır.','on_shatter','spread_rime'),
   P('Soğuk Hesap','Buz kalkanın kırılırsa bir sonraki element büyünün direncini kısmen deler.','on_ice_shell_break','element_pierce')
  ]),
  B('tempest','Fırtına Dokuyucusu','Statik yükleri hedefler arasında taşı ve doğru zincirle aşırı yük oluştur.','static_circuit','storm',[
   A('Statik Çentik','Hedefe iletken bir çentik bırakır. Bir sonraki şimşek saldırısı bu işaretten sıçrayabilir.','one','thun',.8,8,'field',{mark:'static_circuit'}),
   A('İletken Hava','Tüm düşmanları kısa süreli elektrik ağına bağlar; ilk sersemletme diğer hedeflere zayıf yankı gönderir.','all','thun',.35,14,'special',{op:'mage_conductive_air',st:[['slow',.35,2]]}),
   A('Aşırı Yük Boşaltımı','Statik çentikleri tüketerek hedefler arasında yıldırım zinciri kurar. Çok sayıda çentik varsa son sıçrama patlar.','all','thun',1.0,21,'finisher',{consume:'static_circuit',finisher:'chain',st:[['stun',.2,1]]}),
   A('Gök Gürültüsü Kuyusu','Şimşek yüklerini kendinde toplar; sonraki iki büyüye ekstra sıçrama hakkı kazandırır.','self','thun',0,29,'special',{op:'mage_thunderwell'})
  ],[
   P('İletken Zihin','Statik işaretli hedefe başka elementle vurduğunda mana kazanırsın.','on_cross_element_hit','mana_on_conduction'),
   P('Fırtına Ölçeri','Her farklı hedefe şimşek sıçrattığında sonraki tek hedef büyün güçlenir.','on_chain_hit','chain_focus'),
   P('Yük Boşaltma','Aşırı yük kombosu öldürürse bir sonraki alan büyüsünün maliyeti düşer.','on_combo_kill','aoe_discount')
  ]),
  B('runes','Rün Yazarı','Rünleri hedefin üzerine sırala; doğru dizilim yeni element tepkileri üretir.','arcane_rune','rune',[
   A('Üçlü Rün','Hedefe ateş, buz ve şimşekten birini seçen rün kazır. Aynı hedefte farklı rünler birikince reaksiyon oluşur.','one','holy',.65,9,'field',{mark:'arcane_rune'}),
   A('Rün Değişimi','Hedefteki son rünü başka bir elemente dönüştürür; eski rünün yükü kaybolmaz, yeni biçimde taşınır.','one','holy',.45,12,'special',{op:'mage_rune_shift'}),
   A('Mühürlü Denklem','Üç farklı rün taşıyan hedefte element zincirini çözer; rünler patlar ve hedefin direncini düşürür.','one','rand',1.45,22,'finisher',{consume:'arcane_rune',finisher:'detonate',pierce:.35}),
   A('Rün Kapısı','Savaş alanındaki rünleri tek bir hedefe toplar. Toplanan rünler sonraki büyüyü ücretsiz kılar.','one','holy',.3,29,'special',{op:'mage_rune_gate'})
  ],[
   P('Yazıt Ustalığı','Aynı hedefe farklı element rünleri yazdığında üçüncü rünün uygulama şansı artar.','on_rune_stack','rune_chance'),
   P('Taş Hafızası','Rün tüketen yetenekten sonra bir rün kaynağı geri kazanırsın.','on_rune_consume','rune_refund'),
   P('Denklem Çözücü','Üçlü rün patlaması boss üzerinde gerçekleşirse onun element direnci azalır.','on_boss_rune_burst','boss_resist_break')
  ]),
  B('chronist','Zaman Eğirici','Hamleleri geciktir, yankılarını sakla ve gelecekteki darbeyi şimdiye çek.','time_echo','spirit',[
   A('Gecikmiş An','Hedefin üzerinde bir zaman yankısı bırakır. Sonraki büyünün bir kısmı gecikmeli olarak tekrar vurur.','one','wind',.75,9,'field',{mark:'time_echo'}),
   A('Anı Geri Sar','Son iki turda kaybettiğin canın bir bölümünü geri alır; üzerindeki en yeni olumsuz etkiyi de siler.','self','holy',0,15,'special',{op:'mage_rewind',cure:1}),
   A('Çifte Şimdi','Zaman yankısını tüketerek önceki yeteneğinin zayıf bir kopyasını hedefe geri çağırır.','one','wind',1.0,22,'finisher',{consume:'time_echo',finisher:'echo'}),
   A('Kırık Saat','Bütün düşmanların bekleme süresini bir tur uzatır; bosslarda uzatma yerine saldırı gücünü düşürür.','all','wind',.25,32,'special',{op:'mage_broken_clock',st:[['slow',.5,2]]})
  ],[
   P('Zaman Artığı','Gecikmiş yankı tetiklendiğinde mana kazanırsın.','on_echo','mana_on_echo'),
   P('Kırılmamış An','Geri sarma kullanıldığında kalkanın varsa bir bölümü korunur.','on_rewind','preserve_shield'),
   P('Saatçi Sabri','Aynı büyüyü arka arkaya kullanmazsan sonraki büyünün bekleme süresi kısalır.','on_spell_weave','spell_weave')
  ]),
  B('void','Hiçlik Dokuyucusu','Hedefin gücünü söndür, karanlık boşluk aç ve kaybolan özü geri çek.','void_brand','shadow',[
   A('Hiçlik Çentiği','Hedefin saldırı gücünü emen karanlık bir çentik bırakır. Çentik, hedef güçlendikçe büyür.','one','dark',.75,10,'field',{mark:'void_brand',st:[['atkdn',.35,3]]}),
   A('Sessiz Çekim','Karanlık çentik taşıyan hedefin kaynak yenilenmesini keser ve büyücüye mana aktarır.','one','dark',.55,14,'special',{op:'mage_silence_drain'}),
   A('Boşluk Çöküşü','Hiçlik çentiğini tüketip hedefin üzerindeki kalkanı parçalar; kalan güç karanlık hasara dönüşür.','one','dark',1.4,23,'finisher',{consume:'void_brand',finisher:'siphon',pierce:.4}),
   A('Yutucu Ufuk','Düşman grubunu kısa süreli boşluğa çeker; zayıflayanlar birbirinin karanlık etkisini paylaşır.','all','dark',.9,34,'special',{op:'mage_devouring_horizon',st:[['blind',.25,2]]})
  ],[
   P('Karanlık İştah','Karanlık mühürlü hedefe vurduğunda az miktarda mana geri kazanırsın.','on_void_hit','mana_on_void'),
   P('Hiçlik Perdesi','Karanlık bir hedef öldüğünde bir tur süren kaçınma kazanırsın.','on_void_kill','void_evasion'),
   P('Yutucu Bilgelik','Kalkan parçaladığında bir sonraki büyün hedefin direncini daha fazla deler.','on_shield_break','void_pierce')
  ])
 ]},
 ranger:{name:'Avcı',icon:'➶',color:'#83b58c',desc:'İz, tuzak, mühimmat ve yoldaş düzeniyle avın davranışını kontrol eder.',branches:[
  B('deadeye','Keskin Nişancı','Nişan al, zayıf noktayı bul ve tek atışın sonucunu önceden hazırla.','deadeye_mark','steel',[
   A('Kızıl Nokta','Hedefin zayıf noktasını işaretler. İşaretli hedefe yapılan ilk atış savunmanın bir kısmını yok sayar.','one','phys',.9,7,'field',{mark:'deadeye_mark'}),
   A('Nefes Sabitle','Nişanını sabitleyerek sonraki atışın ıskalama riskini düşürür ve kritik penceresi açarsın.','self','wind',0,10,'stance',{stance:'deadeye',buff:[['focus',3],['critup',2]]}),
   A('Tek Atışın Yankısı','İşaretli hedefe nişanlı vuruş yapar; hedef ölmezse işaret yakındaki başka bir düşmana taşınır.','one','phys',1.7,18,'finisher',{consume:'deadeye_mark',finisher:'precision',critB:24}),
   A('Avcı Sabiti','İşaretli hedefin her hareketi yeni bir açık oluşturur; art arda farklı atış türleri kullanınca ekstra delme kazanırsın.','one','phys',1.45,27,'special',{op:'ranger_deadeye_sequence',pierce:.45})
  ],[
   P('Sakin Nefes','Nişan sabitlemeden sonra kullandığın ilk ok kritik şansını kaybetmez.','on_deadeye_stance','preserve_aim'),
   P('İzli Mermi','İşaretli hedefe başka daldan saldırdığında işaretin süresi uzar.','on_cross_branch','mark_extend'),
   P('Avın Nabzı','İşaretli hedef öldüğünde bir sonraki hedef otomatik işaretlenir.','on_mark_kill','retarget')
  ]),
  B('trapper','Tuzak Ustası','Kapanları kur, düşmanın hamlesini oku ve tuzağı farklı bir sonuçla tetikle.','hunter_snare','root',[
   A('Dikenli Kapan','Hedefin altına dikenli bir kapan yerleştirir. Hedef saldırı hazırlarken tuzak ağır hasar verir.','one','earth',.55,8,'field',{mark:'hunter_snare',st:[['slow',.65,3]]}),
   A('Sahte İz','Sahte bir iz bırakarak düşmanın sonraki hamlesini boşa çıkarır; bosslarda saldırı gücünü düşürür.','one','wind',.25,12,'special',{op:'ranger_false_trail',st:[['blind',.45,2]]}),
   A('Kapan Zinciri','Bir tuzağı tetikleyip diğer düşmanların ayaklarına zincirler; yavaşlayan hedefler sırayla sabitlenir.','all','earth',.8,19,'finisher',{consume:'hunter_snare',finisher:'chain',st:[['stun',.18,1]]}),
   A('Av Sahası','Savaş alanına tuzak ağı kurar. Ağdaki ilk düşman her tur hareketini kaybeder ve diğerleri daha kolay izlenir.','all','earth',.3,28,'special',{op:'ranger_hunting_ground',st:[['slow',.45,3]]})
  ],[
   P('Tuzakçı Sezgisi','Tuzak bir düşmanın hamlesini kestiğinde odak kazanırsın.','on_trap_interrupt','focus_on_interrupt'),
   P('Kapan İzi','Tuzaktan kurtulan hedef sonraki tuzağa daha kolay yakalanır.','on_trap_escape','trap_vulnerability'),
   P('Dar Koridor','Aynı anda iki düşman tuzak taşıyorsa alan saldırıların güçlenir.','on_double_trap','lane_control')
  ]),
  B('beastmaster','Yırtıcı Efendi','Yoldaşını hedefe göre yönlendir; birlikte avlanma tek başına saldırmaktan farklı sonuç verir.','pack_mark','spirit',[
   A('Alfa Buyruğu','Yoldaşı seçili hedefe gönderir. Yoldaşın ilk vuruşu hedefin saldırı hazırlığını kesebilir.','one','phys',.65,9,'field',{mark:'pack_mark'}),
   A('Koruma Çağrısı','Yoldaşını yanına çağırır; iki tur boyunca gelen ilk darbeyi yoldaş üstlenir.','self','earth',0,13,'special',{op:'ranger_companion_guard',buff:[['defup',2]]}),
   A('Çifte Pençe','Sen ve yoldaşın aynı anda işaretli hedefe saldırırsınız; işaret tüketilir ve hedef savunmasını kaybeder.','one','phys',1.15,19,'finisher',{consume:'pack_mark',finisher:'leap',st:[['defdn',.45,2]]}),
   A('Sürü Taktiği','Hayatta kalan düşman sayısına göre yoldaş komutunu değiştirir: tek hedefte takip, kalabalıkta çevreleme.','all','phys',.75,29,'special',{op:'ranger_pack_tactics'})
  ],[
   P('Paylaşılan Av','Yoldaşın vurduğu hedefe sen de vurursan küçük kaynak kazanırsın.','on_pack_focus','pack_resource'),
   P('Yoldaşın Gözleri','Yoldaş koruma görevindeyken gelen körlük ve yavaşlama sana işlemez.','on_companion_guard','companion_senses'),
   P('Alfa Mirası','Yoldaşın bir hedefi öldürürse sonraki saldırın o hedefin yanındaki düşmana sıçrar.','on_pet_kill','alpha_spread')
  ]),
  B('pathfinder','İz Sürücü','Pozisyon değiştir, avın hızını kes ve hareketi saldırı fırsatına dönüştür.','trail_mark','wind',[
   A('Geri İz','Hedefe bir iz bırakır; sonraki kaçınma hamlen hedefe geri saldırı fırsatı verir.','one','wind',.7,8,'field',{mark:'trail_mark'}),
   A('Yan Yol','Saldırıyı savuşturup hedefin arkasına geçersin; sonraki fiziksel vuruş zırhı deler.','self','wind',0,12,'special',{op:'ranger_flank',buff:[['evade',2],['haste',1]]}),
   A('Dönüş Atışı','İzli hedefe geri dönüş oku gönderir. Hedefin uyguladığı bir güçlendirme varsa oku o etkiyi çalar.','one','phys',1.3,18,'finisher',{consume:'trail_mark',finisher:'projectile'}),
   A('Yol Kesici','Düşmanların hızını düşürür ve hareket yeteneği kullanan hedeflere ilave darbe uygular.','all','wind',.65,27,'special',{op:'ranger_cut_route',st:[['slow',.7,2]]})
  ],[
   P('Sessiz Patika','Kaçınma kullandıktan sonra ilk ok saldırın daha az kaynak harcar.','on_dodge','cheap_first_shot'),
   P('İz Hafızası','Farklı bir daldan saldırdığında hedefin üzerindeki iz korunur.','on_cross_branch','trail_preserve'),
   P('Açık Arazi','Hız etkisi altındayken uyguladığın yavaşlatma daha uzun sürer.','on_haste_apply','slow_extension')
  ]),
  B('venom','Zehir Oymacısı','Toksin karışımlarını hedefe göre değiştir; zehri yalnızca hasar değil kontrol aracı yap.','toxin_batch','venom',[
   A('Üç Damla Karışım','Hedefe üç farklı toksin katmanı işler. Her katman farklı savunma açığını hedefler.','one','dark',.6,9,'field',{mark:'toxin_batch',st:[['poison',.55,4]]}),
   A('Panzehir Tuzağı','Zehirli hedefin üzerinde panzehir kapsülü patlatır; zehri temizler ama düşmanı sersemleten bir bulut bırakır.','one','water',.35,13,'special',{op:'ranger_antidote_trap',st:[['stun',.25,1]]}),
   A('Toksin Ayrışması','Zehir katmanlarını tüketip hedefin zayıf elementini ortaya çıkarır; sonraki element saldırısı daha etkili olur.','one','dark',1.0,19,'finisher',{consume:'toxin_batch',finisher:'detonate',st:[['defdn',.3,3]]}),
   A('Veba Örücüsü','Bir hedefteki toksinleri yakındaki düşmanlara dağıtır; ilk hedefte kalan katmanlar daha yoğunlaşır.','all','dark',.7,28,'special',{op:'ranger_venom_weave',st:[['poison',.4,3]]})
  ],[
   P('Karışım Defteri','Bir hedefte iki farklı durum etkisi varken zehir uygulamanın bedeli azalır.','on_dual_status','toxin_discount'),
   P('Doz Hesabı','Zehirli hedefe kullandığın kontrol yeteneği zehir süresini tüketmez.','on_control_poison','preserve_toxin'),
   P('Panzehir Artığı','Panzehir tuzağı bir etki temizlediğinde kendine küçük bir kalkan verir.','on_cleanse','antidote_shell')
  ]),
  B('huntmaster','Av Üstadı','Yaralı hedefleri takip et, av işaretini güçlendir ve öldürücü atışı hazırla.','prey_mark','blood',[
   A('Av Damgası','Bir düşmanı av olarak seçer. Başka hedefe saldırırsan damga kaybolmaz, fakat avın gücü artar.','one','phys',.7,9,'field',{mark:'prey_mark'}),
   A('Yaralı Kokusu','Canı düşük düşmanları görünür kılar; hepsine ayrı av önceliği verir.','all','wind',.25,14,'special',{op:'ranger_wounded_scent'}),
   A('Avı Bitir','Av damgasını tüketir. Hedef öldürülürse sonraki av için bir atış daha kazanırsın.','one','phys',1.6,20,'finisher',{consume:'prey_mark',finisher:'execution',exec:.28}),
   A('Göç Yolu','Av damgası taşıyan hedef öldüğünde damgayı en düşük canlı düşmana taşır ve onu zayıflatır.','one','phys',1.2,31,'special',{op:'ranger_migration_mark',st:[['defdn',.4,3]]})
  ],[
   P('Avcı Defteri','Av damgası taşıyan hedef öldürüldüğünde bir sonraki avın savunma açığı artar.','on_prey_kill','prey_chain'),
   P('Soğuk Takip','Av damgası varken kaçınma ve odak aynı anda korunur.','on_prey_dodge','steady_pursuit'),
   P('Son İz','İnfaz eşiğine giren avın işareti bir tur daha silinmez.','on_execute_window','last_trace')
  ])
 ]},
 rogue:{name:'Suikastçı',icon:'⌁',color:'#b78acb',desc:'Gölge, zehir, hazırlık ve fırsat pencereleriyle rakibin savunmasını içeriden çözer.',branches:[
  B('assassin','Sessiz Hüküm','Hedefi seç, hazırlığı sakla ve tek fırsatta ölümcül bir açık yarat.','assassin_open','shadow',[
   A('Sessiz İmza','Hedefe görünmez bir suikast imzası bırakır. İlk saldırıdan önce fark edilmez.','one','dark',.6,8,'field',{mark:'assassin_open'}),
   A('Nabız Dinle','Hedefin bir sonraki saldırı hazırlığını okursun; o hamle gerçekleşmeden vurursan darbe kritik olur.','one','phys',.45,12,'special',{op:'rogue_read_pulse',st:[['slow',.35,1]]}),
   A('İmzanın Bedeli','Suikast imzasını tüketir. Hedef saldırı yaptıysa savunması açılır; yapmadıysa kör olur.','one','dark',1.45,19,'finisher',{consume:'assassin_open',finisher:'assassin_execution',st:[['blind',.35,2]]}),
   A('Tek Nefes','Hedefi tek başına bırakırsan ona art arda iki farklı açıdan vurur; kalabalıkta ikinci darbe gelmez.','one','phys',1.0,27,'special',{op:'rogue_single_breath',hits:2})
  ],[
   P('Sessiz Hazırlık','İlk saldırını yapmadan önce kaçınma kullanırsan suikast imzası daha uzun kalır.','on_pre_attack_dodge','silent_setup'),
   P('Açık Pencere','İşaretli hedefe kritik vurduğunda sonraki yeteneğin maliyeti azalır.','on_mark_crit','window_discount'),
   P('Tek Hedef Disiplini','Aynı hedefe üç farklı yetenekle vurduğunda birikmiş kritik avantajı kazanırsın.','on_three_skills_same_target','assassin_focus')
  ]),
  B('shadow','Gölge Dansı','Görüşü boz, gölgeye karış ve rakibin yön duygusunu saldırı fırsatına çevir.','umbra_trace','shadow',[
   A('Duman Perdesi','Karanlık bir perde açar. Kör olan hedefler sonraki turda kime saldıracağını şaşırır.','all','dark',.35,9,'field',{mark:'umbra_trace',st:[['blind',.5,2]]}),
   A('Perde Adımı','Gölgeye karışıp saldırıdan sıyrılırsın; perde içindeki hedefe karşı sonraki vuruşun arkadan gelir.','self','dark',0,13,'stance',{stance:'shadow_step',buff:[['evade',3]]}),
   A('Karanlık Yarık','Perde izini tüketerek tüm işaretli hedefleri aynı gölge yarığına çeker ve savunmalarını düşürür.','all','dark',.95,20,'finisher',{consume:'umbra_trace',finisher:'whirl',st:[['defdn',.35,2]]}),
   A('Işık Söndüren','Düşmanların güçlendirmelerini karartır; her silinen güçlendirme sana bir gölge yükü verir.','all','dark',.3,30,'special',{op:'rogue_extinguish_light'})
  ],[
   P('Gölge Alışkanlığı','Kaçınma başarılı olduğunda duman perdesi bir tur daha sürer.','on_dodge','shadow_extend'),
   P('Karanlıkta Görüş','Kör hedeflere vurduğunda bir sonraki gölge yeteneğin bedeli azalır.','on_blind_hit','shadow_discount'),
   P('Perde Arkası','Güçlendirme silmek bir gölge yükü kazandırır; üç yük bir sonraki saldırıyı yankılar.','on_buff_strip','shadow_echo')
  ]),
  B('alchemist','Zehir Simyacısı','Toksinleri karıştır, hedefin durumuna göre tepkime yarat ve dozları yönet.','rogue_toxin','venom',[
   A('Çift Şişe','Hedefe iki farklı toksin uygular. İlk toksin saldırı gücünü, ikincisi savunmasını baskılar.','one','dark',.65,9,'field',{mark:'rogue_toxin',st:[['poison',.6,4],['atkdn',.25,2]]}),
   A('Asit Çözeltisi','Hedefin üzerindeki kalkanı çözer; kalkan yoksa zırhını aşındırır.','one','earth',.75,13,'special',{op:'rogue_acid_solution',pierce:.3}),
   A('Uçucu Karışım','Toksin dozlarını patlatır. Hedef zehirliyse patlama çevreye yayılır; değilse savunma açığı bırakır.','one','fire',1.2,20,'finisher',{consume:'rogue_toxin',finisher:'volatile_mix',st:[['defdn',.4,2]]}),
   A('Simyacı Kapanı','Hedefe bağlı bir şişe bırakır; hedef iyileştirme aldığında şişe patlayarak iyileştirmeyi azaltır.','one','dark',.4,29,'special',{op:'rogue_alchemy_trap'})
  ],[
   P('Karışım Ustalığı','Aynı hedefte iki farklı olumsuz etki varken zehir şişelerin daha az bedel tüketir.','on_dual_debuff','mixture_efficiency'),
   P('Uçucu Cam','Toksin patlaması birden fazla hedefe ulaşırsa sonraki şişen bir doz kazanır.','on_toxin_spread','volatile_glass'),
   P('Panzehir Değil','Temizlenen zehirden bir miktar kaynak geri alırsın.','on_poison_cleanse','poison_reclaim')
  ]),
  B('duelist','Bıçak Düellocusu','Saldırı sırasını değiştir, açık yakala ve rakibin hamlesini kendi kombona bağla.','rogue_rhythm','steel',[
   A('İkili Ritim','İki aşamalı bir kesik başlatır. İlk darbe hedefi hazırlar, ikinci darbe farklı bir yetenekle tamamlanırsa güçlenir.','one','phys',.7,8,'field',{mark:'rogue_rhythm'}),
   A('Bilek Kesiti','Hedefin silah tutuşunu bozar; fiziksel saldırısı zayıflar ve saldırı hazırlığı kesilebilir.','one','phys',.6,12,'special',{op:'rogue_wrist_cut',st:[['atkdn',.45,2]]}),
   A('Ritim Kıran','İkili ritmi tüketir. Bir önceki hamlen farklı daldansa hedefe ek bir kesik ve kanama uygular.','one','phys',1.15,19,'finisher',{consume:'rogue_rhythm',finisher:'cut',st:[['bleed',.55,3]]}),
   A('Kusursuz Karşılık','Rakibin saldırısı boşa çıktıysa bekleme süresi olan bir yeteneği hemen yeniden hazırlar.','self','phys',0,29,'special',{op:'rogue_perfect_reply'})
  ],[
   P('Ritim Hafızası','Farklı daldan gelen ikinci saldırı kombo yükü oluşturur.','on_cross_branch','rhythm_stack'),
   P('Bilek Okuma','Saldırı hazırlığı kesilen hedefe karşı kritik şansın artar.','on_interrupt','wrist_crit'),
   P('Kusursuz Zaman','Kombo tükettiğinde kaçınma süren yenilenir.','on_combo','perfect_timing')
  ]),
  B('saboteur','Sabotajcı','Patlayıcılar ve bozulmuş düzeneklerle düşman hazırlıklarını kontrol et.','rogue_sabotage','fire',[
   A('Gecikmeli Fitil','Hedefin üzerinde bir patlayıcı fitil bırakır. Bir tur sonra patlar; başka bir ateş yeteneği bunu erkene alabilir.','one','fire',.45,8,'field',{mark:'rogue_sabotage'}),
   A('Mekanizma Bozumu','Hedefin özel saldırı hazırlığını bozar; bosslarda hazırlığın gücünü azaltır.','one','phys',.5,13,'special',{op:'rogue_mechanism_break',st:[['slow',.45,2]]}),
   A('Fitil Çekişi','Gecikmeli patlayıcıyı anında tetikler; hedef hazırlık yapıyorsa patlama iki kat genişler.','one','fire',1.35,20,'finisher',{consume:'rogue_sabotage',finisher:'blast'}),
   A('Kör Düzeneği','Bir düşmanın güçlendirmesini tersine çevirir; saldırı artışı savunma açığına dönüşür.','one','dark',.3,30,'special',{op:'rogue_invert_buff'})
  ],[
   P('Kısa Fitil','Bir patlayıcı başka bir ateş yeteneğiyle tetiklenirse kaynak bedelinin bir kısmı geri gelir.','on_early_detonation','fuse_refund'),
   P('Bozuk Dişli','Saldırı hazırlığı bozulan hedefin sonraki hamlesi daha geç gelir.','on_mechanism_break','gear_delay'),
   P('Sabotaj Ağı','Patlama birden fazla hedefe vurursa ilk hedefin işareti silinmez.','on_multi_detonation','sabotage_persist')
  ]),
  B('phantom','Hayalet','Yanılsamalar bırak, hedefin tepkisini çoğalt ve saldırıyı farklı gölgelerden tamamla.','phantom_echo','spirit',[
   A('Hayalet İz','Kendinin bir yankısını hedefin üzerine bırakır. Bir sonraki saldırın yankıdan da gelir.','one','dark',.55,9,'field',{mark:'phantom_echo'}),
   A('Yansıma Değişimi','Yankıyla yer değiştirir; üzerindeki olumsuz etkinin bir kısmını hedefe geri gönderirsin.','one','dark',.35,14,'special',{op:'rogue_mirror_swap',buff:[['evade',2]]}),
   A('İki Gölgenin Darbesi','Yankıyı tüketerek hedefe iki ayrı açıdan vurur. Kör hedefte ikinci darbe savunmayı deler.','one','dark',.8,21,'finisher',{consume:'phantom_echo',finisher:'phantom_echo',hits:2,pierce:.25}),
   A('Boşlukta Kalan','Saldırıdan sonra hayalet kopyan bir tur kalır; sana gelen ilk tek hedef saldırısını üzerine çeker.','self','dark',0,31,'special',{op:'rogue_phantom_guard'})
  ],[
   P('Yankı Ustalığı','Hayalet vuruşu isabet ederse bir sonraki gölge yeteneğinin bekleme süresi kısalır.','on_phantom_hit','echo_cooldown'),
   P('Yanlış Hedef','Hayalet kopya saldırı çektiğinde hedefin saldırı gücü düşer.','on_phantom_guard','misdirect'),
   P('İkiz Gölge','İki farklı daldan gelen yetenek bir yankıyı korur.','on_cross_branch','phantom_preserve')
  ])
 ]},
 cleric:{name:'Rahip',icon:'✚',color:'#d4c17d',desc:'Kutsal mühürler, şifa bağları ve fedakârlığı korumaya dönüştüren inanç.',branches:[
  B('inquisitor','Engizitör','Günahı işaretle, hükmü hazırla ve savunmayı kutsal kararla parçala.','sin_brand','holy',[
   A('Günah Mührü','Hedefi kutsal hükümle damgalar. Damga taşıyan hedefin güçlendirmeleri hüküm büyülerini besler.','one','holy',.7,8,'field',{mark:'sin_brand'}),
   A('İtiraf Ateşi','Hedefin bir güçlendirmesini yakar; silinen güçlendirme kutsal yanmaya dönüşür.','one','holy',.85,13,'special',{op:'cleric_confession',st:[['burn',.35,2]]}),
   A('Hüküm İnişi','Günah mührünü tüketerek hedefin üzerindeki güçlendirme sayısına göre kutsal darbe indirir.','one','holy',1.2,19,'finisher',{consume:'sin_brand',finisher:'judgment',st:[['defdn',.4,3]]}),
   A('Son İtiraz','Öldürülmek üzere olan bir düşmana hüküm vurur; hedef hayatta kalırsa bir tur boyunca hasar veremez.','one','holy',1.6,30,'special',{op:'cleric_last_appeal',exec:.22})
  ],[
   P('İnanç Soruşturması','Güçlendirme silindiğinde mana kazanırsın.','on_buff_strip','faith_mana'),
   P('Hüküm Hafızası','Günah mührü taşıyan hedefe başka bir daldan vurduğunda kutsal damga uzar.','on_cross_branch','sin_extend'),
   P('Adil Karar','Boss hedefe hüküm kombosu uygulandığında takımın kötü etkilerinden biri temizlenir.','on_boss_combo','judgment_cleanse')
  ]),
  B('oracle','Kâhin','Gelecek hamleyi oku, korunmayı önceden hazırla ve tehlikeyi müttefiklere dağıt.','oracle_omen','spirit',[
   A('Kötü Alamet','Bir düşmana alamet koyar. Hedefin bir sonraki saldırısı gerçekleştiğinde alamet patlayıp gücünü düşürür.','one','holy',.35,8,'field',{mark:'oracle_omen'}),
   A('Önsezi','Takımın alacağı bir sonraki doğrudan darbeyi önceden görür; en ağır darbeyi alan müttefike kalkan verir.','allies','holy',0,13,'special',{op:'cleric_foresight',buff:[['shield',2]]}),
   A('Gelecekten Borç','Alametli hedefin saldırısını geciktirir; gecikme süresince yapılan ilk saldırı kritik fırsat kazanır.','one','wind',.7,19,'finisher',{consume:'oracle_omen',finisher:'omen_replay',st:[['slow',.6,2]]}),
   A('Kaderin Düğümü','Bir müttefikin düşeceği darbeyi takımın üzerine paylaştırır; tek kişide birikmiş hasarı böler.','allies','holy',0,30,'special',{op:'cleric_fate_knot'})
  ],[
   P('Önceden Görüş','Önseziyle korunan müttefik iyileştirildiğinde kalkanı bir tur uzar.','on_foresight_heal','omen_shield'),
   P('Kader Çentiği','Alamet patladığında hedefin sonraki kritik saldırısı engellenir.','on_omen_burst','deny_crit'),
   P('Paylaşılan Yazgı','Takım hasarı paylaştırıldığında inanç kaynağın yenilenir.','on_damage_share','fate_resource')
  ]),
  B('lifebinder','Yaşam Bağlayıcı','Müttefikleri birbirine bağla; şifayı taşır ve fazla canı koruyucu güce dönüştür.','life_thread','water',[
   A('Yaşam İpi','İki müttefik arasında bağ kurar. Bağlı hedeflerden biri iyileştiğinde diğeri küçük bir pay alır.','allies','water',0,10,'field',{mark:'life_thread'}),
   A('Fazla Can Dokuması','Bir müttefiki iyileştirir; tam canı aşan miktarını kalkan olarak örer.','ally','holy',0,14,'special',{op:'cleric_overheal_weave',heal:1.0}),
   A('Bağ Koparma','Yaşam ipini tüketerek bağlı müttefikleri arındırır; alınan hasarın bir kısmı iyileştirmeye dönüşür.','allies','water',0,20,'finisher',{consume:'life_thread',finisher:'purify',cure:1}),
   A('Yaşam Ağı','Takımın tamamını kısa süreli bağlar; bir müttefike uygulanan şifa ve koruma diğerlerine kısmen yayılır.','allies','holy',0,32,'special',{op:'cleric_life_network'})
  ],[
   P('Şifa Artığı','Fazla can kalkanı oluşturduğunda hedefin üzerindeki en yeni kötü etki silinir.','on_overheal','overflow_cleanse'),
   P('Bağlı Nabız','Yaşam bağı üzerindeki iki hedef de hayattaysa tur sonunda küçük şifa alır.','on_life_link_turn','linked_regen'),
   P('Kırılmayan İp','Bağlı bir hedef öldüğünde bağ diğer müttefiklere aktarılır.','on_linked_death','transfer_life_thread')
  ]),
  B('exorcist','Ruh Kovucu','Lanetleri sök, karanlık izleri kov ve temizlenen gücü kutsal darbeye çevir.','exorcist_seal','shadow',[
   A('Kara Mühür','Hedefin üzerine bir lanet mührü bırakır; her kötü etki mührü besler.','one','dark',.6,9,'field',{mark:'exorcist_seal',st:[['atkdn',.3,3]]}),
   A('Ruh Sökümü','Hedefin en güçlü olumsuz etkisini kaldırıp etkisinin bir kısmını kendine direnç olarak alırsın.','one','holy',.35,13,'special',{op:'cleric_spirit_unbind',cure:1}),
   A('Mührü Dağıt','Kara mührü tüketir; temizlenen her olumsuz etki hedefe kutsal hasar olarak döner.','one','holy',1.05,20,'finisher',{consume:'exorcist_seal',finisher:'purify'}),
   A('Son Sürgün','Bir düşmanı karanlık etkilerinden koparır; boss olmayan hedefte bir tur eylem yapmasını engeller.','one','holy',1.2,31,'special',{op:'cleric_final_exile',st:[['stun',.35,1]]})
  ],[
   P('Arınma Yankısı','Bir kötü etki sildiğinde takımın en düşük canlı üyesi iyileşir.','on_cleanse','cleanse_heal'),
   P('Ruh Kalkanı','Lanetli hedeften hasar aldığında kendine güçlendirilmiş bir ruh kalkanı alırsın.','on_cursed_hit','spirit_ward'),
   P('Karanlığa Karşı','Karanlık etkiler temizlendiğinde kutsal hasarın kısa süre artar.','on_dark_cleanse','holy_retribution')
  ]),
  B('templar','Kutsal Muhafız','Ön hatta kutsal bir siper kur, saldırıyı em ve takımına güvenli alan aç.','templar_aegis','ward',[
   A('Aegis Halkası','Takımın etrafına koruyucu bir halka koyar. Halkanın altındaki ilk darbeler zayıflar.','allies','holy',0,12,'field',{mark:'templar_aegis',buff:[['defup',2]]}),
   A('Kutsal Müdahale','En düşük canlı müttefikin üzerine geçici bir kalkan aktarır; kendin hasarın bir kısmını üstlenirsin.','ally','holy',0,14,'special',{op:'cleric_intervene',buff:[['shield',3]]}),
   A('Halka Patlaması','Aegis halkasını tüketerek emdiği darbeyi düşmanlara geri gönderir.','all','holy',.85,21,'finisher',{consume:'templar_aegis',finisher:'blast',st:[['stun',.18,1]]}),
   A('Kale Duası','Takımın tüm koruma etkilerini yeniler; kalkanı olmayan müttefike küçük bir kutsal siper verir.','allies','holy',0,32,'special',{op:'cleric_fortress_prayer'})
  ],[
   P('Siperin Bedeli','Müdahale sırasında üstlendiğin hasarın bir kısmı inanç kaynağına döner.','on_intervene','intervene_resource'),
   P('Aegis Öğretisi','Aegis altındaki müttefik kötü etki aldığında kalkanı yenilenir.','on_aegis_debuff','aegis_refresh'),
   P('Kutsal Çember','Halka patlaması birden fazla hedefe isabet ederse takımın can yeniler.','on_aegis_blast','ring_heal')
  ]),
  B('martyr','Adanmış','Canını ve gücünü feda ederek müttefikleri kurtar; bedeli inançla geri kazan.','martyr_vow','blood',[
   A('Adanmışlık Yemini','Canının bir bölümünü feda ederek takımına koruma verirsin. Ödenen bedel sonraki şifaya eklenir.','allies','holy',0,8,'sacrifice',{op:'cleric_vow',hpCost:.06,buff:[['shield',2]]}),
   A('Acıyı Taşı','Seçtiğin müttefikin üzerindeki kötü etkileri kendine aktarır. Üstlendiğin her etki, Kefaret Işığı için bir adanmışlık yükü oluşturur.','ally','holy',0,13,'special',{op:'cleric_take_wounds',cure:1}),
   A('Kefaret Işığı','Yemin ve taşıdığın kötü etkilerden biriken adanmışlık yükünü tüketir; takımı iyileştirir, kötü etkileri temizler, kalkan ve yenilenme sağlar.','allies','holy',0,21,'finisher',{consume:'martyr_vow',finisher:'purify',heal:.7,buff:[['regen',2]]}),
   A('Son Adanış','Canın kritik seviyedeyken bir müttefili ölümden döndürür; kendin kısa süre savunmasız kalırsın.','dead','holy',0,34,'special',{op:'cleric_last_devotion',revive:.45})
  ],[
   P('Acı Payı','Üstlendiğin her olumsuz etki sonraki şifanın gücünü yükseltir.','on_take_wound','pain_to_heal'),
   P('Adanmış Kalp','Canın düşükken müttefik iyileştirdiğinde kendin de küçük bir pay alırsın.','on_low_health_heal','martyr_self_heal'),
   P('Kefaret Sonrası','Kefaret kullandıktan sonra bir tur boyunca takımın aldığı hasar azalır.','on_redemption','redemption_guard')
  ])
 ]},
 lancer:{name:'Mızrakçı',icon:'⟐',color:'#c99a65',desc:'Mızrak menzili, hücum momentumu ve safları delip geçen taktik ustalığı.',branches:[
  B('dragoon','Ejder Süvarisi','Yukarıdan inen darbeler, alevli iniş ve havada hazırlanan hücumlar.','dragon_brand','fire',[
   A('Ejder Damgası','Hedefin üzerine ejder damgası işler. Sonraki hücum damgayı alevli bir iz hâline getirir.','one','fire',.75,9,'field',{mark:'dragon_brand',st:[['burn',.35,2]]}),
   A('Göğe Sıçra','Bir tur havada hazırlanırsın; bu sırada gelen ilk saldırıdan kaçınır, iniş vuruşunu güçlendirirsin.','self','wind',0,13,'stance',{stance:'dragoon_air',buff:[['evade',1],['atkup',2]]}),
   A('Ejder İnişi','Damgalı hedefe havadan iner; damga tüketilir ve alevli şok dalgası çevreye yayılır.','all','fire',1.0,22,'finisher',{consume:'dragon_brand',finisher:'leap',st:[['burn',.4,2]]}),
   A('Kanat Kıran','Uçan veya şarj olan düşmanı yere indirir; diğer hedeflerin hücum düzenini de bozar.','all','fire',.85,31,'special',{op:'lancer_grounding_strike',st:[['stun',.2,1]]})
  ],[
   P('Ejder Refleksi','Havada hazırlık tamamlandığında sonraki mızrak vuruşu zırh deler.','on_air_prepare','dragon_pierce'),
   P('Kül Kanadı','Alevli inişten sonra kendine küçük bir kalkan kazanırsın.','on_dragon_landing','ash_shield'),
   P('Yüksekten Bakış','Boss olmayan hedefin saldırı hazırlığını havadayken görürsün.','on_air_prepare','air_read')
  ]),
  B('spearwall','Mızrak Duvarı','Menzilini kullanarak ön hattı sabitle; yaklaşan saldırıyı duvar gibi karşıla.','spear_line','steel',[
   A('Uç Duvarı','Ön safta savunma hattı kurar. Saldırı hazırlayan düşman duvara çarparsa sersemler.','all','phys',.45,10,'field',{mark:'spear_line',st:[['slow',.45,2]]}),
   A('Sabit Mızrak','Savunmaya geçip yaklaşan ilk düşmana karşı delici bir karşılık hazırlarsın.','self','phys',0,13,'stance',{stance:'spearwall',buff:[['defup',3]]}),
   A('Saf Kırılması','Mızrak hattını ileri iter; hattın önündeki düşmanların savunma düzeni bozulur.','all','phys',.95,21,'finisher',{consume:'spear_line',finisher:'linebreak',pierce:.35}),
   A('Geçit Tut','Takımın en düşük canlı üyesini mızrak hattının arkasına alır; ona gelen sonraki darbe sana yönelir.','ally','phys',0,31,'special',{op:'lancer_hold_passage',buff:[['shield',2]]})
  ],[
   P('Uzun Uç','Mızrak hattına giren düşmana karşı ilk vuruşun bekleme süresi kısalır.','on_line_entry','long_reach'),
   P('Sabit Ayak','Savunma duruşundayken aldığın hasar kararlılık kaynağına dönüşür.','on_guard_hit','steadfast_resource'),
   P('Arka Saf Koruması','Geçit Tut ile koruduğun müttefik iyileştirildiğinde sen de iyileşirsin.','on_intercept_heal','rear_guard_heal')
  ]),
  B('impaler','Kazıkçı','Hedefi sabitle, kanamasını derinleştir ve delici darbeyle hareket alanını kapat.','impaler_pin','blood',[
   A('Damar Kazığı','Hedefi zemine sabitleyen bir mızrak darbesi indirir; kanama başlatır.','one','phys',1.0,9,'field',{mark:'impaler_pin',st:[['bleed',.65,3],['slow',.45,2]]}),
   A('Yara Açısı','Kanayan hedefin yanından vurur; hedefin savunma güçlendirmesi varsa etkisini parçalar.','one','phys',.8,13,'special',{op:'lancer_wound_angle',pierce:.35}),
   A('Kazığa Al','Kazık işaretini tüketir. Hedef kaçmaya veya güç toplamaya çalışıyorsa bu eylemi kesip ağır hasar verirsin.','one','phys',1.45,21,'finisher',{consume:'impaler_pin',finisher:'pin_execution',st:[['stun',.28,1]]}),
   A('Kanlı Hat','Kanayan hedefin arkasındaki düşmanlara mızrak hattı boyunca delici hasar taşır.','all','phys',.9,32,'special',{op:'lancer_bloodline',pierce:.45})
  ],[
   P('Atardamar Bilgisi','Kanayan hedefe vurduğunda onun iyileştirme aldığı miktar azalır.','on_bleed_hit','healing_cut'),
   P('Kazıkçı Sabri','Sabitlediğin hedef serbest kalana kadar sonraki mızrak vuruşun kritik şans kazanır.','on_pin_hold','pin_crit'),
   P('Kanlı Hatırlatma','Kazığa alınmış hedef öldüğünde kan izi komşu hedefe taşınır.','on_pin_kill','pin_spread')
  ]),
  B('tempest','Gök Mızrağı','Mızrak ucunda statik yük biriktir ve isabetleri yıldırım zincirine bağla.','lance_static','storm',[
   A('Şimşek Ucu','Mızrağın ucuna statik yük alır. İlk isabet hedefte iletken iz bırakır.','one','thun',.85,9,'field',{mark:'lance_static'}),
   A('İletken Dönüş','İşaretli hedefe geri dönen mızrak enerjisi yakındaki düşmana sıçrar.','one','thun',.65,14,'special',{op:'lancer_arc_return'}),
   A('Gök Zinciri','Statik izi tüketerek hedefler arasında üç aşamalı yıldırım zinciri kurar.','all','thun',.95,22,'finisher',{consume:'lance_static',finisher:'lance_chain',st:[['stun',.18,1]]}),
   A('Fırtına Deliği','Düşmanın savunma hattını elektrik yüküyle açar; elektrikli hedeflerden gelen karşılık hasarı azalır.','all','thun',.8,33,'special',{op:'lancer_storm_breach',st:[['defdn',.35,2]]})
  ],[
   P('Yıldırım Ölçüsü','Zincir isabetleri arttıkça sonraki delici saldırının gücü artar.','on_lightning_chain','storm_scale'),
   P('Statik Zırh','Elektrik kombosu yaptığında kendine kısa süreli savunma alırsın.','on_storm_combo','static_armor'),
   P('Gökten Dönüş','Yıldırım sıçraması öldürürse mızrak ucundaki yük korunur.','on_chain_kill','keep_charge')
  ]),
  B('cavalry','Atlı Hücum','Momentum biriktir, hedefin üstünden geç ve saldırıyı hareketinle tamamla.','cavalry_mark','wind',[
   A('Yol Açan Hücum','Hedefe hücum eder; hedef savunma kuruyorsa kalkanın bir bölümünü aşar.','one','phys',1.0,9,'field',{mark:'cavalry_mark',pierce:.25}),
   A('Dörtnala Toplan','Bir tur boyunca hareket momentumu biriktirirsin. Sonraki yetenek alan etkisine dönüşebilir.','self','wind',0,13,'special',{op:'lancer_gallop',buff:[['haste',2]]}),
   A('Geçip Giden','Hücum izini tüketir; ilk hedefe vurduktan sonra ikinci hedefe daha düşük güçte devam eder.','all','phys',1.0,20,'finisher',{consume:'cavalry_mark',finisher:'rush'}),
   A('Atlı Çember','Düşman grubunun etrafında dolaşır; takımın aldığı ilk alan hasarını dağıtır.','allies','wind',0,30,'special',{op:'lancer_cavalry_ring',buff:[['evade',2]]})
  ],[
   P('Dörtnala Nefes','Momentum biriktirirken kaynak yenilenir.','on_gallop','gallop_resource'),
   P('Geçiş Açısı','Hücumla öldürdüğün hedefin arkasındaki düşmana iz kalır.','on_charge_kill','charge_transfer'),
   P('Atlı Denge','Hız etkisi altındayken savunma kıran yeteneklerin hedefi yavaşlatır.','on_haste_hit','mounted_control')
  ]),
  B('linebreaker','Hat Delici','Düşman dizilimini parçala; tek hedef yerine safın içindeki bağlantıları hedef al.','line_fracture','steel',[
   A('Saf Çivisi','Öndeki hedefe çivi gibi saplanır; arkasındaki düşman da savunma açığı alır.','one','phys',.95,9,'field',{mark:'line_fracture',st:[['defdn',.35,3]]}),
   A('Yan Hat Kesiti','Hedefin arkasındaki zayıf düşmanı seçer; zırhı yüksek hedefin arkasına ulaşır.','one','phys',.75,14,'special',{op:'lancer_flank_pierce',pierce:.5}),
   A('Safı Yar','Saf çivisini tüketerek düşman hattı boyunca delici bir dalga gönderir.','all','phys',1.05,22,'finisher',{consume:'line_fracture',finisher:'projectile',pierce:.45}),
   A('Kırık Düzen','Düşmanların savunma güçlendirmelerini parçalar; koruma etkileri birbirine aktarılmaz.','all','phys',.65,33,'special',{op:'lancer_break_formation',st:[['defdn',.5,3]]})
  ],[
   P('Dizilim Okuma','Birden fazla düşmana zırh açığı uygulandığında sonraki alan saldırın güçlenir.','on_multi_fracture','formation_bonus'),
   P('Arka Hat Gözü','Ön hedefe vurduğunda arka sıradaki en düşük canlı hedef işaretlenir.','on_front_hit','rear_mark'),
   P('Kırılan Saf','Savunma güçlendirmesi kaldırılan hedefe karşı mızrak yeteneklerinin bedeli azalır.','on_defence_strip','line_discount')
  ])
 ]},
 druid:{name:'Druid',icon:'❧',color:'#8dbb79',desc:'Kök, biçim, yaşam döngüsü ve doğanın farklı mevsimlerini savaş aracına dönüştürür.',branches:[
  B('rootwarden','Kök Muhafızı','Düşmanı toprağa bağla; kökleri biriktir ve alanı hareket edilemez hâle getir.','druid_root','root',[
   A('Kök İzi','Hedefin ayaklarına kök salar; yavaşlayan hedef sonraki toprak büyüsüne daha açık olur.','one','earth',.65,8,'field',{mark:'druid_root',st:[['slow',.7,3]]}),
   A('Yeraltı Sarmaşığı','Kök izini büyütüp hedefin savunma artışını toprağa çeker.','one','earth',.45,12,'special',{op:'druid_underground_vine',st:[['defdn',.35,2]]}),
   A('Kök Kırılması','Biriken kökleri yerden söker; sabit hedefe sersemletme ve ek hasar verir.','one','earth',1.25,19,'finisher',{consume:'druid_root',finisher:'shatter',st:[['stun',.25,1]]}),
   A('Orman Kapanı','Düşman grubunun altına kök ağı kurar; ilk düşen hedef ağın tamamını tetikler.','all','earth',.75,29,'special',{op:'druid_forest_snare',st:[['slow',.6,3]]})
  ],[
   P('Kök Hafızası','Kök ile sabitlenen hedefe başka daldan vurduğunda kök süresi uzar.','on_cross_branch','root_extend'),
   P('Toprak Nefesi','Kök kapanı tetiklendiğinde küçük bir can yenilenmesi alırsın.','on_root_trigger','earth_regen'),
   P('Derin Kök','Boss olmayan hedef aynı savaşta ikinci kez sabitlenirse eylemi gecikir.','on_repeat_root','deep_root')
  ]),
  B('stormcaller','Fırtına Çağıran','Rüzgâr ve şimşeği birleştir; doğa alanını yükleyip zincirleme patlat.','druid_tempest','storm',[
   A('Fırtına Tohumu','Hedefin üzerinde küçük bir fırtına tohumu bırakır; başka elementle beslendiğinde büyür.','one','thun',.7,8,'field',{mark:'druid_tempest'}),
   A('Rüzgâr Yönü','Fırtınanın yönünü değiştirerek düşman grubunu zayıf hedefe doğru toplar.','all','wind',.35,13,'special',{op:'druid_wind_shift',st:[['slow',.4,2]]}),
   A('Şimşek Hasadı','Fırtına tohumunu tüketir ve yüklü hedeflerden yıldırım sıçratır.','all','thun',.95,20,'finisher',{consume:'druid_tempest',finisher:'storm_harvest',st:[['stun',.15,1]]}),
   A('Mevsim Fırtınası','Fırtınanın elementini son kullandığın doğa büyüsüne göre değiştirir; alanın etkisi de buna göre evrilir.','all','wind',.8,31,'special',{op:'druid_season_storm'})
  ],[
   P('Bulut Hafızası','Fırtına tohumu bir başka elementle beslendiğinde mana yenilenir.','on_storm_feed','storm_mana'),
   P('Rüzgârın Dönüşü','Yavaşlayan hedefe şimşek sıçrattığında sıradaki doğa büyüsü hızlanır.','on_slow_lightning','wind_accelerate'),
   P('Mevsim Döngüsü','Aynı elementle iki tur üst üste saldırmazsan sonraki element hasarın yükselir.','on_element_cycle','season_mastery')
  ]),
  B('lifegrower','Yaşam Filizi','Şifayı büyüt, fazla yaşamı köke dönüştür ve takımın yaralarını birlikte taşı.','druid_lifebloom','water',[
   A('Yaşam Filizi','Bir müttefike filiz yerleştirir. Filiz sahibi hasar aldığında küçük bir yenilenme başlar.','ally','water',0,9,'field',{mark:'druid_lifebloom',heal:.35,buff:[['regen',2]]}),
   A('Besleyici Yağmur','Takımın üzerindeki yenilenmeleri büyütür; fazla şifa filizlere eklenir.','allies','water',0,14,'special',{op:'druid_nourish_rain',heal:.45}),
   A('Çiçek Açımı','Filizleri tüketip müttefiklere büyük şifa verir; filiz sahibi olmayanlar daha az alır.','allies','holy',0,21,'finisher',{consume:'druid_lifebloom',finisher:'bloom_convert',heal:.75}),
   A('Koru Yaşamı','Takımı bir yaşam ağına bağlar. Bir müttefik tam cana ulaştığında fazla şifa diğerine akar.','allies','water',0,33,'special',{op:'druid_grove_life'})
  ],[
   P('Filiz Hafızası','Filiz taşıyan müttefik iyileştirildiğinde kaynak kazanırsın.','on_bloom_heal','bloom_resource'),
   P('Çiçek Koruması','Fazla şifa kalkan oluşturduğunda hedefin üzerindeki yavaşlama silinir.','on_overheal','bloom_cleanse'),
   P('Kökten Gelen','Bir müttefik düştüğünde yaşam filizi başka bir müttefike aktarılır.','on_ally_death','bloom_transfer')
  ]),
  B('wildshaper','Yaban Biçimci','Farklı biçimlerle saldırı, savunma ve kaynak yönetimini değiştir.','druid_form','spirit',[
   A('Boynuzlu Biçim','Boynuzlu koruyucu biçimine geçersin; sonraki saldırıların sersemletme yerine savunma kırar.','self','earth',0,10,'stance',{stance:'horned_form',buff:[['defup',2]]}),
   A('Pençe Biçimi','Yırtıcı biçime geçersin; bir sonraki tek hedef saldırın kanama uygular ve can yeniler.','self','phys',0,12,'special',{op:'druid_claw_form',buff:[['atkup',2]]}),
   A('Tüy Biçimi','Ruh kuşu biçimine geçerek kaçınma kazanırsın; sonraki büyün başka bir elemente dönüşür.','self','wind',0,17,'special',{op:'druid_feather_form',buff:[['evade',2],['haste',1]]}),
   A('Yabanın Gerçek Yüzü','Seçtiğin biçimin biriktirdiği izi tüketerek farklı bir sonuca dönüşür: koruma, kanama veya element patlaması.','one','phys',1.3,30,'special',{op:'druid_primal_aspect'})
  ],[
   P('Biçim Hafızası','Biçim değiştirdikten sonra başka bir daldan yetenek kullanırsan dönüşüm süresi uzar.','on_cross_branch','form_extend'),
   P('Yaban İçgüdüsü','Yırtıcı biçimde öldürme yaptığında can kazanırsın.','on_claw_kill','wild_heal'),
   P('Ruh Derisi','Kuş biçiminde kaçındığın ilk saldırı küçük bir kaynak yeniler.','on_feather_dodge','feather_resource')
  ]),
  B('thornkeeper','Diken Bekçisi','Diken alanları kur, düşmanın saldırısını kendi aleyhine çevir ve toksin yay.','druid_thorn','venom',[
   A('Diken Tacı','Hedefe diken tacı yerleştirir. Hedef saldırdığında dikenler saldırgana geri döner.','one','earth',.55,9,'field',{mark:'druid_thorn',st:[['bleed',.35,3]]}),
   A('Yaprak Zırhı','Müttefiklerin üzerine yaprak zırhı örer; ilk alınan darbe diken karşılığı üretir.','allies','earth',0,14,'special',{op:'druid_leaf_armor',buff:[['defup',2]]}),
   A('Diken Yağmuru','Diken tacı taşıyan hedefleri tüketir; dikenleri diğer düşmanlara fırlatır.','all','phys',.85,21,'finisher',{consume:'druid_thorn',finisher:'projectile',st:[['bleed',.35,2]]}),
   A('Zehirli Çiçeklenme','Diken alanını toksik çiçeklere dönüştürür; kanayan hedefler zehri daha hızlı taşır.','all','dark',.8,32,'special',{op:'druid_poison_bloom',st:[['poison',.45,3]]})
  ],[
   P('Diken Belleği','Diken karşılığı verdiğinde hedefin kanama süresi uzar.','on_thorn_react','thorn_bleed'),
   P('Yaprakların Siperliği','Yaprak zırhı bir darbeyi emerse takımın küçük şifa kazanır.','on_leaf_block','leaf_heal'),
   P('Çiçek Tozu','Zehirli çiçeklenme birden çok hedefi etkilerse sonraki doğa büyüsü ucuzlar.','on_poison_bloom','pollen_discount')
  ]),
  B('mooncaller','Ay Çağıran','Ay fazlarını değiştir, gecikmiş ışık darbeleri hazırla ve yankıları yönet.','druid_moon','echo',[
   A('Hilal Damgası','Hedefe hilal damgası koyar. Ay ışığı ve karanlık yetenekleri damgayı farklı biçimde etkiler.','one','holy',.65,9,'field',{mark:'druid_moon'}),
   A('Ayın Karanlık Yüzü','Damgalı hedefin güçlendirmelerini gölgeler; bir güçlendirme varsa körlük uygular.','one','dark',.45,14,'special',{op:'druid_dark_moon',st:[['blind',.4,2]]}),
   A('Dolunay Yankısı','Hilal damgasını tüketir; ay ışığının yankısı aynı hedefe ikinci bir darbe indirir ve onu yavaşlatır.','one','holy',1.0,22,'finisher',{consume:'druid_moon',finisher:'echo'}),
   A('Tutulma','Ayın iki yüzünü birleştirir; damgalı düşmanlardan biri ölürse kalan tüm damgalar patlar.','all','dark',1.0,34,'special',{op:'druid_eclipse'})
  ],[
   P('Ay Takvimi','Ateş veya karanlık yerine kutsal büyü kullandığında ay fazı değişir ve mana yenilenir.','on_moon_phase','moon_mana'),
   P('Tutulma Payı','Yankı vuruşu gerçekleştiğinde takımın en düşük canlı üyesi iyileşir.','on_moon_echo','eclipse_heal'),
   P('Gecenin Hafızası','Kör hedefe vurduğunda hilal damgası bir tur daha kalır.','on_blind_hit','moon_extend')
  ])
 ]},
 monk:{name:'Keşiş',icon:'☯',color:'#d0ae78',desc:'Ki ritmi, karşı hamle, nefes ve basınç noktalarıyla rakibin temposunu yönetir.',branches:[
  B('flow','Akış Ustası','Farklı hamleleri doğru sıraya koy; tekrara düşmeden kombo ritmi oluştur.','monk_flow','wind',[
   A('İlk Nefes','Bir kombo ritmi başlatır. Sonraki yeteneğin başka bir daldansa akış yükü kazanırsın.','self','wind',0,6,'field',{mark:'monk_flow'}),
   A('Denge Değişimi','Akış sürerken saldırıdan savunmaya geçersin; bir sonraki darbeyi karşılamaya hazırlanırsın.','self','phys',0,10,'stance',{stance:'flow_guard',buff:[['evade',1],['defup',1]]}),
   A('Üçüncü Vuruş','Üç farklı daldan hamle yaptıysan akış yüklerini tüketip hedefe zincir kombo indirirsin.','one','phys',1.3,18,'finisher',{consume:'monk_flow',finisher:'whirl',hits:2}),
   A('Kusursuz Akış','Kombo zincirini sonlandırır; kaç farklı dal kullandıysan o kadar farklı etki üretir.','one','wind',1.1,28,'special',{op:'monk_perfect_flow'})
  ],[
   P('Ritim Sayacı','Farklı daldan gelen her hamle bir akış yükü saklar.','on_cross_branch','flow_stack'),
   P('Boş Adım','Bir tur saldırmazsan sonraki hamlenin kaynak maliyeti azalır.','on_wait_turn','empty_step'),
   P('Üçüncü Nefes','Üçüncü farklı yetenekten sonra kaçınma kazanırsın.','on_three_skills','third_breath')
  ]),
  B('ironfist','Demir Yumruk','Dengeyi boz, sersemletme penceresi aç ve ağır darbeyi doğru anda indir.','monk_stagger','steel',[
   A('Denge Kırığı','Hedefin dengesini sarsar. Üst üste gelen farklı saldırılar sersemletme eşiğini yükseltir.','one','phys',.8,8,'field',{mark:'monk_stagger'}),
   A('Taş Avuç','Düşmanın savunma duruşunu dağıtır; kalkanı varsa etkisini azaltır.','one','phys',1.0,13,'special',{op:'monk_stone_palm',pierce:.3}),
   A('Dağ Çöküşü','Denge işaretini tüketerek ağır bir avuç darbesi indirir. Sersemlemiş hedefin kontrolü daha uzun sürer.','one','phys',1.55,20,'finisher',{consume:'monk_stagger',finisher:'stagger',st:[['stun',.35,1]]}),
   A('Sarsıntı Dalgası','Denge kaybeden hedefin üzerinden çevreye sarsıntı yayar; yakın düşmanların saldırısı kesilir.','all','earth',.8,31,'special',{op:'monk_quake_wave',st:[['slow',.4,2]]})
  ],[
   P('Denge Okuma','Sersemletilmiş hedefe vurduğunda Ki kazanırsın.','on_stun_hit','ki_on_stun'),
   P('Taş Beden','Denge kırma kombosu sırasında aldığın ilk hasar azalır.','on_stagger_combo','stone_body'),
   P('Dağ Sükûneti','Sersemletme uyguladığında sonraki savunma yeteneğinin süresi artar.','on_stun_apply','mountain_calm')
  ]),
  B('windwalker','Rüzgâr Gezgini','Hareket ve kaçınmayı saldırı temposuna dönüştür; yakalanmadan hedef değiştir.','monk_wind','wind',[
   A('Rüzgâr Eşiği','Bir hedefin yanından geçip rüzgâr izi bırakır; sonraki saldırı hedefe geri döner.','one','wind',.65,8,'field',{mark:'monk_wind'}),
   A('Boşluk Adımı','Saldırıyı tamamen savuşturmayı hedefler; başarılı olursa iki Ki yükü toplarsın.','self','wind',0,12,'special',{op:'monk_void_step',buff:[['evade',2]]}),
   A('Hortum Dönüşü','Rüzgâr izini tüketerek hedeflerin arasından dönen saldırı yapar; her sıçrama yeni hedef seçer.','all','wind',.85,19,'finisher',{consume:'monk_wind',finisher:'wind_vortex'}),
   A('Yere Değmeyen','İki tur boyunca kaçınma sonrası otomatik karşı vuruş yaparsın.','self','wind',0,30,'stance',{stance:'airborne',buff:[['evade',2],['haste',2]]})
  ],[
   P('Rüzgârın Sırrı','Kaçınma başarılı olursa sıradaki saldırının maliyeti azalır.','on_dodge','wind_discount'),
   P('Hafif Adım','Başka bir daldan yetenek kullandığında rüzgâr izi silinmez.','on_cross_branch','wind_preserve'),
   P('Dönen Akım','Hortum kombosu her hedefe ulaştığında Ki yeniler.','on_whirl_hit','whirl_ki')
  ]),
  B('breathkeeper','Nefes Muhafızı','Nefes döngüsüyle Ki üret; biriktirdiğin gücü savunma veya şifaya dönüştür.','monk_breath','water',[
   A('Dört Vuruş Nefesi','Dört aşamalı nefes döngüsü başlatır. Her tur farklı bir eylem yaparsan Ki katmanlanır.','self','water',0,6,'field',{mark:'monk_breath'}),
   A('Nefes Tut','Ki harcamadan bir tur savunma alırsın; sonraki yeteneğin bekleme süresi kısalır.','self','water',0,9,'special',{op:'monk_hold_breath',buff:[['defup',2]]}),
   A('Nefes Boşalt','Biriken Ki katmanlarını tüketerek kendini ve düşük canlı bir müttefiki iyileştirir.','allies','water',0,17,'finisher',{consume:'monk_breath',finisher:'breath_release',heal:.6}),
   A('İç Dinginlik','Tüm kötü etkileri temizler; temizlenen her etki bir Ki katmanı olarak saklanır.','self','holy',0,28,'special',{op:'monk_inner_calm',cure:1})
  ],[
   P('Düzenli Nefes','Nefes döngüsünü bozmazsan tur sonunda Ki yenilenir.','on_breath_cycle','breath_ki'),
   P('Sessiz Akciğer','Nefes tutarken aldığın hasar Ki kaybına neden olmaz.','on_hold_breath_hit','breath_preserve'),
   P('Dinginlikten Güç','Kötü etki temizlediğinde sonraki iyileştirmen güçlenir.','on_cleanse','calm_heal')
  ]),
  B('countermaster','Karşılık Ustası','Rakibin saldırısını bekle, hareketini oku ve vuruşu ona geri gönder.','monk_counter','ward',[
   A('Açık Avuç','Karşılık duruşuna girersin. Sana gelen ilk fiziksel darbe karşılık yükü oluşturur.','self','phys',0,8,'stance',{stance:'counter_palm',buff:[['defup',2]]}),
   A('Bilek Yönlendirme','Hedefin saldırı gücünü kendi üzerine çevirir; saldırı hazırlığı varsa onu bozar.','one','phys',.6,12,'special',{op:'monk_redirect',st:[['atkdn',.4,2]]}),
   A('Ustanın Cevabı','Karşılık yükünü tüketip son fiziksel darbeyi yapan saldırgana emdiğin gücü geri gönderir.','self','phys',0,20,'finisher',{consume:'monk_counter',finisher:'riposte'}),
   A('Boşlukta Yakala','Düşmanın kaçırdığı saldırıyı yakalar; bir sonraki yeteneğin kaynak bedelini sıfırlar.','self','wind',0,31,'special',{op:'monk_catch_miss'})
  ],[
   P('Darbe Hafızası','Karşılık sonrası sonraki saldırın hedefin savunmasını deler.','on_riposte','counter_pierce'),
   P('Bilek Kontrolü','Yönlendirdiğin hedef bir sonraki tur saldırı gücünü geri kazanamaz.','on_redirect','attack_lock'),
   P('Usta Zamanlama','Karşılık başarılı olursa bir Ki yükü daha kazanırsın.','on_counter_success','counter_ki')
  ]),
  B('palmweaver','Basınç Dokuyucu','Basınç noktalarını sırala; tek hedefi içten zayıflat ve hareketini kilitle.','monk_pressure','shadow',[
   A('Yedi Nokta','Hedefe bir basınç işareti koyar. Her farklı saldırı başka bir nokta açar.','one','phys',.55,8,'field',{mark:'monk_pressure'}),
   A('Sinir Kesiti','Basınç noktalarından birini kapatır; hedefin özel yeteneğini geçici olarak zayıflatır.','one','phys',.75,13,'special',{op:'monk_nerve_cut',st:[['slow',.45,2]]}),
   A('Boşluk Vuruşu','Basınç işaretlerini tüketir; hedefin savunma ve saldırı güçlendirmelerini aynı anda bozar.','one','phys',1.3,21,'finisher',{consume:'monk_pressure',finisher:'impact',st:[['defdn',.35,2],['atkdn',.35,2]]}),
   A('Sessiz Sinir','Hedefin hareketini durdurur; boss olmayan düşman bir tur beceri kullanamaz.','one','holy',.45,32,'special',{op:'monk_silent_nerve',st:[['stun',.3,1]]})
  ],[
   P('Basınç Haritası','İşaretli hedefe farklı elementle vurduğunda yeni basınç noktası açılır.','on_pressure_element','pressure_stack'),
   P('Sinir Hafızası','Sersemletilmiş hedefe basınç işareti koymak daha kolaydır.','on_stun_mark','pressure_chance'),
   P('Sessiz Nokta','Basınç kombosu hedefin güçlendirmesini sildiğinde Ki kazanırsın.','on_pressure_strip','pressure_ki')
  ])
 ]},
 bloodknight:{name:'Kan Şövalyesi',icon:'♥',color:'#bf596c',desc:'Kan havuzu, yaşam bedeli, yara hasadı ve ölüm mühürleriyle kendi savaş ekonomisini kurar.',branches:[
  B('reaver','Kızıl Biçici','Kanama aç, yarayı derinleştir ve hasadı yaşam gücüne dönüştür.','blood_wound','blood',[
   A('Damar Açıcı','Hedefin damarını açar. Her tur kan kaybeder ve kan havuzuna öz bırakır.','one','phys',.8,8,'field',{mark:'blood_wound',st:[['bleed',.75,3]]}),
   A('Hasat Kancası','Kanayan hedefi kendine çeker gibi kan özünü emer; verdiğin hasarın bir bölümü can olur.','one','dark',.9,12,'special',{op:'blood_reaver_hook',drain:1}),
   A('Kızıl Hasat','Kan yarasını tüketir. Biriken kan özünü patlatır ve kendini iyileştirir.','one','dark',1.35,20,'finisher',{consume:'blood_wound',finisher:'siphon',drain:1}),
   A('Biçici Çemberi','Bütün kanayan hedefleri aynı hasat zincirine bağlar; biri düştüğünde diğerlerinin kanaması hızlanır.','all','dark',.9,31,'special',{op:'blood_reaper_circle',st:[['bleed',.4,2]]})
  ],[
   P('Yara Açlığı','Kanayan hedefe vurduğunda kan havuzu birikir.','on_bleed_hit','blood_pool'),
   P('Kızıl Doyum','Kan hasadı iyileştirdiğinde sonraki saldırın güçlenir.','on_blood_heal','reaver_power'),
   P('Son Damla','Kanayan hedef öldüğünde kan havuzunun bir kısmı korunur.','on_bleed_kill','keep_blood')
  ]),
  B('bloodguard','Kan Muhafızı','Canını kalkan gibi kullan; alınan darbeyi kanla mühürleyip geri öde.','blood_guard','ward',[
   A('Damar Kalkanı','Canından bir parça koparıp kan kalkanı oluşturur. Kalkan kırıldığında saldırgana kan izi geçer.','self','dark',0,9,'sacrifice',{op:'blood_vein_shield',hpCost:.04,buff:[['shield',3]]}),
   A('Yara Nöbeti','Bir müttefikin aldığı ilk darbeyi üstlenir; hasarın bir bölümü kan havuzuna eklenir.','ally','dark',0,13,'special',{op:'blood_wound_guard'}),
   A('Kızıl Karşılık','Kan kalkanında biriken emilmiş hasarı tüketir ve son saldırganına geri yansıtır.','self','dark',0,20,'finisher',{consume:'blood_guard',finisher:'blood_counter'}),
   A('Yaşam Bedeli','Canını düşük seviyede tutarak daha güçlü savunma ve can çalma kazanırsın.','self','dark',0,31,'stance',{stance:'bloodguard',buff:[['defup',3],['regen',2]]})
  ],[
   P('Kan Zırhı','Kan kalkanı kırıldığında bir tur boyunca alınan hasar azalır.','on_blood_shield_break','blood_armor'),
   P('Damar Nöbeti','Üstlendiğin hasar kan havuzuna eklenir.','on_intercept','blood_reserve'),
   P('Kırmızı Duvar','Canın kritik seviyedeyken kalkan yeteneklerin daha az can öder.','on_low_health','blood_cost_reduce')
  ]),
  B('leech','Yaşam Sülüğü','Düşmandan yaşam çek, kan havuzunu dengele ve uzun savaşta ayakta kal.','leech_mark','drain',[
   A('Öz Çekiş','Hedefin yaşam özünü işaretler. Hasar verdikçe işaret kan havuzuna öz gönderir.','one','dark',.75,8,'field',{mark:'leech_mark'}),
   A('Açlık Dili','Canı yüksek hedefin yaşam özünü çalar; düşük canlı hedefte ise mana/kan kaynağı çeker.','one','dark',.65,12,'special',{op:'blood_hunger_tongue',drain:1}),
   A('Sülük Sarmalı','Yaşam işaretini tüketip hedefin canını kendine bağlar; verilen hasar iyileştirmeye dönüşür.','one','dark',1.15,19,'finisher',{consume:'leech_mark',finisher:'siphon',drain:1}),
   A('Doymuş Kalp','Kan havuzun doluysa takımın en düşük canlı üyesine yaşam payı aktarır.','allies','dark',0,29,'special',{op:'blood_sated_heart'})
  ],[
   P('Sülük Hafızası','Can çalma yaptığında kan havuzunun üst sınırı geçici olarak artar.','on_lifesteal','leech_capacity'),
   P('Açlık Döngüsü','Canın doluyken can çalma gücü fazlası kan havuzuna dönüşür.','on_overheal','leech_overflow'),
   P('Doymayan Öz','Bir düşmanı can çalarak öldürürsen bekleme süresi olan bir yeteneğin süresi azalır.','on_leech_kill','leech_cooldown')
  ]),
  B('hemomancer','Kan Büyücüsü','Kan rünleri yaz, yaşam bedeli öde ve rünleri büyü enerjisine dönüştür.','blood_rune','rune',[
   A('Damar Rünü','Hedefin üzerine kan rünü kazır. Rün fiziksel ve karanlık saldırılarla farklı biçimde parlar.','one','dark',.65,9,'field',{mark:'blood_rune',st:[['bleed',.45,3]]}),
   A('Kanın Yazısı','Canından bir parça ödeyerek rünü güçlendirir; rün artık başka rünlerle reaksiyona girer.','self','dark',0,13,'sacrifice',{op:'blood_rune_inscribe',hpCost:.035}),
   A('Kızıl Denklem','Kan rününü tüketir; hedefteki kanama ve savunma açığı tek bir patlamada birleşir.','one','dark',1.25,20,'finisher',{consume:'blood_rune',finisher:'blood_rune'}),
   A('Damar Ağı','Tüm düşmanlara rün bağı atar; bir hedefteki kanama diğer hedeflere zayıf yankı gönderir.','all','dark',.75,32,'special',{op:'blood_vein_network',st:[['bleed',.35,2]]})
  ],[
   P('Rün Beslemesi','Can bedeli ödediğinde mana/kan kaynağı yerine rün yükü de kazanırsın.','on_hp_cost','rune_charge'),
   P('Kızıl Yazıt','Rün patlaması kanama tüketmez; yalnızca bir katmanı harcar.','on_rune_burst','preserve_bleed'),
   P('Damar Geometrisi','İki farklı rün hedefte buluşursa sonraki rün ücretsiz olur.','on_dual_rune','free_rune')
  ]),
  B('gravebrand','Mezar Damgası','Ölüm ve lanet işaretleriyle hedefin gücünü söndür; düşenlerden karanlık miras al.','grave_mark','shadow',[
   A('Mezar Damgası','Hedefin üzerine ölüm damgası koyar. Hedef güçlendirme aldıkça damga ağırlaşır.','one','dark',.75,9,'field',{mark:'grave_mark',st:[['atkdn',.3,3]]}),
   A('Soğuk Mezar','Damgalı hedefin yenilenmesini durdurur; varsa yenilenme etkisini canına çevirirsin.','one','dark',.5,13,'special',{op:'blood_cold_grave',st:[['slow',.55,2]]}),
   A('Mezar Açımı','Damgayı tüketerek hedefin üzerindeki yenilenme ve kalkanı söküp karanlık hasara çevirir.','one','dark',1.35,21,'finisher',{consume:'grave_mark',finisher:'grave_siphon',pierce:.35}),
   A('Ölülerin Borcu','Düşen düşmanların karanlık özünü toplar; öz takımın kaynak kaybını telafi eder.','allies','dark',0,32,'special',{op:'blood_dead_debt'})
  ],[
   P('Mezar Hafızası','Damgalı hedef güçlendirme aldığında saldırı gücünden bir parça kaybeder.','on_mark_buff','grave_suppress'),
   P('Ölü Borcu','Düşman öldüğünde kan havuzun boşsa küçük bir miktar doldurur.','on_kill','grave_reserve'),
   P('Soğuk Mühür','Yenilenme silinen hedefe karşı karanlık hasarın artar.','on_regen_strip','grave_damage')
  ]),
  B('covenant','Kan Yemini','Yaşamından vazgeç, takımına güç aktar ve bedeli hasatla geri al.','blood_oath','sacrifice',[
   A('Kan Yemini','Canını ödeyerek takımın saldırısını güçlendirir. Ödenen can kan havuzuna yazılır.','allies','dark',0,9,'sacrifice',{op:'blood_oath',hpCost:.055,buff:[['atkup',2]]}),
   A('Acı Paylaşımı','Bir müttefike gelen zararın bir kısmını üstlenir; üstlendiğin hasar sana kan gücü verir.','ally','dark',0,14,'special',{op:'blood_pain_share',buff:[['shield',1]]}),
   A('Yemin Hasadı','Kan havuzunda biriktirdiğin bedeli tüketir; tüm takımı iyileştirir ve koruyucu kalkanla sararsın.','allies','dark',0,22,'finisher',{consume:'blood_oath',finisher:'purify',heal:.45,buff:[['shield',1]]}),
   A('Son Kan','Canın sıfıra yaklaşırsa bir kere hayatta kalır ve biriken kanı patlatarak düşmanları vurursun.','all','dark',1.0,34,'special',{op:'blood_last_drop'})
  ],[
   P('Yemin Defteri','Can bedeli ödedikten sonra sonraki kan hasadın daha güçlü olur.','on_hp_cost','oath_harvest'),
   P('Acıdan Güç','Üstlendiğin hasar birikerek saldırı gücüne dönüşür.','on_pain_share','pain_power'),
   P('Son Kanın Ardından','Yemin hasadı bir müttefiki kritik eşikten çıkarırsa bekleme süresi kısalır.','on_oath_rescue','oath_cooldown')
  ])
 ]},
 shaman:{name:'Şaman',icon:'☼',color:'#83bcb2',desc:'Totemler, atalar, element ruhları ve lanet döngüleriyle savaş alanını şekillendirir.',branches:[
  B('totemist','Totem Bilgesi','Totemleri konumlandır, alanlarını birbirine bağla ve yüklerini doğru anda boşalt.','shaman_totem','earth',[
   A('Taş Totem','Savaş alanına taş totem dikersin. Totem üç tur boyunca takımın savunmasını besler.','allies','earth',0,9,'field',{mark:'shaman_totem',buff:[['defup',2]]}),
   A('Ruh Bağı','Toteme bağlı müttefik iyileştirildiğinde totem de yük kazanır.','allies','holy',0,13,'special',{op:'shaman_totem_link'}),
   A('Totem Boşalımı','Totem yükünü tüketir; taş parçaları düşmanlara fırlar ve savunma güçlendirmelerini kırar.','all','earth',.95,21,'finisher',{consume:'shaman_totem',finisher:'blast',st:[['defdn',.35,2]]}),
   A('Kadim Direk','Yeni bir totem dikmek yerine mevcut totemi büyütür; alanı ve koruma süresi artar.','allies','earth',0,32,'special',{op:'shaman_ancient_pillar'})
  ],[
   P('Totem Hafızası','Totem alanında bir kombo yaptığında totem süresi uzar.','on_totem_combo','totem_extend'),
   P('Taşın Nabzı','Totem boşalımı bir düşmanı öldürürse takımın kalkan kazanır.','on_totem_kill','totem_shield'),
   P('Üç Direk Yasası','Farklı totem türleri aynı savaşta kullanılırsa kaynak yenilenir.','on_totem_variety','totem_resource')
  ]),
  B('spiritwalker','Ruh Gezgini','Ataların yankısını çağır, ruh yüklerini biriktir ve sonraki büyüye aktar.','ancestor_echo','spirit',[
   A('Ata Fısıltısı','Bir düşmana ata fısıltısı bırakır. Sonraki ruh veya kutsal yetenek yankıyı çağırır.','one','holy',.55,8,'field',{mark:'ancestor_echo'}),
   A('Ruh Geçidi','Bir müttefikin üzerindeki kötü etkiyi ata ruhuna emanet eder; etkisi geçici olarak askıya alınır.','ally','holy',0,13,'special',{op:'shaman_spirit_gate',cure:1}),
   A('Ataların Yankısı','Fısıltıyı tüketerek önceki element yeteneğinin zayıf bir yankısını tekrarlar.','one','wind',1.05,20,'finisher',{consume:'ancestor_echo',finisher:'ancestor_echo'}),
   A('Soy Zinciri','Ataların gücünü takımın tamamına bağlar; bir müttefik kaynak harcadığında diğeri küçük pay kazanır.','allies','holy',0,31,'special',{op:'shaman_lineage_chain'})
  ],[
   P('Ataların Defteri','Yankı tetiklendiğinde ruh kaynağın yenilenir.','on_ancestor_echo','ancestor_resource'),
   P('Ruh Hafızası','Askıya alınan kötü etki temizlenirse onu uygulayan hedef zayıflar.','on_spirit_cleanse','spirit_rebuke'),
   P('Soydan Gelen','Farklı elementlerden art arda büyü yaptığında yankı hasarı artar.','on_element_weave','ancestral_weave')
  ]),
  B('stormcaller','Gök Ayinci','Şimşek yükü kur, hedefler arasında ilet ve fırtına zincirini yönet.','shaman_static','storm',[
   A('Gök Çentiği','Hedefe statik çentik bırakır. Çentik taşıyan düşmanlar birbirine iletken olur.','one','thun',.7,8,'field',{mark:'shaman_static'}),
   A('Fırtına Davulu','Davul ritmiyle statik yükleri hızlandırır; bir sonraki şimşek saldırısı ek hedef bulur.','self','thun',0,13,'special',{op:'shaman_storm_drum',buff:[['haste',1]]}),
   A('İletken Hasat','Statik çentikleri tüketip şimşeği zincirler; her sıçrama bir sonraki sıçramayı güçlendirir.','all','thun',.85,21,'finisher',{consume:'shaman_static',finisher:'conduit_chain',st:[['stun',.18,1]]}),
   A('Gök Gürültüsü Ayini','Fırtına yükünü tek bir hedefe toplayıp bossun saldırı gücünü düşürür.','one','thun',1.35,33,'special',{op:'shaman_thunder_ritual',st:[['atkdn',.45,3]]})
  ],[
   P('Fırtına Sayacı','Her zincir sıçraması sonraki yıldırımın maliyetini düşürür.','on_chain_hit','storm_discount'),
   P('Davul Ritmi','Fırtına davulu açıkken kullanılan başka dal yeteneği statik çentik bırakır.','on_cross_branch','drum_mark'),
   P('Gök Payı','Boss sersemletildiğinde takımın kaynak yenilenir.','on_boss_stun','storm_team_resource')
  ]),
  B('frostcaller','Kırağı Ayinci','Buz ruhlarıyla hareketi yavaşlat, hedefi mühürle ve donmayı kontrollü kır.','shaman_rime','frost',[
   A('Kırağı İzi','Hedefin üzerine kırağı izi koyar. Ateş yeteneği izini buharlaştırır, fiziksel darbe dondurur.','one','ice',.65,8,'field',{mark:'shaman_rime',st:[['slow',.7,3]]}),
   A('Buz Soluğu','Tüm takımın üzerindeki yanmayı ve zehri temizler; temizlenen etkileri soğuk zırha çevirir.','allies','ice',0,14,'special',{op:'shaman_frost_breath',cure:1,buff:[['defup',2]]}),
   A('Kırağı Kırımı','Kırağı izini tüketip donmuş hedefi parçalar; donmamışsa onu dondurmaya çalışır.','one','ice',1.15,20,'finisher',{consume:'shaman_rime',finisher:'freeze_burst',st:[['freeze',.25,1]]}),
   A('Sessiz Kar','Düşman grubunu kar örtüsüne alır; yavaşlamış hedeflerin kaynak yenilenmesini azaltır.','all','ice',.6,31,'special',{op:'shaman_silent_snow',st:[['slow',.6,3]]})
  ],[
   P('Buz Hafızası','Donmayı kırdığında mana/ruh kaynağı yenilersin.','on_freeze_shatter','frost_resource'),
   P('Kar Sığınağı','Takımın kötü etkisi temizlendiğinde kalkan kazanır.','on_frost_cleanse','snow_shell'),
   P('Sessiz Tipi','Yavaşlamış hedefe şimşek uyguladığında sersemletme şansı artar.','on_slow_storm','frost_storm')
  ]),
  B('earthspeaker','Toprak Sözcüsü','Taş siper kur, zemini değiştir ve düşman hamlelerini toprağa hapset.','shaman_earth','root',[
   A('Taş Mührü','Hedefin ayağına taş mühür koyar; ağır darbe mührü çatlatır.','one','earth',.75,9,'field',{mark:'shaman_earth',st:[['slow',.45,2]]}),
   A('Toprak Siper','Takımın önüne taş siper dikersin. İlk alan saldırısı siperi parçalamadan takımına ulaşamaz.','allies','earth',0,14,'special',{op:'shaman_earth_cover',buff:[['shield',2]]}),
   A('Fay Kırığı','Taş mührü tüketip zemini yarar; çatlak hattındaki düşmanları sersemletir.','all','earth',.95,21,'finisher',{consume:'shaman_earth',finisher:'impact',st:[['stun',.2,1]]}),
   A('Dağ Uyanışı','Taş siperin kalan gücünü golemlik bir darbeye dönüştürür; siper yoksa küçük bir taş muhafız çağırır.','one','earth',1.35,33,'special',{op:'shaman_mountain_awake'})
  ],[
   P('Taşın Hafızası','Siper bir saldırıyı engellediğinde sonraki toprak yeteneğin güçlenir.','on_cover_block','earth_power'),
   P('Fay Çizgisi','Zemini yararak sersemlettiğin hedefin savunması düşer.','on_earth_stun','fault_line'),
   P('Fay Sükûneti','Siper ayakta kaldığı sürece tur sonunda küçük kaynak yenilenir.','on_cover_turn','mountain_resource')
  ]),
  B('flamekeeper','Alev Koruyucu','Alev yükünü kontrol et; takımına zarar vermeden köz patlaması ve koruma üret.','shaman_cinder','fire',[
   A('Köz Çanağı','Bir hedefin üzerinde kontrollü köz biriktirir. Köz üç tur içinde tüketilmezse küçük patlama yapar.','one','fire',.7,8,'field',{mark:'shaman_cinder',st:[['burn',.35,3]]}),
   A('Kül Serpiştir','Yanmakta olan hedefin yanma etkisini takım üzerindeki yanma direncine dönüştürür.','allies','fire',0,13,'special',{op:'shaman_ash_sprinkle',buff:[['defup',2]]}),
   A('Kor Patlaması','Köz işaretini tüketir; patlama yakındaki hedeflere yayılır ve bir müttefiki iyileştirir.','all','fire',.9,20,'finisher',{consume:'shaman_cinder',finisher:'cinder_circle',heal:.18}),
   A('Ateş Çemberi','Takımın etrafında kor çemberi kurar. İlk saldıran düşman yanar; takımın aldığı soğuk etkileri silinir.','allies','fire',0,32,'special',{op:'shaman_fire_circle',cure:1})
  ],[
   P('Köz Hafızası','Köz patlaması bir hedefi öldürürse ateş çanağı bir sonraki hedefe aktarılır.','on_cinder_kill','cinder_transfer'),
   P('Kül Koruması','Takımın üzerindeki yanma temizlendiğinde kalkan kazanır.','on_burn_cleanse','ash_guard'),
   P('Ateşin Dengesi','Alev alanı ve su/yaşam alanı art arda kullanıldığında şifa güçlenir.','on_fire_water_combo','steam_heal')
  ])
 ]}
 };
})();