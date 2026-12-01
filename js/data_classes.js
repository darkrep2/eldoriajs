'use strict';
/* ================= Sınıf kimlikleri ve yoldaş verileri ================= */
const CLS={
 warrior:{name:'Savaşçı',res:'Öfke',col:'#c0503f',primary:'str',base:{str:10,agi:5,int:3,vit:10},hp:150,mp:55,atk:10,spd:9,style:'melee',arm:'heavy',wpn:['sword','axe','mace'],off:'shield',desc:'Ön safta dövüşen zırhlı kılıç ustası.'},
 mage:{name:'Büyücü',res:'Mana',col:'#4f7fe0',primary:'int',base:{str:3,agi:5,int:12,vit:6},hp:105,mp:110,atk:9,spd:10,style:'cast',arm:'cloth',wpn:['wand'],off:'orb',desc:'Elementleri yöneten büyücü.'},
 ranger:{name:'Okçu',res:'Odak',col:'#4fa85a',primary:'agi',base:{str:4,agi:12,int:4,vit:7},hp:120,mp:75,atk:9,spd:13,style:'shoot',arm:'light',wpn:['bow'],off:'quiver',desc:'Hızlı ve ölümcül avcı.'},
 rogue:{name:'Suikastçı',res:'Enerji',col:'#8a5ad0',primary:'agi',base:{str:5,agi:12,int:3,vit:7},hp:112,mp:70,atk:10,spd:15,style:'melee',arm:'dark',wpn:['dagger'],off:'kama',desc:'Gölgelerden vuran hançer ustası.'},
 cleric:{name:'Rahip',res:'İnanç',col:'#e8d070',primary:'int',base:{str:5,agi:4,int:11,vit:9},hp:130,mp:100,atk:11,spd:9,style:'cast',arm:'holy',wpn:['scepter'],off:'shield',desc:'Işığın hizmetkârı.'},
 lancer:{name:'Mızrakçı',res:'Kararlılık',col:'#d08a3a',primary:'str',base:{str:11,agi:7,int:3,vit:9},hp:140,mp:60,atk:10,spd:11,style:'thrust',arm:'heavy',wpn:['spear'],off:'shield',desc:'Uzun mızrağıyla safları delen savaşçı.'},
 druid:{name:'Druid',res:'Doğa',col:'#6ab04a',primary:'int',base:{str:5,agi:6,int:11,vit:8},hp:125,mp:100,atk:11,spd:10,style:'cast',arm:'nature',wpn:['staff'],off:'totem',desc:'Doğanın sesi.'},
 monk:{name:'Keşiş',res:'Ki',col:'#e09a50',primary:'agi',base:{str:8,agi:11,int:3,vit:8},hp:125,mp:65,atk:10,spd:14,style:'melee',arm:'monk',wpn:['fist'],off:'beads',desc:'Bedenini silaha çeviren dövüşçü.'},
 bloodknight:{name:'Kan Şövalyesi',res:'Kan',col:'#a8243a',primary:'str',base:{str:11,agi:5,int:4,vit:9},hp:145,mp:60,atk:11,spd:9,style:'melee',arm:'heavy',wpn:['sword','axe'],off:'shield',desc:'Kendi kanını silaha çeviren karanlık şövalye.'},
 shaman:{name:'Şaman',res:'Ruh',col:'#38a8a0',primary:'int',base:{str:5,agi:6,int:11,vit:8},hp:125,mp:105,atk:11,spd:10,style:'cast',arm:'nature',wpn:['staff'],off:'totem',desc:'Ataların ruhlarıyla konuşan şaman.'}
};
const SUB={},SUBOF=()=>[];
const SKX={},SK={},PSX={};
for(const cls in CLS)SK[cls]=[];
const SKRANK=5,skRankMul=r=>1+(Math.max(1,r)-1)*.12;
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
