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
