/* Eldoria core gameplay extensions.
   The sections below are classic global scripts concatenated in their original
   order. Keep their order and do not add a top-level strict directive. */

/* =======================================================================
   MODULE: js/features/combat/reactions-daily-and-hud.js
   (class-rework temizliğinde yanlışlıkla silinen çekirdek parçalar: element tepkileri,
   günlük görevler, HUD saati, NPC paneli açma)
   ======================================================================= */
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
if(!ST.wet)ST.wet={n:'Islak',c:'#5aa0ff',d:4};

/* ---------- 6) GÜNLÜK GÖREVLER ---------- */
const DAILYP=[['kill','Yaratık avı: 30 yaratık yen',30],['elite','Elit avcısı: 3 elit yen',3],['gather','Toplayıcı: 10 kez toplama yap',10],['craft','Zanaatkâr: 3 şey üret',3],['puz','Bilge: 1 Kadim Mühür çöz',1],['rift','Kapı yolcusu: zindan/kulede 3 kat temizle',3],['inv','Savunucu: 1 istilayı püskürt',1],['reac','Element ustası: 10 element tepkisi',10],['night','Gece avcısı: gece 8 yaratık yen',8]];
const todayKey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function dailyEnsure(){const p=G.p;if(!p)return;if(p.daily&&p.daily.day===todayKey())return;const pool=DAILYP.slice().sort(()=>Math.random()-.5).filter(d=>d[0]!=='inv'||p.lvl>=5).slice(0,3);p.daily={day:todayKey(),list:pool.map(d=>({k:d[0],t:d[1],n:d[2],prog:0,done:0})),all:0}}
function dailyAdd(k,n){const p=G.p;if(!p)return;dailyEnsure();for(const d of p.daily.list)if(d.k===k&&!d.done){d.prog=Math.min(d.n,d.prog+n);if(d.prog>=d.n){d.done=1;const g=Math.round(80+p.lvl*p.lvl*1.5);p.gold+=g;addMat('Şeref Nişanı',2);toast('Günlük görev tamam: '+d.t+' (+'+fmtN(g)+' altın, +2 Şeref Nişanı)',true);sfx('fanfare-short',.5)}}
 if(!p.daily.all&&p.daily.list.every(d=>d.done)){p.daily.all=1;gGrant(2,'tüm günlük görevler');banner('Günlük görevler tamam!','+2 Yıldız Kristali');p.dailyN=(p.dailyN||0)+1}}
function dailyHTML(){const p=G.p;dailyEnsure();return '<div class="daily"><h5>Günlük Görevler <small class="mt">(her gün yenilenir · hepsine +2 Yıldız Kristali)</small></h5>'+p.daily.list.map(d=>'<div class="dq'+(d.done?' ok':'')+'"><b>'+(d.done?'✔ ':'')+d.t+'</b><span>'+d.prog+' / '+d.n+'</span><i style="width:'+Math.round(d.prog/d.n*100)+'%"></i></div>').join('')+'</div>'}
{const _sw=spawnWorld;spawnWorld=function(){const r=_sw.apply(this,arguments);spawnNodes();G.inv=null;G.gather=null;if(isNight())nightSpawn();return r}}
function hudClock(){const el=$('clock');if(!el||!G.p)return;const w=WX[(G.wx||{}).k]||WX.clear,s=(isNight()?'☾ ':'☀ ')+clockStr()+' · '+w.ic+' '+w.n;if(el._s!==s){el._s=s;el.textContent=s;el.dataset.tipT=wxFxTxt()}}
function openNpc(n){if(!n)return;if(n.role==='shop'&&n.id&&G.shopEvt){genShop();G.shopEvt=false}G.openNpc=n;closeAll(true);G.openNpc=n;$('pNpc').classList.add('open');renderNpc();blip(500)}


/* =======================================================================
   MODULE: js/features/combat/legendary-effects-and-gems.js
   ======================================================================= */
/* ==== Eldoria 4.2: efsanevi etkiler, mücevherler, düşman mekanikleri, zindan & kule ==== */

/* ---------- 1) EFSANEVİ ETKİLER ---------- */
const LEGFX={
 echo:{n:'Yankı',d:v=>'Yeteneklerin %'+Math.round(v*100)+' ihtimalle bedavaya bir kez daha tetiklenir.',v:.2},
 twin:{n:'İkiz Fırtına',d:v=>'Alan hasarı yetenekleri ikinci kez %'+Math.round(v*100)+' güçle vurur.',v:.5},
 chain:{n:'Zincir Şimşek',d:v=>'Kritik vuruşlar başka bir düşmana %'+Math.round(v*100)+' şimşek hasarı sıçratır.',v:.6},
 spread:{n:'Yayılan Alev',d:()=>'Yanan bir düşman ölünce yanma tüm düşmanlara yayılır. Saldırıların %25 ihtimalle yakar.',v:.25},
 vamp:{n:'Kan Emici',d:v=>'Verdiğin tüm hasarın %'+Math.round(v*100)+'\'i can olarak döner.',v:.06},
 first:{n:'İlk Darbe',d:v=>'Savaştaki ilk hamlen +%'+Math.round(v*100)+' hasar verir.',v:1.2},
 exec:{n:'Cellat',d:v=>'Canı %25\'in altındaki düşmanlara +%'+Math.round(v*100)+' hasar.',v:.6},
 mana:{n:'Mana Akışı',d:v=>'Yetenekler %'+Math.round(v*100)+' daha az kaynak harcar.',v:.25},
 phoenix:{n:'Anka Tüyü',d:()=>'Savaş başına bir kez ölümcül darbeden %35 canla kalkarsın.',v:1},
 storm:{n:'Fırtına Çağrısı',d:v=>'Her turunun başında %'+Math.round(v*100)+' ihtimalle rastgele düşmana şimşek düşer.',v:.3},
 frost:{n:'Buz Kalbi',d:v=>'Sana vuran düşman %'+Math.round(v*100)+' ihtimalle donar.',v:.2},
 guard:{n:'Koruyucu Ruh',d:v=>'Tüm takımın %'+Math.round(v*100)+' daha az hasar alır.',v:.15},
 rage:{n:'Öfkeli Kan',d:()=>'Eksik canının her %2\'si için +%1 hasar.',v:1},
 focus2:{n:'Sonsuz Odak',d:v=>'Odak %'+Math.round(v*100)+' ihtimalle harcanmaz.',v:.35},
 giant:{n:'Dev Avcısı',d:v=>'Boss ve saha bosslarına +%'+Math.round(v*100)+' hasar.',v:.35},
 poison:{n:'Zehir Ustası',d:v=>'Saldırıların %'+Math.round(v*100)+' ihtimalle zehirler.',v:.35}
};
const LEGK=Object.keys(LEGFX);
function legVal(it){const L=LEGFX[it.uq];return L?L.v*(it.rar>=5?1.5:1):0}
function legLine(it){const L=LEGFX[it.uq];if(!L)return '';return '<div class="tleg"><b>✦ '+L.n+'</b> — '+L.d(legVal(it))+'</div>'}

/* ---------- 2) MÜCEVHERLER ---------- */
const GEMT={yakut:{n:'Yakut',c:'#ff4a5a',k:'atk',b:2.2},ametist:{n:'Ametist',c:'#b070ff',k:'def',b:2.2},topaz:{n:'Topaz',c:'#ffc24a',k:'hp',b:14},safir:{n:'Safir',c:'#4a8aff',k:'mp',b:8},zumrut:{n:'Zümrüt',c:'#3ad070',k:'crit',b:.9,flat:1},elmas:{n:'Elmas',c:'#e8f4ff',k:'critd',b:4,flat:1},opal:{n:'Opal',c:'#ff9ae0',k:'spd',b:.7,flat:1}};
const GEMQ=['','Kırık','Pürüzsüz','Kusursuz','Kraliyet'];
const gemName=(t,q)=>GEMQ[q]+' '+GEMT[t].n;
function gemParse(name){for(const t in GEMT)for(let q=1;q<=4;q++)if(gemName(t,q)===name)return[t,q];return null}
function gemVal(t,q,ilvl){const G2=GEMT[t];return G2.flat?+(G2.b*q*(q>2?1.25:1)).toFixed(1):Math.round(G2.b*q*(q>2?1.25:1)*(1+ilvl/12))}
const maxSock=it=>it.rar>=5?3:it.rar>=4?2:it.rar>=2?1:it.rar>=1?1:0;
function gemDropTier(L){return L>=70?(Math.random()<.4?3:2):L>=40?(Math.random()<.35?2:1)+(Math.random()<.1?1:0):L>=15?(Math.random()<.2?2:1):1}
function dropGem(L,why){const t=pick(Object.keys(GEMT)),q=Math.min(4,gemDropTier(L)),n=gemName(t,q);addMat(n,1);feed('<span style="color:'+GEMT[t].c+'">◆ '+n+'</span>'+(why?' · '+why:''));return n}

/* genItem / itemStats / tooltip / recalc kancaları */
{const _g=genItem;genItem=function(ilvl,rar,slot,cls,opt){const it=_g(ilvl,rar,slot,cls,opt);
  if(it.rar>=4&&!it.uq)it.uq=pick(LEGK);
  const ms=maxSock(it);it.sock=it.rar>=5?ms:it.rar>=4?Math.max(1,ms-(Math.random()<.5?1:0)):it.rar>=2?(Math.random()<.45?1:0):0;it.gems=[];return it}}
{const _s=itemStats;itemStats=function(it){const o=_s(it);if(it.gems&&it.gems.length&&!broken(it))for(const g of it.gems){if(!g)continue;const k=GEMT[g[0]].k;o[k]=+((o[k]||0)+gemVal(g[0],g[1],it.ilvl)).toFixed(1)}return o}}
{const _t=itemTipHTML;itemTipHTML=function(it){let h=_t(it);let ex=legLine(it);
  if(it.sock){ex+='<div class="tsock">';for(let i=0;i<it.sock;i++){const g=it.gems&&it.gems[i];ex+=g?'<span style="color:'+GEMT[g[0]].c+'">◆ '+gemName(g[0],g[1])+' (+'+gemVal(g[0],g[1],it.ilvl)+(GEMT[g[0]].flat?'%':'')+' '+STN[GEMT[g[0]].k]+')</span>':'<span class="mt">◇ Boş yuva</span>'}ex+='</div>'}
  return ex?h.replace('<div class="mt tval">',ex+'<div class="mt tval">'):h}}
{const _r=recalc;recalc=function(p){_r(p);const L={};for(const s of SLOTS){const it=p.eq[s];if(it&&it.uq&&!broken(it))L[it.uq]=(L[it.uq]||0)+legVal(it)}p.lfx=L}}
function legUpgradeOld(p){const all=SLOTS.map(s=>p.eq[s]).filter(Boolean).concat(p.bag);for(const it of all){if(it.rar>=4&&!it.uq)it.uq=pick(LEGK);if(it.sock==null){it.sock=it.rar>=4?maxSock(it):it.rar>=2&&Math.random()<.4?1:0;it.gems=[]}}}

/* Demirci: mücevher sekmesi */
const GEMPREF=['yakut','zumrut','elmas','opal','topaz','ametist','safir'];
// takılı mücevherlerin yerleri: {isim:[[eşya,yuva],...]}
function gemSlots(){const p=G.p,o={};SLOTS.forEach(s=>{const it=p.eq[s];if(it&&it.gems)it.gems.forEach((g,i)=>{if(g){const n=gemName(g[0],g[1]);(o[n]=o[n]||[]).push([it,i])}})});return o}
function gemHTML(){const p=G.p,sel=G.gemSel,EQ=gemSlots();let h='<p class="mt">Eşyalardaki <b>◇ yuvalara</b> mücevher tak. Aynı türden <b>3 mücevheri</b> bir üst kaliteye birleştir.</p>';
 const names=[...new Set(Object.keys(p.mats).filter(k=>gemParse(k)&&p.mats[k]>0).concat(Object.keys(EQ)))].sort((x,y)=>{const a=gemParse(x),b=gemParse(y);return GEMPREF.indexOf(a[0])-GEMPREF.indexOf(b[0])||b[1]-a[1]});
 const empty=SLOTS.map(s=>p.eq[s]).filter(Boolean).reduce((n,it)=>{for(let i=0;i<(it.sock||0);i++)if(!(it.gems&&it.gems[i]))n++;return n},0),bagN=Object.keys(p.mats).filter(k=>gemParse(k)&&p.mats[k]>0).reduce((n,k)=>n+p.mats[k],0);
 const canMerge=names.some(k=>{const g=gemParse(k);return g[1]<4&&(p.mats[k]||0)+(EQ[k]||[]).length>=3});
 h+='<div class="gemtools"><button class="btn sm gold" data-act="gemall"'+(empty&&bagN?'':' disabled')+'>◆ Tümünü Tak'+(empty?' ('+empty+' boş yuva)':'')+'</button><button class="btn sm" data-act="gemmergeall"'+(canMerge?'':' disabled')+'>⬆ Tümünü Birleştir</button><button class="btn sm ghost" data-act="gemoutall"'+(Object.keys(EQ).length?'':' disabled')+'>◇ Tümünü Çıkar</button></div>';
 h+='<h5>Mücevherlerin</h5><div class="gemlist">'+(names.length?names.map(k=>{const [t,q]=gemParse(k),n=p.mats[k]||0,e=(EQ[k]||[]).length,tot=n+e;
  return '<div class="gemrow"><span style="color:'+GEMT[t].c+'">◆ '+k+'</span> <b>×'+tot+'</b> <small class="mt">'+(e?'('+n+' çantada · '+e+' takılı) ':'')+'+'+gemVal(t,q,p.lvl)+(GEMT[t].flat?'%':'')+' '+STN[GEMT[t].k]+'</small>'+
  (sel&&n>0?'<button class="btn sm gold" data-act="gemput:'+k+'">Tak</button>':'')+(q<4&&tot>=3?'<button class="btn sm" data-act="gemmerge:'+k+'"'+(p.gold<gemMergeCost(q)?' disabled':'')+'>Birleştir ('+fmtN(gemMergeCost(q))+')</button>':(q<4?'<small class="mt gneed">'+tot+'/3</small>':''))+'</div>'}).join(''):'<p class="mt">Henüz mücevherin yok. Elitler, nadirler, bosslar, bulmacalar ve zindanlar düşürür.</p>')+'</div>';
 h+='<h5>Kuşanılan Eşyalar</h5><div class="shoplist">';
 SLOTS.map(s=>p.eq[s]).filter(Boolean).forEach(it=>{const ms=maxSock(it);h+='<div class="shoprow">'+itemCell(it,'x')+'<div class="sn"><b style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</b><div class="socks">';
  for(let i=0;i<(it.sock||0);i++){const g=it.gems&&it.gems[i],on=sel&&sel.id===it.id&&sel.i===i;h+=g?'<button class="sock full" style="--gc:'+GEMT[g[0]].c+'" data-act="gemout:'+it.id+':'+i+'" title="'+gemName(g[0],g[1])+' · çıkar">◆</button>':'<button class="sock'+(on?' on':'')+'" data-act="gemsel:'+it.id+':'+i+'" title="Mücevher tak">◇</button>'}
  if(!(it.sock||0))h+='<small class="mt">yuva yok</small>';
  h+='</div></div>'+((it.sock||0)<ms?'<button class="btn sm" data-act="sockadd:'+it.id+'"'+(p.gold<sockCost(it)||(p.mats['Güçlendirme Taşı']||0)<3?' disabled':'')+'>Yuva Aç<br><small>'+fmtN(sockCost(it))+' · 3 taş</small></button>':'')+'</div>'});
 return h+'</div>'+(sel?'<p class="ok">Seçili yuvaya takmak için yukarıdan bir mücevher seç.</p>':'')}
// birleştirme: önce çanta, eksik kalırsa takılı olanlardan; yeni mücevher boşalan ilk yuvaya geri takılır
function gemMergeOne(k,quiet){const p=G.p,g=gemParse(k);if(!g||g[1]>=4)return false;const EQ=gemSlots()[k]||[],n=p.mats[k]||0;if(n+EQ.length<3)return false;const c=gemMergeCost(g[1]);if(p.gold<c){if(!quiet)toast('Yeterli altının yok');return false}
 p.gold-=c;const fromBag=Math.min(3,n);p.mats[k]=n-fromBag;let spot=null;for(let i=0;i<3-fromBag;i++){const [it,si]=EQ[i];it.gems[si]=null;if(!spot)spot=[it,si]}
 const ng=[g[0],g[1]+1],nn=gemName(ng[0],ng[1]);if(spot){spot[0].gems[spot[1]]=ng}else addMat(nn,1);
 if(!quiet){sfx('mace');toast('Birleştirildi: '+nn+(spot?' (yuvaya geri takıldı: '+spot[0].name+')':''),true)}return nn}
function gemAutoFill(){const p=G.p;let n=0;const pool=()=>Object.keys(p.mats).filter(k=>gemParse(k)&&p.mats[k]>0).sort((x,y)=>{const a=gemParse(x),b=gemParse(y);return b[1]-a[1]||GEMPREF.indexOf(a[0])-GEMPREF.indexOf(b[0])});
 for(const s of SLOTS){const it=p.eq[s];if(!it)continue;for(let i=0;i<(it.sock||0);i++){if(it.gems&&it.gems[i])continue;
  // aynı eşyada aynı türü tekrar etmemeye çalış, mümkünse farklı statlar
  const have=new Set((it.gems||[]).filter(Boolean).map(g=>g[0]));const P=pool();const k=P.find(x=>!have.has(gemParse(x)[0]))||P[0];if(!k)return n;it.gems=it.gems||[];it.gems[i]=gemParse(k);p.mats[k]--;n++}}return n}
const gemMergeCost=q=>[0,60,400,2500][q];
const gemOutCost=it=>0;
// eşyadaki mücevherleri çantaya geri koyar; isim listesini döndürür
function stripGems(it){const out=[];if(!it||!it.gems)return out;it.gems.forEach((g,i)=>{if(g){const n=gemName(g[0],g[1]);addMat(n,1);out.push(n);it.gems[i]=null}});return out}
function gemNote(list){if(list.length)toast('◆ '+list.length+' mücevher çantana geri döndü',true)}
const sockCost=it=>Math.round((200+it.ilvl*60)*((it.sock||0)+1));
function gemAct(k,v,v2){const p=G.p;
 if(k==='gemsel'){G.gemSel={id:v,i:+v2}}
 else if(k==='gemput'){const s=G.gemSel,it=s&&findItem(s.id),g=gemParse(v);if(!it||!g||!(p.mats[v]>0))return;it.gems=it.gems||[];it.gems[s.i]=g;p.mats[v]--;G.gemSel=null;sfx('magic-holy-1',.5);toast('◆ '+v+' takıldı: '+it.name)}
 else if(k==='gemout'){const it=findItem(v),i=+v2,g=it&&it.gems&&it.gems[i];if(!g)return;it.gems[i]=null;addMat(gemName(g[0],g[1]),1);toast('Mücevher çıkarıldı')}
 else if(k==='gemmerge'){gemMergeOne(v)}
 else if(k==='gemoutall'){const l=[];SLOTS.forEach(sl=>{if(p.eq[sl])l.push(...stripGems(p.eq[sl]))});G.gemSel=null;if(l.length){sfx('magic-holy-1',.4);gemNote(l)}else toast('Takılı mücevher yok')}
 else if(k==='gemall'){const n=gemAutoFill();if(n){sfx('magic-holy-1',.5);toast('◆ '+n+' mücevher takıldı',true)}else toast('Takılacak uygun mücevher ya da boş yuva yok');G.gemSel=null}
 else if(k==='gemmergeall'){let n=0,last='',guard=0;for(;guard<200;guard++){const ks=[...new Set(Object.keys(p.mats).filter(x=>gemParse(x)&&p.mats[x]>0).concat(Object.keys(gemSlots())))].sort((x,y)=>gemParse(x)[1]-gemParse(y)[1]);let did=false;for(const x of ks){const r=gemMergeOne(x,true);if(r){n++;last=r;did=true;break}}if(!did)break}if(n){sfx('mace');toast(n+' birleştirme yapıldı · son: '+last,true)}else toast('Birleştirilecek mücevher yok (ya da altın yetmiyor)')}
 else if(k==='sockadd'){const it=findItem(v);if(!it||(it.sock||0)>=maxSock(it))return;const c=sockCost(it);if(p.gold<c||(p.mats['Güçlendirme Taşı']||0)<3)return;p.gold-=c;p.mats['Güçlendirme Taşı']-=3;it.sock=(it.sock||0)+1;it.gems=it.gems||[];sfx('mace');toast('Yeni yuva açıldı: '+it.name)}
 recalc(p);refreshUI();saveGame()}

/* ---------- 3) DÜŞMAN MEKANİKLERİ ---------- */
const MECH={
 shield:{n:'Kalkanlı',ic:'🛡',c:'#8ac8ff',d:'Canının %35\'i kadar kalkanla başlar. Kalkan kırılınca 1 tur sersemler.'},
 summoner:{n:'Çağırıcı',ic:'☄',c:'#c890ff',d:'Her 3 turda bir yardımcı çağırır. Önce onu öldür!'},
 healer:{n:'Şifacı',ic:'✚',c:'#7be07b',d:'Her 2 turda en yaralı dostunu %25 iyileştirir.'},
 reflect:{n:'Yansıtıcı',ic:'◈',c:'#ffe08a',d:'Büyü (fiziksel olmayan) hasarın %30\'unu saldırana yansıtır.'},
 enrage:{n:'Öfkelenen',ic:'♨',c:'#ff6a4a',d:'Canı %40\'ın altına inince öfkelenir: +%50 saldırı, daha hızlı.'},
 charger:{n:'Güç Toplayan',ic:'⚡',c:'#ffb040',d:'Her 4 turda bir güç toplar, sonraki turda tüm takıma ağır vurur. Uyarı gelince savunmaya geç!'}
};
const MECHK=Object.keys(MECH);
(function assignMechs(){let sd=1234;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
 ZONES.forEach((Z,zi)=>{const ms=Z.mons.slice();const n=zi===0?1:zi<4?2:3;const pool=zi<2?['shield','charger','enrage']:MECHK;
  ms.sort(()=>R()-.5).slice(0,n).forEach((k,i)=>{EN[k].mech=[pool[Math.floor(R()*pool.length)]]});
  for(const k of (Z.rare||[]))EN[k].mech=[MECHK[Math.floor(R()*MECHK.length)]];
  for(const f of (Z.fbs||[])){const a=MECHK[Math.floor(R()*MECHK.length)];let b=MECHK[Math.floor(R()*MECHK.length)];if(b===a)b='charger';EN[f.key].mech=[a,b].filter((x,i,A)=>A.indexOf(x)===i)}
  if(EN[Z.boss])EN[Z.boss].mech=['charger']})})();
function mechInit(f){const m=(f.d.mech||[]).slice();if(f.elite&&!f.added&&Math.random()<.4){const x=pick(MECHK);if(!m.includes(x))m.push(x)}if(G.rift&&G.rift.mods.includes('shieldall')&&!m.includes('shield'))m.push('shield');
 f.mech=m;f.turnN=0;if(m.includes('shield')){f.shdMax=f.shd=Math.round(f.maxHp*.35)}}
const hasM=(f,k)=>f.mech&&f.mech.includes(k);
const mechTag=f=>(f.mech||[]).map(k=>MECH[k].ic).join('');
/* düşmanın tur başı mekaniği; true dönerse tur harcanmıştır */
async function mechTurn(u){const bt=G.bt;u.turnN=(u.turnN||0)+1;
 if(hasM(u,'healer')&&u.turnN%2===0){const hurt=bt.foes.filter(f=>f.alive&&f.hp<f.maxHp*.7).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];if(hurt){setMsg(u.name+': Şifa Işığı → '+hurt.name,2);u.atkA={t0:G.t};fxAt(hurt,'heal',1.2);await healUnit(hurt,hurt.maxHp*.25);u.atkA=null;return true}}
 if(hasM(u,'summoner')&&u.turnN%3===0&&bt.foes.filter(f=>f.alive).length<5){const base=u.d.base||u.type;const pool=(G.Z.mons||[]).filter(k=>!EN[k].rare);const t=EN[base]&&!EN[base].boss&&!EN[base].fb?base:pick(pool);
  await doSpec(u,{n:'Çağrı',call:[t],cnt:1},'Çağrı');return true}
 if(hasM(u,'charger')&&!u.charging&&u.turnN%4===0){const sp={n:u.boss?'Kıyamet Darbesi':'Yıkım Darbesi',pow:u.boss?1.9:1.7,tgt:'all',charge:1,el:(u.d.a||[]).map(a=>a.el).find(e=>e&&e!=='phys')||'phys'};await doSpec(u,sp,sp.n);return true}
 return false}
/* hasar öncesi kalkan emilimi */
function mechAbsorb(t,d){if(!(t.shd>0))return d;const ab=Math.min(t.shd,d);t.shd-=ab;popup(t,'🛡 -'+fmtN(ab),'#8ac8ff',16);if(t.shd<=0){t.shd=0;t.st.stun=Math.max(t.st.stun||0,2);setMsg(t.name+': KALKAN KIRILDI! Sersemledi.',2);burst(unitX(t),unitY(t)-unitH(t)*.5,'#8ac8ff',26,260,.6,4);sfx('mace');shake(6)}return d-ab}
async function mechAfterHit(u,t,r,el){if(hasM(t,'reflect')&&el!=='phys'&&u.side==='p'&&u.alive&&r.d>0){const rd=Math.max(1,Math.round(r.d*.3));u.hp=Math.max(1,u.hp-rd);popup(u,'◈ -'+fmtN(rd),'#ffe08a',16)}}
async function mechPhases(){const bt=G.bt;for(const f of bt.foes){if(!f.alive)continue;const fr=f.hp/f.maxHp;
  if(hasM(f,'enrage')&&!f.enr&&fr<.4){f.enr=1;f.atkMul=(f.atkMul||1)*1.5;f.spd+=4;popup(f,'ÖFKELENDİ!','#ff6a4a',24);setMsg(f.name+' öfkelendi!',2);f.flash=.5;sfx('hiss-big');await wait(700)}
  if(f.boss&&!f.d.phase){if(!f.ph2&&fr<=.6){f.ph2=1;f.atkMul=(f.atkMul||1)*1.25;bt.banner={s:'FAZ 2',t:1.6,col:'#ff5a4a',sub:f.d.n};setMsg(f.d.n.split(',')[0]+' öfkeyle kükrüyor! Yardımcılar geliyor!',3);shake(10);sfx('hiss-big');fxAt(f,'black',2);await wait(900);
    const mm=(f.d.mm&&f.d.mm.length?f.d.mm:G.Z.mons).slice(0,2);await doSpec(f,{n:'Sürü Çağrısı',call:mm,cnt:G.zi<3?1:2},'Sürü Çağrısı')}
   if(!f.ph3&&fr<=.3){f.ph3=1;f.atkMul=(f.atkMul||1)*1.2;f.spd+=4;bt.banner={s:'SON FAZ',t:1.8,col:'#ff2020',sub:f.d.n};setMsg('Son direniş! Boss her 3 turda bir Kıyamet Darbesi hazırlıyor.',3);if(!f.mech.includes('charger'))f.mech.push('charger');f.turnN=3;shake(14);sfx('hiss-big');fxAt(f,'black',2.4);await wait(1000)}}
  if(f.d.fb&&!f.ph2&&fr<=.5){f.ph2=1;f.atkMul=(f.atkMul||1)*1.3;bt.banner={s:'ÖFKE',t:1.4,col:'#ff8a30',sub:f.d.n.split(',')[0]};shake(8);await wait(700)}}}

/* ---------- 4) ZİNDAN & SONSUZ KULE ---------- */
const RMODS={hp:{n:'Dayanıklı Düşmanlar',d:'Düşmanlar +%35 can'},atk:{n:'Vahşi Düşmanlar',d:'Düşmanlar +%25 saldırı'},spd:{n:'Çevik Düşmanlar',d:'Düşmanlar daha hızlı'},
 elite:{n:'Elit Akını',d:'Tüm düşmanlar elit'},shieldall:{n:'Kalkan Duvarı',d:'Tüm düşmanlar kalkanlı'},res:{n:'Element Kalkanı',d:'Düşmanlar rastgele bir elemente dirençli'},
 gold:{n:'Altın Damar',d:'Bu katta %60 fazla altın'},gems:{n:'Mücevher Damarı',d:'Bu katta mücevher düşme şansı yüksek'}};
const TOWER_LV=30;
const dgLv=()=>G.Z.lv[1]; // zindan: bölgenin en yüksek seviyesine ulaşınca açılır
const RIFT_XP={dg:.5,tw:.3},RIFT_GOLD={dg:.5,tw:.35};
function riftNpc(){return G.npcs.find(n=>n.role==='rift')||{n:'Kapı Bekçisi',role:'rift',hi:'Kapılar seni bekliyor.'}}
function riftBody(){return G.rift&&G.rift.res?G.rift.res:riftHTML()}
function riftHTML(){const p=G.p,zi=G.zi,Z=G.Z,cd=(p.dgCD&&p.dgCD[zi]||0)-Date.now(),tb=p.towerBest||0;
 let h='<div class="riftc"><div class="rcard dg"><h4>⚔ '+Z.name+' Zindanı</h4><p class="mt">5 kat. Her katta bölgenin en güçlü yaratıkları, son katta <b>Zindan Lordu</b>. Katlar arasında canın sadece %15 yenilenir. Tecrübe ve altın normal avlanmadan azdır; asıl ödül son kattaki <b>Zindan Lordu sandığı</b> (1 Nadir+ eşya)'+(p.dgClr&&p.dgClr[zi]?'':' + ilk temizlemede <b>Yıldız Kristali</b>')+'.</p>';
 h+='<p>Düşman seviyesi: <b>'+(Z.lv[1]+1)+'–'+(Z.lv[1]+3)+'</b></p>'+(p.lvl<dgLv()?'<button class="btn" disabled>Sv '+dgLv()+'\'te açılır</button>':cd>0?'<button class="btn" disabled>Yeniden açılma: '+Math.ceil(cd/60000)+' dk</button>':'<button class="btn gold" data-act="rift:dg">Zindana Gir</button>')+'</div>';
 h+='<div class="rcard tw"><h4>♜ Sonsuz Kule</h4><p class="mt">Sonu olmayan kule. Her kat daha zor ve rastgele <b>değiştiriciler</b> getirir. Her 5 katta bir Kule Muhafızı, her 10 katta bir Kule Lordu. Ölünce ya da çıkınca o ana kadarki ödüller senin. Tecrübe ve altın azdır; kule bir <b>meydan okuma</b>dır — rekorunu geçtikçe ödül alırsın. Katlar arasında can %10 yenilenir.</p><p>Rekorun: <b>'+tb+'. kat</b></p>'+
  (p.lvl<TOWER_LV?'<button class="btn" disabled>Sv '+TOWER_LV+'\'te açılır</button>':'<button class="btn gold" data-act="rift:tw">Kuleye Gir (1. kat)</button>'+(tb>=10?'<button class="btn" data-act="rift:tw:'+(Math.floor(tb/10)*10)+'">'+(Math.floor(tb/10)*10)+'. kattan başla</button>':''))+'</div></div>';
 return h}
function riftStart(kind,startF){const p=G.p;G.rift={kind,zi:G.zi,floor:(startF||0),max:kind==='dg'?5:9999,gold:0,items:[],mats:{},mods:[],kills:0};closeAll();riftNext()}
function riftMods(f){if(G.rift.kind==='dg')return f===5?['hp']:f>=3?[pick(['hp','atk','res'])]:[];const n=f<2?0:f<10?1:f<25?2:3,ks=Object.keys(RMODS),o=[];while(o.length<n){const k=pick(ks);if(!o.includes(k))o.push(k)}return o}
function riftNext(){const R=G.rift,p=G.p;R.floor++;R.mods=riftMods(R.floor);const f=R.floor,Z=G.Z;
 let lv,types,boss=null;
 if(R.kind==='dg'){lv=Z.lv[1]+2+Math.floor(f/2);types=Z.mons;if(f===5)boss=(Z.fbs&&Z.fbs.length?Z.fbs[Z.fbs.length-1].key:Z.mons[0])}
 else{lv=Math.max(TOWER_LV,p.lvl)+Math.floor(f*.8);const zz=ZONES[Math.min(ZONES.length-1,Math.floor((lv-1)/(99/ZONES.length)))];Z._tw=zz;types=zz.mons;if(f%10===0)boss=zz.boss;else if(f%5===0)boss=(zz.fbs&&zz.fbs.length?pick(zz.fbs).key:zz.mons[0])}
 const n=boss?2:Math.min(6,(R.kind==='dg'?3:2)+Math.floor(f/(R.kind==='dg'?2:6))+(Math.random()<.4?1:0));
 const grp=[];if(boss)grp.push({type:boss,lvl:lv+2,elite:false,rboss:1});
 for(let i=grp.length;i<n+(boss?0:0);i++)grp.push({type:pick(types),lvl:lv+ri(-1,1),elite:R.mods.includes('elite')||Math.random()<(R.kind==='dg'?.25:.15+f*.01)});
 if(boss)for(let i=0;i<2;i++)grp.push({type:pick(types),lvl:lv,elite:false});
 R.grp=grp;R.lv=lv;
 riftIntro()}
function riftIntro(){const R=G.rift;const t=R.kind==='dg'?G.Z.name+' Zindanı':'Sonsuz Kule';
 banner(t+' — '+R.floor+'. Kat',R.mods.length?R.mods.map(m=>RMODS[m].n).join(' · '):(R.grp[0].rboss?'Kat Bekçisi!':'Savaşa hazırlan'));
 setTimeout(()=>{if(!G.rift||G.scene!=='play')return;const g0=R.grp[0],e=makeMapEnemy(g0.type,G.p.x+80,G.p.y,g0.lvl,g0.elite);e.rift=1;e.custom=R.grp;e.duel=1;e.bg=R.kind==='dg'?'cave':'void';startBattle(e,'player')},G.testFast?10:1400)}
function riftApplyMods(foes){const R=G.rift;if(!R)return;const els=['fire','ice','thun','earth','wind','holy','dark'];const re=pick(els);
 for(const f of foes){if(R.mods.includes('hp')){f.maxHp=f.hp=Math.round(f.maxHp*1.35)}if(R.mods.includes('atk'))f.atk=Math.round(f.atk*1.25);if(R.mods.includes('spd'))f.spd+=6;if(R.mods.includes('res')){f.weak=f.weak.filter(x=>x!==re);if(!f.res.includes(re))f.res=f.res.concat(re)}
  if(R.kind==='tw'){const sc=1.15+R.floor*.045;f.maxHp=f.hp=Math.round(f.maxHp*sc);f.atk=Math.round(f.atk*(1.08+R.floor*.025));f.def=Math.round(f.def*(1+R.floor*.01))}
  else{f.maxHp=f.hp=Math.round(f.maxHp*1.25);f.atk=Math.round(f.atk*1.12)}}}
function riftReward(){const R=G.rift,p=G.p,f=R.floor,L=R.lv;dailyAdd('rift',1);let g=Math.round((15+L*5)*(1+f*.04)*(R.mods.includes('gold')?1.6:1));R.gold+=g;p.gold+=g;const out=['+'+fmtN(g)+' altın'];
 const gc=R.mods.includes('gems')?.8:R.kind==='dg'?.25:.12+f*.003;if(Math.random()<gc){const n=dropGem(L+f,'kat ödülü');R.mats[n]=(R.mats[n]||0)+1;out.push(n)}
 if(Math.random()<.25){addMat('Güçlendirme Taşı',1);out.push('Güçlendirme Taşı')}
 if(R.grp[0].rboss){const n=(R.kind==='dg'&&f===5)||(R.kind==='tw'&&f%10===0)?1:(Math.random()<.4?1:0);for(let i=0;i<n;i++){const it=genItem(L,rollW(R.kind==='dg'?[0,10,55,30,5,0]:f%10===0?[0,0,40,45,14,1]:[0,35,45,18,2,0]),undefined,p.cls,{anyCls:1});giveItem(it);R.items.push(it);out.push('<span style="color:'+RAR[it.rar].c+'">'+it.name+'</span>')}
  addMat('Güçlendirme Taşı',ri(1,2))}
 if(R.kind==='dg'&&f===5){p.dgClr=p.dgClr||{};if(!p.dgClr[R.zi]){p.dgClr[R.zi]=1;gGrant(1,'zindan ilk temizlik');out.push('Yıldız Kristali')}p.dgCD=p.dgCD||{};p.dgCD[R.zi]=Date.now()+45*60000;p.dgN=(p.dgN||0)+1}
 if(R.kind==='tw'&&f>(p.towerBest||0)){p.towerBest=f;if(f%10===0){gGrant(1,'kule rekoru '+f);out.push('Yıldız Kristali')}}
 return out}
function riftAfterWin(){const R=G.rift,p=G.p;const rw=riftReward();R.last=rw;
 const hr=R.kind==='tw'?.1:.15;p.hp=Math.round(Math.min(p.maxHp,p.hp+p.maxHp*hr));for(const id in p.allies){const a=p.allies[id],s=allyStats(id,p.lvl);a.hp=Math.round(Math.min(s.maxHp,Math.max(1,a.hp)+s.maxHp*hr))}
const done=R.floor>=R.max;R.res=(
  '<div class="riftres"><h4>'+R.floor+'. kat temizlendi!</h4><p>'+rw.join(' · ')+'</p><p class="mt">Toplam: '+fmtN(R.gold)+' altın · '+R.items.length+' eşya'+(Object.keys(R.mats).length?' · '+Object.keys(R.mats).length+' çeşit mücevher':'')+'</p><p>Can: '+p.hp+' / '+p.maxHp+'</p>'+
  (done?'<p class="ok"><b>Zindan tamamlandı!</b></p><button class="btn gold" data-act="rift:leave">Çık</button>':'<p class="mt">Sonraki kat: '+(R.floor+1)+'</p><button class="btn gold" data-act="rift:next">Devam Et</button> <button class="btn" data-act="rift:leave">Ödüllerle Çık</button>')+'</div>');
 if(done)G.rift.over=1;openNpc(riftNpc());saveGame()}
function riftEnd(died){const R=G.rift;if(!R)return;G.rift=null;toast((R.kind==='dg'?'Zindan':'Sonsuz Kule')+(died?' — yenildin. ':' — çıktın. ')+'Kazanç: '+fmtN(R.gold)+' altın, '+R.items.length+' eşya'+(R.kind==='tw'?' · ulaşılan kat '+R.floor:''),true);checkAch();saveGame()}
function riftAct(v,v2){if(v==='dg'){if(G.p.lvl<dgLv()||(G.p.dgCD&&G.p.dgCD[G.zi]>Date.now()))return;riftStart('dg')}else if(v==='tw'){if(G.p.lvl<TOWER_LV)return;riftStart('tw',v2?+v2-1:0)}else if(v==='next'){G.rift.res=null;closeAll();riftNext()}else if(v==='leave'){closeAll();riftEnd(false)}}

/* =======================================================================
   MODULE: js/features/world/time-weather-invasions-and-gathering.js
   ======================================================================= */
/* ==== Eldoria 4.3: gece/gündüz, hava, istilalar, toplama & zanaat, element tepkileri, günlük görevler ==== */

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

/* =======================================================================
   MODULE: js/features/skills/cooldowns-exploration-and-fishing.js
   ======================================================================= */
/* ==== Eldoria 4.4: yetenek derinliği (bekleme + uzmanlaşma), yetenek kitabı, keşif, balıkçılık, av ustalığı, binek ==== */

function skBaseCd(s){if(s.cd!=null)return s.cd;if(s.revive)return 4;if(s.healAll)return 5;if(s.call)return 3;
 if(s.buff&&!s.pow)return s.tgt==='allies'?4:3;if(s.heal&&!s.pow)return s.tgt==='allies'?2:1;if(s.scan)return 0;
 if(s.pow){const tot=s.pow*(s.hits||1)*(s.tgt==='all'?1.6:1);return tot>=3.4?4:tot>=2.5?3:tot>=1.8?2:tot>=1.3?1:0}return 0}
function cdLeft(u,s){return (u.cdl&&u.cdl[s.id])||0}
function cdTick(u){if(u.cdl)for(const k in u.cdl)if(u.cdl[k]>0)u.cdl[k]--}
function cdUse(u,s){if(s&&s.cd){u.cdl=u.cdl||{};u.cdl[s.id]=s.cd+1}}
const skType=s=>s.revive?'Diriltme':s.heal&&!s.pow?'Şifa':s.buff&&!s.pow?'Güçlendirme':s.call?'Çağırma':s.tgt==='all'?'Alan Hasarı':s.st&&s.st.some(x=>['stun','freeze','sleep'].includes(x[0]))?'Kontrol':'Tek Hedef';
const TGTN={one:'Tek hedef',all:'Tüm düşmanlar',self:'Kendisi',ally:'Tek dost',allies:'Tüm takım',dead:'Düşen dost'};
/* ---------- 3) KEŞİF: GÖKYÜZÜ KIRIKLARI & MANZARA NOKTALARI ---------- */
function exploreSpawn(){const W=G.W,zi=G.zi;G.vistas=[];if(!W)return;let sd=(zi+3)*48271;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const ok=(x,y,d)=>!blockedAt(x,y,16)&&Math.hypot(x-W.camp.x,y-W.camp.y)>W.camp.r+d;
 const regs=W.regions.filter(r=>r.type!=='camp').sort((a,b)=>R()-.5);for(const r of regs){if(G.vistas.length>=2)break;let x=r.x,y=r.y;for(let t=0;t<30&&!ok(x,y,700);t++){x=r.x+(R()-.5)*300;y=r.y+(R()-.5)*300}if(!ok(x,y,700)||G.vistas.some(v=>Math.hypot(v.x-x,v.y-y)<1200))continue;G.vistas.push({id:'vs'+zi+'_'+G.vistas.length,x,y,rn:r.name})}}
function exploreTick(){const p=G.p;if(!p||G.scene!=='play')return;p.vistas=p.vistas||{};
 for(const v of (G.vistas||[]))if(!p.vistas[v.id]&&Math.hypot(p.x-v.x,p.y-v.y)<60){p.vistas[v.id]=1;const xp=Math.round(need(p.lvl)*.08);addXp(xp);fogArea(v.x,v.y,14);banner('◈ Manzara: '+(v.rn||G.Z.name),'+'+fmtN(xp)+' TP · çevre haritada açıldı');sfx('fanfare-short',.5);checkAch();saveGame()}}
function fogArea(x,y,R){const fw=Math.ceil(WZ.w/FOGC),fh=Math.ceil(WZ.h/FOGC);let f=fogGet().split('');const cx=Math.floor(x/FOGC),cy=Math.floor(y/FOGC);for(let j=cy-R;j<=cy+R;j++)for(let i=cx-R;i<=cx+R;i++){if(i<0||j<0||i>=fw||j>=fh||(i-cx)**2+(j-cy)**2>R*R)continue;f[i+j*fw]='1'}G.p.fog[G.zi]=f.join('')}
function drawVista(c,v){const done=G.p.vistas&&G.p.vistas[v.id];drawProp(c,'statue_head',v.x,v.y,.9,done?.6:null);if(!done){c.save();c.font='bold 20px "Cinzel",serif';c.textAlign='center';c.fillStyle='#ffe08a';c.shadowColor='#ffe08a';c.shadowBlur=12;c.globalAlpha=.7+Math.sin(G.t*3)*.3;c.fillText('◈',v.x,v.y-70);c.restore()}}

/* ---------- 4) BALIKÇILIK ---------- */
const FISH=[['Gölet Sazanı',0,8],['Gümüş Alabalık',0,14],['Çamur Yayını',0,10],['Benekli Turna',1,30],['Mavi Levrek',1,26],['Ay Balığı',2,90],['Hayalet Somon',2,120],['Ejder Pulu Balık',3,400],['Kraliyet Mersini',3,520],['Altın Sazan',4,2500],['Kadim Leviathan Yavrusu',4,6000]];
function fishSpawn(){G.fspots=[];const W=G.W;if(!W||!W.ponds||!['water','ice','swamp'].includes(W.T.wat))return;for(const pd of W.ponds){if(G.fspots.length>=5)break;for(let t=0;t<40;t++){const a=Math.random()*TAU,x=pd.x+Math.cos(a)*(pd.r+30),y=pd.y+Math.sin(a)*(pd.r*.7+26);if(!blockedAt(x,y,14)){G.fspots.push({x,y,px:pd.x+Math.cos(a)*(pd.r*.6),py:pd.y+Math.sin(a)*(pd.r*.45),cd:0});break}}}}
function fishRoll(){const P=profGet('fish'),zt=Math.min(4,Math.floor(G.zi/5)),w=[60,30-P.lv*.2,8+P.lv*.25+zt*2,1.5+P.lv*.08+zt,.12+P.lv*.012];const r=rollW(w.map(x=>Math.max(0,x)));const L=FISH.filter(f=>f[1]===r);return pick(L)}
function fishStart(sp){if(sp.cd>0){toast('Burada balık kalmadı, biraz bekle');return}const f=fishRoll(),rar=f[1];G.fish={sp,f,pos:0,dir:1,spd:.55+rar*.18,zone:Math.max(.08,.26-rar*.04),zc:.3+Math.random()*.4,hits:0,need:2+rar,miss:0,t0:G.t};openPanel('pFish');fishRender();fishLoop()}
function fishLoop(){const F=G.fish;if(!F||!$('pFish').classList.contains('open')){G.fish=null;return}const dt=1/60;F.pos+=F.dir*F.spd*dt;if(F.pos>1){F.pos=1;F.dir=-1}if(F.pos<0){F.pos=0;F.dir=1}if(Math.random()<.01)F.dir*=-1;
 if(F.f[1]>=2&&Math.random()<.008)F.zc=Math.min(.9,Math.max(.1,F.zc+(Math.random()-.5)*.3));
 const nd=$('fneedle'),zn=$('fzone');if(nd)nd.style.left=(F.pos*100)+'%';if(zn){zn.style.left=((F.zc-F.zone/2)*100)+'%';zn.style.width=(F.zone*100)+'%'}requestAnimationFrame(fishLoop)}
function fishRender(){const F=G.fish,B=$('fishBody');if(!F||!B)return;B.innerHTML='<p class="mt">İbre <b style="color:#7be07b">yeşil alandayken</b> çek! '+F.need+' başarılı çekiş gerekiyor, 3 kaçırmada balık kaçar.</p><div class="fbar"><div id="fzone"></div><div id="fneedle"></div></div><div class="fstat">Çekiş: <b>'+F.hits+' / '+F.need+'</b> · Kaçırma: <b class="dn">'+F.miss+' / 3</b></div><button class="btn gold big" data-act="fishpull">ÇEK!</button>'}
function fishPull(){const F=G.fish;if(!F)return;const inZ=Math.abs(F.pos-F.zc)<=F.zone/2;if(inZ){F.hits++;blip(700);F.spd*=1.08;F.zc=.12+Math.random()*.76}else{F.miss++;sfx('miss-1',.5)}
 if(F.hits>=F.need){G.fish=null;closeAll();const f=F.f,p=G.p;addMat(f[0],1);profXp('fish',3+f[1]*4,'Balıkçılık');F.sp.cd=rnd(60,120);p.fishN=(p.fishN||0)+1;if(f[1]>=4){p.fishLeg=(p.fishLeg||0)+1;banner('🐟 '+f[0]+'!','EFSANEVİ BALIK!');sfx('fanfare-short')}toast('🐟 '+f[0]+' yakaladın! ('+['Sıradan','Kaliteli','Nadir','Destansı','Efsanevi'][f[1]]+')',true);dailyAdd('gather',1);checkAch();saveGame();return}
 if(F.miss>=3){G.fish=null;closeAll();F.sp.cd=20;toast('Balık kaçtı...');return}fishRender()}
const fishPrice=n=>{const f=FISH.find(x=>x[0]===n);return f?f[2]:0};
function drawFishSpot(c,s){if(s.cd>0)return;const t=G.t;c.save();c.strokeStyle='rgba(200,240,255,.7)';c.lineWidth=1.5;for(let i=0;i<3;i++){const k=((t*.6+i/3)%1);c.globalAlpha=1-k;c.beginPath();c.ellipse(s.px,s.py,6+k*22,3+k*10,0,0,TAU);c.stroke()}c.restore();
 if(Math.hypot(G.p.x-s.x,G.p.y-s.y)<260){c.save();c.font='bold 12px "Alegreya Sans",sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#000';c.strokeText('🎣 Balık Sürüsü',s.px,s.py-20);c.fillStyle='#bfe8ff';c.fillText('🎣 Balık Sürüsü',s.px,s.py-20);c.restore()}}

/* ---------- 5) AV USTALIĞI ---------- */
const MSTEP=[10,50,150];
const mStars=k=>{const b=G.p.bes[k];const n=b?b.k:0;return MSTEP.filter(x=>n>=x).length};
function mTotal(p){let s=0;for(const k in (p.bes||{})){const n=p.bes[k].k||0;s+=MSTEP.filter(x=>n>=x).length}return s}
const mBonus=p=>Math.min(.2,mTotal(p)*.0015);
{const _r=recalc;recalc=function(p){_r(p);const b=mBonus(p);if(b>0){p.atk=Math.round(p.atk*(1+b));p.goldB=(p.goldB||0)+b*150}}}

/* ---------- 6) BİNEKLER ---------- */
const MOUNTS=[['pony','Yük Midillisi',8,1500,.25,'#c8a070'],['horse','Savaş Atı',20,12000,.45,'#a05a30'],['wolf','Gölge Kurt',40,80000,.65,'#6a6a8a'],['griffon','Altın Grifon',60,400000,.85,'#ffd060']];
const mountSpd=p=>{if(p.noRide)return 0;const m=MOUNTS.find(x=>x[0]===p.mount);return m?m[4]:0};
function mountHTML(){const p=G.p;return '<h5>Binekler</h5><p class="mt">Binek haritada yürüme hızını artırır (savaşta etkisi yok).</p><div class="shoplist">'+MOUNTS.map(m=>{const own=(p.mounts||[]).includes(m[0]),act=p.mount===m[0];return '<div class="shoprow"><div class="sn"><b style="color:'+m[5]+'">🐎 '+m[1]+'</b><small class="mt">+%'+Math.round(m[4]*100)+' hız · Sv '+m[2]+'</small></div>'+(own?'<button class="btn sm'+(act?' gold':'')+'" data-act="mount:'+m[0]+'">'+(act?'Binildi':'Bin')+'</button>':'<button class="btn sm" data-act="mountbuy:'+m[0]+'"'+(p.lvl<m[2]||p.gold<m[3]?' disabled':'')+'>'+fmtN(m[3])+' altın</button>')+'</div>'}).join('')+'</div>'}
function mountAct(k,v){const p=G.p,m=MOUNTS.find(x=>x[0]===v);if(!m)return;p.mounts=p.mounts||[];if(k==='mountbuy'){if(p.lvl<m[2]||p.gold<m[3]||p.mounts.includes(v))return;p.gold-=m[3];p.mounts.push(v);p.mount=v;sfx('fanfare-short',.5);banner('🐎 '+m[1],'Yeni binek! +%'+Math.round(m[4]*100)+' hız')}else{p.mount=p.mount===v?null:v}checkAch();refreshUI();saveGame()}

{const _sw3=spawnWorld;spawnWorld=function(){const r=_sw3.apply(this,arguments);exploreSpawn();fishSpawn();return r}}
RCP.push(['f1','Balık Yahnisi','alch',3,{'Gölet Sazanı':2},20,p=>mapBuff('def',.12,1200,'Balık Yahnisi'),'20 dk: +%12 savunma'],['f2','Ay Balığı Çorbası','alch',12,{'Ay Balığı':1,'Gümüşyaprak':1},80,p=>mapBuff('xp',.25,1200,'Ay Balığı Çorbası'),'20 dk: +%25 TP'],['f3','Ejder Balığı Ziyafeti','alch',22,{'Ejder Pulu Balık':1,'Ejder Otu':1},300,p=>mapBuff('atk',.2,1500,'Ejder Ziyafeti'),'25 dk: +%20 saldırı']);

/* =======================================================================
   MODULE: js/features/world/gathering-animations.js
   ======================================================================= */
/* ==== Eldoria 4.5: meslek animasyonları, görünür binekler, balıkçılık görseli, zengin damarlar, altın patlaması ==== */

/* ---------- yardımcılar ---------- */
function drawIcoAt(c,key,x,y,sz,alpha){let r=WI[key],src='assets/w/icons.png',pix=true;if(!r){r=MAN.icons[key];src='assets/icons.png';pix=false}if(!r)return;const I=img(src);if(!I||!I.complete||!I.naturalWidth)return;
 const s=Math.min(sz/r[2],sz/r[3]);c.save();if(alpha!=null)c.globalAlpha*=alpha;c.imageSmoothingEnabled=!pix;c.drawImage(I,r[0],r[1],r[2],r[3],x-r[2]*s/2,y-r[3]*s/2,r[2]*s,r[3]*s);c.restore()}
const WEAPON_RX=/^(w_|m_|b_|sp_|sh_)/;
function bareChar(ch){if(!ch||!ch.L)return ch;if(ch._bare)return ch._bare;const L=Object.assign({},ch.L,{vis:(ch.L.vis||[]).filter(v=>v&&!WEAPON_RX.test(v))});return ch._bare=charSprite(L)}
function pt(x,y,vx,vy,life,col,sz,ng){G.parts.push({x,y,vx,vy,life,max:life,col,sz:sz||3,ng:ng?1:0})}
G.fly=G.fly||[];

/* ---------- altın patlaması (DOM) ---------- */
function goldBurst(g){const ui=$('ui');if(!ui)return;const d=document.createElement('div');d.className='goldfly';d.innerHTML='<b>+'+fmtN(g)+'</b><span>altın</span>';
 for(let i=0;i<14;i++){const c=document.createElement('i');const a=Math.random()*Math.PI*2,r=3+Math.random()*6;c.style.setProperty('--dx',(Math.cos(a)*r).toFixed(2)+'em');c.style.setProperty('--dy',(Math.sin(a)*r-3).toFixed(2)+'em');c.style.animationDelay=(Math.random()*.12).toFixed(2)+'s';d.appendChild(c)}
 ui.appendChild(d);setTimeout(()=>d.remove(),1600)}

/* ---------- MESLEK ANİMASYONLARI ---------- */
const GATHER_ST={
 ore:{tool:'pick',swing:.62,hits:3,lab:'Kazılıyor',snd:['mace','club'],fx:'ore'},
 wood:{tool:'axe',swing:.66,hits:3,lab:'Kesiliyor',snd:['axe','club'],fx:'wood'},
 herb:{tool:'sickle',swing:.5,hits:3,lab:'Toplanıyor',snd:['entangle','magic-faeriefire'],fx:'herb'}};
nodeStart=function(n){if(n.cd>0){toast(NODEK[n.k].n+' tükendi, biraz bekle');return}const S=GATHER_ST[n.k],p=G.p;
 const P=profGet(n.k),sw=S.swing*Math.max(.7,1-P.lv*.006);
 G.gather={n,t:0,dur:sw*S.hits,sw,hit:0,S};p.face=n.x<p.x?1:3;G.gFace=p.face;p.mv=false;p.dest=null};
nodeTickAll=function(dt){for(const n of (G.nodes||[])){if(n.cd>0)n.cd-=dt;if(n.shk>0)n.shk-=dt}
 const g=G.gather;if(!g)return;const p=G.p;if(p.mv||Math.hypot(p.x-g.n.x,p.y-g.n.y)>90){G.gather=null;return}
 g.t+=dt;const ph=(g.t%g.sw)/g.sw,idx=Math.floor(g.t/g.sw);
 if(ph>=IMPACT[g.S.tool]&&g.hit<=idx&&idx<g.S.hits){g.hit=idx+1;gatherImpact(g)}
 if(g.t>=g.dur){G.gather=null;gatherFinish(g.n)}};
function gatherImpact(g){const n=g.n,K=NODEK[n.k],last=g.hit>=g.S.hits;n.shk=.22;sfx(g.S.snd[last?1:0],.35);
 const hx=n.x+(G.p.x<n.x?-10:10),hy=n.k==='herb'?n.y-8:n.k==='wood'?n.y-18:n.y-22;
 if(n.k==='ore'){for(let i=0;i<10;i++)pt(hx,hy,rnd(-140,140),rnd(-160,-40),rnd(.25,.45),pick(['#ffe9a0','#ffc84a','#fff']),2,1);for(let i=0;i<6;i++)pt(hx,hy,rnd(-70,70),rnd(-110,-40),rnd(.5,.8),pick(['#8a8f9a','#6d717a','#b8c0d0']),3);if(n.rich)for(let i=0;i<5;i++)pt(hx,hy,rnd(-60,60),rnd(-120,-50),.7,'#9af0ff',3)}
 else if(n.k==='wood'){for(let i=0;i<8;i++)pt(hx,hy,rnd(-110,110),rnd(-130,-30),rnd(.5,.8),pick(['#c49058','#a8743c','#e2b47a']),3);for(let i=0;i<4;i++)G.parts.push({x:n.x+rnd(-26,26),y:n.y-70+rnd(-10,10),vx:rnd(-20,20),vy:rnd(10,30),life:1.4,max:1.4,col:pick(['#5fae4a','#7cc65a','#4a8a3a']),sz:3,ng:1})}
 else{for(let i=0;i<10;i++)G.parts.push({x:n.x+rnd(-14,14),y:n.y-10+rnd(-6,6),vx:rnd(-25,25),vy:rnd(-70,-30),life:rnd(.7,1.1),max:1.1,col:pick(['#9cf09c','#e8ffb0','#ffffff','#ffd0f0']),sz:2,ng:1})}
 if(last)ring(n.x,n.y,30,K.c,.4)}
function gatherFinish(n){const K=NODEK[n.k],P=profGet(n.k),name=K.mats[n.tier-1];let q=1+(Math.random()<P.lv/40?1:0)+(Math.random()<P.lv/100?1:0);const bounty=Math.random()<.08+P.lv*.003;
 if(n.rich)q*=3;if(bounty)q+=1+Math.floor(Math.random()*2);addMat(name,q);n.cd=rnd(150,240);
 let extra='';if(n.k==='ore'&&(n.rich||Math.random()<.05+P.lv*.002))extra=' · '+dropGem(G.Z.lv[1]);if(n.k==='herb'&&(n.rich||Math.random()<.03)){addMat('Şans Tozu',1);extra=' · Şans Tozu'}if(n.k==='wood'&&(n.rich||Math.random()<.04)){addMat('Kadim Reçine',1);extra=' · Kadim Reçine'}
 const p=G.p;G.fly.push({ico:matIcon(name),x:n.x,y:n.y-30,tx:p.x,ty:p.y-40,t:0,d:.7,n:q});
 txt(n.x,n.y-60,(bounty?'Bereketli! ':'')+'+'+q+' '+name,n.rich?'#9af0ff':K.c,bounty||n.rich?17:14);
 if(n.rich){n.rich=false;banner('Zengin Damar!','×3 ganimet'+extra);sfx('n/virix/Item2A',.45)}
 toast((bounty?'Bereketli! ':'')+'+'+q+' '+name+extra);profXp(n.k,(2+n.tier)*(n.rich?3:1),K.sk);dailyAdd('gather',1);p_saveSoon()}
nodeYield=gatherFinish;
// zengin damar: bölgeye girince bazı kaynaklar parlar
{const _sn=spawnNodes;spawnNodes=function(){_sn.apply(this,arguments);for(const n of (G.nodes||[]))if(Math.random()<.12)n.rich=true}}
drawNode=function(c,n,hv){const K=NODEK[n.k],dn=n.cd>0,sh=n.shk>0?Math.sin(n.shk*90)*n.shk*14:0;
 drawShadow(c,n.x,n.y,16);
 if(n.rich&&!dn){c.save();c.globalCompositeOperation='lighter';glowXY(c,n.x,n.y-20,58+Math.sin(G.t*3)*6,'rgba(120,220,255,.28)');c.restore()}
 c.save();c.translate(sh,0);drawProp(c,K.prop,n.x,n.y,n.k==='wood'?1.1:1,dn?.45:null);c.restore();
 if(n.rich&&!dn){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const a=G.t*2+i*1.57,r=20+Math.sin(G.t*3+i)*4;c.fillStyle='rgba(170,240,255,.9)';c.fillRect(n.x+Math.cos(a)*r-1.5,n.y-28+Math.sin(a)*r*.5-1.5,3,3)}c.restore()}
 if(!dn&&!(G.gather&&G.gather.n===n)){c.save();c.font='bold 18px "Cinzel",serif';c.textAlign='center';c.shadowColor=K.c;c.shadowBlur=10;c.fillStyle=n.rich?'#aef4ff':K.c;c.globalAlpha=.85;c.fillText(K.ic,n.x,n.y-(n.k==='herb'?34:58)+Math.sin(G.t*2+n.x)*3);c.restore()}
 if(hv){c.save();c.font='bold 12px "Alegreya Sans",sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#000';const s=(n.rich?'✦ Zengin ':'')+K.n+' · '+K.mats[n.tier-1]+(dn?' (tükendi)':'');c.strokeText(s,n.x,n.y-50-(n.k==='wood'?14:0));c.fillStyle=dn?'#9a9080':n.rich?'#aef4ff':K.c;c.fillText(s,n.x,n.y-50-(n.k==='wood'?14:0));c.restore()}};

/* alet çizimi: pivot etrafında açı */
function drawTool(c,kind,x,y,ang,flip){c.save();c.translate(x,y);c.rotate(ang);c.scale(flip?-1.3:1.3,1.3);c.imageSmoothingEnabled=false;
 c.fillStyle='#5a3a1c';c.fillRect(-1.5,-2,3,22);c.fillStyle='#7a5228';c.fillRect(-1.5,-2,1.5,22);
 if(kind==='pick'){c.fillStyle='#4a4e58';c.beginPath();c.moveTo(-11,20);c.quadraticCurveTo(0,13,11,20);c.lineTo(11,22);c.quadraticCurveTo(0,17,-11,23);c.closePath();c.fill();c.fillStyle='#c8d0dc';c.fillRect(-10,19,6,1.5);c.fillRect(4,19,6,1.5)}
 else if(kind==='axe'){c.fillStyle='#585e68';c.beginPath();c.moveTo(1,13);c.lineTo(9,10);c.quadraticCurveTo(12,16,9,23);c.lineTo(1,20);c.closePath();c.fill();c.fillStyle='#d8e0ea';c.fillRect(8.5,12,1.5,9)}
 else{c.strokeStyle='#c8d0dc';c.lineWidth=2;c.beginPath();c.arc(5,20,6,Math.PI*1.05,Math.PI*1.95);c.stroke()}
 c.restore()}
// LPC "slash" karelerinde ön elin konumu (64'lük kare, sağa bakış). Sola bakışta x aynalanır.
const HAND=[[39,45],[44,49],[42,45],[51,44],[53,33],[51,32]];
// alet başına hareket: [kare, alet açısı(derece; 0=ileri, 90=aşağı, -90=yukarı), süre payı]
const SWING={ // açılar sürekli (360+ değerler: geriye doğru dönüş), son anahtar ilk açıya denk
 pick:[[0,100,.08],[1,200,.14],[2,220,.24],[2,215,.1],[3,320,.05],[4,400,.06],[5,415,.13],[5,420,.1],[0,460,.1]],
 axe:[[0,100,.08],[1,190,.14],[2,200,.24],[2,195,.1],[3,300,.05],[4,365,.06],[5,375,.13],[5,378,.1],[0,460,.1]],
 sickle:[[0,100,.1],[1,150,.2],[2,165,.12],[3,90,.06],[4,30,.06],[5,20,.18],[5,25,.14],[0,100,.14]]};
const IMPACT={pick:.62,axe:.62,sickle:.5};
function swingAt(tool,ph){const S=SWING[tool];let acc=0;for(let i=0;i<S.length;i++){const d=S[i][2];if(ph<acc+d||i===S.length-1){const k=Math.max(0,Math.min(1,(ph-acc)/d)),nx=i===S.length-1?S[i]:S[i+1],e=k*k*(3-2*k);return{f:S[i][0],ang:S[i][1]+(nx[1]-S[i][1])*e}}acc+=d}}
function drawGatherPlayer(c,p){const g=G.gather,dir=G.gFace||3,R=dir===3?1:-1,ph=(g.t%g.sw)/g.sw;
 const ch=bareChar(p.ch);drawShadow(c,p.x,p.y,13);
 const sw=swingAt(g.S.tool,ph),h=HAND[sw.f],hx=p.x-32+(R>0?h[0]:64-h[0]),hy=p.y-62+h[1];
 // açı: sağa bakışta doğrudan, sola bakışta yatay aynalama
 const a=sw.ang*Math.PI/180,ang=R>0?a:Math.PI-a;
 const behind=false;
 if(behind)drawTool(c,g.S.tool,hx,hy,ang-Math.PI/2,R<0);
 drawChar(c,ch,'slash',dir,sw.f,p.x,p.y,1);
 if(!behind)drawTool(c,g.S.tool,hx,hy,ang-Math.PI/2,R<0);
 // hareket izi: vuruş anında aletin hayalet kopyaları
 const imp=IMPACT[g.S.tool];if(ph>imp-.1&&ph<imp+.03)for(let i=1;i<=3;i++){const q=swingAt(g.S.tool,Math.max(0,ph-.022*i)),qa=q.ang*Math.PI/180;c.save();c.globalAlpha=.32-i*.08;drawTool(c,g.S.tool,hx,hy,(R>0?qa:Math.PI-qa)-Math.PI/2,R<0);c.restore()}
 // döküm çubuğu
 const k=Math.min(1,g.t/g.dur),K=NODEK[g.n.k],w=64,x=p.x-w/2,y=p.y+12;c.save();c.fillStyle='rgba(8,6,4,.85)';c.fillRect(x-2,y-2,w+4,10);c.strokeStyle='#c9a24b';c.lineWidth=1;c.strokeRect(x-2.5,y-2.5,w+5,11);
 const gr=c.createLinearGradient(0,y,0,y+6);gr.addColorStop(0,'#fff4c0');gr.addColorStop(.4,K.c);gr.addColorStop(1,'#3a2a10');c.fillStyle=gr;c.fillRect(x,y,w*k,6);
 c.fillStyle='rgba(255,255,255,.7)';c.fillRect(x+w*k-1,y-1,2,8);
 c.font='bold 10px "Alegreya Sans",sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#000';const lb=g.S.lab+'…';c.strokeText(lb,p.x,y+20);c.fillStyle='#f3e4bd';c.fillText(lb,p.x,y+20);c.restore()}

/* ---------- BALIKÇILIK GÖRSELİ ---------- */
function drawFishPlayer(c,p){const F=G.fish,s=F.sp,dir=s.px<p.x?1:3,R=dir===3?1:-1;const ch=bareChar(p.ch);drawShadow(c,p.x,p.y,13);
 drawChar(c,ch,'thrust',dir,2,p.x,p.y,1);
 const tug=F.tug>0?F.tug:0,rx=p.x+R*30,ry=p.y-52-tug*6;
 c.save();c.strokeStyle='#6a4422';c.lineWidth=2.5;c.beginPath();c.moveTo(p.x+R*8,p.y-28);c.lineTo(rx,ry);c.stroke();c.strokeStyle='#a8743c';c.lineWidth=1;c.beginPath();c.moveTo(p.x+R*8,p.y-29);c.lineTo(rx,ry-1);c.stroke();
 const bite=F.intro>0?Math.abs(Math.sin(G.t*18))*4:0,bob=Math.sin(G.t*4)*2+(tug>0?4:0)+bite,bx=s.px+(F.zc-.5)*26,by=s.py+bob;
 c.strokeStyle='rgba(240,240,240,.75)';c.lineWidth=1;c.beginPath();c.moveTo(rx,ry);c.quadraticCurveTo((rx+bx)/2,Math.max(ry,by)+18-tug*14,bx,by-3);c.stroke();
 c.fillStyle='#e8402a';c.beginPath();c.arc(bx,by-3,3,Math.PI,0);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(bx,by-3,3,0,Math.PI);c.fill();
 c.strokeStyle='rgba(220,245,255,.6)';const k=(G.t*1.2)%1;c.globalAlpha=1-k;c.beginPath();c.ellipse(bx,by,5+k*14,2+k*5,0,0,TAU);c.stroke();c.restore();
}


/* uçan ganimet ikonları */
function drawFly(c,dt){for(const f of G.fly){f.t+=dt;const k=Math.min(1,f.t/f.d),e=1-Math.pow(1-k,2),x=lerp(f.x,f.tx,e),y=lerp(f.y,f.ty,e)-Math.sin(k*Math.PI)*(f.arc||46);
  if(f.fish){c.save();c.translate(x,y);c.rotate(Math.sin(G.t*20)*.4);c.fillStyle='#9ac8e8';c.beginPath();c.ellipse(0,0,8,4,0,0,TAU);c.fill();c.beginPath();c.moveTo(-7,0);c.lineTo(-12,-4);c.lineTo(-12,4);c.fill();c.fillStyle='#fff';c.fillRect(4,-2,2,2);c.restore()}
  else{c.save();c.globalCompositeOperation='lighter';glowXY(c,x,y,16,'rgba(255,230,160,.35)');c.restore();drawIcoAt(c,f.ico,x,y,22)}
  if(k>=1&&!f.done){f.done=1;ring(f.tx,f.ty+40,18,'#ffe38a',.3);blip(900)}}
 G.fly=G.fly.filter(f=>f.t<f.d+.05)}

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
{const _dp=drawPlayerMap;drawPlayerMap=function(c,p){
 if(G.gather&&G.scene==='play'){drawGatherPlayer(c,p);return}
 if(G.fish&&G.fish.sp){drawFishPlayer(c,p);return}
 if(p.mount&&!p.noRide&&drawMountedPlayer(c,p))return;
 return _dp.apply(this,arguments)}}
{const _df=drawFx;drawFx=function(c){_df.apply(this,arguments);drawFly(c,1/60)}}
// binek önizleme (dükkân)
function paintMountPrev(){document.querySelectorAll('canvas.mprev:not([data-p])').forEach(cn=>{const v=MOUNTV[cn.dataset.m];if(!v)return;const B=WA.beasts[v.b];if(!B||!beastStrip(v.b,B.lr,v.f))return;cn.dataset.p=1;const c=cn.getContext('2d');c.clearRect(0,0,cn.width,cn.height);const sv=Object.assign({},v,{sc:v.sc*1.0});
  if(v.wings)drawWings(c,cn.width/2-2,cn.height-6-v.back*v.sc+2,1,.4,false,false);mountFrame(c,sv,cn.width/2,cn.height-6,1,false,0);if(v.wings)drawWings(c,cn.width/2+1,cn.height-6-v.back*v.sc+3,1,.55,false,true)})}
mountHTML=function(){const p=G.p;return '<p class="mt">Binek haritada yürüme hızını artırır ve artık karakterinle birlikte görünür (savaşta ve toplama sırasında iner).</p><div class="mgrid">'+MOUNTS.map(m=>{const own=(p.mounts||[]).includes(m[0]),act=p.mount===m[0];
  return '<div class="mcard'+(act?' on':'')+(own?' own':'')+'"><canvas class="mprev" data-m="'+m[0]+'" width="96" height="72"></canvas><div class="mi"><b style="color:'+m[5]+'">'+m[1]+'</b><small>+%'+Math.round(m[4]*100)+' hız · Sv '+m[2]+'</small></div>'+
  (own?'<button class="btn sm'+(act?' gold':'')+'" data-act="mount:'+m[0]+'">'+(act?'İn':'Bin')+'</button>':'<button class="btn sm" data-act="mountbuy:'+m[0]+'"'+(p.lvl<m[2]||p.gold<m[3]?' disabled':'')+'>'+fmtN(m[3])+' altın</button>')+'</div>'}).join('')+'</div>'};
setInterval(()=>{try{paintMountPrev()}catch(e){}},300);


/* ---------- BALIKÇILIK MİNİ OYUNU v2: yumuşak hareket, okunabilir çalımlar, zorluk ---------- */
const FRAR=['Sıradan','Kaliteli','Nadir','Destansı','Efsanevi'],FCOL=['#e8e0d0','#7be07b','#6aaaff','#c07cff','#ffae3a'];
fishStart=function(sp){if(sp.cd>0){toast('Burada balık kalmadı, biraz bekle');return}
 const f=fishRoll(),rar=f[1],P=profGet('fish'),lv=P.lv;
 G.fish={sp,f,rar,pos:.5,vel:0,dir:Math.random()<.5?1:-1,spd:.42+rar*.15,boost:1,act:null,actT:rnd(.8,1.6),
  zone:Math.min(.26,Math.max(.075,.22-rar*.032+lv*.0018)),zc:.5,zt:.3+Math.random()*.4,ztT:rnd(1.5,2.5),
  prog:0,need:3+rar,miss:0,maxMiss:rar>=3?2:3,t:0,tmax:15-rar*1.6+lv*.04,intro:.9,cool:0,flash:null,tug:0};
 G.p.face=sp.px<G.p.x?1:3;openPanel('pFish');fishRender();G.fish._last=performance.now();requestAnimationFrame(fishLoop)};
fishRender=function(){const F=G.fish,B=$('fishBody');if(!F||!B)return;
 B.innerHTML='<div class="fhead"><b style="color:'+(F.intro>0?'#e8e0d0':FCOL[F.rar])+'" id="fname">'+(F.intro>0?'Bir şey oltaya vurdu!':'??? · '+FRAR[F.rar]+' bir balık')+'</b><span id="fmiss"></span></div>'+
 '<div class="fbar" id="fbar"><div id="fzone"><i></i></div><div id="ffish">🐟</div><div id="fneedle"><i></i></div></div>'+
 '<div class="frow"><span>Çekiş</span><div class="fmeter"><i id="fprog"></i></div></div>'+
 '<div class="frow"><span>Misina</span><div class="fmeter t"><i id="ftime"></i></div></div>'+
 '<div id="fmsg" class="fmsg"></div><button class="btn gold big" id="fpull" data-act="fishpull">ÇEK!</button><small class="fkey">İbre yeşil alandayken çek · tam ortası <b>Mükemmel</b> sayılır · Boşluk tuşu da çeker</small>';fishUpdate()};
function fishUpdate(){const F=G.fish;if(!F)return;const nd=$('fneedle'),zn=$('fzone'),fi=$('ffish');if(!nd)return;
 nd.style.left=(F.pos*100)+'%';zn.style.left=((F.zc-F.zone/2)*100)+'%';zn.style.width=(F.zone*100)+'%';fi.style.left=(F.zc*100)+'%';fi.style.transform='translate(-50%,-50%) scaleX('+(F.zt>F.zc?-1:1)+')';
 const inZ=Math.abs(F.pos-F.zc)<=F.zone/2;nd.classList.toggle('in',inZ);
 $('fprog').style.width=(Math.max(0,F.prog)*100)+'%';const tk=Math.max(0,1-F.t/F.tmax);$('ftime').style.width=(tk*100)+'%';$('ftime').classList.toggle('low',tk<.3);
 $('fmiss').innerHTML='Kaçırma: '+'<i class="fx'+'"></i>'.repeat(0)+Array.from({length:F.maxMiss},(_,i)=>'<em class="'+(i<F.miss?'on':'')+'">✕</em>').join('');
 const btn=$('fpull');if(btn)btn.classList.toggle('cool',F.cool>0)}
fishLoop=function(now){const F=G.fish;if(!F||!$('pFish').classList.contains('open')){G.fish=null;return}
 now=now||performance.now();const dt=Math.min(.05,(now-(F._last||now))/1000);F._last=now;
 if(F.intro>0){F.intro-=dt;F.pos+=Math.sin(now/90)*.002;if(F.intro<=0){const n=$('fname');if(n){n.textContent='??? · '+FRAR[F.rar]+' bir balık';n.style.color=FCOL[F.rar]}}fishUpdate();requestAnimationFrame(fishLoop);return}
 F.t+=dt;if(F.cool>0)F.cool-=dt;if(F.tug>0)F.tug-=dt;
 // davranış planlayıcı: dönüş, çalım (yavaşlayıp devam), atılma
 F.actT-=dt;if(F.actT<=0){const r=Math.random(),fake=.18+F.rar*.07,dash=F.rar>=2?.12+F.rar*.04:0;
  if(r<fake){F.act={k:'fake',t:.45}}else if(r<fake+dash){F.act={k:'dash',t:.5}}else{F.dir*=-1;F.act={k:'turn',t:.3}}F.actT=rnd(.9,1.8)-F.rar*.12}
 let tv=F.dir*F.spd*(1+F.t/F.tmax*.35);
 if(F.act){F.act.t-=dt;if(F.act.k==='fake')tv*=.08;else if(F.act.k==='dash')tv*=1.9;if(F.act.t<=0)F.act=null}
 // yumuşak ivmelenme: ibre ani dönmez, yavaşlar → çalım okunabilir
 const acc=F.act&&F.act.k==='dash'?7:4.2;F.vel+=(tv-F.vel)*Math.min(1,dt*acc);F.pos+=F.vel*dt;
 if(F.pos>.985){F.pos=.985;F.dir=-1;F.vel*=-.3}if(F.pos<.015){F.pos=.015;F.dir=1;F.vel*=-.3}
 // balık bölgesi süzülür
 F.ztT-=dt;if(F.ztT<=0&&F.rar>=1){F.zt=Math.min(.88,Math.max(.12,F.zc+(Math.random()-.5)*(.25+F.rar*.12)));F.ztT=rnd(1.4,2.6)-F.rar*.2}
 F.zc+=(F.zt-F.zc)*Math.min(1,dt*(1.2+F.rar*.35));
 if(F.t>=F.tmax){fishEnd(false,'Misina koptu, balık kaçtı');return}
 fishUpdate();requestAnimationFrame(fishLoop)};
function fishMsg(t,cls){const m=$('fmsg');if(!m)return;m.textContent=t;m.className='fmsg show '+(cls||'');clearTimeout(m._t);m._t=setTimeout(()=>{m.className='fmsg'},700)}
fishPull=function(){const F=G.fish;if(!F)return;if(F.intro>0){fishMsg('Daha erken, bekle','bad');return}if(F.cool>0)return;F.cool=.28;
 const d=Math.abs(F.pos-F.zc),inZ=d<=F.zone/2,perf=d<=F.zone*.16,s=F.sp,bar=$('fbar');
 if(inZ){const g=(perf?1.6:1)/F.need;F.prog+=g;F.tug=.35;blip(perf?1000:700);fishMsg(perf?'Mükemmel!':'İyi çekiş!',perf?'perf':'ok');
  F.zone=Math.max(.06,F.zone*(perf?.97:.9));F.zt=Math.min(.88,Math.max(.12,.12+Math.random()*.76));F.spd*=1.06;
  for(let i=0;i<(perf?12:7);i++)G.parts.push({x:s.px+rnd(-6,6),y:s.py,vx:rnd(-55,55),vy:rnd(-100,-40),life:.6,max:.6,col:pick(['#cfefff','#ffffff','#8fd0ff']),sz:2});
  if(bar){bar.classList.remove('hit','miss');void bar.offsetWidth;bar.classList.add('hit')}}
 else{F.miss++;F.prog=Math.max(0,F.prog-.5/F.need);sfx('miss-1',.5);fishMsg('Kaçırdın!','bad');if(bar){bar.classList.remove('hit','miss');void bar.offsetWidth;bar.classList.add('miss')}}
 if(F.prog>=.999){fishEnd(true);return}if(F.miss>=F.maxMiss){fishEnd(false,'Balık kaçtı');return}fishUpdate()};
function fishEnd(ok,msg){const F=G.fish;if(!F)return;G.fish=null;closeAll();const s=F.sp,p=G.p;
 if(!ok){s.cd=20;toast(msg);for(let i=0;i<6;i++)G.parts.push({x:s.px+rnd(-8,8),y:s.py,vx:rnd(-30,30),vy:rnd(-60,-20),life:.5,max:.5,col:'#cfefff',sz:2});return}
 const f=F.f;addMat(f[0],1);profXp('fish',3+f[1]*4,'Balıkçılık');s.cd=rnd(60,120);p.fishN=(p.fishN||0)+1;
 if(f[1]>=4){p.fishLeg=(p.fishLeg||0)+1;banner('🐟 '+f[0]+'!','EFSANEVİ BALIK!');sfx('fanfare-short')}
 toast('🐟 '+f[0]+' yakaladın! ('+FRAR[f[1]]+')',true);dailyAdd('gather',1);checkAch();saveGame();
 G.fly.push({ico:'mat_fish',fish:true,x:s.px,y:s.py,tx:p.x,ty:p.y-40,t:0,d:.8,arc:70});ring(s.px,s.py,26,'#bfe8ff',.5);txt(s.px,s.py-30,f[0],FCOL[f[1]],15)}

/* ---------- Kaydırma konumu korunur: panel yeniden çizilince yukarı zıplamaz ---------- */
function scrollSnap(){const out=[];document.querySelectorAll('.panel.open').forEach(P=>{const sig=[...P.querySelectorAll('.tab.on')].map(t=>t.textContent).join('|');const list=[P,...P.querySelectorAll('*')].filter(e=>e.scrollTop>0||e.scrollLeft>0);
 list.forEach(e=>{let key;if(e===P)key='#';else if(e.id)key='#'+e.id;else{const cls=e.className&&typeof e.className==='string'?e.className.split(' ')[0]:e.tagName;const same=[...P.querySelectorAll(e.id?'#'+e.id:(cls&&e.className?'.'+CSS.escape(cls):e.tagName))];key=(cls||e.tagName)+':'+same.indexOf(e)}out.push({P,sig,key,top:e.scrollTop,left:e.scrollLeft})})});return out}
function scrollRestore(snap){for(const s of snap){if(!s.P.classList.contains('open'))continue;const sig=[...s.P.querySelectorAll('.tab.on')].map(t=>t.textContent).join('|');if(sig!==s.sig)continue;let e;
 if(s.key==='#')e=s.P;else if(s.key[0]==='#')e=s.P.querySelector(s.key);else{const [c,i]=s.key.split(':');const same=[...s.P.querySelectorAll(/^[A-Z]/.test(c)?c:'.'+CSS.escape(c))];e=same[+i]}
 if(e){e.scrollTop=s.top;e.scrollLeft=s.left}}}
['renderInv','renderQuest','renderNpc','renderWorld','renderBes','renderTeam','renderAch','renderMap','renderPuzzle','refreshUI'].forEach(n=>{const f=window[n];if(typeof f!=='function')return;window[n]=function(){const sn=scrollSnap();const r=f.apply(this,arguments);if(r&&r.then)r.then(()=>scrollRestore(sn));else scrollRestore(sn);return r}});

/* ---------- GÖK SAATİ: gece-gündüz göstergesi ---------- */
const SKYK=[[0,'#0a1230','#1a2450'],[300,'#1c1c44','#4a3260'],[360,'#e8885a','#6a6aa8'],[450,'#7ab4ec','#cfe6ff'],[720,'#5aa2ee','#bfe0ff'],[1020,'#78aee8','#e8d8b0'],[1110,'#f07a48','#8a4e98'],[1200,'#2a2a5e','#3a2a5a'],[1260,'#0e1636','#1c2450'],[1440,'#0a1230','#1a2450']];
function mixC(a,b,k){const pa=parseInt(a.slice(1),16),pb=parseInt(b.slice(1),16);const r=Math.round(((pa>>16)&255)*(1-k)+((pb>>16)&255)*k),g=Math.round(((pa>>8)&255)*(1-k)+((pb>>8)&255)*k),bl=Math.round((pa&255)*(1-k)+(pb&255)*k);return 'rgb('+r+','+g+','+bl+')'}
function skyAt(m){for(let i=0;i<SKYK.length-1;i++){const a=SKYK[i],b=SKYK[i+1];if(m>=a[0]&&m<=b[0]){const k=(m-a[0])/(b[0]-a[0]);return [mixC(a[1],b[1],k),mixC(a[2],b[2],k)]}}return [SKYK[0][1],SKYK[0][2]]}
const dayPhase=m=>m<300?'Gece':m<420?'Şafak':m<660?'Sabah':m<900?'Öğle':m<1110?'İkindi':m<1230?'Akşam':'Gece';
hudClock=function(){const el=$('clock');if(!el||!G.p)return;const m=clockMin(),w=WX[(G.wx||{}).k]||WX.clear;
 if(!el._built){el._built=1;el.className='hit skyclock';el.innerHTML='<canvas id="skyc" width="264" height="72"></canvas><div class="ck"><b id="ckT"></b><span id="ckP"></span></div>'}
 const t=clockStr(),ph=dayPhase(m);if(el._t!==t){el._t=t;$('ckT').textContent=t;$('ckP').textContent=ph+' · '+((G.wx||{}).k==='clear'||!(G.wx||{}).k?(isNight()?'☾':'☀'):w.ic)+' '+(((G.wx||{}).k||'clear')==='clear'?(isNight()?'Açık':'Güneşli'):w.n);el.dataset.tx=wxFxTxt()+(isNight()?' · Gece: daha güçlü yaratıklar ve gece canavarları çıkar.':'')}
 const cv=$('skyc'),c=cv.getContext('2d'),W=cv.width,H=cv.height,[top,bot]=skyAt(m);c.clearRect(0,0,W,H);
 c.save();c.beginPath();c.roundRect(1,1,W-2,H-2,10);c.clip();
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,top);g.addColorStop(1,bot);c.fillStyle=g;c.fillRect(0,0,W,H);
 const nd=nightDark()/.55;if(nd>0){c.fillStyle='#fff';for(let i=0;i<26;i++){const x=(i*97)%W,y=(i*53)%(H-24)+3,tw=.4+.6*Math.abs(Math.sin(G.t*1.7+i));c.globalAlpha=nd*tw*.9;c.fillRect(x,y,i%5?1:2,i%5?1:2)}c.globalAlpha=1}
 // gök yayı: güneş 06-18, ay 18-06
 const day=m>=360&&m<1080,k=day?(m-360)/720:((m-1080+1440)%1440)/720,cx=14+k*(W-28),cy=H-14-Math.sin(k*Math.PI)*(H-30);
 c.strokeStyle='rgba(255,255,255,.18)';c.setLineDash([2,4]);c.beginPath();for(let i=0;i<=40;i++){const q=i/40,x=14+q*(W-28),y=H-14-Math.sin(q*Math.PI)*(H-30);i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.setLineDash([]);
 if(day){const rg=c.createRadialGradient(cx,cy,2,cx,cy,22);rg.addColorStop(0,'rgba(255,240,170,.95)');rg.addColorStop(.35,'rgba(255,200,80,.45)');rg.addColorStop(1,'rgba(255,180,60,0)');c.fillStyle=rg;c.beginPath();c.arc(cx,cy,22,0,TAU);c.fill();
  c.strokeStyle='rgba(255,230,140,.8)';c.lineWidth=1.5;for(let i=0;i<8;i++){const a=i*Math.PI/4+G.t*.3;c.beginPath();c.moveTo(cx+Math.cos(a)*9,cy+Math.sin(a)*9);c.lineTo(cx+Math.cos(a)*13,cy+Math.sin(a)*13);c.stroke()}
  c.fillStyle='#fff3b8';c.beginPath();c.arc(cx,cy,6.5,0,TAU);c.fill()}
 else{const rg=c.createRadialGradient(cx,cy,2,cx,cy,18);rg.addColorStop(0,'rgba(220,230,255,.6)');rg.addColorStop(1,'rgba(180,200,255,0)');c.fillStyle=rg;c.beginPath();c.arc(cx,cy,18,0,TAU);c.fill();
  c.fillStyle='#eef2ff';c.beginPath();c.arc(cx,cy,7,0,TAU);c.fill();c.fillStyle=mixC(top.startsWith('#')?top:'#0a1230','#0a1230',0);c.fillStyle=top;c.beginPath();c.arc(cx+3.5,cy-2.5,6,0,TAU);c.fill()}
 // ufuk: tepeler + ağaç siluetleri
 c.fillStyle=nd>.5?'#070a12':'#14200f';c.globalAlpha=.92;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=6)c.lineTo(x,H-11-Math.sin(x*.045)*4-Math.sin(x*.11+1)*2);c.lineTo(W,H);c.fill();
 for(let x=10;x<W;x+=37){c.beginPath();c.moveTo(x,H-12);c.lineTo(x+5,H-25-(x%3)*2);c.lineTo(x+10,H-12);c.fill()}c.globalAlpha=1;
 // hava: yağmur/kar çizgileri
 const wk=(G.wx||{}).k;if(wk==='rain'||wk==='storm'){c.strokeStyle='rgba(180,210,255,.45)';c.lineWidth=1;for(let i=0;i<18;i++){const x=(i*41+G.t*120)%W,y=(i*23+G.t*160)%H;c.beginPath();c.moveTo(x,y);c.lineTo(x-3,y+7);c.stroke()}}
 if(wk==='snow'){c.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<16;i++){c.fillRect((i*37+Math.sin(G.t+i)*6)%W,(i*19+G.t*20)%H,2,2)}}
 c.restore();c.strokeStyle='#c9a24b';c.lineWidth=1.5;c.beginPath();c.roundRect(1,1,W-2,H-2,10);c.stroke()};
setInterval(()=>{try{if(G.p&&G.scene==='play')hudClock()}catch(e){}},120);

{const m=$('menu');if(m)m.remove()}

/* ---------- Kapat (×) düğmesi panel başlığına sabitlenir: aşağı kaydırınca kaybolmaz ---------- */
function pinCloseBtns(){document.querySelectorAll('.panel').forEach(P=>{const x=[...P.children].find(e=>e.classList&&e.classList.contains('xbtn'));if(!x)return;const hd=[...P.children].find(e=>(e.tagName==='H3'&&!e.id)||(e.classList&&e.classList.contains('npchead')));if(hd){hd.appendChild(x)}else x.classList.add('xstick')})}
pinCloseBtns();

/* =======================================================================
   MODULE: js/pixicons.js
   ======================================================================= */
/* üretildi: build/build_pixicons.py */
const PIXI={"fire": 0, "ice": 1, "thun": 2, "earth": 3, "wind": 4, "holy": 5, "dark": 6, "phys": 7, "drop": 8, "hour": 9, "target": 10, "heart": 11, "shield": 12, "skull": 13, "star": 14, "rain": 15, "storm": 16, "snow": 17, "fog": 18, "sand": 19, "ash": 20, "sun": 21, "moon": 22, "coin": 23};const PIXN=24;

function applyExtraPassives(p,pv){}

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

/* ---------- ALT HUD: menü ve iksirler; oyuncu sınıf yetenekleri temizlendi ---------- */
const HUDMENU2=[['inv','Karakter','C','c_plate_iron'],['team','Takım','T','s_crusader'],['quest','Görevler','L','mat_scroll'],['map','Harita','M','mat_map'],['bes','Yaratıklar','B','mat_horn'],['ach','Başarımlar','J','h_crown_gold'],['recall','Kampa Dön','H','orb_purple'],['menu','Menü','Esc','ring_gold']];
const POTD={hp:'Canının %45\'ini yeniler',mp:'Kaynağının %50\'sini yeniler',cure:'Tüm kötü etkileri siler',rev:'Savaşta düşen bir dostu diriltir',elixir:'Tüm takımın canını ve kaynağını yeniler'};
buildBar=function(){const p=G.p;if(!p)return;
 if(!$('bar')._v2){$('bar')._v2=1;$('bar').className='mnubar';$('bar').innerHTML=HUDMENU2.map(m=>'<button class="mdl'+(m[0]==='recall'?' rc':'')+'" data-act="'+m[0]+'" data-lbl="'+m[1]+'"><span class="ring">'+icoFill(m[3])+'</span><em>'+m[2]+'</em><b>'+m[1]+'</b></button>').join('')}
 let d=$('skdock');if(!d){d=document.createElement('div');d.id='skdock';d.className='hit';$('hud').appendChild(d)}
 const kk=['hp','mp','cure','rev','elixir'].map(k=>p.pot[k]||0).join(',');if(d._k===kk)return;d._k=kk;
 let s='<div class="skg pots">';[['hp','Z'],['mp','X'],['cure','V'],['rev',''],['elixir','']].forEach(([k,key])=>{const n=p.pot[k]||0;s+='<button class="slot pot'+(n?'':' none')+'" '+(key?'data-act="pot:'+k+'"':'')+' data-tx="'+POTN[k]+(key?' ('+key+')':'')+' — '+POTD[k]+' · Elinde: '+n+'">'+icoFill(POTICON[k])+(key?'<em class="key">'+key+'</em>':'')+'<b class="cnt">'+n+'</b></button>'});
 d.innerHTML=s+'</div>'};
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
 const ord=[bt.active].concat(bt.order).filter(u=>u&&u.alive).slice(0,9),key=ord.map(u=>(u.uid||(u.uid=Math.random()))+'').join(','),el=$('btOrder');
 if(el._k2!==key){el._k2=key;el.className='ordv2';el.innerHTML='<b class="ol">SIRA</b>'+ord.map((u,i)=>'<div class="oq '+u.side+(i===0?' now':'')+(u.boss?' boss':'')+'" data-tx="'+txa(u.name+' · Sv '+u.lvl)+'"><canvas width="'+(i===0?56:40)+'" height="'+(i===0?56:40)+'"></canvas>'+(i===0?'<em>ŞİMDİ</em>':'')+'</div>'+(i===0?'<i class="osep">❯</i>':'')).join('');
 const cs=el.querySelectorAll('canvas');ord.forEach((u,i)=>{try{ordPortrait(cs[i],u)}catch(e){}})} }}
/* ---------- 8) DENGE: 1-100 yayılım ---------- */
// zorluk rengi (WoW mantığı): kırmızı çok güçlü, turuncu güçlü, sarı denk, yeşil kolay, gri önemsiz
function lvlCol(L){const p=G.p;if(!p)return'#f6ecd0';const d=L-p.lvl;return d>=5?'#ff4a3a':d>=3?'#ff9a2a':d>=-2?'#ffe14a':d>=-7?'#6fdc6f':'#9a9a9a'}
// düşmanlar daha dayanıklı ve sert
{const _fs=foeStats;foeStats=function(d,L,elite){const o=_fs.apply(this,arguments),k=Math.min(1,(L+2)/12);o.maxHp=Math.round(o.maxHp*(1+.2*k));o.atk=Math.round(o.atk*(1+(d.boss?.06:.2)*k));if(d.boss)o.maxHp=Math.round(o.maxHp*.92);return o}}
// tecrübe kazancı azaltıldı
{const _xf=xpFor;xpFor=function(){return Math.max(1,Math.round(_xf.apply(this,arguments)*.72))}}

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
{const _tp=applyExtraPassives;applyExtraPassives=function(p,pv){_tp.apply(this,arguments);const C=csetCount(p);for(const k in C){const S=CSETS[k];if(!S)continue;for(const [n,fx] of S.b)if(C[k]>=n)for(const x in fx){if(x.startsWith('el_')){pv.el=pv.el||{};const e=x.slice(3);pv.el[e]=(pv.el[e]||0)+fx[x]}else pv[x]=(pv[x]||0)+fx[x]}}}}
{const _it=itemTipHTML;itemTipHTML=function(it){let h=_it(it);if(it&&it.cset&&CSETS[it.cset]){const S=CSETS[it.cset],n=csetCount(G.p)[it.cset]||0;
  const add='<div class="setbox" style="--sc:'+S.c+'"><b>✦ '+S.n+' Kadim Seti <small>('+n+'/6 kuşanılı)</small></b>'+S.b.map(([k,fx,d])=>'<div class="'+(n>=k?'on':'')+'">('+k+') '+d+'</div>').join('')+'</div>';const h2=h.replace(/<\/div>\s*$/,add+'</div>');h=h2===h?h+add:h2}return h}}
// set düşüşü
{const _rd2=rollDrops;rollDrops=function(f){const r=_rd2.apply(this,arguments);try{if(f&&!f.added){const ch=f.boss?.4:f.d.fb?.25:f.d.rare?.15:f.d.evt?.2:f.elite?.012:.0015;if(G.rift&&!f.boss&&!f.d.fb)return r;const k=csetFor(f.lvl);if(k&&Math.random()<ch){const it=makeCSetItem(k,f.lvl);r.push(it);setTimeout(()=>notify('epic','✦ Set eşyası!',it.name),1200)}}}catch(e){}return r}}

/* Oyuncu sınıf yetenekleri kaldırıldı; ortak savaş becerisi arayüzü yoldaşlar içindir. */
const STYLE_IC={shoot:'attacks/bow',cast:'attacks/magic-missile',thrust:'attacks/spear'};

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
  h+='<div class="pbtns">'+pb('attack',STYLE_IC[u.style]||'attacks/sword-human','Saldır',atkSub(u,be),false,atkTip(u,be,t),'atk')+
   pb('items','pot_hp','Eşya','iksirler',false,'<div class=ttl>Eşyalar</div><p>Can, kaynak ve diğer iksirler.</p>')+
   pb('guard','attacks/heater-shield','Savun','',false,'<div class=ttl>Savun</div><p>Bu tur alınan hasar azalır ve %10 kaynak kazanırsın.</p>')+
   pb('flee','attacks/foot-boot','Kaç','',bt.boss,bt.boss?'<p>Bosstan kaçılmaz.</p>':'<div class=ttl>Kaç</div><p>Savaştan kaçmayı dener.</p>','sm')+'</div>';
  if(!u.isP)h+='<div class="c5q"><small>YETENEKLER · '+(u.res_n||'Kaynak')+': '+Math.floor(u.mp)+' / '+u.maxMp+'</small><div class="qtiles">'+q.map(i=>tileHTML(u,u.skills[i],i,t)).join('')+'</div></div>';
 }else if(mode==='skills'){h+='<div class="c5head"><span class="who">Yetenekler</span><span class="mt">'+(u.res_n||'Kaynak')+': <b class="mpv">'+Math.floor(u.mp)+'</b> / '+u.maxMp+'</span>'+(t?'<span class="tg">hedef: <b>'+esc(t.name)+'</b></span>':'')+'<button class="c3x" data-bact="back">✕</button></div><div class="tgrid">'+u.skills.map((s,i)=>tileHTML(u,s,i,t)).join('')+'</div>';
 }else if(mode==='items'){h+='<div class="c5head"><span class="who">Eşyalar</span><button class="c3x" data-bact="back">✕</button></div><div class="tgrid it">';
  [['hp','Canının %45\'ini yeniler'],['mp','Kaynağının %50\'sini yeniler'],['cure','Kötü etkileri siler'],['rev','Düşen dostu %50 canla diriltir'],['elixir','Tüm takımı tamamen yeniler']].forEach((a,i)=>{const n=p.pot[a[0]]||0;h+='<button class="tile'+(n?'':' dis')+'" style="--ec:#ffd76a;--d:'+(i*.03)+'s" data-bact="it:'+a[0]+'"'+(n?'':' disabled')+' data-tx="'+txa('<div class=ttl>'+POTN[a[0]]+'</div><p>'+a[1]+'</p><div class=tft><span>Elinde: '+n+'</span></div>')+'">'+icoHTML(POTICON[a[0]],48)+'<em class="tc">×'+n+'</em><span class="tn">'+POTN[a[0]]+'</span></button>'});h+='</div>'}
 C.innerHTML=h;C.hidden=false};
// takım kartları: limit göstergesi oyuncunun kartında
buildPartyCards=function(){const bt=G.bt,P=$('btParty');let dock=$('btDock');if(!dock){dock=document.createElement('div');dock.id='btDock';$('bt').insertBefore(dock,$('bt').firstChild)}
 P.innerHTML='<div class="pcs5">'+bt.heroes.map((u,i)=>'<div class="hc pc5'+(u.isP?' me':'')+'" id="hc'+i+'" style="--d:'+(i*.07)+'s"><div class="pcp"><canvas width="64" height="64"></canvas><b class="plv">'+u.lvl+'</b></div><div class="hci"><div class="hcn"><b>'+esc(u.name)+'</b><span class="hcs"></span></div><div class="bar hp"><i></i><span></span></div><div class="bar mp"><i></i><span></span></div>'+'</div></div>').join('')+'</div>';
 bt.heroes.forEach((u,i)=>{const f=charFaceCanvas(u.ch,64);if(f)$('hc'+i).querySelector('canvas').getContext('2d').drawImage(f,0,0)})};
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
const ROLED={shop:'Eşya, iksir ve binek alıp satar. Toplu satış burada.',smith:'Eşyalarını güçlendirir (basma), mücevher takar, tamir eder.',craft:'Simya, tarifle eşya üretimi ve mücevhercilik. Tarif satar.',quest:'Bölgenin ana görevlerini verir.',rift:'Zindan ve Sonsuz Kule kapılarını açar.',bounty:'Ödül sözleşmeleri: belirli yaratıkları avla, ödül al.',lore:'Dünyanın geçmişini anlatır, yan görev verebilir.',ally:'Yanına yoldaş olarak katılabilir.',side:'Yan görevler veren gezgin.'};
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
setInterval(()=>{try{const map={inv:'pInv',team:'pTeam',quest:'pQuest',map:'pMap',bes:'pBes',ach:'pAch',menu:'pMenu'};document.querySelectorAll('#bar .mdl').forEach(b=>{const id=map[b.dataset.act];b.classList.toggle('on',!!(id&&$(id)&&$(id).classList.contains('open')))})}catch(e){}},300);
