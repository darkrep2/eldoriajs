/* ==== Eldoria: görev yenilemesi ve dünya sistemleri ==== */
/* ---------- 6) GÖREV YENİLEMESİ ---------- */
// tecrübe düşük, görev sayısı yüksek: hızlı geçiş yerine bölgeyi yaşamak
for(const id in QS){const q=QS[id];if(q._x9)continue;q._x9=1;q.xpf=+(q.xpf*(q.boss?.6:.45)).toFixed(3)}
const QEV={elite:'Elit yaratık yen',night:'Gece vakti yaratık yen',puz:'Bölgede bir mühür bulmacası çöz',gather:'Maden, ağaç, ot ya da balık topla',craft:'Zanaat ile bir şey üret',cook:'Ocakta yemek pişir',fish:'Bu bölgede balık tut',vista:'Manzara noktası keşfet',reac:'Savaşta element tepkimesi oluştur'};
const qzh=(zi,i)=>((zi+3)*2654435761+i*97)%1000/1000;
ZONES.forEach((Zn,zi)=>{const L0=Zn.lv[0],L1=Zn.lv[1],lvAt=f=>Math.round(L0+(L1-L0)*f),npc=r=>Zn.npcs.find(n=>n.role===r),qg=npc('quest'),sd=npc('side'),lo=npc('lore')||sd,cr=npc('craft')||lo,sh=npc('shop')||sd,zn=Zn.name;
 const m3=QS['q'+zi+'_m3'],s3=QS['q'+zi+'_s3'];
 if(m3)Object.assign(m3,{kind:'ev',ev:'elite',n:2,en:[],t:'Seçkinlerin Kanı',tx:zn+' yaratıklarının arasında daha iri, daha kurnaz olanlar var. Elitlerden ikisini indir; sürüler başsız kalsın.'});
 if(s3)Object.assign(s3,{kind:'ev',ev:'gather',n:6,en:[],t:'Toprağın Cömertliği',tx:'Kamp ikmal bekliyor. '+zn+' topraklarından 6 kez kaynak topla: maden, ağaç, şifalı ot ya da balık.'});
 const wat=THM[Zn.theme]&&['water','ice','swamp'].includes(THM[Zn.theme].wat);
 const X=[
  [cr,{kind:'ev',ev:'craft',n:2},'Ustanın Çırağı','Atölyede elin alışsın. İki şey üret; ne olduğu fark etmez, emek önemli.',.12,.35,1,0],
  [sd,{kind:'ev',ev:'night',n:6},'Gece Nöbeti','Karanlık çökünce '+zn+' başka bir yere dönüşür. Gece avcılarından 6 tanesini yen.',.3,.5,1.2,1],
  [lo,{kind:'ev',ev:'puz',n:1},'Mühürlü Sır','Bu topraklarda kadim mühürler var. Birini çöz, içindekini bana anlat.',.2,.45,1.2,1],
  [lo,{kind:'ev',ev:'vista',n:2},'Ufkun Ötesi','Haritacılar '+zn+' için yeni çizimler bekliyor. İki manzara noktası keşfet.',.08,.35,1,0],
  [cr,{kind:'ev',ev:'cook',n:2},'Sıcak Bir Kap','Askerler soğuk ekmekten bıktı. Ocakta iki yemek pişir, kampa moral olsun.',.25,.35,1,0],
  [sd,{kind:'ev',ev:'reac',n:5},'Elementlerin Dansı','Islak bir yaratığı şimşekle çarpmak gibi… Savaşta 5 element tepkimesi oluştur.',.5,.5,1.2,1],
  [qg,{kind:'kill',en:[(Zn.fbs&&Zn.fbs[0]||{}).key].filter(Boolean),n:1},'Taht Kavgası','Bölgenin hükümdarlarından biri, '+(Zn.fbs&&Zn.fbs[0]?EN[Zn.fbs[0].key].n.split(',')[0]:'bir saha bossu')+', yolları tutuyor. Yık onu.',.65,.7,1.6,2],
  [sh,{kind:'ev',ev:'fish',n:3},'Kıyıdaki Pazar','Tezgâhım taze balık istiyor. Bu bölgenin sularından 3 balık getir.',.15,.35,1.1,0]];
 let k=0;X.forEach((x,i)=>{const [giver,goal,t,tx,f,xpf,gf,item]=x;if(!giver)return;if(goal.ev==='fish'&&!wat)return;if(goal.kind==='kill'&&!goal.en.length)return;
  if(i<6&&qzh(zi,i)<.22)return; // her bölgede birkaç farklı görev eksik: tekrar hissi azalır
  const id='q'+zi+'_x'+i,min=Math.max(1,lvAt(f));addQ(id,Object.assign({z:zi,npc:giver.id,pre:0,t,tx,min,lv:min,xpf:+(xpf*.45).toFixed(3),gf,item,_x9:1},goal));
  giver.quests=(giver.quests||[]).concat([id]);k++})});
function qEv(k,n){const p=G.p;if(!p||!p.q)return;let ch=0;for(const id in p.q){const q=QS[id];if(q&&q.kind==='ev'&&q.ev===k&&q.z===G.zi&&p.q[id].n<q.n){p.q[id].n=Math.min(q.n,p.q[id].n+(n||1));ch=1}}if(ch)try{renderTracker()}catch(e){}}
{const _da=dailyAdd;dailyAdd=function(k,n){const r=_da.apply(this,arguments);if(k!=='gather'||!G.fish)qEv(k,n);return r}}
{const _fe=fishEnd;fishEnd=function(ok){const r=_fe.apply(this,arguments);if(ok){qEv('fish',1);qEv('gather',1)}return r}}
{const _dc=doCook;doCook=function(){const r=_dc.apply(this,arguments);qEv('cook',1);return r}}
{const _et=exploreTick;exploreTick=function(){const p=G.p,b=p&&p.vistas?Object.keys(p.vistas).length:0;const r=_et.apply(this,arguments);if(p&&p.vistas&&Object.keys(p.vistas).length>b)qEv('vista',1);return r}}
// kabul edilince, bölgede zaten yapılmış keşif/bulmaca sayılır
{const _ac=acceptQ;acceptQ=function(id){const q=QS[id],p=G.p;const r=_ac.apply(this,arguments);if(q&&q.kind==='ev'&&p.q[id]){
 if(q.ev==='vista')p.q[id].n=Math.min(q.n,Object.keys(p.vistas||{}).filter(v=>v.startsWith('vs'+q.z+'_')).length);
 if(q.ev==='puz')p.q[id].n=Math.min(q.n,Object.keys(p.puz||{}).filter(v=>v.startsWith('pz'+q.z+'_')).length)}return r}}

/* ---------- 7) ARANAN CANAVARLAR (panoda kalıcı nadir av sözleşmeleri) ---------- */
{const _gb=genBounties;genBounties=function(){const r=_gb.apply(this,arguments);const p=G.p;if(p.bounty)p.bounty.list=p.bounty.list.filter(b=>b.kind!=='rare');return r}}
function wantedRew(k){const Z=G.Z,lv=Z.lv[1];return {g:Math.round((120+lv*55)*3),tok:10+Math.floor(lv/10),xp:Math.round(need(Math.max(1,G.p.lvl))*.12)}}
function wantedHTML(){const p=G.p,Z=G.Z;if(!Z.rare||!Z.rare.length)return '';p.wanted=p.wanted||{};
 let h='<div class="wtd"><h5>☠ Aranan Canavarlar <small class="mt">nadir görünürler; bulursan avla, kanıtını getir</small></h5><div class="wtdl">';
 for(const k of Z.rare){const d=EN[k],got=(p.rareK||{})[k]||0,done=p.wanted[k],R=wantedRew(k);
  h+='<div class="wtc'+(done?' done':got?' ready':'')+'"><div class="wtp">'+'<b>☠</b>'+'</div><div class="wtt"><b>'+d.n.split(',')[0]+'</b><small>'+(d.n.split(',')[1]||'').trim()+'</small><span class="gold">'+fmtN(R.g)+' altın · '+R.tok+' Şeref Nişanı · Destansı eşya</span></div>'+
   (done?'<span class="ok">✓ Ödül alındı</span>':got?'<button class="btn sm gold" data-act="wanted:'+k+'">Ödülü Al</button>':'<span class="mt">Aranıyor</span>')+'</div>'}
 return h+'</div></div>'}
{const _bh=bountyHTML;bountyHTML=function(){const h=_bh.apply(this,arguments);return (G.bTab||'ctr')==='ctr'?h+wantedHTML():h}}
{const _a=act;act=function(a){const [k,v]=String(a).split(':');if(k==='wanted'){const p=G.p;p.wanted=p.wanted||{};if(p.wanted[v]||!((p.rareK||{})[v]))return;p.wanted[v]=1;const R=wantedRew(v);p.gold+=R.g;addMat('Şeref Nişanı',R.tok);addXp(R.xp);
 const it=genItem(G.Z.lv[1]+2,rollW([0,0,0,70,27,3]),undefined,p.cls);giveItem(it);banner('☠ Av Tamamlandı',EN[v].n.split(',')[0]);sfx('k2:win',.5);toast('Ödül: '+fmtN(R.g)+' altın, '+R.tok+' Şeref Nişanı, <span style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</span>',true);refreshUI();saveGame();return}return _a.apply(this,arguments)}}
// nadir yaratık ve olay ödülleri daha değerli
{const _rd=rollDrops;rollDrops=function(f){const L=_rd.apply(this,arguments)||[];try{if(f&&f.d&&f.d.rare&&!f.added)L.push(genItem(f.lvl+2,rollW([0,0,20,55,22,3]),undefined,G.p.cls));
 if(f&&f.d&&f.d.evt&&!f.added&&Math.random()<.6)L.push(genItem(f.lvl+1,rollW([0,0,40,45,15,0]),undefined,G.p.cls))}catch(e){}return L}}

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
// ayin yaratığı yenilince ödül
{const _rd2=rollDrops;rollDrops=function(f){const L=_rd2.apply(this,arguments)||[];try{if(f&&f.ritual){dropGem(evLv(f.lvl));addMat('Şans Tozu',1);L.push(genItem(f.lvl+1,rollW([0,0,10,60,27,3]),undefined,G.p.cls))}}catch(e){}return L}}
{const _de=drawEvent;drawEvent=function(c,ev,hv){if(!EVN[ev.k])return _de.apply(this,arguments);const E=EVN[ev.k],t=G.t;
 if(ev.k==='star'){glowXY(c,ev.x,ev.y-8,(hv?90:70)+Math.sin(t*3)*8,'#9fd8ff55');c.save();c.fillStyle='#2a2f3a';c.beginPath();c.ellipse(ev.x,ev.y,30,12,0,0,6.283);c.fill();c.translate(ev.x,ev.y-14);c.rotate(Math.sin(t)*.05);
  c.fillStyle='#dff4ff';c.beginPath();c.moveTo(0,-18);c.lineTo(9,-2);c.lineTo(3,12);c.lineTo(-7,10);c.lineTo(-10,-4);c.closePath();c.fill();c.fillStyle='#7fc8ff';c.beginPath();c.moveTo(0,-18);c.lineTo(9,-2);c.lineTo(0,2);c.closePath();c.fill();c.restore();
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='#bfe8ff';for(let i=0;i<5;i++){const k=(t*.5+i/5)%1;c.globalAlpha=1-k;c.fillRect(ev.x-14+i*7,ev.y-20-k*46,2,2)}c.restore()}
 else if(ev.k==='wounded'){drawShadow(c,ev.x,ev.y,14);drawProp(c,'barrel',ev.x+26,ev.y+2,.9);if(ev.ch)drawChar(c,ev.ch,'hurt',2,5,ev.x,ev.y,1);else{c.fillStyle='#8a5a3a';c.fillRect(ev.x-14,ev.y-8,28,10)}
  c.save();c.globalAlpha=.6+Math.sin(t*4)*.3;c.fillStyle='#ff6a5a';c.fillRect(ev.x-2,ev.y-62,4,12);c.fillRect(ev.x-6,ev.y-58,12,4);c.restore()}
 else if(ev.k==='ambush'){drawShadow(c,ev.x,ev.y,16);drawProp(c,'crate',ev.x,ev.y+2,1.1);drawProp(c,'barrel',ev.x+26,ev.y+6,.9);const alive=(ev.foes||[]).some(e=>G.enemies.includes(e)&&!e.dead);if(!alive)glowXY(c,ev.x,ev.y-14,60+Math.sin(t*3)*6,'#ffd24a44')}
 else if(ev.k==='ritual'){glowXY(c,ev.x,ev.y-20,(hv?100:80)+Math.sin(t*2)*10,'#a060ff44');c.save();c.strokeStyle='#b07aff';c.globalAlpha=.7;c.lineWidth=2;c.beginPath();c.ellipse(ev.x,ev.y,46,18,0,0,6.283);c.stroke();
  for(let i=0;i<5;i++){const a=t*.6+i*1.2566;c.fillStyle='#e0c8ff';c.fillRect(ev.x+Math.cos(a)*46-2,ev.y+Math.sin(a)*18-8,4,8)}c.restore();drawProp(c,'menhir',ev.x,ev.y,.9)}
 label(c,E[0],ev.x,ev.y-74,E[1],11)}}
{const _mt=mapTipHTML;mapTipHTML=function(o){if(o.t==='v'&&o.o&&EVN[o.o.k]){const E=EVN[o.o.k];return '<div class=ttl style="color:'+E[1]+'">'+E[0]+'</div><p>'+E[2]+'</p><p class=mt>Tıkla: etkileş · '+Math.ceil(o.o.t)+' sn sonra kaybolur</p>'}return _mt.apply(this,arguments)}}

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
