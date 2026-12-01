/* Eldoria 7.9 — yerleşimlerin işlevsel ve görsel mahalle revizyonu */
(()=>{
 const near=(x,y,a,b,rx,ry)=>((x-a)/rx)**2+((y-b)/ry)**2<=1;
 townPlan=function(c){const t=c.tier||0,r=c.r,A=r+120,B=Math.round((r+120)*.76),cx=c.x,cy=c.y,ST=[];
  ST.push([cx-58,cy-B-250,cx+58,cy+B+230],[cx-A-240,cy-58,cx+A+240,cy+58],[cx-190,cy-190,cx+190,cy+190]);
  if(t>=1)ST.push([cx-A-60,cy-B-55,cx+A+60,cy-B+15],[cx-A-60,cy+B-15,cx+A+60,cy+B+55]);
  return {A,B,pr:t===0?160:t===1?195:235,ST,t};
 };
 vilPlan=function(v){const x=v.x,y=v.y,ST=[];ST.push([x-500,y-38,x+500,y+38],[x-38,y-220,x+38,y+220]);return {ST,C:[]}};
 townGround=function(x,y,camp,vils){const P=camp._p||(camp._p=townPlan(camp));for(const q of P.ST)if(x>q[0]&&x<q[2]&&y>q[1]&&y<q[3])return true;
  if(near(x,y,camp.x,camp.y,P.A+100,P.B+100))return true;
  for(const v of vils){if(Math.abs(x-v.x)>600||Math.abs(y-v.y)>500)continue;const V=v._p||(v._p=vilPlan(v));for(const q of V.ST)if(x>q[0]&&x<q[2]&&y>q[1]&&y<q[3])return true}return false};
 buildTowns=function(o){
  const {camp,villages,obs,lights,gdeco,T,R,zi,Zn}=o,tier=camp.tier||0,cx=camp.x,cy=camp.y,r=camp.r;
  const P=camp._p||(camp._p=townPlan(camp)),{A,B,pr}=P,rects=[],npcPos={},bd=T.bld||'timber';
  const b=n=>{for(const k of ['tb_'+bd+'_'+n,'tb_timber_'+n,'tb_stone_'+n])if(WA.props[k])return k;return null};
  const dims=k=>WA.props[k]?[WA.props[k][2],WA.props[k][3]]:[64,64];
  const inTown=(x,y)=>near(x,y,cx,cy,A+160,B+150)||villages.some(v=>Math.hypot((x-v.x)*.9,y-v.y)<550);
  // Yerleşim içindeki eski rastgele dekor ve binaları temizle; yol dışı ağaçlar kontrollü geri eklenir.
  for(let i=gdeco.length-1;i>=0;i--){const q=gdeco[i];if(inTown(q[1],q[2])&&/tree|pine|bush|oak|birch|willow|spruce|flower|grass|rock|stone/i.test(q[0]))gdeco.splice(i,1)}
  for(let i=obs.length-1;i>=0;i--){const q=obs[i];if(!q.way&&inTown(q.x,q.y))obs.splice(i,1)}
  const free=(x,y,w,h,pad=10)=>!rects.some(q=>x-w/2<q[2]+pad&&x+w/2>q[0]-pad&&y-h<q[3]+pad&&y>q[1]-pad);
  const building=(k,x,y,s=1)=>{if(!k||!WA.props[k])return false;const [w0,h0]=dims(k),w=w0*s,h=h0*s;if(!free(x,y,w,h,12))return false;
   const box=[x-w/2,y-h,x+w/2,y];rects.push(box);obs.push({x,y,k,s,box:[x-w/2+5,y-Math.min(h*.5,115),x+w/2-5,y-2]});return true};
  const prop=(k,x,y,s=1,rad=10)=>{if(!WA.props[k])return false;const [w0,h0]=dims(k),w=w0*s,h=Math.min(h0*s,48);if(!free(x,y,w,h,5))return false;rects.push([x-w/2,y-h,x+w/2,y]);obs.push({x,y,k,s,r:rad});return true};
  const set=(role,x,y)=>npcPos[role]=[Math.round(x),Math.round(y)];
  const lamp=(x,y)=>{if(prop('td_lamp',x,y,1.25,5))lights.push({x,y:y-48,r:100})};
  const roadDeco=(k,x,y,s=1)=>{if(WA.props[k])gdeco.push([k,x,y,s])};
  const houseSet=tier===0?['tc_cot_a','tc_cot_b','tc_cot_c','tc_cot_d','tc_long_e','tc_long_f']:
   tier===1?[b('house_cottage'),b('house_croft'),b('house_gable'),b('house_lane'),b('house_tall')]:
   [b('house_manor'),b('house_tall'),b('house_wide'),b('house_row'),b('house_gable')];
  const house=(k,x,y,s)=>building(k,x,y,s||(/^tc_/.test(k)?1: tier===2?1.2:1.08));
  const plaza=tier===0?165:tier===1?205:245;
  // Meydan: tek odak noktası, geniş yaya boşluğu.
  prop(tier===0?'td_well_roof':b('fountain'),cx,cy-30,tier===0?1.45:1.3,25);
  prop('td_bench',cx-112,cy+94,1.2,8);prop('td_bench',cx+112,cy+94,1.2,8);
  for(const dx of [-155,155])for(const dy of [-105,105])lamp(cx+dx,cy+dy);
  prop(b('board'),cx-68,cy-plaza-22,1.6,8);set('bounty',cx-112,cy-plaza+26);
  prop(b('board'),cx+68,cy-plaza-22,1.6,8);set('quest',cx+112,cy-plaza+26);
  // Kuzey: idare binası / saray ve kule muhafızı. NPC binanın önünde, yaklaşım yolu açık.
  const hall=tier===2?b('hall_great'):tier===1?b('hall_long')||b('hall'):b('hall');
  building(hall,cx,cy-B+150,tier===2?1.32:tier===1?1.35:1.15);set('trainer',cx+95,cy-B+235);
  // Batı: önemli, yenilenen mağaza. Han binası kullanılmıyor.
  const market=tier===2?b('auction_great'):b('auction_great')||b('auction');
  building(market,cx-A+145,cy-100,tier===0?1.12:1.2);set('shop',cx-A+145,cy-34);
  prop('td_stand',cx-A+260,cy-90,1.15,12);prop('td_crate',cx-A+260,cy-42,1,8);
  // Doğu: demirhane ve açıkça görülen örs alanı.
  building(tier===0?b('smithy'):b('smithy_great'),cx+A-145,cy-100,tier===0?1.35:1.22);
  set('smith',cx+A-145,cy-30);prop('td_anvil',cx+A-255,cy-75,1.25,8);prop('td_rack',cx+A-255,cy-25,1.15,8);
  // Güneydoğu: meslek loncası / atölye. Meslek NPC'leri tezgâh arkasında değil, giriş önünde.
  const workshop=tier===2?b('auction_great'):b('hall_long')||b('hall');
  building(workshop,cx+A-145,cy+plaza+155,tier===0?1.05:1.15);
  set('craft',cx+A-145,cy+plaza+235);set('side',cx+A-50,cy+plaza+235);set('gear',cx+A-240,cy+plaza+235);set('lockm',cx+A-320,cy+plaza+235);
  for(let i=0;i<3;i++){prop('td_table',cx+A-265+i*95,cy+plaza+100,1.1,10);prop('td_firewood',cx+A-265+i*95,cy+plaza+75,1,8)}
  // Güneybatı: tapınak ve hikâye NPC'si.
  building(tier===2?b('chapel_great'):b('chapel'),cx-A+145,cy+B-65,tier===0?1.2:1.35);
  set('lore',cx-A+145,cy+B+8);set('ally',cx+25,cy+B+8);
  // Rift / Sonsuz Kule NPC'si özel kule yapısının girişinde durur.
  building(b('tower'),cx-A+145,cy+B-265,tier===0?1.35:1.55);set('rift',cx-A+145,cy+B-180);
  // Kervanbaşı: tek, kompakt kervan alanı. At arabası NPC'nin hemen arkasında; samanlık dekoru da bu alana ait.
  set('caravan',cx+A+145,cy+plaza+10);
  prop('td_wagon',cx+A+145,cy+plaza-95,1.25,24);
  prop('td_hay_bales',cx+A+250,cy+plaza-80,1.05,12);prop('barrel',cx+A+245,cy+plaza-25,1,8);
  // Konut mahalleleri: yolun iki yanında hizalı, evlerin önünde bahçe/çit ve küçük yaşam detayları.
  const rows=tier===0?2:tier===1?3:4,cols=tier===0?5:6;
  for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
   const side=row%2===0?-1:1,x=cx-A+100+col*((2*A-200)/(cols-1)),y=cy+side*(plaza+180+Math.floor(row/2)*165);
   const k=houseSet[(row*cols+col+zi)%houseSet.length];house(k,x,y);
   if((row+col)%2===0){prop('td_trough',x+42,y+18,.85,7);prop('td_firewood',x-42,y+18,.9,7)}
  }
  // Kırsal görünüm: kasaba kenarında tarla ve çit; ağaçlar bina/NPC arkalarını kapatmayacak dış halkada.
  if(tier===0){
   for(const side of [-1,1]){const fx=cx+side*(A+235),fy=cy+B*.45;
    for(let i=0;i<6;i++)for(let j=0;j<4;j++)roadDeco('wheat',fx+i*34,fy+j*28,1);
    for(let i=0;i<4;i++){const x=fx+i*62;obs.push({x,y:fy-18,k:'w14_f',s:1,box:[x-28,fy-26,x+28,fy-17]});obs.push({x,y:fy+104,k:'w14_f',s:1,box:[x-28,fy+96,x+28,fy+104]})}
    prop('scarecrow',fx+205,fy+45,1,6);prop('td_hay_round',fx-25,fy+118,1,10);
   }
  }else{
   const wall=tier===1?'tb_stone_pier':'tb_stone_pier_tall';
   for(let x=cx-A;x<=cx+A;x+=64){if(Math.abs(x-cx)<125)continue;obs.push({x,y:cy-B,k:wall,s:1,box:[x-28,cy-B-16,x+28,cy-B]});obs.push({x,y:cy+B,k:wall,s:1,box:[x-28,cy+B-16,x+28,cy+B]})}
   for(let y=cy-B;y<=cy+B;y+=48){if(Math.abs(y-cy)<110)continue;obs.push({x:cx-A,y,k:wall,s:1,box:[cx-A-12,y-20,cx-A+12,y+20]});obs.push({x:cx+A,y,k:wall,s:1,box:[cx+A-12,y-20,cx+A+12,y+20]})}
   building(b('tower'),cx-A,cy-B,1.25);building(b('tower'),cx+A,cy-B,1.25);
   // Kule NPC'si ön girişinde, ağaç/duvar arkasında değil.
   set('tower',cx,cy-B+55);
  }
  // Yerleşim kenarındaki ağaç kümeleri yalnızca doğal sınır oluşturur; merkez ve NPC görüş hattı boş kalır.
  const treeKeys=Object.keys(WA.props).filter(k=>/^(tree|pine|oak|birch|spruce|willow)/i.test(k));
  if(treeKeys.length)for(let side of [-1,1])for(let i=0;i<8;i++){const k=treeKeys[(i+zi)%treeKeys.length],x=cx+side*(A+310+(i%2)*34),y=cy-B+60+i*95;roadDeco(k,x,y,1.05)}
  // Köyler: küçük, işlevi anlaşılır kümeler; köy tüccarı önünde gerçek ticarethane.
  const vnpcs=[];
  villages.forEach((v,vi)=>{
   const vx=v.x,vy=v.y,ty=v.ty||0,nm=VILN[(zi*3+vi*7)%VILN.length];v.name=nm;
   const villageHomes=tier===0?['tc_cot_a','tc_cot_b','tc_cot_c','tc_cot_d']:houseSet;
   prop(tier===0?'td_well_roof':'td_well_ring',vx,vy-28,1.2,18);
   for(let i=0;i<6;i++){const side=i<3?-1:1,col=i%3,k=villageHomes[(i+vi+ty)%villageHomes.length];house(k,vx+(col-1)*170,vy+side*145)}
   // Yerel pazar dükkânı, tezgâhlar arka planda değil binanın önünde.
   const localMarket=b('auction')||b('auction_great');building(localMarket,vx+265,vy-45,1.0);
   prop('td_stand',vx-260,vy-50,1.05,12);
   const eid='el'+zi+'_'+vi,iid='in'+zi+'_'+vi,sid='vs'+zi+'_'+vi;
   const elder=[vx-48,vy+60],innPos=[vx+55,vy+60],shopPos=[vx+265,vy+24];
   npcPos[eid]=elder;npcPos[iid]=innPos;npcPos[sid]=shopPos;v.ids=[eid,iid,sid];
   if(ty===0||ty===2){const fx=vx+(ty===0?1:-1)*390,fy=vy+100;for(let i=0;i<5;i++)for(let j=0;j<3;j++)roadDeco('wheat',fx+i*34,fy+j*28,1);prop('scarecrow',fx+170,fy+40,1,6);prop('td_haycover',fx-30,fy+105,1,12);prop('td_woodshed',vx-260,vy+220,1.1,16)}
   else {prop('td_stall'+(vi%4),vx-100,vy+125,1,14);prop('td_stall'+((vi+1)%4),vx+100,vy+125,1,14)}
   vnpcs.push(
    {id:eid,n:ELDN[(zi+vi)%ELDN.length],role:'elder',hi:nm+' köyünün muhtarıyım. Tarlalar, yollar ve çevredeki tehlikeler hakkında benden bilgi alabilirsin.',quests:(Zn.vq&&Zn.vq[vi])||[]},
    {id:iid,n:INNN[(zi+vi)%INNN.length],role:'inn',hi:nm+' köyünün yolcular için dinlenme yerindeyim. Yol haberleri ve sıcak yemek burada bulunur.'},
    {id:sid,n:VSHN[(zi*2+vi)%VSHN.length],role:'shop',hi:'Köyün ticarethanesine hoş geldin. Erzak ve yol ihtiyaçlarını burada bulabilirsin.'}
   );lights.push({x:vx,y:vy-15,r:145});
  });
  vnpcs.push({id:'cv'+zi,n:nm14(600+zi),role:'caravan',quests:['q'+zi+'_car'],hi:'Kervan mallarını güvenle ulaştırmak için yol muhafızlarına ihtiyacım var.'});
  if(Zn.vq&&Zn.vq.length>villages.length&&vnpcs.length){for(let i=villages.length;i<Zn.vq.length;i++)vnpcs[0].quests=vnpcs[0].quests.concat(Zn.vq[i]);for(const id of vnpcs[0].quests)if(QS[id])QS[id].npc=vnpcs[0].id}
  const mapped={},seen={};
  for(const n of Zn.npcs){if(npcPos[n.role]&&!seen[n.role]){mapped[n.id]=npcPos[n.role];seen[n.role]=1}}
  for(const k in npcPos)if(/^(el|in|vs)\d/.test(k))mapped[k]=npcPos[k];
  mapped['cv'+zi]=npcPos.caravan;
  Zn._npcPos=mapped;Zn._vnpcs=vnpcs;camp.name=Zn.name.split(' ')[0]+' '+CITYN[tier];
  lights.push({x:cx,y:cy-10,r:240+tier*60});
  return {x:cx,y:cy+pr-26};
 };
})();