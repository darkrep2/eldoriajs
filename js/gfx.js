'use strict';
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
/* ---- Eşya ve yetenek ikonları ---- */
function skillIcon(s,style){
 if(s.ic)return s.ic;if(s.scan)return 'attacks/gaze';if(s.revive)return 'attacks/lightbeam';if(s.heal)return 'attacks/druidstaff';
 if(s.buff&&!s.pow)return s.buff[0][0]==='taunt'?'attacks/heater-shield':s.buff[0][0]==='evade'?'attacks/tekko':'attacks/staff-elven-star';
 if(s.st&&s.st[0][0]==='poison')return 'attacks/dagger-thrown-poison-human';
 const E={fire:style==='melee'?'attacks/sword-flaming':style==='shoot'?'attacks/bow-elven-magic':'attacks/fireball',ice:'attacks/iceball',thun:'attacks/lightning',earth:'attacks/crush-wose',wind:'attacks/sand-storm',holy:style==='melee'?'attacks/sword-holy':'attacks/lightbeam',dark:style==='melee'?'attacks/warblade-red':'attacks/dark-missile'};
 if(E[s.el])return E[s.el];
 if(s.tgt==='all')return style==='shoot'?'attacks/bow-elven':style==='cast'?'attacks/magic-missile':'attacks/greatsword-orcish';
 return style==='shoot'?'attacks/bow':style==='cast'?'attacks/magic-missile':s.hits>1?'attacks/blade-curved':'attacks/sword-steel';
}
