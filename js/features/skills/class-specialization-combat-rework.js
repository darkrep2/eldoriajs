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