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
