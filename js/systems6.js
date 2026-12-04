'use strict';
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
