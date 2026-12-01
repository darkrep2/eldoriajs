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
