/* ---- ZİNDAN & SONSUZ KULE ---- */
const RMODS={hp:{n:'Dayanıklı Düşmanlar',d:'Düşmanlar +%35 can'},atk:{n:'Vahşi Düşmanlar',d:'Düşmanlar +%25 saldırı'},spd:{n:'Çevik Düşmanlar',d:'Düşmanlar daha hızlı'},
 elite:{n:'Elit Akını',d:'Tüm düşmanlar elit'},shieldall:{n:'Kalkan Duvarı',d:'Tüm düşmanlar kalkanlı'},res:{n:'Element Kalkanı',d:'Düşmanlar rastgele bir elemente dirençli'},
 gold:{n:'Altın Damar',d:'Bu katta %60 fazla altın'},gems:{n:'Mücevher Damarı',d:'Bu katta mücevher düşme şansı yüksek'}};
const TOWER_LV=30;
const dgLv=()=>G.Z.lv[1];
 // zindan: bölgenin en yüksek seviyesine ulaşınca açılır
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
/* ================= KEŞFEDİLEBİLİR ZİNDANLAR — her bölgede 2-3 giriş; odalar, kapılar, tuzaklar, mühür bulmacaları, boss ================= */
const DGT=48,DGN=['Unutulmuş Mahzen','Kemik Çukuru','Gölge Lağımı','Batık Tapınak','Kara Maden','Örümcek Yuvası','Yankı Mağarası','Mühürlü Kripta','Kızıl Kuyu','Taş Labirent','Sessiz Katakomp','Kayıp Hazine Odası'];
const DGROMAN=['I','II','III'];
function dgRng(s){let a=s>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function dgPal(th){return /volcano|dragon/.test(th)?{f:['#3a3230','#332b29','#42383a'],m:'#1c1716',w:['#5a4440','#46342f','#2c201d'],t:'#120c0b',acc:'#ff5a2a'}:/snow|sky|crystal/.test(th)?{f:['#5e6a76','#54606c','#687480'],m:'#2c343c',w:['#8a98a6','#6e7c8a','#4a5664'],t:'#141a20',acc:'#9fe0ff'}:/desert|canyon/.test(th)?{f:['#8a7452','#7c6848','#94805c'],m:'#4a3c28',w:['#b0966a','#927a52','#6a563a'],t:'#1e170e',acc:'#ffd27a'}:/shadow|void|cursed/.test(th)?{f:['#4a4250','#423a48','#544a5a'],m:'#221c28',w:['#6a5e74','#544a5e','#3a3242'],t:'#0e0a12',acc:'#c08aff'}:/cave/.test(th)?{f:['#5c4c3e','#544536','#665446'],m:'#2c221a',w:['#7a6450','#62503e','#44362a'],t:'#140f0b',acc:'#ffb060'}:{f:['#5a5650','#504c46','#64605a'],m:'#2c2925',w:['#7a746a','#625c52','#46413a'],t:'#141210',acc:'#ffc070'}}
/* ---- girişler ---- */
function dgEntrances(){const W=G.W,zi=G.zi,R=dgRng(zi*9173+77),n=zi===0?2:3,L=[];for(let t=0;t<4000&&L.length<n;t++){const x=500+R()*(WZ.w-1000),y=400+R()*(WZ.h-800);
 if(blockedAt(x,y,40)||blockedAt(x-60,y,20)||blockedAt(x+60,y,20)||W.segD(x,y)<90||W.segD(x,y)>700)continue;if(Math.hypot(x-W.camp.x,y-W.camp.y)<W.camp.r+900)continue;if((W.towns||[]).some(q=>Math.hypot(x-q.x,y-q.y)<q.r+500))continue;
 if(Math.hypot(x-W.boss.x,y-W.boss.y)<800||L.some(q=>Math.hypot(q.x-x,q.y-y)<1800)||(W.puz||[]).some(q=>Math.hypot(q.x-x,q.y-y)<400))continue;
 const i=L.length,tier=Math.min(2,i);L.push({id:'dg'+zi+'_'+i,x,y,tier,name:DGN[(zi*3+i*5)%DGN.length],lv:Math.min(100,G.Z.lv[1]+tier*2)})}return L}
function dgEnsure(){try{if(!G.W||!G.p||G.trans||!G.events)return;if(G.events.some(e=>e.k==='dgent'&&e.zi===G.zi))return;G.events=G.events.filter(e=>e.k!=='dgent');const L=G._dgL&&G._dgL.zi===G.zi?G._dgL.L:(G._dgL={zi:G.zi,L:dgEntrances()}).L;for(const d of L)G.events.push(Object.assign({k:'dgent',pzo:1,t:1e12,zi:G.zi},d))}catch(e){console.warn(e)}}
setInterval(dgEnsure,700);
const caveMouth=th=>pxCanvas('cave14'+th,44,30,(P,R)=>{const C=dgPal(th);const r=C.w;for(let y=0;y<30;y++)for(let x=0;x<44;x++){const dx=(x-22)/22,dy=(y-30)/28;const d=dx*dx+dy*dy;if(d<1)P(x,y,d>.86?'#1a1410':y<8?r[0]:(x+y*3)%11===0?r[2]:r[1])}
 for(let y=10;y<30;y++)for(let x=13;x<31;x++){const dx=(x-22)/9,dy=(y-30)/19;if(dx*dx+dy*dy<1)P(x,y,dx*dx+dy*dy>.8?'#0e0a08':'#050403')}
 R(12,11,2,19,'#4a3018');R(30,11,2,19,'#4a3018');R(12,10,20,2,'#5e3c1e');R(12,10,20,1,'#7a5228');for(const x of [16,22,27])P(x,13,'#2a1a0c')});
function dgCdLeft(id){const c=(G.p.dgCd||{})[id]||0;return Math.max(0,c-Date.now())}
/* ---- üretim ---- */
function dgGen(E,att){const R=dgRng(E.id.split('').reduce((a,c)=>a*31+c.charCodeAt(0),7)+((G.p.dgDone||{})[E.id]||0)*101+(att||0)*7919),W=64,H=48,g=[];for(let y=0;y<H;y++)g.push(new Uint8Array(W));
 const TY=[['start','mon','plates','seal','mon','boss'],['start','mon','plates','mon','seal','rest','mon','boss'],['start','mon','plates','mon','chest','seal','mon','rest','key','boss']][E.tier];
 const rooms=[];let tries=0,fails=0;while(rooms.length<TY.length&&tries++<6000){const w=TY[rooms.length]==='boss'?13:7+Math.floor(R()*4),h=TY[rooms.length]==='boss'?10:6+Math.floor(R()*3);let x,y;
  if(!rooms.length){x=3;y=Math.floor(H/2-h/2)}else{const p=rooms[rooms.length-1],a=R()*Math.PI*2,d=11+R()*7;x=Math.round(p.x+p.w/2+Math.cos(a)*d-w/2);y=Math.round(p.y+p.h/2+Math.sin(a)*d*.8-h/2)}
  if(x<2||y<2||x+w>W-2||y+h>H-2||rooms.some(q=>x<q.x+q.w+3&&x+w+3>q.x&&y<q.y+q.h+3&&y+h+3>q.y)){if(++fails>120&&rooms.length>1){rooms.pop();fails=0}continue}fails=0;rooms.push({x,y,w,h,type:TY[rooms.length],i:rooms.length})}
 if(rooms.length<TY.length)return null;
 for(const r of rooms)for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++)g[y][x]=1;
 const corr=[];for(let i=1;i<rooms.length;i++){const a=rooms[i-1],b=rooms[i],ax=Math.floor(a.x+a.w/2),ay=Math.floor(a.y+a.h/2),bx=Math.floor(b.x+b.w/2),by=Math.floor(b.y+b.h/2),cells=[];
  const hf=R()<.5;let x=ax,y=ay;const step=(tx,ty)=>{while(x!==tx||y!==ty){if(x!==tx)x+=Math.sign(tx-x);else y+=Math.sign(ty-y);if(!g[y][x]){g[y][x]=2;cells.push([x,y])}}};if(hf){step(bx,ay);step(bx,by)}else{step(ax,by);step(bx,by)}corr.push(cells)}
 const inRoom=(x,y)=>rooms.find(r=>x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h);const free=(r,m)=>{for(let t=0;t<200;t++){const x=r.x+m+Math.floor(R()*(r.w-m*2)),y=r.y+m+Math.floor(R()*(r.h-m*2));if(!objs.some(o=>o.tx===x&&o.ty===y))return [x,y]}return [r.x+1,r.y+1]};
 const objs=[],mons=[],zm=G.Z.mons.filter(k=>!EN[k].boss&&!EN[k].rare&&!EN[k].fb),lv=E.lv;
 const grp=(r,n,boss)=>{const [x,y]=free(r,1);const list=[];for(let k=0;k<n;k++)list.push({type:pick(zm),lvl:lv+Math.floor(R()*2),elite:R()<.35+E.tier*.1});mons.push({x:(x+.5)*DGT,y:(y+.5)*DGT,hx:(x+.5)*DGT,hy:(y+.5)*DGT,room:r.i,list,type:list[0].type,alive:true,t:R()*5,face:1})};
 const ob=(k,r,o)=>{const [x,y]=free(r,1);objs.push(Object.assign({k,tx:x,ty:y,x:(x+.5)*DGT,y:(y+.5)*DGT,room:r.i},o||{}));return objs[objs.length-1]};
 for(const r of rooms){if(r.type==='start'){ob('exit',r,{solid:1})}
  if(r.type==='mon'){grp(r,2+E.tier>2?3:2);grp(r,2+(R()<.5?1:0))}
  if(r.type==='plates'){for(let k=0;k<3;k++)ob('plate',r,{on:0});grp(r,2)}
  if(r.type==='seal')ob('seal',r,{solid:1,pz:pick(['lights','pipes','dials','code','flood']),done:0});
  if(r.type==='chest'){ob('chest',r,{solid:1,rar:2+(R()<.3?1:0)});grp(r,3)}
  if(r.type==='rest')ob('shrine',r,{solid:1,used:0});
  if(r.type==='key'){ob('chest',r,{solid:1,key:1,rar:2});grp(r,3);grp(r,2)}
  if(r.type==='boss'){const base=zm.slice().sort((a,b)=>(EN[b].hp||1)-(EN[a].hp||1))[0],bk='dgb_'+E.id;EN[bk]=Object.assign({},EN[base],{n:EN[base].n.split(',')[0]+', Zindan Efendisi',fb:1,dg:1,sc:(EN[base].sc||1)*1.35,hp:(EN[base].hp||1)*3.4,atk:(EN[base].atk||1)*1.3,mm:[base],xp:(EN[base].xp||1)*5,g:(EN[base].g||1)*5});
   const cx=r.x+Math.floor(r.w/2),cy=r.y+Math.floor(r.h/2);mons.push({x:(cx+.5)*DGT,y:(cy+.5)*DGT,hx:(cx+.5)*DGT,hy:(cy+.5)*DGT,room:r.i,list:[{type:bk,lvl:lv+2,elite:false}],type:bk,boss:1,alive:true,t:0,face:-1})}
  // süs
  for(let k=0;k<2+Math.floor(R()*3);k++){const [x,y]=free(r,0);objs.push({k:'deco',d:pick(['skull','bone','ribs','bone','barrel','crate','skullpike']),tx:x,ty:y,x:(x+.5)*DGT,y:(y+.5)*DGT+10,room:r.i})}
  for(let x=r.x+1;x<r.x+r.w-1;x+=4)if(R()<.8)objs.push({k:'torch',x:(x+.5)*DGT,y:r.y*DGT-6,tx:x,ty:r.y-1})}
 // tuzaklar: koridorlarda dikenler
 const tc=corr.map((c,i)=>[c,i]).filter(([c])=>c.length>4).sort(()=>R()-.5).slice(0,1+E.tier);for(const [c] of tc){const s=1+Math.floor(R()*(c.length-4));for(let k=0;k<3;k++){const [x,y]=c[s+k];objs.push({k:'spike',tx:x,ty:y,x:(x+.5)*DGT,y:(y+.5)*DGT,off:k*.35+R()*.2})}}
 // kapılar: odaya giriş şartı
 const gates=[];for(let i=1;i<rooms.length;i++){const prev=rooms[i-1].type,need=rooms[i].type==='boss'&&TY.includes('key')?'key':prev==='plates'?'plates':prev==='seal'?'seal':rooms[i].type==='boss'?'clear':null;if(!need)continue;
  const r=rooms[i],cells=[];for(let x=r.x-1;x<=r.x+r.w;x++)for(let y=r.y-1;y<=r.y+r.h;y++){const edge=x===r.x-1||x===r.x+r.w||y===r.y-1||y===r.y+r.h;if(!edge||x<0||y<0||x>=W||y>=H)continue;if(g[y][x]===2)cells.push([x,y])}
  gates.push({room:i,need,prev:i-1,cells,open:false})}
 return {W,H,g,rooms,objs,mons,gates,E,pal:dgPal((G.Z&&G.Z.theme)||'meadow'),start:[(rooms[0].x+2.5)*DGT,(rooms[0].y+rooms[0].h/2+.5)*DGT]}}
/* ---- çizim önbelleği ---- */
function dgBake(D){const P=D.pal,cv=document.createElement('canvas');cv.width=D.W*DGT;cv.height=D.H*DGT;const c=cv.getContext('2d');c.imageSmoothingEnabled=false;const R=dgRng(7);
 const tile=(k,f)=>pxCanvas('dgt_'+P.t+k,16,16,f);
 const fl=[0,1,2].map(v=>tile('f'+v,(Pp,Rr)=>{Rr(0,0,16,16,P.m);const st=[[0,0,8,8],[8,0,8,8],[0,8,8,8],[8,8,8,8]];st.forEach(([x,y,w,h],i)=>{const col=P.f[(i+v)%3];Rr(x+1,y+1,w-1,h-1,col);Rr(x+1,y+1,w-1,1,P.f[(i+v+1)%3]);Rr(x+1,y+1,1,h-1,P.f[(i+v+1)%3]);Rr(x+1,y+h-1,w-1,1,P.m);if((i+v)%3===1){Pp(x+3,y+4,P.m);Pp(x+4,y+5,P.m)}if((i*3+v)%4===0)Pp(x+5,y+3,P.f[(i+v+2)%3])})}));
 const face=tile('w',(Pp,Rr)=>{Rr(0,0,16,16,P.w[1]);for(let r=0;r<4;r++){const o=r%2?4:0;Rr(0,r*4+3,16,1,P.w[2]);for(let x=o;x<16;x+=8)Rr(x,r*4,1,3,P.w[2]);Rr(0,r*4,16,1,P.w[0])}Rr(0,15,16,1,P.t)});
 const top=tile('t',(Pp,Rr)=>{Rr(0,0,16,16,P.t);for(let i=0;i<5;i++)Pp((i*7)%16,(i*11)%16,P.w[2])});
 for(let y=0;y<D.H;y++)for(let x=0;x<D.W;x++){const v=D.g[y][x],X=x*DGT,Y=y*DGT;if(v){c.drawImage(fl[(x*7+y*13)%3],X,Y,DGT,DGT)}else{const below=y+1<D.H&&D.g[y+1][x];c.drawImage(below?face:top,X,Y,DGT,DGT);
  if(!below){if(x>0&&D.g[y][x-1]){c.fillStyle=P.w[0];c.fillRect(X,Y,3,DGT)}if(x+1<D.W&&D.g[y][x+1]){c.fillStyle=P.w[0];c.fillRect(X+DGT-3,Y,3,DGT)}if(y>0&&D.g[y-1][x]){c.fillStyle=P.w[2];c.fillRect(X,Y,DGT,4)}}}}
 // köşe gölgeleri
 c.fillStyle='rgba(0,0,0,.28)';for(let y=1;y<D.H;y++)for(let x=0;x<D.W;x++)if(D.g[y][x]&&!D.g[y-1][x])c.fillRect(x*DGT,y*DGT,DGT,10);
 return cv}
/* ---- giriş / çıkış ---- */
let DG=null;
function dgEnter(E){if(G.bt||DG)return;let D=null;for(let k=0;k<8&&!D;k++)D=dgGen(E,k);if(!D){toast('Zindan kapısı açılmadı, biraz sonra yeniden dene.');return}
 closeAll();D.img=dgBake(D);D.px=D.start[0];D.py=D.start[1];D.path=[];D.t=0;D.safe=1.5;D.dir=2;D.mv=false;D.got={gold:0,items:[]};D.key=0;D.runId='dgpz'+Date.now();
 DG=D;G.dg=D;let el=$('dg14');if(!el){el=document.createElement('div');el.id='dg14';el.innerHTML='<canvas id="dgcv"></canvas><div class="dgbar"><b id="dgname"></b><span id="dginfo"></span><button class="btn sm red" data-dg="exit">Zindandan Çık</button></div>';$('ui').prepend(el);dgWire(el)}
 el.classList.add('open');document.body.classList.add('indg');$('dgname').textContent='⛫ '+E.name+' '+DGROMAN[E.tier]+' · Sv '+E.lv;dgInfo();banner('⛫ '+E.name,DGROMAN[E.tier]+'. kademe · dikkatli ol');try{music('dungeon')}catch(e){}sfx('k:door',.5);
 let last=performance.now();const loop=now=>{if(DG!==D)return;const dt=Math.min(.05,(now-last)/1000);last=now;try{dgStep(D,dt);dgDraw(D)}catch(e){console.warn(e)}requestAnimationFrame(loop)};requestAnimationFrame(loop)}
function dgClose(msg){const D=DG;if(D&&D.th0&&G.Z){G.Z.theme=D.th0;D.th0=null}DG=null;G.dg=null;const el=$('dg14');if(el)el.classList.remove('open');document.body.classList.remove('indg');const p=G.p;p.safeT=3;if(msg)toast(msg,true);try{music(null)}catch(e){}
 if(D&&p.puz)for(const k in p.puz)if(k.startsWith(D.runId))delete p.puz[k];recalc(p);updHUD();saveGame()}
function dgInfo(){const D=DG;if(!D)return;const n=D.rooms.length,cl=D.rooms.filter(r=>!D.mons.some(m=>m.room===r.i&&m.alive)).length;$('dginfo').textContent='Temizlenen oda '+cl+' / '+n+(D.key?' · 🗝 anahtar':'')+(D.got.gold?' · +'+fmtN(D.got.gold)+' altın':'')}
{const _um=updMap;updMap=function(){if(DG)return;return _um.apply(this,arguments)}}
{const _rs=respawn;respawn=function(){if(DG)dgClose('Zindanda yenildin. Kapının önünde kendine geldin.');return _rs.apply(this,arguments)}}
{const _eb=endBattle;endBattle=async function(r){if(DG&&DG.th0){G.Z.theme=DG.th0;DG.th0=null}if(DG&&DG.fight){const m=DG.fight;DG.fight=null;if(r==='win'){m.alive=false;if(m.boss)setTimeout(()=>dgBossDown(DG),400);dgInfo()}else if(r==='flee'){m.stun=4;DG.safe=3;m.x=m.hx;m.y=m.hy}}return _eb.apply(this,arguments)}}
/* ---- mantık ---- */
const dgWalk=(D,tx,ty)=>{if(tx<0||ty<0||tx>=D.W||ty>=D.H||!D.g[ty][tx])return false;for(const gt of D.gates)if(!gt.open&&gt.cells.some(c=>c[0]===tx&&c[1]===ty))return false;if(D.objs.some(o=>o.solid&&o.tx===tx&&o.ty===ty))return false;return true};
function dgPath(D,fx,fy,tx,ty,adj){const k=(x,y)=>y*D.W+x,prev=new Map(),q=[[fx,fy]];prev.set(k(fx,fy),null);let end=null;
 while(q.length){const [x,y]=q.shift();if((x===tx&&y===ty)||(adj&&Math.abs(x-tx)+Math.abs(y-ty)===1)){end=[x,y];break}for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(prev.has(k(X,Y)))continue;if(!dgWalk(D,X,Y)&&!(X===tx&&Y===ty&&!adj))continue;prev.set(k(X,Y),[x,y]);q.push([X,Y])}if(prev.size>4000)break}
 if(!end)return null;const P=[];let c=end;while(c){P.unshift([(c[0]+.5)*DGT,(c[1]+.5)*DGT]);c=prev.get(k(c[0],c[1]))}P.shift();return P}
function dgGateCheck(D){for(const gt of D.gates){if(gt.open)continue;const pr=D.rooms[gt.prev];let ok=false;
  if(gt.need==='plates')ok=D.objs.filter(o=>o.k==='plate'&&o.room===pr.i).every(o=>o.on);else if(gt.need==='seal')ok=D.objs.some(o=>o.k==='seal'&&o.room===pr.i&&o.done);else if(gt.need==='key')ok=D.key>0;else if(gt.need==='lever')ok=D.objs.some(o=>o.k==='tablet'&&o.room===pr.i&&o.done);else ok=!D.mons.some(m=>m.room===pr.i&&m.alive);
  if(ok){gt.open=true;sfx('k:door',.6);shake&&shake(4);feed('⛫ Bir kapı gıcırdayarak açıldı.',1);if(gt.need==='key')D.key--}}}
function dgStep(D,dt){D.t+=dt;const hidden=!!G.bt||G.scene!=='play';$('dg14').style.display=hidden?'none':'';if(hidden)return;
 const busy=['pPuz','pVic','pDead'].some(id=>$(id)&&$(id).classList.contains('open'));if(D.safe>0)D.safe-=dt;
 // seal bulmacası çözüldü mü
 for(const o of D.objs)if(o.k==='seal'&&!o.done&&G.p.puz&&G.p.puz[D.runId+'_'+o.tx])o.done=1;dgGateCheck(D);
 if(busy)return;
 // hareket: klavye ya da yol
 const K=D.keys||{};let kx=(K.d?1:0)-(K.a?1:0),ky=(K.s?1:0)-(K.w?1:0);const sp=235;D.mv=false;
 if(kx||ky){D.path=[];D.tgt=null;const l=Math.hypot(kx,ky),nx=D.px+kx/l*sp*dt,ny=D.py+ky/l*sp*dt;if(dgFree(D,nx,D.py))D.px=nx;if(dgFree(D,D.px,ny))D.py=ny;D.mv=true;D.dir=Math.abs(kx)>Math.abs(ky)?(kx<0?1:3):(ky<0?0:2)}
 else if(D.path.length){const [tx,ty]=D.path[0],dx=tx-D.px,dy=ty-D.py,d=Math.hypot(dx,dy);if(d<4){D.path.shift()}else{const s=Math.min(d,sp*dt);D.px+=dx/d*s;D.py+=dy/d*s;D.mv=true;D.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?1:3):(dy<0?0:2)}}
 const ptx=Math.floor(D.px/DGT),pty=Math.floor(D.py/DGT);
 // hedefe varınca etkileşim
 if(D.tgt&&Math.hypot(D.tgt.x-D.px,D.tgt.y-D.py)<70&&!D.path.length){const o=D.tgt;D.tgt=null;dgUse(D,o)}
 // bastırma levhaları, dikenler
 for(const o of D.objs){if(o.k==='plate'&&!o.on&&o.tx===ptx&&o.ty===pty&&!(o.cd>D.t)){if(typeof dgPlateStep==='function')dgPlateStep(D,o);else{o.on=1;sfx('k:earth1',.5);feed('Taş levha yerine oturdu.',1)}}
  if(o.k==='spike'){const ph=(D.t+o.off)%2.2,up=ph<.6;o.up=up;if(up&&o.tx===ptx&&o.ty===pty&&!(o.hitT>D.t)){o.hitT=D.t+1;const p=G.p,dmg=Math.max(1,Math.round(p.maxHp*(.07+D.E.tier*.02)));p.hp=Math.max(1,p.hp-dmg);txt&&dgPop(D,'-'+dmg,'#ff6a5a');sfx('k:hit1',.5);updHUD()}}}
 // yaratıklar
 const pr=D.rooms.find(r=>ptx>=r.x&&ptx<r.x+r.w&&pty>=r.y&&pty<r.y+r.h);
 for(const m of D.mons){if(!m.alive)continue;m.t+=dt;if(m.stun>0){m.stun-=dt;continue}const dx=D.px-m.x,dy=D.py-m.y,d=Math.hypot(dx,dy);let mx=0,my=0;
  if(pr&&pr.i===m.room&&d<(m.boss?420:330)&&!m.boss){mx=dx/d;my=dy/d}else if(!m.boss){const a=Math.sin(m.t*.7+m.hx)*.5;mx=Math.cos(m.t*.4+a)*.3;my=Math.sin(m.t*.5)*.3;if(Math.hypot(m.x-m.hx,m.y-m.hy)>110){mx=(m.hx-m.x)/110;my=(m.hy-m.y)/110}}
  const s=(pr&&pr.i===m.room?95:40)*dt,nx=m.x+mx*s,ny=m.y+my*s;const r=D.rooms[m.room];if(Math.floor(nx/DGT)>=r.x&&Math.floor(nx/DGT)<r.x+r.w)m.x=nx;if(Math.floor(ny/DGT)>=r.y&&Math.floor(ny/DGT)<r.y+r.h)m.y=ny;if(Math.abs(mx)>.05)m.face=mx<0?-1:1;m.mv=Math.abs(mx)+Math.abs(my)>.1;
  if(d<(m.boss?70:46)&&D.safe<=0){dgFight(D,m,m.boss?'player':'enemy');return}}}
function dgPop(D,t,col){(D.pops=D.pops||[]).push({x:D.px,y:D.py-70,t,col,a:1.2})}
function dgFight(D,m,adv){D.fight=m;if(G.Z&&!D.th0){D.th0=G.Z.theme;G.Z.theme='cave'}D.path=[];D.tgt=null;const d=EN[m.type];const e={custom:m.list.map(x=>({type:x.type,lvl:x.lvl,elite:x.elite})),d,type:m.type,x:-99999,y:-99999,lvl:m.list[0].lvl,boss:false,amb:1};
 if(m.boss)banner('☠ '+d.n.split(',')[0],'Zindanın efendisi uyandı');startBattle(e,adv)}
function dgUse(D,o){const p=G.p;
 if(o.k==='exit'){askConfirm('Zindandan çıkmak istiyor musun?'+(D.done?'':'<br><small>Temizlenmemiş odalar kalır.</small>'),()=>dgClose(D.done?null:'Zindandan çıktın.'));return}
 if(o.k==='portal'){dgClose('⛫ '+D.E.name+' temizlendi!');return}
 if(o.k==='shrine'){if(o.used){toast('Sunak sönmüş.');return}o.used=1;p.hp=Math.min(p.maxHp,p.hp+Math.round(p.maxHp*.5));p.mp=Math.min(p.maxMp,p.mp+Math.round(p.maxMp*.5));sfx('k2:lvl',.4);dgPop(D,'+%50 can','#7be07b');updHUD();return}
 if(o.k==='seal'){if(o.done)return;openPuzzle({id:D.runId+'_'+o.tx,type:o.pz,d:Math.min(5,2+D.E.tier+Math.floor(G.zi/8)),x:p.x,y:p.y});return}
 if(o.k==='chest'){if(o.open)return;o.open=1;const lv=D.E.lv,g=Math.round((40+lv*14)*(1+D.E.tier*.5));p.gold+=g;D.got.gold+=g;let m='+'+fmtN(g)+' altın';
  if(o.key){D.key++;m+=', 🗝 Paslı Anahtar'}else{const it=genItem(lv,o.rar,undefined,p.cls);giveItem(it);D.got.items.push(it);m+=', <span style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</span>'}
  if(o.big){const it=genItem(lv+1,rollW([0,0,0,60,34,6]),undefined,p.cls);giveItem(it);D.got.items.push(it);m+=', <span style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</span>, '+dropGem(lv);addMat('Şeref Nişanı',4+D.E.tier*2);m+=', '+(4+D.E.tier*2)+' Şeref Nişanı'}
  sfx('k:door',.5);toast('📦 '+m,true);dgInfo();refreshUI();return}}
function dgBossDown(D){if(!D)return;const p=G.p,r=D.rooms[D.rooms.length-1],cx=r.x+Math.floor(r.w/2),cy=r.y+Math.floor(r.h/2);D.done=1;
 D.objs.push({k:'chest',big:1,solid:1,tx:cx,ty:cy-2,x:(cx+.5)*DGT,y:(cy-2+.5)*DGT,room:r.i,rar:3},{k:'portal',solid:1,tx:cx,ty:cy+2,x:(cx+.5)*DGT,y:(cy+2+.5)*DGT,room:r.i});
 p.dgCd=p.dgCd||{};p.dgCd[D.E.id]=Date.now()+25*60*1000;p.dgDone=p.dgDone||{};const first=!p.dgDone[D.E.id];p.dgDone[D.E.id]=(p.dgDone[D.E.id]||0)+1;
 if(first){const it=genItem(D.E.lv+2,4,undefined,p.cls);giveItem(it);feed('<b style="color:#ffae3a">İlk temizlik ödülü:</b> <span style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</span>',1)}
 banner('⛫ Zindan Temizlendi',D.E.name+' '+DGROMAN[D.E.tier]);sfx('fanfare-short',.5);dgInfo();saveGame()}
/* ---- girdi ---- */
function dgWire(el){const cv=el.querySelector('#dgcv');
 cv.addEventListener('mousedown',e=>{const D=DG;if(!D||e.button!==0)return;const r=cv.getBoundingClientRect(),z=cv._z||1,wx=(e.clientX-r.left)*cv.width/r.width/z+D.cx,wy=(e.clientY-r.top)*cv.height/r.height/z+D.cy;
  const m=D.mons.find(m=>m.alive&&Math.hypot(m.x-wx,m.y-30-wy)<44);if(m){D.tgt=null;D.path=dgPath(D,Math.floor(D.px/DGT),Math.floor(D.py/DGT),Math.floor(m.x/DGT),Math.floor(m.y/DGT),true)||[];D.chase=m;if(Math.hypot(m.x-D.px,m.y-D.py)<110)dgFight(D,m,'player');return}
  const o=D.objs.find(o=>['exit','portal','shrine','seal','chest','lever','tablet','brazier'].includes(o.k)&&Math.hypot(o.x-wx,o.y-20-wy)<46);const tx=Math.floor((o?o.x:wx)/DGT),ty=Math.floor((o?o.y:wy)/DGT);
  if(o){if(Math.hypot(o.x-D.px,o.y-D.py)<70){dgUse(D,o);return}D.tgt=o;D.path=dgPath(D,Math.floor(D.px/DGT),Math.floor(D.py/DGT),tx,ty,true)||[];return}
  D.tgt=null;const P=dgPath(D,Math.floor(D.px/DGT),Math.floor(D.py/DGT),tx,ty,false);if(P){D.path=P;D.mark={x:(tx+.5)*DGT,y:(ty+.5)*DGT,t:.5}}});
 cv.addEventListener('mousemove',e=>{const D=DG;if(!D)return;const r=cv.getBoundingClientRect();const z=cv._z||1;D.mx=(e.clientX-r.left)*cv.width/r.width/z+D.cx;D.my=(e.clientY-r.top)*cv.height/r.height/z+D.cy});
 el.addEventListener('click',e=>{const b=e.target.closest('[data-dg]');if(b&&b.dataset.dg==='exit'&&DG)dgUse(DG,{k:'exit'})});
 const KM={w:'w',arrowup:'w',s:'s',arrowdown:'s',a:'a',arrowleft:'a',d:'d',arrowright:'d'};
 window.addEventListener('keydown',e=>{if(!DG||G.bt)return;const k=KM[e.key.toLowerCase()];if(k&&!/INPUT|TEXTAREA/.test((e.target||{}).tagName||'')){(DG.keys=DG.keys||{})[k]=1;e.stopPropagation()}},true);
 window.addEventListener('keyup',e=>{if(!DG||G.bt)return;const k=KM[e.key.toLowerCase()];if(k&&DG.keys)DG.keys[k]=0},true)}
/* ---- çizim ---- */
function dgDraw(D){const cv=$('dgcv');if(!cv)return;const W=innerWidth,H=innerHeight;if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}const c=cv.getContext('2d');c.imageSmoothingEnabled=false;
 const z=1.25,vw=W/z,vh=H/z;{const tx=Math.max(0,Math.min(D.W*DGT-vw,D.px-vw/2)),ty=Math.max(0,Math.min(D.H*DGT-vh,D.py-vh/2));if(D.cx==null||Math.abs(tx-D.cx)>vw){D.cx=tx;D.cy=ty}else{D.cx+=(tx-D.cx)*.14;D.cy+=(ty-D.cy)*.14}}
 c.setTransform(1,0,0,1,0,0);c.fillStyle='#050403';c.fillRect(0,0,W,H);c.setTransform(z,0,0,z,-D.cx*z,-D.cy*z);
 // dönüşüm sonrası tıklama koordinatı için ölçek
 cv._z=z;c.drawImage(D.img,0,0);const t=D.t,P=D.pal;
 // kapılar
 for(const gt of D.gates)if(!gt.open)for(const [x,y] of gt.cells){const X=x*DGT,Y=y*DGT;c.fillStyle='#1a1410';c.fillRect(X+4,Y,DGT-8,DGT);c.fillStyle='#6a6460';for(let i=0;i<4;i++)c.fillRect(X+8+i*10,Y+2,4,DGT-4);c.fillStyle='#8a8478';c.fillRect(X+4,Y+10,DGT-8,4);c.fillRect(X+4,Y+30,DGT-8,4);
  c.fillStyle=gt.need==='seal'?'#c08aff':gt.need==='plates'?'#ffd27a':gt.need==='key'?'#ffae3a':'#ff6a5a';c.fillRect(X+DGT/2-4,Y+18,8,8)}
 const L=[];for(const o of D.objs)L.push({y:o.k==='plate'||o.k==='spike'?-1e9+o.y:o.y,o});for(const m of D.mons)if(m.alive)L.push({y:m.y,m});L.push({y:D.py,pl:1});L.sort((a,b)=>a.y-b.y);
 for(const it of L){if(it.pl){const p=G.p;drawShadow(c,D.px,D.py,14);drawChar(c,p.ch,'walk',D.dir,D.mv?1+Math.floor(t*10)%8:0,D.px,D.py,1,{});continue}
  if(it.m){const m=it.m,d=EN[m.type];if(m.boss)glowXY(c,m.x,m.y-40,90,'rgba(255,60,30,.25)');drawShadow(c,m.x,m.y,m.boss?30:14);drawMon(c,d,m.x,m.y,m.boss?1.25:1,m.face,{t:m.t,mv:m.mv,glow:m.boss?'#ff5a30':m.list.some(x=>x.elite)?'#ffcf4a':null});
   const hv=D.mx!=null&&Math.hypot(m.x-D.mx,m.y-30-D.my)<44;label(c,(m.boss?'☠ ':'')+d.n.split(',')[0]+(m.list.length>1?' +'+(m.list.length-1):'')+' · Sv '+m.list[0].lvl,m.x,m.y-monH(d,m.boss?1.25:1)-10,m.boss?'#ff8a6a':hv?'#ffe08a':lvlCol(m.list[0].lvl),11);continue}
  const o=it.o,x=o.x,y=o.y,hv=D.mx!=null&&Math.hypot(o.x-D.mx,o.y-20-D.my)<46;
  if(o.k==='plate'){c.fillStyle='#1a1612';c.fillRect(x-18,y-14,36,28);c.fillStyle=o.on?'#8a7a50':'#a09888';c.fillRect(x-15,y-11+(o.on?3:0),30,22-(o.on?3:0));c.fillStyle=(o.on||o.glow>0)?'#ffd27a':'#5a544c';c.fillRect(x-4,y-3,8,6);if(o.glow>0){c.save();c.globalCompositeOperation='lighter';glowXY(c,x,y,46,'rgba(255,210,120,'+Math.min(.7,o.glow)+')');c.restore()}}
  else if(o.k==='spike'){c.fillStyle='rgba(0,0,0,.35)';c.fillRect(x-20,y-16,40,32);c.fillStyle='#2a2622';for(let i=0;i<9;i++)c.fillRect(x-16+(i%3)*14,y-12+Math.floor(i/3)*12,4,4);const ph=(D.t+o.off)%2.2;if(!o.up&&ph>1.75){c.fillStyle='rgba(255,70,40,'+(.25+Math.sin(D.t*40)*.15)+')';c.fillRect(x-20,y-16,40,32)}if(o.up){c.fillStyle='#c8c4bc';for(let i=0;i<9;i++){const sx=x-16+(i%3)*14,sy=y-12+Math.floor(i/3)*12;c.beginPath();c.moveTo(sx,sy+4);c.lineTo(sx+2,sy-12);c.lineTo(sx+4,sy+4);c.fill()}}}
  else if(o.k==='torch'){drawProp(c,'torch',x,y+30,1);drawFlame(c,x,y-4,.9,t+x)}
  else if(o.k==='deco')drawProp(c,o.d,x,y,o.s||1);
  else if(typeof dgDrawObj==='function'&&dgDrawObj(c,o,t,hv,D)){}
  else if(o.k==='exit'){c.fillStyle='#0c0a08';c.fillRect(x-24,y-30,48,40);c.fillStyle=P.w[0];for(let i=0;i<4;i++)c.fillRect(x-22+i*3,y-26+i*9,44-i*6,6);label(c,'⇧ Çıkış',x,y-40,hv?'#ffe08a':'#c8b890',11)}
  else if(o.k==='portal'){c.save();c.globalCompositeOperation='lighter';glowXY(c,x,y-30,70,'rgba(140,200,255,.45)');c.strokeStyle='#bfe6ff';c.lineWidth=3;c.beginPath();c.ellipse(x,y-30,22+Math.sin(t*3)*2,32,0,0,TAU);c.stroke();c.restore();label(c,'Dışarı Çık',x,y-72,'#bfe6ff',11)}
  else if(o.k==='shrine'){drawProp(c,'menhir',x,y+8,1.1);if(!o.used){c.save();c.globalCompositeOperation='lighter';glowXY(c,x,y-20,50,'rgba(120,255,160,.35)');c.restore()}label(c,o.used?'Sönmüş Sunak':'Şifa Sunağı',x,y-70,o.used?'#9a9080':'#7be07b',11)}
  else if(o.k==='seal'){const T=PZT[o.pz];drawProp(c,'pillar',x,y+10,1);if(!o.done)crystal(c,x,y-100,T.c,t);label(c,o.done?'Çözülmüş Mühür':'Mühür: '+T.n,x,y-130,o.done?'#9a9080':T.c,11)}
  else if(o.k==='chest'){drawProp(c,o.open?(o.big?'chest3_open':'chest_open'):(o.big?'chest3':'chest'),x,y+14,o.big?1.4:1.15);if(!o.open&&hv)label(c,o.big?'Efendinin Hazinesi':o.key?'Paslı Sandık':'Sandık',x,y-30,'#ffd27a',11)}}
 if(D.mark&&D.mark.t>0){D.mark.t-=.016;c.strokeStyle='rgba(255,230,160,'+D.mark.t*2+')';c.lineWidth=2;c.beginPath();c.ellipse(D.mark.x,D.mark.y,14,6,0,0,TAU);c.stroke()}
 // karanlık + ışıklar
 const dk=D.dk||(D.dk=document.createElement('canvas'));if(dk.width!==W||dk.height!==H){dk.width=W;dk.height=H}const g=dk.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.fillStyle='rgba(4,3,6,.84)';g.fillRect(0,0,W,H);g.globalCompositeOperation='destination-out';g.setTransform(z,0,0,z,-D.cx*z,-D.cy*z);
 const hole=(x,y,r,a)=>{const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(0,0,0,'+a+')');gr.addColorStop(.6,'rgba(0,0,0,'+a*.7+')');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)};
 hole(D.px,D.py-20,340,1);for(const o of D.objs){if(o.k==='torch')hole(o.x,o.y+20,170+Math.sin(t*8+o.x)*6,.85);else if(o.k==='seal'&&!o.done)hole(o.x,o.y-60,140,.6);else if(o.k==='portal'||o.k==='shrine')hole(o.x,o.y-20,150,.7);else if(o.k==='brazier')hole(o.x,o.y-20,o.lit?200:60,o.lit?.9:.4);else if(o.k==='vent'&&o.fire)hole(o.x,o.y-10,120,.8)}for(const m of D.mons)if(m.alive&&m.boss)hole(m.x,m.y-30,130,.5);
 c.setTransform(1,0,0,1,0,0);c.drawImage(dk,0,0);c.setTransform(z,0,0,z,-D.cx*z,-D.cy*z);
 for(const q of (D.pops||[])){q.a-=.016;q.y-=.6;c.globalAlpha=Math.max(0,Math.min(1,q.a));label(c,q.t,q.x,q.y,q.col,15);c.globalAlpha=1}D.pops=(D.pops||[]).filter(q=>q.a>0);
 c.setTransform(1,0,0,1,0,0)}
