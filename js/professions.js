/* ---------- 3) TOPLAMA & ZANAAT ---------- */
const NODEK={ore:{n:'Maden Damarı',ic:'⛏',prop:'rock_grey_tall',c:'#c8d8ff',mats:['Bakır Cevheri','Demir Cevheri','Mithril Cevheri','Adamantit Cevheri','Yıldız Demiri'],sk:'Madencilik'},
 herb:{n:'Şifalı Ot',ic:'✿',prop:'fern',c:'#7be07b',mats:['Gümüşyaprak','Kanotu','Ay Çiçeği','Ejder Otu','Ruh Çiçeği'],sk:'Bitkicilik'},
 wood:{n:'Kadim Ağaç Kütüğü',ic:'⚒',prop:'stump_big',c:'#e0b070',mats:['Meşe Kütüğü','Kara Çam','Gümüş Huş','Kadim Kök','Dünya Ağacı Dalı'],sk:'Oduncu'}};
const nodeTier=()=>Math.min(5,1+Math.floor(G.zi/5));
function profGet(k){const p=G.p;p.prof=p.prof||{};return p.prof[k]||(p.prof[k]={lv:1,xp:0})}
function profXp(k,n,label){const P=profGet(k);P.xp+=n;let up=false;while(P.lv<50&&P.xp>=P.lv*12){P.xp-=P.lv*12;P.lv++;up=true}if(up){toast(label+' seviye '+P.lv+'!',true);sfx('n/virix/Item2A',.45)}}
function spawnNodes(){const W=G.W;G.nodes=[];if(!W)return;const T=nodeTier();for(const k of ['ore','herb','wood'])for(let i=0,t=0;i<14&&t<900;t++){const x=rnd(300,WZ.w-300),y=rnd(260,WZ.h-260);if(blockedAt(x,y,22)||Math.hypot(x-W.camp.x,y-W.camp.y)<W.camp.r+250||(W.towns||[]).some(t=>Math.hypot(x-t.x,y-t.y)<t.r+150))continue;if(G.nodes.some(n=>Math.hypot(n.x-x,n.y-y)<260))continue;G.nodes.push({k,x,y,tier:Math.min(5,T+(Math.random()<.2?1:0)),cd:0});i++}}
let _svT=0;
function p_saveSoon(){clearTimeout(_svT);_svT=setTimeout(()=>saveGame(),1500)}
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
/* ---------- 4) BALIKÇILIK ---------- */
const FISH=[['Gölet Sazanı',0,8],['Gümüş Alabalık',0,14],['Çamur Yayını',0,10],['Benekli Turna',1,30],['Mavi Levrek',1,26],['Ay Balığı',2,90],['Hayalet Somon',2,120],['Ejder Pulu Balık',3,400],['Kraliyet Mersini',3,520],['Altın Sazan',4,2500],['Kadim Leviathan Yavrusu',4,6000]];
function fishSpawn(){G.fspots=[];const W=G.W;if(!W||!W.ponds||!['water','ice','swamp'].includes(W.T.wat))return;for(const pd of W.ponds){if(G.fspots.length>=5)break;for(let t=0;t<40;t++){const a=Math.random()*TAU,x=pd.x+Math.cos(a)*(pd.r+30),y=pd.y+Math.sin(a)*(pd.r*.7+26);if(!blockedAt(x,y,14)){G.fspots.push({x,y,px:pd.x+Math.cos(a)*(pd.r*.6),py:pd.y+Math.sin(a)*(pd.r*.45),cd:0});break}}}}
const fishPrice=n=>{const f=FISH.find(x=>x[0]===n);return f?f[2]:0};
function drawFishSpot(c,s){if(s.cd>0)return;const t=G.t;c.save();c.strokeStyle='rgba(200,240,255,.7)';c.lineWidth=1.5;for(let i=0;i<3;i++){const k=((t*.6+i/3)%1);c.globalAlpha=1-k;c.beginPath();c.ellipse(s.px,s.py,6+k*22,3+k*10,0,0,TAU);c.stroke()}c.restore();
 if(Math.hypot(G.p.x-s.x,G.p.y-s.y)<260){c.save();c.font='bold 12px "Alegreya Sans",sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#000';c.strokeText('🎣 Balık Sürüsü',s.px,s.py-20);c.fillStyle='#bfe8ff';c.fillText('🎣 Balık Sürüsü',s.px,s.py-20);c.restore()}}
/* ---------- 6) BİNEKLER ---------- */
RCP.push(['f1','Balık Yahnisi','alch',3,{'Gölet Sazanı':2},20,p=>mapBuff('def',.12,1200,'Balık Yahnisi'),'20 dk: +%12 savunma'],['f2','Ay Balığı Çorbası','alch',12,{'Ay Balığı':1,'Gümüşyaprak':1},80,p=>mapBuff('xp',.25,1200,'Ay Balığı Çorbası'),'20 dk: +%25 TP'],['f3','Ejder Balığı Ziyafeti','alch',22,{'Ejder Pulu Balık':1,'Ejder Otu':1},300,p=>mapBuff('atk',.2,1500,'Ejder Ziyafeti'),'25 dk: +%20 saldırı']);
/* ---------- MESLEK ANİMASYONLARI ---------- */
const GATHER_ST={
 ore:{tool:'pick',swing:.62,hits:3,lab:'Kazılıyor',snd:['mace','club'],fx:'ore'},
 wood:{tool:'axe',swing:.66,hits:3,lab:'Kesiliyor',snd:['axe','club'],fx:'wood'},
 herb:{tool:'sickle',swing:.5,hits:3,lab:'Toplanıyor',snd:['entangle','magic-faeriefire'],fx:'herb'}};
function nodeStart(n){if(n.cd>0){toast(NODEK[n.k].n+' tükendi, biraz bekle');return}const S=GATHER_ST[n.k],p=G.p;
 const P=profGet(n.k),sw=S.swing*Math.max(.7,1-P.lv*.006);
 G.gather={n,t:0,dur:sw*S.hits,sw,hit:0,S};p.face=n.x<p.x?1:3;G.gFace=p.face;p.mv=false;p.dest=null}
function nodeTickAll(dt){for(const n of (G.nodes||[])){if(n.cd>0)n.cd-=dt;if(n.shk>0)n.shk-=dt}
 const g=G.gather;if(!g)return;const p=G.p;if(p.mv||Math.hypot(p.x-g.n.x,p.y-g.n.y)>90){G.gather=null;return}
 g.t+=dt;const ph=(g.t%g.sw)/g.sw,idx=Math.floor(g.t/g.sw);
 if(ph>=IMPACT[g.S.tool]&&g.hit<=idx&&idx<g.S.hits){g.hit=idx+1;gatherImpact(g)}
 if(g.t>=g.dur){G.gather=null;gatherFinish(g.n)}}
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
let nodeYield=gatherFinish;
// zengin damar: bölgeye girince bazı kaynaklar parlar
{const _sn=spawnNodes;spawnNodes=function(){_sn.apply(this,arguments);for(const n of (G.nodes||[]))if(Math.random()<.12)n.rich=true}}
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
/* ---------- BALIKÇILIK MİNİ OYUNU v2: yumuşak hareket, okunabilir çalımlar, zorluk ---------- */
const FRAR=['Sıradan','Kaliteli','Nadir','Destansı','Efsanevi'],FCOL=['#e8e0d0','#7be07b','#6aaaff','#c07cff','#ffae3a'];
function fishUpdate(){const F=G.fish;if(!F)return;const nd=$('fneedle'),zn=$('fzone'),fi=$('ffish');if(!nd)return;
 nd.style.left=(F.pos*100)+'%';zn.style.left=((F.zc-F.zone/2)*100)+'%';zn.style.width=(F.zone*100)+'%';fi.style.left=(F.zc*100)+'%';fi.style.transform='translate(-50%,-50%) scaleX('+(F.zt>F.zc?-1:1)+')';
 const inZ=Math.abs(F.pos-F.zc)<=F.zone/2;nd.classList.toggle('in',inZ);
 $('fprog').style.width=(Math.max(0,F.prog)*100)+'%';const tk=Math.max(0,1-F.t/F.tmax);$('ftime').style.width=(tk*100)+'%';$('ftime').classList.toggle('low',tk<.3);
 $('fmiss').innerHTML='Kaçırma: '+'<i class="fx'+'"></i>'.repeat(0)+Array.from({length:F.maxMiss},(_,i)=>'<em class="'+(i<F.miss?'on':'')+'">✕</em>').join('');
 const btn=$('fpull');if(btn)btn.classList.toggle('cool',F.cool>0)}
function fishMsg(t,cls){const m=$('fmsg');if(!m)return;m.textContent=t;m.className='fmsg show '+(cls||'');clearTimeout(m._t);m._t=setTimeout(()=>{m.className='fmsg'},700)}
function fishEnd(ok,msg){const F=G.fish;if(!F)return;G.fish=null;closeAll();const s=F.sp,p=G.p;
 if(!ok){s.cd=20;toast(msg);for(let i=0;i<6;i++)G.parts.push({x:s.px+rnd(-8,8),y:s.py,vx:rnd(-30,30),vy:rnd(-60,-20),life:.5,max:.5,col:'#cfefff',sz:2});return}
 const f=F.f;addMat(f[0],1);profXp('fish',3+f[1]*4,'Balıkçılık');s.cd=rnd(60,120);p.fishN=(p.fishN||0)+1;
 if(f[1]>=4){p.fishLeg=(p.fishLeg||0)+1;banner('🐟 '+f[0]+'!','EFSANEVİ BALIK!');sfx('fanfare-short')}
 toast('🐟 '+f[0]+' yakaladın! ('+FRAR[f[1]]+')',true);dailyAdd('gather',1);checkAch();saveGame();
 G.fly.push({ico:'mat_fish',fish:true,x:s.px,y:s.py,tx:p.x,ty:p.y-40,t:0,d:.8,arc:70});ring(s.px,s.py,26,'#bfe8ff',.5);txt(s.px,s.py-30,f[0],FCOL[f[1]],15)}
/* ---------- 5) MESLEKLER: TARİF SİSTEMİ ---------- */
// Tarifle üretilen eşyalar: oyuncu seviyesi+3 eşya seviyesi (kuşanılabilir), nadirlik tabanı, garanti yuva, %10 güçlü statlar.
const RTIER=[{n:'Bakır',r:1},{n:'Demir',r:2},{n:'Mithril',r:2},{n:'Adamantit',r:3},{n:'Yıldız',r:3}];
const RSLOT={weapon:'Silah',offhand:'Yan El',helm:'Miğfer',chest:'Zırh',legs:'Pantolon',boots:'Çizme',gloves:'Eldiven',ring:'Yüzük',amulet:'Kolye'};
const RCPS={};
for(let t=1;t<=5;t++)for(const s in RSLOT){const jw=s==='ring'||s==='amulet';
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
/* ---------------- 7) SES TASARIMI (Kenney CC0, OpenGameArt CC0/CC-BY/CC-BY-SA) ---------------- */
// toplama sesleri: alet türüne göre
{const _gi=gatherImpact;gatherImpact=function(g){const t=g.S&&g.S.tool;const keep=g.S.snd;g.S.snd=[t==='pick'?'k:mine1|mine2|mine3':t==='axe'?'k:chop1|chop2|chop3':'k:herb1|herb2',t==='pick'?'k:mine3':t==='axe'?'k:chop2':'k:herb2'];const r=_gi.apply(this,arguments);g.S.snd=keep;return r}}
/* =====================================================================
   Eldoria v6.2 — balıkçılık (sürüklenen yakalama çubuğu), mini oyunlar,
   meslek animasyonları, savaş sahneleri, yeni ses yönlendirmeleri
   ===================================================================== */

/* ---------------- 1) BALIKÇILIK: basılı tut, yeşil çubuğu balığın üstünde tut ---------------- */
const FMOV=['smooth','smooth','mixed','dart','sinker','floater'];
const FMOVTR={smooth:'Sakin',mixed:'Huysuz',dart:'Fırlayan',sinker:'Dibe Dalan',floater:'Yüzeyci'};
function fishStart(sp){if(sp.cd>0){toast('Burada balık kalmadı, biraz bekle');return}
 const f=fishRoll(),rar=f[1],P=profGet('fish'),lv=P.lv;
 const mv=rar===0?'smooth':pick(rar>=3?['dart','mixed','sinker','floater']:['smooth','mixed','sinker','floater']);
 G.fish={sp,f,rar,mv,diff:22+rar*17-Math.min(12,lv*.3),
  fy:.3,fv:0,ft:.5,ftT:0,               // balık konumu (0 dip, 1 yüzey)
  by:0,bv:0,bh:Math.min(.38,.28+lv*.0025-rar*.012), // yakalama çubuğu
  prog:.28,t:0,intro:1.1,hold:false,in:false,
  tr:Math.random()<.28+lv*.004?{y:.2+Math.random()*.6,p:0,on:false,at:rnd(1.2,3.5),got:false}:null,
  zc:.5,tug:0,_rt:0};
 G.p.face=sp.px<G.p.x?1:3;openPanel('pFish');fishRender();sfx('k2:fsplash',.5);G.fish._last=performance.now();requestAnimationFrame(fishLoop)}
function fishRender(){const F=G.fish,B=$('fishBody');if(!F||!B)return;
 B.innerHTML='<div class="fw"><canvas id="fcv" width="132" height="300"></canvas><div class="fside"><b id="fname" style="color:#e8e0d0">Bir şey oltaya vurdu!</b><small id="fsub">Hazırlan...</small>'+
 '<div class="fhint"><i class="m1"></i><span>Basılı tut: çubuk yükselir<br>Bırak: çubuk batar</span></div><div id="fmsg" class="fmsg"></div></div></div>';
 const cv=$('fcv');const dn=e=>{e.preventDefault();if(G.fish)G.fish.hold=true},up=()=>{if(G.fish)G.fish.hold=false};
 B.onmousedown=dn;B.ontouchstart=dn;window.addEventListener('mouseup',up);window.addEventListener('touchend',up);fishDraw()}
function fishPull(){}
document.addEventListener('keydown',e=>{if(G.fish&&e.code==='Space'){e.preventDefault();e.stopPropagation();G.fish.hold=true}},true);
document.addEventListener('keyup',e=>{if(G.fish&&e.code==='Space')G.fish.hold=false},true);
// içerik çizimi (piksel ölçekli kanvas)
function fishDraw(){const F=G.fish,cv=$('fcv');if(!F||!cv)return;const c=cv.getContext('2d'),W=132,H=300;c.imageSmoothingEnabled=false;c.clearRect(0,0,W,H);
 const X=18,Y=14,CW=58,CH=272;// su sütunu
 // ahşap çerçeve
 c.fillStyle='#3a2414';c.fillRect(X-8,Y-8,CW+16,CH+16);c.fillStyle='#6b4524';c.fillRect(X-6,Y-6,CW+12,CH+12);c.fillStyle='#8a5c30';for(let i=0;i<CH+12;i+=9)c.fillRect(X-6,Y-6+i,CW+12,1);
 c.fillStyle='#2a1a0e';c.fillRect(X-1,Y-1,CW+2,CH+2);
 let g=c.createLinearGradient(0,Y,0,Y+CH);g.addColorStop(0,'#3d8fc4');g.addColorStop(.5,'#1d5a8c');g.addColorStop(1,'#0b2846');c.fillStyle=g;c.fillRect(X,Y,CW,CH);
 // su ışıltısı ve kabarcıklar
 c.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<5;i++){const yy=Y+((G.t*12+i*61)%CH);c.fillRect(X+4+((i*17)%40),yy,10,1)}
 c.fillStyle='rgba(200,235,255,.5)';for(let i=0;i<7;i++){const yy=Y+CH-((G.t*28+i*47)%CH);c.fillRect(X+6+((i*23)%46)+Math.round(Math.sin(G.t*3+i)*2),yy,2,2)}
 // dipte yosun ve kum
 c.fillStyle='#c8a86a';c.fillRect(X,Y+CH-6,CW,6);c.fillStyle='#2d7a3a';for(let i=0;i<6;i++){const sx=X+4+i*10,h=10+((i*7)%9);for(let k=0;k<h;k+=2)c.fillRect(sx+Math.round(Math.sin(G.t*2+k*.3+i)*2),Y+CH-6-k,2,2)}
 // yakalama çubuğu
 const bh=F.bh*CH,by=Y+CH-(F.by*CH)-bh;c.fillStyle=F.in?'rgba(120,235,120,.55)':'rgba(120,235,120,.32)';c.fillRect(X+2,by,CW-4,bh);
 c.fillStyle=F.in?'#b8ffb0':'#7fd27a';c.fillRect(X+2,by,CW-4,3);c.fillRect(X+2,by+bh-3,CW-4,3);c.fillStyle='rgba(255,255,255,.18)';c.fillRect(X+4,by+3,3,bh-6);
 // hazine sandığı
 if(F.tr&&F.tr.on&&!F.tr.got){const ty=Y+CH-F.tr.y*CH;c.fillStyle='#4a2a10';c.fillRect(X+CW/2-8,ty-6,16,12);c.fillStyle='#c8862a';c.fillRect(X+CW/2-7,ty-5,14,4);c.fillStyle='#ffd04a';c.fillRect(X+CW/2-1,ty-2,2,3);
  c.fillStyle='#222';c.fillRect(X+CW/2-9,ty+8,18,3);c.fillStyle='#ffd04a';c.fillRect(X+CW/2-9,ty+8,Math.round(18*F.tr.p),3)}
 // balık (piksel çizim, renk nadirliğe göre)
 const fy=Y+CH-F.fy*CH,fx=X+CW/2,col=FCOL[F.rar],wig=Math.round(Math.sin(G.t*14)*1.5),flip=F.fv<0?1:-1;
 c.save();c.translate(fx,fy);if(F.intro>0)c.globalAlpha=.4;
 const px=(x,y,w,h,cc)=>{c.fillStyle=cc;c.fillRect(x,y,w,h)};
 px(-9,-4,15,8,col);px(-7,-5,11,1,col);px(-7,4,11,1,col);px(6,-3+wig,2,6,col);px(8,-5+wig,3,10,col);px(-9,-2,2,4,'#00000033');px(-6,-2,2,2,'#111');px(-2,-1,6,1,'#ffffff55');px(-3,3,6,1,'#00000040');
 c.restore();
 // ilerleme çubuğu
 const PX=X+CW+16,PW=10;c.fillStyle='#2a1a0e';c.fillRect(PX-2,Y-2,PW+4,CH+4);c.fillStyle='#111';c.fillRect(PX,Y,PW,CH);
 const pr=Math.max(0,Math.min(1,F.prog)),ph=pr*CH;c.fillStyle=pr<.3?'#e8503a':pr<.6?'#f0c040':'#5ad07a';c.fillRect(PX,Y+CH-ph,PW,ph);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(PX,Y+CH-ph,3,ph);
 c.fillStyle='#ffe9b0';c.font='10px EldPix,monospace';c.fillText('★',PX,Y-4)}
function fishLoop(now){const F=G.fish;if(!F||!$('pFish').classList.contains('open')){G.fish=null;return}
 now=now||performance.now();const dt=Math.min(.04,(now-(F._last||now))/1000);F._last=now;F.t+=dt;
 if(F.intro>0){F.intro-=dt;if(F.intro<=0){const n=$('fname'),s=$('fsub');if(n){n.textContent=FRAR[F.rar]+' bir balık';n.style.color=FCOL[F.rar]}if(s)s.textContent='Davranış: '+FMOVTR[F.mv]}}
 // çubuk fiziği
 const acc=F.hold?2.3:-2.0;F.bv+=acc*dt;F.bv=Math.max(-1.6,Math.min(1.6,F.bv));F.by+=F.bv*dt;
 if(F.by<0){F.by=0;F.bv=Math.abs(F.bv)>.25?-F.bv*.45:0}if(F.by>1-F.bh){F.by=1-F.bh;F.bv=0}
 if(F.intro<=0){
  // balık yapay zekâsı: hedef nokta seç, ona ivmeyle git
  F.ftT-=dt;const d=F.diff/100;
  if(F.ftT<=0){let tgt=F.fy+(Math.random()-.5)*(.25+d*.9);
   if(F.mv==='sinker'&&Math.random()<.5)tgt=Math.min(tgt,.08+Math.random()*.25);
   if(F.mv==='floater'&&Math.random()<.5)tgt=Math.max(tgt,.7+Math.random()*.25);
   F.ft=Math.max(.04,Math.min(.96,tgt));F.ftT=(F.mv==='dart'?rnd(.25,.8):F.mv==='smooth'?rnd(1,2):rnd(.4,1.4))*(1.2-d*.6)}
  const k=F.mv==='dart'?5+d*6:F.mv==='smooth'?1.5+d*2:2.5+d*4;
  F.fv+=((F.ft-F.fy)*k-F.fv*(F.mv==='dart'?2:3))*dt*3;F.fy+=F.fv*dt;F.fy=Math.max(.03,Math.min(.97,F.fy));
  F.in=F.fy>=F.by-.01&&F.fy<=F.by+F.bh+.01;
  F.prog+=(F.in?.22*(1.05-F.rar*.06):-.12*(1+F.rar*.1))*dt;
  if(F.in){if(!F._wasIn)sfx('k2:freel',.1);F.tug=.2}else F.tug=0;F._wasIn=F.in;
  // hazine
  const T=F.tr;if(T&&!T.got){T.at-=dt;if(T.at<=0)T.on=true;if(T.on){const inT=T.y>=F.by&&T.y<=F.by+F.bh;T.p=Math.max(0,Math.min(1,T.p+(inT?.45:-.25)*dt));if(T.p>=1){T.got=true;sfx('k:chest',.6);fishMsg('Hazine!','perf')}}}
  F.zc=.5+(F.fy-.5)*.6;
  if(F.prog>=1){fishEnd(true);return}if(F.prog<=0){fishEnd(false,'Balık kaçtı...');return}}
 fishDraw();requestAnimationFrame(fishLoop)}
{const _fe=fishEnd;fishEnd=function(ok,msg){const F=G.fish;if(!F)return;const tr=F.tr&&F.tr.got;const rv=_fe(ok,msg);
 if(ok){sfx('k2:fcatch',.7);if(tr){const p=G.p,g=Math.round(15+p.lvl*6*(1+Math.random()));p.gold+=g;let s='+'+fmtN(g)+' altın';if(Math.random()<.4){addMat(F.f[0],1);s+=' · +1 '+F.f[0]}
   toast('Hazine sandığı: '+s,true)}}else sfx('k2:ffail',.6);return rv}}
/* ---------------- 6) MESLEK ANİMASYONLARI: gerçek LPC aletleri, hazırlık-vuruş-duraklama ritmi ---------------- */
const GTOOL={pick:'w_mace',axe:'w_waraxe',sickle:'w_dagger'};
IMPACT.sickle=.62;
function gatherSprite(p,tool){const ch=p.ch;if(!ch||!ch.L)return null;ch._gt=ch._gt||{};if(ch._gt[tool])return ch._gt[tool].ok?ch._gt[tool].sp:null;
 const L=Object.assign({},ch.L,{vis:(ch.L.vis||[]).filter(v=>v&&!WEAPON_RX.test(v)&&!/^(x_weapon|x_shield)|~(x_weapon|x_shield|w_|sh_)/.test(v)).concat([GTOOL[tool]])});const rec=ch._gt[tool]={ok:false,sp:null};
 (async()=>{try{await preloadLook(L);await Promise.all(lookVids(L).map(v=>IMG[LPCSHEET(v)]&&IMG[LPCSHEET(v)].p));rec.sp=charSprite(L);rec.ok=true}catch(e){}})();return null}
// vuruş ritmi: [kare, faz sonu]
const GRHY=[[0,.12],[1,.26],[2,.52],[3,.57],[4,.62],[5,.84],[0,1]];
const gFrame=ph=>{for(const [f,e] of GRHY)if(ph<e)return f;return 0};
function drawGatherPlayer(c,p){const g=G.gather,dir=G.gFace||3,ph=(g.t%g.sw)/g.sw,tool=g.S.tool;
 const herb=tool==='sickle',sp=herb?bareChar(p.ch):(gatherSprite(p,tool)||bareChar(p.ch));drawShadow(c,p.x,p.y,13);
 const f=gFrame(ph);
 // hazırlıkta hafif geri çekilme, vuruşta öne atılma
 const R=dir===3?1:-1,lean=ph<.52?-ph/.52*2:ph<.66?(ph-.52)/.14*3:3*(1-(ph-.66)/.34);
 drawChar(c,sp,herb?'thrust':'slash',dir,herb?Math.min(7,f+(f>=3?2:0)):f,p.x+R*lean,p.y+(herb&&f>=3?2:0),1);
 if(!herb&&!gatherSprite(p,tool)){const sw=swingAt(tool,ph),h=HAND[sw.f],hx=p.x-32+(R>0?h[0]:64-h[0]),hy=p.y-62+h[1],a=sw.ang*Math.PI/180;drawTool(c,tool,hx,hy,(R>0?a:Math.PI-a)-Math.PI/2,R<0)}
 // vuruş anında parıltı yayı
 if(ph>.57&&ph<.7){const k=(ph-.57)/.13;c.save();c.globalAlpha=(1-k)*.55;c.strokeStyle=tool==='pick'?'#fff2c0':tool==='axe'?'#ffe0b0':'#d8ffd0';c.lineWidth=3-k*2;c.beginPath();
  const cx=p.x+R*14,cy=p.y-30;c.arc(cx,cy,26+k*6,R>0?-1.9:Math.PI+1.9-1.2,R>0?-.7:Math.PI+.7+0,false);c.stroke();c.restore()}
 // döküm çubuğu
 const k=Math.min(1,g.t/g.dur),K=NODEK[g.n.k],w=56,x=Math.round(p.x-w/2),y=Math.round(p.y+12);c.save();c.imageSmoothingEnabled=false;
 c.fillStyle='#120c06';c.fillRect(x-3,y-3,w+6,11);c.fillStyle='#6b4524';c.fillRect(x-2,y-2,w+4,9);c.fillStyle='#0a0806';c.fillRect(x,y,w,5);
 c.fillStyle=K.c;c.fillRect(x,y,Math.round(w*k),5);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(x,y,Math.round(w*k),1);
 for(let i=1;i<g.S.hits;i++){c.fillStyle='#120c06';c.fillRect(x+Math.round(w*i/g.S.hits),y,1,5)}c.restore()}
{const _gi=gatherImpact;gatherImpact=function(g){const r=_gi.apply(this,arguments);try{const n=g.n,last=g.hit>=g.S.hits;
  if(n.k!=='herb')G.shake=Math.max(G.shake||0,last?3.5:2);
  // yerde seken kıymıklar / taş parçaları
  const col=n.k==='ore'?['#7a7f8a','#a0a6b2','#5a5e68']:n.k==='wood'?['#c49058','#8a5a2c','#e2b47a']:['#5fae4a','#9cf09c','#3a7a2a'];
  for(let i=0;i<(last?10:5);i++)G.parts.push({x:n.x+rnd(-8,8),y:n.y-14,vx:rnd(-90,90),vy:rnd(-150,-70),life:rnd(.5,.9),max:.9,col:pick(col),sz:n.k==='herb'?2:3});
  if(n.k==='ore'){for(let i=0;i<6;i++)G.parts.push({x:n.x+(G.p.x<n.x?-10:10),y:n.y-22,vx:rnd(-160,160),vy:rnd(-160,-20),life:.25,max:.25,col:'#fff8d0',sz:2,ng:1})}
  if(last){ring(n.x,n.y-8,22,NODEK[n.k].c,.35);if(n.k==='wood')sfx('k:chop3',.45)}}catch(e){}return r}}
/* ---------------- 7) MARANGOZLUK: odunun kendi atölyesi ---------------- */
if(!SAVEF.includes('rod'))SAVEF.push('rod','toolT');
const WOODR=[];
for(let t=1;t<=5;t++){const wd=NODEK.wood.mats[t-1];
 WOODR.push({id:'rod'+t,n:['Söğüt','Meşe','Huş','Kadim','Dünya Ağacı'][t-1]+' Oltası',t,lv:(t-1)*8,m:{[wd]:3+t*2},g:Math.round(40*t*t+20),d:'Kalıcı: yakalama çubuğu %'+(t*10)+' büyür, balık daha yavaş kaçar',ok:p=>(p.rod||0)<t,need:p=>(p.rod||0)>=t-1,fx:p=>{p.rod=t}});
 WOODR.push({id:'tool'+t,n:['Basit','Sağlam','Usta','Kadim','Efsane'][t-1]+' Alet Sapları',t,lv:(t-1)*8+2,m:{[wd]:4+t*2,[NODEK.ore.mats[t-1]]:2+t},g:Math.round(50*t*t+30),d:'Kalıcı: toplama %'+(t*8)+' hızlanır, fazladan ganimet şansı +%'+(t*4),ok:p=>(p.toolT||0)<t,need:p=>(p.toolT||0)>=t-1,fx:p=>{p.toolT=t}})}
WOODR.push({id:'fire',n:'Kamp Ateşi',t:0,lv:1,m:{[NODEK.wood.mats[0]]:3},g:10,d:'Can ve öfke/mana tamamen dolar · 10 dk +%10 TP',ok:()=>true,need:()=>true,fx:p=>{p.hp=p.maxHp;if(p.mp!=null)p.mp=p.maxMp;mapBuff('xp',.1,600,'Kamp Ateşi');campfireFx()}});
WOODR.push({id:'totem',n:'Avcı Totemi',t:0,lv:12,m:{[NODEK.wood.mats[2]]:4,'Kadim Reçine':1},g:200,d:'15 dk +%30 altın kazancı',ok:()=>true,need:()=>true,fx:p=>mapBuff('gold',.3,900,'Avcı Totemi')});
function campfireFx(){const p=G.p;for(let i=0;i<30;i++)G.parts.push({x:p.x+rnd(-10,10),y:p.y-4,vx:rnd(-20,20),vy:-rnd(40,110),life:rnd(.6,1.2),max:1.2,col:pick(['#ffd04a','#ff8a2a','#ffeb9a','#ff5a1a']),sz:rnd(2,4)|0,ng:1});ring(p.x,p.y,40,'#ffb04a',.6);sfx('k:fire2',.6)}
function woodHTML(){const p=G.p,P=profGet('wood');let h='<p class="mt">Topladığın kütükleri burada işlersin. Marangozluk tarifleri <b>Oduncu</b> mesleğinin seviyesine bağlıdır (şu an '+P.lv+').</p><div class="wdgrid">';
 for(const R of WOODR){if(!R.ok(p))continue;if(!R.need(p))continue;const mats=Object.keys(R.m),has=mats.every(m=>(p.mats[m]||0)>=R.m[m]),can=has&&p.gold>=R.g&&P.lv>=R.lv;
  h+='<div class="wdcard'+(can?'':' no')+'"><b>'+R.n+'</b><small>'+R.d+'</small><div class="wdm">'+mats.map(m=>'<span class="'+((p.mats[m]||0)>=R.m[m]?'ok':'dn')+'">'+icoHTML(matIcon(m),18)+R.m[m]+' '+m+' <i>('+(p.mats[m]||0)+')</i></span>').join('')+'</div>'+
   '<div class="wdf"><span class="gold">'+fmtN(R.g)+' altın</span>'+(P.lv<R.lv?'<em>Oduncu '+R.lv+' gerekir</em>':'<button class="btn sm'+(can?' gold':'')+'" data-act="woodc:'+R.id+'"'+(can?'':' disabled')+'>Üret</button>')+'</div></div>'}
 return h+'</div>'}
{const _ch=craftHTML;craftHTML=function(){const tab=G.crTab||'alch';let h=_ch.apply(this,arguments);
 h=h.replace('</div>','<button class="tab'+(tab==='wood'?' on':'')+'" data-act="crtab:wood">🪵 Marangozluk</button></div>');
 if(tab==='wood'){const i=h.indexOf('<div class="profs">'),j=h.indexOf('</div>',i)+6;return h.slice(0,j)+woodHTML()}return h}}
// olta ve alet sapı etkileri
{const _fs=fishStart;fishStart=function(sp){_fs.apply(this,arguments);const F=G.fish,r=G.p.rod||0;if(F&&r){F.bh=Math.min(.45,F.bh*(1+r*.1));F.rod=r}}}
{const _ns=nodeStart;nodeStart=function(n){_ns.apply(this,arguments);const g=G.gather,t=G.p.toolT||0;if(g&&t){g.sw*=1-t*.08;g.dur=g.sw*g.S.hits}}}
{const _gf=gatherFinish;gatherFinish=function(n){const t=G.p.toolT||0;_gf.apply(this,arguments);if(t&&Math.random()<t*.04){const K=NODEK[n.k],nm=K.mats[n.tier-1];addMat(nm,1);txt(n.x,n.y-80,'+1 '+nm+' (alet ustalığı)','#ffe9a0',13)}}}
// malzeme ipuçları: ne işe yaradığını söyler
const MATUSE={};
NODEK.wood.mats.forEach((m,i)=>MATUSE[m]='Marangozluk (olta, alet sapları, kamp ateşi), tarifle eşya üretimi ve demircide eşya dökümünde kullanılır.');
NODEK.ore.mats.forEach(m=>MATUSE[m]='Tarifle eşya üretimi, güçlendirme taşı, mücevher ve alet saplarında kullanılır.');
NODEK.herb.mats.forEach(m=>MATUSE[m]='Simyada iksir yapımında ve mücevher tariflerinde kullanılır.');
/* ---------------- 12) MİNİ OYUNLAR: kilit açma, örs, kazan ---------------- */
// ortak panel
function mgPanel(){let P=$('pMini');if(!P){P=document.createElement('div');P.id='pMini';P.className='panel';$('ui').appendChild(P)}return P}
let MG=null;
function mgOpen(mode,opt,done0){const npc=G.openNpc;const done=r=>{done0&&done0(r);if(npc&&!$('pMini').classList.contains('open'))setTimeout(()=>{try{openNpc(npc)}catch(e){}},30)};closeAll(true);const P=mgPanel();const T={lock:['Kilit Açma','Kilidin dişlerini tek tek yakala. Maymuncuk dişin üstündeyken tıkla.'],forge:['Örs Başı','Çekiç vuruşlarını parlayan noktaya denk getir. Üç vuruş.'],brew:['Simya Kazanı','Basılı tutarak ateşi harla, bırakarak soğut. İbreyi yeşil bölgede tut.']}[mode];
 P.innerHTML='<h3>'+(opt.title||T[0])+'<button class="xbtn" data-act="close:pMini">✕</button></h3><p class="mgd">'+(opt.desc||T[1])+'</p><canvas id="mgcv" width="320" height="200"></canvas><div class="mgf"><span id="mgs"></span>'+(opt.skip?'<button class="btn sm ghost" data-act="mgskip">'+opt.skip+'</button>':'')+'</div>';
 P.classList.add('open');MG=Object.assign({mode,t:0,done,hold:false,over:false},opt);mgInit();
 const cv=$('mgcv');cv.onmousedown=e=>{e.preventDefault();mgClick()};P.onmousedown=e=>{if(e.target.closest('button'))return;MG&&(MG.hold=true)};window.addEventListener('mouseup',()=>{MG&&(MG.hold=false)});
 let last=performance.now();(function loop(now){if(!MG||!P.classList.contains('open')){if(MG&&!MG.over){const d=MG.done;MG=null;d&&d(null)}return}const dt=Math.min(.04,(now-last)/1000||0);last=now;mgStep(dt);mgDraw();requestAnimationFrame(loop)})(last)}
function mgEnd(res){if(!MG||MG.over)return;MG.over=true;const d=MG.done;setTimeout(()=>{$('pMini').classList.remove('open');MG=null;d&&d(res)},res&&res.ok?650:500)}
function mgInit(){const M=MG;
 if(M.mode==='lock'){M.pins=M.pins||3;M.k=0;M.ang=0;M.dir=1;M.sp=2.2;M.picks=3;M.newPin=()=>{M.ta=Math.random()*TAU;M.tw=Math.max(.22,.5-M.k*.07-M.diff*.03);M.sp=2.2+M.k*.7+M.diff*.25};M.newPin();M.flash=0}
 if(M.mode==='forge'){M.n=0;M.max=3;M.x=0;M.v=1.1;M.sc=0;M.tgt=.2+Math.random()*.6;M.res=[];M.flash=0}
 if(M.mode==='brew'){M.y=.2;M.v=0;M.lo=.45;M.hi=.68;M.prog=0;M.time=9;M.drift=0}}
function mgClick(){const M=MG;if(!M||M.over)return;
 if(M.mode==='lock'){let d=Math.abs(((M.ang-M.ta)%TAU+TAU*1.5)%TAU-Math.PI);if(d<=M.tw/2){M.k++;M.flash=.3;sfx('k:lock',.6);M.dir*=-1;if(M.k>=M.pins){sfx('k:door',.6);mgEnd({ok:true,q:M.picks/3});return}M.newPin()}
  else{M.picks--;M.flash=-.3;sfx('k:fail',.5);if(M.picks<=0){mgEnd({ok:false});return}}}
 if(M.mode==='forge'){const d=Math.abs(M.x-M.tgt),q=d<.03?1:d<.08?.6:d<.15?.3:0;M.res.push(q);M.sc+=q;M.flash=q>=1?.35:q>0?.2:-.25;sfx(q>=1?'k:anvil':q>0?'k:forge1|forge2':'k:fail',.6);
  for(let i=0;i<(q>=1?14:q>0?7:0);i++)G.parts&&0;M.n++;if(M.n>=M.max){mgEnd({ok:true,q:M.sc/M.max});return}M.tgt=.15+Math.random()*.7;M.v*=1.18}}
function mgStep(dt){const M=MG;if(!M||M.over)return;M.t+=dt;if(M.flash>0)M.flash=Math.max(0,M.flash-dt);if(M.flash<0)M.flash=Math.min(0,M.flash+dt);
 if(M.mode==='lock')M.ang=(M.ang+M.dir*M.sp*dt+TAU)%TAU;
 if(M.mode==='forge'){M.x+=M.v*dt;if(M.x>1){M.x=1;M.v=-M.v}if(M.x<0){M.x=0;M.v=-M.v}}
 if(M.mode==='brew'){M.drift+=dt;const noise=Math.sin(M.drift*1.7)*.25+Math.sin(M.drift*3.1)*.15;M.v+=((M.hold?1.25:-1.0)+noise)*dt;M.v=Math.max(-.7,Math.min(.7,M.v));M.y=Math.max(0,Math.min(1,M.y+M.v*dt));if(M.y<=0||M.y>=1)M.v*=.3;
  const inZ=M.y>=M.lo&&M.y<=M.hi;M.prog=Math.max(0,Math.min(1,M.prog+(inZ?.2:-.06)*dt));M.lo+=Math.sin(M.t*.6)*.0009;M.hi+=Math.sin(M.t*.6)*.0009;M.time-=dt;
  if(M.prog>=1){sfx('k:bubble',.6);mgEnd({ok:true,q:Math.min(1,.55+M.time/9)});return}if(M.time<=0){mgEnd({ok:true,q:M.prog*.5})}}
 const s=$('mgs');if(s)s.textContent=M.mode==='lock'?('Diş '+M.k+' / '+M.pins+' · Maymuncuk '+M.picks):M.mode==='forge'?('Vuruş '+M.n+' / '+M.max):('Süre '+Math.max(0,M.time).toFixed(1)+' sn')}
function mgDraw(){const M=MG,cv=$('mgcv');if(!M||!cv)return;const c=cv.getContext('2d'),W=320,H=200;c.imageSmoothingEnabled=false;c.clearRect(0,0,W,H);
 const fl=M.flash>0?'rgba(140,255,140,'+M.flash+')':M.flash<0?'rgba(255,80,60,'+(-M.flash)+')':null;
 if(M.mode==='lock'){const cx=W/2,cy=H/2,R=70;c.fillStyle='#2a2018';c.beginPath();c.arc(cx,cy,R+14,0,TAU);c.fill();c.fillStyle='#6b5030';c.beginPath();c.arc(cx,cy,R+8,0,TAU);c.fill();c.fillStyle='#1a120c';c.beginPath();c.arc(cx,cy,R,0,TAU);c.fill();
  for(let i=0;i<M.pins;i++){c.fillStyle=i<M.k?'#ffd04a':'#4a3a28';c.fillRect(cx-M.pins*9+i*18,cy+R+20,12,6)}
  c.strokeStyle='#ffd04a';c.lineWidth=10;c.beginPath();c.arc(cx,cy,R-12,M.ta-M.tw/2,M.ta+M.tw/2);c.stroke();c.strokeStyle='rgba(255,208,74,.25)';c.lineWidth=16;c.beginPath();c.arc(cx,cy,R-12,M.ta-M.tw/2,M.ta+M.tw/2);c.stroke();
  c.save();c.translate(cx,cy);c.rotate(M.ang+Math.PI/2);const inZ=Math.abs(((M.ang-M.ta)%TAU+TAU*1.5)%TAU-Math.PI)<=M.tw/2;c.fillStyle=inZ?'#ffe27a':'#c8d0dc';c.fillRect(-2,-R+2,4,R-10);c.fillRect(-5,-R+2,10,6);c.fillStyle='#8a94a4';c.fillRect(-1,-R+8,2,R-16);c.restore();
  c.fillStyle='#0c0806';c.beginPath();c.arc(cx,cy,16,0,TAU);c.fill();c.fillStyle='#000';c.fillRect(cx-3,cy-4,6,16);
  if(fl){c.fillStyle=fl;c.beginPath();c.arc(cx,cy,R+14,0,TAU);c.fill()}}
 if(M.mode==='forge'){const x0=24,w=W-48,y=110;c.fillStyle='#1a120c';c.fillRect(x0-4,y-4,w+8,28);const g=c.createLinearGradient(x0,0,x0+w,0);g.addColorStop(0,'#3a1008');g.addColorStop(.5,'#c84a10');g.addColorStop(1,'#3a1008');c.fillStyle=g;c.fillRect(x0,y,w,20);
  const tx=x0+M.tgt*w;c.fillStyle='rgba(255,210,90,.35)';c.fillRect(tx-w*.15,y,w*.3,20);c.fillStyle='rgba(255,230,140,.6)';c.fillRect(tx-w*.08,y,w*.16,20);c.fillStyle='#fff6c0';c.fillRect(tx-w*.03,y,w*.06,20);
  const hx=x0+M.x*w;c.fillStyle='#d8dde6';c.fillRect(hx-2,y-16,4,52);c.fillStyle='#5a5e68';c.fillRect(hx-9,y-24,18,10);
  // örs
  c.fillStyle='#3a3e48';c.fillRect(W/2-50,40,100,18);c.fillRect(W/2-24,58,48,14);c.fillRect(W/2-40,72,80,10);c.fillStyle='#5a606c';c.fillRect(W/2-50,40,100,3);
  c.fillStyle=M.res.length?'#ffd04a':'#666';for(let i=0;i<M.max;i++){const q=M.res[i];c.fillStyle=q==null?'#333':q>=1?'#7bff7b':q>0?'#ffd04a':'#ff5a4a';c.fillRect(W/2-30+i*22,160,16,8)}
  if(fl){c.fillStyle=fl;c.fillRect(0,0,W,H)}}
 if(M.mode==='brew'){const x=W/2-14,y0=18,h=150;c.fillStyle='#1a120c';c.fillRect(x-4,y0-4,36,h+8);c.fillStyle='#0a0a12';c.fillRect(x,y0,28,h);
  c.fillStyle='rgba(110,230,110,.45)';c.fillRect(x,y0+h-M.hi*h,28,(M.hi-M.lo)*h);c.fillStyle='#7bff7b';c.fillRect(x,y0+h-M.hi*h,28,1);c.fillRect(x,y0+h-M.lo*h,28,1);
  const yy=y0+h-M.y*h;c.fillStyle='#ffe9a0';c.fillRect(x-8,yy-2,44,4);
  // kazan
  c.fillStyle='#2a2a30';c.beginPath();c.ellipse(70,140,40,30,0,0,TAU);c.fill();c.fillStyle='#3aa05a';c.beginPath();c.ellipse(70,118,34,8,0,0,TAU);c.fill();
  for(let i=0;i<4;i++){const bx=50+((M.t*30+i*13)%40),by=116-((M.t*20+i*7)%14);c.fillStyle='rgba(160,255,170,.7)';c.fillRect(bx|0,by|0,3,3)}
  c.fillStyle=M.hold?'#ff8a2a':'#a04a10';for(let i=0;i<5;i++)c.fillRect(48+i*9,172-(M.hold?(i%2?8:4):2),6,M.hold?(i%2?10:6):3);
  // ilerleme
  c.fillStyle='#111';c.fillRect(250,y0,14,h);c.fillStyle='#5ad07a';c.fillRect(250,y0+h-M.prog*h,14,M.prog*h)}}
// örs: tarifle üretim ve eşya dökümü
let MGSKIP=false;
try{MGSKIP=localStorage.getItem('eld_mgskip')==='1'}catch(e){}
function craftQ(run){if(MGSKIP){run();return}const before=new Set(G.p.bag.map(i=>i.id));mgOpen('forge',{skip:'Hızlı üret'},res=>{run();const q=res&&res.ok?res.q:0;const neu=G.p.bag.filter(i=>!before.has(i.id));
 if(neu.length&&q>=.5){for(const it of neu){const up=q>=.95?2:1;it.enh=(it.enh||0)+up;it.name=(q>=.95?'Kusursuz ':'')+it.name}recalc(G.p);refreshUI();notify('epic',q>=.95?'Kusursuz Döküm!':'Sağlam Döküm','Eşya +'+(q>=.95?2:1)+' güçlendirmeyle çıktı')}})}
/* ---------------- 26) SAVAŞA GİRİŞ: kamera itişi + kılıç çizgisi + piksel çözülme ---------------- */
{const _ch=craftHTML;craftHTML=function(){const h=_ch.apply(this,arguments);return mgSkipHTML()+h}}
/* ---------------- 29) AŞÇILIK: balık ve yaratık etinden yemekler ---------------- */
PROFN.cook='Aşçılık';
const MEAT=['Av Eti','Yaban Bifteği','Canavar Eti','Ejder Eti','Kadim Yaratık Eti'];
const MEATK=['beast','boar','bat','dragon','alien','troll','plant'];
const fishBy=r=>FISH.filter(f=>f[1]===r).map(f=>f[0]);
function fishHave(p,minR,maxR){let n=0;for(const f of FISH)if(f[1]>=minR&&f[1]<=(maxR==null?minR:maxR))n+=p.mats[f[0]]||0;return n}
function fishTake(p,minR,maxR,n){const L=FISH.filter(f=>f[1]>=minR&&f[1]<=(maxR==null?minR:maxR)).sort((a,b)=>a[2]-b[2]);for(const f of L){while(n>0&&(p.mats[f[0]]||0)>0){p.mats[f[0]]--;n--}}}
// [ad, seviye, malzemeler(et/ot), balık şartı [minNadirlik,maxNadirlik,adet], altın, etki, açıklama]
const COOKR=[
 ['Közde Balık',1,{},[0,0,2],5,p=>{p.hp=p.maxHp;mapBuff('def',.1,600,'Közde Balık')},'Canın dolar · 10 dk +%10 savunma'],
 ['Avcı Güveci',1,{'Av Eti':2,'Gümüşyaprak':1},null,8,p=>mapBuff('atk',.12,600,'Avcı Güveci'),'10 dk +%12 saldırı'],
 ['Deniz Ziyafeti',6,{},[1,2,1],20,p=>mapBuff('xp',.2,900,'Deniz Ziyafeti'),'15 dk +%20 TP'],
 ['Kızarmış Yaban Bifteği',10,{'Yaban Bifteği':3},null,40,p=>mapBuff('atk',.18,900,'Kızarmış Yaban Bifteği'),'15 dk +%18 saldırı'],
 ['Baharatlı Balık Çorbası',12,{'Kanotu':2},[0,1,3],40,p=>{p.hp=p.maxHp;p.mp=p.maxMp;mapBuff('def',.18,900,'Baharatlı Balık Çorbası')},'Can ve öfke/mana dolar · 15 dk +%18 savunma'],
 ['Altın Balık Turtası',18,{'Meşe Kütüğü':2},[2,4,1],120,p=>mapBuff('gold',.35,1200,'Altın Balık Turtası'),'20 dk +%35 altın'],
 ['Canavar Kebabı',20,{'Canavar Eti':3,'Ay Çiçeği':1},null,150,p=>mapBuff('atk',.22,1200,'Canavar Kebabı'),'20 dk +%22 saldırı'],
 ['Ejder Bifteği',30,{'Ejder Eti':2,'Ejder Otu':1},null,400,p=>mapBuff('atk',.28,1500,'Ejder Bifteği'),'25 dk +%28 saldırı'],
 ['Efsane Ziyafeti',35,{'Kadim Yaratık Eti':2},[3,4,1],900,p=>mapBuff('xp',.45,1800,'Efsane Ziyafeti'),'30 dk +%45 TP']];
const cookOk=(p,R)=>profGet('cook').lv>=R[1]&&p.gold>=R[4]&&Object.keys(R[2]).every(m=>(p.mats[m]||0)>=R[2][m])&&(!R[3]||fishHave(p,R[3][0],R[3][1])>=R[3][2]);
function cookHTML(){const p=G.p,P=profGet('cook');let h='<p class="mt">Balıkçılıkta tuttuğun balıkları ve yaratıklardan düşen etleri pişir. Yemekler süreli güç verir (aynı anda tek yemek/iksir etkisi). Aşçılık seviyen: <b>'+P.lv+'</b></p>';
 const meats=MEAT.map(m=>'<span>'+m+' ×'+(p.mats[m]||0)+'</span>').join(' · '),fish=[0,1,2,3,4].map(r=>'<span style="color:'+FCOL[r]+'">'+FRAR[r]+' balık ×'+fishHave(p,r)+'</span>').join(' · ');
 h+='<div class="cookinv"><div>🍖 '+meats+'</div><div>🐟 '+fish+'</div></div><div class="wdgrid">';
 for(const R of COOKR){const can=cookOk(p,R),lock=P.lv<R[1];const need=Object.keys(R[2]).map(m=>'<span class="'+((p.mats[m]||0)>=R[2][m]?'ok':'dn')+'">'+R[2][m]+' '+m+' <i>('+(p.mats[m]||0)+')</i></span>');
  if(R[3]){const [a,b,n]=R[3],hv=fishHave(p,a,b);need.unshift('<span class="'+(hv>=n?'ok':'dn')+'">'+n+' '+(a===b?FRAR[a]:FRAR[a]+'+')+' balık <i>('+hv+')</i></span>')}
  h+='<div class="wdcard cook'+(can?'':' no')+'"><b>'+R[0]+'</b><small>'+R[6]+'</small><div class="wdm">'+need.join('')+'</div><div class="wdf"><span class="gold">'+fmtN(R[4])+' altın</span>'+(lock?'<em>Aşçılık '+R[1]+' gerekir</em>':'<button class="btn sm'+(can?' gold':'')+'" data-act="cook:'+COOKR.indexOf(R)+'"'+(can?'':' disabled')+'>Pişir</button>')+'</div></div>'}
 return h+'</div>'}
{const _ch=craftHTML;craftHTML=function(){const tab=G.crTab||'alch';let h=_ch.apply(this,arguments);
 h=h.replace('<div class="tabs">','<div class="tabs"><button class="tab'+(tab==='cook'?' on':'')+'" data-act="crtab:cook">🍲 Aşçılık</button>');
 if(tab==='cook'){const i=h.indexOf('<div class="profs">'),j=h.indexOf('</div>',i)+6;return h.slice(0,j)+cookHTML()}return h}}
/* ---------- 4) YEMEKLER: pişir, taşı, istediğin an ye ---------- */
COOKR.push(
 ['Gezgin Azığı',1,{'Av Eti':1},null,3,p=>{p.hp=Math.min(p.maxHp,p.hp+Math.round(p.maxHp*.5))},'Canının yarısını yeniler'],
 ['Mantar Çorbası',3,{'Gümüşyaprak':2},null,6,p=>{p.hp=p.maxHp;mapBuff('def',.08,600,'Mantar Çorbası')},'Canın dolar · 10 dk +%8 savunma'],
 ['Balık Ekmek',4,{'Meşe Kütüğü':1},[0,0,1],6,p=>mapBuff('xp',.12,600,'Balık Ekmek'),'10 dk +%12 TP'],
 ['Ballı Av Eti',6,{'Av Eti':2,'Kanotu':1},null,12,p=>mapBuff('atk',.14,700,'Ballı Av Eti'),'12 dk +%14 saldırı'],
 ['Yaban Yahnisi',14,{'Yaban Bifteği':2,'Kanotu':1},null,45,p=>mapBuff('def',.2,900,'Yaban Yahnisi'),'15 dk +%20 savunma'],
 ['Füme Balık',16,{'Kara Çam':1},[1,2,2],60,p=>mapBuff('gold',.25,1200,'Füme Balık'),'20 dk +%25 altın'],
 ['Canavar Güveci',24,{'Canavar Eti':2,'Ay Çiçeği':2},null,180,p=>mapBuff('def',.24,1200,'Canavar Güveci'),'20 dk +%24 savunma'],
 ['Kraliyet Balık Tabağı',28,{'Gümüş Huş':1},[2,3,2],260,p=>mapBuff('xp',.35,1500,'Kraliyet Balık Tabağı'),'25 dk +%35 TP'],
 ['Ejder Kanatları',34,{'Ejder Eti':3,'Ejder Otu':1},null,500,p=>mapBuff('atk',.32,1500,'Ejder Kanatları'),'25 dk +%32 saldırı'],
 ['Kadim Şölen',45,{'Kadim Yaratık Eti':3,'Ruh Çiçeği':1},null,1200,p=>mapBuff('atk',.38,1800,'Kadim Şölen'),'30 dk +%38 saldırı']);
COOKR.sort((a,b)=>a[1]-b[1]);
const foodR=k=>COOKR.find(R=>R[0]===k);
function foodKind(R){const s=R[6];return /saldırı/.test(s)?'atk':/savunma/.test(s)?'def':/TP/.test(s)?'xp':/altın/.test(s)?'gold':'heal'}
// savaşta
{const _sm=showMenu;showMenu=function(mode){_sm.apply(this,arguments);try{if(mode!=='items')return;const p=G.p,g=$('btCmd').querySelector('.tgrid.it');if(!g||!p.food)return;
 Object.keys(p.food).filter(k=>p.food[k]>0).forEach((k,i)=>{g.insertAdjacentHTML('beforeend','<button class="tile food" style="--ec:#ffb36a;--d:'+((i+5)*.03)+'s" data-bact="fd:'+esc(k)+'" data-tx="'+txa('<div class=ttl>'+k+'</div><p>'+foodDesc(k)+'</p><div class=tft><span>Elinde: '+p.food[k]+'</span></div>')+'"><span class="fdi">🍲</span><em class="tc">×'+p.food[k]+'</em><span class="tn">'+k+'</span></button>')})}catch(e){}}}
{const _ob=onBtAct;onBtAct=function(a){if(String(a).startsWith('fd:')){const bt=G.bt;if(!bt||!bt.pending)return;done({kind:'food',food:a.slice(3)});return}return _ob.apply(this,arguments)}}
{const _pf=perform;perform=async function(u,a){if(a&&a.kind==='food'){const p=G.p,R=foodR(a.food);if(!R||!(p.food[a.food]>0)){setMsg('Yemek kalmadı');return}p.food[a.food]--;setAnim(u,'spell',.4,false);sfx('k:bubble',.5);setMsg(u.name+': '+a.food);
 await healUnit(u,u.maxHp*.3);const fk=foodKind(R);if(fk==='atk')addBuff(u,'atkup',3);else if(fk==='def')addBuff(u,'defup',3);else if(fk==='heal')await healUnit(u,u.maxHp*.2);else addBuff(u,'regen',2);
 try{R[5](p)}catch(e){}await wait(400);return}return _pf.apply(this,arguments)}}
// HUD yemek yuvası (yetenek paneli iksirlerin yanında)
{const _bb=buildBar;buildBar=function(){const r=_bb.apply(this,arguments);try{const p=G.p,d=$('skdock');if(!d)return r;const fk=p.food?Object.keys(p.food).filter(k=>p.food[k]>0):[];const key='F'+fk.map(k=>k+p.food[k]).join();if(d._fk===key&&d.querySelector('.fdrow'))return r;d._fk=key;
 let row=d.querySelector('.fdrow');if(row)row.remove();if(d.querySelector('.skh.fdh'))d.querySelector('.skh.fdh').remove();
 if(fk.length){d.insertAdjacentHTML('beforeend','<div class="skh fdh">YEMEKLER</div><div class="skg pots fdrow">'+fk.slice(0,6).map(k=>'<button class="slot pot food" data-act="eat:'+esc(k)+'" data-tx="'+txa(k+' — '+foodDesc(k)+' · Elinde: '+p.food[k])+'"><span class="fdi">🍲</span><b class="cnt">'+p.food[k]+'</b></button>').join('')+'</div>')}}catch(e){}return r}}
setInterval(()=>{try{const d=$('skdock');if(d&&G.p){const fk=G.p.food?Object.keys(G.p.food).filter(k=>G.p.food[k]>0):[];const key='F'+fk.map(k=>k+G.p.food[k]).join();if(d._fk!==key){d._k=null;buildBar()}}}catch(e){}},800);
// cook kartlarındaki açıklama
{const _ch=cookHTML;cookHTML=function(){return _ch.apply(this,arguments).replace('Yemekler süreli güç verir (aynı anda tek yemek/iksir etkisi).','Pişirdiğin yemekler çantana girer; haritada sağ alttaki yemek yuvasından ya da savaşta Eşyalar menüsünden istediğin an yiyebilirsin. (Haritada aynı anda tek yemek/iksir etkisi.)').replace(/>Pişir</g,'>Pişir (çantaya)<')}}
/* ---------- 5) TARİFLER: daha çok başlangıç ve yeni tarifler ---------- */
RCP.push(
 ['a10','Büyük Can İksiri ×5','alch',12,{'Ay Çiçeği':2,'Gümüşyaprak':2},60,p=>{p.pot.hp+=5},'5 Can İksiri'],
 ['a11','Mana Seli ×4','alch',14,{'Ay Çiçeği':1,'Kanotu':2},60,p=>{p.pot.mp+=4},'4 Mana İksiri'],
 ['a12','Arınma Tozu ×4','alch',6,{'Kanotu':2,'Gümüşyaprak':1},25,p=>{p.pot.cure+=4},'4 Panzehir'],
 ['a13','Savaşçı Tentürü','alch',20,{'Ejder Otu':1,'Kanotu':2},200,p=>mapBuff('atk',.2,1200,'Savaşçı Tentürü'),'20 dk: +%20 saldırı'],
 ['a14','Demir Kabuk Merhemi','alch',22,{'Ejder Otu':1,'Ay Çiçeği':2,'Kara Çam':1},220,p=>mapBuff('def',.25,1200,'Demir Kabuk Merhemi'),'20 dk: +%25 savunma'],
 ['a15','Ruh Özütü','alch',30,{'Ruh Çiçeği':2,'Gümüş Huş':1},500,p=>{p.pot.rev+=2},'2 Diriliş İksiri'],
 ['a16','Kutsal Su ×2','alch',40,{'Ruh Çiçeği':3,'Ejder Otu':2},900,p=>{p.pot.elixir+=2},'2 Kutsal Su'],
 ['s5','Güçlendirme Taşı ×4','smith',6,{'Demir Cevheri':3},45,p=>addMat('Güçlendirme Taşı',4),'4 Güçlendirme Taşı'],
 ['s6','Güçlendirme Taşı ×8','smith',25,{'Adamantit Cevheri':3},200,p=>addMat('Güçlendirme Taşı',8),'8 Güçlendirme Taşı'],
 ['s7','Şans Tozu ×4','smith',22,{'Mithril Cevheri':2,'Ejder Otu':1},260,p=>addMat('Şans Tozu',4),'4 Şans Tozu'],
 ['s8','Koruma Tılsımı ×2','smith',35,{'Yıldız Demiri':2,'Kadim Kök':1},900,p=>addMat('Koruma Tılsımı',2),'2 Koruma Tılsımı'],
 ['j5','Pürüzsüz Mücevher ×2','jewel',20,{'Mithril Cevheri':4,'Gümüş Huş':1},320,p=>{for(let i=0;i<2;i++){const t=pick(Object.keys(GEMT));addMat(gemName(t,2),1)}},'2 rastgele Pürüzsüz mücevher']);
// başlangıçta tüm Bakır tarifleri bilinir
setInterval(()=>{try{const p=G.p;if(p&&p.rcp&&!p._rc71){p._rc71=1;for(const s in RSLOT)p.rcp['r1_'+s]=1}}catch(e){}},900);
/* ---------- 11) SAVAŞ BAŞLARKEN AÇIK OLAN HER ŞEY İPTAL ---------- */
// toplama: aynı düğüme tekrar tıklamak baştan başlatmaz
{const _ns=nodeStart;nodeStart=function(n){if(G.gather&&G.gather.n===n)return;return _ns.apply(this,arguments)}}
/* ---------- 12) SANDIKLAR: keşfedilir, kilit açma becerisi, deneme hakkı, ödüle göre zorluk ---------- */
PROFN.lock='Kilit Açma';
/* ---------- 13) YABANİ TOPLAMA: mantar, meyve, bal (aşçılık malzemeleri) ---------- */
NODEK.forage={n:'Yabani Ürün',ic:'❀',prop:'mush_red',c:'#e8a870',mats:['Orman Mantarı','Yaban Mersini','Yabani Sarımsak','Bal Peteği','Trüf Mantarı'],sk:'Toplayıcılık'};
PROFN.forage='Toplayıcılık';
GATHER_ST.forage=Object.assign({},GATHER_ST.herb,{lab:'Toplanıyor'});
const FORAGE_C=[['#8a3a2a','#d0503a','#f0e0c8'],['#2a3a6a','#4a6ad0','#9ab8ff'],['#e8e0c8','#ffffff','#7ab04a'],['#a87010','#f0c040','#fff0a0'],['#3a2a1a','#6a4a2a','#d8c0a0']];
function forageSprite(t){return pxCanvas('fr'+t,22,20,(P,R)=>{const [a,b,c]=FORAGE_C[t-1];for(let x=4;x<18;x++)P(x,19,'#3a2a1a');
 for(let i=0;i<5;i++){const x=4+((i*7)%13),y=10+((i*5)%7);P(x,y+2,'#3a6a2a');P(x+1,y+1,'#4a8a3a');P(x-1,y+1,'#4a8a3a')}
 if(t===1||t===5){for(const [x,y,s] of [[7,12,3],[13,10,4],[16,14,2]]){for(let k=0;k<s+2;k++)P(x,y+k,'#e8e0c8');for(let j=-s;j<=s;j++)for(let k=0;k<Math.max(1,s-Math.abs(j));k++)P(x+j,y-k,k===0?a:b);if(t===1){P(x-1,y-1,c);P(x+1,y-2,c)}}}
 else if(t===2){for(const [x,y] of [[6,9],[9,7],[12,10],[15,8],[10,12],[14,13]]){P(x,y,b);P(x+1,y,a);P(x,y+1,a);P(x,y-1,c)}}
 else if(t===3){for(const [x,y] of [[8,11],[13,10]]){for(let k=0;k<6;k++)P(x,y-k-2,c);P(x-1,y,b);P(x,y,a);P(x+1,y,b);P(x,y+1,a);P(x-1,y+1,b);P(x+1,y+1,b)}}
 else{for(let y=6;y<16;y++)for(let x=7;x<16;x++)if(((x-11)**2)/16+((y-11)**2)/25<1)P(x,y,(x+y)%3?b:a);P(10,9,c);P(11,12,c);P(11,4,'#5a3a1a');P(11,5,'#5a3a1a')}})}
NODE_SP.forage=forageSprite;
{const _sn=spawnNodes;spawnNodes=function(){const r=_sn.apply(this,arguments);try{const W=G.W,T=nodeTier();for(let i=0,t=0;i<11&&t<700;t++){const x=rnd(300,WZ.w-300),y=rnd(260,WZ.h-260);if(blockedAt(x,y,22)||Math.hypot(x-W.camp.x,y-W.camp.y)<W.camp.r+200||(W.towns||[]).some(q=>Math.hypot(x-q.x,y-q.y)<q.r+150))continue;if(G.nodes.some(n=>Math.hypot(n.x-x,n.y-y)<220))continue;G.nodes.push({k:'forage',x,y,tier:Math.min(5,T+(Math.random()<.2?1:0)),cd:0});i++}}catch(e){}return r}}
// yeni malzemelerle yemekler
COOKR.forEach(R=>{if(R[0]==='Mantar Çorbası')R[2]={'Orman Mantarı':3}});
COOKR.push(
 ['Mantar Sote',2,{'Orman Mantarı':2,'Av Eti':1},null,6,p=>{p.hp=Math.min(p.maxHp,p.hp+Math.round(p.maxHp*.6));mapBuff('def',.1,600,'Mantar Sote')},'Canının %60\'ı · 10 dk +%10 savunma'],
 ['Yaban Mersinli Turta',8,{'Yaban Mersini':3,'Meşe Kütüğü':1},null,20,p=>mapBuff('xp',.18,900,'Yaban Mersinli Turta'),'15 dk +%18 TP'],
 ['Sarımsaklı Kebap',15,{'Yabani Sarımsak':2,'Yaban Bifteği':2},null,60,p=>mapBuff('atk',.2,1000,'Sarımsaklı Kebap'),'17 dk +%20 saldırı'],
 ['Ballı Ziyafet',26,{'Bal Peteği':2,'Canavar Eti':2},null,220,p=>mapBuff('gold',.35,1500,'Ballı Ziyafet'),'25 dk +%35 altın'],
 ['Trüflü Ejder Bifteği',40,{'Trüf Mantarı':2,'Ejder Eti':2},null,900,p=>mapBuff('atk',.35,1800,'Trüflü Ejder Bifteği'),'30 dk +%35 saldırı']);
COOKR.sort((a,b)=>a[1]-b[1]);
{const _md=matDesc;matDesc=function(k){if(NODEK.forage.mats.includes(k)){const r=_md(k);r.d='Yabani ürün. Haritadaki mantar, çalı ve kovanlardan toplanır (Toplayıcılık). Aşçılıkta yemek malzemesi.';r.src='';return r}return _md(k)}}
/* ---------- 8) BALIK NOKTALARI: sadece gerçek su kenarında, yolda değil ---------- */
{const _fs=fishSpawn;fishSpawn=function(){_fs.apply(this,arguments);try{const W=G.W;if(!W||!W.wetAt||!G.fspots)return;
 G.fspots=G.fspots.filter(s=>W.wetAt(s.px,s.py)&&!W.wetAt(s.x,s.y)&&(!W.segD||W.segD(s.x,s.y)>60)&&(!W.segD||W.segD(s.px,s.py)>40));
 // eksikse kıyıdan yeni nokta ara
 for(const pd of (W.ponds||[])){if(G.fspots.length>=6)break;for(let t=0;t<80;t++){const a=Math.random()*TAU,rr=pd.r*(.6+Math.random()*.7),x=pd.x+Math.cos(a)*rr,y=pd.y+Math.sin(a)*rr*.75;
  if(W.wetAt(x,y))continue;const bx=x-Math.cos(a)*50,by=y-Math.sin(a)*40;if(!W.wetAt(bx,by)||blockedAt(x,y,14)||(W.segD&&W.segD(x,y)<60)||G.fspots.some(s=>Math.hypot(s.x-x,s.y-y)<300))continue;G.fspots.push({x,y,px:bx,py:by,cd:0});break}}}catch(e){console.warn(e)}}}
/* ---------- 7) YEMEK + İÇECEK: iki ayrı yuva, birlikte çalışır; savaşta yenmez ---------- */
const DRK=[['Kanotu Çayı',1,{'Kanotu':2},6,'regen',.012,600,'10 dk: her saniye canın %1,2\'si yenilenir'],
 ['Yaban Mersini Şerbeti',4,{'Yaban Mersini':3},15,'xp',.1,900,'15 dk +%10 TP'],
 ['Bal Şerbeti',8,{'Bal Peteği':1,'Gümüşyaprak':1},30,'hp',.1,900,'15 dk +%10 azami can'],
 ['Meşe Fıçısı Birası',12,{'Meşe Fıçısı':1,'Ay Çiçeği':1},50,'crit',6,1200,'20 dk +6 kritik şansı'],
 ['Sarımsaklı Tonik',16,{'Yabani Sarımsak':2,'Kanotu':2},70,'def',.1,1200,'20 dk +%10 savunma'],
 ['Kartal Gözü Demlemesi',20,{'Ay Çiçeği':2,'Yaban Mersini':2},110,'spd',3,1200,'20 dk +3 hız (savaşta erken davranırsın)'],
 ['Ejder Otu Likörü',24,{'Ejder Otu':2,'Meşe Fıçısı':1},180,'atk',.12,1500,'25 dk +%12 saldırı'],
 ['Altın Bal Likörü',30,{'Bal Peteği':3,'Meşe Fıçısı':1},300,'gold',.25,1500,'25 dk +%25 altın'],
 ['Ruh Çiçeği İksiri',40,{'Ruh Çiçeği':2,'Trüf Mantarı':1},700,'xp',.25,1800,'30 dk +%25 TP']];
for(const d of DRK)COOKR.push([d[0],d[1],d[2],null,d[3],p=>slotSet('d',d[4],d[5],d[6],d[0]),'🍺 İçecek · '+d[7],'drink']);
COOKR.sort((a,b)=>a[1]-b[1]);
const BUFN14={atk:'saldırı',def:'savunma',xp:'tecrübe',gold:'altın',hp:'azami can',crit:'kritik',spd:'hız',regen:'can yenilenmesi'};
function slotSet(sl,k,v,t,n){const p=G.p;p[sl==='d'?'dbuf':'fbuf']={k,v,t,n};recalc(p);banner(n,Math.round(t/60)+' dakika etkin')}
{const _mb=mapBuff;mapBuff=function(k,v,t,n){if(G._eatSl){slotSet(G._eatSl,k,v,t,n);return}return _mb.apply(this,arguments)}}
{const _rc=recalc;recalc=function(p){const r=_rc.apply(this,arguments);try{for(const b of [p.fbuf,p.dbuf]){if(!b)continue;const v=b.v;
 if(b.k==='atk')p.atk=Math.round(p.atk*(1+v));else if(b.k==='def')p.def=Math.round(p.def*(1+v));else if(b.k==='xp')p.xpB+=v*100;else if(b.k==='gold')p.goldB+=v*100;else if(b.k==='hp'){p.maxHp=Math.round(p.maxHp*(1+v))}else if(b.k==='crit')p.crit+=v;else if(b.k==='spd')p.spd+=v}}catch(e){}return r}}
setInterval(()=>{try{const p=G.p;if(!p||G.scene!=='play'||G.bt)return;let ch=0;for(const s of ['fbuf','dbuf']){const b=p[s];if(!b)continue;b.t-=1;if(b.k==='regen'&&p.hp<p.maxHp){p.hp=Math.min(p.maxHp,p.hp+Math.max(1,Math.round(p.maxHp*b.v)));ch=1}if(b.t<=0){p[s]=null;recalc(p);toast(b.n+' etkisi geçti');ch=1}}if(ch)updHUD()}catch(e){}},1000);
function foodDesc(k){const R=foodR(k);return R?R[6]+(R[7]==='drink'?'':' · Yemek yuvası'):''}
function eatFood(k){const p=G.p,R=foodR(k);if(!R||!p.food||!(p.food[k]>0))return;if(G.bt){toast('Savaşta yemek yenmez; savaştan önce ye ve iç.');return}
 const sl=R[7]==='drink'?'d':'f',old=p[sl==='d'?'dbuf':'fbuf'];p.food[k]--;G._eatSl=sl;try{R[5](p)}finally{G._eatSl=null}sfx(sl==='d'?'k:bubble':'k:bubble',.4);if(old&&old.n!==k)toast(old.n+' etkisinin yerini '+k+' aldı');recalc(p);refreshUI();saveGame()}
function doCook(R,q){const p=G.p;for(const m in R[2])p.mats[m]-=R[2][m];if(R[3])fishTake(p,R[3][0],R[3][1],R[3][2]);p.gold-=R[4];profXp('cook',4+R[1]/3,'Aşçılık');dailyAdd('craft',1);try{qEv('cook',1)}catch(e){}
 const n=q>=.8?2:1;p.food=p.food||{};p.food[R[0]]=(p.food[R[0]]||0)+n;sfx('n/fsl/Inventory_Open_00',.5);setTimeout(()=>sfx('k:bubble',.5),200);toast((R[7]==='drink'?'🍺 ':'🍲 ')+R[0]+' ×'+n+(n>1?' · kusursuz, iki porsiyon':''),true);refreshUI();saveGame()}
{const _sm=showMenu;showMenu=function(){const r=_sm.apply(this,arguments);try{$('btCmd').querySelectorAll('.tile.food').forEach(e=>e.remove())}catch(e){}return r}}
{const _bb=buildBar;buildBar=function(){const r=_bb.apply(this,arguments);try{document.querySelectorAll('#skdock .fdrow .food').forEach(b=>{const k=(b.dataset.act||'').slice(4),R=foodR(k);if(R&&R[7]==='drink'){const i=b.querySelector('.fdi');if(i)i.textContent='🍺'}})}catch(e){}return r}}
{const _ml=mapBuffList;mapBuffList=function(){const L=_ml.apply(this,arguments),p=G.p;if(!p)return L;
 for(const [s,ic,src] of [['fbuf','🍲','Yemek yuvası'],['dbuf','🍺','İçecek yuvası']]){const b=p[s];if(b)L.splice(1,0,{ic,c:s==='fbuf'?'#ffb36a':'#8fd0ff',n:b.n,v:(b.k==='crit'||b.k==='spd'?'+'+b.v:'+%'+Math.round(b.v*100))+' '+BUFN14[b.k],t:b.t,src})}return L}}
if(!SAVEF.includes('fbuf'))SAVEF.push('fbuf','dbuf','lockForce','talBuy','shopDay','bossK','fbK','carDone');
/* ---------- 8) MARANGOZLUK: yeni tarifler ---------- */
{const WM=NODEK.wood.mats,OM=NODEK.ore.mats;
 WOODR.push({id:'keg',n:'Meşe Fıçısı',t:0,lv:6,m:{[WM[1]]:4},g:25,d:'İçecek tariflerinde kullanılır (bira, likör).',ok:()=>true,need:()=>true,fx:p=>{addMat('Meşe Fıçısı',1);toast('Meşe Fıçısı hazır')}},
  {id:'hive',n:'Arı Kovanı',t:0,lv:9,m:{[WM[0]]:5,'Gümüşyaprak':2},g:40,d:'Kovandan 2 Bal Peteği alırsın.',ok:()=>true,need:()=>true,fx:p=>{addMat('Bal Peteği',2);toast('+2 Bal Peteği')}},
  {id:'picks',n:'Usta Maymuncuk ×2',t:0,lv:5,m:{[WM[0]]:2,[OM[0]]:2},g:30,d:'Kilit açarken +1 maymuncuk hakkı (biri her açışta harcanır).',ok:()=>true,need:()=>true,fx:p=>{addMat('Usta Maymuncuk',2);toast('+2 Usta Maymuncuk')}},
  {id:'wtotem',n:'Savaş Totemi',t:0,lv:16,m:{[WM[2]]:4,[OM[1]]:2},g:160,d:'15 dk +%16 saldırı (iksir yuvası).',ok:()=>true,need:()=>true,fx:p=>mapBuff('atk',.16,900,'Savaş Totemi')},
  {id:'gtotem',n:'Koruyucu Totem',t:0,lv:20,m:{[WM[2]]:5,'Ay Çiçeği':2},g:200,d:'15 dk +%18 savunma (iksir yuvası).',ok:()=>true,need:()=>true,fx:p=>mapBuff('def',.18,900,'Koruyucu Totem')});
 for(let t=1;t<=5;t++){const wd=WM[t-1],lvl=(t-1)*8+4;
  WOODR.push({id:'shield'+t,n:['Söğüt','Meşe','Huş','Kadim','Dünya Ağacı'][t-1]+' Kalkanı',t,lv:lvl,m:{[wd]:6+t*2,[OM[t-1]]:2+t},g:Math.round(80*t*t+40),d:'Yan el eşyası üretir. Oduncu seviyen yükseldikçe nadir çıkma şansı artar.',ok:()=>true,need:()=>true,fx:p=>woodItem(t,'offhand')},
   {id:'bow'+t,n:['Söğüt','Meşe','Huş','Kadim','Dünya Ağacı'][t-1]+' Silah Sapı',t,lv:lvl+2,m:{[wd]:8+t*2,[OM[t-1]]:3+t},g:Math.round(110*t*t+60),d:'Sınıfına uygun bir silah üretir (yay, asa, mızrak ya da balta).',ok:()=>true,need:()=>true,fx:p=>woodItem(t,'weapon')})}}
function woodItem(t,slot){const p=G.p,L=profGet('wood').lv,lv=Math.min(p.lvl+1,4+t*18),r=Math.random(),rar=r<.06+L*.004?3:r<.35+L*.01?2:1;const it=genItem(lv,rar,slot,p.cls);giveItem(it);toast('Üretildi: <span style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</span>',true)}
/* ==== Eldoria 7.4: anıtlar, saha bossları, meslek kademeleri, mantarlar, mühür sunakları, sade harita ==== */

/* ---------- 1) GEREKSİZ HARİTA SÜSLERİ: yarım variller, sandıklar, kütükler kalkar; mantarlar toplanabilir ---------- */
for(const k in THM){const T=THM[k];if(T.deco)T.deco=T.deco.filter(d=>!/^(barrel|crate|stump_s|mush_red|mush_brown)$/.test(d));T._mush=/forest|meadow|swamp|cave|cursed|coast|snow/.test(k)}
const MUSH={mush_red:['Benekli Mantar','#e05a4a'],mush_brown:['Kahverengi Mantar','#b08050']};
Object.assign(MAT,{'Benekli Mantar':{v:4},'Kahverengi Mantar':{v:3}});
function mushSpawn(){const W=G.W,T=W&&W.T;if(!W)return;G.events=(G.events||[]).filter(e=>e.k!=='mush');const n=T&&T._mush?46:14;
 for(let i=0,t=0;i<n&&t<900;t++){const x=rnd(300,WZ.w-300),y=rnd(260,WZ.h-260);if(blockedAt(x,y,14)||W.segD(x,y)<50||Math.hypot(x-W.camp.x,y-W.camp.y)<W.camp.r+200||(W.towns||[]).some(q=>Math.hypot(x-q.x,y-q.y)<q.r+120))continue;
  const k=Math.random()<.4?'mush_red':'mush_brown';G.events.push({k:'mush',mk:k,x,y,t:1e9,zi:G.zi});i++}}
{const _sn=spawnNodes;spawnNodes=function(){const r=_sn.apply(this,arguments);try{mushSpawn()}catch(e){}return r}}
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
// balıkçılık: bölge kademesi nadir balığı belirler, nadir balık meslek seviyesi ister
function fishRoll(){const P=profGet('fish'),zt=Math.min(4,Math.floor(G.zi/5)),w=[Math.max(8,60-zt*12),30+zt*2,8+zt*6+P.lv*.15,1+zt*2.2+P.lv*.05,.05+zt*.35+P.lv*.008];let r=rollW(w);
 const cap=P.lv>=30?4:P.lv>=18?3:P.lv>=8?2:1;r=Math.min(r,cap);const L=FISH.filter(f=>f[1]===r);return pick(L)}
