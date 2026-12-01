/* ==== Eldoria 4.3: gece/gündüz, hava, istilalar, toplama & zanaat, yetenek ağacı, element tepkileri, günlük görevler ==== */

/* ---------- 1) ZAMAN & HAVA ---------- */
const DAYLEN=1200; // gerçek saniye = 1 oyun günü (20 dk)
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
/* gece yaratıkları */
function nightSpawn(){const Z=G.Z,W=G.W;if(!Z||!W||G.zi===undefined)return;const n=3+Math.floor(G.zi/6);let k=0;
 for(let t=0;k<n&&t<400;t++){const x=rnd(400,WZ.w-400),y=rnd(300,WZ.h-300);if(blockedAt(x,y,16)||Math.hypot(x-W.camp.x,y-W.camp.y)<W.camp.r+600)continue;
  const base=pick(Z.mons),e=makeMapEnemy(base,x,y,Math.min(Z.lv[1]+2,zoneLvl(x,y)+2),true);e.night=1;e.aff=['fury'].concat(Math.random()<.5?[pick(['vamp','swift','venom'])]:[]);G.enemies.push(e);k++}
 feed('<b style="color:#9a8aff">☾ Gece çöktü.</b> Gece avcıları ortaya çıktı. Gece öldürmeleri +%25 TP verir.',1)}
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

/* ---------- 3) TOPLAMA & ZANAAT ---------- */
const NODEK={ore:{n:'Maden Damarı',ic:'⛏',prop:'rock_grey_tall',c:'#c8d8ff',mats:['Bakır Cevheri','Demir Cevheri','Mithril Cevheri','Adamantit Cevheri','Yıldız Demiri'],sk:'Madencilik'},
 herb:{n:'Şifalı Ot',ic:'✿',prop:'fern',c:'#7be07b',mats:['Gümüşyaprak','Kanotu','Ay Çiçeği','Ejder Otu','Ruh Çiçeği'],sk:'Bitkicilik'},
 wood:{n:'Kadim Ağaç Kütüğü',ic:'⚒',prop:'stump_big',c:'#e0b070',mats:['Meşe Kütüğü','Kara Çam','Gümüş Huş','Kadim Kök','Dünya Ağacı Dalı'],sk:'Oduncu'}};
const nodeTier=()=>Math.min(5,1+Math.floor(G.zi/5));
function profGet(k){const p=G.p;p.prof=p.prof||{};return p.prof[k]||(p.prof[k]={lv:1,xp:0})}
function profXp(k,n,label){const P=profGet(k);P.xp+=n;let up=false;while(P.lv<50&&P.xp>=P.lv*12){P.xp-=P.lv*12;P.lv++;up=true}if(up){toast(label+' seviye '+P.lv+'!',true);sfx('n/virix/Item2A',.45)}}
function spawnNodes(){const W=G.W;G.nodes=[];if(!W)return;const T=nodeTier();for(const k of ['ore','herb','wood'])for(let i=0,t=0;i<14&&t<900;t++){const x=rnd(300,WZ.w-300),y=rnd(260,WZ.h-260);if(blockedAt(x,y,22)||Math.hypot(x-W.camp.x,y-W.camp.y)<W.camp.r+250||(W.towns||[]).some(t=>Math.hypot(x-t.x,y-t.y)<t.r+150))continue;if(G.nodes.some(n=>Math.hypot(n.x-x,n.y-y)<260))continue;G.nodes.push({k,x,y,tier:Math.min(5,T+(Math.random()<.2?1:0)),cd:0});i++}}
function nodeTickAll(dt){for(const n of (G.nodes||[]))if(n.cd>0)n.cd-=dt;const g=G.gather;if(g){const p=G.p;if(p.mv||Math.hypot(p.x-g.n.x,p.y-g.n.y)>90){G.gather=null;return}g.t+=dt;if(g.t>=g.dur){G.gather=null;nodeYield(g.n)}}}
function nodeStart(n){if(n.cd>0){toast(NODEK[n.k].n+' tükendi, biraz bekle');return}G.gather={n,t:0,dur:1.6};sfx(n.k==='ore'?'mace':n.k==='wood'?'axe':'magic-faeriefire',.4)}
function nodeYield(n){const K=NODEK[n.k],P=profGet(n.k),name=K.mats[n.tier-1],q=1+(Math.random()<P.lv/40?1:0)+(Math.random()<P.lv/100?1:0);addMat(name,q);n.cd=rnd(150,240);
 let extra='';if(n.k==='ore'&&Math.random()<.05+P.lv*.002)extra=' · '+dropGem(G.Z.lv[1]);if(n.k==='herb'&&Math.random()<.03)addMat('Şans Tozu',1),extra=' · Şans Tozu';if(n.k==='wood'&&Math.random()<.04){addMat('Kadim Reçine',1);extra=' · Kadim Reçine'}
 toast('+'+q+' '+name+extra);profXp(n.k,2+n.tier,K.sk);dailyAdd('gather',1);p_saveSoon()}
let _svT=0;function p_saveSoon(){clearTimeout(_svT);_svT=setTimeout(()=>saveGame(),1500)}
function drawNode(c,n,hv){const K=NODEK[n.k],dn=n.cd>0;drawShadow(c,n.x,n.y,16);drawProp(c,K.prop,n.x,n.y,n.k==='wood'?1.1:1,dn?.45:null);
 if(!dn){c.save();c.font='bold 18px "Cinzel",serif';c.textAlign='center';c.shadowColor=K.c;c.shadowBlur=10;c.fillStyle=K.c;c.globalAlpha=.85;c.fillText(K.ic,n.x,n.y-(n.k==='herb'?34:58)+Math.sin(G.t*2+n.x)*3);c.restore();c.save();c.globalAlpha=.6+Math.sin(G.t*4+n.x)*.3;c.fillStyle=K.c;for(let i=0;i<3;i++){const a=G.t*1.5+i*2.1;c.beginPath();c.arc(n.x+Math.cos(a)*14,n.y-26+Math.sin(a)*8,2.2,0,TAU);c.fill()}c.restore()}
 if(hv){c.save();c.font='bold 12px "Alegreya Sans",sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#000';const s=K.n+' · '+K.mats[n.tier-1]+(dn?' (tükendi)':'');c.strokeText(s,n.x,n.y-50);c.fillStyle=dn?'#9a9080':K.c;c.fillText(s,n.x,n.y-50);c.restore()}
 const g=G.gather;if(g&&g.n===n){c.save();c.strokeStyle=K.c;c.lineWidth=4;c.beginPath();c.arc(G.p.x,G.p.y-70,16,-Math.PI/2,-Math.PI/2+TAU*g.t/g.dur);c.stroke();c.restore()}}
/* tarifler: [id,ad,beceri,lv,{malzeme:adet},altın,çıktı-fn,açıklama] */
const RCP=[
 ['a1','Can İksiri ×3','alch',1,{'Gümüşyaprak':2},10,p=>{p.pot.hp+=3},'3 Can İksiri'],
 ['a2','Mana İksiri ×3','alch',1,{'Gümüşyaprak':1,'Kanotu':1},10,p=>{p.pot.mp+=3},'3 Mana İksiri'],
 ['a3','Panzehir ×2','alch',3,{'Kanotu':2},15,p=>{p.pot.cure+=2},'2 Panzehir'],
 ['a4','Güç İksiri','alch',5,{'Kanotu':2,'Ay Çiçeği':1},40,p=>mapBuff('atk',.15,900,'Güç İksiri'),'15 dk: +%15 saldırı'],
 ['a5','Diriliş İksiri','alch',8,{'Ay Çiçeği':2,'Kanotu':1},60,p=>{p.pot.rev++},'1 Diriliş İksiri'],
 ['a6','Taş Deri İksiri','alch',10,{'Ay Çiçeği':2,'Meşe Kütüğü':1},80,p=>mapBuff('def',.2,900,'Taş Deri İksiri'),'15 dk: +%20 savunma'],
 ['a7','Bilgelik İksiri','alch',15,{'Ejder Otu':1,'Ay Çiçeği':2},150,p=>mapBuff('xp',.3,1200,'Bilgelik İksiri'),'20 dk: +%30 TP'],
 ['a8','Talih İksiri','alch',18,{'Ejder Otu':2},150,p=>mapBuff('gold',.4,1200,'Talih İksiri'),'20 dk: +%40 altın'],
 ['a9','Kutsal Su','alch',25,{'Ruh Çiçeği':2,'Ejder Otu':1},400,p=>{p.pot.elixir++},'Savaşta takımı tamamen yeniler'],
 ['s1','Güçlendirme Taşı ×2','smith',1,{'Bakır Cevheri':3},20,p=>addMat('Güçlendirme Taşı',2),'2 Güçlendirme Taşı'],
 ['s2','Güçlendirme Taşı ×5','smith',12,{'Mithril Cevheri':3},80,p=>addMat('Güçlendirme Taşı',5),'5 Güçlendirme Taşı'],
 ['s3','Koruma Tılsımı','smith',15,{'Mithril Cevheri':3,'Kadim Kök':1},300,p=>addMat('Koruma Tılsımı',1),'+7 üstü basmada düşmeyi engeller'],
 ['s4','Şans Tozu ×2','smith',10,{'Demir Cevheri':2,'Ay Çiçeği':2},120,p=>addMat('Şans Tozu',2),'Basma şansı +%10'],
 ['j1','Kırık Mücevher','jewel',1,{'Bakır Cevheri':2,'Demir Cevheri':1},30,p=>{const t=pick(Object.keys(GEMT));addMat(gemName(t,1),1)},'Rastgele Kırık mücevher'],
 ['j2','Pürüzsüz Mücevher','jewel',12,{'Mithril Cevheri':3},150,p=>{const t=pick(Object.keys(GEMT));addMat(gemName(t,2),1)},'Rastgele Pürüzsüz mücevher'],
 ['j3','Kusursuz Mücevher','jewel',25,{'Adamantit Cevheri':3,'Yıldız Demiri':1},800,p=>{const t=pick(Object.keys(GEMT));addMat(gemName(t,3),1)},'Rastgele Kusursuz mücevher'],
 ['j4','Kraliyet Mücevheri','jewel',40,{'Yıldız Demiri':4,'Kadim Reçine':2},3000,p=>{const t=pick(Object.keys(GEMT));addMat(gemName(t,4),1)},'Rastgele Kraliyet mücevher']
];
const PROFN={fish:'Balıkçılık',alch:'Simya',smith:'Demircilik',jewel:'Mücevhercilik',ore:'Madencilik',herb:'Bitkicilik',wood:'Oduncu'};
function mapBuff(k,v,t,n){const p=G.p;p.buff={k,v,t,n};recalc(p);banner(n,Math.round(t/60)+' dakika etkin')}
function craftHTML(){const p=G.p,tab=G.crTab||'alch';let h='<div class="tabs">'+['alch','smith','forge','jewel'].map(t=>'<button class="tab'+(tab===t?' on':'')+'" data-act="crtab:'+t+'">'+{alch:'⚗ Simya',smith:'⚒ Malzeme',forge:'⚔ Eşya Dök',jewel:'◆ Mücevhercilik'}[t]+'</button>').join('')+'</div>';
 h+='<div class="profs">'+['ore','herb','wood','forage','fish','cook','lock','alch','smith','jewel'].map(k=>{const P=profGet(k);return '<span><b>'+PROFN[k]+'</b> '+P.lv+'<i style="width:'+Math.round(P.xp/(P.lv*12)*100)+'%"></i></span>'}).join('')+'</div>';
 if(tab==='forge'){const P=profGet('smith'),T=nodeTier();h+='<p class="mt">Cevher ve odunla kendi eşyanı dök. Demircilik seviyen yükseldikçe nadir eşya şansı artar. Eşya seviyesi: <b>'+craftIlvl()+'</b></p><div class="forge">';
  for(let t=1;t<=5;t++){const ore=NODEK.ore.mats[t-1],wd=NODEK.wood.mats[t-1],ok=(p.mats[ore]||0)>=4&&(p.mats[wd]||0)>=2;h+='<div class="fcard"><b>Kademe '+t+'</b><small class="mt">4 '+ore+' · 2 '+wd+' · '+fmtN(forgeCost(t))+' altın</small><div class="fslots">'+['weapon','offhand','helm','chest','legs','boots','gloves','ring','amulet'].map(s=>'<button class="btn sm" data-act="forge:'+t+':'+s+'"'+(ok&&p.gold>=forgeCost(t)&&P.lv>=(t-1)*8?'':' disabled')+'>'+SLOTN[s]+'</button>').join('')+'</div>'+(P.lv<(t-1)*8?'<small class="dn">Demircilik '+((t-1)*8)+' gerekir</small>':'')+'</div>'}
  return h+'</div>'}
 const L=RCP.filter(r=>r[2]===(tab==='smith'?'smith':tab));h+='<div class="shoplist">';
 for(const r of L){const P=profGet(r[2]),need=Object.keys(r[4]),ok=P.lv>=r[3]&&need.every(m=>(p.mats[m]||0)>=r[4][m])&&p.gold>=r[5];
  h+='<div class="shoprow"><div class="sn"><b>'+r[1]+'</b><small class="mt">'+r[7]+'</small><small>'+need.map(m=>'<span class="'+((p.mats[m]||0)>=r[4][m]?'ok':'dn')+'">'+r[4][m]+' '+m+' ('+(p.mats[m]||0)+')</span>').join(' · ')+' · '+r[5]+' altın'+(P.lv<r[3]?' · <span class="dn">'+PROFN[r[2]]+' '+r[3]+'</span>':'')+'</small></div><button class="btn sm" data-act="craft:'+r[0]+'"'+(ok?'':' disabled')+'>Üret</button></div>'}
 return h+'</div><p class="mt">Malzemeler haritadaki <b>maden damarları</b>, <b>şifalı otlar</b> ve <b>kadim kütüklerden</b> toplanır (tıkla, bekle).</p>'}
const forgeCost=t=>Math.round(60*t*t+40);
const craftIlvl=()=>Math.max(1,G.p.lvl);
function craftAct(k,v,v2){const p=G.p;
 if(k==='crtab'){G.crTab=v}
 else if(k==='craft'){const r=RCP.find(x=>x[0]===v);if(!r)return;const P=profGet(r[2]);if(P.lv<r[3]||p.gold<r[5])return;for(const m in r[4])if((p.mats[m]||0)<r[4][m])return;for(const m in r[4])p.mats[m]-=r[4][m];p.gold-=r[5];r[6](p);profXp(r[2],3+r[3]/3,PROFN[r[2]]);dailyAdd('craft',1);sfx('mace',.5);toast('Üretildi: '+r[1])}
 else if(k==='forge'){const t=+v,ore=NODEK.ore.mats[t-1],wd=NODEK.wood.mats[t-1],P=profGet('smith');if((p.mats[ore]||0)<4||(p.mats[wd]||0)<2||p.gold<forgeCost(t)||P.lv<(t-1)*8)return;p.mats[ore]-=4;p.mats[wd]-=2;p.gold-=forgeCost(t);
  const sk=P.lv,w=[Math.max(0,20-sk),45-sk*.3,28+sk*.4,6+t*2+sk*.35,Math.max(0,(t-2)*1.5+sk*.08),t>=5?.5+sk*.02:0];const it=genItem(craftIlvl()+ri(0,1),rollW(w),v2,p.cls);it.name=(it.name.includes(',')?it.name.split(', ')[1]:'Usta İşi '+it.base);it.crafted=1;giveItem(it);profXp('smith',6+t*2,'Demircilik');dailyAdd('craft',1);sfx('mace');toast('Döküldü: <span style="color:'+RAR[it.rar].c+'">'+it.name+'</span>',true)}
 recalc(p);refreshUI();saveGame()}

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
const TALN={};for(const b in TAL)for(const nd of TAL[b].nodes)TALN[nd[0]]={b,n:nd[1],req:nd[2],max:nd[3],fx:nd[4],d:nd[5]};
var talPts=p=>Math.max(0,p.lvl-9)+Math.floor(Object.keys(p.shards||{}).length/3);
var talSpent=(p,b)=>Object.keys(p.tal||{}).filter(id=>!b||TALN[id].b===b).reduce((a,id)=>a+p.tal[id],0);
function talPv(p,pv){const T=p.tal||{};for(const id in T){const N=TALN[id];if(!N)continue;for(const k in N.fx){const v=N.fx[k]*T[id];if(k==='elall'){pv.el=pv.el||{};for(const e of ['fire','ice','thun','earth','wind','holy','dark'])pv.el[e]=(pv.el[e]||0)+v}else pv[k]=(pv[k]||0)+v}}}
function talHTML(){const p=G.p,T=p.tal||(p.tal={}),free=talPts(p)-talSpent(p);let h='<p class="mt">Sv 10\'dan itibaren her seviye <b>1 ağaç puanı</b> verir. Bir dalda harcadığın puan sonraki kademeleri açar. Boş puan: <b class="gold">'+free+'</b> <button class="btn sm ghost" data-act="talreset"'+(talSpent(p)?'':' disabled')+'>Sıfırla ('+fmtN(talResetCost())+' altın)</button></p><div class="talg">';
 for(const b in TAL){const B=TAL[b],sp=talSpent(p,b);h+='<div class="talb" style="--tc:'+B.c+'"><h4>'+B.n+' <small>'+sp+'</small></h4>';let lastReq=-1;
  for(const nd of B.nodes){const [id,n,req,max]=nd,r=T[id]||0,lock=sp<req,can=!lock&&r<max&&free>0;if(req!==lastReq){if(lastReq>=0)h+='</div>';h+='<div class="talrow"><span class="talreq">'+req+'</span>';lastReq=req}
   h+='<button class="taln'+(r?' on':'')+(lock?' lock':'')+(r>=max?' max':'')+'" data-act="tal:'+id+'"'+(can?'':' disabled')+' title="'+esc(nd[5])+'"><b>'+n+'</b><small>'+nd[5]+'</small><i>'+r+'/'+max+'</i></button>'}
  h+='</div></div>'}
 return h+'</div>'}
const talResetCost=()=>Math.round(100+G.p.lvl*G.p.lvl*4);
function talAct(k,v){const p=G.p;p.tal=p.tal||{};if(k==='tal'){const N=TALN[v];if(!N)return;const free=talPts(p)-talSpent(p),r=p.tal[v]||0;if(free<=0||r>=N.max||talSpent(p,N.b)<N.req)return;p.tal[v]=r+1;blip(620)}
 else if(k==='talreset'){const c=talResetCost();if(p.gold<c){toast('Yeterli altının yok');return}p.gold-=c;p.tal={};toast('Ağaç sıfırlandı')}
 recalc(p);refreshUI();saveGame()}

/* ---------- 5) ELEMENT TEPKİLERİ ---------- */
const REAC={elec:{n:'ELEKTRİK ÇARPMASI',c:'#ffe24a'},freeze:{n:'DONMA',c:'#9ad8ff'},steam:{n:'BUHAR',c:'#e0e8ff'},firestorm:{n:'ALEV FIRTINASI',c:'#ff7a3a'},shatter:{n:'PARAMPARÇA',c:'#c8f0ff'},toxic:{n:'ZEHİRLİ PATLAMA',c:'#8aff6a'}};
function reactMul(t,el){if(!t.st)return[1,null];
 if(t.st.wet&&el==='thun')return[1.8,'elec'];if(t.st.wet&&el==='ice'){delete t.st.wet;return[1.2,'freeze']}if(t.st.wet&&el==='fire'){delete t.st.wet;return[.85,'steam']}
 if(t.st.burn&&el==='wind')return[1.5,'firestorm'];if(t.st.freeze&&(el==='phys'||el==='earth')){delete t.st.freeze;return[2,'shatter']}if(t.st.poison&&el==='fire'){delete t.st.poison;return[1.4,'toxic']}return[1,null]}
async function reactAfter(u,t,r,reac){const bt=G.bt,R=REAC[reac];if(!R)return;popup(t,R.n+'!',R.c,24);shake(6);p_reacN();
 const others=(t.side==='e'?bt.foes:bt.heroes).filter(o=>o.alive&&o!==t);
 if(reac==='elec'){for(const o of others)if(o.st.wet){fxAt(o,'thun',1);await dealRaw(o,Math.max(1,Math.round(r.d*.4)),'#ffe24a','Elektrik')}}
 else if(reac==='freeze'){if(t.alive)t.st.freeze=Math.max(t.st.freeze||0,1)}
 else if(reac==='steam'){if(t.alive)t.st.blind=Math.max(t.st.blind||0,2)}
 else if(reac==='firestorm'){for(const o of others){o.st.burn=Math.max(o.st.burn||0,3);popup(o,'Yanma','#ff7a3a',14)}}
 else if(reac==='toxic'){for(const o of others){o.st.poison=Math.max(o.st.poison||0,3);popup(o,'Zehir','#8aff6a',14)}}}
function p_reacN(){const p=G.p;if(p)p.reacN=(p.reacN||0)+1}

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
if(!ST.wet)ST.wet={n:'Islak',c:'#5aa0ff',d:4};

/* ---------- 6) GÜNLÜK GÖREVLER ---------- */
const DAILYP=[['kill','Yaratık avı: 30 yaratık yen',30],['elite','Elit avcısı: 3 elit yen',3],['gather','Toplayıcı: 10 kez toplama yap',10],['craft','Zanaatkâr: 3 şey üret',3],['puz','Bilge: 1 Kadim Mühür çöz',1],['rift','Kapı yolcusu: zindan/kulede 3 kat temizle',3],['inv','Savunucu: 1 istilayı püskürt',1],['reac','Element ustası: 10 element tepkisi',10],['night','Gece avcısı: gece 8 yaratık yen',8]];
const todayKey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function dailyEnsure(){const p=G.p;if(!p)return;if(p.daily&&p.daily.day===todayKey())return;const pool=DAILYP.slice().sort(()=>Math.random()-.5).filter(d=>d[0]!=='inv'||p.lvl>=5).slice(0,3);p.daily={day:todayKey(),list:pool.map(d=>({k:d[0],t:d[1],n:d[2],prog:0,done:0})),all:0}}
function dailyAdd(k,n){const p=G.p;if(!p)return;dailyEnsure();for(const d of p.daily.list)if(d.k===k&&!d.done){d.prog=Math.min(d.n,d.prog+n);if(d.prog>=d.n){d.done=1;const g=Math.round(80+p.lvl*p.lvl*1.5);p.gold+=g;addMat('Şeref Nişanı',2);toast('Günlük görev tamam: '+d.t+' (+'+fmtN(g)+' altın, +2 Şeref Nişanı)',true);sfx('fanfare-short',.5)}}
 if(!p.daily.all&&p.daily.list.every(d=>d.done)){p.daily.all=1;gGrant(2,'tüm günlük görevler');banner('Günlük görevler tamam!','+2 Yıldız Kristali');p.dailyN=(p.dailyN||0)+1}}
function dailyHTML(){const p=G.p;dailyEnsure();return '<div class="daily"><h5>Günlük Görevler <small class="mt">(her gün yenilenir · hepsine +2 Yıldız Kristali)</small></h5>'+p.daily.list.map(d=>'<div class="dq'+(d.done?' ok':'')+'"><b>'+(d.done?'✔ ':'')+d.t+'</b><span>'+d.prog+' / '+d.n+'</span><i style="width:'+Math.round(d.prog/d.n*100)+'%"></i></div>').join('')+'</div>'}
for(const c in SK)SK[c].length=0;for(const id in SKX){const s=SKX[id];(SK[s.cls]=SK[s.cls]||[]).push(s)}for(const c in SK)SK[c].sort((a,b)=>a.lv-b.lv);
{const _sw=spawnWorld;spawnWorld=function(){const r=_sw.apply(this,arguments);spawnNodes();G.inv=null;G.gather=null;if(isNight())nightSpawn();return r}}
function hudClock(){const el=$('clock');if(!el||!G.p)return;const w=WX[(G.wx||{}).k]||WX.clear,s=(isNight()?'☾ ':'☀ ')+clockStr()+' · '+w.ic+' '+w.n;if(el._s!==s){el._s=s;el.textContent=s;el.dataset.tipT=wxFxTxt()}}
