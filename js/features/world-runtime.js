/* Eldoria world and encounter runtime.
   Classic global scripts concatenated in their original execution order.
   Do not reorder sections or add a top-level strict directive. */

/* =======================================================================
   MODULE: js/features/combat/progression-balance-and-death.js
   ======================================================================= */
/* ==== Eldoria 7.3: denge, zorluk, ölüm cezası, bosslar ==== */

/* ---------- 1) TECRÜBE: yaratıklardan daha az ---------- */
{const _xf=xpFor;xpFor=function(d,L,elite,pl){return Math.max(1,Math.round(_xf.apply(this,arguments)*(d&&(d.boss||d.fb)?.9:.7)))}}

/* ---------- 2) GANİMET: iyi eşya çok nadir, bosslar cömert ---------- */
Object.assign(DROPT,{norm:[80,18,1.9,.1,0,0],elite:[18,62,18,1.9,.1,0],rare:[0,35,52,12,1,0],fb:[0,0,40,48,11,1],boss:[0,0,0,62,33,5],gob:[0,40,48,11,1,0],mimic:[0,60,35,5,0,0],wb:[0,0,0,45,45,10]});
rollDrops=function(f){const p=G.p,L=f.lvl,out=[],g=(t,b)=>genItem(L+(b||0)+ri(-1,1),rollW(DROPT[t]),undefined,p.cls,{anyCls:true});
 if(f.added){if(Math.random()<.02)out.push(g('norm'));return out}
 if(f.d.wb){out.push(sigItem(f.type,p.cls));out.push(g('wb',2))}
 else if(f.boss){out.push(g('boss',2),g('boss',2));if(Math.random()<.5)out.push(g('fb',2));if(f.d.sig)out.push(sigItem(f.type,p.cls))}
 else if(f.d.fb){out.push(g('fb',1));if(Math.random()<.4)out.push(g('rare',1))}
 else if(f.d.rare){out.push(g('rare',1));if(Math.random()<.25)out.push(g('rare',1))}
 else if(f.d.evt){out.push(g('gob'));if(Math.random()<.35)out.push(g('rare'))}
 else if(f.d.mimic)out.push(g('mimic'));
 else if(f.elite){if(Math.random()<.3)out.push(g('elite'))}
 else if(Math.random()<.06)out.push(g('norm'));
 if(f.ritual){try{dropGem(evLv(f.lvl));addMat('Şans Tozu',1)}catch(e){}out.push(g('rare',1))}
 return out};
// v7.0 ek ganimet katmanlarını kıs (nadir yaratık ve olay)
DROPT.rareX=[0,0,55,40,5,0];

/* ---------- 3) ZORLUK ---------- */
{const _nf=newFoe0;newFoe0=function(type,lvl,elite,added){const f=_nf.apply(this,arguments);if(!f)return f;const z=G.zi||0,hm=z<1?1:z<4?1.35:1.5,am=z<1?.95:z<4?1.18:1.28;
 f.maxHp=Math.round(f.maxHp*hm);f.hp=f.maxHp;f.atk=Math.round(f.atk*am);f.def=Math.round(f.def*(z<1?1:z<2?1.05:1.15));if(elite){f.crit+=6}if(z>=3&&!f.boss)f.crit+=4;return f}}
// Yetenek alışma sistemi kaldırıldı; aynı komboyu tekrarlamak hasarı düşürmez.
// öfke: elit ve bosslar canı %40'ın altına inince güçlenir
{const _et=endTurn;endTurn=function(u){const r=_et.apply(this,arguments);try{const bt=G.bt;if(bt)for(const f of bt.foes)if(f.alive&&!f._rage&&(f.elite||f.boss||(f.d&&f.d.fb))&&f.hp<f.maxHp*.4){f._rage=1;addBuff(f,'atkup',3);addBuff(f,'haste',2);popup(f,'ÖFKELENDİ!','#ff6a4a',20);try{sfx('hiss-big',.4)}catch(e){}}}catch(e){}return r}}

/* ---------- 4) ÖLÜM CEZASI ---------- */
{
  const WOW_TIERS = [30, 60, 180, 360, 600, 900, 1200];

  const _rs = respawn;
  respawn = function () {
    const p = G.p;
    const r = _rs.apply(this, arguments);
    try {
      if (p) {
        const idx = Math.min(p.deathCount || 0, WOW_TIERS.length - 1);
        const dur = WOW_TIERS[idx];
        p.deathCount = (p.deathCount || 0) + 1;
        p.deathT = (p.play || 0) + dur;

        recalc(p);
        const label = dur >= 60 ? (dur / 60) + ' dk' : dur + ' sn';
        banner('☠ Dirilme Hastalığı', label + ': -%20 saldırı ve savunma');
        feed('<b style="color:#ff8a7a">☠ Öldün.</b> Altının %10\'u ve dayanıklılık kaybedildi. ' + label + ' Dirilme Hastalığı.', 1);
        saveGame();
      }
    } catch (e) {
      console.error('[ResurrectionSickness:respawn]', e);
    }
    return r;
  };

  const _rc = recalc;
  recalc = function (p) {
    const r = _rc.apply(this, arguments);
    try {
      if (p && p.deathT && (p.play || 0) < p.deathT) {
        p.atk = Math.round(p.atk * 0.8);
        p.def = Math.round(p.def * 0.8);
      }
    } catch (e) {
      console.error('[ResurrectionSickness:recalc]', e);
    }
    return r;
  };

  setInterval(() => {
    try {
      const p = G.p;
      if (p && p.deathT && (p.play || 0) >= p.deathT) {
        p.deathT = 0;
        recalc(p);
        saveGame();
        toast('Dirilme Hastalığı geçti.');
      }
    } catch (e) {
      console.error('[ResurrectionSickness:tick]', e);
    }
  }, 2000);

  const _mb = mapBuffList;
  mapBuffList = function () {
    const L = _mb.apply(this, arguments);
    const p = G.p;
    if (p && p.deathT && (p.play || 0) < p.deathT) {
      L.unshift({
        ic: '☠',
        c: '#ff8a7a',
        n: 'Dirilme Hastalığı',
        v: '-%20 saldırı ve savunma',
        t: p.deathT - (p.play || 0),
        src: 'Yenilgi'
      });
    }
    return L;
  };
}
/* ---------- 5) KAMPA DÖN KALDIRILDI ---------- */
{const i=HUDM3.findIndex(x=>x[0]==='recall');if(i>=0){HUDM3.splice(i,1);if(HUDM3[i-1]==='|'&&(HUDM3[i]==='|'||i>=HUDM3.length))HUDM3.splice(i-1,1)}}
{const _a=act;act=function(a){if(a==='recall'){toast('Şehre dönmek için yürü ya da şehirlerdeki Işınlanma Kapısı\'nı kullan.');return}return _a.apply(this,arguments)}}

/* ---------- 6) BÖLGE BOSSU VE SAHA BOSSLARI TEK SEFER, yerlerinde anıt ---------- */
{const _sw=spawnWorld;spawnWorld=function(){const r=_sw.apply(this,arguments);try{const p=G.p,Z=G.Z;p.fbK=p.fbK||{};
 G.enemies=G.enemies.filter(e=>!((e.boss&&p.bossK[G.zi])||(e.d&&e.d.fb&&p.fbK[e.type])));
 G.mons9=[];if(p.bossK[G.zi])G.mons9.push({x:G.W.boss.x,y:G.W.boss.y,n:EN[Z.boss].n.split(',')[0],big:1});for(const fb of (Z.fbs||[]))if(p.fbK[fb.key]&&p.fbK[fb.key].x!=null)G.mons9.push({x:p.fbK[fb.key].x,y:p.fbK[fb.key].y,n:EN[fb.key].n.split(',')[0]});
 G.events=(G.events||[]).filter(e=>e.k!=='mon9');for(const m of G.mons9)G.events.push({k:'mon9',pzo:1,t:1e12,x:m.x,y:m.y,n:m.n,big:m.big})}catch(e){console.warn(e)}return r}}
// saha bossu kesilince yeri kaydedilir
{const _rd=rollDrops;rollDrops=function(f){try{if(f&&f.d&&f.d.fb&&f.map){const p=G.p;p.fbK=p.fbK||{};p.fbK[f.type]={x:f.map.x,y:f.map.y};G.events.push({k:'mon9',pzo:1,t:1e12,x:f.map.x,y:f.map.y,n:f.d.n.split(',')[0]})}if(f&&f.boss&&f.map){G.events.push({k:'mon9',pzo:1,t:1e12,x:f.map.x,y:f.map.y,n:f.d.n.split(',')[0],big:1})}}catch(e){}return _rd.apply(this,arguments)}}
{const _de=drawEvent;drawEvent=function(c,ev,hv){if(ev.k!=='mon9')return _de.apply(this,arguments);drawShadow(c,ev.x,ev.y,ev.big?30:20);drawProp(c,ev.big?'td_monument':'td_st_knight',ev.x,ev.y,ev.big?1.5:1.6);
 if(hv)label(c,'✦ '+ev.n+' burada yenildi',ev.x,ev.y-(ev.big?140:96),'#f0dca8',11)}}
{const _mt=mapTipHTML;mapTipHTML=function(o){if(o.t==='v'&&o.o&&o.o.k==='mon9')return '<div class=ttl style="color:#f0dca8">Zafer Anıtı</div><p>'+o.o.n+' burada yenildi. Bir daha geri dönmeyecek.</p>';return _mt.apply(this,arguments)}}
{const _ue=useEvent;useEvent=function(ev){if(ev.k==='mon9'){toast('✦ '+ev.n+' burada yenildi.');return}return _ue.apply(this,arguments)}}
// geyik görseli sola bakıyor: yanlış yöne dönmesin
if(WA.beasts.deer)WA.beasts.deer.nat='l';

/* ---------- 7) TAŞ YOLU: yeniden (tuval çizimi, kayma yok, çıkış her zaman ulaşılabilir) ---------- */
pushGen=function(d){const W=[7,8,9,9,10][d-1],H=[6,7,7,8,8][d-1],K=[1,2,2,3,3][d-1];
 for(let tr=0;tr<400;tr++){const g=[];for(let y=0;y<H;y++){const r=[];for(let x=0;x<W;x++)r.push(x===0||y===0||x===W-1||y===H-1||(Math.random()<.1)?1:0);g.push(r)}
  const ex=[];for(let x=2;x<W-2;x++)if(!g[H-2][x])ex.push(x);if(!ex.length)continue;const exX=ex[Math.floor(Math.random()*ex.length)],E=[exX,H-1],F=[exX,H-2];
  const free=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(!g[y][x]&&!(Math.abs(x-F[0])<=1&&Math.abs(y-F[1])<=1))free.push([x,y]);if(free.length<K*4+6)continue;
  free.sort(()=>Math.random()-.5);const goals=[];for(const c of free){if(goals.length>=K)break;const [x,y]=c,wl=(g[y-1][x]+g[y+1][x]+g[y][x-1]+g[y][x+1]);if(wl>=2)continue;goals.push(c)}if(goals.length<K)continue;
  let B=goals.map(a=>a.slice());let P=free.find(c=>!goals.some(o=>o[0]===c[0]&&o[1]===c[1])).slice();const isB=(x,y)=>B.findIndex(b=>b[0]===x&&b[1]===y);const D=[[1,0],[-1,0],[0,1],[0,-1]];
  for(let s=0;s<60+d*45;s++){const [dx,dy]=D[Math.floor(Math.random()*4)],nx=P[0]+dx,ny=P[1]+dy;if(g[ny][nx]||isB(nx,ny)>=0||(nx===E[0]&&ny===E[1]))continue;const bi=isB(P[0]-dx,P[1]-dy);if(bi>=0&&Math.random()<.75)B[bi]=[P[0],P[1]];P=[nx,ny]}
  if(B.some(b=>goals.some(o=>o[0]===b[0]&&o[1]===b[1])))continue;if(B.some(b=>b[0]===F[0]&&b[1]===F[1]))continue;
  // hedefler dolunca çıkışın önüne ulaşılabiliyor mu?
  const seen=new Set([F.join()]),q=[F];while(q.length){const [x,y]=q.shift();for(const [dx,dy] of D){const X=x+dx,Y=y+dy;if(g[Y]&&g[Y][X]===0&&!goals.some(o=>o[0]===X&&o[1]===Y)&&!seen.has(X+','+Y)){seen.add(X+','+Y);q.push([X,Y])}}}
  if(!goals.every(o=>D.some(([dx,dy])=>seen.has((o[0]+dx)+','+(o[1]+dy)))))continue;
  return {W,H,g,B,P,O:goals,E,B0:B.map(b=>b.slice()),P0:P.slice(),dir:2,anim:null}}
 return {W:7,H:4,g:[[1,1,1,1,1,1,1],[1,0,0,0,0,0,1],[1,0,0,0,0,0,1],[1,1,1,1,1,1,1]],B:[[3,1]],P:[1,1],O:[[5,1]],E:[3,3],B0:[[3,1]],P0:[1,1],dir:2}};
pushMove=function(S,dx,dy){const L=S.lv;if(L.anim&&performance.now()-L.anim.t0<110)return;const nx=L.P[0]+dx,ny=L.P[1]+dy;L.dir=dx>0?3:dx<0?1:dy<0?0:2;const onPlates=()=>L.O.every(o=>L.B.some(b=>b[0]===o[0]&&b[1]===o[1]));
 if(nx===L.E[0]&&ny===L.E[1]){if(onPlates()){L.anim={t0:performance.now(),from:L.P.slice()};L.P=[nx,ny];S.moves++;setTimeout(()=>pzWin(),250);return}toast('Kapı kapalı: önce tüm basınç taşlarını kayalarla örtmelisin.');return}
 if(L.g[ny][nx])return;const bi=L.B.findIndex(b=>b[0]===nx&&b[1]===ny);let bm=null;
 if(bi>=0){const bx=nx+dx,by=ny+dy;if(L.g[by][bx]||(bx===L.E[0]&&by===L.E[1])||L.B.some(b=>b[0]===bx&&b[1]===by)){sfx('miss-2',.25);return}bm={i:bi,from:L.B[bi].slice()};L.B[bi]=[bx,by];sfx('k:earth1',.35);if(L.O.some(o=>o[0]===bx&&o[1]===by))setTimeout(()=>sfx('n/virix/Item2A',.3),100)}
 L.anim={t0:performance.now(),from:L.P.slice(),bm};L.P=[nx,ny];S.moves++;$('pzmv')&&($('pzmv').textContent=S.moves);if(onPlates()&&!S._open){S._open=1;sfx('k2:lvl',.4);toast('Mühür kapısı açıldı! Çıkışa yürü.')}};
pushHTML=function(S){const L=S.lv,cs=Math.min(56,Math.floor(560/L.W));return '<div class="pzpush2"><canvas id="pushcv" width="'+(L.W*cs)+'" height="'+(L.H*cs+20)+'" data-cs="'+cs+'"></canvas><div class="pzpush2i"><span>Hamle: <b id="pzmv">'+S.moves+'</b></span><span>Ok tuşları / WASD</span></div>'+pzPad()+'</div>'};
function pushDraw(){const S=G.pz,cv=$('pushcv');if(!S||S.type!=='push'||!cv)return;const L=S.lv,c=cv.getContext('2d'),cs=+cv.dataset.cs,now=performance.now(),A=L.anim,k=A?Math.min(1,(now-A.t0)/110):1;c.imageSmoothingEnabled=false;
 c.fillStyle='#14100c';c.fillRect(0,0,cv.width,cv.height);const open=L.O.every(o=>L.B.some(b=>b[0]===o[0]&&b[1]===o[1]));
 for(let y=0;y<L.H;y++)for(let x=0;x<L.W;x++){const X=x*cs,Y=y*cs+20;if(x===L.E[0]&&y===L.E[1]){c.fillStyle='#2a2018';c.fillRect(X,Y-14,cs,cs+14);c.fillStyle=open?'#7fe8ff':'#4a3a2a';c.fillRect(X+cs*.2,Y-10,cs*.6,cs+6);if(open){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.4+.2*Math.sin(now/200);c.fillRect(X,Y-14,cs,cs+14);c.restore()}else{c.fillStyle='#8a6a40';for(let i=0;i<3;i++)c.fillRect(X+cs*.2+i*cs*.22,Y-10,3,cs+6)}continue}
  if(L.g[y][x]){c.fillStyle='#4a4652';c.fillRect(X,Y-14,cs,cs+14);c.fillStyle='#6a6676';c.fillRect(X,Y-14,cs,10);c.fillStyle='#3a3642';for(let i=0;i<3;i++)c.fillRect(X+(i%2?cs*.5:0),Y-4+i*cs/3,1,cs/3);c.fillRect(X,Y-4+cs/3,cs,1);c.fillRect(X,Y-4+2*cs/3,cs,1);continue}
  const h=(x*7+y*13)%5;c.fillStyle=['#5a4a38','#56473a','#5e4e3c','#524436','#5b4b39'][h];c.fillRect(X,Y,cs,cs);c.fillStyle='rgba(0,0,0,.2)';c.fillRect(X,Y+cs-2,cs,2);c.fillRect(X+cs-2,Y,2,cs);c.fillStyle='rgba(255,255,255,.05)';c.fillRect(X,Y,cs,2);
  if(L.O.some(o=>o[0]===x&&o[1]===y)){const on=L.B.some(b=>b[0]===x&&b[1]===y);c.fillStyle=on?'#ffd060':'#8a6a30';c.fillRect(X+cs*.18,Y+cs*.18,cs*.64,cs*.64);c.fillStyle=on?'#fff0b0':'#c89a48';c.fillRect(X+cs*.26,Y+cs*.26,cs*.48,cs*.48);c.fillStyle='#5a3a10';c.font='bold '+Math.round(cs*.36)+'px serif';c.textAlign='center';c.fillText('ᛟ',X+cs/2,Y+cs*.64);
   if(!on){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.25+.2*Math.sin(now/300+x);c.fillStyle='#ffd060';c.fillRect(X+cs*.18,Y+cs*.18,cs*.64,cs*.64);c.restore()}}}
 // kayalar ve oyuncu y sırasıyla
 const ents=L.B.map((b,i)=>{let bx=b[0],by=b[1];if(A&&A.bm&&A.bm.i===i){bx=A.bm.from[0]+(b[0]-A.bm.from[0])*k;by=A.bm.from[1]+(b[1]-A.bm.from[1])*k}return {y:by,f:()=>{const X=bx*cs+cs/2,Y=by*cs+20+cs*.92;c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(X,Y-2,cs*.36,cs*.12,0,0,6.283);c.fill();drawProp(c,'boulder_grey',X,Y,cs/48)}}});
 let px=L.P[0],py=L.P[1];if(A){px=A.from[0]+(L.P[0]-A.from[0])*k;py=A.from[1]+(L.P[1]-A.from[1])*k}
 ents.push({y:py,f:()=>{const X=px*cs+cs/2,Y=py*cs+20+cs*.95;c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(X,Y-2,cs*.22,cs*.08,0,0,6.283);c.fill();if(G.p&&G.p.ch)drawChar(c,G.p.ch,'walk',L.dir,k<1?1+Math.floor(k*8):0,X,Y,cs/64,{})}});
 ents.sort((a,b)=>a.y-b.y).forEach(e=>e.f());requestAnimationFrame(pushDraw)}
{const _rp=renderPuzzle;renderPuzzle=function(){const r=_rp.apply(this,arguments);if(G.pz&&G.pz.type==='push'&&$('pushcv')&&!$('pushcv')._on){$('pushcv')._on=1;requestAnimationFrame(pushDraw)}return r}}

/* ---------- 8) BALIK NOKTALARI: sadece gerçek su kenarında, yolda değil ---------- */
{const _fs=fishSpawn;fishSpawn=function(){_fs.apply(this,arguments);try{const W=G.W;if(!W||!W.wetAt||!G.fspots)return;
 G.fspots=G.fspots.filter(s=>W.wetAt(s.px,s.py)&&!W.wetAt(s.x,s.y)&&(!W.segD||W.segD(s.x,s.y)>60)&&(!W.segD||W.segD(s.px,s.py)>40));
 // eksikse kıyıdan yeni nokta ara
 for(const pd of (W.ponds||[])){if(G.fspots.length>=6)break;for(let t=0;t<80;t++){const a=Math.random()*TAU,rr=pd.r*(.6+Math.random()*.7),x=pd.x+Math.cos(a)*rr,y=pd.y+Math.sin(a)*rr*.75;
  if(W.wetAt(x,y))continue;const bx=x-Math.cos(a)*50,by=y-Math.sin(a)*40;if(!W.wetAt(bx,by)||blockedAt(x,y,14)||(W.segD&&W.segD(x,y)<60)||G.fspots.some(s=>Math.hypot(s.x-x,s.y-y)<300))continue;G.fspots.push({x,y,px:bx,py:by,cd:0});break}}}catch(e){console.warn(e)}}}

/* ---------- 9) BİNEK: inince binek yerinde kalıp kaybolur, hız hemen düşer ---------- */
rideToggle=function(){const p=G.p;if(!p||!p.mount||G.rideAnim)return;const up=!!p.noRide;p.dest=null;p.pend=null;
 if(up){p.noRide=false;G.rideAnim={t:0,up:true,dur:.45};sfx('k2:lvl',.3);setTimeout(()=>{G.rideAnim=null},450)}
 else{p.noRide=true;G.rideAnim={t:0,up:false,dur:.8,x:p.x,y:p.y,face:G.mFace||1};sfx('k:cloth1',.35);setTimeout(()=>{G.rideAnim=null},800);recalc(p)}};
{const _dm=drawPlayerMap;drawPlayerMap=function(c,p){const A=G.rideAnim;if(A&&!A.up&&p.mount){const v=MOUNTV[p.mount];if(v){A.t=Math.min(A.dur,A.t+1/60);const k=A.t/A.dur;c.save();c.globalAlpha=1-k;mountFrame(c,v,A.x,A.y,A.face,false,G.t);c.restore()}G.rideAnim=null;try{return _dm.apply(this,arguments)}finally{G.rideAnim=A}}
 if(A&&A.up){p.dest=null}return _dm.apply(this,arguments)}}

/* =======================================================================
   MODULE: js/features/world/settlement-generation-and-npcs.js
   ======================================================================= */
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

/* =======================================================================
   MODULE: js/features/world/field-bosses-and-gatherables.js
   ======================================================================= */
/* ==== Eldoria 7.4: anıtlar, saha bossları, meslek kademeleri, mantarlar, mühür sunakları, sade harita ==== */

/* ---------- 1) GEREKSİZ HARİTA SÜSLERİ: yarım variller, sandıklar, kütükler kalkar; mantarlar toplanabilir ---------- */
for(const k in THM){const T=THM[k];if(T.deco)T.deco=T.deco.filter(d=>!/^(barrel|crate|stump_s|mush_red|mush_brown)$/.test(d));T._mush=/forest|meadow|swamp|cave|cursed|coast|snow/.test(k)}
const MUSH={mush_red:['Benekli Mantar','#e05a4a'],mush_brown:['Kahverengi Mantar','#b08050']};
Object.assign(MAT,{'Benekli Mantar':{v:4},'Kahverengi Mantar':{v:3}});
function mushSpawn(){const W=G.W,T=W&&W.T;if(!W)return;G.events=(G.events||[]).filter(e=>e.k!=='mush');const n=T&&T._mush?46:14;
 for(let i=0,t=0;i<n&&t<900;t++){const x=rnd(300,WZ.w-300),y=rnd(260,WZ.h-260);if(blockedAt(x,y,14)||W.segD(x,y)<50||Math.hypot(x-W.camp.x,y-W.camp.y)<W.camp.r+200||(W.towns||[]).some(q=>Math.hypot(x-q.x,y-q.y)<q.r+120))continue;
  const k=Math.random()<.4?'mush_red':'mush_brown';G.events.push({k:'mush',mk:k,x,y,t:1e9,zi:G.zi});i++}}
{const _sn=spawnNodes;spawnNodes=function(){const r=_sn.apply(this,arguments);try{mushSpawn()}catch(e){}return r}}
{const _de=drawEvent;drawEvent=function(c,ev,hv){if(ev.k==='mush'){if(hv)glowXY(c,ev.x,ev.y-8,26,'rgba(255,230,160,.35)');drawProp(c,ev.mk,ev.x,ev.y,1);return}return _de.apply(this,arguments)}}
{const _ue=useEvent;useEvent=function(ev){if(ev.k==='mush'){const M=MUSH[ev.mk],P=profGet('forage'),n=1+(Math.random()<P.lv/30?1:0);addMat(M[0],n);profXp('forage',1.5,'Toplayıcılık');ev.t=0;G.events=G.events.filter(e=>e!==ev);sfx('k:cloth1',.35);txt(ev.x,ev.y-30,'+'+n+' '+M[0],M[1]);p_saveSoon&&p_saveSoon();return}return _ue.apply(this,arguments)}}
{const _mt=mapTipHTML;mapTipHTML=function(o){if(o&&o.t==='v'&&o.o&&o.o.k==='mush'){const M=MUSH[o.o.mk];return '<div class=ttl style="color:'+M[1]+'">'+M[0]+'</div><p class=mt>Tıkla: topla</p>'}return _mt.apply(this,arguments)}}
COOKR.push(['Mantar Şiş',3,{'Kahverengi Mantar':3,'Av Eti':1},null,8,p=>mapBuff('def',.1,700,'Mantar Şiş'),'12 dk +%10 savunma'],
 ['Benekli Mantar Çorbası',10,{'Benekli Mantar':2,'Kahverengi Mantar':2},null,30,p=>mapBuff('atk',.14,900,'Benekli Mantar Çorbası'),'15 dk +%14 saldırı'],
 ['Mantar Çayı',6,{'Kahverengi Mantar':2,'Kanotu':1},null,12,p=>slotSet('d','regen',.01,900,'Mantar Çayı'),'🍺 İçecek · 15 dk: her saniye canın %1\'i yenilenir','drink']);
COOKR.sort((a,b)=>a[1]-b[1]);
RCP.push(['m14a','Mantar Özütü ×2','alch',4,{'Benekli Mantar':2,'Gümüşyaprak':1},20,p=>{p.pot.mp+=2},'2 Kaynak İksiri'],
 ['m14b','Zehir Mantarı Yağı','alch',12,{'Benekli Mantar':4,'Kanotu':2},80,p=>mapBuff('atk',.12,900,'Zehir Mantarı Yağı'),'15 dk +%12 saldırı (iksir yuvası)']);

/* ---------- 2) MESLEK KADEMELERİ: bölgeye göre bakır → yıldız demiri; kademe için meslek seviyesi gerekir ---------- */
const TIERREQ=[1,10,20,30,40];
{const _ns=nodeStart;nodeStart=function(n){const P=profGet(n.k),need=TIERREQ[(n.tier||1)-1]||1;if(P.lv<need){const K=NODEK[n.k];toast(K.mats[(n.tier||1)-1]+' için '+(PROFN[n.k]||K.sk)+' '+need+' gerekir (sende '+P.lv+').');sfx('miss-2',.3);return}return _ns.apply(this,arguments)}}
{const _ny=nodeYield;nodeYield=function(n){const P=profGet(n.k),need=TIERREQ[(n.tier||1)-1]||1,over=P.lv-need;const _px=profXp;if(over>=15)profXp=function(k,v,l){return _px(k,v*.25,l)};try{return _ny.apply(this,arguments)}finally{profXp=_px}}}
{const _mt=mapTipHTML;mapTipHTML=function(o){const h=_mt.apply(this,arguments);try{if(o&&o.t==='n'&&o.o){const n=o.o,need=TIERREQ[(n.tier||1)-1]||1,P=profGet(n.k);return h+'<div class=trow><span>Gerekli</span><b style="color:'+(P.lv>=need?'#7be07b':'#ff7a6a')+'">'+(PROFN[n.k]||'')+' '+need+'</b></div>'}}catch(e){}return h}}
// balıkçılık: bölge kademesi nadir balığı belirler, nadir balık meslek seviyesi ister
fishRoll=function(){const P=profGet('fish'),zt=Math.min(4,Math.floor(G.zi/5)),w=[Math.max(8,60-zt*12),30+zt*2,8+zt*6+P.lv*.15,1+zt*2.2+P.lv*.05,.05+zt*.35+P.lv*.008];let r=rollW(w);
 const cap=P.lv>=30?4:P.lv>=18?3:P.lv>=8?2:1;r=Math.min(r,cap);const L=FISH.filter(f=>f[1]===r);return pick(L)};

/* ---------- 3) SAHA BOSSLARI: anıt yok, duyuru var; daha zor; kalıcı "Av Şanı" ödülü ---------- */
{const _nf=newFoe0;newFoe0=function(type){const f=_nf.apply(this,arguments);try{const d=EN[type];if(f&&d&&d.fb&&!d.dg){f.maxHp=Math.round(f.maxHp*1.55);f.hp=f.maxHp;f.atk=Math.round(f.atk*1.22);f.def=Math.round(f.def*1.2);f.spd=(f.spd||10)+2;f.crit=(f.crit||5)+5}}catch(e){}return f}}
{const _rd=rollDrops;rollDrops=function(f){const r=_rd.apply(this,arguments);try{if(f&&f.d&&f.d.fb&&!f.d.dg){const p=G.p;G.events=G.events.filter(e=>!(e.k==='mon9'&&!e.big));p.huntN=(p.huntN||0)+1;recalc(p);
  const it=genItem(G.Z.lv[1]+1,rollW([0,0,55,38,7,0]),undefined,p.cls);giveItem(it);addMat('Şeref Nişanı',3);
  banner('☠ '+f.d.n.split(',')[0]+' düştü!','Av Şanı +1 · kalıcı +%0,5 saldırı ve can');feed('<b style="color:#ffa040">☠ '+f.d.n.split(',')[0]+' düştü.</b> Ganimet: <span style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</span>, 3 Şeref Nişanı',1);sfx('k2:win',.45)}}catch(e){}return r}}
{const _sw=spawnWorld;spawnWorld=function(){const r=_sw.apply(this,arguments);try{G.events=(G.events||[]).filter(e=>!(e.k==='mon9'&&!e.big))}catch(e){}return r}}
{const _rc=recalc;recalc=function(p){const r=_rc.apply(this,arguments);try{const n=p.huntN||0;if(n){p.atk=Math.round(p.atk*(1+n*.005));p.maxHp=Math.round(p.maxHp*(1+n*.005))}}catch(e){}return r}}
{const _ml=mapBuffList;mapBuffList=function(){const L=_ml.apply(this,arguments),p=G.p;if(p&&p.huntN)L.push({ic:'☠',c:'#ffa040',n:'Av Şanı ×'+p.huntN,v:'+%'+(p.huntN*.5).toFixed(1)+' saldırı ve can',src:'Kesilen saha bossları (kalıcı)'});return L}}
if(!SAVEF.includes('huntN'))SAVEF.push('huntN','dgCd','dgDone');

/* ---------- 4) BÖLGE BOSSU ANITI: kaidede taşa dönmüş boss heykeli, mangallar, sancaklar ---------- */
const MONC={};
function stoneStatue(key){if(MONC[key])return MONC[key];const d=EN[key];if(!d)return null;const cv=document.createElement('canvas');cv.width=320;cv.height=320;const c=cv.getContext('2d');c.imageSmoothingEnabled=false;
 try{drawMon(c,d,160,300,1.15,1,{t:0})}catch(e){return null}
 const o=document.createElement('canvas');o.width=320;o.height=320;const g=o.getContext('2d');g.imageSmoothingEnabled=false;g.filter='brightness(0)';for(const [dx,dy] of [[2,0],[-2,0],[0,2],[0,-2]])g.drawImage(cv,dx,dy);g.filter='grayscale(1) sepia(.35) brightness(.95) contrast(1.25)';g.drawImage(cv,0,0);g.filter='none';
 return MONC[key]=o}
const pedestal=()=>pxCanvas('ped14',48,26,(P,R)=>{const L='#b8b0a0',M='#8e877a',D='#5e5850',K='#25221e',GD='#e8c06a';
 R(2,14,44,12,K);R(3,15,42,10,M);R(3,15,42,2,L);for(let x=5;x<45;x+=8)R(x,19,1,6,D);R(3,23,42,2,D);
 R(8,4,32,11,K);R(9,5,30,9,M);R(9,5,30,2,L);R(9,12,30,2,D);R(18,7,12,4,'#3a2a10');R(19,8,10,2,GD);P(19,8,'#fff2c0')});
const brazier=()=>pxCanvas('brz14',12,16,(P,R)=>{const K='#1a1410',I='#4a4038',H='#7a6e60';R(1,2,10,4,K);R(2,3,8,2,I);R(2,3,8,1,H);R(4,6,4,2,K);R(5,8,2,6,I);R(2,13,8,3,K);R(3,14,6,1,I)});
function drawFlame(c,x,y,s,t){c.save();c.globalCompositeOperation='lighter';glowXY(c,x,y-6*s,34*s,'rgba(255,150,40,.35)');for(let i=0;i<5;i++){const k=(t*1.6+i/5)%1,w=(1-k)*7*s;c.globalAlpha=1-k;c.fillStyle=k<.35?'#fff2b0':k<.7?'#ffb040':'#ff5a20';c.fillRect(Math.round(x-w/2+Math.sin(t*9+i)*2*s),Math.round(y-k*22*s),Math.max(2,w),Math.max(2,3*s))}c.restore()}
{const _de=drawEvent;drawEvent=function(c,ev,hv){if(ev.k!=='mon9'||!ev.big)return _de.apply(this,arguments);const t=G.t,x=ev.x,y=ev.y,key=ev.key||(G.Z&&G.Z.boss);
 drawShadow(c,x,y,80);c.save();c.globalCompositeOperation='lighter';glowXY(c,x,y-110,150,'rgba(255,210,120,'+(.12+Math.sin(t*1.5)*.04)+')');c.restore();
 for(const dx of [-120,120])drawProp(c,'td_ban_r',x+dx,y-10,1.6);
 const pd=pedestal();c.save();c.imageSmoothingEnabled=false;c.drawImage(pd,Math.round(x-72),Math.round(y-78),144,78);c.restore();
 const d=key&&EN[key];let st=0;if(d){try{c.save();c.imageSmoothingEnabled=false;c.filter='brightness(0)';for(const [dx,dy] of [[2,0],[-2,0],[0,2],[0,-2]])drawMon(c,d,x+dx,y-68+dy,1.05,1,{t:0,filter:'brightness(0)'});c.filter='grayscale(1) sepia(.35) brightness(1.05) contrast(1.2)';drawMon(c,d,x,y-68,1.05,1,{t:0,filter:'grayscale(1) sepia(.35) brightness(1.05) contrast(1.2)'});c.restore();st=monH(d,1.05)}catch(e){c.restore()}}if(!st)drawProp(c,'td_monument',x,y-60,1.6);
 const bz=brazier();for(const dx of [-78,78]){c.save();c.imageSmoothingEnabled=false;c.drawImage(bz,x+dx-18,y-48,36,48);c.restore();drawFlame(c,x+dx,y-42,1.4,t+dx)}
 if(hv||Math.hypot(G.p.x-x,G.p.y-y)<300)label(c,'✦ '+ev.n+' · Zafer Anıtı',x,y-(st?st+90:180),'#f0dca8',12)}}
{const _sw=spawnWorld;spawnWorld=function(){const r=_sw.apply(this,arguments);try{for(const e of G.events)if(e.k==='mon9'&&e.big)e.key=G.Z.boss}catch(e){}return r}}

/* ---------- 5) MÜHÜR SUNAKLARI: kaide, yüzen rün kristali, rün taşları, mangallar ---------- */
const dais=()=>pxCanvas('dais14',46,18,(P,R)=>{const L='#b4ac9c',M='#8a8376',D='#5c564e',K='#221f1b';for(let y=0;y<18;y++)for(let x=0;x<46;x++){const dx=(x-23)/23,dy=(y-7)/7;if(dx*dx+dy*dy<=1)P(x,y,dx*dx+dy*dy>.82?K:y<5?L:M)}R(2,8,42,6,D);R(1,10,44,5,K);R(2,10,42,3,D);for(let x=5;x<42;x+=7)R(x,10,1,4,K);for(let y=0;y<9;y++)for(let x=0;x<46;x++){const dx=(x-23)/23,dy=(y-7)/7;if(dx*dx+dy*dy<=.82)P(x,y,(x+y)%9===0?D:y<4?L:M)}});
const runeStone=()=>pxCanvas('rst14',8,14,(P,R)=>{R(1,1,6,13,'#221f1b');R(2,2,4,11,'#7e776b');R(2,2,4,2,'#a8a090');R(5,4,1,8,'#5c564e')});
function crystal(c,x,y,col,t){const h=Math.sin(t*2)*5;c.save();c.globalCompositeOperation='lighter';glowXY(c,x,y+h,40,col+'77');c.restore();c.save();c.translate(Math.round(x),Math.round(y+h));c.fillStyle='#14101a';c.beginPath();c.moveTo(0,-20);c.lineTo(10,0);c.lineTo(0,20);c.lineTo(-10,0);c.closePath();c.fill();c.fillStyle=col;c.beginPath();c.moveTo(0,-17);c.lineTo(8,0);c.lineTo(0,17);c.lineTo(-8,0);c.closePath();c.fill();c.fillStyle='rgba(255,255,255,.65)';c.beginPath();c.moveTo(0,-15);c.lineTo(4,-2);c.lineTo(0,0);c.lineTo(-3,-2);c.closePath();c.fill();c.restore()}
drawPuz=function(c,z,hv){const done=G.p.puz&&G.p.puz[z.id],T=PZT[z.type],t=G.t,x=z.x,y=z.y;
 drawShadow(c,x,y+4,64);const ds=dais();c.save();c.imageSmoothingEnabled=false;c.drawImage(ds,Math.round(x-69),Math.round(y-24),138,54);c.restore();
 if(!done){c.save();c.globalAlpha=.55+Math.sin(t*2)*.2;c.strokeStyle=T.c;c.lineWidth=2;c.beginPath();c.ellipse(x,y+2,52,17,0,0,TAU);c.stroke();c.fillStyle=T.c;for(let i=0;i<8;i++){const a=i/8*TAU+t*.4;c.fillRect(Math.round(x+Math.cos(a)*52)-2,Math.round(y+2+Math.sin(a)*17)-2,4,4)}c.restore()}
 const rs=runeStone();for(const [dx,dy] of [[-58,-6],[58,-6],[-40,14],[40,14]]){c.save();c.imageSmoothingEnabled=false;c.drawImage(rs,Math.round(x+dx-8),Math.round(y+dy-28),16,28);c.restore();if(!done){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.6+Math.sin(t*3+dx)*.3;c.fillStyle=T.c;c.fillRect(Math.round(x+dx-1),Math.round(y+dy-20),3,6);c.restore()}}
 drawProp(c,'pillar',x,y-4,1.05,done?.7:null);
 if(!done)crystal(c,x,y-226,T.c,t);
 if(hv||(!done&&Math.hypot(G.p.x-x,G.p.y-y)<260)){c.save();c.font='bold 13px "Alegreya Sans",sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#000';const s=done?'Çözülmüş Mühür':'Kadim Mühür: '+T.n;c.strokeText(s,x,y-262);c.fillStyle=done?'#9a9080':T.c;c.fillText(s,x,y-262);c.restore()}};
// büyük şehirlerde sütunlu cadde
{const _bt=buildTowns;buildTowns=function(o){const w=_bt.apply(this,arguments);try{const C=o.camp,t=C.tier||0;if(t>=1){const P=C._p,pr=P.pr;for(const sx of [-1,1])for(const k of [0,1,2]){const x=C.x+sx*58,y=C.y-pr-70-k*120;if(y<C.y-P.B+120)continue;o.obs.push({x,y,k:'pillar',s:1,r:12})}
 for(const sx of [-1,1])for(const sy of [-1,1])o.obs.push({x:C.x+sx*(pr+26),y:C.y+sy*58,k:'pillar',s:.95,r:12})}}catch(e){}return w}}

/* =======================================================================
   MODULE: js/features/world/dungeons.js
   ======================================================================= */
/* ==== Eldoria 7.4: KEŞFEDİLEBİLİR ZİNDANLAR — her bölgede 2-3 giriş; odalar, kapılar, tuzaklar, mühür bulmacaları, boss ==== */
const DGT=48,DGN=['Unutulmuş Mahzen','Kemik Çukuru','Gölge Lağımı','Batık Tapınak','Kara Maden','Örümcek Yuvası','Yankı Mağarası','Mühürlü Kripta','Kızıl Kuyu','Taş Labirent','Sessiz Katakomp','Kayıp Hazine Odası'];
const DGROMAN=['I','II','III'];
function dgRng(s){let a=s>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function dgPal(th){return /volcano|dragon/.test(th)?{f:['#3a3230','#332b29','#42383a'],m:'#1c1716',w:['#5a4440','#46342f','#2c201d'],t:'#120c0b',acc:'#ff5a2a'}:/snow|sky|crystal/.test(th)?{f:['#5e6a76','#54606c','#687480'],m:'#2c343c',w:['#8a98a6','#6e7c8a','#4a5664'],t:'#141a20',acc:'#9fe0ff'}:/desert|canyon/.test(th)?{f:['#8a7452','#7c6848','#94805c'],m:'#4a3c28',w:['#b0966a','#927a52','#6a563a'],t:'#1e170e',acc:'#ffd27a'}:/shadow|void|cursed/.test(th)?{f:['#4a4250','#423a48','#544a5a'],m:'#221c28',w:['#6a5e74','#544a5e','#3a3242'],t:'#0e0a12',acc:'#c08aff'}:/cave/.test(th)?{f:['#5c4c3e','#544536','#665446'],m:'#2c221a',w:['#7a6450','#62503e','#44362a'],t:'#140f0b',acc:'#ffb060'}:{f:['#5a5650','#504c46','#64605a'],m:'#2c2925',w:['#7a746a','#625c52','#46413a'],t:'#141210',acc:'#ffc070'}}

/* ---------- girişler ---------- */
function dgEntrances(){const W=G.W,zi=G.zi,R=dgRng(zi*9173+77),n=zi===0?2:3,L=[];for(let t=0;t<4000&&L.length<n;t++){const x=500+R()*(WZ.w-1000),y=400+R()*(WZ.h-800);
 if(blockedAt(x,y,40)||blockedAt(x-60,y,20)||blockedAt(x+60,y,20)||W.segD(x,y)<90||W.segD(x,y)>700)continue;if(Math.hypot(x-W.camp.x,y-W.camp.y)<W.camp.r+900)continue;if((W.towns||[]).some(q=>Math.hypot(x-q.x,y-q.y)<q.r+500))continue;
 if(Math.hypot(x-W.boss.x,y-W.boss.y)<800||L.some(q=>Math.hypot(q.x-x,q.y-y)<1800)||(W.puz||[]).some(q=>Math.hypot(q.x-x,q.y-y)<400))continue;
 const i=L.length,tier=Math.min(2,i);L.push({id:'dg'+zi+'_'+i,x,y,tier,name:DGN[(zi*3+i*5)%DGN.length],lv:Math.min(100,G.Z.lv[1]+tier*2)})}return L}
function dgEnsure(){try{if(!G.W||!G.p||G.trans||!G.events)return;if(G.events.some(e=>e.k==='dgent'&&e.zi===G.zi))return;G.events=G.events.filter(e=>e.k!=='dgent');const L=G._dgL&&G._dgL.zi===G.zi?G._dgL.L:(G._dgL={zi:G.zi,L:dgEntrances()}).L;for(const d of L)G.events.push(Object.assign({k:'dgent',pzo:1,t:1e12,zi:G.zi},d))}catch(e){console.warn(e)}}
setInterval(dgEnsure,700);
const caveMouth=th=>pxCanvas('cave14'+th,44,30,(P,R)=>{const C=dgPal(th);const r=C.w;for(let y=0;y<30;y++)for(let x=0;x<44;x++){const dx=(x-22)/22,dy=(y-30)/28;const d=dx*dx+dy*dy;if(d<1)P(x,y,d>.86?'#1a1410':y<8?r[0]:(x+y*3)%11===0?r[2]:r[1])}
 for(let y=10;y<30;y++)for(let x=13;x<31;x++){const dx=(x-22)/9,dy=(y-30)/19;if(dx*dx+dy*dy<1)P(x,y,dx*dx+dy*dy>.8?'#0e0a08':'#050403')}
 R(12,11,2,19,'#4a3018');R(30,11,2,19,'#4a3018');R(12,10,20,2,'#5e3c1e');R(12,10,20,1,'#7a5228');for(const x of [16,22,27])P(x,13,'#2a1a0c')});
function dgCdLeft(id){const c=(G.p.dgCd||{})[id]||0;return Math.max(0,c-Date.now())}
{const _de=drawEvent;drawEvent=function(c,ev,hv){if(ev.k!=='dgent')return _de.apply(this,arguments);const th=(G.Z&&G.Z.theme)||'meadow',im=caveMouth(th),x=ev.x,y=ev.y,t=G.t;
 drawShadow(c,x,y,70);c.save();c.imageSmoothingEnabled=false;c.drawImage(im,Math.round(x-66),Math.round(y-90),132,90);c.restore();
 const cd=dgCdLeft(ev.id);if(!cd){for(const dx of [-48,48])drawFlame(c,x+dx,y-58,1,t+dx)}
 c.save();c.globalCompositeOperation='lighter';glowXY(c,x,y-30,hv?70:50,cd?'rgba(120,120,140,.15)':'rgba(255,140,60,.18)');c.restore();
 if(hv||Math.hypot(G.p.x-x,G.p.y-y)<420)label(c,'⛫ '+ev.name+' '+DGROMAN[ev.tier]+' · Sv '+ev.lv+(cd?' · mühürlü':''),x,y-104,cd?'#9a9080':'#ffb070',12)}}
{const _mt=mapTipHTML;mapTipHTML=function(o){if(o&&o.t==='v'&&o.o&&o.o.k==='dgent'){const e=o.o,cd=dgCdLeft(e.id),dn=(G.p.dgDone||{})[e.id]||0;return '<div class=ttl style="color:#ffb070">⛫ '+e.name+' '+DGROMAN[e.tier]+'</div><div class=trow><span>Seviye</span><b>'+e.lv+'</b></div><div class=trow><span>Zorluk</span><b>'+['Zor','Çok zor','Ölümcül'][e.tier]+'</b></div><div class=trow><span>Temizlendi</span><b>'+dn+' kez</b></div><p>Odalar, tuzaklar, mühürlü kapılar ve en dipte bir zindan efendisi.</p><p class=mt>'+(cd?'Yeniden açılmasına '+Math.ceil(cd/60000)+' dk':'Tıkla: içeri gir')+'</p>'}return _mt.apply(this,arguments)}}
{const _ue=useEvent;useEvent=function(ev){if(ev.k!=='dgent')return _ue.apply(this,arguments);const cd=dgCdLeft(ev.id);if(cd){toast('Giriş mühürlü. '+Math.ceil(cd/60000)+' dk sonra yeniden açılır.');return}
 askConfirm('<b>'+ev.name+' '+DGROMAN[ev.tier]+'</b> · Sv '+ev.lv+'<br><small>İçeride tuzaklar ve güçlü yaratıklar var. Çıkarsan ilerlemen kaybolur.</small>',()=>dgEnter(ev))}}

/* ---------- üretim ---------- */
function dgGen(E,att){const R=dgRng(E.id.split('').reduce((a,c)=>a*31+c.charCodeAt(0),7)+((G.p.dgDone||{})[E.id]||0)*101+(att||0)*7919),W=64,H=48,g=[];for(let y=0;y<H;y++)g.push(new Uint8Array(W));
 const TY=[['start','mon','plates','seal','mon','boss'],['start','mon','plates','mon','seal','rest','mon','boss'],['start','mon','plates','mon','chest','seal','mon','rest','key','boss']][E.tier];
 const rooms=[];let tries=0,fails=0;while(rooms.length<TY.length&&tries++<6000){const w=TY[rooms.length]==='boss'?13:7+Math.floor(R()*4),h=TY[rooms.length]==='boss'?10:6+Math.floor(R()*3);let x,y;
  if(!rooms.length){x=3;y=Math.floor(H/2-h/2)}else{const p=rooms[rooms.length-1],a=R()*Math.PI*2,d=11+R()*7;x=Math.round(p.x+p.w/2+Math.cos(a)*d-w/2);y=Math.round(p.y+p.h/2+Math.sin(a)*d*.8-h/2)}
  if(x<2||y<2||x+w>W-2||y+h>H-2||rooms.some(q=>x<q.x+q.w+3&&x+w+3>q.x&&y<q.y+q.h+3&&y+h+3>q.y)){if(++fails>120&&rooms.length>1){rooms.pop();fails=0}continue}fails=0;rooms.push({x,y,w,h,type:TY[rooms.length],i:rooms.length})}
 if(rooms.length<TY.length)return null;
 for(const r of rooms)for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++)g[y][x]=1;
 const corr=[];for(let i=1;i<rooms.length;i++){const a=rooms[i-1],b=rooms[i],ax=Math.floor(a.x+a.w/2),ay=Math.floor(a.y+a.h/2),bx=Math.floor(b.x+b.w/2),by=Math.floor(b.y+b.h/2),cells=[];
  const hf=R()<.5;let x=ax,y=ay;const step=(tx,ty)=>{while(x!==tx||y!==ty){if(x!==tx)x+=Math.sign(tx-x);else y+=Math.sign(ty-y);if(!g[y][x]){g[y][x]=2;cells.push([x,y])}}};if(hf){step(bx,ay);step(bx,by)}else{step(ax,by);step(bx,by)}corr.push(cells)}
 const inRoom=(x,y)=>rooms.find(r=>x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h);const free=(r,m)=>{for(let t=0;t<200;t++){const x=r.x+m+Math.floor(R()*(r.w-m*2)),y=r.y+m+Math.floor(R()*(r.h-m*2));if(!objs.some(o=>o.tx===x&&o.ty===y))return [x,y]}return [r.x+1,r.y+1]};
 const objs=[],mons=[],zm=G.Z.mons.filter(k=>!EN[k].boss&&!EN[k].rare&&!EN[k].fb),lv=E.lv;
 const grp=(r,n,boss)=>{const [x,y]=free(r,1);const list=[];for(let k=0;k<n;k++)list.push({type:pick(zm),lvl:lv+Math.floor(R()*2),elite:R()<.35+E.tier*.1});mons.push({x:(x+.5)*DGT,y:(y+.5)*DGT,hx:(x+.5)*DGT,hy:(y+.5)*DGT,room:r.i,list,type:list[0].type,alive:true,t:R()*5,face:1})};
 const ob=(k,r,o)=>{const [x,y]=free(r,1);objs.push(Object.assign({k,tx:x,ty:y,x:(x+.5)*DGT,y:(y+.5)*DGT,room:r.i},o||{}));return objs[objs.length-1]};
 for(const r of rooms){if(r.type==='start'){ob('exit',r,{solid:1})}
  if(r.type==='mon'){grp(r,2+E.tier>2?3:2);grp(r,2+(R()<.5?1:0))}
  if(r.type==='plates'){for(let k=0;k<3;k++)ob('plate',r,{on:0});grp(r,2)}
  if(r.type==='seal')ob('seal',r,{solid:1,pz:pick(['lights','pipes','dials','code','flood']),done:0});
  if(r.type==='chest'){ob('chest',r,{solid:1,rar:2+(R()<.3?1:0)});grp(r,3)}
  if(r.type==='rest')ob('shrine',r,{solid:1,used:0});
  if(r.type==='key'){ob('chest',r,{solid:1,key:1,rar:2});grp(r,3);grp(r,2)}
  if(r.type==='boss'){const base=zm.slice().sort((a,b)=>(EN[b].hp||1)-(EN[a].hp||1))[0],bk='dgb_'+E.id;EN[bk]=Object.assign({},EN[base],{n:EN[base].n.split(',')[0]+', Zindan Efendisi',fb:1,dg:1,sc:(EN[base].sc||1)*1.35,hp:(EN[base].hp||1)*3.4,atk:(EN[base].atk||1)*1.3,mm:[base],xp:(EN[base].xp||1)*5,g:(EN[base].g||1)*5});
   const cx=r.x+Math.floor(r.w/2),cy=r.y+Math.floor(r.h/2);mons.push({x:(cx+.5)*DGT,y:(cy+.5)*DGT,hx:(cx+.5)*DGT,hy:(cy+.5)*DGT,room:r.i,list:[{type:bk,lvl:lv+2,elite:false}],type:bk,boss:1,alive:true,t:0,face:-1})}
  // süs
  for(let k=0;k<2+Math.floor(R()*3);k++){const [x,y]=free(r,0);objs.push({k:'deco',d:pick(['skull','bone','ribs','bone','barrel','crate','skullpike']),tx:x,ty:y,x:(x+.5)*DGT,y:(y+.5)*DGT+10,room:r.i})}
  for(let x=r.x+1;x<r.x+r.w-1;x+=4)if(R()<.8)objs.push({k:'torch',x:(x+.5)*DGT,y:r.y*DGT-6,tx:x,ty:r.y-1})}
 // tuzaklar: koridorlarda dikenler
 const tc=corr.map((c,i)=>[c,i]).filter(([c])=>c.length>4).sort(()=>R()-.5).slice(0,1+E.tier);for(const [c] of tc){const s=1+Math.floor(R()*(c.length-4));for(let k=0;k<3;k++){const [x,y]=c[s+k];objs.push({k:'spike',tx:x,ty:y,x:(x+.5)*DGT,y:(y+.5)*DGT,off:k*.35+R()*.2})}}
 // kapılar: odaya giriş şartı
 const gates=[];for(let i=1;i<rooms.length;i++){const prev=rooms[i-1].type,need=rooms[i].type==='boss'&&TY.includes('key')?'key':prev==='plates'?'plates':prev==='seal'?'seal':rooms[i].type==='boss'?'clear':null;if(!need)continue;
  const r=rooms[i],cells=[];for(let x=r.x-1;x<=r.x+r.w;x++)for(let y=r.y-1;y<=r.y+r.h;y++){const edge=x===r.x-1||x===r.x+r.w||y===r.y-1||y===r.y+r.h;if(!edge||x<0||y<0||x>=W||y>=H)continue;if(g[y][x]===2)cells.push([x,y])}
  gates.push({room:i,need,prev:i-1,cells,open:false})}
 return {W,H,g,rooms,objs,mons,gates,E,pal:dgPal((G.Z&&G.Z.theme)||'meadow'),start:[(rooms[0].x+2.5)*DGT,(rooms[0].y+rooms[0].h/2+.5)*DGT]}}

/* ---------- çizim önbelleği ---------- */
function dgBake(D){const P=D.pal,cv=document.createElement('canvas');cv.width=D.W*DGT;cv.height=D.H*DGT;const c=cv.getContext('2d');c.imageSmoothingEnabled=false;const R=dgRng(7);
 const tile=(k,f)=>pxCanvas('dgt_'+P.t+k,16,16,f);
 const fl=[0,1,2].map(v=>tile('f'+v,(Pp,Rr)=>{Rr(0,0,16,16,P.m);const st=[[0,0,8,8],[8,0,8,8],[0,8,8,8],[8,8,8,8]];st.forEach(([x,y,w,h],i)=>{const col=P.f[(i+v)%3];Rr(x+1,y+1,w-1,h-1,col);Rr(x+1,y+1,w-1,1,P.f[(i+v+1)%3]);Rr(x+1,y+1,1,h-1,P.f[(i+v+1)%3]);Rr(x+1,y+h-1,w-1,1,P.m);if((i+v)%3===1){Pp(x+3,y+4,P.m);Pp(x+4,y+5,P.m)}if((i*3+v)%4===0)Pp(x+5,y+3,P.f[(i+v+2)%3])})}));
 const face=tile('w',(Pp,Rr)=>{Rr(0,0,16,16,P.w[1]);for(let r=0;r<4;r++){const o=r%2?4:0;Rr(0,r*4+3,16,1,P.w[2]);for(let x=o;x<16;x+=8)Rr(x,r*4,1,3,P.w[2]);Rr(0,r*4,16,1,P.w[0])}Rr(0,15,16,1,P.t)});
 const top=tile('t',(Pp,Rr)=>{Rr(0,0,16,16,P.t);for(let i=0;i<5;i++)Pp((i*7)%16,(i*11)%16,P.w[2])});
 for(let y=0;y<D.H;y++)for(let x=0;x<D.W;x++){const v=D.g[y][x],X=x*DGT,Y=y*DGT;if(v){c.drawImage(fl[(x*7+y*13)%3],X,Y,DGT,DGT)}else{const below=y+1<D.H&&D.g[y+1][x];c.drawImage(below?face:top,X,Y,DGT,DGT);
  if(!below){if(x>0&&D.g[y][x-1]){c.fillStyle=P.w[0];c.fillRect(X,Y,3,DGT)}if(x+1<D.W&&D.g[y][x+1]){c.fillStyle=P.w[0];c.fillRect(X+DGT-3,Y,3,DGT)}if(y>0&&D.g[y-1][x]){c.fillStyle=P.w[2];c.fillRect(X,Y,DGT,4)}}}}
 // köşe gölgeleri
 c.fillStyle='rgba(0,0,0,.28)';for(let y=1;y<D.H;y++)for(let x=0;x<D.W;x++)if(D.g[y][x]&&!D.g[y-1][x])c.fillRect(x*DGT,y*DGT,DGT,10);
 return cv}

/* ---------- giriş / çıkış ---------- */
let DG=null;
function dgEnter(E){if(G.bt||DG)return;let D=null;for(let k=0;k<8&&!D;k++)D=dgGen(E,k);if(!D){toast('Zindan kapısı açılmadı, biraz sonra yeniden dene.');return}
 closeAll();D.img=dgBake(D);D.px=D.start[0];D.py=D.start[1];D.path=[];D.t=0;D.safe=1.5;D.dir=2;D.mv=false;D.got={gold:0,items:[]};D.key=0;D.runId='dgpz'+Date.now();
 DG=D;G.dg=D;let el=$('dg14');if(!el){el=document.createElement('div');el.id='dg14';el.innerHTML='<canvas id="dgcv"></canvas><div class="dgbar"><b id="dgname"></b><span id="dginfo"></span><button class="btn sm red" data-dg="exit">Zindandan Çık</button></div>';$('ui').prepend(el);dgWire(el)}
 el.classList.add('open');document.body.classList.add('indg');$('dgname').textContent='⛫ '+E.name+' '+DGROMAN[E.tier]+' · Sv '+E.lv;dgInfo();banner('⛫ '+E.name,DGROMAN[E.tier]+'. kademe · dikkatli ol');try{music('dungeon')}catch(e){}sfx('k:door',.5);
 let last=performance.now();const loop=now=>{if(DG!==D)return;const dt=Math.min(.05,(now-last)/1000);last=now;try{dgStep(D,dt);dgDraw(D)}catch(e){console.warn(e)}requestAnimationFrame(loop)};requestAnimationFrame(loop)}
function dgClose(msg){const D=DG;if(D&&D.th0&&G.Z){G.Z.theme=D.th0;D.th0=null}DG=null;G.dg=null;const el=$('dg14');if(el)el.classList.remove('open');document.body.classList.remove('indg');const p=G.p;p.safeT=3;if(msg)toast(msg,true);try{music(null)}catch(e){}
 if(D&&p.puz)for(const k in p.puz)if(k.startsWith(D.runId))delete p.puz[k];recalc(p);updHUD();saveGame()}
function dgInfo(){const D=DG;if(!D)return;const n=D.rooms.length,cl=D.rooms.filter(r=>!D.mons.some(m=>m.room===r.i&&m.alive)).length;$('dginfo').textContent='Temizlenen oda '+cl+' / '+n+(D.key?' · 🗝 anahtar':'')+(D.got.gold?' · +'+fmtN(D.got.gold)+' altın':'')}
{const _um=updMap;updMap=function(){if(DG)return;return _um.apply(this,arguments)}}
{const _rs=respawn;respawn=function(){if(DG)dgClose('Zindanda yenildin. Kapının önünde kendine geldin.');return _rs.apply(this,arguments)}}
{const _eb=endBattle;endBattle=async function(r){if(DG&&DG.th0){G.Z.theme=DG.th0;DG.th0=null}if(DG&&DG.fight){const m=DG.fight;DG.fight=null;if(r==='win'){m.alive=false;if(m.boss)setTimeout(()=>dgBossDown(DG),400);dgInfo()}else if(r==='flee'){m.stun=4;DG.safe=3;m.x=m.hx;m.y=m.hy}}return _eb.apply(this,arguments)}}

/* ---------- mantık ---------- */
const dgWalk=(D,tx,ty)=>{if(tx<0||ty<0||tx>=D.W||ty>=D.H||!D.g[ty][tx])return false;for(const gt of D.gates)if(!gt.open&&gt.cells.some(c=>c[0]===tx&&c[1]===ty))return false;if(D.objs.some(o=>o.solid&&o.tx===tx&&o.ty===ty))return false;return true};
function dgPath(D,fx,fy,tx,ty,adj){const k=(x,y)=>y*D.W+x,prev=new Map(),q=[[fx,fy]];prev.set(k(fx,fy),null);let end=null;
 while(q.length){const [x,y]=q.shift();if((x===tx&&y===ty)||(adj&&Math.abs(x-tx)+Math.abs(y-ty)===1)){end=[x,y];break}for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(prev.has(k(X,Y)))continue;if(!dgWalk(D,X,Y)&&!(X===tx&&Y===ty&&!adj))continue;prev.set(k(X,Y),[x,y]);q.push([X,Y])}if(prev.size>4000)break}
 if(!end)return null;const P=[];let c=end;while(c){P.unshift([(c[0]+.5)*DGT,(c[1]+.5)*DGT]);c=prev.get(k(c[0],c[1]))}P.shift();return P}
function dgGateCheck(D){for(const gt of D.gates){if(gt.open)continue;const pr=D.rooms[gt.prev];let ok=false;
  if(gt.need==='plates')ok=D.objs.filter(o=>o.k==='plate'&&o.room===pr.i).every(o=>o.on);else if(gt.need==='seal')ok=D.objs.some(o=>o.k==='seal'&&o.room===pr.i&&o.done);else if(gt.need==='key')ok=D.key>0;else ok=!D.mons.some(m=>m.room===pr.i&&m.alive);
  if(ok){gt.open=true;sfx('k:door',.6);shake&&shake(4);feed('⛫ Bir kapı gıcırdayarak açıldı.',1);if(gt.need==='key')D.key--}}}
function dgStep(D,dt){D.t+=dt;const hidden=!!G.bt||G.scene!=='play';$('dg14').style.display=hidden?'none':'';if(hidden)return;
 const busy=['pPuz','pVic','pDead'].some(id=>$(id)&&$(id).classList.contains('open'));if(D.safe>0)D.safe-=dt;
 // seal bulmacası çözüldü mü
 for(const o of D.objs)if(o.k==='seal'&&!o.done&&G.p.puz&&G.p.puz[D.runId+'_'+o.tx])o.done=1;dgGateCheck(D);
 if(busy)return;
 // hareket: klavye ya da yol
 const K=D.keys||{};let kx=(K.d?1:0)-(K.a?1:0),ky=(K.s?1:0)-(K.w?1:0);const sp=190;D.mv=false;
 if(kx||ky){D.path=[];D.tgt=null;const l=Math.hypot(kx,ky),nx=D.px+kx/l*sp*dt,ny=D.py+ky/l*sp*dt;if(dgWalk(D,Math.floor(nx/DGT),Math.floor(D.py/DGT)))D.px=nx;if(dgWalk(D,Math.floor(D.px/DGT),Math.floor(ny/DGT)))D.py=ny;D.mv=true;D.dir=Math.abs(kx)>Math.abs(ky)?(kx<0?1:3):(ky<0?0:2)}
 else if(D.path.length){const [tx,ty]=D.path[0],dx=tx-D.px,dy=ty-D.py,d=Math.hypot(dx,dy);if(d<4){D.path.shift()}else{const s=Math.min(d,sp*dt);D.px+=dx/d*s;D.py+=dy/d*s;D.mv=true;D.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?1:3):(dy<0?0:2)}}
 const ptx=Math.floor(D.px/DGT),pty=Math.floor(D.py/DGT);
 // hedefe varınca etkileşim
 if(D.tgt&&Math.hypot(D.tgt.x-D.px,D.tgt.y-D.py)<70&&!D.path.length){const o=D.tgt;D.tgt=null;dgUse(D,o)}
 // bastırma levhaları, dikenler
 for(const o of D.objs){if(o.k==='plate'&&!o.on&&o.tx===ptx&&o.ty===pty){o.on=1;sfx('k:earth1',.5);feed('Taş levha yerine oturdu.',1)}
  if(o.k==='spike'){const ph=(D.t+o.off)%2.2,up=ph<.6;o.up=up;if(up&&o.tx===ptx&&o.ty===pty&&!(o.hitT>D.t)){o.hitT=D.t+1;const p=G.p,dmg=Math.max(1,Math.round(p.maxHp*(.07+D.E.tier*.02)));p.hp=Math.max(1,p.hp-dmg);txt&&dgPop(D,'-'+dmg,'#ff6a5a');sfx('k:hit1',.5);updHUD()}}}
 // yaratıklar
 const pr=D.rooms.find(r=>ptx>=r.x&&ptx<r.x+r.w&&pty>=r.y&&pty<r.y+r.h);
 for(const m of D.mons){if(!m.alive)continue;m.t+=dt;if(m.stun>0){m.stun-=dt;continue}const dx=D.px-m.x,dy=D.py-m.y,d=Math.hypot(dx,dy);let mx=0,my=0;
  if(pr&&pr.i===m.room&&d<(m.boss?420:330)&&!m.boss){mx=dx/d;my=dy/d}else if(!m.boss){const a=Math.sin(m.t*.7+m.hx)*.5;mx=Math.cos(m.t*.4+a)*.3;my=Math.sin(m.t*.5)*.3;if(Math.hypot(m.x-m.hx,m.y-m.hy)>110){mx=(m.hx-m.x)/110;my=(m.hy-m.y)/110}}
  const s=(pr&&pr.i===m.room?95:40)*dt,nx=m.x+mx*s,ny=m.y+my*s;const r=D.rooms[m.room];if(Math.floor(nx/DGT)>=r.x&&Math.floor(nx/DGT)<r.x+r.w)m.x=nx;if(Math.floor(ny/DGT)>=r.y&&Math.floor(ny/DGT)<r.y+r.h)m.y=ny;if(Math.abs(mx)>.05)m.face=mx<0?-1:1;m.mv=Math.abs(mx)+Math.abs(my)>.1;
  if(d<(m.boss?70:46)&&D.safe<=0){dgFight(D,m,m.boss?'player':'enemy');return}}}
function dgPop(D,t,col){(D.pops=D.pops||[]).push({x:D.px,y:D.py-70,t,col,a:1.2})}
function dgFight(D,m,adv){D.fight=m;if(G.Z&&!D.th0){D.th0=G.Z.theme;G.Z.theme='cave'}D.path=[];D.tgt=null;const d=EN[m.type];const e={custom:m.list.map(x=>({type:x.type,lvl:x.lvl,elite:x.elite})),d,type:m.type,x:-99999,y:-99999,lvl:m.list[0].lvl,boss:false,amb:1};
 if(m.boss)banner('☠ '+d.n.split(',')[0],'Zindanın efendisi uyandı');startBattle(e,adv)}
function dgUse(D,o){const p=G.p;
 if(o.k==='exit'){askConfirm('Zindandan çıkmak istiyor musun?'+(D.done?'':'<br><small>Temizlenmemiş odalar kalır.</small>'),()=>dgClose(D.done?null:'Zindandan çıktın.'));return}
 if(o.k==='portal'){dgClose('⛫ '+D.E.name+' temizlendi!');return}
 if(o.k==='shrine'){if(o.used){toast('Sunak sönmüş.');return}o.used=1;p.hp=Math.min(p.maxHp,p.hp+Math.round(p.maxHp*.5));if(p.cls!=='warrior')p.mp=Math.min(p.maxMp,p.mp+Math.round(p.maxMp*.5));sfx('k2:lvl',.4);dgPop(D,'+%50 can','#7be07b');updHUD();return}
 if(o.k==='seal'){if(o.done)return;openPuzzle({id:D.runId+'_'+o.tx,type:o.pz,d:Math.min(5,2+D.E.tier+Math.floor(G.zi/8)),x:p.x,y:p.y});return}
 if(o.k==='chest'){if(o.open)return;o.open=1;const lv=D.E.lv,g=Math.round((40+lv*14)*(1+D.E.tier*.5));p.gold+=g;D.got.gold+=g;let m='+'+fmtN(g)+' altın';
  if(o.key){D.key++;m+=', 🗝 Paslı Anahtar'}else{const it=genItem(lv,o.rar,undefined,p.cls);giveItem(it);D.got.items.push(it);m+=', <span style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</span>'}
  if(o.big){const it=genItem(lv+1,rollW([0,0,0,60,34,6]),undefined,p.cls);giveItem(it);D.got.items.push(it);m+=', <span style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</span>, '+dropGem(lv);addMat('Şeref Nişanı',4+D.E.tier*2);m+=', '+(4+D.E.tier*2)+' Şeref Nişanı'}
  sfx('k:door',.5);toast('📦 '+m,true);dgInfo();refreshUI();return}}
function dgBossDown(D){if(!D)return;const p=G.p,r=D.rooms[D.rooms.length-1],cx=r.x+Math.floor(r.w/2),cy=r.y+Math.floor(r.h/2);D.done=1;
 D.objs.push({k:'chest',big:1,solid:1,tx:cx,ty:cy-2,x:(cx+.5)*DGT,y:(cy-2+.5)*DGT,room:r.i,rar:3},{k:'portal',solid:1,tx:cx,ty:cy+2,x:(cx+.5)*DGT,y:(cy+2+.5)*DGT,room:r.i});
 p.dgCd=p.dgCd||{};p.dgCd[D.E.id]=Date.now()+25*60*1000;p.dgDone=p.dgDone||{};const first=!p.dgDone[D.E.id];p.dgDone[D.E.id]=(p.dgDone[D.E.id]||0)+1;
 if(first){const it=genItem(D.E.lv+2,4,undefined,p.cls);giveItem(it);feed('<b style="color:#ffae3a">İlk temizlik ödülü:</b> <span style="color:'+RAR[it.rar].c+'">'+esc(it.name)+'</span>',1)}
 banner('⛫ Zindan Temizlendi',D.E.name+' '+DGROMAN[D.E.tier]);sfx('fanfare-short',.5);dgInfo();saveGame()}

/* ---------- girdi ---------- */
function dgWire(el){const cv=el.querySelector('#dgcv');
 cv.addEventListener('mousedown',e=>{const D=DG;if(!D||e.button!==0)return;const r=cv.getBoundingClientRect(),z=cv._z||1,wx=(e.clientX-r.left)*cv.width/r.width/z+D.cx,wy=(e.clientY-r.top)*cv.height/r.height/z+D.cy;
  const m=D.mons.find(m=>m.alive&&Math.hypot(m.x-wx,m.y-30-wy)<44);if(m){D.tgt=null;D.path=dgPath(D,Math.floor(D.px/DGT),Math.floor(D.py/DGT),Math.floor(m.x/DGT),Math.floor(m.y/DGT),true)||[];D.chase=m;if(Math.hypot(m.x-D.px,m.y-D.py)<110)dgFight(D,m,'player');return}
  const o=D.objs.find(o=>['exit','portal','shrine','seal','chest'].includes(o.k)&&Math.hypot(o.x-wx,o.y-20-wy)<46);const tx=Math.floor((o?o.x:wx)/DGT),ty=Math.floor((o?o.y:wy)/DGT);
  if(o){if(Math.hypot(o.x-D.px,o.y-D.py)<70){dgUse(D,o);return}D.tgt=o;D.path=dgPath(D,Math.floor(D.px/DGT),Math.floor(D.py/DGT),tx,ty,true)||[];return}
  D.tgt=null;const P=dgPath(D,Math.floor(D.px/DGT),Math.floor(D.py/DGT),tx,ty,false);if(P){D.path=P;D.mark={x:(tx+.5)*DGT,y:(ty+.5)*DGT,t:.5}}});
 cv.addEventListener('mousemove',e=>{const D=DG;if(!D)return;const r=cv.getBoundingClientRect();const z=cv._z||1;D.mx=(e.clientX-r.left)*cv.width/r.width/z+D.cx;D.my=(e.clientY-r.top)*cv.height/r.height/z+D.cy});
 el.addEventListener('click',e=>{const b=e.target.closest('[data-dg]');if(b&&b.dataset.dg==='exit'&&DG)dgUse(DG,{k:'exit'})});
 const KM={w:'w',arrowup:'w',s:'s',arrowdown:'s',a:'a',arrowleft:'a',d:'d',arrowright:'d'};
 window.addEventListener('keydown',e=>{if(!DG)return;const k=KM[e.key.toLowerCase()];if(k&&!/INPUT|TEXTAREA/.test((e.target||{}).tagName||'')){(DG.keys=DG.keys||{})[k]=1;e.stopPropagation()}},true);
 window.addEventListener('keyup',e=>{if(!DG)return;const k=KM[e.key.toLowerCase()];if(k&&DG.keys)DG.keys[k]=0},true)}

/* ---------- çizim ---------- */
function dgDraw(D){const cv=$('dgcv');if(!cv)return;const W=innerWidth,H=innerHeight;if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}const c=cv.getContext('2d');c.imageSmoothingEnabled=false;
 const z=1.25,vw=W/z,vh=H/z;D.cx=Math.max(0,Math.min(D.W*DGT-vw,D.px-vw/2));D.cy=Math.max(0,Math.min(D.H*DGT-vh,D.py-vh/2));
 c.setTransform(1,0,0,1,0,0);c.fillStyle='#050403';c.fillRect(0,0,W,H);c.setTransform(z,0,0,z,-D.cx*z,-D.cy*z);
 // dönüşüm sonrası tıklama koordinatı için ölçek
 cv._z=z;c.drawImage(D.img,0,0);const t=D.t,P=D.pal;
 // kapılar
 for(const gt of D.gates)if(!gt.open)for(const [x,y] of gt.cells){const X=x*DGT,Y=y*DGT;c.fillStyle='#1a1410';c.fillRect(X+4,Y,DGT-8,DGT);c.fillStyle='#6a6460';for(let i=0;i<4;i++)c.fillRect(X+8+i*10,Y+2,4,DGT-4);c.fillStyle='#8a8478';c.fillRect(X+4,Y+10,DGT-8,4);c.fillRect(X+4,Y+30,DGT-8,4);
  c.fillStyle=gt.need==='seal'?'#c08aff':gt.need==='plates'?'#ffd27a':gt.need==='key'?'#ffae3a':'#ff6a5a';c.fillRect(X+DGT/2-4,Y+18,8,8)}
 const L=[];for(const o of D.objs)L.push({y:o.k==='plate'||o.k==='spike'?-1e9+o.y:o.y,o});for(const m of D.mons)if(m.alive)L.push({y:m.y,m});L.push({y:D.py,pl:1});L.sort((a,b)=>a.y-b.y);
 for(const it of L){if(it.pl){const p=G.p;drawShadow(c,D.px,D.py,14);drawChar(c,p.ch,'walk',D.dir,D.mv?1+Math.floor(t*10)%8:0,D.px,D.py,1,{});continue}
  if(it.m){const m=it.m,d=EN[m.type];if(m.boss)glowXY(c,m.x,m.y-40,90,'rgba(255,60,30,.25)');drawShadow(c,m.x,m.y,m.boss?30:14);drawMon(c,d,m.x,m.y,m.boss?1.25:1,m.face,{t:m.t,mv:m.mv,glow:m.boss?'#ff5a30':m.list.some(x=>x.elite)?'#ffcf4a':null});
   const hv=D.mx!=null&&Math.hypot(m.x-D.mx,m.y-30-D.my)<44;label(c,(m.boss?'☠ ':'')+d.n.split(',')[0]+(m.list.length>1?' +'+(m.list.length-1):'')+' · Sv '+m.list[0].lvl,m.x,m.y-monH(d,m.boss?1.25:1)-10,m.boss?'#ff8a6a':hv?'#ffe08a':lvlCol(m.list[0].lvl),11);continue}
  const o=it.o,x=o.x,y=o.y,hv=D.mx!=null&&Math.hypot(o.x-D.mx,o.y-20-D.my)<46;
  if(o.k==='plate'){c.fillStyle='#1a1612';c.fillRect(x-18,y-14,36,28);c.fillStyle=o.on?'#8a7a50':'#a09888';c.fillRect(x-15,y-11+(o.on?3:0),30,22-(o.on?3:0));c.fillStyle=o.on?'#ffd27a':'#5a544c';c.fillRect(x-4,y-3,8,6)}
  else if(o.k==='spike'){c.fillStyle='rgba(0,0,0,.35)';c.fillRect(x-20,y-16,40,32);c.fillStyle='#2a2622';for(let i=0;i<9;i++)c.fillRect(x-16+(i%3)*14,y-12+Math.floor(i/3)*12,4,4);if(o.up){c.fillStyle='#c8c4bc';for(let i=0;i<9;i++){const sx=x-16+(i%3)*14,sy=y-12+Math.floor(i/3)*12;c.beginPath();c.moveTo(sx,sy+4);c.lineTo(sx+2,sy-12);c.lineTo(sx+4,sy+4);c.fill()}}}
  else if(o.k==='torch'){drawProp(c,'torch',x,y+30,1);drawFlame(c,x,y-4,.9,t+x)}
  else if(o.k==='deco')drawProp(c,o.d,x,y,1);
  else if(o.k==='exit'){c.fillStyle='#0c0a08';c.fillRect(x-24,y-30,48,40);c.fillStyle=P.w[0];for(let i=0;i<4;i++)c.fillRect(x-22+i*3,y-26+i*9,44-i*6,6);label(c,'⇧ Çıkış',x,y-40,hv?'#ffe08a':'#c8b890',11)}
  else if(o.k==='portal'){c.save();c.globalCompositeOperation='lighter';glowXY(c,x,y-30,70,'rgba(140,200,255,.45)');c.strokeStyle='#bfe6ff';c.lineWidth=3;c.beginPath();c.ellipse(x,y-30,22+Math.sin(t*3)*2,32,0,0,TAU);c.stroke();c.restore();label(c,'Dışarı Çık',x,y-72,'#bfe6ff',11)}
  else if(o.k==='shrine'){drawProp(c,'menhir',x,y+8,1.1);if(!o.used){c.save();c.globalCompositeOperation='lighter';glowXY(c,x,y-20,50,'rgba(120,255,160,.35)');c.restore()}label(c,o.used?'Sönmüş Sunak':'Şifa Sunağı',x,y-70,o.used?'#9a9080':'#7be07b',11)}
  else if(o.k==='seal'){const T=PZT[o.pz];drawProp(c,'pillar',x,y+10,1);if(!o.done)crystal(c,x,y-100,T.c,t);label(c,o.done?'Çözülmüş Mühür':'Mühür: '+T.n,x,y-130,o.done?'#9a9080':T.c,11)}
  else if(o.k==='chest'){drawProp(c,o.open?(o.big?'chest3_open':'chest_open'):(o.big?'chest3':'chest'),x,y+14,o.big?1.4:1.15);if(!o.open&&hv)label(c,o.big?'Efendinin Hazinesi':o.key?'Paslı Sandık':'Sandık',x,y-30,'#ffd27a',11)}}
 if(D.mark&&D.mark.t>0){D.mark.t-=.016;c.strokeStyle='rgba(255,230,160,'+D.mark.t*2+')';c.lineWidth=2;c.beginPath();c.ellipse(D.mark.x,D.mark.y,14,6,0,0,TAU);c.stroke()}
 // karanlık + ışıklar
 const dk=D.dk||(D.dk=document.createElement('canvas'));if(dk.width!==W||dk.height!==H){dk.width=W;dk.height=H}const g=dk.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.fillStyle='rgba(4,3,6,.84)';g.fillRect(0,0,W,H);g.globalCompositeOperation='destination-out';g.setTransform(z,0,0,z,-D.cx*z,-D.cy*z);
 const hole=(x,y,r,a)=>{const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(0,0,0,'+a+')');gr.addColorStop(.6,'rgba(0,0,0,'+a*.7+')');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)};
 hole(D.px,D.py-20,340,1);for(const o of D.objs){if(o.k==='torch')hole(o.x,o.y+20,170+Math.sin(t*8+o.x)*6,.85);else if(o.k==='seal'&&!o.done)hole(o.x,o.y-60,140,.6);else if(o.k==='portal'||o.k==='shrine')hole(o.x,o.y-20,150,.7)}for(const m of D.mons)if(m.alive&&m.boss)hole(m.x,m.y-30,130,.5);
 c.setTransform(1,0,0,1,0,0);c.drawImage(dk,0,0);c.setTransform(z,0,0,z,-D.cx*z,-D.cy*z);
 for(const q of (D.pops||[])){q.a-=.016;q.y-=.6;c.globalAlpha=Math.max(0,Math.min(1,q.a));label(c,q.t,q.x,q.y,q.col,15);c.globalAlpha=1}D.pops=(D.pops||[]).filter(q=>q.a>0);
 c.setTransform(1,0,0,1,0,0)}

/* =======================================================================
   MODULE: js/ic7.js
   ======================================================================= */
/* 7Soul 496 RPG icons (CC0) atlas */
const IC7={"A_Armor04":0,"A_Armor05":1,"A_Armour01":2,"A_Armour02":3,"A_Armour03":4,"A_Clothing01":5,"A_Clothing02":6,"A_Shoes01":7,"A_Shoes02":8,"A_Shoes03":9,"A_Shoes04":10,"A_Shoes05":11,"A_Shoes06":12,"A_Shoes07":13,"Ac_Medal01":14,"Ac_Medal02":15,"Ac_Medal03":16,"Ac_Medal04":17,"Ac_Necklace01":18,"Ac_Necklace02":19,"Ac_Necklace03":20,"Ac_Necklace04":21,"Ac_Necklace05":22,"Ac_Necklace06":23,"Ac_Necklace07":24,"Ac_Necklace08":25,"Ac_Ring01":26,"Ac_Ring02":27,"C_Elm01":28,"C_Elm03":29,"C_Elm04":30,"C_Hat01":31,"C_Hat02":32,"E_Bones02":33,"E_Bones03":34,"E_Gold01":35,"E_Gold02":36,"E_Metal01":37,"E_Metal02":38,"E_Metal03":39,"E_Metal04":40,"E_Metal05":41,"E_Metal06":42,"E_Metal07":43,"E_Metal08":44,"E_Metal09":45,"E_Wood01":46,"E_Wood02":47,"E_Wood03":48,"E_Wood04":49,"I_Agate":50,"I_Amethist":51,"I_Antidote":52,"I_BatWing":53,"I_BirdsBeak":54,"I_Bone":55,"I_Book":56,"I_Bottle01":57,"I_Bottle02":58,"I_Bottle03":59,"I_Bottle04":60,"I_BronzeBar":61,"I_BronzeCoin":62,"I_C_Banana":63,"I_C_Bread":64,"I_C_Carrot":65,"I_C_Cheese":66,"I_C_Cherry":67,"I_C_Fish":68,"I_C_Grapes":69,"I_C_GreenGrapes":70,"I_C_GreenPepper":71,"I_C_Lemon":72,"I_C_Meat":73,"I_C_Mulberry":74,"I_C_Mushroom":75,"I_C_Nut":76,"I_C_Orange":77,"I_C_Pear":78,"I_C_Pie":79,"I_C_Pineapple":80,"I_C_Radish":81,"I_C_RawFish":82,"I_C_RawMeat":83,"I_C_RedPepper":84,"I_C_Strawberry":85,"I_C_Watermellon":86,"I_C_YellowPepper":87,"I_Cannon01":88,"I_Cannon02":89,"I_Cannon03":90,"I_Cannon04":91,"I_Cannon05":92,"I_Chest01":93,"I_Chest02":94,"I_Clock":95,"I_Clover":96,"I_Coal":97,"I_Crystal01":98,"I_Crystal02":99,"I_Crystal03":100,"I_Diamond":101,"I_Eye":102,"I_Fabric":103,"I_Fang":104,"I_Feather01":105,"I_Feather02":106,"I_FishTail":107,"I_FoxTail":108,"I_FrogLeg":109,"I_GoldBar":110,"I_GoldCoin":111,"I_Ink":112,"I_IronBall":113,"I_Jade":114,"I_Key01":115,"I_Key02":116,"I_Key03":117,"I_Key04":118,"I_Key05":119,"I_Key06":120,"I_Key07":121,"I_Leaf":122,"I_Map":123,"I_Mirror":124,"I_Opal":125,"I_RabbitPaw":126,"I_Rock01":127,"I_Rock02":128,"I_Rock03":129,"I_Rock04":130,"I_Rock05":131,"I_Ruby":132,"I_Sapphire":133,"I_ScorpionClaw":134,"I_Scroll":135,"I_Scroll02":136,"I_SilverBar":137,"I_SilverCoin":138,"I_SnailShell":139,"I_SolidShell":140,"I_Telescope":141,"I_Tentacle":142,"I_Torch01":143,"I_Torch02":144,"I_Water":145,"I_WolfFur":146,"P_Blue01":147,"P_Blue02":148,"P_Blue03":149,"P_Blue04":150,"P_Blue05":151,"P_Blue06":152,"P_Blue07":153,"P_Blue08":154,"P_Green01":155,"P_Green02":156,"P_Green03":157,"P_Green04":158,"P_Green05":159,"P_Green06":160,"P_Medicine01":161,"P_Medicine02":162,"P_Medicine03":163,"P_Medicine04":164,"P_Medicine05":165,"P_Medicine06":166,"P_Medicine07":167,"P_Medicine08":168,"P_Medicine09":169,"P_Orange01":170,"P_Orange02":171,"P_Orange03":172,"P_Orange04":173,"P_Orange05":174,"P_Orange06":175,"P_Pink01":176,"P_Pink02":177,"P_Pink03":178,"P_Pink04":179,"P_Pink05":180,"P_Pink06":181,"P_Pink07":182,"P_Pink08":183,"P_Red01":184,"P_Red02":185,"P_Red03":186,"P_Red04":187,"P_Red05":188,"P_Red06":189,"P_Red07":190,"P_White01":191,"P_White02":192,"P_White03":193,"P_White04":194,"P_White05":195,"P_Yellow01":196,"P_Yellow02":197,"P_Yellow03":198,"P_Yellow04":199,"P_Yellow05":200,"P_Yellow06":201,"P_Yellow07":202,"P_Yellow08":203,"S_Axe01":204,"S_Axe02":205,"S_Axe03":206,"S_Axe04":207,"S_Axe05":208,"S_Axe06":209,"S_Axe07":210,"S_Bow01":211,"S_Bow02":212,"S_Bow03":213,"S_Bow04":214,"S_Bow05":215,"S_Bow06":216,"S_Bow07":217,"S_Bow08":218,"S_Bow09":219,"S_Bow10":220,"S_Bow11":221,"S_Bow12":222,"S_Bow13":223,"S_Bow14":224,"S_Buff01":225,"S_Buff02":226,"S_Buff03":227,"S_Buff04":228,"S_Buff05":229,"S_Buff06":230,"S_Buff07":231,"S_Buff08":232,"S_Buff09":233,"S_Buff10":234,"S_Buff11":235,"S_Buff12":236,"S_Buff13":237,"S_Buff14":238,"S_Dagger02":239,"S_Dagger03":240,"S_Dagger04":241,"S_Dagger05":242,"S_Dagger06":243,"S_Earth01":244,"S_Earth02":245,"S_Earth03":246,"S_Earth04":247,"S_Earth05":248,"S_Earth06":249,"S_Earth07":250,"S_Fire01":251,"S_Fire02":252,"S_Fire03":253,"S_Fire04":254,"S_Fire05":255,"S_Fire06":256,"S_Fire07":257,"S_Fire08":258,"S_Holy01":259,"S_Holy02":260,"S_Holy03":261,"S_Holy04":262,"S_Holy05":263,"S_Holy06":264,"S_Holy07":265,"S_Holy08":266,"S_Holy09":267,"S_Holy10":268,"S_Ice01":269,"S_Ice02":270,"S_Ice03":271,"S_Ice04":272,"S_Ice05":273,"S_Ice06":274,"S_Ice07":275,"S_Ice08":276,"S_Ice09":277,"S_Light01":278,"S_Light02":279,"S_Light03":280,"S_Light04":281,"S_Magic01":282,"S_Magic02":283,"S_Magic03":284,"S_Magic04":285,"S_Magic05":286,"S_Magic06":287,"S_Magic07":288,"S_Magic08":289,"S_Magic09":290,"S_Magic10":291,"S_Magic11":292,"S_Physic01":293,"S_Physic02":294,"S_Poison01":295,"S_Poison02":296,"S_Poison03":297,"S_Poison04":298,"S_Poison05":299,"S_Poison06":300,"S_Poison07":301,"S_Poison08":302,"S_Poison09":303,"S_Shadow01":304,"S_Shadow02":305,"S_Shadow03":306,"S_Shadow04":307,"S_Shadow05":308,"S_Shadow06":309,"S_Shadow07":310,"S_Shadow08":311,"S_Shadow09":312,"S_Shadow10":313,"S_Shadow11":314,"S_Shadow12":315,"S_Shadow13":316,"S_Shadow14":317,"S_Shadow15":318,"S_Shadow16":319,"S_Sword01":320,"S_Sword02":321,"S_Sword03":322,"S_Sword04":323,"S_Sword05":324,"S_Sword06":325,"S_Sword07":326,"S_Sword08":327,"S_Sword09":328,"S_Sword10":329,"S_Sword15":330,"S_Sword16":331,"S_Sword17":332,"S_Sword18":333,"S_Sword19":334,"S_Sword20":335,"S_Sword21":336,"S_Thunder01":337,"S_Thunder02":338,"S_Thunder03":339,"S_Thunder04":340,"S_Thunder05":341,"S_Thunder06":342,"S_Thunder07":343,"S_Water01":344,"S_Water02":345,"S_Water03":346,"S_Water04":347,"S_Water05":348,"S_Water06":349,"S_Water07":350,"S_Wind01":351,"S_Wind02":352,"S_Wind03":353,"S_Wind04":354,"S_Wind05":355,"S_Wind06":356,"S_Wind07":357,"W_Axe001":358,"W_Axe002":359,"W_Axe003":360,"W_Axe004":361,"W_Axe005":362,"W_Axe006":363,"W_Axe007":364,"W_Axe008":365,"W_Axe009":366,"W_Axe010":367,"W_Axe011":368,"W_Axe012":369,"W_Axe013":370,"W_Axe014":371,"W_Book01":372,"W_Book02":373,"W_Book03":374,"W_Book04":375,"W_Book05":376,"W_Book06":377,"W_Book07":378,"W_Bow01":379,"W_Bow02":380,"W_Bow03":381,"W_Bow04":382,"W_Bow05":383,"W_Bow06":384,"W_Bow07":385,"W_Bow08":386,"W_Bow09":387,"W_Bow10":388,"W_Bow11":389,"W_Bow12":390,"W_Bow13":391,"W_Bow14":392,"W_Bow15":393,"W_Bow16":394,"W_Bow17":395,"W_Dagger001":396,"W_Dagger002":397,"W_Dagger003":398,"W_Dagger004":399,"W_Dagger005":400,"W_Dagger006":401,"W_Dagger007":402,"W_Dagger008":403,"W_Dagger009":404,"W_Dagger010":405,"W_Dagger011":406,"W_Dagger012":407,"W_Dagger013":408,"W_Dagger014":409,"W_Dagger015":410,"W_Dagger016":411,"W_Dagger017":412,"W_Dagger018":413,"W_Dagger019":414,"W_Dagger020":415,"W_Dagger021":416,"W_Fist001":417,"W_Fist002":418,"W_Fist003":419,"W_Fist004":420,"W_Fist005":421,"W_Gold_Axe":422,"W_Gold_Bow":423,"W_Gold_Dagger":424,"W_Gold_Mace":425,"W_Gold_Spear":426,"W_Gold_Sword":427,"W_Gun001":428,"W_Gun002":429,"W_Gun003":430,"W_Mace001":431,"W_Mace002":432,"W_Mace003":433,"W_Mace004":434,"W_Mace005":435,"W_Mace006":436,"W_Mace007":437,"W_Mace008":438,"W_Mace009":439,"W_Mace010":440,"W_Mace011":441,"W_Mace012":442,"W_Mace013":443,"W_Mace014":444,"W_Mace15":445,"W_Mace16":446,"W_Spear001":447,"W_Spear002":448,"W_Spear003":449,"W_Spear004":450,"W_Spear005":451,"W_Spear006":452,"W_Spear007":453,"W_Spear008":454,"W_Spear009":455,"W_Spear010":456,"W_Spear011":457,"W_Spear012":458,"W_Spear013":459,"W_Spear014":460,"W_Staff01":461,"W_Staff02":462,"W_Staff03":463,"W_Staff04":464,"W_Staff05":465,"W_Staff06":466,"W_Staff07":467,"W_Staff08":468,"W_Sword001":469,"W_Sword002":470,"W_Sword003":471,"W_Sword004":472,"W_Sword005":473,"W_Sword006":474,"W_Sword007":475,"W_Sword008":476,"W_Sword009":477,"W_Sword010":478,"W_Sword011":479,"W_Sword012":480,"W_Sword013":481,"W_Sword014":482,"W_Sword015":483,"W_Sword016":484,"W_Sword017":485,"W_Sword018":486,"W_Sword019":487,"W_Sword020":488,"W_Sword021":489,"W_Sword022":490,"W_Throw001":491,"W_Throw002":492,"W_Throw003":493,"W_Throw004":494,"W_Throw05":495},IC7C=24,IC7T=34;

/* =======================================================================
   MODULE: js/features/ui/pixel-icon-overrides.js
   ======================================================================= */
/* ==== Eldoria 7.4.1: tek tarz piksel ikonlar (7Soul, CC0) — yetenek, ağaç, eşya, iksir, malzeme ==== */
const IC7IMG=new Image();IC7IMG.src='assets/ui/ic7.png';IC7IMG.onload=()=>{try{document.querySelectorAll('canvas[data-ico]').forEach(c=>{delete c.dataset.p});paintIcons($('ui'))}catch(e){}};
const IC7N={};for(const k in IC7){const m=k.match(/^(.*?)(\d+)$/);const b=m?m[1]:k;(IC7N[b]=IC7N[b]||[]).push(k)}for(const b in IC7N)IC7N[b].sort();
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
{const _pi=paintIco;paintIco=function(cn,key){try{const n=r7(key);if(n&&ic7Draw(cn,n))return}catch(e){}return _pi.apply(this,arguments)}}

/* ---------- yetenekler ---------- */
const SKW7={warrior:'S_Sword',bloodknight:'S_Sword',ranger:'S_Bow',rogue:'S_Dagger',lancer:'S_Physic',monk:'S_Physic',mage:'S_Magic',cleric:'S_Holy',druid:'S_Earth',shaman:'S_Thunder'};
const SKE7={fire:'S_Fire',ice:'S_Ice',thun:'S_Thunder',earth:'S_Earth',wind:'S_Wind',holy:'S_Holy',dark:'S_Shadow',water:'S_Water'};
function skill7(s){
 if(!s)return null;
 const name=String(s.n||''),st=(s.st||[]).map(x=>x[0]),buff=(s.buff||[]).map(x=>x[0]);
 const cls=s.cls||(G.p&&G.p.cls);
 let b=null;
 // Prefer the ability's actual mechanic over its class-wide fallback.
 if(s._pic){const exact=IC7[s._pic]!=null?s._pic:r7(s._pic);if(exact&&IC7[exact]!=null)return exact}
 if(s.scan)b='S_Magic';
 else if(s.heal||s.revive||s.tgt==='dead'||(s.healAll))b=/Doğa|Orman|Kök/.test(name)?'S_Earth':'S_Holy';
 else if(st.includes('poison')||/zehir|toksin/i.test(name))b='S_Poison';
 else if(st.includes('bleed')||/kanama|kesik|hançer|bıçak/i.test(name))b='S_Dagger';
 else if(st.includes('burn')||/ateş|alev|meteor|kor/i.test(name))b='S_Fire';
 else if(st.includes('freeze')||/buz|donma|donmuş/i.test(name))b='S_Ice';
 else if(st.includes('stun')||/şimşek|yıldırım|sersem|gök gür/i.test(name))b='S_Thunder';
 else if(s.el&&SKE7[s.el])b=SKE7[s.el];
 else if(buff.length){
  if(buff.some(k=>['shield','defup','taunt','regen'].includes(k))||/kalkan|bariyer|savun|muhafız|koruma|duruş/i.test(name))b='S_Buff';
  else if(buff.some(k=>['haste','evade','slow'].includes(k)))b='S_Wind';
  else if(buff.some(k=>['atkup','critup','focus'].includes(k)))b=cls==='ranger'?'S_Bow':cls==='rogue'?'S_Dagger':'S_Axe';
  else b='S_Buff';
 }else if(s.cure||/arın|kutsal|ışık|nur|güneş/i.test(name))b='S_Light';
 else if(/gölge|karanlık|lanet|ruh|ölüm|hiçlik/i.test(name))b='S_Shadow';
 else if(/mızrak|kazık|delici|yumruk|tekme|darbe|hücum|çarpma/i.test(name))b='S_Physic';
 else if(/ok|atış|yay|yağmur/i.test(name))b='S_Bow';
 else if(/balta|yarm|kıran/i.test(name))b='S_Axe';
 else if(/kılıç|kes|savuruş|kasırga|saldırı/i.test(name))b='S_Sword';
 else if(/su|dalga|şifa/i.test(name))b='S_Water';
 else b=SKW7[cls]||'S_Sword';
 // Use the first authored sprite for each semantic family; no hash-based random variants.
 return (IC7N[b]&&IC7N[b][0])||null;
}
{const _si=skillIcon;skillIcon=function(s,style){try{const n=skill7(s);if(n)return '7:'+n}catch(e){}return _si.apply(this,arguments)}}

/* ---------- yetenek ağacı pasifleri ---------- */
const T97={a:'S_Sword',cr:'S_Bow',cd:'S_Physic',fi:'S_Fire',pi:'S_Dagger',ex:'S_Shadow',li:'S_Poison',bo:'S_Buff',hp:'P_Red',df:'E_Metal',ev:'S_Wind',th:'E_Bones',ct:'S_Axe',rg:'S_Earth',po:'P_Pink',lo:'S_Fire',mp:'P_Blue',mt:'S_Water',he:'S_Holy',st:'S_Poison',dt:'S_Poison',sp:'A_Shoes',ki:'S_Shadow',fire:'S_Fire',ice:'S_Ice',thun:'S_Thunder',earth:'S_Earth',wind:'S_Wind',holy:'S_Holy',dark:'S_Shadow',phys:'S_Physic'};
t9Ico=function(N,sz){if(N.act){const s=SKX[N.act];return icoHTML(skillIcon(s,CLS[G.p.cls].style),sz)}if(N.kind==='mas')return icoHTML('7:'+(N.id.startsWith('t9k_')?'Ac_Medal04':'Ac_Medal01'),sz);if(N.kind==='key')return icoHTML('7:Ac_Ring02',sz);
 const t=RUNE2T[N.rune],b=T97[t]||'S_Magic';return icoHTML('7:'+ic7(b,N.id),sz)};

/* ---------- iksirler ve malzemeler ---------- */
Object.assign(POTICON,{hp:'7:P_Red01',mp:'7:P_Blue01',cure:'7:P_Green01',rev:'7:P_Yellow01',elixir:'7:P_White01'});
{const _mi=matIcon;matIcon=function(n){const s=String(n||'');try{
 const ores=NODEK.ore.mats,herbs=NODEK.herb.mats,woods=NODEK.wood.mats,fr=(NODEK.forage||{}).mats||[];let i;
 if((i=ores.indexOf(s))>=0)return '7:I_Rock0'+(i+1);if((i=herbs.indexOf(s))>=0)return '7:'+['I_Leaf','I_Clover','I_C_Lemon','I_C_GreenPepper','I_FrogLeg'][i];if((i=woods.indexOf(s))>=0)return '7:'+['W_Staff08','W_Staff01','W_Staff04','W_Staff02','W_Staff07'][i];
 if((i=fr.indexOf(s))>=0)return '7:'+['I_C_Mushroom','I_C_Mulberry','I_C_Radish','I_Bottle02','I_C_Nut'][i];
 const M=[[/Benekli Mantar/,'I_C_Mushroom'],[/Mantar/,'I_C_Mushroom'],[/Güçlendirme Taşı/,'I_Crystal01'],[/Şans Tozu/,'I_Crystal03'],[/Tılsım/,'Ac_Medal01'],[/Şeref Nişanı/,'Ac_Medal03'],[/Yıldız Kristali/,'I_Crystal02'],[/Maymuncuk|Anahtar/,'I_Key02'],[/Fıçı/,'I_Bottle04'],[/Petek|Bal/,'I_Bottle02'],
  [/Yakut/,'I_Ruby'],[/Safir/,'I_Sapphire'],[/Zümrüt|Yeşim/,'I_Jade'],[/Ametist/,'I_Amethist'],[/Elmas/,'I_Diamond'],[/Opal|İnci/,'I_Opal'],[/Akik|Topaz|Kehribar/,'I_Agate'],
  [/Et|Biftek/,'I_C_RawMeat'],[/Balık|Alabalık|Levrek|Sazan|Somon|Turna/,'I_C_RawFish'],[/Kürk|Post|Kılı|Yün/,'I_WolfFur'],[/Diş|Pençe/,'I_Fang'],[/Boynuz|Kemik|Kafatası/,'I_Bone'],[/Tüy/,'I_Feather01'],[/Kanat/,'I_BatWing'],[/Göz/,'I_Eye'],[/Kabuk/,'I_SolidShell'],[/Dokunaç/,'I_Tentacle'],[/İpek|Kumaş|Ağ/,'I_Fabric'],[/Parşömen|Sayfa/,'I_Scroll'],[/Mürekkep/,'I_Ink'],
  [/Reçine|Öz|Özsu|Zehir|Kan/,'I_Bottle01'],[/Kömür|Kül/,'I_Coal'],[/Külçe|Demir|Çelik/,'I_SilverBar'],[/Altın/,'I_GoldBar'],[/Kristal|Parça|Rün/,'I_Crystal02'],[/Yaprak|Ot|Çiçek|Kök/,'I_Leaf'],[/Tohum|Fındık/,'I_C_Nut'],[/Ekmek/,'I_C_Bread'],[/Su/,'I_Water']];
 for(const [re,k] of M)if(re.test(s))return '7:'+k}catch(e){}const r=_mi.apply(this,arguments);const m=r7(r);return m?'7:'+m:r}}

/* ---------- eşyalar: tür ve kademeye göre ---------- */
const WT7={sword:'W_Sword',axe:'W_Axe',mace:'W_Mace',scepter:'W_Mace',wand:'W_Staff',staff:'W_Staff',bow:'W_Bow',dagger:'W_Dagger',spear:'W_Spear',fist:'W_Fist'};
const OT7={shield:'E_Metal',orb:'I_Crystal',quiver:'W_Throw',kama:'W_Dagger',totem:'E_Bones',beads:'Ac_Necklace'};
{const _ik=itemIconKey;itemIconKey=function(it){try{const lv=Math.max(0,Math.min(1,((it.req||1)-1)/90)),seed=it.id||it.name,cl=ARMT[it.cls]||'light';let b=null;
 if(it.slot==='weapon'){b=WT7[it.wt]||'W_Sword';if(it.rar>=4&&IC7['W_Gold_'+b.slice(2)]!=null)return '7:W_Gold_'+b.slice(2);if(it.wt==='wand'&&IC7N.W_Book&&it.cls==='mage'&&h7(seed)%3===0)b='W_Book'}
 else if(it.slot==='offhand'){b=OT7[it.ot||(CLS[it.cls]||{}).off]||'E_Metal';if(b==='E_Metal'&&lv<.2)b='E_Wood';if(b==='E_Metal'&&it.rar>=4)b='E_Gold'}
 else if(it.slot==='helm')b=cl==='cloth'?'C_Hat':'C_Elm';else if(it.slot==='chest')b=cl==='heavy'?(lv<.5?'A_Armour':'A_Armor'):'A_Clothing';else if(it.slot==='legs')b=cl==='heavy'?'A_Armour':'A_Clothing';
 else if(it.slot==='boots')b='A_Shoes';else if(it.slot==='gloves')b='W_Fist';else if(it.slot==='ring')b='Ac_Ring';else if(it.slot==='amulet')b=h7(seed)%3?'Ac_Necklace':'Ac_Medal';
 if(b){const n=/^(W_|A_Shoes|C_Elm)/.test(b)?ic7(b,seed,Math.min(1,lv+it.rar*.05)):ic7(b,seed);if(n)return '7:'+n}}catch(e){}return _ik.apply(this,arguments)}}
{const _da=drawIcoAt;drawIcoAt=function(c,key,x,y,sz,alpha){const n=r7(key),i=n!=null?IC7[n]:null;if(i==null||!IC7IMG.complete)return _da.apply(this,arguments);c.save();if(alpha!=null)c.globalAlpha*=alpha;c.imageSmoothingEnabled=false;c.drawImage(IC7IMG,(i%IC7C)*IC7T,Math.floor(i/IC7C)*IC7T,IC7T,IC7T,Math.round(x-sz/2),Math.round(y-sz/2),sz,sz);c.restore()}}
