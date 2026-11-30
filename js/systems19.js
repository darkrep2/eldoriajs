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
