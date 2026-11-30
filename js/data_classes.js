'use strict';
/* ================= Sınıflar, alt sınıflar, yetenekler ================= */
const CLS={
 warrior:{name:'Savaşçı',res:'Öfke',col:'#c0503f',primary:'str',base:{str:10,agi:5,int:3,vit:10},hp:150,mp:55,atk:10,spd:9,style:'melee',arm:'heavy',wpn:['sword','axe','mace'],off:'shield',
  desc:'Ön safta dövüşen zırhlı kılıç ustası. Ağır darbeler, sersemletme ve takım güçlendirmeleri.',limit:{n:'Kahraman Darbesi',tgt:'all',pow:3.6,el:'holy',anim:'melee'}},
 mage:{name:'Büyücü',res:'Mana',col:'#4f7fe0',primary:'int',base:{str:3,agi:5,int:12,vit:6},hp:105,mp:110,atk:9,spd:10,style:'cast',arm:'cloth',wpn:['wand'],off:'orb',
  desc:'Elementleri yöneten büyücü. Alan hasarı, zayıflık avı ve düşman kontrolü.',limit:{n:'Elementlerin Fırtınası',tgt:'all',pow:1.6,hits:3,el:'rand',anim:'cast'}},
 ranger:{name:'Okçu',res:'Odak',col:'#4fa85a',primary:'agi',base:{str:4,agi:12,int:4,vit:7},hp:120,mp:75,atk:9,spd:13,style:'shoot',arm:'light',wpn:['bow'],off:'quiver',
  desc:'Hızlı ve ölümcül avcı. Kritik vuruşlar, zehir, körlük ve ok yağmurları.',limit:{n:'Yıldız Yağmuru',tgt:'all',pow:3.3,el:'holy',anim:'shoot'}},
 rogue:{name:'Suikastçı',res:'Enerji',col:'#8a5ad0',primary:'agi',base:{str:5,agi:12,int:3,vit:7},hp:112,mp:70,atk:10,spd:15,style:'melee',arm:'dark',wpn:['dagger'],off:'kama',
  desc:'Gölgelerden vuran hançer ustası. Çok vuruşlu kombolar, zehir ve kaçınma.',limit:{n:'Bin Bıçak',tgt:'all',pow:1.0,hits:5,rand:1,el:'dark',anim:'melee'}},
 cleric:{name:'Rahip',res:'İnanç',col:'#e8d070',primary:'int',base:{str:5,agi:4,int:11,vit:9},hp:130,mp:100,atk:11,spd:9,style:'cast',arm:'holy',wpn:['scepter'],off:'shield',
  desc:'Işığın hizmetkârı. Takımı iyileştirir, diriltir ve kutsal hasarla ölümsüzleri yakar.',limit:{n:'Cennetin Kapısı',tgt:'allies',heal:2.5,cure:1,anim:'cast'}},
 lancer:{name:'Mızrakçı',res:'Kararlılık',col:'#d08a3a',primary:'str',base:{str:11,agi:7,int:3,vit:9},hp:140,mp:60,atk:10,spd:11,style:'thrust',arm:'heavy',wpn:['spear'],off:'shield',
  desc:'Uzun mızrağıyla saflar delen savaşçı. Delici darbeler, hücumlar ve savunma kırma.',limit:{n:'Ejder Hücumu',tgt:'all',pow:3.4,el:'fire',anim:'thrust'}},
 druid:{name:'Druid',res:'Doğa',col:'#6ab04a',primary:'int',base:{str:5,agi:6,int:11,vit:8},hp:125,mp:100,atk:11,spd:10,style:'cast',arm:'nature',wpn:['staff'],off:'totem',
  desc:'Doğanın sesi. Toprak ve fırtına büyüleri, yenilenme ve düşmanı sarmalayan kökler.',limit:{n:'Dünya Ağacının Öfkesi',tgt:'all',pow:3.0,el:'earth',anim:'cast'}},
 monk:{name:'Keşiş',res:'Ki',col:'#e09a50',primary:'agi',base:{str:8,agi:11,int:3,vit:8},hp:125,mp:65,atk:10,spd:14,style:'melee',arm:'monk',wpn:['fist'],off:'beads',
  desc:'Bedenini silaha çeviren dövüşçü. Hızlı yumruk zincirleri, sersemletme ve iç enerji.',limit:{n:'Yüz Yumruk',tgt:'one',pow:.6,hits:8,anim:'melee'}}
};
const mpRef=(cls,L)=>{if(cls==='warrior')return 100;const C=CLS[cls],ig=C.primary==='int'?2:1;return C.mp+(C.base.int+(L-1)*ig)*3.5+(L-1)*4};
// yetenek: [id, ad, seviye, mana oranı, hedef, seçenekler, açıklama]
const SKX={};
const S=(id,n,lv,cost,tgt,o)=>Object.assign({id,n,lv,cost,tgt,el:'phys',pow:0},o||{});
function defSk(cls,list,group){for(const [id,n,lv,c,tgt,o,d] of list){const sk=Object.assign({id,n,lv,cost:Math.max(3,Math.round(c*mpRef(cls,lv))),tgt,el:'phys',pow:0,d,cls,group:group||'base'},o||{});sk._eldoriaOriginal=JSON.parse(JSON.stringify(sk));SKX[id]=sk}}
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
const SK={};for(const id in SKX){const s=SKX[id];(SK[s.cls]=SK[s.cls]||[]).push(s)}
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
for(const c in SK)SK[c].length=0;for(const id in SKX){const s=SKX[id];(SK[s.cls]=SK[s.cls]||[]).push(s)}for(const c in SK)SK[c].sort((a,b)=>a.lv-b.lv);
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
/* ---- Yoldaşlar ---- */
const ALLY={
 fenra:{n:'Fenra Solveig',role:'Şifacı',por:'humans_mage-white+female.webp',style:'cast',hp:100,mp:120,atk:8,spd:10,
  look:{sex:'f',skin:'light',hair:'long',hc:'blonde',eyes:'blue',vis:['c_robe_white','f_shoes_brown','h_hood_brown','m_loop_gold']},
  sk:[S('f1','Kutsal Işık',1,6,'one',{pow:1.8,el:'holy',d:'Kutsal hasar.'}),S('f2','Şifa',1,8,'ally',{heal:1.9,d:'Bir dostu iyileştirir.'}),
      S('f3','Diriliş',6,22,'dead',{revive:.5,d:'Düşen dostu diriltir.'}),S('f4','Bereket',12,16,'allies',{buff:[['regen',4]],cure:1,d:'Yenilenme ve arınma.'}),
      S('f5','Kutsal Nova',30,34,'all',{pow:2.0,el:'holy',d:'Tüm düşmanlara kutsal patlama.'}),S('f6','Mucize',55,60,'allies',{heal:2.2,cure:1,d:'Takımı büyük ölçüde iyileştirir.'})]},
 brug:{n:'Sir Brug Ironwall',role:'Kalkan',por:'humans_royal-guard.webp',style:'melee',hp:170,mp:60,atk:10,spd:7,
  look:{sex:'m',skin:'amber',hair:'plain',hc:'black',eyes:'brown',vis:['c_plate_steel','l_plate_steel','f_plate_steel','h_greathelm_steel','g_steel','w_mace','s_crusader']},
  sk:[S('b1','Kalkan Darbesi',1,6,'one',{pow:1.6,st:[['stun',.4,1]],d:'Sersemletme şansı.'}),S('b2','Kışkırtma',1,8,'self',{buff:[['taunt',3],['defup',3]],d:'Düşmanları üstüne çeker.'}),
      S('b3','Sarsıcı Vuruş',8,14,'all',{pow:1.2,el:'earth',d:'Toprak dalgası.'}),S('b4','Savunma Duvarı',14,16,'allies',{buff:[['defup',3]],d:'Takıma savunma.'}),
      S('b5','Ezici Darbe',26,24,'one',{pow:3.0,d:'Ağır darbe.'}),S('b6','Son Savunma',50,40,'allies',{buff:[['shield',3],['defup',3]],d:'Takımı korur.'})]},
 zeph:{n:'Zeph Shadowstep',role:'Suikastçı',por:'humans_thief.webp',style:'melee',hp:95,mp:75,atk:10,spd:17,
  look:{sex:'m',skin:'olive',hair:'messy1',hc:'black',eyes:'gray',vis:['c_leather_black','l_pants_black','f_boots_black','h_hood_black','g_black','w_arming_steel']},
  sk:[S('z1','Sırt Bıçaklama',1,6,'one',{pow:2.1,critB:40,d:'Yüksek kritik.'}),S('z2','Zehir Bıçağı',4,8,'one',{pow:1.3,st:[['poison',.9,4]],d:'Zehirler.'}),
      S('z3','Gölge Adımı',9,14,'one',{pow:2.2,el:'dark',d:'Karanlık hasar.'}),S('z4','Hançer Yağmuru',16,20,'all',{pow:1.3,hits:2,d:'Her düşmana 2 hançer.'}),
      S('z5','Kaçınma',24,12,'self',{buff:[['evade',3]],d:'Saldırılardan sıyrılır.'}),S('z6','Ölüm Öpücüğü',48,40,'one',{pow:4.0,critB:50,el:'dark',d:'Suikast.'})]},
 lyra:{n:'Lyrael Silverbough',role:'Keskin Nişancı',por:'elves_ranger+female.webp',style:'shoot',hp:105,mp:80,atk:10,spd:15,
  look:{sex:'f',skin:'light',hair:'ponytail',hc:'platinum',eyes:'green',vis:['c_leather_forest','l_pants_forest','f_boots_forest','h_feather_forest','b_great_gold']},
  sk:[S('y1','Odaklı Atış',1,6,'one',{pow:2.0,critB:20,d:'İsabetli ok.'}),S('y2','Doğanın Gazabı',1,12,'all',{pow:1.3,el:'earth',d:'Sarmaşık okları.'}),
      S('y3','Rüzgâr Hızı',10,12,'allies',{buff:[['haste',3]],d:'Takımı hızlandırır.'}),S('y4','Ay Oku',20,22,'one',{pow:2.8,el:'holy',d:'Kutsal ok.'}),
      S('y5','Yağmur Okları',36,34,'all',{pow:1.4,hits:3,rand:1,el:'wind',d:'Rüzgâr okları.'})]},
 torvald:{n:'Torvald Rimeaxe',role:'Barbar',por:'dwarves_ulfserker.webp',style:'melee',hp:160,mp:60,atk:12,spd:9,
  look:{sex:'m',skin:'bronze',hair:'long',hc:'redhead',eyes:'blue',vis:['c_leather_maroon','l_pants_brown','f_boots_brown','h_horned_steel','g_brown','w_waraxe']},
  sk:[S('t1','Balta Savurma',1,6,'one',{pow:2.0,d:'Ağır balta.'}),S('t2','Öfke',1,10,'self',{buff:[['atkup',4]],d:'Gücünü artırır.'}),
      S('t3','Girdap',12,18,'all',{pow:1.4,st:[['bleed',.4,3]],d:'Etrafına balta savurur.'}),S('t4','Buz Kıran',24,22,'one',{pow:2.8,el:'ice',st:[['freeze',.3,1]],d:'Dondurucu darbe.'}),
      S('t5','Çılgın Saldırı',44,36,'one',{pow:1.2,hits:4,d:'4 kez vurur.'})]},
 seraphine:{n:'Seraphine Dawnheart',role:'Paladin',por:'humans_mage-light+female.webp',style:'melee',hp:150,mp:90,atk:11,spd:11,
  look:{sex:'f',skin:'light',hair:'bob',hc:'blonde',eyes:'blue',vis:['c_plate_silver','l_plate_silver','f_plate_silver','g_silver','h_crown_gold','w_glow_blue','cape_white']},
  sk:[S('s1','Kutsal Kılıç',1,8,'one',{pow:2.0,el:'holy',d:'Kutsal kesik.'}),S('s2','Işık Kalkanı',1,14,'allies',{buff:[['shield',3]],d:'Takıma kalkan.'}),
      S('s3','Şifalı El',10,14,'ally',{heal:1.8,cure:1,d:'İyileştirir ve arındırır.'}),S('s4','Yargı',22,28,'all',{pow:1.8,el:'holy',st:[['stun',.25,1]],d:'Kutsal yargı.'}),
      S('s5','Melek İnişi',45,50,'dead',{revive:1,d:'Düşen dostu tam canla diriltir.'})]},
 kael:{n:'Kael Emberlord',role:'Ateş Büyücüsü',por:'humans_mage-red.webp',style:'cast',hp:100,mp:120,atk:11,spd:11,
  look:{sex:'m',skin:'brown',hair:'spiked',hc:'black',eyes:'brown',vis:['c_shirt_maroon','l_pants_maroon','f_boots_maroon','h_wizard_maroon','m_crystal_red','cape_maroon']},
  sk:[S('k1','Alev Oku',1,6,'one',{pow:2.1,el:'fire',st:[['burn',.4,3]],d:'Ateş.'}),S('k2','Alev Duvarı',1,14,'all',{pow:1.4,el:'fire',d:'Tüm düşmanlar.'}),
      S('k3','Cehennem Ateşi',14,26,'one',{pow:3.2,el:'fire',st:[['burn',.8,3]],d:'Yakıcı alev.'}),S('k4','Volkan',30,40,'all',{pow:2.3,el:'fire',st:[['burn',.5,3]],d:'Patlayan volkan.'}),
      S('k5','Anka Ruhu',50,50,'allies',{heal:1.4,buff:[['atkup',3]],d:'Takımı iyileştirir ve güçlendirir.'})]},
 morrigan:{n:'Morrigan Nightshade',role:'Nekromans',por:'humans_necromancer+female.webp',style:'cast',hp:110,mp:130,atk:12,spd:12,
  look:{sex:'f',skin:'light',hair:'long',hc:'black',eyes:'gray',vis:['c_robe_black','f_boots_black','h_hood_black','m_crystal_purple','cape_black']},
  sk:[S('n1','Ruh Oku',1,8,'one',{pow:2.2,el:'dark',drain:1,d:'Can çalar.'}),S('n2','Lanet',1,12,'all',{pow:.9,el:'dark',st:[['atkdn',.7,3],['defdn',.5,3]],d:'Düşmanları zayıflatır.'}),
      S('n3','Ölüleri Kaldır',10,26,'dead',{revive:.7,d:'Düşen dostu diriltir.'}),S('n4','Ruh Fırtınası',24,40,'all',{pow:2.4,el:'dark',drain:1,d:'Karanlık fırtına.'}),
      S('n5','Ölüm Hükmü',44,55,'one',{pow:5.0,el:'dark',d:'Yıkıcı karanlık.'})]}
};
/* ---- Ruhlar (çağırma) ---- */
const SUMMON={
 eagle:{n:'Fırtına Kartalı',el:'thun',pow:3.2,st:[['stun',.5,1]],mon:{b:'bat',hf:'sepia(1) saturate(3) hue-rotate(10deg) brightness(1.3)',sc:3,fly:1},d:'Tüm düşmanlara şimşek, sersemletir.',c:'#ffe24a'},
 guardian:{n:'Kutsal Muhafız',el:'holy',heal:1,mon:{L:{sex:'m',skin:'light',hair:'long',hc:'blonde',eyes:'blue',vis:['c_plate_gold','l_plate_gold','sh_plate_gold','h_greathelm_gold','w_glow_blue','s_crusader','wg_feather_white']},sc:1.3,style:'slash'},d:'Takımı tamamen iyileştirir ve diriltir.',c:'#fff2b0'},
 efreet:{n:'Kızıl Efreet',el:'fire',pow:3.5,st:[['burn',.8,3]],mon:{b:'ghost',hf:'sepia(1) saturate(5) hue-rotate(-20deg) brightness(1.2)',sc:2.2,fly:1},d:'Tüm düşmanlara ateş, yakar.',c:'#ff7a3a'},
 golem:{n:'Kadim Orman Devi',el:'earth',pow:3.6,st:[['slow',.7,3]],mon:{b:'golem',hf:'hue-rotate(60deg) saturate(1.5)',sc:1.6},d:'Toprak hasarı, yavaşlatır.',c:'#c09858'},
 fairy:{n:'Buzul Perisi',el:'ice',pow:3.4,st:[['freeze',.6,1]],mon:{b:'ghost',hf:'hue-rotate(140deg) brightness(1.4)',sc:2.2,fly:1},d:'Tüm düşmanlara buz, dondurur.',c:'#7fd8ff'},
 leviathan:{n:'Leviathan',el:'wind',pow:3.9,st:[['blind',.6,3]],mon:{b:'worm',hf:'hue-rotate(150deg) saturate(1.5)',sc:2.4},d:'Dev dalga, kör eder.',c:'#9cf0c4'},
 shadowdragon:{n:'Gölge Ejderi',el:'dark',pow:4.4,st:[['atkdn',.8,3]],mon:{b:'dragon',hf:'hue-rotate(230deg) brightness(.6) saturate(1.5)',sc:1},d:'Karanlık nefes, düşmanları zayıflatır.',c:'#b070ff'},
 phoenix:{n:'Anka Kuşu',el:'fire',pow:4.8,heal2:.5,mon:{b:'dragon',hf:'hue-rotate(30deg) saturate(1.8) brightness(1.3)',sc:1},d:'Düşmanları yakar, takımı %50 iyileştirir.',c:'#ffb040'}
};
const HAIRS=['plain','messy1','long','ponytail','spiked','bob'];
const HAIRN={plain:'Düz',messy1:'Dağınık',long:'Uzun',ponytail:'At Kuyruğu',spiked:'Dikenli',bob:'Kısa Kesim'};
const HAIRC=['darkbrown','blonde','black','redhead','platinum'];
const HAIRCN={darkbrown:'Kahverengi',blonde:'Sarı',black:'Siyah',redhead:'Kızıl',platinum:'Platin'};
const SKINS=['light','amber','olive','bronze','brown','black'];
const EYES=['blue','brown','green','gray'];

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
for(const c in CLS)if(!SK[c])SK[c]=[];for(const c in SK)SK[c].length=0;for(const id in SKX){const s=SKX[id];(SK[s.cls]=SK[s.cls]||[]).push(s)}for(const c in SK)SK[c].sort((a,b)=>a.lv-b.lv);


// ==== Savaşçı yeniden tasarımı: Öfke ekonomisi ve kombolu yetenek seti ====
Object.assign(CLS.warrior,{
 desc:'Öfke biriktirerek savaşan ön saf ustası. Düşman savunmasını parçalar, kanama açar ve açığı bitirici darbelerle değerlendirir.',
 limit:{n:'Savaş Alanının Hükmü',tgt:'all',pow:2.8,st:[['bleed',.8,3]],anim:'melee'}
});
const WARRIOR_REWORK={
w1:{n:'Kalkan Kıran',lv:1,cost:16,tgt:'one',pow:1,pierce:.2,st:[['defdn',.65,2]],d:'Savunmayı çatlatır; sonraki fiziksel darbeleri güçlendirir.'},
w2:{n:'Yarma',lv:4,cost:18,tgt:'one',pow:1,st:[['bleed',.65,3]],d:'Kanama açar; sonraki komboların kapısını açar.'},
w3:{n:'Savaş Narası',lv:8,cost:22,tgt:'allies',buff:[['atkup',3]],d:'Takımın saldırısını kısa süre artırır.'},
w4:{n:'Karşı Duruş',lv:11,cost:14,tgt:'self',buff:[['defup',3],['shield',2]],d:'Savunmaya geçer; darbelerden Öfke kazanma fırsatı yaratır.'},
w5:{n:'Omuz Darbesi',lv:15,cost:20,tgt:'one',pow:1.2,bonus:['defdn',1.4],st:[['stun',.22,1]],d:'Savunması kırılmış hedefi sarsar.'},
w6:{n:'Öfke Topla',lv:18,cost:0,tgt:'self',mpgain:.28,buff:[['atkup',2]],d:'Bir turunu harcayarak Öfke toplar.'},
w7:{n:'Kalkan Savuruşu',lv:22,cost:28,tgt:'all',pow:.72,st:[['defdn',.3,2]],d:'Birden fazla düşmanın savunmasını zayıflatır.'},
w8:{n:'Parçala',lv:26,cost:30,tgt:'one',pow:1.65,bonus:['defdn',1.45],st:[['bleed',.4,3]],d:'Savunması kırılmış hedefi parçalar ve kanatır.'},
w9:{n:'Sarsıcı Darbe',lv:30,cost:32,tgt:'one',pow:1.5,bonus:['defdn',1.3],st:[['stun',.28,1]],d:'Açılmış savunmaya ağır darbe indirir.'},
w10:{n:'Kanlı Kasırga',lv:34,cost:36,tgt:'all',pow:.78,st:[['bleed',.5,3]],d:'Tüm düşmanları biçerek kanatır.'},
w11:{n:'Kılıç Fırtınası',lv:38,cost:38,tgt:'one',pow:.52,hits:4,bonus:['bleed',1.2],d:'Kanayan hedefe dört hızlı kesik indirir.'},
w12:{n:'İnfaz',lv:42,cost:48,tgt:'one',pow:2.15,exec:.3,bonus:['bleed',1.3],d:'Canı azalmış veya kanayan hedefe bitirici saldırı.'},
w13:{n:'Savaş Tanrısı',lv:46,cost:46,tgt:'self',buff:[['atkup',3],['critup',3],['haste',2]],d:'Saldırı, kritik ve hızını yükselten savaş transı.'},
w14:{n:'Kıyamet Darbesi',lv:50,cost:58,tgt:'one',pow:2.8,det:['bleed',.38],d:'Kanamayı tüketip ağır hasara dönüştürür.'},
w15:{n:'Çifte Savuruş',lv:54,cost:30,tgt:'one',pow:.62,hits:3,bonus:['bleed',1.15],d:'Kanayan hedefe üç vuruşluk seri kombo.'},
w16:{n:'Kırık Zırh',lv:58,cost:34,tgt:'one',pow:1.1,pierce:.5,st:[['defdn',.8,3]],d:'Zırhı deler ve savunma açığı oluşturur.'},
w17:{n:'Savaş Alanı Sarsıntısı',lv:62,cost:44,tgt:'all',pow:1.05,el:'earth',st:[['slow',.55,2]],d:'Tüm düşmanları sarsar ve yavaşlatır.'},
w18:{n:'Kan Borcu',lv:66,cost:36,tgt:'one',pow:1.25,drain:1,bonus:['bleed',1.45],d:'Kanayan hedeften can çalar.'},
w19:{n:'Demir İrade',lv:70,cost:28,tgt:'self',buff:[['defup',4],['regen',3]],cure:1,d:'Zayıflatıcı etkileri siler, savunma ve yenilenme sağlar.'},
w20:{n:'Kızıl Hücum',lv:74,cost:42,tgt:'one',pow:2,st:[['bleed',.75,3]],d:'Güçlü bir yara açan hücum.'},
w21:{n:'Kasap Dansı',lv:78,cost:48,tgt:'all',pow:.68,hits:2,bonus:['bleed',1.2],d:'Kanayan düşmanlara iki aşamalı alan kombosu.'},
w22:{n:'Kıran Darbe',lv:82,cost:52,tgt:'one',pow:2.45,pierce:.35,bonus:['defdn',1.4],d:'Savunması kırılmış hedefi ezen darbe.'},
w23:{n:'Kana Susamışlık',lv:86,cost:40,tgt:'self',buff:[['atkup',3],['regen',3]],d:'Saldırı gücünü ve savaş içi yenilenmeni artırır.'},
w24:{n:'Yüz Parça',lv:90,cost:56,tgt:'one',pow:.42,hits:6,bonus:['bleed',1.25],d:'Kanayan hedefe altı vuruşluk kombo.'},
w25:{n:'Son Kale',lv:93,cost:42,tgt:'allies',buff:[['shield',3],['defup',3],['regen',2]],d:'Takımın etrafında koruyucu savunma hattı kurar.'},
w26:{n:'Ölüm Fermanı',lv:96,cost:62,tgt:'one',pow:2.65,exec:.35,bonus:['bleed',1.5],d:'Canı az ve kanayan hedeflere infaz.'},
w27:{n:'Kızıl Fırtına',lv:98,cost:68,tgt:'all',pow:1.35,hits:2,st:[['bleed',.65,3]],d:'Tüm düşmanlara iki aşamalı kanlı kasırga.'},
w28:{n:'Savaşın Son Sözü',lv:100,cost:78,tgt:'one',pow:3.15,det:['bleed',.55],exec:.25,d:'Kanamayı patlatan nihai bitirici.'}
}
for(const [id,patch] of Object.entries(WARRIOR_REWORK))Object.assign(SKX[id],patch,{cls:'warrior',group:'base'});

