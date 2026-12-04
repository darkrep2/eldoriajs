/* ==== Eldoria 7.3: denge, zorluk, ölüm cezası, bosslar ==== */

/* ---------- 1) TECRÜBE: yaratıklardan daha az ---------- */
{const _xf=xpFor;xpFor=function(d,L,elite,pl){return Math.max(1,Math.round(_xf.apply(this,arguments)*(d&&(d.boss||d.fb)?.8:.55)))}}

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
{const _nf=newFoe0;newFoe0=function(type,lvl,elite,added){const f=_nf.apply(this,arguments);if(!f)return f;const z=G.zi||0,hm=z<1?1.15:z<4?1.35:1.5,am=z<1?1.05:z<4?1.18:1.28;
 f.maxHp=Math.round(f.maxHp*hm);f.hp=f.maxHp;f.atk=Math.round(f.atk*am);f.def=Math.round(f.def*(z<2?1.05:1.15));if(elite){f.crit+=6}if(z>=3&&!f.boss)f.crit+=4;return f}}
// alışma: aynı yeteneği art arda kullanınca düşman o saldırıya alışır (hasar azalır), başka yeteneğe geçince unutur
{const _ch=calcHit;calcHit=function(a,t,spec,el){const r=_ch.apply(this,arguments);try{if(r&&!r.miss&&r.d>0&&a.side==='p'&&t.side==='e'&&spec&&spec.pow>0){t._ad=t._ad||{};const key=spec.id||spec.n||el||'atk',c=t._ad[key]||0;
 if(c>0){r.d=Math.max(1,Math.round(r.d*Math.max(.5,1-.14*c)));if(c===2&&!t._adMsg){t._adMsg=1;popup(t,'Alıştı!','#c8b8ff',16)}}
 for(const k in t._ad)if(k!==key)t._ad[k]=Math.max(0,t._ad[k]-1);t._ad[key]=c+1}}catch(e){}return r}}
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
