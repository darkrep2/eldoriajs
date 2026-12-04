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
const mpRef=(cls,L)=>{const C=CLS[cls],ig=C.primary==='int'?2:1;return C.mp+(C.base.int+(L-1)*ig)*3.5+(L-1)*4};
const S=(id,n,lv,cost,tgt,o)=>Object.assign({id,n,lv,cost,tgt,el:'phys',pow:0},o||{});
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
/* ---- Yıldız Sunağı: yoldaş çağırma (gacha) ---- */
const GSTAR={3:{n:'3★',c:'#4f9cf5',rm:.7,w:70},4:{n:'4★',c:'#b86cff',rm:.8,w:25},5:{n:'5★',c:'#ff9a2e',rm:.92,w:4.5},6:{n:'6★',c:'#ff4d6d',rm:1.05,w:.5}};
const GEL={fire:['Alev','#ff7a3a','burn'],ice:['Buz','#7fd8ff','freeze'],thun:['Yıldırım','#ffe24a','stun'],earth:['Toprak','#c8a060','defdn'],wind:['Rüzgar','#9cf0c4','blind'],holy:['Kutsal','#fff0a0',null],dark:['Karanlık','#b070ff','poison'],phys:['Fiziksel','#d0d0d0','bleed']};
const GROLE={
 healer:{n:'Şifacı',style:'cast',hp:100,mp:125,atk:8,spd:10},
 tank:{n:'Kalkan',style:'melee',hp:170,mp:60,atk:9,spd:7},
 rogue:{n:'Suikastçı',style:'melee',hp:92,mp:75,atk:11,spd:17},
 archer:{n:'Nişancı',style:'shoot',hp:100,mp:80,atk:10.5,spd:15},
 caster:{n:'Elementalist',style:'cast',hp:88,mp:130,atk:11.5,spd:11},
 bard:{n:'Ozan',style:'cast',hp:98,mp:115,atk:8.5,spd:13},
 berserk:{n:'Barbar',style:'melee',hp:140,mp:55,atk:11.5,spd:10},
 necro:{n:'Nekromant',style:'cast',hp:92,mp:125,atk:10.5,spd:10},
 paladin:{n:'Paladin',style:'melee',hp:150,mp:85,atk:9.5,spd:9},
 lancer:{n:'Mızrak Ustası',style:'melee',hp:125,mp:70,atk:10.5,spd:12}
};
function gSkills(id,role,el,r){
 const pm={3:.82,4:.9,5:1,6:1.1}[r],P=x=>+(x*pm).toFixed(2),E=GEL[el],st=E[2],en=E[0],k=(i,n,lv,c,t,o)=>S(id+'_'+i,n,lv,c,t,o);
 const stS=(ch,d)=>st?{st:[[st,ch,d||(st==='freeze'||st==='stun'?1:3)]]}:{};
 const L=[];
 if(role==='healer')L.push(k(1,en+' Işığı',1,6,'one',Object.assign({pow:P(1.7),el},stS(.25))),k(2,'Şifa Dokunuşu',1,8,'ally',{heal:P(1.9),d:'Bir dostu iyileştirir.'}),k(3,'Bereket Çemberi',10,16,'allies',{buff:[['regen',4]],cure:1,d:'Yenilenme ve arınma.'}),k(4,'Diriliş',22,22,'dead',{revive:.5,d:'Düşen dostu diriltir.'}),k(5,'Mucize Yağmuru',45,55,'allies',{heal:P(2.1),cure:1,d:'Takımı iyileştirir.'}));
 if(role==='tank')L.push(k(1,en+' Kalkan Darbesi',1,6,'one',{pow:P(1.6),el,st:[['stun',.35,1]]}),k(2,'Meydan Okuma',1,8,'self',{buff:[['taunt',3],['defup',3]],d:'Düşmanları üstüne çeker.'}),k(3,'Demir Sur',12,16,'allies',{buff:[['defup',3]],d:'Takıma savunma.'}),k(4,'Yer Sarsıntısı',24,22,'all',Object.assign({pow:P(1.3),el},stS(.3))),k(5,'Ebedi Siper',45,40,'allies',{buff:[['shield',3],['defup',3]],d:'Takımı korur.'}));
 if(role==='rogue')L.push(k(1,'Sinsi Bıçak',1,6,'one',{pow:P(2.0),critB:35}),k(2,en+' Hançeri',1,8,'one',Object.assign({pow:P(1.4),el},stS(.8))),k(3,'Gölge Dansı',12,12,'self',{buff:[['evade',3],['haste',3]],d:'Kaçınma ve hız.'}),k(4,'Hançer Fırtınası',24,20,'all',{pow:P(1.2),hits:2,el}),k(5,'Ölüm İmzası',45,40,'one',{pow:P(4),critB:50,el}));
 if(role==='archer')L.push(k(1,'Delici Ok',1,6,'one',{pow:P(1.9),pierce:.3}),k(2,en+' Oku',1,8,'one',Object.assign({pow:P(1.6),el},stS(.4))),k(3,'Ok Yağmuru',12,16,'all',{pow:P(1.2),el}),k(4,'Avcı İşareti',24,12,'one',{pow:P(1),st:[['defdn',1,3]],d:'Savunmayı kırar.'}),k(5,'Yıldız Düşüşü',45,42,'all',{pow:P(2.2),el,hits:2}));
 if(role==='caster')L.push(k(1,en+' Mermisi',1,6,'one',Object.assign({pow:P(2),el},stS(.3))),k(2,en+' Dalgası',1,12,'all',Object.assign({pow:P(1.25),el},stS(.2))),k(3,'Mana Kalkanı',12,12,'self',{buff:[['shield',3]],d:'Kendini korur.'}),k(4,en+' Mızrağı',24,22,'one',Object.assign({pow:P(3),el},stS(.5))),k(5,en+' Kıyameti',45,55,'all',Object.assign({pow:P(2.5),el},stS(.4))));
 if(role==='bard')L.push(k(1,'Keskin Nota',1,6,'one',{pow:P(1.6),el}),k(2,'Savaş Marşı',1,12,'allies',{buff:[['atkup',3]],d:'Takıma saldırı.'}),k(3,'Ninni',10,14,'one',{pow:P(.6),st:[['sleep',.7,2]],d:'Uyutur.'}),k(4,'Rüzgar Şarkısı',22,16,'allies',{buff:[['haste',3]],d:'Takıma hız.'}),k(5,'Kahramanlık Destanı',45,45,'allies',{buff:[['atkup',3],['defup',3],['regen',3]],d:'Büyük takım güçlendirmesi.'}));
 if(role==='berserk')L.push(k(1,'Yarıcı Darbe',1,6,'one',{pow:P(2.1),el}),k(2,'Kana Susamış',1,10,'self',{buff:[['atkup',3]],d:'Saldırı artışı.'}),k(3,'Kasırga',12,16,'all',{pow:P(1.35),el,st:[['bleed',.4,3]]}),k(4,'Can Emici',24,18,'one',{pow:P(2.2),drain:1,d:'Hasarın bir kısmını emer.'}),k(5,'Öfke Patlaması',45,40,'all',{pow:P(2.4),el}));
 if(role==='necro')L.push(k(1,'Ruh Emme',1,6,'one',{pow:P(1.7),el:'dark',drain:1}),k(2,'Veba Bulutu',1,12,'all',{pow:P(.9),el:'dark',st:[['poison',.8,4]]}),k(3,'Lanet',10,12,'one',{pow:P(.8),st:[['defdn',1,3],['atkdn',.7,3]],d:'Zayıflatır.'}),k(4,en+' Kemik Mızrağı',24,22,'one',Object.assign({pow:P(2.9),el},stS(.4))),k(5,'Ölüm Hasadı',45,55,'all',{pow:P(2.3),el:'dark',drain:1}));
 if(role==='paladin')L.push(k(1,'Kutsal Kılıç',1,6,'one',{pow:P(1.8),el:'holy'}),k(2,'İlahi Koruma',1,10,'ally',{buff:[['shield',3]],heal:P(1),d:'Kalkan ve şifa.'}),k(3,en+' Çekici',12,16,'one',Object.assign({pow:P(2.4),el},stS(.4))),k(4,'Işık Halkası',24,20,'all',{pow:P(1.4),el:'holy'}),k(5,'Melek İnişi',45,50,'allies',{heal:P(1.6),buff:[['defup',3]],cure:1,d:'Takımı iyileştirip korur.'}));
 if(role==='lancer')L.push(k(1,'Saplama',1,6,'one',{pow:P(1.9),pierce:.25}),k(2,en+' Mızrak Ucu',1,8,'one',Object.assign({pow:P(1.6),el},stS(.4))),k(3,'Süpürme',12,14,'all',{pow:P(1.25),st:[['bleed',.4,3]]}),k(4,'Ejder Sıçrayışı',24,22,'one',{pow:P(3),el}),k(5,'Gök Delen',45,45,'all',{pow:P(2.3),el,hits:2}));
 return L.map(s=>{if(!s.d)s.d=(s.tgt==='all'?'Alan hasarı · ':'Tek hedef · ')+GEL[s.el||'phys'][0].toLowerCase()+' hasarı.';return s});
}
const GPAL={
 healer:[['c_robe_white','f_shoes_brown','m_loop_gold'],['c_robe_blue','f_shoes_brown','h_hood_brown','m_gnarled_medium'],['c_robe_teal','f_shoes_brown','m_loop_gold','cape_white']],
 tank:[['c_plate_steel','l_plate_steel','f_plate_steel','h_greathelm_steel','g_steel','w_mace','s_crusader'],['c_plate_silver','l_plate_silver','f_plate_silver','g_silver','w_mace','s_spartan','cape_navy'],['c_legion_gold','l_plate_gold','f_plate_gold','h_horned_gold','s_spartan','w_mace']],
 rogue:[['c_leather_black','l_pants_black','f_boots_black','h_hood_black','g_black','w_arming_steel'],['c_leather_maroon','l_pants_black','f_boots_black','w_arming_iron','cape_black'],['c_leather_forest','l_pants_forest','f_boots_forest','h_hood_forest','w_arming_steel']],
 archer:[['c_leather_forest','l_pants_forest','f_boots_forest','h_feather_forest','b_great_gold'],['c_leather_brown','l_pants_brown','f_boots_brown','h_feather_maroon','b_normal_medium'],['c_shirt_navy','l_pants_navy','f_boots_brown','h_feather_blue','b_great_gold','cape_navy']],
 caster:[['c_shirt_maroon','l_pants_maroon','f_boots_maroon','h_wizard_maroon','m_crystal_red','cape_maroon'],['c_robe_purple','h_wizard_purple','f_shoes_black','m_crystal_purple'],['c_robe_blue','f_shoes_brown','m_gnarled_medium','cape_navy']],
 bard:[['c_tabard_yellow','l_pants_brown','f_shoes_brown','h_feather_maroon','cape_yellow'],['c_shirt_forest','l_pants_brown','f_boots_brown','h_feather_forest'],['c_tabard_white','l_pants_navy','f_boots_black','h_feather_blue','cape_navy']],
 berserk:[['c_leather_maroon','l_pants_brown','f_boots_brown','h_horned_steel','g_brown','w_waraxe'],['c_leather_brown','l_pants_black','f_boots_black','w_waraxe','cape_maroon'],['c_chain','l_pants_gray','f_boots_black','h_horned_steel','w_waraxe']],
 necro:[['c_robe_black','f_boots_black','h_hood_black','m_crystal_purple','cape_black'],['c_robe_purple','f_shoes_black','h_hood_black','m_gnarled_medium'],['c_robe_black','f_boots_black','m_crystal_red','cape_maroon']],
 paladin:[['c_plate_silver','l_plate_silver','f_plate_silver','g_silver','h_crown_gold','w_glow_blue','cape_white'],['c_plate_steel','l_plate_steel','f_plate_steel','g_steel','w_arming_steel','s_crusader','cape_white'],['c_legion_gold','l_plate_gold','f_plate_gold','w_glow_blue','cape_yellow']],
 lancer:[['c_chain','l_pants_gray','f_boots_black','sp_spear_iron','cape_navy'],['c_legion_gold','l_plate_gold','f_plate_gold','h_horned_gold','sp_dragon_red'],['c_plate_steel','l_plate_steel','f_plate_steel','h_greathelm_steel','sp_spear_iron']]
};
const GSKIN=['light','amber','olive','bronze','brown'],GHC=['blonde','black','redhead','platinum'],GEYE=['blue','brown','gray','green'];
/* isim, ünvan, cinsiyet, rol, element, yıldız */
const GLIST=[
 ['Bram Oakhart','Köy Muhafızı','m','tank','earth',3],['Lisette Fernwhistle','Gezgin Şifacı','f','healer','holy',3],['Corvin Ashby','Kiralık Kılıç','m','berserk','phys',3],['Nella Quickfinger','Yankesici','f','rogue','dark',3],
 ['Tobin Marsh','Bataklık Avcısı','m','archer','earth',3],['Edda Flintspark','Çırak Büyücü','f','caster','fire',3],['Pip Larkspur','Yolcu Ozan','m','bard','wind',3],['Grethe Ironside','Kale Nöbetçisi','f','lancer','phys',3],
 ['Osgar Brine','Liman Kabadayısı','m','berserk','ice',3],['Ilsa Moorgrave','Mezarcı','f','necro','dark',3],['Wendel Brightmoor','Yemin Eden','m','paladin','holy',3],['Mira Frostfen','Buz Çırağı','f','caster','ice',3],
 ['Dagny Stormhill','Tepe Okçusu','f','archer','wind',3],['Hollis Graywater','Nehir Bekçisi','m','tank','ice',3],['Rosalind Vale','Çiçek Rahibesi','f','healer','earth',3],['Kip Emberly','Kıvılcım Hırsızı','m','rogue','fire',3],
 ['Aldren Stormcaller','Fırtına Bilgesi','m','caster','thun',4],['Isolde Ravenmere','Kuzgun Cadısı','f','necro','dark',4],['Thorne Blackbriar','Diken Korucusu','m','archer','earth',4],['Kaida Swiftwind','Rüzgar Dansçısı','f','rogue','wind',4],
 ['Gorm Anvilbreaker','Örs Kıran','m','berserk','fire',4],['Elowen Dawnpetal','Şafak Şifacısı','f','healer','holy',4],['Varek Ironjaw','Demir Çene','m','tank','phys',4],['Sorcha Flamebright','Alev Şarkıcısı','f','bard','fire',4],
 ['Ludo Gearwhistle','Yıldırım Mucidi','m','lancer','thun',4],['Yrsa Coldheart','Buzul Kalkanı','f','paladin','ice',4],['Caspian Tidebinder','Gelgit Bağlayıcı','m','caster','ice',4],['Nimue Thornveil','Diken Peçeli','f','rogue','dark',4],
 ['Brannoc Wolfsbane','Kurt Kıran','m','lancer','phys',4],['Talia Sunspear','Güneş Mızrağı','f','lancer','holy',4],['Ronan Duskbell','Alacakaranlık Ozanı','m','bard','dark',4],['Freya Hearthglow','Ocak Bekçisi','f','tank','fire',4],
 ['Aurelia Lightbringer','Işık Getiren','f','paladin','holy',5],['Draven Nightfall','Gecenin Bıçağı','m','rogue','dark',5],['Sylvara Moonwhisper','Ay Fısıltısı','f','archer','wind',5],['Ignar Pyrelord','Kızıl Efendi','m','caster','fire',5],
 ['Brynja Frostborn','Buzdoğan','f','berserk','ice',5],['Malakai Bonecrown','Kemik Taç','m','necro','dark',5],['Seraphel Windsong','Rüzgar Şarkısı','f','bard','wind',5],['Torvin Stoneheart','Dağ Yüreği','m','tank','earth',5],
 ['Lysandra Stormveil','Fırtına Peçesi','f','caster','thun',5],['Garrick Dragonlance','Ejder Mızrağı','m','lancer','fire',5],['Elara Starbloom','Yıldız Çiçeği','f','healer','holy',5],['Kael Thundermaw','Gök Gürültüsü','m','berserk','thun',5],
 ['Valerius Dawnbreaker','Şafağı Kıran Kral','m','paladin','holy',6],['Morgana Voidheart','Boşluk Kraliçesi','f','necro','dark',6],['Azura Tempest','Fırtına Tanrıçası','f','caster','thun',6],['Fenrir Bloodfang','Kan Dişli Kurt Lord','m','berserk','phys',6],
 ['Celestine Everlight','Sonsuz Işık','f','healer','holy',6],['Ryuken Skyrender','Gökyüzü Yaran','m','lancer','wind',6]
];
const GPOOL={3:[],4:[],5:[],6:[]};
GLIST.forEach(([n,t,sex,role,el,r],i)=>{const id='g'+i,R=GROLE[role],pal=GPAL[role][i%3].slice();
 if(r>=5&&!pal.some(v=>v.startsWith('cape')))pal.push(r>=6?'cape_white':'cape_maroon');
 const look={sex,skin:GSKIN[(i*7)%5],hair:HAIRS[(i*5+(sex==='f'?2:0))%HAIRS.length],hc:GHC[(i*3)%4],eyes:GEYE[i%4],vis:pal};
 if(sex==='f'&&look.hair==='spiked')look.hair='long';
 ALLY[id]={n,title:t,role:R.n,rk:role,el,rar:r,rm:GSTAR[r].rm,gacha:1,style:R.style,hp:R.hp,mp:R.mp,atk:R.atk,spd:R.spd,look,sk:gSkills(id,role,el,r)};
 GPOOL[r].push(id)});
const GLVL=10,GPITY=90,GMAXASC=5;
const gPrice=p=>Math.round(2500+p.lvl*p.lvl*12);
const ascCost=(id,a,p)=>({cp:a+1,gold:Math.round((a+1)*(150+p.lvl*40)*(ALLY[id].rar-2))});
function gRoll(p,guar4){p.gpity=(p.gpity||0)+1;let r;
 if(p.gpity>=GPITY)r=Math.random()<.12?6:5;else{const x=Math.random()*100;r=x<.5?6:x<5?5:x<30?4:3}
 if(guar4&&r<4)r=4;if(r>=5)p.gpity=0;return pick(GPOOL[r])}
function gGain(p,id){const a=p.allies[id];
 if(!a){const s=allyStats(id,p.lvl);p.allies[id]={hp:s.maxHp,mp:s.maxMp,asc:0,cp:0};return 'new'}
 if((a.asc||0)>=GMAXASC){const c=ALLY[id].rar-2;addMat('Yıldız Kristali',c);return 'max'}
 a.cp=(a.cp||0)+1;return 'dup'}
function gachaPull(n,useGold){const p=G.p,M=p.mats;
 if(useGold){const c=gPrice(p)*n;if(p.gold<c){toast('Yeterli altının yok');return}p.gold-=c}
 else{const c=n>=10?10:n;if((M['Yıldız Kristali']||0)<c){toast(c+' Yıldız Kristali gerekli');return}M['Yıldız Kristali']-=c}
 const res=[];for(let i=0;i<n;i++){const id=gRoll(p,n>=10&&i===n-1&&!res.some(x=>ALLY[x.id].rar>=4));res.push({id,k:gGain(p,id)})}
 G.lastPull=res;G.teamTab='pull';const best=Math.max(...res.map(x=>ALLY[x.id].rar));
 sfx(best>=5?'fanfare-short':'magic-holy-1',.7);if(best>=5){const b=res.find(x=>ALLY[x.id].rar===best);banner(GSTAR[best].n+' '+ALLY[b.id].n,ALLY[b.id].title);feed('<b style="color:'+GSTAR[best].c+'">'+GSTAR[best].n+' çağırma:</b> '+ALLY[b.id].n,1)}
 p.gpulls=(p.gpulls||0)+n;checkAch();refreshUI();saveGame()}
function gAscend(id){const p=G.p,a=p.allies[id];if(!a)return;const asc=a.asc||0;if(asc>=GMAXASC)return;const c=ascCost(id,asc,p);
 if((a.cp||0)<c.cp){toast(c.cp+' kopya gerekli');return}if(p.gold<c.gold){toast('Yeterli altının yok');return}
 a.cp-=c.cp;p.gold-=c.gold;a.asc=asc+1;const s=allyStats(id,p.lvl);a.hp=s.maxHp;a.mp=s.maxMp;sfx('magic-holy-1',.7);toast(ALLY[id].n+' yükseldi! ✦'+a.asc,true);checkAch();refreshUI();saveGame()}
function starsHTML(id,a){const A=ALLY[id],r=A.rar||4,asc=(a&&a.asc)||0;let h='<span class="gst" style="color:'+GSTAR[r].c+'">'+'★'.repeat(r)+'</span>';if(asc)h+='<span class="gasc">'+'✦'.repeat(asc)+'</span>';return h}
function pullHTML(){const p=G.p,kr=p.mats['Yıldız Kristali']||0,gp=gPrice(p);if(p.lvl<GLVL)return '<div class="galtar"><div class="ghead"><div><h4>Yıldız Sunağı — Mühürlü</h4><p class="mt">Sunağın mührü <b>Sv '+GLVL+'</b>\'te çözülür. O zamana kadar kendi gücünle ve hikâye yoldaşlarınla ilerle.</p></div><div class="gcur">'+icoHTML('mat_orb',26)+' <b>'+kr+'</b> Yıldız Kristali</div></div></div>';
 let h='<div class="galtar"><div class="ghead"><div><h4>Yıldız Sunağı</h4><p class="mt">Eldoria\'nın dört bir yanından kahramanları çağır. Aynı kahraman tekrar gelirse kopyası birikir ve onu <b>yükseltebilirsin</b> (✦ en fazla 5).</p></div>'+
  '<div class="gcur">'+icoHTML('mat_orb',26)+' <b>'+kr+'</b> Yıldız Kristali</div></div>'+
  '<div class="grates">'+[3,4,5,6].map(r=>'<span style="color:'+GSTAR[r].c+'">'+GSTAR[r].n+' %'+GSTAR[r].w+'</span>').join(' · ')+' · 5★ garantisine <b>'+(GPITY-(p.gpity||0))+'</b> çağırma · 10\'lu çağırmada en az bir 4★</div>'+
  '<div class="gbtns"><button class="btn" data-act="gpull:1"'+(kr<1?' disabled':'')+'>Tek Çağır<br><small>1 kristal</small></button><button class="btn gold" data-act="gpull:10"'+(kr<10?' disabled':'')+'>10\'lu Çağır<br><small>10 kristal</small></button><button class="btn" data-act="gpull:g"'+(p.gold<gp?' disabled':'')+'>Altınla Çağır<br><small>'+fmtN(gp)+' altın</small></button></div>';
 if(G.lastPull){h+='<div class="gres">';G.lastPull.forEach((x,i)=>{const A=ALLY[x.id];h+='<div class="gcard r'+A.rar+'" style="--gc:'+GSTAR[A.rar].c+';animation-delay:'+(i*.09)+'s"><canvas class="tface" width="64" height="64" data-ally="'+x.id+'"></canvas><b style="color:'+GSTAR[A.rar].c+'">'+'★'.repeat(A.rar)+'</b><span>'+A.n+'</span><small>'+A.role+' · '+GEL[A.el][0]+'</small><i class="'+x.k+'">'+(x.k==='new'?'YENİ!':x.k==='max'?'+kristal':'+1 kopya')+'</i></div>'});h+='</div>'}
 h+='<p class="mt">Kristal kaynakları: bossları ilk kez yenmek, dünya bossları, nadir yaratıklar (bazen), zor başarımlar, her 10 seviye ve çok nadiren ödül sözleşmeleri. Kristaller nadirdir — dikkatli harca.</p></div>';return h}
function gGrant(n,why){const p=G.p;if(!p||!n)return;addMat('Yıldız Kristali',n);feed('<span style="color:#9ad8ff">+'+n+' Yıldız Kristali</span>'+(why?' · '+why:''))}
/* ================= Oyuncu ================= */
REF.def=L=>25+9*L;
function gearSum(p){const s={atk:0,def:0,hp:0,mp:0,str:0,agi:0,int:0,vit:0,crit:0,critd:0,spd:0,life:0,eva:0,regen:0,xp:0,gold:0};for(const k in p.eq){const it=p.eq[k];if(it){const st=itemStats(it);for(const a in st)s[a]=(s[a]||0)+st[a]}}return s}
function recalc(p){
 const C=CLS[p.cls],g=gearSum(p);p.g=g;
 const E={str:p.base.str+g.str,agi:p.base.agi+g.agi,int:p.base.int+g.int,vit:p.base.vit+g.vit};p.E=E;
 p.atk=Math.round(C.atk+E[C.primary]*1.5+(C.primary!=='str'?E.str*.4:0)+(C.primary!=='int'?E.int*.3:0)+p.lvl*2+g.atk);
 p.maxHp=Math.round(C.hp+E.vit*8+(p.lvl-1)*15+g.hp);
 p.maxMp=Math.round(C.mp+E.int*3.5+(p.lvl-1)*4+g.mp);
 p.def=Math.round(4+g.def+E.agi*.3+E.vit*.4+E.str*.2+p.lvl*1.2);
 p.crit=Math.min(75,5+E.agi*.25+g.crit);p.critd=50+g.critd;
 p.spd=C.spd+E.agi*.25+g.spd;p.life=Math.min(25,g.life);p.eva=Math.min(35,g.eva);p.regen=g.regen;p.xpB=g.xp;p.goldB=g.gold;
 if(p.buff){const b=p.buff;if(b.k==='atk')p.atk=Math.round(p.atk*(1+b.v));else if(b.k==='def')p.def=Math.round(p.def*(1+b.v));else if(b.k==='xp')p.xpB+=b.v*100;else if(b.k==='gold')p.goldB+=b.v*100}
 const pv={};for(const id of Object.keys(p.ps||{})){const s=PSX[id];if(!s||s.lv>p.lvl)continue;for(const k in s.fx){if(k==='el'){pv.el=pv.el||{};for(const e in s.fx.el)pv.el[e]=(pv.el[e]||0)+s.fx.el[e]}else pv[k]=(pv[k]||0)+s.fx[k]}}if(typeof talPv==='function')talPv(p,pv);p.pv=pv;
 if(pv.atkP)p.atk=Math.round(p.atk*(1+pv.atkP));if(pv.defP)p.def=Math.round(p.def*(1+pv.defP));if(pv.hpP)p.maxHp=Math.round(p.maxHp*(1+pv.hpP));if(pv.mpP)p.maxMp=Math.round(p.maxMp*(1+pv.mpP));
 if(pv.crit)p.crit+=pv.crit;if(pv.critd)p.critd+=pv.critd;if(pv.spd)p.spd+=pv.spd;if(pv.eva)p.eva+=pv.eva;if(pv.life)p.life+=pv.life;
 for(const k in SETS){const n=setCount(p,k);if(n>=2)applyBonus(p,SETS[k].b2);if(n>=4)applyBonus(p,SETS[k].b4)}
 const SB=p.sub&&SUB[p.sub];if(SB){const P=SB.pas,aw=p.awk?1.5:1;if(P.atk)p.atk=Math.round(p.atk*(1+P.atk*aw));if(P.def)p.def=Math.round(p.def*(1+P.def*aw));if(P.hp)p.maxHp=Math.round(p.maxHp*(1+P.hp*aw));if(P.mp)p.maxMp=Math.round(p.maxMp*(1+P.mp*aw));
  if(P.crit)p.crit+=P.crit*aw;if(P.critd)p.critd+=P.critd*aw;if(P.life)p.life+=P.life*aw;if(P.eva)p.eva+=P.eva*aw;if(P.spd)p.spd+=P.spd*aw}
 p.attEl=p.eq.weapon&&p.eq.weapon.el||'phys';
 p.eres={};for(const k in p.eq){const it=p.eq[k];if(it&&it.el&&k!=='weapon')p.eres[it.el]=(p.eres[it.el]||0)+1}
 if(p.hp>p.maxHp)p.hp=p.maxHp;if(p.mp>p.maxMp)p.mp=p.maxMp;
 p.lookDirty=true;
}
function allyStats(id,L){const A=ALLY[id],aa=G.p&&G.p.allies&&G.p.allies[id],m=(A.rm||1)*(1+((aa&&aa.asc)||0)*.07);return{maxHp:Math.round(A.hp/120*REF.hp(L)*1.05*m),maxMp:Math.round(A.mp*(1+L*.035)),atk:Math.round(A.atk/10*REF.atk(L)*m),def:Math.round(REF.def(L)*.9*m),spd:A.spd+L*.25,crit:8,critd:50}}
function allySlots(p){return p.lvl>=55?3:p.lvl>=30?2:1}
function newPlayer(cls,name,look){
 const C=CLS[cls];
 const p={v:4,cls,name,look,lvl:1,xp:0,gold:50,base:{...C.base},pts:0,eq:{},bag:[],pot:{hp:5,mp:3,cure:2,rev:1,elixir:0},q:{},qdone:[],zone:0,x:0,y:0,hp:1,mp:1,
  allies:{},team:[],summons:[],bes:{},opened:[],visited:[0],bossK:{},mats:{},rareK:{},wbK:{},limit:0,kills:0,battles:0,play:0,
  face:2,walk:0,dest:null,target:null,pend:null,stuck:0,safeT:0,sk:{},load:[],ps:{},psl:[],sub:null,awk:false,cq:null,ach:{},rep:{},daily:null};
 const first=SK[cls].filter(s=>s.lv<=1);for(const s of first){p.sk[s.id]=1;p.load.push(s.id)}
 p.eq.weapon=genItem(1,0,'weapon',cls);p.eq.chest=genItem(1,0,'chest',cls);p.eq.legs=genItem(1,0,'legs',cls);
 recalc(p);p.hp=p.maxHp;p.mp=p.maxMp;return p;
}
const SAVEKEY=s=>'eldoria_v4_s'+s;
const SAVEF=['v','_nm53','cls','name','look','lvl','xp','gold','base','pts','eq','bag','pot','q','qdone','zone','x','y','hp','mp','allies','team','summons','bes','opened','visited','bossK','limit','kills','battles','play','mats','rareK','wbK','sk','load','ps','psl','sub','awk','cq','ach','rep','buff','fog','bounty','btyN','gpity','gpulls','recent','puz','fbK','towerBest','dgCD','dgClr','dgN','clock','prof','tal','daily','invN','reacN','dailyN','skm','shards','vistas','fishN','fishLeg','mount','mounts','rcp'];
function serialize(p){const o={};SAVEF.forEach(k=>o[k]=p[k]);o.ts=Date.now();return o}
function loadSave(s){try{const t=localStorage.getItem(SAVEKEY(s));if(!t)return null;const o=JSON.parse(t);if(!o||!CLS[o.cls]||o.v!==4)return null;for(const k of ['mats','rareK','wbK','sk','ach','rep','ps'])o[k]=o[k]||{};o.load=o.load||[];o.psl=o.psl||[];return o}catch(e){return null}}
function restorePlayer(o){const p=newPlayer(o.cls,o.name,o.look);for(const k of SAVEF)if(o[k]!==undefined)p[k]=o[k];p.pot=Object.assign({hp:0,mp:0,cure:0,rev:0,elixir:0},o.pot);legUpgradeOld(p);recalc(p);p.hp=cl(o.hp||1,1,p.maxHp);p.mp=cl(o.mp||0,0,p.maxMp);return p}
function saveGame(){try{if(!G.p||G.scene==='title'||G.scene==='boot'||G.testFast)return;localStorage.setItem(SAVEKEY(G.slot),JSON.stringify(serialize(G.p)))}catch(e){console.warn(e)}}
/* ---- Düşman ölçekleme ---- */
function foeStats(d,L,elite){
 const eDef=d.def*REF.def(L)*.55,early=Math.min(1,(L+3)/20);
 const hp=(.75+.25*early)*d.hp*(d.boss?(L<12?3.5:4.3)*(1+L/150):4.4*(1+L/60))*REF.atk(L)*dmgFactor(eDef,L)*(elite?2.2:1)*(d.rare?1.8:1)*(d.fb?5:1);
 const atk=(.5+.5*early)*(d.atk||1)*.075*(d.boss?1:1+L/220)*REF.hp(L)/dmgFactor(REF.def(L),L)*(elite?1.3:1)*(d.rare?1.15:1)*(d.fb?1.6:1)*(d.boss?(d.acts>1?.8:1.02):1);
 return{maxHp:Math.round(hp),atk:Math.round(atk),def:Math.round(eDef),spd:(d.spd||10)+L*.25};
}
function xpFor(d,L,elite,pl){let x=(d.xp||1)*need(L)/36*(elite?2.5:1)*(d.rare?6:1)*(d.fb?9:1)*(d.boss?2:1);const diff=pl-L;if(diff>5)x*=Math.max(.1,1-(diff-5)*.15);return Math.max(1,Math.round(x))}
function goldFor(d,L,elite){return Math.round((d.g||1)*(2+L*1.3)*(elite?3:1)*(d.rare?8:1)*(d.fb?14:1)*(d.boss?9:1)*(d.evt?4:1)*rnd(.8,1.25))}
function addXp(n){
 const p=G.p;if(p.lvl>=MAXLV)return 0;p.xp+=Math.round(n*(1+(p.xpB||0)/100));let ups=0;
 while(p.lvl<MAXLV&&p.xp>=need(p.lvl)){p.xp-=need(p.lvl);p.lvl++;ups++;for(const k in p.base)p.base[k]++;p.base[CLS[p.cls].primary]++;p.pts+=3;recalc(p);p.hp=p.maxHp;p.mp=p.maxMp;
  for(const id in p.allies){const s=allyStats(id,p.lvl);Object.assign(p.allies[id],{hp:s.maxHp,mp:s.maxMp})}if(p.lvl%10===0&&typeof gGrant==='function')gGrant(1,'Seviye '+p.lvl)}
 if(p.lvl>=MAXLV)p.xp=0;
 if(ups&&G.scene==='play'){banner('SEVİYE '+p.lvl,'3 nitelik puanı kazandın');sfx('fanfare-short');levelFx()}
 return ups;
}
function giveItem(it){const p=G.p;if(p.bag.length<bagMax(p)){p.bag.push(it);return true}p.gold+=sellPrice(it);toast('Çanta dolu: '+it.name+' satıldı (+'+sellPrice(it)+')');return false}
/* ================= Başlık ekranı / karakter yaratma ================= */
const CC={cls:'warrior',sex:'m',skin:'light',hair:'messy1',hc:'darkbrown',eyes:'blue',slot:0};
let CCPREV=null;
const TITLE_ACTS={
 cccls:v=>{CC.cls=v;ccRefresh()},ccsex:v=>{CC.sex=v;ccRefresh()},ccskin:v=>{CC.skin=v;ccRefresh()},cchair:v=>{CC.hair=v;ccRefresh()},cchc:v=>{CC.hc=v;ccRefresh()},cceyes:v=>{CC.eyes=v;ccRefresh()},
 ccslot:v=>{CC.slot=+v;renderSlots()},
 start:()=>{const o=loadSave(CC.slot);if(o&&!$('pStart')._confirm){$('pStart')._confirm=1;toast('Bu kayıt yuvası dolu. Üzerine yazmak için tekrar "Maceraya Başla"ya bas.');return}$('pStart')._confirm=0;startGame(null)},
 load:v=>{CC.slot=+v;startGame(+v)},
 del:v=>{if($('slots')._del!==v){$('slots')._del=v;toast('Silmek için tekrar "Sil"e bas');return}try{localStorage.removeItem(SAVEKEY(+v))}catch(e){}$('slots')._del=null;renderSlots()},
 newgame:()=>{$('titleMain').hidden=true;$('creator').hidden=false;ccRefresh()},
 back:()=>{$('titleMain').hidden=false;$('creator').hidden=true}
};
function toTitle(){
 G.scene='title';G.bt=null;G.p=null;closeAll();setBattleUI(false);MAPUI.forEach(id=>$(id).hidden=true);$('pStart').classList.add('open');$('titleMain').hidden=false;$('creator').hidden=true;renderSlots();music('main_menu');
}
async function startGame(slot){
 let p;
 if(slot!=null){const o=loadSave(slot);if(!o){toast('Kayıt bulunamadı');return}p=restorePlayer(o);G.slot=slot}
 else{p=newPlayer(CC.cls,(($('pName')&&$('pName').value)||CC.name||'').trim().slice(0,16)||'Kahraman',ccLookObj());recalc(p);G.slot=CC.slot}
 G.p=p;G.won=p.qdone.includes('q'+(ZONES.length-1)+'_m6');G.wonShown=G.won;G.scene='loading';G.selItem=null;G.bt=null;G.trans=null;G.mouse.hold=false;
 closeAll();$('pStart').classList.remove('open');$('pVic').classList.remove('open');$('pDead').classList.remove('open');setBattleUI(false);MAPUI.forEach(id=>$(id).hidden=false);
 buildBar();
 await enterZone(cl(p.zone,0,ZONES.length-1),slot!=null?p.x:null,slot!=null?p.y:null);
 G.scene='play';
 if(slot==null){setTimeout(()=>{if(G.scene==='play')toast(ZONES[0].name+"'ye hoş geldin, "+esc(G.p.name)+'.')},800);setTimeout(()=>{if(G.scene==='play')toast(ZONES[0].npcs[0].n+' seni bekliyor.')},3800)}
}
/* =====================================================================
   Eldoria v5.8 — açılış ekranı: 5 kahraman yuvası, piksel tema, otomatik kayıt
   (main.js'den SONRA yüklenir; oradaki fonksiyonları burada değiştiririz)
   ===================================================================== */
const HSLOTS=5;
const TSPR=[];
            // yuva önizleme sprite'ları
function slotMeta(s){const o=loadSave(s);if(!o)return null;return o}
function agoTxt(ts){if(!ts)return '';const d=(Date.now()-ts)/1000;if(d<90)return 'az önce';if(d<3600)return Math.round(d/60)+' dk önce';if(d<86400)return Math.round(d/3600)+' saat önce';return Math.round(d/86400)+' gün önce'}
function playTxt(sec){sec=sec||0;const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60);return h?h+' sa '+m+' dk':m+' dk'}
function firstEmpty(){for(let s=0;s<HSLOTS;s++)if(!loadSave(s))return s;return -1}
function lastPlayed(){let b=-1,bt=0;for(let s=0;s<HSLOTS;s++){const o=loadSave(s);if(o&&(o.ts||0)>=bt){bt=o.ts||0;b=s}}return b}
function renderSlots(){
 if(CC.slot==null||CC.slot>=HSLOTS)CC.slot=0;
 let h='';
 for(let s=0;s<HSLOTS;s++){const o=slotMeta(s),sel=CC.slot===s;
  if(o){const C=CLS[o.cls],SB=o.sub&&SUB[o.sub];
   h+='<div class="hcard'+(sel?' sel':'')+'" data-act="ccslot:'+s+'" style="--cc:'+C.col+'">'+
    '<div class="hstage"><canvas class="hprev" data-slot="'+s+'" width="96" height="112"></canvas></div>'+
    '<div class="hinfo"><b class="hn">'+esc(o.name)+'</b><span class="hcl" style="color:'+C.col+'">'+C.name+(SB?' · '+SB.n:'')+'</span>'+
    '<span class="hl">Seviye <b>'+o.lvl+'</b></span><small>'+esc((ZONES[o.zone]||ZONES[0]).name)+'</small><small class="mt">'+playTxt(o.play)+' · '+agoTxt(o.ts)+'</small></div>'+
    '<button class="hdel" data-act="del:'+s+'" data-tx="Kahramanı sil">✕</button></div>'}
  else h+='<div class="hcard empty'+(sel?' sel':'')+'" data-act="ccslot:'+s+'"><div class="hstage"><span class="hplus"></span></div><div class="hinfo"><b class="hn">Boş Yuva</b><small class="mt">Yeni bir kahraman yarat</small></div></div>'}
 $('slots').innerHTML=h;
 const o=slotMeta(CC.slot);
 let act=$('tacts');if(!act){act=document.createElement('div');act.id='tacts';$('slots').after(act)}
 act.innerHTML=o?'<button class="btn gold big" data-act="load:'+CC.slot+'">Oyna — '+esc(o.name)+'</button>':'<button class="btn gold big" data-act="newgame">Yeni Kahraman Yarat</button>';
 // önizlemeler
 for(let s=0;s<HSLOTS;s++){const o2=slotMeta(s);TSPR[s]=null;if(!o2)continue;
  try{const L=heroLook({cls:o2.cls,look:o2.look,eq:o2.eq||{},sub:o2.sub});preloadLook(L).then(()=>{TSPR[s]=charSprite(L)})}catch(e){}}
}
// başlangıç seçimi: son oynanan
{const _tt=toTitle;toTitle=function(){try{saveGame()}catch(e){}try{$('toasts').innerHTML='';document.querySelectorAll('.ntr').forEach(e=>e.remove())}catch(e){}const lp=lastPlayed();CC.slot=lp>=0?lp:0;_tt.apply(this,arguments)}}
Object.assign(TITLE_ACTS,{
 ccslot:v=>{const s=+v;if(CC.slot===s&&!loadSave(s)){TITLE_ACTS.newgame();return}CC.slot=s;renderSlots()},
 load:v=>{CC.slot=+v;startGame(+v)},
 del:v=>{const s=+v,o=loadSave(s);if(!o)return;if($('slots')._del!==s){$('slots')._del=s;toast(o.name+' silinecek — onaylamak için ✕\'e tekrar bas');return}
  try{localStorage.removeItem(SAVEKEY(s))}catch(e){}$('slots')._del=null;toast(o.name+' silindi');renderSlots()},
 newgame:()=>{if(loadSave(CC.slot)){const e=firstEmpty();if(e<0){toast('Tüm yuvalar dolu. Önce bir kahramanı sil.');return}CC.slot=e}
  $('titleMain').hidden=true;$('creator').hidden=false;const t=$('ccTitle');if(t)t.textContent='Yeni Kahraman · Yuva '+(CC.slot+1);ccRefresh()},
 start:()=>{if(loadSave(CC.slot)){const e=firstEmpty();if(e<0){toast('Tüm yuvalar dolu.');return}CC.slot=e}startGame(null)},
 back:()=>{$('titleMain').hidden=false;$('creator').hidden=true;renderSlots()}
});
// yaratma ekranına başlık
{const cr=$('creator');if(cr&&!$('ccTitle')){const h=document.createElement('h2');h.id='ccTitle';h.textContent='Yeni Kahraman';cr.prepend(h)}}
// önizleme animasyonu
setInterval(()=>{if(G.scene!=='title'||$('titleMain').hidden)return;document.querySelectorAll('canvas.hprev').forEach(cv=>{const s=+cv.dataset.slot,sp=TSPR[s];const c=cv.getContext('2d');c.clearRect(0,0,cv.width,cv.height);c.imageSmoothingEnabled=false;
 c.fillStyle='#07090f';c.fillRect(18,98,60,8);c.fillStyle='#232b42';c.fillRect(20,95,56,5);c.fillStyle='#3c486a';c.fillRect(20,95,56,1);
 if(!sp)return;const sel=CC.slot===s;try{drawChar(c,sp,'walk',2,sel?Math.floor(G.t*8)%8+1:0,48,98,1.5,{})}catch(e){}})},90);
/* ---- açılış arka planı: gece ormanı, yıldızlar, ateş böcekleri ---- */
let TITLEBG2=null;
const TFLY=[];
function drawTitleBg(c){
 const ok=['assets/w/terrain.png','assets/w/props.png'].every(u=>img(u)&&img(u).complete&&img(u).naturalWidth);
 if(!TITLEBG2&&ok){const b=mk(VW,VH),g=b.getContext('2d');g.imageSmoothingEnabled=false;const T=THM.forest,R=mulb(11);paintTerrain(g,T,0,0,VW,VH,2,91);
  const L=[];for(let i=0;i<40;i++){const y=R()<.5?R()*VH*.42:VH*.72+R()*VH*.4;L.push([T.trees[Math.floor(R()*T.trees.length)],R()*VW,y])}L.sort((a,b)=>a[2]-b[2]);for(const t of L)drawProp(g,t[0],t[1],t[2],2);
  g.fillStyle='rgba(8,12,30,.62)';g.fillRect(0,0,VW,VH);TITLEBG2=b}
 if(!TITLEBG2){c.fillStyle='#0b0e18';c.fillRect(0,0,VW,VH);return}
 c.drawImage(TITLEBG2,0,0);
 // ortada ateş ışığı
 const fl=.85+Math.sin(G.t*7)*.05+Math.sin(G.t*13)*.03,gl=c.createRadialGradient(VW/2,VH*.62,20,VW/2,VH*.62,VW*.55*fl);gl.addColorStop(0,'rgba(255,170,80,.16)');gl.addColorStop(.5,'rgba(255,120,40,.05)');gl.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gl;c.fillRect(0,0,VW,VH);
 // kenar karartma
 const v=c.createRadialGradient(VW/2,VH/2,VH*.3,VW/2,VH/2,VW*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(4,6,14,.75)');c.fillStyle=v;c.fillRect(0,0,VW,VH);
 // ateş böcekleri
 while(TFLY.length<38)TFLY.push({x:Math.random()*VW,y:Math.random()*VH,a:Math.random()*TAU,s:6+Math.random()*14,p:Math.random()*TAU});
 for(const f of TFLY){f.a+=(Math.random()-.5)*.2;f.x+=Math.cos(f.a)*f.s/60;f.y+=Math.sin(f.a)*f.s/60-.05;if(f.x<0)f.x=VW;if(f.x>VW)f.x=0;if(f.y<0)f.y=VH;if(f.y>VH)f.y=0;
  const k=.5+Math.sin(G.t*2+f.p)*.5;c.fillStyle='rgba(255,230,140,'+(.25+k*.6)+')';c.fillRect(Math.round(f.x),Math.round(f.y),2,2);if(k>.8){c.fillStyle='rgba(255,230,140,.18)';c.fillRect(Math.round(f.x)-2,Math.round(f.y)-2,6,6)}}
}
/* =====================================================================
   v6.0: KAHRAMAN ATÖLYESİ — serbest renkler (oyunda boyama), 16 saç modeli,
   7 sakal, yüz ayrıntıları, elf kulağı, el ile döndürülen önizleme, animasyonlar
   ===================================================================== */
/* ---- 1) çalışma anında boyama: taban sayfa gri tona çekilir, renkle çarpılır ---- */
function hexOk(h){return typeof h==='string'&&/^#[0-9a-f]{6}$/i.test(h)}
function tintVid(base,hex,br){if(!MAN.lpc[base]||!hexOk(hex))return base;const key='tint~'+base+'~'+hex.slice(1).toLowerCase()+'~'+br;if(MAN.lpc[key])return key;
 MAN.lpc[key]=Object.assign({},MAN.lpc[base],{f:key+'.png'});const cv=document.createElement('canvas');cv.complete=false;cv.naturalWidth=0;
 const p=loadImg(LPCSHEET(base)).then(im=>{const w=im.naturalWidth,h=im.naturalHeight;cv.width=w;cv.height=h;const c=cv.getContext('2d');
  if(br==='c'){c.drawImage(im,0,0);c.globalCompositeOperation='color';c.fillStyle=hex;c.fillRect(0,0,w,h)}else{c.filter='grayscale(1) brightness('+br+')';c.drawImage(im,0,0);c.filter='none';c.globalCompositeOperation='multiply';c.fillStyle=hex;c.fillRect(0,0,w,h)}
  c.globalCompositeOperation='destination-in';c.drawImage(im,0,0);cv.complete=true;cv.naturalWidth=w;for(const k in CHARC)if(CHARC[k].vids.includes(key))CHARC[k].cache={};return cv});
 IMG['assets/lpc/'+key+'.png']={im:cv,p};return key}
const ORIGH=['plain','messy1','long','ponytail','spiked','bob'],ORIGC=['darkbrown','blonde','black','redhead','platinum'];
const HCHEX={darkbrown:'#5f1f04',blonde:'#e0a43a',black:'#26292e',redhead:'#a02420',platinum:'#d8c896',auburn:'#924e1a',gray:'#8c8f98',white:'#ececf0',blue:'#36508c',green:'#346a3c',purple:'#6e3aa0',pink:'#cc5a8a'};
const SKINHEX={light:'#f1c6a0',amber:'#e0a56a',olive:'#c49a6c',bronze:'#a5714a',brown:'#7a4a2e',black:'#4a2c1e'};
const hexOf=(v,d)=>hexOk(v)?v:(HCHEX[v]||SKINHEX[v]||d||'#888888');
/* ---- 2) görünüm katmanları ---- */
{const _lv0=lookVids;lookVids=function(L){if(L.head)return _lv0(L);
 const v=[],sk=L.skin||'light',sx=L.sex==='f'?'headf_':'headm_';
 if(hexOk(sk)){v.push(tintVid('body_light',sk,1.08),tintVid(sx+'light',sk,1.08))}else v.push('body_'+sk,sx+sk);
 v.push(hexOk(L.eyes)?tintVid('eyes_gray',L.eyes,'c'):'eyes_'+(L.eyes||'brown'));
 const F=L.face||{};if(F.scar)v.push('face_scar');if(F.freckles)v.push('face_freckles');if(F.paint)v.push(tintVid('face_paint_platinum',hexOf(F.pc,'#b02828'),1.05));if(F.patch)v.push('face_patch');
 if(L.ears==='elf')v.push(sk==='light'?'ear_elf_light':tintVid('ear_elf_light',hexOf(sk),1.08));
 if(L.sex==='m'&&L.beard&&L.beard!=='none')v.push(tintVid('beard_'+L.beard+'_platinum',hexOf(L.bc||L.hc,'#5f1f04'),1.12));
 if(!L.hideHair&&L.hair&&L.hair!=='bald'){if(ORIGH.includes(L.hair)&&ORIGC.includes(L.hc))v.push('hair_'+L.hair+'_'+L.hc);else v.push(tintVid('hair_'+L.hair+'_platinum',hexOf(L.hc,'#5f1f04'),1.12))}
 for(const x of (L.vis||[]))if(x)v.push(x);
 return v.filter(x=>MAN.lpc[x])}}
const DYEB=[[/^c_shirt_/,'c_shirt_gray',1.75],[/^c_tabard_/,'c_tabard_white',1],[/^c_robe_/,'c_robe_white',1],[/^c_leather_/,'c_leather_brown',2.3],[/^h_hood_/,'h_hood_gray',1.75],
 [/^sh_mantal_/,'sh_mantal_gray',1.75],[/^l_pants_/,'l_pants_gray',1.75],[/^f_boots_/,'f_boots_brown',2.3],[/^f_shoes_/,'f_shoes_brown',2.3]];
const DYEOLD={brown:'#7a4a28',black:'#2a2a30',gray:'#7a7e88',white:'#e8e8ee',maroon:'#6e1e26',red:'#b8302a',forest:'#2e6a34',teal:'#2a8a8a',navy:'#22305e',blue:'#3a5ab8',purple:'#6a3a9a',yellow:'#d8b030',lavender:'#a890d8',orange:'#d87a2a'};
const dyeHex=d=>!d||d==='orig'||d==='none'?null:hexOk(d)?d:DYEOLD[d]||null;
function dyeVid2(v,hex){if(!hex)return v;for(const [re,base,br] of DYEB)if(re.test(v))return tintVid(base,hex,br);return v}
/* ---- 3) seçenek verileri ---- */
const HSTY=[['plain','Düz'],['messy1','Dağınık'],['long','Uzun'],['ponytail','At Kuyruğu'],['spiked','Dikenli'],['bob','Kısa Kesim'],['buzz','Kazıma'],['mohawk','Mohikan'],
 ['bun','Tıraşlı Topuz'],['topknot','Tepe Topuzu'],['sidecut','Yan Tıraş'],['longmessy','Uzun Dağınık'],['wildlong','Asi Yele'],['ponymessy','Dağınık Kuyruk'],['puffy','Kabarık'],['bald','Kel']];
HAIRS.length=0;
HSTY.forEach(h=>HAIRS.push(h[0]));
HSTY.forEach(h=>HAIRN[h[0]]=h[1]);
const BRD=[['none','Yok'],['mustache','Bıyık'],['goatee','Keçi Sakal'],['sideburns','Favori'],['short','Kısa Sakal'],['full','Gür Sakal'],['long','Bilge Sakalı']];
const PAL_HAIR=['#1a1a1e','#26292e','#3b2a20','#5f1f04','#6b3a1c','#924e1a','#a02420','#c2461e','#d87a2a','#e0a43a','#e8c860','#d8c896','#f0e6c0','#ececf0','#b8bcc6','#8c8f98','#5c606a',
 '#36508c','#4a8ad8','#2a8a8a','#346a3c','#6aa83a','#6e3aa0','#a05ad0','#cc5a8a','#e88ab0','#8a1a3a'];
const PAL_EYE=['#3a7ad8','#5a3a22','#3a8a4a','#8a96a8','#2aa0a0','#9ac0e8','#d8a030','#c02a2a','#8a3ac8','#e05aa0','#1a1a22','#e8e8f0'];
const EYEHEX={blue:'#3a7ad8',brown:'#5a3a22',green:'#3a8a4a',gray:'#8a96a8'};
const PAL_SKIN=['#f6d6b8','#f1c6a0','#e0a56a','#c49a6c','#a5714a','#7a4a2e','#4a2c1e','#8ab08a','#6a9a6a','#8aa0c8','#a890c8','#c8c8d0','#9a6a5a','#d8a8a8'];
const PAL_CLOTH=['#e8e8ee','#b8bcc6','#7a7e88','#3c3f48','#1e1e24','#5a3a22','#7a4a28','#a87850','#d8c090','#d8b030','#d87a2a','#b8302a','#6e1e26','#8a1a3a','#cc5a8a',
 '#6a3a9a','#a890d8','#22305e','#3a5ab8','#4a8ad8','#2a8a8a','#2e6a34','#5a8a2a','#8a9a3a'];
const NAMES={m:{a:['Al','Bran','Cor','Dar','Ed','Gar','Hal','Is','Kael','Lor','Mor','Or','Ra','Sor','Tor','Ul','Val','Wyn'],b:['dric','nar','vin','ric','mund','an','ion','ek','rath','dan','os','win','gar','en']},
 f:{a:['Ae','Bri','Ca','El','Fae','Gwe','Is','Ly','Mae','Ny','Ro','Se','Ta','Ve','Yse','Za'],b:['lara','nna','wen','ra','lith','ria','ssa','lyn','na','ndra','ra','line','th']}};
const genName=sex=>{const N=NAMES[sex]||NAMES.m,P=a=>a[Math.floor(Math.random()*a.length)];return P(N.a)+P(N.b)};
Object.assign(CC,{beard:'none',bc:null,face:{scar:0,freckles:0,paint:0,pc:'#b02828',patch:0},ears:'human',dyetop:null,dyelegs:null,dyefeet:null,cape:null,
 dir:2,anim:'walk',play:0,bg:0,tab:0,bcLink:1});
if(!hexOk(CC.hc)&&!ORIGC.includes(CC.hc))CC.hc='darkbrown';
function ccLookObj(){return{sex:CC.sex,skin:CC.skin,hair:CC.hair,hc:CC.hc,eyes:CC.eyes,beard:CC.sex==='m'?CC.beard:'none',bc:CC.bcLink?null:CC.bc,
 face:Object.assign({},CC.face),ears:CC.ears,dye:{top:CC.dyetop,legs:CC.dyelegs,feet:CC.dyefeet},cape:CC.cape}}
const CCI={};
function ccLook(){const k=CC.cls;if(!CCI[k]){const w=genItem(1,0,'weapon',k,{wt:k==='warrior'?'sword':undefined}),c=genItem(1,0,'chest',k);c.vv=0;CCI[k]={weapon:w,chest:c}}
 return heroLook({cls:k,look:ccLookObj(),eq:{weapon:CCI[k].weapon,chest:CCI[k].chest}})}
{const _np=newPlayer;newPlayer=function(cls){const p=_np.apply(this,arguments);try{if(CCI[cls]&&p.eq){p.eq.chest=CCI[cls].chest;p.eq.weapon=CCI[cls].weapon}}catch(e){}return p}}
/* ---- 4) arayüz ---- */
const ANIMS=[['walk','Dur'],['walkp','Yürü'],['slash','Kılıç'],['thrust','Mızrak'],['spell','Büyü'],['shoot','Ok']];
const CBG=[['Gece','#151b2b','#1f2740'],['Orman','#1d3324','#2a4a30'],['Zindan','#1e1e24','#2e2e36'],['Çöl','#4a3a24','#6a5434'],['Kar','#5a6478','#8a96aa']];
const swatches=(act,pal,cur,extra)=>(extra||'')+pal.map(h=>'<button class="chip sw'+(cur&&cur.toLowerCase()===h?' sel':'')+'" data-act="'+act+':'+h+'" style="background:'+h+'"></button>').join('')+
 '<label class="chip sw cust" data-tx="Özel renk" style="background:'+(hexOk(cur)?cur:'#151b2b')+'"><input type="color" data-cc="'+act+'" value="'+(hexOk(cur)?cur:'#808080')+'">✎</label>';
function ccTabHTML(t){const sel=(a,b)=>a===b?' sel':'';
 if(t===0){return '<div class="ccrow"><span>Sınıf</span><div class="clsgrid">'+Object.keys(CLS).map(k=>{const C=CLS[k];return '<button class="clsc'+sel(CC.cls,k)+'" data-act="cccls:'+k+'" style="--cc:'+C.col+'"><b>'+C.name+'</b><small>'+C.res+' · '+({str:'Güç',agi:'Çeviklik',int:'Zeka',vit:'Dayanıklılık'}[C.primary]||'')+'</small></button>'}).join('')+'</div><p id="ccDesc">'+esc(CLS[CC.cls].desc||'')+'</p></div>'+
  '<div class="ccrow"><span>Cinsiyet</span>'+[['m','Erkek'],['f','Kadın']].map(([k,n])=>'<button class="chip'+sel(CC.sex,k)+'" data-act="ccsex:'+k+'">'+n+'</button>').join('')+'</div>'+
  '<div class="ccrow"><span>İsim</span><div class="nmrow"><input id="pName" type="text" maxlength="16" value="'+esc(CC.name||'Kahraman')+'" aria-label="Karakter adı"><button class="chip" data-act="ccname">⟳ İsim öner</button></div></div>'}
 if(t===1){return '<div class="ccrow"><span>Ten</span>'+swatches('ccskinx',PAL_SKIN,hexOk(CC.skin)?CC.skin:SKINHEX[CC.skin])+'</div>'+
  '<div class="ccrow"><span>Göz</span>'+swatches('cceyex',PAL_EYE,hexOk(CC.eyes)?CC.eyes:EYEHEX[CC.eyes])+'</div>'+
  '<div class="ccrow"><span>Kulak</span>'+[['human','İnsan'],['elf','Sivri (Elf)']].map(([k,n])=>'<button class="chip'+sel(CC.ears,k)+'" data-act="ccears:'+k+'">'+n+'</button>').join('')+'</div>'+
  '<div class="ccrow"><span>Yüz Ayrıntıları</span>'+[['scar','Yara İzi'],['freckles','Çil'],['paint','Savaş Boyası'],['patch','Göz Bandı']].map(([k,n])=>'<button class="chip tg'+(CC.face[k]?' sel':'')+'" data-act="ccface:'+k+'">'+n+'</button>').join('')+'</div>'+
  (CC.face.paint?'<div class="ccrow"><span>Boya Rengi</span>'+swatches('ccpc',PAL_CLOTH,CC.face.pc)+'</div>':'')}
 if(t===2){return '<div class="ccrow"><span>Saç Modeli</span><div class="hgrid">'+HSTY.map(([k,n])=>'<button class="chip'+sel(CC.hair,k)+'" data-act="cchair:'+k+'">'+n+'</button>').join('')+'</div></div>'+
  '<div class="ccrow"><span>Saç Rengi</span>'+swatches('cchcx',PAL_HAIR,hexOf(CC.hc))+'</div>'+
  (CC.sex==='m'?'<div class="ccrow"><span>Sakal / Bıyık</span>'+BRD.map(([k,n])=>'<button class="chip'+sel(CC.beard,k)+'" data-act="ccbeard:'+k+'">'+n+'</button>').join('')+'</div>'+
   (CC.beard!=='none'?'<div class="ccrow"><span>Sakal Rengi</span>'+swatches('ccbcx',PAL_HAIR,CC.bcLink?null:CC.bc,'<button class="chip'+(CC.bcLink?' sel':'')+'" data-act="ccbclink">Saçla aynı</button>')+'</div>':''):'')}
 const none=(act,cur,l)=>'<button class="chip'+(cur?'':' sel')+'" data-act="'+act+':-">'+l+'</button>';
 return '<div class="ccrow"><span>Üst Giysi</span>'+swatches('ccdyetop',PAL_CLOTH,CC.dyetop,none('ccdyetop',CC.dyetop,'Doğal'))+'</div>'+
  '<div class="ccrow"><span>Pantolon</span>'+swatches('ccdyelegs',PAL_CLOTH,CC.dyelegs,none('ccdyelegs',CC.dyelegs,'Doğal'))+'</div>'+
  '<div class="ccrow"><span>Ayakkabı / Çizme</span>'+swatches('ccdyefeet',PAL_CLOTH,CC.dyefeet,none('ccdyefeet',CC.dyefeet,'Doğal'))+'</div>'+
  '<div class="ccrow"><span>Pelerin</span>'+swatches('cccape',PAL_CLOTH,CC.cape,none('cccape',CC.cape,'Yok'))+'</div>'}
function buildCreator(){const cr=$('creator');if(!cr)return;
 if(!cr._v6){cr._v6=1;cr.innerHTML='<h2 id="ccTitle">Yeni Kahraman</h2>'+
  '<div class="ccleft"><div class="ccstage"><canvas id="ccPrev" width="300" height="340"></canvas></div>'+
  '<div class="ccctl"><button class="btn sm" data-act="ccrot:1" data-tx="Sola döndür">◀</button><span id="ccDirN"></span><button class="btn sm" data-act="ccrot:-1" data-tx="Sağa döndür">▶</button></div>'+
  '<div class="ccanim">'+ANIMS.map(([k,n])=>'<button class="chip" data-act="ccanim:'+k+'">'+n+'</button>').join('')+'</div>'+
  '<div class="ccbg">'+CBG.map((b,i)=>'<button class="chip sw" data-act="ccbg:'+i+'" data-tx="'+b[0]+'" style="background:'+b[2]+'"></button>').join('')+'</div></div>'+
  '<div class="ccright"><div class="cctabs">'+['Kimlik','Yüz','Saç ve Sakal','Kıyafet'].map((n,i)=>'<button class="tab" data-act="cctab:'+i+'">'+n+'</button>').join('')+
  '<button class="chip rnd" data-act="ccrand" data-tx="Her şeyi rastgele seç">⟳ Rastgele</button></div><div id="ccPage"></div>'+
  '<div class="acts"><button class="btn" data-act="start">Maceraya Başla</button><button class="btn ghost" data-act="back">Geri</button></div></div>'}
 const nm=$('pName');if(nm)CC.name=nm.value;
 $('ccPage').innerHTML=ccTabHTML(CC.tab);
 cr.querySelectorAll('.cctabs .tab').forEach((b,i)=>b.classList.toggle('on',i===CC.tab));
 cr.querySelectorAll('.ccanim .chip').forEach(b=>b.classList.toggle('sel',b.dataset.act==='ccanim:'+CC.anim));
 cr.querySelectorAll('.ccbg .chip').forEach(b=>b.classList.toggle('sel',b.dataset.act==='ccbg:'+CC.bg));
 const pn=$('pName');if(pn)pn.oninput=()=>{CC.name=pn.value};const DN=['Arkadan','Soldan','Önden','Sağdan'];$('ccDirN').textContent=DN[CC.dir];
 cr.querySelectorAll('input[type=color][data-cc]').forEach(inp=>{inp.oninput=()=>{CC._live=1;TITLE_ACTS[inp.dataset.cc](inp.value)};inp.onchange=()=>{CC._live=0;TITLE_ACTS[inp.dataset.cc](inp.value)}});
}
async function ccRefresh(){const L=ccLook();await preloadLook(L);CCPREV=charSprite(L);await Promise.all(lookVids(L).map(v=>IMG[LPCSHEET(v)]&&IMG[LPCSHEET(v)].p));CCPREV=charSprite(L);if(!CC._live)buildCreator()}
const reb=()=>{ccRefresh()};
Object.assign(TITLE_ACTS,{
 cccls:v=>{CC.cls=v;reb()},cceyex:v=>{const n=Object.keys(EYEHEX).find(k=>EYEHEX[k]===v);CC.eyes=n||v;reb()},ccsex:v=>{CC.sex=v;if(v==='f'){CC.beard='none';if(CC.hair==='bald')CC.hair='long'}reb()},cceyes:v=>{CC.eyes=v;reb()},ccears:v=>{CC.ears=v;reb()},
 ccskinx:v=>{const n=Object.keys(SKINHEX).find(k=>SKINHEX[k]===v);CC.skin=n||v;reb()},
 cchair:v=>{CC.hair=v;reb()},cchcx:v=>{const n=ORIGC.find(k=>HCHEX[k]===v);CC.hc=n||v;reb()},
 ccbeard:v=>{CC.beard=v;reb()},ccbcx:v=>{CC.bc=v;CC.bcLink=0;reb()},ccbclink:()=>{CC.bcLink=1;reb()},
 ccface:v=>{CC.face[v]=CC.face[v]?0:1;reb()},ccpc:v=>{CC.face.pc=v;reb()},
 ccdyetop:v=>{CC.dyetop=v==='-'?null:v;reb()},ccdyelegs:v=>{CC.dyelegs=v==='-'?null:v;reb()},ccdyefeet:v=>{CC.dyefeet=v==='-'?null:v;reb()},cccape:v=>{CC.cape=v==='-'?null:v;reb()},
 cctab:v=>{CC.tab=+v;buildCreator()},ccrot:v=>{CC.dir=((CC.dir+(+v))%4+4)%4;buildCreator()},ccanim:v=>{CC.anim=v;CC.at=G.t;buildCreator()},ccbg:v=>{CC.bg=+v;buildCreator()},
 ccname:()=>{CC.name=genName(CC.sex);const n=$('pName');if(n)n.value=CC.name},
 ccrand:()=>{const P=a=>a[Math.floor(Math.random()*a.length)];CC.sex=P(['m','f']);CC.cls=P(Object.keys(CLS));
  CC.skin=Math.random()<.85?P(Object.keys(SKINHEX)):P(PAL_SKIN);CC.eyes=Math.random()<.8?P(['blue','brown','green','gray']):P(PAL_EYE);CC.ears=Math.random()<.25?'elf':'human';
  CC.hair=P(HAIRS.filter(h=>h!=='bald'||CC.sex==='m'));CC.hc=Math.random()<.5?P(ORIGC):P(PAL_HAIR);
  CC.beard=CC.sex==='m'?P(BRD)[0]:'none';CC.bcLink=1;CC.face={scar:+(Math.random()<.2),freckles:+(Math.random()<.25),paint:+(Math.random()<.15),pc:P(PAL_CLOTH),patch:+(Math.random()<.08)};
  CC.dyetop=Math.random()<.8?P(PAL_CLOTH):null;CC.dyelegs=Math.random()<.7?P(PAL_CLOTH):null;CC.dyefeet=Math.random()<.5?P(PAL_CLOTH.slice(3,9)):null;CC.cape=Math.random()<.45?P(PAL_CLOTH):null;
  CC.name=genName(CC.sex);reb()},
 newgame:()=>{if(loadSave(CC.slot)){const e=firstEmpty();if(e<0){toast('Tüm yuvalar dolu. Önce bir kahramanı sil.');return}CC.slot=e}
  $('titleMain').hidden=true;$('creator').hidden=false;CC.name=CC.name||'Kahraman';buildCreator();const t=$('ccTitle');if(t)t.textContent='Yeni Kahraman · Yuva '+(CC.slot+1);ccRefresh()}
});
// önizleme çizimi (main.js döngüsü yerine)
function ccDraw(){const cv=$('ccPrev');if(!cv||$('creator').hidden||G.scene!=='title')return;const c=cv.getContext('2d'),W=cv.width,H=cv.height,B=CBG[CC.bg]||CBG[0];c.imageSmoothingEnabled=false;
 c.fillStyle=B[1];c.fillRect(0,0,W,H);c.fillStyle=B[2];for(let y=H-90;y<H;y+=10)for(let x=(y/10%2)*10;x<W;x+=20)c.fillRect(x,y,10,10);
 c.fillStyle="rgba(0,0,0,.35)";c.fillRect(W/2-64,H-46,128,12);
 if(!CCPREV)return;let anim=CC.anim,fr=0;const t=G.t-(CC.at||0);
 if(anim==='walk')fr=0;else if(anim==='walkp'){anim='walk';fr=Math.floor(G.t*9)%8+1}else{const A=ANIM[anim];fr=Math.floor(t*10)%(A.n+4);if(fr>=A.n)fr=0}
 drawChar(c,CCPREV,anim,CC.dir,fr,W/2,H-40,4.4,{})}
setInterval(ccDraw,50);
/* ---------------- 2) KASK + GARDIROP: görünüm katmanı ---------------- */
const HELMX=/^x_hat_helmet_|^x_hat_hood|^x_hat_helmet_mail|^x_hat_visor/;
const WSLOT={helm:'Başlık',hacc:'Başlık Süsü',chest:'Gövde',over:'Üstlük',shoulder:'Omuz',gloves:'Eller',belt:'Kemer',legs:'Bacak',boots:'Ayak',cape:'Pelerin',neck:'Boyun',weapon:'Silah',offhand:'Kalkan',back:'Sırt'};
const WTYPES={helm:['hat','bandana','headcover'],hacc:['visor','accessory','hat_accessory','hat_trim'],chest:['clothes','armour','chainmail','dress'],over:['vest','jacket'],shoulder:['shoulders','bauldron'],
 gloves:['gloves','bracers','arms'],belt:['belt','sash'],legs:['legs'],boots:['shoes'],cape:['cape'],neck:['necklace','neck'],weapon:['weapon','weapon_magic_crystal'],offhand:['shield'],back:['wings','tail']};
const ITEMSLOT=['helm','chest','legs','boots','gloves','weapon','offhand'];
function xTint(k,c){return c&&hexOk(c)?tintVid(k,c,1.25):k}
function wVids(o){if(!o||o.hide)return [];if(o.k)return [xTint(o.k,o.c)];return (o.vids||[]).slice()}
function weaponCat(k){if(/magic/.test(k))return 'cast';if(/ranged/.test(k))return 'shoot';return 'melee'}
/* koleksiyon: kuşanılan/çantadaki eşyaların görünümleri kaydedilir */
function wCollect(p){if(!p)return;p.wcol=p.wcol||{};for(const it of p.bag.concat(Object.values(p.eq||{}))){if(!it||!ITEMSLOT.includes(it.slot))continue;const v=visFor(it,p.look.sex);if(!v.length)continue;
 const sig=v.join('+');const L=p.wcol[it.slot]=p.wcol[it.slot]||[];if(!L.some(x=>x.s===sig))L.push({s:sig,vids:v,n:it.base||it.name})}}
setInterval(()=>{try{if(G.scene==='play'&&G.p)wCollect(G.p)}catch(e){}},3000);
if(!SAVEF.includes('tmog'))SAVEF.push('tmog','wcol','wunl','showHelm');
/* ---------------- 3) GARDIROP PANELİ ---------------- */
const WSETS=[
 ['Kuzey Akıncısı','#7a5a3a',{helm:'x_hat_helmet_barbarian_viking',chest:'x_torso_armour_leather',shoulder:'x_shoulders_pauldrons',legs:'x_legs_pantaloons',boots:'x_feet_boots_fold',cape:'x_cape_tattered',belt:'x_belt_leather'}],
 ['Lejyon Yüzbaşısı','#a83030',{helm:'x_hat_helmet_legion',hacc:'x_hat_accessory_plumage_legion',chest:'x_torso_armour_legion',shoulder:'x_shoulders_legion',legs:'x_legs_skirts_legion',boots:'x_feet_sandals',cape:'x_cape_solid'}],
 ['Ak Şövalye','#d8d8e0',{helm:'x_hat_helmet_greathelm',chest:'x_torso_armour_plate',gloves:'x_arms_armour',shoulder:'x_shoulders_pauldrons',legs:'x_legs_armour',boots:'x_feet_armour',cape:'x_cape_solid'}],
 ['Haçlı Muhafız','#e8e8ee',{helm:'x_hat_helmet_sugarloaf',over:'x_torso_jacket_tabard',chest:'x_torso_chainmail',legs:'x_legs_hose',boots:'x_feet_boots_rim',offhand:'x_shield_crusader'}],
 ['Gök Büyücüsü','#3a4a9a',{helm:'x_hat_magic_celestial',hacc:'x_hat_magic_celestial_trim',chest:'x_torso_clothes_robe',belt:'x_belt_mage',boots:'x_feet_slippers',neck:'x_neck_necklace_chain'}],
 ['Orman Gezgini','#3a6a3a',{helm:'x_hat_hood_cloth',chest:'x_torso_armour_leather',over:'x_torso_clothes_vest',legs:'x_legs_leggings',boots:'x_feet_boots_basic',cape:'x_cape_solid',gloves:'x_arms_bracers'}],
 ['Korsan Kaptan','#2a2a3a',{helm:'x_hat_tricorne_captain',hacc:'x_hat_tricorne_captain_trim',chest:'x_torso_clothes_longsleeve_laced',over:'x_torso_jacket_frock',legs:'x_legs_pantaloons',boots:'x_feet_boots_rim',belt:'x_belt_sash'}],
 ['Yol Haydudu','#5a3a22',{helm:'x_hat_bandana',chest:'x_torso_clothes_sleeveless_laced',over:'x_torso_clothes_vest_open',legs:'x_legs_widepants',boots:'x_feet_shoes_ghillies',belt:'x_belt_loose'}],
 ['Kraliyet Varisi','#6a2a8a',{helm:'x_hat_formal_crown',chest:'x_torso_clothes_longsleeve_formal',over:'x_torso_jacket_collared',legs:'x_legs_formal',boots:'x_feet_boots_revised',cape:'x_cape_solid',neck:'x_neck_capeclip'}],
 ['Kara Muhafız','#2a2a30',{helm:'x_hat_helmet_close',hacc:'x_hat_visor_slit',chest:'x_torso_armour_plate',shoulder:'x_bauldron',gloves:'x_arms_gloves',legs:'x_legs_armour',boots:'x_feet_armour',cape:'x_cape_tattered'}],
 ['Barbar Reisi','#8a4a2a',{helm:'x_hat_helmet_horned',chest:'x_torso_clothes_sleeveless2',shoulder:'x_shoulders_mantal',legs:'x_legs_pantaloons',boots:'x_feet_boots_fold',belt:'x_belt_double'}],
 ['Gece Avcısı','#1e2430',{helm:'x_hat_hood_sack_cloth',chest:'x_torso_clothes_longsleeve2',over:'x_torso_jacket_trench',legs:'x_legs_leggings2',boots:'x_feet_boots_rim',gloves:'x_arms_gloves',cape:'x_cape_tattered'}]
].filter(s=>HAS_DL&&Object.values(s[2]).every(k=>MAN.lpc[k]));
let WCOST=k=>{const t=(DLC[k]||{}).t;return ({armour:600,chainmail:450,wings:1500,tail:800,hat:350,shoulders:400,bauldron:400,shield:450,weapon:500,weapon_magic_crystal:500,cape:300,jacket:300}[t]||150)};
const W={slot:'sets',dir:2,c:null};
const TRD=[['Sack Cloth Hood','Çuval Kukuleta'],['Bordered Bandana','Kenarlı Bandana'],['Pirate Bandana','Korsan Bandanası'],['Thick Headband','Kalın Saç Bandı'],['Tied Headband','Bağlı Saç Bandı'],['Formal Bowler Hat','Melon Şapka'],['Formal Tophat','Silindir Şapka'],
 ['Celestial Wizard Moon Hat Second Color','Ay Büyücü Şapkası Süsü'],['Celestial Wizard Hat Second Color','Göksel Büyücü Şapkası Süsü'],['Celestial Wizard Moon Hat','Ay Büyücü Şapkası'],['Celestial Wizard Hat','Göksel Büyücü Şapkası'],['Wizard Hat Base','Büyücü Şapkası'],['Wizard Hat Belt','Büyücü Şapka Kuşağı'],['Large Hat','Geniş Şapka'],
 ['Tricorne Captain Trim','Kaptan Şapkası Süsü'],['Tricorne Lieutenant Trim','Teğmen Şapkası Süsü'],['Tricorne Captain','Kaptan Şapkası'],['Tricorne Lieutenant','Teğmen Şapkası'],['Tricorne Stitching','Üç Köşeli Dikiş'],['Tricorne Thatching','Üç Köşeli Örgü'],['Tricorne','Üç Köşeli Şapka'],
 ['Bonnie Alt Tilt','Eğik Bere'],['Bonnie Center Trim','Bere Süsü'],['Bonnie feather','Bere Tüyü'],['Cavalier feather','Süvari Tüyü'],['Leather Cap Feather','Deri Kasket Tüyü'],['Bonnie','Bere'],['Cavalier','Süvari Şapkası'],['Leather Cap','Deri Kasket'],
 ['Simple sugarloaf helm','Sade Şekerkülah'],['Sugarloaf greathelm','Şekerkülah Miğfer'],['Viking spangenhelm','Viking Miğferi'],['Barbarian Viking','Barbar Viking'],['Barbarian nasal','Burunluklu Barbar'],['Simple barbuta','Sade Barbuta'],['Round bascinet','Yuvarlak Baskinet'],
 ['Simple Armet','Sade Armet'],['Horned helmet','Boynuzlu Miğfer'],['Kettle helm','Kazan Miğfer'],['Nasal helm','Burunluklu Miğfer'],['Norman helm','Norman Miğferi'],['Pointed helm','Sivri Miğfer'],['Close helm','Kapalı Miğfer'],['Xeon helmet','Xeon Miğferi'],
 ['Greathelm','Büyük Miğfer'],['Flattop','Düz Tepeli Miğfer'],['Spangenhelm','Spangenhelm'],['Barbarian','Barbar Miğferi'],['Bascinet','Baskinet'],['Maximus','Maximus'],['Morion','Morion'],['Legion','Lejyon'],['Crown','Taç'],['Tiara','Diadem'],['Hood','Kukuleta'],['Kerchief','Yazma'],['Mail','Zincir Başlık'],
 ['Narrow grated visor','Dar Izgaralı Vizör'],['Grated visor','Izgaralı Vizör'],['Horned visor','Boynuzlu Vizör'],['Pigface visor raised','Domuz Burunlu Vizör (açık)'],['Pigface visor','Domuz Burunlu Vizör'],['Round visor raised','Yuvarlak Vizör (açık)'],['Round visor','Yuvarlak Vizör'],['Narrow slit visor','Dar Yarıklı Vizör'],['Slit visor','Yarıklı Vizör'],
 ['Centurion Crest','Yüzbaşı İbiği'],['Crest','İbik'],['Legion Plumage','Lejyon Sorguç'],['Centurion Plumage','Yüzbaşı Sorguç'],['Plumage','Sorguç'],['Downward Horns','Aşağı Boynuz'],['Upward Horns','Yukarı Boynuz'],['Short Horns','Kısa Boynuz'],['Helmet wings','Miğfer Kanatları'],
 ['Collared coat','Yakalı Ceket'],['Frock coat','Redingot'],['Trench coat','Uzun Palto'],['Tabard','Armalı Cüppe'],['Chainmail','Zincir Zırh'],['Plate','Plaka Zırh'],['Leather','Deri Zırh'],['Armour','Zırh'],
 ['Pauldrons','Omuzluk'],['Mantal','Pelerinli Omuz'],['Epaulets','Apolet'],['Bauldron','Ağır Omuzluk'],['Gloves','Eldiven'],['Bracers','Bileklik'],
 ['Formal Belt','Resmi Kemer'],['Mage Belt','Büyücü Kemeri'],['Belly belt','Bel Kemeri'],['Double Belt','Çift Kemer'],['Leather Belt Alt','Deri Kemer 2'],['Loose Belt','Gevşek Kemer'],['Robe Belt','Cübbe Kuşağı'],['Leather Belt','Deri Kemer'],['Waistband','Bel Bandı'],['Narrow sash','Dar Kuşak'],['Sash','Kuşak'],['Obi','Obi'],
 ['Large Beaded Necklace','Büyük Boncuklu Kolye'],['Small Beaded Necklace','Küçük Boncuklu Kolye'],['Chain Necklace','Zincir Kolye'],['Simple Necklace','Sade Kolye'],['Necklace','Kolye'],['Scarf','Atkı'],['Cape Clip','Pelerin Tokası'],['Cape Tie','Pelerin Bağı'],
 ['Hose','Dar Pantolon'],['Leggings 2','Tayt 2'],['Leggings','Tayt'],['Cuffed Pants','Paçalı Pantolon'],['Wide pants','Bol Pantolon'],['Formal Pants','Resmi Pantolon'],['Long Pants','Uzun Pantolon'],['Pantaloons','Şalvar'],['Pants','Pantolon'],['Short Shorts','Kısa Şort'],['Shorts','Şort'],
 ['Belle skirt','Kabarık Etek'],['Straight skirt','Düz Etek'],['Slit skirt','Yırtmaçlı Etek'],['Legion skirt','Lejyon Eteği'],['Plain skirt','Sade Etek'],
 ['Folded Rim Boots','Katlamalı Çizme'],['Rimmed Boots','Kenarlı Çizme'],['Basic Boots','Çizme'],['Revised Boots','Uzun Çizme'],['Basic Shoes','Ayakkabı'],['Revised Shoes','Deri Ayakkabı'],['Sara Shoes','Sara Ayakkabısı'],['Ghillies','Bağcıklı Ayakkabı'],['Slippers','Terlik'],['Sandals','Sandalet'],
 ['Round Shield','Yuvarlak Kalkan'],['Revised Heater Shield Base','Üçgen Kalkan 2'],['Heater Shield Base','Üçgen Kalkan'],['Spartan Shield','Spartalı Kalkanı'],['Plus shield','Artı Kalkan'],['Crusader shield','Haçlı Kalkanı'],['Two engrailed shield','Dişli Kalkan'],['Scutum shield','Lejyoner Kalkanı'],
 ['Arming Sword','Şövalye Kılıcı'],['Longsword alt','Uzun Kılıç 2'],['Longsword','Uzun Kılıç'],['Glowsword','Işık Kılıcı'],['Katana','Katana'],['Rapier','Meç'],['Scimitar','Eğri Kılıç'],['Saber','Pala'],['Dagger','Hançer'],['Flail','Gürz'],['Waraxe','Savaş Baltası'],['Mace','Topuz'],
 ['Dragon spear','Ejder Mızrağı'],['Long spear','Uzun Mızrak'],['Trident','Üç Dişli Mızrak'],['Spear','Mızrak'],['Scythe','Tırpan'],['Halberd','Teber'],['Cane','Baston'],['Diamond staff','Elmas Asa'],['Loop staff','Halkalı Asa'],['Gnarled staff','Budaklı Asa'],['S staff','Yılan Asa'],['Simple staff','Sade Asa'],['Wand','Değnek'],['Crystal','Kristal Asa'],
 ['Great','Büyük Yay'],['Normal','Yay'],['Recurve','Kıvrık Yay'],['Crossbow','Arbalet'],['Solid','Düz Pelerin'],['Tattered','Yırtık Pelerin'],['Bandana','Bandana']];
const TRM=Object.fromEntries(TRD);
function trName(k){const n=(DLC[k]&&DLC[k].n)||k;if(TRM[n])return TRM[n];if(BACKTR&&BACKTR[k])return BACKTR[k];const t=DLC[k]&&DLC[k].t;if(['clothes','vest','dress'].includes(t)&&typeof TOPTR==='function')return TOPTR(k);return n.replace(/^(Basic|Revised|Original)\s+/,'')}
function wardHTML(){const p=G.p,T=p.tmog||{};
 const slots=['sets'].concat(Object.keys(WSLOT));
 let h='<div class="wleft"><div class="ccstage"><canvas id="wPrev" width="260" height="300"></canvas></div><div class="ccctl"><button class="btn sm" data-act="wrot:1">◀</button><span>Önizleme</span><button class="btn sm" data-act="wrot:-1">▶</button></div>'+
  '<div class="wtg"><button class="chip'+(p.showHelm===false?'':' sel')+'" data-act="helmtog">Kask '+(p.showHelm===false?'gizli':'görünür')+'</button><button class="chip" data-act="wreset">Tümünü sıfırla</button></div></div>';
 h+='<div class="wmid">'+slots.map(s=>'<button class="wslot'+(W.slot===s?' on':'')+'" data-act="wslot:'+s+'"><b>'+(s==='sets'?'Hazır Setler':WSLOT[s])+'</b><small>'+(s==='sets'?WSETS.length+' set':T[s]?(T[s].hide?'gizli':esc(T[s].n||'')):'—')+'</small></button>').join('')+'</div>';
 h+='<div class="wright">';
 if(W.slot==='sets'){h+='<h5>Hazır Setler</h5><div class="wgrid">'+WSETS.map((S,i)=>{const ks=Object.values(S[2]),have=ks.filter(k=>(p.wunl||{})[k]).length;
   return '<button class="wcard set'+(have?'':' lock')+'" data-act="wset:'+i+'" style="--wc:'+S[1]+'"><b>'+S[0]+'</b><small>'+(have>=ks.length?'tamamlandı':have+' / '+ks.length+' parça bulundu')+'</small><i class="wbar"><i style="width:'+(have/ks.length*100)+'%"></i></i></button>'}).join('')+'</div>'}
 else{const s=W.slot,o=T[s];
  h+='<h5>'+WSLOT[s]+'</h5><div class="wgrid">'+'<button class="wcard'+(!o?' sel':'')+'" data-act="wpick:-"><b>Kendi görünümü</b><small>kuşandığın eşya</small></button>'+
   '<button class="wcard'+(o&&o.hide?' sel':'')+'" data-act="wpick:hide"><b>Gizle</b><small>görünmez</small></button>';
  for(const [i,c] of ((p.wcol||{})[s]||[]).entries())h+='<button class="wcard col'+(o&&o.s===c.s?' sel':'')+'" data-act="wpick:c'+i+'"><b>'+esc(c.n)+'</b><small>koleksiyon</small></button>';
  for(const k of dlOf(WTYPES[s])){if(s==='weapon'&&weaponCat(k)!==(CLS[p.cls].style||'melee'))continue;const un=(p.wunl||{})[k],shopOnly=/^(wings|tail)$/.test((LPCDL[k]||{}).t);
   h+='<button class="wcard'+(o&&o.k===k?' sel':'')+(un?'':' lock')+'" data-act="wpick:x'+k+'"><b>'+(un?esc(trName(k)):'???')+'</b><small>'+(un?'açık':shopOnly?'Tüccarda · '+fmtN(WCOST(k))+' altın':'henüz bulunmadı')+'</small></button>'}
  h+='</div>';
  if(o&&o.k)h+='<h5>Renk</h5><div class="wcol">'+swatches('wcolor',PAL_CLOTH,o.c,'<button class="chip'+(o.c?'':' sel')+'" data-act="wcolor:-">Doğal</button>')+'</div>'}
 h+='</div>';return h}
function openWard(){const p=G.p;if(!p)return;wCollect(p);p.tmog=p.tmog||{};p.wunl=p.wunl||{};let P=$('pWard');if(!P){P=document.createElement('div');P.id='pWard';P.className='panel';$('ui').appendChild(P)}
 P.innerHTML='<h3>Gardırop<button class="xbtn" data-act="close:pWard">✕</button></h3><div class="wbody">'+wardHTML()+'</div>';P.classList.add('open');
 P.querySelectorAll('input[type=color][data-cc]').forEach(inp=>{inp.onchange=()=>WACT.wcolor(inp.value)});
 wRef()}
async function wRef(){const p=G.p;if(!p)return;try{const L=heroLook(p);await preloadLook(L);await Promise.all(lookVids(L).map(v=>IMG[LPCSHEET(v)]&&IMG[LPCSHEET(v)].p));W.sp=charSprite(L)}catch(e){}}
setInterval(()=>{const cv=$('wPrev');if(!cv||!$('pWard')||!$('pWard').classList.contains('open'))return;const c=cv.getContext('2d');c.imageSmoothingEnabled=false;c.fillStyle='#151b2b';c.fillRect(0,0,cv.width,cv.height);
 c.fillStyle='#1f2740';for(let y=cv.height-70;y<cv.height;y+=10)for(let x=(y/10%2)*10;x<cv.width;x+=20)c.fillRect(x,y,10,10);if(W.sp)drawChar(c,W.sp,'walk',W.dir,0,cv.width/2,cv.height-34,3.6,{})},60);
const WACT={
 wslot:v=>{W.slot=v;openWard()},wrot:v=>{W.dir=((W.dir+(+v))%4+4)%4},
 helmtog:()=>{const p=G.p;p.showHelm=p.showHelm===false?true:false;refreshPlayerSprite&&refreshPlayerSprite();openWard()},
 wreset:()=>{G.p.tmog={};refreshPlayerSprite();openWard()},
 wpick:v=>{const p=G.p,s=W.slot;p.tmog=p.tmog||{};
  if(v==='-')delete p.tmog[s];else if(v==='hide')p.tmog[s]={hide:1,n:'gizli'};
  else if(v[0]==='c'){const c=p.wcol[s][+v.slice(1)];p.tmog[s]={vids:c.vids,s:c.s,n:c.n}}
  else{const k=v.slice(1);if(!p.wunl[k]){toast(/^(wings|tail)$/.test((LPCDL[k]||{}).t)?'Bu görünüm tüccarlardan satın alınır.':'Bu görünümü açmak için bu eşyayı bulmalısın: canavarlar, sandıklar ve nadir olaylar düşürür.');return}
   p.tmog[s]={k,c:(p.tmog[s]&&p.tmog[s].c)||null,n:trName(k)}}
  refreshPlayerSprite();openWard()},
 wcolor:v=>{const p=G.p,o=p.tmog[W.slot];if(!o||!o.k)return;o.c=v==='-'?null:v;refreshPlayerSprite();openWard()},
 wset:v=>{const p=G.p,S=WSETS[+v];if(!S)return;const E=Object.entries(S[2]).filter(([s,k])=>p.wunl[k]);if(!E.length){toast('Bu setin hiçbir parçasını henüz bulmadın.');return}
  p.tmog=p.tmog||{};for(const [s,k] of E)p.tmog[s]={k,c:s==='cape'||s==='over'?S[1]:null,n:trName(k)};const miss=Object.keys(S[2]).length-E.length;toast(S[0]+(miss?' · '+miss+' parça eksik':' giyildi'));refreshPlayerSprite();openWard()}
};
/* ---------------- 4) AÇILIŞ SAHNESİ + ANA MENÜ ---------------- */
const INTRO=['Yıldızlar bir zamanlar bir yeminle bağlıydı.','Yemin bozuldu; karanlık, Eldoria\'nın kenarlarından içeri sızdı.','Şimdi bir kahraman bekleniyor…'];
let introOn=false;
function playIntro(done){if(introOn)return;introOn=true;const d=document.createElement('div');d.id='intro';d.innerHTML='<div class="il"></div><div class="ilogo">ELDORIA<small>Kadim Yeminin Efsanesi</small></div><div class="iskip">geçmek için tıkla</div>';$('ui').appendChild(d);
 const il=d.querySelector('.il');let i=0,tm=[];const end=()=>{tm.forEach(clearTimeout);d.classList.add('out');setTimeout(()=>{d.remove();introOn=false;done&&done()},600)};
 d.addEventListener('click',end);const kh=e=>{if(introOn){end();removeEventListener('keydown',kh)}};addEventListener('keydown',kh);
 const step=()=>{if(i<INTRO.length){il.classList.remove('show');tm.push(setTimeout(()=>{il.textContent=INTRO[i++];il.classList.add('show');tm.push(setTimeout(step,2600))},450))}else{il.classList.remove('show');d.classList.add('logo');tm.push(setTimeout(end,2600))}};
 tm.push(setTimeout(step,500))}
function tmenuHTML(){const lp=lastPlayed(),o=lp>=0?loadSave(lp):null;
 return (o?'<button class="mbig gold" data-act="tcont"><b>Devam Et</b><small>'+esc(o.name)+' · Sv '+o.lvl+' · '+esc((ZONES[o.zone]||ZONES[0]).name)+'</small></button>':'')+
  '<button class="mbig" data-act="theroes"><b>Kahramanlar</b><small>'+[0,1,2,3,4].filter(s=>loadSave(s)).length+' / 5 yuva</small></button>'+
  '<button class="mbig" data-act="newgame"><b>Yeni Kahraman</b><small>Kahraman Atölyesi</small></button>'+
  '<button class="mbig" data-act="settings"><b>Ayarlar</b><small>ses, görüntü, oyun</small></button>'+
  '<button class="mbig" data-act="tcred"><b>Emeği Geçenler</b><small>görseller ve sesler</small></button>'}
function showTMenu(){let m=$('tmenu');if(!m){m=document.createElement('div');m.id='tmenu';$('titleMain').before(m)}m.innerHTML=tmenuHTML();m.hidden=false;$('titleMain').hidden=true;$('creator').hidden=true}
{const _tt2=toTitle;toTitle=function(){_tt2.apply(this,arguments);showTMenu()}}
Object.assign(TITLE_ACTS,{
 tcont:()=>{const lp=lastPlayed();if(lp>=0){CC.slot=lp;startGame(lp)}},
 theroes:()=>{$('tmenu').hidden=true;$('titleMain').hidden=false;renderSlots()},
 tmenu:()=>showTMenu(),
 settings:()=>openSettings(),
 tcred:()=>{let p=$('pCred');if(!p){p=document.createElement('div');p.id='pCred';p.className='panel';$('ui').appendChild(p)}
  p.innerHTML='<h3>Emeği Geçenler<button class="xbtn" data-act="close:pCred">✕</button></h3><div class="credb"><p><b>İkonlar</b> — "496 pixel art icons for medieval/fantasy RPG", Henrique Lazarini (7Soul1) · OpenGameArt.org, CC0</p><p><b>Atlar ve kervan</b> — [LPC] Horse (bluecarrot16), LPC Horse Extended (Benjamin K. Smith) · OpenGameArt.org, CC-BY 3.0 / GPL</p><p><b>Arayüz kurdelesi</b> — Kenney Pixel UI Adventure (CC0)</p><p><b>Kasaba, köy ve şehir</b> — Eldmoor LPC bina seti; [LPC] Medieval Village Decorations, [LPC] Thatched-roof Cottage, LPC Food, LPC style farm animals (OpenGameArt.org, CC-BY-SA 3.0/4.0, CC-BY 3.0, GPL; LPC katkıcıları).</p><p><b>Karakter görselleri</b> — Liberated Pixel Cup (LPC) topluluğu ve Universal LPC Spritesheet Character Generator katkıcıları. Lisanslar: CC-BY-SA 3.0, GPL 3.0, OGA-BY 3.0. Tam yazar listesi: <i>assets/lpc/dl/CREDITS.txt</i>.</p><p><b>Arazi, yaratık ve ikonlar</b> — Battle for Wesnoth ve OpenGameArt sanatçıları (oyun klasöründeki lisans dosyalarına bakınız).</p><p><b>Ses efektleri ve müzikal geçişler</b> — Kenney (kenney.nl, CC0); rubberduck, artisticdude (OpenGameArt, CC0); p0ss · Spell Sounds Starter Pack (CC-BY-SA 3.0 / GPL 3.0); ViRiX · Magic SFX Preview Pack (CC-BY 3.0). Ayrıntı: <i>assets/sfx/k/CREDITS.txt</i>.</p><p><b>Savaş arkaplanları</b> — Nidhoggn (CC0). <b>Yetenek ikonları</b> — J. W. Bjerk (eleazzaar), Painterly Spell Icons (CC-BY 3.0). <b>Büyü efektleri</b> — CodeManu, ansimuz (CC0).</p><p><b>Ek sesler</b> — Little Robot Sound Factory (CC-BY 3.0), will_leamon (OGA-BY 3.0), bart (CC-BY 3.0), ViRiX (CC-BY 3.0), Fupi (CC0), You\'re Perfect Studio (CC0 / CC-BY 4.0). Ayrıntı: <i>assets/sfx/n/CREDITS.txt</i>.</p><p><b>Arayüz çerçeveleri</b> — Kenney · Fantasy UI Borders (CC0). <b>Yaratık sesleri</b> — rubberduck, Ogrebane, ArcadeParty, Darsycho, CaveboyTup, Nocturnal_Vanguard (CC0); jalastram (CC-BY 3.0); Ramblez (CC-BY 4.0); Nerdzmasterz (CC-BY 3.0). <b>Ortam sesleri</b> — isaiah658, Wolfgang_, JaggedStone, SketchMan3, LokiF, Independent.nu, jasinski, PagDev, Ogrebane, Ylmir (CC0); HaelDB (CC0/OGA-BY). <b>Bölge müzikleri</b> — Matthew Pablo, Alexandr Zhelanov, Hitctrl, HorrorPen (CC-BY 3.0); cynicmusic, yd, pauliuw, HaelDB, Memoraphile (CC0). Ayrıntı: <i>assets/amb/CREDITS.txt</i>.</p><p><b>Yazı tipi, arayüz çerçeveleri, piksel ikonlar, sakal/saç ek modelleri</b> — Eldoria için elle üretildi.</p></div>';p.classList.add('open')}
});
// geri düğmesi kahraman ekranında: ana menüye dön
{const _rs=renderSlots;renderSlots=function(){_rs.apply(this,arguments);const a=$('tacts');if(a&&!a.querySelector('[data-act="tmenu"]'))a.insertAdjacentHTML('beforeend','<button class="btn ghost" data-act="tmenu">Ana Menü</button>')}}
TITLE_ACTS.back=()=>{$('creator').hidden=true;showTMenu()};
// ilk açılış
setTimeout(()=>{if(G.scene!=='title')return;showTMenu();if(+SET.intro&&!G.testFast&&!sessionStorage.getItem('eld_intro')){try{sessionStorage.setItem('eld_intro','1')}catch(e){}playIntro()}},300);
/* ---------------- 6) KAHRAMAN ATÖLYESİ: indirilen katmanlar ---------------- */
const TRW=[[/xlong/,'Çok Uzun'],[/long/,'Uzun'],[/short/,'Kısa'],[/messy|unkempt|bedhead/,'Dağınık'],[/ponytail/,'At Kuyruğu'],[/braid/,'Örgü'],[/topknot/,'Tepe Topuzu'],[/bun/,'Topuz'],[/curls?_large/,'Büyük Bukle'],[/curly|curls/,'Kıvırcık'],[/wavy/,'Dalgalı'],
 [/bangs/,'Kâküllü'],[/parted/,'Ayrık'],[/spiked/,'Dikenli'],[/buzzcut/,'Kazıma'],[/balding/,'Seyrek'],[/pigtails|bunches/,'Çift Kuyruk'],[/dreadlocks/,'Rasta'],[/twists/,'Burgu'],[/cornrows/,'Mısır Örgüsü'],[/natural/,'Doğal'],[/afro|jewfro/,'Afro'],
 [/mop/,'Paspas'],[/pixie/,'Peri'],[/page/,'Paj'],[/lob/,'Uzun Küt'],[/bob/,'Küt'],[/loose/,'Salık'],[/half_?up|halfmessy/,'Yarım Toplu'],[/high_and_tight/,'Asker'],[/flat_top/,'Düz Tepe'],[/hawk/,'Hawk'],[/cowlick/,'Perçem'],[/swoop/,'Savruk'],
 [/curtains/,'Perde'],[/shoulder/,'Omuz Örgüsü'],[/princess/,'Prenses'],[/idol/,'Yıldız'],[/single/,'Tek Örgü'],[/plain/,'Sade'],[/sara/,'Sara'],[/relm/,'Relm'],[/tied|band/,'Bağlı']];
function trHair(k){const b=k.replace(/^x_hair_/,'');const w=[];for(const [re,n] of TRW)if(re.test(b)&&!w.includes(n))w.push(n);const num=(b.match(/(\d)$/)||[])[1];return (w.slice(0,2).join(' ')||b)+(num?' '+num:'')+(/fade/.test(b)?' Geçişli':/side/.test(b)?' Yan':'')}
const XHAIR=dlOf('hair'),XBEARD=dlOf(['beard','mustache']);
const BEARDTR={x_beards_5oclock_shadow:'Kirli Sakal',x_beards_trimmed:'Düzgün Sakal',x_beards_medium:'Orta Sakal',x_beards_beard:'Sakal',x_beards_winter:'Kış Sakalı',x_beards_bigstache:'Kalın Bıyık',x_beards_chevron:'Şerit Bıyık',x_beards_french:'Fransız Bıyığı',x_beards_handlebar:'Burma Bıyık',x_beards_horseshoe:'Pala Bıyık',x_beards_lampshade:'Abajur Bıyık',x_beards_mustache:'İnce Bıyık',x_beards_walrus:'Mors Bıyığı'};
if(HAS_DL){for(const k of XHAIR){HSTY.push([k,trHair(k)]);HAIRS.push(k);HAIRN[k]=trHair(k)}for(const k of XBEARD)BRD.push([k,BEARDTR[k]||trName(k)])}
const XEARS=dlOf('ears').filter(k=>!/avyon|lykon|zabos/.test(k)),XNOSE=dlOf('nose'),XBROW=dlOf('eyebrows'),XHORN=dlOf('horns'),XBACK=dlOf(['wings','tail']),XGLS=dlOf('facial_eyes');
const EARTR={x_head_ears_big:'Büyük',x_head_ears_down:'Sarkık Elf',x_head_ears_dragon:'Ejder',x_head_ears_elven:'Elf',x_head_ears_hang:'Uzun Sarkık',x_head_ears_long:'Uzun',x_head_ears_medium:'Orta Elf'};
const NOSETR={x_head_nose_button:'Düğme',x_head_nose_big:'Büyük',x_head_nose_elderly:'Yaşlı',x_head_nose_large:'İri',x_head_nose_straight:'Düz'};
var BACKTR={x_wings_feathered:'Tüylü Kanat',x_wings_bat:'Yarasa Kanadı',x_wings_lunar:'Ay Kanadı',x_wings_pixie:'Peri Kanadı',x_wings_pixie_transparent:'Saydam Peri Kanadı',x_wings_dragonfly:'Yusufçuk Kanadı',x_wings_dragonfly_transparent:'Saydam Yusufçuk',x_wings_monarch:'Kelebek Kanadı',x_wings_lizard:'Ejder Kanadı',x_wings_lizard_bat:'Ejder Yarasa Kanadı',x_wings_lizard_alt:'Ejder Kanadı 2',x_tail_cat:'Kedi Kuyruğu',x_tail_wolf:'Kurt Kuyruğu',x_tail_wolf_fluffy:'Tüylü Kurt Kuyruğu',x_tail_lizard:'Kertenkele Kuyruğu',x_tail_lizard_alt:'Kertenkele Kuyruğu 2'};
const XTOP=dlOf(['clothes','vest','dress']),XLEG=dlOf('legs').filter(k=>k!=='x_legs_armour'),XFEET=dlOf('shoes').filter(k=>!/armour|hoofs/.test(k)),XCAPE=dlOf('cape'),XBELT=dlOf(['belt','sash']),XNECK=dlOf(['necklace','neck']);
const TOPTR=k=>((DLC[k]&&DLC[k].n)||k).replace('Longsleeve','Uzun Kollu').replace('Shortsleeve','Kısa Kollu').replace('Sleeveless','Kolsuz').replace('TShirt','Tişört').replace('Tunic','Tunik').replace('Robe','Cübbe').replace('Blouse','Bluz').replace('Vest','Yelek').replace('Corset','Korse').replace('Cardigan','Hırka').replace('laced','bağcıklı').replace('open','açık').replace('Tanktop','Atlet').replace('striped','çizgili').replace('Collared/Formal','Resmi').replace('buttoned','düğmeli').replace(' Buttoned',' düğmeli').replace('Scoop','Geniş Yaka').replace('VNeck','V Yaka').replace('Polo','Polo');
Object.assign(CC,{nose:null,brows:null,horns:null,hornc:'#d8d0b8',back:null,backc:null,glasses:null,wrinkles:0,ears2:null,
 btop:null,blegs:null,bfeet:null,bcape:null,bbelt:null,bneck:null,bbeltc:null,bneckc:null});
// görünüm verisine ekle
{const _clo=ccLookObj;ccLookObj=function(){const o=_clo();Object.assign(o,{nose:CC.nose,brows:CC.brows,horns:CC.horns,hornc:CC.hornc,back:CC.back,backc:CC.backc,glasses:CC.glasses,wrinkles:CC.wrinkles,ears2:CC.ears2,
 base:{top:CC.btop,legs:CC.blegs,feet:CC.bfeet,cape:CC.bcape,belt:CC.bbelt,neck:CC.bneck,beltc:CC.bbeltc,neckc:CC.bneckc}});return o}}
// lookVids: indirilen saç/sakal/yüz parçaları
{const _lv2=lookVids;lookVids=function(L){if(L.head)return _lv2(L);
 const xh=L.hair&&/^x_/.test(L.hair),xb=L.beard&&/^x_/.test(L.beard);
 const L2=Object.assign({},L,{hair:xh?null:L.hair,beard:xb?'none':L.beard});const v=_lv2(L2);
 const hc=hexOf(L.hc,'#5f1f04'),sk=hexOf(L.skin);
 if(xh&&!L.hideHair)v.push(tintVid(L.hair,hc,1.3));
 if(xb&&L.sex==='m')v.push(tintVid(L.beard,hexOf(L.bc||L.hc,'#5f1f04'),1.3));
 if(L.brows)v.push(tintVid(L.brows,hc,1.3));
 if(L.nose)v.push(tintVid(L.nose,sk,1.15));
 if(L.ears2){const i=v.indexOf('ear_elf_light');if(i>=0)v.splice(i,1);v.push(tintVid(L.ears2,sk,1.15))}
 if(L.wrinkles&&MAN.lpc.x_head_wrinkles)v.push(tintVid('x_head_wrinkles',sk,1.15));
 if(L.horns)v.push(tintVid(L.horns,hexOf(L.hornc,'#d8d0b8'),1.25));
 if(L.glasses)v.push(L.glasses);
 if(L.back)v.push(L.backc?tintVid(L.back,L.backc,1.25):L.back);
 return v.filter(x=>MAN.lpc[x])}}
// sekmeler
{const _tab=ccTabHTML;ccTabHTML=function(t){
 const chips=(act,list,cur,names,noneL)=>(noneL?'<button class="chip'+(cur?'':' sel')+'" data-act="'+act+':-">'+noneL+'</button>':'')+list.map(k=>'<button class="chip'+(cur===k?' sel':'')+'" data-act="'+act+':'+k+'">'+esc((names&&names[k])||trName(k))+'</button>').join('');
 if(!HAS_DL)return _tab(t);
 if(t===1){let h=_tab(1);h=h.replace(/<div class="ccrow"><span>Kulak<\/span>[\s\S]*?<\/div>/,'<div class="ccrow"><span>Kulak</span>'+chips('ccears2',XEARS,CC.ears2,EARTR,'İnsan')+'</div>');
  return h+'<div class="ccrow"><span>Burun</span>'+chips('ccnose',XNOSE,CC.nose,NOSETR,'Sade')+'</div><div class="ccrow"><span>Kaş</span>'+chips('ccbrows',XBROW,CC.brows,{x_eyebrows_thin:'İnce',x_eyebrows_thick:'Kalın'},'Sade')+'</div>'+
   '<div class="ccrow"><span>Yaş İzleri</span><button class="chip tg'+(CC.wrinkles?' sel':'')+'" data-act="ccwrink">Kırışıklık</button></div>'+
   '<div class="ccrow"><span>Gözlük / Göz Bandı</span>'+chips('ccgls',XGLS,CC.glasses,{x_facial_eyepatch_left:'Sol Göz Bandı',x_facial_eyepatch_right:'Sağ Göz Bandı',x_facial_glasses_round:'Yuvarlak Gözlük'},'Yok')+'</div>'}
 if(t===2){return '<div class="ccrow"><span>Saç Modeli <small class="mt">('+HSTY.length+')</small></span><div class="hgrid tall">'+HSTY.map(([k,n])=>'<button class="chip'+(CC.hair===k?' sel':'')+'" data-act="cchair:'+k+'">'+esc(n)+'</button>').join('')+'</div></div>'+
   '<div class="ccrow"><span>Saç Rengi</span>'+swatches('cchcx',PAL_HAIR,hexOf(CC.hc))+'</div>'+
   (CC.sex==='m'?'<div class="ccrow"><span>Sakal / Bıyık</span><div class="hgrid">'+BRD.map(([k,n])=>'<button class="chip'+(CC.beard===k?' sel':'')+'" data-act="ccbeard:'+k+'">'+esc(n)+'</button>').join('')+'</div></div>'+
    (CC.beard!=='none'?'<div class="ccrow"><span>Sakal Rengi</span>'+swatches('ccbcx',PAL_HAIR,CC.bcLink?null:CC.bc,'<button class="chip'+(CC.bcLink?' sel':'')+'" data-act="ccbclink">Saçla aynı</button>')+'</div>':''):'')}
 if(t===3){const none=(act,cur,l)=>'<button class="chip'+(cur?'':' sel')+'" data-act="'+act+':-">'+l+'</button>';
  return '<div class="ccrow"><span>Üst Giysi</span><div class="hgrid">'+chips('ccbtop',XTOP,CC.btop,Object.fromEntries(XTOP.map(k=>[k,TOPTR(k)])),'Sınıf Kıyafeti')+'</div>'+swatches('ccdyetop',PAL_CLOTH,CC.dyetop,none('ccdyetop',CC.dyetop,'Doğal'))+'</div>'+
   '<div class="ccrow"><span>Alt Giysi</span><div class="hgrid">'+chips('ccblegs',XLEG,CC.blegs,null,'Pantolon')+'</div>'+swatches('ccdyelegs',PAL_CLOTH,CC.dyelegs,none('ccdyelegs',CC.dyelegs,'Doğal'))+'</div>'+
   '<div class="ccrow"><span>Ayakkabı</span><div class="hgrid">'+chips('ccbfeet',XFEET,CC.bfeet,null,'Basit')+'</div>'+swatches('ccdyefeet',PAL_CLOTH,CC.dyefeet,none('ccdyefeet',CC.dyefeet,'Doğal'))+'</div>'+
   '<div class="ccrow"><span>Pelerin</span>'+chips('ccbcape',XCAPE,CC.bcape,{x_cape_solid:'Düz',x_cape_tattered:'Yırtık'},'Yok')+(CC.bcape?swatches('cccape',PAL_CLOTH,CC.cape,none('cccape',CC.cape,'Doğal')):'')+'</div>'+
   '<div class="ccrow"><span>Kemer</span><div class="hgrid">'+chips('ccbbelt',XBELT,CC.bbelt,null,'Yok')+'</div>'+(CC.bbelt?swatches('ccbbeltc',PAL_CLOTH,CC.bbeltc,none('ccbbeltc',CC.bbeltc,'Doğal')):'')+'</div>'+
   '<div class="ccrow"><span>Boyun</span><div class="hgrid">'+chips('ccbneck',XNECK,CC.bneck,null,'Yok')+'</div>'+(CC.bneck?swatches('ccbneckc',PAL_CLOTH,CC.bneckc,none('ccbneckc',CC.bneckc,'Doğal')):'')+'</div>'}
 if(t===4){return '<div class="ccrow"><span>Boynuz</span>'+chips('cchorns',XHORN,CC.horns,{x_head_horns_curled:'Kıvrık',x_head_horns_backwards:'Geriye'},'Yok')+(CC.horns?swatches('cchornc',PAL_HAIR,CC.hornc):'')+'</div>'+
   '<p class="mt">Kanat ve kuyruklar tüccarlardan alınan gardırop görünümleridir.</p>'}
 return _tab(t)}}
const ccSet=(k,tr)=>v=>{CC[k]=v==='-'?null:(tr?tr(v):v);ccRefresh()};
Object.assign(TITLE_ACTS,{ccears2:ccSet('ears2'),ccnose:ccSet('nose'),ccbrows:ccSet('brows'),ccgls:ccSet('glasses'),cchorns:ccSet('horns'),cchornc:ccSet('hornc'),ccback:ccSet('back'),ccbackc:ccSet('backc'),
 ccbtop:ccSet('btop'),ccblegs:ccSet('blegs'),ccbfeet:ccSet('bfeet'),ccbcape:v=>{CC.bcape=v==='-'?null:v;if(!CC.bcape)CC.cape=null;ccRefresh()},ccbbelt:ccSet('bbelt'),ccbneck:ccSet('bneck'),ccbbeltc:ccSet('bbeltc'),ccbneckc:ccSet('bneckc'),
 ccwrink:()=>{CC.wrinkles=CC.wrinkles?0:1;ccRefresh()}});
// 5. sekme: "Ekler"
if(HAS_DL){const _bc=buildCreator;buildCreator=function(){_bc.apply(this,arguments);const tb=$('creator').querySelector('.cctabs');if(tb&&!tb.querySelector('[data-act="cctab:4"]')){const r=tb.querySelector('.rnd');r.insertAdjacentHTML('beforebegin','<button class="tab'+(CC.tab===4?' on':'')+'" data-act="cctab:4">Ekler</button>');if(CC.tab===4){$('ccPage').innerHTML=ccTabHTML(4)}}}}
// rastgele: yeni parçaları da kat
{const _rnd=TITLE_ACTS.ccrand;TITLE_ACTS.ccrand=function(){const P=a=>a[Math.floor(Math.random()*a.length)];
 const old=ccRefresh;ccRefresh=async()=>{};_rnd();ccRefresh=old;
 if(HAS_DL){if(Math.random()<.6)CC.hair=P(XHAIR);if(CC.sex==='m'&&Math.random()<.4)CC.beard=P(XBEARD);CC.nose=Math.random()<.5?P(XNOSE):null;CC.brows=Math.random()<.6?P(XBROW):null;
  CC.ears2=Math.random()<.2?P(XEARS):null;CC.btop=Math.random()<.7?P(XTOP):null;CC.blegs=Math.random()<.6?P(XLEG):null;CC.bfeet=Math.random()<.6?P(XFEET):null;
  CC.bcape=Math.random()<.35?P(XCAPE):null;CC.bbelt=Math.random()<.4?P(XBELT):null;CC.horns=Math.random()<.08?P(XHORN):null;CC.back=null}
 ccRefresh()}}
/* yeni pencereler genel kapatmaya da uysun; yaratma ekranında ana menü gizlensin */
{const _ca=closeAll;closeAll=function(){_ca.apply(this,arguments);['pSet','pCred','pWard'].forEach(id=>{const P=$(id);if(P)P.classList.remove('open')})}}
{const _ng=TITLE_ACTS.newgame;TITLE_ACTS.newgame=function(){const m=$('tmenu');if(m)m.hidden=true;return _ng.apply(this,arguments)}}
/* ---------------- 4) KARAKTER YARATMA: seçime basınca liste yukarı zıplamasın ---------------- */
{const keyOf=(root,e)=>e.id?'#'+e.id:(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/)[0]:e.tagName)+':'+[...root.querySelectorAll(e.tagName)].indexOf(e);
 const snap=()=>{const r=$('creator');if(!r)return null;const o=[];r.querySelectorAll('*').forEach(e=>{if(e.scrollTop>0||e.scrollLeft>0)o.push([keyOf(r,e),e.tagName,e.scrollTop,e.scrollLeft])});return o};
 const rest=o=>{const r=$('creator');if(!r||!o)return;for(const [k,t,st,sl] of o){let e=null;if(k[0]==='#')e=r.querySelector(k);else{const i=+k.split(':').pop();e=r.querySelectorAll(t)[i]}if(e){e.scrollTop=st;e.scrollLeft=sl}}};
 const _bc=buildCreator;buildCreator=function(){const s=snap();const ret=_bc.apply(this,arguments);rest(s);requestAnimationFrame(()=>rest(s));setTimeout(()=>rest(s),60);return ret};
 const _cr=ccRefresh;ccRefresh=function(){const s=snap();const ret=_cr.apply(this,arguments);rest(s);if(ret&&ret.then)ret.then(()=>rest(s));requestAnimationFrame(()=>rest(s));return ret};
 // sekme değişince en üste; aynı sekmede kal
 document.addEventListener('mousedown',e=>{const b=e.target.closest&&e.target.closest('#creator [data-act]');if(!b)return;const a=b.dataset.act;if(/^cctab:/.test(a))return;const s=snap();setTimeout(()=>rest(s),0);setTimeout(()=>rest(s),80);setTimeout(()=>rest(s),250)},true)}
