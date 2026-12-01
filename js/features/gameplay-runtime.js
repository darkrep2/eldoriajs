/* Eldoria gameplay runtime.
   Classic global scripts concatenated in their original execution order.
   Do not reorder sections or add a top-level strict directive. */

/* =======================================================================
   MODULE: js/fx2.js
   ======================================================================= */
/* üretildi: build/build_fx2.py — CodeManu, ansimuz (CC0) efektleri */
var FX2={"n_hit":[[0,0,96,96],[97,0,96,96],[194,0,96,96],[291,0,96,96],[388,0,96,96],[485,0,96,96],[582,0,96,96],[679,0,96,96],[776,0,96,96],[873,0,96,96],[970,0,96,96],[1067,0,96,96],[1164,0,96,96],[1261,0,96,96]],"n_crit":[[1358,0,132,129],[1491,0,132,129],[1624,0,132,129],[1757,0,132,129],[1890,0,132,129],[0,130,132,129],[133,130,132,129],[266,130,132,129],[399,130,132,129],[532,130,132,129],[665,130,132,129]],"n_slash":[[798,130,108,110],[907,130,108,110],[1016,130,108,110],[1125,130,108,110],[1234,130,108,110],[1343,130,108,110],[1452,130,108,110],[1561,130,108,110],[1670,130,108,110],[1779,130,108,110],[1888,130,108,110],[0,260,108,110],[109,260,108,110],[218,260,108,110]],"n_blood":[[327,260,56,48],[384,260,56,48],[441,260,56,48],[498,260,56,48],[555,260,56,48],[612,260,56,48],[669,260,56,48],[726,260,56,48],[783,260,56,48],[840,260,56,48],[897,260,56,48],[954,260,56,48],[1011,260,56,48],[1068,260,56,48],[1125,260,56,48],[1182,260,56,48],[1239,260,56,48],[1296,260,56,48],[1353,260,56,48],[1410,260,56,48],[1467,260,56,48],[1524,260,56,48],[1581,260,56,48],[1638,260,56,48]],"n_fire":[[1695,260,98,110],[1794,260,98,110],[1893,260,98,110],[0,371,98,110],[99,371,98,110],[198,371,98,110],[297,371,98,110],[396,371,98,110],[495,371,98,110],[594,371,98,110],[693,371,98,110],[792,371,98,110],[891,371,98,110],[990,371,98,110],[1089,371,98,110],[1188,371,98,110],[1287,371,98,110],[1386,371,98,110],[1485,371,98,110],[1584,371,98,110],[1683,371,98,110],[1782,371,98,110],[1881,371,98,110],[0,482,98,110],[99,482,98,110],[198,482,98,110],[297,482,98,110],[396,482,98,110],[495,482,98,110],[594,482,98,110]],"n_boom":[[693,482,149,150],[843,482,149,150],[993,482,149,150],[1143,482,149,150],[1293,482,149,150],[1443,482,149,150],[1593,482,149,150],[1743,482,149,150],[1893,482,149,150],[0,633,149,150],[150,633,149,150],[300,633,149,150],[450,633,149,150],[600,633,149,150],[750,633,149,150],[900,633,149,150],[1050,633,149,150],[1200,633,149,150],[1350,633,149,150],[1500,633,149,150],[1650,633,149,150],[1800,633,149,150],[0,784,149,150],[150,784,149,150],[300,784,149,150],[450,784,149,150]],"n_flames":[[600,784,190,89],[791,784,190,89],[982,784,190,89],[1173,784,190,89],[1364,784,190,89],[1555,784,190,89],[1746,784,190,89],[0,935,190,89],[191,935,190,89],[382,935,190,89],[573,935,190,89],[764,935,190,89],[955,935,190,89],[1146,935,190,89],[1337,935,190,89],[1528,935,190,89],[1719,935,190,89],[0,1025,190,89],[191,1025,190,89],[382,1025,190,89],[573,1025,190,89],[764,1025,190,89],[955,1025,190,89],[1146,1025,190,89],[1337,1025,190,89],[1528,1025,190,89],[1719,1025,190,89],[0,1115,190,89],[191,1115,190,89],[382,1115,190,89]],"n_magma":[[573,1115,170,81],[744,1115,170,81],[915,1115,170,81],[1086,1115,170,81],[1257,1115,170,81],[1428,1115,170,81],[1599,1115,170,81],[1770,1115,170,81],[0,1205,170,81],[171,1205,170,81],[342,1205,170,81],[513,1205,170,81],[684,1205,170,81],[855,1205,170,81],[1026,1205,170,81],[1197,1205,170,81],[1368,1205,170,81],[1539,1205,170,81],[1710,1205,170,81],[0,1287,170,81],[171,1287,170,81],[342,1287,170,81],[513,1287,170,81],[684,1287,170,81],[855,1287,170,81],[1026,1287,170,81],[1197,1287,170,81],[1368,1287,170,81],[1539,1287,170,81],[1710,1287,170,81]],"n_ice":[[1881,1287,118,120],[0,1408,118,120],[119,1408,118,120],[238,1408,118,120],[357,1408,118,120],[476,1408,118,120],[595,1408,118,120],[714,1408,118,120],[833,1408,118,120],[952,1408,118,120],[1071,1408,118,120],[1190,1408,118,120],[1309,1408,118,120],[1428,1408,118,120],[1547,1408,118,120],[1666,1408,118,120],[1785,1408,118,120],[1904,1408,118,120],[0,1529,118,120],[119,1529,118,120],[238,1529,118,120],[357,1529,118,120],[476,1529,118,120],[595,1529,118,120],[714,1529,118,120],[833,1529,118,120],[952,1529,118,120],[1071,1529,118,120],[1190,1529,118,120],[1309,1529,118,120]],"n_icering":[[1428,1529,120,120],[1549,1529,120,120],[1670,1529,120,120],[1791,1529,120,120],[1912,1529,120,120],[0,1650,120,120],[121,1650,120,120],[242,1650,120,120],[363,1650,120,120],[484,1650,120,120],[605,1650,120,120],[726,1650,120,120],[847,1650,120,120],[968,1650,120,120],[1089,1650,120,120],[1210,1650,120,120],[1331,1650,120,120],[1452,1650,120,120],[1573,1650,120,120],[1694,1650,120,120],[1815,1650,120,120],[0,1771,120,120],[121,1771,120,120],[242,1771,120,120],[363,1771,120,120],[484,1771,120,120],[605,1771,120,120],[726,1771,120,120],[847,1771,120,120],[968,1771,120,120]],"n_thun":[[1089,1771,74,170],[1164,1771,74,170],[1239,1771,74,170],[1314,1771,74,170],[1389,1771,74,170],[1464,1771,74,170],[1539,1771,74,170],[1614,1771,74,170],[1689,1771,74,170],[1764,1771,74,170]],"n_spark":[[1839,1771,99,110],[1939,1771,99,110],[0,1942,99,110],[100,1942,99,110],[200,1942,99,110],[300,1942,99,110],[400,1942,99,110],[500,1942,99,110],[600,1942,99,110],[700,1942,99,110],[800,1942,99,110],[900,1942,99,110],[1000,1942,99,110],[1100,1942,99,110],[1200,1942,99,110],[1300,1942,99,110],[1400,1942,99,110],[1500,1942,99,110],[1600,1942,99,110],[1700,1942,99,110],[1800,1942,99,110],[1900,1942,99,110],[0,2053,99,110],[100,2053,99,110],[200,2053,99,110],[300,2053,99,110]],"n_earth":[[400,2053,140,125],[541,2053,140,125],[682,2053,140,125],[823,2053,140,125],[964,2053,140,125],[1105,2053,140,125],[1246,2053,140,125],[1387,2053,140,125],[1528,2053,140,125],[1669,2053,140,125],[1810,2053,140,125],[0,2179,140,125],[141,2179,140,125],[282,2179,140,125],[423,2179,140,125],[564,2179,140,125],[705,2179,140,125],[846,2179,140,125],[987,2179,140,125],[1128,2179,140,125],[1269,2179,140,125],[1410,2179,140,125],[1551,2179,140,125],[1692,2179,140,125],[1833,2179,140,125],[0,2305,140,125],[141,2305,140,125],[282,2305,140,125],[423,2305,140,125],[564,2305,140,125]],"n_wind":[[705,2305,120,120],[826,2305,120,120],[947,2305,120,120],[1068,2305,120,120],[1189,2305,120,120],[1310,2305,120,120],[1431,2305,120,120],[1552,2305,120,120],[1673,2305,120,120],[1794,2305,120,120],[1915,2305,120,120],[0,2431,120,120],[121,2431,120,120],[242,2431,120,120],[363,2431,120,120],[484,2431,120,120],[605,2431,120,120],[726,2431,120,120],[847,2431,120,120],[968,2431,120,120],[1089,2431,120,120],[1210,2431,120,120],[1331,2431,120,120],[1452,2431,120,120]],"n_holy":[[1573,2431,130,130],[1704,2431,130,130],[1835,2431,130,130],[0,2562,130,130],[131,2562,130,130],[262,2562,130,130],[393,2562,130,130],[524,2562,130,130],[655,2562,130,130],[786,2562,130,130],[917,2562,130,130],[1048,2562,130,130],[1179,2562,130,130],[1310,2562,130,130],[1441,2562,130,130],[1572,2562,130,130],[1703,2562,130,130],[1834,2562,130,130],[0,2693,130,130],[131,2693,130,130],[262,2693,130,130],[393,2693,130,130],[524,2693,130,130],[655,2693,130,130]],"n_ring":[[786,2693,129,130],[916,2693,129,130],[1046,2693,129,130],[1176,2693,129,130],[1306,2693,129,130],[1436,2693,129,130],[1566,2693,129,130],[1696,2693,129,130],[1826,2693,129,130],[0,2824,129,130],[130,2824,129,130],[260,2824,129,130],[390,2824,129,130],[520,2824,129,130],[650,2824,129,130],[780,2824,129,130],[910,2824,129,130],[1040,2824,129,130],[1170,2824,129,130],[1300,2824,129,130],[1430,2824,129,130],[1560,2824,129,130],[1690,2824,129,130],[1820,2824,129,130],[0,2955,129,130],[130,2955,129,130],[260,2955,129,130],[390,2955,129,130],[520,2955,129,130],[650,2955,129,130]],"n_heal":[[780,2955,115,120],[896,2955,115,120],[1012,2955,115,120],[1128,2955,115,120],[1244,2955,115,120],[1360,2955,115,120],[1476,2955,115,120],[1592,2955,115,120],[1708,2955,115,120],[1824,2955,115,120],[0,3086,115,120],[116,3086,115,120],[232,3086,115,120],[348,3086,115,120],[464,3086,115,120],[580,3086,115,120],[696,3086,115,120],[812,3086,115,120],[928,3086,115,120],[1044,3086,115,120],[1160,3086,115,120],[1276,3086,115,120],[1392,3086,115,120],[1508,3086,115,120],[1624,3086,115,120],[1740,3086,115,120],[1856,3086,115,120],[0,3207,115,120],[116,3207,115,120],[232,3207,115,120]],"n_dark":[[348,3207,140,104],[489,3207,140,104],[630,3207,140,104],[771,3207,140,104],[912,3207,140,104],[1053,3207,140,104],[1194,3207,140,104],[1335,3207,140,104],[1476,3207,140,104],[1617,3207,140,104],[1758,3207,140,104],[1899,3207,140,104],[0,3328,140,104],[141,3328,140,104],[282,3328,140,104],[423,3328,140,104],[564,3328,140,104],[705,3328,140,104],[846,3328,140,104],[987,3328,140,104],[1128,3328,140,104],[1269,3328,140,104],[1410,3328,140,104],[1551,3328,140,104],[1692,3328,140,104],[1833,3328,140,104],[0,3433,140,104],[141,3433,140,104],[282,3433,140,104],[423,3433,140,104]],"n_darkbolt":[[564,3433,110,108],[675,3433,110,108],[786,3433,110,108],[897,3433,110,108],[1008,3433,110,108],[1119,3433,110,108],[1230,3433,110,108],[1341,3433,110,108]],"n_firebomb":[[1452,3433,100,100],[1553,3433,100,100],[1654,3433,100,100],[1755,3433,100,100],[1856,3433,100,100],[0,3542,100,100],[101,3542,100,100],[202,3542,100,100],[303,3542,100,100],[404,3542,100,100],[505,3542,100,100],[606,3542,100,100],[707,3542,100,100],[808,3542,100,100]],"n_puff":[[909,3542,80,74],[990,3542,80,74],[1071,3542,80,74],[1152,3542,80,74],[1233,3542,80,74],[1314,3542,80,74],[1395,3542,80,74],[1476,3542,80,74],[1557,3542,80,74],[1638,3542,80,74],[1719,3542,80,74],[1800,3542,80,74],[1881,3542,80,74],[1962,3542,80,74],[0,3643,80,74],[81,3643,80,74],[162,3643,80,74],[243,3643,80,74],[324,3643,80,74],[405,3643,80,74],[486,3643,80,74],[567,3643,80,74],[648,3643,80,74],[729,3643,80,74],[810,3643,80,74],[891,3643,80,74],[972,3643,80,74],[1053,3643,80,74],[1134,3643,80,74]],"n_poison":[[1215,3643,130,116],[1346,3643,130,116],[1477,3643,130,116],[1608,3643,130,116],[1739,3643,130,116],[1870,3643,130,116],[0,3760,130,116],[131,3760,130,116],[262,3760,130,116],[393,3760,130,116],[524,3760,130,116],[655,3760,130,116],[786,3760,130,116],[917,3760,130,116],[1048,3760,130,116],[1179,3760,130,116],[1310,3760,130,116],[1441,3760,130,116],[1572,3760,130,116],[1703,3760,130,116],[1834,3760,130,116],[0,3877,130,116],[131,3877,130,116],[262,3877,130,116],[393,3877,130,116],[524,3877,130,116],[655,3877,130,116],[786,3877,130,116],[917,3877,130,116],[1048,3877,130,116]],"n_shield":[[1179,3877,130,130],[1310,3877,130,130],[1441,3877,130,130],[1572,3877,130,130],[1703,3877,130,130],[1834,3877,130,130],[0,4008,130,130],[131,4008,130,130],[262,4008,130,130],[393,4008,130,130],[524,4008,130,130],[655,4008,130,130],[786,4008,130,130],[917,4008,130,130],[1048,4008,130,130],[1179,4008,130,130],[1310,4008,130,130],[1441,4008,130,130],[1572,4008,130,130],[1703,4008,130,130],[1834,4008,130,130],[0,4139,130,130],[131,4139,130,130],[262,4139,130,130],[393,4139,130,130],[524,4139,130,130],[655,4139,130,130],[786,4139,130,130],[917,4139,130,130],[1048,4139,130,130]]};

/* =======================================================================
   MODULE: js/features/combat/battle-and-fishing-presentation.js
   ======================================================================= */
/* =====================================================================
   Eldoria v6.2 — balıkçılık (sürüklenen yakalama çubuğu), mini oyunlar,
   meslek animasyonları, savaş sahneleri, yeni ses yönlendirmeleri
   ===================================================================== */

/* ---------------- 1) BALIKÇILIK: basılı tut, yeşil çubuğu balığın üstünde tut ---------------- */
const FMOV=['smooth','smooth','mixed','dart','sinker','floater'];
const FMOVTR={smooth:'Sakin',mixed:'Huysuz',dart:'Fırlayan',sinker:'Dibe Dalan',floater:'Yüzeyci'};
fishStart=function(sp){if(sp.cd>0){toast('Burada balık kalmadı, biraz bekle');return}
 const f=fishRoll(),rar=f[1],P=profGet('fish'),lv=P.lv;
 const mv=rar===0?'smooth':pick(rar>=3?['dart','mixed','sinker','floater']:['smooth','mixed','sinker','floater']);
 G.fish={sp,f,rar,mv,diff:22+rar*17-Math.min(12,lv*.3),
  fy:.3,fv:0,ft:.5,ftT:0,               // balık konumu (0 dip, 1 yüzey)
  by:0,bv:0,bh:Math.min(.38,.28+lv*.0025-rar*.012), // yakalama çubuğu
  prog:.28,t:0,intro:1.1,hold:false,in:false,
  tr:Math.random()<.28+lv*.004?{y:.2+Math.random()*.6,p:0,on:false,at:rnd(1.2,3.5),got:false}:null,
  zc:.5,tug:0,_rt:0};
 G.p.face=sp.px<G.p.x?1:3;openPanel('pFish');fishRender();sfx('k2:fsplash',.5);G.fish._last=performance.now();requestAnimationFrame(fishLoop)};
fishRender=function(){const F=G.fish,B=$('fishBody');if(!F||!B)return;
 B.innerHTML='<div class="fw"><canvas id="fcv" width="132" height="300"></canvas><div class="fside"><b id="fname" style="color:#e8e0d0">Bir şey oltaya vurdu!</b><small id="fsub">Hazırlan...</small>'+
 '<div class="fhint"><i class="m1"></i><span>Basılı tut: çubuk yükselir<br>Bırak: çubuk batar</span></div><div id="fmsg" class="fmsg"></div></div></div>';
 const cv=$('fcv');const dn=e=>{e.preventDefault();if(G.fish)G.fish.hold=true},up=()=>{if(G.fish)G.fish.hold=false};
 B.onmousedown=dn;B.ontouchstart=dn;window.addEventListener('mouseup',up);window.addEventListener('touchend',up);fishDraw()};
fishPull=function(){};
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
fishLoop=function(now){const F=G.fish;if(!F||!$('pFish').classList.contains('open')){G.fish=null;return}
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
 fishDraw();requestAnimationFrame(fishLoop)};
{const _fe=fishEnd;fishEnd=function(ok,msg){const F=G.fish;if(!F)return;const tr=F.tr&&F.tr.got;const rv=_fe(ok,msg);
 if(ok){sfx('k2:fcatch',.7);if(tr){const p=G.p,g=Math.round(15+p.lvl*6*(1+Math.random()));p.gold+=g;let s='+'+fmtN(g)+' altın';if(Math.random()<.4){addMat(F.f[0],1);s+=' · +1 '+F.f[0]}
   toast('Hazine sandığı: '+s,true)}}else sfx('k2:ffail',.6);return rv}}

/* ---------------- 2) SES YÖNLENDİRMELERİ (paket 3 — yoksa eski seslere düşer) ---------------- */
const SND2={fsplash:['fish/splash'],freel:['fish/reeltick'],fcatch:['fish/point_special','fish/point_normal'],ffail:['fish/uhoh'],
 win:['fsl/win6'],lose:['fsl/Jingle_Lose_00'],ach:['fsl/Jingle_Achievement_00'],lvl:['lvlup/glassbell'],
 quest:['winj/WinStrings','winj/WinFantasia'],puz:['winj/WinHarpsichord','winj/WinFantasia'],rare:['fsl/Dragon_Growl_00','fsl/Dragon_Growl_01'],gob:['fsl/Goblin_00','fsl/Goblin_02','fsl/Goblin_04'],
 event:['winj/WinVibraphone'],sword:['flesh/sword-1a','flesh/sword-1b','flesh/sword-arm-2a','flesh/sword-arm-2b'],pierce:['flesh/piercing-1a','flesh/piercing-1b','flesh/piercing-arm-2a'],
 blunt:['flesh/hammer-1a','flesh/hammer-1b','flesh/punch_1a','flesh/punch_1b'],spell:['fsl/Spell_00','fsl/Spell_01','fsl/Spell_02','fsl/Spell_04'],gold:['fsl/Pickup_Gold_00','fsl/Pickup_Gold_01','fsl/Pickup_Gold_02','fsl/Pickup_Gold_03'],
 bag:['fsl/Inventory_Open_00'],trap:['fsl/Trap_00','fsl/Trap_01','fsl/Trap_02'],epic:['lvlup/orchestra'],step:['fsl/Footstep_Dirt_00','fsl/Footstep_Dirt_01','fsl/Footstep_Dirt_02','fsl/Footstep_Dirt_03','fsl/Footstep_Dirt_04','fsl/Footstep_Dirt_05'],
 water:['fsl/Footstep_Water_00','fsl/Footstep_Water_01','fsl/Footstep_Water_02'],item:['virix/Item2A'],menu:['virix/Menu2A']};
const SND2FB={fsplash:'k/splash1',freel:'k/ui_click1',fcatch:'k/j_rare',ffail:'k/fail',win:'k/j_win',lose:'k/j_lose',ach:'k/j_ach',lvl:'k/j_level',quest:'k/j_quest',puz:'k/j_puz',rare:'k/roar1',gob:'k/monster',event:'k/j_rare',
 sword:'k/blade1',pierce:'k/blade2',blunt:'k/hit1',spell:'k/spell1',gold:'k/coin1',bag:'k/ui_open',trap:'k/lock',epic:'k/j_epic',step:'k/step1',water:'k/splash2',item:'k/ui_ok',menu:'k/ui_click1'};
var HAS_SND2=false;{const a=new Audio();a.oncanplaythrough=()=>{HAS_SND2=true};a.onerror=()=>{HAS_SND2=false};a.preload='auto';a.src='assets/sfx/n/fish/splash.ogg'}
{const _s=sfx;sfx=function(name,vol){if(name&&String(name).startsWith('k2:')){const L=name.slice(3).split('|');const k=L[Math.floor(Math.random()*L.length)];
  if(HAS_SND2&&SND2[k]){const a=SND2[k];return _s('n/'+a[Math.floor(Math.random()*a.length)],vol)}return _s(SND2FB[k]||'k/ui_click1',vol)}return _s(name,vol)}}
Object.assign(SNDA,{'fanfare-win':null,'fanfare-lose':null});
{const _s=sfx;const MAP={'fanfare-win':'k2:win','fanfare-lose':'k2:lose','fanfare-ach':'k2:ach','fanfare-short':'k2:lvl','fanfare-quest':'k2:quest','fanfare-puz':'k2:puz','fanfare-rare':'k2:rare|event','fanfare-epic':'k2:epic',
  'sword-1':'k2:sword','human-hit-1':'k2:pierce|sword','gold':'k2:gold','coins':'k2:gold','miss-1':'k:swing'};
 sfx=function(name,vol){if(MAP[name])return _s(MAP[name],vol);return _s(name,vol)}}

/* ---------------- 3) GÖRÜNÜMLER EŞYALARLA GELİR (gardırop parayla değil, bulunarak açılır) ---------------- */
const APWT={sword:/weapon_sword_(arming|longsw|glowsword|scimitar|katana|rapier)/,dagger:/weapon_sword_dagger/,axe:/weapon_blunt_waraxe/,mace:/weapon_blunt_(mace|flail)/,spear:/weapon_polearm_(spear|longspear|halberd|trident|dragonspear)/,
 bow:/weapon_ranged_/,wand:/weapon_magic_(wand|simple|s$|diamond|loop|crystal)/,staff:/weapon_magic_(gnarled|loop|diamond|crystal)|weapon_polearm_cane/,scepter:/weapon_blunt_mace|weapon_magic_simple/,kama:/weapon_polearm_scythe/};
function apPool(it){if(!HAS_DL)return[];const all=Object.keys(LPCDL),A=ARMT[it.cls]||'light';
 const by=(re)=>all.filter(k=>re.test(k)&&MAN.lpc[k]);
 switch(it.slot){
  case 'helm':return A==='heavy'?by(/^x_hat_helmet_/):A==='cloth'?by(/^x_hat_(magic|hood|formal_tiara|formal_crown)/):by(/^x_hat_(hood|cap|tricorne|bandana|helmet_(barbarian|kettle|mail))/);
  case 'chest':return A==='heavy'?by(/^x_torso_(armour_plate|armour_legion|chainmail)/):A==='cloth'?by(/^x_torso_clothes_(robe|longsleeve)/):by(/^x_torso_(armour_leather|clothes_(longsleeve|sleeveless|shortsleeve)|jacket)/);
  case 'legs':return A==='heavy'?by(/^x_legs_(armour|skirts_legion|hose|pants)/):A==='cloth'?by(/^x_legs_(skirt|formal|pantaloons|widepants|pants)/):by(/^x_legs_(leggings|pants|pantaloons|cuffed|widepants|hose)/);
  case 'boots':return A==='heavy'?by(/^x_feet_(armour|boots)/):A==='cloth'?by(/^x_feet_(slippers|sandals|shoes)/):by(/^x_feet_(boots|shoes_ghillies|shoes)/);
  case 'gloves':return A==='heavy'?by(/^x_arms_armour/):by(/^x_arms_(gloves|bracers)/);
  case 'offhand':return (it.ot||CLS[it.cls].off)==='shield'?by(/^x_shield_/):[];
  case 'weapon':{const re=APWT[it.wt];return re?by(re):[]}}
 return[]}
function hashS(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function giveAp(it){if(!it||it.ap!==undefined||!ITEMSLOT.includes(it.slot))return;const pool=apPool(it);
 const ch=[.25,.45,.7,1,1,1][it.rar]||.3;if(!pool.length||Math.random()>ch){it.ap=null;return}
 it.ap=pool[hashS((it.base||it.name||'')+it.slot)%pool.length]}
{const _gi=genItem;genItem=function(){const it=_gi.apply(this,arguments);try{giveAp(it)}catch(e){}return it}}
{const _vf=visFor;visFor=function(it,sex){if(it&&it.ap&&MAN.lpc[it.ap])return [it.ap];return _vf(it,sex)}}
if(!SAVEF.includes('wseen'))SAVEF.push('wseen');
{const _wc=wCollect;wCollect=function(p){_wc(p);if(!p)return;p.wunl=p.wunl||{};p.wseen=p.wseen||{};
 for(const it of p.bag.concat(Object.values(p.eq||{}))){if(it&&it.ap&&!p.wunl[it.ap]){p.wunl[it.ap]=1;if(G.scene==='play'&&typeof notify==='function')notify('look','Yeni görünüm: '+trName(it.ap),'Gardıroba eklendi')}}}}
// sahip olunan eski eşyalara da görünüm ver (bir kez)
{const _lg=typeof loadGame==='function'?loadGame:null;setInterval(()=>{const p=G.p;if(!p||p._ap62)return;p._ap62=1;p.wunl=p.wunl||{};for(const it of p.bag.concat(Object.values(p.eq||{})))if(it&&it.ap===undefined&&it.rar>=1){giveAp(it);if(it.ap)p.wunl[it.ap]=1}},2000)}
if(!SAVEF.includes('_ap62'))SAVEF.push('_ap62');
// kanat & kuyruk: yalnızca tüccardan, pahalı
const WINGP=k=>{const t=(LPCDL[k]||{}).t;return t==='wings'?(/feathered|lunar|monarch/.test(k)?40000:/pixie|dragonfly/.test(k)?25000:18000):9000};
WCOST=function(k){return WINGP(k)};
// kozmetik görünümler (omuzluk, pelerin, kemer...) nadir canavarlardan, bosslardan ve sandıklardan çıkar
const COSM=['hacc','over','shoulder','belt','neck','cape','helm','chest','legs','boots'];
function dropLook(chance,src){const p=G.p;if(!p||!HAS_DL||Math.random()>chance)return;p.wunl=p.wunl||{};
 const pool=[];for(const s of COSM)for(const k of dlOf(WTYPES[s]))if(!p.wunl[k])pool.push(k);if(!pool.length)return;const k=pick(pool);p.wunl[k]=1;
 notify('look','Yeni görünüm: '+trName(k),(src||'Ganimet')+' · gardıroba eklendi');sfx('k2:item',.6)}
{const _rd=rollDrops;rollDrops=function(f){const r=_rd.apply(this,arguments);try{if(f&&!f.added&&f.d)dropLook(f.boss?.7:f.d.fb?.4:f.d.rare?.35:f.d.evt||f.d.mimic?.3:f.elite?.06:.006,f.boss?'Boss ganimeti':f.d.rare?'Nadir yaratık':'Ganimet')}catch(e){}return r}}
{const _oc=openChest;openChest=function(c){const r=_oc.apply(this,arguments);try{dropLook(.25,'Sandık')}catch(e){}return r}}
// tüccar: Kanatlar ve Kuyruklar sekmesi
{const _sh=shopHTML;shopHTML=function(){let h=_sh.apply(this,arguments);if(!HAS_DL)return h;
 h=h.replace('</div>','<button class="tab'+(G.shopTab==='kanat'?' on':'')+'" data-act="shoptab:kanat">Kanatlar</button></div>');
 if(G.shopTab!=='kanat')return h;const p=G.p;h=h.slice(0,h.indexOf('</div>')+6);
 h+='<div class="shoplist wingshop">'+dlOf(['wings','tail']).map(k=>{const own=(p.wunl||{})[k],pr=WINGP(k);
  return '<div class="shoprow"><canvas class="wingprev" data-k="'+k+'" width="72" height="72"></canvas><div class="sn"><b style="color:'+(/wings/.test(k)?'#c9a0ff':'#e8c070')+'">'+esc(trName(k))+'</b><small class="mt">'+(/wings/.test(k)?'Kanat':'Kuyruk')+' · yalnızca görünüm</small></div>'+
  (own?'<span class="mt">Sahipsin</span>':'<button class="btn sm" data-act="buywing:'+k+'"'+(p.gold<pr?' disabled':'')+'>'+fmtN(pr)+' altın</button>')+'</div>'}).join('')+'</div>';
 setTimeout(paintWings,30);return h}}
async function paintWings(){const p=G.p;for(const cv of document.querySelectorAll('canvas.wingprev')){const k=cv.dataset.k;try{const L=heroLook(p);L.vis=L.vis.filter(v=>!/^x_(wings|tail)/.test(v));L.vis.push(k);await preloadLook(L);
  await Promise.all(lookVids(L).map(v=>IMG[LPCSHEET(v)]&&IMG[LPCSHEET(v)].p));const sp=charSprite(L),c=cv.getContext('2d');c.imageSmoothingEnabled=false;c.clearRect(0,0,72,72);drawChar(c,sp,'walk',/wings/.test(k)?0:1,0,36,68,1.05,{})}catch(e){}}}
{const _a=act;act=function(a){const [k,v]=String(a).split(':');if(k==='buywing'){const p=G.p,pr=WINGP(v);if(p.gold<pr){toast('Yeterli altının yok.');return}if(!confirmTwice('buywing'+v,'Satın almak için tekrar tıkla ('+fmtN(pr)+' altın)'))return;
  p.gold-=pr;p.wunl=p.wunl||{};p.wunl[v]=1;p.tmog=p.tmog||{};p.tmog.back={k:v,c:null,n:trName(v)};sfx('k2:gold',.7);notify('epic',trName(v),'Gardıroba eklendi ve giyildi');refreshPlayerSprite();updHUD();refreshUI();return}
 if(k==='helmtog3'){const p=G.p;p.showHelm=p.showHelm===false?true:false;refreshPlayerSprite();renderInv();return}
 return _a.apply(this,arguments)}}
function confirmTwice(id,msg){const n=Date.now();if(G._cf&&G._cf.id===id&&n-G._cf.t<3000){G._cf=null;return true}G._cf={id,t:n};toast(msg);return false}
// kask göster/gizle: envanterdeki kask yuvasının köşesinde
{const _ri=renderInv;renderInv=function(){const r=_ri.apply(this,arguments);try{const p=G.p;document.querySelectorAll('#pInv .eqs').forEach(e=>{const c=e.querySelector('[data-act="selq:helm"]');if(!c||e.querySelector('.helmeye'))return;
  e.style.position='relative';e.insertAdjacentHTML('beforeend','<button class="helmeye'+(p.showHelm===false?' off':'')+'" data-act="helmtog3" data-tx="'+(p.showHelm===false?'Kask gizli · göstermek için tıkla':'Kask görünür · gizlemek için tıkla')+'">'+(p.showHelm===false?'<svg viewBox="0 0 16 16"><path d="M1 8s3-5 7-5 7 5 7 5-3 5-7 5-7-5-7-5z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M2 14L14 2" stroke="currentColor" stroke-width="1.8"/></svg>':'<svg viewBox="0 0 16 16"><path d="M1 8s3-5 7-5 7 5 7 5-3 5-7 5-7-5-7-5z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="8" cy="8" r="2.3" fill="currentColor"/></svg>')+'</button>')})}catch(e){}return r}}
// seviye gerekliliği: belirgin şerit
{const _ic=itemCell;itemCell=function(it,act,extra){let h=_ic.apply(this,arguments);if(it&&G.p&&G.p.lvl<it.req)h=h.replace(/<i class="lv">Sv\d+<\/i>/,'<i class="lvreq">Sv '+it.req+'</i>').replace('class="cell ','class="cell toolow ');return h}}
{const _ik=itemIconKey;itemIconKey=function(it){if(it&&it.ap){const a=it.ap;it.ap=null;try{return _ik(it)}finally{it.ap=a}}return _ik(it)}}

/* ---------------- 4) KARAKTER YARATMA: seçime basınca liste yukarı zıplamasın ---------------- */
{const keyOf=(root,e)=>e.id?'#'+e.id:(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/)[0]:e.tagName)+':'+[...root.querySelectorAll(e.tagName)].indexOf(e);
 const snap=()=>{const r=$('creator');if(!r)return null;const o=[];r.querySelectorAll('*').forEach(e=>{if(e.scrollTop>0||e.scrollLeft>0)o.push([keyOf(r,e),e.tagName,e.scrollTop,e.scrollLeft])});return o};
 const rest=o=>{const r=$('creator');if(!r||!o)return;for(const [k,t,st,sl] of o){let e=null;if(k[0]==='#')e=r.querySelector(k);else{const i=+k.split(':').pop();e=r.querySelectorAll(t)[i]}if(e){e.scrollTop=st;e.scrollLeft=sl}}};
 const _bc=buildCreator;buildCreator=function(){const s=snap();const ret=_bc.apply(this,arguments);rest(s);requestAnimationFrame(()=>rest(s));setTimeout(()=>rest(s),60);return ret};
 const _cr=ccRefresh;ccRefresh=function(){const s=snap();const ret=_cr.apply(this,arguments);rest(s);if(ret&&ret.then)ret.then(()=>rest(s));requestAnimationFrame(()=>rest(s));return ret};
 // sekme değişince en üste; aynı sekmede kal
 document.addEventListener('mousedown',e=>{const b=e.target.closest&&e.target.closest('#creator [data-act]');if(!b)return;const a=b.dataset.act;if(/^cctab:/.test(a))return;const s=snap();setTimeout(()=>rest(s),0);setTimeout(()=>rest(s),80);setTimeout(()=>rest(s),250)},true)}

/* ---------------- 5) ÖDÜL PANOSU & ŞEREF NİŞANI TAKASI (yeni arayüz) ---------------- */
BOUNTYSHOP.push(['look','Görünüm Sandığı',15]);
const BSDESC={stone:'Eşya güçlendirmede kullanılır',dust:'Güçlendirme başarı şansı +%10',charm:'+7 üstü basmada eşyanın düşmesini engeller',elixir:'Savaşta takımı tamamen yeniler',
 epic:'Sınıfına uygun destansı eşya',leg:'Sınıfına uygun efsanevi eşya',look:'Gardıroba bulunmamış bir görünüm ekler'};
const BSICO={stone:'Güçlendirme Taşı',dust:'Şans Tozu',charm:'Koruma Tılsımı',elixir:null,epic:null,leg:null,look:null};
const BKIND={kill:['Av','#e8a060'],col:['Sipariş','#7bc0e0'],elite:['Elit','#c07cff'],rare:['Efsane','#ffae3a']};
bountyHTML=function(){const p=G.p;if(!p.bounty||p.bounty.zi!==G.zi||Date.now()-p.bounty.t>20*60*1000)genBounties();syncCol();const B=p.bounty,tok=p.mats['Şeref Nişanı']||0,tab=G.bTab||'ctr';
 const left=Math.max(0,20*60*1000-(Date.now()-B.t)),mm=Math.ceil(left/60000);
 let h='<div class="bhead"><div class="tabs"><button class="tab'+(tab==='ctr'?' on':'')+'" data-act="btab:ctr">Sözleşmeler</button><button class="tab'+(tab==='shop'?' on':'')+'" data-act="btab:shop">Nişan Takası</button></div>'+
  '<div class="btok">'+icoHTML(matIcon('Şeref Nişanı'),26)+'<b>'+tok+'</b><small>Şeref Nişanı</small></div></div>';
 if(tab==='ctr'){h+='<p class="bsub">Yeni sözleşmeler <b>'+mm+' dk</b> sonra ya da bölge değişince gelir.</p><div class="bgrid">';
  for(const b of B.list){const ok=b.prog>=b.n,K=BKIND[b.kind]||['İş','#ccc'],pr=Math.min(1,b.prog/b.n);
   h+='<div class="bcard'+(b.done?' done':ok?' ready':'')+'" style="--bc:'+K[1]+'"><span class="btag">'+K[0]+'</span><b>'+esc((t=>t.charAt(0).toLocaleUpperCase('tr')+t.slice(1))(b.t.replace(/^[^:]+:\s*/,'')))+'</b>'+
    '<div class="bbar"><i style="width:'+(pr*100)+'%"></i><span>'+Math.min(b.prog,b.n)+' / '+b.n+'</span></div>'+
    '<div class="bfoot"><span class="brw">'+icoHTML(matIcon('Şeref Nişanı'),18)+'×'+b.tok+'</span>'+(b.done?'<em>Teslim edildi</em>':'<button class="btn sm'+(ok?' gold':'')+'" data-act="bturn:'+b.id+'"'+(ok?'':' disabled')+'>Teslim et</button>')+'</div></div>'}
  return h+'</div>'}
 h+='<div class="bgrid shop">';
 for(const [k,n,c] of BOUNTYSHOP){const ic=BSICO[k]?icoHTML(matIcon(BSICO[k]),40):k==='elixir'?icoHTML(POTICON.elixir,40):k==='look'?'<i class="bsi look">✦</i>':icoHTML('ring_gold',40);const can=tok>=c;
  h+='<button class="bscard r'+(k==='leg'?5:k==='epic'?3:k==='look'?4:1)+(can?'':' no')+'" data-act="btok:'+k+'"><span class="bsic">'+ic+'</span><b>'+n+'</b><small>'+(BSDESC[k]||'')+'</small><span class="bcost">'+icoHTML(matIcon('Şeref Nişanı'),16)+c+'</span></button>'}
 return h+'</div>'};
{const _a=act;act=function(a){const [k,v]=String(a).split(':');if(k==='btab'){G.bTab=v;refreshUI();return}
 if(k==='btok'&&v==='look'){const p=G.p;if((p.mats['Şeref Nişanı']||0)<15)return;const before=Object.keys(p.wunl||{}).length;dropLook(1,'Nişan takası');if(Object.keys(p.wunl||{}).length>before){p.mats['Şeref Nişanı']-=15}else toast('Açılacak görünüm kalmadı.');refreshUI();saveGame();return}
 return _a.apply(this,arguments)}}

/* ---------------- 6) MESLEK ANİMASYONLARI: gerçek LPC aletleri, hazırlık-vuruş-duraklama ritmi ---------------- */
const GTOOL={pick:'w_mace',axe:'w_waraxe',sickle:'w_dagger'};
IMPACT.sickle=.62;
function gatherSprite(p,tool){const ch=p.ch;if(!ch||!ch.L)return null;ch._gt=ch._gt||{};if(ch._gt[tool])return ch._gt[tool].ok?ch._gt[tool].sp:null;
 const L=Object.assign({},ch.L,{vis:(ch.L.vis||[]).filter(v=>v&&!WEAPON_RX.test(v)&&!/^(x_weapon|x_shield)|~(x_weapon|x_shield|w_|sh_)/.test(v)).concat([GTOOL[tool]])});const rec=ch._gt[tool]={ok:false,sp:null};
 (async()=>{try{await preloadLook(L);await Promise.all(lookVids(L).map(v=>IMG[LPCSHEET(v)]&&IMG[LPCSHEET(v)].p));rec.sp=charSprite(L);rec.ok=true}catch(e){}})();return null}
// vuruş ritmi: [kare, faz sonu]
const GRHY=[[0,.12],[1,.26],[2,.52],[3,.57],[4,.62],[5,.84],[0,1]];
const gFrame=ph=>{for(const [f,e] of GRHY)if(ph<e)return f;return 0};
drawGatherPlayer=function(c,p){const g=G.gather,dir=G.gFace||3,ph=(g.t%g.sw)/g.sw,tool=g.S.tool;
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
 for(let i=1;i<g.S.hits;i++){c.fillStyle='#120c06';c.fillRect(x+Math.round(w*i/g.S.hits),y,1,5)}c.restore()};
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
WOODR.push({id:'fire',n:'Kamp Ateşi',t:0,lv:1,m:{[NODEK.wood.mats[0]]:3},g:10,d:'Can tamamen dolar · 10 dk +%10 TP',ok:()=>true,need:()=>true,fx:p=>{p.hp=p.maxHp;if(p.mp!=null&&p.cls!=='warrior')p.mp=p.maxMp;mapBuff('xp',.1,600,'Kamp Ateşi');campfireFx()}});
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
{const _a=act;act=function(a){const [k,v]=String(a).split(':');if(k==='woodc'){const p=G.p,R=WOODR.find(x=>x.id===v),P=profGet('wood');if(!R||P.lv<R.lv||p.gold<R.g)return;for(const m in R.m)if((p.mats[m]||0)<R.m[m])return;
  for(const m in R.m)p.mats[m]-=R.m[m];p.gold-=R.g;R.fx(p);profXp('wood',4+R.t*3,'Oduncu');sfx('k:chop2',.6);setTimeout(()=>sfx('k:forge1',.5),180);toast('🪵 '+R.n+' hazır!',true);recalc(p);refreshUI();saveGame();return}
 return _a.apply(this,arguments)}}
// olta ve alet sapı etkileri
{const _fs=fishStart;fishStart=function(sp){_fs.apply(this,arguments);const F=G.fish,r=G.p.rod||0;if(F&&r){F.bh=Math.min(.45,F.bh*(1+r*.1));F.rod=r}}}
{const _ns=nodeStart;nodeStart=function(n){_ns.apply(this,arguments);const g=G.gather,t=G.p.toolT||0;if(g&&t){g.sw*=1-t*.08;g.dur=g.sw*g.S.hits}}}
{const _gf=gatherFinish;gatherFinish=function(n){const t=G.p.toolT||0;_gf.apply(this,arguments);if(t&&Math.random()<t*.04){const K=NODEK[n.k],nm=K.mats[n.tier-1];addMat(nm,1);txt(n.x,n.y-80,'+1 '+nm+' (alet ustalığı)','#ffe9a0',13)}}}
// malzeme ipuçları: ne işe yaradığını söyler
const MATUSE={};NODEK.wood.mats.forEach((m,i)=>MATUSE[m]='Marangozluk (olta, alet sapları, kamp ateşi), tarifle eşya üretimi ve demircide eşya dökümünde kullanılır.');
NODEK.ore.mats.forEach(m=>MATUSE[m]='Tarifle eşya üretimi, güçlendirme taşı, mücevher ve alet saplarında kullanılır.');
NODEK.herb.mats.forEach(m=>MATUSE[m]='Simyada iksir yapımında ve mücevher tariflerinde kullanılır.');
{const _ri=renderInv;renderInv=function(){const r=_ri.apply(this,arguments);try{document.querySelectorAll('#bag .mrow').forEach(e=>{const n=(e.querySelector('span')||{}).textContent;if(MATUSE[n]&&!e.dataset.tx)e.dataset.tx=n+' — '+MATUSE[n]})}catch(e){}return r}}

/* ---------------- 8) SAVAŞ SAHNELERİ: bölgeye göre boyanmış arkaplan + canlı ortam ---------------- */
// [resim, filtre, renk katmanı, ortam türü]
const BBT={meadow:[10,'',null,'fly'],forest:[1,'',null,'fly'],cave:[5,'brightness(.85)','rgba(20,10,40,.25)','dust'],desert:[4,'saturate(1.1)',null,'sand'],
 swamp:[1,'hue-rotate(35deg) saturate(.7) brightness(.75)','rgba(40,70,30,.25)','fog'],canyon:[3,'hue-rotate(-12deg) saturate(1.25) brightness(.95)','rgba(120,40,10,.12)','sand'],
 snow:[2,'',null,'snow'],coast:[3,'hue-rotate(160deg) saturate(.55) brightness(1.05)','rgba(40,90,130,.18)','spray'],cursed:[7,'saturate(.85) brightness(.8)','rgba(60,0,30,.25)','fog'],
 volcano:[5,'hue-rotate(-30deg) saturate(1.6) brightness(.75)','rgba(140,30,0,.28)','ember'],sky:[10,'hue-rotate(-20deg) saturate(.8) brightness(1.15)','rgba(180,210,255,.18)','cloud'],
 crystal:[5,'hue-rotate(170deg) saturate(1.4) brightness(.9)','rgba(20,60,120,.22)','mote'],shadow:[8,'hue-rotate(220deg) saturate(.7) brightness(.6)','rgba(30,0,60,.35)','mote'],
 dragon:[3,'hue-rotate(-25deg) saturate(1.5) brightness(.7)','rgba(120,20,0,.3)','ember'],citadel:[9,'saturate(.8) brightness(.85)','rgba(30,20,40,.2)','dust'],void:[8,'hue-rotate(250deg) saturate(1.3) brightness(.45)','rgba(40,0,80,.4)','void']};
const BBALT={forest:[6,1],cave:[5],desert:[4,3],snow:[2]};
const BBIMG={};function bbImg(i){if(!BBIMG[i]){const im=new Image();im.src='assets/bg/bb'+i+'.png';BBIMG[i]=im}return BBIMG[i]}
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
const BLIVE=mk(VW,VH),BLC=BLIVE.getContext('2d');let AMB=[],AMBK='';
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

/* ---------------- 9) YENİ BÜYÜ / VURUŞ EFEKTLERİ (fx2 atlası) ---------------- */
if(typeof FX2!=='undefined'){for(const k in FX2)FXS[k]=FX2[k];
 Object.assign(EFX,{fire:'n_fire',ice:'n_ice',thun:'n_thun',earth:'n_earth',wind:'n_wind',holy:'n_holy',dark:'n_dark',heal:'n_heal',buff:'n_ring',poison:'n_poison',water:'n_icering',beam:'n_holy',black:'n_darkbolt',fireimp:'n_boom',whiteimp:'n_hit',mage:'n_ring'});
 loadImg&&loadImg('assets/fx2.png');
 const _dff=drawFxFrame;drawFxFrame=function(c,fam,i,x,y,s,alpha,rot){if(!FX2[fam])return _dff.apply(this,arguments);
  const seq=FX2[fam],r=seq[Math.min(seq.length-1,Math.max(0,i|0))];if(!r)return;const im=img('assets/fx2.png');if(!im||!im.complete)return;
  const k=s*.62;c.save();if(alpha!=null)c.globalAlpha*=alpha;c.translate(x,y);if(rot)c.rotate(rot);c.imageSmoothingEnabled=false;
  // yıldırım yukarıdan iner: tabanı hedefe otursun
  const oy=fam==='n_thun'?-r[3]*k*.38:0;c.drawImage(im,r[0],r[1],r[2],r[3],-r[2]*k/2,-r[3]*k/2+oy,r[2]*k,r[3]*k);c.restore()}}
// kritik vuruşta büyük patlama + kısa duraklama hissi
{const _pp=popup;popup=function(u,t){const r=_pp.apply(this,arguments);try{if(G.bt&&/^KRİTİK/.test(String(t)))fxXY('n_crit',unitX(u),unitY(u)-unitH(u)*.5,1.6,.5,1);
  else if(G.bt&&/^\d/.test(String(t))&&u.side==='e'&&Math.random()<.5)fxXY('n_blood',unitX(u)+rnd(-8,8),unitY(u)-unitH(u)*.55,1.4,.4,0)}catch(e){}return r}}

/* ---------------- 10) YETENEK İKONLARI: elle boyanmış büyü ikonları ---------------- */
const PI={fire:['fireball-red','explosion-orange','beam-orange','lighting-fire','wild-orange','explosion-red','needles-fire'],
 ice:['ice-blue','ice-sky','ice-jade','beam-sky','needles-sky','fog-blue'],thun:['lightning-blue','lightning-orange','lighting-royal','lighting-sky','lightning-magenta','lightning-jade'],
 earth:['rock-orange','rock-plain','vines-plain','leaf-orange','rock-acid','vines-jade'],wind:['wind-sky','wind-blue','air-burst-sky','wind-grasp-air','air-burst-air','wind-grasp-sky'],
 holy:['light-sky','light-royal','beam-royal','enchant-royal','light-air-fire','runes-orange'],dark:['evil-eye-red','horror-red','horror-eerie','beam-eerie','rip-magenta','explosion-magenta','wind-grasp-eerie'],
 melee:['slice-orange','slice-sky','slice-spirit','rip-jade','rip-sky','slice-acid'],shoot:['needles-royal','needles-blue','fire-arrows-sky','needles-acid','fire-arrows-royal'],
 cast:['beam-blue','runes-blue','enchant-blue','runes-royal','beam-magenta'],heal:['heal-jade','heal-sky','heal-royal'],revive:['light-air-fire'],scan:['evil-eye-eerie'],
 taunt:['protect-red','protect-orange','shielding-fire'],evade:['haste-sky','haste-royal','haste-fire'],buff:['enchant-orange','enchant-jade','protect-royal','shielding-spirit','enchant-sky','protect-blue'],
 poison:['needles-acid','fog-acid','horror-acid','wild-acid'],aoe:{fire:['explosion-orange','explosion-red'],ice:['fog-blue','ice-sky'],thun:['lightning-orange','lighting-sky'],dark:['explosion-magenta','fog-magenta'],holy:['runes-orange','light-royal'],earth:['wild-orange','rock-sky'],wind:['fog-air','air-burst-sky']}};
const PIHAS=new Set();
function piPick(L,id){const h=hashS(String(id||''));const base=L[h%L.length];const v=1+((h>>>8)%3);const k=base+'-'+v;return k}
{const _si=skillIcon;skillIcon=function(s,style){try{if(s.ic&&!/^attacks\//.test(s.ic))return s.ic;let L;
 if(s.revive)L=PI.revive;else if(s.scan)L=PI.scan;else if(s.heal)L=PI.heal;
 else if(s.buff&&!s.pow){const b=s.buff[0][0];L=b==='taunt'?PI.taunt:b==='evade'?PI.evade:PI.buff}
 else if(s.st&&s.st[0][0]==='poison')L=PI.poison;
 else if(s.el&&s.el!=='phys'){L=s.tgt==='all'&&PI.aoe[s.el]?PI.aoe[s.el]:PI[s.el]}
 else L=style==='shoot'?PI.shoot:style==='cast'?PI.cast:PI.melee;
 if(L)return 'pi:'+piPick(L,s.id||s.n)}catch(e){}return _si.apply(this,arguments)}}
const PIIMG={};function piImg(n){if(!PIIMG[n]){const im=new Image();PIIMG[n]=im;im.onerror=()=>{im._bad=1};im.src='assets/icons/pi/'+n+'.png'}return PIIMG[n]}
function piDraw(c,n,W,H){let im=piImg(n);if(im._bad){im=piImg(n.replace(/-\d$/,'-1'))}if(!im.complete||!im.naturalWidth)return false;
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';const pad=Math.round(W*.04);c.drawImage(im,pad,pad,W-pad*2,H-pad*2);
 // ince çerçeve: koyu kenar + üst ışık
 c.strokeStyle='rgba(0,0,0,.85)';c.lineWidth=Math.max(2,W*.04);c.strokeRect(pad,pad,W-pad*2,H-pad*2);return true}
{const _pi=paintIco;paintIco=function(cn,key){if(key&&key.startsWith('pi:')){const n=key.slice(3),c=cn.getContext('2d');c.clearRect(0,0,cn.width,cn.height);
  if(!piDraw(c,n,cn.width,cn.height)){delete cn.dataset.p;const im=piImg(n);const re=()=>{paintIcons($('ui'))};im.addEventListener('load',re,{once:true});im.addEventListener('error',()=>{piImg(n.replace(/-\d$/,'-1')).addEventListener('load',re,{once:true})},{once:true})}return}
 return _pi.apply(this,arguments)}}
{const _ic=iconCanvas;iconCanvas=function(key,size){if(key&&key.startsWith('pi:')){const k=key+'@'+size;if(ICONC[k])return ICONC[k];const cv=mk(size,size);if(piDraw(cv.getContext('2d'),key.slice(3),size,size))ICONC[k]=cv;return cv}return _ic.apply(this,arguments)}}
// hasar alanda titreme, vuruşta çok kısa donma (darbe hissi)
{const _pp=popup;popup=function(u,t){const r=_pp.apply(this,arguments);try{const bt=G.bt;if(bt&&/^(KRİTİK )?\d/.test(String(t))){u.hs=/^KRİTİK/.test(t)?.32:.2;bt.hstop=Math.max(bt.hstop||0,/^KRİTİK/.test(t)?.1:.05)}}catch(e){}return r}}
// olay sesleri: nadir yaratık, goblin, tüccar, sunak
{const _n=notify;notify=function(kind,t,s){try{if(G.scene==='play'){const S={rare:['k2:rare',.55],gob:['k2:gob',.6],merch:['k2:bag',.6],shrine:['k:holy2',.55],boss:['k:roar2',.6]}[kind];
  if(S){sfx(S[0],S[1]);setTimeout(()=>sfx('k2:event',.45),350)}}}catch(e){}return _n.apply(this,arguments)}}
NTK.look={ic:'✦',c:'#e0a8ff',l:'GARDIROP'};

/* ---------------- 11) BULMACA ODASI: mühür çözülürken arkada dönen rün çemberi ---------------- */
let PZBG=null;
function pzBgOn(){const P=$('pPuz');if(!P)return;let el=$('pzbg');if(!el){el=document.createElement('canvas');el.id='pzbg';el.width=640;el.height=360;$('ui').insertBefore(el,$('ui').firstChild)}
 const S=G.pz||{},T=PZT[S.type]||{c:'#c89cff'};PZBG={t:0,c:T.c,em:[]};el.classList.add('on');document.body.classList.add('pzmode');
 if(!PZBG.raf)(function loop(){if(!PZBG||!$('pPuz').classList.contains('open')){pzBgOff();return}pzBgDraw(el);requestAnimationFrame(loop)})()}
function pzBgOff(){const el=$('pzbg');if(el)el.classList.remove('on');document.body.classList.remove('pzmode');PZBG=null}
function pzBgDraw(cv){const c=cv.getContext('2d'),W=cv.width,H=cv.height,B=PZBG;B.t+=1/60;const t=B.t;c.imageSmoothingEnabled=false;
 const im=bbImg(8);if(im.complete&&im.naturalWidth){c.filter='brightness(.35) saturate(.6)';c.drawImage(im,0,0,W,H);c.filter='none'}else{c.fillStyle='#0a0a12';c.fillRect(0,0,W,H)}
 // nabız gibi atan renkli ışık
 const pulse=.5+.5*Math.pow(Math.sin(t*1.6),8);let g=c.createRadialGradient(W/2,H/2,20,W/2,H/2,W*.55);g.addColorStop(0,hexA(B.c,.16+pulse*.12));g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
 // dönen rün çemberleri
 c.save();c.translate(W/2,H/2);c.globalCompositeOperation='lighter';
 for(const [r,sp,n,a] of [[150,.12,24,.45],[118,-.2,16,.35],[176,-.06,36,.25]]){c.save();c.rotate(t*sp);c.strokeStyle=hexA(B.c,a);c.lineWidth=1;c.beginPath();c.arc(0,0,r,0,TAU);c.stroke();c.beginPath();c.arc(0,0,r-8,0,TAU);c.stroke();
  for(let i=0;i<n;i++){c.save();c.rotate(i/n*TAU);c.translate(0,-r+4);c.fillStyle=hexA(B.c,a+.2*Math.sin(t*3+i));const k=(i*7)%5;
   if(k===0){c.fillRect(-1,-3,2,6);c.fillRect(-3,-1,6,2)}else if(k===1){c.fillRect(-2,-3,1,6);c.fillRect(1,-3,1,6);c.fillRect(-2,-3,4,1)}else if(k===2){c.fillRect(-2,-2,4,1);c.fillRect(-1,-2,1,5);c.fillRect(-2,2,4,1)}else if(k===3){c.fillRect(-2,-3,1,6);c.fillRect(-2,0,4,1)}else{c.fillRect(-2,-2,1,1);c.fillRect(1,-2,1,1);c.fillRect(-1,0,2,1);c.fillRect(-2,2,4,1)}c.restore()}c.restore()}
 // altıgen yıldız
 c.save();c.rotate(-t*.08);c.strokeStyle=hexA(B.c,.22);c.beginPath();for(let i=0;i<7;i++){const a=i/6*TAU*2;const x=Math.cos(a)*112,y=Math.sin(a)*112;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.restore();
 c.restore();
 // yükselen kıvılcımlar
 if(B.em.length<40)B.em.push({x:Math.random()*W,y:H+4,v:10+Math.random()*25,s:Math.random()});
 for(const e of B.em){e.y-=e.v/60;e.x+=Math.sin(t*2+e.s*9)*.3;if(e.y<-4){e.y=H+4;e.x=Math.random()*W}c.fillStyle=hexA(B.c,.35+.5*Math.sin(t*4+e.s*20));c.fillRect(e.x|0,e.y|0,1,1)}
 // zincir gölgeleri ve ağır kenar karanlığı
 g=c.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,W*.62);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+(.75+pulse*.1)+')');c.fillStyle=g;c.fillRect(0,0,W,H)}
function hexA(h,a){const n=parseInt(h.slice(1),16);return 'rgba('+(n>>16&255)+','+(n>>8&255)+','+(n&255)+','+Math.max(0,Math.min(1,a)).toFixed(3)+')'}
{const _op=openPuzzle;openPuzzle=function(pz){const r=_op.apply(this,arguments);setTimeout(()=>{if($('pPuz').classList.contains('open')){pzBgOn();const P=$('pPuz');P.style.setProperty('--pzc',(PZT[(G.pz||pz).type]||{}).c||'#c89cff')}},30);return r}}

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
{const _a=act;act=function(a){const [k,v]=String(a).split(':');
 if(k==='mgskip'){if(MG){const d=MG.done;MG.over=true;$('pMini').classList.remove('open');MG=null;d&&d({ok:false,skip:true})}return}
 if(k==='close'&&v==='pMini'){$('pMini').classList.remove('open');return}
 return _a.apply(this,arguments)}}

// sandıklar: kilit açma
{const _oc=openChest;openChest=function(c){const p=G.p;if(!c||p.opened.includes(c.id)||c.mimic||G._chestBypass)return _oc.apply(this,arguments);
 mgOpen('lock',{pins:c.gold?4:3,diff:Math.min(4,Math.floor((G.zi||0)/4))+(c.gold?1:0),skip:'Zorla aç'},res=>{if(!res)return;if(!res.ok&&!res.skip){toast('Maymuncukların kırıldı, sandık kilitli kaldı. Tekrar deneyebilirsin.');return}
  G._chestBypass=1;try{_oc.call(this,c)}finally{G._chestBypass=0}
  if(res&&res.ok){const lv=G.Z.lv[1],g=Math.round((8+lv*4)*(1+res.q)*(c.gold?2:1));p.gold+=g;let m='+'+g+' altın';if(Math.random()<.35+res.q*.3){const it=genItem(evLv(lv),rollW(c.gold?[0,30,45,20,5,0]:[20,45,25,8,2,0]),undefined,p.cls);giveItem(it);m+=', <span style="color:'+RAR[it.rar].c+'">'+it.name+'</span>'}
   notify('gather','Kilit ustaca açıldı',m.replace(/<[^>]+>/g,''));refreshUI()}})}}
// örs: tarifle üretim ve eşya dökümü
let MGSKIP=false;try{MGSKIP=localStorage.getItem('eld_mgskip')==='1'}catch(e){}
function craftQ(run){if(MGSKIP){run();return}const before=new Set(G.p.bag.map(i=>i.id));mgOpen('forge',{skip:'Hızlı üret'},res=>{run();const q=res&&res.ok?res.q:0;const neu=G.p.bag.filter(i=>!before.has(i.id));
 if(neu.length&&q>=.5){for(const it of neu){const up=q>=.95?2:1;it.enh=(it.enh||0)+up;it.name=(q>=.95?'Kusursuz ':'')+it.name}recalc(G.p);refreshUI();notify('epic',q>=.95?'Kusursuz Döküm!':'Sağlam Döküm','Eşya +'+(q>=.95?2:1)+' güçlendirmeyle çıktı')}})}
{const _a=act;act=function(a){const s=String(a),[k,v,v2]=s.split(':');const p=G.p;
 if(k==='rcraft'&&!G._mgRun){const R=RCPS[s.slice(7)];if(R&&rcpKnown(p,s.slice(7))&&rcpCraftable(p,R)){craftQ(()=>{G._mgRun=1;try{_a.call(this,a)}finally{G._mgRun=0}});return}}
 if(k==='forge'&&!G._mgRun){const t=+v,ore=NODEK.ore.mats[t-1],wd=NODEK.wood.mats[t-1];if((p.mats[ore]||0)>=4&&(p.mats[wd]||0)>=2&&p.gold>=forgeCost(t)){craftQ(()=>{G._mgRun=1;try{_a.call(this,a)}finally{G._mgRun=0}});return}}
 if(k==='craft'&&!G._mgRun){const r=RCP.find(x=>x[0]===v);if(r&&r[2]==='alch'){const P=profGet('alch');if(P.lv>=r[3]&&p.gold>=r[5]&&Object.keys(r[4]).every(m=>(p.mats[m]||0)>=r[4][m])){
   if(MGSKIP){return _a.apply(this,arguments)}mgOpen('brew',{skip:'Hızlı demle'},res=>{G._mgRun=1;try{_a.call(this,a)}finally{G._mgRun=0}if(res&&res.ok&&res.q>=.8){r[6](p);notify('buff','Kusursuz Demleme','Kazan iki kat verdi: '+r[7]);refreshUI()}});return}}}
 return _a.apply(this,arguments)}}

/* ---------------- 13) YETENEK AĞACI: kırık/kristal yok, puanlar seviyeyle gelir ---------------- */
talPts=p=>Math.max(0,p.lvl-4)+Math.floor(Math.max(0,p.lvl-30)/5);
exploreSpawn=(function(_e){return function(){_e.apply(this,arguments);G.shards=[]}})(exploreSpawn);
drawShard=function(){};

/* ---------------- 14) KAMPA DÖNÜŞ: büyü halkası, ışık sütunu, yumuşak ses ---------------- */
{let rcS=false;const _a=act;act=function(a){const r=_a.apply(this,arguments);if(a==='recall'){if(G.recall&&!rcS){rcS=true;sfx('c/single/teleport_1',.45)}else if(!G.recall)rcS=false}return r}
 setInterval(()=>{if(!G.recall)rcS=false},200)}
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
// varışta: parlama, yumuşak çan
{const _ez=enterZone;enterZone=async function(){const r=await _ez.apply(this,arguments);try{if(G.flash!=null)G.flash=Math.max(G.flash||0,.35)}catch(e){}return r}}

/* ---------------- 15) VURUŞ SESLERİ: silah/element sesi + yaratığın kendi sesi ---------------- */
const CV=(dir,arr)=>arr.map(n=>'c/'+dir+'/'+n);
const VOX={
 beast:{hurt:CV('cr1',['grunt_01','grunt_02','grunt_03','barking_01']).concat(['c/single/wolf_monster_6_1']),die:CV('cr1',['howl']).concat(CV('cr2',['die_01','die_02']))},
 boar:{hurt:CV('cr1',['grunt_04','grunt_05','snore']).concat(CV('cr2',['grunt_06','grunt_07'])),die:CV('cr2',['die_03','grunt_08'])},
 slime:{hurt:CV('cr2',['slime_01','slime_02','slime_03','slime_04','slime_05']).concat(CV('cr1',['burble_01','burble_02'])),die:CV('cr2',['slime_06','slime_07','slime_08'])},
 bug:{hurt:CV('cr1',['bug_01','bug_02','bug_03','bug_04']).concat(CV('cr2',['bug_05','bug_06','bug_07'])),die:CV('cr2',['bug_10','bug_11','bug_12','bug_13'])},
 bat:{hurt:CV('cr1',['cute_03','cute_05','scream_01']),die:CV('cr1',['scream_02','cute_08'])},
 golem:{hurt:CV('cr2',['stomp_01']).concat(CV('ogm2',['monster-3','monster-9'])),die:CV('ogm',['monster-5','monster-8'])},
 undead:{hurt:CV('single',['skeleton_sounds_1','skeleton_sounds_2','skeleton_sounds_3','skeleton_sounds_4','bonessoundfx_1']),die:CV('single',['skeleton_sounds_7','skeleton_sounds_8','skeleton_sounds_9'])},
 zombie:{hurt:CV('zsk',['zombieyell1','zombieyell2','zombieyell3','zombieyell4','zombieyell5']),die:CV('zsk',['zombiedeath1','zombiedeath2','zombiedeath3','zombiedeath4'])},
 ghost:{hurt:CV('single',['ghoul_sounds_small_1','ghoul_sounds_small_2','ghoul_sounds_small_3','ghoul_sounds_small_4']),die:CV('single',['ghoul_sounds_small_8','ghoul_sounds_small_9','ghoul_sounds_small_10'])},
 troll:{hurt:CV('cr1',['troll_01','troll_02','troll_03']).concat(CV('single',['troll_roars_0_2'])),die:CV('single',['troll_roars_0_1','troll_roars_0_4'])},
 goblin:{hurt:['n/fsl/Goblin_01','n/fsl/Goblin_03'],die:['n/fsl/Goblin_00','n/fsl/Goblin_04']},
 dragon:{hurt:CV('cr1',['roar_01','roar_02']).concat(CV('cr2',['roar_04'])),die:['n/fsl/Dragon_Growl_00','n/fsl/Dragon_Growl_01']},
 demon:{hurt:CV('ogm',['monster-1','monster-2','monster-3','monster-4']).concat(CV('jal',['monstercreaturesvoicesound001','monstercreaturesvoicesound003'])),die:CV('ogm',['monster-6','monster-7','monster-9','monster-10'])},
 alien:{hurt:CV('cr1',['alien_01','alien_02','alien_03','alien_04']).concat(CV('cr2',['alien_07','alien_08'])),die:CV('cr2',['alien_10','alien_11','alien_12'])},
 plant:{hurt:CV('cr1',['spit_01','spit_02','misc_03']),die:CV('cr1',['spit_03','misc_05'])},
 human_m:{hurt:CV('zsk',['humanyell1','humanyell2','humanyell3','humanyell4','humanyell5']),die:CV('zsk',['humandeath1','humandeath2'])},
 human_f:{hurt:CV('single',['female_hurt_grunts_groans_1_1','female_hurt_grunts_groans_1_2','female_hurt_grunts_groans_1_3','female_hurt_grunts_groans_1_4']),die:CV('single',['female_hurt_grunts_groans_1_6','female_hurt_grunts_groans_1_7'])}};
function voxKind(u){if(u._vk)return u._vk;let k;
 if(u.side==='p'){const sex=u.isP?(G.p.look&&G.p.look.sex):(u.ch&&u.ch.L&&u.ch.L.sex);k=sex==='f'?'human_f':'human_m'}
 else{const d=u.d||{},n=((d.n||'')+' '+(u.type||'')).toLocaleLowerCase('tr'),b=d.b||'';
  k=/goblin/.test(n)?'goblin':/trol|ogre|dev\b/.test(n)?'troll':/iskelet|kemik|skelet|wight/.test(n)||b==='wight'?'undead':/zombi|ceset|hortlak|ghoul|gul/.test(n)?'zombie':
   b==='ghost'||/hayalet|ruh|wraith|tayf|gölge/.test(n)?'ghost':b==='dragon'||/ejder|drake|wyrm/.test(n)?'dragon':b==='slime'||/balçık/.test(n)?'slime':
   ['bee','spider','lurker','worm'].includes(b)||/örümcek|arı|böcek|akrep|solucan/.test(n)?'bug':b==='bat'?'bat':b==='golem'||/golem|taş|kaya/.test(n)?'golem':
   ['wolf','rimehound','bear','deer'].includes(b)||/kurt|tazı|ayı|kaplan|aslan/.test(n)?'beast':['boar','mudboar'].includes(b)||/domuz/.test(n)?'boar':
   ['flower','pumpking'].includes(b)?'plant':b==='eyeball'||/hiçlik|boşluk|göz/.test(n)?'alien':['snake','frogman'].includes(b)?'alien':
   /ork|iblis|şeytan|canavar|hükümdar|lord|kral/.test(n)||u.boss?'demon':d.L?'human_m':'demon'}
 return u._vk=k}
function voiceOf(u,kind){const V=VOX[voxKind(u)];if(!V)return;const L=V[kind]||V.hurt;sfx(pick(L),kind==='die'?.6:.42)}
let _vlast=0;
function hitSound(u,t,el,spec,r){
 // 1) silah / element sesi
 if(el&&el!=='phys')sfx(ELSFX[el],.7);
 else if(u.style==='shoot'||(u.side==='p'&&u.style==='shoot'))sfx('k2:pierce',.7);
 else if(u.style==='cast')sfx('k2:spell',.55);
 else if(u.side==='e'&&!u.d.L)sfx('k2:blunt',.55);                       // pençe, diş, gövde
 else{sfx('k2:sword',.7);if(t.side==='p'||(t.d&&t.d.L))sfx('k:plate1|plate2',.25)}  // metal metale
 // 2) hedefin sesi (her vuruşta değil)
 const now=performance.now();if(now-_vlast>260&&(Math.random()<.6||r.crit)){_vlast=now;setTimeout(()=>voiceOf(t,'hurt'),70)}}
// temel saldırı: silahın elementi görünür olsun
{const _fa=fxAt;fxAt=function(u,kind,s,dy){return _fa.apply(this,arguments)}}

/* ---------------- 16) YETENEK ADINA GÖRE İKON + EFEKT ---------------- */
// [ad deseni, ikon tabanları, efekt]  — ilk eşleşen kazanır; element desenleri adı tamamlar
const SKR=[
 [/diriliş|dirilt|anka/,['light-air-fire'],'n_ring'],
 [/analiz|göz|görü|keşif|gözlem/,['evil-eye-eerie','evil-eye-red'],'n_spark'],
 [/şifa|iyileş|bereket|yenile|merhem|şifalı|tedavi|kutsal su|arın/,['heal-jade','heal-sky','heal-royal'],'n_heal'],
 [/bariyer|kalkan duvar|koruyucu|zırh|duruş|irade|siper|kabuk|direniş/,['protect-blue','protect-royal','shielding-spirit','protect-jade'],'n_shield'],
 [/kışkırt|meydan|alay/,['protect-red','protect-orange'],'n_ring'],
 [/nara|kükreme|öfke|hiddet|savaş çığlığı|odak|güç/,['enchant-red','enchant-orange','haste-fire'],'n_ring'],
 [/zaman|hız|çeviklik|rüzgâr adım|gölge adım|dans|kaçın|sis perde/,['haste-sky','haste-royal','fog-sky'],'n_wind'],
 [/mana|ruh seli|zihin/,['enchant-blue','runes-blue'],'n_icering'],
 [/meteor|kıyamet ateşi|volkan|lav/,['explosion-orange','explosion-red'],'n_boom'],
 [/ejder nefes|ejder|alev nefes/,['fireball-red','explosion-red'],'n_flames'],
 [/ateşli ok|alevli ok/,['fire-arrows','fire-arrows-royal'],'n_firebomb'],
 [/ok yağmuru/,['fire-arrows-sky','needles-royal'],'n_slash'],[/yağmur|su avuc|sel\b|dalga/,['fog-water-air','rip-water','fog-blue'],'n_icering'],
 [/zehir/,['needles-acid','fog-acid','horror-acid'],'n_poison'],
 [/ok\b|oku\b|atış|nişan|mermi/,['needles-royal','needles-blue','needles-sky'],'n_slash'],
 [/kalkan/,['shielding-fire','protect-orange'],'n_crit'],
 [/alev|ateş|yak|kızıl|cehennem|kor/,['fireball-red','beam-orange','wild-orange','lighting-fire'],'n_fire'],
 [/buz|kırağı|don|sıfır|kar\b|ayaz|kış/,['ice-blue','ice-sky','ice-jade'],'n_ice'],
 [/zincir yıldırım|fırtına oku|şimşek|yıldırım|gök gürült|elektrik/,['lightning-blue','lighting-sky','lightning-orange','lighting-royal'],'n_thun'],
 [/toprak|deprem|yer sars|kaya|taş|çamur|sarmaşık|kök/,['rock-orange','rock-plain','vines-plain','vines-jade'],'n_magma'],
 [/kasırga büyü|rüzgâr|hortum|fırtına(?! oku)/,['wind-sky','wind-blue','air-burst-sky','wind-grasp-air'],'n_wind'],
 [/kutsal|ışık|ilahi|yıldız|güneş|nur|hüküm/,['light-sky','light-royal','beam-royal','runes-orange'],'n_holy'],
 [/gölge|karanlık|ölüm|ruh|lanet|kemik|ay\b|kan büyü|hiçlik|boşluk/,['horror-red','horror-eerie','evil-eye-red','beam-eerie','rip-magenta'],'n_dark'],
 [/kan|kesik|hasat|parçala|yarık|deş/,['rip-jade','rip-sky','slice-orange'],'n_slash'],
 [/kasırga|kılıç fırtına|girdap|döner/,['wind-grasp-air','slice-sky'],'n_slash'],
 [/yumruk|tekme|ki\b|avuç|dirsek|diz/,['air-burst-air','air-burst-magenta','slice-spirit'],'n_crit'],
 [/darbe|kıran|ezici|çekiç|topuz|vuruş/,['slice-orange','rock-plain'],'n_crit'],
 [/mızrak|delici|saplama|batır/,['needles-sky','beam-sky','slice-sky'],'n_slash'],
 [/hançer|bıçak|suikast|sinsi/,['slice-acid','rip-jade','slice-spirit'],'n_blood']];
const SKEL={fire:'n_fire',ice:'n_ice',thun:'n_thun',earth:'n_magma',wind:'n_wind',holy:'n_holy',dark:'n_dark'};
function skRule(s){const n=String(s.n||'').toLocaleLowerCase('tr');for(const [re,ic,fx] of SKR)if(re.test(n)){let f=fx;if(s.el&&s.el!=='phys'&&!['n_heal','n_shield','n_ring','n_poison','n_boom','n_flames','n_firebomb'].includes(fx))f=SKEL[s.el]||fx;
 if(s.tgt==='all'&&f==='n_fire')f='n_boom';return{ic,fx:f}}
 if(s.el&&SKEL[s.el])return{ic:null,fx:s.tgt==='all'&&s.el==='fire'?'n_boom':SKEL[s.el]};return null}
for(const id in SKX){const s=SKX[id];const R=skRule(s);if(R){if(R.fx&&s.fx===undefined)s.fx=R.fx;if(R.ic)s._pic=R.ic}}
{const _si=skillIcon;skillIcon=function(s,style){if(s&&s._pic&&!(s.ic&&!/^attacks\//.test(s.ic)))return 'pi:'+piPick(s._pic,s.id||s.n);return _si.apply(this,arguments)}}

/* ---------------- 17) BÖLGE ATMOSFERLERİ: ortam sesi, müzik, element ve durum etkileri ---------------- */
const ATMO={
 meadow:{n:'Esen Bahar',fx:{wind:.1,earth:.05},st:{},amb:'birds',night:'crickets',mus:['field_of_dreams']},
 forest:{n:'Kadim Orman',fx:{earth:.15,fire:-.05},st:{poison:1.25},amb:'birds',night:'crickets',mus:['woodland_fantasy','dark_forest']},
 cave:{n:'Yankılanan Karanlık',fx:{dark:.15,earth:.1,holy:-.1},st:{blind:1.3},amb:'dungeon',mus:['cave_theme']},
 desert:{n:'Kavurucu Sıcak',fx:{fire:.2,ice:-.2},st:{burn:1.35,freeze:.6},amb:'windwoosh',night:'crickets',mus:['caravan','eternal_sands']},
 swamp:{n:'Zehirli Pus',fx:{earth:.1,thun:.1,fire:-.1},st:{poison:1.5,slow:1.25},amb:'swamp',mus:['spooky_dungeon']},
 canyon:{n:'Kızgın Rüzgâr',fx:{wind:.15,earth:.15},st:{bleed:1.25},amb:'windwoosh',mus:['eternal_sands']},
 snow:{n:'Dondurucu Soğuk',fx:{ice:.25,fire:-.15},st:{freeze:1.5,burn:.6},amb:'windwoosh',mus:[]},
 coast:{n:'Tuzlu Rüzgâr',fx:{thun:.2,wind:.1,fire:-.1},st:{stun:1.2},amb:'waves',mus:['path_to_lake_land']},
 cursed:{n:'Lanetli Hava',fx:{dark:.2,holy:-.15},st:{blind:1.2,atkdn:1.3},amb:'dark_ambience-2',mus:['spooky_dungeon']},
 volcano:{n:'Kavrulmuş Toprak',fx:{fire:.3,ice:-.25},st:{burn:1.6,freeze:.5},amb:'fire',mus:[]},
 sky:{n:'İnce Hava',fx:{wind:.25,thun:.15,earth:-.15},st:{},amb:'windwoosh',mus:['mystical_theme']},
 crystal:{n:'Rün Yankısı',fx:{ice:.15,thun:.15,holy:.1},st:{freeze:1.25},amb:'drip',mus:['mystical_theme']},
 shadow:{n:'Gölge Örtüsü',fx:{dark:.3,holy:-.2},st:{blind:1.4},amb:'dark_ambience-1',mus:[]},
 dragon:{n:'Ejder Nefesi',fx:{fire:.25,ice:-.1},st:{burn:1.4},amb:'fire',mus:[]},
 citadel:{n:'Kıyamet Gölgesi',fx:{dark:.15,holy:.15},st:{stun:1.2},amb:'evil_temple',mus:[]},
 void:{n:'Hiçliğin Fısıltısı',fx:{dark:.25,holy:.1,wind:-.1},st:{sleep:1.3},amb:'dark_ambience-4',mus:['winds_of_stories']}};
const atmo=()=>ATMO[(G.Z&&G.Z.theme)||'meadow']||ATMO.meadow;
function atmoTxt(){const A=atmo(),a=[];for(const k in A.fx)a.push(EL[k].n+' '+(A.fx[k]>0?'+':'')+Math.round(A.fx[k]*100)+'%');for(const k in A.st)a.push(ST[k].n+' şansı '+(A.st[k]>1?'+':'')+Math.round((A.st[k]-1)*100)+'%');return a.join(', ')}
// element çarpanı: hava + atmosfer
{const _w=wxMul;wxMul=function(el){let m=_w(el);if((G.scene==='battle'||G.bt)&&!G.rift){const f=atmo().fx[el];if(f)m+=f}return m}}
// durum şansı
{const _as=applySt;applySt=function(t,spec,src){const A=atmo();if(spec&&spec.st&&!G.rift&&Object.keys(A.st).length){const s2=Object.assign({},spec,{st:spec.st.map(([k,ch,d])=>[k,Math.min(.95,ch*(A.st[k]||1)),d])});return _as.call(this,t,s2,src)}return _as.apply(this,arguments)}}
// bölge müziği: eski parçalarla dönüşümlü yeni parçalar
{const _m=music;music=function(name,loop){try{if(G.Z&&name===G.Z.music&&G.scene!=='title'){const L=atmo().mus;if(L&&L.length){const all=[G.Z.music].concat(L);name=all[(G.zi||0)%all.length]}}}catch(e){}return _m.call(this,name,loop)}}
// ortam sesi kanalı
const AMB2={a:null,name:null};
function ambTarget(){if(!G.Z||G.scene==='title'||!G.p)return null;const A=atmo();const night=typeof isNight==='function'&&isNight();return (night&&A.night)?A.night:A.amb}
const AMBV={birds:.28,crickets:.35,windwoosh:.5,waves:.6,fire:.55,swamp:.5,dungeon:.7,drip:.6};
function ambVol(){const base=(AUD.muted||!AUD.unlocked?0:AUD.vol.sfx*.32)*(AMBV[AMB2.name]||.6)*(AMB2.gate==null?1:AMB2.gate);return G.bt?base*.35:document.querySelector('.panel.open')?base*.7:base}
setInterval(()=>{const want=ambTarget();if(want!==AMB2.name){const old=AMB2.a;AMB2.name=want;AMB2.a=null;if(old){const f=setInterval(()=>{old.volume=Math.max(0,old.volume-.04);if(old.volume<=.01){old.pause();clearInterval(f)}},60)}
  if(want){const a=new Audio('assets/amb/'+want+'.ogg');a.loop=true;a.volume=0;AMB2.a=a;a.play().catch(()=>{})}}
 const a=AMB2.a;if(a){if(a.paused&&AUD.unlocked&&!AUD.muted)a.play().catch(()=>{});const tv=ambVol();a.volume+=(tv-a.volume)*.15}},150);
// arayüz: bölge kutusunda atmosfer
{const _u=updHUD;updHUD=function(){const r=_u.apply(this,arguments);try{const z=$('zlv');if(z&&G.Z){let e=$('zatm');if(!e){e=document.createElement('div');e.id='zatm';z.parentNode.appendChild(e)}const A=atmo(),tx=A.n+' — '+atmoTxt();if(e.dataset.k!==tx){e.dataset.k=tx;e.textContent='◈ '+A.n;e.dataset.tx='Bölge atmosferi: '+tx}}}catch(e){}return r}}
// bölgeye girerken atmosfer bilgisi
{const _ez=enterZone;enterZone=async function(){const r=await _ez.apply(this,arguments);try{feed('<span style="color:#c9e0a0">◈ Atmosfer: '+atmo().n+'</span> — '+atmoTxt())}catch(e){}return r}}

/* ---------------- 18) OLAYLAR KORUNUR: aynı bölgeye dönüşte yeniden kurulmaz, bölge değişiminde saklanır ---------------- */
const ZKEEP={};
{const _st=startTrans;startTrans=function(zi,where){
  // kampa dönüş (aynı bölge): bölgeyi baştan kurma, sadece ışınla
  if(zi===G.zi&&where==null&&G.W&&G.scene==='play'){$('fade').classList.add('on');G.trans={t:0,zi,where,done:true,local:1};
   setTimeout(()=>{const p=G.p,W=G.W;p.x=W.camp.x;p.y=W.camp.y+70;p.dest=null;p.target=null;p.pend=null;pushOut(p,12);G.cam.x=p.x-VW/ZOOM/2;G.cam.y=p.y-VH/ZOOM/2;
    for(const e of G.enemies)if(e.st==='chase'){e.st='ret';e.alert=0}
    setTimeout(()=>{$('fade').classList.remove('on');G.trans=null;sfx('n/fsl/Spell_01',.3);try{for(let i=0;i<3;i++)setTimeout(()=>ring(p.x,p.y-14,36+i*16,'rgba(170,210,255,.8)',.5),i*120);burst(p.x,p.y-14,'#cfe6ff',22,160,.8,2.5)}catch(e){}},250)},420);return}
  return _st.apply(this,arguments)}}
{const _ez=enterZone;enterZone=async function(zi){const old=G.zi;try{if(G.W&&old!=null&&old!==zi&&G.p){ZKEEP[old]={t:G.p.play||0,events:(G.events||[]).slice(),en:(G.enemies||[]).filter(e=>!e.dead&&(e.d.rare||e.d.evt||e.inv)),gob:G.evtGob}}}catch(e){}
 const r=await _ez.apply(this,arguments);
 try{const K=ZKEEP[zi];if(K&&G.p&&(G.p.play-K.t)<900){for(const ev of K.events)if(!G.events.includes(ev))G.events.push(ev);
   for(const e of K.en)if(!G.enemies.some(x=>x.type===e.type&&x.d.rare&&e.d.rare)){e.st='idle';e.x=e.hx;e.y=e.hy;G.enemies.push(e)}if(K.gob&&!K.gob.e.dead)G.evtGob=K.gob}delete ZKEEP[zi]}catch(e){}
 return r}}

/* ---------------- 19) DEMİRCİ: örs başında güçlendirme sahnesi ---------------- */
let ENHA=null; // animasyon durumu
function enhList(p){return SLOTS.map(s=>p.eq[s]).filter(Boolean).concat(p.bag.filter(it=>it.rar>=1))}
function enhStageHTML(p){const L=enhList(p);let sel=L.find(i=>i.id===G.enhSel)||L[0];if(!sel)return '<p class="mt">Güçlendirilecek eşya yok.</p>';G.enhSel=sel.id;
 const stones=p.mats['Güçlendirme Taşı']||0,charm=p.mats['Koruma Tılsımı']||0,dust=p.mats['Şans Tozu']||0;
 const mx=sel.enh>=ENHMAX,c=enhCost(sel),ns=enhStones(sel),ch=enhChance(sel,G.enhDust&&dust>0),risk=sel.enh>=7;
 let h='<div class="enhw"><div class="enhl">'+L.map(it=>'<button class="enhi'+(it.id===sel.id?' on':'')+'" data-act="enhsel:'+it.id+'">'+itemCell(it,'x')+'<span><b style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</b><small>'+(it.enh>=ENHMAX?'Azami':'+'+(it.enh||0)+' → +'+((it.enh||0)+1)+' · %'+Math.round(enhChance(it,G.enhDust&&dust>0)*100))+'</small></span></button>').join('')+'</div>';
 h+='<div class="enhs"><div class="anvil"><canvas id="enhcv" width="300" height="190"></canvas><div class="enhit">'+itemCell(sel,'x')+'</div></div>'+
  '<div class="enhn" style="color:'+RAR[sel.rar].c+'">'+esc(sel.name)+'</div><div class="enhlv"><b>+'+(sel.enh||0)+'</b><i>➜</i><b class="nx">'+(mx?'MAKS':'+'+((sel.enh||0)+1))+'</b></div>'+
  (mx?'<p class="mt">Bu eşya en yüksek seviyede.</p>':'<div class="enhch"><div class="ebar"><i style="width:'+Math.round(ch*100)+'%"></i></div><span>Başarı şansı <b>%'+Math.round(ch*100)+'</b>'+(risk?' · <em>başarısızlıkta 1 kademe düşer</em>':' · başarısızlıkta eşya korunur')+'</span></div>'+
  '<div class="enhcost"><span class="'+(stones>=ns?'':'dn')+'">'+icoHTML('mat_orb',20)+ns+' / '+stones+' taş</span><span class="'+(p.gold>=c?'':'dn')+'">'+fmtN(c)+' altın</span></div>'+
  '<div class="enhopt"><button class="chip'+(G.enhDust?' sel':'')+'" data-act="enhopt:dust"'+(dust?'':' disabled')+'>'+icoHTML('mat_silk',18)+' Şans Tozu ×'+dust+' <small>+%10</small></button><button class="chip'+(G.enhProt?' sel':'')+'" data-act="enhopt:prot"'+(charm?'':' disabled')+'>'+icoHTML('n_cross_gold_red',18)+' Koruma Tılsımı ×'+charm+' <small>düşmeyi önler</small></button></div>'+
  '<button class="btn big gold enhgo" data-act="enh2:'+sel.id+'"'+(p.gold<c||stones<ns?' disabled':'')+'>GÜÇLENDİR</button>')+'</div></div>';
 return h}
{const _sh=smithHTML;smithHTML=function(){const tab=G.smithTab||'bas';let h=_sh.apply(this,arguments);if(tab!=='bas')return h;const i=h.indexOf('</div>')+6;return h.slice(0,i)+enhStageHTML(G.p)}}
function enhCanvas(){const cv=$('enhcv');if(!cv)return;const c=cv.getContext('2d'),W=300,H=190,A=ENHA,t=performance.now()/1000;c.imageSmoothingEnabled=false;c.clearRect(0,0,W,H);
 // örs
 const ax=W/2,ay=132;c.fillStyle='#1a1410';c.fillRect(ax-70,ay+22,140,10);c.fillStyle='#3a3e48';c.fillRect(ax-62,ay-8,124,18);c.fillRect(ax-30,ay+10,60,14);c.fillRect(ax-48,ay+22,96,8);c.fillStyle='#5a606c';c.fillRect(ax-62,ay-8,124,3);c.fillRect(ax+62,ay-6,14,6);
 // kor ışığı
 const glow=A&&A.ph==='hit'?.5+.5*Math.sin(t*20):.25+.1*Math.sin(t*2);let g=c.createRadialGradient(ax,ay-30,4,ax,ay-30,90);g.addColorStop(0,'rgba(255,170,60,'+glow*.5+')');g.addColorStop(1,'rgba(255,120,20,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
 if(!A)return;const k=(t-A.t0);
 if(A.ph==='hit'){// çekiç
  const n=Math.floor(k/.32),ph=(k%.32)/.32,up=ph<.7?ph/.7:1-(ph-.7)/.3;const hx=ax+36,hy=ay-44-up*40;c.save();c.translate(hx,hy);c.rotate(-.6+up*.9);c.fillStyle='#6b4524';c.fillRect(-2,0,4,38);c.fillStyle='#8a909c';c.fillRect(-12,-8,24,12);c.fillStyle='#c8ced8';c.fillRect(-12,-8,24,2);c.restore()}
 for(const s of A.sp){s.x+=s.vx/60;s.y+=s.vy/60;s.vy+=320/60;s.l-=1/60;if(s.l>0){c.fillStyle=s.c;c.fillRect(s.x|0,s.y|0,s.s,s.s)}}A.sp=A.sp.filter(s=>s.l>0);
 if(A.ph==='res'){const q=Math.min(1,k/.5);
  if(A.res==='ok'){c.globalCompositeOperation='lighter';for(let i=0;i<16;i++){const a=i/16*TAU+k;c.strokeStyle='rgba(255,220,120,'+(1-q)+')';c.lineWidth=2;c.beginPath();c.moveTo(ax+Math.cos(a)*20*q,ay-40+Math.sin(a)*20*q);c.lineTo(ax+Math.cos(a)*90*q,ay-40+Math.sin(a)*90*q);c.stroke()}c.globalCompositeOperation='source-over'}
  if(A.res==='down'){c.fillStyle='rgba(200,30,20,'+(.4*(1-q))+')';c.fillRect(0,0,W,H);c.strokeStyle='#ff5a3a';c.lineWidth=2;c.beginPath();c.moveTo(ax-8,ay-70);c.lineTo(ax+4,ay-50);c.lineTo(ax-6,ay-38);c.lineTo(ax+6,ay-20);c.stroke()}
  if(A.res==='fail'){c.fillStyle='rgba(120,120,130,'+(.5*(1-q))+')';for(let i=0;i<8;i++){c.beginPath();c.arc(ax+Math.cos(i)*30*q,ay-40-q*20+Math.sin(i*2)*10,10*(1-q*.5),0,TAU);c.fill()}}}}
setInterval(()=>{if($('enhcv'))enhCanvas()},33);
function enhSparks(n,col){const A=ENHA;if(!A)return;for(let i=0;i<n;i++)A.sp.push({x:150+rnd(-10,10),y:118,vx:rnd(-140,140),vy:rnd(-220,-60),l:rnd(.3,.7),c:pick(col),s:rnd(1,3)|0})}
{const _a=act;act=function(a){const [k,v]=String(a).split(':');const p=G.p;
 if(k==='enhsel'){G.enhSel=v;refreshUI();return}
 if(k==='enhopt'){const r=_a.apply(this,arguments);refreshUI();return r}
 if(k==='enh2'){if(ENHA)return;const it=findItem(v);if(!it)return;const c=enhCost(it),ns=enhStones(it);if(p.gold<c||(p.mats['Güçlendirme Taşı']||0)<ns)return;
  const box=$('enhcv')&&$('enhcv').closest('.anvil');ENHA={t0:performance.now()/1000,ph:'hit',sp:[]};const btn=document.querySelector('.enhgo');if(btn)btn.disabled=true;
  [0,320,640].forEach((ms,i)=>setTimeout(()=>{sfx(i===2?'k:anvil':'k:forge1|forge2',.6);enhSparks(i===2?26:14,['#ffe9a0','#ffc84a','#ffffff','#ff9a3a']);if(box){box.classList.remove('thump');void box.offsetWidth;box.classList.add('thump')}},ms+250));
  setTimeout(()=>{const before=it.enh||0;G._muteSfx=1;try{enhance(v)}finally{G._muteSfx=0}const after=it.enh||0;const res=after>before?'ok':after<before?'down':'fail';
   ENHA.ph='res';ENHA.res=res;ENHA.t0=performance.now()/1000;
   if(res==='ok'){sfx('n/lvlup/glassbell',.6);enhSparks(30,['#fff4c0','#ffd04a','#ffffff']);if(after>=10)sfx('n/lvlup/orchestra',.5)}
   else if(res==='down'){sfx('k:explode',.45);setTimeout(()=>sfx('n/fsl/Trap_01',.5),120)}else{sfx('k:fail',.6);sfx('n/fsl/Trap_00',.4)}
   const stage=document.querySelector('.enhs');if(stage){stage.classList.remove('rok','rdown','rfail');void stage.offsetWidth;stage.classList.add('r'+res)}
   setTimeout(()=>{ENHA=null;refreshUI()},1100)},1250);return}
 return _a.apply(this,arguments)}}
{const _s=sfx;sfx=function(){if(G._muteSfx)return;return _s.apply(this,arguments)}}

/* ---------------- 20) MÜCEVHER ATÖLYESİ: yeni tasarım, ses ve parıltı ---------------- */
const pgem=(t,q,sz)=>'<i class="pgem q'+q+'" style="--gc:'+GEMT[t].c+';font-size:'+(sz||1)+'em"><b></b></i>';
gemHTML=function(){const p=G.p,sel=G.gemSel,EQ=gemSlots();
 const names=[...new Set(Object.keys(p.mats).filter(k=>gemParse(k)&&p.mats[k]>0).concat(Object.keys(EQ)))].sort((x,y)=>{const a=gemParse(x),b=gemParse(y);return GEMPREF.indexOf(a[0])-GEMPREF.indexOf(b[0])||b[1]-a[1]});
 const items=SLOTS.map(s=>p.eq[s]).filter(Boolean);
 const empty=items.reduce((n,it)=>{for(let i=0;i<(it.sock||0);i++)if(!(it.gems&&it.gems[i]))n++;return n},0),bagN=Object.keys(p.mats).filter(k=>gemParse(k)&&p.mats[k]>0).reduce((n,k)=>n+p.mats[k],0);
 const canMerge=names.some(k=>{const g=gemParse(k);return g[1]<4&&(p.mats[k]||0)+(EQ[k]||[]).length>=3});
 let h='<div class="gemtools"><button class="btn sm gold" data-act="gemall"'+(empty&&bagN?'':' disabled')+'>◆ Boş yuvalara tak'+(empty?' ('+empty+')':'')+'</button><button class="btn sm" data-act="gemmergeall"'+(canMerge?'':' disabled')+'>⬆ Hepsini birleştir</button><button class="btn sm ghost" data-act="gemoutall"'+(Object.keys(EQ).length?'':' disabled')+'>◇ Hepsini çıkar</button></div>';
 h+='<div class="gemw"><div class="gemitems"><h5>Kuşanılan Eşyalar</h5>';
 for(const it of items){const ms=maxSock(it);h+='<div class="gitem">'+itemCell(it,'x')+'<div class="gin"><b style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</b><div class="gsocks">';
  for(let i=0;i<(it.sock||0);i++){const g=it.gems&&it.gems[i],on=sel&&sel.id===it.id&&sel.i===i;
   h+=g?'<button class="gsock full" data-gs="'+it.id+':'+i+'" data-act="gemout:'+it.id+':'+i+'" data-tx="'+gemName(g[0],g[1])+' · +'+gemVal(g[0],g[1],it.ilvl)+(GEMT[g[0]].flat?'%':'')+' '+STN[GEMT[g[0]].k]+' · çıkarmak için tıkla">'+pgem(g[0],g[1],1.3)+'</button>':'<button class="gsock'+(on?' on':'')+'" data-gs="'+it.id+':'+i+'" data-act="gemsel:'+it.id+':'+i+'" data-tx="Boş yuva · seçip sağdan mücevher tak"><i class="emp"></i></button>'}
  for(let i=(it.sock||0);i<ms;i++)h+='<span class="gsock lockd" data-tx="Kapalı yuva"></span>';
  if(!ms)h+='<small class="mt">Bu eşyada yuva olamaz</small>';
  h+='</div></div>'+((it.sock||0)<ms?'<button class="btn sm" data-act="sockadd:'+it.id+'"'+(p.gold<sockCost(it)||(p.mats['Güçlendirme Taşı']||0)<3?' disabled':'')+'>Yuva aç<small>'+fmtN(sockCost(it))+' · 3 taş</small></button>':'')+'</div>'}
 h+='</div><div class="gempouch"><h5>Mücevher Kesesi</h5>'+(sel?'<p class="gsel">Seçili yuvaya takmak için bir mücevhere tıkla.</p>':'')+'<div class="ggrid">';
 if(!names.length)h+='<p class="mt">Henüz mücevherin yok. Elitler, nadir yaratıklar, bosslar, bulmacalar ve zindanlar düşürür.</p>';
 for(const k of names){const [t,q]=gemParse(k),n=p.mats[k]||0,e=(EQ[k]||[]).length,tot=n+e;
  h+='<div class="gcard'+(sel&&n>0?' can':'')+'" data-gk="'+k+'"'+(sel&&n>0?' data-act="gemput:'+k+'"':'')+'>'+pgem(t,q,1.9)+'<b style="color:'+GEMT[t].c+'">'+k+'</b><small>+'+gemVal(t,q,p.lvl)+(GEMT[t].flat?'%':'')+' '+STN[GEMT[t].k]+'</small><span class="gcnt">×'+n+(e?' <i>+'+e+' takılı</i>':'')+'</span>'+
   (q<4?'<div class="gm3">'+[0,1,2].map(i=>'<span class="'+(i<tot?'on':'')+'"></span>').join('')+'</div>'+(tot>=3?'<button class="btn sm" data-act="gemmerge:'+k+'"'+(p.gold<gemMergeCost(q)?' disabled':'')+'>Birleştir · '+fmtN(gemMergeCost(q))+'</button>':''):'<small class="gmax">En yüksek kalite</small>')+'</div>'}
 return h+'</div></div></div>'};
{const _a=act;act=function(a){const [k,v,v2]=String(a).split(':');const before=k.startsWith('gem')||k==='sockadd'?JSON.stringify(SLOTS.map(s=>G.p.eq[s]&&G.p.eq[s].gems)):null;
 if(before){G._muteSfx=1;let r;try{r=_a.apply(this,arguments)}finally{G._muteSfx=0}
  const fx=(sel,cls)=>setTimeout(()=>{document.querySelectorAll(sel).forEach(e=>{e.classList.remove(cls);void e.offsetWidth;e.classList.add(cls)})},40);
  if(k==='gemput'){sfx('k:gem',.7);sfx('n/fsl/Spell_00',.3);const s=G._lastSel;fx('.gsock.full','pop')}
  else if(k==='gemsel'){sfx('k:ui_click2',.4);G._lastSel=v+':'+v2}
  else if(k==='gemout'){sfx('k:gem2',.5)}
  else if(k==='gemmerge'||k==='gemmergeall'){sfx('k:gem',.6);setTimeout(()=>sfx('n/lvlup/glassbell',.55),180);fx('.gcard','flash')}
  else if(k==='gemall'){sfx('k:gem',.6);setTimeout(()=>sfx('k:gem2',.5),120);fx('.gsock.full','pop')}
  else if(k==='gemoutall'){sfx('k:gem2',.5)}
  else if(k==='sockadd'){sfx('k:anvil',.55);setTimeout(()=>sfx('k:gem2',.5),160);fx('.gsock:not(.lockd)','pop')}
  return r}
 return _a.apply(this,arguments)}}

/* ---------------- 21) YOLDAŞ GÖREVLERİ KALDIRILDI (yoldaşlar Yıldız Sunağı'ndan çağrılır) ---------------- */
for(const id in QS)if(QS[id].ally){QS[id].min=9999;QS[id]._off=1}
{const _ez=enterZone;enterZone=async function(){const r=await _ez.apply(this,arguments);try{G.npcs=G.npcs.filter(n=>n.role!=='ally');const p=G.p;for(const id in p.q)if(QS[id]&&QS[id].ally)delete p.q[id];renderTracker()}catch(e){}return r}}
// imleç: yürünemeyen yerin üstünde "geçilmez" imleci
setInterval(()=>{try{const cv=document.querySelector('canvas#c,canvas#game,#cv');const m=G.mouse;if(!cv||!m||G.scene!=='play'||!G.W)return;const bad=blockedAt(m.wx,m.wy,6);cv.style.cursor=bad?'not-allowed':''}catch(e){}},120);

/* ---------------- 22) HUD: saat minimapin üstünde, minimap yakınlaştırma, açıklamalı düğmeler, yeni görev paneli ---------------- */
function hudSetup(){const tr=$('tr'),ck=$('clock'),ring=tr&&tr.querySelector('.mmring');if(!tr||!ring)return;
 if(ck&&ck.parentNode!==tr||ck&&ck.nextElementSibling!==ring)tr.insertBefore(ck,ring);
 if(!ring.querySelector('.mmz')){ring.insertAdjacentHTML('beforeend','<div class="mmz"><button data-act="mmz:-1" data-tx="Yakınlaştır">+</button><button data-act="mmz:1" data-tx="Uzaklaştır">−</button></div>');
  $('mm').addEventListener('wheel',e=>{e.preventDefault();act('mmz:'+(e.deltaY>0?1:-1))},{passive:false})}
 const mb=tr.querySelector('.mmbtns');if(mb&&!mb._v63){mb._v63=1;mb.innerHTML=[['map','mat_map','Bölge Haritası','M','Bölgenin tamamı, yollar, kamp, görev hedefleri'],['bes','mat_horn','Yaratık Rehberi','B','Karşılaştığın yaratıklar, zayıflıkları ve ganimetleri'],['ach','h_crown_gold','Başarımlar','J','Kazandığın ve kazanabileceğin başarımlar'],['recall','orb_purple','Kampa Dön','H','3 saniye hareketsiz kal, kampa ışınlan']]
  .map(([a,ic,n,k,d])=>'<button class="rb2" data-act="'+a+'" data-tx="'+n+' ('+k+') — '+d+'">'+icoFill(ic)+'<em>'+k+'</em></button>').join('')}}
setInterval(()=>{try{if(G.scene==='play')hudSetup()}catch(e){}},500);
{const _a=act;act=function(a){const [k,v]=String(a).split(':');if(k==='mmz'){G.mmSpan=Math.max(58,Math.min(112,(G.mmSpan||80)*(+v>0?1.15:.87)));return}return _a.apply(this,arguments)}}
const QKIND={kill:'⚔',col:'✋',chest:'⬚',boss:'☠',talk:'✉'};
renderTracker=function(){try{syncCol()}catch(e){}if(!G.p)return;const p=G.p,allQ=Object.keys(p.q).filter(id=>QS[id]&&!QS[id]._off),ids=allQ.filter(id=>QS[id].z===G.zi).slice(0,5),oth=allQ.filter(id=>QS[id].z!==G.zi).length;
 let h='<div class="trh"><b>Görevler</b><span>'+ids.length+(oth?' · +'+oth+' başka bölgede':'')+'</span></div>';
 if(!ids.length)h+='<div class="trq empty">'+(oth?'Bu bölgede görevin yok. ':'')+'Şehirde ve köylerde <b class="ex">!</b> işaretli kişilerle konuş.</div>';
 for(const id of ids){const q=QS[id],s=p.q[id],ok=qReady(id),k=Math.min(1,s.n/q.n);
  h+='<div class="trq'+(ok?' done':'')+'" data-act="quest"><i class="qk">'+(ok?'✓':QKIND[q.kind]||'◆')+'</i><div class="qb"><b>'+q.t+'</b><span>'+(ok?'Görevi veren kişiye dön':qShort(id))+'</span><div class="qbar"><i style="width:'+(k*100)+'%"></i><em>'+Math.min(s.n,q.n)+' / '+q.n+'</em></div></div></div>'}
 $('tracker').innerHTML=h};
// alt menü: gruplanmış, ikonlu, kısayol rozetli
const HUDM3=[['inv','Karakter','C','c_plate_iron'],['skills','Yetenekler','K','tome2'],['team','Takım','T','s_crusader'],'|',['quest','Görevler','L','mat_scroll'],['map','Harita','M','mat_map'],['bes','Yaratıklar','B','mat_horn'],['ach','Başarımlar','J','h_crown_gold'],'|',['recall','Kampa Dön','H','orb_purple'],['menu','Menü','Esc','ring_gold']];
function barSetup(){const b=$('bar');if(!b||b._v63)return;b._v63=1;b._v2=1;b.className='mnubar3';
 b.innerHTML=HUDM3.map(m=>m==='|'?'<span class="msep"></span>':'<button class="mb3'+(m[0]==='recall'?' rc':'')+'" data-act="'+m[0]+'" data-tx="'+m[1]+' ('+m[2]+')"><span class="mi">'+icoFill(m[3])+'</span><b>'+m[1]+'</b><em>'+m[2]+'</em></button>').join('')}
setInterval(()=>{try{barSetup();const map={inv:'pInv',skills:'pSkills',team:'pTeam',quest:'pQuest',map:'pMap',bes:'pBes',ach:'pAch',menu:'pMenu'};document.querySelectorAll('#bar .mb3').forEach(x=>{const id=map[x.dataset.act];x.classList.toggle('on',!!(id&&$(id)&&$(id).classList.contains('open')))})}catch(e){}},300);

/* ---------------- 23) YETENEK ÖĞRENME: yumuşak ses + kart parıltısı ---------------- */
for(const fn of ['learnSkill','learnPs']){const _f=window[fn];if(typeof _f!=='function')continue;window[fn]=function(id){const p=G.p,before=JSON.stringify([p.sk,p.ps]);G._muteSfx=1;let r;try{r=_f.apply(this,arguments)}finally{G._muteSfx=0}
 if(JSON.stringify([p.sk,p.ps])!==before){sfx('n/virix/Item2A',.5);setTimeout(()=>{document.querySelectorAll('.scard.sel,.sdet,.trdet').forEach(e=>{e.classList.remove('learned');void e.offsetWidth;e.classList.add('learned')})},40)}return r}}

/* ---------------- 24) BÖLGE HARİTASI: pusula gülü ve lejant ---------------- */
{const _dz=drawZoneMap;drawZoneMap=function(){const r=_dz.apply(this,arguments);try{const cv=$('zmap'),c=cv.getContext('2d'),W2=cv.width,H2=cv.height;
 // pusula
 const x=W2-58,y=58;c.save();c.translate(x,y);c.fillStyle='rgba(10,8,6,.55)';c.beginPath();c.arc(0,0,40,0,TAU);c.fill();c.strokeStyle='#c9a24b';c.lineWidth=1.5;c.beginPath();c.arc(0,0,34,0,TAU);c.stroke();
 for(let i=0;i<4;i++){c.save();c.rotate(i*Math.PI/2);c.fillStyle=i===0?'#e8504a':'#e8d8a8';c.beginPath();c.moveTo(0,-30);c.lineTo(6,0);c.lineTo(-6,0);c.closePath();c.fill();c.restore()}
 c.font='bold 11px Cinzel,serif';c.textAlign='center';c.fillStyle='#f0d48a';c.fillText('K',0,-38+4);c.restore();
 // lejant
 const L=[['#ffd04a','●','Kamp'],['#ffe27a','!','Görev'],['#e8c070','▣','Sandık'],['#9ad0ff','◆','Bulmaca'],['#7ac8ff','≈','Balık'],['#ff6a5a','☠','Boss'],['#c9a24b','➜','Geçit']];
 const lx=14,ly=H2-14-L.length*16;c.fillStyle='rgba(10,8,6,.72)';c.fillRect(lx-6,ly-16,104,L.length*16+12);c.strokeStyle='#6a5228';c.strokeRect(lx-6.5,ly-16.5,104,L.length*16+12);
 c.font='12px "Alegreya Sans",sans-serif';c.textAlign='left';L.forEach(([col,ic,n],i)=>{c.fillStyle=col;c.fillText(ic,lx,ly+i*16);c.fillStyle='#e8dcc0';c.fillText(n,lx+18,ly+i*16)})}catch(e){}return r}}

/* ---------------- 25) PORTRE: baş ve omuzlar daireyi tam doldursun ---------------- */
setInterval(()=>{try{const p=G.p,cv=$('pav');if(!p||!p.ch||!cv||G.scene==='title')return;const c=cv.getContext('2d'),W=cv.width;c.clearRect(0,0,W,W);c.save();c.beginPath();c.arc(W/2,W/2,W/2,0,TAU);c.clip();
 const g=c.createRadialGradient(W*.45,W*.35,4,W/2,W/2,W*.6);g.addColorStop(0,'#3a4460');g.addColorStop(1,'#10131e');c.fillStyle=g;c.fillRect(0,0,W,W);c.imageSmoothingEnabled=false;
 const S=2.5;drawChar(c,p.ch,'walk',2,0,W/2,W*.5+40*S-9*S,S,{});c.restore()}catch(e){}},700);

/* ---------------- 26) SAVAŞA GİRİŞ: kamera itişi + kılıç çizgisi + piksel çözülme ---------------- */
let TRSEED=null;
drawTransFx=function(c){const T=G.transFx;if(!T||!T.snap)return;const k=T.t/T.dur;if(k>=1){G.transFx=null;TRSEED=null;return}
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
 c.restore()};
// giriş sesi: tek, temiz çekiş sesi
{let lastT=0;setInterval(()=>{const T=G.transFx;if(T&&T.snap&&T!==lastT){lastT=T;sfx('k:unsheathe',.55);setTimeout(()=>sfx('k2:sword',.4),260)}},50)}
// mini oyunları atla kutucuğu (zanaatkâr ve demirci ekranlarında)
function mgSkipHTML(){return '<label class="mgsk" data-tx="Açıkken simya, eşya dökümü ve tarifle üretim mini oyunsuz, doğrudan yapılır (bonus şansı olmadan)."><input type="checkbox" data-act="mgskiptog"'+(MGSKIP?' checked':'')+'> Mini oyunları atla</label>'}
{const _ch=craftHTML;craftHTML=function(){const h=_ch.apply(this,arguments);return mgSkipHTML()+h}}
{const _a=act;act=function(a){if(a==='mgskiptog'){MGSKIP=!MGSKIP;try{localStorage.setItem('eld_mgskip',MGSKIP?'1':'0')}catch(e){}refreshUI();return}return _a.apply(this,arguments)}}

/* ---------------- 27) GECE YARATIKLARI: yalnızca gece dolaşan türler ---------------- */
const NGT={ghost:'Ay Işığı Hayaleti',frostghost:'Ayaz Gecesi Ruhu',fghost:'Kor Gecesi Hayaleti',seaghost:'Sis Feneri Ruhu',shade:'Gece Gölgesi',shade2:'Yıldızsız Gece',bloodbat:'Gece Kan Emicisi',direwolf:'Ay Kurdu',shspider:'Gece Dokumacısı',voideye:'Gece Gözcüsü',wraith:'Gece Feryatçısı',cbat:'Ay Yarasası'};
const NGPOOL={meadow:['ghost','bloodbat','direwolf'],forest:['direwolf','shspider','ghost','cbat'],cave:['shade','cbat','shspider'],desert:['fghost','cbat','shade'],swamp:['wraith','shspider','bloodbat'],canyon:['direwolf','cbat','fghost'],
 snow:['frostghost','direwolf','cbat'],coast:['seaghost','bloodbat','wraith'],cursed:['wraith','shade','bloodbat'],volcano:['fghost','shade','cbat'],sky:['voideye','ghost','cbat'],crystal:['shade','voideye','frostghost'],
 shadow:['shade2','wraith','voideye'],dragon:['fghost','shade','bloodbat'],citadel:['wraith','shade2','bloodbat'],void:['shade2','voideye','wraith']};
for(const t in NGT)if(EN[t]){const s=EN[t];EN['ng_'+t]=Object.assign({},s,{n:NGT[t],hf:((s.hf||'')+' hue-rotate(200deg) saturate(1.4) brightness(.82) contrast(1.15)').trim(),xp:(s.xp||1)*1.45,atk:(s.atk||1)*1.12,hp:(s.hp||1)*1.1,ngt:1,rare:0})}
nightSpawn=function(){const Z=G.Z,W=G.W;if(!Z||!W)return;const pool=(NGPOOL[Z.theme]||NGPOOL.meadow).filter(t=>EN['ng_'+t]);if(!pool.length)return;const n=5+Math.floor(G.zi/5);let k=0;
 for(let t=0;k<n&&t<500;t++){const x=rnd(400,WZ.w-400),y=rnd(300,WZ.h-300);if(blockedAt(x,y,16)||Math.hypot(x-W.camp.x,y-W.camp.y)<W.camp.r+500)continue;
  const type='ng_'+pick(pool),e=makeMapEnemy(type,x,y,Math.min(Z.lv[1]+2,zoneLvl(x,y)+2),Math.random()<.35);e.night=1;try{monPre(e.d)}catch(er){}G.enemies.push(e);k++}
 feed('<b style="color:#9a8aff">☾ Gece çöktü.</b> '+pool.map(t=>NGT[t]).join(', ')+' ortaya çıktı. Gece öldürmeleri +%25 TP verir.',1)};
// bölgeye gece girilirse de çıksınlar
{const _ez=enterZone;enterZone=async function(){const r=await _ez.apply(this,arguments);try{if(isNight()&&!G.enemies.some(e=>e.night))nightSpawn()}catch(e){}return r}}

/* ---------------- 28) BOSS SAVAŞLARI: daha sert, daha karanlık, daha gürültülü ---------------- */
{const _nf=newFoe0;newFoe0=function(type,lvl,elite,added){const f=_nf.apply(this,arguments);if(f&&f.boss){f.maxHp=Math.round(f.maxHp*1.3);f.hp=f.maxHp;f.atk=Math.round(f.atk*1.1);f.def=Math.round(f.def*1.08)}return f}}
// boss sahnesi: nabız gibi atan kızıl ışık, yükselen kor, kararan kenarlar
{const _bb=battleBg;battleBg=function(){const cvb=_bb.apply(this,arguments);try{const bt=G.bt;if(bt&&bt.boss&&cvb&&cvb.getContext){const c=cvb===BLIVE?BLC:null;if(c){const t=G.t,boss=bt.foes&&bt.foes[0],low=boss&&boss.hp/boss.maxHp<.5;
  const pulse=.5+.5*Math.pow(Math.sin(t*(low?3.2:2)),6);let g=c.createRadialGradient(VW/2,VH*.6,VH*.25,VW/2,VH*.55,VW*.7);c.fillStyle='rgba(60,0,10,'+(.16+pulse*.08)+')';c.fillRect(0,0,VW,VH);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.55,'rgba(40,0,0,.25)');g.addColorStop(1,'rgba('+(low?140:100)+',0,0,'+(.6+pulse*.3)+')');c.fillStyle=g;c.fillRect(0,0,VW,VH);
  for(let i=0;i<70;i++){const x=(i*97+Math.sin(t+i)*30+t*(18+i%5*6))%VW,y=VH-((t*(30+i%7*9)+i*53)%VH);c.fillStyle=i%3?'rgba(255,120,40,.75)':'rgba(255,210,120,.8)';const z=i%4?2:3;c.fillRect(x|0,y|0,z,z)}}}}catch(e){}return cvb}}
// boss sesi ve sarsıntı
{let bossAnn=null;setInterval(()=>{const bt=G.bt;if(!bt||!bt.boss){bossAnn=null;return}if(bossAnn!==bt){bossAnn=bt;setTimeout(()=>{sfx('c/single/troll_roars_0_1',.7);G.shake=Math.max(G.shake||0,10)},600)}},200)}
{const _pp=popup;popup=function(u,t){const r=_pp.apply(this,arguments);try{const bt=G.bt;if(bt&&bt.boss&&u&&u.side==='p'&&/^(KRİTİK )?\d/.test(String(t))){G.shake=Math.max(G.shake||0,6);if(Math.random()<.5)voiceOf(bt.foes[0],'hurt')}
  if(bt&&bt.boss&&u&&u.boss&&/öfkeyle|kükredi|çatladı/i.test(String(t))){G.flash=.5}}catch(e){}return r}}
// boss can çubuğu (ekranın üstünde, sıranın altında)
setInterval(()=>{const bt=G.bt,ui=$('bt');let el=$('bossbar');if(!bt||!bt.boss||!ui){if(el)el.remove();return}const b=bt.foes.find(f=>f.boss)||bt.foes[0];if(!b)return;
 if(!el){el=document.createElement('div');el.id='bossbar';el.innerHTML='<b></b><div class="bb"><i class="lag"></i><i class="hp"></i><span></span></div>';ui.appendChild(el)}
 const k=Math.max(0,b.hp/b.maxHp);el.querySelector('b').textContent='☠ '+b.name+' · Sv '+b.lvl;el.querySelector('.hp').style.width=(k*100)+'%';const lag=el.querySelector('.lag');lag.style.width=Math.max(k*100,parseFloat(lag.style.width||100)-1.2)+'%';
 el.querySelector('span').textContent=fmtN(Math.ceil(b.hp))+' / '+fmtN(b.maxHp);el.classList.toggle('enr',k<.5)},60);

/* ---------------- 29) AŞÇILIK: balık ve yaratık etinden yemekler ---------------- */
PROFN.cook='Aşçılık';
const MEAT=['Av Eti','Yaban Bifteği','Canavar Eti','Ejder Eti','Kadim Yaratık Eti'];
const MEATK=['beast','boar','bat','dragon','alien','troll','plant'];
{const _rd=rollDrops;rollDrops=function(f){const r=_rd.apply(this,arguments);try{if(f&&!f.added&&f.d&&!G.rift){const vk=voxKind(f);if(MEATK.includes(vk)&&vk!=='plant'){const ch=f.boss?1:f.elite?.6:.32;if(Math.random()<ch){const t=Math.min(5,Math.max(1,(vk==='dragon'?4:nodeTier())));const n=MEAT[t-1],q=f.boss?3:1;addMat(n,q);feed('<span style="color:#e0a070">🍖 +'+q+' '+n+'</span>')}}}}catch(e){}return r}}
const fishBy=r=>FISH.filter(f=>f[1]===r).map(f=>f[0]);
function fishHave(p,minR,maxR){let n=0;for(const f of FISH)if(f[1]>=minR&&f[1]<=(maxR==null?minR:maxR))n+=p.mats[f[0]]||0;return n}
function fishTake(p,minR,maxR,n){const L=FISH.filter(f=>f[1]>=minR&&f[1]<=(maxR==null?minR:maxR)).sort((a,b)=>a[2]-b[2]);for(const f of L){while(n>0&&(p.mats[f[0]]||0)>0){p.mats[f[0]]--;n--}}}
// [ad, seviye, malzemeler(et/ot), balık şartı [minNadirlik,maxNadirlik,adet], altın, etki, açıklama]
const COOKR=[
 ['Közde Balık',1,{},[0,0,2],5,p=>{p.hp=p.maxHp;mapBuff('def',.1,600,'Közde Balık')},'Canın dolar · 10 dk +%10 savunma'],
 ['Avcı Güveci',1,{'Av Eti':2,'Gümüşyaprak':1},null,8,p=>mapBuff('atk',.12,600,'Avcı Güveci'),'10 dk +%12 saldırı'],
 ['Deniz Ziyafeti',6,{},[1,2,1],20,p=>mapBuff('xp',.2,900,'Deniz Ziyafeti'),'15 dk +%20 TP'],
 ['Kızarmış Yaban Bifteği',10,{'Yaban Bifteği':3},null,40,p=>mapBuff('atk',.18,900,'Kızarmış Yaban Bifteği'),'15 dk +%18 saldırı'],
 ['Baharatlı Balık Çorbası',12,{'Kanotu':2},[0,1,3],40,p=>{p.hp=p.maxHp;if(p.cls!=='warrior')p.mp=p.maxMp;mapBuff('def',.18,900,'Baharatlı Balık Çorbası')},'Can dolar · 15 dk +%18 savunma'],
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
function doCook(R,q){const p=G.p;for(const m in R[2])p.mats[m]-=R[2][m];if(R[3])fishTake(p,R[3][0],R[3][1],R[3][2]);p.gold-=R[4];R[5](p);profXp('cook',4+R[1]/3,'Aşçılık');dailyAdd('craft',1);
 sfx('n/fsl/Inventory_Open_00',.5);setTimeout(()=>sfx('k:bubble',.5),200);if(q>=.8&&p.buff){p.buff.t=Math.round(p.buff.t*1.5);toast('Kusursuz pişirme! Etki süresi %50 uzadı.',true)}
 toast('🍲 '+R[0]+' hazır: '+R[6],true);recalc(p);refreshUI();saveGame()}
{const _a=act;act=function(a){const [k,v]=String(a).split(':');if(k==='cook'){const p=G.p,R=COOKR[+v];if(!R||!cookOk(p,R))return;
  if(MGSKIP){doCook(R,0);return}mgOpen('brew',{skip:'Hızlı pişir',title:'Ocak Başı',desc:'Ateşi basılı tutarak harla, bırakarak kıs. İbreyi yeşil bölgede tutarsan yemek kusursuz olur.'},res=>{doCook(R,res&&res.ok?res.q:0)});return}
 return _a.apply(this,arguments)}}

/* ---------------- 30) YARATIK REHBERİ: bölge bölge ---------------- */
function besZoneList(zi){const Z=ZONES[zi];const L=[];const add=(k,tag)=>{if(EN[k]&&!L.some(x=>x[0]===k))L.push([k,tag])};
 Z.mons.forEach(k=>add(k,''));(Z.rare||[]).forEach(k=>add(k,'rare'));(Z.fbs||[]).forEach(f=>add(f.key,'fb'));add(Z.boss,'boss');(NGPOOL[Z.theme]||[]).forEach(t=>add('ng_'+t,'night'));return L}
renderBes=function(){const p=G.p;p.bes=p.bes||{};const zi=G.besZ!=null?G.besZ:G.zi;const seenN=k=>p.bes[k]&&(p.bes[k].seen||p.bes[k].k);
 let h='<div class="besw"><div class="besz"><div class="bsum"><b>'+mTotal(p)+' ★</b><small>Av Ustalığı · +%'+(mBonus(p)*100).toFixed(1)+' saldırı</small></div>';
 ZONES.forEach((Z,i)=>{const L=besZoneList(i),n=L.filter(x=>seenN(x[0])).length,vis=(p.visited||[]).includes(i)||i===G.zi;
  h+='<button class="bzb'+(i===zi?' on':'')+(vis?'':' lock')+'" data-act="besz:'+i+'"><b>'+(vis?Z.name:'???')+'</b><small>Sv '+Z.lv[0]+'–'+Z.lv[1]+' · '+n+'/'+L.length+'</small><i style="width:'+(n/L.length*100)+'%"></i></button>'});
 h+='</div><div class="besr"><h4>'+ZONES[zi].name+' <small>'+ZONES[zi].lore+'</small></h4>';
 const groups=[['','Bölge yaratıkları'],['night','☾ Gece yaratıkları'],['rare','★ Nadir yaratıklar'],['fb','☠ Saha bossları'],['boss','♛ Bölge bossu']];
 for(const [tag,title] of groups){const L=besZoneList(zi).filter(x=>x[1]===tag);if(!L.length)continue;h+='<h5>'+title+'</h5><div class="besg2">';
  for(const [k] of L){const d=EN[k],b=p.bes[k]||{},seen=seenN(k),known=(b.k||0)>=1||b.sc,st=mStars(k);
   h+='<div class="bc2'+(seen?'':' unk')+(tag?' t_'+tag:'')+'"><canvas width="96" height="96" data-bes2="'+k+'"></canvas><div class="bci"><b>'+(seen?d.n:'???')+'</b>'+
    (seen?'<span class="bst">'+'★'.repeat(st)+'<i>'+'☆'.repeat(3-st)+'</i></span><small>Yenilen: '+(b.k||0)+(d.mat?' · '+d.mat[0]:'')+'</small><div class="bwr"><span>Zayıf</span>'+(known?((d.weak||[]).map(e=>pxi(e)).join('')||'—'):'?')+'<span>Dirençli</span>'+(known?((d.res||[]).map(e=>pxi(e)).join('')||'—'):'?')+'</div>':'<small>Henüz karşılaşmadın</small>')+'</div></div>'}
  h+='</div>'}
 $('besBody').innerHTML=h+'</div></div>';
 $$('#besBody canvas[data-bes2]').forEach(cn=>{const d=EN[cn.dataset.bes2],g=cn.getContext('2d'),seen=seenN(cn.dataset.bes2);monPre(d).then(()=>{const s=Math.min(1.6,80/Math.max(monH(d,1),monW(d,1)));g.clearRect(0,0,96,96);drawMon(g,d,48,90,s,-1,{t:0});if(!seen){g.save();g.globalCompositeOperation='source-atop';g.fillStyle='#0a0c14';g.fillRect(0,0,96,96);g.restore()}}).catch(()=>{})})};
{const _a=act;act=function(a){const [k,v]=String(a).split(':');if(k==='besz'){G.besZ=+v;renderBes();return}if(a==='bes'){G.besZ=null}return _a.apply(this,arguments)}}

/* ---------------- 31) TAKIM / YOLDAŞLAR: canlı karakterler, diziliş sahnesi ---------------- */
const TSP={};function allySp(id){if(TSP[id])return TSP[id].sp;const A=ALLY[id];TSP[id]={sp:null};preloadLook(A.look).then(()=>Promise.all(lookVids(A.look).map(v=>IMG[LPCSHEET(v)]&&IMG[LPCSHEET(v)].p))).then(()=>{TSP[id].sp=charSprite(A.look)}).catch(()=>{});return null}
const ROLEIC={'Şifacı':'✚','Kalkan':'⛨','Tank':'⛨','Büyücü':'✦','Okçu':'➶','Suikastçı':'⚔','Savaşçı':'⚔','Destek':'❖'};
{const _rt=renderTeam;renderTeam=function(){const p=G.p,tab=G.teamTab||'col';if(tab!=='col')return _rt.apply(this,arguments);
 const sl=allySlots(p);let h='<div class="tabs"><button class="tab on" data-act="teamtab:col">Yoldaşlar ('+Object.keys(p.allies).length+')</button><button class="tab" data-act="teamtab:pull">★ Yıldız Sunağı</button></div>';
 // diziliş sahnesi
 h+='<div class="tform"><div class="tfh"><b>Savaş Dizilişi</b><small>'+p.team.length+' / '+sl+' yuva'+(sl<3?' · Sv '+(sl<2?30:55)+'\'te yeni yuva':'')+'</small></div><div class="tslots">';
 h+='<div class="tslot hero"><canvas class="tanim" width="96" height="112" data-hero="1"></canvas><b>'+esc(p.name||'Kahraman')+'</b><small>Sen</small></div>';
 for(let i=0;i<Math.max(sl,p.team.length);i++){const id=p.team[i];if(id){const A=ALLY[id],r=A.rar||4;h+='<div class="tslot" style="--gc:'+GSTAR[r].c+'"><canvas class="tanim" width="96" height="112" data-ally2="'+id+'"></canvas><b style="color:'+GSTAR[r].c+'">'+A.n.split(' ')[0]+'</b><small>'+A.role+'</small><button class="tx" data-act="team:'+id+'" data-tx="Takımdan çıkar">✕</button></div>'}
  else h+='<div class="tslot empty"><i>+</i><small>Boş yuva</small></div>'}
 h+='</div></div>';
 if(p.lvl<GLVL)h+='<p class="tnote">Çağrılmış yoldaşlar Sv '+GLVL+'\'ten itibaren savaşa katılır.</p>';
 const f=G.teamF||0;h+='<div class="tabs sm">'+[[0,'Tümü'],[3,'3★'],[4,'4★'],[5,'5★'],[6,'6★']].map(([k,n])=>'<button class="tab'+(f===k?' on':'')+'" data-act="teamf:'+k+'">'+n+'</button>').join('')+'</div><div class="tgrid2">';
 const ids=Object.keys(p.allies).filter(id=>!f||(ALLY[id].rar||4)===f).sort((a,b)=>(p.team.includes(b)-p.team.includes(a))||((ALLY[b].rar||4)-(ALLY[a].rar||4))||((p.allies[b].asc||0)-(p.allies[a].asc||0)));
 if(!ids.length)h+='<p class="mt">Henüz yoldaşın yok. Yıldız Sunağı\'nda çağırma yap.</p>';
 for(const id of ids){const A=ALLY[id],on=p.team.includes(id),s=allyStats(id,p.lvl),a=p.allies[id],asc=a.asc||0,r=A.rar||4,c=ascCost(id,asc,p);
  h+='<div class="tc2 r'+r+(on?' on':'')+'" style="--gc:'+GSTAR[r].c+'"><div class="tcv"><canvas class="tanim" width="96" height="112" data-ally2="'+id+'"></canvas>'+(on?'<em>TAKIMDA</em>':'')+'</div><div class="tci"><h6 style="color:'+GSTAR[r].c+'">'+A.n+'</h6><div class="tst">'+starsHTML(id,a)+'</div>'+
   '<div class="trl"><span>'+(ROLEIC[A.role]||'◆')+' '+A.role+'</span>'+(A.el?'<span style="color:'+GEL[A.el][1]+'">'+pxi(A.el)+' '+GEL[A.el][0]+'</span>':'')+'</div>'+
   '<div class="tbar hp"><i style="width:'+Math.min(100,a.hp/s.maxHp*100)+'%"></i><span>Can '+fmtN(Math.round(a.hp))+' / '+fmtN(s.maxHp)+'</span></div><div class="tbar at"><span>Saldırı '+fmtN(s.atk)+'</span></div>'+
   '<div class="tsk">'+A.sk.map(k=>'<span class="'+(k.lv<=p.lvl?'':'lock')+'" data-tx="'+esc(k.n+' — '+(k.d||'')+(k.lv>p.lvl?' (Sv '+k.lv+')':''))+'">'+k.n+'</span>').join('')+'</div>'+
   '<div class="tbtns"><button class="btn sm'+(on?'':' gold')+'" data-act="team:'+id+'">'+(on?'Takımdan Çıkar':'Takıma Al')+'</button>'+(A.gacha?(asc>=GMAXASC?'<span class="ok">✦ Azami</span>':'<button class="btn sm" data-act="gasc:'+id+'"'+((a.cp||0)<c.cp||p.gold<c.gold?' disabled':'')+'>✦'+(asc+1)+' <small>'+(a.cp||0)+'/'+c.cp+' · '+fmtN(c.gold)+'</small></button>'):'')+'</div></div></div>'}
 $('teamBody').innerHTML=h+'</div>'}}
// canlı çizim döngüsü
setInterval(()=>{const P=$('pTeam');if(!P||!P.classList.contains('open'))return;const t=performance.now()/1000;
 P.querySelectorAll('canvas.tanim').forEach((cv,i)=>{const c=cv.getContext('2d');c.imageSmoothingEnabled=false;c.clearRect(0,0,96,112);
  // zemin
  c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(48,100,26,7,0,0,TAU);c.fill();
  const sp=cv.dataset.hero?(G.p.ch):allySp(cv.dataset.ally2);if(!sp)return;const hover=cv.closest(':hover');const anim=hover?'walk':'walk',fr=hover?1+Math.floor(t*9+i)%8:0;
  const bob=hover?0:Math.round(Math.sin(t*2+i)*1);drawChar(c,sp,anim,2,fr,48,104+bob,1.6,{})})},70);

/* ---------------- 32) BAŞARIMLAR: kategoriler ve madalyalar ---------------- */
const ACHC=[['all','Tümü'],['kesif','Keşif',/^(z\d|zall|vs10|mnt)/],['savas','Savaş',/^(k\d|b\d|b24|r\d|wb|inv|reac|ms100|bty)/],['gelisim','Gelişim',/^(sk\d|lv|sub|awk|tal|e1|leg|myt|set|rich)/],['yoldas','Yoldaşlar',/^(g\d|g5s|g6s|gasc|g20|allies)/],['zanaat','Zanaat ve Macera',/^(cr|fish|pz|dg|tw|dly|q\d)/]];
renderAch=function(){const p=G.p,cat=G.achCat||'all',got=Object.keys(p.ach).length,tot=ACH.length,pct=Math.round(got/tot*100);
 const inCat=(id,c)=>c==='all'||(ACHC.find(x=>x[0]===c)[2]||/./).test(id);
 let h='<div class="achh"><div class="achring" style="--p:'+pct+'"><b>'+got+'</b><small>/ '+tot+'</small></div><div><b class="achtt">Kahramanlık Defteri</b><p class="mt">Her başarım altın verir; zor olanlar ayrıca benzersiz bir eşya ve Yıldız Kristali kazandırır.</p></div></div>';
 h+='<div class="tabs sm">'+ACHC.map(([k,n])=>{const L=ACH.filter(a=>inCat(a[0],k));return '<button class="tab'+(cat===k?' on':'')+'" data-act="achcat:'+k+'">'+n+' <small>'+L.filter(a=>p.ach[a[0]]).length+'/'+L.length+'</small></button>'}).join('')+'</div><div class="achg2">';
 const L=ACH.filter(a=>inCat(a[0],cat)).sort((a,b)=>(!!p.ach[b[0]])-(!!p.ach[a[0]]));
 for(const [id,n,f,d] of L){const g=p.ach[id],R=ACHR[id];h+='<div class="ac2'+(g?' got':'')+'"'+(R?' style="--rc:'+RAR[R[0]].c+'"':'')+'><i class="medal">'+(g?'★':'☆')+'</i><div><b>'+n+'</b><small>'+d+'</small>'+(R?'<small class="rw">Ödül: '+R[1]+'</small>':'')+(g?'<small class="dt">'+new Date(g).toLocaleDateString('tr-TR')+'</small>':'')+'</div></div>'}
 $('achBody').innerHTML=h+'</div>'};
{const _a=act;act=function(a){const [k,v]=String(a).split(':');if(k==='achcat'){G.achCat=v;renderAch();return}return _a.apply(this,arguments)}}

/* ---------------- 33) YETENEK İKONLARI v2: adına birebir uyan simgeler ---------------- */
// fiziksel / silah yetenekleri: Wesnoth adlandırılmış saldırı ikonları; büyüler: elle boyanmış büyü ikonları
const SKW=[
 [/alev kılıc|ateş kılıc|yanan kılıç/,'sword-flaming'],[/kutsal kılıç|ışık kılıc/,'sword-holy'],[/zehirli hançer|zehirli bıçak/,'dagger-thrown-poison-human'],
 [/zehirli ok|zehir oku/,'dagger-thrown-poison-orcish'],[/buz oku|ayaz oku/,'bow-elven-magic'],[/ateşli ok|alevli ok/,'bow-elven-magic'],
 [/ok yağmuru|çoklu atış|ok fırtına/,'bow-elven'],[/delici ok|ölümcül atış|keskin nişan|nişancı|isabet/,'crossbow-human'],[/kör edici ok/,'bow-short'],[/rüzgâr oku|fırtına oku|ok\b|oku\b|atış/,'bow'],
 [/kalkan|siper|blok|savuş/,'heater-shield'],[/omuz|hücum|bodoslama|çarpma|toslama|boğa/,'ram'],[/tekme|ayak|tepme/,'foot-boot'],
 [/yumruk|avuç|dirsek|diz\b|ki\b|ki darbe|vuruş zinciri/,'fist-human'],[/kafa kıran|kemik kıran|ezici|parçala|çekiç|tokmak/,'hammer'],[/topuz|gürz/,'mace-spiked'],
 [/zincir(?! yıldırım)/,'mace-and-chain'],[/kırbaç/,'whip'],[/ağ\b|tuzak|kement/,'net'],[/balta/,'battleaxe'],[/tırpan|hasat/,'scythe'],
 [/mızrak|delici|saplama|batır|şiş/,'spear'],[/kargı|süvari|mızrak hücum/,'lance'],[/bıçak yelpaze|fırlat/,'dagger-thrown-human'],[/hançer|bıça|suikast|sinsi|arkadan/,'dagger-human'],[/dürt|süpür|savur|tutuş|uç\b/,'glaive'],
 [/kasırga(?! büyü)|kılıç fırtına|girdap|döner|dans/,'greatsword-human'],[/kan|kesik|yarık|yarma|biç/,'saber-human'],[/pençe|tırmık/,'claws'],[/ısırık|diş/,'fangs-animal'],
 [/nara|kükreme|haykırış|çığlık/,'wail'],[/öfke|hiddet|çılgın|kudur/,'frenzy'],];
const SKWM=[[/yıldırım|şimşek|gök gürült|elektrik|statik/,'lightning'],[/ateş topu|alev topu|meteor|kor\b|ateş|alev/,'fireball'],[/buz|kırağı|don|ayaz|sıfır|kar\b/,'iceball'],
 [/toprak|deprem|kaya|taş|yer sars/,'crush-wose'],[/sarmaşık|kök|diken|orman/,'entangle'],[/kum|toz/,'sand-storm'],[/ışın|ışık|kutsal|ilahi|güneş/,'lightbeam'],[/yağmur|su\b|sel\b|dalga/,'waterspray'],
 [/lanet|uğursuz/,'curse'],[/gölge|karanlık|ölüm|ruh|kemik|hiçlik/,'dark-missile'],[/göz|analiz|bakış/,'gaze'],[/peri|yıldız/,'faerie-fire'],[/zehir|veba/,'staff-plague']];
{const _si=skillIcon;skillIcon=function(s,style){try{if(s&&s.ic&&!/^attacks\//.test(s.ic))return s.ic;const n=String(s.n||'').toLocaleLowerCase('tr');const has=k=>MAN.icons&&MAN.icons['attacks/'+k];
  const isSpell=s.el&&s.el!=='phys'&&(style==='cast'||!/kılı[çc]|ok\b|oku|mızrak|balta|hançer|bıça|yumruk|tekme|darbe|kalkan|ucu/.test(n));
  // destek büyüleri ve iyileşme: boyalı ikonlar (Wesnoth'ta karşılığı yok)
  if(s.revive||s.heal&&!s.pow||(s.buff&&!s.pow)||s.scan)return _si.apply(this,arguments);
  if(!isSpell){for(const [re,k] of SKW)if(re.test(n)&&has(k))return 'attacks/'+k}
  for(const [re,k] of SKWM)if(re.test(n)&&has(k))return 'attacks/'+k;
  if(!isSpell){for(const [re,k] of SKW)if(re.test(n)&&has(k))return 'attacks/'+k}
  if(s.pow&&!isSpell){const D={warrior:'sword-steel',lancer:'spear',monk:'fist-human',rogue:'dagger-human',ranger:'bow',cleric:'mace',druid:'staff-green',mage:'staff-magic'};const c=G.p&&G.p.cls;if(c&&D[c]&&has(D[c]))return 'attacks/'+D[c]}
 }catch(e){}return _si.apply(this,arguments)}}

/* ---------------- 34) ENVANTER: anatomik yuvalar, boş yuva silüetleri, dayanıklılık çubukları ---------------- */
const SLSIL={helm:'M5 11V7a5 5 0 0 1 10 0v4h-2V8H7v3z',amulet:'M4 3l6 7 6-7M10 10v2m-2 2a2 2 0 1 0 4 0a2 2 0 1 0-4 0',chest:'M5 3h3l2 2 2-2h3l3 4-3 2v8H5V9L2 7z',gloves:'M6 17V9l-2-3 2-1 2 3V3h2v5V2h2v6V3h2v8l2-2 1 2-3 6z',
 legs:'M5 2h10v6l-2 10h-3l-0-8-0 8H7L5 8z',boots:'M5 2h5v10l6 3v3H4v-4z',ring:'M10 5a5 5 0 1 0 0.01 0M10 8a2 2 0 1 0 .01 0',weapon:'M15 2l3 0 0 3-9 9 2 2-2 2-2-2-3 3-1-1 3-3-2-2 2-2 2 2z',offhand:'M10 2l7 3v5c0 5-4 7-7 8-3-1-7-3-7-8V5z'};
const silSVG=s=>'<svg viewBox="0 0 20 20" class="sil"><path d="'+SLSIL[s]+'"/></svg>';
function eqSlotHTML(p,s){const it=p.eq[s];let h='<div class="eq2'+(it?' has r'+it.rar:'')+'" data-slot="'+s+'">';
 h+=it?itemCell(it,'selq:'+s):'<div class="cell empty" data-act="selq:'+s+'" data-tx="'+SLOTN[s]+' · boş">'+silSVG(s)+'</div>';
 h+='<div class="eqi"><span class="eqn">'+SLOTN[s]+'</span>'+(it?'<b style="color:'+RAR[it.rar].c+'">'+esc(it.name)+(it.enh?' +'+it.enh:'')+'</b>':'<b class="emp">—</b>');
 if(it&&it.dur!=null&&it.mdur){const k=Math.max(0,it.dur/it.mdur);h+='<div class="dur2" data-tx="Dayanıklılık '+Math.ceil(it.dur)+' / '+it.mdur+(k<.25?' · demircide tamir ettir':'')+'"><i style="width:'+(k*100)+'%;background:'+(k>.5?'#6ac04a':k>.25?'#e0b040':'#e04a3a')+'"></i></div>'}
 return h+'</div></div>'}
{const _ri=renderInv;renderInv=function(){const r=_ri.apply(this,arguments);try{const p=G.p;
  $('eqL').innerHTML=['helm','amulet','chest','gloves'].map(s=>eqSlotHTML(p,s)).join('');
  $('eqR').innerHTML=['legs','boots','ring'].map(s=>eqSlotHTML(p,s)).join('');
  let b=$('eqB');if(!b){b=document.createElement('div');b.id='eqB';$('eqR').parentNode.appendChild(b)}b.innerHTML=['weapon','offhand'].map(s=>eqSlotHTML(p,s)).join('');
  // kask düğmesi yeni yuvaya
  const hs=document.querySelector('#eqL .eq2[data-slot="helm"]');if(hs&&!hs.querySelector('.helmeye'))hs.insertAdjacentHTML('beforeend','<button class="helmeye'+(p.showHelm===false?' off':'')+'" data-act="helmtog3" data-tx="'+(p.showHelm===false?'Kask gizli · göstermek için tıkla':'Kask görünür · gizlemek için tıkla')+'">'+(p.showHelm===false?'◌':'◉')+'</button>')
 }catch(e){}return r}}

setInterval(()=>{if(AMB2.name==='birds'||AMB2.name==='crickets'){AMB2.cyc=((AMB2.cyc||0)+1)%60;AMB2.gate=AMB2.cyc<22?1:AMB2.cyc<26?(26-AMB2.cyc)/4:AMB2.cyc>56?(AMB2.cyc-56)/4:0}else AMB2.gate=null},1000);

/* =======================================================================
   MODULE: js/features/skills/talent-tree-generator.js
   ======================================================================= */
/* ==== Eldoria 7.0: Büyük Yetenek Ağacı (eğitmen yok, her şey ağaçtan) ==== */

/* ---------- 1) YENİ YETENEKLER (Sv 68 ve 84 dal zirveleri) ---------- */
const NEWSK={
 warrior:{arm:[['Kılıç Ustasının Yemini',68,'one',{pow:3.2,critB:25,st:[['bleed',.9,3]]},'Kusursuz bir kesişle derin yara açar.'],['Bin Kesik Sanatı',84,'one',{pow:1.1,hits:5,st:[['defdn',.6,3]]},'Göz kırpmadan beş kesik.']],
  fury:[['Kan Fırtınası',68,'all',{pow:2.2,el:'fire',st:[['burn',.7,3]]},'Öfkesi alev olup yayılır.'],['Savaş Tanrısının Hiddeti',84,'self',{buff:[['atkup',5],['haste',5],['critup',5]]},'Durdurulamaz bir öfkeye bürünür.']],
  prot:[['Demir Kale',68,'allies',{buff:[['shield',4],['defup',4],['regen',3]]},'Takımı çelik bir kaleye alır.'],['Ölümsüz Muhafız',84,'self',{buff:[['taunt',4],['shield',5],['defup',5],['regen',5]]},'Hiçbir darbe onu yıkamaz.']]},
 mage:{fire:[['Anka Alevi',68,'all',{pow:2.3,el:'fire',st:[['burn',.9,3]]},'Küllerinden doğan alevli kuş düşmanları yakar.'],['Cehennem Kapısı',84,'all',{pow:3,el:'fire',bonus:['burn',1.4]},'Yanan düşmanlara ×1.4 cehennem ateşi.']],
  frost:[['Buzul Mezarı',68,'one',{pow:3.4,el:'ice',st:[['freeze',.6,1]]},'Hedefi buzdan bir mezara gömer.'],['Sonsuz Kış',84,'all',{pow:2.4,el:'ice',st:[['slow',1,3],['freeze',.3,1]]},'Dünyayı bitmeyen bir kışa boğar.']],
  arc:[['Zaman Durdurma',68,'allies',{buff:[['haste',4],['focus',4]],mpgain:.2},'Zamanı büker, takım hızlanır.'],['Yıldız Yağmuru',84,'all',{pow:2.8,el:'holy',st:[['defdn',.7,3]]},'Yıldızlar gökten kopar.']]},
 ranger:{mark:[['Kalp Avcısı',68,'one',{pow:4.2,critB:30},'Kalbe nişanlanmış tek ok.'],['Gök Delen Ok',84,'one',{pow:2,hits:3,el:'thun'},'Şimşek gibi üç ok.']],
  beast:[['Sürü Uluması',68,'all',{pow:1.8,el:'earth',st:[['poison',.9,4]]},'Sürüyü çağırır, zehirli dişler saldırır.'],['Yırtıcı Kasırga',84,'all',{pow:2.7,el:'wind',bonus:['poison',1.35]},'Zehirlilere ×1.35 rüzgâr yırtığı.']],
  surv:[['Sis Perdesi',68,'allies',{buff:[['evade',4],['haste',3]]},'Takımı sise gizler.'],['Usta Tuzakçı',84,'all',{pow:1.8,st:[['stun',.45,1],['slow',1,3]]},'Gizli tuzaklar art arda patlar.']]},
 rogue:{assn:[['Kara Mühür',68,'one',{pow:3.6,st:[['poison',1,5]]},'Ölümcül zehri kana mühürler.'],['Sessiz Hüküm',84,'one',{pow:5,bonus:['poison',1.4]},'Zehirli hedefe ×1.4 son hüküm.']],
  shad:[['Gölge Perdesi',68,'self',{buff:[['evade',5],['critup',4]]},'Karanlığa karışır, görünmez olur.'],['Gecenin Sonu',84,'all',{pow:2.8,el:'dark',st:[['blind',.8,3]]},'Gece her yeri yutar.']],
  outl:[['Haydut Baskını',68,'all',{pow:1.2,hits:2,st:[['bleed',.8,3]]},'Arka arkaya iki bıçak yağmuru.'],['Kanlı Çark',84,'all',{pow:2.9,bonus:['bleed',1.4]},'Kanayanlara ×1.4 dönen bıçaklar.']]},
 cleric:{holy:[['Güneş Mührü',68,'one',{pow:3.8,el:'holy',st:[['blind',.6,2]]},'Güneşin gücüyle damgalar.'],['Göksel Kıyamet',84,'all',{pow:2.9,el:'holy',st:[['burn',.6,3]]},'Gökler yanar ve düşer.']],
  heal:[['Şifa Çemberi',68,'allies',{heal:1.4,buff:[['regen',5]]},'Işıktan bir çember takımı sarar.'],['Diriliş Şafağı',84,'dead',{revive:.8},'Düşen dostu şafak ışığıyla kaldırır.']],
  disc:[['Kutsal Ant',68,'allies',{buff:[['shield',4],['defup',4]]},'Takımı kutsal yeminle korur.'],['Değişmez Kale',84,'allies',{buff:[['shield',5],['defup',5],['regen',4]],cure:1},'Hiçbir kötülük içeri sızamaz.']]},
 lancer:{drag:[['Ejder Kanadı',68,'all',{pow:2.3,el:'fire',st:[['burn',.8,3]]},'Alevli kanatlarla süpürür.'],['Gökten İnen Ejder',84,'one',{pow:5,el:'fire',bonus:['burn',1.3]},'Yanan hedefe ×1.3 ejder dalışı.']],
  pierce:[['Şimşek Kazığı',68,'one',{pow:2,hits:2,el:'thun',st:[['defdn',.7,3]]},'Zırhı delen iki şimşek hamlesi.'],['Bin Uçlu Fırtına',84,'all',{pow:1.1,hits:3,st:[['bleed',.6,3]]},'Mızrak ucu her yerdedir.']],
  guard:[['Sarsılmaz Saf',68,'allies',{buff:[['defup',4],['shield',3]]},'Takım tek bir duvar olur.'],['Son Kale Yemini',84,'self',{buff:[['taunt',4],['defup',5],['critup',4],['regen',4]]},'Tüm saldırılara göğüs gerer.']]},
 druid:{nat:[['Kadim Kökler',68,'all',{pow:2,el:'earth',st:[['slow',1,3],['poison',.7,3]]},'Kadim kökler topraktan fışkırır.'],['Dünyanın Öfkesi',84,'all',{pow:3,el:'earth',st:[['stun',.35,1]]},'Toprak ana öfkelenir.']],
  storm:[['Gök Gürleyişi',68,'all',{pow:2.3,el:'thun',st:[['stun',.25,1]]},'Gök gürler, şimşek düşer.'],['Tayfun',84,'all',{pow:2.9,el:'wind',bonus:['slow',1.35]},'Yavaşlamış düşmanlara ×1.35 tayfun.']],
  grow:[['Filizlenen Umut',68,'allies',{heal:1.3,buff:[['regen',5]]},'Takımın etrafında çiçekler açar.'],['Yaşamın Kalbi',84,'allies',{heal:2,cure:1,buff:[['defup',4]]},'Ormanın kalbi takımı arındırır.']]},
 monk:{wind:[['Fırtına Dansı',68,'all',{pow:1.2,el:'wind',hits:2,st:[['slow',.6,2]]},'Rüzgâr gibi dönerek tekmeler.'],['Göklerin Nefesi',84,'self',{buff:[['haste',5],['evade',5],['critup',4]]},'Rüzgârla bir olur.']],
  iron:[['Dağ Deviren',68,'one',{pow:3.8,st:[['stun',.5,1]]},'Dağları deviren tek yumruk.'],['Yüz Ejder Yumruğu',84,'one',{pow:.8,hits:6,el:'fire'},'Altı alevli yumruk.']],
  peace:[['İç Işık',68,'allies',{heal:1.1,buff:[['focus',4]]},'İç huzuru takıma yayar.'],['Nirvana Hali',84,'self',{buff:[['regen',5],['focus',5],['defup',5]],cure:1},'Acı ve korku yok olur.']]}};
for(const k in NEWC){const N=NEWC[k],O=NEWSK[N.base];if(!O)continue;NEWSK[k]={};for(const b in O)NEWSK[k][b]=O[b].map(x=>[clRenName(k,x[0]),x[1],x[2],clRenOpt(k,x[3]),clRenName(k,x[4])])}
for(const cls in NEWSK)for(const b in NEWSK[cls]){const L=NEWSK[cls][b].map((x,i)=>['n9_'+cls+'_'+b+'_'+i,x[0],x[1],i?.36:.3,x[2],x[3],x[4]]);defSk(cls,L,'base');
 for(const x of L){const s=SKX[x[0]];s._b9=b;SK[cls].push(s);const R=typeof skRule==='function'?skRule(s):null;if(R){if(R.fx&&s.fx===undefined)s.fx=R.fx;if(R.ic)s._pic=R.ic}}}
for(const c in SK)SK[c].sort((a,b)=>a.lv-b.lv);

/* ---------- 2) DALLARA DAĞITIM ---------- */
// dal profilleri: element, tür, durum ağırlıkları + isim anahtar kelimeleri
const T9P={
 warrior:{arm:{e:{phys:2,ice:1,thun:1},k:{dmg1:3,dmgA:.5},t:{bleed:2,defdn:2},w:/Kesik|İnfaz|Yar|Kafa|Hükm|Kıran|Son Darbe|Güçlü|Kesiği/},
  fury:{e:{fire:3,wind:2,earth:1.5},k:{dmgA:3,buffS:1.5},t:{atkup:2,haste:2,critup:2,burn:2},w:/Öfke|Fırtına|Kasırga|Girdab|Alev|Çark|Hasad|Savaş Tanrısı|Odak|Nefes/},
  prot:{e:{},k:{buffS:2,buffA:3,heal:3},t:{shield:3,defup:3,taunt:3,regen:2,stun:1.5},w:/Kalkan|Duruş|Kale|İrade|Narası|Kışkırt|Omuz/}},
 mage:{fire:{e:{fire:4},k:{},t:{burn:3},w:/Ateş|Alev|Meteor|Tutuş|Kıvılcım|Süpernova|Yanar/},
  frost:{e:{ice:4,earth:2,wind:1.5},k:{},t:{freeze:3,slow:3},w:/Buz|Sıfır|Kış|Toprak|Prizma|Kasırga|Yağmur|Yavaş/},
  arc:{e:{thun:3,holy:3,dark:3,phys:1},k:{buffS:2,buffA:2},t:{shield:2,focus:2,defdn:1},w:/Arkan|Mana|Zaman|Yıldız|Yıldırım|Şimşek|Statik|Aşırı|Büyü|Element|Analiz|Bariyer/}},
 ranger:{mark:{e:{phys:2,thun:2},k:{dmg1:3},t:{critup:2,focus:2},w:/Delici|Nişan|Ölümcül|Kartal|Göz|Delip|Gök|Kanlı|Şimşek|Av Avcısı|Damga/},
  beast:{e:{earth:3,wind:2},k:{dmgA:2},t:{poison:3,bleed:1.5},w:/Zehir|Engerek|Rüzgar|Rüzgâr|Yağmur|Sürü|Yırtıcı|Islak/},
  surv:{e:{ice:2,fire:2},k:{buffS:2.5,buffA:2.5},t:{slow:2.5,stun:2,blind:2,evade:3,haste:2},w:/Tuzak|Kör|Gölge|Geri|Buz|Ateş|Avcı|Hızlı/}},
 rogue:{assn:{e:{phys:1.5},k:{dmg1:3},t:{poison:3,bleed:2},w:/Zehir|Atardamar|Böbrek|Boğaz|Suikast|Ölüm|Kör Nokta|Sırt|Arkadan|Hassasiyet/},
  shad:{e:{dark:4,ice:1},k:{buffS:3},t:{evade:3,blind:2,focus:1},w:/Gölge|Karanlık|Duman|Hazırlık|Saklan|Klon|Kanlı Ay|Toz|Bekle|Zayıf/},
  outl:{e:{fire:2,wind:2},k:{dmgA:3},t:{bleed:3,stun:1},w:/Bıçak|Kesik|Yağma|Çifte|Kombo|Kıvılcım|Fırtına|Yelpaze|Dans|Plan/}},
 cleric:{holy:{e:{holy:3,thun:3,fire:2},k:{dmg1:2,dmgA:2},t:{blind:2,burn:2},w:/Kutsal Işık|Ateş|Çekiç|Mızra|Yargı|Hüküm|Patlama|Cennet Kapı|Işın|Çivi|Kefaret|Gök|Sel|Zincir/},
  heal:{e:{},k:{heal:4},t:{regen:2},w:/Şifa|Arın|Diriliş|Mucize|Lütuf|Yenilen/},
  disc:{e:{},k:{buffA:3,buffS:3},t:{shield:3,defup:3},w:/Kalkan|Melek|Kutsama|Zırh|Dua|Görü|Odağı|Hakikat|Yayılım/}},
 lancer:{drag:{e:{fire:4,wind:1},k:{},t:{burn:3},w:/Ejder|Alev|Sıçra|Dalış|Kükrem/},
  pierce:{e:{phys:2,thun:3,ice:1.5},k:{dmg1:2.5,dmgA:1},t:{bleed:2,defdn:2},w:/Delici|Dürt|Kanat|Kazık|Delip|Şimşek|Fırtına|Hücum|Uç|Bin Mızrak|Yıldırım|Saplama/},
  guard:{e:{},k:{buffS:3,buffA:3},t:{shield:3,defup:3,taunt:3,stun:1.5},w:/Kalkan|Duvar|Sancak|Saf|Muhafız|Tutuş|Savuruş|Süpürme|Kırık/}},
 druid:{nat:{e:{earth:4,phys:2},k:{},t:{poison:3,slow:2},w:/Diken Fır|Sarmaşık|Kök|Zehir|Deprem|Ent|Böcek|Sürü|Toprak Kale|Gazab/},
  storm:{e:{thun:4,wind:3,holy:2,ice:2},k:{},t:{stun:1},w:/Yıldırım|Şimşek|Fırtına|Rüzgâr|Ay Ateşi|Ay Işını|Ay Tutul|Kasırga|Yağmur Duası/},
  grow:{e:{},k:{heal:4,buffA:3,buffS:2},t:{regen:3,shield:2},w:/Yenilen|Şifa|Kabuk|Form|Ağac|Filiz|Kutsama|Yağmur Çağ|Bütünleş|İçgüdü|Ay Işığı|Diken Zırh|Özü/}},
 monk:{wind:{e:{wind:4,ice:2},k:{dmgA:2.5},t:{haste:3,evade:3},w:/Rüzgâr|Tekme|Kasırga|Dans|Göksel|Sarsıcı|Su|Turna|Hızlı/},
  iron:{e:{phys:2,fire:3,thun:2},k:{dmg1:3},t:{stun:3,defdn:2},w:/Yumruk|Avuç|Darbe|Basınç|Kaplan|Ejder|Kemik|Ölüm|Kıyamet|Yüz|Bin|Delici/},
  peace:{e:{holy:3},k:{buffS:3,buffA:3,heal:3},t:{regen:3,focus:2,shield:2},w:/Meditasyon|Huzur|Ki |Ki$|Beden|Aydınlan|Nirvana|Göz|Öğreti|Toplama|Kalkan/}}};
for(const k in NEWC)T9P[k]=T9P[NEWC[k].base];
const sKind=s=>s.revive||s.tgt==='dead'||(s.heal&&!s.pow)?'heal':s.pow?(s.tgt==='all'?'dmgA':'dmg1'):(s.tgt==='self'?'buffS':'buffA');
function t9Score(s,P){let v=(P.k[sKind(s)]||0);if(s.pow)v+=(P.e[s.el||'phys']||0);for(const x of (s.st||[]).concat(s.buff||[]))v+=(P.t[x[0]]||0)*.8;if(s.bonus)v+=(P.t[s.bonus[0]]||0)*.6;if(P.w.test(s.n))v+=4;return v}
// kademe seviye eşikleri ve dalda gereken puan (o dalın kaçıncı basamağı olduğuna göre)
const LVB=[1,4,8,12,16,20,25,30,36,42,48,55,62,70,80,90];
const BRQ=[0,1,2,4,6,8,11,14,17,21,25,29,34,40,46,52,58,64];
const tierOf=lv=>{let t=0;for(let i=0;i<LVB.length;i++)if(lv>=LVB[i])t=i;return t};
const T9={};            // T9[cls]=[dallar]
for(const k in CTALN)delete CTALN[k];
const T9GEN={k:'gen',n:'Kadim Yol',c:'#d8c48a',ic:'✧',d:'Tüm sınıfların ortak yolu: dayanıklılık, iksir, hız ve av içgüdüsü.'};
const BRDESC={arm:'Tek hedefe yıkıcı, kanatan silah darbeleri.',fury:'Alan hasarı, alev ve kendini güçlendiren öfke.',prot:'Kalkan, savunma ve takımı koruma.',
 fire:'Yakan, patlayan alan büyüleri.',frost:'Dondurma, yavaşlatma ve toprak büyüleri.',arc:'Şimşek, ışık, karanlık ve zaman büyüleri.',
 mark:'Kritik ve delici tek atışlar.',beast:'Zehir, rüzgâr ve doğanın öfkesi.',surv:'Tuzak, kaçınma ve hayatta kalma.',
 assn:'Zehir ve infaz: tek hedefe ölüm.',shad:'Karanlık, kaçınma ve körlük.',outl:'Kanatan bıçak yağmurları.',
 holy:'Kutsal ve şimşek hasarı.',heal:'İyileştirme ve diriltme.',disc:'Kalkanlar ve savunma duaları.',
 drag:'Ejder ateşi ve gökten dalışlar.',pierce:'Zırh delen şimşek hamleleri.',guard:'Mızrak duvarı ve karşı duruş.',
 nat:'Toprak, sarmaşık ve zehir.',storm:'Şimşek, rüzgâr ve ay ateşi.',grow:'Şifa, yenilenme ve dönüşümler.',
 wind:'Hızlı tekmeler ve kaçınma.',iron:'Sersemleten, kıran yumruklar.',peace:'Chi, şifa ve iç huzur.'};
const RUNE={a:'⚔',cr:'✶',cd:'✹',fi:'➶',pi:'⟡',ex:'☠',li:'♥',bo:'♛',hp:'✚',df:'⛨',ev:'≋',th:'✷',ct:'↺',rg:'❀',po:'⚗',lo:'⚡',mp:'◈',mt:'◌',he:'✙',st:'✺',dt:'☣',sp:'➹',ki:'✦',fire:'🜂',ice:'❄',thun:'ϟ',earth:'⛰',wind:'≈',holy:'☼',dark:'☾',phys:'⚒'};
function t9Pas(cls,bk,i,[tpl,nm],lv,max,mul){const T=TPL[tpl],fx={};for(const k in T[0])fx[k]=T[0][k]*mul;
 const d=T[1].replace(/([+%]?)(\d+(?:\.\d+)?)/,(m,a,b)=>a+(+(b*mul).toFixed(1)));return {id:'t9_'+cls+'_'+bk+'_'+i,kind:'pas',n:nm,fx,d,max,lv,rune:RUNE[tpl]||'◆'}}
function t9Build(cls){
 const old=CTAL[cls],brs=old.map(B=>({k:B.k,n:B.n,c:B.c,d:BRDESC[B.k]||'',nodes:[],src:B}));
 const P=T9P[cls];
 // aktifleri dağıt
 const pool=SK[cls].filter(s=>s.group==='base');const cap=Math.ceil(pool.length/3)+3,cnt={};
 const ord=pool.slice().sort((a,b)=>{const sa=brs.map(B=>t9Score(a,P[B.k])),sb=brs.map(B=>t9Score(b,P[B.k]));return (Math.max(...sb)-Math.min(...sb))-(Math.max(...sa)-Math.min(...sa))});
 for(const s of ord){let bk=s._b9;if(!bk){const sc=brs.map(B=>[B.k,t9Score(s,P[B.k])+(cnt[B.k]>=cap?-99:0)-((cnt[B.k]||0)*.04)]).sort((x,y)=>y[1]-x[1]);bk=sc[0][0]}
  cnt[bk]=(cnt[bk]||0)+1;s._b9=bk;brs.find(B=>B.k===bk).nodes.push({id:'n_'+s.id,kind:'act',act:s.id,n:s.n,lv:s.lv,max:1})}
 for(const B of brs){const S=B.src;
  // eski ağaç aktifleri (Sv 18 ve 55)
  for(const sid of ['T_'+cls+'_'+B.k+'_1','T_'+cls+'_'+B.k+'_2'])if(SKX[sid]){SKX[sid]._b9=B.k;B.nodes.push({id:'n_'+sid,kind:'act',act:sid,n:SKX[sid].n,lv:SKX[sid].lv,max:1,big:1})}
  // pasifler
  const PT=[4,8,12,16,25,30,42,48,62,70];S.p.forEach((x,i)=>B.nodes.push(t9Pas(cls,B.k,i,x,PT[i],3,1.5)));
  // dal ustalıkları
  [20,48,80].forEach((lv,i)=>B.nodes.push({id:'t9m_'+cls+'_'+B.k+'_'+i,kind:'mas',n:['Çırak','Kalfa','Usta'][i]+' · '+B.n,lv,max:3,fx:{},d:'Bu daldaki tüm aktif yetenekler +%4 güçlü (kademe başına)',rune:'★'}));
 }
 // sınıf pasifleri (eski eğitmen pasifleri) en uygun dala anahtar düğüm olarak
 for(const ps of Object.values(PSX).filter(x=>x.cls===cls&&!x.id.startsWith(cls+'_'))){const keys=Object.keys(ps.fx).concat(ps.fx.el?Object.keys(ps.fx.el).map(e=>'el_'+e):[]);
  let best=brs[0],bv=-1;for(const B of brs){let v=0;for(const n of B.nodes)if(n.kind==='pas')for(const k in n.fx)if(keys.includes(k))v++;if(v>bv){bv=v;best=B}}
  best.nodes.push({id:'n_ps_'+ps.id,kind:'key',ps:ps.id,n:ps.n,lv:Math.max(4,ps.lv),max:1,d:ps.d,rune:'✪'})}
 // Kadim Yol (ortak)
 const G0={k:'gen',n:T9GEN.n,c:T9GEN.c,d:T9GEN.d,nodes:[]};
 [['hp','Gezgin Bedeni'],['po','İksir Bilgisi'],['rg','Kamp Ateşi'],['sp','Yol Adımı'],['mp','Derin Nefes'],['ki','Avcı Sezgisi'],['ev','Çevik Sezgi'],['df','Yol Zırhı'],['mt','Sakin Zihin'],['li','Kan Bağı']]
  .forEach((x,i)=>G0.nodes.push(t9Pas(cls,'gen',i,x,[2,6,10,14,22,28,36,46,58,72][i],3,1.3)));
 for(const ps of Object.values(PSX).filter(x=>x.cls===cls&&x.id.startsWith(cls+'_')))G0.nodes.push({id:'n_ps_'+ps.id,kind:'key',ps:ps.id,n:ps.n,lv:Math.max(4,ps.lv),max:1,d:ps.d,rune:'✪'});
 brs.push(G0);
 // Uzmanlık dalları (alt sınıf + uyanış)
 for(const sk of SUBOF(cls)){const S=SUB[sk],B={k:'sub_'+sk,sub:sk,n:S.n,c:S.col,d:S.d,nodes:[]};
  for(const s of SK[cls].filter(s=>s.group===sk||s.group===sk+'_awk')){s._b9=B.k;B.nodes.push({id:'n_'+s.id,kind:'act',act:s.id,n:s.n,lv:s.lv,max:1,awk:s.group!==sk,big:s.group!==sk})}
  const el=(SK[cls].filter(s=>s.group===sk&&s.pow).map(s=>s.el||'phys').sort((a,b,L)=>0)[0])||'phys';
  [[el,S.n+' Ruhu'],['a',S.n+' Gücü'],['cr',S.n+' Sezgisi'],['hp',S.n+' Bedeni'],['cd',S.n+' Hükmü']].forEach((x,i)=>B.nodes.push(t9Pas(cls,B.k,i,x,[32,36,42,50,66][i],3,1.6)));
  B.nodes.push({id:'t9m_'+cls+'_'+B.k+'_0',kind:'mas',n:S.n+' Ustalığı',lv:56,max:3,fx:{},d:'Uzmanlık yetenekleri +%4 güçlü (kademe başına)',rune:'★'});
  brs.push(B)}
 // basamaklar
 for(const B of brs){B.nodes.forEach(n=>{n.b=B.k;n.cls=cls;n.tier=tierOf(n.lv);if(!n.d&&n.act)n.d=SKX[n.act].d});
  const tiers=[...new Set(B.nodes.map(n=>n.tier))].sort((a,b)=>a-b);
  B.nodes.forEach(n=>{n.pos=tiers.indexOf(n.tier);n.req=BRQ[Math.min(BRQ.length-1,n.pos)];CTALN[n.id]=n});
  B.nodes.sort((a,b)=>a.tier-b.tier||(a.kind==='act'?0:1)-(b.kind==='act'?0:1)||a.lv-b.lv);B.tiers=tiers}
 return brs}
for(const cls in CTAL)T9[cls]=t9Build(cls);

/* ---------- 3) PUAN, KADEME VE KAYIT MANTIĞI ---------- */
talPts=p=>Math.max(0,p.lvl-1)+(p.talB||0);
const t9Free=(p,id)=>p.talFree&&p.talFree[id];
talSpent=(p,b)=>{let s=0;for(const id in p.tal||{}){const N=CTALN[id];if(!N||N.cls!==p.cls||(b&&N.b!==b))continue;const freeRank=t9Free(p,id)?1:0;s+=Math.max(0,(p.tal[id]||0)-freeRank)}return s};
const t9BrOpen=(p,B)=>!B.sub||p.sub===B.sub;
function t9NodeOpen(p,N){if(N.awk&&!p.awk)return false;const B=T9[p.cls].find(x=>x.k===N.b);return t9BrOpen(p,B)}
const t9AutoRank=(p,s)=>Math.max(1,Math.min(SKRANK,1+Math.floor(Math.max(0,p.lvl-s.lv)/8)));
function t9Grant(p,N){if(N.act){p.sk[N.act]=Math.max(p.sk[N.act]||0,t9AutoRank(p,SKX[N.act]));if(p.load.length<loadSlots(p)&&!p.load.includes(N.act))p.load.push(N.act)}
 if(N.ps){p.ps[N.ps]=1;if(p.psl&&p.psl.length<psSlots(p)&&!p.psl.includes(N.ps))p.psl.push(N.ps)}}
function t9Ensure(p){if(!p||!p.cls||!T9[p.cls])return;p.tal=p.tal||{};p.talFree=p.talFree||{};
 if(!p._t9){p._t9=1;
  // eski ağaç puanları iade, eğitmenden öğrenilenler ücretsiz düğüm olur
  for(const id in p.tal)if(!CTALN[id]||CTALN[id].cls!==p.cls||!CTALN[id].act)delete p.tal[id];
  for(const B of T9[p.cls])for(const N of B.nodes){if((N.act&&p.sk[N.act])||(N.ps&&p.ps[N.ps])){p.tal[N.id]=1;p.talFree[N.id]=1}}}
 // dışarıdan verilen yetenekler (uzmanlık seçimi, uyanış) ücretsiz düğüm sayılır
 for(const B of T9[p.cls])for(const N of B.nodes)if(N.act&&p.sk[N.act]&&!p.tal[N.id]){p.tal[N.id]=1;p.talFree[N.id]=1}
 // başlangıç yetenekleri ücretsiz
 for(const B of T9[p.cls])for(const N of B.nodes)if(N.act&&SKX[N.act].lv<=1&&SKX[N.act].group==='base'&&!p.tal[N.id]){p.tal[N.id]=1;p.talFree[N.id]=1;t9Grant(p,N)}
 // yetenek kademeleri seviyeyle gelir
 for(const id in p.sk){const s=SKX[id];if(s)p.sk[id]=Math.max(p.sk[id],t9AutoRank(p,s))}
  // Eski sürümde ücretsiz başlangıç düğümlerinin yükseltmeleri puan harcamıyordu.
  // Fazla yükseltmeleri mevcut puan bütçesine sığdır; ücretsiz ilk kademe korunur.
  if(!p._t9FreeRankFix){
   let over=Math.max(0,talSpent(p)-talPts(p));
   if(over>0)for(const id in p.tal){
    if(!t9Free(p,id))continue;
    const extra=Math.max(0,(p.tal[id]||0)-1),cut=Math.min(extra,over);
    if(cut){p.tal[id]-=cut;over-=cut}
    if(!over)break;
   }
   p._t9FreeRankFix=1;
  }
 }
{const _rc=recalc;recalc=function(p){try{t9Ensure(p)}catch(e){console.warn(e)}return _rc.apply(this,arguments)}}
function talMigrate(p){t9Ensure(p)}
// sınıf listesi: ağaçtaki tüm yetenekler (uzmanlık sadece seçilene)
classSkills=function(p){const B=T9[p.cls];if(!B)return SK[p.cls];const L=[];for(const b of B){if(!t9BrOpen(p,b))continue;for(const n of b.nodes)if(n.act&&(!n.awk||p.awk))L.push(SKX[n.act])}return L.sort((a,b)=>a.lv-b.lv)};
// dal ustalığı çarpanı
{const _hs=heroSkills;heroSkills=function(p){const L=_hs(p),M={};for(const id in p.tal||{}){const N=CTALN[id];if(N&&N.kind==='mas'&&N.cls===p.cls)M[N.b]=(M[N.b]||0)+p.tal[id]}
 for(const o of L){const b=SKX[o.id];const r=b&&M[b._b9];if(r){const k=1+.04*r;if(o.pow)o.pow=+(o.pow*k).toFixed(2);if(o.heal)o.heal=+(o.heal*k).toFixed(2)}}return L}}
// eğitmen artık yok
learnSkill=function(id){const N=CTALN['n_'+id];toast(N?'Bu yetenek Yetenek Ağacı\'ndan açılır':'Yetenek Ağacı\'na bak');};
function t9Can(p,N){const r=(p.tal||{})[N.id]||0,free=talPts(p)-talSpent(p);
 if(r>=N.max)return 'max';if(!t9NodeOpen(p,N))return N.awk?'awk':'sub';if(p.lvl<N.lv)return 'lv';if(talSpent(p,N.b)<N.req)return 'req';if(free<=0)return 'pt';return 'ok'}

/* ---------- 4) AĞAÇ EKRANI ---------- */
const T9KIND={act:'Aktif Yetenek',pas:'Pasif',key:'Anahtar Pasif',mas:'Dal Ustalığı'};
function t9Ico(N,sz){if(N.act)return icoHTML(skillIcon(SKX[N.act],CLS[G.p.cls].style),sz);return '<span class="t9r">'+(N.rune||'◆')+'</span>'}
function t9Detail(p,N,B){const r=(p.tal||{})[N.id]||0,st=t9Can(p,N),s=N.act&&SKX[N.act];
 let h='<div class="t9d" style="--tc:'+B.c+'"><div class="t9dh"><div class="t9di '+N.kind+'">'+t9Ico(N,56)+'</div><div><small>'+T9KIND[N.kind]+(N.awk?' · Uyanış':'')+'</small><h4>'+N.n+'</h4><span class="mt">'+B.n+' · Sv '+N.lv+'</span></div></div>';
 if(s){h+='<p>'+skDesc(s,Math.max(1,p.sk[s.id]||t9AutoRank(p,s)))+'</p><div class="t9st"><span>'+skType(s)+'</span>'+(s.pow&&EL[s.el]?'<span style="color:'+EL[s.el].c+'">'+EL[s.el].n+'</span>':'')+'<span>'+s.cost+' '+CLS[p.cls].res+'</span>'+(skBaseCd(s)?'<span>⌛ '+skBaseCd(s)+' tur</span>':'')+'</div>'+
  '<p class="mt">Kademesi seviyenle yükselir: her 8 seviyede +1 (en fazla '+SKRANK+'). Şu an kademe '+(p.sk[s.id]||t9AutoRank(p,s))+'.</p>'}
 else h+='<p>'+N.d+(N.max>1?' <span class="mt">(kademe başına)</span>':'')+'</p>';
 h+='<div class="t9rk">'+(N.max>1?Array.from({length:N.max},(_,i)=>'<i class="'+(i<r?'on':'')+'"></i>').join(''):'')+'<b>'+r+' / '+N.max+'</b></div>';
 const why={max:t9Free(p,N.id)&&N.max===1?'✓ Açık':'✓ Tamamlandı',lv:'Seviye '+N.lv+' gerekli',req:'Bu basamak için '+B.n+' dalında '+N.req+' puan gerekli (şu an '+talSpent(p,B.k)+')',pt:'Boş puanın yok',sub:'Önce bu uzmanlığı seçmelisin',awk:'Uyanış sınavını geçince açılır'};
 h+='<div class="t9act">'+(st==='ok'?'<button class="btn gold" data-act="tal:'+N.id+'">'+(r?'Geliştir':'Aç')+' · 1 puan</button>':'<span class="'+(st==='max'?'ok':'mt')+'">'+why[st]+'</span>')+
  (s&&p.sk[s.id]?'<button class="btn sm ghost" data-act="ldo:'+s.id+'">'+(p.load.includes(s.id)?'Yuvadan çıkar':'Yuvaya koy')+'</button>':'')+'</div>';
 return h+'</div>'}
talHTML=function(){const p=G.p;t9Ensure(p);const brs=T9[p.cls],T=p.tal,free=talPts(p)-talSpent(p);
 let bk=G.t9b;if(!brs.find(b=>b.k===bk)){bk=brs[0].k}const B=brs.find(b=>b.k===bk);G.t9b=bk;
 let h='<div class="t9"><div class="t9top"><div class="t9pt"><b>'+free+'</b><span>boş puan</span></div><div class="t9tx mt">Her seviye <b>1 puan</b>. Bir dalda puan harcadıkça daha derin basamaklar açılır. Yetenekler sadece buradan açılır; kademeleri seviyenle kendiliğinden yükselir.</div>'+
  '<button class="btn sm ghost" data-act="talreset"'+(talSpent(p)?'':' disabled')+'>Sıfırla · '+fmtN(talResetCost())+' altın</button></div>';
 h+='<div class="t9tabs">';
 for(const b of brs){const sp=talSpent(p,b.k),tot=b.nodes.reduce((a,n)=>a+n.max,0),op=t9BrOpen(p,b),av=op&&free>0&&b.nodes.some(n=>t9Can(p,n)==='ok');
  if(b.sub&&p.sub&&p.sub!==b.sub)continue;
  h+='<button class="t9tab'+(b.k===bk?' on':'')+(op?'':' lk')+'" style="--tc:'+b.c+'" data-act="t9b:'+b.k+'"><b>'+b.n+'</b><small>'+(b.sub&&!p.sub?'Uzmanlık · Sv 30':sp+' puan')+'</small><i style="width:'+Math.round(sp/tot*100)+'%"></i>'+(av?'<em></em>':'')+'</button>'}
 h+='</div><div class="t9main"><div class="t9tree" style="--tc:'+B.c+'"><p class="t9bd">'+B.d+'</p>';
 if(B.sub&&!p.sub)h+='<div class="t9cq">'+classQuestHTML()+'</div>';
 const sp=talSpent(p,B.k);let sel=CTALN[G.t9n];if(!sel||sel.b!==B.k)sel=B.nodes.find(n=>t9Can(p,n)==='ok')||B.nodes[0];G.t9n=sel.id;
 for(let i=0;i<B.tiers.length;i++){const t=B.tiers[i],ns=B.nodes.filter(n=>n.tier===t),req=BRQ[Math.min(BRQ.length-1,i)],reached=sp>=req&&p.lvl>=LVB[t];
  h+='<div class="t9row'+(reached?' rc':'')+'"><div class="t9lv"><b>Sv '+LVB[t]+'</b><small>'+req+' puan</small></div><div class="t9ns">';
  for(const n of ns){const r=T[n.id]||0,st=t9Can(p,n);
   h+='<button class="t9n '+n.kind+(n.big?' big':'')+(r?' on':'')+(st==='ok'?' can':'')+(st!=='ok'&&!r?' lk':'')+(n.id===sel.id?' sel':'')+'" data-act="t9n:'+n.id+'"'+(n.act?' data-skt="'+n.act+'"':' data-tx="'+txa(n.n+' — '+n.d)+'"')+'><span class="t9g">'+t9Ico(n,n.big?44:36)+'</span>'+(n.max>1?'<i>'+r+'/'+n.max+'</i>':'')+'<small>'+n.n+'</small></button>'}
  h+='</div></div>'}
 h+='</div><div class="t9side">'+t9Detail(p,sel,B)+'<div class="t9sum"><h5>Seçimlerin</h5>'+brs.filter(b=>talSpent(p,b.k)).map(b=>'<div><span style="color:'+b.c+'">'+b.n+'</span><b>'+talSpent(p,b.k)+'</b></div>').join('')+'<p class="mt">Toplam '+talPts(p)+' puan · '+(talPts(p)-free)+' harcandı</p></div></div></div></div>';
 return h};
talAct=function(k,v){const p=G.p;t9Ensure(p);
 if(k==='tal'){const N=CTALN[v];if(!N||N.cls!==p.cls)return;if(t9Can(p,N)!=='ok'){toast('Bu düğüm henüz açılamaz');return}
  p.tal[v]=(p.tal[v]||0)+1;t9Grant(p,N);G.t9n=v;
  if(N.act){banner('Yeni Yetenek!',SKX[N.act].n);sfx('n/virix/Item2A',.5)}else{sfx('n/virix/Item2A',.35)}
  setTimeout(()=>{const el=document.querySelector('.t9n[data-act="t9n:'+v+'"]');if(el){el.classList.add('pop')}},30)}
 else if(k==='talreset'){const c=talResetCost();if(p.gold<c){toast('Yeterli altının yok');return}p.gold-=c;
  for(const id in p.tal){if(t9Free(p,id))continue;const N=CTALN[id];if(N&&N.act){delete p.sk[N.act];p.load=p.load.filter(x=>x!==N.act)}if(N&&N.ps){delete p.ps[N.ps];p.psl=(p.psl||[]).filter(x=>x!==N.ps)}delete p.tal[id]}
  if(!p.load.length){const f=Object.keys(p.sk)[0];if(f)p.load.push(f)}toast('Yetenek ağacı sıfırlandı, puanlar geri verildi')}
 recalc(p);refreshUI();saveGame()};
{const _a=act;act=function(a){const [k,v]=String(a).split(':');
 if(k==='t9b'){G.t9b=v;G.t9n=null;blip(560);renderSkills();const t=document.querySelector('.t9tree');if(t)t.scrollTop=0;return}
 if(k==='t9n'){G.t9n=a.slice(4);blip(640);const tr=document.querySelector('.t9tree'),y=tr?tr.scrollTop:0;renderSkills();const t2=document.querySelector('.t9tree');if(t2)t2.scrollTop=y;return}
 if(k==='ldo'&&G.skTab==='tal'){const tr=document.querySelector('.t9tree'),y=tr?tr.scrollTop:0;const r=_a.apply(this,arguments);const t2=document.querySelector('.t9tree');if(t2)t2.scrollTop=y;return r}
 if(k==='tal'){const tr=document.querySelector('.t9tree'),y=tr?tr.scrollTop:0;const r=_a.apply(this,arguments);const t2=document.querySelector('.t9tree');if(t2)t2.scrollTop=y;return r}
 return _a.apply(this,arguments)}}

/* ---------- 5) YETENEK KİTABI METİNLERİ ---------- */
{const _sb=skBookHTML;skBookHTML=function(){return _sb().replace(/Sv (\d+) · [\d.,]+ altın/g,'Ağaçtan · Sv $1').replace('Henüz pasif öğrenmedin. Kamptaki Yetenek Ustası öğretir.','Henüz pasif yok. Yetenek Ağacı\'ndaki ✪ anahtar düğümlerden açılır.').replace(/>Öğrenilmemiş</,'>Ağaçta Kilitli<')}}
{const _sd=skDetailHTML;skDetailHTML=function(s){return _sd(s).replace(/Yetenek Ustası'ndan [\d.,]+ altına öğren \(Sv (\d+)\)/,'Yetenek Ağacı\'ndan açılır (Sv $1) <button class="btn sm" data-act="sktab:tal">Ağaca git</button>')}}

/* ---------- 6) GÖREV YENİLEMESİ ---------- */
// tecrübe düşük, görev sayısı yüksek: hızlı geçiş yerine bölgeyi yaşamak
for(const id in QS){const q=QS[id];if(q._x9)continue;q._x9=1;q.xpf=+(q.xpf*(q.boss?.8:.6)).toFixed(3)}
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

/* =======================================================================
   MODULE: js/features/items/inventory-economy-and-food.js
   ======================================================================= */
/* ==== Eldoria 7.1: denge, envanter, yemekler, etki paneli ==== */

/* ---------- 1) NADİRLİK VE EFSANEVİ ETKİ DENGESİ ---------- */
// Efsanevi ve mitik eşyalar gerçekten nadir; düşük seviyede hiç düşmez
RAR[3].w=2.2;RAR[4].w=.3;RAR[5].w=.04;
Object.assign(DROPT,{norm:[70,25,4.6,.38,.02,0],elite:[0,62,32,5.6,.4,0],rare:[0,0,62,34,3.8,.2],fb:[0,14,56,28,2,.1],boss:[0,14,56,27.5,2.3,.2],gob:[0,0,45,48,6.5,.5],mimic:[0,55,38,6.6,.4,0],wb:[0,0,20,55,22,3]});
function rarCap(ilvl,rar){if(rar>=5&&ilvl<55)rar=4;if(rar>=4&&ilvl<22)rar=3;if(rar>=3&&ilvl<8)rar=2;return rar}
{const _g=genItem;genItem=function(ilvl,rar,slot,cls,opt){if(!(opt&&opt.name))rar=rarCap(Math.round(ilvl),rar);return _g.call(this,ilvl,rar,slot,cls,opt)}}
// temel değerler kısıldı, eşya seviyesiyle ölçeklenir, aynı etki üst üste binince tavanı var
Object.assign(LEGFX.echo,{v:.12});Object.assign(LEGFX.twin,{v:.3});Object.assign(LEGFX.chain,{v:.35});Object.assign(LEGFX.vamp,{v:.03});Object.assign(LEGFX.first,{v:.45});
Object.assign(LEGFX.exec,{v:.3});Object.assign(LEGFX.mana,{v:.15});Object.assign(LEGFX.storm,{v:.12});Object.assign(LEGFX.frost,{v:.1});Object.assign(LEGFX.guard,{v:.08});
Object.assign(LEGFX.focus2,{v:.2});Object.assign(LEGFX.giant,{v:.2});Object.assign(LEGFX.poison,{v:.18});
const LEGCAP={echo:.22,twin:.5,chain:.55,vamp:.05,first:.7,exec:.5,mana:.25,storm:.22,frost:.2,guard:.15,focus2:.3,giant:.35,poison:.3,spread:.25,phoenix:1,rage:1};
legVal=function(it){const L=LEGFX[it.uq];if(!L)return 0;if(L.v>=1&&(it.uq==='phoenix'||it.uq==='rage'))return L.v;return +(L.v*Math.max(.3,Math.min(1,(it.ilvl||1)/60))*(it.rar>=5?1.3:1)).toFixed(3)};
{const _r=recalc;recalc=function(p){const r=_r.apply(this,arguments);if(p&&p.lfx)for(const k in p.lfx)if(LEGCAP[k]!=null)p.lfx[k]=Math.min(p.lfx[k],LEGCAP[k]);return r}}
// düşük seviye eşyada güçlü ek özellik yok: can çalma / tecrübe / altın sadece Sv 15+
{const _g=genItem;genItem=function(){const it=_g.apply(this,arguments);try{if(it.ilvl<15&&it.st)for(const k of ['life','xp','gold'])delete it.st[k]}catch(e){}return it}}

/* ---------- 2) ÇANTA KAPASİTESİ ---------- */
const BAG0=10,BAGMAXC=60;
function bagMax(p){p=p||G.p;if(!p)return BAG0;if(p.bagMax==null)p.bagMax=p.bag&&p.bag.length>BAG0?Math.min(BAGMAXC,Math.ceil(p.bag.length/5)*5+5):BAG0;return p.bagMax}
const bagUpPrice=p=>Math.round(400*Math.pow(1.55,(bagMax(p)-BAG0)/5));
{const _sh=shopHTML;shopHTML=function(){let h=_sh.apply(this,arguments);try{const p=G.p;if((G.shopTab||'al')==='al'){const m=bagMax(p),pr=bagUpPrice(p);
 const row='<div class="bagup"><div class="bgi">🎒</div><div class="sn"><b>Çanta Genişletme</b><small class="mt">Kapasite '+m+' → '+Math.min(BAGMAXC,m+5)+' yuva · en fazla '+BAGMAXC+'</small></div>'+(m>=BAGMAXC?'<span class="ok">En büyük çanta</span>':'<button class="btn sm gold" data-act="bagup"'+(p.gold<pr?' disabled':'')+'>'+fmtN(pr)+' altın</button>')+'</div>';
 h=h.replace('<div class="shoplist">',row+'<div class="shoplist">')}}catch(e){}return h}}
{const _a=act;act=function(a){if(a==='bagup'){const p=G.p,pr=bagUpPrice(p);if(bagMax(p)>=BAGMAXC||p.gold<pr)return;p.gold-=pr;p.bagMax=bagMax(p)+5;sfx('k2:lvl',.4);toast('🎒 Çanta büyüdü: '+p.bagMax+' yuva');refreshUI();saveGame();return}return _a.apply(this,arguments)}}

/* ---------- 3) MALZEME AÇIKLAMALARI ---------- */
function matUses(k){const U=[];
 for(const r of RCP)if(r[4]&&r[4][k])U.push(r[1]);
 for(const id in RCPS){const R=RCPS[id];try{if(rcpMats(R)[k]&&!U.includes('Eşya tarifleri'))U.push('Eşya tarifleri')}catch(e){}}
 for(const R of (typeof WOODR!=='undefined'?WOODR:[]))if(R.m&&R.m[k])U.push(R.n);
 for(const R of (typeof COOKR!=='undefined'?COOKR:[]))if(R[2]&&R[2][k])U.push(R[0]);
 return [...new Set(U)]}
function matSrc(k){const E=[];for(const id in EN){const d=EN[id];if(d.mat&&d.mat[0]===k&&!d.fb&&!id.startsWith('ng_'))E.push(d.n.split(',')[0])}return [...new Set(E)]}
function matDesc(k){let d='',src='';
 if(typeof CURD!=='undefined'&&CURD[k])d=CURD[k][1];
 else if(k==='Şeref Nişanı')d='Ödül Panosu sözleşmelerinden kazanılır. Panodaki Nişan Takası\'nda iksir, güçlendirme malzemesi ve görünüm sandığı alınır.';
 else if(typeof gemParse==='function'&&gemParse(k)){const [t,q]=gemParse(k);d='Mücevher. Demircide eşyanın boş yuvasına takılır: '+STN[GEMT[t].k]+' verir. Aynı türden 3 tanesi bir üst kaliteye birleştirilebilir.'}
 else if(typeof FISH!=='undefined'&&FISH.some(f=>f[0]===k)){const f=FISH.find(f=>f[0]===k);d='Balık ('+FRAR[f[1]]+'). Zanaatkâr > Aşçılık\'ta yemeğe dönüşür; tüccara da satılabilir.'}
 else if(typeof MEAT!=='undefined'&&MEAT.includes(k)){d='Et. Kurt, domuz, ayı, ejder gibi yaratıklardan düşer. Zanaatkâr > Aşçılık\'ta yemek yapılır.'}
 else if(NODEK.ore.mats.includes(k))d='Maden cevheri. Maden damarlarından kazma ile çıkarılır (Madencilik). Demircilik ve mücevhercilikte kullanılır.';
 else if(NODEK.herb.mats.includes(k))d='Şifalı bitki. Haritadaki ot kümelerinden toplanır (Bitkicilik). Simyada iksir, aşçılıkta baharat olur.';
 else if(NODEK.wood.mats.includes(k))d='Kereste. Kadim ağaç kütüklerinden kesilir (Odunculuk). Marangozlukta olta/alet, demircilikte silah sapı olur.';
 else{const S=matSrc(k);if(S.length){d='Yaratık ganimeti. Görevlerde ve Ödül Panosu siparişlerinde istenir; tüccarda satılır.';src=S.slice(0,3).join(', ')}else d='Değerli bir malzeme. Tüccara satılabilir.'}
 const U=matUses(k);return {d,src,use:U.slice(0,5).join(', ')+(U.length>5?' …':'')}}
{const _ri=renderInv;renderInv=function(){const r=_ri.apply(this,arguments);try{const p=G.p;
 if((G.invTab||'bag')!=='bag'){document.querySelectorAll('#bag .mrow').forEach(e=>{const sp=e.querySelector('span');if(!sp||e.querySelector('.mdesc'))return;const k=sp.textContent,D=matDesc(k);
  sp.innerHTML='<b>'+esc(k)+'</b><small class="mdesc">'+D.d+(D.src?' <i>Düşüren: '+esc(D.src)+'</i>':'')+(D.use?' <i>Kullanım: '+esc(D.use)+'</i>':'')+'</small>';e.removeAttribute('data-tx')})}
 else{const b=$('bag'),m=bagMax(p);if(b&&m<BAGMAXC){let x='';for(let i=0;i<Math.min(5,BAGMAXC-m);i++)x+='<div class="cell empty locked" data-tx="Kilitli yuva · Tüccardan Çanta Genişletme al">🔒</div>';b.insertAdjacentHTML('beforeend',x)}}
 // araç çubuğu: sekmelerin sağında
 const tabs=document.querySelector('#pInv .tabs');if(tabs){let tb=$('invtools');if(!tb){tb=document.createElement('div');tb.id='invtools';tabs.appendChild(tb)}
  tb.innerHTML='<span class="cap" data-tx="Çanta kapasitesi · tüccardan genişletilebilir">🎒 '+p.bag.length+'/'+bagMax(p)+'</span><button class="ib" data-act="sortbag" data-tx="Eşyaları türe ve nadirliğe göre sırala">⇅ Sırala</button><button class="ib" data-act="ward" data-tx="Gardırop: bulduğun görünümler">👘 Gardırop</button>'}
 const pl=$('potline');if(pl)pl.querySelectorAll('[data-act="sortbag"],[data-act="ward"],[data-act="sellall:0"]').forEach(x=>x.remove());
 // yemekler
 if(pl&&p.food){const fk=Object.keys(p.food).filter(k=>p.food[k]>0);if(fk.length&&!pl.querySelector('.pl-food'))pl.insertAdjacentHTML('beforeend','<div class="pl-food">'+fk.map(k=>'<button class="cur food" data-act="eat:'+esc(k)+'" data-tx="'+txa('<div class=ttl>'+k+'</div><p>'+foodDesc(k)+'</p><p class=mt>Tıkla: ye</p>')+'">🍲<b>'+p.food[k]+'</b></button>').join('')+'</div>')}
}catch(e){console.warn(e)}return r}}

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
function foodDesc(k){const R=foodR(k);return R?R[6]+' · Savaşta: canının %30\'u + '+({atk:'3 tur Güç+',def:'3 tur Savunma+',heal:'ek can',xp:'2 tur Yenilenme',gold:'2 tur Yenilenme'}[foodKind(R)]):''}
function foodKind(R){const s=R[6];return /saldırı/.test(s)?'atk':/savunma/.test(s)?'def':/TP/.test(s)?'xp':/altın/.test(s)?'gold':'heal'}
// pişirmek artık yemeği çantaya koyar
doCook=function(R,q){const p=G.p;for(const m in R[2])p.mats[m]-=R[2][m];if(R[3])fishTake(p,R[3][0],R[3][1],R[3][2]);p.gold-=R[4];profXp('cook',4+R[1]/3,'Aşçılık');dailyAdd('craft',1);try{qEv('cook',1)}catch(e){}
 const n=q>=.8?2:1;p.food=p.food||{};p.food[R[0]]=(p.food[R[0]]||0)+n;sfx('n/fsl/Inventory_Open_00',.5);setTimeout(()=>sfx('k:bubble',.5),200);
 toast('🍲 '+R[0]+' ×'+n+' hazır'+(n>1?' (kusursuz pişirme: iki porsiyon!)':'')+'. Ekranın sağ altındaki yemek yuvasından ya da savaşta Eşyalar\'dan yiyebilirsin.',true);refreshUI();saveGame()};
function eatFood(k){const p=G.p,R=foodR(k);if(!R||!p.food||!(p.food[k]>0))return;if(G.bt){toast('Savaşta Eşyalar menüsünden ye');return}p.food[k]--;R[5](p);sfx('k:bubble',.4);toast('🍲 '+k+': '+R[6]);recalc(p);refreshUI();saveGame()}
{const _a=act;act=function(a){const s=String(a);if(s.startsWith('eat:')){eatFood(s.slice(4));return}return _a.apply(this,arguments)}}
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

/* ---------- 6) ETKİ PANELİ (harita + savaş) ---------- */
const STD={burn:'Her tur canının bir kısmını yakar.',poison:'Her tur zehir hasarı alır.',bleed:'Her tur kan kaybeder.',freeze:'Donmuş: sırasını kaçırır.',stun:'Sersem: sırasını kaçırır.',sleep:'Uyuyor: vurulana kadar hareket edemez.',blind:'Kör: saldırıları sık ıskalar.',
 atkup:'Saldırı gücü artar.',atkdn:'Saldırı gücü düşer.',defup:'Savunma artar, daha az hasar alır.',defdn:'Savunma düşer, daha çok hasar alır.',regen:'Her tur can yeniler.',haste:'Hız artar, sıra daha sık gelir.',slow:'Hız düşer, sıra geç gelir.',
 evade:'Saldırılardan kaçınma şansı artar.',taunt:'Düşmanlar bu birime saldırmak zorunda.',shield:'Gelen hasarın bir kısmını emer.',focus:'Sonraki yetenek daha güçlü.',critup:'Kritik vuruş şansı artar.',aoeup:'Alan hasarı artar.',pen:'Düşman zırhının bir kısmını yok sayar.',wet:'Islak: şimşekten fazla hasar alır, kolay donar.'};
const BUFIC={atk:'⚔',def:'🛡',xp:'✦',gold:'◉'};const BUFTX={atk:'saldırı',def:'savunma',xp:'tecrübe',gold:'altın'};
const mmss=t=>{t=Math.max(0,Math.round(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
function mapBuffList(){const p=G.p,L=[];if(!p)return L;
 if(p.buff)L.push({ic:BUFIC[p.buff.k]||'✧',c:'#ffd27a',n:p.buff.n||'Kutsama',v:'+%'+Math.round(p.buff.v*100)+' '+(BUFTX[p.buff.k]||''),t:p.buff.t,src:'İksir, yemek ya da sunak'});
 try{if(G.Z&&typeof atmo==='function'){const A=atmo();L.push({ic:'◈',c:'#9fd8ff',n:A.n,v:atmoTxt(),src:'Bölge atmosferi (savaşta element ve durum etkilerini değiştirir)'})}}catch(e){}
 try{if(G.wx&&G.wx.k&&G.wx.k!=='clear'){const W=WX[G.wx.k];L.push({ic:W.ic,c:'#b8d8ff',n:W.n,v:wxFxTxt(),t:G.wx.t,src:'Hava durumu'})}}catch(e){}
 if(typeof isNight==='function'&&isNight())L.push({ic:'☾',c:'#c8b0ff',n:'Gece',v:'+%25 tecrübe · karanlık güçlenir · gece yaratıkları dolaşır',src:'Gün döngüsü'});
 if(p.mount&&!p.noRide)L.push({ic:'🐎',c:'#e8c48a',n:'Binekte',v:'+%'+Math.round(mountSpd(p)*100)+' yürüme hızı',src:'Binek (R ile in/bin)'});
 return L}
function buffChip(b){return '<div class="bch" style="--bc:'+b.c+'" data-tx="'+txa('<div class=ttl style="color:'+b.c+'">'+b.ic+' '+esc(b.n)+'</div><p>'+esc(b.v)+'</p><div class=tft><span>'+esc(b.src)+'</span>'+(b.t!=null?'<span>Kalan: '+mmss(b.t)+'</span>':'')+'</div>')+'"><i>'+b.ic+'</i>'+(b.t!=null?'<small>'+mmss(b.t)+'</small>':'')+'</div>'}
setInterval(()=>{try{if(!G.p||!$('hud'))return;let e=$('buffbar');if(!e){e=document.createElement('div');e.id='buffbar';e.className='hit';$('hud').appendChild(e)}
 const L=G.bt?[]:mapBuffList();const h=L.map(buffChip).join('');if(e._h!==h){e._h=h;e.innerHTML=h}e.hidden=!!G.bt||!L.length;
 // savaş paneli
 let b=$('btbuffs');const bt=G.bt;if(!bt){if(b)b.hidden=true;return}
 if(!b){b=document.createElement('div');b.id='btbuffs';b.className='hit';(document.getElementById('bt')||document.body).appendChild(b)}
 let s='<div class="bbh">Etkiler</div>';for(const u of bt.heroes){if(!u.alive)continue;const ks=Object.keys(u.st||{}).filter(k=>u.st[k]>0&&ST[k]);
  s+='<div class="bbu"><b>'+esc(u.name)+'</b><div class="bbl">'+(ks.length?ks.map(k=>'<span class="bst'+(BADST.includes(k)?' bad':'')+'" style="--bc:'+ST[k].c+'" data-tx="'+txa('<div class=ttl style="color:'+ST[k].c+'">'+ST[k].n+'</div><p>'+(STD[k]||'')+'</p><div class=tft><span>Kalan: '+u.st[k]+' tur</span></div>')+'">'+ST[k].n+' <em>'+u.st[k]+'</em></span>').join(''):'<span class="mt">—</span>')+'</div></div>'}
 const M=mapBuffList().filter(x=>x.ic!=='🐎');if(M.length)s+='<div class="bbu"><b>Ortam</b><div class="bbl">'+M.map(x=>'<span class="bst" style="--bc:'+x.c+'" data-tx="'+txa('<div class=ttl>'+x.ic+' '+esc(x.n)+'</div><p>'+esc(x.v)+'</p><div class=tft><span>'+esc(x.src)+'</span></div>')+'">'+x.ic+' '+esc(x.n)+'</span>').join('')+'</div></div>';
 if(b._h!==s){b._h=s;b.innerHTML=s}b.hidden=false}catch(e){}},400);

/* ---------- 7) BİNEK İN/BİN DÜĞMESİ ---------- */
function rideToggle(){const p=G.p;if(!p||!p.mount)return;p.noRide=!p.noRide;sfx(p.noRide?'k:cloth1':'k2:lvl',.3);toast(p.noRide?'Binekten indin':'Bineğe bindin')}
{const _a=act;act=function(a){if(a==='ride'){rideToggle();return}return _a.apply(this,arguments)}}
setInterval(()=>{try{const p=G.p;if(!p||!$('hud'))return;let b=$('ridebtn');if(!b){b=document.createElement('button');b.id='ridebtn';b.className='hit';b.dataset.act='ride';$('hud').appendChild(b)}
 const on=p.mount&&!G.bt;b.hidden=!on;if(!on)return;const dk=$('skdock');if(dk&&dk.offsetHeight){const hr=$('hud').getBoundingClientRect(),dr=dk.getBoundingClientRect();b.style.bottom=(hr.bottom-dr.top+8)+'px';b.style.right=(hr.right-dr.right)+'px'}const m=(MOUNTS.find(x=>x[0]===p.mount)||[]);const h='<span class="ri">🐎</span><b>'+(p.noRide?'Bin':'İn')+'</b><em>R</em>';if(b._h!==h){b._h=h;b.innerHTML=h;b.dataset.tx=(p.noRide?'Bineğe bin':'Binekten in')+' · '+(m[1]||'Binek')+' (R)';b.classList.toggle('off',!!p.noRide)}}catch(e){}},400);

/* ---------- 8) SAVAŞ ÜST ÇUBUĞU ve SIRA PORTRELERİ ---------- */
setInterval(()=>{try{if(!G.bt)return;const s=$('spdBtn'),a=$('autoBtn'),n=document.querySelector('#btTop .sndBtn');
 if(s){const h='<i>⏩</i>×'+(G.speed||1);if(s._h!==h){s._h=h;s.innerHTML=h;s.dataset.tx='Savaş hızı (tıkla: ×1 / ×2 / ×3)';s.classList.toggle('on',(G.speed||1)>1)}}
 if(a){const h='<i>⚙</i>Oto '+(G.auto?'Açık':'Kapalı');if(a._h!==h){a._h=h;a.innerHTML=h;a.dataset.tx='Otomatik savaş: yapay zekâ senin yerine seçer'}}
 if(n){const off=/Kapal/.test(n.textContent)&&!n._h||n._off;}
}catch(e){}},300);
ordPortrait=function(cv,u){const c=cv.getContext('2d'),W=cv.width;c.clearRect(0,0,W,W);c.imageSmoothingEnabled=false;
 if(u.side==='p'){const f=charFaceCanvas(u.ch,W);if(f)c.drawImage(f,0,0);return}
 const h1=Math.max(10,monH(u.d,1)),sc=Math.min(1.3,(W*.6)/h1);c.save();c.beginPath();c.arc(W/2,W/2,W/2,0,TAU);c.clip();drawMon(c,u.d,W/2,W/2+h1*sc*.48,sc,-1,{t:0});c.restore()};

/* ---------- 9) PİKSEL ÇİZİM: TOPLAMA DÜĞÜMLERİ ve SUNAKLAR ---------- */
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
drawNode=function(c,n,hv){const K=NODEK[n.k],dn=n.cd>0,sh=n.shk>0?Math.sin(n.shk*90)*n.shk*14:0,sp=NODE_SP[n.k],t=Math.max(1,Math.min(5,n.tier||1));
 drawShadow(c,n.x,n.y,16);
 if(n.rich&&!dn){c.save();c.globalCompositeOperation='lighter';glowXY(c,n.x,n.y-20,58+Math.sin(G.t*3)*6,'rgba(120,220,255,.28)');c.restore()}
 if(!dn&&((n.k==='herb'&&(t===3||t===5))||(n.k==='ore'&&t>=3)||(n.k==='wood'&&t===5))){c.save();c.globalCompositeOperation='lighter';glowXY(c,n.x,n.y-18,30+Math.sin(G.t*2.5+n.x)*4,(n.k==='ore'?ORE_C[t-1][1]:n.k==='herb'?HERB_C[t-1][2]:'#ffe08a')+'40');c.restore()}
 c.save();c.translate(sh,0);if(sp)drawPx(c,sp(t),n.x,n.y+2,n.k==='ore'?1.9:n.k==='wood'?2.1:2,dn?.4:null);else drawProp(c,K.prop,n.x,n.y,1,dn?.45:null);c.restore();
 // parıltı
 if(!dn&&n.k==='ore'){const k=(G.t*.7+n.x*.013)%1;if(k<.15){c.save();c.globalCompositeOperation='lighter';c.fillStyle='#fff';const gx=n.x-14+((n.x*7)%28),gy=n.y-26+((n.y*3)%14);c.fillRect(gx-1,gy-4,2,8);c.fillRect(gx-4,gy-1,8,2);c.restore()}}
 if(n.rich&&!dn){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const a=G.t*2+i*1.57,r=20+Math.sin(G.t*3+i)*4;c.fillStyle='rgba(170,240,255,.9)';c.fillRect(n.x+Math.cos(a)*r-1.5,n.y-28+Math.sin(a)*r*.5-1.5,3,3)}c.restore()}
 if(hv){c.save();c.font='bold 12px "Alegreya Sans",sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#000';const s=(n.rich?'✦ Zengin ':'')+K.mats[t-1]+(n.k==='ore'?' Damarı':n.k==='wood'?' Kütüğü':'')+(dn?' (tükendi)':'');c.strokeText(s,n.x,n.y-62);c.fillStyle=dn?'#9a9080':n.rich?'#aef4ff':K.c;c.fillText(s,n.x,n.y-62);c.restore()}};
// sunak çizimi
{const _de=drawEvent;drawEvent=function(c,ev,hv){if(ev.k!=='shrine')return _de.apply(this,arguments);const S=ev.S,col=S[3],t=G.t;
 c.save();c.globalCompositeOperation='lighter';glowXY(c,ev.x,ev.y-36,(hv?90:70)+Math.sin(t*2)*6,col+'55');c.restore();drawShadow(c,ev.x,ev.y,18);
 drawPx(c,shrineSprite(S[1]),ev.x,ev.y+2,3);
 c.save();c.globalCompositeOperation='lighter';c.fillStyle=col;for(let i=0;i<6;i++){const k=(t*.5+i/6)%1;c.globalAlpha=(1-k)*.9;c.fillRect(ev.x-18+i*7,ev.y-50-k*60,2,2)}c.restore();
 label(c,S[0],ev.x,ev.y-130,col,11)}}

/* ---------- 10) GÜÇLENDİRME: her basamak bir öncekinden daha değerli ---------- */
const ENHSTEP=[0,.04,.04,.04,.06,.06,.06,.09,.09,.09,.13,.13,.13,.18,.18,.18];
enhMul=function(it){const e=Math.min(15,it.enh||0);let m=1;for(let i=1;i<=e;i++)m+=ENHSTEP[i];return m};

/* ---------- 11) SAVAŞ BAŞLARKEN AÇIK OLAN HER ŞEY İPTAL ---------- */
{const _sb=startBattle;startBattle=async function(){try{
 if(G.gather){G.gather=null}
 const mp=$('pMini');if(mp&&mp.classList.contains('open')){if(typeof MG!=='undefined'&&MG){MG.over=true;MG=null}mp.classList.remove('open')}
 if(G.fish){try{G.fish=null;$('pFish')&&$('pFish').classList.remove('open')}catch(e){}}
 if(G.pz&&!G.pz.won){G.pz=null}
 if(G.openNpc)G.openNpc=null;closeAll(true)}catch(e){console.warn(e)}return _sb.apply(this,arguments)}}
// toplama: aynı düğüme tekrar tıklamak baştan başlatmaz
{const _ns=nodeStart;nodeStart=function(n){if(G.gather&&G.gather.n===n)return;return _ns.apply(this,arguments)}}
// limit (ulti): biraz daha zayıf
{const _hl=heroLimit;heroLimit=function(p){const L=_hl.apply(this,arguments);if(L.pow)L.pow=+(L.pow*.8).toFixed(2);if(L.heal)L.heal=+(L.heal*.85).toFixed(2);return L}}

/* ---------- 12) SANDIKLAR: keşfedilir, kilit açma becerisi, deneme hakkı, ödüle göre zorluk ---------- */
PROFN.lock='Kilit Açma';
const CHT=[['Eski Sandık','#c8b090'],['Sağlam Sandık','#7be07b'],['Demir Sandık','#6aaaff'],['Mühürlü Sandık','#c07cff'],['Kadim Hazine','#ffae3a']];
const chSeen=ch=>{const p=G.p;return !!(p&&p.chSeen&&p.chSeen[ch.id])};
function chTier(c){if(c.tier==null){let h=11;for(const x of c.id)h=(h*31+x.charCodeAt(0))%2147483647;const r=((h*16807)%2147483647)/2147483647;c.tier=r<.42?0:r<.72?1:r<.9?2:r<.98?3:4;if(c.gold)c.tier=Math.min(4,c.tier+1)}return c.tier}
const chTries=c=>{const p=G.p;p.chTry=p.chTry||{};return p.chTry[c.id]==null?3:p.chTry[c.id]};
setInterval(()=>{try{const p=G.p;if(!p||!G.chests||G.bt)return;p.chSeen=p.chSeen||{};for(const ch of G.chests){if(p.chSeen[ch.id]||p.opened.includes(ch.id))continue;if(Math.hypot(p.x-ch.x,p.y-ch.y)<230){p.chSeen[ch.id]=1;const T=CHT[chTier(ch)];sfx('k2:lvl',.25);feed('<b style="color:'+T[1]+'">✧ Gizli bir sandık buldun:</b> '+T[0],1)}}}catch(e){}},400);
function chReward(c,q){const p=G.p,t=chTier(c),lv=G.Z.lv[1],g=Math.round((10+lv*5)*[1,1.6,2.6,4,6][t]*(1+(q||0)*.3));p.gold+=g;let m='+'+fmtN(g)+' altın';
 if(Math.random()<[.25,.6,1,1,1][t]){const it=genItem(evLv(lv),Math.max(1,t),undefined,p.cls);giveItem(it);m+=', <span style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</span>'}
 if(t>=3){m+=', '+dropGem(lv)}if(t>=4){addMat('Şans Tozu',1);m+=', Şans Tozu'}return m}
function chDone(c,res){const p=G.p,t=chTier(c);
 if(res.ok){G._chestBypass=1;try{openChest(c)}finally{G._chestBypass=0}const m=chReward(c,res.q);profXp('lock',3+t*3,'Kilit Açma');notify('gather',CHT[t][0]+' açıldı',m.replace(/<[^>]+>/g,''));toast('🔓 '+CHT[t][0]+': '+m,true)}
 else{p.chTry=p.chTry||{};p.chTry[c.id]=chTries(c)-1;profXp('lock',1,'Kilit Açma');
  if(p.chTry[c.id]<=0){p.opened.push(c.id);sfx('k:fail',.6);burst(c.x,c.y-12,'#8a6a40',22,180,.8,3);toast('💥 Kilit kırıldı ve sandık parçalandı. İçindekiler mahvoldu.',true)}
  else toast('Kilit dayandı. Kalan deneme hakkı: '+p.chTry[c.id])}
 refreshUI();saveGame()}
{const _oc=openChest;openChest=function(c){const p=G.p;if(!c||p.opened.includes(c.id)||c.mimic||G._chestBypass)return _oc.apply(this,arguments);
 const t=chTier(c),L=profGet('lock').lv,pins=2+t,picks=Math.min(5,2+Math.floor(L/8));
 if(MGSKIP){const ch=Math.max(.08,Math.min(.95,.62+L*.012-t*.16));chDone(c,Math.random()<ch?{ok:true,q:.3}:{ok:false});return}
 mgOpen('lock',{pins,diff:t,title:'🔒 '+CHT[t][0],desc:'Kilit Açma Sv '+L+' · deneme hakkı '+chTries(c)+'/3 · maymuncuk '+picks+'. Maymuncuk dişin üstündeyken tıkla. Hakların biterse sandık parçalanır!'},res=>{if(!res)return;chDone(c,res)});
 try{if(MG&&MG.mode==='lock'){MG.picks=picks;const np=MG.newPin;MG.newPin=()=>{np();MG.tw=Math.min(.7,MG.tw*(1+L*.015))};MG.newPin()}}catch(e){}}}
{const _mt=mapTipHTML;mapTipHTML=function(o){if(o.t==='c'&&o.o){const c=o.o,t=chTier(c),T=CHT[t];return '<div class=ttl style="color:'+T[1]+'">'+T[0]+'</div><div class=trow><span>Kilit zorluğu</span><b>'+'◆'.repeat(t+1)+'◇'.repeat(4-t)+'</b></div><div class=trow><span>Deneme hakkı</span><b>'+chTries(c)+' / 3</b></div><div class=trow><span>Kilit Açma</span><b>Sv '+profGet('lock').lv+'</b></div><p class=mt>Tıkla: kilidi aç. Ne kadar değerliyse o kadar zor.</p>'}return _mt.apply(this,arguments)}}
{const _dc=drawChest;drawChest=function(c,ch,hv){const t=chTier(ch);if(t>=2){c.save();c.globalCompositeOperation='lighter';glowXY(c,ch.x,ch.y-12,26+Math.sin(G.t*3+ch.x)*4,CHT[t][1]+'44');c.restore()}return _dc.apply(this,arguments)}}

/* ---------- 13) YABANİ TOPLAMA: mantar, meyve, bal (aşçılık malzemeleri) ---------- */
NODEK.forage={n:'Yabani Ürün',ic:'❀',prop:'mush_red',c:'#e8a870',mats:['Orman Mantarı','Yaban Mersini','Yabani Sarımsak','Bal Peteği','Trüf Mantarı'],sk:'Toplayıcılık'};
PROFN.forage='Toplayıcılık';GATHER_ST.forage=Object.assign({},GATHER_ST.herb,{lab:'Toplanıyor'});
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

/* =======================================================================
   MODULE: js/features/world/puzzles.js
   ======================================================================= */
/* ==== Eldoria 7.1: yeni bulmacalar (taş itme, karanlık labirent, kayan taşlar, sönmüş mangallar, kayıp rün parçaları) ==== */
Object.assign(PZT,{
 push:{n:'Taş Yolu',d:'Kayaları it, hepsini parlayan basınç taşlarına yerleştir; kapı açılınca çıkışa yürü. Ok tuşları / WASD ya da yön düğmeleri. Kayayı çekemezsin, köşeye sıkıştırırsan baştan başla.',c:'#d8b070'},
 maze:{n:'Karanlık Labirent',d:'Mühürün içindeki karanlık geçitlerde yolunu bul. Sadece çevreni görebilirsin. Ok tuşları / WASD.',c:'#8aa8ff'},
 slide:{n:'Kayan Taşlar',d:'Taşları boş yere kaydırarak rünleri sıraya diz (1\'den başlayarak, boşluk sağ altta).',c:'#ffd0a0'},
 torch:{n:'Sönmüş Mangallar',d:'Mührün çevresinde sönmüş mangallar var. Mühürdeki dizeyi oku ve mangalları doğru sırayla yak. Yanlış sıra hepsini söndürür.',c:'#ff9a4a'},
 shard:{n:'Kayıp Rün Parçaları',d:'Mührün kırık parçaları çevreye saçılmış. Yaklaşınca parıldarlar. Hepsini bul ve mühre geri getir.',c:'#9fe8c8'}});
['push','torch','maze','shard','slide'].forEach((k,i)=>PZORDER.splice(2+i*2,0,k));
const PZWORLD={torch:1,shard:1};
const pzR=s=>{let x=s;return ()=>(x=(x*16807)%2147483647)/2147483647};
const pzSeed=id=>{let h=7;for(const ch of id)h=(h*31+ch.charCodeAt(0))%2147483647;return h||1};

/* ---- Taş Yolu: geriye doğru çekerek üretilir, her zaman çözülebilir ---- */
function pushGen(d){const W=[7,8,9,10,10][d-1],H=[6,7,8,8,9][d-1],K=[1,2,2,3,3][d-1];
 for(let tr=0;tr<200;tr++){const g=[];for(let y=0;y<H;y++){const r=[];for(let x=0;x<W;x++)r.push(x===0||y===0||x===W-1||y===H-1||Math.random()<.09?1:0);g.push(r)}
  const free=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(!g[y][x])free.push([x,y]);if(free.length<K*4+6)continue;
  free.sort(()=>Math.random()-.5);const goals=free.slice(0,K).filter(([x,y])=>!(g[y-1][x]&&g[y][x-1]));if(goals.length<K)continue;
  let B=goals.map(a=>a.slice()),P=free[K].slice();const isB=(x,y)=>B.findIndex(b=>b[0]===x&&b[1]===y);
  const D=[[1,0],[-1,0],[0,1],[0,-1]];
  for(let s=0;s<40+d*35;s++){const [dx,dy]=D[Math.floor(Math.random()*4)],nx=P[0]+dx,ny=P[1]+dy;if(g[ny][nx]||isB(nx,ny)>=0)continue;const bi=isB(P[0]-dx,P[1]-dy);if(bi>=0&&Math.random()<.72)B[bi]=[P[0],P[1]];P=[nx,ny]}
  if(B.some(b=>goals.some(o=>o[0]===b[0]&&o[1]===b[1])))continue;
  // çıkış: alt duvarda, üstü boş olan bir hücre
  const ex=[];for(let x=1;x<W-1;x++)if(!g[H-2][x])ex.push(x);if(!ex.length)continue;const exX=ex[Math.floor(Math.random()*ex.length)];
  return {W,H,g,B,P,O:goals,E:[exX,H-1],B0:B.map(b=>b.slice()),P0:P.slice()}}
 return {W:7,H:4,g:[[1,1,1,1,1,1,1],[1,0,0,0,0,0,1],[1,0,0,0,0,0,1],[1,1,1,1,1,1,1]],B:[[3,1]],P:[1,1],O:[[5,1]],E:[3,3],B0:[[3,1]],P0:[1,1]}}
function pushMove(S,dx,dy){const L=S.lv,nx=L.P[0]+dx,ny=L.P[1]+dy;const onPlates=()=>L.O.every(o=>L.B.some(b=>b[0]===o[0]&&b[1]===o[1]));
 if(nx===L.E[0]&&ny===L.E[1]){if(onPlates()){L.P=[nx,ny];S.moves++;return pzWin()}toast('Kapı kapalı: önce tüm basınç taşlarını kayalarla kapat.');return}
 if(ny<0||ny>=L.H||nx<0||nx>=L.W||L.g[ny][nx])return;const bi=L.B.findIndex(b=>b[0]===nx&&b[1]===ny);
 if(bi>=0){const bx=nx+dx,by=ny+dy;if(L.g[by][bx]||(bx===L.E[0]&&by===L.E[1])||L.B.some(b=>b[0]===bx&&b[1]===by)){sfx('miss-2',.3);return}L.B[bi]=[bx,by];sfx('k:earth1',.35);if(L.O.some(o=>o[0]===bx&&o[1]===by))blip(760)}
 else blip(420);L.P=[nx,ny];S.moves++;renderPuzzle();if(onPlates()&&!S._open){S._open=1;sfx('k2:lvl',.4);toast('Kapı açıldı! Çıkışa yürü.')}}
function pushHTML(S){const L=S.lv,open=L.O.every(o=>L.B.some(b=>b[0]===o[0]&&b[1]===o[1]));let h='<div class="pzpush" style="grid-template-columns:repeat('+L.W+',1fr);width:'+(L.W*44)+'px">';
 for(let y=0;y<L.H;y++)for(let x=0;x<L.W;x++){let c='fl',t='';if(L.g[y][x])c='wl';if(L.O.some(o=>o[0]===x&&o[1]===y))c+=' pl';if(x===L.E[0]&&y===L.E[1]){c='ex'+(open?' op':'');t=open?'⇩':'⛌'}
  const b=L.B.some(q=>q[0]===x&&q[1]===y),p=L.P[0]===x&&L.P[1]===y;h+='<i class="'+c+'">'+(b?'<b class="bd'+(L.O.some(o=>o[0]===x&&o[1]===y)?' on':'')+'"></b>':'')+(p?'<em class="pl8">☗</em>':'')+t+'</i>'}
 return h+'</div>'+pzPad()}
const pzPad=()=>'<div class="pzpad"><button data-pz="mv:0:-1">▲</button><div><button data-pz="mv:-1:0">◀</button><button data-pz="mv:0:1">▼</button><button data-pz="mv:1:0">▶</button></div></div>';

/* ---- Karanlık Labirent ---- */
function mazeGen(d){const n=[5,6,7,8,9][d-1],W=n*2+1,g=[];for(let y=0;y<W;y++)g.push(Array(W).fill(1));const st=[[1,1]];g[1][1]=0;
 while(st.length){const [x,y]=st[st.length-1];const nb=[[2,0],[-2,0],[0,2],[0,-2]].map(([a,b])=>[x+a,y+b,x+a/2,y+b/2]).filter(([a,b])=>a>0&&b>0&&a<W-1&&b<W-1&&g[b][a]).sort(()=>Math.random()-.5);
  if(!nb.length){st.pop();continue}const [a,b,mx,my]=nb[0];g[my][mx]=0;g[b][a]=0;st.push([a,b])}
 // bazı ek geçitler (döngü)
 for(let i=0;i<d*2;i++){const x=1+Math.floor(Math.random()*(W-2)),y=1+Math.floor(Math.random()*(W-2));if(g[y][x]&&((g[y][x-1]===0&&g[y][x+1]===0)||(g[y-1][x]===0&&g[y+1][x]===0)))g[y][x]=0}
 const dist=Array.from({length:W},()=>Array(W).fill(-1)),q=[[1,1]];dist[1][1]=0;let far=[1,1];while(q.length){const [x,y]=q.shift();for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(!g[Y][X]&&dist[Y][X]<0){dist[Y][X]=dist[y][x]+1;q.push([X,Y]);if(dist[Y][X]>dist[far[1]][far[0]])far=[X,Y]}}}
 let key=null;if(d>=3){const de=[];for(let y=1;y<W-1;y++)for(let x=1;x<W-1;x++)if(!g[y][x]&&dist[y][x]>W&&[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>!g[y+b][x+a]).length===1&&!(x===far[0]&&y===far[1]))de.push([x,y]);if(de.length)key=de[Math.floor(Math.random()*de.length)]}
 const seen=new Set();for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)if(Math.abs(a)+Math.abs(b)<=2)seen.add((1+a)+','+(1+b));return {W,g,P:[1,1],E:far,key,hasKey:!key,seen}}
function mazeMove(S,dx,dy){const M=S.mz,x=M.P[0]+dx,y=M.P[1]+dy;if(M.g[y][x]){sfx('miss-2',.2);return}M.P=[x,y];S.moves++;blip(380);
 for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)if(Math.abs(a)+Math.abs(b)<=2)M.seen.add((x+a)+','+(y+b));
 if(M.key&&x===M.key[0]&&y===M.key[1]){M.key=null;M.hasKey=true;sfx('k2:lvl',.4);toast('🗝 Mühür anahtarını buldun! Çıkışa koş.')}
 if(x===M.E[0]&&y===M.E[1]){if(M.hasKey)return pzWin();toast('Çıkış mühürlü: önce labirentteki 🗝 anahtarı bul.')}renderPuzzle()}
function mazeHTML(S){const M=S.mz,cs=Math.max(18,Math.min(30,Math.floor(440/M.W)));let h='<p class="pzst">'+(M.key?'🗝 Anahtar: bulunmadı':'')+'</p><div class="pzmaze" style="grid-template-columns:repeat('+M.W+','+cs+'px)">';
 for(let y=0;y<M.W;y++)for(let x=0;x<M.W;x++){const dd=Math.abs(x-M.P[0])+Math.abs(y-M.P[1]),vis=dd<=2,sn=M.seen.has(x+','+y);let c=M.g[y][x]?'w':'f';if(!vis)c+=sn?' dim':' dk';
  let t='';if(x===M.P[0]&&y===M.P[1])t='<em>☗</em>';else if(M.key&&x===M.key[0]&&y===M.key[1]&&(vis||sn))t='🗝';else if(x===M.E[0]&&y===M.E[1]&&(vis||sn))t='✦';h+='<i class="'+c+'">'+t+'</i>'}
 return h+'</div>'+pzPad()}

/* ---- Kayan Taşlar ---- */
function slideGen(d){const n=d>=4?4:3,N=n*n,t=[...Array(N).keys()].map(i=>(i+1)%N);let e=N-1;const moves=40+d*40;let last=-1;
 for(let i=0;i<moves;i++){const nb=pzNb(e,n).filter(j=>j!==last);const j=nb[Math.floor(Math.random()*nb.length)];t[e]=t[j];t[j]=0;last=e;e=j}
 if(t.every((v,i)=>v===(i+1)%N)){const j=pzNb(e,n)[0];t[e]=t[j];t[j]=0}return {n,t}}
const SLRN=['','ᚠ','ᚢ','ᚦ','ᚨ','ᚱ','ᚲ','ᚷ','ᚹ','ᚺ','ᚾ','ᛁ','ᛃ','ᛇ','ᛈ','ᛉ'];
function slideHTML(S){const T=S.sl;return '<div class="pzslide" style="grid-template-columns:repeat('+T.n+',1fr);width:'+(T.n*70)+'px">'+T.t.map((v,i)=>v?'<button class="sl'+(v===i+1?' ok':'')+'" data-pz="c:'+i+'"><b>'+v+'</b><small>'+SLRN[v]+'</small></button>':'<i class="sl e"></i>').join('')+'</div>'}

/* ---- dünya bulmacaları: mangallar ve parçalar ---- */
const TSYM=[['☀','Güneş'],['☾','Ay'],['✦','Yıldız'],['♆','Deniz'],['⚶','Rüzgâr']];
const TVERSE=['{0} doğunca uyanır yol; ardından {1} gelir, sonra {2} ışıldar{3}.','Önce {0}, sonra {1}; {2} üçüncüdür{3}.','Kadimler {0} ile başladı, {1} ile sürdü, {2} ile mühürledi{3}.'];
const PW=()=>G.p.pzw||(G.p.pzw={});
function pzWorldSetup(){try{const W=G.W,p=G.p;if(!W||!W.puz)return;G.events=(G.events||[]).filter(e=>!e.pzo);G.pzShards=[];
 for(const z of W.puz){if(!PZWORLD[z.type]||(p.puz&&p.puz[z.id]))continue;const R=pzR(pzSeed(z.id)),st=PW()[z.id]||(PW()[z.id]={lit:[],found:[]});
  const n=z.type==='torch'?Math.min(5,3+Math.floor(z.d/2)):Math.min(5,2+Math.ceil(z.d/2));const pts=[];
  for(let t=0;t<600&&pts.length<n;t++){const a=R()*6.283,rr=(z.type==='torch'?200:340)+R()*(z.type==='torch'?240:460),x=z.x+Math.cos(a)*rr,y=z.y+Math.sin(a)*rr*.8;
   if(x<150||y<150||x>WZ.w-150||y>WZ.h-150||blockedAt(x,y,22)||pts.some(q=>Math.hypot(q[0]-x,q[1]-y)<140))continue;pts.push([x,y])}
  if(z.type==='torch'){if(!st.order){const o=[...Array(pts.length).keys()].sort(()=>R()-.5);st.order=o;st.sym=pts.map((_,i)=>i%TSYM.length)}
   pts.forEach((q,i)=>G.events.push({k:'pzt',pzo:1,pz:z.id,i,x:q[0],y:q[1],t:1e12}))}
  else{st.pts=pts;st.n=pts.length}}}catch(e){console.warn(e)}}
function torchVerse(z){const st=PW()[z.id];if(!st||!st.order)return '';const nm=st.order.map(i=>'<b>'+TSYM[st.sym[i]][1]+' '+TSYM[st.sym[i]][0]+'</b>');const R=pzR(pzSeed(z.id)+3);
 const v=TVERSE[Math.floor(R()*TVERSE.length)];return v.replace('{0}',nm[0]).replace('{1}',nm[1]).replace('{2}',nm[2]||'').replace('{3}',nm.length>3?', en son '+nm.slice(3).join(' ve '):'')}
{const _ez=enterZone;enterZone=async function(){const r=await _ez.apply(this,arguments);pzWorldSetup();return r}}
// parçalar sadece yakınken görünür
setInterval(()=>{try{const p=G.p,W=G.W;if(!p||!W||!W.puz||G.bt)return;G.events=G.events||[];
 for(const z of W.puz){if(z.type!=='shard'||(p.puz&&p.puz[z.id]))continue;const st=PW()[z.id];if(!st||!st.on||!st.pts)continue;
  st.pts.forEach((q,i)=>{if(st.found.includes(i))return;const near=Math.hypot(p.x-q[0],p.y-q[1])<260,has=G.events.find(e=>e.k==='pzf'&&e.pz===z.id&&e.i===i);if(near&&!has)G.events.push({k:'pzf',pzo:1,pz:z.id,i,x:q[0],y:q[1],t:1e12});if(!near&&has)G.events=G.events.filter(e=>e!==has)})}
 // yön ipucu
 let hint=$('pzhint');const act=W.puz.find(z=>z.type==='shard'&&PW()[z.id]&&PW()[z.id].on&&!(p.puz&&p.puz[z.id]));
 if(!act){if(hint)hint.hidden=true;return}if(!hint){hint=document.createElement('div');hint.id='pzhint';$('hud').appendChild(hint)}
 const st=PW()[act.id];let best=1e9;st.pts.forEach((q,i)=>{if(!st.found.includes(i))best=Math.min(best,Math.hypot(p.x-q[0],p.y-q[1]))});
 const tx=best<260?'<b style="color:#ff6a4a">Çok sıcak!</b>':best<500?'<b style="color:#ffb04a">Sıcak</b>':best<900?'<b style="color:#e8e0a0">Ilık</b>':'<b style="color:#8ab8ff">Soğuk</b>';
 hint.hidden=false;hint.innerHTML='❖ Rün parçaları '+st.found.length+'/'+st.n+' · '+tx}catch(e){}},500);
function pzWorldWin(z){const p=G.p;G.pz={pz:z,type:z.type,d:z.d,moves:0};openPanel('pPuz');pzWin();G.events=G.events.filter(e=>e.pz!==z.id)}
{const _ue=useEvent;useEvent=function(ev){if(ev.k!=='pzt'&&ev.k!=='pzf')return _ue.apply(this,arguments);const W=G.W,z=W.puz.find(q=>q.id===ev.pz),st=PW()[ev.pz];if(!z||!st)return;
 if(ev.k==='pzt'){if(st.lit.includes(ev.i))return;const next=st.order[st.lit.length];
  if(ev.i===next){st.lit.push(ev.i);sfx('fire',.4);burst(ev.x,ev.y-30,'#ffb04a',18,160,.7,3);if(st.lit.length===st.order.length){sfx('k2:win',.5);banner('❖ Gizli geçit açıldı!','Mühür kendiliğinden çözüldü');pzWorldWin(z)}else toast('Mangal tutuştu ('+st.lit.length+'/'+st.order.length+')')}
  else{st.lit=[];sfx('miss-2',.5);toast('Alevler söndü! Sıra yanlış. Mühürdeki dizeyi oku.')}}
 else{if(st.found.includes(ev.i))return;st.found.push(ev.i);G.events=G.events.filter(e=>e!==ev);sfx('k2:lvl',.35);burst(ev.x,ev.y-10,'#9fe8c8',20,180,.7,3);
  toast('❖ Rün parçası bulundu ('+st.found.length+'/'+st.n+')'+(st.found.length>=st.n?' · hepsi tamam, mühre dön!':''))}}}
{const _de=drawEvent;drawEvent=function(c,ev,hv){if(ev.k==='pzt'){const st=PW()[ev.pz],lit=st&&st.lit.includes(ev.i),sym=st?TSYM[st.sym[ev.i]][0]:'?';
  drawShadow(c,ev.x,ev.y,14);c.save();c.fillStyle='#4a4a56';c.fillRect(ev.x-6,ev.y-26,12,26);c.fillStyle='#6a6a78';c.fillRect(ev.x-6,ev.y-26,5,26);c.fillStyle='#3a3a44';c.beginPath();c.ellipse(ev.x,ev.y-28,18,7,0,0,6.283);c.fill();c.fillStyle='#2a1a10';c.beginPath();c.ellipse(ev.x,ev.y-29,14,4,0,0,6.283);c.fill();
  c.font='bold 14px serif';c.textAlign='center';c.fillStyle=lit?'#ffe08a':'#a8a8b8';c.fillText(sym,ev.x,ev.y-8);
  if(lit){c.globalCompositeOperation='lighter';glowXY(c,ev.x,ev.y-40,46+Math.sin(G.t*9+ev.i)*5,'rgba(255,150,60,.45)');for(let i=0;i<6;i++){const k=(G.t*1.6+i/6)%1;c.globalAlpha=1-k;c.fillStyle=i%2?'#ffd060':'#ff7a2a';c.fillRect(ev.x-6+((i*5)%12),ev.y-32-k*26,3,4)}}c.restore();
  if(hv)label(c,'Sönmüş Mangal '+sym,ev.x,ev.y-60,'#ffb070',11);return}
 if(ev.k==='pzf'){c.save();c.globalCompositeOperation='lighter';const k=.5+.5*Math.sin(G.t*4+ev.i);glowXY(c,ev.x,ev.y-8,22+k*10,'rgba(150,240,200,.5)');c.fillStyle='#d8fff0';c.fillRect(ev.x-1,ev.y-18,2,12);c.fillRect(ev.x-6,ev.y-13,12,2);c.restore();
  c.save();c.fillStyle='#6a8a80';c.beginPath();c.moveTo(ev.x-6,ev.y);c.lineTo(ev.x,ev.y-10);c.lineTo(ev.x+7,ev.y-2);c.closePath();c.fill();c.restore();if(hv)label(c,'Rün Parçası',ev.x,ev.y-30,'#9fe8c8',11);return}
 return _de.apply(this,arguments)}}
{const _mt=mapTipHTML;mapTipHTML=function(o){if(o.t==='v'&&o.o&&(o.o.k==='pzt'||o.o.k==='pzf'))return o.o.k==='pzt'?'<div class=ttl style="color:#ffb070">Sönmüş Mangal</div><p>Mühürdeki dizeye göre doğru sırada yak.</p><p class=mt>Tıkla: yak</p>':'<div class=ttl style="color:#9fe8c8">Rün Parçası</div><p class=mt>Tıkla: al</p>';return _mt.apply(this,arguments)}}

/* ---- panel tarafı ---- */
{const _op=openPuzzle;openPuzzle=function(pz){const N={push:1,maze:1,slide:1,torch:1,shard:1};if(!N[pz.type])return _op.apply(this,arguments);if(G.p.puz&&G.p.puz[pz.id]){toast('Bu mühür zaten çözüldü.');return}
 const S={pz,type:pz.type,d:pz.d,moves:0};if(pz.type==='push')S.lv=pushGen(pz.d);else if(pz.type==='maze')S.mz=mazeGen(pz.d);else if(pz.type==='slide')S.sl=slideGen(pz.d);
 else if(pz.type==='shard'){const st=PW()[pz.id]||(PW()[pz.id]={lit:[],found:[]});if(!st.pts)pzWorldSetup();if(st.on&&st.found.length>=st.n){pzWorldWin(pz);return}}
 G.pz=S;openPanel('pPuz');renderPuzzle()}}
{const _rp=renderPuzzle;renderPuzzle=function(){const S=G.pz,B=$('puzBody');if(!S||!B||S.won||!({push:1,maze:1,slide:1,torch:1,shard:1})[S.type])return _rp.apply(this,arguments);const T=PZT[S.type];
 $('puzTitle').innerHTML='<span style="color:'+T.c+'">❖ '+T.n+'</span> <small class="mt">· zorluk '+'◆'.repeat(S.d)+'◇'.repeat(5-S.d)+'</small>';let h='<p class="mt pzd">'+T.d+'</p>';
 if(S.type==='push')h+=pushHTML(S);else if(S.type==='maze')h+=mazeHTML(S);else if(S.type==='slide')h+=slideHTML(S);
 else if(S.type==='torch'){const st=PW()[S.pz.id]||{lit:[],order:[]};h+='<div class="pzverse">“'+torchVerse(S.pz)+'”</div><p class="pzst">Yanan mangal: <b>'+(st.lit||[]).length+'</b> / '+(st.order||[]).length+' · mangallar mührün çevresinde, birkaç adım ötede.</p>'}
 else if(S.type==='shard'){const st=PW()[S.pz.id]||{found:[]};h+='<div class="pzverse">“Kırıldım, saçıldım. Beni toplayan kapımı açar.”</div><p class="pzst">Bulunan parça: <b>'+st.found.length+'</b> / '+(st.n||'?')+'</p>'+(st.on?'<p class="mt">Arama sürüyor. Ekrandaki sıcak/soğuk ipucunu izle.</p>':'<button class="btn gold" data-pz="hunt">Aramaya Başla</button>')}
 if(!PZWORLD[S.type])h+='<div class="pzfoot"><span class="mt">Hamle: '+(S.moves||0)+'</span><button class="btn sm ghost" data-pz="reset">Baştan Başla</button></div>';
 B.innerHTML=h}}
{const _pa=pzAct;pzAct=function(a){const S=G.pz;if(!S||!({push:1,maze:1,slide:1,torch:1,shard:1})[S.type])return _pa.apply(this,arguments);const [k,v,w]=a.split(':');
 if(k==='reset'){if(S.type==='push'){S.lv.B=S.lv.B0.map(b=>b.slice());S.lv.P=S.lv.P0.slice();S._open=0;S.moves=0}else openPuzzle(S.pz);renderPuzzle();return}
 if(k==='mv'){if(S.type==='push')pushMove(S,+v,+w);else if(S.type==='maze')mazeMove(S,+v,+w);return}
 if(k==='hunt'){const st=PW()[S.pz.id];if(st){st.on=1;toast('Rün parçalarını ara: ekranın üstünde sıcak/soğuk ipucu var.');closeAll()}return}
 if(S.type==='slide'&&k==='c'){const T=S.sl,i=+v,e=T.t.indexOf(0);if(pzNb(e,T.n).includes(i)){T.t[e]=T.t[i];T.t[i]=0;S.moves++;blip(460);if(T.t.every((x,j)=>x===(j+1)%(T.n*T.n)))return pzWin()}renderPuzzle()}}}
document.addEventListener('keydown',e=>{const S=G.pz;if(!S||S.won||!$('pPuz')||!$('pPuz').classList.contains('open')||!(S.type==='push'||S.type==='maze'))return;
 const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0],W:[0,-1],S:[0,1],A:[-1,0],D:[1,0]}[e.key];if(!m)return;e.preventDefault();e.stopPropagation();
 if(S.type==='push')pushMove(S,m[0],m[1]);else mazeMove(S,m[0],m[1])},true);
// üst olay listesinde bulmaca nesneleri görünmesin
setInterval(()=>{try{if(G.events&&G.events.some(e=>e.pzo&&e.t<1e11))G.events.forEach(e=>{if(e.pzo)e.t=1e12})}catch(e){}},5000);

/* =======================================================================
   MODULE: js/town_assets.js
   ======================================================================= */
window.TOWNP={"tb_stone_chapel_great":[0,0,128,192,0.98],"tb_timber_chapel_great":[130,0,128,192,0.98],"tc_cot_a":[260,0,124,176,0.98],"tc_cot_b":[386,0,124,176,0.98],"tc_cot_c":[512,0,124,176,0.98],"tc_cot_d":[638,0,124,176,0.98],"tc_long_e":[764,0,230,176,0.98],"tc_long_f":[996,0,230,176,0.98],"tb_palisade_gate_ew":[1228,0,56,160,0.98],"tb_stone_chapel_hill":[1286,0,128,160,0.98],"tb_stone_gate_ew":[1416,0,56,160,0.98],"tb_stone_hall_great":[1474,0,224,160,0.98],"tb_timber_chapel_hill":[1700,0,128,160,0.98],"tb_timber_gate_ew":[1830,0,56,160,0.98],"tb_timber_hall_great":[0,194,224,160,0.98],"td_stall0":[226,194,64,160,0.97],"td_stall1":[292,194,64,160,0.97],"td_stall2":[358,194,64,160,0.97],"td_stall3":[424,194,64,160,0.97],"tb_stone_auction_great":[490,194,192,128,0.98],"tb_stone_house_manor":[684,194,160,128,0.98],"tb_stone_house_tall":[846,194,96,128,0.98],"tb_stone_house_wide":[944,194,128,128,0.98],"tb_stone_inn_great":[1074,194,192,128,0.98],"tb_stone_smithy_great":[1268,194,128,128,0.98],"tb_timber_auction_great":[1398,194,192,128,0.98],"tb_timber_house_manor":[1592,194,160,128,0.98],"tb_timber_house_narrow":[1754,194,64,128,0.98],"tb_timber_house_tall":[1820,194,96,128,0.98],"tb_timber_house_wide":[1918,194,128,128,0.98],"tb_timber_inn_great":[0,356,192,128,0.98],"tb_timber_smithy_great":[194,356,128,128,0.98],"td_tent_s":[324,356,124,128,0.97],"tb_stone_chapel":[450,356,32,112,0.98],"tb_timber_chapel":[484,356,32,112,0.98],"tb_palisade_gate_ns_back":[518,356,144,96,0.98],"tb_palisade_gate_ns":[664,356,144,96,0.98],"tb_stone_auction":[810,356,96,96,0.98],"tb_stone_fountain":[908,356,96,96,0.98],"tb_stone_gate_ns_back":[1006,356,144,96,0.98],"tb_stone_gate_ns":[1152,356,144,96,0.98],"tb_stone_hall":[1298,356,96,96,0.98],"tb_stone_house_gable":[1396,356,64,96,0.98],"tb_stone_house_row":[1462,356,96,96,0.98],"tb_stone_inn_harbour":[1560,356,128,96,0.98],"tb_stone_smithy":[1690,356,32,96,0.98],"tb_timber_auction":[1724,356,96,96,0.98],"tb_timber_fountain":[1822,356,96,96,0.98],"tb_timber_gate_ns_back":[0,486,144,96,0.98],"tb_timber_gate_ns":[146,486,144,96,0.98],"tb_timber_hall_long":[292,486,160,96,0.98],"tb_timber_hall":[454,486,96,96,0.98],"tb_timber_house_gable":[552,486,64,96,0.98],"tb_timber_smithy":[618,486,32,96,0.98],"td_well_roof":[652,486,66,96,0.97],"td_lamp":[720,486,32,96,0.98],"td_wagon_b":[754,486,112,90,0.97],"td_wagon_r":[868,486,112,90,0.97],"td_wagon_g":[982,486,112,90,0.97],"td_wagon":[1096,486,112,88,0.97],"td_monument":[1210,486,90,80,0.97],"td_woodshed":[1302,486,64,80,0.97],"td_hay_round":[1368,486,64,74,0.97],"tb_palisade_pier_tall":[1434,486,32,64,0.98],"tb_palisade_tower":[1468,486,32,64,0.98],"tb_stone_house_cottage":[1502,486,64,64,0.98],"tb_stone_house_croft":[1568,486,64,64,0.98],"tb_stone_house_lane":[1634,486,64,64,0.98],"tb_stone_inn":[1700,486,96,64,0.98],"tb_stone_pier_tall":[1798,486,32,64,0.98],"tb_stone_tower":[1832,486,32,64,0.98],"tb_timber_house_cottage":[1866,486,64,64,0.98],"tb_timber_house_croft":[1932,486,64,64,0.98],"tb_timber_house_lane":[0,584,64,64,0.98],"tb_timber_inn_deck":[66,584,96,64,0.98],"tb_timber_inn":[164,584,96,64,0.98],"tb_timber_pier_tall":[262,584,32,64,0.98],"tb_timber_tower":[296,584,32,64,0.98],"td_fountain":[330,584,64,64,0.97],"td_haycover":[396,584,64,64,0.97],"td_cart_hand":[462,584,88,64,0.97],"td_cart_open":[552,584,118,64,0.97],"td_stand":[672,584,96,64,0.97],"td_rack":[770,584,56,64,0.97],"td_ban_w":[828,584,32,58,0.97],"td_ban_b":[862,584,32,58,0.97],"td_ban_g":[896,584,32,58,0.97],"td_ban_r":[930,584,32,58,0.97],"td_ban_y":[964,584,32,58,0.97],"td_ban_k":[998,584,32,58,0.97],"td_well_ring":[1032,584,64,48,0.97],"td_st_angel":[1098,584,32,48,0.97],"td_st_maiden":[1132,584,32,48,0.97],"td_st_wolf":[1166,584,32,48,0.97],"td_st_knight":[1200,584,32,48,0.97],"td_st_child":[1234,584,32,48,0.97],"td_firewood":[1268,584,48,48,0.97],"td_cart_s1":[1318,584,48,48,0.97],"td_cart_s2":[1368,584,64,48,0.97],"td_hay_heap":[1434,584,60,48,0.97],"td_hay_bales":[1496,584,128,48,0.97],"td_barrel_s":[1626,584,32,48,0.97],"td_target":[1660,584,32,48,0.97],"td_table":[1694,584,64,36,0.97],"tb_palisade_pier":[1760,584,32,32,0.98],"tb_stone_board":[1794,584,32,32,0.98],"tb_stone_pier":[1828,584,32,32,0.98],"tb_timber_board":[1862,584,32,32,0.98],"tb_timber_pier":[1896,584,32,32,0.98],"td_trough":[1930,584,80,32,0.97],"td_anvil":[2012,584,32,32,0.97],"td_bench":[0,650,64,28,0.97]};

/* =======================================================================
   MODULE: js/features/world/persistent-zones-and-settlements.js
   ======================================================================= */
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
