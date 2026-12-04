/* ================= Grafik: yükleme, atlaslar, LPC birleştirici ================= */
const IMG={};
function loadImg(src){if(IMG[src])return IMG[src].p;const im=new Image();const p=new Promise(res=>{im.onload=()=>res(im);im.onerror=()=>{console.warn('yüklenemedi',src);res(im)}});im.src=src;IMG[src]={im,p};return p}
const img=src=>IMG[src]&&IMG[src].im;
async function loadCore(onProg){
 const list=['assets/w/terrain.png','assets/w/props.png','assets/w/town.png','assets/w/anim/cow.png','assets/w/anim/sheep.png','assets/w/anim/pig.png','assets/w/anim/chicken.png','assets/w/anim/llama.png','assets/w/beasts.png','assets/w/icons.png','assets/fx.png','assets/icons.png'];
 let n=0;await Promise.all(list.map(s=>loadImg(s).then(()=>{n++;onProg&&onProg(n/list.length)})));
 buildFxSeq();
}
/* ---- Atlas çizimi ---- */
function atlasRect(kind,key){return MAN[kind][key]}
function drawAtlas(c,kind,key,x,y,w,h){const r=MAN[kind][key];if(!r)return false;const im=img('assets/'+kind+'.png');c.drawImage(im,r[0],r[1],r[2],r[3],x,y,w==null?r[2]:w,h==null?r[3]:h);return true}
const ICONC={};
function iconCanvas(key,size){const k=key+'@'+size;if(ICONC[k])return ICONC[k];const cv=mk(size,size),c=cv.getContext('2d'),r=MAN.icons[key];if(r){const s=Math.min(size/r[2],size/r[3]);c.imageSmoothingEnabled=true;c.drawImage(img('assets/icons.png'),r[0],r[1],r[2],r[3],(size-r[2]*s)/2,(size-r[3]*s)/2,r[2]*s,r[3]*s)}ICONC[k]=cv;return cv}
/* ---- Efekt dizileri ---- */
const FXS={};
function buildFxSeq(){
 const fam={};
 for(const k in MAN.fx){const m=k.match(/^(.*?)-?(\d+)$/);const f=m?m[1]:k,n=m?+m[2]:0;(fam[f]=fam[f]||[]).push([n,k])}
 for(const f in fam){FXS[f]=fam[f].sort((a,b)=>a[0]-b[0]).map(x=>MAN.fx[x[1]])}
}
function drawFxFrame(c,fam,i,x,y,s,alpha,rot){
 const seq=FXS[fam];if(!seq)return;const r=seq[Math.min(seq.length-1,Math.max(0,i|0))];if(!r)return;
 const im=img('assets/fx.png');c.save();if(alpha!=null)c.globalAlpha*=alpha;c.translate(x,y);if(rot)c.rotate(rot);
 c.drawImage(im,r[0],r[1],r[2],r[3],-r[2]*s/2,-r[3]*s/2,r[2]*s,r[3]*s);c.restore();
}
const EFX={fire:'halo/flame-burst',ice:'halo/elven/ice-halo',thun:'halo/lightning-bolt-1',earth:'halo/elven/nature-halo',wind:'halo/teleport',holy:'halo/holy/halo',dark:'halo/undead/dark-magic',heal:'halo/elven/druid-healing',buff:'halo/misc/leadership-flare',poison:'halo/saurian-magic-halo',water:'halo/merfolk/water-halo',beam:'halo/holy/light-beam',black:'halo/undead/black-magic',fireimp:'projectiles/fireball-impact',whiteimp:'projectiles/whitemissile-impact',mage:'halo/mage-halo'};
const PROJ={arrow:'projectiles/missile-n',firearrow:'projectiles/missile-fire-n',fire:'projectiles/fireball-n',ice:'projectiles/icemissile-n',dark:'projectiles/darkmissile-n',holy:'projectiles/whitemissile-n',web:'projectiles/web',spear:'projectiles/spear-n',dagger:'projectiles/dagger-n',stone:'projectiles/stone-large',mud:'projectiles/mud-glob',ink:'projectiles/inkstream-n',wail:'projectiles/wailprojectile-n',bone:'projectiles/bone-n',water:'projectiles/water-spray',thorns:'projectiles/thorns',thun:'projectiles/whitemissile-n',earth:'projectiles/stone',wind:'projectiles/wailprojectile-n'};
/* ---- Canavar çizimi (tek stil: LPC) ---- */
// d.b: yaratık sayfası (WA.beasts), d.hf: renk varyantı (CSS filtre), d.L: LPC insansı görünüş
const BEASTC={};
function beastStrip(key,row,filt){
 const k=key+'|'+row+'|'+(filt||'');if(BEASTC[k])return BEASTC[k];
 const B=WA.beasts[key],im=img('assets/w/beasts.png');if(!B||!im.complete||!im.naturalWidth)return null;
 const cv=mk(B.fw*B.n,B.fh),c=cv.getContext('2d');c.imageSmoothingEnabled=false;if(filt)c.filter=filt;
 c.drawImage(im,B.x,B.y+row*B.fh,B.fw*B.n,B.fh,0,0,B.fw*B.n,B.fh);BEASTC[k]=cv;return cv;
}
function drawProp(c,key,x,y,s,alpha){const r=WA.props[key];if(!r)return;s=s||1;const w=r[2]*s,h=r[3]*s;if(alpha!=null){c.save();c.globalAlpha*=alpha}
 c.drawImage(img('assets/w/props.png'),r[0],r[1],r[2],r[3],Math.round(x-w/2),Math.round(y-h*r[4]),w,h);if(alpha!=null)c.restore()}
const foeChar=d=>d._ch||(d._ch=charSprite(d.L));
const FOEANIM={slash:'slash',thrust:'thrust',cast:'spell',shoot:'shoot'};
function drawMon(c,d,x,y,s,face,o){
 // (x,y) ayak noktası. face: 1 sağa, -1 sola bakar
 o=o||{};const t=o.t||0;s*=(d.sc||1);
 c.save();c.imageSmoothingEnabled=false;
 if(o.glow){c.shadowColor=o.glow;c.shadowBlur=16}
 if(d.mimic){const open=o.atk!=null||Math.sin(t*3)>.6;drawProp(c,open?'chest3_open':'chest3',x,y-Math.abs(Math.sin(t*4))*4*s,s*1.6);c.restore();return}
 if(d.L){
  const ch=foeChar(d),dir=face<0?1:3;let anim='walk',f=0;
  if(o.atk!=null){anim=FOEANIM[d.style||'slash']||'slash';const n=ANIM[anim].n;f=Math.min(n-1,o.atk|0)}
  else if(o.mv)f=1+Math.floor(t*10)%8;
  drawChar(c,ch,anim,dir,f,x,y+(d.fly?Math.sin(t*3)*4*s:0),s,{flash:o.flash,alpha:d.ghost?.75:null,filter:d.cf||o.filter});
  c.restore();return}
 const B=WA.beasts[d.b];if(!B){c.restore();return}
 let row=B.lr,flip=(B.nat==='l')!==(face<0);
 const st=beastStrip(d.b,row,d.hf);if(!st){c.restore();return}
 const idle=o.atk==null&&!o.mv&&!(B.fly||d.fly);let fi=o.atk!=null?Math.min(B.n-1,1+(o.atk|0)%B.n):idle?0:Math.floor(t*(o.mv?9:6))%B.n;
 const w=B.fw*s,h=B.fh*s,bob=B.fly||d.fly?Math.sin(t*3)*5*s:0,lx=(o.atk!=null?-face*Math.min(3,o.atk)*3*s:0);
 c.translate(Math.round(x+lx),Math.round(y+bob-(B.foot)*s+h));if(flip)c.scale(-1,1);
 if(d.ghost)c.globalAlpha*=.8;if(o.filter)c.filter=o.filter;
 if(idle)c.scale(1,1+Math.sin(t*2.2)*.018);
 c.drawImage(st,fi*B.fw,0,B.fw,B.fh,-w/2,-h,w,h);
 if(o.flash>0){c.globalAlpha=Math.min(1,o.flash*4);c.globalCompositeOperation='lighter';c.drawImage(st,fi*B.fw,0,B.fw,B.fh,-w/2,-h,w,h)}
 c.restore();
}
const monH=(d,s)=>{s*=(d.sc||1);if(d.mimic)return 40*s;if(d.L)return 54*s;const B=WA.beasts[d.b];return B?(B.foot-B.top)*s:50*s};
const monW=(d,s)=>{s*=(d.sc||1);if(d.mimic)return 40*s;if(d.L)return 36*s;const B=WA.beasts[d.b];return B?B.w*s:50*s};
const monPre=d=>d.L?preloadLook(d.L):Promise.resolve();
/* ---- LPC karakter birleştirici ---- */
const LPCSHEET=vid=>'assets/lpc/'+MAN.lpc[vid].f;
const ANIM={walk:{row:8,n:9,cust:['walk_128'],dirs:1},slash:{row:12,n:6,cust:['slash_oversize','slash_128'],dirs:1},thrust:{row:4,n:8,cust:['thrust_oversize'],dirs:1},
 spell:{row:0,n:7,cust:[],dirs:1},shoot:{row:16,n:13,cust:[],dirs:1},hurt:{row:20,n:6,cust:[],dirs:0}};
function lookVids(L){
 const v=L.head?[L.body,L.head]:['body_'+L.skin,(L.sex==='f'?'headf_':'headm_')+L.skin,'eyes_'+(L.eyes||'brown')];
 if(!L.hideHair&&L.hair)v.push('hair_'+L.hair+'_'+L.hc);
 for(const x of L.vis)if(x)v.push(x);
 return v.filter(x=>MAN.lpc[x]);
}
const lookKey=L=>L.sex+'|'+lookVids(L).join(',');
function preloadLook(L){return Promise.all(lookVids(L).map(v=>loadImg(LPCSHEET(v))))}
const CHARC={};
function charSprite(L){const k=lookKey(L);return CHARC[k]||(CHARC[k]={L,vids:lookVids(L),key:k,cache:{}})}
function charAnim(ch,anim,dir){
 const ck=anim+dir;if(ch.cache[ck])return ch.cache[ch.cache[ck]?ck:ck];
 const A=ANIM[anim]||ANIM.walk,sex=ch.L.sex,F=192,n=A.n;
 const layers=[];
 for(const vid of ch.vids){const M=MAN.lpc[vid];if(!M)continue;const im=img(LPCSHEET(vid));if(!im||!im.complete||!im.naturalWidth)return null;
  const hasCust=M.layers.some(l=>l.a&&A.cust.includes(l.a));
  for(const l of M.layers){
   if(l.a){if(!A.cust.includes(l.a))continue}
   else if(hasCust&&/^(w_|m_|b_)/.test(vid))continue;
   const pi=sex==='f'?(l.f!=null?l.f:l.m):(l.m!=null?l.m:l.f);if(pi==null)continue;
   layers.push({z:l.z,a:l.a,part:M.parts[pi],im});
  }}
 layers.sort((a,b)=>a.z-b.z);
 const cv=mk(F*n,F),c=cv.getContext('2d');c.imageSmoothingEnabled=false;
 const d=A.dirs?dir:0;
 for(const ly of layers){
  for(let f=0;f<n;f++){
   if(ly.a){const s=(ly.a.endsWith('128'))?128:192,sy=ly.part.y+d*s;if(sy+s>ly.part.y+ly.part.h||(f+1)*s>ly.part.w)continue;c.drawImage(ly.im,f*s,sy,s,s,f*F+(F-s)/2,(F-s)/2,s,s)}
   else{const row=A.row+d,sy=ly.part.y+row*64;if(sy+64>ly.part.y+ly.part.h)continue;c.drawImage(ly.im,f*64,sy,64,64,f*F+64,64,64,64)}
  }}
 ch.cache[ck]={cv,n};return ch.cache[ck];
}
function drawChar(c,ch,anim,dir,frame,x,y,s,o){
 if(!ch)return false;const a=charAnim(ch,anim,dir);if(!a)return false;o=o||{};
 const f=((frame|0)%a.n+a.n)%a.n;
 c.save();c.imageSmoothingEnabled=false;
 if(o.alpha!=null)c.globalAlpha*=o.alpha;
 if(o.glow){c.shadowColor=o.glow;c.shadowBlur=o.glowB||14}
 if(o.flip){c.translate(x,0);c.scale(-1,1);x=0}
 if(o.filter)c.filter=o.filter;
 c.drawImage(a.cv,f*192,0,192,192,x-96*s,y-126*s,192*s,192*s);
 if(o.flash>0){c.globalAlpha=Math.min(1,o.flash*4);c.globalCompositeOperation='lighter';c.drawImage(a.cv,f*192,0,192,192,x-96*s,y-126*s,192*s,192*s)}
 c.restore();return true;
}
// Portre için yüz kırpması (karakter seçimi / kartlar)
function charFaceCanvas(ch,size){const a=charAnim(ch,'walk',2);if(!a)return null;const cv=mk(size,size),c=cv.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(a.cv,64+14,64+4,36,36,0,0,size,size);return cv}
/* ==== Eldoria 4.5: meslek animasyonları, görünür binekler, balıkçılık görseli, zengin damarlar, altın patlaması ==== */

/* ---------- yardımcılar ---------- */
function drawIcoAt(c,key,x,y,sz,alpha){let r=WI[key],src='assets/w/icons.png',pix=true;if(!r){r=MAN.icons[key];src='assets/icons.png';pix=false}if(!r)return;const I=img(src);if(!I||!I.complete||!I.naturalWidth)return;
 const s=Math.min(sz/r[2],sz/r[3]);c.save();if(alpha!=null)c.globalAlpha*=alpha;c.imageSmoothingEnabled=!pix;c.drawImage(I,r[0],r[1],r[2],r[3],x-r[2]*s/2,y-r[3]*s/2,r[2]*s,r[3]*s);c.restore()}
const WEAPON_RX=/^(w_|m_|b_|sp_|sh_)/;
function bareChar(ch){if(!ch||!ch.L)return ch;if(ch._bare)return ch._bare;const L=Object.assign({},ch.L,{vis:(ch.L.vis||[]).filter(v=>v&&!WEAPON_RX.test(v))});return ch._bare=charSprite(L)}
function pt(x,y,vx,vy,life,col,sz,ng){G.parts.push({x,y,vx,vy,life,max:life,col,sz:sz||3,ng:ng?1:0})}
G.fly=G.fly||[];
/* =====================================================================
   Eldoria v6.1 — ayarlar, açılış sahnesi + ana menü, kask göster/gizle,
   gardırop (transmog), indirilen LPC katmanlarıyla zengin kahraman atölyesi
   ===================================================================== */
const HAS_DL=typeof LPCDL!=='undefined';
const DLC=HAS_DL?LPCDL:{};
const dlOf=t=>Object.keys(DLC).filter(k=>(Array.isArray(t)?t:[t]).includes(DLC[k].t));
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
const PIIMG={};
function piImg(n){if(!PIIMG[n]){const im=new Image();PIIMG[n]=im;im.onerror=()=>{im._bad=1};im.src='assets/icons/pi/'+n+'.png'}return PIIMG[n]}
function piDraw(c,n,W,H){let im=piImg(n);if(im._bad){im=piImg(n.replace(/-\d$/,'-1'))}if(!im.complete||!im.naturalWidth)return false;
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';const pad=Math.round(W*.04);c.drawImage(im,pad,pad,W-pad*2,H-pad*2);
 // ince çerçeve: koyu kenar + üst ışık
 c.strokeStyle='rgba(0,0,0,.85)';c.lineWidth=Math.max(2,W*.04);c.strokeRect(pad,pad,W-pad*2,H-pad*2);return true}
{const _ic=iconCanvas;iconCanvas=function(key,size){if(key&&key.startsWith('pi:')){const k=key+'@'+size;if(ICONC[k])return ICONC[k];const cv=mk(size,size);if(piDraw(cv.getContext('2d'),key.slice(3),size,size))ICONC[k]=cv;return cv}return _ic.apply(this,arguments)}}
/* ==== Eldoria 7.4.1: tek tarz piksel ikonlar (7Soul, CC0) — yetenek, ağaç, eşya, iksir, malzeme ==== */
const IC7IMG=new Image();
IC7IMG.src='assets/ui/ic7.png';
IC7IMG.onload=()=>{try{document.querySelectorAll('canvas[data-ico]').forEach(c=>{delete c.dataset.p});paintIcons($('ui'))}catch(e){}};
const IC7N={};
for(const k in IC7){const m=k.match(/^(.*?)(\d+)$/);const b=m?m[1]:k;(IC7N[b]=IC7N[b]||[]).push(k)}
for(const b in IC7N)IC7N[b].sort();
const h7=s=>{let h=7;s=String(s);for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h};
// taban adından (ör. 'S_Fire') bir ikon seç: n verilirse kademe, yoksa tohumla
function ic7(base,seed,lv){const L=IC7N[base];if(!L)return null;if(lv!=null)return L[Math.max(0,Math.min(L.length-1,Math.round(lv*(L.length-1))))];return L[h7(seed)%L.length]}
function ic7Draw(cn,name){const i=IC7[name];if(i==null)return false;const c=cn.getContext('2d'),W=cn.width,H=cn.height;c.clearRect(0,0,W,H);if(!IC7IMG.complete||!IC7IMG.naturalWidth){delete cn.dataset.p;return true}
 c.imageSmoothingEnabled=false;const s=Math.floor(Math.min(W,H)/IC7T)||1,d=IC7T*s,ox=Math.floor((W-d)/2),oy=Math.floor((H-d)/2);c.drawImage(IC7IMG,(i%IC7C)*IC7T,Math.floor(i/IC7C)*IC7T,IC7T,IC7T,ox,oy,d,d);return true}
// eski anahtarları (LPC eşya / el yapımı) aynı tarza çevir
function r7(key){if(!key)return null;const k=String(key);if(k.startsWith('7:'))return k.slice(2);
 const tier=/gold|crown/.test(k)?1:/silver|lavender|purple/.test(k)?.8:/steel|blue/.test(k)?.6:/iron|medium/.test(k)?.35:/dark|black|red/.test(k)?.7:.15;
 const R=[[/^w_dagger|^dagger/,'W_Dagger'],[/^w_(waraxe)|axe/,'W_Axe'],[/^w_mace|^m_s_|mace/,'W_Mace'],[/^w_|sword|saber/,'W_Sword'],[/^b_|bow/,'W_Bow'],[/^sp_|spear|halberd|trident/,'W_Spear'],[/^m_(gnarled|loop|diamond|crystal)|staff|wand/,'W_Staff'],[/^fist_|^g_|^br_/,'W_Fist'],
  [/^h_(wizard|hood|feather)/,'C_Hat'],[/^h_/,'C_Elm'],[/^c_(plate|legion|chain)/,'A_Armor'],[/^c_/,'A_Clothing'],[/^l_plate/,'A_Armour'],[/^l_/,'A_Clothing'],[/^f_/,'A_Shoes'],[/^s_wood|^sh_leather/,'E_Wood'],[/^s_|^sh_/,'E_Metal'],
  [/^ring_/,'Ac_Ring'],[/^orb_/,'I_Crystal'],[/^n_cross/,'Ac_Medal'],[/^n_star/,'Ac_Medal'],[/^n_gem/,'Ac_Necklace'],[/^beads/,'Ac_Necklace'],[/^tome/,'W_Book'],[/^quiver/,'W_Throw'],[/^totem/,'E_Bones'],
  [/^pot_hp/,'P_Red'],[/^pot_mp/,'P_Blue'],[/^pot_cure/,'P_Green'],[/^pot_rev/,'P_Yellow'],[/^pot_elixir|^pot_vial/,'P_White'],[/^mat_orb/,'I_Crystal'],[/^mat_stone/,'I_Rock'],[/^mat_silk/,'I_Fabric'],[/^mat_fur/,'I_WolfFur'],[/^mat_bone/,'I_Bone'],[/^mat_horn/,'I_Fang'],[/^mat_feather/,'I_Feather'],[/^mat_scroll/,'I_Scroll'],[/^mat_map/,'I_Map'],[/^mat_leaf/,'I_Leaf'],[/^mat_mush/,'I_C_Mushroom'],[/^mat_apple/,'I_C_Cherry']];
 for(const [re,b] of R)if(re.test(k)){if(b==='W_Sword'&&/gold/.test(k)&&IC7.W_Gold_Sword!=null)return 'W_Gold_Sword';if(b==='Ac_Ring')return /gold|red|purple/.test(k)?'Ac_Ring01':'Ac_Ring02';if(b==='Ac_Medal')return ic7(b,k);if(/^P_/.test(b))return IC7N[b]?IC7N[b][0]:null;return ic7(b,k,b.startsWith('I_')?null:tier)}
 return null}
/* ---------- eşyalar: tür ve kademeye göre ---------- */
const WT7={sword:'W_Sword',axe:'W_Axe',mace:'W_Mace',scepter:'W_Mace',wand:'W_Staff',staff:'W_Staff',bow:'W_Bow',dagger:'W_Dagger',spear:'W_Spear',fist:'W_Fist'};
const OT7={shield:'E_Metal',orb:'I_Crystal',quiver:'W_Throw',kama:'W_Dagger',totem:'E_Bones',beads:'Ac_Necklace'};
{const _da=drawIcoAt;drawIcoAt=function(c,key,x,y,sz,alpha){const n=r7(key),i=n!=null?IC7[n]:null;if(i==null||!IC7IMG.complete)return _da.apply(this,arguments);c.save();if(alpha!=null)c.globalAlpha*=alpha;c.imageSmoothingEnabled=false;c.drawImage(IC7IMG,(i%IC7C)*IC7T,Math.floor(i/IC7C)*IC7T,IC7T,IC7T,Math.round(x-sz/2),Math.round(y-sz/2),sz,sz);c.restore()}}
