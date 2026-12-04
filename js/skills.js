/* ================= Sınıflar, alt sınıflar, yetenekler ================= */
// yetenek: [id, ad, seviye, mana oranı, hedef, seçenekler, açıklama]
const SKX={};
function defSk(cls,list,group){for(const [id,n,lv,c,tgt,o,d] of list){const sk=Object.assign({id,n,lv,cost:Math.max(3,Math.round(c*mpRef(cls,lv))),tgt,el:'phys',pow:0,d,cls,group:group||'base'},o||{});SKX[id]=sk}}
defSk('warrior',[
 ['w1','Güçlü Vuruş',1,.14,'one',{pow:1.45},'Hedefe ağır bir darbe.'],
 ['w2','Kalkan Darbesi',3,.16,'one',{pow:1.05,st:[['stun',.4,1]]},'Sersemletme şansı.'],
 ['w3','Kasırga',6,.24,'all',{pow:.8},'Dönerek tüm düşmanlara vurur.'],
 ['w4','Çelik Duruş',8,.16,'self',{buff:[['defup',3],['regen',3]]},'Savunma ve can yenilenmesi.'],
 ['w5','Alev Kılıcı',10,.18,'one',{pow:1.5,el:'fire',st:[['burn',.5,3]]},'Ateşli kesik, yakma şansı.'],
 ['w6','Savaş Narası',13,.22,'allies',{buff:[['atkup',3]]},'Tüm takımın gücünü artırır.'],
 ['w7','Kışkırtma',15,.12,'self',{buff:[['taunt',3],['defup',3]]},'Düşmanları kendine çeker.'],
 ['w8','Kafa Kıran',18,.2,'one',{pow:1.6,st:[['stun',.5,1]]},'Yüksek sersemletme şansı.'],
 ['w9','Yer Sarsıntısı',22,.26,'all',{pow:1.0,el:'earth',st:[['stun',.2,1]]},'Toprak dalgası.'],
 ['w10','Buz Yarığı',26,.22,'one',{pow:1.9,el:'ice',st:[['freeze',.3,1]]},'Dondurucu darbe.'],
 ['w11','Kılıç Fırtınası',32,.28,'one',{pow:.65,hits:4},'Tek hedefe 4 vuruş.'],
 ['w12','Kan Hasadı',40,.32,'all',{pow:1.1,drain:1,st:[['bleed',.5,3]]},'Can çalar ve kanatır.'],
 ['w13','Yenilmez İrade',48,.3,'self',{buff:[['defup',4],['atkup',4],['regen',4]],cure:1},'Kötü etkileri siler, büyük güç.'],
 ['w14','Gök Gürültüsü',58,.34,'one',{pow:2.5,el:'thun',st:[['stun',.35,1]]},'Şimşek yüklü yıkıcı darbe.']]);
defSk('mage',[
 ['m1','Ateş Topu',1,.12,'one',{pow:1.45,el:'fire',st:[['burn',.3,3]]},'Ateş hasarı.'],
 ['m2','Analiz',1,.03,'one',{scan:1},'Düşmanın zayıflıklarını açığa çıkarır.'],
 ['m3','Buz Mızrağı',3,.13,'one',{pow:1.4,el:'ice',st:[['freeze',.25,1]]},'Buz, dondurma şansı.'],
 ['m4','Yıldırım',5,.13,'one',{pow:1.45,el:'thun',st:[['stun',.2,1]]},'Şimşek hasarı.'],
 ['m5','Zincir Yıldırım',8,.24,'all',{pow:.85,el:'thun'},'Tüm düşmanlara şimşek.'],
 ['m6','Büyülü Bariyer',11,.2,'allies',{buff:[['shield',3]]},'Takıma büyü kalkanı.'],
 ['m7','Toprak Mızrakları',14,.24,'all',{pow:.95,el:'earth',st:[['slow',.4,3]]},'Yerden fırlayan kayalar.'],
 ['m8','Kasırga Büyüsü',17,.24,'all',{pow:.95,el:'wind',st:[['blind',.3,3]]},'Rüzgâr, kör eder.'],
 ['m9','Meteor',21,.3,'all',{pow:1.35,el:'fire',st:[['burn',.5,3]]},'Gökten alev yağar.'],
 ['m10','Mana Seli',24,.0,'self',{mpgain:.35},'Manayı yeniler (sıra harcar).'],
 ['m11','Mutlak Sıfır',29,.32,'all',{pow:1.3,el:'ice',st:[['freeze',.25,1]]},'Her şeyi dondurur.'],
 ['m12','Kutsal Işın',36,.28,'one',{pow:2.6,el:'holy'},'Yoğun kutsal ışık.'],
 ['m13','Zaman Bükülmesi',46,.3,'allies',{buff:[['haste',3]]},'Takımı hızlandırır.'],
 ['m14','Yıldız Çöküşü',58,.4,'all',{pow:2.0,el:'holy'},'Göklerin gazabı.']]);
defSk('ranger',[
 ['r1','Delici Ok',1,.13,'one',{pow:1.4,critB:20},'Yüksek kritik şansı.'],
 ['r2','Zehirli Ok',3,.14,'one',{pow:1.0,st:[['poison',.9,4]]},'Hedefi zehirler.'],
 ['r3','Ok Yağmuru',6,.24,'all',{pow:.8},'Tüm düşmanlara ok.'],
 ['r4','Kör Edici Ok',8,.14,'one',{pow:1.0,st:[['blind',.8,3]]},'Hedef ıskalar.'],
 ['r5','Buz Oku',11,.16,'one',{pow:1.5,el:'ice',st:[['freeze',.3,1]]},'Buz hasarı.'],
 ['r6','Avcı Odağı',13,.16,'self',{buff:[['atkup',4],['haste',3]]},'Güç ve hız.'],
 ['r7','Rüzgâr Oku',16,.18,'one',{pow:1.8,el:'wind',critB:15},'Rüzgâr hasarı.'],
 ['r8','Çoklu Atış',21,.26,'all',{pow:.9,hits:4,rand:1},'4 ok rastgele hedeflere.'],
 ['r9','Gölge Adımı',25,.16,'self',{buff:[['evade',3]]},'3 tur kaçınma.'],
 ['r10','Ateşli Ok Yağmuru',30,.3,'all',{pow:1.15,el:'fire',st:[['burn',.4,3]]},'Alevli oklar.'],
 ['r11','Ölümcül Atış',38,.3,'one',{pow:2.8,critB:35},'Çok güçlü tek ok.'],
 ['r12','Fırtına Oku',46,.34,'all',{pow:1.5,el:'thun',st:[['stun',.25,1]]},'Şimşekli ok yağmuru.'],
 ['r13','Kanlı Ok',56,.3,'one',{pow:2.4,st:[['bleed',1,4]],drain:1},'Kanatır ve can çalar.']]);
defSk('rogue',[
 ['g1','Sırt Bıçağı',1,.12,'one',{pow:1.35,critB:30},'Yüksek kritik.'],
 ['g2','Zehirli Kesik',3,.14,'one',{pow:.9,st:[['poison',.9,4]]},'Zehirler.'],
 ['g3','Çifte Hançer',5,.16,'one',{pow:.75,hits:2},'İki hızlı vuruş.'],
 ['g4','Duman Bombası',8,.18,'all',{pow:.4,st:[['blind',.6,3]]},'Düşmanları kör eder.'],
 ['g5','Gölge Adımı',11,.16,'self',{buff:[['evade',3]]},'Saldırılardan sıyrılır.'],
 ['g6','Atardamar',14,.18,'one',{pow:1.2,st:[['bleed',.9,3]]},'Derin kanama.'],
 ['g7','Bıçak Yelpazesi',17,.26,'all',{pow:.85},'Tüm düşmanlara hançer.'],
 ['g8','Hazırlık',20,.14,'self',{buff:[['atkup',3],['haste',3]]},'Güç ve hız.'],
 ['g9','Böbrek Darbesi',24,.2,'one',{pow:1.4,st:[['stun',.55,1]]},'Sersemletir.'],
 ['g10','Kesik Dansı',30,.28,'one',{pow:.6,hits:4},'Tek hedefe 4 kesik.'],
 ['g11','Karanlık Bıçak',38,.28,'one',{pow:2.4,el:'dark'},'Karanlık hasar.'],
 ['g12','Ölüm İşareti',46,.3,'one',{pow:1.0,st:[['defdn',1,3],['bleed',.8,3]]},'Savunmayı çökertir.'],
 ['g13','Suikast',56,.36,'one',{pow:3.2,critB:50},'Ölümcül tek darbe.']]);
defSk('cleric',[
 ['c1','Kutsal Işık',1,.12,'one',{pow:1.35,el:'holy'},'Kutsal hasar.'],
 ['c2','Şifa',1,.14,'ally',{heal:1.4},'Bir dostu iyileştirir.'],
 ['c3','Arınma',4,.12,'ally',{heal:.4,cure:1},'Kötü etkileri siler.'],
 ['c4','Kutsal Kalkan',7,.18,'ally',{buff:[['shield',3]]},'Bir dosta kalkan.'],
 ['c5','Şifa Dalgası',10,.28,'allies',{heal:.9},'Tüm takımı iyileştirir.'],
 ['c6','Diriliş',13,.35,'dead',{revive:.4},'Düşen dostu diriltir.'],
 ['c7','Kutsal Çekiç',16,.2,'one',{pow:1.6,el:'holy',st:[['stun',.3,1]]},'Işıktan çekiç.'],
 ['c8','Kutsama',20,.22,'allies',{buff:[['atkup',3],['regen',3]]},'Takımı kutsar.'],
 ['c9','Işık Patlaması',25,.28,'all',{pow:1.05,el:'holy'},'Tüm düşmanlara ışık.'],
 ['c10','Lütuf',32,.3,'allies',{heal:1.3,cure:1},'Büyük iyileştirme ve arınma.'],
 ['c11','Yargı Günü',40,.34,'all',{pow:1.45,el:'holy',st:[['stun',.2,1]]},'Kutsal yargı.'],
 ['c12','Mucize',52,.45,'dead',{revive:1},'Tam canla diriltir.'],
 ['c13','Cennet Işını',60,.36,'one',{pow:3.0,el:'holy'},'Göklerden ışın.']]);
defSk('lancer',[
 ['l1','Delici Mızrak',1,.13,'one',{pow:1.4,st:[['defdn',.3,3]]},'Zırh deler.'],
 ['l2','Süpürme',4,.22,'all',{pow:.8},'Mızrakla geniş savuruş.'],
 ['l3','Kalkan Duvarı',6,.16,'self',{buff:[['defup',3],['taunt',2]]},'Savunma ve kışkırtma.'],
 ['l4','Hücum',9,.2,'one',{pow:1.65,st:[['stun',.3,1]]},'İleri atılıp vurur.'],
 ['l5','Alev Ucu',12,.18,'one',{pow:1.5,el:'fire',st:[['burn',.5,3]]},'Alevli mızrak.'],
 ['l6','Üçlü Dürtü',15,.22,'one',{pow:.6,hits:3},'Üç hızlı dürtü.'],
 ['l7','Savaş Sancağı',18,.22,'allies',{buff:[['defup',3],['atkup',2]]},'Takımı güçlendirir.'],
 ['l8','Delip Geç',22,.26,'all',{pow:1.0,st:[['defdn',.4,3]]},'Saflardan geçer.'],
 ['l9','Şimşek Mızrağı',27,.24,'one',{pow:1.9,el:'thun',st:[['stun',.3,1]]},'Şimşekli darbe.'],
 ['l10','Sıçrama',33,.3,'one',{pow:2.3},'Havadan inen darbe.'],
 ['l11','Mızrak Fırtınası',41,.34,'all',{pow:.65,hits:3,rand:1},'Rastgele dürtüler.'],
 ['l12','Kırılmaz Saf',50,.3,'allies',{buff:[['shield',3],['defup',3]]},'Takıma kalkan.'],
 ['l13','Ejder Kazığı',60,.38,'one',{pow:3.1,el:'fire'},'Ejder alevli kazık.']]);
defSk('druid',[
 ['d1','Diken Fırlat',1,.12,'one',{pow:1.4,el:'earth'},'Toprak hasarı.'],
 ['d2','Yenilenme',2,.14,'ally',{buff:[['regen',4]],heal:.5},'Zamanla iyileştirir.'],
 ['d3','Sarmaşık',5,.15,'one',{pow:.8,el:'earth',st:[['slow',.8,3],['stun',.25,1]]},'Hedefi sarar.'],
 ['d4','Ay Işını',8,.16,'one',{pow:1.5,el:'holy'},'Gümüş ışık.'],
 ['d5','Sürü Çağrısı',11,.24,'all',{pow:.85,el:'earth'},'Hayvan sürüsü saldırır.'],
 ['d6','Kabuk Deri',14,.18,'allies',{buff:[['defup',3]]},'Takıma kabuk zırh.'],
 ['d7','Rüzgâr Çığlığı',17,.24,'all',{pow:.9,el:'wind',st:[['blind',.3,3]]},'Rüzgâr dalgası.'],
 ['d8','Doğanın Şifası',20,.3,'allies',{heal:.9,cure:1},'Takımı iyileştirir.'],
 ['d9','Yıldırım Çağrısı',25,.24,'one',{pow:2.0,el:'thun',st:[['stun',.3,1]]},'Gökten şimşek.'],
 ['d10','Deprem',31,.32,'all',{pow:1.2,el:'earth',st:[['stun',.2,1]]},'Yeri sarsar.'],
 ['d11','Zehirli Sporlar',38,.28,'all',{pow:.6,st:[['poison',.8,4]]},'Zehirli bulut.'],
 ['d12','Hayat Ağacı',48,.4,'allies',{heal:1.4,buff:[['regen',3]]},'Büyük yenilenme.'],
 ['d13','Kasırga',58,.38,'all',{pow:1.8,el:'wind'},'Dev kasırga.']]);
defSk('monk',[
 ['k1','Yumruk Zinciri',1,.13,'one',{pow:.5,hits:3},'Üç hızlı yumruk.'],
 ['k2','Avuç Darbesi',3,.14,'one',{pow:1.2,st:[['stun',.35,1]]},'Sersemletir.'],
 ['k3','Meditasyon',5,.0,'self',{mpgain:.3,buff:[['regen',2]]},'Ki toplar (sıra harcar).'],
 ['k4','Dönen Tekme',8,.22,'all',{pow:.8},'Tüm düşmanlara tekme.'],
 ['k5','Demir Beden',11,.16,'self',{buff:[['defup',3],['evade',2]]},'Savunma ve kaçınma.'],
 ['k6','Kaplan Pençesi',14,.18,'one',{pow:1.5,st:[['bleed',.5,3]]},'Yırtıcı darbe.'],
 ['k7','Ki Patlaması',17,.22,'one',{pow:1.7,el:'holy'},'İç enerji dalgası.'],
 ['k8','Rüzgâr Adımı',20,.18,'self',{buff:[['haste',3],['atkup',2]]},'Hız ve güç.'],
 ['k9','Yedi Yumruk',25,.28,'one',{pow:.4,hits:7},'Yedi vuruş.'],
 ['k10','Sarsıcı Dalga',31,.3,'all',{pow:1.1,el:'wind',st:[['stun',.2,1]]},'Ki dalgası.'],
 ['k11','Ejder Tekmesi',38,.3,'one',{pow:2.5,el:'fire'},'Alevli tekme.'],
 ['k12','Aydınlanma',48,.32,'self',{buff:[['atkup',4],['haste',4],['regen',4]],cure:1},'Mutlak odak.'],
 ['k13','Kıyamet Yumruğu',58,.38,'one',{pow:3.2,critB:30},'Tek büyük yumruk.']]);
/* ---- Alt sınıflar (Sv 30, sınıf görevi) ve Uyanış (Sv 70) ---- */
const SUB={
 paladin:{cls:'warrior',n:'Paladin',d:'Kutsal kalkan ve ışık. Dayanıklılık ve iyileştirme.',col:'#ffe28a',pas:{def:.18,hp:.15},look:['cape_white','sh_plate_gold'],wings:'wg_feather_white',limit:{n:'Meleklerin İnişi',tgt:'all',pow:4.6,el:'holy',anim:'melee'}},
 berserker:{cls:'warrior',n:'Berserker',d:'Kan ve öfke. Yüksek hasar, can çalma, kanatma.',col:'#ff5a4a',pas:{atk:.18,crit:5,life:4,def:-.08},look:['cape_red','ha_horns_black'],wings:'wg_bat_red',limit:{n:'Kızıl Kıyamet',tgt:'all',pow:5,el:'phys',anim:'melee'}},
 elemental:{cls:'mage',n:'Elementalist',d:'Saf element gücü. Daha geniş ve yıkıcı alan büyüleri.',col:'#7fd8ff',pas:{atk:.2,mp:.15},look:['cape_teal','n_gem_blue'],wings:'wg_lunar_teal',limit:{n:'Element Çağı',tgt:'all',pow:2.1,hits:3,el:'rand',anim:'cast'}},
 necro:{cls:'mage',n:'Nekromans',d:'Ölümün efendisi. Can emme, lanetler ve zayıflatma.',col:'#b070ff',pas:{atk:.12,life:6,hp:.08},look:['cape_black','sh_mantal_black'],wings:'wg_bat_purple',limit:{n:'Ruh Hasadı',tgt:'all',pow:4.2,el:'dark',drain:1,anim:'cast'}},
 sniper:{cls:'ranger',n:'Keskin Nişancı',d:'Tek atış, tek ölüm. Devasa kritik hasar.',col:'#c0ff8a',pas:{crit:10,critd:40},look:['cape_forest','h_feather_black'],wings:'wg_feather_gold',limit:{n:'Kıyamet Oku',tgt:'one',pow:9,critB:60,anim:'shoot'}},
 beastm:{cls:'ranger',n:'Vahşi Avcı',d:'Doğanın yırtıcısı. Zehir, kanama, sürü saldırıları.',col:'#8fd060',pas:{atk:.1,spd:3,hp:.08},look:['cape_yellow','sh_leather_brown'],wings:'wg_lizard_bronze',limit:{n:'Sürü Kralı',tgt:'all',pow:4.4,st:[['bleed',1,3]],anim:'shoot'}},
 shadowd:{cls:'rogue',n:'Gölge Dansçısı',d:'Görünmez ölüm. Kaçınma ve çok vuruşlu kombolar.',col:'#a080ff',pas:{eva:10,spd:3,crit:5},look:['cape_black','sh_mantal_black'],wings:'wg_bat_black',limit:{n:'Gölgelerin Dansı',tgt:'all',pow:1.1,hits:8,rand:1,el:'dark',anim:'melee'}},
 venom:{cls:'rogue',n:'Zehir Efendisi',d:'Her yara zehirli. Ağır zamanla hasar ve çökertme.',col:'#7cd24a',pas:{atk:.12,hp:.1},look:['cape_forest','n_gem_green'],wings:'wg_lizard_black',limit:{n:'Kara Veba',tgt:'all',pow:3,st:[['poison',1,5],['defdn',1,3]],anim:'melee'}},
 saint:{cls:'cleric',n:'Aziz',d:'Mucizelerin taşıyıcısı. Güçlü iyileştirme ve koruma.',col:'#fff2b0',pas:{mp:.2,hp:.15,def:.1},look:['cape_white','n_cross_gold_blue'],wings:'wg_feather_white',limit:{n:'Cennetin Kucağı',tgt:'allies',heal:4,cure:1,anim:'cast'}},
 inquis:{cls:'cleric',n:'Engizisyoncu',d:'Kutsal ateş. Yakıcı ışık ve yargı.',col:'#ff9a40',pas:{atk:.2,crit:4},look:['cape_red','n_cross_gold_red'],wings:'wg_feather_red',limit:{n:'Arınma Ateşi',tgt:'all',pow:4.6,el:'holy',st:[['burn',1,3]],anim:'cast'}},
 dragoon:{cls:'lancer',n:'Ejder Süvarisi',d:'Ejder alevi ve gökten inen darbeler.',col:'#ff7a3a',pas:{atk:.15,crit:4,hp:.05},look:['cape_red','sh_legion_gold'],wings:'wg_lizard_bronze',limit:{n:'Ejder İnişi',tgt:'all',pow:5,el:'fire',anim:'thrust'}},
 stormlance:{cls:'lancer',n:'Fırtına Mızrağı',d:'Şimşek hızında delici saldırılar.',col:'#7ad0ff',pas:{spd:4,atk:.1,def:.08},look:['cape_navy','sh_plate_silver'],wings:'wg_lunar_sky',limit:{n:'Yıldırım Hücumu',tgt:'all',pow:4.6,el:'thun',st:[['stun',.5,1]],anim:'thrust'}},
 warden:{cls:'druid',n:'Kadim Koruyucu',d:'Ormanın kalkanı. Yenilenme, kök ve dayanıklılık.',col:'#8fe070',pas:{hp:.2,def:.15},look:['cape_forest','ha_horns_steel'],wings:'wg_lunar_gold',limit:{n:'Dünya Ağacı',tgt:'allies',heal:3,buff:[['defup',3],['regen',3]],anim:'cast'}},
 stormcall:{cls:'druid',n:'Fırtına Çağıran',d:'Gökyüzünün sesi. Şimşek ve kasırga.',col:'#9cc8ff',pas:{atk:.2,spd:2},look:['cape_navy','n_gem_blue'],wings:'wg_lunar_sky',limit:{n:'Kıyamet Fırtınası',tgt:'all',pow:4.8,el:'thun',anim:'cast'}},
 ironfist:{cls:'monk',n:'Demir Yumruk',d:'Kırılmaz beden, ezici yumruklar.',col:'#d0a070',pas:{atk:.12,def:.15,hp:.1},look:['cape_maroon','br_gold'],wings:'wg_feather_red',limit:{n:'Dağ Kıran',tgt:'all',pow:4.6,st:[['stun',.6,1]],anim:'melee'}},
 windsage:{cls:'monk',n:'Rüzgâr Ermişi',d:'Rüzgâr gibi hızlı, gölge gibi yakalanmaz.',col:'#c0f0e0',pas:{spd:5,eva:8,crit:5},look:['cape_white','br_silver'],wings:'wg_lunar_lunar',limit:{n:'Göksel Kasırga',tgt:'all',pow:.9,hits:6,rand:1,el:'wind',anim:'melee'}}
};
const SUBOF=c=>Object.keys(SUB).filter(k=>SUB[k].cls===c);
const SUBSK={
 paladin:[['pa1','Kutsal Darbe',30,.22,'one',{pow:2.1,el:'holy'},'Işık yüklü kılıç.'],['pa2','Işık Kalkanı',34,.26,'allies',{buff:[['shield',3]]},'Takıma kalkan.'],['pa3','Şifalı Dokunuş',38,.22,'ally',{heal:1.4,cure:1},'İyileştirir, arındırır.'],['pa4','Yargı',44,.32,'all',{pow:1.4,el:'holy',st:[['stun',.2,1]]},'Kutsal yargı.'],['pa5','Kutsal Zırh',52,.26,'self',{buff:[['defup',4],['shield',3],['regen',3]]},'Neredeyse yenilmez.'],['pa6','Meleklerin Gazabı',62,.4,'all',{pow:1.9,el:'holy'},'Gökten kılıçlar.']],
 berserker:[['be1','Kanlı Yarma',30,.22,'one',{pow:2.1,st:[['bleed',.6,3]]},'Kanatan yarma.'],['be2','Öfke Patlaması',34,.2,'self',{buff:[['atkup',4],['haste',3]]},'Kontrolsüz güç.'],['be3','Kemik Kıran',38,.26,'one',{pow:.9,hits:3},'Üç ağır darbe.'],['be4','Kızıl Girdap',44,.32,'all',{pow:1.4,drain:1},'Can emen girdap.'],['be5','Acı Yok',52,.22,'self',{buff:[['regen',4],['defup',2]],cure:1},'Acıyı unutur.'],['be6','Katliam',62,.4,'all',{pow:.8,hits:3,rand:1},'Kanlı hasat.']],
 elemental:[['el1','Alev Fırtınası',30,.3,'all',{pow:1.5,el:'fire',st:[['burn',.6,3]]},'Ateş seli.'],['el2','Buzul Çağı',34,.3,'all',{pow:1.5,el:'ice',st:[['freeze',.3,1]]},'Buz devri.'],['el3','Gök Gürlemesi',38,.3,'all',{pow:1.55,el:'thun',st:[['stun',.25,1]]},'Şimşek yağmuru.'],['el4','Element Kalkanı',44,.24,'allies',{buff:[['shield',3],['defup',3]]},'Element bariyeri.'],['el5','Toprak Ana',52,.36,'all',{pow:1.8,el:'earth',st:[['slow',.6,3]]},'Dev kayalar.'],['el6','Kara Delik',62,.45,'all',{pow:2.3,el:'dark'},'Her şeyi yutar.']],
 necro:[['ne1','Ruh Emme',30,.22,'one',{pow:2.0,el:'dark',drain:1},'Can çalar.'],['ne2','Veba',34,.26,'all',{pow:.6,st:[['poison',.9,4]]},'Zehirli lanet.'],['ne3','Zayıflatma',38,.24,'all',{pow:.5,el:'dark',st:[['atkdn',.8,3],['defdn',.6,3]]},'Düşmanları çökertir.'],['ne4','Kemik Kalkanı',44,.24,'self',{buff:[['shield',3],['defup',3]]},'Kemikten zırh.'],['ne5','Ölüleri Kaldır',52,.38,'dead',{revive:.6},'Düşen dostu kaldırır.'],['ne6','Ölüm Hükmü',62,.42,'one',{pow:4.0,el:'dark'},'Yıkıcı karanlık.']],
 sniper:[['sn1','Nişan Al',30,.18,'self',{buff:[['atkup',4]]},'Bir sonraki atışlar ölümcül.'],['sn2','Göz Oku',34,.24,'one',{pow:2.4,critB:40},'Zayıf noktaya ok.'],['sn3','Delici Mermi',38,.28,'one',{pow:2.0,st:[['defdn',1,3]]},'Zırhı deler.'],['sn4','Sessiz Atış',44,.26,'one',{pow:2.8,critB:30,st:[['stun',.3,1]]},'Sessiz ölüm.'],['sn5','Kartal Gözü',52,.2,'self',{buff:[['haste',4],['atkup',4]]},'Mutlak odak.'],['sn6','İnfaz',62,.45,'one',{pow:4.8,critB:50},'Kesin ölüm.']],
 beastm:[['bm1','Kurt Sürüsü',30,.3,'all',{pow:1.3,st:[['bleed',.5,3]]},'Kurtlar saldırır.'],['bm2','Yılan Oku',34,.22,'one',{pow:1.6,st:[['poison',1,4]]},'Ağır zehir.'],['bm3','Kartal Pençesi',38,.24,'one',{pow:2.2,st:[['blind',.5,3]]},'Gözü oyar.'],['bm4','Vahşi Ruh',44,.26,'allies',{buff:[['atkup',3],['haste',3]]},'Takıma vahşilik.'],['bm5','Ayı Kükremesi',52,.34,'all',{pow:1.6,st:[['stun',.3,1]]},'Korku saçar.'],['bm6','Yırtıcı Yağmur',62,.42,'all',{pow:.9,hits:4,rand:1,st:[['bleed',.5,3]]},'Ok ve pençe.']],
 shadowd:[['sd1','Gölge Bıçağı',30,.22,'one',{pow:1.1,hits:2,el:'dark'},'İki gölge kesiği.'],['sd2','Yok Oluş',34,.2,'self',{buff:[['evade',3],['haste',3]]},'Gölgeye karışır.'],['sd3','Bin Kesik',38,.3,'one',{pow:.5,hits:6},'Altı kesik.'],['sd4','Gölge Kopyası',44,.3,'all',{pow:1.4,el:'dark'},'Kopyalar saldırır.'],['sd5','Ölüm Dansı',52,.38,'all',{pow:.6,hits:4,rand:1,el:'dark'},'Rastgele ölüm.'],['sd6','Gece Yarısı',62,.45,'one',{pow:4.6,critB:50,el:'dark'},'Kaçınılmaz son.']],
 venom:[['vn1','Kara Zehir',30,.22,'one',{pow:1.2,st:[['poison',1,5]]},'Ölümcül zehir.'],['vn2','Zehir Bulutu',34,.28,'all',{pow:.6,st:[['poison',.9,4]]},'Tüm düşmanları zehirler.'],['vn3','Çürütme',38,.24,'one',{pow:1.4,st:[['defdn',1,3],['atkdn',.6,3]]},'Çürütür.'],['vn4','Panzehir Ustası',44,.2,'allies',{heal:.6,cure:1},'Takımı arındırır.'],['vn5','Asit Yağmuru',52,.36,'all',{pow:1.5,el:'earth',st:[['defdn',.6,3]]},'Eritir.'],['vn6','Veba Yayıcı',62,.44,'all',{pow:1.8,st:[['poison',1,5]]},'Büyük salgın.']],
 saint:[['sa1','Büyük Şifa',30,.28,'ally',{heal:2.4},'Tam iyileştirme.'],['sa2','Kutsal Koruma',34,.3,'allies',{buff:[['shield',3],['regen',3]]},'Takıma kalkan.'],['sa3','Toplu Diriliş',38,.5,'dead',{revive:.8},'Güçlü diriliş.'],['sa4','Işık Hücresi',44,.3,'all',{pow:1.4,el:'holy',st:[['stun',.25,1]]},'Işıkta hapseder.'],['sa5','Kutsal Hale',52,.36,'allies',{heal:1.6,buff:[['defup',3]],cure:1},'Kutsal hale.'],['sa6','Mucizeler Mucizesi',62,.5,'allies',{heal:2.6,cure:1},'Her yarayı kapatır.']],
 inquis:[['iq1','Kutsal Ateş',30,.22,'one',{pow:2.0,el:'holy',st:[['burn',.6,3]]},'Yakan ışık.'],['iq2','Günah Çıkarma',34,.26,'one',{pow:1.4,st:[['defdn',1,3],['stun',.3,1]]},'Diz çöktürür.'],['iq3','Arınma Alevi',38,.32,'all',{pow:1.4,el:'fire',st:[['burn',.6,3]]},'Ateşle arındırır.'],['iq4','Yüce Hüküm',44,.3,'one',{pow:2.8,el:'holy'},'Kutsal hüküm.'],['iq5','Şehit Ruhu',52,.24,'self',{buff:[['atkup',4],['regen',3]]},'Kutsal öfke.'],['iq6','Kıyamet Yargısı',62,.45,'all',{pow:2.0,el:'holy',st:[['burn',.8,3]]},'Son yargı.']],
 dragoon:[['dg1','Ejder Sıçrayışı',30,.26,'one',{pow:2.4},'Göklerden iner.'],['dg2','Alev Nefesi',34,.28,'all',{pow:1.3,el:'fire',st:[['burn',.5,3]]},'Ejder alevi.'],['dg3','Pul Zırh',38,.2,'self',{buff:[['defup',4],['regen',3]]},'Ejder pulları.'],['dg4','Kızıl Kazık',44,.28,'one',{pow:2.7,el:'fire',st:[['burn',.7,3]]},'Alevli kazık.'],['dg5','Ejder Kükremesi',52,.3,'allies',{buff:[['atkup',4]]},'Takıma ejder gücü.'],['dg6','Göktaşı Dalışı',62,.44,'all',{pow:2.1,el:'fire'},'Dev dalış.']],
 stormlance:[['sl1','Şimşek Dürtüsü',30,.22,'one',{pow:1.0,hits:2,el:'thun'},'İki şimşekli dürtü.'],['sl2','Fırtına Adımı',34,.2,'self',{buff:[['haste',4],['evade',2]]},'Şimşek hızı.'],['sl3','Zincir Mızrak',38,.3,'all',{pow:1.4,el:'thun',st:[['stun',.25,1]]},'Zincirleme şimşek.'],['sl4','Gök Kazığı',44,.28,'one',{pow:2.8,el:'thun'},'Gökten kazık.'],['sl5','Kasırga Mızrağı',52,.36,'all',{pow:1.6,el:'wind',st:[['blind',.4,3]]},'Rüzgâr girdabı.'],['sl6','Yıldırım Yolu',62,.44,'all',{pow:.8,hits:4,rand:1,el:'thun'},'Şimşek yağmuru.']],
 warden:[['wd1','Kök Hapsi',30,.24,'all',{pow:.8,el:'earth',st:[['stun',.35,1]]},'Kökler bağlar.'],['wd2','Kabuk Kalkanı',34,.26,'allies',{buff:[['shield',3],['defup',3]]},'Ağaç kabuğu.'],['wd3','Yeşil Nefes',38,.3,'allies',{heal:1.3,buff:[['regen',3]]},'Doğanın nefesi.'],['wd4','Ent Yumruğu',44,.28,'one',{pow:2.6,el:'earth'},'Dev ağaç yumruğu.'],['wd5','Orman Ruhu',52,.34,'dead',{revive:.7},'Ormandan dönüş.'],['wd6','Dünya Kökü',62,.44,'all',{pow:2.0,el:'earth',st:[['slow',.7,3]]},'Dünyanın kökleri.']],
 stormcall:[['sc1','Yıldırım Zinciri',30,.28,'all',{pow:1.4,el:'thun'},'Zincir şimşek.'],['sc2','Kasırga Gözü',34,.3,'all',{pow:1.4,el:'wind',st:[['blind',.4,3]]},'Kasırga.'],['sc3','Fırtına Bulutu',38,.26,'one',{pow:2.5,el:'thun',st:[['stun',.35,1]]},'Kara bulut.'],['sc4','Rüzgâr Kalkanı',44,.22,'allies',{buff:[['evade',2],['haste',3]]},'Rüzgâr perdesi.'],['sc5','Dolu Yağmuru',52,.36,'all',{pow:1.7,el:'ice',st:[['freeze',.25,1]]},'Buz yağmuru.'],['sc6','Gökyüzü Kırılması',62,.46,'all',{pow:2.3,el:'thun'},'Gökyüzü yarılır.']],
 ironfist:[['if1','Dağ Yumruğu',30,.24,'one',{pow:2.2,st:[['stun',.4,1]]},'Ezici yumruk.'],['if2','Demir Deri',34,.2,'self',{buff:[['defup',4],['shield',2]]},'Taş gibi beden.'],['if3','Sarsıntı',38,.3,'all',{pow:1.3,el:'earth',st:[['stun',.3,1]]},'Yer sarsılır.'],['if4','Kemik Kırıcı',44,.28,'one',{pow:.8,hits:4},'Dört ezici darbe.'],['if5','Sarsılmaz',52,.26,'self',{buff:[['regen',4],['defup',4]],cure:1},'Yıkılmaz.'],['if6','Meteor Yumruğu',62,.44,'one',{pow:4.6},'Gökten düşen yumruk.']],
 windsage:[['ws1','Rüzgâr Tekmesi',30,.22,'one',{pow:1.0,hits:2,el:'wind'},'Rüzgâr kesikleri.'],['ws2','Gölge Adım',34,.2,'self',{buff:[['evade',3],['haste',3]]},'Yakalanmaz.'],['ws3','Hortum Tekmesi',38,.3,'all',{pow:1.4,el:'wind',st:[['blind',.3,3]]},'Dönen tekme.'],['ws4','Bin Avuç',44,.3,'one',{pow:.45,hits:8},'Sekiz darbe.'],['ws5','Huzur',52,.0,'self',{mpgain:.5,buff:[['regen',3]]},'İç huzur (sıra harcar).'],['ws6','Gök Ejderi',62,.44,'all',{pow:.8,hits:5,rand:1,el:'wind'},'Rüzgâr ejderi.']]
};
for(const k in SUBSK)defSk(SUB[k].cls,SUBSK[k],k);
// Uyanış yetenekleri: her alt sınıfa 2
const AWK={
 paladin:[['Işığın Kılıcı',{pow:4.2,el:'holy'},'one'],['Kutsal Kale',{buff:[['shield',4],['defup',4],['regen',4]]},'allies']],
 berserker:[['Kızıl Fırtına',{pow:1.2,hits:5,rand:1,drain:1},'all'],['Ölümsüz Öfke',{buff:[['atkup',5],['regen',4],['haste',4]],cure:1},'self']],
 elemental:[['Elementlerin Kıyameti',{pow:2.8,el:'rand'},'all'],['Arkana Seli',{mpgain:.6,buff:[['haste',3]]},'self']],
 necro:[['Ruh Fırtınası',{pow:2.6,el:'dark',drain:1},'all'],['Ölüm Ordusu',{revive:1},'dead']],
 sniper:[['Tanrı Oku',{pow:6.5,critB:60},'one'],['Kartal Ruhu',{buff:[['atkup',5],['haste',5]]},'self']],
 beastm:[['Ejder Avı',{pow:1.6,hits:4,rand:1,st:[['bleed',.8,3]]},'all'],['Sürü Bağı',{buff:[['atkup',4],['regen',3]]},'allies']],
 shadowd:[['Gölge İmparatoru',{pow:.7,hits:10,rand:1,el:'dark'},'all'],['Hiçlik Örtüsü',{buff:[['evade',4],['haste',4]]},'self']],
 venom:[['Kıyamet Vebası',{pow:2.4,st:[['poison',1,6],['atkdn',1,3]]},'all'],['Zehir Bağışıklığı',{heal:1.2,cure:1},'allies']],
 saint:[['İlahi Müdahale',{heal:3.5,cure:1,buff:[['shield',3]]},'allies'],['Yeniden Doğuş',{revive:1},'dead']],
 inquis:[['Güneş Hükmü',{pow:3,el:'holy',st:[['burn',1,3]]},'all'],['Kutsal Öfke',{buff:[['atkup',5],['regen',3]]},'self']],
 dragoon:[['Ejder Tanrısı',{pow:3,el:'fire',st:[['burn',1,3]]},'all'],['Ejder Kanı',{buff:[['atkup',5],['defup',4]]},'self']],
 stormlance:[['Göklerin Mızrağı',{pow:5.5,el:'thun',st:[['stun',.6,1]]},'one'],['Fırtına Saflığı',{buff:[['haste',5],['evade',3]]},'allies']],
 warden:[['Yaşam Ağacı',{heal:3,buff:[['regen',5],['defup',3]]},'allies'],['Dağların Öfkesi',{pow:2.8,el:'earth',st:[['stun',.4,1]]},'all']],
 stormcall:[['Tanrıların Fırtınası',{pow:3.1,el:'thun',st:[['stun',.3,1]]},'all'],['Rüzgârın Kanatları',{buff:[['haste',5],['evade',3]]},'allies']],
 ironfist:[['Titan Yumruğu',{pow:6,st:[['stun',.7,1]]},'one'],['Elmas Beden',{buff:[['defup',5],['shield',4],['regen',4]]},'self']],
 windsage:[['Bin Rüzgâr',{pow:.6,hits:12,rand:1,el:'wind'},'all'],['Boşluk Adımı',{buff:[['evade',5],['haste',5]]},'self']]};
for(const k in AWK)defSk(SUB[k].cls,AWK[k].map((a,i)=>['aw_'+k+i,a[0],i?88:72,i?.5:.5,a[2],a[1],'Uyanış yeteneği.']),k+'_awk');
// sınıf yetenek listesi (eğitmen için)
const SK={};
for(const id in SKX){const s=SKX[id];(SK[s.cls]=SK[s.cls]||[]).push(s)}
for(const c in SK)SK[c].sort((a,b)=>a.lv-b.lv);
/* ---- Ek aktif yetenekler (kombolar: bonus=durumdaki hedefe ek hasar, det=durumu patlat, exec=infaz, pierce=zırh delme) ---- */
defSk('warrior',[
 ['w15','Yaralayıcı Kesik',2,.12,'one',{pow:1.0,st:[['bleed',.7,3]]},'Kanatan kesik.'],
 ['w16','Kanlı İnfaz',7,.18,'one',{pow:1.1,det:['bleed',.45]},'Kanamayı patlatır: kalan her tur için +%45 hasar.'],
 ['w17','Omuz Darbesi',9,.14,'one',{pow:1.0,bonus:['stun',1.9]},'Sersemlemiş hedefe ×1.9 hasar.'],
 ['w18','Zırh Yaran',12,.16,'one',{pow:1.2,pierce:.45,st:[['defdn',.6,3]]},'Zırhı deler ve kırar.'],
 ['w19','Son Darbe',16,.2,'one',{pow:1.3,exec:.3},'Canı %30\'un altındaki hedefe ×2.'],
 ['w20','Öfke Patlaması',19,.0,'self',{mpgain:.3,buff:[['atkup',2]]},'Öfke toplar, güçlenir.'],
 ['w21','Çifte Savuruş',21,.24,'all',{pow:.55,hits:2},'Herkese iki savuruş.'],
 ['w22','Alev Girdabı',24,.28,'all',{pow:.75,el:'fire',st:[['burn',.45,3]]},'Alevli dönüş.'],
 ['w23','Yanık Kesik',28,.22,'one',{pow:1.3,el:'fire',bonus:['burn',1.7]},'Yanan hedefe ×1.7.'],
 ['w24','Savaş Ağası Narası',34,.3,'allies',{buff:[['atkup',3],['haste',2]]},'Takım: güç ve hız.'],
 ['w25','Kalkan Kalesi',37,.24,'allies',{buff:[['defup',3],['shield',2]]},'Takıma kalkan.'],
 ['w26','Deprem Kılıcı',44,.32,'all',{pow:1.2,el:'earth',bonus:['stun',1.5]},'Sersemlemişlere ağır hasar.'],
 ['w27','Hükümdar Kesiği',52,.34,'one',{pow:2.4,pierce:.3,exec:.25},'Delici infaz.'],
 ['w28','Kıyamet Hükmü',62,.42,'all',{pow:1.4,det:['bleed',.3]},'Tüm kanamaları patlatır.']]);
defSk('mage',[
 ['m15','Kıvılcım',2,.08,'one',{pow:1.1,el:'fire',st:[['burn',.5,3]]},'Ucuz ateş.'],
 ['m16','Tutuşturma',7,.16,'one',{pow:1.0,el:'fire',det:['burn',.5]},'Yanığı patlatır.'],
 ['m17','Buz Kırılması',9,.16,'one',{pow:1.1,el:'ice',bonus:['freeze',2.2]},'Donmuş hedefe ×2.2.'],
 ['m18','Arkan Füze',12,.14,'one',{pow:.5,hits:3,el:'holy'},'Üç küçük füze.'],
 ['m19','Mana Kalkanı',15,.18,'self',{buff:[['shield',3],['defup',2]]},'Kendine bariyer.'],
 ['m20','Statik Alan',19,.24,'all',{pow:.6,el:'thun',st:[['stun',.2,1],['slow',.4,3]]},'Şimşek alanı.'],
 ['m21','Yavaşlatma',22,.16,'one',{pow:.3,st:[['slow',1,3],['defdn',.5,3]]},'Hedefi yavaşlatır.'],
 ['m22','Aşırı Yük',27,.28,'one',{pow:1.4,el:'thun',bonus:['stun',1.8]},'Sersemlemişe ×1.8.'],
 ['m23','Büyü Hırsızı',31,.0,'one',{pow:.6,mpgain:.2},'Hasar verir, kaynak toplar.'],
 ['m24','Ateş Seli',35,.36,'all',{pow:1.1,el:'fire',bonus:['burn',1.5]},'Yananlara ek hasar.'],
 ['m25','Buz Prizması',41,.3,'one',{pow:2.1,el:'ice',st:[['freeze',.4,1]]},'Güçlü buz.'],
 ['m26','Arkan Patlama',50,.4,'all',{pow:1.5,el:'holy',pierce:.3},'Delici arkana.'],
 ['m27','Element Uyumu',55,.3,'self',{buff:[['atkup',4],['haste',3]],mpgain:.15},'Büyük güçlenme.'],
 ['m28','Süpernova',64,.5,'all',{pow:2.2,el:'fire',det:['burn',.3]},'Yanıkları patlatan nova.']]);
defSk('ranger',[
 ['r14','Hızlı Atış',2,.1,'one',{pow:.55,hits:2},'İki hızlı ok.'],
 ['r15','Tuzak',5,.14,'one',{pow:.5,st:[['stun',.5,1],['slow',.8,3]]},'Ayak tuzağı.'],
 ['r16','Zehir Patlatan',9,.16,'one',{pow:1.0,det:['poison',.4]},'Zehri patlatır.'],
 ['r17','Kartal Gözü',14,.14,'self',{buff:[['atkup',3]],mpgain:.1},'Odaklan.'],
 ['r18','Yaralı Av',17,.18,'one',{pow:1.2,bonus:['bleed',1.6],st:[['bleed',.5,3]]},'Kanayana ek hasar.'],
 ['r19','Kör Avcı',19,.16,'one',{pow:1.2,bonus:['blind',1.7]},'Kör hedefe ×1.7.'],
 ['r20','Zincir Ok',23,.26,'all',{pow:.7,el:'thun',st:[['stun',.15,1]]},'Sıçrayan şimşek oku.'],
 ['r21','Geri Sıçrama',27,.16,'self',{buff:[['evade',2],['haste',2]]},'Kaçınma ve hız.'],
 ['r22','Delip Geçen Ok',32,.26,'one',{pow:2.0,pierce:.5},'Zırhı deler.'],
 ['r23','Av Avcısı',36,.28,'one',{pow:1.6,exec:.3,critB:20},'Zayıflamış avı bitirir.'],
 ['r24','Zehir Yağmuru',41,.32,'all',{pow:.6,st:[['poison',.9,4]]},'Zehirli ok bulutu.'],
 ['r25','Buz Fırtınası Oku',50,.36,'all',{pow:1.2,el:'ice',st:[['freeze',.25,1]]},'Buz okları.'],
 ['r26','Ölüm Damgası',53,.24,'one',{pow:.4,st:[['defdn',1,3],['blind',.6,3]]},'Hedefi işaretler.'],
 ['r27','Gök Delen',62,.44,'one',{pow:3.4,pierce:.4,critB:30},'Tek ok, tek ölüm.']]);
defSk('rogue',[
 ['g14','Arkadan Bıçak',2,.1,'one',{pow:1.2,bonus:['stun',2.0]},'Sersemlemişe ×2.'],
 ['g15','Toz Atma',4,.1,'one',{pow:.3,st:[['blind',.9,3]]},'Gözüne toz.'],
 ['g16','Zehir Patlatma',9,.16,'one',{pow:1.0,det:['poison',.5]},'Zehri patlatır.'],
 ['g17','Kesik Fırtınası',12,.18,'one',{pow:.4,hits:4,st:[['bleed',.3,3]]},'Dört kesik.'],
 ['g18','Gölgede Saklan',16,.14,'self',{buff:[['evade',3],['atkup',2]]},'Gölgeye karış.'],
 ['g19','Kör Noktası',19,.18,'one',{pow:1.3,bonus:['blind',1.8]},'Kör hedefe ×1.8.'],
 ['g20','Yağma',22,.12,'one',{pow:.9,steal:1},'Vurur ve altın çalar.'],
 ['g21','Kanlı Dans',26,.26,'all',{pow:.5,hits:2,st:[['bleed',.5,3]]},'Herkesi kanatır.'],
 ['g22','Boğaz Kesme',33,.26,'one',{pow:1.5,exec:.35,critB:25},'İnfaz.'],
 ['g23','Zehirli Bulut',37,.3,'all',{pow:.5,st:[['poison',1,4],['slow',.4,3]]},'Zehirli duman.'],
 ['g24','Ölümcül Kombo',42,.3,'one',{pow:1.0,det:['bleed',.5],bonus:['poison',1.4]},'Kanamayı patlatır, zehirliye ek.'],
 ['g25','Gölge Klonu',50,.32,'all',{pow:.6,hits:3,rand:1,el:'dark'},'Klonlar saldırır.'],
 ['g26','Sessiz Ölüm',58,.4,'one',{pow:2.8,pierce:.5,critB:40},'Sessiz ve kesin.'],
 ['g27','Kanlı Ay',64,.46,'all',{pow:1.6,el:'dark',det:['bleed',.3]},'Tüm kanamaları patlatır.']]);
defSk('cleric',[
 ['c14','Kutsal Ateş',3,.12,'one',{pow:1.0,el:'holy',st:[['burn',.4,3]]},'Yakan ışık.'],
 ['c15','Hızlı Şifa',6,.12,'ally',{heal:.9},'Ucuz şifa.'],
 ['c16','Işık Zinciri',9,.2,'all',{pow:.6,el:'holy',st:[['blind',.3,3]]},'Işık zinciri.'],
 ['c17','Koruyucu Melek',12,.24,'ally',{buff:[['shield',3],['regen',3]]},'Bir dosta melek.'],
 ['c18','Arındıran Işık',15,.18,'one',{pow:1.2,el:'holy',bonus:['blind',1.7]},'Kör hedefe ×1.7.'],
 ['c19','İman Duası',18,.0,'self',{mpgain:.35},'İnanç toplar.'],
 ['c20','Kutsal Çivi',22,.22,'one',{pow:1.5,el:'holy',bonus:['stun',1.6]},'Sersemlemişe ek hasar.'],
 ['c21','Toplu Arınma',27,.26,'allies',{heal:.5,cure:1},'Takımı arındırır.'],
 ['c22','Kefaret',30,.2,'one',{pow:1.1,el:'holy',drain:1},'Can çalan ışık.'],
 ['c23','Kutsal Zırh',36,.3,'allies',{buff:[['defup',3],['regen',3]]},'Takıma zırh.'],
 ['c24','Yanık Hükmü',44,.3,'one',{pow:1.3,el:'holy',det:['burn',.45]},'Yanığı patlatır.'],
 ['c25','Lütuf Yağmuru',50,.4,'allies',{heal:1.6},'Büyük toplu şifa.'],
 ['c26','Göksel Yargı',58,.44,'all',{pow:1.9,el:'holy',st:[['stun',.25,1]]},'Göklerin cezası.'],
 ['c27','Diriliş Dalgası',66,.6,'dead',{revive:.8},'Güçlü diriliş.']]);
defSk('lancer',[
 ['l14','Dürtme',2,.1,'one',{pow:1.1,st:[['defdn',.4,3]]},'Zırh gevşetir.'],
 ['l15','Kanatan Uç',5,.14,'one',{pow:1.0,st:[['bleed',.7,3]]},'Kanatır.'],
 ['l16','Kırık Zırha Darbe',8,.16,'one',{pow:1.2,bonus:['defdn',1.7]},'Zırhı kırılmışa ×1.7.'],
 ['l17','Kalkan Darbesi',11,.14,'one',{pow:.9,st:[['stun',.45,1]]},'Sersemletir.'],
 ['l18','Mızrak Duvarı',14,.2,'self',{buff:[['defup',3],['taunt',3]]},'Düşmanları kendine çeker.'],
 ['l19','Kanlı Kazık',17,.2,'one',{pow:1.1,det:['bleed',.45]},'Kanamayı patlatır.'],
 ['l20','Fırtına Dürtüsü',20,.2,'one',{pow:1.4,el:'thun',bonus:['stun',1.6]},'Sersemlemişe ek.'],
 ['l21','Geniş Süpürme',24,.26,'all',{pow:.8,st:[['slow',.5,3]]},'Herkesi yavaşlatır.'],
 ['l22','Kalbe Dalış',30,.26,'one',{pow:1.6,exec:.3,pierce:.3},'İnfaz dalışı.'],
 ['l23','Alev Mızrağı',36,.28,'one',{pow:1.7,el:'fire',st:[['burn',.6,3]]},'Alevli mızrak.'],
 ['l24','Muhafız Yemini',44,.3,'allies',{buff:[['defup',3],['atkup',2]]},'Takım yemini.'],
 ['l25','Ejder Kükremesi',52,.34,'all',{pow:1.1,el:'fire',bonus:['burn',1.5]},'Yananlara ek.'],
 ['l26','Gök Sıçrayışı',58,.38,'one',{pow:2.8,pierce:.4},'Göklerden iniş.'],
 ['l27','Bin Mızrak',65,.46,'all',{pow:.5,hits:4,rand:1,det:['bleed',.2]},'Mızrak yağmuru.']]);
defSk('druid',[
 ['d14','Ay Ateşi',3,.12,'one',{pow:1.0,el:'holy',st:[['burn',.4,3]]},'Gümüş alev.'],
 ['d15','Diken Zırhı',6,.16,'ally',{buff:[['defup',3]]},'Dikenli kabuk.'],
 ['d16','Kök Patlaması',9,.16,'one',{pow:1.1,el:'earth',bonus:['slow',1.8]},'Yavaşlamışa ×1.8.'],
 ['d17','Böcek Sürüsü',12,.2,'all',{pow:.45,st:[['poison',.7,4]]},'Zehirli böcekler.'],
 ['d18','Ayı Formu',15,.2,'self',{buff:[['defup',4],['regen',3],['taunt',2]]},'Ayıya dönüş.'],
 ['d19','Kurt Formu',18,.2,'self',{buff:[['atkup',4],['haste',3]]},'Kurda dönüş.'],
 ['d20','Zehir Çiçeği',22,.18,'one',{pow:1.0,det:['poison',.5]},'Zehri patlatır.'],
 ['d21','Yağmur Çağrısı',27,.26,'allies',{heal:.6,buff:[['regen',4]]},'Şifalı yağmur.'],
 ['d22','Şimşek Fırtınası',33,.32,'all',{pow:1.0,el:'thun',bonus:['slow',1.4]},'Yavaşlamışlara ek.'],
 ['d23','Toprak Kalesi',39,.28,'allies',{buff:[['shield',3],['defup',2]]},'Toprak bariyer.'],
 ['d24','Ent Çağrısı',45,.34,'one',{pow:2.2,el:'earth',st:[['stun',.4,1]]},'Ağaç devi vurur.'],
 ['d25','Doğanın Gazabı',53,.4,'all',{pow:1.5,el:'earth',st:[['slow',.6,3]]},'Kökler yükselir.'],
 ['d26','Yeniden Filizlen',60,.5,'dead',{revive:.7},'Dostu diriltir.'],
 ['d27','Ay Tutulması',66,.48,'all',{pow:2.0,el:'holy',det:['burn',.3]},'Tutulma ışını.']]);
defSk('monk',[
 ['k14','Hızlı Yumruk',2,.08,'one',{pow:.4,hits:3},'Ucuz kombo.'],
 ['k15','Basınç Noktası',4,.14,'one',{pow:.6,st:[['defdn',.7,3],['slow',.4,3]]},'Zayıf noktaya bas.'],
 ['k16','Sersem Darbe',9,.16,'one',{pow:1.2,bonus:['stun',2.0]},'Sersemlemişe ×2.'],
 ['k17','İç Huzur',12,.14,'self',{buff:[['regen',4],['defup',2]],cure:1},'Arınma.'],
 ['k18','Turna Tekmesi',15,.2,'all',{pow:.7,st:[['stun',.2,1]]},'Herkese tekme.'],
 ['k19','Ki Patlatma',19,.2,'one',{pow:1.0,el:'holy',det:['defdn',.6]},'Kırık savunmayı patlatır.'],
 ['k20','Ejder Avucu',23,.22,'one',{pow:1.5,el:'fire',st:[['burn',.5,3]]},'Alevli avuç.'],
 ['k21','Rüzgâr Dansı',27,.24,'self',{buff:[['evade',3],['haste',3]]},'Rüzgâr gibi.'],
 ['k22','Kemik Kıran',32,.26,'one',{pow:.55,hits:4,pierce:.3},'Zırh delen seri.'],
 ['k23','Göksel Tekme',37,.3,'all',{pow:1.1,el:'wind',bonus:['stun',1.5]},'Sersemlemişlere ek.'],
 ['k24','Ölüm Dokunuşu',44,.3,'one',{pow:1.4,exec:.35},'İnfaz.'],
 ['k25','Bin Avuç',52,.38,'one',{pow:.3,hits:10},'On darbe.'],
 ['k26','Ki Kalkanı',57,.3,'allies',{buff:[['shield',3],['regen',2]]},'Takıma ki.'],
 ['k27','Nirvana',64,.5,'all',{pow:1.8,el:'holy',pierce:.4},'Aydınlanmanın vuruşu.']]);
/* ---- Güçlendirme (buff) yetenekleri: sıra feda et, sonra patlat ---- */
defSk('warrior',[
 ['wb1','Nefes Topla',3,.05,'self',{buff:[['focus',5]]},'Odak yükler (en fazla 3 kat): bir sonraki saldırı ya da yetenek kat başına +%40 hasar. Vurunca harcanır.'],
 ['wb2','Keskin Odak',6,.07,'self',{buff:[['critup',4]]},'3 tur: kritik şansı +%35, kritik hasarı artar.'],
 ['wb3','Geniş Duruş',9,.07,'self',{buff:[['aoeup',4]]},'3 tur: alan hasarı +%60.'],
 ['wb4','Zırh Yaran Öfke',14,.08,'self',{buff:[['pen',4]]},'3 tur: saldırıların düşman savunmasının %45\'ini yok sayar.'],
 ['wb5','Komutan Narası',24,.16,'allies',{buff:[['atkup',4],['critup',4]]},'Tüm takım 3 tur: Güç+ ve Keskinlik.']
]);
defSk('mage',[
 ['mb1','Mana Odağı',3,.05,'self',{buff:[['focus',5]]},'Odak yükler (en fazla 3 kat): bir sonraki saldırı ya da yetenek kat başına +%40 hasar. Vurunca harcanır.'],
 ['mb2','Arkan Görü',6,.07,'self',{buff:[['critup',4]]},'3 tur: kritik şansı +%35, kritik hasarı artar.'],
 ['mb3','Büyü Genişletme',9,.07,'self',{buff:[['aoeup',4]]},'3 tur: alan hasarı +%60.'],
 ['mb4','Büyü Delici',14,.08,'self',{buff:[['pen',4]]},'3 tur: saldırıların düşman savunmasının %45\'ini yok sayar.'],
 ['mb5','Arkan Yankı',24,.16,'allies',{buff:[['atkup',4],['critup',4]]},'Tüm takım 3 tur: Güç+ ve Keskinlik.']
]);
defSk('ranger',[
 ['rb1','Nişan Al',3,.05,'self',{buff:[['focus',5]]},'Odak yükler (en fazla 3 kat): bir sonraki saldırı ya da yetenek kat başına +%40 hasar. Vurunca harcanır.'],
 ['rb2','Kartal Gözü',6,.07,'self',{buff:[['critup',4]]},'3 tur: kritik şansı +%35, kritik hasarı artar.'],
 ['rb3','Çoklu Gerdirme',9,.07,'self',{buff:[['aoeup',4]]},'3 tur: alan hasarı +%60.'],
 ['rb4','Delici Uçlar',14,.08,'self',{buff:[['pen',4]]},'3 tur: saldırıların düşman savunmasının %45\'ini yok sayar.'],
 ['rb5','Avcı Andı',24,.16,'allies',{buff:[['atkup',4],['critup',4]]},'Tüm takım 3 tur: Güç+ ve Keskinlik.']
]);
defSk('rogue',[
 ['gb1','Gölgede Bekle',3,.05,'self',{buff:[['focus',5]]},'Odak yükler (en fazla 3 kat): bir sonraki saldırı ya da yetenek kat başına +%40 hasar. Vurunca harcanır.'],
 ['gb2','Ölümcül Hassasiyet',6,.07,'self',{buff:[['critup',4]]},'3 tur: kritik şansı +%35, kritik hasarı artar.'],
 ['gb3','Bıçak Yelpazesi',9,.07,'self',{buff:[['aoeup',4]]},'3 tur: alan hasarı +%60.'],
 ['gb4','Zayıf Nokta',14,.08,'self',{buff:[['pen',4]]},'3 tur: saldırıların düşman savunmasının %45\'ini yok sayar.'],
 ['gb5','Suikast Planı',24,.16,'allies',{buff:[['atkup',4],['critup',4]]},'Tüm takım 3 tur: Güç+ ve Keskinlik.']
]);
defSk('cleric',[
 ['cb1','Dua Odağı',3,.05,'self',{buff:[['focus',5]]},'Odak yükler (en fazla 3 kat): bir sonraki saldırı ya da yetenek kat başına +%40 hasar. Vurunca harcanır.'],
 ['cb2','İlahi Görü',6,.07,'self',{buff:[['critup',4]]},'3 tur: kritik şansı +%35, kritik hasarı artar.'],
 ['cb3','Kutsal Yayılım',9,.07,'self',{buff:[['aoeup',4]]},'3 tur: alan hasarı +%60.'],
 ['cb4','Arınmış Hakikat',14,.08,'self',{buff:[['pen',4]]},'3 tur: saldırıların düşman savunmasının %45\'ini yok sayar.'],
 ['cb5','Kutsama',24,.16,'allies',{buff:[['atkup',4],['critup',4]]},'Tüm takım 3 tur: Güç+ ve Keskinlik.']
]);
defSk('lancer',[
 ['lb1','Mızrak Tutuşu',3,.05,'self',{buff:[['focus',5]]},'Odak yükler (en fazla 3 kat): bir sonraki saldırı ya da yetenek kat başına +%40 hasar. Vurunca harcanır.'],
 ['lb2','Ejder Gözü',6,.07,'self',{buff:[['critup',4]]},'3 tur: kritik şansı +%35, kritik hasarı artar.'],
 ['lb3','Geniş Savuruş',9,.07,'self',{buff:[['aoeup',4]]},'3 tur: alan hasarı +%60.'],
 ['lb4','Zırh Kırıcı Uç',14,.08,'self',{buff:[['pen',4]]},'3 tur: saldırıların düşman savunmasının %45\'ini yok sayar.'],
 ['lb5','Saf Düzeni',24,.16,'allies',{buff:[['atkup',4],['critup',4]]},'Tüm takım 3 tur: Güç+ ve Keskinlik.']
]);
defSk('druid',[
 ['db1','Doğayla Bütünleş',3,.05,'self',{buff:[['focus',5]]},'Odak yükler (en fazla 3 kat): bir sonraki saldırı ya da yetenek kat başına +%40 hasar. Vurunca harcanır.'],
 ['db2','Avcı İçgüdüsü',6,.07,'self',{buff:[['critup',4]]},'3 tur: kritik şansı +%35, kritik hasarı artar.'],
 ['db3','Kök Yayılımı',9,.07,'self',{buff:[['aoeup',4]]},'3 tur: alan hasarı +%60.'],
 ['db4','Diken Özü',14,.08,'self',{buff:[['pen',4]]},'3 tur: saldırıların düşman savunmasının %45\'ini yok sayar.'],
 ['db5','Orman Kutsaması',24,.16,'allies',{buff:[['atkup',4],['critup',4]]},'Tüm takım 3 tur: Güç+ ve Keskinlik.']
]);
defSk('monk',[
 ['kb1','Ki Toplama',3,.05,'self',{buff:[['focus',5]]},'Odak yükler (en fazla 3 kat): bir sonraki saldırı ya da yetenek kat başına +%40 hasar. Vurunca harcanır.'],
 ['kb2','İç Göz',6,.07,'self',{buff:[['critup',4]]},'3 tur: kritik şansı +%35, kritik hasarı artar.'],
 ['kb3','Kasırga Duruşu',9,.07,'self',{buff:[['aoeup',4]]},'3 tur: alan hasarı +%60.'],
 ['kb4','Ki Delici',14,.08,'self',{buff:[['pen',4]]},'3 tur: saldırıların düşman savunmasının %45\'ini yok sayar.'],
 ['kb5','Usta Öğretisi',24,.16,'allies',{buff:[['atkup',4],['critup',4]]},'Tüm takım 3 tur: Güç+ ve Keskinlik.']
]);
// SK listesini yeniden kur
for(const c in SK)SK[c].length=0;
for(const id in SKX){const s=SKX[id];(SK[s.cls]=SK[s.cls]||[]).push(s)}
for(const c in SK)SK[c].sort((a,b)=>a.lv-b.lv);
/* ---- Pasif yetenekler: [id, ad, seviye, etkiler, açıklama] ---- */
const PSX={};
function defPs(cls,list){for(const [id,n,lv,fx,d] of list)PSX[id]={id,n,lv,fx,d,cls}}
const PS_COMMON=[['_tough','Dayanıklı Beden',1,{hpP:.08},'+%8 Can'],['_sharp','Keskin Göz',8,{crit:4},'+4% Kritik'],['_swift','Çevik Adım',14,{spd:2,eva:3},'+2 Hız, +3% Kaçınma'],['_vamp','Kan Bağı',30,{life:4},'+4% Can Çalma'],['_alch','Simyacı',20,{pot:.35},'İksirler %35 daha etkili'],['_boss','Dev Avcısı',40,{boss:.15},'Bosslara +%15 hasar']];
const PSD={
 warrior:[['wp1','Silah Ustalığı',1,{atkP:.08},'+%8 Saldırı'],['wp2','Kan Öfkesi',10,{low:.35},'Canın %35 altındayken +%35 hasar'],['wp3','Karşı Saldırı',16,{ctr:.22},'Vurulunca %22 şansla karşılık ver'],['wp4','Diken Zırh',24,{thorns:.18},'Aldığın hasarın %18\'i saldırana döner'],['wp5','Kanlı Yaralar',32,{dot:.4,stCh:.15},'Kanama/yanık +%40 hasar, durum şansı +%15'],['wp6','Ölüm Kokusu',45,{kill:.1},'Öldürünce %10 can'],['wp7','Yıkılmaz',55,{defP:.15,hpP:.1},'+%15 Savunma, +%10 Can']],
 mage:[['mp1','Arkan Zekâ',1,{mpP:.15},'+%15 Kaynak'],['mp2','Ateş Uzmanlığı',8,{el:{fire:.22}},'Ateş +%22'],['mp3','Buz Uzmanlığı',12,{el:{ice:.22}},'Buz +%22'],['mp4','Şimşek Uzmanlığı',16,{el:{thun:.22}},'Şimşek +%22'],['mp5','Büyü Akışı',22,{mpT:.04},'Her tur +%4 ek kaynak'],['mp6','Kararsız Büyü',30,{stCh:.3},'Durum şansı +%30'],['mp7','Arkan Hakimiyet',45,{atkP:.15,critd:30},'+%15 Saldırı, +%30 Kritik Hasar']],
 ranger:[['rp1','Kartal Gözü',1,{crit:5},'+5% Kritik'],['rp2','Pusu',8,{first:.5},'İlk turda +%50 hasar'],['rp3','Çift Ok',14,{dbl:.18},'Normal saldırı %18 şansla iki kez'],['rp4','Avcının Sabrı',20,{critd:35},'+%35 Kritik Hasar'],['rp5','Zehirli Uçlar',28,{dot:.4,stCh:.2},'Zehir +%40, durum şansı +%20'],['rp6','Rüzgâr Gibi',38,{spd:4,eva:6},'+4 Hız, +6% Kaçınma'],['rp7','Ölüm Ustası',50,{atkP:.15,boss:.1},'+%15 Saldırı, bosslara +%10']],
 rogue:[['gp1','Gölge Yürüyüşü',1,{eva:5},'+5% Kaçınma'],['gp2','Pusu',8,{first:.6},'İlk turda +%60 hasar'],['gp3','Çifte Hançer',12,{dbl:.22},'Normal saldırı %22 şansla iki kez'],['gp4','Zehir Ustası',18,{dot:.5,stCh:.2},'Zehir/kanama +%50'],['gp5','Fırsatçı',26,{exP:.5},'İnfaz eşiği %15 daha yüksek'],['gp6','Kan Emici',35,{life:6,kill:.08},'+6% Can Çalma, öldürünce can'],['gp7','Gece Lordu',48,{critd:40,crit:6},'+%40 Kritik Hasar, +6% Kritik']],
 cleric:[['cp1','Kutsal Bağ',1,{heal:.15},'İyileştirmeler +%15'],['cp2','Işık Kalkanı',10,{defP:.12},'+%12 Savunma'],['cp3','İnanç Akışı',14,{mpT:.04},'Her tur +%4 ek kaynak'],['cp4','Kutsal Ateş',20,{el:{holy:.25}},'Kutsal +%25'],['cp5','Şehit Ruhu',28,{low:.3,heal:.15},'Canın azken +%30 hasar, şifa +%15'],['cp6','Koruyucu',36,{thorns:.12,hpP:.1},'Diken %12, +%10 Can'],['cp7','Aziz Hale',50,{heal:.3,mpP:.15},'Şifa +%30, Kaynak +%15']],
 lancer:[['lp1','Uzun Menzil',1,{first:.3},'İlk turda +%30 hasar'],['lp2','Zırh Delici',8,{pierce:.15},'Tüm saldırılar %15 zırh deler'],['lp3','Saf Muhafızı',14,{defP:.12,ctr:.15},'+%12 Savunma, %15 karşı saldırı'],['lp4','Kanlı Uç',20,{dot:.35,stCh:.15},'Kanama +%35'],['lp5','Ejder Kanı',30,{el:{fire:.2,thun:.2}},'Ateş ve şimşek +%20'],['lp6','Sarsılmaz',40,{hpP:.15},'+%15 Can'],['lp7','Ejder Ruhu',52,{atkP:.12,crit:5},'+%12 Saldırı, +5% Kritik']],
 druid:[['dp1','Doğa Bağı',1,{regen:.03},'Her tur %3 can'],['dp2','Toprak Ruhu',8,{el:{earth:.22}},'Toprak +%22'],['dp3','Şifacı',14,{heal:.2},'Şifa +%20'],['dp4','Fırtına Ruhu',20,{el:{thun:.2,wind:.2}},'Şimşek/rüzgâr +%20'],['dp5','Zehirli Dikenler',28,{dot:.4,thorns:.1},'Zehir +%40, diken %10'],['dp6','Ay Işığı',38,{mpT:.05},'Her tur +%5 ek kaynak'],['dp7','Dünya Ağacı',50,{hpP:.15,defP:.12},'+%15 Can, +%12 Savunma']],
 monk:[['kp1','Demir Yumruk',1,{atkP:.06,dbl:.1},'+%6 Saldırı, %10 çift vuruş'],['kp2','Rüzgâr Adımı',8,{eva:6},'+6% Kaçınma'],['kp3','Karşılık',14,{ctr:.25},'%25 karşı saldırı'],['kp4','Ki Akışı',20,{mpT:.05},'Her tur +%5 ek Ki'],['kp5','Usta Kombo',28,{dbl:.15,critd:25},'Çift vuruş +%15, Kritik Hasar +%25'],['kp6','Demir Beden',36,{defP:.15,regen:.02},'+%15 Savunma, %2 yenilenme'],['kp7','Aydınlanmış',50,{atkP:.12,spd:4},'+%12 Saldırı, +4 Hız']]};
for(const c in PSD){defPs(c,PSD[c]);defPs(c,PS_COMMON.map(x=>[c+x[0],x[1],x[2],x[3],x[4]]))}
const psSlots=p=>p.lvl>=70?5:p.lvl>=45?4:p.lvl>=25?3:p.lvl>=10?2:1;
const psPrice=s=>Math.round(40+Math.pow(s.lv,1.75)*9);
const SKRANK=5,skRankMul=r=>1+(r-1)*.12;
const skPrice=(s,r)=>Math.round((25+Math.pow(s.lv,1.7)*7)*(r?Math.pow(1.6,r):1)*(s.group.endsWith('_awk')?3:s.group!=='base'?1.8:1));
const loadSlots=p=>p.lvl>=60?8:p.lvl>=30?7:6;
/* ==== v7.3: yeni sınıflar (mevcut bir sınıfın iskeletinden türetilir, kendi isim/element/ağaçlarıyla) ==== */
const NEWC={
 bloodknight:{base:'warrior',px:'bk',cls:{name:'Kan Şövalyesi',res:'Kan',col:'#a8243a',primary:'str',base:{str:11,agi:5,int:4,vit:9},hp:145,mp:60,atk:11,spd:9,wpn:['sword','axe'],off:'shield',arm:'heavy',
   desc:'Kendi kanını silaha çeviren karanlık şövalye. Can emme, lanet ve düşmanı içten çökerten darbeler.',limit:{n:'Kızıl Ay',tgt:'all',pow:3.4,el:'dark',drain:1,anim:'melee'}},
  el:{fire:'dark',holy:'dark',thun:'dark',ice:'dark',wind:'dark'},drain:1,
  words:[[/Alevli/g,'Kanlı'],[/Alev/g,'Kan'],[/Buz/g,'Gölge'],[/Kutsal/g,'Lanetli'],[/Işığın/g,'Karanlığın'],[/Işığı/g,'Karanlığı'],[/Işık/g,'Karanlık'],[/Şimşek|Yıldırım/g,'Ruh'],[/Gök Gürültüsü/g,'Ölüm Çanı'],[/Ateş/g,'Kan'],[/Toprak/g,'Mezar'],[/Savaş Narası/g,'Kan Çağrısı'],[/Melek/g,'Gölge'],[/Kahraman/g,'Kara Şövalye'],[/yakar|yakma/g,'kanatır'],[/Dondur/g,'Çürüt']],
  br:{arm:'Kan Kılıcı',fury:'Kızıl Hırs',prot:'Kemik Zırh'},
  subs:{reaper:{from:'paladin',o:{n:'Ölüm Biçen',d:'Ölümün tırpanı. Lanetler, zayıflatma ve infaz.',col:'#8a7aff',pas:{atk:.15,crit:6},look:['cape_black','sh_mantal_black'],wings:'wg_bat_black',limit:{n:'Son Hasat',tgt:'all',pow:4.8,el:'dark',anim:'melee'}}},
   vampire:{from:'berserker',o:{n:'Vampir Lordu',d:'Kanla beslenen lord. Yüksek can çalma ve yenilenme.',col:'#ff3a5a',pas:{atk:.12,life:8,hp:.1},look:['cape_red','sh_mantal_black'],wings:'wg_bat_red',limit:{n:'Kan Şöleni',tgt:'all',pow:4.4,el:'dark',drain:1,anim:'melee'}}}}},
 shaman:{base:'cleric',px:'sh',cls:{name:'Şaman',res:'Ruh',col:'#38a8a0',primary:'int',base:{str:5,agi:6,int:11,vit:8},hp:125,mp:105,atk:11,spd:10,wpn:['staff'],off:'totem',arm:'nature',style:'cast',
   desc:'Ataların ruhlarıyla konuşan şaman. Şimşek ve ateş ayinleri, ruh totemleri ve takımı ayakta tutan şifalar.',limit:{n:'Ataların Öfkesi',tgt:'all',pow:3.1,el:'thun',anim:'cast'}},
  el:{holy:'thun',dark:'fire'},
  words:[[/Kutsal/g,'Ruhani'],[/Işığın/g,'Ruhların'],[/Işığı/g,'Ruhu'],[/Işını/g,'Ruhu'],[/Işık/g,'Ata'],[/Haç/g,'Totem'],[/Duası/g,'Ayini'],[/Dua/g,'Ayin'],[/Melek/g,'Ruh'],[/Cennet/g,'Atalar'],[/Aziz/g,'Bilge'],[/Rahip/g,'Şaman'],[/İnanç/g,'Ruh'],[/Engizisyon/g,'Fırtına'],[/Arınma/g,'Yıldırım']],
  br:{holy:'Gök Ayini',heal:'Ruh Şifası',disc:'Totem Bilgisi'},
  subs:{totemist:{from:'saint',o:{n:'Totem Bilgesi',d:'Ruh totemleri dikerek takımı korur ve iyileştirir.',col:'#9fe8c8',pas:{mp:.2,hp:.15,def:.1},look:['cape_forest','n_cross_bronze_green'],wings:'wg_lunar_teal',limit:{n:'Ataların Kucağı',tgt:'allies',heal:3.6,cure:1,anim:'cast'}}},
   skycaller:{from:'inquis',o:{n:'Gök Şamanı',d:'Göğün gazabı: şimşek ve ateş yağmuru.',col:'#7ad0ff',pas:{atk:.2,crit:4},look:['cape_navy','n_gem_blue'],wings:'wg_lunar_sky',limit:{n:'Gök Kırılması',tgt:'all',pow:4.6,el:'thun',st:[['stun',.4,1]],anim:'cast'}}}}}};
const clRenName=(k,n)=>{n=String(n||'');for(const [re,to] of NEWC[k].words)n=n.replace(re,to);return n};
const clRenOpt=(k,o)=>{o=JSON.parse(JSON.stringify(o||{}));const E=NEWC[k].el;if(o.el&&E[o.el])o.el=E[o.el];if(o.fx&&o.fx.el){const m={};for(const e in o.fx.el)m[E[e]||e]=(m[E[e]||e]||0)+o.fx.el[e];o.fx.el=m}return o};
for(const k in NEWC){const N=NEWC[k],B=N.base;CLS[k]=Object.assign(JSON.parse(JSON.stringify(CLS[B])),N.cls);const subMap={};for(const s in N.subs)subMap[N.subs[s].from]=s;
 for(const s in N.subs)SUB[s]=Object.assign(JSON.parse(JSON.stringify(SUB[N.subs[s].from])),N.subs[s].o,{cls:k});
 let i=0;for(const id of Object.keys(SKX)){const s=SKX[id];if(s.cls!==B||s.group==='tal')continue;let g=s.group;if(g!=='base'){const m=g.replace(/_awk$/,'');if(!subMap[m])continue;g=subMap[m]+(g.endsWith('_awk')?'_awk':'')}
  const nid=N.px+'_'+id,c=Object.assign(clRenOpt(k,s),{id:nid,cls:k,group:g,n:clRenName(k,s.n),d:clRenName(k,s.d)});if(N.drain&&c.pow&&c.tgt==='one'&&!c.drain&&(i++)%3===0)c.drain=1;delete c._b9;SKX[nid]=c}
 for(const id of Object.keys(PSX)){const s=PSX[id];if(s.cls!==B)continue;const nid=id.startsWith(B+'_')?k+id.slice(B.length):N.px+'_'+id;PSX[nid]=Object.assign(clRenOpt(k,s),{id:nid,cls:k,n:clRenName(k,s.n),d:clRenName(k,s.d)})}}
for(const c in CLS)if(!SK[c])SK[c]=[];
for(const c in SK)SK[c].length=0;
for(const id in SKX){const s=SKX[id];(SK[s.cls]=SK[s.cls]||[]).push(s)}
for(const c in SK)SK[c].sort((a,b)=>a.lv-b.lv);
/* ---- Eşya ve yetenek ikonları ---- */
function skillIcon(s,style){
 if(s.ic)return s.ic;if(s.scan)return 'attacks/gaze';if(s.revive)return 'attacks/lightbeam';if(s.heal)return 'attacks/druidstaff';
 if(s.buff&&!s.pow)return s.buff[0][0]==='taunt'?'attacks/heater-shield':s.buff[0][0]==='evade'?'attacks/tekko':'attacks/staff-elven-star';
 if(s.st&&s.st[0][0]==='poison')return 'attacks/dagger-thrown-poison-human';
 const E={fire:style==='melee'?'attacks/sword-flaming':style==='shoot'?'attacks/bow-elven-magic':'attacks/fireball',ice:'attacks/iceball',thun:'attacks/lightning',earth:'attacks/crush-wose',wind:'attacks/sand-storm',holy:style==='melee'?'attacks/sword-holy':'attacks/lightbeam',dark:style==='melee'?'attacks/warblade-red':'attacks/dark-missile'};
 if(E[s.el])return E[s.el];
 if(s.tgt==='all')return style==='shoot'?'attacks/bow-elven':style==='cast'?'attacks/magic-missile':'attacks/greatsword-orcish';
 return style==='shoot'?'attacks/bow':style==='cast'?'attacks/magic-missile':s.hits>1?'attacks/blade-curved':'attacks/sword-steel';
}
/* ---- Malzemeler ve ganimet tabloları ---- */
function heroLimit(p){const C=CLS[p.cls],SB=p.sub&&SUB[p.sub],L=Object.assign({},SB?SB.limit:C.limit);if(p.awk&&L.pow)L.pow*=1.4;if(p.awk&&L.heal)L.heal*=1.4;return L}
/* ---- Stat açıklamaları ---- */
function skillTip(id){const p=G.p,s=SKX[id];if(!s)return '';const r=p.sk[id]||0;return '<div class="tipbox"><div class="tnm" style="color:'+(EL[s.el]&&s.pow?EL[s.el].c:'#f0d48e')+'">'+s.n+(r?' <small>Kademe '+r+'/'+SKRANK+'</small>':'')+'</div><div>'+s.d+'</div><div class="mt">'+skDesc(s,r||1)+'</div><div class="mt">Sv '+s.lv+' · '+s.cost+' '+CLS[p.cls].res+'</div></div>'}
function skDesc(s,r){const m=skRankMul(r),a=[];if(s.pow)a.push('Güç ×'+(s.pow*m).toFixed(2)+(s.hits>1?' ×'+s.hits+' vuruş':''));if(s.tgt==='all')a.push('tüm düşmanlar');if(s.heal)a.push('İyileştirme ×'+(s.heal*m).toFixed(1));if(s.st)a.push(s.st.map(x=>ST[x[0]].n+' %'+Math.round(x[1]*100)).join(', '));if(s.buff)a.push(s.buff.map(b=>ST[b[0]].n).join(', '));if(s.revive)a.push('diriltir');if(s.mpgain)a.push('+%'+Math.round(s.mpgain*100)+' kaynak');if(s.bonus)a.push('<b class="cmb">KOMBO: '+ST[s.bonus[0]].n+' hedefe ×'+s.bonus[1]+'</b>');if(s.det)a.push('<b class="cmb">PATLAT: '+ST[s.det[0]].n+' (tur başı +%'+Math.round(s.det[1]*100)+')</b>');if(s.exec)a.push('<b class="cmb">İNFAZ: can <%'+Math.round(s.exec*100)+' ×2</b>');if(s.pierce)a.push('zırh deler %'+Math.round(s.pierce*100));return a.join(' · ')}
/* ---- Yetenek Ustası ve sınıf görevleri ---- */
function classQuestHTML(){
 const p=G.p,c=p.cq;let h='';
 if(!p.sub){
  if(p.lvl<30)return '<div class="qcard lock"><h6>🔒 Sınıf Ustalığı</h6><p class="mt">Seviye 30 olduğunda sana sınıfının iki gizli yolunu göstereceğim.</p></div>';
  if(!c)return '<div class="qcard new"><h6>Sınıf Ustalığı: Yolun Başlangıcı</h6><p>Bir '+CLS[p.cls].name+' ancak kanıtlanmış savaşçıyla ustalaşır. 25 yaratık yen (Sv 28+), sonra benim şampiyonumla düello et.</p><button class="btn sm" data-act="cq:start">Kabul Et</button></div>';
  if(c.st==='kill')return '<div class="qcard"><h6>Sınıf Ustalığı</h6><div class="qbar"><i style="width:'+Math.min(100,c.n/25*100)+'%"></i><span>'+c.n+' / 25</span></div><p class="mt">Seviye 28 ve üstü yaratıklar sayılır.</p></div>';
  if(c.st==='duel')return '<div class="qcard new"><h6>Şampiyon Düellosu</h6><p>Hazırsan şampiyonumla karşılaş. Yenilirsen tekrar deneyebilirsin.</p><button class="btn sm" data-act="cq:duel">Düelloya Başla</button></div>';
  if(c.st==='choose'){h='<div class="qcard new"><h6>Yolunu Seç</h6><p>Bu seçim kalıcıdır. Görünüşün, pasiflerin ve yeteneklerin değişecek.</p><div class="subs">';
   for(const k of SUBOF(p.cls)){const S=SUB[k];h+='<div class="subc" style="border-color:'+S.col+'"><b style="color:'+S.col+'">'+S.n+'</b><p>'+S.d+'</p><small class="mt">Pasif: '+bonusTxt(S.pas)+'</small><small class="mt">Yetenekler: '+SUBSK[k].map(x=>x[1]).join(', ')+'</small><button class="btn sm" data-act="cq:pick:'+k+'">'+S.n+' Ol</button></div>'}
   return h+'</div></div>'}
 }
 if(p.sub&&!p.awk){
  if(p.lvl<70)return '<div class="qcard"><h6>'+SUB[p.sub].n+'</h6><p class="mt">Seviye 70\'te Uyanış sınavı açılır: kendi gölgenle yüzleşeceksin.</p></div>';
  if(!c||c.st!=='awk')return '<div class="qcard new"><h6>Uyanış: Gölge İkizin</h6><p>İçindeki karanlık, senin bir kopyası olarak vücut buldu. Onu yen ve kanatlarını kazan.</p><button class="btn sm" data-act="cq:awk">Gölgenle Yüzleş</button></div>';
 }
 if(p.awk)return '<div class="qcard"><h6 style="color:'+SUB[p.sub].col+'">'+SUB[p.sub].n+' · Uyanmış</h6><p class="mt">Tüm yolları aştın. Uyanış yetenekleri listede.</p></div>';
 return h;
}
function renderSkills(){
 const p=G.p,L=p.load,max=loadSlots(p),fr=talPts(p)-talSpent(p),tabs='<div class="tabs"><button class="tab'+(G.skTab!=='tal'?' on':'')+'" data-act="sktab:sk">Yetenekler</button><button class="tab'+(G.skTab==='tal'?' on':'')+'" data-act="sktab:tal">Yetenek Ağacı'+(fr>0?' <b class="gold">('+fr+')</b>':'')+'</button></div>';
 if(G.skTab==='tal'){$('skBody').innerHTML=tabs+talHTML();return}
 $('skBody').innerHTML=tabs+skBookHTML();
}
/* ---------- 4) YETENEK AĞACI ---------- */
const TAL={
 atk:{n:'Kılıç Yolu',c:'#ff7a5a',nodes:[
  ['t_a1','Keskin Uç',0,5,{atkP:.02},'Saldırı +%2'],
  ['t_a2','Ölümcül Hassasiyet',5,5,{crit:1.5},'Kritik şansı +%1.5'],['t_a3','Vahşet',5,5,{critd:6},'Kritik hasarı +%6'],
  ['t_a4','İlk Kan',10,5,{first:.08},'Savaşın ilk turunda +%8 hasar'],['t_a5','Zırh Yarıcı',10,5,{pierce:.03},'Savunmanın %3\'ünü yok say'],
  ['t_a6','Cellat',15,5,{exP:.06},'İnfaz eşiği +%6'],['t_a7','Kan Susuzluğu',15,5,{life:.8},'Can çalma +%0.8'],
  ['t_a8','Boss Avcısı',20,5,{boss:.05},'Bosslara +%5 hasar'],
  ['t_a9','Savaş Ustası',25,1,{atkP:.1,crit:5},'Saldırı +%10, kritik +%5']]},
 def:{n:'Kalkan Yolu',c:'#8ac8ff',nodes:[
  ['t_d1','Kalın Deri',0,5,{hpP:.03},'Can +%3'],
  ['t_d2','Demir Duruş',5,5,{defP:.03},'Savunma +%3'],['t_d3','Çevik Adım',5,5,{eva:1},'Kaçınma +%1'],
  ['t_d4','Diken Zırh',10,5,{thorns:.03},'Alınan hasarın %3\'ü saldırana'],['t_d5','Karşı Saldırı',10,5,{ctr:.03},'%3 karşı saldırı şansı'],
  ['t_d6','Yenilenme',15,5,{regen:.006},'Her tur canın %0.6\'sı yenilenir'],['t_d7','İksir Ustası',15,5,{pot:.08},'İksirler +%8 etkili'],
  ['t_d8','Son Direniş',20,5,{low:.06},'Canın %35 altındayken +%6 hasar'],
  ['t_d9','Yıkılmaz',25,1,{hpP:.1,defP:.1},'Can ve savunma +%10']]},
 arc:{n:'Yıldız Yolu',c:'#c8a0ff',nodes:[
  ['t_s1','Derin Kaynak',0,5,{mpP:.04},'Kaynak +%4'],
  ['t_s2','Akış',5,5,{mpT:.006},'Her tur kaynağın %0.6\'sı yenilenir'],['t_s3','Şifacı Eller',5,5,{heal:.06},'İyileştirme +%6'],
  ['t_s4','Element Uyumu',10,5,{elall:.03},'Tüm element hasarları +%3'],['t_s5','Lanet Ustası',10,5,{stCh:.06},'Durum etkisi şansı +%6'],
  ['t_s6','Zehir Bilgisi',15,5,{dot:.1},'Yanma/zehir/kanama +%10'],['t_s7','Rüzgar Adımı',15,5,{spd:1},'Hız +1'],
  ['t_s8','Av Hırsı',20,5,{kill:.01},'Düşman öldürünce canın %1\'i'],
  ['t_s9','Arkan Uyanış',25,1,{mpP:.15,elall:.1},'Kaynak +%15, element hasarı +%10']]}
};
const TALN={};
for(const b in TAL)for(const nd of TAL[b].nodes)TALN[nd[0]]={b,n:nd[1],req:nd[2],max:nd[3],fx:nd[4],d:nd[5]};
var talPts=p=>Math.max(0,p.lvl-9)+Math.floor(Object.keys(p.shards||{}).length/3);
var talSpent=(p,b)=>Object.keys(p.tal||{}).filter(id=>!b||TALN[id].b===b).reduce((a,id)=>a+p.tal[id],0);
const talResetCost=()=>Math.round(100+G.p.lvl*G.p.lvl*4);
/* ---------- 5) ELEMENT TEPKİLERİ ---------- */
/* yeni yetenekler: tepkiler etrafında */
const NSK={
 warrior:['w',[['Toprak Yarığı',5,.08,'all',{pow:.9,el:'earth',st:[['defdn',.3,3]]},'Donmuş düşmanları PARAMPARÇA eder.'],['Kılıç Fırtınası',12,.1,'all',{pow:.75,el:'wind',hits:2},'Yanan düşmanlara ALEV FIRTINASI.'],['Alevli Çark',18,.1,'one',{pow:1.6,el:'fire',st:[['burn',.6,3]]},'Güçlü yakıcı darbe.'],['Buz Kıran',26,.12,'one',{pow:1.3,el:'phys',bonus:['freeze',2.2]},'Donmuş hedefe ×2.2.'],['Savaş Tanrısı',40,.18,'self',{buff:[['atkup',4],['critup',4],['focus',5]]},'Güç+, Keskinlik ve Odak.'],['Kıyamet Kılıcı',55,.3,'all',{pow:2.3,el:'phys'},'Tüm düşmanlara yıkıcı darbe.']]],
 mage:['m',[['Yağmur Çağır',4,.08,'all',{pow:.45,el:'wind',st:[['wet',1,4]]},'Tüm düşmanları ISLATIR. Şimşek ×1.8!'],['Zincir Şimşek',10,.12,'all',{pow:1,el:'thun'},'Islak hedeflerde ELEKTRİK ÇARPMASI.'],['Mutlak Sıfır',18,.15,'all',{pow:1.1,el:'ice',st:[['freeze',.3,1]]},'Islakları kesin dondurur.'],['Meteor',28,.22,'all',{pow:1.9,el:'fire',st:[['burn',.5,3]]},'Gökten ateş yağar.'],['Element Ustalığı',36,.15,'self',{buff:[['aoeup',4],['focus',5]]},'Yayılım ve Odak.'],['Arkan Yıkım',55,.3,'one',{pow:3.4,el:'dark'},'Tek hedefe devasa büyü.']]],
 ranger:['r',[['Islak Ok',4,.07,'one',{pow:.9,el:'wind',st:[['wet',1,4]]},'Hedefi ISLATIR.'],['Şimşek Oku',10,.1,'one',{pow:1.5,el:'thun'},'Islak hedefe ×1.8.'],['Rüzgar Yayı',16,.12,'all',{pow:.8,el:'wind',hits:2},'Yanan düşmanları ALEV FIRTINASI ile sarar.'],['Zehirli Yağmur',22,.12,'all',{pow:.7,el:'earth',st:[['poison',.6,4]]},'Zehirlediklerini ateşle patlat.'],['Ateş Oku Seli',30,.16,'all',{pow:1.2,el:'fire',st:[['burn',.4,3]]},'Zehirlilerde ZEHİRLİ PATLAMA.'],['Kartal Yağmuru',52,.28,'all',{pow:2.1,el:'phys',hits:1},'Ok yağmuru.']]],
 rogue:['g',[['Zehir Bulutu',4,.08,'all',{pow:.55,el:'dark',st:[['poison',.9,4]]},'Tümünü zehirler.'],['Kıvılcım Bıçağı',10,.09,'one',{pow:1.3,el:'fire'},'Zehirliye ZEHİRLİ PATLAMA.'],['Gölge Adımı',16,.1,'self',{buff:[['evade',3],['focus',5]]},'Kaçınma ve Odak.'],['Buz Hançeri',22,.1,'one',{pow:1.2,el:'ice',st:[['freeze',.35,1]]},'Dondur, sonra parçala.'],['Kesik Fırtınası',30,.16,'all',{pow:.6,el:'wind',hits:3,st:[['bleed',.4,3]]},'Üç kez kesen kasırga.'],['Ölüm Dansı',54,.3,'all',{pow:2.1,el:'dark'},'Ölümcül gölge dansı.']]],
 cleric:['c',[['Kutsal Sel',4,.08,'all',{pow:.6,el:'holy',st:[['wet',.9,4]]},'Düşmanları ISLATIR.'],['Gök Gürültüsü Duası',10,.12,'all',{pow:1,el:'thun'},'Islaklarda ELEKTRİK ÇARPMASI.'],['Işık Mızrağı',18,.12,'one',{pow:2,el:'holy'},'Saf ışık.'],['Kutsal Kalkan',24,.16,'allies',{buff:[['shield',3],['defup',3]]},'Takıma kalkan ve savunma.'],['Toplu Şifa',32,.2,'allies',{heal:1.1,cure:1},'Takımı iyileştirir ve arındırır.'],['Cennet Kapısı',55,.3,'all',{pow:2.2,el:'holy'},'Göklerin gazabı.']]],
 lancer:['l',[['Fırtına Mızrağı',5,.08,'one',{pow:1.4,el:'thun',st:[['wet',.5,3]]},'Şimşekli saplama.'],['Ejder Kükremesi',11,.11,'all',{pow:.95,el:'fire',st:[['burn',.35,3]]},'Tüm düşmanları yakar.'],['Buzul Saplama',17,.1,'one',{pow:1.3,el:'ice',st:[['freeze',.3,1]]},'Dondurur.'],['Rüzgar Hamlesi',24,.12,'all',{pow:.95,el:'wind'},'Yananları ALEV FIRTINASI ile sarar.'],['Ejder Ruhu',34,.16,'self',{buff:[['atkup',4],['aoeup',4]]},'Güç+ ve Yayılım.'],['Yıldırım Dalışı',54,.28,'all',{pow:2,el:'thun'},'Gökten düşen yıldırım.']]],
 druid:['d',[['Yağmur Duası',4,.08,'all',{pow:.4,el:'wind',st:[['wet',1,4]]},'Tümünü ISLATIR.'],['Fırtına Çağrısı',10,.12,'all',{pow:1.05,el:'thun'},'Islaklarda ELEKTRİK ÇARPMASI.'],['Sarmaşık Hapsi',16,.1,'one',{pow:1,el:'earth',st:[['stun',.45,1]]},'Sersemletir.'],['Zehirli Sporlar',22,.12,'all',{pow:.6,el:'earth',st:[['poison',.8,4]]},'Tümünü zehirler.'],['Ay Işığı',30,.18,'allies',{heal:1,buff:[['regen',3]]},'Takıma şifa ve yenilenme.'],['Doğanın Gazabı',54,.3,'all',{pow:2.2,el:'earth'},'Toprak yarılır.']]],
 monk:['k',[['Su Avucu',4,.07,'one',{pow:1,el:'ice',st:[['wet',1,4]]},'ISLATIR, sonra şimşekle vur.'],['Gök Yumruğu',10,.1,'one',{pow:1.6,el:'thun'},'Islağa ×1.8.'],['Ejder Tekmesi',16,.1,'one',{pow:1.5,el:'fire',st:[['burn',.5,3]]},'Yakan tekme.'],['Kasırga Tekmesi',22,.13,'all',{pow:.9,el:'wind',hits:2},'Yananları ALEV FIRTINASI ile sarar.'],['Ki Kalkanı',30,.14,'self',{buff:[['shield',3],['defup',3],['focus',5]]},'Kalkan, savunma, Odak.'],['Yüz Yumruk',52,.28,'one',{pow:.45,el:'phys',hits:8},'8 ardışık yumruk.']]]
};
for(const k in NEWC){const b=NSK[NEWC[k].base];if(b)NSK[k]=[NEWC[k].px+b[0],b[1].map(x=>[clRenName(k,x[0]),x[1],x[2],x[3],clRenOpt(k,x[4]),clRenName(k,x[5])])]}
for(const cls in NSK){const [px,L]=NSK[cls];defSk(cls,L.map((s,i)=>[px+'x'+(i+1),s[0],s[1],s[2],s[3],s[4],s[5]]))}
/* ---------- 6) GÜNLÜK GÖREVLER ---------- */
for(const c in SK)SK[c].length=0;
for(const id in SKX){const s=SKX[id];(SK[s.cls]=SK[s.cls]||[]).push(s)}
for(const c in SK)SK[c].sort((a,b)=>a.lv-b.lv);
/* ==== Eldoria 4.4: yetenek derinliği (bekleme + uzmanlaşma), yetenek kitabı, keşif, balıkçılık, av ustalığı, binek ==== */

/* ---------- 1) BEKLEME SÜRELERİ & UZMANLAŞMA ---------- */
function skBaseCd(s){if(s.cd!=null)return s.cd;if(s.revive)return 4;if(s.healAll)return 5;if(s.call)return 3;
 if(s.buff&&!s.pow)return s.tgt==='allies'?4:3;if(s.heal&&!s.pow)return s.tgt==='allies'?2:1;if(s.scan)return 0;
 if(s.pow){const tot=s.pow*(s.hits||1)*(s.tgt==='all'?1.6:1);return tot>=3.4?4:tot>=2.5?3:tot>=1.8?2:tot>=1.3?1:0}return 0}
const SKM_A={pow:['Güç','Hasar/şifa +%20'],eff:['Verim','Maliyet -%30'],cd:['Çeviklik','Bekleme -1 tur'],crit:['Keskinlik','Bu yetenekte kritik şansı +%20']};
const SKM_B={elem:['Element Yükü','Elementine göre durum uygular (yanma, donma, ıslaklık, zehir...)'],hit:['Çoklu Darbe','+1 vuruş, toplam hasar +%25'],exec:['İnfazcı','Canı %30 altındaki hedeflere ×2'],
 ext:['Uzun Etki','Etkiler +2 tur sürer'],cure:['Arındırma','Ayrıca kötü etkileri temizler ve yenilenme verir'],wide:['Yayılım','Tek hedef yerine tüm takıma uygulanır']};
const ELST={fire:['burn',.55,3],ice:['freeze',.3,1],thun:['stun',.25,1],wind:['wet',.7,4],earth:['defdn',.6,3],dark:['poison',.6,4],holy:['blind',.45,2],phys:['bleed',.5,3]};
function skmOpts(s){const dmg=s.pow>0;const A=['pow','eff',skBaseCd(s)>0?'cd':'crit'];const B=dmg?['elem','hit','exec']:(s.buff?['ext',s.tgt==='self'?'wide':'cure']:['cure','ext']);return{A,B}}
function skmApply(o,m){if(!m)return o;
 if(m.a==='pow'){if(o.pow)o.pow=+(o.pow*1.2).toFixed(2);if(o.heal)o.heal=+(o.heal*1.2).toFixed(2)}
 if(m.a==='eff')o.cost=Math.max(1,Math.round(o.cost*.7));if(m.a==='crit')o.critB=(o.critB||0)+20;
 if(m.b==='elem'&&o.pow){const e=ELST[o.el||'phys'];if(e)o.st=(o.st||[]).concat([e])}
 if(m.b==='hit'&&o.pow){const h=o.hits||1;o.pow=+(o.pow*h/(h+1)*1.25).toFixed(2);o.hits=h+1}
 if(m.b==='exec'&&o.pow)o.exec=Math.max(o.exec||0,.3);
 if(m.b==='ext'&&o.buff)o.buff=o.buff.map(([k,d])=>[k,d+2]);
 if(m.b==='cure'){o.cure=1;o.buff=(o.buff||[]).concat([['regen',3]])}
 if(m.b==='wide'&&o.tgt==='self')o.tgt='allies';
 return o}
function cdLeft(u,s){return (u.cdl&&u.cdl[s.id])||0}
function cdTick(u){if(u.cdl)for(const k in u.cdl)if(u.cdl[k]>0)u.cdl[k]--}
function cdUse(u,s){if(s&&s.cd){u.cdl=u.cdl||{};u.cdl[s.id]=s.cd+1}}
/* ---------- 2) YETENEK KİTABI ---------- */
const skType=s=>s.revive?'Diriltme':s.heal&&!s.pow?'Şifa':s.buff&&!s.pow?'Güçlendirme':s.call?'Çağırma':s.tgt==='all'?'Alan Hasarı':s.st&&s.st.some(x=>['stun','freeze','sleep'].includes(x[0]))?'Kontrol':'Tek Hedef';
const skCat=s=>{const t=skType(s);return t==='Alan Hasarı'?'aoe':t==='Tek Hedef'||t==='Kontrol'?'one':'sup'};
function skApprox(p,s){if(!s.pow)return null;return Math.round(p.atk*s.pow*(s.hits||1)*.9)}
function pips(r,max){let h='<span class="pips">';for(let i=1;i<=max;i++)h+='<i class="'+(i<=r?'on':'')+(i===3||i===5?' m':'')+'"></i>';return h+'</span>'}
function skBookHTML(){const p=G.p,L=p.load,max=loadSlots(p),f=G.skF||'all',cls=CLS[p.cls];const all=classSkills(p);
 let sel=G.skSel&&SKX[G.skSel]?SKX[G.skSel]:(all.find(s=>p.sk[s.id])||all[0]);G.skSel=sel&&sel.id;
 let h='<div class="sbook"><div class="sbl">';
 h+='<div class="sbsec"><h5>Hazır Yetenekler <small class="mt">'+L.length+'/'+max+' yuva</small></h5><div class="sload">';
 for(let i=0;i<max;i++){const id=L[i],s=id&&SKX[id];h+=s?'<button class="sls el_'+(s.el||'phys')+'" data-act="sksel:'+id+'" data-skt="'+id+'"><em>'+(i+1)+'</em>'+icoHTML(skillIcon(s,cls.style),40)+'<small>'+s.n+'</small></button>':'<div class="sls empty"><em>'+(i+1)+'</em><small>Boş</small></div>'}
 h+='</div></div>';
 h+='<div class="sbsec"><h5>Pasifler <small class="mt">'+Object.keys(p.ps).length+' öğrenildi</small></h5><div class="spas">'+(Object.keys(p.ps).length?Object.keys(p.ps).map(id=>PSX[id]).filter(Boolean).map(s=>'<div class="spa on" data-tx="'+txa(s.n+' — '+s.d)+'"><b>'+s.n+'</b><small>'+s.d+'</small></div>').join(''):'<p class="mt">Henüz pasif öğrenmedin. Kamptaki Yetenek Ustası öğretir.</p>')+'</div></div>';
 h+='<div class="sbsec"><div class="sfil">'+[['all','Tümü'],['one','Tek Hedef'],['aoe','Alan'],['sup','Destek'],['new','Öğrenilmemiş']].map(([k,n])=>'<button class="tab sm'+(f===k?' on':'')+'" data-act="skf:'+k+'">'+n+'</button>').join('')+'</div><div class="sgridb">';
 const list=all.filter(s=>f==='new'?!p.sk[s.id]:(p.sk[s.id]&&(f==='all'||skCat(s)===f)));
 for(const s of list){const r=p.sk[s.id]||0,on=L.includes(s.id),lock=s.lv>p.lvl,c=EL[s.el]&&s.pow?EL[s.el].c:'#d8c9a8',cd=skBaseCd(s);
  h+='<button class="scard'+(on?' on':'')+(r?'':' unl')+(lock?' lock':'')+(sel&&sel.id===s.id?' sel':'')+'" style="--ec:'+c+'" data-act="sksel:'+s.id+'">'+icoHTML(skillIcon(s,cls.style),40)+'<span class="sct"><b>'+s.n+'</b><small>'+skType(s)+(cd?' · ⌛'+cd:'')+'</small>'+(r?pips(r,SKRANK):'<small class="mt">Sv '+s.lv+' · '+fmtN(skPrice(s,0))+' altın</small>')+'</span>'+(on?'<i class="eq">✔</i>':'')+'</button>'}
 if(!list.length)h+='<p class="mt">Bu filtrede yetenek yok.</p>';
 h+='</div></div></div><div class="sbr">'+(sel?skDetailHTML(sel):'')+'</div></div>';
 return h}
function skDetailHTML(s){const p=G.p,r=p.sk[s.id]||0,cls=CLS[p.cls],c=EL[s.el]&&s.pow?EL[s.el].c:'#d8c9a8',on=p.load.includes(s.id),m=(p.skm&&p.skm[s.id])||{},o=skmApply(Object.assign({},s,{rank:r||1,pow:s.pow?+(s.pow*skRankMul(r||1)).toFixed(2):0,heal:s.heal?+(s.heal*skRankMul(r||1)).toFixed(2):s.heal}),m),cd=Math.max(0,skBaseCd(s)-(m.a==='cd'?1:0)),ap=skApprox(p,o);
 let h='<div class="sdet" style="--ec:'+c+'"><div class="sdh">'+icoHTML(skillIcon(s,cls.style),64)+'<div><h4>'+s.n+'</h4><div>'+(s.pow?elPill(s.el||'phys'):'')+' <span class="stag">'+skType(s)+'</span>'+(o.tgt==='one'&&/tek hedef/i.test(skType(s))?'':' <span class="stag">'+({one:'Tek hedef',all:'Tüm düşmanlar',self:'Kendin',ally:'Bir dost',allies:'Tüm takım',dead:'Düşen dost'}[o.tgt]||'')+'</span>')+'</div></div></div>';
 h+='<p class="sdd">'+skDesc(skmApply(Object.assign({},s),m),r||1)+'</p><div class="snum">'+
  (o.pow?'<div><small>Güç</small><b>×'+o.pow+(o.hits>1?' ×'+o.hits+' vuruş':'')+'</b></div>':'')+(ap?'<div><small>Tahmini hasar</small><b style="color:'+c+'">~'+fmtN(ap)+'</b></div>':'')+
  '<div><small>Maliyet</small><b>'+o.cost+' '+cls.res+'</b></div><div><small>Bekleme</small><b>'+(cd?cd+' tur':'yok')+'</b></div><div><small>Kademe</small><b>'+(r?r+' / '+SKRANK:'öğrenilmedi')+'</b></div></div>';
 if(r){const O=skmOpts(s);h+='<div class="sspec"><h5>Uzmanlaşma</h5>';
  h+='<div class="spr'+(r<3?' lk':'')+'"><span>Kademe 3</span>'+O.A.map(k=>'<button class="sopt'+(m.a===k?' on':'')+'" data-act="skm:'+s.id+':a:'+k+'"'+(r<3?' disabled':'')+'><b>'+SKM_A[k][0]+'</b><small>'+SKM_A[k][1]+'</small></button>').join('')+'</div>';
  h+='<div class="spr'+(r<5?' lk':'')+'"><span>Kademe 5</span>'+O.B.map(k=>'<button class="sopt'+(m.b===k?' on':'')+'" data-act="skm:'+s.id+':b:'+k+'"'+(r<5?' disabled':'')+'><b>'+SKM_B[k][0]+'</b><small>'+(k==='elem'?'Uygular: '+ST[ELST[s.el||'phys'][0]].n:SKM_B[k][1])+'</small></button>').join('')+'</div>';
  h+='</div>'}
 h+='<div class="sact">'+(r&&s.lv<=p.lvl?'<button class="btn '+(on?'':'gold')+'" data-act="ldo:'+s.id+'">'+(on?'Yuvadan Kaldır':'Yuvaya Yerleştir')+'</button>':'<span class="mt">'+(r?'Sv '+s.lv+' gerekli':'Yetenek Ustası\'ndan '+fmtN(skPrice(s,0))+' altına öğren (Sv '+s.lv+')')+'</span>')+'</div></div>';
 return h}
/* ==== Eldoria 4.7: sınıfa özel yetenek ağaçları (aktif yetenek açan düğümlerle), hava-savaş etkileşimi ==== */

/* ---------- 1) YETENEK AĞACI ---------- */
// Pasif şablonları: anahtar → [etki, açıklama(kademe başı)]
const TPL={
 a:[{atkP:.02},'Saldırı +%2'],cr:[{crit:1},'Kritik şansı +%1'],cd:[{critd:5},'Kritik hasarı +%5'],fi:[{first:.06},'Savaştaki ilk hamle +%6 hasar'],
 pi:[{pierce:.03},'Düşman savunmasının %3\'ünü yok sayar'],ex:[{exP:.05},'Canı az düşmanlara (infaz) +%5 hasar'],li:[{life:.6},'Verilen hasarın %0.6\'sı can olarak döner'],bo:[{boss:.04},'Boss ve elitlere +%4 hasar'],
 hp:[{hpP:.03},'Can +%3'],df:[{defP:.03},'Savunma +%3'],ev:[{eva:.8},'Kaçınma +%0.8'],th:[{thorns:.03},'Alınan hasarın %3\'ü saldırana yansır'],ct:[{ctr:.025},'%2.5 karşı saldırı şansı'],
 rg:[{regen:.005},'Her tur canın %0.5\'i yenilenir'],po:[{pot:.07},'İksirler +%7 etkili'],lo:[{low:.05},'Canın %35\'in altındayken +%5 hasar'],
 mp:[{mpP:.04},'Kaynak +%4'],mt:[{mpT:.005},'Her tur kaynağın %0.5\'i yenilenir'],he:[{heal:.05},'İyileştirme gücü +%5'],st:[{stCh:.05},'Durum etkisi uygulama şansı +%5'],
 dt:[{dot:.08},'Yanık, zehir ve kanama hasarı +%8'],sp:[{spd:1},'Hız +1'],ki:[{kill:.008},'Düşman öldürünce canın %0.8\'i yenilenir'],
 fire:[{el_fire:.03},'Ateş hasarı +%3'],ice:[{el_ice:.03},'Buz hasarı +%3'],thun:[{el_thun:.03},'Şimşek hasarı +%3'],earth:[{el_earth:.03},'Toprak hasarı +%3'],
 wind:[{el_wind:.03},'Rüzgâr hasarı +%3'],holy:[{el_holy:.03},'Kutsal hasar +%3'],dark:[{el_dark:.03},'Karanlık hasar +%3'],phys:[{el_phys:.03},'Fiziksel hasar +%3']};
// Kademe eşikleri (o dalda harcanan puan)
const TREQ=[0,5,10,18,27,37,48];
/* Dal tanımı: ad, renk, simge, 10 pasif [şablon,isim], 2 aktif yetenek.
   Pasif sırası: K1:p0,p1  K2:p2,p3  K3:AKTİF1,p4  K4:p5,p6  K5:p7,p8  K6:p9,(ustalık: aktif1 güçlendirme)  K7:AKTİF2(zirve) */
const CTAL={
 warrior:[
  {k:'arm',n:'Silah Ustalığı',c:'#ff7a5a',p:[['a','Ağır El'],['cr','Kemik Kıran'],['cd','Vahşet'],['pi','Zırh Yarıcı'],['ex','Cellat'],['dt','Derin Yaralar'],['fi','İlk Kan'],['bo','Dev Avcısı'],['phys','Çelik Disiplini'],['li','Kan Susuzluğu']],
   a1:['Yarma Darbesi','one',{pow:1.9,st:[['bleed',.8,3]]},'Kanayan derin bir yarık açar.'],a2:['Ölüm Hükmü','one',{pow:3.6,bonus:['bleed',1.5]},'Kanayan hedefe ×1.5 yıkıcı infaz.']},
  {k:'fury',n:'Öfke',c:'#ffb050',p:[['sp','Kızgın Kan'],['a','Hiddet'],['lo','Çaresiz Öfke'],['cr','Kör Öfke'],['li','Kana Doymayan'],['ki','Zafer Sarhoşluğu'],['fire','Alevli Ruh'],['cd','Katliam'],['mt','Bitmeyen Öfke'],['a','Savaş Çılgını']],
   a1:['Kükreyen Hiddet','self',{buff:[['atkup',4],['haste',3],['critup',3]]},'Güç, hız ve keskinlik kazanır.'],a2:['Kızıl Kasırga','all',{pow:1.6,hits:2,el:'fire',st:[['burn',.5,3]]},'Alevler içinde iki tur döner.']},
  {k:'prot',n:'Koruma',c:'#8ac8ff',p:[['hp','Kalın Deri'],['df','Demir Duruş'],['th','Diken Zırh'],['ct','Karşı Saldırı'],['rg','Yaralara Alışkın'],['po','Sahra Hekimi'],['ev','Kalkan Refleksi'],['hp','Dağ Gibi'],['df','Kale Duvarı'],['lo','Son Direniş']],
   a1:['Kalkan Duvarı','allies',{buff:[['shield',3],['defup',3]]},'Tüm takımı kalkanla korur.'],a2:['Yıkılmaz Bekçi','self',{buff:[['taunt',3],['defup',4],['regen',4],['shield',4]]},'Tüm saldırıları üstüne çeker ve dayanır.']}],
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
 // aktif yetenekleri tanımla
 const lvA=18,lvB=55;defSk(cls,[[aid,B.a1[0],lvA,.2,B.a1[1],B.a1[2],B.a1[3]],[bid,B.a2[0],lvB,.32,B.a2[1],B.a2[2],B.a2[3]]],'tal');SKX[aid].tn='t_'+cls+'_'+B.k+'_A1';SKX[bid].tn='t_'+cls+'_'+B.k+'_A2';SKX[aid].talB=B.n;SKX[bid].talB=B.n});
for(const c in SK)SK[c].length=0;
for(const id in SKX){const s=SKX[id];(SK[s.cls]=SK[s.cls]||[]).push(s)}
for(const c in SK)SK[c].sort((a,b)=>a.lv-b.lv);
// Ağaç puanı: Sv 5'ten itibaren seviye başı 1 + her 3 Gök Parçası 1
talPts=p=>Math.max(0,p.lvl-9)+Math.floor(Object.keys(p.shards||{}).length/3);
talSpent=(p,b)=>Object.keys(p.tal||{}).filter(id=>CTALN[id]&&CTALN[id].cls===p.cls&&(!b||CTALN[id].b===b)).reduce((a,id)=>a+p.tal[id],0);
function talPv(p,pv){const T=p.tal||{};for(const id in T){const N=CTALN[id];if(!N||N.cls!==p.cls||!N.fx)continue;for(const k in N.fx){const v=N.fx[k]*T[id];if(k.startsWith('el_')){pv.el=pv.el||{};const e=k.slice(3);pv.el[e]=(pv.el[e]||0)+v}else pv[k]=(pv[k]||0)+v}}}
function talTreeIcon(id){const s=SKX[id];return s?icoHTML(skillIcon(s,CLS[G.p.cls].style),40):''}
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
/* ---------------- 10) YETENEK İKONLARI: elle boyanmış büyü ikonları ---------------- */
{const _si=skillIcon;skillIcon=function(s,style){try{if(s.ic&&!/^attacks\//.test(s.ic))return s.ic;let L;
 if(s.revive)L=PI.revive;else if(s.scan)L=PI.scan;else if(s.heal)L=PI.heal;
 else if(s.buff&&!s.pow){const b=s.buff[0][0];L=b==='taunt'?PI.taunt:b==='evade'?PI.evade:PI.buff}
 else if(s.st&&s.st[0][0]==='poison')L=PI.poison;
 else if(s.el&&s.el!=='phys'){L=s.tgt==='all'&&PI.aoe[s.el]?PI.aoe[s.el]:PI[s.el]}
 else L=style==='shoot'?PI.shoot:style==='cast'?PI.cast:PI.melee;
 if(L)return 'pi:'+piPick(L,s.id||s.n)}catch(e){}return _si.apply(this,arguments)}}
/* ---------------- 13) YETENEK AĞACI: kırık/kristal yok, puanlar seviyeyle gelir ---------------- */
talPts=p=>Math.max(0,p.lvl-4)+Math.floor(Math.max(0,p.lvl-30)/5);
function drawShard(){}
/* ---------------- 16) YETENEK ADINA GÖRE İKON + EFEKT ---------------- */
// [ad deseni, ikon tabanları, efekt]  — ilk eşleşen kazanır; element desenleri adı tamamlar
const SKR=[
 [/diriliş|dirilt|anka/,['light-air-fire'],'n_ring'],
 [/analiz|göz|görü|keşif|gözlem/,['evil-eye-eerie','evil-eye-red'],'n_spark'],
 [/şifa|iyileş|bereket|yenile|merhem|şifalı|tedavi|kutsal su|arın/,['heal-jade','heal-sky','heal-royal'],'n_heal'],
 [/bariyer|kalkan duvar|koruyucu|zırh|duruş|irade|siper|kabuk|direniş/,['protect-blue','protect-royal','shielding-spirit','protect-jade'],'n_shield'],
 [/kışkırt|meydan|alay/,['protect-red','protect-orange'],'n_ring'],
 [/nara|kükreme|öfke|hiddet|savaş çığlığı|odak|güç/,['enchant-red','enchant-orange','haste-fire'],'n_ring'],
 [/zaman|hız|çeviklik|rüzgâr adım|gölge adım|dans|kaçın|sis perde/,['haste-sky','haste-royal','fog-sky'],'n_wind'],
 [/mana|ruh seli|zihin/,['enchant-blue','runes-blue'],'n_icering'],
 [/meteor|kıyamet ateşi|volkan|lav/,['explosion-orange','explosion-red'],'n_boom'],
 [/ejder nefes|ejder|alev nefes/,['fireball-red','explosion-red'],'n_flames'],
 [/ateşli ok|alevli ok/,['fire-arrows','fire-arrows-royal'],'n_firebomb'],
 [/ok yağmuru/,['fire-arrows-sky','needles-royal'],'n_slash'],[/yağmur|su avuc|sel\b|dalga/,['fog-water-air','rip-water','fog-blue'],'n_icering'],
 [/zehir/,['needles-acid','fog-acid','horror-acid'],'n_poison'],
 [/ok\b|oku\b|atış|nişan|mermi/,['needles-royal','needles-blue','needles-sky'],'n_slash'],
 [/kalkan/,['shielding-fire','protect-orange'],'n_crit'],
 [/alev|ateş|yak|kızıl|cehennem|kor/,['fireball-red','beam-orange','wild-orange','lighting-fire'],'n_fire'],
 [/buz|kırağı|don|sıfır|kar\b|ayaz|kış/,['ice-blue','ice-sky','ice-jade'],'n_ice'],
 [/zincir yıldırım|fırtına oku|şimşek|yıldırım|gök gürült|elektrik/,['lightning-blue','lighting-sky','lightning-orange','lighting-royal'],'n_thun'],
 [/toprak|deprem|yer sars|kaya|taş|çamur|sarmaşık|kök/,['rock-orange','rock-plain','vines-plain','vines-jade'],'n_magma'],
 [/kasırga büyü|rüzgâr|hortum|fırtına(?! oku)/,['wind-sky','wind-blue','air-burst-sky','wind-grasp-air'],'n_wind'],
 [/kutsal|ışık|ilahi|yıldız|güneş|nur|hüküm/,['light-sky','light-royal','beam-royal','runes-orange'],'n_holy'],
 [/gölge|karanlık|ölüm|ruh|lanet|kemik|ay\b|kan büyü|hiçlik|boşluk/,['horror-red','horror-eerie','evil-eye-red','beam-eerie','rip-magenta'],'n_dark'],
 [/kan|kesik|hasat|parçala|yarık|deş/,['rip-jade','rip-sky','slice-orange'],'n_slash'],
 [/kasırga|kılıç fırtına|girdap|döner/,['wind-grasp-air','slice-sky'],'n_slash'],
 [/yumruk|tekme|ki\b|avuç|dirsek|diz/,['air-burst-air','air-burst-magenta','slice-spirit'],'n_crit'],
 [/darbe|kıran|ezici|çekiç|topuz|vuruş/,['slice-orange','rock-plain'],'n_crit'],
 [/mızrak|delici|saplama|batır/,['needles-sky','beam-sky','slice-sky'],'n_slash'],
 [/hançer|bıçak|suikast|sinsi/,['slice-acid','rip-jade','slice-spirit'],'n_blood']];
const SKEL={fire:'n_fire',ice:'n_ice',thun:'n_thun',earth:'n_magma',wind:'n_wind',holy:'n_holy',dark:'n_dark'};
function skRule(s){const n=String(s.n||'').toLocaleLowerCase('tr');for(const [re,ic,fx] of SKR)if(re.test(n)){let f=fx;if(s.el&&s.el!=='phys'&&!['n_heal','n_shield','n_ring','n_poison','n_boom','n_flames','n_firebomb'].includes(fx))f=SKEL[s.el]||fx;
 if(s.tgt==='all'&&f==='n_fire')f='n_boom';return{ic,fx:f}}
 if(s.el&&SKEL[s.el])return{ic:null,fx:s.tgt==='all'&&s.el==='fire'?'n_boom':SKEL[s.el]};return null}
for(const id in SKX){const s=SKX[id];const R=skRule(s);if(R){if(R.fx&&s.fx===undefined)s.fx=R.fx;if(R.ic)s._pic=R.ic}}
{const _si=skillIcon;skillIcon=function(s,style){if(s&&s._pic&&!(s.ic&&!/^attacks\//.test(s.ic)))return 'pi:'+piPick(s._pic,s.id||s.n);return _si.apply(this,arguments)}}
/* ---------------- 23) YETENEK ÖĞRENME: yumuşak ses + kart parıltısı ---------------- */
for(const fn of ['learnSkill','learnPs']){const _f=window[fn];if(typeof _f!=='function')continue;window[fn]=function(id){const p=G.p,before=JSON.stringify([p.sk,p.ps]);G._muteSfx=1;let r;try{r=_f.apply(this,arguments)}finally{G._muteSfx=0}
 if(JSON.stringify([p.sk,p.ps])!==before){sfx('n/virix/Item2A',.5);setTimeout(()=>{document.querySelectorAll('.scard.sel,.sdet,.trdet').forEach(e=>{e.classList.remove('learned');void e.offsetWidth;e.classList.add('learned')})},40)}return r}}
/* ---------------- 33) YETENEK İKONLARI v2: adına birebir uyan simgeler ---------------- */
// fiziksel / silah yetenekleri: Wesnoth adlandırılmış saldırı ikonları; büyüler: elle boyanmış büyü ikonları
const SKW=[
 [/alev kılıc|ateş kılıc|yanan kılıç/,'sword-flaming'],[/kutsal kılıç|ışık kılıc/,'sword-holy'],[/zehirli hançer|zehirli bıçak/,'dagger-thrown-poison-human'],
 [/zehirli ok|zehir oku/,'dagger-thrown-poison-orcish'],[/buz oku|ayaz oku/,'bow-elven-magic'],[/ateşli ok|alevli ok/,'bow-elven-magic'],
 [/ok yağmuru|çoklu atış|ok fırtına/,'bow-elven'],[/delici ok|ölümcül atış|keskin nişan|nişancı|isabet/,'crossbow-human'],[/kör edici ok/,'bow-short'],[/rüzgâr oku|fırtına oku|ok\b|oku\b|atış/,'bow'],
 [/kalkan|siper|blok|savuş/,'heater-shield'],[/omuz|hücum|bodoslama|çarpma|toslama|boğa/,'ram'],[/tekme|ayak|tepme/,'foot-boot'],
 [/yumruk|avuç|dirsek|diz\b|ki\b|ki darbe|vuruş zinciri/,'fist-human'],[/kafa kıran|kemik kıran|ezici|parçala|çekiç|tokmak/,'hammer'],[/topuz|gürz/,'mace-spiked'],
 [/zincir(?! yıldırım)/,'mace-and-chain'],[/kırbaç/,'whip'],[/ağ\b|tuzak|kement/,'net'],[/balta/,'battleaxe'],[/tırpan|hasat/,'scythe'],
 [/mızrak|delici|saplama|batır|şiş/,'spear'],[/kargı|süvari|mızrak hücum/,'lance'],[/bıçak yelpaze|fırlat/,'dagger-thrown-human'],[/hançer|bıça|suikast|sinsi|arkadan/,'dagger-human'],[/dürt|süpür|savur|tutuş|uç\b/,'glaive'],
 [/kasırga(?! büyü)|kılıç fırtına|girdap|döner|dans/,'greatsword-human'],[/kan|kesik|yarık|yarma|biç/,'saber-human'],[/pençe|tırmık/,'claws'],[/ısırık|diş/,'fangs-animal'],
 [/nara|kükreme|haykırış|çığlık/,'wail'],[/öfke|hiddet|çılgın|kudur/,'frenzy'],];
const SKWM=[[/yıldırım|şimşek|gök gürült|elektrik|statik/,'lightning'],[/ateş topu|alev topu|meteor|kor\b|ateş|alev/,'fireball'],[/buz|kırağı|don|ayaz|sıfır|kar\b/,'iceball'],
 [/toprak|deprem|kaya|taş|yer sars/,'crush-wose'],[/sarmaşık|kök|diken|orman/,'entangle'],[/kum|toz/,'sand-storm'],[/ışın|ışık|kutsal|ilahi|güneş/,'lightbeam'],[/yağmur|su\b|sel\b|dalga/,'waterspray'],
 [/lanet|uğursuz/,'curse'],[/gölge|karanlık|ölüm|ruh|kemik|hiçlik/,'dark-missile'],[/göz|analiz|bakış/,'gaze'],[/peri|yıldız/,'faerie-fire'],[/zehir|veba/,'staff-plague']];
{const _si=skillIcon;skillIcon=function(s,style){try{if(s&&s.ic&&!/^attacks\//.test(s.ic))return s.ic;const n=String(s.n||'').toLocaleLowerCase('tr');const has=k=>MAN.icons&&MAN.icons['attacks/'+k];
  const isSpell=s.el&&s.el!=='phys'&&(style==='cast'||!/kılı[çc]|ok\b|oku|mızrak|balta|hançer|bıça|yumruk|tekme|darbe|kalkan|ucu/.test(n));
  // destek büyüleri ve iyileşme: boyalı ikonlar (Wesnoth'ta karşılığı yok)
  if(s.revive||s.heal&&!s.pow||(s.buff&&!s.pow)||s.scan)return _si.apply(this,arguments);
  if(!isSpell){for(const [re,k] of SKW)if(re.test(n)&&has(k))return 'attacks/'+k}
  for(const [re,k] of SKWM)if(re.test(n)&&has(k))return 'attacks/'+k;
  if(!isSpell){for(const [re,k] of SKW)if(re.test(n)&&has(k))return 'attacks/'+k}
  if(s.pow&&!isSpell){const D={warrior:'sword-steel',lancer:'spear',monk:'fist-human',rogue:'dagger-human',ranger:'bow',cleric:'mace',druid:'staff-green',mage:'staff-magic'};const c=G.p&&G.p.cls;if(c&&D[c]&&has(D[c]))return 'attacks/'+D[c]}
 }catch(e){}return _si.apply(this,arguments)}}
/* ==== Eldoria 7.0: Büyük Yetenek Ağacı (eğitmen yok, her şey ağaçtan) ==== */

/* ---------- 1) YENİ YETENEKLER (Sv 68 ve 84 dal zirveleri) ---------- */
const NEWSK={
 warrior:{arm:[['Kılıç Ustasının Yemini',68,'one',{pow:3.2,critB:25,st:[['bleed',.9,3]]},'Kusursuz bir kesişle derin yara açar.'],['Bin Kesik Sanatı',84,'one',{pow:1.1,hits:5,st:[['defdn',.6,3]]},'Göz kırpmadan beş kesik.']],
  fury:[['Kan Fırtınası',68,'all',{pow:2.2,el:'fire',st:[['burn',.7,3]]},'Öfkesi alev olup yayılır.'],['Savaş Tanrısının Hiddeti',84,'self',{buff:[['atkup',5],['haste',5],['critup',5]]},'Durdurulamaz bir öfkeye bürünür.']],
  prot:[['Demir Kale',68,'allies',{buff:[['shield',4],['defup',4],['regen',3]]},'Takımı çelik bir kaleye alır.'],['Ölümsüz Muhafız',84,'self',{buff:[['taunt',4],['shield',5],['defup',5],['regen',5]]},'Hiçbir darbe onu yıkamaz.']]},
 mage:{fire:[['Anka Alevi',68,'all',{pow:2.3,el:'fire',st:[['burn',.9,3]]},'Küllerinden doğan alevli kuş düşmanları yakar.'],['Cehennem Kapısı',84,'all',{pow:3,el:'fire',bonus:['burn',1.4]},'Yanan düşmanlara ×1.4 cehennem ateşi.']],
  frost:[['Buzul Mezarı',68,'one',{pow:3.4,el:'ice',st:[['freeze',.6,1]]},'Hedefi buzdan bir mezara gömer.'],['Sonsuz Kış',84,'all',{pow:2.4,el:'ice',st:[['slow',1,3],['freeze',.3,1]]},'Dünyayı bitmeyen bir kışa boğar.']],
  arc:[['Zaman Durdurma',68,'allies',{buff:[['haste',4],['focus',4]],mpgain:.2},'Zamanı büker, takım hızlanır.'],['Yıldız Yağmuru',84,'all',{pow:2.8,el:'holy',st:[['defdn',.7,3]]},'Yıldızlar gökten kopar.']]},
 ranger:{mark:[['Kalp Avcısı',68,'one',{pow:4.2,critB:30},'Kalbe nişanlanmış tek ok.'],['Gök Delen Ok',84,'one',{pow:2,hits:3,el:'thun'},'Şimşek gibi üç ok.']],
  beast:[['Sürü Uluması',68,'all',{pow:1.8,el:'earth',st:[['poison',.9,4]]},'Sürüyü çağırır, zehirli dişler saldırır.'],['Yırtıcı Kasırga',84,'all',{pow:2.7,el:'wind',bonus:['poison',1.35]},'Zehirlilere ×1.35 rüzgâr yırtığı.']],
  surv:[['Sis Perdesi',68,'allies',{buff:[['evade',4],['haste',3]]},'Takımı sise gizler.'],['Usta Tuzakçı',84,'all',{pow:1.8,st:[['stun',.45,1],['slow',1,3]]},'Gizli tuzaklar art arda patlar.']]},
 rogue:{assn:[['Kara Mühür',68,'one',{pow:3.6,st:[['poison',1,5]]},'Ölümcül zehri kana mühürler.'],['Sessiz Hüküm',84,'one',{pow:5,bonus:['poison',1.4]},'Zehirli hedefe ×1.4 son hüküm.']],
  shad:[['Gölge Perdesi',68,'self',{buff:[['evade',5],['critup',4]]},'Karanlığa karışır, görünmez olur.'],['Gecenin Sonu',84,'all',{pow:2.8,el:'dark',st:[['blind',.8,3]]},'Gece her yeri yutar.']],
  outl:[['Haydut Baskını',68,'all',{pow:1.2,hits:2,st:[['bleed',.8,3]]},'Arka arkaya iki bıçak yağmuru.'],['Kanlı Çark',84,'all',{pow:2.9,bonus:['bleed',1.4]},'Kanayanlara ×1.4 dönen bıçaklar.']]},
 cleric:{holy:[['Güneş Mührü',68,'one',{pow:3.8,el:'holy',st:[['blind',.6,2]]},'Güneşin gücüyle damgalar.'],['Göksel Kıyamet',84,'all',{pow:2.9,el:'holy',st:[['burn',.6,3]]},'Gökler yanar ve düşer.']],
  heal:[['Şifa Çemberi',68,'allies',{heal:1.4,buff:[['regen',5]]},'Işıktan bir çember takımı sarar.'],['Diriliş Şafağı',84,'dead',{revive:.8},'Düşen dostu şafak ışığıyla kaldırır.']],
  disc:[['Kutsal Ant',68,'allies',{buff:[['shield',4],['defup',4]]},'Takımı kutsal yeminle korur.'],['Değişmez Kale',84,'allies',{buff:[['shield',5],['defup',5],['regen',4]],cure:1},'Hiçbir kötülük içeri sızamaz.']]},
 lancer:{drag:[['Ejder Kanadı',68,'all',{pow:2.3,el:'fire',st:[['burn',.8,3]]},'Alevli kanatlarla süpürür.'],['Gökten İnen Ejder',84,'one',{pow:5,el:'fire',bonus:['burn',1.3]},'Yanan hedefe ×1.3 ejder dalışı.']],
  pierce:[['Şimşek Kazığı',68,'one',{pow:2,hits:2,el:'thun',st:[['defdn',.7,3]]},'Zırhı delen iki şimşek hamlesi.'],['Bin Uçlu Fırtına',84,'all',{pow:1.1,hits:3,st:[['bleed',.6,3]]},'Mızrak ucu her yerdedir.']],
  guard:[['Sarsılmaz Saf',68,'allies',{buff:[['defup',4],['shield',3]]},'Takım tek bir duvar olur.'],['Son Kale Yemini',84,'self',{buff:[['taunt',4],['defup',5],['critup',4],['regen',4]]},'Tüm saldırılara göğüs gerer.']]},
 druid:{nat:[['Kadim Kökler',68,'all',{pow:2,el:'earth',st:[['slow',1,3],['poison',.7,3]]},'Kadim kökler topraktan fışkırır.'],['Dünyanın Öfkesi',84,'all',{pow:3,el:'earth',st:[['stun',.35,1]]},'Toprak ana öfkelenir.']],
  storm:[['Gök Gürleyişi',68,'all',{pow:2.3,el:'thun',st:[['stun',.25,1]]},'Gök gürler, şimşek düşer.'],['Tayfun',84,'all',{pow:2.9,el:'wind',bonus:['slow',1.35]},'Yavaşlamış düşmanlara ×1.35 tayfun.']],
  grow:[['Filizlenen Umut',68,'allies',{heal:1.3,buff:[['regen',5]]},'Takımın etrafında çiçekler açar.'],['Yaşamın Kalbi',84,'allies',{heal:2,cure:1,buff:[['defup',4]]},'Ormanın kalbi takımı arındırır.']]},
 monk:{wind:[['Fırtına Dansı',68,'all',{pow:1.2,el:'wind',hits:2,st:[['slow',.6,2]]},'Rüzgâr gibi dönerek tekmeler.'],['Göklerin Nefesi',84,'self',{buff:[['haste',5],['evade',5],['critup',4]]},'Rüzgârla bir olur.']],
  iron:[['Dağ Deviren',68,'one',{pow:3.8,st:[['stun',.5,1]]},'Dağları deviren tek yumruk.'],['Yüz Ejder Yumruğu',84,'one',{pow:.8,hits:6,el:'fire'},'Altı alevli yumruk.']],
  peace:[['İç Işık',68,'allies',{heal:1.1,buff:[['focus',4]]},'İç huzuru takıma yayar.'],['Nirvana Hali',84,'self',{buff:[['regen',5],['focus',5],['defup',5]],cure:1},'Acı ve korku yok olur.']]}};
for(const k in NEWC){const N=NEWC[k],O=NEWSK[N.base];if(!O)continue;NEWSK[k]={};for(const b in O)NEWSK[k][b]=O[b].map(x=>[clRenName(k,x[0]),x[1],x[2],clRenOpt(k,x[3]),clRenName(k,x[4])])}
for(const cls in NEWSK)for(const b in NEWSK[cls]){const L=NEWSK[cls][b].map((x,i)=>['n9_'+cls+'_'+b+'_'+i,x[0],x[1],i?.36:.3,x[2],x[3],x[4]]);defSk(cls,L,'base');
 for(const x of L){const s=SKX[x[0]];s._b9=b;SK[cls].push(s);const R=typeof skRule==='function'?skRule(s):null;if(R){if(R.fx&&s.fx===undefined)s.fx=R.fx;if(R.ic)s._pic=R.ic}}}
for(const c in SK)SK[c].sort((a,b)=>a.lv-b.lv);
/* ---------- 2) DALLARA DAĞITIM ---------- */
// dal profilleri: element, tür, durum ağırlıkları + isim anahtar kelimeleri
const T9P={
 warrior:{arm:{e:{phys:2,ice:1,thun:1},k:{dmg1:3,dmgA:.5},t:{bleed:2,defdn:2},w:/Kesik|İnfaz|Yar|Kafa|Hükm|Kıran|Son Darbe|Güçlü|Kesiği/},
  fury:{e:{fire:3,wind:2,earth:1.5},k:{dmgA:3,buffS:1.5},t:{atkup:2,haste:2,critup:2,burn:2},w:/Öfke|Fırtına|Kasırga|Girdab|Alev|Çark|Hasad|Savaş Tanrısı|Odak|Nefes/},
  prot:{e:{},k:{buffS:2,buffA:3,heal:3},t:{shield:3,defup:3,taunt:3,regen:2,stun:1.5},w:/Kalkan|Duruş|Kale|İrade|Narası|Kışkırt|Omuz/}},
 mage:{fire:{e:{fire:4},k:{},t:{burn:3},w:/Ateş|Alev|Meteor|Tutuş|Kıvılcım|Süpernova|Yanar/},
  frost:{e:{ice:4,earth:2,wind:1.5},k:{},t:{freeze:3,slow:3},w:/Buz|Sıfır|Kış|Toprak|Prizma|Kasırga|Yağmur|Yavaş/},
  arc:{e:{thun:3,holy:3,dark:3,phys:1},k:{buffS:2,buffA:2},t:{shield:2,focus:2,defdn:1},w:/Arkan|Mana|Zaman|Yıldız|Yıldırım|Şimşek|Statik|Aşırı|Büyü|Element|Analiz|Bariyer/}},
 ranger:{mark:{e:{phys:2,thun:2},k:{dmg1:3},t:{critup:2,focus:2},w:/Delici|Nişan|Ölümcül|Kartal|Göz|Delip|Gök|Kanlı|Şimşek|Av Avcısı|Damga/},
  beast:{e:{earth:3,wind:2},k:{dmgA:2},t:{poison:3,bleed:1.5},w:/Zehir|Engerek|Rüzgar|Rüzgâr|Yağmur|Sürü|Yırtıcı|Islak/},
  surv:{e:{ice:2,fire:2},k:{buffS:2.5,buffA:2.5},t:{slow:2.5,stun:2,blind:2,evade:3,haste:2},w:/Tuzak|Kör|Gölge|Geri|Buz|Ateş|Avcı|Hızlı/}},
 rogue:{assn:{e:{phys:1.5},k:{dmg1:3},t:{poison:3,bleed:2},w:/Zehir|Atardamar|Böbrek|Boğaz|Suikast|Ölüm|Kör Nokta|Sırt|Arkadan|Hassasiyet/},
  shad:{e:{dark:4,ice:1},k:{buffS:3},t:{evade:3,blind:2,focus:1},w:/Gölge|Karanlık|Duman|Hazırlık|Saklan|Klon|Kanlı Ay|Toz|Bekle|Zayıf/},
  outl:{e:{fire:2,wind:2},k:{dmgA:3},t:{bleed:3,stun:1},w:/Bıçak|Kesik|Yağma|Çifte|Kombo|Kıvılcım|Fırtına|Yelpaze|Dans|Plan/}},
 cleric:{holy:{e:{holy:3,thun:3,fire:2},k:{dmg1:2,dmgA:2},t:{blind:2,burn:2},w:/Kutsal Işık|Ateş|Çekiç|Mızra|Yargı|Hüküm|Patlama|Cennet Kapı|Işın|Çivi|Kefaret|Gök|Sel|Zincir/},
  heal:{e:{},k:{heal:4},t:{regen:2},w:/Şifa|Arın|Diriliş|Mucize|Lütuf|Yenilen/},
  disc:{e:{},k:{buffA:3,buffS:3},t:{shield:3,defup:3},w:/Kalkan|Melek|Kutsama|Zırh|Dua|Görü|Odağı|Hakikat|Yayılım/}},
 lancer:{drag:{e:{fire:4,wind:1},k:{},t:{burn:3},w:/Ejder|Alev|Sıçra|Dalış|Kükrem/},
  pierce:{e:{phys:2,thun:3,ice:1.5},k:{dmg1:2.5,dmgA:1},t:{bleed:2,defdn:2},w:/Delici|Dürt|Kanat|Kazık|Delip|Şimşek|Fırtına|Hücum|Uç|Bin Mızrak|Yıldırım|Saplama/},
  guard:{e:{},k:{buffS:3,buffA:3},t:{shield:3,defup:3,taunt:3,stun:1.5},w:/Kalkan|Duvar|Sancak|Saf|Muhafız|Tutuş|Savuruş|Süpürme|Kırık/}},
 druid:{nat:{e:{earth:4,phys:2},k:{},t:{poison:3,slow:2},w:/Diken Fır|Sarmaşık|Kök|Zehir|Deprem|Ent|Böcek|Sürü|Toprak Kale|Gazab/},
  storm:{e:{thun:4,wind:3,holy:2,ice:2},k:{},t:{stun:1},w:/Yıldırım|Şimşek|Fırtına|Rüzgâr|Ay Ateşi|Ay Işını|Ay Tutul|Kasırga|Yağmur Duası/},
  grow:{e:{},k:{heal:4,buffA:3,buffS:2},t:{regen:3,shield:2},w:/Yenilen|Şifa|Kabuk|Form|Ağac|Filiz|Kutsama|Yağmur Çağ|Bütünleş|İçgüdü|Ay Işığı|Diken Zırh|Özü/}},
 monk:{wind:{e:{wind:4,ice:2},k:{dmgA:2.5},t:{haste:3,evade:3},w:/Rüzgâr|Tekme|Kasırga|Dans|Göksel|Sarsıcı|Su|Turna|Hızlı/},
  iron:{e:{phys:2,fire:3,thun:2},k:{dmg1:3},t:{stun:3,defdn:2},w:/Yumruk|Avuç|Darbe|Basınç|Kaplan|Ejder|Kemik|Ölüm|Kıyamet|Yüz|Bin|Delici/},
  peace:{e:{holy:3},k:{buffS:3,buffA:3,heal:3},t:{regen:3,focus:2,shield:2},w:/Meditasyon|Huzur|Ki |Ki$|Beden|Aydınlan|Nirvana|Göz|Öğreti|Toplama|Kalkan/}}};
for(const k in NEWC)T9P[k]=T9P[NEWC[k].base];
const sKind=s=>s.revive||s.tgt==='dead'||(s.heal&&!s.pow)?'heal':s.pow?(s.tgt==='all'?'dmgA':'dmg1'):(s.tgt==='self'?'buffS':'buffA');
function t9Score(s,P){let v=(P.k[sKind(s)]||0);if(s.pow)v+=(P.e[s.el||'phys']||0);for(const x of (s.st||[]).concat(s.buff||[]))v+=(P.t[x[0]]||0)*.8;if(s.bonus)v+=(P.t[s.bonus[0]]||0)*.6;if(P.w.test(s.n))v+=4;return v}
// kademe seviye eşikleri ve dalda gereken puan (o dalın kaçıncı basamağı olduğuna göre)
const LVB=[1,4,8,12,16,20,25,30,36,42,48,55,62,70,80,90];
const BRQ=[0,1,2,4,6,8,11,14,17,21,25,29,34,40,46,52,58,64];
const tierOf=lv=>{let t=0;for(let i=0;i<LVB.length;i++)if(lv>=LVB[i])t=i;return t};
const T9={};
            // T9[cls]=[dallar]
for(const k in CTALN)delete CTALN[k];
const T9GEN={k:'gen',n:'Kadim Yol',c:'#d8c48a',ic:'✧',d:'Tüm sınıfların ortak yolu: dayanıklılık, iksir, hız ve av içgüdüsü.'};
const BRDESC={arm:'Tek hedefe yıkıcı, kanatan silah darbeleri.',fury:'Alan hasarı, alev ve kendini güçlendiren öfke.',prot:'Kalkan, savunma ve takımı koruma.',
 fire:'Yakan, patlayan alan büyüleri.',frost:'Dondurma, yavaşlatma ve toprak büyüleri.',arc:'Şimşek, ışık, karanlık ve zaman büyüleri.',
 mark:'Kritik ve delici tek atışlar.',beast:'Zehir, rüzgâr ve doğanın öfkesi.',surv:'Tuzak, kaçınma ve hayatta kalma.',
 assn:'Zehir ve infaz: tek hedefe ölüm.',shad:'Karanlık, kaçınma ve körlük.',outl:'Kanatan bıçak yağmurları.',
 holy:'Kutsal ve şimşek hasarı.',heal:'İyileştirme ve diriltme.',disc:'Kalkanlar ve savunma duaları.',
 drag:'Ejder ateşi ve gökten dalışlar.',pierce:'Zırh delen şimşek hamleleri.',guard:'Mızrak duvarı ve karşı duruş.',
 nat:'Toprak, sarmaşık ve zehir.',storm:'Şimşek, rüzgâr ve ay ateşi.',grow:'Şifa, yenilenme ve dönüşümler.',
 wind:'Hızlı tekmeler ve kaçınma.',iron:'Sersemleten, kıran yumruklar.',peace:'Chi, şifa ve iç huzur.'};
const RUNE={a:'⚔',cr:'✶',cd:'✹',fi:'➶',pi:'⟡',ex:'☠',li:'♥',bo:'♛',hp:'✚',df:'⛨',ev:'≋',th:'✷',ct:'↺',rg:'❀',po:'⚗',lo:'⚡',mp:'◈',mt:'◌',he:'✙',st:'✺',dt:'☣',sp:'➹',ki:'✦',fire:'🜂',ice:'❄',thun:'ϟ',earth:'⛰',wind:'≈',holy:'☼',dark:'☾',phys:'⚒'};
function t9Pas(cls,bk,i,[tpl,nm],lv,max,mul){const T=TPL[tpl],fx={};for(const k in T[0])fx[k]=T[0][k]*mul;
 const d=T[1].replace(/([+%]?)(\d+(?:\.\d+)?)/,(m,a,b)=>a+(+(b*mul).toFixed(1)));return {id:'t9_'+cls+'_'+bk+'_'+i,kind:'pas',n:nm,fx,d,max,lv,rune:RUNE[tpl]||'◆'}}
function t9Build(cls){
 const old=CTAL[cls],brs=old.map(B=>({k:B.k,n:B.n,c:B.c,d:BRDESC[B.k]||'',nodes:[],src:B}));
 const P=T9P[cls];
 // aktifleri dağıt
 const pool=SK[cls].filter(s=>s.group==='base');const cap=Math.ceil(pool.length/3)+3,cnt={};
 const ord=pool.slice().sort((a,b)=>{const sa=brs.map(B=>t9Score(a,P[B.k])),sb=brs.map(B=>t9Score(b,P[B.k]));return (Math.max(...sb)-Math.min(...sb))-(Math.max(...sa)-Math.min(...sa))});
 for(const s of ord){let bk=s._b9;if(!bk){const sc=brs.map(B=>[B.k,t9Score(s,P[B.k])+(cnt[B.k]>=cap?-99:0)-((cnt[B.k]||0)*.04)]).sort((x,y)=>y[1]-x[1]);bk=sc[0][0]}
  cnt[bk]=(cnt[bk]||0)+1;s._b9=bk;brs.find(B=>B.k===bk).nodes.push({id:'n_'+s.id,kind:'act',act:s.id,n:s.n,lv:s.lv,max:1})}
 for(const B of brs){const S=B.src;
  // eski ağaç aktifleri (Sv 18 ve 55)
  for(const sid of ['T_'+cls+'_'+B.k+'_1','T_'+cls+'_'+B.k+'_2'])if(SKX[sid]){SKX[sid]._b9=B.k;B.nodes.push({id:'n_'+sid,kind:'act',act:sid,n:SKX[sid].n,lv:SKX[sid].lv,max:1,big:1})}
  // pasifler
  const PT=[4,8,12,16,25,30,42,48,62,70];S.p.forEach((x,i)=>B.nodes.push(t9Pas(cls,B.k,i,x,PT[i],3,1.5)));
  // dal ustalıkları
  [20,48,80].forEach((lv,i)=>B.nodes.push({id:'t9m_'+cls+'_'+B.k+'_'+i,kind:'mas',n:['Çırak','Kalfa','Usta'][i]+' · '+B.n,lv,max:3,fx:{},d:'Bu daldaki tüm aktif yetenekler +%4 güçlü (kademe başına)',rune:'★'}));
 }
 // sınıf pasifleri (eski eğitmen pasifleri) en uygun dala anahtar düğüm olarak
 for(const ps of Object.values(PSX).filter(x=>x.cls===cls&&!x.id.startsWith(cls+'_'))){const keys=Object.keys(ps.fx).concat(ps.fx.el?Object.keys(ps.fx.el).map(e=>'el_'+e):[]);
  let best=brs[0],bv=-1;for(const B of brs){let v=0;for(const n of B.nodes)if(n.kind==='pas')for(const k in n.fx)if(keys.includes(k))v++;if(v>bv){bv=v;best=B}}
  best.nodes.push({id:'n_ps_'+ps.id,kind:'key',ps:ps.id,n:ps.n,lv:Math.max(4,ps.lv),max:1,d:ps.d,rune:'✪'})}
 // Kadim Yol (ortak)
 const G0={k:'gen',n:T9GEN.n,c:T9GEN.c,d:T9GEN.d,nodes:[]};
 [['hp','Gezgin Bedeni'],['po','İksir Bilgisi'],['rg','Kamp Ateşi'],['sp','Yol Adımı'],['mp','Derin Nefes'],['ki','Avcı Sezgisi'],['ev','Çevik Sezgi'],['df','Yol Zırhı'],['mt','Sakin Zihin'],['li','Kan Bağı']]
  .forEach((x,i)=>G0.nodes.push(t9Pas(cls,'gen',i,x,[2,6,10,14,22,28,36,46,58,72][i],3,1.3)));
 for(const ps of Object.values(PSX).filter(x=>x.cls===cls&&x.id.startsWith(cls+'_')))G0.nodes.push({id:'n_ps_'+ps.id,kind:'key',ps:ps.id,n:ps.n,lv:Math.max(4,ps.lv),max:1,d:ps.d,rune:'✪'});
 brs.push(G0);
 // Uzmanlık dalları (alt sınıf + uyanış)
 for(const sk of SUBOF(cls)){const S=SUB[sk],B={k:'sub_'+sk,sub:sk,n:S.n,c:S.col,d:S.d,nodes:[]};
  for(const s of SK[cls].filter(s=>s.group===sk||s.group===sk+'_awk')){s._b9=B.k;B.nodes.push({id:'n_'+s.id,kind:'act',act:s.id,n:s.n,lv:s.lv,max:1,awk:s.group!==sk,big:s.group!==sk})}
  const el=(SK[cls].filter(s=>s.group===sk&&s.pow).map(s=>s.el||'phys').sort((a,b,L)=>0)[0])||'phys';
  [[el,S.n+' Ruhu'],['a',S.n+' Gücü'],['cr',S.n+' Sezgisi'],['hp',S.n+' Bedeni'],['cd',S.n+' Hükmü']].forEach((x,i)=>B.nodes.push(t9Pas(cls,B.k,i,x,[32,36,42,50,66][i],3,1.6)));
  B.nodes.push({id:'t9m_'+cls+'_'+B.k+'_0',kind:'mas',n:S.n+' Ustalığı',lv:56,max:3,fx:{},d:'Uzmanlık yetenekleri +%4 güçlü (kademe başına)',rune:'★'});
  brs.push(B)}
 // basamaklar
 for(const B of brs){B.nodes.forEach(n=>{n.b=B.k;n.cls=cls;n.tier=tierOf(n.lv);if(!n.d&&n.act)n.d=SKX[n.act].d});
  const tiers=[...new Set(B.nodes.map(n=>n.tier))].sort((a,b)=>a-b);
  B.nodes.forEach(n=>{n.pos=tiers.indexOf(n.tier);n.req=BRQ[Math.min(BRQ.length-1,n.pos)];CTALN[n.id]=n});
  B.nodes.sort((a,b)=>a.tier-b.tier||(a.kind==='act'?0:1)-(b.kind==='act'?0:1)||a.lv-b.lv);B.tiers=tiers}
 return brs}
for(const cls in CTAL)T9[cls]=t9Build(cls);
/* ---------- 3) PUAN, KADEME VE KAYIT MANTIĞI ---------- */
talPts=p=>Math.max(0,p.lvl-1)+(p.talB||0);
const t9Free=(p,id)=>p.talFree&&p.talFree[id];
talSpent=(p,b)=>{let s=0;for(const id in p.tal||{}){const N=CTALN[id];if(!N||N.cls!==p.cls)continue;if(b){if(N.b===b)s+=p.tal[id]}else if(!t9Free(p,id))s+=p.tal[id]}return s};
const t9BrOpen=(p,B)=>!B.sub||p.sub===B.sub;
function t9NodeOpen(p,N){if(N.awk&&!p.awk)return false;const B=T9[p.cls].find(x=>x.k===N.b);return t9BrOpen(p,B)}
const t9AutoRank=(p,s)=>Math.max(1,Math.min(SKRANK,1+Math.floor(Math.max(0,p.lvl-s.lv)/8)));
function t9Grant(p,N){if(N.act){p.sk[N.act]=Math.max(p.sk[N.act]||0,t9AutoRank(p,SKX[N.act]));if(p.load.length<loadSlots(p)&&!p.load.includes(N.act))p.load.push(N.act)}
 if(N.ps){p.ps[N.ps]=1;if(p.psl&&p.psl.length<psSlots(p)&&!p.psl.includes(N.ps))p.psl.push(N.ps)}}
function t9Ensure(p){if(!p||!p.cls||!T9[p.cls])return;p.tal=p.tal||{};p.talFree=p.talFree||{};
 if(!p._t9){p._t9=1;
  // eski ağaç puanları iade, eğitmenden öğrenilenler ücretsiz düğüm olur
  for(const id in p.tal)if(!CTALN[id]||CTALN[id].cls!==p.cls||!CTALN[id].act)delete p.tal[id];
  for(const B of T9[p.cls])for(const N of B.nodes){if((N.act&&p.sk[N.act])||(N.ps&&p.ps[N.ps])){p.tal[N.id]=1;p.talFree[N.id]=1}}}
 // dışarıdan verilen yetenekler (uzmanlık seçimi, uyanış) ücretsiz düğüm sayılır
 for(const B of T9[p.cls])for(const N of B.nodes)if(N.act&&p.sk[N.act]&&!p.tal[N.id]){p.tal[N.id]=1;p.talFree[N.id]=1}
 // başlangıç yetenekleri ücretsiz
 for(const B of T9[p.cls])for(const N of B.nodes)if(N.act&&SKX[N.act].lv<=1&&SKX[N.act].group==='base'&&!p.tal[N.id]){p.tal[N.id]=1;p.talFree[N.id]=1;t9Grant(p,N)}
 // yetenek kademeleri seviyeyle gelir
 for(const id in p.sk){const s=SKX[id];if(s)p.sk[id]=Math.max(p.sk[id],t9AutoRank(p,s))}}
{const _rc=recalc;recalc=function(p){try{t9Ensure(p)}catch(e){console.warn(e)}return _rc.apply(this,arguments)}}
function talMigrate(p){t9Ensure(p)}
// sınıf listesi: ağaçtaki tüm yetenekler (uzmanlık sadece seçilene)
function classSkills(p){const B=T9[p.cls];if(!B)return SK[p.cls];const L=[];for(const b of B){if(!t9BrOpen(p,b))continue;for(const n of b.nodes)if(n.act&&(!n.awk||p.awk))L.push(SKX[n.act])}return L.sort((a,b)=>a.lv-b.lv)}
// eğitmen artık yok
function learnSkill(id){const N=CTALN['n_'+id];toast(N?'Bu yetenek Yetenek Ağacı\'ndan açılır':'Yetenek Ağacı\'na bak');}
function t9Can(p,N){const r=(p.tal||{})[N.id]||0,free=talPts(p)-talSpent(p);
 if(r>=N.max)return 'max';if(!t9NodeOpen(p,N))return N.awk?'awk':'sub';if(p.lvl<N.lv)return 'lv';if(talSpent(p,N.b)<N.req)return 'req';if(free<=0)return 'pt';return 'ok'}
/* ---------- 4) AĞAÇ EKRANI ---------- */
const T9KIND={act:'Aktif Yetenek',pas:'Pasif',key:'Anahtar Pasif',mas:'Dal Ustalığı'};
function t9Detail(p,N,B){const r=(p.tal||{})[N.id]||0,st=t9Can(p,N),s=N.act&&SKX[N.act];
 let h='<div class="t9d" style="--tc:'+B.c+'"><div class="t9dh"><div class="t9di '+N.kind+'">'+t9Ico(N,56)+'</div><div><small>'+T9KIND[N.kind]+(N.awk?' · Uyanış':'')+'</small><h4>'+N.n+'</h4><span class="mt">'+B.n+' · Sv '+N.lv+'</span></div></div>';
 if(s){h+='<p>'+skDesc(s,Math.max(1,p.sk[s.id]||t9AutoRank(p,s)))+'</p><div class="t9st"><span>'+skType(s)+'</span>'+(s.pow&&EL[s.el]?'<span style="color:'+EL[s.el].c+'">'+EL[s.el].n+'</span>':'')+'<span>'+s.cost+' '+CLS[p.cls].res+'</span>'+(skBaseCd(s)?'<span>⌛ '+skBaseCd(s)+' tur</span>':'')+'</div>'+
  '<p class="mt">Kademesi seviyenle yükselir: her 8 seviyede +1 (en fazla '+SKRANK+'). Şu an kademe '+(p.sk[s.id]||t9AutoRank(p,s))+'.</p>'}
 else h+='<p>'+N.d+(N.max>1?' <span class="mt">(kademe başına)</span>':'')+'</p>';
 h+='<div class="t9rk">'+(N.max>1?Array.from({length:N.max},(_,i)=>'<i class="'+(i<r?'on':'')+'"></i>').join(''):'')+'<b>'+r+' / '+N.max+'</b></div>';
 const why={max:t9Free(p,N.id)&&N.max===1?'✓ Açık':'✓ Tamamlandı',lv:'Seviye '+N.lv+' gerekli',req:'Bu basamak için '+B.n+' dalında '+N.req+' puan gerekli (şu an '+talSpent(p,B.k)+')',pt:'Boş puanın yok',sub:'Önce bu uzmanlığı seçmelisin',awk:'Uyanış sınavını geçince açılır'};
 h+='<div class="t9act">'+(st==='ok'?'<button class="btn gold" data-act="tal:'+N.id+'">'+(r?'Geliştir':'Aç')+' · 1 puan</button>':'<span class="'+(st==='max'?'ok':'mt')+'">'+why[st]+'</span>')+
  (s&&p.sk[s.id]?'<button class="btn sm ghost" data-act="ldo:'+s.id+'">'+(p.load.includes(s.id)?'Yuvadan çıkar':'Yuvaya koy')+'</button>':'')+'</div>';
 return h+'</div>'}
function talHTML(){const p=G.p;t9Ensure(p);const brs=T9[p.cls],T=p.tal,free=talPts(p)-talSpent(p);
 let bk=G.t9b;if(!brs.find(b=>b.k===bk)){bk=brs[0].k}const B=brs.find(b=>b.k===bk);G.t9b=bk;
 let h='<div class="t9"><div class="t9top"><div class="t9pt"><b>'+free+'</b><span>boş puan</span></div><div class="t9tx mt">Her seviye <b>1 puan</b>. Bir dalda puan harcadıkça daha derin basamaklar açılır. Yetenekler sadece buradan açılır; kademeleri seviyenle kendiliğinden yükselir.</div>'+
  '<button class="btn sm ghost" data-act="talreset"'+(talSpent(p)?'':' disabled')+'>Sıfırla · '+fmtN(talResetCost())+' altın</button></div>';
 h+='<div class="t9tabs">';
 for(const b of brs){const sp=talSpent(p,b.k),tot=b.nodes.reduce((a,n)=>a+n.max,0),op=t9BrOpen(p,b),av=op&&free>0&&b.nodes.some(n=>t9Can(p,n)==='ok');
  if(b.sub&&p.sub&&p.sub!==b.sub)continue;
  h+='<button class="t9tab'+(b.k===bk?' on':'')+(op?'':' lk')+'" style="--tc:'+b.c+'" data-act="t9b:'+b.k+'"><b>'+b.n+'</b><small>'+(b.sub&&!p.sub?'Uzmanlık · Sv 30':sp+' puan')+'</small><i style="width:'+Math.round(sp/tot*100)+'%"></i>'+(av?'<em></em>':'')+'</button>'}
 h+='</div><div class="t9main"><div class="t9tree" style="--tc:'+B.c+'"><p class="t9bd">'+B.d+'</p>';
 if(B.sub&&!p.sub)h+='<div class="t9cq">'+classQuestHTML()+'</div>';
 const sp=talSpent(p,B.k);let sel=CTALN[G.t9n];if(!sel||sel.b!==B.k)sel=B.nodes.find(n=>t9Can(p,n)==='ok')||B.nodes[0];G.t9n=sel.id;
 for(let i=0;i<B.tiers.length;i++){const t=B.tiers[i],ns=B.nodes.filter(n=>n.tier===t),req=BRQ[Math.min(BRQ.length-1,i)],reached=sp>=req&&p.lvl>=LVB[t];
  h+='<div class="t9row'+(reached?' rc':'')+'"><div class="t9lv"><b>Sv '+LVB[t]+'</b><small>'+req+' puan</small></div><div class="t9ns">';
  for(const n of ns){const r=T[n.id]||0,st=t9Can(p,n);
   h+='<button class="t9n '+n.kind+(n.big?' big':'')+(r?' on':'')+(st==='ok'?' can':'')+(st!=='ok'&&!r?' lk':'')+(n.id===sel.id?' sel':'')+'" data-act="t9n:'+n.id+'"'+(n.act?' data-skt="'+n.act+'"':' data-tx="'+txa(n.n+' — '+n.d)+'"')+'><span class="t9g">'+t9Ico(n,n.big?44:36)+'</span>'+(n.max>1?'<i>'+r+'/'+n.max+'</i>':'')+'<small>'+n.n+'</small></button>'}
  h+='</div></div>'}
 h+='</div><div class="t9side">'+t9Detail(p,sel,B)+'<div class="t9sum"><h5>Seçimlerin</h5>'+brs.filter(b=>talSpent(p,b.k)).map(b=>'<div><span style="color:'+b.c+'">'+b.n+'</span><b>'+talSpent(p,b.k)+'</b></div>').join('')+'<p class="mt">Toplam '+talPts(p)+' puan · '+(talPts(p)-free)+' harcandı</p></div></div></div></div>';
 return h}
function talAct(k,v){const p=G.p;t9Ensure(p);
 if(k==='tal'){const N=CTALN[v];if(!N||N.cls!==p.cls)return;if(t9Can(p,N)!=='ok'){toast('Bu düğüm henüz açılamaz');return}
  p.tal[v]=(p.tal[v]||0)+1;t9Grant(p,N);G.t9n=v;
  if(N.act){banner('Yeni Yetenek!',SKX[N.act].n);sfx('n/virix/Item2A',.5)}else{sfx('n/virix/Item2A',.35)}
  setTimeout(()=>{const el=document.querySelector('.t9n[data-act="t9n:'+v+'"]');if(el){el.classList.add('pop')}},30)}
 else if(k==='talreset'){const c=talResetCost();if(p.gold<c){toast('Yeterli altının yok');return}p.gold-=c;
  for(const id in p.tal){if(t9Free(p,id))continue;const N=CTALN[id];if(N&&N.act){delete p.sk[N.act];p.load=p.load.filter(x=>x!==N.act)}if(N&&N.ps){delete p.ps[N.ps];p.psl=(p.psl||[]).filter(x=>x!==N.ps)}delete p.tal[id]}
  if(!p.load.length){const f=Object.keys(p.sk)[0];if(f)p.load.push(f)}toast('Yetenek ağacı sıfırlandı, puanlar geri verildi')}
 recalc(p);refreshUI();saveGame()}
/* ---------- 5) YETENEK KİTABI METİNLERİ ---------- */
{const _sb=skBookHTML;skBookHTML=function(){return _sb().replace(/Sv (\d+) · [\d.,]+ altın/g,'Ağaçtan · Sv $1').replace('Henüz pasif öğrenmedin. Kamptaki Yetenek Ustası öğretir.','Henüz pasif yok. Yetenek Ağacı\'ndaki ✪ anahtar düğümlerden açılır.').replace(/>Öğrenilmemiş</,'>Ağaçta Kilitli<')}}
{const _sd=skDetailHTML;skDetailHTML=function(s){return _sd(s).replace(/Yetenek Ustası'ndan [\d.,]+ altına öğren \(Sv (\d+)\)/,'Yetenek Ağacı\'ndan açılır (Sv $1) <button class="btn sm" data-act="sktab:tal">Ağaca git</button>')}}
/* ---------- 11) SAVAŞ BAŞLARKEN AÇIK OLAN HER ŞEY İPTAL ---------- */
// limit (ulti): biraz daha zayıf
{const _hl=heroLimit;heroLimit=function(p){const L=_hl.apply(this,arguments);if(L.pow)L.pow=+(L.pow*.8).toFixed(2);if(L.heal)L.heal=+(L.heal*.85).toFixed(2);return L}}
/* ---------- 12) YETENEK AĞACI: daha çok düğüm, piksel simgeler, dal bazlı sıfırlama ---------- */
{const OFF=['a','cr','cd','pi','ex','fi','bo','lo'],DEF=['hp','df','th','ct','rg','ev','po','li'],SUP=['mp','mt','he','st','dt','sp','ki','rg'];
 const NM={a:'Keskin Ustalık',cr:'Ölümcül Göz',cd:'Yıkıcı Vuruş',pi:'Zırh Delen',ex:'Son Darbe',fi:'Yıldırım Açılış',bo:'Dev Avcısı',lo:'Son Nefes',hp:'Demir Beden',df:'Sarsılmaz',th:'Dikenli Kabuk',ct:'Misilleme',rg:'Yenilenen Beden',ev:'Rüzgâr Adımı',po:'Simyacı Eli',li:'Kan Bağı',mp:'Taşan Kaynak',mt:'Sakin Akış',he:'Şifacı Dokunuş',st:'Lanet Eli',dt:'Çürüten Yara',sp:'Hız Tutkusu',ki:'Av Hırsı'};
 const LVX=[10,26,38,52,64,76,88];
 for(const cls in T9){const brs=T9[cls];brs.forEach((B,bi)=>{const base=B.k==='gen'?SUP:B.sub?OFF:[OFF,OFF,DEF][bi%3]||OFF;const sh=(bi*3+cls.length)%base.length;
  const L=B.sub?[44,60,74]:LVX;L.forEach((lv,i)=>{const tp=base[(sh+i)%base.length];const n=t9Pas(cls,B.k,30+i,[tp,NM[tp]||'Gizli Bilgi'],lv,i%3===2?2:3,B.sub?1.4:1.2);n.b=B.k;n.cls=cls;n.tier=tierOf(n.lv);B.nodes.push(n)});
  if(!B.sub)B.nodes.push({id:'t9k_'+cls+'_'+B.k,kind:'mas',n:'Büyük Usta · '+B.n,lv:90,max:2,fx:{},d:'Dalın zirvesi: bu daldaki aktif yetenekler +%4 güçlü (kademe başına).',rune:'★',b:B.k,cls,tier:tierOf(90)});
  const tiers=[...new Set(B.nodes.map(n=>n.tier))].sort((a,b)=>a-b);B.nodes.forEach(n=>{n.pos=tiers.indexOf(n.tier);n.req=BRQ[Math.min(BRQ.length-1,n.pos)];CTALN[n.id]=n});
  B.nodes.sort((a,b)=>a.tier-b.tier||(a.kind==='act'?0:1)-(b.kind==='act'?0:1)||a.lv-b.lv);B.tiers=tiers})}}
// pikselli simgeler (runik harfler yerine)
const RUNE2T={};
for(const k in RUNE)RUNE2T[RUNE[k]]=k;
const T9IC={a:'w_longsword',cr:'b_recurve_red',cd:'w_waraxe',fi:'quiver_red',pi:'w_dagger',ex:'w_scythe',li:'orb_red',bo:'h_crown_gold',hp:'pot_hp',df:'s_kitegray',ev:'f_boots_forest',th:'mat_horn',ct:'s_roundsilver',rg:'mat_leaf',po:'pot_vial',lo:'m_s_red',mp:'pot_mp',mt:'orb_blue',he:'n_cross_gold_red',st:'totem_black',dt:'mat_mush',sp:'f_boots_brown',ki:'mat_bone'};
// dal bazlı sıfırlama: yalnız seçili dal, maliyet o dala harcanan puanla orantılı
const brSpent=(p,b)=>{let s=0;for(const id in p.tal||{}){const N=CTALN[id];if(N&&N.cls===p.cls&&N.b===b&&!t9Free(p,id))s+=p.tal[id]}return s};
const brResetCost=(p,b)=>{const s=brSpent(p,b);return s?Math.max(50,Math.round(talResetCost()*s/Math.max(10,talPts(p)))):0};
{const _th=talHTML;talHTML=function(){let h=_th.apply(this,arguments);try{const p=G.p,bk=G.t9b,B=(T9[p.cls]||[]).find(b=>b.k===bk),c=brResetCost(p,bk);
 h=h.replace(/<button class="btn sm ghost" data-act="talreset"[^>]*>[^<]*<\/button>/,'<button class="btn sm ghost" data-act="talrb:'+bk+'"'+(c?'':' disabled')+' data-tx="Yalnızca '+(B?B.n:'')+' dalındaki puanları geri verir">'+(B?B.n:'Dal')+' dalını sıfırla · '+fmtN(c)+' altın</button>')}catch(e){}return h}}
// ağaç içinde kaydırma: sayfa değil ağaç kayar
document.addEventListener('wheel',e=>{const t=e.target.closest&&e.target.closest('.t9tree,.t9side');if(!t)return;const max=t.scrollHeight-t.clientHeight;if(max<=0)return;e.preventDefault();e.stopPropagation();t.scrollTop=Math.max(0,Math.min(max,t.scrollTop+e.deltaY))},{passive:false,capture:true});
/* ---------- yetenekler ---------- */
const SKW7={warrior:'S_Sword',bloodknight:'S_Sword',ranger:'S_Bow',rogue:'S_Dagger',lancer:'S_Physic',monk:'S_Physic',mage:'S_Magic',cleric:'S_Holy',druid:'S_Earth',shaman:'S_Thunder'};
const SKE7={fire:'S_Fire',ice:'S_Ice',thun:'S_Thunder',earth:'S_Earth',wind:'S_Wind',holy:'S_Holy',dark:'S_Shadow',water:'S_Water'};
function skill7(s){if(!s)return null;const st=(s.st||[]).map(x=>x[0]);let b;
 if(s.heal||s.revive||s.tgt==='dead')b=(s.el==='thun'||(s.cls==='shaman'))?'S_Water':/Işık|Ata|Nur|Güneş/.test(s.n||'')?'S_Light':'S_Holy';
 else if(!s.pow&&(s.buff||s.cure))b='S_Buff';else if(st.includes('poison'))b='S_Poison';else if(SKE7[s.el])b=SKE7[s.el];else if(st.includes('wet'))b='S_Water';
 else{const c=s.cls||(G.p&&G.p.cls);b=SKW7[c]||'S_Sword';if(c==='warrior'&&/Balta|Yarma|Kıran/.test(s.n||''))b='S_Axe';if(c==='lancer')b=/Mızrak|Dürt|Kazık/.test(s.n||'')?'S_Sword':'S_Physic'}
 return ic7(b,s.id||s.n)}
{const _si=skillIcon;skillIcon=function(s,style){try{const n=skill7(s);if(n)return '7:'+n}catch(e){}return _si.apply(this,arguments)}}
/* ---------- yetenek ağacı pasifleri ---------- */
const T97={a:'S_Sword',cr:'S_Bow',cd:'S_Physic',fi:'S_Fire',pi:'S_Dagger',ex:'S_Shadow',li:'S_Poison',bo:'S_Buff',hp:'P_Red',df:'E_Metal',ev:'S_Wind',th:'E_Bones',ct:'S_Axe',rg:'S_Earth',po:'P_Pink',lo:'S_Fire',mp:'P_Blue',mt:'S_Water',he:'S_Holy',st:'S_Poison',dt:'S_Poison',sp:'A_Shoes',ki:'S_Shadow',fire:'S_Fire',ice:'S_Ice',thun:'S_Thunder',earth:'S_Earth',wind:'S_Wind',holy:'S_Holy',dark:'S_Shadow',phys:'S_Physic'};
function t9Ico(N,sz){if(N.act){const s=SKX[N.act];return icoHTML(skillIcon(s,CLS[G.p.cls].style),sz)}if(N.kind==='mas')return icoHTML('7:'+(N.id.startsWith('t9k_')?'Ac_Medal04':'Ac_Medal01'),sz);if(N.kind==='key')return icoHTML('7:Ac_Ring02',sz);
 const t=RUNE2T[N.rune],b=T97[t]||'S_Magic';return icoHTML('7:'+ic7(b,N.id),sz)}
/* Eldoria — Savaşçı PoE2 tarzı yetenek ağacı (yalnızca warrior sınıfı) */
(function(){
  const WID='wr_';
  const WCOL={arm:'#d87554',fury:'#e6a744',prot:'#83a9c6',tactics:'#8fb78a'};
  const WNAME={arm:'Silah Ustalığı',fury:'Öfke Yolu',prot:'Öncü / Koruma',tactics:'Savaş Taktikleri'};
  const WDESC={
    arm:'Kanama, zırh delme ve tek hedef infazı. Ağır silah kullanan, hedefi adım adım parçalayan savaşçı.',
    fury:'Saldırı temposu, çoklu vuruş ve can azaldıkça büyüyen yıkım. Risk alıp savaşı hızla bitir.',
    prot:'Kalkan, karşılık verme ve takımın önünde durma. Hasarı yalnızca azaltma; düşmanın hamlesini cezalandır.',
    tactics:'Sersemletme, zayıflatma ve takım desteği. Düşmanın ritmini bozup müttefiklere saldırı fırsatı aç.'
  };

  /* Yeni savaşçı aktifleri: mevcut savaş motorunun desteklediği gerçek etkiler kullanılır. */
  defSk('warrior',[
    ['wrx_arm_cut','Açık Yara',3,.15,'one',{pow:1.25,st:[['bleed',.85,3]]},'Derin bir kesik açar. Kanama üç tur sürer; kanayan hedefler Silah Ustalığı pasiflerinden daha fazla etkilenir.'],
    ['wrx_arm_break','Zırh Parçalayan',10,.19,'one',{pow:1.45,pierce:.45,st:[['defdn',.7,3]]},'Darbe zırhın içinden geçer. Savunmayı üç tur düşürür ve vuruşun bir bölümü zırhı yok sayar.'],
    ['wrx_arm_exec','Cellatın Son Sözü',30,.34,'one',{pow:2.65,exec:.28,bonus:['bleed',1.5]},'Canı %28 altındaki hedefe iki kat infaz hasarı verir. Kanayan hedefe ayrıca %50 hasar ekler.'],
    ['wrx_fury_spin','Kızıl Değirmen',6,.24,'all',{pow:.58,hits:3,st:[['bleed',.25,2]]},'Üç geniş savuruşla bütün düşmanları biçer. Her vuruşun küçük bir kanatma şansı vardır.'],
    ['wrx_fury_roar','Kana Susamışlık',14,.20,'self',{buff:[['atkup',3],['haste',3],['critup',2]]},'Üç tur boyunca saldırı gücünü, hızını ve kritik şansını yükseltir.'],
    ['wrx_fury_burst','Öfke Boşalımı',26,.31,'all',{pow:1.15,det:['bleed',.55]},'Tüm düşmanlara vurur. Kanayan hedeflerin kanamasını tüketerek ek hasar oluşturur.'],
    ['wrx_prot_oath','Siper Yemini',4,.17,'self',{buff:[['shield',4],['defup',3],['taunt',2]]},'Kendine kalkan kurar, savunmanı artırır ve düşmanların dikkatini üzerine çekersin.'],
    ['wrx_prot_slam','Kalkan Sarsıntısı',12,.23,'all',{pow:.78,el:'earth',st:[['stun',.38,1]]},'Yere yayılan sarsıntı bütün düşmanlara hasar verir ve sersemletme şansı taşır.'],
    ['wrx_prot_last','Son Hat',28,.29,'allies',{buff:[['shield',3],['defup',3],['regen',2]]},'Bütün takıma kalkan, savunma ve iki turluk yenilenme sağlar.'],
    ['wrx_tac_hook','Kanca Darbesi',8,.17,'one',{pow:1.2,st:[['slow',.8,2],['defdn',.35,2]]},'Hedefi dengesiz yakalar; iki tur yavaşlatır ve savunmasını düşürür.'],
    ['wrx_tac_banner','İleri!',18,.25,'allies',{buff:[['atkup',3],['haste',3]]},'Savaş narasıyla bütün takımın saldırı gücünü ve hızını üç tur artırır.'],
    ['wrx_tac_riposte','Ritim Kıran',32,.28,'one',{pow:.82,hits:2,st:[['stun',.32,1],['defdn',.45,2]]},'Arka arkaya iki hassas darbe indirir. İkinci darbe hedefin savunma düzenini bozar.']
  ]);
  for(const id of ['wrx_arm_cut','wrx_arm_break','wrx_arm_exec','wrx_fury_spin','wrx_fury_roar','wrx_fury_burst','wrx_prot_oath','wrx_prot_slam','wrx_prot_last','wrx_tac_hook','wrx_tac_banner','wrx_tac_riposte']){
    const s=SKX[id];s._b9=s.id.includes('_arm_')?'arm':s.id.includes('_fury_')?'fury':s.id.includes('_prot_')?'prot':'tactics';
    if(!SK.warrior.some(x=>x.id===id))SK.warrior.push(s);
  }
  SK.warrior.sort((a,b)=>a.lv-b.lv);

  function wn(id,kind,n,lv,req,max,d,fx,act,x,y,links,rune){
    return {id:WID+id,kind,n,lv,req,max,d,fx:fx||{},act:act||null,x,y,links:links||[],rune:rune||'a',b:null,cls:'warrior'};
  }
  function branch(k,n,c,d,nodes){
    nodes.forEach(x=>{x.b=k;x.cls='warrior';x.tier=typeof tierOf==='function'?tierOf(x.lv):0;CTALN[x.id]=x});
    return {k,n,c,d,nodes,tiers:[...new Set(nodes.map(x=>x.tier))].sort((a,b)=>a-b)};
  }

  const arm=branch('arm',WNAME.arm,WCOL.arm,WDESC.arm,[
    wn('arm_root','pas','Çelik El',1,0,3,'Her kademe saldırı gücünü %2 artırır. Silah Ustalığı yolunun temelidir.',{atkP:.02},null,500,55,['arm_cut','arm_keen'],'a'),
    wn('arm_cut','act','Açık Yara',3,0,1,SKX.wrx_arm_cut.d,{},'wrx_arm_cut',300,160,['arm_blood','arm_break'],'ex'),
    wn('arm_keen','pas','Keskin Ağız',4,0,3,'Her kademe kritik vuruş hasarını %10 artırır.',{critd:10},null,700,160,['arm_pierce','arm_edge'],'cr'),
    wn('arm_blood','pas','Derin Kesik',8,2,3,'Her kademe kanama ve yanık hasarını %8 artırır.',{dot:.08},null,170,275,['arm_break'],'dt'),
    wn('arm_break','act','Zırh Parçalayan',10,2,1,SKX.wrx_arm_break.d,{},'wrx_arm_break',420,275,['arm_cell','arm_pierce'],'pi'),
    wn('arm_edge','pas','Zırh Okuyucu',12,2,3,'Her kademe zırh delme oranına %3 ekler.',{pierce:.03},null,700,275,['arm_pierce','arm_cell'],'cd'),
    wn('arm_pierce','pas','Açık Nokta',16,5,3,'Her kademe kritik şansını %1,5 artırır.',{crit:1.5},null,830,385,['arm_cell'],'cr'),
    wn('arm_cell','act','Cellatın Son Sözü',30,9,1,SKX.wrx_arm_exec.d,{},'wrx_arm_exec',520,430,['arm_finish','arm_bloodlust'],'ex'),
    wn('arm_finish','pas','Cellat İçgüdüsü',20,5,3,'Her kademe infaz eşiğini %2 yükseltir.',{exP:.02},null,290,430,['arm_master'],'bo'),
    wn('arm_bloodlust','pas','Kan Payı',22,5,3,'Her kademe can çalma oranına %1 ekler.',{life:1},null,760,430,['arm_master'],'li'),
    wn('arm_master','pas','Avcı Disiplini',24,9,2,'Boss düşmanlara verilen hasar her kademede %4 artar.',{boss:.04},null,350,555,['arm_cellar'],'bo'),
    wn('arm_cellar','pas','Son Bileme',28,9,3,'Her kademe saldırı gücünü %3 artırır.',{atkP:.03},null,680,555,[],'cd')
  ]);

  const fury=branch('fury',WNAME.fury,WCOL.fury,WDESC.fury,[
    wn('fury_root','pas','Savaş Nabzı',1,0,3,'Her kademe kritik şansını %1 artırır.',{crit:1},null,500,55,['fury_spin','fury_heat'],'cr'),
    wn('fury_spin','act','Kızıl Değirmen',6,0,1,SKX.wrx_fury_spin.d,{},'wrx_fury_spin',300,160,['fury_rhythm','fury_roar'],'cd'),
    wn('fury_heat','pas','Ateşli Kan',4,0,3,'Her kademe saldırı hızını 1 artırır.',{spd:1},null,700,160,['fury_rhythm','fury_feral'],'fi'),
    wn('fury_rhythm','pas','Kesintisiz Ritim',8,2,3,'Her kademe çift vuruş ihtimaline %3 ekler.',{dbl:.03},null,170,275,['fury_roar'],'ct'),
    wn('fury_roar','act','Kana Susamışlık',14,2,1,SKX.wrx_fury_roar.d,{},'wrx_fury_roar',420,275,['fury_blood','fury_feral'],'li'),
    wn('fury_feral','pas','Yaralı Hayvan',12,2,3,'Canın %35 altındayken her kademe %4 ek hasar kazanırsın.',{low:.04},null,700,275,['fury_blood','fury_burst'],'lo'),
    wn('fury_blood','pas','Kanlı Tempo',16,5,3,'Her kademe kanama/yanık hasarını %7 artırır.',{dot:.07},null,830,385,['fury_burst'],'dt'),
    wn('fury_burst','act','Öfke Boşalımı',26,9,1,SKX.wrx_fury_burst.d,{},'wrx_fury_burst',520,430,['fury_victory','fury_reckless'],'fi'),
    wn('fury_victory','pas','Zafer Sarhoşluğu',18,5,3,'Düşman öldürdüğünde her kademe %2 can yenilersin.',{kill:.02},null,290,430,['fury_master'],'li'),
    wn('fury_reckless','pas','Gözü Kara',20,5,3,'Her kademe saldırı gücünü %2, savunma kaybını artırmadan yükseltir.',{atkP:.02},null,760,430,['fury_master'],'a'),
    wn('fury_master','pas','Kırmızı Çizgi',24,9,3,'Her kademe kritik hasarını %8 artırır.',{critd:8},null,350,555,['fury_last'],'cr'),
    wn('fury_last','pas','Son Kıvılcım',30,9,2,'Canın %25 altındayken her kademe kaçınmanı %3 artırır.',{eva:3},null,680,555,[],'ev')
  ]);

  const prot=branch('prot',WNAME.prot,WCOL.prot,WDESC.prot,[
    wn('prot_root','pas','Sarsılmaz Duruş',1,0,3,'Her kademe azami canı %2 artırır.',{hpP:.02},null,500,55,['prot_oath','prot_hide'],'hp'),
    wn('prot_oath','act','Siper Yemini',4,0,1,SKX.wrx_prot_oath.d,{},'wrx_prot_oath',300,160,['prot_hide','prot_thorn'],'df'),
    wn('prot_hide','pas','Kalın Zırh',5,0,3,'Her kademe savunmayı %2 artırır.',{defP:.02},null,700,160,['prot_thorn','prot_wall'],'df'),
    wn('prot_thorn','pas','Dikenli Karşılık',8,2,3,'Aldığın hasarın her kademede %3 daha fazlasını saldırana yansıtırsın.',{thorns:.03},null,170,275,['prot_slam'],'th'),
    wn('prot_slam','act','Kalkan Sarsıntısı',12,2,1,SKX.wrx_prot_slam.d,{},'wrx_prot_slam',420,275,['prot_regen','prot_wall'],'ct'),
    wn('prot_wall','pas','Muhafız Refleksi',14,2,3,'Her kademe karşı saldırı ihtimalini %4 artırır.',{ctr:.04},null,700,275,['prot_regen','prot_last'],'ct'),
    wn('prot_regen','pas','Savaşta Nefes',18,5,3,'Her kademe savaşta tur başına %1 can yenilenmesi sağlar.',{regen:.01},null,830,385,['prot_last'],'rg'),
    wn('prot_last','act','Son Hat',28,9,1,SKX.wrx_prot_last.d,{},'wrx_prot_last',520,430,['prot_stone','prot_guard'],'hp'),
    wn('prot_stone','pas','Taş Gibi',20,5,3,'Her kademe azami canı %3 artırır.',{hpP:.03},null,290,430,['prot_guard'],'hp'),
    wn('prot_guard','pas','Kırılmaz İrade',22,5,3,'Her kademe savunmayı %3 artırır.',{defP:.03},null,760,430,['prot_master'],'df'),
    wn('prot_master','pas','Geri Adım Yok',26,9,3,'Her kademe sersemletme ve yavaşlatma uygulama şansını %4 artırır.',{stCh:.04},null,350,555,['prot_veteran'],'st'),
    wn('prot_veteran','pas','Eski Muhafız',32,9,2,'Her kademe azami canı %2,5 artırır.',{hpP:.025},null,680,555,[],'bo')
  ]);

  const tactics=branch('tactics',WNAME.tactics,WCOL.tactics,WDESC.tactics,[
    wn('tactics_root','pas','Saha Sezgisi',1,0,3,'Her kademe savaşın ilk turundaki hasarını %2 artırır.',{first:.02},null,500,55,['tactics_hook','tactics_focus'],'ki'),
    wn('tactics_hook','act','Kanca Darbesi',8,0,1,SKX.wrx_tac_hook.d,{},'wrx_tac_hook',300,160,['tactics_weak','tactics_banner'],'pi'),
    wn('tactics_focus','pas','Ölçülü Hamle',5,0,3,'Her kademe kritik hasarını %7 artırır.',{critd:7},null,700,160,['tactics_weak','tactics_open'],'cr'),
    wn('tactics_weak','pas','Açık Verdirme',10,2,3,'Sersemletme ve zayıflatma şansına her kademede %4 ekler.',{stCh:.04},null,170,275,['tactics_banner'],'st'),
    wn('tactics_banner','act','İleri!',18,2,1,SKX.wrx_tac_banner.d,{},'wrx_tac_banner',420,275,['tactics_open','tactics_riposte'],'bo'),
    wn('tactics_open','pas','Komutanın Gözü',14,2,3,'Her kademe zırh delme oranına %2 ekler.',{pierce:.02},null,700,275,['tactics_opening','tactics_riposte'],'pi'),
    wn('tactics_opening','pas','İlk Fırsat',16,5,3,'Her kademe ilk tur hasarını %3 artırır.',{first:.03},null,830,385,['tactics_riposte'],'fi'),
    wn('tactics_riposte','act','Ritim Kıran',32,9,1,SKX.wrx_tac_riposte.d,{},'wrx_tac_riposte',520,430,['tactics_veteran','tactics_scout'],'ct'),
    wn('tactics_veteran','pas','Tecrübeli Komutan',20,5,3,'Her kademe hızını 1 artırır.',{spd:1},null,290,430,['tactics_master'],'ki'),
    wn('tactics_scout','pas','Zayıf Nokta',22,5,3,'Her kademe kritik şansını %1 artırır.',{crit:1},null,760,430,['tactics_master'],'cr'),
    wn('tactics_master','pas','Birlikte Saldır',26,9,3,'Her kademe takımın saldırı gücüne %2 katkı sağlar.',{atkP:.02},null,350,555,['tactics_final'],'a'),
    wn('tactics_final','pas','Savaşın Akışı',34,9,2,'Her kademe kaynak yenilenmesini %2 artırır.',{mpT:.02},null,680,555,[],'mp')
  ]);

  /* Mevcut savaşçı temel yeteneklerini de kaybetme: yeni ağaçta erişilebilir düğümler olarak tut. */
  const legacy={arm:['w1','w8','w10','w11','w14'],fury:['w3','w5','w12'],prot:['w2','w4','w7','w13'],tactics:['w6','w9']};
  for(const B of [arm,fury,prot,tactics]){
    const ids=legacy[B.k]||[];
    ids.forEach((id,i)=>{
      const s=SKX[id];if(!s)return;
      s._b9=B.k;
      const x=120+(i%3)*360,y=620+Math.floor(i/3)*115;
      const n=wn('legacy_'+id,'act',s.n,s.lv,i===0&&s.lv===1?0:Math.min(9,2+Math.floor(i/2)*2),1,s.d,{},id,x,y,[], 'a');
      n.tier=tierOf(n.lv);n.b=B.k;n.cls='warrior';B.nodes.push(n);CTALN[n.id]=n;
    });
    B.nodes.sort((a,b)=>a.tier-b.tier||a.lv-b.lv);
    B.tiers=[...new Set(B.nodes.map(n=>n.tier))].sort((a,b)=>a-b);
  }

  /* Eski ortak yol ve alt sınıf dalları korunur; yalnızca savaşçının üç eski ana dalı yenilenir. */
  const keep=(T9.warrior||[]).filter(b=>!['arm','fury','prot'].includes(b.k));
  for(const id of Object.keys(CTALN))if(CTALN[id]&&CTALN[id].cls==='warrior'&&['arm','fury','prot'].includes(CTALN[id].b))delete CTALN[id];
  T9.warrior=[arm,fury,prot,tactics].concat(keep);
  for(const b of [arm,fury,prot,tactics])for(const n of b.nodes)CTALN[n.id]=n;
  for(const b of keep)for(const n of b.nodes){n.cls='warrior';n.b=b.k;CTALN[n.id]=n}

  /* Eski dal puanları otomatik iade edilir; önceden öğrenilmiş temel yetenekler ücretsiz kalır. */
  function warriorNodeStatus(p,n){return t9Can(p,n)}
  function ensureGraph(B){
    const ns=B.nodes;
    if(ns.every(n=>Number.isFinite(n.x)&&Number.isFinite(n.y)))return;
    const rows=Math.max(1,Math.ceil(ns.length/4));
    ns.forEach((n,i)=>{
      n.x=170+(i%4)*220;
      n.y=75+Math.floor(i/4)*(480/Math.max(1,rows-1));
      n.links=n.links||[];
      if(i>=4)n.links.push(ns[i-4].id.replace(WID,''));
    });
  }
  function graphMarkup(p,B,sel){
    ensureGraph(B);
    const byShort={};B.nodes.forEach(n=>byShort[n.id.replace(WID,'')]=n);
    let edges='';
    for(const n of B.nodes)for(const id of (n.links||[])){
      const to=byShort[id];if(!to)continue;
      const active=(p.tal[n.id]||0)>0&&(p.tal[to.id]||0)>0;
      const mx=(n.x+to.x)/2,my=(n.y+to.y)/2;
      edges+='<path class="wedge'+(active?' lit':'')+'" d="M '+n.x+' '+n.y+' L '+mx+' '+my+' L '+to.x+' '+to.y+'"/>';
    }
    let nodes='';
    for(const n of B.nodes){
      const r=p.tal[n.id]||0,st=warriorNodeStatus(p,n);
      nodes+='<button class="wnode '+n.kind+(r?' on':'')+(st==='ok'?' can':'')+(st!=='ok'&&!r?' lk':'')+(n.id===sel.id?' sel':'')+'" style="left:'+(n.x/10)+'%;top:'+(n.y/9.0)+'%;--wc:'+B.c+'" data-act="t9n:'+n.id+'"'+(n.act?' data-skt="'+n.act+'"':' data-tx="'+txa(n.n+' — '+n.d)+'"')+' title="'+esc(n.n)+'"><span class="wicon">'+t9Ico(n,42)+'</span>'+(n.max>1?'<i>'+r+'/'+n.max+'</i>':'')+'</button>';
    }
    return '<div class="warrior-map"><div class="warrior-graph"><svg class="warrior-links" viewBox="0 0 1000 900" preserveAspectRatio="none" aria-hidden="true">'+edges+'</svg>'+nodes+'</div></div>';
  }
  const oldTalHTML=talHTML;
  talHTML=function(){
    if(!G.p||G.p.cls!=='warrior')return oldTalHTML.apply(this,arguments);
    const p=G.p;t9Ensure(p);const brs=T9.warrior,T=p.tal,free=talPts(p)-talSpent(p);
    let bk=G.t9b;if(!brs.some(b=>b.k===bk))bk='arm';
    const B=brs.find(b=>b.k===bk);G.t9b=bk;
    let h='<div class="t9 warrior-tree"><div class="t9top"><div class="t9pt"><b>'+free+'</b><span>boş puan</span></div><div class="t9tx mt">Bir dalda ilerlemek için o dala puan yatır. Düğümler farklı savaş tarzları açar; seçili düğümün tüm etkileri sağda görünür.</div><button class="btn sm ghost" data-act="talreset"'+(talSpent(p)?'':' disabled')+'>Sıfırla · '+fmtN(talResetCost())+' altın</button></div>';
    h+='<div class="t9tabs warrior-tabs">';
    for(const b of brs){
      if(b.sub&&p.sub&&p.sub!==b.sub)continue;
      const sp=talSpent(p,b.k),tot=b.nodes.reduce((a,n)=>a+n.max,0),op=t9BrOpen(p,b),av=op&&free>0&&b.nodes.some(n=>t9Can(p,n)==='ok');
      h+='<button class="t9tab'+(b.k===bk?' on':'')+(op?'':' lk')+'" style="--tc:'+b.c+'" data-act="t9b:'+b.k+'"><b>'+b.n+'</b><small>'+(b.sub&&!p.sub?'Uzmanlık · Sv 30':sp+' puan')+'</small><i style="width:'+Math.round(sp/Math.max(1,tot)*100)+'%"></i>'+(av?'<em></em>':'')+'</button>';
    }
    h+='</div><div class="t9main warrior-main"><div class="warrior-board"><div class="warrior-boardhead"><b>'+B.n+'</b><span>'+B.d+'</span></div>';
    if(B.sub&&!p.sub)h+='<div class="t9cq">'+classQuestHTML()+'</div>';
    let sel=CTALN[G.t9n];if(!sel||sel.b!==B.k)sel=B.nodes.find(n=>t9Can(p,n)==='ok')||B.nodes[0];G.t9n=sel.id;
    h+=graphMarkup(p,B,sel)+'</div><div class="t9side warrior-detail">'+t9Detail(p,sel,B)+'<div class="t9sum"><h5>Yatırımların</h5>'+brs.filter(b=>talSpent(p,b.k)).map(b=>'<div><span style="color:'+b.c+'">'+b.n+'</span><b>'+talSpent(p,b.k)+'</b></div>').join('')+'<p class="mt">Toplam '+talPts(p)+' puan · '+(talPts(p)-free)+' harcandı</p></div></div></div></div>';
    return h;
  };
})();
