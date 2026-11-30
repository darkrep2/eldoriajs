/* Eldoria 7.8 — yerleşim mimarisi: planlı sokaklar, mahalleler ve NPC merkezleri */
(()=>{
 const near=(x,y,a,b,rx,ry)=>((x-a)/rx)**2+((y-b)/ry)**2<=1;
 townPlan=function(c){
  const t=c.tier||0,r=c.r,A=r+100,B=Math.round((r+100)*.72),cx=c.x,cy=c.y;
  const ST=[],C=[],w=t===0?74:t===1?92:112;
  // ana yol: girişten meydana, meydandan hizmet mahallesine
  ST.push([cx-w/2,cy-B-260,cx+w/2,cy+B+220]);
  ST.push([cx-A-220,cy-w/2,cx+A+220,cy+w/2]);
  ST.push([cx-A-160,cy-100,cx+A+160,cy+100]);
  ST.push([cx-170,cy-170,cx+170,cy+170]);
  if(t>=1){ST.push([cx-A-80,cy-B-70,cx+A+80,cy-B+10]);ST.push([cx-A-80,cy+B-10,cx+A+80,cy+B+70])}
  return {A,B,pr:t===0?150:t===1?190:230,ST,C,t};
 };
 vilPlan=function(v){
  const ST=[],C=[],x=v.x,y=v.y,ty=v.ty||0;
  if(ty===0){ST.push([x-520,y-34,x+520,y+34]);ST.push([x-34,y-210,x+34,y+210])}
  else if(ty===1){ST.push([x-360,y-34,x+360,y+34]);ST.push([x-34,y-260,x+34,y+260]);C.push([x,y,125])}
  else{ST.push([x-460,y-32,x+460,y+32]);ST.push([x-32,y-190,x+32,y+190])}
  return {ST,C}
 };
 townGround=function(x,y,camp,vils){
  const P=camp._p||(camp._p=townPlan(camp));
  for(const q of P.ST)if(x>q[0]&&x<q[2]&&y>q[1]&&y<q[3])return true;
  if(near(x,y,camp.x,camp.y,P.A+90,P.B+90))return true;
  for(const v of vils){if(Math.abs(x-v.x)>650||Math.abs(y-v.y)>560)continue;
   const V=v._p||(v._p=vilPlan(v));
   for(const q of V.ST)if(x>q[0]&&x<q[2]&&y>q[1]&&y<q[3])return true;
   for(const q of V.C)if(Math.hypot(x-q[0],y-q[1])<q[2])return true;
  }
  return false;
 };
 buildTowns=function(o){
  const {camp,villages,obs,lights,gdeco,T,R,zi,Zn,segD}=o,tier=camp.tier||0,cx=camp.x,cy=camp.y,r=camp.r;
  const P=camp._p||(camp._p=townPlan(camp)),{A,B,pr,ST}=P,rects=[],npcPos={},bd=T.bld||'timber';
  const b=n=>{const k='tb_'+bd+'_'+n;return WA.props[k]?k:(WA.props['tb_timber_'+n]?'tb_timber_'+n:'tb_stone_'+n)};
  const size=k=>{const q=WA.props[k];return q?[q[2],q[3]]:[48,48]};
  const inside=(x,y)=>near(x,y,cx,cy,A+150,B+150)||villages.some(v=>Math.hypot((x-v.x)*.95,(y-v.y)*1.05)<590);
  // Kasaba sınırındaki rastgele orman/taş/süsleri kaldır; yerleşim siluetini temiz tut.
  for(let i=gdeco.length-1;i>=0;i--){const q=gdeco[i];if(inside(q[1],q[2])&&/tree|pine|bush|oak|cn_|palm|birch|willow|spruce|flower|grass|rock|stone/i.test(q[0]))gdeco.splice(i,1)}
  for(let i=obs.length-1;i>=0;i--){const q=obs[i];if(!q.way&&inside(q.x,q.y))obs.splice(i,1)}
  const free=(box,m=12)=>!rects.some(q=>box[0]<q[2]+m&&box[2]>q[0]-m&&box[1]<q[3]+m&&box[3]>q[1]-m);
  const building=(k,x,y,s=1)=>{
   if(!WA.props[k])return false;const [w,h]=size(k).map(v=>v*s),box=[x-w/2,y-h,x+w/2,y];
   if(!free(box,8))return false;rects.push(box);obs.push({x,y,k,s,box:[x-w/2+5,y-Math.min(h*.48,112),x+w/2-5,y-2]});return true;
  };
  const prop=(k,x,y,s=1,rad=10)=>{
   if(!WA.props[k])return false;const [w,h]=size(k).map(v=>v*s),box=[x-w/2,y-Math.min(h,42),x+w/2,y];
   if(!free(box,4))return false;rects.push(box);obs.push({x,y,k,s,r:rad});return true;
  };
  const lamp=(x,y)=>{if(prop('td_lamp',x,y,1.25,5))lights.push({x,y:y-50,r:105})};
  const roadProp=(k,x,y,s=1)=>{if(WA.props[k])gdeco.push([k,x,y,s])};
  const set=(role,x,y)=>{npcPos[role]=[Math.round(x),Math.round(y)]};
  const houses=tier===0?['tc_cot_a','tc_cot_b','tc_cot_c','tc_cot_d','tc_long_e','tc_long_f']:
   tier===1?[b('house_cottage'),b('house_croft'),b('house_gable'),b('house_lane'),b('house_tall')]:
   [b('house_manor'),b('house_tall'),b('house_wide'),b('house_row'),b('house_gable')];
  const hs=k=>/^tc_/.test(k)?.92:tier===2?1.18:1.12;
  const home=(k,x,y)=>building(k,x,y,hs(k));
  // --- Ana yerleşim: ana meydan ve dört net hizmet bölgesi ---
  const plaza=tier===0?145:tier===1?185:220;
  prop(tier===0?'td_well_roof':b('fountain'),cx,cy-24,tier===0?1.35:1.15,tier===0?22:34);
  prop('td_bench',cx-90,cy+82,1.1,9);prop('td_bench',cx+90,cy+82,1.1,9);
  // Kuzey: görev panoları ve yönetim binası
  prop(b('board'),cx-62,cy-plaza-22,1.55,10);set('bounty',cx-100,cy-plaza+18);
  prop(b('board'),cx+62,cy-plaza-22,1.55,10);set('quest',cx+100,cy-plaza+18);
  if(tier===2){building(b('hall_great'),cx,cy-B+205,1.28);set('trainer',cx,cy-B+285)}
  else if(tier===1){building(b('hall'),cx,cy-B+165,1.28);set('trainer',cx+75,cy-B+225)}
  else {building(b('hall'),cx,cy-B+120,1.05);set('trainer',cx+70,cy-B+180)}
  // Batı: han ve erzak tüccarı
  const inn=tier===2?b('inn_great'):b('inn');
  building(inn,cx-A+130,cy-100,tier===0?1.2:1.25);
  set('inn',cx-A+130,cy-45);set('shop',cx-A+210,cy-40);
  prop('barrel',cx-A+230,cy-110,1.1,9);prop('crate',cx-A+250,cy-72,1.1,9);
  // Doğu: demirci, teçhizatçı ve kilit ustası
  building(tier===0?b('smithy'):b('smithy_great'),cx+A-130,cy-100,1.2);
  set('smith',cx+A-205,cy-42);prop('td_anvil',cx+A-250,cy-92,1.15,9);
  set('gear',cx+A-130,cy+2);set('lockm',cx+A-40,cy+2);
  // Güneydoğu: pazar ve üretim tezgâhları
  for(let i=0;i<2+tier*2;i++){const x=cx+90+(i%2)*86,y=cy+plaza+70+Math.floor(i/2)*95;prop('td_stall'+(i%4),x,y,1.05,18)}
  set('craft',cx+125,cy+plaza+35);set('side',cx-110,cy+plaza+35);
  // Batı-güney: tapınak / bilgin / rift
  building(tier===2?b('chapel_great'):b('chapel'),cx-A+125,cy+B-70,tier===0?1.25:1.35);
  set('lore',cx-A+205,cy+B-40);set('rift',cx-A+65,cy+B-40);
  set('caravan',cx+A+105,cy+plaza+35);prop('td_wagon',cx+A+210,cy+plaza+75,1.05,22);
  set('ally',cx+35,cy+B-20);
  // --- Konut mahalleleri: düzgün sıralı, sokaklara bakan evler ---
  const rows=tier===0?2:tier===1?3:4,cols=tier===0?4:tier===1?5:6;
  for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
   const side=row%2===0?-1:1,xx=cx-A+115+col*((A*2-230)/(cols-1)),yy=cy+side*(plaza+170+Math.floor(row/2)*170);
   const k=houses[(row*cols+col+zi)%houses.length];home(k,xx,yy);
   if((col+row)%2===0){prop('td_trough',xx+36,yy+18,.8,8);prop('td_firewood',xx-42,yy+18,.8,8)}
  }
  // Başlangıç kırsalında açık tarlalar ve çitli bahçeler; yüksek seviyede taş döşeli mahalle.
  if(tier===0){
   for(let side of [-1,1]){const fx=cx+side*(A+220),fy=cy+B*.48;
    for(let i=0;i<5;i++)for(let j=0;j<3;j++)roadProp('wheat',fx+i*36,fy+j*30,1);
    for(let x=0;x<190;x+=64){obs.push({x:fx+x-18,y:fy-14,k:'w14_f',s:1,box:[fx+x-48,fy-22,fx+x+12,fy-12]});obs.push({x:fx+x-18,y:fy+94,k:'w14_f',s:1,box:[fx+x-48,fy+82,fx+x+12,fy+94]})}
    prop('scarecrow',fx+185,fy+45,1,6);prop('td_hay_round',fx-35,fy+110,1,12);
   }
  }else{
   // Sur hattı; girişlerde açıklık bırakılır.
   const wallKey=tier===1?'tb_stone_pier':'w14_h';
   for(let x=cx-A;x<=cx+A;x+=64){if(Math.abs(x-cx)<100)continue;obs.push({x,y:cy-B,k:wallKey,s:1,box:[x-30,cy-B-18,x+30,cy-B]});obs.push({x,y:cy+B,k:wallKey,s:1,box:[x-30,cy+B-18,x+30,cy+B]})}
   for(let y=cy-B;y<=cy+B;y+=48){if(Math.abs(y-cy)<100)continue;obs.push({x:cx-A,y,k:wallKey,s:1,box:[cx-A-14,y-22,cx-A+14,y+20]});obs.push({x:cx+A,y,k:wallKey,s:1,box:[cx+A-14,y-22,cx+A+14,y+20]})}
   building(tier===1?b('tower'):b('tower'),cx-A,cy-B,1.2);building(b('tower'),cx+A,cy-B,1.2);
   building(b('gate_ew'),cx,cy+B+25,1.2);
  }
  // --- Köyler: her birinin ayrı kimliği, fakat aynı okunabilir plan dili ---
  const vnpcs=[];
  villages.forEach((v,vi)=>{
   const vx=v.x,vy=v.y,ty=v.ty||0,nm=VILN[(zi*3+vi*7)%VILN.length];v.name=nm;
   const V=v._p||(v._p=vilPlan(v));const smallHomes=tier===0?['tc_cot_a','tc_cot_b','tc_cot_c','tc_cot_d']:houses;
   // Köy meydanı: kuyu, 6 ev ve bir ana sokak
   prop(tier===0?'td_well_roof':'td_well_ring',vx,vy-25,1.15,18);
   for(let i=0;i<6;i++){const side=i<3?-1:1,col=i%3,k=smallHomes[(i+vi+ty)%smallHomes.length],x=vx+(col-1)*175,y=vy+side*(ty===2?115:145);home(k,x,y)}
   // Köyün işlevsel kenarı: çiftlik, odunluk veya küçük pazar.
   if(ty===0||ty===2){
    const fx=vx+(ty===0?1:-1)*390,fy=vy+100;
    for(let i=0;i<5;i++)for(let j=0;j<3;j++)roadProp('wheat',fx+i*34,fy+j*28,1);
    prop('scarecrow',fx+170,fy+40,1,6);prop('td_haycover',fx-30,fy+105,1,14);prop('td_woodshed',vx-260,vy+220,1.1,18);
   }else{for(let i=0;i<2;i++)prop('td_stall'+(vi+i),vx+(i?110:-110),vy+115,1,16)}
   const eid='el'+zi+'_'+vi, iid='in'+zi+'_'+vi, sid='vs'+zi+'_'+vi;
   const elder=[vx-48,vy+58],innPos=[vx+48,vy+58],shopPos=[vx,vy+155];
   // Hancı için görünür bir han binası; tüccar için tezgâh.
   building(tier>=1?b('inn_great'):b('inn'),vx+275,vy-40,1.0);
   prop('td_stall'+(vi%4),vx-250,vy-35,1,16);
   npcPos[eid]=elder;npcPos[iid]=[vx+275,vy+18];npcPos[sid]=[vx-250,vy+25];
   v.ids=[eid,iid,sid];
   vnpcs.push(
    {id:eid,n:ELDN[(zi+vi)%ELDN.length],role:'elder',hi:nm+' muhtarlığı. Köyün işleri, tarlalar ve çevredeki tehlikeler için bana danış.',quests:(Zn.vq&&Zn.vq[vi])||[]},
    {id:iid,n:INNN[(zi+vi)%INNN.length],role:'inn',hi:nm+' yolcuların dinlendiği küçük hanımız. Bir tas sıcak çorba ister misin?'},
    {id:sid,n:VSHN[(zi*2+vi)%VSHN.length],role:'shop',hi:'Köyün ihtiyaçlarını burada bulabilirsin; erzak ve yol malzemeleri satıyorum.'}
   );
   lights.push({x:vx,y:vy-15,r:150});
  });
  vnpcs.push({id:'cv'+zi,n:nm14(600+zi),role:'caravan',quests:['q'+zi+'_car'],hi:'Kervanımın güvenle köylere ulaşması için yollara hâkim bir muhafız arıyorum.'});
  set('caravan',cx+A+105,cy+plaza+35);npcPos['cv'+zi]=npcPos.caravan;
  if(Zn.vq&&Zn.vq.length>villages.length&&vnpcs.length){for(let i=villages.length;i<Zn.vq.length;i++)vnpcs[0].quests=vnpcs[0].quests.concat(Zn.vq[i]);for(const id of vnpcs[0].quests)if(QS[id])QS[id].npc=vnpcs[0].id}
  const mapped={},seen={};
  for(const n of Zn.npcs){if(npcPos[n.role]&&!seen[n.role]){mapped[n.id]=npcPos[n.role];seen[n.role]=1}}
  for(const k in npcPos)if(/^(el|in|vs|cv)\d/.test(k))mapped[k]=npcPos[k];
  Zn._npcPos=mapped;Zn._vnpcs=vnpcs;camp.name=Zn.name.split(' ')[0]+' '+CITYN[tier];
  lights.push({x:cx,y:cy-10,r:220+tier*55});
  return {x:cx,y:cy+pr-26};
 };
})();