/* Eldoria: one draggable class constellation, 200 actives + 200 passives per class. */
(function(){
'use strict';
if(typeof T9==='undefined'||typeof CTALN==='undefined'||typeof SKX==='undefined'||typeof SK==='undefined')return;
const CLASSES=['warrior','mage','ranger','rogue','cleric','lancer','druid','monk','bloodknight','shaman'];
const C={
warrior:['Savaşçı','⚔','#df865c','Öfke, çelik, siper ve savaş alanı hâkimiyeti',['Çelik Disiplini','Kızıl Hiddet','Kalkan Sanatı','Düello Yemini','Savaş Sancağı','Zırh Parçalayan','Kasap Çemberi','Cellat Yemini','Çelik İrade','Kadim Şampiyon'],['blade','fury','guard','duel','banner','breaker','cleave','execute','fortitude','champion'],['rage','wound','guard','counter','execute','armor','warcry','tenacity','cleave','resolve'],['rageP','dot','defP','ctr','exP','pierce','atkP','hpP','critd','boss']],
mage:['Büyücü','✧','#9d82e8','Element zincirleri, rünler ve mana manipülasyonu',['Kor Dokuyucusu','Buz Mimarisi','Fırtına Dokuyucusu','Rün Yazarı','Arkanist','Zaman Eğirici','Hiçlik Çağıran','Prizma Ustası','Element Ustası','Yıldız Büyücüsü'],['pyre','glacier','tempest','runes','arcane','chronist','void','prism','elemental','starweaver'],['reaction','overload','mana','element','focus','echo','void','prism','mastery','star'],['el_fire','el_ice','mpT','stCh','critd','spd','el_dark','el_thun','atkP','boss']],
ranger:['Avcı','➶','#8fbf89','İşaret, tuzak, delici atış ve av takibi',['Keskin Nişancı','Tuzak Ustası','Yırtıcı Efendi','İz Sürücü','Zehir Oymacısı','Orman Nöbetçisi','Akıncı','Fırtına Oku','Av Üstadı','Gölgeli İzci'],['deadeye','trapper','beast','pathfinder','venom','warden','skirmisher','stormshot','huntmaster','ghosttrail'],['mark','pierce','multi','trap','pet','hunt','crit','venom','evasion','execute'],['crit','pierce','dbl','eva','stCh','spd','boss','dot','eva','exP']],
rogue:['Suikastçı','⌁','#b58ad0','Zehir, gölge, kritik ve fırsat saldırıları',['Sessiz Hüküm','Gölge Dansı','Zehir Simyacısı','Bıçak Düellocusu','Sabotajcı','Boğaz Kesen','Kumarbaz','Hayalet','Cellat','Gece Avcısı'],['assassin','shadow','venom','duelist','saboteur','cutthroat','gambler','phantom','executioner','nightblade'],['backstab','poison','evasion','crit','bleed','shadow','combo','execute','tempo','lethal'],['crit','eva','dot','pierce','low','spd','critd','exP','eva','life']],
cleric:['Rahip','✚','#d6c17b','Şifa, kutsal hüküm, arınma ve koruyucu mühürler',['Engizitör','Kâhin','Yaşam Bağlayıcı','Ruh Kovucu','Kutsal Muhafız','Şafak Rahibi','Adanmış','Hüküm Veren','Kutsal Eczacı','Güneş Taşıyıcısı'],['inquisitor','oracle','lifebinder','exorcist','templar','dawn','martyr','arbiter','apothecary','sunbearer'],['heal','judgment','shield','cleanse','holy','aegis','sacrifice','smite','renewal','sanctity'],['heal','crit','hpP','stCh','el_holy','defP','mpT','boss','regen','hpP']],
lancer:['Mızrakçı','⟐','#c8a36e','Delici hat saldırıları, sabitleme ve hücum momentumu',['Ejder Süvarisi','Mızrak Duvarı','Kazıkçı','Mızrak Akıncısı','Gök Mızrağı','Ocak Muhafızı','Atlı Hücum','Sancaktar','Ejder Yüreği','Hat Delici'],['dragoon','spearwall','impaler','skirmisher','tempest','forgeguard','cavalry','bannerman','dragonheart','linebreaker'],['pierce','bleed','control','charge','storm','guard','momentum','rally','dragon','shatter'],['pierce','dot','stCh','spd','el_thun','defP','atkP','boss','low','critd']],
druid:['Doğa Büyücüsü','❧','#8fb67a','Kök, spor, biçim, yenilenme ve doğa döngüleri',['Kök Muhafızı','Fırtına Çağıran','Yaşam Filizi','Yaban Biçimci','Diken Bekçisi','Koru Bekçisi','Ay Çağıran','Veba Çiçeği','İlkel Güç','Kadim Orman'],['rootwarden','stormcaller','lifegrower','wildshaper','thornkeeper','grovekeeper','mooncaller','plaguebloom','primalist','eldergrove'],['root','storm','growth','form','thorn','grove','moon','plague','primal','ancient'],['stCh','el_thun','heal','hpP','dot','regen','critd','dot','el_earth','hpP']],
monk:['Keşiş','☯','#d4b77d','Ki, seri vuruş, karşı hamle ve beden disiplini',['Akış Ustası','Demir Yumruk','Rüzgâr Gezgini','Nefes Muhafızı','Ruh Yumruğu','Karşılık Ustası','Basınç Dokuyucu','Sükûnet Yolu','Ejder Stili','Boş El Ustası'],['flow','ironfist','windwalker','breathkeeper','spiritfist','countermaster','palmweaver','serenity','dragonstyle','emptypalm'],['flow','stagger','evasion','breath','spirit','counter','pressure','serenity','dragon','discipline'],['crit','stCh','eva','mpT','el_holy','ctr','pierce','heal','critd','spd']],
bloodknight:['Kan Şövalyesi','♥','#c45b70','Kanama, can çalma, kan havuzu ve yaşam bedeli',['Kızıl Biçici','Kan Muhafızı','Yaşam Sülüğü','Kan Büyücüsü','Mezar Damgası','Kızıl Düellocu','Kan Avcısı','Kan Yemini','Ölüm Sarmalı','Kızıl Hükümdar'],['reaver','bloodguard','leech','hemomancer','gravebrand','crimsonduelist','predator','covenant','deathspiral','bloodlord'],['hunger','leech','reservoir','hemorrhage','grave','duel','predator','covenant','spiral','bloodlord'],['life','low','hpP','dot','stCh','crit','exP','regen','atkP','boss']],
shaman:['Şaman','☼','#7ebbb1','Totemler, atalar, ruh bağları ve element uyumu',['Totem Bilgesi','Ruh Gezgini','Gök Ayinci','Buz Ayinci','Toprak Sözcüsü','Alev Koruyucu','Yaşam Ezgicisi','Lanet Dokuyucu','Ruh Bağlayıcı','Ata Çağıran'],['totemist','spiritwalker','stormcaller','frostcaller','earthspeaker','flamekeeper','lifesinger','hexweaver','soulbinder','ancestral'],['totem','spirit','storm','frost','earth','flame','song','hex','bond','ancestor'],['mpT','heal','el_thun','stCh','defP','el_fire','regen','dot','hpP','boss']]
};
const A=['İlk Darbe','Çatlak Vuruş','Yükselen Halka','İkiz Yarma','Kırılan Hat','Keskin Dönüş','Derin Darbe','Sönen Mühür','Kudret Dalgası','Son Hüküm','Açılan Yol','Kızıl Yörünge','Sessiz Kırılma','Yankı Kesiti','Uçurum Hamlesi','Parçalı Akış','Kapanan Çember','Kadim İniş','Sınırsız Akış','Son Miras'];
const PFX=['Keskin İçgüdü','Derin Nefes','Usta Refleksi','Güç Hafızası','Kırılmaz İrade','Gizli Rezonans','Uç Nokta','Sonsuz Denge','Kadim Sezgi','Son Öğreti','İkinci Nabız','Sarsılmaz Odak','Çelik Sinir','Kusursuz Zaman','Yırtıcı Bakış','Sessiz Güç','Derin Uyum','Yükselen Öz','Bitmeyen Akış','Efsanevi Miras'];
const VTEXT=['Vuruşunu hedefin savunmasına göre ayarlar.','Sınıfına özgü bir iz bırakır.','Biriken etkiyi ek güce dönüştürür.','İki aşamalı saldırı veya destek uygular.','Saldırı ve savunma dengesini değiştirir.','Durum etkisini daha uzun taşır.','Birden fazla hedefi aynı düzene alır.','Kaynağını veya sonraki hamleni güçlendirir.','Önceki hamlenle zincir kurar.','Güçlü bitiriş veya alan etkisi oluşturur.'];
const BRANCH_DESC={
 warrior:['Silah açılarını kullanarak kesik ve kanama zinciri kur.','Öfkeyi biriktir, darbeleri hızlandır ve hiddeti boşalt.','Kalkanla karşıla, siper kur ve düşman hamlesini cezalandır.','Bir rakibe odaklan, savunma açığını yakala ve düelloyu bitir.','Savaş narasıyla takımını güçlendir ve hücumu yönet.','Zırh katmanlarını kırarak ağır saldırılara açıklık yarat.','Geniş savurmalarla kalabalığı biç ve kanamayı yay.','Canı azalan düşmanları takip et ve infaz penceresi aç.','Darbeyi karşıla, direnç kazan ve savaş uzadıkça toparlan.','Öfke, kombo ve alan saldırılarını tek savaş döngüsünde birleştir.'],
 mage:['Kor yükü biriktir, yanmayı yay ve köz patlaması tetikle.','Kırağı katmanlarıyla düşmanı yavaşlat, dondur ve parçala.','Statik yükleri zincirle ve aşırı şimşeği tek hedefe boşalt.','Element mühürlerini sırala; farklı elementleri tepkiye dönüştür.','Mana akışını düzenle ve büyü yankılarıyla tekrar saldır.','Gecikmeli büyüleri zamanla ve ikinci dalga hasarı hazırla.','Lanet ve karanlık özüyle düşmanın saldırı gücünü sömür.','Element geçişlerini birbirine bağla ve prizmatik patlama kur.','Ateş, buz, şimşek ve toprağı aynı büyü zincirine al.','Yıldız özü biriktirerek geniş alanlı son büyüler hazırla.'],
 ranger:['Zayıf noktayı işaretle ve zırhı delen hassas atışlar yap.','Kapanlar kur, düşman hareketini boz ve tetikleme zinciri oluştur.','Yoldaşını saldırılarına eşleştir; birlikte av baskısı kur.','Hareket ve kaçınmayı pozisyon üstünlüğüne dönüştür.','Toksin dozlarını artır, zehri yay ve hedefi içeriden çökert.','Kapan ve koruma düzeniyle av alanını kontrol altında tut.','Yer değiştirirken seri atış yap ve saldırı temposunu koru.','Elementli oklarla şimşek yükünü hedefler arasında sıçrat.','İşaretli ve yaralı hedefleri takip ederek infaz atışı hazırla.','Gölgeye karış, ilk atışı güçlendir ve hedefin takibini boşa çıkar.'],
 rogue:['Açık hedeflerin zayıf noktasına tek darbeli suikast uygula.','Gölgeye gir, saldırıdan kaçın ve görünmezlik penceresi yarat.','Zehirleri karıştır, doz biriktir ve toksik patlama tetikle.','Hızlı bıçak serileriyle kombo ve kritik pencereleri aç.','Tuzak ve körlükle düşman hazırlıklarını sabote et.','Derin kesiklerle kanama başlat ve yarayı kan hasadına çevir.','Riskli seri saldırılarla kritik şansını kumara dönüştür.','Gölge yankılarıyla hedef şaşırt ve tekrar saldır.','Savunmayı aç, can eşiğini izle ve infazı zincirle.','Zehir, körlük ve ani saldırıları tek suikast akışında birleştir.'],
 cleric:['Kutsal mühürle hedefi işaretle ve savunmasını hükümle kır.','Önseziyle takımın alacağı darbeleri hafiflet ve koru.','Şifayı yenilenmeye, fazla canı koruyucu bariyere dönüştür.','Lanetleri sök ve karanlık etkileri kutsal mühürle dağıt.','Kalkan, siper ve kutsal karşılıkla ön hattı ayakta tut.','Işık rünleri ve alan arındırmasıyla savaş ritmini temizle.','Kendi gücünden vererek takımın yaşamını ve direncini koru.','Savunması açılmış hedeflere kutsal hüküm indir.','İksir, arınma ve destek etkilerini ustalıkla birleştir.','Alan şifası, kutsal patlama ve bariyerleri aynı döngüye al.'],
 lancer:['Hücumla mesafe kapat ve ejder alevli mızrak darbeleri indir.','Mızrak duvarıyla ön hattı tut, düşman hücumunu sabitle.','Hedefi kazığa al, zırhını del ve kanamayı derinleştir.','Arka hatta uzanarak aynı doğrultudaki hedefleri del.','Mızrak ucunda şimşek yükü biriktir ve sersemlet.','Ağır zırh ve sağlam duruşla düşman hücumunu karşıla.','Momentum biriktirerek yüksek hızlı hücum saldırıları kur.','Sancak komutlarıyla takımın hücum ve hızını artır.','Alev ve kan bedelini ağır ejder darbelerine dönüştür.','Savunma dizilimini katman katman delerek parçala.'],
 druid:['Kök yükleriyle düşmanın hareketini kes ve doğaya sabitle.','Şimşek ve rüzgârı zincirleyerek alanı kontrol et.','Doğa özüyle şifa ver ve yenilenmeyi katmanlandır.','Biçim değiştirerek farklı savaş duruşları kazan.','Diken ve zehir bırak; doğanın karşılığını saldırıya çevir.','Kök ve koru aurasıyla savaş alanını kendi lehine değiştir.','Ay döngüsü ve yankılarla gecikmeli doğa patlamaları kur.','Zehirli sporları yay, dozları tüket ve düşmanı çökert.','Elementler arasında geçiş yaparak her hamleyi hazırla.','Kök, yaşam özü ve yaban gücünü tek doğa döngüsünde birleştir.'],
 monk:['Ki ritmini koru ve farklı hamleleri kesintisiz kombo yap.','Denge kır, sersemletme penceresi aç ve ağır yumruk indir.','Kaçınma ve hareketi hızlı çoklu vuruşlara dönüştür.','Nefes döngüsüyle Ki üret ve doğru anda gücü boşalt.','Ruh işareti koy, tüket ve elementli yumruklarla saldır.','Parry ve karşı vuruşla düşman saldırısını fırsata çevir.','Basınç noktalarıyla savunma açığı ve kontrol etkisi oluştur.','Sükûnetle kendini ve takımını iyileştir, Ki fazlasını koru.','Alevli seri saldırılar için beden gücünden kontrollü biçimde öde.','Zamanlama, nefes ve karşı hamleleri kusursuzlaştır.'],
 bloodknight:['Kanama aç; her kesik can hasadını ve yaşam özünü beslesin.','Canını kalkan gibi kullan ve aldığın darbeyi kan gücüne çevir.','Verdiğin hasarı cana dönüştürerek uzun savaşta ayakta kal.','Kan rünlerini yaz, biriktir ve kontrollü biçimde patlat.','Lanet ve savunma açığıyla hedefin yaşam gücünü söndür.','İşaretli hedefe kan bedeliyle yaklaş ve düelloyu bitir.','Yaralı hedefi takip et; can eşiği düştükçe daha sert vur.','Canını feda ederek güç kazan ve bedeli hasatla geri al.','Kan zinciri ve çok vuruşlu saldırılarla hasadı sürdür.','Kan havuzunu doldur; her darbeyi can çalma ve infaza bağla.'],
 shaman:['Totem dik, takım aurasını sürdür ve alanı ruhlarla tut.','Ataların yankısını biriktir ve sonraki büyüne ekle.','Şimşek yükünü hedefler arasında zincirle.','Kırağı ve donmayla düşmanın hareket alanını daralt.','Taş siper ve toprak kapanıyla müttefiklerini koru.','Alev yüklerini biriktir ve köz patlamasıyla alanı kapla.','Ritimli şifa ve yenilenmeyle takımın yaşamını sürdür.','Lanetleri katmanla ve düşman savunmasını zayıflat.','Ruh bağlarıyla hasarı, kaynağı ve desteği senkronize et.','Ataların koruması, element patlaması ve totem ritmini birleştir.']
};
const TRAIT={
rage:'Öfke üretimini artırır.',wound:'Kanayan hedeflere hasarı artırır.',guard:'Savunma ve kalkanı güçlendirir.',counter:'Karşı saldırıyı güçlendirir.',execute:'İnfaz eşiğini yükseltir.',armor:'Zırh delmeyi artırır.',warcry:'Takım komutlarını güçlendirir.',tenacity:'Azami canı artırır.',cleave:'Çoklu hedef hasarını artırır.',resolve:'Boss hasarını artırır.',
reaction:'Element tepkisi hasarını artırır.',overload:'Element yük patlamasını güçlendirir.',mana:'Mana akışını artırır.',element:'Element hasarını artırır.',focus:'Kritik ve odak büyülerini güçlendirir.',echo:'Büyü yankısını güçlendirir.',void:'Lanetli hedefe hasarı artırır.',prism:'Element geçişini güçlendirir.',mastery:'Büyü ve durum şansını artırır.',star:'Üst düzey büyüleri güçlendirir.',
mark:'İşaretli hedefe hasar verir.',pierce:'Delici saldırıyı güçlendirir.',multi:'Çoklu vuruş hasarını artırır.',trap:'Tuzak süresini uzatır.',pet:'Yoldaş katkısını artırır.',hunt:'Yaralı hedefe av bonusu sağlar.',crit:'Kritik şansını artırır.',venom:'Zehir hasarını artırır.',evasion:'Kaçınma üstünlüğü sağlar.',backstab:'Açık hedefe arkadan hasarı artırır.',poison:'Zehirli hedefe hasarı artırır.',bleed:'Kanama hasadını artırır.',shadow:'Gölge ve körlüğü güçlendirir.',combo:'Kombo zincirini güçlendirir.',tempo:'Seri saldırıda kritik sağlar.',lethal:'Boss infazını güçlendirir.',
heal:'Şifa gücünü artırır.',judgment:'Savunması kırık hedefe kutsal hasar verir.',shield:'Kalkan emilimini artırır.',cleanse:'Arınma sonrası koruma sağlar.',holy:'Kutsal hasarı artırır.',aegis:'Şifa alan dosta kalkan verir.',sacrifice:'Can bedelli yetenekleri güçlendirir.',smite:'İşaretli düşmana hüküm verir.',renewal:'Yenilenmeyi artırır.',sanctity:'Bosslara karşı şifa ve hasar verir.',
control:'Sabitleme ve yavaşlatmayı güçlendirir.',charge:'Hücum sonrası saldırıyı artırır.',storm:'Şimşek zincirini güçlendirir.',momentum:'Hücum serisinde hasar biriktirir.',rally:'Sancak desteğini artırır.',dragon:'Ejder alevi ve ağır darbeyi güçlendirir.',shatter:'Zırhı kırılmış hedefe hasar verir.',root:'Köklü hedefe doğa hasarı verir.',growth:'Şifa ve yenilenmeyi artırır.',form:'Biçim sonrası saldırıyı güçlendirir.',thorn:'Diken hasarını artırır.',grove:'Koru aurasını artırır.',moon:'Ay döngüsü hasarını artırır.',plague:'Zehirli sporu güçlendirir.',primal:'Element uyumunu artırır.',ancient:'Azami canı artırır.',
flow:'Farklı hamlelerde kombo hasarı sağlar.',stagger:'Sersemletilmiş hedefe hasar verir.',breath:'Tur başına Ki yenilenmesini artırır.',spirit:'Ruh saldırısını güçlendirir.',pressure:'Basınç kontrolünü uzatır.',serenity:'Şifa ve savunmayı güçlendirir.',discipline:'Kritik ve beden direncini dengeler.',
hunger:'Kanayan hedeften can çalma sağlar.',leech:'Can çalmayı artırır.',reservoir:'Kan havuzu üretimini artırır.',hemorrhage:'Kanama hasarını artırır.',grave:'Lanetli hedeften can çeker.',duel:'Düelloda kan hasadını artırır.',predator:'Düşük canlı hedefe infaz hasarı verir.',covenant:'Can bedelli yeteneği güçlendirir.',spiral:'Kan darbelerinin hasadını artırır.',bloodlord:'Düşük candayken hasar ve can çalma sağlar.',
totem:'Totem süresini ve alanını artırır.',song:'Takım şifasını artırır.',frost:'Kırağı ve yavaşlatmayı güçlendirir.',earth:'Toprak siperini güçlendirir.',flame:'Alev patlamasını artırır.',bond:'Ruh bağı desteğini artırır.',ancestor:'Ataların korumasını güçlendirir.'
};
const STAT={atkP:.004,crit:.45,critd:1.5,hpP:.006,defP:.005,mpT:.004,stCh:.006,pierce:.004,eva:.35,dot:.006,spd:.08,life:.18,heal:.006,regen:.004,exP:.004,low:.006,rageP:.006,boss:.004,ctr:.004,dbl:.003,el_fire:.004,el_ice:.004,el_thun:.004,el_dark:.004,el_earth:.004,el_holy:.004};
const N=Object.create(null),OLD=Object.create(null);for(const id in CTALN)if(CTALN[id])OLD[id]=CTALN[id];for(const id in CTALN)if(CTALN[id]&&C[CTALN[id].cls])delete CTALN[id];
function passiveFx(cls,b,j){
 const stats=C[cls][7],k=stats[(b*3+j)%10],k2=stats[(b*7+j*3+1)%10],f={},seed=b*20+j,classBias=CLASSES.indexOf(cls);
 const put=(key,value)=>{if(key.startsWith('el_')){f.el=f.el||{};f.el[key.slice(3)]=value}else f[key]=value};
 const scale1=1+(j%5)*.11+(b%4)*.045+seed*.003+classBias*.05;
 const scale2=.45+(j%4)*.07+(b%3)*.04+seed*.002+classBias*.04;
 put(k,+((STAT[k]||.004)*scale1).toFixed(4));
 if(k2!==k)put(k2,+((STAT[k2]||.004)*scale2).toFixed(4));
 if(cls==='bloodknight'&&j%4===0)f.life=.16+seed*.0003+classBias*.0007;
 if(cls==='mage'&&j%4===0)f.mpT=.005+seed*.00002+classBias*.00003;
 if(cls==='cleric'&&j%4===0)f.heal=.008+seed*.00002+classBias*.00003;
 return f
}
function skill(cls,b,j,lv){
 const c=C[cls],T=c[4][b],style=c[5][b],v=j%10,g=Math.floor(j/10),pw=+(0.68+v*.105+g*.12+(b%4)*.025+lv*.0012).toFixed(3),s={id:'cs_'+cls+'_a'+b+'_'+j,n:c[0]+' · '+T+' · '+A[j],cls,group:'constellation',lv,cost:cls==='warrior'?Math.round(5+v*1.15+g*2+b*.35):Math.round(5+v*1.1+g*2+b*.4+lv*.07),tgt:'one',pow:pw,el:'phys',treeFx:{kind:cls,style,variant:v,grade:g,theme:b}};
 const all=()=>{s.tgt='all';s.pow=+(pw*.66).toFixed(3)};
 if(cls==='warrior'){
  if(style==='blade'){s.st=[['bleed',.48+v*.025,2+g]];if(v%3===0)s.pierce=.18+g*.06}
  if(style==='fury'){s.st=[['bleed',.4+v*.025,3]];s.hits=2+(v%3===0?1:0);s.treeFx.rageGain=4+v}
  if(style==='guard'){if(v%3===0){delete s.pow;s.tgt='self';s.buff=[['defup',2+g],['shield',1+g]]}else s.st=[['stun',.2+v*.025,1]]}
  if(style==='duel'){s.critB=12+v*2;s.treeFx.mark=2+g}
  if(style==='banner'&&v%2===0){delete s.pow;s.tgt='allies';s.buff=[['atkup',2+g],['defup',1]]}
  if(style==='breaker'){s.pierce=.28+v*.025+g*.06;s.st=[['defdn',.35+v*.025,3]]}
  if(style==='cleave'){all();s.hits=1+(v%3);s.st=[['bleed',.35+v*.02,2]]}
  if(style==='execute'){s.exec=.16+v*.018+g*.03;s.pierce=.12+g*.05}
  if(style==='fortitude'&&v%2===0){delete s.pow;s.tgt='self';s.buff=[['regen',2+g],['defup',2]]}
  if(style==='champion'){if(v%4===0){all();s.st=[['bleed',.45,3]]}else{s.hits=2;s.exec=.15+g*.04;s.st=[['defdn',.35,2]]}}
 }else if(cls==='mage'){
  const els={pyre:'fire',glacier:'ice',tempest:'thun',runes:['fire','ice','thun','earth','wind'][v%5],arcane:'holy',chronist:'wind',void:'dark',prism:['fire','ice','thun','earth','holy'][v%5],elemental:['fire','ice','thun','earth','wind','dark'][v%6],starweaver:'holy'};s.el=els[style]||'fire';s.proj=s.el==='fire'?'fire':s.el;
  if(s.el==='fire')s.st=[['burn',.55+v*.025,3+g]];if(s.el==='ice')s.st=[['slow',.72,2+g],['freeze',.08+v*.012,1]];if(s.el==='thun')s.st=[['stun',.12+v*.012,1]];if(s.el==='earth')s.st=[['defdn',.28+v*.02,3]];if(s.el==='dark')s.st=[['blind',.4+v*.025,2+g],['atkdn',.2,2]];
  if(['runes','prism','elemental'].includes(style))s.treeFx.mageMark=1;if(['arcane','chronist'].includes(style)){s.hits=2+(v%3===0?1:0);s.treeFx.manaReturn=3+v}
  if(style==='void'){s.drain=1;s.bonus=['atkdn',1.22+g*.08]}if(style==='starweaver'||v===9){all();s.pow=+(pw*.72).toFixed(3);s.cd=2+g}
  if(v===4||v===8){s.treeFx.manaReturn=5+v;s.mpgain=.06}
 }else if(cls==='ranger'){
  s.el=style==='stormshot'?'thun':style==='venom'?'dark':'phys';s.proj='arrow';s.pierce=.12+(v%4)*.07+g*.04;
  if(['deadeye','huntmaster'].includes(style)){s.critB=18+v*2;s.treeFx.mark=3+g}
  if(['trapper','warden'].includes(style)){s.st=[['slow',.7,2+g]];if(v%2===0)s.st.push(['stun',.12,1]);s.treeFx.trap=1}
  if(style==='beast'){s.hits=2;s.treeFx.companion=1}
  if(style==='pathfinder'&&v%3===0){delete s.pow;s.tgt='self';s.buff=[['haste',2+g],['evade',1]]}
  if(style==='venom')s.st=[['poison',.62,3+g]];if(style==='skirmisher'){s.hits=2+(v%3);s.critB=8+v}
  if(style==='stormshot'){s.st=[['slow',.55,2]];s.hits=2;s.treeFx.chain=1}
  if(style==='ghosttrail'){s.critB=20+v;s.treeFx.open=1;if(v%3===0){delete s.pow;s.tgt='self';s.buff=[['evade',2],['haste',1]]}}
  if(v%4===0)s.treeFx.mark=2+g;
 }else if(cls==='rogue'){
  s.el=['shadow','phantom','nightblade'].includes(style)?'dark':'phys';s.critB=10+v*2;
  if(style==='venom'){s.st=[['poison',.72,3+g]];s.bonus=['poison',1.18+g*.08]}if(style==='cutthroat'){s.st=[['bleed',.76,3+g]];s.bonus=['bleed',1.2+g*.08]}
  if(['shadow','phantom','nightblade'].includes(style)){if(v%3===0){delete s.pow;s.tgt='self';s.buff=[['evade',2+g],['haste',1]]}else s.st=[['blind',.38+v*.02,2]];s.treeFx.open=1}
  if(['duelist','gambler'].includes(style)){s.hits=2+(v%3===0?1:0);s.critB+=12}
  if(style==='saboteur'){s.st=[['slow',.45,2],['atkdn',.35,2]];s.pierce=.18}
  if(['assassin','executioner'].includes(style)){s.exec=.14+v*.02+g*.03;s.pierce=.1+g*.05}
  if(v===9){all();s.st=[['bleed',.55,3]];s.cd=2}
 }else if(cls==='cleric'){
  s.el='holy';
  if(style==='lifebinder'){delete s.pow;s.tgt='ally';s.heal=.62+g*.2}
  if(style==='oracle'&&v%2===0){delete s.pow;s.tgt='allies';s.buff=[['shield',1+g],['defup',1]]}
  if(style==='templar'&&v%3===0){delete s.pow;s.tgt='self';s.buff=[['shield',2+g],['defup',2]]}
  if(style==='dawn'){s.st=[['defdn',.32+v*.02,3]];if(v%3===0)s.tgt='all'}
  if(style==='martyr'&&v%3===0){delete s.pow;s.tgt='allies';s.heal=.32+g*.1;s.buff=[['regen',2]]}
  if(style==='apothecary'&&v%3===0){delete s.pow;s.tgt='allies';s.heal=.24+g*.1;s.cure=1}
  if(style==='sunbearer'&&v%3===0){delete s.pow;s.tgt='allies';s.heal=.38+g*.1;s.buff=[['shield',2]]}
  if(['inquisitor','arbiter','exorcist'].includes(style)){s.st=[['defdn',.38+v*.02,3]];s.bonus=['defdn',1.18+g*.1]}
  if(style==='exorcist')s.cure=1;if(style==='lifebinder'&&v===9){s.tgt='allies';s.heal=1.2;s.buff=[['regen',3]]}if(v===8&&s.pow)s.critB=22;
 }else if(cls==='lancer'){
  s.el=style==='tempest'?'thun':(['dragoon','dragonheart'].includes(style)?'fire':'phys');s.pierce=.2+v*.025+g*.04;
  if(style==='impaler'){s.st=[['bleed',.72,3+g]];s.bonus=['bleed',1.22+g*.08]}
  if(['spearwall','forgeguard'].includes(style)&&v%3===0){delete s.pow;s.tgt='self';s.buff=[['defup',2+g],['shield',1]]}
  if(['skirmisher','cavalry'].includes(style)){s.hits=2+(v%3===0?1:0);s.critB=12}
  if(style==='tempest'){s.st=[['stun',.13+v*.012,1]];s.hits=2}
  if(style==='bannerman'&&v%2===0){delete s.pow;s.tgt='allies';s.buff=[['atkup',2],['haste',1]]}
  if(['dragonheart','dragoon'].includes(style))s.st=[['burn',.4,3],['bleed',.35,2]]
  if(style==='linebreaker'){all();s.pow=+(pw*.65).toFixed(3);s.pierce=.42+g*.08;s.st=[['defdn',.4,3]]}
 }else if(cls==='druid'){
  s.el=style==='stormcaller'?'thun':style==='lifegrower'?'water':'earth';
  if(style==='rootwarden'){s.st=[['slow',.72,3],['stun',.12,1]];s.treeFx.root=1}
  if(style==='stormcaller'){s.st=[['stun',.14,1]];s.hits=2}
  if(style==='lifegrower'){delete s.pow;s.tgt='ally';s.heal=.68+g*.18;s.buff=[['regen',2+g]]}
  if(style==='wildshaper'&&v%3===0){delete s.pow;s.tgt='self';s.buff=[['atkup',2],['defup',2]]}
  if(style==='thornkeeper'){s.st=[['poison',.48,3],['bleed',.4,2]];s.treeFx.thorn=1}
  if(style==='grovekeeper'&&v%3===0){delete s.pow;s.tgt='allies';s.buff=[['regen',2],['defup',1]]}
  if(style==='mooncaller'){s.hits=2;s.critB=12;s.treeFx.echo=1}
  if(style==='plaguebloom'){s.st=[['poison',.78,4]];if(v%3===0){all();s.st=[['poison',.6,3]]}}
  if(style==='primalist'){s.el=['fire','ice','thun','earth','wind'][v%5];s.st=[['slow',.48,2]];s.treeFx.elementSwap=1}
  if(style==='eldergrove'&&v%4===0){delete s.pow;s.tgt='allies';s.heal=.35;s.buff=[['regen',3]]}
 }else if(cls==='monk'){
  s.el=style==='spiritfist'?'holy':style==='dragonstyle'?'fire':'phys';
  if(['flow','ironfist'].includes(style)){s.hits=2+(v%3===0?1:0);s.treeFx.flow=1}
  if(style==='ironfist'){s.st=[['stun',.15+v*.012,1]];s.bonus=['stun',1.2]}
  if(style==='windwalker'){s.hits=3;s.critB=16;if(v%4===0){delete s.pow;s.tgt='self';s.buff=[['evade',2],['haste',1]]}}
  if(style==='breathkeeper'&&v%3===0){delete s.pow;s.tgt='self';s.mpgain=.18;s.buff=[['focus',2]]}
  if(style==='spiritfist'){s.st=[['slow',.45,2]];s.treeFx.spirit=1;s.hits=2}
  if(style==='countermaster'&&v%3===0){delete s.pow;s.tgt='self';s.buff=[['evade',2],['haste',1]];s.treeFx.counter=1}
  if(style==='palmweaver'){s.st=[['defdn',.4,3],['slow',.3,2]];s.pierce=.1}
  if(style==='serenity'&&v%2===0){delete s.pow;s.tgt='self';s.heal=.3+g*.12;s.buff=[['regen',2]]}
  if(style==='dragonstyle'){s.hits=3;s.st=[['burn',.36,2]];s.treeFx.hpOffering=.015}
  if(style==='emptypalm'){s.hits=2;s.critB=18;s.exec=.1+g*.04}
 }else if(cls==='bloodknight'){
  s.el=style==='gravebrand'?'dark':'phys';s.st=[['bleed',.54+v*.022,3+g]];
  if(['reaver','deathspiral'].includes(style)){s.hits=2+(v%3===0?1:0);s.treeFx.bloodGain=8+v}
  if(style==='bloodguard'&&v%3===0){delete s.pow;s.tgt='self';s.buff=[['shield',2],['regen',2]]}
  if(style==='leech'){s.bonus=['bleed',1.3+g*.08];s.treeFx.bloodGain=12}
  if(style==='hemomancer'){s.el='dark';s.pierce=.12;s.treeFx.bloodGain=14;if(v%3===0)all()}
  if(style==='gravebrand'){s.st=[['atkdn',.42,3],['defdn',.35,3]];s.bonus=['bleed',1.2]}
  if(style==='crimsonduelist'){s.critB=18;s.treeFx.mark=1;s.treeFx.bloodGain=9}
  if(style==='predator'){s.exec=.2+v*.018+g*.03;s.treeFx.bloodGain=10}
  if(style==='covenant'&&v%3===0){delete s.pow;s.tgt='self';s.buff=[['atkup',2],['regen',2]];s.treeFx.hpOffering=.03}
  if(style==='bloodlord'){s.treeFx.bloodSpend=1;s.exec=.12+g*.05;if(v%3===0)all()}
  if(s.pow>0)s.drain=1;
 }else if(cls==='shaman'){
  s.el=style==='stormcaller'?'thun':style==='frostcaller'?'ice':style==='flamekeeper'?'fire':style==='spiritwalker'?'wind':style==='lifesinger'?'water':style==='ancestral'?'wind':'earth';
  if(style==='totemist'&&v%3===0){delete s.pow;s.tgt='self';s.buff=[['regen',3],['defup',1]];s.treeFx.totem=3}
  if(style==='spiritwalker'){s.hits=2;s.treeFx.spirit=1;s.treeFx.manaReturn=5+v}
  if(style==='stormcaller'){s.hits=2;s.st=[['stun',.16,1]];s.treeFx.chain=1}
  if(style==='frostcaller')s.st=[['slow',.78,3],['freeze',.12,1]];
  if(style==='earthspeaker'){s.st=[['slow',.6,2],['defdn',.28,3]];s.pierce=.2}
  if(style==='flamekeeper'){s.st=[['burn',.7,3]];s.treeFx.flame=1}
  if(style==='lifesinger'&&v%2===0){delete s.pow;s.tgt='allies';s.heal=.28+g*.1;s.buff=[['regen',2]]}
  if(style==='hexweaver'){s.el='dark';s.st=[['atkdn',.5,3],['defdn',.3,3]];s.bonus=['atkdn',1.25]}
  if(style==='soulbinder'){s.treeFx.spirit=1;s.treeFx.manaReturn=6+v;s.st=[['mark',.5,3]]}
  if(style==='ancestral'&&v%3===0){delete s.pow;s.tgt='allies';s.buff=[['shield',2],['regen',2]]}
 }
 if(s.tgt==='all'&&s.pow)s.pow=+(s.pow*.78).toFixed(3);if(s.pow&&s.tgt==='one')s.pow=+(s.pow*(1+(v%3)*.035)).toFixed(3);if(v===9){s.cd=Math.max(2,2+g);if(s.pow)s.pow=+(s.pow*1.12).toFixed(3)}
 const mode=(MODE_BY_STYLE[cls]||{})[style]||'combo',meta={cls,path:style,mode,role:v===9?'ultimate':v===8?'delayed':'strike',el:s.el};
  if(s.pow>0&&[1,4,7].includes(v))meta.applyState=({burn:'burn',frost:'slow',storm:'stun',poison:'poison',bleed:'bleed',trap:'trap',shadow:'blind',curse:'atkdn',mark:'mark',rune:'rune',execute:'mark'})[mode]||null;
  if(cls==='ranger'&&style==='beast')meta.petStrike='petStrike';
  if(cls==='ranger'&&['trapper','warden'].includes(style))meta.interrupt=1;
  if(cls==='mage'&&['runes','prism','elemental'].includes(style)){meta.elementSwitch=1;if(v===9)meta.consumeState='rune'}
  if(cls==='druid'&&style==='primalist')meta.elementSwitch=1;
  if(cls==='mage'&&['arcane','chronist'].includes(style)&&v%3===0)meta.echoNext=1;
  if(cls==='druid'&&style==='mooncaller'&&v%3===0)meta.echoNext=1;
  if(cls==='shaman'&&style==='spiritwalker'&&v%3===0)meta.echoNext=1;
  if(cls==='shaman'&&style==='totemist'&&v%3===0)meta.applyState='totem';
  if(cls==='bloodknight'&&['covenant','bloodlord'].includes(style)&&v%4===0)meta.hpCost=.025;
  if(cls==='lancer'&&style==='dragonheart'&&v%3===0)meta.hpCost=.02;
  if(cls==='monk'&&style==='dragonstyle'&&v%3===0)meta.hpCost=.015;
  meta.resourceReturn=s.treeFx.manaReturn||s.treeFx.bloodGain||s.treeFx.rageGain||0;
  s._pathMeta=meta;
  s.d=BRANCH_DESC[cls][b]+' '+VTEXT[v]+' (Seviye '+lv+' açılır).';s._pic=cls==='mage'?'S_Magic01':cls==='bloodknight'?'S_Dagger02':cls==='cleric'?'S_Holy01':cls==='ranger'?'S_Bow01':cls==='shaman'?'S_Earth02':'S_Sword01';return s;
}

const MODE_BY_STYLE={
 warrior:{blade:'bleed',fury:'bleed',guard:'ward',duel:'mark',banner:'ward',breaker:'execute',cleave:'bleed',execute:'execute',fortitude:'stance',champion:'combo'},
 mage:{pyre:'burn',glacier:'frost',tempest:'storm',runes:'rune',arcane:'echo',chronist:'echo',void:'curse',prism:'rune',elemental:'rune',starweaver:'echo'},
 ranger:{deadeye:'mark',trapper:'trap',beast:'companion',pathfinder:'combo',venom:'poison',warden:'trap',skirmisher:'combo',stormshot:'storm',huntmaster:'mark',ghosttrail:'shadow'},
 rogue:{assassin:'execute',shadow:'shadow',venom:'poison',duelist:'combo',saboteur:'trap',cutthroat:'bleed',gambler:'mark',phantom:'shadow',executioner:'execute',nightblade:'shadow'},
 cleric:{inquisitor:'mark',oracle:'ward',lifebinder:'heal',exorcist:'curse',templar:'ward',dawn:'heal',martyr:'sacrifice',arbiter:'execute',apothecary:'heal',sunbearer:'ward'},
 lancer:{dragoon:'sacrifice',spearwall:'ward',impaler:'bleed',skirmisher:'combo',tempest:'storm',forgeguard:'ward',cavalry:'combo',bannerman:'ward',dragonheart:'sacrifice',linebreaker:'execute'},
 druid:{rootwarden:'trap',stormcaller:'storm',lifegrower:'heal',wildshaper:'stance',thornkeeper:'poison',grovekeeper:'totem',mooncaller:'echo',plaguebloom:'poison',primalist:'rune',eldergrove:'totem'},
 monk:{flow:'combo',ironfist:'stance',windwalker:'combo',breathkeeper:'ward',spiritfist:'rune',countermaster:'ward',palmweaver:'curse',serenity:'heal',dragonstyle:'sacrifice',emptypalm:'combo'},
 bloodknight:{reaver:'drain',bloodguard:'ward',leech:'drain',hemomancer:'rune',gravebrand:'curse',crimsonduelist:'bleed',predator:'execute',covenant:'sacrifice',deathspiral:'drain',bloodlord:'execute'},
 shaman:{totemist:'totem',spiritwalker:'echo',stormcaller:'storm',frostcaller:'frost',earthspeaker:'ward',flamekeeper:'burn',lifesinger:'heal',hexweaver:'curse',soulbinder:'echo',ancestral:'totem'}
};
const TRAIT_EFFECTS={
 burn:[{key:'condDamage',state:'burn',value:.012,desc:'Yanmakta olan hedeflere verdiğin hasar artar.'},{key:'statusLeech',state:'burn',value:.008,desc:'Yanık hedefe vurduğunda can kazanırsın.'},{key:'statusDuration',state:'burn',value:1,desc:'Yanma etkilerin bir tur daha uzun sürer.'}],
 frost:[{key:'condDamage',state:'slow',value:.012,desc:'Yavaşlamış hedeflere buz hasarın artar.'},{key:'statusLeech',state:'slow',value:.008,desc:'Yavaş hedefe vurduğunda can kazanırsın.'},{key:'statusDuration',state:'freeze',value:1,desc:'Donma etkilerin bir tur daha uzun sürer.'}],
 storm:[{key:'condDamage',state:'stun',value:.012,desc:'Sersemlemiş hedeflere şimşek hasarın artar.'},{key:'resourceOnStatus',state:'stun',value:.008,desc:'Sersemlettiğin hedeflerden kaynak kazanırsın.'},{key:'statusDuration',state:'slow',value:1,desc:'Fırtına yavaşlatmaları bir tur daha sürer.'}],
 poison:[{key:'condDamage',state:'poison',value:.012,desc:'Zehirli hedeflere verdiğin hasar artar.'},{key:'statusLeech',state:'poison',value:.008,desc:'Zehirli hedefe vurduğunda can kazanırsın.'},{key:'statusDuration',state:'poison',value:1,desc:'Zehir etkilerin bir tur daha uzun sürer.'}],
 bleed:[{key:'condDamage',state:'bleed',value:.012,desc:'Kanayan hedeflere verdiğin hasar artar.'},{key:'statusLeech',state:'bleed',value:.01,desc:'Kanayan hedefe vurdukça can kazanırsın.'},{key:'statusDuration',state:'bleed',value:1,desc:'Kanama etkilerin bir tur daha uzun sürer.'}],
 trap:[{key:'condDamage',state:'slow',value:.012,desc:'Kapanla yavaşlayan hedeflere hasarın artar.'},{key:'resourceOnStatus',state:'slow',value:.008,desc:'Kapan etkisindeki hedeflerden kaynak kazanırsın.'},{key:'statusDuration',state:'slow',value:1,desc:'Kapan yavaşlatmaları bir tur daha sürer.'}],
 shadow:[{key:'condDamage',state:'blind',value:.012,desc:'Kör hedeflere gölge hasarın artar.'},{key:'statusLeech',state:'blind',value:.008,desc:'Kör hedefe vurduğunda can kazanırsın.'},{key:'statusDuration',state:'blind',value:1,desc:'Körlük etkilerin bir tur daha uzun sürer.'}],
 curse:[{key:'condDamage',state:'atkdn',value:.012,desc:'Zayıflatılmış hedeflere verdiğin hasar artar.'},{key:'statusLeech',state:'atkdn',value:.008,desc:'Zayıflamış hedefe vurduğunda can kazanırsın.'},{key:'statusDuration',state:'atkdn',value:1,desc:'Lanetlerin bir tur daha uzun sürer.'}],
 mark:[{key:'condDamage',state:'defdn',value:.012,desc:'Savunması açılmış hedeflere hasarın artar.'},{key:'resourceOnStatus',state:'defdn',value:.008,desc:'Açık hedefe vurduğunda kaynak kazanırsın.'},{key:'statusDuration',state:'defdn',value:1,desc:'İşaret ve savunma açıkları bir tur daha sürer.'}],
 rune:[{key:'condDamage',state:'*',value:.012,desc:'Rün taşıyan hedeflere element hasarın artar.'},{key:'statusLeech',state:'*',value:.008,desc:'Rünlü hedefe vurduğunda can kazanırsın.'},{key:'statusDuration',state:'*',value:1,desc:'Element mühürlerin bir tur daha uzun sürer.'}],
 ward:[{key:'damageReduction',value:.008,desc:'Aldığın doğrudan hasarı azaltırsın.'},{key:'counterDamage',value:.012,desc:'Savunma sonrası karşı vuruşun güçlenir.'},{key:'resourceOnBlock',value:.008,desc:'Kalkanla karşıladığın darbeler kaynak kazandırır.'}],
 heal:[{key:'healAmp',value:.012,desc:'Yaptığın iyileştirmeler güçlenir.'},{key:'shieldOnHeal',value:.012,desc:'İyileştirdiğin dosta küçük bir kalkan verirsin.'},{key:'resourceOnHeal',value:.008,desc:'Bir müttefiği iyileştirdiğinde kaynak kazanırsın.'}],
 totem:[{key:'regenAmp',value:.012,desc:'Yenilenme etkilerin daha fazla can kazandırır.'},{key:'resourcePerTurn',value:.008,desc:'Her tur ek ruh kaynağı yenilersin.'},{key:'totemDuration',value:1,desc:'Totem alanların bir tur daha uzun kalır.'}],
 echo:[{key:'echoDamage',value:.012,desc:'Yankı vuruşların daha fazla hasar verir.'},{key:'resourceOnEcho',value:.008,desc:'Yankı tetiklendiğinde kaynak kazanırsın.'},{key:'critAfterEcho',value:.008,desc:'Yankıdan sonraki saldırının kritik şansı yükselir.'}],
 combo:[{key:'comboDamage',value:.012,desc:'Farklı dalları zincirlediğinde kombo hasarın artar.'},{key:'resourceOnCombo',value:.008,desc:'Dal değiştirerek kombo kurduğunda kaynak kazanırsın.'},{key:'multiHitDamage',value:.008,desc:'Çok vuruşlu yeteneklerin ek hasar kazanır.'}],
 drain:[{key:'drainAmp',value:.015,desc:'Can çalma yeteneklerin daha fazla can geri kazandırır.'},{key:'lowHealthDamage',value:.012,desc:'Canın azaldıkça saldırıların güçlenir.'},{key:'resourceOnKill',value:.008,desc:'Düşman öldürdüğünde kaynak ve can kazanırsın.'}],
 stance:[{key:'damageReduction',value:.008,desc:'Duruştayken aldığın hasar azalır.'},{key:'counterDamage',value:.012,desc:'Karşı saldırıların daha ağır vurur.'},{key:'lowHealthGuard',value:.012,desc:'Canın kritik seviyeye indiğinde savunman artar.'}],
 companion:[{key:'companionDamage',value:.018,desc:'Yoldaş ve birlikte saldırı hasarın artar.'},{key:'resourceOnPet',value:.008,desc:'Yoldaşın vurduğunda kaynak kazanırsın.'},{key:'petHeal',value:.008,desc:'Yoldaş saldırıları canını yeniler.'}],
 sacrifice:[{key:'hpCostReduction',value:.015,desc:'Can bedelli yetenekler daha az can harcar.'},{key:'bloodDamage',value:.012,desc:'Canını feda ettiğinde kan saldırın güçlenir.'},{key:'lowHealthDamage',value:.012,desc:'Canın azaldıkça saldırıların güçlenir.'}],
 execute:[{key:'executeThreshold',value:.012,desc:'İnfaz yeteneklerin daha yüksek can eşiğinde çalışır.'},{key:'executeDamage',value:.012,desc:'İnfaz vuruşların daha fazla hasar verir.'},{key:'killHeal',value:.012,desc:'İnfazla düşman öldürdüğünde can yenilersin.'}]
};

function pnode(cls,b,j,lv){
 const c=C[cls],key=c[6][(b*2+j)%10],fx=passiveFx(cls,b,j),mode=(MODE_BY_STYLE[cls]||{})[c[5][b]]||'combo',pool=TRAIT_EFFECTS[mode]||TRAIT_EFFECTS.combo,base=Object.assign({},pool[(j+Math.floor(b/3))%3]),seed=b*20+j,classBias=CLASSES.indexOf(cls);
 base.value=(base.key==='statusDuration'||base.key==='totemDuration') ? 0.05+seed*.00005+classBias*.0015 : 0.0012+seed*.000002+classBias*.00015;
 const tr=base,title=c[4][b],traitDesc=tr.desc||TRAIT[key]||'Sınıf ustalığını geliştirir.';
 return{id:'csn_'+cls+'_p'+b+'_'+j,kind:'pas',n:c[0]+' · '+title+' · '+PFX[j],lv,max:1,tier:lv,pos:b*40+j*2+1,req:0,b:'constellation',cls,theme:b,order:j*2+1,d:traitDesc+' '+(TRAIT[key]||'Sınıf ustalığını geliştirir.')+' '+VTEXT[j%10],fx,_reforgeFx:fx,_reforgeTrait:tr,passive:{key:tr.key,value:tr.value,desc:traitDesc}}
}
function anode(cls,b,j,lv){const s=skill(cls,b,j,lv);SKX[s.id]=s;return{id:'csn_'+cls+'_a'+b+'_'+j,kind:'act',act:s.id,n:s.n,lv,max:1,tier:lv,pos:b*40+j*2,req:0,b:'constellation',cls,theme:b,order:j*2,d:s.d,big:j===9||j===19,free:(b===0&&j===0)||(b===1&&j===0)}}
const counts={};
function build(cls){
 const groups=Array.from({length:10},()=>({a:[],p:[]}));for(let b=0;b<10;b++){groups[b].a.push(anode(cls,b,0,1));groups[b].p.push(pnode(cls,b,0,1))}
 let ai=0,pi=0;for(let tier=1;tier<=33;tier++){const n=tier<=31?6:2,lv=Math.min(100,1+tier*3);for(let k=0;k<n;k++){const b=ai%10;groups[b].a.push(anode(cls,b,groups[b].a.length,lv));ai++}for(let k=0;k<n;k++){const b=pi%10;groups[b].p.push(pnode(cls,b,groups[b].p.length,lv));pi++}}
 const all=[];for(const g of groups)all.push(...g.a,...g.p);
 for(let b=0;b<10;b++)for(const t of ['a','p'])for(let j=1;j<groups[b][t].length;j++){
  const x=groups[b][t][j],parents=[];
  const add=q=>{if(q&&q!==x&&q.lv<=x.lv&&!parents.includes(q.id)&&parents.length<3)parents.push(q.id)};
  add(groups[b][t][j-1]);
  if(j%4===2||j%4===0)add(groups[b][t==='a'?'p':'a'][j-1]);
  if(j%5===3)add(groups[(b+1)%10][t][Math.max(0,j-2)]);
  x.parents=parents
}
 const nodes=all.sort((a,b)=>a.lv-b.lv||a.pos-b.pos);T9[cls]=[{k:'constellation',n:C[cls][0]+' · Tek Yetenek Haritası',c:C[cls][2],d:C[cls][3],nodes,tiers:[...new Set(nodes.map(x=>x.lv))],constellation:1}];
 for(const x of nodes){CTALN[x.id]=x;N[x.id]=x}
 SK[cls]=[];for(const g of groups)for(const x of g.a)SK[cls].push(SKX[x.act]);SK[cls].sort((a,b)=>a.lv-b.lv);counts[cls]={active:SK[cls].length,passive:nodes.length-SK[cls].length};
}
for(const cls of CLASSES)build(cls);
const prevCS=classSkills;classSkills=function(p){return p&&C[p.cls]?SK[p.cls]:prevCS.apply(this,arguments)};
const prevHS=heroSkills;heroSkills=function(p){if(!p||!C[p.cls])return prevHS.apply(this,arguments);const out=[];for(const id of p.load||[]){const s=SKX[id];if(!s||s.cls!==p.cls||!p.sk[id]||s.lv>p.lvl)continue;const rank=Math.max(1,p.sk[id]),m=typeof skRankMul==='function'?skRankMul(rank):1,o=Object.assign({},s,{rank});if(o.pow)o.pow=+(o.pow*m).toFixed(3);if(o.heal)o.heal=+(o.heal*m).toFixed(3);out.push(o)}return out};
const prevPV=talPv;talPv=function(p,pv){if(prevPV)prevPV.apply(this,arguments);if(!p||!C[p.cls])return;const x={};for(const id in p.tal||[]){const n=N[id];if(n&&n.kind==='pas'&&n.cls===p.cls&&(p.tal[id]||0)>0)x[n.passive.key]=(x[n.passive.key]||0)+n.passive.value*(p.tal[id]||0)}pv._constellation=x};
talPts=function(p){return Math.max(0,(p&&p.lvl||1)-1)+(p&&p.talB||0)};
talSpent=function(p){let x=0;if(!p||!C[p.cls])return 0;for(const id in p.tal||[]){const n=N[id];if(n&&n.cls===p.cls)x+=Math.max(0,(p.tal[id]||0)-(p.talFree&&p.talFree[id]?1:0))}return x};
function ensure(p){if(!p||!C[p.cls])return;p.tal=p.tal||{};p.talFree=p.talFree||{};p.sk=p.sk||{};p.load=p.load||[];
 if(!p._constellationV){let refund=0;for(const id in p.tal){const old=OLD[id];if(old)refund+=Math.max(0,(p.tal[id]||0)-(p.talFree[id]?1:0))}p.talB=(p.talB||0)+refund;p.tal={};p.talFree={};p.sk={};p.load=[];for(const id in p.ps||[])if(typeof PSX!=='undefined'&&PSX[id]&&PSX[id].cls===p.cls)delete p.ps[id];p.psl=(p.psl||[]).filter(id=>typeof PSX==='undefined'||!PSX[id]||PSX[id].cls!==p.cls);p.sub=null;p.awk=false;p.cq=null;p._constellationV=1}
 for(const n of T9[p.cls][0].nodes)if(n.free&&!p.tal[n.id]){p.tal[n.id]=1;p.talFree[n.id]=1;if(n.act){p.sk[n.act]=1;if(!p.load.includes(n.act)&&p.load.length<loadSlots(p))p.load.push(n.act)}}
 const ok=new Set(SK[p.cls].map(s=>s.id));for(const id in p.sk)if(!ok.has(id)){delete p.sk[id];p.load=p.load.filter(x=>x!==id)}p.load=p.load.filter(id=>!!p.sk[id]);p.sub=null;p.awk=false;p.cq=null
}
t9Ensure=ensure;t9Can=function(p,n){if(!p||!n||n.cls!==p.cls)return'sub';if((p.tal||{})[n.id]>=n.max)return'max';if(p.lvl<n.lv)return'lv';if(n.parents&&n.parents.length&&!n.parents.some(id=>(p.tal||{})[id]>0))return'req';if(talPts(p)-talSpent(p)<=0)return'pt';return'ok'};
if(Array.isArray(SAVEF))for(const k of ['talFree','talB','_constellationV'])if(!SAVEF.includes(k))SAVEF.push(k);
const prevNew=newPlayer;newPlayer=function(){const p=prevNew.apply(this,arguments);ensure(p);recalc(p);p.hp=p.maxHp;p.mp=p.cls==='warrior'?0:p.maxMp;return p};
const prevRestore=restorePlayer;restorePlayer=function(o){const p=prevRestore.apply(this,arguments);if(p){if(!o||o._constellationV!==1)p._constellationV=0;ensure(p);recalc(p);p.hp=Math.min(p.hp,p.maxHp);p.mp=cl(p.mp||0,0,p.maxMp)}return p};
const STATUS_LABEL={burn:'Yanma',poison:'Zehir',bleed:'Kanama',freeze:'Donma',stun:'Sersemletme',sleep:'Uyku',blind:'Körlük',atkup:'Saldırı artışı',atkdn:'Saldırı zayıflığı',defup:'Savunma artışı',defdn:'Savunma açığı',regen:'Yenilenme',haste:'Hız artışı',slow:'Yavaşlama',evade:'Kaçınma',taunt:'Kışkırtma',shield:'Kalkan',focus:'Odak',critup:'Kritik artışı'};
function statusName(k){return STATUS_LABEL[k]||(ST[k]&&ST[k].n)||k}
function detail(n){const p=G.p,r=p.tal[n.id]||0,st=t9Can(p,n),s=n.act&&SKX[n.act],used=r>0;let h='<div class="ct-detail"><div class="ct-dhead"><span class="ct-kind">'+(s?'AKTİF YETENEK':'PASİF USTALIK')+'</span><small>Seviye '+n.lv+' · '+C[n.cls][0]+'</small></div><h3>'+esc(n.n)+'</h3><p>'+esc(n.d)+'</p>';
 if(s){if(s.pow)h+='<div class="ct-stat">Hasar <b>%'+Math.round(s.pow*100)+(s.hits>1?' · '+s.hits+' vuruş':'')+'</b></div>';if(s.heal)h+='<div class="ct-stat">Şifa <b>%'+Math.round(s.heal*100)+'</b></div>';if(s.drain)h+='<div class="ct-stat">Can çalma <b>Hasarın yüzde kırkı</b></div>';if(s.pierce)h+='<div class="ct-stat">Zırh delme <b>%'+Math.round(s.pierce*100)+'</b></div>';if(s.st)h+='<div class="ct-stat">Durum <b>'+s.st.map(x=>statusName(x[0])+' · %'+Math.round(x[1]*100)+' · '+x[2]+' tur').join(' / ')+'</b></div>';if(s.buff)h+='<div class="ct-stat">Destek <b>'+s.buff.map(x=>statusName(x[0])+' · '+x[1]+' tur').join(' / ')+'</b></div>';h+='<div class="ct-stat">Bedel <b>'+s.cost+'</b></div>'}
 else{const fx=n.fx||{},parts=Object.keys(fx).flatMap(k=>k==='el'?Object.keys(fx.el).map(e=>e+' +'+(fx.el[e]*100).toFixed(2)+'%'):[k+' +'+(fx[k]*100).toFixed(2)+'%']),t=n.passive;if(parts.length)h+='<div class="ct-stat">İstatistik <b>'+esc(parts.join(' · '))+'</b></div>';if(t){
  const isTurn=['statusDuration','totemDuration'].includes(t.key);
  const current=!used?'0':isTurn?t.value.toFixed(2)+' tur':(t.value*100).toFixed(2)+'%';
  const next=isTurn?t.value.toFixed(2)+' tur':(t.value*100).toFixed(2)+'%';
  h+='<div class="ct-stat">'+esc(t.desc)+' <b>Şu an '+current+' · Sonraki kademe '+next+'</b></div>'
 }}
 const msg={lv:'Seviye '+n.lv+' olduğunda açılır.',req:'Bağlı önceki düğümü veya komşu yolu aç.',pt:'Yetenek puanın kalmadı.',max:'Bu düğüm zaten açık.'};h+='<div class="ct-detailfoot">'+(st==='ok'?'<button class="btn gold" data-act="tal:'+n.id+'">Mührü uyandır · 1 puan</button>':used?'<span class="ok">Açıldı</span>':'<span class="mt">'+(msg[st]||'Açılamıyor')+'</span>');if(s&&used)h+='<button class="btn sm ghost" data-act="ldo:'+s.id+'">'+(p.load.includes(s.id)?'Yuvadan çıkar':'Yuvaya koy')+'</button>';return h+'</div></div>'}
const W=4800,H=4800,CX=2400,CY=2400;
function loc(n){
 const b=n.theme,j=Math.floor(n.order/2),cluster=Math.floor(j/4),slot=j%4,lane=n.kind==='act'?0:1;
 const base=-Math.PI/2+b*Math.PI*2/10;
 const bend=Math.sin((cluster+1)*.83+b*1.17)*.17+Math.cos((cluster+2)*.57+b*.71)*.055;
 const a=base+bend,r=520+cluster*315+Math.sin(cluster*1.31+b*.63)*32;
 const drift=Math.sin(cluster*.9+b*1.4)*48;
 const cx=CX+Math.cos(a)*r+Math.cos(a+Math.PI/2)*drift;
 const cy=CY+Math.sin(a)*r+Math.sin(a+Math.PI/2)*drift;
 const orbit=65+((slot+lane+cluster)%2)*10,oa=(slot*2+lane)*Math.PI/4+b*.19+cluster*.23;
 return{x:Math.round(cx+Math.cos(oa)*orbit),y:Math.round(cy+Math.sin(oa)*orbit)}
}
for(const c of CLASSES)for(const n of T9[c][0].nodes){const q=loc(n);n.x=q.x;n.y=q.y}
function map(p,sel){const ns=T9[p.cls][0].nodes,edges=[];for(const n of ns)if(!n.parents||!n.parents.length)edges.push('<path d="M '+CX+' '+CY+' Q '+Math.round((CX+n.x)/2)+' '+Math.round((CY+n.y)/2)+' '+n.x+' '+n.y+'" class="ct-edge root"/>');for(const n of ns)for(const id of n.parents||[]){const q=N[id];if(q)edges.push('<path d="M '+q.x+' '+q.y+' Q '+((q.x+n.x)/2)+' '+(((q.y+n.y)/2)-22)+' '+n.x+' '+n.y+'" class="ct-edge'+(p.tal[q.id]&&p.tal[n.id]?' lit':'')+'"/>')}
 let h='<div class="ct-map" style="width:'+W+'px;height:'+H+'px"><svg class="ct-lines" viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'">'+edges.join('')+'</svg><div class="ct-core" style="left:'+(CX-52)+'px;top:'+(CY-52)+'px"><b>'+C[p.cls][1]+'</b><small>'+C[p.cls][0]+'</small></div>';
 for(const n of ns){const rank=p.tal[n.id]||0,state=t9Can(p,n),s=n.act&&SKX[n.act],cl='ct-node '+(s?'active':'passive')+(n.big?' keystone':'')+(rank?' learned':'')+(state==='ok'?' ready':'')+(['lv','req','pt'].includes(state)?' locked':'')+(n.id===sel?' selected':'');const glyph=s?(s._pic==='S_Magic01'?'✧':s._pic==='S_Holy01'?'✚':s._pic==='S_Bow01'?'➶':s._pic==='S_Dagger02'?'†':'⚔'):'◆';h+='<button class="'+cl+'" data-node="'+n.id+'" data-act="t9n:'+n.id+'" aria-label="'+esc(n.n)+' · Seviye '+n.lv+'" style="left:'+n.x+'px;top:'+n.y+'px;--node:'+C[p.cls][2]+'"><span>'+glyph+'</span><small>'+n.n.split(' · ').slice(-1)[0]+'</small>'+(rank?'<i>✓</i>':'')+'</button>'}
 return h+'</div>'}
function view(){if(!G.csView)G.csView={x:-870,y:-980,s:.55};return G.csView}
talHTML=function(){const p=G.p;if(!p||!C[p.cls])return'';ensure(p);let sel=G.t9n;if(!N[sel]||N[sel].cls!==p.cls)sel='csn_'+p.cls+'_a0_0';G.t9n=sel;const V=view(),free=talPts(p)-talSpent(p);
 return '<div class="ct-shell"><div class="ct-toolbar"><div class="ct-brand"><span class="ct-orb">'+C[p.cls][1]+'</span><div><b>'+C[p.cls][0]+' · Savaş Yazgısı</b><small>'+C[p.cls][3]+'</small></div></div><div class="ct-counts"><span><b>'+free+'</b> serbest puan</span><span>Seviye '+p.lvl+'/100</span></div><div class="ct-tools"><button class="btn sm ghost" data-act="cszoom:out">−</button><button class="btn sm ghost" data-act="cszoom:in">+</button><button class="btn sm ghost" data-act="cszoom:home">Merkeze dön</button><button class="btn sm ghost" data-act="talreset"'+(talSpent(p)?'':' disabled')+'>Yeniden şekillendir</button></div></div><div class="ct-legend"><span><i class="act"></i> Savaş yeteneği</span><span><i class="pas"></i> Ustalık mührü</span><span><i class="key"></i> Kadim mühür</span><span>Kollar birbirine açılır; her seçim savaş tarzını değiştirir.</span></div><div class="ct-viewport" id="ctViewport"><div id="ctMapWrap" style="transform:translate('+V.x+'px,'+V.y+'px) scale('+V.s+');width:'+W+'px;height:'+H+'px">'+map(p,sel)+'</div><div id="ctHoverTip" class="ct-hovercard" hidden></div></div></div>'};
talAct=function(k,id){const p=G.p;if(!p||!C[p.cls])return;ensure(p);if(k==='tal'){const n=N[id];if(!n||n.cls!==p.cls||t9Can(p,n)!=='ok'){toast('Bu düğüm henüz açılamıyor');return}p.tal[id]=(p.tal[id]||0)+1;if(n.act){p.sk[n.act]=1;if(!p.load.includes(n.act)){if(p.load.length<loadSlots(p))p.load.push(n.act);else toast('Yetenek açıldı; yuvana ekleyebilirsin.')}}G.t9n=id;blip(680);banner(n.act?'Yeni yetenek açıldı':'Yeni pasif kazanıldı',n.n)}
 else if(k==='talreset'){const price=typeof talResetCost==='function'?talResetCost():100+p.lvl*p.lvl*4;if(p.gold<price){toast('Yeterli altının yok');return}p.gold-=price;for(const x in p.tal){const n=N[x];if(!n||n.cls!==p.cls||n.free)continue;if(n.act){delete p.sk[n.act];p.load=p.load.filter(y=>y!==n.act)}delete p.tal[x]}toast('Yetenek puanların iade edildi.')}
 recalc(p);refreshUI();saveGame()};
const prevAct=act;act=function(a){const s=String(a||'');if(s.startsWith('t9n:')){const id=s.slice(4);if(N[id]&&G.p&&N[id].cls===G.p.cls){G.t9n=id;G._ctOpenTip=id;renderSkills()}return}
 if(s==='cszoom:in'||s==='cszoom:out'||s==='cszoom:home'){const V=view();if(s==='cszoom:home'){V.x=-870;V.y=-980;V.s=.55}else{const z=cl(V.s*(s==='cszoom:in'?1.18:.847),.28,1.25),x=($('ctViewport')?$('ctViewport').clientWidth:900)/2,y=($('ctViewport')?$('ctViewport').clientHeight:550)/2,wx=(x-V.x)/V.s,wy=(y-V.y)/V.s;V.s=z;V.x=x-wx*z;V.y=y-wy*z}renderSkills();return}return prevAct.apply(this,arguments)};
function bind(){const vp=$('ctViewport'),wrap=$('ctMapWrap');if(!vp||!wrap||vp._ctBound)return;vp._ctBound=1;const V=view();let drag=null,hoverId=null;const tip=$('ctHoverTip');
 const showTip=node=>{
  if(!tip||!node)return;const id=node.dataset.node,n=N[id];if(!n)return;
  if(hoverId!==id){hoverId=id;tip.innerHTML=detail(n);tip.hidden=false;tip.style.visibility='hidden'}
  const vr=vp.getBoundingClientRect(),nr=node.getBoundingClientRect();let left=nr.right-vr.left+12,top=nr.top-vr.top;
  const tw=tip.offsetWidth,th=tip.offsetHeight;
  if(left+tw>vp.clientWidth-8)left=nr.left-vr.left-tw-12;
  left=Math.max(8,Math.min(vp.clientWidth-tw-8,left));
  top=Math.max(8,Math.min(vp.clientHeight-th-8,top));
  tip.style.left=left+'px';tip.style.top=top+'px';tip.style.visibility='visible';
};
ctShowSelected=id=>{const node=vp.querySelector('[data-node="'+id+'"]');if(node)showTip(node)};
  vp.addEventListener('pointerover',e=>{const node=e.target.closest&&e.target.closest('.ct-node');if(node)showTip(node)});
 vp.addEventListener('pointermove',e=>{const node=e.target.closest&&e.target.closest('.ct-node');if(node&&hoverId!==node.dataset.node)showTip(node)});
 vp.addEventListener('pointerout',e=>{
   const node=e.target.closest&&e.target.closest('.ct-node'),card=e.target.closest&&e.target.closest('.ct-hovercard');if(!node&&!card)return;
   const next=e.relatedTarget,nextNode=next&&next.closest?next.closest('.ct-node'):null,nextCard=next&&next.closest?next.closest('.ct-hovercard'):null;
   if(!nextNode&&!nextCard){hoverId=null;if(tip)tip.hidden=true}
  });
  vp.addEventListener('focusin',e=>{const node=e.target.closest&&e.target.closest('.ct-node');if(node)showTip(node)});
 vp.addEventListener('focusout',e=>{if(!vp.contains(e.relatedTarget)){hoverId=null;if(tip)tip.hidden=true}});
 vp.addEventListener('pointerdown',e=>{if(e.button!==0||e.target.closest('.ct-node')||e.target.closest('button'))return;drag={x:e.clientX,y:e.clientY,ox:V.x,oy:V.y};vp.classList.add('dragging');vp.setPointerCapture(e.pointerId)});
 vp.addEventListener('pointermove',e=>{if(!drag)return;V.x=drag.ox+e.clientX-drag.x;V.y=drag.oy+e.clientY-drag.y;wrap.style.transform='translate('+V.x+'px,'+V.y+'px) scale('+V.s+')'});
 const stop=()=>{drag=null;vp.classList.remove('dragging')};vp.addEventListener('pointerup',stop);vp.addEventListener('pointercancel',stop);
 vp.addEventListener('wheel',e=>{e.preventDefault();const r=vp.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,wx=(x-V.x)/V.s,wy=(y-V.y)/V.s,z=cl(V.s*(e.deltaY<0?1.09:.917),.28,1.25);V.s=z;V.x=x-wx*z;V.y=y-wy*z;wrap.style.transform='translate('+V.x+'px,'+V.y+'px) scale('+V.s+')'},{passive:false})}
let ctShowSelected=null;const prevRender=renderSkills;renderSkills=function(){prevRender.apply(this,arguments);if(G.skTab==='tal'){bind();if(G._ctOpenTip&&ctShowSelected){const id=G._ctOpenTip;G._ctOpenTip=null;ctShowSelected(id)}}};
const prevConstellationDo=doSpec;
doSpec=async function(u,spec,label,picked){
 const result=await prevConstellationDo.apply(this,arguments),meta=spec&&spec._pathMeta;
 if(u&&u.isP&&meta&&meta.resourceReturn>0){
  if(u.cls==='warrior'&&typeof gainWarriorRage==='function')gainWarriorRage(u,meta.resourceReturn,'talent');
  else if(u.mp!==undefined)u.mp=Math.min(u.maxMp||u.mp,u.mp+meta.resourceReturn);
 }
 return result;
};
const link=document.createElement('link');link.rel='stylesheet';link.href='css/constellation.css';document.head.appendChild(link);
if(typeof classQuestHTML==='function')classQuestHTML=function(){return''};
if(typeof trainerHTML==='function')trainerHTML=function(){return '<div class="qcard"><h6>Yetenek Ustalığı</h6><p class="mt">Tüm aktif yetenekler ve pasif ustalıklar tek sınıf haritasından açılır. Yetenek ekranındaki Yetenek Ağacı sekmesini kullan.</p></div>'};if(G.p&&C[G.p.cls])ensure(G.p);
console.info('[Constellation] 10 class trees loaded',counts);
})();