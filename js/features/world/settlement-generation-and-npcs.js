/* ==== Eldoria 7.3 (2/2): isimler, yeni şehir/köy planları, dükkân ayrımı, yemek+içecek, kilit ustası, kervan olayı ==== */

/* ---------- 1) İSİMLER: düzgün fantastik isimler ---------- */
const FN14=['Aldric','Brannoc','Thessaly','Orin','Maelis','Gorrim','Elowen','Corvin','Isolde','Harrek','Seraphel','Tobias','Ysolde','Durgan','Lyra','Fenwick','Rurik','Nimue','Cedric','Aveline','Bjorn','Kaelen','Morwen','Theron','Ilsa','Grimwald','Petra','Edric','Saria','Valen','Hilda','Dorian','Ophelia','Ragnar','Marisol','Alaric','Brienne','Caspian','Freya','Lucan','Mira','Osric','Rowena','Sigurd','Talia','Ulric','Vesna','Wystan','Yorick','Zara','Anselm','Bram','Calla','Desmond','Ebba','Faelan','Gwendolyn','Halvard','Ingrid','Jareth','Keira','Leoric','Magnus','Nessa','Oswin','Perrin','Quilla','Roderick','Sabine','Tristan','Una','Varric','Wren','Xander','Ysabel','Zoltan','Agnar','Belisa','Cormac','Delphine','Eirik','Fiora','Garrick','Helka','Ivor','Jessamy','Korvin','Liesel','Malachi','Nadia','Odo','Pia','Quentin','Rhea','Sven','Tamsin','Ulla','Vidar','Willa','Yannick','Ansgar','Brynja','Caelum','Dagny','Eldric','Gisla','Hakon','Idris','Joran','Kestra'];
const LN14=['Arden','Varos','Bresk','Corrin','Dravek','Eshar','Falk','Halloran','Iversen','Jarnis','Kessar','Lorne','Maddox','Nyrell','Orlan','Pellam','Ravenna','Sollis','Tarrow','Ulmer','Vance','Wexley','Zennor','Belmont','Carrow','Darrow','Elsing','Fennick','Garron','Halden','Ingram','Jorund','Kendrick','Lisle','Morrow','Norring','Prescott','Rennick','Thorne','Valcourt','Wyndham','Ashby','Brannagh','Cailan','Dunmore','Farrel','Greaves','Hollis','Lennart','Mercer','Navarre','Pryor','Rhydian','Sorrel','Tavish','Ulven','Varga','Westley','Zeller','Aubrec','Coriel','Daventry','Esmond','Gautier','Harlan','Ivelle','Lazar','Mallory','Oberon','Quarles','Roswell','Sandor','Tolliver','Vexin'];
const nm14=i=>FN14[i%FN14.length]+' '+LN14[(i*7+3)%LN14.length];
{const REN={Ironwall:'Halloway',Shadowstep:'Varo',Silverbough:'Ithren',Rimeaxe:'Rimmen',Dawnheart:'Delacorte',Emberlord:'Aurex',Nightshade:'Morvayne',Stormwind:'Saelis',Frostborn:'Kaldor',Bloodfang:'Vorn'};
 for(const k in ALLY){const a=ALLY[k];a.n=a.n.replace(/[A-Z][a-z]+$/,w=>REN[w]||w)}
 let k=0;ZONES.forEach((z,i)=>{z.npcs.forEach(n=>{if(n.role==='ally'){if(ALLY[n.ally])n.n=ALLY[n.ally].n}else n.n=nm14(k++)});
  z.npcs.push({id:'gear'+i,n:nm14(k++),role:'gear',hi:'Silah, zırh, takı. Mallarım her gün değişir; bugün kaçırdığını yarın bulamazsın.'},
   {id:'lkm'+i,n:nm14(k++),role:'lockm',hi:'Her kilidin bir dili vardır. Dinlemeyi bilen, açmayı da bilir.'})});
 ELDN.splice(0,ELDN.length,...Array.from({length:12},(_,i)=>nm14(400+i*3)));INNN.splice(0,INNN.length,...Array.from({length:8},(_,i)=>nm14(460+i*5)));VSHN.splice(0,VSHN.length,...Array.from({length:8},(_,i)=>nm14(520+i*7)))}
Object.assign(ROLEN,{shop:'Erzak ve Binek Tüccarı',gear:'Silah ve Zırh Tüccarı',lockm:'Kilit Ustası'});
Object.assign(ROLED,{shop:'İksir, taş, çanta genişletme, binek ve kanat satar; eşya ve malzeme alır.',gear:'Her gün değişen silah, zırh ve takı satar; eşya ve malzeme alır.',lockm:'Kilit Açma dersleri verir, usta maymuncuk satar ve "zorla açma" tekniğini öğretir.'});
NPCLOOK.gear=NPCLOOK.smith;NPCLOOK.lockm=[['c_leather_black','l_pants_black','f_boots_black','h_hood_black'],['c_leather_brown','l_pants_brown','f_boots_brown','h_hood_brown']];

/* ---------- 2) PROSEDÜREL SUR / ÇİT KAPLAMALARI ---------- */
const W14C={};
function w14Pal(th){return /desert|canyon/.test(th)?['#e8d2a0','#c9a66b','#a3824e','#6d5432','#3e2e1a']:/volcano|shadow|void|dragon|cursed/.test(th)?['#8a8290','#6a6372','#4e4856','#34303a','#1c1a20']:/snow|sky|crystal/.test(th)?['#e6ecf2','#bcc6d0','#97a2ae','#66707c','#363c44']:['#d0cbbd','#aaa598','#858175','#5c5951','#2e2c28']}
function w14Gen(th){const P=w14Pal(th),mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');f(g,w,h);return c},px=(g,x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 // yatay sur: üstte mazgallar, önde taş örgü
 W14C.w14_h=mk(64,64,(g)=>{px(g,0,14,64,50,P[4]);px(g,0,16,64,46,P[2]);
  for(let r=0;r<5;r++){const y=18+r*9,o=r%2?8:0;for(let x=-16+o;x<64;x+=16){px(g,x+1,y,14,7,r%2?P[1]:P[2]);px(g,x+1,y,14,1,P[0]);px(g,x+1,y+6,14,1,P[3])}}
  px(g,0,58,64,6,P[3]);px(g,0,62,64,2,P[4]);px(g,0,14,64,4,P[0]);px(g,0,18,64,1,P[3]);
  for(let x=0;x<64;x+=16){px(g,x+1,2,10,12,P[4]);px(g,x+2,3,8,11,P[1]);px(g,x+2,3,8,2,P[0]);px(g,x+9,5,1,9,P[3])}});
 // dikey sur (yandan görünen üst yüz)
 W14C.w14_v=mk(32,48,(g)=>{px(g,2,0,28,48,P[4]);px(g,4,0,24,48,P[2]);for(let y=0;y<48;y+=12){px(g,5,y+1,10,10,P[1]);px(g,17,y+7,10,10,P[1]);px(g,5,y+1,10,1,P[0]);px(g,17,y+7,10,1,P[0])}px(g,4,0,3,48,P[0]);px(g,25,0,3,48,P[3]);
  for(let y=4;y<48;y+=16){px(g,0,y,6,9,P[4]);px(g,1,y+1,4,7,P[1]);px(g,26,y,6,9,P[4]);px(g,27,y+1,4,7,P[2])}});
 // kule
 W14C.w14_t=mk(56,104,(g)=>{px(g,4,20,48,84,P[4]);px(g,6,22,44,80,P[2]);for(let r=0;r<8;r++){const y=26+r*9,o=r%2?7:0;for(let x=-7+o;x<50;x+=14)px(g,Math.max(6,x+7),y,Math.min(12,50-(x+7)),7,r%2?P[1]:P[2])}
  px(g,0,10,56,12,P[4]);px(g,2,12,52,8,P[1]);px(g,2,12,52,2,P[0]);for(let x=0;x<56;x+=12){px(g,x+1,0,9,12,P[4]);px(g,x+2,1,7,10,P[1]);px(g,x+2,1,7,2,P[0])}
  px(g,22,50,12,18,P[4]);px(g,24,52,8,14,'#1a1410');px(g,24,52,8,3,'#f0b45a');px(g,6,96,44,6,P[3])});
 // çit (tarla)
 W14C.w14_f=mk(64,30,(g)=>{const B=['#c79a5e','#9a7040','#6e4e2a','#3a2814'];px(g,0,9,64,4,B[3]);px(g,0,10,64,2,B[0]);px(g,0,19,64,4,B[3]);px(g,0,20,64,2,B[1]);for(const x of [4,36]){px(g,x,2,7,28,B[3]);px(g,x+1,3,5,26,B[1]);px(g,x+1,3,2,26,B[0])}});
 W14C.w14_fv=mk(14,34,(g)=>{const B=['#c79a5e','#9a7040','#6e4e2a','#3a2814'];px(g,5,0,4,34,B[3]);px(g,6,0,2,34,B[1]);px(g,3,24,8,10,B[3]);px(g,4,25,6,8,B[0])});
 W14C._th=th}
for(const [k,w,h] of [['w14_h',64,64],['w14_v',32,48],['w14_t',56,104],['w14_f',64,30],['w14_fv',14,34]])WA.props[k]=[0,0,w,h,1,null,'@'];
{const _dp=drawProp;drawProp=function(c,key,x,y,s,alpha){const r=WA.props[key];if(!r||r[6]!=='@')return _dp.apply(this,arguments);const th=(G.Z&&G.Z.theme)||'meadow';if(W14C._th!==th)w14Gen(th);const im=W14C[key];if(!im)return;s=s||1;const w=r[2]*s,h=r[3]*s;
 if(alpha!=null){c.save();c.globalAlpha*=alpha}c.drawImage(im,Math.round(x-w/2),Math.round(y-h),w,h);if(alpha!=null)c.restore()}}

/* ---------- 3) ŞEHİR ve KÖY PLANLARI ---------- */
function townPlan(c){const t=c.tier||0,r=c.r,A=r+60,B=Math.round((r+60)*.74),pr=170+t*30,cx=c.x,cy=c.y,ST=[];
 const H=(y,x0,x1,w)=>ST.push([x0,y-w/2,x1,y+w/2]),V=(x,y0,y1,w)=>ST.push([x-w/2,y0,x+w/2,y1]);
 H(cy,cx-A-160,cx+A+160,72);V(cx,t>=2?cy-B+250:cy-B*.7,cy+B+160,72);
 if(t>=1){H(cy-Math.round(B*.55),cx-A+50,cx+A-50,56);H(cy+Math.round(B*.55),cx-A+50,cx+A-50,56)}
 if(t>=2){V(cx-Math.round(A*.55),cy-B+60,cy+B-50,56);V(cx+Math.round(A*.55),cy-B+60,cy+B-50,56)}
 return {A,B,pr,ST,t}}
function vilPlan(v){const ST=[],C=[],x=v.x,y=v.y,ty=v.ty||0;
 if(ty===0)ST.push([x-430,y-30,x+430,y+30]);else if(ty===1)C.push([x,y,150]);else{C.push([x,y,100]);ST.push([x-28,y,x+28,y+300])}
 return {ST,C}}
function townGround(x,y,camp,vils){const P=camp._p||(camp._p=townPlan(camp));
 if(Math.hypot(x-camp.x,y-camp.y)<P.pr)return true;for(const q of P.ST)if(x>q[0]&&x<q[2]&&y>q[1]&&y<q[3])return true;
 for(const v of vils){if(Math.abs(x-v.x)>600||Math.abs(y-v.y)>500)continue;const V=v._p||(v._p=vilPlan(v));for(const q of V.ST)if(x>q[0]&&x<q[2]&&y>q[1]&&y<q[3])return true;for(const q of V.C)if(Math.hypot(x-q[0],y-q[1])<q[2])return true}
 return false}

buildTowns=function(o){const {camp,villages,obs,lights,gdeco,T,R,zi,Zn,segD}=o,tier=camp.tier||0,cx=camp.x,cy=camp.y,r=camp.r;
 const P0=camp._p||(camp._p=townPlan(camp)),{A,B,pr,ST}=P0;const rects=[],npcPos={},bd0=T.bld||'timber';
 for(let i=gdeco.length-1;i>=0;i--){const q=gdeco[i];if(!/tree|pine|bush|oak|cn_|palm|birch|willow|spruce/.test(q[0]))continue;if(((q[1]-cx)/(A+110))**2+((q[2]-cy)/(B+110))**2<1||villages.some(v=>Math.hypot(q[1]-v.x,(q[2]-v.y)*1.2)<520))gdeco.splice(i,1)}
 for(let i=obs.length-1;i>=0;i--){const q=obs[i];if(q.way||q.k==='runegate')continue;if(((q.x-cx)/(A+110))**2+((q.y-cy)/(B+110))**2<1||villages.some(v=>Math.hypot(q.x-v.x,(q.y-v.y)*1.2)<520))obs.splice(i,1)}
 const b=n=>WA.props['tb_'+bd0+'_'+n]?'tb_'+bd0+'_'+n:WA.props['tb_timber_'+n]?'tb_timber_'+n:'tb_stone_'+n;
 const pw=(k,s)=>{const q=WA.props[k];return q?[q[2]*(s||1),q[3]*(s||1)]:[32,32]};
 let STL=ST;const onSt=(x0,y0,x1,y1,m)=>STL.some(q=>x0<q[2]+m&&x1>q[0]-m&&y0<q[3]+m&&y1>q[1]-m);
 const free=(x0,y0,x1,y1,m)=>!rects.some(q=>x0<q[2]+m&&x1>q[0]-m&&y0<q[3]+m&&y1>q[1]-m);
 const roadOk=(x,y,w)=>!segD||segD(x,y-10)>w*.32+24;
 const bld=(k,x,y,s,m)=>{if(!WA.props[k])return false;const [w,h]=pw(k,s);const R0=[x-w/2,y-h,x+w/2,y];if(m!=null&&(!free(...R0,m)||onSt(x-w/2,y-h*.55,x+w/2,y,8)||!roadOk(x,y,w)))return false;rects.push(R0);obs.push({x,y,k,s,box:[x-w/2+6,y-Math.min(h*.45,110),x+w/2-6,y-2]});return true};
 const tryB=(k,x,y,s,m)=>{for(const [dx,dy] of [[0,0],[50,0],[-50,0],[0,-40],[90,20],[-90,20]])if(bld(k,x+dx,y+dy,s,m))return true;return false};
 const prop=(k,x,y,s,rr,m)=>{if(!WA.props[k])return false;const [w,h]=pw(k,s);const R0=[x-w/2,y-Math.min(h,40),x+w/2,y];if(m!=null&&(!free(...R0,m)||onSt(...R0,2)||!roadOk(x,y,w*.6)))return false;rects.push(R0);obs.push({x,y,k,s,r:rr==null?Math.max(8,w*.3):rr});return true};
 const deco=(k,x,y,s)=>{if(WA.props[k])gdeco.push([k,x,y,s||1])};
 const wall=(k,x,y,s,box)=>{obs.push({x,y,k,s:s||1,box})};
 // ---- MEYDAN ----
 const way={x:cx,y:cy+pr-26};obs.push({x:way.x,y:way.y,k:'runegate',r:24,way:1,s:1});lights.push({x:way.x,y:way.y-40,r:170});
 if(tier===0){prop('td_well_roof',cx,cy-40,1.3,22);for(const dx of [-110,110])prop('td_bench',cx+dx,cy+10,1.2,10)}
 else if(tier===1){prop(b('fountain'),cx,cy-30,1.25,40);for(const a of [0,1,2,3]){const x=cx+Math.cos(a*1.571+.785)*(pr-34),y=cy+Math.sin(a*1.571+.785)*(pr-40);if(prop('td_lamp',x,y,1.4,5))lights.push({x,y:y-60,r:120})}}
 else{prop('td_monument',cx,cy-40,1.7,46);prop(b('fountain'),cx-pr+70,cy+20,1.05,36);prop(b('fountain'),cx+pr-70,cy+20,1.05,36);prop('td_st_knight',cx-70,cy-50,1.5,10);prop('td_st_angel',cx+70,cy-50,1.5,10);
  for(let i=0;i<8;i++){const a=i/8*6.283+.39,x=cx+Math.cos(a)*(pr-24),y=cy+Math.sin(a)*(pr-30);if(Math.abs(Math.cos(a))<.3&&Math.sin(a)>0)continue;if(prop('td_lamp',x,y,1.4,5))lights.push({x,y:y-60,r:120})}}
 rects.push([cx-pr,cy-pr,cx+pr,cy+pr]);
 // görev ve ödül panoları meydanın kuzeyinde
 prop(b('board'),cx+70,cy-pr+30,1.7,12);npcPos.quest=[cx+34,cy-pr+58];
 prop(b('board'),cx-70,cy-pr+30,1.7,12);npcPos.bounty=[cx-106,cy-pr+58];
 npcPos.rift=[cx+96,cy+pr-46];npcPos.side=[cx-pr+46,cy+52];
 // ---- DÖRT KÖŞE: han (erzak), demirhane, tapınak, pazar ----
 const qx=pr+170+tier*30,S=tier===2?1.35:1.45;
 {const k=tier?b('inn_great'):b('inn_great');bld(k,cx-qx,cy-48,tier?1.25:1.2);npcPos.shop=[cx-qx+20,cy-14];prop('barrel',cx-qx+120,cy-56,1.2,10);prop('crate',cx-qx+146,cy-50,1.2,10)}
 {bld(b('smithy_great'),cx+qx,cy-48,1.3);npcPos.smith=[cx+qx-30,cy-14];prop('td_anvil',cx+qx+100,cy-56,1.4,10);prop('td_rack',cx+qx-110,cy-52,1.2,10)}
 {const k=tier===2?b('chapel_great'):b('chapel_hill'),[w,h]=pw(k,1.25);bld(k,cx-qx,cy+62+h,1.25);npcPos.lore=[cx-qx-w/2-34,cy+86]}
 {const sx=cx+qx-60;for(let i=0;i<2+tier*2;i++){const x=sx-60+(i%3)*96,y=cy+190+Math.floor(i/3)*170;prop('td_stall'+(i%4),x,y,1.15,24)}
  npcPos.gear=[sx-80,cy+64];npcPos.craft=[sx+90,cy+64];npcPos.lockm=[sx+200,cy+64];prop('td_table',sx+150,cy+108,1.2,14);prop('td_firewood',sx+260,cy+104,1.1,12)}
 // ---- KRALLIK SARAYI / ŞEHİR SALONU ----
 if(tier===2){bld(b('hall_great'),cx,cy-B+245,1.5);for(const dx of [-200,200]){prop('td_ban_r',cx+dx,cy-B+230,1.6,6);prop('td_st_knight',cx+dx*.6,cy-B+270,1.5,10)}}
 else if(tier===1)bld(b('hall'),cx,cy-Math.round(B*.55)-34,1.6,null);
 // ---- MAHALLELER: sokaklara dizili evler ----
 const HS=tier===0?['tc_cot_a','tc_cot_b','tc_cot_c','tc_cot_d','tc_long_e',b('house_cottage'),b('house_croft'),b('house_lane')]:tier===1?[b('house_row'),b('house_tall'),b('house_gable'),b('house_wide'),b('house_lane'),b('house_narrow'),b('house_cottage')]:[b('house_manor'),b('house_tall'),b('house_wide'),b('house_row'),b('house_gable'),b('house_narrow')];
 const HSs=k=>/^tc_/.test(k)?.95:tier===2?1.3:1.35;
 if(tier===0){for(let gy=cy-B+110;gy<cy+B+60;gy+=190)for(let gx=cx-A+40;gx<cx+A+40;gx+=165){if(((gx-cx)/(A+40))**2+((gy-cy)/(B+40))**2>1.1||R()<.1)continue;const k=HS[Math.floor(R()*HS.length)];tryB(k,gx+(R()-.5)*40,gy+(R()-.5)*30,HSs(k),20)}}
 else{const hs=ST.filter(q=>q[2]-q[0]>q[3]-q[1]).map(q=>q[1]).concat([cy+B-24]).sort((a,b)=>a-b);
  for(const yb of hs){for(let row=0;row<2;row++){const y=yb-10-row*180;if(y<cy-B+90)continue;for(let x=cx-A+80;x<cx+A-60;x+=(tier===2?175:150)){if(R()<.08)continue;const k=HS[Math.floor(R()*HS.length)];bld(k,x+(R()-.5)*10,y,HSs(k),16)}}}}
 // bahçeler ve sokak süsleri
 for(let i=0;i<40;i++){const x=cx+(R()-.5)*A*1.8,y=cy+(R()-.5)*B*1.8;if(Math.hypot(x-cx,y-cy)<pr+40)continue;const k=['barrel','crate','td_barrel_s','td_hay_heap','td_cart_s1','td_trough','td_bench'][Math.floor(R()*7)];prop(k,x,y,1.15,10,10)}
 for(const q of ST){const hz=q[2]-q[0]>q[3]-q[1];const L=hz?q[2]-q[0]:q[3]-q[1];for(let d=140;d<L-60;d+=tier===0?520:300){const x=hz?q[0]+d:q[2]+16,y=hz?q[1]-6:q[1]+d;if(Math.hypot(x-cx,y-cy)<pr+60)continue;if(prop('td_lamp',x,y,1.35,5,4))lights.push({x,y:y-60,r:110})}}
 // ---- SURLAR (kasabada yok, şehir ve krallıkta dikdörtgen sur, yol geçen yerde kapı) ----
 if(tier>=1){const gapH=(x,y)=>(segD&&segD(x,y)<75)||Math.abs(x-cx)<70&&y>cy,gapV=(x,y)=>(segD&&segD(x,y)<75)||Math.abs(y-cy)<70;
  for(const y of [cy-B,cy+B])for(let x=cx-A+40;x<=cx+A-40;x+=62){if(gapH(x,y)){if(!gapH(x-62,y))wall('w14_t',x-20,y+4,1,[x-46,y-30,x+6,y+4]);continue}if(gapH(x+62,y)&&!gapH(x,y))wall('w14_t',x+30,y+4,1,[x+4,y-30,x+56,y+4]);else wall('w14_h',x,y,1,[x-32,y-22,x+32,y])}
  for(const x of [cx-A,cx+A])for(let y=cy-B+40;y<=cy+B-30;y+=46){if(gapV(x,y)){if(!gapV(x,y-46))wall('w14_t',x,y-6,1,[x-26,y-36,x+26,y-6]);continue}if(gapV(x,y+46)){wall('w14_t',x,y+40,1,[x-26,y+10,x+26,y+40]);continue}wall('w14_v',x,y+24,1,[x-14,y-22,x+14,y+24])}
  for(const [x,y] of [[cx-A,cy-B],[cx+A,cy-B],[cx-A,cy+B],[cx+A,cy+B]])wall('w14_t',x,y+8,1.2,[x-30,y-30,x+30,y+8]);
  rects.push([cx-A-60,cy-B-40,cx+A+60,cy-B+30],[cx-A-60,cy+B-60,cx+A+60,cy+B+20])}
 else{for(const [x,y,k] of [[cx-A-80,cy-60,'td_ban_y'],[cx-A-80,cy+60,'td_ban_y'],[cx+A+80,cy-60,'td_ban_g'],[cx+A+80,cy+60,'td_ban_g']])prop(k,x,y,1.4,6)}
 npcPos.caravan=[cx+A+(tier?130:150),cy+110];prop('td_wagon',cx+A+(tier?230:250),cy+150,1.2,30);
 lights.push({x:cx,y:cy-10,r:300+tier*60});
 // ---- KÖYLER: her biri farklı plan ----
 const vnpcs=[];STL=[];
 villages.forEach((v,vi)=>{const nm=VILN[(zi*3+vi*7)%VILN.length];v.name=nm;const vx=v.x,vy=v.y,ty=v.ty||0,V=v._p||(v._p=vilPlan(v));STL=V.ST.slice();
  const HV=tier===0?['tc_cot_a','tc_cot_b','tc_cot_c','tc_cot_d']:tier===1?['tc_cot_a','tc_cot_d','tb_timber_house_cottage','tb_timber_house_croft','tb_timber_house_gable','tc_cot_b']:['tb_stone_house_cottage','tb_stone_house_lane','tb_stone_house_gable','tb_stone_house_croft','tc_cot_c'],hs=k=>/^tc_/.test(k)?.92:1.4;
  const field=(fx,fy,nw,nh)=>{for(let i=0;i<nw;i++)for(let j=0;j<nh;j++)deco('wheat',fx+i*44,fy+j*32,1);const x0=fx-30,x1=fx+nw*44-10,y0=fy-30,y1=fy+nh*32;
   for(let x=x0+32;x<x1;x+=62){wall('w14_f',x,y0,1,[x-32,y0-8,x+32,y0]);wall('w14_f',x,y1,1,[x-32,y1-8,x+32,y1])}for(let y=y0+30;y<y1-8;y+=30){wall('w14_fv',x0,y,1,[x0-5,y-8,x0+5,y]);wall('w14_fv',x1,y,1,[x1-5,y-8,x1+5,y])}
   rects.push([x0-10,y0-40,x1+10,y1+10]);prop('scarecrow',fx+nw*22,fy+nh*16,1,6,null)};
  let el,inn,vs;
  if(ty===0){// yol köyü: uzun bir sokak boyunca iki sıra ev
   prop('td_well_roof',vx,vy-44,1.2,22);let n=0;for(const side of [0,1])for(let x=vx-360;x<=vx+360;x+=150){if(Math.abs(x-vx)<80)continue;const k=HV[(n++)%HV.length];tryB(k,x+(R()-.5)*16,side?vy+40+pw(k,hs(k))[1]:vy-40,hs(k),14)}
   el=[vx-40,vy+6];inn=[vx+230,vy+4];vs=[vx-240,vy+6];prop('td_stall'+(vi%4),vx-240,vy-48,1.1,22,null);bld('tc_long_e',vx+300,vy-40,.9,null);
   field(vx+470,vy-120,5,4);prop('td_hay_round',vx-470,vy+80,1,16,6);prop('td_woodshed',vx-480,vy-60,1.2,24,6)}
  else if(ty===1){// meydan köyü: yeşil meydan, etrafında halka
   prop('td_well_ring',vx,vy-10,1.3,22);for(const dx of [-70,70])prop('td_bench',vx+dx,vy+70,1.1,10);for(let i=0;i<9;i++){const a=i/9*6.283-1.57,x=vx+Math.cos(a)*300,y=vy+Math.sin(a)*230+60;const k=HV[i%HV.length];tryB(k,x,y,hs(k),12)}
   el=[vx-90,vy+40];inn=[vx+96,vy+40];vs=[vx,vy-100];prop('td_stall'+(vi%4),vx+40,vy-130,1.05,20,null);field(vx-200,vy+330,9,3);prop('td_trough',vx+190,vy+140,1.1,14,6)}
  else{// çiftlik mezrası: uzun evler, ambarlar, geniş tarlalar
   prop('td_well_ring',vx-30,vy-20,1.2,22);tryB('tc_long_f',vx-220,vy-40,1,10);tryB('tc_long_e',vx+210,vy-50,1,10);for(const [dx,dy] of [[-60,-170],[140,-200],[-330,-150],[330,-120],[-20,330]]){const k=HV[Math.floor(R()*HV.length)];tryB(k,vx+dx,vy+dy,hs(k),10)}
   prop('td_haycover',vx+330,vy+60,1.3,26,6);prop('td_woodshed',vx-340,vy+70,1.3,26,6);prop('td_hay_bales',vx+150,vy+120,1.1,20,6);prop('td_cart_open',vx-150,vy+130,1.1,20,6);
   el=[vx+70,vy+20];inn=[vx-120,vy+14];vs=[vx+70,vy+170];field(vx-480,vy+200,8,4);field(vx+140,vy+240,7,4)}
  if(tier>=1)for(let i=0;i<4;i++){const a=i*1.57+.6,x=vx+Math.cos(a)*170,y=vy+Math.sin(a)*120;if(prop('td_lamp',x,y,1.3,5,6))lights.push({x,y:y-55,r:110})}
  lights.push({x:vx,y:vy-10,r:240});
  const eid='el'+zi+'_'+vi;v.ids=[eid,'in'+zi+'_'+vi,'vs'+zi+'_'+vi];npcPos[eid]=el;npcPos['in'+zi+'_'+vi]=inn;npcPos['vs'+zi+'_'+vi]=vs;
  vnpcs.push({id:eid,n:ELDN[(zi+vi)%ELDN.length],role:'elder',hi:nm+' köyüne hoş geldin. Burada herkes birbirini tanır; dertlerimizi de.',quests:(Zn.vq&&Zn.vq[vi])||[]},
   {id:'in'+zi+'_'+vi,n:INNN[(zi+vi)%INNN.length],role:'inn',hi:'Sıcak bir yatak ve sıcak bir çorba. Yorgun görünüyorsun, gezgin.'},
   {id:'vs'+zi+'_'+vi,n:VSHN[(zi*2+vi)%VSHN.length],role:'shop',hi:'Şehre gitmene gerek yok, ne lazımsa bende var.'})});
 vnpcs.push({id:'cv'+zi,n:nm14(600+zi),role:'caravan',quests:['q'+zi+'_car'],hi:'Yollar tehlikeli, mallar değerli. Kervanım yola çıktığında yanında sağlam bir kılıç olsun isterim.'});npcPos['cv'+zi]=npcPos.caravan;
 if(Zn.vq&&Zn.vq.length>villages.length&&vnpcs.length){for(let i=villages.length;i<Zn.vq.length;i++)vnpcs[0].quests=vnpcs[0].quests.concat(Zn.vq[i]);for(const id of vnpcs[0].quests)QS[id].npc=vnpcs[0].id}
 const P={},seen={};for(const n of Zn.npcs){if(npcPos[n.role]&&!seen[n.role]){P[n.id]=npcPos[n.role];seen[n.role]=1}}for(const k in npcPos)if(/^(el|in|vs|cv)\d/.test(k))P[k]=npcPos[k];
 Zn._npcPos=P;Zn._vnpcs=vnpcs;camp.name=Zn.name.split(' ')[0]+' '+CITYN[tier];
 return way};

/* ---------- 4) ONAY PENCERESİ (yanlışlıkla satın almayı önler) ---------- */
function askConfirm(html,yes){let d=$('cf14');if(!d){d=document.createElement('div');d.id='cf14';$('ui').appendChild(d)}
 d.innerHTML='<div class="cfbox"><div class="cft">Emin misin?</div><div class="cfm">'+html+'</div><div class="cfb"><button class="btn ghost" data-cf="0">Vazgeç</button><button class="btn gold" data-cf="1">Onayla</button></div></div>';d.classList.add('open');
 d.onclick=e=>{const b=e.target.closest('[data-cf]');if(!b&&e.target!==d)return;e.stopPropagation();d.classList.remove('open');if(b&&b.dataset.cf==='1')yes()};blip(400)}
confirmTwice=function(){return true};
{const CF={buy:v=>{const it=G.shop&&G.shop[+v];return it&&('<b style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</b> · '+fmtN(it.price)+' altın')},
  btok:v=>{const it=BOUNTYSHOP.find(x=>x[0]===v);return it&&('<b>'+it[1]+'</b> · '+it[2]+' Şeref Nişanı')},
  mountbuy:v=>{const m=MOUNTS.find(x=>x[0]===v);return m&&('<b>'+m[1]+'</b> · '+fmtN(m[3])+' altın')},
  buywing:v=>'<b>'+esc(trName(v))+'</b> · '+fmtN(WINGP(v))+' altın',bagup:()=>'<b>Çanta Genişletme</b> · '+fmtN(bagUpPrice(G.p))+' altın',
  buy14:v=>{const it=SHOP14.find(x=>x[0]===v);return it&&('<b>'+it[1]+'</b> · '+fmtN(sh14Price(it))+' altın')},lkbuy:v=>{const it=LKM.find(x=>x[0]===v);return it&&('<b>'+it[1]+'</b> · '+fmtN(lkPrice(it))+' altın')}};
 const _a=act;act=function(a){const s=String(a),i=s.indexOf(':'),k=i<0?s:s.slice(0,i),v=i<0?'':s.slice(i+1);
  if(CF[k]&&!G._cfOK){const m=CF[k](v.split(':')[0]);if(m){askConfirm(m,()=>{G._cfOK=1;try{act(a)}finally{G._cfOK=0}});return}}
  return _a.apply(this,arguments)}}

/* ---------- 5) İKİ TÜCCAR: erzak/binek (sabit mal) + silah/zırh (dönen mal) ---------- */
const SHOP14=[['stone','Güçlendirme Taşı',lv=>60+lv*14,'mat_orb','Eşya basmada kullanılır.'],['dust','Şans Tozu',lv=>150+lv*30,'mat_silk','Basma başarı şansı +%10.'],['charm','Koruma Tılsımı',lv=>600+lv*120,'n_cross_gold_red','+7 üstü basmada eşyanın düşmesini engeller.'],
 ['pwis','Bilgelik İksiri',lv=>80+lv*20,'tome','10 dk +%15 tecrübe (iksir yuvası).'],['pluck','Talih İksiri',lv=>80+lv*20,'ring_gold','10 dk +%25 altın (iksir yuvası).'],['pstr','Güç İksiri',lv=>110+lv*24,'orb_red','10 dk +%10 saldırı (iksir yuvası).'],['pskin','Taşderi İksiri',lv=>110+lv*24,'s_roundsilver','10 dk +%12 savunma (iksir yuvası).']];
const sh14Price=it=>Math.round(it[2](G.Z.lv[0]));
const SHMAT={stone:'Güçlendirme Taşı',dust:'Şans Tozu',charm:'Koruma Tılsımı'},SHPOT={pwis:['xp',.15,'Bilgelik İksiri'],pluck:['gold',.25,'Talih İksiri'],pstr:['atk',.1,'Güç İksiri'],pskin:['def',.12,'Taşderi İksiri']};
const isTail=k=>/tail/i.test(k)||((LPCDL[k]||{}).t==='tail');
function wingRows(kind){const p=G.p;const L=dlOf(['wings','tail']).filter(k=>kind==='tail'?isTail(k):!isTail(k));if(!L.length)return '<p class="mt">Şu an satılık bir şey yok.</p>';
 return '<div class="shoplist wingshop">'+L.map(k=>{const own=(p.wunl||{})[k],pr=WINGP(k);return '<div class="shoprow"><canvas class="wingprev" data-k="'+k+'" width="72" height="72"></canvas><div class="sn"><b style="color:'+(kind==='tail'?'#e8c070':'#c9a0ff')+'">'+esc(trName(k))+'</b><small class="mt">'+(kind==='tail'?'Kuyruk':'Kanat')+' · yalnızca görünüm</small></div>'+(own?'<span class="mt">Sahipsin</span>':'<button class="btn sm" data-act="buywing:'+k+'"'+(p.gold<pr?' disabled':'')+'>'+fmtN(pr)+' altın</button>')+'</div>'}).join('')+'</div>'}
{const _base=shopHTML;shopHTML=function(){const n=G.openNpc||{},gear=n.role==='gear',vil=/^vs\d/.test(n.id||''),p=G.p;
 const T=gear?{al:'⚔ Ekipman',sat:'Eşya Sat',mal:'Malzeme Sat'}:vil?{al:'⚗ Erzak',sat:'Eşya Sat',mal:'Malzeme Sat'}:{al:'⚗ Erzak',bin:'🐎 Binekler',kanat:'Kanatlar',kuyruk:'Kuyruklar',sat:'Eşya Sat',mal:'Malzeme Sat'};
 if(typeof HAS_DL!=='undefined'&&!HAS_DL){delete T.kanat;delete T.kuyruk}
 let tab=G.shopTab||'al';if(!T[tab])tab=G.shopTab='al';
 let h='<div class="tabs">'+Object.keys(T).map(t=>'<button class="tab'+(tab===t?' on':'')+'" data-act="shoptab:'+t+'">'+T[t]+'</button>').join('')+'</div>';
 if(tab==='sat'||tab==='mal'||tab==='bin'){let r=_base.apply(this,arguments);r=r.slice(r.indexOf('</div>')+6);if(tab==='mal')r=r.replace('<button class="chipb" data-act="mselq:all">','<button class="chipb junk" data-act="mselq:junk" data-tx="Hiçbir tarifte, pişirmede ya da görevde kullanılmayan malzemeler">Gereksizler</button><button class="chipb" data-act="mselq:all">');return h+r}
 if(tab==='kanat'||tab==='kuyruk'){setTimeout(paintWings,30);return h+wingRows(tab==='kuyruk'?'tail':'wings')}
 if(gear){h+='<p class="mt">Raflar her gün yenilenir.</p><div class="shoplist">';
  if(!G.shop||!G.shop.length)h+='<p class="mt">Raflar boş.</p>';
  G.shop.forEach((it,i)=>{const d=typeof upDelta==='function'?upDelta(it):null;h+='<div class="shoprow">'+itemCell(it,'x')+'<div class="sn"><b style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</b><small class="mt">'+RAR[it.rar].n+' · Sv '+it.req+' · '+SLOTN[it.slot]+(canUse(it,p)?'':' · <span class="dn">başka sınıf</span>')+(d!=null&&canUse(it,p)?' · <span class="'+(d>0?'ok':'dn')+'">'+(d>0?'▲ daha iyi':'▼ daha zayıf')+'</span>':'')+'</small></div><button class="btn sm" data-act="buy:'+i+'"'+(p.gold<it.price?' disabled':'')+'>'+fmtN(it.price)+'</button></div>'});
  const rr=(12+G.Z.lv[0]*5)*6;return h+'</div><div class="shopfoot"><button class="btn sm ghost" data-act="reroll"'+(p.gold<rr?' disabled':'')+'>Rafları yenile ('+fmtN(rr)+')</button></div>'}
 // erzak
 h+='<h5>İksirler</h5><div class="shoplist">';['hp','mp','cure','rev','elixir'].forEach(k=>{const pr=potPrice(k);h+='<div class="shoprow">'+icoHTML(POTICON[k],32)+'<div class="sn"><b>'+POTN[k]+'</b><small class="mt">Sende: '+p.pot[k]+'</small></div><button class="btn sm" data-act="buyp:'+k+':'+pr+'"'+(p.gold<pr?' disabled':'')+'>'+fmtN(pr)+'</button></div>'});
 for(const it of SHOP14.filter(x=>SHPOT[x[0]])){const pr=sh14Price(it);h+='<div class="shoprow">'+icoHTML(it[3],30)+'<div class="sn"><b>'+it[1]+'</b><small class="mt">'+it[4]+'</small></div><button class="btn sm" data-act="buy14:'+it[0]+'"'+(p.gold<pr?' disabled':'')+'>'+fmtN(pr)+'</button></div>'}
 h+='</div>';if(!vil){h+='<h5>Demirci Malzemeleri</h5><div class="shoplist">';for(const it of SHOP14.filter(x=>SHMAT[x[0]])){const pr=sh14Price(it);h+='<div class="shoprow">'+icoHTML(it[3],28)+'<div class="sn"><b>'+it[1]+'</b><small class="mt">'+it[4]+' Sende ×'+(p.mats[SHMAT[it[0]]]||0)+'</small></div><button class="btn sm" data-act="buy14:'+it[0]+'"'+(p.gold<pr?' disabled':'')+'>'+fmtN(pr)+'</button></div>'}h+='</div>';
  const m=bagMax(p),pr=bagUpPrice(p);h+='<h5>Çanta</h5><div class="bagup"><div class="bgi">🎒</div><div class="sn"><b>Çanta Genişletme</b><small class="mt">Kapasite '+m+' → '+Math.min(BAGMAXC,m+5)+' yuva · en fazla '+BAGMAXC+'</small></div>'+(m>=BAGMAXC?'<span class="ok">En büyük çanta</span>':'<button class="btn sm gold" data-act="bagup"'+(p.gold<pr?' disabled':'')+'>'+fmtN(pr)+' altın</button>')+'</div>'}
 return h}}
{const _a=act;act=function(a){const s=String(a);if(s.startsWith('buy14:')){const p=G.p,k=s.slice(6),it=SHOP14.find(x=>x[0]===k);if(!it)return;const pr=sh14Price(it);if(p.gold<pr){toast('Yeterli altının yok');return}p.gold-=pr;
  if(SHMAT[k])addMat(SHMAT[k],1);else{const P=SHPOT[k];mapBuff(P[0],P[1],600,P[2])}sfx('gold',.5);refreshUI();saveGame();return}
 if(s==='mselq:junk'){const p=G.p,M=G.matSel=G.matSel||new Set();const forge=JSON.stringify([NODEK.ore.mats,NODEK.wood.mats]),qs=JSON.stringify(Object.keys(p.q||{}).map(id=>QS[id]));
  Object.keys(p.mats).forEach(m=>{if(!(p.mats[m]>0)||/Güçlendirme|Tılsım|Şans|Yıldız Kristali|Şeref Nişanı|Maymuncuk/.test(m)||(typeof gemParse==='function'&&gemParse(m)))return;if(fishPrice(m)>0||forge.includes('"'+m+'"')||qs.includes(m))return;if(matUses(m).length)return;M.add(m)});blip(500);refreshUI();return}
 return _a.apply(this,arguments)}}
genShop=function(){const Zn=G.Z,p=G.p,lv=cl(p.lvl,Zn.lv[0],Zn.lv[1]+3);G.shop=[];const sl=['weapon','offhand','helm','chest','legs','boots','gloves','ring','amulet','weapon','chest','ring'];
 for(let i=0;i<12;i++){const r=Math.random(),it=genItem(lv+ri(-1,1),r<.35?0:r<.8?1:r<.97?2:3,sl[i],p.cls);it.price=Math.round(it.value*(it.rar>=3?9:6));G.shop.push(it)}};
// günlük yenilenen raflar
setInterval(()=>{try{const p=G.p;if(!p||!G.Z)return;const d=Math.floor(Date.now()/864e5);if(p.shopDay!==d){p.shopDay=d;genShop()}}catch(e){}},5000);
{const _rn=renderNpc;renderNpc=function(){const n=G.openNpc;if(n&&n.role==='gear'){const B=$('npcBody');_rn.apply(this,arguments);B.innerHTML='<p class="say">“'+n.hi+'”</p>'+shopHTML();return}
 if(n&&n.role==='lockm'){_rn.apply(this,arguments);$('npcBody').innerHTML='<p class="say">“'+n.hi+'”</p>'+lockmHTML();return}return _rn.apply(this,arguments)}}
// demirciden "Malzeme Al" kaldırıldı (taşlar tüccarda)
{const _sm=smithHTML;smithHTML=function(){if(G.smithTab==='mal')G.smithTab='bas';return _sm.apply(this,arguments).replace(/<button class="tab[^"]*" data-act="smithtab:mal">[^<]*<\/button>/,'')}}

/* ---------- 6) ÖDÜL PANOSU: daha çok sözleşme ve takas ---------- */
{const _gb=genBounties;genBounties=function(){_gb.apply(this,arguments);try{const p=G.p,Z=G.Z,ms=Z.mons,L=p.bounty.list;const mk=(kind,o)=>Object.assign({id:'b'+Math.random().toString(36).slice(2,7),kind,prog:0},o);
 const a=pick(ms),c=pick(ms);L.push(mk('kill',{en:[a],n:ri(30,40),tok:5,t:'Büyük Av: '+EN[a].n}));L.push(mk('kill',{en:ms.slice(),n:ri(45,60),tok:7,t:'Bölge Temizliği: her türden yaratık'}));
 const cm=ms.filter(x=>EN[x].mat);if(cm.length){const d=pick(cm);L.push(mk('col',{mat:EN[d].mat[0],en:[d],n:ri(10,14),tok:5,t:'Büyük Sipariş: '+EN[d].mat[0]}))}
 L.push(mk('elite',{n:ri(5,7),tok:9,t:'Elit Avcısı: güçlü yaratıkları avla'}));if(!L.some(b=>b.kind==='rare'))L.push(mk('rare',{n:1,tok:10,t:'Efsane Avı: bölgenin nadir yaratığı'}))}catch(e){}}}
BOUNTYSHOP.push(['gem','Rastgele Mücevher',8],['pick3','Usta Maymuncuk ×3',4],['xpscroll','Bilgelik Parşömeni',10],['set','Setli Destansı Eşya',45],['talent','Kadim Bilgi (+1 yetenek puanı)',60]);
Object.assign(BSDESC,{gem:'Bölge seviyesinde rastgele bir mücevher',pick3:'Kilit açarken +1 maymuncuk hakkı verir',xpscroll:'30 dk +%25 tecrübe (iksir yuvası)',set:'Sınıfına uygun, bölge seviyesinde destansı eşya',talent:'Kalıcı +1 yetenek puanı (en fazla 5 kez)',look:'Rastgele bir görünüm kilidi'});
{const _a=act;act=function(a){const s=String(a);if(s.startsWith('btok:')){const v=s.slice(5),p=G.p,it=BOUNTYSHOP.find(x=>x[0]===v);if(it&&['gem','pick3','xpscroll','set','talent'].includes(v)){const tok=p.mats['Şeref Nişanı']||0;if(tok<it[2]){toast('Yeterli nişanın yok');return}
  if(v==='talent'&&(p.talBuy||0)>=5){toast('Kadim Bilgi en fazla 5 kez alınabilir');return}p.mats['Şeref Nişanı']-=it[2];
  if(v==='gem')toast('Takas: '+dropGem(G.Z.lv[1]),true);else if(v==='pick3')addMat('Usta Maymuncuk',3);else if(v==='xpscroll')mapBuff('xp',.25,1800,'Bilgelik Parşömeni');
  else if(v==='set'){const x=genItem(G.Z.lv[1]+1,3,undefined,p.cls);giveItem(x);toast('Takas: <span style="color:'+RAR[x.rar].c+'">'+esc(x.name)+'</span>',true)}else{p.talBuy=(p.talBuy||0)+1;p.talB=(p.talB||0)+1;toast('Kadim Bilgi: +1 yetenek puanı',true)}
  sfx('gold');refreshUI();saveGame();return}}return _a.apply(this,arguments)}}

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
foodDesc=function(k){const R=foodR(k);return R?R[6]+(R[7]==='drink'?'':' · Yemek yuvası'):''};
eatFood=function(k){const p=G.p,R=foodR(k);if(!R||!p.food||!(p.food[k]>0))return;if(G.bt){toast('Savaşta yemek yenmez; savaştan önce ye ve iç.');return}
 const sl=R[7]==='drink'?'d':'f',old=p[sl==='d'?'dbuf':'fbuf'];p.food[k]--;G._eatSl=sl;try{R[5](p)}finally{G._eatSl=null}sfx(sl==='d'?'k:bubble':'k:bubble',.4);if(old&&old.n!==k)toast(old.n+' etkisinin yerini '+k+' aldı');recalc(p);refreshUI();saveGame()};
doCook=function(R,q){const p=G.p;for(const m in R[2])p.mats[m]-=R[2][m];if(R[3])fishTake(p,R[3][0],R[3][1],R[3][2]);p.gold-=R[4];profXp('cook',4+R[1]/3,'Aşçılık');dailyAdd('craft',1);try{qEv('cook',1)}catch(e){}
 const n=q>=.8?2:1;p.food=p.food||{};p.food[R[0]]=(p.food[R[0]]||0)+n;sfx('n/fsl/Inventory_Open_00',.5);setTimeout(()=>sfx('k:bubble',.5),200);toast((R[7]==='drink'?'🍺 ':'🍲 ')+R[0]+' ×'+n+(n>1?' · kusursuz, iki porsiyon':''),true);refreshUI();saveGame()};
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

/* ---------- 9) KİLİT USTASI, ZORLA AÇMA, USTA MAYMUNCUK ---------- */
const LKM=[['lesson','Kilit Dersi',null,'Kilit Açma bir seviye artar (en fazla 25. seviyeye kadar ders verilir).'],['pick','Usta Maymuncuk ×3',null,'Her kilit denemesinde +1 maymuncuk hakkı.'],['force','Zorla Açma Tekniği',null,'Sandık minioyununa "Zorla Aç" düğmesi eklenir: şansa bağlı, bir deneme hakkı harcar, ödül biraz azalır.']];
const lkPrice=it=>{const L=profGet('lock').lv;return it[0]==='lesson'?Math.round(40*Math.pow(L,1.55)):it[0]==='pick'?Math.round(45+G.Z.lv[0]*6):2500};
function lockmHTML(){const p=G.p,P=profGet('lock');let h='<div class="lkhead"><b>Kilit Açma</b> seviye '+P.lv+' <i style="--w:'+Math.round(P.xp/(P.lv*12)*100)+'%"></i><span>Usta Maymuncuk ×'+(p.mats['Usta Maymuncuk']||0)+'</span></div><div class="shoplist">';
 for(const it of LKM){const pr=lkPrice(it),own=it[0]==='force'&&p.lockForce,cap=it[0]==='lesson'&&P.lv>=25;h+='<div class="shoprow">'+icoHTML({lesson:'tome2',pick:'w_dagger',force:'g_iron'}[it[0]],30)+'<div class="sn"><b>'+it[1]+'</b><small class="mt">'+it[3]+'</small></div>'+(own?'<span class="ok">Öğrenildi</span>':cap?'<span class="mt">Gerisi pratikle gelir</span>':'<button class="btn sm" data-act="lkbuy:'+it[0]+'"'+(p.gold<pr?' disabled':'')+'>'+fmtN(pr)+'</button>')+'</div>'}
 return h+'</div><p class="mt small">Sandıklar haritada gizlidir, yaklaşınca belirir. Her sandıkta 3 deneme hakkın var; hepsi biterse sandık parçalanır.</p>'}
{const _a=act;act=function(a){const s=String(a);if(s.startsWith('lkbuy:')){const p=G.p,k=s.slice(6),it=LKM.find(x=>x[0]===k);if(!it)return;const pr=lkPrice(it),P=profGet('lock');if(p.gold<pr)return;
  if(k==='lesson'){if(P.lv>=25)return;P.lv++;P.xp=0;toast('Kilit Açma seviye '+P.lv,true)}else if(k==='pick')addMat('Usta Maymuncuk',3);else{if(p.lockForce)return;p.lockForce=1;toast('Zorla Açma tekniğini öğrendin',true)}
  p.gold-=pr;sfx('gold',.5);refreshUI();saveGame();return}
 if(s==='chforce'){if(typeof MG==='undefined'||!MG||MG.mode!=='lock'||MG.over)return;const c=G._chC,t=c?chTier(c):1,L=profGet('lock').lv,ch=Math.max(.06,Math.min(.8,.3+L*.018-t*.09));
  if(Math.random()<ch){sfx('k:door',.6);mgEnd({ok:true,q:0,forced:1})}else{sfx('k:fail',.5);mgEnd({ok:false})}return}
 return _a.apply(this,arguments)}}
{const _oc=openChest;openChest=function(c){const p=G.p;if(!c||p.opened.includes(c.id)||c.mimic||G._chestBypass)return _oc.apply(this,arguments);G._chC=c;const r=_oc.apply(this,arguments);
 try{if(typeof MG!=='undefined'&&MG&&MG.mode==='lock'){if((p.mats['Usta Maymuncuk']||0)>0){p.mats['Usta Maymuncuk']--;MG.picks++;feed('Usta Maymuncuk kullanıldı (+1 hak)',1)}
  const f=document.querySelector('#pMini .mgf');if(f&&p.lockForce){const t=chTier(c),L=profGet('lock').lv,ch=Math.max(.06,Math.min(.8,.3+L*.018-t*.09));f.insertAdjacentHTML('beforeend','<button class="btn sm red" data-act="chforce">Zorla Aç · %'+Math.round(ch*100)+'</button>')}}}catch(e){}return r}}
chReward=function(c,q){const p=G.p,t=chTier(c),lv=G.Z.lv[1],g=Math.round((10+lv*5)*[1,1.6,2.6,4,6][t]*(1+(q||0)*.3));p.gold+=g;let m='+'+fmtN(g)+' altın';
 if(Math.random()<[.1,.3,.65,1,1][t]){const it=genItem(evLv(lv),Math.max(1,t-(Math.random()<.5?1:0)),undefined,p.cls);giveItem(it);m+=', <span style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</span>'}
 if(t>=3){m+=', '+dropGem(lv)}if(t>=4){addMat('Şans Tozu',1);m+=', Şans Tozu'}return m};

/* ---------- 10) GERÇEK ATLAR (LPC Horse) — binek ve kervan ---------- */
const HZ={};{const L=['brown_w','brown_g','black_w','black_g','gray_w','gray_g','white_w','white_g','gold_w','gold_g','cart_w','cart2_w'];
 for(const k of L){const im=new Image();im.onload=()=>{HZ['hz_'+k]=im};im.src='assets/w/horse/'+k+'.png';WA.beasts['hz_'+k]={fw:128,fh:128,n:6,foot:92,nat:'r',lr:0}}}
{const _bs=beastStrip;beastStrip=function(b){if(String(b).startsWith('hz_'))return HZ[b]||null;return _bs.apply(this,arguments)}}
Object.assign(MOUNTV,{h_brown:{b:'hz_brown_w',n:'Doru At',sc:1.05,back:42},h_gray:{b:'hz_gray_w',n:'Kır At',sc:1.08,back:42},h_black:{b:'hz_black_g',n:'Yağız Küheylan',sc:1.12,back:42},
 h_white:{b:'hz_white_g',n:'Akkır Savaş Atı',sc:1.15,back:42,armor:'#8a2a22'},h_gold:{b:'hz_gold_g',n:'Altın Yeleli Küheylan',sc:1.18,back:42,aura:'#ffe08a',armor:'#c9a24b'}});
MOUNTS.push(['h_brown','Doru At',5,900,.22,'#a0603a'],['h_gray','Kır At',16,7500,.38,'#b8b8c0'],['h_black','Yağız Küheylan',32,48000,.6,'#5a5a6a'],['h_white','Akkır Savaş Atı',46,140000,.72,'#f0f0f0'],['h_gold','Altın Yeleli Küheylan',70,750000,.92,'#ffd060']);
// fiyat/seviye/hız dengesi: seviye arttıkça hız ve fiyat düzenli artar
{const BAL={mule:[3,500,.16],pony:[8,1800,.26],hog:[12,4200,.33],horse:[22,14000,.46],elk:[28,30000,.54],wolf:[38,70000,.64],bear:[52,190000,.76],griffon:[62,420000,.84],drake:[85,1600000,1]};
 for(const m of MOUNTS){const b=BAL[m[0]];if(b){m[2]=b[0];m[3]=b[1];m[4]=b[2]}}MOUNTS.sort((a,b)=>a[2]-b[2])}
WA.beasts.hz_cart_w.n=6;

/* ---------- 11) KERVAN: rastgele harita olayı ---------- */
caravanTick=function(){};
const carNodes=()=>{const W=G.W;const L=[0];(W.towns||[]).forEach(v=>{const i=vilIdx(v);if(i>=0)L.push(i)});return L};
const nodeName=i=>{const W=G.W,r=W.regions[i];return i===0?W.camp.name:r&&r.vil?r.vil.name:'?'};
function carSpawn(){const W=G.W;if(!W||!W.edges||G.car)return;const L=carNodes();if(L.length<2)return;const a=pick(L);let b=pick(L.filter(x=>x!==a));const path=roadPath(a,b);if(!path||path.length<2)return;
 const total=path.reduce((s,q,k)=>k?s+Math.hypot(q.x-path[k-1].x,q.y-path[k-1].y):0,0);if(total<900)return;
 G.car={id:'cv'+Date.now(),from:nodeName(a),to:nodeName(b),path,seg:0,x:path[0].x,y:path[0].y,hp:100,amb:Math.random()<.7?[.3+Math.random()*.15,.62+Math.random()*.18]:[.45+Math.random()*.2],dist:0,total,face:1,mv:true,helped:0,kill:0};
 feed('<b style="color:#e8c48a">🐎 Kervan yolda:</b> '+G.car.from+' → '+G.car.to,1)}
function carTick(dt){if(G.scene!=='play'||G.bt||!G.W||G.trans)return;const p=G.p;
 if(!G.car){G.carT=(G.carT==null?120+Math.random()*120:G.carT)-dt;if(G.carT<=0){G.carT=360+Math.random()*360;carSpawn()}return}
 const C=G.car;const amb=G.enemies.filter(e=>e.carAmb===C.id&&!e.dead);if(C.ambN!=null&&amb.length<C.ambN){if(Math.hypot(p.x-C.x,p.y-C.y)<900)C.helped=1;C.ambN=amb.length}
 if(amb.length){C.mv=false;for(const e of amb)if(Math.hypot(e.x-C.x,e.y-C.y)<170){C.hp-=dt*1.6;if(Math.random()<dt*1.5)txt(C.x+rnd(-20,20),C.y-80,'-'+Math.ceil(dt*16+1),'#ff7a6a')}
  if(C.hp<=0){feed('<b style="color:#ff6a5a">🐎 Kervan yağmalandı</b> ('+C.from+' → '+C.to+')',1);for(const e of amb)e.carAmb=0;burst(C.x,C.y-20,'#8a6a40',26,200,.9,3);G.car=null}return}
 C.mv=true;let step=52*dt;while(step>0&&C.seg<C.path.length-1){const a=C.path[C.seg+1],dx=a.x-C.x,dy=a.y-C.y,d=Math.hypot(dx,dy);if(d<=step){C.x=a.x;C.y=a.y;C.seg++;step-=d;C.dist+=d}else{C.x+=dx/d*step;C.y+=dy/d*step;C.dist+=step;if(Math.abs(dx)>4)C.face=dx<0?-1:1;step=0}}
 const f=C.dist/Math.max(1,C.total);if(C.amb.length&&f>=C.amb[0]){C.amb.shift();const ms=G.Z.mons.filter(m=>!EN[m].boss&&!EN[m].rare),n=3+Math.floor(Math.random()*2);
  for(let i=0;i<n;i++){const a=Math.random()*6.283,x=C.x+Math.cos(a)*120,y=C.y+Math.sin(a)*90;if(blockedAt(x,y,12))continue;const e=makeMapEnemy(pick(ms),x,y,cl(G.Z.lv[0]+Math.floor(Math.random()*(G.Z.lv[1]-G.Z.lv[0]+1)),1,100),i===0);e.carAmb=C.id;e.hx=C.x;e.hy=C.y;G.enemies.push(e);monPre(e.d)}
  C.ambN=G.enemies.filter(e=>e.carAmb===C.id&&!e.dead).length;C.mv=false;sfx('hiss-big',.35);feed('<b style="color:#ff9a6a">⚔ Kervan pusuya düştü</b> ('+C.from+' → '+C.to+')',1);if(Math.hypot(p.x-C.x,p.y-C.y)<1200)banner('⚔ Pusu!','Haydutlar kervanı sardı')}
 if(C.seg>=C.path.length-1){if(Math.hypot(p.x-C.x,p.y-C.y)<600&&C.kill===0&&!C.helped&&C.ambN==null)C.helped=1;
  if(C.helped){const lv=G.Z.lv[1],R={g:Math.round((40+lv*22)*(1+C.total/5000)*(.5+C.hp/200)),tok:3+Math.floor(lv/15),xp:Math.round(need(p.lvl)*.06)};p.gold+=R.g;addMat('Şeref Nişanı',R.tok);addXp(R.xp);
   let m='+'+fmtN(R.g)+' altın, +'+R.tok+' Şeref Nişanı';if(C.hp>=80&&Math.random()<.25){const it=genItem(lv+1,rollW([0,10,60,27,3,0]),undefined,p.cls);giveItem(it);m+=', <span style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</span>'}
   banner('🐎 Kervan Ulaştı',C.to);toast('Kervanbaşı teşekkür etti: '+m,true);sfx('k2:win',.45);try{qEv('caravan',1)}catch(e){}saveGame()}
  else feed('🐎 Kervan '+C.to+' köyüne ulaştı.',1);G.car=null}}
setInterval(()=>{try{carTick(.1)}catch(e){console.warn(e)}},100);
{const _ez=enterZone;enterZone=async function(){G.car=null;G.carT=null;return _ez.apply(this,arguments)}}
drawCaravan=function(c,C){const t=G.t,f=C.face<0?-1:1,mv=C.mv;const fi=mv?Math.floor(t*9)%6:0;
 const horse=(k,x,y,o)=>{const im=HZ[k];if(!im)return;c.save();c.translate(Math.round(x),Math.round(y-92));if(f<0)c.scale(-1,1);c.drawImage(im,((fi+o)%6)*128,0,128,128,-64,0,128,128);c.restore()};
 drawShadow(c,C.x,C.y,46);drawShadow(c,C.x+f*92,C.y-8,26);drawShadow(c,C.x+f*100,C.y+8,26);
 horse('hz_cart2_w',C.x+f*96,C.y-10,3);
 c.save();c.strokeStyle='#3a2410';c.lineWidth=2;c.beginPath();c.moveTo(C.x+f*40,C.y-22);c.lineTo(C.x+f*70,C.y-34);c.moveTo(C.x+f*40,C.y-12);c.lineTo(C.x+f*76,C.y-22);c.stroke();c.restore();
 c.save();if(f<0){c.translate(C.x*2,0);c.scale(-1,1)}drawProp(c,'td_wagon_r',C.x,C.y+(mv?Math.abs(Math.sin(t*9))*1.2:0),1.15);c.restore();
 horse('hz_cart_w',C.x+f*104,C.y+6,0);
 const ch=G._carGuard;if(ch)[[-80,14],[-40,30]].forEach(([dx,dy],i)=>drawChar(c,ch,'walk',f<0?1:3,mv?1+Math.floor(t*9+i*3)%8:0,C.x+dx*f,C.y+dy,1));
 c.save();c.fillStyle='rgba(0,0,0,.6)';c.fillRect(C.x-40,C.y-128,80,7);c.fillStyle=C.hp>50?'#7be07b':C.hp>25?'#ffd04a':'#ff6a5a';c.fillRect(C.x-39,C.y-127,78*Math.max(0,C.hp)/100,5);c.restore();
 label(c,'Kervan'+(mv?'':' · pusuda!'),C.x,C.y-136,mv?'#e8c48a':'#ff8a6a',11)};
{const _mt=mapTipHTML;mapTipHTML=function(o){if(o&&o.t==='v'&&o.o&&o.o.k==='carv'&&G.car){const C=G.car;return '<div class=ttl>Kervan</div><div class=trow><span>Yol</span><b>'+C.from+' → '+C.to+'</b></div><div class=trow><span>Mal</span><b>%'+Math.round(C.hp)+'</b></div><p class=mt>'+(C.mv?'Kendi yolunda ilerliyor.':'Haydutlar etrafını sardı.')+'</p>'}return _mt.apply(this,arguments)}}
caravanHTML=function(){const C=G.car;let h='<div class="qcard"><h6>🐎 Kervan Yolları</h6><p class="mt">Kervanlar şehirle köyler arasında kendi başlarına yol alır. Yolda pusuya düşen bir kervanı korur, kervan da hedefine varırsa kervanbaşı ödülünü verir. Kervanın malı sıfırlanırsa kervan yağmalanır.</p>';
 h+=C?'<p class="ok">Şu an yolda bir kervan var: '+C.from+' → '+C.to+' · mal %'+Math.round(C.hp)+(C.mv?'':' · <span class="dn">pusuda</span>')+'</p>':'<p class="mt">Yolda kervan yok. Yeni kervan '+Math.max(1,Math.ceil((G.carT||60)/60))+' dk içinde çıkar.</p>';return h+'</div>'};
ZONES.forEach((Zn,zi)=>{const q=QS['q'+zi+'_car'];if(q)q.tx='Yolda pusuya düşen bir kervanı koru ve hedefine ulaşmasını sağla.'});
QEV.caravan='Bir kervanı koruyup hedefine ulaştır';

/* ---------- 12) YETENEK AĞACI: daha çok düğüm, piksel simgeler, dal bazlı sıfırlama ---------- */
{const OFF=['a','cr','cd','pi','ex','fi','bo','lo'],DEF=['hp','df','th','ct','rg','ev','po','li'],SUP=['mp','mt','he','st','dt','sp','ki','rg'];
 const NM={a:'Keskin Ustalık',cr:'Ölümcül Göz',cd:'Yıkıcı Vuruş',pi:'Zırh Delen',ex:'Son Darbe',fi:'Yıldırım Açılış',bo:'Dev Avcısı',lo:'Son Nefes',hp:'Demir Beden',df:'Sarsılmaz',th:'Dikenli Kabuk',ct:'Misilleme',rg:'Yenilenen Beden',ev:'Rüzgâr Adımı',po:'Simyacı Eli',li:'Kan Bağı',mp:'Taşan Kaynak',mt:'Sakin Akış',he:'Şifacı Dokunuş',st:'Lanet Eli',dt:'Çürüten Yara',sp:'Hız Tutkusu',ki:'Av Hırsı'};
 const LVX=[10,26,38,52,64,76,88];
 for(const cls in T9){const brs=T9[cls];brs.forEach((B,bi)=>{const base=B.k==='gen'?SUP:B.sub?OFF:[OFF,OFF,DEF][bi%3]||OFF;const sh=(bi*3+cls.length)%base.length;
  const L=B.sub?[44,60,74]:LVX;L.forEach((lv,i)=>{const tp=base[(sh+i)%base.length];const n=t9Pas(cls,B.k,30+i,[tp,NM[tp]||'Gizli Bilgi'],lv,i%3===2?2:3,B.sub?1.4:1.2);n.b=B.k;n.cls=cls;n.tier=tierOf(n.lv);B.nodes.push(n)});
  if(!B.sub)B.nodes.push({id:'t9k_'+cls+'_'+B.k,kind:'mas',n:'Büyük Usta · '+B.n,lv:90,max:2,fx:{},d:'Dalın zirvesi: bu daldaki aktif yetenekler +%4 güçlü (kademe başına).',rune:'★',b:B.k,cls,tier:tierOf(90)});
  const tiers=[...new Set(B.nodes.map(n=>n.tier))].sort((a,b)=>a-b);B.nodes.forEach(n=>{n.pos=tiers.indexOf(n.tier);n.req=BRQ[Math.min(BRQ.length-1,n.pos)];CTALN[n.id]=n});
  B.nodes.sort((a,b)=>a.tier-b.tier||(a.kind==='act'?0:1)-(b.kind==='act'?0:1)||a.lv-b.lv);B.tiers=tiers})}}
// pikselli simgeler (runik harfler yerine)
const RUNE2T={};for(const k in RUNE)RUNE2T[RUNE[k]]=k;
const T9IC={a:'w_longsword',cr:'b_recurve_red',cd:'w_waraxe',fi:'quiver_red',pi:'w_dagger',ex:'w_scythe',li:'orb_red',bo:'h_crown_gold',hp:'pot_hp',df:'s_kitegray',ev:'f_boots_forest',th:'mat_horn',ct:'s_roundsilver',rg:'mat_leaf',po:'pot_vial',lo:'m_s_red',mp:'pot_mp',mt:'orb_blue',he:'n_cross_gold_red',st:'totem_black',dt:'mat_mush',sp:'f_boots_brown',ki:'mat_bone'};
t9Ico=function(N,sz){if(N.act)return icoHTML(skillIcon(SKX[N.act],CLS[G.p.cls].style),sz);if(N.kind==='mas')return icoHTML(N.id.startsWith('t9k_')?'h_crown_gold':'n_star_gold_purple',sz);if(N.kind==='key')return icoHTML('ring_gold',sz);
 const t=RUNE2T[N.rune];if(t&&PIXI[t]!=null)return '<span class="t9px" style="font-size:'+Math.round(sz*.8)+'px">'+pxi(t)+'</span>';const k=T9IC[t];return k?icoHTML(k,sz):'<span class="t9r">'+(N.rune||'◆')+'</span>'};
// dal bazlı sıfırlama: yalnız seçili dal, maliyet o dala harcanan puanla orantılı
const brSpent=(p,b)=>{let s=0;for(const id in p.tal||{}){const N=CTALN[id];if(N&&N.cls===p.cls&&N.b===b&&!t9Free(p,id))s+=p.tal[id]}return s};
const brResetCost=(p,b)=>{const s=brSpent(p,b);return s?Math.max(50,Math.round(talResetCost()*s/Math.max(10,talPts(p)))):0};
{const _th=talHTML;talHTML=function(){let h=_th.apply(this,arguments);try{const p=G.p,bk=G.t9b,B=(T9[p.cls]||[]).find(b=>b.k===bk),c=brResetCost(p,bk);
 h=h.replace(/<button class="btn sm ghost" data-act="talreset"[^>]*>[^<]*<\/button>/,'<button class="btn sm ghost" data-act="talrb:'+bk+'"'+(c?'':' disabled')+' data-tx="Yalnızca '+(B?B.n:'')+' dalındaki puanları geri verir">'+(B?B.n:'Dal')+' dalını sıfırla · '+fmtN(c)+' altın</button>')}catch(e){}return h}}
{const _a=act;act=function(a){const s=String(a);if(s.startsWith('talrb:')){const p=G.p,bk=s.slice(6),c=brResetCost(p,bk);if(!c)return;if(p.gold<c){toast('Yeterli altının yok');return}
  askConfirm('<b>'+((T9[p.cls].find(b=>b.k===bk)||{}).n||'')+'</b> dalı sıfırlanacak · '+fmtN(c)+' altın',()=>{p.gold-=c;for(const id in p.tal){if(t9Free(p,id))continue;const N=CTALN[id];if(!N||N.b!==bk||N.cls!==p.cls)continue;if(N.act){delete p.sk[N.act];p.load=p.load.filter(x=>x!==N.act)}if(N.ps){delete p.ps[N.ps];p.psl=(p.psl||[]).filter(x=>x!==N.ps)}delete p.tal[id]}
   if(!p.load.length){const f=Object.keys(p.sk)[0];if(f)p.load.push(f)}toast('Dal sıfırlandı, puanlar geri verildi');recalc(p);refreshUI();saveGame()});return}return _a.apply(this,arguments)}}
// ağaç içinde kaydırma: sayfa değil ağaç kayar
document.addEventListener('wheel',e=>{const t=e.target.closest&&e.target.closest('.t9tree,.t9side');if(!t)return;const max=t.scrollHeight-t.clientHeight;if(max<=0)return;e.preventDefault();e.stopPropagation();t.scrollTop=Math.max(0,Math.min(max,t.scrollTop+e.deltaY))},{passive:false,capture:true});
Object.assign(ARMT,{bloodknight:'heavy',shaman:'cloth'});
