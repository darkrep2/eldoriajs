'use strict';
/* ================= Dünya / bölge ================= */
const TS=32,WZ={w:6400,h:4000};let ZOOM=1.25;let TW=WZ.w/TS,TH=WZ.h/TS;
/* Bölge temaları: tek sanat ailesi (LPC). pat: [zemin, gürültü frekansı, eşik] */
const TR_ROUND=['tree_round','tree_round2'],TR_PINE=['tree_pine','tree_pine2'];
const THM={
 meadow:{base:'grass',pat:[['grassd',.004,.64],['grassf',.009,.70]],road:'dirt',wat:'water',trees:TR_ROUND.concat(['cn_meadow1','cn_meadow2','tree_green','cn_meadow3','tree_bush','tree_round']),rocks:['boulder_tan','rock_grey_tall','stump_big','boulder_ivy'],deco:['fl_yellow','fl_red','fl_mix','fl_white','fl_blue','bush1','bush2','grass_s','redflowers','stones_tan','bushes_s'],bld:'timber',dens:.26,ponds:5,sky:['#7ab8e8','#d8ecd0'],far:'#5f8a5a'},
 forest:{base:'grassd',pat:[['grass',.005,.62],['dirt2',.008,.74]],road:'dirt',wat:'water',trees:TR_PINE.concat(['pine2','pine_tall','tree_leafy','cn_fen1','cn_fen2','tree_big','cn_highland2']),rocks:['boulder_ivy','stump_big','boulder_grey','boulder_ivy'],deco:['mush_red','mush_brown','fern','bush1','bush2','bush3','tallgrass','stump_s','grass_s'],bld:'timber',dens:.5,ponds:4,sky:['#2f5a52','#8aa88a'],far:'#2d4a38',tint:'rgba(10,40,30,.12)'},
 cave:{base:'rockd',pat:[['cobble',.006,.6],['dirtr',.01,.7]],road:'dirt',wat:'hole',trees:['spires','rock_grey_tall','menhir','boulder_grey','boulder_grey2'],rocks:['rock_grey_s','boulder_grey2'],deco:['stones_dark','stones_grey','skull','bone','mush_brown','ribs'],bld:'stone',dens:.16,ponds:6,dark:.62,sky:['#141016','#3a302a'],far:'#1e1a1a'},
 desert:{base:'sandy',pat:[['sandl',.005,.6],['dirt',.009,.76]],road:'sandl',wat:'water',trees:['palm','cactus_b','cactus_s','deadtree','palm'],rocks:['boulder_tan','boulder_tan2','rock_tan_tall','pillar_b1'],deco:['cactus_ball','stones_tan','ribs','skull','bone','deadbush','pebbles'],bld:'stone',dens:.1,ponds:2,sky:['#e9b86a','#f8e6bc'],far:'#c89a5a'},
 swamp:{base:'grassd',pat:[['dirtr',.006,.55],['grass',.01,.72]],road:'dirt',wat:'water',trees:['cn_fen1','cn_fen2','cn_fen3','deadtree','tree_sm2','tree_leafy'],rocks:['stump_big','boulder_ivy'],deco:['cattails','mush_brown','deadbush','bush1','fern','tallgrass','bone'],bld:'timber',dens:.3,ponds:10,sky:['#3a4a34','#80906a'],far:'#3a4a30',tint:'rgba(40,60,20,.14)'},
 canyon:{base:'sandl',pat:[['dirt',.005,.55],['dirtr',.008,.68]],road:'dirt2',wat:'water',trees:['deadtree','tree_autumn','tree_small','cn_ash1','tree_autumn'],rocks:['boulder_tan','boulder_tan2','rock_tan_tall','boulder_tan'],deco:['stones_tan','pebbles','deadbush','bone','rock_tan_s','rock_tan_s2'],bld:'timber',dens:.14,ponds:3,sky:['#d0784a','#f0c890'],far:'#a0603a'},
 snow:{base:'snow',pat:[['ice',.006,.7],['grassalt',.012,.82]],road:'dirt',wat:'water',trees:['snowpine1','snowpine2','cn_tundra1','cn_tundra2','cn_tundra3'],rocks:['boulder_grey','rock_grey_tall','rock_grey_s'],deco:['stones_white','stones_grey','deadbush','stone_flat'],bld:'timber',dens:.28,ponds:4,sky:['#9cbde0','#eef5fb'],far:'#b0c4d8'},
 coast:{base:'sand',pat:[['grass',.005,.64],['sandl',.009,.7]],road:'dirt',wat:'water',sea:1,trees:['palm','palm','tree_small','cn_meadow2','tree_green'],rocks:['boulder_tan','rock_tan_s','boulder_tan2'],deco:['stones_white','fl_white','bone','crate','barrel','pebbles'],bld:'timber',dens:.12,ponds:3,sky:['#5ab0e0','#d6eef8'],far:'#4a90b0'},
 cursed:{base:'grassd',pat:[['dirtr',.006,.55],['dirt2',.01,.7]],road:'cobble',wat:'water',trees:['deadtree','cn_ash1','cn_ash2','cn_ash3','deadtree'],rocks:['tomb','tomb_cross','tomb_slab','tomb_sq','graves','grave_tall','pillar_b2'],deco:['skull','bone','ribs','skullpike','deadbush','stones_dark','grave2'],bld:'stone',dens:.22,ponds:4,sky:['#2a2a3a','#5a5a6c'],far:'#2a2a34',tint:'rgba(30,30,60,.22)'},
 volcano:{base:'rockd',pat:[['dirtr',.006,.55],['cobble',.01,.72]],road:'dirt',wat:'lava',river:1,trees:['deadtree','spires','cn_ash2'],rocks:['boulder_grey','menhir','rock_grey_tall'],deco:['stones_dark','skull','bone','ribs'],bld:'stone',dens:.12,ponds:4,sky:['#2a0c08','#b8481c'],far:'#3a1810',tint:'rgba(120,30,0,.12)'},
 sky:{base:'grass',pat:[['snow',.006,.72],['grassalt',.01,.62]],road:'dirt',wat:'hole',trees:['cn_highland1','cn_highland2','cn_highland3','pine_tall','snowpine1'],rocks:['boulder_grey','rock_grey_tall','boulder_grey'],deco:['fl_blue','fl_white','stones_white','grass_s'],bld:'stone',dens:.2,ponds:6,sky:['#4a90e0','#e6f2ff'],far:'#8ab0d8'},
 crystal:{base:'cobble',pat:[['rockd',.006,.6],['dirt',.01,.72]],road:'sandl',wat:'water',trees:['spires','pillar','menhir'],rocks:['boulder_grey2','rock_grey_tall'],deco:['mush_red','mush_brown','stones_grey'],bld:'stone',dens:.14,ponds:6,dark:.5,glow:'rgba(90,200,255,',sky:['#0a1a2a','#2a5a7a'],far:'#1a3448'},
 shadow:{base:'rockd',pat:[['cobble',.006,.6],['dirtr',.01,.72]],road:'cobble',wat:'void',trees:['deadtree','pillar_b1','pillar_b2'],rocks:['tomb','menhir','tomb_cross'],deco:['skull','bone','skullpike','stones_dark'],bld:'stone',dens:.14,ponds:6,dark:.66,tint:'rgba(60,10,90,.2)',sky:['#0a0414','#3a1a4a'],far:'#1a0a24'},
 dragon:{base:'dirtr',pat:[['rockd',.006,.55],['sandl',.01,.75]],road:'dirt',wat:'lava',river:1,trees:['deadtree','spires','menhir'],rocks:['boulder_tan','boulder_grey','rock_grey_tall'],deco:['ribs','skull','bone','stones_dark'],bld:'stone',dens:.1,ponds:5,sky:['#300a06','#a83810'],far:'#401008',tint:'rgba(120,20,0,.14)'},
 citadel:{base:'cobble',pat:[['grassd',.006,.7],['dirt',.01,.7]],road:'sandl',wat:'hole',trees:['pillar','pillar_b1','pillar_b2','cn_ash3'],rocks:['brickruin','rubble_w','boulder_grey'],deco:['stones_grey','skull','crate','barrel'],bld:'stone',dens:.16,ponds:4,sky:['#1a1a24','#5a4a4a'],far:'#2a2428',tint:'rgba(20,20,40,.16)'},
 void:{base:'rockd',pat:[['cobble',.006,.55]],road:'cobble',wat:'void',trees:['pillar_b1','pillar_b2','menhir','spires'],rocks:['boulder_grey2','menhir'],deco:['skull','bone'],bld:'stone',dens:.1,ponds:9,dark:.6,tint:'rgba(70,20,120,.24)',sky:['#05000c','#2a0a4a'],far:'#14062a'}
};
const HAZ={water:1,brack:1,lava:1,hole:1,void:1};
// LPC otomatik döşeme: köşe maskesi -> blok içindeki parça (sütun,satır). bitler: TL=8 TR=4 BL=2 BR=1
const AT={1:[[0,2]],2:[[2,2]],4:[[0,4]],8:[[2,4]],3:[[1,2]],12:[[1,4]],10:[[2,3]],5:[[0,3]],14:[[1,0]],13:[[2,0]],11:[[1,1]],7:[[2,1]],9:[[2,4],[0,2]],6:[[0,4],[2,2]]};
function drawPiece(c,ter,col,row,x,y){c.drawImage(img('assets/w/terrain.png'),WA.terr[ter]+col*32,row*32,32,32,x,y,32,32)}
function vnoise(seed){const h=(x,y)=>{let n=x*374761393+y*668265263+seed*982451653;n=(n^(n>>>13))*1274126177;return((n^(n>>>16))>>>0)/4294967296};
 const sm=t=>t*t*(3-2*t);return(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=sm(x-xi),yf=sm(y-yi);const a=h(xi,yi),b=h(xi+1,yi),c=h(xi,yi+1),d=h(xi+1,yi+1);return a+(b-a)*xf+(c-a)*yf+(a-b-c+d)*xf*yf}}
function fbm(n,x,y){return n(x,y)*.6+n(x*2.1+17,y*2.1+5)*.28+n(x*4.3+3,y*4.3+31)*.12}
const BLD={timber:{shop:'b_timber_inn',smith:'b_timber_smithy',lore:'b_timber_chapel',quest:'b_timber_board',houses:['b_timber_house_cottage','b_timber_house_gable','b_timber_house_croft','b_timber_tower'],well:'well'},
 stone:{shop:'b_stone_inn',smith:'b_stone_smithy',lore:'b_stone_chapel',quest:'b_stone_board',houses:['b_stone_house_cottage','b_stone_house_manor','b_stone_tower','b_palisade_tower'],well:'b_stone_fountain'}};
function buildZone(zi){
 const Zn=ZONES[zi],T=THM[Zn.theme]||THM.meadow,R=mulb(zi*7919+13);WZ.w=zi===0?9600:11520;WZ.h=zi===0?6016:7200;TW=WZ.w/TS;TH=WZ.h/TS;const W=WZ.w,H=WZ.h,AR=W*H/(3840*2400);G.zi=zi;G.Z=Zn;
 const N1=vnoise(zi*31+7),N2=vnoise(zi*57+3),N3=vnoise(zi*91+11);
 const tier=zi<2?0:zi<8?1:2;const camp={x:[1000,1150,1300][tier],y:Math.round(H/2+(R()-.5)*600),r:[480,620,800][tier],tier};Zn.camp=camp;
 const boss={x:W-640,y:340+R()*(H-680)};Zn.bossPos=boss;
 const portals=[];
 if(zi>0)portals.push({x:150,y:camp.y+40,to:zi-1,dir:'prev',label:ZONES[zi-1].name});
 if(zi<ZONES.length-1)portals.push({x:W-170,y:cl(boss.y+(R()<.5?-1:1)*300,260,H-260),to:zi+1,dir:'next',label:ZONES[zi+1].name});
 Zn.portalsP=portals;
 const villages=[];{const nv=zi===0?2:3;for(let t=0;t<3000&&villages.length<nv;t++){const x=W*(.28+R()*.52),y=520+R()*(H-1040);if(Math.hypot(x-camp.x,y-camp.y)<2600||Math.hypot(x-boss.x,y-boss.y)<1700||portals.some(q=>Math.hypot(q.x-x,q.y-y)<900)||villages.some(v=>Math.hypot(v.x-x,v.y-y)<2300))continue;villages.push({x,y,r:430,i:villages.length,ty:(zi+villages.length)%3})}}
 const townNear0=(x,y,m)=>villages.some(v=>Math.hypot(x-v.x,y-v.y)<v.r+m);
 const wig=(a,b,n)=>{const pts=[{x:a.x,y:a.y}];for(let i=1;i<n;i++){const t=i/n;pts.push({x:a.x+(b.x-a.x)*t+(R()-.5)*300,y:cl(a.y+(b.y-a.y)*t+(R()-.5)*460,220,H-220)})}pts.push({x:b.x,y:b.y});return pts};
 // ---- Bölge tasarımı: adlandırılmış alt bölgeler, aralarında yollar ----
 const RTY={meadow:['forest','lake','ruins','meadow','farm','den','rocky'],forest:['forest','forest','lake','ruins','den','grove','rocky'],cave:['rocky','den','pit','ruins','rocky','grave'],desert:['ruins','oasis','dunes','den','rocky','ruins'],
  swamp:['lake','lake','forest','grave','den','ruins'],canyon:['rocky','rocky','den','ruins','lake','dunes'],snow:['forest','lake','rocky','ruins','den','meadow'],coast:['lake','lake','ruins','meadow','den','farm'],
  cursed:['grave','grave','forest','ruins','den','lake'],volcano:['pit','pit','rocky','den','ruins'],sky:['meadow','rocky','pit','ruins','forest'],crystal:['rocky','lake','ruins','den','pit'],
  shadow:['grave','pit','ruins','den','rocky'],dragon:['pit','den','rocky','ruins','den'],citadel:['ruins','ruins','grave','pit','den'],void:['pit','pit','ruins','rocky','den']}[Zn.theme]||['forest','lake','ruins','den'];
 const RNM={forest:['Fısıldayan Koru','Kara Orman','Yaşlı Meşeler','Gölgeli Ağaçlık','Dikenli Çalılık'],grove:['Kutsal Koru','Ay Işığı Korusu'],lake:['Ayna Göl','Sisli Göl','Kara Su','Gümüş Gölet','Unutulmuş Göl'],ruins:['Unutulmuş Harabeler','Yıkık Kale','Eski Tapınak','Kadim Sütunlar','Sessiz Saray'],
  meadow:['Rüzgârlı Çayır','Altın Tarla','Çiçekli Düzlük'],farm:['Terk Edilmiş Çiftlik','Eski Değirmen'],den:['Yaratık İni','Kemik Yuvası','Kanlı Kamp','Avcı Pususu'],rocky:['Taş Çemberi','Kayalık Sırt','Devlerin Bahçesi','Kırık Tepeler'],
  grave:['Kadim Mezarlık','Sessiz Mezarlar','Ölüler Bayırı'],pit:['Uçurum Ağzı','Derin Yarık','Kara Çukur'],oasis:['Serap Vahası','Palmiye Vahası'],dunes:['Kızgın Kumullar','Rüzgâr Tepeleri']};
 const regions=[{x:camp.x,y:camp.y,rad:camp.r+120,type:'camp',name:'Kamp'},{x:boss.x,y:boss.y,rad:480,type:'lair',name:EN[Zn.boss].n.split(',')[0]+'\'ın İni'}].concat(villages.map(v=>({x:v.x,y:v.y,rad:v.r+160,type:'camp',vil:v,name:'Köy'})));
 const want=Math.round(6+AR*1.5),used={};
 for(let t=0;t<2000&&regions.length<want+2;t++){const x=700+R()*(W-1400),y=420+R()*(H-840);if(regions.some(r=>Math.hypot(r.x-x,r.y-y)<1250))continue;if(portals.some(p=>Math.hypot(p.x-x,p.y-y)<500))continue;
  const type=RTY[regions.length%RTY.length],nl=RNM[type==='oasis'?'oasis':type]||RNM.ruins;let name=nl[Math.floor(R()*nl.length)];if(used[name])name=nl[(nl.indexOf(name)+1)%nl.length];used[name]=1;regions.push({x,y,rad:480+R()*260,type,name})}
 // yollar: en kısa ağaç + birkaç döngü
 const nodes=regions.map(r=>({x:r.x,y:r.y})).concat(portals.map(p=>({x:p.x,y:p.y}))),edges=[];
 {const inT=[0];while(inT.length<nodes.length){let best=null;for(const i of inT)for(let j=0;j<nodes.length;j++)if(!inT.includes(j)){const d=Math.hypot(nodes[i].x-nodes[j].x,nodes[i].y-nodes[j].y);if(!best||d<best[2])best=[i,j,d]}edges.push(best);inT.push(best[1])}
  for(let k=0;k<2;k++){const i=Math.floor(R()*regions.length),j=Math.floor(R()*regions.length);if(i!==j&&!edges.some(e=>(e[0]===i&&e[1]===j)||(e[0]===j&&e[1]===i)))edges.push([i,j,0])}}
 const routes=edges.map(e=>wig(nodes[e[0]],nodes[e[1]],Math.max(2,Math.round(Math.hypot(nodes[e[0]].x-nodes[e[1]].x,nodes[e[0]].y-nodes[e[1]].y)/500))));
 const segs=[];routes.forEach(r=>{for(let i=0;i<r.length-1;i++)segs.push([r[i],r[i+1]])});
 const segD=(x,y)=>{let m=1e9;for(const [a,b] of segs){const dx=b.x-a.x,dy=b.y-a.y,l=dx*dx+dy*dy,t=cl(((x-a.x)*dx+(y-a.y)*dy)/l,0,1),d=Math.hypot(x-a.x-dx*t,y-a.y-dy*t);if(d<m)m=d}return m};
 const regAt=(x,y)=>{let b=null,bd=1e9;for(const r of regions){const d=Math.hypot(r.x-x,r.y-y)/r.rad;if(d<1&&d<bd){bd=d;b=r}}return b};
 const ponds=[];let tries=0;
 for(const r of regions){if(r.type==='lake'||r.type==='oasis'){ponds.push({x:r.x+(R()-.5)*120,y:r.y+(R()-.5)*80,r:r.type==='oasis'?180:260+R()*120,reg:r})}if(r.type==='pit'&&HAZ[T.wat]&&T.wat!=='water'){ponds.push({x:r.x,y:r.y,r:200+R()*100,reg:r})}}
 while(ponds.length<Math.round((T.ponds||5)*AR*.4)&&tries++<900){const x=420+R()*(W-840),y=240+R()*(H-480),r=80+R()*110;if(Math.hypot(x-camp.x,y-camp.y)<camp.r+r+80||Math.hypot(x-boss.x,y-boss.y)<r+320||segD(x,y)<r+60)continue;if(portals.some(p=>Math.hypot(p.x-x,p.y-y)<r+220))continue;if(ponds.some(p=>Math.hypot(p.x-x,p.y-y)<p.r+r+60))continue;ponds.push({x,y,r})}
 const rivX=W*(.45+R()*.2);
 const nearPortal=(x,y,m)=>portals.some(p=>Math.hypot(p.x-x,p.y-y)<m);
 const wetAt=(x,y)=>{
  if(Math.hypot(x-camp.x,y-camp.y)<camp.r+80||townNear0(x,y,80)||Math.hypot(x-boss.x,y-boss.y)<300||nearPortal(x,y,200))return false;
  const sd=segD(x,y);if(sd<56)return false;
  for(const p of ponds){const n=(fbm(N3,x*.012,y*.012)-.5)*p.r*.9;if(Math.hypot(x-p.x,y-p.y)<p.r+n)return true}
  if(T.sea&&y>H-300+(fbm(N3,x*.004,7)-.5)*240)return true;
  if(T.river){const cx=rivX+Math.sin(y*.004)*220+Math.sin(y*.011)*60;if(Math.abs(x-cx)<44+fbm(N2,y*.01,3)*30&&sd>90)return true}
  return false};
 // köşe ızgarası
 const LAY=[T.base].concat(T.pat.map(p=>p[0]),[T.road,T.wat]),RI=LAY.length-2,WI=LAY.length-1,VWd=TW+1,VHd=TH+1;
 const V=new Uint8Array(VWd*VHd);
 for(let j=0;j<VHd;j++)for(let i=0;i<VWd;i++){const x=i*TS,y=j*TS;let v=0;
  if(wetAt(x,y))v=WI;
  else if(segD(x,y)<38||townGround(x,y,camp,villages,segD))v=RI;
  else T.pat.forEach((p,k)=>{if(fbm(k?N2:N1,x*p[1],y*p[1])>p[2])v=k+1});
  V[i+j*VWd]=v}
 // yalnız köşeleri temizle (benekli görüntüyü önler)
 for(let pass=0;pass<2;pass++)for(let j=1;j<VHd-1;j++)for(let i=1;i<VWd-1;i++){const k=i+j*VWd,v=V[k],nb=[V[k-1],V[k+1],V[k-VWd],V[k+VWd]];if(!nb.includes(v)){const cnt={};nb.forEach(x=>cnt[x]=(cnt[x]||0)+1);V[k]=+Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0]}}
 const vAt=(i,j)=>V[cl(i,0,VWd-1)+cl(j,0,VHd-1)*VWd];
 // zemin: parça parça, ihtiyaç anında çizilir (büyük haritalar için)
 const blocked=new Uint8Array(TW*TH);
 for(let j=0;j<TH;j++)for(let i=0;i<TW;i++){const a=vAt(i,j),b=vAt(i+1,j),c=vAt(i,j+1),d=vAt(i+1,j+1);if(HAZ[T.wat]&&[a,b,c,d].filter(v=>v===WI).length>=2)blocked[i+j*TW]=1}
 const clearOk=(x,y,m)=>!(Math.hypot(x-camp.x,y-camp.y)<camp.r+140+m||townNear0(x,y,130+m)||Math.hypot(x-boss.x,y-boss.y)<300+m||nearPortal(x,y,190+m)||segD(x,y)<60+m||cellBlockedRaw(x,y));
 function cellBlockedRaw(x,y){const i=Math.floor(x/TS),j=Math.floor(y/TS);if(i<0||j<0||i>=TW||j>=TH)return true;const k=[vAt(i,j),vAt(i+1,j),vAt(i,j+1),vAt(i+1,j+1)];return k.includes(WI)}
 const gdeco=[];// zemine basılan süsler
 gdeco.push(['lair',boss.x,boss.y,1.1]);
 for(let n=0;n<W*H/9000;n++){const x=R()*W,y=R()*H;if(cellBlockedRaw(x,y)||segD(x,y)<40||Math.hypot(x-camp.x,y-camp.y)<camp.r*.9||townNear0(x,y,0))continue;gdeco.push([T.deco[Math.floor(R()*T.deco.length)],x,y,1])}
 if(T.wat==='water')for(let n=0;n<60*AR;n++){const x=R()*W,y=R()*H,i=Math.floor(x/TS),j=Math.floor(y/TS);if([vAt(i,j),vAt(i+1,j),vAt(i,j+1),vAt(i+1,j+1)].every(v=>v===WI))gdeco.push(['cattails',x,y,1])}
 const gc={drawImage:()=>0};const drawPropG=(k,x,y,s)=>gdeco.push([k,x,y,s||1]);
 // engeller
 const obs=[],lights=[];
 const tree=(x,y,k)=>obs.push({x,y,r:(WA.props[k]&&WA.props[k][5])||16,k,tree:1});
 for(let y=60;y<H;y+=46)for(let x=60;x<W;x+=46){const jx=x+(R()-.5)*34,jy=y+(R()-.5)*34;const n=fbm(N1,jx*.0035+9,jy*.0035+4);
  const rg=regAt(jx,jy),rf=rg?({forest:2.2,grove:1.6,meadow:.12,farm:.1,ruins:.5,den:.6,lake:.9,rocky:.5,grave:.7,pit:.4,oasis:.4,dunes:.1,camp:0,lair:.3}[rg.type]||1):1;
  if(R()<T.dens*(n*n*1.25)*rf&&clearOk(jx,jy,0)&&!obs.some(o=>Math.abs(o.x-jx)<58&&Math.abs(o.y-jy)<44))tree(jx,jy,T.trees[Math.floor(R()*T.trees.length)])}
 for(let i=0;i<Math.round(13*AR);i++){const x=220+R()*(W-440),y=200+R()*(H-400);if(!clearOk(x,y,30))continue;const k=T.rocks[Math.floor(R()*T.rocks.length)];const r=WA.props[k];obs.push({x,y,r:(r&&typeof r[5]==='number')?r[5]:14,k})}
 // kenar ormanı (iki sıra)
 for(let x=10;x<W;x+=44)for(const y of [40,H-6,96,H-60]){if(nearPortal(x,y,260))continue;tree(x+R()*24,y+R()*14,T.trees[Math.floor(R()*Math.min(4,T.trees.length))])}
 for(let y=60;y<H;y+=40)for(const x of [16,W-16,70,W-70]){if(nearPortal(x,y,260))continue;tree(x+R()*14,y+R()*20,T.trees[Math.floor(R()*Math.min(4,T.trees.length))])}

 // ilgi noktaları: tema başına küçük sahneler (taş çemberi, mezarlık, harabe, çiftlik, kemik yığını)
 const POIK={ruins:'ruins',grave:'graves',rocky:'ring',farm:'farm',den:'bones',pit:'bones',grove:'ring',oasis:'ruins',dunes:'bones',meadow:null,forest:null,lake:null};
 const pois=[];for(const r of regions){const k=POIK[r.type];if(!k)continue;for(let t=0;t<60;t++){const x=r.x+(R()-.5)*r.rad*.6,y=r.y+(R()-.5)*r.rad*.4;if(!clearOk(x,y,80))continue;pois.push({x,y,kind:k,reg:r});break}}
 const ringK={meadow:'menhir',forest:'boulder_ivy',cave:'spires',snow:'rock_grey_tall',sky:'menhir',crystal:'spires',volcano:'menhir',dragon:'spires',shadow:'pillar_b1',void:'pillar_b2',canyon:'rock_tan_tall'}[Zn.theme]||'menhir';
 for(const P of pois){
  // yer: zemin süsü
  if(P.kind==='ring'){for(let i=0;i<8;i++){const a=i/8*TAU;obs.push({x:P.x+Math.cos(a)*120,y:P.y+Math.sin(a)*80,k:ringK,r:10})}obs.push({x:P.x,y:P.y+8,k:'campfire',r:12})}
  else if(P.kind==='graves'){for(let i=0;i<4;i++)for(let j=0;j<3;j++)if(R()<.85)obs.push({x:P.x-120+i*80+(R()-.5)*10,y:P.y-60+j*70,k:pick(['tomb','tomb_cross','tomb_slab','tomb_sq','grave_tall','graves']),r:9});obs.push({x:P.x+170,y:P.y-70,k:'deadtree',r:12,tree:1})}
  else if(P.kind==='ruins'){for(let i=0;i<7;i++){const a=R()*TAU,d=40+R()*130;obs.push({x:P.x+Math.cos(a)*d,y:P.y+Math.sin(a)*d*.7,k:pick(['pillar','pillar_b1','pillar_b2','brickruin','rubble_w']),r:11})}if(R()<.6)obs.push({x:P.x,y:P.y,k:'statue_head',r:18})}
  else if(P.kind==='farm'){for(let i=0;i<5;i++)for(let j=0;j<3;j++)drawPropG('wheat',P.x-100+i*40,P.y-30+j*30,1);obs.push({x:P.x+150,y:P.y,k:'scarecrow',r:6},{x:P.x-150,y:P.y+40,k:'haystack',r:14},{x:P.x-170,y:P.y-30,k:'crate',r:10})}
  else{for(let i=0;i<8;i++)drawPropG(pick(['ribs','skull','bone','stones_dark']),P.x+(R()-.5)*180,P.y+(R()-.5)*110,1);obs.push({x:P.x,y:P.y,k:'skullpike',r:4})}
 }
 // v7.2: şehir ve köyler (systems12 buildTowns)
 const way=buildTowns({W,H,camp,villages,obs,lights,gdeco,T,R,zi,Zn,drawPropG,segD});const cx=camp.x,cy=camp.y;
 lights.push({x:cx,y:cy-10,r:260});portals.forEach(p=>lights.push({x:p.x,y:p.y-40,r:200}));lights.push({x:boss.x,y:boss.y-40,r:240});
 const cs=192,gw=Math.ceil(W/cs),gh=Math.ceil(H/cs),grid=Array.from({length:gw*gh},()=>[]);
 obs.forEach(o=>{const bx=o.box||[o.x-o.r,o.y-o.r,o.x+o.r,o.y+o.r];for(let gx=cl(Math.floor(bx[0]/cs),0,gw-1);gx<=cl(Math.floor(bx[2]/cs),0,gw-1);gx++)for(let gy=cl(Math.floor(bx[1]/cs),0,gh-1);gy<=cl(Math.floor(bx[3]/cs),0,gh-1);gy++)grid[gx+gy*gw].push(o)});
 obs.sort((a,b)=>a.y-b.y);
 const TCOL={grass:'#3f8a3a',grassd:'#24563a',grassf:'#4a9040',grassalt:'#4a8a40',dirt:'#9a6a3a',dirt2:'#8a5a30',dirtr:'#7a3a28',sandl:'#c8a868',sand:'#e0cc90',sandy:'#e8c860',rockd:'#2a2a30',cobble:'#5a5a60',lava:'#e05a1a',hole:'#1a1010',void:'#08040e',water:'#2a70b0',brack:'#2a4030',ice:'#a8d8f0',snow:'#e8f0f8'};
 const mini=buildMiniMap(V,LAY,VWd,VHd,obs,camp);
 const chests=[];tries=0;let mimics=0;
 const chestRarity=()=>{const r=R(),late=Math.min(.02,zi*.0007);return r<.004+late?3:r<.032+late*1.8?2:r<.22+late*2?1:0};
 pois.forEach((P,i)=>{if(R()<.22)chests.push({x:P.x+(i%2?-60:60),y:P.y+50,id:zi+'_p'+i,mimic:false,r:16,rar:0,gold:false})});
 const chestTarget=Math.max(2,Math.round(.55*AR));
 while(chests.length<chestTarget&&tries++<3000){const x=200+R()*(W-400),y=200+R()*(H-400);if(cellBlockedRaw(x,y)||segD(x,y)<80)continue;if(Math.hypot(x-camp.x,y-camp.y)<camp.r+100||townNear0(x,y,120))continue;if(obs.some(o=>Math.hypot(o.x-x,o.y-y)<(o.r||40)+34))continue;if(chests.some(c=>Math.hypot(c.x-x,c.y-y)<560))continue;const mm=mimics<(zi?1:0)&&R()<.08&&Math.hypot(x-camp.x,y-camp.y)>1500;if(mm)mimics++;const rar=chestRarity();chests.push({x,y,id:zi+'_'+chests.length,mimic:mm,r:16,rar,gold:rar>=1})}
 const puz=[];{const np=7+(zi>=8?1:0);let pt=0;while(puz.length<np&&pt++<4000){const x=260+R()*(W-520),y=240+R()*(H-480);if(cellBlockedRaw(x,y)||segD(x,y)<60||segD(x,y)>600)continue;if(Math.hypot(x-camp.x,y-camp.y)<camp.r+500||townNear0(x,y,300))continue;if(Math.hypot(x-boss.x,y-boss.y)<600)continue;if(obs.some(o=>Math.hypot(o.x-x,o.y-y)<(o.r||40)+50))continue;if(chests.some(c=>Math.hypot(c.x-x,c.y-y)<200)||puz.some(c=>Math.hypot(c.x-x,c.y-y)<900))continue;
  puz.push({x,y,id:'pz'+zi+'_'+puz.length,type:PZORDER[(zi*3+puz.length)%PZORDER.length],d:Math.min(5,pzDiff(zi)+(puz.length>=5?1:0)+(puz.length>=7?1:0))})}}
 G.W={wetAt,segD,edges,rnodes:nodes,obs,grid,gw,gh,cs,mini,blocked,camp,boss,T,lights,way,regions,towns:villages,npcPos:Zn._npcPos||{},vnpcs:Zn._vnpcs||[],pois,routes,puz,ponds,chunks:{},cl:[],
  draw(c,x0,y0,x1,y1){const CS=1024;for(let cy=Math.floor(y0/CS);cy<=Math.floor((y1-1)/CS);cy++)for(let cx=Math.floor(x0/CS);cx<=Math.floor((x1-1)/CS);cx++){const ch=this.chunk(cx,cy);if(ch)c.drawImage(ch,cx*CS,cy*CS)}},
  chunk(ci,cj){const CS=1024,key=ci+','+cj;if(ci<0||cj<0||ci*CS>=W||cj*CS>=H)return null;if(this.chunks[key])return this.chunks[key];
   const cv=mk(Math.min(CS,W-ci*CS),Math.min(CS,H-cj*CS)),g=cv.getContext('2d');g.imageSmoothingEnabled=false;g.translate(-ci*CS,-cj*CS);
   const i0=ci*CS/TS,j0=cj*CS/TS,i1=Math.min(TW,i0+CS/TS),j1=Math.min(TH,j0+CS/TS);
   for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){const x=i*TS,y=j*TS,a=vAt(i,j),b=vAt(i+1,j),c=vAt(i,j+1),d=vAt(i+1,j+1),h=((i*73856093)^(j*19349663))>>>0,fr=(h%1000)/1000;
    drawPiece(g,T.base,fr<.5?1:h%3,fr<.5?3:5,x,y);
    for(let L=1;L<LAY.length;L++){const m=(a===L?8:0)|(b===L?4:0)|(c===L?2:0)|(d===L?1:0);if(!m)continue;
     if(m===15){const r2=((h>>8)%1000)/1000;drawPiece(g,LAY[L],r2<.4?1:(h>>4)%3,r2<.4?3:5,x,y)}else for(const pc of AT[m])drawPiece(g,LAY[L],pc[0],pc[1],x,y)}
    if(a===b&&b===c&&c===d&&a<RI&&(h>>12)%1000<35)drawPiece(g,LAY[a],0,0,x,y)}
   for(const [k,x,y,s] of gdeco){const r=WA.props[k];if(!r)continue;const ww=r[2]*s,hh=r[3]*s;if(x+ww<ci*CS||x-ww>ci*CS+CS||y+hh<cj*CS||y-hh>cj*CS+CS)continue;drawProp(g,k,x,y,s)}
   if(T.tint){g.fillStyle=T.tint;g.fillRect(ci*CS,cj*CS,CS,CS)}
   this.chunks[key]=cv;this.cl.push(key);if(this.cl.length>16){delete this.chunks[this.cl.shift()]}return cv}};G.chests=chests;
}
function nearObs(x,y){const W=G.W,cx=cl(Math.floor(x/W.cs),0,W.gw-1),cy=cl(Math.floor(y/W.cs),0,W.gh-1),r=[];for(let i=cx-1;i<=cx+1;i++)for(let j=cy-1;j<=cy+1;j++)if(i>=0&&j>=0&&i<W.gw&&j<W.gh)for(const o of W.grid[i+j*W.gw])if(!r.includes(o))r.push(o);return r}
/* ---- Yol bulma (A*) ---- */
function walkGrid(){const W=G.W;if(W.walk)return W.walk;const w=new Uint8Array(TW*TH);for(let j=0;j<TH;j++)for(let i=0;i<TW;i++)w[i+j*TW]=blockedAt(i*TS+16,j*TS+16,10)?0:1;W.walk=w;return w}
function losClear(a,b,skipEnd){const w=walkGrid(),d=Math.hypot(b.x-a.x,b.y-a.y),n=Math.ceil(d/10),m=skipEnd?Math.max(0,n-3):n;for(let k=1;k<=m;k++){const x=a.x+(b.x-a.x)*k/n,y=a.y+(b.y-a.y)*k/n,i=Math.floor(x/TS),j=Math.floor(y/TS);if(i<0||j<0||i>=TW||j>=TH||!w[i+j*TW])return false;
  const dx=(b.x-a.x)/d*7,dy=(b.y-a.y)/d*7,i2=Math.floor((x-dy)/TS),j2=Math.floor((y+dx)/TS),i3=Math.floor((x+dy)/TS),j3=Math.floor((y-dx)/TS);if(!w[i2+j2*TW]||!w[i3+j3*TW])return false}return true}
function findPath(a,b){const w=walkGrid(),N=TW*TH,ci=(x,y)=>cl(Math.floor(x/TS),0,TW-1)+cl(Math.floor(y/TS),0,TH-1)*TW;let s=ci(a.x,a.y),t=ci(b.x,b.y);
 if(!w[t]){let best=-1,bd=1e9;const tx=t%TW,ty=(t/TW)|0;for(let r=1;r<14&&best<0;r++)for(let j=ty-r;j<=ty+r;j++)for(let i=tx-r;i<=tx+r;i++){if(i<0||j<0||i>=TW||j>=TH||!w[i+j*TW])continue;const dd=(i-tx)**2+(j-ty)**2;if(dd<bd){bd=dd;best=i+j*TW}}if(best<0)return null;t=best}
 const g=new Float32Array(N).fill(1e9),came=new Int32Array(N).fill(-1),cls=new Uint8Array(N),H=[],hx=i=>Math.hypot(i%TW-t%TW,((i/TW)|0)-((t/TW)|0));
 const push=(i,f)=>{H.push([f,i]);let k=H.length-1;while(k>0){const q=(k-1)>>1;if(H[q][0]<=H[k][0])break;[H[q],H[k]]=[H[k],H[q]];k=q}};
 const pop=()=>{const top=H[0],l=H.pop();if(H.length){H[0]=l;let k=0;for(;;){const a2=2*k+1,b2=a2+1;let m=k;if(a2<H.length&&H[a2][0]<H[m][0])m=a2;if(b2<H.length&&H[b2][0]<H[m][0])m=b2;if(m===k)break;[H[m],H[k]]=[H[k],H[m]];k=m}}return top};
 g[s]=0;push(s,hx(s));let n=0;const D=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];
 while(H.length&&n++<40000){const [,c]=pop();if(c===t)break;if(cls[c])continue;cls[c]=1;const cx=c%TW,cy=(c/TW)|0;
  for(const [dx,dy,cost] of D){const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=TW||ny>=TH)continue;const k=nx+ny*TW;if(!w[k]||cls[k])continue;if(dx&&dy&&(!w[cx+dx+cy*TW]||!w[cx+(cy+dy)*TW]))continue;const ng=g[c]+cost;if(ng<g[k]){g[k]=ng;came[k]=c;push(k,ng+hx(k))}}}
 if(came[t]<0&&t!==s)return null;const pts=[];for(let c=t;c!==s&&c>=0;c=came[c])pts.push({x:(c%TW)*TS+16,y:((c/TW)|0)*TS+16});pts.reverse();
 const out=[];let cur={x:a.x,y:a.y},i=0;while(i<pts.length){let j=pts.length-1;while(j>i&&!losClear(cur,pts[j]))j--;out.push(pts[j]);cur=pts[j];i=j+1}return out}
function pathStep(p,fin,moving){const near=Math.hypot(fin.x-p.x,fin.y-p.y);if(near<40||losClear(p,fin,true)){p.path=null;return fin}
 const key=Math.round(fin.x/48)+','+Math.round(fin.y/48);
 if(!p.path||(p.pathKey!==key&&G.t-(p.pathT||0)>.35)||(moving&&G.t-(p.pathT||0)>1.2)){p.path=findPath(p,fin);p.pathKey=key;p.pathT=G.t;if(!p.path)return fin}
 while(p.path.length&&Math.hypot(p.path[0].x-p.x,p.path[0].y-p.y)<14)p.path.shift();
 if(p.path.length>1&&losClear(p,p.path[1]))p.path.shift();
 return p.path.length?p.path[0]:fin}
function cellBlocked(x,y){const i=Math.floor(x/TS),j=Math.floor(y/TS);return i<0||j<0||i>=TW||j>=TH||G.W.blocked[i+j*TW]===1}
function hitObs(o,x,y,r){if(o.box){const b=o.box;return x>b[0]-r&&x<b[2]+r&&y>b[1]-r&&y<b[3]+r}return Math.hypot(x-o.x,y-o.y)<o.r+r}
function blockedAt(x,y,r){if(cellBlocked(x,y))return true;for(const o of nearObs(x,y))if(hitObs(o,x,y,r))return true;return false}
function pushOut(e,rad){
 for(const o of nearObs(e.x,e.y)){
  if(o.box){const b=o.box;if(e.x>b[0]-rad&&e.x<b[2]+rad&&e.y>b[1]-rad&&e.y<b[3]+rad){const pl=e.x-(b[0]-rad),pr=(b[2]+rad)-e.x,pt=e.y-(b[1]-rad),pb=(b[3]+rad)-e.y,m=Math.min(pl,pr,pt,pb);if(m===pl)e.x-=pl;else if(m===pr)e.x+=pr;else if(m===pt)e.y-=pt;else e.y+=pb}continue}
  const dx=e.x-o.x,dy=e.y-o.y,d=Math.hypot(dx,dy),rr=o.r+rad;if(d<rr){if(d>.001){e.x+=dx/d*(rr-d);e.y+=dy/d*(rr-d)}else e.x+=rr}}
 e.x=cl(e.x,rad+10,WZ.w-rad-10);e.y=cl(e.y,rad+10,WZ.h-rad-10);
}
const inSafe=e=>Math.hypot(e.x-G.W.camp.x,e.y-G.W.camp.y)<G.W.camp.r||(G.W.towns||[]).some(t=>Math.hypot(e.x-t.x,e.y-t.y)<t.r);
/* ---- Harita düşmanları ---- */
function zoneLvl(x,y){const Zn=G.Z,W=G.W,far=Math.hypot(W.boss.x-W.camp.x,W.boss.y-W.camp.y),t=cl(Math.hypot(x-W.camp.x,y-W.camp.y)/far,0,1);return cl(Math.round(Zn.lv[0]+t*(Zn.lv[1]-Zn.lv[0])+rnd(-.6,.6)),Zn.lv[0],Zn.lv[1])}
function makeMapEnemy(type,x,y,lvl,elite){const d=EN[type];if(elite===undefined)elite=!d.boss&&!d.mimic&&!d.rare&&Math.random()<.08;return{type,d,x,y,hx:x,hy:y,lvl,elite,aff:elite&&!d.boss&&typeof rollAff==='function'?rollAff(G.zi||0):null,boss:!!d.boss,r:d.boss?30:elite||d.rare?18:14,st:'idle',wT:rnd(1,4),face:1,t:rnd(0,9),dead:false,cool:0}}
function spawnWorld(){
 const Zn=G.Z,W=G.W;G.enemies=[];G.resp=[];
 const bad=(x,y)=>Math.hypot(x-W.camp.x,y-W.camp.y)<W.camp.r+140||(W.towns||[]).some(t=>Math.hypot(x-t.x,y-t.y)<t.r+260)||Zn.portalsP.some(p=>Math.hypot(x-p.x,y-p.y)<260)||Math.hypot(x-W.boss.x,y-W.boss.y)<220||blockedAt(x,y,24);
 const n=Math.round(60*WZ.w*WZ.h/(3840*2400));
 // yaşam alanları: her yaratık türü belirli bölgelerde yaşar
 let sd=(G.zi+1)*7919;const SR=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const regs=W.regions.filter(r=>r.type!=='camp'&&r.type!=='lair').sort((a,b)=>Math.hypot(a.x-W.camp.x,a.y-W.camp.y)-Math.hypot(b.x-W.camp.x,b.y-W.camp.y));
 const ms=Zn.mons.slice(),hab=[];
 regs.forEach((r,i)=>{const type=i<ms.length?ms[i]:ms[Math.floor(SR()*ms.length)];let x=r.x,y=r.y;for(let t=0;t<30&&bad(x,y);t++){x=r.x+(SR()-.5)*300;y=r.y+(SR()-.5)*300}const lv=zoneLvl(x,y);hab.push({type,x,y,r:Math.min(380,r.rad*.7),lv:[Math.max(Zn.lv[0],lv-1),Math.min(Zn.lv[1],lv+1)],rn:r.name})});
 for(let i=0;hab.length<ms.length&&i<400;i++){const x=rnd(400,WZ.w-400),y=rnd(300,WZ.h-300);if(bad(x,y)||hab.some(h=>Math.hypot(h.x-x,h.y-y)<700))continue;const lv=zoneLvl(x,y);hab.push({type:ms[hab.length],x,y,r:320,lv:[Math.max(Zn.lv[0],lv-1),Math.min(Zn.lv[1],lv+1)],rn:''})}
 W.hab=hab;const per=Math.max(5,Math.round(n/Math.max(1,hab.length)));
 hab.forEach((h,hi)=>{h.sub=ms.length>1?ms[(ms.indexOf(h.type)+1+Math.floor(SR()*(ms.length-1)))%ms.length]:null;if(h.sub===h.type)h.sub=null});
 const minD=G.zi===0?195:G.zi<3?180:G.zi<8?135:110,perZ=G.zi===0?Math.round(per*.92):G.zi<3?Math.round(per*.8):per;for(const h of hab){let k=0;const hr=h.r*(G.zi<3?1.25:1);for(let t=0;k<perZ&&t<400;t++){const a=Math.random()*TAU,d=Math.sqrt(Math.random())*hr,x=h.x+Math.cos(a)*d,y=h.y+Math.sin(a)*d*.8;if(bad(x,y)||G.enemies.some(e=>Math.hypot(e.x-x,e.y-y)<minD))continue;k++;const ty=h.sub&&Math.random()<.22?h.sub:h.type;G.enemies.push(makeMapEnemy(ty,x,y,ri(h.lv[0],h.lv[1])))}}
 // saha bossları
 for(const fb of (Zn.fbs||[])){const d=EN[fb.key];const hh=hab.find(h=>h.type===d.base)||hab[Math.floor(SR()*hab.length)];if(!hh)continue;let x=hh.x,y=hh.y;for(let t=0;t<40&&bad(x,y);t++){x=hh.x+(SR()-.5)*hh.r;y=hh.y+(SR()-.5)*hh.r}
  const e=makeMapEnemy(fb.key,x,y,fb.lv,false);e.r=24;G.enemies.push(e);monPre(d)}
 // devriyeler: yollarda gezen küçük gruplar
 const R2=W.routes||[];for(let g=0;g<2+Math.floor(WZ.w/3200)&&R2.length;g++){const rt=R2[Math.floor(SR()*R2.length)];if(!rt||rt.length<3)continue;const pts=rt.filter((q,i)=>i%2===0&&!bad(q.x,q.y));if(pts.length<2)continue;const path=pts.concat(pts.slice(1,-1).reverse()),ty=ms[Math.floor(SR()*ms.length)],st=Math.floor(SR()*path.length);
  for(let m=0,patrolCount=G.zi===0?2:3;m<patrolCount;m++){const p0=path[st],ox=(m-(patrolCount-1)/2)*70,oy=(m%2)*40;if(bad(p0.x+ox,p0.y+oy))continue;const e=makeMapEnemy(ty,p0.x+ox,p0.y+oy,cl(zoneLvl(p0.x,p0.y)+1,Zn.lv[0],Zn.lv[1]),m===0&&SR()<.5);e.pat=path;e.patI=st;e.pox=ox;e.poy=oy;e.r+=2;G.enemies.push(e)}}
 {const b=makeMapEnemy(Zn.boss,W.boss.x,W.boss.y,Zn.bossLv,false);G.enemies.push(b)}
 for(const r of G.W.regions)if(r.type==='den'){const hh=(W.hab||[]).find(h=>h.rn===r.name),types=hh?[hh.type]:Zn.mons;for(let i=0;i<4;i++){const a=i/4*TAU,x=r.x+Math.cos(a)*90,y=r.y+Math.sin(a)*60;if(blockedAt(x,y,20))continue;G.enemies.push(makeMapEnemy(pick(types),x,y,cl(zoneLvl(x,y)+1,Zn.lv[0],Zn.lv[1]+1),i===0))}}
 G.rareT=rnd(120,200);if(Math.random()<.008)setTimeout(()=>spawnRare(),4000);
 // gizli dünya bossu
 const wb=WORLDBOSS.find(w=>w.z===G.zi);if(wb&&!G.p.wbK[wb.key]){for(let t=0;t<400;t++){const x=rnd(300,WZ.w-300),y=rnd(220,WZ.h-220);if(bad(x,y)||Math.hypot(x-W.camp.x,y-W.camp.y)<1400)continue;G.enemies.push(makeMapEnemy(wb.key,x,y,wb.lv,false));break}}
}
function genShop(){
 const Zn=G.Z,p=G.p,lv=cl(p.lvl,Zn.lv[0],Zn.lv[1]+3);G.shop=[];
 const sl=['weapon','offhand','helm','chest','legs','boots','gloves','ring','amulet'];
 for(let i=0;i<9;i++){const r=Math.random(),it=genItem(lv+ri(-1,1),r<.6?0:r<.92?1:2,sl[i%sl.length],p.cls);it.price=Math.round(it.value*6);G.shop.push(it)}
}
const NPCLOOK={quest:[['c_robe_brown','h_hood_brown','f_shoes_brown','m_gnarled_medium'],['c_robe_blue','f_shoes_brown','n_cross_gold_blue'],['c_tabard_white','l_pants_navy','f_boots_black','cape_navy']],
 shop:[['c_shirt_forest','l_pants_brown','f_boots_brown','h_feather_maroon'],['c_tabard_yellow','l_pants_brown','f_shoes_brown'],['c_shirt_maroon','l_pants_black','f_boots_brown','cape_yellow']],
 smith:[['c_leather_brown','l_pants_black','f_boots_black','g_brown','w_mace'],['c_leather_black','l_pants_brown','f_boots_brown','g_black','br_iron']],
 side:[['c_leather_forest','l_pants_forest','f_boots_brown','h_hood_forest','b_normal_medium'],['c_leather_maroon','l_pants_brown','f_boots_brown','h_feather_forest','sp_spear_iron'],['c_chain','l_pants_gray','f_boots_black','w_arming_iron']],
 lore:[['c_robe_purple','h_wizard_purple','f_shoes_black'],['c_shirt_navy','l_pants_navy','f_shoes_brown','h_feather_blue'],['c_robe_teal','f_shoes_brown','n_gem_blue']]};
function npcLook(n,i){
 if(n.role==='ally')return ALLY[n.ally].look;
 let h=0;for(const ch of n.id)h=h*31+ch.charCodeAt(0)|0;const R=mulb(h);const sex=R()<.38?'f':'m';
 const opts=NPCLOOK[n.role]||NPCLOOK.side,vis=opts[Math.floor(R()*opts.length)].slice();
 const NH=['plain','messy1','long','ponytail','spiked','bob'],NC=['darkbrown','blonde','black','redhead','platinum'];const L0={sex,skin:SKINS[Math.floor(R()*SKINS.length)],hair:NH[Math.floor(R()*NH.length)],hc:n.role==='quest'?'platinum':NC[Math.floor(R()*NC.length)],eyes:EYES[Math.floor(R()*4)],vis};
 if(sex==='m'){const b=R();L0.beard=b<.18?'full':b<.34?'short':b<.46?'mustache':b<.54?'goatee':'none';if(n.role==='quest'&&L0.beard==='none')L0.beard='full'}return L0;
}
async function enterZone(zi,x,y){
 const p=G.p;buildZone(zi);const W=G.W;
 const RO={shop:[-205,-80],smith:[205,-80],quest:[0,-92],bounty:[-330,-15],rift:[300,60],craft:[-250,105],lore:[-205,200],side:[230,170],ally:[-120,250]},extra=[[150,255],[-150,255],[400,70],[-340,125]];let ex=0;
 G.npcs=G.Z.npcs.concat(W.vnpcs||[]).map((n,i,A)=>{const L=n.L0||npcLook(n,i),P=W.npcPos&&W.npcPos[n.id];let x,y;if(P){x=P[0];y=P[1]}else{const o=RO[n.role]&&!A.slice(0,i).some(m=>m.role===n.role)?RO[n.role]:extra[ex++%4];x=W.camp.x+o[0];y=W.camp.y+o[1]}return{...n,x,y,r:14,L,ch:charSprite(L)}});
 await Promise.all(G.npcs.map(n=>preloadLook(n.L)).concat(G.Z.mons.concat([G.Z.boss],G.Z.rare||[]).map(k=>EN[k]?monPre(EN[k]):0)));
 G.portals=G.Z.portalsP.map(q=>({...q}));
 G.parts=[];G.texts=[];G.amb=[];G.events=[];G.evtGob=null;spawnWorld();genShop();
 if(!p.visited.includes(zi))p.visited.push(zi);
 p.zone=zi;p.x=x==null?W.camp.x:x;p.y=y==null?W.camp.y+70:y;p.dest=null;p.target=null;p.pend=null;G.recall=null;pushOut(p,12);
 await refreshPlayerSprite();
 renderTracker();music(G.Z.music);saveGame();
}
async function refreshPlayerSprite(){const p=G.p;p.L=heroLook(p);await preloadLook(p.L);p.ch=charSprite(p.L);p.lookDirty=false}
function travel(portal){
 if(G.trans)return;const p=G.p;
 if(portal.dir==='next'&&!p.bossK[G.zi]){toast('Bu geçit mühürlü. Önce bölge bossu '+EN[G.Z.boss].n+' yenilmeli.');return}
 const lo=ZONES[portal.to].lv[0];if(p.lvl<lo-3)toast('Dikkat: önerilen seviye '+lo);
 startTrans(portal.to,portal.dir==='next'?null:'east');sfx('magic-faeriefire');
}
function startTrans(zi,where){G.trans={t:0,zi,where,done:false};$('fade').classList.add('on')}
function finishTrans(){const T=G.trans;const W0=null;let x=null,y=null;
 enterZone(T.zi,null,null).then(()=>{if(T.where==='east'){const q=G.portals.find(q=>q.dir==='next');if(q){G.p.x=q.x-120;G.p.y=q.y;pushOut(G.p,12)}}else if(T.where==='west'){const q=G.portals.find(q=>q.dir==='prev');if(q){G.p.x=q.x+120;G.p.y=q.y;pushOut(G.p,12)}}
  $('fade').classList.remove('on');G.trans=null});
}
/* ---- Efekt yardımcıları ---- */
function txt(x,y,s,col,size){G.texts.push({x:x+rnd(-8,8),y,s:String(s),col:col||'#fff',size:size||16,t:0})}
function burst(x,y,col,n,sp,life,sz){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=rnd(.3,1)*sp;G.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-20,life:rnd(.5,1)*life,max:life,col,sz:sz||3})}}
function ring(x,y,r,col,t){G.parts.push({ring:true,x,y,r,col,life:t||.35,max:t||.35})}
const shake=v=>{G.shake=Math.max(G.shake,v)};
function levelFx(){const p=G.p;for(let i=0;i<50;i++)G.parts.push({x:p.x+rnd(-20,20),y:p.y,vx:rnd(-20,20),vy:-rnd(80,220),life:rnd(.8,1.6),max:1.6,col:pick(['#ffe38a','#fff2b0','#ffd24a']),sz:3,ng:1});ring(p.x,p.y,90,'#ffe38a',.8)}
/* ---- Harita güncelleme ---- */
function stepTo(e,tx,ty,sp,dt){const dx=tx-e.x,dy=ty-e.y,d=Math.hypot(dx,dy);if(d<1)return;e.x+=dx/d*sp*dt;e.y+=dy/d*sp*dt;e.face=dx>=0?1:-1;pushOut(e,e.r*.7)}
function updEnemy(e,dt){
 const P=G.p,dP=dst(e,P),dH=Math.hypot(e.x-e.hx,e.y-e.hy),sp=(e.d.spd||10)*7*(e.boss?.7:1);e.cool=Math.max(0,e.cool-dt);e.t+=dt;
 if(e.boss&&P.bossK[G.zi]&&!e.rematch){e.rematch=1}
 const aggro=aggroR(e,P),safeNow=inSafe(P)||P.safeT>0||G.bt||(anyPanel()&&!P.mv&&!(G.p&&G.p.dest));
 if(e.d.evt){e.mv=1;const a=Math.atan2(e.y-P.y,e.x-P.x)+Math.sin(e.t)*.6;stepTo(e,e.x+Math.cos(a)*80,e.y+Math.sin(a)*80,dP<260?150:60,dt);if(dP<e.r+16&&e.cool<=0&&!P.dead)startBattle(e,'enemy');return}
 if(e.st==='idle'){
  if(e.pat){const pt=e.pat[e.patI];e.hx=pt.x+e.pox;e.hy=pt.y+e.poy;if(Math.hypot(e.x-e.hx,e.y-e.hy)<30)e.patI=(e.patI+1)%e.pat.length;e.wx=e.hx;e.wy=e.hy;e.wT=1}
  else{e.wT-=dt;if(e.wT<=0){e.wT=rnd(2,5);e.wx=e.hx+rnd(-90,90);e.wy=e.hy+rnd(-90,90)}}
  if(e.wx!==undefined&&Math.hypot(e.wx-e.x,e.wy-e.y)>6&&!e.boss){stepTo(e,e.wx,e.wy,sp*(e.pat?.45:.3),dt);e.mv=1}else e.mv=0;
  if(!safeNow&&dP<aggro&&e.cool<=0){e.st='chase';if(!e.alert){e.alert=1;txt(e.x,e.y-monH(e.d,.95)-10,'!','#ff5a4a',22)}}
 }else if(e.st==='chase'){
  e.mv=1;if(safeNow||dH>(e.pat?1400:800)||dP>aggro*3){e.st='ret';e.alert=0;return}
  stepTo(e,P.x,P.y,sp,dt);
  if(dP<e.r+18&&e.cool<=0&&!P.dead)startBattle(e,'enemy');
 }else{e.mv=1;stepTo(e,e.hx,e.hy,sp*1.2,dt);if(dH<14)e.st='idle';if(!safeNow&&dP<aggro*.7&&dH<400&&e.cool<=0)e.st='chase'}
}
function updMap(dt){
 const p=G.p;p.safeT=Math.max(0,p.safeT-dt);p.play+=dt;
 const safe=inSafe(p);
 const rate=safe?.12:.008;p.hp=Math.min(p.maxHp,p.hp+p.maxHp*rate*dt);if(p.cls==='warrior'){p.mp=Math.floor(p.mp||0);p.rageDecayT=(p.rageDecayT||0)+dt;if(p.rageDecayT>=12){const ticks=Math.floor(p.rageDecayT/12);p.mp=Math.max(0,Math.floor(p.mp||0)-ticks*4);p.rageDecayT-=ticks*12;}}else p.mp=Math.min(p.maxMp,p.mp+p.maxMp*(safe?.12:.003)*dt);
 for(const id in p.allies){const a=p.allies[id],s=allyStats(id,p.lvl);a.hp=Math.min(s.maxHp,a.hp+s.maxHp*rate*dt);a.mp=Math.min(s.maxMp,a.mp+s.maxMp*rate*dt)}
 if(G.mouse.hold&&G.mouse.down&&!p.pend&&!anyPanel()){p.dest={x:G.mouse.wx,y:G.mouse.wy};p.target=null}
 let goal=null,stopD=4;const pe=p.pend;
 if(pe){const ref=pe.ref;
  if(pe.kind==='npc'){goal=ref;stopD=60;if(dst(p,ref)<=70){p.pend=null;goal=null;p.dest=null;openNpc(ref)}}
  else if(pe.kind==='portal'){goal=ref;stopD=40;if(dst(p,ref)<=56){p.pend=null;goal=null;p.dest=null;travel(ref)}}
  else if(pe.kind==='evt'){goal=ref;stopD=40;if(dst(p,ref)<=60){p.pend=null;goal=null;p.dest=null;useEvent(ref)}}
  else if(pe.kind==='way'){goal={x:ref.x,y:ref.y+30};stopD=30;if(Math.hypot(p.x-ref.x,p.y-ref.y-30)<=50){p.pend=null;goal=null;p.dest=null;openPanel('pWorld')}}
  else if(pe.kind==='fish'){goal={x:ref.x,y:ref.y};stopD=20;if(Math.hypot(p.x-ref.x,p.y-ref.y)<=40){p.pend=null;goal=null;p.dest=null;fishStart(ref)}}
  else if(pe.kind==='node'){goal={x:ref.x,y:ref.y+20};stopD=30;if(Math.hypot(p.x-ref.x,p.y-ref.y-20)<=50){p.pend=null;goal=null;p.dest=null;nodeStart(ref)}}
  else if(pe.kind==='puz'){goal={x:ref.x,y:ref.y+24};stopD=30;if(Math.hypot(p.x-ref.x,p.y-ref.y-24)<=52){p.pend=null;goal=null;p.dest=null;openPuzzle(ref)}}
  else if(pe.kind==='chest'){goal=ref;stopD=26;if(dst(p,ref)<=38){p.pend=null;goal=null;p.dest=null;openChest(ref)}}
 }else if(p.target){const t=p.target;if(t.dead)p.target=null;else{goal=t;stopD=t.r+6;if(dst(p,t)<=t.r+24&&t.cool<=0){p.target=null;startBattle(t,'player');return}}}
 else if(p.dest){goal=p.dest;stopD=6}
 p.mv=0;
 if(goal){const d=Math.hypot(goal.x-p.x,goal.y-p.y);
  if(d>stopD){const wp=pathStep(p,goal,!!p.target),wx=wp.x-p.x,wy=wp.y-p.y,wd=Math.max(.001,Math.hypot(wx,wy));const spd=190*(1+(p.spd-10)*.005)*(1+mountSpd(p)),sx=wx/wd,sy=wy/wd,ox=p.x,oy=p.y;
   const nx=p.x+sx*spd*dt,ny=p.y+sy*spd*dt;if(!cellBlocked(nx,ny)){p.x=nx;p.y=ny}else if(!cellBlocked(nx,p.y))p.x=nx;else if(!cellBlocked(p.x,ny))p.y=ny;
   pushOut(p,12);p.mv=1;p.walk+=dt*12;p.face=Math.abs(sx)>Math.abs(sy)?(sx>0?3:1):(sy>0?2:0);
   if(G.recall)G.recall=null;
   if(Math.hypot(p.x-ox,p.y-oy)<spd*dt*.25){p.stuck+=dt;if(p.stuck>.6){if(!p.stuckR){p.stuckR=1;p.path=null;p.pathKey=null;p.stuck=0}else{p.dest=null;p.pend=null;p.stuck=0;p.stuckR=0;p.path=null}}}else if(Math.hypot(p.x-ox,p.y-oy)>=spd*dt*.25){p.stuckR=0}else p.stuck=0}
  else if(!p.pend&&!p.target)p.dest=null}
 for(const e of G.enemies)updEnemy(e,dt);
 for(let i=G.resp.length-1;i>=0;i--){const r=G.resp[i];r.t-=dt;if(r.t<=0){if(Math.hypot(p.x-r.x,p.y-r.y)>650){const ne=makeMapEnemy(r.type,r.x,r.y,r.lvl);if(r.pat){ne.pat=r.pat;ne.patI=r.patI||0;ne.pox=r.pox||0;ne.poy=r.poy||0}G.enemies.push(ne);G.resp.splice(i,1)}else r.t=5}}
 {let rg=null;for(const r of G.W.regions)if(Math.hypot(r.x-p.x,r.y-p.y)<r.rad*.8){rg=r;break}if(rg&&rg!==G.curReg&&rg.type!=='camp'){feed('<b class="gold">⌖ '+rg.name+'</b>');if(!G.regSeen)G.regSeen={};if(!G.regSeen[G.zi+rg.name]){G.regSeen[G.zi+rg.name]=1;banner(rg.name,G.Z.name)}}G.curReg=rg}
 G.evtT=(G.evtT==null?rnd(480,720):G.evtT)-dt;if(G.evtT<=0){G.evtT=rnd(1800,2700);if(!G.events.length&&!G.evtGob&&!G.inv)randomEvent();else G.evtT=60}
 for(const ev of G.events)ev.t-=dt;G.events=G.events.filter(ev=>ev.t>0);
 if(G.evtGob){G.evtGob.t-=dt;const e=G.evtGob.e;if(e.dead)G.evtGob=null;else if(G.evtGob.t<=0){G.enemies=G.enemies.filter(x=>x!==e);feed('Hazine Goblini bir portalda kayboldu...');G.evtGob=null}else if(e.st==='chase'){e.st='flee'}}
 nightTick(dt);invTick(dt);nodeTickAll(dt);exploreTick();for(const s of (G.fspots||[]))if(s.cd>0)s.cd-=dt;
 if(p.buff){p.buff.t-=dt;if(p.buff.t<=0){const bn=p.buff.n;p.buff=null;recalc(p);toast((bn||'Kutsama')+' sona erdi')}}
 G.rareT=(G.rareT||120)-dt;if(G.rareT<=0){G.rareT=rnd(100,160);if(Math.random()<.004&&!G.rareMark)spawnRare()}
 if(G.rareMark){G.rareMark.t-=dt;if(G.rareMark.t<=0||G.rareMark.e.dead)G.rareMark=null}
 if(G.recall){G.recall.t-=dt;if(G.recall.t<=0){G.recall=null;startTrans(G.zi,null)}}
}
/* ---- Rastgele olaylar: sunak, hazine goblini, gezgin tüccar ---- */
const SHRINES=[['Savaş Sunağı','atk',.15,'#ff7a5a'],['Demir Sunağı','def',.2,'#7ab8ff'],['Bilge Sunağı','xp',.3,'#d8a0ff'],['Bereket Sunağı','gold',.4,'#f1cf62']];
function randomEvent(){
 const P=G.p,now=G.p.play||0,cd=G.evtCd||(G.evtCd={});let r=Math.random();
 // aynı tür olay art arda gelmesin: goblin ≥15 dk, tüccar ≥18 dk, sunak ≥8 dk arayla
 const okS=!(now<(cd.shrine||0)),okG=!(now<(cd.gob||0)),okM=!(now<(cd.merch||0));if(r<.45&&!okS)r=okG?.5:.9;if(r>=.45&&r<.75&&!okG)r=okS?.1:.9;if(r>=.75&&!okM)r=okS?.1:(okG?.5:-1);if(r<0||(!okS&&!okG&&!okM))return;let x,y;for(let t=0;t<80;t++){const a=Math.random()*TAU,d=rnd(350,650);x=P.x+Math.cos(a)*d;y=P.y+Math.sin(a)*d;if(!blockedAt(x,y,30)&&x>200&&y>200&&x<WZ.w-200&&y<WZ.h-200)break;x=null}
 if(x==null)return;
 if(r<.45){cd.shrine=now+480;const S=pick(SHRINES);G.events.push({k:'shrine',x,y,S,t:180});banner('✦ '+S[0],'Yakınlarda bir sunak parlıyor');feed('<b style="color:'+S[3]+'">✦ Yakınlarda bir '+S[0]+' parlıyor.</b>',1)}
 else if(r<.75){cd.gob=now+900;const e=makeMapEnemy('tgoblin',x,y,cl(P.lvl,G.Z.lv[0],G.Z.lv[1]+2),false);e.evt=1;G.enemies.push(e);monPre(e.d);feed('<b class="gold">◉ Bir Hazine Goblini görüldü! Kaçmadan yakala.</b>',1);banner('◉ Hazine Goblini!','Kaçmadan yakala — haritada işaretli');G.evtGob={e,t:60}}
 else{cd.merch=now+1080;G.events.push({k:'merchant',x,y,t:150});banner('⚖ Gezgin Tüccar','Yakınlarda kamp kurdu');feed('<b class="ok">⚖ Gezgin bir tüccar yakınlarda kamp kurdu.</b>',1);const L={sex:'m',skin:'bronze',hair:'long',hc:'black',eyes:'brown',vis:['c_tabard_purple','l_pants_maroon','f_boots_maroon','h_feather_maroon','cape_yellow']};preloadLook(L);G.events[G.events.length-1].ch=charSprite(L)}
}
function useEvent(ev){
 const p=G.p;
 if(ev.k==='shrine'){const S=ev.S;p.buff={k:S[1],v:S[2],t:300,n:S[0]};ev.t=0;banner(S[0],'5 dakika: +%'+Math.round(S[2]*100)+' '+{atk:'saldırı',def:'savunma',xp:'tecrübe',gold:'altın'}[S[1]]);recalc(p)}
 else if(ev.k==='merchant'){G.shopEvt=true;const lv=Math.min(100,p.lvl);G.shop=[];for(let i=0;i<6;i++){const it=genItem(lv+ri(0,2),rollW([0,30,50,18,2,0]),undefined,p.cls);it.price=Math.round(it.value*8);G.shop.push(it)}
  openNpc({n:'Lucan Vey',role:'shop',hi:'Nadir mallar, nadir fiyatlar. Yarın burada olmayacağım.',ch:ev.ch});ev.t=Math.min(ev.t,20)}
}
/* ---- Nadir yaratık olayı ---- */
function spawnRare(){
 const Zn=G.Z,W=G.W,P=G.p;if(!Zn.rare||!Zn.rare.length||G.enemies.some(e=>e.d.rare))return;
 const k=pick(Zn.rare);for(let t=0;t<300;t++){const x=rnd(300,WZ.w-300),y=rnd(240,WZ.h-240);if(blockedAt(x,y,24)||Math.hypot(x-P.x,y-P.y)<900||Math.hypot(x-W.camp.x,y-W.camp.y)<600)continue;
  const e=makeMapEnemy(k,x,y,Math.min(Zn.lv[1]+1,Zn.lv[0]+4),false);G.enemies.push(e);monPre(e.d);
  banner('★ '+e.d.n.split(',')[0],'Haritada işaretlendi, avla!');feed('<b class="rare">★ Nadir yaratık belirdi:</b> '+e.d.n,1);G.rareMark={e,t:12};return}
}
/* ---- Sandık ---- */
function openChest(c){
 const p=G.p;if(p.opened.includes(c.id))return;
 p.opened.push(c.id);for(const id in p.q){const q=QS[id];if(q.kind==='chest'&&q.z===G.zi&&p.q[id].n<q.n)p.q[id].n++}renderTracker();
 if(c.mimic){toast('Bu bir Mimik!');const e=makeMapEnemy('mimic',c.x,c.y,G.Z.lv[1]+1,false);G.enemies.push(e);startBattle(e,'enemy');return}
 sfx('open-chest');burst(c.x,c.y-14,c.rar>=3?'#c58cff':c.rar>=2?'#7fd8ff':c.rar===1?'#ffd27a':'#b69b70',26,220,.9,3);ring(c.x,c.y,60,c.rar>=2?'#8ecbff':'#ffd27a',.6);
 const lv=G.Z.lv[1],rar=cl(c.rar==null?(c.gold?1:0):c.rar,0,3),cfg=[
  {gold:.62,pot:.2,stone:.13,item:.07,mat:.02},
  {gold:1.15,pot:.28,stone:.26,item:.22,mat:.08},
  {gold:2.25,pot:.36,stone:.5,item:.62,mat:.24},
  {gold:4.1,pot:.45,stone:.82,item:.95,mat:.58}
 ][rar];let msg='';
 const g=Math.round((4+lv*1.25)*rnd(1,2)*cfg.gold);p.gold+=g;msg=g+' altın';sfx('gold');
 if(Math.random()<cfg.pot){const k=pick(['hp','mp','cure','rev']),n=k==='rev'?1:ri(1,rar>=2?3:2);p.pot[k]+=n;msg+=', '+n+' '+POTN[k]}
 if(Math.random()<cfg.stone){const n=ri(1,rar>=3?5:rar>=2?3:2);addMat('Güçlendirme Taşı',n);msg+=', '+n+' Güçlendirme Taşı'}
 if(Math.random()<cfg.mat){const m=rar>=2&&Math.random()<.5?'Koruma Tılsımı':'Şans Tozu';addMat(m,1);msg+=', '+m}
 if(Math.random()<cfg.item){const pools=[[76,21,3,0,0,0],[28,52,18,2,0,0],[0,20,48,27,5,0],[0,0,15,48,32,5]],drop=rollW(pools[rar]),it=genItem(evLv(lv),drop,undefined,p.cls,{anyCls:true});giveItem(it);msg+=', <span style="color:'+RAR[it.rar].c+'">'+it.name+'</span>'}
 toast((['Sıradan','İşlenmiş','Nadir','Destansı'][rar]+' Sandık: ')+msg,true);saveGame();
}

/* WoW tarzı algılama: seviye farkına göre menzil; gri (çok düşük) yaratıklar saldırmaz */
function aggroR(e,P){if(e.boss||e.d.boss)return 200;if(e.evt||e.d.evt)return 0;const d=e.lvl-P.lvl;if(d<=-8)return 0;
 let r=190*(1+d*.07);r=Math.max(100,Math.min(320,r));return r*(e.elite?1.2:1)}

/* ---- v5.6: temiz, elle boyanmış gibi piksel harita (gürültü yok, ormanlar ağaç simgeli) ---- */
const MMS=5;
const MMCOL={grass:'#4f8c45',grassf:'#4f8c45',grassalt:'#4f8c45',grassd:'#3a7240',dirt:'#a27c4c',dirt2:'#a27c4c',dirtr:'#8c4e34',sandl:'#c9ad72',sand:'#d9c58e',sandy:'#d9c58e',
 rockd:'#3a3a44',cobble:'#686a74',lava:'#d8581e',hole:'#22161a',void:'#0c0814',water:'#3576b0',brack:'#35503c',ice:'#9fcfe6',snow:'#dfe9f2'};
const MMBLK={rockd:1,lava:1,hole:1,void:1,water:1,brack:1};
function buildMiniMap(V,LAY,w,h,obs,camp){
 // 1) katman adlarını renk sınıfına indir
 const names=[...new Set(Object.values(MMCOL))],cid={};names.forEach((c,i)=>cid[c]=i);
 let A=new Uint8Array(w*h);for(let k=0;k<w*h;k++){const L=LAY[V[k]];A[k]=cid[MMCOL[L]||'#4f8c45']}
 // orman yoğunluğu
 const tr=new Float32Array(w*h);for(const o of obs)if(o.tree){const i=Math.floor(o.x/TS),j=Math.floor(o.y/TS);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const x=i+dx,y=j+dy;if(x>=0&&y>=0&&x<w&&y<h)tr[x+y*w]+=dx||dy?.5:1}}
 const FOR=names.length;names.push('#2f5c36');
 for(let k=0;k<w*h;k++)if(tr[k]>=1.6&&names[A[k]]!=='#3576b0'&&names[A[k]]!=='#a27c4c')A[k]=FOR;
 // 2) çoğunluk filtresi: tek tük pikselleri temizle
 for(let pass=0;pass<2;pass++){const B=new Uint8Array(A);for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){const cnt={};let best=A[i+j*w],bc=0;
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const v=A[i+dx+(j+dy)*w];cnt[v]=(cnt[v]||0)+1;if(cnt[v]>bc){bc=cnt[v];best=v}}
  if(bc>=5||cnt[A[i+j*w]]<=2)B[i+j*w]=best}A=B}
 // 3) büyük tuval: düz renk bölgeler + kenar gölgesi
 const W2=w*MMS,H2=h*MMS,cv=mk(W2,H2),c=cv.getContext('2d');c.imageSmoothingEnabled=false;
 const sh=(hex,f)=>{const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;r=Math.max(0,Math.min(255,Math.round(r*f)));g=Math.max(0,Math.min(255,Math.round(g*f)));b=Math.max(0,Math.min(255,Math.round(b*f)));return 'rgb('+r+','+g+','+b+')'};
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){c.fillStyle=names[A[i+j*w]];c.fillRect(i*MMS,j*MMS,MMS,MMS)}
 // bölge sınırlarına koyu çizgi (alt/sağ) ve açık çizgi (üst/sol) -> hafif kabartma
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=A[i+j*w],col=names[v];
  if(j>0&&A[i+(j-1)*w]!==v){c.fillStyle=sh(col,1.18);c.fillRect(i*MMS,j*MMS,MMS,1)}
  if(i>0&&A[i-1+j*w]!==v){c.fillStyle=sh(col,1.1);c.fillRect(i*MMS,j*MMS,1,MMS)}
  if(j<h-1&&A[i+(j+1)*w]!==v){c.fillStyle=sh(col,.62);c.fillRect(i*MMS,j*MMS+MMS-1,MMS,1)}
  if(i<w-1&&A[i+1+j*w]!==v){c.fillStyle=sh(col,.7);c.fillRect(i*MMS+MMS-1,j*MMS,1,MMS)}}
 // su: ince dalga çizgileri
 c.fillStyle='rgba(190,225,255,.35)';for(let j=0;j<h;j+=3)for(let i=(j%2)*2;i<w;i+=5)if(names[A[i+j*w]]==='#3576b0'&&names[A[Math.min(w-1,i+1)+j*w]]==='#3576b0'){c.fillRect(i*MMS+1,j*MMS+1,MMS+2,1)}
 // 4) orman: seyrek ağaç simgeleri
 for(let j=1;j<h-1;j+=3)for(let i=1+(j%2);i<w-1;i+=3){if(A[i+j*w]!==FOR)continue;const x=i*MMS,y=j*MMS;
  c.fillStyle='#1d3d24';c.fillRect(x+1,y-2,6,6);c.fillStyle='#3f7a44';c.fillRect(x+2,y-3,4,5);c.fillStyle='#5c9a58';c.fillRect(x+2,y-3,2,2);c.fillStyle='#4a3020';c.fillRect(x+3,y+3,2,2)}
 // 5) yapılar (kamp binaları) küçük çatılar
 for(const o of obs)if(o.box){const x=Math.round(o.x/TS*MMS),y=Math.round(o.y/TS*MMS);c.fillStyle='#2a1a10';c.fillRect(x-5,y-4,10,7);c.fillStyle='#b85a34';c.fillRect(x-4,y-4,8,3);c.fillStyle='#d8b070';c.fillRect(x-3,y-1,6,3)}
 cv.S=MMS;return cv}
