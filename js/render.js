'use strict';
/* ================= Çizim ================= */
const cv=$('cv'),ctx=cv.getContext('2d');let scale=1;
function fit(){
 const de=document.documentElement,aw=Math.max(320,de.clientWidth-16),ah=Math.max(200,de.clientHeight-16);
 const w=Math.floor(Math.min(aw,ah*16/9,1920)),h=Math.floor(w*9/16),dpr=Math.min(window.devicePixelRatio||1,2),st=$('stage');
 st.style.width=w+'px';st.style.height=h+'px';cv.width=Math.floor(w*dpr);cv.height=Math.floor(h*dpr);scale=cv.width/VW;
}
const RAINBOW=t=>'hsl('+Math.floor(t*120%360)+',100%,62%)';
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
 for(const s of (G.shards||[]))if(s.x>x0&&s.x<x1&&s.y>y0&&s.y<y1)L.push({y:s.y,t:10,o:s});
 for(const v of (G.vistas||[]))if(v.x>x0&&v.x<x1&&v.y>y0&&v.y<y1)L.push({y:v.y,t:11,o:v});
 for(const s of (G.fspots||[]))if(s.px>x0&&s.px<x1&&s.py>y0&&s.py<y1)L.push({y:s.py-200,t:12,o:s});
 for(const n of (G.nodes||[]))if(n.x>x0&&n.x<x1&&n.y>y0&&n.y<y1)L.push({y:n.y,t:9,o:n});
 for(const z of (W.puz||[]))if(z.x>x0&&z.x<x1&&z.y>y0&&z.y<y1)L.push({y:z.y,t:8,o:z});
 for(const e of G.enemies)if(e.x>x0&&e.x<x1&&e.y>y0&&e.y<y1)L.push({y:e.y,t:4,o:e});
 L.push({y:p.y,t:5,o:p});
 L.sort((a,b)=>a.y-b.y);
 for(const it of L){const o=it.o;
  if(it.t===0){if(o.way||o.k==='runegate'){drawWaystone(c,o);continue}const r=WA.props[o.k];if(!r)continue;let al=null;
   const os=o.s||1;if(o.tree||o.box){const w=r[2]*os/2,top=o.y-r[3]*os*r[4];if(p.y<o.y-4&&p.y>top+10&&Math.abs(p.x-o.x)<w*.8)al=.45}
   drawProp(c,o.k,o.x,o.y,os,al)}
  else if(it.t===1)drawNpcMap(c,o);
  else if(it.t===2)drawPortal(c,o);
  else if(it.t===3){drawProp(c,'campfire',o.x,o.y+6,1);glowXY(c,o.x,o.y-14,40*fl,'rgba(255,200,90,.35)')}
  else if(it.t===6)drawChest(c,o,ov&&ov.o===o);
  else if(it.t===7)drawEvent(c,o,ov&&ov.o===o);
  else if(it.t===8)drawPuz(c,o,ov&&ov.o===o);
  else if(it.t===9)drawNode(c,o,ov&&ov.o===o);
  else if(it.t===10)drawShard(c,o);else if(it.t===11)drawVista(c,o);else if(it.t===12)drawFishSpot(c,o);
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
function drawWaystone(c,o){
 const x=Math.round(o.x),y=Math.round(o.y),p=.5+.5*Math.sin(G.t*2.8);
 drawShadow(c,x,y+2,35);
 glowXY(c,x,y-55,76,'rgba(80,190,255,'+(.16+p*.12)+')');
 c.save();c.imageSmoothingEnabled=false;
 // Ağır taş kaide
 c.fillStyle='#171c28';c.fillRect(x-29,y-14,58,12);
 c.fillStyle='#465260';c.fillRect(x-26,y-17,52,10);
 c.fillStyle='#7c8994';c.fillRect(x-22,y-19,44,3);
 c.fillStyle='#303d4b';c.fillRect(x-19,y-27,38,10);
 c.fillStyle='#788893';c.fillRect(x-17,y-29,34,3);
 // Dört rune ayağı ve üst kemer
 c.fillStyle='#202a37';c.fillRect(x-24,y-67,7,42);c.fillRect(x+17,y-67,7,42);
 c.fillStyle='#657784';c.fillRect(x-22,y-65,3,36);c.fillRect(x+19,y-65,3,36);
 c.fillStyle='#293746';c.fillRect(x-25,y-72,9,7);c.fillRect(x+16,y-72,9,7);
 c.fillStyle='#8a9aa3';c.fillRect(x-23,y-72,5,2);c.fillRect(x+18,y-72,5,2);
 c.fillStyle='#273544';c.fillRect(x-20,y-72,40,7);
 c.fillStyle='#748894';c.fillRect(x-18,y-74,36,3);
 // Ortadaki sivri rün taşı
 c.fillStyle='#182635';c.fillRect(x-10,y-75,20,49);
 c.fillStyle='#526777';c.fillRect(x-8,y-72,16,42);
 c.fillStyle='#9aaab0';c.fillRect(x-5,y-70,4,32);
 c.fillStyle='#354a5b';c.fillRect(x-3,y-78,6,6);
 c.fillStyle='#1a2938';c.fillRect(x-6,y-82,12,5);
 c.fillStyle='#8edfff';c.fillRect(x-2,y-67,4,27);
 c.fillStyle='#d5f7ff';c.fillRect(x-1,y-64,2,18);
 // Rün çizgileri ve taş çatlakları
 c.fillStyle='#6bdcff';c.fillRect(x-17,y-58,2,8);c.fillRect(x+15,y-58,2,8);
 c.fillRect(x-17,y-48,5,2);c.fillRect(x+12,y-48,5,2);
 c.fillStyle='#d3f7ff';c.fillRect(x-16,y-56,1,3);c.fillRect(x+15,y-56,1,3);
 c.fillStyle='#293642';c.fillRect(x-32,y-12,64,3);
 c.restore();
 c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.25+p*.22;
 c.fillStyle='#70dfff';c.fillRect(x-1,y-88,2,8);c.fillRect(x-19,y-61,2,7);c.fillRect(x+17,y-61,2,7);
 c.restore();
 label(c,'Işınlanma Taşı',x,y-96,'#bcecff',12);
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
function drawPuz(c,z,hv){const done=G.p.puz&&G.p.puz[z.id],T=PZT[z.type],t=G.t;
 drawShadow(c,z.x,z.y,20);if(!done)glowXY(c,z.x,z.y-30,hv?70:52,T.c+(hv?'88':'55'));
 drawProp(c,'pillar',z.x,z.y,1.15,done?.65:null);
 if(!done){c.save();c.globalAlpha=.75+Math.sin(t*3)*.25;c.fillStyle=T.c;c.font='bold 22px "Cinzel",serif';c.textAlign='center';c.shadowColor=T.c;c.shadowBlur=14;c.fillText('❖',z.x,z.y-78+Math.sin(t*2)*4);c.restore()}
 if(hv||(!done&&Math.hypot(G.p.x-z.x,G.p.y-z.y)<260)){c.save();c.font='bold 13px "Alegreya Sans",sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#000';const s=done?'Çözülmüş Mühür':'Kadim Mühür: '+T.n;c.strokeText(s,z.x,z.y-96);c.fillStyle=done?'#9a9080':T.c;c.fillText(s,z.x,z.y-96);c.restore()}}
function drawEvent(c,ev,hv){
 if(ev.k==='shrine'){const col=ev.S[3];glowXY(c,ev.x,ev.y-30,hv?80:60,col+'66');drawProp(c,'menhir',ev.x,ev.y,1.2);c.save();c.globalCompositeOperation='lighter';c.fillStyle=col;for(let i=0;i<4;i++){const k=(G.t*.6+i/4)%1;c.globalAlpha=1-k;c.fillRect(ev.x-8+i*5,ev.y-20-k*50,2,2)}c.restore();label(c,ev.S[0],ev.x,ev.y-70,col,11)}
 else{drawShadow(c,ev.x,ev.y,13);drawProp(c,'crate',ev.x+22,ev.y+4,1);drawProp(c,'barrel',ev.x-24,ev.y+2,1);if(ev.ch)drawChar(c,ev.ch,'walk',2,0,ev.x,ev.y,1);label(c,'Gezgin Tüccar',ev.x,ev.y-58,'#6cd06c',11)}
}
function drawChest(c,ch,hv){
 const r=ch.rar||0,cols=['#b69b70','#ffd27a','#7fd8ff','#c58cff'];
 drawShadow(c,ch.x,ch.y,12);
 if(r>0||hv)glowXY(c,ch.x,ch.y-10,32+r*9,cols[r]+(hv?'bb':r>=2?'77':'44'));
 drawProp(c,r>=1?'chest2':'chest',ch.x,ch.y,1);
 if(r>=2){c.save();c.globalAlpha=.75+Math.sin(G.t*3+r)*.2;c.fillStyle=cols[r];c.font='bold 12px Cinzel,serif';c.textAlign='center';c.shadowColor=cols[r];c.shadowBlur=8;c.fillText(r===3?'✦':'◆',ch.x,ch.y-31);c.restore()}
}
function drawEnemyMap(c,e,show){
 const s=e.boss?1.25:1;drawShadow(c,e.x,e.y,e.boss?30:14);
 if(e.elite)glowXY(c,e.x,e.y-24,44,'rgba(255,200,60,.28)');if(e.d.rare)glowXY(c,e.x,e.y-24,52,'rgba(190,90,255,.3)');if(e.boss)glowXY(c,e.x,e.y-40,90,'rgba(255,60,30,.22)');if(e.d.fb)glowXY(c,e.x,e.y-34,78,'rgba(255,120,30,'+(.22+Math.sin(G.t*3)*.08)+')');
 drawMon(c,e.d,e.x,e.y,s,e.face,{t:e.t,mv:e.mv,glow:e.d.fb?'#ff8a30':e.elite?'#ffcf4a':e.d.rare?'#c070ff':null});
 if(e.elite||e.boss||e.d.rare||e.d.fb||e.inv||show){const h=monH(e.d,s)+12,p=G.p,lc=lvlCol(e.lvl);label(c,(e.inv?'⚔ İstilacı ':e.night?'☾ ':'')+(e.d.fb?'☠ ':e.d.rare?'★ ':e.aff?affName(e.aff)+' ':e.elite?'Elit ':'')+e.d.n+' · Sv '+e.lvl,e.x,e.y-h,e.boss?'#ff8a6a':e.d.fb?'#ffa040':e.d.rare?'#d8a0ff':e.elite?'#ffd34d':lc,11)}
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
 for(const ch of G.chests)if(!p.opened.includes(ch.id)&&chSeen(ch))dot(ch.x,ch.y,['#b69b70','#ffd27a','#7fd8ff','#c58cff'][ch.rar||0],(ch.rar||0)>=2?3:2.2,1);
 for(const e of G.enemies){if(e.boss){dot(e.x,e.y,'#ff2020',5)}else if(e.d.fb){dot(e.x,e.y,'#ff8a30',4.2)}else if(e.d.rare){const pu=4+Math.sin(G.t*6)*1.5;dot(e.x,e.y,'#d8a0ff',pu)}else dot(e.x,e.y,e.elite?'#ffa030':'#e05050',2)}
 for(const n of G.npcs)dot(n.x,n.y,'#ffe38a',2.2);
 for(const z of (W.puz||[]))if(!(p.puz&&p.puz[z.id]))dot(z.x,z.y,PZT[z.type].c,3.5,1);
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
   const ks=Object.keys(u.st),top=y-unitH(u)-(u.side==='e'?30:18);ks.forEach((s,i)=>{const sx=x-(ks.length-1)*11+i*22;c.fillStyle=ST[s].c;c.beginPath();c.arc(sx,top,9,0,TAU);c.fill();c.strokeStyle='#000';c.lineWidth=1.5;c.stroke();label(c,ST[s].n.slice(0,2),sx,top+4,'#111',9,'bold ')});
   const tags=[];
   if(u.wrMark>0&&u.wrMarkT>0)tags.push(['İŞ'+u.wrMark,'#e7b45e']);
   if(u.wrExposeT>0)tags.push(['AÇIK','#ff8c72']);
   if(u.wrRune&&u.wrRuneT>0)tags.push(['RÜN',EL[u.wrRune.el]?EL[u.wrRune.el].c:'#8edfff']);
   if(u.wrTrapT>0)tags.push(['TUZAK','#a7d37d']);
   if(u.wrStanceT>0)tags.push([u.wrStance==='guard'?'SİPER':u.wrStance==='blood'?'KAN':'AKIŞ','#c8c0f0']);
   if(u.wrGuardCharges>0)tags.push(['KALKAN','#9bdcff']);
   if(u.wrDuelT>0)tags.push(['DÜELLO','#f2c27b']);
   tags.slice(0,4).forEach((q,i)=>{const tx=x+(i-(Math.min(4,tags.length)-1)/2)*36,ty=top-17;c.fillStyle='rgba(9,14,22,.88)';c.fillRect(tx-16,ty-8,32,15);c.strokeStyle=q[1];c.lineWidth=1;c.strokeRect(tx-16,ty-8,32,15);label(c,q[0],tx,ty+3,q[1],8,'bold ')});

   if(u.side==='e'){const w=cl(monW(u.d,u.sc)*.8,90,200),by=y-unitH(u)-14,bx=x-w/2;c.fillStyle='rgba(0,0,0,.7)';c.fillRect(bx-2,by-2,w+4,10);const f=u.hp/u.maxHp;c.fillStyle=u.boss?'#e0502a':u.elite?'#d8a830':'#c8453d';c.fillRect(bx,by,w*f,6);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(bx,by,w*f,2);
    if(u.shd>0){c.fillStyle='rgba(138,200,255,.9)';c.fillRect(bx,by+7,w*u.shd/u.shdMax,4);c.save();c.globalAlpha=.18+Math.sin(G.t*4)*.05;c.strokeStyle='#8ac8ff';c.lineWidth=3;c.beginPath();c.ellipse(x,y-unitH(u)*.45,Math.max(40,w*.5),unitH(u)*.55,0,0,TAU);c.stroke();c.fillStyle='#8ac8ff';c.globalAlpha=.07;c.fill();c.restore()}
    if(u.charging){c.save();c.globalAlpha=.5+Math.sin(G.t*10)*.3;c.strokeStyle='#ff5a4a';c.lineWidth=4;c.beginPath();c.ellipse(x,y-4,w*.55,16,0,0,TAU);c.stroke();c.restore();label(c,'⚠ GÜÇ TOPLUYOR',x,by-22,'#ff5a4a',13,'bold ')}
    label(c,(u.mech&&u.mech.length?mechTag(u)+' ':'')+u.name+'  Sv '+u.lvl,x,by-6,u.enr?'#ff7a5a':lvlCol(u.lvl),13);
    const kb=G.p.bes[u.type];if((kb&&(kb.k>=1||kb.sc))||u.scanned)u.weak.forEach((w2,i)=>{c.fillStyle=EL[w2].c;c.beginPath();c.arc(bx+7+i*16,by+16,6,0,TAU);c.fill();c.strokeStyle='#000';c.lineWidth=1;c.stroke()})}
  }
  if(bt.active===u&&u.alive){const b=Math.sin(G.t*6)*4,top=y-unitH(u)-(u.side==='e'?64:46);c.fillStyle='#ffe38a';c.beginPath();c.moveTo(x-10,top-b);c.lineTo(x+10,top-b);c.lineTo(x,top+13-b);c.fill()}
  if(bt.targeting&&validTarget(u)){const hv=bt.hover===u;c.strokeStyle=hv?'#fff':'rgba(255,227,138,.85)';c.lineWidth=hv?4:2.5;c.setLineDash(hv?[]:[9,6]);c.beginPath();c.ellipse(x,y+3,(u.side==='e'?Math.max(40,monW(u.d,u.sc)*.45):44),16,0,0,TAU);c.stroke();c.setLineDash([])}
 }
 // efektler
 for(const f of bt.fx){const k=f.t/f.dur;
  if(f.k==='seq'){const n=FXS[f.fam]?FXS[f.fam].length:1;c.save();if(f.add)c.globalCompositeOperation='lighter';if(f.flip){c.translate(f.x,0);c.scale(-1,1);drawFxFrame(c,f.fam,k*n,0,f.y,f.s,1)}else drawFxFrame(c,f.fam,k*n,f.x,f.y,f.s,1);c.restore()}
  else if(f.k==='proj'){const x=lerp(f.x,f.tx,k),y=lerp(f.y,f.ty,k)-Math.sin(k*Math.PI)*f.arc,ang=Math.atan2(f.ty-f.y,f.tx-f.x)+Math.PI/2;const seq=FXS[f.fam];c.save();c.globalCompositeOperation=f.kind==='arrow'||f.kind==='spear'||f.kind==='dagger'?'source-over':'lighter';drawFxFrame(c,f.fam,seq?(k*seq.length*2)%seq.length:0,x,y,1.6,1,ang);c.restore();if(f.kind!=='arrow')G.parts.push({x,y,vx:0,vy:0,life:.25,max:.25,col:EL[f.kind]?EL[f.kind].c:'#fff',sz:4,ng:1})}
  else if(f.k==='el')drawElFx(c,f,k);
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
function drawTransFx(c){
 const T=G.transFx;if(!T||!T.snap)return;const k=T.t/T.dur;if(k>=1){G.transFx=null;return}
 c.save();c.setTransform(1,0,0,1,0,0);
 const w=cv.width,h=cv.height,n=6;
 // parçalanan cam efekti
 for(let i=0;i<n;i++)for(let j=0;j<4;j++){const sw=w/n,shh=h/4,cx=i*sw+sw/2,cy=j*shh+shh/2,dx=(cx-w/2)*k*1.2,dy=(cy-h/2)*k*1.2+k*k*h*.4,rot=(i-n/2+j)*k*.4;
  c.save();c.globalAlpha=1-k;c.translate(cx+dx,cy+dy);c.rotate(rot);c.scale(1-k*.3,1-k*.3);c.drawImage(T.snap,i*sw,j*shh,sw,shh,-sw/2,-shh/2,sw,shh);c.restore()}
 c.fillStyle='rgba(255,255,255,'+Math.max(0,.8-k*1.6)+')';c.fillRect(0,0,w,h);
 c.restore();
}
function draw(){
 const c=ctx,p=G.p;c.setTransform(scale,0,0,scale,0,0);c.textAlign='left';
 if(G.scene==='title'||G.scene==='boot'||!p||!G.W){drawTitleBg(c);return}
 if((G.scene==='battle'||G.scene==='battleIntro')&&G.bt&&G.scene==='battle'){drawBattle(c)}
 else drawMapScene(c);
 if(G.transFx){if(G.scene==='battle'){c.save();c.fillStyle='rgba(0,0,0,'+Math.max(0,1-G.transFx.t*2)+')';c.fillRect(0,0,VW,VH);c.restore()}drawTransFx(c)}
}
let TITLEBG=null;
function drawTitleBg(c){
 const ok=['assets/w/terrain.png','assets/w/props.png'].every(u=>img(u)&&img(u).complete&&img(u).naturalWidth);
 if(!TITLEBG&&ok){const b=mk(VW,VH),g=b.getContext('2d');const T=THM.forest,R=mulb(5);paintTerrain(g,T,0,0,VW,VH,2,77);
  const L=[];for(let i=0;i<34;i++)L.push([T.trees[Math.floor(R()*T.trees.length)],R()*VW,R()*(VH+200)]);L.sort((a,b)=>a[2]-b[2]);for(const t of L)drawProp(g,t[0],t[1],t[2],2);
  g.fillStyle='rgba(10,6,4,.6)';g.fillRect(0,0,VW,VH);TITLEBG=b}
 if(TITLEBG){c.drawImage(TITLEBG,0,0);const g=c.createRadialGradient(VW/2,VH*.35,50,VW/2,VH*.4,VW*.7);g.addColorStop(0,'rgba(60,40,20,.2)');g.addColorStop(1,'rgba(0,0,0,.7)');c.fillStyle=g;c.fillRect(0,0,VW,VH)}
 else{c.fillStyle='#0a0705';c.fillRect(0,0,VW,VH)}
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
