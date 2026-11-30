/* ==== Eldoria 7.4: anıtlar, saha bossları, meslek kademeleri, mantarlar, mühür sunakları, sade harita ==== */

/* ---------- 1) GEREKSİZ HARİTA SÜSLERİ: yarım variller, sandıklar, kütükler kalkar; mantarlar toplanabilir ---------- */
for(const k in THM){const T=THM[k];if(T.deco)T.deco=T.deco.filter(d=>!/^(barrel|crate|stump_s|mush_red|mush_brown)$/.test(d));T._mush=/forest|meadow|swamp|cave|cursed|coast|snow/.test(k)}
const MUSH={mush_red:['Benekli Mantar','#e05a4a'],mush_brown:['Kahverengi Mantar','#b08050']};
Object.assign(MAT,{'Benekli Mantar':{v:4},'Kahverengi Mantar':{v:3}});
function mushSpawn(){const W=G.W,T=W&&W.T;if(!W)return;G.events=(G.events||[]).filter(e=>e.k!=='mush');const n=T&&T._mush?46:14;
 for(let i=0,t=0;i<n&&t<900;t++){const x=rnd(300,WZ.w-300),y=rnd(260,WZ.h-260);if(blockedAt(x,y,14)||W.segD(x,y)<50||Math.hypot(x-W.camp.x,y-W.camp.y)<W.camp.r+200||(W.towns||[]).some(q=>Math.hypot(x-q.x,y-q.y)<q.r+120))continue;
  const k=Math.random()<.4?'mush_red':'mush_brown';G.events.push({k:'mush',mk:k,x,y,t:1e9,zi:G.zi});i++}}
{const _sn=spawnNodes;spawnNodes=function(){const r=_sn.apply(this,arguments);try{mushSpawn()}catch(e){}return r}}
{const _de=drawEvent;drawEvent=function(c,ev,hv){if(ev.k==='mush'){if(hv)glowXY(c,ev.x,ev.y-8,26,'rgba(255,230,160,.35)');drawProp(c,ev.mk,ev.x,ev.y,1);return}return _de.apply(this,arguments)}}
{const _ue=useEvent;useEvent=function(ev){if(ev.k==='mush'){const M=MUSH[ev.mk],P=profGet('forage'),n=1+(Math.random()<P.lv/30?1:0);addMat(M[0],n);profXp('forage',1.5,'Toplayıcılık');ev.t=0;G.events=G.events.filter(e=>e!==ev);sfx('k:cloth1',.35);txt(ev.x,ev.y-30,'+'+n+' '+M[0],M[1]);p_saveSoon&&p_saveSoon();return}return _ue.apply(this,arguments)}}
{const _mt=mapTipHTML;mapTipHTML=function(o){if(o&&o.t==='v'&&o.o&&o.o.k==='mush'){const M=MUSH[o.o.mk];return '<div class=ttl style="color:'+M[1]+'">'+M[0]+'</div><p class=mt>Tıkla: topla</p>'}return _mt.apply(this,arguments)}}
COOKR.push(['Mantar Şiş',3,{'Kahverengi Mantar':3,'Av Eti':1},null,8,p=>mapBuff('def',.1,700,'Mantar Şiş'),'12 dk +%10 savunma'],
 ['Benekli Mantar Çorbası',10,{'Benekli Mantar':2,'Kahverengi Mantar':2},null,30,p=>mapBuff('atk',.14,900,'Benekli Mantar Çorbası'),'15 dk +%14 saldırı'],
 ['Mantar Çayı',6,{'Kahverengi Mantar':2,'Kanotu':1},null,12,p=>slotSet('d','regen',.01,900,'Mantar Çayı'),'🍺 İçecek · 15 dk: her saniye canın %1\'i yenilenir','drink']);
COOKR.sort((a,b)=>a[1]-b[1]);
RCP.push(['m14a','Mantar Özütü ×2','alch',4,{'Benekli Mantar':2,'Gümüşyaprak':1},20,p=>{p.pot.mp+=2},'2 Kaynak İksiri'],
 ['m14b','Zehir Mantarı Yağı','alch',12,{'Benekli Mantar':4,'Kanotu':2},80,p=>mapBuff('atk',.12,900,'Zehir Mantarı Yağı'),'15 dk +%12 saldırı (iksir yuvası)']);

/* ---------- 2) MESLEK KADEMELERİ: bölgeye göre bakır → yıldız demiri; kademe için meslek seviyesi gerekir ---------- */
const TIERREQ=[1,10,20,30,40];
{const _ns=nodeStart;nodeStart=function(n){const P=profGet(n.k),need=TIERREQ[(n.tier||1)-1]||1;if(P.lv<need){const K=NODEK[n.k];toast(K.mats[(n.tier||1)-1]+' için '+(PROFN[n.k]||K.sk)+' '+need+' gerekir (sende '+P.lv+').');sfx('miss-2',.3);return}return _ns.apply(this,arguments)}}
{const _ny=nodeYield;nodeYield=function(n){const P=profGet(n.k),need=TIERREQ[(n.tier||1)-1]||1,over=P.lv-need;const _px=profXp;if(over>=15)profXp=function(k,v,l){return _px(k,v*.25,l)};try{return _ny.apply(this,arguments)}finally{profXp=_px}}}
{const _mt=mapTipHTML;mapTipHTML=function(o){const h=_mt.apply(this,arguments);try{if(o&&o.t==='n'&&o.o){const n=o.o,need=TIERREQ[(n.tier||1)-1]||1,P=profGet(n.k);return h+'<div class=trow><span>Gerekli</span><b style="color:'+(P.lv>=need?'#7be07b':'#ff7a6a')+'">'+(PROFN[n.k]||'')+' '+need+'</b></div>'}}catch(e){}return h}}
// balıkçılık: bölge kademesi nadir balığı belirler, nadir balık meslek seviyesi ister
fishRoll=function(){const P=profGet('fish'),zt=Math.min(4,Math.floor(G.zi/5)),w=[Math.max(8,60-zt*12),30+zt*2,8+zt*6+P.lv*.15,1+zt*2.2+P.lv*.05,.05+zt*.35+P.lv*.008];let r=rollW(w);
 const cap=P.lv>=30?4:P.lv>=18?3:P.lv>=8?2:1;r=Math.min(r,cap);const L=FISH.filter(f=>f[1]===r);return pick(L)};

/* ---------- 3) SAHA BOSSLARI: anıt yok, duyuru var; daha zor; kalıcı "Av Şanı" ödülü ---------- */
{const _nf=newFoe0;newFoe0=function(type){const f=_nf.apply(this,arguments);try{const d=EN[type];if(f&&d&&d.fb&&!d.dg){f.maxHp=Math.round(f.maxHp*1.55);f.hp=f.maxHp;f.atk=Math.round(f.atk*1.22);f.def=Math.round(f.def*1.2);f.spd=(f.spd||10)+2;f.crit=(f.crit||5)+5}}catch(e){}return f}}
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
{const _de=drawEvent;drawEvent=function(c,ev,hv){if(ev.k!=='mon9'||!ev.big)return _de.apply(this,arguments);const t=G.t,x=ev.x,y=ev.y,key=ev.key||(G.Z&&G.Z.boss);
 drawShadow(c,x,y,80);c.save();c.globalCompositeOperation='lighter';glowXY(c,x,y-110,150,'rgba(255,210,120,'+(.12+Math.sin(t*1.5)*.04)+')');c.restore();
 for(const dx of [-120,120])drawProp(c,'td_ban_r',x+dx,y-10,1.6);
 const pd=pedestal();c.save();c.imageSmoothingEnabled=false;c.drawImage(pd,Math.round(x-72),Math.round(y-78),144,78);c.restore();
 const d=key&&EN[key];let st=0;if(d){try{c.save();c.imageSmoothingEnabled=false;c.filter='brightness(0)';for(const [dx,dy] of [[2,0],[-2,0],[0,2],[0,-2]])drawMon(c,d,x+dx,y-68+dy,1.05,1,{t:0,filter:'brightness(0)'});c.filter='grayscale(1) sepia(.35) brightness(1.05) contrast(1.2)';drawMon(c,d,x,y-68,1.05,1,{t:0,filter:'grayscale(1) sepia(.35) brightness(1.05) contrast(1.2)'});c.restore();st=monH(d,1.05)}catch(e){c.restore()}}if(!st)drawProp(c,'td_monument',x,y-60,1.6);
 const bz=brazier();for(const dx of [-78,78]){c.save();c.imageSmoothingEnabled=false;c.drawImage(bz,x+dx-18,y-48,36,48);c.restore();drawFlame(c,x+dx,y-42,1.4,t+dx)}
 if(hv||Math.hypot(G.p.x-x,G.p.y-y)<300)label(c,'✦ '+ev.n+' · Zafer Anıtı',x,y-(st?st+90:180),'#f0dca8',12)}}
{const _sw=spawnWorld;spawnWorld=function(){const r=_sw.apply(this,arguments);try{for(const e of G.events)if(e.k==='mon9'&&e.big)e.key=G.Z.boss}catch(e){}return r}}

/* ---------- 5) MÜHÜR SUNAKLARI: kaide, yüzen rün kristali, rün taşları, mangallar ---------- */
const dais=()=>pxCanvas('dais14',46,18,(P,R)=>{const L='#b4ac9c',M='#8a8376',D='#5c564e',K='#221f1b';for(let y=0;y<18;y++)for(let x=0;x<46;x++){const dx=(x-23)/23,dy=(y-7)/7;if(dx*dx+dy*dy<=1)P(x,y,dx*dx+dy*dy>.82?K:y<5?L:M)}R(2,8,42,6,D);R(1,10,44,5,K);R(2,10,42,3,D);for(let x=5;x<42;x+=7)R(x,10,1,4,K);for(let y=0;y<9;y++)for(let x=0;x<46;x++){const dx=(x-23)/23,dy=(y-7)/7;if(dx*dx+dy*dy<=.82)P(x,y,(x+y)%9===0?D:y<4?L:M)}});
const runeStone=()=>pxCanvas('rst14',8,14,(P,R)=>{R(1,1,6,13,'#221f1b');R(2,2,4,11,'#7e776b');R(2,2,4,2,'#a8a090');R(5,4,1,8,'#5c564e')});
function crystal(c,x,y,col,t){const h=Math.sin(t*2)*5;c.save();c.globalCompositeOperation='lighter';glowXY(c,x,y+h,40,col+'77');c.restore();c.save();c.translate(Math.round(x),Math.round(y+h));c.fillStyle='#14101a';c.beginPath();c.moveTo(0,-20);c.lineTo(10,0);c.lineTo(0,20);c.lineTo(-10,0);c.closePath();c.fill();c.fillStyle=col;c.beginPath();c.moveTo(0,-17);c.lineTo(8,0);c.lineTo(0,17);c.lineTo(-8,0);c.closePath();c.fill();c.fillStyle='rgba(255,255,255,.65)';c.beginPath();c.moveTo(0,-15);c.lineTo(4,-2);c.lineTo(0,0);c.lineTo(-3,-2);c.closePath();c.fill();c.restore()}
drawPuz=function(c,z,hv){const done=G.p.puz&&G.p.puz[z.id],T=PZT[z.type],t=G.t,x=z.x,y=z.y;
 drawShadow(c,x,y+4,64);const ds=dais();c.save();c.imageSmoothingEnabled=false;c.drawImage(ds,Math.round(x-69),Math.round(y-24),138,54);c.restore();
 if(!done){c.save();c.globalAlpha=.55+Math.sin(t*2)*.2;c.strokeStyle=T.c;c.lineWidth=2;c.beginPath();c.ellipse(x,y+2,52,17,0,0,TAU);c.stroke();c.fillStyle=T.c;for(let i=0;i<8;i++){const a=i/8*TAU+t*.4;c.fillRect(Math.round(x+Math.cos(a)*52)-2,Math.round(y+2+Math.sin(a)*17)-2,4,4)}c.restore()}
 const rs=runeStone();for(const [dx,dy] of [[-58,-6],[58,-6],[-40,14],[40,14]]){c.save();c.imageSmoothingEnabled=false;c.drawImage(rs,Math.round(x+dx-8),Math.round(y+dy-28),16,28);c.restore();if(!done){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.6+Math.sin(t*3+dx)*.3;c.fillStyle=T.c;c.fillRect(Math.round(x+dx-1),Math.round(y+dy-20),3,6);c.restore()}}
 drawProp(c,'pillar',x,y-4,1.05,done?.7:null);
 if(!done)crystal(c,x,y-226,T.c,t);
 if(hv||(!done&&Math.hypot(G.p.x-x,G.p.y-y)<260)){c.save();c.font='bold 13px "Alegreya Sans",sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#000';const s=done?'Çözülmüş Mühür':'Kadim Mühür: '+T.n;c.strokeText(s,x,y-262);c.fillStyle=done?'#9a9080':T.c;c.fillText(s,x,y-262);c.restore()}};
// büyük şehirlerde sütunlu cadde
{const _bt=buildTowns;buildTowns=function(o){const w=_bt.apply(this,arguments);try{const C=o.camp,t=C.tier||0;if(t>=1){const P=C._p,pr=P.pr;for(const sx of [-1,1])for(const k of [0,1,2]){const x=C.x+sx*58,y=C.y-pr-70-k*120;if(y<C.y-P.B+120)continue;o.obs.push({x,y,k:'pillar',s:1,r:12})}
 for(const sx of [-1,1])for(const sy of [-1,1])o.obs.push({x:C.x+sx*(pr+26),y:C.y+sy*58,k:'pillar',s:.95,r:12})}}catch(e){}return w}}
