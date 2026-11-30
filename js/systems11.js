/* ==== Eldoria 7.1: yeni bulmacalar (taş itme, karanlık labirent, kayan taşlar, sönmüş mangallar, kayıp rün parçaları) ==== */
Object.assign(PZT,{
 push:{n:'Taş Yolu',d:'Kayaları it, hepsini parlayan basınç taşlarına yerleştir; kapı açılınca çıkışa yürü. Ok tuşları / WASD ya da yön düğmeleri. Kayayı çekemezsin, köşeye sıkıştırırsan baştan başla.',c:'#d8b070'},
 maze:{n:'Karanlık Labirent',d:'Mühürün içindeki karanlık geçitlerde yolunu bul. Sadece çevreni görebilirsin. Ok tuşları / WASD.',c:'#8aa8ff'},
 slide:{n:'Kayan Taşlar',d:'Taşları boş yere kaydırarak rünleri sıraya diz (1\'den başlayarak, boşluk sağ altta).',c:'#ffd0a0'},
 torch:{n:'Sönmüş Mangallar',d:'Mührün çevresinde sönmüş mangallar var. Mühürdeki dizeyi oku ve mangalları doğru sırayla yak. Yanlış sıra hepsini söndürür.',c:'#ff9a4a'},
 shard:{n:'Kayıp Rün Parçaları',d:'Mührün kırık parçaları çevreye saçılmış. Yaklaşınca parıldarlar. Hepsini bul ve mühre geri getir.',c:'#9fe8c8'}});
['push','torch','maze','shard','slide'].forEach((k,i)=>PZORDER.splice(2+i*2,0,k));
const PZWORLD={torch:1,shard:1};
const pzR=s=>{let x=s;return ()=>(x=(x*16807)%2147483647)/2147483647};
const pzSeed=id=>{let h=7;for(const ch of id)h=(h*31+ch.charCodeAt(0))%2147483647;return h||1};

/* ---- Taş Yolu: geriye doğru çekerek üretilir, her zaman çözülebilir ---- */
function pushGen(d){const W=[7,8,9,10,10][d-1],H=[6,7,8,8,9][d-1],K=[1,2,2,3,3][d-1];
 for(let tr=0;tr<200;tr++){const g=[];for(let y=0;y<H;y++){const r=[];for(let x=0;x<W;x++)r.push(x===0||y===0||x===W-1||y===H-1||Math.random()<.09?1:0);g.push(r)}
  const free=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(!g[y][x])free.push([x,y]);if(free.length<K*4+6)continue;
  free.sort(()=>Math.random()-.5);const goals=free.slice(0,K).filter(([x,y])=>!(g[y-1][x]&&g[y][x-1]));if(goals.length<K)continue;
  let B=goals.map(a=>a.slice()),P=free[K].slice();const isB=(x,y)=>B.findIndex(b=>b[0]===x&&b[1]===y);
  const D=[[1,0],[-1,0],[0,1],[0,-1]];
  for(let s=0;s<40+d*35;s++){const [dx,dy]=D[Math.floor(Math.random()*4)],nx=P[0]+dx,ny=P[1]+dy;if(g[ny][nx]||isB(nx,ny)>=0)continue;const bi=isB(P[0]-dx,P[1]-dy);if(bi>=0&&Math.random()<.72)B[bi]=[P[0],P[1]];P=[nx,ny]}
  if(B.some(b=>goals.some(o=>o[0]===b[0]&&o[1]===b[1])))continue;
  // çıkış: alt duvarda, üstü boş olan bir hücre
  const ex=[];for(let x=1;x<W-1;x++)if(!g[H-2][x])ex.push(x);if(!ex.length)continue;const exX=ex[Math.floor(Math.random()*ex.length)];
  return {W,H,g,B,P,O:goals,E:[exX,H-1],B0:B.map(b=>b.slice()),P0:P.slice()}}
 return {W:7,H:4,g:[[1,1,1,1,1,1,1],[1,0,0,0,0,0,1],[1,0,0,0,0,0,1],[1,1,1,1,1,1,1]],B:[[3,1]],P:[1,1],O:[[5,1]],E:[3,3],B0:[[3,1]],P0:[1,1]}}
function pushMove(S,dx,dy){const L=S.lv,nx=L.P[0]+dx,ny=L.P[1]+dy;const onPlates=()=>L.O.every(o=>L.B.some(b=>b[0]===o[0]&&b[1]===o[1]));
 if(nx===L.E[0]&&ny===L.E[1]){if(onPlates()){L.P=[nx,ny];S.moves++;return pzWin()}toast('Kapı kapalı: önce tüm basınç taşlarını kayalarla kapat.');return}
 if(ny<0||ny>=L.H||nx<0||nx>=L.W||L.g[ny][nx])return;const bi=L.B.findIndex(b=>b[0]===nx&&b[1]===ny);
 if(bi>=0){const bx=nx+dx,by=ny+dy;if(L.g[by][bx]||(bx===L.E[0]&&by===L.E[1])||L.B.some(b=>b[0]===bx&&b[1]===by)){sfx('miss-2',.3);return}L.B[bi]=[bx,by];sfx('k:earth1',.35);if(L.O.some(o=>o[0]===bx&&o[1]===by))blip(760)}
 else blip(420);L.P=[nx,ny];S.moves++;renderPuzzle();if(onPlates()&&!S._open){S._open=1;sfx('k2:lvl',.4);toast('Kapı açıldı! Çıkışa yürü.')}}
function pushHTML(S){const L=S.lv,open=L.O.every(o=>L.B.some(b=>b[0]===o[0]&&b[1]===o[1]));let h='<div class="pzpush" style="grid-template-columns:repeat('+L.W+',1fr);width:'+(L.W*44)+'px">';
 for(let y=0;y<L.H;y++)for(let x=0;x<L.W;x++){let c='fl',t='';if(L.g[y][x])c='wl';if(L.O.some(o=>o[0]===x&&o[1]===y))c+=' pl';if(x===L.E[0]&&y===L.E[1]){c='ex'+(open?' op':'');t=open?'⇩':'⛌'}
  const b=L.B.some(q=>q[0]===x&&q[1]===y),p=L.P[0]===x&&L.P[1]===y;h+='<i class="'+c+'">'+(b?'<b class="bd'+(L.O.some(o=>o[0]===x&&o[1]===y)?' on':'')+'"></b>':'')+(p?'<em class="pl8">☗</em>':'')+t+'</i>'}
 return h+'</div>'+pzPad()}
const pzPad=()=>'<div class="pzpad"><button data-pz="mv:0:-1">▲</button><div><button data-pz="mv:-1:0">◀</button><button data-pz="mv:0:1">▼</button><button data-pz="mv:1:0">▶</button></div></div>';

/* ---- Karanlık Labirent ---- */
function mazeGen(d){const n=[5,6,7,8,9][d-1],W=n*2+1,g=[];for(let y=0;y<W;y++)g.push(Array(W).fill(1));const st=[[1,1]];g[1][1]=0;
 while(st.length){const [x,y]=st[st.length-1];const nb=[[2,0],[-2,0],[0,2],[0,-2]].map(([a,b])=>[x+a,y+b,x+a/2,y+b/2]).filter(([a,b])=>a>0&&b>0&&a<W-1&&b<W-1&&g[b][a]).sort(()=>Math.random()-.5);
  if(!nb.length){st.pop();continue}const [a,b,mx,my]=nb[0];g[my][mx]=0;g[b][a]=0;st.push([a,b])}
 // bazı ek geçitler (döngü)
 for(let i=0;i<d*2;i++){const x=1+Math.floor(Math.random()*(W-2)),y=1+Math.floor(Math.random()*(W-2));if(g[y][x]&&((g[y][x-1]===0&&g[y][x+1]===0)||(g[y-1][x]===0&&g[y+1][x]===0)))g[y][x]=0}
 const dist=Array.from({length:W},()=>Array(W).fill(-1)),q=[[1,1]];dist[1][1]=0;let far=[1,1];while(q.length){const [x,y]=q.shift();for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(!g[Y][X]&&dist[Y][X]<0){dist[Y][X]=dist[y][x]+1;q.push([X,Y]);if(dist[Y][X]>dist[far[1]][far[0]])far=[X,Y]}}}
 let key=null;if(d>=3){const de=[];for(let y=1;y<W-1;y++)for(let x=1;x<W-1;x++)if(!g[y][x]&&dist[y][x]>W&&[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>!g[y+b][x+a]).length===1&&!(x===far[0]&&y===far[1]))de.push([x,y]);if(de.length)key=de[Math.floor(Math.random()*de.length)]}
 const seen=new Set();for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)if(Math.abs(a)+Math.abs(b)<=2)seen.add((1+a)+','+(1+b));return {W,g,P:[1,1],E:far,key,hasKey:!key,seen}}
function mazeMove(S,dx,dy){const M=S.mz,x=M.P[0]+dx,y=M.P[1]+dy;if(M.g[y][x]){sfx('miss-2',.2);return}M.P=[x,y];S.moves++;blip(380);
 for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)if(Math.abs(a)+Math.abs(b)<=2)M.seen.add((x+a)+','+(y+b));
 if(M.key&&x===M.key[0]&&y===M.key[1]){M.key=null;M.hasKey=true;sfx('k2:lvl',.4);toast('🗝 Mühür anahtarını buldun! Çıkışa koş.')}
 if(x===M.E[0]&&y===M.E[1]){if(M.hasKey)return pzWin();toast('Çıkış mühürlü: önce labirentteki 🗝 anahtarı bul.')}renderPuzzle()}
function mazeHTML(S){const M=S.mz,cs=Math.max(18,Math.min(30,Math.floor(440/M.W)));let h='<p class="pzst">'+(M.key?'🗝 Anahtar: bulunmadı':'')+'</p><div class="pzmaze" style="grid-template-columns:repeat('+M.W+','+cs+'px)">';
 for(let y=0;y<M.W;y++)for(let x=0;x<M.W;x++){const dd=Math.abs(x-M.P[0])+Math.abs(y-M.P[1]),vis=dd<=2,sn=M.seen.has(x+','+y);let c=M.g[y][x]?'w':'f';if(!vis)c+=sn?' dim':' dk';
  let t='';if(x===M.P[0]&&y===M.P[1])t='<em>☗</em>';else if(M.key&&x===M.key[0]&&y===M.key[1]&&(vis||sn))t='🗝';else if(x===M.E[0]&&y===M.E[1]&&(vis||sn))t='✦';h+='<i class="'+c+'">'+t+'</i>'}
 return h+'</div>'+pzPad()}

/* ---- Kayan Taşlar ---- */
function slideGen(d){const n=d>=4?4:3,N=n*n,t=[...Array(N).keys()].map(i=>(i+1)%N);let e=N-1;const moves=40+d*40;let last=-1;
 for(let i=0;i<moves;i++){const nb=pzNb(e,n).filter(j=>j!==last);const j=nb[Math.floor(Math.random()*nb.length)];t[e]=t[j];t[j]=0;last=e;e=j}
 if(t.every((v,i)=>v===(i+1)%N)){const j=pzNb(e,n)[0];t[e]=t[j];t[j]=0}return {n,t}}
const SLRN=['','ᚠ','ᚢ','ᚦ','ᚨ','ᚱ','ᚲ','ᚷ','ᚹ','ᚺ','ᚾ','ᛁ','ᛃ','ᛇ','ᛈ','ᛉ'];
function slideHTML(S){const T=S.sl;return '<div class="pzslide" style="grid-template-columns:repeat('+T.n+',1fr);width:'+(T.n*70)+'px">'+T.t.map((v,i)=>v?'<button class="sl'+(v===i+1?' ok':'')+'" data-pz="c:'+i+'"><b>'+v+'</b><small>'+SLRN[v]+'</small></button>':'<i class="sl e"></i>').join('')+'</div>'}

/* ---- dünya bulmacaları: mangallar ve parçalar ---- */
const TSYM=[['☀','Güneş'],['☾','Ay'],['✦','Yıldız'],['♆','Deniz'],['⚶','Rüzgâr']];
const TVERSE=['{0} doğunca uyanır yol; ardından {1} gelir, sonra {2} ışıldar{3}.','Önce {0}, sonra {1}; {2} üçüncüdür{3}.','Kadimler {0} ile başladı, {1} ile sürdü, {2} ile mühürledi{3}.'];
const PW=()=>G.p.pzw||(G.p.pzw={});
function pzWorldSetup(){try{const W=G.W,p=G.p;if(!W||!W.puz)return;G.events=(G.events||[]).filter(e=>!e.pzo);G.pzShards=[];
 for(const z of W.puz){if(!PZWORLD[z.type]||(p.puz&&p.puz[z.id]))continue;const R=pzR(pzSeed(z.id)),st=PW()[z.id]||(PW()[z.id]={lit:[],found:[]});
  const n=z.type==='torch'?Math.min(5,3+Math.floor(z.d/2)):Math.min(5,2+Math.ceil(z.d/2));const pts=[];
  for(let t=0;t<600&&pts.length<n;t++){const a=R()*6.283,rr=(z.type==='torch'?200:340)+R()*(z.type==='torch'?240:460),x=z.x+Math.cos(a)*rr,y=z.y+Math.sin(a)*rr*.8;
   if(x<150||y<150||x>WZ.w-150||y>WZ.h-150||blockedAt(x,y,22)||pts.some(q=>Math.hypot(q[0]-x,q[1]-y)<140))continue;pts.push([x,y])}
  if(z.type==='torch'){if(!st.order){const o=[...Array(pts.length).keys()].sort(()=>R()-.5);st.order=o;st.sym=pts.map((_,i)=>i%TSYM.length)}
   pts.forEach((q,i)=>G.events.push({k:'pzt',pzo:1,pz:z.id,i,x:q[0],y:q[1],t:1e12}))}
  else{st.pts=pts;st.n=pts.length}}}catch(e){console.warn(e)}}
function torchVerse(z){const st=PW()[z.id];if(!st||!st.order)return '';const nm=st.order.map(i=>'<b>'+TSYM[st.sym[i]][1]+' '+TSYM[st.sym[i]][0]+'</b>');const R=pzR(pzSeed(z.id)+3);
 const v=TVERSE[Math.floor(R()*TVERSE.length)];return v.replace('{0}',nm[0]).replace('{1}',nm[1]).replace('{2}',nm[2]||'').replace('{3}',nm.length>3?', en son '+nm.slice(3).join(' ve '):'')}
{const _ez=enterZone;enterZone=async function(){const r=await _ez.apply(this,arguments);pzWorldSetup();return r}}
// parçalar sadece yakınken görünür
setInterval(()=>{try{const p=G.p,W=G.W;if(!p||!W||!W.puz||G.bt)return;G.events=G.events||[];
 for(const z of W.puz){if(z.type!=='shard'||(p.puz&&p.puz[z.id]))continue;const st=PW()[z.id];if(!st||!st.on||!st.pts)continue;
  st.pts.forEach((q,i)=>{if(st.found.includes(i))return;const near=Math.hypot(p.x-q[0],p.y-q[1])<260,has=G.events.find(e=>e.k==='pzf'&&e.pz===z.id&&e.i===i);if(near&&!has)G.events.push({k:'pzf',pzo:1,pz:z.id,i,x:q[0],y:q[1],t:1e12});if(!near&&has)G.events=G.events.filter(e=>e!==has)})}
 // yön ipucu
 let hint=$('pzhint');const act=W.puz.find(z=>z.type==='shard'&&PW()[z.id]&&PW()[z.id].on&&!(p.puz&&p.puz[z.id]));
 if(!act){if(hint)hint.hidden=true;return}if(!hint){hint=document.createElement('div');hint.id='pzhint';$('hud').appendChild(hint)}
 const st=PW()[act.id];let best=1e9;st.pts.forEach((q,i)=>{if(!st.found.includes(i))best=Math.min(best,Math.hypot(p.x-q[0],p.y-q[1]))});
 const tx=best<260?'<b style="color:#ff6a4a">Çok sıcak!</b>':best<500?'<b style="color:#ffb04a">Sıcak</b>':best<900?'<b style="color:#e8e0a0">Ilık</b>':'<b style="color:#8ab8ff">Soğuk</b>';
 hint.hidden=false;hint.innerHTML='❖ Rün parçaları '+st.found.length+'/'+st.n+' · '+tx}catch(e){}},500);
function pzWorldWin(z){const p=G.p;G.pz={pz:z,type:z.type,d:z.d,moves:0};openPanel('pPuz');pzWin();G.events=G.events.filter(e=>e.pz!==z.id)}
{const _ue=useEvent;useEvent=function(ev){if(ev.k!=='pzt'&&ev.k!=='pzf')return _ue.apply(this,arguments);const W=G.W,z=W.puz.find(q=>q.id===ev.pz),st=PW()[ev.pz];if(!z||!st)return;
 if(ev.k==='pzt'){if(st.lit.includes(ev.i))return;const next=st.order[st.lit.length];
  if(ev.i===next){st.lit.push(ev.i);sfx('fire',.4);burst(ev.x,ev.y-30,'#ffb04a',18,160,.7,3);if(st.lit.length===st.order.length){sfx('k2:win',.5);banner('❖ Gizli geçit açıldı!','Mühür kendiliğinden çözüldü');pzWorldWin(z)}else toast('Mangal tutuştu ('+st.lit.length+'/'+st.order.length+')')}
  else{st.lit=[];sfx('miss-2',.5);toast('Alevler söndü! Sıra yanlış. Mühürdeki dizeyi oku.')}}
 else{if(st.found.includes(ev.i))return;st.found.push(ev.i);G.events=G.events.filter(e=>e!==ev);sfx('k2:lvl',.35);burst(ev.x,ev.y-10,'#9fe8c8',20,180,.7,3);
  toast('❖ Rün parçası bulundu ('+st.found.length+'/'+st.n+')'+(st.found.length>=st.n?' · hepsi tamam, mühre dön!':''))}}}
{const _de=drawEvent;drawEvent=function(c,ev,hv){if(ev.k==='pzt'){const st=PW()[ev.pz],lit=st&&st.lit.includes(ev.i),sym=st?TSYM[st.sym[ev.i]][0]:'?';
  drawShadow(c,ev.x,ev.y,14);c.save();c.fillStyle='#4a4a56';c.fillRect(ev.x-6,ev.y-26,12,26);c.fillStyle='#6a6a78';c.fillRect(ev.x-6,ev.y-26,5,26);c.fillStyle='#3a3a44';c.beginPath();c.ellipse(ev.x,ev.y-28,18,7,0,0,6.283);c.fill();c.fillStyle='#2a1a10';c.beginPath();c.ellipse(ev.x,ev.y-29,14,4,0,0,6.283);c.fill();
  c.font='bold 14px serif';c.textAlign='center';c.fillStyle=lit?'#ffe08a':'#a8a8b8';c.fillText(sym,ev.x,ev.y-8);
  if(lit){c.globalCompositeOperation='lighter';glowXY(c,ev.x,ev.y-40,46+Math.sin(G.t*9+ev.i)*5,'rgba(255,150,60,.45)');for(let i=0;i<6;i++){const k=(G.t*1.6+i/6)%1;c.globalAlpha=1-k;c.fillStyle=i%2?'#ffd060':'#ff7a2a';c.fillRect(ev.x-6+((i*5)%12),ev.y-32-k*26,3,4)}}c.restore();
  if(hv)label(c,'Sönmüş Mangal '+sym,ev.x,ev.y-60,'#ffb070',11);return}
 if(ev.k==='pzf'){c.save();c.globalCompositeOperation='lighter';const k=.5+.5*Math.sin(G.t*4+ev.i);glowXY(c,ev.x,ev.y-8,22+k*10,'rgba(150,240,200,.5)');c.fillStyle='#d8fff0';c.fillRect(ev.x-1,ev.y-18,2,12);c.fillRect(ev.x-6,ev.y-13,12,2);c.restore();
  c.save();c.fillStyle='#6a8a80';c.beginPath();c.moveTo(ev.x-6,ev.y);c.lineTo(ev.x,ev.y-10);c.lineTo(ev.x+7,ev.y-2);c.closePath();c.fill();c.restore();if(hv)label(c,'Rün Parçası',ev.x,ev.y-30,'#9fe8c8',11);return}
 return _de.apply(this,arguments)}}
{const _mt=mapTipHTML;mapTipHTML=function(o){if(o.t==='v'&&o.o&&(o.o.k==='pzt'||o.o.k==='pzf'))return o.o.k==='pzt'?'<div class=ttl style="color:#ffb070">Sönmüş Mangal</div><p>Mühürdeki dizeye göre doğru sırada yak.</p><p class=mt>Tıkla: yak</p>':'<div class=ttl style="color:#9fe8c8">Rün Parçası</div><p class=mt>Tıkla: al</p>';return _mt.apply(this,arguments)}}

/* ---- panel tarafı ---- */
{const _op=openPuzzle;openPuzzle=function(pz){const N={push:1,maze:1,slide:1,torch:1,shard:1};if(!N[pz.type])return _op.apply(this,arguments);if(G.p.puz&&G.p.puz[pz.id]){toast('Bu mühür zaten çözüldü.');return}
 const S={pz,type:pz.type,d:pz.d,moves:0};if(pz.type==='push')S.lv=pushGen(pz.d);else if(pz.type==='maze')S.mz=mazeGen(pz.d);else if(pz.type==='slide')S.sl=slideGen(pz.d);
 else if(pz.type==='shard'){const st=PW()[pz.id]||(PW()[pz.id]={lit:[],found:[]});if(!st.pts)pzWorldSetup();if(st.on&&st.found.length>=st.n){pzWorldWin(pz);return}}
 G.pz=S;openPanel('pPuz');renderPuzzle()}}
{const _rp=renderPuzzle;renderPuzzle=function(){const S=G.pz,B=$('puzBody');if(!S||!B||S.won||!({push:1,maze:1,slide:1,torch:1,shard:1})[S.type])return _rp.apply(this,arguments);const T=PZT[S.type];
 $('puzTitle').innerHTML='<span style="color:'+T.c+'">❖ '+T.n+'</span> <small class="mt">· zorluk '+'◆'.repeat(S.d)+'◇'.repeat(5-S.d)+'</small>';let h='<p class="mt pzd">'+T.d+'</p>';
 if(S.type==='push')h+=pushHTML(S);else if(S.type==='maze')h+=mazeHTML(S);else if(S.type==='slide')h+=slideHTML(S);
 else if(S.type==='torch'){const st=PW()[S.pz.id]||{lit:[],order:[]};h+='<div class="pzverse">“'+torchVerse(S.pz)+'”</div><p class="pzst">Yanan mangal: <b>'+(st.lit||[]).length+'</b> / '+(st.order||[]).length+' · mangallar mührün çevresinde, birkaç adım ötede.</p>'}
 else if(S.type==='shard'){const st=PW()[S.pz.id]||{found:[]};h+='<div class="pzverse">“Kırıldım, saçıldım. Beni toplayan kapımı açar.”</div><p class="pzst">Bulunan parça: <b>'+st.found.length+'</b> / '+(st.n||'?')+'</p>'+(st.on?'<p class="mt">Arama sürüyor. Ekrandaki sıcak/soğuk ipucunu izle.</p>':'<button class="btn gold" data-pz="hunt">Aramaya Başla</button>')}
 if(!PZWORLD[S.type])h+='<div class="pzfoot"><span class="mt">Hamle: '+(S.moves||0)+'</span><button class="btn sm ghost" data-pz="reset">Baştan Başla</button></div>';
 B.innerHTML=h}}
{const _pa=pzAct;pzAct=function(a){const S=G.pz;if(!S||!({push:1,maze:1,slide:1,torch:1,shard:1})[S.type])return _pa.apply(this,arguments);const [k,v,w]=a.split(':');
 if(k==='reset'){if(S.type==='push'){S.lv.B=S.lv.B0.map(b=>b.slice());S.lv.P=S.lv.P0.slice();S._open=0;S.moves=0}else openPuzzle(S.pz);renderPuzzle();return}
 if(k==='mv'){if(S.type==='push')pushMove(S,+v,+w);else if(S.type==='maze')mazeMove(S,+v,+w);return}
 if(k==='hunt'){const st=PW()[S.pz.id];if(st){st.on=1;toast('Rün parçalarını ara: ekranın üstünde sıcak/soğuk ipucu var.');closeAll()}return}
 if(S.type==='slide'&&k==='c'){const T=S.sl,i=+v,e=T.t.indexOf(0);if(pzNb(e,T.n).includes(i)){T.t[e]=T.t[i];T.t[i]=0;S.moves++;blip(460);if(T.t.every((x,j)=>x===(j+1)%(T.n*T.n)))return pzWin()}renderPuzzle()}}}
document.addEventListener('keydown',e=>{const S=G.pz;if(!S||S.won||!$('pPuz')||!$('pPuz').classList.contains('open')||!(S.type==='push'||S.type==='maze'))return;
 const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0],W:[0,-1],S:[0,1],A:[-1,0],D:[1,0]}[e.key];if(!m)return;e.preventDefault();e.stopPropagation();
 if(S.type==='push')pushMove(S,m[0],m[1]);else mazeMove(S,m[0],m[1])},true);
// üst olay listesinde bulmaca nesneleri görünmesin
setInterval(()=>{try{if(G.events&&G.events.some(e=>e.pzo&&e.t<1e11))G.events.forEach(e=>{if(e.pzo)e.t=1e12})}catch(e){}},5000);
