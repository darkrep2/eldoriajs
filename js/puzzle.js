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
 riddle:{n:'Bilmece Taşı',d:'Taş üç bilmece sorar. Hepsini doğru bil; tek hata taşı susturur ve baştan başlar.',c:'#ff9a8a'},
 slide:{n:'Kayan Mühür',d:'Taşları kaydırarak sayıları soldan sağa, yukarıdan aşağıya sırala. Boşluğa yalnızca komşu taşı taşıyabilirsin.',c:'#9bd6ff'},
 path:{n:'Yankı Yolu',d:'Rünlerin yandığı sırayı ezberle ve aynı hücrelere aynı sırayla dokun. Her yanlışta bir can kaybedersin.',c:'#b8e58c'},
 balance:{n:'Rün Terazisi',d:'Ağırlıkları iki kefeye dağıt. Tüm taşlar yerleştiğinde iki kefenin toplamı eşit olmalı.',c:'#e8cb79'},
 sum:{n:'Kadim Toplam',d:'Mührün istediği toplamı, tam olarak belirtilen sayıda taşı seçerek oluştur. Fazla taş seçemezsin.',c:'#a8d9a0'}
};
const PZORDER=['lights','riddle','pipes','pairs','code','dials','seq','simon','flood','hanoi','slide','path','balance','sum'];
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
function pzReward(d){const lv=G.Z.lv[1],chance=.08+d*.055;return{gold:Math.round((8+lv*1.8)*Math.pow(d,1.18)),stone:ri(Math.max(1,Math.ceil(d*.55)),Math.max(2,d+1)),item:Math.random()<chance?1:0,itemRar:Math.min(2,Math.floor((d-1)/2)),kr:d>=3&&Math.random()<.025+d*.025?(d>=5?2:1):0,dust:d>=4&&Math.random()<.08+(d-4)*.08?1:0}}
/* --- durum --- */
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
 else if(pz.type==='slide'){const n=d>=5?5:d>=3?4:3;S.n=n;S.tiles=[...Array(n*n-1).keys()].map(x=>x+1).concat(0);let prev=-1;for(let t=0;t<24+d*12;t++){const z=S.tiles.indexOf(0),opts=pzNb(z,n).filter(j=>j!==prev),j=pick(opts.length?opts:pzNb(z,n));[S.tiles[z],S.tiles[j]]=[S.tiles[j],S.tiles[z]];prev=z}if(S.tiles.every((x,i)=>x===(i===n*n-1?0:i+1))){const z=S.tiles.length-1,j=z-1;[S.tiles[z],S.tiles[j]]=[S.tiles[j],S.tiles[z]]}}
 else if(pz.type==='path'){S.n=d>=4?5:d>=2?4:3;const count=3+d*2,SIZE=S.n*S.n;S.path=[];while(S.path.length<count){const v=ri(0,SIZE-1);if(!S.path.includes(v))S.path.push(v)}S.inp=[];S.lives=2;S.show=true;setTimeout(()=>pzPathShow(S),350)}
 else if(pz.type==='balance'){const pairs=2+d;S.weights=[];for(let i=0;i<pairs;i++){const v=ri(2,4+d);S.weights.push(v,v)}S.weights.sort(()=>Math.random()-.5);S.side=Array(S.weights.length).fill(0)}
 else if(pz.type==='sum'){S.need=2+d;const sol=Array.from({length:S.need},()=>ri(2,4+d));S.target=sol.reduce((a,b)=>a+b,0);S.nums=sol.concat(Array.from({length:3+d},()=>ri(2,5+d)));S.nums.sort(()=>Math.random()-.5);S.sel=Array(S.nums.length).fill(0)}
 G.pz=S;openPanel('pPuz');renderPuzzle()}
function pzShuffleOpts(r){return [r[1]].concat(r[2]).sort(()=>Math.random()-.5)}
function pzNb(i,n){const x=i%n,y=Math.floor(i/n),L=[];if(x>0)L.push(i-1);if(x<n-1)L.push(i+1);if(y>0)L.push(i-n);if(y<n-1)L.push(i+n);return L}
function pzLight(S,i){const n=S.n;for(const j of [i].concat(pzNb(i,n)))S.g[j]^=1}
function pzSimonNext(S){S.seq=[];for(let i=0;i<S.len+S.round;i++)S.seq.push(ri(0,S.k-1));S.inp=[];S.show=true;S.flash=-1;
 let t=0;const step=()=>{if(G.pz!==S)return;if(t>=S.seq.length*2){S.flash=-1;S.show=false;renderPuzzle();return}S.flash=t%2===0?S.seq[t>>1]:-1;if(S.flash>=0)sfx('magic-holy-1',.25);renderPuzzle();t++;setTimeout(step,t%2?Math.max(320,620-S.d*50):170)};setTimeout(step,700)}
function pzPathShow(S){if(G.pz!==S)return;S.show=true;S.flash=-1;let i=0;const step=()=>{if(G.pz!==S)return;if(i>=S.path.length){S.flash=-1;S.show=false;renderPuzzle();return}S.flash=S.path[i++];renderPuzzle();setTimeout(()=>{if(G.pz!==S)return;S.flash=-1;renderPuzzle();setTimeout(step,130)},Math.max(250,520-S.d*35))};setTimeout(step,350)}
function pzAct(a){const S=G.pz;if(!S)return;const [k,v]=a.split(':');
 if(k==='reset'){openPuzzle(S.pz);return}
 if(S.type==='balance'&&k==='c'){const i=+v;if(i>=0&&i<S.side.length){S.side[i]=(S.side[i]+1)%3;S.moves++;const left=S.side.reduce((a,x,j)=>a+(x===1?S.weights[j]:0),0),right=S.side.reduce((a,x,j)=>a+(x===2?S.weights[j]:0),0);if(S.side.every(x=>x!==0)&&left===right)return pzWin()}}
 else if(S.type==='sum'&&k==='c'){const i=+v;if(i>=0&&i<S.sel.length){S.sel[i]^=1;S.moves++;const count=S.sel.filter(Boolean).length,total=S.sel.reduce((a,x,j)=>a+(x?S.nums[j]:0),0);if(count===S.need&&total===S.target)return pzWin()}}
 else if(S.type==='slide'&&k==='c'){const i=+v,z=S.tiles.indexOf(0);if(pzNb(z,S.n).includes(i)){[S.tiles[z],S.tiles[i]]=[S.tiles[i],S.tiles[z]];S.moves++;blip(520);if(S.tiles.every((x,j)=>x===(j===S.tiles.length-1?0:j+1)))return pzWin()}}
 else if(S.type==='path'&&k==='c'&&!S.show){const i=+v,at=S.inp.length;if(S.path[at]===i){S.inp.push(i);blip(600+at*12);if(S.inp.length===S.path.length)return pzWin()}else{S.lives--;S.inp=[];sfx('miss-2');if(S.lives<=0){toast('Yankı kayboldu. Mühür yeniden kuruldu.');return openPuzzle(S.pz)}toast('Yanlış rün! '+S.lives+' hakkın kaldı. Dizi yeniden gösteriliyor.');pzPathShow(S)}}
 else if(S.type==='lights'&&k==='c'){pzLight(S,+v);S.moves++;blip(560);if(S.g.every(x=>x))return pzWin()}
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
 const xp=Math.round(need(p.lvl)*.06*S.d);addXp(xp);msg+=', +'+fmtN(xp)+' TP';
 if(R.item){const it=genItem(evLv(G.Z.lv[1]),R.itemRar,undefined,p.cls);giveItem(it);msg+=', <span style="color:'+RAR[it.rar].c+'">'+it.name+'</span>'}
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
 else if(S.type==='sum'){const count=S.sel.filter(Boolean).length,total=S.sel.reduce((a,x,j)=>a+(x?S.nums[j]:0),0);h+='<div class="pzsum"><div class="pzsumgoal"><small>Hedef toplam</small><b>'+S.target+'</b></div><p class="pzst">Seçilen taş: '+count+' / '+S.need+' · Toplam: <b>'+total+'</b></p><div class="pzsumstones">'+S.nums.map((v,i)=>'<button class="pzsumstone'+(S.sel[i]?' on':'')+'" data-pz="c:'+i+'">'+v+'</button>').join('')+'</div><p class="pzst">Hedefe ulaşmak için tam '+S.need+' taş seçmelisin. Yanlış seçimleri tekrar tıklayarak kaldırabilirsin.</p></div>'}
 else if(S.type==='balance'){const left=S.side.reduce((a,x,j)=>a+(x===1?S.weights[j]:0),0),right=S.side.reduce((a,x,j)=>a+(x===2?S.weights[j]:0),0),placed=S.side.filter(x=>x!==0).length;h+='<div class="pzbalance"><div class="pzbalpans"><div><b>Sol kefe</b><strong>'+left+'</strong></div><div><b>Sağ kefe</b><strong>'+right+'</strong></div></div><p class="pzst">Yerleştirilen taş: '+placed+' / '+S.weights.length+'</p><div class="pzbalweights">'+S.weights.map((w,i)=>'<button class="pzbalstone s'+S.side[i]+'" data-pz="c:'+i+'">'+w+'</button>').join('')+'</div><p class="pzst">Taşa tıklayarak boşta → sol → sağ → boşta şeklinde taşı. Bütün taşlar yerleşince kefeler eşitlenmeli.</p></div>'}
 else if(S.type==='slide'){h+='<p class="pzst">Taşları sırala · '+S.n+' × '+S.n+' · Hamle: <b>'+S.moves+'</b></p><div class="pzslide" style="grid-template-columns:repeat('+S.n+',1fr);width:'+(S.n*58)+'px">'+S.tiles.map((x,i)=>'<button class="pzsTile'+(x?'':' empty')+'" data-pz="c:'+i+'"'+(x?'':' disabled')+'>'+(x||'')+'</button>').join('')+'</div>'}
 else if(S.type==='path'){h+='<p class="pzst">Rün sırası · <b>'+(S.show?'Ezberle...':S.inp.length+' / '+S.path.length)+'</b> · Hata hakkı: <b>'+S.lives+'</b></p><div class="pzpath" style="grid-template-columns:repeat('+S.n+',1fr);width:'+(S.n*58)+'px">'+[...Array(S.n*S.n).keys()].map(i=>'<button class="pzpathTile'+(S.flash===i?' flash':'')+(S.inp.includes(i)?' done':'')+'" data-pz="c:'+i+'"'+(S.show?' disabled':'')+'>'+(S.flash===i?'✦':S.inp.includes(i)?'✓':'ᚱ')+'</button>').join('')+'</div>'}
 h+='<div class="pzfoot"><span class="mt">Hamle: '+(S.moves||0)+'</span><button class="btn sm ghost" data-pz="reset">Yeniden Karıştır</button></div>';
 B.innerHTML=h}
document.addEventListener('click',e=>{const el=e.target.closest('[data-pz]');if(!el||el.disabled)return;e.stopPropagation();pzAct(el.dataset.pz)},true);

/* --- yeni bulmaca yardımcıları --- */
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
