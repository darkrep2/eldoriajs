'use strict';
/* Eldoria character runtime.
   Strict-mode classic scripts concatenated in their original execution order.
   Keep the strict directive at the top of this file. */

/* =======================================================================
   MODULE: js/features/character/creation-and-save-slots.js
   ======================================================================= */
/* =====================================================================
   Eldoria v5.8 — açılış ekranı: 5 kahraman yuvası, piksel tema, otomatik kayıt
   (main.js'den SONRA yüklenir; oradaki fonksiyonları burada değiştiririz)
   ===================================================================== */
const HSLOTS=5;
const TSPR=[];            // yuva önizleme sprite'ları
function slotMeta(s){const o=loadSave(s);if(!o)return null;return o}
function agoTxt(ts){if(!ts)return '';const d=(Date.now()-ts)/1000;if(d<90)return 'az önce';if(d<3600)return Math.round(d/60)+' dk önce';if(d<86400)return Math.round(d/3600)+' saat önce';return Math.round(d/86400)+' gün önce'}
function playTxt(sec){sec=sec||0;const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60);return h?h+' sa '+m+' dk':m+' dk'}
function firstEmpty(){for(let s=0;s<HSLOTS;s++)if(!loadSave(s))return s;return -1}
function lastPlayed(){let b=-1,bt=0;for(let s=0;s<HSLOTS;s++){const o=loadSave(s);if(o&&(o.ts||0)>=bt){bt=o.ts||0;b=s}}return b}

renderSlots=function(){
 if(CC.slot==null||CC.slot>=HSLOTS)CC.slot=0;
 let h='';
 for(let s=0;s<HSLOTS;s++){const o=slotMeta(s),sel=CC.slot===s;
  if(o){const C=CLS[o.cls],SB=o.sub&&SUB[o.sub];
   h+='<div class="hcard'+(sel?' sel':'')+'" data-act="ccslot:'+s+'" style="--cc:'+C.col+'">'+
    '<div class="hstage"><canvas class="hprev" data-slot="'+s+'" width="96" height="112"></canvas></div>'+
    '<div class="hinfo"><b class="hn">'+esc(o.name)+'</b><span class="hcl" style="color:'+C.col+'">'+C.name+(SB?' · '+SB.n:'')+'</span>'+
    '<span class="hl">Seviye <b>'+o.lvl+'</b></span><small>'+esc((ZONES[o.zone]||ZONES[0]).name)+'</small><small class="mt">'+playTxt(o.play)+' · '+agoTxt(o.ts)+'</small></div>'+
    '<button class="hdel" data-act="del:'+s+'" data-tx="Kahramanı sil">✕</button></div>'}
  else h+='<div class="hcard empty'+(sel?' sel':'')+'" data-act="ccslot:'+s+'"><div class="hstage"><span class="hplus"></span></div><div class="hinfo"><b class="hn">Boş Yuva</b><small class="mt">Yeni bir kahraman yarat</small></div></div>'}
 $('slots').innerHTML=h;
 const o=slotMeta(CC.slot);
 let act=$('tacts');if(!act){act=document.createElement('div');act.id='tacts';$('slots').after(act)}
 act.innerHTML=o?'<button class="btn gold big" data-act="load:'+CC.slot+'">Oyna — '+esc(o.name)+'</button>':'<button class="btn gold big" data-act="newgame">Yeni Kahraman Yarat</button>';
 // önizlemeler
 for(let s=0;s<HSLOTS;s++){const o2=slotMeta(s);TSPR[s]=null;if(!o2)continue;
  try{const L=heroLook({cls:o2.cls,look:o2.look,eq:o2.eq||{},sub:o2.sub});preloadLook(L).then(()=>{TSPR[s]=charSprite(L)})}catch(e){}}
};
// başlangıç seçimi: son oynanan
{const _tt=toTitle;toTitle=function(){try{saveGame()}catch(e){}try{$('toasts').innerHTML='';document.querySelectorAll('.ntr').forEach(e=>e.remove())}catch(e){}const lp=lastPlayed();CC.slot=lp>=0?lp:0;_tt.apply(this,arguments)}}
Object.assign(TITLE_ACTS,{
 ccslot:v=>{const s=+v;if(CC.slot===s&&!loadSave(s)){TITLE_ACTS.newgame();return}CC.slot=s;renderSlots()},
 load:v=>{CC.slot=+v;startGame(+v)},
 del:v=>{const s=+v,o=loadSave(s);if(!o)return;if($('slots')._del!==s){$('slots')._del=s;toast(o.name+' silinecek — onaylamak için ✕\'e tekrar bas');return}
  try{localStorage.removeItem(SAVEKEY(s))}catch(e){}$('slots')._del=null;toast(o.name+' silindi');renderSlots()},
 newgame:()=>{if(loadSave(CC.slot)){const e=firstEmpty();if(e<0){toast('Tüm yuvalar dolu. Önce bir kahramanı sil.');return}CC.slot=e}
  $('titleMain').hidden=true;$('creator').hidden=false;const t=$('ccTitle');if(t)t.textContent='Yeni Kahraman · Yuva '+(CC.slot+1);ccRefresh()},
 start:()=>{if(loadSave(CC.slot)){const e=firstEmpty();if(e<0){toast('Tüm yuvalar dolu.');return}CC.slot=e}startGame(null)},
 back:()=>{$('titleMain').hidden=false;$('creator').hidden=true;renderSlots()}
});
// yaratma ekranına başlık
{const cr=$('creator');if(cr&&!$('ccTitle')){const h=document.createElement('h2');h.id='ccTitle';h.textContent='Yeni Kahraman';cr.prepend(h)}}

// önizleme animasyonu
setInterval(()=>{if(G.scene!=='title'||$('titleMain').hidden)return;document.querySelectorAll('canvas.hprev').forEach(cv=>{const s=+cv.dataset.slot,sp=TSPR[s];const c=cv.getContext('2d');c.clearRect(0,0,cv.width,cv.height);c.imageSmoothingEnabled=false;
 c.fillStyle='#07090f';c.fillRect(18,98,60,8);c.fillStyle='#232b42';c.fillRect(20,95,56,5);c.fillStyle='#3c486a';c.fillRect(20,95,56,1);
 if(!sp)return;const sel=CC.slot===s;try{drawChar(c,sp,'walk',2,sel?Math.floor(G.t*8)%8+1:0,48,98,1.5,{})}catch(e){}})},90);

/* ---- otomatik kayıt: pencere kapanırken, arka plana geçerken ve düzenli aralıkla ---- */
addEventListener('beforeunload',()=>{try{saveGame()}catch(e){}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)try{saveGame()}catch(e){}});
setInterval(()=>{try{if(G.scene==='play')saveGame()}catch(e){}},30000);

/* ---- açılış arka planı: gece ormanı, yıldızlar, ateş böcekleri ---- */
let TITLEBG2=null;const TFLY=[];
drawTitleBg=function(c){
 const ok=['assets/w/terrain.png','assets/w/props.png'].every(u=>img(u)&&img(u).complete&&img(u).naturalWidth);
 if(!TITLEBG2&&ok){const b=mk(VW,VH),g=b.getContext('2d');g.imageSmoothingEnabled=false;const T=THM.forest,R=mulb(11);paintTerrain(g,T,0,0,VW,VH,2,91);
  const L=[];for(let i=0;i<40;i++){const y=R()<.5?R()*VH*.42:VH*.72+R()*VH*.4;L.push([T.trees[Math.floor(R()*T.trees.length)],R()*VW,y])}L.sort((a,b)=>a[2]-b[2]);for(const t of L)drawProp(g,t[0],t[1],t[2],2);
  g.fillStyle='rgba(8,12,30,.62)';g.fillRect(0,0,VW,VH);TITLEBG2=b}
 if(!TITLEBG2){c.fillStyle='#0b0e18';c.fillRect(0,0,VW,VH);return}
 c.drawImage(TITLEBG2,0,0);
 // ortada ateş ışığı
 const fl=.85+Math.sin(G.t*7)*.05+Math.sin(G.t*13)*.03,gl=c.createRadialGradient(VW/2,VH*.62,20,VW/2,VH*.62,VW*.55*fl);gl.addColorStop(0,'rgba(255,170,80,.16)');gl.addColorStop(.5,'rgba(255,120,40,.05)');gl.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gl;c.fillRect(0,0,VW,VH);
 // kenar karartma
 const v=c.createRadialGradient(VW/2,VH/2,VH*.3,VW/2,VH/2,VW*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(4,6,14,.75)');c.fillStyle=v;c.fillRect(0,0,VW,VH);
 // ateş böcekleri
 while(TFLY.length<38)TFLY.push({x:Math.random()*VW,y:Math.random()*VH,a:Math.random()*TAU,s:6+Math.random()*14,p:Math.random()*TAU});
 for(const f of TFLY){f.a+=(Math.random()-.5)*.2;f.x+=Math.cos(f.a)*f.s/60;f.y+=Math.sin(f.a)*f.s/60-.05;if(f.x<0)f.x=VW;if(f.x>VW)f.x=0;if(f.y<0)f.y=VH;if(f.y>VH)f.y=0;
  const k=.5+Math.sin(G.t*2+f.p)*.5;c.fillStyle='rgba(255,230,140,'+(.25+k*.6)+')';c.fillRect(Math.round(f.x),Math.round(f.y),2,2);if(k>.8){c.fillStyle='rgba(255,230,140,.18)';c.fillRect(Math.round(f.x)-2,Math.round(f.y)-2,6,6)}}
};

/* =====================================================================
   v6.0: KAHRAMAN ATÖLYESİ — serbest renkler (oyunda boyama), 16 saç modeli,
   7 sakal, yüz ayrıntıları, elf kulağı, el ile döndürülen önizleme, animasyonlar
   ===================================================================== */
/* ---- 1) çalışma anında boyama: taban sayfa gri tona çekilir, renkle çarpılır ---- */
function hexOk(h){return typeof h==='string'&&/^#[0-9a-f]{6}$/i.test(h)}
function tintVid(base,hex,br){if(!MAN.lpc[base]||!hexOk(hex))return base;const key='tint~'+base+'~'+hex.slice(1).toLowerCase()+'~'+br;if(MAN.lpc[key])return key;
 MAN.lpc[key]=Object.assign({},MAN.lpc[base],{f:key+'.png'});const cv=document.createElement('canvas');cv.complete=false;cv.naturalWidth=0;
 const p=loadImg(LPCSHEET(base)).then(im=>{const w=im.naturalWidth,h=im.naturalHeight;cv.width=w;cv.height=h;const c=cv.getContext('2d');
  if(br==='c'){c.drawImage(im,0,0);c.globalCompositeOperation='color';c.fillStyle=hex;c.fillRect(0,0,w,h)}else{c.filter='grayscale(1) brightness('+br+')';c.drawImage(im,0,0);c.filter='none';c.globalCompositeOperation='multiply';c.fillStyle=hex;c.fillRect(0,0,w,h)}
  c.globalCompositeOperation='destination-in';c.drawImage(im,0,0);cv.complete=true;cv.naturalWidth=w;for(const k in CHARC)if(CHARC[k].vids.includes(key))CHARC[k].cache={};return cv});
 IMG['assets/lpc/'+key+'.png']={im:cv,p};return key}
const ORIGH=['plain','messy1','long','ponytail','spiked','bob'],ORIGC=['darkbrown','blonde','black','redhead','platinum'];
const HCHEX={darkbrown:'#5f1f04',blonde:'#e0a43a',black:'#26292e',redhead:'#a02420',platinum:'#d8c896',auburn:'#924e1a',gray:'#8c8f98',white:'#ececf0',blue:'#36508c',green:'#346a3c',purple:'#6e3aa0',pink:'#cc5a8a'};
const SKINHEX={light:'#f1c6a0',amber:'#e0a56a',olive:'#c49a6c',bronze:'#a5714a',brown:'#7a4a2e',black:'#4a2c1e'};
const hexOf=(v,d)=>hexOk(v)?v:(HCHEX[v]||SKINHEX[v]||d||'#888888');
/* ---- 2) görünüm katmanları ---- */
{const _lv0=lookVids;lookVids=function(L){if(L.head)return _lv0(L);
 const v=[],sk=L.skin||'light',sx=L.sex==='f'?'headf_':'headm_';
 if(hexOk(sk)){v.push(tintVid('body_light',sk,1.08),tintVid(sx+'light',sk,1.08))}else v.push('body_'+sk,sx+sk);
 v.push(hexOk(L.eyes)?tintVid('eyes_gray',L.eyes,'c'):'eyes_'+(L.eyes||'brown'));
 const F=L.face||{};if(F.scar)v.push('face_scar');if(F.freckles)v.push('face_freckles');if(F.paint)v.push(tintVid('face_paint_platinum',hexOf(F.pc,'#b02828'),1.05));if(F.patch)v.push('face_patch');
 if(L.ears==='elf')v.push(sk==='light'?'ear_elf_light':tintVid('ear_elf_light',hexOf(sk),1.08));
 if(L.sex==='m'&&L.beard&&L.beard!=='none')v.push(tintVid('beard_'+L.beard+'_platinum',hexOf(L.bc||L.hc,'#5f1f04'),1.12));
 if(!L.hideHair&&L.hair&&L.hair!=='bald'){if(ORIGH.includes(L.hair)&&ORIGC.includes(L.hc))v.push('hair_'+L.hair+'_'+L.hc);else v.push(tintVid('hair_'+L.hair+'_platinum',hexOf(L.hc,'#5f1f04'),1.12))}
 for(const x of (L.vis||[]))if(x)v.push(x);
 return v.filter(x=>MAN.lpc[x])}}
const DYEB=[[/^c_shirt_/,'c_shirt_gray',1.75],[/^c_tabard_/,'c_tabard_white',1],[/^c_robe_/,'c_robe_white',1],[/^c_leather_/,'c_leather_brown',2.3],[/^h_hood_/,'h_hood_gray',1.75],
 [/^sh_mantal_/,'sh_mantal_gray',1.75],[/^l_pants_/,'l_pants_gray',1.75],[/^f_boots_/,'f_boots_brown',2.3],[/^f_shoes_/,'f_shoes_brown',2.3]];
const DYEOLD={brown:'#7a4a28',black:'#2a2a30',gray:'#7a7e88',white:'#e8e8ee',maroon:'#6e1e26',red:'#b8302a',forest:'#2e6a34',teal:'#2a8a8a',navy:'#22305e',blue:'#3a5ab8',purple:'#6a3a9a',yellow:'#d8b030',lavender:'#a890d8',orange:'#d87a2a'};
const dyeHex=d=>!d||d==='orig'||d==='none'?null:hexOk(d)?d:DYEOLD[d]||null;
function dyeVid2(v,hex){if(!hex)return v;for(const [re,base,br] of DYEB)if(re.test(v))return tintVid(base,hex,br);return v}
{const _hl0=heroLook;heroLook=function(p){const L=_hl0(p),lk=p.look||{};
 Object.assign(L,{beard:lk.beard,bc:lk.bc,face:lk.face,ears:lk.ears});if(lk.hair==='bald')L.hair=null;
 const d=lk.dye||{},T=dyeHex(d.top),Lg=dyeHex(d.legs),Ft=dyeHex(d.feet);
 L.vis=L.vis.map(v=>/^(c_|sh_mantal|h_hood)/.test(v)?dyeVid2(v,T):/^l_pants/.test(v)?dyeVid2(v,Lg):/^f_(boots|shoes)/.test(v)?dyeVid2(v,Ft):v);
 const cp=dyeHex(lk.cape);if(cp){L.vis=L.vis.filter(v=>!/^cape_/.test(v));L.vis.unshift(tintVid('cape_white',cp,1))}
 return L}}

/* ---- 3) seçenek verileri ---- */
const HSTY=[['plain','Düz'],['messy1','Dağınık'],['long','Uzun'],['ponytail','At Kuyruğu'],['spiked','Dikenli'],['bob','Kısa Kesim'],['buzz','Kazıma'],['mohawk','Mohikan'],
 ['bun','Tıraşlı Topuz'],['topknot','Tepe Topuzu'],['sidecut','Yan Tıraş'],['longmessy','Uzun Dağınık'],['wildlong','Asi Yele'],['ponymessy','Dağınık Kuyruk'],['puffy','Kabarık'],['bald','Kel']];
HAIRS.length=0;HSTY.forEach(h=>HAIRS.push(h[0]));HSTY.forEach(h=>HAIRN[h[0]]=h[1]);
const BRD=[['none','Yok'],['mustache','Bıyık'],['goatee','Keçi Sakal'],['sideburns','Favori'],['short','Kısa Sakal'],['full','Gür Sakal'],['long','Bilge Sakalı']];
const PAL_HAIR=['#1a1a1e','#26292e','#3b2a20','#5f1f04','#6b3a1c','#924e1a','#a02420','#c2461e','#d87a2a','#e0a43a','#e8c860','#d8c896','#f0e6c0','#ececf0','#b8bcc6','#8c8f98','#5c606a',
 '#36508c','#4a8ad8','#2a8a8a','#346a3c','#6aa83a','#6e3aa0','#a05ad0','#cc5a8a','#e88ab0','#8a1a3a'];
const PAL_EYE=['#3a7ad8','#5a3a22','#3a8a4a','#8a96a8','#2aa0a0','#9ac0e8','#d8a030','#c02a2a','#8a3ac8','#e05aa0','#1a1a22','#e8e8f0'];const EYEHEX={blue:'#3a7ad8',brown:'#5a3a22',green:'#3a8a4a',gray:'#8a96a8'};
const PAL_SKIN=['#f6d6b8','#f1c6a0','#e0a56a','#c49a6c','#a5714a','#7a4a2e','#4a2c1e','#8ab08a','#6a9a6a','#8aa0c8','#a890c8','#c8c8d0','#9a6a5a','#d8a8a8'];
const PAL_CLOTH=['#e8e8ee','#b8bcc6','#7a7e88','#3c3f48','#1e1e24','#5a3a22','#7a4a28','#a87850','#d8c090','#d8b030','#d87a2a','#b8302a','#6e1e26','#8a1a3a','#cc5a8a',
 '#6a3a9a','#a890d8','#22305e','#3a5ab8','#4a8ad8','#2a8a8a','#2e6a34','#5a8a2a','#8a9a3a'];
const NAMES={m:{a:['Al','Bran','Cor','Dar','Ed','Gar','Hal','Is','Kael','Lor','Mor','Or','Ra','Sor','Tor','Ul','Val','Wyn'],b:['dric','nar','vin','ric','mund','an','ion','ek','rath','dan','os','win','gar','en']},
 f:{a:['Ae','Bri','Ca','El','Fae','Gwe','Is','Ly','Mae','Ny','Ro','Se','Ta','Ve','Yse','Za'],b:['lara','nna','wen','ra','lith','ria','ssa','lyn','na','ndra','ra','line','th']}};
const genName=sex=>{const N=NAMES[sex]||NAMES.m,P=a=>a[Math.floor(Math.random()*a.length)];return P(N.a)+P(N.b)};
Object.assign(CC,{beard:'none',bc:null,face:{scar:0,freckles:0,paint:0,pc:'#b02828',patch:0},ears:'human',dyetop:null,dyelegs:null,dyefeet:null,cape:null,
 dir:2,anim:'walk',play:0,bg:0,tab:0,bcLink:1});
if(!hexOk(CC.hc)&&!ORIGC.includes(CC.hc))CC.hc='darkbrown';
function ccLookObj(){return{sex:CC.sex,skin:CC.skin,hair:CC.hair,hc:CC.hc,eyes:CC.eyes,beard:CC.sex==='m'?CC.beard:'none',bc:CC.bcLink?null:CC.bc,
 face:Object.assign({},CC.face),ears:CC.ears,dye:{top:CC.dyetop,legs:CC.dyelegs,feet:CC.dyefeet},cape:CC.cape}}
const CCI={};
ccLook=function(){const k=CC.cls;if(!CCI[k]){const w=genItem(1,0,'weapon',k,{wt:k==='warrior'?'sword':undefined}),c=genItem(1,0,'chest',k);c.vv=0;CCI[k]={weapon:w,chest:c}}
 return heroLook({cls:k,look:ccLookObj(),eq:{weapon:CCI[k].weapon,chest:CCI[k].chest}})};
{const _np=newPlayer;newPlayer=function(cls){const p=_np.apply(this,arguments);try{if(CCI[cls]&&p.eq){p.eq.chest=CCI[cls].chest;p.eq.weapon=CCI[cls].weapon}}catch(e){}return p}}

/* ---- 4) arayüz ---- */
const ANIMS=[['walk','Dur'],['walkp','Yürü'],['slash','Kılıç'],['thrust','Mızrak'],['spell','Büyü'],['shoot','Ok']];
const CBG=[['Gece','#151b2b','#1f2740'],['Orman','#1d3324','#2a4a30'],['Zindan','#1e1e24','#2e2e36'],['Çöl','#4a3a24','#6a5434'],['Kar','#5a6478','#8a96aa']];
const swatches=(act,pal,cur,extra)=>(extra||'')+pal.map(h=>'<button class="chip sw'+(cur&&cur.toLowerCase()===h?' sel':'')+'" data-act="'+act+':'+h+'" style="background:'+h+'"></button>').join('')+
 '<label class="chip sw cust" data-tx="Özel renk" style="background:'+(hexOk(cur)?cur:'#151b2b')+'"><input type="color" data-cc="'+act+'" value="'+(hexOk(cur)?cur:'#808080')+'">✎</label>';
function ccTabHTML(t){const sel=(a,b)=>a===b?' sel':'';
 if(t===0){return '<div class="ccrow"><span>Sınıf</span><div class="clsgrid">'+Object.keys(CLS).map(k=>{const C=CLS[k];return '<button class="clsc'+sel(CC.cls,k)+'" data-act="cccls:'+k+'" style="--cc:'+C.col+'"><b>'+C.name+'</b><small>'+C.res+' · '+({str:'Güç',agi:'Çeviklik',int:'Zeka',vit:'Dayanıklılık'}[C.primary]||'')+'</small></button>'}).join('')+'</div><p id="ccDesc">'+esc(CLS[CC.cls].desc||'')+'</p></div>'+
  '<div class="ccrow"><span>Cinsiyet</span>'+[['m','Erkek'],['f','Kadın']].map(([k,n])=>'<button class="chip'+sel(CC.sex,k)+'" data-act="ccsex:'+k+'">'+n+'</button>').join('')+'</div>'+
  '<div class="ccrow"><span>İsim</span><div class="nmrow"><input id="pName" type="text" maxlength="16" value="'+esc(CC.name||'Kahraman')+'" aria-label="Karakter adı"><button class="chip" data-act="ccname">⟳ İsim öner</button></div></div>'}
 if(t===1){return '<div class="ccrow"><span>Ten</span>'+swatches('ccskinx',PAL_SKIN,hexOk(CC.skin)?CC.skin:SKINHEX[CC.skin])+'</div>'+
  '<div class="ccrow"><span>Göz</span>'+swatches('cceyex',PAL_EYE,hexOk(CC.eyes)?CC.eyes:EYEHEX[CC.eyes])+'</div>'+
  '<div class="ccrow"><span>Kulak</span>'+[['human','İnsan'],['elf','Sivri (Elf)']].map(([k,n])=>'<button class="chip'+sel(CC.ears,k)+'" data-act="ccears:'+k+'">'+n+'</button>').join('')+'</div>'+
  '<div class="ccrow"><span>Yüz Ayrıntıları</span>'+[['scar','Yara İzi'],['freckles','Çil'],['paint','Savaş Boyası'],['patch','Göz Bandı']].map(([k,n])=>'<button class="chip tg'+(CC.face[k]?' sel':'')+'" data-act="ccface:'+k+'">'+n+'</button>').join('')+'</div>'+
  (CC.face.paint?'<div class="ccrow"><span>Boya Rengi</span>'+swatches('ccpc',PAL_CLOTH,CC.face.pc)+'</div>':'')}
 if(t===2){return '<div class="ccrow"><span>Saç Modeli</span><div class="hgrid">'+HSTY.map(([k,n])=>'<button class="chip'+sel(CC.hair,k)+'" data-act="cchair:'+k+'">'+n+'</button>').join('')+'</div></div>'+
  '<div class="ccrow"><span>Saç Rengi</span>'+swatches('cchcx',PAL_HAIR,hexOf(CC.hc))+'</div>'+
  (CC.sex==='m'?'<div class="ccrow"><span>Sakal / Bıyık</span>'+BRD.map(([k,n])=>'<button class="chip'+sel(CC.beard,k)+'" data-act="ccbeard:'+k+'">'+n+'</button>').join('')+'</div>'+
   (CC.beard!=='none'?'<div class="ccrow"><span>Sakal Rengi</span>'+swatches('ccbcx',PAL_HAIR,CC.bcLink?null:CC.bc,'<button class="chip'+(CC.bcLink?' sel':'')+'" data-act="ccbclink">Saçla aynı</button>')+'</div>':''):'')}
 const none=(act,cur,l)=>'<button class="chip'+(cur?'':' sel')+'" data-act="'+act+':-">'+l+'</button>';
 return '<div class="ccrow"><span>Üst Giysi</span>'+swatches('ccdyetop',PAL_CLOTH,CC.dyetop,none('ccdyetop',CC.dyetop,'Doğal'))+'</div>'+
  '<div class="ccrow"><span>Pantolon</span>'+swatches('ccdyelegs',PAL_CLOTH,CC.dyelegs,none('ccdyelegs',CC.dyelegs,'Doğal'))+'</div>'+
  '<div class="ccrow"><span>Ayakkabı / Çizme</span>'+swatches('ccdyefeet',PAL_CLOTH,CC.dyefeet,none('ccdyefeet',CC.dyefeet,'Doğal'))+'</div>'+
  '<div class="ccrow"><span>Pelerin</span>'+swatches('cccape',PAL_CLOTH,CC.cape,none('cccape',CC.cape,'Yok'))+'</div>'}
buildCreator=function(){const cr=$('creator');if(!cr)return;
 if(!cr._v6){cr._v6=1;cr.innerHTML='<h2 id="ccTitle">Yeni Kahraman</h2>'+
  '<div class="ccleft"><div class="ccstage"><canvas id="ccPrev" width="300" height="340"></canvas></div>'+
  '<div class="ccctl"><button class="btn sm" data-act="ccrot:1" data-tx="Sola döndür">◀</button><span id="ccDirN"></span><button class="btn sm" data-act="ccrot:-1" data-tx="Sağa döndür">▶</button></div>'+
  '<div class="ccanim">'+ANIMS.map(([k,n])=>'<button class="chip" data-act="ccanim:'+k+'">'+n+'</button>').join('')+'</div>'+
  '<div class="ccbg">'+CBG.map((b,i)=>'<button class="chip sw" data-act="ccbg:'+i+'" data-tx="'+b[0]+'" style="background:'+b[2]+'"></button>').join('')+'</div></div>'+
  '<div class="ccright"><div class="cctabs">'+['Kimlik','Yüz','Saç ve Sakal','Kıyafet'].map((n,i)=>'<button class="tab" data-act="cctab:'+i+'">'+n+'</button>').join('')+
  '<button class="chip rnd" data-act="ccrand" data-tx="Her şeyi rastgele seç">⟳ Rastgele</button></div><div id="ccPage"></div>'+
  '<div class="acts"><button class="btn" data-act="start">Maceraya Başla</button><button class="btn ghost" data-act="back">Geri</button></div></div>'}
 const nm=$('pName');if(nm)CC.name=nm.value;
 $('ccPage').innerHTML=ccTabHTML(CC.tab);
 cr.querySelectorAll('.cctabs .tab').forEach((b,i)=>b.classList.toggle('on',i===CC.tab));
 cr.querySelectorAll('.ccanim .chip').forEach(b=>b.classList.toggle('sel',b.dataset.act==='ccanim:'+CC.anim));
 cr.querySelectorAll('.ccbg .chip').forEach(b=>b.classList.toggle('sel',b.dataset.act==='ccbg:'+CC.bg));
 const pn=$('pName');if(pn)pn.oninput=()=>{CC.name=pn.value};const DN=['Arkadan','Soldan','Önden','Sağdan'];$('ccDirN').textContent=DN[CC.dir];
 cr.querySelectorAll('input[type=color][data-cc]').forEach(inp=>{inp.oninput=()=>{CC._live=1;TITLE_ACTS[inp.dataset.cc](inp.value)};inp.onchange=()=>{CC._live=0;TITLE_ACTS[inp.dataset.cc](inp.value)}});
};
ccRefresh=async function(){const L=ccLook();await preloadLook(L);CCPREV=charSprite(L);await Promise.all(lookVids(L).map(v=>IMG[LPCSHEET(v)]&&IMG[LPCSHEET(v)].p));CCPREV=charSprite(L);if(!CC._live)buildCreator()};
const reb=()=>{ccRefresh()};
Object.assign(TITLE_ACTS,{
 cccls:v=>{CC.cls=v;reb()},cceyex:v=>{const n=Object.keys(EYEHEX).find(k=>EYEHEX[k]===v);CC.eyes=n||v;reb()},ccsex:v=>{CC.sex=v;if(v==='f'){CC.beard='none';if(CC.hair==='bald')CC.hair='long'}reb()},cceyes:v=>{CC.eyes=v;reb()},ccears:v=>{CC.ears=v;reb()},
 ccskinx:v=>{const n=Object.keys(SKINHEX).find(k=>SKINHEX[k]===v);CC.skin=n||v;reb()},
 cchair:v=>{CC.hair=v;reb()},cchcx:v=>{const n=ORIGC.find(k=>HCHEX[k]===v);CC.hc=n||v;reb()},
 ccbeard:v=>{CC.beard=v;reb()},ccbcx:v=>{CC.bc=v;CC.bcLink=0;reb()},ccbclink:()=>{CC.bcLink=1;reb()},
 ccface:v=>{CC.face[v]=CC.face[v]?0:1;reb()},ccpc:v=>{CC.face.pc=v;reb()},
 ccdyetop:v=>{CC.dyetop=v==='-'?null:v;reb()},ccdyelegs:v=>{CC.dyelegs=v==='-'?null:v;reb()},ccdyefeet:v=>{CC.dyefeet=v==='-'?null:v;reb()},cccape:v=>{CC.cape=v==='-'?null:v;reb()},
 cctab:v=>{CC.tab=+v;buildCreator()},ccrot:v=>{CC.dir=((CC.dir+(+v))%4+4)%4;buildCreator()},ccanim:v=>{CC.anim=v;CC.at=G.t;buildCreator()},ccbg:v=>{CC.bg=+v;buildCreator()},
 ccname:()=>{CC.name=genName(CC.sex);const n=$('pName');if(n)n.value=CC.name},
 ccrand:()=>{const P=a=>a[Math.floor(Math.random()*a.length)];CC.sex=P(['m','f']);CC.cls=P(Object.keys(CLS));
  CC.skin=Math.random()<.85?P(Object.keys(SKINHEX)):P(PAL_SKIN);CC.eyes=Math.random()<.8?P(['blue','brown','green','gray']):P(PAL_EYE);CC.ears=Math.random()<.25?'elf':'human';
  CC.hair=P(HAIRS.filter(h=>h!=='bald'||CC.sex==='m'));CC.hc=Math.random()<.5?P(ORIGC):P(PAL_HAIR);
  CC.beard=CC.sex==='m'?P(BRD)[0]:'none';CC.bcLink=1;CC.face={scar:+(Math.random()<.2),freckles:+(Math.random()<.25),paint:+(Math.random()<.15),pc:P(PAL_CLOTH),patch:+(Math.random()<.08)};
  CC.dyetop=Math.random()<.8?P(PAL_CLOTH):null;CC.dyelegs=Math.random()<.7?P(PAL_CLOTH):null;CC.dyefeet=Math.random()<.5?P(PAL_CLOTH.slice(3,9)):null;CC.cape=Math.random()<.45?P(PAL_CLOTH):null;
  CC.name=genName(CC.sex);reb()},
 newgame:()=>{if(loadSave(CC.slot)){const e=firstEmpty();if(e<0){toast('Tüm yuvalar dolu. Önce bir kahramanı sil.');return}CC.slot=e}
  $('titleMain').hidden=true;$('creator').hidden=false;CC.name=CC.name||'Kahraman';buildCreator();const t=$('ccTitle');if(t)t.textContent='Yeni Kahraman · Yuva '+(CC.slot+1);ccRefresh()}
});
// önizleme çizimi (main.js döngüsü yerine)
function ccDraw(){const cv=$('ccPrev');if(!cv||$('creator').hidden||G.scene!=='title')return;const c=cv.getContext('2d'),W=cv.width,H=cv.height,B=CBG[CC.bg]||CBG[0];c.imageSmoothingEnabled=false;
 c.fillStyle=B[1];c.fillRect(0,0,W,H);c.fillStyle=B[2];for(let y=H-90;y<H;y+=10)for(let x=(y/10%2)*10;x<W;x+=20)c.fillRect(x,y,10,10);
 c.fillStyle="rgba(0,0,0,.35)";c.fillRect(W/2-64,H-46,128,12);
 if(!CCPREV)return;let anim=CC.anim,fr=0;const t=G.t-(CC.at||0);
 if(anim==='walk')fr=0;else if(anim==='walkp'){anim='walk';fr=Math.floor(G.t*9)%8+1}else{const A=ANIM[anim];fr=Math.floor(t*10)%(A.n+4);if(fr>=A.n)fr=0}
 drawChar(c,CCPREV,anim,CC.dir,fr,W/2,H-40,4.4,{})}
setInterval(ccDraw,50);

/* =======================================================================
   MODULE: js/features/character/settings-and-wardrobe.js
   ======================================================================= */
/* =====================================================================
   Eldoria v6.1 — ayarlar, açılış sahnesi + ana menü, kask göster/gizle,
   gardırop (transmog), indirilen LPC katmanlarıyla zengin kahraman atölyesi
   ===================================================================== */
const HAS_DL=typeof LPCDL!=='undefined';
const DLC=HAS_DL?LPCDL:{};
const dlOf=t=>Object.keys(DLC).filter(k=>(Array.isArray(t)?t:[t]).includes(DLC[k].t));

/* ---------------- 1) AYARLAR ---------------- */
const SETD={music:AUD.vol.music,sfx:AUD.vol.sfx,mute:AUD.muted,zoom:1.25,ui:1,shake:1,helm:1,intro:1,wfx:1,dmgn:1};
let SET=Object.assign({},SETD);try{Object.assign(SET,JSON.parse(localStorage.getItem('eld_settings')||'{}'))}catch(e){}
function setSave(){try{localStorage.setItem('eld_settings',JSON.stringify(SET))}catch(e){}}
function setApply(){AUD.vol.music=+SET.music;AUD.vol.sfx=+SET.sfx;if(AUD.cur)AUD.cur.volume=AUD.muted?0:AUD.vol.music;saveAudio();
 ZOOM=+SET.zoom||1.25;const u=$('ui');if(u)u.style.fontSize='max(8px,calc(.86cqw * '+(+SET.ui||1)+'))'}
setApply();
// ekran sarsıntısı ayarı: G.shake her karede ölçeklenir
setInterval(()=>{if(!+SET.shake)G.shake=0},50);
function setHTML(){const r=(id,l,min,max,st,v,fmt)=>'<div class="srow"><span>'+l+'</span><input type="range" min="'+min+'" max="'+max+'" step="'+st+'" value="'+v+'" data-set="'+id+'"><b id="sv_'+id+'">'+(fmt?fmt(v):v)+'</b></div>';
 const t=(id,l,v)=>'<div class="srow"><span>'+l+'</span><button class="chip'+(v?' sel':'')+'" data-act="settog:'+id+'">'+(v?'Açık':'Kapalı')+'</button></div>';
 const pc=v=>Math.round(v*100)+'%';
 return '<div class="sgrp"><h5>Ses</h5>'+r('music','Müzik',0,1,.05,SET.music,pc)+r('sfx','Efektler',0,1,.05,SET.sfx,pc)+t('mute','Tüm sesler',!AUD.muted)+'</div>'+
  '<div class="sgrp"><h5>Görüntü</h5>'+r('zoom','Kamera yakınlığı',1,1.6,.05,SET.zoom,v=>(+v).toFixed(2)+'×')+r('ui','Arayüz boyutu',.8,1.3,.05,SET.ui,pc)+t('shake','Ekran sarsıntısı',+SET.shake)+t('wfx','Hava efektleri',wxOn())+
  '<div class="srow"><span>Tam ekran</span><button class="chip" data-act="fullscr">'+(document.fullscreenElement?'Çık':'Geç')+'</button></div></div>'+
  '<div class="sgrp"><h5>Oyun</h5>'+t('helm','Kaskı göster',+SET.helm)+t('intro','Açılış sahnesi',+SET.intro)+'</div>'}
function openSettings(){let p=$('pSet');if(!p){p=document.createElement('div');p.id='pSet';p.className='panel';$('ui').appendChild(p)}
 p.innerHTML='<h3>Ayarlar<button class="xbtn" data-act="close:pSet">✕</button></h3><div class="sbody">'+setHTML()+'</div>';p.classList.add('open');
 p.querySelectorAll('input[data-set]').forEach(i=>i.oninput=()=>{SET[i.dataset.set]=+i.value;const b=$('sv_'+i.dataset.set);if(b)b.textContent=i.dataset.set==='zoom'?(+i.value).toFixed(2)+'×':Math.round(i.value*100)+'%';setApply();setSave()})}

/* ---------------- 2) KASK + GARDIROP: görünüm katmanı ---------------- */
const HELMX=/^x_hat_helmet_|^x_hat_hood|^x_hat_helmet_mail|^x_hat_visor/;
const WSLOT={helm:'Başlık',hacc:'Başlık Süsü',chest:'Gövde',over:'Üstlük',shoulder:'Omuz',gloves:'Eller',belt:'Kemer',legs:'Bacak',boots:'Ayak',cape:'Pelerin',neck:'Boyun',weapon:'Silah',offhand:'Kalkan',back:'Sırt'};
const WTYPES={helm:['hat','bandana','headcover'],hacc:['visor','accessory','hat_accessory','hat_trim'],chest:['clothes','armour','chainmail','dress'],over:['vest','jacket'],shoulder:['shoulders','bauldron'],
 gloves:['gloves','bracers','arms'],belt:['belt','sash'],legs:['legs'],boots:['shoes'],cape:['cape'],neck:['necklace','neck'],weapon:['weapon','weapon_magic_crystal'],offhand:['shield'],back:['wings','tail']};
const ITEMSLOT=['helm','chest','legs','boots','gloves','weapon','offhand'];
function xTint(k,c){return c&&hexOk(c)?tintVid(k,c,1.25):k}
function wVids(o){if(!o||o.hide)return [];if(o.k)return [xTint(o.k,o.c)];return (o.vids||[]).slice()}
function weaponCat(k){if(/magic/.test(k))return 'cast';if(/ranged/.test(k))return 'shoot';return 'melee'}
{const _hl1=heroLook;heroLook=function(p){const L=_hl1(p),T=p.tmog||{},sex=p.look&&p.look.sex;
 // eşyaya bağlı yuvalar
 for(const s of ITEMSLOT){const o=T[s];if(!o)continue;const orig=visFor(p.eq&&p.eq[s],sex);L.vis=L.vis.filter(v=>!orig.includes(v)&&!orig.some(x=>v.indexOf('~'+x+'~')>=0));
  if(s==='chest')L.vis=L.vis.filter(v=>!/^c_(shirt|robe)_brown$/.test(v));if(s==='legs')L.vis=L.vis.filter(v=>v!=='l_pants_brown');if(s==='boots')L.vis=L.vis.filter(v=>v!=='f_shoes_brown');
  L.vis.push(...wVids(o))}
 // kozmetik yuvalar
 for(const s of ['hacc','over','shoulder','belt','neck','back']){const o=T[s];if(o)L.vis.push(...wVids(o))}
 if(T.cape){L.vis=L.vis.filter(v=>!/^cape_|tint~cape_|^x_cape/.test(v));L.vis.unshift(...wVids(T.cape))}
 // kask görünümü
 const helmHidden=p.showHelm===false||!+SET.helm;
 if(helmHidden){const hv=visFor(p.eq&&p.eq.helm,sex).concat(T.helm?wVids(T.helm):[]);L.vis=L.vis.filter(v=>!hv.includes(v)&&!/^x_hat_|tint~x_hat_|^h_/.test(v)&&!/^x_hat_visor|^x_hat_accessory/.test(v));L.hideHair=false}
 else if(L.vis.some(v=>HELMX.test(v.replace(/^tint~/,''))))L.hideHair=true;
 else if(T.helm&&!T.helm.hide&&T.helm.k)L.hideHair=false;
 if(T.helm&&T.helm.hide)L.hideHair=false;
 return L}}

/* koleksiyon: kuşanılan/çantadaki eşyaların görünümleri kaydedilir */
function wCollect(p){if(!p)return;p.wcol=p.wcol||{};for(const it of p.bag.concat(Object.values(p.eq||{}))){if(!it||!ITEMSLOT.includes(it.slot))continue;const v=visFor(it,p.look.sex);if(!v.length)continue;
 const sig=v.join('+');const L=p.wcol[it.slot]=p.wcol[it.slot]||[];if(!L.some(x=>x.s===sig))L.push({s:sig,vids:v,n:it.base||it.name})}}
setInterval(()=>{try{if(G.scene==='play'&&G.p)wCollect(G.p)}catch(e){}},3000);
if(!SAVEF.includes('tmog'))SAVEF.push('tmog','wcol','wunl','showHelm');

/* ---------------- 3) GARDIROP PANELİ ---------------- */
const WSETS=[
 ['Kuzey Akıncısı','#7a5a3a',{helm:'x_hat_helmet_barbarian_viking',chest:'x_torso_armour_leather',shoulder:'x_shoulders_pauldrons',legs:'x_legs_pantaloons',boots:'x_feet_boots_fold',cape:'x_cape_tattered',belt:'x_belt_leather'}],
 ['Lejyon Yüzbaşısı','#a83030',{helm:'x_hat_helmet_legion',hacc:'x_hat_accessory_plumage_legion',chest:'x_torso_armour_legion',shoulder:'x_shoulders_legion',legs:'x_legs_skirts_legion',boots:'x_feet_sandals',cape:'x_cape_solid'}],
 ['Ak Şövalye','#d8d8e0',{helm:'x_hat_helmet_greathelm',chest:'x_torso_armour_plate',gloves:'x_arms_armour',shoulder:'x_shoulders_pauldrons',legs:'x_legs_armour',boots:'x_feet_armour',cape:'x_cape_solid'}],
 ['Haçlı Muhafız','#e8e8ee',{helm:'x_hat_helmet_sugarloaf',over:'x_torso_jacket_tabard',chest:'x_torso_chainmail',legs:'x_legs_hose',boots:'x_feet_boots_rim',offhand:'x_shield_crusader'}],
 ['Gök Büyücüsü','#3a4a9a',{helm:'x_hat_magic_celestial',hacc:'x_hat_magic_celestial_trim',chest:'x_torso_clothes_robe',belt:'x_belt_mage',boots:'x_feet_slippers',neck:'x_neck_necklace_chain'}],
 ['Orman Gezgini','#3a6a3a',{helm:'x_hat_hood_cloth',chest:'x_torso_armour_leather',over:'x_torso_clothes_vest',legs:'x_legs_leggings',boots:'x_feet_boots_basic',cape:'x_cape_solid',gloves:'x_arms_bracers'}],
 ['Korsan Kaptan','#2a2a3a',{helm:'x_hat_tricorne_captain',hacc:'x_hat_tricorne_captain_trim',chest:'x_torso_clothes_longsleeve_laced',over:'x_torso_jacket_frock',legs:'x_legs_pantaloons',boots:'x_feet_boots_rim',belt:'x_belt_sash'}],
 ['Yol Haydudu','#5a3a22',{helm:'x_hat_bandana',chest:'x_torso_clothes_sleeveless_laced',over:'x_torso_clothes_vest_open',legs:'x_legs_widepants',boots:'x_feet_shoes_ghillies',belt:'x_belt_loose'}],
 ['Kraliyet Varisi','#6a2a8a',{helm:'x_hat_formal_crown',chest:'x_torso_clothes_longsleeve_formal',over:'x_torso_jacket_collared',legs:'x_legs_formal',boots:'x_feet_boots_revised',cape:'x_cape_solid',neck:'x_neck_capeclip'}],
 ['Kara Muhafız','#2a2a30',{helm:'x_hat_helmet_close',hacc:'x_hat_visor_slit',chest:'x_torso_armour_plate',shoulder:'x_bauldron',gloves:'x_arms_gloves',legs:'x_legs_armour',boots:'x_feet_armour',cape:'x_cape_tattered'}],
 ['Barbar Reisi','#8a4a2a',{helm:'x_hat_helmet_horned',chest:'x_torso_clothes_sleeveless2',shoulder:'x_shoulders_mantal',legs:'x_legs_pantaloons',boots:'x_feet_boots_fold',belt:'x_belt_double'}],
 ['Gece Avcısı','#1e2430',{helm:'x_hat_hood_sack_cloth',chest:'x_torso_clothes_longsleeve2',over:'x_torso_jacket_trench',legs:'x_legs_leggings2',boots:'x_feet_boots_rim',gloves:'x_arms_gloves',cape:'x_cape_tattered'}]
].filter(s=>HAS_DL&&Object.values(s[2]).every(k=>MAN.lpc[k]));
let WCOST=k=>{const t=(DLC[k]||{}).t;return ({armour:600,chainmail:450,wings:1500,tail:800,hat:350,shoulders:400,bauldron:400,shield:450,weapon:500,weapon_magic_crystal:500,cape:300,jacket:300}[t]||150)};
const W={slot:'sets',dir:2,c:null};
const TRD=[['Sack Cloth Hood','Çuval Kukuleta'],['Bordered Bandana','Kenarlı Bandana'],['Pirate Bandana','Korsan Bandanası'],['Thick Headband','Kalın Saç Bandı'],['Tied Headband','Bağlı Saç Bandı'],['Formal Bowler Hat','Melon Şapka'],['Formal Tophat','Silindir Şapka'],
 ['Celestial Wizard Moon Hat Second Color','Ay Büyücü Şapkası Süsü'],['Celestial Wizard Hat Second Color','Göksel Büyücü Şapkası Süsü'],['Celestial Wizard Moon Hat','Ay Büyücü Şapkası'],['Celestial Wizard Hat','Göksel Büyücü Şapkası'],['Wizard Hat Base','Büyücü Şapkası'],['Wizard Hat Belt','Büyücü Şapka Kuşağı'],['Large Hat','Geniş Şapka'],
 ['Tricorne Captain Trim','Kaptan Şapkası Süsü'],['Tricorne Lieutenant Trim','Teğmen Şapkası Süsü'],['Tricorne Captain','Kaptan Şapkası'],['Tricorne Lieutenant','Teğmen Şapkası'],['Tricorne Stitching','Üç Köşeli Dikiş'],['Tricorne Thatching','Üç Köşeli Örgü'],['Tricorne','Üç Köşeli Şapka'],
 ['Bonnie Alt Tilt','Eğik Bere'],['Bonnie Center Trim','Bere Süsü'],['Bonnie feather','Bere Tüyü'],['Cavalier feather','Süvari Tüyü'],['Leather Cap Feather','Deri Kasket Tüyü'],['Bonnie','Bere'],['Cavalier','Süvari Şapkası'],['Leather Cap','Deri Kasket'],
 ['Simple sugarloaf helm','Sade Şekerkülah'],['Sugarloaf greathelm','Şekerkülah Miğfer'],['Viking spangenhelm','Viking Miğferi'],['Barbarian Viking','Barbar Viking'],['Barbarian nasal','Burunluklu Barbar'],['Simple barbuta','Sade Barbuta'],['Round bascinet','Yuvarlak Baskinet'],
 ['Simple Armet','Sade Armet'],['Horned helmet','Boynuzlu Miğfer'],['Kettle helm','Kazan Miğfer'],['Nasal helm','Burunluklu Miğfer'],['Norman helm','Norman Miğferi'],['Pointed helm','Sivri Miğfer'],['Close helm','Kapalı Miğfer'],['Xeon helmet','Xeon Miğferi'],
 ['Greathelm','Büyük Miğfer'],['Flattop','Düz Tepeli Miğfer'],['Spangenhelm','Spangenhelm'],['Barbarian','Barbar Miğferi'],['Bascinet','Baskinet'],['Maximus','Maximus'],['Morion','Morion'],['Legion','Lejyon'],['Crown','Taç'],['Tiara','Diadem'],['Hood','Kukuleta'],['Kerchief','Yazma'],['Mail','Zincir Başlık'],
 ['Narrow grated visor','Dar Izgaralı Vizör'],['Grated visor','Izgaralı Vizör'],['Horned visor','Boynuzlu Vizör'],['Pigface visor raised','Domuz Burunlu Vizör (açık)'],['Pigface visor','Domuz Burunlu Vizör'],['Round visor raised','Yuvarlak Vizör (açık)'],['Round visor','Yuvarlak Vizör'],['Narrow slit visor','Dar Yarıklı Vizör'],['Slit visor','Yarıklı Vizör'],
 ['Centurion Crest','Yüzbaşı İbiği'],['Crest','İbik'],['Legion Plumage','Lejyon Sorguç'],['Centurion Plumage','Yüzbaşı Sorguç'],['Plumage','Sorguç'],['Downward Horns','Aşağı Boynuz'],['Upward Horns','Yukarı Boynuz'],['Short Horns','Kısa Boynuz'],['Helmet wings','Miğfer Kanatları'],
 ['Collared coat','Yakalı Ceket'],['Frock coat','Redingot'],['Trench coat','Uzun Palto'],['Tabard','Armalı Cüppe'],['Chainmail','Zincir Zırh'],['Plate','Plaka Zırh'],['Leather','Deri Zırh'],['Armour','Zırh'],
 ['Pauldrons','Omuzluk'],['Mantal','Pelerinli Omuz'],['Epaulets','Apolet'],['Bauldron','Ağır Omuzluk'],['Gloves','Eldiven'],['Bracers','Bileklik'],
 ['Formal Belt','Resmi Kemer'],['Mage Belt','Büyücü Kemeri'],['Belly belt','Bel Kemeri'],['Double Belt','Çift Kemer'],['Leather Belt Alt','Deri Kemer 2'],['Loose Belt','Gevşek Kemer'],['Robe Belt','Cübbe Kuşağı'],['Leather Belt','Deri Kemer'],['Waistband','Bel Bandı'],['Narrow sash','Dar Kuşak'],['Sash','Kuşak'],['Obi','Obi'],
 ['Large Beaded Necklace','Büyük Boncuklu Kolye'],['Small Beaded Necklace','Küçük Boncuklu Kolye'],['Chain Necklace','Zincir Kolye'],['Simple Necklace','Sade Kolye'],['Necklace','Kolye'],['Scarf','Atkı'],['Cape Clip','Pelerin Tokası'],['Cape Tie','Pelerin Bağı'],
 ['Hose','Dar Pantolon'],['Leggings 2','Tayt 2'],['Leggings','Tayt'],['Cuffed Pants','Paçalı Pantolon'],['Wide pants','Bol Pantolon'],['Formal Pants','Resmi Pantolon'],['Long Pants','Uzun Pantolon'],['Pantaloons','Şalvar'],['Pants','Pantolon'],['Short Shorts','Kısa Şort'],['Shorts','Şort'],
 ['Belle skirt','Kabarık Etek'],['Straight skirt','Düz Etek'],['Slit skirt','Yırtmaçlı Etek'],['Legion skirt','Lejyon Eteği'],['Plain skirt','Sade Etek'],
 ['Folded Rim Boots','Katlamalı Çizme'],['Rimmed Boots','Kenarlı Çizme'],['Basic Boots','Çizme'],['Revised Boots','Uzun Çizme'],['Basic Shoes','Ayakkabı'],['Revised Shoes','Deri Ayakkabı'],['Sara Shoes','Sara Ayakkabısı'],['Ghillies','Bağcıklı Ayakkabı'],['Slippers','Terlik'],['Sandals','Sandalet'],
 ['Round Shield','Yuvarlak Kalkan'],['Revised Heater Shield Base','Üçgen Kalkan 2'],['Heater Shield Base','Üçgen Kalkan'],['Spartan Shield','Spartalı Kalkanı'],['Plus shield','Artı Kalkan'],['Crusader shield','Haçlı Kalkanı'],['Two engrailed shield','Dişli Kalkan'],['Scutum shield','Lejyoner Kalkanı'],
 ['Arming Sword','Şövalye Kılıcı'],['Longsword alt','Uzun Kılıç 2'],['Longsword','Uzun Kılıç'],['Glowsword','Işık Kılıcı'],['Katana','Katana'],['Rapier','Meç'],['Scimitar','Eğri Kılıç'],['Saber','Pala'],['Dagger','Hançer'],['Flail','Gürz'],['Waraxe','Savaş Baltası'],['Mace','Topuz'],
 ['Dragon spear','Ejder Mızrağı'],['Long spear','Uzun Mızrak'],['Trident','Üç Dişli Mızrak'],['Spear','Mızrak'],['Scythe','Tırpan'],['Halberd','Teber'],['Cane','Baston'],['Diamond staff','Elmas Asa'],['Loop staff','Halkalı Asa'],['Gnarled staff','Budaklı Asa'],['S staff','Yılan Asa'],['Simple staff','Sade Asa'],['Wand','Değnek'],['Crystal','Kristal Asa'],
 ['Great','Büyük Yay'],['Normal','Yay'],['Recurve','Kıvrık Yay'],['Crossbow','Arbalet'],['Solid','Düz Pelerin'],['Tattered','Yırtık Pelerin'],['Bandana','Bandana']];
const TRM=Object.fromEntries(TRD);
function trName(k){const n=(DLC[k]&&DLC[k].n)||k;if(TRM[n])return TRM[n];if(BACKTR&&BACKTR[k])return BACKTR[k];const t=DLC[k]&&DLC[k].t;if(['clothes','vest','dress'].includes(t)&&typeof TOPTR==='function')return TOPTR(k);return n.replace(/^(Basic|Revised|Original)\s+/,'')}
function wardHTML(){const p=G.p,T=p.tmog||{};
 const slots=['sets'].concat(Object.keys(WSLOT));
 let h='<div class="wleft"><div class="ccstage"><canvas id="wPrev" width="260" height="300"></canvas></div><div class="ccctl"><button class="btn sm" data-act="wrot:1">◀</button><span>Önizleme</span><button class="btn sm" data-act="wrot:-1">▶</button></div>'+
  '<div class="wtg"><button class="chip'+(p.showHelm===false?'':' sel')+'" data-act="helmtog">Kask '+(p.showHelm===false?'gizli':'görünür')+'</button><button class="chip" data-act="wreset">Tümünü sıfırla</button></div></div>';
 h+='<div class="wmid">'+slots.map(s=>'<button class="wslot'+(W.slot===s?' on':'')+'" data-act="wslot:'+s+'"><b>'+(s==='sets'?'Hazır Setler':WSLOT[s])+'</b><small>'+(s==='sets'?WSETS.length+' set':T[s]?(T[s].hide?'gizli':esc(T[s].n||'')):'—')+'</small></button>').join('')+'</div>';
 h+='<div class="wright">';
 if(W.slot==='sets'){h+='<h5>Hazır Setler</h5><div class="wgrid">'+WSETS.map((S,i)=>{const ks=Object.values(S[2]),have=ks.filter(k=>(p.wunl||{})[k]).length;
   return '<button class="wcard set'+(have?'':' lock')+'" data-act="wset:'+i+'" style="--wc:'+S[1]+'"><b>'+S[0]+'</b><small>'+(have>=ks.length?'tamamlandı':have+' / '+ks.length+' parça bulundu')+'</small><i class="wbar"><i style="width:'+(have/ks.length*100)+'%"></i></i></button>'}).join('')+'</div>'}
 else{const s=W.slot,o=T[s];
  h+='<h5>'+WSLOT[s]+'</h5><div class="wgrid">'+'<button class="wcard'+(!o?' sel':'')+'" data-act="wpick:-"><b>Kendi görünümü</b><small>kuşandığın eşya</small></button>'+
   '<button class="wcard'+(o&&o.hide?' sel':'')+'" data-act="wpick:hide"><b>Gizle</b><small>görünmez</small></button>';
  for(const [i,c] of ((p.wcol||{})[s]||[]).entries())h+='<button class="wcard col'+(o&&o.s===c.s?' sel':'')+'" data-act="wpick:c'+i+'"><b>'+esc(c.n)+'</b><small>koleksiyon</small></button>';
  for(const k of dlOf(WTYPES[s])){if(s==='weapon'&&weaponCat(k)!==(CLS[p.cls].style||'melee'))continue;const un=(p.wunl||{})[k],shopOnly=/^(wings|tail)$/.test((LPCDL[k]||{}).t);
   h+='<button class="wcard'+(o&&o.k===k?' sel':'')+(un?'':' lock')+'" data-act="wpick:x'+k+'"><b>'+(un?esc(trName(k)):'???')+'</b><small>'+(un?'açık':shopOnly?'Tüccarda · '+fmtN(WCOST(k))+' altın':'henüz bulunmadı')+'</small></button>'}
  h+='</div>';
  if(o&&o.k)h+='<h5>Renk</h5><div class="wcol">'+swatches('wcolor',PAL_CLOTH,o.c,'<button class="chip'+(o.c?'':' sel')+'" data-act="wcolor:-">Doğal</button>')+'</div>'}
 h+='</div>';return h}
function openWard(){const p=G.p;if(!p)return;wCollect(p);p.tmog=p.tmog||{};p.wunl=p.wunl||{};let P=$('pWard');if(!P){P=document.createElement('div');P.id='pWard';P.className='panel';$('ui').appendChild(P)}
 P.innerHTML='<h3>Gardırop<button class="xbtn" data-act="close:pWard">✕</button></h3><div class="wbody">'+wardHTML()+'</div>';P.classList.add('open');
 P.querySelectorAll('input[type=color][data-cc]').forEach(inp=>{inp.onchange=()=>WACT.wcolor(inp.value)});
 wRef()}
async function wRef(){const p=G.p;if(!p)return;try{const L=heroLook(p);await preloadLook(L);await Promise.all(lookVids(L).map(v=>IMG[LPCSHEET(v)]&&IMG[LPCSHEET(v)].p));W.sp=charSprite(L)}catch(e){}}
setInterval(()=>{const cv=$('wPrev');if(!cv||!$('pWard')||!$('pWard').classList.contains('open'))return;const c=cv.getContext('2d');c.imageSmoothingEnabled=false;c.fillStyle='#151b2b';c.fillRect(0,0,cv.width,cv.height);
 c.fillStyle='#1f2740';for(let y=cv.height-70;y<cv.height;y+=10)for(let x=(y/10%2)*10;x<cv.width;x+=20)c.fillRect(x,y,10,10);if(W.sp)drawChar(c,W.sp,'walk',W.dir,0,cv.width/2,cv.height-34,3.6,{})},60);
const WACT={
 wslot:v=>{W.slot=v;openWard()},wrot:v=>{W.dir=((W.dir+(+v))%4+4)%4},
 helmtog:()=>{const p=G.p;p.showHelm=p.showHelm===false?true:false;refreshPlayerSprite&&refreshPlayerSprite();openWard()},
 wreset:()=>{G.p.tmog={};refreshPlayerSprite();openWard()},
 wpick:v=>{const p=G.p,s=W.slot;p.tmog=p.tmog||{};
  if(v==='-')delete p.tmog[s];else if(v==='hide')p.tmog[s]={hide:1,n:'gizli'};
  else if(v[0]==='c'){const c=p.wcol[s][+v.slice(1)];p.tmog[s]={vids:c.vids,s:c.s,n:c.n}}
  else{const k=v.slice(1);if(!p.wunl[k]){toast(/^(wings|tail)$/.test((LPCDL[k]||{}).t)?'Bu görünüm tüccarlardan satın alınır.':'Bu görünümü açmak için bu eşyayı bulmalısın: canavarlar, sandıklar ve nadir olaylar düşürür.');return}
   p.tmog[s]={k,c:(p.tmog[s]&&p.tmog[s].c)||null,n:trName(k)}}
  refreshPlayerSprite();openWard()},
 wcolor:v=>{const p=G.p,o=p.tmog[W.slot];if(!o||!o.k)return;o.c=v==='-'?null:v;refreshPlayerSprite();openWard()},
 wset:v=>{const p=G.p,S=WSETS[+v];if(!S)return;const E=Object.entries(S[2]).filter(([s,k])=>p.wunl[k]);if(!E.length){toast('Bu setin hiçbir parçasını henüz bulmadın.');return}
  p.tmog=p.tmog||{};for(const [s,k] of E)p.tmog[s]={k,c:s==='cape'||s==='over'?S[1]:null,n:trName(k)};const miss=Object.keys(S[2]).length-E.length;toast(S[0]+(miss?' · '+miss+' parça eksik':' giyildi'));refreshPlayerSprite();openWard()}
};

/* ---------------- 4) AÇILIŞ SAHNESİ + ANA MENÜ ---------------- */
const INTRO=['Yıldızlar bir zamanlar bir yeminle bağlıydı.','Yemin bozuldu; karanlık, Eldoria\'nın kenarlarından içeri sızdı.','Şimdi bir kahraman bekleniyor…'];
let introOn=false;
function playIntro(done){if(introOn)return;introOn=true;const d=document.createElement('div');d.id='intro';d.innerHTML='<div class="il"></div><div class="ilogo">ELDORIA<small>Kadim Yeminin Efsanesi</small></div><div class="iskip">geçmek için tıkla</div>';$('ui').appendChild(d);
 const il=d.querySelector('.il');let i=0,tm=[];const end=()=>{tm.forEach(clearTimeout);d.classList.add('out');setTimeout(()=>{d.remove();introOn=false;done&&done()},600)};
 d.addEventListener('click',end);const kh=e=>{if(introOn){end();removeEventListener('keydown',kh)}};addEventListener('keydown',kh);
 const step=()=>{if(i<INTRO.length){il.classList.remove('show');tm.push(setTimeout(()=>{il.textContent=INTRO[i++];il.classList.add('show');tm.push(setTimeout(step,2600))},450))}else{il.classList.remove('show');d.classList.add('logo');tm.push(setTimeout(end,2600))}};
 tm.push(setTimeout(step,500))}
function tmenuHTML(){const lp=lastPlayed(),o=lp>=0?loadSave(lp):null;
 return (o?'<button class="mbig gold" data-act="tcont"><b>Devam Et</b><small>'+esc(o.name)+' · Sv '+o.lvl+' · '+esc((ZONES[o.zone]||ZONES[0]).name)+'</small></button>':'')+
  '<button class="mbig" data-act="theroes"><b>Kahramanlar</b><small>'+[0,1,2,3,4].filter(s=>loadSave(s)).length+' / 5 yuva</small></button>'+
  '<button class="mbig" data-act="newgame"><b>Yeni Kahraman</b><small>Kahraman Atölyesi</small></button>'+
  '<button class="mbig" data-act="settings"><b>Ayarlar</b><small>ses, görüntü, oyun</small></button>'+
  '<button class="mbig" data-act="tcred"><b>Emeği Geçenler</b><small>görseller ve sesler</small></button>'}
function showTMenu(){let m=$('tmenu');if(!m){m=document.createElement('div');m.id='tmenu';$('titleMain').before(m)}m.innerHTML=tmenuHTML();m.hidden=false;$('titleMain').hidden=true;$('creator').hidden=true}
{const _tt2=toTitle;toTitle=function(){_tt2.apply(this,arguments);showTMenu()}}
Object.assign(TITLE_ACTS,{
 tcont:()=>{const lp=lastPlayed();if(lp>=0){CC.slot=lp;startGame(lp)}},
 theroes:()=>{$('tmenu').hidden=true;$('titleMain').hidden=false;renderSlots()},
 tmenu:()=>showTMenu(),
 settings:()=>openSettings(),
 tcred:()=>{let p=$('pCred');if(!p){p=document.createElement('div');p.id='pCred';p.className='panel';$('ui').appendChild(p)}
  p.innerHTML='<h3>Emeği Geçenler<button class="xbtn" data-act="close:pCred">✕</button></h3><div class="credb"><p><b>İkonlar</b> — "496 pixel art icons for medieval/fantasy RPG", Henrique Lazarini (7Soul1) · OpenGameArt.org, CC0</p><p><b>Atlar ve kervan</b> — [LPC] Horse (bluecarrot16), LPC Horse Extended (Benjamin K. Smith) · OpenGameArt.org, CC-BY 3.0 / GPL</p><p><b>Arayüz kurdelesi</b> — Kenney Pixel UI Adventure (CC0)</p><p><b>Kasaba, köy ve şehir</b> — Eldmoor LPC bina seti; [LPC] Medieval Village Decorations, [LPC] Thatched-roof Cottage, LPC Food, LPC style farm animals (OpenGameArt.org, CC-BY-SA 3.0/4.0, CC-BY 3.0, GPL; LPC katkıcıları).</p><p><b>Karakter görselleri</b> — Liberated Pixel Cup (LPC) topluluğu ve Universal LPC Spritesheet Character Generator katkıcıları. Lisanslar: CC-BY-SA 3.0, GPL 3.0, OGA-BY 3.0. Tam yazar listesi: <i>assets/lpc/dl/CREDITS.txt</i>.</p><p><b>Arazi, yaratık ve ikonlar</b> — Battle for Wesnoth ve OpenGameArt sanatçıları (oyun klasöründeki lisans dosyalarına bakınız).</p><p><b>Ses efektleri ve müzikal geçişler</b> — Kenney (kenney.nl, CC0); rubberduck, artisticdude (OpenGameArt, CC0); p0ss · Spell Sounds Starter Pack (CC-BY-SA 3.0 / GPL 3.0); ViRiX · Magic SFX Preview Pack (CC-BY 3.0). Ayrıntı: <i>assets/sfx/k/CREDITS.txt</i>.</p><p><b>Savaş arkaplanları</b> — Nidhoggn (CC0). <b>Yetenek ikonları</b> — J. W. Bjerk (eleazzaar), Painterly Spell Icons (CC-BY 3.0). <b>Büyü efektleri</b> — CodeManu, ansimuz (CC0).</p><p><b>Ek sesler</b> — Little Robot Sound Factory (CC-BY 3.0), will_leamon (OGA-BY 3.0), bart (CC-BY 3.0), ViRiX (CC-BY 3.0), Fupi (CC0), You\'re Perfect Studio (CC0 / CC-BY 4.0). Ayrıntı: <i>assets/sfx/n/CREDITS.txt</i>.</p><p><b>Arayüz çerçeveleri</b> — Kenney · Fantasy UI Borders (CC0). <b>Yaratık sesleri</b> — rubberduck, Ogrebane, ArcadeParty, Darsycho, CaveboyTup, Nocturnal_Vanguard (CC0); jalastram (CC-BY 3.0); Ramblez (CC-BY 4.0); Nerdzmasterz (CC-BY 3.0). <b>Ortam sesleri</b> — isaiah658, Wolfgang_, JaggedStone, SketchMan3, LokiF, Independent.nu, jasinski, PagDev, Ogrebane, Ylmir (CC0); HaelDB (CC0/OGA-BY). <b>Bölge müzikleri</b> — Matthew Pablo, Alexandr Zhelanov, Hitctrl, HorrorPen (CC-BY 3.0); cynicmusic, yd, pauliuw, HaelDB, Memoraphile (CC0). Ayrıntı: <i>assets/amb/CREDITS.txt</i>.</p><p><b>Yazı tipi, arayüz çerçeveleri, piksel ikonlar, sakal/saç ek modelleri</b> — Eldoria için elle üretildi.</p></div>';p.classList.add('open')}
});
// geri düğmesi kahraman ekranında: ana menüye dön
{const _rs=renderSlots;renderSlots=function(){_rs.apply(this,arguments);const a=$('tacts');if(a&&!a.querySelector('[data-act="tmenu"]'))a.insertAdjacentHTML('beforeend','<button class="btn ghost" data-act="tmenu">Ana Menü</button>')}}
TITLE_ACTS.back=()=>{$('creator').hidden=true;showTMenu()};
// ilk açılış
setTimeout(()=>{if(G.scene!=='title')return;showTMenu();if(+SET.intro&&!G.testFast&&!sessionStorage.getItem('eld_intro')){try{sessionStorage.setItem('eld_intro','1')}catch(e){}playIntro()}},300);

/* ---------------- 5) EYLEM YÖNLENDİRME ---------------- */
{const _act=act;act=function(a){const [k,v]=String(a).split(':');
 if(k==='settings'){openSettings();return}
 if(k==='close'&&['pSet','pCred','pWard'].includes(v)){const P=$(v);if(P)P.classList.remove('open');return}
 if(k==='settog'){if(v==='mute'){setMuted(!AUD.muted);SET.mute=AUD.muted}else if(v==='wfx'){_act('wfx')}else{SET[v]=+SET[v]?0:1;if(v==='helm'&&G.p)refreshPlayerSprite()}setSave();setApply();openSettings();return}
 if(k==='fullscr'){try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch(e){}setTimeout(openSettings,300);return}
 if(k==='ward'){openWard();return}
 if(WACT[k]&&G.scene==='play'){WACT[k](v);return}
 return _act.apply(this,arguments)}}
// Esc menüsüne ve karakter paneline düğmeler
{const m=$('pMenu');if(m){const col=m.querySelector('.col');if(col)col.insertAdjacentHTML('afterbegin','<button class="btn" data-act="settings">Ayarlar</button>');const hl=m.querySelector('.help');if(hl)hl.remove();const vs=m.querySelector('.vols');if(vs)vs.remove()}}
{const _ri2=renderInv;renderInv=function(){_ri2.apply(this,arguments);try{const pl=$('potline');if(pl&&!pl.querySelector('[data-act="ward"]'))pl.insertAdjacentHTML('beforeend','<button class="btn sm" data-act="ward">Gardırop</button>')}catch(e){}}}
{const _a2=act;act=function(a){if(a==='helmtog2'){G.p.showHelm=G.p.showHelm===false?true:false;refreshPlayerSprite();renderInv();return}return _a2.apply(this,arguments)}}

/* ---------------- 6) KAHRAMAN ATÖLYESİ: indirilen katmanlar ---------------- */
const TRW=[[/xlong/,'Çok Uzun'],[/long/,'Uzun'],[/short/,'Kısa'],[/messy|unkempt|bedhead/,'Dağınık'],[/ponytail/,'At Kuyruğu'],[/braid/,'Örgü'],[/topknot/,'Tepe Topuzu'],[/bun/,'Topuz'],[/curls?_large/,'Büyük Bukle'],[/curly|curls/,'Kıvırcık'],[/wavy/,'Dalgalı'],
 [/bangs/,'Kâküllü'],[/parted/,'Ayrık'],[/spiked/,'Dikenli'],[/buzzcut/,'Kazıma'],[/balding/,'Seyrek'],[/pigtails|bunches/,'Çift Kuyruk'],[/dreadlocks/,'Rasta'],[/twists/,'Burgu'],[/cornrows/,'Mısır Örgüsü'],[/natural/,'Doğal'],[/afro|jewfro/,'Afro'],
 [/mop/,'Paspas'],[/pixie/,'Peri'],[/page/,'Paj'],[/lob/,'Uzun Küt'],[/bob/,'Küt'],[/loose/,'Salık'],[/half_?up|halfmessy/,'Yarım Toplu'],[/high_and_tight/,'Asker'],[/flat_top/,'Düz Tepe'],[/hawk/,'Hawk'],[/cowlick/,'Perçem'],[/swoop/,'Savruk'],
 [/curtains/,'Perde'],[/shoulder/,'Omuz Örgüsü'],[/princess/,'Prenses'],[/idol/,'Yıldız'],[/single/,'Tek Örgü'],[/plain/,'Sade'],[/sara/,'Sara'],[/relm/,'Relm'],[/tied|band/,'Bağlı']];
function trHair(k){const b=k.replace(/^x_hair_/,'');const w=[];for(const [re,n] of TRW)if(re.test(b)&&!w.includes(n))w.push(n);const num=(b.match(/(\d)$/)||[])[1];return (w.slice(0,2).join(' ')||b)+(num?' '+num:'')+(/fade/.test(b)?' Geçişli':/side/.test(b)?' Yan':'')}
const XHAIR=dlOf('hair'),XBEARD=dlOf(['beard','mustache']);
const BEARDTR={x_beards_5oclock_shadow:'Kirli Sakal',x_beards_trimmed:'Düzgün Sakal',x_beards_medium:'Orta Sakal',x_beards_beard:'Sakal',x_beards_winter:'Kış Sakalı',x_beards_bigstache:'Kalın Bıyık',x_beards_chevron:'Şerit Bıyık',x_beards_french:'Fransız Bıyığı',x_beards_handlebar:'Burma Bıyık',x_beards_horseshoe:'Pala Bıyık',x_beards_lampshade:'Abajur Bıyık',x_beards_mustache:'İnce Bıyık',x_beards_walrus:'Mors Bıyığı'};
if(HAS_DL){for(const k of XHAIR){HSTY.push([k,trHair(k)]);HAIRS.push(k);HAIRN[k]=trHair(k)}for(const k of XBEARD)BRD.push([k,BEARDTR[k]||trName(k)])}
const XEARS=dlOf('ears').filter(k=>!/avyon|lykon|zabos/.test(k)),XNOSE=dlOf('nose'),XBROW=dlOf('eyebrows'),XHORN=dlOf('horns'),XBACK=dlOf(['wings','tail']),XGLS=dlOf('facial_eyes');
const EARTR={x_head_ears_big:'Büyük',x_head_ears_down:'Sarkık Elf',x_head_ears_dragon:'Ejder',x_head_ears_elven:'Elf',x_head_ears_hang:'Uzun Sarkık',x_head_ears_long:'Uzun',x_head_ears_medium:'Orta Elf'};
const NOSETR={x_head_nose_button:'Düğme',x_head_nose_big:'Büyük',x_head_nose_elderly:'Yaşlı',x_head_nose_large:'İri',x_head_nose_straight:'Düz'};
var BACKTR={x_wings_feathered:'Tüylü Kanat',x_wings_bat:'Yarasa Kanadı',x_wings_lunar:'Ay Kanadı',x_wings_pixie:'Peri Kanadı',x_wings_pixie_transparent:'Saydam Peri Kanadı',x_wings_dragonfly:'Yusufçuk Kanadı',x_wings_dragonfly_transparent:'Saydam Yusufçuk',x_wings_monarch:'Kelebek Kanadı',x_wings_lizard:'Ejder Kanadı',x_wings_lizard_bat:'Ejder Yarasa Kanadı',x_wings_lizard_alt:'Ejder Kanadı 2',x_tail_cat:'Kedi Kuyruğu',x_tail_wolf:'Kurt Kuyruğu',x_tail_wolf_fluffy:'Tüylü Kurt Kuyruğu',x_tail_lizard:'Kertenkele Kuyruğu',x_tail_lizard_alt:'Kertenkele Kuyruğu 2'};
const XTOP=dlOf(['clothes','vest','dress']),XLEG=dlOf('legs').filter(k=>k!=='x_legs_armour'),XFEET=dlOf('shoes').filter(k=>!/armour|hoofs/.test(k)),XCAPE=dlOf('cape'),XBELT=dlOf(['belt','sash']),XNECK=dlOf(['necklace','neck']);
const TOPTR=k=>((DLC[k]&&DLC[k].n)||k).replace('Longsleeve','Uzun Kollu').replace('Shortsleeve','Kısa Kollu').replace('Sleeveless','Kolsuz').replace('TShirt','Tişört').replace('Tunic','Tunik').replace('Robe','Cübbe').replace('Blouse','Bluz').replace('Vest','Yelek').replace('Corset','Korse').replace('Cardigan','Hırka').replace('laced','bağcıklı').replace('open','açık').replace('Tanktop','Atlet').replace('striped','çizgili').replace('Collared/Formal','Resmi').replace('buttoned','düğmeli').replace(' Buttoned',' düğmeli').replace('Scoop','Geniş Yaka').replace('VNeck','V Yaka').replace('Polo','Polo');
Object.assign(CC,{nose:null,brows:null,horns:null,hornc:'#d8d0b8',back:null,backc:null,glasses:null,wrinkles:0,ears2:null,
 btop:null,blegs:null,bfeet:null,bcape:null,bbelt:null,bneck:null,bbeltc:null,bneckc:null});
// görünüm verisine ekle
{const _clo=ccLookObj;ccLookObj=function(){const o=_clo();Object.assign(o,{nose:CC.nose,brows:CC.brows,horns:CC.horns,hornc:CC.hornc,back:CC.back,backc:CC.backc,glasses:CC.glasses,wrinkles:CC.wrinkles,ears2:CC.ears2,
 base:{top:CC.btop,legs:CC.blegs,feet:CC.bfeet,cape:CC.bcape,belt:CC.bbelt,neck:CC.bneck,beltc:CC.bbeltc,neckc:CC.bneckc}});return o}}
// lookVids: indirilen saç/sakal/yüz parçaları
{const _lv2=lookVids;lookVids=function(L){if(L.head)return _lv2(L);
 const xh=L.hair&&/^x_/.test(L.hair),xb=L.beard&&/^x_/.test(L.beard);
 const L2=Object.assign({},L,{hair:xh?null:L.hair,beard:xb?'none':L.beard});const v=_lv2(L2);
 const hc=hexOf(L.hc,'#5f1f04'),sk=hexOf(L.skin);
 if(xh&&!L.hideHair)v.push(tintVid(L.hair,hc,1.3));
 if(xb&&L.sex==='m')v.push(tintVid(L.beard,hexOf(L.bc||L.hc,'#5f1f04'),1.3));
 if(L.brows)v.push(tintVid(L.brows,hc,1.3));
 if(L.nose)v.push(tintVid(L.nose,sk,1.15));
 if(L.ears2){const i=v.indexOf('ear_elf_light');if(i>=0)v.splice(i,1);v.push(tintVid(L.ears2,sk,1.15))}
 if(L.wrinkles&&MAN.lpc.x_head_wrinkles)v.push(tintVid('x_head_wrinkles',sk,1.15));
 if(L.horns)v.push(tintVid(L.horns,hexOf(L.hornc,'#d8d0b8'),1.25));
 if(L.glasses)v.push(L.glasses);
 if(L.back)v.push(L.backc?tintVid(L.back,L.backc,1.25):L.back);
 return v.filter(x=>MAN.lpc[x])}}
// heroLook: temel kıyafet modelleri (eşya yokken) + sırt/kemer/boyun
{const _hl2=heroLook;heroLook=function(p){const L=_hl2(p),lk=p.look||{},B=lk.base||{},d=lk.dye||{};
 Object.assign(L,{nose:lk.nose,brows:lk.brows,horns:lk.horns,hornc:lk.hornc,back:lk.back,backc:lk.backc,glasses:lk.glasses,wrinkles:lk.wrinkles,ears2:lk.ears2});
 const T=p.tmog||{},eq=p.eq||{};
 const rep=(slot,re,k,c)=>{if(!k||eq[slot]&&!/^c_shirt_brown|^c_robe_brown/.test('')||T[slot])return;L.vis=L.vis.filter(v=>!re.test(v));L.vis.push(xTint(k,dyeHex(c)))};
 const chestStarter=eq.chest&&(eq.chest.ilvl||1)<=1&&!eq.chest.rar;
 if(B.top&&(!eq.chest||chestStarter)&&!T.chest){L.vis=L.vis.filter(v=>!/^(c_|tint~c_)/.test(v));L.vis.push(xTint(B.top,dyeHex(d.top)))}
 if(B.legs&&!eq.legs&&!T.legs){L.vis=L.vis.filter(v=>!/l_pants/.test(v));L.vis.push(xTint(B.legs,dyeHex(d.legs)))}
 if(B.feet&&!eq.boots&&!T.boots){L.vis=L.vis.filter(v=>!/f_shoes|f_boots/.test(v));L.vis.push(xTint(B.feet,dyeHex(d.feet)))}
 if(B.cape&&!T.cape){L.vis=L.vis.filter(v=>!/^cape_|tint~cape_/.test(v));L.vis.unshift(xTint(B.cape,dyeHex(lk.cape)))}
 if(B.belt&&!T.belt)L.vis.push(xTint(B.belt,B.beltc));
 if(B.neck&&!T.neck)L.vis.push(xTint(B.neck,B.neckc));
 return L}}
// sekmeler
{const _tab=ccTabHTML;ccTabHTML=function(t){
 const chips=(act,list,cur,names,noneL)=>(noneL?'<button class="chip'+(cur?'':' sel')+'" data-act="'+act+':-">'+noneL+'</button>':'')+list.map(k=>'<button class="chip'+(cur===k?' sel':'')+'" data-act="'+act+':'+k+'">'+esc((names&&names[k])||trName(k))+'</button>').join('');
 if(!HAS_DL)return _tab(t);
 if(t===1){let h=_tab(1);h=h.replace(/<div class="ccrow"><span>Kulak<\/span>[\s\S]*?<\/div>/,'<div class="ccrow"><span>Kulak</span>'+chips('ccears2',XEARS,CC.ears2,EARTR,'İnsan')+'</div>');
  return h+'<div class="ccrow"><span>Burun</span>'+chips('ccnose',XNOSE,CC.nose,NOSETR,'Sade')+'</div><div class="ccrow"><span>Kaş</span>'+chips('ccbrows',XBROW,CC.brows,{x_eyebrows_thin:'İnce',x_eyebrows_thick:'Kalın'},'Sade')+'</div>'+
   '<div class="ccrow"><span>Yaş İzleri</span><button class="chip tg'+(CC.wrinkles?' sel':'')+'" data-act="ccwrink">Kırışıklık</button></div>'+
   '<div class="ccrow"><span>Gözlük / Göz Bandı</span>'+chips('ccgls',XGLS,CC.glasses,{x_facial_eyepatch_left:'Sol Göz Bandı',x_facial_eyepatch_right:'Sağ Göz Bandı',x_facial_glasses_round:'Yuvarlak Gözlük'},'Yok')+'</div>'}
 if(t===2){return '<div class="ccrow"><span>Saç Modeli <small class="mt">('+HSTY.length+')</small></span><div class="hgrid tall">'+HSTY.map(([k,n])=>'<button class="chip'+(CC.hair===k?' sel':'')+'" data-act="cchair:'+k+'">'+esc(n)+'</button>').join('')+'</div></div>'+
   '<div class="ccrow"><span>Saç Rengi</span>'+swatches('cchcx',PAL_HAIR,hexOf(CC.hc))+'</div>'+
   (CC.sex==='m'?'<div class="ccrow"><span>Sakal / Bıyık</span><div class="hgrid">'+BRD.map(([k,n])=>'<button class="chip'+(CC.beard===k?' sel':'')+'" data-act="ccbeard:'+k+'">'+esc(n)+'</button>').join('')+'</div></div>'+
    (CC.beard!=='none'?'<div class="ccrow"><span>Sakal Rengi</span>'+swatches('ccbcx',PAL_HAIR,CC.bcLink?null:CC.bc,'<button class="chip'+(CC.bcLink?' sel':'')+'" data-act="ccbclink">Saçla aynı</button>')+'</div>':''):'')}
 if(t===3){const none=(act,cur,l)=>'<button class="chip'+(cur?'':' sel')+'" data-act="'+act+':-">'+l+'</button>';
  return '<div class="ccrow"><span>Üst Giysi</span><div class="hgrid">'+chips('ccbtop',XTOP,CC.btop,Object.fromEntries(XTOP.map(k=>[k,TOPTR(k)])),'Sınıf Kıyafeti')+'</div>'+swatches('ccdyetop',PAL_CLOTH,CC.dyetop,none('ccdyetop',CC.dyetop,'Doğal'))+'</div>'+
   '<div class="ccrow"><span>Alt Giysi</span><div class="hgrid">'+chips('ccblegs',XLEG,CC.blegs,null,'Pantolon')+'</div>'+swatches('ccdyelegs',PAL_CLOTH,CC.dyelegs,none('ccdyelegs',CC.dyelegs,'Doğal'))+'</div>'+
   '<div class="ccrow"><span>Ayakkabı</span><div class="hgrid">'+chips('ccbfeet',XFEET,CC.bfeet,null,'Basit')+'</div>'+swatches('ccdyefeet',PAL_CLOTH,CC.dyefeet,none('ccdyefeet',CC.dyefeet,'Doğal'))+'</div>'+
   '<div class="ccrow"><span>Pelerin</span>'+chips('ccbcape',XCAPE,CC.bcape,{x_cape_solid:'Düz',x_cape_tattered:'Yırtık'},'Yok')+(CC.bcape?swatches('cccape',PAL_CLOTH,CC.cape,none('cccape',CC.cape,'Doğal')):'')+'</div>'+
   '<div class="ccrow"><span>Kemer</span><div class="hgrid">'+chips('ccbbelt',XBELT,CC.bbelt,null,'Yok')+'</div>'+(CC.bbelt?swatches('ccbbeltc',PAL_CLOTH,CC.bbeltc,none('ccbbeltc',CC.bbeltc,'Doğal')):'')+'</div>'+
   '<div class="ccrow"><span>Boyun</span><div class="hgrid">'+chips('ccbneck',XNECK,CC.bneck,null,'Yok')+'</div>'+(CC.bneck?swatches('ccbneckc',PAL_CLOTH,CC.bneckc,none('ccbneckc',CC.bneckc,'Doğal')):'')+'</div>'}
 if(t===4){return '<div class="ccrow"><span>Boynuz</span>'+chips('cchorns',XHORN,CC.horns,{x_head_horns_curled:'Kıvrık',x_head_horns_backwards:'Geriye'},'Yok')+(CC.horns?swatches('cchornc',PAL_HAIR,CC.hornc):'')+'</div>'+
   '<p class="mt">Kanat ve kuyruklar tüccarlardan alınan gardırop görünümleridir.</p>'}
 return _tab(t)}}
const ccSet=(k,tr)=>v=>{CC[k]=v==='-'?null:(tr?tr(v):v);ccRefresh()};
Object.assign(TITLE_ACTS,{ccears2:ccSet('ears2'),ccnose:ccSet('nose'),ccbrows:ccSet('brows'),ccgls:ccSet('glasses'),cchorns:ccSet('horns'),cchornc:ccSet('hornc'),ccback:ccSet('back'),ccbackc:ccSet('backc'),
 ccbtop:ccSet('btop'),ccblegs:ccSet('blegs'),ccbfeet:ccSet('bfeet'),ccbcape:v=>{CC.bcape=v==='-'?null:v;if(!CC.bcape)CC.cape=null;ccRefresh()},ccbbelt:ccSet('bbelt'),ccbneck:ccSet('bneck'),ccbbeltc:ccSet('bbeltc'),ccbneckc:ccSet('bneckc'),
 ccwrink:()=>{CC.wrinkles=CC.wrinkles?0:1;ccRefresh()}});
// 5. sekme: "Ekler"
if(HAS_DL){const _bc=buildCreator;buildCreator=function(){_bc.apply(this,arguments);const tb=$('creator').querySelector('.cctabs');if(tb&&!tb.querySelector('[data-act="cctab:4"]')){const r=tb.querySelector('.rnd');r.insertAdjacentHTML('beforebegin','<button class="tab'+(CC.tab===4?' on':'')+'" data-act="cctab:4">Ekler</button>');if(CC.tab===4){$('ccPage').innerHTML=ccTabHTML(4)}}}}
// rastgele: yeni parçaları da kat
{const _rnd=TITLE_ACTS.ccrand;TITLE_ACTS.ccrand=function(){const P=a=>a[Math.floor(Math.random()*a.length)];
 const old=ccRefresh;ccRefresh=async()=>{};_rnd();ccRefresh=old;
 if(HAS_DL){if(Math.random()<.6)CC.hair=P(XHAIR);if(CC.sex==='m'&&Math.random()<.4)CC.beard=P(XBEARD);CC.nose=Math.random()<.5?P(XNOSE):null;CC.brows=Math.random()<.6?P(XBROW):null;
  CC.ears2=Math.random()<.2?P(XEARS):null;CC.btop=Math.random()<.7?P(XTOP):null;CC.blegs=Math.random()<.6?P(XLEG):null;CC.bfeet=Math.random()<.6?P(XFEET):null;
  CC.bcape=Math.random()<.35?P(XCAPE):null;CC.bbelt=Math.random()<.4?P(XBELT):null;CC.horns=Math.random()<.08?P(XHORN):null;CC.back=null}
 ccRefresh()}}

/* yeni pencereler genel kapatmaya da uysun; yaratma ekranında ana menü gizlensin */
{const _ca=closeAll;closeAll=function(){_ca.apply(this,arguments);['pSet','pCred','pWard'].forEach(id=>{const P=$(id);if(P)P.classList.remove('open')})}}
{const _ng=TITLE_ACTS.newgame;TITLE_ACTS.newgame=function(){const m=$('tmenu');if(m)m.hidden=true;return _ng.apply(this,arguments)}}

/* ---------------- 7) SES TASARIMI (Kenney CC0, OpenGameArt CC0/CC-BY/CC-BY-SA) ---------------- */
const SNDA={
 'fanfare-short':['j_level'],'gold':['coin1','coin2','coin3','coin4'],'coins':['coin1','coin2','coin3','coin4'],'mace':['forge1','forge2'],'miss-2':['fail'],'miss-1':['swing'],
 'magic-holy-1':['holy1','holy2','holy3'],'magic-faeriefire':['spell1','buff1'],'heal':['heal1','heal2'],'potion':['potion'],'open-chest':['chest'],'hiss-big':['roar1','roar2','roar3'],
 'rumble':['charge'],'flame-big':['firebig'],'lightning':['zap1','zap2','zap3','zap4'],'magic-dark':['dark1','dark2','dark3'],'magic-dark-big':['dark2'],'sword-1':['blade1','blade2','blade3'],
 'human-hit-1':['hit1','hit2','hit3'],'human-hit-2':['hit2'],'fire':['fire1','fire2','fire3'],'magic-missile-2':['ice1','ice2','ice3'],'magic-missile-1':['spell2','zap3'],'explosion':['explode'],
 'fanfare-win':['j_win'],'fanfare-epic':['j_epic'],'fanfare-quest':['j_quest'],'fanfare-ach':['j_ach'],'fanfare-lose':['j_lose'],'fanfare-rare':['j_rare'],'fanfare-puz':['j_puz'],'human-die-1':['cdie1','monster'],'orc-die-1':['monster','roar2'],'skeleton-die-1':['cdie1'],'club':['hit2','hit3'],'axe':['chop1','chop2']};
Object.assign(ELSFX,{phys:'sword-1',fire:'fire',ice:'magic-missile-2',thun:'lightning',earth:'k:earth1|earth2|earth3',wind:'k:wind1|wind2|wind3',holy:'magic-holy-1',dark:'magic-dark'});
{const _sfx=sfx;sfx=function(name,vol){if(!name)return;let L=SNDA[name];if(!L&&String(name).startsWith('k:'))L=name.slice(2).split('|');
 if(L)return _sfx('k/'+L[Math.floor(Math.random()*L.length)],vol);return _sfx(name,vol)}}
// arayüz tıklamaları: sentez "bip" yerine yumuşak tık
let _clk=0;const uiClick=()=>{const n=performance.now();if(n-_clk<90)return;_clk=n;sfx('k:ui_click1|ui_click2|ui_click3',.3)};
blip=function(){uiClick()};
document.addEventListener('mousedown',e=>{const b=e.target.closest&&e.target.closest('#ui button,#ui .chip,#ui .cell,#ui .slot,#ui .wcard,#ui .hcard');if(b&&!b.disabled)uiClick()},true);
// pencere açılış/kapanış, zafer/yenilgi müzikleri
{const seen=new Map();const mo=new MutationObserver(ms=>{for(const m of ms){const el=m.target;if(!el.classList||!el.classList.contains('panel'))continue;const on=el.classList.contains('open'),was=seen.get(el)||false;if(on===was)continue;seen.set(el,on);
  if(on){if(el.id==='pVic')sfx('fanfare-win',.8);else if(el.id==='pDead')sfx('fanfare-lose',.8);else if(el.id!=='pStart')sfx('k:ui_open',.45)}else if(el.id!=='pStart'&&el.id!=='pVic')sfx('k:ui_close',.35)}});
 mo.observe($('ui'),{subtree:true,attributes:true,attributeFilter:['class']})}
// eylem sesleri
{const _a3=act;act=function(a){const k=String(a).split(':')[0];
 if(k==='equip')sfx('k:equip1|equip2|equip3',.6);else if(k==='unequip')sfx('k:unequip',.6);
 else if(/^gem(in|put|all|merge)/.test(k))sfx('k:gem|gem2',.6);
 return _a3.apply(this,arguments)}}
// toplama sesleri: alet türüne göre
{const _gi=gatherImpact;gatherImpact=function(g){const t=g.S&&g.S.tool;const keep=g.S.snd;g.S.snd=[t==='pick'?'k:mine1|mine2|mine3':t==='axe'?'k:chop1|chop2|chop3':'k:herb1|herb2',t==='pick'?'k:mine3':t==='axe'?'k:chop2':'k:herb2'];const r=_gi.apply(this,arguments);g.S.snd=keep;return r}}
/* ---------------- 8) ANİMASYON DOKUNUŞLARI ---------------- */
// yürürken ayak sesi ve toz; binekte daha sık
{let acc=0,lx=0,ly=0;setInterval(()=>{const p=G.p;if(G.scene!=='play'||!p||G.bt)return;const d=Math.hypot(p.x-lx,p.y-ly);lx=p.x;ly=p.y;if(d<2){acc=0;return}acc+=d;
 const step=p.mount?70:48;if(acc>=step){acc=0;sfx('k:step1|step2|step3|step4',p.mount?.16:.12);for(let i=0;i<(p.mount?3:2);i++)G.parts.push({x:p.x+rnd(-6,6),y:p.y-2,vx:rnd(-18,18),vy:rnd(-16,-4),life:.45,max:.45,col:'rgba(190,170,130,.55)',sz:2.2})}},60)}
// kritik/zayıflık vuruşlarında ek darbe sesi
{const _pp=popup;popup=function(u,t){const r=_pp.apply(this,arguments);try{if(G.bt&&/^KRİTİK|ZAYIF!/.test(String(t))){sfx('k:crit',.45);sfx('k2:sword',.5)}}catch(e){}return r}}

// gezi: bölgeye girişte ışınlanma sesi ve parıltı halkası
{const _ez=enterZone;enterZone=async function(){const live=G.scene==='play';const r=await _ez.apply(this,arguments);if(live&&G.p){sfx('n/fsl/Spell_01',.35);try{for(let i=0;i<3;i++)setTimeout(()=>ring(G.p.x,G.p.y-14,38+i*16,'rgba(170,210,255,.8)',.5),i*120);burst(G.p.x,G.p.y-14,'#cfe6ff',22,160,.8,2.5)}catch(e){}}return r}}
