'use strict';
/* ================= ELDORIA v4 — Yaratıklar, bölgeler, görevler =================
   Tüm yaratıklar tek sanat ailesinde (LPC): b = yaratık sayfası, L = insansı görünüş (kahramanla aynı sistem). */
const B1={n:null,pow:1,tgt:'one',w:3};
const ab=(n,pow,o)=>Object.assign({n,pow,tgt:'one',w:2},o||{});
/* ---- İnsansı görünüş yardımcıları ---- */
const LK=(body,head,vis,extra)=>({sex:'m',body,head,vis:(extra||[]).concat(vis||[])});
const orc=(c,g)=>LK('body_'+c,'hd_orc_male_'+c,g);
const gob=(c,g)=>LK('body_'+c,'hd_goblin_'+c,g);
const liz=(c,g)=>LK('body_'+c,'hd_lizard_male_'+c,g,['tl_lizard_'+c]);
const mino=(c,g)=>LK('body_'+c,'hd_minotaur_'+c,g);
const wolfm=(c,g)=>LK('body_'+c,'hd_wolf_male_'+c,g,['tl_wolf_'+c]);
const trl=(c,g)=>LK('body_'+c,'hd_troll_'+c,g);
const vamp=(c,g)=>LK('body_'+c,'hd_vampire_'+c,g);
const skl=g=>LK('bodyx_skeleton','hd_skeleton_skeleton',g);
const zmb=(g,c)=>LK(c?'body_'+c:'bodyx_zombie','hd_zombie_'+(c||'zombie'),g);
const boarm=(c,g)=>LK('body_'+c,'hd_boarman_'+c,g);
const ratm=(c,g)=>LK('body_'+c,'hd_rat_'+c,g);
const frank=(c,g)=>LK('body_'+c,'hd_frankenstein_'+c,g);
const jackL=g=>LK('body_light','hd_jack_jack',g);
const wart=(c,g)=>LK('body_'+c,'hd_wartotaur_'+c,g);
const alien=(c,g)=>LK('body_'+c,'hd_alien_'+c,g);
const demon=(c,g,w)=>LK('body_'+c,'hd_human_male_gaunt_'+c,g,['hn_curled_'+(w||'black'),'wg_batx_'+(w==='red'?'red':'black')]);
const drakin=(c,g)=>LK('body_'+c,'hd_lizard_male_'+c,g,['tl_lizard_'+c,'wg_lizx_'+c]);
const naga=(c,g)=>LK('body_'+c,'hd_lizard_male_'+c,g,['tl_lizard_'+c,'fin_'+(c==='blue'?'blue':c==='green'?'green':'dark_green')]);
const delf=(c,g)=>LK('body_'+c,'hd_human_male_gaunt_'+c,g,['ear_elf_'+c]);
const hum=(sex,skin,hair,hc,g)=>({sex,skin,hair,hc,eyes:'brown',vis:g});
/* ---- Yetenek şablonları ---- */
const A={
 bite:(n,s)=>ab(n||'Parçalayan Diş',1.3,{st:[[s||'bleed',.4,3]]}),
 poison:(n)=>ab(n||'Zehirli Isırık',1.15,{st:[['poison',.6,4]]}),
 charge:(n)=>ab(n||'Ezici Hücum',1.6,{st:[['stun',.25,1]]}),
 howl:(n)=>ab(n||'Uluma',0,{tgt:'self',buff:[['atkup',3]],w:1}),
 web:(n)=>ab(n||'Ağ Fırlat',.6,{proj:'web',st:[['stun',.4,1]],w:1}),
 arrow:(n,el)=>ab(n||'Delici Ok',1.45,{proj:el==='fire'?'firearrow':'arrow',el:el||'phys'}),
 shot:()=>ab(null,1,{proj:'arrow',w:3}),
 bolt:(n,el,pj)=>ab(n,1.35,{el,proj:pj||el,w:3}),
 storm:(n,el,st)=>ab(n,.8,{tgt:'all',el,st:st?[st]:undefined,w:1}),
 heal:(n)=>ab(n||'Şifa',0,{heal:.25,tgt:'self',w:1,max:2}),
 cleave:(n)=>ab(n||'Savuruş',.75,{tgt:'all',w:1}),
 double:(n)=>ab(n||'Çifte Kesik',.75,{hits:2}),
 steal:(n)=>ab(n||'Yankesici',.8,{steal:1,w:1}),
 guard:(n)=>ab(n||'Kalkan Duvarı',0,{tgt:'self',buff:[['defup',3]],w:1}),
 blind:(n)=>ab(n||'Göz Oyma',1,{st:[['blind',.5,3]]}),
 sleep:(n,el)=>ab(n||'Ninni',.6,{el:el||'dark',st:[['sleep',.4,2]],w:1}),
 drain:(n)=>ab(n||'Can Emme',1.3,{el:'dark',st:[['atkdn',.4,3]]}),
 curse:(n)=>ab(n||'Lanet',.7,{tgt:'all',el:'dark',st:[['defdn',.5,3]],w:1}),
 slam:(n,el)=>ab(n||'Yer Sarsıntısı',.85,{tgt:'all',el:el||'earth',st:[['stun',.15,1]],w:1}),
 breath:(n,el,st)=>ab(n,1,{tgt:'all',el,st:st?[st]:undefined,w:1}),
 call:(n,list)=>ab(n||'Yardım Çağır',0,{call:list,cnt:2,w:1,max:2}),
 big:(n,el,st)=>ab(n,2.6,{el:el||'phys',st:st?[st]:undefined,w:1,charge:1})
};
/* ---- Yaratık tanımı: ham değerler + bölgeye göre ad ---- */
const EN={};
const MAT={}; // malzeme adı -> {v:değer}
function M(key,o){EN[key]=Object.assign({hp:1,atk:1,def:1,spd:12,a:[B1]},o);if(o.mat)MAT[o.mat[0]]=MAT[o.mat[0]]||{v:o.mat[2]||1};return key}
/* ================= Bölge tabloları =================
   Her bölge: 6 sıradan yaratık, 2 nadir (adlı) elit, 1 boss. */
const ZT=[];
/* 1 — Yeşilvadi */
ZT.push({ord:1,name:'Yeşilvadi',theme:'meadow',lv:[1,7],music:'wanderer',lore:'Eldoria\'nın kalbindeki huzurlu çayırlar. Son zamanlarda kurtlar ve goblinler köyü tehdit ediyor.',
 mons:[M('wolf',{n:'Gri Kurt',b:'wolf',hp:.85,atk:.95,def:.75,spd:15,weak:['fire'],a:[B1,A.bite('Kurt Dişi')],sfx:'wolf-hit-1',mat:['Kurt Kürkü',.4,2]}),
  M('boar',{n:'Yaban Domuzu',b:'boar',hp:1.25,atk:1,def:1.15,spd:9,weak:['thun'],res:['earth'],a:[B1,A.charge('Toynak Hücumu')],sfx:'tail',mat:['Yaban Domuzu Dişi',.35,3]}),
  M('slime',{n:'Çayır Balçığı',b:'slime',hp:.9,atk:.8,def:.6,spd:8,xp:.8,weak:['fire','thun'],res:['phys'],a:[B1,ab('Yapışkan Sıvı',.8,{st:[['slow',.5,3]]})],sfx:'mud-glob',mat:['Balçık Özü',.45,1]}),
  M('gobspear',{n:'Mızraklı Goblin',L:gob('green',['l_pants_brown','c_leather_brown','sp_spear_iron']),style:'thrust',hp:.85,atk:1,def:.85,spd:13,weak:['fire','holy'],a:[B1,ab('Mızrak Dürtüsü',1.25)],sfx:'spear',mat:['Goblin Kulağı',.35,2]}),
  M('gobthief',{n:'Sinsi Goblin Hırsız',L:gob('olive',['l_pants_black','c_leather_black','w_dagger','h_hood_black']),hp:.75,atk:.95,def:.7,spd:17,weak:['holy'],a:[B1,A.steal(),A.double('Hançer Dansı')],sfx:'dagger-swish',mat:['Goblin Kulağı',.35,2]}),
  M('bee',{n:'Dev Eşekarısı',b:'bee',fly:1,hp:.6,atk:.9,def:.6,spd:19,xp:.8,weak:['fire','wind'],a:[B1,A.poison('İğne')],sfx:'bite',mat:['Arı İğnesi',.4,1]}),
  M('r_grimfang',{n:'Kurtyele, Yalnız Kurt',b:'wolf',hf:'brightness(.55) contrast(1.2)',sc:1.25,rare:1,hp:1.4,atk:1.25,def:1,spd:17,weak:['fire'],a:[B1,A.bite(),A.howl()],sfx:'wolf-growl-1'}),
  M('r_moldra',{n:'Moldra, Çürük Balçık',b:'slime',hf:'hue-rotate(200deg) saturate(1.4)',sc:1.6,rare:1,hp:1.6,atk:1.1,def:.9,spd:8,weak:['fire'],res:['phys'],a:[B1,ab('Asit Fışkırması',.8,{tgt:'all',el:'earth',st:[['poison',.4,3]]})],sfx:'mud-glob'}),
  M('gruknar',{n:'Gruknar Kurtyürek',L:orc('green',['l_plate_iron','c_leather_maroon','sh_leather_brown','f_boots_black','h_horned_steel','w_waraxe','cape_maroon']),sc:1.45,boss:1,hp:9,atk:1.2,def:1.2,spd:13,xp:10,g:8,weak:['ice'],res:['earth'],
   a:[B1,ab('Kurt Saldırısı',1.7,{w:2}),A.call('Sürüyü Çağır',['wolf','gobspear']),A.big('Kanlı Balta')],phase:{at:.5,msg:'Gruknar öfkeyle kükredi!',atk:1.3,spd:3},mm:['wolf'],sig:{slot:'amulet',name:'Kurtyürek Kolyesi',el:'phys'}})],
 rare:['r_grimfang','r_moldra'],boss:'gruknar',
 npcs:[{id:'aldric',n:'Yaşlı Aldric Taşkalp',role:'quest',hi:'Hoş geldin yolcu. Eldoria karanlık günlerden geçiyor. Kadim Yemin bozuldu ve yaratıklar uyanıyor.'},
  {id:'bora',n:'Tüccar Bora Altınel',role:'shop',hi:'İyi mallarım var, bak bakalım. Ama ucuz değil, iyi mal hiç ucuz olmaz.'},
  {id:'demir',n:'Demirci Hasan Örsyumruk',role:'smith',hi:'Eşyalarını güçlendirir, tamir ederim. Bedeli altın, taş ve biraz şans.'},
  {id:'sila',n:'Avcı Sıla Okçiçek',role:'side',hi:'Çayırın her köşesini bilirim. Bana yardım edersen avcı payını alırsın.'},
  {id:'ozan',n:'Gezgin Ozan Yelkovan',role:'lore',hi:'Doğuda Gruknar adlı bir ork şefi kurtlarını topluyor. Onu yenmeden ormana geçemezsin.'}]});
/* 2 — Fısıltılı Orman */
ZT.push({ord:2,name:'Fısıltılı Orman',theme:'forest',lv:[7,13],music:'elvish-theme',lore:'Kadim ağaçların fısıltılarla konuştuğu orman. Şimdi örümcek ağlarıyla boğuluyor.',
 mons:[M('spider',{n:'Ağ Örümceği',b:'spider',hp:.95,atk:1.05,def:.9,spd:14,weak:['fire'],a:[B1,A.poison(),A.web()],sfx:'bite',mat:['Örümcek İpeği',.4,3]}),
  M('lurker',{n:'Yosunlu Pusucu',b:'lurker',hp:1.05,atk:1.1,def:.95,spd:13,weak:['fire'],res:['earth'],a:[B1,A.poison('Yosun Zehri')],sfx:'bite',mat:['Örümcek İpeği',.4,3]}),
  M('flower',{n:'Yamyam Çiçek',b:'flower',hp:1.4,atk:1.05,def:1.1,spd:6,weak:['fire'],res:['earth','thun'],a:[B1,A.sleep('Uyutan Polen','earth'),ab('Sarmaşık Kırbacı',.9,{tgt:'all',el:'earth',w:1})],sfx:'wose-attack',mat:['Yamyam Çiçek Tohumu',.35,4]}),
  M('bandit',{n:'Yol Haydudu',L:hum('m','olive','messy1','black',['l_pants_black','c_leather_black','f_boots_black','h_hood_black','w_saber']),hp:1.1,atk:1.1,def:1,spd:12,a:[B1,A.double(),A.steal()],sfx:'club',mat:['Haydut Nişanı',.35,3]}),
  M('poacher',{n:'Kaçak Avcı',L:hum('m','bronze','plain','darkbrown',['l_pants_forest','c_leather_forest','f_boots_brown','h_feather_forest','b_normal_dark']),style:'shoot',hp:.85,atk:1.15,def:.8,spd:13,a:[A.shot(),A.arrow('Ağır Ok')],sfx:'bow',mat:['Haydut Nişanı',.35,3]}),
  M('bat',{n:'Gece Yarasası',b:'bat',fly:1,hp:.7,atk:.95,def:.7,spd:20,weak:['thun','holy'],a:[B1,A.blind('Kör Eden Çığlık')],sfx:'bat-flapping',mat:['Yarasa Kanadı',.4,2]}),
  M('r_silkmother',{n:'Siyahdul, Ağ Dulu',b:'spider',hf:'brightness(.5) saturate(2)',sc:1.45,rare:1,hp:1.5,atk:1.25,def:1.1,spd:15,weak:['fire'],a:[B1,A.poison(),A.web(),A.call('Yavrular',['spider'])],sfx:'bite'}),
  M('r_redcap',{n:'Kızılbaşlık, Yol Kesen',L:hum('m','light','spiked','redhead',['l_pants_maroon','c_leather_maroon','f_boots_maroon','h_feather_maroon','w_longsword','cape_red']),rare:1,hp:1.45,atk:1.3,def:1.1,spd:14,a:[B1,A.double(),A.big('Ölüm Darbesi')],sfx:'club'}),
  M('arachnea',{n:'Arachnea, Ağların Annesi',b:'spider',hf:'hue-rotate(60deg) saturate(1.6)',sc:2.4,boss:1,hp:12,atk:1.25,def:1.2,spd:13,xp:12,g:9,weak:['fire','holy'],
   a:[B1,ab('Ağ Fırtınası',.8,{tgt:'all',proj:'web',st:[['stun',.3,1]]}),ab('Zehir Bulutu',.9,{tgt:'all',el:'dark',st:[['poison',.8,4]]}),A.call('Yavrularım!',['spider']),A.big('Ölümcül Isırık','phys',['poison',1,4])],
   phase:{at:.5,msg:'Arachnea çılgına döndü!',atk:1.35,spd:4},mm:['spider'],sig:{slot:'chest',name:'Ağ Annesinin İpek Zırhı',el:'dark'}})],
 rare:['r_silkmother','r_redcap'],boss:'arachnea',summon:'eagle',allyQ:['fenra','bandit'],
 npcs:[{id:'selin',n:'Korucu Selin Yaprakgöz',role:'quest',hi:'Orman can çekişiyor. Ağların kaynağı Arachnea; o ölmeden ağlar çözülmez.'},
  {id:'kerem',n:'Gezgin Kerem Tuzlu',role:'shop',hi:'Kamp ateşinin yanında alışveriş, en güvenlisi.'},
  {id:'ayla',n:'Demirci Ayla Kıvılcım',role:'smith',hi:'Orman çeliği sağlamdır, ama bakım ister.'},
  {id:'dorukan',n:'Oduncu Dorukan',role:'side',hi:'Baltam bu ağaçlara alıştı, ama yaratıklara değil.'},
  {id:'fenra',n:'Fenra Solveig',role:'ally',ally:'fenra',hi:'Haydutlar tapınağımı yağmaladı. Bana yardım edersen ışığım yolunu aydınlatsın.'}]});
/* 3 — Kemik Mağaraları */
ZT.push({ord:4,name:'Kemik Mağaraları',theme:'cave',lv:[13,19],music:'underground',lore:'Dağların altındaki eski mezarlar. Ölüler artık uyumuyor.',
 mons:[M('skel',{n:'İskelet Savaşçı',L:skl(['w_arming_iron','s_wood']),hp:1.15,atk:1.1,def:1.2,spd:10,weak:['holy','earth'],res:['dark','ice'],a:[B1,ab('Kemik Kılıç',1.35)],sfx:'skeleton-hit-1',mat:['Kadim Kemik',.45,2]}),
  M('skarch',{n:'İskelet Okçu',L:skl(['h_hood_black','b_normal_dark']),style:'shoot',hp:.85,atk:1.15,def:.9,spd:13,weak:['holy','earth'],res:['dark','ice'],a:[A.shot(),A.arrow('Kemik Ok')],sfx:'bow',mat:['Kadim Kemik',.45,2]}),
  M('zombie',{n:'Mezarsızlar',L:zmb(['l_pants_brown','c_shirt_brown']),hp:1.4,atk:1,def:.9,spd:6,weak:['fire','holy'],res:['dark','ice'],a:[B1,ab('Çürük Pençe',1.2,{st:[['poison',.4,3]]})],sfx:'zombie-attack',mat:['Mezar Toprağı',.4,2]}),
  M('ghost',{n:'Ağıtçı Hayalet',b:'ghost',ghost:1,fly:1,hp:.8,atk:1.15,def:.7,spd:14,weak:['holy','fire'],res:['phys','dark'],a:[B1,A.sleep('Ağıt'),A.drain('Ruh Emme')],sfx:'wail',mat:['Hayalet Özü',.35,4]}),
  M('cbat',{n:'Vampir Yarasa',b:'bat',hf:'hue-rotate(110deg) saturate(1.5)',fly:1,hp:.75,atk:1,def:.7,spd:20,weak:['holy','thun'],a:[B1,A.drain('Kan Emme')],sfx:'bat-flapping',mat:['Yarasa Kanadı',.4,2]}),
  M('eyeball',{n:'Bakan Göz',b:'eyeball',fly:1,hp:.85,atk:1.2,def:.75,spd:12,weak:['holy','thun'],res:['dark'],a:[ab('Bakış Işını',1.3,{el:'dark',proj:'dark',w:3}),ab('Lanetli Bakış',.6,{st:[['atkdn',.6,3]],w:1})],sfx:'magic-dark',mat:['Göz Taşı',.3,4]}),
  M('r_wight',{n:'Soğukel, Mezar Bekçisi',b:'wight',sc:1.4,rare:1,hp:1.6,atk:1.3,def:1.25,spd:11,weak:['holy'],res:['dark','ice'],a:[B1,ab('Buz Dokunuşu',1.3,{el:'ice',st:[['freeze',.3,1]]}),A.curse()],sfx:'skeleton-hit-1'}),
  M('r_bonelord',{n:'Kafatası Kaptan Rhaz',L:skl(['h_horned_steel','c_chain','w_longsword','s_kitegray','cape_black']),rare:1,hp:1.5,atk:1.3,def:1.3,spd:11,weak:['holy'],res:['dark','ice'],a:[B1,A.cleave(),A.guard()],sfx:'skeleton-hit-1'}),
  M('mortis',{n:'Mortis, Kemik Lordu',L:skl(['c_robe_black','h_crown_gold','m_s_dark','cape_purple','sh_mantal_black']),style:'cast',sc:1.5,boss:1,hp:13,atk:1.3,def:1.25,spd:12,xp:13,g:10,weak:['holy'],res:['dark','ice','phys'],
   a:[ab('Kemik Mızrağı',1.4,{el:'dark',proj:'bone',w:3}),A.curse('Mezar Laneti'),A.call('Ölüleri Kaldır',['skel','skarch']),A.big('Ölüm Nefesi','dark',['atkdn',.8,3])],
   phase:{at:.5,msg:'Mortis\'in kemikleri karanlıkla kaplandı!',atk:1.3,spd:3},mm:['skel'],sig:{slot:'weapon',name:'Kemik Lordunun Asası',el:'dark'}})],
 rare:['r_wight','r_bonelord'],boss:'mortis',summon:'guardian',allyQ:['brug','skel'],
 npcs:[{id:'mirel',n:'Rahip Mirel Ak',role:'quest',hi:'Mortis, Kemik Lordu, ölüleri uyandırdı. Bu lanet bitmeli.'},
  {id:'zeki',n:'Hurdacı Zeki Pasparmak',role:'shop',hi:'Mağaradan çıkan her şeyi alır, iyisini satarım.'},
  {id:'gurol',n:'Cüce Gürol Kayaçekiç',role:'smith',hi:'Cüce örsünde dövülmüş, kırılmaz. Neredeyse.'},
  {id:'tilda',n:'Madenci Tilda Fenerci',role:'side',hi:'Madenci arkadaşlarım tünellerde kayboldu. Aşağısı yaratık dolu.'},
  {id:'brug',n:'Sir Brug Ironwall',role:'ally',ally:'brug',hi:'Kardeşlerim bu mağarada iskelete döndü. Onları huzura kavuştur, kalkanım senin olsun.'}]});
/* 4 — Kumul Çölü */
ZT.push({ord:6,name:'Kumul Çölü',theme:'desert',lv:[19,25],music:'knolls',lore:'Sonu görünmeyen kızgın kumlar. Rüzgârda bir cinin kahkahası yankılanıyor.',
 mons:[M('snake',{n:'Kumyılanı',b:'snake',hf:'hue-rotate(-50deg) saturate(1.3)',hp:.85,atk:1.1,def:.8,spd:16,weak:['ice'],res:['fire'],a:[B1,A.poison('Kum Zehri')],sfx:'hiss',mat:['Yılan Derisi',.4,4]}),
  M('worm',{n:'Kum Solucanı',b:'worm',hp:1.5,atk:1.05,def:1.1,spd:7,weak:['ice'],res:['earth','fire'],a:[B1,A.slam('Kum Çöküşü')],sfx:'tail',mat:['Solucan Dişi',.35,4]}),
  M('raider',{n:'Kızılkum Yağmacısı',L:hum('m','brown','plain','black',['l_pants_maroon','c_tabard_maroon','f_boots_brown','h_hood_maroon','w_saber']),hp:1.1,atk:1.15,def:1,spd:13,weak:['ice'],a:[B1,A.double(),A.steal()],sfx:'club',mat:['Yağmacı Peçesi',.35,4]}),
  M('burner',{n:'Alev Kabilesi Ateşçisi',L:hum('m','bronze','spiked','black',['l_pants_black','c_robe_red','m_crystal_orange']),style:'cast',hp:.85,atk:1.3,def:.75,spd:12,weak:['ice'],res:['fire'],a:[A.bolt('Ateş Topu','fire'),A.storm('Alev Halkası','fire',['burn',.4,3])],sfx:'fire',mat:['Kor Tozu',.35,4]}),
  M('jackal',{n:'Çakal Adam',L:wolfm('fur_tan',['l_pants_brown','sp_spear_iron']),style:'thrust',hp:1,atk:1.15,def:.9,spd:15,weak:['ice'],a:[B1,A.bite('Çakal Dişi')],sfx:'wolf-hit-1',mat:['Çakal Postu',.4,3]}),
  M('mummy',{n:'Sargılı Firavun Muhafızı',L:zmb(['c_robe_white','h_hood_gray','sp_spear_gold']),style:'thrust',hp:1.4,atk:1.05,def:1.2,spd:8,weak:['fire','holy'],res:['dark','earth'],a:[B1,A.curse('Firavun Laneti')],sfx:'zombie-attack',mat:['Mezar Toprağı',.4,2]}),
  M('r_scorch',{n:'Kavurga, Kum Kralı',b:'snake',hf:'hue-rotate(-90deg) saturate(2) brightness(1.2)',sc:1.7,rare:1,hp:1.6,atk:1.3,def:1.1,spd:16,weak:['ice'],res:['fire'],a:[B1,A.poison(),A.breath('Kızgın Nefes','fire',['burn',.4,3])],sfx:'hiss'}),
  M('r_sahir',{n:'Sahir, Kum Büyücüsü',L:delf('blue',['c_robe_blue','h_wizard_blue','m_diamond_gold']),style:'cast',rare:1,hp:1.3,atk:1.45,def:1,spd:15,weak:['earth'],res:['wind'],a:[A.bolt('Kum Oku','wind','wind'),A.storm('Kum Fırtınası','wind',['blind',.5,3])],sfx:'magic-dark'}),
  M('zahrazar',{n:'Zahrazar, Kum Fırtınası Cini',L:alien('blue',['c_robe_purple','h_crown_gold','m_crystal_purple','sh_mantal_lavender','n_gem_purple']),style:'cast',sc:1.6,fly:1,boss:1,hp:15,atk:1.35,def:1.2,spd:14,xp:14,g:12,weak:['ice','holy'],res:['fire','wind','earth'],acts:2,
   a:[A.bolt('Cin Ateşi','fire'),A.storm('Kum Hortumu','wind',['blind',.5,3]),A.call('Kumdan Doğanlar',['snake','raider']),A.big('Çöl Gazabı','wind',['stun',.6,1])],
   phase:{at:.5,msg:'Zahrazar kum fırtınasına dönüştü!',atk:1.3,spd:4},mm:['raider'],sig:{slot:'ring',name:'Cin Mührü',el:'wind'}})],
 rare:['r_scorch','r_sahir'],boss:'zahrazar',summon:'efreet',allyQ:['zeph','raider'],
 npcs:[{id:'yasmin',n:'Kervancı Yasmin Serap',role:'quest',hi:'Çöl acımasızdır yabancı. Zahrazar kervanlarımızı kumlara gömüyor.'},
  {id:'kadir',n:'Su Satıcısı Kadir',role:'shop',hi:'Su ve iksir, çölde altından değerli.'},
  {id:'selim',n:'Demirci Selim Kızgınörs',role:'smith',hi:'Kızgın kumda dövülen çelik.'},
  {id:'nehar',n:'Arkeolog Nehar Taşokur',role:'side',hi:'Bu kumların altında koca bir krallık yatıyor. Ama mezar bekçileri pek misafirperver değil.'},
  {id:'zeph',n:'Zeph Shadowstep',role:'ally',ally:'zeph',hi:'Çöl yağmacıları ganimetimi çaldı. Bana yardım et, hançerim senin olsun.'}]});
/* 5 — Zehirli Bataklık */
ZT.push({ord:8,name:'Zehirli Bataklık',theme:'swamp',lv:[25,31],music:'into_the_shadows',lore:'Sisli ve çürümüş bataklık. Suyun altından dev bir göz izliyor.',
 mons:[M('saur',{n:'Pullu Kertenkele',L:liz('green',['l_pants_forest','sp_spear_iron']),style:'thrust',hp:1,atk:1.1,def:.95,spd:14,weak:['ice'],res:['earth'],a:[B1,ab('Zehirli Mızrak',1.2,{st:[['poison',.5,3]]})],sfx:'spear',mat:['Kertenkele Pulu',.4,4]}),
  M('augur',{n:'Bataklık Şamanı',L:liz('dark_green',['c_robe_forestgreen','m_gnarled_dark']),style:'cast',hp:.85,atk:1.3,def:.8,spd:12,weak:['ice','fire'],res:['earth','thun'],a:[A.bolt('Şimşek Çağrısı','thun'),A.heal('Bataklık Şifası')],sfx:'magic-dark',mat:['Kertenkele Pulu',.4,4]}),
  M('frog',{n:'Kurbağa Adam',b:'frogman',hp:1.15,atk:1.05,def:1,spd:13,weak:['ice','thun'],res:['earth'],a:[B1,ab('Dil Kırbacı',1.2,{st:[['slow',.5,3]]})],sfx:'mud-glob',mat:['Kurbağa Bezi',.4,4]}),
  M('bogzomb',{n:'Batık Ölü',L:zmb(['l_pants_forest','c_shirt_forest'],'zombie_green'),hp:1.45,atk:1.05,def:.95,spd:6,weak:['fire','holy'],res:['dark','ice'],a:[B1,ab('Çürük Nefes',.8,{tgt:'all',el:'dark',st:[['poison',.4,3]],w:1})],sfx:'zombie-attack',mat:['Mezar Toprağı',.4,2]}),
  M('mudboar',{n:'Çamurtoynak',b:'mudboar',hp:1.5,atk:1.1,def:1.3,spd:9,weak:['thun'],res:['earth','phys'],a:[B1,A.charge('Çamur Hücumu')],sfx:'tail',mat:['Yaban Domuzu Dişi',.35,3]}),
  M('swslime',{n:'Bataklık Balçığı',b:'slime',hf:'hue-rotate(60deg) brightness(.7)',hp:1.1,atk:.95,def:.8,spd:8,weak:['fire'],res:['phys','earth'],a:[B1,ab('Zehir Damlası',.9,{st:[['poison',.6,4]]})],sfx:'mud-glob',mat:['Balçık Özü',.45,1]}),
  M('r_hagra',{n:'Cadı Hagra',L:frank('zombie_green',['c_robe_black','h_wizard_black','m_gnarled_dark']),style:'cast',rare:1,hp:1.4,atk:1.45,def:1.05,spd:13,weak:['fire','holy'],res:['dark','earth'],a:[A.bolt('Cadı Ateşi','dark'),A.curse('Kara Büyü'),A.sleep('Uyku Laneti')],sfx:'magic-dark'}),
  M('r_kroak',{n:'Kroak, Gölün Dişi',b:'frogman',hf:'hue-rotate(190deg) saturate(1.5)',sc:1.5,rare:1,hp:1.7,atk:1.3,def:1.2,spd:13,weak:['thun'],res:['earth','ice'],a:[B1,A.charge('Dev Sıçrayış'),A.slam('Göl Dalgası','ice')],sfx:'mud-glob'}),
  M('vorgath',{n:'Vorgath, Bataklığın Açlığı',b:'worm',hf:'hue-rotate(70deg) saturate(1.2) brightness(.8)',sc:2.6,boss:1,hp:16,atk:1.4,def:1.3,spd:11,xp:15,g:13,weak:['fire','thun'],res:['earth','ice','dark'],acts:2,
   a:[B1,ab('Yutma',1.7,{st:[['stun',.3,1]],w:2}),A.breath('Zehir Seli','earth',['poison',.8,4]),A.call('Bataklığın Çocukları',['frog','swslime']),A.big('Kökten Sarsıntı','earth',['stun',.5,1])],
   phase:{at:.5,msg:'Vorgath bataklığın dibinden yeniden yükseldi!',atk:1.3,spd:3},mm:['frog'],sig:{slot:'legs',name:'Açlığın Pulları',el:'earth'}})],
 rare:['r_hagra','r_kroak'],boss:'vorgath',
 npcs:[{id:'moru',n:'Şifacı Moru Sazlık',role:'quest',hi:'Bataklık zehirleniyor. Kaynağı derinlerdeki Vorgath.'},
  {id:'pek',n:'Kamışçı Pek',role:'shop',hi:'Panzehir ve daha fazlası.'},
  {id:'necla',n:'Demirci Necla Pasyemez',role:'smith',hi:'Pas tutmaz eşya mı? Bende var.'},
  {id:'yaran',n:'Sal Ustası Yaran',role:'side',hi:'Salımla bataklığı geçerim ama yaratıklar salımı yiyor!'},
  {id:'otacı',n:'Otacı Neva Kökbilir',role:'lore',hi:'Bataklığın her otu bir ilaç, her yaratığı bir zehir.'}]});
/* 6 — Kızıl Kanyon */
ZT.push({ord:9,name:'Kızıl Kanyon',theme:'canyon',lv:[31,37],music:'northerners',lore:'Kana boyanmış kayalıklar. Ork lejyonları burada toplanıyor.',
 mons:[M('orcg',{n:'Ork Savaşçı',L:orc('dark_green',['l_pants_black','c_leather_black','sh_leather_brown','f_boots_black','w_waraxe']),hp:1.2,atk:1.2,def:1.1,spd:11,weak:['ice'],a:[B1,A.cleave('Balta Savuruşu'),A.howl('Savaş Naraları')],sfx:'orc-hit-1',mat:['Ork Dişi',.4,5]}),
  M('orca',{n:'Ork Okçu',L:orc('green',['l_pants_brown','c_leather_brown','b_recurve_medium']),style:'shoot',hp:.9,atk:1.2,def:.85,spd:13,weak:['ice'],a:[A.shot(),A.arrow('Ateşli Ok','fire')],sfx:'bow',mat:['Ork Dişi',.4,5]}),
  M('orcsh',{n:'Kafatası Ork Şamanı',L:orc('pale_green',['c_robe_brown','m_gnarled_medium','n_cross_bronze_green']),style:'cast',hp:.9,atk:1.3,def:.85,spd:12,weak:['ice','holy'],a:[A.bolt('Kan Ateşi','fire'),A.heal('Kabile Şifası')],sfx:'magic-dark',mat:['Şaman Totemi',.3,6]}),
  M('mino',{n:'Kızılboynuz Minotor',L:mino('fur_copper',['l_pants_maroon','g_brown','sp_halberd']),style:'thrust',hp:1.6,atk:1.25,def:1.2,spd:9,weak:['ice'],res:['earth'],a:[B1,A.charge('Boynuz Hücumu'),A.slam()],sfx:'orc-hit-1',mat:['Minotor Boynuzu',.3,6]}),
  M('trollw',{n:'Kaya Trolü',L:trl('taupe',['l_pants_brown','w_mace']),hp:1.7,atk:1.15,def:1.35,spd:7,weak:['fire'],res:['earth','phys'],a:[B1,A.heal('Yenilenme'),ab('Kaya Fırlat',1.4,{proj:'stone'})],sfx:'troll-hit-1',mat:['Trol Kanı',.3,6]}),
  M('vulture',{n:'Leşçi Akbaba',b:'bat',hf:'sepia(1) saturate(2) hue-rotate(-20deg)',sc:1.3,fly:1,hp:.8,atk:1.05,def:.75,spd:19,weak:['thun','wind'],a:[B1,A.blind('Gaga Darbesi')],sfx:'bat-flapping',mat:['Yarasa Kanadı',.4,2]}),
  M('r_gorza',{n:'Gorza, Kemik Kıran',L:orc('olive',['l_plate_iron','c_plate_iron','h_horned_steel','w_waraxe','sh_plate_steel']),sc:1.25,rare:1,hp:1.8,atk:1.4,def:1.3,spd:11,weak:['ice'],a:[B1,A.cleave(),A.big('Kemik Kıran')],sfx:'orc-hit-1'}),
  M('r_toros',{n:'Toros, Kanyonun Boğası',L:mino('fur_black',['l_plate_iron','c_legion_bronze','sp_halberd']),style:'thrust',sc:1.3,rare:1,hp:1.9,atk:1.35,def:1.3,spd:10,weak:['ice'],res:['earth'],a:[B1,A.charge(),A.slam()],sfx:'orc-hit-1'}),
  M('karnag',{n:'Karnag Kanbalta, Savaş Ağası',L:wart('fur_brown',['l_plate_steel','c_plate_steel','sh_plate_steel','g_steel','h_horned_gold','w_waraxe','cape_red']),sc:1.6,boss:1,hp:17,atk:1.45,def:1.35,spd:13,xp:16,g:14,weak:['ice'],res:['earth','phys'],acts:2,
   a:[B1,A.cleave('Kızıl Savuruş'),A.howl('Lejyon Naraları'),A.call('Lejyonu Çağır',['orcg','orca']),A.big('Kanlı Kıyamet','phys',['bleed',.8,3])],
   phase:{at:.5,msg:'Karnag kanlı bir öfkeye kapıldı!',atk:1.35,spd:4},mm:['orcg'],sig:{slot:'weapon',name:'Kanbalta',el:'phys'}})],
 rare:['r_gorza','r_toros'],boss:'karnag',summon:'golem',allyQ:['lyra','orca'],
 npcs:[{id:'brann',n:'Komutan Brann Çelikyürek',role:'quest',hi:'Karnag\'ın lejyonu krallığa yürümek üzere. Onları burada durdurmalıyız.'},
  {id:'tula',n:'Seyyar Tüccar Tula',role:'shop',hi:'Savaş varsa, ticaret de var.'},
  {id:'kaan',n:'Demirci Kaan Ateşdöven',role:'smith',hi:'Ork baltalarına dayanan zırhlar.'},
  {id:'izci',n:'İzci Yağız Kartalgöz',role:'side',hi:'Ork devriyelerinin yerlerini biliyorum. Bir eli olan biri lazım.'},
  {id:'lyra',n:'Lyrael Silverbough',role:'ally',ally:'lyra',hi:'Orklar ormanımı yaktı. İntikam için birlikte savaşalım.'}]});
/* 7 — Donmuş Zirve */
ZT.push({ord:11,name:'Donmuş Zirve',theme:'snow',lv:[37,43],music:'northern_mountains',lore:'Sonsuz kışın hüküm sürdüğü dağlar. Kraliçe Nivara buzdan sarayında bekliyor.',
 mons:[M('rimehound',{n:'Kırağı Tazısı',b:'rimehound',hp:1,atk:1.15,def:.95,spd:17,weak:['fire'],res:['ice'],a:[B1,A.bite('Donduran Isırık','freeze')],sfx:'wolf-growl-1',mat:['Kırağı Postu',.4,6]}),
  M('bear',{n:'Kutup Ayısı',b:'bear',hp:1.8,atk:1.3,def:1.25,spd:9,xp:1.3,weak:['fire'],res:['ice'],a:[B1,A.bite('Ayı Pençesi','bleed'),A.howl('Kükreme')],sfx:'bite',mat:['Ayı Postu',.35,7]}),
  M('yeti',{n:'Karakış Yetisi',L:wolfm('fur_white',['l_pants_gray','w_mace']),sc:1.2,hp:1.6,atk:1.25,def:1.2,spd:10,weak:['fire'],res:['ice'],a:[B1,ab('Kar Topu',1.3,{el:'ice',proj:'stone'}),A.slam('Çığ','ice')],sfx:'troll-hit-1',mat:['Yeti Kılı',.35,7]}),
  M('icetroll',{n:'Buzul Trolü',L:trl('blue',['l_pants_navy','w_mace']),hp:1.75,atk:1.2,def:1.3,spd:8,weak:['fire'],res:['ice'],a:[B1,A.heal('Yenilenme'),ab('Buz Kayası',1.4,{el:'ice',proj:'stone'})],sfx:'troll-hit-1',mat:['Trol Kanı',.3,6]}),
  M('smage',{n:'Kırağı Büyücüsü',L:delf('blue',['c_robe_white','h_wizard_white','m_crystal_blue']),style:'cast',hp:.9,atk:1.35,def:.8,spd:13,weak:['fire','thun'],res:['ice'],a:[A.bolt('Buz Mızrağı','ice'),A.storm('Kar Fırtınası','ice',['freeze',.2,1])],sfx:'magic-dark',mat:['Buz Kristali',.35,6]}),
  M('frostghost',{n:'Donmuş Ruh',b:'ghost',hf:'hue-rotate(140deg) brightness(1.2)',ghost:1,fly:1,hp:.85,atk:1.2,def:.8,spd:15,weak:['fire','holy'],res:['ice','phys'],a:[B1,A.drain('Soğuk Nefes')],sfx:'wail',mat:['Hayalet Özü',.35,4]}),
  M('r_frostfang',{n:'Buzdiş, Sürü Atası',b:'rimehound',hf:'brightness(1.3) saturate(.4)',sc:1.4,rare:1,hp:1.7,atk:1.35,def:1.15,spd:18,weak:['fire'],res:['ice'],a:[B1,A.bite('Donduran Isırık','freeze'),A.howl(),A.call('Sürü',['rimehound'])],sfx:'wolf-growl-1'}),
  M('r_hrimnir',{n:'Hrimnir, Dağ Devi',L:trl('fur_white',['l_plate_iron','c_plate_iron','h_horned_steel','w_waraxe']),sc:1.4,rare:1,hp:2,atk:1.35,def:1.4,spd:8,weak:['fire'],res:['ice','phys'],a:[B1,A.slam('Çığ Darbesi','ice'),A.heal()],sfx:'troll-hit-1'}),
  M('nivara',{n:'Nivara, Buzul Kraliçesi',L:vamp('blue',['c_robe_white','h_crown_blue','m_crystal_blue','cape_white','sh_mantal_gray','n_gem_blue']),style:'cast',sc:1.55,boss:1,hp:19,atk:1.45,def:1.3,spd:13,xp:17,g:15,weak:['fire','thun'],res:['ice'],acts:2,
   a:[A.bolt('Kristal Mızrak','ice'),A.storm('Sonsuz Kış','ice',['freeze',.35,1]),A.call('Buz Muhafızları',['icetroll']),A.big('Mutlak Sıfır','ice',['freeze',.7,1])],
   phase:{at:.5,msg:'Nivara\'nın sarayı titredi, buz her yeri sardı!',atk:1.3,spd:3},mm:['smage'],sig:{slot:'helm',name:'Buzul Tacı',el:'ice'}})],
 rare:['r_frostfang','r_hrimnir'],boss:'nivara',summon:'fairy',allyQ:['torvald','yeti'],
 npcs:[{id:'thorn',n:'Dağcı Thorn Karyürek',role:'quest',hi:'Zirvede kış hiç bitmiyor. Kraliçe her şeyi dondurdu.'},
  {id:'lisa',n:'Kürkçü Lisa',role:'shop',hi:'Sıcak tutan her şey burada.'},
  {id:'ulf',n:'Demirci Ulf Buzçekiç',role:'smith',hi:'Buz kadar sert, ateş kadar keskin.'},
  {id:'kara',n:'Kızak Sürücüsü Kara Ayaz',role:'side',hi:'Köpeklerim kurtlardan korkuyor. Ben de.'},
  {id:'torvald',n:'Torvald Rimeaxe',role:'ally',ally:'torvald',hi:'Yetiler köyümü yerle bir etti! Baltam intikam için susadı.'}]});
/* 8 — Fırtına Kıyısı */
ZT.push({ord:13,name:'Fırtına Kıyısı',theme:'coast',lv:[43,49],music:'traveling_minstrels',lore:'Dalgaların kayaları dövdüğü kıyı. Gemiler bir bir batıyor.',
 mons:[M('naga',{n:'Dalgapul Naga',L:naga('blue',['c_leather_black','sp_trident_iron']),style:'thrust',hp:1.1,atk:1.2,def:1,spd:14,weak:['thun'],res:['ice'],a:[B1,ab('Üç Çatal',1.3,{hits:1}),A.storm('Dalga','ice',['slow',.4,3])],sfx:'spear',mat:['Deniz Pulu',.4,7]}),
  M('merf',{n:'Mercan Savaşçısı',L:naga('green',['c_legion_bronze','s_roundgold','w_arming_steel']),hp:1.25,atk:1.15,def:1.2,spd:12,weak:['thun'],res:['ice'],a:[B1,A.guard(),A.double()],sfx:'club',mat:['Deniz Pulu',.4,7]}),
  M('pirate',{n:'Karabayrak Korsanı',L:hum('m','olive','messy1','black',['l_pants_navy','c_shirt_maroon','f_boots_black','h_feather_black','w_saber']),hp:1.05,atk:1.2,def:.95,spd:14,a:[B1,A.double('Pala Dansı'),A.steal('Ganimet')],sfx:'club',mat:['Korsan Altını',.3,10]}),
  M('pratman',{n:'Gemi Faresi',L:ratm('fur_grey',['l_pants_brown','w_dagger']),hp:.8,atk:1.05,def:.8,spd:18,weak:['fire'],a:[B1,ab('Veba Isırığı',1.1,{st:[['poison',.6,4]]})],sfx:'bite',mat:['Fare Kuyruğu',.4,3]}),
  M('seaslime',{n:'Tuzlu Balçık',b:'slime',hf:'hue-rotate(80deg) saturate(1.2)',hp:1.15,atk:1,def:.85,spd:9,weak:['thun'],res:['phys','ice'],a:[B1,ab('Tuz Fışkırması',.85,{tgt:'all',el:'ice',w:1})],sfx:'mud-glob',mat:['Balçık Özü',.45,1]}),
  M('gull',{n:'Fırtına Martısı',b:'bat',hf:'grayscale(1) brightness(1.6)',fly:1,hp:.75,atk:1.05,def:.7,spd:21,weak:['thun'],res:['wind'],a:[B1,A.blind('Pike')],sfx:'bat-flapping',mat:['Fırtına Tüyü',.4,6]}),
  M('r_redbeard',{n:'Kaptan Kızılsakal',L:hum('m','light','long','redhead',['l_pants_maroon','c_tabard_maroon','f_boots_black','h_feather_maroon','w_saber','cape_red']),rare:1,hp:1.6,atk:1.4,def:1.15,spd:15,a:[B1,A.double('Pala Fırtınası'),A.call('Tayfalar',['pirate'])],sfx:'club'}),
  M('r_kalyps',{n:'Kalyps, Mercan Cadısı',L:naga('dark_green',['c_robe_teal','m_crystal_green','h_crown_blue']),style:'cast',rare:1,hp:1.4,atk:1.5,def:1.05,spd:14,weak:['thun'],res:['ice'],a:[A.bolt('Su Mızrağı','ice','water'),A.sleep('Siren Şarkısı','wind'),A.heal()],sfx:'magic-dark'}),
  M('thalassor',{n:'Thalassor, Derinlerin Efendisi',L:naga('blue',['c_plate_gold','sh_plate_gold','h_crown_gold','sp_trident_gold','cape_teal']),style:'thrust',sc:1.75,boss:1,hp:20,atk:1.5,def:1.35,spd:12,xp:18,g:16,weak:['thun'],res:['ice','fire','phys'],acts:2,
   a:[B1,A.storm('Gelgit Dalgası','ice',['slow',.5,3]),A.call('Derinlerin Muhafızları',['naga','merf']),A.big('Girdap','wind',['stun',.6,1])],
   phase:{at:.5,msg:'Deniz kabardı, Thalassor fırtınayı çağırdı!',atk:1.3,spd:4},mm:['naga'],sig:{slot:'offhand',name:'Derinlerin Kalkanı',el:'ice'}})],
 rare:['r_redbeard','r_kalyps'],boss:'thalassor',summon:'leviathan',
 npcs:[{id:'marin',n:'Kaptan Marin Poyraz',role:'quest',hi:'Thalassor uyandı. Tek bir gemi bile limana dönemiyor.'},
  {id:'deniz',n:'Balıkçı Deniz İnci',role:'shop',hi:'Denizin hazinelerini satarım.'},
  {id:'poyraz',n:'Demirci Lodos',role:'smith',hi:'Tuz yemez çelik.'},
  {id:'feneri',n:'Fenerci Ihlamur',role:'side',hi:'Fenerim söndü sönecek. Korsanlar yağımı çaldı!'},
  {id:'serap',n:'Dalgıç Serap',role:'lore',hi:'Derinlerde batık bir şehir var. Ve onun efendisi uyandı.'}]});
/* 9 — Lanetli Krallık */
ZT.push({ord:15,name:'Lanetli Krallık',theme:'cursed',lv:[49,55],music:'the_king_is_dead',lore:'Bir zamanlar parlak bir krallıktı. Şimdi ölümsüz bir kralın gölgesinde çürüyor.',
 mons:[M('dknight',{n:'Kararmış Şövalye',L:skl(['c_plate_iron','l_plate_iron','h_greathelm_steel','w_longsword','s_kitegray','cape_black']),hp:1.4,atk:1.25,def:1.4,spd:10,weak:['holy'],res:['dark','ice','phys'],a:[B1,A.guard(),A.big('Ölüm Darbesi','dark')],sfx:'skeleton-hit-1',mat:['Lanetli Çelik',.3,9]}),
  M('vampire',{n:'Kanlı Kont Vasalı',L:vamp('light',['c_tabard_black','l_pants_black','f_boots_black','w_saber','cape_maroon']),hp:1.15,atk:1.3,def:1.05,spd:15,weak:['holy','fire'],res:['dark'],a:[B1,A.drain('Kan Öpücüğü'),A.sleep('Büyüleyici Bakış')],sfx:'bite',mat:['Vampir Dişi',.3,9]}),
  M('necro',{n:'Mezar Fısıltıcısı Nekromans',L:hum('m','light','long','platinum',['c_robe_black','h_hood_black','m_s_dark']),style:'cast',hp:.9,atk:1.4,def:.85,spd:12,weak:['holy'],res:['dark'],a:[A.bolt('Ölüm Oku','dark'),A.call('Ölüleri Kaldır',['zombie2']),A.curse()],sfx:'magic-dark',mat:['Kara Ruh Taşı',.3,10]}),
  M('zombie2',{n:'Lanetli Köylü',L:zmb(['l_pants_brown','c_shirt_gray']),hp:1.35,atk:1.05,def:.95,spd:6,weak:['fire','holy'],res:['dark','ice'],a:[B1,ab('Isırık',1.2,{st:[['poison',.4,3]]})],sfx:'zombie-attack',mat:['Mezar Toprağı',.4,2]}),
  M('wraith',{n:'Feryatçı Ruh',b:'ghost',hf:'hue-rotate(200deg) saturate(.6) brightness(.8)',ghost:1,fly:1,hp:.9,atk:1.3,def:.85,spd:16,weak:['holy'],res:['phys','dark','ice'],a:[B1,A.drain(),A.storm('Feryat','dark',['sleep',.25,2])],sfx:'wail',mat:['Hayalet Özü',.35,4]}),
  M('jack',{n:'Kabak Başlı Şövalye',L:jackL(['c_plate_iron','l_plate_iron','w_longsword','cape_orange']),hp:1.3,atk:1.25,def:1.2,spd:11,weak:['fire','holy'],res:['dark'],a:[B1,A.breath('Kabak Ateşi','fire',['burn',.4,3])],sfx:'club',mat:['Lanetli Kabak',.35,8]}),
  M('r_draven',{n:'Kont Draven',L:vamp('lavender',['c_tabard_black','l_pants_black','f_boots_black','w_glow_red','cape_red','h_crown_red']),rare:1,hp:1.7,atk:1.5,def:1.2,spd:16,weak:['holy'],res:['dark'],a:[B1,A.drain(),A.call('Yarasalar',['cbat'])],sfx:'bite'}),
  M('r_hollow',{n:'Boşgöz, Mezar Kazıcı',L:frank('pale_green',['l_pants_brown','c_shirt_brown','w_scythe']),sc:1.3,rare:1,hp:1.9,atk:1.4,def:1.3,spd:8,weak:['fire','holy'],res:['dark'],a:[B1,A.cleave('Tırpan Savuruşu'),A.curse()],sfx:'zombie-attack'}),
  M('malachar',{n:'Malachar, Ölümsüz Kral',L:vamp('black',['c_plate_iron','l_plate_iron','sh_plate_steel','h_crown_red','w_glow_red','cape_black','g_iron']),sc:1.6,boss:1,hp:22,atk:1.55,def:1.45,spd:13,xp:19,g:17,weak:['holy'],res:['dark','ice','phys'],acts:2,
   a:[B1,A.drain('Ruh Hasadı'),A.curse('Kraliyet Laneti'),A.call('Ebedi Muhafızlar',['dknight']),A.big('Ölümsüzlüğün Hükmü','dark',['atkdn',.8,3])],
   phase:{at:.5,msg:'Malachar tacını kaldırdı, ölüler secdeye kapandı!',atk:1.35,spd:4},mm:['dknight'],sig:{slot:'helm',name:'Ölümsüz Kralın Tacı',el:'dark'}})],
 rare:['r_draven','r_hollow'],boss:'malachar',allyQ:['seraphine','wraith'],
 npcs:[{id:'elif',n:'Kâhin Elif Gündoğdu',role:'quest',hi:'Malachar krallığını ölümsüzlüğe mahkûm etti. Tacı kırılmalı.'},
  {id:'kara_t',n:'Kara Tüccar Vesper',role:'shop',hi:'Ölülerin eşyaları... ucuz değil ama.'},
  {id:'baris',n:'Demirci Barış Kutsalörs',role:'smith',hi:'Lanete dayanıklı alaşımlar.'},
  {id:'mezarci',n:'Mezarcı Yakup',role:'side',hi:'Ben ölüleri gömerim. Onlar da kalkar. Bu iş böyle gitmez.'},
  {id:'seraphine',n:'Seraphine Dawnheart',role:'ally',ally:'seraphine',hi:'Işık bu topraklara geri dönmeli. Birlikte savaşalım.'}]});
/* 10 — Kül Vadisi */
ZT.push({ord:16,name:'Kül Vadisi',theme:'volcano',lv:[55,61],music:'the_deep_path',lore:'Volkanların gölgesinde yanan bir vadi. Kül yağmuru hiç durmuyor.',
 mons:[M('fgolem',{n:'Magma Golemi',b:'golem',hf:'sepia(1) saturate(4) hue-rotate(-30deg) brightness(.9)',hp:1.8,atk:1.25,def:1.45,spd:7,weak:['ice'],res:['fire','phys','earth'],a:[B1,A.slam('Lav Darbesi','fire')],sfx:'troll-hit-1',mat:['Magma Çekirdeği',.3,12]}),
  M('fghost',{n:'Kor Hayaleti',b:'ghost',hf:'sepia(1) saturate(5) hue-rotate(-20deg)',ghost:1,fly:1,hp:.9,atk:1.35,def:.85,spd:16,weak:['ice'],res:['fire','phys'],a:[A.bolt('Kor Oku','fire'),A.storm('Kül Yağmuru','fire',['burn',.4,3])],sfx:'fire',mat:['Kor Tozu',.35,4]}),
  M('imp',{n:'Kül İblisi',L:demon('lavender',['l_pants_black','w_dagger'],'red'),fly:1,hp:.95,atk:1.3,def:.9,spd:18,weak:['ice','holy'],res:['fire'],a:[B1,A.bolt('İblis Ateşi','fire'),A.double()],sfx:'bite',mat:['İblis Boynuzu',.3,11]}),
  M('dburner',{n:'Ejder Alevcisi',L:drakin('amber',['c_legion_bronze','sp_dragon_red']),style:'thrust',hp:1.25,atk:1.3,def:1.15,spd:12,weak:['ice'],res:['fire'],a:[B1,A.breath('Alev Nefesi','fire',['burn',.4,3])],sfx:'fire',mat:['Ejder Pulu',.3,12]}),
  M('fslime',{n:'Lav Balçığı',b:'slime',hf:'hue-rotate(-140deg) saturate(2.5) brightness(1.2)',hp:1.2,atk:1.1,def:.9,spd:9,weak:['ice'],res:['fire','phys'],a:[B1,ab('Lav Damlası',1.1,{el:'fire',st:[['burn',.5,3]]})],sfx:'mud-glob',mat:['Balçık Özü',.45,1]}),
  M('ashorc',{n:'Kül Kabilesi Orku',L:orc('black',['c_plate_bronze','l_plate_iron','h_horned_gold','w_waraxe']),hp:1.35,atk:1.3,def:1.2,spd:11,weak:['ice'],res:['fire'],a:[B1,A.cleave(),A.howl()],sfx:'orc-hit-1',mat:['Ork Dişi',.4,5]}),
  M('r_cinder',{n:'Cinder, Alev Annesi',b:'flower',hf:'hue-rotate(-60deg) saturate(2)',sc:1.4,rare:1,hp:1.8,atk:1.45,def:1.2,spd:8,weak:['ice'],res:['fire','earth'],a:[B1,A.storm('Alev Polen','fire',['burn',.6,3]),A.sleep('Uyuşturan Duman','fire')],sfx:'fire'}),
  M('r_brakk',{n:'Brakk, Lav Devi',b:'golem',hf:'sepia(1) saturate(6) hue-rotate(-40deg) brightness(1.1)',sc:1.45,rare:1,hp:2.1,atk:1.45,def:1.5,spd:7,weak:['ice'],res:['fire','phys'],a:[B1,A.slam('Volkan Sarsıntısı','fire'),A.big('Erimiş Yumruk','fire',['burn',.7,3])],sfx:'troll-hit-1'}),
  M('ignaroth',{n:'Ignaroth, Kül Efendisi',b:'golem',hf:'sepia(1) saturate(7) hue-rotate(-50deg) brightness(1.15) contrast(1.2)',sc:2.3,boss:1,hp:23,atk:1.55,def:1.5,spd:12,xp:20,g:18,weak:['ice'],res:['fire','phys','earth'],acts:2,
   a:[B1,A.breath('Volkan Patlaması','fire',['burn',.6,3]),A.call('Kül Çocukları',['fslime','imp']),A.big('Kıyamet Alevi','fire',['burn',1,3])],
   phase:{at:.5,msg:'Ignaroth\'un çekirdeği beyaza kesti!',atk:1.35,spd:4},mm:['fslime'],sig:{slot:'gloves',name:'Kül Efendisinin Eldivenleri',el:'fire'}})],
 rare:['r_cinder','r_brakk'],boss:'ignaroth',allyQ:['kael','fghost'],
 npcs:[{id:'atesh',n:'Bilge Ateşhan',role:'quest',hi:'Ignaroth volkanın kalbinden doğdu. Onu söndürmeliyiz.'},
  {id:'kor',n:'Kor Tüccarı Alazbey',role:'shop',hi:'Ateşe dayanıklı mallar!'},
  {id:'volkan',n:'Demirci Volkan Magmayürek',role:'smith',hi:'Magma ile dövülmüş silahlar.'},
  {id:'kulcu',n:'Külcü Esra',role:'side',hi:'Kül, en iyi gübredir. Ama bu kül yaşıyor.'},
  {id:'kael',n:'Kael Emberlord',role:'ally',ally:'kael',hi:'Bu alevler benim alevlerim değil. Ignaroth\'un alevlerini birlikte söndürelim.'}]});
/* 11 — Bulut Sırtları */
ZT.push({ord:17,name:'Bulut Sırtları',theme:'sky',lv:[61,67],music:'legends_of_the_north',lore:'Bulutların üstünde yükselen sivri tepeler. Rüzgâr burada hiç dinmez.',
 mons:[M('drake',{n:'Fırtına Ejderciği',L:drakin('blue',['c_legion_silver','sp_long_iron']),style:'thrust',fly:1,hp:1.2,atk:1.3,def:1.1,spd:15,weak:['ice','earth'],res:['thun','wind'],a:[B1,A.breath('Şimşek Nefesi','thun',['stun',.2,1])],sfx:'spear',mat:['Fırtına Pulu',.3,13]}),
  M('harpy',{n:'Rüzgâr Harpisi',L:delf('light',['c_leather_forest','wg_feather_white','b_recurve_silver']),style:'shoot',fly:1,hp:.95,atk:1.3,def:.9,spd:20,weak:['thun'],res:['wind'],a:[A.shot(),A.arrow('Rüzgâr Oku','wind')],sfx:'bow',mat:['Fırtına Tüyü',.4,6]}),
  M('skygolem',{n:'Bulut Golemi',b:'golem',hf:'grayscale(1) brightness(1.7)',hp:1.8,atk:1.25,def:1.45,spd:8,weak:['earth'],res:['wind','thun','phys'],a:[B1,A.slam('Gök Gürültüsü','thun')],sfx:'troll-hit-1',mat:['Bulut Taşı',.3,13]}),
  M('stag',{n:'Dağ Geyiği',b:'deer',hf:'hue-rotate(180deg) brightness(1.3)',hp:1.2,atk:1.2,def:1.05,spd:18,weak:['earth'],res:['wind'],a:[B1,A.charge('Boynuz Darbesi')],sfx:'tail',mat:['Geyik Boynuzu',.35,12]}),
  M('skyeye',{n:'Fırtına Gözü',b:'eyeball',hf:'hue-rotate(180deg) saturate(2)',fly:1,hp:.95,atk:1.4,def:.85,spd:14,weak:['earth'],res:['thun','wind'],a:[ab('Şimşek Bakışı',1.35,{el:'thun',proj:'thun',w:3}),A.storm('Fırtına','thun',['stun',.15,1])],sfx:'magic-dark',mat:['Göz Taşı',.3,4]}),
  M('cultist',{n:'Rüzgâr Tarikatçısı',L:hum('m','light','long','platinum',['c_robe_blue','h_hood_navy','m_loop_silver']),style:'cast',hp:.95,atk:1.4,def:.9,spd:14,weak:['earth'],res:['wind'],a:[A.bolt('Hava Bıçağı','wind','wind'),A.heal()],sfx:'magic-dark',mat:['Tarikat Mührü',.3,12]}),
  M('r_zephyra',{n:'Zefira, Göklerin Avcısı',L:delf('light',['c_leather_black','wg_feather_black','b_great_steel','h_feather_black']),style:'shoot',fly:1,rare:1,hp:1.6,atk:1.55,def:1.15,spd:21,weak:['thun'],res:['wind'],a:[A.shot(),A.arrow('Fırtına Oku','thun'),A.storm('Ok Yağmuru','phys')],sfx:'bow'}),
  M('r_thunderhorn',{n:'Gökboynuz',b:'deer',hf:'hue-rotate(40deg) saturate(2) brightness(1.4)',sc:1.4,rare:1,hp:1.9,atk:1.45,def:1.25,spd:18,weak:['earth'],res:['thun','wind'],a:[B1,A.charge('Gök Hücumu'),A.storm('Şimşek Halkası','thun',['stun',.25,1])],sfx:'tail'}),
  M('skyrend',{n:'Skyrend, Fırtına Ejderi',b:'dragon',hf:'hue-rotate(170deg) saturate(1.2)',sc:1.05,fly:1,boss:1,hp:24,atk:1.6,def:1.4,spd:17,xp:21,g:19,weak:['ice','earth'],res:['thun','wind'],acts:2,
   a:[B1,A.breath('Fırtına Nefesi','thun',['stun',.3,1]),A.storm('Kasırga','wind',['blind',.4,3]),A.big('Gökyüzünün Gazabı','thun',['stun',.6,1])],
   phase:{at:.5,msg:'Skyrend gökyüzünü yardı!',atk:1.35,spd:4},mm:['drake'],sig:{slot:'boots',name:'Fırtına Pençesi Çizmeleri',el:'thun'}})],
 rare:['r_zephyra','r_thunderhorn'],boss:'skyrend',
 npcs:[{id:'ruzgar',n:'Rüzgâr Bekçisi Yelaz',role:'quest',hi:'Skyrend göklerin efendisi olduğunu sanıyor. Ona yanıldığını göster.'},
  {id:'kanat',n:'Kanat Tüccarı Süzer',role:'shop',hi:'Yüksek irtifa malları.'},
  {id:'tunc',n:'Demirci Tunç Gökörs',role:'smith',hi:'Hafif ama kırılmaz.'},
  {id:'cobanyildiz',n:'Çoban Yıldız',role:'side',hi:'Sürüm buraya göçer; ama artık fırtına göçüyor.'},
  {id:'astrolog',n:'Yıldızcı Bilge Ayaz',role:'lore',hi:'Gök burada yere çok yakın. Yıldızlar fısıldıyor: bir şey onları yiyor.'}]});
/* 12 — Kristal Derinlikler */
ZT.push({ord:18,name:'Kristal Derinlikler',theme:'crystal',lv:[67,73],music:'silvan_sanctuary',lore:'Işıldayan kristallerle dolu mağaralar. Cüceler burada kovanla savaşıyor.',
 mons:[M('cspider',{n:'Kristal Dokumacı',b:'lurker',hf:'hue-rotate(80deg) saturate(1.5) brightness(1.2)',hp:1.2,atk:1.3,def:1.25,spd:14,weak:['thun','earth'],res:['ice','phys'],a:[B1,A.poison('Kristal Zehir'),A.web()],sfx:'bite',mat:['Kristal Parçası',.4,14]}),
  M('cgolem',{n:'Kristal Golem',b:'golem',hf:'hue-rotate(160deg) saturate(3) brightness(1.3)',hp:1.9,atk:1.3,def:1.6,spd:7,weak:['thun','earth'],res:['ice','phys'],a:[B1,A.slam('Kristal Kıyımı','ice')],sfx:'troll-hit-1',mat:['Kristal Parçası',.4,14]}),
  M('mad_dwarf',{n:'Delirmiş Cüce',L:LK('body_bronze','headm_bronze',['l_plate_iron','c_chain','h_mail_iron','w_waraxe'],['hair_messy1_redhead']),hp:1.3,atk:1.35,def:1.25,spd:11,weak:['dark'],a:[B1,A.double('Çılgın Balta'),A.howl('Kan Öfkesi')],sfx:'orc-hit-1',mat:['Rün Taşı',.3,15]}),
  M('rat2',{n:'Kristal Fare Adam',L:ratm('fur_white',['l_pants_gray','c_leather_black','w_dagger']),hp:.9,atk:1.25,def:.9,spd:19,weak:['fire'],a:[B1,A.steal(),A.double()],sfx:'bite',mat:['Fare Kuyruğu',.4,3]}),
  M('crysbat',{n:'Işıltılı Yarasa',b:'bat',hf:'hue-rotate(-60deg) saturate(2) brightness(1.4)',fly:1,hp:.85,atk:1.2,def:.8,spd:21,weak:['thun'],res:['ice'],a:[B1,A.blind('Kristal Çığlık')],sfx:'bat-flapping',mat:['Yarasa Kanadı',.4,2]}),
  M('runemage',{n:'Rün Muhafızı',L:alien('green',['c_robe_forestgreen','h_wizard_lavender','m_diamond_silver']),style:'cast',hp:1,atk:1.5,def:.95,spd:13,weak:['dark'],res:['thun','ice'],a:[A.bolt('Rün Işını','thun'),A.storm('Kristal Yağmuru','ice',['freeze',.2,1]),A.heal()],sfx:'magic-dark',mat:['Rün Taşı',.3,15]}),
  M('r_prism',{n:'Prizma, Gökkuşağı Balçığı',b:'slime',hf:'hue-rotate(250deg) saturate(3) brightness(1.4)',sc:1.8,rare:1,hp:2,atk:1.45,def:1.3,spd:9,weak:['dark'],res:['phys','ice','fire'],a:[B1,A.storm('Kırılan Işık','holy',['blind',.5,3])],sfx:'mud-glob'}),
  M('r_durgrim',{n:'Durgrim, Lanetli Cüce Lordu',L:LK('body_amber','headm_amber',['l_plate_gold','c_plate_gold','sh_plate_gold','h_greathelm_gold','w_mace','cape_yellow'],['hair_long_platinum']),sc:1.2,rare:1,hp:2,atk:1.5,def:1.5,spd:10,weak:['dark'],a:[B1,A.guard(),A.slam('Rün Çekici','thun')],sfx:'orc-hit-1'}),
  M('xylara',{n:'Xylara, Kristal Dokumacı Kraliçe',b:'lurker',hf:'hue-rotate(110deg) saturate(2.5) brightness(1.4)',sc:2.4,boss:1,hp:25,atk:1.6,def:1.55,spd:13,xp:22,g:20,weak:['thun','dark'],res:['ice','phys','earth'],acts:2,
   a:[B1,A.web('Kristal Ağ'),A.breath('Kristal Fırtınası','ice',['freeze',.3,1]),A.call('Kovan',['cspider']),A.big('Prizma Işını','holy',['blind',.7,3])],
   phase:{at:.5,msg:'Xylara\'nın kristal kabuğu çatladı, içinden ışık taştı!',atk:1.35,spd:4},mm:['cspider'],sig:{slot:'ring',name:'Kraliçenin Kristal Yüzüğü',el:'ice'}})],
 rare:['r_prism','r_durgrim'],boss:'xylara',
 npcs:[{id:'durin',n:'Cüce Lord Durin Taşsakal',role:'quest',hi:'Kovan madenlerimizi yuttu. Xylara ölmeli.'},
  {id:'kristal',n:'Kristal Tüccarı Parıltı',role:'shop',hi:'Parlayan her şey satılık.'},
  {id:'grim',n:'Rün Ustası Grim',role:'smith',hi:'Rünlerle güçlendirilmiş eşyalar.'},
  {id:'madenci2',n:'Madenci Bölük Başı Kaya',role:'side',hi:'Ocağımız kapandı. Kristaller adamlarımı delirtiyor.'},
  {id:'runbilge',n:'Rün Bilgesi Ilgın',role:'lore',hi:'Kristaller hafıza tutar. Bu mağara binlerce yılın çığlığını saklıyor.'}]});
/* 13 — Gölge Diyarı */
ZT.push({ord:19,name:'Gölge Diyarı',theme:'shadow',lv:[73,79],music:'revelation',lore:'Işığın girmediği diyar. Gölgeler burada kendi iradeleriyle hareket eder.',
 mons:[M('shade',{n:'Kara Gölge',b:'ghost',hf:'brightness(.25) contrast(1.5)',ghost:1,fly:1,hp:1,atk:1.45,def:.9,spd:17,weak:['holy'],res:['phys','dark'],a:[B1,A.drain('Gölge Emme'),A.blind('Karanlık Örtü')],sfx:'wail',mat:['Gölge Özü',.35,16]}),
  M('assassin',{n:'Gece Suikastçısı',L:delf('lavender',['c_leather_black','l_pants_black','f_boots_black','h_hood_black','w_dagger']),hp:1.05,atk:1.5,def:.95,spd:21,weak:['holy'],res:['dark'],a:[B1,A.double('Gölge Darbesi'),ab('Zehirli Hançer',1.3,{st:[['poison',.7,4]]})],sfx:'dagger-swish',mat:['Gölge Özü',.35,16]}),
  M('shknight',{n:'Gölge Şövalyesi',L:delf('lavender',['c_plate_iron','l_plate_iron','h_armet_steel','w_glow_blue','s_kiteblueblue','cape_purple']),hp:1.5,atk:1.4,def:1.45,spd:11,weak:['holy'],res:['dark','phys'],a:[B1,A.guard(),A.big('Gece Kılıcı','dark')],sfx:'club',mat:['Gölge Çeliği',.3,17]}),
  M('voideye',{n:'Hiçlik Gözü',b:'eyeball',hf:'hue-rotate(220deg) saturate(2) brightness(.8)',fly:1,hp:1,atk:1.5,def:.9,spd:13,weak:['holy'],res:['dark'],a:[ab('Karanlık Işın',1.35,{el:'dark',proj:'dark',w:3}),A.curse('Bakış Laneti')],sfx:'magic-dark',mat:['Göz Taşı',.3,4]}),
  M('wolfman',{n:'Ayışığı Kurtadamı',L:wolfm('fur_black',['l_pants_black']),hp:1.4,atk:1.45,def:1.15,spd:18,weak:['holy','fire'],res:['dark'],a:[B1,A.bite('Kurtadam Pençesi'),A.howl('Ay Uluması')],sfx:'wolf-growl-1',mat:['Kurtadam Kürkü',.35,16]}),
  M('shspider',{n:'Gölge Örümceği',b:'spider',hf:'hue-rotate(220deg) brightness(.7) saturate(2)',hp:1.15,atk:1.4,def:1.1,spd:16,weak:['holy','fire'],res:['dark'],a:[B1,A.poison('Gölge Zehri'),A.web()],sfx:'bite',mat:['Örümcek İpeği',.4,3]}),
  M('r_nyx',{n:'Nyx, Gecenin Kızı',L:delf('lavender',['c_robe_purple','h_crown_blue','m_s_dark','wg_batx_purple']),style:'cast',fly:1,rare:1,hp:1.7,atk:1.65,def:1.2,spd:18,weak:['holy'],res:['dark'],a:[A.bolt('Gece Yıldızı','dark'),A.sleep('Ebedi Uyku'),A.curse()],sfx:'magic-dark'}),
  M('r_fenrir',{n:'Fenris, Ay Yiyen',L:wolfm('lavender',['l_plate_iron','h_horned_steel']),sc:1.35,rare:1,hp:2.1,atk:1.6,def:1.3,spd:19,weak:['holy'],res:['dark'],a:[B1,A.bite(),A.howl(),A.call('Sürü',['wolfman'])],sfx:'wolf-growl-1'}),
  M('umbraxis',{n:'Umbraxis, Gölgelerin Efendisi',b:'ghost',hf:'hue-rotate(230deg) saturate(2) brightness(.55) contrast(1.4)',sc:2.8,ghost:1,fly:1,boss:1,hp:27,atk:1.65,def:1.5,spd:15,xp:23,g:21,weak:['holy'],res:['dark','phys','ice'],acts:2,
   a:[B1,A.drain('Işık Yutan'),A.storm('Gölge Seli','dark',['blind',.5,3]),A.call('Gölgeler',['shade']),A.big('Ebedi Gece','dark',['sleep',.6,2])],
   phase:{at:.5,msg:'Umbraxis tüm ışığı yuttu!',atk:1.35,spd:4},mm:['shade'],sig:{slot:'chest',name:'Gölge Efendisinin Örtüsü',el:'dark'}})],
 rare:['r_nyx','r_fenrir'],boss:'umbraxis',summon:'shadowdragon',allyQ:['morrigan','shade'],
 npcs:[{id:'luna',n:'Ay Rahibesi Luna',role:'quest',hi:'Umbraxis ışığı yutuyor. Gölgelerin efendisi düşmeli.'},
  {id:'golget',n:'Gölge Tüccarı Siyah',role:'shop',hi:'Karanlıkta parlayan mallar.'},
  {id:'karaca',n:'Demirci Karaca',role:'smith',hi:'Gölge çeliği.'},
  {id:'fenerci2',n:'Son Fenerci Işıl',role:'side',hi:'Fenerim bu diyarda kalan son ışık. Söndürmelerine izin verme.'},
  {id:'morrigan',n:'Morrigan Nightshade',role:'ally',ally:'morrigan',hi:'Gölgeleri senden iyi tanırım. Önce Umbraxis\'i yıkalım.'}]});
/* 14 — Ejder Yuvası */
ZT.push({ord:21,name:'Ejder Yuvası',theme:'dragon',lv:[79,86],music:'siege_of_laurelmor',lore:'Ejderlerin kadim yuvası. Hava ateş ve kükürt kokuyor.',
 mons:[M('dwarrior',{n:'Ejderkanı Savaşçı',L:drakin('bronze',['c_plate_bronze','l_plate_iron','w_longsword','s_spartan']),fly:1,hp:1.5,atk:1.5,def:1.4,spd:12,weak:['ice'],res:['fire'],a:[B1,A.cleave('Ejder Kılıcı'),A.breath('Alev Nefesi','fire',['burn',.4,3])],sfx:'club',mat:['Ejder Pulu',.3,12]}),
  M('dmage',{n:'Ejderkanı Büyücü',L:drakin('black',['c_robe_red','m_crystal_red']),style:'cast',fly:1,hp:1.05,atk:1.65,def:1.05,spd:14,weak:['ice'],res:['fire','dark'],a:[A.bolt('Ejder Ateşi','fire'),A.storm('Meteor','fire',['burn',.5,3])],sfx:'fire',mat:['Ejder Pulu',.3,12]}),
  M('wyrmling',{n:'Kızıl Yavru Ejder',b:'dragon',sc:.6,hp:1.4,atk:1.5,def:1.25,spd:15,weak:['ice'],res:['fire'],a:[B1,A.breath('Yavru Alevi','fire',['burn',.4,3])],sfx:'fire',mat:['Ejder Dişi',.25,22]}),
  M('dknight2',{n:'Kül Şövalyesi',L:skl(['c_plate_gold','l_plate_gold','h_armet_gold','sp_dragon_gold','cape_red']),style:'thrust',hp:1.55,atk:1.45,def:1.5,spd:11,weak:['holy','ice'],res:['fire','dark'],a:[B1,A.guard(),A.big('Ejder Mızrağı','fire')],sfx:'skeleton-hit-1',mat:['Lanetli Çelik',.3,9]}),
  M('salamander',{n:'Alev Semenderi',b:'snake',hf:'hue-rotate(-100deg) saturate(3) brightness(1.2)',sc:1.4,hp:1.25,atk:1.45,def:1.15,spd:17,weak:['ice'],res:['fire'],a:[B1,ab('Kızgın Isırık',1.3,{el:'fire',st:[['burn',.6,3]]})],sfx:'hiss',mat:['Yılan Derisi',.4,4]}),
  M('dcult',{n:'Ejder Tarikatı Rahibi',L:hum('f','bronze','long','redhead',['c_robe_red','h_hood_maroon','m_s_red']),style:'cast',hp:1,atk:1.55,def:1,spd:14,weak:['ice','holy'],res:['fire'],a:[A.bolt('Kutsal Alev','fire'),A.heal('Ejder Duası')],sfx:'magic-dark',mat:['Tarikat Mührü',.3,12]}),
  M('r_scaleguard',{n:'Pulmuhafız Varkoth',L:drakin('dark_green',['c_plate_gold','l_plate_gold','sh_plate_gold','h_horned_gold','sp_halberd']),style:'thrust',sc:1.3,fly:1,rare:1,hp:2.1,atk:1.6,def:1.6,spd:12,weak:['ice'],res:['fire','phys'],a:[B1,A.guard(),A.cleave()],sfx:'club'}),
  M('r_emberwing',{n:'Korkanat, Yaşlı Ejder',b:'dragon',hf:'hue-rotate(20deg) saturate(1.5) brightness(1.2)',sc:.8,rare:1,hp:2.2,atk:1.65,def:1.45,spd:15,weak:['ice'],res:['fire'],a:[B1,A.breath('Kor Fırtınası','fire',['burn',.6,3])],sfx:'fire'}),
  M('pyrovex',{n:'Pyrovex, Kızıl Ejder',b:'dragon',sc:1.15,boss:1,hp:30,atk:1.7,def:1.6,spd:16,xp:26,g:24,weak:['ice'],res:['fire','phys','earth'],acts:2,
   a:[B1,A.breath('Kızıl Nefes','fire',['burn',.7,3]),ab('Kuyruk Savuruşu',1.1,{tgt:'all',w:1}),A.call('Yavrularım',['wyrmling']),A.big('Ejder Kıyameti','fire',['burn',1,3])],
   phase:{at:.5,msg:'Pyrovex kanatlarını açtı, gökyüzü yandı!',atk:1.4,spd:5},mm:['dwarrior'],sig:{slot:'weapon',name:'Pyrovex\'in Pençesi',el:'fire'}})],
 rare:['r_scaleguard','r_emberwing'],boss:'pyrovex',summon:'phoenix',
 npcs:[{id:'ignis',n:'Muhafız Ignis Pulkalkan',role:'quest',hi:'Pyrovex yuvasında bekliyor. Ejder ırkının en güçlüsü.'},
  {id:'vulk',n:'Ejder Tüccarı Altınpul',role:'shop',hi:'Ejder pulundan zırhlar!'},
  {id:'vulkd',n:'Demirci Vulk',role:'smith',hi:'Ejder ateşinde dövülmüş silahlar.'},
  {id:'avci2',n:'Ejder Avcısı Turgut',role:'side',hi:'Babam da ejder avcısıydı. Ondan bana bir mızrak ve bir yara kaldı.'},
  {id:'tarihci',n:'Tarihçi Kâtip Nur',role:'lore',hi:'Ejderler bir zamanlar Yemin\'in koruyucularıydı. Pyrovex bunu unuttu.'}]});
/* 15 — Kıyamet Kalesi */
ZT.push({ord:22,name:'Kıyamet Kalesi',theme:'citadel',lv:[86,93],music:'weight_of_revenge',lore:'Dünyanın sonunu bekleyen kale. Burada kahramanlar bile düşer.',
 mons:[M('fallen',{n:'Düşmüş Paladin',L:hum('m','light','plain','platinum',['c_plate_steel','l_plate_steel','sh_plate_steel','h_greathelm_steel','w_glow_red','s_crusader','cape_black']),hp:1.6,atk:1.55,def:1.6,spd:11,weak:['dark'],res:['holy','phys'],a:[B1,A.guard(),A.big('Kararmış Kutsal Kılıç','dark')],sfx:'club',mat:['Kıyamet Çeliği',.3,20]}),
  M('demon',{n:'Kıyamet İblisi',L:demon('lavender',['l_plate_iron','w_scythe'],'red'),fly:1,hp:1.5,atk:1.6,def:1.3,spd:16,weak:['holy','ice'],res:['fire','dark'],a:[B1,A.cleave('Tırpan'),A.storm('Cehennem Ateşi','fire',['burn',.5,3])],sfx:'bite',mat:['İblis Boynuzu',.3,11]}),
  M('archmage',{n:'Kayıp Başbüyücü',L:hum('m','light','long','platinum',['c_robe_purple','h_wizard_purple','m_loop_gold','cape_purple']),style:'cast',hp:1.1,atk:1.75,def:1.1,spd:14,weak:['dark'],res:['fire','ice','thun'],a:[A.bolt('Arkana Füzesi','thun'),A.storm('Meteor Yağmuru','fire',['burn',.5,3]),A.heal()],sfx:'magic-dark',mat:['Arkana Tozu',.3,20]}),
  M('gargoyle',{n:'Taş Gargoyl',b:'golem',hf:'grayscale(1) brightness(.8) contrast(1.3)',fly:1,hp:1.9,atk:1.5,def:1.75,spd:9,weak:['thun'],res:['phys','earth','dark'],a:[B1,A.slam('Taş Pençe')],sfx:'troll-hit-1',mat:['Gargoyl Taşı',.3,20]}),
  M('wartaur',{n:'Kıyamet Savaş Boğası',L:wart('fur_black',['c_plate_iron','l_plate_iron','h_horned_steel','w_waraxe']),sc:1.2,hp:1.8,atk:1.6,def:1.45,spd:10,weak:['ice'],res:['phys'],a:[B1,A.charge(),A.cleave()],sfx:'orc-hit-1',mat:['Minotor Boynuzu',.3,6]}),
  M('lich',{n:'Kemik Rahip',L:skl(['c_robe_black','h_crown_red','m_s_dark','cape_black']),style:'cast',hp:1.15,atk:1.7,def:1.15,spd:13,weak:['holy'],res:['dark','ice'],a:[A.bolt('Ruh Mızrağı','dark'),A.curse(),A.call('Ölüler',['skel'])],sfx:'magic-dark',mat:['Kara Ruh Taşı',.3,10]}),
  M('r_mordred',{n:'Mordred, İhanet Şövalyesi',L:hum('m','light','long','black',['c_plate_iron','l_plate_iron','sh_plate_steel','w_glow_red','cape_black','h_crown_red']),sc:1.2,rare:1,hp:2.2,atk:1.75,def:1.65,spd:14,weak:['holy'],res:['dark','phys'],a:[B1,A.double('İhanet Darbesi'),A.big('Kara Yemin','dark')],sfx:'club'}),
  M('r_belial',{n:'Belial, Zincir Lordu',L:demon('blue',['c_plate_gold','w_scythe','h_crown_gold'],'black'),sc:1.3,fly:1,rare:1,hp:2.3,atk:1.75,def:1.5,spd:15,weak:['holy'],res:['fire','dark'],a:[B1,A.cleave(),A.curse('Zincir Laneti')],sfx:'bite'}),
  M('velthuzar',{n:'Vel\'Thuzar, Kıyamet Lordu',L:demon('lavender',['c_plate_gold','l_plate_gold','sh_plate_gold','g_gold','w_scythe','cape_black','h_crown_red'],'purple'),sc:1.7,fly:1,boss:1,hp:32,atk:1.75,def:1.65,spd:16,xp:28,g:26,weak:['holy'],res:['dark','fire','phys'],acts:2,
   a:[B1,A.cleave('Kıyamet Tırpanı'),A.storm('Cehennem Kapısı','fire',['burn',.6,3]),A.call('Kıyamet Lejyonu',['demon','fallen']),A.big('Son Hüküm','dark',['atkdn',1,3])],
   phase:{at:.5,msg:'Vel\'Thuzar\'ın kanatları kaleyi gölgeye boğdu!',atk:1.4,spd:5},mm:['demon'],sig:{slot:'chest',name:'Kıyamet Lordunun Zırhı',el:'dark'}})],
 rare:['r_mordred','r_belial'],boss:'velthuzar',
 npcs:[{id:'marshal',n:'Mareşal Aldren Sonsavunma',role:'quest',hi:'Son savunma hattı burası. Vel\'Thuzar düşmezse dünya düşer.'},
  {id:'son',n:'Son Tüccar Merve',role:'shop',hi:'Kıyamet de olsa ticaret sürer.'},
  {id:'odin',n:'Usta Demirci Odin',role:'smith',hi:'Efsaneler burada dövülür.'},
  {id:'sancak',n:'Sancaktar Ece',role:'side',hi:'Sancağımız düşmedikçe umut var.'},
  {id:'kronik',n:'Kronikçi Baran',role:'lore',hi:'Her kahramanın hikâyesini yazdım. Seninkinin sonu henüz yazılmadı.'}]});
/* 16 — Boşluğun Kalbi */
ZT.push({ord:24,name:'Boşluğun Kalbi',theme:'void',lv:[93,100],music:'nunc_dimittis',lore:'Gerçekliğin sonu. Yıldızlar burada birer birer sönüyor.',
 mons:[M('voidknight',{n:'Hiçlik Hükümdarı',L:alien('lavender',['c_plate_iron','l_plate_iron','sh_plate_steel','h_armet_silver','w_glow_blue','cape_purple']),hp:1.7,atk:1.7,def:1.65,spd:12,weak:['holy'],res:['dark','phys'],a:[B1,A.guard(),A.big('Hiçlik Kılıcı','dark')],sfx:'club',mat:['Boşluk Kristali',.3,25]}),
  M('starspawn',{n:'Yıldız Yavrusu',b:'eyeball',hf:'hue-rotate(240deg) saturate(3) brightness(1.2)',sc:1.3,fly:1,hp:1.2,atk:1.75,def:1.1,spd:15,weak:['holy'],res:['dark','fire'],a:[ab('Kozmik Işın',1.35,{el:'dark',proj:'dark',w:3}),A.storm('Yıldız Çöküşü','dark',['defdn',.4,3])],sfx:'magic-dark',mat:['Yıldız Tozu',.3,25]}),
  M('voidslime',{n:'Boşluk Balçığı',b:'slime',hf:'hue-rotate(150deg) saturate(2) brightness(.6)',sc:1.3,hp:1.6,atk:1.55,def:1.3,spd:9,weak:['holy'],res:['phys','dark'],a:[B1,ab('Hiçlik Emme',1.2,{el:'dark',st:[['atkdn',.5,3]]})],sfx:'mud-glob',mat:['Balçık Özü',.45,1]}),
  M('voidmage',{n:'Hiçlik Büyücüsü',L:alien('blue',['c_robe_black','h_wizard_black','m_diamond_dark']),style:'cast',hp:1.15,atk:1.85,def:1.1,spd:15,weak:['holy'],res:['dark','fire'],a:[A.bolt('Boşluk Oku','dark'),A.storm('Yıldız Kıyameti','dark',['sleep',.25,2])],sfx:'magic-dark',mat:['Yıldız Tozu',.3,25]}),
  M('voiddrake',{n:'Hiçlik Ejderi',L:drakin('lavender',['c_plate_iron','sp_dragon_dark']),style:'thrust',fly:1,hp:1.6,atk:1.75,def:1.45,spd:16,weak:['holy'],res:['dark'],a:[B1,A.breath('Hiçlik Nefesi','dark',['atkdn',.4,3])],sfx:'spear',mat:['Ejder Pulu',.3,12]}),
  M('herald',{n:'Sonun Habercisi',b:'ghost',hf:'hue-rotate(260deg) saturate(3)',ghost:1,fly:1,hp:1.3,atk:1.8,def:1.15,spd:20,weak:['holy'],res:['dark','wind','phys'],a:[B1,A.storm('Boşluk Çığlığı','dark',['sleep',.3,2]),A.drain()],sfx:'wail',mat:['Gölge Özü',.35,16]}),
  M('r_oblivion',{n:'Unutuş, Yıldızsız',L:alien('lavender',['c_robe_purple','h_crown_blue','m_s_dark','wg_lunar_purple']),style:'cast',fly:1,rare:1,hp:2.2,atk:1.95,def:1.4,spd:17,weak:['holy'],res:['dark'],a:[A.bolt('Unutuş','dark'),A.curse(),A.sleep('Ebedi Rüya')],sfx:'magic-dark'}),
  M('r_maw',{n:'Hiçlik Ağzı',b:'worm',hf:'hue-rotate(220deg) saturate(2) brightness(.7)',sc:2,rare:1,hp:2.6,atk:1.85,def:1.6,spd:9,weak:['holy'],res:['dark','phys'],a:[B1,ab('Yutma',1.8,{st:[['stun',.3,1]]}),A.slam('Hiçlik Sarsıntısı','dark')],sfx:'tail'}),
  M('azhrakal',{n:'Azhrakal, Yıldız Yiyen',b:'dragon',hf:'hue-rotate(250deg) saturate(1.8) brightness(.8) contrast(1.3)',sc:1.25,fly:1,boss:1,hp:45,atk:1.85,def:1.8,spd:16,xp:40,g:40,weak:['holy'],res:['dark','fire','ice','phys'],acts:2,
   a:[B1,A.breath('Yıldız Nefesi','dark',['defdn',.6,3]),A.storm('Galaksi Çöküşü','dark',['sleep',.3,2]),A.call('Hiçliğin Çocukları',['starspawn','voidmage']),A.big('Son Yıldız','dark',['atkdn',1,3])],
   phase:{at:.5,msg:'Azhrakal gerçek formunu gösterdi! Yıldızlar sönüyor...',atk:1.4,spd:5},mm:['voidmage'],sig:{slot:'weapon',name:'Yıldız Yiyenin Dişi',el:'dark'}})],
 rare:['r_oblivion','r_maw'],boss:'azhrakal',
 npcs:[{id:'kahin',n:'Son Kâhin Ezel',role:'quest',hi:'Azhrakal yıldızları yiyor. Kadim Yemin\'i ancak sen tamamlayabilirsin.'},
  {id:'voidt',n:'Boşluk Tüccarı',role:'shop',hi:'Bu mallar başka dünyalardan.'},
  {id:'yildizd',n:'Yıldız Demircisi Ebru',role:'smith',hi:'Yıldız tozuyla güçlendirme.'},
  {id:'gezgin2',n:'Kayıp Gezgin Sonsuz',role:'side',hi:'Yolumu kaybettim. Belki de yol beni kaybetti.'},
  {id:'yemin',n:'Yeminin Sesi',role:'lore',hi:'Kadim Yemin seninle tamamlanacak, kahraman.'}]});

/* ===== Yeni bölgeler ===== */
ZT.push({ord:3,name:'Kurtini Ormanı',theme:'forest',lv:[0,0],music:'elvish-theme',lore:'Kadim kurtların ve vahşi ayıların yurdu. Goblin kabileleri ağaçların arasında kamp kurdu.',
 mons:[M('direwolf',{n:'Kara Kurt',b:'wolf',hf:'brightness(.45) contrast(1.3)',hp:1.05,atk:1.1,def:.9,spd:16,weak:['fire'],a:[B1,A.bite('Kurt Dişi'),A.howl('Sürü Uluması')],sfx:'wolf-growl-1',mat:['Kurt Kürkü',.4,2]}),
  M('brownbear',{n:'Kahverengi Boz Ayı',b:'bear',hf:'sepia(1) saturate(1.6) brightness(.55)',hp:1.7,atk:1.2,def:1.2,spd:9,weak:['fire'],a:[B1,A.bite('Ayı Pençesi','bleed')],sfx:'bite',mat:['Ayı Postu',.35,7]}),
  M('gobshaman',{n:'Goblin Şaman',L:gob('dark_green',['c_robe_brown','m_gnarled_dark','n_star_brass_blue']),style:'cast',hp:.8,atk:1.25,def:.75,spd:12,weak:['holy'],a:[A.bolt('Goblin Ateşi','fire'),A.heal('Kabile Şifası')],sfx:'magic-dark',mat:['Goblin Kulağı',.35,2]}),
  M('gobwar',{n:'Zırhlı Goblin',L:gob('green',['c_chain','l_pants_brown','h_mail_iron','w_mace','s_wood']),hp:1.1,atk:1.05,def:1.15,spd:11,weak:['fire'],a:[B1,A.guard(),A.charge('Kalkan Hücumu')],sfx:'club',mat:['Goblin Kulağı',.35,2]}),
  M('boarman',{n:'Domuzbaşlı Çapulcu',L:boarm('fur_brown',['l_pants_brown','c_leather_brown','w_waraxe']),hp:1.25,atk:1.15,def:1.05,spd:10,weak:['fire','thun'],a:[B1,A.cleave('Balta Savuruşu')],sfx:'orc-hit-1',mat:['Yaban Domuzu Dişi',.35,3]}),
  M('forestbee',{n:'Zehir Arısı',b:'bee',hf:'hue-rotate(60deg) saturate(1.4)',fly:1,hp:.7,atk:1,def:.65,spd:19,weak:['fire','wind'],a:[B1,A.poison('Zehirli İğne')],sfx:'bite',mat:['Arı İğnesi',.4,1]}),
  M('r_grimmaw',{n:'Grimmaw, Alfa Kurt',b:'wolf',hf:'brightness(1.4) saturate(0)',sc:1.4,rare:1,hp:1.6,atk:1.35,def:1.1,spd:18,weak:['fire'],a:[B1,A.bite(),A.howl(),A.call('Sürü',['direwolf'])],sfx:'wolf-growl-1'}),
  M('r_snag',{n:'Snaggletooth, Goblin Kralı',L:gob('olive',['c_plate_iron','h_crown_gold','w_waraxe','cape_red']),sc:1.2,rare:1,hp:1.6,atk:1.35,def:1.25,spd:12,weak:['fire'],a:[B1,A.cleave(),A.call('Uşaklar',['gobwar','gobshaman'])],sfx:'orc-hit-1'}),
  M('ursok',{n:'Ursok, Kadim Boz Ayı',b:'bear',hf:'sepia(1) saturate(2) brightness(.42) contrast(1.2)',sc:2.1,boss:1,hp:12,atk:1.3,def:1.25,spd:11,xp:12,g:10,weak:['fire'],res:['earth','ice'],
   a:[B1,A.bite('Parçalayıcı Pençe','bleed'),A.howl('Kükreme'),A.slam('Toprak Sarsan Pençe','earth'),A.big('Ormanın Gazabı','earth',['stun',.5,1])],phase:{at:.5,msg:'Ursok yaralı bir öfkeyle şahlandı!',atk:1.35,spd:3},mm:['direwolf'],sig:{slot:'chest',name:'Ursok\'un Postu',el:'earth'}})],
 rare:['r_grimmaw','r_snag'],boss:'ursok',
 npcs:[{id:'n3a',role:'quest',hi:'Kurtlar bu yıl hiç olmadığı kadar aç. Ve ormanın derinliklerinde uyanan bir şey onları sürüyor.'},{id:'n3b',role:'shop',hi:'Kürk, ok, iksir. Ne istersen.'},{id:'n3c',role:'smith',hi:'Kurt dişi bile çeliği çizer. Eşyana bakım lazım.'},{id:'n3d',role:'side',hi:'Avcılar loncası ödül veriyor; ilgilenir misin?'},{id:'n3e',role:'lore',hi:'Ursok bir zamanlar ormanın koruyucusuydu. Şimdi sadece öfke.'}]});
ZT.push({ord:5,name:'Taşkıran Madenleri',theme:'cave',lv:[0,0],music:'underground',lore:'Cücelerin terk ettiği derin madenler. Taş canlanmış, fareler silahlanmış.',
 mons:[M('ratminer',{n:'Kazmacı Fare Adam',L:ratm('fur_brown',['l_pants_brown','c_leather_brown','w_mace']),hp:.95,atk:1.05,def:.9,spd:16,weak:['fire'],a:[B1,ab('Veba Isırığı',1.1,{st:[['poison',.5,4]]})],sfx:'bite',mat:['Fare Kuyruğu',.4,3]}),
  M('stonegolem',{n:'Taş Golem',b:'golem',hp:1.8,atk:1.15,def:1.5,spd:6,weak:['thun','ice'],res:['phys','earth','fire'],a:[B1,A.slam('Kaya Yumruğu')],sfx:'troll-hit-1',mat:['Taş Çekirdek',.3,6]}),
  M('dbandit',{n:'Kara Cüce Haydut',L:LK('body_bronze','headm_bronze',['c_leather_black','l_pants_black','h_mail_iron','w_waraxe'],['hair_messy1_black']),hp:1.25,atk:1.15,def:1.2,spd:10,weak:['dark'],a:[B1,A.double('Çift Balta'),A.steal()],sfx:'orc-hit-1',mat:['Rün Taşı',.25,15]}),
  M('minebat',{n:'Maden Yarasası',b:'bat',hf:'brightness(.7)',fly:1,hp:.75,atk:1,def:.7,spd:20,weak:['thun','holy'],a:[B1,A.blind('Çığlık')],sfx:'bat-flapping',mat:['Yarasa Kanadı',.4,2]}),
  M('cave_worm',{n:'Tünel Kurdu',b:'worm_s',sc:1.6,hp:1.1,atk:1.05,def:.95,spd:9,weak:['fire'],res:['earth'],a:[B1,ab('Asit Tükürük',1.1,{el:'earth',st:[['defdn',.4,3]]})],sfx:'tail',mat:['Solucan Dişi',.35,4]}),
  M('minerghost',{n:'Göçük Hayaleti',b:'ghost',hf:'sepia(.8) brightness(.9)',ghost:1,fly:1,hp:.85,atk:1.2,def:.75,spd:14,weak:['holy'],res:['phys','dark'],a:[B1,A.drain('Soğuk El')],sfx:'wail',mat:['Hayalet Özü',.35,4]}),
  M('r_stoneheart',{n:'Taşyürek',b:'golem',hf:'brightness(1.3) contrast(1.3)',sc:1.45,rare:1,hp:2,atk:1.3,def:1.6,spd:7,weak:['thun'],res:['phys','earth'],a:[B1,A.slam('Dağ Sarsıntısı'),A.guard('Taş Deri')],sfx:'troll-hit-1'}),
  M('r_lantern',{n:'Fenerli Hortlak Barnaby',L:skl(['c_leather_brown','h_mail_iron','w_mace','cape_yellow']),rare:1,hp:1.6,atk:1.35,def:1.25,spd:11,weak:['holy'],res:['dark'],a:[B1,A.curse('Madenci Laneti'),A.call('Kazıcılar',['ratminer'])],sfx:'skeleton-hit-1'}),
  M('grimnar',{n:'Grimnar Örskıran, Ölü Cüce Kral',L:LK('bodyx_skeleton','hd_skeleton_skeleton',['c_plate_gold','l_plate_iron','h_crown_gold','w_mace','s_spartan','cape_maroon']),sc:1.5,boss:1,hp:14,atk:1.35,def:1.4,spd:10,xp:13,g:11,weak:['holy','thun'],res:['dark','earth'],
   a:[B1,A.slam('Örs Darbesi','earth'),A.guard('Kral Kalkanı'),A.call('Taş Muhafızlar',['stonegolem']),A.big('Kıyamet Çekici','earth',['stun',.6,1])],phase:{at:.5,msg:'Grimnar\'ın kemikleri rün ışığıyla tutuştu!',atk:1.3,spd:3},mm:['dbandit'],sig:{slot:'gloves',name:'Örskıran Eldivenleri',el:'earth'}})],
 rare:['r_stoneheart','r_lantern'],boss:'grimnar',
 npcs:[{id:'n5a',role:'quest',hi:'Bu madenler bir zamanlar halkımın gururuydu. Şimdi ölüler ve fareler kazıyor.'},{id:'n5b',role:'shop',hi:'Fener yağı, iksir, kazma. Her şey satılık.'},{id:'n5c',role:'smith',hi:'Cüce örsü ateşini hiç kaybetmez.'},{id:'n5d',role:'side',hi:'Kardeşimin kazması o tünelde kaldı...'},{id:'n5e',role:'lore',hi:'Grimnar altın uğruna derin kazdı. Fazla derin.'}]});
ZT.push({ord:7,name:'Güneşyakan Harabeleri',theme:'desert',lv:[0,0],music:'knolls',lore:'Kumların yuttuğu antik bir krallığın harabeleri. Firavunun laneti hâlâ taze.',
 mons:[M('mummy2',{n:'Sargılı Muhafız',L:zmb(['c_robe_white','h_hood_gray','sp_spear_gold']),hp:1.45,atk:1.1,def:1.2,spd:7,weak:['fire','holy'],res:['dark','earth'],a:[B1,A.curse('Firavun Laneti')],sfx:'zombie-attack',mat:['Mezar Toprağı',.4,2]}),
  M('cobra',{n:'Kraliyet Kobrası',b:'snake',hf:'hue-rotate(-60deg) saturate(2) brightness(1.1)',sc:1.3,hp:.9,atk:1.2,def:.85,spd:17,weak:['ice'],res:['fire'],a:[B1,A.poison('Kobra Zehri'),A.blind('Zehir Tükürüğü')],sfx:'hiss',mat:['Yılan Derisi',.4,4]}),
  M('scarab',{n:'Altın Skarabe',b:'bee',hf:'sepia(1) saturate(3) brightness(1.1)',sc:1.4,hp:1.1,atk:1.05,def:1.3,spd:14,weak:['ice'],res:['earth','phys'],a:[B1,ab('Kabuk Darbesi',1.2,{st:[['defdn',.3,3]]})],sfx:'bite',mat:['Skarabe Kabuğu',.35,5]}),
  M('sandgolem',{n:'Kum Golemi',b:'golem',hf:'sepia(1) saturate(1.5) brightness(1.3)',hp:1.75,atk:1.15,def:1.45,spd:7,weak:['ice','wind'],res:['earth','fire'],a:[B1,A.storm('Kum Fırtınası','earth',['blind',.4,3])],sfx:'troll-hit-1',mat:['Taş Çekirdek',.3,6]}),
  M('jackal2',{n:'Anubis Muhafızı',L:wolfm('fur_black',['c_tabard_yellow','sp_spear_gold']),style:'thrust',hp:1.15,atk:1.2,def:1,spd:15,weak:['holy'],a:[B1,A.bite('Çakal Dişi'),A.guard()],sfx:'wolf-hit-1',mat:['Çakal Postu',.4,3]}),
  M('sunpriest',{n:'Güneş Tarikatçısı',L:hum('m','brown','plain','black',['c_robe_red','h_hood_maroon','m_s_gold']),style:'cast',hp:.9,atk:1.35,def:.85,spd:13,weak:['dark'],res:['fire','holy'],a:[A.bolt('Güneş Işını','holy'),A.heal()],sfx:'magic-dark',mat:['Tarikat Mührü',.3,12]}),
  M('r_ankh',{n:'Ankh Bekçisi',L:wart('fur_black',['c_plate_gold','h_crown_gold','sp_halberd']),style:'thrust',sc:1.25,rare:1,hp:1.8,atk:1.4,def:1.4,spd:11,weak:['holy'],res:['dark'],a:[B1,A.guard(),A.curse()],sfx:'orc-hit-1'}),
  M('r_sethra',{n:'Seth-Ra\'nın Gölgesi',b:'ghost',hf:'sepia(1) saturate(4) hue-rotate(10deg)',sc:1.5,ghost:1,fly:1,rare:1,hp:1.6,atk:1.5,def:1.1,spd:16,weak:['holy'],res:['phys','fire'],a:[A.bolt('Güneş Laneti','fire'),A.storm('Kum Hortumu','wind',['blind',.5,3])],sfx:'wail'}),
  M('neferkhet',{n:'Neferkhet, Uyanmış Firavun',L:zmb(['c_robe_white','h_crown_gold','m_s_gold','cape_yellow','n_gem_red']),style:'cast',sc:1.55,boss:1,hp:16,atk:1.4,def:1.3,spd:12,xp:15,g:13,weak:['fire','holy'],res:['dark','earth'],acts:2,
   a:[A.bolt('Firavunun Gazabı','dark'),A.storm('Veba Rüzgârı','dark',['poison',.6,4]),A.call('Mezar Muhafızları',['mummy2']),A.big('Ebedi Uyku','dark',['sleep',.7,2])],phase:{at:.5,msg:'Neferkhet\'in sargıları alev aldı!',atk:1.3,spd:3},mm:['mummy2'],sig:{slot:'amulet',name:'Firavunun Ankh\'ı',el:'holy'}})],
 rare:['r_ankh','r_sethra'],boss:'neferkhet',
 npcs:[{id:'n7a',role:'quest',hi:'Harabeleri kazdık ve laneti uyandırdık. Lütfen... bunu düzelt.'},{id:'n7b',role:'shop',hi:'Antik eşyalar, taze su.'},{id:'n7c',role:'smith',hi:'Bu kumda çelik çabuk aşınır.'},{id:'n7d',role:'side',hi:'Haritadaki işaretleri takip et, hazine senin.'},{id:'n7e',role:'lore',hi:'Neferkhet ölümsüzlük için halkını feda etti.'}]});
ZT.push({ord:10,name:'Kartal Geçidi',theme:'canyon',lv:[0,0],music:'northerners',lore:'Sarp kayalıklar arasında rüzgârlı bir geçit. Minotorlar ve harpiler bu yolu kimseye bırakmıyor.',
 mons:[M('mino2',{n:'Geçit Minotoru',L:mino('fur_brown',['l_pants_brown','w_waraxe']),hp:1.6,atk:1.25,def:1.2,spd:9,weak:['ice'],res:['earth'],a:[B1,A.charge('Boynuz Hücumu')],sfx:'orc-hit-1',mat:['Minotor Boynuzu',.3,6]}),
  M('harpy2',{n:'Kayalık Harpisi',L:delf('light',['c_leather_maroon','wg_feather_red','w_dagger']),fly:1,hp:.9,atk:1.2,def:.85,spd:20,weak:['thun'],res:['wind'],a:[B1,A.double('Pençe Kesiği'),A.blind('Çığlık')],sfx:'bat-flapping',mat:['Fırtına Tüyü',.4,6]}),
  M('griffin',{n:'Genç Grifon',b:'bat',hf:'sepia(1) saturate(2) brightness(1.4)',sc:2,fly:1,hp:1.3,atk:1.25,def:1.05,spd:18,weak:['thun'],res:['wind'],a:[B1,A.charge('Pike')],sfx:'bat-flapping',mat:['Grifon Tüyü',.3,9]}),
  M('rocktroll',{n:'Geçit Trolü',L:trl('olive',['l_pants_brown','w_mace']),hp:1.75,atk:1.2,def:1.35,spd:7,weak:['fire'],res:['earth'],a:[B1,A.heal('Yenilenme'),ab('Kaya Fırlat',1.4,{proj:'stone'})],sfx:'troll-hit-1',mat:['Trol Kanı',.3,6]}),
  M('orcraider',{n:'Kartal Geçidi Yağmacısı',L:orc('olive',['c_leather_black','l_pants_black','b_recurve_red']),style:'shoot',hp:.95,atk:1.2,def:.9,spd:14,weak:['ice'],a:[A.shot(),A.arrow('Kanlı Ok')],sfx:'bow',mat:['Ork Dişi',.4,5]}),
  M('goat',{n:'Dağ Koçu',b:'deer',hf:'grayscale(.6) brightness(1.2)',hp:1.2,atk:1.15,def:1.1,spd:16,weak:['ice'],a:[B1,A.charge('Kafa Atma')],sfx:'tail',mat:['Geyik Boynuzu',.35,12]}),
  M('r_aquilor',{n:'Aquilor, Grifonların Atası',b:'bat',hf:'sepia(1) saturate(3) brightness(1.7)',sc:2.6,fly:1,rare:1,hp:1.9,atk:1.45,def:1.2,spd:19,weak:['thun'],res:['wind'],a:[B1,A.storm('Kanat Fırtınası','wind',['blind',.4,3]),A.charge('Gök Pikesi')],sfx:'bat-flapping'}),
  M('r_hornsplitter',{n:'Boynuzkıran',L:mino('fur_white',['c_plate_iron','sp_halberd','h_horned_steel']),style:'thrust',sc:1.3,rare:1,hp:2,atk:1.45,def:1.35,spd:10,weak:['ice'],a:[B1,A.charge(),A.cleave()],sfx:'orc-hit-1'}),
  M('bruthak',{n:'Bruthak, Geçidin Hükümdarı',L:wart('fur_black',['c_plate_steel','l_plate_steel','sh_plate_steel','h_horned_gold','w_waraxe','cape_red']),sc:1.65,boss:1,hp:17,atk:1.45,def:1.4,spd:12,xp:16,g:14,weak:['ice'],res:['earth','phys'],acts:2,
   a:[B1,A.cleave('Dağ Yaran'),A.charge('Yıkım Hücumu'),A.call('Sürü',['mino2']),A.big('Geçidin Hükmü','earth',['stun',.6,1])],phase:{at:.5,msg:'Bruthak kükredi, kayalar yuvarlanmaya başladı!',atk:1.35,spd:4},mm:['mino2'],sig:{slot:'helm',name:'Geçit Hükümdarının Boynuzları',el:'earth'}})],
 rare:['r_aquilor','r_hornsplitter'],boss:'bruthak',
 npcs:[{id:'n10a',role:'quest',hi:'Geçit kapalı kaldıkça kuzeye tek bir kervan geçemez.'},{id:'n10b',role:'shop',hi:'Halat, kanca, iksir.'},{id:'n10c',role:'smith',hi:'Minotor boynuzundan sap yaparım, sağlamdır.'},{id:'n10d',role:'side',hi:'Grifon yumurtası bulursan zengin olursun!'},{id:'n10e',role:'lore',hi:'Bruthak bu geçidin vergisini kanla alır.'}]});
ZT.push({ord:12,name:'Ayaz Ovası',theme:'snow',lv:[0,0],music:'northern_mountains',lore:'Kar fırtınalarının hiç dinmediği uçsuz bucaksız ova. Buz devleri burada uyuyor.',
 mons:[M('icewolf',{n:'Ayaz Kurdu',b:'rimehound',hf:'brightness(1.2)',hp:1.05,atk:1.2,def:1,spd:17,weak:['fire'],res:['ice'],a:[B1,A.bite('Donduran Isırık','freeze'),A.howl()],sfx:'wolf-growl-1',mat:['Kırağı Postu',.4,6]}),
  M('frostgiant',{n:'Kırağı Devi',L:trl('fur_white',['l_plate_iron','c_leather_black','w_mace']),sc:1.25,hp:1.9,atk:1.3,def:1.35,spd:7,weak:['fire'],res:['ice'],a:[B1,A.slam('Buz Darbesi','ice')],sfx:'troll-hit-1',mat:['Trol Kanı',.3,6]}),
  M('iceslime',{n:'Buz Balçığı',b:'slime',hf:'hue-rotate(80deg) brightness(1.5) saturate(.6)',hp:1.2,atk:1.05,def:.9,spd:8,weak:['fire'],res:['ice','phys'],a:[B1,ab('Donduran Dokunuş',1,{el:'ice',st:[['freeze',.3,1]]})],sfx:'mud-glob',mat:['Buz Kristali',.35,6]}),
  M('snowelf',{n:'Kar Elfi Okçu',L:delf('blue',['c_leather_black','h_hood_gray','b_recurve_silver']),style:'shoot',hp:.95,atk:1.3,def:.9,spd:16,weak:['fire'],res:['ice'],a:[A.shot(),A.arrow('Buz Oku','ice')],sfx:'bow',mat:['Buz Kristali',.35,6]}),
  M('wisp',{n:'Kutup Işığı',b:'ghost',hf:'hue-rotate(100deg) brightness(1.6) saturate(2)',ghost:1,fly:1,hp:.85,atk:1.3,def:.8,spd:16,weak:['dark'],res:['ice','phys'],a:[A.bolt('Kutup Işını','ice'),A.sleep('Büyüleyici Işık','ice')],sfx:'wail',mat:['Hayalet Özü',.35,4]}),
  M('yeti2',{n:'Kar Yetisi',L:wolfm('fur_white',['l_pants_gray']),sc:1.15,hp:1.6,atk:1.25,def:1.2,spd:10,weak:['fire'],res:['ice'],a:[B1,ab('Kar Topu',1.3,{el:'ice',proj:'stone'})],sfx:'troll-hit-1',mat:['Yeti Kılı',.35,7]}),
  M('r_rime',{n:'Rimefang, Beyaz Ölüm',b:'rimehound',hf:'brightness(1.6) saturate(.2)',sc:1.5,rare:1,hp:1.9,atk:1.45,def:1.2,spd:19,weak:['fire'],res:['ice'],a:[B1,A.bite('Ölüm Isırığı','freeze'),A.storm('Kar Fırtınası','ice',['freeze',.25,1])],sfx:'wolf-growl-1'}),
  M('r_skadi',{n:'Skadi, Kış Avcısı',L:delf('blue',['c_legion_silver','h_feather_blue','b_great_steel','cape_white']),style:'shoot',rare:1,hp:1.6,atk:1.55,def:1.15,spd:18,weak:['fire'],res:['ice'],a:[A.shot(),A.arrow('Buzul Oku','ice'),A.storm('Buz Yağmuru','ice',['freeze',.25,1])],sfx:'bow'}),
  M('ymir',{n:'Ymir, Ayaz Devi',L:trl('blue',['c_plate_silver','l_plate_silver','h_horned_steel','w_mace','cape_white']),sc:1.9,boss:1,hp:20,atk:1.5,def:1.45,spd:11,xp:18,g:16,weak:['fire'],res:['ice','phys'],acts:2,
   a:[B1,A.slam('Buzul Kırılması','ice'),A.storm('Kıyamet Kışı','ice',['freeze',.35,1]),A.call('Buz Çocukları',['iceslime','icewolf']),A.big('Mutlak Ayaz','ice',['freeze',.7,1])],phase:{at:.5,msg:'Ymir\'in nefesi ovayı dondurdu!',atk:1.35,spd:4},mm:['frostgiant'],sig:{slot:'legs',name:'Ayaz Devinin Dizlikleri',el:'ice'}})],
 rare:['r_rime','r_skadi'],boss:'ymir',
 npcs:[{id:'n12a',role:'quest',hi:'Ymir uyanırsa bu ova bir daha bahar görmez.'},{id:'n12b',role:'shop',hi:'Sıcak kürkler, sıcak iksirler.'},{id:'n12c',role:'smith',hi:'Soğuk metal kırılgan olur. Benim metalim değil.'},{id:'n12d',role:'side',hi:'Kızakçılar kayboldu. Kurtlar mı, devler mi?'},{id:'n12e',role:'lore',hi:'Devler dünyanın ilk sakinleriydi.'}]});
ZT.push({ord:14,name:'Batık Ada',theme:'coast',lv:[0,0],music:'traveling_minstrels',lore:'Fırtınada batan bir filonun mezarlığı. Ölü korsanlar hâlâ hazine bekliyor.',
 mons:[M('skpirate',{n:'Batık Korsan',L:skl(['c_shirt_maroon','l_pants_navy','h_feather_black','w_saber']),hp:1.2,atk:1.25,def:1.15,spd:12,weak:['holy','thun'],res:['dark','ice'],a:[B1,A.double('Pala Dansı'),A.steal('Lanetli Ganimet')],sfx:'skeleton-hit-1',mat:['Korsan Altını',.3,10]}),
  M('crab',{n:'Kırmızı Dev Yengeç',b:'spider',hf:'hue-rotate(-90deg) saturate(2.5) brightness(1.2)',hp:1.4,atk:1.2,def:1.5,spd:10,weak:['thun'],res:['phys','ice'],a:[B1,ab('Kıskaç',1.3,{st:[['bleed',.4,3]]})],sfx:'bite',mat:['Yengeç Kabuğu',.35,9]}),
  M('naga2',{n:'Mercan Naga',L:naga('green',['c_legion_bronze','sp_trident_gold']),style:'thrust',hp:1.15,atk:1.25,def:1.05,spd:14,weak:['thun'],res:['ice'],a:[B1,A.storm('Gelgit','ice',['slow',.4,3])],sfx:'spear',mat:['Deniz Pulu',.4,7]}),
  M('frog2',{n:'Tuzlu Kurbağa Adam',b:'frogman',hf:'hue-rotate(120deg)',hp:1.15,atk:1.15,def:1,spd:13,weak:['thun'],res:['ice'],a:[B1,ab('Dil Kırbacı',1.2,{st:[['slow',.5,3]]})],sfx:'mud-glob',mat:['Kurbağa Bezi',.4,4]}),
  M('drowned',{n:'Boğulmuş Tayfa',L:zmb(['l_pants_navy','c_shirt_navy'],'zombie_green'),hp:1.45,atk:1.1,def:1,spd:6,weak:['fire','holy','thun'],res:['dark','ice'],a:[B1,ab('Deniz Suyu Nefesi',.8,{tgt:'all',el:'ice',st:[['slow',.4,3]],w:1})],sfx:'zombie-attack',mat:['Mezar Toprağı',.4,2]}),
  M('seaghost',{n:'Deniz Feneri Ruhu',b:'ghost',hf:'hue-rotate(160deg) saturate(1.5)',ghost:1,fly:1,hp:.95,atk:1.3,def:.85,spd:16,weak:['holy'],res:['phys','ice'],a:[B1,A.drain(),A.sleep('Sis Şarkısı')],sfx:'wail',mat:['Hayalet Özü',.35,4]}),
  M('r_blackhook',{n:'Karakanca Silas',L:skl(['c_tabard_black','h_feather_maroon','w_saber','cape_black']),sc:1.2,rare:1,hp:1.8,atk:1.5,def:1.25,spd:15,weak:['holy'],res:['dark'],a:[B1,A.double(),A.call('Ölü Tayfa',['skpirate'])],sfx:'skeleton-hit-1'}),
  M('r_kraken',{n:'Kraken Yavrusu',b:'worm',hf:'hue-rotate(260deg) saturate(2)',sc:2,rare:1,hp:2.1,atk:1.45,def:1.3,spd:11,weak:['thun'],res:['ice','phys'],a:[B1,ab('Dokunaç Sarma',1.2,{tgt:'all',st:[['stun',.25,1]],w:1})],sfx:'tail'}),
  M('morvane',{n:'Kaptan Morvane, Batık Filonun Efendisi',L:skl(['c_tabard_maroon','l_pants_black','h_feather_black','w_glow_blue','cape_red','n_gem_blue']),sc:1.6,boss:1,hp:21,atk:1.5,def:1.4,spd:13,xp:19,g:18,weak:['holy','thun'],res:['dark','ice'],acts:2,
   a:[B1,A.double('Hayalet Pala'),A.storm('Topçu Salvosu','fire',['burn',.4,3]),A.call('Batık Tayfa',['skpirate','drowned']),A.big('Davy\'nin Laneti','ice',['freeze',.6,1])],phase:{at:.5,msg:'Morvane\'nin hayalet gemisi sisten çıktı!',atk:1.35,spd:4},mm:['skpirate'],sig:{slot:'ring',name:'Morvane\'nin Mühür Yüzüğü',el:'ice'}})],
 rare:['r_blackhook','r_kraken'],boss:'morvane',
 npcs:[{id:'n14a',role:'quest',hi:'Batık filo her gece yeniden yüzeye çıkıyor. Ve her gece birini alıyor.'},{id:'n14b',role:'shop',hi:'Tuz, rom, iksir.'},{id:'n14c',role:'smith',hi:'Pas her şeyi yer, ben de pası yerim.'},{id:'n14d',role:'side',hi:'Bu kıyıdaki her kum tanesinin altında altın var derler.'},{id:'n14e',role:'lore',hi:'Morvane hazinesini denize gömdü; deniz de onu.'}]});
ZT.push({ord:20,name:'Kanlı Ay Ormanı',theme:'cursed',lv:[0,0],music:'the_king_is_dead',lore:'Ayın hep kızıl doğduğu lanetli orman. Kurtadamlar ve vampir kontları burada avlanıyor.',
 mons:[M('werewolf',{n:'Kanlı Ay Kurtadamı',L:wolfm('fur_grey',['l_pants_black']),hp:1.5,atk:1.5,def:1.2,spd:18,weak:['holy','fire'],res:['dark'],a:[B1,A.bite('Kurtadam Pençesi'),A.howl('Kızıl Ay Uluması')],sfx:'wolf-growl-1',mat:['Kurtadam Kürkü',.35,16]}),
  M('vampire2',{n:'Kan Emici Soylu',L:vamp('pale_green',['c_tabard_black','l_pants_black','w_saber','cape_red']),hp:1.25,atk:1.5,def:1.15,spd:16,weak:['holy','fire'],res:['dark'],a:[B1,A.drain('Kan Öpücüğü'),A.sleep('Hipnotik Bakış')],sfx:'bite',mat:['Vampir Dişi',.3,9]}),
  M('witch',{n:'Kızıl Cadı',L:hum('f','light','long','redhead',['c_robe_black','h_wizard_black','m_gnarled_dark']),style:'cast',hp:1,atk:1.6,def:.95,spd:14,weak:['holy'],res:['dark'],a:[A.bolt('Kan Büyüsü','dark'),A.curse('Kızıl Lanet'),A.heal()],sfx:'magic-dark',mat:['Kara Ruh Taşı',.3,10]}),
  M('bloodbat',{n:'Kan Yarasası',b:'bat',hf:'hue-rotate(100deg) saturate(2.5) brightness(.8)',fly:1,hp:.95,atk:1.35,def:.85,spd:21,weak:['holy'],a:[B1,A.drain('Kan Emme')],sfx:'bat-flapping',mat:['Yarasa Kanadı',.4,2]}),
  M('bloodspider',{n:'Kızıl Dul',b:'spider',hf:'hue-rotate(-40deg) saturate(3) brightness(.7)',hp:1.2,atk:1.45,def:1.1,spd:16,weak:['fire'],a:[B1,A.poison('Kan Zehri'),A.web()],sfx:'bite',mat:['Örümcek İpeği',.4,3]}),
  M('hound',{n:'Cehennem Tazısı',b:'wolf',hf:'sepia(1) saturate(6) hue-rotate(-30deg) brightness(.6)',hp:1.25,atk:1.45,def:1.05,spd:19,weak:['ice','holy'],res:['fire'],a:[B1,A.bite('Alevli Isırık','burn')],sfx:'wolf-growl-1',mat:['Kurt Kürkü',.4,2]}),
  M('r_lilith',{n:'Lilith, Kan Kontesi',L:vamp('light',['c_robe_red','h_crown_red','m_s_red','wg_batx_red']),style:'cast',fly:1,rare:1,hp:2,atk:1.7,def:1.3,spd:18,weak:['holy'],res:['dark'],a:[A.bolt('Kan Mızrağı','dark'),A.drain(),A.call('Yarasalar',['bloodbat'])],sfx:'magic-dark'}),
  M('r_gevaudan',{n:'Gévaudan Canavarı',b:'wolf',hf:'brightness(.3) contrast(1.6)',sc:1.7,rare:1,hp:2.3,atk:1.7,def:1.3,spd:20,weak:['holy'],res:['dark'],a:[B1,A.bite('Parçalayan Çene'),A.howl()],sfx:'wolf-growl-1'}),
  M('lycaon',{n:'Lycaon, Kanlı Ayın Kralı',L:wolfm('fur_black',['c_plate_iron','l_plate_iron','h_crown_red','cape_red']),sc:1.7,boss:1,hp:28,atk:1.7,def:1.55,spd:17,xp:24,g:22,weak:['holy','fire'],res:['dark','phys'],acts:2,
   a:[B1,A.bite('Kral Pençesi'),A.howl('Ay Çağrısı'),A.call('Sürü',['werewolf']),A.big('Kızıl Ay Katliamı','dark',['bleed',1,3])],phase:{at:.5,msg:'Ay kana boyandı, Lycaon tam dönüşümünü tamamladı!',atk:1.4,spd:5},mm:['werewolf'],sig:{slot:'gloves',name:'Lycaon\'un Pençeleri',el:'dark'}})],
 rare:['r_lilith','r_gevaudan'],boss:'lycaon',
 npcs:[{id:'n20a',role:'quest',hi:'Dolunay her ay biraz daha kızarıyor. Yakında hiç batmayacak.'},{id:'n20b',role:'shop',hi:'Gümüş, sarımsak, kutsal su.'},{id:'n20c',role:'smith',hi:'Gümüş kaplama mı? Kurtadam için tek çare.'},{id:'n20d',role:'side',hi:'Köyümüzden her gece biri kayboluyor.'},{id:'n20e',role:'lore',hi:'Lycaon bir zamanlar bir kraldı. Tanrılara kafa tuttu.'}]});
ZT.push({ord:23,name:'Hiçlik Sınırı',theme:'void',lv:[0,0],music:'revelation',lore:'Gerçekliğin yırtıldığı sınır. Yıldızlar burada bir bir göz kırpıp sönüyor.',
 mons:[M('voidwalker',{n:'Hiçlik Yürüyücüsü',L:alien('lavender',['c_robe_black','m_s_dark']),style:'cast',hp:1.2,atk:1.75,def:1.15,spd:15,weak:['holy'],res:['dark'],a:[A.bolt('Hiçlik Oku','dark'),A.curse()],sfx:'magic-dark',mat:['Boşluk Kristali',.3,25]}),
  M('voideye2',{n:'Sınır Gözcüsü',b:'eyeball',hf:'hue-rotate(250deg) saturate(2.5)',sc:1.3,fly:1,hp:1.15,atk:1.7,def:1.05,spd:14,weak:['holy'],res:['dark'],a:[ab('Kozmik Bakış',1.35,{el:'dark',proj:'dark',w:3}),A.sleep('Sonsuz Bakış')],sfx:'magic-dark',mat:['Göz Taşı',.3,4]}),
  M('demon2',{n:'Sınır İblisi',L:demon('blue',['l_plate_iron','w_scythe'],'purple'),fly:1,hp:1.5,atk:1.7,def:1.35,spd:16,weak:['holy'],res:['dark','fire'],a:[B1,A.cleave('Tırpan'),A.storm('Hiçlik Ateşi','dark',['burn',.4,3])],sfx:'bite',mat:['İblis Boynuzu',.3,11]}),
  M('shade2',{n:'Yıldızsız Gölge',b:'ghost',hf:'brightness(.2) contrast(1.6) hue-rotate(260deg)',ghost:1,fly:1,hp:1.15,atk:1.75,def:1,spd:18,weak:['holy'],res:['phys','dark'],a:[B1,A.drain('Işık Yutma')],sfx:'wail',mat:['Gölge Özü',.35,16]}),
  M('voidknight2',{n:'Sınır Muhafızı',L:alien('blue',['c_plate_gold','l_plate_gold','h_armet_gold','sp_dragon_dark','cape_purple']),style:'thrust',hp:1.75,atk:1.7,def:1.65,spd:12,weak:['holy'],res:['dark','phys'],a:[B1,A.guard(),A.big('Hiçlik Mızrağı','dark')],sfx:'spear',mat:['Boşluk Kristali',.3,25]}),
  M('voidspider',{n:'Hiçlik Dokumacısı',b:'lurker',hf:'hue-rotate(200deg) saturate(2) brightness(.6)',hp:1.35,atk:1.65,def:1.25,spd:16,weak:['holy'],res:['dark'],a:[B1,A.web('Hiçlik Ağı'),A.poison('Kozmik Zehir')],sfx:'bite',mat:['Örümcek İpeği',.4,3]}),
  M('r_azael',{n:'Azael, Düşmüş Melek',L:hum('m','light','long','platinum',['c_plate_silver','l_plate_silver','wg_feather_black','w_glow_red','cape_black']),sc:1.2,fly:1,rare:1,hp:2.4,atk:1.9,def:1.55,spd:18,weak:['dark'],res:['holy'],a:[B1,A.storm('Kara Işık','holy',['blind',.4,3]),A.big('Düşüşün Kılıcı','dark')],sfx:'club'}),
  M('r_null',{n:'Sıfır, Varlığın Sonu',b:'slime',hf:'invert(1) hue-rotate(180deg)',sc:2,rare:1,hp:2.6,atk:1.8,def:1.6,spd:9,weak:['holy'],res:['phys','dark','fire','ice'],a:[B1,ab('Silinme',1.3,{st:[['atkdn',.6,3],['defdn',.6,3]]})],sfx:'mud-glob'}),
  M('xalatath',{n:'Xal\'atath, Sınırın Bekçisi',L:alien('lavender',['c_robe_purple','h_crown_blue','m_diamond_dark','wg_lunar_purple','sh_mantal_black']),style:'cast',sc:1.75,fly:1,boss:1,hp:36,atk:1.8,def:1.7,spd:16,xp:32,g:30,weak:['holy'],res:['dark','fire','ice'],acts:2,
   a:[A.bolt('Kozmik Mızrak','dark'),A.storm('Gerçeklik Yırtığı','dark',['defdn',.5,3]),A.call('Sınır Çocukları',['voidwalker','shade2']),A.big('Hiçliğin Kucağı','dark',['sleep',.6,2])],phase:{at:.5,msg:'Sınır yırtıldı, Xal\'atath gerçek suretini gösterdi!',atk:1.4,spd:5},mm:['voidwalker'],sig:{slot:'offhand',name:'Sınırın Gözü',el:'dark'}})],
 rare:['r_azael','r_null'],boss:'xalatath',
 npcs:[{id:'n23a',role:'quest',hi:'Burası dünyanın son kıyısı. Ötesi... düşünmek bile istemiyorum.'},{id:'n23b',role:'shop',hi:'Başka dünyalardan mallar.'},{id:'n23c',role:'smith',hi:'Yıldız tozu metali kutsar.'},{id:'n23d',role:'side',hi:'Gerçeklik burada ince. Dikkatli bas.'},{id:'n23e',role:'lore',hi:'Xal\'atath kapının bekçisi. Kapıyı kim açtı, bilinmez.'}]});
ZT.sort((a,b)=>a.ord-b.ord);
// seviye aralıkları: 24 bölge, 1-100
const ZONE_LEVELS=[
 [1,10],[10,15],[15,19],[19,23],[23,27],[27,31],
 [31,35],[35,39],[39,43],[43,47],[47,51],[51,55],
 [55,59],[59,63],[63,67],[67,71],[71,75],[75,79],
 [79,83],[83,87],[87,91],[91,95],[95,98],[98,100]
];
ZT.forEach((z,i)=>{z.lv=ZONE_LEVELS[i]||[98,100]});
/* ---- NPC isimleri: oyunlara yakışır fantastik isimler ---- */
const NPCN=['Aldric Vossmere','Brannoc Ironbeard','Thessaly Amberglow','Orin Kestrelwood','Maelis Duskwarden','Gorrim Stonefist','Elowen Thornbriar','Corvin Ashgrave','Isolde Winterhall','Harrek Blackforge','Seraphel Lightvale','Tobias Goldhand','Ysolde Fernwhisper','Durgan Rockspine','Lyra Moonbrook','Fenwick Brightquill','Rurik Stormhammer','Nimue Silverlake','Cedric Ravenholt','Aveline Dawnspire','Bjorn Frostbeard','Kaelen Swiftarrow','Morwen Shadowmere','Theron Ironvale','Ilsa Emberheart','Grimwald Oakenshield','Petra Coppervein','Edric Wolfsbane','Saria Nightbloom','Valen Highmoor','Hilda Anvilborn','Dorian Grayhollow','Ophelia Starwind','Ragnar Hammerfall','Marisol Sunreach','Alaric Thornwood','Brienne Stonewatch','Caspian Tidecaller','Freya Snowmantle','Lucan Cinderfall','Mira Wildroot','Osric Blackwater','Rowena Ashdown','Sigurd Ironhelm','Talia Windrider','Ulric Grimstone','Vesna Frostpetal','Wystan Goldleaf','Yorick Bonechant','Zara Sandstrider','Anselm Brightforge','Bram Mosshollow','Calla Dewmere','Desmond Hawkridge','Ebba Runecarver','Faelan Greenmantle','Gwendolyn Rosethorn','Halvard Steelbreaker','Ingrid Coldharbor','Jareth Nightingale','Keira Flamewhisper','Leoric Dunmore','Magnus Rockhewer','Nessa Brightwater','Oswin Tallowmere','Perrin Quickfoot','Quilla Starfall','Roderick Valemont','Sabine Gloomwood','Tristan Dawnshield','Una Mistwalker','Varric Stoneheart','Wren Larkspur','Xander Vale','Ysabel Thornfield','Zoltan Darkmoor','Agnar Frostfang','Belisa Sunflower','Cormac Ironwood','Delphine Seashell','Eirik Wavebreaker','Fiora Silkweaver','Garrick Mudtoe','Helka Rimeheart','Ivor Saltbeard','Jessamy Pale','Korvin Ashenfell','Liesel Brightwind','Malachi Grave','Nadia Sandsong','Odo Blackmantle','Pia Redcap','Quentin Hollowell','Rhea Stormbloom','Sven Bearhide','Tamsin Wildeheart','Ulla Snowdrift','Vidar Grimfrost','Willa Fenmoor','Yannick Coldwell','Zelda Moonshadow','Ansgar Bloodaxe','Brynja Skald','Caelum Starforge','Dagny Ironrose','Eldric Mournvale','Fianna Glade','Gunnar Steelfist','Hesper Twilight','Ivanna Coldsteel','Jorund Earthshaker','Kassia Dawnfire','Lothar Grimward','Mabel Honeydew','Nils Driftwood','Oona Mirewater','Piotr Stonehammer','Riona Swiftwind','Soren Duskblade'];
let NI=0;ZT.forEach(z=>z.npcs.forEach(n=>{if(n.role==='ally')return;n.n=NPCN[NI++%NPCN.length]}));
const TRN=['Vaelric','Sorcha','Thalion','Brunhild','Kael\'thas','Orlaith','Gideon','Ysmera','Halvar','Isembard','Rhoswen','Torvin','Elspeth','Darian','Morrigaine','Aurik','Sylvane','Garrow','Liora','Baldric','Nerys','Cassian','Elowyn','Ozric'];
const BTN=['Kaptan Hargrave','Varda Bloodmark','Osric Bounty','Selene Markwright','Garron Ledger','Tessa Grimseal'];
const CFN=['Hilda Anvilheart','Bram Rootwise','Ysra Vellmoor','Torben Ashcroft','Mirela Hammerglen','Kaelin Orewright'];
ZT.forEach((z,i)=>z.npcs.push({id:'crf'+i,n:CFN[i%CFN.length],role:'craft',hi:'Cevher, ot ve odun getir; iksir, taş, mücevher ve eşya yapalım.'}));
const RFN=['Ithriel Gatewarden','Morvaine Riftwatch','Kestrel Oldmoor','Sorrin Stoneseal','Aldra Thresholde','Veyl Towerhand'];
ZT.forEach((z,i)=>z.npcs.push({id:'rft'+i,n:RFN[i%RFN.length],role:'rift',hi:'Kadim kapılar yalnız cesurlara açılır. Zindanlar mı, yoksa sonu olmayan Kule mi?'}));
ZT.forEach((z,i)=>z.npcs.push({id:'bty'+i,n:BTN[i%BTN.length],role:'bounty',hi:'Ödül panosunda her zaman iş var. Kan dökülür, altın akar.'}));
// v7: yetenek eğitmeni kaldırıldı
//ZT.forEach((z,i)=>z.npcs.push({id:'trn'+i,n:TRN[i%TRN.length],role:'trainer',hi:'Güç satın alınmaz, öğrenilir. Ama öğretmenin de bir bedeli var.'}));
/* ---- Gizli dünya bossları (bölgede saklı, çok güçlü, garanti efsanevi düşürür) ---- */
const WORLDBOSS=[
 {zn:'Kurtini Ormanı',key:M('wb_silvaran',{n:'Silvaran, Kadim Orman Ruhu',b:'deer',hf:'hue-rotate(80deg) saturate(1.5) brightness(1.4)',sc:1.8,boss:1,wb:1,hp:9,atk:1.4,def:1.3,spd:17,xp:12,g:12,weak:['fire'],res:['earth'],a:[B1,A.charge('Kadim Boynuz'),A.storm('Orman Gazabı','earth',['slow',.5,3]),A.heal('Ormanın Nefesi')],sig:{slot:'ring',name:'Silvaran\'ın Yaprağı',el:'earth'}}),lv:16},
 {zn:'Lanetli Krallık',key:M('wb_pumpking',{n:'Kabak Kral Gourdmar',b:'pumpking',sc:2.6,boss:1,wb:1,hp:14,atk:1.6,def:1.5,spd:13,xp:18,g:20,weak:['fire','holy'],res:['dark'],a:[B1,A.breath('Kabak Bombası','fire',['burn',.6,3]),A.call('Lanetli Hasat',['jack']),A.curse('Hasat Laneti')],sig:{slot:'helm',name:'Kabak Kralın Tacı',el:'dark'}}),lv:58},
 {zn:'Kristal Derinlikler',key:M('wb_oculon',{n:'Oculon, Her Şeyi Gören',b:'eyeball',hf:'hue-rotate(300deg) saturate(2)',sc:3,fly:1,boss:1,wb:1,hp:16,atk:1.7,def:1.5,spd:15,xp:22,g:24,weak:['dark'],res:['holy','thun'],a:[ab('Her Şeyi Gören Işın',1.6,{el:'holy',proj:'holy',w:3}),A.curse('Bilinç Kırılması'),A.sleep('Hipnoz','holy')],sig:{slot:'amulet',name:'Oculon\'un Gözü',el:'holy'}}),lv:76},
 {zn:'Ejder Yuvası',key:M('wb_morgrath',{n:'Morgrath, Kara Ejder',b:'dragon',hf:'grayscale(1) brightness(.45) contrast(1.5)',sc:1.25,fly:1,boss:1,wb:1,hp:22,atk:1.85,def:1.7,spd:16,xp:30,g:30,weak:['holy'],res:['fire','dark','phys'],acts:2,a:[B1,A.breath('Kara Alev','dark',['burn',.7,3]),A.big('Gölge Kıyameti','dark',['atkdn',1,3])],sig:{slot:'offhand',name:'Morgrath\'ın Pulu',el:'dark'}}),lv:92}
];
/* ---- Olay yaratıkları ---- */
M('tgoblin',{n:'Hazine Goblini',L:gob('bright_green',['c_leather_maroon','l_pants_brown','h_hood_maroon','cape_yellow']),evt:1,hp:2.2,atk:.5,def:1.1,spd:22,xp:2,g:12,weak:[],a:[ab('Kaçış Denemesi',0,{tgt:'self',buff:[['evade',2]],w:3}),ab('Altın Fırlat',.6,{proj:'stone',w:1})],sfx:'bite',mat:['Güçlendirme Taşı',1,1]});
/* ---- Özel ---- */
M('mimic',{n:'Mimik Sandık',mimic:1,hp:2.2,atk:1.4,def:1.6,spd:11,xp:3,g:6,weak:['fire'],res:['phys'],a:[ab('Isırık',1.6,{w:2}),ab('Altın Fırlat',.9,{tgt:'all',proj:'stone',w:1})],sfx:'bite'});
// silah tipine göre saldırı stili
for(const k in EN){const d=EN[k];if(d.L&&!d.style){const v=d.L.vis.join(',');d.style=/(^|,)b_/.test(v)?'shoot':/(^|,)m_/.test(v)?'cast':/(^|,)sp_/.test(v)?'thrust':'slash'}}

/* ================= Bölgeler ve görevler ================= */
const ZONES=ZT.map((z,zi)=>{const regs=z.mons.filter(k=>!EN[k].rare&&!EN[k].boss);return Object.assign(z,{mons:regs,rare:z.rare,boss:z.boss})});
/* ---- Saha bossları: her bölgede 3-4 adlı güçlü yaratık ---- */
const FBN=['Gorthak','Vyrmora','Skarn','Hel\'gath','Morvane','Drekkar','Ysolde','Brakka','Thessar','Krul','Ombrith','Vasska','Zul\'mar','Grenda','Nyxara','Ruuk','Malgrim','Seraveth','Odrak','Ilvaine','Karrog','Velith','Torgrim','Xandra'];
const FBT=['Kadim','Kudurmuş','Lanetli','Dev','Kara','Yaşlı','Vahşi','Kızıl','Gölge','Taş Derili','Kanlı','Ölümsüz'];
const FBF=['hue-rotate(150deg) saturate(1.6) brightness(.9)','saturate(2.2) brightness(.8) sepia(.35)','brightness(.62) contrast(1.5) saturate(1.3)','hue-rotate(290deg) saturate(1.8)','hue-rotate(60deg) saturate(1.7) brightness(1.05)','grayscale(.6) brightness(1.3) contrast(1.2)'];
let fbSeed=7;const fbR=()=>(fbSeed=(fbSeed*16807)%2147483647)/2147483647;
ZONES.forEach((Z,zi)=>{const n=zi>=6?4:3,base=Z.mons.slice().sort(()=>fbR()-.5).slice(0,n);Z.fbs=[];
 base.forEach((bk,k)=>{const b=EN[bk],key='fb_'+zi+'_'+k,nm=FBN[(zi*3+k*7)%FBN.length]+', '+FBT[(zi+k*5)%FBT.length]+' '+b.n.split(',')[0],flt=FBF[(zi+k)%FBF.length];
  const d=Object.assign({},b,{n:nm,fb:1,base:bk,sc:(b.sc||1)*1.45,xp:(b.xp||1),g:(b.g||1),mm:[bk,bk],mat:b.mat?[b.mat[0],1,b.mat[2]||1]:null,
   a:(b.a||[]).concat([ab('Hükmün Darbesi',1.25,{tgt:'all',w:1}),ab('Ezici Vuruş',2.1,{w:1,st:[['stun',.25,1]]})])});
  delete d.rare;if(b.L)d.cf=flt;else d.hf=(b.hf?b.hf+' ':'')+flt;
  EN[key]=d;Z.fbs.push({key,lv:Math.min(Z.lv[1]+1,Z.lv[0]+Math.round((k+1)*(Z.lv[1]-Z.lv[0]+2)/n))})})});
const LASTZ=ZONES.length-1;ZONES.forEach((Zn,zi)=>{EN[Zn.boss].hp=zi===LASTZ?8:4.5+zi*.15;Zn.bossLv=Zn.lv[1]+1+(zi===LASTZ?2:0)});
WORLDBOSS.forEach(w=>{w.z=ZONES.findIndex(z=>z.name===w.zn);w.lv=ZONES[w.z].lv[1]+6});
const QS={};
const nm=k=>EN[k].n.split(',')[0];
function addQ(id,o){QS[id]=Object.assign({id,xpf:.5,gf:1,item:0},o)}
ZONES.forEach((Zn,zi)=>{
 const L0=Zn.lv[0],L1=Zn.lv[1],m=Zn.mons,r=Zn.rare,giver=Zn.npcs.find(n=>n.role==='quest'),side=Zn.npcs.find(n=>n.role==='side'),lore=Zn.npcs.find(n=>n.role==='lore')||side;
 const mat=k=>EN[k].mat,lvAt=f=>Math.round(L0+(L1-L0)*f),prev=zi?'q'+(zi-1)+'_m6':0;
 const col=(k,n)=>({kind:'col',en:[k],mat:mat(k)[0],chance:mat(k)[1],n});
 // ana zincir
 const main=[
  [{kind:'kill',en:[m[0]],n:6},'İlk Kan',(a)=>a+' yolları kesiyor. 6 tanesini temizle de köylüler nefes alsın.',0,.45,1,0],
  [col(m[1],4),'Kanıt Getir',()=>'Bize '+mat(m[1])[0]+' lazım. '+nm(m[1])+' avla ve 4 tane getir. Her birinden düşmeyebilir, sabırlı ol.',.15,.5,1.1,1],
  [{kind:'kill',en:[m[2],m[3]],n:8},'Kuşatmayı Kır',()=>nm(m[2])+' ve '+nm(m[3])+' sürüleri kampı kuşatıyor. 8 tanesini yen.',.3,.55,1.2,0],
  [{kind:'kill',en:[r[0]],n:1},'Adı Olan Canavar',()=>'Bölgede '+EN[r[0]].n+' adında bir canavar dolaşıyor. Nadir görünür; bulursan haklarsın.',.45,.7,1.5,2],
  [col(m[4],5),'Büyük Hazırlık',()=>'Boss\'la yüzleşmeden önce '+mat(m[4])[0]+' lazım: 5 tane. Ondan iksir ve zırh yapacağız.',.6,.6,1.3,0],
  [{kind:'kill',en:[m[5],m[0],m[1]],n:12},'Son Hat',()=>'Boss\'un iline giden yolu aç: '+nm(m[5])+', '+nm(m[0])+' ya da '+nm(m[1])+' fark etmez, 12 tane.',.8,.6,1.3,2],
  [{kind:'kill',en:[Zn.boss],n:1},EN[Zn.boss].n.split(',')[0],()=>EN[Zn.boss].n+' seni bekliyor. Seviyen yetmezse önce güçlen, sonra gel.',1,1.4,3,4]];
 main.forEach((q,i)=>{const [goal,t,tx,f,xpf,gf,item]=q;const min=i===6?Zn.bossLv-1:Math.max(1,lvAt(f));
  addQ('q'+zi+'_m'+i,Object.assign({z:zi,npc:giver.id,pre:i?'q'+zi+'_m'+(i-1):prev,t,tx:tx(nm(m[0])),min,lv:Math.max(min,lvAt(f)),xpf,gf,item,boss:i===6,summon:i===6?Zn.summon:null},goal))});
 giver.quests=main.map((_,i)=>'q'+zi+'_m'+i);
 // yan görevler
 const sq=[
  [{kind:'kill',en:[m[3]],n:8},'Avcı Payı',()=>nm(m[3])+' sürüsü çok kalabalık. 8 tanesini avla, sana pay ayırırım.',.1,.45,1,0,side],
  [col(m[0],5),'Değerli Ganimet',()=>mat(m[0])[0]+' iyi para eder. 5 tane getir, ödülü bölüşelim.',.25,.5,1.2,1,side],
  [{kind:'chest',n:3},'Gömülü Sandıklar',()=>'Bu bölgede eski sandıklar gömülü. 3 tanesini aç. Dikkat: bazıları ısırır.',.05,.4,1.1,0,lore],
  [{kind:'kill',en:[r[1]],n:1},'Efsane Avı',()=>EN[r[1]].n+' hakkında hikâyeler anlatılır. Gerçek mi, göster bana.',.55,.7,1.6,2,side],
  [col(m[5],6),'Usta İşi',()=>'Ustalar '+mat(m[5])[0]+' arıyor. 6 tane getir.',.5,.55,1.3,0,lore],
  [{kind:'kill',en:m.slice(),n:20},'Bölgeyi Temizle',()=>'Bu topraklardaki her türden 20 yaratık yen. Kim olursa.',.7,.7,1.5,3,side]];
 sq.forEach((q,i)=>{const [goal,t,tx,f,xpf,gf,item,npc]=q;const min=Math.max(1,lvAt(f));addQ('q'+zi+'_s'+i,Object.assign({z:zi,npc:npc.id,pre:0,t,tx:tx(),min,lv:min,xpf,gf,item},goal))});
 side.quests=(side.quests||[]).concat(sq.filter(q=>q[7]===side).map((q)=>'q'+zi+'_s'+sq.indexOf(q)));
 if(lore!==side)lore.quests=sq.filter(q=>q[7]===lore).map(q=>'q'+zi+'_s'+sq.indexOf(q));
 else side.quests=sq.map((q,i)=>'q'+zi+'_s'+i);
 if(Zn.allyQ){const [aid,mk]=Zn.allyQ,n=Zn.npcs.find(x=>x.ally===aid),id='qa'+zi;
  addQ(id,{z:zi,npc:aid,pre:0,t:'Yoldaşın Sınavı',tx:n.n+' sana güvenmek için kanıt istiyor: '+nm(mk)+' türünden 10 tane yen.',kind:'kill',en:[mk],n:10,min:L0+1,lv:L0+1,ally:aid});n.quests=[id]}
});
