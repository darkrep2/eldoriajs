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
