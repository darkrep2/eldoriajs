/* Eldoria progression, professions and late adjustments.
   Classic global scripts concatenated in their original execution order.
   Do not reorder sections or add a top-level strict directive. */

/* =======================================================================
   MODULE: js/features/player/save-and-progression-patches.js
   ======================================================================= */
/* ==== Eldoria 7.5: kalıcı etkiler, bölge görevleri, ganimet ve ekonomi ==== */

/* ---------- 1) KALICI ETKİLER: ölüm cezası gerçek zamanla akar ---------- */
if(!SAVEF.includes('deathUntil'))SAVEF.push('deathUntil','deathCount');
const deathActive18=p=>!!(p&&p.deathUntil>Date.now());
const deathLeft18=p=>deathActive18(p)?Math.max(0,Math.ceil((p.deathUntil-Date.now())/1000)):0;

{
 const _restore=restorePlayer;
 restorePlayer=function(o){
  const p=_restore.apply(this,arguments);
  // Eski oturum biçiminden kalan süre varsa gerçek zamanlı sona erişe çevir.
  if(!p.deathUntil&&p.deathT){
   const left=Math.max(0,p.deathT-(p.play||0));
   if(left)p.deathUntil=Date.now()+left*1000;
   delete p.deathT;
  }
  if(p.deathUntil&&p.deathUntil<=Date.now())p.deathUntil=0;
  recalc(p);
  return p;
 };
}
{
 const _respawn=respawn;
 respawn=function(){
  const p=G.p,r=_respawn.apply(this,arguments);
  if(p&&p.deathT){
   const left=Math.max(1,p.deathT-(p.play||0));
   p.deathUntil=Date.now()+left*1000;
   delete p.deathT;
   recalc(p);
   saveGame();
  }
  return r;
 };
}
{
 const _recalc=recalc;
 recalc=function(p){
  const r=_recalc.apply(this,arguments);
  if(p&&p.deathUntil){
   if(p.deathUntil>Date.now()){
    p.atk=Math.round(p.atk*.8);
    p.def=Math.round(p.def*.8);
   }else p.deathUntil=0;
  }
  return r;
 };
}
{
 const _list=mapBuffList;
 mapBuffList=function(){
  const L=_list.apply(this,arguments),p=G.p,left=deathLeft18(p);
  if(left)L.unshift({ic:'☠',c:'#ff6b62',n:'Dirilme Hastalığı',v:'-%20 saldırı ve savunma',t:left,src:'Yenilgi · gerçek zamanlı'});
  return L;
 };
}
setInterval(()=>{
 try{
  const p=G.p;
  if(p&&p.deathUntil&&p.deathUntil<=Date.now()){
   p.deathUntil=0;recalc(p);saveGame();if(G.scene==='play')toast('Dirilme Hastalığı geçti.');
  }
 }catch(e){console.warn('[death timer]',e)}
},1000);

// Harita yemekleri, sunak etkileri ve içecekler bölge değişiminde korunur.
// Etki uygulandığı anda kaydet; mevcut süreler oyun içi zamanda azalmaya devam eder.
{
 const _mb=mapBuff;
 mapBuff=function(){const r=_mb.apply(this,arguments);saveGame();return r};
}
{
 const _ss=slotSet;
 slotSet=function(){const r=_ss.apply(this,arguments);saveGame();return r};
}

/* ---------- 2) WOW TARZI KAYNAK ÇUBUĞU ---------- */
{
 const _hud=updHUD;
 updHUD=function(){
  const r=_hud.apply(this,arguments);
  try{
   const p=G.p,C=p&&CLS[p.cls],bar=$('mpf')&&$('mpf').parentElement;
   if(bar&&C){
    bar.classList.remove('rage','energy');
    if(C.res==='Öfke'||C.res==='Kan')bar.classList.add('rage');
    else if(C.res==='Enerji')bar.classList.add('energy');
   }
  }catch(e){}
  return r;
 };
}

/* ---------- 3) NADİRLİK: üst kademeler seviye kapılı ---------- */
// 0 Sıradan, 1 Kaliteli, 2 Nadir, 3 Destansı/Çok Nadir, 4 Efsanevi, 5 Mitik.
rarCap=function(ilvl,rar){
 ilvl=Math.max(1,Math.round(ilvl||1));rar=Math.max(0,Math.min(5,Math.round(rar||0)));
 if(ilvl<20)rar=Math.min(rar,2);
 else if(ilvl<45)rar=Math.min(rar,3);
 else if(ilvl<75)rar=Math.min(rar,4);
 return rar;
};
Object.assign(DROPT,{
 norm:[84,14,1.8,.2,0,0],
 elite:[0,65,30,4.5,.5,0],
 rare:[0,8,62,27,3,0],
 fb:[0,15,60,22,3,0],
 boss:[0,10,58,27,5,0],
 gob:[0,20,55,22,3,0],
 mimic:[0,55,35,9,1,0],
 wb:[0,0,15,55,25,5]
});
{
 const _gen=genItem;
 genItem=function(ilvl,rar,slot,cls,opt){
  const capped=rarCap(ilvl,rar);
  return _gen.call(this,ilvl,capped,slot,cls,opt);
 };
}
// Nadir yaratıklar çok seyrek görünür; karşılığında bir adet iyi, seviyeye uygun ganimet bırakır.
{
 const _rare=spawnRare;
 spawnRare=function(){
  if(Math.random()>.75)return;
  return _rare.apply(this,arguments);
 };
}

/* ---------- 4) MAĞAZA / TAMİR / SATIŞ EKONOMİSİ ---------- */
genShop=function(){
 const Zn=G.Z,p=G.p,lv=cl(p.lvl,Zn.lv[0],Zn.lv[1]+2);
 G.shop=[];
 const slots=['weapon','offhand','helm','chest','legs','boots','gloves','ring','amulet','weapon','chest','ring'];
 for(let i=0;i<slots.length;i++){
  const rar=rollW([58,32,9,1,0,0]);
  const it=genItem(cl(lv+ri(-1,1),1,110),rar,slots[i],p.cls);
  it.price=Math.round(it.value*(it.rar>=3?6.5:5));
  G.shop.push(it);
 }
};

/* ---------- 5) GÖREV ZİNCİRLERİ: aynı şablon arka arkaya dönmesin ---------- */
const QUEST_ARCS18=[
 {ev:'night',n:5,t:'Gece Devriyesi',d:z=>z+' karanlığa gömülünce tehlike büyüyor. Gece ortaya çıkan beş yaratığı durdur.'},
 {ev:'gather',n:6,t:'Sınır İkmali',d:z=>'Kampın erzakı azaldı. '+z+' çevresinden altı kez kaynak topla.'},
 {kind:'chest',n:3,t:'Kayıp Erzak Sandıkları',d:z=>'Eski keşif birliğinin '+z+' içinde bıraktığı üç sandığı bulup aç.'},
 {ev:'craft',n:2,t:'Usta Eli Değmeli',d:z=>'Birliğin ekipmanı yıprandı. '+z+' kampında iki eşya üret.'},
 {ev:'cook',n:2,t:'Birlik İçin Sıcak Yemek',d:z=>'Yol yorgunu muhafızlara destek ol. '+z+' ocağında iki yemek pişir.'},
 {ev:'caravan',n:1,t:'Güvenli Ticaret Yolu',d:z=>z+' yollarındaki ticaret kesildi. Bir kervanı hedefine sağ salim ulaştır.'},
 {ev:'vista',n:2,t:'Haritacıların İsteği',d:z=>'Haritacılar '+z+' için yeni işaretler bekliyor. İki manzara noktasını keşfet.'},
 {ev:'fish',n:3,t:'Suların Bereketi',d:z=>z+' sularından üç balık yakala; kampın erzakına katkı sağla.'}
];
const questArcApply18=(q,a,z)=>{
 if(!q||!a)return;
 delete q.en;delete q.mat;delete q.chance;delete q.ev;delete q.kind;
 q.t=z+' · '+a.t;q.tx=a.d(z);
 if(a.kind){q.kind=a.kind;q.n=a.n}
 else{q.kind='ev';q.ev=a.ev;q.n=a.n}
};
ZONES.forEach((Zn,zi)=>{
 const z=Zn.name,wat=THM[Zn.theme]&&['water','ice','swamp'].includes(THM[Zn.theme].wat);
 const ids=['m2','m4','m5'];
 ids.forEach((suffix,j)=>{
  const q=QS['q'+zi+'_'+suffix];let a=QUEST_ARCS18[(zi*3+j*2)%QUEST_ARCS18.length];
  if(a.ev==='fish'&&!wat)a=QUEST_ARCS18[1];
  questArcApply18(q,a,z);
 });
 const names=['İlk İz','Kıtlık Kanıtı','Seçkin Tehdit','Hazırlık Hattı','Son Engel','Bölge Efendisi'];
 ['m0','m1','m3','m4','m5','m6'].forEach((s,i)=>{
  const q=QS['q'+zi+'_'+s];if(q&&s!=='m4'&&s!=='m5')q.t=z+' · '+names[i];
 });
 // Yan görevler de günlükte birbirinden ayırt edilsin; hedefleri değiştirmeden yerel bağlam ekle.
 for(let i=0;i<6;i++){const q=QS['q'+zi+'_s'+i];if(q)q.t=z+' · '+q.t}
});

// Görevlerdeki elit/gece hedefleri, ilgili düşman gerçekten yenildiğinde ilerler.
{
 const _drops=rollDrops;
 rollDrops=function(f){
  try{
   if(f&&f.elite)qEv('elite',1);
   if(f&&isNight&&isNight())qEv('night',1);
  }catch(e){}
  return _drops.apply(this,arguments);
 };
}


/* ==== v7.6: başlangıç ilerlemesi, ölüm cezası ve kaynak renkleri ==== */
if(!SAVEF.includes('deathResetAt'))SAVEF.push('deathResetAt');

// Ölüm cezası: 30/45/60 sn; 10 dakika ölmeden kalınca seri tamamen sıfırlanır.
{
 const _respawn76=respawn;
 respawn=function(){
  const p=G.p,now=Date.now();
  if(p&&p.deathResetAt&&now>=p.deathResetAt){p.deathCount=0;p.deathResetAt=0}
  const count=Math.min(2,Math.max(0,p&&p.deathCount||0));
  const dur=[30,45,60][count];
  const r=_respawn76.apply(this,arguments);
  if(p){
   p.deathT=0;
   p.deathCount=count+1;
   p.deathUntil=Date.now()+dur*1000;
   p.deathResetAt=Date.now()+10*60*1000;
   recalc(p);saveGame();
   banner('☠ Dirilme Hastalığı',dur+' saniye · -%20 saldırı ve savunma');
  }
  return r;
 };
}
{
 const _restore76=restorePlayer;
 restorePlayer=function(o){
  const p=_restore76.apply(this,arguments),now=Date.now();
  p.deathT=0;
  if(p.deathResetAt&&now>=p.deathResetAt){p.deathCount=0;p.deathResetAt=0}
  if(p.deathUntil&&p.deathUntil<=now)p.deathUntil=0;
  recalc(p);return p;
 };
}
setInterval(()=>{
 try{
  const p=G.p;if(!p)return;let changed=false;
  if(p.deathUntil&&p.deathUntil<=Date.now()){p.deathUntil=0;recalc(p);toast('Dirilme Hastalığı geçti.');changed=true}
  if(p.deathResetAt&&p.deathResetAt<=Date.now()){p.deathResetAt=0;p.deathCount=0;changed=true}
  if(changed)saveGame();
 }catch(e){console.warn('[death reset]',e)}
},1000);

// Normal yaratık XP'si en az 12; seviye ilerledikçe bölge seviyesine göre artar.
xpFor=function(d,L,elite,pl){
 const base=need(Math.max(1,L))/36*(d&&d.xp||1);
 let x=base*(elite?2.2:1)*(d&&d.rare?6:1)*(d&&d.fb?8:1)*(d&&d.boss?2.5:1);
 const diff=(pl||G.p&&G.p.lvl||L)-L;
 if(diff>5)x*=Math.max(.1,1-(diff-5)*.15);
 const floorXP=diff>5?1:(d&&(d.boss||d.fb)?60:12);
 return Math.max(floorXP,Math.round(x));
};

// Ana görevler oyuncuyu ilk bölgenin başında geliştirmeli; yan görevler daha küçük ama anlamlı ödül verir.
ZONES.forEach((Zn,zi)=>{
 for(let i=0;i<=5;i++){
  const q=QS['q'+zi+'_m'+i];if(q)q.xpf=Math.max(q.xpf||0,.65);
 }
 const boss=QS['q'+zi+'_m6'];if(boss)boss.xpf=Math.max(boss.xpf||0,1.1);
 for(let i=0;i<6;i++){
  const q=QS['q'+zi+'_s'+i];if(q)q.xpf=Math.max(q.xpf||0,.4);
 }
});
if(QS.q0_m0)QS.q0_m0.xpf=0.7;

// Öfke/enerji renklerini CSS seçicisine bırakma: dolum elemanına doğrudan uygula.
{
 const _hud76=updHUD;
 updHUD=function(){
  const r=_hud76.apply(this,arguments);
  const p=G.p,C=p&&CLS[p.cls],fill=$('mpf'),bar=fill&&fill.parentElement;
  if(fill&&bar&&C){
   bar.classList.remove('rage','energy');
   let gradient='linear-gradient(180deg,#9bcaff 0%,#347bd8 52%,#17427f 100%)';
   if(C.res==='Öfke'||C.res==='Kan'){
    bar.classList.add('rage');
    gradient='linear-gradient(180deg,#ff9a86 0%,#e33135 52%,#8e171e 100%)';
   }else if(C.res==='Enerji'){
    bar.classList.add('energy');
    gradient='linear-gradient(180deg,#fff18a 0%,#e9b92e 52%,#9a6712 100%)';
   }
   fill.style.setProperty('background',gradient,'important');
  }
  return r;
 };
}

// Yeşilvadi'de kampa yakın yaratıklar ağırlıklı olarak 1-2. seviyede olur.
{
 const _mapEnemy76=makeMapEnemy;
 makeMapEnemy=function(type,x,y,lvl,elite){
  const d=EN[type],Zn=G.Z;
  if(G.zi===0&&d&&!d.boss&&!d.fb&&!d.rare&&!d.evt&&!d.mimic){
   const far=Math.hypot(G.W.boss.x-G.W.camp.x,G.W.boss.y-G.W.camp.y)||1;
   const t=Math.hypot(x-G.W.camp.x,y-G.W.camp.y)/far;
   let w,levels;
   if(t<.55){levels=[1,2,3,4];w=[70,20,8,2]}
   else if(t<.82){levels=[1,2,3,4,5];w=[40,30,18,9,3]}
   else{levels=[1,2,3,4,5,6,7];w=[10,20,24,20,14,8,4]}
   lvl=levels[rollW(w)];
  }
  return _mapEnemy76.call(this,type,x,y,lvl,elite);
 };
}
{
 const _aggro76=aggroR;
 aggroR=function(e,p){
  const r=_aggro76.apply(this,arguments);
  return G.zi===0&&!e.boss&&!e.d.rare?r*.82:r;
 };
}

{
 const _party76=buildPartyCards;
 buildPartyCards=function(){
  const r=_party76.apply(this,arguments);
  try{
   (G.bt&&G.bt.heroes||[]).forEach((u,i)=>{
    const bar=document.querySelector('#hc'+i+' .bar.mp'),fill=bar&&bar.querySelector('i');
    if(!fill)return;
    if(u.res_n==='Öfke'||u.res_n==='Kan')fill.style.setProperty('background','linear-gradient(180deg,#ff9a86 0%,#e33135 52%,#8e171e 100%)','important');
    else if(u.res_n==='Enerji')fill.style.setProperty('background','linear-gradient(180deg,#fff18a 0%,#e9b92e 52%,#9a6712 100%)','important');
   });
  }catch(e){}
  return r;
 };
}


// Önceki düşük XP ayarıyla ilk ana görevi bitirmiş kayıtları 2. seviyeye telafi et.
{
 const _startGame76=startGame;
 startGame=async function(slot){
  const r=await _startGame76.apply(this,arguments);
  const p=G.p;
  if(p&&p.lvl===1&&p.qdone&&p.qdone.includes('q0_m0')){
   addXp(Math.max(1,need(1)-p.xp));
   saveGame();
   toast('Denge güncellemesi: ilk görev XP telafisi uygulandı.');
  }
  return r;
 };
}

/* =======================================================================
   MODULE: js/features/professions/profession-crafting.js
   ======================================================================= */
/* Eldoria 19.0 — meslek ilerlemesi, kaynak katmanları ve atölye arayüzü */
(()=>{
 const tierNames={
  ore:['Bakır Cevheri','Demir Cevheri','Gümüş Cevheri','Altın Cevheri','Mithril Cevheri','Adamantit Cevheri','Yıldız Demiri'],
  herb:['Gümüşyaprak','Kanotu','Ay Çiçeği','Ejder Otu','Ruh Çiçeği','Güneş Çiçeği','Dünya Özü'],
  wood:['Meşe Kütüğü','Kara Çam','Gümüş Huş','Kadim Kök','Dünya Ağacı Dalı','Ay Ağacı Odunu','Yıldız Ağacı Kerestesi']
 };
 Object.keys(tierNames).forEach(k=>{NODEK[k].mats=tierNames[k]});
 const zoneTier19=()=>Math.min(7,1+Math.floor((G.zi||0)/2));
 const oldSpawnNodes=spawnNodes;
 spawnNodes=function(){oldSpawnNodes.apply(this,arguments);for(const n of G.nodes||[])n.tier=Math.min(7,zoneTier19()+(G.zi>=2&&Math.random()<.14?1:0))};
 // Meslekler seviye başına daha sık ilerler; toplama, balıkçılık ve üretim aynı XP eğrisini kullanır.
 profXp=function(k,n,label){
  const P=profGet(k),gain=Math.max(2,Math.round((Number(n)||1)*1.5+3));
  P.xp=(P.xp||0)+gain;let up=false;
  while(P.lv<50&&P.xp>=8+P.lv*7){P.xp-=8+P.lv*7;P.lv++;up=true}
  if(up){toast((label||PROFN[k]||k)+' seviye '+P.lv+'!',true);sfx('n/virix/Item2A',.45)}
 };
 // Yeni kaynaklar yalnızca daha ileri bölgelerde görünür; eski bölgeler bakır/başlangıç otu/odun üretir.
 const oldNodeDraw=drawNode;
 drawNode=function(c,n,hv){oldNodeDraw.apply(this,arguments);if(n&&n.cd<=0&&n.tier>=3){c.save();c.globalAlpha=.8;c.fillStyle=['','#c98b45','#b8c1d1','#f2c85d','#72d7ee','#8e77e8','#d5e6ff','#fff0a5'][n.tier];c.beginPath();c.arc(n.x+18,n.y-42,3+n.tier*.25,0,TAU);c.fill();c.restore()}};
 // İkinci sınıf becerisi ilk seviyede kullanılabilir: başlangıç döngüsü daha dolu hissedilir.
 for(const id of ['w2','r2','g2','l2','k2','d2'])if(SKX[id])SKX[id].lv=1;
 // Eski tarifleri yeni kaynak kademelerine bağla.
 const setNeed=(id,m)=>{const r=RCP.find(x=>x[0]===id);if(r)r[4]=m};
 setNeed('a6',{'Ay Çiçeği':2,'Kara Çam':1});
 setNeed('a7',{'Ejder Otu':1,'Güneş Çiçeği':2});
 setNeed('a8',{'Ejder Otu':1,'Güneş Çiçeği':1});
 setNeed('a9',{'Dünya Özü':2,'Ruh Çiçeği':1});
 setNeed('s2',{'Mithril Cevheri':3});
 setNeed('s3',{'Adamantit Cevheri':3,'Kadim Kök':1});
 setNeed('s4',{'Demir Cevheri':2,'Ay Çiçeği':2});
 setNeed('j2',{'Gümüş Cevheri':3});
 setNeed('j3',{'Adamantit Cevheri':3,'Yıldız Demiri':1});
 setNeed('j4',{'Yıldız Demiri':4,'Ay Ağacı Odunu':2});
 // Simya: seviye ilerledikçe farklı bölgelerin otlarıyla güçlü ve amaca yönelik iksirler.
 const addR=(id,name,job,lv,mats,gold,fn,desc)=>RCP.push([id,name,job,lv,mats,gold,fn,desc]);
 addR('a10','Çelik Deri İksiri','alch',24,{'Gümüş Huş':2,'Gümüşyaprak':2},260,p=>mapBuff('def',.28,1500,'Çelik Deri İksiri'),'25 dk · Savunma +%28');
 addR('a11','Fırtına İksiri','alch',32,{'Ejder Otu':2,'Altın Cevheri':1},420,p=>mapBuff('atk',.3,1500,'Fırtına İksiri'),'25 dk · Saldırı +%30');
 addR('a12','Yıldız Özü','alch',40,{'Ruh Çiçeği':2,'Mithril Cevheri':1},700,p=>mapBuff('xp',.35,1800,'Yıldız Özü'),'30 dk · TP +%35');
 addR('a13','Kadim Yaşam İksiri','alch',56,{'Dünya Özü':2,'Yıldız Ağacı Kerestesi':1},1100,p=>{p.pot.elixir++;mapBuff('def',.2,1800,'Kadim Yaşam İksiri')},'Bir takım yenileme iksiri ve 30 dk +%20 can');
 addR('a14','Ejder Kanı','alch',58,{'Dünya Özü':3,'Yıldız Demiri':1},1800,p=>mapBuff('atk',.42,2100,'Ejder Kanı'),'35 dk · Saldırı +%42');
 // Demircilik: yalnızca taş değil, ilerleyen kademelerde kalıcı/işlevsel zanaat ürünleri.
 addR('s5','Gümüş Güçlendirme Taşı ×8','smith',24,{'Gümüş Cevheri':4,'Gümüş Huş':1},240,p=>addMat('Güçlendirme Taşı',8),'8 Güçlendirme Taşı');
 addR('s6','Altın Güçlendirme Taşı ×12','smith',32,{'Altın Cevheri':4,'Kadim Kök':2},520,p=>addMat('Güçlendirme Taşı',12),'12 Güçlendirme Taşı');
 addR('s7','Mithril Koruma Mührü','smith',40,{'Mithril Cevheri':4,'Dünya Ağacı Dalı':2},900,p=>addMat('Koruma Tılsımı',2),'2 Koruma Tılsımı');
 addR('s8','Yıldız Dövmesi Tozu ×3','smith',56,{'Yıldız Demiri':3,'Ay Ağacı Odunu':2},1500,p=>addMat('Şans Tozu',3),'3 Şans Tozu');
 // Mücevhercilik: gerçek gem kademeleri, yeni madenlerle açılır.
 addR('j5','Gümüş Kakmalı Mücevher','jewel',24,{'Gümüş Cevheri':3,'Gümüş Huş':1},260,p=>{const t=pick(Object.keys(GEMT));addMat(gemName(t,2),2)},'2 adet kaliteli mücevher');
 addR('j6','Altın Yontu Mücevheri','jewel',32,{'Altın Cevheri':3,'Ay Çiçeği':2},520,p=>{const t=pick(Object.keys(GEMT));addMat(gemName(t,3),1)},'Kusursuz mücevher');
 addR('j7','Mithril Prizma','jewel',40,{'Mithril Cevheri':3,'Ruh Çiçeği':2},900,p=>{const t=pick(Object.keys(GEMT));addMat(gemName(t,3),2)},'2 adet kusursuz mücevher');
 addR('j8','Yıldız Kalbi','jewel',56,{'Yıldız Demiri':3,'Dünya Özü':2},1600,p=>{const t=pick(Object.keys(GEMT));addMat(gemName(t,4),1)},'Kraliyet mücevheri');
 // Odunculuk artık yalnızca olta ve sap üretmez: kamp ekipmanı, avcı malzemesi ve üst seviye yardımcılar.
 const woodRecipe=(id,n,lv,m,g,d,fx)=>WOODR.push({id,n,t:Math.min(7,Math.max(1,Math.ceil(lv/8))),lv,m,g,d,ok:()=>true,need:()=>true,fx});
 woodRecipe('camp2','Gezgin Kamp Seti',10,{'Kara Çam':4,'Demir Cevheri':2},90,'20 dk · TP +%18 ve savunma +%8',p=>mapBuff('xp',.18,1200,'Gezgin Kamp Seti'));
 woodRecipe('hunterkit','Avcı Donanımı',24,{'Gümüş Huş':5,'Gümüş Cevheri':2,'Kanotu':2},220,'20 dk · Altın +%25 ve saldırı +%10',p=>{mapBuff('gold',.25,1200,'Avcı Donanımı')});
 woodRecipe('wayfarer','Yolcu Erzak Sandığı',32,{'Kadim Kök':5,'Ay Çiçeği':2,'Av Eti':2},420,'Can ve kaynakları yeniler · 25 dk +%15 TP',p=>{p.hp=p.maxHp;p.mp=p.maxMp;mapBuff('xp',.15,1500,'Yolcu Erzak Sandığı')});
 woodRecipe('mooncamp','Ayışığı Kampı',40,{'Dünya Ağacı Dalı':4,'Mithril Cevheri':2,'Ruh Çiçeği':2},780,'30 dk · Saldırı +%20, savunma +%15',p=>{mapBuff('atk',.2,1800,'Ayışığı Kampı')});
 woodRecipe('starcache','Yıldız Ağacı Sandığı',56,{'Yıldız Ağacı Kerestesi':5,'Yıldız Demiri':1,'Dünya Özü':2},1400,'35 dk · TP +%25 ve altın +%25',p=>mapBuff('xp',.25,2100,'Yıldız Ağacı Sandığı'));
 // Üst seviye pişirme: et ve balık kademeleri karakter gelişimine eşlik eder.
 MEAT.push('Gümüşpençe Eti','Yıldız Ejder Eti');
 COOKR.push(
  ['Gümüşpençe Şiş',48,{'Gümüşpençe Eti':2,'Gümüşyaprak':2},null,260,p=>mapBuff('atk',.25,1500,'Gümüşpençe Şiş'),'25 dk · Saldırı +%25'],
  ['Mithril Balık Güveci',40,{'Mithril Cevheri':1,'Kanotu':2},[2,4,2],480,p=>{p.hp=p.maxHp;p.mp=p.maxMp;mapBuff('def',.25,1800,'Mithril Balık Güveci')},'Can/kaynak yeniler · 30 dk +%25 savunma'],
  ['Yıldız Ejder Ziyafeti',56,{'Yıldız Ejder Eti':2,'Dünya Özü':1},[3,4,2],1200,p=>mapBuff('xp',.4,2100,'Yıldız Ejder Ziyafeti'),'35 dk · TP +%40']
 );
 // 5. kademeden sonra da et düşüşü sürsün.
 const oldDrops19=rollDrops;
 rollDrops=function(f){const r=oldDrops19.apply(this,arguments);try{if(f&&!f.added&&f.d&&!G.rift&&nodeTier()>=6){const vk=voxKind(f);if(['beast','boar','dragon','troll'].includes(vk)&&Math.random()<(f.boss?.8:f.elite?.35:.16)){const nm=MEAT[zoneTier19()-1]||MEAT[MEAT.length-1];addMat(nm,f.boss?2:1)}}}catch(e){}return r};
 PROFN.ore='Madencilik';PROFN.herb='Bitkicilik';PROFN.wood='Odunculuk';PROFN.fish='Balıkçılık';PROFN.cook='Aşçılık';PROFN.alch='Simya';PROFN.smith='Demircilik';PROFN.jewel='Mücevhercilik';
 const jobTabs=[['alch','⚗ Simya'],['smith','⚒ Demircilik'],['forge','⚔ Eşya Döv'],['jewel','◆ Mücevher'],['wood','🪵 Odunculuk'],['cook','🍲 Aşçılık']];
 const profKeys=['ore','herb','wood','fish','cook','alch','smith','jewel'];
 const escP=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 function profHeader(){
  let h='<div class="prof19-head"><div><small>ZANAATKÂR DEFTERİ</small><h2>Meslekler ve Atölyeler</h2><p>Topla, işle, ustalaş. Her bölge yeni kaynak ve tarifler getirir.</p></div><div class="prof19-badge">✦ Ustalık Yolu</div></div><div class="prof19-skills">';
  for(const k of profKeys){const P=profGet(k),need=8+P.lv*7,pct=Math.min(100,P.xp/need*100);h+='<div class="prof19-skill"><div class="prof19-skilltop"><b>'+PROFN[k]+'</b><strong>Sv. '+P.lv+'</strong></div><div class="prof19-track"><i style="width:'+pct+'%"></i></div><small>'+Math.floor(P.xp)+' / '+need+' XP</small></div>'}
  return h+'</div>';
 }
 function matLine(mats){return Object.entries(mats||{}).map(([m,n])=>{let have=G.p.mats[m]||0;if(m.startsWith('Balık · ')){const ix=FRAR.findIndex(x=>m.includes(x));if(ix>=0)have=fishHave(G.p,ix,m.includes('+')?4:ix)}return '<span class="'+(have>=n?'ok':'dn')+'">'+n+' × '+escP(m)+' <i>('+have+')</i></span>'}).join('')}
 function recipeCard(name,desc,lv,mats,gold,action,can,locked){
  return '<article class="prof19-card'+(can?' ready':'')+'"><div class="prof19-cardtop"><div><small>GEREKLİ MESLEK SEVİYESİ · '+lv+'</small><h3>'+escP(name)+'</h3></div><span class="prof19-mark">✧</span></div><p>'+escP(desc||'Atölye tarifi')+'</p><div class="prof19-cost">'+matLine(mats)+'<span class="gold">◈ '+fmtN(gold)+' altın</span></div><div class="prof19-cardfoot">'+(locked?'<em>Seviye '+lv+' olduğunda açılır</em>':'<button class="btn sm '+(can?'gold':'')+'" data-act="'+action+'"'+(can?'':' disabled')+'>Üret</button>')+'</div></article>';
 }
 craftHTML=function(){
  const p=G.p,tab=G.crTab||'alch';let h=profHeader()+'<nav class="prof19-tabs">';
  for(const [k,n] of jobTabs)h+='<button class="tab'+(tab===k?' on':'')+'" data-act="crtab:'+k+'">'+n+'</button>';
  h+='</nav><section class="prof19-content">';
  if(tab==='forge'){
   const P=profGet('smith');h+='<div class="prof19-intro"><b>Demirci Ocağı</b><span>Silah ve zırh üretimi · Eşya seviyesi '+craftIlvl()+'</span></div><div class="prof19-grid">';
   for(let t=1;t<=7;t++){const ore=NODEK.ore.mats[t-1],wd=NODEK.wood.mats[t-1],m={[ore]:4,[wd]:2},can=P.lv>=(t-1)*8&&p.gold>=forgeCost(t)&&Object.entries(m).every(([x,n])=>(p.mats[x]||0)>=n);
    h+=recipeCard(['Bakır','Demir','Gümüş','Altın','Mithril','Adamantit','Yıldız'][t-1]+' İşçiliği','Kademe '+t+' · Seviye yükseldikçe daha yüksek nadirlik şansı', (t-1)*8,m,forgeCost(t),'forge:'+t+':weapon',can,P.lv<(t-1)*8);
    h+='<div class="prof19-slots">'+['weapon','offhand','helm','chest','legs','boots','gloves','ring','amulet'].map(s=>'<button class="btn sm" data-act="forge:'+t+':'+s+'"'+(can?'':' disabled')+'>'+SLOTN[s]+'</button>').join('')+'</div>';
   }h+='</div>';
  }else if(tab==='wood'){
   const P=profGet('wood');h+='<div class="prof19-intro"><b>Marangoz Atölyesi</b><span>Olta, toplama aletleri, kamp ekipmanı ve seyahat malzemeleri</span></div><div class="prof19-grid">';
   for(let i=0;i<WOODR.length;i++){const R=WOODR[i];if(!R.ok(p)||!R.need(p))continue;const can=P.lv>=R.lv&&p.gold>=R.g&&Object.entries(R.m).every(([m,n])=>(p.mats[m]||0)>=n);
    h+=recipeCard(R.n,R.d,R.lv,R.m,R.g,'woodc:'+R.id,can,P.lv<R.lv)}
   h+='</div>';
  }else if(tab==='cook'){
   const P=profGet('cook');h+='<div class="prof19-intro"><b>Aşçı Ocağı</b><span>Balık ve av etini uzun süreli karakter güçlendirmelerine dönüştür</span></div><div class="prof19-grid">';
   COOKR.forEach((R,i)=>{const can=cookOk(p,R),need=Object.assign({},R[2]);if(R[3])need[(R[3][0]===R[3][1]?'Balık · '+FRAR[R[3][0]]:'Balık · '+FRAR[R[3][0]]+'+')]=R[3][2];h+=recipeCard(R[0],R[6],R[1],need,R[4],'cook:'+i,can,P.lv<R[1])});
   h+='</div>';
  }else{
   const key=tab==='smith'?'smith':tab,L=RCP.filter(r=>r[2]===key),P=profGet(key);
   h+='<div class="prof19-intro"><b>'+({alch:'Simya Laboratuvarı',smith:'Demirci Tezgâhı',jewel:'Mücevher Tezgâhı'}[tab]||'Atölye')+'</b><span>Meslek seviyesi yükseldikçe yeni tarifler açılır</span></div><div class="prof19-grid">';
   for(const R of L){const can=P.lv>=R[3]&&p.gold>=R[5]&&Object.entries(R[4]).every(([m,n])=>(p.mats[m]||0)>=n);h+=recipeCard(R[1],R[7],R[3],R[4],R[5],'craft:'+R[0],can,P.lv<R[3])}
   h+='</div>';
  }
  h+='</section><p class="prof19-foot">Kaynak kademeleri bölge ilerlemesine bağlıdır: Yeşilvadi bakır ve temel bitkilerle başlar; sonraki bölgeler demir, gümüş, altın ve daha nadir özler sunar.</p>';
  return h;
 };
})();

/* =======================================================================
   MODULE: js/features/quests/reward-adjustments.js
   ======================================================================= */
/* Eldoria 7.7 — görev ödülü dengesi ve ölüm bildirimi */
(()=>{
 const _banner20=banner;
 banner=function(title,sub){
  if(String(title||'').includes('Dirilme Hastalığı')){toast('☠ Dirilme Hastalığı · '+String(sub||''));return}
  return _banner20.apply(this,arguments);
 };
 const _qReward20=qReward;
 qReward=function(q){
  const gear=!!(q&&(Number(q.item)>0||/^q\d+_m[024]$/.test(q.id)));
  const clean=q?Object.assign({},q,{item:0}):q;
  let s=_qReward20.call(this,clean);
  if(gear)s+=', seviye uyumlu ekipman';
  return s;
 };
 const _turnQ20=turnQ;
 turnQ=function(id){
  const p=G.p,q=QS[id];if(!p||!q||!qReady(id))return _turnQ20.apply(this,arguments);
  const milestone=/^q\d+_m[024]$/.test(id),oldItem=q.item,oldGen=genItem;
  const cap=p.lvl<8?0:p.lvl<15?1:p.lvl<25?2:p.lvl<40?3:p.lvl<60?4:5;
  const requestedItem=Number(q.item)||0;
  q.item=requestedItem?Math.max(1,Math.min(requestedItem,Math.max(1,Math.min(2,cap)))):0;
  if(milestone)q.item=0;
  genItem=function(ilvl,rar,slot,cls,opt){
   if(p.lvl<10&&(!slot||slot==='weapon'))slot=pick(['helm','chest','legs','boots','gloves','ring','amulet','offhand']);
   return oldGen.call(this,Math.min(Math.max(1,Number(ilvl)||1),p.lvl+1),Math.min(Math.max(0,Number(rar)||0),Math.min(2,cap)),slot,cls,opt);
  };
  try{_turnQ20.apply(this,arguments)}finally{genItem=oldGen;q.item=oldItem}
  if(milestone){
   const slots=p.lvl<10?['helm','chest','legs','boots','gloves','ring','amulet','offhand']:['weapon','helm','chest','legs','boots','gloves','ring','amulet','offhand'];
   const weights=p.lvl<10?[2,2,2,2,2,1,1,1]:[1,2,2,2,2,2,1,1,1];
   const slot=slots[rollW(weights)];
   const rar=Math.min(1,cap),it=oldGen.call(this,Math.min(Math.max(1,q.lv+1),p.lvl+1),rar,slot,p.cls);
   giveItem(it);toast('Görev ekipmanı: <span style="color:'+RAR[it.rar].c+'">'+it.name+'</span>',true);saveGame();
  }
 };
})();

/* =======================================================================
   MODULE: js/features/world/settlement-layout-overrides.js
   ======================================================================= */
/* Eldoria 7.9 — yerleşimlerin işlevsel ve görsel mahalle revizyonu */
(()=>{
 const near=(x,y,a,b,rx,ry)=>((x-a)/rx)**2+((y-b)/ry)**2<=1;
 townPlan=function(c){const t=c.tier||0,r=c.r,A=r+120,B=Math.round((r+120)*.76),cx=c.x,cy=c.y,ST=[];
  ST.push([cx-58,cy-B-250,cx+58,cy+B+230],[cx-A-240,cy-58,cx+A+240,cy+58],[cx-190,cy-190,cx+190,cy+190]);
  if(t>=1)ST.push([cx-A-60,cy-B-55,cx+A+60,cy-B+15],[cx-A-60,cy+B-15,cx+A+60,cy+B+55]);
  return {A,B,pr:t===0?160:t===1?195:235,ST,t};
 };
 vilPlan=function(v){const x=v.x,y=v.y,ST=[];ST.push([x-500,y-38,x+500,y+38],[x-38,y-220,x+38,y+220]);return {ST,C:[]}};
 townGround=function(x,y,camp,vils){const P=camp._p||(camp._p=townPlan(camp));for(const q of P.ST)if(x>q[0]&&x<q[2]&&y>q[1]&&y<q[3])return true;
  if(near(x,y,camp.x,camp.y,P.A+100,P.B+100))return true;
  for(const v of vils){if(Math.abs(x-v.x)>600||Math.abs(y-v.y)>500)continue;const V=v._p||(v._p=vilPlan(v));for(const q of V.ST)if(x>q[0]&&x<q[2]&&y>q[1]&&y<q[3])return true}return false};
 buildTowns=function(o){
  const {camp,villages,obs,lights,gdeco,T,R,zi,Zn}=o,tier=camp.tier||0,cx=camp.x,cy=camp.y,r=camp.r;
  const P=camp._p||(camp._p=townPlan(camp)),{A,B,pr}=P,rects=[],npcPos={},bd=T.bld||'timber';
  const b=n=>{for(const k of ['tb_'+bd+'_'+n,'tb_timber_'+n,'tb_stone_'+n])if(WA.props[k])return k;return null};
  const dims=k=>WA.props[k]?[WA.props[k][2],WA.props[k][3]]:[64,64];
  const inTown=(x,y)=>near(x,y,cx,cy,A+160,B+150)||villages.some(v=>Math.hypot((x-v.x)*.9,y-v.y)<550);
  // Yerleşim içindeki eski rastgele dekor ve binaları temizle; yol dışı ağaçlar kontrollü geri eklenir.
  for(let i=gdeco.length-1;i>=0;i--){const q=gdeco[i];if(inTown(q[1],q[2])&&/tree|pine|bush|oak|birch|willow|spruce|flower|grass|rock|stone/i.test(q[0]))gdeco.splice(i,1)}
  for(let i=obs.length-1;i>=0;i--){const q=obs[i];if(!q.way&&inTown(q.x,q.y))obs.splice(i,1)}
  const free=(x,y,w,h,pad=10)=>!rects.some(q=>x-w/2<q[2]+pad&&x+w/2>q[0]-pad&&y-h<q[3]+pad&&y>q[1]-pad);
  const building=(k,x,y,s=1)=>{if(!k||!WA.props[k])return false;const [w0,h0]=dims(k),w=w0*s,h=h0*s;if(!free(x,y,w,h,12))return false;
   const box=[x-w/2,y-h,x+w/2,y];rects.push(box);obs.push({x,y,k,s,box:[x-w/2+5,y-Math.min(h*.5,115),x+w/2-5,y-2]});return true};
  const prop=(k,x,y,s=1,rad=10)=>{if(!WA.props[k])return false;const [w0,h0]=dims(k),w=w0*s,h=Math.min(h0*s,48);if(!free(x,y,w,h,5))return false;rects.push([x-w/2,y-h,x+w/2,y]);obs.push({x,y,k,s,r:rad});return true};
  const set=(role,x,y)=>npcPos[role]=[Math.round(x),Math.round(y)];
  const lamp=(x,y)=>{if(prop('td_lamp',x,y,1.25,5))lights.push({x,y:y-48,r:100})};
  const roadDeco=(k,x,y,s=1)=>{if(WA.props[k])gdeco.push([k,x,y,s])};
  const houseSet=tier===0?['tc_cot_a','tc_cot_b','tc_cot_c','tc_cot_d','tc_long_e','tc_long_f']:
   tier===1?[b('house_cottage'),b('house_croft'),b('house_gable'),b('house_lane'),b('house_tall')]:
   [b('house_manor'),b('house_tall'),b('house_wide'),b('house_row'),b('house_gable')];
  const house=(k,x,y,s)=>building(k,x,y,s||(/^tc_/.test(k)?1: tier===2?1.2:1.08));
  const plaza=tier===0?165:tier===1?205:245;
  // Meydan: tek odak noktası, geniş yaya boşluğu.
  prop(tier===0?'td_well_roof':b('fountain'),cx,cy-30,tier===0?1.45:1.3,25);
  prop('td_bench',cx-112,cy+94,1.2,8);prop('td_bench',cx+112,cy+94,1.2,8);
  for(const dx of [-155,155])for(const dy of [-105,105])lamp(cx+dx,cy+dy);
  prop(b('board'),cx-68,cy-plaza-22,1.6,8);set('bounty',cx-112,cy-plaza+26);
  prop(b('board'),cx+68,cy-plaza-22,1.6,8);set('quest',cx+112,cy-plaza+26);
  // Kuzey: idare binası / saray ve kule muhafızı. NPC binanın önünde, yaklaşım yolu açık.
  const hall=tier===2?b('hall_great'):tier===1?b('hall_long')||b('hall'):b('hall');
  building(hall,cx,cy-B+150,tier===2?1.32:tier===1?1.35:1.15);
  // Batı: önemli, yenilenen mağaza. Han binası kullanılmıyor.
  const market=tier===2?b('auction_great'):b('auction_great')||b('auction');
  building(market,cx-A+145,cy-100,tier===0?1.12:1.2);set('shop',cx-A+145,cy-34);
  prop('td_stand',cx-A+260,cy-90,1.15,12);prop('td_crate',cx-A+260,cy-42,1,8);
  // Doğu: demirhane ve açıkça görülen örs alanı.
  building(tier===0?b('smithy'):b('smithy_great'),cx+A-145,cy-100,tier===0?1.35:1.22);
  set('smith',cx+A-145,cy-30);prop('td_anvil',cx+A-255,cy-75,1.25,8);prop('td_rack',cx+A-255,cy-25,1.15,8);
  // Güneydoğu: meslek loncası / atölye. Meslek NPC'leri tezgâh arkasında değil, giriş önünde.
  const workshop=tier===2?b('auction_great'):b('hall_long')||b('hall');
  building(workshop,cx+A-145,cy+plaza+155,tier===0?1.05:1.15);
  set('craft',cx+A-145,cy+plaza+235);set('side',cx+A-50,cy+plaza+235);set('gear',cx+A-240,cy+plaza+235);set('lockm',cx+A-320,cy+plaza+235);
  for(let i=0;i<3;i++){prop('td_table',cx+A-265+i*95,cy+plaza+100,1.1,10);prop('td_firewood',cx+A-265+i*95,cy+plaza+75,1,8)}
  // Güneybatı: tapınak ve hikâye NPC'si.
  building(tier===2?b('chapel_great'):b('chapel'),cx-A+145,cy+B-65,tier===0?1.2:1.35);
  set('lore',cx-A+145,cy+B+8);set('ally',cx+25,cy+B+8);
  // Rift / Sonsuz Kule NPC'si özel kule yapısının girişinde durur.
  building(b('tower'),cx-A+145,cy+B-265,tier===0?1.35:1.55);set('rift',cx-A+145,cy+B-180);
  // Kervanbaşı: tek, kompakt kervan alanı. At arabası NPC'nin hemen arkasında; samanlık dekoru da bu alana ait.
  set('caravan',cx+A+145,cy+plaza+10);
  prop('td_wagon',cx+A+145,cy+plaza-95,1.25,24);
  prop('td_hay_bales',cx+A+250,cy+plaza-80,1.05,12);prop('barrel',cx+A+245,cy+plaza-25,1,8);
  // Konut mahalleleri: yolun iki yanında hizalı, evlerin önünde bahçe/çit ve küçük yaşam detayları.
  const rows=tier===0?2:tier===1?3:4,cols=tier===0?5:6;
  for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
   const side=row%2===0?-1:1,x=cx-A+100+col*((2*A-200)/(cols-1)),y=cy+side*(plaza+180+Math.floor(row/2)*165);
   const k=houseSet[(row*cols+col+zi)%houseSet.length];house(k,x,y);
   if((row+col)%2===0){prop('td_trough',x+42,y+18,.85,7);prop('td_firewood',x-42,y+18,.9,7)}
  }
  // Kırsal görünüm: kasaba kenarında tarla ve çit; ağaçlar bina/NPC arkalarını kapatmayacak dış halkada.
  if(tier===0){
   for(const side of [-1,1]){const fx=cx+side*(A+235),fy=cy+B*.45;
    for(let i=0;i<6;i++)for(let j=0;j<4;j++)roadDeco('wheat',fx+i*34,fy+j*28,1);
    for(let i=0;i<4;i++){const x=fx+i*62;obs.push({x,y:fy-18,k:'w14_f',s:1,box:[x-28,fy-26,x+28,fy-17]});obs.push({x,y:fy+104,k:'w14_f',s:1,box:[x-28,fy+96,x+28,fy+104]})}
    prop('scarecrow',fx+205,fy+45,1,6);prop('td_hay_round',fx-25,fy+118,1,10);
   }
  }else{
   const wall=tier===1?'tb_stone_pier':'tb_stone_pier_tall';
   for(let x=cx-A;x<=cx+A;x+=64){if(Math.abs(x-cx)<125)continue;obs.push({x,y:cy-B,k:wall,s:1,box:[x-28,cy-B-16,x+28,cy-B]});obs.push({x,y:cy+B,k:wall,s:1,box:[x-28,cy+B-16,x+28,cy+B]})}
   for(let y=cy-B;y<=cy+B;y+=48){if(Math.abs(y-cy)<110)continue;obs.push({x:cx-A,y,k:wall,s:1,box:[cx-A-12,y-20,cx-A+12,y+20]});obs.push({x:cx+A,y,k:wall,s:1,box:[cx+A-12,y-20,cx+A+12,y+20]})}
   building(b('tower'),cx-A,cy-B,1.25);building(b('tower'),cx+A,cy-B,1.25);
   // Kule NPC'si ön girişinde, ağaç/duvar arkasında değil.
   set('tower',cx,cy-B+55);
  }
  // Yerleşim kenarındaki ağaç kümeleri yalnızca doğal sınır oluşturur; merkez ve NPC görüş hattı boş kalır.
  const treeKeys=Object.keys(WA.props).filter(k=>/^(tree|pine|oak|birch|spruce|willow)/i.test(k));
  if(treeKeys.length)for(let side of [-1,1])for(let i=0;i<8;i++){const k=treeKeys[(i+zi)%treeKeys.length],x=cx+side*(A+310+(i%2)*34),y=cy-B+60+i*95;roadDeco(k,x,y,1.05)}
  // Köyler: küçük, işlevi anlaşılır kümeler; köy tüccarı önünde gerçek ticarethane.
  const vnpcs=[];
  villages.forEach((v,vi)=>{
   const vx=v.x,vy=v.y,ty=v.ty||0,nm=VILN[(zi*3+vi*7)%VILN.length];v.name=nm;
   const villageHomes=tier===0?['tc_cot_a','tc_cot_b','tc_cot_c','tc_cot_d']:houseSet;
   prop(tier===0?'td_well_roof':'td_well_ring',vx,vy-28,1.2,18);
   for(let i=0;i<6;i++){const side=i<3?-1:1,col=i%3,k=villageHomes[(i+vi+ty)%villageHomes.length];house(k,vx+(col-1)*170,vy+side*145)}
   // Yerel pazar dükkânı, tezgâhlar arka planda değil binanın önünde.
   const localMarket=b('auction')||b('auction_great');building(localMarket,vx+265,vy-45,1.0);
   prop('td_stand',vx-260,vy-50,1.05,12);
   const eid='el'+zi+'_'+vi,iid='in'+zi+'_'+vi,sid='vs'+zi+'_'+vi;
   const elder=[vx-48,vy+60],innPos=[vx+55,vy+60],shopPos=[vx+265,vy+24];
   npcPos[eid]=elder;npcPos[iid]=innPos;npcPos[sid]=shopPos;v.ids=[eid,iid,sid];
   if(ty===0||ty===2){const fx=vx+(ty===0?1:-1)*390,fy=vy+100;for(let i=0;i<5;i++)for(let j=0;j<3;j++)roadDeco('wheat',fx+i*34,fy+j*28,1);prop('scarecrow',fx+170,fy+40,1,6);prop('td_haycover',fx-30,fy+105,1,12);prop('td_woodshed',vx-260,vy+220,1.1,16)}
   else {prop('td_stall'+(vi%4),vx-100,vy+125,1,14);prop('td_stall'+((vi+1)%4),vx+100,vy+125,1,14)}
   vnpcs.push(
    {id:eid,n:ELDN[(zi+vi)%ELDN.length],role:'elder',hi:nm+' köyünün muhtarıyım. Tarlalar, yollar ve çevredeki tehlikeler hakkında benden bilgi alabilirsin.',quests:(Zn.vq&&Zn.vq[vi])||[]},
    {id:iid,n:INNN[(zi+vi)%INNN.length],role:'inn',hi:nm+' köyünün yolcular için dinlenme yerindeyim. Yol haberleri ve sıcak yemek burada bulunur.'},
    {id:sid,n:VSHN[(zi*2+vi)%VSHN.length],role:'shop',hi:'Köyün ticarethanesine hoş geldin. Erzak ve yol ihtiyaçlarını burada bulabilirsin.'}
   );lights.push({x:vx,y:vy-15,r:145});
  });
  vnpcs.push({id:'cv'+zi,n:nm14(600+zi),role:'caravan',quests:['q'+zi+'_car'],hi:'Kervan mallarını güvenle ulaştırmak için yol muhafızlarına ihtiyacım var.'});
  if(Zn.vq&&Zn.vq.length>villages.length&&vnpcs.length){for(let i=villages.length;i<Zn.vq.length;i++)vnpcs[0].quests=vnpcs[0].quests.concat(Zn.vq[i]);for(const id of vnpcs[0].quests)if(QS[id])QS[id].npc=vnpcs[0].id}
  const mapped={},seen={};
  for(const n of Zn.npcs){if(npcPos[n.role]&&!seen[n.role]){mapped[n.id]=npcPos[n.role];seen[n.role]=1}}
  for(const k in npcPos)if(/^(el|in|vs)\d/.test(k))mapped[k]=npcPos[k];
  mapped['cv'+zi]=npcPos.caravan;
  Zn._npcPos=mapped;Zn._vnpcs=vnpcs;camp.name=Zn.name.split(' ')[0]+' '+CITYN[tier];
  lights.push({x:cx,y:cy-10,r:240+tier*60});
  return {x:cx,y:cy+pr-26};
 };
})();
