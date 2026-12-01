/* ==== Eldoria 4.7: sınıfa özel yetenek ağaçları (aktif yetenek açan düğümlerle), hava-savaş etkileşimi ==== */

/* ---------- 1) YETENEK AĞACI ---------- */
// Pasif şablonları: anahtar → [etki, açıklama(kademe başı)]
const TPL={
 a:[{atkP:.02},'Saldırı +%2'],cr:[{crit:1},'Kritik şansı +%1'],cd:[{critd:5},'Kritik hasarı +%5'],fi:[{first:.06},'Savaştaki ilk hamle +%6 hasar'],
 pi:[{pierce:.03},'Düşman savunmasının %3\'ünü yok sayar'],ex:[{exP:.05},'Canı az düşmanlara (infaz) +%5 hasar'],li:[{life:.6},'Verilen hasarın %0.6\'sı can olarak döner'],bo:[{boss:.04},'Boss ve elitlere +%4 hasar'],
 hp:[{hpP:.03},'Can +%3'],df:[{defP:.03},'Savunma +%3'],ev:[{eva:.8},'Kaçınma +%0.8'],th:[{thorns:.03},'Alınan hasarın %3\'ü saldırana yansır'],ct:[{ctr:.025},'%2.5 karşı saldırı şansı'],
 rg:[{regen:.005},'Her tur canın %0.5\'i yenilenir'],po:[{pot:.07},'İksirler +%7 etkili'],lo:[{low:.05},'Canın %35\'in altındayken +%5 hasar'],
 mp:[{mpP:.04},'Kaynak +%4'],mt:[{mpT:.005},'Her tur kaynağın %0.5\'i yenilenir'],wr:[{rageP:.05},'Savaşta kazanılan Öfke +%5'],he:[{heal:.05},'İyileştirme gücü +%5'],st:[{stCh:.05},'Durum etkisi uygulama şansı +%5'],
 dt:[{dot:.08},'Yanık, zehir ve kanama hasarı +%8'],sp:[{spd:1},'Hız +1'],ki:[{kill:.008},'Düşman öldürünce canın %0.8\'i yenilenir'],
 fire:[{el_fire:.03},'Ateş hasarı +%3'],ice:[{el_ice:.03},'Buz hasarı +%3'],thun:[{el_thun:.03},'Şimşek hasarı +%3'],earth:[{el_earth:.03},'Toprak hasarı +%3'],
 wind:[{el_wind:.03},'Rüzgâr hasarı +%3'],holy:[{el_holy:.03},'Kutsal hasar +%3'],dark:[{el_dark:.03},'Karanlık hasar +%3'],phys:[{el_phys:.03},'Fiziksel hasar +%3']};
// Kademe eşikleri (o dalda harcanan puan)
const TREQ=[0,5,10,18,27,37,48];
/* Dal tanımı: ad, renk, simge, 10 pasif [şablon,isim], 2 aktif yetenek.
   Pasif sırası: K1:p0,p1  K2:p2,p3  K3:AKTİF1,p4  K4:p5,p6  K5:p7,p8  K6:p9,(ustalık: aktif1 güçlendirme)  K7:AKTİF2(zirve) */
const CTAL={
 warrior:[
 {k:'arm',n:'Silah Ustalığı',c:'#ff7a5a',p:[['pi','Zırh Yarıcı'],['a','Ağır El'],['cd','Keskin Kenar'],['ex','Cellat'],['dt','Derin Yaralar'],['phys','Çelik Disiplini'],['cr','Savaş Sezgisi'],['bo','Dev Avcısı'],['li','Kan Susuzluğu'],['a','Usta Silahşor']],a1:['Savunma Yarığı','one',{pow:1.35,st:[['defdn',.7,3]]},'Hedefin zırhını açar; sonraki ağır darbeler savunma açığından yararlanır.'],a2:['Cellat Hükmü','one',{pow:2.8,exec:.25,bonus:['bleed',1.3]},'Kanayan veya canı azalmış hedefe bitirici darbe.'],a3:['Kanca Darbesi','one',{pow:1.05,st:[['bleed',.75,3],['defdn',.35,2]]},'Kancalı kesişle kanama açar ve hedefin savunmasını sarsar.'],a4:['Çelik Dönüş','all',{pow:.72,hits:2},'Tüm düşmanları iki aşamalı geniş savuruşla biçer.'],a5:['Kafa Ezici','one',{pow:1.65,bonus:['stun',1.35],st:[['stun',.2,1]]},'Sersemlemiş hedefe ağır bir darbe indirir.']},
 {k:'fury',n:'Berserker',c:'#ffb050',p:[['sp','Kızgın Kan'],['lo','Çaresiz Öfke'],['cr','Kör Öfke'],['wr','Savaş Öfkesi'],['ki','Zafer Sarhoşluğu'],['dt','Kana Susamışlık'],['fire','Kızıl Ruh'],['cd','Katliam'],['li','Kana Doymayan'],['a','Savaş Çılgını']],a1:['Kanlı Hiddet','one',{pow:1.15,st:[['bleed',.75,3]]},'Öfkeni tek hedefe boşaltır; kanama başlatır.'],a2:['Kızıl Kasırga','all',{pow:1.15,hits:2,st:[['bleed',.6,3]]},'İki dalgalı fiziksel alan saldırısı; her vuruş kanama bırakabilir.'],a3:['Çılgın Kesik','one',{pow:.58,hits:3,bonus:['bleed',1.25]},'Kanayan hedefe üç hızlı kesik indirir.'],a4:['Kan Hasadı','all',{pow:.82,drain:1,st:[['bleed',.35,2]]},'Birden fazla düşmana saldırır; verdiği gerçek hasarın bir kısmını canına çevirir.'],a5:['Ölüm Dansı','one',{pow:.48,hits:5,exec:.2,bonus:['bleed',1.3]},'Kanayan veya canı azalmış hedefe beş vuruşluk ölüm kombosu.']},
 {k:'prot',n:'Muhafız',c:'#8ac8ff',p:[['hp','Kalın Deri'],['df','Demir Duruş'],['th','Diken Zırh'],['ct','Karşı Saldırı'],['rg','Yaralara Alışkın'],['po','Sahra Hekimi'],['ev','Kalkan Refleksi'],['hp','Dağ Gibi'],['df','Kale Duvarı'],['lo','Son Direniş']],a1:['Kalkan Duvarı','allies',{buff:[['shield',3],['defup',3]]},'Takım için savunma hattı kurar.'],a2:['Yıkılmaz Bekçi','self',{buff:[['taunt',3],['defup',4],['regen',3],['shield',3]]},'Düşman baskısını üstüne çeker ve dayanır.'],a3:['Kalkan Çarpması','one',{pow:1.1,st:[['stun',.35,1],['defdn',.35,2]]},'Kalkanınla hedefi sersemletip savunmasını düşürür.'],a4:['Meydan Oku','all',{pow:.45,st:[['atkdn',.45,2]]},'Tüm düşmanların saldırı gücünü kısa süreliğine azaltır.'],a5:['Karşı Darbe','one',{pow:1.9,pierce:.25,buff:[['defup',2]]},'Savunma hattını korurken karşı saldırı yaparsın.']}],
 mage:[
  {k:'fire',n:'Ateş',c:'#ff7a3a',p:[['fire','Kor Kalp'],['cr','Kıvılcım'],['dt','Yakıcı Alev'],['fire','Alev Ustası'],['cd','Patlama'],['st','Tutuşturucu'],['fi','Ateş Topu Açılışı'],['fire','Cehennem Ateşi'],['bo','Ejder Avcısı'],['cd','Süpernova']],
   a1:['Yanardağ','all',{pow:1.35,el:'fire',st:[['burn',.7,3]]},'Lav fışkırır, herkesi yakar.'],a2:['Güneş Patlaması','all',{pow:2.6,el:'fire',bonus:['burn',1.4]},'Yanan düşmanlara ×1.4 güneş patlaması.']},
  {k:'frost',n:'Buz',c:'#7fd8ff',p:[['ice','Soğuk Kalp'],['df','Buz Zırhı'],['st','Donduran Dokunuş'],['ice','Kış Bilgesi'],['hp','Buzul Bedeni'],['ex','Paramparça'],['mt','Kar Taneleri'],['ice','Ebedi Kış'],['ev','Ayaz Sisi'],['pi','Buz Mızrağı']],
   a1:['Buz Hapsi','one',{pow:1.2,el:'ice',st:[['freeze',.75,1]]},'Hedefi buz içine hapseder.'],a2:['Kutup Fırtınası','all',{pow:2.1,el:'ice',st:[['freeze',.35,1],['slow',.8,3]]},'Dondurucu bir fırtına koparır.']},
  {k:'arc',n:'Arkan',c:'#c8a0ff',p:[['mp','Derin Kaynak'],['mt','Akış'],['dark','Gölge Bilgisi'],['st','Lanet Ustası'],['thun','Fırtına Bilgisi'],['a','Saf Güç'],['mp','Sonsuz Kuyu'],['dark','Boşluk'],['cr','Kehanet'],['sp','Zaman Bükme']],
   a1:['Mana Kalkanı','self',{buff:[['shield',4],['focus',4]],mpgain:.15},'Kalkan ve odak kazanır, kaynak toplar.'],a2:['Boşluk Yarığı','all',{pow:2.4,el:'dark',st:[['defdn',.8,3]]},'Gerçekliği yırtar, savunmaları çökertir.']}],
 ranger:[
  {k:'mark',n:'Nişancılık',c:'#ffd27a',p:[['cr','Keskin Göz'],['a','Gergin Kiriş'],['cd','Ölümcül Atış'],['pi','Delici Uç'],['fi','Pusu'],['bo','Büyük Av'],['cr','Kartal Gözü'],['ex','Son Ok'],['cd','Kalbe Nişan'],['phys','Uzun Menzil']],
   a1:['Nişancı Atışı','one',{pow:2.2,el:'phys'},'Uzun hazırlık, kusursuz atış.'],a2:['Ölüm Oku','one',{pow:3.8,el:'phys',bonus:['bleed',1.4]},'Kanayan hedefe ×1.4 öldürücü ok.']},
  {k:'beast',n:'Vahşi Doğa',c:'#7cd24a',p:[['earth','Toprak Ruhu'],['dt','Zehirli Uç'],['st','Avcı İçgüdüsü'],['li','Yırtıcı'],['earth','Kök Bağı'],['dt','Kara Zehir'],['rg','Orman Nefesi'],['wind','Rüzgâr Ruhu'],['ki','Av Hırsı'],['a','Sürü Lideri']],
   a1:['Engerek Atışı','all',{pow:.9,el:'earth',st:[['poison',.8,4]]},'Zehirli oklar yağdırır.'],a2:['Doğanın Gazabı','all',{pow:2.2,el:'earth',bonus:['poison',1.4]},'Zehirlilere ×1.4 doğa öfkesi.']},
  {k:'surv',n:'Hayatta Kalma',c:'#9cf0c4',p:[['ev','Gölgede Adım'],['hp','Sert Yaşam'],['sp','Hafif Ayak'],['ct','Geri Çekil ve Vur'],['rg','Kamp Ateşi'],['po','Bitki Bilgisi'],['ev','Duman Bombası'],['df','Deri Zırh'],['lo','Köşeye Sıkışmış'],['wind','Rüzgâr Gibi']],
   a1:['Kapan Tuzağı','all',{pow:.8,st:[['slow',.9,3],['stun',.25,1]]},'Ayakları tuzağa düşürür.'],a2:['Hayalet Adım','self',{buff:[['evade',4],['haste',4],['critup',4]]},'Görünmez gibi hızlanır.']}],
 rogue:[
  {k:'assn',n:'Suikast',c:'#7cd24a',p:[['dt','Zehir Ustası'],['cr','Hançer Ucu'],['st','Sinsi Zehir'],['ex','Gırtlak'],['cd','Ölümcül'],['dt','Kara Lotus'],['fi','Sessiz Ölüm'],['cr','Zayıf Nokta'],['bo','Kral Katili'],['ex','Son Nefes']],
   a1:['Zehirli Hançer','one',{pow:1.4,st:[['poison',1,4]]},'Kesin zehirleyen hançer.'],a2:['Ölüm İşareti','one',{pow:3.5,bonus:['poison',1.5]},'Zehirli hedefe ×1.5 ölüm darbesi.']},
  {k:'shad',n:'Gölge',c:'#b070ff',p:[['ev','Gölge Örtüsü'],['dark','Karanlık Bıçak'],['sp','Gece Adımı'],['ev','Duman'],['dark','Gölge Ustası'],['cr','Arkadan Vuruş'],['ct','Hayalet Karşılık'],['dark','Boşluk Hançeri'],['mt','Sessizlik'],['a','Karanlığın Efendisi']],
   a1:['Gölge Dansı','all',{pow:1.1,el:'dark',hits:2},'Gölgeden gölgeye sıçrayarak keser.'],a2:['Ay Tutulması','all',{pow:2.5,el:'dark',st:[['blind',.7,3]]},'Işığı yutar, herkesi kör eder.']},
  {k:'outl',n:'Haydut',c:'#ff9a5a',p:[['a','Sokak Dövüşü'],['li','Yağmacı'],['sp','Kaçak'],['dt','Kirli Bıçak'],['cr','Ucuz Numara'],['ki','Ganimetçi'],['a','Haydut Reisi'],['lo','Zor Durumda'],['po','Kaçak İksir'],['cd','Kirli Oyun']],
   a1:['Bıçak Yelpazesi','all',{pow:1,st:[['bleed',.6,3]]},'Her yöne bıçak fırlatır.'],a2:['Kanlı Bayram','all',{pow:2.3,bonus:['bleed',1.4]},'Kanayanlara ×1.4 vahşi saldırı.']}],
 cleric:[
  {k:'holy',n:'Kutsal Işık',c:'#fff2b0',p:[['holy','Işığın Sesi'],['cr','İlahi Kıvılcım'],['holy','Kutsal Ateş'],['st','Yargı'],['bo','Şeytan Avcısı'],['holy','Güneş Rahibi'],['cd','Gazap'],['pi','Arındırıcı Işık'],['fi','Şafak'],['holy','Cennetin Eli']],
   a1:['Kutsal Mızrak','one',{pow:2,el:'holy',st:[['blind',.5,2]]},'Işıktan bir mızrak fırlatır.'],a2:['Kıyamet Işığı','all',{pow:2.4,el:'holy'},'Gökyüzü açılır, ışık yağar.']},
  {k:'heal',n:'Şifa',c:'#6cf08a',p:[['he','Şifacı Eller'],['mp','Derin İnanç'],['he','Merhamet'],['rg','Yenilenme Duası'],['mt','Huzur'],['he','Kutsal Dokunuş'],['po','Kutsal Su'],['hp','Sağlam İman'],['he','Mucize'],['rg','Hayat Pınarı']],
   a1:['Yenilenme Pınarı','allies',{heal:.7,buff:[['regen',4]]},'Takımı iyileştirir, yenilenme verir.'],a2:['Mucize','allies',{heal:1.8,cure:1},'Tüm takımı tamamen arındırır ve iyileştirir.']},
  {k:'disc',n:'Disiplin',c:'#8ac8ff',p:[['df','Kutsal Zırh'],['hp','İman Kalkanı'],['th','Kefaret'],['ev','Koruyucu Melek'],['ct','Ceza'],['df','Mabet Duvarı'],['lo','Şehitlik'],['hp','Dayanıklılık'],['mp','Disiplin'],['df','Değişmez İman']],
   a1:['Işık Kalkanı','allies',{buff:[['shield',3]]},'Tüm takıma ışık kalkanı.'],a2:['Kutsal Sığınak','allies',{buff:[['shield',4],['defup',4],['regen',3]]},'Takımı dokunulmaz kılar.']}],
 lancer:[
  {k:'drag',n:'Ejder',c:'#ff7a3a',p:[['fire','Ejder Kanı'],['a','Ejder Gücü'],['fire','Alev Nefesi'],['cr','Ejder Gözü'],['dt','Kızgın Pul'],['bo','Ejder Avcısı'],['wind','Kanat Rüzgârı'],['fire','Ejder Ateşi'],['cd','Ejder Pençesi'],['a','Ejder Lordu']],
   a1:['Ejder Dalışı','one',{pow:2.1,el:'fire',st:[['burn',.6,3]]},'Gökten alevli bir dalış.'],a2:['Ejder Nefesi','all',{pow:2.3,el:'fire',bonus:['burn',1.3]},'Yanan düşmanlara ×1.3 ejder ateşi.']},
  {k:'pierce',n:'Delici',c:'#ffd27a',p:[['pi','Delici Uç'],['cr','Hassas Hamle'],['pi','Zırh Delen'],['cd','Ölümcül Uç'],['fi','Hücum'],['ex','Bitirici'],['sp','Seri Hamle'],['phys','Mızrak Ustası'],['cr','Kusursuz Hamle'],['pi','Kalkan Kıran']],
   a1:['Delip Geçen','all',{pow:1.3,st:[['defdn',.7,3]]},'Sıra sıra düşmanı deler geçer.'],a2:['Yıldırım Hamlesi','one',{pow:3.3,el:'thun',hits:2},'Şimşek hızında iki hamle.']},
  {k:'guard',n:'Bekçi',c:'#8ac8ff',p:[['df','Kalkan Duruşu'],['ct','Karşı Hamle'],['hp','Bekçi Bedeni'],['th','Mızrak Duvarı'],['ct','Uyanık'],['df','Siper'],['rg','Nöbet'],['hp','Yenilmez'],['ev','Savuşturma'],['lo','Son Kale']],
   a1:['Savunma Hattı','allies',{buff:[['defup',3],['shield',2]]},'Takımın önüne mızrak duvarı çeker.'],a2:['Karşı Atak Duruşu','self',{buff:[['taunt',3],['defup',4],['critup',4]]},'Gelen her saldırıya hazır.']}],
 druid:[
  {k:'nat',n:'Doğa',c:'#7cd24a',p:[['earth','Toprak Ana'],['dt','Diken'],['earth','Kök Salma'],['st','Sarmaşık'],['dt','Zehirli Spor'],['earth','Kadim Orman'],['hp','Ağaç Kabuğu'],['st','Doğanın Laneti'],['earth','Yer Sarsıntısı'],['ki','Döngü']],
   a1:['Sarmaşık Hapsi','all',{pow:.9,el:'earth',st:[['slow',.9,3],['poison',.5,3]]},'Sarmaşıklar düşmanları sarar.'],a2:['Deprem','all',{pow:2.5,el:'earth',st:[['stun',.3,1]]},'Yer yarılır.']},
  {k:'storm',n:'Fırtına',c:'#ffe24a',p:[['thun','Şimşek Ruhu'],['wind','Rüzgâr Ruhu'],['cr','Yıldırım Çarpması'],['thun','Fırtına Gözü'],['sp','Rüzgâr Adımı'],['cd','Gök Gürültüsü'],['wind','Kasırga'],['thun','Fırtına Lordu'],['st','Elektrik'],['mt','Fırtına Akışı']],
   a1:['Yıldırım Yağmuru','all',{pow:1.3,el:'thun',st:[['stun',.2,1]]},'Gökten şimşekler yağar.'],a2:['Ay Ateşi','all',{pow:2.4,el:'thun',bonus:['wet',1.5]},'Islak düşmanlara ×1.5 yıldırım.']},
  {k:'grow',n:'Yenilenme',c:'#6cf08a',p:[['he','Şifa Kökü'],['rg','Yeşeren'],['mp','Doğa Kaynağı'],['he','Çiçek Açan'],['rg','Hayat Ağacı'],['mt','Özsu'],['po','Bitki Bilgisi'],['he','Bahar'],['hp','Kadim Kabuk'],['he','Yaşam Tohumu']],
   a1:['Bahar Yağmuru','allies',{heal:.8,buff:[['regen',4]]},'Şifalı bir yağmur yağdırır.'],a2:['Hayat Ağacı','allies',{heal:1.5,buff:[['regen',5],['defup',3]]},'Takımı kadim ağacın gölgesine alır.']}],
 monk:[
  {k:'wind',n:'Rüzgâr',c:'#9cf0c4',p:[['sp','Hafif Ayak'],['ev','Rüzgâr Gibi'],['wind','Rüzgâr Avucu'],['ev','Yaprak Dansı'],['sp','Fırtına Adımı'],['wind','Hava Ustası'],['ct','Akış Karşılığı'],['cr','Hızlı El'],['ev','Gölgesiz'],['wind','Tayfun']],
   a1:['Kasırga Tekmesi','all',{pow:1.1,el:'wind',hits:2},'Dönerek iki kez tekmeler.'],a2:['Bin El','one',{pow:1,el:'wind',hits:5},'Göz açıp kapayıncaya kadar beş darbe.']},
  {k:'iron',n:'Demir Yumruk',c:'#ffb050',p:[['a','Demir Yumruk'],['cr','Basınç Noktası'],['cd','Kırıcı'],['pi','Kemik Kıran'],['phys','Taş Avuç'],['fi','İlk Darbe'],['ex','Son Söz'],['bo','Dev Deviren'],['cd','Ejder Yumruğu'],['a','Usta']],
   a1:['Kırıcı Yumruk','one',{pow:2,st:[['stun',.4,1],['defdn',.6,3]]},'Savunmayı kıran yumruk.'],a2:['Yedi Kapı','one',{pow:4,bonus:['stun',1.5]},'Sersem hedefe ×1.5 son darbe.']},
  {k:'peace',n:'Huzur',c:'#6cf08a',p:[['rg','İç Huzur'],['hp','Sağlam Beden'],['he','Chi Akışı'],['mt','Nefes'],['df','Taş Beden'],['rg','Meditasyon'],['po','Bitki Çayı'],['he','Şifalı Avuç'],['hp','Dağ Gibi'],['lo','Bilgelik']],
   a1:['Chi Dalgası','allies',{heal:.7,buff:[['haste',3]]},'Takıma chi akıtır.'],a2:['Aydınlanma','self',{buff:[['focus',5],['regen',5],['critup',5],['haste',4]]},'Zihin ve beden bir olur.']}]
};
for(const k in NEWC){const N=NEWC[k];CTAL[k]=CTAL[N.base].map(B=>Object.assign({},B,{n:N.br[B.k]||clRenName(k,B.n),p:B.p.map(([t,n])=>[N.el[t]||t,clRenName(k,n)]),a1:[clRenName(k,B.a1[0]),B.a1[1],clRenOpt(k,B.a1[2]),clRenName(k,B.a1[3])],a2:[clRenName(k,B.a2[0]),B.a2[1],clRenOpt(k,B.a2[2]),clRenName(k,B.a2[3])]}))}
// Düğümleri oluştur
const CTALN={};
for(const cls in CTAL)CTAL[cls].forEach((B,bi)=>{const nodes=[];const P=B.p;const mk=(i,tier)=>{const [t,nm]=P[i],T=TPL[t];return {id:'t_'+cls+'_'+B.k+'_'+i,n:nm,fx:T[0],d:T[1],max:tier>=5?3:5,tier}};
 nodes.push(mk(0,0),mk(1,0),mk(2,1),mk(3,1));
 const aid='T_'+cls+'_'+B.k+'_1',bid='T_'+cls+'_'+B.k+'_2';
 nodes.push({id:'t_'+cls+'_'+B.k+'_A1',n:B.a1[0],act:aid,max:1,tier:2,d:'Aktif yetenek: '+B.a1[3]},mk(4,2));
 nodes.push(mk(5,3),mk(6,3),mk(7,4),mk(8,4),mk(9,5));
 nodes.push({id:'t_'+cls+'_'+B.k+'_M',n:B.a1[0]+' Ustalığı',sk:aid,fx:{},max:3,tier:5,d:B.a1[0]+' %12 daha güçlü'});
 nodes.push({id:'t_'+cls+'_'+B.k+'_A2',n:B.a2[0],act:bid,max:1,tier:6,d:'Zirve yeteneği: '+B.a2[3]});
 B.nodes=nodes;nodes.forEach(n=>{n.b=B.k;n.cls=cls;n.req=TREQ[n.tier];CTALN[n.id]=n});
 // Aktif yetenekleri tanımla; Savaşçı dallarında üç ek aktif düğüm bulunur.
 const lvA=18,lvB=55;defSk(cls,[[aid,B.a1[0],lvA,.2,B.a1[1],B.a1[2],B.a1[3]],[bid,B.a2[0],lvB,.32,B.a2[1],B.a2[2],B.a2[3]]],'tal');
 SKX[aid].tn='t_'+cls+'_'+B.k+'_A1';SKX[bid].tn='t_'+cls+'_'+B.k+'_A2';SKX[aid].talB=B.n;SKX[bid].talB=B.n;
 if(cls==='warrior'&&B.a3&&B.a4&&B.a5){
  const extra=[['A3',B.a3,28,.22,3],['A4',B.a4,38,.28,4],['A5',B.a5,50,.34,5]];
  for(const [tag,A,lv,cost,tier] of extra){const sid='T_'+cls+'_'+B.k+'_'+tag,nid='t_'+cls+'_'+B.k+'_'+tag;
   const node={id:nid,n:A[0],act:sid,max:1,tier,d:'Aktif yetenek: '+A[3],b:B.k,cls,req:TREQ[tier]};nodes.push(node);CTALN[nid]=node;
   defSk(cls,[[sid,A[0],lv,cost,A[1],A[2],A[3]]],'tal');SKX[sid].tn=nid;SKX[sid].talB=B.n;
  }
 }
}); // CTAL[cls].forEach
for(const c in SK)SK[c].length=0;for(const id in SKX){const s=SKX[id];(SK[s.cls]=SK[s.cls]||[]).push(s)}for(const c in SK)SK[c].sort((a,b)=>a.lv-b.lv);
// Ağaç puanı: Sv 5'ten itibaren seviye başı 1 + her 3 Gök Parçası 1
talPts=p=>Math.max(0,p.lvl-9)+Math.floor(Object.keys(p.shards||{}).length/3);
talSpent=(p,b)=>Object.keys(p.tal||{}).filter(id=>CTALN[id]&&CTALN[id].cls===p.cls&&(!b||CTALN[id].b===b)).reduce((a,id)=>a+p.tal[id],0);
function talPv(p,pv){const T=p.tal||{};for(const id in T){const N=CTALN[id];if(!N||N.cls!==p.cls||!N.fx)continue;for(const k in N.fx){const v=N.fx[k]*T[id];if(k.startsWith('el_')){pv.el=pv.el||{};const e=k.slice(3);pv.el[e]=(pv.el[e]||0)+v}else pv[k]=(pv[k]||0)+v}}}
// sınıf yetenek listesi: ağaçtan açılan aktifler dahil
{const _cs=classSkills;classSkills=function(p){return _cs(p).concat(SK[p.cls].filter(s=>s.group==='tal'&&p.tal&&p.tal[s.tn]))}}
// ustalık düğümü: ilgili aktif yetenek güçlenir; ağaç yeteneğinin kademesi oyuncu seviyesine göre gelir
{const _hs=heroSkills;heroSkills=function(p){const L=_hs(p);for(const o of L){const b=SKX[o.id];if(!b||b.group!=='tal')continue;const m=Object.values(CTALN).find(n=>n.sk===o.id);const r=m?(p.tal[m.id]||0):0;if(r){const k=1+.12*r;if(o.pow)o.pow=+(o.pow*k).toFixed(2);if(o.heal)o.heal=+(o.heal*k).toFixed(2)}}return L}}
function talTreeIcon(id){const s=SKX[id];return s?icoHTML(skillIcon(s,CLS[G.p.cls].style),40):''}
talHTML=function(){const p=G.p,T=p.tal||(p.tal={}),free=talPts(p)-talSpent(p),tree=CTAL[p.cls];
 let h='<div class="talhead"><div><b class="gold">'+free+'</b> boş puan <span class="mt">· Sv 5\'ten itibaren her seviye 1 puan, Sv 30\'dan sonra her 5 seviyede 1 ek puan · 3. kademe (10 puan) ilk aktif, 4–6. kademeler ek aktif yetenekler, 7. kademe (48 puan) zirve yeteneği</span></div><button class="btn sm ghost" data-act="talreset"'+(talSpent(p)?'':' disabled')+'>Sıfırla ('+fmtN(talResetCost())+' altın)</button></div>';
 if(p.lvl<10)h+='<p class="mt">Yetenek ağacı <b>Seviye 10</b>\'da açılır.</p>';
 h+='<div class="talg">';
 for(const B of tree){const sp=talSpent(p,B.k);h+='<div class="talb" style="--tc:'+B.c+'"><h4>'+B.n+' <small>'+sp+' puan</small></h4>';
  for(let t=0;t<TREQ.length;t++){const ns=B.nodes.filter(n=>n.tier===t),lock=sp<TREQ[t];h+='<div class="talrow'+(lock?' lk':'')+'"><span class="talreq" title="Bu kademe için dalda '+TREQ[t]+' puan gerekir">'+TREQ[t]+'</span>';
   for(const n of ns){const r=T[n.id]||0,can=!lock&&r<n.max&&free>0&&p.lvl>=10;const isA=!!n.act;
    h+='<button class="taln'+(isA?' tact':'')+(r?' on':'')+(lock?' lock':'')+(r>=n.max?' max':'')+'" data-act="tal:'+n.id+'"'+(can?'':' disabled')+(isA?' data-skt="'+n.act+'"':' data-tx="'+txa(n.n+' — '+n.d+(n.max>1?' (kademe başına)':''))+'"')+'>'+(isA?talTreeIcon(n.act):'')+'<span class="tt"><b>'+n.n+'</b><small>'+n.d+'</small></span><i>'+r+'/'+n.max+'</i></button>'}
   h+='</div>'}
  h+='</div>'}
 return h+'</div>'};
talAct=function(k,v){const p=G.p;p.tal=p.tal||{};
 if(k==='tal'){const N=CTALN[v];if(!N||N.cls!==p.cls||p.lvl<10)return;const free=talPts(p)-talSpent(p),r=p.tal[v]||0;if(free<=0||r>=N.max||talSpent(p,N.b)<N.req)return;p.tal[v]=r+1;blip(620);
  if(N.act){p.sk[N.act]=Math.max(1,p.sk[N.act]||0);const max=loadSlots(p);if(p.load.length<max&&!p.load.includes(N.act))p.load.push(N.act);banner('Yeni Yetenek!',SKX[N.act].n);sfx('fanfare-short',.4)}}
 else if(k==='talreset'){const c=talResetCost();if(p.gold<c){toast('Yeterli altının yok');return}p.gold-=c;for(const id in p.tal){const N=CTALN[id];if(N&&N.act){delete p.sk[N.act];p.load=p.load.filter(x=>x!==N.act)}}p.tal={};toast('Yetenek ağacı sıfırlandı, puanlar geri verildi')}
 recalc(p);refreshUI();saveGame()};
// eski (sınıfsız) ağaç puanları geçersiz: kayıt yüklenince temizlenir
function talMigrate(p){if(!p||!p.tal)return;for(const id in p.tal)if(!CTALN[id]||CTALN[id].cls!==p.cls)delete p.tal[id]}
setInterval(()=>{try{if(G.p&&!G.p._talMig){G.p._talMig=1;talMigrate(G.p);recalc(G.p)}}catch(e){}},500);

/* ---------- 2) YETENEK USTASI EKRANI (yeniden tasarım) ---------- */
const TGTN={one:'Tek hedef',all:'Tüm düşmanlar',self:'Kendisi',ally:'Tek dost',allies:'Tüm takım',dead:'Düşen dost'};
function skState(p,s){const r=p.sk[s.id]||0;if(r>=SKRANK)return['max','Ustalaştın'];const need=s.lv+(r?r*4:0);if(s.group==='tal'&&!r)return['tal','Ağaçtan açılır'];if(p.lvl<need)return['lock','Sv '+need+' gerekli'];return[r?'up':'new',r?'Geliştirilebilir':'Öğrenilebilir']}
function skNumRows(s,r){if(!r)return null;const m=skRankMul(r),o=[];if(s.pow)o.push(['Güç','×'+(s.pow*m).toFixed(2)+(s.hits>1?' ×'+s.hits:'')]);if(s.heal)o.push(['İyileştirme','×'+(s.heal*m).toFixed(2)]);if(s.revive)o.push(['Diriltme','%'+Math.round(Math.min(1,s.revive*m)*100)+' can']);
 o.push(['Maliyet',s.cost+' '+CLS[G.p.cls].res]);const cd=typeof skBaseCd==='function'?skBaseCd(s):0;o.push(['Bekleme',cd?cd+' tur':'yok']);if(s.st)s.st.forEach(x=>o.push([ST[x[0]].n,'%'+Math.round(Math.min(1,x[1]*(1+(r-1)*.05))*100)+' · '+x[2]+' tur']));if(s.buff)o.push(['Etki',s.buff.map(b=>ST[b[0]].n+' '+b[1]+'t').join(', ')]);return o}
function trainerHTML(){const p=G.p,tab=G.trTab||'act';const all=classSkills(p);const cnt=all.filter(s=>{const st=skState(p,s)[0];return (st==='new'||st==='up')&&p.gold>=skPrice(s,p.sk[s.id]||0)}).length;
 const pss=Object.values(PSX).filter(x=>x.cls===p.cls).sort((a,b)=>a.lv-b.lv),pcnt=pss.filter(s=>!p.ps[s.id]&&p.lvl>=s.lv&&p.gold>=psPrice(s)).length;
 let h='<div class="tabs"><button class="tab'+(tab==='act'?' on':'')+'" data-act="trtab:act">Aktif Yetenekler'+(cnt?' <b class="gold">('+cnt+')</b>':'')+'</button><button class="tab'+(tab==='pas'?' on':'')+'" data-act="trtab:pas">Pasif Yetenekler'+(pcnt?' <b class="gold">('+pcnt+')</b>':'')+'</button><button class="tab'+(tab==='cls'?' on':'')+'" data-act="trtab:cls">Sınıf Ustalığı</button></div>';
 if(tab==='cls')return h+classQuestHTML();
 if(tab==='pas'){const sel=PSX[G.trPs]||pss.find(s=>!p.ps[s.id])||pss[0];G.trPs=sel&&sel.id;
  h+='<div class="trwrap"><div class="trlist"><div class="trgrid">';
  for(const s of pss){const has=p.ps[s.id],on=p.psl.includes(s.id),lk=p.lvl<s.lv;h+='<button class="trc ps'+(sel&&sel.id===s.id?' sel':'')+(lk?' lk':'')+(has?' has':'')+'" data-act="trps:'+s.id+'">'+icoHTML(has?'ring_purple':'ring_gold',34)+'<span class="tt"><b>'+s.n+'</b><small>'+(has?'✓ Etkin':lk?'Sv '+s.lv+' gerekli':fmtN(psPrice(s))+' altın')+'</small></span></button>'}
  h+='</div></div>';
  if(sel){const has=p.ps[sel.id],on=p.psl.includes(sel.id),pr=psPrice(sel),lk=p.lvl<sel.lv;h+='<div class="trdet"><div class="trdh">'+icoHTML('ring_purple',56)+'<div><h4>'+sel.n+'</h4><span class="stag">Pasif</span><span class="stag">Sv '+sel.lv+'</span></div></div>'+
   '<div class="trbox"><small>Bu pasif ne yapar?</small><b>'+sel.d+'</b></div>'+
   '<div class="sact">'+(has?'<span class="ok">✦ Öğrenildi</span>':'<button class="btn gold big2" data-act="learnps:'+sel.id+'"'+(lk||p.gold<pr?' disabled':'')+'>Öğren · '+fmtN(pr)+' altın</button>'+(lk?'<p class="bad small">Seviye '+sel.lv+' gerekli</p>':p.gold<pr?'<p class="bad small">Altının yetmiyor</p>':''))+'</div></div>'}
  return h+'</div>'}
 // aktifler
 const f=G.trF||'all',list=all.filter(s=>{const st=skState(p,s)[0];return f==='all'||(f==='can'&&(st==='new'||st==='up'))||(f==='lock'&&(st==='lock'||st==='tal'))||(f==='max'&&st==='max')});
 const sel=SKX[G.trSel]&&all.includes(SKX[G.trSel])?SKX[G.trSel]:(list.find(s=>{const st=skState(p,s)[0];return st==='new'||st==='up'})||list[0]||all[0]);G.trSel=sel&&sel.id;
 h+='<div class="trwrap"><div class="trlist"><div class="sfil">'+[['all','Tümü'],['can','Öğrenilebilir'],['lock','Kilitli'],['max','Usta']].map(x=>'<button class="tab'+(f===x[0]?' on':'')+'" data-act="trf:'+x[0]+'">'+x[1]+'</button>').join('')+'</div><div class="trgrid">';
 for(const s of list){const r=p.sk[s.id]||0,[st,stn]=skState(p,s),ec=EL[s.el]&&s.pow?EL[s.el].c:'#e3bf6a';
  h+='<button class="trc st_'+st+(sel&&sel.id===s.id?' sel':'')+'" style="--ec:'+ec+'" data-act="trsel:'+s.id+'">'+icoHTML(skillIcon(s,CLS[p.cls].style),34)+'<span class="tt"><b>'+s.n+'</b><span class="pips">'+Array.from({length:SKRANK},(_,i)=>'<i class="'+(i<r?'on':'')+'"></i>').join('')+'</span><small>'+stn+'</small></span></button>'}
 h+='</div></div>';
 if(sel){const r=p.sk[sel.id]||0,[st]=skState(p,sel),pr=skPrice(sel,r),need=sel.lv+(r?r*4:0),ec=EL[sel.el]&&sel.pow?EL[sel.el].c:'#e3bf6a',cur=skNumRows(sel,r),nx=r<SKRANK?skNumRows(sel,r+1):null;
  h+='<div class="trdet" style="--ec:'+ec+'"><div class="trdh">'+icoHTML(skillIcon(sel,CLS[p.cls].style),56)+'<div><h4>'+sel.n+'</h4>'+(sel.pow?'<span class="stag" style="color:'+ec+'">'+(EL[sel.el]?EL[sel.el].n:'Fiziksel')+'</span>':'')+((TGTN[sel.tgt]||'').toLowerCase()===String(skType(sel)).toLowerCase()?'':'<span class="stag">'+(TGTN[sel.tgt]||sel.tgt)+'</span>')+(sel.group==='tal'?'<span class="stag tl">Ağaç: '+sel.talB+'</span>':'')+'<span class="stag">Kademe '+r+'/'+SKRANK+'</span></div></div><p class="sdd">'+sel.d+'</p>';
  h+='<div class="trcmp"><div><small>'+(r?'ŞU AN · K'+r:'HENÜZ ÖĞRENİLMEDİ')+'</small>'+(cur?cur.map(x=>'<p><span>'+x[0]+'</span><b>'+x[1]+'</b></p>').join(''):'<p class="mt">—</p>')+'</div>'+(nx?'<i class="arr">➜</i><div class="nx"><small>'+(r?'GELİŞTİRİNCE · K'+(r+1):'ÖĞRENİNCE · K1')+'</small>'+nx.map((x,i)=>{const ch=cur&&cur[i]&&cur[i][1]!==x[1];return '<p'+(ch?' class="up"':'')+'><span>'+x[0]+'</span><b>'+x[1]+(ch?' ▲':'')+'</b></p>'}).join('')+'</div>':'')+'</div>';
  h+='<p class="mt small">Her kademe gücü/iyileştirmeyi <b>%12</b> artırır ve durum etkisi şansını yükseltir. Kademe 3 ve 5\'te Yetenekler (K) ekranında <b>uzmanlaşma</b> seçimi açılır.</p>';
  h+='<div class="sact">'+(st==='max'?'<span class="ok">✦ Bu yeteneği ustalaştın</span>':st==='tal'?'<span class="mt">Bu yetenek Yetenek Ağacı\'ndaki <b>'+sel.talB+'</b> dalından açılır.</span>':'<button class="btn gold big2" data-act="learn:'+sel.id+'"'+(st==='lock'||p.gold<pr?' disabled':'')+'>'+(r?'Geliştir':'Öğren')+' · '+fmtN(pr)+' altın</button>'+(st==='lock'?'<p class="bad small">Seviye '+need+' gerekli (şu an '+p.lvl+')</p>':p.gold<pr?'<p class="bad small">'+fmtN(pr-p.gold)+' altın eksik</p>':''))+'</div></div>'}
 return h+'</div>'}

/* ---------- 3) HAVA DURUMU ↔ SAVAŞ ---------- */
WX.clear.fx={fire:.1};
// durum etkisi şansı çarpanları (+%) ve hava kaynaklı rastgele etkiler
const WXST={clear:{burn:.2},rain:{burn:-.5,freeze:.15},storm:{stun:.35,burn:-.3},snow:{freeze:.35,slow:.25,burn:-.2},fog:{blind:.35,sleep:.2},sand:{blind:.25,slow:.15},ash:{burn:.35,poison:.15,freeze:-.4}};
const WXPROC={rain:['wet',.15,3,'Yağmur hedefi ıslattı'],storm:['stun',.06,1,'Şimşek çarptı'],snow:['slow',.1,2,'Kar ayakları ağırlaştırdı'],sand:['blind',.07,2,'Kum gözlere doldu'],ash:['burn',.08,2,'Kızgın kül tutuştu']};
const wxKey=()=>(G.wx&&G.wx.k)||'clear';
function wxActive(){return !G.rift}
{const _as=applySt;applySt=function(t,spec,src){if(!wxActive()||!spec)return _as.apply(this,arguments);const M=WXST[wxKey()]||{};let sp=spec;
  if(spec.st){sp=Object.assign({},spec,{st:spec.st.map(([k,c,d])=>[k,Math.max(0,c*(1+(M[k]||0))),d])})}
  const r=_as.call(this,t,sp,src);
  const P=WXPROC[wxKey()];if(P&&spec.pow>0&&t&&t.alive&&!(t.st&&t.st[P[0]])&&Math.random()<P[1]*(t.boss?.5:1)){t.st[P[0]]=P[2];popup(t,ST[P[0]]?ST[P[0]].n:P[0],'#9ad0ff',14)}
  return r}}
function wxBattleLines(){const k=wxKey(),W=WX[k]||WX.clear,f=Object.assign({},W.fx);if(isNight()){f.dark=(f.dark||0)+.2;f.holy=(f.holy||0)-.1}const out=[];
 for(const e in f)if(f[e])out.push('<span class="'+(f[e]>0?'up':'dn')+'">'+(EL[e]?EL[e].n:e)+' hasarı '+(f[e]>0?'+':'')+Math.round(f[e]*100)+'%</span>');
 const M=WXST[k]||{};for(const s in M)out.push('<span class="'+(M[s]>0?'up':'dn')+'">'+(ST[s]?ST[s].n:s)+' şansı '+(M[s]>0?'+':'')+Math.round(M[s]*100)+'%</span>');
 const P=WXPROC[k];if(P)out.push('<span class="up">Vuruşlar %'+Math.round(P[1]*100)+' ihtimalle '+(ST[P[0]]?ST[P[0]].n:P[0])+' etkisi verir</span>');
 if(isNight())out.push('<span>Gece: karanlık güçlenir, ışık zayıflar</span>');return out}
function wxChipUpd(){const bt=$('bt');if(!bt||bt.hidden)return;let c=$('btWx');if(!c){c=document.createElement('div');c.id='btWx';c.className='hit';bt.appendChild(c)}
 if(G.rift){c.hidden=true;return}c.hidden=false;const k=wxKey(),W=WX[k]||WX.clear,sig=k+isNight();if(c._s===sig)return;c._s=sig;
 const ic=k==='clear'?(isNight()?'☾':'☀'):W.ic;c.innerHTML='<b>'+ic+' '+(k==='clear'&&!isNight()?'Güneşli':W.n)+(isNight()?' · Gece':'')+'</b><div class="wxl">'+wxBattleLines().join('')+'</div>'}
// savaş menüsündeki yeteneklere hava rozeti
function wxBadges(){const cmd=$('btCmd');if(!cmd||G.rift)return;cmd.querySelectorAll('.bsk[class*="el_"]:not([data-wx])').forEach(b=>{b.dataset.wx=1;const m=/el_(\w+)/.exec(b.className);if(!m)return;const v=wxMul(m[1]);if(Math.abs(v-1)<.01)return;const i=document.createElement('i');i.className='wxb '+(v>1?'up':'dn');i.textContent=(v>1?'▲':'▼')+Math.round(Math.abs(v-1)*100)+'%';i.title='Hava etkisi';b.appendChild(i)})}
setInterval(()=>{try{if(G.bt){wxChipUpd();wxBadges()}}catch(e){}},250);

/* ---------- 4) ALT HUD v2: ortada menü madalyonları, sağ altta yetenek + iksir kutusu ---------- */
const HUDMENU2=[['inv','Karakter','C','c_plate_iron'],['skills','Yetenekler','K','tome2'],['team','Takım','T','s_crusader'],['quest','Görevler','L','mat_scroll'],['map','Harita','M','mat_map'],['bes','Yaratıklar','B','mat_horn'],['ach','Başarımlar','J','h_crown_gold'],['recall','Kampa Dön','H','orb_purple'],['menu','Menü','Esc','ring_gold']];
const POTD={hp:'Canının %45\'ini yeniler',mp:'Kaynağının %50\'sini yeniler',cure:'Tüm kötü etkileri (zehir, yanık, sersemlik…) siler',rev:'Savaşta düşen bir dostu %50 canla diriltir',elixir:'Tüm takımın canını ve kaynağını tamamen yeniler'};
buildBar=function(){const p=G.p;if(!p)return;
 if(!$('bar')._v2){$('bar')._v2=1;$('bar').className='mnubar';$('bar').innerHTML=HUDMENU2.map(m=>'<button class="mdl'+(m[0]==='recall'?' rc':'')+'" data-act="'+m[0]+'" data-lbl="'+m[1]+'"><span class="ring">'+icoFill(m[3])+'</span><em>'+m[2]+'</em><b>'+m[1]+'</b></button>').join('')}
 let d=$('skdock');if(!d){d=document.createElement('div');d.id='skdock';d.className='hit';$('hud').appendChild(d)}
 const max=loadSlots(p),kk=p.load.join(',')+max+'|'+['hp','mp','cure','rev','elixir'].map(k=>p.pot[k]||0).join(',');if(d._k===kk)return;d._k=kk;
 let s='<div class="skh">HAZIR YETENEKLER</div><div class="skg">';for(let i=0;i<max;i++){const id=p.load[i],sk=id&&SKX[id];s+='<button class="slot sk'+(sk?' el_'+(sk.el||'phys'):' empty')+'" data-act="skills"'+(sk?' data-skt="'+id+'"':' data-tx="Boş yuva"')+'>'+(sk?icoFill(skillIcon(sk,CLS[p.cls].style)):'')+'<em class="key">'+(i+1)+'</em>'+(sk?'<span class="skn"><b>'+esc(sk.n)+'</b><small>'+(typeof elName==='function'&&sk.pow?elName(sk.el||'phys'):skType(sk))+'</small></span>':'<span class="skn"><small>boş yuva</small></span>')+'</button>'}
 s+='</div><div class="skh">İKSİRLER</div><div class="skg pots">';[['hp','Z'],['mp','X'],['cure','V'],['rev',''],['elixir','']].forEach(([k,key])=>{const n=p.pot[k]||0;s+='<button class="slot pot'+(n?'':' none')+'" '+(key?'data-act="pot:'+k+'"':'')+' data-tx="'+POTN[k]+(key?' ('+key+')':'')+' — '+POTD[k]+(key?'':' · yalnızca savaşta')+' · Elinde: '+n+'">'+icoFill(POTICON[k])+(key?'<em class="key">'+key+'</em>':'')+'<b class="cnt">'+n+'</b></button>'});
 d.innerHTML=s+'</div>'};

// ruhlar kaldırıldı
setInterval(()=>{try{if(G.p&&G.p.summons&&G.p.summons.length)G.p.summons=[]}catch(e){}},1000);

/* ---------- 5) MESLEKLER: TARİF SİSTEMİ ---------- */
// Tarifle üretilen eşyalar: oyuncu seviyesi+3 eşya seviyesi (kuşanılabilir), nadirlik tabanı, garanti yuva, %10 güçlü statlar.
const RTIER=[{n:'Bakır',r:1},{n:'Demir',r:2},{n:'Mithril',r:2},{n:'Adamantit',r:3},{n:'Yıldız',r:3}];
const RSLOT={weapon:'Silah',offhand:'Yan El',helm:'Miğfer',chest:'Zırh',legs:'Pantolon',boots:'Çizme',gloves:'Eldiven',ring:'Yüzük',amulet:'Kolye'};
const RCPS={};for(let t=1;t<=5;t++)for(const s in RSLOT){const jw=s==='ring'||s==='amulet';
 RCPS['r'+t+'_'+s]={id:'r'+t+'_'+s,t,s,m:0,n:RTIER[t-1].n+' '+RSLOT[s],prof:jw?'jewel':'smith',lv:(t-1)*8+(jw?2:0),rar:RTIER[t-1].r,sock:1,cost:Math.round(80*t*t+60)};
 RCPS['m'+t+'_'+s]={id:'m'+t+'_'+s,t,s,m:1,n:'Usta '+RTIER[t-1].n+' '+RSLOT[s],prof:jw?'jewel':'smith',lv:(t-1)*8+4,rar:Math.min(4,RTIER[t-1].r+1),sock:2,cost:Math.round(160*t*t+120)}}
function rcpMats(R){const t=R.t,ore=NODEK.ore.mats[t-1],wd=NODEK.wood.mats[t-1],hb=NODEK.herb.mats[t-1],o={};const jw=R.prof==='jewel';
 if(jw){o[ore]=3+t;o[hb]=3+t}else if(R.s==='weapon'){o[ore]=5+t*2;o[wd]=3+t}else{o[ore]=4+t*2;o[wd]=2+t}
 if(R.m){o['Güçlendirme Taşı']=1+t;o[jw?NODEK.ore.mats[Math.min(4,t)]:hb]=2+t}return o}
const rcpKnown=(p,id)=>!!(p.rcp&&p.rcp[id]);
function rcpLearn(id,src){const p=G.p;p.rcp=p.rcp||{};if(p.rcp[id]||!RCPS[id])return false;p.rcp[id]=1;const R=RCPS[id];
 G.notify&&notify(R.m?'rcpM':'rcp','📜 Tarif öğrenildi',R.n+(src?' · '+src:''));if(!G.notify)toast('📜 Tarif öğrenildi: '+R.n,true);return true}
// başlangıç tarifleri
setInterval(()=>{try{const p=G.p;if(p&&!p.rcp){p.rcp={};['weapon','chest'].forEach(s=>p.rcp['r1_'+s]=1)}}catch(e){}},700);
// usta tarifler: elitler, nadir yaratıklar, saha bossları ve bosslardan düşer
{const _rd=rollDrops;rollDrops=function(f){const r=_rd.apply(this,arguments);try{if(f&&!f.added&&G.p){const ch=f.boss?.6:f.d.fb?.35:f.d.rare?.25:f.d.evt?.3:f.elite?.015:0;if(ch&&Math.random()<ch){const t=nodeTier(),L=Object.keys(RSLOT).map(s=>'m'+t+'_'+s).filter(id=>!rcpKnown(G.p,id));if(L.length)setTimeout(()=>rcpLearn(pick(L),f.d.n.split(',')[0]+' düşürdü'),900)}}}catch(e){}return r}}
function rcpCraftable(p,R){const M=rcpMats(R),P=profGet(R.prof);return P.lv>=R.lv&&p.gold>=R.cost&&Object.keys(M).every(m=>(p.mats[m]||0)>=M[m])}
function rcpHTML(){const p=G.p,ilv=Math.max(1,p.lvl+3),sel=G.rcSel&&RCPS[G.rcSel]&&rcpKnown(p,G.rcSel)?RCPS[G.rcSel]:null;
 const known=Object.keys(p.rcp||{}).map(id=>RCPS[id]).filter(Boolean).sort((a,b)=>b.t-a.t||b.m-a.m||a.s.localeCompare(b.s));
 let h='<p class="mt">Tarifle üretilen eşyalar <b>senin seviyene göre</b> (eşya Sv '+ilv+') dökülür, nadirliği tarife göre <b>garantilidir</b>, statları %10 güçlüdür ve <b>mücevher yuvasıyla</b> gelir. Tarifleri Zanaatkâr satar; <b>Usta Tarifler</b> elitlerden, nadir yaratıklardan ve bosslardan düşer.</p>';
 h+='<div class="trwrap"><div class="trlist"><div class="trgrid">';if(!known.length)h+='<p class="mt">Henüz tarifin yok.</p>';
 for(const R of known){const ok=rcpCraftable(p,R);h+='<button class="trc'+(G.rcSel===R.id?' sel':'')+(ok?' st_new':'')+'" style="--ec:'+RAR[R.rar].c+'" data-act="rcsel:'+R.id+'">'+icoHTML(R.prof==='jewel'?'ring_gold':R.s==='weapon'?'w_arming_steel':'c_plate_iron',34)+'<span class="tt"><b style="color:'+RAR[R.rar].c+'">'+(R.m?'★ ':'')+R.n+'</b><small>'+(ok?'Üretilebilir':PROFN[R.prof]+' '+R.lv)+'</small></span></button>'}
 h+='</div></div>';const S=sel||known[0];
 if(S){const M=rcpMats(S),P=profGet(S.prof),ok=rcpCraftable(p,S);h+='<div class="trdet" style="--ec:'+RAR[S.rar].c+'"><div class="trdh">'+icoHTML(S.prof==='jewel'?'ring_gold':S.s==='weapon'?'w_arming_steel':'c_plate_iron',56)+'<div><h4 style="color:'+RAR[S.rar].c+'">'+(S.m?'★ ':'')+S.n+'</h4><span class="stag">'+RSLOT[S.s]+'</span><span class="stag">Kademe '+S.t+'</span><span class="stag">'+PROFN[S.prof]+' '+S.lv+'</span></div></div>';
  h+='<div class="trbox"><small>Ne üretir?</small><b style="color:'+RAR[S.rar].c+'">En az '+RAR[S.rar].n+'</b> · eşya seviyesi <b>'+ilv+'</b> · <b>'+S.sock+'</b> mücevher yuvası · statlar +%10'+(S.m?'<br><span class="mt">Usta tarif: bir üst nadirlik ve çift yuva.</span>':'')+'</div>';
  h+='<div class="rmats">'+Object.keys(M).map(m=>{const have=p.mats[m]||0;return '<div class="'+(have>=M[m]?'ok':'dn')+'">'+icoHTML(matIcon(m),22)+'<span>'+m+'</span><b>'+have+' / '+M[m]+'</b></div>'}).join('')+'<div class="'+(p.gold>=S.cost?'ok':'dn')+'"><span>Altın</span><b>'+fmtN(S.cost)+'</b></div></div>';
  h+='<div class="sact"><button class="btn gold big2" data-act="rcraft:'+S.id+'"'+(ok?'':' disabled')+'>Üret</button>'+(P.lv<S.lv?'<p class="bad small">'+PROFN[S.prof]+' seviyesi '+S.lv+' gerekli (şu an '+P.lv+')</p>':'')+'</div></div>'}
 return h+'</div>'}
function rcpShopHTML(){const p=G.p,T=nodeTier();let h='<p class="mt">Bu bölgede Kademe '+T+'\'e kadar tarif satılır. Usta tarifler satılmaz; zorlu düşmanlardan düşer.</p><div class="shoplist">';
 for(let t=1;t<=T;t++)for(const s in RSLOT){const R=RCPS['r'+t+'_'+s],kn=rcpKnown(p,R.id),pr=Math.round(R.cost*1.5);h+='<div class="shoprow">'+icoHTML('mat_scroll',28)+'<div class="sn"><b style="color:'+RAR[R.rar].c+'">Tarif: '+R.n+'</b><small class="mt">En az '+RAR[R.rar].n+' · '+PROFN[R.prof]+' '+R.lv+'</small></div>'+(kn?'<span class="ok">Biliyorsun</span>':'<button class="btn sm" data-act="rcbuy:'+R.id+'"'+(p.gold<pr?' disabled':'')+'>'+fmtN(pr)+' altın</button>')+'</div>'}
 return h+'</div>'}
{const _ch=craftHTML;craftHTML=function(){const tab=G.crTab||'alch';let h=_ch.apply(this,arguments);
 h=h.replace('⚔ Eşya Dök','⚔ Tarifle Üret').replace('</div>','<button class="tab'+(tab==='rshop'?' on':'')+'" data-act="crtab:rshop">📜 Tarif Satın Al</button></div>');
 if(tab==='forge'||tab==='rshop'){const i=h.indexOf('<div class="profs">'),j=h.indexOf('</div>',i)+6;const head=h.slice(0,j);return head+(tab==='forge'?rcpHTML():rcpShopHTML())}return h}}
function rcpAct(k,v){const p=G.p;
 if(k==='rcsel')G.rcSel=v;
 else if(k==='rcbuy'){const R=RCPS[v];if(!R||rcpKnown(p,v))return;const pr=Math.round(R.cost*1.5);if(p.gold<pr)return;p.gold-=pr;rcpLearn(v,'satın alındı');sfx('gold')}
 else if(k==='rcraft'){const R=RCPS[v];if(!R||!rcpKnown(p,v)||!rcpCraftable(p,R))return;const M=rcpMats(R);for(const m in M)p.mats[m]-=M[m];p.gold-=R.cost;
  const P=profGet(R.prof),bonus=P.lv*.004;const w=[0,0,0,0,0,0];for(let r=R.rar;r<=5;r++)w[r]=r===R.rar?70:r===R.rar+1?22+P.lv*.4+bonus*100:r===R.rar+2?3+P.lv*.1:0;
  const it=genItem(p.lvl+3,rollW(w),R.s,p.cls);for(const k2 in it.st)it.st[k2]=typeof it.st[k2]==='number'?+(it.st[k2]*1.1).toFixed(it.st[k2]%1?1:0):it.st[k2];
  it.sock=Math.max(it.sock||0,Math.min(maxSock(it)+1,R.sock));it.gems=it.gems||[];it.crafted=1;it.name=(it.name.includes(',')?it.name.split(', ')[1]:'Usta İşi '+it.base);it.value=Math.round(it.value*1.2);
  giveItem(it);profXp(R.prof,8+R.t*4+(R.m?6:0),PROFN[R.prof]);dailyAdd('craft',1);sfx('mace');toast('Döküldü: <span style="color:'+RAR[it.rar].c+'">'+it.name+'</span>',true)}
 recalc(p);refreshUI();saveGame()}

/* ---------- 6) OLAY BİLDİRİMLERİ: olaya göre süslü ama küçük kartlar ---------- */
const NTK={rare:{ic:'★',c:'#c07cff',l:'NADİR YARATIK'},gob:{ic:'◉',c:'#ffcf4a',l:'HAZİNE'},shrine:{ic:'✦',c:'#7fe0ff',l:'SUNAK'},merch:{ic:'⚖',c:'#7be07b',l:'GEZGİN TÜCCAR'},
 night:{ic:'☾',c:'#9aa8ff',l:'GECE'},dawn:{ic:'☀',c:'#ffc870',l:'ŞAFAK'},inv:{ic:'⚔',c:'#ff6a4a',l:'İSTİLA'},boss:{ic:'☠',c:'#ff4d6d',l:'BOSS'},zone:{ic:'⌖',c:'#e3bf6a',l:'BÖLGE'},
 lvl:{ic:'▲',c:'#ffe48a',l:'SEVİYE'},skill:{ic:'✧',c:'#ffd27a',l:'YENİ YETENEK'},rcp:{ic:'📜',c:'#e8d8b0',l:'TARİF'},rcpM:{ic:'📜',c:'#ffb84a',l:'USTA TARİF'},gather:{ic:'⛏',c:'#9af0ff',l:'MESLEK'},fish:{ic:'🐟',c:'#ffae3a',l:'EFSANEVİ'},
 rift:{ic:'♜',c:'#c8a0ff',l:'KADİM KAPI'},buff:{ic:'⬆',c:'#8af0a8',l:'KUTSAMA'},epic:{ic:'✺',c:'#ff9a2e',l:'DESTANSI'},ach:{ic:'🏆',c:'#ffd76a',l:'BAŞARIM'},info:{ic:'◆',c:'#e3bf6a',l:''}};
function ntKind(t,s){const x=(t||'')+' '+(s||'');if(/Başarı/.test(s||''))return'ach';if(/^★|Nadir/.test(t))return'rare';if(/^◉|Goblin/.test(x))return'gob';if(/^✦|Sunak|sunak/.test(x))return'shrine';if(/^⚖|Tüccar/.test(x))return'merch';
 if(/^☾|Gece/.test(t))return'night';if(/^☀|Şafak/.test(t))return'dawn';if(/İstila|istila|^⚔/.test(x))return'inv';if(/^☠|düştü|Boss|BOSS/.test(x))return'boss';if(/Yeni Yetenek/i.test(t))return'skill';
 if(/SEVİYE|Seviye \d|^Sv /.test(t))return'lvl';if(/Zengin Damar/.test(t))return'gather';if(/BALIK|🐟/.test(x))return'fish';if(/Zindan|Kule|Kat/.test(x))return'rift';if(/İksiri|dakika|Kutsama/.test(x))return'buff';
 if(/UYANIŞ|EFSANE|Yıldız/.test(x))return'epic';if(G.Z&&(t===G.Z.name||(G.W&&G.W.regions&&G.W.regions.some(r=>r.name===t))))return'zone';return'info'}
function notify(kind,t,s){const ui=$('ui');if(!ui)return;let box=$('ntfs');if(!box){box=document.createElement('div');box.id='ntfs';ui.appendChild(box)}
 const K=NTK[kind]||NTK.info;const d=document.createElement('div');d.className='ntf k-'+kind;d.style.setProperty('--nc',K.c);
 d.innerHTML='<i class="ni">'+K.ic+'</i><div class="nt">'+(K.l?'<em>'+K.l+'</em>':'')+'<b>'+esc(String(t||'').replace(/^[★◉✦⚖☾☀☠⚔🐟]\s*/,''))+'</b>'+(s?'<small>'+esc(s)+'</small>':'')+'</div>';
 box.prepend(d);while(box.children.length>3)box.lastChild.remove();const life=['rare','boss','gob','inv','epic','fish'].includes(kind)?6000:4500;setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),450)},life)}
G.notify=1;
banner=function(t,s){notify(ntKind(t,s),t,s)};

/* ---------- 7) SAVAŞ EKRANI v2 ---------- */
// zemin halkaları: aktif birim altın, takım mavi, düşman kırmızı; limit dolunca kahraman altın alev
function drawBtRing(c,u,x,y){const bt=G.bt;if(!bt)return;const act=bt.active===u,rw=u.side==='e'?Math.max(34,monW(u.d,u.sc)*.46):40,ry=rw*.3;
 const col=act?'255,214,110':u.side==='p'?'110,170,255':u.boss?'255,70,90':'255,110,90';c.save();
 c.globalAlpha=act?.55+Math.sin(G.t*6)*.2:.28;c.strokeStyle='rgba('+col+',1)';c.lineWidth=act?3:2;c.beginPath();c.ellipse(x,y+2,rw,ry,0,0,TAU);c.stroke();
 if(act){c.globalAlpha=.18;c.fillStyle='rgba('+col+',1)';c.fill();c.globalAlpha=.5;c.lineWidth=1;c.beginPath();c.ellipse(x,y+2,rw+8+Math.sin(G.t*6)*3,ry+3,0,0,TAU);c.stroke()}
 if(u.isP&&bt.limit>=100){c.globalCompositeOperation='lighter';c.globalAlpha=.35+Math.sin(G.t*8)*.15;glowXY(c,x,y-50,90,'rgba(255,200,80,.5)');if(Math.random()<.4)bt.fx&&G.parts&&G.parts.push({x:x+rnd(-30,30),y:y-rnd(0,90),vx:rnd(-10,10),vy:-rnd(40,90),life:.8,max:.8,col:pick(['#ffe48a','#ffb84d','#fff']),sz:3,ng:1})}
 c.restore()}
// arka plan: arena zemini, ufuk sisi, kenar karartması
const BGC2={};
{const _bb=battleBg;battleBg=function(){const th=(G.bt&&G.bt.bg)||G.Z.theme;if(BGC2[th])return BGC2[th];const base=_bb();const cv=mk(VW,VH),c=cv.getContext('2d');c.drawImage(base,0,0);
  let g;c.save();c.translate(640,485);c.scale(1,.3);g=c.createRadialGradient(0,0,40,0,0,600);g.addColorStop(0,'rgba(255,240,200,.16)');g.addColorStop(.7,'rgba(255,240,200,.05)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,600,0,TAU);c.fill();c.restore();
 g=c.createLinearGradient(0,VH-170,0,VH);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=g;c.fillRect(0,VH-170,VW,170);
 g=c.createLinearGradient(0,0,0,120);g.addColorStop(0,'rgba(0,0,0,.45)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,VW,120);
 BGC2[th]=cv;return cv}}
// sıra çizelgesi: portreli madalyonlar
function ordPortrait(cv,u){const c=cv.getContext('2d'),W=cv.width;c.clearRect(0,0,W,W);c.imageSmoothingEnabled=false;
 if(u.side==='p'){const f=charFaceCanvas(u.ch,W);if(f)c.drawImage(f,0,0)}else{const h1=monH(u.d,1),sc=Math.min(1.4,(W*1.25)/Math.max(10,h1));c.save();c.beginPath();c.arc(W/2,W/2,W/2,0,TAU);c.clip();drawMon(c,u.d,W/2,W/2+h1*sc*.42,sc,-1,{t:0});c.restore()}}
{const _ub=updBattleUI;updBattleUI=function(){_ub.apply(this,arguments);const bt=G.bt;if(!bt)return;
 const ord=[bt.active].concat(bt.order).filter(u=>u&&u.alive).slice(0,9),key=ord.map(u=>(u.uid||(u.uid=Math.random()))+'').join(',');const el=$('btOrder');
 if(el._k2!==key){el._k2=key;el.className='ordv2';el.innerHTML='<b class="ol">SIRA</b>'+ord.map((u,i)=>'<div class="oq '+u.side+(i===0?' now':'')+(u.boss?' boss':'')+'" data-tx="'+txa(u.name+' · Sv '+u.lvl)+'"><canvas width="'+(i===0?56:40)+'" height="'+(i===0?56:40)+'"></canvas>'+(i===0?'<em>ŞİMDİ</em>':'')+'</div>'+(i===0?'<i class="osep">❯</i>':'')).join('');
  const cs=el.querySelectorAll('canvas');ord.forEach((u,i)=>{try{ordPortrait(cs[i],u)}catch(e){}})}
 // limit küresi
 const lb=$('limBox');if(lb){if(!lb._v2){lb._v2=1;lb.className='lim2';lb.innerHTML='<i id="limF" hidden></i><div class="lorb"><i id="limF2"></i><span id="limT"></span></div><b>LİMİT</b><small id="limN"></small>'}
  const v=Math.floor(bt.limit);lb.style.setProperty('--lv',v);$('limT').textContent=v>=100?'HAZIR':v+'%';$('limN').textContent=heroLimit(G.p).n;const full=v>=100;if(full&&!lb.classList.contains('full')){sfx('magic-holy-1',.5);popup&&bt.heroes[0]&&popup(bt.heroes[0],'LİMİT HAZIR!','#ffd76a',20)}lb.classList.toggle('full',full)}}}
// limit düğmesi: ana menüde geniş, parlayan
{const _sm=showMenu;showMenu=function(mode){_sm.apply(this,arguments);const b=$('btCmd')&&$('btCmd').querySelector('.bcm.blimit');if(b){b.innerHTML='<i class="lsh"></i><span class="lt">✦ '+heroLimit(G.p).n+' ✦</span><small>Limit dolu — ultimate yeteneğini kullan!</small>';b.closest('.bgrid')&&b.closest('.bgrid').prepend(b)}}}

/* ---------- 8) DENGE: 1-100 yayılım ---------- */
// zorluk rengi (WoW mantığı): kırmızı çok güçlü, turuncu güçlü, sarı denk, yeşil kolay, gri önemsiz
function lvlCol(L){const p=G.p;if(!p)return'#f6ecd0';const d=L-p.lvl;return d>=5?'#ff4a3a':d>=3?'#ff9a2a':d>=-2?'#ffe14a':d>=-7?'#6fdc6f':'#9a9a9a'}
// pasif yetenekler 1-100 arasına yayılır
for(const id in PSX){const s=PSX[id];if(s.lv>1&&!s._sc){s._sc=1;s.lv=Math.min(95,Math.round(s.lv*1.75))}}
// düşmanlar daha dayanıklı ve sert
{const _fs=foeStats;foeStats=function(d,L,elite){const o=_fs.apply(this,arguments),k=Math.min(1,(L+2)/12);o.maxHp=Math.round(o.maxHp*(1+.2*k));o.atk=Math.round(o.atk*(1+(d.boss?.06:.2)*k));if(d.boss)o.maxHp=Math.round(o.maxHp*.92);return o}}
// tecrübe kazancı azaltıldı
{const _xf=xpFor;xpFor=function(){return Math.max(1,Math.round(_xf.apply(this,arguments)*.72))}}
// yetenek maliyetleri: kaynak yönetimi önemli olsun (iksirlerin anlamı olsun)
for(const id in SKX){const s=SKX[id];if(s.cost&&!s._cs){s._cs=1;s.cost=Math.round(s.cost*1.35)}}

/* ---------- 9) KADİM SETLER (6 parça, sınıfsız, seviye bandlı) ---------- */
const CSETS={
 gezgin:{n:'Yeşil Gezgin',lv:[8,20],c:'#5fe0a0',b:[[2,{hpP:.08},'Can +%8'],[4,{atkP:.06},'Saldırı +%6'],[6,{regen:.012,spd:2},'Her tur canın %1.2\'si yenilenir, hız +2']]},
 kurt:{n:'Kurt Avcısı',lv:[18,32],c:'#e0c070',b:[[2,{crit:4},'Kritik şansı +%4'],[4,{critd:15},'Kritik hasarı +%15'],[6,{first:.25,atkP:.08},'İlk hamle +%25 hasar, saldırı +%8']]},
 bekci:{n:'Demir Bekçi',lv:[28,42],c:'#a8c8e8',b:[[2,{defP:.1},'Savunma +%10'],[4,{hpP:.12},'Can +%12'],[6,{thorns:.08,low:.12},'Hasarın %8\'i yansır, canın azken +%12 hasar']]},
 firtina:{n:'Fırtına Çağıran',lv:[38,52],c:'#ffe24a',b:[[2,{el_thun:.1,el_wind:.1},'Şimşek ve rüzgâr hasarı +%10'],[4,{mpP:.15,mpT:.01},'Kaynak +%15, tur başı +%1 kaynak'],[6,{stCh:.2,crit:4},'Durum etkisi şansı +%20, kritik +%4']]},
 golge:{n:'Gölge Pençe',lv:[48,62],c:'#b070ff',b:[[2,{eva:4},'Kaçınma +%4'],[4,{crit:6},'Kritik şansı +%6'],[6,{dot:.3,life:2},'Yanık/zehir/kanama +%30, can çalma +%2']]},
 ejder:{n:'Ejder Kanı',lv:[58,72],c:'#ff7a3a',b:[[2,{el_fire:.15},'Ateş hasarı +%15'],[4,{atkP:.1},'Saldırı +%10'],[6,{boss:.15,pierce:.1},'Bosslara +%15, savunma delme +%10']]},
 kutsal:{n:'Kutsal Muhafız',lv:[68,82],c:'#fff2b0',b:[[2,{heal:.15},'İyileştirme +%15'],[4,{hpP:.15,defP:.1},'Can +%15, savunma +%10'],[6,{regen:.015,pot:.3},'Yenilenme +%1.5, iksirler +%30']]},
 kiyamet:{n:'Kıyamet Habercisi',lv:[80,100],c:'#ff4d6d',b:[[2,{atkP:.1},'Saldırı +%10'],[4,{critd:25,crit:6},'Kritik +%6, kritik hasarı +%25'],[6,{exP:.15,el_fire:.08,el_ice:.08,el_thun:.08,el_dark:.08,el_holy:.08,el_earth:.08,el_wind:.08},'İnfaz +%15, tüm element hasarı +%8']]}};
const CSETSLOT={weapon:'Kılıcı',helm:'Tacı',chest:'Zırhı',legs:'Dizlikleri',boots:'Çizmeleri',gloves:'Eldivenleri'};
function csetFor(L){const ks=Object.keys(CSETS);return ks.find(k=>L>=CSETS[k].lv[0]&&L<=CSETS[k].lv[1])||(L<8?null:ks[ks.length-1])}
function makeCSetItem(key,L){const S=CSETS[key],p=G.p,slot=pick(Object.keys(CSETSLOT));const it=genItem(cl(L,S.lv[0],S.lv[1]+3),3,slot,p.cls);it.cset=key;it.name=S.n+' '+(slot==='weapon'?nounOf(it):(nounOf(it)||CSETSLOT[slot]));return it}
function csetCount(p){const o={};for(const s of SLOTS){const it=p.eq[s];if(it&&it.cset)o[it.cset]=(o[it.cset]||0)+1}return o}
{const _tp=talPv;talPv=function(p,pv){_tp.apply(this,arguments);const C=csetCount(p);for(const k in C){const S=CSETS[k];if(!S)continue;for(const [n,fx] of S.b)if(C[k]>=n)for(const x in fx){if(x.startsWith('el_')){pv.el=pv.el||{};const e=x.slice(3);pv.el[e]=(pv.el[e]||0)+fx[x]}else pv[x]=(pv[x]||0)+fx[x]}}}}
{const _it=itemTipHTML;itemTipHTML=function(it){let h=_it(it);if(it&&it.cset&&CSETS[it.cset]){const S=CSETS[it.cset],n=csetCount(G.p)[it.cset]||0;
  const add='<div class="setbox" style="--sc:'+S.c+'"><b>✦ '+S.n+' Kadim Seti <small>('+n+'/6 kuşanılı)</small></b>'+S.b.map(([k,fx,d])=>'<div class="'+(n>=k?'on':'')+'">('+k+') '+d+'</div>').join('')+'</div>';const h2=h.replace(/<\/div>\s*$/,add+'</div>');h=h2===h?h+add:h2}return h}}
// set düşüşü
{const _rd2=rollDrops;rollDrops=function(f){const r=_rd2.apply(this,arguments);try{if(f&&!f.added){const ch=f.boss?.4:f.d.fb?.25:f.d.rare?.15:f.d.evt?.2:f.elite?.012:.0015;if(G.rift&&!f.boss&&!f.d.fb)return r;const k=csetFor(f.lvl);if(k&&Math.random()<ch){const it=makeCSetItem(k,f.lvl);r.push(it);setTimeout(()=>notify('epic','✦ Set eşyası!',it.name),1200)}}}catch(e){}return r}}

/* ---------- 10) SAVAŞ KONSOLU v3: altta sıcak, oyun gibi bir panel ---------- */
const STYLE_IC={shoot:'attacks/bow',cast:'attacks/magic-missile',thrust:'attacks/spear'};
function tileHTML(u,s,i,t){const cl=cdLeft(u,s),dis=u.mp<s.cost||cl,ec=EL[s.el]&&s.pow?EL[s.el].c:'#e3bf6a',e=(s.tgt==='one'||s.tgt==='all')?estDmg(u,s,t):null;
 const tip='<b style="color:'+ec+'">'+esc(s.n)+'</b>'+(s.rank>1?' <small>Kademe '+s.rank+'</small>':'')+'<br>'+esc(s.d||'')+'<br><span class=mt>'+skDesc(s,s.rank||1)+'</span><br><span class=mt>'+skType(s)+' · '+s.cost+' '+(u.res_n||'kaynak')+(s.cd?' · bekleme '+s.cd+' tur':'')+'</span>'+(e?'<br>Tahmini: <b>'+fmtN(e.d)+'</b>'+(s.tgt==='all'?' (her birine)':'')+(e.cmb?' · '+e.cmb:''):'');
 return '<button class="tile'+(dis?' dis':'')+'" style="--ec:'+ec+'" data-bact="sk:'+i+'"'+(dis?' disabled':'')+' data-tx="'+txa(tip)+'">'+icoHTML(skillIcon(s,u.style),44)+'<em class="tc">'+s.cost+'</em>'+(cl?'<i class="tcd">'+cl+'</i>':'')+(e?'<b class="te'+(e.mark==='weak'?' w':e.mark==='res'||e.mark==='imm'?' r':'')+'">'+fmtN(e.d)+'</b>':'')+'<span class="tn">'+esc(s.n)+'</span></button>'}
showMenu=function(mode){const bt=G.bt,u=bt.pending&&bt.pending.u;if(!u)return;clearTarget();G.menuMode=mode;const C=$('btCmd'),p=G.p,t=estTarget();let h='';
 C.className='frame cmd3 m-'+mode;
 if(mode==='main'){const be=estDmg(u,{pow:1,el:u.attEl},t);
  const rk=recentKey(u),rc=((p.recent||{})[rk]||[]).map(id=>u.skills.findIndex(s=>s.id===id)).filter(i=>i>=0);
  const fill=u.skills.map((s,i)=>i).filter(i=>!rc.includes(i));const q=rc.concat(fill).slice(0,5);
  h+='<div class="c3head"><b>'+esc(u.full||u.name)+'</b><span>sıra sende</span></div>';
  h+='<div class="c3row"><div class="qskb"><small>HIZLI YETENEKLER</small><div class="qtiles">'+q.map(i=>tileHTML(u,u.skills[i],i,t)).join('')+'</div></div>';
  const cb=(a,ic,l,dis,tip,cls)=>'<button class="rbtn'+(cls?' '+cls:'')+'" data-bact="'+a+'"'+(dis?' disabled':'')+' data-tx="'+txa(tip)+'"><span class="rr">'+icoHTML(ic,40)+'</span><b>'+l+'</b></button>';
  h+='<div class="rbtns">'+(u.isP&&bt.limit>=100?cb('limit','attacks/lightbeam','ULTİ',false,'<b>'+heroLimit(p).n+'</b><br>Limit dolu — ultimate yeteneğini kullan!','ult'):'')+cb('attack',STYLE_IC[u.style]||'attacks/sword-human','Saldır',false,'Temel saldırı'+(be?' · tahmini '+fmtN(be.d):'')+' · '+(u.res_n||'kaynak')+' harcamaz','atk')+cb('skills','attacks/staff-magic','Yetenek',!u.skills.length,'Tüm yeteneklerin')+cb('items','pot_hp','Eşya',false,'İksirler')+cb('guard','attacks/heater-shield','Savun',false,'Bu tur alınan hasar azalır, %10 kaynak kazanırsın')+cb('flee','attacks/foot-boot','Kaç',bt.boss,bt.boss?'Bosstan kaçılmaz':'Savaştan kaçmayı dene')+'</div></div>';
 }else if(mode==='skills'){h+='<div class="c3head"><b>Yetenekler</b><span>'+(u.res_n||'Kaynak')+': <b class="mpv">'+Math.floor(u.mp)+'</b> / '+u.maxMp+(t?' · hedef: '+esc(t.name):'')+'</span><button class="c3x" data-bact="back">✕</button></div><div class="tgrid">'+u.skills.map((s,i)=>tileHTML(u,s,i,t)).join('')+'</div>';
 }else if(mode==='items'){h+='<div class="c3head"><b>Eşyalar</b><button class="c3x" data-bact="back">✕</button></div><div class="tgrid it">';
  [['hp','%45 can'],['mp','%50 kaynak'],['cure','Kötü etkileri siler'],['rev','Düşen dostu %50 canla diriltir'],['elixir','Tüm takımı tamamen yeniler']].forEach(a=>{const n=p.pot[a[0]]||0;h+='<button class="tile'+(n?'':' dis')+'" style="--ec:#e3bf6a" data-bact="it:'+a[0]+'"'+(n?'':' disabled')+' data-tx="'+txa('<b>'+POTN[a[0]]+'</b><br>'+a[1])+'">'+icoHTML(POTICON[a[0]],44)+'<em class="tc">×'+n+'</em><span class="tn">'+POTN[a[0]]+'</span></button>'});h+='</div>'}
 C.innerHTML=h;C.hidden=false};
// takım kartları + konsol zemini
buildPartyCards=function(){const bt=G.bt,P=$('btParty');let dock=$('btDock');if(!dock){dock=document.createElement('div');dock.id='btDock';$('bt').insertBefore(dock,$('bt').firstChild)}
 P.innerHTML='<div class="pcs n'+bt.heroes.length+'">'+bt.heroes.map((u,i)=>'<div class="hc pc2" id="hc'+i+'"><div class="pcp"><canvas width="64" height="64"></canvas><b class="plv">'+u.lvl+'</b></div><div class="hci"><div class="hcn"><b>'+esc(u.name)+'</b></div><div class="bar hp"><i></i><span></span></div><div class="bar mp"><i></i><span></span></div><div class="hcs"></div></div></div>').join('')+'</div><div class="lim" id="limBox"><span>LİMİT</span><div class="bar lm"><i id="limF"></i></div></div>';
 bt.heroes.forEach((u,i)=>{const f=charFaceCanvas(u.ch,64);if(f)$('hc'+i).querySelector('canvas').getContext('2d').drawImage(f,0,0)})};
// limit küresi: dolunca tıklanınca ulti
setInterval(()=>{try{const bt=G.bt,lb=$('limBox');if(!bt||!lb)return;const ok=bt.limit>=100&&bt.pending&&bt.pending.u&&bt.pending.u.isP&&!bt.targeting;if(ok){lb.dataset.bact='limit';lb.dataset.tx='<b>'+heroLimit(G.p).n+'</b><br>Limit dolu — ultimate hazır.'}else{delete lb.dataset.bact;lb.dataset.tx='Limit: hasar verdikçe ve aldıkça dolar. Dolunca ultimate yeteneğini kullanabilirsin.'}lb.classList.toggle('go',!!ok)}catch(e){}},200);

/* ---------- 11) Zafer ekranı: 5 sn sonra otomatik devam (üzerine gelince durur) ---------- */
{let vt=null,hov=false;const V=()=>$('pVic');
 document.addEventListener('mouseover',e=>{hov=!!(V()&&V().contains(e.target))});
 setInterval(()=>{try{const v=V();if(!v)return;const btn=v.querySelector('[data-act="vicok"]');if(!v.classList.contains('open')||G.testFast){vt=null;if(btn&&btn._b){btn.textContent='Devam';btn._b=0}return}
  if(vt==null)vt=5;if(!hov)vt-=.25;btn._b=1;const n=Math.max(0,Math.ceil(vt));btn.innerHTML='Devam <span class="vcd">'+(hov?'⏸':n)+'</span>';btn.style.setProperty('--vp',Math.max(0,vt/5));
  if(vt<=0){vt=null;act('vicok')}}catch(e){}},250)}

/* ---------- 12) SAVAŞ ARAYÜZÜ v5: gece mavisi cam paneller, büyük karolar, hedef çerçevesi ---------- */
const ELIC={fire:'🔥',ice:'❄',thun:'⚡',earth:'⛰',wind:'🌀',holy:'✦',dark:'☾',phys:'⚔'};
function elChip(e,cls){const E=EL[e];if(!E)return'';return '<span class="elc '+(cls||'')+'" style="--c:'+E.c+'">'+(ELIC[e]||'')+' '+E.n+'</span>'}
function tileHTML(u,s,i,t){const cl=cdLeft(u,s),dis=u.mp<s.cost||cl,ec=EL[s.el]&&s.pow?EL[s.el].c:'#ffd76a',e=(s.tgt==='one'||s.tgt==='all')?estDmg(u,s,t):null,wm=s.pow&&s.el&&s.el!=='phys'&&typeof wxMul==='function'?wxMul(s.el):1;
 const tip='<div class=ttl style=color:'+ec+'>'+esc(s.n)+(s.rank>1?' <small>Kademe '+s.rank+'</small>':'')+'</div><div class=tsub>'+skType(s)+'</div><p>'+esc(s.d||'')+'</p><div class=tnum>'+skDesc(s,s.rank||1)+'</div><div class=tft><span>💧 '+s.cost+' '+(u.res_n||'kaynak')+'</span>'+(s.cd?'<span>⌛ '+s.cd+' tur bekleme</span>':'')+(e?'<span>🎯 ≈'+fmtN(e.d)+(s.tgt==='all'?' (her biri)':'')+'</span>':'')+(Math.abs(wm-1)>.01?'<span class='+(wm>1?'up':'dn')+'>Hava '+(wm>1?'+':'')+Math.round((wm-1)*100)+'%</span>':'')+'</div>'+(cl?'<div class=dn>'+cl+' tur daha bekliyor</div>':u.mp<s.cost?'<div class=dn>Yeterli kaynak yok</div>':'');
 return '<button class="tile'+(dis?' dis':'')+'" style="--ec:'+ec+';--d:'+(i*.03)+'s" data-bact="sk:'+i+'"'+(dis?' disabled':'')+' data-tx="'+txa(tip)+'">'+icoHTML(skillIcon(s,u.style),48)+'<em class="tc">'+s.cost+'</em>'+(cl?'<i class="tcd">'+cl+'</i>':'')+(e?'<b class="te'+(e.mark==='weak'?' w':e.mark==='res'||e.mark==='imm'?' r':'')+'">'+fmtN(e.d)+'</b>':'')+(Math.abs(wm-1)>.01?'<i class="twx '+(wm>1?'up':'dn')+'">'+(wm>1?'▲':'▼')+'</i>':'')+'<span class="tn">'+esc(s.n)+'</span></button>'}
showMenu=function(mode){const bt=G.bt,u=bt.pending&&bt.pending.u;if(!u)return;clearTarget();G.menuMode=mode;const C=$('btCmd'),p=G.p,t=estTarget();let h='';
 C.className='frame cmd5 m-'+mode;
 if(mode==='main'){const be=estDmg(u,{pow:1,el:u.attEl},t);const rk=recentKey(u),rc=((p.recent||{})[rk]||[]).map(id=>u.skills.findIndex(s=>s.id===id)).filter(i=>i>=0);const q=u.skills.map((s,i)=>i).slice(0,8);
  const pb=(a,ic,l,sub,dis,tip,cls)=>'<button class="pbtn'+(cls?' '+cls:'')+'" data-bact="'+a+'"'+(dis?' disabled':'')+' data-tx="'+txa(tip)+'">'+icoHTML(ic,34)+'<span><b>'+l+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</span></button>';
  h+='<div class="c5head"><span class="who">'+esc(u.full||u.name)+'</span><span class="mt">sıra sende</span>'+(t?'<span class="tg">hedef: <b>'+esc(t.name)+'</b></span>':'')+'</div>';
  h+='<div class="pbtns">'+(u.isP&&bt.limit>=100?pb('limit','attacks/lightbeam','ULTİ',heroLimit(p).n,false,'<div class=ttl>'+heroLimit(p).n+'</div><p>Limit dolu — ultimate yeteneğini kullan!</p>','ult'):'')+
   pb('attack',STYLE_IC[u.style]||'attacks/sword-human','Saldır',atkSub(u,be),false,atkTip(u,be,t),'atk')+
   pb('items','pot_hp','Eşya','iksirler',false,'<div class=ttl>Eşyalar</div><p>Can, kaynak ve diğer iksirler.</p>')+
   pb('guard','attacks/heater-shield','Savun','',false,'<div class=ttl>Savun</div><p>Bu tur alınan hasar azalır ve %10 kaynak kazanırsın.</p>')+
   pb('flee','attacks/foot-boot','Kaç','',bt.boss,bt.boss?'<p>Bosstan kaçılmaz.</p>':'<div class=ttl>Kaç</div><p>Savaştan kaçmayı dener.</p>','sm')+'</div>';
  h+='<div class="c5q"><small>YETENEKLER · '+(u.res_n||'Kaynak')+': '+Math.floor(u.mp)+' / '+u.maxMp+'</small><div class="qtiles">'+q.map(i=>tileHTML(u,u.skills[i],i,t)).join('')+'</div></div>';
 }else if(mode==='skills'){h+='<div class="c5head"><span class="who">Yetenekler</span><span class="mt">'+(u.res_n||'Kaynak')+': <b class="mpv">'+Math.floor(u.mp)+'</b> / '+u.maxMp+'</span>'+(t?'<span class="tg">hedef: <b>'+esc(t.name)+'</b></span>':'')+'<button class="c3x" data-bact="back">✕</button></div><div class="tgrid">'+u.skills.map((s,i)=>tileHTML(u,s,i,t)).join('')+'</div>';
 }else if(mode==='items'){h+='<div class="c5head"><span class="who">Eşyalar</span><button class="c3x" data-bact="back">✕</button></div><div class="tgrid it">';
  [['hp','Canının %45\'ini yeniler'],['mp','Kaynağının %50\'sini yeniler'],['cure','Kötü etkileri siler'],['rev','Düşen dostu %50 canla diriltir'],['elixir','Tüm takımı tamamen yeniler']].forEach((a,i)=>{const n=p.pot[a[0]]||0;h+='<button class="tile'+(n?'':' dis')+'" style="--ec:#ffd76a;--d:'+(i*.03)+'s" data-bact="it:'+a[0]+'"'+(n?'':' disabled')+' data-tx="'+txa('<div class=ttl>'+POTN[a[0]]+'</div><p>'+a[1]+'</p><div class=tft><span>Elinde: '+n+'</span></div>')+'">'+icoHTML(POTICON[a[0]],48)+'<em class="tc">×'+n+'</em><span class="tn">'+POTN[a[0]]+'</span></button>'});h+='</div>'}
 C.innerHTML=h;C.hidden=false};
// takım kartları: limit göstergesi oyuncunun kartında
buildPartyCards=function(){const bt=G.bt,P=$('btParty');let dock=$('btDock');if(!dock){dock=document.createElement('div');dock.id='btDock';$('bt').insertBefore(dock,$('bt').firstChild)}
 P.innerHTML='<div class="pcs5">'+bt.heroes.map((u,i)=>'<div class="hc pc5'+(u.isP?' me':'')+'" id="hc'+i+'" style="--d:'+(i*.07)+'s"><div class="pcp"><canvas width="64" height="64"></canvas><b class="plv">'+u.lvl+'</b></div><div class="hci"><div class="hcn"><b>'+esc(u.name)+'</b><span class="hcs"></span></div><div class="bar hp"><i></i><span></span></div><div class="bar mp"><i></i><span></span></div>'+(u.isP?'<div class="lgauge" id="lgauge"><i></i><span>LİMİT</span></div>':'')+'</div></div>').join('')+'</div><div class="lim" id="limBox" hidden><i id="limF"></i></div>';
 bt.heroes.forEach((u,i)=>{const f=charFaceCanvas(u.ch,64);if(f)$('hc'+i).querySelector('canvas').getContext('2d').drawImage(f,0,0)})};
setInterval(()=>{try{const bt=G.bt,g=$('lgauge');if(!bt||!g)return;const v=Math.floor(bt.limit),full=v>=100,ok=full&&bt.pending&&bt.pending.u&&bt.pending.u.isP&&!bt.targeting;
 g.firstChild.style.width=v+'%';g.lastChild.textContent=full?'✦ ULTİ HAZIR':'LİMİT '+v+'%';const card=g.closest('.hc');card.classList.toggle('ultr',full);
 if(ok){g.dataset.bact='limit';g.dataset.tx='<div class=ttl>'+heroLimit(G.p).n+'</div><p>Limit dolu — ultimate hazır.</p>'}else{delete g.dataset.bact;g.dataset.tx='<div class=ttl>Limit</div><p>Hasar verdikçe ve aldıkça dolar. Dolunca ultimate yeteneğin açılır.</p>'}}catch(e){}},200);
// hava durumu: sağ üstte küçük rozet, detay üzerine gelince
function wxChipUpd(){const bt=$('bt');if(!bt||bt.hidden)return;let c=$('btWx');if(!c){c=document.createElement('div');c.id='btWx';c.className='hit';bt.appendChild(c)}
 if(G.rift){c.hidden=true;return}c.hidden=false;const k=wxKey(),W=WX[k]||WX.clear,sig=k+isNight();if(c._s===sig)return;c._s=sig;const f=Object.assign({},W.fx);if(isNight()){f.dark=(f.dark||0)+.2;f.holy=(f.holy||0)-.1}
 const ic=k==='clear'?(isNight()?'☾':'☀'):W.ic;c.className='hit wx5';c.innerHTML='<span class="wi">'+ic+'</span><span class="wn">'+(k==='clear'&&!isNight()?'Güneşli':W.n)+(isNight()?' · Gece':'')+'</span>'+Object.keys(f).filter(e=>f[e]).map(e=>'<span class="we '+(f[e]>0?'up':'dn')+'" style="--c:'+EL[e].c+'">'+pxi(e)+(f[e]>0?'▲':'▼')+'</span>').join('');
 c.dataset.tx='<div class=ttl>'+ic+' '+(k==='clear'&&!isNight()?'Güneşli':W.n)+(isNight()?' · Gece':'')+'</div><div class=wxl>'+wxBattleLines().join('')+'</div>'}
// hedef çerçevesi (düşmanın üzerine gelince)
{const _ub2=updBattleUI;updBattleUI=function(){_ub2.apply(this,arguments);const bt=G.bt;if(!bt)return;const inf=$('btInfo'),h=bt.hover;if(!h||!h.alive){inf.hidden=true;return}
 const known=h.side==='e'?foeKnown(h):true,key=(h.uid||(h.uid=Math.random()))+'|'+Math.ceil(h.hp)+'|'+Object.keys(h.st).join()+'|'+(h.shd||0)+'|'+known;inf.hidden=false;inf.className='tf5 '+h.side;if(inf._k5===key&&inf._os===inf._s)return;inf._k5=key;inf._os=inf._s;
 let s='<div class="tfh"><canvas width="56" height="56"></canvas><div class="tfn"><b style="color:'+(h.side==='e'?lvlCol(h.lvl):'#bfe0ff')+'">'+esc(h.name)+'</b><span>Sv '+h.lvl+(h.boss?' · <em class=bs>BOSS</em>':h.elite?' · <em class=el>ELİT</em>':h.d&&h.d.rare?' · <em class=rr>NADİR</em>':'')+'</span></div></div>';
 s+='<div class="tfbar"><i style="width:'+(h.hp/h.maxHp*100)+'%"></i><span>'+fmtN(Math.ceil(h.hp))+' / '+fmtN(h.maxHp)+'</span></div>';if(h.shd>0)s+='<div class="tfbar sh"><i style="width:'+(h.shd/h.shdMax*100)+'%"></i><span>🛡 '+fmtN(h.shd)+'</span></div>';
 if(h.side==='e'){s+='<div class="tfr"><small>ZAYIF</small>'+(known?(h.weak.map(e=>elChip(e)).join('')||'<i class=mt>yok</i>'):'<i class=mt>? — bir kez yen ya da Analiz et</i>')+'</div><div class="tfr"><small>DİRENÇLİ</small>'+(known?(h.res.concat(h.imm||[]).map(e=>elChip(e,'res')).join('')||'<i class=mt>yok</i>'):'<i class=mt>?</i>')+'</div>';
  if(h.aff)s+='<div class="tfr"><small>ELİT</small><span class="aff">'+affName(h.aff)+'</span></div>';for(const m of (h.mech||[]))s+='<div class="tfm" style="--c:'+MECH[m].c+'"><b>'+MECH[m].ic+' '+MECH[m].n+'</b><span>'+MECH[m].d+'</span></div>';if(h.charging)s+='<div class="tfm warn"><b>⚠ Güç topluyor!</b><span>Sonraki turda ağır vuracak — savun!</span></div>'}
 const sts=Object.keys(h.st);if(sts.length)s+='<div class="tfr st">'+sts.map(k=>'<span class="stc" style="--c:'+ST[k].c+'">'+ST[k].n+' '+h.st[k]+'</span>').join('')+'</div>';
 inf.innerHTML=s;const cv=inf.querySelector('canvas');try{if(h.side==='e')ordPortrait(cv,h);else{const f=charFaceCanvas(h.ch,56);if(f)cv.getContext('2d').drawImage(f,0,0)}}catch(e){}}}

/* ---------- 13) v5.1: büyük karolar, kombo rozeti, zengin açıklamalar, ulti ---------- */
function elName(e){return e==='phys'||!e?'⚔ Fiziksel':(ELIC[e]||'')+' '+(EL[e]?EL[e].n:e)}
function skFxLines(s){const o=[];if(s.st)s.st.forEach(x=>o.push((ST[x[0]]?ST[x[0]].n:x[0])+' %'+Math.round(Math.min(1,x[1])*100)+' · '+x[2]+' tur'));if(s.buff)o.push('Güçlendirir: '+s.buff.map(b=>ST[b[0]]?ST[b[0]].n:b[0]).join(', '));if(s.heal)o.push('İyileştirir ×'+s.heal);if(s.cure)o.push('Kötü etkileri siler');if(s.revive)o.push('Diriltir');if(s.hits>1)o.push(s.hits+' kez vurur');if(s.mpgain)o.push('+%'+Math.round(s.mpgain*100)+' kaynak');
 if(s.bonus)o.push('<b class=cmb>KOMBO:</b> '+(ST[s.bonus[0]]?ST[s.bonus[0]].n:s.bonus[0])+' olan hedefe ×'+s.bonus[1]);if(s.det)o.push('<b class=cmb>PATLAT:</b> '+(ST[s.det[0]]?ST[s.det[0]].n:s.det[0])+' yığınlarını patlatır');if(s.exec)o.push('<b class=cmb>İNFAZ:</b> canı %'+Math.round(s.exec*100)+' altındaki hedefe ×2');return o}
function tileHTML(u,s,i,t){const cl=cdLeft(u,s),dis=u.mp<s.cost||cl,ec=EL[s.el]&&s.pow?EL[s.el].c:'#e8c878',e=(s.tgt==='one'||s.tgt==='all')&&s.pow?estDmg(u,s,t):null,wm=s.pow&&s.el&&s.el!=='phys'&&typeof wxMul==='function'?wxMul(s.el):1,fx=skFxLines(s);
 const mk={weak:'<span class=up>Hedef bu elemente ZAYIF (×1.6)</span>',res:'<span class=dn>Hedef bu elemente dirençli (×0.5)</span>',imm:'<span class=dn>Hedef bu elemente bağışık</span>','?':'<span class=mt>Hedefin direnci bilinmiyor</span>'}[e&&e.mark]||'';
 const ed=s._eldoria||{},catalog=typeof ELDORIA_SKILL_CATALOG!=='undefined'&&ELDORIA_SKILL_CATALOG[s.cls],branch=catalog&&catalog.branches.find(b=>b.id===ed.branch),branchChip=branch?'<span class="skill-branch-chip">'+esc(branch.n)+'</span>':'',title='<div class="ttl skill-title-line" style="color:'+ec+'"><span class="skill-title-name">'+esc(s.n)+(s.rank>1?' <small>Kademe '+s.rank+'</small>':'')+'</span>'+branchChip+'</div>';
 const costIcon=typeof pxi==='function'?(u.res_n==='Öfke'||u.cls==='warrior'?pxi('fire'):pxi('drop')):'⚔';
 const tip=title+'<div class=tsub>'+[skType(s),TGTN[s.tgt]].filter((v,i,A)=>v&&A.findIndex(x=>x&&x.toLowerCase()===v.toLowerCase())===i).join(' · ')+'</div><p>'+esc(s.d||'')+'</p>'+
  '<div class=trow><span>Hasar türü</span><b style="color:'+ec+'">'+(s.pow?elName(s.el):'—')+'</b></div>'+(s.pow?'<div class=trow><span>Güç</span><b>×'+s.pow+(s.hits>1?' ×'+s.hits:'')+'</b></div>':'')+(e?'<div class=trow><span>Tahmini hasar</span><b class=gold>≈'+fmtN(e.d)+(s.tgt==='all'?' <small>(her birine)</small>':'')+'</b></div>':'')+
  (fx.length?'<div class=tfx>'+fx.map(x=>'<div>• '+x+'</div>').join('')+'</div>':'')+(e&&e.cmb?'<div class=tcmb>✦ '+e.cmb+' ŞU AN AKTİF!</div>':'')+(mk?'<div>'+mk+'</div>':'')+
  '<div class=tft><span>'+costIcon+' '+s.cost+' '+(u.res_n||'kaynak')+'</span>'+(s.cd?'<span>⌛ '+s.cd+' tur</span>':'')+(Math.abs(wm-1)>.01?'<span class='+(wm>1?'up':'dn')+'>Hava '+(wm>1?'+':'')+Math.round((wm-1)*100)+'%</span>':'')+'</div>'+(cl?'<div class=dn>'+cl+' tur daha bekliyor</div>':u.mp<s.cost?'<div class=dn>Yeterli kaynak yok</div>':'');
 return '<button class="tile'+(dis?' dis':'')+(e&&e.cmb&&!dis?' combo':'')+'" style="--ec:'+ec+';--d:'+(i*.03)+'s" data-bact="sk:'+i+'"'+(dis?' disabled':'')+' data-tx="'+txa(tip)+'">'+icoHTML(skillIcon(s,u.style),48)+'<em class="tc">'+s.cost+'</em>'+(cl?'<i class="tcd">'+cl+'</i>':'')+(e?'<b class="te'+(e.mark==='weak'?' w':e.mark==='res'||e.mark==='imm'?' r':'')+'">'+fmtN(e.d)+'</b>':'')+(Math.abs(wm-1)>.01?'<i class="twx '+(wm>1?'up':'dn')+'">'+(wm>1?'▲':'▼')+'</i>':'')+(e&&e.cmb&&!dis?'<i class="tcb">'+e.cmb+'</i>':'')+'<span class="tn">'+esc(s.n)+'</span></button>'}
// ulti düğmesi: zengin tasarım + açıklama
{const _sm5=showMenu;showMenu=function(mode){_sm5.apply(this,arguments);const b=$('btCmd').querySelector('.pbtn.ult');if(!b)return;const p=G.p,L=heroLimit(p),bt=G.bt,u=bt.pending.u,t=estTarget(),e=L.pow?estDmg(u,L,t):null,ec=EL[L.el]?EL[L.el].c:'#ffd76a';
 b.innerHTML='<span class="ufl"></span>'+icoHTML('attacks/lightbeam',38)+'<span><small class="uk">ULTİ</small><b>'+esc(L.n)+'</b>'+(e?'<small>≈'+fmtN(e.d)+(L.tgt==='all'?' her birine':'')+'</small>':'')+'</span>';
 b.dataset.tx='<div class=ttl style="color:#ffd76a">✦ '+esc(L.n)+'</div><div class=tsub>Ultimate · '+(TGTN[L.tgt]||'')+'</div><p>Limit dolunca kullanılabilen en güçlü yeteneğin.</p>'+(L.pow?'<div class=trow><span>Hasar türü</span><b style="color:'+ec+'">'+elName(L.el)+'</b></div><div class=trow><span>Güç</span><b>×'+(+L.pow).toFixed(1)+'</b></div>':'')+(e?'<div class=trow><span>Tahmini hasar</span><b class=gold>≈'+fmtN(e.d)+'</b></div>':'')+(L.heal?'<div class=trow><span>İyileştirme</span><b>×'+L.heal+'</b></div>':'')+(skFxLines(L).length?'<div class=tfx>'+skFxLines(L).map(x=>'<div>• '+x+'</div>').join('')+'</div>':'')+'<div class=tft><span>Kaynak harcamaz</span><span>Limit sıfırlanır</span></div>'}}

/* ---------- 14) İpucu takılı kalmasın; gök saati minimapin altına ---------- */
document.addEventListener('mousemove',e=>{const t=$('tip');if(!t||t.hidden)return;const el=document.elementFromPoint(e.clientX,e.clientY);if(!el||!el.closest||!el.closest('[data-tip],[data-stt],[data-skt],[data-tx]'))hideTip()},{passive:true});
$('ui').addEventListener('mouseleave',()=>hideTip());
{const c=$('clock'),tr=$('tr');if(c&&tr)tr.appendChild(c)}

/* ---------- 15) Piksel ikonlar (emoji yerine) ---------- */
function pxi(n,cls){const i=PIXI[n];if(i==null)return'';return '<i class="pxi'+(cls?' '+cls:'')+'" style="background-position:'+(i/(PIXN-1)*100).toFixed(4)+'% 0"></i>'}
Object.assign(ELIC,{fire:pxi('fire'),ice:pxi('ice'),thun:pxi('thun'),earth:pxi('earth'),wind:pxi('wind'),holy:pxi('holy'),dark:pxi('dark'),phys:pxi('phys')});
const WXPX={clear:'sun',rain:'rain',storm:'storm',snow:'snow',fog:'fog',sand:'sand',ash:'ash'};
const wxIcon=()=>{const k=(G.wx&&G.wx.k)||'clear';return pxi(k==='clear'&&isNight()?'moon':WXPX[k]||'sun')};
elName=function(e){return (ELIC[e||'phys']||'')+' '+(!e||e==='phys'?'Fiziksel':EL[e]?EL[e].n:e)};
// ipucu metinlerindeki emoji simgeleri piksel ikonlara çevir
{const RX=[[/💧/g,()=>pxi('drop')],[/⌛/g,()=>pxi('hour')],[/🎯/g,()=>pxi('target')],[/🛡/g,()=>pxi('shield')]];
 const _st=showTip;showTip=function(el,ev){_st.apply(this,arguments);const t=$('tip');if(t.hidden)return;let h=t.innerHTML,ch=h;for(const [r,f] of RX)h=h.replace(r,f());if(h!==ch)t.innerHTML=h;paintIcons(t)}}
// gök saati ve savaş hava rozeti: piksel ikon
{const _hc=hudClock;hudClock=function(){_hc.apply(this,arguments);const p=$('ckP');if(!p)return;const k=(G.wx&&G.wx.k)||'clear',sig=k+isNight()+dayPhase(clockMin());if(p._px===sig)return;p._px=sig;const W=WX[k]||WX.clear;p.innerHTML=dayPhase(clockMin())+' · '+wxIcon()+' '+(k==='clear'?(isNight()?'Açık':'Güneşli'):W.n)}}
{const _wc=wxChipUpd;wxChipUpd=function(){const c=$('btWx'),s0=c&&c._s;_wc.apply(this,arguments);const c2=$('btWx');if(c2&&c2._s!==c2._pxs){c2._pxs=c2._s;const wi=c2.querySelector('.wi');if(wi)wi.innerHTML=wxIcon();c2.dataset.tx=(c2.dataset.tx||'').replace(/^<div class=ttl>[^ ]+ /,'<div class=ttl>')}}}

/* ---------- 16) Haritada üzerine gelince açıklama (NPC, nesne, yaratık...) ---------- */
const ROLED={shop:'Eşya, iksir ve binek alıp satar. Toplu satış burada.',smith:'Eşyalarını güçlendirir (basma), mücevher takar, tamir eder.',craft:'Simya, tarifle eşya üretimi ve mücevhercilik. Tarif satar.',trainer:'Yetenek ve pasif öğretir, kademelerini yükseltir. Sınıf ustalığı görevi.',quest:'Bölgenin ana görevlerini verir.',rift:'Zindan ve Sonsuz Kule kapılarını açar.',bounty:'Ödül sözleşmeleri: belirli yaratıkları avla, ödül al.',lore:'Dünyanın geçmişini anlatır, yan görev verebilir.',ally:'Yanına yoldaş olarak katılabilir.',side:'Yan görevler veren gezgin.'};
function mapTipHTML(o){const p=G.p,x=o.o;switch(o.t){
 case 'e':{const d=x.d,tags=[x.boss?'BOSS':'',d.fb?'Saha Bossu':'',d.rare?'Nadir':'',x.elite?'Elit':'',x.inv?'İstilacı':'',x.night?'Gece Avcısı':''].filter(Boolean);const kb=p.bes[x.type];const known=kb&&(kb.k>=1||kb.sc);
  return '<div class=ttl style="color:'+lvlCol(x.lvl)+'">'+esc((x.aff?affName(x.aff)+' ':'')+d.n)+'</div><div class=tsub>Sv '+x.lvl+(tags.length?' · '+tags.join(' · '):'')+'</div>'+(known&&d.weak&&d.weak.length?'<div class=trow><span>Zayıf</span><b>'+d.weak.map(e=>elName(e)).join(', ')+'</b></div>':'')+(kb?'<div class=trow><span>Avlanan</span><b>'+kb.k+'</b></div>':'')+'<p class=mt>Tıkla: savaşa gir'+(x.lvl>=p.lvl+5?' — <span class=dn>çok güçlü!</span>':'')+'</p>'}
 case 'n':return '<div class=ttl>'+esc(x.n)+'</div><div class=tsub>'+(ROLEN[x.role]||'')+'</div><p>'+(ROLED[x.role]||'Konuşmak için tıkla.')+'</p><p class=mt>Tıkla: konuş</p>';
 case 'c':return '<div class=ttl>Sandık</div><p>İçinde altın, eşya ya da malzeme olabilir. Bazı sandıklar canlıdır…</p><p class=mt>Tıkla: aç</p>';
 case 'q':return '<div class=ttl>Bölge Geçidi</div><p>'+esc(x.label||'Diğer bölge')+'</p><p class=mt>Tıkla: geç</p>';
 case 'v':return x.k==='shrine'?'<div class=ttl style="color:'+x.S[3]+'">'+x.S[0]+'</div><p>5 dakika boyunca +%'+Math.round(x.S[2]*100)+' '+({atk:'saldırı',def:'savunma',xp:'tecrübe',gold:'altın'}[x.S[1]])+'.</p><p class=mt>Tıkla: kutsamayı al · '+Math.ceil(x.t)+' sn sonra kaybolur</p>':'<div class=ttl>Gezgin Tüccar</div><p>Nadir eşyalar satar, kısa süre kalır.</p><p class=mt>Tıkla: mallara bak · '+Math.ceil(x.t)+' sn</p>';
 case 'f':{const P=profGet('fish');return '<div class=ttl>Balık Noktası</div><p>Oltanı at, ibre yeşil alandayken çek.</p><div class=trow><span>Balıkçılık</span><b>Sv '+P.lv+'</b></div><p class=mt>Tıkla: balık tut</p>'}
 case 'g':{const K=NODEK[x.k],P=profGet(x.k);return '<div class=ttl style="color:'+K.c+'">'+(x.rich?'Zengin ':'')+K.n+'</div><div class=trow><span>Verir</span><b>'+K.mats[x.tier-1]+(x.rich?' ×3':'')+'</b></div><div class=trow><span>'+K.sk+'</span><b>Sv '+P.lv+'</b></div>'+(x.cd>0?'<p class=dn>Tükendi · '+Math.ceil(x.cd)+' sn</p>':'<p class=mt>Tıkla: topla</p>')}
 case 'z':return '<div class=ttl>Kadim Mühür</div><p>Bir bulmaca. Çözersen altın, mücevher ve tecrübe kazanırsın.</p><p class=mt>Tıkla: bulmacayı aç</p>';
 case 'w':return '<div class=ttl>Işınlanma Kapısı</div><p>Ziyaret ettiğin bölgelere ve kamplara ışınlanmanı sağlar.</p><p class=mt>Tıkla: ışınlan</p>'}
 return ''}
document.addEventListener('mousemove',e=>{if(G.scene!=='play'||!G.mouse||!G.mouse.over)return;if(e.target&&e.target.tagName!=='CANVAS')return;if(document.querySelector('.panel.open:not(#pFish)'))return;
 const o=G.mouse.over,h=mapTipHTML(o);if(!h)return;const t=$('tip');t.innerHTML='<div class="tipbox txt">'+h+'</div>';paintIcons(t);t.hidden=false;t.dataset.map=1;G._mtipO=o.o;posTip(e)},{passive:true});
setInterval(()=>{const t=$('tip');if(!t||!t.dataset.map)return;const o=G.mouse&&G.mouse.over;if(t.hidden||!o||o.o!==G._mtipO||G.scene!=='play'){t.hidden=true;delete t.dataset.map}},80);
// bildirim simgeleri: emoji yerine piksel ikon / sade glif
Object.assign(NTK.gob,{ic:pxi('coin')});Object.assign(NTK.boss,{ic:pxi('skull')});Object.assign(NTK.ach,{ic:pxi('star')});Object.assign(NTK.rare,{ic:pxi('star')});
Object.assign(NTK.night,{ic:pxi('moon')});Object.assign(NTK.dawn,{ic:pxi('sun')});Object.assign(NTK.fish,{ic:'≈'});Object.assign(NTK.rcp,{ic:'✎'});Object.assign(NTK.rcpM,{ic:'✎'});Object.assign(NTK.gather,{ic:'⚒'});
// savaş karolarına element ve hedef türü etiketi
{const _sm6=showMenu;showMenu=function(mode){_sm6.apply(this,arguments);const bt=G.bt,u=bt&&bt.pending&&bt.pending.u;if(!u||mode==='items')return;$('btCmd').querySelectorAll('.tile[data-bact^="sk:"]').forEach(b=>{const s=u.skills[+b.dataset.bact.slice(3)];if(!s)return;b.insertAdjacentHTML('beforeend','<i class="tel">'+(s.pow?ELIC[s.el||'phys']||'':s.heal?pxi('heart'):pxi('shield'))+'</i><i class="ttg">'+(s.tgt==='all'?'ALAN':s.tgt==='one'?'TEK':s.tgt==='self'?'KENDİ':'TAKIM')+'</i>')})}}

/* ---------- v5.3: nadir olay ödülleri oyuncu seviyesine göre ölçeklenir ---------- */
function evLv(L){const p=G.p;return Math.min(100,Math.max(L||1,(p?p.lvl:1)+ri(-2,1)))}
{const _rd3=rollDrops;rollDrops=function(f){if(f&&f.d&&(f.d.rare||f.d.evt||f.d.mimic)&&!G.rift){const g=Object.create(f);g.lvl=evLv(f.lvl);return _rd3.call(this,g)}return _rd3.apply(this,arguments)}}
/* eski kayıtlardaki eşya adlarını yeni ad sistemine taşı (bir kez) */
function renameOld(p){if(p.mats&&p.mats['Göksırt Boynuzu']){p.mats['Geyik Boynuzu']=(p.mats['Geyik Boynuzu']||0)+p.mats['Göksırt Boynuzu'];delete p.mats['Göksırt Boynuzu']}const all=p.bag.concat(Object.values(p.eq||{}));for(const it of all){if(!it||it.unique||it.set||it.cset||it.crafted||!it.slot)continue;try{it.base=baseName(it);it.name=nameFor(it)}catch(e){}}}
setInterval(()=>{try{if(G.p&&!G.p._nm53){G.p._nm53=1;renameOld(G.p)}}catch(e){}},700);

/* ---------- v5.4: temel saldırı – element ikonu + yetenek gibi açıklama ---------- */
function atkEl(u){return EL[u.attEl]?u.attEl:'phys'}
function atkSub(u,be){const e=atkEl(u);return '<i class="aelx">'+pxi(e)+(be?' ≈'+fmtN(be.d):' '+EL[e].n)+'</i>'}
function atkTip(u,be,t){const e=atkEl(u),ec=EL[e].c;
 const mk=be&&{weak:'<span class=up>Hedef bu elemente zayıf (×1.6)</span>',res:'<span class=dn>Hedef bu elemente dirençli (×0.5)</span>',imm:'<span class=dn>Hedef bu elemente bağışık</span>'}[be.mark]||'';
 return '<div class=ttl style="color:'+ec+'">Saldırı</div><div class=tsub>Tek hedef · temel vuruş</div><p>Kaynak harcamayan temel saldırı. İsabet edince öfke/limit kazandırır.</p>'+
  '<div class=trow><span>Hasar türü</span><b style="color:'+ec+'">'+elName(e)+'</b></div><div class=trow><span>Güç</span><b>×1</b></div>'+
  (be?'<div class=trow><span>Tahmini hasar</span><b class=gold>≈'+fmtN(be.d)+'</b></div>':'')+(mk?'<div>'+mk+'</div>':'')+'<div class=tft><span>Maliyet yok</span><span>Bekleme yok</span></div>'}
/* ---------- v5.4: piksel ölçeği (çerçeve kalınlığı tam piksel olsun) ---------- */
(function(){const set=()=>{const u=document.getElementById('ui');if(!u)return;const fs=parseFloat(getComputedStyle(u).fontSize)||14;document.documentElement.style.setProperty('--px',Math.max(2,Math.round(fs/7))+'px')};
 window.addEventListener('resize',set);setTimeout(set,50);setInterval(set,2000)})();
/* ---------- v5.5: bildirimler — üst ortada tek tek gelen piksel şerit ---------- */
const NQ=[];let nBusy=0;
notify=function(kind,t,s){const imp=['rare','boss','gob','inv','epic','fish','lvl','ach'].includes(kind);
 // aynı türden çok sayıda ardışık bildirim (ör. art arda seviye) tekine indirgenir
 const last=NQ[NQ.length-1];if(last&&last[0]===kind&&kind==='lvl'){last[1]=t;last[2]=s}else NQ.push([kind,t,s,imp]);
 while(NQ.length>4){const i=NQ.findIndex(x=>!x[3]);NQ.splice(i>=0?i:0,1)}
 if(!nBusy)nNext()};
function nNext(){if(!NQ.length){nBusy=0;return}nBusy=1;if(document.querySelector('.panel.open:not(#pFish)')){setTimeout(nNext,600);return}const it=NQ.shift();const [kind,t,s,imp]=it,ui=$('ui');if(!ui){nBusy=0;return}
 const K=NTK[kind]||NTK.info,d=document.createElement('div');d.className='ntr k-'+kind+(imp?' imp':'');d.style.setProperty('--nc',K.c);
 d.innerHTML='<i class="tl"></i><div class="np"><i class="ni">'+K.ic+'</i><div class="nt">'+(K.l?'<em>'+K.l+'</em>':'')+'<b>'+esc(String(t||'').replace(/^[★◉✦⚖☾☀☠⚔🐟]\s*/,''))+'</b>'+(s?'<small>'+esc(s)+'</small>':'')+'</div></div><i class="tr"></i>';
 ui.appendChild(d);paintIcons&&paintIcons(d);
 const life=(imp?3400:2300)*(NQ.length?.7:1);setTimeout(()=>{d.classList.add('out');setTimeout(()=>{d.remove();nNext()},300)},life)}
/* ---------- v5.6: Karakter paneli yeniden: düzenli yuvalar, sade önizleme, para birimleri, satış yok ---------- */
const CURD={'Güçlendirme Taşı':['mat_stone','Eşyaları demircide güçlendirmek (+1…+15) ve mücevher yuvası açmak için kullanılır. Yaratıklardan, sandıklardan ve görevlerden düşer.'],
 'Şans Tozu':['mat_dust','Güçlendirmede başarı şansını %10 artırır.'],'Koruma Tılsımı':['mat_charm','Başarısız güçlendirmede eşyanın kademe kaybetmesini önler.']};
{const _ri=renderInv;renderInv=function(){_ri.apply(this,arguments);try{const p=G.p;
 const eqc=s=>'<div class="eqs"><span>'+SLOTN[s]+'</span>'+itemCell(p.eq[s],'selq:'+s)+'</div>';
 $('eqL').innerHTML=['helm','chest','gloves','legs','boots'].map(eqc).join('');$('eqR').innerHTML=['weapon','offhand','ring','amulet'].map(eqc).join('');
 const s=G.selItem;let it=null;if(s){it=s.where==='eq'?p.eq[s.slot]:p.bag.find(x=>x.id===s.id)}
 const d=$('detail');d.hidden=!it;if(it)d.innerHTML=itemTipHTML(it)+'<div class="acts">'+(s.where==='bag'?'<button class="btn sm gold" data-act="equip:'+it.id+'"'+(canUse(it,p)?'':' disabled')+'>Kuşan</button>':'<button class="btn sm" data-act="unequip:'+it.slot+'">Çıkar</button>')+'</div>';
 const cur=k=>{const D=CURD[k];return '<span class="cur" data-tx="'+txa('<div class=ttl>'+k+'</div><p>'+D[1]+'</p><div class=tft><span>Elinde: '+(p.mats[k]||0)+'</span></div>')+'">'+icoHTML(matIcon(k),22)+'<b>'+fmtN(p.mats[k]||0)+'</b></span>'};
 $('potline').innerHTML='<div class="pl-pots">'+['hp','mp','cure','rev','elixir'].map(k=>'<span class="cur" data-tx="'+txa('<div class=ttl>'+POTN[k]+'</div><p>'+POTD[k]+'</p>')+'">'+icoHTML(POTICON[k],22)+'<b>'+p.pot[k]+'</b></span>').join('')+'</div>'+
  '<div class="pl-cur"><span class="cur gold" data-tx="'+txa('<div class=ttl>Altın</div><p>Eşya, iksir, tarif ve eğitim almak; tamir ve güçlendirme için.</p>')+'">'+pxi('coin')+'<b>'+fmtN(p.gold)+'</b></span>'+cur('Güçlendirme Taşı')+cur('Şans Tozu')+cur('Koruma Tılsımı')+'</div>'+
  '<button class="btn sm" data-act="sortbag">Sırala</button>';
 paintIcons&&paintIcons($('potline'))}catch(e){console.warn(e)}}}
drawPreview=async function(){const p=G.p;await refreshPlayerSprite();const cv=$('prev'),c=cv.getContext('2d'),W=cv.width,H=cv.height;c.clearRect(0,0,W,H);c.imageSmoothingEnabled=false;
 // piksel kaide
 c.fillStyle='#0b0e16';c.fillRect(W/2-54,H-34,108,14);c.fillStyle='#232b42';c.fillRect(W/2-50,H-36,100,6);c.fillStyle='#34405e';c.fillRect(W/2-50,H-36,100,2);
 drawChar(c,p.ch,'walk',2,0,W/2,H-30,2.7,{})};
/* HUD: taş göstergesi kaldırıldı (envanterde), puan rozeti */
{const _ru=updHUD;if(typeof _ru==='function')updHUD=function(){_ru.apply(this,arguments);try{const pm=$('pmats');if(pm)pm.hidden=true;const b=$('ptsb'),p=G.p;if(b&&p){b.textContent='';b.dataset.tx='<div class=ttl>'+p.pts+' nitelik puanı</div><p>Güç, Çeviklik, Zeka ve Dayanıklılık arasında paylaştır.</p>';b.dataset.act='inv'}}catch(e){}}}
/* ---------- v5.6: savaş kartı alt satırı düzenli (element · hasar ······ hedef · maliyet) ---------- */
{const _sm7=showMenu;showMenu=function(mode){_sm7.apply(this,arguments);try{$('btCmd').querySelectorAll('.tile').forEach(b=>{if(b.querySelector('.tb'))return;const tb=document.createElement('span');tb.className='tb';
 const L=document.createElement('span');L.className='tbl';['.tel','.te'].forEach(q=>{const e=b.querySelector(':scope>'+q);if(e)L.appendChild(e)});
 const R=document.createElement('span');R.className='tbr';['.ttg','.tc'].forEach(q=>{const e=b.querySelector(':scope>'+q);if(e)R.appendChild(e)});
 tb.appendChild(L);tb.appendChild(R);b.appendChild(tb)})}catch(e){}}}

/* alt menü: açık pencereye karşılık gelen taş parlar */
setInterval(()=>{try{const map={inv:'pInv',skills:'pSkills',team:'pTeam',quest:'pQuest',map:'pMap',bes:'pBes',ach:'pAch',menu:'pMenu'};document.querySelectorAll('#bar .mdl').forEach(b=>{const id=map[b.dataset.act];b.classList.toggle('on',!!(id&&$(id)&&$(id).classList.contains('open')))})}catch(e){}},300);
