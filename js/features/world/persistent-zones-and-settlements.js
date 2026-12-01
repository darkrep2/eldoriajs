/* ==== Eldoria 7.2: 2. aşama — kalıcı bölgeler, büyük haritalar, köyler ve şehirler, kervanlar, binekler ==== */

/* ---------- 1) BÖLGE DURUMU KALICI: geçiş / ışınlanma haritayı sıfırlamaz ---------- */
const ZSTATE={};
{const _ez=enterZone;enterZone=async function(zi){const old=G.zi,p=G.p;
 try{if(G.W&&old!=null&&old!==zi&&p){ZSTATE[old]={t:p.play||0,en:(G.enemies||[]).filter(e=>!e.dead&&!e.duel),resp:(G.resp||[]).slice(),nodes:(G.nodes||[]).slice(),ev:(G.events||[]).filter(e=>!e.pzo&&e.t>0),fs:(G.fspots||[]).slice(),gob:G.evtGob,car:G.cars||null}}}catch(e){console.warn(e)}
 const r=await _ez.apply(this,arguments);
 try{const K=ZSTATE[zi];if(K&&p){const el=Math.max(0,(p.play||0)-K.t);
  G.enemies=K.en.map(e=>{e.st='idle';e.dest=null;e.tgt=null;if(e.hx!=null&&Math.hypot(e.x-e.hx,e.y-e.hy)>300){e.x=e.hx;e.y=e.hy}return e});
  G.resp=[];for(const q of K.resp){q.t-=el;if(q.t<=0){if(Math.hypot(p.x-q.x,p.y-q.y)>650){const ne=makeMapEnemy(q.type,q.x,q.y,q.lvl);G.enemies.push(ne)}else{q.t=5;G.resp.push(q)}}else G.resp.push(q)}
  G.nodes=K.nodes.map(n=>{if(n.cd>0)n.cd=Math.max(0,n.cd-el);return n});
  const keepPz=(G.events||[]).filter(e=>e.pzo);G.events=keepPz.concat(K.ev.map(e=>{e.t-=el;return e}).filter(e=>e.t>0));
  G.fspots=K.fs.map(s=>{if(s.cd>0)s.cd=Math.max(0,s.cd-el);return s});if(K.gob&&K.gob.e&&!K.gob.e.dead)G.evtGob=K.gob;if(K.car)G.cars=K.car;
  delete ZSTATE[zi]}}catch(e){console.warn(e)}
 return r}}

/* ---------- 2) GÖREV PANELİ: küçült / büyüt ---------- */
{const _rt=renderTracker;renderTracker=function(){const r=_rt.apply(this,arguments);try{const t=$('tracker');if(!t)return r;const p=G.p;const min=p&&p.trMin;t.classList.toggle('trmin',!!min);
 let b=t.querySelector('.trtog');if(!b){t.insertAdjacentHTML('afterbegin','<button class="trtog" data-act="trtog"></button>');b=t.querySelector('.trtog')}b.textContent=min?'▸':'▾';b.dataset.tx=min?'Görevleri göster':'Görevleri küçült'}catch(e){}return r}}
{const _a=act;act=function(a){if(a==='trtog'){const p=G.p;p.trMin=!p.trMin;renderTracker();saveGame();return}return _a.apply(this,arguments)}}

/* ---------- 3) KASABA ATLASI ---------- */
for(const k in TOWNP){const r=TOWNP[k];WA.props[k]=[r[0],r[1],r[2],r[3],r[4],null,'assets/w/town.png']}
{const _dp=drawProp;drawProp=function(c,key,x,y,s,alpha){const r=WA.props[key];if(!r||!r[6])return _dp.apply(this,arguments);const im=img(r[6]);if(!im)return;s=s||1;const w=r[2]*s,h=r[3]*s;
 if(alpha!=null){c.save();c.globalAlpha*=alpha}c.drawImage(im,r[0],r[1],r[2],r[3],Math.round(x-w/2),Math.round(y-h*r[4]),w,h);if(alpha!=null)c.restore()}}

/* ---------- 4) ŞEHİR VE KÖY YERLEŞİMİ ---------- */
const CITYN=['Köyü','Kasabası','Kalesi'],VILN=['Değirmenköy','Söğütlü','Kuzuluk','Taşpınar','Ardıçlı','Yelkovan','Karaağaç','Gümüşdere','Ilıcak','Kırlangıç','Meşelik','Ballıca','Sazlıdere','Ulupınar','Kayabaşı','Dutluk','Akçakavak','Çamlıbel','Yazlık','Börkçü','Elmalı','Çınarlı','Kuyucak','Altınova','Bozdoğan','Yeşilyurt','Tilkili','Pınarbaşı','Koyunlu','Tepeköy'];
const ELDN=['Yaşlı Hamit','Muhtar Sevim','Dede Korkut','Nine Fadime','Muhtar İlyas','Yaşlı Selim','Ana Gülbahar','Muhtar Tahir'];
const INNN=['Hancı Rıza','Hancı Peri','Hancı Bekir','Hancı Leyla'],VSHN=['Seyyar Tüccar Ali','Tüccar Melek','Tüccar Osman','Tüccar Nazlı'];
function buildTowns(o){const {W,H,camp,villages,obs,lights,gdeco,T,R,zi,Zn,drawPropG}=o,tier=camp.tier||0,bd=zi>=8?'stone':(T.bld||'timber'),cx=camp.x,cy=camp.y,r=camp.r;
 const rects=[],npcPos={};
 const pw=(k,s)=>{const q=WA.props[k];return q?[q[2]*(s||1),q[3]*(s||1)]:[32,32]};
 const free=(x0,y0,x1,y1,m)=>!rects.some(q=>x0<q[2]+m&&x1>q[0]-m&&y0<q[3]+m&&y1>q[1]-m);
 const bld=(k,x,y,s,m)=>{if(!WA.props[k])return false;const [w,h]=pw(k,s);const R0=[x-w/2,y-h,x+w/2,y];if(m!=null&&!free(...R0,m))return false;rects.push(R0);obs.push({x,y,k,s,box:[x-w/2+6,y-Math.min(h*.45,110),x+w/2-6,y-2]});return true};
 const prop=(k,x,y,s,rr,m)=>{if(!WA.props[k])return false;const [w,h]=pw(k,s);const R0=[x-w/2,y-Math.min(h,40),x+w/2,y];if(m!=null&&!free(...R0,m))return false;rects.push(R0);obs.push({x,y,k,s,r:rr==null?Math.max(8,w*.3):rr});return true};
 const deco=(k,x,y,s)=>{if(WA.props[k])gdeco.push([k,x,y,s||1])};
 const S=tier===0?1.6:tier===1?1.55:1.5,b=n=>'tb_'+bd+'_'+n;
 // ---- ŞEHİR ----
 const way={x:cx,y:cy+175};rects.push([way.x-80,way.y-140,way.x+80,way.y+30]);obs.push({x:way.x,y:way.y,k:'runegate',r:24,way:1,s:1});lights.push({x:way.x,y:way.y-40,r:170});
 rects.push([cx-150,cy-100,cx+150,cy+80]);// meydan boş
 // kuzey sıra
 const inn=tier?b('inn_great'):b('inn'),smi=tier?b('smithy_great'):b('smithy');
 const north=cy-175-tier*20;
 bld(inn,cx-250-tier*40,north,S);npcPos.shop=[cx-250-tier*40,north+34];
 bld(b('board'),cx,north+10,1.5);npcPos.quest=[cx,north+44];
 bld(smi,cx+250+tier*40,north,S);npcPos.smith=[cx+250+tier*40,north+34];
 if(tier===2){bld(b('hall_great'),cx,north-150,S);for(const dx of [-150,150])prop('td_ban_'+(['r','b'][dx>0?1:0]),cx+dx,north-120,1.4,6)}
 // batı: şapel, doğu: belediye / pazar binası
 const ch=tier===0?b('chapel'):tier===1?b('chapel_hill'):b('chapel_great');bld(ch,cx-r*.82,cy+30,tier?1.3:S);npcPos.lore=[cx-r*.82+50,cy+60];npcPos.rift=[cx-r*.82-50,cy+70];
 if(tier>=1)bld(tier===1?b('hall'):b('auction_great'),cx+r*.8,cy+20,tier===1?S:1.3);
 npcPos.bounty=[cx+r*.55,cy-50];
 // meydan merkezi
 if(tier===0)prop('td_well_roof',cx+120,cy-20,1.3,22);
 else if(tier===1){prop(b('fountain'),cx,cy-10,1.2,40)}
 else{prop('td_monument',cx,cy-10,1.6,46);prop(b('fountain'),cx-190,cy+40,1.1,40);prop(b('fountain'),cx+190,cy+40,1.1,40);for(const [dx,k] of [[-90,'td_st_knight'],[90,'td_st_angel']])prop(k,cx+dx,cy-30,1.4,10)}
 // pazar
 const nst=[2,4,6][tier];for(let i=0;i<nst;i++){const x=cx+140+(i%3)*86,y=cy+110+Math.floor(i/3)*120;prop('td_stall'+(i%4),x,y,1.2,26,4)}
 npcPos.craft=[cx+140,cy+80];npcPos.side=[cx-190,cy+130];npcPos.caravan=[cx+r*.62,cy+r*.45];
 // evler halkası
 const HS=tier===0?['house_cottage','house_gable','house_croft','house_lane']:tier===1?['house_row','house_tall','house_gable','house_wide','house_lane','house_cottage']:['house_manor','house_tall','house_wide','house_row','house_gable','house_lane'];
 const nh=[7,12,18][tier];for(let i=0;i<nh;i++){const a=i/nh*6.283+.18,d=r*(.68+(i%2)*.16),x=cx+Math.cos(a)*d,y=cy+Math.sin(a)*d*.82,k=b(HS[i%HS.length]);bld(k,x,y,tier===2?1.35:1.45,18)}
 // surlar: kesintisiz halka, doğu/batı/güney kapıları
 const wr=r+80,wry=(r+80)*.82,pier=tier===0?'tb_palisade_pier_tall':tier===1?'tb_stone_pier':'tb_stone_pier_tall',ps=1.5,pwid=32*ps*.92;
 {let a=0,n=0;while(a<6.283){const x=cx+Math.cos(a)*wr,y=cy+Math.sin(a)*wry+10;const gap=Math.abs(Math.cos(a))>.965||Math.abs(a-1.5708)<.2;
  if(!gap){n++;if(tier>=1&&n%14===0)bld(b('tower'),x,y,1.5);else prop(pier,x,y,ps,16,null)}
  const dx=-Math.sin(a)*wr,dy=Math.cos(a)*wry,sp=Math.hypot(dx,dy);a+=pwid/sp}}
 if(tier>=1){bld(b('gate_ew'),cx-wr,cy+10,1.4);bld(b('gate_ew'),cx+wr,cy+10,1.4);bld(b('gate_ns'),cx,cy+wry+30,1.4)}
 else{for(const [x,y] of [[cx-wr,cy-50],[cx-wr,cy+80],[cx+wr,cy-50],[cx+wr,cy+80]])bld('tb_palisade_tower',x,y,1.5)}
 rects.push([cx-wr-90,cy-70,cx-wr+90,cy+90],[cx+wr-90,cy-70,cx+wr+90,cy+90]);
 // süsler
 const nl=[0,6,12][tier];for(let i=0;i<nl;i++){const a=i/nl*6.283+.3,x=cx+Math.cos(a)*r*.5,y=cy+Math.sin(a)*r*.42;if(prop('td_lamp',x,y,1.4,5,6))lights.push({x,y:y-60,r:120})}
 for(const [dx,dy] of [[-45,-158],[45,-158]]){obs.push({x:cx+dx,y:north+20+dy+158-20,k:'torch',r:6});lights.push({x:cx+dx,y:north-30,r:120})}
 const D=[['barrel',-330,-150],['crate',-312,-134],['td_bench',-120,95],['td_bench',120,95],['td_cart_hand',-r*.6,cy?r*.3:0],['td_firewood',r*.45,-r*.55],['td_hay_heap',-r*.45,r*.55]];
 for(const [k,dx,dy] of D)prop(k,cx+dx,cy+dy,1.2,10,4);
 if(tier>=1)for(const [i,c] of ['r','b','g','y'].entries())prop('td_ban_'+c,cx-120+i*80,north-tier*10-90,1.2,5,0);
 lights.push({x:cx,y:cy-10,r:260+tier*60});
 // ---- KÖYLER ----
 const used={},vnpcs=[];
 villages.forEach((v,vi)=>{let nm=VILN[(zi*3+vi*7)%VILN.length];v.name=nm;
  const vx=v.x,vy=v.y;rects.push([vx-70,vy-60,vx+70,vy+50]);
  if(tier===0||R()<.5)prop('td_well_roof',vx,vy-10,1.25,22);else prop('td_well_ring',vx,vy,1.3,22);
  const HV=tier===0?['tc_cot_a','tc_cot_b','tc_cot_c','tc_cot_d','tc_long_e','tc_long_f']:tier===1?['tc_cot_a','tc_cot_d','tc_long_f','tb_timber_house_cottage','tb_timber_house_croft','tb_timber_house_gable']:['tb_stone_house_cottage','tb_stone_house_lane','tb_stone_house_gable','tb_stone_house_croft','tc_cot_b'];
  const VLAY=[[-175,-112],[-55,-158],[75,-158],[185,-105],[-175,48],[-55,112],[78,112],[185,58]],vn=6+Math.floor(R()*3);for(let i=0;i<vn;i++){const [dx,dy]=VLAY[i],key=HV[(i+vi)%HV.length];bld(key,vx+dx,vy+dy,1.15,12)}
  // tarla
  const fa=R()*6.283,fx=vx+Math.cos(fa)*360,fy=vy+Math.sin(fa)*240;for(let i=0;i<6;i++)for(let j=0;j<3;j++)deco('wheat',fx-120+i*44,fy-34+j*32,1);
  prop('scarecrow',fx+150,fy,1,6,0);prop('td_hay_round',fx-170,fy+30,1,16,0);prop(R()<.5?'td_woodshed':'td_haycover',vx+(R()<.5?-1:1)*230,vy+150,1.2,24,8);prop('td_cart_s'+(1+Math.floor(R()*2)),vx+90,vy+70,1.2,14,6);
  prop('td_trough',vx-110,vy+80,1.1,14,6);prop('td_stall'+(vi%4),vx+150,vy-40,1.1,24,6);prop('td_firewood',vx-150,vy-60,1.1,12,6);
  if(tier>=1)for(let i=0;i<3;i++){const a=i*2.1+.5;if(prop('td_lamp',vx+Math.cos(a)*100,vy+Math.sin(a)*70,1.3,5,6))lights.push({x:vx+Math.cos(a)*100,y:vy+Math.sin(a)*70-55,r:110})}
  lights.push({x:vx,y:vy-10,r:220});
  const eid='el'+zi+'_'+vi;v.ids=[eid,'in'+zi+'_'+vi,'vs'+zi+'_'+vi];
  const villageInn=b(tier>=1?'inn_great':'inn');bld(villageInn,vx,vy-315,1.05,10);
  npcPos[eid]=[vx-60,vy+40];npcPos['in'+zi+'_'+vi]=[vx,vy-270];npcPos['vs'+zi+'_'+vi]=[vx+150,vy-10];
  vnpcs.push({id:eid,n:ELDN[(zi+vi)%ELDN.length],role:'elder',hi:nm+' köyüne hoş geldin. Burada herkes birbirini tanır; dertlerimizi de.',quests:(Zn.vq&&Zn.vq[vi])||[]},
   {id:'in'+zi+'_'+vi,n:INNN[(zi+vi)%INNN.length],role:'inn',hi:'Sıcak bir yatak ve sıcak bir çorba. Yorgun görünüyorsun, gezgin.'},
   {id:'vs'+zi+'_'+vi,n:VSHN[(zi*2+vi)%VSHN.length],role:'shop',hi:'Şehre gitmene gerek yok, ne lazımsa bende var.'})});
 vnpcs.push({id:'cv'+zi,n:['Kervanbaşı Yusuf','Kervanbaşı Zehra','Kervanbaşı Murat'][zi%3],role:'caravan',quests:['q'+zi+'_car'],hi:'Yollar tehlikeli, mallar değerli. Kervanımı köylere ulaştıracak sağlam bir kılıç arıyorum.'});npcPos['cv'+zi]=npcPos.caravan;
 // köy görevi olmayan muhtarlara kalan görevleri ver
 if(Zn.vq&&Zn.vq.length>villages.length&&vnpcs.length){for(let i=villages.length;i<Zn.vq.length;i++)vnpcs[0].quests=vnpcs[0].quests.concat(Zn.vq[i]);for(const id of vnpcs[0].quests)QS[id].npc=vnpcs[0].id}
 // rol konumlarını kimliklere çevir
 const P={};const seen={};for(const n of Zn.npcs){if(npcPos[n.role]&&!seen[n.role]){P[n.id]=npcPos[n.role];seen[n.role]=1}}for(const k in npcPos)if(/^(el|in|vs|cv)\d/.test(k))P[k]=npcPos[k];
 Zn._npcPos=P;Zn._vnpcs=vnpcs;camp.name=Zn.name.split(' ')[0]+' '+CITYN[tier];
 return way}
// köy görevleri: muhtarlara
ZONES.forEach((Zn,zi)=>{const nv=zi===0?2:3,L=[];for(const id of ['q'+zi+'_x1','q'+zi+'_x2','q'+zi+'_x3','q'+zi+'_x5','q'+zi+'_x7','q'+zi+'_s3'])if(QS[id])L.push(id);
 Zn.vq=Array.from({length:nv},()=>[]);L.forEach((id,i)=>{const vi=i%nv,eid='el'+zi+'_'+vi;Zn.vq[vi].push(id);const old=Zn.npcs.find(n=>n.id===QS[id].npc);if(old&&old.quests)old.quests=old.quests.filter(x=>x!==id);QS[id].npc=eid})});
Object.assign(ROLEN,{elder:'Köy Muhtarı',inn:'Hancı',caravan:'Kervanbaşı'});
Object.assign(ROLED,{elder:'Köyün muhtarı. Köye özgü görevler verir.',inn:'Dinlen: can ve kaynak dolar, bir süre tecrübe bonusu.',caravan:'Kervan koruma görevleri verir: kervanı köye sağ salim ulaştır.'});

/* ---------- 5) HAN ve KERVANBAŞI PANELLERİ ---------- */
const restCost=()=>Math.round(10+G.Z.lv[1]*6);
{const _rn=renderNpc;renderNpc=function(){const r=_rn.apply(this,arguments);try{const n=G.openNpc,B=$('npcBody');if(!n||!B)return r;
 if(n.role==='inn'){const c=restCost(),p=G.p;B.insertAdjacentHTML('beforeend','<div class="qcard"><h6>🛏 Handa Dinlen</h6><p>Canın ve kaynağın tamamen dolar. Sıcak yemek ve rahat yatak: 10 dakika <b>+%15 tecrübe</b>.</p><button class="btn sm gold" data-act="rest"'+(p.gold<c?' disabled':'')+'>Dinlen · '+fmtN(c)+' altın</button></div>')}
 if(n.role==='caravan')B.insertAdjacentHTML('beforeend',caravanHTML())}catch(e){console.warn(e)}return r}}
{const _a=act;act=function(a){const [k,v]=String(a).split(':');
 if(k==='rest'){const p=G.p,c=restCost();if(p.gold<c)return;p.gold-=c;p.hp=p.maxHp;if(p.cls!=='warrior')p.mp=p.maxMp;mapBuff('xp',.15,600,'Dinlenmiş');sfx('k2:lvl',.4);toast('🛏 Güzel bir uyku çektin. Can ve kaynak doldu.');refreshUI();saveGame();return}
 if(k==='carstart'){caravanStart(+v);return}
 return _a.apply(this,arguments)}}

/* ---------- 6) KERVANLAR ---------- */
function roadPath(fromI,toI){const W=G.W;if(!W||!W.edges)return null;const adj={};W.edges.forEach((e,k)=>{(adj[e[0]]=adj[e[0]]||[]).push([e[1],k,0]);(adj[e[1]]=adj[e[1]]||[]).push([e[0],k,1])});
 const prev={},q=[fromI];prev[fromI]=null;while(q.length){const n=q.shift();if(n===toI)break;for(const [m,k,rev] of (adj[n]||[]))if(!(m in prev)){prev[m]=[n,k,rev];q.push(m)}}
 if(!(toI in prev))return null;const segs=[];let n=toI;while(prev[n]){const [pn,k,rev]=prev[n];let pts=W.routes[k].slice();if(rev)pts.reverse();segs.unshift(pts);n=pn}
 const out=[];segs.forEach(s=>s.forEach(pt=>{const l=out[out.length-1];if(!l||Math.hypot(l.x-pt.x,l.y-pt.y)>4)out.push({x:pt.x,y:pt.y})}));return out}
const vilIdx=v=>G.W.regions.findIndex(r=>r.vil===v);
function carReward(v){const lv=G.Z.lv[1],d=Math.hypot(v.x-G.W.camp.x,v.y-G.W.camp.y);return {g:Math.round((40+lv*22)*(1+d/2500)),tok:3+Math.floor(lv/15),xp:Math.round(need(G.p.lvl)*.1)}}
function caravanHTML(){const W=G.W,p=G.p;p.carCd=p.carCd||{};let h='<div class="qcard"><h6>🐎 Kervan Yolları</h6><p class="mt">Kervana eşlik et: yanında kal (uzaklaşırsan bekler), pusuları püskürt. Kervan hasar alırsa mal kaybolur.</p>';
 if(G.car)return h+'<p class="ok">Şu an bir kervana eşlik ediyorsun: '+G.car.v.name+' yolunda.</p></div>';
 (W.towns||[]).forEach((v,i)=>{const R=carReward(v),cd=Math.max(0,(p.carCd[G.zi+'_'+i]||0)-(p.play||0));h+='<div class="carrow"><b>'+v.name+'</b><small>'+Math.round(Math.hypot(v.x-W.camp.x,v.y-W.camp.y)/32)+' adım · '+fmtN(R.g)+' altın · '+R.tok+' Şeref Nişanı</small>'+(cd>0?'<span class="mt">Yeni kervan '+Math.ceil(cd/60)+' dk sonra</span>':'<button class="btn sm gold" data-act="carstart:'+i+'">Yola Çık</button>')+'</div>'});
 return h+'</div>'}
function caravanStart(i){const W=G.W,v=W.towns[i];if(!v||G.car)return;const path=roadPath(0,vilIdx(v));if(!path||path.length<2){toast('Bu köye giden yol bulunamadı.');return}
 G.car={v,vi:i,path,seg:0,x:path[0].x,y:path[0].y,hp:100,amb:[.33,.68],done:0,dist:0,total:path.reduce((a,p,k)=>k?a+Math.hypot(p.x-path[k-1].x,p.y-path[k-1].y):0,0),face:1,wait:0};
 closeAll();banner('🐎 Kervan Yola Çıktı',v.name+' köyüne eşlik et');sfx('k2:lvl',.4);feed('<b style="color:#e8c48a">🐎 Kervan:</b> '+v.name+' yolunda. Yanında kal!',1)}
function caravanTick(dt){const C=G.car,p=G.p;if(!C||G.bt||G.scene!=='play')return;
 const amb=G.enemies.filter(e=>e.carAmb&&!e.dead);const near=Math.hypot(p.x-C.x,p.y-C.y)<650;
 for(const e of amb)if(Math.hypot(e.x-C.x,e.y-C.y)<140){C.hp-=dt*3.2;if(Math.random()<dt*2)txt&&txt(C.x,C.y-70,'-'+Math.ceil(dt*30),'#ff7a6a')}
 if(C.hp<=0){feed('<b style="color:#ff6a5a">🐎 Kervan yağmalandı!</b> Mallar kayboldu.',1);toast('Kervan yağmalandı. Görev başarısız.');G.enemies.forEach(e=>{if(e.carAmb)e.carAmb=0});G.car=null;return}
 if(!near||amb.some(e=>Math.hypot(e.x-C.x,e.y-C.y)<600)){C.mv=false;C.wait+=dt;return}
 C.mv=true;let step=72*dt;while(step>0&&C.seg<C.path.length-1){const a=C.path[C.seg+1],dx=a.x-C.x,dy=a.y-C.y,d=Math.hypot(dx,dy);if(d<=step){C.x=a.x;C.y=a.y;C.seg++;step-=d;C.dist+=d}else{C.x+=dx/d*step;C.y+=dy/d*step;C.dist+=step;C.face=dx<0?-1:1;step=0}}
 const f=C.dist/Math.max(1,C.total);if(C.amb.length&&f>=C.amb[0]){C.amb.shift();const ms=G.Z.mons,n=3+Math.floor(Math.random()*2);for(let i=0;i<n;i++){const a=Math.random()*6.283,x=C.x+Math.cos(a)*260,y=C.y+Math.sin(a)*200;const e=makeMapEnemy(pick(ms),x,y,cl(p.lvl+1,G.Z.lv[0],G.Z.lv[1]+2),i===0);e.carAmb=1;e.st='chase';G.enemies.push(e);monPre(e.d)}
  banner('⚔ Pusu!','Haydutlar kervana saldırıyor');sfx('hiss-big',.4)}
 if(C.seg>=C.path.length-1){const R=carReward(C.v);p.gold+=R.g;addMat('Şeref Nişanı',R.tok);addXp(R.xp);p.carCd=p.carCd||{};p.carCd[G.zi+'_'+C.vi]=(p.play||0)+480;
  let m='+'+fmtN(R.g)+' altın, +'+R.tok+' Şeref Nişanı';if(C.hp>=80&&Math.random()<.5){const it=genItem(G.Z.lv[1]+1,rollW([0,10,55,30,5,0]),undefined,p.cls);giveItem(it);m+=', <span style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</span>'}
  banner('🐎 Kervan Ulaştı!',C.v.name);toast('Kervan sağ salim ulaştı ('+Math.round(C.hp)+'% mal): '+m,true);sfx('k2:win',.5);try{qEv('caravan',1)}catch(e){}G.car=null;saveGame()}}
setInterval(()=>{try{caravanTick(.1)}catch(e){console.warn(e)}},100);
function drawCaravan(c,C){const t=G.t;drawShadow(c,C.x,C.y,40);c.save();if(C.face<0){c.translate(C.x*2,0);c.scale(-1,1)}drawProp(c,'td_wagon_r',C.x,C.y,1.15);c.restore();
 // eşlikçiler
 const off=[[-70,10],[60,18]];off.forEach(([dx,dy],i)=>{const ch=G._carGuard;if(ch)drawChar(c,ch,'walk',C.face<0?1:3,C.mv?1+Math.floor(t*9+i*3)%8:0,C.x+dx*(C.face<0?-1:1),C.y+dy,1)});
 c.save();c.fillStyle='rgba(0,0,0,.6)';c.fillRect(C.x-40,C.y-140,80,7);c.fillStyle=C.hp>50?'#7be07b':C.hp>25?'#ffd04a':'#ff6a5a';c.fillRect(C.x-39,C.y-139,78*C.hp/100,5);c.restore();
 label(c,'Kervan'+(C.mv?'':' · seni bekliyor'),C.x,C.y-150,'#e8c48a',11)}
(async()=>{try{const L={sex:'m',skin:'bronze',hair:'plain',hc:'black',eyes:'brown',vis:['c_chain','l_pants_gray','f_boots_black','h_mail_steel','sp_spear_iron']};await preloadLook(L);G._carGuard=charSprite(L)}catch(e){}})();
// kervan quest: kervanbaşından
ZONES.forEach((Zn,zi)=>{addQ('q'+zi+'_car',{z:zi,npc:'cv'+zi,pre:0,t:'Kervan Yolu',tx:'İlk kervanımı köylerden birine ulaştır. Pusulara dikkat et.',kind:'ev',ev:'caravan',n:1,en:[],min:Zn.lv[0],lv:Zn.lv[0]+1,xpf:.2,gf:1.5,item:1,_x9:1})});
QEV.caravan='Bir kervanı köye ulaştır';

/* ---------- 7) KASABA HAYATI: halk, muhafızlar, hayvanlar ---------- */
const FOLKV=[['c_shirt_white','l_pants_brown','f_shoes_brown'],['c_shirt_forest','l_pants_navy','f_shoes_black'],['c_tabard_yellow','l_pants_brown','f_boots_brown'],['c_shirt_maroon','l_pants_black','f_shoes_brown'],['c_robe_brown','f_shoes_brown'],['c_shirt_navy','l_pants_gray','f_boots_black','h_feather_maroon'],['c_tabard_white','l_pants_navy','f_boots_brown'],['c_leather_brown','l_pants_brown','f_boots_brown']];
const GUARDV=['c_chain','c_tabard_white','l_pants_gray','f_boots_black','h_mail_steel','sp_spear_iron'];
const FOLKLINES=[
 {n:'Çiftçi',say:'Bu yıl tarlanın bereketi iyi; yalnız kurtlar sürüye dadandı.'},
 {n:'Zanaatkâr',say:'İyi işçilik sabır ister. Ucuz malzeme ustanın elinde bile zor şekil alır.'},
 {n:'Tüccar Çırağı',say:'Kervan yolu açıkken deri, cevher ve kumaşın alıcısı eksik olmaz.'},
 {n:'Gezgin',say:'Eski taş işaretlerini takip edersen çoğu kişinin bilmediği patikalara çıkarsın.'},
 {n:'Değirmenci',say:'Un öğütmek emek ister; hasat iyi olursa kış daha kolay geçer.'},
 {n:'Çoban',say:'Hava kararmadan sürüyü ağıla sokarım. Gece avcıları daha cesur olur.'},
 {n:'Fırıncı',say:'Pazar sabahı ekmek erken tükeniyor; fırını gün doğmadan yakıyorum.'},
 {n:'Balıkçı',say:'Sabah sisi dağılmadan kıyıda balık daha bol olur.'},
 {n:'Dokumacı',say:'Temiz yün ve sağlam keten bulursan atölyeme getir; ziyan etmem.'},
 {n:'Kasabalı',say:'Kervanlar meydana ulaştığında herkesin yüzü biraz olsun güler.'}
];
const FOLKP={};
async function folkPool(){const tier=(G.W&&G.W.camp.tier)||0,key='t'+tier;if(FOLKP[key])return FOLKP[key];const L=[];
 for(let i=0;i<6;i++){const sex=i%3===1?'f':'m',l={sex,skin:pick(['light','bronze','olive','brown']),hair:pick(['plain','messy1','long','ponytail','bob']),hc:pick(['darkbrown','blonde','black','redhead']),eyes:'brown',vis:FOLKV[(i+tier*2)%FOLKV.length].slice()};try{await preloadLook(l);L.push(charSprite(l))}catch(e){}}
 const g={sex:'m',skin:'light',hair:'plain',hc:'black',eyes:'brown',vis:GUARDV.slice()};try{await preloadLook(g);L.guard=charSprite(g)}catch(e){}
 return FOLKP[key]=L}
const ANIMK={cow:.55,sheep:.42,pig:.42,chicken:1,llama:.55};
async function townLife(){const W=G.W;if(!W)return;G.events=(G.events||[]).filter(e=>!(e.k==='folk'||e.k==='animal'||e.k==='carv'));const pool=await folkPool();if(!pool.length)return;const tier=W.camp.tier||0;
 const add=(x,y,home,hr,o)=>{const line=pick(FOLKLINES);G.events.push(Object.assign({k:'folk',pzo:1,t:1e12,x,y,hx:home.x,hy:home.y,hr,tx:x,ty:y,wait:Math.random()*3,dir:2,ch:pick(pool),n:line.n,say:line.say},o||{}))};
 const nc=[6,12,18][tier];for(let i=0;i<nc;i++){const a=Math.random()*6.283,d=Math.random()*W.camp.r*.7;add(W.camp.x+Math.cos(a)*d,W.camp.y+Math.sin(a)*d*.8,W.camp,W.camp.r*.75)}
 if(tier>=1&&pool.guard){const wr=W.camp.r+80;for(const [x,y,dir] of [[W.camp.x-wr+40,W.camp.y+60,3],[W.camp.x+wr-40,W.camp.y+60,1],[W.camp.x-40,W.camp.y+(wr*.82)+20,2],[W.camp.x+40,W.camp.y+(wr*.82)+20,2]])G.events.push({k:'folk',pzo:1,t:1e12,x,y,hx:x,hy:y,hr:0,tx:x,ty:y,wait:1e9,dir,ch:pool.guard,n:'Şehir Muhafızı',say:'Şehir güvende. Sorun çıkarma, gezgin.',guard:1})}
 for(const v of (W.towns||[])){for(let i=0;i<3;i++){const a=Math.random()*6.283;add(v.x+Math.cos(a)*90,v.y+Math.sin(a)*60,v,v.r*.8)}
  const kinds=['cow','sheep','chicken','pig','chicken'].concat(G.Z.theme==='snow'||G.Z.theme==='sky'?['llama']:[]);const na=4+Math.floor(Math.random()*4);
  for(let i=0;i<na;i++){const a=Math.random()*6.283,d=180+Math.random()*160,x=v.x+Math.cos(a)*d,y=v.y+Math.sin(a)*d*.75;if(blockedAt(x,y,12))continue;G.events.push({k:'animal',pzo:1,t:1e12,a:pick(kinds),x,y,hx:x,hy:y,hr:90,tx:x,ty:y,wait:Math.random()*4,dir:2})}}
 if(G.car)G.events.push({k:'carv',pzo:1,t:1e12,x:G.car.x,y:G.car.y})}
function lifeTick(dt){if(!G.events||G.bt)return;for(const e of G.events){if(e.k==='carv'){if(G.car){e.x=G.car.x;e.y=G.car.y}continue}if(e.k!=='folk'&&e.k!=='animal')continue;
 if(e.wait>0){e.wait-=dt;e.mv=false;continue}const dx=e.tx-e.x,dy=e.ty-e.y,d=Math.hypot(dx,dy);
 if(d<4){e.mv=false;e.wait=e.k==='animal'?2+Math.random()*5:1+Math.random()*4;const a=Math.random()*6.283,rr=Math.random()*e.hr;e.tx=e.hx+Math.cos(a)*rr;e.ty=e.hy+Math.sin(a)*rr*.75;continue}
 const sp=(e.k==='animal'?(e.a==='chicken'?40:28):55)*dt,nx=e.x+dx/d*sp,ny=e.y+dy/d*sp;if(blockedAt(nx,ny,8)){e.tx=e.x;e.ty=e.y;e.wait=.5;continue}e.x=nx;e.y=ny;e.mv=true;e.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?1:3):(dy<0?0:2)}
 if(G.car&&!G.events.some(e=>e.k==='carv'))G.events.push({k:'carv',pzo:1,t:1e12,x:G.car.x,y:G.car.y});if(!G.car)G.events=G.events.filter(e=>e.k!=='carv')}
let _lt=performance.now();setInterval(()=>{const n=performance.now(),dt=Math.min(.2,(n-_lt)/1000);_lt=n;try{lifeTick(dt)}catch(e){}},50);
{const _ez=enterZone;enterZone=async function(){const r=await _ez.apply(this,arguments);try{await townLife()}catch(e){console.warn(e)}return r}}
{const _de=drawEvent;drawEvent=function(c,ev,hv){
 if(ev.k==='folk'){drawShadow(c,ev.x,ev.y,10);drawChar(c,ev.ch,'walk',ev.dir,ev.mv?1+Math.floor(G.t*9+ev.hx)%8:0,ev.x,ev.y,1);if(hv)label(c,ev.n,ev.x,ev.y-70,ev.guard?'#9ab8ff':'#e8e0c8',10);return}
 if(ev.k==='animal'){const im=img('assets/w/anim/'+ev.a+'.png');if(!im)return;const fw=im.width/4,fh=im.height/4,row=[0,1,2,3][ev.dir],fr=ev.mv?Math.floor(G.t*6+ev.hx)%4:0,s=ANIMK[ev.a]||.5;drawShadow(c,ev.x,ev.y,ev.a==='chicken'?6:14);
  c.save();c.imageSmoothingEnabled=false;c.drawImage(im,fr*fw,row*fh,fw,fh,Math.round(ev.x-fw*s/2),Math.round(ev.y-fh*s*.9),fw*s,fh*s);c.restore();return}
 if(ev.k==='carv'){if(G.car)drawCaravan(c,G.car);return}
 return _de.apply(this,arguments)}}
{const _ue=useEvent;useEvent=function(ev){if(ev.k==='folk'){txt(ev.x,ev.y-80,'“'+ev.say+'”','#f0e8d0');ev.wait=3;ev.mv=false;const p=G.p;ev.dir=Math.abs(p.x-ev.x)>Math.abs(p.y-ev.y)?(p.x<ev.x?1:3):(p.y<ev.y?0:2);const line=FOLKLINES.find(x=>x.n===ev.n);ev.say=line?line.say:'Yollar bugün sakin.';return}
 if(ev.k==='animal'){const S={cow:'Möö!',sheep:'Mee!',pig:'Hırr!',chicken:'Gıt gıdak!',llama:'...'};txt(ev.x,ev.y-50,S[ev.a]||'!','#fff');ev.wait=2;return}if(ev.k==='carv')return;return _ue.apply(this,arguments)}}
{const _mt=mapTipHTML;mapTipHTML=function(o){if(o.t==='v'&&o.o){const e=o.o;if(e.k==='folk')return '<div class=ttl>'+e.n+'</div><p class=mt>Tıkla: konuş</p>';if(e.k==='animal')return '<div class=ttl>'+({cow:'İnek',sheep:'Koyun',pig:'Domuz',chicken:'Tavuk',llama:'Lama'}[e.a])+'</div>';if(e.k==='carv')return '<div class=ttl>Kervan</div><p>Mal: %'+Math.round(G.car?G.car.hp:0)+'</p>'}return _mt.apply(this,arguments)}}

/* ---------- 8) KÜÇÜK DÜZELTMELER ---------- */
// tamamlanan görev: sağdaki listeden tıkla, görevi veren kişiye yürü
{const _rt=renderTracker;renderTracker=function(){const r=_rt.apply(this,arguments);try{const p=G.p,allQ=Object.keys(p.q).filter(id=>QS[id]&&!QS[id]._off),ids=allQ.filter(id=>QS[id].z===G.zi).slice(0,5);
 const rows=$('tracker').querySelectorAll('.trq:not(.empty)');ids.forEach((id,i)=>{const el=rows[i];if(el&&qReady(id)){el.dataset.act='qgo:'+id;el.dataset.tx='Tıkla: görevi veren kişiye yürü'}})}catch(e){}return r}}
{const _a=act;act=function(a){const s=String(a);if(s.startsWith('qgo:')){const q=QS[s.slice(4)],p=G.p;const n=q&&G.npcs.find(x=>x.id===q.npc);if(!n){act('quest');return}p.pend={kind:'npc',ref:n};p.target=null;p.dest=null;toast('→ '+n.n);return}return _a.apply(this,arguments)}}
// meslek objeleri katı: içinden geçilmez
{const _ba=blockedAt;blockedAt=function(x,y,r){if(_ba(x,y,r))return true;for(const n of (G.nodes||[]))if(Math.abs(n.x-x)<30&&Math.abs(n.y-y)<30&&Math.hypot(n.x-x,(n.y-y)*1.4)<14+(r||0)*.5)return true;return false}}
{const _po=pushOut;pushOut=function(e,rad){_po.apply(this,arguments);if(e!==G.p)return;for(const n of (G.nodes||[])){const dx=e.x-n.x,dy=(e.y-n.y)*1.3,d=Math.hypot(dx,dy),rr=16+rad*.6;if(d<rr){if(d>.001){e.x+=dx/d*(rr-d);e.y+=dy/1.3/d*(rr-d)}else e.y+=rr}}}}
// sandıkta minigame her zaman (atla kutucuğu sandığı etkilemez)
{const _oc=openChest;openChest=function(c){const sk=MGSKIP;try{MGSKIP=false;return _oc.apply(this,arguments)}finally{MGSKIP=sk}}}

/* ---------- 9) BİNEKLER: çeşit + bin/in animasyonu ---------- */
Object.assign(MOUNTV,{mule:{b:'deer',nat:'l',n:'Yük Katırı',sc:.95,back:31,f:'grayscale(.7) brightness(.85)',ride:0},
 hog:{b:'boar',n:'Savaş Domuzu',sc:1.05,back:30,f:'saturate(1.2) brightness(.9)'},
 elk:{b:'deer',nat:'l',n:'Kuzey Geyiği',sc:1.25,back:31,f:'hue-rotate(170deg) saturate(.5) brightness(1.15)',aura:'#bfe8ff'},
 bear:{b:'bear',n:'Zırhlı Ayı',sc:1.0,back:38,f:'brightness(.8) saturate(1.1)',armor:'#4a4a5a'},
 drake:{b:'dragon',n:'Ejder Yavrusu',sc:.42,back:70,f:'hue-rotate(-20deg) saturate(1.3)',aura:'#ff8a4a',fly:true}});
MOUNTS.push(['mule','Yük Katırı',3,600,.18,'#a8a8a0'],['hog','Savaş Domuzu',14,5500,.35,'#8a5a3a'],['elk','Kuzey Geyiği',28,32000,.55,'#bfe8ff'],['bear','Zırhlı Ayı',50,180000,.75,'#6a5a4a'],['drake','Ejder Yavrusu',80,1500000,1,'#ff8a4a']);
MOUNTS.sort((a,b)=>a[2]-b[2]);for(const m of MOUNTS){const v=MOUNTV[m[0]];if(v)m[1]=v.n}
rideToggle=function(){const p=G.p;if(!p||!p.mount||G.rideAnim)return;const up=!!p.noRide;p.dest=null;p.pend=null;
 G.rideAnim={t:0,up,dur:.5};if(up)p.noRide=false;sfx(up?'k2:lvl':'k:cloth1',.3);setTimeout(()=>{if(!up)p.noRide=true;G.rideAnim=null;try{for(let i=0;i<6;i++)G.parts.push({x:p.x+rnd(-14,14),y:p.y-2,vx:rnd(-50,50),vy:rnd(-40,-10),life:.4,max:.4,col:'rgba(190,160,110,.8)',sz:4,ng:1})}catch(e){}},500)};
{const _dm=drawPlayerMap;drawPlayerMap=function(c,p){const A=G.rideAnim;if(!A||!p.mount)return _dm.apply(this,arguments);const v=MOUNTV[p.mount];if(!v)return _dm.apply(this,arguments);
 A.t=Math.min(A.dur,A.t+1/60);let k=A.t/A.dur;if(!A.up)k=1-k;const face=G.mFace||1;drawShadow(c,p.x,p.y,20);mountFrame(c,v,p.x,p.y,face,false,G.t);
 const sy=p.y-v.back*v.sc,ex=p.x-face*7,ey=sy+21,sx0=p.x+face*30,sy0=p.y+6,x=sx0+(ex-sx0)*k,y=sy0+(ey-sy0)*k-Math.sin(Math.PI*k)*28;
 drawChar(c,p.ch,'walk',face<0?1:3,k>0&&k<1?2:0,x,y,1,{});return}}
{const _mh=mountHTML;mountHTML=function(){return _mh.apply(this,arguments).replace('Binek haritada yürüme hızını artırır','Binek haritada yürüme hızını artırır (Sv şartı ve hız değerine bak). R tuşu ya da ekrandaki düğmeyle binip inebilirsin.')}}
// tükenen toplama düğümü yok olur, süre dolunca başka bir yerde çıkar
setInterval(()=>{try{const W=G.W,p=G.p;if(!W||!G.nodes||!p)return;for(const n of G.nodes){if(n.cd>0&&!n.hid){if(G.gather&&G.gather.n===n)continue;n.hid=1;n.x0=n.x;n.y0=n.y;n.x=-9000;n.y=-9000}
 else if(n.hid&&n.cd<=0){for(let t=0;t<200;t++){const x=rnd(300,WZ.w-300),y=rnd(260,WZ.h-260);if(blockedAt(x,y,22)||Math.hypot(x-p.x,y-p.y)<500||Math.hypot(x-W.camp.x,y-W.camp.y)<W.camp.r+250||(W.towns||[]).some(q=>Math.hypot(x-q.x,y-q.y)<q.r+150)||G.nodes.some(m=>m!==n&&Math.hypot(m.x-x,m.y-y)<220))continue;n.x=x;n.y=y;n.hid=0;n.rich=Math.random()<.06;break}}}}catch(e){}},700);
// ağaç puanı negatife düşerse en derin düğümlerden geri alıp onar
function talRepair(p){if(!p||!p.tal||!T9[p.cls])return;let over=talSpent(p)-talPts(p);if(over<=0)return;
 const L=Object.keys(p.tal).filter(id=>CTALN[id]&&CTALN[id].cls===p.cls&&!(p.talFree&&p.talFree[id])).sort((a,b)=>CTALN[b].pos-CTALN[a].pos||(CTALN[a].act?1:0)-(CTALN[b].act?1:0));
 for(const id of L){while(over>0&&p.tal[id]>0){p.tal[id]--;over--}if(!p.tal[id]){const N=CTALN[id];delete p.tal[id];if(N.act&&!(p.talFree||{})[id]){delete p.sk[N.act];p.load=p.load.filter(x=>x!==N.act)}if(N.ps){delete p.ps[N.ps];p.psl=(p.psl||[]).filter(x=>x!==N.ps)}}if(over<=0)break}
 if(!p.load.length){const f=Object.keys(p.sk)[0];if(f)p.load.push(f)}console.warn('talRepair: puan düzeltildi')}
{const _rc=recalc;recalc=function(p){try{talRepair(p)}catch(e){}return _rc.apply(this,arguments)}}
