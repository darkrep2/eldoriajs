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
