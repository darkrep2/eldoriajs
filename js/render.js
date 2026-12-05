/* ================= Çizim ================= */
const cv=$('cv'),ctx=cv.getContext('2d');
let scale=1;
function fit(){
 const de=document.documentElement,aw=Math.max(320,de.clientWidth-16),ah=Math.max(200,de.clientHeight-16);
 const w=Math.floor(Math.min(aw,ah*16/9,1920)),h=Math.floor(w*9/16),dpr=Math.min(window.devicePixelRatio||1,2),st=$('stage');
 st.style.width=w+'px';st.style.height=h+'px';cv.width=Math.floor(w*dpr);cv.height=Math.floor(h*dpr);scale=cv.width/VW;
}
function auraCol(r,t){return null}
function drawShadow(c,x,y,w){c.fillStyle='rgba(0,0,0,.32)';c.beginPath();c.ellipse(x,y,w,w*.33,0,0,TAU);c.fill()}
function label(c,t,x,y,col,size,font){c.font=(font||'bold ')+(size||13)+'px "Alegreya Sans",sans-serif';c.textAlign='center';c.lineWidth=3.5;c.strokeStyle='rgba(0,0,0,.85)';c.strokeText(t,x,y);c.fillStyle=col||'#fff';c.fillText(t,x,y)}
/* ---- Harita ---- */
let DARKCV=null;
function drawMapScene(c){
 const p=G.p,W=G.W,vw=VW/ZOOM,vh=VH/ZOOM,sh=G.shake;
 let cx=cl(G.cam.x+(sh?rnd(-sh,sh)*.4:0),0,WZ.w-vw),cy=cl(G.cam.y+(sh?rnd(-sh,sh)*.4:0),0,WZ.h-vh);
 cx=Math.round(cx*ZOOM)/ZOOM;cy=Math.round(cy*ZOOM)/ZOOM;
 c.save();c.scale(ZOOM,ZOOM);c.translate(-cx,-cy);
 c.imageSmoothingEnabled=false;
 W.draw(c,cx,cy,cx+vw,cy+vh);
 const cf=W.camp,fl=.85+Math.sin(G.t*9)*.06+Math.sin(G.t*23)*.04;glowXY(c,cf.x,cf.y-6,220*fl,'rgba(255,170,80,.20)');
 const ov=G.mouse.over;
 if(p.dest&&!p.target){const bad=p.dest._bad!==undefined?p.dest._bad:(p.dest._bad=blockedAt(p.dest.x,p.dest.y,8));if(bad){c.strokeStyle='rgba(255,90,70,.85)';c.lineWidth=2;c.beginPath();c.moveTo(p.dest.x-6,p.dest.y-6);c.lineTo(p.dest.x+6,p.dest.y+6);c.moveTo(p.dest.x+6,p.dest.y-6);c.lineTo(p.dest.x-6,p.dest.y+6);c.stroke()}else{c.strokeStyle='rgba(255,236,170,.8)';c.lineWidth=1.5;const k=(G.t*1.6)%1;c.beginPath();c.ellipse(p.dest.x,p.dest.y,6+k*10,3+k*5,0,0,TAU);c.globalAlpha=1-k;c.stroke();c.globalAlpha=1;c.beginPath();c.ellipse(p.dest.x,p.dest.y,5,2.5,0,0,TAU);c.stroke()}}
 const L=[],x0=cx-200,x1=cx+vw+200,y0=cy-30,y1=cy+vh+260;
 for(const o of W.obs)if(o.x>x0&&o.x<x1&&o.y>y0&&o.y<y1)L.push({y:o.y,t:0,o});
 for(const n of G.npcs)L.push({y:n.y,t:1,o:n});
 for(const q of G.portals)L.push({y:q.y,t:2,o:q});
 L.push({y:cf.y,t:3,o:cf});
 for(const ch of G.chests)if(!p.opened.includes(ch.id)&&chSeen(ch))L.push({y:ch.y,t:6,o:ch});
 for(const ev of G.events)L.push({y:ev.y,t:7,o:ev});
 for(const v of (G.vistas||[]))if(v.x>x0&&v.x<x1&&v.y>y0&&v.y<y1)L.push({y:v.y,t:11,o:v});
 for(const s of (G.fspots||[]))if(s.px>x0&&s.px<x1&&s.py>y0&&s.py<y1)L.push({y:s.py-200,t:12,o:s});
 for(const n of (G.nodes||[]))if(n.x>x0&&n.x<x1&&n.y>y0&&n.y<y1)L.push({y:n.y,t:9,o:n});
 for(const z of (W.puz||[]))if(z.x>x0&&z.x<x1&&z.y>y0&&z.y<y1)L.push({y:z.y,t:8,o:z});
 for(const e of G.enemies)if(e.x>x0&&e.x<x1&&e.y>y0&&e.y<y1)L.push({y:e.y,t:4,o:e});
 L.push({y:p.y,t:5,o:p});
 L.sort((a,b)=>a.y-b.y);
 for(const it of L){const o=it.o;
  if(it.t===0){const r=WA.props[o.k];if(!r)continue;let al=null;
   const os=o.s||1;if(o.tree||o.box){const w=r[2]*os/2,top=o.y-r[3]*os*r[4];if(p.y<o.y-4&&p.y>top+10&&Math.abs(p.x-o.x)<w*.8)al=.45}
   drawProp(c,o.k,o.x,o.y,os,al)}
  else if(it.t===1)drawNpcMap(c,o);
  else if(it.t===2)drawPortal(c,o);
  else if(it.t===3){drawProp(c,'campfire',o.x,o.y+6,1);glowXY(c,o.x,o.y-14,40*fl,'rgba(255,200,90,.35)')}
  else if(it.t===6)drawChest(c,o,ov&&ov.o===o);
  else if(it.t===7)drawEvent(c,o,ov&&ov.o===o);
  else if(it.t===8)drawPuz(c,o,ov&&ov.o===o);
  else if(it.t===9)drawNode(c,o,ov&&ov.o===o);
  else if(it.t===11)drawVista(c,o);else if(it.t===12)drawFishSpot(c,o);
  else if(it.t===4)drawEnemyMap(c,o,ov&&ov.o===o||p.target===o);
  else drawPlayerMap(c,o);
 }
 drawFx(c);
 if(G.recall){c.strokeStyle='#9ad0ff';c.lineWidth=3;c.beginPath();c.arc(p.x,p.y-20,40,-Math.PI/2,-Math.PI/2+TAU*(1-G.recall.t/3));c.stroke()}
 c.restore();
 // karanlık bölgeler: oyuncu ve ışık kaynakları çevresi aydınlık
 const T=W.T,dk=Math.max(T.dark||0,nightDark());if(dk>0){if(!DARKCV)DARKCV=mk(VW,VH);const d=DARKCV.getContext('2d');d.globalCompositeOperation='source-over';d.clearRect(0,0,VW,VH);d.fillStyle=T.dark?'rgba(4,2,10,'+dk+')':'rgba(6,10,34,'+dk+')';d.fillRect(0,0,VW,VH);d.globalCompositeOperation='destination-out';
  const hole=(x,y,r)=>{const sx=(x-cx)*ZOOM,sy=(y-cy)*ZOOM,rr=r*ZOOM;if(sx<-rr||sy<-rr||sx>VW+rr||sy>VH+rr)return;const g=d.createRadialGradient(sx,sy,rr*.15,sx,sy,rr);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');d.fillStyle=g;d.fillRect(sx-rr,sy-rr,rr*2,rr*2)};
  hole(p.x,p.y-24,230);for(const l of W.lights)hole(l.x,l.y,l.r*fl);c.drawImage(DARKCV,0,0)}
 drawWeather(c);
 const g=c.createRadialGradient(VW/2,VH/2,VH*.5,VW/2,VH/2,VW*.72);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.35)');c.fillStyle=g;c.fillRect(0,0,VW,VH);
 if(p.hp<p.maxHp*.25){c.fillStyle='rgba(140,0,0,.10)';c.fillRect(0,0,VW,VH)}
 drawMini();
}
function glowXY(c,x,y,r,col){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
function drawPlayerMap(c,p){
 drawShadow(c,p.x,p.y,13);
 const r=maxRarity(p),ac=auraCol(r,G.t);
 if(r>=4){c.save();c.globalAlpha=.25+Math.sin(G.t*2)*.08;c.strokeStyle=ac;c.lineWidth=2;c.beginPath();c.ellipse(p.x,p.y,18,7,0,0,TAU);c.stroke();c.restore()}
 drawChar(c,p.ch,'walk',p.face,p.mv?Math.floor(p.walk)%8+1:0,p.x,p.y,1,{glow:r>=3?ac:null,glowB:6});
 if(p.safeT>0){c.globalAlpha=.3+Math.sin(G.t*12)*.2;c.strokeStyle='#fff';c.beginPath();c.ellipse(p.x,p.y,20,8,0,0,TAU);c.stroke();c.globalAlpha=1}
}
function drawNpcMap(c,n){
 drawShadow(c,n.x,n.y,13);
 const face=n.role==='ally'?2:(G.p.x<n.x-40?1:G.p.x>n.x+40?3:2);
 drawChar(c,n.ch,'walk',face,0,n.x,n.y,1);
 const col=n.role==='shop'?'#f1cf62':n.role==='smith'?'#ffb070':n.role==='ally'?'#8fe0a0':n.role==='lore'?'#d0c0ff':'#9ad0ff';
 label(c,n.n,n.x,n.y-58,col,11);
 const p=G.p;let m=null;
 if(n.quests){if(n.role==='ally'&&p.allies[n.ally])m=null;else if(n.quests.some(id=>p.q[id]&&qReady(id)))m='?';else if(n.quests.some(qAvail))m='!';else if(n.quests.some(id=>p.q[id]))m='g'}
 if(m){const b=Math.sin(G.t*4)*2;c.font='bold 22px "Cinzel",serif';c.textAlign='center';c.lineWidth=4;c.strokeStyle='#000';const t=m==='g'?'?':m;c.strokeText(t,n.x,n.y-70+b);c.fillStyle=m==='g'?'#9a9a9a':'#ffd34d';c.fillText(t,n.x,n.y-70+b)}
}
function drawPortal(c,q){
 const locked=q.dir==='next'&&!G.p.bossK[G.zi];
 drawProp(c,'crypt',q.x,q.y,1);
 const t=G.t;c.save();c.globalCompositeOperation='lighter';
 for(let i=0;i<3;i++){const a=t*(1.2+i*.4)+i*2;c.strokeStyle=locked?'rgba(255,80,60,.35)':'rgba(120,190,255,.45)';c.lineWidth=2;c.beginPath();c.ellipse(q.x,q.y-34,18+i*6+Math.sin(a)*2,24+i*5,0,a,a+4.2);c.stroke()}
 glowXY(c,q.x,q.y-34,52,locked?'rgba(255,60,40,.35)':'rgba(100,170,255,.45)');c.restore();
 label(c,(q.dir==='next'?'→ ':'← ')+q.label,q.x,q.y-104,locked?'#ff9a8a':'#bfe0ff',12);
 if(locked)label(c,'Mühürlü',q.x,q.y-89,'#ff6a5a',10);
}
function drawEvent(c,ev,hv){
 if(ev.k==='shrine'){const col=ev.S[3];glowXY(c,ev.x,ev.y-30,hv?80:60,col+'66');drawProp(c,'menhir',ev.x,ev.y,1.2);c.save();c.globalCompositeOperation='lighter';c.fillStyle=col;for(let i=0;i<4;i++){const k=(G.t*.6+i/4)%1;c.globalAlpha=1-k;c.fillRect(ev.x-8+i*5,ev.y-20-k*50,2,2)}c.restore();label(c,ev.S[0],ev.x,ev.y-70,col,11)}
 else{drawShadow(c,ev.x,ev.y,13);drawProp(c,'crate',ev.x+22,ev.y+4,1);drawProp(c,'barrel',ev.x-24,ev.y+2,1);if(ev.ch)drawChar(c,ev.ch,'walk',2,0,ev.x,ev.y,1);label(c,'Gezgin Tüccar',ev.x,ev.y-58,'#6cd06c',11)}
}
function drawChest(c,ch,hv){
 drawShadow(c,ch.x,ch.y,12);
 if(hv)glowXY(c,ch.x,ch.y-10,36,'rgba(255,210,80,.4)');
 drawProp(c,ch.gold?'chest2':'chest',ch.x,ch.y,1);
}
function drawEnemyMap(c,e,show){
 const s=e.boss?1.25:1;drawShadow(c,e.x,e.y,e.boss?30:14);
 if(e.elite)glowXY(c,e.x,e.y-24,44,'rgba(255,200,60,.28)');if(e.d.rare)glowXY(c,e.x,e.y-24,52,'rgba(190,90,255,.3)');if(e.boss)glowXY(c,e.x,e.y-40,90,'rgba(255,60,30,.22)');if(e.d.fb)glowXY(c,e.x,e.y-34,78,'rgba(255,120,30,'+(.22+Math.sin(G.t*3)*.08)+')');
 drawMon(c,e.d,e.x,e.y,s,e.face,{t:e.t,mv:e.mv,glow:e.d.fb?'#ff8a30':e.elite?'#ffcf4a':e.d.rare?'#c070ff':null});
 if(e.elite||e.boss||e.d.rare||e.d.fb||e.inv||show){const h=monH(e.d,s)+12,p=G.p,lc=lvlCol(e.lvl);label(c,(e.inv?'⚔ İstilacı ':e.night?'☾ ':'')+(e.d.fb?'☠ ':e.d.rare?'★ ':e.aff?affName(e.aff)+' ':e.elite?'Elit ':'')+e.d.n+' · Sv '+e.lvl,e.x,e.y-h,e.boss?'#ff8a6a':(e.lvl<=grayLv(p.lvl))?'#9a9a9a':e.d.fb?'#ffa040':e.d.rare?'#d8a0ff':lc,11)}
 if(!(e.elite||e.boss||e.d.rare||e.d.fb||e.inv||show)){const h=monH(e.d,s)+8;label(c,'Sv '+e.lvl,e.x,e.y-h,lvlCol(e.lvl),10)}
}
function drawMini(){
 const mm=$('mm'),mc=mm.getContext('2d'),W=G.W,p=G.p,S=mm.width,span=(G.mmSpan||80),k=S/span,cx=p.x/TS,cy=p.y/TS;
 mc.fillStyle='#0b0e16';mc.fillRect(0,0,S,S);mc.imageSmoothingEnabled=true;mc.imageSmoothingQuality='high';
 const ms=W.mini.S||1;mc.drawImage(W.mini,(cx-span/2)*ms,(cy-span/2)*ms,span*ms,span*ms,0,0,S,S);
 const m=(x,y)=>[(x/TS-cx+span/2)*k,(y/TS-cy+span/2)*k],inb=a=>a[0]>-6&&a[1]>-6&&a[0]<S+6&&a[1]<S+6;let a;
 const dot=(x,y,col,r,sq)=>{a=m(x,y);if(!inb(a))return;const R=Math.max(2,Math.round(r)),X=Math.round(a[0]),Y=Math.round(a[1]);mc.fillStyle='#07090f';if(sq)mc.fillRect(X-R-1,Y-R-1,R*2+2,R*2+2);else{mc.fillRect(X-R,Y-R-1,R*2,R*2+2);mc.fillRect(X-R-1,Y-R,R*2+2,R*2)}mc.fillStyle=col;mc.fillRect(X-R,Y-R,R*2,R*2);mc.fillStyle='rgba(255,255,255,.35)';mc.fillRect(X-R,Y-R,R*2,1)};
 a=m(W.camp.x,W.camp.y);mc.strokeStyle='rgba(255,220,150,.8)';mc.lineWidth=1.5;mc.beginPath();mc.arc(a[0],a[1],W.camp.r/TS*k,0,TAU);mc.stroke();
 for(const v of (W.towns||[]))dot(v.x,v.y,'#e8c48a',4,1);if(G.car)dot(G.car.x,G.car.y,'#ffb04a',3);for(const q of G.portals)dot(q.x,q.y,q.dir==='next'&&!p.bossK[G.zi]?'#ff6a5a':'#7ab8ff',4,1);
 if(W.way)dot(W.way.x,W.way.y,'#9cf0ff',3.5);
 for(const ch of G.chests)if(!p.opened.includes(ch.id)&&chSeen(ch))dot(ch.x,ch.y,'#ffd24a',2.2,1);
 for(const e of G.enemies){if(e.boss){dot(e.x,e.y,'#ff2020',5)}else if(e.d.fb){dot(e.x,e.y,'#ff8a30',4.2)}else if(e.d.rare){const pu=4+Math.sin(G.t*6)*1.5;dot(e.x,e.y,'#d8a0ff',pu)}else dot(e.x,e.y,e.elite?'#ffa030':'#e05050',2)}
 for(const n of G.npcs)dot(n.x,n.y,'#ffe38a',2.2);
 for(const z of (W.puz||[]))if(!(p.puz&&p.puz[z.id]))dot(z.x,z.y,PZT[z.type].c,3.5,1);
 for(const v of (G.vistas||[]))if(!(p.vistas&&p.vistas[v.id]))dot(v.x,v.y,'#ffe08a',3.5,1);
 for(const n of (G.nodes||[]))if(n.cd<=0)dot(n.x,n.y,NODEK[n.k].c,1.8);
 for(const v of (G.vistas||[]))if(!(p.vistas&&p.vistas[v.id]))dot(v.x,v.y,'#ffe08a',3,1);for(const s of (G.fspots||[]))if(s.cd<=0)dot(s.px,s.py,'#bfe8ff',2.2);
 for(const h of hunts()){a=m(h.x,h.y);const R2=S/2,dx=a[0]-R2,dy=a[1]-R2,dd=Math.hypot(dx,dy);mc.save();
  if(dd<R2-12){mc.fillStyle=h.c;mc.beginPath();mc.arc(a[0],a[1],5+Math.sin(G.t*6)*2,0,TAU);mc.fill();mc.strokeStyle='#000';mc.lineWidth=1.5;mc.stroke()}
  else{const ang=Math.atan2(dy,dx),ex=R2+Math.cos(ang)*(R2-14),ey=R2+Math.sin(ang)*(R2-14);mc.translate(ex,ey);mc.rotate(ang);mc.fillStyle=h.c;mc.strokeStyle='#000';mc.lineWidth=1.5;mc.beginPath();mc.moveTo(9,0);mc.lineTo(-6,-7);mc.lineTo(-3,0);mc.lineTo(-6,7);mc.closePath();mc.globalAlpha=.75+Math.sin(G.t*6)*.25;mc.fill();mc.stroke()}
  mc.restore()}
 // oyuncu oku
 mc.save();mc.translate(S/2,S/2);const ang=[-Math.PI/2,Math.PI,Math.PI/2,0][p.face]||0;mc.rotate(ang+Math.PI/2);mc.fillStyle='#fff';mc.strokeStyle='#000';mc.lineWidth=1.5;mc.beginPath();mc.moveTo(0,-7);mc.lineTo(5,5);mc.lineTo(0,2);mc.lineTo(-5,5);mc.closePath();mc.fill();mc.stroke();mc.restore();
 // kenar karartma
 const g=mc.createRadialGradient(S/2,S/2,S*.35,S/2,S/2,S*.5);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.55)');mc.fillStyle=g;mc.fillRect(0,0,S,S);
}
function drawFx(c){
 for(const q of G.parts){const k=q.life/q.max;
  if(q.ring){c.globalAlpha=k*.8;c.strokeStyle=q.col;c.lineWidth=3;c.beginPath();c.ellipse(q.x,q.y,q.r*(1-k*.85),q.r*(1-k*.85)*.5,0,0,TAU);c.stroke();c.globalAlpha=1}
  else{c.globalAlpha=Math.min(1,k*1.5);c.fillStyle=q.col;c.fillRect(q.x-q.sz/2,q.y-q.sz/2,q.sz,q.sz);c.globalAlpha=1}}
 for(const t of G.texts){const k=t.t/1.2;c.globalAlpha=1-k*k;const sc=k<.12?1+(.12-k)*4:1;label(c,t.s,t.x,t.y-k*46,t.col,Math.round(t.size*sc),'900 ');c.globalAlpha=1}
}
/* ---- Savaş ---- */
const BGC={};
// küçük bir köşe ızgarasıyla LPC zemini boyar (savaş ve başlık arka planı)
function paintTerrain(c,T,x0,y0,w,h,sc,seed){
 const R=mulb(seed),N=vnoise(seed),cols=Math.ceil(w/(32*sc))+1,rows=Math.ceil(h/(32*sc))+1,LAY=[T.base].concat(T.pat.map(p=>p[0]));
 const V=[];for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){let v=0;T.pat.forEach((p,k)=>{if(fbm(N,i*.25+k*9,j*.25+k*5)>p[2]-.04)v=k+1});V.push(v)}
 const vA=(i,j)=>V[i+j*(cols+1)];c.save();c.translate(x0,y0);c.scale(sc,sc);c.imageSmoothingEnabled=false;
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const x=i*32,y=j*32,a=vA(i,j),b=vA(i+1,j),cc=vA(i,j+1),d=vA(i+1,j+1),fr=R();
  drawPiece(c,T.base,fr<.5?1:Math.floor(fr*6)%3,fr<.5?3:5,x,y);
  for(let L=1;L<LAY.length;L++){const m=(a===L?8:0)|(b===L?4:0)|(cc===L?2:0)|(d===L?1:0);if(!m)continue;if(m===15)drawPiece(c,LAY[L],1,3,x,y);else for(const pc of AT[m])drawPiece(c,LAY[L],pc[0],pc[1],x,y)}
  if(a===b&&b===cc&&cc===d&&R()<.05)drawPiece(c,LAY[a],0,0,x,y)}
 c.restore();
}
function battleBg(){
 const th=(G.bt&&G.bt.bg)||G.Z.theme;if(BGC[th])return BGC[th];
 const T=THM[th]||THM.meadow,bg=mk(VW,VH),c=bg.getContext('2d'),R=mulb(th.length*99+7),H=250;c.imageSmoothingEnabled=false;
 let g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,T.sky[0]);g.addColorStop(1,T.sky[1]);c.fillStyle=g;c.fillRect(0,0,VW,H+40);
 if(T.dark||th==='volcano'||th==='dragon'){for(let i=0;i<90;i++){c.fillStyle='rgba(255,255,255,'+(R()*.6)+')';c.fillRect(Math.floor(R()*VW),Math.floor(R()*H*.8),2,2)}}
 // uzak tepeler (düz pikselli siluet)
 for(let layer=0;layer<2;layer++){c.fillStyle=T.far;c.globalAlpha=layer?1:.55;for(let x=0;x<VW;x+=4){const hh=40+layer*-14+Math.abs(Math.sin(x*.004+layer*2+th.length))*80*(1-layer*.4)+Math.sin(x*.02)*6;c.fillRect(x,Math.round(H-hh+layer*30),4,Math.round(hh+40))}}
 c.globalAlpha=1;
 paintTerrain(c,T,0,H,VW,VH-H,2,th.length*131+3);
 // ufuk çizgisinde ağaç sırası
 const tr=T.trees;for(let i=0;i<18;i++){const k=tr[Math.floor(R()*tr.length)],x=-30+i*78+R()*30;drawProp(c,k,x,H+26+R()*22,1.6)}
 for(let i=0;i<5;i++){const k=T.deco[Math.floor(R()*T.deco.length)];drawProp(c,k,80+R()*VW*.9,H+200+R()*380,2)}
 g=c.createLinearGradient(0,H,0,H+90);g.addColorStop(0,'rgba(0,0,0,.35)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,H,VW,90);
 if(T.tint){c.fillStyle=T.tint;c.fillRect(0,0,VW,VH)}
 if(T.dark){c.fillStyle='rgba(0,0,10,'+(T.dark*.45)+')';c.fillRect(0,0,VW,VH)}
 g=c.createRadialGradient(VW/2,470,80,VW/2,470,820);g.addColorStop(0,'rgba(255,255,255,.04)');g.addColorStop(1,'rgba(0,0,0,.5)');c.fillStyle=g;c.fillRect(0,0,VW,VH);
 BGC[th]=bg;return bg;
}
function heroFrame(u){
 const a=u.anim;if(!u.alive)return{anim:'hurt',f:5};
 if(!a)return{anim:'walk',f:0};
 const k=(G.t-a.t0)/a.dur,n=ANIM[a.name].n;
 if(a.loop)return{anim:a.name,f:1+Math.floor(k*8)%8};
 if(k>=1){if(a.name==='hurt')return{anim:'hurt',f:1};u.anim=null;return{anim:'walk',f:0}}
 return{anim:a.name,f:Math.min(n-1,Math.floor(k*n))};
}
function drawBattle(c){
 const bt=G.bt;c.drawImage(battleBg(),0,0);
 const sh=G.shake;c.save();if(sh)c.translate(rnd(-sh,sh)*.6,rnd(-sh,sh)*.6);
 // çağrı
 const L=bt.all.filter(u=>u.alpha>.02||u.alive).sort((a,b)=>(a.y+a.oy)-(b.y+b.oy));
 for(const u of L){
  if(u.hs>0)u.hs=Math.max(0,u.hs-1/60);const x=unitX(u)+(u.kb||0)+(u.hs>0?Math.round(Math.sin(G.t*95)*u.hs*14):0),y=unitY(u);c.globalAlpha=cl(u.alpha,0,1);
  drawShadow(c,x,y+2,u.side==='e'?Math.max(26,monW(u.d,u.sc)*.38):30);if(typeof drawBtRing==='function'&&u.alive)drawBtRing(c,u,x,y);
  if(u.side==='p'){
   const fr=heroFrame(u),ac=u.isP?auraCol(u.rar,G.t):null;
   if(u.st.shield){c.globalAlpha=.35+Math.sin(G.t*4)*.1;c.strokeStyle='#bfe8ff';c.lineWidth=3;c.beginPath();c.ellipse(x,y-50,52,70,0,0,TAU);c.stroke();c.globalAlpha=cl(u.alpha,0,1)}
   const eg=u.isP?enhGlow(maxEnh(G.p)):null;
   if(u.st.evade){drawChar(c,u.ch,fr.anim,3,fr.f,x-18,y,2,{alpha:.25})}
   // hayalet savaşçılar: kahramanın arkasında süzülen mavi kopyalar
   if(u.ghosts&&u.ghosts.length)u.ghosts.forEach((g,i)=>{const gx=x-46-i*30,gy=y-8-i*4+Math.sin(G.t*2.2+i)*5;drawChar(c,u.ch,fr.anim,3,fr.f,gx,gy,2,{alpha:.42,filter:'grayscale(1) sepia(1) hue-rotate(160deg) saturate(2.2) brightness(1.35)'})});
   if(!drawChar(c,u.ch,fr.anim,fr.anim==='hurt'?0:3,fr.f,x,y,2,{glow:eg||(u.rar>=4?ac:null),glowB:eg?16:10,flash:u.flash}))drawShadow(c,x,y,20);
   const tf=stTint(u);if(tf)drawChar(c,u.ch,fr.anim,fr.anim==='hurt'?0:3,fr.f,x,y,2,{filter:tf[0],alpha:tf[1]});
  }else{
   let atk=null;if(u.atkA){const k=(G.t-u.atkA.t0)*(G.speed||1)*10;atk=Math.floor(k)}
   if(u.charging){const pr=.5+Math.sin(G.t*10)*.3;c.save();c.globalAlpha=pr;glowXY(c,x,y-monH(u.d,u.sc)*.5,monH(u.d,u.sc)*.9,'rgba(255,40,30,.8)');c.restore()}
   if(u.boss)glowXY(c,x,y-monH(u.d,u.sc)*.45,monH(u.d,u.sc),'rgba(255,120,60,.15)');
   drawMon(c,u.d,x,y,u.sc,-1,{t:u.t+G.t,atk,flash:u.flash,glow:u.elite?'#ffcf4a':u.d.rare?'#c070ff':null});
   const tf=stTint(u);if(tf){c.save();c.globalAlpha*=tf[1];drawMon(c,u.d,x,y,u.sc,-1,{t:u.t+G.t,atk,filter:tf[0]});c.restore()}
  }
  c.globalAlpha=1;
  if(u.alive)drawStatusFx(c,u,x,y,unitH(u));
  if(u.alive){
   // durumlar
   const ks=Object.keys(u.st),top=y-unitH(u)-(u.side==='e'?76+foeLift(u):18);ks.forEach((s,i)=>{const sx=x-(ks.length-1)*11+i*22;c.fillStyle=ST[s].c;c.beginPath();c.arc(sx,top,9,0,TAU);c.fill();c.strokeStyle='#000';c.lineWidth=1.5;c.stroke();label(c,ST[s].n.slice(0,2),sx,top+4,'#111',9,'bold ')});
   if(u.side==='e'){const w=cl(monW(u.d,u.sc)*.8,90,200),by=y-unitH(u)-14,bx=x-w/2;c.fillStyle='rgba(0,0,0,.7)';c.fillRect(bx-2,by-2,w+4,10);const f=u.hp/u.maxHp;c.fillStyle=u.boss?'#e0502a':u.elite?'#d8a830':'#c8453d';c.fillRect(bx,by,w*f,6);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(bx,by,w*f,2);
    if(u.shd>0){c.fillStyle='rgba(138,200,255,.9)';c.fillRect(bx,by+7,w*u.shd/u.shdMax,4);c.save();c.globalAlpha=.18+Math.sin(G.t*4)*.05;c.strokeStyle='#8ac8ff';c.lineWidth=3;c.beginPath();c.ellipse(x,y-unitH(u)*.45,Math.max(40,w*.5),unitH(u)*.55,0,0,TAU);c.stroke();c.fillStyle='#8ac8ff';c.globalAlpha=.07;c.fill();c.restore()}
    if(u.charging){c.save();c.globalAlpha=.5+Math.sin(G.t*10)*.3;c.strokeStyle='#ff5a4a';c.lineWidth=4;c.beginPath();c.ellipse(x,y-4,w*.55,16,0,0,TAU);c.stroke();c.restore();label(c,'⚠ GÜÇ TOPLUYOR',x,by-44-foeLift(u),'#ff5a4a',13,'bold ')}
    label(c,(u.mech&&u.mech.length?mechTag(u)+' ':'')+u.name+'  Sv '+u.lvl,x,by-26-foeLift(u),u.enr?'#ff7a5a':lvlCol(u.lvl),13);
    drawFoeMarks(c,u,x,by);
    }
  }
  if(bt.active===u&&u.alive){const b=Math.sin(G.t*6)*4,top=y-unitH(u)-(u.side==='e'?98:46);c.fillStyle='#ffe38a';c.beginPath();c.moveTo(x-10,top-b);c.lineTo(x+10,top-b);c.lineTo(x,top+13-b);c.fill()}
  if(bt.targeting&&validTarget(u)){const hv=bt.hover===u;c.strokeStyle=hv?'#fff':'rgba(255,227,138,.85)';c.lineWidth=hv?4:2.5;c.setLineDash(hv?[]:[9,6]);c.beginPath();c.ellipse(x,y+3,(u.side==='e'?Math.max(40,monW(u.d,u.sc)*.45):44),16,0,0,TAU);c.stroke();c.setLineDash([])}
 }
 // efektler
 for(const f of bt.fx){const k=f.t/f.dur;
  if(f.k==='seq'){const n=FXS[f.fam]?FXS[f.fam].length:1;c.save();if(f.add)c.globalCompositeOperation='lighter';if(f.flip){c.translate(f.x,0);c.scale(-1,1);drawFxFrame(c,f.fam,k*n,0,f.y,f.s,1,f.rot)}else drawFxFrame(c,f.fam,k*n,f.x,f.y,f.s,1,f.rot);c.restore()}
  else if(f.k==='proj'){const x=lerp(f.x,f.tx,k),y=lerp(f.y,f.ty,k)-Math.sin(k*Math.PI)*f.arc,ang=Math.atan2(f.ty-f.y,f.tx-f.x)+Math.PI/2;const seq=FXS[f.fam];c.save();c.globalCompositeOperation=f.kind==='arrow'||f.kind==='spear'||f.kind==='dagger'?'source-over':'lighter';drawFxFrame(c,f.fam,seq?(k*seq.length*2)%seq.length:0,x,y,1.6,1,ang);c.restore();if(f.kind!=='arrow')G.parts.push({x,y,vx:0,vy:0,life:.25,max:.25,col:EL[f.kind]?EL[f.kind].c:'#fff',sz:4,ng:1})}
  else if(f.k==='el')drawElFx(c,f,k);
  else if(SKFX[f.k])SKFX[f.k](c,f,k);
  else if(f.k==='arc')drawArc(c,f,k);
  else if(f.k==='aura'){const u=f.u,x=unitX(u),y=unitY(u),h=unitH(u);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=Math.sin(k*Math.PI)*.8;glowXY(c,x,y-h*.5,h*.9,f.col+'aa');c.strokeStyle=f.col;c.lineWidth=3;for(let i=0;i<3;i++){const rr=(k*60+i*20)%60+20;c.globalAlpha=(1-rr/80)*.8;c.beginPath();c.ellipse(x,y,rr*1.4,rr*.45,0,0,TAU);c.stroke()}c.restore()}
  else if(f.k==='flash'){c.fillStyle=f.col;c.globalAlpha=Math.sin(k*Math.PI)*.55;c.fillRect(0,0,VW,VH);c.globalAlpha=1}
 }
 if(bt.summon){const s=bt.summon,k=s.t,d=s.mon,y=lerp(-200,470,Math.min(1,k*1.4)),sc=Math.min(3.2,320/monH(d,1));
  c.save();c.globalAlpha=k<.85?1:Math.max(0,1-(k-.85)*6);glowXY(c,760,y-120,300,s.col+'88');drawMon(c,d,760,y,sc,-1,{t:G.t,glow:s.col});c.restore()}
 drawFx(c);
 c.restore();
 if(bt.banner&&bt.banner.t>0){const b=bt.banner,a=Math.min(1,b.t*3);c.globalAlpha=a;c.font='900 56px "Cinzel",serif';c.textAlign='center';c.lineWidth=8;c.strokeStyle='rgba(0,0,0,.9)';c.strokeText(b.s,VW/2,200);c.fillStyle=b.col;c.fillText(b.s,VW/2,200);if(b.sub){c.font='bold 22px "Alegreya Sans",sans-serif';c.lineWidth=4;c.strokeText(b.sub,VW/2,232);c.fillStyle='#fff';c.fillText(b.sub,VW/2,232)}c.globalAlpha=1}
 if(G.flash>0){c.fillStyle='rgba(255,255,255,'+G.flash+')';c.fillRect(0,0,VW,VH)}
}
function updBattle(dt){
 const bt=G.bt;if(!bt)return;
 const hsd=bt.hstop>0;if(hsd)bt.hstop-=dt;for(let i=bt.tw.length-1;i>=0;i--){const w=bt.tw[i];w.t+=hsd?dt*.08:dt;const k=Math.min(1,w.t/w.dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;w.o[w.k]=w.from+(w.to-w.from)*e;if(k>=1){w.res();bt.tw.splice(i,1)}}
 for(let i=bt.fx.length-1;i>=0;i--){bt.fx[i].t+=dt;if(bt.fx[i].t>=bt.fx[i].dur)bt.fx.splice(i,1)}
 for(const u of bt.all){u.t+=dt;if(u.flash>0)u.flash-=dt}
 if(bt.banner)bt.banner.t-=dt;if(bt.msgT>0)bt.msgT-=dt;
}
function updParts(dt){
 for(const q of G.parts){q.life-=dt;if(!q.ring){q.x+=q.vx*dt;q.y+=q.vy*dt;if(!q.ng)q.vy+=70*dt}}
 G.parts=G.parts.filter(q=>q.life>0);if(G.parts.length>700)G.parts.splice(0,200);
 for(const t of G.texts)t.t+=dt;G.texts=G.texts.filter(t=>t.t<1.2);
 G.shake=Math.max(0,G.shake-dt*22);if(G.flash>0)G.flash=Math.max(0,G.flash-dt*1.5);
}
function draw(){
 const c=ctx,p=G.p;c.setTransform(scale,0,0,scale,0,0);c.textAlign='left';
 if(G.scene==='title'||G.scene==='boot'||!p||!G.W){drawTitleBg(c);return}
 if((G.scene==='battle'||G.scene==='battleIntro')&&G.bt&&G.scene==='battle'){drawBattle(c)}
 else drawMapScene(c);
 if(G.transFx){if(G.scene==='battle'){c.save();c.fillStyle='rgba(0,0,0,'+Math.max(0,1-G.transFx.t*2)+')';c.fillRect(0,0,VW,VH);c.restore()}drawTransFx(c)}
}
/* ---- Durum görselleri ---- */
const STTINT={burn:['sepia(1) saturate(7) hue-rotate(-25deg) brightness(1.05)',.45,1],freeze:['grayscale(1) sepia(1) hue-rotate(165deg) saturate(4) brightness(1.7)',.62,0],poison:['sepia(1) saturate(5) hue-rotate(55deg) brightness(.9)',.38,1],slow:['grayscale(1) sepia(1) hue-rotate(190deg) saturate(2)',.25,0],atkdn:['grayscale(.8) brightness(.7)',.25,0],sleep:['brightness(.7) saturate(.5)',.3,0]};
function stTint(u){for(const k of ['freeze','burn','poison','slow','sleep','atkdn'])if(u.st[k]){const T=STTINT[k];return[T[0],T[1]*(T[2]?(.75+Math.sin(G.t*9+u.x)*.25):1)]}return null}
function flame(c,x,y,s,ph){const h=(10+Math.sin(G.t*14+ph)*3)*s;c.beginPath();c.moveTo(x-4*s,y);c.quadraticCurveTo(x-5*s,y-h*.6,x+Math.sin(G.t*9+ph)*2*s,y-h);c.quadraticCurveTo(x+5*s,y-h*.6,x+4*s,y);c.closePath();c.fill()}
function drawStatusFx(c,u,x,y,h){
 const st=u.st,t=G.t,ph=u.x*.07;if(!Object.keys(st).length)return;
 c.save();
 if(st.focus&&u.fstk){c.globalCompositeOperation='lighter';for(let i=0;i<u.fstk;i++){const a=t*2.4+i*TAU/u.fstk,ox=Math.cos(a)*h*.32,oy=Math.sin(a)*h*.1;c.globalAlpha=.9;c.fillStyle='#ffe066';c.beginPath();c.arc(x+ox,y-h*.55+oy,5,0,TAU);c.fill();c.globalAlpha=.35;c.beginPath();c.arc(x+ox,y-h*.55+oy,11,0,TAU);c.fill()}c.globalCompositeOperation='source-over';c.globalAlpha=1}
 if(st.critup){c.strokeStyle='#ff9a5a';c.lineWidth=2;c.globalAlpha=.8;for(let i=0;i<4;i++){const a=t*5+i*1.6,rr=h*.38;c.beginPath();c.moveTo(x+Math.cos(a)*rr,y-h*.5+Math.sin(a)*rr*.6);c.lineTo(x+Math.cos(a)*(rr+8),y-h*.5+Math.sin(a)*(rr+8)*.6);c.stroke()}c.globalAlpha=1}
 if(st.aoeup){const k=(t*.8)%1;c.strokeStyle='#ffa0f0';c.lineWidth=2.5;c.globalAlpha=1-k;c.beginPath();c.ellipse(x,y-2,h*(.3+k*.5),h*(.1+k*.15),0,0,TAU);c.stroke();c.globalAlpha=1}
 if(st.pen){c.fillStyle='#c0c0ff';c.globalAlpha=.75;for(let i=0;i<3;i++){const yy=y-h*(.2+i*.25)+Math.sin(t*4+i)*3,xx=x+h*.36;c.beginPath();c.moveTo(xx+8,yy);c.lineTo(xx-4,yy-5);c.lineTo(xx-4,yy+5);c.closePath();c.fill()}c.globalAlpha=1}
 if(st.burn){c.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const fx=x+Math.sin(ph+i*2.3)*h*.22,fy=y-h*(.15+((t*.9+i*.37)%1)*.7);c.globalAlpha=.85;c.fillStyle='#ff6a1a';flame(c,fx,fy,1.6,i);c.fillStyle='#ffe08a';flame(c,fx,fy-2,.8,i+1)}c.globalCompositeOperation='source-over'}
 if(st.freeze){c.globalAlpha=.85;c.fillStyle='rgba(190,240,255,.55)';c.strokeStyle='#e8fbff';c.lineWidth=1.5;for(let i=0;i<7;i++){const a=i/7*TAU,bx=x+Math.cos(a)*h*.28,by=y-6+Math.sin(a)*h*.08,hh=h*(.18+(i%3)*.08);c.beginPath();c.moveTo(bx-6,by);c.lineTo(bx,by-hh);c.lineTo(bx+6,by);c.closePath();c.fill();c.stroke()}
  if(Math.floor(t*6)%5===0){c.fillStyle='#fff';c.fillRect(x+Math.sin(t*3)*h*.2,y-h*.6,3,3)}}
 if(st.poison){c.globalAlpha=.8;for(let i=0;i<6;i++){const k=(t*.7+i*.17)%1,bx=x+Math.sin(ph+i*1.7)*h*.25,by=y-h*.2-k*h*.8,r=2+((i*7)%4);c.fillStyle='rgba(120,230,80,'+(1-k)*.8+')';c.beginPath();c.arc(bx,by,r,0,TAU);c.fill();c.strokeStyle='rgba(220,255,200,'+(1-k)*.7+')';c.lineWidth=1;c.stroke()}}
 if(st.bleed){c.fillStyle='#d01818';for(let i=0;i<4;i++){const k=(t*1.3+i*.25)%1;c.globalAlpha=1-k;c.beginPath();c.ellipse(x+Math.sin(ph+i*2)*h*.2,y-h*.6+k*h*.55,2.2,3.5,0,0,TAU);c.fill()}}
 if(st.stun){c.globalAlpha=1;for(let i=0;i<3;i++){const a=t*4+i*TAU/3,sx=x+Math.cos(a)*22,sy=y-h-8+Math.sin(a)*7;c.fillStyle='#ffe24a';c.font='bold 18px "Alegreya Sans",sans-serif';c.textAlign='center';c.fillText('★',sx,sy)}}
 if(st.sleep){c.font='900 16px "Cinzel",serif';c.textAlign='center';for(let i=0;i<3;i++){const k=(t*.5+i/3)%1;c.globalAlpha=1-k;c.fillStyle='#bfc8ff';c.fillText('z',x+14+k*18,y-h-4-k*30)}}
 if(st.blind){c.globalAlpha=.7;c.fillStyle='#202028';for(let i=0;i<4;i++){c.beginPath();c.arc(x-12+i*8+Math.sin(t*3+i)*2,y-h*.82,7,0,TAU);c.fill()}}
 if(st.regen){c.globalAlpha=.9;c.fillStyle='#6cf08a';c.font='bold 14px "Alegreya Sans",sans-serif';c.textAlign='center';for(let i=0;i<3;i++){const k=(t*.6+i/3)%1;c.globalAlpha=1-k;c.fillText('+',x+Math.sin(i*2.1)*h*.25,y-h*.2-k*h*.7)}}
 if(st.atkup){c.globalAlpha=.8;c.strokeStyle='#ff8a3a';c.lineWidth=2.5;for(let i=0;i<2;i++){const k=(t*1.2+i*.5)%1,yy=y-k*h*.6;c.globalAlpha=1-k;c.beginPath();c.moveTo(x-h*.3,yy+8);c.lineTo(x-h*.3+6,yy);c.lineTo(x-h*.3+12,yy+8);c.stroke()}}
 if(st.defup){c.globalAlpha=.35+Math.sin(t*4)*.1;c.strokeStyle='#6aa8ff';c.lineWidth=2;c.beginPath();c.ellipse(x,y-h*.45,h*.36,h*.55,0,0,TAU);c.stroke()}
 if(st.haste){c.globalAlpha=.6;c.strokeStyle='#e8fff0';c.lineWidth=2;for(let i=0;i<3;i++){const yy=y-h*(.3+i*.2),k=(t*3+i*.3)%1;c.beginPath();c.moveTo(x-h*.4-k*20,yy);c.lineTo(x-h*.4-k*20-16,yy);c.stroke()}}
 if(st.taunt){c.globalAlpha=.5+Math.sin(t*6)*.3;c.strokeStyle='#ff5a3a';c.lineWidth=3;c.beginPath();c.ellipse(x,y+2,h*.45,h*.13,0,0,TAU);c.stroke()}
 if(st.defdn){c.globalAlpha=.6;c.strokeStyle='#a080c0';c.lineWidth=2;c.setLineDash([4,4]);c.beginPath();c.ellipse(x,y-h*.45,h*.34,h*.52,0,0,TAU);c.stroke();c.setLineDash([])}
 c.restore();
}
/* ---- Yetenek efektleri (element başına) ---- */
function drawArc(c,f,k){const a=Math.min(1,k*2.2),x=f.x,y=f.y-f.h*.5,R=f.h*.75;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=1-k;c.strokeStyle=f.col||'#fff';c.shadowColor=f.col||'#fff';c.shadowBlur=18;
 for(let i=0;i<3;i++){c.lineWidth=(10-i*3)*(1-k*.6);c.beginPath();c.arc(x+f.dir*-10,y,R-i*6,-1.2*f.dir-Math.PI/2+(f.dir<0?Math.PI:0),-1.2*f.dir-Math.PI/2+(f.dir<0?Math.PI:0)+a*2.4*f.dir,f.dir<0);c.stroke()}c.restore()}
function drawElFx(c,f,k){const x=f.x,y=f.y,h=f.h,el=f.el,col=EL[el]?EL[el].c:'#fff';c.save();c.globalCompositeOperation='lighter';
 if(el==='fire'){for(let i=0;i<9;i++){const a=i/9*TAU,r=k*h*.55;c.globalAlpha=(1-k);c.fillStyle=i%2?'#ff5a1a':'#ffd060';flame(c,x+Math.cos(a)*r,y-h*.45+Math.sin(a)*r*.5,2.2*(1-k*.5),i)}glowXY(c,x,y-h*.45,h*(.4+k*.6),'rgba(255,120,30,'+(.7*(1-k))+')')}
 else if(el==='ice'){c.globalAlpha=1-k;c.fillStyle='#d8f6ff';c.strokeStyle='#7fd8ff';c.lineWidth=2;for(let i=0;i<8;i++){const a=i/8*TAU+.3,r=k*h*.6,sx=x+Math.cos(a)*r,sy=y-h*.45+Math.sin(a)*r*.6;c.beginPath();c.moveTo(sx,sy-10);c.lineTo(sx+5,sy);c.lineTo(sx,sy+10);c.lineTo(sx-5,sy);c.closePath();c.fill();c.stroke()}glowXY(c,x,y-h*.45,h*.8,'rgba(140,220,255,'+(.6*(1-k))+')')}
 else if(el==='thun'){c.globalAlpha=k<.5?1:(1-k)*2;c.strokeStyle='#fff6a0';c.shadowColor='#ffe24a';c.shadowBlur=20;c.lineWidth=4;let px=x+(f.seed%40-20),py=0;c.beginPath();c.moveTo(px,py);while(py<y-h*.3){py+=24;px+=((f.seed*7+py)%30)-15;c.lineTo(px,py)}c.lineTo(x,y-h*.4);c.stroke();c.lineWidth=1.5;c.strokeStyle='#fff';c.stroke();glowXY(c,x,y-h*.4,h*.9,'rgba(255,230,80,'+(.6*(1-k))+')')}
 else if(el==='earth'){c.globalCompositeOperation='source-over';c.globalAlpha=1-k*k;c.fillStyle='#8a6a40';c.strokeStyle='#3a2a18';c.lineWidth=2;for(let i=0;i<6;i++){const sx=x-h*.4+i*h*.16,hh=Math.min(1,k*4)*h*(.25+(i%3)*.12);c.beginPath();c.moveTo(sx-9,y+4);c.lineTo(sx-2,y-hh);c.lineTo(sx+9,y+4);c.closePath();c.fill();c.stroke()}}
 else if(el==='wind'){c.globalAlpha=1-k;c.strokeStyle='#c8fff0';c.lineWidth=3;for(let i=0;i<4;i++){c.beginPath();c.ellipse(x,y-h*(.2+i*.2),h*(.2+i*.06)*(1+k),h*.08,0,k*10+i,k*10+i+4.5);c.stroke()}}
 else if(el==='holy'){c.globalAlpha=(1-k);const g=c.createLinearGradient(x-30,0,x+30,0);g.addColorStop(0,'rgba(255,240,180,0)');g.addColorStop(.5,'rgba(255,250,220,.95)');g.addColorStop(1,'rgba(255,240,180,0)');c.fillStyle=g;c.fillRect(x-30*(1-k*.5),0,60*(1-k*.5),y);glowXY(c,x,y-h*.4,h,'rgba(255,240,170,'+(.7*(1-k))+')')}
 else if(el==='dark'){c.globalAlpha=1-k;for(let i=0;i<14;i++){const a=i/14*TAU+k*8,r=h*.6*(1-k);c.fillStyle=i%2?'#b070ff':'#3a1060';c.beginPath();c.arc(x+Math.cos(a)*r,y-h*.45+Math.sin(a)*r*.5,4,0,TAU);c.fill()}glowXY(c,x,y-h*.45,h*.8,'rgba(120,40,200,'+(.6*(1-k))+')')}
 else{c.globalAlpha=1-k;c.strokeStyle='#fff';c.lineWidth=3;for(let i=0;i<6;i++){const a=i/6*TAU,r1=h*.1,r2=h*(.15+k*.4);c.beginPath();c.moveTo(x+Math.cos(a)*r1,y-h*.45+Math.sin(a)*r1);c.lineTo(x+Math.cos(a)*r2,y-h*.45+Math.sin(a)*r2);c.stroke()}}
 c.restore()}
/* ---- GÖRÜNÜR BİNEKLER ---- */
{const _dp=drawPlayerMap;drawPlayerMap=function(c,p){
 if(G.gather&&G.scene==='play'){drawGatherPlayer(c,p);return}
 if(G.fish&&G.fish.sp){drawFishPlayer(c,p);return}
 if(p.mount&&!p.noRide&&drawMountedPlayer(c,p))return;
 return _dp.apply(this,arguments)}}
{const _df=drawFx;drawFx=function(c){_df.apply(this,arguments);drawFly(c,1/60)}}
/* ---- SAVAŞ EKRANI v2 ---- */
{const _bb=battleBg;battleBg=function(){const th=(G.bt&&G.bt.bg)||G.Z.theme;if(BGC2[th])return BGC2[th];const base=_bb();const cv=mk(VW,VH),c=cv.getContext('2d');c.drawImage(base,0,0);
  let g;c.save();c.translate(640,485);c.scale(1,.3);g=c.createRadialGradient(0,0,40,0,0,600);g.addColorStop(0,'rgba(255,240,200,.16)');g.addColorStop(.7,'rgba(255,240,200,.05)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,600,0,TAU);c.fill();c.restore();
 g=c.createLinearGradient(0,VH-170,0,VH);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=g;c.fillRect(0,VH-170,VW,170);
 g=c.createLinearGradient(0,0,0,120);g.addColorStop(0,'rgba(0,0,0,.45)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,VW,120);
 BGC2[th]=cv;return cv}}
/* ---- ANİMASYON DOKUNUŞLARI ---- */
// yürürken ayak sesi ve toz; binekte daha sık
{let acc=0,lx=0,ly=0;setInterval(()=>{const p=G.p;if(G.scene!=='play'||!p||G.bt)return;const d=Math.hypot(p.x-lx,p.y-ly);lx=p.x;ly=p.y;if(d<2){acc=0;return}acc+=d;
 const step=p.mount?70:48;if(acc>=step){acc=0;sfx('k:step1|step2|step3|step4',p.mount?.16:.12);for(let i=0;i<(p.mount?3:2);i++)G.parts.push({x:p.x+rnd(-6,6),y:p.y-2,vx:rnd(-18,18),vy:rnd(-16,-4),life:.45,max:.45,col:'rgba(190,170,130,.55)',sz:2.2})}},60)}
/* ---- SAVAŞ SAHNELERİ: bölgeye göre boyanmış arkaplan + canlı ortam ---- */
// [resim, filtre, renk katmanı, ortam türü]
const BBT={meadow:[10,'',null,'fly'],forest:[1,'',null,'fly'],cave:[5,'brightness(.85)','rgba(20,10,40,.25)','dust'],desert:[4,'saturate(1.1)',null,'sand'],
 swamp:[1,'hue-rotate(35deg) saturate(.7) brightness(.75)','rgba(40,70,30,.25)','fog'],canyon:[3,'hue-rotate(-12deg) saturate(1.25) brightness(.95)','rgba(120,40,10,.12)','sand'],
 snow:[2,'',null,'snow'],coast:[3,'hue-rotate(160deg) saturate(.55) brightness(1.05)','rgba(40,90,130,.18)','spray'],cursed:[7,'saturate(.85) brightness(.8)','rgba(60,0,30,.25)','fog'],
 volcano:[5,'hue-rotate(-30deg) saturate(1.6) brightness(.75)','rgba(140,30,0,.28)','ember'],sky:[10,'hue-rotate(-20deg) saturate(.8) brightness(1.15)','rgba(180,210,255,.18)','cloud'],
 crystal:[5,'hue-rotate(170deg) saturate(1.4) brightness(.9)','rgba(20,60,120,.22)','mote'],shadow:[8,'hue-rotate(220deg) saturate(.7) brightness(.6)','rgba(30,0,60,.35)','mote'],
 dragon:[3,'hue-rotate(-25deg) saturate(1.5) brightness(.7)','rgba(120,20,0,.3)','ember'],citadel:[9,'saturate(.8) brightness(.85)','rgba(30,20,40,.2)','dust'],void:[8,'hue-rotate(250deg) saturate(1.3) brightness(.45)','rgba(40,0,80,.4)','void']};
const BBALT={forest:[6,1],cave:[5],desert:[4,3],snow:[2]};
const BBIMG={};
function bbImg(i){if(!BBIMG[i]){const im=new Image();im.src='assets/bg/bb'+i+'.png';BBIMG[i]=im}return BBIMG[i]}
for(let i=1;i<=10;i++)bbImg(i);
const BBC={};
function bbStatic(){const th=(G.bt&&G.bt.bg)||G.Z.theme,cfg=BBT[th];if(!cfg)return null;let idx=cfg[0];if(BBALT[th]&&th!=='snow'){const a=BBALT[th];idx=a[(G.zi||0)%a.length]}
 const key=th+':'+idx+':'+(G.bt&&G.bt.boss?1:0);if(BBC[key])return BBC[key];const im=bbImg(idx);if(!im.complete||!im.naturalWidth)return null;
 const cv=mk(VW,VH),c=cv.getContext('2d');c.imageSmoothingEnabled=false;c.filter=cfg[1]||'none';c.drawImage(im,0,0,VW,VH);c.filter='none';
 if(cfg[2]){c.fillStyle=cfg[2];c.fillRect(0,0,VW,VH)}
 // savaş alanı ışığı ve kenar karartma
 let g=c.createRadialGradient(VW/2,VH*.66,60,VW/2,VH*.62,VW*.62);g.addColorStop(0,'rgba(255,240,210,.10)');g.addColorStop(.6,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=g;c.fillRect(0,0,VW,VH);
 g=c.createLinearGradient(0,0,0,150);g.addColorStop(0,'rgba(0,0,0,.45)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,VW,150);
 g=c.createLinearGradient(0,VH-190,0,VH);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.6)');c.fillStyle=g;c.fillRect(0,VH-190,VW,190);
 if(G.bt&&G.bt.boss){c.fillStyle='rgba(90,0,0,.12)';c.fillRect(0,0,VW,VH)}
 return BBC[key]=cv}
const BLIVE=mk(VW,VH),BLC=BLIVE.getContext('2d');
let AMB=[],AMBK='';
function ambStep(kind,dt){const W=VW,H=VH;const n={fly:26,dust:30,sand:40,fog:6,snow:90,spray:30,ember:60,cloud:5,mote:45,void:60}[kind]||0;
 while(AMB.length<n){const big=kind==='fog'||kind==='cloud';AMB.push({x:Math.random()*W,y:big?H*.35+Math.random()*H*.5:Math.random()*H,vx:0,vy:0,t:Math.random()*10,s:Math.random(),big})}
 for(const a of AMB){a.t+=dt;switch(kind){
  case 'fly':a.x+=Math.sin(a.t*.7+a.s*9)*18*dt;a.y+=Math.cos(a.t*.9+a.s*5)*12*dt;break;
  case 'snow':a.y+=(30+a.s*50)*dt;a.x+=Math.sin(a.t+a.s*6)*14*dt-8*dt;if(a.y>H){a.y=-5;a.x=Math.random()*W}break;
  case 'ember':a.y-=(25+a.s*45)*dt;a.x+=Math.sin(a.t*2+a.s*6)*20*dt;if(a.y<-5){a.y=H+5;a.x=Math.random()*W}break;
  case 'sand':case 'dust':case 'spray':a.x+=(kind==='sand'?60+a.s*80:kind==='spray'?-40-a.s*40:8+a.s*10)*dt;a.y+=Math.sin(a.t+a.s*4)*6*dt;if(a.x>W+5)a.x=-5;if(a.x<-5)a.x=W+5;break;
  case 'fog':case 'cloud':a.x+=(10+a.s*14)*dt;if(a.x>W+300)a.x=-300;break;
  case 'mote':case 'void':a.y-=(6+a.s*12)*dt;a.x+=Math.sin(a.t*.8+a.s*7)*8*dt;if(a.y<-5){a.y=H+5;a.x=Math.random()*W}break}}}
function ambDraw(c,kind){for(const a of AMB){const tw=.5+.5*Math.sin(a.t*3+a.s*20);
 switch(kind){
  case 'fly':c.fillStyle='rgba(220,255,140,'+(.25+tw*.65)+')';c.fillRect(a.x|0,a.y|0,3,3);c.fillStyle='rgba(220,255,140,'+(tw*.18)+')';c.fillRect((a.x|0)-3,(a.y|0)-3,9,9);break;
  case 'snow':c.fillStyle='rgba(255,255,255,'+(.5+a.s*.5)+')';c.fillRect(a.x|0,a.y|0,a.s>.6?3:2,a.s>.6?3:2);break;
  case 'ember':c.fillStyle=a.s>.5?'rgba(255,180,60,'+(.4+tw*.6)+')':'rgba(255,90,30,'+(.4+tw*.6)+')';c.fillRect(a.x|0,a.y|0,a.s>.8?3:2,a.s>.8?3:2);break;
  case 'sand':case 'dust':c.fillStyle=kind==='sand'?'rgba(240,210,150,.45)':'rgba(200,190,170,.3)';c.fillRect(a.x|0,a.y|0,2,2);break;
  case 'spray':c.fillStyle='rgba(220,240,255,.45)';c.fillRect(a.x|0,a.y|0,2,2);break;
  case 'fog':case 'cloud':{const g=c.createRadialGradient(a.x,a.y,10,a.x,a.y,260);const col=kind==='fog'?'200,220,200':'255,255,255';g.addColorStop(0,'rgba('+col+','+(kind==='fog'?.16:.2)+')');g.addColorStop(1,'rgba('+col+',0)');c.fillStyle=g;c.fillRect(a.x-260,a.y-260,520,520);break}
  case 'mote':c.fillStyle='rgba(150,230,255,'+(.3+tw*.6)+')';c.fillRect(a.x|0,a.y|0,2,2);break;
  case 'void':c.fillStyle=a.s>.5?'rgba(200,120,255,'+(.3+tw*.6)+')':'rgba(255,255,255,'+(.2+tw*.5)+')';c.fillRect(a.x|0,a.y|0,2,2);break}}}
{const _bb=battleBg;let lastT=0;battleBg=function(){const st=bbStatic();if(!st)return _bb.apply(this,arguments);const th=(G.bt&&G.bt.bg)||G.Z.theme,kind=(BBT[th]||[])[3];
 if(AMBK!==th){AMB=[];AMBK=th}const now=performance.now(),dt=Math.min(.05,(now-lastT)/1000||0);lastT=now;
 BLC.drawImage(st,0,0);if(kind&&+(SET.wfx??1)){ambStep(kind,dt);ambDraw(BLC,kind)}return BLIVE}}
/* ---- YENİ BÜYÜ / VURUŞ EFEKTLERİ (fx2 atlası) ---- */
if(typeof FX2!=='undefined'){for(const k in FX2)FXS[k]=FX2[k];
 Object.assign(EFX,{fire:'n_fire',ice:'n_ice',thun:'n_thun',earth:'n_earth',wind:'n_wind',holy:'n_holy',dark:'n_dark',heal:'n_heal',buff:'n_ring',poison:'n_poison',water:'n_icering',beam:'n_holy',black:'n_darkbolt',fireimp:'n_boom',whiteimp:'n_hit',mage:'n_ring'});
 loadImg&&loadImg('assets/fx2.png');
 const _dff=drawFxFrame;drawFxFrame=function(c,fam,i,x,y,s,alpha,rot){if(!FX2[fam])return _dff.apply(this,arguments);
  const seq=FX2[fam],r=seq[Math.min(seq.length-1,Math.max(0,i|0))];if(!r)return;const im=img('assets/fx2.png');if(!im||!im.complete)return;
  const k=s*.62;c.save();if(alpha!=null)c.globalAlpha*=alpha;c.translate(x,y);if(rot)c.rotate(rot);c.imageSmoothingEnabled=false;
  // yıldırım yukarıdan iner: tabanı hedefe otursun
  const oy=fam==='n_thun'?-r[3]*k*.38:0;c.drawImage(im,r[0],r[1],r[2],r[3],-r[2]*k/2,-r[3]*k/2+oy,r[2]*k,r[3]*k);c.restore()}}
/* ---- KAMPA DÖNÜŞ: büyü halkası, ışık sütunu, yumuşak ses ---- */
{const _dp=drawPlayerMap;drawPlayerMap=function(c,p){if(!G.recall||G.scene!=='play')return _dp.apply(this,arguments);
 const k=1-G.recall.t/3,t=G.t;c.save();
 // yer halkası
 c.globalCompositeOperation='lighter';c.translate(p.x,p.y);c.scale(1,.42);
 for(const [r,sp,a] of [[38,1.2,.7],[28,-1.8,.5]]){c.save();c.rotate(t*sp);c.strokeStyle='rgba(140,200,255,'+(a*Math.min(1,k*3))+')';c.lineWidth=2;c.beginPath();c.arc(0,0,r,0,TAU);c.stroke();
  for(let i=0;i<8;i++){const an=i/8*TAU;c.fillStyle='rgba(200,235,255,'+a+')';c.fillRect(Math.cos(an)*r-2,Math.sin(an)*r-2,4,4)}c.restore()}
 c.restore();
 // oyuncu: büyü yapma duruşu
 drawShadow(c,p.x,p.y,13);const fr=Math.min(6,Math.floor(t*8)%7);drawChar(c,p.ch,'spell',2,fr,p.x,p.y,1);
 // ışık sütunu
 c.save();c.globalCompositeOperation='lighter';const h=70+k*90,w=10+k*16;const g=c.createLinearGradient(0,p.y-h,0,p.y);g.addColorStop(0,'rgba(150,210,255,0)');g.addColorStop(.6,'rgba(150,210,255,'+(.15+k*.35)+')');g.addColorStop(1,'rgba(220,240,255,'+(.3+k*.4)+')');
 c.fillStyle=g;c.fillRect(p.x-w/2,p.y-h,w,h);c.restore();
 if(Math.random()<.6)G.parts.push({x:p.x+rnd(-30,30),y:p.y+rnd(-6,6),vx:0,vy:-rnd(40,90),life:.8,max:.8,col:pick(['#cfe6ff','#9ad0ff','#ffffff']),sz:2,ng:1})}}
/* ---- PORTRE: baş ve omuzlar daireyi tam doldursun ---- */
setInterval(()=>{try{const p=G.p,cv=$('pav');if(!p||!p.ch||!cv||G.scene==='title')return;const c=cv.getContext('2d'),W=cv.width;c.clearRect(0,0,W,W);c.save();c.beginPath();c.arc(W/2,W/2,W/2,0,TAU);c.clip();
 const g=c.createRadialGradient(W*.45,W*.35,4,W/2,W/2,W*.6);g.addColorStop(0,'#3a4460');g.addColorStop(1,'#10131e');c.fillStyle=g;c.fillRect(0,0,W,W);c.imageSmoothingEnabled=false;
 const S=2.5;drawChar(c,p.ch,'walk',2,0,W/2,W*.5+40*S-9*S,S,{});c.restore()}catch(e){}},700);
/* ---- SAVAŞA GİRİŞ: kamera itişi + kılıç çizgisi + piksel çözülme ---- */
let TRSEED=null;
function drawTransFx(c){const T=G.transFx;if(!T||!T.snap)return;const k=T.t/T.dur;if(k>=1){G.transFx=null;TRSEED=null;return}
 c.save();c.setTransform(1,0,0,1,0,0);const w=cv.width,h=cv.height;
 if(!TRSEED){TRSEED=[];const nx=24,ny=14;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)TRSEED.push([i,j,(i/nx)*.55+(j/ny)*.25+Math.random()*.2])}
 const a=Math.min(1,k/.42),e=a*a*(3-2*a);
 // eski görüntü: yakınlaşır, kararır, kırmızımsı vinyet
 const z=1+e*.18;const bw=w/24,bh=h/14;
 for(const [i,j,d] of TRSEED){const kk=(k-.42)/.5;if(kk>d)continue;const sx=i*bw,sy=j*bh;const cx=w/2+(sx+bw/2-w/2)*z,cy=h/2+(sy+bh/2-h/2)*z;const sh=kk>d-.12?Math.max(0,1-(kk-(d-.12))/.12):1;
  c.drawImage(T.snap,sx,sy,bw,bh,cx-bw*z*sh/2,cy-bh*z*sh/2,bw*z*sh+1,bh*z*sh+1)}
 c.fillStyle='rgba(10,4,6,'+(e*.45)+')';c.fillRect(0,0,w,h);
 let g=c.createRadialGradient(w/2,h/2,h*.2,w/2,h/2,w*.7);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(90,10,10,'+(e*.6)+')');c.fillStyle=g;c.fillRect(0,0,w,h);
 // sinematik bantlar
 const band=e*h*.09;c.fillStyle='#000';c.fillRect(0,0,w,band);c.fillRect(0,h-band,w,band);
 // kılıç çizgisi
 if(k>.28&&k<.6){const q=(k-.28)/.32;c.save();c.globalCompositeOperation='lighter';c.translate(w/2,h/2);c.rotate(-.35);const L=w*1.3*Math.min(1,q*2.2);
  c.fillStyle='rgba(255,240,200,'+(1-q)+')';c.fillRect(-L/2,-2-6*(1-q),L,4+12*(1-q));c.fillStyle='rgba(255,180,90,'+(.5*(1-q))+')';c.fillRect(-L/2,-14,L,28);c.restore()}
 c.restore()}
// giriş sesi: tek, temiz çekiş sesi
{let lastT=0;setInterval(()=>{const T=G.transFx;if(T&&T.snap&&T!==lastT){lastT=T;sfx('k:unsheathe',.55);setTimeout(()=>sfx('k2:sword',.4),260)}},50)}
// mini oyunları atla kutucuğu (zanaatkâr ve demirci ekranlarında)
function mgSkipHTML(){return '<label class="mgsk" data-tx="Açıkken simya, eşya dökümü ve tarifle üretim mini oyunsuz, doğrudan yapılır (bonus şansı olmadan)."><input type="checkbox" data-act="mgskiptog"'+(MGSKIP?' checked':'')+'> Mini oyunları atla</label>'}
/* ---- BOSS SAVAŞLARI: daha sert, daha karanlık, daha gürültülü ---- */
// boss sahnesi: nabız gibi atan kızıl ışık, yükselen kor, kararan kenarlar
{const _bb=battleBg;battleBg=function(){const cvb=_bb.apply(this,arguments);try{const bt=G.bt;if(bt&&bt.boss&&cvb&&cvb.getContext){const c=cvb===BLIVE?BLC:null;if(c){const t=G.t,boss=bt.foes&&bt.foes[0],low=boss&&boss.hp/boss.maxHp<.5;
  const pulse=.5+.5*Math.pow(Math.sin(t*(low?3.2:2)),6);let g=c.createRadialGradient(VW/2,VH*.6,VH*.25,VW/2,VH*.55,VW*.7);c.fillStyle='rgba(60,0,10,'+(.16+pulse*.08)+')';c.fillRect(0,0,VW,VH);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.55,'rgba(40,0,0,.25)');g.addColorStop(1,'rgba('+(low?140:100)+',0,0,'+(.6+pulse*.3)+')');c.fillStyle=g;c.fillRect(0,0,VW,VH);
  for(let i=0;i<70;i++){const x=(i*97+Math.sin(t+i)*30+t*(18+i%5*6))%VW,y=VH-((t*(30+i%7*9)+i*53)%VH);c.fillStyle=i%3?'rgba(255,120,40,.75)':'rgba(255,210,120,.8)';const z=i%4?2:3;c.fillRect(x|0,y|0,z,z)}}}}catch(e){}return cvb}}
/* ---- YENİ DÜNYA OLAYLARI ---- */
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
/* ---- PİKSEL ÇİZİM: TOPLAMA DÜĞÜMLERİ ve SUNAKLAR ---- */
const PXC={};
function pxCanvas(key,w,h,draw){if(PXC[key])return PXC[key];const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');
 const P=(x,y,col)=>{if(x<0||y<0||x>=w||y>=h||!col)return;c.fillStyle=col;c.fillRect(x|0,y|0,1,1)};const R=(x,y,ww,hh,col)=>{c.fillStyle=col;c.fillRect(x|0,y|0,ww|0,hh|0)};
 draw(P,R,c);PXC[key]=cv;return cv}
const hsh=(a,b,s)=>{let h=(a*374761393+b*668265263+(s||0)*2147483647)|0;h=(h^(h>>>13))*1274126177|0;return ((h^(h>>>16))>>>0)/4294967295};
function outline(P,mask,w,h,col){for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!mask[y*w+x]){const n=(xx,yy)=>xx>=0&&yy>=0&&xx<w&&yy<h&&mask[yy*w+xx];if(n(x-1,y)||n(x+1,y)||n(x,y-1)||n(x,y+1))P(x,y,col)}}
// maden damarı: 5 kademe (bakır, demir, mithril, adamantit, yıldız demiri)
const ORE_C=[['#7a3a14','#c8692a','#ffb070'],['#4a3a34','#8a6a5a','#d0b0a0'],['#1e4a78','#4a9ae0','#c8f0ff'],['#3e1a6a','#8a4ad0','#e0b8ff'],['#7a5a10','#e8b830','#fff4b0']];
function oreSprite(t){return pxCanvas('ore'+t,30,26,(P,R)=>{const w=30,h=26,m=new Uint8Array(w*h),cx=15,cy=16,[od,om,ol]=ORE_C[t-1];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const dx=(x-cx)/13,dy=(y-cy)/(8.8+hsh(x,1,t)*1.6);if(dx*dx+dy*dy<1&&y<h-1)m[y*w+x]=1}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(m[y*w+x]){const v=-(x-cx)/13*.7-(y-cy)/9;P(x,y,v>.45?'#a8acb6':v>-.15?'#7c808c':v>-.55?'#5c606c':'#454852')}
 // çatlaklar
 for(let i=0;i<3;i++){let x=8+i*6,y=12+i%2*3;for(let k=0;k<4;k++){if(m[y*w+x])P(x,y,'#3a3c46');x+=hsh(i,k,t)>.5?1:-1;y++}}
 // cevher parçaları
 const spots=t>=4?4:6;for(let i=0;i<spots;i++){const x=6+Math.floor(hsh(i,7,t)*18),y=11+Math.floor(hsh(i,9,t)*9);if(!m[y*w+x])continue;P(x,y,om);P(x+1,y,om);P(x,y+1,od);P(x+1,y+1,od);P(x,y-1,ol)}
 // üst kademelerde kristal çıkıntıları
 if(t>=3){const sh=t>=4?[[9,9],[15,7],[21,10]]:[[13,9],[18,10]];for(const [bx,by] of sh){const hh=t>=4?9:6;for(let k=0;k<hh;k++){const ww=Math.max(1,Math.round((hh-k)/3));for(let j=-ww;j<=ww;j++)P(bx+j,by-k,j<0?ol:j>0?od:om)}P(bx,by-hh,'#ffffff')}}
 outline(P,m,w,h,'#24262e')})}
// şifalı ot: 5 kademe
const HERB_C=[['#5e8a6a','#a8d0b4','#eef6f2','#ffffff'],['#2e6a2a','#4a9a3a','#c82a2a','#ff7a6a'],['#24604a','#3a8a6a','#a8d8ff','#ffffff'],['#5a6a1a','#8aa02a','#ff7a1a','#ffd04a'],['#24485a','#3a6a80','#b070ff','#f0d8ff']];
function herbSprite(t){return pxCanvas('herb'+t,24,24,(P,R)=>{const [ld,lm,fl,fc]=HERB_C[t-1],bx=12,by=23;
 // toprak
 for(let x=6;x<19;x++)P(x,23,'#3a2a1a');for(let x=8;x<17;x++)P(x,22,'#4a3622');
 // yapraklar: tabandan yelpaze
 const L=t===4?9:7;for(let i=0;i<L;i++){const a=-Math.PI/2+(i/(L-1)-.5)*2.2,len=7+hsh(i,3,t)*6+(t===4?2:0);for(let k=0;k<len;k++){const x=bx+Math.cos(a)*k*(1+k*.02),y=by-1+Math.sin(a)*k;P(x,y,k>len*.6?lm:ld);if(k>2&&k<len-2&&t!==4)P(x+(Math.cos(a)>0?1:-1),y,lm)}}
 // çiçekler
 const F=t===1?0:t===4?3:4;for(let i=0;i<F;i++){const x=6+Math.floor(hsh(i,5,t)*12),y=4+Math.floor(hsh(i,8,t)*8);P(x,y,fl);P(x-1,y,fl);P(x+1,y,fl);P(x,y-1,fl);P(x,y+1,fl);P(x,y,fc)}
 if(t===1)for(let i=0;i<5;i++){const x=7+Math.floor(hsh(i,2,1)*10),y=8+Math.floor(hsh(i,4,1)*8);P(x,y,fc)}})}
// odun: 5 kademe kesilmiş kütük + filiz
const WOOD_C=[['#5a3a1e','#8a5a30','#c89058','#4a8a2a'],['#2e2218','#4a3826','#8a6a48','#2a5a3a'],['#c8c0b0','#e8e4d8','#d8c8a0','#7aa83a'],['#2a2a1a','#4a4428','#9a8a5a','#4a7a2a'],['#8a6a1a','#c8a040','#ffe08a','#8af07a']];
function woodSprite(t){return pxCanvas('wood'+t,30,30,(P,R)=>{const [bd,bm,ring,leaf]=WOOD_C[t-1],w=30;
 // kökler
 for(const [x0,dir] of [[8,-1],[21,1],[11,-1],[18,1]]){for(let k=0;k<4;k++)P(x0+dir*k,27+Math.floor(k/2),bd)}
 // gövde
 for(let y=12;y<28;y++)for(let x=9;x<21;x++){let col=x<11?bd:x>18?bd:bm;if(t===3&&hsh(x,y,3)>.86)col='#2a2a2a';if(t===4&&hsh(x,y,4)>.8)col='#4a7a2a';if(hsh(x,y,t)>.9&&t!==3)col=bd;P(x,y,col)}
 for(let y=12;y<28;y++){P(8,y,'#1e140c');P(21,y,'#1e140c')}
 // kesik üst: halkalar
 for(let y=-3;y<=3;y++)for(let x=-6;x<=6;x++){const d=(x*x)/36+(y*y)/9;if(d<=1){const r=Math.sqrt(x*x/36+y*y/9);P(15+x,12+y,r>.85?bd:Math.floor(r*4)%2?ring:'#'+(t===5?'fff4c0':'e8c890'))}}
 // balta izi ve filiz
 P(20,18,'#1e140c');P(19,19,'#1e140c');P(20,19,ring);
 for(let k=0;k<6;k++)P(23+Math.floor(k/3),22-k,'#3a5a20');for(const [x,y] of [[22,16],[25,17],[24,15],[26,19]]){P(x,y,leaf);P(x+1,y,leaf)}
 if(t===5)for(const [x,y] of [[12,6],[17,4],[15,8]])P(x,y,'#ffffa0')})}
// sunaklar: saldırı, savunma, tecrübe, altın
function shrineSprite(k){return pxCanvas('shr'+k,32,40,(P,R)=>{
 // taş kaide
 for(let y=28;y<39;y++)for(let x=4;x<28;x++)P(x,y,y===28?'#a8a8b4':x<6||x>25||y>36?'#4a4a56':'#7c7c8a');for(let x=4;x<28;x++)P(x,39,'#2a2a34');
 for(let y=20;y<28;y++)for(let x=9;x<23;x++)P(x,y,x<11||x>20?'#55555f':'#8a8a98');for(let x=7;x<25;x++){P(x,20,'#b4b4c0');P(x,19,'#5a5a66')}
 if(k==='atk'){// çapraz kılıçlar + kızıl sancak
  for(let i=0;i<16;i++){P(8+i,3+i,'#d8dce6');P(9+i,3+i,'#8a8e9a');P(23-i,3+i,'#d8dce6');P(24-i,3+i,'#8a8e9a')}
  for(const [x,y] of [[22,17],[9,17]])R(x-2,y,5,2,'#7a4a1a');R(12,9,8,8,'#b8302a');R(12,9,8,1,'#e86a5a');for(let x=12;x<20;x+=2)P(x,17,'#b8302a');P(15,12,'#ffd060');P(16,12,'#ffd060');P(15,13,'#ffd060');P(16,13,'#ffd060')}
 else if(k==='def'){// büyük kalkan
  for(let y=2;y<19;y++){const hw=y<12?7:Math.max(0,7-(y-11));for(let x=-hw;x<=hw;x++)P(16+x,y,Math.abs(x)===hw||y===2?'#1e3a6a':x<0?'#4a7ad0':'#2e5aa8')}
  for(let y=4;y<16;y++)P(16,y,'#c8d8f0');for(let x=11;x<22;x++)P(x,8,'#c8d8f0');P(16,8,'#ffffff')}
 else if(k==='xp'){// açık kitap
  for(let y=10;y<18;y++)for(let x=6;x<26;x++){const l=x<16;P(x,y,x===15||x===16?'#6a3a8a':y===10?'#f4ecd8':'#e0d4b4');if(y>11&&y%2===0&&x%2===0&&x!==16&&x!==15&&x>7&&x<24)P(x,y,'#8a7a9a')}
  for(let x=6;x<26;x++)P(x,18,'#5a2a7a');for(const [x,y] of [[11,6],[16,4],[21,6],[13,2],[19,2]])P(x,y,'#e0c0ff')}
 else{// altın yığını ve kadeh
  for(let y=12;y<19;y++){const hw=Math.round((y-11)*1.4);for(let x=-hw;x<=hw;x++)P(16+x,y,hsh(x,y,9)>.6?'#fff0a0':hsh(x,y,8)>.3?'#e8b830':'#b08010')}
  R(14,4,5,1,'#e8b830');for(let y=5;y<9;y++){const hw=y<7?3:1;for(let x=-hw;x<=hw;x++)P(16+x,y,x<0?'#ffe080':'#d0a020')}R(15,9,3,1,'#b08010');R(14,10,5,1,'#d0a020');P(14,5,'#ffffff')}})}
const NODE_SP={ore:oreSprite,herb:herbSprite,wood:woodSprite};
function drawPx(c,cv,x,y,s,alpha){c.save();c.imageSmoothingEnabled=false;if(alpha!=null)c.globalAlpha*=alpha;c.drawImage(cv,Math.round(x-cv.width*s/2),Math.round(y-cv.height*s),Math.round(cv.width*s),Math.round(cv.height*s));c.restore()}
function drawNode(c,n,hv){const K=NODEK[n.k],dn=n.cd>0,sh=n.shk>0?Math.sin(n.shk*90)*n.shk*14:0,sp=NODE_SP[n.k],t=Math.max(1,Math.min(5,n.tier||1));
 drawShadow(c,n.x,n.y,16);
 if(n.rich&&!dn){c.save();c.globalCompositeOperation='lighter';glowXY(c,n.x,n.y-20,58+Math.sin(G.t*3)*6,'rgba(120,220,255,.28)');c.restore()}
 if(!dn&&((n.k==='herb'&&(t===3||t===5))||(n.k==='ore'&&t>=3)||(n.k==='wood'&&t===5))){c.save();c.globalCompositeOperation='lighter';glowXY(c,n.x,n.y-18,30+Math.sin(G.t*2.5+n.x)*4,(n.k==='ore'?ORE_C[t-1][1]:n.k==='herb'?HERB_C[t-1][2]:'#ffe08a')+'40');c.restore()}
 c.save();c.translate(sh,0);if(sp)drawPx(c,sp(t),n.x,n.y+2,n.k==='ore'?1.9:n.k==='wood'?2.1:2,dn?.4:null);else drawProp(c,K.prop,n.x,n.y,1,dn?.45:null);c.restore();
 // parıltı
 if(!dn&&n.k==='ore'){const k=(G.t*.7+n.x*.013)%1;if(k<.15){c.save();c.globalCompositeOperation='lighter';c.fillStyle='#fff';const gx=n.x-14+((n.x*7)%28),gy=n.y-26+((n.y*3)%14);c.fillRect(gx-1,gy-4,2,8);c.fillRect(gx-4,gy-1,8,2);c.restore()}}
 if(n.rich&&!dn){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const a=G.t*2+i*1.57,r=20+Math.sin(G.t*3+i)*4;c.fillStyle='rgba(170,240,255,.9)';c.fillRect(n.x+Math.cos(a)*r-1.5,n.y-28+Math.sin(a)*r*.5-1.5,3,3)}c.restore()}
 if(hv){c.save();c.font='bold 12px "Alegreya Sans",sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#000';const s=(n.rich?'✦ Zengin ':'')+K.mats[t-1]+(n.k==='ore'?' Damarı':n.k==='wood'?' Kütüğü':'')+(dn?' (tükendi)':'');c.strokeText(s,n.x,n.y-62);c.fillStyle=dn?'#9a9080':n.rich?'#aef4ff':K.c;c.fillText(s,n.x,n.y-62);c.restore()}}
// sunak çizimi
{const _de=drawEvent;drawEvent=function(c,ev,hv){if(ev.k!=='shrine')return _de.apply(this,arguments);const S=ev.S,col=S[3],t=G.t;
 c.save();c.globalCompositeOperation='lighter';glowXY(c,ev.x,ev.y-36,(hv?90:70)+Math.sin(t*2)*6,col+'55');c.restore();drawShadow(c,ev.x,ev.y,18);
 drawPx(c,shrineSprite(S[1]),ev.x,ev.y+2,3);
 c.save();c.globalCompositeOperation='lighter';c.fillStyle=col;for(let i=0;i<6;i++){const k=(t*.5+i/6)%1;c.globalAlpha=(1-k)*.9;c.fillRect(ev.x-18+i*7,ev.y-50-k*60,2,2)}c.restore();
 label(c,S[0],ev.x,ev.y-130,col,11)}}
/* ---- SANDIKLAR: keşfedilir, kilit açma becerisi, deneme hakkı, ödüle göre zorluk ---- */
{const _dc=drawChest;drawChest=function(c,ch,hv){const t=chTier(ch);if(t>=2){c.save();c.globalCompositeOperation='lighter';glowXY(c,ch.x,ch.y-12,26+Math.sin(G.t*3+ch.x)*4,CHT[t][1]+'44');c.restore()}return _dc.apply(this,arguments)}}
/* ---- dünya bulmacaları: mangallar ve parçalar ---- */
{const _de=drawEvent;drawEvent=function(c,ev,hv){if(ev.k==='pzt'){const st=PW()[ev.pz],lit=st&&st.lit.includes(ev.i),sym=st?TSYM[st.sym[ev.i]][0]:'?';
  drawShadow(c,ev.x,ev.y,14);c.save();c.fillStyle='#4a4a56';c.fillRect(ev.x-6,ev.y-26,12,26);c.fillStyle='#6a6a78';c.fillRect(ev.x-6,ev.y-26,5,26);c.fillStyle='#3a3a44';c.beginPath();c.ellipse(ev.x,ev.y-28,18,7,0,0,6.283);c.fill();c.fillStyle='#2a1a10';c.beginPath();c.ellipse(ev.x,ev.y-29,14,4,0,0,6.283);c.fill();
  c.font='bold 14px serif';c.textAlign='center';c.fillStyle=lit?'#ffe08a':'#a8a8b8';c.fillText(sym,ev.x,ev.y-8);
  if(lit){c.globalCompositeOperation='lighter';glowXY(c,ev.x,ev.y-40,46+Math.sin(G.t*9+ev.i)*5,'rgba(255,150,60,.45)');for(let i=0;i<6;i++){const k=(G.t*1.6+i/6)%1;c.globalAlpha=1-k;c.fillStyle=i%2?'#ffd060':'#ff7a2a';c.fillRect(ev.x-6+((i*5)%12),ev.y-32-k*26,3,4)}}c.restore();
  if(hv)label(c,'Sönmüş Mangal '+sym,ev.x,ev.y-60,'#ffb070',11);return}
 if(ev.k==='pzf'){c.save();c.globalCompositeOperation='lighter';const k=.5+.5*Math.sin(G.t*4+ev.i);glowXY(c,ev.x,ev.y-8,22+k*10,'rgba(150,240,200,.5)');c.fillStyle='#d8fff0';c.fillRect(ev.x-1,ev.y-18,2,12);c.fillRect(ev.x-6,ev.y-13,12,2);c.restore();
  c.save();c.fillStyle='#6a8a80';c.beginPath();c.moveTo(ev.x-6,ev.y);c.lineTo(ev.x,ev.y-10);c.lineTo(ev.x+7,ev.y-2);c.closePath();c.fill();c.restore();if(hv)label(c,'Rün Parçası',ev.x,ev.y-30,'#9fe8c8',11);return}
 return _de.apply(this,arguments)}}
/* ---- KASABA HAYATI: halk, muhafızlar, hayvanlar ---- */
{const _de=drawEvent;drawEvent=function(c,ev,hv){
 if(ev.k==='folk'){drawShadow(c,ev.x,ev.y,10);drawChar(c,ev.ch,'walk',ev.dir,ev.mv?1+Math.floor(G.t*9+ev.hx)%8:0,ev.x,ev.y,1);if(hv)label(c,ev.n,ev.x,ev.y-70,ev.guard?'#9ab8ff':'#e8e0c8',10);return}
 if(ev.k==='animal'){const im=img('assets/w/anim/'+ev.a+'.png');if(!im)return;const fw=im.width/4,fh=im.height/4,row=[0,1,2,3][ev.dir],fr=ev.mv?Math.floor(G.t*6+ev.hx)%4:0,s=ANIMK[ev.a]||.5;drawShadow(c,ev.x,ev.y,ev.a==='chicken'?6:14);
  c.save();c.imageSmoothingEnabled=false;c.drawImage(im,fr*fw,row*fh,fw,fh,Math.round(ev.x-fw*s/2),Math.round(ev.y-fh*s*.9),fw*s,fh*s);c.restore();return}
 if(ev.k==='carv'){if(G.car)drawCaravan(c,G.car);return}
 return _de.apply(this,arguments)}}
/* ---- BİNEKLER: çeşit + bin/in animasyonu ---- */
{const _dm=drawPlayerMap;drawPlayerMap=function(c,p){const A=G.rideAnim;if(!A||!p.mount)return _dm.apply(this,arguments);const v=MOUNTV[p.mount];if(!v)return _dm.apply(this,arguments);
 A.t=Math.min(A.dur,A.t+1/60);let k=A.t/A.dur;if(!A.up)k=1-k;const face=G.mFace||1;drawShadow(c,p.x,p.y,20);mountFrame(c,v,p.x,p.y,face,false,G.t);
 const sy=p.y-v.back*v.sc,ex=p.x-face*7,ey=sy+21,sx0=p.x+face*30,sy0=p.y+6,x=sx0+(ex-sx0)*k,y=sy0+(ey-sy0)*k-Math.sin(Math.PI*k)*28;
 drawChar(c,p.ch,'walk',face<0?1:3,k>0&&k<1?2:0,x,y,1,{});return}}
/* ---- BÖLGE BOSSU VE SAHA BOSSLARI TEK SEFER, yerlerinde anıt ---- */
{const _de=drawEvent;drawEvent=function(c,ev,hv){if(ev.k!=='mon9')return _de.apply(this,arguments);drawShadow(c,ev.x,ev.y,ev.big?30:20);drawProp(c,ev.big?'td_monument':'td_st_knight',ev.x,ev.y,ev.big?1.5:1.6);
 if(hv)label(c,'✦ '+ev.n+' burada yenildi',ev.x,ev.y-(ev.big?140:96),'#f0dca8',11)}}
/* ---- BİNEK: inince binek yerinde kalıp kaybolur, hız hemen düşer ---- */
{const _dm=drawPlayerMap;drawPlayerMap=function(c,p){const A=G.rideAnim;if(A&&!A.up&&p.mount){const v=MOUNTV[p.mount];if(v){A.t=Math.min(A.dur,A.t+1/60);const k=A.t/A.dur;c.save();c.globalAlpha=1-k;mountFrame(c,v,A.x,A.y,A.face,false,G.t);c.restore()}G.rideAnim=null;try{return _dm.apply(this,arguments)}finally{G.rideAnim=A}}
 if(A&&A.up){p.dest=null}return _dm.apply(this,arguments)}}
/* ---- GEREKSİZ HARİTA SÜSLERİ: yarım variller, sandıklar, kütükler kalkar; mantarlar toplanabilir ---- */
{const _de=drawEvent;drawEvent=function(c,ev,hv){if(ev.k==='mush'){if(hv)glowXY(c,ev.x,ev.y-8,26,'rgba(255,230,160,.35)');drawProp(c,ev.mk,ev.x,ev.y,1);return}return _de.apply(this,arguments)}}
/* ---- BÖLGE BOSSU ANITI: kaidede taşa dönmüş boss heykeli, mangallar, sancaklar ---- */
{const _de=drawEvent;drawEvent=function(c,ev,hv){if(ev.k!=='mon9'||!ev.big)return _de.apply(this,arguments);const t=G.t,x=ev.x,y=ev.y,key=ev.key||(G.Z&&G.Z.boss);
 drawShadow(c,x,y,80);c.save();c.globalCompositeOperation='lighter';glowXY(c,x,y-110,150,'rgba(255,210,120,'+(.12+Math.sin(t*1.5)*.04)+')');c.restore();
 for(const dx of [-120,120])drawProp(c,'td_ban_r',x+dx,y-10,1.6);
 const pd=pedestal();c.save();c.imageSmoothingEnabled=false;c.drawImage(pd,Math.round(x-72),Math.round(y-78),144,78);c.restore();
 const d=key&&EN[key];let st=0;if(d){try{c.save();c.imageSmoothingEnabled=false;c.filter='brightness(0)';for(const [dx,dy] of [[2,0],[-2,0],[0,2],[0,-2]])drawMon(c,d,x+dx,y-68+dy,1.05,1,{t:0,filter:'brightness(0)'});c.filter='grayscale(1) sepia(.35) brightness(1.05) contrast(1.2)';drawMon(c,d,x,y-68,1.05,1,{t:0,filter:'grayscale(1) sepia(.35) brightness(1.05) contrast(1.2)'});c.restore();st=monH(d,1.05)}catch(e){c.restore()}}if(!st)drawProp(c,'td_monument',x,y-60,1.6);
 const bz=brazier();for(const dx of [-78,78]){c.save();c.imageSmoothingEnabled=false;c.drawImage(bz,x+dx-18,y-48,36,48);c.restore();drawFlame(c,x+dx,y-42,1.4,t+dx)}
 if(hv||Math.hypot(G.p.x-x,G.p.y-y)<300)label(c,'✦ '+ev.n+' · Zafer Anıtı',x,y-(st?st+90:180),'#f0dca8',12)}}
/* ---- girişler ---- */
{const _de=drawEvent;drawEvent=function(c,ev,hv){if(ev.k!=='dgent')return _de.apply(this,arguments);const th=(G.Z&&G.Z.theme)||'meadow',im=caveMouth(th),x=ev.x,y=ev.y,t=G.t;
 drawShadow(c,x,y,70);c.save();c.imageSmoothingEnabled=false;c.drawImage(im,Math.round(x-66),Math.round(y-90),132,90);c.restore();
 const cd=dgCdLeft(ev.id);if(!cd){for(const dx of [-48,48])drawFlame(c,x+dx,y-58,1,t+dx)}
 c.save();c.globalCompositeOperation='lighter';glowXY(c,x,y-30,hv?70:50,cd?'rgba(120,120,140,.15)':'rgba(255,140,60,.18)');c.restore();
 if(hv||Math.hypot(G.p.x-x,G.p.y-y)<420)label(c,'⛫ '+ev.name+' '+DGROMAN[ev.tier]+' · Sv '+ev.lv+(cd?' · mühürlü':''),x,y-104,cd?'#9a9080':'#ffb070',12)}}

/* ---- Düşman üstü göstergeler ----
   Can çubuğunun hemen üstünde bölge kutucukları: her bölgenin adı ve altında üç yara kutusu; yara arttıkça
   sarı → turuncu → pembe (kırık), son vurulan bölge bir an beyaz parlar. Onun üstünde zayıflık ▲ / direnç ▼,
   sonra ad, en üstte niyet. Yara yokken bölge satırı yer kaplamaz (foeLift). */
const REGS={head:'Bş',arm:'Kl',leg:'Bc',torso:'Gv'};
const WOUNDC=['#2a3256','#ffe24a','#ff9a3a','#ff4a8a'];
const BRKD={arm:'hasarı %30 düştü',leg:'sırası sona kaydı',head:'yalnız düz saldırabilir',torso:'%15 fazla hasar alır'};
const INTC={attack:'#ff4a8a',skill:'#b07aff',guard:'#8ac8ff',heal:'#7be07b',charge:'#ffb14a',summon:'#c8d2ff'};
const isHumanoidRegs=u=>{const r=regionsOf(u);return r.length===4&&['head','arm','leg','torso'].every(k=>r.includes(k))};
// bir bölgenin birimin sprite'ı üstündeki yeri
function regionXY(u,r){
 const x=unitX(u),y=unitY(u),h=unitH(u),w=u.side==='e'?cl(monW(u.d,u.sc)*.8,40,200):40,f=u.side==='e'?-1:1;
 if(r==='head')return[x+w*.18*f,y-h*.82];if(r==='arm')return[x+w*.3*f,y-h*.5];if(r==='leg')return[x,y-h*.14];return[x,y-h*.48];
}
// yara geri bildirimi: bölgede halka ve kıvılcım, "Kol ●●○" yazısı; kırılınca sarsıntı ve ne olduğunu söyleyen ikinci satır
// titreşimsiz yazı (txt rastgele kaydırır; bölge yazıları hizalı dursun)
function txtAt(x,y,s,col,size){G.texts.push({x,y,s:String(s),col:col||'#fff',size:size||16,t:0})}
function woundFx(u,r,brk){
 const n=Math.min(3,cnt(u,'wound',r)),[px,py]=regionXY(u,r),c=WOUNDC[n];(u.rfx||(u.rfx={}))[r]=G.t;
 ring(px,py,brk?38:22,c,brk?.55:.35);burst(px,py,c,brk?26:9,brk?220:100,.6,3);
 // yazılar hasar sayısıyla çakışmasın: sprite'ın yanında, art arda gelenler alt alta
 const lane=u._wt!=null&&G.t-u._wt<.7?(u._wl||0)+1:0;u._wt=G.t;u._wl=lane;
 const w=u.side==='e'?cl(monW(u.d,u.sc)*.8,40,200):40,tx=unitX(u)+(u.side==='e'?1:-1)*(w*.5+38),ty=unitY(u)-unitH(u)*.7+lane*(brk?40:22);
 if(brk){txtAt(tx,ty,(REGN[r]||r)+' kırıldı!','#ff4a8a',20);if(BRKD[r])txtAt(tx,ty+17,BRKD[r],'#ffc0d8',13);shake(7);try{sfx('hiss-big',.35)}catch(e){}}
 else txtAt(tx,ty,(REGN[r]||r)+' '+'●'.repeat(n)+'○'.repeat(3-n),c,15);
}
// bölge satırı görünürken ad, niyet ve durum simgeleri bu kadar yukarı kayar
const foeLift=u=>cnt(u,'wound')>0&&regionsOf(u).length?24:0;
function drawFoeMarks(c,u,x,by){
 const L=foeLift(u);
 if(u.intent&&!u.charging){const k=u.intent.kind,t=INTN[k]+(k==='skill'&&u.intent.spec&&u.intent.spec.n?': '+u.intent.spec.n:'');label(c,'▸ '+t,x,by-44-L,INTC[k]||'#c8d2ff',12)}
 if(u.row==='back')label(c,'arka sıra',x,u.y+20,'#8e98c4',10);
 // vurulan bölgenin sprite üstünde kısa parıltısı
 if(u.rfx)for(const r in u.rfx){const k=(G.t-u.rfx[r])/.7;if(k<0||k>1)continue;const[px,py]=regionXY(u,r);c.save();c.globalAlpha=(1-k)*.8;c.strokeStyle=WOUNDC[Math.min(3,cnt(u,'wound',r))];c.lineWidth=3;c.beginPath();c.arc(px,py,10+k*18,0,TAU);c.stroke();c.restore()}
 c.save();c.textBaseline='middle';
 // bölge kutucukları: ad + üç yara kutusu
 if(L){
  const rs=regionsOf(u),CW=40,G2=4,tot=rs.length*CW+(rs.length-1)*G2;let cx=Math.round(x-tot/2);const yy=by-L-2;
  c.font='bold 11px "Alegreya Sans",monospace';c.textAlign='center';
  for(const r of rs){const n=Math.min(3,cnt(u,'wound',r)),brk=n>=3,col=WOUNDC[n],fl=u.rfx&&u.rfx[r]!=null?Math.max(0,1-(G.t-u.rfx[r])/.6):0;
   c.fillStyle=brk?'rgba(70,10,34,.94)':'rgba(12,15,32,.92)';c.fillRect(cx,yy,CW,21);
   c.strokeStyle=fl>0?'#ffffff':n?col:'#3a4670';c.lineWidth=fl>0?2:1;c.strokeRect(cx+.5,yy+.5,CW-1,20);
   c.fillStyle=brk?'#ff4a8a':n?'#e8eeff':'#8e98c4';c.fillText(brk?'kırık':(REGN[r]||r),cx+CW/2,yy+7);
   for(let j=0;j<3;j++){c.fillStyle=j<n?col:'#232a4a';c.fillRect(cx+5+j*10.5,yy+14,9,4)}
   cx+=CW+G2}
 }
 // zayıflık ▲ ve direnç ▼
 const items=[];
 if(foeKnown(u)){for(const e of u.weak)items.push(['▲ '+EL[e].n,EL[e].c,'#ffe24a']);for(const e of u.res.concat(u.imm||[]))items.push(['▼ '+EL[e].n,EL[e].c,'#5a6080'])}
 if(items.length){
  c.font='bold 10px "Alegreya Sans",monospace';c.textAlign='left';
  const ws=items.map(it=>Math.ceil(c.measureText(it[0]).width)+10),total=ws.reduce((a,b)=>a+b+3,-3);
  let cx=Math.round(x-total/2);const yy=by-17-L;
  items.forEach((it,i)=>{const w=ws[i];c.fillStyle='rgba(15,19,38,.92)';c.fillRect(cx,yy,w,13);c.strokeStyle=it[2];c.lineWidth=1;c.strokeRect(cx+.5,yy+.5,w-1,12);c.fillStyle=it[1];c.fillText(it[0],cx+5,yy+7);cx+=w+3});
 }
 c.restore();
}
