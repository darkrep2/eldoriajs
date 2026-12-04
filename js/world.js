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
const MAT={};
 // malzeme adı -> {v:değer}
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
ZT.forEach((z,i)=>{z.lv=[Math.max(1,Math.round(1+i*99/ZT.length)),Math.round(1+(i+1)*99/ZT.length)]});
/* ---- NPC isimleri: oyunlara yakışır fantastik isimler ---- */
const NPCN=['Aldric Vossmere','Brannoc Ironbeard','Thessaly Amberglow','Orin Kestrelwood','Maelis Duskwarden','Gorrim Stonefist','Elowen Thornbriar','Corvin Ashgrave','Isolde Winterhall','Harrek Blackforge','Seraphel Lightvale','Tobias Goldhand','Ysolde Fernwhisper','Durgan Rockspine','Lyra Moonbrook','Fenwick Brightquill','Rurik Stormhammer','Nimue Silverlake','Cedric Ravenholt','Aveline Dawnspire','Bjorn Frostbeard','Kaelen Swiftarrow','Morwen Shadowmere','Theron Ironvale','Ilsa Emberheart','Grimwald Oakenshield','Petra Coppervein','Edric Wolfsbane','Saria Nightbloom','Valen Highmoor','Hilda Anvilborn','Dorian Grayhollow','Ophelia Starwind','Ragnar Hammerfall','Marisol Sunreach','Alaric Thornwood','Brienne Stonewatch','Caspian Tidecaller','Freya Snowmantle','Lucan Cinderfall','Mira Wildroot','Osric Blackwater','Rowena Ashdown','Sigurd Ironhelm','Talia Windrider','Ulric Grimstone','Vesna Frostpetal','Wystan Goldleaf','Yorick Bonechant','Zara Sandstrider','Anselm Brightforge','Bram Mosshollow','Calla Dewmere','Desmond Hawkridge','Ebba Runecarver','Faelan Greenmantle','Gwendolyn Rosethorn','Halvard Steelbreaker','Ingrid Coldharbor','Jareth Nightingale','Keira Flamewhisper','Leoric Dunmore','Magnus Rockhewer','Nessa Brightwater','Oswin Tallowmere','Perrin Quickfoot','Quilla Starfall','Roderick Valemont','Sabine Gloomwood','Tristan Dawnshield','Una Mistwalker','Varric Stoneheart','Wren Larkspur','Xander Vale','Ysabel Thornfield','Zoltan Darkmoor','Agnar Frostfang','Belisa Sunflower','Cormac Ironwood','Delphine Seashell','Eirik Wavebreaker','Fiora Silkweaver','Garrick Mudtoe','Helka Rimeheart','Ivor Saltbeard','Jessamy Pale','Korvin Ashenfell','Liesel Brightwind','Malachi Grave','Nadia Sandsong','Odo Blackmantle','Pia Redcap','Quentin Hollowell','Rhea Stormbloom','Sven Bearhide','Tamsin Wildeheart','Ulla Snowdrift','Vidar Grimfrost','Willa Fenmoor','Yannick Coldwell','Zelda Moonshadow','Ansgar Bloodaxe','Brynja Skald','Caelum Starforge','Dagny Ironrose','Eldric Mournvale','Fianna Glade','Gunnar Steelfist','Hesper Twilight','Ivanna Coldsteel','Jorund Earthshaker','Kassia Dawnfire','Lothar Grimward','Mabel Honeydew','Nils Driftwood','Oona Mirewater','Piotr Stonehammer','Riona Swiftwind','Soren Duskblade'];
let NI=0;
ZT.forEach(z=>z.npcs.forEach(n=>{if(n.role==='ally')return;n.n=NPCN[NI++%NPCN.length]}));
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
let fbSeed=7;
const fbR=()=>(fbSeed=(fbSeed*16807)%2147483647)/2147483647;
ZONES.forEach((Z,zi)=>{const n=zi>=6?4:3,base=Z.mons.slice().sort(()=>fbR()-.5).slice(0,n);Z.fbs=[];
 base.forEach((bk,k)=>{const b=EN[bk],key='fb_'+zi+'_'+k,nm=FBN[(zi*3+k*7)%FBN.length]+', '+FBT[(zi+k*5)%FBT.length]+' '+b.n.split(',')[0],flt=FBF[(zi+k)%FBF.length];
  const d=Object.assign({},b,{n:nm,fb:1,base:bk,sc:(b.sc||1)*1.45,xp:(b.xp||1),g:(b.g||1),mm:[bk,bk],mat:b.mat?[b.mat[0],1,b.mat[2]||1]:null,
   a:(b.a||[]).concat([ab('Hükmün Darbesi',1.25,{tgt:'all',w:1}),ab('Ezici Vuruş',2.1,{w:1,st:[['stun',.25,1]]})])});
  delete d.rare;if(b.L)d.cf=flt;else d.hf=(b.hf?b.hf+' ':'')+flt;
  EN[key]=d;Z.fbs.push({key,lv:Math.min(Z.lv[1]+1,Z.lv[0]+Math.round((k+1)*(Z.lv[1]-Z.lv[0]+2)/n))})})});
const LASTZ=ZONES.length-1;
ZONES.forEach((Zn,zi)=>{EN[Zn.boss].hp=zi===LASTZ?17:6.5+zi*.42;Zn.bossLv=Zn.lv[1]+1+(zi===LASTZ?2:0)});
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
/* ================= Dünya / bölge ================= */
const TS=32,WZ={w:6400,h:4000};
let ZOOM=1.25;
let TW=WZ.w/TS,TH=WZ.h/TS;
/* Bölge temaları: tek sanat ailesi (LPC). pat: [zemin, gürültü frekansı, eşik] */
const TR_ROUND=['tree_round','tree_round2'],TR_PINE=['tree_pine','tree_pine2'];
const THM={
 meadow:{base:'grass',pat:[['grassd',.004,.64],['grassf',.009,.70]],road:'dirt',wat:'water',trees:TR_ROUND.concat(['cn_meadow1','cn_meadow2','tree_green','cn_meadow3','tree_bush','tree_round']),rocks:['boulder_tan','rock_grey_tall','stump_big','boulder_ivy'],deco:['fl_yellow','fl_red','fl_mix','fl_white','fl_blue','bush1','bush2','grass_s','redflowers','stones_tan','bushes_s'],bld:'timber',dens:.26,ponds:5,sky:['#7ab8e8','#d8ecd0'],far:'#5f8a5a'},
 forest:{base:'grassd',pat:[['grass',.005,.62],['dirt2',.008,.74]],road:'dirt',wat:'water',trees:TR_PINE.concat(['pine2','pine_tall','tree_leafy','cn_fen1','cn_fen2','tree_big','cn_highland2']),rocks:['boulder_ivy','stump_big','boulder_grey','boulder_ivy'],deco:['mush_red','mush_brown','fern','bush1','bush2','bush3','tallgrass','stump_s','grass_s'],bld:'timber',dens:.5,ponds:4,sky:['#2f5a52','#8aa88a'],far:'#2d4a38',tint:'rgba(10,40,30,.12)'},
 cave:{base:'rockd',pat:[['cobble',.006,.6],['dirtr',.01,.7]],road:'dirt',wat:'hole',trees:['spires','rock_grey_tall','menhir','boulder_grey','boulder_grey2'],rocks:['rock_grey_s','boulder_grey2'],deco:['stones_dark','stones_grey','skull','bone','mush_brown','ribs'],bld:'stone',dens:.16,ponds:6,dark:.62,sky:['#141016','#3a302a'],far:'#1e1a1a'},
 desert:{base:'sandy',pat:[['sandl',.005,.6],['dirt',.009,.76]],road:'sandl',wat:'water',trees:['palm','cactus_b','cactus_s','deadtree','palm'],rocks:['boulder_tan','boulder_tan2','rock_tan_tall','pillar_b1'],deco:['cactus_ball','stones_tan','ribs','skull','bone','deadbush','pebbles'],bld:'stone',dens:.1,ponds:2,sky:['#e9b86a','#f8e6bc'],far:'#c89a5a'},
 swamp:{base:'grassd',pat:[['dirtr',.006,.55],['grass',.01,.72]],road:'dirt',wat:'water',trees:['cn_fen1','cn_fen2','cn_fen3','deadtree','tree_sm2','tree_leafy'],rocks:['stump_big','boulder_ivy'],deco:['cattails','mush_brown','deadbush','bush1','fern','tallgrass','bone'],bld:'timber',dens:.3,ponds:10,sky:['#3a4a34','#80906a'],far:'#3a4a30',tint:'rgba(40,60,20,.14)'},
 canyon:{base:'sandl',pat:[['dirt',.005,.55],['dirtr',.008,.68]],road:'dirt2',wat:'water',trees:['deadtree','tree_autumn','tree_small','cn_ash1','tree_autumn'],rocks:['boulder_tan','boulder_tan2','rock_tan_tall','boulder_tan'],deco:['stones_tan','pebbles','deadbush','bone','rock_tan_s','rock_tan_s2'],bld:'timber',dens:.14,ponds:3,sky:['#d0784a','#f0c890'],far:'#a0603a'},
 snow:{base:'snow',pat:[['ice',.006,.7],['grassalt',.012,.82]],road:'dirt',wat:'water',trees:['snowpine1','snowpine2','cn_tundra1','cn_tundra2','cn_tundra3'],rocks:['boulder_grey','rock_grey_tall','rock_grey_s'],deco:['stones_white','stones_grey','deadbush','stone_flat'],bld:'timber',dens:.28,ponds:4,sky:['#9cbde0','#eef5fb'],far:'#b0c4d8'},
 coast:{base:'sand',pat:[['grass',.005,.64],['sandl',.009,.7]],road:'dirt',wat:'water',sea:1,trees:['palm','palm','tree_small','cn_meadow2','tree_green'],rocks:['boulder_tan','rock_tan_s','boulder_tan2'],deco:['stones_white','fl_white','bone','crate','barrel','pebbles'],bld:'timber',dens:.12,ponds:3,sky:['#5ab0e0','#d6eef8'],far:'#4a90b0'},
 cursed:{base:'grassd',pat:[['dirtr',.006,.55],['dirt2',.01,.7]],road:'cobble',wat:'water',trees:['deadtree','cn_ash1','cn_ash2','cn_ash3','deadtree'],rocks:['tomb','tomb_cross','tomb_slab','tomb_sq','graves','grave_tall','pillar_b2'],deco:['skull','bone','ribs','skullpike','deadbush','stones_dark','grave2'],bld:'stone',dens:.22,ponds:4,sky:['#2a2a3a','#5a5a6c'],far:'#2a2a34',tint:'rgba(30,30,60,.22)'},
 volcano:{base:'rockd',pat:[['dirtr',.006,.55],['cobble',.01,.72]],road:'dirt',wat:'lava',river:1,trees:['deadtree','spires','cn_ash2'],rocks:['boulder_grey','menhir','rock_grey_tall'],deco:['stones_dark','skull','bone','ribs'],bld:'stone',dens:.12,ponds:4,sky:['#2a0c08','#b8481c'],far:'#3a1810',tint:'rgba(120,30,0,.12)'},
 sky:{base:'grass',pat:[['snow',.006,.72],['grassalt',.01,.62]],road:'dirt',wat:'hole',trees:['cn_highland1','cn_highland2','cn_highland3','pine_tall','snowpine1'],rocks:['boulder_grey','rock_grey_tall','boulder_grey'],deco:['fl_blue','fl_white','stones_white','grass_s'],bld:'stone',dens:.2,ponds:6,sky:['#4a90e0','#e6f2ff'],far:'#8ab0d8'},
 crystal:{base:'cobble',pat:[['rockd',.006,.6],['dirt',.01,.72]],road:'sandl',wat:'water',trees:['spires','pillar','menhir'],rocks:['boulder_grey2','rock_grey_tall'],deco:['mush_red','mush_brown','stones_grey'],bld:'stone',dens:.14,ponds:6,dark:.5,glow:'rgba(90,200,255,',sky:['#0a1a2a','#2a5a7a'],far:'#1a3448'},
 shadow:{base:'rockd',pat:[['cobble',.006,.6],['dirtr',.01,.72]],road:'cobble',wat:'void',trees:['deadtree','pillar_b1','pillar_b2'],rocks:['tomb','menhir','tomb_cross'],deco:['skull','bone','skullpike','stones_dark'],bld:'stone',dens:.14,ponds:6,dark:.66,tint:'rgba(60,10,90,.2)',sky:['#0a0414','#3a1a4a'],far:'#1a0a24'},
 dragon:{base:'dirtr',pat:[['rockd',.006,.55],['sandl',.01,.75]],road:'dirt',wat:'lava',river:1,trees:['deadtree','spires','menhir'],rocks:['boulder_tan','boulder_grey','rock_grey_tall'],deco:['ribs','skull','bone','stones_dark'],bld:'stone',dens:.1,ponds:5,sky:['#300a06','#a83810'],far:'#401008',tint:'rgba(120,20,0,.14)'},
 citadel:{base:'cobble',pat:[['grassd',.006,.7],['dirt',.01,.7]],road:'sandl',wat:'hole',trees:['pillar','pillar_b1','pillar_b2','cn_ash3'],rocks:['brickruin','rubble_w','boulder_grey'],deco:['stones_grey','skull','crate','barrel'],bld:'stone',dens:.16,ponds:4,sky:['#1a1a24','#5a4a4a'],far:'#2a2428',tint:'rgba(20,20,40,.16)'},
 void:{base:'rockd',pat:[['cobble',.006,.55]],road:'cobble',wat:'void',trees:['pillar_b1','pillar_b2','menhir','spires'],rocks:['boulder_grey2','menhir'],deco:['skull','bone'],bld:'stone',dens:.1,ponds:9,dark:.6,tint:'rgba(70,20,120,.24)',sky:['#05000c','#2a0a4a'],far:'#14062a'}
};
const HAZ={water:1,brack:1,lava:1,hole:1,void:1};
// LPC otomatik döşeme: köşe maskesi -> blok içindeki parça (sütun,satır). bitler: TL=8 TR=4 BL=2 BR=1
const AT={1:[[0,2]],2:[[2,2]],4:[[0,4]],8:[[2,4]],3:[[1,2]],12:[[1,4]],10:[[2,3]],5:[[0,3]],14:[[1,0]],13:[[2,0]],11:[[1,1]],7:[[2,1]],9:[[2,4],[0,2]],6:[[0,4],[2,2]]};
function drawPiece(c,ter,col,row,x,y){c.drawImage(img('assets/w/terrain.png'),WA.terr[ter]+col*32,row*32,32,32,x,y,32,32)}
function vnoise(seed){const h=(x,y)=>{let n=x*374761393+y*668265263+seed*982451653;n=(n^(n>>>13))*1274126177;return((n^(n>>>16))>>>0)/4294967296};
 const sm=t=>t*t*(3-2*t);return(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=sm(x-xi),yf=sm(y-yi);const a=h(xi,yi),b=h(xi+1,yi),c=h(xi,yi+1),d=h(xi+1,yi+1);return a+(b-a)*xf+(c-a)*yf+(a-b-c+d)*xf*yf}}
function fbm(n,x,y){return n(x,y)*.6+n(x*2.1+17,y*2.1+5)*.28+n(x*4.3+3,y*4.3+31)*.12}
const BLD={timber:{shop:'b_timber_inn',smith:'b_timber_smithy',lore:'b_timber_chapel',quest:'b_timber_board',houses:['b_timber_house_cottage','b_timber_house_gable','b_timber_house_croft','b_timber_tower'],well:'well'},
 stone:{shop:'b_stone_inn',smith:'b_stone_smithy',lore:'b_stone_chapel',quest:'b_stone_board',houses:['b_stone_house_cottage','b_stone_house_manor','b_stone_tower','b_palisade_tower'],well:'b_stone_fountain'}};
function buildZone(zi){
 const Zn=ZONES[zi],T=THM[Zn.theme]||THM.meadow,R=mulb(zi*7919+13);WZ.w=zi===0?9600:11520;WZ.h=zi===0?6016:7200;TW=WZ.w/TS;TH=WZ.h/TS;const W=WZ.w,H=WZ.h,AR=W*H/(3840*2400);G.zi=zi;G.Z=Zn;
 const N1=vnoise(zi*31+7),N2=vnoise(zi*57+3),N3=vnoise(zi*91+11);
 const tier=zi<6?0:zi<14?1:2;const camp={x:[1000,1150,1300][tier],y:Math.round(H/2+(R()-.5)*600),r:[480,620,800][tier],tier};Zn.camp=camp;
 const boss={x:W-640,y:340+R()*(H-680)};Zn.bossPos=boss;
 const portals=[];
 if(zi>0)portals.push({x:150,y:camp.y+40,to:zi-1,dir:'prev',label:ZONES[zi-1].name});
 if(zi<ZONES.length-1)portals.push({x:W-170,y:cl(boss.y+(R()<.5?-1:1)*300,260,H-260),to:zi+1,dir:'next',label:ZONES[zi+1].name});
 Zn.portalsP=portals;
 const villages=[];{const nv=zi===0?2:3;for(let t=0;t<3000&&villages.length<nv;t++){const x=W*(.28+R()*.52),y=520+R()*(H-1040);if(Math.hypot(x-camp.x,y-camp.y)<2600||Math.hypot(x-boss.x,y-boss.y)<1700||portals.some(q=>Math.hypot(q.x-x,q.y-y)<900)||villages.some(v=>Math.hypot(v.x-x,v.y-y)<2300))continue;villages.push({x,y,r:430,i:villages.length,ty:(zi+villages.length)%3})}}
 const townNear0=(x,y,m)=>villages.some(v=>Math.hypot(x-v.x,y-v.y)<v.r+m);
 const wig=(a,b,n)=>{const pts=[{x:a.x,y:a.y}];for(let i=1;i<n;i++){const t=i/n;pts.push({x:a.x+(b.x-a.x)*t+(R()-.5)*300,y:cl(a.y+(b.y-a.y)*t+(R()-.5)*460,220,H-220)})}pts.push({x:b.x,y:b.y});return pts};
 // ---- Bölge tasarımı: adlandırılmış alt bölgeler, aralarında yollar ----
 const RTY={meadow:['forest','lake','ruins','meadow','farm','den','rocky'],forest:['forest','forest','lake','ruins','den','grove','rocky'],cave:['rocky','den','pit','ruins','rocky','grave'],desert:['ruins','oasis','dunes','den','rocky','ruins'],
  swamp:['lake','lake','forest','grave','den','ruins'],canyon:['rocky','rocky','den','ruins','lake','dunes'],snow:['forest','lake','rocky','ruins','den','meadow'],coast:['lake','lake','ruins','meadow','den','farm'],
  cursed:['grave','grave','forest','ruins','den','lake'],volcano:['pit','pit','rocky','den','ruins'],sky:['meadow','rocky','pit','ruins','forest'],crystal:['rocky','lake','ruins','den','pit'],
  shadow:['grave','pit','ruins','den','rocky'],dragon:['pit','den','rocky','ruins','den'],citadel:['ruins','ruins','grave','pit','den'],void:['pit','pit','ruins','rocky','den']}[Zn.theme]||['forest','lake','ruins','den'];
 const RNM={forest:['Fısıldayan Koru','Kara Orman','Yaşlı Meşeler','Gölgeli Ağaçlık','Dikenli Çalılık'],grove:['Kutsal Koru','Ay Işığı Korusu'],lake:['Ayna Göl','Sisli Göl','Kara Su','Gümüş Gölet','Unutulmuş Göl'],ruins:['Unutulmuş Harabeler','Yıkık Kale','Eski Tapınak','Kadim Sütunlar','Sessiz Saray'],
  meadow:['Rüzgârlı Çayır','Altın Tarla','Çiçekli Düzlük'],farm:['Terk Edilmiş Çiftlik','Eski Değirmen'],den:['Yaratık İni','Kemik Yuvası','Kanlı Kamp','Avcı Pususu'],rocky:['Taş Çemberi','Kayalık Sırt','Devlerin Bahçesi','Kırık Tepeler'],
  grave:['Kadim Mezarlık','Sessiz Mezarlar','Ölüler Bayırı'],pit:['Uçurum Ağzı','Derin Yarık','Kara Çukur'],oasis:['Serap Vahası','Palmiye Vahası'],dunes:['Kızgın Kumullar','Rüzgâr Tepeleri']};
 const regions=[{x:camp.x,y:camp.y,rad:camp.r+120,type:'camp',name:'Kamp'},{x:boss.x,y:boss.y,rad:480,type:'lair',name:EN[Zn.boss].n.split(',')[0]+'\'ın İni'}].concat(villages.map(v=>({x:v.x,y:v.y,rad:v.r+160,type:'camp',vil:v,name:'Köy'})));
 const want=Math.round(6+AR*1.5),used={};
 for(let t=0;t<2000&&regions.length<want+2;t++){const x=700+R()*(W-1400),y=420+R()*(H-840);if(regions.some(r=>Math.hypot(r.x-x,r.y-y)<1250))continue;if(portals.some(p=>Math.hypot(p.x-x,p.y-y)<500))continue;
  const type=RTY[regions.length%RTY.length],nl=RNM[type==='oasis'?'oasis':type]||RNM.ruins;let name=nl[Math.floor(R()*nl.length)];if(used[name])name=nl[(nl.indexOf(name)+1)%nl.length];used[name]=1;regions.push({x,y,rad:480+R()*260,type,name})}
 // yollar: en kısa ağaç + birkaç döngü
 const nodes=regions.map(r=>({x:r.x,y:r.y})).concat(portals.map(p=>({x:p.x,y:p.y}))),edges=[];
 {const inT=[0];while(inT.length<nodes.length){let best=null;for(const i of inT)for(let j=0;j<nodes.length;j++)if(!inT.includes(j)){const d=Math.hypot(nodes[i].x-nodes[j].x,nodes[i].y-nodes[j].y);if(!best||d<best[2])best=[i,j,d]}edges.push(best);inT.push(best[1])}
  for(let k=0;k<2;k++){const i=Math.floor(R()*regions.length),j=Math.floor(R()*regions.length);if(i!==j&&!edges.some(e=>(e[0]===i&&e[1]===j)||(e[0]===j&&e[1]===i)))edges.push([i,j,0])}}
 const routes=edges.map(e=>wig(nodes[e[0]],nodes[e[1]],Math.max(2,Math.round(Math.hypot(nodes[e[0]].x-nodes[e[1]].x,nodes[e[0]].y-nodes[e[1]].y)/500))));
 const segs=[];routes.forEach(r=>{for(let i=0;i<r.length-1;i++)segs.push([r[i],r[i+1]])});
 const segD=(x,y)=>{let m=1e9;for(const [a,b] of segs){const dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy,t=cl(((x-a.x)*dx+(y-a.y)*dy)/l,0,1),d=Math.hypot(x-a.x-dx*t,y-a.y-dy*t);if(d<m)m=d}return m};
 const regAt=(x,y)=>{let b=null,bd=1e9;for(const r of regions){const d=Math.hypot(r.x-x,r.y-y)/r.rad;if(d<1&&d<bd){bd=d;b=r}}return b};
 const ponds=[];let tries=0;
 for(const r of regions){if(r.type==='lake'||r.type==='oasis'){ponds.push({x:r.x+(R()-.5)*120,y:r.y+(R()-.5)*80,r:r.type==='oasis'?180:260+R()*120,reg:r})}if(r.type==='pit'&&HAZ[T.wat]&&T.wat!=='water'){ponds.push({x:r.x,y:r.y,r:200+R()*100,reg:r})}}
 while(ponds.length<Math.round((T.ponds||5)*AR*.4)&&tries++<900){const x=420+R()*(W-840),y=240+R()*(H-480),r=80+R()*110;if(Math.hypot(x-camp.x,y-camp.y)<camp.r+r+80||Math.hypot(x-boss.x,y-boss.y)<r+320||segD(x,y)<r+60)continue;if(portals.some(p=>Math.hypot(p.x-x,p.y-y)<r+220))continue;if(ponds.some(p=>Math.hypot(p.x-x,p.y-y)<p.r+r+60))continue;ponds.push({x,y,r})}
 const rivX=W*(.45+R()*.2);
 const nearPortal=(x,y,m)=>portals.some(p=>Math.hypot(p.x-x,p.y-y)<m);
 const wetAt=(x,y)=>{
  if(Math.hypot(x-camp.x,y-camp.y)<camp.r+80||townNear0(x,y,80)||Math.hypot(x-boss.x,y-boss.y)<300||nearPortal(x,y,200))return false;
  const sd=segD(x,y);if(sd<56)return false;
  for(const p of ponds){const n=(fbm(N3,x*.012,y*.012)-.5)*p.r*.9;if(Math.hypot(x-p.x,y-p.y)<p.r+n)return true}
  if(T.sea&&y>H-300+(fbm(N3,x*.004,7)-.5)*240)return true;
  if(T.river){const cx=rivX+Math.sin(y*.004)*220+Math.sin(y*.011)*60;if(Math.abs(x-cx)<44+fbm(N2,y*.01,3)*30&&sd>90)return true}
  return false};
 // köşe ızgarası
 const LAY=[T.base].concat(T.pat.map(p=>p[0]),[T.road,T.wat]),RI=LAY.length-2,WI=LAY.length-1,VWd=TW+1,VHd=TH+1;
 const V=new Uint8Array(VWd*VHd);
 for(let j=0;j<VHd;j++)for(let i=0;i<VWd;i++){const x=i*TS,y=j*TS;let v=0;
  if(wetAt(x,y))v=WI;
  else if(segD(x,y)<38||townGround(x,y,camp,villages,segD))v=RI;
  else T.pat.forEach((p,k)=>{if(fbm(k?N2:N1,x*p[1],y*p[1])>p[2])v=k+1});
  V[i+j*VWd]=v}
 // yalnız köşeleri temizle (benekli görüntüyü önler)
 for(let pass=0;pass<2;pass++)for(let j=1;j<VHd-1;j++)for(let i=1;i<VWd-1;i++){const k=i+j*VWd,v=V[k],nb=[V[k-1],V[k+1],V[k-VWd],V[k+VWd]];if(!nb.includes(v)){const cnt={};nb.forEach(x=>cnt[x]=(cnt[x]||0)+1);V[k]=+Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0]}}
 const vAt=(i,j)=>V[cl(i,0,VWd-1)+cl(j,0,VHd-1)*VWd];
 // zemin: parça parça, ihtiyaç anında çizilir (büyük haritalar için)
 const blocked=new Uint8Array(TW*TH);
 for(let j=0;j<TH;j++)for(let i=0;i<TW;i++){const a=vAt(i,j),b=vAt(i+1,j),c=vAt(i,j+1),d=vAt(i+1,j+1);if(HAZ[T.wat]&&[a,b,c,d].filter(v=>v===WI).length>=2)blocked[i+j*TW]=1}
 const clearOk=(x,y,m)=>!(Math.hypot(x-camp.x,y-camp.y)<camp.r+140+m||townNear0(x,y,130+m)||Math.hypot(x-boss.x,y-boss.y)<300+m||nearPortal(x,y,190+m)||segD(x,y)<60+m||cellBlockedRaw(x,y));
 function cellBlockedRaw(x,y){const i=Math.floor(x/TS),j=Math.floor(y/TS);if(i<0||j<0||i>=TW||j>=TH)return true;const k=[vAt(i,j),vAt(i+1,j),vAt(i,j+1),vAt(i+1,j+1)];return k.includes(WI)}
 const gdeco=[];// zemine basılan süsler
 gdeco.push(['lair',boss.x,boss.y,1.1]);
 for(let n=0;n<W*H/9000;n++){const x=R()*W,y=R()*H;if(cellBlockedRaw(x,y)||segD(x,y)<40||Math.hypot(x-camp.x,y-camp.y)<camp.r*.9||townNear0(x,y,0))continue;gdeco.push([T.deco[Math.floor(R()*T.deco.length)],x,y,1])}
 if(T.wat==='water')for(let n=0;n<60*AR;n++){const x=R()*W,y=R()*H,i=Math.floor(x/TS),j=Math.floor(y/TS);if([vAt(i,j),vAt(i+1,j),vAt(i,j+1),vAt(i+1,j+1)].every(v=>v===WI))gdeco.push(['cattails',x,y,1])}
 const gc={drawImage:()=>0};const drawPropG=(k,x,y,s)=>gdeco.push([k,x,y,s||1]);
 // engeller
 const obs=[],lights=[];
 const tree=(x,y,k)=>obs.push({x,y,r:(WA.props[k]&&WA.props[k][5])||16,k,tree:1});
 for(let y=60;y<H;y+=46)for(let x=60;x<W;x+=46){const jx=x+(R()-.5)*34,jy=y+(R()-.5)*34;const n=fbm(N1,jx*.0035+9,jy*.0035+4);
  const rg=regAt(jx,jy),rf=rg?({forest:2.2,grove:1.6,meadow:.12,farm:.1,ruins:.5,den:.6,lake:.9,rocky:.5,grave:.7,pit:.4,oasis:.4,dunes:.1,camp:0,lair:.3}[rg.type]||1):1;
  if(R()<T.dens*(n*n*1.25)*rf&&clearOk(jx,jy,0)&&!obs.some(o=>Math.abs(o.x-jx)<58&&Math.abs(o.y-jy)<44))tree(jx,jy,T.trees[Math.floor(R()*T.trees.length)])}
 for(let i=0;i<Math.round(13*AR);i++){const x=220+R()*(W-440),y=200+R()*(H-400);if(!clearOk(x,y,30))continue;const k=T.rocks[Math.floor(R()*T.rocks.length)];const r=WA.props[k];obs.push({x,y,r:(r&&typeof r[5]==='number')?r[5]:14,k})}
 // kenar ormanı (iki sıra)
 for(let x=10;x<W;x+=44)for(const y of [40,H-6,96,H-60]){if(nearPortal(x,y,260))continue;tree(x+R()*24,y+R()*14,T.trees[Math.floor(R()*Math.min(4,T.trees.length))])}
 for(let y=60;y<H;y+=40)for(const x of [16,W-16,70,W-70]){if(nearPortal(x,y,260))continue;tree(x+R()*14,y+R()*20,T.trees[Math.floor(R()*Math.min(4,T.trees.length))])}

 // ilgi noktaları: tema başına küçük sahneler (taş çemberi, mezarlık, harabe, çiftlik, kemik yığını)
 const POIK={ruins:'ruins',grave:'graves',rocky:'ring',farm:'farm',den:'bones',pit:'bones',grove:'ring',oasis:'ruins',dunes:'bones',meadow:null,forest:null,lake:null};
 const pois=[];for(const r of regions){const k=POIK[r.type];if(!k)continue;for(let t=0;t<60;t++){const x=r.x+(R()-.5)*r.rad*.6,y=r.y+(R()-.5)*r.rad*.4;if(!clearOk(x,y,80))continue;pois.push({x,y,kind:k,reg:r});break}}
 const ringK={meadow:'menhir',forest:'boulder_ivy',cave:'spires',snow:'rock_grey_tall',sky:'menhir',crystal:'spires',volcano:'menhir',dragon:'spires',shadow:'pillar_b1',void:'pillar_b2',canyon:'rock_tan_tall'}[Zn.theme]||'menhir';
 for(const P of pois){
  // yer: zemin süsü
  if(P.kind==='ring'){for(let i=0;i<8;i++){const a=i/8*TAU;obs.push({x:P.x+Math.cos(a)*120,y:P.y+Math.sin(a)*80,k:ringK,r:10})}obs.push({x:P.x,y:P.y+8,k:'campfire',r:12})}
  else if(P.kind==='graves'){for(let i=0;i<4;i++)for(let j=0;j<3;j++)if(R()<.85)obs.push({x:P.x-120+i*80+(R()-.5)*10,y:P.y-60+j*70,k:pick(['tomb','tomb_cross','tomb_slab','tomb_sq','grave_tall','graves']),r:9});obs.push({x:P.x+170,y:P.y-70,k:'deadtree',r:12,tree:1})}
  else if(P.kind==='ruins'){for(let i=0;i<7;i++){const a=R()*TAU,d=40+R()*130;obs.push({x:P.x+Math.cos(a)*d,y:P.y+Math.sin(a)*d*.7,k:pick(['pillar','pillar_b1','pillar_b2','brickruin','rubble_w']),r:11})}if(R()<.6)obs.push({x:P.x,y:P.y,k:'statue_head',r:18})}
  else if(P.kind==='farm'){for(let i=0;i<5;i++)for(let j=0;j<3;j++)drawPropG('wheat',P.x-100+i*40,P.y-30+j*30,1);obs.push({x:P.x+150,y:P.y,k:'scarecrow',r:6},{x:P.x-150,y:P.y+40,k:'haystack',r:14},{x:P.x-170,y:P.y-30,k:'crate',r:10})}
  else{for(let i=0;i<8;i++)drawPropG(pick(['ribs','skull','bone','stones_dark']),P.x+(R()-.5)*180,P.y+(R()-.5)*110,1);obs.push({x:P.x,y:P.y,k:'skullpike',r:4})}
 }
 // v7.2: şehir ve köyler (systems12 buildTowns)
 const way=buildTowns({W,H,camp,villages,obs,lights,gdeco,T,R,zi,Zn,drawPropG,segD});const cx=camp.x,cy=camp.y;
 lights.push({x:cx,y:cy-10,r:260});portals.forEach(p=>lights.push({x:p.x,y:p.y-40,r:200}));lights.push({x:boss.x,y:boss.y-40,r:240});
 const cs=192,gw=Math.ceil(W/cs),gh=Math.ceil(H/cs),grid=Array.from({length:gw*gh},()=>[]);
 obs.forEach(o=>{const bx=o.box||[o.x-o.r,o.y-o.r,o.x+o.r,o.y+o.r];for(let gx=cl(Math.floor(bx[0]/cs),0,gw-1);gx<=cl(Math.floor(bx[2]/cs),0,gw-1);gx++)for(let gy=cl(Math.floor(bx[1]/cs),0,gh-1);gy<=cl(Math.floor(bx[3]/cs),0,gh-1);gy++)grid[gx+gy*gw].push(o)});
 obs.sort((a,b)=>a.y-b.y);
 const TCOL={grass:'#3f8a3a',grassd:'#24563a',grassf:'#4a9040',grassalt:'#4a8a40',dirt:'#9a6a3a',dirt2:'#8a5a30',dirtr:'#7a3a28',sandl:'#c8a868',sand:'#e0cc90',sandy:'#e8c860',rockd:'#2a2a30',cobble:'#5a5a60',lava:'#e05a1a',hole:'#1a1010',void:'#08040e',water:'#2a70b0',brack:'#2a4030',ice:'#a8d8f0',snow:'#e8f0f8'};
 const mini=buildMiniMap(V,LAY,VWd,VHd,obs,camp);
 const chests=[];tries=0;let mimics=0;
 pois.forEach((P,i)=>{chests.push({x:P.x+(i%2?-60:60),y:P.y+50,id:zi+'_p'+i,mimic:false,r:16,gold:true})});
 while(chests.length<Math.round(1.6*AR)&&tries++<3000){const x=200+R()*(W-400),y=200+R()*(H-400);if(cellBlockedRaw(x,y)||segD(x,y)<80)continue;if(Math.hypot(x-camp.x,y-camp.y)<camp.r+100||townNear0(x,y,120))continue;if(obs.some(o=>Math.hypot(o.x-x,o.y-y)<(o.r||40)+34))continue;if(chests.some(c=>Math.hypot(c.x-x,c.y-y)<320))continue;const mm=mimics<(zi?1:0)&&R()<.08&&Math.hypot(x-camp.x,y-camp.y)>1500;if(mm)mimics++;chests.push({x,y,id:zi+'_'+chests.length,mimic:mm,r:16,gold:R()<.18})}
 const puz=[];{const np=7+(zi>=8?1:0);let pt=0;while(puz.length<np&&pt++<4000){const x=260+R()*(W-520),y=240+R()*(H-480);if(cellBlockedRaw(x,y)||segD(x,y)<60||segD(x,y)>600)continue;if(Math.hypot(x-camp.x,y-camp.y)<camp.r+500||townNear0(x,y,300))continue;if(Math.hypot(x-boss.x,y-boss.y)<600)continue;if(obs.some(o=>Math.hypot(o.x-x,o.y-y)<(o.r||40)+50))continue;if(chests.some(c=>Math.hypot(c.x-x,c.y-y)<200)||puz.some(c=>Math.hypot(c.x-x,c.y-y)<900))continue;
  puz.push({x,y,id:'pz'+zi+'_'+puz.length,type:PZORDER[(zi*3+puz.length)%PZORDER.length],d:Math.min(5,pzDiff(zi)+(puz.length>=2?1:0)+(puz.length>=4?1:0))})}}
 G.W={wetAt,segD,edges,rnodes:nodes,obs,grid,gw,gh,cs,mini,blocked,camp,boss,T,lights,way,regions,towns:villages,npcPos:Zn._npcPos||{},vnpcs:Zn._vnpcs||[],pois,routes,puz,ponds,chunks:{},cl:[],
  draw(c,x0,y0,x1,y1){const CS=1024;for(let cy=Math.floor(y0/CS);cy<=Math.floor((y1-1)/CS);cy++)for(let cx=Math.floor(x0/CS);cx<=Math.floor((x1-1)/CS);cx++){const ch=this.chunk(cx,cy);if(ch)c.drawImage(ch,cx*CS,cy*CS)}},
  chunk(ci,cj){const CS=1024,key=ci+','+cj;if(ci<0||cj<0||ci*CS>=W||cj*CS>=H)return null;if(this.chunks[key])return this.chunks[key];
   const cv=mk(Math.min(CS,W-ci*CS),Math.min(CS,H-cj*CS)),g=cv.getContext('2d');g.imageSmoothingEnabled=false;g.translate(-ci*CS,-cj*CS);
   const i0=ci*CS/TS,j0=cj*CS/TS,i1=Math.min(TW,i0+CS/TS),j1=Math.min(TH,j0+CS/TS);
   for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){const x=i*TS,y=j*TS,a=vAt(i,j),b=vAt(i+1,j),c=vAt(i,j+1),d=vAt(i+1,j+1),h=((i*73856093)^(j*19349663))>>>0,fr=(h%1000)/1000;
    drawPiece(g,T.base,fr<.5?1:h%3,fr<.5?3:5,x,y);
    for(let L=1;L<LAY.length;L++){const m=(a===L?8:0)|(b===L?4:0)|(c===L?2:0)|(d===L?1:0);if(!m)continue;
     if(m===15){const r2=((h>>8)%1000)/1000;drawPiece(g,LAY[L],r2<.4?1:(h>>4)%3,r2<.4?3:5,x,y)}else for(const pc of AT[m])drawPiece(g,LAY[L],pc[0],pc[1],x,y)}
    if(a===b&&b===c&&c===d&&a<RI&&(h>>12)%1000<35)drawPiece(g,LAY[a],0,0,x,y)}
   for(const [k,x,y,s] of gdeco){const r=WA.props[k];if(!r)continue;const ww=r[2]*s,hh=r[3]*s;if(x+ww<ci*CS||x-ww>ci*CS+CS||y+hh<cj*CS||y-hh>cj*CS+CS)continue;drawProp(g,k,x,y,s)}
   if(T.tint){g.fillStyle=T.tint;g.fillRect(ci*CS,cj*CS,CS,CS)}
   this.chunks[key]=cv;this.cl.push(key);if(this.cl.length>16){delete this.chunks[this.cl.shift()]}return cv}};G.chests=chests;
}
// ---- Bölge tasarımı: adlandırılmış alt bölgeler, aralarında yollar ----
function nearObs(x,y){const W=G.W,cx=cl(Math.floor(x/W.cs),0,W.gw-1),cy=cl(Math.floor(y/W.cs),0,W.gh-1),r=[];for(let i=cx-1;i<=cx+1;i++)for(let j=cy-1;j<=cy+1;j++)if(i>=0&&j>=0&&i<W.gw&&j<W.gh)for(const o of W.grid[i+j*W.gw])if(!r.includes(o))r.push(o);return r}
/* ---- Yol bulma (A*) ---- */
function walkGrid(){const W=G.W;if(W.walk)return W.walk;const w=new Uint8Array(TW*TH);for(let j=0;j<TH;j++)for(let i=0;i<TW;i++)w[i+j*TW]=blockedAt(i*TS+16,j*TS+16,10)?0:1;W.walk=w;return w}
function losClear(a,b,skipEnd){const w=walkGrid(),d=Math.hypot(b.x-a.x,b.y-a.y),n=Math.ceil(d/10),m=skipEnd?Math.max(0,n-3):n;for(let k=1;k<=m;k++){const x=a.x+(b.x-a.x)*k/n,y=a.y+(b.y-a.y)*k/n,i=Math.floor(x/TS),j=Math.floor(y/TS);if(i<0||j<0||i>=TW||j>=TH||!w[i+j*TW])return false;
  const dx=(b.x-a.x)/d*7,dy=(b.y-a.y)/d*7,i2=Math.floor((x-dy)/TS),j2=Math.floor((y+dx)/TS),i3=Math.floor((x+dy)/TS),j3=Math.floor((y-dx)/TS);if(!w[i2+j2*TW]||!w[i3+j3*TW])return false}return true}
function findPath(a,b){const w=walkGrid(),N=TW*TH,ci=(x,y)=>cl(Math.floor(x/TS),0,TW-1)+cl(Math.floor(y/TS),0,TH-1)*TW;let s=ci(a.x,a.y),t=ci(b.x,b.y);
 if(!w[t]){let best=-1,bd=1e9;const tx=t%TW,ty=(t/TW)|0;for(let r=1;r<14&&best<0;r++)for(let j=ty-r;j<=ty+r;j++)for(let i=tx-r;i<=tx+r;i++){if(i<0||j<0||i>=TW||j>=TH||!w[i+j*TW])continue;const dd=(i-tx)**2+(j-ty)**2;if(dd<bd){bd=dd;best=i+j*TW}}if(best<0)return null;t=best}
 const g=new Float32Array(N).fill(1e9),came=new Int32Array(N).fill(-1),cls=new Uint8Array(N),H=[],hx=i=>Math.hypot(i%TW-t%TW,((i/TW)|0)-((t/TW)|0));
 const push=(i,f)=>{H.push([f,i]);let k=H.length-1;while(k>0){const q=(k-1)>>1;if(H[q][0]<=H[k][0])break;[H[q],H[k]]=[H[k],H[q]];k=q}};
 const pop=()=>{const top=H[0],l=H.pop();if(H.length){H[0]=l;let k=0;for(;;){const a2=2*k+1,b2=a2+1;let m=k;if(a2<H.length&&H[a2][0]<H[m][0])m=a2;if(b2<H.length&&H[b2][0]<H[m][0])m=b2;if(m===k)break;[H[m],H[k]]=[H[k],H[m]];k=m}}return top};
 g[s]=0;push(s,hx(s));let n=0;const D=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];
 while(H.length&&n++<40000){const [,c]=pop();if(c===t)break;if(cls[c])continue;cls[c]=1;const cx=c%TW,cy=(c/TW)|0;
  for(const [dx,dy,cost] of D){const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=TW||ny>=TH)continue;const k=nx+ny*TW;if(!w[k]||cls[k])continue;if(dx&&dy&&(!w[cx+dx+cy*TW]||!w[cx+(cy+dy)*TW]))continue;const ng=g[c]+cost;if(ng<g[k]){g[k]=ng;came[k]=c;push(k,ng+hx(k))}}}
 if(came[t]<0&&t!==s)return null;const pts=[];for(let c=t;c!==s&&c>=0;c=came[c])pts.push({x:(c%TW)*TS+16,y:((c/TW)|0)*TS+16});pts.reverse();
 const out=[];let cur={x:a.x,y:a.y},i=0;while(i<pts.length){let j=pts.length-1;while(j>i&&!losClear(cur,pts[j]))j--;out.push(pts[j]);cur=pts[j];i=j+1}return out}
function pathStep(p,fin,moving){const near=Math.hypot(fin.x-p.x,fin.y-p.y);if(near<40||losClear(p,fin,true)){p.path=null;return fin}
 const key=Math.round(fin.x/48)+','+Math.round(fin.y/48);
 if(!p.path||(p.pathKey!==key&&G.t-(p.pathT||0)>.35)||(moving&&G.t-(p.pathT||0)>1.2)){p.path=findPath(p,fin);p.pathKey=key;p.pathT=G.t;if(!p.path)return fin}
 while(p.path.length&&Math.hypot(p.path[0].x-p.x,p.path[0].y-p.y)<14)p.path.shift();
 if(p.path.length>1&&losClear(p,p.path[1]))p.path.shift();
 return p.path.length?p.path[0]:fin}
function cellBlocked(x,y){const i=Math.floor(x/TS),j=Math.floor(y/TS);return i<0||j<0||i>=TW||j>=TH||G.W.blocked[i+j*TW]===1}
function hitObs(o,x,y,r){if(o.box){const b=o.box;return x>b[0]-r&&x<b[2]+r&&y>b[1]-r&&y<b[3]+r}return Math.hypot(x-o.x,y-o.y)<o.r+r}
function blockedAt(x,y,r){if(cellBlocked(x,y))return true;for(const o of nearObs(x,y))if(hitObs(o,x,y,r))return true;return false}
function pushOut(e,rad){
 for(const o of nearObs(e.x,e.y)){
  if(o.box){const b=o.box;if(e.x>b[0]-rad&&e.x<b[2]+rad&&e.y>b[1]-rad&&e.y<b[3]+rad){const pl=e.x-(b[0]-rad),pr=(b[2]+rad)-e.x,pt=e.y-(b[1]-rad),pb=(b[3]+rad)-e.y,m=Math.min(pl,pr,pt,pb);if(m===pl)e.x-=pl;else if(m===pr)e.x+=pr;else if(m===pt)e.y-=pt;else e.y+=pb}continue}
  const dx=e.x-o.x,dy=e.y-o.y,d=Math.hypot(dx,dy),rr=o.r+rad;if(d<rr){if(d>.001){e.x+=dx/d*(rr-d);e.y+=dy/d*(rr-d)}else e.x+=rr}}
 e.x=cl(e.x,rad+10,WZ.w-rad-10);e.y=cl(e.y,rad+10,WZ.h-rad-10);
}
const inSafe=e=>Math.hypot(e.x-G.W.camp.x,e.y-G.W.camp.y)<G.W.camp.r||(G.W.towns||[]).some(t=>Math.hypot(e.x-t.x,e.y-t.y)<t.r);
/* ---- Harita düşmanları ---- */
function zoneLvl(x,y){const Zn=G.Z,W=G.W,far=Math.hypot(W.boss.x-W.camp.x,W.boss.y-W.camp.y),t=cl(Math.hypot(x-W.camp.x,y-W.camp.y)/far,0,1);return cl(Math.round(Zn.lv[0]+t*(Zn.lv[1]-Zn.lv[0])+rnd(-.6,.6)),Zn.lv[0],Zn.lv[1])}
function makeMapEnemy(type,x,y,lvl,elite){const d=EN[type];if(elite===undefined)elite=!d.boss&&!d.mimic&&!d.rare&&Math.random()<.08;return{type,d,x,y,hx:x,hy:y,lvl,elite,aff:elite&&!d.boss&&typeof rollAff==='function'?rollAff(G.zi||0):null,boss:!!d.boss,r:d.boss?30:elite||d.rare?18:14,st:'idle',wT:rnd(1,4),face:1,t:rnd(0,9),dead:false,cool:0}}
function spawnWorld(){
 const Zn=G.Z,W=G.W;G.enemies=[];G.resp=[];
 const bad=(x,y)=>Math.hypot(x-W.camp.x,y-W.camp.y)<W.camp.r+140||(W.towns||[]).some(t=>Math.hypot(x-t.x,y-t.y)<t.r+260)||Zn.portalsP.some(p=>Math.hypot(x-p.x,y-p.y)<260)||Math.hypot(x-W.boss.x,y-W.boss.y)<220||blockedAt(x,y,24);
 const n=Math.round(60*WZ.w*WZ.h/(3840*2400));
 // yaşam alanları: her yaratık türü belirli bölgelerde yaşar
 let sd=(G.zi+1)*7919;const SR=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const regs=W.regions.filter(r=>r.type!=='camp'&&r.type!=='lair').sort((a,b)=>Math.hypot(a.x-W.camp.x,a.y-W.camp.y)-Math.hypot(b.x-W.camp.x,b.y-W.camp.y));
 const ms=Zn.mons.slice(),hab=[];
 regs.forEach((r,i)=>{const type=i<ms.length?ms[i]:ms[Math.floor(SR()*ms.length)];let x=r.x,y=r.y;for(let t=0;t<30&&bad(x,y);t++){x=r.x+(SR()-.5)*300;y=r.y+(SR()-.5)*300}const lv=zoneLvl(x,y);hab.push({type,x,y,r:Math.min(380,r.rad*.7),lv:[Math.max(Zn.lv[0],lv-1),Math.min(Zn.lv[1],lv+1)],rn:r.name})});
 for(let i=0;hab.length<ms.length&&i<400;i++){const x=rnd(400,WZ.w-400),y=rnd(300,WZ.h-300);if(bad(x,y)||hab.some(h=>Math.hypot(h.x-x,h.y-y)<700))continue;const lv=zoneLvl(x,y);hab.push({type:ms[hab.length],x,y,r:320,lv:[Math.max(Zn.lv[0],lv-1),Math.min(Zn.lv[1],lv+1)],rn:''})}
 W.hab=hab;const per=Math.max(5,Math.round(n/Math.max(1,hab.length)));
 hab.forEach((h,hi)=>{h.sub=ms.length>1?ms[(ms.indexOf(h.type)+1+Math.floor(SR()*(ms.length-1)))%ms.length]:null;if(h.sub===h.type)h.sub=null});
 const minD=G.zi<3?140:G.zi<8?115:95,perZ=G.zi<3?Math.round(per*.8):per;for(const h of hab){let k=0;const hr=h.r*(G.zi<3?1.25:1);for(let t=0;k<perZ&&t<400;t++){const a=Math.random()*TAU,d=Math.sqrt(Math.random())*hr,x=h.x+Math.cos(a)*d,y=h.y+Math.sin(a)*d*.8;if(bad(x,y)||G.enemies.some(e=>Math.hypot(e.x-x,e.y-y)<minD))continue;k++;const ty=h.sub&&Math.random()<.22?h.sub:h.type;G.enemies.push(makeMapEnemy(ty,x,y,ri(h.lv[0],h.lv[1])))}}
 // saha bossları
 for(const fb of (Zn.fbs||[])){const d=EN[fb.key];const hh=hab.find(h=>h.type===d.base)||hab[Math.floor(SR()*hab.length)];if(!hh)continue;let x=hh.x,y=hh.y;for(let t=0;t<40&&bad(x,y);t++){x=hh.x+(SR()-.5)*hh.r;y=hh.y+(SR()-.5)*hh.r}
  const e=makeMapEnemy(fb.key,x,y,fb.lv,false);e.r=24;G.enemies.push(e);monPre(d)}
 // devriyeler: yollarda gezen küçük gruplar
 const R2=W.routes||[];for(let g=0;g<2+Math.floor(WZ.w/3200)&&R2.length;g++){const rt=R2[Math.floor(SR()*R2.length)];if(!rt||rt.length<3)continue;const pts=rt.filter((q,i)=>i%2===0&&!bad(q.x,q.y));if(pts.length<2)continue;const path=pts.concat(pts.slice(1,-1).reverse()),ty=ms[Math.floor(SR()*ms.length)],st=Math.floor(SR()*path.length);
  for(let m=0;m<3;m++){const p0=path[st],ox=(m-1)*36,oy=(m%2)*28;if(bad(p0.x+ox,p0.y+oy))continue;const e=makeMapEnemy(ty,p0.x+ox,p0.y+oy,cl(zoneLvl(p0.x,p0.y)+1,Zn.lv[0],Zn.lv[1]),m===0&&SR()<.5);e.pat=path;e.patI=st;e.pox=ox;e.poy=oy;e.r+=2;G.enemies.push(e)}}
 {const b=makeMapEnemy(Zn.boss,W.boss.x,W.boss.y,Zn.bossLv,false);G.enemies.push(b)}
 for(const r of G.W.regions)if(r.type==='den'){const hh=(W.hab||[]).find(h=>h.rn===r.name),types=hh?[hh.type]:Zn.mons;for(let i=0;i<4;i++){const a=i/4*TAU,x=r.x+Math.cos(a)*90,y=r.y+Math.sin(a)*60;if(blockedAt(x,y,20))continue;G.enemies.push(makeMapEnemy(pick(types),x,y,cl(zoneLvl(x,y)+1,Zn.lv[0],Zn.lv[1]+1),i===0))}}
 G.rareT=rnd(120,200);if(Math.random()<.018)setTimeout(()=>spawnRare(),4000);
 // gizli dünya bossu
 const wb=WORLDBOSS.find(w=>w.z===G.zi);if(wb&&!G.p.wbK[wb.key]){for(let t=0;t<400;t++){const x=rnd(300,WZ.w-300),y=rnd(220,WZ.h-220);if(bad(x,y)||Math.hypot(x-W.camp.x,y-W.camp.y)<1400)continue;G.enemies.push(makeMapEnemy(wb.key,x,y,wb.lv,false));break}}
}
const NPCLOOK={quest:[['c_robe_brown','h_hood_brown','f_shoes_brown','m_gnarled_medium'],['c_robe_blue','f_shoes_brown','n_cross_gold_blue'],['c_tabard_white','l_pants_navy','f_boots_black','cape_navy']],
 shop:[['c_shirt_forest','l_pants_brown','f_boots_brown','h_feather_maroon'],['c_tabard_yellow','l_pants_brown','f_shoes_brown'],['c_shirt_maroon','l_pants_black','f_boots_brown','cape_yellow']],
 smith:[['c_leather_brown','l_pants_black','f_boots_black','g_brown','w_mace'],['c_leather_black','l_pants_brown','f_boots_brown','g_black','br_iron']],
 side:[['c_leather_forest','l_pants_forest','f_boots_brown','h_hood_forest','b_normal_medium'],['c_leather_maroon','l_pants_brown','f_boots_brown','h_feather_forest','sp_spear_iron'],['c_chain','l_pants_gray','f_boots_black','w_arming_iron']],
 lore:[['c_robe_purple','h_wizard_purple','f_shoes_black'],['c_shirt_navy','l_pants_navy','f_shoes_brown','h_feather_blue'],['c_robe_teal','f_shoes_brown','n_gem_blue']]};
function npcLook(n,i){
 if(n.role==='ally')return ALLY[n.ally].look;
 let h=0;for(const ch of n.id)h=h*31+ch.charCodeAt(0)|0;const R=mulb(h);const sex=R()<.38?'f':'m';
 const opts=NPCLOOK[n.role]||NPCLOOK.side,vis=opts[Math.floor(R()*opts.length)].slice();
 const NH=['plain','messy1','long','ponytail','spiked','bob'],NC=['darkbrown','blonde','black','redhead','platinum'];const L0={sex,skin:SKINS[Math.floor(R()*SKINS.length)],hair:NH[Math.floor(R()*NH.length)],hc:n.role==='quest'?'platinum':NC[Math.floor(R()*NC.length)],eyes:EYES[Math.floor(R()*4)],vis};
 if(sex==='m'){const b=R();L0.beard=b<.18?'full':b<.34?'short':b<.46?'mustache':b<.54?'goatee':'none';if(n.role==='quest'&&L0.beard==='none')L0.beard='full'}return L0;
}
async function enterZone(zi,x,y){
 const p=G.p;buildZone(zi);const W=G.W;
 const RO={shop:[-205,-80],smith:[205,-80],quest:[0,-92],bounty:[-330,-15],rift:[300,60],craft:[-250,105],lore:[-205,200],side:[230,170],ally:[-120,250]},extra=[[150,255],[-150,255],[400,70],[-340,125]];let ex=0;
 G.npcs=G.Z.npcs.concat(W.vnpcs||[]).map((n,i,A)=>{const L=n.L0||npcLook(n,i),P=W.npcPos&&W.npcPos[n.id];let x,y;if(P){x=P[0];y=P[1]}else{const o=RO[n.role]&&!A.slice(0,i).some(m=>m.role===n.role)?RO[n.role]:extra[ex++%4];x=W.camp.x+o[0];y=W.camp.y+o[1]}return{...n,x,y,r:14,L,ch:charSprite(L)}});
 await Promise.all(G.npcs.map(n=>preloadLook(n.L)).concat(G.Z.mons.concat([G.Z.boss],G.Z.rare||[]).map(k=>EN[k]?monPre(EN[k]):0)));
 G.portals=G.Z.portalsP.map(q=>({...q}));
 G.parts=[];G.texts=[];G.amb=[];G.events=[];G.evtGob=null;spawnWorld();genShop();
 if(!p.visited.includes(zi))p.visited.push(zi);
 p.zone=zi;p.x=x==null?W.camp.x:x;p.y=y==null?W.camp.y+70:y;p.dest=null;p.target=null;p.pend=null;G.recall=null;pushOut(p,12);
 await refreshPlayerSprite();
 renderTracker();music(G.Z.music);saveGame();
}
async function refreshPlayerSprite(){const p=G.p;p.L=heroLook(p);await preloadLook(p.L);p.ch=charSprite(p.L);p.lookDirty=false}
function travel(portal){
 if(G.trans)return;const p=G.p;
 if(portal.dir==='next'&&!p.bossK[G.zi]){toast('Bu geçit mühürlü. Önce bölge bossu '+EN[G.Z.boss].n+' yenilmeli.');return}
 const lo=ZONES[portal.to].lv[0];if(p.lvl<lo-3)toast('Dikkat: önerilen seviye '+lo);
 startTrans(portal.to,portal.dir==='next'?null:'east');sfx('magic-faeriefire');
}
function startTrans(zi,where){G.trans={t:0,zi,where,done:false};$('fade').classList.add('on')}
function finishTrans(){const T=G.trans;const W0=null;let x=null,y=null;
 enterZone(T.zi,null,null).then(()=>{if(T.where==='east'){const q=G.portals.find(q=>q.dir==='next');if(q){G.p.x=q.x-120;G.p.y=q.y;pushOut(G.p,12)}}else if(T.where==='west'){const q=G.portals.find(q=>q.dir==='prev');if(q){G.p.x=q.x+120;G.p.y=q.y;pushOut(G.p,12)}}
  $('fade').classList.remove('on');G.trans=null});
}
/* ---- Efekt yardımcıları ---- */
function txt(x,y,s,col,size){G.texts.push({x:x+rnd(-8,8),y,s:String(s),col:col||'#fff',size:size||16,t:0})}
function burst(x,y,col,n,sp,life,sz){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=rnd(.3,1)*sp;G.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-20,life:rnd(.5,1)*life,max:life,col,sz:sz||3})}}
function ring(x,y,r,col,t){G.parts.push({ring:true,x,y,r,col,life:t||.35,max:t||.35})}
const shake=v=>{G.shake=Math.max(G.shake,v)};
function levelFx(){const p=G.p;for(let i=0;i<50;i++)G.parts.push({x:p.x+rnd(-20,20),y:p.y,vx:rnd(-20,20),vy:-rnd(80,220),life:rnd(.8,1.6),max:1.6,col:pick(['#ffe38a','#fff2b0','#ffd24a']),sz:3,ng:1});ring(p.x,p.y,90,'#ffe38a',.8)}
/* ---- Harita güncelleme ---- */
function stepTo(e,tx,ty,sp,dt){const dx=tx-e.x,dy=ty-e.y,d=Math.hypot(dx,dy);if(d<1)return;e.x+=dx/d*sp*dt;e.y+=dy/d*sp*dt;e.face=dx>=0?1:-1;pushOut(e,e.r*.7)}
function updEnemy(e,dt){
 const P=G.p,dP=dst(e,P),dH=Math.hypot(e.x-e.hx,e.y-e.hy),sp=(e.d.spd||10)*7*(e.boss?.7:1);e.cool=Math.max(0,e.cool-dt);e.t+=dt;
 if(e.boss&&P.bossK[G.zi]&&!e.rematch){e.rematch=1}
 const aggro=aggroR(e,P),safeNow=inSafe(P)||P.safeT>0||G.bt||(anyPanel()&&!P.mv&&!(G.p&&G.p.dest));
 if(e.d.evt){e.mv=1;const a=Math.atan2(e.y-P.y,e.x-P.x)+Math.sin(e.t)*.6;stepTo(e,e.x+Math.cos(a)*80,e.y+Math.sin(a)*80,dP<260?150:60,dt);if(dP<e.r+16&&e.cool<=0&&!P.dead)startBattle(e,'enemy');return}
 if(e.st==='idle'){
  if(e.pat){const pt=e.pat[e.patI];e.hx=pt.x+e.pox;e.hy=pt.y+e.poy;if(Math.hypot(e.x-e.hx,e.y-e.hy)<30)e.patI=(e.patI+1)%e.pat.length;e.wx=e.hx;e.wy=e.hy;e.wT=1}
  else{e.wT-=dt;if(e.wT<=0){e.wT=rnd(2,5);e.wx=e.hx+rnd(-90,90);e.wy=e.hy+rnd(-90,90)}}
  if(e.wx!==undefined&&Math.hypot(e.wx-e.x,e.wy-e.y)>6&&!e.boss){stepTo(e,e.wx,e.wy,sp*(e.pat?.45:.3),dt);e.mv=1}else e.mv=0;
  if(!safeNow&&dP<aggro&&e.cool<=0){e.st='chase';if(!e.alert){e.alert=1;txt(e.x,e.y-monH(e.d,.95)-10,'!','#ff5a4a',22)}}
 }else if(e.st==='chase'){
  e.mv=1;if(safeNow||dH>(e.pat?1400:800)||dP>aggro*3){e.st='ret';e.alert=0;return}
  stepTo(e,P.x,P.y,sp,dt);
  if(dP<e.r+18&&e.cool<=0&&!P.dead)startBattle(e,'enemy');
 }else{e.mv=1;stepTo(e,e.hx,e.hy,sp*1.2,dt);if(dH<14)e.st='idle';if(!safeNow&&dP<aggro*.7&&dH<400&&e.cool<=0)e.st='chase'}
}
function updMap(dt){
 const p=G.p;p.safeT=Math.max(0,p.safeT-dt);p.play+=dt;
 const safe=inSafe(p);
 const rate=safe?.12:.008;p.hp=Math.min(p.maxHp,p.hp+p.maxHp*rate*dt);p.mp=Math.min(p.maxMp,p.mp+p.maxMp*(safe?.12:.003)*dt);
 for(const id in p.allies){const a=p.allies[id],s=allyStats(id,p.lvl);a.hp=Math.min(s.maxHp,a.hp+s.maxHp*rate*dt);a.mp=Math.min(s.maxMp,a.mp+s.maxMp*rate*dt)}
 if(G.mouse.hold&&G.mouse.down&&!p.pend&&!anyPanel()){p.dest={x:G.mouse.wx,y:G.mouse.wy};p.target=null}
 let goal=null,stopD=4;const pe=p.pend;
 if(pe){const ref=pe.ref;
  if(pe.kind==='npc'){goal=ref;stopD=60;if(dst(p,ref)<=70){p.pend=null;goal=null;p.dest=null;openNpc(ref)}}
  else if(pe.kind==='portal'){goal=ref;stopD=40;if(dst(p,ref)<=56){p.pend=null;goal=null;p.dest=null;travel(ref)}}
  else if(pe.kind==='evt'){goal=ref;stopD=40;if(dst(p,ref)<=60){p.pend=null;goal=null;p.dest=null;useEvent(ref)}}
  else if(pe.kind==='way'){goal={x:ref.x,y:ref.y+30};stopD=30;if(Math.hypot(p.x-ref.x,p.y-ref.y-30)<=50){p.pend=null;goal=null;p.dest=null;openPanel('pWorld')}}
  else if(pe.kind==='fish'){goal={x:ref.x,y:ref.y};stopD=20;if(Math.hypot(p.x-ref.x,p.y-ref.y)<=40){p.pend=null;goal=null;p.dest=null;fishStart(ref)}}
  else if(pe.kind==='node'){goal={x:ref.x,y:ref.y+20};stopD=30;if(Math.hypot(p.x-ref.x,p.y-ref.y-20)<=50){p.pend=null;goal=null;p.dest=null;nodeStart(ref)}}
  else if(pe.kind==='puz'){goal={x:ref.x,y:ref.y+24};stopD=30;if(Math.hypot(p.x-ref.x,p.y-ref.y-24)<=52){p.pend=null;goal=null;p.dest=null;openPuzzle(ref)}}
  else if(pe.kind==='chest'){goal=ref;stopD=26;if(dst(p,ref)<=38){p.pend=null;goal=null;p.dest=null;openChest(ref)}}
 }else if(p.target){const t=p.target;if(t.dead)p.target=null;else{goal=t;stopD=t.r+6;if(dst(p,t)<=t.r+24&&t.cool<=0){p.target=null;startBattle(t,'player');return}}}
 else if(p.dest){goal=p.dest;stopD=6}
 p.mv=0;
 if(goal){const d=Math.hypot(goal.x-p.x,goal.y-p.y);
  if(d>stopD){const wp=pathStep(p,goal,!!p.target),wx=wp.x-p.x,wy=wp.y-p.y,wd=Math.max(.001,Math.hypot(wx,wy));const spd=190*(1+(p.spd-10)*.005)*(1+mountSpd(p)),sx=wx/wd,sy=wy/wd,ox=p.x,oy=p.y;
   const nx=p.x+sx*spd*dt,ny=p.y+sy*spd*dt;if(!cellBlocked(nx,ny)){p.x=nx;p.y=ny}else if(!cellBlocked(nx,p.y))p.x=nx;else if(!cellBlocked(p.x,ny))p.y=ny;
   pushOut(p,12);p.mv=1;p.walk+=dt*12;p.face=Math.abs(sx)>Math.abs(sy)?(sx>0?3:1):(sy>0?2:0);
   if(G.recall)G.recall=null;
   if(Math.hypot(p.x-ox,p.y-oy)<spd*dt*.25){p.stuck+=dt;if(p.stuck>.6){if(!p.stuckR){p.stuckR=1;p.path=null;p.pathKey=null;p.stuck=0}else{p.dest=null;p.pend=null;p.stuck=0;p.stuckR=0;p.path=null}}}else if(Math.hypot(p.x-ox,p.y-oy)>=spd*dt*.25){p.stuckR=0}else p.stuck=0}
  else if(!p.pend&&!p.target)p.dest=null}
 for(const e of G.enemies)updEnemy(e,dt);
 for(let i=G.resp.length-1;i>=0;i--){const r=G.resp[i];r.t-=dt;if(r.t<=0){if(Math.hypot(p.x-r.x,p.y-r.y)>650){const ne=makeMapEnemy(r.type,r.x,r.y,r.lvl);if(r.pat){ne.pat=r.pat;ne.patI=r.patI||0;ne.pox=r.pox||0;ne.poy=r.poy||0}G.enemies.push(ne);G.resp.splice(i,1)}else r.t=5}}
 {let rg=null;for(const r of G.W.regions)if(Math.hypot(r.x-p.x,r.y-p.y)<r.rad*.8){rg=r;break}if(rg&&rg!==G.curReg&&rg.type!=='camp'){feed('<b class="gold">⌖ '+rg.name+'</b>');if(!G.regSeen)G.regSeen={};if(!G.regSeen[G.zi+rg.name]){G.regSeen[G.zi+rg.name]=1;banner(rg.name,G.Z.name)}}G.curReg=rg}
 G.evtT=(G.evtT==null?rnd(480,720):G.evtT)-dt;if(G.evtT<=0){G.evtT=rnd(1800,2700);if(!G.events.length&&!G.evtGob&&!G.inv)randomEvent();else G.evtT=60}
 for(const ev of G.events)ev.t-=dt;G.events=G.events.filter(ev=>ev.t>0);
 if(G.evtGob){G.evtGob.t-=dt;const e=G.evtGob.e;if(e.dead)G.evtGob=null;else if(G.evtGob.t<=0){G.enemies=G.enemies.filter(x=>x!==e);feed('Hazine Goblini bir portalda kayboldu...');G.evtGob=null}else if(e.st==='chase'){e.st='flee'}}
 nightTick(dt);invTick(dt);nodeTickAll(dt);exploreTick();for(const s of (G.fspots||[]))if(s.cd>0)s.cd-=dt;
 if(p.buff){p.buff.t-=dt;if(p.buff.t<=0){const bn=p.buff.n;p.buff=null;recalc(p);toast((bn||'Kutsama')+' sona erdi')}}
 G.rareT=(G.rareT||120)-dt;if(G.rareT<=0){G.rareT=rnd(100,160);if(Math.random()<.009&&!G.rareMark)spawnRare()}
 if(G.rareMark){G.rareMark.t-=dt;if(G.rareMark.t<=0||G.rareMark.e.dead)G.rareMark=null}
 if(G.recall){G.recall.t-=dt;if(G.recall.t<=0){G.recall=null;startTrans(G.zi,null)}}
}
/* ---- Rastgele olaylar: sunak, hazine goblini, gezgin tüccar ---- */
const SHRINES=[['Savaş Sunağı','atk',.15,'#ff7a5a'],['Demir Sunağı','def',.2,'#7ab8ff'],['Bilge Sunağı','xp',.3,'#d8a0ff'],['Bereket Sunağı','gold',.4,'#f1cf62']];
function randomEvent(){
 const P=G.p,now=G.p.play||0,cd=G.evtCd||(G.evtCd={});let r=Math.random();
 // aynı tür olay art arda gelmesin: goblin ≥15 dk, tüccar ≥18 dk, sunak ≥8 dk arayla
 const okS=!(now<(cd.shrine||0)),okG=!(now<(cd.gob||0)),okM=!(now<(cd.merch||0));if(r<.45&&!okS)r=okG?.5:.9;if(r>=.45&&r<.75&&!okG)r=okS?.1:.9;if(r>=.75&&!okM)r=okS?.1:(okG?.5:-1);if(r<0||(!okS&&!okG&&!okM))return;let x,y;for(let t=0;t<80;t++){const a=Math.random()*TAU,d=rnd(350,650);x=P.x+Math.cos(a)*d;y=P.y+Math.sin(a)*d;if(!blockedAt(x,y,30)&&x>200&&y>200&&x<WZ.w-200&&y<WZ.h-200)break;x=null}
 if(x==null)return;
 if(r<.45){cd.shrine=now+480;const S=pick(SHRINES);G.events.push({k:'shrine',x,y,S,t:180});banner('✦ '+S[0],'Yakınlarda bir sunak parlıyor');feed('<b style="color:'+S[3]+'">✦ Yakınlarda bir '+S[0]+' parlıyor.</b>',1)}
 else if(r<.75){cd.gob=now+900;const e=makeMapEnemy('tgoblin',x,y,cl(P.lvl,G.Z.lv[0],G.Z.lv[1]+2),false);e.evt=1;G.enemies.push(e);monPre(e.d);feed('<b class="gold">◉ Bir Hazine Goblini görüldü! Kaçmadan yakala.</b>',1);banner('◉ Hazine Goblini!','Kaçmadan yakala — haritada işaretli');G.evtGob={e,t:60}}
 else{cd.merch=now+1080;G.events.push({k:'merchant',x,y,t:150});banner('⚖ Gezgin Tüccar','Yakınlarda kamp kurdu');feed('<b class="ok">⚖ Gezgin bir tüccar yakınlarda kamp kurdu.</b>',1);const L={sex:'m',skin:'bronze',hair:'long',hc:'black',eyes:'brown',vis:['c_tabard_purple','l_pants_maroon','f_boots_maroon','h_feather_maroon','cape_yellow']};preloadLook(L);G.events[G.events.length-1].ch=charSprite(L)}
}
function useEvent(ev){
 const p=G.p;
 if(ev.k==='shrine'){const S=ev.S;p.buff={k:S[1],v:S[2],t:300,n:S[0]};ev.t=0;banner(S[0],'5 dakika: +%'+Math.round(S[2]*100)+' '+{atk:'saldırı',def:'savunma',xp:'tecrübe',gold:'altın'}[S[1]]);recalc(p)}
 else if(ev.k==='merchant'){G.shopEvt=true;const lv=Math.min(100,p.lvl);G.shop=[];for(let i=0;i<6;i++){const it=genItem(lv+ri(0,2),rollW([0,30,50,18,2,0]),undefined,p.cls);it.price=Math.round(it.value*8);G.shop.push(it)}
  openNpc({n:'Lucan Vey',role:'shop',hi:'Nadir mallar, nadir fiyatlar. Yarın burada olmayacağım.',ch:ev.ch});ev.t=Math.min(ev.t,20)}
}
/* ---- Nadir yaratık olayı ---- */
function spawnRare(){
 const Zn=G.Z,W=G.W,P=G.p;if(!Zn.rare||!Zn.rare.length||G.enemies.some(e=>e.d.rare))return;
 const k=pick(Zn.rare);for(let t=0;t<300;t++){const x=rnd(300,WZ.w-300),y=rnd(240,WZ.h-240);if(blockedAt(x,y,24)||Math.hypot(x-P.x,y-P.y)<900||Math.hypot(x-W.camp.x,y-W.camp.y)<600)continue;
  const e=makeMapEnemy(k,x,y,Math.min(Zn.lv[1]+1,Zn.lv[0]+4),false);G.enemies.push(e);monPre(e.d);
  banner('★ '+e.d.n.split(',')[0],'Haritada işaretlendi, avla!');feed('<b class="rare">★ Nadir yaratık belirdi:</b> '+e.d.n,1);G.rareMark={e,t:12};return}
}
/* ---- Sandık ---- */
function openChest(c){
 const p=G.p;if(p.opened.includes(c.id))return;
 p.opened.push(c.id);for(const id in p.q){const q=QS[id];if(q.kind==='chest'&&q.z===G.zi&&p.q[id].n<q.n)p.q[id].n++}renderTracker();
 if(c.mimic){toast('Bu bir Mimik!');const e=makeMapEnemy('mimic',c.x,c.y,G.Z.lv[1]+1,false);G.enemies.push(e);startBattle(e,'enemy');return}
 sfx('open-chest');burst(c.x,c.y-14,'#ffd24a',26,220,.9,3);ring(c.x,c.y,60,'#ffd24a',.6);
 const lv=G.Z.lv[1],r=Math.random();let msg='';const gm=c.gold?2:1;
 const g=Math.round(rnd(2,4)*(8+lv*4)*gm);p.gold+=g;msg=g+' altın';sfx('gold');
 if(r<.35){const k=pick(['hp','mp','cure','rev']),n=k==='rev'?1:ri(1,2);p.pot[k]+=n;msg+=', '+n+' '+POTN[k]}
 if(Math.random()<.4*gm){const n=ri(1,2);addMat('Güçlendirme Taşı',n);msg+=', '+n+' Güçlendirme Taşı'}
 if(c.gold&&Math.random()<.25){addMat(Math.random()<.5?'Şans Tozu':'Koruma Tılsımı',1);msg+=', nadir malzeme!'}
 if(Math.random()<(c.gold?.7:.3)){const rar=rollW(c.gold?[0,50,38,10,2,0]:[50,38,10,2,0,0]),it=genItem(evLv(lv),rar,undefined,p.cls,{anyCls:true});giveItem(it);msg+=', <span style="color:'+RAR[it.rar].c+'">'+it.name+'</span>'}
 toast('Sandık: '+msg,true);saveGame();
}
/* WoW tarzı algılama: seviye farkına göre menzil; gri (çok düşük) yaratıklar saldırmaz */
function aggroR(e,P){if(e.boss||e.d.boss)return 200;if(e.evt||e.d.evt)return 0;const d=e.lvl-P.lvl;if(d<=-8)return 0;
 let r=150*(1+d*.09);r=Math.max(60,Math.min(260,r));return r*(e.elite?1.15:1)}
/* ---- v5.6: temiz, elle boyanmış gibi piksel harita (gürültü yok, ormanlar ağaç simgeli) ---- */
const MMS=5;
const MMCOL={grass:'#4f8c45',grassf:'#4f8c45',grassalt:'#4f8c45',grassd:'#3a7240',dirt:'#a27c4c',dirt2:'#a27c4c',dirtr:'#8c4e34',sandl:'#c9ad72',sand:'#d9c58e',sandy:'#d9c58e',
 rockd:'#3a3a44',cobble:'#686a74',lava:'#d8581e',hole:'#22161a',void:'#0c0814',water:'#3576b0',brack:'#35503c',ice:'#9fcfe6',snow:'#dfe9f2'};
const MMBLK={rockd:1,lava:1,hole:1,void:1,water:1,brack:1};
function buildMiniMap(V,LAY,w,h,obs,camp){
 // 1) katman adlarını renk sınıfına indir
 const names=[...new Set(Object.values(MMCOL))],cid={};names.forEach((c,i)=>cid[c]=i);
 let A=new Uint8Array(w*h);for(let k=0;k<w*h;k++){const L=LAY[V[k]];A[k]=cid[MMCOL[L]||'#4f8c45']}
 // orman yoğunluğu
 const tr=new Float32Array(w*h);for(const o of obs)if(o.tree){const i=Math.floor(o.x/TS),j=Math.floor(o.y/TS);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const x=i+dx,y=j+dy;if(x>=0&&y>=0&&x<w&&y<h)tr[x+y*w]+=dx||dy?.5:1}}
 const FOR=names.length;names.push('#2f5c36');
 for(let k=0;k<w*h;k++)if(tr[k]>=1.6&&names[A[k]]!=='#3576b0'&&names[A[k]]!=='#a27c4c')A[k]=FOR;
 // 2) çoğunluk filtresi: tek tük pikselleri temizle
 for(let pass=0;pass<2;pass++){const B=new Uint8Array(A);for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){const cnt={};let best=A[i+j*w],bc=0;
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const v=A[i+dx+(j+dy)*w];cnt[v]=(cnt[v]||0)+1;if(cnt[v]>bc){bc=cnt[v];best=v}}
  if(bc>=5||cnt[A[i+j*w]]<=2)B[i+j*w]=best}A=B}
 // 3) büyük tuval: düz renk bölgeler + kenar gölgesi
 const W2=w*MMS,H2=h*MMS,cv=mk(W2,H2),c=cv.getContext('2d');c.imageSmoothingEnabled=false;
 const sh=(hex,f)=>{const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;r=Math.max(0,Math.min(255,Math.round(r*f)));g=Math.max(0,Math.min(255,Math.round(g*f)));b=Math.max(0,Math.min(255,Math.round(b*f)));return 'rgb('+r+','+g+','+b+')'};
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){c.fillStyle=names[A[i+j*w]];c.fillRect(i*MMS,j*MMS,MMS,MMS)}
 // bölge sınırlarına koyu çizgi (alt/sağ) ve açık çizgi (üst/sol) -> hafif kabartma
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=A[i+j*w],col=names[v];
  if(j>0&&A[i+(j-1)*w]!==v){c.fillStyle=sh(col,1.18);c.fillRect(i*MMS,j*MMS,MMS,1)}
  if(i>0&&A[i-1+j*w]!==v){c.fillStyle=sh(col,1.1);c.fillRect(i*MMS,j*MMS,1,MMS)}
  if(j<h-1&&A[i+(j+1)*w]!==v){c.fillStyle=sh(col,.62);c.fillRect(i*MMS,j*MMS+MMS-1,MMS,1)}
  if(i<w-1&&A[i+1+j*w]!==v){c.fillStyle=sh(col,.7);c.fillRect(i*MMS+MMS-1,j*MMS,1,MMS)}}
 // su: ince dalga çizgileri
 c.fillStyle='rgba(190,225,255,.35)';for(let j=0;j<h;j+=3)for(let i=(j%2)*2;i<w;i+=5)if(names[A[i+j*w]]==='#3576b0'&&names[A[Math.min(w-1,i+1)+j*w]]==='#3576b0'){c.fillRect(i*MMS+1,j*MMS+1,MMS+2,1)}
 // 4) orman: seyrek ağaç simgeleri
 for(let j=1;j<h-1;j+=3)for(let i=1+(j%2);i<w-1;i+=3){if(A[i+j*w]!==FOR)continue;const x=i*MMS,y=j*MMS;
  c.fillStyle='#1d3d24';c.fillRect(x+1,y-2,6,6);c.fillStyle='#3f7a44';c.fillRect(x+2,y-3,4,5);c.fillStyle='#5c9a58';c.fillRect(x+2,y-3,2,2);c.fillStyle='#4a3020';c.fillRect(x+3,y+3,2,2)}
 // 5) yapılar (kamp binaları) küçük çatılar
 for(const o of obs)if(o.box){const x=Math.round(o.x/TS*MMS),y=Math.round(o.y/TS*MMS);c.fillStyle='#2a1a10';c.fillRect(x-5,y-4,10,7);c.fillStyle='#b85a34';c.fillRect(x-4,y-4,8,3);c.fillStyle='#d8b070';c.fillRect(x-3,y-1,6,3)}
 cv.S=MMS;return cv}
/* ==== Eldoria 4.3: gece/gündüz, hava, istilalar, toplama & zanaat, yetenek ağacı, element tepkileri, günlük görevler ==== */

/* ---------- 1) ZAMAN & HAVA ---------- */
const DAYLEN=1200;
 // gerçek saniye = 1 oyun günü (20 dk)
function clockMin(){const p=G.p;return p?((p.clock||480)%1440):480}
function nightDark(){const m=clockMin();if(m>=1260||m<300)return .55;if(m>=1140)return (m-1140)/120*.55;if(m<420)return (420-m)/120*.55;return 0}
const isNight=()=>nightDark()>.3;
const clockStr=()=>{const m=Math.floor(clockMin());return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const WX={clear:{n:'Açık',ic:'☀',fx:{}},rain:{n:'Yağmur',ic:'🌧',fx:{fire:-.15,thun:.15}},storm:{n:'Fırtına',ic:'⛈',fx:{thun:.3,wind:.15,fire:-.2}},snow:{n:'Kar',ic:'❄',fx:{ice:.25,fire:-.1}},fog:{n:'Sis',ic:'🌫',fx:{dark:.15,holy:-.1}},sand:{n:'Kum Fırtınası',ic:'🌪',fx:{earth:.2,wind:.15}},ash:{n:'Kül Yağmuru',ic:'🌋',fx:{fire:.25,ice:-.2}}};
function wxPool(){const th=G.Z&&G.Z.theme;if(/snow/.test(th))return['clear','snow','snow','fog','storm'];if(/desert|canyon/.test(th))return['clear','clear','sand','sand','storm'];if(/swamp|cursed/.test(th))return['fog','fog','rain','clear','storm'];if(/volcano|dragon/.test(th))return['ash','ash','clear','storm'];if(/void|shadow|sky|crystal/.test(th))return['clear','fog','storm'];return['clear','clear','clear','rain','rain','storm','fog']}
function wxRoll(){G.wx={k:pick(wxPool()),t:rnd(240,480)};if(G.wx.k!=='clear')feed('<span style="color:#9ad0ff">'+WX[G.wx.k].ic+' Hava değişti: '+WX[G.wx.k].n+'</span> — '+wxFxTxt())}
function wxFxTxt(){const f=Object.assign({},(WX[(G.wx||{}).k]||WX.clear).fx);if(isNight()){f.dark=(f.dark||0)+.2;f.holy=(f.holy||0)-.1}return Object.keys(f).map(k=>EL[k].n+' '+(f[k]>0?'+':'')+Math.round(f[k]*100)+'%').join(', ')||'etki yok'}
function wxMul(el){if(G.scene!=='battle'&&!G.bt)return 1;if(G.rift)return 1;const f=(WX[(G.wx||{}).k]||WX.clear).fx;let m=1+(f[el]||0);if(isNight()){if(el==='dark')m+=.2;if(el==='holy')m-=.1}return m}
let WXP=null;
function wxOn(){try{return localStorage.getItem('eld_wfx')!=='0'}catch(e){return true}}
function drawWeather(c){const k=(G.wx||{}).k;if(!k||k==='clear'||!wxOn())return;const t=G.t;
 if(!WXP){WXP=[];for(let i=0;i<90;i++)WXP.push({x:Math.random(),y:Math.random(),s:.6+Math.random()*.8})}
 c.save();
 if(k==='rain'||k==='storm'){c.strokeStyle='rgba(170,200,255,'+(k==='storm'?.28:.2)+')';c.lineWidth=1.2;const n=k==='storm'?90:60;for(let i=0;i<n;i++){const q=WXP[i],x=((q.x*VW+t*120*q.s)%VW),y=((q.y*VH+t*700*q.s)%VH);c.beginPath();c.moveTo(x,y);c.lineTo(x-5,y+16);c.stroke()}
  if(k==='storm'){G.lt=(G.lt||0)-1/60;if(G.lt<=0){G.lt=rnd(8,16);G.ltF=.35}if(G.ltF>0){c.fillStyle='rgba(220,230,255,'+G.ltF*.5+')';c.fillRect(0,0,VW,VH);G.ltF-=.03}}}
 else if(k==='snow'){c.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<70;i++){const q=WXP[i],x=((q.x*VW+Math.sin(t*.8+i)*30+t*15)%VW+VW)%VW,y=((q.y*VH+t*50*q.s)%VH);c.beginPath();c.arc(x,y,1.2+q.s,0,TAU);c.fill()}}
 else if(k==='fog'){const g=c.createLinearGradient(0,0,0,VH);g.addColorStop(0,'rgba(200,210,220,.18)');g.addColorStop(1,'rgba(200,210,220,.08)');c.fillStyle=g;c.fillRect(0,0,VW,VH)}
 else if(k==='sand'){c.fillStyle='rgba(210,170,100,.14)';c.fillRect(0,0,VW,VH);c.fillStyle='rgba(230,190,120,.35)';for(let i=0;i<60;i++){const q=WXP[i],x=((q.x*VW+t*400*q.s)%VW),y=(q.y*VH+Math.sin(t+i)*10);c.fillRect(x,y,3,1)}}
 else if(k==='ash'){c.fillStyle='rgba(80,40,30,.10)';c.fillRect(0,0,VW,VH);c.fillStyle='rgba(255,140,80,.45)';for(let i=0;i<50;i++){const q=WXP[i],x=((q.x*VW+Math.sin(t*.5+i)*20)%VW+VW)%VW,y=((q.y*VH+t*35*q.s)%VH);c.fillRect(x,y,2,2)}}
 c.restore()}
function nightTick(dt){const p=G.p;if(!p)return;p.clock=((p.clock||480)+dt*1440/DAYLEN)%1440;const n=isNight();
 if(G.wasNight===undefined)G.wasNight=n;
 if(n!==G.wasNight){G.wasNight=n;if(n){banner('☾ Gece','Gece avcıları dolaşıyor · TP +%25 · Karanlık +%20');nightSpawn()}else{G.enemies=G.enemies.filter(e=>!e.night||(G.bt&&G.bt.mapE===e));banner('☀ Şafak','Gece avcıları kayboldu')}}
 if(!G.wx)wxRoll();G.wx.t-=dt;if(G.wx.t<=0)wxRoll()}
/* ---------- 2) İSTİLALAR ---------- */
function invTimer(){return rnd(1500,2400)}
function invStart(){const W=G.W,Z=G.Z;if(!W||G.inv||G.rift)return;const regs=W.regions.filter(r=>r.type!=='camp'&&Math.hypot(r.x-W.camp.x,r.y-W.camp.y)>1200);if(!regs.length)return;
 const r=pick(regs),nz=ZONES[Math.min(ZONES.length-1,G.zi+1)],types=Z.mons.concat(nz.mons.slice(0,2)),lv=Z.lv[1];
 G.inv={x:r.x,y:r.y,rn:r.name,need:20,kills:0,t:360,cmd:null,types,lv};
 for(let i=0;i<22;i++){let x=r.x,y=r.y;for(let t=0;t<30;t++){x=r.x+rnd(-380,380);y=r.y+rnd(-300,300);if(!blockedAt(x,y,16))break}const e=makeMapEnemy(pick(types),x,y,lv+ri(-1,1),Math.random()<.15);e.inv=1;G.enemies.push(e)}
 banner('⚔ İSTİLA: '+r.name,'6 dakikada 20 istilacıyı yen — haritada kırmızı');sfx('hiss-big');feed('<b style="color:#ff5a4a">⚔ '+r.name+' istila ediliyor!</b> 20 istilacıyı yen, sonra komutan gelecek.',1)}
function invKill(){const I=G.inv;if(!I)return;I.kills++;if(I.kills>=I.need&&!I.cmd){const t=G.Z.fbs&&G.Z.fbs.length?pick(G.Z.fbs).key:I.types[0];const e=makeMapEnemy(t,I.x,I.y,I.lv+2,false);e.inv=2;e.r=24;G.enemies.push(e);I.cmd=e;I.t=Math.max(I.t,150);banner('☠ İstila Komutanı','Komutanı yen ve istilayı bitir!');feed('<b style="color:#ff5a4a">☠ İstila komutanı geldi:</b> '+EN[t].n,1)}}
function invWin(){const I=G.inv,p=G.p;if(!I)return;G.inv=null;const L=I.lv,g=Math.round((200+L*60)*2);p.gold+=g;addMat('Şeref Nişanı',5);const its=[];for(let i=0;i<2;i++){const it=genItem(L+1,rollW([0,0,20,55,22,3]),undefined,p.cls,{anyCls:1});giveItem(it);its.push(it)}
 dropGem(L,'istila');dropGem(L,'istila');if(Math.random()<.4)gGrant(1,'istila');p.invN=(p.invN||0)+1;dailyAdd('inv',1);
 G.enemies=G.enemies.filter(e=>!e.inv||(G.bt&&G.bt.mapE===e));banner('⚔ İSTİLA PÜSKÜRTÜLDÜ!','+'+fmtN(g)+' altın · 5 Şeref Nişanı · 2 eşya');sfx('fanfare-short');feed('İstila ödülü: '+its.map(it=>'<span style="color:'+RAR[it.rar].c+'">'+it.name+'</span>').join(', '),1);checkAch();saveGame()}
function invTick(dt){if(G.rift)return;if(G.inv){G.inv.t-=dt;if(G.inv.t<=0){G.inv=null;G.enemies=G.enemies.filter(e=>!e.inv||(G.bt&&G.bt.mapE===e));banner('İstila geri çekildi','Süre doldu');feed('İstilacılar geri çekildi.')}return}
 if(G.invT==null)G.invT=invTimer();G.invT-=dt;if(G.invT<=0){G.invT=invTimer();if(G.p.lvl>=3)invStart()}}
/* ---------- 6) GÜNLÜK GÖREVLER ---------- */
{const _sw=spawnWorld;spawnWorld=function(){const r=_sw.apply(this,arguments);spawnNodes();G.inv=null;G.gather=null;if(isNight())nightSpawn();return r}}
/* ---------- 3) KEŞİF: GÖKYÜZÜ KIRIKLARI & MANZARA NOKTALARI ---------- */
function exploreSpawn(){const W=G.W,zi=G.zi;G.shards=[];G.vistas=[];if(!W)return;let sd=(zi+3)*48271;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const ok=(x,y,d)=>!blockedAt(x,y,16)&&Math.hypot(x-W.camp.x,y-W.camp.y)>W.camp.r+d;
 for(let k=0,t=0;k<2&&t<2000;t++){const x=300+R()*(WZ.w-600),y=260+R()*(WZ.h-520);if(!ok(x,y,900)||G.shards.some(s=>Math.hypot(s.x-x,s.y-y)<1500))continue;G.shards.push({id:'sh'+zi+'_'+k,x,y});k++}
 const regs=W.regions.filter(r=>r.type!=='camp').sort((a,b)=>R()-.5);for(const r of regs){if(G.vistas.length>=2)break;let x=r.x,y=r.y;for(let t=0;t<30&&!ok(x,y,700);t++){x=r.x+(R()-.5)*300;y=r.y+(R()-.5)*300}if(!ok(x,y,700)||G.vistas.some(v=>Math.hypot(v.x-x,v.y-y)<1200))continue;G.vistas.push({id:'vs'+zi+'_'+G.vistas.length,x,y,rn:r.name})}}
function exploreTick(){const p=G.p;if(!p||G.scene!=='play')return;p.shards=p.shards||{};p.vistas=p.vistas||{};
 for(const s of (G.shards||[]))if(!p.shards[s.id]&&Math.hypot(p.x-s.x,p.y-s.y)<46){p.shards[s.id]=1;const n=Object.keys(p.shards).length;banner('✧ Gökyüzü Kırığı',n%3===0?'+1 Yetenek Ağacı puanı!':'Toplam '+n+' · '+(3-n%3)+' kırık daha = +1 ağaç puanı');sfx('magic-holy-1');feed('<b style="color:#9ae8ff">✧ Gökyüzü Kırığı bulundu</b> ('+n+')',1);checkAch();saveGame()}
 for(const v of (G.vistas||[]))if(!p.vistas[v.id]&&Math.hypot(p.x-v.x,p.y-v.y)<60){p.vistas[v.id]=1;const xp=Math.round(need(p.lvl)*.08);addXp(xp);fogArea(v.x,v.y,14);banner('◈ Manzara: '+(v.rn||G.Z.name),'+'+fmtN(xp)+' TP · çevre haritada açıldı');sfx('fanfare-short',.5);checkAch();saveGame()}}
function fogArea(x,y,R){const fw=Math.ceil(WZ.w/FOGC),fh=Math.ceil(WZ.h/FOGC);let f=fogGet().split('');const cx=Math.floor(x/FOGC),cy=Math.floor(y/FOGC);for(let j=cy-R;j<=cy+R;j++)for(let i=cx-R;i<=cx+R;i++){if(i<0||j<0||i>=fw||j>=fh||(i-cx)**2+(j-cy)**2>R*R)continue;f[i+j*fw]='1'}G.p.fog[G.zi]=f.join('')}
function drawVista(c,v){const done=G.p.vistas&&G.p.vistas[v.id];drawProp(c,'statue_head',v.x,v.y,.9,done?.6:null);if(!done){c.save();c.font='bold 20px "Cinzel",serif';c.textAlign='center';c.fillStyle='#ffe08a';c.shadowColor='#ffe08a';c.shadowBlur=12;c.globalAlpha=.7+Math.sin(G.t*3)*.3;c.fillText('◈',v.x,v.y-70);c.restore()}}
/* ---------- 6) BİNEKLER ---------- */
const MOUNTS=[['pony','Yük Midillisi',8,1500,.25,'#c8a070'],['horse','Savaş Atı',20,12000,.45,'#a05a30'],['wolf','Gölge Kurt',40,80000,.65,'#6a6a8a'],['griffon','Altın Grifon',60,400000,.85,'#ffd060']];
const mountSpd=p=>{if(p.noRide)return 0;const m=MOUNTS.find(x=>x[0]===p.mount);return m?m[4]:0};
function mountAct(k,v){const p=G.p,m=MOUNTS.find(x=>x[0]===v);if(!m)return;p.mounts=p.mounts||[];if(k==='mountbuy'){if(p.lvl<m[2]||p.gold<m[3]||p.mounts.includes(v))return;p.gold-=m[3];p.mounts.push(v);p.mount=v;sfx('fanfare-short',.5);banner('🐎 '+m[1],'Yeni binek! +%'+Math.round(m[4]*100)+' hız')}else{p.mount=p.mount===v?null:v}checkAch();refreshUI();saveGame()}
{const _sw3=spawnWorld;spawnWorld=function(){const r=_sw3.apply(this,arguments);exploreSpawn();fishSpawn();return r}}
/* ---------- GÖRÜNÜR BİNEKLER ---------- */
// id korunur (kayıt uyumu), isim/görünüş yeni
const MOUNTV={
 pony:{b:'deer',nat:'l',n:'Orman Geyiği',sc:1.05,back:31,f:null,ride:0},
 horse:{b:'deer',nat:'l',n:'Zırhlı Savaş Geyiği',sc:1.15,back:31,f:'sepia(.35) hue-rotate(-18deg) saturate(1.5) brightness(.72)',armor:'#8a2a22',ride:0},
 wolf:{b:'wolf',n:'Gölge Kurt',sc:1.35,back:21,f:'brightness(.42) saturate(.5) sepia(.3) hue-rotate(210deg) saturate(2.2)',aura:'#a070ff'},
 griffon:{b:'rimehound',n:'Göksel Altın Kurt',sc:1.4,back:21,f:'sepia(1) saturate(3.2) hue-rotate(-8deg) brightness(1.15)',wings:true,aura:'#ffe08a',fly:true}};
for(const m of MOUNTS){const v=MOUNTV[m[0]];if(v)m[1]=v.n}
G.mFace=3;
function mountFrame(c,v,x,y,face,mv,t,alpha){const B=WA.beasts[v.b];if(!B)return false;const st=beastStrip(v.b,B.lr,v.f);if(!st)return false;
 const fi=mv?Math.floor(t*11)%B.n:0,w=B.fw*v.sc,h=B.fh*v.sc,flip=((v.nat||B.nat)==='l')!==(face<0);
 c.save();if(alpha!=null)c.globalAlpha*=alpha;c.imageSmoothingEnabled=false;c.translate(Math.round(x),Math.round(y-B.foot*v.sc));if(flip)c.scale(-1,1);c.drawImage(st,fi*B.fw,0,B.fw,B.fh,-w/2,0,w,h);c.restore();return true}
function drawWings(c,x,y,face,t,mv,front){const fl=Math.sin(t*(mv?14:5))*.5+.3;c.save();c.translate(x,y);c.scale(face<0?-1:1,1);
 c.globalAlpha=front?.95:.7;const g=c.createLinearGradient(0,0,-30,-30);g.addColorStop(0,'#fff6c8');g.addColorStop(1,'#e0a030');c.fillStyle=g;c.strokeStyle='#8a5a10';c.lineWidth=1;
 c.rotate(-fl*(front?1:.8));c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-10,-26,-34,-30);c.lineTo(-28,-22);c.lineTo(-32,-18);c.lineTo(-24,-12);c.lineTo(-26,-7);c.quadraticCurveTo(-12,-4,0,0);c.fill();c.stroke();c.restore()}
function drawMountedPlayer(c,p){const v=MOUNTV[p.mount];if(!v)return false;const B=WA.beasts[v.b];if(!B||!beastStrip(v.b,B.lr,v.f))return false;
 const dx=p.x-(G._mpx==null?p.x:G._mpx);G._mpx=p.x;if(dx>.15)G.mFace=1;else if(dx<-.15)G.mFace=-1;else if(!p.mv){if(p.face===1)G.mFace=-1;else if(p.face===3)G.mFace=1}const face=G.mFace,t=G.t,mv=p.mv;
 const hov=v.fly?6+Math.sin(t*3)*3:0,gal=mv&&!v.fly?Math.abs(Math.sin(t*11*Math.PI/3))*2:0,y=p.y-hov-gal;
 drawShadow(c,p.x,p.y,v.fly?16:20);
 if(v.aura){c.save();c.globalCompositeOperation='lighter';glowXY(c,p.x,p.y-14,34+Math.sin(t*3)*3,v.aura+'33');c.restore()}
 const wx=p.x-face*2,wy=y-v.back*v.sc+2;
 if(v.wings)drawWings(c,wx,wy,face,t,mv,false);
 mountFrame(c,v,p.x,y,face,mv,t);
 // eyer
 const sx=p.x-face*4,sy=y-v.back*v.sc;c.save();c.fillStyle=v.armor||'#5a2e14';c.fillRect(sx-9,sy-1,18,6);c.fillStyle='#c9a24b';c.fillRect(sx-9,sy-1,18,1.5);c.fillStyle='#2a1608';c.fillRect(sx-1,sy+5,2,7);c.restore();
 // binici: tam boy çizilir, kalça eyerde; bacaklar bineğin yanından sarkar
 const dir=face<0?1:3,fy=sy+21,r=maxRarity(p),ac=auraCol(r,G.t),bob=mv?Math.abs(Math.sin(t*11*Math.PI/3))*1.5:0;
 const rx=Math.round(sx-face*3),ry=Math.round(fy-bob),cut=Math.round(sy+4-bob);
 // binici ayrı tuvale çizilir; eyerin altında yalnız bacak sütunu silinir (kalkan/silah kalır), yerine bükük bacak çizilir
 const oc=G._rideC||(G._rideC=mk(128,128)),ox=oc.getContext('2d');ox.clearRect(0,0,128,128);ox.imageSmoothingEnabled=false;drawChar(ox,p.ch,'walk',dir,0,64,112,1,{});
 const cy=cut-(ry-112);let pants='#3a3040',boot='#24181a';try{const d=ox.getImageData(64-1,cy+5,3,1).data;if(d[3]>200)pants='rgb('+d[0]+','+d[1]+','+d[2]+')';const d2=ox.getImageData(64-1,109,3,1).data;if(d2[3]>200)boot='rgb('+d2[0]+','+d2[1]+','+d2[2]+')'}catch(e){}
 ox.clearRect(64-7,cy,14,128-cy);
 c.drawImage(oc,rx-64,ry-112);
 // bacak: kalçadan öne doğru uyluk, aşağı baldır, çizme (koyu kontur ile)
 const fx=face<0?-1:1,hx=rx,hy=cut;c.save();
 const tx=fx<0?hx-6:hx-1;c.fillStyle='rgba(10,8,12,.85)';c.fillRect(tx-1,hy-1,9,5);c.fillRect(hx+fx*4-3,hy+2,6,8);c.fillRect(hx+fx*4-3+(fx<0?-2:0),hy+8,8,4);
 c.fillStyle=pants;c.fillRect(tx,hy,7,3);c.fillRect(hx+fx*4-2,hy+2,4,7);
 c.fillStyle=boot;c.fillRect(hx+fx*4-2+(fx<0?-2:0),hy+8,6,3);c.fillStyle='rgba(255,255,255,.22)';c.fillRect(tx,hy,7,1);c.restore();

 if(v.wings)drawWings(c,wx+face*3,wy+1,face,t+.15,mv,true);
 if(mv){G._dust=(G._dust||0)-1/60;if(G._dust<=0){G._dust=.06;if(v.fly)G.parts.push({x:p.x-face*18+rnd(-4,4),y:y-18+rnd(-4,4),vx:-face*rnd(20,50),vy:rnd(-10,10),life:.7,max:.7,col:pick(['#fff2b0','#ffd060','#ffffff']),sz:2,ng:1});
  else G.parts.push({x:p.x-face*14+rnd(-6,6),y:p.y-2,vx:-face*rnd(20,50),vy:rnd(-30,-10),life:.45,max:.45,col:pick(['rgba(190,160,110,.8)','rgba(150,125,90,.7)']),sz:4,ng:1})}}
 if(v.aura&&Math.random()<.12)G.parts.push({x:p.x+rnd(-20,20),y:p.y-rnd(0,30),vx:0,vy:-rnd(15,35),life:.9,max:.9,col:v.aura,sz:2,ng:1});
 if(p.safeT>0){c.globalAlpha=.3+Math.sin(G.t*12)*.2;c.strokeStyle='#fff';c.beginPath();c.ellipse(p.x,p.y,24,9,0,0,TAU);c.stroke();c.globalAlpha=1}
 return true}
// binek önizleme (dükkân)
function paintMountPrev(){document.querySelectorAll('canvas.mprev:not([data-p])').forEach(cn=>{const v=MOUNTV[cn.dataset.m];if(!v)return;const B=WA.beasts[v.b];if(!B||!beastStrip(v.b,B.lr,v.f))return;cn.dataset.p=1;const c=cn.getContext('2d');c.clearRect(0,0,cn.width,cn.height);const sv=Object.assign({},v,{sc:v.sc*1.0});
  if(v.wings)drawWings(c,cn.width/2-2,cn.height-6-v.back*v.sc+2,1,.4,false,false);mountFrame(c,sv,cn.width/2,cn.height-6,1,false,0);if(v.wings)drawWings(c,cn.width/2+1,cn.height-6-v.back*v.sc+3,1,.55,false,true)})}
function mountHTML(){const p=G.p;return '<p class="mt">Binek haritada yürüme hızını artırır ve artık karakterinle birlikte görünür (savaşta ve toplama sırasında iner).</p><div class="mgrid">'+MOUNTS.map(m=>{const own=(p.mounts||[]).includes(m[0]),act=p.mount===m[0];
  return '<div class="mcard'+(act?' on':'')+(own?' own':'')+'"><canvas class="mprev" data-m="'+m[0]+'" width="96" height="72"></canvas><div class="mi"><b style="color:'+m[5]+'">'+m[1]+'</b><small>+%'+Math.round(m[4]*100)+' hız · Sv '+m[2]+'</small></div>'+
  (own?'<button class="btn sm'+(act?' gold':'')+'" data-act="mount:'+m[0]+'">'+(act?'İn':'Bin')+'</button>':'<button class="btn sm" data-act="mountbuy:'+m[0]+'"'+(p.lvl<m[2]||p.gold<m[3]?' disabled':'')+'>'+fmtN(m[3])+' altın</button>')+'</div>'}).join('')+'</div>'}
setInterval(()=>{try{paintMountPrev()}catch(e){}},300);
/* ---------- v5.3: nadir olay ödülleri oyuncu seviyesine göre ölçeklenir ---------- */
function evLv(L){const p=G.p;return Math.min(100,Math.max(L||1,(p?p.lvl:1)+ri(-2,1)))}
/* eski kayıtlardaki eşya adlarını yeni ad sistemine taşı (bir kez) */
function renameOld(p){if(p.mats&&p.mats['Göksırt Boynuzu']){p.mats['Geyik Boynuzu']=(p.mats['Geyik Boynuzu']||0)+p.mats['Göksırt Boynuzu'];delete p.mats['Göksırt Boynuzu']}const all=p.bag.concat(Object.values(p.eq||{}));for(const it of all){if(!it||it.unique||it.set||it.cset||it.crafted||!it.slot)continue;try{it.base=baseName(it);it.name=nameFor(it)}catch(e){}}}
setInterval(()=>{try{if(G.p&&!G.p._nm53){G.p._nm53=1;renameOld(G.p)}}catch(e){}},700);
/* ---------------- 8) ANİMASYON DOKUNUŞLARI ---------------- */
// gezi: bölgeye girişte ışınlanma sesi ve parıltı halkası
{const _ez=enterZone;enterZone=async function(){const live=G.scene==='play';const r=await _ez.apply(this,arguments);if(live&&G.p){sfx('n/fsl/Spell_01',.35);try{for(let i=0;i<3;i++)setTimeout(()=>ring(G.p.x,G.p.y-14,38+i*16,'rgba(170,210,255,.8)',.5),i*120);burst(G.p.x,G.p.y-14,'#cfe6ff',22,160,.8,2.5)}catch(e){}}return r}}
/* ---------------- 3) GÖRÜNÜMLER EŞYALARLA GELİR (gardırop parayla değil, bulunarak açılır) ---------------- */
{const _oc=openChest;openChest=function(c){const r=_oc.apply(this,arguments);try{dropLook(.25,'Sandık')}catch(e){}return r}}
/* ---------------- 12) MİNİ OYUNLAR: kilit açma, örs, kazan ---------------- */
// sandıklar: kilit açma
{const _oc=openChest;openChest=function(c){const p=G.p;if(!c||p.opened.includes(c.id)||c.mimic||G._chestBypass)return _oc.apply(this,arguments);
 mgOpen('lock',{pins:c.gold?4:3,diff:Math.min(4,Math.floor((G.zi||0)/4))+(c.gold?1:0),skip:'Zorla aç'},res=>{if(!res)return;if(!res.ok&&!res.skip){toast('Maymuncukların kırıldı, sandık kilitli kaldı. Tekrar deneyebilirsin.');return}
  G._chestBypass=1;try{_oc.call(this,c)}finally{G._chestBypass=0}
  if(res&&res.ok){const lv=G.Z.lv[1],g=Math.round((8+lv*4)*(1+res.q)*(c.gold?2:1));p.gold+=g;let m='+'+g+' altın';if(Math.random()<.35+res.q*.3){const it=genItem(evLv(lv),rollW(c.gold?[0,30,45,20,5,0]:[20,45,25,8,2,0]),undefined,p.cls);giveItem(it);m+=', <span style="color:'+RAR[it.rar].c+'">'+it.name+'</span>'}
   notify('gather','Kilit ustaca açıldı',m.replace(/<[^>]+>/g,''));refreshUI()}})}}
/* ---------------- 13) YETENEK AĞACI: kırık/kristal yok, puanlar seviyeyle gelir ---------------- */
exploreSpawn=(function(_e){return function(){_e.apply(this,arguments);G.shards=[]}})(exploreSpawn);
/* ---------------- 14) KAMPA DÖNÜŞ: büyü halkası, ışık sütunu, yumuşak ses ---------------- */
// varışta: parlama, yumuşak çan
{const _ez=enterZone;enterZone=async function(){const r=await _ez.apply(this,arguments);try{if(G.flash!=null)G.flash=Math.max(G.flash||0,.35)}catch(e){}return r}}
/* ---------------- 17) BÖLGE ATMOSFERLERİ: ortam sesi, müzik, element ve durum etkileri ---------------- */
// element çarpanı: hava + atmosfer
{const _w=wxMul;wxMul=function(el){let m=_w(el);if((G.scene==='battle'||G.bt)&&!G.rift){const f=atmo().fx[el];if(f)m+=f}return m}}
// bölgeye girerken atmosfer bilgisi
{const _ez=enterZone;enterZone=async function(){const r=await _ez.apply(this,arguments);try{feed('<span style="color:#c9e0a0">◈ Atmosfer: '+atmo().n+'</span> — '+atmoTxt())}catch(e){}return r}}
/* ---------------- 18) OLAYLAR KORUNUR: aynı bölgeye dönüşte yeniden kurulmaz, bölge değişiminde saklanır ---------------- */
const ZKEEP={};
{const _st=startTrans;startTrans=function(zi,where){
  // kampa dönüş (aynı bölge): bölgeyi baştan kurma, sadece ışınla
  if(zi===G.zi&&where==null&&G.W&&G.scene==='play'){$('fade').classList.add('on');G.trans={t:0,zi,where,done:true,local:1};
   setTimeout(()=>{const p=G.p,W=G.W;p.x=W.camp.x;p.y=W.camp.y+70;p.dest=null;p.target=null;p.pend=null;pushOut(p,12);G.cam.x=p.x-VW/ZOOM/2;G.cam.y=p.y-VH/ZOOM/2;
    for(const e of G.enemies)if(e.st==='chase'){e.st='ret';e.alert=0}
    setTimeout(()=>{$('fade').classList.remove('on');G.trans=null;sfx('n/fsl/Spell_01',.3);try{for(let i=0;i<3;i++)setTimeout(()=>ring(p.x,p.y-14,36+i*16,'rgba(170,210,255,.8)',.5),i*120);burst(p.x,p.y-14,'#cfe6ff',22,160,.8,2.5)}catch(e){}},250)},420);return}
  return _st.apply(this,arguments)}}
{const _ez=enterZone;enterZone=async function(zi){const old=G.zi;try{if(G.W&&old!=null&&old!==zi&&G.p){ZKEEP[old]={t:G.p.play||0,events:(G.events||[]).slice(),en:(G.enemies||[]).filter(e=>!e.dead&&(e.d.rare||e.d.evt||e.inv)),gob:G.evtGob}}}catch(e){}
 const r=await _ez.apply(this,arguments);
 try{const K=ZKEEP[zi];if(K&&G.p&&(G.p.play-K.t)<900){for(const ev of K.events)if(!G.events.includes(ev))G.events.push(ev);
   for(const e of K.en)if(!G.enemies.some(x=>x.type===e.type&&x.d.rare&&e.d.rare)){e.st='idle';e.x=e.hx;e.y=e.hy;G.enemies.push(e)}if(K.gob&&!K.gob.e.dead)G.evtGob=K.gob}delete ZKEEP[zi]}catch(e){}
 return r}}
/* ---------------- 21) YOLDAŞ GÖREVLERİ KALDIRILDI (yoldaşlar Yıldız Sunağı'ndan çağrılır) ---------------- */
for(const id in QS)if(QS[id].ally){QS[id].min=9999;QS[id]._off=1}
{const _ez=enterZone;enterZone=async function(){const r=await _ez.apply(this,arguments);try{G.npcs=G.npcs.filter(n=>n.role!=='ally');const p=G.p;for(const id in p.q)if(QS[id]&&QS[id].ally)delete p.q[id];renderTracker()}catch(e){}return r}}
// imleç: yürünemeyen yerin üstünde "geçilmez" imleci
setInterval(()=>{try{const cv=document.querySelector('canvas#c,canvas#game,#cv');const m=G.mouse;if(!cv||!m||G.scene!=='play'||!G.W)return;const bad=blockedAt(m.wx,m.wy,6);cv.style.cursor=bad?'not-allowed':''}catch(e){}},120);
/* ---------------- 27) GECE YARATIKLARI: yalnızca gece dolaşan türler ---------------- */
const NGT={ghost:'Ay Işığı Hayaleti',frostghost:'Ayaz Gecesi Ruhu',fghost:'Kor Gecesi Hayaleti',seaghost:'Sis Feneri Ruhu',shade:'Gece Gölgesi',shade2:'Yıldızsız Gece',bloodbat:'Gece Kan Emicisi',direwolf:'Ay Kurdu',shspider:'Gece Dokumacısı',voideye:'Gece Gözcüsü',wraith:'Gece Feryatçısı',cbat:'Ay Yarasası'};
const NGPOOL={meadow:['ghost','bloodbat','direwolf'],forest:['direwolf','shspider','ghost','cbat'],cave:['shade','cbat','shspider'],desert:['fghost','cbat','shade'],swamp:['wraith','shspider','bloodbat'],canyon:['direwolf','cbat','fghost'],
 snow:['frostghost','direwolf','cbat'],coast:['seaghost','bloodbat','wraith'],cursed:['wraith','shade','bloodbat'],volcano:['fghost','shade','cbat'],sky:['voideye','ghost','cbat'],crystal:['shade','voideye','frostghost'],
 shadow:['shade2','wraith','voideye'],dragon:['fghost','shade','bloodbat'],citadel:['wraith','shade2','bloodbat'],void:['shade2','voideye','wraith']};
for(const t in NGT)if(EN[t]){const s=EN[t];EN['ng_'+t]=Object.assign({},s,{n:NGT[t],hf:((s.hf||'')+' hue-rotate(200deg) saturate(1.4) brightness(.82) contrast(1.15)').trim(),xp:(s.xp||1)*1.45,atk:(s.atk||1)*1.12,hp:(s.hp||1)*1.1,ngt:1,rare:0})}
function nightSpawn(){const Z=G.Z,W=G.W;if(!Z||!W)return;const pool=(NGPOOL[Z.theme]||NGPOOL.meadow).filter(t=>EN['ng_'+t]);if(!pool.length)return;const n=5+Math.floor(G.zi/5);let k=0;
 for(let t=0;k<n&&t<500;t++){const x=rnd(400,WZ.w-400),y=rnd(300,WZ.h-300);if(blockedAt(x,y,16)||Math.hypot(x-W.camp.x,y-W.camp.y)<W.camp.r+500)continue;
  const type='ng_'+pick(pool),e=makeMapEnemy(type,x,y,Math.min(Z.lv[1]+2,zoneLvl(x,y)+2),Math.random()<.35);e.night=1;try{monPre(e.d)}catch(er){}G.enemies.push(e);k++}
 feed('<b style="color:#9a8aff">☾ Gece çöktü.</b> '+pool.map(t=>NGT[t]).join(', ')+' ortaya çıktı. Gece öldürmeleri +%25 TP verir.',1)}
// bölgeye gece girilirse de çıksınlar
{const _ez=enterZone;enterZone=async function(){const r=await _ez.apply(this,arguments);try{if(isNight()&&!G.enemies.some(e=>e.night))nightSpawn()}catch(e){}return r}}
/* ---------- 8) YENİ DÜNYA OLAYLARI ---------- */
const EVN={star:['☄ Düşmüş Yıldız','#9fd8ff','Gökten bir yıldız parçası düştü. Sıcakken topla.'],wounded:['✚ Yaralı Gezgin','#ff9a8a','Yol kenarında yaralı biri yardım bekliyor. (1 can iksiri ister)'],ambush:['⚔ Haydut Zulası','#ffb050','Zulayı koruyan elitleri yen, sonra sandığı aç.'],ritual:['☾ Karanlık Ayin','#c890ff','Gece yapılan bir ayin. Bozarsan çağırdıkları seninle savaşır.']};
function evSpot(){const P=G.p,W=G.W;for(let t=0;t<120;t++){const a=Math.random()*6.283,d=rnd(500,1100),x=P.x+Math.cos(a)*d,y=P.y+Math.sin(a)*d;if(x<200||y<200||x>WZ.w-200||y>WZ.h-200)continue;if(blockedAt(x,y,30))continue;if(Math.hypot(x-W.camp.x,y-W.camp.y)<W.camp.r+250)continue;return [x,y]}return null}
function newEvent9(){const now=G.p.play||0,cd=G.evtCd||(G.evtCd={});const opts=['star','wounded','ambush'].concat(isNight()?['ritual','ritual']:[]).filter(k=>!(now<(cd[k]||0)));if(!opts.length)return false;
 const k=pick(opts),s=evSpot();if(!s)return false;const [x,y]=s;cd[k]=now+1500;const E=EVN[k],ev={k,x,y,t:k==='ambush'?420:240};
 if(k==='wounded'){const H=['short','long','bangs','messy'];const L={sex:Math.random()<.5?'m':'f',skin:pick(['light','bronze','olive']),hair:pick(['long','messy','bangs']),hc:pick(['black','chestnut','blonde','gray']),eyes:'brown',vis:['c_tabard_white','l_pants_brown','f_boots_brown']};try{preloadLook(L);ev.ch=charSprite(L)}catch(e){}}
 if(k==='ambush'){ev.foes=[];const ms=G.Z.mons;for(let i=0;i<3;i++){const a=i*2.1,e=makeMapEnemy(pick(ms),x+Math.cos(a)*90,y+Math.sin(a)*70,cl(G.p.lvl+1,G.Z.lv[0],G.Z.lv[1]+2),true);e.amb=1;G.enemies.push(e);ev.foes.push(e);monPre(e.d)}}
 G.events.push(ev);banner(E[0],E[2].split('.')[0]);feed('<b style="color:'+E[1]+'">'+E[0]+':</b> '+E[2],1);try{sfx('n/fsl/Spell_01',.3)}catch(e){}return true}
{const _re=randomEvent;randomEvent=function(){if(Math.random()<.5&&newEvent9())return;return _re.apply(this,arguments)}}
{const _ue=useEvent;useEvent=function(ev){const p=G.p;if(!EVN[ev.k])return _ue.apply(this,arguments);const lv=G.Z.lv[1];
 if(ev.k==='star'){ev.t=0;const n=ri(2,4);addMat('Güçlendirme Taşı',n);if(Math.random()<.6)addMat('Şans Tozu',1);const gm=dropGem(evLv(lv));const g=Math.round((30+lv*12)*ri(3,5));p.gold+=g;burst(ev.x,ev.y-10,'#bfe8ff',40,260,1,3);ring(ev.x,ev.y,90,'#9fd8ff',.8);sfx('k2:lvl',.4);
  banner('☄ Yıldız Parçası','+'+n+' Güçlendirme Taşı, '+gm+', +'+fmtN(g)+' altın')}
 else if(ev.k==='wounded'){if(!(p.pot.hp>0)){toast('Yaralı gezgine verecek can iksirin yok.');return}p.pot.hp--;ev.t=0;const g=Math.round((40+lv*20)*ri(2,4));p.gold+=g;let msg='+'+fmtN(g)+' altın';
  if(Math.random()<.55){const it=genItem(lv+1,rollW([0,10,50,35,5,0]),undefined,p.cls);giveItem(it);msg+=', <span style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</span>'}
  if(Math.random()<.4){p.buff={k:'xp',v:.25,t:300,n:'Gezginin Duası'};recalc(p);msg+=', 5 dk +%25 tecrübe'}
  feed('<b class="ok">✚ Gezgin:</b> “Hayatımı kurtardın. Al, bunlar senin olsun.”',1);toast(msg,true);sfx('n/virix/Item2A',.4)}
 else if(ev.k==='ambush'){const alive=(ev.foes||[]).filter(e=>G.enemies.includes(e)&&!e.dead);if(alive.length){toast('Önce zulayı koruyan '+alive.length+' elit yaratığı yen.');return}
  ev.t=0;const g=Math.round((50+lv*25)*ri(3,6));p.gold+=g;const it=genItem(lv+2,rollW([0,0,35,50,15,0]),undefined,p.cls);giveItem(it);addMat('Güçlendirme Taşı',ri(1,3));sfx('open-chest');burst(ev.x,ev.y-14,'#ffd24a',30,220,.9,3);
  toast('Zula: +'+fmtN(g)+' altın, <span style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</span>',true)}
 else if(ev.k==='ritual'){ev.t=0;const k=Object.keys(EN).filter(x=>x.startsWith('ng_'));const t=k.length?pick(k):pick(G.Z.mons);const e=makeMapEnemy(t,ev.x+50,ev.y,G.Z.lv[1]+2,true);e.ritual=1;G.enemies.push(e);monPre(e.d);
  feed('<b style="color:#c890ff">☾ Ayin bozuldu!</b> Çağrılan yaratık saldırıyor.',1);p._ritual=(p._ritual||0)+1;startBattle(e,'player')}
 saveGame();refreshUI()}}
/* ---------- 9) IŞINLANMA KAPISI (animasyonlu rün kapısı) ---------- */
function drawRuneGate(c,x,y){const t=G.t||0,P=Math.round;c.save();
 // taban: rünlü taş platform
 c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(x,y+4,58,18,0,0,6.283);c.fill();
 c.fillStyle='#3a3f4f';c.beginPath();c.ellipse(x,y,52,16,0,0,6.283);c.fill();c.fillStyle='#4d5468';c.beginPath();c.ellipse(x,y-3,52,15,0,0,6.283);c.fill();
 c.fillStyle='#2b2f3d';c.beginPath();c.ellipse(x,y-3,38,10,0,0,6.283);c.fill();
 c.globalCompositeOperation='lighter';
 for(let i=0;i<12;i++){const a=i/12*6.283+t*.35,px=x+Math.cos(a)*45,py=y-3+Math.sin(a)*13.5,on=.45+.55*Math.max(0,Math.sin(t*2.2-i*.9));c.globalAlpha=on;c.fillStyle=i%3?'#7fe8ff':'#c4a6ff';c.fillRect(P(px)-2,P(py)-1,4,2)}
 c.globalAlpha=.5+.2*Math.sin(t*3);c.strokeStyle='#7fe8ff';c.lineWidth=1.5;c.beginPath();c.ellipse(x,y-3,38,10,0,0,6.283);c.stroke();
 c.globalCompositeOperation='source-over';c.globalAlpha=1;
 // iki dikili taş
 for(const s of [-1,1]){const px=x+s*40,top=y-86;
  c.fillStyle='#2a2e3a';c.fillRect(px-8,top+10,16,78);c.fillStyle='#596178';c.fillRect(px-8,top+10,s<0?5:11,78);c.fillStyle='#6f7891';c.fillRect(px-8,top+10,16,4);
  c.fillStyle='#3a4052';c.fillRect(px-10,y-12,20,8);
  // dikili taş rünleri
  for(let k=0;k<3;k++){const on=.4+.6*Math.max(0,Math.sin(t*2-k*1.1+s));c.globalAlpha=on;c.fillStyle='#7fe8ff';c.fillRect(px-1,top+24+k*18,2,8);c.fillRect(px-3,top+27+k*18,6,2)}
  c.globalAlpha=1;
  // tepe kristali
  const fy=top+Math.sin(t*1.6+s)*3;c.fillStyle='#b8f4ff';c.beginPath();c.moveTo(px,fy-14);c.lineTo(px+7,fy-3);c.lineTo(px,fy+6);c.lineTo(px-7,fy-3);c.closePath();c.fill();
  c.fillStyle='#5cc8f0';c.beginPath();c.moveTo(px,fy-14);c.lineTo(px+7,fy-3);c.lineTo(px,fy-1);c.closePath();c.fill();
  c.globalCompositeOperation='lighter';const g=c.createRadialGradient(px,fy-4,0,px,fy-4,26);g.addColorStop(0,'rgba(127,232,255,.55)');g.addColorStop(1,'rgba(127,232,255,0)');c.fillStyle=g;c.fillRect(px-26,fy-30,52,52);c.globalCompositeOperation='source-over'}
 // ortadaki girdap
 const cy=y-48;c.globalCompositeOperation='lighter';
 const g=c.createRadialGradient(x,cy,0,x,cy,34);g.addColorStop(0,'rgba(200,240,255,.75)');g.addColorStop(.45,'rgba(110,150,255,.35)');g.addColorStop(1,'rgba(120,80,255,0)');c.fillStyle=g;c.beginPath();c.ellipse(x,cy,24,36,0,0,6.283);c.fill();
 for(let i=0;i<4;i++){c.save();c.translate(x,cy);c.rotate(t*(i%2?1.4:-1.1)+i);c.scale(1,1.5);c.strokeStyle=i%2?'rgba(196,166,255,.6)':'rgba(127,232,255,.7)';c.lineWidth=2;c.beginPath();c.arc(0,0,10+i*3.5,i,i+3.6);c.stroke();c.restore()}
 // yükselen kıvılcımlar
 for(let i=0;i<10;i++){const k=(t*.45+i/10)%1,px=x+Math.sin(i*2.3+t)*(10+i%4*5),py=y-6-k*90;c.globalAlpha=(1-k)*.9;c.fillStyle=i%2?'#7fe8ff':'#e0d0ff';c.fillRect(P(px),P(py),2,2)}
 c.restore()}
{const _dp=drawProp;drawProp=function(c,key,x,y,s,alpha){if(key==='runegate')return drawRuneGate(c,x,y);return _dp.apply(this,arguments)}}
if(window.WA&&WA.props&&!WA.props.runegate){const m=WA.props.menhir;WA.props.runegate=[m[0],m[1],m[2],m[3],m[4],m[5]]}
/* ---------- 7) BİNEK İN/BİN DÜĞMESİ ---------- */
setInterval(()=>{try{const p=G.p;if(!p||!$('hud'))return;let b=$('ridebtn');if(!b){b=document.createElement('button');b.id='ridebtn';b.className='hit';b.dataset.act='ride';$('hud').appendChild(b)}
 const on=p.mount&&!G.bt;b.hidden=!on;if(!on)return;const dk=$('skdock');if(dk&&dk.offsetHeight){const hr=$('hud').getBoundingClientRect(),dr=dk.getBoundingClientRect();b.style.bottom=(hr.bottom-dr.top+8)+'px';b.style.right=(hr.right-dr.right)+'px'}const m=(MOUNTS.find(x=>x[0]===p.mount)||[]);const h='<span class="ri">🐎</span><b>'+(p.noRide?'Bin':'İn')+'</b><em>R</em>';if(b._h!==h){b._h=h;b.innerHTML=h;b.dataset.tx=(p.noRide?'Bineğe bin':'Binekten in')+' · '+(m[1]||'Binek')+' (R)';b.classList.toggle('off',!!p.noRide)}}catch(e){}},400);
/* ---------- 12) SANDIKLAR: keşfedilir, kilit açma becerisi, deneme hakkı, ödüle göre zorluk ---------- */
const CHT=[['Eski Sandık','#c8b090'],['Sağlam Sandık','#7be07b'],['Demir Sandık','#6aaaff'],['Mühürlü Sandık','#c07cff'],['Kadim Hazine','#ffae3a']];
const chSeen=ch=>{const p=G.p;return !!(p&&p.chSeen&&p.chSeen[ch.id])};
function chTier(c){if(c.tier==null){let h=11;for(const x of c.id)h=(h*31+x.charCodeAt(0))%2147483647;const r=((h*16807)%2147483647)/2147483647;c.tier=r<.42?0:r<.72?1:r<.9?2:r<.98?3:4;if(c.gold)c.tier=Math.min(4,c.tier+1)}return c.tier}
const chTries=c=>{const p=G.p;p.chTry=p.chTry||{};return p.chTry[c.id]==null?3:p.chTry[c.id]};
setInterval(()=>{try{const p=G.p;if(!p||!G.chests||G.bt)return;p.chSeen=p.chSeen||{};for(const ch of G.chests){if(p.chSeen[ch.id]||p.opened.includes(ch.id))continue;if(Math.hypot(p.x-ch.x,p.y-ch.y)<230){p.chSeen[ch.id]=1;const T=CHT[chTier(ch)];sfx('k2:lvl',.25);feed('<b style="color:'+T[1]+'">✧ Gizli bir sandık buldun:</b> '+T[0],1)}}}catch(e){}},400);
function chDone(c,res){const p=G.p,t=chTier(c);
 if(res.ok){G._chestBypass=1;try{openChest(c)}finally{G._chestBypass=0}const m=chReward(c,res.q);profXp('lock',3+t*3,'Kilit Açma');notify('gather',CHT[t][0]+' açıldı',m.replace(/<[^>]+>/g,''));toast('🔓 '+CHT[t][0]+': '+m,true)}
 else{p.chTry=p.chTry||{};p.chTry[c.id]=chTries(c)-1;profXp('lock',1,'Kilit Açma');
  if(p.chTry[c.id]<=0){p.opened.push(c.id);sfx('k:fail',.6);burst(c.x,c.y-12,'#8a6a40',22,180,.8,3);toast('💥 Kilit kırıldı ve sandık parçalandı. İçindekiler mahvoldu.',true)}
  else toast('Kilit dayandı. Kalan deneme hakkı: '+p.chTry[c.id])}
 refreshUI();saveGame()}
{const _oc=openChest;openChest=function(c){const p=G.p;if(!c||p.opened.includes(c.id)||c.mimic||G._chestBypass)return _oc.apply(this,arguments);
 const t=chTier(c),L=profGet('lock').lv,pins=2+t,picks=Math.min(5,2+Math.floor(L/8));
 if(MGSKIP){const ch=Math.max(.08,Math.min(.95,.62+L*.012-t*.16));chDone(c,Math.random()<ch?{ok:true,q:.3}:{ok:false});return}
 mgOpen('lock',{pins,diff:t,title:'🔒 '+CHT[t][0],desc:'Kilit Açma Sv '+L+' · deneme hakkı '+chTries(c)+'/3 · maymuncuk '+picks+'. Maymuncuk dişin üstündeyken tıkla. Hakların biterse sandık parçalanır!'},res=>{if(!res)return;chDone(c,res)});
 try{if(MG&&MG.mode==='lock'){MG.picks=picks;const np=MG.newPin;MG.newPin=()=>{np();MG.tw=Math.min(.7,MG.tw*(1+L*.015))};MG.newPin()}}catch(e){}}}
/* ---- dünya bulmacaları: mangallar ve parçalar ---- */
{const _ez=enterZone;enterZone=async function(){const r=await _ez.apply(this,arguments);pzWorldSetup();return r}}
{const _ue=useEvent;useEvent=function(ev){if(ev.k!=='pzt'&&ev.k!=='pzf')return _ue.apply(this,arguments);const W=G.W,z=W.puz.find(q=>q.id===ev.pz),st=PW()[ev.pz];if(!z||!st)return;
 if(ev.k==='pzt'){if(st.lit.includes(ev.i))return;const next=st.order[st.lit.length];
  if(ev.i===next){st.lit.push(ev.i);sfx('fire',.4);burst(ev.x,ev.y-30,'#ffb04a',18,160,.7,3);if(st.lit.length===st.order.length){sfx('k2:win',.5);banner('❖ Gizli geçit açıldı!','Mühür kendiliğinden çözüldü');pzWorldWin(z)}else toast('Mangal tutuştu ('+st.lit.length+'/'+st.order.length+')')}
  else{st.lit=[];sfx('miss-2',.5);toast('Alevler söndü! Sıra yanlış. Mühürdeki dizeyi oku.')}}
 else{if(st.found.includes(ev.i))return;st.found.push(ev.i);G.events=G.events.filter(e=>e!==ev);sfx('k2:lvl',.35);burst(ev.x,ev.y-10,'#9fe8c8',20,180,.7,3);
  toast('❖ Rün parçası bulundu ('+st.found.length+'/'+st.n+')'+(st.found.length>=st.n?' · hepsi tamam, mühre dön!':''))}}}
/* ==== Eldoria 7.2: 2. aşama — kalıcı bölgeler, büyük haritalar, köyler ve şehirler, kervanlar, binekler ==== */

/* ---------- 1) BÖLGE DURUMU KALICI: geçiş / ışınlanma haritayı sıfırlamaz ---------- */
const ZSTATE={};
{const _ez=enterZone;enterZone=async function(zi){const old=G.zi,p=G.p;
 try{if(G.W&&old!=null&&old!==zi&&p){ZSTATE[old]={t:p.play||0,en:(G.enemies||[]).filter(e=>!e.dead&&!e.duel),resp:(G.resp||[]).slice(),nodes:(G.nodes||[]).slice(),ev:(G.events||[]).filter(e=>!e.pzo&&e.t>0),fs:(G.fspots||[]).slice(),gob:G.evtGob,car:G.cars||null}}}catch(e){console.warn(e)}
 const r=await _ez.apply(this,arguments);
 try{const K=ZSTATE[zi];if(K&&p){const el=Math.max(0,(p.play||0)-K.t);
  G.enemies=K.en.map(e=>{e.st='idle';e.dest=null;e.tgt=null;if(e.hx!=null&&Math.hypot(e.x-e.hx,e.y-e.hy)>300){e.x=e.hx;e.y=e.hy}return e});
  G.resp=[];for(const q of K.resp){q.t-=el;if(q.t<=0){if(Math.hypot(p.x-q.x,p.y-q.y)>650){const ne=makeMapEnemy(q.type,q.x,q.y,q.lvl);G.enemies.push(ne)}else{q.t=5;G.resp.push(q)}}else G.resp.push(q)}
  G.nodes=K.nodes.map(n=>{if(n.cd>0)n.cd=Math.max(0,n.cd-el);return n});
  const keepPz=(G.events||[]).filter(e=>e.pzo);G.events=keepPz.concat(K.ev.map(e=>{e.t-=el;return e}).filter(e=>e.t>0));
  G.fspots=K.fs.map(s=>{if(s.cd>0)s.cd=Math.max(0,s.cd-el);return s});if(K.gob&&K.gob.e&&!K.gob.e.dead)G.evtGob=K.gob;if(K.car)G.cars=K.car;
  delete ZSTATE[zi]}}catch(e){console.warn(e)}
 return r}}
/* ---------- 7) KASABA HAYATI: halk, muhafızlar, hayvanlar ---------- */
{const _ez=enterZone;enterZone=async function(){const r=await _ez.apply(this,arguments);try{await townLife()}catch(e){console.warn(e)}return r}}
{const _ue=useEvent;useEvent=function(ev){if(ev.k==='folk'){txt(ev.x,ev.y-80,'“'+ev.say+'”','#f0e8d0');ev.wait=3;ev.mv=false;const p=G.p;ev.dir=Math.abs(p.x-ev.x)>Math.abs(p.y-ev.y)?(p.x<ev.x?1:3):(p.y<ev.y?0:2);ev.say=pick(FOLKSAY);return}
 if(ev.k==='animal'){const S={cow:'Möö!',sheep:'Mee!',pig:'Hırr!',chicken:'Gıt gıdak!',llama:'...'};txt(ev.x,ev.y-50,S[ev.a]||'!','#fff');ev.wait=2;return}if(ev.k==='carv')return;return _ue.apply(this,arguments)}}
/* ---------- 8) KÜÇÜK DÜZELTMELER ---------- */
// tamamlanan görev: sağdaki listeden tıkla, görevi veren kişiye yürü
{const _rt=renderTracker;renderTracker=function(){const r=_rt.apply(this,arguments);try{const p=G.p,allQ=Object.keys(p.q).filter(id=>QS[id]&&!QS[id]._off),ids=allQ.filter(id=>QS[id].z===G.zi).slice(0,5);
 const rows=$('tracker').querySelectorAll('.trq:not(.empty)');ids.forEach((id,i)=>{const el=rows[i];if(el&&qReady(id)){el.dataset.act='qgo:'+id;el.dataset.tx='Tıkla: görevi veren kişiye yürü'}})}catch(e){}return r}}
// meslek objeleri katı: içinden geçilmez
{const _ba=blockedAt;blockedAt=function(x,y,r){if(_ba(x,y,r))return true;for(const n of (G.nodes||[]))if(Math.abs(n.x-x)<30&&Math.abs(n.y-y)<30&&Math.hypot(n.x-x,(n.y-y)*1.4)<14+(r||0)*.5)return true;return false}}
{const _po=pushOut;pushOut=function(e,rad){_po.apply(this,arguments);if(e!==G.p)return;for(const n of (G.nodes||[])){const dx=e.x-n.x,dy=(e.y-n.y)*1.3,d=Math.hypot(dx,dy),rr=16+rad*.6;if(d<rr){if(d>.001){e.x+=dx/d*(rr-d);e.y+=dy/1.3/d*(rr-d)}else e.y+=rr}}}}
// sandıkta minigame her zaman (atla kutucuğu sandığı etkilemez)
{const _oc=openChest;openChest=function(c){const sk=MGSKIP;try{MGSKIP=false;return _oc.apply(this,arguments)}finally{MGSKIP=sk}}}
/* ---------- 9) BİNEKLER: çeşit + bin/in animasyonu ---------- */
Object.assign(MOUNTV,{mule:{b:'deer',nat:'l',n:'Yük Katırı',sc:.95,back:31,f:'grayscale(.7) brightness(.85)',ride:0},
 hog:{b:'boar',n:'Savaş Domuzu',sc:1.05,back:30,f:'saturate(1.2) brightness(.9)'},
 elk:{b:'deer',nat:'l',n:'Kuzey Geyiği',sc:1.25,back:31,f:'hue-rotate(170deg) saturate(.5) brightness(1.15)',aura:'#bfe8ff'},
 bear:{b:'bear',n:'Zırhlı Ayı',sc:1.0,back:38,f:'brightness(.8) saturate(1.1)',armor:'#4a4a5a'},
 drake:{b:'dragon',n:'Ejder Yavrusu',sc:.42,back:70,f:'hue-rotate(-20deg) saturate(1.3)',aura:'#ff8a4a',fly:true}});
MOUNTS.push(['mule','Yük Katırı',3,600,.18,'#a8a8a0'],['hog','Savaş Domuzu',14,5500,.35,'#8a5a3a'],['elk','Kuzey Geyiği',28,32000,.55,'#bfe8ff'],['bear','Zırhlı Ayı',50,180000,.75,'#6a5a4a'],['drake','Ejder Yavrusu',80,1500000,1,'#ff8a4a']);
MOUNTS.sort((a,b)=>a[2]-b[2]);
for(const m of MOUNTS){const v=MOUNTV[m[0]];if(v)m[1]=v.n}
{const _mh=mountHTML;mountHTML=function(){return _mh.apply(this,arguments).replace('Binek haritada yürüme hızını artırır','Binek haritada yürüme hızını artırır (Sv şartı ve hız değerine bak). R tuşu ya da ekrandaki düğmeyle binip inebilirsin.')}}
// tükenen toplama düğümü yok olur, süre dolunca başka bir yerde çıkar
setInterval(()=>{try{const W=G.W,p=G.p;if(!W||!G.nodes||!p)return;for(const n of G.nodes){if(n.cd>0&&!n.hid){if(G.gather&&G.gather.n===n)continue;n.hid=1;n.x0=n.x;n.y0=n.y;n.x=-9000;n.y=-9000}
 else if(n.hid&&n.cd<=0){for(let t=0;t<200;t++){const x=rnd(300,WZ.w-300),y=rnd(260,WZ.h-260);if(blockedAt(x,y,22)||Math.hypot(x-p.x,y-p.y)<500||Math.hypot(x-W.camp.x,y-W.camp.y)<W.camp.r+250||(W.towns||[]).some(q=>Math.hypot(x-q.x,y-q.y)<q.r+150)||G.nodes.some(m=>m!==n&&Math.hypot(m.x-x,m.y-y)<220))continue;n.x=x;n.y=y;n.hid=0;n.rich=Math.random()<.06;break}}}}catch(e){}},700);
// ağaç puanı negatife düşerse en derin düğümlerden geri alıp onar
function talRepair(p){if(!p||!p.tal||!T9[p.cls])return;let over=talSpent(p)-talPts(p);if(over<=0)return;
 const L=Object.keys(p.tal).filter(id=>CTALN[id]&&CTALN[id].cls===p.cls&&!(p.talFree&&p.talFree[id])).sort((a,b)=>CTALN[b].pos-CTALN[a].pos||(CTALN[a].act?1:0)-(CTALN[b].act?1:0));
 for(const id of L){while(over>0&&p.tal[id]>0){p.tal[id]--;over--}if(!p.tal[id]){const N=CTALN[id];delete p.tal[id];if(N.act&&!(p.talFree||{})[id]){delete p.sk[N.act];p.load=p.load.filter(x=>x!==N.act)}if(N.ps){delete p.ps[N.ps];p.psl=(p.psl||[]).filter(x=>x!==N.ps)}}if(over<=0)break}
 if(!p.load.length){const f=Object.keys(p.sk)[0];if(f)p.load.push(f)}console.warn('talRepair: puan düzeltildi')}
{const _rc=recalc;recalc=function(p){try{talRepair(p)}catch(e){}return _rc.apply(this,arguments)}}
/* ---------- 5) KAMPA DÖN KALDIRILDI ---------- */
{const i=HUDM3.findIndex(x=>x[0]==='recall');if(i>=0){HUDM3.splice(i,1);if(HUDM3[i-1]==='|'&&(HUDM3[i]==='|'||i>=HUDM3.length))HUDM3.splice(i-1,1)}}
/* ---------- 6) BÖLGE BOSSU VE SAHA BOSSLARI TEK SEFER, yerlerinde anıt ---------- */
{const _sw=spawnWorld;spawnWorld=function(){const r=_sw.apply(this,arguments);try{const p=G.p,Z=G.Z;p.fbK=p.fbK||{};
 G.enemies=G.enemies.filter(e=>!((e.boss&&p.bossK[G.zi])||(e.d&&e.d.fb&&p.fbK[e.type])));
 G.mons9=[];if(p.bossK[G.zi])G.mons9.push({x:G.W.boss.x,y:G.W.boss.y,n:EN[Z.boss].n.split(',')[0],big:1});for(const fb of (Z.fbs||[]))if(p.fbK[fb.key]&&p.fbK[fb.key].x!=null)G.mons9.push({x:p.fbK[fb.key].x,y:p.fbK[fb.key].y,n:EN[fb.key].n.split(',')[0]});
 G.events=(G.events||[]).filter(e=>e.k!=='mon9');for(const m of G.mons9)G.events.push({k:'mon9',pzo:1,t:1e12,x:m.x,y:m.y,n:m.n,big:m.big})}catch(e){console.warn(e)}return r}}
// saha bossu kesilince yeri kaydedilir
{const _rd=rollDrops;rollDrops=function(f){try{if(f&&f.d&&f.d.fb&&f.map){const p=G.p;p.fbK=p.fbK||{};p.fbK[f.type]={x:f.map.x,y:f.map.y};G.events.push({k:'mon9',pzo:1,t:1e12,x:f.map.x,y:f.map.y,n:f.d.n.split(',')[0]})}if(f&&f.boss&&f.map){G.events.push({k:'mon9',pzo:1,t:1e12,x:f.map.x,y:f.map.y,n:f.d.n.split(',')[0],big:1})}}catch(e){}return _rd.apply(this,arguments)}}
{const _ue=useEvent;useEvent=function(ev){if(ev.k==='mon9'){toast('✦ '+ev.n+' burada yenildi.');return}return _ue.apply(this,arguments)}}
// geyik görseli sola bakıyor: yanlış yöne dönmesin
if(WA.beasts.deer)WA.beasts.deer.nat='l';
/* ---------- 9) BİNEK: inince binek yerinde kalıp kaybolur, hız hemen düşer ---------- */
function rideToggle(){const p=G.p;if(!p||!p.mount||G.rideAnim)return;const up=!!p.noRide;p.dest=null;p.pend=null;
 if(up){p.noRide=false;G.rideAnim={t:0,up:true,dur:.45};sfx('k2:lvl',.3);setTimeout(()=>{G.rideAnim=null},450)}
 else{p.noRide=true;G.rideAnim={t:0,up:false,dur:.8,x:p.x,y:p.y,face:G.mFace||1};sfx('k:cloth1',.35);setTimeout(()=>{G.rideAnim=null},800);recalc(p)}}
/* ---------- 9) KİLİT USTASI, ZORLA AÇMA, USTA MAYMUNCUK ---------- */
{const _oc=openChest;openChest=function(c){const p=G.p;if(!c||p.opened.includes(c.id)||c.mimic||G._chestBypass)return _oc.apply(this,arguments);G._chC=c;const r=_oc.apply(this,arguments);
 try{if(typeof MG!=='undefined'&&MG&&MG.mode==='lock'){if((p.mats['Usta Maymuncuk']||0)>0){p.mats['Usta Maymuncuk']--;MG.picks++;feed('Usta Maymuncuk kullanıldı (+1 hak)',1)}
  const f=document.querySelector('#pMini .mgf');if(f&&p.lockForce){const t=chTier(c),L=profGet('lock').lv,ch=Math.max(.06,Math.min(.8,.3+L*.018-t*.09));f.insertAdjacentHTML('beforeend','<button class="btn sm red" data-act="chforce">Zorla Aç · %'+Math.round(ch*100)+'</button>')}}}catch(e){}return r}}
/* ---------- 10) GERÇEK ATLAR (LPC Horse) — binek ve kervan ---------- */
const HZ={};
{const L=['brown_w','brown_g','black_w','black_g','gray_w','gray_g','white_w','white_g','gold_w','gold_g','cart_w','cart2_w'];
 for(const k of L){const im=new Image();im.onload=()=>{HZ['hz_'+k]=im};im.src='assets/w/horse/'+k+'.png';WA.beasts['hz_'+k]={fw:128,fh:128,n:6,foot:92,nat:'r',lr:0}}}
{const _bs=beastStrip;beastStrip=function(b){if(String(b).startsWith('hz_'))return HZ[b]||null;return _bs.apply(this,arguments)}}
Object.assign(MOUNTV,{h_brown:{b:'hz_brown_w',n:'Doru At',sc:1.05,back:42},h_gray:{b:'hz_gray_w',n:'Kır At',sc:1.08,back:42},h_black:{b:'hz_black_g',n:'Yağız Küheylan',sc:1.12,back:42},
 h_white:{b:'hz_white_g',n:'Akkır Savaş Atı',sc:1.15,back:42,armor:'#8a2a22'},h_gold:{b:'hz_gold_g',n:'Altın Yeleli Küheylan',sc:1.18,back:42,aura:'#ffe08a',armor:'#c9a24b'}});
MOUNTS.push(['h_brown','Doru At',5,900,.22,'#a0603a'],['h_gray','Kır At',16,7500,.38,'#b8b8c0'],['h_black','Yağız Küheylan',32,48000,.6,'#5a5a6a'],['h_white','Akkır Savaş Atı',46,140000,.72,'#f0f0f0'],['h_gold','Altın Yeleli Küheylan',70,750000,.92,'#ffd060']);
// fiyat/seviye/hız dengesi: seviye arttıkça hız ve fiyat düzenli artar
{const BAL={mule:[3,500,.16],pony:[8,1800,.26],hog:[12,4200,.33],horse:[22,14000,.46],elk:[28,30000,.54],wolf:[38,70000,.64],bear:[52,190000,.76],griffon:[62,420000,.84],drake:[85,1600000,1]};
 for(const m of MOUNTS){const b=BAL[m[0]];if(b){m[2]=b[0];m[3]=b[1];m[4]=b[2]}}MOUNTS.sort((a,b)=>a[2]-b[2])}
WA.beasts.hz_cart_w.n=6;
/* ---------- 11) KERVAN: rastgele harita olayı ---------- */
{const _ez=enterZone;enterZone=async function(){G.car=null;G.carT=null;return _ez.apply(this,arguments)}}
/* ---------- 1) GEREKSİZ HARİTA SÜSLERİ: yarım variller, sandıklar, kütükler kalkar; mantarlar toplanabilir ---------- */
{const _ue=useEvent;useEvent=function(ev){if(ev.k==='mush'){const M=MUSH[ev.mk],P=profGet('forage'),n=1+(Math.random()<P.lv/30?1:0);addMat(M[0],n);profXp('forage',1.5,'Toplayıcılık');ev.t=0;G.events=G.events.filter(e=>e!==ev);sfx('k:cloth1',.35);txt(ev.x,ev.y-30,'+'+n+' '+M[0],M[1]);p_saveSoon&&p_saveSoon();return}return _ue.apply(this,arguments)}}
/* ---------- 3) SAHA BOSSLARI: anıt yok, duyuru var; daha zor; kalıcı "Av Şanı" ödülü ---------- */
{const _rd=rollDrops;rollDrops=function(f){const r=_rd.apply(this,arguments);try{if(f&&f.d&&f.d.fb&&!f.d.dg){const p=G.p;G.events=G.events.filter(e=>!(e.k==='mon9'&&!e.big));p.huntN=(p.huntN||0)+1;recalc(p);
  const it=genItem(G.Z.lv[1]+1,rollW([0,0,55,38,7,0]),undefined,p.cls);giveItem(it);addMat('Şeref Nişanı',3);
  banner('☠ '+f.d.n.split(',')[0]+' düştü!','Av Şanı +1 · kalıcı +%0,5 saldırı ve can');feed('<b style="color:#ffa040">☠ '+f.d.n.split(',')[0]+' düştü.</b> Ganimet: <span style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</span>, 3 Şeref Nişanı',1);sfx('k2:win',.45)}}catch(e){}return r}}
{const _sw=spawnWorld;spawnWorld=function(){const r=_sw.apply(this,arguments);try{G.events=(G.events||[]).filter(e=>!(e.k==='mon9'&&!e.big))}catch(e){}return r}}
{const _rc=recalc;recalc=function(p){const r=_rc.apply(this,arguments);try{const n=p.huntN||0;if(n){p.atk=Math.round(p.atk*(1+n*.005));p.maxHp=Math.round(p.maxHp*(1+n*.005))}}catch(e){}return r}}
{const _ml=mapBuffList;mapBuffList=function(){const L=_ml.apply(this,arguments),p=G.p;if(p&&p.huntN)L.push({ic:'☠',c:'#ffa040',n:'Av Şanı ×'+p.huntN,v:'+%'+(p.huntN*.5).toFixed(1)+' saldırı ve can',src:'Kesilen saha bossları (kalıcı)'});return L}}
if(!SAVEF.includes('huntN'))SAVEF.push('huntN','dgCd','dgDone');
/* ---------- 4) BÖLGE BOSSU ANITI: kaidede taşa dönmüş boss heykeli, mangallar, sancaklar ---------- */
const MONC={};
function stoneStatue(key){if(MONC[key])return MONC[key];const d=EN[key];if(!d)return null;const cv=document.createElement('canvas');cv.width=320;cv.height=320;const c=cv.getContext('2d');c.imageSmoothingEnabled=false;
 try{drawMon(c,d,160,300,1.15,1,{t:0})}catch(e){return null}
 const o=document.createElement('canvas');o.width=320;o.height=320;const g=o.getContext('2d');g.imageSmoothingEnabled=false;g.filter='brightness(0)';for(const [dx,dy] of [[2,0],[-2,0],[0,2],[0,-2]])g.drawImage(cv,dx,dy);g.filter='grayscale(1) sepia(.35) brightness(.95) contrast(1.25)';g.drawImage(cv,0,0);g.filter='none';
 return MONC[key]=o}
const pedestal=()=>pxCanvas('ped14',48,26,(P,R)=>{const L='#b8b0a0',M='#8e877a',D='#5e5850',K='#25221e',GD='#e8c06a';
 R(2,14,44,12,K);R(3,15,42,10,M);R(3,15,42,2,L);for(let x=5;x<45;x+=8)R(x,19,1,6,D);R(3,23,42,2,D);
 R(8,4,32,11,K);R(9,5,30,9,M);R(9,5,30,2,L);R(9,12,30,2,D);R(18,7,12,4,'#3a2a10');R(19,8,10,2,GD);P(19,8,'#fff2c0')});
const brazier=()=>pxCanvas('brz14',12,16,(P,R)=>{const K='#1a1410',I='#4a4038',H='#7a6e60';R(1,2,10,4,K);R(2,3,8,2,I);R(2,3,8,1,H);R(4,6,4,2,K);R(5,8,2,6,I);R(2,13,8,3,K);R(3,14,6,1,I)});
function drawFlame(c,x,y,s,t){c.save();c.globalCompositeOperation='lighter';glowXY(c,x,y-6*s,34*s,'rgba(255,150,40,.35)');for(let i=0;i<5;i++){const k=(t*1.6+i/5)%1,w=(1-k)*7*s;c.globalAlpha=1-k;c.fillStyle=k<.35?'#fff2b0':k<.7?'#ffb040':'#ff5a20';c.fillRect(Math.round(x-w/2+Math.sin(t*9+i)*2*s),Math.round(y-k*22*s),Math.max(2,w),Math.max(2,3*s))}c.restore()}
{const _sw=spawnWorld;spawnWorld=function(){const r=_sw.apply(this,arguments);try{for(const e of G.events)if(e.k==='mon9'&&e.big)e.key=G.Z.boss}catch(e){}return r}}
/* ---------- girişler ---------- */
{const _ue=useEvent;useEvent=function(ev){if(ev.k!=='dgent')return _ue.apply(this,arguments);const cd=dgCdLeft(ev.id);if(cd){toast('Giriş mühürlü. '+Math.ceil(cd/60000)+' dk sonra yeniden açılır.');return}
 askConfirm('<b>'+ev.name+' '+DGROMAN[ev.tier]+'</b> · Sv '+ev.lv+'<br><small>İçeride tuzaklar ve güçlü yaratıklar var. Çıkarsan ilerlemen kaybolur.</small>',()=>dgEnter(ev))}}
