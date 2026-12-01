/* ==== Eldoria 4.5: meslek animasyonları, görünür binekler, balıkçılık görseli, zengin damarlar, altın patlaması ==== */

/* ---------- yardımcılar ---------- */
function drawIcoAt(c,key,x,y,sz,alpha){let r=WI[key],src='assets/w/icons.png',pix=true;if(!r){r=MAN.icons[key];src='assets/icons.png';pix=false}if(!r)return;const I=img(src);if(!I||!I.complete||!I.naturalWidth)return;
 const s=Math.min(sz/r[2],sz/r[3]);c.save();if(alpha!=null)c.globalAlpha*=alpha;c.imageSmoothingEnabled=!pix;c.drawImage(I,r[0],r[1],r[2],r[3],x-r[2]*s/2,y-r[3]*s/2,r[2]*s,r[3]*s);c.restore()}
const WEAPON_RX=/^(w_|m_|b_|sp_|sh_)/;
function bareChar(ch){if(!ch||!ch.L)return ch;if(ch._bare)return ch._bare;const L=Object.assign({},ch.L,{vis:(ch.L.vis||[]).filter(v=>v&&!WEAPON_RX.test(v))});return ch._bare=charSprite(L)}
function pt(x,y,vx,vy,life,col,sz,ng){G.parts.push({x,y,vx,vy,life,max:life,col,sz:sz||3,ng:ng?1:0})}
G.fly=G.fly||[];

/* ---------- altın patlaması (DOM) ---------- */
function goldBurst(g){const ui=$('ui');if(!ui)return;const d=document.createElement('div');d.className='goldfly';d.innerHTML='<b>+'+fmtN(g)+'</b><span>altın</span>';
 for(let i=0;i<14;i++){const c=document.createElement('i');const a=Math.random()*Math.PI*2,r=3+Math.random()*6;c.style.setProperty('--dx',(Math.cos(a)*r).toFixed(2)+'em');c.style.setProperty('--dy',(Math.sin(a)*r-3).toFixed(2)+'em');c.style.animationDelay=(Math.random()*.12).toFixed(2)+'s';d.appendChild(c)}
 ui.appendChild(d);setTimeout(()=>d.remove(),1600)}

/* ---------- MESLEK ANİMASYONLARI ---------- */
const GATHER_ST={
 ore:{tool:'pick',swing:.62,hits:3,lab:'Kazılıyor',snd:['mace','club'],fx:'ore'},
 wood:{tool:'axe',swing:.66,hits:3,lab:'Kesiliyor',snd:['axe','club'],fx:'wood'},
 herb:{tool:'sickle',swing:.5,hits:3,lab:'Toplanıyor',snd:['entangle','magic-faeriefire'],fx:'herb'}};
nodeStart=function(n){if(n.cd>0){toast(NODEK[n.k].n+' tükendi, biraz bekle');return}const S=GATHER_ST[n.k],p=G.p;
 const P=profGet(n.k),sw=S.swing*Math.max(.7,1-P.lv*.006);
 G.gather={n,t:0,dur:sw*S.hits,sw,hit:0,S};p.face=n.x<p.x?1:3;G.gFace=p.face;p.mv=false;p.dest=null};
nodeTickAll=function(dt){for(const n of (G.nodes||[])){if(n.cd>0)n.cd-=dt;if(n.shk>0)n.shk-=dt}
 const g=G.gather;if(!g)return;const p=G.p;if(p.mv||Math.hypot(p.x-g.n.x,p.y-g.n.y)>90){G.gather=null;return}
 g.t+=dt;const ph=(g.t%g.sw)/g.sw,idx=Math.floor(g.t/g.sw);
 if(ph>=IMPACT[g.S.tool]&&g.hit<=idx&&idx<g.S.hits){g.hit=idx+1;gatherImpact(g)}
 if(g.t>=g.dur){G.gather=null;gatherFinish(g.n)}};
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
nodeYield=gatherFinish;
// zengin damar: bölgeye girince bazı kaynaklar parlar
{const _sn=spawnNodes;spawnNodes=function(){_sn.apply(this,arguments);for(const n of (G.nodes||[]))if(Math.random()<.12)n.rich=true}}
drawNode=function(c,n,hv){const K=NODEK[n.k],dn=n.cd>0,sh=n.shk>0?Math.sin(n.shk*90)*n.shk*14:0;
 drawShadow(c,n.x,n.y,16);
 if(n.rich&&!dn){c.save();c.globalCompositeOperation='lighter';glowXY(c,n.x,n.y-20,58+Math.sin(G.t*3)*6,'rgba(120,220,255,.28)');c.restore()}
 c.save();c.translate(sh,0);drawProp(c,K.prop,n.x,n.y,n.k==='wood'?1.1:1,dn?.45:null);c.restore();
 if(n.rich&&!dn){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const a=G.t*2+i*1.57,r=20+Math.sin(G.t*3+i)*4;c.fillStyle='rgba(170,240,255,.9)';c.fillRect(n.x+Math.cos(a)*r-1.5,n.y-28+Math.sin(a)*r*.5-1.5,3,3)}c.restore()}
 if(!dn&&!(G.gather&&G.gather.n===n)){c.save();c.font='bold 18px "Cinzel",serif';c.textAlign='center';c.shadowColor=K.c;c.shadowBlur=10;c.fillStyle=n.rich?'#aef4ff':K.c;c.globalAlpha=.85;c.fillText(K.ic,n.x,n.y-(n.k==='herb'?34:58)+Math.sin(G.t*2+n.x)*3);c.restore()}
 if(hv){c.save();c.font='bold 12px "Alegreya Sans",sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#000';const s=(n.rich?'✦ Zengin ':'')+K.n+' · '+K.mats[n.tier-1]+(dn?' (tükendi)':'');c.strokeText(s,n.x,n.y-50-(n.k==='wood'?14:0));c.fillStyle=dn?'#9a9080':n.rich?'#aef4ff':K.c;c.fillText(s,n.x,n.y-50-(n.k==='wood'?14:0));c.restore()}};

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
function drawGatherPlayer(c,p){const g=G.gather,dir=G.gFace||3,R=dir===3?1:-1,ph=(g.t%g.sw)/g.sw;
 const ch=bareChar(p.ch);drawShadow(c,p.x,p.y,13);
 const sw=swingAt(g.S.tool,ph),h=HAND[sw.f],hx=p.x-32+(R>0?h[0]:64-h[0]),hy=p.y-62+h[1];
 // açı: sağa bakışta doğrudan, sola bakışta yatay aynalama
 const a=sw.ang*Math.PI/180,ang=R>0?a:Math.PI-a;
 const behind=false;
 if(behind)drawTool(c,g.S.tool,hx,hy,ang-Math.PI/2,R<0);
 drawChar(c,ch,'slash',dir,sw.f,p.x,p.y,1);
 if(!behind)drawTool(c,g.S.tool,hx,hy,ang-Math.PI/2,R<0);
 // hareket izi: vuruş anında aletin hayalet kopyaları
 const imp=IMPACT[g.S.tool];if(ph>imp-.1&&ph<imp+.03)for(let i=1;i<=3;i++){const q=swingAt(g.S.tool,Math.max(0,ph-.022*i)),qa=q.ang*Math.PI/180;c.save();c.globalAlpha=.32-i*.08;drawTool(c,g.S.tool,hx,hy,(R>0?qa:Math.PI-qa)-Math.PI/2,R<0);c.restore()}
 // döküm çubuğu
 const k=Math.min(1,g.t/g.dur),K=NODEK[g.n.k],w=64,x=p.x-w/2,y=p.y+12;c.save();c.fillStyle='rgba(8,6,4,.85)';c.fillRect(x-2,y-2,w+4,10);c.strokeStyle='#c9a24b';c.lineWidth=1;c.strokeRect(x-2.5,y-2.5,w+5,11);
 const gr=c.createLinearGradient(0,y,0,y+6);gr.addColorStop(0,'#fff4c0');gr.addColorStop(.4,K.c);gr.addColorStop(1,'#3a2a10');c.fillStyle=gr;c.fillRect(x,y,w*k,6);
 c.fillStyle='rgba(255,255,255,.7)';c.fillRect(x+w*k-1,y-1,2,8);
 c.font='bold 10px "Alegreya Sans",sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#000';const lb=g.S.lab+'…';c.strokeText(lb,p.x,y+20);c.fillStyle='#f3e4bd';c.fillText(lb,p.x,y+20);c.restore()}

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

/* ---------- GÖRÜNÜR BİNEKLER ---------- */
// id korunur (kayıt uyumu), isim/görünüş yeni
const MOUNTV={
 pony:{b:'deer',nat:'l',n:'Orman Geyiği',sc:1.05,back:31,f:null,ride:0},
 horse:{b:'deer',nat:'l',n:'Zırhlı Savaş Geyiği',sc:1.15,back:31,f:'sepia(.35) hue-rotate(-18deg) saturate(1.5) brightness(.72)',armor:'#8a2a22',ride:0},
 wolf:{b:'wolf',n:'Gölge Kurt',sc:1.35,back:21,f:'brightness(.42) saturate(.5) sepia(.3) hue-rotate(210deg) saturate(2.2)',aura:'#a070ff'},
 griffon:{b:'rimehound',n:'Göksel Altın Kurt',sc:1.4,back:21,f:'sepia(1) saturate(3.2) hue-rotate(-8deg) brightness(1.15)',wings:true,aura:'#ffe08a',fly:true}};
for(const m of MOUNTS){const v=MOUNTV[m[0]];if(v)m[1]=v.n}
G.mFace=3;
function mountFrame(c,v,x,y,face,mv,t,alpha){const B=WA.beasts[v.b];if(!B)return false;const st=beastStrip(v.b,B.lr,v.f);if(!st)return false;
 const fi=mv?Math.floor(t*11)%B.n:0,w=B.fw*v.sc,h=B.fh*v.sc,flip=((v.nat||B.nat)==='l')!==(face<0);
 c.save();if(alpha!=null)c.globalAlpha*=alpha;c.imageSmoothingEnabled=false;c.translate(Math.round(x),Math.round(y-B.foot*v.sc));if(flip)c.scale(-1,1);c.drawImage(st,fi*B.fw,0,B.fw,B.fh,-w/2,0,w,h);c.restore();return true}
function drawWings(c,x,y,face,t,mv,front){const fl=Math.sin(t*(mv?14:5))*.5+.3;c.save();c.translate(x,y);c.scale(face<0?-1:1,1);
 c.globalAlpha=front?.95:.7;const g=c.createLinearGradient(0,0,-30,-30);g.addColorStop(0,'#fff6c8');g.addColorStop(1,'#e0a030');c.fillStyle=g;c.strokeStyle='#8a5a10';c.lineWidth=1;
 c.rotate(-fl*(front?1:.8));c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-10,-26,-34,-30);c.lineTo(-28,-22);c.lineTo(-32,-18);c.lineTo(-24,-12);c.lineTo(-26,-7);c.quadraticCurveTo(-12,-4,0,0);c.fill();c.stroke();c.restore()}
function drawMountedPlayer(c,p){const v=MOUNTV[p.mount];if(!v)return false;const B=WA.beasts[v.b];if(!B||!beastStrip(v.b,B.lr,v.f))return false;
 const dx=p.x-(G._mpx==null?p.x:G._mpx);G._mpx=p.x;if(dx>.15)G.mFace=1;else if(dx<-.15)G.mFace=-1;else if(!p.mv){if(p.face===1)G.mFace=-1;else if(p.face===3)G.mFace=1}const face=G.mFace,t=G.t,mv=p.mv;
 const hov=v.fly?6+Math.sin(t*3)*3:0,gal=mv&&!v.fly?Math.abs(Math.sin(t*11*Math.PI/3))*2:0,y=p.y-hov-gal;
 drawShadow(c,p.x,p.y,v.fly?16:20);
 if(v.aura){c.save();c.globalCompositeOperation='lighter';glowXY(c,p.x,p.y-14,34+Math.sin(t*3)*3,v.aura+'33');c.restore()}
 const wx=p.x-face*2,wy=y-v.back*v.sc+2;
 if(v.wings)drawWings(c,wx,wy,face,t,mv,false);
 mountFrame(c,v,p.x,y,face,mv,t);
 // eyer
 const sx=p.x-face*4,sy=y-v.back*v.sc;c.save();c.fillStyle=v.armor||'#5a2e14';c.fillRect(sx-9,sy-1,18,6);c.fillStyle='#c9a24b';c.fillRect(sx-9,sy-1,18,1.5);c.fillStyle='#2a1608';c.fillRect(sx-1,sy+5,2,7);c.restore();
 // binici: tam boy çizilir, kalça eyerde; bacaklar bineğin yanından sarkar
 const dir=face<0?1:3,fy=sy+21,r=maxRarity(p),ac=auraCol(r,G.t),bob=mv?Math.abs(Math.sin(t*11*Math.PI/3))*1.5:0;
 const rx=Math.round(sx-face*3),ry=Math.round(fy-bob),cut=Math.round(sy+4-bob);
 // binici ayrı tuvale çizilir; eyerin altında yalnız bacak sütunu silinir (kalkan/silah kalır), yerine bükük bacak çizilir
 const oc=G._rideC||(G._rideC=mk(128,128)),ox=oc.getContext('2d');ox.clearRect(0,0,128,128);ox.imageSmoothingEnabled=false;drawChar(ox,p.ch,'walk',dir,0,64,112,1,{});
 const cy=cut-(ry-112);let pants='#3a3040',boot='#24181a';try{const d=ox.getImageData(64-1,cy+5,3,1).data;if(d[3]>200)pants='rgb('+d[0]+','+d[1]+','+d[2]+')';const d2=ox.getImageData(64-1,109,3,1).data;if(d2[3]>200)boot='rgb('+d2[0]+','+d2[1]+','+d2[2]+')'}catch(e){}
 ox.clearRect(64-7,cy,14,128-cy);
 c.drawImage(oc,rx-64,ry-112);
 // bacak: kalçadan öne doğru uyluk, aşağı baldır, çizme (koyu kontur ile)
 const fx=face<0?-1:1,hx=rx,hy=cut;c.save();
 const tx=fx<0?hx-6:hx-1;c.fillStyle='rgba(10,8,12,.85)';c.fillRect(tx-1,hy-1,9,5);c.fillRect(hx+fx*4-3,hy+2,6,8);c.fillRect(hx+fx*4-3+(fx<0?-2:0),hy+8,8,4);
 c.fillStyle=pants;c.fillRect(tx,hy,7,3);c.fillRect(hx+fx*4-2,hy+2,4,7);
 c.fillStyle=boot;c.fillRect(hx+fx*4-2+(fx<0?-2:0),hy+8,6,3);c.fillStyle='rgba(255,255,255,.22)';c.fillRect(tx,hy,7,1);c.restore();

 if(v.wings)drawWings(c,wx+face*3,wy+1,face,t+.15,mv,true);
 if(mv){G._dust=(G._dust||0)-1/60;if(G._dust<=0){G._dust=.06;if(v.fly)G.parts.push({x:p.x-face*18+rnd(-4,4),y:y-18+rnd(-4,4),vx:-face*rnd(20,50),vy:rnd(-10,10),life:.7,max:.7,col:pick(['#fff2b0','#ffd060','#ffffff']),sz:2,ng:1});
  else G.parts.push({x:p.x-face*14+rnd(-6,6),y:p.y-2,vx:-face*rnd(20,50),vy:rnd(-30,-10),life:.45,max:.45,col:pick(['rgba(190,160,110,.8)','rgba(150,125,90,.7)']),sz:4,ng:1})}}
 if(v.aura&&Math.random()<.12)G.parts.push({x:p.x+rnd(-20,20),y:p.y-rnd(0,30),vx:0,vy:-rnd(15,35),life:.9,max:.9,col:v.aura,sz:2,ng:1});
 if(p.safeT>0){c.globalAlpha=.3+Math.sin(G.t*12)*.2;c.strokeStyle='#fff';c.beginPath();c.ellipse(p.x,p.y,24,9,0,0,TAU);c.stroke();c.globalAlpha=1}
 return true}
{const _dp=drawPlayerMap;drawPlayerMap=function(c,p){
 if(G.gather&&G.scene==='play'){drawGatherPlayer(c,p);return}
 if(G.fish&&G.fish.sp){drawFishPlayer(c,p);return}
 if(p.mount&&!p.noRide&&drawMountedPlayer(c,p))return;
 return _dp.apply(this,arguments)}}
{const _df=drawFx;drawFx=function(c){_df.apply(this,arguments);drawFly(c,1/60)}}
// binek önizleme (dükkân)
function paintMountPrev(){document.querySelectorAll('canvas.mprev:not([data-p])').forEach(cn=>{const v=MOUNTV[cn.dataset.m];if(!v)return;const B=WA.beasts[v.b];if(!B||!beastStrip(v.b,B.lr,v.f))return;cn.dataset.p=1;const c=cn.getContext('2d');c.clearRect(0,0,cn.width,cn.height);const sv=Object.assign({},v,{sc:v.sc*1.0});
  if(v.wings)drawWings(c,cn.width/2-2,cn.height-6-v.back*v.sc+2,1,.4,false,false);mountFrame(c,sv,cn.width/2,cn.height-6,1,false,0);if(v.wings)drawWings(c,cn.width/2+1,cn.height-6-v.back*v.sc+3,1,.55,false,true)})}
mountHTML=function(){const p=G.p;return '<p class="mt">Binek haritada yürüme hızını artırır ve artık karakterinle birlikte görünür (savaşta ve toplama sırasında iner).</p><div class="mgrid">'+MOUNTS.map(m=>{const own=(p.mounts||[]).includes(m[0]),act=p.mount===m[0];
  return '<div class="mcard'+(act?' on':'')+(own?' own':'')+'"><canvas class="mprev" data-m="'+m[0]+'" width="96" height="72"></canvas><div class="mi"><b style="color:'+m[5]+'">'+m[1]+'</b><small>+%'+Math.round(m[4]*100)+' hız · Sv '+m[2]+'</small></div>'+
  (own?'<button class="btn sm'+(act?' gold':'')+'" data-act="mount:'+m[0]+'">'+(act?'İn':'Bin')+'</button>':'<button class="btn sm" data-act="mountbuy:'+m[0]+'"'+(p.lvl<m[2]||p.gold<m[3]?' disabled':'')+'>'+fmtN(m[3])+' altın</button>')+'</div>'}).join('')+'</div>'};
setInterval(()=>{try{paintMountPrev()}catch(e){}},300);


/* ---------- BALIKÇILIK MİNİ OYUNU v2: yumuşak hareket, okunabilir çalımlar, zorluk ---------- */
const FRAR=['Sıradan','Kaliteli','Nadir','Destansı','Efsanevi'],FCOL=['#e8e0d0','#7be07b','#6aaaff','#c07cff','#ffae3a'];
fishStart=function(sp){if(sp.cd>0){toast('Burada balık kalmadı, biraz bekle');return}
 const f=fishRoll(),rar=f[1],P=profGet('fish'),lv=P.lv;
 G.fish={sp,f,rar,pos:.5,vel:0,dir:Math.random()<.5?1:-1,spd:.42+rar*.15,boost:1,act:null,actT:rnd(.8,1.6),
  zone:Math.min(.26,Math.max(.075,.22-rar*.032+lv*.0018)),zc:.5,zt:.3+Math.random()*.4,ztT:rnd(1.5,2.5),
  prog:0,need:3+rar,miss:0,maxMiss:rar>=3?2:3,t:0,tmax:15-rar*1.6+lv*.04,intro:.9,cool:0,flash:null,tug:0};
 G.p.face=sp.px<G.p.x?1:3;openPanel('pFish');fishRender();G.fish._last=performance.now();requestAnimationFrame(fishLoop)};
fishRender=function(){const F=G.fish,B=$('fishBody');if(!F||!B)return;
 B.innerHTML='<div class="fhead"><b style="color:'+(F.intro>0?'#e8e0d0':FCOL[F.rar])+'" id="fname">'+(F.intro>0?'Bir şey oltaya vurdu!':'??? · '+FRAR[F.rar]+' bir balık')+'</b><span id="fmiss"></span></div>'+
 '<div class="fbar" id="fbar"><div id="fzone"><i></i></div><div id="ffish">🐟</div><div id="fneedle"><i></i></div></div>'+
 '<div class="frow"><span>Çekiş</span><div class="fmeter"><i id="fprog"></i></div></div>'+
 '<div class="frow"><span>Misina</span><div class="fmeter t"><i id="ftime"></i></div></div>'+
 '<div id="fmsg" class="fmsg"></div><button class="btn gold big" id="fpull" data-act="fishpull">ÇEK!</button><small class="fkey">İbre yeşil alandayken çek · tam ortası <b>Mükemmel</b> sayılır · Boşluk tuşu da çeker</small>';fishUpdate()};
function fishUpdate(){const F=G.fish;if(!F)return;const nd=$('fneedle'),zn=$('fzone'),fi=$('ffish');if(!nd)return;
 nd.style.left=(F.pos*100)+'%';zn.style.left=((F.zc-F.zone/2)*100)+'%';zn.style.width=(F.zone*100)+'%';fi.style.left=(F.zc*100)+'%';fi.style.transform='translate(-50%,-50%) scaleX('+(F.zt>F.zc?-1:1)+')';
 const inZ=Math.abs(F.pos-F.zc)<=F.zone/2;nd.classList.toggle('in',inZ);
 $('fprog').style.width=(Math.max(0,F.prog)*100)+'%';const tk=Math.max(0,1-F.t/F.tmax);$('ftime').style.width=(tk*100)+'%';$('ftime').classList.toggle('low',tk<.3);
 $('fmiss').innerHTML='Kaçırma: '+'<i class="fx'+'"></i>'.repeat(0)+Array.from({length:F.maxMiss},(_,i)=>'<em class="'+(i<F.miss?'on':'')+'">✕</em>').join('');
 const btn=$('fpull');if(btn)btn.classList.toggle('cool',F.cool>0)}
fishLoop=function(now){const F=G.fish;if(!F||!$('pFish').classList.contains('open')){G.fish=null;return}
 now=now||performance.now();const dt=Math.min(.05,(now-(F._last||now))/1000);F._last=now;
 if(F.intro>0){F.intro-=dt;F.pos+=Math.sin(now/90)*.002;if(F.intro<=0){const n=$('fname');if(n){n.textContent='??? · '+FRAR[F.rar]+' bir balık';n.style.color=FCOL[F.rar]}}fishUpdate();requestAnimationFrame(fishLoop);return}
 F.t+=dt;if(F.cool>0)F.cool-=dt;if(F.tug>0)F.tug-=dt;
 // davranış planlayıcı: dönüş, çalım (yavaşlayıp devam), atılma
 F.actT-=dt;if(F.actT<=0){const r=Math.random(),fake=.18+F.rar*.07,dash=F.rar>=2?.12+F.rar*.04:0;
  if(r<fake){F.act={k:'fake',t:.45}}else if(r<fake+dash){F.act={k:'dash',t:.5}}else{F.dir*=-1;F.act={k:'turn',t:.3}}F.actT=rnd(.9,1.8)-F.rar*.12}
 let tv=F.dir*F.spd*(1+F.t/F.tmax*.35);
 if(F.act){F.act.t-=dt;if(F.act.k==='fake')tv*=.08;else if(F.act.k==='dash')tv*=1.9;if(F.act.t<=0)F.act=null}
 // yumuşak ivmelenme: ibre ani dönmez, yavaşlar → çalım okunabilir
 const acc=F.act&&F.act.k==='dash'?7:4.2;F.vel+=(tv-F.vel)*Math.min(1,dt*acc);F.pos+=F.vel*dt;
 if(F.pos>.985){F.pos=.985;F.dir=-1;F.vel*=-.3}if(F.pos<.015){F.pos=.015;F.dir=1;F.vel*=-.3}
 // balık bölgesi süzülür
 F.ztT-=dt;if(F.ztT<=0&&F.rar>=1){F.zt=Math.min(.88,Math.max(.12,F.zc+(Math.random()-.5)*(.25+F.rar*.12)));F.ztT=rnd(1.4,2.6)-F.rar*.2}
 F.zc+=(F.zt-F.zc)*Math.min(1,dt*(1.2+F.rar*.35));
 if(F.t>=F.tmax){fishEnd(false,'Misina koptu, balık kaçtı');return}
 fishUpdate();requestAnimationFrame(fishLoop)};
function fishMsg(t,cls){const m=$('fmsg');if(!m)return;m.textContent=t;m.className='fmsg show '+(cls||'');clearTimeout(m._t);m._t=setTimeout(()=>{m.className='fmsg'},700)}
fishPull=function(){const F=G.fish;if(!F)return;if(F.intro>0){fishMsg('Daha erken, bekle','bad');return}if(F.cool>0)return;F.cool=.28;
 const d=Math.abs(F.pos-F.zc),inZ=d<=F.zone/2,perf=d<=F.zone*.16,s=F.sp,bar=$('fbar');
 if(inZ){const g=(perf?1.6:1)/F.need;F.prog+=g;F.tug=.35;blip(perf?1000:700);fishMsg(perf?'Mükemmel!':'İyi çekiş!',perf?'perf':'ok');
  F.zone=Math.max(.06,F.zone*(perf?.97:.9));F.zt=Math.min(.88,Math.max(.12,.12+Math.random()*.76));F.spd*=1.06;
  for(let i=0;i<(perf?12:7);i++)G.parts.push({x:s.px+rnd(-6,6),y:s.py,vx:rnd(-55,55),vy:rnd(-100,-40),life:.6,max:.6,col:pick(['#cfefff','#ffffff','#8fd0ff']),sz:2});
  if(bar){bar.classList.remove('hit','miss');void bar.offsetWidth;bar.classList.add('hit')}}
 else{F.miss++;F.prog=Math.max(0,F.prog-.5/F.need);sfx('miss-1',.5);fishMsg('Kaçırdın!','bad');if(bar){bar.classList.remove('hit','miss');void bar.offsetWidth;bar.classList.add('miss')}}
 if(F.prog>=.999){fishEnd(true);return}if(F.miss>=F.maxMiss){fishEnd(false,'Balık kaçtı');return}fishUpdate()};
function fishEnd(ok,msg){const F=G.fish;if(!F)return;G.fish=null;closeAll();const s=F.sp,p=G.p;
 if(!ok){s.cd=20;toast(msg);for(let i=0;i<6;i++)G.parts.push({x:s.px+rnd(-8,8),y:s.py,vx:rnd(-30,30),vy:rnd(-60,-20),life:.5,max:.5,col:'#cfefff',sz:2});return}
 const f=F.f;addMat(f[0],1);profXp('fish',3+f[1]*4,'Balıkçılık');s.cd=rnd(60,120);p.fishN=(p.fishN||0)+1;
 if(f[1]>=4){p.fishLeg=(p.fishLeg||0)+1;banner('🐟 '+f[0]+'!','EFSANEVİ BALIK!');sfx('fanfare-short')}
 toast('🐟 '+f[0]+' yakaladın! ('+FRAR[f[1]]+')',true);dailyAdd('gather',1);checkAch();saveGame();
 G.fly.push({ico:'mat_fish',fish:true,x:s.px,y:s.py,tx:p.x,ty:p.y-40,t:0,d:.8,arc:70});ring(s.px,s.py,26,'#bfe8ff',.5);txt(s.px,s.py-30,f[0],FCOL[f[1]],15)}

/* ---------- Kaydırma konumu korunur: panel yeniden çizilince yukarı zıplamaz ---------- */
function scrollSnap(){const out=[];document.querySelectorAll('.panel.open').forEach(P=>{const sig=[...P.querySelectorAll('.tab.on')].map(t=>t.textContent).join('|');const list=[P,...P.querySelectorAll('*')].filter(e=>e.scrollTop>0||e.scrollLeft>0);
 list.forEach(e=>{let key;if(e===P)key='#';else if(e.id)key='#'+e.id;else{const cls=e.className&&typeof e.className==='string'?e.className.split(' ')[0]:e.tagName;const same=[...P.querySelectorAll(e.id?'#'+e.id:(cls&&e.className?'.'+CSS.escape(cls):e.tagName))];key=(cls||e.tagName)+':'+same.indexOf(e)}out.push({P,sig,key,top:e.scrollTop,left:e.scrollLeft})})});return out}
function scrollRestore(snap){for(const s of snap){if(!s.P.classList.contains('open'))continue;const sig=[...s.P.querySelectorAll('.tab.on')].map(t=>t.textContent).join('|');if(sig!==s.sig)continue;let e;
 if(s.key==='#')e=s.P;else if(s.key[0]==='#')e=s.P.querySelector(s.key);else{const [c,i]=s.key.split(':');const same=[...s.P.querySelectorAll(/^[A-Z]/.test(c)?c:'.'+CSS.escape(c))];e=same[+i]}
 if(e){e.scrollTop=s.top;e.scrollLeft=s.left}}}
['renderInv','renderQuest','renderNpc','renderWorld','renderBes','renderTeam','renderSkills','renderAch','renderMap','renderPuzzle','refreshUI'].forEach(n=>{const f=window[n];if(typeof f!=='function')return;window[n]=function(){const sn=scrollSnap();const r=f.apply(this,arguments);if(r&&r.then)r.then(()=>scrollRestore(sn));else scrollRestore(sn);return r}});

/* ---------- GÖK SAATİ: gece-gündüz göstergesi ---------- */
const SKYK=[[0,'#0a1230','#1a2450'],[300,'#1c1c44','#4a3260'],[360,'#e8885a','#6a6aa8'],[450,'#7ab4ec','#cfe6ff'],[720,'#5aa2ee','#bfe0ff'],[1020,'#78aee8','#e8d8b0'],[1110,'#f07a48','#8a4e98'],[1200,'#2a2a5e','#3a2a5a'],[1260,'#0e1636','#1c2450'],[1440,'#0a1230','#1a2450']];
function mixC(a,b,k){const pa=parseInt(a.slice(1),16),pb=parseInt(b.slice(1),16);const r=Math.round(((pa>>16)&255)*(1-k)+((pb>>16)&255)*k),g=Math.round(((pa>>8)&255)*(1-k)+((pb>>8)&255)*k),bl=Math.round((pa&255)*(1-k)+(pb&255)*k);return 'rgb('+r+','+g+','+bl+')'}
function skyAt(m){for(let i=0;i<SKYK.length-1;i++){const a=SKYK[i],b=SKYK[i+1];if(m>=a[0]&&m<=b[0]){const k=(m-a[0])/(b[0]-a[0]);return [mixC(a[1],b[1],k),mixC(a[2],b[2],k)]}}return [SKYK[0][1],SKYK[0][2]]}
const dayPhase=m=>m<300?'Gece':m<420?'Şafak':m<660?'Sabah':m<900?'Öğle':m<1110?'İkindi':m<1230?'Akşam':'Gece';
hudClock=function(){const el=$('clock');if(!el||!G.p)return;const m=clockMin(),w=WX[(G.wx||{}).k]||WX.clear;
 if(!el._built){el._built=1;el.className='hit skyclock';el.innerHTML='<canvas id="skyc" width="264" height="72"></canvas><div class="ck"><b id="ckT"></b><span id="ckP"></span></div>'}
 const t=clockStr(),ph=dayPhase(m);if(el._t!==t){el._t=t;$('ckT').textContent=t;$('ckP').textContent=ph+' · '+((G.wx||{}).k==='clear'||!(G.wx||{}).k?(isNight()?'☾':'☀'):w.ic)+' '+(((G.wx||{}).k||'clear')==='clear'?(isNight()?'Açık':'Güneşli'):w.n);el.dataset.tx=wxFxTxt()+(isNight()?' · Gece: daha güçlü yaratıklar ve gece canavarları çıkar.':'')}
 const cv=$('skyc'),c=cv.getContext('2d'),W=cv.width,H=cv.height,[top,bot]=skyAt(m);c.clearRect(0,0,W,H);
 c.save();c.beginPath();c.roundRect(1,1,W-2,H-2,10);c.clip();
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,top);g.addColorStop(1,bot);c.fillStyle=g;c.fillRect(0,0,W,H);
 const nd=nightDark()/.55;if(nd>0){c.fillStyle='#fff';for(let i=0;i<26;i++){const x=(i*97)%W,y=(i*53)%(H-24)+3,tw=.4+.6*Math.abs(Math.sin(G.t*1.7+i));c.globalAlpha=nd*tw*.9;c.fillRect(x,y,i%5?1:2,i%5?1:2)}c.globalAlpha=1}
 // gök yayı: güneş 06-18, ay 18-06
 const day=m>=360&&m<1080,k=day?(m-360)/720:((m-1080+1440)%1440)/720,cx=14+k*(W-28),cy=H-14-Math.sin(k*Math.PI)*(H-30);
 c.strokeStyle='rgba(255,255,255,.18)';c.setLineDash([2,4]);c.beginPath();for(let i=0;i<=40;i++){const q=i/40,x=14+q*(W-28),y=H-14-Math.sin(q*Math.PI)*(H-30);i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.setLineDash([]);
 if(day){const rg=c.createRadialGradient(cx,cy,2,cx,cy,22);rg.addColorStop(0,'rgba(255,240,170,.95)');rg.addColorStop(.35,'rgba(255,200,80,.45)');rg.addColorStop(1,'rgba(255,180,60,0)');c.fillStyle=rg;c.beginPath();c.arc(cx,cy,22,0,TAU);c.fill();
  c.strokeStyle='rgba(255,230,140,.8)';c.lineWidth=1.5;for(let i=0;i<8;i++){const a=i*Math.PI/4+G.t*.3;c.beginPath();c.moveTo(cx+Math.cos(a)*9,cy+Math.sin(a)*9);c.lineTo(cx+Math.cos(a)*13,cy+Math.sin(a)*13);c.stroke()}
  c.fillStyle='#fff3b8';c.beginPath();c.arc(cx,cy,6.5,0,TAU);c.fill()}
 else{const rg=c.createRadialGradient(cx,cy,2,cx,cy,18);rg.addColorStop(0,'rgba(220,230,255,.6)');rg.addColorStop(1,'rgba(180,200,255,0)');c.fillStyle=rg;c.beginPath();c.arc(cx,cy,18,0,TAU);c.fill();
  c.fillStyle='#eef2ff';c.beginPath();c.arc(cx,cy,7,0,TAU);c.fill();c.fillStyle=mixC(top.startsWith('#')?top:'#0a1230','#0a1230',0);c.fillStyle=top;c.beginPath();c.arc(cx+3.5,cy-2.5,6,0,TAU);c.fill()}
 // ufuk: tepeler + ağaç siluetleri
 c.fillStyle=nd>.5?'#070a12':'#14200f';c.globalAlpha=.92;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=6)c.lineTo(x,H-11-Math.sin(x*.045)*4-Math.sin(x*.11+1)*2);c.lineTo(W,H);c.fill();
 for(let x=10;x<W;x+=37){c.beginPath();c.moveTo(x,H-12);c.lineTo(x+5,H-25-(x%3)*2);c.lineTo(x+10,H-12);c.fill()}c.globalAlpha=1;
 // hava: yağmur/kar çizgileri
 const wk=(G.wx||{}).k;if(wk==='rain'||wk==='storm'){c.strokeStyle='rgba(180,210,255,.45)';c.lineWidth=1;for(let i=0;i<18;i++){const x=(i*41+G.t*120)%W,y=(i*23+G.t*160)%H;c.beginPath();c.moveTo(x,y);c.lineTo(x-3,y+7);c.stroke()}}
 if(wk==='snow'){c.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<16;i++){c.fillRect((i*37+Math.sin(G.t+i)*6)%W,(i*19+G.t*20)%H,2,2)}}
 c.restore();c.strokeStyle='#c9a24b';c.lineWidth=1.5;c.beginPath();c.roundRect(1,1,W-2,H-2,10);c.stroke()};
setInterval(()=>{try{if(G.p&&G.scene==='play')hudClock()}catch(e){}},120);

/* ---------- ALT HUD: ortada menü + iksirler, sağ altta kuşanılan yetenekler ---------- */
const HUDMENU=[['inv','Karakter','C','c_plate_iron'],['skills','Yetenek','K','tome2'],['team','Takım','T','s_crusader'],['quest','Görev','L','mat_scroll'],['map','Harita','M','mat_map'],['bes','Yaratıklar','B','mat_horn'],['ach','Başarım','J','h_crown_gold'],['menu','Menü','Esc','ring_gold']];
buildBar=function(){const p=G.p;if(!p)return;let h='';
 [['hp','Z'],['mp','X'],['cure','V']].forEach(([k,key])=>{h+='<button class="slot pot" data-act="pot:'+k+'" title="'+POTN[k]+' ('+key+')">'+icoFill(POTICON[k])+'<em class="key">'+key+'</em><b class="cnt">'+p.pot[k]+'</b></button>'});
 h+='<span class="sep"></span>';
 HUDMENU.forEach(m=>{const ex=(m[0]==='bes'||m[0]==='ach')?' mx':'';h+='<button class="slot mnu'+ex+'" data-act="'+m[0]+'" data-tx="'+m[1]+' ('+m[2]+')">'+icoFill(m[3])+'<em class="key">'+m[2]+'</em><span class="lbl">'+m[1]+'</span></button>'});
 h+='<span class="sep"></span><button class="slot" data-act="recall" data-tx="Kampa dön (H)">'+icoFill('menhir')+'<em class="key">H</em><span class="lbl">Kamp</span></button>';
 const k=p.pot.hp+','+p.pot.mp+','+p.pot.cure;if($('bar')._k!==k){$('bar')._k=k;$('bar').innerHTML=h}
 // kuşanılan yetenekler
 let d=$('skdock');if(!d){d=document.createElement('div');d.id='skdock';d.className='hit';$('hud').appendChild(d)}
 const max=loadSlots(p),kk=p.load.join(',')+max;if(d._k!==kk){d._k=kk;let s='<div class="skh">YETENEKLER</div><div class="skg">';for(let i=0;i<max;i++){const id=p.load[i],sk=id&&SKX[id];s+='<button class="slot sk'+(sk?' el_'+(sk.el||'phys'):' empty')+'" data-act="skills"'+(sk?' data-skt="'+id+'"':' data-tx="Boş yuva — yetenek kitabından tak"')+'>'+(sk?icoFill(skillIcon(sk,CLS[p.cls].style)):'')+'<em class="key">'+(i+1)+'</em></button>'}d.innerHTML=s+'</div>'}};
{const m=$('menu');if(m)m.remove()}

/* ---------- Kapat (×) düğmesi panel başlığına sabitlenir: aşağı kaydırınca kaybolmaz ---------- */
function pinCloseBtns(){document.querySelectorAll('.panel').forEach(P=>{const x=[...P.children].find(e=>e.classList&&e.classList.contains('xbtn'));if(!x)return;const hd=[...P.children].find(e=>(e.tagName==='H3'&&!e.id)||(e.classList&&e.classList.contains('npchead')));if(hd){hd.appendChild(x)}else x.classList.add('xstick')})}
pinCloseBtns();
