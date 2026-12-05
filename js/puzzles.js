/* ---- Kadim Mühürler: bölge bulmacaları ---- */
const PZT={
 lights:{n:'Rün Işıkları',d:'Bir rüne dokunmak onu ve dört komşusunu çevirir. Tüm rünleri yak.',c:'#7fd8ff'},
 simon:{n:'Fısıldayan Taşlar',d:'Taşların yanma sırasını izle, sonra aynı sırayla dokun. Her turda dizi uzar.',c:'#c89cff'},
 dials:{n:'Bağlı Kadranlar',d:'Bir kadranı çevirmek ona bağlı kadranları da çevirir. Hepsini ☀ simgesine getir.',c:'#ffb070'},
 hanoi:{n:'Kule Mührü',d:'Tüm diskleri en sağdaki direğe taşı. Büyük disk küçüğün üstüne konamaz.',c:'#9cf0c4'},
 pairs:{n:'Rün Eşleştirme',d:'Kapalı taşları ikişer ikişer aç ve eş rünleri bul. Hata hakkın sınırlı!',c:'#ffe08a'},
 pipes:{n:'Işık Yolu',d:'Taşlara tıklayarak döndür. Sol üstteki kaynaktan çıkan ışığı sağ alttaki taşa ulaştır; ışık oraya değdiği an mühür açılır.',c:'#7fffd4'},
 code:{n:'Rün Kilidi',d:'Gizli rün şifresini bul. Yeşil: doğru rün, doğru yer. Sarı: şifrede var ama başka yerde. Gri: şifrede yok.',c:'#ffb0e0'},
 seq:{n:'Mantık Mührü',d:'Dizideki kuralı bul ve soru işaretinin yerine geleni seç. Tek hata mührü sıfırlar.',c:'#b0d0ff'},
 flood:{n:'Renk Seli',d:'Sol üst köşeden başlayan alanı bir renge boya; komşu aynı renkler alana katılır. Tüm tahtayı sınırlı hamlede tek renge çevir.',c:'#ffcf6a'},
 riddle:{n:'Bilmece Taşı',d:'Taş üç bilmece sorar. Hepsini doğru bil; tek hata taşı susturur ve baştan başlar.',c:'#ff9a8a'}
};
const PZORDER=['lights','riddle','pipes','pairs','code','dials','seq','simon','flood','hanoi'];
const RIDDLES=[
 ['Ağzı var dili yok, yürür ama ayağı yok. Nedir?','Nehir',['Rüzgar','Yılan','Gölge']],
 ['Ne kadar çok alırsan o kadar çok bırakırsın. Nedir?','Ayak izi',['Altın','Nefes','Zaman']],
 ['Gündüz dolar gece boşalır, sahibi uyuyunca o da dinlenir. Nedir?','Çizme',['Yatak','Kese','Kadeh']],
 ['Adını söylediğin an onu bozarsın. Nedir?','Sessizlik',['Sır','Yemin','Büyü']],
 ['Önünde durursan seni gösterir ama kendisi hiç görmez. Nedir?','Ayna',['Göl','Pencere','Kalkan']],
 ['Kanatsız uçar, gözsüz ağlar. Nedir?','Bulut',['Hayalet','Yaprak','Duman']],
 ['Ne kadar kurursa o kadar ıslanır. Nedir?','Havlu',['Sünger','Toprak','Ekmek']],
 ['Bir gözü var ama göremez. Nedir?','İğne',['Kör dev','Fırtına','Kuyu']],
 ['Ateşi besler, suyu öldürür. Nedir?','Hava',['Odun','Yağ','Güneş']],
 ['Ben kırılmadan önce kullanılamam. Nedir?','Yumurta',['Kılıç','Mühür','Ceviz kabuğu']],
 ['Ne kadar uzun yaşarsam o kadar kısalırım. Nedir?','Mum',['Yol','İp','Gölge']],
 ['Dişleri var ama ısırmaz. Nedir?','Tarak',['Testere','Anahtar','Çark']],
 ['Başı var ayağı yok, kuyruğu var gövdesi yok. Nedir?','Bozuk para',['Kuyruklu yıldız','Ok','Yılan']],
 ['Her şeyi yutar: ağacı, demiri, krallığı. Nedir?','Zaman',['Ejderha','Deniz','Ateş']],
 ['Geceleri gelir çağrılmadan, sabah gider çalınmadan. Nedir?','Yıldızlar',['Hırsız','Rüya','Baykuş']],
 ['Ölü doğar, ölü yaşar, ama koşar ve akar. Nedir?','Su',['Kan','Ses','Ruh']],
 ['Bir evim var, içinde ne kapı ne pencere; kırarsan altın çıkar. Nedir?','Yumurta',['Hazine sandığı','Mezar','Fıçı']],
 ['Ne kadar paylaşırsan o kadar azalır, ama hiç paylaşmazsan bir hiçtir. Nedir?','Sır',['Altın','Ekmek','Şarap']],
 ['Yanar ama ateşi yok, kırmızıdır ama kanı yok. Nedir?','Biber',['Yakut','Gül','Kor']],
 ['Üç kurt sırayla yürüyor. Birinin önünde iki kurt, birinin arkasında iki kurt, birinin de önünde ve arkasında birer kurt var. Toplam kaç kurt?','Üç',['Beş','Dört','Altı']],
 ['Bir kılıç ve kını 110 altın. Kılıç kınından 100 altın pahalı. Kın kaç altın?','5',['10','15','1']],
 ['Bir sürüde 17 koyun var; 9\'u hariç hepsi kurtlara yem oldu. Kaç koyun kaldı?','9',['8','17','0']],
 ['Bir köprüyü geçmek için gece yarısına 5 dakika var; köprü 3 dakikada geçilir, sen 2 dakikadır yürüyorsun. Kaç dakika kaldı köprünün sonuna?','1',['3','2','5']],
 ['Hangisi ağırdır: bir ton tüy mü, bir ton demir mi?','İkisi eşit',['Demir','Tüy','Bilinemez']],
 ['Konuşmadan anlatır, yürümeden yol gösterir. Nedir?','Harita',['Pusula','Kitap','Rehber']],
 ['Kendisi su içmez ama içi hep su doludur. Nedir?','Kuyu',['Bulut','Deniz','Testi']],
 ['Arkadan bakınca ileri gider, önden bakınca geri. Ne olabilir?','Kürekçi',['Yengeç','Gölge','Saat']],
 ['Beni yaparsan tutmak zorundasın. Nedir?','Söz',['Kılıç','Plan','Tuzak']]
];
function pzDiff(zi){return Math.min(5,1+Math.floor(zi/4))}
// ödül bölgeye göre: altın bir görev ödülünün ~%60-140'ı, eşya şansı zorlukla artar
function pzReward(d){return{gold:Math.round((24+G.Z.lv[1]*18)*(.4+.2*d)),stone:ri(1,1+Math.ceil(d/2)),item:Math.random()<.15+d*.08?Math.min(3,1+Math.floor((d+1)/2))+(d>=5&&Math.random()<.15?1:0):0,kr:d>=2&&Math.random()<.15+d*.12?(d>=5?2:1):0,dust:d>=4&&Math.random()<.5?1:0}}
/* ---- durum ---- */
function openPuzzle(pz){if(G.p.puz&&G.p.puz[pz.id]){toast('Bu mühür zaten çözüldü.');return}
 const d=pz.d;let S={pz,type:pz.type,d,moves:0};
 if(pz.type==='lights'){const n=d>=4?5:d>=2?4:3;S.n=n;S.g=Array(n*n).fill(1);const k=Math.floor(n*n*.6)+d*2;for(let i=0;i<k;i++)pzLight(S,ri(0,n*n-1));if(S.g.every(x=>x))pzLight(S,0)}
 else if(pz.type==='simon'){S.k=d>=3?6:d>=2?5:4;S.seq=[];S.len=3+d;S.round=0;S.rounds=d>=4?4:3;S.inp=[];S.show=true;pzSimonNext(S)}
 else if(pz.type==='dials'){const m=d>=4?5:d>=2?4:3,k=d>=3?6:4;S.m=m;S.k=k;S.links=[];for(let i=0;i<m;i++){const L=[i];const o=(i+1)%m;L.push(o);if(d>=2&&Math.random()<.4+d*.1){const o2=(i+2)%m;if(!L.includes(o2))L.push(o2)}S.links.push(L)}S.v=Array(m).fill(0);
  for(let i=0;i<m;i++){const c=ri(1,k-1);for(const j of S.links[i])S.v[j]=(S.v[j]-c+k*9)%k}if(S.v.every(x=>x===0))S.v[0]=1}
 else if(pz.type==='hanoi'){const n=d>=4?5:d>=2?4:3;S.n=n;S.p=[[...Array(n).keys()].map(i=>n-i),[],[]];S.sel=-1;S.best=Math.pow(2,n)-1}
 else if(pz.type==='pairs'){const np=[4,6,8,10,12][d-1];S.cols=np>=10?6:np>=6?4:4;const RN='ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃ';S.c=[];for(let i=0;i<np;i++)S.c.push(i,i);S.c.sort(()=>Math.random()-.5);S.c=S.c.map(v=>({v,g:RN[v],up:0,ok:0}));S.open=[];S.lives=np+4-d;S.L0=S.lives;S.peek=1;setTimeout(()=>{if(G.pz===S){S.peek=0;renderPuzzle()}},1200+np*120)}
 else if(pz.type==='pipes')pzPipesGen(S);
 else if(pz.type==='code'){S.k=d>=4?6:d>=2?5:4;S.L=d>=3?4:3;S.dup=d>=4;S.tries=[10,9,9,8,8][d-1];S.code=[];while(S.code.length<S.L){const r=ri(0,S.k-1);if(S.dup||!S.code.includes(r))S.code.push(r)}S.guess=[];S.hist=[]}
 else if(pz.type==='seq'){S.qs=[];for(let i=0;i<Math.min(3+Math.floor(d/2),5);i++)S.qs.push(pzSeqGen(d));S.i=0}
 else if(pz.type==='flood'){const n=[6,7,8,9,10][d-1];S.n=n;S.k=d>=4?6:d>=2?5:4;S.g=Array(n*n).fill(0).map(()=>ri(0,S.k-1));S.lim=pzFloodGreedy(S.g.slice(),n,S.k)+[5,4,3,2,1][d-1];S.used=0}
 else if(pz.type==='riddle'){const pool=RIDDLES.slice().sort(()=>Math.random()-.5);S.q=pool.slice(0,Math.min(3+Math.floor(d/2),6));S.i=0;S.opts=pzShuffleOpts(S.q[0])}
 G.pz=S;openPanel('pPuz');renderPuzzle()}
function pzShuffleOpts(r){return [r[1]].concat(r[2]).sort(()=>Math.random()-.5)}
function pzNb(i,n){const x=i%n,y=Math.floor(i/n),L=[];if(x>0)L.push(i-1);if(x<n-1)L.push(i+1);if(y>0)L.push(i-n);if(y<n-1)L.push(i+n);return L}
function pzLight(S,i){const n=S.n;for(const j of [i].concat(pzNb(i,n)))S.g[j]^=1}
function pzSimonNext(S){S.seq=[];for(let i=0;i<S.len+S.round;i++)S.seq.push(ri(0,S.k-1));S.inp=[];S.show=true;S.flash=-1;
 let t=0;const step=()=>{if(G.pz!==S)return;if(t>=S.seq.length*2){S.flash=-1;S.show=false;renderPuzzle();return}S.flash=t%2===0?S.seq[t>>1]:-1;if(S.flash>=0)sfx('magic-holy-1',.25);renderPuzzle();t++;setTimeout(step,t%2?Math.max(320,620-S.d*50):170)};setTimeout(step,700)}
function pzAct(a){const S=G.pz;if(!S)return;const [k,v]=a.split(':');
 if(k==='reset'){openPuzzle(S.pz);return}
 if(S.type==='lights'&&k==='c'){pzLight(S,+v);S.moves++;blip(560);if(S.g.every(x=>x))return pzWin()}
 else if(S.type==='simon'&&k==='c'&&!S.show&&!S.fail&&!S.busy){const i=+v;S.inp.push(i);S.flash=i;setTimeout(()=>{if(G.pz===S&&S.flash===i){S.flash=-1;renderPuzzle()}},180);
  if(S.seq[S.inp.length-1]!==i){sfx('miss-2');S.fail=1;S.round=0;S.inp=[];toast('Yanlış taş! Dizi yeniden gösteriliyor.');setTimeout(()=>{if(G.pz===S){S.fail=0;pzSimonNext(S)}},800)}
  else{blip(500+i*80);if(S.inp.length===S.seq.length){S.busy=1;setTimeout(()=>{S.busy=0},700);S.round++;if(S.round>=S.rounds)return pzWin();toast('Tur '+(S.round+1)+' / '+S.rounds);setTimeout(()=>{if(G.pz===S)pzSimonNext(S)},700)}}}
 else if(S.type==='dials'&&k==='c'){const i=+v;for(const j of S.links[i])S.v[j]=(S.v[j]+1)%S.k;S.moves++;blip(450);if(S.v.every(x=>x===0))return pzWin()}
 else if(S.type==='hanoi'&&k==='c'){const i=+v;if(S.sel<0){if(S.p[i].length)S.sel=i}else{if(i!==S.sel){const a=S.p[S.sel],b=S.p[i],dk=a[a.length-1];if(!b.length||b[b.length-1]>dk){b.push(a.pop());S.moves++;blip(500)}else{sfx('miss-2');toast('Büyük disk küçüğün üstüne konamaz.')}}S.sel=-1;if(S.p[2].length===S.n)return pzWin()}}
 else if(S.type==='pairs'&&k==='c'&&!S.peek){const c=S.c[+v];if(c.ok||c.up||S.open.length>=2)return;c.up=1;S.open.push(c);blip(520);S.moves++;
  if(S.open.length===2){const [a,b2]=S.open;if(a.v===b2.v){a.ok=b2.ok=1;S.open=[];blip(760);if(S.c.every(x=>x.ok))return pzWin()}else{S.lives--;renderPuzzle();setTimeout(()=>{if(G.pz!==S)return;a.up=b2.up=0;S.open=[];if(S.lives<=0){sfx('miss-2');toast('Hata hakkın bitti! Taşlar yeniden karıştı.');openPuzzle(S.pz);return}renderPuzzle()},750);return}}}
 else if(S.type==='pipes'&&k==='c'){const i=+v;S.g[i]=((S.g[i]<<1)|(S.g[i]>>3))&15;S.moves++;blip(480);pzPipesLit(S);if(S.win)return pzWin()}
 else if(S.type==='code'){if(k==='s'&&S.guess.length<S.L){S.guess.push(+v);blip(520)}else if(k==='del'){S.guess.pop()}else if(k==='go'&&S.guess.length===S.L){const g=S.guess;let b=0,w=0;const cr=[],gr=[];g.forEach((x,i)=>{if(x===S.code[i])b++;else{cr.push(S.code[i]);gr.push(x)}});for(const x of gr){const j=cr.indexOf(x);if(j>=0){w++;cr.splice(j,1)}}
   const mk=g.map((x,i)=>x===S.code[i]?'g':null);const pool=S.code.filter((x,i)=>g[i]!==x);g.forEach((x,i)=>{if(mk[i])return;const j=pool.indexOf(x);if(j>=0){mk[i]='y';pool.splice(j,1)}else mk[i]='x'});S.hist.push({g:g.slice(),b,w,m:mk});S.guess=[];S.moves++;if(b===S.L)return pzWin();if(S.hist.length>=S.tries){sfx('miss-2');toast('Kilit kapandı! Şifre: '+S.code.map(x=>PZRN[x]).join(' ')+' — yeni şifre üretildi.');return openPuzzle(S.pz)}blip(400)}}
 else if(S.type==='seq'&&k==='a'){const q=S.qs[S.i];if(q.opts[+v]===q.ans){blip(700);S.i++;if(S.i>=S.qs.length)return pzWin()}else{sfx('miss-2');toast('Yanlış! Doğrusu '+q.ans+' idi ('+q.rule+'). Mühür sıfırlandı.');return openPuzzle(S.pz)}}
 else if(S.type==='flood'&&k==='f'){const col=+v;if(col===S.g[0])return;pzFlood(S.g,S.n,col);S.used++;S.moves++;blip(420+col*60);if(S.g.every(x=>x===S.g[0]))return pzWin();if(S.used>=S.lim){sfx('miss-2');toast('Hamlen bitti! Tahta yenilendi.');return openPuzzle(S.pz)}}
 else if(S.type==='riddle'&&k==='a'){const r=S.q[S.i];if(S.opts[+v]===r[1]){blip(700);S.i++;if(S.i>=S.q.length)return pzWin();S.opts=pzShuffleOpts(S.q[S.i])}else{sfx('miss-2');toast('Taş sustu... Yanlış cevap. Bilmeceler değişti.');return openPuzzle(S.pz)}}
 renderPuzzle()}
function pzWin(){const S=G.pz,p=G.p;dailyAdd('puz',1);p.puz=p.puz||{};p.puz[S.pz.id]=1;const R=pzReward(S.d);
 p.gold+=R.gold;addMat('Güçlendirme Taşı',R.stone);let msg='+'+fmtN(R.gold)+' altın, +'+R.stone+' Güçlendirme Taşı';
 const xp=Math.round(need(Math.min(p.lvl,G.Z.lv[1]+2))*.015*S.d*qXpMul({lv:G.Z.lv[1]}));addXp(xp);msg+=', +'+fmtN(xp)+' TP';
 if(R.item){const it=genItem(evLv(G.Z.lv[1]),R.item,undefined,p.cls);giveItem(it);msg+=', <span style="color:'+RAR[it.rar].c+'">'+it.name+'</span>'}
 if(R.kr)gGrant(R.kr,'kadim mühür');if(R.dust){addMat('Şans Tozu',1);msg+=', +1 Şans Tozu'}
 sfx('fanfare-puz',.7);banner('❖ Mühür Çözüldü!',PZT[S.type].n);feed('<b style="color:'+PZT[S.type].c+'">❖ '+PZT[S.type].n+' çözüldü:</b> '+msg,1);
 S.won=msg;renderPuzzle();checkAch();saveGame()}
function renderPuzzle(){const S=G.pz,B=$('puzBody');if(!S||!B)return;const T=PZT[S.type];
 $('puzTitle').innerHTML='<span style="color:'+T.c+'">❖ '+T.n+'</span> <small class="mt">· zorluk '+'◆'.repeat(S.d)+'◇'.repeat(5-S.d)+'</small>';
 let h='<p class="mt pzd">'+T.d+'</p>';
 if(S.won){h+='<div class="pzwin"><b>Mühür çözüldü!</b><p>'+S.won+'</p><button class="btn gold" data-act="close:pPuz">Harika</button></div>';B.innerHTML=h;return}
 if(S.type==='lights'){h+='<div class="pzg" style="grid-template-columns:repeat('+S.n+',1fr);width:'+(S.n*68)+'px">'+S.g.map((x,i)=>'<button class="pzl'+(x?' on':'')+'" data-pz="c:'+i+'">'+(x?'ᚱ':'ᚾ')+'</button>').join('')+'</div>'}
 else if(S.type==='simon'){const G2=['ᚠ','ᚢ','ᚦ','ᚨ','ᚱ','ᚲ'],C=['#ff7a5a','#7fd8ff','#9cf0c4','#ffd24a','#c89cff','#ff9ad0'];
  h+='<p class="pzst">Tur <b>'+(S.round+1)+'</b> / '+S.rounds+' · dizi '+S.seq.length+' taş · '+(S.show?'<span style="color:#ffd27a">İzle...</span>':'Senin sıran: '+S.inp.length+' / '+S.seq.length)+'</p><div class="pzsim">'+[...Array(S.k).keys()].map(i=>'<button class="pzt'+(S.flash===i?' on':'')+'" style="--pc:'+C[i]+'" data-pz="c:'+i+'"'+(S.show?' disabled':'')+'>'+G2[i]+'</button>').join('')+'</div>'}
 else if(S.type==='dials'){const SYM=['☀','☾','✦','♆','⚶','❂'];h+='<div class="pzdials">'+S.v.map((x,i)=>'<div class="pzdw"><button class="pzdial'+(x===0?' ok':'')+'" data-pz="c:'+i+'" style="--rot:'+(x*360/S.k)+'deg">'+SYM[x]+'</button><small>bağlı: '+S.links[i].filter(j=>j!==i).map(j=>j+1).join(', ')+'</small><b>'+(i+1)+'</b></div>').join('')+'</div>'}
 else if(S.type==='hanoi'){const n=S.n;h+='<div class="pzhan">'+S.p.map((pg,i)=>'<button class="pzpeg'+(S.sel===i?' sel':'')+'" data-pz="c:'+i+'"><i></i>'+pg.map(dk=>'<span style="width:'+(30+dk*22)+'px;background:hsl('+(dk*55)+',60%,55%)"></span>').reverse().join('')+'</button>').join('')+'</div><p class="pzst">En az hamle: '+S.best+'</p>'}
 else if(S.type==='pairs'){h+='<p class="pzst">'+(S.peek?'<span style="color:#ffd27a">Ezberle...</span>':'Hata hakkı: <b>'+S.lives+'</b> / '+S.L0)+'</p><div class="pzg" style="grid-template-columns:repeat('+S.cols+',1fr);width:'+(S.cols*76)+'px">'+S.c.map((c,i)=>'<button class="pzc'+(c.ok?' ok':c.up||S.peek?' up':'')+'" data-pz="c:'+i+'">'+(c.ok||c.up||S.peek?c.g:'❖')+'</button>').join('')+'</div>'}
 else if(S.type==='pipes'){const n=S.n;h+='<div class="pzpipes" style="grid-template-columns:repeat('+n+',1fr);width:'+(n*64)+'px">'+S.g.map((m,i)=>'<button class="pzp'+(S.lit[i]?' lit':'')+(i===0?' src':'')+(i===n*n-1?' dst':'')+'" data-pz="c:'+i+'">'+pzPipeSVG(m,S.lit[i])+'</button>').join('')+'</div><p class="pzst">Kaynak sol üstte, hedef sağ altta</p>'}
 else if(S.type==='code'){h+='<p class="pzst">Şifre: '+S.L+' rün · '+(S.dup?'tekrar eden rün olabilir':'her rün farklı')+' · kalan deneme: <b>'+(S.tries-S.hist.length)+'</b></p><div class="pzhist">'+S.hist.map(r=>'<div class="pzhr">'+r.g.map((x,i)=>'<span class="cr wd m-'+(r.m?r.m[i]:'x')+'">'+PZRN[x]+'</span>').join('')+'</div>').join('')+'</div>'+
  '<div class="pzhr cur">'+[...Array(S.L).keys()].map(i=>S.guess[i]!=null?'<span class="cr wd">'+PZRN[S.guess[i]]+'</span>':'<span class="cr e">·</span>').join('')+'</div><div class="pzpal">'+[...Array(S.k).keys()].map(i=>{let st='';for(const r of S.hist)(r.m||[]).forEach((m,j)=>{if(r.g[j]!==i)return;if(m==='g')st='g';else if(m==='y'&&st!=='g')st='y';else if(m==='x'&&!st)st='x'});return '<button class="cr wd'+(st?' m-'+st:'')+'" data-pz="s:'+i+'">'+PZRN[i]+'</button>'}).join('')+'</div><div class="pzans2"><button class="btn sm" data-pz="del">Sil</button><button class="btn gold" data-pz="go"'+(S.guess.length<S.L?' disabled':'')+'>Dene</button></div>'}
 else if(S.type==='seq'){const q=S.qs[S.i];h+='<p class="pzst">Soru '+(S.i+1)+' / '+S.qs.length+'</p><div class="pzseq">'+q.show.map(x=>'<span>'+x+'</span>').join('<i>,</i>')+'<i>,</i><span class="q">?</span></div><div class="pzans">'+q.opts.map((o,i)=>'<button class="btn" data-pz="a:'+i+'">'+o+'</button>').join('')+'</div>'}
 else if(S.type==='flood'){const C=PZFC;h+='<p class="pzst">Hamle: <b>'+S.used+'</b> / '+S.lim+'</p><div class="pzflood" style="grid-template-columns:repeat('+S.n+',1fr);width:'+(S.n*34)+'px">'+S.g.map((x,i)=>'<i style="background:'+C[x]+'"'+(i===0?' class="o"':'')+'></i>').join('')+'</div><div class="pzpal">'+[...Array(S.k).keys()].map(i=>'<button class="fc'+(S.g[0]===i?' cur':'')+'" style="background:'+C[i]+'" data-pz="f:'+i+'"></button>').join('')+'</div>'}
 else if(S.type==='riddle'){const r=S.q[S.i];h+='<p class="pzst">Bilmece '+(S.i+1)+' / '+S.q.length+'</p><div class="pzrid">“'+r[0]+'”</div><div class="pzans">'+S.opts.map((o,i)=>'<button class="btn" data-pz="a:'+i+'">'+o+'</button>').join('')+'</div>'}
 h+='<div class="pzfoot"><span class="mt">Hamle: '+(S.moves||0)+'</span><button class="btn sm ghost" data-pz="reset">Yeniden Karıştır</button></div>';
 B.innerHTML=h}
document.addEventListener('click',e=>{const el=e.target.closest('[data-pz]');if(!el||el.disabled)return;e.stopPropagation();pzAct(el.dataset.pz)},true);
/* ---- yeni bulmaca yardımcıları ---- */
const PZRN=['ᚠ','ᚢ','ᚦ','ᚨ','ᚱ','ᚲ'],PZFC=['#e0504a','#4a9ae0','#5ac060','#e8c040','#a868e0','#ff8ad0'];
function pzPipesGen(S){const d=S.d,n=d>=5?6:d>=3?5:4;S.n=n;const N=n*n,vis=new Uint8Array(N);let path=null,steps=0;
 const dfs=(i,acc)=>{if(path||steps++>20000)return;acc.push(i);vis[i]=1;if(i===N-1){if(acc.length>=n*1.6)path=acc.slice()}else{const nb=pzNb(i,n).sort(()=>Math.random()-.5);for(const j of nb)if(!vis[j]&&!path)dfs(j,acc)}vis[i]=0;acc.pop()};
 for(let t=0;t<20&&!path;t++){vis.fill(0);steps=0;dfs(0,[])}if(!path){path=[];for(let x=0;x<n;x++)path.push(x);for(let y=1;y<n;y++)path.push(y*n+n-1)}
 const bit=(a,b)=>b===a-n?1:b===a+1?2:b===a+n?4:8;const g=Array(N).fill(0);
 path.forEach((c,k)=>{let m=0;m|=k===0?8:bit(c,path[k-1]);m|=k===path.length-1?2:bit(c,path[k+1]);g[c]=m});
 for(let i=0;i<N;i++)if(!g[i])g[i]=pick([5,10,3,6,12,9,7,11]);
 S.sol=g.slice();for(let i=0;i<N;i++){const r=ri(0,3);for(let k=0;k<r;k++)g[i]=((g[i]<<1)|(g[i]>>3))&15}
 S.g=g;pzPipesLit(S);for(let t=0;t<20&&S.win;t++){const i=ri(1,N-2);S.g[i]=((S.g[i]<<1)|(S.g[i]>>3))&15;pzPipesLit(S)}}
function pzPipesLit(S){const n=S.n,N=n*n,lit=new Array(N).fill(0);S.win=false;
 const st=[0];lit[0]=1;const D=[[1,-n,4],[2,1,8],[4,n,1],[8,-1,2]];while(st.length){const i=st.pop(),m=S.g[i];
  for(const [b,o,ob] of D){if(!(m&b))continue;if(b===2&&i%n===n-1)continue;if(b===8&&i%n===0)continue;const j=i+o;if(j<0||j>=N)continue;if((S.g[j]&ob)&&!lit[j]){lit[j]=1;st.push(j)}}}
 S.lit=lit;if(lit[N-1])S.win=true}
function pzPipeSVG(m,lit){const c=lit?'#7fffd4':'#8a6a30',w=lit?9:7;let p='';if(m&1)p+='<line x1="25" y1="25" x2="25" y2="0"/>';if(m&2)p+='<line x1="25" y1="25" x2="50" y2="25"/>';if(m&4)p+='<line x1="25" y1="25" x2="25" y2="50"/>';if(m&8)p+='<line x1="25" y1="25" x2="0" y2="25"/>';
 return '<svg viewBox="0 0 50 50"><g stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"'+(lit?' style="filter:drop-shadow(0 0 4px #7fffd4)"':'')+'>'+p+'</g><circle cx="25" cy="25" r="'+(lit?6:5)+'" fill="'+c+'"/></svg>'}
function pzSeqGen(d){const GN=[
  ()=>{const a=ri(1,20),k=ri(2,9);return{s:i=>a+i*k,rule:'her adım +'+k}},
  ()=>{const a=ri(1,4),r=ri(2,3);return{s:i=>a*Math.pow(r,i),rule:'her adım ×'+r}},
  ()=>{const c=ri(1,5);return{s:i=>(i+c)*(i+c),rule:'ardışık kareler'}},
  ()=>{const a=ri(1,5),b=ri(1,6);const f=[a,b];for(let i=2;i<12;i++)f.push(f[i-1]+f[i-2]);return{s:i=>f[i],rule:'önceki ikisinin toplamı'}},
  ()=>{const a=ri(5,30),x=ri(3,9),y=ri(1,x-1);return{s:i=>a+Math.ceil(i/2)*x-Math.floor(i/2)*y,rule:'sırayla +'+x+', -'+y}},
  ()=>{const a=ri(1,10),k=ri(1,3);return{s:i=>a+k*i*(i+1)/2,rule:'artış her adımda '+k+' büyür'}},
  ()=>{const a=ri(1,4),c=ri(1,3);const f=[a];for(let i=1;i<12;i++)f.push(f[i-1]*2+c);return{s:i=>f[i],rule:'×2 +'+c}},
  ()=>{const a=ri(2,6),b=ri(30,45),k=ri(2,5);return{s:i=>i%2?b-((i-1)/2)*k:a+(i/2)*k,rule:'iç içe iki dizi'}}
 ];const pool=d<=1?GN.slice(0,3):d<=2?GN.slice(0,5):d<=3?GN.slice(0,6):GN;const gen=pick(pool)(),len=d>=4?5:4;
 const show=[...Array(len).keys()].map(gen.s),ans=gen.s(len),o=new Set([ans]);const cands=[ans+1,ans-1,ans+2,ans-2,gen.s(len+1),ans+(show[len-1]-show[len-2]),Math.round(ans*1.5),ans+10,ans-3];
 for(const c of cands.sort(()=>Math.random()-.5)){if(o.size>=4)break;if(c>0&&c!==ans)o.add(c)}let z=1;while(o.size<4)o.add(ans+(z++)*7);
 return{show,ans,rule:gen.rule,opts:[...o].sort(()=>Math.random()-.5)}}
function pzFlood(g,n,col){const old=g[0];if(old===col)return;const st=[0],seen=new Uint8Array(n*n);seen[0]=1;while(st.length){const i=st.pop();g[i]=col;for(const j of pzNb(i,n))if(!seen[j]&&g[j]===old){seen[j]=1;st.push(j)}}}
function pzFloodGreedy(g,n,k){let m=0;const size=gg=>{const c=gg[0],st=[0],seen=new Uint8Array(n*n);seen[0]=1;let s=0;while(st.length){const i=st.pop();s++;for(const j of pzNb(i,n))if(!seen[j]&&gg[j]===c){seen[j]=1;st.push(j)}}return s};
 while(!g.every(x=>x===g[0])&&m<200){let best=-1,bc=0;for(let c=0;c<k;c++){if(c===g[0])continue;const t=g.slice();pzFlood(t,n,c);const z=size(t);if(z>best){best=z;bc=c}}pzFlood(g,n,bc);m++}return m}
/* ---- BULMACA ODASI: mühür çözülürken arkada dönen rün çemberi ---- */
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
/* ================= yeni bulmacalar (taş itme, karanlık labirent, kayan taşlar, sönmüş mangallar, kayıp rün parçaları) ================= */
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
/* ---- TAŞ YOLU: yeniden (tuval çizimi, kayma yok, çıkış her zaman ulaşılabilir) ---- */
function pushGen(d){const W=[7,8,9,9,10][d-1],H=[6,7,7,8,8][d-1],K=[1,2,2,3,3][d-1];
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
 return {W:7,H:4,g:[[1,1,1,1,1,1,1],[1,0,0,0,0,0,1],[1,0,0,0,0,0,1],[1,1,1,1,1,1,1]],B:[[3,1]],P:[1,1],O:[[5,1]],E:[3,3],B0:[[3,1]],P0:[1,1],dir:2}}
function pushMove(S,dx,dy){const L=S.lv;if(L.anim&&performance.now()-L.anim.t0<110)return;const nx=L.P[0]+dx,ny=L.P[1]+dy;L.dir=dx>0?3:dx<0?1:dy<0?0:2;const onPlates=()=>L.O.every(o=>L.B.some(b=>b[0]===o[0]&&b[1]===o[1]));
 if(nx===L.E[0]&&ny===L.E[1]){if(onPlates()){L.anim={t0:performance.now(),from:L.P.slice()};L.P=[nx,ny];S.moves++;setTimeout(()=>pzWin(),250);return}toast('Kapı kapalı: önce tüm basınç taşlarını kayalarla örtmelisin.');return}
 if(L.g[ny][nx])return;const bi=L.B.findIndex(b=>b[0]===nx&&b[1]===ny);let bm=null;
 if(bi>=0){const bx=nx+dx,by=ny+dy;if(L.g[by][bx]||(bx===L.E[0]&&by===L.E[1])||L.B.some(b=>b[0]===bx&&b[1]===by)){sfx('miss-2',.25);return}bm={i:bi,from:L.B[bi].slice()};L.B[bi]=[bx,by];sfx('k:earth1',.35);if(L.O.some(o=>o[0]===bx&&o[1]===by))setTimeout(()=>sfx('n/virix/Item2A',.3),100)}
 L.anim={t0:performance.now(),from:L.P.slice(),bm};L.P=[nx,ny];S.moves++;$('pzmv')&&($('pzmv').textContent=S.moves);if(onPlates()&&!S._open){S._open=1;sfx('k2:lvl',.4);toast('Mühür kapısı açıldı! Çıkışa yürü.')}}
function pushHTML(S){const L=S.lv,cs=Math.min(56,Math.floor(560/L.W));return '<div class="pzpush2"><canvas id="pushcv" width="'+(L.W*cs)+'" height="'+(L.H*cs+20)+'" data-cs="'+cs+'"></canvas><div class="pzpush2i"><span>Hamle: <b id="pzmv">'+S.moves+'</b></span><span>Ok tuşları / WASD</span></div>'+pzPad()+'</div>'}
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
/* ---- MÜHÜR SUNAKLARI: kaide, yüzen rün kristali, rün taşları, mangallar ---- */
const dais=()=>pxCanvas('dais14',46,18,(P,R)=>{const L='#b4ac9c',M='#8a8376',D='#5c564e',K='#221f1b';for(let y=0;y<18;y++)for(let x=0;x<46;x++){const dx=(x-23)/23,dy=(y-7)/7;if(dx*dx+dy*dy<=1)P(x,y,dx*dx+dy*dy>.82?K:y<5?L:M)}R(2,8,42,6,D);R(1,10,44,5,K);R(2,10,42,3,D);for(let x=5;x<42;x+=7)R(x,10,1,4,K);for(let y=0;y<9;y++)for(let x=0;x<46;x++){const dx=(x-23)/23,dy=(y-7)/7;if(dx*dx+dy*dy<=.82)P(x,y,(x+y)%9===0?D:y<4?L:M)}});
const runeStone=()=>pxCanvas('rst14',8,14,(P,R)=>{R(1,1,6,13,'#221f1b');R(2,2,4,11,'#7e776b');R(2,2,4,2,'#a8a090');R(5,4,1,8,'#5c564e')});
function crystal(c,x,y,col,t){const h=Math.sin(t*2)*5;c.save();c.globalCompositeOperation='lighter';glowXY(c,x,y+h,40,col+'77');c.restore();c.save();c.translate(Math.round(x),Math.round(y+h));c.fillStyle='#14101a';c.beginPath();c.moveTo(0,-20);c.lineTo(10,0);c.lineTo(0,20);c.lineTo(-10,0);c.closePath();c.fill();c.fillStyle=col;c.beginPath();c.moveTo(0,-17);c.lineTo(8,0);c.lineTo(0,17);c.lineTo(-8,0);c.closePath();c.fill();c.fillStyle='rgba(255,255,255,.65)';c.beginPath();c.moveTo(0,-15);c.lineTo(4,-2);c.lineTo(0,0);c.lineTo(-3,-2);c.closePath();c.fill();c.restore()}
function drawPuz(c,z,hv){const done=G.p.puz&&G.p.puz[z.id],T=PZT[z.type],t=G.t,x=z.x,y=z.y;
 drawShadow(c,x,y+4,64);const ds=dais();c.save();c.imageSmoothingEnabled=false;c.drawImage(ds,Math.round(x-69),Math.round(y-24),138,54);c.restore();
 if(!done){c.save();c.globalAlpha=.55+Math.sin(t*2)*.2;c.strokeStyle=T.c;c.lineWidth=2;c.beginPath();c.ellipse(x,y+2,52,17,0,0,TAU);c.stroke();c.fillStyle=T.c;for(let i=0;i<8;i++){const a=i/8*TAU+t*.4;c.fillRect(Math.round(x+Math.cos(a)*52)-2,Math.round(y+2+Math.sin(a)*17)-2,4,4)}c.restore()}
 const rs=runeStone();for(const [dx,dy] of [[-58,-6],[58,-6],[-40,14],[40,14]]){c.save();c.imageSmoothingEnabled=false;c.drawImage(rs,Math.round(x+dx-8),Math.round(y+dy-28),16,28);c.restore();if(!done){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.6+Math.sin(t*3+dx)*.3;c.fillStyle=T.c;c.fillRect(Math.round(x+dx-1),Math.round(y+dy-20),3,6);c.restore()}}
 drawProp(c,'pillar',x,y-4,1.05,done?.7:null);
 if(!done)crystal(c,x,y-226,T.c,t);
 if(hv||(!done&&Math.hypot(G.p.x-x,G.p.y-y)<260)){c.save();c.font='bold 13px "Alegreya Sans",sans-serif';c.textAlign='center';c.lineWidth=3;c.strokeStyle='#000';const s=done?'Çözülmüş Mühür':'Kadim Mühür: '+T.n;c.strokeText(s,x,y-262);c.fillStyle=done?'#9a9080':T.c;c.fillText(s,x,y-262);c.restore()}}
// büyük şehirlerde sütunlu cadde
{const _bt=buildTowns;buildTowns=function(o){const w=_bt.apply(this,arguments);try{const C=o.camp,t=C.tier||0;if(t>=1){const P=C._p,pr=P.pr;for(const sx of [-1,1])for(const k of [0,1,2]){const x=C.x+sx*58,y=C.y-pr-70-k*120;if(y<C.y-P.B+120)continue;o.obs.push({x,y,k:'pillar',s:1,r:12})}
 for(const sx of [-1,1])for(const sy of [-1,1])o.obs.push({x:C.x+sx*(pr+26),y:C.y+sy*58,k:'pillar',s:.95,r:12})}}catch(e){}return w}}
