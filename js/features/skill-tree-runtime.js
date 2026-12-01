/* Eldoria skill-tree runtime.
   Classic global scripts concatenated in their original execution order.
   Do not reorder sections or add a top-level strict directive. */

/* =======================================================================
   MODULE: js/features/skills/resource-return-compatibility.js
   ======================================================================= */
/* Keeps the resource-return hook previously bundled with the retired
   constellation tree. The Codex owns the active talent graph. */
(function () {
  'use strict';
  if (typeof doSpec !== 'function') return;

  const previousDoSpec = doSpec;
  doSpec = async function (unit, spec, label, picked) {
    const result = await previousDoSpec.apply(this, arguments);
    const meta = spec && spec._pathMeta;

    if (unit && unit.isP && meta && meta.resourceReturn > 0) {
      if (unit.cls === 'warrior' && typeof gainWarriorRage === 'function') {
        gainWarriorRage(unit, meta.resourceReturn, 'talent');
      } else if (unit.mp !== undefined) {
        unit.mp = Math.min(unit.maxMp || unit.mp, unit.mp + meta.resourceReturn);
      }
    }
    return result;
  };
})();

/* =======================================================================
   MODULE: js/features/skills/skill-catalog.js
   ======================================================================= */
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

/* =======================================================================
   MODULE: js/features/skills/skill-codex.js
   ======================================================================= */
/* Eldoria Codex v2 — bespoke skill graph, two-layer hover cards and class combo engine. */
(function(){
 'use strict';
 if(typeof ELDORIA_SKILL_CATALOG==='undefined'||typeof T9==='undefined'||typeof CTALN==='undefined'||typeof SKX==='undefined'||typeof SK==='undefined')return;
 const CLASSES=Object.keys(ELDORIA_SKILL_CATALOG);
 const LEVELS_ACTIVE=[[1,11,33,67],[3,14,37,71],[5,17,41,75],[7,20,45,79],[9,23,49,83],[11,26,53,87]];
 const LEVELS_PASSIVE=[[2,26,55],[4,30,60],[6,34,65],[8,38,70],[10,42,75],[12,46,80]];
 const WARRIOR_LEVELS_ACTIVE=[[1,12,24,36,48,60,70,80],[1,12,24,36,48,60,70,80],[2,13,25,37,49,61,71,81],[2,13,25,37,49,61,71,81],[3,14,26,38,50,62,72,82],[3,14,26,38,50,62,72,82]];
 const WARRIOR_LEVELS_PASSIVE=[[8,28,48,68,88],[9,29,49,69,89],[10,30,50,70,90],[11,31,51,71,91],[12,32,52,72,92],[13,33,53,73,93]];
 const NODE_INDEX=Object.create(null),BRANCH_INDEX=Object.create(null),COUNTS={};
 const W=2200,H=1800,CX=1100,CY=900;
 function mapDimensions(cls){return cls==='warrior'?{w:WARRIOR_BOARD.w,h:WARRIOR_BOARD.h,cx:WARRIOR_BOARD.w/2,cy:WARRIOR_BOARD.h/2}:{w:W,h:H,cx:CX,cy:CY}}
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const esc2=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const clone=o=>JSON.parse(JSON.stringify(o));
 function resetObj(o){for(const k of Object.keys(o))delete o[k]}
 for(const cls of CLASSES){T9[cls]=[];SK[cls]=[]}
 resetObj(CTALN);resetObj(NODE_INDEX);
 for(const cls of CLASSES){
  const def=ELDORIA_SKILL_CATALOG[cls],branches=def.branches;
  const nodes=[],active=[],passive=[],branchNodes=[];
  branches.forEach((b,bi)=>{
   const group={branch:b,active:[],passive:[],anchor:null};
   b.skills.forEach((raw,si)=>{
    const id='ed_'+cls+'_'+b.id+'_a'+si;
    const lv=cls==='warrior'?WARRIOR_LEVELS_ACTIVE[bi][si]:((bi===0||bi===1)&&si===0)?1:LEVELS_ACTIVE[bi][si];
    const ed={kind:raw.kind,branch:b.id,field:b.field,family:b.family,defaultFinisher:b.finisher,extra:clone(raw.extra||{})};
    if(raw.extra&&raw.extra.mark)ed.key=raw.extra.mark;
    else if(raw.kind==='field')ed.key=b.field;
    if(raw.kind==='finisher'){ed.consume=raw.extra&&raw.extra.consume||b.field;ed.finisher=raw.extra&&raw.extra.finisher||b.finisher}
    const skill={
     id,n:raw.n,cls,group:'eldoria_codex',branch:b.id,branchName:b.n,lv,
     cost:Math.max(4,Math.round(raw.cost||8)),tgt:raw.tgt||'one',el:raw.el||'phys',pow:raw.pow||0,
     d:raw.d,cd:raw.cd||0,st:clone(raw.extra&&raw.extra.st||[]),
     buff:clone(raw.extra&&raw.extra.buff||[]),
     _eldoria:ed,_pic:raw.icon||'S_Sword01'
    };
    for(const key of ['pierce','critB','exec','heal','drain','mpgain','revive','cure','hits','rand','call','summon','charge'])if(raw.extra&&raw.extra[key]!==undefined)skill[key]=raw.extra[key];
    SKX[id]=skill;active.push(skill);
    const node={id:'edn_'+id,kind:'act',act:id,n:skill.n,lv,max:1,tier:lv,pos:bi*10+si*2,b:b.id,cls,branch:bi,slot:si,d:skill.d,big:cls==='warrior'?si===7:si===3,icon:skill._pic,ed:skill._eldoria};
    if((bi===0||bi===1||bi===2)&&si===0)node.free=true;
    group.active.push(node);nodes.push(node);CTALN[node.id]=node;NODE_INDEX[node.id]=node;
   });
   b.passives.forEach((raw,pi)=>{
    const id='ed_'+cls+'_'+b.id+'_p'+pi,lv=cls==='warrior'?WARRIOR_LEVELS_PASSIVE[bi][pi]:LEVELS_PASSIVE[bi][pi];
    const node={id,kind:'pas',n:raw.n,lv,max:1,tier:lv,pos:bi*10+pi*2+1,b:b.id,cls,branch:bi,slot:pi,d:raw.d,
     passive:{trigger:raw.trigger,effect:raw.effect,value:raw.value||1,desc:raw.d},_eldoriaPassive:{trigger:raw.trigger,effect:raw.effect,value:raw.value||1,branch:b.id}};
    group.passive.push(node);nodes.push(node);passive.push(node);CTALN[id]=node;NODE_INDEX[id]=node;
   });
   group.anchor={x:460+bi*655,y:CY+Math.sin(bi*.78)*475+Math.cos(bi*1.13)*95};
   branchNodes.push(group);
  });
  const WARRIOR_GRAPH=[
   {act:[[],[0],[1],[2],[3],[4],[5],[6]],pas:[[0],[2],[3],[5],[7]]},
   {act:[[],[0],[1],[2],[3],[4],[5],[6]],pas:[[0],[2],[3],[5],[7]]},
   {act:[[],[0],[1],[2],[3],[4],[5],[6]],pas:[[0],[2],[3],[5],[7]]},
   {act:[[],[0],[1],[2],[3],[4],[5],[6]],pas:[[0],[2],[3],[5],[7]]},
   {act:[[],[0],[1],[2],[3],[4],[5],[6]],pas:[[0],[2],[3],[5],[7]]},
   {act:[[],[0],[1],[2],[3],[4],[5],[6]],pas:[[0],[2],[3],[5],[7]]}
  ];
  for(let bi=0;bi<branchNodes.length;bi++){
   const g=branchNodes[bi];
   // The five-node Warrior routes must never be reused for a shorter class branch.
   // Generic branches converge toward their final active node without dangling links.
   const generic={
    act:g.active.map((n,i)=>i===0?[]:i===1||i===2?[0]:i===3?[1,2]:[i-1]),
    pas:g.passive.map((n,i)=>[Math.min(i===0?0:i===1?2:g.active.length-1,Math.max(0,g.active.length-1))])
   };
   const spec=cls==='warrior'?(WARRIOR_GRAPH[bi]||generic):generic;
   g.active.forEach((n,i)=>n.parents=(spec.act[i]||[]).filter(parent=>g.active[parent]).map(parent=>g.active[parent].id));
   g.passive.forEach((n,i)=>n.parents=(spec.pas[i]||[]).filter(parent=>g.active[parent]).map(parent=>g.active[parent].id));
  }
  nodes.sort((a,b)=>a.lv-b.lv||a.pos-b.pos);
  const tree={k:'eldoria_codex',n:def.name+' · Ustalık Haritası',c:def.color,d:def.desc,nodes,tiers:[...new Set(nodes.map(n=>n.lv))],eldoria:1};
  T9[cls]=[tree];SK[cls]=active.sort((a,b)=>a.lv-b.lv);
  COUNTS[cls]={active:active.length,passive:passive.length,total:nodes.length,branches:branches.length};
  for(const n of nodes){NODE_INDEX[n.id]=n}
 }
 // Warrior board: six measured specialization islands, arranged as a 3 × 2 atlas.
 const BRANCH_LAYOUT=[
  {x:710,y:675,dx:-.866,dy:-.5},{x:1100,y:450,dx:0,dy:-1},
  {x:1490,y:675,dx:.866,dy:-.5},{x:1490,y:1125,dx:.866,dy:.5},
  {x:1100,y:1350,dx:0,dy:1},{x:710,y:1125,dx:-.866,dy:.5}
 ];
 const NODE_LAYOUT={act:[[0,-92],[0,18],[0,128],[0,238]],pas:[[-136,-38],[136,72],[-136,182]]};
 const WARRIOR_BOARD={
  w:3400,h:3000,panelW:760,panelH:650,
  panels:[{x:1500,y:1300},{x:1700,y:1250},{x:1900,y:1300},{x:1900,y:1700},{x:1700,y:1750},{x:1500,y:1700}],
  nodes:[
   {act:[[0,0],[-150,-105],[-300,-210],[-450,-315],[-600,-420],[-750,-525],[-900,-630],[-1050,-735]],pas:[[-130,-230],[-300,-25],[-430,-470],[-650,-230],[-1000,-850]]},
   {act:[[0,0],[0,-125],[0,-250],[0,-375],[0,-500],[0,-625],[0,-750],[0,-875]],pas:[[-210,-250],[210,-375],[-210,-625],[210,-750],[0,-1000]]},
   {act:[[0,0],[150,-105],[300,-210],[450,-315],[600,-420],[750,-525],[900,-630],[1050,-735]],pas:[[130,-230],[300,-25],[430,-470],[650,-230],[1000,-850]]},
   {act:[[0,0],[150,105],[300,210],[450,315],[600,420],[750,525],[900,630],[1050,735]],pas:[[130,230],[300,25],[430,470],[650,230],[1000,850]]},
   {act:[[0,0],[0,125],[0,250],[0,375],[0,500],[0,625],[0,750],[0,875]],pas:[[-210,250],[210,375],[-210,625],[210,750],[0,1000]]},
   {act:[[0,0],[-150,105],[-300,210],[-450,315],[-600,420],[-750,525],[-900,630],[-1050,735]],pas:[[-130,230],[-300,25],[-430,470],[-650,230],[-1000,850]]}
  ],
  colors:['#c4a477','#c96f5b','#83aaa5','#a48cbb','#c4ad70','#bc7c69']
 };
 function warriorPanel(bi){return WARRIOR_BOARD.panels[bi]||WARRIOR_BOARD.panels[0]}
 function warriorNodeLocal(bi,kind,slot){const group=WARRIOR_BOARD.nodes[bi]||WARRIOR_BOARD.nodes[0],list=kind==='act'?group.act:group.pas;return list[slot]||list[0]}
 function warriorAnchor(bi){const panel=warriorPanel(bi),local=warriorNodeLocal(bi,'act',0);return{x:panel.x+local[0],y:panel.y+local[1],dx:0,dy:0}}
 const WARRIOR_LABELS=[{x:190,y:250},{x:1700,y:90},{x:3210,y:250},{x:3210,y:2650},{x:1700,y:2890},{x:190,y:2650}];
 function branchLabelPoint(bi,cls){if(cls==='warrior')return WARRIOR_LABELS[bi]||WARRIOR_LABELS[0];const a=BRANCH_LAYOUT[bi];return{x:Math.round(a.x+a.dx*320),y:Math.round(a.y+a.dy*320)}}
 function branchAnchor(bi,cls){return cls==='warrior'?warriorAnchor(bi):BRANCH_LAYOUT[bi]}
 function nodePoint(n){
  if(n.cls==='warrior'){const panel=warriorPanel(n.branch),local=warriorNodeLocal(n.branch,n.kind,n.slot);return{x:panel.x+local[0],y:panel.y+local[1]}}
  const a=branchAnchor(n.branch,n.cls),t={x:-a.dy,y:a.dx},o=NODE_LAYOUT[n.kind==='act'?'act':'pas'][n.slot];
  return{x:Math.round(a.x+t.x*o.x+a.dx*o.y),y:Math.round(a.y+t.y*o.x+a.dy*o.y)};
 }
 for(const cls of CLASSES)for(const n of T9[cls][0].nodes){const q=nodePoint(n);n.x=q.x;n.y=q.y}
 function edgePath(a,b){const mx=(a.x+b.x)/2,my=(a.y+b.y)/2,dx=b.x-a.x,dy=b.y-a.y,len=Math.max(1,Math.hypot(dx,dy)),bend=Math.min(58,len*.14),cx=mx-(dy/len)*bend,cy=my+(dx/len)*bend;return'M '+a.x+' '+a.y+' Q '+Math.round(cx)+' '+Math.round(cy)+' '+b.x+' '+b.y}
 function iconHTML(n){
  const c=ELDORIA_SKILL_CATALOG[n.cls],branch=c.branches[n.branch];
  const symbol=n.kind==='pas'?'✧':(branch.symbol||c.icon||'✦');
  return'<span class="ed-glyph">'+esc2(symbol)+'</span>';
 }
 function statusText(k){
  const m={burn:'Yanma',poison:'Zehir',bleed:'Kanama',freeze:'Donma',stun:'Sersemletme',sleep:'Uyku',blind:'Körlük',atkdn:'Saldırı zayıflığı',atkup:'Saldırı artışı',defdn:'Savunma açığı',defup:'Savunma artışı',slow:'Yavaşlama',regen:'Yenilenme',shield:'Kalkan',evade:'Kaçınma',haste:'Hız artışı',taunt:'Meydan okuma',focus:'Odak',critup:'Kritik şansı'};
  return m[k]||k;
 }
 const fieldText={
  fracture:'Zırh çatlağı',rage_brand:'Kızıl öfke izi',bastion:'Siper mührü',duel_mark:'Düello işareti',war_banner:'Savaş sancağı',sentence:'Hüküm damgası',
  ember_brand:'Köz mührü',rime_lattice:'Kırağı örgüsü',static_circuit:'Statik devre',arcane_rune:'Arkan rünü',time_echo:'Zaman yankısı',void_brand:'Hiçlik izi',
  deadeye_mark:'Avcı nişanı',hunter_snare:'Av kapanı',pack_mark:'Sürü işareti',trail_mark:'İz sürüşü',toxin_batch:'Toksin karışımı',prey_mark:'Av damgası',
  assassin_open:'Suikast açığı',umbra_trace:'Gölge izi',rogue_toxin:'Simya dozu',rogue_rhythm:'Bıçak ritmi',rogue_sabotage:'Gecikmeli fitil',phantom_echo:'Hayalet yankısı',
  sin_brand:'Günah mührü',oracle_omen:'Kötü alamet',life_thread:'Yaşam ipi',exorcist_seal:'Ruh mührü',templar_aegis:'Aegis halkası',martyr_vow:'Adanmışlık yemini',
  dragon_brand:'Ejder damgası',spear_line:'Mızrak hattı',impaler_pin:'Kazık izi',lance_static:'Statik uç',cavalry_mark:'Hücum izi',line_fracture:'Saf çatlağı',
  druid_root:'Kök izi',druid_tempest:'Fırtına tohumu',druid_lifebloom:'Yaşam filizi',druid_form:'Yaban biçimi',druid_thorn:'Diken tacı',druid_moon:'Ay damgası',
  monk_flow:'Akış yükü',monk_stagger:'Denge kırığı',monk_wind:'Rüzgâr izi',monk_breath:'Nefes döngüsü',monk_counter:'Karşılık yükü',monk_pressure:'Basınç noktası',
  blood_wound:'Kan yarası',blood_guard:'Kan kalkanı',leech_mark:'Yaşam işareti',blood_rune:'Kan rünü',grave_mark:'Mezar damgası',blood_oath:'Kan yemini',
  shaman_totem:'Totem izi',ancestor_echo:'Ata yankısı',shaman_static:'Gök çentiği',shaman_rime:'Kırağı izi',shaman_earth:'Taş mührü',shaman_cinder:'Köz çanağı',sentence_mark:'Hüküm damgası',taunt_chain:'Meydan zinciri'
 };
 function fieldLabel(key){return fieldText[key]||'hazırlık yükü'}
 function fieldPreparation(cls,branchIndex,key){
  const personal={
   rage_brand:'Önce Kızıl Nabız kullanarak kendi üzerinde Kızıl öfke izi biriktir.',
   martyr_vow:'Önce Adanmışlık Yemini kullan. Acıyı Taşı ile üstlendiğin kötü etkiler adanmışlık yükünü artırır.',
   monk_counter:'Önce Açık Avuç duruşuna gir. Fiziksel bir düşman darbesini karşıladığında karşılık yükü oluşur.',
   blood_guard:'Önce Damar Kalkanı kur. Saldırganın hasarını kan kalkanınla emmeden yansıma yükü oluşmaz.',
   blood_oath:'Önce Kan Yemini kullan. Ödediğin can kan havuzunda birikir.'
  };
  if(personal[key])return personal[key];
  const branches=ELDORIA_SKILL_CATALOG[cls]&&ELDORIA_SKILL_CATALOG[cls].branches||[];
  const hasMark=x=>(x.extra&&x.extra.mark)||(x.kind==='field'&&branches.find(b=>b.skills.includes(x))?.field);
  const producerBranch=branches.find(b=>b.skills.some(x=>hasMark(x)===key));
  const producer=producerBranch&&producerBranch.skills.find(x=>hasMark(x)===key);
  if(producer)return'Önce '+producer.n+' ('+producerBranch.n+') yeteneğini kullanarak '+fieldLabel(key)+' yükünü oluştur.';
  const branch=branches[branchIndex];
  if(branch){const fallback=branch.skills.find(x=>x.kind==='field'&&branch.field===key);if(fallback)return'Önce '+fallback.n+' kullanarak '+fieldLabel(key)+' yükünü oluştur.';return branch.n+' yolunda bu yükü oluşturan özel hazırlık mekaniklerini kullan.'}
  return'Bu yükü oluşturan hazırlık yeteneği bulunamadı; bu açıklama katalogda tamamlanmalı.';
 }

 const WARRIOR_UPGRADE_OPTIONS={
  steel:[{id:'force',name:'Kırıcı Kuvvet',desc:'Hasar/iyileştirme %4 artar; destek tekniğinde saldırı desteği uzar.'},{id:'pierce',name:'Zırh Delici',desc:'Zırh delme %3 artar; hazırlık tekniğinde saldırı desteği uzar.'},{id:'control',name:'Sarsıcı Ustalık',desc:'Durum etkisi şansı artar; kontrol yoksa savunma açığı ekler.'}],
  fury:[{id:'force',name:'Vahşi Güç',desc:'Hasar ve iyileştirme %8 artar.'},{id:'bleed',name:'Kanlı İz',desc:'Vuruş tekniklerinde kanama şansı ve süresi artar; hazırlıkta bedel 1 azalır.'},{id:'rage',name:'Öfke Dönüşü',desc:'Kaynak hazırlığı +2 Öfke; diğer tekniklerde bedel 1 azalır.'}],
  bulwark:[{id:'duration',name:'Uzun Siper',desc:'Savunma ve durum etkileri 1 tur daha sürer.'},{id:'shield',name:'Katmanlı Kalkan',desc:'Kalkan desteği 1 tur uzar; yoksa kısa kalkan kazandırır.'},{id:'efficiency',name:'Ekonomik Duruş',desc:'Öfke bedeli 1 azalır.'}],
  duelist:[{id:'precision',name:'Keskin Açı',desc:'Kritik gücüne +5 puan ekler; hazırlık tekniğinde saldırı desteği uzar.'},{id:'pierce',name:'Açık Nokta',desc:'Zırh delme %5 artar.'},{id:'tempo',name:'Düello Temposu',desc:'Öfke bedeli 2 azalır.'}],
  warlord:[{id:'command',name:'Kesin Komuta',desc:'Takım destekleri uzar ve kalkanla pekişir.'},{id:'duration',name:'Sancak Süresi',desc:'Durum ve destek etkileri 1 tur uzar.'},{id:'rally',name:'Yüreklendirme',desc:'Takım desteğine ek saldırı disiplini kazandırır.'}],
  executioner:[{id:'execution',name:'Kesin İnfaz',desc:'İnfaz eşiği 3 puan yükselir.'},{id:'pierce',name:'Hüküm Delişi',desc:'Zırh delme %5 artar.'},{id:'control',name:'Kilit Kesit',desc:'Durum etkisi şansı artar; kontrol yoksa savunma açığı ekler.'}]
 };
 function warriorUpgradeOptions(branchId){return WARRIOR_UPGRADE_OPTIONS[branchId]||WARRIOR_UPGRADE_OPTIONS.steel}
 function applyWarriorChoice(skill,choice){
  const addStatus=(key,chance,duration)=>{skill.st=skill.st||[];const old=skill.st.find(x=>x[0]===key);if(old){old[1]=Math.min(.95,old[1]+chance);old[2]+=duration}else skill.st.push([key,chance,duration])};
  switch(choice){
   case'force':if(skill.pow)skill.pow=+(skill.pow*1.04).toFixed(3);else if(skill.heal)skill.heal=+(skill.heal*1.04).toFixed(3);else if(skill.buff)skill.buff.forEach(x=>x[1]=Math.min(6,x[1]+1));else skill.cost=Math.max(1,skill.cost-1);break;
   case'pierce':if(skill.pow)skill.pierce=Math.min(.78,(skill.pierce||0)+.03);else if(skill.buff){const at=skill.buff.find(x=>x[0]==='atkup');if(at)at[1]=Math.min(5,at[1]+1);else skill.buff.push(['atkup',1])}else skill.cost=Math.max(1,skill.cost-1);break;
   case'control':if(skill.st&&skill.st.length)skill.st.forEach(x=>x[1]=Math.min(.95,x[1]+.04));else if(skill.pow)addStatus('defdn',.18,1);else if(skill.buff)skill.buff.forEach(x=>x[1]=Math.min(6,x[1]+1));else skill.cost=Math.max(1,skill.cost-1);break;
   case'bleed':if(skill.st&&skill.st.some(x=>x[0]==='bleed')){const x=skill.st.find(x=>x[0]==='bleed');x[1]=Math.min(.95,x[1]+.04);x[2]=Math.min(5,x[2]+1)}else if(skill.pow)addStatus('bleed',.22,2);else skill.cost=Math.max(1,skill.cost-1);break;
   case'rage':if(skill._eldoria&&skill._eldoria.extra&&Number.isFinite(skill._eldoria.extra.amount))skill._eldoria.extra.amount+=2;else skill.cost=Math.max(1,skill.cost-1);break;
   case'duration':if(skill.st)skill.st.forEach(x=>x[2]=Math.min(6,x[2]+1));if(skill.buff)skill.buff.forEach(x=>x[1]=Math.min(6,x[1]+1));if(!skill.st?.length&&!skill.buff?.length)skill.cost=Math.max(1,skill.cost-1);break;
   case'shield':if(skill.tgt==='self'||skill.tgt==='allies'){skill.buff=skill.buff||[];const sh=skill.buff.find(x=>x[0]==='shield');if(sh)sh[1]=Math.min(6,sh[1]+1);else skill.buff.push(['shield',2])}else if(skill.st&&skill.st.length)skill.st.forEach(x=>x[1]=Math.min(.95,x[1]+.035));else skill.cost=Math.max(1,skill.cost-1);break;
   case'efficiency':case'tempo':skill.cost=Math.max(1,skill.cost-1);break;
   case'precision':if(skill.pow)skill.critB=(skill.critB||0)+5;else if(skill.buff){const at=skill.buff.find(x=>x[0]==='atkup');if(at)at[1]=Math.min(5,at[1]+1);else skill.buff.push(['atkup',1])}else skill.cost=Math.max(1,skill.cost-1);break;
   case'command':skill.buff=skill.buff||[];skill.buff.forEach(x=>x[1]=Math.min(6,x[1]+1));if(!skill.buff.some(x=>x[0]==='shield'))skill.buff.push(['shield',1]);break;
   case'rally':skill.buff=skill.buff||[];{const at=skill.buff.find(x=>x[0]==='atkup');if(at)at[1]+=1;else skill.buff.push(['atkup',1]);}break;
   case'execution':skill.exec=Math.min(.62,(skill.exec||.12)+.03);break;
  }
  return skill;
 }
 function warriorSkillPreview(p,base){
  const skill=Object.assign({},base,{st:clone(base.st||[]),buff:clone(base.buff||[]),_eldoria:clone(base._eldoria||{})});
  const rank=Math.max(1,Math.min(15,Math.floor((p.sk&&p.sk[base.id])||1)));
  skill.rank=rank;
  const multiplier=1+.045*(rank-1);
  if(skill.pow)skill.pow=+(skill.pow*multiplier).toFixed(3);
  if(skill.heal)skill.heal=+(skill.heal*multiplier).toFixed(3);
  if(skill.revive)skill.revive=Math.min(1,skill.revive*multiplier);
  if(skill.st)skill.st.forEach(x=>{x[1]=Math.min(.95,x[1]+.015*(rank-1));if(rank>=6)x[2]=Math.min(6,x[2]+1)});
  if(skill.buff)skill.buff.forEach(x=>x[1]=Math.min(6,x[1]+Math.floor((rank-1)/3)));
  const state=p.skm&&p.skm[base.id],steps=state&&state.steps||{};
  Object.keys(steps).map(Number).sort((a,b)=>a-b).forEach(r=>applyWarriorChoice(skill,steps[r]));
  return skill;
 }
 function warriorRankCost(skill,rank){
  if(typeof skPrice==='function'){try{return Math.max(1,Math.round(skPrice(skill,rank)))}catch(_e){}}
  return Math.round((45+Math.max(4,skill.cost||8)*1.3)*(1+rank*.32));
 }
 function warriorRankLevel(skill,rank){return skill.lv+rank*2}
 function warriorHoldAction(node){
  const p=G.p,id=node&&node.dataset?node.dataset.node:null,n=id&&NODE_INDEX[id];
  if(!p||p.cls!=='warrior'||!id||!n||warriorPendingUpgrade(p))return '';
  if(n.kind==='act'&&n.act&&p.sk&&p.sk[n.act]){
   const skill=SKX[n.act],state=((p.skm=p.skm||{}),p.skm[n.act]=p.skm[n.act]||{}),rank=Math.max(1,p.sk[n.act]||1),required=skill&&warriorRankLevel(skill,rank),free=talPts(p)-talSpentInternal(p);
   if(skill&&!state.pendingRank&&rank<5&&p.lvl>=required&&free>=1)return 'ed-rank:'+n.act;
  }
  return canLearn(p,n)==='ok' ? 'ed-buy:'+id : '';
 }
 function warriorPendingUpgrade(p){
  const map=p&&p.skm||{};
  for(const id of Object.keys(map)){
   const state=map[id];
   if(state&&state.pendingRank)return {id,rank:state.pendingRank,skill:SKX[id]};
  }
  return null;
 }
 function tooltip(n,interactive){
  const p=G.p,rank=(p.tal||{})[n.id]||0,state=canLearn(p,n),baseSkill=n.act&&SKX[n.act],skill=baseSkill&&n.cls==='warrior'&&p.tal[n.id]?warriorSkillPreview(p,baseSkill):baseSkill;
  const def=ELDORIA_SKILL_CATALOG[n.cls],branch=def.branches[n.branch],accent=n.cls==='warrior'?WARRIOR_BOARD.colors[n.branch]:def.color;
  let h='<div class="ed-tip" style="--branch-color:'+esc2(accent)+'"><div class="ed-tiphead"><span class="ed-type">'+(skill?'AKTİF TEKNİK':'PASİF USTALIK')+'</span><span class="ed-level">GEREKEN SEVİYE '+n.lv+'</span>'+'</div>';
  h+='<div class="ed-branch ed-branch-chip">'+esc2(branch.n)+'</div><h3>'+esc2(n.n)+'</h3><p>'+esc2(n.d)+'</p>';
  if(n.cls==='warrior'&&n.kind==='act'&&n.parents&&n.parents.length>1){
   const needs=n.parents.map(id=>NODE_INDEX[id]).filter(Boolean).map(x=>x.n);
   h+='<div class="ed-combo ed-prep"><b>ORTAK BİTİRİŞ İÇİN GEREKENLER</b><span>'+needs.map(esc2).join(' + ')+' mühürleri birlikte öğrenilmeli.</span></div>';
  }
  if(skill){
   if(skill&&n.cls==='warrior'&&rank){
    const skillRank=Math.max(1,p.sk[skill.id]||1),upgradeState=p.skm&&p.skm[skill.id]||{},pending=upgradeState.pendingRank;
    h+='<div class="ed-skill-rank"><div><b>USTALIK KADEMESİ</b><strong>'+skillRank+' / 5</strong></div><div class="ed-rank-track">'+Array.from({length:5},(_,i)=>'<i class="'+(i<skillRank?'on':'')+'"></i>').join('')+'</div></div>';
    const picked=Object.keys(upgradeState.steps||{}).map(Number).sort((a,b)=>a-b);
    if(picked.length){h+='<div class="ed-rank-picks"><b>SEÇİLEN ALT ÖZELLİKLER</b><div>'+picked.map(r=>{const opt=warriorUpgradeOptions(n.b).find(o=>o.id===upgradeState.steps[r]);return'<span><i>K'+r+'</i> '+esc2(opt?opt.name:upgradeState.steps[r])+'</span>'}).join('')+'</div></div>'}
    if(interactive&&pending)h+='<div class="ed-upgrade-block pending"><b>KADEME '+pending+' BEKLİYOR</b><span>Devam etmek için ortadaki ustalık seçim panelinden bir alt özellik seç.</span></div>'
    else if(interactive&&skillRank<5){const nextLevel=warriorRankLevel(baseSkill,skillRank),free=talPts(p)-talSpentInternal(p),tripod=([1,3,5].includes(skillRank+1))?'<p>Bu kademe tripod gücü açar: K1 / K3 / Final.</p>':'<p>Bu kademe ham gücü artırır; tripod seçimi sadece K1, K3 ve Final eşiklerinde gelir.</p>';h+='<div class="ed-upgrade-block"><b>SONRAKİ KADEME</b><span>Seviye '+nextLevel+' · 1 yetenek puanı</span>'+tripod+'<button class="ed-rank-up" data-act="ed-rank:'+skill.id+'"'+(p.lvl<nextLevel||free<1?' disabled':'')+'>KADEME '+(skillRank+1)+' YÜKSELT</button>'+(p.lvl<nextLevel?'<small>Karakter seviyesi '+nextLevel+' gerekli</small>':free<1?'<small>Yetenek puanın yetersiz</small>':'')+'</div>'}
    else if(interactive)h+='<div class="ed-upgrade-block mastered"><b>USTALAŞILDI</b><span>Bu teknik 5. kademeye ulaştı.</span></div>';
   }
   if(skill.pow)h+='<div class="ed-stat">Vuruş gücü <b>%'+Math.round(skill.pow*100)+(skill.hits>1?' · '+skill.hits+' darbe':'')+'</b></div>';
   if(skill.heal)h+='<div class="ed-stat">İyileştirme <b>%'+Math.round(skill.heal*100)+'</b></div>';
   if(skill.st&&skill.st.length)h+='<div class="ed-stat">Uygulanan durum <b>'+skill.st.map(x=>statusText(x[0])+' · %'+Math.round(x[1]*100)+' · '+x[2]+' tur').join(' / ')+'</b></div>';
   if(skill.buff&&skill.buff.length)h+='<div class="ed-stat">Kazanılan destek <b>'+skill.buff.map(x=>statusText(x[0])+' · '+x[1]+' tur').join(' / ')+'</b></div>';
   if(skill._eldoria.key){
    const key=skill._eldoria.key,personal=skill._eldoria.kind==='resource'||['rage_brand','martyr_vow','monk_counter','blood_guard','blood_oath'].includes(key);
    const consumers=def.branches.flatMap(b=>b.skills.filter(x=>x.extra&&x.extra.consume===key).map(x=>x.n)),turns=(skill._eldoria.extra&&skill._eldoria.extra.turns)||3;
    h+='<div class="ed-combo ed-effect"><b>UYGULADIĞI ETKİ</b><span><strong>'+esc2(fieldLabel(key))+'</strong> · '+(personal?'Kendi üzerinde '+turns+' tur biriktirir.':'Hedef üzerinde '+turns+' tur kalır.')+'</span></div>';
    if(consumers.length)h+='<div class="ed-combo ed-triggered"><b>TETİKLENEN YETENEKLER</b><span>'+consumers.map(esc2).join(' · ')+'</span></div>';
   }
   if(skill._eldoria.kind==='finisher'){
    const consume=skill._eldoria.consume,producerBranch=def.branches.find(b=>b.skills.some(x=>((x.extra&&x.extra.mark)||(x.kind==='field'&&b.field))===consume));
    const producer=producerBranch&&producerBranch.skills.find(x=>((x.extra&&x.extra.mark)||(x.kind==='field'&&producerBranch.field))===consume);
    h+='<div class="ed-combo ed-effect"><b>TÜKETTİĞİ ETKİ</b><span><strong>'+esc2(fieldLabel(consume))+'</strong> yükünü tüketir. '+esc2(finisherHint(skill._eldoria.finisher))+'</span></div>';
    if(producer)h+='<div class="ed-combo ed-triggered"><b>ETKİYİ HAZIRLAYAN</b><span>'+esc2(producer.n)+' · '+esc2(producerBranch.n)+'</span></div>';
    h+='<div class="ed-combo ed-prep"><b>NASIL HAZIRLANIR?</b><span>'+esc2(fieldPreparation(n.cls,n.branch,consume))+'</span></div>';
   }
   h+='<div class="ed-stat">Kaynak bedeli <b>'+skill.cost+' '+esc2(def.name==='Savaşçı'?'Öfke':def.name==='Keşiş'?'Ki':def.name==='Kan Şövalyesi'?'Kan':def.name==='Şaman'?'Ruh':'Kaynak')+'</b></div>';
  }else{
   h+='<div class="ed-combo"><b>TETİKLEYİCİ</b><span>'+esc2(triggerText(n.passive.trigger))+'</span></div>';
   h+='<div class="ed-combo ed-effect"><b>USTALIK ETKİSİ</b><span>'+esc2(n.passive.desc)+'</span></div>';
  }
  h+='<div class="ed-tipfoot">';
   if(interactive&&state==='ok')h+='<span class="ed-hold-hint">AÇMAK İÇİN ÜZERİNDE BASILI TUT · ÇERÇEVE DOLUNCA 1 YETENEK PUANI HARCANIR</span>';
   else if(interactive&&rank&&n.kind==='pas')h+='<span class="ed-owned">PASİF ÖĞRENİLDİ</span>';
   else if(interactive&&!rank)h+='<span class="ed-locked">'+esc2(canText(state,n))+'</span>';
   if(skill&&rank&&interactive)h+='<button class="ed-equip" data-act="ed-equip:'+skill.id+'">'+(p.load.includes(skill.id)?'KUŞANMAYI BIRAK':'KUŞAN')+'</button>';
   h+='</div></div>';return h;
 }
 function finisherHint(k){
  const x={
   impact:'Hedefin kırılgan noktasına yüklenir; darbeyi sersemletme veya savunma kırma ile tamamlar.',
   projectile:'Hazırlanan işareti izleyerek uzak hedeflere sıçrayan bir mermi ya da diken gönderir.',
   chain:'İşaretin etkisini yakın hedeflere zincirleme aktarır.',
   whirl:'İşareti çevresine yayar ve geniş bir dönüş saldırısı üretir.',
   blast:'İşareti alan patlamasına dönüştürür.',
   precision:'Zayıf noktaya odaklanır; işaretli hedefe daha isabetli ve ağır vurur.',
   shatter:'Buz, kök veya benzeri kontrol katmanını parçalayarak kırılma etkisi yaratır.',
   echo:'Hazırlanan etkinin ikinci bir yankısını üretir.',
   siphon:'İşareti cana veya sınıf kaynağına dönüştürür.',
   execution:'Hedefin can eşiğini kontrol eder; düşük canlı hedefi infaz eder.',
   purify:'Hazırlanan yükü takım desteği, iyileştirme veya arındırmaya çevirir.',
   riposte:'Önceden karşılanan darbeyi saldırgana geri gönderir.',
   rush:'Hücum izini takip ederek hattın içinden geçer.',
   cut:'Yarayı derinleştirir; kanama ve savunma açığı bırakır.',
   detonate:'Biriktirilmiş karışımı ya da rünü kontrollü biçimde patlatır.',
   leap:'Hazırlanan işaretin üzerine sıçrayıp iniş hasarı verir.',
   assassin_execution:'Suikast açığını tüketip kör hedefi cezalandırır.',
   volatile_mix:'Toksin karışımını yakarak zehir ve yanmayı birlikte yayar.',
   phantom_echo:'Hayalet izini ikinci saldırıya ve gölge savunmasına dönüştürür.',
   judgment:'Günah işaretini kutsal hükme çevirir.',
   omen_replay:'Kötü alameti yeniden oynatıp hedefin hamlesini geciktirir.',
   linebreak:'Saf çatlağını kullanarak düşman hattını yarar.',
   pin_execution:'Kazık izini tüketerek hedefin hazırlığını bozar.',
   lance_chain:'Mızrak işaretini yıldırım zincirine dönüştürür.',
   storm_harvest:'Fırtına tohumunu tüm düşman hattında hasada çevirir.',
   bloom_convert:'Yaşam filizini takım iyileştirmesine dönüştürür.',
   stagger:'Denge kırığını parçalayarak sersemletme ve savunma açığı bırakır.',
   wind_vortex:'Rüzgâr izini hortuma çevirip düşmanları yavaşlatır.',
   breath_release:'Nefes yükünü boşaltarak kendini ve bir yoldaşını iyileştirir.',
   blood_counter:'Kan kalkanında emilen hasarı karşı saldırıyla geri gönderir.',
   blood_rune:'Kan rününü yakıp kanamalı hedefte ek patlama üretir.',
   grave_siphon:'Mezar işaretini sökerek destek etkilerini siler ve can çeker.',
   ancestor_echo:'Ata işaretini takım yenilenmesiyle birlikte yankılı saldırıya çevirir.',
   conduit_chain:'Gök çentiğini düşman hattında iletir.',
   freeze_burst:'Kırağı işaretini parçalayarak donmuş hedefte patlama üretir.',
   cinder_circle:'Köz çanağını yakıcı kor çemberine dönüştürür.'
  };
  return x[k]||'Hazırlanan işareti kendine özgü bir sonuca dönüştürür.';
 }
 // The combat tile tooltip reuses the skill-tree catalogue details, so a mark's producer and consumer are visible in both places.
 if(typeof skFxLines==='function'){
  const oldBattleSkillLines=skFxLines;
  skFxLines=function(s){
   const lines=oldBattleSkillLines.apply(this,arguments),ed=s&&s._eldoria;
   if(!ed)return lines;
   const branches=ELDORIA_SKILL_CATALOG[s.cls]&&ELDORIA_SKILL_CATALOG[s.cls].branches||[];
   const branch=branches.find(b=>b.id===ed.branch);
   const fieldProducer=key=>{const b=branches.find(x=>x.skills.some(a=>((a.extra&&a.extra.mark)||(a.kind==='field'&&x.field))===key));return b?{branch:b,skill:b.skills.find(a=>((a.extra&&a.extra.mark)||(a.kind==='field'&&b.field))===key)}:null};
   if(ed.key){
    const consumers=branches.flatMap(b=>b.skills.filter(x=>x.extra&&x.extra.consume===ed.key).map(x=>x.n));
    const personal=ed.kind==='resource'||['rage_brand','martyr_vow','monk_counter','blood_guard','blood_oath'].includes(ed.key);
    lines.push('<b class="skill-detail-label">UYGULADIĞI ETKİ:</b> '+esc2(fieldLabel(ed.key))+(personal?' yükünü kendi üzerinde biriktirir.':' etkisini hedef üzerinde oluşturur.'));
    if(consumers.length)lines.push('<b class="skill-detail-label">TETİKLENEN YETENEKLER:</b> '+consumers.map(esc2).join(' · '));
   }
   if(ed.kind==='finisher'&&ed.consume){
    const producer=fieldProducer(ed.consume);
    lines.push('<b class="skill-detail-label">TÜKETTİĞİ ETKİ:</b> '+esc2(fieldLabel(ed.consume))+' yükünü tüketir.');
    if(producer)lines.push('<b class="skill-detail-label">ETKİYİ UYGULAYAN:</b> '+esc2(producer.skill.n)+' · '+esc2(producer.branch.n));
    lines.push('<b class="skill-detail-label">NASIL HAZIRLANIR?:</b> '+esc2(fieldPreparation(s.cls,Math.max(0,branches.indexOf(branch)),ed.consume)));
    lines.push('<b class="skill-detail-label">ÖZEL REAKSİYON:</b> '+esc2(finisherHint(ed.finisher)));
   }
   return lines;
  };
 }
 function triggerText(k){
  const m={
   on_aegis_blast:'Aegis patlaması yaptığında',on_aegis_debuff:'Aegis halkası altındaki hedef zayıflatıldığında',on_air_prepare:'Havada saldırı hazırladığında',
   on_ally_critical:'Bir müttefik kritik darbe aldığında',on_ally_death:'Bir müttefik düştüğünde',on_ally_heal:'Bir müttefiki iyileştirdiğinde',on_ancestor_echo:'Ata yankısı tetiklendiğinde',
   on_bleed_hit:'Kanayan hedefe vurduğunda',on_bleed_kill:'Kanayan hedefi öldürdüğünde',on_blind_hit:'Kör hedefe vurduğunda',on_block:'Bir saldırıyı blokladığında',
   on_blood_heal:'Kan gücüyle iyileştiğinde',on_blood_shield_break:'Kan kalkanı kırıldığında',on_bloom_heal:'Filiz iyileştirmesi yaptığında',
   on_boss_combo:'Boss üzerinde kombo tamamladığında',on_boss_rune_burst:'Boss üzerindeki rün patladığında',on_boss_stun:'Boss\'u sersemlettiğinde',
   on_branch_chain:'Farklı uzmanlık dallarını art arda kullandığında',on_breath_cycle:'Nefes döngüsünü tamamladığında',on_buff_strip:'Düşmanın güçlendirmesini sildiğinde',
   on_burn_cleanse:'Yanma etkisini temizlediğinde',on_burn_kill:'Yanma ile hedef öldürdüğünde',on_chain_hit:'Zincir saldırısı sıçradığında',on_chain_kill:'Zincir saldırısıyla hedef öldürdüğünde',
   on_charge_kill:'Saldırı hazırlığındaki hedefi öldürdüğünde',on_cinder_kill:'Yanmış hedefi öldürdüğünde',on_claw_kill:'Pençe biçimindeyken hedef öldürdüğünde',
   on_cleanse:'Bir kötü etkiyi temizlediğinde',on_combo:'Bir yetenek kombosu tamamladığında',on_combo_kill:'Kombo ile hedef öldürdüğünde',
   on_companion_guard:'Yoldaşın seni koruduğunda',on_control_poison:'Zehirli hedefi kontrol etkisine aldığında',on_counter_success:'Karşı saldırı gerçekleştirdiğinde',
   on_cover_block:'Koruma altındaki müttefike saldırı geldiğinde',on_cover_turn:'Koruma duruşuyla turu tamamladığında',
   on_cross_branch:'Başka bir uzmanlık dalına geçtiğinde',on_cross_element_hit:'Farklı elementle işaretli hedefe vurduğunda',on_cursed_hit:'Zayıflatılmış hedefe vurduğunda',
   on_damage_share:'Müttefik adına hasar üstlendiğinde',on_dark_cleanse:'Karanlık etkiyi temizlediğinde',on_deadeye_stance:'Keskin nişancı duruşuna geçtiğinde',
   on_defence_strip:'Düşmanın savunma güçlendirmesini sildiğinde',on_dodge:'Bir saldırıdan kaçındığında',on_double_trap:'Aynı hedefte ikinci tuzağı kurduğunda',
   on_dragon_landing:'Ejder inişini tamamladığında',on_dual_debuff:'Hedefte iki zayıflatma biriktiğinde',on_dual_rune:'Hedefte iki ayrı rün bulunduğunda',
   on_dual_status:'Hedefte iki farklı durum etkisi bulunduğunda',on_duel_attacked:'Düello işaretli hedefe saldırdığında',on_duel_kill:'Düello işaretli hedefi öldürdüğünde',
   on_early_detonation:'Sabotaj fitilini erken patlattığında',on_earth_stun:'Toprak etkisiyle sersemlettiğinde',on_echo:'Bir yeteneğin yankısı tekrarlandığında',
   on_element_cycle:'Element döngüsünü tamamladığında',on_element_weave:'Ardışık farklı elementler kullandığında',on_execute_kill:'İnfazla hedef öldürdüğünde',
   on_execute_window:'İnfaz penceresi açıldığında',on_failed_execute:'İnfaz eşiği sağlanamadığında',on_feather_dodge:'Tüy biçiminde saldırıdan kaçındığında',
   on_field_switch:'Farklı bir alan veya işarete geçtiğinde',on_fire_water_combo:'Ateş ve suyu art arda kullandığında',on_foresight_heal:'Öngörüden sonra iyileştirme yaptığında',
   on_form_switch:'Yaban biçimini değiştirdiğinde',on_fracture_hit:'Zırhı kırılmış hedefe ilk vuruşta',on_freeze_shatter:'Donmuş hedefi parçaladığında',
   on_front_hit:'Ön saftan saldırı yaptığında',on_frost_cleanse:'Donma etkisini temizlediğinde',on_gallop:'Atlı hücumu başlattığında',
   on_guard_hit:'Koruma altındaki hedef darbe aldığında',on_haste_apply:'Hız artışı uyguladığında',on_haste_hit:'Hız artışı sürerken vurduğunda',
   on_hold_breath_hit:'Nefesini tuttuktan sonra vurduğunda',on_hp_cost:'Can bedeli ödediğinde',on_ice_shell_break:'Buz kabuğu kırıldığında',
   on_intercept:'Müttefik yerine hasar aldığında',on_intercept_heal:'Üstlendiği hasardan sonra iyileştiğinde',on_interrupt:'Düşmanın hazırlığını bozduğunda',
   on_intervene:'Bir müttefikin saldırısını üzerine çektiğinde',on_kill:'Bir düşmanı öldürdüğünde',on_leaf_block:'Yaprak zırhıyla darbe karşıladığında',
   on_leech_kill:'Can çalma yeteneğiyle öldürdüğünde',on_life_link_turn:'Yaşam bağı sürerken tur başladığında',on_lifesteal:'Can çalma gerçekleştirdiğinde',
   on_lightning_chain:'Yıldırım başka hedefe sıçradığında',on_line_entry:'Düşman hattına girdiğinde',on_linked_death:'Yaşam ağı ölümcül darbeyi karşıladığında',
   on_low_health:'Canı kritik seviyeye indiğinde',on_low_health_heal:'Canı azken iyileştirildiğinde',on_low_target_mark:'Canı azalmış hedefi işaretlediğinde',
   on_mark_buff:'İşaretli hedefe güçlendirme uyguladığında',on_mark_crit:'İşaretli hedefe kritik vurduğunda',on_mark_kill:'İşaretli hedefi öldürdüğünde',
   on_mechanism_break:'Düşman mekanizmasını bozduğunda',on_moon_echo:'Ay işaretini yankıladığında',on_moon_phase:'Ay evresi değiştiğinde',
   on_multi_detonation:'Birden fazla işareti aynı anda patlattığında',on_multi_fracture:'Birden fazla hedefin zırhını kırdığında',on_oath_rescue:'Kan yemini bir müttefiki ölümden kurtardığında',
   on_omen_burst:'Kâhin alameti tetiklendiğinde',on_overheal:'Gereğinden fazla iyileştirme yaptığında',on_pack_focus:'Sürü işaretli hedefe odaklandığında',
   on_pain_share:'Müttefik hasarını paylaştığında',on_pet_kill:'Yoldaşın bir hedefi öldürdüğünde',on_phantom_guard:'Hayalet koruması devreye girdiğinde',
   on_phantom_hit:'Hayalet yankısı isabet ettiğinde',on_pin_hold:'Kazık işaretli hedef yerinde tutulduğunda',on_pin_kill:'Kazık işaretli hedef öldürüldüğünde',
   on_poison_bloom:'Zehirli filiz yayıldığında',on_poison_cleanse:'Zehir etkisini temizlediğinde',on_pre_attack_dodge:'Saldırı gelmeden önce kaçındığında',
   on_pressure_element:'Basınç noktası elementle tetiklendiğinde',on_pressure_strip:'Basınç noktası güçlendirmeyi söktüğünde',on_prey_dodge:'Av işaretli hedefin saldırısından kaçındığında',
   on_prey_kill:'Av işaretli hedefi öldürdüğünde',on_rage_spend:'Öfke harcadığında',on_redemption:'Kefaret etkisi tamamlandığında',
   on_redirect:'Saldırıyı yönlendirdiğinde',on_regen_strip:'Yenilenme etkisini sildiğinde',on_repeat_root:'Kök işaretini yeniden uyguladığında',
   on_rewind:'Zamanı geri sardığında',on_rime_hit:'Kırağı veya yavaşlama altındaki hedefe vurduğunda',on_riposte:'Karşılık vuruşu yaptığında',
   on_root_trigger:'Kök tuzağı tetiklendiğinde',on_rune_burst:'Rün patlaması gerçekleştiğinde',on_rune_consume:'Bir rün veya işaret tükettiğinde',
   on_rune_stack:'Hedefte yeni rün katmanı biriktiğinde',on_shatter:'Buz veya zırh katmanı kırıldığında',on_shield_break:'Kalkanı kırıldığında',
   on_slow_lightning:'Yavaş hedefe yıldırım vurduğunda',on_slow_storm:'Yavaş hedef fırtınayla vurulduğunda',on_spell_weave:'Büyü dizisi örüldüğünde',
   on_spirit_cleanse:'Ruh etkisini temizlediğinde',on_stagger_combo:'Sersemletme kombosu tamamlandığında',on_storm_combo:'Fırtına kombosu tamamlandığında',
   on_storm_feed:'Fırtına alanı güçlendiğinde',on_stun_apply:'Sersemletme uyguladığında',on_stun_hit:'Sersemlemiş hedefe vurduğunda',
   on_stun_mark:'Sersemlemiş hedefi işaretlediğinde',on_take_wound:'Müttefikten kötü etki üstlendiğinde',on_team_support:'Takıma destek yeteneği uyguladığında',
   on_thorn_react:'Diken etkisi karşılık verdiğinde',on_three_skills:'Üç farklı yeteneği art arda kullandığında',on_three_skills_same_target:'Aynı hedefe üç farklı yetenek vurduğunda',
   on_totem_combo:'Totem kombosu tamamlandığında',on_totem_kill:'Totem etkisiyle hedef öldürüldüğünde',on_totem_variety:'Farklı totemler kurduğunda',
   on_toxin_spread:'Toksin başka hedefe yayıldığında',on_trap_escape:'Hedef tuzaktan kurtulduğunda',on_trap_interrupt:'Tuzak düşman hazırlığını bozduğunda',
   on_void_hit:'Hiçlik işaretli hedefe vurduğunda',on_void_kill:'Hiçlik işaretli hedefi öldürdüğünde',on_wait_turn:'Eylem kullanmadan turu bitirdiğinde',
   on_whirl_hit:'Dönüş saldırısı isabet ettiğinde'
  };
  return m[k]||'Sınıf ustalığı tetiklendi.';
 }
 function canText(s,n){if(s==='req'&&n&&n.cls==='warrior'&&n.parents&&n.parents.length>1)return'Bitirişe ulaşmak için '+n.parents.map(id=>NODE_INDEX[id]&&NODE_INDEX[id].n||'bağlı mühür').join(' ve ')+' mühürlerini öğrenmelisin.';return({lv:'Seviye '+n.lv+' olduğunda açılır.',req:'Önce bağlı mühürlerden birini uyandır.',pt:'Yetenek puanın yok.',max:'Bu yetenek zaten öğrenildi.'})[s]||'Henüz açılamıyor.'}
 function canLearn(p,n){
  if(!p||!n||n.cls!==p.cls)return'sub';
  if((p.tal||{})[n.id]>=n.max)return'max';
  if((p.lvl||1)<n.lv)return'lv';
  if(n.parents&&n.parents.length){const ready=n.cls==='warrior'?n.parents.every(id=>(p.tal||{})[id]>0):n.parents.some(id=>(p.tal||{})[id]>0);if(!ready)return'req'}
  if(talPts(p)-talSpent(p)<=0)return'pt';
  return'ok';
 }

 function ensure(p){
  if(!p||!ELDORIA_SKILL_CATALOG[p.cls])return;
  p.tal=p.tal||{};p.talFree=p.talFree||{};p.sk=p.sk||{};p.load=p.load||[];p.skm=p.skm||{};
  if(!p._eldoriaCodexV||p._eldoriaCodexV<2){
   let old=0;for(const id in p.tal)old+=Math.max(0,(p.tal[id]||0)-(p.talFree[id]?1:0));
   p.talB=Math.max(0,p.talB||0)+Math.floor(old/3);
   p.tal={};p.talFree={};p.sk={};p.load=[];
   for(const n of T9[p.cls][0].nodes)if(n.free){p.tal[n.id]=1;p.talFree[n.id]=1;if(n.act){p.sk[n.act]=1;if(!p.load.includes(n.act)&&p.load.length<loadSlots(p))p.load.push(n.act)}}
   p._eldoriaCodexV=2;p._constellationV=2;
  }
  if((p._eldoriaCodexV||0)<3){if((p.lvl||1)>1)p.talB=Math.max(0,p.talB||0)+20;p.talRankSpent=0;p._eldoriaCodexV=3}
  p.talRankSpent=Math.max(0,p.talRankSpent||0);
  const allowed=new Set(SK[p.cls].map(s=>s.id));
  for(const id of Object.keys(p.sk))if(!allowed.has(id)){delete p.sk[id];p.load=p.load.filter(x=>x!==id)}
  p.load=p.load.filter(id=>!!p.sk[id]&&allowed.has(id));
  for(const n of T9[p.cls][0].nodes)if(n.free&&!p.tal[n.id]){p.tal[n.id]=1;p.talFree[n.id]=1;if(n.act){p.sk[n.act]=1;if(!p.load.includes(n.act)&&p.load.length<loadSlots(p))p.load.push(n.act)}}
 }
 function updatePassiveSnapshot(p){
  p._eldoriaPassives=[];
  for(const n of T9[p.cls][0].nodes)if(n.kind==='pas'&&(p.tal[n.id]||0)>0)p._eldoriaPassives.push(n._eldoriaPassive);
 }
 // Export progression functions used by the rest of the game.
 talPts=function(p){const level=(p&&p.lvl)||1;return Math.max(0,(level-1)*3)+(p&&p.talB||0)};
 talSpent=function(p){return talSpentInternal(p)};
 function talSpentInternal(p){let n=Math.max(0,p&&p.talRankSpent||0);for(const id in p&&p.tal||{}){const node=NODE_INDEX[id];if(node&&node.cls===p.cls)n+=Math.max(0,(p.tal[id]||0)-(p.talFree&&p.talFree[id]?1:0))}return n}
 t9Can=canLearn;
 t9Ensure=ensure;
 const oldClassSkills=classSkills;
 classSkills=function(p){return p&&SK[p.cls]?SK[p.cls]:oldClassSkills.apply(this,arguments)};
 const oldHeroSkills=heroSkills;
 heroSkills=function(p){
  if(!p||!SK[p.cls])return oldHeroSkills.apply(this,arguments);
  const out=[];for(const id of p.load||[]){const s=SKX[id];if(!s||s.cls!==p.cls||!p.sk[id]||s.lv>p.lvl)continue;const rank=Math.max(1,p.sk[id]);out.push(p.cls==='warrior'?warriorSkillPreview(p,s):Object.assign({},s,{rank}))}return out;
 };
 const oldTalPv=talPv;
 talPv=function(p,pv){if(oldTalPv)oldTalPv.apply(this,arguments);if(!p||!SK[p.cls])return;updatePassiveSnapshot(p);pv._eldoriaCodex={passives:p._eldoriaPassives.slice(),class:p.cls};};
 if(Array.isArray(SAVEF))for(const k of ['_eldoriaCodexV','talB','talFree','talRankSpent'])if(!SAVEF.includes(k))SAVEF.push(k);
 const oldNew=newPlayer;
 newPlayer=function(){const p=oldNew.apply(this,arguments);if(p&&SK[p.cls]){ensure(p);recalc(p)}return p};
 const oldRestore=restorePlayer;
 restorePlayer=function(o){const p=oldRestore.apply(this,arguments);if(p&&SK[p.cls]){ensure(p);recalc(p)}return p};
 if(G&&G.p&&SK[G.p.cls])ensure(G.p);
 function view(){
  if(!G.edView)G.edView={s:.55,x:0,y:0,ready:false,userMoved:false,version:12};
  const V=G.edView;
  if(V.version!==14){V.s=.55;V.x=0;V.y=0;V.ready=false;V.userMoved=false;V.version=14}
  if(!Number.isFinite(V.s)||V.s<.12){V.s=.5;V.ready=false}
  return V;
 }
 function graphBounds(cls){
  if(cls==='warrior'){const ns=T9.warrior[0].nodes;let minX=0,maxX=WARRIOR_BOARD.w,minY=0,maxY=WARRIOR_BOARD.h;for(const n of ns){minX=Math.min(minX,n.x-110);maxX=Math.max(maxX,n.x+110);minY=Math.min(minY,n.y-90);maxY=Math.max(maxY,n.y+90)}for(let i=0;i<6;i++){const q=branchLabelPoint(i,cls);minX=Math.min(minX,q.x-190);maxX=Math.max(maxX,q.x+190);minY=Math.min(minY,q.y-50);maxY=Math.max(maxY,q.y+60)}return{minX,maxX,minY,maxY}}
  const nodes=T9[cls][0].nodes,dims=mapDimensions(cls);
  let minX=dims.cx-106,maxX=dims.cx+106,minY=dims.cy-106,maxY=dims.cy+106;
  for(const n of nodes){const r=n.kind==='act'?(n.big?48:38):34;minX=Math.min(minX,n.x-r);maxX=Math.max(maxX,n.x+r);minY=Math.min(minY,n.y-r);maxY=Math.max(maxY,n.y+r)}
  const branchCount=ELDORIA_SKILL_CATALOG[cls].branches.length;
  for(let i=0;i<branchCount;i++){const q=branchLabelPoint(i,cls),pad=116;minX=Math.min(minX,q.x-pad);maxX=Math.max(maxX,q.x+pad);minY=Math.min(minY,q.y-28);maxY=Math.max(maxY,q.y+28)}
  return{minX,maxX,minY,maxY};
 }
 function placeMap(){
  const vp=$('edViewport'),wrap=$('edMapWrap');if(!vp||!wrap)return;
  const V=view();
  if(!V.ready){
   const b=graphBounds(G.p.cls),pad=36,w=Math.max(1,b.maxX-b.minX),h=Math.max(1,b.maxY-b.minY);
   const fitW=Math.max(140,vp.clientWidth-pad*2),fitH=Math.max(140,vp.clientHeight-pad*2);
   const warrior=G.p&&G.p.cls==='warrior';
   V.s=cl(Math.min(fitW/w,fitH/h,warrior ? .98 : 1.05),warrior ? .18 : .12,warrior ? .98 : 1.05);
   V.x=vp.clientWidth/2-((b.minX+b.maxX)/2)*V.s;
   V.y=vp.clientHeight/2-((b.minY+b.maxY)/2)*V.s;
   V.ready=true;V.userMoved=false;
  }
  wrap.style.transformOrigin='0 0';wrap.style.setProperty('--ed-ui-scale',String(cl(1/Math.max(.36,V.s),1,1.5)));wrap.style.transform='translate('+V.x+'px,'+V.y+'px) scale('+V.s+')';
 }
 function legacyMapHTML(p){
  const nodes=T9[p.cls][0].nodes,edges=[],dims=mapDimensions(p.cls),mapW=dims.w,mapH=dims.h;
  const anchors=ELDORIA_SKILL_CATALOG[p.cls].branches.map((b,i)=>branchAnchor(i,p.cls));
  const warriorPalette=['#d98b69','#d9b66f','#83b8ad','#b69bd0','#98add2','#c87973'];
  const branchColor=i=>p.cls==='warrior'?warriorPalette[i%warriorPalette.length]:ELDORIA_SKILL_CATALOG[p.cls].color;
  for(let i=0;i<anchors.length;i++){
   const b=ELDORIA_SKILL_CATALOG[p.cls].branches[i],q=branchLabelPoint(i,p.cls),accent=branchColor(i);
   if(p.cls==='warrior')edges.push('<path class="ed-route" style="--branch-color:'+accent+'" d="'+routePath(WARRIOR_ROUTES[i])+'"/>');
   edges.push('<g class="ed-branch-label" style="--branch-color:'+accent+'"><rect x="'+(q.x-(p.cls==='warrior'?135:108))+'" y="'+(q.y-21)+'" width="'+(p.cls==='warrior'?270:216)+'" height="42"/><text x="'+q.x+'" y="'+(q.y+6)+'" text-anchor="middle">'+esc2(b.n)+'</text></g>');
   const root=nodes.find(n=>n.branch===i&&n.kind==='act'&&n.slot===0);
   if(root)edges.push('<path class="ed-edge ed-core-link" style="--branch-color:'+accent+'" d="'+edgePath({x:dims.cx,y:dims.cy},root)+'"/>');
  }
  for(const n of nodes)for(const id of n.parents||[]){
   const q=NODE_INDEX[id];if(!q)continue;const accent=branchColor(n.branch);
   edges.push('<path class="ed-edge branch-'+n.branch+' '+(n.kind==='pas'?'passive-link':'main-link')+(p.tal[id]&&p.tal[n.id]?' learned':'')+'" style="--branch-color:'+accent+'" d="'+edgePath(q,n)+'"/>');
  }
  let h='<div class="ed-map" style="width:'+mapW+'px;height:'+mapH+'px"><svg class="ed-lines" viewBox="0 0 '+mapW+' '+mapH+'" width="'+mapW+'" height="'+mapH+'"><defs><pattern id="edPixelDust" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M2 4h2M15 15h3M7 21h2" stroke="#a6b5cc" stroke-opacity=".12" stroke-width="2" shape-rendering="crispEdges"/></pattern></defs><rect width="'+mapW+'" height="'+mapH+'" fill="#0a101a"/><rect width="'+mapW+'" height="'+mapH+'" fill="url(#edPixelDust)"/>'+edges.join('')+'</svg><div class="ed-core" style="left:'+(dims.cx-88)+'px;top:'+(dims.cy-88)+'px"><span class="ed-core-icon">'+esc2(ELDORIA_SKILL_CATALOG[p.cls].icon)+'</span><b>ELDORIA</b><small>'+esc2(ELDORIA_SKILL_CATALOG[p.cls].name)+'</small></div>'
  for(const n of nodes){
   const rank=p.tal[n.id]||0,state=canLearn(p,n),active=n.kind==='act',accent=branchColor(n.branch);
   const c='ed-node '+(active?'active':'passive')+(n.big?' keystone':'')+(rank?' learned':'')+(state==='ok'?' ready':'')+(['lv','req','pt'].includes(state)?' locked':'');
   const family=ELDORIA_SKILL_CATALOG[p.cls].branches[n.branch].family;
   const glyphs={steel:['⚒','▣','✧','♜'],blood:['◉','⌁','✹','♥'],ward:['▤','⌑','⬡','⛨'],shadow:['◈','⌁','✦','◉'],spirit:['✧','☼','◌','♧'],fire:['♨','☄','✹','✦'],frost:['❄','◇','✧','❅'],storm:['ϟ','⌁','⚡','✦'],rune:['⌘','◇','✧','⌬'],echo:['◷','◌','⌁','✧'],root:['♧','❧','◆','✿'],venom:['☠','⚗','◉','✹'],wind:['≋','➶','⌁','✧'],water:['◉','≈','✧','♧'],earth:['◆','▣','⬟','✹']};
   const symbol=active?(glyphs[family]||[ELDORIA_SKILL_CATALOG[p.cls].icon])[n.slot]||ELDORIA_SKILL_CATALOG[p.cls].icon:'✧';
   let art=esc2(symbol);
   if(active&&typeof skillIcon==='function'&&typeof icoHTML==='function'&&typeof CLS!=='undefined'&&CLS[p.cls]){try{art=icoHTML(skillIcon(SKX[n.act],CLS[p.cls].style),30)}catch(_e){}}
   h+='<button class="'+c+'" data-node="'+n.id+'" style="left:'+n.x+'px;top:'+n.y+'px;--branch-color:'+accent+'" aria-label="'+esc2(n.n)+' · Seviye '+n.lv+'"><span class="ed-node-art">'+art+'</span>'+(active?'<b class="ed-order">'+(n.slot+1)+'</b>':'')+'<i class="ed-state">'+(rank?'✓':state==='ok'?'✦':state==='lv'?'⌑':state==='req'?'↗':'')+'</i><small>'+esc2(n.n)+'</small></button>';
  }
  return h+'</div>';
 }
 function warriorMapHTML(p){
  const nodes=T9.warrior[0].nodes,branches=ELDORIA_SKILL_CATALOG.warrior.branches,dims=mapDimensions('warrior');
  const focus=Number.isInteger(G.edBranchFocus)?cl(G.edBranchFocus,0,branches.length-1):null;
  const edges=[],headers=[],buttons=[],palette=WARRIOR_BOARD.colors;
  for(let bi=0;bi<branches.length;bi++){
   const panel=warriorPanel(bi),branch=branches[bi],branchNodes=nodes.filter(n=>n.branch===bi);
   const accent=palette[bi],muted=focus!==null&&focus!==bi;
   const root=branchNodes.find(n=>n.kind==='act'&&n.slot===0);if(root)edges.push('<path class="ed-core-route '+(muted?'branch-muted':'')+'" style="--branch-color:'+accent+'" d="'+edgePath({x:dims.w/2,y:dims.h/2},root)+'"/>');
   
   for(const n of branchNodes)for(const id of n.parents||[]){
    const parent=NODE_INDEX[id];if(!parent)continue;
    const learnedEdge=(p.tal||{})[id]&&(p.tal||{})[n.id],passive=n.kind==='pas';
    edges.push('<path class="ed-edge branch-'+bi+' '+(passive?'passive-link':'main-link')+(learnedEdge?' learned':'')+(muted?' branch-muted':'')+'" style="--branch-color:'+accent+'" d="'+edgePath(parent,n)+'"/>');
   }
   const learned=branchNodes.filter(n=>(p.tal||{})[n.id]>0).length;
   const label=branchLabelPoint(bi,'warrior');headers.push('<div class="ed-branch-heading '+(muted?'branch-muted':'')+(focus===bi?' focused':'')+'" style="left:'+label.x+'px;top:'+label.y+'px;--branch-color:'+accent+'"><span class="ed-branch-number">'+String(bi+1).padStart(2,'0')+'</span><div class="ed-branch-heading-copy"><small>UZMANLIK</small><b>'+esc2(branch.n)+'</b><span>'+esc2(branch.d)+'</span></div><div class="ed-branch-progress"><b>'+learned+'/8</b><span>ÖĞRENİLDİ</span><i><em style="width:'+(learned/7*100)+'%"></em></i></div></div>');
   for(const n of branchNodes){
    const rank=(p.tal||{})[n.id]||0,state=canLearn(p,n),active=n.kind==='act';
    const c='ed-node '+(active?'active':'passive')+(n.big?' keystone':'')+(rank?' learned':'')+(state==='ok'?' ready':'')+(['lv','req','pt'].includes(state)?' locked':'')+(muted?' branch-muted':'')+' branch-'+bi;
    const family=branch.family,glyphs={steel:['⚒','▣','✧','♜'],blood:['◉','⌁','✹','♥'],ward:['▤','⌑','⬡','⛨'],shadow:['◈','⌁','✦','◉'],spirit:['✧','☼','◌','♧'],fire:['♨','☄','✹','✦'],frost:['❄','◇','✧','❅'],storm:['ϟ','⌁','⚡','✦'],rune:['⌘','◇','✧','⌬'],echo:['◷','◌','⌁','✧'],root:['♧','❧','◆','✿'],venom:['☠','⚗','◉','✹'],wind:['≋','➶','⌁','✧'],water:['◉','≈','✧','♧'],earth:['◆','▣','⬟','✹']};
    const symbol=active?(glyphs[family]||['⚔','✦','✧','♜'])[n.slot]||'⚔':(n.slot===0?'✧':n.slot===1?'◇':'✦');
    let art=esc2(symbol);
    if(active&&typeof skillIcon==='function'&&typeof icoHTML==='function'&&typeof CLS!=='undefined'&&CLS.warrior){try{art=icoHTML(skillIcon(SKX[n.act],CLS.warrior.style),34)}catch(_e){}}
    const skillRank=active?(p.sk&&p.sk[n.act]||0):0;
    const meta=active?(skillRank?'USTALIK '+skillRank+'/15':'AÇILMA · SV '+n.lv):'PASİF · SV '+n.lv;
    buttons.push('<button class="'+c+'" data-node="'+n.id+'" data-branch="'+bi+'" style="left:'+n.x+'px;top:'+n.y+'px;--branch-color:'+accent+'" aria-label="'+esc2(n.n)+' · '+esc2(branch.n)+' · Seviye '+n.lv+'"><span class="ed-node-art">'+art+'</span><span class="ed-node-copy"><b class="ed-node-name">'+esc2(n.n)+'</b><small class="ed-node-meta">'+meta+'</small></span>'+(active?'<b class="ed-order">'+(n.slot+1)+'</b>':'')+'<i class="ed-state">'+(rank?'✓':state==='ok'?'✦':state==='lv'?'Ⅱ':state==='req'?'↗':state==='pt'?'·':'')+'</i></button>');
   }
  }
  const pattern='<defs><pattern id="edWarriorGrid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#aab9ad" stroke-opacity=".045" stroke-width="1"/><circle cx="1" cy="1" r="1" fill="#c3d3c4" fill-opacity=".11"/></pattern></defs>';
  return '<div class="ed-map ed-warrior-map" style="width:'+dims.w+'px;height:'+dims.h+'px"><svg class="ed-lines ed-warrior-lines" viewBox="0 0 '+dims.w+' '+dims.h+'" width="'+dims.w+'" height="'+dims.h+'">'+pattern+'<rect width="'+dims.w+'" height="'+dims.h+'" fill="#10191b"/><rect width="'+dims.w+'" height="'+dims.h+'" fill="url(#edWarriorGrid)"/><circle class="ed-core-halo" cx="'+(dims.w/2)+'" cy="'+(dims.h/2)+'" r="118"/><circle class="ed-core-ring" cx="'+(dims.w/2)+'" cy="'+(dims.h/2)+'" r="66"/>'+edges.join('')+'</svg><div class="ed-warrior-core" style="left:'+(dims.w/2)+'px;top:'+(dims.h/2)+'px"><span>✦</span><b>ELDORIA</b><small>SAVAŞIN ÖZÜ</small></div>'+headers.join('')+buttons.join('')+'</div>';
 }
 function mapHTML(p){return p&&p.cls==='warrior'?warriorMapHTML(p):legacyMapHTML(p)}
 const legacyTalHTML=talHTML;
 talHTML=function(){
  const p=G.p;if(!p||!SK[p.cls])return'';
  if(p.cls!=='warrior')return legacyTalHTML.apply(this,arguments);
  ensure(p);
  const branches=ELDORIA_SKILL_CATALOG.warrior.branches;
  if(G.edBranchFocus!==null&&(!Number.isInteger(G.edBranchFocus)||G.edBranchFocus<0||G.edBranchFocus>=branches.length))G.edBranchFocus=null;
  G.edPinned=null;
  const nodes=T9.warrior[0].nodes,bi=G.edBranchFocus;
  const free=talPts(p)-talSpentInternal(p),learned=nodes.filter(n=>(p.tal||{})[n.id]>0).length,pendingUpgrade=warriorPendingUpgrade(p);
  const dims=mapDimensions(p.cls),V=view(),resetCost=typeof talResetCost==='function'?talResetCost():100+p.lvl*p.lvl*4;
  let h='<div class="ed-shell ed-warrior-shell"><header class="ed-warrior-header"><div class="ed-warrior-title"><span class="ed-warrior-crest">⚔</span><div><small>ELDORIA / USTALIK ARŞİVİ</small><h2>SAVAŞÇI <i>·</i> SAVAŞ SANATLARI</h2><p>Hazırlık kollarını kur, kombonu tamamla ve pasiflerini savaş tarzına bağla.</p></div></div><div class="ed-warrior-stats"><div><small>KULLANILABİLİR PUAN</small><b>'+free+'</b></div><div><small>ÖĞRENİLEN MÜHÜR</small><b>'+learned+' <i>/ 78</i></b></div><div><small>KARAKTER SEVİYESİ</small><b>'+p.lvl+'</b></div></div><button class="ed-modal-close" data-act="close:pSkills" aria-label="Yetenek ağacını kapat" title="Kapat">×</button></header>';
  h+='<nav class="ed-branch-jumps" aria-label="Savaşçı uzmanlık dalları"><button class="ed-branch-jump all '+(bi===null?'selected':'')+'" data-act="ed-focus:all" style="--branch-color:#d5bf94"><span class="ed-jump-mark">✧</span><b>TÜMÜ</b><small>Genel görünüm</small></button>';
  for(let i=0;i<branches.length;i++){
   const b=branches[i],branchNodes=nodes.filter(n=>n.branch===i),done=branchNodes.filter(n=>(p.tal||{})[n.id]>0).length,accent=WARRIOR_BOARD.colors[i];
   h+='<button class="ed-branch-jump '+(bi===i?'selected':'')+'" data-act="ed-focus:'+i+'" style="--branch-color:'+accent+'"><span class="ed-jump-mark">'+String(i+1).padStart(2,'0')+'</span><b>'+esc2(b.n)+'</b><small>'+done+' / 13 mühür</small></button>';
  }
  h+='</nav><div class="ed-warrior-tools"><div class="ed-warrior-legend"><span><i class="active"></i> Aktif</span><span><i class="passive"></i> Pasif</span><span><i class="ready"></i> Açılabilir</span><span><i class="learned"></i> Öğrenildi</span></div><div class="ed-warrior-controls"><button data-act="ed-zoom:out" title="Uzaklaştır">−</button><button data-act="ed-zoom:in" title="Yakınlaştır">+</button><button data-act="ed-zoom:home" title="Tüm dalları ekrana sığdır">TÜMÜNÜ GÖR</button><button data-act="ed-reset" title="Yetenek puanlarını iade et"'+(talSpentInternal(p)?'':' disabled')+'>YENİDEN ŞEKİLLENDİR · '+resetCost+' ALTIN</button></div></div>';
  h+='<div class="ed-viewport ed-warrior-viewport" id="edViewport"><div id="edMapWrap" style="width:'+dims.w+'px;height:'+dims.h+'px;transform-origin:0 0;transform:translate('+V.x+'px,'+V.y+'px) scale('+V.s+')">'+mapHTML(p)+'</div><div class="ed-preview" id="edPreview" hidden></div><div class="ed-viewport-hint"><span>FARE TEKERLEĞİ · YAKINLAŞTIR</span><i></i><span>BOŞ ALANI SÜRÜKLE · HARİTAYI TAŞI</span></div></div>';
  if(pendingUpgrade&&pendingUpgrade.skill){const opts=warriorUpgradeOptions(pendingUpgrade.skill._eldoria.branch);h+='<div class="ed-rank-modal" id="edRankModal"><div class="ed-rank-modal-backdrop"></div><div class="ed-rank-modal-card"><div class="ed-rank-modal-head"><small>USTALIK GELİŞİMİ</small><h3>'+esc2(pendingUpgrade.skill.n)+' · KADEME '+pendingUpgrade.rank+'</h3><p>Bir geliştirme seç. Seçimin bu kademeye kalıcı olarak işlenir.</p></div><div class="ed-rank-modal-options">'+opts.map(o=>'<button class="ed-rank-modal-option" data-act="ed-pick:'+pendingUpgrade.id+':'+pendingUpgrade.rank+':'+o.id+'"><span>'+esc2(o.name)+'</span><small>'+esc2(o.desc)+'</small></button>').join('')+'</div></div></div>'}
  h+='</div>';
  return h;
 };
 function repositionCard(card,node,vp){
  if(!card||!node||!vp)return;
  const vr=vp.getBoundingClientRect(),nr=node.getBoundingClientRect(),w=card.offsetWidth,h=card.offsetHeight;
  const pad=12,gap=15,leftOfNode=nr.left-vr.left-vp.clientLeft,rightOfNode=nr.right-vr.left-vp.clientLeft;
  const topOfNode=nr.top-vr.top-vp.clientTop,bottomOfNode=nr.bottom-vr.top-vp.clientTop;
  const midY=(topOfNode+bottomOfNode)/2,midX=(leftOfNode+rightOfNode)/2;
  const choices=[
   {side:'right',x:rightOfNode+gap,y:midY-h/2,room:vp.clientWidth-rightOfNode-gap},
   {side:'left',x:leftOfNode-w-gap,y:midY-h/2,room:leftOfNode-gap},
   {side:'bottom',x:midX-w/2,y:bottomOfNode+gap,room:vp.clientHeight-bottomOfNode-gap},
   {side:'top',x:midX-w/2,y:topOfNode-h-gap,room:topOfNode-gap}
  ];
  let pick=choices.find(c=>c.x>=pad&&c.y>=pad&&c.x+w<=vp.clientWidth-pad&&c.y+h<=vp.clientHeight-pad);
  if(!pick)pick=choices.slice().sort((a,b)=>b.room-a.room)[0];
  const maxX=Math.max(pad,vp.clientWidth-w-pad),maxY=Math.max(pad,vp.clientHeight-h-pad);
  card.dataset.side=pick.side;
  card.style.left=Math.max(pad,Math.min(maxX,pick.x))+'px';
  card.style.top=Math.max(pad,Math.min(maxY,pick.y))+'px';
 }
 function bind(){
  const vp=$('edViewport'),wrap=$('edMapWrap');if(!vp||!wrap||vp._edBound)return;vp._edBound=true;
  const preview=$('edPreview'),V=view();placeMap();requestAnimationFrame(()=>{placeMap();syncCards()});let drag=null,hoverId=null,hold=null;
  const clearHold=(fire)=>{
   if(!hold)return;
   clearTimeout(hold.timer);cancelAnimationFrame(hold.raf);
   const node=hold.node,action=hold.action,pointerId=hold.pointerId;
   hold=null;
   if(node){node.classList.remove('wp-holding');node.style.removeProperty('--wp-progress')}
   try{vp.releasePointerCapture(pointerId)}catch(_e){}
   if(fire&&action&&node&&document.body.contains(node)){
    node.classList.add('wp-unlocked');setTimeout(()=>node.classList.remove('wp-unlocked'),420);
    act(action);
   }
  };
  const syncCards=()=>{
   if(preview&&!preview.hidden){const node=hoverId&&vp.querySelector('[data-node="'+hoverId+'"]');if(node)repositionCard(preview,node,vp)}
  };
  const showPreview=node=>{
   const id=node&&node.dataset.node,n=NODE_INDEX[id];if(!n||id===G.edDismissHover||!preview)return;
   if(G.edDismissHover&&G.edDismissHover!==id)G.edDismissHover=null;
   hoverId=id;preview.innerHTML=tooltip(n,true);preview.hidden=false;preview.style.visibility='hidden';repositionCard(preview,node,vp);preview.style.visibility='visible';
  };
  vp.addEventListener('pointerover',e=>{const node=e.target.closest&&e.target.closest('.ed-node');if(node)showPreview(node)});
  vp.addEventListener('pointermove',e=>{const node=e.target.closest&&e.target.closest('.ed-node');if(node&&hoverId!==node.dataset.node)showPreview(node)});
  vp.addEventListener('pointerout',e=>{
   const node=e.target.closest&&e.target.closest('.ed-node'),card=e.target.closest&&e.target.closest('.ed-preview');if(!node&&!card)return;
   const next=e.relatedTarget,nextNode=next&&next.closest?next.closest('.ed-node'):null,nextCard=next&&next.closest?next.closest('.ed-preview'):null;
   if(!nextNode&&!nextCard){if(node&&G.edDismissHover===node.dataset.node)G.edDismissHover=null;hoverId=null;if(preview)preview.hidden=true}
  });
  vp.addEventListener('focusin',e=>{const node=e.target.closest&&e.target.closest('.ed-node');if(node)showPreview(node)});
  vp.addEventListener('pointerdown',e=>{
   if(e.button!==0||e.target.closest('button')&&!e.target.closest('.ed-node'))return;
   const node=e.target.closest&&e.target.closest('.ed-node'),action=node&&warriorHoldAction(node);
   if(node&&action){
    e.preventDefault();e.stopImmediatePropagation();
    const started=performance.now(),duration=640,step=(now)=>{
     if(!hold||hold.node!==node)return;
     const progress=Math.max(0,Math.min(1,(now-started)/duration));
     node.style.setProperty('--wp-progress',(progress*100).toFixed(1)+'%');
     if(progress>=1){clearHold(true);return}
     hold.raf=requestAnimationFrame(step);
    };
    hold={node,action,pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,timer:setTimeout(()=>clearHold(true),duration),raf:0};
    node.classList.add('wp-holding');node.style.setProperty('--wp-progress','0%');
    try{vp.setPointerCapture(e.pointerId)}catch(_e){}
    hold.raf=requestAnimationFrame(step);
    return;
   }
   drag={x:e.clientX,y:e.clientY,ox:V.x,oy:V.y,moved:false,pointerId:e.pointerId};try{vp.setPointerCapture(e.pointerId)}catch(_e){}
  },true);
  vp.addEventListener('pointermove',e=>{
   if(hold){
    if(Math.hypot(e.clientX-hold.startX,e.clientY-hold.startY)>7)clearHold(false);
    return;
   }
   if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.hypot(dx,dy)<7)return;drag.moved=true;V.x=drag.ox+dx;V.y=drag.oy+dy;V.userMoved=true;vp.classList.add('dragging');wrap.style.transform='translate('+V.x+'px,'+V.y+'px) scale('+V.s+')';syncCards()
  },true);
  const stop=()=>{clearHold(false);drag=null;vp.classList.remove('dragging')};vp.addEventListener('pointerup',stop,true);vp.addEventListener('pointercancel',stop,true);
  vp.addEventListener('wheel',e=>{e.preventDefault();const r=vp.getBoundingClientRect(),x=e.clientX-r.left-vp.clientLeft,y=e.clientY-r.top-vp.clientTop,wx=(x-V.x)/V.s,wy=(y-V.y)/V.s,warrior=G.p&&G.p.cls==='warrior',z=cl(V.s*(e.deltaY<0?1.09:.917),warrior ? .18 : .12,warrior ? 1.45 : 1.25);V.s=z;V.x=x-wx*z;V.y=y-wy*z;V.userMoved=true;wrap.style.transform='translate('+V.x+'px,'+V.y+'px) scale('+V.s+')';syncCards()},{passive:false});
  if(window._edCodexResize)window.removeEventListener('resize',window._edCodexResize);
  window._edCodexResize=()=>{requestAnimationFrame(()=>{V.ready=false;placeMap();syncCards()})};
  window.addEventListener('resize',window._edCodexResize);
  
 }
 const oldRender=renderSkills;
 renderSkills=function(){oldRender.apply(this,arguments);if(G.skTab==='tal'){const vp=$('edViewport');if(vp)bind()}};
 const oldAct=act;
 act=function(a){
  const s=String(a||'');
  if(s==='ed-focus:all'){
   G.edBranchFocus=null;const V=view();V.ready=false;V.userMoved=false;G.edPinned=null;renderSkills();return;
  }
  if(s.startsWith('ed-focus:')){
   const index=Number(s.slice(9)),V=view(),vp=$('edViewport');
   if(Number.isInteger(index)&&index>=0&&index<ELDORIA_SKILL_CATALOG.warrior.branches.length){
    G.edBranchFocus=index;G.edPinned=null;
    if(vp){
     const group=nodes.filter(n=>n.branch===index);const xs=group.map(n=>n.x),ys=group.map(n=>n.y),minX=Math.min(...xs)-180,maxX=Math.max(...xs)+180,minY=Math.min(...ys)-150,maxY=Math.max(...ys)+150,cx=(minX+maxX)/2,cy=(minY+maxY)/2;const scale=cl(Math.min((vp.clientWidth-70)/(maxX-minX),(vp.clientHeight-70)/(maxY-minY),1.1),.36,1.1);
     V.s=scale;V.x=vp.clientWidth/2-cx*scale;V.y=vp.clientHeight/2-cy*scale;V.ready=true;V.userMoved=true;
    }else{V.ready=false;V.userMoved=false}
    renderSkills();
   }
   return;
  }
  if(s==='ed-zoom:home'){G.edBranchFocus=null;const V=view();V.ready=false;V.userMoved=false;renderSkills();return}
  if(s.startsWith('ed-buy:')){const id=s.slice(7),p=G.p,n=NODE_INDEX[id];if(!p||!n||canLearn(p,n)!=='ok'){toast('Bu mühür henüz açılamıyor');return}
   p.tal[id]=1;if(n.kind==='act'){p.sk[n.act]=1;p.skm=p.skm||{};p.skm[n.act]=p.skm[n.act]||{};if(!n.free&&n.cls==='warrior')p.skm[n.act].pendingRank=1;if(!p.load.includes(n.act)){if(p.load.length<loadSlots(p))p.load.push(n.act);else toast('Yetenek açıldı; savaş yuvasına daha sonra ekleyebilirsin.')}}G.edPinned=null;updatePassiveSnapshot(p);recalc(p);refreshUI();saveGame();renderSkills();return}
  if(s.startsWith('ed-rank:')){
   const id=s.slice(8),p=G.p,skill=SKX[id];
   if(!p||p.cls!=='warrior'||!skill||!p.sk[id]){toast('Önce bu yeteneği öğrenmelisin');return}
   p.skm=p.skm||{};p.skm[id]=p.skm[id]||{};
   const state=p.skm[id],rank=Math.max(1,p.sk[id]||1),required=warriorRankLevel(skill,rank);
   if(state.pendingRank){toast('Önce bu kademenin alt özelliğini seç');return}
   if(rank>=5){toast('Bu yetenek 5. kademeye ulaştı');return}
   if(p.lvl<required){toast('Seviye '+required+' gerekli');return}
   if(talPts(p)-talSpentInternal(p)<1){toast('Yetenek puanın yetersiz');return}
   p.talRankSpent=(p.talRankSpent||0)+1;const nextRank=rank+1;p.sk[id]=nextRank;if(nextRank===3||nextRank===5)state.pendingRank=nextRank;else delete state.pendingRank;
   const node=T9.warrior[0].nodes.find(n=>n.act===id);if(node)G.edPinned=null;
   blip(700);saveGame();renderSkills();return;
  }
  if(s.startsWith('ed-pick:')){
   const parts=s.split(':'),id=parts[1],rank=Number(parts[2]),choice=parts[3],p=G.p,skill=SKX[id];
   if(!p||p.cls!=='warrior'||!skill||!choice)return;
   const state=p.skm&&p.skm[id],options=warriorUpgradeOptions(skill._eldoria.branch);
   if(!state||state.pendingRank!==rank||!options.some(o=>o.id===choice)){toast('Bu alt özellik seçimi artık geçerli değil');return}
   state.steps=state.steps||{};state.steps[rank]=choice;delete state.pendingRank;
   const node=T9.warrior[0].nodes.find(n=>n.act===id);if(node)G.edPinned=null;
   toast(skill.n+' · '+options.find(o=>o.id===choice).name);recalc(p);refreshUI();saveGame();renderSkills();return;
  }
  if(s.startsWith('ed-equip:')){const id=s.slice(9),p=G.p;if(!p)return;if(p.load.includes(id))p.load=p.load.filter(x=>x!==id);else if(p.sk[id]&&p.load.length<loadSlots(p))p.load.push(id);else toast('Yetenek yuvaların dolu.');saveGame();renderSkills();return}
  if(s.startsWith('ed-zoom:')){const vp=$('edViewport'),V=view();if(vp){const warrior=G.p&&G.p.cls==='warrior',z=cl(V.s*(s.endsWith('in')?1.16:.862),warrior ? .36 : .12,warrior ? 1.45 : 1.25),x=vp.clientWidth/2,y=vp.clientHeight/2,wx=(x-V.x)/V.s,wy=(y-V.y)/V.s;V.s=z;V.x=x-wx*z;V.y=y-wy*z;V.userMoved=true;renderSkills()}return}
  if(s==='ed-reset'){const p=G.p;if(!p)return;const price=typeof talResetCost==='function'?talResetCost():100+p.lvl*p.lvl*4;if(p.gold<price){toast('Yeterli altının yok');return}p.gold-=price;p.talRankSpent=0;for(const id of Object.keys(p.tal||{})){const n=NODE_INDEX[id];if(!n||n.cls!==p.cls||n.free)continue;delete p.tal[id];if(n.act){delete p.sk[n.act];if(p.cls==='warrior')delete p.skm[n.act];p.load=p.load.filter(x=>x!==n.act)}}updatePassiveSnapshot(p);recalc(p);saveGame();G.edPinned=null;G.edBranchFocus=null;view().ready=false;renderSkills();return}
  return oldAct.apply(this,arguments);
 };
 // Unique cross-skill field/finisher reactions.
 const REACTIONS={
  fire:{impact:'flare',projectile:'spread_burn',chain:'ember_chain',whirl:'ash_ring',blast:'cinder_burst',siphon:'warmth',precision:'brand_burn',leap:'fire_leap',cinder_circle:'cinder_circle',generic:'flare'},
  frost:{impact:'shatter',projectile:'ice_shard',chain:'rime_chain',whirl:'snowblind',blast:'glacier',siphon:'cold_focus',precision:'crystal_weak',shatter:'shatter',freeze_burst:'frost_burst',generic:'shatter'},
  storm:{impact:'stagger',projectile:'arc',chain:'overload',whirl:'storm_ring',blast:'thunderclap',siphon:'static_mana',precision:'conduct',lance_chain:'lancer_chain',storm_harvest:'druid_storm_harvest',conduit_chain:'shaman_conduit_chain'},
  blood:{impact:'rupture',projectile:'blood_dart',chain:'vein_chain',whirl:'harvest',blast:'blood_surge',siphon:'blood_heal',precision:'artery',execution:'blood_execution',pin_execution:'pin_execution',purify:'blood_purify',generic:'rupture'},
  shadow:{impact:'dark_cut',projectile:'shade_bolt',chain:'night_chain',whirl:'afterimage',blast:'blind_burst',siphon:'shadow_drain',precision:'ambush',purify:'shadow_purify',assassin_execution:'assassin_final',grave_siphon:'grave_siphon',generic:'dark_cut'},
  steel:{impact:'fracture',projectile:'shrapnel',chain:'iron_chain',whirl:'steel_ring',blast:'armor_burst',siphon:'resolve',precision:'weakpoint',execution:'steel_execution',cut:'steel_cut',linebreak:'steel_linebreak',stagger:'monk_stagger',generic:'fracture'},
  ward:{impact:'rebound',projectile:'ward_splinter',chain:'guard_chain',whirl:'shield_arc',blast:'team_aegis',siphon:'ward_mana',precision:'counter_window',riposte:'ward_riposte',blood_counter:'blood_counter',generic:'rebound'},
  spirit:{impact:'ancestor_strike',projectile:'soul_bolt',chain:'spirit_chain',whirl:'echo_wind',blast:'ancestral_wave',siphon:'spirit_mana',precision:'soul_mark',echo:'spirit_echo',leap:'spirit_leap',phantom_echo:'phantom_echo',omen_replay:'oracle_omen_replay',ancestor_echo:'ancestor_echo',generic:'ancestor_strike'},
  root:{impact:'root_crush',projectile:'thornshot',chain:'vine_chain',whirl:'bloom',blast:'earth_burst',siphon:'sap_heal',precision:'entangle',shatter:'root_shatter',generic:'root_crush'},
  venom:{impact:'toxin_crack',projectile:'venom_dart',chain:'spore_chain',whirl:'toxic_mist',blast:'volatile',siphon:'venom_leech',precision:'weak_blood',detonate:'venom_detonate',volatile_mix:'volatile_mix',generic:'toxin_crack'},
  water:{impact:'steam',projectile:'healing_drop',chain:'water_chain',whirl:'tidal_ring',blast:'cleanse_wave',siphon:'water_mana',precision:'pressure',purify:'water_purify',bloom_convert:'bloom_convert',breath_release:'breath_release',generic:'steam'},
  rune:{detonate:'rune_detonate',chain:'rune_chain',echo:'rune_echo',blood_rune:'blood_rune_burst',generic:'rune_detonate'},
  wind:{projectile:'wind_projectile',rush:'wind_rush',whirl:'wind_whirl',wind_vortex:'wind_vortex',generic:'wind_projectile'},
  holy:{judgment:'holy_judgment',purify:'holy_purify',generic:'holy_judgment'},
  echo:{echo:'echo_burst',generic:'echo_burst'},
  drain:{siphon:'drain_siphon',generic:'drain_siphon'},
  sacrifice:{purify:'sacrifice_purify',generic:'sacrifice_purify'},
  earth:{blast:'earth_blast',generic:'earth_blast'},
 };
 async function comboReaction(u,t,skill,field,fieldHolder=t,consumeField=true){
  const ed=skill._eldoria,table=REACTIONS[field.family]||{},rx=table[ed.finisher]||table.generic;if(!rx)return false;
  const p=G.p,base=Math.max(1,Math.round(u.atk*(.12+(field.stacks||1)*.045)));
  const doDamage=async(factor=1)=>{if(t.alive)await dealRaw(t,Math.max(1,Math.round(base*factor)),'#b9e5da','Kombo')};
  switch(rx){
   case'flare':await doDamage(1.35);applySt(t,{st:[['burn',.35,2]]},u);break;
   case'spread_burn':await doDamage(.7);for(const x of (G.bt.foes||[]).filter(q=>q.alive&&q!==t).slice(0,2))applySt(x,{st:[['burn',.35,2]]},u);break;
   case'ember_chain':await doDamage(1);applySt(t,{st:[['burn',.45,2]]},u);break;
   case'ash_ring':for(const x of (G.bt.foes||[]).filter(q=>q.alive)){if(x!==t)await dealRaw(x,Math.max(1,Math.round(base*.45)),'#c5a77e','Kül Girdabı');else await doDamage(.45)}break;
   case'cinder_burst':await doDamage(1.5);applySt(t,{st:[['burn',.5,2]]},u);break;
   case'warmth':await doDamage(.6);await healUnit(u,Math.round(base*.65));break;
   case'brand_burn':await doDamage(1.1);applySt(t,{st:[['burn',.45,3]]},u);break;
   case'shatter':await doDamage(1.6);delete t.st.freeze;applySt(t,{st:[['stun',.3,1]]},u);break;
   case'ice_shard':await doDamage(.9);applySt(t,{st:[['slow',.55,2]]},u);break;
   case'rime_chain':await doDamage(.7);for(const x of (G.bt.foes||[]).filter(q=>q.alive&&q!==t).slice(0,2))applySt(x,{st:[['slow',.4,2]]},u);break;
   case'snowblind':await doDamage(.8);applySt(t,{st:[['blind',.35,2]]},u);break;
   case'glacier':await doDamage(1.2);applySt(t,{st:[['freeze',.22,1]]},u);break;
   case'cold_focus':await healUnit(u,Math.round(base*.45));break;
   case'crystal_weak':await doDamage(1.25);applySt(t,{st:[['defdn',.4,2]]},u);break;
   case'stagger':await doDamage(1.4);applySt(t,{st:[['stun',.24,1]]},u);break;
   case'arc':await doDamage(.9);break;
   case'overload':await doDamage(1.6);applySt(t,{st:[['stun',.25,1]]},u);break;
   case'storm_ring':await doDamage(.8);applySt(t,{st:[['slow',.4,2]]},u);break;
   case'thunderclap':await doDamage(1.25);for(const x of (G.bt.foes||[]).filter(q=>q.alive))applySt(x,{st:[['stun',.14,1]]},u);break;
   case'static_mana':u.mp=Math.min(u.maxMp,u.mp+Math.round((u.maxMp||20)*.08));break;
   case'conduct':await doDamage(1.15);applySt(t,{st:[['defdn',.3,2]]},u);break;
   case'rupture':await doDamage(1.45);applySt(t,{st:[['bleed',.5,3]]},u);break;
   case'blood_dart':await doDamage(.95);applySt(t,{st:[['bleed',.3,2]]},u);break;
   case'vein_chain':await doDamage(.8);for(const x of (G.bt.foes||[]).filter(q=>q.alive&&q!==t).slice(0,2))applySt(x,{st:[['bleed',.3,2]]},u);break;
   case'harvest':await doDamage(1.15);await healUnit(u,Math.round(base*.55));break;
   case'blood_surge':await doDamage(1.1);await healUnit(u,Math.round(base*.3));break;
   case'blood_heal':await healUnit(u,Math.round(base*1.1));break;
   case'artery':await doDamage(1.2);applySt(t,{st:[['bleed',.55,3]]},u);break;
   case'dark_cut':await doDamage(1.2);applySt(t,{st:[['blind',.25,2]]},u);break;
   case'shade_bolt':await doDamage(1);break;
   case'night_chain':await doDamage(.75);for(const x of (G.bt.foes||[]).filter(q=>q.alive&&q!==t).slice(0,2))applySt(x,{st:[['blind',.2,1]]},u);break;
   case'afterimage':await doDamage(.9);u._edPhantomTurns=1;break;
   case'blind_burst':await doDamage(1.25);applySt(t,{st:[['blind',.45,2]]},u);break;
   case'shadow_drain':await healUnit(u,Math.round(base*.7));break;
   case'ambush':await doDamage(1.5);break;
   case'fracture':await doDamage(1.35);applySt(t,{st:[['defdn',.45,3]]},u);break;
   case'shrapnel':await doDamage(1);break;
   case'iron_chain':await doDamage(.9);applySt(t,{st:[['defdn',.25,2]]},u);break;
   case'steel_ring':await doDamage(.75);break;
   case'armor_burst':await doDamage(1.3);delete t.st.defup;break;
   case'resolve':u.mp=Math.min(u.maxMp,u.mp+Math.round((u.maxMp||20)*.06));break;
   case'weakpoint':await doDamage(1.3);break;
   case'rebound':await doDamage(1);addBuff(u,'defup',1);break;
   case'ward_splinter':await doDamage(.9);break;
   case'guard_chain':await doDamage(.75);break;
   case'shield_arc':await doDamage(.8);addBuff(u,'shield',1);break;
   case'team_aegis':for(const x of G.bt.heroes.filter(q=>q.alive))addBuff(x,'shield',1);triggerPassives(u,'on_aegis_blast',{target:t});break;
   case'ward_mana':u.mp=Math.min(u.maxMp,u.mp+Math.round((u.maxMp||20)*.07));break;
   case'counter_window':await doDamage(1.1);u._edCounter={turns:1,power:.55};break;
   case'ancestor_strike':await doDamage(1.15);break;
   case'soul_bolt':await doDamage(.9);break;
   case'spirit_chain':await doDamage(.75);u.mp=Math.min(u.maxMp,u.mp+2);break;
   case'echo_wind':await doDamage(.8);u._edEchoNext=1;break;
   case'ancestral_wave':await doDamage(.9);for(const x of G.bt.heroes.filter(q=>q.alive))addBuff(x,'regen',1);break;
   case'spirit_mana':u.mp=Math.min(u.maxMp,u.mp+Math.round((u.maxMp||20)*.1));break;
   case'soul_mark':await doDamage(1.15);applySt(t,{st:[['defdn',.3,2]]},u);break;
   case'root_crush':await doDamage(1.35);applySt(t,{st:[['stun',.18,1]]},u);break;
   case'thornshot':await doDamage(.9);applySt(t,{st:[['bleed',.25,2]]},u);break;
   case'vine_chain':await doDamage(.75);for(const x of (G.bt.foes||[]).filter(q=>q.alive&&q!==t).slice(0,2))applySt(x,{st:[['slow',.4,2]]},u);break;
   case'bloom':await doDamage(.8);await healUnit(u,Math.round(base*.3));break;
   case'earth_burst':await doDamage(1.25);applySt(t,{st:[['slow',.4,2]]},u);break;
   case'sap_heal':await healUnit(u,Math.round(base*.9));break;
   case'entangle':await doDamage(1.2);applySt(t,{st:[['slow',.75,3]]},u);break;
   case'toxin_crack':await doDamage(1.25);applySt(t,{st:[['poison',.4,2]]},u);break;
   case'venom_dart':await doDamage(.95);applySt(t,{st:[['poison',.35,3]]},u);break;
   case'spore_chain':await doDamage(.75);break;
   case'toxic_mist':await doDamage(.8);applySt(t,{st:[['poison',.3,2]]},u);break;
   case'volatile':await doDamage(1.25);applySt(t,{st:[['burn',.2,1]]},u);break;
   case'venom_leech':await healUnit(u,Math.round(base*.65));break;
   case'weak_blood':await doDamage(1.2);applySt(t,{st:[['bleed',.25,2]]},u);break;
   case'steam':await doDamage(1.0);applySt(t,{st:[['slow',.35,2]]},u);break;
   case'healing_drop':await healUnit(u,Math.round(base*.5));break;
   case'water_chain':await doDamage(.75);break;
   case'tidal_ring':for(const x of G.bt.heroes.filter(q=>q.alive))await healUnit(x,Math.round(base*.25));break;
   case'cleanse_wave':for(const x of G.bt.heroes.filter(q=>q.alive)){for(const k of (BADST||[]))delete x.st[k];addBuff(x,'regen',1)}break;
   case'water_mana':u.mp=Math.min(u.maxMp,u.mp+Math.round((u.maxMp||20)*.08));break;
   case'pressure':await doDamage(1.15);break;
   case'steel_linebreak':for(const x of (G.bt.foes||[]).filter(q=>q.alive)){await dealRaw(x,Math.max(1,Math.round(base*.85)),'#d4b98d','Saf Kırılması');delete x.st.defup;applySt(x,{st:[['defdn',.3,2]]},u)}break;
   case'monk_stagger':await doDamage(t.st.stun?1.65:1.15);applySt(t,{st:[['stun',.28,1],['defdn',.25,2]]},u);break;
   case'assassin_final':await doDamage(t.st.blind?1.8:1.25);delete t.st.blind;u._edPhantomTurns=1;break;
   case'frost_burst':await doDamage(t.st.freeze?1.7:1.1);delete t.st.freeze;applySt(t,{st:[['slow',.7,2]]},u);for(const x of (G.bt.foes||[]).filter(q=>q.alive&&q!==t).slice(0,1))applySt(x,{st:[['slow',.35,2]]},u);break;
   case'lancer_chain':{let targets=(G.bt.foes||[]).filter(q=>q.alive).slice(0,3);for(let i=0;i<targets.length;i++){await dealRaw(targets[i],Math.max(1,Math.round(base*(1-i*.18))),'#8bd8e5','Mızrak Zinciri');applySt(targets[i],{st:[['defdn',.2,2]]},u)}break}
   case'druid_storm_harvest':for(const x of (G.bt.foes||[]).filter(q=>q.alive)){await dealRaw(x,Math.max(1,Math.round(base*.9)),'#8bd8e5','Fırtına Hasadı');if(x._edFields)delete x._edFields.druid_tempest}u.mp=Math.min(u.maxMp,u.mp+4);break;
   case'shaman_conduit_chain':for(const x of (G.bt.foes||[]).filter(q=>q.alive)){await dealRaw(x,Math.max(1,Math.round(base*.78)),'#8bd8e5','İletken Hasat');applySt(x,{st:[['stun',.15,1]]},u)}break;
   case'blood_rune_burst':{const charge=Math.min(4,u._edRuneCharge||0);await doDamage(1.55+charge*.12);u._edRuneCharge=0;if(t.st.bleed){delete t.st.bleed;await doDamage(.6)}u._edBloodPool=(u._edBloodPool||0)+Math.round(base*.12);break}
   case'phantom_echo':await doDamage(1.0);await dealRaw(t,Math.max(1,Math.round(base*.45)),'#b5a5d3','Hayalet İkizi');u._edPhantomTurns=2;break;
   case'oracle_omen_replay':await doDamage(1.0);t._edOmenDelay=1;applySt(t,{st:[['slow',.5,2]]},u);break;
   case'ancestor_echo':await doDamage(.9);u._edEchoNext=1;for(const x of G.bt.heroes.filter(q=>q.alive))addBuff(x,'regen',1);break;
   case'grave_siphon':await doDamage(1.35);for(const k of ['regen','shield','defup'])delete t.st[k];await healUnit(u,Math.round(base*.55));break;
   case'volatile_mix':await doDamage(1.35);applySt(t,{st:[['poison',.4,3],['burn',.3,2]]},u);for(const x of (G.bt.foes||[]).filter(q=>q.alive&&q!==t).slice(0,1))applySt(x,{st:[['poison',.25,2]]},u);break;
   case'pin_execution':await doDamage(t.st.slow?1.7:1.2);if(t.charging)t.charging=null;applySt(t,{st:[['bleed',.45,2],['stun',.18,1]]},u);break;
   case'cinder_circle':for(const x of (G.bt.foes||[]).filter(q=>q.alive)){await dealRaw(x,Math.max(1,Math.round(base*.85)),'#e99554','Kor Çemberi');applySt(x,{st:[['burn',.4,2]]},u)}for(const x of G.bt.heroes.filter(q=>q.alive))addBuff(x,'shield',1);break;
   case'bloom_convert':for(const x of G.bt.heroes.filter(q=>q.alive)){await healUnit(x,Math.max(1,Math.round(base*.35)));addBuff(x,'regen',2)}u._edBloomGuard=1;break;
   case'breath_release':await healUnit(u,Math.round(base*.75));{const low=G.bt.heroes.filter(q=>q.alive&&q!==u).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];if(low)await healUnit(low,Math.round(base*.7))}u._edKi=Math.max(0,(u._edKi||0)-3);break;
   case'wind_vortex':for(const x of (G.bt.foes||[]).filter(q=>q.alive)){await dealRaw(x,Math.max(1,Math.round(base*.8)),'#a9d5d3','Hortum Dönüşü');applySt(x,{st:[['slow',.35,2]]},u)}addBuff(u,'evade',1);break;
   case'blood_counter':{const reflected=Math.max(1,Math.round(u._edBloodAbsorbed||base));await dealRaw(t,reflected,'#c65b70','Kan Karşılığı');u._edBloodAbsorbed=0;u._edBloodSource=null;u._edBloodShield=0;u._edCounter={turns:1,power:.6};break}
 
   case'steel_execution':await doDamage(t.hp/t.maxHp<.45?1.9:1.3);if(t.hp/t.maxHp<.45)applySt(t,{st:[['stun',.22,1]]},u);break;
   case'steel_cut':await doDamage(1.1);applySt(t,{st:[['bleed',.4,3],['defdn',.25,2]]},u);break;
   case'rune_detonate':await doDamage(1.25);applySt(t,{st:[['defdn',.4,2]]},u);if(t._edFields)for(const k of Object.keys(t._edFields))delete t._edFields[k];break;
   case'rune_chain':await doDamage(.85);for(const x of (G.bt.foes||[]).filter(q=>q.alive&&q!==t).slice(0,2))await dealRaw(x,Math.max(1,Math.round(base*.4)),'#bba1ed','Rün Zinciri');break;
   case'rune_echo':await doDamage(.75);u._edEchoNext=1;break;
   case'spirit_echo':await doDamage(1.0);u._edEchoNext=1;u.mp=Math.min(u.maxMp,u.mp+2);break;
    case'echo_burst':await dealRaw(t,Math.max(1,Math.round(base*.75)),'#b8b4df','Ay Yankısı');applySt(t,{st:[['slow',.35,2]]},u);break;
   case'spirit_leap':await doDamage(1.35);addBuff(u,'haste',1);break;
   case'wind_projectile':await doDamage(1.0);applySt(t,{st:[['slow',.4,2]]},u);break;
   case'wind_rush':for(const x of (G.bt.foes||[]).filter(q=>q.alive))await dealRaw(x,Math.max(1,Math.round(base*.7)),'#b5d9d4','Rüzgâr Hücumu');addBuff(u,'haste',1);break;
   case'wind_whirl':await doDamage(.9);u._edFlowBranches=Math.min(5,(u._edFlowBranches||0)+1);break;
   case'venom_detonate':await doDamage(1.4);if(t.st.poison)delete t.st.poison;applySt(t,{st:[['slow',.35,2]]},u);break;
   case'blood_execution':await doDamage(t.hp/t.maxHp<.5?1.9:1.15);applySt(t,{st:[['bleed',.45,2]]},u);break;
   case'blood_purify':await doDamage(.8);await healUnit(u,Math.round(base*.8));u._edBloodPool=Math.max(0,(u._edBloodPool||0)-base);break;
   case'holy_judgment':await doDamage(1.4);if(t.st.defdn||t.st.atkdn)applySt(t,{st:[['stun',.22,1]]},u);break;
   case'holy_purify':await doDamage(.9);for(const k of ['atkup','defup','regen','haste','shield'])delete t.st[k];for(const x of G.bt.heroes.filter(q=>q.alive))await healUnit(x,Math.max(1,Math.round(base*.12)));break;
   case'water_purify':for(const x of G.bt.heroes.filter(q=>q.alive)){for(const k of (BADST||[]))delete x.st[k];addBuff(x,'regen',2);await healUnit(x,Math.max(1,Math.round(base*.15)))}break;
   case'shadow_purify':await doDamage(.8);applySt(t,{st:[['blind',.3,2]]},u);for(const x of G.bt.heroes.filter(q=>q.alive))for(const k of ['atkdn','defdn','blind'])delete x.st[k];break;
   case'fire_leap':await doDamage(1.45);applySt(t,{st:[['burn',.45,2]]},u);break;
   case'root_shatter':await doDamage(1.4);applySt(t,{st:[['stun',.18,1],['slow',.4,2]]},u);break;
   case'ward_riposte':await doDamage(1.0);u._edCounter={turns:1,power:.5};addBuff(u,'shield',1);break;
   case'drain_siphon':await doDamage(1.0);await healUnit(u,Math.round(base*1.1));break;
   case'sacrifice_purify':{const pool=Math.max(0,u._edBloodPool||0),amount=Math.max(1,Math.round(base*.18+pool*.35));for(const x of G.bt.heroes.filter(q=>q.alive)){await healUnit(x,amount);addBuff(x,'shield',1)}u._edBloodPool=0;break}
   case'earth_blast':await doDamage(1.35);for(const x of (G.bt.foes||[]).filter(q=>q.alive))applySt(x,{st:[['slow',.4,2]]},u);break;
  }
  if(rx==='phantom_echo')triggerPassives(u,'on_phantom_hit',{target:t,skill:skill,field});
  if(rx==='oracle_omen_replay')triggerPassives(u,'on_omen_burst',{target:t,skill:skill,field});
  if(['lancer_chain','shaman_conduit_chain','overload','rune_chain','arc_chain'].includes(rx))triggerPassives(u,'on_lightning_chain',{target:t,skill:skill,field});
  if(field.key==='druid_moon')triggerPassives(u,'on_moon_echo',{target:t,skill:skill,field});
  if(rx==='blood_rune_burst'&&u._edRuneCharge){u._edRuneCharge=0}
  if(consumeField&&fieldHolder&&fieldHolder._edFields)delete fieldHolder._edFields[field.key||ed.consume];popup(t,'KOMBİ: '+fieldLabel(field.key||ed.consume),'#d6f0c8',16);
  triggerPassives(u,'on_combo',{target:t,field:field,skill:skill});
  return true;
 }
 function fieldFamilyFor(field){for(const cls of CLASSES)for(const b of ELDORIA_SKILL_CATALOG[cls].branches)if(b.field===field)return b.family;return'phys'}
 async function runSpecial(u,spec,targets){
  const ed=spec._eldoria,x=ed.extra||{},foes=targets.filter(t=>t&&t.side!==u.side&&t.alive),defeatedFoes=targets.filter(t=>t&&t.side!==u.side&&!t.alive),friends=targets.filter(t=>t&&t.side===u.side&&t.alive),allFriends=(G.bt.heroes||[]).filter(t=>t.alive);
  const watchedFoes=(G.bt.foes||[]).filter(t=>t.alive).map(t=>({t,charging:!!t.charging,st:Object.assign({},t.st||{}),fields:Object.assign({},t._edFields||{}),hp:t.hp}));
  const watchedAllies=allFriends.map(t=>({t,st:Object.assign({},t.st||{}),hp:t.hp,foresight:!!t._edForesight}));
  const addAll=(buff,dur)=>{for(const t of allFriends)addBuff(t,buff,dur)};
  const hit=async(t,m=1)=>{if(t&&t.alive)await dealRaw(t,Math.max(1,Math.round(u.atk*m)),'#d7c9a6','Ustalık')};
  switch(x.op){
   case'warrior_challenge':applySt(u,{st:[['taunt',1,2]]},u);break;
    case'warrior_siege':for(const t of (G.bt.foes||[]).filter(t=>t.alive)){delete t.st.defup;applySt(t,{st:[['defdn',.35,2]]},u)}break;
   case'warrior_last_breath':if(u.hp<u.maxHp*.3)await healUnit(u,Math.round(u.maxHp*.18));break;
   case'warrior_interpose':if(friends[0])friends[0]._edProtectedBy={guard:u,turns:2,ratio:.45,kind:'intervene'};break;
   case'warrior_iron_gate':addAll('shield',2);addAll('defup',2);break;
   case'warrior_feint':u._edFeint=1;break;
   case'warrior_duel_claim':if(defeatedFoes.length){u.mp=Math.min(u.maxMp,u.mp+8);const reduced=reduceCooldownByOne(u);popup(u,reduced?'+8 Öfke · Bekleme −1':'+8 Öfke','#e8c878',16)}break;
   case'warrior_charge_order':for(const t of allFriends)addBuff(t,'atkup',2);break;
   case'warrior_second_line':for(const t of allFriends)if(t.hp<t.maxHp*.55)addBuff(t,'shield',2);break;
   case'warrior_break_cast':for(const t of foes)if(t.charging)t.charging=null;break;
   case'warrior_execution_window':if(foes[0]&&foes[0].hp/foes[0].maxHp<.5){u._edExecuteReady=1;triggerPassives(u,'on_execute_window',{target:foes[0],skill:spec})}break;
   case'mage_ash_screen':for(const t of (G.bt.foes||[]).filter(t=>t.alive))applySt(t,{st:[['blind',.25,2]]},u);break;
   case'mage_rune_shift':if(foes[0]&&foes[0]._edFields){const keys=Object.keys(foes[0]._edFields).filter(k=>foes[0]._edFields[k]);if(keys.length){const f=foes[0]._edFields[keys[keys.length-1]];f.family=({fire:'frost',frost:'storm',storm:'fire'}[f.family]||'spirit')}}break;
   case'mage_zero_point':for(const t of foes){if(t.st.freeze){delete t.st.freeze;await hit(t,.35);applySt(t,{st:[['stun',.25,1]]},u)}}break;
   case'mage_thunderwell':u._edThunderCharges=2;break;
   case'mage_phoenix_ash':for(const t of allFriends){await healUnit(t,Math.round(t.maxHp*.05));t.mp=Math.min(t.maxMp,t.mp+3)}break;
   case'mage_rewind':await healUnit(u,Math.min(u._edDamageTaken||0,Math.round(u.maxHp*.28)));u._edDamageTaken=0;break;
   case'mage_broken_clock':for(const t of foes)applySt(t,{st:[['slow',.55,2],['atkdn',.2,2]]},u);break;
   case'mage_rune_gate':u.mp=Math.min(u.maxMp,u.mp+Math.round((u.maxMp||20)*.1));u._edRuneDiscount=1;break;
   case'ranger_false_trail':for(const t of foes)applySt(t,{st:[['blind',.35,2]]},u);break;
   case'ranger_companion_guard':if(friends[0])friends[0]._edProtectedBy={guard:u,turns:2,ratio:.35,kind:'companion'};break;
   case'ranger_pack_tactics':for(const t of foes){if(t._edFields&&Object.keys(t._edFields).some(k=>t._edFields[k]))await hit(t,.22)}break;
   case'ranger_cut_route':for(const t of foes)applySt(t,{st:[['slow',.6,2]]},u);break;
   case'ranger_antidote_trap':for(const t of foes){delete t.st.poison;applySt(t,{st:[['stun',.2,1]]},u)}break;
   case'ranger_venom_weave':for(const t of (G.bt.foes||[]).filter(t=>t.alive))applySt(t,{st:[['poison',.35,3]]},u);break;
   case'ranger_wounded_scent':for(const t of (G.bt.foes||[]).filter(t=>t.alive&&t.hp/t.maxHp<.55))t._edHunted={turns:3,owner:u};break;
   case'ranger_migration_mark':if(foes[0]){const t=(G.bt.foes||[]).find(q=>q.alive&&q!==foes[0]&&q.hp/q.maxHp<.7);if(t)t._edFields=Object.assign({},foes[0]._edFields||{})}break;
   case'rogue_read_pulse':for(const t of foes)if(t.charging){t.charging=null;applySt(t,{st:[['stun',.25,1]]},u)}break;
   case'rogue_single_breath':if(foes[0])await hit(foes[0],.45);break;
   case'rogue_extinguish_light':for(const t of (G.bt.foes||[]).filter(t=>t.alive)){for(const k of ['atkup','defup','regen','haste','shield'])delete t.st[k];applySt(t,{st:[['blind',.25,1]]},u)}break;
   case'rogue_mirror_swap':if(foes[0]){for(const k of (BADST||[]))if(u.st[k]){delete u.st[k];foes[0].st[k]=Math.max(foes[0].st[k]||0,1)}}break;
   case'rogue_mechanism_break':for(const t of foes){t.charging=null;applySt(t,{st:[['defdn',.3,2]]},u)}break;
   case'rogue_invert_buff':for(const t of foes){for(const k of ['atkup','defup','regen','haste'])if(t.st[k]){delete t.st[k];t.st[k==='atkup'?'atkdn':k==='defup'?'defdn':'slow']=2}}break;
   case'rogue_phantom_guard':u._edPhantomTurns=2;break;
   case'cleric_confession':for(const t of foes){for(const k of ['atkup','defup','regen','haste'])delete t.st[k];applySt(t,{st:[['burn',.35,2]]},u)}break;
   case'cleric_fate_knot':for(const t of allFriends)t._edFateKnot=2;break;
   case'cleric_overheal_weave':if(friends[0])addBuff(friends[0],'shield',2);break;
   case'cleric_intervene':if(friends[0])friends[0]._edProtectedBy={guard:u,turns:2,ratio:.5,kind:'intervene'};break;
   case'cleric_life_network':for(const t of allFriends)t._edLifeNetwork=2;break;
   case'cleric_take_wounds':{const ally=friends[0];let moved=0;if(ally&&ally.st){for(const k of (BADST||[])){if(ally.st[k]){u.st=u.st||{};u.st[k]=Math.max(u.st[k]||0,ally.st[k]);delete ally.st[k];moved++}}}if(moved){const old=u._edFields&&u._edFields.martyr_vow;personalField(u,'martyr_vow','blood',(old&&old.stacks||0)+moved,3);triggerPassives(u,'on_take_wound',{target:ally,amount:moved})}addBuff(u,'defup',2);break}
   case'cleric_last_appeal':if(friends[0]&&friends[0].alive===false){friends[0].alive=true;friends[0].hp=Math.round(friends[0].maxHp*.35)}break;
   case'lancer_grounding_strike':for(const t of foes){t.charging=null;applySt(t,{st:[['stun',.25,1]]},u)}break;
   case'lancer_hold_passage':if(friends[0])friends[0]._edProtectedBy={guard:u,turns:2,ratio:.4,kind:'intervene'};break;
   case'lancer_arc_return':for(const t of foes)if(t._edFields&&Object.keys(t._edFields).length)await hit(t,.3);break;
   case'lancer_storm_breach':for(const t of foes)applySt(t,{st:[['defdn',.45,2]]},u);break;
   case'lancer_gallop':u._edMomentum=2;u.mp=Math.min(u.maxMp,u.mp+3);break;
   case'lancer_cavalry_ring':for(const t of allFriends)addBuff(t,'evade',1);break;
   case'lancer_flank_pierce':{const rear=foes.slice(1).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0]||foes[0];if(rear)await hit(rear,.72);break}
   case'lancer_break_formation':for(const t of (G.bt.foes||[]).filter(t=>t.alive)){for(const k of ['defup','shield'])delete t.st[k];applySt(t,{st:[['defdn',.4,2]]},u)}break;
   case'druid_underground_vine':for(const t of foes)if(t.st.slow)applySt(t,{st:[['stun',.2,1]]},u);break;
   case'druid_wind_shift':for(const t of foes)applySt(t,{st:[['slow',.45,2]]},u);addBuff(u,'evade',1);break;
   case'druid_nourish_rain':for(const t of allFriends){await healUnit(t,Math.round(t.maxHp*.05));addBuff(t,'regen',2)}break;
   case'druid_grove_life':for(const t of allFriends)t._edLifeNetwork=3;break;
   case'druid_claw_form':u._edForm='claw';u._edFormTurns=3;break;
   case'druid_feather_form':u._edForm='feather';u._edFormTurns=3;break;
   case'druid_primal_aspect':if(u._edForm==='claw'&&foes[0])await hit(foes[0],.55);else if(u._edForm==='feather')addBuff(u,'haste',2);else addBuff(u,'defup',2);u._edForm=null;break;
   case'druid_poison_bloom':for(const t of foes)applySt(t,{st:[['poison',.4,3]]},u);break;
   case'druid_dark_moon':for(const t of foes)applySt(t,{st:[['blind',.3,2]]},u);break;
   case'druid_eclipse':for(const t of foes){if(t._edFields&&t._edFields.druid_moon)await hit(t,.45);applySt(t,{st:[['defdn',.3,2]]},u)}break;
   case'monk_read_pulse':for(const t of foes)if(t.charging){t.charging=null;applySt(t,{st:[['stun',.2,1]]},u)}break;
   case'monk_stone_palm':for(const t of foes)if(t.st.defup)delete t.st.defup;break;
   case'monk_quake_wave':for(const t of foes)if(t.st.stun)await hit(t,.25);break;
   case'monk_void_step':u._edKi=Math.min(5,(u._edKi||0)+2);break;
   case'monk_hold_breath':u._edKi=Math.min(5,(u._edKi||0)+1);u._edStance={name:'hold_breath',turns:1,branch:'breath'};break;
   case'monk_perfect_flow':if((u._edFlowBranches||0)>=3){for(const t of foes)await hit(t,.25);u._edFlowBranches=0}else addBuff(u,'haste',1);break;
   case'monk_redirect':for(const t of foes){applySt(t,{st:[['atkdn',.35,2]]},u);t._edRedirectOwner=u}break;
   case'monk_catch_miss':u._edFreeNext=1;break;
   case'monk_nerve_cut':for(const t of foes){t.charging=null;for(const k of ['atkup','defup'])delete t.st[k]}break;
   case'monk_silent_nerve':for(const t of foes)if(!t.boss){t.charging=null;for(const k of ['atkup','defup'])delete t.st[k]}break;
   case'blood_reaver_hook':if(foes[0])await healUnit(u,Math.round(u.atk*.35));break;
   case'blood_last_drop':if(u.hp<u.maxHp*.18){await healUnit(u,Math.round(u.maxHp*.15));u._edLastStand=1}break;
   case'blood_vein_shield':u._edBloodShield=(u._edBloodShield||0)+Math.round(u.maxHp*.08);break;
   case'blood_pain_share':if(friends[0])friends[0]._edProtectedBy={guard:u,turns:2,ratio:.35,kind:'pain'};break;
   case'blood_hunger_tongue':if(foes[0])await healUnit(u,Math.round(foes[0].hp*.08));break;
   case'blood_sated_heart':{const t=allFriends.sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];if(t)await healUnit(t,Math.round(t.maxHp*.1));break}
   case'blood_rune_inscribe':u._edBloodPool=(u._edBloodPool||0)+Math.round(u.maxHp*.04);break;
   case'blood_vein_network':for(const t of foes)applySt(t,{st:[['bleed',.3,2]]},u);break;
   case'blood_cold_grave':for(const t of foes){delete t.st.regen;applySt(t,{st:[['atkdn',.35,2]]},u)}break;
   case'blood_dead_debt':u._edBloodPool=(u._edBloodPool||0)+Math.max(1,Math.round(u.maxHp*.04));u.mp=Math.min(u.maxMp,u.mp+2);break;
   case'blood_oath':break;
   case'mage_conductive_air':for(const t of (G.bt.foes||[]).filter(t=>t.alive)){t._edConductive=2;applySt(t,{st:[['slow',.35,2]]},u)}break;
   case'mage_silence_drain':for(const t of foes){t.charging=null;t.mp=Math.max(0,(t.mp||0)-Math.round((t.maxMp||0)*.12));applySt(t,{st:[['atkdn',.3,2]]},u)}u.mp=Math.min(u.maxMp,u.mp+4);break;
   case'mage_devouring_horizon':for(const t of (G.bt.foes||[]).filter(t=>t.alive)){applySt(t,{st:[['slow',.5,2],['atkdn',.22,2]]},u);if(t._edFields&&t._edFields.void_brand)await hit(t,.25)}break;
   case'ranger_deadeye_sequence':u._edAimChain=Math.min(3,(u._edAimChain||0)+1);for(const t of foes)t._edHunted={turns:3,owner:u};break;
   case'ranger_hunting_ground':for(const t of (G.bt.foes||[]).filter(t=>t.alive)){t._edHunted={turns:3,owner:u};applySt(t,{st:[['slow',.35,2]]},u)}u._edHuntGround=2;break;
   case'ranger_flank':u._edFlankNext=1;addBuff(u,'evade',1);break;
   case'rogue_acid_solution':for(const t of foes){delete t.st.shield;delete t.st.defup;applySt(t,{st:[['defdn',.45,3]]},u)}break;
   case'rogue_alchemy_trap':for(const t of foes)t._edHealTrap={owner:u,turns:2};break;
   case'rogue_wrist_cut':for(const t of foes){t.charging=null;applySt(t,{st:[['atkdn',.5,2]]},u)}break;
   case'rogue_perfect_reply':u._edFreeNext=1;u._edCounter={turns:1,power:.45};break;
   case'cleric_foresight':for(const t of allFriends)t._edForesight=1;break;
   case'cleric_spirit_unbind':for(const t of foes){for(const k of ['atkup','defup','regen','haste','shield'])delete t.st[k];applySt(t,{st:[['atkdn',.3,2]]},u)}addBuff(u,'defup',1);break;
   case'cleric_final_exile':for(const t of foes){t.charging=null;if(t.boss)applySt(t,{st:[['atkdn',.5,2]]},u);else applySt(t,{st:[['stun',.35,1]]},u)}break;
   case'cleric_fortress_prayer':for(const t of allFriends){addBuff(t,'shield',t.hp/t.maxHp<.5?3:1);addBuff(t,'regen',2)}break;
   case'cleric_vow':u._edVowTurns=3;for(const t of allFriends)addBuff(t,'atkup',2);break;
   case'cleric_last_devotion':{const fallen=targets.find(t=>t&&t.side===u.side&&!t.alive);if(fallen){fallen.alive=true;fallen.hp=Math.max(1,Math.round(fallen.maxHp*.38));fallen.st={};fxAt(fallen,'beam',1.1)}break}
   case'lancer_wound_angle':for(const t of foes){applySt(t,{st:[['defdn',.4,2],['bleed',.25,2]]},u);if(t.st.defup)delete t.st.defup}break;
   case'lancer_bloodline':for(const t of (G.bt.foes||[]).filter(t=>t.alive)){if(t.st.bleed)applySt(t,{st:[['bleed',.35,2]]},u)}break;
   case'druid_forest_snare':for(const t of foes){applySt(t,{st:[['slow',.25,2]]},u);if(t.charging)t.charging=null;}break;
   case'druid_season_storm':for(const t of foes){const el=spec.el||'wind';const st=el==='fire'?['burn',.45,2]:el==='ice'?['slow',.6,2]:el==='thun'?['stun',.18,1]:['defdn',.3,2];applySt(t,{st:[st]},u)}break;
   case'druid_leaf_armor':for(const t of allFriends){t._edLeafArmor=2;addBuff(t,'defup',2)}break;
   case'monk_inner_calm':for(const k of (BADST||[]))delete u.st[k];u._edKi=Math.min(5,(u._edKi||0)+2);await healUnit(u,Math.round(u.maxHp*.04));break;
   case'blood_reaper_circle':for(const t of (G.bt.foes||[]).filter(t=>t.alive&&t.st.bleed)){const amount=Math.max(1,Math.round(u.atk*.22));await hit(t,.22);u._edBloodPool=(u._edBloodPool||0)+amount}break;
   case'blood_wound_guard':if(friends[0])friends[0]._edProtectedBy={guard:u,turns:2,ratio:.38,kind:'intervene'};break;
   case'shaman_totem_link':u._edTotemTurns=Math.max(u._edTotemTurns||0,3);break;
   case'shaman_ancient_pillar':u._edTotemTurns=Math.max(u._edTotemTurns||0,5);for(const t of allFriends)addBuff(t,'defup',1);break;
   case'shaman_spirit_gate':for(const t of allFriends)for(const k of (BADST||[]))if(t.st[k]){delete t.st[k];break}break;
   case'shaman_lineage_chain':for(const t of allFriends)t._edLineage=2;break;
   case'shaman_storm_drum':u._edStormCharge=2;break;
   case'shaman_thunder_ritual':for(const t of foes)applySt(t,{st:[['atkdn',.4,2]]},u);break;
   case'shaman_frost_breath':for(const t of allFriends){for(const k of (BADST||[]))delete t.st[k];addBuff(t,'defup',1)}break;
   case'shaman_silent_snow':for(const t of foes)applySt(t,{st:[['slow',.6,2]]},u);break;
   case'shaman_earth_cover':for(const t of allFriends)addBuff(t,'shield',2);break;
   case'shaman_mountain_awake':for(const t of foes){await hit(t,.35);applySt(t,{st:[['stun',.28,1],['defdn',.18,2]]},u)}break;
   case'shaman_ash_sprinkle':for(const t of allFriends)addBuff(t,'defup',2);break;
   case'shaman_fire_circle':for(const t of allFriends)for(const k of ['freeze','slow'])delete t.st[k];break;
  }
  if(x.op==='warrior_execution_window'){for(const t of foes)applyField(u,t,{key:'sentence_mark',family:'steel',extra:{turns:2,stacks:1}})}
  const changes=watchedFoes.map(b=>({b,t:b.t,interrupted:b.charging&&!b.t.charging,removedBuffs:['atkup','defup','regen','haste','shield','evade'].filter(k=>b.st[k]&&!b.t.st[k]),removedDefence:['defup','shield'].filter(k=>b.st[k]&&!b.t.st[k]),removedRegen:!!b.st.regen&&!b.t.st.regen,shattered:!!b.st.freeze&&!b.t.st.freeze,newStun:!b.st.stun&&!!b.t.st.stun,newPoison:!b.st.poison&&!!b.t.st.poison,newDefdn:!b.st.defdn&&!!b.t.st.defdn,dualDebuff:Object.keys(b.t.st||{}).filter(k=>BADST.includes(k)&&b.t.st[k]).length>=2&&Object.keys(b.st||{}).filter(k=>BADST.includes(k)&&b.st[k]).length<2}));
  const interrupted=changes.filter(x=>x.interrupted),buffStripped=changes.filter(x=>x.removedBuffs.length),defenceStripped=changes.filter(x=>x.removedDefence.length),regenStripped=changes.filter(x=>x.removedRegen),shattered=changes.filter(x=>x.shattered),newlyStunned=changes.filter(x=>x.newStun),newlyPoisoned=changes.filter(x=>x.newPoison),multiFractured=changes.filter(x=>x.newDefdn||x.removedDefence.length);
  const event=(key,ctx={})=>triggerPassiveOnce(u,key,Object.assign({target:ctx.target||foes[0]||friends[0]||u,targets,skill:spec,op:x.op},ctx));
  if(interrupted.length){event('on_interrupt',{target:interrupted[0].t});if(['rogue_mechanism_break','rogue_wrist_cut'].includes(x.op))event('on_mechanism_break',{target:interrupted[0].t});if(x.op==='druid_forest_snare')event('on_trap_interrupt',{target:interrupted[0].t})}
  if(buffStripped.length)event('on_buff_strip',{target:buffStripped[0].t,targets:buffStripped.map(x=>x.t)});
  if(defenceStripped.length)event('on_defence_strip',{target:defenceStripped[0].t,targets:defenceStripped.map(x=>x.t)});
  if(regenStripped.length)event('on_regen_strip',{target:regenStripped[0].t});
  if(shattered.length){event('on_shatter',{target:shattered[0].t});event('on_freeze_shatter',{target:shattered[0].t})}
  // Dual-debuff transition is emitted once by the outer skill action wrapper.
  if(['warrior_siege','lancer_break_formation'].includes(x.op)){
   if(multiFractured.length>=2)event('on_multi_fracture',{targets:multiFractured.map(x=>x.t),target:multiFractured[0].t});
   if(foes[0])event('on_front_hit',{target:foes[0]});
  }
  if(x.op==='lancer_flank_pierce'&&foes[0])event('on_front_hit',{target:foes[0]});
  if(x.op==='lancer_gallop')event('on_gallop');
  if(x.op==='druid_underground_vine'&&newlyStunned.length)event('on_root_trigger',{target:newlyStunned[0].t});
  if(x.op==='druid_forest_snare'&&interrupted.length)event('on_trap_interrupt',{target:interrupted[0].t});
  if(['ranger_venom_weave','druid_poison_bloom'].includes(x.op)&&newlyPoisoned.length>=2){event('on_toxin_spread',{targets:newlyPoisoned.map(x=>x.t),target:newlyPoisoned[0].t});if(x.op==='druid_poison_bloom')event('on_poison_bloom',{target:newlyPoisoned[0].t})}
  if(x.op==='ranger_wounded_scent'){const marked=(G.bt.foes||[]).filter(t=>t.alive&&t._edHunted&&t.hp/t.maxHp<.55);if(marked.length)event('on_low_target_mark',{target:marked[0]})}
  if(['druid_claw_form','druid_feather_form'].includes(x.op))event('on_form_switch');
  if(['monk_nerve_cut','monk_silent_nerve','monk_stone_palm'].includes(x.op)&&buffStripped.length)event('on_pressure_strip',{target:buffStripped[0].t});
  if(x.op==='cleric_take_wounds'&&watchedAllies.some(b=>Object.keys(b.st).some(k=>BADST.includes(k)&&b.st[k]&&!b.t.st[k])))event('on_cleanse',{target:friends[0]||u});
  if(['monk_inner_calm','shaman_spirit_gate','shaman_frost_breath'].includes(x.op)){
   const cleaned=watchedAllies.filter(b=>Object.keys(b.st).some(k=>BADST.includes(k)&&b.st[k]&&!b.t.st[k]));
   if(cleaned.length){event('on_cleanse',{target:cleaned[0].t});if(x.op==='shaman_spirit_gate')event('on_spirit_cleanse',{target:cleaned[0].t});if(x.op==='shaman_frost_breath')event('on_frost_cleanse',{target:cleaned[0].t})}
  }
  if(x.op==='mage_rewind'&&u.hp>(watchedAllies.find(b=>b.t===u)?.hp||u.hp))event('on_rewind');
  if(['warrior_iron_gate','warrior_charge_order','warrior_second_line','cleric_fate_knot','cleric_overheal_weave','cleric_intervene','cleric_life_network','cleric_foresight','cleric_fortress_prayer','cleric_vow','lancer_hold_passage','lancer_cavalry_ring','druid_nourish_rain','druid_grove_life','shaman_totem_link','shaman_ancient_pillar','shaman_lineage_chain','shaman_earth_cover','shaman_ash_sprinkle','shaman_fire_circle'].includes(x.op))event('on_team_support',{target:friends[0]||allFriends[0]||u});
  if(['ranger_companion_guard','blood_pain_share','cleric_intervene','warrior_interpose','lancer_hold_passage'].includes(x.op))event('on_protection_set',{target:friends[0]||allFriends[0]||u});
 }
 function triggerTextPassive(trigger){return trigger.replace(/^on_/,'').replaceAll('_',' ')}
 function passiveNodes(u){
  if(!u||!u.isP||!G.p||!T9[u.cls])return[];
  return T9[u.cls][0].nodes.filter(n=>n.kind==='pas'&&(G.p.tal[n.id]||0)>0);
 }
 const PASSIVE_ALIASES={
  on_hit:['on_fracture_hit','on_bleed_hit','on_blind_hit','on_stun_hit','on_cursed_hit','on_rime_hit','on_void_hit','on_cross_element_hit','on_pressure_element','on_slow_lightning','on_haste_hit'],
  on_kill:['on_burn_kill','on_mark_kill','on_bleed_kill','on_prey_kill','on_duel_kill','on_execute_kill','on_void_kill','on_pet_kill','on_pin_kill','on_charge_kill','on_claw_kill','on_combo_kill','on_cinder_kill'],
  on_heal:['on_ally_heal','on_bloom_heal','on_low_health_heal','on_foresight_heal','on_intercept_heal','on_blood_heal'],
  on_status:['on_haste_apply','on_dual_status','on_control_poison','on_slow_storm','on_stun_apply','on_pressure_element'],
  on_field:['on_field_switch','on_storm_feed','on_rune_stack','on_dual_rune','on_totem_variety','on_element_weave','on_totem_combo','on_moon_phase','on_element_cycle'],
  on_combo:['on_combo_kill','on_boss_combo'],
  on_cross_branch:['on_branch_chain','on_spell_weave'],
  on_dodge:['on_pre_attack_dodge','on_prey_dodge','on_feather_dodge'],
  on_intercept:['on_block','on_guard_hit','on_damage_share','on_ally_critical','on_intervene','on_take_wound','on_intercept_heal'],
  on_cleanse:['on_poison_cleanse','on_dark_cleanse','on_frost_cleanse','on_burn_cleanse','on_spirit_cleanse'],
  on_turn:['on_wait_turn','on_life_link_turn','on_breath_cycle','on_cover_turn']
 };
 function passiveTriggerMatches(u,p,event,ctx){
  if(p.trigger===event)return true;
  if(!(PASSIVE_ALIASES[event]||[]).includes(p.trigger))return false;
  const t=ctx.target,before=ctx.before||{},st=Object.assign({},before.st||{},t&&t.st||{}),field=t&&t._edFields||{};
  const trigger=p.trigger;
  if(trigger.includes('boss')&&!(t&&t.boss))return false;
  if(trigger.includes('low_health')&&u.hp/u.maxHp>.36&&!(t&&t.hp/t.maxHp<.36))return false;
  if(trigger.includes('bleed')&&!st.bleed&&!(ctx.skill&&ctx.skill.st&&ctx.skill.st.some(x=>x[0]==='bleed')))return false;
  if(trigger.includes('burn')&&!st.burn&&!(ctx.skill&&ctx.skill.st&&ctx.skill.st.some(x=>x[0]==='burn')))return false;
  if(trigger.includes('poison')&&!st.poison&&!(ctx.skill&&ctx.skill.st&&ctx.skill.st.some(x=>x[0]==='poison')))return false;
  if(trigger.includes('blind')&&!st.blind&&!(ctx.skill&&ctx.skill.st&&ctx.skill.st.some(x=>x[0]==='blind')))return false;
  if(trigger.includes('stun')&&!st.stun&&!(ctx.skill&&ctx.skill.st&&ctx.skill.st.some(x=>x[0]==='stun')))return false;
  if(trigger.includes('rime')&&!st.freeze&&!st.slow)return false;
  if(trigger.includes('cursed')&&!st.atkdn&&!st.defdn)return false;
  if(trigger.includes('dual_status')&&Object.values(st).filter(v=>v>0).length<2)return false;
  if(trigger.includes('field')&&Object.keys(field).filter(k=>field[k]).length===0&&!ctx.field)return false;
  if(trigger.includes('mark')&&!Object.keys(field).some(k=>field[k])&&!ctx.skill?. _eldoria)return false;
  if(trigger.includes('ally')&&t&&t.side!=='p'&&trigger!=='on_ally_critical')return false;
  if(trigger.includes('intercept')&&!ctx.intercept&&!t?._edProtectedBy)return false;
  return true;
 }
 function reduceCooldownByOne(u,predicate){
  if(!u||!u.cdl)return false;
  const choices=Object.entries(u.cdl)
   .filter(([id,turns])=>turns>0&&SKX[id]&&SKX[id].cls===u.cls&&(!predicate||predicate(SKX[id],id)))
   .sort((a,b)=>b[1]-a[1]);
  if(!choices.length)return false;
  const [id,turns]=choices[0],left=turns-1;
  if(left>0)u.cdl[id]=left;else delete u.cdl[id];
  return true;
 }
 function queueSkillModifier(u,modifier){
  if(!u)return;
  u._edSkillMods=u._edSkillMods||[];
  u._edSkillMods.push(Object.assign({ttl:5},modifier));
  if(u._edSkillMods.length>8)u._edSkillMods.shift();
 }
 function skillModMatches(u,s,target,m){
  const ed=s&&s._eldoria,targets=Array.isArray(target)?target:[target].filter(Boolean);
  switch(m.type){
   case'any':return !!(s&&s.id&&s.id!==m.from&&(m.kind!=='cooldown'||s.cd>0));
   case'defensive':return !!(s.buff&&(s.buff.some(x=>['shield','defup','evade'].includes(x[0])))||ed&&['warrior_iron_gate','warrior_charge_order','lancer_hold_passage','blood_vein_shield'].includes(ed.extra&&ed.extra.op));
   case'support':return !!(s.tgt==='ally'||s.tgt==='allies'||s.buff&&s.tgt==='allies');
   case'marked':return targets.some(t=>t&&t._edFields&&Object.keys(t._edFields).some(k=>t._edFields[k]));
   case'element':return !!(s.el&&s.el!=='phys');
   case'area':return s.tgt==='all';
   case'venom':return !!(ed&&(ed.family==='venom'||ed.branch==='venom')||s.el==='poison'||s.st&&s.st.some(x=>x[0]==='poison'));
   case'nature':return !!(s.cls==='druid'||ed&&['root','wind','water'].includes(ed.family));
   case'lancer':return !!(s.cls==='lancer');
   case'poison':return !!(s.st&&s.st.some(x=>x[0]==='poison')||ed&&ed.extra&&/venom|toxin|poison/.test(ed.extra.op||''));
   case'wind':return !!(s.cls==='monk'&&ed&&/wind|flow/.test(ed.branch||''));
   case'shot':return !!(s.cls==='ranger'&&s.tgt==='one');
   case'rune':return !!(ed&&(ed.family==='rune'||ed.branch==='runes'));
   case'shadow':return !!(ed&&(ed.family==='shadow'||ed.family==='echo'||ed.branch==='phantom'));
   case'blood':return !!(ed&&(ed.family==='blood'||ed.family==='sacrifice'||ed.branch==='bloodguard'||ed.branch==='reaver'||ed.branch==='leech'||ed.branch==='covenant'));
   default:return false;
  }
 }
 const oldCdUse=cdUse;
 cdUse=function(u,s,target){
  if(!u||!s)return oldCdUse.apply(this,arguments);
  const mods=u._edSkillMods||[];
  let costScale=1,costFree=false,cdReduction=0,consumed=[];
  for(const m of mods){
   if(!skillModMatches(u,s,target,m))continue;
   if(m.kind==='free')costFree=true;
   else if(m.kind==='discount')costScale=Math.min(costScale,m.scale||.7);
   else if(m.kind==='cooldown')cdReduction=Math.max(cdReduction,m.amount||1);
   consumed.push(m);
  }
  for(const m of mods)if(!consumed.includes(m))m.ttl--;
  u._edSkillMods=mods.filter(m=>!consumed.includes(m)&&m.ttl>0);
  if(consumed.length){
   const originalCost=s.cost,originalCd=s.cd;
   s.cost=costFree?0:costScale<1?Math.max(0,Math.floor((originalCost||0)*costScale)):originalCost;
   s.cd=cdReduction>0&&originalCd?Math.max(0,originalCd-cdReduction):originalCd;
   s._edCostRestore={cost:originalCost,cd:originalCd};
  }
  return oldCdUse.apply(this,[u,s]);
 };
 function passiveEffect(u,e,ctx){
  const t=ctx.target,ally=t&&t.side==='p'?t:u,foe=t&&t.side!=='p'?t:null;
  const enemies=()=>((G.bt&&G.bt.foes)||[]).filter(x=>x&&x.alive);
  const friends=()=>((G.bt&&G.bt.heroes)||[]).filter(x=>x&&x.alive);
  const weakest=()=>friends().sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0]||u;
  const otherFoe=exclude=>enemies().find(x=>x!==exclude);
  const addField=(target,key,family,turns=2)=>{if(target){target._edFields=target._edFields||{};target._edFields[key]={key,family,turns,stacks:1,owner:u}}};
  const copyField=(source,key,target)=>{if(!source||!target||!source._edFields||!source._edFields[key])return false;target._edFields=target._edFields||{};target._edFields[key]=Object.assign({},source._edFields[key],{owner:u});return true};
  const extendField=(target,key,amount=1)=>{if(target&&target._edFields&&target._edFields[key])target._edFields[key].turns=Math.min(8,(target._edFields[key].turns||1)+amount)};
  const addResource=(amount)=>{if(u.cls==='warrior'&&typeof gainWarriorRage==='function')gainWarriorRage(u,amount,'ustalık');else if(u.cls==='monk')u._edKi=Math.min(5,(u._edKi||0)+Math.max(1,Math.round(amount/3)));else u.mp=Math.min(u.maxMp,u.mp+amount)};
  const cleanseOne=target=>{if(!target||!target.st)return false;const key=(BADST||[]).find(k=>target.st[k]);if(!key)return false;delete target.st[key];return true};
  switch(e){

   case'rage_stagger':if(u.cls==='warrior')addResource(8);u._edNextPhysicalStun=.28;break;
   case'lowest_ally_shield':addBuff(weakest(),'shield',1);break;
   case'rage_to_shield':if(u.hp/u.maxHp<.5&&!u._edRageShieldLock){addBuff(u,'shield',1);u._edRageShieldLock=2}break;
   case'extend_bleed':u._edBleedExtend=1;break;
   case'rage_on_kill':{const count=(ctx.targets||[t]).filter(x=>x&&x.side!=='p').length;addResource(Math.max(2,Math.min(12,count*6)));break}
   case'shielded_heal':if(t){t._edShieldHealOwner=u;t._edShieldHealBonus=.2}break;
   case'stun_resist':u._edStunResistTurns=2;addBuff(u,'defup',1);break;
   case'guardian_shell':if(!u._edGuardianShellUsed){addBuff(u,'shield',2);u._edGuardianShellUsed=1}break;
   case'read_opponent':if(foe){u._edDuelReadTarget=foe;addBuff(u,'evade',1)}break;
   case'transfer_duel_mark':{const n=otherFoe(t);if(copyField(t,'duel_mark',n))delete t._edFields.duel_mark;break}
   case'banner_extend':for(const x of enemies())if(x._edFields&&x._edFields.war_banner&&x._edFields.war_banner.owner===u)extendField(x,'war_banner',1);break;
   case'cleanse_weakness':if(ally&&ally.st&&ally.st.defdn){delete ally.st.defdn;addBuff(ally,'defup',1)}break;
   case'execution_crit':if(foe&&foe.hp/foe.maxHp<.4)u._edExecutionCritTarget=foe;break;
   case'sentence_extend':if(foe){extendField(foe,'sentence_mark',1);extendField(foe,'execution_mark',1)}break;
   case'carry_ember':{const n=otherFoe(t);if(copyField(t,'ember_brand',n))applySt(n,{st:[['burn',.25,2]]},u);break}
   case'preserve_burn':if(foe&&foe.st&&foe.st.burn)foe.st.burn=Math.min(8,foe.st.burn+1);else u._edNextPower=Math.min(.35,(u._edNextPower||0)+.08);break;
   case'spread_rime':{const n=otherFoe(t);if(n){if(!copyField(t,'rime_lattice',n))addField(n,'rime_lattice','frost',2);applySt(n,{st:[['slow',.3,2]]},u)}break}
   case'element_pierce':u._edNextElementPierce=.22;break;
   case'mana_on_conduction':addResource(3);u._edStormScale=Math.min(4,(u._edStormScale||0)+1);break;
   case'chain_focus':u._edChainFocus=Math.min(3,(u._edChainFocus||0)+1);break;
   case'boss_resist_break':if(foe&&foe.boss){foe._edElementVulnerability=Math.min(.35,(foe._edElementVulnerability||0)+.12);foe._edElementVulnerabilityTurns=2;applySt(foe,{st:[['defdn',.12,2]]},u)}break;
   case'mana_on_echo':addResource(3);queueSkillModifier(u,{type:'shadow',kind:'cooldown',amount:1});break;
   case'preserve_shield':if(u._edFields&&u._edFields.bastion)extendField(u,'bastion',1);addBuff(u,'shield',1);break;
   case'mana_on_void':addResource(2);u._edNextDarkPower=Math.min(.35,(u._edNextDarkPower||0)+.08);break;
   case'void_pierce':u._edNextElementPierce=.18;u._edNextDarkPierce=.18;break;
   case'preserve_aim':u._edAimPreserve=1;addBuff(u,'critup',1);break;
   case'mark_extend':if(foe){extendField(foe,'deadeye_mark',1);extendField(foe,'prey_mark',1)}break;
   case'retarget':{const n=otherFoe(t);if(n)addField(n,'deadeye_mark','shadow',2);break}
   case'focus_on_interrupt':if(foe){u._edInterruptFocusTarget=foe;addBuff(u,'critup',1)}break;
   case'lane_control':u._edLaneControl=1;break;
   case'pack_resource':addResource(3);u._edNextPower=Math.min(.35,(u._edNextPower||0)+.08);break;
   case'alpha_spread':u._edAlphaSpread=1;break;
   case'trail_preserve':if(foe)extendField(foe,'trail_mark',1);break;
   case'slow_extension':u._edSlowExtend=1;break;
   case'preserve_toxin':if(foe&&foe.st&&foe.st.poison)foe.st.poison=Math.min(8,foe.st.poison+2);break;
   case'antidote_shell':addBuff(u,'shield',1);cleanseOne(u);break;
   case'prey_chain':{const n=otherFoe(t);if(n){addField(n,'prey_mark','shadow',2);applySt(n,{st:[['defdn',.2,2]]},u)}break}
   case'steady_pursuit':addBuff(u,'evade',1);addBuff(u,'critup',1);if(foe)extendField(foe,'prey_mark',1);break;
   case'last_trace':if(foe){extendField(foe,'prey_mark',1);extendField(foe,'deadeye_mark',1)}break;
   case'assassin_focus':if(foe){u._edAssassinTarget=foe;u._edAssassinFocus=Math.min(3,(u._edAssassinFocus||0)+1)}break;
   case'shadow_extend':if(foe)extendField(foe,'umbra_trace',1);addBuff(u,'evade',1);break;
   case'shadow_echo':u._edShadowEchoStacks=(u._edShadowEchoStacks||0)+1;if(u._edShadowEchoStacks>=3){u._edShadowEchoStacks=0;u._edEchoNext=1}break;
   case'poison_reclaim':addResource(3);u.hp=Math.min(u.maxHp,u.hp+Math.round(u.maxHp*.025));break;
   case'wrist_crit':if(foe)u._edWristCritTarget=foe;break;
   case'echo_cooldown':queueSkillModifier(u,{type:'shadow',kind:'cooldown',amount:1,from:ctx.skill&&ctx.skill.id});break;
   case'phantom_preserve':u._edEchoNext=1;u._edEchoCharges=Math.min(3,(u._edEchoCharges||0)+1);break;
   case'faith_mana':addResource(3);u._edNextHolyPower=Math.min(.35,(u._edNextHolyPower||0)+.12);break;
   case'sin_extend':if(foe)extendField(foe,'sin_brand',1);break;
   case'judgment_cleanse':cleanseOne(weakest());break;
   case'deny_crit':if(foe){foe._edCritDenied=1;applySt(foe,{st:[['atkdn',.2,2]]},u)}break;
   case'fate_resource':addResource(3);addBuff(u,'shield',1);break;
   case'overflow_cleanse':cleanseOne(ally);addBuff(ally,'shield',1);break;
   case'linked_regen':if(u._edLifeNetwork>0)for(const x of friends())if(x._edLifeNetwork>0)x.hp=Math.min(x.maxHp,x.hp+Math.round(x.maxHp*.025));break;
   case'transfer_life_thread':{const n=friends().find(x=>x!==t);if(n){n._edLifeNetwork=Math.max(n._edLifeNetwork||0,2);if(u._edLifeNetwork)u._edLifeNetwork=Math.max(1,u._edLifeNetwork-1)}break}
   case'cleanse_heal':{const n=weakest();cleanseOne(n);n.hp=Math.min(n.maxHp,n.hp+Math.round(n.maxHp*.025));break}
   case'intervene_resource':addResource(Math.max(2,Math.round((ctx.amount||8)*.08)));break;
   case'aegis_refresh':if(ally){const turns=ally.st&&ally.st.shield||0;addBuff(ally,'shield',Math.max(2,turns+1))}break;
   case'ring_heal':if(ctx.target)for(const x of friends())x.hp=Math.min(x.maxHp,x.hp+Math.round(x.maxHp*.035));break;
   case'pain_to_heal':u._edPainHealBonus=Math.min(.5,(u._edPainHealBonus||0)+.15);break;
   case'martyr_self_heal':u.hp=Math.min(u.maxHp,u.hp+Math.round(u.maxHp*.04));addResource(2);break;
   case'redemption_guard':for(const x of friends())addBuff(x,'defup',1);break;
   case'dragon_pierce':u._edNextSpearPierce=.25;break;
   case'ash_shield':addBuff(u,'shield',1);addBuff(u,'defup',1);break;
   case'steadfast_resource':addResource(3);addBuff(u,'defup',1);break;
   case'rear_guard_heal':u.hp=Math.min(u.maxHp,u.hp+Math.round(u.maxHp*.035));addBuff(u,'defup',1);break;
   case'healing_cut':if(foe)foe._edHealBlocked=2;break;
   case'pin_crit':if(foe)u._edPinCritTarget=foe;break;
   case'pin_spread':{const n=otherFoe(t);if(n&&!copyField(t,'impaler_pin',n))addField(n,'impaler_pin','steel',2);break}
   case'storm_scale':u._edStormScale=Math.min(4,(u._edStormScale||0)+1);break;
   case'gallop_resource':addResource(3);u._edMomentum=Math.min(3,(u._edMomentum||0)+1);break;
   case'charge_transfer':{const n=otherFoe(t);if(n)addField(n,'line_fracture','steel',2);break}
   case'mounted_control':if(foe)applySt(foe,{st:[['slow',.35,2]]},u);break;
   case'formation_bonus':u._edFormationBonus=1;break;
   case'rear_mark':{const n=enemies().filter(x=>x!==t).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];if(n)addField(n,'prey_mark','shadow',2);break}
   case'root_extend':if(foe)extendField(foe,'druid_root',1);break;
   case'earth_regen':u.hp=Math.min(u.maxHp,u.hp+Math.round(u.maxHp*.035));addResource(2);break;
   case'deep_root':if(foe&&!foe.boss){foe._edAttackLock=1;applySt(foe,{st:[['slow',.25,1]]},u)}break;
   case'storm_mana':addResource(3);u._edNextElementPierce=Math.min(.3,(u._edNextElementPierce||0)+.1);break;
   case'bloom_resource':addResource(2);{const n=weakest();n.hp=Math.min(n.maxHp,n.hp+Math.round(n.maxHp*.02))}break;
   case'bloom_cleanse':if(ally&&ally.st)delete ally.st.slow;break;
   case'bloom_transfer':{const n=weakest();if(n&&n!==t)addField(n,'druid_lifebloom','root',3);break}
   case'wild_heal':u.hp=Math.min(u.maxHp,u.hp+Math.round(u.maxHp*.08));break;
   case'feather_resource':addResource(3);addBuff(u,'haste',1);break;
   case'thorn_bleed':if(foe)applySt(foe,{st:[['bleed',.25,2]]},u);break;
   case'leaf_heal':for(const x of friends())x.hp=Math.min(x.maxHp,x.hp+Math.round(x.maxHp*.02));break;
   case'moon_mana':addResource(3);u._edMoonPhase=(u._edMoonPhase||0)+1;if(u._edMoonPhase>=3){u._edMoonPhase=0;addResource(3);addBuff(u,'critup',1);popup(u,'AY FAZI TAMAMLANDI','#d8d0ff',16)}break;
   case'eclipse_heal':{const n=weakest();n.hp=Math.min(n.maxHp,n.hp+Math.round(n.maxHp*.05));addBuff(n,'shield',1);break}
   case'moon_extend':if(foe)extendField(foe,'druid_moon',1);break;
   case'empty_step':queueSkillModifier(u,{type:'any',kind:'discount',scale:.65});break;
   case'ki_on_stun':u._edKi=Math.min(5,(u._edKi||0)+1);u._edNextPower=Math.min(.35,(u._edNextPower||0)+.08);break;
   case'wind_preserve':if(foe)extendField(foe,'monk_wind',1);break;
   case'whirl_ki':u._edKi=Math.min(5,(u._edKi||0)+Math.max(1,(ctx.targets||[t]).filter(Boolean).length));break;
   case'breath_ki':u._edKi=Math.min(5,(u._edKi||0)+1);addBuff(u,'defup',1);break;
   case'breath_preserve':u._edBreathGuard=1;addBuff(u,'defup',1);break;
   case'calm_heal':u._edNextHealBonus=Math.min(.35,(u._edNextHealBonus||0)+.12);break;
   case'counter_pierce':u._edCounterPierce=.25;break;
   case'counter_ki':u._edKi=Math.min(5,(u._edKi||0)+1);u._edCounterPierce=.1;break;
   case'pressure_ki':u._edKi=Math.min(5,(u._edKi||0)+1);if(foe)applySt(foe,{st:[['defdn',.08,1]]},u);break;
   case'blood_pool':u._edBloodPool=Math.min(u.maxHp*.25+(u._edBloodCapacity||0),(u._edBloodPool||0)+Math.max(1,Math.round(u.maxHp*.035)));break;
   case'reaver_power':u._edNextPower=Math.min(.35,(u._edNextPower||0)+.14);break;
   case'keep_blood':u._edBloodPool=Math.min(u.maxHp*.25+(u._edBloodCapacity||0),(u._edBloodPool||0)+Math.max(1,Math.round(u.maxHp*.025)));break;
   case'blood_armor':addBuff(u,'defup',2);addBuff(u,'shield',1);u._edStoneBody=.12;break;
   case'blood_reserve':u._edBloodPool=Math.min(u.maxHp*.25+(u._edBloodCapacity||0),(u._edBloodPool||0)+Math.max(1,Math.round((ctx.amount||u.maxHp*.03)*.15)));break;
   case'blood_cost_reduce':queueSkillModifier(u,{type:'blood',kind:'discount',scale:.6});break;
   case'leech_capacity':u._edBloodCapacity=Math.min(u.maxHp*.5,(u._edBloodCapacity||0)+Math.round(u.maxHp*.08));break;
   case'leech_overflow':u._edBloodPool=Math.min(u.maxHp*.25+(u._edBloodCapacity||0),(u._edBloodPool||0)+Math.max(1,Math.round(ctx.excess||u.maxHp*.02)));break;
   case'preserve_bleed':if(foe&&foe.st&&foe.st.bleed)foe.st.bleed=Math.min(8,foe.st.bleed+1);break;
   case'grave_reserve':if((u._edBloodPool||0)<=0)u._edBloodPool=Math.min(u.maxHp*.25+(u._edBloodCapacity||0),Math.max(1,Math.round(u.maxHp*.04)));break;
   case'grave_damage':u._edNextDarkPower=Math.min(.35,(u._edNextDarkPower||0)+.18);break;
   case'pain_power':u._edPainPower=Math.min(5,(u._edPainPower||0)+Math.max(1,Math.round((ctx.amount||u.maxHp*.02)/Math.max(1,u.maxHp)*10)));break;
   case'totem_extend':u._edTotemTurns=Math.min(8,(u._edTotemTurns||0)+1);break;
   case'totem_shield':for(const x of friends())addBuff(x,'shield',1);u._edTotemTurns=Math.min(8,(u._edTotemTurns||0)+1);break;
   case'totem_resource':addResource(3);u._edTotemTurns=Math.min(8,(u._edTotemTurns||0)+1);break;
   case'ancestor_resource':addResource(3);u._edEchoCharges=Math.min(3,(u._edEchoCharges||0)+1);u._edEchoNext=1;break;
   case'drum_mark':u._edDrumMark=1;break;
   case'storm_team_resource':for(const x of friends())x.mp=Math.min(x.maxMp,x.mp+2);break;
   case'frost_resource':addResource(3);addBuff(u,'evade',1);break;
   case'snow_shell':for(const x of friends())addBuff(x,'shield',1);break;
   case'earth_power':u._edEarthPower=1;break;
   case'mountain_resource':addResource(2);addBuff(u,'defup',1);break;
   case'cinder_transfer':{const n=otherFoe(t);if(n&&!copyField(t,'shaman_cinder',n))addField(n,'shaman_cinder','fire',2);break}
   case'ash_guard':addBuff(u,'shield',1);addResource(2);break;
   case'steam_heal':for(const x of friends())x.hp=Math.min(x.maxHp,x.hp+Math.round(x.maxHp*.04));break;
   case'air_read':u._edPierceNext=Math.min(.35,(u._edPierceNext||0)+.16);u._edNextPower=Math.min(.35,(u._edNextPower||0)+.06);break;
   case'free_guard':queueSkillModifier(u,{type:'defensive',kind:'discount',scale:.5});break;
   case'command_discount':queueSkillModifier(u,{type:'support',kind:'discount',scale:.6});break;
   case'window_discount':queueSkillModifier(u,{type:'marked',kind:'discount',scale:.55});break;
   case'element_discount':queueSkillModifier(u,{type:'element',kind:'free'});break;
   case'aoe_discount':queueSkillModifier(u,{type:'area',kind:'discount',scale:.55});break;
   case'mixture_efficiency':queueSkillModifier(u,{type:'venom',kind:'discount',scale:.6});break;
   case'pollen_discount':queueSkillModifier(u,{type:'nature',kind:'discount',scale:.6});break;
   case'line_discount':queueSkillModifier(u,{type:'lancer',kind:'discount',scale:.6});break;
   case'spell_weave':queueSkillModifier(u,{type:'any',kind:'cooldown',amount:1,from:ctx.skill&&ctx.skill.id});break;
   case'toxin_discount':queueSkillModifier(u,{type:'poison',kind:'discount',scale:.5});break;
   case'wind_discount':queueSkillModifier(u,{type:'wind',kind:'discount',scale:.55});break;
   case'cheap_first_shot':queueSkillModifier(u,{type:'shot',kind:'discount',scale:.6});break;
   case'free_rune':queueSkillModifier(u,{type:'rune',kind:'free'});break;
   case'fuse_refund':{const paid=Math.max(0,ctx.skill&&ctx.skill.cost||0);u.mp=Math.min(u.maxMp,u.mp+Math.max(1,Math.floor(paid*.25)));break}
   case'oath_cooldown':if(!reduceCooldownByOne(u))u._edNextPower=Math.min(.35,(u._edNextPower||0)+.08);break;
   case'leech_cooldown':if(!reduceCooldownByOne(u,s=>ctx.skill&&s.id===ctx.skill.id))reduceCooldownByOne(u);break;
   case'perfect_timing':addBuff(u,'evade',2);addBuff(u,'critup',1);break;
   case'rhythm_stack':u._edRhythmStacks=(u._edRhythmStacks||0)+1;if(u._edRhythmStacks>=2){u._edRhythmStacks=0;u._edRhythmCharge=1}break;
   case'form_extend':if(u._edForm&&u._edFormTurns>0&&ctx.skill&&ctx.skill._eldoria&&ctx.skill._eldoria.branch!==u._edFormBranch)u._edFormTurns=Math.min(5,u._edFormTurns+1);break;
   case'execution_surge':if(!reduceCooldownByOne(u))u._edNextPower=Math.min(.35,(u._edNextPower||0)+.1);break;
   case'crystal_geometry':if(!reduceCooldownByOne(u,s=>s.el==='ice'))u.mp=Math.min(u.maxMp,u.mp+3);break;
   case'ancestral_weave':u._edEchoNext=1;u._edNextPower=Math.min(.35,(u._edNextPower||0)+.08);break;
   case'attack_lock':if(foe){foe._edAttackLock=2;applySt(foe,{st:[['atkdn',.28,2]]},u)}break;
   case'companion_senses':u._edCompanionSenses=2;for(const k of ['blind','slow'])if(u.st&&u.st[k])delete u.st[k];addBuff(u,'evade',1);break;
   case'duel_third_strike':u._edPierceNext=Math.min(.4,(u._edPierceNext||0)+.28);if(foe)applySt(foe,{st:[['defdn',.25,2]]},u);break;
   case'fault_line':if(foe)applySt(foe,{st:[['defdn',.35,2]]},u);break;
   case'flow_stack':u._edFlowStacks=(u._edFlowStacks||0)+1;if(u._edFlowStacks>=3){u._edFlowStacks=0;u._edNextPower=Math.min(.35,(u._edNextPower||0)+.12);addBuff(u,'evade',1)}break;
   case'frost_storm':if(foe&&foe.st&&foe.st.slow&&Math.random()<.35)applySt(foe,{st:[['stun',1,1]]},u);break;
   case'gear_delay':if(foe){foe._edAttackLock=2;applySt(foe,{st:[['slow',.4,2],['atkdn',.2,2]]},u)}break;
   case'grave_suppress':if(foe)applySt(foe,{st:[['atkdn',.3,2]]},u);break;
   case'holy_retribution':u._edNextHolyPower=Math.min(.35,(u._edNextHolyPower||0)+.18);break;
   case'keep_charge':u._edThunderCharges=Math.min(3,(u._edThunderCharges||0)+1);break;
   case'long_reach':u._edPierceNext=Math.min(.4,(u._edPierceNext||0)+.18);break;
   case'misdirect':if(foe)applySt(foe,{st:[['atkdn',.3,2]]},u);u._edMisdirect=1;break;
   case'mountain_calm':u._edDefendDurationBonus=1;addBuff(u,'defup',1);break;
   case'oath_harvest':u._edBloodPool=Math.min(u.maxHp*.25+(u._edBloodCapacity||0),(u._edBloodPool||0)+Math.max(1,Math.round(u.maxHp*.03)));u._edOathHarvest=1;break;
   case'omen_shield':addBuff(ally,'shield',1);if(ally._edForesight)ally._edForesight=2;break;
   case'pressure_chance':u._edPressureChance=1;break;
   case'pressure_stack':u._edPressureStacks=(u._edPressureStacks||0)+1;if(u._edPressureStacks>=3){u._edPressureStacks=0;u._edKi=Math.min(5,(u._edKi||0)+1);u._edNextPower=Math.min(.35,(u._edNextPower||0)+.06)}break;
   case'rune_chance':u._edRuneChance=1;break;
   case'rune_charge':u._edRuneCharge=Math.min(4,(u._edRuneCharge||0)+1);break;
   case'rune_refund':u.mp=Math.min(u.maxMp,u.mp+3);break;
   case'sabotage_persist':if(t){t._edFields=t._edFields||{};if(t._edFields.rogue_sabotage)t._edFields.rogue_sabotage.turns=Math.max(1,t._edFields.rogue_sabotage.turns);else t._edFields.rogue_sabotage={key:'rogue_sabotage',family:'venom',turns:1,stacks:1,owner:u}}break;
   case'season_mastery':u._edNextPower=Math.min(.4,(u._edNextPower||0)+.12);break;
   case'shadow_discount':u._edShadowDiscount=4;break;
   case'silent_setup':u._edSilentSetup=1;break;
   case'spirit_rebuke':for(const x of (G.bt.foes||[]).filter(q=>q.alive))applySt(x,{st:[['atkdn',.24,2]]},u);break;
   case'spirit_ward':addBuff(u,'shield',2);break;
   case'static_armor':addBuff(u,'defup',2);addBuff(u,'shield',1);break;
   case'stone_body':u._edStoneBody=Math.max(u._edStoneBody||0,.25);break;
   case'storm_discount':u._edStormDiscount=Math.min(6,(u._edStormDiscount||0)+2);break;
   case'third_breath':addBuff(u,'evade',1);addBuff(u,'haste',1);break;
   case'trap_vulnerability':if(foe)foe._edTrapVulnerable=2;break;
   case'void_evasion':addBuff(u,'evade',1);addBuff(u,'defup',1);break;
   case'volatile_glass':u._edVolatileGlass=1;break;
   case'wind_accelerate':u._edNextPower=Math.min(.35,(u._edNextPower||0)+.12);addBuff(u,'haste',1);break;
  }
  return;}
 function triggerPassives(u,event,ctx={}){
  if(!u||!u.isP)return;
  const pass=passiveNodes(u);
  for(const n of pass){const p=n._eldoriaPassive;if(!p||!passiveTriggerMatches(u,p,event,ctx))continue;passiveEffect(u,p.effect,ctx)}
 }
 function triggerPassiveOnce(u,event,ctx={}){if(!u||!u.isP)return;if(u._edActionEvents){if(u._edActionEvents.has(event))return;u._edActionEvents.add(event)}triggerPassives(u,event,ctx)}
 function applyField(u,t,ed){
  if(!t||!t.alive)return;t._edFields=t._edFields||{};
  const fieldKey=ed.key||ed.mark;let fieldTurns=(ed.extra&&ed.extra.turns)||3;
  if(fieldKey==='assassin_open'&&u._edSilentSetup){fieldTurns++;u._edSilentSetup=0}
  if(fieldKey==='hunter_snare'&&t._edTrapVulnerable){applySt(t,{st:[['stun',1,1],['defdn',.25,2]]},u);t._edTrapVulnerable=0}
  if(fieldKey==='rogue_toxin'&&u._edVolatileGlass){applySt(t,{st:[['poison',.45,4]]},u);u._edVolatileGlass=0}
  if(fieldKey==='monk_pressure'&&u._edPressureChance){applySt(t,{st:[['stun',1,1]]},u);u._edPressureChance=0}
  const oldTrap=Object.keys(t._edFields).some(k=>t._edFields[k]&&['hunter_snare','rogue_sabotage'].includes(k));
  if(oldTrap&&(ed.key==='hunter_snare'||ed.key==='rogue_sabotage'))triggerPassives(u,'on_double_trap',{target:t,field:ed});
  if(t.st&&t.st.stun)triggerPassives(u,'on_stun_mark',{target:t,field:ed});
  if(ed.key==='hunter_snare'&&t.hp/t.maxHp<.55)triggerPassives(u,'on_low_target_mark',{target:t,field:ed});
  if(ed.key==='impaler_pin')triggerPassives(u,'on_pin_hold',{target:t,field:ed});
  if(ed.key==='pack_mark')triggerPassives(u,'on_pack_focus',{target:t,field:ed});
  if(ed.key==='duel_mark')triggerPassives(u,'on_duel_attacked',{target:t,field:ed});
  if(ed.key==='druid_root'&&t._edFields.druid_root)triggerPassives(u,'on_repeat_root',{target:t,field:ed});
  if(ed.key==='druid_thorn')triggerPassives(u,'on_thorn_react',{target:t,field:ed});
  t._edFields[ed.key]={key:ed.key,family:ed.family||fieldFamilyFor(ed.key),turns:fieldTurns,stacks:ed.extra.stacks||1,owner:u};
  if(u._edRuneChance){if(Math.random()<.45)t._edFields[ed.key].stacks++;u._edRuneChance=0}
  if(ed.extra.mark&&ed.extra.mark!==ed.key)t._edFields[ed.extra.mark]={key:ed.extra.mark,family:ed.family,turns:3,stacks:1,owner:u};
  triggerPassives(u,'on_field',{target:t,field:t._edFields[ed.key]});
 }
 function personalField(u,key,family='ward',stacks=1,turns=3){
   u._edFields=u._edFields||{};
   u._edFields[key]={key,family,turns,stacks:Math.max(1,stacks||1),owner:u,personal:true};
   return u._edFields[key];
  }
  async function applyMechanic(u,spec,targets){
   const ed=spec&&spec._eldoria;if(!ed||!u||!u.isP||!G.p)return false;
   let combo=false;
   const personalKeys=new Set(['rage_brand','martyr_vow','monk_counter','blood_guard','blood_oath']);
   if(ed.kind==='field'){
    for(const t of targets){applyField(u,t,ed);const count=Object.keys(t._edFields||{}).filter(k=>t._edFields[k]).length;if(count>=2){triggerPassives(u,'on_rune_stack',{target:t,skill:spec,field:t._edFields[ed.key]});triggerPassives(u,'on_dual_rune',{target:t,skill:spec,field:t._edFields[ed.key]})}}
   }
   if(ed.kind==='finisher'&&personalKeys.has(ed.consume)){
    const field=u._edFields&&u._edFields[ed.consume];
    if(field){
     if(ed.consume==='rage_brand'){
      const foes=targets.filter(t=>t&&t.alive&&t.side!=='p');
      for(const t of foes)combo=await comboReaction(u,t,spec,Object.assign({},field),u,false)||combo;
      delete u._edFields[ed.consume];if(foes[0])triggerPassives(u,'on_rune_consume',{target:foes[0],skill:spec,field});
     }else if(ed.consume==='martyr_vow'){
      const allies=(G.bt.heroes||[]).filter(t=>t&&t.alive),before=allies.map(t=>({t,hp:t.hp})),stacks=Math.max(1,field.stacks||1),stored=Math.max(0,u._edBloodPool||0),amount=Math.max(1,Math.round(u.maxHp*(.035+.02*stacks)+stored*(spec.heal||.7)));u._edBloodPool=0;
      for(const ally of allies){for(const k of (BADST||[]))delete ally.st[k];await healUnit(ally,amount);addBuff(ally,'shield',1)}
      delete u._edFields[ed.consume];triggerPassives(u,'on_rune_consume',{target:allies[0]||u,skill:spec,field});triggerPassives(u,'on_redemption',{target:allies[0]||u,skill:spec});
      for(const b of before)if(b.hp/b.t.maxHp<.36&&b.t.hp/b.t.maxHp>=.36)triggerPassives(u,'on_oath_rescue',{target:b.t,skill:spec});combo=true;
     }else if(ed.consume==='blood_oath'){
      const allies=(G.bt.heroes||[]).filter(t=>t&&t.alive),before=allies.map(t=>({t,hp:t.hp})),pool=Math.max(1,u._edBloodPool||0),harvest=u._edOathHarvest?1.25:1,amount=Math.max(1,Math.round(pool*(spec.heal||.45)*harvest));u._edOathHarvest=0;
      for(const ally of allies)await healUnit(ally,amount);
      u._edBloodPool=0;delete u._edFields[ed.consume];triggerPassives(u,'on_rune_consume',{target:allies[0]||u,skill:spec,field});
      for(const b of before)if(b.hp/b.t.maxHp<.36&&b.t.hp/b.t.maxHp>=.36)triggerPassives(u,'on_oath_rescue',{target:b.t,skill:spec});combo=true;
     }else if(ed.consume==='blood_guard'){
      const target=u._edBloodSource&&u._edBloodSource.alive?u._edBloodSource:null;
      const reflected=Math.max(0,Math.round(u._edBloodAbsorbed||0));
      if(!target||!reflected){toast('Kan kalkanının yansıtabileceği bir saldırı yok.');return combo}
      await dealRaw(target,reflected,'#c65b70','Kan Karşılığı');
      u._edBloodAbsorbed=0;u._edBloodSource=null;u._edBloodShield=0;delete u._edFields[ed.consume];
      if(target)triggerPassives(u,'on_rune_consume',{target,skill:spec,field});combo=true;
     }else if(ed.consume==='monk_counter'){
      const target=u._edCounterTarget&&u._edCounterTarget.alive?u._edCounterTarget:null;
      const reflected=Math.max(0,Math.round(u._edCounterDamage||0));
      if(!target||!reflected){toast('Karşılık verebileceğin canlı bir saldırgan yok.');return combo}
      await dealRaw(target,reflected,'#d8d4bc','Avuç Karşılığı');
      u._edCounterTarget=null;u._edCounterDamage=0;delete u._edFields[ed.consume];
      if(target)triggerPassives(u,'on_rune_consume',{target,skill:spec,field});combo=true;
     }
    }
   }else if(ed.kind==='finisher'){
    for(const t of targets){
     if(!t||!t.alive||!t._edFields)continue;
     const field=t._edFields[ed.consume];
     if(field){const f=Object.assign({},field);combo=await comboReaction(u,t,spec,f,t,true)||combo;triggerPassives(u,'on_rune_consume',{target:t,skill:spec,field:f});if(t.boss)triggerPassives(u,'on_boss_rune_burst',{target:t,skill:spec,field:f})}
    }
   }
   if(ed.kind==='stance'){u._edStance={name:ed.extra.stance||ed.branch,turns:(ed.extra.turns||2)+(u._edDefendDurationBonus||0),branch:ed.branch};u._edDefendDurationBonus=0;if(ed.branch==='deadeye')triggerPassives(u,'on_deadeye_stance',{skill:spec});if(ed.extra.stance==='dragoon_air')triggerPassives(u,'on_air_prepare',{target:targets.find(t=>t&&t.side==='e'&&t.charging)||targets[0],skill:spec})}
   if(ed.kind==='finisher'&&ed.consume==='rogue_sabotage')triggerPassives(u,'on_early_detonation',{target:targets[0],skill:spec});
   if(ed.kind==='sacrifice'&&ed.extra.hpCost){const pay=Math.min(Math.max(0,u.hp-1),Math.round(u.maxHp*ed.extra.hpCost));u.hp-=pay;u._edBloodPool=(u._edBloodPool||0)+pay;popup(u,'-'+pay,'#c65b70',15);triggerPassives(u,'on_hp_cost',{target:targets[0],skill:spec,amount:pay})}
   if(spec.cure)triggerPassives(u,'on_cleanse',{target:targets[0],skill:spec});
   if(spec.drain)triggerPassives(u,'on_lifesteal',{target:targets[0],skill:spec});
   if(spec.tgt==='allies'||spec.tgt==='ally')triggerPassives(u,'on_team_support',{target:targets[0],skill:spec});
   if(ed.kind==='finisher'&&ed.finisher==='execution'&&targets[0]&&targets[0].hp/targets[0].maxHp>.45)triggerPassives(u,'on_failed_execute',{target:targets[0],skill:spec});
   if(ed.kind==='finisher'&&ed.finisher==='detonate'&&targets.length>1)triggerPassives(u,'on_multi_detonation',{target:targets[0],targets,skill:spec});
   if(ed.kind==='finisher'&&ed.finisher==='chain')triggerPassives(u,'on_chain_hit',{target:targets[0],skill:spec});
   if(ed.family==='storm'&&ed.kind==='finisher')triggerPassives(u,'on_storm_combo',{target:targets[0],skill:spec});
   if(ed.family==='rune'&&ed.kind==='finisher')triggerPassives(u,'on_rune_burst',{target:targets[0],skill:spec});
   if(ed.family==='frost'&&ed.kind==='finisher')triggerPassives(u,'on_freeze_shatter',{target:targets[0],skill:spec});
   if(ed.finisher==='echo')triggerPassives(u,'on_echo',{target:targets[0],skill:spec});
   if(ed.family==='fire'&&ed.branch==='dragoon')triggerPassives(u,'on_dragon_landing',{target:targets[0],skill:spec});
   if(ed.family==='spirit'&&ed.kind==='finisher')triggerPassives(u,'on_ancestor_echo',{target:targets[0],skill:spec});
   if(ed.finisher==='riposte')triggerPassives(u,'on_riposte',{target:targets[0],skill:spec});
   if(ed.finisher==='chain')triggerPassives(u,'on_chain_hit',{target:targets[0],skill:spec});
   if(ed.finisher==='whirl'||ed.finisher==='wind_vortex')triggerPassives(u,'on_whirl_hit',{target:targets[0],skill:spec});
   if(ed.kind==='finisher'&&ed.family==='steel')triggerPassives(u,'on_stagger_combo',{target:targets[0],skill:spec});
   if(ed.kind==='resource'){u.mp=Math.min(u.maxMp,u.mp+(ed.extra.amount||5));if(ed.extra.mark)personalField(u,ed.extra.mark,ed.family||'blood',1,ed.extra.turns||3)}
   if(ed.extra&&ed.extra.op)await runSpecial(u,spec,targets);
   if(ed.extra&&['druid_claw_form','druid_feather_form'].includes(ed.extra.op))u._edFormBranch=ed.branch;
   if(ed.extra&&ed.extra.op==='cleric_vow')personalField(u,'martyr_vow','blood',Math.max(1,u._edFields&&u._edFields.martyr_vow&&u._edFields.martyr_vow.stacks||1),3);
   if(ed.extra&&ed.extra.op==='blood_vein_shield')personalField(u,'blood_guard','ward',1,3);
   if(ed.extra&&ed.extra.op==='blood_oath')personalField(u,'blood_oath','sacrifice',1,3);
   if(ed.kind==='stance'&&ed.extra.stance==='counter_palm'){u._edCounterTarget=null;u._edCounterDamage=0}
   const last=u._edLastBranch,lastEl=u._edLastElement;if(spec.el==='fire'&&lastEl==='water'||spec.el==='water'&&lastEl==='fire')triggerPassiveOnce(u,'on_fire_water_combo',{target:targets[0],skill:spec});
   u._edElementHistory=u._edElementHistory||[];u._edElementHistory.push(spec.el);u._edElementHistory=u._edElementHistory.slice(-3);if(u._edElementHistory.length===3&&new Set(u._edElementHistory).size===3)triggerPassiveOnce(u,'on_element_cycle',{target:targets[0],skill:spec});if(last&&last!==ed.branch){u._edFlowBranches=Math.min(5,(u._edFlowBranches||0)+1);triggerPassiveOnce(u,'on_cross_branch',{target:targets[0],skill:spec});triggerPassiveOnce(u,'on_branch_chain',{target:targets[0],skill:spec});if(lastEl&&lastEl!==spec.el)triggerPassiveOnce(u,'on_element_weave',{target:targets[0],skill:spec})}else if(last===ed.branch)u._edFlowBranches=0;
  if(lastEl&&lastEl!==spec.el)triggerPassives(u,'on_field_switch',{target:targets[0],skill:spec});u._edSkillHistory=u._edSkillHistory||[];u._edSkillHistory.push({id:spec.id,branch:ed.branch,target:targets[0]&&targets[0].id});u._edSkillHistory=u._edSkillHistory.slice(-3);if(u._edSkillHistory.length===3&&new Set(u._edSkillHistory.map(x=>x.id)).size===3)triggerPassives(u,'on_three_skills',{target:targets[0],skill:spec});if(u._edSkillHistory.length===3&&u._edSkillHistory.every(x=>x.target&&x.target===u._edSkillHistory[0].target))triggerPassives(u,'on_three_skills_same_target',{target:targets[0],skill:spec});
  u._edLastBranch=ed.branch;u._edLastSkill=spec.id;u._edLastElement=spec.el;
  triggerPassives(u,'on_skill',{target:targets[0],skill:spec});
  if(combo)triggerPassives(u,'on_combo',{target:targets[0],skill:spec});
  if(spec.pow>0)triggerPassives(u,'on_hit',{target:targets[0],skill:spec});
  if(spec.heal||spec.healAll)triggerPassives(u,'on_heal',{target:targets[0],skill:spec});
  return combo;
 }
 // Wrap battle damage to support interception, damage memory and defensive counters.
 const oldDealRaw=dealRaw;
 dealRaw=async function(t,d,col,label){
  if(t&&t.isP&&t._edStoneBody){d=Math.max(0,Math.round(d*(1-t._edStoneBody)));t._edStoneBody=0}
  if(t&&t.isP&&ED_ACTOR&&ED_ACTOR.side!==t.side&&t._edStance&&t._edStance.name==='counter_palm'&&(!ED_SPEC||!ED_SPEC.el||ED_SPEC.el==='phys')&&!(t._edFields&&t._edFields.monk_counter)){
   personalField(t,'monk_counter','ward',1,3);t._edCounterTarget=ED_ACTOR;t._edCounterDamage=Math.max(1,Math.round(d));t._edStance.turns=0;triggerPassives(t,'on_counter_success',{target:ED_ACTOR,amount:d});
  }
  if(t&&t.isP&&ED_ACTOR&&ED_ACTOR.side!==t.side&&t._edStance&&t._edStance.name==='rebound'&&!t._edCounter){t._edCounter={turns:1,power:.55};t._edCounterTarget=ED_ACTOR}
  if(t&&t._edForesight){d=Math.round(d*.55);delete t._edForesight;triggerPassives(t,'on_intercept',{target:t,intercept:1})}
  if(t&&t._edLeafArmor){t._edLeafArmor--;t._edStoredHeal=(t._edStoredHeal||0)+Math.round(d*.08);triggerPassives(t,'on_leaf_block',{target:t})}
  if(t&&t.isP&&t._edBloodShield>0){const absorbed=Math.min(d,t._edBloodShield);t._edBloodAbsorbed=(t._edBloodAbsorbed||0)+absorbed;if(ED_ACTOR&&ED_ACTOR.side!==t.side)t._edBloodSource=ED_ACTOR;t._edBloodShield-=absorbed;d-=absorbed;if(t._edBloodShield<=0){triggerPassives(t,'on_blood_shield_break',{target:t});t._edBloodShield=0}if(d<=0)return true}
  if(t&&t.isP&&t._edStance&&t._edStance.name==='ice_shell'){t._edStance.turns=0;triggerPassives(t,'on_ice_shell_break',{target:t});triggerPassives(t,'on_shield_break',{target:t})}
  if(t&&t.isP&&t._edStance&&t._edStance.name==='bulwark')triggerPassives(t,'on_shield_break',{target:t});
  if(t&&t.isP&&t._edPhantomTurns>0){t._edPhantomTurns--;triggerPassives(t,'on_phantom_guard',{target:t})}
  if(t&&t.isP&&t._edLifeNetwork&&t._edLifeNetwork>0&&t.hp<=d)triggerPassives(t,'on_linked_death',{target:t});
  if(t&&t._edLeafArmor)triggerPassives(t,'on_leaf_block',{target:t});
  if(t&&t._edProtectedBy&&t._edProtectedBy.turns>0&&t._edProtectedBy.guard&&t._edProtectedBy.guard.alive){
   const link=t._edProtectedBy,g=link.guard,portion=Math.min(d,Math.round(d*link.ratio));if(portion>0){link.turns--;triggerPassives(g,'on_intercept',{target:t,intercept:1});triggerPassives(g,'on_damage_share',{target:t,intercept:1});triggerPassives(g,'on_cover_block',{target:t,intercept:1});if(link.kind==='companion')triggerPassives(g,'on_companion_guard',{target:t,intercept:1});if(link.kind==='pain')triggerPassives(g,'on_pain_share',{target:t,intercept:1});if(link.kind==='intervene')triggerPassives(g,'on_intervene',{target:t,intercept:1});await oldDealRaw.apply(this,[g,portion,'#c4a6b8','Koruma']);d-=portion}
  }
  if(t&&t.isP)t._edDamageTaken=(t._edDamageTaken||0)+d;
  const result=await oldDealRaw.apply(this,[t,d,col,label]);
  if(t&&t.isP&&t._edStoredHeal){const amount=t._edStoredHeal;t._edStoredHeal=0;await oldHealUnit.apply(this,[t,amount])}
  if(t&&t.isP&&t.hp<=0)triggerPassives(t,'on_ally_death',{target:t});
  /* on_cover_block is emitted when a real protected hit is shared */
  if(t&&t.isP&&t.guard)triggerPassives(t,'on_block',{target:t,block:1});
  if(t&&t.isP&&t.hp/t.maxHp<.36)triggerPassives(t,'on_low_health',{target:t});
  if(t&&t.isP&&d>=t.maxHp*.25)triggerPassives(ED_ACTOR&&ED_ACTOR.isP?ED_ACTOR:t,'on_ally_critical',{target:t,amount:d});
  if(t&&t.isP&&t._edStance&&t._edStance.name==='hold_breath'&&ED_ACTOR&&ED_ACTOR.side!==t.side){t._edStance.turns=0;triggerPassives(t,'on_hold_breath_hit',{target:ED_ACTOR,amount:d})}
  if(t&&t.isP&&t._edCounter&&t._edCounter.turns>0&&G.bt){t._edCounter.turns--;const target=t._edCounterTarget&&t._edCounterTarget.alive?t._edCounterTarget:(G.bt.foes||[]).find(x=>x.alive);if(target)await oldDealRaw.apply(this,[target,Math.max(1,Math.round(t.atk*t._edCounter.power)),'#e7d19a','Karşılık']);t._edCounterTarget=null}
  return result;
 };
 const oldEndTurn=endTurn;
 endTurn=function(u){oldEndTurn.apply(this,arguments);if(u&&u.isP){triggerPassives(u,'on_turn',{target:u});if(u._edHadAction!==1)triggerPassives(u,'on_wait_turn',{target:u});u._edHadAction=0}if(u&&u._edFields)for(const k of Object.keys(u._edFields)){const f=u._edFields[k];if(f){f.turns--;if(f.turns<=0){if(f.owner&&f.owner.isP&&['hunter_snare','rogue_sabotage'].includes(k))triggerPassives(f.owner,'on_trap_escape',{target:u,field:f});delete u._edFields[k]}}}if(u&&u._edRageShieldLock>0)u._edRageShieldLock--;if(u&&u._edElementVulnerabilityTurns>0&&--u._edElementVulnerabilityTurns===0)u._edElementVulnerability=0;if(u&&u._edAttackLock>0)u._edAttackLock--;if(u&&u._edCompanionSenses>0)u._edCompanionSenses--;if(u&&u._edProtectedBy){u._edProtectedBy.turns--;if(u._edProtectedBy.turns<=0)delete u._edProtectedBy}if(u&&u._edStance){u._edStance.turns--;if(u._edStance.turns<=0)delete u._edStance}if(u&&u._edFormTurns){u._edFormTurns--;if(u._edFormTurns<=0){u._edForm=null;u._edFormBranch=null}}if(u&&u._edTotemTurns){u._edTotemTurns--;if(u._edTotemTurns<=0)u._edTotemTurns=0}};
 const oldCalc=calcHit;
 calcHit=function(a,t,spec,el){
  let args=Array.from(arguments);
  if(a&&a.side!=='p'&&a._edRedirectOwner&&a._edRedirectOwner.alive&&t!==a._edRedirectOwner){t=a._edRedirectOwner;args[1]=t;triggerPassives(a._edRedirectOwner,'on_redirect',{target:a,skill:spec})}
  const r=oldCalc.apply(this,args);if(!r)return r;if(r.miss){if(r.evade&&t&&t.isP){triggerPassiveOnce(t,'on_dodge',{target:a,skill:spec});triggerPassiveOnce(t,'on_pre_attack_dodge',{target:a,skill:spec})}return r;}
   if(t&&t.isP&&a&&a.side!==t.side){
    if(t._edStance&&t._edStance.name==='hold_breath'){t._edStance.turns=0;triggerPassiveOnce(t,'on_hold_breath_hit',{target:a,amount:r.d||0})}
    if(t._edBloodShield>0){
     const absorbed=Math.min(Math.max(0,r.d||0),t._edBloodShield);
     if(absorbed>0){t._edBloodAbsorbed=(t._edBloodAbsorbed||0)+absorbed;t._edBloodSource=a;t._edBloodShield-=absorbed;r.d=Math.max(0,r.d-absorbed);
      if(t._edBloodShield<=0){t._edBloodShield=0;triggerPassives(t,'on_blood_shield_break',{target:t})}}
    }
    if(t._edStance&&t._edStance.name==='counter_palm'&&((el||spec&&spec.el||'phys')==='phys')&&!(t._edFields&&t._edFields.monk_counter)){
     personalField(t,'monk_counter','ward',1,3);t._edCounterTarget=a;t._edCounterDamage=Math.max(1,Math.round(r.d||0));t._edStance.turns=0;triggerPassives(t,'on_counter_success',{target:a,amount:r.d||0});
    }
    if(t._edStance&&t._edStance.name==='rebound'&&!t._edCounter){t._edCounter={turns:1,power:.55};t._edCounterTarget=a}
   }
   if(a&&a.side==='e'&&a._edAttackLock>0){r.d=Math.max(0,Math.round(r.d*.72));a._edAttackLock--}
  if(t&&t.isP&&a&&a.side!==t.side&&t._edMisdirect){r.d=Math.max(0,Math.round(r.d*.72));t._edMisdirect=0}
  if(t&&t.isP&&a&&a.side!==t.side&&t._edBreathGuard){r.d=Math.max(0,Math.round(r.d*.72));t._edBreathGuard=0}
  if(t&&t.isP&&t._edDuelReadTarget===a){r.d=Math.round(r.d*.72);t._edDuelReadTarget=null}
  if(a&&a.side==='e'&&a._edCritDenied){r.d=Math.round(r.d*.78);a._edCritDenied=0}
  if(!a||!a.isP||!spec)return r;
  if(a._edNextHolyPower&&el==='holy'){r.d=Math.round(r.d*(1+a._edNextHolyPower));a._edNextHolyPower=0}
  if(a._edNextPower){r.d=Math.round(r.d*(1+a._edNextPower));a._edNextPower=0}
  if(a._edRhythmCharge&&spec&&spec.pow>0){r.d=Math.round(r.d*1.18);a._edRhythmCharge=0;popup(a,'RİTİM +%18','#caa8f4',15)}
  if(a._edNextDarkPierce&&spec&&spec._eldoria&&spec._eldoria.family==='shadow'){r.d=Math.round(r.d*(1+a._edNextDarkPierce));a._edNextDarkPierce=0}
  if(a._edNextElementPierce&&el!=='phys'){r.d=Math.round(r.d*(1+a._edNextElementPierce));a._edNextElementPierce=0}
  if(a._edNextDarkPower&&(el==='dark'||el==='void'||spec._eldoria&&spec._eldoria.family==='shadow')){r.d=Math.round(r.d*(1+a._edNextDarkPower));a._edNextDarkPower=0}
  if(a._edNextSpearPierce&&spec._eldoria&&spec._eldoria.cls==='lancer'){r.d=Math.round(r.d*(1+a._edNextSpearPierce));a._edNextSpearPierce=0}
  if(a._edCounterPierce){r.d=Math.round(r.d*(1+a._edCounterPierce));a._edCounterPierce=0}
  if(a._edStormScale&&el==='thun'){r.d=Math.round(r.d*(1+Math.min(.28,a._edStormScale*.06)));a._edStormScale=0}
  if(t&&a&&a.isP&&t._edElementVulnerability&&el!=='phys')r.d=Math.round(r.d*(1+t._edElementVulnerability));
  if(a._edEarthPower&&spec._eldoria&&spec._eldoria.family==='earth'){r.d=Math.round(r.d*1.18);a._edEarthPower=0}
  if(a._edFormationBonus&&spec.tgt==='all'){r.d=Math.round(r.d*1.2);a._edFormationBonus=0}
  if(a._edLaneControl&&spec.tgt==='all'){r.d=Math.round(r.d*1.18);a._edLaneControl=0}
  if(a._edPainPower>=3){r.d=Math.round(r.d*1.15);a._edPainPower=0}
  if(a._edChainFocus>=3&&spec.tgt==='one'){r.d=Math.round(r.d*1.18);a._edChainFocus=0}
  if(a._edExecutionCritTarget===t){r.d=Math.round(r.d*1.25);a._edExecutionCritTarget=null}
  if(a._edInterruptFocusTarget===t){r.d=Math.round(r.d*1.22);a._edInterruptFocusTarget=null}
  if(a._edAssassinTarget===t){r.d=Math.round(r.d*(1+.08*(a._edAssassinFocus||1)));a._edAssassinTarget=null;a._edAssassinFocus=0}
  if(a._edWristCritTarget===t){r.d=Math.round(r.d*1.22);a._edWristCritTarget=null}
  if(a._edPinCritTarget===t){r.d=Math.round(r.d*1.22);a._edPinCritTarget=null}
  if(a._edAimPreserve&&spec.cls==='ranger'&&spec.tgt==='one'){r.d=Math.round(r.d*1.2);a._edAimPreserve=0}
  if(a._edBleedExtend&&t&&t.st&&t.st.bleed){t.st.bleed=Math.min(8,t.st.bleed+1);a._edBleedExtend=0}
  if(a._edFeint&&spec&&spec.pow>0&&el==='phys'){r.d=Math.round(r.d*1.2);a._edFeint=0;popup(a,'AÇI AVANTAJI +%20','#c9d9ef',15)}
  if(a._edNextPhysicalStun&&el==='phys'){if(Math.random()<a._edNextPhysicalStun)applySt(t,{st:[['stun',1,1]]},a);a._edNextPhysicalStun=0}
  if(a._edDrumMark&&spec.pow>0&&t){t._edFields=t._edFields||{};t._edFields.static_circuit={key:'static_circuit',family:'storm',turns:2,stacks:1,owner:a};a._edDrumMark=0}
  if(t&&t.isP&&a&&a.side!==t.side&&t._edStoneBody){r.d=Math.round(r.d*(1-t._edStoneBody));t._edStoneBody=0}
  if(t&&t.isP&&a&&a.side!==t.side&&r.d>=t.maxHp*.25)triggerPassiveOnce(a&&a.isP?a:t,'on_ally_critical',{target:t,amount:r.d})
  if(a&&a.isP&&t&&t.st){if(t.st.stun)triggerPassives(a,'on_stun_hit',{target:t,skill:spec});if(t.st.bleed)triggerPassives(a,'on_bleed_hit',{target:t,skill:spec});if(t._edFields&&t._edFields.void_brand)triggerPassives(a,'on_void_hit',{target:t,skill:spec});if(t.st.haste)triggerPassives(a,'on_haste_hit',{target:t,skill:spec});if(t.st.slow&&el==='thun')triggerPassives(a,'on_slow_lightning',{target:t,skill:spec});if(t.st.slow&&spec&&spec._eldoria&&spec._eldoria.family==='storm')triggerPassives(a,'on_slow_storm',{target:t,skill:spec})}
  if(r.crit&&t&&t._edFields&&Object.keys(t._edFields).some(k=>t._edFields[k]))triggerPassives(a,'on_mark_crit',{target:t,skill:spec});
  if(a&&a.isP&&t&&t._edFields&&t._edFields.sin_brand)triggerPassiveOnce(a,'on_cursed_hit',{target:t,skill:spec});
  if(a._edPierceNext){r.d=Math.round(r.d*(1+a._edPierceNext));a._edPierceNext=0}
  if(a._edMomentum){r.d=Math.round(r.d*1.1);a._edMomentum--}
  if(a._edExecuteReady&&t.hp/t.maxHp<.5){r.d=Math.round(r.d*1.2);a._edExecuteReady=0}
  if(a._edThunderCharges&&el==='thun'){r.d=Math.round(r.d*1.15);a._edThunderCharges--}
  if(a._edStance&&a._edStance.name==='claw'&&el==='phys')r.d=Math.round(r.d*1.12);
  return r;
 };
 let ED_ACTOR=null,ED_SPEC=null;
 const oldApplySt=applySt;
 applySt=function(t,spec,src){
  if(!t||!spec||!spec.st)return oldApplySt.apply(this,arguments);
  const before=Object.assign({},t.st||{}),source=src||ED_ACTOR;
  let applied=spec;
  if(source&&source.isP&&source._edSlowExtend&&spec.st.some(x=>x[0]==='slow')){
   applied=Object.assign({},applied,{st:(applied.st||[]).map(x=>x[0]==='slow'?[x[0],x[1],(x[2]||1)+1]:x)});
   source._edSlowExtend=0;
  }
  if(t._edStunResistTurns>0&&source&&source.side!==t.side&&spec.st.some(x=>x[0]==='stun')){
   applied=Object.assign({},applied,{st:(applied.st||[]).filter(x=>x[0]!=='stun')});
   t._edStunResistTurns--;
   if(!applied.st.length){popup(t,'SERSEMLETME DİRENCİ','#a8d7f0',13);return}
  }
  if(t._edCompanionSenses>0){const filtered=applied.st.filter(x=>!['blind','slow'].includes(x[0]));if(!filtered.length)return;applied=Object.assign({},applied,{st:filtered})}
  const result=oldApplySt.apply(this,[t,applied,src]);
  if(source&&source.isP){
   const fresh=(applied.st||[]).filter(x=>!before[x[0]]&&t.st&&t.st[x[0]]);
   for(const x of fresh){
    if(x[0]==='stun'){
     triggerPassiveOnce(source,'on_stun_apply',{target:t,skill:ED_SPEC});
     if(t.boss)triggerPassives(source,'on_boss_stun',{target:t,skill:ED_SPEC});
     if(ED_SPEC&&(ED_SPEC.el==='earth'||ED_SPEC._eldoria&&ED_SPEC._eldoria.family==='earth'))triggerPassiveOnce(source,'on_earth_stun',{target:t,skill:ED_SPEC});
    }
    if(x[0]==='slow'&&t.st&&t.st.poison)triggerPassives(source,'on_control_poison',{target:t,skill:ED_SPEC});
    if(x[0]==='freeze'&&source._edFields&&source._edFields.rime_lattice)triggerPassives(source,'on_shatter',{target:t,skill:ED_SPEC});
   }
   const beforeBad=Object.keys(before).filter(k=>BADST.includes(k)&&before[k]).length,afterBad=Object.keys(t.st||{}).filter(k=>BADST.includes(k)&&t.st[k]).length;
   if(beforeBad<2&&afterBad>=2)triggerPassiveOnce(source,'on_dual_status',{target:t,skill:ED_SPEC});
   if(t.st&&t.st.slow&&t.st.poison)triggerPassives(source,'on_control_poison',{target:t,skill:ED_SPEC});
  }
  return result;
 };
 const oldAddBuff=addBuff;
 addBuff=function(t,k,d){
  const result=oldAddBuff.apply(this,arguments);
  if(t&&t._edFields&&k){
   const owners=new Set(Object.values(t._edFields).filter(f=>f&&f.owner&&f.owner.isP).map(f=>f.owner));
   for(const owner of owners)triggerPassiveOnce(owner,'on_mark_buff',{target:t,buff:k});
  }
  if(ED_ACTOR&&ED_ACTOR.isP&&k==='haste')triggerPassives(ED_ACTOR,'on_haste_apply',{target:t});
  return result;
 };
 const oldHealUnit=healUnit;healUnit=async function(target,amount){
  const before=target.hp,trap=target._edHealTrap,missing=target.maxHp-target.hp;let value=amount;
  if(target._edHealBlocked>0){value*=.5;target._edHealBlocked--}
  if(target._edShieldHealOwner&&target._edShieldHealBonus){value*=1+target._edShieldHealBonus;target._edShieldHealOwner=null;target._edShieldHealBonus=0}
  if(ED_ACTOR&&ED_ACTOR.isP&&ED_ACTOR._edPainHealBonus){value*=1+ED_ACTOR._edPainHealBonus;ED_ACTOR._edPainHealBonus=0}
  if(ED_ACTOR&&ED_ACTOR.isP&&ED_ACTOR._edNextHealBonus){value*=1+ED_ACTOR._edNextHealBonus;ED_ACTOR._edNextHealBonus=0}
  if(trap&&trap.turns>0){value*=.5;delete target._edHealTrap;applySt(target,{st:[['poison',.35,2]]},trap.owner);popup(target,'ŞİŞE TUZAĞI','#8acb77',14)}
  const result=await oldHealUnit.apply(this,[target,value]);if(ED_ACTOR&&ED_ACTOR.isP&&target.hp>before){triggerPassiveOnce(ED_ACTOR,'on_heal',{target,overheal:amount>missing});if(amount>missing)triggerPassiveOnce(ED_ACTOR,'on_overheal',{target,amount,excess:amount-missing});if(target.hp/target.maxHp<.36)triggerPassiveOnce(ED_ACTOR,'on_low_health_heal',{target});if(target._edForesight)triggerPassiveOnce(ED_ACTOR,'on_foresight_heal',{target})}return result};
 const oldDoSpec=doSpec;
 doSpec=async function(u,spec,label,picked){
  if(spec&&spec._edCostRestore){spec.cost=spec._edCostRestore.cost;spec.cd=spec._edCostRestore.cd;delete spec._edCostRestore}
  const priorActor=ED_ACTOR,priorSpec=ED_SPEC,priorEvents=u&&u._edActionEvents;ED_ACTOR=u;if(u)u._edActionEvents=new Set();u._edHadAction=1;
  if(u&&u.isP&&u.cls==='warrior'&&spec&&spec.cost>0)triggerPassives(u,'on_rage_spend',{skill:spec,target:picked});
  const ed=spec&&spec._eldoria,targets=u&&u.isP&&ed?targetsOf(u,spec,picked).filter(Boolean):[];
  const personalFinisher=ed&&ed.kind==='finisher'&&['martyr_vow','blood_oath','monk_counter','blood_guard'].includes(ed.consume);
  let actionSpec=Object.assign({},spec);
  if(personalFinisher){actionSpec.pow=0;actionSpec.heal=0}
  if(ed&&ed.extra&&ed.extra.op==='cleric_take_wounds'){actionSpec.cure=0;actionSpec.buff=[]}
  if(ed&&ed.family==='shadow'&&u._edShadowDiscount){actionSpec.cost=Math.max(0,(actionSpec.cost||0)-u._edShadowDiscount);u._edShadowDiscount=0}
  if(ed&&(ed.family==='storm'||spec.el==='thun')&&u._edStormDiscount){actionSpec.cost=Math.max(0,(actionSpec.cost||0)-u._edStormDiscount);u._edStormDiscount=0}
  ED_SPEC=actionSpec;
  const before=targets.map(t=>({t,alive:t.alive,hp:t.hp,st:Object.assign({},t.st||{}),fields:Object.assign({},t._edFields||{})}));
  const args=Array.from(arguments);args[1]=actionSpec;
  const res=await oldDoSpec.apply(this,args);
  if(u&&u.isP&&u._edAlphaSpread&&spec&&spec.pow>0&&!spec._edEchoCopy&&spec.tgt!=='all'){
   const hitTargets=targets.length?targets:(Array.isArray(picked)?picked:[picked]).filter(Boolean);
   const origin=hitTargets[0];
   if(origin){
    const jump=(G.bt.foes||[]).filter(x=>x&&x.alive&&!hitTargets.includes(x)).sort((a,b)=>Math.hypot(a.x-origin.x,a.y-origin.y)-Math.hypot(b.x-origin.x,b.y-origin.y))[0];
    if(jump)await oldDealRaw.apply(this,[jump,Math.max(1,Math.round(u.atk*.3)),'#d5b4e8','Alfa Sıçraması']);
   }
   u._edAlphaSpread=0;
  }
  if(u&&u.isP&&ed){
   const combo=await applyMechanic(u,spec,targets);
   const killed=before.some(x=>x.alive&&x.t.side==='e'&&!x.t.alive);
   for(const x of before){if(x.t.hp<x.hp)triggerPassives(u,'on_hit',{target:x.t,skill:spec,before:x});if(x.alive&&!x.t.alive){triggerPassives(u,'on_kill',{target:x.t,skill:spec,before:x});if(x.st.burn)triggerPassives(u,'on_burn_kill',{target:x.t,skill:spec,before:x});if(x.st.poison)triggerPassives(u,'on_poison_kill',{target:x.t,skill:spec,before:x});if(x.st.bleed)triggerPassives(u,'on_bleed_kill',{target:x.t,skill:spec,before:x});if(x.fields.prey_mark||x.fields.deadeye_mark)triggerPassives(u,'on_mark_kill',{target:x.t,skill:spec,before:x})}}
   if(killed){if(ed.kind==='finisher'&&['chain','lance_chain','storm_harvest','conduit_chain'].includes(ed.finisher))triggerPassives(u,'on_chain_kill',{targets:before.map(x=>x.t),skill:spec});if(spec.drain)triggerPassives(u,'on_leech_kill',{targets:before.map(x=>x.t),skill:spec});if(u._edTotemTurns>0)triggerPassives(u,'on_totem_kill',{targets:before.map(x=>x.t),skill:spec})}
   if(spec.st&&spec.st.length){triggerPassives(u,'on_status',{targets,skill:spec});for(const x of targets){const old=before.find(b=>b.t===x),oldBad=old?Object.keys(old.st).filter(k=>BADST.includes(k)&&old.st[k]).length:0,newBad=Object.keys(x.st||{}).filter(k=>BADST.includes(k)&&x.st[k]).length;if(newBad>=2&&oldBad<2)triggerPassives(u,'on_dual_debuff',{target:x,skill:spec});if(x._edFields&&x._edFields.templar_aegis)triggerPassives(u,'on_aegis_debuff',{target:x,skill:spec});if(x._edFields&&x._edFields.duel_mark)triggerPassives(u,'on_duel_attacked',{target:x,skill:spec});if(x.st&&x.st.stun&&x.boss)triggerPassives(u,'on_boss_stun',{target:x,skill:spec});if(x.st&&x.st.poison&&spec.st.some(a=>a[0]==='slow'||a[0]==='stun'))triggerPassives(u,'on_control_poison',{target:x,skill:spec})}}
   if(u._edEchoNext&&spec.pow>0&&!spec._edEchoCopy){
    if(u._edEchoCharges>0){u._edEchoCharges--;if(!u._edEchoCharges)u._edEchoNext=0}else u._edEchoNext=0;
    const echo=Object.assign({},spec,{_edEchoCopy:1,_eldoria:null,pow:spec.pow*.35,st:null,buff:null,cost:0});
    await oldDoSpec.apply(this,[u,echo,spec.n+' · Yankı',picked]);
    triggerPassives(u,'on_echo',{target:targets[0],skill:spec});
   }
   if(spec.drain)triggerPassives(u,'on_lifesteal',{target:targets[0],skill:spec});
   if(spec.buff)triggerPassives(u,'on_team_support',{target:targets[0],skill:spec});
   for(const x of targets){const old=before.find(b=>b.t===x);if(!old||!x.alive)continue;if(!old.fields.spear_line&&x._edFields&&x._edFields.spear_line&&!x._edLineEntryHit){x._edLineEntryHit=1;triggerPassives(u,'on_line_entry',{target:x,skill:spec})}if(x._edFields&&x._edFields.sin_brand)triggerPassives(u,'on_cursed_hit',{target:x,skill:spec});if(x._edFields&&x._edFields.monk_pressure&&u._edPressureElement!==spec.el){u._edPressureElement=spec.el;triggerPassives(u,'on_pressure_element',{target:x,skill:spec})}}
   const firstFoe=(G.bt.foes||[]).find(t=>t.alive);if(firstFoe&&targets.includes(firstFoe)&&before.some(x=>x.t===firstFoe&&x.t.hp<x.hp))triggerPassives(u,'on_front_hit',{target:firstFoe,skill:spec});
  }
  ED_ACTOR=priorActor;ED_SPEC=priorSpec;if(u)u._edActionEvents=priorEvents;return res;
 };
 // Rebuild player skills and progression.
 classSkills=function(p){return p&&SK[p.cls]?SK[p.cls]:[]};
 heroSkills=function(p){if(!p||!SK[p.cls])return[];const out=[];for(const id of p.load||[]){const s=SKX[id];if(s&&p.sk[id]&&s.cls===p.cls&&s.lv<=p.lvl)out.push(Object.assign({},s,{rank:Math.max(1,Math.min(5,p.sk[id]||1))}))}return out};
 talPv=function(p,pv){if(!p||!SK[p.cls])return;pv._eldoriaCodex={class:p.cls,passives:T9[p.cls][0].nodes.filter(n=>n.kind==='pas'&&p.tal[n.id]).map(n=>n._eldoriaPassive)}};
 function verifyCatalog(){
  const names=new Set(),descs=new Set(),profiles=new Set(),passives=new Set();let active=0,passive=0,duplicates=[];
  for(const cls of CLASSES)for(const b of ELDORIA_SKILL_CATALOG[cls].branches){
   for(const raw of b.skills){active++;const s=SKX['ed_'+cls+'_'+b.id+'_a'+b.skills.indexOf(raw)];const profile=JSON.stringify({cls,branch:b.id,n:s.n,d:s.d,tgt:s.tgt,el:s.el,pow:s.pow,st:s.st,buff:s.buff,ed:s._eldoria});if(names.has(s.n)||descs.has(s.d)||profiles.has(profile))duplicates.push(s.id);names.add(s.n);descs.add(s.d);profiles.add(profile)}
   for(const raw of b.passives){passive++;const id='ed_'+cls+'_'+b.id+'_p'+b.passives.indexOf(raw),n=NODE_INDEX[id],profile=JSON.stringify({cls,n:n.n,d:n.d,trigger:n.passive.trigger,effect:n.passive.effect});if(names.has(n.n)||descs.has(n.d)||passives.has(profile))duplicates.push(id);names.add(n.n);descs.add(n.d);passives.add(profile)}
  }
  return{active,passive,uniqueNames:names.size,uniqueDescriptions:descs.size,uniqueProfiles:profiles.size+passives.size,duplicates};
 }
 const QA=verifyCatalog();
 if(QA.duplicates.length)console.error('[Eldoria Codex] Duplicate talent records',QA.duplicates);
 console.info('[Eldoria Codex] Bespoke talents loaded',COUNTS,'QA',QA);
 if(typeof window!=='undefined')window.EldoriaCodex={counts:COUNTS,qa:QA,tree:T9,skills:SK};
 const link=document.createElement('link');link.rel='stylesheet';link.href='css/eldoria_codex.css';document.head.appendChild(link);
 if(typeof classQuestHTML==='function')classQuestHTML=function(){return''};
 if(typeof trainerHTML==='function')trainerHTML=function(){return'<div class="qcard"><h6>Ustalık Mührü</h6><p>Yetenekler sınıfına ait tek haritada bulunur. Mühürler birbirine bağlandıkça yeni savaş yolları açılır.</p></div>'};
 if(G&&G.p&&SK[G.p.cls]){ensure(G.p);updatePassiveSnapshot(G.p)}
})();

/* =======================================================================
   MODULE: js/features/skills/warrior-hold-to-learn-ui.js
   ======================================================================= */
/* Eldoria — Warrior skill book + hold-to-learn interaction.
   Keeps the Codex skill data/combo engine intact; warrior-only presentation. */
(function(){
 'use strict';
 if(typeof G==='undefined'||typeof renderSkills!=='function'||typeof ELDORIA_SKILL_CATALOG==='undefined'||!ELDORIA_SKILL_CATALOG.warrior)return;
 const escW=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const nodes=()=>T9&&T9.warrior&&T9.warrior[0]?T9.warrior[0].nodes:[];
 const branches=ELDORIA_SKILL_CATALOG.warrior.branches;
 const openBranches=new Set();
 let searchTerm='';
 const triggerNames={
  on_fracture_hit:'Zırhı kırılmış hedefe ilk kez vurduğunda',on_block:'Bir saldırıyı blokladığında',on_combo:'Bir yetenek kombosu tamamladığında',
  on_low_health:'Canın yarının altına düştüğünde',on_rage_spend:'Öfke harcadığında',on_kill:'Bir düşmanı öldürdüğünde',
  on_intercept:'Bir müttefik yerine hasar üstlendiğinde',on_shield_break:'Kalkanın kırıldığında',on_ally_critical:'Bir müttefik ölümcül darbe aldığında',
  on_duel_attacked:'Düello işaretli hedef sana saldırdığında',on_three_skills_same_target:'Aynı hedefe üç farklı yetenekle vurduğunda',
  on_duel_kill:'Düello işaretli hedefi öldürdüğünde',on_cross_branch:'Başka bir uzmanlık dalından yetenek kullandığında',
  on_team_support:'Takımına destek yeteneği uyguladığında',on_ally_heal:'Bir müttefiki iyileştirdiğinde',
  on_low_target_mark:'Canı azalmış hedefi ilk kez işaretlediğinde',on_failed_execute:'İnfaz eşiği sağlanamadığında',
  on_execute_kill:'İnfazla bir düşmanı öldürdüğünde'
 };
 const normalizeSearch=s=>String(s||'').toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');
 const fieldNames={fracture:'Zırh çatlağı',rage_brand:'Kızıl öfke izi',bastion:'Siper mührü',duel_mark:'Düello işareti',war_banner:'Savaş sancağı',sentence:'Hüküm damgası',sentence_mark:'Hüküm damgası'};
 const producerFor=key=>{for(const branch of branches){const skill=branch.skills.find(x=>((x.extra&&x.extra.mark)||(x.kind==='field'&&branch.field))===key);if(skill)return{skill,branch}}return null};
 const targetNames={one:'Tek hedef',all:'Tüm düşmanlar',self:'Kendin',ally:'Tek müttefik',allies:'Tüm takım',dead:'Düşmüş müttefik'};
 function icon(s){
  try{if(s&&typeof skillIcon==='function'&&typeof icoHTML==='function')return icoHTML(skillIcon(s,CLS.warrior.style),42)}catch(_){}
  return '<span class="wsk-fallback">⚔</span>';
 }
 function activeStats(s){
  const out=[];
  if(s.pow)out.push('Vuruş gücü <b>%'+Math.round(s.pow*100)+(s.hits>1?' · '+s.hits+' vuruş':'')+'</b>');
  else out.push('<b>Duruş / hazırlık yeteneği</b>');
  out.push('Hedef <b>'+(targetNames[s.tgt]||'Özel')+'</b>');
  out.push('Bedel <b>'+s.cost+' Öfke</b>');
  if(s.pierce)out.push('Zırh delme <b>%'+Math.round(s.pierce*100)+'</b>');
  if(s.st&&s.st.length)out.push('Durum <b>'+s.st.map(x=>(ST[x[0]]&&ST[x[0]].n||x[0])+' · %'+Math.round(x[1]*100)+' · '+x[2]+' tur').join(' / ')+'</b>');
  if(s.buff&&s.buff.length)out.push('Duruş etkisi <b>'+s.buff.map(x=>(ST[x[0]]&&ST[x[0]].n||x[0])+' · '+x[1]+' tur').join(' / ')+'</b>');
  return out.map(x=>'<div class="wsk-stat">'+x+'</div>').join('');
 }
 function combo(s){
  const e=s._eldoria||{};
  if(e.key){
   const triggered=branches.flatMap(b=>b.skills.filter(x=>x.extra&&x.extra.consume===e.key).map(x=>x.n));
   const personal=e.kind==='resource'||['rage_brand','martyr_vow','monk_counter','blood_guard','blood_oath'].includes(e.key);
   const turns=(e.extra&&e.extra.turns)||3;
   return '<div class="wsk-combo prep"><b>UYGULADIĞI ETKİ</b><span><strong>'+escW(fieldNames[e.key]||e.key)+'</strong> · '+(personal?'Kendi üzerinde '+turns+' tur biriktirir.':'Hedef üzerinde '+turns+' tur kalır.')+'</span>'+(triggered.length?'<div class="wsk-triggered"><b>TETİKLENEN YETENEKLER</b><div class="wsk-triggered-list">'+triggered.map(x=>'<span>'+escW(x)+'</span>').join('')+'</div></div>':'')+'</div>';
  }
  if(e.kind==='finisher'){
   const producer=producerFor(e.consume),name=fieldNames[e.consume]||e.consume||'Hazırlanan etki';
   const prep=producer?producer.skill.n+' · '+producer.branch.n:'Üretici yetenek katalogda tanımlı değil.';
   return '<div class="wsk-combo finish"><b>TÜKETTİĞİ ETKİ</b><span><strong>'+escW(name)+'</strong> yükünü tüketir ve özel reaksiyon oluşturur.</span>'+(producer?'<div class="wsk-triggered"><b>ETKİYİ UYGULAYAN YETENEK</b><div class="wsk-triggered-list"><span>'+escW(prep)+'</span></div></div>':'')+'</div>';
  }
  if(e.extra&&e.extra.op)return '<div class="wsk-combo special"><b>ÖZEL MEKANİK</b><span>Bu yetenek kendi savaş kuralını ve tetikleyicisini kullanır.</span></div>';
  return '';
 }
 function searchMatches(n,branch){
  if(!searchTerm.trim())return true;
  const s=n.act?SKX[n.act]:null,e=s&&s._eldoria||{},producer=e.consume&&producerFor(e.consume),finishers=e.key?branches.flatMap(b=>b.skills.filter(x=>x.extra&&x.extra.consume===e.key).map(x=>x.n)):[];
  const parts=[n.n,n.d,branch.n,branch.d,fieldNames[e.key],fieldNames[e.consume],e.key,e.consume,producer&&producer.skill.n,producer&&producer.branch.n,finishers.join(' ')];
  if(n.passive)parts.push(triggerNames[n.passive.trigger],n.passive.trigger,n.passive.effect,n.passive.desc);
  if(s)parts.push(s._eldoria.kind,s._eldoria.finisher,s._eldoria.extra&&JSON.stringify(s._eldoria.extra));
  return normalizeSearch(parts.filter(Boolean).join(' ')).includes(normalizeSearch(searchTerm.trim()));
 }
 function card(n,branch,kind,p){
  const rank=(p.tal||{})[n.id]||0,ready=!!rank,s=n.act?SKX[n.act]:null;
  const equipped=!!(s&&p.load.includes(s.id));
  const title=escW(n.n),desc=escW(n.d||'');
  let h='<article class="wsk-card '+(kind==='active'?'active':'passive')+(ready?' learned':' locked')+(equipped?' equipped':'')+'">';
  h+='<div class="wsk-cardhead"><div class="wsk-art">'+(s?icon(s):'<span class="wsk-fallback">✧</span>')+'</div><div class="wsk-cardtitle"><small>'+(kind==='active'?'AKTİF YETENEK':'PASİF USTALIK')+' · '+escW(branch.n)+'</small><h4>'+title+'</h4><span>Gereken seviye '+n.lv+'</span></div><b class="wsk-state">'+(equipped?'KUŞANILDI':ready?'ÖĞRENİLDİ':'KİLİTLİ')+'</b></div>';
  h+='<p class="wsk-desc">'+desc+'</p>';
  if(s)h+='<div class="wsk-stats">'+activeStats(s)+'</div>'+combo(s);
  else h+='<div class="wsk-combo passive"><b>TETİKLEYİCİ</b><span>'+(n.passive?escW(triggerNames[n.passive.trigger]||'Savaş koşulu gerçekleştiğinde'):'Pasif etki')+'</span></div><div class="wsk-combo passive"><b>USTALIK ETKİSİ</b><span>'+desc+'</span></div>';
  h+='<footer class="wsk-foot">';
  if(ready&&s)h+='<button class="wsk-action '+(equipped?'remove':'equip')+'" data-act="ed-equip:'+s.id+'">'+(equipped?'KUŞANMAYI BIRAK':'KUŞAN')+'</button>';
  else if(!ready)h+='<button class="wsk-action tree" data-act="wskill-tree:'+n.id+'">AĞAÇTA GÖRÜNTÜLE</button>';
  else h+='<span class="wsk-passive-owned">PASİF ETKİN</span>';
  h+='</footer></article>';return h;
 }
 function warriorBook(p){
  if(typeof t9Ensure==='function')t9Ensure(p);
  const all=nodes(),filtered=all.filter(n=>searchMatches(n,branches[n.branch]));
  let h='<div class="wsk-shell"><header class="wsk-overview"><div class="wsk-banner-mark">⚔</div><div class="wsk-banner-copy"><small>ELDORIA  /  SAVAŞÇI SINIFI</small><h2>Savaş Sanatları</h2><p>Uzmanlığını seç, tekniklerini öğren ve savaş düzenini kendi oyun tarzına göre kur.</p></div><label class="wsk-search"><span>⌕</span><input id="wskSkillSearch" type="search" value="'+escW(searchTerm)+'" placeholder="Yetenek, iz veya tetikleyici ara…" autocomplete="off"><button type="button" data-wsk-clear aria-label="Aramayı temizle" title="Aramayı temizle">×</button></label></header>';
  h+='<section class="wsk-loadout"><div class="wsk-loadout-head"><div><small>SAVAŞ DÜZENİ</small><b>Kuşanılan Teknikler</b></div><span>'+p.load.length+' / '+loadSlots(p)+' DOLU</span></div><div class="wsk-slots">';
  for(let i=0;i<loadSlots(p);i++){const id=p.load[i],s=id&&SKX[id];h+='<div class="wsk-slot '+(s?'filled':'empty')+'"><div class="wsk-slot-key">'+(i+1)+'</div><div class="wsk-slot-info">'+(s?'<b>'+escW(s.n)+'</b><span>'+s.cost+' Öfke</span>':'<b>Boş teknik yuvası</b><span>Henüz teknik atanmadı</span>')+'</div><span class="wsk-slot-state">'+(s?'KUŞANILDI':'BOŞ')+'</span></div>'}
  h+='</div></section><div class="wsk-legend"><span><i class="a"></i> Aktif yetenek</span><span><i class="p"></i> Pasif ustalık</span><span><i class="l"></i> Öğrenildi</span><span><i class="k"></i> Henüz açılmadı</span></div>';
  for(let bi=0;bi<branches.length;bi++){
   const b=branches[bi],bn=filtered.filter(n=>n.branch===bi),isOpen=openBranches.has(bi)||!!searchTerm.trim(),learnedBranch=bn.filter(n=>(p.tal||{})[n.id]>0).length;
   if(searchTerm.trim()&&!bn.length)continue;
   h+='<section class="wsk-branch '+(isOpen?'expanded':'collapsed')+'"><button class="wsk-branch-toggle" type="button" data-wsk-branch="'+bi+'" aria-expanded="'+(isOpen?'true':'false')+'"><span class="wsk-branch-index">'+String(bi+1).padStart(2,'0')+'</span><span class="wsk-branch-copy"><b>'+escW(b.n)+'</b><small>'+escW(b.d)+'</small></span><span class="wsk-branch-meta"><b>'+learnedBranch+'/'+bn.length+'</b><small>öğrenildi</small></span><span class="wsk-branch-chevron">'+(isOpen?'−':'+')+'</span></button>';
   if(isOpen){h+='<div class="wsk-grid">';for(const n of bn)h+=card(n,b,n.kind==='act'?'active':'passive',p);h+='</div>'}
   h+='</section>';
  }
  if(searchTerm.trim()&&!filtered.length)h+='<div class="wsk-no-results">“'+escW(searchTerm)+'” için yetenek bulunamadı. Yetenek adı, açıklama, tetikleyici veya tüketilen izi arayabilirsin.</div>';
  h+='<p class="wsk-bottom-note">Arama; yetenek adlarını, açıklamaları, uzmanlıkları, tetikleyicileri ve üretilen/tüketilen savaş izlerini tarar. Kilitli yetenekleri ağaçta açabilirsin.</p></div>';
  return h;
 }
 const previousRender=renderSkills;
 renderSkills=function(){
  if(G.p&&G.p.cls==='warrior'&&G.skTab!=='tal'){
   const p=G.p,free=talPts(p)-talSpent(p),body=$('skBody'),saved=G._wsbScroll||{};
   const tabs='<div class="tabs wsk-tabs"><button type="button" class="tab on" data-act="sktab:sk">Yetenekler</button><button type="button" class="tab" data-act="sktab:tal">Yetenek Ağacı'+(free>0?' <b class="gold">('+free+')</b>':'')+'</button></div>';
   body.innerHTML=tabs+skBookHTML();
   const shell=body.querySelector('.wsb-shell'),left=body.querySelector('.wsb-left');
   if(shell&&saved.shell!=null)shell.scrollTop=saved.shell;
   if(left&&saved.left!=null)left.scrollTop=saved.left;
   return;
  }
  previousRender.apply(this,arguments);
 };
 const previousAct=act;
 act=function(a){
  const s=String(a||'');
  if(s.startsWith('wskill-tree:')){
   const id=s.slice(12),node=nodes().find(n=>n.id===id);if(node){G.skTab='tal';G.edPinned=null;G.edBranchFocus=node.branch;G.edDismissHover=null;renderSkills()}return;
  }
  return previousAct.apply(this,arguments);
 };
 let hold=null;
 const skillBody=$('skBody');
 if(skillBody&&!skillBody._wskAccordionBound){skillBody._wskAccordionBound=true;
  skillBody.addEventListener('click',e=>{
   const clear=e.target.closest('[data-wsk-clear]');if(clear){e.preventDefault();searchTerm='';renderSkills();const input=$('wskSkillSearch');if(input)input.focus();return}
   const branchToggle=e.target.closest('[data-wsk-branch]');
   if(branchToggle){e.preventDefault();e.stopPropagation();const i=Number(branchToggle.dataset.wskBranch);if(openBranches.has(i))openBranches.delete(i);else openBranches.add(i);renderSkills();return}
   const skillPick=e.target.closest('[data-wsb-skill]');
   if(skillPick){e.preventDefault();e.stopPropagation();const body=$('skBody'),left=body&&body.querySelector('.wsb-left'),shell=body&&body.querySelector('.wsb-shell');G._wsbScroll={left:left?left.scrollTop:0,shell:shell?shell.scrollTop:0};G.skSel=skillPick.dataset.wsbSkill;renderSkills();return}
   const filterPick=e.target.closest('[data-wsb-filter]');
   if(filterPick){e.preventDefault();e.stopPropagation();const body=$('skBody'),left=body&&body.querySelector('.wsb-left'),shell=body&&body.querySelector('.wsb-shell');G._wsbScroll={left:left?left.scrollTop:0,shell:shell?shell.scrollTop:0};G.skF=filterPick.dataset.wsbFilter;renderSkills();return}
  });
  skillBody.addEventListener('input',e=>{
   if(!e.target||e.target.id!=='wskSkillSearch')return;
   searchTerm=e.target.value;const pos=e.target.selectionStart;renderSkills();const next=$('wskSkillSearch');if(next){next.focus();try{next.setSelectionRange(pos,pos)}catch(_){}}
  });
 }
 function clearHold(){
  if(!hold)return;
  if(hold.raf)cancelAnimationFrame(hold.raf);
  if(hold.node&&hold.node.isConnected){hold.node.classList.remove('wp-holding');hold.node.style.removeProperty('--wp-progress')}
  hold=null;
 }
 document.addEventListener('pointerup',e=>{
  if(!hold||e.pointerId!==hold.pointerId)return;
  clearHold();
 },true);
 document.addEventListener('pointercancel',e=>{if(hold&&e.pointerId===hold.pointerId)clearHold()},true);
 document.addEventListener('pointermove',e=>{
  if(!hold||e.pointerId!==hold.pointerId||hold.done)return;
  if(Math.hypot(e.clientX-hold.x,e.clientY-hold.y)>7)clearHold();
 },true);
 function holdActionForNode(node){
  const p=G.p,id=node&&node.dataset&&node.dataset.node,n=id&&typeof NODE_INDEX!=='undefined'&&NODE_INDEX[id];
  if(!p||!n||p.cls!=='warrior')return null;
  if((p.tal||{})[id]>0&&n.act){
   const skill=SKX[n.act],rank=Math.max(1,p.sk&&p.sk[n.act]||1),state=p.skm&&p.skm[n.act]||{},required=typeof warriorRankLevel==='function'?warriorRankLevel(skill,rank):(skill.lv+rank*2),free=(typeof talPts==='function'&&typeof talSpent==='function')?(talPts(p)-talSpent(p)):0;
   if(!state.pendingRank&&rank<15&&p.lvl>=required&&free>0)return 'ed-rank:'+n.act;
  }
  if(typeof canLearn==='function'&&canLearn(p,n)==='ok'&&!(p.tal||{})[id])return 'ed-buy:'+id;
  return null;
 }
 function bindHold(){
  const vp=$('edViewport');if(!vp||vp._wpHoldBound)return;vp._wpHoldBound=true;
  vp.addEventListener('pointerdown',e=>{
   if(e.button!==0||hold)return;
   const node=e.target.closest&&e.target.closest('.ed-node');
   if(!node)return;
   const action=holdActionForNode(node);
   if(!action)return;
   const id=node.dataset.node;if(!id)return;
   e.preventDefault();e.stopPropagation();
   const duration=1000;hold={node,id,action,pointerId:e.pointerId,x:e.clientX,y:e.clientY,start:performance.now(),duration,done:false,raf:0};
   node.classList.add('wp-holding');
   const tick=now=>{
    if(!hold||hold.node!==node||hold.done)return;
    const ratio=Math.min(1,(now-hold.start)/duration);
    node.style.setProperty('--wp-progress',(ratio*100)+'%');
    if(ratio>=1){
     hold.done=true;node.classList.remove('wp-holding');node.classList.add('wp-unlocked');
     act(action);
     return;
    }
    hold.raf=requestAnimationFrame(tick);
   };
   hold.raf=requestAnimationFrame(tick);
  },true);
 }
 const renderWithHold=renderSkills;
 renderSkills=function(){renderWithHold.apply(this,arguments);if(G.skTab==='tal'&&G.p&&G.p.cls==='warrior')bindHold()};
 const css=document.createElement('link');css.rel='stylesheet';css.href='css/warrior-ui-rework.css';document.head.appendChild(css);
})();
